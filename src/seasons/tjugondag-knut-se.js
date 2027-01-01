// tjugondag-knut-se: Tjugondag Knut, 13 January, the end of the Swedish Christmas (the family dances round the tree a last time, plunders it of its sweets and baubles, and carries the bare spruce out of the door)
//
// Only what the sources record (the research entry tjugondag-knut-se): the
// ring round the tree (a1), the julgransplundring with its sweets (a2) and
// the tree thrown out (a3). The same room, family and tree as jul-se; the
// guests are two children. The last look, the slipper and the sweeping are
// the show's own. The prince Knut is not drawn; no masks, no fire, no window
// throw. No umbrellas: hands carry; the room is indoors and the weather is in
// the window and the open door.
//
// The scenes (sceneOf gives their order by time of day, planOf the one):
//   last-look (small hours, dawn), dance (morning), plunder (afternoon),
//   out then swept (dusk), swept (night).

// ---- palette
const TK_PAL = {
  ...PAL,
  s: "#f0c49a", N: "#a8704a", T: "#d9a57c", a: "#6b4226", k: "#2a2622", w: "#e9e6de", m: "#9c4a40",
  M: "#c79a2c", G: "#878c93", D: "#2f6040", U: "#4a70b0", R: "#c23a34", J: "#34506e", Q: "#9a5233", V: "#e3c25e", F: "#3f8a4a", O: "#7a4a9a", K: "#4c6b4a",
  r: "#c23a34", c: "#f0e2c0", y: "#ffd23a", h: "#ead58a", l: "#a47c4e", z: "#6e5030", W: "#8a5c36", i: "#c6d4e4", e: "#4f8a45", j: "#2b6b37",
  v: "#a9d4f0", Z: "#f0a873", A: "#27335c", I: "#cfd6de", p: "#e0559a", x: "#35b6c9", n: "#ffffff",
};

// ---- the people: one figure drawn pose by pose, facing right, 32 wide
const TK_POSES = ["w0", "w1", "w2", "w3", "stand", "reach", "reachHi", "up", "wide", "ringA", "ringB", "clap", "turn", "sit", "lookup", "low", "bend", "push", "carryA", "carryB", "ride", "rideReach", "mouth", "chew", "pockets", "lift", "hop", "sweepA", "sweepB", "armsOut", "chain", "chainA", "chainB"];
const F = Object.fromEntries(TK_POSES.map((p, i) => [p, i]));
// h the grid's height, top the first head row, torso the first row of the
// body, hip the first row of the legs.
const TK_WHO = {
  father: { h: 23, top: 5, torso: 11, hip: 17, skin: "s", hair: "a", style: "short", body: "M", legs: "G", slippers: true, coat: "J" },
  mother: { h: 23, top: 5, torso: 11, hip: 18, skin: "N", hair: "k", style: "knot", body: "D", legs: "D", dress: true, coat: "Q" },
  grandma: { h: 21, top: 5, torso: 11, hip: 16, skin: "s", hair: "w", style: "bun", body: "U", legs: "G", coat: "K" },
  girl: { h: 19, top: 4, torso: 10, hip: 14, skin: "T", hair: "k", style: "plaits", body: "R", legs: "J", kid: true, coat: "R" },
  boy: { h: 17, top: 4, torso: 10, hip: 13, skin: "T", hair: "a", style: "curls", body: "u", stripes: "n", legs: "G", kid: true, coat: "Q" },
  lad: { h: 19, top: 5, torso: 11, hip: 15, skin: "s", hair: "V", style: "short", body: "F", legs: "J", kid: true, coat: "K" },
  lass: { h: 19, top: 4, torso: 10, hip: 14, skin: "s", hair: "k", style: "long", body: "O", legs: "O", kid: true, dress: true, coat: "U" },
};
// The arms of a pose: two lines of points, the back arm and the front one
// (the last point of each is the hand).
function tkArms(who, pose) {
  const P = TK_WHO[who];
  const sit = pose === "sit", bend = pose === "bend" || pose === "low";
  const drop = sit ? P.h - P.hip - 2 : 0, lean = bend ? (pose === "low" ? 2 : 3) : pose === "push" ? 2 : 0, dip = bend ? (pose === "low" ? 2 : 3) : 0;
  const x0 = P.kid ? 9 : 8, x1 = 13, sy = P.torso + drop + 1 + (bend ? dip : 0), bx = x0 - 1 + lean, fx = x1 + 1 + lean, len = P.kid ? 3 : 4;
  const down = (x, dx = 0) => [[x, sy], [x + dx, sy + len]];
  let B = down(bx - 1, pose === "w0" ? 1 : pose === "w2" ? -1 : 0), A = down(fx, pose === "w0" ? -1 : pose === "w2" ? 1 : 0);
  const ahead = (y, l = len) => [[fx - 1, sy], [fx + l - 1, y]];
  if (pose === "reach") A = ahead(sy, len);
  if (pose === "reachHi") A = ahead(sy - 4);
  if (pose === "up" || pose === "ride") A = [[fx - 1, sy], [fx + 1, sy - 2], [fx + 2, sy - len - 2]];
  if (pose === "wide" || pose === "ringA" || pose === "ringB") { A = [[fx - 1, sy], [fx + len + (P.kid ? 2 : 1), sy + 1]]; B = [[bx + 1, sy], [bx - len - (P.kid ? 2 : 1), sy + 1]]; }
  if (pose === "armsOut") { A = [[fx - 1, sy], [fx + len + 2, sy - 2]]; B = [[bx + 1, sy], [bx - len - 2, sy - 2]]; }
  if (pose === "clap") { A = [[fx, sy], [fx + 2, sy + 1], [fx + 2, sy]]; B = [[bx + 1, sy + 1], [fx, sy + 3], [fx + 2, sy + 1]]; }
  if (pose === "low" || pose === "bend") { A = [[fx - 1, sy], [fx + 1, sy + len + 1]]; B = down(bx, 2); }
  if (pose === "push") { A = [[fx - 1, sy], [fx + len - 1, sy]]; B = [[x1 - 1, sy + 2], [fx + len - 2, sy + 2]]; }
  if (pose === "carryA" || pose === "carryB") { A = [[fx, sy], [fx + 3, sy + 2]]; B = [[bx, sy + 1], [bx + 3, sy + 4], [fx, sy + 3]]; }
  if (pose === "rideReach") A = ahead(sy - 1, len + 3);
  if (pose === "mouth" || pose === "chew") A = [[fx, sy], [fx + 2, sy + 2], [14 + lean, P.top + drop + 5]];
  if (pose === "pockets") A = [[fx, sy], [fx + 2, sy + 2], [fx - 2, sy + len]];
  if (pose === "lift") { A = [[fx - 1, sy + 1], [fx + len + 2, sy]]; B = [[x1 - 1, sy + 3], [fx + len + 1, sy + 2]]; }
  if (pose === "hop") { A = [[fx - 1, sy], [fx + len, sy - 1]]; B = [[bx + 1, sy], [bx - len, sy - 1]]; }
  if (pose === "sit") { A = [[fx - 1, sy], [fx + 1, sy + len - 1]]; B = [[bx, sy], [bx + 2, sy + len - 1]]; }
  if (pose === "sweepA") { A = [[fx - 1, sy], [fx + 3, sy + 1]]; B = [[bx + 1, sy], [bx + 3, sy + 3], [fx + 2, sy + 3]]; }
  if (pose === "sweepB") { A = [[fx - 1, sy], [fx + 2, sy + 1]]; B = [[bx + 1, sy], [bx + 2, sy + 3], [fx + 1, sy + 3]]; }
  return { A, B, sy, bx, fx, lean, dip, drop };
}
// Where the front hand is, in the painted sprite (px, its middle).
function tkHandAt(who, pose) {
  const A = tkArms(who, pose).A, [x, y] = A[A.length - 1];
  return [(x + 7) * 2, (y + 2) * 2];
}
// o: outfit ("in", "hot", "coat"), item (in the front hand, or "noslip",
// "cheeks").
function tkFigure(who, pose, o = {}) {
  const P = TK_WHO[who], g = grid(22, P.h), outfit = o.outfit || "in", item = o.item;
  const coat = outfit === "coat", hot = outfit === "hot";
  const S = P.skin, body = coat ? P.coat : P.body, legs = P.legs;
  const { A, B, sy, bx, fx, lean, dip, drop } = tkArms(who, pose);
  const sit = pose === "sit", ride = pose === "ride" || pose === "rideReach", bend = pose === "bend" || pose === "low";
  const x0 = P.kid ? 9 : 8, x1 = 13, tor = P.torso + drop, hip = P.hip + drop;
  const L = x0, R = x1 - 1;
  const slipper = (x, w) => { for (let y = P.h - 2; y < P.h; y++) for (let i = 0; i < w; i++) px(g, x + i, y, (x + i + y) % 2 ? "r" : "c"); };
  if (sit) {
    for (let y = P.h - 2; y < P.h; y++) hl(g, x0, x1 + 4, y, legs);
    if (P.slippers) slipper(x1 + 4, 2); else { hl(g, x1 + 4, x1 + 5, P.h - 2, "k"); hl(g, x1 + 4, x1 + 5, P.h - 1, "k"); }
  } else if (ride) {
    for (let y = hip - 1; y < hip + 1; y++) hl(g, x0, x1 + 2, y, legs);
    for (let y = hip + 1; y < P.h; y++) hl(g, x1 + 1, x1 + 2, y, legs);
  } else {
    const step = pose === "w0" || pose === "ringA" || pose === "chainA" || pose === "carryA" ? 2 : pose === "w2" || pose === "ringB" || pose === "chainB" || pose === "carryB" ? -2 : pose === "push" ? 1 : 0;
    const foot = (leg, off, back) => {
      const n = P.h - 1 - hip, up = pose === "hop" && back ? 3 : 0;
      for (let i = 0; i < n - up; i++) hl(g, leg + Math.round((off * i) / n), leg + 1 + Math.round((off * i) / n), hip + i, legs);
      const f = leg + off - (up ? 2 : 0);
      if (up) { hl(g, f, f + 1, P.h - 1 - up, item === "noslip" ? "n" : "r"); hl(g, f, f + 1, P.h - up, item === "noslip" ? "i" : "c"); return; }
      if (P.slippers && !(back && item === "noslip")) slipper(f - (back ? 1 : 0), back ? 3 : 3);
      else if (P.slippers) { hl(g, f, f + 1, P.h - 2, "n"); hl(g, f - 1, f + 1, P.h - 1, "i"); } // a stockinged foot
      else hl(g, f, f + (back ? 1 : 2), P.h - 1, "k");
    };
    foot(L - (P.slippers ? 1 : 0), -step, true);
    foot(R + (P.slippers ? 1 : 0), step, false);
  }
  const tb = sit ? P.h - 2 : hip;
  for (let y = tor; y < tb; y++) {
    const k = bend ? Math.round((lean * (tb - 1 - y)) / Math.max(1, tb - 1 - tor)) : 0;
    hl(g, x0 + k, x1 + k, y + (bend ? Math.round((dip * (tb - 1 - y)) / Math.max(1, tb - tor)) : 0), P.stripes && !coat && (y - tor) % 2 ? P.stripes : body);
  }
  if ((P.dress || coat) && !sit && !ride) for (let y = hip - 1; y < P.h - (coat ? 3 : 2); y++) hl(g, x0 - (y > hip ? 1 : 0), x1 + (y > hip ? 1 : 0), y, body);
  if (coat) for (let y = tor + 1; y < hip + 1; y += 2) px(g, x1 - 1 + Math.round(lean / 2), y + Math.round(dip / 2), "k");
  // ---- head
  const hx = lean + (pose === "lookup" ? -1 : 0), hy = P.top + drop + dip - (pose === "lookup" ? 1 : 0);
  const X = (x) => x + hx, H = P.hair, left = pose === "turn";
  hl(g, X(9), X(12), hy, H); hl(g, X(8), X(13), hy + 1, H);
  for (let y = 2; y <= 4; y++) { hl(g, X(8), X(13), hy + y, S); px(g, X(left ? 13 : 8), hy + y, H); }
  hl(g, X(9), X(12), hy + 5, S);
  for (const x of left ? [8, 10] : [10, 12]) px(g, X(x), hy + 3, "k");
  px(g, X(left ? 9 : 11), hy + 5, "m");
  if (pose === "chew" || pose === "lookup") px(g, X(10), hy + 5, "m");
  if (item === "cheeks") { for (const y of [4, 5]) { px(g, X(14), hy + y, S); px(g, X(7), hy + y, S); px(g, X(13), hy + y, S); } px(g, X(13), hy + 4, "p"); px(g, X(8), hy + 4, "p"); px(g, X(11), hy + 5, "m"); px(g, X(10), hy + 5, pose === "w1" || pose === "w3" ? "m" : S); }
  if (P.style === "knot") { hl(g, X(7), X(8), hy, H); hl(g, X(6), X(8), hy + 1, H); hl(g, X(7), X(8), hy + 2, H); }
  if (P.style === "bun") { hl(g, X(8), X(9), hy - 1, H); hl(g, X(7), X(8), hy + 1, H); px(g, X(7), hy + 2, H); }
  if (P.style === "long") for (let y = 1; y <= 6; y++) hl(g, X(7), X(8), hy + y, H);
  if (P.style === "plaits") { hl(g, X(9), X(12), hy - 1, H); for (let y = 2; y <= 4; y++) px(g, X(left ? 13 : 8), hy + y, S); }
  if (P.style === "curls") { for (const x of [8, 10, 12]) px(g, X(x), hy - 1, H); hl(g, X(7), X(14), hy, H); hl(g, X(8), X(13), hy + 1, H); px(g, X(7), hy + 2, H); px(g, X(14), hy + 1, H); }
  // ---- arms, two pixels thick; rolled sleeves in the heat
  const arm = (pts) => {
    const n = pts.length - 1;
    for (let i = 0; i < n; i++) {
      const c = hot && i >= n - 1 ? S : body;
      line(g, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], c);
      if (Math.abs(pts[i + 1][1] - pts[i][1]) <= Math.abs(pts[i + 1][0] - pts[i][0])) line(g, pts[i][0], pts[i][1] + 1, pts[i + 1][0], pts[i + 1][1] + 1, c);
    }
    const [x, y] = pts[n];
    hl(g, x, x + 1, y, S); hl(g, x, x + 1, y + 1, S);
  };
  // in the chain the arms are drawn between neighbours, hand to hand
  if (!pose.startsWith("chain")) { arm(B); arm(A); }
  if (P.style === "plaits") for (const [y, a, b, c] of [[2, 7, 14], [3, 7, 14], [4, 7, 14], [5, 7, 14], [6, 8, 14], [7, 9, 13], [8, 9, 13], [9, 9, 13, "y"], [10, 9, 13]]) { px(g, X(a), hy + y, c || H); px(g, X(b), hy + y, c || H); }
  const [ax, ay] = A[A.length - 1];
  const wide = out(g).map((r) => [..."....." + r + "....."]);
  if (item) tkHeld(wide, item, ax + 6, ay + 1);
  return out(wide);
}
// A thing at the hand (x, y: the hand's top left on the widened grid).
function tkHeld(g, item, x, y) {
  const R = (x0, x1, yy, ch) => hl(g, x0, x1, yy, ch);
  if (item === "sweet") { px(g, x, y, "y"); px(g, x + 1, y, "p"); px(g, x + 2, y, "y"); px(g, x + 1, y + 1, "p"); }
  else if (item === "paper") { px(g, x + 2, y, "y"); px(g, x + 3, y - 1, "y"); px(g, x + 2, y + 1, "p"); }
  else if (item === "baubler" || item === "baubleu" || item === "baubley") {
    const c = item[6];
    px(g, x + 1, y, "w");
    R(x, x + 2, y + 1, c); R(x, x + 2, y + 2, c); R(x + 1, x + 1, y + 3, c); px(g, x, y + 1, "n");
  } else if (item === "lights") {
    R(x, x + 4, y - 1, "j"); R(x, x + 4, y + 2, "j");
    for (const [dx, dy, c] of [[0, 0, "y"], [2, -2, "r"], [4, 0, "U"], [1, 2, "r"], [3, 3, "y"], [4, 1, "j"], [0, 1, "j"]]) px(g, x + dx, y + dy, c);
  } else if (item === "star") {
    for (const [dx, dy] of [[2, -3], [2, -2], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1], [1, 0], [2, 0], [3, 0], [1, 1], [3, 1]]) px(g, x + dx, y + dy, "y");
  } else if (item === "broom") {
    // the handle from above the head to the floor, the straw head beside the feet
    const H = g.length;
    for (let yy = 2; yy < H - 4; yy++) px(g, x + 1, yy, "l");
    R(x, x + 2, H - 4, "r");
    R(x, x + 2, H - 3, "M");
    for (let i = -1; i <= 3; i++) { px(g, x + i, H - 2, i % 2 ? "h" : "M"); px(g, x + i + (i < 1 ? -1 : i > 1 ? 1 : 0), H - 1, i % 2 ? "M" : "h"); }
    hl(g, x, x + 1, y - 1, "s"); hl(g, x, x + 1, y, "s");
  }
}
const tkSheet = (who, o) => TK_POSES.map((p) => tkFigure(who, p, o));

// ---- things
// The shared tree as jul-se left it, without its star: the fir with its
// lights (frame 0) and bare (frame 1); the ornaments are pictures of their own.
const TK_FIR = treeFrames({ topper: "none" });
const TK_TREE = [TK_FIR.frames[2], TK_FIR.frames[0]];
const tkRows = TK_FIR.frames[0].slice(3); // the fir without the three empty topper rows
// Tipped: through 45 degrees, the tip to the right; and flat, the trunk left.
function tkTurn(rows, deg) {
  const h = rows.length || 0, w = (rows[0] || "").length || 0, c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180);
  const W = Math.ceil(w * Math.abs(c) + h * Math.abs(s)), Hh = Math.ceil(w * Math.abs(s) + h * Math.abs(c));
  const g = grid(W, Hh);
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
    const dx = x + 0.5 - W / 2, dy = y + 0.5 - Hh / 2, u = Math.floor(dx * c + dy * s + w / 2), v = Math.floor(-dx * s + dy * c + h / 2);
    if (u >= 0 && u < w && v >= 0 && v < h) px(g, x, y, rows[v][u]);
  }
  return out(g);
}
const TK_SLANT = tkTurn(tkRows, 45);
const TK_FLAT = (() => { const r = [...tkRows].reverse(); return [...(tkRows[0] || "")].map((_, c) => r.map((row) => row[c]).join("")); })();
// The sweets: eight bright twists, a finger wide; the baubles; the star.
const TK_SWEET = [["ypy", ".p."], ["yxy", ".x."]];
const TK_BAUBLE = ["r", "u", "y"].map((c) => [`n${c}`, c + c]);
const TK_STAR = [["..y..", "..y..", "yyyyy", ".yyy.", ".y.y."]];
// Where they hang, in px from the tree sprite's left top (the sweets: by two
// per child, the boy's two high up).
const TK_SWEETS = [
  { x: 6, y: 30, who: "girl" }, { x: 9, y: 24, who: "girl" }, { x: 27, y: 30, who: "lad" }, { x: 24, y: 24, who: "lad" },
  { x: 8, y: 36, who: "lass" }, { x: 12, y: 33, who: "lass" }, { x: 21, y: 15, who: "boy" }, { x: 13, y: 15, who: "boy" },
];
const TK_BAUBLES = [[18, 21, 0], [12, 27, 1], [22, 33, 2], [10, 39, 0], [20, 39, 1], [15, 18, 2]];
// The window: two panes with the sky in them: day, dusk, night, fog, then the
// same with the right pane standing open.
const TK_SKY = ["v", "Z", "A", "I"];
const TK_WINDOW = [0, 1].flatMap((open) => TK_SKY.map((c) => {
  const g = grid(24, 18);
  for (let y = 0; y < 16; y++) hl(g, 1, 22, y, "n");
  for (let y = 1; y < 15; y++) { hl(g, 2, 10, y, c); hl(g, 13, 21, y, open ? "A" : c); }
  if (open) { for (let y = 1; y < 15; y++) { hl(g, 13, 21, y, "."); hl(g, 21, 23, y, "n"); px(g, 22, y, c); } hl(g, 13, 22, 0, "n"); hl(g, 13, 22, 15, "n"); }
  hl(g, 0, 23, 16, "W"); hl(g, 0, 23, 17, "z");
  return out(g);
}));
// The spruce lying outside, seen through the panes; half white in snow.
const TK_LAIN = [false, true].map((snow) => {
  const rows = ["......j...........", "......jj..j.......", "...j..jjj.jj..j...", "...jj.jjjjjjj.jj..", "aaaeeeeeeeeeeeeeee", "...jj.jjjjjjj.jj..", "...j..jjj.jj..j...", "......jj..j.......", "......j..........."];
  const ground = snow ? "IIIIIIIIIIIIIIIIII" : "zzzzzzzzzzzzzzzzzz";
  return out([...rows.map((r, y) => (snow && y < 4 ? r.replace(/[je]/g, "n") : r)), ground].map((r) => [...r]));
});
// The door in its frame, 17 × 25: shut; half open and open onto each sky.
const tkDoorFrame = (open, sky) => {
  const g = grid(17, 25);
  for (let y = 0; y < 25; y++) hl(g, 0, 16, y, "c");
  for (let y = 2; y < 25; y++) hl(g, 2, 14, y, "K");
  px(g, 12, 14, "y"); px(g, 11, 14, "y");
  for (let y = 4; y <= 10; y++) { px(g, 4, y, "j"); px(g, 12, y, "j"); }
  for (let y = 16; y <= 22; y++) { px(g, 4, y, "j"); px(g, 12, y, "j"); }
  if (open) {
    const w = open === 1 ? 7 : 13, ch = sky;
    for (let y = 2; y < 25; y++) { hl(g, 2, 1 + w, y, y > 20 ? "n" : ch); if (open === 1) px(g, 2 + w, y, "j"); else px(g, 14, y, "j"); }
  }
  return out(g);
};
const TK_DOOR = [tkDoorFrame(0), ...TK_SKY.flatMap((c) => [tkDoorFrame(1, c), tkDoorFrame(2, c)])];
const TK_BOX = [
  ["l..........l", "ll........ll", ".lzzzzzzzzl.", ".llllllllll.", ".llllcclll..", ".llllllllll.", ".zzzzzzzzzz."],
  ["l..r..y...ul", "llrryyUyuull", ".lrGGrryyul.", ".llllllllll.", ".llllcclll..", ".llllllllll.", ".zzzzzzzzzz."],
];
const TK_NEEDLE = [["e..", ".jj", "..e"], ["..j", "ee.", "j.."]];
const TK_SLIP = [["rcrc...", "crcrcrc", "rcrcrcr"]];
const TK_NOTE = [["..yy", "..y.", "..y.", "yyy.", "yy.."]];
const TK_BREATH = [[".iii.", "innni", ".iii."]];
const TK_DROP = [[".u.", "uvu", "uuu"]];
const TK_FLAKE = [["n.n", ".n.", "n.n"]];
const TK_FROST = [["n......n..", "nn....n...", "nnn.n.....", "nnnn.n....", "nnnnn.....", "nnnnnnn..."]];
const TK_TWIG = [["..........a.", "..a.....aa..", "...aa..a....", ".....aaa..a.", "aaaaaaaaaaa.", ".....a......"]];

// ---- the art
const TK_WHOS = Object.keys(TK_WHO);
const TK_SHEETS = [
  ...TK_WHOS.flatMap((w) => ["in", "hot", "coat"].map((o) => [w, o, ""])),
  ...["in", "hot"].flatMap((o) => [
    ...["girl", "boy", "lad", "lass", "grandma", "mother"].flatMap((w) => [[w, o, "sweet"], [w, o, "paper"]]),
    ...["father", "mother"].flatMap((w) => ["baubler", "baubleu", "baubley", "lights"].map((i) => [w, o, i])),
    ...["lass", "girl"].flatMap((w) => [[w, o, "star"]]), ["father", o, "noslip"],
    ["grandma", o, "baubler"], ["mother", o, "baubler"], ["boy", o, "baubler"], ["lad", o, "broom"], ["girl", o, "broom"],
  ]),
  ["boy", "coat", "cheeks"], ["boy", "in", "cheeks"], ["boy", "hot", "cheeks"],
];
const tkKey = (w, outfit, item) => `${w}-${outfit}${item ? `-${item}` : ""}`;
// Snow, rain or needles on a head: single flecks on the top pixels, never a
// whole layer (white on every column reads as a cap).
function tkHair(frames, kind) {
  return snowTop(frames, { rel: true, maxRow: 5, thick: 1 }).map((f) => {
    const g = f.map((r) => [...r]);
    for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) {
      if (g[y][x] !== "n") continue;
      g[y][x] = kind === "snow" ? (x % 3 === 0 ? "n" : ".") : kind === "wet" ? (x % 3 === 0 ? "v" : ".") : ".";
      if (kind === "snow" && x % 4 === 1 && y + 2 < g.length) g[y + 2][x] = "i";
      if (kind === "needles" && x % 4 === 1 && y + 2 < g.length) { g[y + 1][x] = "e"; g[y + 2][x + 1] = "j"; }
    }
    return g.map((r) => r.join(""));
  });
}
const tkArt = (frames, o = {}) => ({ frames, pal: TK_PAL, ...o });
const ART = {
  ...Object.fromEntries(TK_SHEETS.map(([w, o, i]) => [tkKey(w, o, i), tkArt(tkSheet(w, { outfit: o, item: i }))])),
  ...Object.fromEntries(TK_WHOS.flatMap((w) => ["snow", "wet", "needles"].map((k) => [`${w}-on-${k}`, tkArt(tkHair(tkSheet(w, {}), k), { ring: false })]))),
  tree: tkArt(TK_TREE, { pal: TK_FIR.pal }), slant: tkArt([TK_SLANT], { pal: TK_FIR.pal }), flat: tkArt([TK_FLAT], { pal: TK_FIR.pal }),
  lain: tkArt(TK_LAIN, { pal: { ...TK_PAL, ...TK_FIR.pal }, ring: false }),
  sweet: tkArt(TK_SWEET, { ring: false }), bauble: tkArt(TK_BAUBLE, { ring: false }), star: tkArt(TK_STAR), window: tkArt(TK_WINDOW), door: tkArt(TK_DOOR), box: tkArt(TK_BOX),
  needle: tkArt(TK_NEEDLE, { ring: false }), slipper: tkArt(TK_SLIP), note: tkArt(TK_NOTE), breath: tkArt(TK_BREATH, { ring: false }),
  drop: tkArt(TK_DROP, { ring: false }), flake: tkArt(TK_FLAKE, { ring: false }), frost: tkArt(TK_FROST, { ring: false }), twig: tkArt(TK_TWIG, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
const TK_TABLE = {
  0: ["last-look"], 1: ["last-look"], 2: ["dance"], 3: ["plunder"], 4: ["out", "swept"], 5: ["swept"],
};
const tkCol = (ctx) => (smallHours(ctx) ? 0 : { dawn: 1, morning: 2, afternoon: 3, dusk: 4 }[ctx.phase] || (ctx.phase === "night" ? 5 : 3));
// The scenes of this time of day, the opening one first.
const sceneOf = (ctx) => TK_TABLE[tkCol(ctx)];
// The n-th sequence of this time of day; st: what the date has seen (out).
// → { scene, tree: "full" | "bare" | null, needles }
function planOf(ctx, n = 0, st = {}) {
  const col = tkCol(ctx), list = sceneOf(ctx);
  let scene = list[Math.min(n, list.length - 1)];
  if (col === 4 && st.out) scene = "swept";
  const gone = scene === "swept";
  return { col, scene, tree: gone ? null : scene === "out" ? "bare" : "full", needles: gone };
}
const tkWet = (ctx) => ctx.family === "rain" || ctx.family === "storm";
const tkHot = (ctx) => ctx.temperature != null && ctx.temperature >= 25;
const tkCold = (ctx) => ctx.band === "freezing";
const tkWindy = (ctx) => windOf(ctx) >= 2;
const tkSkyOf = (ctx) => (ctx.family === "fog" ? 3 : ctx.phase === "night" ? 2 : ctx.phase === "dusk" || ctx.phase === "dawn" ? 1 : 0);

// ---- where things stand
const TK_H = 66, TK_BACK = 14; // the ring's far side, px higher (on the floor's far edge)
const TK_UP = 12, TK_GAP = 36; // the tree's foot while they dance; neighbours along the ring, px
function tkPlaces(c) {
  const wide = c.width >= 320, L = c.left, W = c.width;
  const tree = L + (wide ? 90 : 60), door = wide ? L + W - 40 : L + W - 30;
  return { wide, L, R: L + W, y: c.top, c, tree, door, win: Math.round((tree + door) / 2) + (wide ? 4 : 0) };
}
function tkCard(run) {
  const W = run.js, all = DECOR.forPass(run.owner).filter((c) => c.width >= 200);
  const sorted = blankFirst(byTop(all, (c) => c.top < innerHeight * 0.85), { w: 200, up: TK_H });
  let room = sorted.find((c) => c.el === W.roomEl);
  if (!room) room = sorted.find((c) => c.width >= 320) || sorted[0] || null;
  if (room) W.roomEl = room.el;
  return room;
}

// ---- the tree with its ornaments, as html at (x, y): its left top
// o: stage ("lights" or "bare"), sweets, baubles (which hang), star.
function tkTreeHtml(x, y, o) {
  const S = sprites();
  let html = frameHtml(S.tree, o.lit ? 0 : 1, x, y, { attrs: `data-tk="tree" data-lit="${o.lit ? 1 : 0}"` });
  for (const i of o.baubles) { const [bx, by, c] = TK_BAUBLES[i]; html += frameHtml(S.bauble, c, x + bx - S.bauble.w / 2, y + by - S.bauble.h / 2, { attrs: `data-tk="bauble" data-n="${i}"` }); }
  for (const i of o.sweets) { const s = TK_SWEETS[i]; html += frameHtml(S.sweet, i % 2, x + s.x - S.sweet.w / 2, y + s.y - S.sweet.h / 2, { attrs: `data-tk="sweet" data-n="${i}"` }); }
  if (o.star) html += frameHtml(S.star, 0, x + 17 - S.star.w / 2, y - 2, { attrs: 'data-tk="star"' });
  return html;
}
const tkFull = () => ({ lit: true, sweets: TK_SWEETS.map((_, i) => i), baubles: TK_BAUBLES.map((_, i) => i), star: true });
const tkBare = () => ({ lit: false, sweets: [], baubles: [], star: false });
const tkTreeAt = (P, up = 0) => ({ x: Math.round(P.tree - 17), y: Math.round(P.y - 45 - up) });

// ---- the room
function tkHouseDraw(run, box) {
  const S = sprites(), d = box.data, ctx = box.ctx || run.ctx(), P = tkPlaces(box.card), x = (v) => v - box.x, H = box.h, base = H - (P.y - box.y);
  const at = (sp, f, cx, o) => frameHtml(sp, f, x(cx) - sp.w / 2, H - sp.h - base, o);
  // the floor: wooden boards along the card's top edge, under every foot
  let html = `<div data-tk="floor" style="position:absolute;left:0;bottom:${base}px;width:100%;height:16px;background:repeating-linear-gradient(90deg,transparent 0 38px,#6e5030 38px 40px),linear-gradient(#5a3f26 0 2px,#a47c4e 2px 8px,#8a5c36 8px 10px,#a47c4e 10px 14px,#6e5030 14px 16px)"></div>`;
  const f = tkSkyOf(ctx) + (tkHot(ctx) ? 4 : 0), wx = Math.round(x(P.win) - S.window.w / 2), wy = H - base - S.window.h - 18;
  html += `<div data-tk="window" data-frame="${f}" style="position:absolute;left:${wx}px;top:${wy}px;width:${S.window.w}px;height:${S.window.h}px;overflow:hidden">${frameHtml(S.window, f, 0, 0)}`
    + (d.lain ? frameHtml(S.lain, ctx.family === "snow" ? 1 : 0, 6, 8, { attrs: `data-tk="lain" data-snow="${ctx.family === "snow" ? 1 : 0}"` }) : "")
    + (tkCold(ctx) ? imgHtml(S.frost, 4, 2, { attrs: "data-frost", style: "transform:scaleY(-1)" }) + imgHtml(S.frost, 28, 2, { attrs: "data-frost", style: "transform:scale(-1,-1)" }) : "")
    + (ctx.family === "storm" ? imgHtml(S.twig, 3, 4, { attrs: "data-twig" }) : "")
    + (tkWet(ctx) ? [0, 1, 2, 3, 4, 5].map((i) => imgHtml(S.drop, 7 + i * 6 + (i > 2 ? 4 : 0), 4, { attrs: "data-drop" })).join("") : "")
    + (ctx.family === "snow" ? (d.lain ? [0, 5] : [0, 1, 2, 3, 4, 5]).map((i) => imgHtml(S.flake, 6 + i * 6 + (i > 2 ? 4 : 0), 2, { attrs: "data-flake" })).join("") : "")
    + "</div>";
  const df = d.door ? 1 + tkSkyOf(ctx) * 2 + d.door - 1 : 0;
  html += at(S.door, df, P.door, { attrs: `data-tk="door" data-door="${d.door}"` });
  if (d.door === 2 && (tkWet(ctx) || ctx.family === "snow")) {
    const sp = tkWet(ctx) ? S.drop : S.flake;
    html += `<div style="position:absolute;left:${x(P.door) - 13}px;top:${H - base - 46}px;width:26px;height:44px;overflow:hidden">${[0, 1, 2, 3, 4].map((i) => imgHtml(sp, 1 + i * 5, (i % 2) * 8, { attrs: tkWet(ctx) ? "data-drop" : "data-flake" })).join("")}</div>`;
  }
  if (d.tree) {
    const up = d.up || 0, t = tkTreeAt(P, up);
    html += `<div data-tk="treeBox">${lampsLit(ctx) && d.tree.lit ? steadyGlowHtml(58, x(P.tree), H - base - 24 - up, { opacity: 0.6 }) : ""}${tkTreeHtml(x(t.x), t.y - box.y, d.tree)}</div>`;
  }
  if (d.box != null) html += at(S.box, d.box, P.tree + (P.wide ? 46 : 40), { attrs: `data-tk="box" data-frame="${d.box}"` });
  if (d.needles) for (const [i, n] of tkNeedles(P).entries()) html += frameHtml(S.needle, i % 2, x(n) - S.needle.w / 2, H - base - S.needle.h + 1, { attrs: 'data-tk="needle"' });
  box.el.innerHTML = html;
  for (const e of box.el.querySelectorAll("[data-twig]")) { e.style.transformOrigin = "0 70%"; run.fx(e, [{ transform: "rotate(-16deg)" }, { transform: "rotate(18deg)" }], { duration: 520, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }); }
  box.el.querySelectorAll("[data-drop]").forEach((e, i) => run.fx(e, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(22px)", opacity: 0.4 }], { duration: 900 + i * 90, delay: i * 150, iterations: Infinity }));
  box.el.querySelectorAll("[data-flake]").forEach((e, i) => run.fx(e, [{ transform: "translate(0,0)" }, { transform: `translate(${i % 2 ? 4 : -4}px,24px)` }], { duration: 2600 + i * 200, delay: -i * 500, iterations: Infinity }));
}
// Where the needles lie.
const tkNeedles = (P) => Array.from({ length: 16 }, (_, i) => Math.round(P.tree - 24 + ((i * 37) % 100) / 100 * (P.door - P.tree)));
// The room's state: a change is seen as a fade that keeps what both share.
async function tkHouseOn(run, P, data) {
  const W = run.js, key = JSON.stringify(data);
  if (W.house && !W.house.dead) {
    if (W.house.data.el === P.c.el) { Object.assign(W.house.data, data); await fadeFrame(run, W.house, key, 900); }
    else { Object.assign(W.house.data, data, { el: P.c.el, f: key }); DECOR.redraw(W.house); }
    return W.house;
  }
  return (W.house = run.decorate({
    id: "house", zone: "top", h: TK_H, inset: 0, sink: 0, data: { ...data, el: P.c.el, f: key },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => tkHouseDraw(run, box),
    grow: (box) => fadeIn(box, 700),
  }));
}
// At once: what an actor's own picture stands in for, or takes over.
const tkSet = (run, o) => { const h = run.js.house; if (h && !h.dead) { Object.assign(h.data, o); DECOR.redraw(h); } };
// The door through its half-open picture.
async function tkDoor(C, run, f) {
  const h = run.js.house;
  if (!h || h.dead || h.data.door === f) return true;
  tkSet(run, { door: 1 });
  if (!(await C.wait(240))) return false;
  tkSet(run, { door: f });
  return C.wait(240);
}

// ---- the people on the stage
const tkOutfit = (ctx, out) => (out ? "coat" : tkHot(ctx) ? "hot" : "in");
const tkSp = (a, item) => sprites()[tkKey(a.who2, a.outfit, item)] || sprites()[tkKey(a.who2, "in", item)];
function tkPerson(C, who, o = {}) {
  const run = C.run, ctx = run.ctx(), outfit = tkOutfit(ctx, o.out);
  const a = C.actor(sprites()[tkKey(who, outfit, o.item)], o.name || who, { speed: o.speed || 70, cycle: 520 });
  Object.assign(a, { who2: who, outfit, item: o.item || "" });
  a.el.style.opacity = "0";
  a.el.dataset.outfit = outfit;
  a.el.style.zIndex = 3;
  if (tkCold(ctx)) tkBreath(run, a, !o.out);
  if (tkWindy(ctx) && o.out) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = "skewX(-8deg)"; }
  return a;
}
// Breath at the mouth: out of doors, or in the room only by the open door.
function tkBreath(run, a, indoors) {
  const P = TK_WHO[a.who2], mouth = [a.w / 2 + 8, (P.top + 6) * 2 + 2];
  let next = performance.now() + Math.random() * 600;
  follow(run, a.el, (at) => {
    const now = performance.now(), W = run.js;
    if (now < next || !shown(a.el)) return;
    if (W.rush || (indoors && !(W.doorOpen && W.P && Math.abs(at.x - W.P.door) < 25))) return;
    next = now + 1100 + Math.random() * 400;
    const m = onActor(at, mouth);
    rise(run, run.stage, sprites().breath, m.x + at.d * 5, m.y + 4, { up: 8, dx: at.d * 8, ms: 1100 });
  }, 150);
}
// A thing in the front hand, seen to come and go.
function tkHold(C, a, item) {
  const sp = tkSp(a, item);
  if (sp) C.swap(a, sp);
  a.item = item || "";
}
// What the weather left in their hair.
function tkDrenched(C, a) {
  const ctx = C.run.ctx(), S = sprites();
  C.wear(a, S[`${a.who2}-on-needles`], "needles");
  if (ctx.family === "snow") C.wear(a, S[`${a.who2}-on-snow`], "snow");
  if (tkWet(ctx)) C.wear(a, S[`${a.who2}-on-wet`], "wet");
}
const tkWait = async (C, ms) => $(C.wait(ms));
const tkAll = async (list) => { const r = await Promise.all(list); if (r.some((v) => v === false)) throw STOP; return true; };
// Every walk and slide ends on the floor boards, a body's half in from the ends.
const tkOnFloor = (P, x) => Math.max(P.L + 10, Math.min(P.R - 10, x));
const tkWalk = (C, P, a, x, speed) => C.walk(a, { c: P.c }, tkOnFloor(P, x), speed);
// Where the two children make room for the box, beside the tree.
const tkAside = (P) => (P.wide ? { boy: P.tree - 44, girl: P.tree - 64 } : { girl: P.L + 10, boy: P.L + 30 });
// Fades in standing on the card at x, facing d.
async function tkAppear(C, a, x, y, d = -1, ms = 450) {
  C.place(a, x, y, d);
  C.pose(a, F.stand, d);
  const ok = await C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], ms);
  if (ok) a.el.style.opacity = "1";
  return ok;
}
async function tkFade(C, a, ms = 450) {
  const ok = await C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], ms);
  if (ok) a.el.style.opacity = "0";
  return ok;
}
// In by the door and to their places, one after another, a body apart.
async function tkEnter(C, P, list, gap = 620) {
  return tkAll(list.map(async ([a, x, y], i) => (await C.wait(i * gap)) && (await tkAppear(C, a, P.door - 6, P.y)) && (await tkWalk(C, P, a, x)) && (y === P.y || (await tkSlide(C, a, x, y, 260)))));
}
const tkSlide = (C, a, x, y, ms) => { x = tkOnFloor(C.run.js.P, x); const from = C.at(a, a.x, a.y); a.x = x; a.y = y; return C.move(a.el, [from, C.at(a, x, y)], ms); };
// Out by the door, a body apart.
async function tkLeave(C, P, list, speed = 60) {
  return tkAll(list.map(async (a, i) => (await C.wait(i * 420)) && (await tkWalk(C, P, a, P.door - 6, speed)) && (await tkFade(C, a))));
}
// A still picture of its own on the stage.
async function tkThing(C, sp, name, x, y, o = {}) {
  const a = C.actor(sp, name);
  C.place(a, x, y, 1);
  a.el.style.zIndex = o.z != null ? o.z : 2;
  if (o.f) C.pose(a, o.f, 1);
  if (o.ms === 0) return a;
  a.el.style.opacity = "0";
  const ok = await C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], o.ms || 400);
  if (ok) a.el.style.opacity = "1";
  return ok ? a : null;
}
// Needles raining from a span, to the floor.
function tkShed(run, P, x0, x1, y0, n = 10, dx = 0) {
  for (let i = 0; i < n; i++) {
    const x = x0 + Math.random() * (x1 - x0), y = y0 + Math.random() * 12;
    const el = frameEl(sprites().needle, i % 2, x, y, { attrs: 'data-tk="falling"' });
    el.style.zIndex = 5;
    run.stage.appendChild(el);
    run.fx(el, [{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${dx}px,${P.y - y - 6}px)`, opacity: 1, offset: 0.85 }, { transform: `translate(${dx}px,${P.y - y - 6}px)`, opacity: 0 }], { duration: 1100 + i * 90, delay: i * 40, easing: "ease-in", fill: "both" })
      .finished.then(() => el.remove(), () => el.remove());
  }
}
const tkNotes = (run, x, y) => rise(run, run.stage, sprites().note, x, y, { up: 22, ms: 1500 });

// ---- the scenes; each takes (run, ctx, C, P)
// The grandmother comes in, looks at the tree, straightens a bauble, takes
// one sweet from the back and goes out chewing.
async function lastLook(run, ctx, C, P) {
  const W = run.js, small = !P.wide, gm = tkPerson(C, small ? "mother" : "grandma"), t = tkTreeAt(P);
  await $(tkAppear(C, gm, P.door - 6, P.y));
  await tkWait(C, 500);
  await $(tkWalk(C, P, gm, P.tree + 44, 36));
  C.pose(gm, F.lookup, -1);
  await tkWait(C, 2600);
  // a bauble, straightened
  const hand = tkHandAt(gm.who2, "reach"), b = TK_BAUBLES[2];
  await $(tkWalk(C, P, gm, t.x + b[0] + (hand[0] - gm.w / 2), 30));
  C.pose(gm, F.reach, -1);
  await tkWait(C, 400);
  const img = () => document.querySelector('#skyfolk-decor [data-tk="bauble"][data-n="2"]');
  for (const dx of [-3, 2, 0]) { const e = img(); if (e) { run.fx(e, [{ transform: "translate(0,0)" }, { transform: `translate(${dx}px,0)` }], { duration: 300, fill: "forwards" }); } await tkWait(C, 380); }
  await tkWait(C, 500);
  C.pose(gm, F.stand, -1);
  await tkWait(C, 500);
  // round to the back of the tree: she steps up and behind it
  gm.el.style.zIndex = 1;
  const over = tkOverlay(run, P, tkFull());
  const s = TK_SWEETS[3], bx = t.x + s.x - (hand[0] - gm.w / 2);
  await $(tkWalk(C, P, gm, bx, 30));
  C.pose(gm, F.reach, 1);
  await tkWait(C, 700);
  const left = tkFull();
  left.sweets = left.sweets.filter((i) => i !== 3);
  tkSet(run, { tree: left });
  over.draw(left);
  tkHold(C, gm, "sweet");
  await tkWait(C, 800);
  // out from behind the tree with it, held up where it can be seen
  await $(tkWalk(C, P, gm, t.x + (P.wide ? 44 : 38), 30));
  gm.el.style.zIndex = 3;
  over.remove();
  C.pose(gm, F.reach, 1);
  W.took = true;
  await tkWait(C, 1800);
  C.pose(gm, F.mouth, 1);
  await tkWait(C, 900);
  tkHold(C, gm, "paper");
  C.pose(gm, F.chew, 1);
  await tkWait(C, 700);
  C.pose(gm, F.pockets, 1);
  tkHold(C, gm, "");
  await tkWait(C, 800);
  const chewing = tkChew(C, gm);
  await $(tkWalk(C, P, gm, P.door - 6, 30));
  chewing.stop = true;
  await $(tkFade(C, gm, 600));
  return C.wait(900);
}
// Cheeks going while walking or standing: the head bobs.
function tkChew(C, a) {
  const o = { stop: false };
  (async () => { while (!o.stop) { bob(C.run, a, [0, 2, 0], 420); if (!(await C.wait(520))) return; } })().catch(() => {});
  return o;
}
// The tree's picture on the stage, exactly over the room's: for who stands
// behind it.
function tkOverlay(run, P, state, up = 0) {
  const t = tkTreeAt(P, up), el = document.createElement("div");
  el.dataset.tk = "overlay";
  el.style.cssText = "position:absolute;left:0;top:0;z-index:2";
  run.stage.appendChild(el);
  const o = { el, draw: (s) => { el.innerHTML = tkTreeHtml(t.x, t.y, s); }, remove: () => el.remove() };
  o.draw(state);
  return o;
}
// The ring is a flat oval seen from the side: where the one at u (turns) of n
// dancers is → { x from the tree, y from the card (up is less), front }.
// Neighbours are TK_GAP apart along it, so never further apart than two arms.
function tkRingAt(u, n) {
  const v = ((u % 1) + 1) % 1, half = (n * TK_GAP) / 2, front = v < 0.5;
  const x = front ? -half / 2 + v * 2 * half : half / 2 - (v - 0.5) * 2 * half;
  return { x, y: -TK_BACK * (1 - Math.max(-1, Math.min(1, 4 * Math.sin(2 * Math.PI * v)))) / 2, front };
}
// Who dances, in the ring's order (the grown-ups side by side), and between
// which turns it swings: a grown-up never comes round before the tree.
const TK_RING = {
  7: { who: ["mother", "grandma", "father", "girl", "boy", "lad", "lass"], from: 0.38, to: 0.83 },
  4: { who: ["mother", "father", "girl", "boy"], from: 0.47, to: 0.78 },
};
// The joined hands: between each pair one arm from each, meeting in the middle.
function tkChain(run, list) {
  const piece = (css) => { const e = document.createElement("div"); e.dataset.tk = "arm"; e.style.cssText = `position:absolute;left:0;top:0;opacity:0;transition:opacity .35s;box-shadow:0 0 0 1px #2a1c14;transform-origin:0 50%;${css}`; run.stage.appendChild(e); return e; };
  const links = list.map((a, i) => {
    const b = list[(i + 1) % list.length];
    const sleeve = (p) => { const c = TK_PAL[TK_WHO[p.who2].body], skin = TK_PAL[TK_WHO[p.who2].skin]; return p.outfit === "hot" ? `linear-gradient(90deg,${c} 50%,${skin} 50%)` : c; };
    return { a, b, one: piece(`height:4px;background:${sleeve(a)}`), two: piece(`height:4px;background:${sleeve(b)}`), hands: piece(`width:6px;height:5px;background:${TK_PAL[TK_WHO[a.who2].skin]}`) };
  });
  const shoulder = (p, to) => ({ x: p.x + Math.sign(to.x - p.x || 1) * 5, y: p.y - p.h + 2 + (TK_WHO[p.who2].torso + 3) * 2 });
  const bar = (e, p, q) => { const dx = q.x - p.x, dy = q.y - p.y; e.style.width = `${Math.hypot(dx, dy)}px`; e.style.transform = `translate(${p.x}px,${p.y - 2}px) rotate(${Math.atan2(dy, dx)}rad)`; };
  return {
    update() {
      for (const { a, b, one, two, hands } of links) {
        const p = shoulder(a, b), q = shoulder(b, a), m = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 + 3 };
        const z = a.el.style.zIndex === "3" && b.el.style.zIndex === "3" ? "3" : "1";
        bar(one, p, m); bar(two, q, m);
        hands.style.transform = `translate(${m.x - 3}px,${m.y - 2.5}px)`;
        for (const e of [one, two, hands]) e.style.zIndex = z;
      }
    },
    show(on) { for (const l of links) for (const e of [l.one, l.two, l.hands]) e.style.opacity = on ? "1" : "0"; },
    remove() { for (const l of links) for (const e of [l.one, l.two, l.hands]) e.remove(); },
  };
}
// Walking on the floor to (x, y), where the card's own walk keeps to its edge.
async function tkGlide(C, a, x, y, speed = 75) {
  const d = x > a.x ? 1 : -1;
  C.pose(a, { from: F.w0, n: 4, ms: a.cycle }, d);
  await $(tkSlide(C, a, x, y, (Math.hypot(x - a.x, y - a.y) / speed) * 1000));
  C.pose(a, F.stand, d);
  return true;
}
// The family joins hands round the tree; lets go, claps, turns; the other way.
async function dance(run, ctx, C, P) {
  const W = run.js, wide = P.wide, R = TK_RING[wide ? 7 : 4], who = R.who, n = who.length;
  const list = who.map((w) => tkPerson(C, w)), fi = who.indexOf("father"), father = list[fi];
  const over = tkOverlay(run, P, tkFull(), TK_UP), chain = tkChain(run, list);
  const depth = (a, q) => { a.el.style.zIndex = q.front ? 3 : 1; };
  const spot = (i, u) => { const q = tkRingAt(u + i / n, n); return { x: P.tree + q.x, y: P.y + q.y, front: q.front }; };
  const back = P.y - TK_BACK;
  // in by the door, along the far edge of the floor, behind the tree
  const order = list.map((a, i) => [a, spot(i, R.from)]).sort((p, q) => p[1].x - q[1].x);
  await tkAll(order.map(async ([a, q], k) => {
    await $(C.wait(k * 480));
    a.el.style.zIndex = 1;
    await $(tkAppear(C, a, P.door - 6, back));
    await tkGlide(C, a, q.x, back, 90);
    depth(a, q);
    await $(tkSlide(C, a, q.x, q.y, 300));
    C.pose(a, F.chain, q.x > P.tree ? -1 : 1);
    return true;
  }));
  let u = R.from;
  // standing apart, the tree's place left free; by the far edge, behind it
  const places = wide
    ? { mother: [30, 1], grandma: [58, 1], lad: [84, 1], girl: [20, 0], boy: [44, 0], lass: [68, 0] }
    : { mother: [30, 1], girl: [20, 0], boy: [42, 0] };
  const clear = () => tkAll(list.map(async (a) => {
    const [dx, far] = a === father ? [wide ? -30 : -22, 0] : places[a.who2];
    a.el.style.zIndex = far ? 1 : 3;
    if (a !== father && a.x < P.tree) await tkGlide(C, a, P.tree + 4, back, 90);
    if (a === father && a.x > P.tree) await tkGlide(C, a, P.tree - 4, back, 90);
    await tkGlide(C, a, P.tree + dx, far ? back : P.y, 90);
    C.pose(a, F.stand, -1);
    return true;
  }));
  chain.update();
  chain.show(true);
  W.joined = true;
  await tkWait(C, 900);
  // the ring turns to the given turn in ms
  const spin = async (to, ms) => {
    const t0 = performance.now(), from = u, way = Math.sign(to - from);
    let last = 0, note = -900;
    const facing = [];
    for (;;) {
      const t = Math.min(ms, performance.now() - t0);
      u = from + ((to - from) * t) / ms;
      list.forEach((a, i) => {
        const q = spot(i, u), d = (q.front ? way : -way);
        a.x = q.x; a.y = q.y;
        Object.assign(a.el.style, C.at(a, q.x, q.y));
        depth(a, q);
        if (facing[i] !== d) { facing[i] = d; C.pose(a, { from: F.chainA, n: 2, ms: a.cycle }, d); }
      });
      chain.update();
      if (t - note >= 900) { note = t; tkNotes(run, P.tree + (last++ % 2 ? 34 : -34), P.y - 52); }
      if (t >= ms) break;
      await tkWait(C, 40);
    }
    list.forEach((a) => C.pose(a, F.chain, a.d));
    return true;
  };
  W.beat = 1;
  await spin(R.to, 8000);
  await tkWait(C, 500);
  // let go, clap, turn on the spot
  W.beat = 2;
  chain.show(false);
  list.forEach((a) => C.pose(a, F.stand, a.d));
  // on the small card four cannot stand in the ring and leave the tree free
  if (!wide) await clear();
  await tkWait(C, 600);
  for (let i = 0; i < 3; i++) {
    list.forEach((a) => C.pose(a, F.clap, a.d));
    tkNotes(run, P.tree, P.y - 56);
    await tkWait(C, 340);
    list.forEach((a) => C.pose(a, F.reach, a.d));
    await tkWait(C, 240);
  }
  list.forEach((a) => C.pose(a, F.stand, a.d));
  const boy = list[who.indexOf("boy")];
  const whirl = (a, ms) => run.fx(a.el.sq, [{ transform: "scaleX(1)" }, { transform: "scaleX(.15)" }, { transform: "scaleX(-1)" }, { transform: "scaleX(.15)" }, { transform: "scaleX(1)" }], { duration: ms });
  list.forEach((a) => whirl(a, 1100));
  await tkWait(C, 1100);
  whirl(boy, 800);
  await tkWait(C, 800);
  C.pose(boy, F.sit, boy.d);
  W.sat = true;
  await tkWait(C, 1300);
  C.pose(boy, F.low, boy.d);
  await tkWait(C, 400);
  C.pose(boy, F.stand, boy.d);
  await tkWait(C, 500);
  // the other way, faster; the father's slipper stays behind at the left end
  W.beat = 3;
  if (!wide) await tkAll(list.map(async (a, i) => { const q = spot(i, u); await tkGlide(C, a, q.x, q.y, 90); depth(a, q); return true; }));
  list.forEach((a) => C.pose(a, F.chain, a.d));
  chain.update();
  chain.show(true);
  await tkWait(C, 400);
  const drop = 1 - fi / n;
  const fast = 3600 / (R.to - R.from); // ms a turn
  await spin(drop, (R.to - drop) * fast);
  const lost = { x: father.x - 4, y: P.y };
  const slip = await $(tkThing(C, sprites().slipper, "slipper", lost.x, lost.y + 1, { ms: 0, z: 2 }));
  tkHold(C, father, "noslip");
  W.slipped = true;
  await spin(R.from, (drop - R.from) * fast + 600);
  // out of breath, they let go and look up at the tree: nobody where it
  // stands, the others clear of the slipper, he by himself
  W.beat = 4;
  chain.show(false);
  await clear();
  for (let i = 0; i < 3; i++) { list.forEach((a) => bob(run, a, [0, 3, 0], 600)); await tkWait(C, 650); }
  list.forEach((a) => C.pose(a, F.lookup, a.d));
  await tkWait(C, 1800);
  // back for the slipper on one foot
  const d = Math.sign(lost.x - father.x) || -1;
  father.el.style.zIndex = 5;
  const goal = lost.x - d * 16, hops = Math.max(2, Math.ceil(Math.abs(goal - father.x) / 14));
  const x0 = father.x;
  C.pose(father, F.hop, d);
  W.hopping = true;
  for (let i = 1; i <= hops; i++) {
    await $(C.jump(father, x0 + ((goal - x0) * i) / hops, P.y, 8, F.hop, 420));
    C.pose(father, F.hop, d);
    await tkWait(C, 160);
  }
  await tkWait(C, 900);
  C.pose(father, F.low, d);
  await tkWait(C, 500);
  await $(tkSlide(C, slip, father.x + d * 2, P.y + 1, 400));
  tkHold(C, father, "");
  slip.el.remove();
  W.shod = true;
  await tkWait(C, 600);
  C.pose(father, F.stand, d);
  await tkWait(C, 900);
  await tkAll([...list].sort((p, q) => q.x - p.x).map(async (a, i) => {
    await $(C.wait(i * 420));
    a.el.style.zIndex = 1;
    await tkGlide(C, a, a.x, back, 60);
    await tkGlide(C, a, P.door - 6, back, 75);
    await $(tkFade(C, a));
    return true;
  }));
  over.remove();
  chain.remove();
  return C.wait(600);
}
// Where a figure stands so that its hand in this pose is at (px, _), facing d.
const tkAt = (a, pose, x, d) => x - d * (tkHandAt(a.who2, pose)[0] - a.w / 2);
const tkHandPoint = (a, pose) => { const [hx, hy] = tkHandAt(a.who2, pose); return { x: a.x + a.d * (hx - a.w / 2), y: a.y - a.h + 2 + hy }; };
// The sweets, the baubles, the lights and the star come down.
async function plunder(run, ctx, C, P) {
  const W = run.js, wide = P.wide, t = tkTreeAt(P), S = sprites();
  const state = tkFull();
  const tree = () => tkSet(run, { tree: { ...state, sweets: [...state.sweets], baubles: [...state.baubles] } });
  const girl = tkPerson(C, "girl", { name: "girl" }), boy = tkPerson(C, "boy"), father = tkPerson(C, "father"), mother = tkPerson(C, "mother");
  const lad = wide ? tkPerson(C, "lad") : null, lass = wide ? tkPerson(C, "lass") : null;
  const dirOf = (i) => (TK_SWEETS[i].x < 17 ? 1 : -1);
  // a sweet from branch to hand to mouth, its paper into a pocket
  const eat = async (a, i, pose) => {
    const s = TK_SWEETS[i], d = a.d;
    C.pose(a, F[pose], d);
    await tkWait(C, 200);
    state.sweets = state.sweets.filter((k) => k !== i);
    tree();
    tkHold(C, a, "sweet");
    W.picked = (W.picked || 0) + 1;
    await tkWait(C, 300);
    C.pose(a, F.mouth, d);
    await tkWait(C, 450);
    tkHold(C, a, "paper");
    C.pose(a, F.chew, d);
    await tkWait(C, 450);
    C.pose(a, F.pockets, d);
    await tkWait(C, 200);
    tkHold(C, a, "");
    await tkWait(C, 150);
    return true;
  };
  [girl, boy, father, mother, lad, lass].forEach((a) => { if (a) a.speed = 96; });
  const spot = (a, i, pose) => tkAt(a, pose, t.x + TK_SWEETS[i].x, dirOf(i));
  const go = async (a, x, d, speed) => { await $(tkWalk(C, P, a, x, speed)); C.pose(a, F.stand, d); return true; };
  W.beat = 1;
  const kids = [girl, boy, lad, lass].filter(Boolean);
  const rightKid = lad || girl;
  // the four children at the branches, two on each side
  await tkEnter(C, P, [[girl, spot(girl, 0, "reach"), P.y], ...(lass ? [[lass, spot(girl, 0, "reach") - 22, P.y]] : []), [boy, P.tree + 26, P.y], ...(lad ? [[lad, P.tree + 52, P.y]] : [])].sort((p, q) => p[1] - q[1]), 500);
  C.pose(girl, F.stand, 1);
  C.pose(boy, F.lookup, -1);
  if (lad) await $(go(lad, spot(lad, 2, "reach"), -1));
  C.pose(boy, F.lookup, -1);
  if (!wide) {
    // the girl does the guests' part
    for (const i of [0, 4, 5, 1, 3, 2]) { girl.d = 1; await $(go(girl, spot(girl, i, "reach"), 1)); await eat(girl, i, "reach"); }
  } else {
    await tkAll([eat(girl, 0, "reach"), eat(lad, 2, "reach")]);
    await tkAll([eat(girl, 1, "reachHi"), eat(lad, 3, "reachHi")]);
    await tkAll([go(girl, girl.x - 34, 1), go(lad, lad.x + 24, -1)]);
    await $(go(lass, spot(lass, 4, "reach"), 1));
    await eat(lass, 4, "reach");
    await eat(lass, 5, "reach");
    await $(go(lass, lass.x - 26, 1));
  }
  // the boy stretches: they hang too high
  await $(go(boy, spot(boy, 6, "up") + (wide ? 2 : 0), -1));
  for (let i = 0; i < 2; i++) { C.pose(boy, F.up, -1); await tkWait(C, 500); C.pose(boy, F.lookup, -1); await tkWait(C, 350); }
  // the girl sees it and lifts him
  W.beat = 2;
  if (lad) await $(go(lad, P.tree + 96, -1));
  C.pose(girl, F.stand, 1);
  const bx = spot(boy, 6, "reach"), side = -1; // he faces left, she is behind him
  await $(go(boy, bx, -1));
  // she comes from the right: behind his back
  await $(go(girl, Math.max(girl.x, P.tree - 60), 1));
  if (lass) lass.el.style.zIndex = 1;
  await $(tkWalk(C, P, girl, bx + 14, 60));
  C.pose(girl, F.lift, -1);
  girl.el.style.zIndex = 4;
  boy.el.style.zIndex = 3;
  await tkWait(C, 600);
  const up = 14;
  await $(tkSlide(C, boy, bx, P.y - up, 600));
  W.lifted = true;
  C.pose(boy, F.up, -1);
  await tkWait(C, 400);
  await $(Promise.all([eat(boy, 6, "reach"), true]));
  // across to the other sweet, carried
  const bx2 = spot(boy, 7, "reach");
  await $(Promise.all([tkSlide(C, boy, bx2, P.y - up, 500), tkSlide(C, girl, bx2 + 14, P.y, 500)]));
  await eat(boy, 7, "reach");
  await tkWait(C, 500);
  await $(tkSlide(C, boy, boy.x, P.y, 500));
  girl.el.style.zIndex = 3;
  W.lifted = false;
  C.pose(girl, F.stand, -1);
  C.pose(boy, F.stand, -1);
  // the children make room
  const aside = tkAside(P);
  await tkAll([go(boy, aside.boy, 1, 70), go(girl, aside.girl, 1, 70), lass ? tkLeave(C, P, [lass]) : true, lad ? tkLeave(C, P, [lad]) : true]);
  // baubles and lights into the box, hand by hand
  W.beat = 3;
  const boxX = P.tree + (wide ? 46 : 40);
  await tkEnter(C, P, [[father, P.tree + 24, P.y], [mother, boxX + 20, P.y]], 400);
  C.pose(mother, F.stand, -1);
  let filled = false;
  const fill = () => { if (!filled) { filled = true; tkSet(run, { box: 1 }); } };
  const lay = async (item, take) => {
    C.pose(father, F.reach, -1);
    await tkWait(C, 260);
    take();
    tree();
    tkHold(C, father, item);
    await tkWait(C, 320);
    C.pose(father, F.reach, 1);
    C.pose(mother, F.reach, -1);
    await tkWait(C, 220);
    tkHold(C, mother, item);
    tkHold(C, father, "");
    await tkWait(C, 300);
    C.pose(mother, F.low, -1);
    await tkWait(C, 300);
    tkHold(C, mother, "");
    fill();
    await tkWait(C, 200);
    C.pose(mother, F.stand, -1);
    return true;
  };
  await $(tkWalk(C, P, mother, tkAt(mother, "low", boxX, -1)));
  C.pose(mother, F.stand, -1);
  await $(tkWalk(C, P, father, mother.x - (tkHandAt("father", "reach")[0] + tkHandAt("mother", "reach")[0] - father.w / 2 - mother.w / 2) + 4));
  for (const i of [5, 0, 1, 3]) await lay(`bauble${"ruy"[TK_BAUBLES[i][2]]}`, () => { state.baubles = state.baubles.filter((k) => k !== i); });
  await lay("baubley", () => { state.baubles = []; });
  await lay("lights", () => { state.lit = false; });
  W.boxed = true;
  // the star, from the father's shoulders
  W.beat = 4;
  C.pose(father, F.stand, -1);
  const rider = lass || girl;
  if (lass) { lass.el.style.opacity = "0"; await tkAppear(C, lass, P.door - 6, P.y); await $(tkWalk(C, P, father, P.tree + 44, 60)); await $(tkWalk(C, P, lass, father.x + 22, 70)); }
  else { await $(tkWalk(C, P, father, P.tree + 44, 60)); await $(tkWalk(C, P, girl, father.x + 22, 80)); }
  C.pose(father, F.low, -1);
  await tkWait(C, 300);
  C.pose(rider, F.ride, -1);
  await $(C.jump(rider, father.x + 2, P.y - 24, 18, F.ride, 700));
  C.pose(rider, F.ride, -1);
  rider.el.style.zIndex = 4;
  C.pose(father, F.stand, -1);
  await tkWait(C, 500);
  const hx = tkAt(rider, "rideReach", P.tree, -1);
  await $(Promise.all([tkWalk(C, P, father, hx - 2, 30), tkSlide(C, rider, hx, P.y - 24, (Math.abs(hx - 2 - father.x) / 30) * 1000)]));
  C.pose(father, F.stand, -1);
  C.pose(rider, F.rideReach, -1);
  await tkWait(C, 900);
  state.star = false;
  tree();
  tkHold(C, rider, "star");
  W.starred = true;
  await tkWait(C, 700);
  C.pose(rider, F.ride, -1);
  await tkWait(C, 1800);
  C.pose(father, F.low, -1);
  await $(C.jump(rider, father.x + 26, P.y, 14, F.stand, 700));
  C.pose(father, F.stand, 1);
  C.pose(rider, F.stand, -1);
  // into the box, by hand
  await $(tkWalk(C, P, rider, tkAt(rider, "low", boxX, -1), 50));
  C.pose(rider, F.low, -1);
  await tkWait(C, 500);
  tkHold(C, rider, "");
  fill();
  C.pose(rider, F.stand, -1);
  await tkWait(C, 1200);
  await tkLeave(C, P, [mother, rider, father, lass ? girl : null, boy].filter(Boolean).sort((p, q) => q.x - p.x));
  return C.wait(500);
}
// The tree is tipped, carried to the door, sticks, and goes out.
async function outOfDoors(run, ctx, C, P) {
  const W = run.js, S = sprites(), wide = P.wide, storm = ctx.family === "storm";
  const father = tkPerson(C, "father"), mother = tkPerson(C, "mother"), girl = tkPerson(C, "girl"), boy = tkPerson(C, "boy");
  const lad = wide ? tkPerson(C, "lad") : null, lass = wide ? tkPerson(C, "lass") : null;
  const kids = [girl, boy, lad, lass].filter(Boolean);
  const D = P.door, T = P.tree;
  // the two by the tree, the children further back
  await tkEnter(C, P, [[father, T - 24, P.y], [mother, T + 26, P.y], ...kids.map((a, i) => [a, T + 58 + i * 22, P.y])].sort((p, q) => p[1] - q[1]), 380);
  C.pose(father, F.low, 1);
  C.pose(mother, F.reachHi, -1);
  kids.forEach((a) => C.pose(a, F.stand, -1));
  await tkWait(C, 700);
  // the tree as a thing of its own, then tipped through one slanting picture
  const up = await $(tkThing(C, S.tree, "spruceUp", T, P.y + 1, { ms: 0, f: 1, z: 2 }));
  W.moved = true;
  tkSet(run, { tree: null });
  const slant = await $(tkThing(C, S.slant, "spruceSlant", T + 2, P.y - 2, { ms: 320, z: 2 }));
  up.el.remove();
  tkShed(run, P, T - 16, T + 18, P.y - 40, 12);
  C.pose(mother, F.reach, -1);
  await tkWait(C, 900);
  const flat = await $(tkThing(C, S.flat, "spruce", T + 4, P.y - 2, { ms: 320, z: 2 }));
  slant.el.remove();
  C.pose(father, F.carryA, 1);
  C.pose(mother, F.carryA, -1);
  tkShed(run, P, T - 14, T + 26, P.y - 34, 14);
  W.tipped = true;
  await tkWait(C, 900);
  // to the door: the father has the trunk, the mother the top
  W.beat = 2;
  const reach = 32, stick = D - 32;
  await $(tkAll([tkSlide(C, father, T + 4 - reach, P.y, 500), tkSlide(C, mother, T + 4 + reach, P.y, 500)]) && true);
  await $(tkDoor(C, run, 2));
  W.doorOpen = true;
  const shake = tkWindy(ctx) ? tkBlow(run, P) : null;
  const ms = ((stick - flat.x) / 40) * 1000;
  C.pose(father, { from: F.carryA, n: 2, ms: 600 }, 1);
  C.pose(mother, { from: F.carryA, n: 2, ms: 600 }, -1);
  await tkAll([tkSlide(C, father, stick - reach, P.y, ms), tkSlide(C, mother, stick + reach, P.y, ms), tkSlide(C, flat, stick, P.y - 2, ms)]);
  C.pose(father, F.carryA, 1);
  C.pose(mother, F.carryA, -1);
  W.stuck = true;
  // all four children push
  const row = (i) => stick - reach - 22 - i * 22;
  await tkAll(kids.map((a, i) => tkWalk(C, P, a, row(i), 80)));
  kids.forEach((a) => C.pose(a, F.push, 1));
  C.pose(father, F.push, 1);
  W.pushing = true;
  const nudge = (a, dx, t) => C.move(a.el, [C.at(a, a.x, a.y), C.at(a, a.x + dx, a.y), C.at(a, a.x, a.y)], t);
  for (let i = 0; i < 5; i++) {
    await tkAll([...kids, father, flat].map((a) => nudge(a, a === flat ? 3 : 4, 520)));
    if (i % 2) tkShed(run, P, flat.x - 14, flat.x + 14, P.y - 30, 4);
    await tkWait(C, 260);
  }
  // all at once
  W.rush = true;
  W.beat = 3;
  W.stuck = false;
  const gone = (a, x, t) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, x, a.y), opacity: 1, offset: 0.7 }, { ...C.at(a, x, a.y), opacity: 0 }], t).then((ok) => { if (ok) { a.el.style.opacity = "0"; a.x = x; } return ok; });
  await tkAll([gone(mother, D + 6, 600), gone(flat, D - 4, 700), gone(father, D - 4, 900), ...kids.map((a, i) => gone(a, D - 6, 1100 + i * 160))]);
  run.js.D.st = { ...run.js.D.st, out: true };
  tkSet(run, { needles: true, lain: true });
  W.empty = true;
  await tkWait(C, 2400);
  W.rush = false;
  // back in, needles in their hair
  W.beat = 4;
  const back = [father, mother, ...kids];
  back.forEach((a) => tkDrenched(C, a));
  const places = [T - 14, T + 12, T + 40, T + 64, T + 88, T + 112].slice(0, back.length).map((x) => Math.min(x, D - 50));
  const order = [father, mother, ...kids];
  const xs = wide ? places : [T - 14, T + 14, T + 42, T + 70];
  await tkAll(order.map(async (a, i) => (await C.wait(i * 480)) && (await tkAppear(C, a, D - 6, P.y)) && (await tkWalk(C, P, a, xs[i], 70))));
  W.back = true;
  shake && (shake.stop = true);
  if (storm) {
    await tkWait(C, 300);
    await tkAll([tkWalk(C, P, order[order.length - 1], D - 18, 70), tkWalk(C, P, order[order.length - 2], D - 44, 70)]);
    C.pose(order[order.length - 1], F.push, 1);
    C.pose(order[order.length - 2], F.push, 1);
    W.shoving = true;
    await tkWait(C, 1200);
  }
  await $(tkDoor(C, run, 0));
  W.doorOpen = false;
  W.shoving = false;
  await tkWait(C, 500);
  // everybody looks at where the tree stood
  order.forEach((a) => C.pose(a, F.stand, a.x > T ? -1 : 1));
  await tkWait(C, 600);
  order.forEach((a) => C.pose(a, F.lookup, a.d));
  W.looking = true;
  await tkWait(C, 3200);
  await tkLeave(C, P, [...order].sort((p, q) => q.x - p.x));
  return C.wait(300);
}
// Needles blown back in through the open door.
function tkBlow(run, P) {
  const o = { stop: false };
  (async () => {
    while (!o.stop) {
      const el = frameEl(sprites().needle, 0, P.door - 8, P.y - 40 + Math.random() * 30, { attrs: 'data-tk="blown"' });
      el.style.zIndex = 5;
      run.stage.appendChild(el);
      run.fx(el, [{ transform: "translate(0,0) rotate(0deg)", opacity: 1 }, { transform: `translate(${-60 - Math.random() * 60}px,${10 + Math.random() * 14}px) rotate(-360deg)`, opacity: 0 }], { duration: 1100, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
      if (!(await run.sleep(150))) return;
    }
  })().catch(() => {});
  return o;
}
// The room without a tree: the guest boy sweeps, the boy stands where it
// stood and gets the last bauble on his finger.
async function swept(run, ctx, C, P) {
  const W = run.js, S = sprites(), wide = P.wide, D = P.door, T = P.tree;
  const spots = tkNeedles(P);
  const needles = spots.map((x, i) => { const a = C.actor(S.needle, "needle"); C.place(a, x, P.y + 1, 1); C.pose(a, i % 2, 1); a.el.style.zIndex = 2; return a; });
  tkSet(run, { needles: false });
  const lad = tkPerson(C, wide ? "lad" : "girl", { item: "broom" }), boy = tkPerson(C, "boy"), gm = tkPerson(C, wide ? "grandma" : "mother", { item: "baubler" });
  await tkEnter(C, P, [[boy, T, P.y], [lad, D - 40, P.y]], 700);
  C.pose(boy, F.armsOut, 1);
  W.stands = true;
  // sweeping: stroke by stroke towards the heap
  const heap = T + 62;
  let x = D - 40;
  const stroke = async () => {
    for (const p of [F.sweepA, F.sweepB, F.sweepA]) { C.pose(lad, p, -1); await tkWait(C, 240); }
    return true;
  };
  const push = (lim) => tkAll(needles.filter((a) => a.x >= lim && a.x !== heap).map((a, i) => tkSlide(C, a, Math.max(heap, Math.min(a.x, lim)) + (i % 5) * 3 - 6, P.y + 1 - (i % 3) * 2, 500)));
  C.pose(lad, F.sweepA, -1);
  W.sweeping = true;
  while (x > heap + 26) {
    x = Math.max(heap + 26, x - 22);
    await $(tkWalk(C, P, lad, x, 40));
    await stroke();
    await push(x - 18);
  }
  C.pose(lad, F.sweepB, -1);
  // the few needles left of the heap, from the other side
  await $(tkWalk(C, P, lad, heap + 30, 40));
  await stroke();
  await push(heap - 30);
  W.swept = true;
  await tkWait(C, 500);
  await tkLeave(C, P, [lad], 80);
  // the last bauble
  const at = tkHandPoint(boy, "armsOut"), gx = tkAt(gm, "reach", at.x, -1);
  gm.item = "baubler";
  await $(tkAppear(C, gm, D - 6, P.y));
  await $(tkWalk(C, P, gm, gx, 50));
  C.pose(gm, F.reach, -1);
  await tkWait(C, 700);
  tkHold(C, boy, "baubler");
  tkHold(C, gm, "");
  W.hung = true;
  await tkWait(C, 600);
  C.pose(gm, F.stand, -1);
  await $(tkWalk(C, P, gm, gx + 14, 30));
  C.pose(gm, F.lookup, -1);
  await tkWait(C, 4500);
  await tkAll([tkFade(C, boy, 700), tkFade(C, gm, 700)]);
  return C.wait(600);
}
// No card for it: the father and the mother carry the bare tree along the
// bottom of the screen, the boy behind them, chewing.
async function along(run) {
  await castPass(run, { legs: null, cards: [], side: 1 }, async (C) => {
    const S = sprites(), y = innerHeight - 1, vw = innerWidth, speed = Math.max(45, (vw + 190) / 18);
    const a = tkPerson(C, "father", { out: true }), b = tkPerson(C, "mother", { out: true }), kid = tkPerson(C, "boy", { out: true, item: "cheeks" });
    const flat = C.actor(S.flat, "spruce");
    flat.el.style.zIndex = 2;
    const put = (p, x) => { p.el.style.opacity = "1"; C.place(p, x, p === flat ? y - 3 : y, 1); };
    put(a, -102); put(flat, -70); put(b, -38); put(kid, -140);
    C.pose(a, { from: F.carryA, n: 2, ms: 600 }, 1);
    C.pose(b, { from: F.carryA, n: 2, ms: 600 }, -1);
    C.pose(kid, -1, 1);
    tkChew(C, kid);
    const ms = ((vw + 190) / speed) * 1000;
    return Promise.all([[a, -102], [flat, -70], [b, -38], [kid, -140]].map(([p, x]) => C.move(p.el, [C.at(p, x, p.y), C.at(p, x + vw + 190, p.y)], ms)));
  });
}
const TK_SCENES = { "last-look": lastLook, dance, plunder, out: outOfDoors, swept };

// ---- one sequence
async function tjugondagKnut(run, ctx) {
  const W = run.js || (run.js = {});
  const D = (W.D = diaryOf(run, "tkDate", {}));
  if (!(await run.settle(1500))) return;
  const col = tkCol(ctx), n = (D.st.n && D.st.n[col]) || 0, p = planOf(ctx, n, D.st);
  const room = tkCard(run);
  W.scene = room ? p.scene : "along";
  D.st = { ...D.st, n: { ...D.st.n, [col]: n + 1 } };
  if (!room) {
    await along(run);
    return void (await run.sleep(1500));
  }
  const P = (W.P = tkPlaces(room));
  Object.assign(W, { beat: 0, stuck: false, pushing: false, doorOpen: false, empty: false, took: false, picked: 0, slipped: false, hopping: false, shod: false, lifted: false, boxed: false, starred: false, moved: false, tipped: false, back: false, shoving: false, looking: false, stands: false, swept: false, hung: false, sat: false, joined: false, sweeping: false, rush: false });
  const house = await tkHouseOn(run, P, {
    tree: p.tree === "full" ? tkFull() : p.tree === "bare" ? tkBare() : null,
    door: 0, up: p.scene === "dance" ? TK_UP : 0, needles: p.needles, lain: p.scene === "swept", box: p.scene === "plunder" ? 0 : null,
  });
  if (!house || house.dead) return;
  // the heat: the tree drops needles where it stands
  let shed = null;
  if (p.tree && tkHot(ctx)) {
    shed = { stop: false };
    (async () => { while (!shed.stop && !W.moved) { tkShed(run, P, P.tree - 14, P.tree + 14, P.y - 34, 2); if (!(await run.sleep(700))) return; } })().catch(() => {});
  }
  const legs = [{ c: P.c, x0: P.L + 10, x1: P.R - 10, y: P.y }];
  await castPass(run, { legs, side: 1, stand: F.stand }, (C) => TK_SCENES[p.scene](run, ctx, C, P));
  if (shed) shed.stop = true;
  for (const e of run.stage.querySelectorAll('[data-tk="overlay"], [data-tk="arm"]')) e.remove();
  await run.sleep(1200);
}

defineSeason({
  id: "tjugondag-knut-se",
  name: "Tjugondag Knut",
  since: "0.3.7",
  aka: ["Tjugondedag jul", "Knutdagen"],
  cultures: ["sweden"],
  date: DATE.fixed(1, 13),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: tjugondagKnut,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the room", id: "house", min: 1 },
  },
  internals: { ART, TK_PAL, TK_WHO, TK_POSES, TK_SHEETS, TK_TABLE, TK_DOOR, TK_TREE, TK_FLAT, TK_SWEETS, TK_BAUBLES, TK_RING, TK_GAP, tkRingAt, tkPlaces, tkOnFloor, tkAside, F, sceneOf, planOf, tkFigure, tkHandAt, sprites },
});
