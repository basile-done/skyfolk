// braemar-gathering-gb: Braemar Gathering (the first Saturday of September, Scotland): a morning of a judge and a trunk, the pipe band, the hammer and a Highland dancer; an afternoon of the caber, the band, the hill race and the dancer
//
// Sourced: the date, the bands' marches, caber and hammer, dancing to the
// pipes, the hill race. The people, the plain tartans, the two houses, the
// order of events and all weather are the show's own. No monarch, no crown,
// no flag, no clan, nobody drinks, no umbrellas.

// ---- art
const BG_PAL = {
  ...PAL, s: "#f3c39c", S: "#d99d78", k: "#2e2a2a", M: "#8a3b32", n: "#f6f6f2", N: "#cfd3d8",
  R: "#b9481f", H: "#9a9a9a", D: "#3b2b22", h: "#c9c9c9", F: "#8a5a2c", Y: "#d8b25a",
  G: "#2e5c3c", g: "#a5c59a", B: "#26406a", b: "#8aa6d0", Q: "#a8332f", q: "#e2a9a2",
  J: "#232838", j: "#3a425c", T: "#8a7650", t: "#6c5a3a", c: "#5b5348", W: "#33302e",
  V: "#4d8a9c", v: "#c8702f", P: "#7a4d8c", E: "#c99a3c", Z: "#e4dfd0", K: "#1e1b1a",
  I: "#b83a30", f: "#ee8f7d", z: "#c4739a", L: "#5c3a22", l: "#c99a63", X: "#4f7a43", x: "#d9b36a", U: "#3b5f8f", O: "#c25d4a",
  m: "#4db4ee",
};
const GW = 26, GH = 32, FOOT = GH - 1;
// who: top row of the head, of the torso, of the hips; torso half widths
const SPEC = {
  athlete: { head: 3, torso: 10, hip: 20, l: 6, r: 6, hair: "R", beard: "R", skirt: "G", line: "g", top: "n", sleeve: "short", socks: "N", shoe: "L", ears: true },
  judge: { head: 7, torso: 14, hip: 22, l: 2, r: 2, hair: "H", bun: true, top: "T", sleeve: "long", legs: "c", shoe: "K" },
  piper: { head: 6, torso: 13, hip: 21, l: 3, r: 3, hair: "D", top: "J", sleeve: "long", skirt: "B", line: "b", socks: "N", shoe: "K", cap: "K", pipes: true },
  leader: { head: 6, torso: 13, hip: 21, l: 3, r: 3, hair: "h", moustache: "n", top: "J", sleeve: "long", skirt: "B", line: "b", socks: "N", shoe: "K", cap: "K", pipes: true },
  drummer: { head: 7, torso: 14, hip: 22, l: 3, r: 2, hair: "F", tail: true, top: "J", sleeve: "long", skirt: "B", line: "b", socks: "N", shoe: "K", cap: "K", drum: true },
  dancer: { head: 10, torso: 17, hip: 22, l: 2, r: 2, hair: "D", plaits: true, top: "n", vest: "W", sleeve: "long", skirt: "Q", line: "q", socks: "n", shoe: "K", small: true },
  farmer: { head: 6, torso: 13, hip: 22, l: 3, r: 3, hair: "H", top: "X", sleeve: "long", legs: "L", shoe: "K", cap: "t" },
  boy: { head: 14, torso: 20, hip: 25, l: 2, r: 2, hair: "F", top: "I", sleeve: "long", legs: "U", shoe: "K", small: true },
  mother: { head: 7, torso: 14, hip: 22, l: 2, r: 2, hair: "F", long: true, top: "P", sleeve: "long", legs: "j", shoe: "K" },
  runnerW: { head: 7, torso: 14, hip: 22, l: 2, r: 2, hair: "h", tail: true, top: "v", sleeve: "none", shorts: "J", shoe: "n" },
  lad1: { head: 6, torso: 13, hip: 21, l: 2, r: 3, hair: "D", top: "V", sleeve: "none", shorts: "K", shoe: "n" },
  lad2: { head: 7, torso: 14, hip: 22, l: 2, r: 2, hair: "Y", top: "E", sleeve: "none", shorts: "J", shoe: "n" },
  stout: { head: 7, torso: 13, hip: 22, l: 4, r: 5, hair: "F", bald: true, top: "n", sleeve: "none", shorts: "Q", shoe: "K" },
};
// Poses. legs: stand, w0–w3, knee0/1, run0/1, kneel, toe0/1, leap. a, b: the
// front and back arm as points from the shoulder (the last is the hand).
const DOWN = [[1, 3], [1, 7]], BACK = [[-1, 3], [-1, 7]];
const POSE = {
  stand: {}, w0: { legs: "w0", a: [[0, 3], [-1, 7]], b: [[0, 3], [2, 6]] }, w1: { legs: "w1" }, w2: { legs: "w2", a: [[2, 3], [3, 6]], b: [[-1, 3], [-2, 7]] }, w3: { legs: "w1" },
  k0: { legs: "knee0" }, k1: { legs: "stand" }, k2: { legs: "knee1" }, k3: { legs: "stand" },
  pock: { a: [[2, 3], [0, 5]], b: [[-2, 3], [0, 5]] },
  clap0: { a: [[3, 3], [6, 1]], b: [[2, 4], [5, 3]] }, clap1: { a: [[3, 2], [5, 0]], b: [[3, 3], [5, 0]] },
  cheer: { a: [[2, -2], [2, -6]], b: [[-2, -2], [-2, -6]] },
  look: { up: true }, lookUp: { up: true, a: [[1, 3], [2, 7]] }, nod: { dx: 1, dy: 2 },
  rub0: { a: [[3, 3], [1, 4]], b: [[2, 4], [1, 5]] }, rub1: { a: [[3, 4], [1, 7]], b: [[2, 5], [1, 8]] },
  bend: { legs: "stand", lean: 3, drop: 3, a: [[3, 4], [4, 8]], b: [[2, 4], [3, 8]] },
  peg: { legs: "kneel", lean: 2, a: [[3, 3], [5, 7]], b: [[2, 4], [3, 7]], hold: "peg" },
  shoulder: { a: [[3, 1], [2, -3]] }, sh0: { legs: "w0", a: [[3, 1], [2, -3]] }, sh1: { legs: "w1", a: [[3, 1], [2, -3]] }, sh2: { legs: "w2", a: [[3, 1], [2, -3]] }, sh3: { legs: "w1", a: [[3, 1], [2, -3]] },
  // the caber: the hands stay on the trunk (caberPlan); 16 px before him, at
  // the height the pose gives
  cLow: { legs: "kneel", drop: 1, lean: 2, a: [[3, 4], [2, 10]], b: [[9, 6], [14, 10]] },
  cMid: { legs: "stand", drop: 4, lean: 1, a: [[3, 3], [3, 6]], b: [[8, 5], [13, 6]] },
  cChest: { a: [[3, 5], [4, 4]], b: [[8, 6], [14, 4]] },
  cUp: { up: true, a: [[4, 0], [4, -4]], b: [[8, 0], [14, -4]] },
  cP0: { legs: "w0", up: true, a: [[4, -3], [5, -10]], b: [[8, -5], [12, -11]] },
  cP1: { legs: "w1", up: true, a: [[4, -3], [4, -11]], b: [[8, -5], [14, -11]] },
  cP2: { legs: "w2", up: true, a: [[4, -3], [3, -11]], b: [[8, -5], [15, -10]] },
  cP3: { legs: "w1", up: true, a: [[4, -3], [4, -11]], b: [[8, -5], [14, -11]] },
  cGrip: { legs: "kneel", drop: 1, lean: 1, a: [[3, 5], [3, 11]], b: [[8, 8], [13, 11]] },
  cR1: { drop: 4, lean: 1, a: [[3, 5], [3, 10]], b: [[8, 8], [13, 10]] },
  cR2: { drop: 2, a: [[3, 5], [4, 9]], b: [[8, 7], [14, 9]] },
  cHold: { a: [[3, 5], [4, 8]], b: [[8, 7], [14, 8]] },
  cRun0: { legs: "run0", a: [[3, 5], [4, 8]], b: [[8, 7], [14, 8]] },
  cRun1: { legs: "run1", a: [[3, 5], [4, 8]], b: [[8, 7], [14, 8]] },
  cHeave: { up: true, a: [[4, 0], [5, -5]], b: [[8, -1], [15, -5]] },
  wipe: { a: [[4, 1], [1, -4]] },
  // the hammer: carried before him by the handle, swung over his head with
  // both hands, let go behind him
  hC0: { legs: "w0", a: [[2, 4], [5, 5]] }, hC1: { legs: "w1", a: [[2, 4], [5, 5]] }, hC2: { legs: "w2", a: [[2, 4], [5, 5]] }, hC3: { legs: "w1", a: [[2, 4], [5, 5]] },
  swing: { legs: "wide", up: true, a: [[3, -5], [-2, -11]], b: [[3, -6], [8, -11]] },
  swing2: { legs: "wide", lean: -1, up: true, a: [[3, -5], [-1, -11]], b: [[3, -6], [9, -11]] },
  heave: { legs: "wide", up: true, a: [[1, -9], [-9, -10]], b: [[1, -5], [2, -9]] },
  cross: { a: [[2, 4], [-3, 3]], b: [[-1, 4], [3, 3]] },
  feel: { legs: "kneel", lean: 1, dy: 1, a: [[3, 2], [7, 1]], b: [[1, 4], [2, 7]] },
  flex: { a: [[5, 1], [4, -5]], b: BACK },
  strain: { legs: "kneel", lean: 3, a: [[3, 4], [4, 8]], b: [[2, 4], [3, 8]], red: true },
  bow: { lean: 4, drop: 2, dy: 2, a: [[1, 3], [1, 6]], b: BACK },
  d0: { legs: "toe0", a: [[5, -3], [2, -9]], b: [[-3, 2], [0, 4]] }, d1: { legs: "toe1", a: [[5, -3], [2, -9]], b: [[-3, 2], [0, 4]] },
  leap: { legs: "leap", a: [[5, -3], [3, -9]], b: [[-5, -3], [-3, -9]] },
  // the clap with one finger: one hand held flat before him (a), one finger
  // of the other raised over it (tap0) and on it (tap1)
  tap0: { tap: true, a: [[2, 5], [5, 5]], b: [[3, -1], [6, -2]] }, tap1: { tap: true, a: [[2, 5], [5, 5]], b: [[3, 1], [6, 1]] },
  hips: { a: [[4, 3], [1, 6]], b: [[-4, 3], [-1, 6]] },
  aim: { lean: 5, drop: 4, dy: 3, wink: true, a: [[2, 4], [2, 7]], b: BACK },
  back: { turn: true },
  lb0: { legs: "lift0", turn: true }, lb1: { turn: true }, lb2: { legs: "lift1", turn: true }, lb3: { turn: true },
  pole: { a: [[4, 0], [7, -3]], b: [[2, 4], [5, 1]] },
  puffed: { lean: 2, dy: 2, a: [[3, 5], [2, 9]], b: [[-1, 5], [1, 9]] },
};
const POSES = Object.keys(POSE), N = POSES.length;
// One figure facing right. o: costume (plain, wet, coat, hot), flare (-1, 0, 1:
// which way the wind takes kilt and hair, in the sprite), flush.
function bgFrame(who, pose, o) {
  const s = SPEC[who], p = POSE[pose], g = grid(GW, GH), [P, H] = pen(g);
  const cx = 11, costume = o.costume, wet = costume === "wet", coat = costume === "coat", hot = costume === "hot";
  const athlete = who === "athlete", runner = !!s.shorts, band = !!(s.pipes || s.drum), watcher = who === "judge" || who === "farmer" || who === "boy" || who === "mother";
  const covered = (wet && watcher) || (coat && (watcher || who === "dancer"));
  const drop = (p.drop || 0) + (p.legs === "kneel" ? Math.round((FOOT - s.hip) * 0.45) : 0) - (p.legs === "toe0" || p.legs === "toe1" ? 1 : 0);
  const hip = s.hip + drop, ty = s.torso + drop, lean = p.lean || 0, flare = o.flare || 0;
  const top = covered ? (wet ? (who === "boy" ? "E" : who === "mother" ? "O" : who === "judge" ? "U" : "X") : who === "dancer" ? "U" : s.top === "n" ? "V" : s.top) : s.top;
  const shortSleeve = hot && !covered ? "short" : s.sleeve;
  const skin = o.flush ? "z" : p.red ? "f" : "s";
  // ---- an arm: sleeve two pixels thick along the points, then the hand
  const arm = (pts, side, dim) => {
    const sx = cx + lean + (side > 0 ? s.r - 1 : 1 - s.l), sy = ty + 1;
    const all = [[sx, sy], ...pts.map(([x, y]) => [sx + x, sy + y])];
    for (let i = 1; i < all.length; i++) {
      const ch = shortSleeve === "none" || (shortSleeve === "short" && i > 1) ? (dim ? "S" : "s") : dim ? (top === "n" ? "N" : top) : top;
      line(g, all[i - 1][0], all[i - 1][1], all[i][0], all[i][1], ch);
      line(g, all[i - 1][0] + 1, all[i - 1][1], all[i][0] + 1, all[i][1], ch);
    }
    const [hx, hy] = all[all.length - 1];
    H(hx, hx + 1, hy, dim ? "S" : "s"); H(hx, hx + 1, hy + 1, dim ? "S" : "s");
    return [hx, hy];
  };
  if (!p.tap) arm(p.b || BACK, -1, true);
  // ---- legs
  const leg = (x, kind) => {
    const mid = hip + Math.round((FOOT - hip) / 2);
    let pts;
    if (kind === "kneel") pts = [[x, hip], [x + 4, hip + 2], [x + 1, FOOT]];
    else if (kind === "up") pts = [[x, hip], [x + 5, hip], [x + 4, hip + 4]];
    else if (kind === "lift") pts = [[x, hip], [x + 3, mid - 1], [x + 2, FOOT - 3]];
    else if (kind === "fwd") pts = [[x, hip], [x + 2, mid], [x + 3, FOOT]];
    else if (kind === "bwd") pts = [[x, hip], [x - 1, mid], [x - 3, FOOT]];
    else if (kind === "kick") pts = [[x, hip], [x - 3, mid - 1], [x - 5, mid + 2]];
    else if (kind === "tuck") pts = [[x, hip], [x + 3, mid - 1], [x, mid + 1]];
    else if (kind === "out") pts = [[x, hip], [x + 3, mid], [x + 4, FOOT - 3]];
    else if (kind === "lout") pts = [[x, hip], [x - 3, mid], [x - 4, FOOT - 3]];
    else pts = [[x, hip], [x, mid], [x, FOOT]];
    for (let i = 1; i < pts.length; i++) {
      const low = i > 1, ch = s.legs && !(hot && runner) ? s.legs : s.socks && low ? s.socks : "s";
      for (const d of athlete ? [0, 1, 2] : [0, 1]) line(g, pts[i - 1][0] + d, pts[i - 1][1], pts[i][0] + d, pts[i][1], ch);
    }
    const [fx, fy] = pts[pts.length - 1];
    H(fx, fx + (athlete ? 3 : 2), fy, s.shoe); if (athlete) H(fx, fx + 2, fy - 1, s.shoe);
  };
  const L = p.legs || "stand", lx = cx - (athlete ? 4 : 2) + lean - (p.drop ? 1 : 0), rx = cx + (athlete ? 1 : 1) + lean - (p.drop ? 1 : 0);
  const PAIR = { stand: [0, 0], wide: ["bwd", "fwd"], w0: ["bwd", "fwd"], w1: [0, 0], w2: ["fwd", "bwd"], knee0: [0, "up"], knee1: ["up", 0], lift0: [0, "lift"], lift1: ["lift", 0], run0: ["kick", "fwd"], run1: ["fwd", "kick"], kneel: ["kneel", "kneel"], toe0: [0, "tuck"], toe1: [0, "out"], leap: ["lout", "out"] }[L];
  leg(lx, PAIR[0] || "stand"); leg(rx, PAIR[1] || "stand");
  // ---- skirt or shorts
  const x0 = cx - s.l + lean, x1 = cx + s.r + lean;
  if (s.skirt) {
    const rows = Math.min(s.small ? 4 : 6, FOOT - hip - 2);
    for (let r = 0; r < rows; r++) {
      const wide = r > 1 ? 1 : 0, shift = flare * Math.floor(r / 2);
      const a = x0 - wide + shift, b = x1 + wide + shift;
      for (let x = a; x <= b; x++) P(x, hip + r, r === 2 || (x - a) % 3 === 2 ? s.line : s.skirt);
    }
  } else if (s.shorts) for (let r = 0; r < 3; r++) H(x0, x1, hip + r, s.shorts);
  else if (covered) for (let r = 0; r < (wet ? 4 : 3); r++) H(x0, x1, hip + r, top);
  else H(x0, x1, hip, s.legs);
  // ---- torso
  for (let y = ty; y < hip; y++) {
    const k = y === ty ? 1 : 0, off = Math.round((lean * (hip - y)) / Math.max(1, hip - ty)) - lean;
    H(x0 + k + off + lean, x1 - k + off + lean, y, top);
  }
  if (s.vest && !covered) for (let y = ty + 2; y < hip; y++) { H(x0 + lean, x0 + 1 + lean, y, s.vest); H(x1 - 1 + lean, x1 + lean, y, s.vest); }
  if (who === "judge" && !covered) { P(x1 - 1 + lean, ty + 2, "Z"); P(x1 - 1 + lean, ty + 3, "Z"); H(x0 + lean, x1 + lean, hip - 1, "t"); }
  if (s.pipes && hot) for (let y = ty; y < hip; y++) H(cx + lean, cx + 1 + lean, y, "n");
  if (athlete) H(x0 + lean, x1 + lean, hip - 1, "L");
  if (covered && coat) { H(x0 + lean, x1 + lean, ty, "I"); P(x1 + lean, ty + 1, "I"); P(x1 + lean, ty + 2, "I"); }
  if (wet && band) { for (let y = ty; y < ty + 6; y++) { const k = Math.floor((y - ty) / 2); H(x0 - 1 - k + lean, x1 + 1 + lean, y, y === ty + 5 ? "h" : "W"); } }
  if (s.pipes) {
    // three black drones with ivory tips over the shoulder, the bag under the arm
    for (const [sx_, tx, ty_] of [[0, -7, -2], [1, -4, -7], [2, 0, -10]]) { line(g, x0 + sx_, ty + 2, x0 + tx, ty + ty_, "K"); P(x0 + tx, ty + ty_, "Z"); P(x0 + tx, ty + ty_ - 1, "Z"); }
  }
  // ---- head (hw wide), facing right; turned: looking back over the shoulder
  const hw = s.small ? 5 : 6, hy = s.head + drop + (p.dy || 0) - (p.up ? 1 : 0), hx = cx - 3 + lean + (p.dx || 0) - (p.up ? 1 : 0);
  // tipped back: the crown goes back, the chin comes forward
  const tip = (y) => (!p.up ? 0 : y <= 1 ? -2 : y <= 3 ? -1 : y >= 5 ? 1 : 0);
  const F = p.turn ? (x) => hx + hw - 1 - x : (x) => hx + x;
  const Q = (x, y, ch) => P(F(x) + tip(y), hy + y, ch), R = (a, b, y, ch) => { for (let x = a; x <= b; x++) Q(x, y, ch); };
  for (let y = 1; y <= 5; y++) R(0, hw - 1, y, skin);
  R(1, hw - 2, 6, skin);
  if (!s.bald) { R(0, hw - 1, 0, s.hair); R(0, hw - 2, 1, s.hair); Q(0, 2, s.hair); Q(0, 3, s.hair); }
  else { R(1, hw - 2, 0, skin); Q(0, 3, s.hair); Q(0, 4, s.hair); }
  if (s.ears) { Q(1, 3, "S"); Q(1, 4, "S"); }
  if (s.bun) { Q(-1, 1, "H"); Q(-2, 1, "H"); Q(-1, 2, "H"); Q(-2, 2, "H"); Q(-1, 0, "H"); }
  if (s.plaits) { R(1, 3, -1, "D"); R(1, 3, -2, "D"); Q(-1, 2, "D"); Q(-1, 3, "D"); if (flare) { Q(-1 + flare * -2, 4, "D"); Q(-1 - flare * 2, 5, "D"); } }
  if (s.tail) { for (let y = 2; y <= 5; y++) Q(-1 + (flare && y > 3 ? flare : 0), y, s.hair); Q(-2 + (flare || 0), 5, s.hair); }
  if (s.long) for (let y = 2; y <= 7; y++) { Q(-1, y, s.hair); Q(0, y, s.hair); }
  if (flare && !s.bald) Q(flare < 0 ? -1 : hw, 1, s.hair);
  if (p.up && !s.beard) { Q(hw, 5, skin); Q(hw, 6, skin); }
  const ey = p.up ? 2 : 3;
  Q(hw - 4, ey, "k"); if (p.wink) H(F(hw - 2), F(hw - 2), hy + ey, "S"); else Q(hw - 2, ey, "k");
  if (s.beard) {
    for (let y = 4; y <= 6; y++) R(1, hw - 1, y, s.beard);
    R(2, hw - 2, 7, s.beard); Q(hw - 3, 4, skin); Q(hw - 2, 4, skin); Q(hw - 3, 5, "M"); Q(hw - 2, 5, "M");
  } else { Q(hw - 3, p.up ? 4 : 5, "M"); Q(hw - 2, p.up ? 4 : 5, "M"); }
  if (s.moustache) { R(hw - 4, hw, 4, s.moustache); Q(hw - 4, 5, s.moustache); Q(hw, 5, s.moustache); }
  if (covered && wet) { R(-1, hw - 1, -1, top); R(-1, hw, 0, top); for (let y = 1; y <= 6; y++) { Q(-1, y, top); Q(0, y, top); } R(1, hw - 1, 1, top); }
  else if (hot && !band) { R(0, hw - 1, -1, "x"); R(0, hw - 1, 0, "x"); R(-2, hw + 1, 1, "x"); }
  else if (s.cap) { R(0, hw - 1, -1, s.cap); R(0, hw - 1, 0, s.cap); R(1, hw, 1, s.cap); if (band) Q(-1, 2, s.cap); }
  // ---- what is carried, and the front arm
  if (s.pipes) {
    const bx = x1 - 1, by = ty + 3; // the chanter hangs from the bag to the hands
    for (const [y, a_, b_] of [[0, 0, 4], [1, -2, 6], [2, -3, 6], [3, -2, 5], [4, 0, 3]]) H(x0 + a_, x0 + b_, ty + 3 + y, "Q");
    line(g, F(hw - 1), hy + 5, x0 + 5, ty + 3, "K");
    line(g, bx + 1, by + 3, bx + 4, by + 8, "K"); line(g, bx + 2, by + 3, bx + 5, by + 8, "K");
    arm([[0, 4], [3, 6]], 1);
  } else if (s.drum) {
    const dx = x1, dy = ty + 4;
    for (let y = 0; y < 6; y++) H(dx - 1, dx + 6, dy + y, y === 0 || y === 5 ? "Z" : y === 2 || y === 3 ? "b" : "B");
    const up = pose === "w0" || pose === "k0" ? 1 : 0;
    const [ax, ay] = arm([[1, 2], [3, 3 - up * 2]], 1);
    line(g, ax + 1, ay, ax + 4, ay + (up ? -1 : 2), "l");
  } else {
    const [ax, ay] = arm(p.a || DOWN, 1);
    if (p.tap) {
      H(ax - 1, ax + 4, ay, "s"); H(ax, ax + 4, ay + 1, "S"); // the palm
      const [fx, fy] = arm(p.b, 1);
      for (let y = 2; y < 5; y++) P(fx + 1, fy + y, "s"); // the one finger
    }
    if (who === "judge" && !p.hold && !p.wink && pose !== "pole") { for (let y = -1; y < 5; y++) H(ax - 1, ax + 3, ay + y, "n"); H(ax, ax + 2, ay - 2, "L"); H(ax, ax + 1, ay + 1, "s"); }
    if (p.hold === "peg" && who === "judge") { for (let y = 1; y < 6; y++) H(ax, ax + 1, ay + y, "I"); }
  }
  if (p.turn && s.pipes) { /* the head alone turns */ }
  return out(g);
}
// The eight looks: a costume, and in wind the kilt and hair to one side. A
// windy sheet holds every pose twice: to the sprite's back, then its front.
const WHO = Object.keys(SPEC), COSTUMES = ["plain", "wet", "coat", "hot"];
const ART = {}, SETS = {};
for (const costume of COSTUMES) for (const wind of [false, true]) {
  const set = {}, key = costume + (wind ? "W" : "");
  for (const who of WHO) {
    const flares = wind ? [-1, 1] : [0];
    const frames = flares.flatMap((flare) => POSES.map((pose) => bgFrame(who, pose, { costume, flare })));
    set[who] = { frames, pal: BG_PAL };
    set[who + "Snow"] = { frames: snowTop(frames, { rel: true, maxRow: 9, thick: 2 }), ring: false, pal: { ...BG_PAL, n: "#dfe9f7" } };
    if (who === "stout") set.flush = { frames: flares.flatMap((flare) => POSES.map((pose) => bgFrame(who, pose, { costume, flare, flush: true }))), pal: BG_PAL };
  }
  SETS[key] = lazyArt(set);
  for (const [k, d] of Object.entries(set)) ART[`${key}_${k}`] = d;
}
// ---- the things
// The caber, standing: thick end up, thinner below, the bark off.
function caberArt() {
  const g = grid(7, 80), [P, H] = pen(g);
  for (let y = 0; y < 80; y++) {
    const w = y < 27 ? 7 : y < 53 ? 6 : 5, a = y < 53 ? 0 : 1;
    H(a, a + w - 1, y, "l"); P(a, y, "x"); P(a + w - 1, y, "F"); P(a + w - 2, y, w > 5 ? "F" : "l");
  }
  for (const [x, y] of [[3, 17], [3, 18], [4, 47], [3, 63]]) P(x, y, "F");
  H(1, 5, 0, "Z"); H(2, 4, 1, "Z"); H(2, 4, 79, "Z");
  return out(g);
}
function ballArt() {
  const g = grid(8, 8), [P, H] = pen(g);
  [[2, 5], [1, 6], [0, 7], [0, 7], [0, 7], [0, 7], [1, 6], [2, 5]].forEach(([a, b], y) => H(a, b, y, "c"));
  P(2, 1, "h"); P(3, 1, "h"); P(2, 2, "h");
  return out(g);
}
const PEG = ["nn", "II", "II", "II", "II", "II"];
const NOTE = ["..kkk", "..k.k", "..k..", "..k..", "kkk..", "kkk.."];
// a pale metal pail with a bail handle, water at the rim; a yellow sponge
const BUCKET = [
  "...HHHHHH...", "..H......H..", ".H........H.", "hhhhhhhhhhhh", "hmmmmmmmmmmh", "NmmmmmmmmmmN",
  ".NNZNNNNNhh.", ".NNZNNNNNhh.", ".HHHHHHHHHH.", "..NZNNNNhh..", "..NNNNNNhh..",
];
const SPONGE = [".yyyyy.", "yyEyyyy", "yyyyyEy", "yEyyyyy", ".yyEyy."];
// A grey stone house with a slate roof, 24 × 28.
function houseArt(snow) {
  const g = grid(24, 28), [P, H] = pen(g);
  H(17, 19, 0, "H"); for (let y = 1; y < 6; y++) H(17, 19, y, "H");
  for (let y = 3; y < 12; y++) H(Math.max(0, 11 - (y - 3) * 2), Math.min(23, 12 + (y - 3) * 2), y, snow && y < 8 ? "n" : y % 2 ? "c" : "W");
  for (let y = 12; y < 28; y++) for (let x = 1; x < 23; x++) P(x, y, (y % 3 === 0 || (x + Math.floor(y / 3) * 3) % 6 === 0) ? "H" : "h");
  for (const x of [4, 16]) for (let y = 15; y < 20; y++) H(x, x + 3, y, y === 17 ? "n" : "U");
  for (let y = 19; y < 28; y++) H(10, 13, y, "L");
  return out(g);
}
// The flat hill behind the field (low) and the race's hill with its path.
function hillArt(w, h, race, snow) {
  const g = grid(w, h), [P, H] = pen(g);
  for (let x = 0; x < w; x++) {
    const u = (x - w / 2) / (w / 2), top = Math.round(h - 1 - (h - 2) * Math.max(0, 1 - u * u) * (race ? 1 : 0.95 - 0.1 * Math.sin(x / 7)));
    for (let y = top; y < h; y++) {
      const patch = (Math.sin(x * 0.37 + y * 0.21) + Math.sin(x * 0.11 - y * 0.43)) > 0.55;
      P(x, y, snow && y < top + (race ? 7 : 3) ? "n" : patch ? "P" : "X");
    }
  }
  if (race) { // the path, foot to top
    const pts = [[0.2, 1], [0.66, 0.66], [0.38, 0.42], [0.52, 0.12]].map(([a, b]) => [Math.round(a * w), Math.round(b * (h - 2))]);
    for (let i = 1; i < pts.length; i++) { line(g, ...pts[i - 1], ...pts[i], "x"); line(g, pts[i - 1][0] + 1, pts[i - 1][1], pts[i][0] + 1, pts[i][1], "x"); }
  }
  return out(g);
}
const PROP_ART = {
  caber: { frames: [caberArt()], pal: BG_PAL }, ball: { frames: [ballArt()], pal: BG_PAL },
  peg: { frames: [PEG], pal: BG_PAL }, pipeNote: { frames: [NOTE], pal: BG_PAL, ring: false },
  bucket: { frames: [BUCKET], pal: BG_PAL }, sponge: { frames: [SPONGE], pal: BG_PAL },
  house: { frames: [houseArt(false)], pal: BG_PAL }, houseSnow: { frames: [houseArt(true)], pal: BG_PAL },
};
const props = lazyArt(PROP_ART);
Object.assign(ART, PROP_ART);

// ---- the story's choices (pure; unit-tested)
const MORNING = ["field", "march", "hammer", "dancer"], AFTERNOON = ["caber", "march", "hillrace", "dancer"];
const sceneOf = (ctx) => (ctx.phase === "morning" ? MORNING : ctx.phase === "afternoon" ? AFTERNOON : []);
// What the weather and the temperature change. st: the date's record.
function planOf(ctx, st = {}) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", wet = f === "rain" || storm, snow = f === "snow";
  const hot = !(ctx.temperature == null) && ctx.temperature >= 25;
  return {
    list: sceneOf(ctx), wet, storm, snow, fog: f === "fog", hot, freezing: ctx.band === "freezing",
    wind: storm || windOf(ctx) >= 2,
    costume: hot ? "hot" : wet ? "wet" : snow ? "coat" : "plain",
    noon: !!ctx.noon && st.last !== "march",
  };
}
// The least card width of each scene, and the next one to play among those
// that fit: from the record's pointer on; the hour after solar noon starts at
// the march. fits(name) → may it play here; caber's stand-in is the hammer.
const NEED = { field: 260, march: 180, hammer: 260, dancer: 180, hillrace: 260, caber: 300 };
function nextScene(c, st, fits) {
  const p = planOf(c, st), list = p.list, key = c.phase;
  let i = st[key] || 0;
  if (p.noon && !st.noonDone) i = list.indexOf("march");
  for (let k = 0; k < list.length; k++) {
    const j = (i + k) % list.length;
    let name = list[j];
    if (!fits(name)) { if (name === "caber" && st.last !== "hammer" && fits("hammer")) name = "hammer"; else continue; }
    return { name, next: (j + 1) % list.length };
  }
  return null;
}
// The caber's length in px for a band of `room` px over the card (0: too low).
const caberLen = (room) => (room - 26 < 128 ? 0 : Math.min(168, Math.floor(room - 26)));
// Where the athlete's hands are in a pose, facing right: dx before his middle,
// up over his feet.
const handOf = (pose) => {
  const p = POSE[pose], s = SPEC.athlete, a = p.a || DOWN, [px_, py] = a[a.length - 1];
  const drop = (p.drop || 0) + (p.legs === "kneel" ? Math.round((FOOT - s.hip) * 0.45) : 0);
  return { dx: 8 + 2 * ((p.lean || 0) + px_), up: 38 - 2 * (drop + py) };
};
// The caber and the man on one timeline, facing left (px; u along the card,
// up over its edge). Each key: ms to reach it, the man's pose (walk: the
// first of the frames he steps through) and middle x, the trunk's foot (bx,
// up) and angle (0 upright, 90 lying to the right), grip: his hands on it.
// L: the trunk's length, foot: where it stands, run: how far he runs.
function caberPlan(L, foot, run_, storm) {
  const rad = (d) => (d * Math.PI) / 180;
  // the foot's height as the trunk turns about it: its lower edge on the card
  const low = (d) => 7 * Math.abs(Math.sin(rad(d))) - 1;
  // the angle at which f(d) passes v (f falls from lo to hi)
  const solve = (f, v, lo, hi) => { for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (f(m) > v) lo = m; else hi = m; } return (lo + hi) / 2; };
  const endAt = (h) => solve((d) => low(d) + L * Math.cos(rad(d)), h, 0, 90);
  const keys = [];
  const key = (ms, pose, x, bx, up, deg, o = {}) => keys.push({ ms, pose, x, bx, up, deg, grip: true, ...o });
  const lying = (ms, pose, d, o) => key(ms, pose, foot + L * Math.sin(rad(d)) + handOf(pose).dx, foot, low(d), d, o);
  lying(0, "cLow", 90);
  lying(700, "cLow", 90);
  // 1: the thick end up to his chest, and over his head
  lying(350, "cMid", endAt(18));
  lying(400, "cChest", endAt(30));
  lying(400, "cUp", endAt(46));
  lying(400, "cP0", endAt(60));
  // 2: he walks toward the foot, his hands moving down the trunk
  const from = keys[keys.length - 1].x - handOf("cP0").dx - foot, N = 9;
  for (let i = 1; i <= N; i++) {
    const off = from * (1 - i / N);
    const d = i === N ? 0 : solve((a) => -(60 - low(a)) * Math.tan(rad(a)), -off, 0, 89);
    key(430, "cP0", foot + off + handOf("cP0").dx, foot, low(d), d, { walk: "cP0" });
  }
  // 3: upright: the hands slide down to the foot, he kneels
  const still = (ms, pose, o) => key(ms, pose, foot + handOf(pose).dx, foot, low(0), 0, o);
  still(200, "cP0");
  still(220, "cUp"); still(220, "cChest"); still(220, "cMid"); still(220, "cGrip");
  still(700, "cGrip", { ev: "kneels" });
  // 4: he rises and the trunk with him, its foot at his hands, on his shoulder
  const held = (ms, pose, x, deg, o) => { const h = handOf(pose); key(ms, pose, x, x - h.dx, h.up - 5, deg, o); };
  const at = foot + handOf("cHold").dx;
  held(350, "cR1", foot + handOf("cR1").dx, 2);
  held(350, "cR2", foot + handOf("cR2").dx, 5);
  held(350, "cHold", at, 8, { ev: "lifted" });
  for (const deg of storm ? [-14, 12, -11, 9, 8] : [-6, 9, -4, 7, 8]) held(550, "cHold", at, deg);
  // 5: the run, the top leaning forward
  held(900, "cRun0", at - run_ / 2, -5, { walk: "cRun0" });
  held(900, "cRun0", at - run_, -9, { walk: "cRun0" });
  held(350, "cHold", at - run_, -4);
  // 6: the heave: the foot goes up and forward, away from him
  const q = at - run_;
  held(220, "cHeave", q, -14, { ev: "heave" });
  const x0 = keys[keys.length - 1].bx, gx = q - handOf("cHeave").dx - 8;
  for (const [deg, k, up, ms] of [[-55, 0.3, 76, 320], [-100, 0.55, 104, 360], [-130, 0.75, 0.78 * L, 300], [-155, 0.9, 0.975 * L, 220], [-180, 1, L - 1, 220]]) key(ms, "cHeave", q, x0 + (gx - x0) * k, up, deg, { grip: false });
  key(450, "cHeave", q, gx, L - 1, -180, { grip: false, ev: "stands" });
  for (let i = 1; i <= 12; i++) {
    const th = (i / 12) * (i / 12) * 90;
    key(110, "cHeave", q, gx - L * Math.sin(rad(th)), low(th) + L * Math.cos(rad(th)), -180 - th, { grip: false });
  }
  return keys;
}

// ---- the stage
const FOLK = { name: "gamesfolk" }; // every figure; data-bg-who says who
const MARGIN = 4;
function makeScene(run, ctx, p, C, G) {
  const S = SETS[p.costume + (p.wind ? "W" : "")](), look = LOOKS.of(ctx), W = G.x1 - G.x0, y = G.y, X = (u) => G.x0 + u;
  const layer = document.createElement("div"), front = document.createElement("div");
  run.stage.appendChild(layer);
  if (!C.tied) front.dataset.sfFixed = layer.dataset.sfFixed = "";
  layer.dataset.bgScene = "back";
  front.dataset.bgScene = "front";
  front.style.cssText = "position:absolute;left:0;top:0;z-index:3"; // over the figures
  const speed = Math.max(48, W / 11);
  const fade = (el, from, to, ms = 500) => C.move(el, [{ ...(el.style.transform ? { transform: el.style.transform } : {}), opacity: from }, { ...(el.style.transform ? { transform: el.style.transform } : {}), opacity: to }], ms);
  // a still picture at (x, y): its bottom centre
  const prop = (sp, x, by, o = {}) => {
    const el = frameEl(sp, 0, 0, 0, { attrs: `data-bg="${o.name || "thing"}"` });
    el.style.transform = `translate(${Math.round(x - sp.w / 2)}px,${Math.round(by - sp.h)}px)`;
    if (!C.tied) el.dataset.sfFixed = "";
    (o.over ? front : layer).appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: o.ms || 500 });
    return el;
  };
  const box = (name, css, over) => {
    const el = document.createElement("div");
    el.dataset.bg = name;
    if (!C.tied) el.dataset.sfFixed = "";
    el.style.cssText = `position:absolute;left:0;top:0;${css}`;
    (over ? front : layer).appendChild(el);
    return el;
  };
  const art = (name, rows, k = 2, x = 0, by = y, over) => {
    const sp = paint([rows], k, true, BG_PAL);
    return prop(sp, x, by, { name, over });
  };
  // ---- people
  const idx = (a, name, d) => POSES.indexOf(name) + (p.wind && d < 0 ? N : 0);
  const set = (a, name, d = a.d) => C.pose(a, idx(a, name, d), d);
  const make = (who) => {
    const a = C.actor(S[who], FOLK.name);
    a.el.style.opacity = "0";
    a.el.dataset.bgWho = who;
    C.place(a, -300, -300);
    LOOKS.dress(run, a.el, look, { umbrella: null, strips: { snow: S[who + "Snow"] } });
    a.strips = a.el.querySelectorAll("img.st");
    a.who = who;
    if (look.breath) follow(run, a.el, mist(a), 150);
    return a;
  };
  // a breath in the cold, 10 × 6 with a blue-grey edge, from the mouth; the
  // athlete's shoulders steam as well
  const cloud = (x, by, rise_, w = 10, h = 6) => {
    const el = box("breath", `width:${w}px;height:${h}px;border-radius:50%;background:#f4f8ff;border:1px solid #7f93b0;box-sizing:border-box;opacity:0`, true);
    run.fx(el, [{ transform: `translate(${x - w / 2}px,${by}px) scale(.6)`, opacity: 0 }, { opacity: 0.95, offset: 0.3 }, { transform: `translate(${x - w / 2}px,${by - rise_}px) scale(1.2)`, opacity: 0 }], { duration: 1100 }).finished.then(() => el.remove(), () => el.remove());
  };
  const mist = (a) => {
    let next = performance.now() + Math.random() * 900;
    return (at, el) => {
      const now = performance.now();
      if (now < next || !shown(el)) return;
      next = now + 1500 + Math.random() * 600;
      const s = SPEC[a.who];
      cloud(at.x + at.d * 11, at.top + (s.head + 5) * 2, 6);
      if (a.who === "athlete") for (const d of [-9, 9]) cloud(at.x + d, at.top + s.torso * 2 - 2, 16, 8, 12);
    };
  };
  const show = (a) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 0 }, { ...C.at(a, a.x, a.y), opacity: 1 }], 350);
  const hide = async (a) => { await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 350)); a.el.style.opacity = "0"; return true; };
  // walk to x (walking frames base0 … base0+3); splashes under boots in rain
  const go = async (a, x, v = speed, base = "w0", stop = "stand") => {
    const d = x < a.x ? -1 : 1, from = a.x, ms = (Math.abs(x - from) / v) * 1000;
    if (ms > 30) {
      C.cycle(a, idx(a, base, d), 4, base[0] === "k" ? 760 : 560, d);
      if (p.wet && (a.who === "piper" || a.who === "leader" || a.who === "drummer")) for (let t = 280; t < ms; t += 380) run.later(t, () => { if (!C.halted && a.el.isConnected) puff(run, from + ((x - from) * t) / ms, a.y - 2, { n: 4, spread: 18, colour: "#6fb4f0" }); });
      a.x = x;
      await $(C.move(a.el, [C.at(a, from, a.y), C.at(a, x, a.y)], ms));
    }
    set(a, stop, d);
  };
  // in at the card's end (side -1 left, 1 right): faded in standing, then walks
  const enter = async (a, side, x, o = {}) => {
    const x0 = side < 0 ? X(a.w / 2 - 6) : G.x1 - a.w / 2 + 6;
    C.place(a, x0, o.y || y, side < 0 ? 1 : -1);
    set(a, "stand");
    await $(show(a));
    await go(a, x, o.speed, o.base);
    if (o.dir) set(a, o.pose || "stand", o.dir);
  };
  const leave = async (a, side, o = {}) => {
    await go(a, side < 0 ? X(a.w / 2 - 6) : G.x1 - a.w / 2 + 6, o.speed, o.base);
    await hide(a);
  };
  const all = (list) => $(Promise.all(list).then(() => true));
  const later = async (ms, f) => { await $(C.wait(ms)); return f(); };
  const grass = () => {
    const tuft = p.wind ? ["..X..X.X", ".X..X.X.", "XX.XXXX."] : [".X..X.X.", ".X.XX.X.", "XXXXXXXX"];
    for (let u = 8; u < W - 8; u += 34) art("grass", tuft, 2, X(u), y + 1);
  };
  const backHill = () => {
    const w = Math.min(96, Math.round(W / 4)), el = art("hill", hillArt(w, 22, false, p.snow), 2, G.x1 - w - 4, y);
    el.style.filter = "opacity(.85)";
  };
  const hotThings = (x) => {
    if (!p.hot) return null;
    const pail = prop(props().bucket, x, y, { name: "bucket" });
    return { pail, sponge: prop(props().sponge, x + 5, y - 17, { name: "sponge" }) };
  };
  // the onlookers: coats by the weather, in rain their hoods
  const crowd = async (names, spots, side = -1) => {
    const list = names.map((n) => make(n));
    await all(list.map((a, i) => later((names.length - 1 - i) * 420, () => enter(a, side, spots[i], { dir: -side }))));
    return list;
  };
  const clap = (list, ms, big) => C.hold(list.map((a) => [a, big ? [idx(a, "cheer", a.d), idx(a, "clap1", a.d)] : [idx(a, "clap0", a.d), idx(a, "clap1", a.d)]]), ms, big ? 230 : 300);
  const done = () => { for (const el of [layer, front]) run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()); };
  return { S, W, y, X, G, layer, front, speed, fade, prop, box, art, idx, set, make, show, hide, go, enter, leave, all, later, grass, backHill, hotThings, crowd, clap, done, cloud };
}

// ---- the caber
// Where the hand of a pose is, from the actor's middle and feet, facing right.
const HAND = (who, pose) => {
  const s = SPEC[who], a = POSE[pose].a || DOWN, last = a[a.length - 1], lean = POSE[pose].lean || 0;
  const drop = (POSE[pose].drop || 0) + (POSE[pose].legs === "kneel" ? Math.round((FOOT - s.hip) * 0.45) : 0);
  return { x: (11 + lean + s.r - 1 + last[0] + 2) * 2 - (GW + 2), y: (GH + 2) - (s.torso + drop + 2 + last[1]) * 2 - 4 };
};
function caberOn(T, run, C, L) {
  const sp = props().caber, el = frameEl(sp, 0, 0, 0, { attrs: 'data-bg="caber"' });
  el.firstChild.style.height = L + 2 + "px";
  const img = el.querySelector("img");
  Object.assign(el.style, { width: sp.w + "px", height: L + 2 + "px", transformOrigin: "50% 100%" });
  Object.assign(img.style, { height: L + 2 + "px", imageRendering: "pixelated" });
  // at (bx, by): its thin end; deg: 0 standing, 90 pointing right
  const at = (bx, by, deg) => ({ transform: `translate(${Math.round(bx - sp.w / 2)}px,${Math.round(by - L - 2)}px) rotate(${deg.toFixed(1)}deg)` });
  const c = { el, L, x: 0, y: 0, deg: 0, at };
  c.put = (bx, by, deg) => { Object.assign(c, { x: bx, y: by, deg }); Object.assign(el.style, at(bx, by, deg)); };
  c.path = (list, ms, easing) => {
    const [bx, by, deg] = list[list.length - 1];
    const kf = [at(c.x, c.y, c.deg), ...list.map((q) => at(...q))];
    Object.assign(c, { x: bx, y: by, deg });
    return C.move(el, kf, ms, easing);
  };
  T.layer.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  return c;
}

const SCENES = {
  async field(T, run, ctx, p, C) {
    const { X, W, y } = T;
    T.backHill(); T.grass();
    const judge = T.make("judge"), L = Math.min(168, Math.max(128, W - 150));
    const spot = X(Math.min(W - 30, Math.max(W * 0.74, L + 66)));
    await T.enter(judge, 1, spot, { dir: -1 });
    T.set(judge, "peg");
    await $(C.wait(700));
    const h = HAND("judge", "peg");
    T.prop(props().peg, judge.x - h.x - 1, y + 1, { name: "peg", ms: 100 });
    await $(C.wait(800));
    T.set(judge, "stand");
    await $(C.wait(400));
    // the athlete, the trunk on his shoulder like a loaf of bread
    const big = T.make("athlete"), cab = caberOn(T, run, C, L), sh = 44;
    const start = X(20), mid = X(Math.min(W * 0.46, spot - X(0) - 44));
    cab.put(start - L / 2, y - sh, 90);
    C.place(big, start, y, 1);
    T.set(big, "shoulder");
    await $(T.show(big));
    const ms = (Math.max(1, mid - start) / 40) * 1000;
    C.cycle(big, T.idx(big, "sh0", 1), 4, 640, 1);
    big.x = mid;
    await T.all([C.move(big.el, [C.at(big, start, y), C.at(big, mid, y)], ms), cab.path([[mid - L / 2, y - sh, 90]], ms)]);
    T.set(big, "shoulder");
    await $(C.wait(400));
    T.set(big, "bend");
    await $(cab.path([[mid - L / 2, y - 7, 90]], 700, "ease-in"));
    puff(run, mid - L / 2 + 8, y - 4); puff(run, mid + L / 2 - 8, y - 4);
    await $(C.wait(300));
    await $(C.hold([[big, [T.idx(big, "rub0", 1), T.idx(big, "rub1", 1)], 1]], 1400, 260));
    T.set(big, "stand");
    const boy = T.make("boy");
    await T.enter(boy, -1, mid - L / 2 - 8, { dir: 1 });
    T.set(boy, "strain");
    await $(C.wait(400));
    for (let i = 0; i < 4; i++) { bob(run, boy, [0, -3, 0], 420); await $(C.wait(550)); }
    T.set(boy, "stand");
    await $(C.wait(700));
    T.set(big, "nod");
    await $(C.wait(1200));
    await T.all([T.leave(boy, -1), T.leave(judge, 1, { speed: 60 })]);
    await T.leave(big, 1, { speed: 60 });
  },

  async march(T, run, ctx, p, C) {
    const { X, W, y } = T, bottom = !C.tied;
    const gap = Math.max(27, Math.min(42, (W - 90) / 4.4));
    if (!bottom && W >= 240) {
      const hs = props()[p.snow ? "houseSnow" : "house"];
      for (const u of [0.24, 0.66]) T.prop(hs, X(W * u), y, { name: "house" }).style.filter = "opacity(.7)";
    }
    const names = ["leader", "piper", "piper", "drummer"];
    const band = names.map((n) => T.make(n));
    const note = (x) => { if (!C.halted) rise(run, run.stage, props().pipeNote, x, y - 46, { up: 30, ms: 1500 }); };
    if (bottom) {
      const v = Math.max(speedOf(innerWidth), 70);
      for (let i = 0; i < 4; i++) note(30 + i * 26);
      await T.all(band.map(async (a, i) => {
        C.place(a, -30 - i * 34, y, 1);
        a.el.style.opacity = "";
        await T.go(a, innerWidth + 150 - i * 34, v, "k0");
      }));
      return;
    }
    const farmer = T.make("farmer"), boy = gap >= 27 && W >= 200 ? T.make("boy") : null;
    await T.enter(farmer, 1, X(W - 17), { dir: -1, pose: "pock" });
    for (let i = 0; i < 3; i++) { note(X(14 + i * 14)); await $(C.wait(450)); }
    const lead = X(W - 52), v = Math.max(34, W / 11);
    let going = true;
    const tick = () => { if (!going || C.halted) return; if (band[0].el.isConnected && shown(band[0].el)) note(band[0].x); run.later(900, tick); };
    tick();
    const x0 = X(18);
    // leader first, each a body width behind the one before
    await T.all(band.map((a, i) => T.later((i * gap * 1000) / v, async () => {
      C.place(a, x0, y, 1);
      T.set(a, "stand");
      await $(T.show(a));
      await T.go(a, lead - i * gap, v);
    })).concat([
      T.later((gap * 2 * 1000) / v, () => T.set(farmer, "stand", -1)),
      boy ? T.later((gap * 4.2 * 1000) / v, async () => {
        C.place(boy, x0, y, 1);
        await $(T.show(boy));
        await T.go(boy, lead - 3 * gap - 38, v, "k0");
      }) : Promise.resolve(),
    ]));
    // marking time: the boy knees very high; the leader looks back, and lifts his
    const step = (a, base, ms) => C.cycle(a, T.idx(a, base, a.d), 4, ms, a.d);
    for (const a of band.slice(1)) step(a, "w0", 760);
    if (boy) step(boy, "k0", 560);
    step(band[0], "w0", 760);
    await $(C.wait(1600));
    T.set(band[0], "back");
    await $(C.wait(1000));
    step(band[0], "lb0", 620);
    await $(C.wait(2600));
    going = false;
    // about turn, and back the way they came
    await T.all([...(boy ? [boy] : []), ...band.slice().reverse()].map(async (a) => {
      await T.go(a, a.who === "drummer" && boy ? x0 + 38 : x0, v, a === boy ? "k0" : "w0"); // the boy stays clear of the drum
      await T.hide(a);
    }));
    await T.leave(farmer, 1);
  },

  async caber(T, run, ctx, p, C, G, card) {
    const { X, W, y } = T;
    // the trunk lies to the right of where it will stand, he lifts from beyond
    // its thick end, goes left with it and throws it to the left
    const L = Math.max(128, Math.min(card.len, Math.floor((W - 60) / 2)));
    const foot = W - 30 - L, run_ = Math.max(4, Math.min(56, W - 40 - 2 * L));
    const K = caberPlan(L, foot, run_, p.storm);
    T.backHill(); T.grass();
    const cab = caberOn(T, run, C, L);
    cab.put(X(K[0].bx), y - K[0].up, K[0].deg);
    const things = T.hotThings(X(foot + L * 0.55));
    const big = T.make("athlete");
    const names = W >= 440 ? ["mother", "boy", "farmer"] : ["boy", "farmer"];
    let crowd = [];
    const gather = async () => {
      crowd = names.map((n) => T.make(n));
      await T.all(crowd.map((a, i) => T.later(i * 350, () => T.enter(a, 1, X(W - 14 - i * 24), { dir: -1, speed: 80 }))));
    };
    if (things) {
      // the heat: the sponge out of the pail, dripping, over his brow
      const bx = foot + L * 0.55;
      await T.enter(big, 1, X(bx + handOf("cMid").dx + 11), { dir: -1, speed: 80 });
      const sp = things.sponge, sw = props().sponge;
      const spot = (x, by) => `translate(${Math.round(x - sw.w / 2)}px,${Math.round(by - sw.h)}px)`;
      const rest = spot(X(bx + 5), y - 17);
      const hand = (pose) => spot(big.x - handOf(pose).dx, y - handOf(pose).up + 6);
      const take = async (pose, from, to) => { T.set(big, pose, -1); await $(C.move(sp, [{ transform: from }, { transform: to }], 450)); };
      T.set(big, "cMid", -1);
      await $(C.wait(300));
      await take("cChest", rest, hand("cChest"));
      await take("wipe", hand("cChest"), hand("wipe"));
      for (let i = 0; i < 5; i++) {
        const drop = T.box("thing", "width:3px;height:5px;border-radius:50%;background:#4db4ee;border:1px solid #2d5ea8;opacity:0", true);
        const x = big.x - handOf("wipe").dx - 6 + (i % 3) * 5, top = y - handOf("wipe").up + 4;
        run.fx(drop, [{ transform: `translate(${x}px,${top}px)`, opacity: 1 }, { transform: `translate(${x}px,${y - 6}px)`, opacity: 1 }], { duration: 600, easing: "ease-in" }).finished.then(() => drop.remove(), () => drop.remove());
        await $(C.wait(320));
      }
      await take("cChest", hand("wipe"), hand("cChest"));
      await take("cMid", hand("cChest"), rest);
      T.set(big, "stand", 1);
      await T.go(big, X(K[0].x), 70);
      T.set(big, "stand", -1);
    } else await T.enter(big, 1, X(K[0].x), { speed: Math.max(60, W / 6), dir: -1 });
    if (p.wet) await $(C.hold([[big, [T.idx(big, "rub0", -1), T.idx(big, "rub1", -1)], -1]], 1600, 260));
    T.set(big, K[0].pose, -1);
    // the man and the trunk move together, key by key
    let walking = null, standing = null;
    for (let i = 1; i < K.length; i++) {
      const a = K[i - 1], b = K[i], moves = [];
      if (b.walk) {
        if (walking !== b.walk) C.cycle(big, T.idx(big, b.walk, -1), b.walk === "cRun0" ? 2 : 4, b.walk === "cRun0" ? 300 : 640, -1);
      } else if (b.pose !== a.pose || walking) moves.push(T.later(b.ms / 2, () => T.set(big, b.pose, -1)));
      walking = b.walk || null;
      big.x = X(b.x);
      moves.push(C.move(big.el, [C.at(big, X(a.x), y), C.at(big, X(b.x), y)], b.ms), cab.path([[X(b.bx), y - b.up, b.deg]], b.ms));
      await T.all(moves);
      if (b.ev === "kneels") standing = gather();
      if (b.ev === "lifted") { await standing; for (const c of crowd) T.set(c, "look", -1); } // every head goes back
      if (b.ev === "stands") puff(run, X(b.bx), y - 4, { n: 9 });
    }
    const gx = K[K.length - 1].bx + L, q = K[K.length - 1].x;
    puff(run, X(gx - L + 6), y - 4, { n: 10 }); puff(run, X(gx - L / 2), y - 4, { n: 6 });
    for (const c of crowd) T.set(c, "stand", -1);
    T.set(big, "stand", -1);
    // 4: flat and straight away; the judge looks along it from its far end
    const judge = T.make("judge");
    await T.enter(judge, -1, X(Math.max(22, gx - L + 8)), { speed: Math.max(80, W / 4) });
    T.set(judge, "aim", 1);
    await $(C.wait(1900));
    T.set(judge, "stand", 1);
    await $(C.wait(200));
    for (let i = 0; i < 2; i++) { T.set(judge, "nod", 1); await $(C.wait(380)); T.set(judge, "stand", 1); await $(C.wait(300)); }
    // 5: he breathes out; the boy shows him his arm, and he feels it
    T.set(big, "puffed", 1);
    T.cloud(X(q + 14), y - 44, 12, 14, 8);
    await $(C.wait(1100));
    T.set(big, "stand", 1);
    const boy = crowd[names.indexOf("boy")], bx = q + 34;
    for (const c of crowd) if (c !== boy && c.x < X(bx + 26)) await T.go(c, X(bx + 26));
    await T.go(boy, X(bx), 70);
    T.set(boy, "flex", -1);
    await $(C.wait(700));
    T.set(big, "feel", 1);
    await $(C.wait(600));
    for (let i = 0; i < 2; i++) { bob(run, big, [0, 2, 0], 500); await $(C.wait(800)); }
    await $(C.wait(700));
    T.set(big, "nod", 1);
    await $(C.wait(900));
    T.set(boy, "stand", -1);
    await T.all([...crowd.map((c) => T.leave(c, 1, { speed: 65 })), T.leave(judge, -1, { speed: 80 }), T.later(500, () => T.leave(big, 1, { speed: 55 }))]);
  },

  async hammer(T, run, ctx, p, C, G) {
    const { X, W, y } = T;
    T.backHill(); T.grass();
    T.hotThings(X(20));
    const big = T.make("athlete"), judge = T.make("judge");
    // the judge is far off: smaller, her feet still on the edge
    Object.assign(judge.el.sq.style, { transformOrigin: "50% 100%", transform: "scale(.72)" });
    // she waits beyond the place where the hammer comes down
    const bx = X(Math.max(60, W * 0.2)), land = Math.min(X(W - 90), bx + 170);
    const ball = props().ball;
    const shaft = T.box("shaft", "width:40px;height:3px;box-sizing:content-box;border-top:1px solid #33201f;border-bottom:1px solid #33201f;background:#c99a63;transform-origin:0 50%;opacity:0", true);
    const head = T.box("hammer", "width:" + ball.w + "px;height:" + ball.h + "px;opacity:0", true);
    head.innerHTML = frameHtml(ball, 0, 0, 0);
    // the handle from the hands (hx, hy) to the ball (x, by)
    const kf = (hx, hy, x, by) => ({
      s: { transform: `translate(${hx}px,${hy - 2.5}px) rotate(${(Math.atan2(by - hy, x - hx) * 180) / Math.PI}deg) scaleX(${Math.hypot(x - hx, by - hy) / 40})`, opacity: 1 },
      h: { transform: `translate(${Math.round(x - ball.w / 2)}px,${Math.round(by - ball.h / 2)}px)`, opacity: 1 },
    });
    const move = (list, ms, ease) => T.all([C.move(shaft, list.map((k) => k.s), ms, ease), C.move(head, list.map((k) => k.h), ms, ease)]);
    // in with the hammer held by its handle, the ball hanging before him
    const sx = X(16), hc = handOf("hC1");
    const rest = (x) => kf(x + hc.dx, y - hc.up, x + hc.dx + 20, y - 12);
    C.place(big, sx, y, 1);
    T.set(big, "hC1", 1);
    await $(C.move(shaft, [rest(sx).s, rest(sx).s], 10)); await $(C.move(head, [rest(sx).h, rest(sx).h], 10));
    T.enter(judge, 1, X(W - 18), { dir: -1, speed: 70 }).catch(() => {});
    await T.all([T.show(big), C.move(shaft, [{ ...rest(sx).s, opacity: 0 }, rest(sx).s], 350), C.move(head, [{ ...rest(sx).h, opacity: 0 }, rest(sx).h], 350)]);
    const ms = ((bx - sx) / 40) * 1000;
    C.cycle(big, T.idx(big, "hC0", 1), 4, 640, 1);
    big.x = bx;
    await T.all([C.move(big.el, [C.at(big, sx, y), C.at(big, bx, y)], ms), move([rest(sx), rest(bx)], ms)]);
    T.set(big, "hC1", 1);
    await $(C.wait(500));
    // feet dug in, his back to the field, both hands at the handle's end
    T.set(big, "swing", -1);
    puff(run, bx - 10, y - 2); puff(run, bx + 10, y - 2);
    const hs = handOf("swing"), cx = bx - hs.dx, cy = y - hs.up;
    const ring = (a) => kf(cx, cy, cx + Math.cos(a) * 30, y - 76 - Math.sin(a) * 6);
    const top = -Math.PI / 2;
    await move([rest(bx), kf(cx, cy, bx + 34, y - 46), ring(top)], 500);
    for (let turn = 0; turn < 3; turn++) {
      const pts = [];
      for (let i = 0; i <= 8; i++) pts.push(ring(top + (i / 8) * 2 * Math.PI));
      T.set(big, turn % 2 ? "swing2" : "swing", -1);
      await move(pts, 1000 - turn * 180);
    }
    // round he comes and lets go: low and far, behind him
    T.set(big, "heave", -1);
    const h2 = handOf("heave"), rx = bx + h2.dx * -1, ry = y - h2.up, x0 = rx + 30, y0 = y - 70;
    await move([ring(top), kf(rx, ry, x0, y0)], 160);
    const flight = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10, x = x0 + (land - x0) * u, by = y0 + (y - 9 - y0) * u - Math.sin(Math.PI * u) * 14;
      flight.push(kf(x - 28, by - 2 - 5 * u, x, by));
    }
    await move(flight, 1500);
    puff(run, land, y - 3, { n: 9 });
    await $(C.wait(300));
    // he does not look after it: he looks at the judge
    T.set(big, "cross", 1);
    await $(C.wait(1500));
    // she walks and walks, small already, and puts down her peg
    await T.go(judge, land + 28, 16);
    T.set(judge, "peg", -1);
    await $(C.wait(800));
    T.prop(props().peg, judge.x - HAND("judge", "peg").x * 0.72 - 1, y + 1, { name: "peg", ms: 100 });
    await $(C.wait(800));
    T.set(judge, "stand", -1);
    T.set(big, "nod", 1);
    await $(C.wait(1400));
    await T.all([T.leave(judge, 1, { speed: 50 }), T.leave(big, -1, { speed: 55 }), T.fade(shaft, 1, 0, 1200), T.fade(head, 1, 0, 1200)]);
  },

  async dancer(T, run, ctx, p, C, G) {
    const { X, W, y } = T, deck = 8;
    T.grass();
    const full = W >= 270, mid = W >= 210;
    const holding = p.storm && mid; // two onlookers hold the tent's poles
    const stageX = X(full ? Math.max(holding ? 190 : 172, W * 0.55) : W / 2), pipeX = stageX + (holding ? 86 : 54), athX = stageX - (holding ? 88 : 56);
    const plat = T.box("platform", `width:66px;height:${deck}px;background:repeating-linear-gradient(90deg,#b98a55 0 9px,#8a5a2c 9px 11px);border:1px solid #33201f;box-sizing:border-box;transform:translate(${stageX - 33}px,${y - deck}px)`);
    T.fade(plat, 0, 1);
    let tent = null;
    if (p.wet) {
      tent = T.box("tent", `width:92px;height:96px;transform:translate(${stageX - 46}px,${y - 96}px)`);
      tent.innerHTML = '<svg width="92" height="96" viewBox="0 0 92 96"><path d="M2 20 L46 2 L90 20 L90 26 L2 26 Z" fill="#e4dfd0" stroke="#33201f" stroke-width="2"/><path d="M6 26 V95 M86 26 V95" stroke="#8a8f99" stroke-width="4"/></svg>';
      T.fade(tent, 0, 1);
    }
    const piper = T.make("leader");
    const girl = T.make("dancer");
    const names = full ? ["boy", "mother", "farmer"] : mid ? ["farmer"] : [];
    const big = mid ? T.make("athlete") : null;
    const room = athX - X(0) - 26, spots = names.map((n, i) => X(14 + i * Math.min(26, room / 3.4)));
    const holders = holding && names.length >= 1;
    await T.all([
      T.enter(piper, 1, pipeX, { dir: -1, speed: 70 }),
      ...(big ? [T.later(200, () => T.enter(big, -1, athX, { dir: 1, speed: 70 }))] : []),
    ]);
    let crowd = [];
    if (names.length) crowd = await T.crowd(names, spots);
    // in storm two of them hold the tent's poles
    if (holders) {
      const a = crowd[crowd.length - 1];
      T.set(a, "stand", 1);
    }
    // the left holder comes to his pole in front of the athlete's place
    if (holders) { const a = crowd[crowd.length - 1]; await T.go(a, stageX - 55, 60); T.set(a, "pole", 1); }
    C.place(girl, stageX - 24, y, 1);
    await $(T.show(girl));
    await T.go(girl, stageX - 20, 30);
    // up onto the boards
    await $(C.move(girl.el, [C.at(girl, stageX - 20, y), C.at(girl, stageX - 8, y - deck - 10), C.at(girl, stageX, y - deck)], 500));
    C.place(girl, stageX, y - deck, 1);
    if (holders) { const b = T.make("judge"); b.el.dataset.bgHolder = ""; await T.enter(b, 1, stageX + 55, { dir: -1, pose: "pole", speed: 80 }); crowd.push(b); }
    await $(C.wait(300));
    T.set(girl, "bow", 1);
    await $(C.wait(1100));
    if (p.snow) C.swap(girl, SETS["plain" + (p.wind ? "W" : "")]().dancer);
    T.set(girl, "stand", 1);
    await $(C.wait(500));
    const note = () => { if (!C.halted) rise(run, run.stage, props().pipeNote, piper.x - 12, y - 48, { up: 28, ms: 1500, dx: -8 }); };
    const beat = 330;
    for (let i = 0; i < 26; i++) {
      const dir = Math.floor(i / 4) % 2 ? -1 : 1;
      T.set(girl, i % 2 ? "d1" : "d0", dir);
      bob(run, girl, [0, -5, 0], beat);
      for (const a of crowd) if (!(holders && ("bgHolder" in a.el.dataset || a === crowd[names.length - 1]))) T.set(a, i % 2 ? "nod" : "look", 1);
      if (i % 3 === 0) note();
      await $(C.wait(beat));
    }
    // the last leap, landing without a sound
    for (const a of crowd) if (!holders) T.set(a, "look", 1);
    T.set(girl, "leap", 1);
    await $(C.move(girl.el, [C.at(girl, stageX, y - deck), C.at(girl, stageX, y - deck - 18)], 320, "ease-out"));
    await $(C.wait(120));
    await $(C.move(girl.el, [C.at(girl, stageX, y - deck - 18), C.at(girl, stageX, y - deck)], 380, "ease-in"));
    T.set(girl, "stand", 1);
    await $(C.wait(700));
    if (big) await $(C.hold([[big, [T.idx(big, "tap0", 1), T.idx(big, "tap1", 1)], 1]], 3000, 420));
    T.set(girl, "bow", 1);
    await $(C.wait(1100));
    T.set(girl, "stand", 1);
    await $(C.move(girl.el, [C.at(girl, stageX, y - deck), C.at(girl, stageX - 8, y - deck - 8), C.at(girl, stageX - 22, y)], 500));
    C.place(girl, stageX - 22, y, -1);
    await T.all([T.leave(girl, -1, { speed: 60 }), ...crowd.map((a) => T.leave(a, "bgHolder" in a.el.dataset ? 1 : -1, { speed: 70 })), ...(big ? [T.leave(big, -1, { speed: 60 })] : []), T.leave(piper, 1, { speed: 60 })]);
  },

  async hillrace(T, run, ctx, p, C, G, card) {
    const { X, W, y } = T;
    T.grass();
    const H = Math.max(56, Math.min(76, card.room - 14)), HW = Math.min(150, Math.round(W * 0.48)), hx = G.x1 - HW - 2;
    T.art("hill", hillArt(Math.round(HW / 2), Math.round(H / 2), true, p.snow), 2, hx + HW / 2, y);
    const names = ["runnerW", "lad1", "lad2", "stout"];
    const gap = Math.max(22, Math.min(28, (hx - X(0) + HW * 0.2 - 66) / 3));
    const run4 = names.map((n) => T.make(n));
    const crowd = W >= 300 ? [T.make("mother"), T.make("farmer")] : [T.make("farmer")];
    const x0 = X(crowd.length * 26 + 18), spots = names.map((n, i) => x0 + i * gap);
    // the runners come to their start first, then those who watch
    await T.all(run4.map((a, i) => T.later((3 - i) * 700, () => T.enter(a, -1, spots[i], { dir: 1, speed: 80 }))));
    await T.all(crowd.map((a, i) => T.later((crowd.length - 1 - i) * 600, () => T.enter(a, -1, X(14 + i * 24), { dir: 1 }))));
    // the fog takes the top of the hill
    if (p.fog) {
      const fog = T.box("fog", `width:${HW + 24}px;height:${Math.round(H * 0.6)}px;border-radius:40%;background:linear-gradient(#c3c9d1 70%,rgba(195,201,209,0));filter:blur(3px);transform:translate(${hx - 12}px,${y - H - 10}px)`, true);
      T.fade(fog, 0, 0.97);
    }
    await $(C.wait(700));
    // the path up the hill: [x, y above the card, size]
    const path = [[hx + HW * 0.22, 0, 0.9], [hx + HW * 0.64, H * 0.32, 0.65], [hx + HW * 0.4, H * 0.55, 0.5], [hx + HW * 0.5, H * 0.84, 0.36]];
    const kf = (a, [px_, up, k]) => ({ transform: `${C.at(a, px_, y - up).transform} scale(${k})` });
    const travel = async (a, pts, ms, dir) => {
      C.cycle(a, T.idx(a, "w0", dir), 4, 260, dir);
      for (let i = 1; i < pts.length; i++) {
        const d = pts[i][0] < pts[i - 1][0] ? -1 : 1;
        C.cycle(a, T.idx(a, "w0", d), 4, 260, d);
        await $(C.move(a.el, [kf(a, pts[i - 1]), kf(a, pts[i])], ms / (pts.length - 1)));
      }
    };
    for (const a of run4) a.el.style.transformOrigin = "50% 100%";
    const up = [8200, 7400, 8000, 10200];
    await T.all(run4.map((a, i) => T.later(i * 350, async () => {
      await travel(a, [[spots[i], 0, 1], ...path], up[i] * 0.75, 1);
      T.set(a, "stand", -1);
      await $(C.wait(700));
    })));
    // down they come: the wiry woman first, the stout man last and alone
    const down = [...path].reverse(), after = [0, 1500, 2300, 6500], took = [5200, 5600, 6000, 8500];
    await T.all(run4.map((a, i) => T.later(after[i], async () => {
      if (i === 3) { C.swap(a, T.S.flush); }
      await travel(a, [...down, [spots[i], 0, 1]], took[i], -1);
      if (i === 0) { T.set(a, "hips", -1); T.clap(crowd, 1100).catch(() => {}); }
      else if (i < 3) { T.set(a, "stand", -1); T.clap(crowd, 900).catch(() => {}); }
      else T.set(a, "puffed", -1);
    })));
    // and everyone claps loudest for him
    for (const a of run4.slice(1, 3)) T.set(a, "clap0", 1);
    T.set(run4[0], "clap0", 1);
    await T.all([T.clap([...crowd, run4[1], run4[2]], 3600, true), C.hold([[run4[0], [T.idx(run4[0], "clap0", 1), T.idx(run4[0], "clap1", 1)], 1]], 3600, 300)]);
    for (const a of run4) a.el.style.transformOrigin = "";
    await T.all([...crowd.map((a) => T.leave(a, -1, { speed: 70 })), ...run4.map((a, i) => T.later((3 - i) * 0, () => T.leave(a, 1, { speed: 90 })))]);
  },
};
const speedOf = (w) => Math.max(48, w / 14);

// ---- play
// the px a scene needs between its card and the weather strip
const ROOM = { caber: 154, hammer: 96, dancer: 100, field: 68, march: 68, hillrace: 68 };
function stageFor(run, name) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.r - c.l >= NEED[name] && c.top - KEEP.y >= ROOM[name]);
  if (!cards.length) return null;
  const sorted = blankFirst(upperCards(cards, NEED[name], 0.98), { w: NEED[name], up: name === "caber" ? 190 : 90 });
  const c = (sorted.length ? sorted : cards)[0];
  return { c, room: c.top - KEEP.y, len: caberLen(c.top - KEEP.y) };
}
async function play(run, ctx) {
  const D = diaryOf(run, "bgDate"), p = planOf(ctx, D.st);
  if (!p.list.length) return;
  if (!(await run.settle(1200))) return;
  const wide = DECOR.forPass(run.owner).some((c) => c.r - c.l >= 180);
  const picked = {};
  const next = wide ? nextScene(ctx, D.st, (n) => (picked[n] = stageFor(run, n)) != null) : { name: "march", next: D.st[ctx.phase] || 0 };
  if (!next) return;
  const name = next.name, card = picked[name];
  D.st = { ...D.st, [ctx.phase]: next.next, last: name, noonDone: D.st.noonDone || p.noon };
  const legs = card ? [cardLeg(card.c, 1, MARGIN)] : null;
  let T = null;
  await castPass(run, { side: 1, legs, halt: () => T && T.done() }, async (C) => {
    const G = legs ? legs[0] : { c: null, x0: 0, x1: innerWidth, y: innerHeight - 2 };
    T = makeScene(run, ctx, p, C, G);
    T.layer.dataset.bgName = name;
    run.stage.appendChild(T.front);
    await SCENES[name](T, run, ctx, p, C, G, card);
  });
  if (T) T.done();
}

defineSeason({
  id: "braemar-gathering-gb",
  name: "Braemar Gathering",
  aka: ["Braemar Royal Highland Gathering"],
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.nthWeekday(9, 6, 1),
  region: "Scotland",
  parts: { lead: { days: 0 }, day: { phases: ["morning", "afternoon"] }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    actor: { name: "a figure at the games", select: '[data-sf-actor="gamesfolk"]' },
  },
  internals: { ART, SETS, BG_PAL, SPEC, POSE, POSES, GW, GH, MORNING, AFTERNOON, sceneOf, planOf, nextScene, caberLen, caberPlan, handOf, NEED, bgFrame, PROP_ART },
});
