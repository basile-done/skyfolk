// jul-se: Jul, Christmas in Sweden, 24–26 Dec (lead-up 23 Dec: the spruce carried in and dressed, a straw goat set beside it; 24th: bread dipped in the pot and the julbord, the father slips out and the jultomte knocks in his slippers, porridge on the step at night; 25th: the empty bowl, the walk to church at dawn, visits; 26th: visits and parcels)
//
// Only what the sources record (the research entry jul-se): the spruce
// dressed a few days before and the straw goat (a5), the julbord (a2), bread
// in the ham broth (a3), the jultomte with a red cap and a white beard
// played by one of the family (a1), porridge for the farm tomte (a4), the
// julotta at dawn (a6) and visits. The farm tomte is never drawn, no
// television, no holy family, no red suit, no reindeer. Shown as its own:
// the checked slippers, the goat turned to the tree, the empty bowl.
// No umbrellas: hands carry; coats and hoods are the show's own.
//
// The scenes (sceneOf gives their order by part and phase, planOf the one):
//   quiet, fetch, dress, goat (23rd); dip, julbord, tomte, gifts, porridge
//   (24th); bowl, julotta, visit (25th, 26th).

// ---- palettes
const JS_PAL = {
  ...PAL,
  s: "#f0c49a", N: "#a8704a", T: "#d9a57c", a: "#6b4226", k: "#2a2622", w: "#e9e6de", m: "#9c4a40",
  M: "#c79a2c", G: "#878c93", D: "#2f6040", U: "#4a70b0", R: "#c23a34", J: "#34506e", B: "#5d4a38", P: "#6a486c", K: "#4c6b4a", Q: "#9a5233",
  r: "#c23a34", c: "#f0e2c0", Y: "#d9a23a", h: "#ead58a", q: "#b0944a", l: "#a47c4e", z: "#6e5030", W: "#8a5c36", f: "#ffd877", t: "#b9651f",
  i: "#c6d4e4", p: "#a8432f", H: "#e0987a", e: "#4f8a45", j: "#2b6b37", E: "#d8b45a",
};
const JS_CHURCH_PAL = { ...PAL, U: "#ded6c4", V: "#8a4b3a", K: "#3b3440", L: "#ffd877", C: "#3f372f" };

// ---- the people: one figure drawn pose by pose, facing right, 22 wide
const JS_POSES = ["stand", "w0", "w1", "w2", "w3", "reach", "hold", "up", "wave", "wave2", "chin", "brow", "wide", "pockets", "turn", "down", "lookup", "bend", "push", "sit", "sitEar", "sitOut", "carry", "ride", "measure", "low", "windBeard", "cheer", "sitUp", "patUp", "pick", "rideReach"];
const F = Object.fromEntries(JS_POSES.map((p, i) => [p, i]));
// who: h the grid's height, top the first head row, torso the first row of the
// body, hip the first row of the legs, x0 x1 the body, skin, hair, style,
// body, legs, shoes.
const JS_WHO = {
  father: { h: 23, top: 5, torso: 11, hip: 17, skin: "s", hair: "a", style: "short", body: "M", legs: "G", slippers: true, coat: "J" },
  tomte: { h: 23, top: 5, torso: 11, hip: 17, skin: "s", hair: "a", style: "short", body: "M", legs: "G", slippers: true, cap: true, coat: "J" },
  mother: { h: 23, top: 5, torso: 11, hip: 18, skin: "N", hair: "k", style: "knot", body: "D", legs: "D", dress: true, coat: "Q" },
  grandma: { h: 21, top: 5, torso: 11, hip: 16, skin: "s", hair: "w", style: "bun", body: "U", legs: "G", coat: "K" },
  girl: { h: 19, top: 4, torso: 10, hip: 14, skin: "T", hair: "k", style: "plaits", body: "R", legs: "J", kid: true, coat: "R" },
  boy: { h: 17, top: 4, torso: 10, hip: 13, skin: "T", hair: "a", style: "curls", body: "u", stripes: "n", legs: "G", kid: true, coat: "Q" },
  old: { h: 23, top: 5, torso: 11, hip: 17, skin: "s", hair: "w", style: "short", body: "B", legs: "k", coat: "B" },
  young: { h: 22, top: 5, torso: 11, hip: 17, skin: "T", hair: "a", style: "long", body: "P", legs: "k", coat: "P" },
};
// o: outfit ("in", "hot", "coat", "hood", "shirt"), item (in the front hand).
function jsFigure(who, pose, o = {}) {
  const P = JS_WHO[who], g = grid(22, P.h), outfit = o.outfit || "in";
  const coat = outfit === "coat" || outfit === "hood", shirt = outfit === "shirt", hot = outfit === "hot";
  const S = P.skin, body = coat ? P.coat : shirt ? "n" : P.body, legs = P.legs;
  const sit = pose === "sit" || pose === "sitEar" || pose === "sitOut" || pose === "sitUp", ride = pose === "ride" || pose === "rideReach";
  const bend = pose === "bend" || pose === "low";
  const drop = sit ? P.h - P.hip - 2 : 0; // a sitting figure's body comes down to the floor
  const lean = bend ? (pose === "low" ? 2 : 3) : pose === "push" ? 2 : 0, dip = bend ? (pose === "low" ? 2 : 3) : 0;
  const x0 = P.kid ? 9 : 8, x1 = 13, tor = P.torso + drop, hip = P.hip + drop;
  // ---- legs
  const L = x0, R = x1 - 1;
  if (sit) {
    for (let y = P.h - 2; y < P.h; y++) hl(g, x0, x1 + 4, y, legs);
    hl(g, x1 + 4, x1 + 5, P.h - 2, "k"); hl(g, x1 + 4, x1 + 5, P.h - 1, "k");
  } else if (ride) {
    for (let y = hip - 1; y < hip + 1; y++) hl(g, x0, x1 + 2, y, legs);
    for (let y = hip + 1; y < P.h; y++) hl(g, x1 + 1, x1 + 2, y, legs);
  } else {
    const step = pose === "w0" ? 2 : pose === "w2" ? -2 : pose === "push" ? 1 : 0;
    const foot = (bx, off, back) => {
      const n = P.h - 1 - hip;
      for (let i = 0; i < n; i++) hl(g, bx + Math.round((off * i) / n), bx + 1 + Math.round((off * i) / n), hip + i, shirt ? S : legs);
      const fx = bx + off;
      if (P.slippers) { // checked slippers, wider than a shoe
        for (let y = P.h - 2; y < P.h; y++) for (let x = fx - (back ? 1 : 0); x <= fx + (back ? 1 : 2); x++) px(g, x, y, (x + y) % 2 ? "r" : "c");
      } else hl(g, fx, fx + (back ? 1 : 2), P.h - 1, shirt ? S : "k");
    };
    foot(L - (P.slippers ? 1 : 0), -step, true);
    foot(R + (P.slippers ? 1 : 0), step, false);
  }
  // ---- body
  const tb = sit ? P.h - 2 : hip;
  for (let y = tor; y < tb; y++) {
    const k = bend ? Math.round((lean * (tb - 1 - y)) / Math.max(1, tb - 1 - tor)) : 0;
    hl(g, x0 + k, x1 + k, y + (bend ? Math.round((dip * (tb - 1 - y)) / Math.max(1, tb - tor)) : 0), P.stripes && !coat && !shirt && (y - tor) % 2 ? P.stripes : body);
  }
  if (P.dress && !coat && !sit) for (let y = hip - 1; y < P.h - 2; y++) hl(g, x0 - (y > hip ? 1 : 0), x1 + (y > hip ? 1 : 0), y, body);
  if ((coat || shirt) && !sit && !ride) for (let y = hip - 1; y < P.h - (shirt ? 2 : 3); y++) hl(g, x0 - (y > hip ? 1 : 0), x1 + (y > hip ? 1 : 0), y, body);
  if (coat) for (let y = tor + 1; y < hip + 1; y += 2) px(g, x1 - 1 + Math.round(lean / 2), y + Math.round(dip / 2), "k");
  // ---- head
  const hx = lean + (pose === "down" ? 1 : 0) + (pose === "lookup" ? -1 : 0), hy = P.top + drop + dip + (pose === "down" ? 2 : 0) - (pose === "lookup" ? 1 : 0);
  const X = (x) => x + hx, H = P.hair, left = pose === "turn";
  const face = () => {
    hl(g, X(9), X(12), hy, H); hl(g, X(8), X(13), hy + 1, H);
    for (let y = 2; y <= 4; y++) { hl(g, X(8), X(13), hy + y, S); px(g, X(left ? 13 : 8), hy + y, H); }
    hl(g, X(9), X(12), hy + 5, S);
    const e = pose === "down" && !P.cap ? 4 : 3;
    const eyes = left ? [8, 10] : [10, 12];
    for (const x of eyes) px(g, X(x), hy + e - (pose === "lookup" ? 1 : 0), "k");
    px(g, X(left ? 9 : 11), hy + 5, "m");
  };
  face();
  if (P.style === "knot") { hl(g, X(7), X(8), hy, H); hl(g, X(6), X(8), hy + 1, H); hl(g, X(7), X(8), hy + 2, H); }
  if (P.style === "bun") { hl(g, X(8), X(9), hy - 1, H); hl(g, X(7), X(8), hy + 1, H); px(g, X(7), hy + 2, H); }
  if (P.style === "long") for (let y = 1; y <= 7; y++) hl(g, X(7), X(8), hy + y, H);
  if (P.style === "plaits") {
    hl(g, X(9), X(12), hy - 1, H);
    for (let y = 2; y <= 4; y++) px(g, X(left ? 13 : 8), hy + y, S);
  }
  if (P.style === "curls") { for (const x of [8, 10, 12]) px(g, X(x), hy - 1, H); hl(g, X(7), X(14), hy, H); hl(g, X(8), X(13), hy + 1, H); px(g, X(7), hy + 2, H); px(g, X(14), hy + 1, H); }
  if (outfit === "hood") { hl(g, X(9), X(12), hy - 1, P.coat); hl(g, X(8), X(13), hy, P.coat); hl(g, X(7), X(14), hy + 1, P.coat); for (let y = 2; y <= 5; y++) { hl(g, X(7), X(8), hy + y, P.coat); px(g, X(14), hy + y, P.coat); } }
  if (P.cap) {
    // a red pointed cap, its tip bent back
    hl(g, X(8), X(13), hy, "r"); hl(g, X(8), X(13), hy + 1, "n"); hl(g, X(9), X(12), hy - 1, "r"); hl(g, X(8), X(11), hy - 2, "r"); hl(g, X(7), X(10), hy - 3, "r"); hl(g, X(5), X(8), hy - 4, "r"); hl(g, X(4), X(5), hy - 3, "r"); px(g, X(4), hy - 2, "n"); px(g, X(3), hy - 2, "n");
    // the long white beard with a small mouth of its own
    if (pose === "windBeard") { hl(g, X(9), X(13), hy + 4, "w"); hl(g, X(7), X(12), hy + 5, "w"); hl(g, X(3), X(10), hy + 6, "w"); hl(g, X(1), X(7), hy + 7, "w"); hl(g, X(1), X(3), hy + 8, "w"); }
    else { hl(g, X(8), X(14), hy + 4, "w"); hl(g, X(9), X(14), hy + 5, "w"); hl(g, X(9), X(14), hy + 6, "w"); hl(g, X(10), X(14), hy + 7, "w"); hl(g, X(11), X(14), hy + 8, "w"); hl(g, X(12), X(13), hy + 9, "w"); hl(g, X(12), X(13), hy + 10, "w"); }
    px(g, X(12), hy + 5, "m");
  }
  // ---- arms: shoulder (sx, sy) → elbow → hand, two pixels thick
  const sy = tor + 1 + (bend ? dip : 0), bx = x0 - 1 + lean, fx = x1 + 1 + lean;
  const sleeve = shirt ? "n" : body, bare = hot && !coat;
  const arm = (pts) => {
    const n = pts.length - 1;
    for (let i = 0; i < n; i++) {
      const c = bare && i >= n - 1 ? S : sleeve;
      line(g, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], c);
      if (Math.abs(pts[i + 1][1] - pts[i][1]) <= Math.abs(pts[i + 1][0] - pts[i][0])) line(g, pts[i][0], pts[i][1] + 1, pts[i + 1][0], pts[i + 1][1] + 1, c);
    }
    const [x, y] = pts[n];
    hl(g, x, x + 1, y, S); hl(g, x, x + 1, y + 1, S);
  };
  const len = P.kid ? 3 : 4;
  const down = (x, dx = 0) => [[x, sy], [x + dx, sy + len]];
  let B = down(bx - 1, pose === "w0" ? 1 : pose === "w2" ? -1 : 0), A = down(fx, pose === "w0" ? -1 : pose === "w2" ? 1 : 0);
  const ahead = (y, l = len) => [[fx - 1, sy], [fx + l - 1, y]];
  if (pose === "reach") A = ahead(sy, len);
  if (pose === "hold") { A = [[fx, sy], [fx, sy + 2], [fx + 2, sy + 2]]; B = [[bx, sy + 1], [bx + 3, sy + 4], [fx - 1, sy + 3]]; }
  if (pose === "carry") { A = [[fx, sy], [fx + 2, sy + 2]]; B = [[bx, sy], [bx + 2, sy + 3]]; }
  if (pose === "low" || pose === "bend") { A = [[fx - 1, sy], [fx + 1, sy + len + 1]]; B = down(bx, 2); }
  if (pose === "push") { A = [[fx - 1, sy], [fx + len - 1, sy]]; B = [[x1 - 1, sy + 2], [fx + len - 2, sy + 2]]; }
  if (pose === "up" || pose === "ride") { A = [[fx - 1, sy], [fx + 1, sy - 2], [fx + 2, sy - len - 2]]; }
  if (pose === "wave") A = [[fx, sy], [fx + 2, sy - 1], [fx + 2, sy - len - 2]];
  if (pose === "wave2") A = [[fx, sy], [fx + 2, sy - 1], [fx + 5, sy - len]];
  if (pose === "chin") A = [[fx, sy], [fx + 2, sy + 2], [fx + 1, sy - 1], [15 + hx, hy + 5]];
  if (pose === "brow") A = [[fx, sy], [fx + 3, sy - 2], [14 + hx, hy + 1]];
  if (pose === "wide") { A = [[fx - 1, sy], [fx + len + (P.kid ? 2 : 1), sy - 1]]; B = [[bx + 1, sy], [bx - len - (P.kid ? 2 : 1), sy - 1]]; }
  if (pose === "cheer") { A = [[fx - 1, sy], [fx + 2, sy - 1], [fx + 3, sy - len - 2]]; B = [[bx + 1, sy], [bx - 3, sy - 1], [bx - 4, sy - len - 2]]; }
  if (pose === "pockets") { A = [[fx, sy], [fx + 2, sy + 2], [fx - 2, sy + len]]; B = [[bx, sy], [bx - 2, sy + 2], [bx + 1, sy + len]]; }
  if (pose === "measure") A = [[fx, sy], [fx + 2, sy - 2], [13 + hx, hy - 2]];
  if (pose === "sit" || pose === "sitOut") { A = pose === "sitOut" ? ahead(sy, len + 1) : [[fx - 1, sy], [fx + 1, sy + len - 1]]; B = [[bx, sy], [bx + 2, sy + len - 1]]; }
  if (pose === "sitEar") A = [[fx, sy], [fx + 3, sy], [fx + 1, hy + 3]];
  if (pose === "sitUp") { A = [[fx, sy], [fx + 3, sy - 4]]; B = [[bx, sy], [bx + 2, sy + len - 1]]; }
  if (pose === "patUp") A = ahead(sy - 2);
  if (pose === "pick") A = ahead(sy - 3, len + 2);
  if (pose === "rideReach") A = ahead(sy, len + 4);
  // a lantern is carried before her on a bent arm, clear of the ground
  if (o.item === "lantern" && (pose === "stand" || pose[0] === "w" && pose.length === 2)) A = [[fx, sy], [fx + 2, sy + 1]];
  arm(B);
  arm(A);
  // the two plaits hang from the ears over the jumper, each tied in yellow
  if (P.style === "plaits" && outfit !== "hood") {
    for (const [y, a, b, c] of [[2, 7, 14], [3, 7, 14], [4, 7, 14], [5, 7, 14], [6, 8, 14], [7, 9, 13], [8, 9, 13], [9, 9, 13, "y"], [10, 9, 13]]) { px(g, X(a), hy + y, c || H); px(g, X(b), hy + y, c || H); }
  }
  // ---- what the front hand holds
  const [ax, ay] = A[A.length - 1], item = o.item;
  // room on both sides for what is held out in front
  const wide = out(g).map((r) => [..."....." + r + "....."]);
  if (item) jsHeld(wide, item, ax + 5, ay);
  return out(wide);
}
// A thing at the hand (x, y: the hand's top left).
function jsHeld(g, item, x, y) {
  const R = (x0, x1, yy, ch) => hl(g, x0, x1, yy, ch);
  if (item === "bread" || item === "brown" || item === "biscuit" || item === "wetBiscuit") {
    // a fork held out level, the slice (or the biscuit) on its end
    R(x + 2, x + 5, y, "G"); px(g, x + 6, y - 1, "G"); px(g, x + 6, y + 1, "G");
    if (item === "bread" || item === "brown") {
      const c = item === "bread" ? "c" : "t";
      for (let k = -2; k <= 3; k++) R(x + 6, x + 9, y + k, c);
      R(x + 6, x + 9, y - 2, item === "bread" ? "E" : "z"); R(x + 7, x + 8, y - 3, item === "bread" ? "E" : "z");
      if (item === "brown") { px(g, x + 7, y + 5, "t"); px(g, x + 9, y + 6, "t"); }
    } else {
      const c = item === "biscuit" ? "E" : "t";
      R(x + 7, x + 9, y - 2, c); for (let k = -1; k <= 1; k++) R(x + 6, x + 10, y + k, c); R(x + 7, x + 9, y + 2, c); px(g, x + 8, y, "z");
      if (item === "wetBiscuit") px(g, x + 8, y + 4, "t");
    }
  } else if (item === "parcelG" || item === "parcelB") {
    const box = item === "parcelG" ? "U" : "e", rib = item === "parcelG" ? "r" : "y";
    for (let k = -1; k <= 3; k++) R(x, x + 5, y + k, box);
    R(x, x + 5, y + 1, rib);
    for (let k = -1; k <= 3; k++) px(g, x + 3, y + k, rib);
    px(g, x + 2, y - 2, rib); px(g, x + 4, y - 2, rib);
  } else if (item === "lantern") {
    R(x, x + 1, y + 1, "k"); R(x - 1, x + 2, y + 2, "k");
    for (let k = 3; k <= 5; k++) { px(g, x - 2, y + k, "k"); R(x - 1, x + 2, y + k, "f"); px(g, x + 3, y + k, "k"); }
    R(x, x + 1, y + 4, "n"); R(x - 2, x + 3, y + 6, "k");
  } else if (item === "bowl" || item === "empty") {
    if (item === "bowl") { R(x - 1, x + 4, y - 1, "n"); px(g, x + 3, y - 2, "G"); px(g, x + 4, y - 3, "G"); px(g, x + 4, y - 4, "G"); } else { R(x - 3, x + 6, y - 2, "G"); R(x + 5, x + 6, y - 3, "G"); R(x - 1, x + 4, y - 1, "k"); px(g, x - 2, y - 1, "W"); px(g, x + 5, y - 1, "W"); }
    R(x - 2, x + 5, y, "W"); R(x - 1, x + 4, y + 1, "W"); R(x, x + 3, y + 2, "z");
  }
}
const jsSheet = (who, o) => JS_POSES.map((p) => jsFigure(who, p, o));

// ---- things
// The straw goat, 15 × 11, facing right: horns curving back, red bands.
const JS_GOAT = [
  "........qqq....",
  ".......qq..qq..",
  "..........hhh..",
  "..........hkhh.",
  ".h.......rrhhh.",
  ".hhhhrhhhrr.q..",
  "..hhhrhhhhh....",
  "..qhhrhhhhq....",
  "..h.h....h.h...",
  "..r.r....r.r...",
  "..h.h....h.h...",
];
// The sack over the shoulder, full and thinner.
const JS_SACK = [
  ["....zz....", "...zzzz...", "....ll....", "...llll...", "..llllll..", ".llllllll.", "llllllllll", "llllzlllll", "lllzllllll", ".llllllll.", "..llllll.."],
  ["....zz....", "...zzzz...", "....ll....", "....ll....", "...llll...", "...llll...", "..llllll..", "..llzlll..", "..lzllll..", "..llllll..", "...llll..."],
];
// The porridge bowl: full, spoon leaning (to be straightened), empty with the spoon across.
const JS_BOWL = [
  ["......G...", "......G...", "...nnnG...", "..nnnnGn..", ".WWWWWWWW.", "..WWWWWW..", "...zzzz..."],
  [".......GG.", "......G...", "...nnnG...", "..nnnnnn..", ".WWWWWWWW.", "..WWWWWW..", "...zzzz..."],
  ["..........", "..........", "..........", ".WkkkkkkW.", ".WkkkkkkW.", "..WWWWWW..", "...zzzz..."],
].map((rows, f) => {
  // a column free on both sides: the spoon lies across the empty bowl, past its rim
  const wide = rows.map((r) => `..${r}..`);
  if (f === 2) { wide[1] = "..........GG.."; wide[2] = "..GGGGGGGGGG.."; }
  return wide;
});
// The same with snow on it (frames 2 and 3).
const jsSnowed = (rows) => rows.map((r, y) => (y < 3 ? r.replace(/[zl]/g, "n") : y < 6 ? r.replace(/(^\.*)ll/, "$1nn").replace(/ll(\.*$)/, "nn$1") : r));
const JS_PARCEL = [[".r.r..", "..r...", "UUrUUU", "rrrrrr", "UUrUUU", "UUrUUU"], [".y.y..", "..y...", "eeyeee", "yyyyyy", "eeyeee", "eeyeee"]];
// The table with its cloth, a golden ham, bowls and plates, 66 × 14.
function jsTable(w) {
  const g = grid(w, 14);
  for (let y = 6; y <= 9; y++) hl(g, 0, w - 1, y, y === 6 ? "n" : "c");
  for (let x = 1; x < w; x += 6) px(g, x, 9, "r");
  for (let y = 10; y < 14; y++) { hl(g, 3, 4, y, "W"); hl(g, w - 5, w - 4, y, "W"); }
  const c = Math.floor(w / 2) - 14;
  hl(g, c - 1, c + 11, 5, "G");
  hl(g, c + 2, c + 7, 1, "Y"); hl(g, c + 1, c + 8, 2, "Y"); hl(g, c, c + 9, 3, "Y"); hl(g, c, c + 9, 4, "t"); px(g, c + 10, 3, "n"); px(g, c + 11, 2, "n"); px(g, c + 4, 2, "z"); px(g, c + 6, 3, "z");
  for (const bx of [c + 15, c + 24]) { if (bx + 6 > w - 16) continue; hl(g, bx, bx + 5, 3, "c"); hl(g, bx, bx + 5, 4, "U"); hl(g, bx + 1, bx + 4, 5, "U"); }
  return out(g);
}
const JS_POT = [["GGGGGGGGGGGG", "kzttttttttzk", "kkkkkkkkkkkk", "kkkkkkkkkkkk", ".kkkkkkkkkk.", "..k......k.."]];
const JS_PLATE = [["GGGGGGGGGGGGGGGGGG", ".GGGGGGGGGGGGGGGG."]];
// Four little sausages, upright on their foot, each shorter than the one before.
const JS_SAUSAGE = [5, 4, 3, 2].map((n) => [...Array(5 - n).fill("..."), ".p.", ...Array(n - 2).fill("pHp"), ".p."]);
const JS_SLICE = [[".HHHH.", "HHcHHH", ".tttt."]];
// The spruce carried flat: the shared tree's own fir on its side, the trunk
// left and the tip right, so that standing it up gives the tree that stays.
const JS_FLAT = (() => {
  const f = treeFrames({ topper: "none" }), rows = f.frames[0].slice(3).reverse();
  return { frames: [[...rows[0]].map((_, c) => rows.map((r) => r[c]).join(""))], pal: f.pal };
})();
// The one laden branch over the tree: 0 … 4 baubles, lower with each.
const JS_BRANCH = [0, 1, 2, 3, 4].map((n) => {
  const g = grid(17, 19), end = 2 + Math.round(n * 1.6);
  for (const [dy, ch] of [[0, "e"], [1, "j"], [2, "j"]]) line(g, 0, 1 + dy, 15, end + dy, ch);
  for (let x = 3; x < 15; x += 3) px(g, x, 4 + Math.round(((end - 1) * x) / 15), "e");
  for (let i = 0; i < n; i++) {
    const x = 14 - i * 4, y = 3 + Math.round(((end - 1) * x) / 15), c = ["r", "y", "r", "U"][i], drop = i % 2 ? 1 : 0;
    for (let k = 0; k <= drop + 1; k++) px(g, x, y + k, "w");
    for (let k = 2; k <= 5; k++) hl(g, x - (k === 2 || k === 5 ? 0 : 1), x + (k === 2 || k === 5 ? 1 : 2), y + drop + k, c);
    px(g, x, y + drop + 3, "n");
  }
  return out(g);
});
const JS_LIGHTS = [["y.....y.....y", ".GG.GG.GG.GG.", "...y.....y..."]];
const JS_BAUBLE = [[".w.", "rrr", "rrr"]];
const JS_STAR = [["..y..", "..y..", "yyyyy", ".yyy.", ".y.y."]];
// A house door in its frame, 17 × 25: shut, half open, open, open with the
// goat inside, ajar with one eye at the crack.
const JS_DOOR = [0, 1, 2, 3, 4].map((f) => {
  const g = grid(17, 25);
  for (let y = 0; y < 25; y++) { hl(g, 0, 16, y, "c"); }
  const inside = f === 0 ? null : f === 4 ? 4 : f === 1 ? 7 : 14; // how much of the opening shows
  for (let y = 2; y < 25; y++) hl(g, 2, 14, y, "K");
  px(g, 12, 14, "y"); px(g, 11, 14, "y");
  for (let y = 4; y <= 10; y++) { px(g, 4, y, "j"); px(g, 12, y, "j"); }
  for (let y = 16; y <= 22; y++) { px(g, 4, y, "j"); px(g, 12, y, "j"); }
  if (inside) {
    for (let y = 2; y < 25; y++) hl(g, 2, 1 + Math.min(13, inside), y, "f");
    if (f < 3 && f !== 0 && inside < 13) for (let y = 2; y < 25; y++) px(g, 2 + inside, y, "j");
    if (f === 2 || f === 3) for (let y = 2; y < 25; y++) { px(g, 13, y, "K"); px(g, 14, y, "j"); }
    if (f === 4) { hl(g, 2, 5, 13, "T"); hl(g, 2, 5, 14, "T"); hl(g, 2, 5, 15, "T"); px(g, 4, 14, "k"); px(g, 3, 14, "n"); hl(g, 2, 5, 12, "a"); }
    if (f === 3) { // the straw goat seen just inside
      for (let y = 2; y < 25; y++) hl(g, 2, 13, y, "a");
      const goat = out(JS_GOAT.map((r) => [...r]));
      for (const [r, row] of goat.entries()) for (let x = 2; x <= 13; x++) { const ch = row[x]; if (ch && ch !== ".") px(g, x, 24 - goat.length + r, ch); }
    }
  }
  return out(g);
});
// The window: two panes with the sky in them: day, dusk, night, fog, then the
// same with the right pane standing open.
const JS_SKY = ["v", "Z", "A", "i"];
const JS_WINDOW = [0, 1].flatMap((open) => JS_SKY.map((c) => {
  const g = grid(24, 18);
  for (let y = 0; y < 16; y++) hl(g, 1, 22, y, "n");
  for (let y = 1; y < 15; y++) { hl(g, 2, 10, y, c); hl(g, 13, 21, y, open ? "A" : c); }
  if (open) { for (let y = 1; y < 15; y++) { hl(g, 13, 21, y, "."); hl(g, 21, 23, y, "n"); px(g, 22, y, c); } hl(g, 13, 22, 0, "n"); hl(g, 13, 22, 15, "n"); }
  hl(g, 0, 23, 16, "W"); hl(g, 0, 23, 17, "z");
  return out(g);
}));
const JS_FROST = [["n......n..", "nn....n...", "nnn.n.....", "nnnn.n....", "nnnnn.....", "nnnnnnn..."]];
const JS_TWIG = [["..........a.", "..a.....aa..", "...aa..a....", ".....aaa..a.", "aaaaaaaaaaa.", ".....a......"]];
const JS_DROP = [[".u.", "uvu", "uuu"]];
const JS_FLAKE = [["n.n", ".n.", "n.n"]];
const JS_BREATH = [[".iii.", "innni", ".iii."]];
const JS_KNOCK = [["...y...", ".y.y.y.", "..yny..", "yynnnyy", "..yny..", ".y.y.y.", "...y..."]];
// The step bared of snow round the bowl.
const JS_BARE = [["GGGGGGGGGGGGGGGG", "GGGGGGGGGGGGGGGG"]];
const JS_CUSHION = [["..........", ".rrrrrrrr.", "rrrcrrcrrr", ".rrrrrrrr.", "WWWWWWWWWW", "W........W", "W........W"]];
// The house front around the door, 46 × 32 (the door is drawn over it), and the step.
function jsHouse(snow) {
  const g = grid(46, 32);
  for (let y = 4; y < 30; y++) hl(g, 3, 42, y, y % 4 === 3 ? "z" : "l");
  for (let y = 4; y < 30; y++) { hl(g, 2, 3, y, "c"); hl(g, 42, 43, y, "c"); }
  for (let y = 0; y < 4; y++) hl(g, 3 - y + 1, 42 + y - 1, y, snow ? (y < 2 ? "n" : "G") : "G");
  for (let y = 9; y < 17; y++) { hl(g, 6, 11, y, y === 9 || y === 16 ? "c" : "f"); px(g, 6, y, "c"); px(g, 11, y, "c"); }
  hl(g, 6, 11, 12, "c");
  return out(g);
}
const JS_STEP = [false, true].map((snow) => {
  const g = grid(50, 3);
  hl(g, 0, 49, 0, snow ? "n" : "G"); hl(g, 0, 49, 1, "G"); hl(g, 0, 49, 2, "k");
  return out(g);
});
const JS_CHURCH = (() => { const rows = churchRows(34, 28, { nave: 8 }); return [rows.map((r) => r.replace(/K/g, "L"))]; })();

// ---- the art
const JS_WHOS = Object.keys(JS_WHO);
const JS_SHEETS = [
  ...JS_WHOS.flatMap((w) => ["in", "hot", "coat", "hood"].map((outfit) => [w, outfit, ""])),
  ...["in", "hot"].flatMap((o) => [["grandma", o, "bread"], ["grandma", o, "brown"], ["grandma", o, "biscuit"], ["grandma", o, "wetBiscuit"], ["girl", o, "brown"], ["girl", o, "wetBiscuit"], ["boy", o, "biscuit"], ["boy", o, "wetBiscuit"], ["girl", o, "parcelG"], ["boy", o, "parcelB"], ["tomte", o, "parcelG"], ["tomte", o, "parcelB"]]),
  ["grandma", "coat", "lantern"], ["grandma", "hood", "lantern"], ["mother", "in", "bowl"], ["mother", "coat", "bowl"], ["mother", "hood", "bowl"], ["boy", "shirt", ""], ["boy", "shirt", "empty"],
  ["tomte", "coat", "parcelG"], ["tomte", "coat", "parcelB"],
  // out of doors the children take their parcels in what they came in
  ...["coat", "hood"].flatMap((o) => [["girl", o, "parcelG"], ["boy", o, "parcelB"]]),
];
const jsKey = (w, outfit, item) => `${w}-${outfit}${item ? `-${item}` : ""}`;
const jsArt = (frames, o = {}) => ({ frames, pal: { ...JS_PAL, Z: "#f0a873", A: "#27335c" }, ...o });
const ART = {
  ...Object.fromEntries(JS_SHEETS.map(([w, outfit, item]) => [jsKey(w, outfit, item), jsArt(jsSheet(w, { outfit, item }))])),
  ...Object.fromEntries(JS_WHOS.flatMap((w) => ["in", "coat", "hood"].map((outfit) => [`${w}-${outfit}-snow`, jsArt(snowTop(jsSheet(w, { outfit }), { rel: true, maxRow: 8 }), { ring: false })]))),
  goat: jsArt([JS_GOAT]), sack: jsArt([...JS_SACK, ...JS_SACK.map(jsSnowed)]), bowl: jsArt(JS_BOWL), parcel: jsArt(JS_PARCEL), pot: jsArt(JS_POT), plate: jsArt(JS_PLATE),
  table: jsArt([jsTable(66)]), tableSmall: jsArt([jsTable(46)]), sausage: jsArt(JS_SAUSAGE), slice: jsArt(JS_SLICE), flat: JS_FLAT, branch: jsArt(JS_BRANCH, { ring: false }),
  lights: jsArt(JS_LIGHTS), bauble: jsArt(JS_BAUBLE), star: jsArt(JS_STAR), door: jsArt(JS_DOOR), window: jsArt(JS_WINDOW), frost: jsArt(JS_FROST, { ring: false }),
  twig: jsArt(JS_TWIG, { ring: false }), drop: jsArt(JS_DROP, { ring: false }), flake: jsArt(JS_FLAKE, { ring: false }), breath: jsArt(JS_BREATH, { ring: false }),
  knock: jsArt(JS_KNOCK), bare: jsArt(JS_BARE, { ring: false }), cushion: jsArt(JS_CUSHION), house: jsArt([jsHouse(false), jsHouse(true)]), step: jsArt(JS_STEP, { ring: false }),
  church: { frames: JS_CHURCH, pal: JS_CHURCH_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
const jsDayOf = (ctx) => (ctx.part === "lead" ? 0 : 1 + Math.min(2, ctx.dayIndex || 0)); // 0 the 23rd, 1 … 3 the 24th … 26th
const JS_COL = (ctx) => (smallHours(ctx) ? 0 : { dawn: 1, morning: 2, afternoon: 3, dusk: 4 }[ctx.phase] || (ctx.phase === "night" ? 5 : 3));
// Rows: the 23rd … 26th; columns: small, dawn, morning, afternoon, dusk, night.
// [list, how]: "then" the first once, the rest after; "turn" one after another.
const JS_TABLE = [
  [["quiet"], ["quiet"], ["fetch", "quiet"], ["dress"], ["dress"], ["goat", "quiet"]],
  [["quiet"], ["quiet"], ["dip", "julbord", "turn"], ["tomte"], ["tomte", "gifts", "turn"], ["porridge", "gifts"]],
  [["bowl"], ["julotta"], ["visit"], ["gifts", "visit", "turn"], ["gifts"], ["quiet"]],
  [["quiet"], ["quiet"], ["visit"], ["gifts", "visit", "turn"], ["gifts"], ["quiet"]],
];
// The scenes of this part and time of day, the opening one first.
function sceneOf(ctx) {
  const c = JS_TABLE[jsDayOf(ctx)][JS_COL(ctx)];
  return c.filter((s) => s !== "turn");
}
// The n-th sequence of this time of day. st: what the date has seen
// (lit: how far the lights and baubles of the 23rd's afternoon went, star).
function planOf(ctx, n = 0, st = {}) {
  const day = jsDayOf(ctx), col = JS_COL(ctx), cell = JS_TABLE[day][col], list = sceneOf(ctx);
  let scene = cell[cell.length - 1] === "turn" ? list[n % list.length] : list[Math.min(n, list.length - 1)];
  // the 23rd: the dressing stops once the hour's things hang
  if (day === 0 && col === 3 && (st.aft || 0) >= 2) scene = "quiet";
  if (day === 0 && col === 4 && st.star) scene = "quiet";
  // the tree: not there before the morning of the 23rd, then as far as it is
  let tree = 3;
  if (day === 0) {
    tree = col < 2 ? null : col === 2 ? 0 : col === 3 ? Math.min(2, st.aft || 0) : col === 4 ? (st.star ? 3 : 2) : 3;
    if (scene === "fetch") tree = null;
  }
  const goat = day > 0 || !!st.goat;
  const view = scene === "porridge" || scene === "bowl" || scene === "visit" ? "front" : scene === "julotta" ? "none" : "room";
  return { day, col, scene, tree, goat: goat && scene !== "goat", view, bowl: scene === "bowl" ? "empty" : null };
}
const jsWet = (ctx) => ctx.family === "rain" || ctx.family === "storm";
const jsHot = (ctx) => ctx.temperature != null && ctx.temperature >= 25;
const jsCold = (ctx) => ctx.band === "freezing";
const jsWindy = (ctx) => windOf(ctx) >= 2;

// ---- where things stand
const JS_H = 66;
function jsPlaces(c) {
  const wide = c.width >= 320, L = c.left, W = c.width;
  return {
    wide, L, R: L + W, y: c.top, c,
    tree: L + 27, goat: L + (wide ? 80 : 60), door: wide ? L + W - 76 : L + W - 26,
    floor0: L + (wide ? 104 : 94), mid: L + W / 2,
  };
}
// The cards: the room (the widest first), a second for the table or the church.
function jsCards(run) {
  const W = run.js;
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= 200);
  const sorted = blankFirst(byTop(all, (c) => c.top < innerHeight * 0.85), { w: 200, up: JS_H });
  let room = sorted.find((c) => c.el === W.roomEl);
  if (!room) room = sorted.find((c) => c.width >= 320) || sorted[0] || null;
  if (!room) return { room: null, other: null };
  W.roomEl = room.el;
  const other = sorted.find((c) => c.el !== room.el && c.width >= 220) || null;
  return { room, other };
}

// ---- the house (the room, or its front from outside)
function jsHouseDraw(run, box) {
  const S = sprites(), d = box.data, ctx = box.ctx || run.ctx(), P = jsPlaces(box.card), x = (v) => v - box.x, H = box.h;
  const at = (sp, f, cx, bottom = 0, o) => frameHtml(sp, f, x(cx) - sp.w / 2, H - sp.h - bottom, o);
  let html = "";
  if (d.view === "room") {
    if (P.wide) {
      const f = (ctx.family === "fog" ? 3 : ctx.phase === "night" ? 2 : ctx.phase === "dusk" || ctx.phase === "dawn" ? 1 : 0) + (jsHot(ctx) ? 4 : 0);
      const wx = x(P.L + 132) - S.window.w / 2, wy = H - S.window.h - 20;
      html += `<div data-js="window" data-frame="${f}" style="position:absolute;left:${wx}px;top:${wy}px;width:${S.window.w}px;height:${S.window.h}px;overflow:hidden">${frameHtml(S.window, f, 0, 0)}`
        + (jsCold(ctx) ? imgHtml(S.frost, 4, 2, { attrs: "data-frost", style: "transform:scaleY(-1)" }) + imgHtml(S.frost, 28, 2, { attrs: "data-frost", style: "transform:scale(-1,-1)" }) : "")
        + (ctx.family === "storm" ? imgHtml(S.twig, 3, 4, { attrs: "data-twig" }) : "")
        + (jsWet(ctx) ? [0, 1, 2, 3, 4, 5].map((i) => imgHtml(S.drop, 7 + i * 7 + (i > 2 ? 3 : 0), 4, { attrs: "data-drop" })).join("") : "")
        + (ctx.family === "snow" ? [0, 1, 2, 3, 4, 5].map((i) => imgHtml(S.flake, 5 + i * 7 + (i > 2 ? 3 : 0), 2, { attrs: "data-flake" })).join("") : "")
        + "</div>";
    }
    if (d.cushion && P.wide) html += at(S.cushion, 0, P.L + 132, 0, { attrs: 'data-js="cushion"' });
    if (d.branch != null) html += frameHtml(S.branch, d.branch, x(P.tree), H - 34, { attrs: `data-js="branch" data-frame="${d.branch}"` });
    if (d.goat) html += at(S.goat, 0, P.goat, 0, { attrs: `data-js="goat" data-dir="${d.goatDir}"`, flip: d.goatDir < 0 });
    html += at(S.door, d.door, P.door, 0, { attrs: `data-js="door" data-frame="${d.door}"` });
  } else if (d.view === "front") {
    const snow = ctx.family === "snow" ? 1 : 0, hx = Math.min(P.door, P.R - S.house.w / 2);
    html += at(S.house, snow, hx, 3) + at(S.step, snow, hx - (snow ? 20 : 6), 0, { attrs: 'data-js="step"' });
    html += at(S.door, d.door, P.door, 4, { attrs: `data-js="door" data-frame="${d.door}"` });
    if (d.bowl) {
      const bx = x(P.door - 42);
      if (snow) html += frameHtml(S.bare, 0, bx - S.bare.w / 2, H - 6, { attrs: 'data-js="bare"' });
      html += frameHtml(S.bowl, d.bowl === "empty" ? 2 : d.bowl === "tilt" ? 1 : 0, bx - S.bowl.w / 2, H - S.bowl.h - 3, { attrs: `data-js="bowl" data-bowl="${d.bowl}"` });
    }
  }
  box.el.innerHTML = html;
  for (const e of box.el.querySelectorAll("[data-twig]")) { e.style.transformOrigin = "0 70%"; run.fx(e, [{ transform: "rotate(-16deg)" }, { transform: "rotate(18deg)" }], { duration: 520, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }); }
  box.el.querySelectorAll("[data-drop]").forEach((e, i) => run.fx(e, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(22px)", opacity: 0.4 }], { duration: 900 + i * 90, delay: i * 150, iterations: Infinity }));
  box.el.querySelectorAll("[data-flake]").forEach((e, i) => run.fx(e, [{ transform: "translate(0,0)" }, { transform: `translate(${i % 2 ? 4 : -4}px,24px)` }], { duration: 2600 + i * 200, delay: -i * 500, iterations: Infinity }));
}
function jsHouseOn(run, P, p) {
  const W = run.js, D = W.D;
  const data = { view: p.view, door: 0, goat: p.goat, goatDir: -1, cushion: p.view === "room" && (p.tree == null || p.tree < 2), branch: p.tree != null && p.tree >= 2 ? D.st.branch || (p.day || p.col === 5 ? 4 : 1) : null, bowl: p.bowl };
  if (W.house && !W.house.dead) {
    if (W.house.data.el !== P.c.el || W.house.data.view !== data.view) { Object.assign(W.house.data, data, { el: P.c.el }); DECOR.redraw(W.house); run.fx(W.house.g, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 }); }
    else { Object.assign(W.house.data, data); DECOR.redraw(W.house); }
    return W.house;
  }
  return (W.house = run.decorate({
    id: "house", zone: "top", h: JS_H, inset: 0, sink: 0, data: { ...data, el: P.c.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => jsHouseDraw(run, box),
    grow: (box) => fadeIn(box, 700),
  }));
}
const jsSet = (run, o) => { const h = run.js.house; if (h && !h.dead) { Object.assign(h.data, o); DECOR.redraw(h); } };
// The door through its half-open picture.
async function jsDoor(C, run, f) {
  const h = run.js.house;
  if (!h || h.dead) return true;
  if (h.data.door === f) return true;
  if (f >= 2 ? h.data.door === 0 || h.data.door === 4 : h.data.door >= 2) { jsSet(run, { door: 1 }); if (!(await C.wait(220))) return false; }
  jsSet(run, { door: f });
  return C.wait(220);
}
// The tree of the tree family, at the room's left end, never snowed on indoors.
function jsTree(run, P, stage) {
  const W = run.js;
  let t = W.tree && !W.tree.dead ? W.tree : null;
  if (stage == null) { if (t) { DECOR.remove(t, true); W.tree = null; } return null; }
  if (t && (t.data.el !== P.c.el || t.data.stage > stage)) { DECOR.remove(t, true); t = null; }
  if (!t) {
    W.treeN = (W.treeN || 0) + 1;
    t = treeOn(run, { id: W.treeN === 1 ? "tree" : `tree${W.treeN}`, card: P.c.el, zone: "top-left", stage, topper: "star" });
    if (!t) return null;
    const draw = t.draw;
    t.draw = (box) => draw({ ...box, ctx: box.ctx && box.ctx.family === "snow" ? { ...box.ctx, family: "cloudy" } : box.ctx });
    t.slide = false; // the room is laid out by it
    DECOR.redraw(t);
    W.tree = t;
  } else treeDress(run, t, stage);
  return t;
}

// ---- the people on the stage
// An actor in its outfit; o: out (outdoors: the weather's wear), item, outfit.
function jsOutfit(ctx, out, keep) {
  if (keep) return keep;
  if (!out) return jsHot(ctx) ? "hot" : "in";
  return jsWet(ctx) ? "hood" : jsHot(ctx) ? "hot" : "coat";
}
function jsPerson(C, who, o = {}) {
  const run = C.run, ctx = run.ctx(), S = sprites(), outfit = jsOutfit(ctx, o.out, o.outfit);
  const sp = S[jsKey(who, outfit, o.item)] || S[jsKey(who, "in", o.item)];
  const a = C.actor(sp, o.name || who, { speed: o.speed || 60, cycle: 520 });
  Object.assign(a, { who2: who, outfit, out: !!o.out });
  a.el.style.opacity = "0";
  a.el.dataset.outfit = outfit;
  if (o.out) jsWeather(C, a, o);
  return a;
}
// What the weather puts on a figure out of doors: snow, breath, the wind's lean.
function jsWeather(C, a, o = {}) {
  const run = C.run, ctx = run.ctx(), S = sprites();
  if (ctx.family === "snow") { const sp = S[`${a.who2}-${a.outfit}-snow`]; if (sp) C.wear(a, sp, "snow"); }
  if (jsCold(ctx)) jsBreath(run, a);
  if (jsWindy(ctx)) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = "skewX(-8deg)"; }
}
function jsBreath(run, a) {
  const P = JS_WHO[a.who2], mouth = [a.w / 2 + 8, (P.top + 6) * 2];
  let next = performance.now() + Math.random() * 700;
  follow(run, a.el, (at) => {
    const now = performance.now();
    if (now < next || !shown(a.el) || a.el.dataset.sfIndoor != null) return;
    next = now + 1300 + Math.random() * 500;
    const m = onActor(at, mouth);
    rise(run, run.stage, sprites().breath, m.x + at.d * 3, m.y + 4, { up: 8, dx: at.d * 8, ms: 1100 });
  }, 150);
}
// Change what a person holds (or wears), faded.
function jsHold(C, a, item, outfit = a.outfit) {
  const sp = sprites()[jsKey(a.who2, outfit, item)] || sprites()[jsKey(a.who2, "in", item)];
  if (sp) C.swap(a, sp);
  a.item = item;
}
// Fades in standing on the card at x, facing d.
async function jsAppear(C, a, P, x, d = 1, ms = 600) {
  C.place(a, x, P.y, d);
  C.pose(a, F.stand, d);
  const ok = await C.move(a.el, [{ ...C.at(a, x, P.y), opacity: 0 }, { ...C.at(a, x, P.y), opacity: 1 }], ms);
  if (ok) a.el.style.opacity = "1";
  return ok;
}
async function jsLeave(C, a, ms = 600) {
  const ok = await C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], ms);
  if (ok) a.el.style.opacity = "0";
  return ok;
}
const jsWalk = (C, P, a, x, speed) => C.walk(a, { c: P.c }, x, speed);
// A walk backwards (or any facing of one's own), the legs going.
async function jsBack(C, a, x, ms, d, frame = -1) {
  const x0 = a.x;
  C.pose(a, frame, d);
  a.x = x;
  return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms);
}
const jsPose = (C, list) => list.forEach(([a, f, d]) => C.pose(a, F[f], d != null ? d : a.d));
// The point of a person's front hand in a pose (px).
function jsHand(a, dx = 16, dy = 2) {
  const P = JS_WHO[a.who2];
  return { x: a.x + a.d * dx, y: a.y - a.h + (P.torso + dy) * 2 };
}
// A thing of its own on the card (a table, a sack on the floor), faded in.
async function jsThing(C, sp, name, x, y, o = {}) {
  const a = C.actor(sp, name);
  C.place(a, x, y, o.d || 1);
  a.el.style.opacity = "0";
  if (o.z != null) a.el.style.zIndex = o.z;
  if (o.f) C.pose(a, o.f, o.d || 1);
  const ok = await C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], o.ms != null ? o.ms : 500);
  if (ok) a.el.style.opacity = "1";
  return ok ? a : null;
}
// Three knocks, each a bright burst beside the last, at hand height; a: the
// one who knocks (seen), beat(i) on each.
async function jsKnocks(C, run, x, y, beat) {
  const sp = sprites().knock, marks = [];
  for (let i = 0; i < 3; i++) {
    const el = frameEl(sp, 0, x + i * 13 - sp.w / 2, y - i * 5 - sp.h / 2, { attrs: 'data-js="knock"' });
    el.style.zIndex = 6;
    run.stage.appendChild(el);
    marks.push(el);
    run.fx(el, [{ transform: "scale(.3)", opacity: 0 }, { transform: "scale(1.25)", opacity: 1, offset: 0.6 }, { transform: "scale(1)", opacity: 1 }], { duration: 220 });
    if (beat) beat(i);
    if (!(await C.wait(520))) break;
  }
  const ok = await C.wait(250);
  for (const el of marks) run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  return ok;
}

// A drop falling from the cap or the beard.
function jsDrip(run, x, y) {
  const el = frameEl(sprites().drop, 0, x, y, { attrs: 'data-js="drip"' });
  run.stage.appendChild(el);
  run.fx(el, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(22px)", opacity: 0.3 }], { duration: 650, easing: "ease-in" }).finished.then(() => el.remove(), () => el.remove());
}

// ---- the scenes (in the room or before the house); each takes (run, ctx, C, P, T)
// The grandmother walks through and straightens what there is.
async function quiet(run, ctx, C, P) {
  const gm = jsPerson(C, "grandma"), tree = run.js.tree && !run.js.tree.dead && run.js.tree.data.stage >= 2;
  const stop = tree ? P.tree + (P.wide ? 62 : 46) : P.wide ? P.L + 152 : P.floor0 + 16;
  await $(jsAppear(C, gm, P, P.door - 40, -1));
  await $(C.wait(500));
  await $(jsWalk(C, P, gm, stop, 40));
  C.pose(gm, tree ? F.reach : F.low, -1);
  await $(C.wait(700));
  C.pose(gm, tree ? F.up : F.bend, -1);
  await $(C.wait(800));
  C.pose(gm, F.stand, -1);
  await $(C.wait(500));
  await $(jsWalk(C, P, gm, P.wide ? P.floor0 : P.floor0 - 6, 40));
  await $(C.wait(700));
  return jsLeave(C, gm);
}
// The spruce is carried in backwards, sticks, is pushed, and stood up.
async function fetchSpruce(run, ctx, C, P) {
  const S = sprites(), small = !P.wide;
  const father = jsPerson(C, "father"), mother = small ? null : jsPerson(C, "mother"), girl = small ? null : jsPerson(C, "girl", { out: false }), boy = jsPerson(C, "boy");
  const end2 = mother || boy, G = 70; // who has the thin end, and how far from the father
  const flat = C.actor(S.flat, "spruce"), D = P.door, hy = P.y - 2;
  flat.el.style.opacity = "0";
  const off = 35; // from the father to the spruce's middle
  const fx0 = D - 46;
  const put = (fx) => C.move(flat.el, [{ ...C.at(flat, flat.x, flat.y), opacity: 1 }, { ...C.at(flat, fx, flat.y), opacity: 1 }], 900).then((ok) => { if (ok) flat.x = fx; return ok; });
  await $(jsDoor(C, run, 2));
  C.place(flat, fx0 + off, hy - 8, 1);
  await $(Promise.all([
    jsAppear(C, father, P, fx0, 1), jsAppear(C, end2, P, fx0 + G, -1),
    C.move(flat.el, [{ ...C.at(flat, flat.x, flat.y), opacity: 0 }, { ...C.at(flat, flat.x, flat.y), opacity: 1 }], 600),
  ]));
  flat.el.style.opacity = "1";
  C.pose(father, F.carry, 1);
  C.pose(end2, F.carry, -1);
  // in, backwards, to where it sticks
  const stick = D - 60;
  await $(Promise.all([jsBack(C, father, stick, 1500, 1), put(stick + off), jsBack(C, end2, stick + G, 1500, -1)]));
  run.js.stuck = true;
  for (let i = 0; i < 3; i++) {
    C.pose(father, F.push, 1);
    await $(jsBack(C, father, stick - 6, 260, 1, F.carry));
    await $(jsBack(C, father, stick, 260, 1, F.carry));
  }
  if (girl) {
    await $(jsAppear(C, boy, P, stick + 112, -1, 400));
    await $(jsAppear(C, girl, P, Math.min(P.R - 12, stick + 130), -1, 400));
    jsPose(C, [[girl, "push"], [boy, "push"]]);
    await $(C.wait(1300));
    for (let i = 0; i < 2; i++) {
      await $(Promise.all([jsBack(C, girl, girl.x - 4, 250, -1, F.push), jsBack(C, boy, boy.x - 4, 250, -1, F.push)]));
      await $(Promise.all([jsBack(C, girl, girl.x + 4, 250, -1, F.push), jsBack(C, boy, boy.x + 4, 250, -1, F.push)]));
    }
  } else await $(C.wait(900));
  // all at once
  run.js.stuck = false;
  const end = P.tree + 44;
  await $(Promise.all([
    jsBack(C, father, end, 900, 1, F.carry), put(end + off), jsBack(C, end2, end + G, 900, -1),
    girl ? jsBack(C, boy, end + 110, 1100, -1) : true, girl ? jsBack(C, girl, end + 140, 1200, -1) : true,
  ]));
  await $(jsDoor(C, run, 0));
  // stood up: the thick end lowered to the tree's place, then the tip raised
  // about it, the one at each side with a hand on it
  const butt = 4, lay = P.tree - butt + flat.w / 2;
  C.pose(father, F.carry, 1);
  C.pose(end2, F.carry, -1);
  const lx = flat.x;
  flat.x = lay; flat.y = P.y + 3;
  await $(Promise.all([
    C.move(flat.el, [C.at(flat, lx, hy - 8), C.at(flat, lay, P.y + 3)], 1300),
    jsBack(C, father, P.tree - 18, 1300, 1, F.carry),
    jsBack(C, end2, P.tree + flat.w + 8, 1300, -1, F.carry),
  ]));
  C.pose(father, F.low, 1);
  C.pose(end2, F.low, -1);
  await $(C.wait(500));
  flat.el.fr.style.transformOrigin = `${butt}px 50%`;
  C.pose(father, F.reach, 1);
  C.pose(end2, F.up, -1);
  const rot = run.fx(flat.el.fr, [{ transform: "rotate(0deg)" }, { transform: "rotate(-90deg)" }], { duration: 1500, fill: "forwards", easing: "linear" });
  const py = P.y - 1 + flat.h / 2;
  await $(Promise.all([
    C.move(flat.el, [C.at(flat, lay, P.y + 3), C.at(flat, lay, py)], 1500),
    jsBack(C, end2, P.tree + 26, 1500, -1, F.up),
  ]));
  flat.y = py;
  run.js.upright = true;
  await $(C.wait(500));
  run.js.D.st.tree = 0;
  jsTree(run, P, 0);
  jsSet(run, { cushion: true });
  await $(jsLeave(C, flat, 700));
  rot.cancel();
  C.pose(father, F.stand, 1);
  C.pose(end2, F.stand, -1);
  await $(C.wait(500));
  await $(Promise.all([jsLeave(C, father), mother ? jsLeave(C, mother) : true]));
  await $(jsWalk(C, P, boy, P.tree + 30));
  // the boy measures himself against it
  C.pose(boy, F.measure, -1);
  await $(C.wait(1500));
  C.pose(boy, F.up, -1);
  await $(C.wait(1500));
  C.pose(boy, F.measure, -1);
  await $(C.wait(1400));
  return Promise.all([girl, boy].filter(Boolean).map((a) => jsLeave(C, a)));
}
// A thing held goes from the hand to a place on the tree.
async function jsHang(C, run, a, sp, to) {
  const at = a.x + a.d * 16, hy = a.y - a.h + 2 + (JS_WHO[a.who2].torso - 3) * 2;
  C.pose(a, F.up, a.d);
  const img = run.wear(a.el, sp, a.w / 2 + 12 - sp.w / 2, (JS_WHO[a.who2].torso - 4) * 2, "held");
  if (!(await C.wait(650))) return false;
  img.remove();
  if (!(await C.toss(sp, 0, { x: at, y: hy + sp.h / 2 }, to, 8, 600, { mid: true }))) return false;
  C.pose(a, F.stand, a.d);
  return true;
}
async function dress(run, ctx, C, P) {
  const S = sprites(), W = run.js, D = W.D, small = !P.wide, tree = W.tree;
  const dusk = ctx.phase === "dusk", stage = tree ? tree.data.stage + 1 : 1; // 1 lights, 2 baubles, 3 the star
  // the laden branch comes out of the trunk (never out of nothing)
  const bough = (n) => {
    const h = W.house, had = h && h.data.branch != null;
    jsSet(run, { branch: n });
    if (had) return;
    for (const e of document.querySelectorAll('#skyfolk-decor [data-js="branch"]')) { e.style.transformOrigin = "0 30%"; run.fx(e, [{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: 700, easing: "ease-out" }); }
  };
  const T = P.tree, dressTo = (st) => { jsTree(run, P, st); if (st >= 2) { jsSet(run, { cushion: false }); bough(D.st.branch || 0); } };
  const far = Math.min(P.door - 34, T + 150);
  if (stage < 3) {
    const sp = stage === 1 ? S.lights : S.bauble;
    const gm = small ? null : jsPerson(C, "grandma"), girl = small ? jsPerson(C, "father") : jsPerson(C, "girl");
    if (gm) {
      await $(jsAppear(C, gm, P, T + 88, -1));
      await $(jsWalk(C, P, gm, T + 36));
      await $(jsHang(C, run, gm, sp, { x: T + 2, y: P.y - 26 }));
      await $(C.wait(300));
      await $(jsLeave(C, gm));
    }
    await $(jsAppear(C, girl, P, T + 88, -1));
    await $(jsWalk(C, P, girl, T + 36));
    await $(jsHang(C, run, girl, sp, { x: T - 4, y: P.y - 16 }));
    dressTo(stage);
    await $(jsWalk(C, P, girl, far));
    C.pose(girl, F.stand, -1);
  }
  // the boy hangs all his baubles on one single branch
  const count = stage >= 2 ? Math.max(1, 4 - (D.st.branch || 0)) : 0;
  if (count) {
    const boy = jsPerson(C, "boy");
    if (D.st.branch == null) bough(0);
    await $(jsAppear(C, boy, P, T + 62, -1));
    for (let i = 0; i < count; i++) {
      const n = Math.min(4, (D.st.branch || 0) + 1);
      await $(jsHang(C, run, boy, S.bauble, { x: T + 44 - n * 7, y: P.y - 40 + n * 4 }));
      D.st.branch = n;
      jsSet(run, { branch: n });
      await $(C.wait(500));
    }
    await $(C.wait(600));
    await $(jsLeave(C, boy));
  }
  if (stage === 2) D.st.aft = 2;
  else if (stage === 1) D.st.aft = 1;
  if (stage >= 3) {
    const father = jsPerson(C, "father"), rider = small ? null : jsPerson(C, "girl");
    await $(Promise.all([jsAppear(C, father, P, T + (small ? 90 : 100), -1), rider ? jsAppear(C, rider, P, T + 130, -1) : true]));
    const who = rider || father;
    // the star in the raised hand (x ahead, y down from the figure's top)
    const starAt = (hy, ahead = 13) => run.wear(who.el, S.star, who.w / 2 + ahead - S.star.w / 2, hy - S.star.h / 2, "star");
    let img;
    if (rider) {
      C.pose(father, F.low, -1);
      await $(C.wait(300));
      await $(jsWalk(C, P, rider, father.x + 22));
      C.pose(rider, F.ride, -1);
      await $(C.jump(rider, father.x + 2, P.y - 24, 20, F.ride, 700));
      rider.el.style.zIndex = 2;
      C.pose(rider, F.ride, -1);
      C.pose(father, F.stand, -1);
      img = starAt(14);
      await $(C.wait(900));
      const to = T + 22;
      const ms = (Math.abs(father.x - to + 2) / father.speed) * 1000; // before the walk, which sets father.x to its goal
      await $(Promise.all([jsWalk(C, P, father, to - 2), C.move(rider.el, [C.at(rider, rider.x, rider.y), C.at(rider, to, rider.y)], ms)]));
      rider.x = to;
      C.pose(rider, F.ride, -1);
    } else {
      img = starAt(14);
      await $(jsWalk(C, P, father, T + 13));
    }
    C.pose(who, rider ? F.ride : F.up, -1);
    await $(C.wait(1200));
    // she brings it down on the tip, her hand with it
    if (rider) {
      img.remove();
      C.pose(rider, F.rideReach, -1);
      img = starAt(24, 21);
    }
    await $(C.wait(900));
    img.remove();
    D.st.star = true;
    dressTo(3);
    await $(C.wait(500));
    C.pose(who, rider ? F.ride : F.stand, -1);
    await $(C.wait(1200));
    if (rider) {
      C.pose(father, F.low, -1);
      await $(C.jump(rider, father.x + 30, P.y, 16, F.stand, 700));
      C.pose(father, F.stand, -1);
    }
  }
  await $(C.wait(1500));
  return Promise.all(C.actors.filter((a) => a.who2).map((a) => jsLeave(C, a)));
}
// The straw goat as a thing of its own (behind the arms that hold it); d: 1
// head to the right, -1 head to the tree.
function jsGoatToy(C, x, y, d) {
  const g = C.actor(sprites().goat, "strawGoat");
  C.place(g, x, y, d);
  C.pose(g, 0, d);
  g.el.style.zIndex = 1;
  return g;
}
// Turned about where it is, seen turning.
async function jsTurnGoat(C, g, d, ms = 900) {
  const an = C.run.fx(g.el.sq, [{ transform: "scaleX(1)" }, { transform: "scaleX(.15)", offset: 0.5 }, { transform: "scaleX(1)" }], { duration: ms });
  if (!(await C.wait(ms / 2))) return false;
  C.pose(g, 0, d);
  const ok = await C.wait(ms / 2);
  an.cancel();
  return ok;
}
const jsSlide = (C, a, x, y, ms) => { const from = C.at(a, a.x, a.y); a.x = x; a.y = y; return C.move(a.el, [from, C.at(a, x, y)], ms); };
// The straw goat is carried in, set down, patted, and turned to the tree.
async function goat(run, ctx, C, P) {
  const W = run.js, boy = jsPerson(C, "boy"), T = P.goat, start = P.wide ? P.door - 40 : P.door - 30;
  const ahead = 18; // the goat's middle before the boy's
  const g = jsGoatToy(C, start - ahead, P.y - 8, -1);
  boy.el.style.zIndex = 3;
  C.pose(boy, F.carry, -1);
  await $(Promise.all([jsAppear(C, boy, P, start, -1), C.move(g.el, [{ ...C.at(g, g.x, g.y), opacity: 0 }, { ...C.at(g, g.x, g.y), opacity: 1 }], 600)]));
  C.pose(boy, F.carry, -1);
  const ms = ((start - T - ahead) / 36) * 1000;
  await $(Promise.all([jsBack(C, boy, T + ahead, ms, -1), jsSlide(C, g, T, P.y - 8, ms)]));
  // set down with both hands, its head away from the tree
  C.pose(boy, F.low, -1);
  await $(Promise.all([jsSlide(C, g, T, P.y, 700), jsTurnGoat(C, g, 1, 700)]));
  run.js.goatDown = true;
  await $(C.wait(800));
  C.pose(boy, F.stand, -1);
  await $(C.wait(500));
  // good night: pats on its back
  for (let i = 0; i < 4; i++) {
    C.pose(boy, F.patUp, -1);
    await $(C.wait(350));
    C.pose(boy, F.reach, -1);
    await $(C.wait(350));
  }
  C.pose(boy, F.stand, -1);
  await $(C.wait(600));
  await $(jsWalk(C, P, boy, start));
  await $(jsLeave(C, boy));
  await $(C.wait(900));
  await $(jsAppear(C, boy, P, start, -1));
  await $(jsWalk(C, P, boy, T + ahead));
  C.pose(boy, F.carry, -1);
  await $(C.wait(500));
  // lifted a little and turned about, to see the tree
  C.pose(boy, F.reach, -1);
  await $(jsSlide(C, g, T, P.y - 7, 450));
  await $(jsTurnGoat(C, g, -1, 1000));
  C.pose(boy, F.carry, -1);
  await $(jsSlide(C, g, T, P.y, 450));
  await $(C.wait(500));
  W.D.st.goat = true;
  jsSet(run, { goat: true, goatDir: -1 });
  g.el.remove();
  C.pose(boy, F.stand, -1);
  await $(C.wait(1200));
  await $(jsWalk(C, P, boy, start));
  return jsLeave(C, boy);
}

// ---- the table
function jsTableAt(run, P, other, o) {
  const S = sprites(), own = P.wide || !other, c = own ? P.c : other;
  const sp = c.width >= 220 ? S.table : S.tableSmall;
  const x = own ? P.L + (o || 176) : c.left + c.width / 2;
  return { c, sp, x, y: c.top, Q: jsPlaces(c) };
}
async function dip(run, ctx, C, P, other) {
  const S = sprites(), t = jsTableAt(run, P, other, 158), Q = t.Q, mid = t.x;
  const table = await $(jsThing(C, t.sp, "table", mid, t.y, { z: 2 }));
  const potX = mid + table.w / 2 - 16, potY = t.y - 16;
  const gm = jsPerson(C, "grandma"), girl = jsPerson(C, "girl"), boy = jsPerson(C, "boy");
  // the grandmother at the table's end by the pot, the boy in front of the table
  await $(jsAppear(C, gm, Q, potX + 24, -1));
  const pot = await $(jsThing(C, S.pot, "pot", potX, potY, { z: 3 }));
  await $(jsAppear(C, girl, Q, potX + 46, -1));
  boy.el.style.zIndex = 4;
  await $(jsAppear(C, boy, Q, potX - 34, 1));
  // lifted: in front of the pot; let down: behind its wall
  const fork = (pose, z) => { gm.el.style.zIndex = z; C.pose(gm, pose, -1); };
  jsHold(C, gm, "bread");
  fork(F.up, 4);
  await $(C.wait(1400));
  fork(F.reach, 1);
  run.js.dipped = true;
  await $(C.wait(1500));
  jsHold(C, gm, "brown");
  fork(F.up, 4);
  await $(C.wait(1800));
  // to the girl: both hands on it a moment
  C.pose(gm, F.reach, 1);
  C.pose(girl, F.reach, -1);
  await $(C.wait(700));
  jsHold(C, girl, "brown");
  jsHold(C, gm, "");
  await $(C.wait(700));
  C.pose(girl, F.low, -1);
  await $(C.wait(700));
  C.pose(gm, F.stand, -1);
  // the boy holds out his own fork: a biscuit on it, over the pot
  jsHold(C, boy, "biscuit");
  C.pose(boy, F.up, 1);
  await $(C.wait(2800));
  fork(F.up, 4);
  jsHold(C, gm, "biscuit");
  jsHold(C, boy, "");
  C.pose(boy, F.stand, 1);
  await $(C.wait(700));
  fork(F.reach, 1);
  await $(C.wait(1300));
  jsHold(C, gm, "wetBiscuit");
  fork(F.up, 4);
  await $(C.wait(1100));
  jsHold(C, boy, "wetBiscuit");
  jsHold(C, gm, "");
  C.pose(boy, F.up, 1);
  fork(F.stand, 1);
  await $(C.wait(2200));
  return Promise.all([gm, girl, boy, pot, table].map((a) => jsLeave(C, a)));
}
async function julbord(run, ctx, C, P, other) {
  const S = sprites(), t = jsTableAt(run, P, other), Q = t.Q, mid = t.x;
  const table = await $(jsThing(C, t.sp, "table", mid, t.y, { z: 2 }));
  const half = table.w / 2, big = half > 50;
  const boy = jsPerson(C, "boy"), mother = jsPerson(C, "mother"), father = jsPerson(C, "father"), gm = jsPerson(C, "grandma"), girl = jsPerson(C, "girl");
  await $(Promise.all([
    jsAppear(C, boy, Q, mid - half - 6, 1),
    jsAppear(C, mother, Q, mid - (big ? 24 : 14), -1), jsAppear(C, father, Q, mid + (big ? 14 : 14), -1),
    jsAppear(C, gm, Q, mid + (big ? 44 : 32), -1), jsAppear(C, girl, Q, mid + half + 10, -1),
  ]));
  // the boy's plate on the table's end; ham and sausages on the dish before the mother
  const px0 = mid - half + 24, py = t.y - 14;
  const plate = await $(jsThing(C, S.plate, "plate", px0, py, { z: 3 }));
  const at = (w, h, x, y) => `translate(${Math.round(x - w / 2)}px,${Math.round(y - h)}px)`;
  const lay = (sp, f, x, y, turn) => {
    const el = frameEl(sp, f, 0, 0, { attrs: 'data-js="food"' });
    el.style.transform = at(sp.w, sp.h, x, y);
    el.style.zIndex = 4;
    if (turn) el.firstChild.style.transform = `rotate(${turn}deg)`;
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    return { el, x, y, sp, turn };
  };
  const goTo = (s, x, y, ms) => {
    const from = s.el.style.transform, to = at(s.sp.w, s.sp.h, x, y);
    s.x = x; s.y = y;
    s.el.style.transform = to;
    return C.move(s.el, [{ transform: from }, { transform: to }], ms);
  };
  const dish = mid - 18, turns = [78, -74, 84, -80];
  const links = [0, 1, 2, 3].map((i) => lay(S.sausage, i, dish - 9 + i * 6, t.y - 18 - (i % 2) * 3, turns[i]));
  const slice = lay(S.slice, 0, dish, t.y - 22);
  const home = mother.x, over = dish + 16, there = px0 + 16;
  // a helping: her hand on it at the dish, her step to the plate, set down, back
  const serve = async (list) => {
    await $(jsBack(C, mother, over, 400, -1));
    C.pose(mother, F.reach, -1);
    await $(C.wait(350));
    const h = jsHand(mother, 16);
    await $(Promise.all(list.map(([s], i) => goTo(s, h.x + i * 6, h.y + 6, 300))));
    await $(Promise.all([jsBack(C, mother, there, 900, -1, F.reach), ...list.map(([s], i) => goTo(s, s.x + there - over, s.y, 900))]));
    C.pose(mother, F.low, -1);
    await $(Promise.all(list.map(([s, x, y]) => goTo(s, x, y, 500))));
    await $(C.wait(300));
    C.pose(mother, F.stand, -1);
    return true;
  };
  const heap = [[-8, -2], [-1, -4], [6, -2], [10, -3]];
  await serve([[slice, px0 + 9, py - 3]]);
  await serve([[links[0], px0 + heap[0][0], py + heap[0][1]], [links[1], px0 + heap[1][0], py + heap[1][1]]]);
  await serve([[links[2], px0 + heap[2][0], py + heap[2][1]], [links[3], px0 + heap[3][0], py + heap[3][1]]]);
  await $(jsBack(C, mother, home, 700, -1));
  C.pose(mother, F.stand, -1);
  await $(C.wait(500));
  // the ham eaten first: the slice off to the plate's end, then lined up by
  // size, the longest first, each in his hand
  boy.el.style.zIndex = 5;
  await $(goTo(slice, px0 + 16, py - 3, 300));
  const spot = (i) => ({ x: px0 - 14 + i * 7, y: py - 2 });
  const grip = 17; // his hand before his middle
  for (const [i, s] of links.entries()) {
    await $(jsBack(C, boy, s.x - grip, 300, 1));
    C.pose(boy, F.pick, 1);
    await $(C.wait(200));
    const to = spot(i);
    run.fx(s.el.firstChild, [{ transform: `rotate(${s.turn}deg)` }, { transform: "rotate(0deg)" }], { duration: 500, fill: "forwards" });
    await $(goTo(s, s.x, py - 6, 300));
    await $(Promise.all([jsBack(C, boy, to.x - grip, 500, 1, F.pick), goTo(s, to.x, py - 6, 500)]));
    await $(goTo(s, to.x, to.y, 250));
    C.pose(boy, F.stand, 1);
    await $(C.wait(150));
  }
  run.js.lined = links.length;
  await $(jsBack(C, boy, mid - half - 6, 500, 1));
  C.pose(boy, F.stand, 1);
  await $(C.wait(1800));
  // then he eats the first
  const first = links[0];
  await $(jsBack(C, boy, first.x - grip, 300, 1));
  C.pose(boy, F.pick, 1);
  await $(C.wait(400));
  C.pose(boy, F.chin, 1);
  await $(goTo(first, boy.x + 10, boy.y - 14, 800));
  await $(C.move(first.el, [{ transform: first.el.style.transform, opacity: 1 }, { transform: first.el.style.transform, opacity: 0 }], 500));
  first.el.remove();
  C.pose(boy, F.down, 1);
  await $(C.wait(500));
  C.pose(boy, F.stand, 1);
  C.pose(girl, F.reach, -1);
  C.pose(father, F.low, -1);
  await $(C.wait(1800));
  C.pose(girl, F.stand, -1);
  C.pose(father, F.stand, -1);
  C.pose(gm, F.reach, -1);
  await $(C.wait(1800));
  const gone = [slice, ...links.slice(1)].map((s) => C.move(s.el, [{ transform: s.el.style.transform, opacity: 1 }, { transform: s.el.style.transform, opacity: 0 }], 600).then(() => s.el.remove()));
  return Promise.all([...gone, ...[boy, mother, father, gm, girl, plate, table].map((a) => jsLeave(C, a))]);
}

// ---- the heart: the jultomte
// The sack over his back shoulder, full or thinner (f).
function jsSackOn(run, a, f) { const S = sprites(); return wearFrame(a.el, S.sack, JS_SACK_X, a.h - 36, "sack", f); }
const JS_SACK_X = 5;
// Where the sack on his shoulder is on the screen (its bottom centre).
const jsSackSpot = (a) => { const S = sprites(); return { x: a.x + a.d * (JS_SACK_X + S.sack.w / 2 - a.w / 2), y: a.y - 34 + S.sack.h }; };
async function tomte(run, ctx, C, P) {
  const S = sprites(), W = run.js, small = !P.wide, D = P.door;
  const father = jsPerson(C, "father"), girl = jsPerson(C, "girl", { name: "girl" }), mother = small ? null : jsPerson(C, "mother"), gm = small ? null : jsPerson(C, "grandma"), boy = small ? null : jsPerson(C, "boy");
  const storm = ctx.family === "storm";
  const at = small ? { father: D - 40, girl: P.floor0 } : { boy: P.floor0, gm: P.floor0 + 42, girl: P.floor0 + 80, mother: D - 62, father: D - 28 };
  // 1. the family between the tree and the door; the father pats his pockets
  await $(Promise.all([
    jsAppear(C, father, P, at.father, -1), jsAppear(C, girl, P, at.girl, 1),
    mother ? jsAppear(C, mother, P, at.mother, -1) : true, gm ? jsAppear(C, gm, P, at.gm, 1) : true, boy ? jsAppear(C, boy, P, at.boy, 1) : true,
  ]));
  await $(C.wait(500));
  C.pose(father, F.pockets, -1); await $(C.wait(500));
  C.pose(father, F.stand, -1); await $(C.wait(250));
  C.pose(father, F.pockets, -1); await $(C.wait(700));
  for (let i = 0; i < 2; i++) { C.pose(father, F.turn, -1); await $(C.wait(300)); C.pose(father, F.stand, -1); await $(C.wait(300)); }
  for (let i = 0; i < 2; i++) { C.pose(father, F.wave, -1); await $(C.wait(300)); C.pose(father, F.wave2, -1); await $(C.wait(300)); }
  await $(jsDoor(C, run, 2));
  await $(jsWalk(C, P, father, D));
  await $(jsLeave(C, father, 500));
  await $(jsDoor(C, run, 0));
  await $(C.wait(700));
  // 2. three knocks: they stand looking at the tree, then turn to the door one
  // by one; the boy goes behind the grandmother
  const home = [girl, gm, boy, mother].filter(Boolean);
  for (const a of home) C.pose(a, F.stand, -1);
  await $(C.wait(900));
  await $(jsKnocks(C, run, D - 14, P.y - 22, (i) => {
    for (const a of i === 0 ? home.slice(0, 1) : i === 1 ? home.slice(1, 3) : home.slice(3)) { C.pose(a, F.stand, 1); bob(run, a, [0, -5, 0], 300); }
  }));
  for (const a of home) C.pose(a, F.stand, 1);
  if (boy) { gm.el.style.zIndex = 2; await $(jsWalk(C, P, boy, gm.x - 14, 90)); C.pose(boy, F.low, 1); }
  await $(C.wait(400));
  // 3. the mother opens; the jultomte on the step with cap, beard and sack
  const holder = mother;
  if (holder) { await $(jsWalk(C, P, holder, D - 30)); C.pose(holder, F.reach, 1); }
  await $(jsDoor(C, run, 2));
  if (holder) { await $(jsWalk(C, P, holder, D + 32, 90)); C.pose(holder, storm ? F.push : F.stand, -1); }
  const jt = jsPerson(C, "tomte", { out: true, outfit: jsHot(ctx) ? "hot" : "in", name: "jultomte" });
  let sack = jsSackOn(run, jt, ctx.family === "snow" ? 2 : 0);
  await $(jsAppear(C, jt, P, D, -1, 700));
  const drip = jsWet(ctx) ? follow(run, jt.el, (a) => { if (W.dripping && shown(jt.el)) jsDrip(run, a.x + a.d * (Math.random() * 14 - 2), a.y - 24); }, 220) : null;
  W.dripping = true;
  C.pose(jt, F.stand, -1);
  await $(C.wait(1500));
  const spot = small ? at.girl + 40 : D - 52;
  await $(jsWalk(C, P, jt, spot, 44));
  if (!storm) await $(jsDoor(C, run, 0));
  W.dripping = false;
  jt.el.dataset.sfIndoor = "";
  for (const e of jt.el.querySelectorAll('[data-look="snow"]')) e.remove();
  if (ctx.family === "snow") { sack.remove(); sack = jsSackOn(run, jt, 0); }
  // the sack is set down
  const sx = spot + 30;
  C.pose(jt, F.low, 1);
  await $(C.wait(300));
  const from = jsSackSpot(jt);
  sack.remove();
  const bag = await C.toss(S.sack, 0, from, { x: sx, y: P.y }, 6, 700, { keep: true });
  if (!bag) return false;
  bag.dataset.js = "sackDown";
  C.pose(jt, F.stand, -1);
  // the sack out of the way: the wind takes the beard over his shoulder and he
  // pulls it back
  if (jsWindy(ctx)) {
    C.pose(jt, F.windBeard, -1);
    await $(C.wait(1700));
    C.pose(jt, F.chin, -1);
    await $(C.wait(900));
    C.pose(jt, F.stand, -1);
  }
  if (jsHot(ctx)) { await $(C.wait(300)); C.pose(jt, F.brow, -1); await $(C.wait(1200)); C.pose(jt, F.stand, -1); }
  // 4. a parcel to each child, hands meeting
  const give = async (kid, item, x) => {
    C.pose(jt, F.low, -1);
    await $(C.wait(300));
    jsHold(C, jt, item);
    C.pose(jt, F.reach, -1);
    await $(jsWalk(C, P, kid, jt.x - x));
    C.pose(kid, F.reach, 1);
    await $(C.wait(800));
    jsHold(C, kid, item);
    jsHold(C, jt, "");
    await $(C.wait(500));
    C.pose(jt, F.stand, -1);
    C.pose(kid, F.hold, 1);
    return true;
  };
  if (boy) {
    await $(jsWalk(C, P, boy, jt.x - 34));
    await $(give(boy, "parcelB", 34));
    await $(jsWalk(C, P, boy, at.boy));
    C.pose(boy, F.hold, 1);
  }
  await $(give(girl, "parcelG", 34));
  // she looks at his checked slippers, then up at him
  await $(C.wait(300));
  C.pose(girl, F.down, 1);
  W.sees = true;
  await $(C.wait(1100));
  C.pose(jt, F.chin, -1);
  await $(C.wait(800));
  C.pose(girl, F.lookup, 1);
  await $(C.wait(1200));
  // 5. she nods very slowly and says nothing to her brother
  if (!small) {
    for (let i = 0; i < 2; i++) { C.pose(girl, F.down, 1); await $(C.wait(700)); C.pose(girl, F.lookup, 1); await $(C.wait(700)); }
  } else await $(C.wait(1500));
  C.pose(girl, F.stand, 1);
  C.pose(jt, F.low, 1);
  await $(C.wait(300));
  bag.remove();
  const up = await C.toss(S.sack, 1, { x: sx, y: P.y }, jsSackSpot(jt), 6, 700, { keep: true });
  if (!up) return false;
  jsSackOn(run, jt, 1);
  up.remove();
  C.pose(jt, F.stand, 1);
  await $(C.wait(300));
  await $(jsDoor(C, run, 2));
  if (holder && storm) C.pose(holder, F.push, -1);
  await $(jsWalk(C, P, jt, D, 40));
  await $(jsLeave(C, jt, 600));
  await $(jsDoor(C, run, 0));
  if (holder) C.pose(holder, F.stand, -1);
  await $(C.wait(900));
  // 6. the father comes in, breathless; the boy tells him with both arms
  await $(jsDoor(C, run, 2));
  await $(jsAppear(C, father, P, D, -1, 500));
  const fx = boy ? D - 30 : D - 36;
  // the girl steps back, the boy's parcel goes on the floor
  if (boy) {
    jsHold(C, boy, "");
    const put = await C.toss(S.parcel, 1, { x: boy.x + 12, y: P.y - 12 }, { x: boy.x + 18, y: P.y }, 4, 500, { keep: true });
    if (!put) return false;
    put.dataset.js = "parcelDown";
    await $(jsBack(C, girl, at.girl - 6, 900, 1, -1));
    C.pose(girl, F.stand, 1);
    W.parcelDown = put;
  }
  await $(jsWalk(C, P, father, fx, 70));
  await $(jsDoor(C, run, 0));
  W.breathless = true;
  for (let i = 0; i < 2; i++) { C.pose(father, F.bend, -1); await $(C.wait(380)); C.pose(father, F.stand, -1); await $(C.wait(300)); }
  if (boy) {
    await $(jsWalk(C, P, boy, father.x - 44, 120));
    for (let i = 0; i < 3; i++) { C.pose(boy, F.wide, 1); await $(C.wait(550)); C.pose(boy, F.cheer, 1); await $(C.wait(300)); }
    C.pose(boy, F.wide, 1);
    await $(C.wait(1500));
  } else {
    C.pose(girl, F.down, 1);
    await $(C.wait(2000));
    C.pose(girl, F.stand, 1);
  }
  await $(C.wait(700));
  const down = W.parcelDown;
  W.parcelDown = null;
  const gone = down ? C.move(down, [{ transform: down.style.transform, opacity: 1 }, { transform: down.style.transform, opacity: 0 }], 600).then(() => down.remove()) : true;
  return Promise.all([gone, ...C.actors.filter((a) => a.who2 && a !== jt).map((a) => jsLeave(C, a))]);
}
// The children on the floor by the tree with their parcels.
async function gifts(run, ctx, C, P) {
  const boy = jsPerson(C, "boy", { item: "parcelB" }), girl = P.wide ? jsPerson(C, "girl", { item: "parcelG" }) : null;
  const bx = P.goat + 36, gx = P.goat + 88;
  C.pose(boy, F.sit, -1);
  await $(Promise.all([jsAppear(C, boy, P, bx, -1), girl ? jsAppear(C, girl, P, gx, -1) : true]));
  C.pose(boy, F.sit, -1);
  if (girl) C.pose(girl, F.sit, -1);
  boy.el.style.zIndex = 3;
  await $(C.wait(1500));
  // at his own ear, shaken
  for (let i = 0; i < 5; i++) { C.pose(boy, F.sitEar, -1); await $(C.wait(280)); C.pose(boy, F.sitEar, -1); await $(jsBack(C, boy, bx + (i % 2 ? -2 : 2), 140, -1, F.sitEar)); }
  await $(jsBack(C, boy, bx, 200, -1, F.sitEar));
  if (girl) C.pose(girl, F.sitOut, -1);
  await $(C.wait(700));
  // then at the straw goat's ear: he turns its head to him first, and after
  // back to the tree
  const g = jsGoatToy(C, P.goat, P.y, -1);
  jsSet(run, { goat: false });
  // meanwhile the parcel lies on the floor beside him: from his hand down, and
  // up into it again
  const sp = sprites().parcel, spot = (x, y) => `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h)}px)`;
  const hand = () => spot(boy.x - 20, P.y - 8), floor = spot(P.goat + 52, P.y);
  const turn = async (d) => {
    C.pose(boy, F.sitUp, -1);
    const aside = frameEl(sp, 1, 0, 0, { attrs: 'data-js="parcelAside"' });
    aside.style.transform = hand();
    aside.style.zIndex = 4;
    run.stage.appendChild(aside);
    jsHold(C, boy, "");
    const from = aside.style.transform;
    aside.style.transform = floor;
    await $(C.move(aside, [{ transform: from }, { transform: floor }], 450));
    await $(jsBack(C, boy, P.goat + 28, 400, -1, F.sitUp));
    await $(jsTurnGoat(C, g, d));
    await $(jsBack(C, boy, bx, 400, -1, F.sitUp));
    const to = hand();
    aside.style.transform = to;
    await $(C.move(aside, [{ transform: floor }, { transform: to }], 450));
    jsHold(C, boy, "parcelB");
    aside.remove();
    return true;
  };
  await turn(1);
  C.pose(boy, F.sitUp, -1);
  run.js.atGoat = true;
  await $(C.wait(1200));
  for (let i = 0; i < 4; i++) await $(jsBack(C, boy, bx + (i % 2 ? 0 : 3), 160, -1, F.sitUp));
  await $(C.wait(1600));
  if (girl) C.pose(girl, F.sit, -1);
  await turn(-1);
  jsSet(run, { goat: true });
  g.el.remove();
  C.pose(boy, F.sit, -1);
  await $(C.wait(1500));
  return Promise.all([boy, girl].filter(Boolean).map((a) => jsLeave(C, a)));
}
// Night: the bowl of porridge set out on the step.
async function porridge(run, ctx, C, P) {
  const S = sprites(), D = P.door, bx = D - 42, rough = jsWet(ctx);
  const mother = jsPerson(C, "mother", { out: true, item: "bowl", outfit: rough ? "hood" : "in" }), boy = jsPerson(C, "boy", { out: true, outfit: rough ? "hood" : "in" });
  jsSet(run, { bowl: null, door: 0 });
  await $(jsDoor(C, run, 2));
  C.pose(mother, F.hold, -1);
  await $(jsAppear(C, mother, P, D, -1));
  C.pose(mother, F.hold, -1);
  await $(jsBack(C, mother, bx + 26, 1400, -1));
  C.pose(mother, F.low, -1);
  await $(C.wait(600));
  jsHold(C, mother, "");
  if (!(await C.toss(S.bowl, 1, { x: mother.x - 18, y: P.y - 8 }, { x: bx, y: P.y - 3 }, 2, 500))) return false;
  jsSet(run, { bowl: "tilt" });
  run.js.D.st.bowl = true;
  C.pose(mother, F.stand, -1);
  if (jsCold(ctx)) for (let i = 0; i < 4; i++) run.later(i * 700, () => rise(run, run.stage, S.breath, bx + (i % 2 ? 3 : -3), P.y - 14, { up: 16, ms: 1500 }));
  await $(jsAppear(C, boy, P, D, -1));
  await $(jsWalk(C, P, boy, bx + 18));
  await $(jsBack(C, mother, bx + 46, 500, -1));
  C.pose(boy, F.low, -1);
  await $(C.wait(800));
  jsSet(run, { bowl: "full" });
  await $(C.wait(700));
  C.pose(boy, F.stand, -1);
  // both look out into the dark for a while
  C.pose(mother, F.stand, -1);
  await $(C.wait(3200));
  await $(Promise.all([jsWalk(C, P, boy, D), jsWalk(C, P, mother, D)]));
  await $(jsLeave(C, boy, 400));
  await $(jsLeave(C, mother, 400));
  await $(jsDoor(C, run, 4));
  run.js.eye = true;
  await $(C.wait(3200));
  await $(jsDoor(C, run, 0));
  if (ctx.family === "storm") return C.wait(1000);
  return C.wait(1200);
}
// The small hours: the bowl is empty.
async function bowl(run, ctx, C, P) {
  const S = sprites(), D = P.door, bx = D - 42;
  const boy = jsPerson(C, "boy", { out: true, outfit: "shirt" });
  jsSet(run, { bowl: "empty", door: 0 });
  await $(C.wait(2200));
  await $(jsDoor(C, run, 2));
  await $(jsAppear(C, boy, P, D, -1));
  await $(jsWalk(C, P, boy, bx + 20, 30));
  C.pose(boy, F.down, -1);
  await $(C.wait(1500));
  C.pose(boy, F.stand, -1);
  await $(C.wait(300));
  C.pose(boy, F.lookup, -1);
  await $(C.wait(1800));
  C.pose(boy, F.bend, -1);
  await $(C.wait(1200));
  C.pose(boy, F.stand, -1);
  await $(C.wait(600));
  C.pose(boy, F.low, -1);
  await $(C.wait(500));
  jsSet(run, { bowl: null });
  if (!(await C.toss(S.bowl, 2, { x: bx, y: P.y - 3 }, { x: boy.x - 18, y: P.y - 10 }, 3, 500))) return false;
  jsHold(C, boy, "empty");
  C.pose(boy, F.hold, -1);
  await $(C.wait(800));
  await $(jsBack(C, boy, D, 1300, 1, -1));
  await $(jsLeave(C, boy, 500));
  await $(jsDoor(C, run, 0));
  return C.wait(1200);
}
// Before day: to the church with a lantern.
async function julotta(run, ctx, C, P) {
  const S = sprites(), small = !P.wide;
  const W = run.js;
  const stand = (cc) => run.decorate({
      id: "church", zone: "top-left", w: S.church.w, h: S.church.h, inset: 8, sink: 2, slide: false, data: { el: cc.el },
      pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
      draw(box) {
        const fog = box.ctx && box.ctx.family === "fog";
        box.el.innerHTML = frameHtml(S.church, 0, 0, 0, { attrs: 'data-js="church"' })
          + (fog ? [0, 1, 2].map((i) => steadyGlowHtml(18, 30 + i * 8, box.h - 9, { opacity: 0.9, attrs: "data-disc", bg: "radial-gradient(circle,#ffe39a 0 30%,rgba(255,220,130,.45) 50%,transparent 70%)" })).join("") : steadyGlowHtml(46, box.w / 2 + 6, box.h - 14, { opacity: 0.55 }));
      },
      grow: (box) => fadeIn(box, 900),
  });
  // at the end of the card they walk along: a far card's top lies over other tiles
  if (!W.church || W.church.dead) W.church = stand(P.c);
  const who = ["grandma", "old", ...(small ? [] : ["young"])];
  const list = who.map((w, i) => jsPerson(C, w, { out: true, outfit: jsWet(ctx) ? "hood" : "coat", item: i === 0 ? "lantern" : "" }));
  const gm = list[0];
  run.glow(gm.el, 44, gm.w / 2 - 13, gm.h - 10); // she walks to the left: the lantern before her
  const stop = P.L + 110, from = Math.min(P.R - 90, stop + 200);
  const gap = small ? 34 : 38;
  const speed = Math.max(16, (from - stop) / 12);
  for (const [i, a] of list.entries()) { await $(jsAppear(C, a, P, from + i * gap, -1, 450)); if (i === 0) C.pose(a, F.stand, -1); }
  await $(Promise.all(list.map((a, i) => jsWalk(C, P, a, stop + i * gap, speed))));
  await $(C.wait(1800));
  return Promise.all(list.map((a) => jsLeave(C, a, 900)));
}
// Visitors at the door.
async function visit(run, ctx, C, P) {
  const D = P.door, small = !P.wide;
  const out = { out: true, outfit: jsWet(ctx) ? "hood" : "coat" };
  const old = jsPerson(C, "old", out), young = small ? null : jsPerson(C, "young", out), father = jsPerson(C, "father", { out: false }), boy = small ? null : jsPerson(C, "boy");
  jsSet(run, { door: 0, bowl: null });
  const x0 = P.L + 16 + (small ? 0 : 40);
  await $(Promise.all([jsAppear(C, old, P, x0, 1), young ? jsAppear(C, young, P, x0 - 38, 1) : true]));
  await $(Promise.all([jsWalk(C, P, old, D - 34, 50), young ? jsWalk(C, P, young, D - 74, 50) : true]));
  await $(jsKnocks(C, run, D - 14, P.y - 22, () => { C.pose(old, F.reach, 1); run.later(260, () => C.pose(old, F.stand, 1)); }));
  C.pose(old, F.stand, 1);
  await $(C.wait(400));
  await $(jsDoor(C, run, 3));
  await $(jsAppear(C, father, P, D, -1, 500));
  C.pose(old, F.reach, 1);
  C.pose(father, F.reach, -1);
  await $(jsWalk(C, P, old, D - 30, 30));
  C.pose(old, F.reach, 1);
  run.js.shaking = true;
  for (let i = 0; i < 6; i++) {
    for (const a of [old, father]) bob(run, a, [0, -3, 0], 340);
    await $(C.wait(360));
  }
  await $(C.wait(900));
  run.js.shaking = false;
  C.pose(old, F.stand, 1);
  C.pose(father, F.stand, -1);
  // he makes room: aside on a wide card, back into the house on a narrow one
  if (small) await $(jsLeave(C, father, 500));
  else await $(jsBack(C, father, D + 30, 600, -1));
  C.pose(father, F.stand, -1);
  if (boy) {
    await $(jsAppear(C, boy, P, D, -1, 400));
    await $(jsWalk(C, P, boy, old.x + 22));
    C.pose(boy, F.reach, -1);
    C.pose(old, F.reach, 1);
    await $(C.wait(900));
    // by the sleeve, in towards the goat
    for (let i = 0; i < 3; i++) await $(Promise.all([jsBack(C, boy, boy.x + 8, 450, -1, F.reach), jsBack(C, old, old.x + 8, 450, 1, F.reach)]));
    await $(jsLeave(C, boy, 500));
  }
  await $(jsWalk(C, P, old, D, 30));
  await $(jsLeave(C, old, 500));
  if (young) {
    await $(jsWalk(C, P, young, D + 4, 44));
    C.pose(father, F.reach, -1);
    C.pose(young, F.reach, 1);
    await $(C.wait(900));
    C.pose(father, F.stand, -1);
    await $(jsWalk(C, P, young, D, 30));
    await $(jsLeave(C, young, 500));
    await $(jsBack(C, father, D, 600, -1));
    await $(jsLeave(C, father, 500));
  }
  await $(jsDoor(C, run, 0));
  return C.wait(1000);
}
// No card for it: along the bottom of the screen.
async function along(run, ctx, p) {
  await castPass(run, { legs: null, cards: [], side: 1 }, async (C) => {
    const S = sprites(), y = innerHeight - 1, g = null;
    const put = (a, x) => { a.el.style.opacity = "1"; C.place(a, x, y, 1); };
    const vw = innerWidth, speed = Math.max(45, (vw + 160) / 16), mid = vw * 0.55;
    if (p.day === 0) {
      const a = jsPerson(C, "father", { out: true }), b = jsPerson(C, "mother", { out: true });
      const flat = C.actor(S.flat, "spruce");
      put(a, -100); put(b, -32);
      C.place(flat, -64, y - 10, 1);
      C.pose(a, -1, 1); C.pose(b, -1, 1);
      const ms = ((vw + 140) / speed) * 1000;
      return Promise.all([C.move(a.el, [C.at(a, -100, y), C.at(a, vw + 40, y)], ms), C.move(b.el, [C.at(b, -32, y), C.at(b, vw + 108, y)], ms), C.move(flat.el, [C.at(flat, -64, y - 10), C.at(flat, vw + 76, y - 10)], ms)]);
    }
    if (p.day === 1) {
      const jt = jsPerson(C, "tomte", { out: true, outfit: jsHot(ctx) ? "hot" : "in", name: "jultomte" }), girl = jsPerson(C, "girl", { out: true }), boy = jsPerson(C, "boy", { out: true });
      const sack = jsSackOn(run, jt, 0);
      put(jt, -20); put(girl, -66); put(boy, -102);
      const go = (dx, sp) => Promise.all([[jt, 0], [girl, 1], [boy, 2]].map(([a, i]) => C.walk(a, g, a.x + dx, sp)));
      await $(go(mid + 20, speed));
      for (const [kid, item] of [[girl, "parcelG"], [boy, "parcelB"]]) {
        C.pose(jt, F.low, -1);
        await $(C.wait(300));
        jsHold(C, jt, item);
        C.pose(jt, F.reach, -1);
        await $(C.walk(kid, g, jt.x - 34, 60));
        C.pose(kid, F.reach, 1);
        await $(C.wait(700));
        jsHold(C, kid, item);
        jsHold(C, jt, "");
        await $(C.wait(400));
        C.pose(kid, F.hold, 1);
        if (kid === girl) await $(C.walk(girl, g, jt.x - 76, 60));
      }
      C.pose(jt, F.stand, 1);
      await $(C.wait(500));
      await $(C.walk(jt, g, vw + 60, speed));
      sack.remove();
      return Promise.all([C.walk(girl, g, vw + 60, speed * 1.2), C.walk(boy, g, vw + 60, speed * 1.2)]);
    }
    const a = jsPerson(C, "old", { out: true, outfit: jsWet(ctx) ? "hood" : "coat" }), b = jsPerson(C, "young", { out: true, outfit: jsWet(ctx) ? "hood" : "coat" });
    put(a, -20); put(b, -60);
    return Promise.all([C.walk(a, g, vw + 80, speed), C.walk(b, g, vw + 40, speed)]);
  });
}
const JS_SCENES = { quiet, fetch: fetchSpruce, dress, goat, dip, julbord, tomte, gifts, porridge, bowl, julotta, visit };

// ---- one sequence
async function julSe(run, ctx) {
  const W = run.js || (run.js = {});
  const D = (W.D = diaryOf(run, "jsDate", {}));
  if (!(await run.settle(1500))) return;
  const key = `${jsDayOf(ctx)}-${JS_COL(ctx)}`, n = (D.st.n && D.st.n[key]) || 0;
  let p = planOf(ctx, n, D.st);
  const cards = jsCards(run);
  if (!cards.room) {
    D.st.n = { ...D.st.n, [key]: n + 1 };
    await along(run, ctx, p);
    return void (await run.sleep(1500));
  }
  if ((p.scene === "dip" || p.scene === "julbord") && cards.room.width < 320 && !cards.other) p = { ...p, scene: "quiet" };
  const P = jsPlaces(cards.room), other = cards.other;
  if (W.church && !W.church.dead && p.scene !== "julotta") { DECOR.remove(W.church, true); W.church = null; }
  if (p.view !== "room") jsTree(run, P, null);
  const house = jsHouseOn(run, P, p);
  if (!house || house.dead) return;
  if (p.view === "room") jsTree(run, P, p.tree);
  W.scene = p.scene;
  D.st.n = { ...D.st.n, [key]: n + 1 };
  const legs = [{ c: P.c, x0: P.L + 10, x1: P.R - 10, y: P.y }];
  await castPass(run, { legs, side: 1, stand: F.stand }, (C) => JS_SCENES[p.scene](run, ctx, C, P, other));
  await run.sleep(1400);
}

defineSeason({
  id: "jul-se",
  name: "Jul",
  since: "0.3.7",
  aka: ["Julafton", "Dopparedagen", "Juldagen", "Annandag jul"],
  cultures: ["sweden"],
  date: DATE.fixed(12, 24, 12, 26),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: julSe,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the house", id: "house", min: 1 },
  },
  internals: { ART, JS_PAL, JS_WHO, JS_POSES, JS_TABLE, JS_SHEETS, JS_GOAT, JS_DOOR, JS_BOWL, F, sceneOf, planOf, jsFigure, sprites, dress, gifts },
});
