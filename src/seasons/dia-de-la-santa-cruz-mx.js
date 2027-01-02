// dia-de-la-santa-cruz-mx: Día de la Santa Cruz, 3 May (on a half-built brick house the crew make a plain wooden cross, dress it with flowers and paper strips, the young mason sets it on the highest corner, the boss brings the meal; at dusk they go home and the cross stays)
//
// The builders' day in Mexico. The cross is plain wood with nothing on it but
// flowers and strips of coloured paper; it always stands or is carried upright.
// The blessing is not shown and no priest is drawn. The drink is soft drink.
// With a card of 280 px the whole site plays on it, from 180 px the corner with
// three builders (and the boss at the meal), and with none a stack of bricks
// stands on the bottom edge of the screen with the cross on top.

// ---- art: the builders. One 18 x 24 grid, facing right; the feet are row 23.
// S skin, h hair, g moustache, m mouth, H hat, G hatband, C shirt, D sleeve,
// P trousers, U dust, k shoes and eyes; things in hands: W wood, M metal,
// R brick, T tortilla, F filling, n paper, O / Q soft drinks, c tin, p y v flowers.
const SC_BASE = {
  ...PAL, S: "#b5794e", h: "#241a17", g: "#3c2b22", m: "#7d4a38", H: "#e3c478", G: "#8a5a2b", C: "#5f86a8", D: "#4a6c8c",
  P: "#5a4c41", U: "#c3ad8c", k: "#241c18", W: "#c99a5b", M: "#aeb6bf", R: "#b5533c", T: "#f0d79a", F: "#8e4a2a",
  n: "#f7f4ea", z: "#59636e", O: "#f08c1e", Q: "#d3302b", c: "#8d9aa8", p: "#e6468c", y: "#ffd23a", v: "#8a55c9", x: "#f4f8fb", e: "#4d8f3f", Y: "#eab308",
};
const SC_CAST = {
  foreman: { hat: "straw", mou: true, pencil: true, pal: { C: "#8f8a6a", D: "#6f6b4e", J: "#4f6356", j: "#3c4d42", h: "#6b625c", g: "#5a514b" } },
  young: { hat: "cap", pal: { C: "#c65f46", D: "#a34732", H: "#3f6f52", J: "#3d6478", j: "#2f5062", P: "#3f5068" } },
  two: { hat: "straw", trowel: true, pal: { C: "#5f86a8", D: "#48698a", H: "#d6b165", J: "#5c6a3a", j: "#48542c" } },
  three: { hat: "cap", mou: true, pal: { C: "#b99a4e", D: "#96792f", H: "#8a4a32", J: "#54506e", j: "#403d58", P: "#4c4c4c" } },
  boss: { hat: "boss", mou: true, clean: true, pal: { C: "#eef0ee", D: "#c9ced0", H: "#8b6b4a", G: "#4a3626", J: "#33585a", j: "#254547", P: "#7c7466" } },
};
// Each pose: arms as [hand x, hand y, thing] for the back and the front arm.
const DOWN = [[6, 18], [12, 18]];
const WALK = [["w0", [[5, 17], [13, 17]]], ["w1", DOWN], ["w2", [[8, 18], [10, 17]]], ["w1", DOWN]];
const SC_POSES = {
  stand: {}, up: { head: "sky" }, nod: { head: "nod" },
  off: { head: "sky", hatless: true, arms: [[6, 18], [13, 15, "hat"]] },
  off2: { head: "sky", hatless: true, arms: [[16, 13], [11, 16, "hat"]] }, // the other hand stays on the ladder
  touch: { arms: [[6, 18], [15, 5]] },
  tip: { head: "up", hatless: true, arms: [[6, 18], [15, 3, "hat"]], elbow: [16, 10] },
  reach: { arms: [[6, 18], [16, 14]] }, reachT: { arms: [[6, 18], [16, 14, "taco"]] }, reachB: { arms: [[6, 18], [16, 14, "bottleO"]] }, reachR: { arms: [[6, 18], [16, 14, "bottleQ"]] },
  reachHat: { arms: [[6, 18], [16, 12]] }, reachUp: { head: "sky", arms: [[15, 11], [16, 9]] }, reachLow: { arms: [[6, 18], [16, 19]] }, liftLow: { arms: [[15, 18], [16, 18]] }, lift: { arms: [[15, 12], [16, 12]] },
  hammerUp: { arms: [[6, 18], [15, 5, "hammerUp"]], elbow: [14, 12] }, hammerDown: { arms: [[6, 18], [15, 10, "hammer"]] },
  lath: { arms: [[6, 18], [15, 14, "lath"]] }, flowers: { arms: [[6, 18], [15, 14, "bunch"]] }, tie: { arms: [[15, 10], [16, 8]] }, tie2: { arms: [[15, 11], [17, 7]] }, tieTop: { head: "sky", arms: [[15, 8], [16, 5]] }, tieLow: { arms: [[15, 13], [16, 11]] },
  trowel: { arms: [[6, 18], [15, 13, "trowel"]] }, brick: { arms: [[6, 18], [15, 12, "brick"]] }, tap: { arms: [[6, 18], [15, 10, "trowel"]] }, tapUp: { arms: [[6, 18], [15, 8, "trowel"]] }, // on the top of the low wall
  tapLow: { arms: [[6, 18], [15, 15, "trowel"]] }, tapLowUp: { arms: [[6, 18], [15, 13, "trowel"]] }, // on the stack at the screen's edge
  sight: { head: "up", arms: [[6, 18], [17, 9, "pencil"]] },
  hold: { arms: [[6, 18], [17, 13]] }, hold2: { arms: [[15, 11], [16, 14]], legs: "rung" },
  holdUp: { head: "sky", arms: [[6, 18], [17, 13]] }, hold2Up: { head: "sky", arms: [[15, 12], [16, 14]], legs: "rung" }, // the ladder held, the eyes on the climber
  clap: { arms: [[6, 18], [17, 13]] }, touchBack: { arms: [[6, 18], [15, 9]] },
  climb0: { legs: "c0", near: true, arms: [[5, 15], [14, 11]] }, climb1: { legs: "c1", near: true, arms: [[5, 17], [14, 14]] },
  // up with the cross in one hand, the near hand on the rail
  climbC0: { legs: "c0", near: true, arms: [[5, 15], [15, 13]] }, climbC1: { legs: "c1", near: true, arms: [[5, 17], [15, 13]] }, climbUp: { legs: "c0", near: true, head: "sky", arms: [[5, 15], [15, 13]] },
  shoulder: { arms: [[6, 18], [15, 13]] },
  basket: { arms: [[15, 14], [16, 15]] },
  tool: { arms: [[6, 18], [10, 13, "tool"]] },
  cup: { arms: [[13, 14], [14, 14, "cup"]] },
  sit: { legs: "sit", arms: [[9, 19], [13, 19]] },
  sitReach: { legs: "sit", arms: [[9, 19], [16, 15]] }, sitT: { legs: "sit", arms: [[9, 19], [15, 16, "taco"]] }, sitReachT: { legs: "sit", arms: [[9, 19], [16, 15, "taco"]] },
  sitBite: { legs: "sit", head: "nod", arms: [[9, 19], [15, 14, "taco"]] }, sitB: { legs: "sit", arms: [[9, 19], [15, 16, "bottleO"]] }, sitReachB: { legs: "sit", arms: [[9, 19], [16, 15, "bottleO"]] },
  sitBq: { legs: "sit", arms: [[9, 19], [15, 16, "bottleQ"]] }, sitReachR: { legs: "sit", arms: [[9, 19], [16, 15, "bottleQ"]] },
  sitDrink: { legs: "sit", head: "up", arms: [[9, 19], [16, 12, "tipO"]] }, sitDrinkQ: { legs: "sit", head: "up", arms: [[9, 19], [16, 12, "tipQ"]] },
  sitCup: { legs: "sit", arms: [[14, 16], [15, 16, "cup"]] },
  sitGive: { legs: "sit", arms: [[9, 19], [17, 20, "taco"]] }, sitGave: { legs: "sit", arms: [[9, 19], [17, 20]] },
  sitLean: { legs: "sit", head: "sky", lean: -1, arms: [[3, 19], [12, 19]] },
};
// The walk cycles, four frames each: w (empty handed), and one per load.
for (const [name, arms] of Object.entries({ w: null, cross: [null, [15, 13]], trowel: [null, [15, 13, "trowel"]], brick: [null, [15, 12, "brick"]], basket: SC_POSES.basket.arms, tool: SC_POSES.tool.arms, flowers: SC_POSES.flowers.arms, push: [[14, 16], [16, 16]] })) {
  WALK.forEach(([legs, swing], i) => { SC_POSES[`${name}${i}`] = { legs, arms: arms ? [arms[0] || swing[0], arms[1] || swing[1]] : swing }; });
}
const SC_NAMES = Object.keys(SC_POSES), F = Object.fromEntries(SC_NAMES.map((n, i) => [n, i]));

function scThing(g, what, x, y) {
  const [P, H, V] = pen(g);
  if (what === "hat") { H(x - 2, x + 2, y, "H"); H(x - 1, x + 1, y - 1, "H"); H(x - 1, x + 1, y - 2, "H"); H(x - 1, x + 1, y - 1, "G"); }
  else if (what === "hammer") { line(g, x, y, x + 2, y - 2, "W"); H(x + 1, x + 3, y - 3, "M"); H(x + 1, x + 3, y - 2, "M"); }
  else if (what === "hammerUp") { V(x, y - 3, y, "W"); H(x - 1, x + 1, y - 4, "M"); H(x - 1, x + 1, y - 3, "M"); }
  else if (what === "lath") { H(x - 4, x + 2, y, "W"); H(x - 4, x + 2, y - 1, "W"); }
  else if (what === "bunch") { P(x, y - 1, "e"); P(x, y - 2, "p"); P(x - 1, y - 2, "y"); P(x + 1, y - 2, "v"); P(x, y - 3, "n"); P(x + 1, y - 3, "Q"); }
  else if (what === "trowel") { P(x + 1, y, "W"); H(x + 1, x + 2, y + 1, "M"); H(x, x + 2, y + 2, "M"); }
  else if (what === "brick") { H(x - 1, x + 2, y - 1, "R"); H(x - 1, x + 2, y - 2, "R"); }
  else if (what === "pencil") { V(x, y - 3, y, "Y"); P(x, y - 4, "k"); }
  else if (what === "tool") { line(g, x - 7, y - 8, x + 1, y, "W"); for (let r = y - 12; r <= y - 9; r++) H(x - 10 + (r === y - 12 ? 1 : 0), x - 7 - (r === y - 12 ? 1 : 0), r, "z"); H(x - 9, x - 8, y - 8, "z"); }
  else if (what === "cup") { H(x - 1, x + 1, y - 2, "c"); H(x - 1, x + 1, y - 1, "c"); H(x - 1, x + 1, y, "M"); }
  else if (what === "taco") { H(x - 1, x + 2, y + 1, "n"); H(x - 1, x + 1, y - 1, "T"); H(x - 1, x + 2, y, "T"); P(x, y - 2, "F"); P(x + 1, y - 2, "e"); }
  else if (what === "bottleO" || what === "bottleQ") { const c = what === "bottleO" ? "O" : "Q"; V(x, y - 4, y - 3, c); for (let r = y - 2; r <= y + 1; r++) H(x - (r > y - 2 ? 0 : 0), x + 1, r, c); P(x, y - 5, "M"); }
  else if (what === "tipO" || what === "tipQ") { const c = what === "tipO" ? "O" : "Q"; line(g, x - 3, y - 2, x, y, c); line(g, x - 2, y - 2, x + 1, y, c); P(x - 4, y - 3, "M"); }
}
// A head that looks up: tipped well back, the eyes and the nose high and to
// the front, a long jaw and the throat below them, the hat hanging behind.
function scSkyHead(g, look, wear, bare, lx, dy) {
  const [P] = pen(g), R = (y, a, b, c) => { for (let x = a; x <= b; x++) P(x + lx, y + dy, c); };
  R(3, 9, 12, "S"); R(4, 8, 13, "S"); R(5, 7, 13, "S"); R(6, 7, 12, "S"); R(7, 7, 12, "S"); R(8, 7, 11, "S"); R(9, 7, 10, "S"); R(10, 7, 9, "S");
  R(3, 7, 8, "h"); R(4, 6, 7, "h"); R(5, 5, 6, "h"); R(6, 5, 6, "h"); R(7, 5, 6, "h"); R(8, 6, 6, "h");
  R(4, 10, 10, "k"); R(4, 12, 12, "k"); R(7, 11, 11, "m");
  if (look.mou) R(6, 10, 12, "g");
  if (look.pencil && wear !== "hood" && bare) R(6, 6, 8, "Y");
  if (wear === "hood") {
    if (bare) { R(9, 4, 6, "J"); R(10, 4, 6, "J"); R(11, 5, 7, "J"); } // pushed back, a roll behind the neck
    else { R(2, 7, 11, "J"); R(3, 6, 8, "J"); R(4, 5, 7, "J"); for (let y = 5; y <= 8; y++) R(y, 4, 6, "J"); R(9, 5, 6, "J"); R(10, 6, 7, "J"); }
  } else if (!bare && look.hat === "cap") {
    R(1, 12, 14, "H"); R(2, 8, 13, "H"); R(1, 8, 11, "H"); R(3, 5, 9, "H"); R(2, 6, 7, "H"); R(4, 4, 7, "H"); R(5, 4, 6, "H");
  } else if (!bare) {
    R(1, 12, 14, "H"); R(2, 11, 13, "H"); R(3, 9, 10, "H"); R(4, 7, 8, "H"); R(5, 5, 6, "H"); R(6, 3, 4, "H");
    R(2, 9, 10, "G"); R(3, 7, 8, "G"); R(4, 5, 6, "G"); R(5, 4, 4, "G");
    R(0, 7, 8, "H"); R(1, 5, 9, "H"); R(2, 4, 8, "H"); R(3, 4, 6, "H"); R(4, 4, 4, "H");
  }
}
// One builder in one pose; look: { hat, mou, pencil, trowel, clean }, wear: "work" | "jacket" | "hood" | "snow".
function scBuilder(look, pose, wear) {
  const g = grid(18, 24), [P, H, V] = pen(g);
  const legs = pose.legs || "w1", sit = legs === "sit", dy = sit ? 3 : 0, lx = pose.lean || 0;
  const coat = wear !== "work", C = coat ? "J" : "C", D = coat ? "j" : "D";
  const arms = pose.arms || DOWN, head = pose.head || "level";
  const arm = (sx, [hx, hy, what], front) => {
    const s = [sx + lx, 12 + dy], h = [hx, sit && hy < 19 ? hy : hy], el = pose.elbow && front ? pose.elbow : null;
    const path = el ? [s, el, h] : [s, h];
    for (let i = 1; i < path.length; i++) { line(g, path[i - 1][0], path[i - 1][1], path[i][0], path[i][1], D); line(g, path[i - 1][0], path[i - 1][1] + 1, path[i][0], path[i][1] + 1, D); }
    H(h[0] - 1, h[0], h[1], "S"); H(h[0] - 1, h[0], h[1] + 1, "S");
    if (what && !(what === "hat" && (wear === "hood" || look.nohat))) scThing(g, what, h[0], h[1]);
  };
  // legs
  const leg = (hip, foot, lift = 0) => { line(g, hip, 18, foot, 22 - lift, "P"); line(g, hip + 1, 18, foot + 1, 22 - lift, "P"); H(foot, foot + 2, 23 - lift, "k"); };
  if (sit) { H(6, 13, 19, "P"); H(7, 14, 20, "P"); V(13, 20, 22, "P"); V(14, 20, 22, "P"); H(13, 15, 23, "k"); }
  else if (legs === "w0") { leg(8, 5); leg(9, 12); }
  else if (legs === "w2") { leg(9, 10); leg(8, 7, 1); }
  else if (legs === "rung") { leg(8, 7); leg(10, 13, 4); }
  else if (legs === "c0") { leg(8, 8, 0); leg(10, 12, 3); }
  else if (legs === "c1") { leg(8, 8, 3); leg(10, 11, 0); }
  else { leg(7, 7); leg(10, 10); }
  if (!pose.near) arm(7, arms[0], false);
  // torso
  for (let y = 11; y <= 17; y++) H((y === 11 ? 7 : 6) + lx, (y === 11 ? 11 : 12) + lx, y + dy, C);
  H(6 + lx, 12 + lx, 17 + dy, coat ? "j" : "k");
  if (!look.clean) { P(8 + lx, 15 + dy, "U"); P(11 + lx, 13 + dy, "U"); if (!sit) { P(8, 20, "U"); } }
  if (coat) V(11 + lx, 12 + dy, 16 + dy, "j");
  if (look.trowel && !arms.some((a) => a[2] === "trowel")) { V(9 + lx, 15 + dy, 16 + dy, "W"); P(9 + lx, 17 + dy, "M"); }
  if (wear === "snow") { H(6 + lx, 7 + lx, 11 + dy, "x"); H(11 + lx, 12 + lx, 11 + dy, "x"); P(6 + lx, 12 + dy, "x"); }
  if (pose.near) arm(7, arms[0], true);
  if (head === "sky") { scSkyHead(g, look, wear, pose.hatless || look.nohat, lx, dy); arm(10, arms[1], true); return out(g); }
  // head: the face is rows top..top+5, x 7..12, its front edge flat
  const up = head === "up", nod = head === "nod";
  const ox = lx + (up ? -1 : nod ? 1 : 0), top = 5 + dy + (up ? -1 : nod ? 2 : 0); // a tipped head sits lower at the back
  for (let r = 0; r <= 5; r++) H((r === 5 ? 8 : 7) + ox, (r === 5 ? 11 : 12) + ox, top + r, "S");
  V(6 + ox, top, top + 3, "h"); V(7 + ox, top, top + 1, "h");
  const ey = top + 1; // a row of skin above the moustache, so that eyes and hair never make one band
  P(9 + ox, ey, "k"); P(11 + ox, ey, "k");
  P(10 + ox, top + 4, "m");
  if (look.mou) H(9 + ox, 11 + ox, top + 3, "g");
  if (up) H(8 + ox, 10 + ox, top + 6, "S"); // the chin lifted off the collar
  if (wear === "hood" && !pose.hatless) {
    H(7 + ox, 11 + ox, top - 2, "J"); H(6 + ox, 12 + ox, top - 1, "J");
    V(5 + ox, top, top + 4, "J"); V(6 + ox, top, top + 5, "J"); V(13 + ox, top, top + 2, "J"); H(7 + ox, 8 + ox, top + 5, "J");
  } else if (pose.hatless || look.nohat) {
    H(7 + ox, 11 + ox, top - 2, "h"); H(6 + ox, 12 + ox, top - 1, "h");
    if (wear === "hood") { V(4 + ox, 10 + dy, 13 + dy, "J"); V(5 + ox, 9 + dy, 14 + dy, "J"); } // the hood pushed back
  } else {
    const bx = ox + (nod ? 1 : 0), by = top - 1;
    if (look.hat === "cap") { H(7 + bx, 11 + bx, by - 2, "H"); H(6 + bx, 12 + bx, by - 1, "H"); H(6 + bx, 14 + bx, by, "H"); }
    else if (look.hat === "boss") { H(8 + bx, 11 + bx, by - 2, "H"); H(7 + bx, 12 + bx, by - 1, "G"); H(5 + bx, 14 + bx, by, "H"); }
    else { H(8 + bx, 11 + bx, by - 2, "H"); H(7 + bx, 12 + bx, by - 1, "H"); H(8 + bx, 11 + bx, by - 1, "G"); H(4 + bx, 15 + bx, by, "H"); }
    if (up) H(5 + bx, 7 + bx, by + 1, "H"); // the brim dips behind: the head is tipped back
  }
  if (look.pencil && !(wear === "hood" && !pose.hatless)) H(5 + ox, 7 + ox, top + 2, "Y");
  arm(10, arms[1], true);
  return out(g);
}

// ---- art: the site
// The cross, 18 x 19: two pale laths. dress: 0 bare, 1 flowers at the crossing,
// 2 and the left end, 3 the right end, 4 the top, 5 and the four paper strips.
// flow: 0 the strips hang, 1 they lift, 2 they stream.
function scCross(dress, flow) {
  const g = grid(26, 20), [P, H, V] = pen(g);
  V(8, 1, 18, "W"); V(9, 1, 18, "W"); H(1, 16, 6, "W"); H(1, 16, 7, "W");
  const bunch = (x, y, a, b) => { H(x - 1, x + 1, y, a); V(x, y - 1, y + 1, a); P(x, y, "y"); P(x - 1, y - 1, b); P(x + 1, y + 1, b); P(x + 1, y - 1, "e"); };
  const s = flow === 2 ? 1 : 0;
  if (dress >= 1) bunch(8 + s, 6, "Q", "n");
  if (dress >= 2) bunch(1 + s, 6, "y", "v");
  if (dress >= 3) bunch(16 + s, 6, "p", "n");
  if (dress >= 4) bunch(8 + s, 1, "n", "Q");
  // its own outline, drawn before the strips: they stay thin strips of paper, with light between them
  const solid = (x, y) => g[y] && g[y][x] && g[y][x] !== "." && g[y][x] !== "o";
  for (let y = 0; y < 20; y++) for (let x = 0; x < 26; x++) if (g[y][x] === "." && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1))) g[y][x] = "o";
  if (dress >= 5) {
    [[3, "p"], [5, "e"], [12, "v"], [14, "O"]].forEach(([x, c], i) => {
      const len = 6 + (i % 2);
      for (let k = 0; k < len; k++) {
        const dx = flow === 2 ? k : flow === 1 ? Math.floor(k / 2.4) : 0;
        const dy = flow === 2 ? Math.floor(k / 2) + (i % 2 && k > 3 ? 1 : 0) : k;
        P(x + dx, 8 + dy, c);
      }
    });
  }
  return out(g);
}
const CROSSES = []; for (let d = 0; d <= 5; d++) for (let f = 0; f < 3; f++) CROSSES.push(scCross(d, f));
const CROSS_WET = { ...SC_BASE, p: "#8c2f58", e: "#2f5b29", v: "#513478", O: "#9a5a17", y: "#c9a31f", Q: "#90221f", n: "#cfd4d6", W: "#a87d46" };
// the dog, 15 x 11: asleep (2 frames), awake lying, standing, walking, sitting, with a taco end
const DOG_PAL = { ...PAL, d: "#f3e7d0", D: "#8a5a33", c: "#fffaf0", k: "#1d1714", T: "#f0d79a", s: "#c9b492", l: "#6b4a33" };
const DOG_UP = ["..........DD...", "..........DDd..", ".........DDdkd.", ".........DDcck.", "..........ddc.."];
// asleep: the head turned to the viewer and laid on both paws, hanging ears, closed eyes, a dark nose, the tail behind
const DOG_SLEEP = (up) => [
  "...............", "...............", "...............", "...............", ".........ddddd.", up ? "...ddd..DdddddD" : "........DdddddD",
  up ? "..dddddsDlldllD" : "...dddd.DlldllD", up ? ".dddddddDddkddD" : "..dddddsDddkddD", "D.ddddddsdcccd.", "DDdddddsdcckccd", ".DDsddsccc..ccc",
];
const DOG = [
  DOG_SLEEP(0), DOG_SLEEP(1),
  ["...............", "...............", "..........DD...", ".........DDdkd.", ".........DDcck.", "..........ddc..", "...ddDDd.dd....", ".DdddDDDddddd..", "DDddddddddddd..", "DddddddddddddD.", ".Dssdddscccccc."],
  ["...............", "...............", ...DOG_UP.slice(1), "D..ddDDDddddc..", ".DddddDDdddd...", "..dddddddddd...", "..d.s....d.s...", "..c.c....c.c..."],
  ["...............", "...............", ...DOG_UP.slice(1), "D..ddDDDddddc..", ".DddddDDdddd...", "..dddddddddd...", "...d.s..d.s....", "..c...c.c...c.."],
  [...DOG_UP, ".........dcc...", "......ddDdcc...", "....ddDDDdc....", "..ddddDDdcc....", ".ddddddds.cc...", "DDDddsccccccc.."],
  ["..........DD...", "..........DDd..", ".........DDdkd.", ".........DDccTT", "..........ddcTT", ".........dcc...", "......ddDdcc...", "....ddDDDdc....", "..ddddDDdcc....", ".ddddddds.cc...", "DDDddsccccccc.."],
];
const SITE_PAL = { ...SC_BASE, s: "#dcc080", t: "#c2a261", B: "#c7b99c", b: "#a8997b", V: "#7890a6", z: "#5f7488", K: "#7a4f2a", q: "#a8743f", i: "#a98a63", j: "#8a6c49", l: "#c4a67c" };
const SAND = ["........ss........", "......ssssss......", "....sssstsssss....", "..sssssssssstsss..", ".sstssssssssssssss", "sssssssstssssssss."];
const BRICKS = ["RRRR.RRRR", "RRRR.RRRR", "RR.RRRR.R", "RR.RRRR.R"];
const STACK = ["RRRtRRRtRRRtR", "RRRtRRRtRRRtR", "RtRRRtRRRtRRR", "RtRRRtRRRtRRR"];
const PILE = [...STACK, ...STACK.slice(0, 2)]; // the one at the edge of the screen, two rows higher
const BAG = ["..BBBBBBB..", "BBBBBBBBBBB", "BBbbbbbbbBB", "BBBBBBBBBBB"];
const PAIL = [".VVVVV.", ".zzzzz.", "VVVVVVV", "VVVVVVV"];
const CRATE = [".M..M..M.", ".O..Q..O.", "OOOQQQOOO", "KKKKKKKKK", "KqqqqqqqK", "KKKKKKKKK", "KqqqqqqqK", "KKKKKKKKK"];
const BARROW = [
  "kk..............", ".kkMMMMMMMMMMMM.", "..kMMMMMMMMMMMz.", "...VVVVVVVVVVz..", "....VVVVVVVVz...", ".....zzzzzzz....", "...k.........k..", "...k........kkk.", "...k.......kkMkk", "...k.......kMMMk", "...k.......kkMkk", "..kk........kkk.",
];
const BOTTLE = [["M.", "O.", "OO", "OO", "OO", "OO"], ["M.", "Q.", "QQ", "QQ", "QQ", "QQ"]];
const TROWEL = ["..MMM", "WWMMM", "..MM."];
const BRICK1 = ["RRRRR", "RRRRR"];
const TACO = ["..Fe..", ".TTTT.", "TTTTTT", "nnnnnn"];
const FLYBIRD = [["..u......", "..uu.....", "...uuuu..", "aaauuuuky", "...uuu...", "........."], [".........", ".........", "...uuuu..", "aaauuuuky", "..uuuu...", "..u......"], [".....uu..", "....uuuk.", "...uuuuuy", "..uuuuu..", "aaau.u...", "....k.k.."]];
const BASKET = [
  ["..................", "..................", ".....nnnnnnn......", "...nnnQnnnQnnn....", "..nnnnnnnnnnnnn...", ".KKKKKKKKKKKKKKKK.", ".KqKqKqKqKqKqKqKK.", "..KKqKqKqKqKqKKK..", "..KqKqKqKqKqKqK...", "...KKKKKKKKKKK...."],
  ["....nnnnnnn.......", "...nnQnnnQnn......", "...n.......nn.....", "....TTeTTFTT......", "..TTTTTTTTTTTnn...", ".KKKKKKKKKKKKKKKK.", ".KqKqKqKqKqKqKqKK.", "..KKqKqKqKqKqKKK..", "..KqKqKqKqKqKqK...", "...KKKKKKKKKKK...."],
  ["..................", "..................", "..................", "....TTeTTFTT......", "..TTTTTTTTTTTT....", ".KKKKKKKKKKKKKKKK.", ".KqKqKqKqKqKqKnnK.", "..KKqKqKqKqKqKnQ..", "..KqKqKqKqKqKqnn..", "...KKKKKKKKKKK...."],
];
const LAMP = [".kk.", "kyyk", "kyyk", "kkkk"];
// a plastic sheet on two poles, and a fog bank (both drawn see-through)
function scSheet(w) {
  const g = grid(w, 31), [P, H, V] = pen(g);
  // one whole piece of plastic, higher at the wall end than at the other, with long glints
  for (let x = 0; x < w; x++) {
    const t = x / (w - 1), top = Math.round(4 * (1 - t) + 4 * Math.sin(t * Math.PI));
    V(x, top, top + 5, "P");
    P(x, top, "Q"); P(x, top + 5, "E");
    if ((x % 17) >= 3 && (x % 17) <= 8) P(x, top + 3 - Math.floor(((x % 17) - 3) / 2), "Q");
  }
  for (const x of [0, 1]) { V(x, 2, 30, "K"); V(w - 1 - x, 0, 30, "K"); }
  return out(g);
}
function scFog(w, h) {
  const g = grid(w, h), [P] = pen(g);
  // round puffs that run into each other, thinner at the rim, and high enough for the whole cross
  const puffs = [[10, 17, 9], [18, 11, 10], [26, 10, 10], [34, 11, 10], [43, 14, 9], [28, 22, 9], [17, 24, 6], [39, 23, 7], [49, 19, 5], [6, 22, 5]];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const d = Math.min(...puffs.map(([cx, cy, r]) => Math.hypot(x - cx, y - cy) - r));
    if (d < -2) P(x, y, "n"); else if (d < 0 || (d < 2 && (x + y) % 2 === 0)) P(x, y, "g");
  }
  return out(g);
}
// The walls, from the lowest (left) to the highest corner (right), w x h art px:
// brick courses (fill, drawn see-through) and their outline (solid).
function scWalls(w, h, low, mid, snow, lowEnd) {
  const T = snow ? 2 : 0; // room for the snow on the highest wall
  const fill = grid(w, h + T), lines = grid(w, h + T), dim = grid(w, h + T);
  const top = (x) => h - (x < lowEnd ? low : x < w * 0.66 ? mid : h - 0);
  // the window openings: one in the middle wall where that is wide enough, one in the highest
  const first = w * 0.4 >= lowEnd + 3 ? [w * 0.4, w * 0.52] : w * 0.66 - lowEnd >= 12 ? [lowEnd + 3, w * 0.66 - 3] : [0, 0];
  const hole = (x, y) => [first, [w * 0.72, w * 0.86]].some(([a, b], i) => x >= a && x < b && y >= h - 14 && y < h - 5 && (i === 0 ? mid : h) > 16);
  const solid = (x, y) => x >= 0 && x < w && y >= 0 && y < h && y >= top(x) && !hole(x, y);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!solid(x, y)) continue;
    const row = h - 1 - y, mortar = row % 3 === 2 || (x + (Math.floor(row / 3) % 2) * 3) % 6 === 0;
    px(fill, x, y + T, mortar ? "t" : "R");
    if (!solid(x - 1, y) || !solid(x + 1, y) || !solid(x, y - 1)) px(lines, x, y + T, "K");
    if (y >= h - 22) px(dim, x, y + T, "k");
    if (snow && !solid(x, y - 1)) { px(lines, x, y + T, "x"); px(lines, x, y + T - 1, "x"); px(lines, x, y + T - 2, "c"); }
  }
  // the rods of a column, above the middle wall
  const rx = Math.max(Math.round(w * 0.36), lowEnd + 2);
  for (const x of [rx, rx + 3]) line(lines, x, top(x) - 1 + T, x, Math.max(1, top(x) - 7) + T, "k");
  return [out(fill), out(lines), out(dim)]; // dim: the wall's own shade in the heat
}
// A ladder from its foot (right) to its top (left), dx x dy art px.
function scLadder(dx, dy) {
  const g = grid(dx + 6, dy + 2);
  const at = (y) => Math.round((dx * y) / dy);
  line(g, 0, 0, dx, dy + 1, "K"); line(g, 5, 0, dx + 5, dy + 1, "K");
  for (let y = 3; y <= dy; y += 4) for (let x = at(y) + 1; x < at(y) + 5; x++) px(g, x, y, "q");
  return out(g);
}
// The site's trodden earth, w art px wide: the things stand at its back, whoever goes past them walks at its front.
function scGround(w, h, snow) {
  const g = grid(w, h), [P] = pen(g);
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) {
    const rim = Math.min(x, w - 1 - x) < (h - y) ; // rounded ends
    if (rim || (y === 0 && (x * x * 3 + x) % 17 < 2)) continue;
    P(x, y, snow && y < 2 ? "x" : (x * 5 + y * 11) % 23 === 0 ? "j" : (x * 3 + y * 7) % 19 === 0 ? "l" : "i");
  }
  return out(g);
}
const ART = {
  cross: { frames: CROSSES, pal: SC_BASE, ring: false },
  crossWet: { frames: CROSSES, pal: CROSS_WET, ring: false },
  dog: { frames: DOG, pal: DOG_PAL },
  sand: { frames: [SAND], pal: SITE_PAL }, bricks: { frames: [BRICKS], pal: SITE_PAL }, stack: { frames: [STACK], pal: SITE_PAL }, pile: { frames: [PILE], pal: SITE_PAL }, bag: { frames: [BAG], pal: SITE_PAL }, pail: { frames: [PAIL], pal: SITE_PAL },
  crate: { frames: [CRATE], pal: SITE_PAL }, barrow: { frames: [BARROW], pal: SITE_PAL }, basket: { frames: BASKET, pal: SITE_PAL },
  bottle: { frames: BOTTLE, pal: SITE_PAL }, brick: { frames: [BRICK1], pal: SITE_PAL }, trowel: { frames: [TROWEL], pal: SITE_PAL }, taco: { frames: [TACO], pal: SITE_PAL }, bird: { frames: FLYBIRD }, lamp: { frames: [LAMP] },
};
const SC_FRAMES = {};
const scFrames = (who, wear) => (SC_FRAMES[`${who} ${wear}`] ||= SC_NAMES.map((n) => scBuilder(SC_CAST[who], SC_POSES[n], wear)));
for (const who of Object.keys(SC_CAST)) for (const wear of ["work", "jacket", "hood", "snow"]) ART[`${who}-${wear}`] = { frames: scFrames(who, wear), pal: { ...SC_BASE, ...SC_CAST[who].pal } };
const sprites = lazyArt(ART);

// ---- the story
const SCENE_LIST = { small: ["site-night"], dawn: ["work"], morning: ["make", "raise"], afternoon: ["meal", "look-up"], dusk: ["go"], night: ["site-night"] };
const slotOf = (ctx) => (smallHours(ctx) ? "small" : ctx.phase);
const sceneOf = (ctx) => SCENE_LIST[slotOf(ctx)] || ["site-night"];
// The n-th sequence of this time of day: the morning makes once and then raises, the afternoon takes turns.
function pickScene(ctx, n) {
  const list = sceneOf(ctx);
  return slotOf(ctx) === "morning" ? list[n ? 1 : 0] : list[n % list.length];
}
function planOf(ctx) {
  const storm = ctx.family === "storm", rain = ctx.family === "rain" || storm;
  const snow = ctx.family === "snow", cold = snow || ctx.band === "freezing" || (Number.isFinite(ctx.temperature) && ctx.temperature < 8);
  const slot = slotOf(ctx);
  return {
    storm, rain, snow, cold,
    hot: ctx.band === "hot" || (Number.isFinite(ctx.temperature) && ctx.temperature >= 28),
    fog: ctx.family === "fog", wind: windOf(ctx) === 2,
    wear: rain ? "hood" : snow ? "snow" : cold ? "jacket" : "work",
    walls: slot === "small" || slot === "dawn" ? "low" : "full",
    // the cross that stays on the building (null: not there)
    cross: slot === "afternoon" || slot === "dusk" || slot === "night" ? (storm ? "low" : "high") : null,
  };
}
// Where everything stands on a stage W px wide (x from the stage's left), with
// room px above the card. kind: "wide" (the whole site), "mid" (the corner),
// "bottom" (a stack of bricks at the edge of the screen). The stack, the sand
// heap, the wheelbarrow and the sleeping dog keep their places in every scene
// (L.solid: [from, to] each), and nobody ever stands there: the places below
// lie clear of them, and a way past one goes round it at the front of the
// ground, LANE px nearer (wayOf). What a card has no room for is left out.
const LANE = 8;
const wallsW = (L) => Math.round((L.Cx - 4) / 2);
const lowEndOf = (L) => { const w = wallsW(L); return L.kind === "wide" ? Math.max(50, Math.round(w * 0.34)) : Math.min(40, w - 20); };
const footprints = (L) => Object.fromEntries([["heap", L.heap, 18], ["barrow", L.barrow, 16], ["stack", L.stack, 13], ["dog", L.sleep, 15]].filter(([, x]) => x != null).map(([k, x, half]) => [k, [x - half, x + half]]));
// at dawn it is still to come, pushed in by the young mason (in the heat another one stands there already, the dog beside it)
const barrowStands = (L, P, scene) => L.barrow != null && (scene !== "work" || !!P.hot);
const clearOf = (L, x) => Object.values(L.solid).every(([a, b]) => x <= a - 10 || x >= b + 10);
function layout(kind, W, room, P = {}) {
  if (kind === "bottom") {
    const s = 106, B = 150, five = W >= 350, heap = W >= 386 ? 366 : null;
    const L = {
      kind, W, H: 12, low: 12, stack: s, B, make: s, crossX: s, crossH: 12, heap, barrow: null, sleep: heap || W - 20, sleepUp: heap ? 6 : 0, crate: 130,
      crew: five ? ["foreman", "young", "two", "three"] : ["foreman", "young", "two"], boss: B + 33,
      seats: five ? { foreman: 213, two: 243, three: 273, young: 303 } : { foreman: 213, two: 243, young: 273 }, dog: five ? 333 : 303,
      chain: [["boss", "foreman", "two", ...(five ? ["three"] : []), "young"]],
      watch: [s + 64, s + 94], go: [s + 30, s + 60, s + 90, s + 120],
    };
    L.solid = footprints(L);
    return L;
  }
  const H = Math.max(28, Math.min(84, Math.floor(room) - 44 - LANE)), Cx = W - 80, dx = Math.round(H * 0.34) + 6;
  const wide = kind === "wide", full = W >= 350, { storm, hot } = P;
  const s = wide ? Math.min(full ? 199 : 167, storm ? W - 142 : W) : Math.max(116, Math.min(148, W - 105 + dx));
  const shade = hot && !storm && (wide || s >= 136); // the wheelbarrow the dog lies beside in the heat
  const third = !wide && s + 65 <= W - (storm ? 47 : 16); // room for one more at the meal
  const L = {
    kind, W, H, Cx, dx, low: Math.max(22, Math.min(30, H - 30)), B: s, stack: s, make: s, crossX: Cx - 14, crossH: H,
    heap: storm || hot ? null : 24, barrow: storm ? null : shade ? 22 : wide && full && !hot ? 58 : null,
    sleep: storm ? (s <= W - 79 ? W - 20 : null) : shade ? 53 : 24, sleepUp: storm || hot ? 0 : 6,
    crate: wide ? s - 56 : null,
    crew: wide ? ["foreman", "young", "two", "three"] : ["foreman", "young", ...(third ? ["two"] : [])],
    boss: s + 33, seats: wide ? { foreman: s - 34, two: s + 65, young: s - 82, three: s + 97 } : { foreman: s - 33, young: s - 64, ...(third ? { two: s + 65 } : {}) },
    chain: wide ? [["foreman", "young"], ["boss", "two", "three"]] : [["foreman", "young"], ["boss", ...(third ? ["two"] : [])]],
    go: wide ? [s - 58, s - 28, s + 28, s + 58] : [s - 58, s - 28, s + 28],
  };
  L.dog = Math.max(16, L.seats.young - 30);
  L.solid = footprints(L);
  // on a very small card the stack is not there while the cross goes up: the ladder's foot needs the room
  L.noStack = !wide && !storm && s + 13 > Cx - 2 + dx - 8;
  // those who look on while the cross goes up: short of the ladder, or beside the man at the low wall
  const all = [];
  if (storm) { for (let x = 126; x <= W - 12 && all.length < 2; x++) if (clearOf(L, x) && !(all.length && x < all[0] + 30)) all.push(x); }
  else all.push(...[s + 58, s + 28, s - 28, s - 58].filter((x) => x <= Cx - 14 && clearOf(L, x)));
  L.watch = all.slice(0, wide ? 2 : 1);
  return L;
}
// The way from (x0, up) to x past the solid things: [[x, up], …]. It steps
// down to the front of the ground before each of them and back up behind it.
function wayOf(blocks, x0, up, x) {
  const d = x >= x0 ? 1 : -1, pts = [[x0, up]];
  const put = (px, py) => { const l = pts[pts.length - 1]; if (l[0] !== px || l[1] !== py) pts.push([px, py]); };
  const met = blocks.map(([a, b]) => (d > 0 ? [a - 10, b + 10] : [b + 10, a - 10])).filter(([n, f]) => (f - x0) * d > 0.5 && (x - n) * d > 0.5).sort((p, q) => (p[0] - q[0]) * d);
  const runs = [];
  for (const [n, f] of met) { const l = runs[runs.length - 1]; if (l && (n - l[1]) * d < 30) { if ((f - l[1]) * d > 0) l[1] = f; } else runs.push([n, f]); }
  const from = (v) => (d > 0 ? Math.max(v, x0) : Math.min(v, x0)), till = (v) => (d > 0 ? Math.min(v, x) : Math.max(v, x));
  for (const [n, f] of runs) {
    if (pts[pts.length - 1][1] !== -LANE) { put(from(n - 12 * d), Math.min(up, 0)); put(from(n), -LANE); }
    if ((f - x) * d >= 0.5) { put(x, -LANE); return pts; } // it ends before the thing: at the front
    put(f, -LANE); put(till(f + 12 * d), 0);
  }
  put(x, pts[pts.length - 1][1] === -LANE && !runs.length ? -LANE : 0);
  return pts;
}
const SEAT = { foreman: "bricks", two: "pail", young: "bricks", three: "bag", boss: "bag" };
const LEAN = -4; // the ladder's top from the wall's corner: its rail rests on the edge
const railX = (L, h) => L.Cx + LEAN + L.dx * (1 - h / (L.H + 4)) + 5; // the ladder's middle at height h

// ---- the site: drawn the same on a card (a decoration) and at the bottom edge
const img = (sp, f, x, y, more = "") => `<div style="position:absolute;left:${Math.round(x - sp.w / 2)}px;bottom:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px;overflow:hidden;${more}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="position:absolute;top:0;left:${-f * sp.w}px"></div>`;
const painted = {};
const art = (key, make, pal = SITE_PAL) => (painted[key] ||= paint([make()], 2, false, pal));
function siteHtml(L, D, P) {
  const S = sprites(), h = [], at = (sp, x, y, more, f = 0) => h.push(img(sp, f, x, y - 2, more));
  const solid = (name, x, y = 2, sp = S[name]) => h.push(`<div data-sc="${name}">${img(sp, 0, x, y - 2)}</div>`);
  const cross = P.rain ? S.crossWet : S.cross, flow = P.wind || P.storm ? 2 : 0;
  const standing = (x, y) => h.push(`<div data-sc="cross" style="position:absolute;left:${Math.round(x - 18)}px;bottom:${Math.round(y - 2)}px;width:${cross.w}px;height:${cross.h}px;overflow:hidden"><img alt="" data-sc-strips data-flow="${flow}" src="${cross.url}" width="${cross.w * cross.n}" height="${cross.h}" style="position:absolute;left:0;top:0;transform:translateX(${-(15 + flow) * cross.w}px)"></div>`);
  if (L.kind !== "bottom") {
    const full = D.walls === "full", H = L.H - (full ? 0 : 12), w = Math.round((L.Cx - 4) / 2), hh = Math.round(H / 2);
    const low = Math.round((L.low - (full ? 0 : 8)) / 2), le = lowEndOf(L), mid = Math.max(low + 2, hh - 8);
    const key = `w ${w} ${hh} ${low} ${mid} ${P.snow || P.cold} ${le}`;
    const walls = painted[key] || (painted[key] = scWalls(w, hh, low, mid, P.snow || P.cold, le).map((r) => paint([r], 2, false, SITE_PAL)));
    const mx = 4 + walls[0].w / 2;
    h.push(`<div data-sc="walls" data-courses="${full ? "full" : "low"}">`);
    at(walls[0], mx, 2, "opacity:0.42");
    at(walls[1], mx, 2);
    h.push("</div>");
    if (P.hot && D.shade) { h.push('<div data-sc="shade">'); at(walls[2], mx, 2, "opacity:0.22"); h.push("</div>"); }
    const dy = Math.round((H + 4) / 2), dx = Math.round((L.dx * (H + 4)) / (L.H + 4) / 2);
    const lad = art(`l ${dx} ${dy}`, () => scLadder(dx, dy));
    h.push('<div data-sc="ladder">'); at(lad, L.Cx + LEAN + lad.w / 2, 2); h.push("</div>");
  }
  // the ground over the foot of the walls
  const gw = Math.round(L.W / 2);
  h.push(`<div data-sc="ground">`); at(art(`g ${gw} ${P.snow}`, () => scGround(gw, LANE / 2 + 2, P.snow)), L.W / 2, 2 - LANE); h.push("</div>");
  if (L.kind !== "bottom" && P.hot && L.barrow != null && L.sleep != null) h.push(`<div style="position:absolute;left:${L.barrow - 20}px;bottom:-3px;width:${L.sleep - L.barrow + 40}px;height:6px;border-radius:3px;background:#3a2a1c;opacity:0.45"></div>`);
  if (L.heap != null) solid("heap", L.heap, 2, S.sand);
  if (L.kind === "bottom") {
    solid("stack", L.stack, 2, S.pile);
    if (P.snow || P.cold) h.push(`<div style="position:absolute;left:${L.stack - 13}px;bottom:11px;width:26px;height:2px;background:#f4f8fb;box-shadow:0 2px #8d9aa8"></div>`);
  } else if (!(L.noStack && D.scene === "raise")) solid("stack", L.stack);
  if (D.meal) {
    if (L.kind === "bottom") solid("stack", L.B);
    if (L.crate != null) at(S.crate, L.crate, 2);
    for (const who of Object.keys(L.seats).concat("boss")) at(S[SEAT[who]], who === "boss" ? L.boss : L.seats[who], 2);
  }
  if (D.night) h.push(`<div data-sc="lamp">${img(S.lamp, 0, L.stack, 7)}</div>`);
  if (barrowStands(L, P, D.scene)) solid("barrow", L.barrow);
  if (D.dog && L.sleep != null) {
    h.push(`<div data-sc="dog" data-how="${D.dog}" style="position:absolute;left:${L.sleep - S.dog.w / 2}px;bottom:${L.sleepUp - 2}px;width:${S.dog.w}px;height:${S.dog.h}px;overflow:hidden"><img alt="" src="${S.dog.url}" width="${S.dog.w * S.dog.n}" height="${S.dog.h}" style="position:absolute;top:0;left:0" data-sc-breathe></div>`);
  }
  if (D.cross && L.kind === "bottom") standing(L.crossX, L.crossH);
  else if (D.cross === "high") { standing(L.crossX, L.H); at(S.brick, L.crossX - 9, L.H); at(S.brick, L.crossX + 9, L.H); }
  else if (D.cross === "low") { standing(62, L.low); at(S.brick, 53, L.low); at(S.brick, 71, L.low); }
  if (D.sheet) {
    const from = Math.max(P.storm && L.kind !== "bottom" ? 82 : 2, Math.min(...Object.values(L.seats), L.boss) - 20), to = Math.min(L.W - 2, Math.max(...Object.values(L.seats), L.boss) + 20);
    const sh = art(`s ${to - from}`, () => scSheet(Math.round((to - from) / 2)), { ...SITE_PAL, P: "#9cc6e0", Q: "#ffffff", E: "#3c6a88" });
    h.push('<div data-sc="sheet">'); at(sh, from + sh.w / 2, 2, "opacity:0.82"); h.push("</div>");
  }
  if (D.fog && L.kind !== "bottom") h.push(`<div data-sc="fog">${fogHtml(L)}</div>`);
  return h.join("");
}
const fogArt = (L) => art(`f ${L.H}`, () => scFog(54, 30), { ...PAL, g: "#d5dde4", n: "#eef2f5" });
const fogHtml = (L) => { const f = fogArt(L); return img(f, 0, L.Cx - 8, L.H - 14, "opacity:0.88"); };
// the strips of the standing cross flutter, and the sleeping dog breathes
function enliven(run, el, P) {
  const S = sprites();
  for (const im of el.querySelectorAll("[data-sc-strips]")) {
    const w = S.cross.w, flow = +im.dataset.flow, a = (15 + flow), b = (15 + (flow === 2 ? 1 : P.rain ? 0 : 1)), view = (f) => ({ transform: `translateX(${-f * w}px)`, easing: "steps(1)" });
    run.fx(im, [view(a), view(b), view(a)], { duration: flow === 2 ? 500 : 1800, iterations: Infinity });
  }
  for (const im of el.querySelectorAll("[data-sc-breathe]")) run.fx(im, [{ transform: "translateX(0px)", easing: "steps(1)" }, { transform: `translateX(${-S.dog.w}px)`, easing: "steps(1)" }, { transform: "translateX(0px)" }], { duration: 3200, iterations: Infinity });
}

// Breath in the cold: a puff 10 x 6 px with a blue-grey edge, from beside the
// mouth to the side looked to. A walker's puff travels on at his pace.
const PUFF = [".eee.", "ennne", ".eee."];
function scBreathes(run, el) {
  let next = 0, last = null;
  follow(run, el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, now };
    if (now < next || !shown(el)) return;
    next = now + 1300 + Math.random() * 500;
    const sp = art("puff", () => PUFF, { e: "#8aa2bf", n: "#f6f9fd" }), sit = /^sit/.test(el.dataset.pose || "");
    const pace = was && now > was.now ? Math.min(60, (Math.abs(pos.x - was.x) / (now - was.now)) * 1100) : 0;
    rise(run, run.stage, sp, pos.x + pos.d * 13, pos.top + (sit ? 37 : 31), { dx: pos.d * (10 + pace), up: 3, ms: 1100 });
  }, 150);
}
// ---- the scene's people and things
function crewOf(X) {
  const { C, S, P, L, run, ctx } = X, X0 = X.x0, gy = X.y;
  const A = {};
  const sx = (x) => X0 + x;
  const place = (a, x, y = 0, d = a.d) => { C.place(a, sx(x), gy - y, d); a.lx = x; a.up = y; };
  const move = (a, x, y = 0, ms = 500, ease = "linear") => {
    const from = C.at(a, a.x, a.y);
    a.x = sx(x); a.y = gy - y; a.lx = x; a.up = y;
    return $(C.move(a.el, [from, C.at(a, a.x, a.y)], ms, ease));
  };
  const pose = (a, name, d = a.d) => { a.el.dataset.pose = name; C.pose(a, F[name], d); };
  const cycle = (a, name, d = a.d) => { a.el.dataset.pose = name; C.cycle(a, F[`${name}0`], 4, 560, d); };
  const man = (who) => {
    const a = C.actor(S[`${who}-${P.wear}`], who);
    const look = LOOKS.of(ctx);
    LOOKS.dress(run, a.el, { ...look, acc: look.acc === "umbrella" || look.acc === "shades" || look.acc === "snow" ? null : look.acc, glow: false, breath: false }, { brow: [12, 12] });
    if (look.breath) scBreathes(run, a.el);
    a.who = who;
    return (A[who] = a);
  };
  const thing = (key, sp, name = key) => (A[key] = C.actor(sp, name));
  const speed = LOOKS.of(ctx).hurry ? 90 : 62;
  // the way to x (round what stands there) and how long it takes
  const way = (a, x) => {
    const pts = wayOf(X.blocks, a.lx, a.up, x), at = [0];
    for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.max((Math.abs(pts[i][0] - pts[i - 1][0]) / speed) * 1000, pts[i][1] !== pts[i - 1][1] ? 160 : 0));
    return { pts, at, ms: Math.max(120, at[at.length - 1]) };
  };
  const along = (a, w, dx, dy) => {
    const kf = w.pts.map(([x, up], i) => ({ ...C.at(a, sx(x + dx), gy - up - dy), offset: w.at[i] / (w.at[w.at.length - 1] || 1) }));
    if (kf.length < 2) kf.push({ ...kf[0], offset: 1 });
    const [x, up] = w.pts[w.pts.length - 1];
    a.x = sx(x + dx); a.y = gy - up - dy; a.lx = x + dx; a.up = up + dy;
    return $(C.move(a.el, kf, w.ms));
  };
  // walk to x (with a load's walk cycle), then stand; along: things that go with the walker
  const walk = async (a, x, o = {}) => {
    const d = o.d || (x >= a.lx ? 1 : -1), w = o.way || way(a, x), with_ = o.along || [], x0 = a.lx, up0 = a.up;
    const front = w.pts.some(([, up]) => up === -LANE), team = [a, ...with_];
    if (front) team.forEach((t) => (t.el.style.zIndex = "3")); // before whoever stands further back
    cycle(a, o.load || "w", d);
    await Promise.all([along(a, w, 0, 0), ...with_.map((t) => along(t, w, t.lx - x0, t.up - up0))]);
    if (front) team.forEach((t) => (t.el.style.zIndex = ""));
    pose(a, o.then || "stand", o.face || d);
  };
  const fade = (a, from, to, ms = 400) => run.fx(a.el.sq, [{ opacity: from }, { opacity: to }], { duration: ms, fill: "forwards" });
  // in from the card's end (side -1 left, 1 right), fading in while walking; out the same way
  const enter = (a, side, x, o = {}) => {
    const end = side < 0 ? X.left : X.right;
    const low = X.blocks.some(([p, q]) => end > p - 10 && end < q + 10) ? -LANE : 0;
    place(a, end, low, -side);
    (o.along || []).forEach((t) => { place(t, end + t.off, t.up + low); fade(t, 0, 1); });
    fade(a, 0, 1);
    return walk(a, x, o);
  };
  const leave = async (a, side, o = {}) => {
    const end = side < 0 ? X.left : X.right, w = way(a, end), ms = w.ms;
    const all = [a, ...(o.along || [])];
    all.forEach((t) => run.later(Math.max(0, ms - 420), () => fade(t, 1, 0)));
    await walk(a, end, { ...o, way: w });
    all.forEach((t) => (t.el.style.visibility = "hidden"));
  };
  const appear = () => C.actors.forEach((a) => fade(a, 0, 1, 500));
  const vanish = async () => { C.actors.forEach((a) => fade(a, getComputedStyle(a.el.sq).opacity, 0, 500)); await $(C.wait(550)); };
  const wait = (ms) => $(C.wait(ms));
  return { A, man, thing, place, fade, move, pose, cycle, walk, enter, leave, appear, vanish, wait, speed };
}
// The cross as an actor: x is its upright, y its foot above the ground.
function theCross(X, K, dress) {
  const c = K.thing("cross", X.P.rain ? X.S.crossWet : X.S.cross);
  c.dress = dress;
  c.set = (d, flow = X.P.wind || X.P.storm ? 2 : 0) => { c.dress = d; c.el.dataset.dress = d; X.C.pose(c, d * 3 + flow, 1); };
  c.flutter = () => { c.el.dataset.dress = c.dress; X.C.cycle(c, c.dress * 3 + (X.P.wind || X.P.storm ? 2 : X.P.rain ? 0 : 0), X.P.rain || X.P.wind || X.P.storm ? 1 : 2, 1600, 1); };
  c.set(dress);
  c.put = (x, y) => K.place(c, x + 8, y, 1); // the sprite's upright is left of its middle
  c.to = (x, y, ms, e) => K.move(c, x + 8, y, ms, e || "ease-in-out");
  return c;
}
const onShoulder = (x, d) => [x + d * 12, 18]; // where the cross's foot is, carried: before the shoulder, a hand round it

// orange or red, by the place in the line that hands the bottles on
const bottleOf = (L, who) => { const li = L.chain.findIndex((l) => l.includes(who)); return (L.chain[li].indexOf(who) + 1 + li) % 2 ? "O" : "Q"; };

const SCENES = {
  async "site-night"(X, K) {
    await K.wait(10000);
  },

  async work(X, K) {
    const { L } = X, { pose, wait } = K;
    const bottom = L.kind === "bottom", s = L.stack, low = bottom || L.low < 27 ? "tapLow" : "tap";
    // two masons face each other over the low wall (on a small card there is one),
    // the foreman stands behind them, before the stack; the barrow stops beyond it
    const mx = bottom ? s + 24 : L.kind === "mid" ? 92 : 114, nx = bottom ? s - 24 : barrowStands(L, X.P, "work") ? 78 : 60;
    const before = s - 26 >= mx + 27, fx = bottom ? s + 62 : before ? s - 26 : s + 28;
    const brought = !bottom && before && s + 62 <= L.W - 14;
    const y = brought ? K.man("young") : null, barrow = brought ? K.thing("barrow", X.S.barrow, "barrow") : null; // made first: drawn behind whoever they pass
    const m = K.man("two"), n = L.kind === "mid" ? null : K.man("three"), f = K.man("foreman");
    K.place(m, mx, 0, -1); pose(m, "trowel", -1);
    if (n) { K.place(n, nx, 0, 1); pose(n, "trowel"); }
    K.place(f, fx, 0, 1); pose(f, "sight", 1);
    K.appear();
    if (brought) y.el.style.visibility = barrow.el.style.visibility = "hidden";
    // a brick set down on the wall, then three taps of the trowel on it
    const taps = async (a) => { for (let i = 0; i < 3; i++) { pose(a, low); await wait(260); pose(a, `${low}Up`); await wait(200); } pose(a, low); await wait(300); };
    const lays = async (a, first) => {
      if (!a) return;
      await wait(first);
      for (let i = 0; i < 4; i++) { pose(a, "brick"); await wait(700); pose(a, bottom ? "reach" : "reachHat"); await wait(400); await taps(a); pose(a, "trowel"); await wait(350); }
    };
    const brings = async () => {
      if (!brought) return;
      await wait(1500);
      barrow.off = -30; barrow.up = 0;
      y.el.style.visibility = barrow.el.style.visibility = "";
      barrow.el.fl.style.transform = "scaleX(-1)";
      await K.enter(y, 1, s + 62, { load: "push", along: [barrow], then: "reachLow", face: -1 });
    };
    const checks = async () => { await wait(3000); pose(f, "stand"); await wait(1200); pose(f, "sight"); };
    await Promise.all([lays(m, 0), lays(n, 900), brings(), checks()]);
    await wait(1200);
    await K.vanish();
  },

  async make(X, K) {
    const { L, P } = X, { pose, wait, enter, leave, fade } = K;
    const cx = L.make, top = L.kind === "bottom" ? 12 : 8;
    // the crosspiece lies ready on the stack, the foreman brings the upright;
    // the cross is made first: it never covers a face
    const post = K.thing("post", X.art("post", () => scLath(false))), bar = K.thing("bar", X.art("bar", () => scLath(true))), c = theCross(X, K, 0);
    const m = K.man("two"), n = L.kind === "mid" ? null : K.man("three");
    const f = K.man("foreman"), y = K.man("young");
    const laid = n ? K.thing("trowel", X.S.trowel) : null;
    K.place(bar, cx + 8, top - 24, 1); // drawn on the cross's own grid, 24 px over its foot
    K.fade(bar, 0, 1, 500);
    for (const a of [c, y, m, n, laid]) if (a) a.el.style.visibility = "hidden";
    post.off = onShoulder(0, 1)[0] + 8; post.up = 18;
    await enter(f, -1, cx - 23, { load: "cross", along: [post], then: "shoulder", d: 1 });
    await wait(300);
    // the upright set down on the stack, a hand on it
    pose(f, "reach");
    await K.move(post, cx + 8, top, 600, "ease-in-out");
    await wait(300);
    // the crosspiece taken from the stack, lifted to it and tied there by hand
    pose(f, "liftLow"); await wait(400);
    pose(f, "lift");
    await K.move(bar, cx + 8, top, 800, "ease-in-out");
    for (const how of ["tie", "tie2", "tie", "tie2"]) { pose(f, how); await wait(340); }
    c.el.style.visibility = ""; c.put(cx, top);
    post.el.style.visibility = bar.el.style.visibility = "hidden";
    pose(f, "reach");
    await wait(700);
    for (let i = 0; i < 3; i++) { pose(f, "hammerUp"); await wait(420); pose(f, "hammerDown"); await wait(320); }
    await wait(400);
    // he holds it upright at arm's length and nods (the hammer goes back in his belt)
    pose(f, "hold");
    await wait(1200);
    for (let i = 0; i < 2; i++) { pose(f, "nod"); await wait(400); pose(f, "hold"); await wait(300); }
    y.el.style.visibility = "";
    await enter(y, 1, cx + 23, { load: "flowers", then: "flowers", face: -1 });
    // the foreman goes for the other two, and all three come while flowers are still being tied
    const seats = n ? [[m, 34], [n, 64], [f, 94]] : [[m, 34], [f, 64]];
    const gathers = async () => {
      await wait(300);
      await leave(f, -1);
      await Promise.all(seats.map(async ([a, back], i) => {
        await wait(150 + i * 750);
        a.el.style.visibility = "";
        await enter(a, -1, cx - back, { face: 1, ...(a === f ? {} : { load: "trowel", then: "trowel" }) });
        if (a === f) return;
        // the trowels away: one into the belt, one down on the ground
        await wait(300);
        if (a === n) { pose(n, "reachLow"); laid.el.style.visibility = ""; K.place(laid, n.lx + 15, 0, 1); await wait(500); }
        pose(a, "stand");
      }));
    };
    const ties = async () => {
      for (const [d, how] of [[1, "tie"], [2, "tie2"], [3, "tie"], [4, "tieTop"]]) {
        pose(y, how); await wait(650); c.set(d); await wait(550); pose(y, "flowers"); await wait(300);
      }
      pose(y, "tieLow"); await wait(900); c.set(5); c.flutter(); pose(y, "stand");
    };
    await Promise.all([gathers(), ties()]);
    // one of them straightens a flower
    await wait(300);
    for (const how of ["tie", "tie2", "tie", "tie2"]) { pose(m, how); await wait(420); }
    pose(m, "stand"); await wait(700);
    // up on the young mason's shoulder, and away with the crew behind it
    pose(y, "tieLow", -1); await wait(500);
    pose(y, "shoulder", -1);
    const [hx, hy] = onShoulder(cx + 23, -1), [sx, sy] = onShoulder(cx + 23, 1);
    await c.to(hx, hy, 600);
    pose(y, "shoulder", 1);
    await c.to(sx, sy, 400);
    const off = [leave(y, 1, { load: "cross", along: [c] })];
    seats.forEach(([a], i) => off.push(wait((i + 1) * 900).then(() => leave(a, 1))));
    await Promise.all(off);
    if (laid) { fade(laid, 1, 0, 300); await wait(300); }
    await wait(200);
  },

  async raise(X, K) {
    const { L, P } = X, { pose, wait, enter, move } = K;
    const bottom = L.kind === "bottom", low = bottom || P.storm;
    const wide = L.kind !== "mid";
    const m = K.man("two"), n = wide && L.watch.length > 1 ? K.man("three") : null;
    const f = K.man("foreman"), c = theCross(X, K, 5), y = K.man("young");
    c.flutter();
    const lowly = P.storm && !bottom, Xc = lowly ? 62 : L.crossX, Hc = lowly ? L.low : L.crossH;
    // the bricks for wedging: both on the high wall already; for a cross set
    // from the ground one lies beside the place, one is in the foreman's hand
    const b1 = K.thing("brickL", X.S.brick, "brick"), b2 = K.thing("brickR", X.S.brick, "brick");
    K.place(b1, Xc - 20, Hc, 1);
    if (low) K.place(b2, Xc + 19, lowly ? Hc : 0, 1); else K.place(b2, Xc - 34, Hc, 1);
    K.appear();
    for (const a of [m, n, y, f, low ? b1 : null]) if (a) a.el.style.visibility = "hidden";
    c.el.style.visibility = "hidden";
    // the climber keeps to the wall's side of the ladder; who holds it stands beyond its foot, never under him
    const on = (h) => Math.round(railX(L, h)) - 3;
    const yx = low ? Xc + 34 : on(0), fx = low ? Xc - 34 : Math.round(railX(L, 0)) + 21;
    const hold = low ? "stand" : P.wind ? "hold2" : "hold", holdUp = low ? "up" : `${hold}Up`;
    const carry = () => {
      y.el.style.visibility = ""; c.el.style.visibility = "";
      c.off = onShoulder(0, -1)[0] + 8; c.up = 18;
      return enter(y, 1, yx, { load: "cross", along: [c], then: "shoulder", face: -1 });
    };
    const watchers = [[m, L.watch[0]], [n, L.watch[1]]].filter(([a, x]) => a && x != null);
    const late = (ms, a, go) => wait(ms).then(() => { a.el.style.visibility = ""; return go(); });
    // nobody passes anybody: the young mason first, whoever stands behind him after him
    const come = [carry()];
    come.push(low ? late(700, f, () => enter(f, -1, fx, { load: "brick", then: "brick", face: 1 })) : late(1000, f, () => enter(f, 1, fx, { face: -1, then: hold })));
    watchers.forEach(([a, x], i) => come.push(late(low ? 1000 + i * 800 : i * 800, a, () => enter(a, low ? 1 : -1, x, { face: low ? -1 : 1 }))));
    await Promise.all(come);
    await wait(900);
    const climbTo = low ? 0 : Math.max(8, L.H - 20), steps = Math.max(1, Math.round(climbTo / 8));
    const climb = async (from, to, name) => {
      const dir = Math.sign(to - from);
      for (let i = 1; i <= Math.abs(to - from); i++) {
        const h = Math.round((climbTo * (from + dir * i)) / steps), x = on(h);
        pose(y, name + (i % 2), -1);
        const go = [move(y, x, h, 520)];
        if (dir > 0) { const [sx, sy] = onShoulder(x, -1); go.push(c.to(sx, h + sy, 520, "linear")); }
        await Promise.all(go);
        // the heads below go up with him
        if (dir > 0 && i === Math.min(2, steps)) { watchers.forEach(([a]) => pose(a, "up")); pose(f, holdUp); }
      }
    };
    if (!low) { await climb(0, steps, "climbC"); pose(y, "climbC0", -1); await wait(400); }
    else watchers.forEach(([a]) => pose(a, "up"));
    // the cross's foot into the corner, a brick on each side of it
    pose(y, "reachUp", -1);
    await c.to(y.lx - 15, low ? Hc + 6 : Hc + 2, 700);
    await c.to(Xc, Hc, 700);
    await wait(300);
    if (low) { b1.el.style.visibility = ""; K.place(b1, f.lx + 14, 24, 1); pose(f, "reach", 1); }
    else pose(y, "reach", -1);
    await move(b1, Xc - 9, Hc, 700, "ease-in-out");
    await wait(300);
    if (low) { pose(f, "up", 1); if (bottom) { pose(y, "reachLow", -1); await wait(400); } pose(y, "reach", -1); }
    await move(b2, Xc + 9, Hc, 900, "ease-in-out");
    await wait(300);
    // he lets go: it stands
    if (low) pose(y, "up", -1);
    c.flutter();
    X.C.cycle(c, 15 + (P.rain ? 0 : P.wind || P.storm ? 2 : 0), P.rain ? 1 : P.wind || P.storm ? 1 : 2, 700, 1);
    // two rungs down, so that the whole cross is seen, and he looks up at it too
    const rest = Math.max(1, steps - 2);
    if (!low) { await wait(300); await climb(steps, rest, "climb"); pose(y, "climbUp", -1); }
    await wait(low ? 1000 : 300);
    // hats off below, and a long look
    const bare = [[f, low ? "off" : "off2"], ...watchers.map(([a]) => [a, "off"]), ...(low ? [[y, "off"]] : [])];
    bare.forEach(([a]) => pose(a, "touch"));
    await wait(600);
    bare.forEach(([a, how]) => pose(a, how));
    await wait(3600);
    bare.forEach(([a]) => pose(a, "touch"));
    await wait(500);
    bare.forEach(([a]) => pose(a, a === f ? holdUp : "up"));
    if (!low) {
      // down without the cross, and a clap on the back
      await climb(rest, 0, "climb");
      pose(y, "stand", -1); pose(f, "reach", -1);
      watchers.forEach(([a]) => pose(a, "stand"));
      await wait(300);
      for (let i = 0; i < 3; i++) { pose(f, "clap", -1); pose(y, "nod", -1); await wait(330); pose(f, "touchBack", -1); pose(y, "stand", -1); await wait(260); }
      pose(f, "clap", -1);
    }
    await wait(1200);
    await K.vanish();
  },

  async meal(X, K) {
    const { L, P, C, S } = X, { pose, wait, walk, enter, move } = K;
    const bottom = L.kind === "bottom", B = L.B;
    const boss = K.man("boss"), A = K.A; // made first: drawn behind whoever he passes
    const basket = K.thing("basket", S.basket);
    const dog = K.thing("dog", S.dog);
    const crew = L.crew.map((w) => K.man(w));
    const mid = (w) => L.seats[w], ready = -LANE / 2; // until they sit they stand a step before their seats
    for (const a of crew) { K.place(a, mid(a.who), ready, mid(a.who) < B ? 1 : -1); pose(a, P.cold ? "cup" : "stand"); }
    K.place(dog, L.sleep != null ? L.sleep : X.left, L.sleep != null ? L.sleepUp : -LANE, 1); C.pose(dog, 0); dog.el.dataset.pose = "sleep";
    K.appear();
    basket.el.style.visibility = boss.el.style.visibility = "hidden";
    if (L.sleep == null) dog.el.style.visibility = "hidden"; // no room for it: it comes for the food
    await wait(1200);
    // the boss, the big covered basket in both arms, past those who wait
    boss.el.style.visibility = basket.el.style.visibility = "";
    basket.off = -17; basket.up = 12;
    const arrive = enter(boss, 1, B + 24, { load: "basket", along: [basket], then: "basket" });
    arrive.catch(() => {}); // a halt during the wait below must leave no error on the page
    await wait(900);
    for (const a of crew) pose(a, a.el.dataset.pose, 1); // they turn to him
    C.pose(dog, 2); dog.el.dataset.pose = "awake";
    await arrive;
    await K.move(basket, B, 8, 700, "ease-in");
    pose(boss, "reach");
    await wait(500);
    pose(boss, "reachHat"); C.pose(basket, 1); await wait(700);
    C.pose(basket, 2); pose(boss, "stand"); await wait(400);
    // everybody sits
    for (const a of crew) { K.place(a, mid(a.who), 0); pose(a, P.cold ? "sitCup" : "sit", mid(a.who) < B ? 1 : -1); await wait(220); }
    // the boss stands at the basket and hands round
    await walk(boss, L.boss, { d: 1, face: -1 });
    C.pose(dog, 3); dog.el.dataset.pose = "stand";
    // bottles from the crate and tacos from the basket, then from hand to hand
    const holder = (a, thing) => (a === boss ? "reach" : "sitReach") + (thing === "taco" ? "T" : thing === "Q" ? "R" : "B");
    const kept = (thing) => (thing === "taco" ? "sitT" : thing === "Q" ? "sitBq" : "sitB");
    const put = async (a, colour) => {
      const b = K.thing(`bottle-${a.who}`, S.bottle, "bottle");
      C.pose(b, colour === "Q" ? 1 : 0);
      const dir = a.d;
      K.place(b, a.lx + dir * 14, 14, 1);
      if (a !== boss) pose(a, "sit");
      else pose(a, "stand");
      await K.move(b, a.lx + dir * 14, 0, 500, "ease-in");
    };
    for (const a of [...crew, boss]) a.home = a.d;
    const rest = (a) => pose(a, a === boss ? "stand" : a.has || "sit", a.home);
    // the first of the line takes it (from the basket's side, toward the middle), the others get it from a hand
    const round = async (line, thing) => {
      let from = A[line[0]];
      const first = from, d0 = from.lx < B ? 1 : -1;
      // tacos from the basket, bottles from the crate where there is one on his side
      const side = from !== boss && thing !== "taco" && L.crate != null && !bottom ? Math.sign(L.crate - from.lx) : d0;
      pose(first, from === boss ? "reachLow" : "sitReach", side);
      await wait(300);
      pose(first, holder(first, thing), side);
      await wait(350);
      for (let i = 1; i < line.length; i++) {
        const to = A[line[i]], d = to.lx > from.lx ? 1 : -1;
        pose(from, holder(from, thing), d);
        pose(to, "sitReach", -d);
        await wait(520);
        pose(from, from === boss ? "reach" : "sitReach");
        pose(to, holder(to, thing), -d);
        await wait(320);
        rest(from);
        from = to;
      }
      pose(from, from === boss ? holder(from, thing) : kept(thing), from.home); // the boss still stands
    };
    // bottles first, the farthest served first, each set down by its owner
    for (const thing of ["bottle", "taco"]) {
      for (const line of L.chain) {
        for (let k = line.length; k > 0; k--) {
          const owner = A[line[k - 1]], colour = thing === "taco" ? "taco" : bottleOf(L, owner.who);
          await round(line.slice(0, k), colour);
          await wait(150);
          if (thing === "bottle") await put(owner, colour);
          else owner.has = "sitT";
        }
      }
    }
    // the boss sits down among them and eats
    K.place(boss, L.boss, 0); pose(boss, "sitT", -1); boss.has = "sitT"; boss.home = -1;
    await wait(500);
    const young = A.young;
    for (let i = 0; i < 2; i++) {
      for (const a of [...crew, boss]) pose(a, i % 2 ? "sitT" : "sitBite");
      await wait(700);
      for (const a of [...crew, boss]) pose(a, "sitT");
      await wait(600);
    }
    // the dog comes up to the young mason and gets the end of his taco
    const dogDir = young.lx > L.dog ? 1 : -1, goes = L.dog >= dog.lx ? 1 : -1;
    if (L.sleep == null) { dog.el.style.visibility = ""; K.fade(dog, 0, 1); }
    dog.el.style.zIndex = "3"; // at the front of the ground, before everybody
    C.cycle(dog, 3, 2, 320, goes); dog.el.dataset.pose = "walk";
    await K.move(dog, dog.lx + goes * 4, -LANE, 200);
    await K.move(dog, L.dog, -LANE, Math.max(300, (Math.abs(L.dog - dog.lx) / 75) * 1000));
    C.pose(dog, 5, dogDir); dog.el.dataset.pose = "sit";
    await wait(600);
    pose(young, "sitGive", -dogDir);
    await wait(900);
    C.pose(dog, 6, dogDir); dog.el.dataset.pose = "taco"; pose(young, "sitGave");
    await wait(900);
    pose(young, "sit"); C.pose(dog, 5, dogDir); dog.el.dataset.pose = "sit";
    await wait(300);
    for (const a of [...crew, boss]) if (a !== young) pose(a, P.cold ? "sitCup" : "sitT");
    await wait(1200);
    await K.vanish();
  },

  async "look-up"(X, K) {
    const { L, P, C, S } = X, { pose, wait } = K;
    const bottom = L.kind === "bottom", B = L.B;
    const basket = K.thing("basket", S.basket), dog = K.thing("dog", S.dog);
    const crew = L.crew.map((w) => K.man(w)), boss = K.man("boss"), f = K.A.foreman;
    const sitters = [...crew, boss];
    const lowly = P.storm && !bottom, crossX = lowly ? 62 : L.crossX, crossTop = (lowly ? L.low : L.crossH) + 22;
    K.place(basket, B, 8, 1); C.pose(basket, 2);
    for (const a of sitters) {
      const x = a === boss ? L.boss : L.seats[a.who];
      K.place(a, x, 0, x < B ? 1 : -1);
      pose(a, P.cold ? "sitCup" : "sitT");
    }
    // the bottles stand where everybody set them down
    sitters.forEach((a) => { const b = K.thing(`bottle-${a.who}`, S.bottle, "bottle"); C.pose(b, bottleOf(L, a.who) === "Q" ? 1 : 0); K.place(b, a.lx + a.d * 14, 0, 1); });
    const dogDir = K.A.young.lx > L.dog ? 1 : -1;
    K.place(dog, L.dog, -LANE, dogDir); C.pose(dog, 5, dogDir); dog.el.dataset.pose = "sit";
    const bird = K.thing("bird", S.bird);
    bird.el.style.visibility = "hidden";
    K.appear();
    await wait(1400);
    for (const a of sitters) pose(a, P.cold ? "sitCup" : "sitBite");
    await wait(700);
    for (const a of sitters) pose(a, P.cold ? "sitCup" : "sitT");
    // a bird lands on the crosspiece, the foreman leans back to look
    const bx = crossX + 10, by = crossTop;
    bird.el.style.visibility = "";
    K.place(bird, Math.min(L.W - 6, bx + 70), by + 14, -1);
    C.cycle(bird, 0, 2, 240, -1);
    await K.move(bird, bx, by, 1300, "ease-out");
    C.pose(bird, 2, -1);
    pose(f, "sitLean", crossX >= f.lx ? 1 : -1);
    await wait(3600);
    C.cycle(bird, 0, 2, 240, 1);
    X.run.later(500, () => X.run.fx(bird.el.sq, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }));
    await K.move(bird, Math.min(L.W - 4, bx + 50), by + 16, 1100, "ease-in");
    pose(f, P.cold ? "sitCup" : "sitT", f.lx < B ? 1 : -1);
    await wait(900);
    await K.vanish();
  },

  async go(X, K) {
    const { L, P } = X, { pose, wait, walk, leave } = K;
    const bottom = L.kind === "bottom";
    const order = L.kind === "mid" ? ["two", "young", "foreman"] : ["three", "two", "young", "foreman"];
    const out = bottom || P.storm ? 1 : -1; // never past a cross that stands low
    const spots = out < 0 ? L.go : [...L.go].reverse();
    const crew = order.map((w, i) => {
      const a = K.man(w);
      K.place(a, spots[i], 0, out);
      pose(a, w === "foreman" ? "stand" : "tool");
      return a;
    });
    K.appear();
    await wait(1500);
    const f = crew[crew.length - 1];
    // a step before whatever stands or sleeps at the card's end
    const ends = Object.entries(L.solid).filter(([k]) => k !== "stack").map(([, e]) => e);
    const stop = out < 0 ? Math.max(X.left + 30, ...ends.map(([, b]) => b + 16)) : Math.min(X.right - 30, ...ends.map(([a]) => a - 16));
    const off = crew.slice(0, -1).map((a, i) => wait(i * 800).then(() => leave(a, out, { load: "tool" })));
    // the foreman, last: he stops at the card's end, turns and lifts his hat to the building
    off.push(wait(2600).then(async () => {
      await walk(f, stop, { d: out, face: -out });
      await wait(900);
      pose(f, "touch", -out); await wait(500);
      pose(f, "tip", -out); await wait(2200);
      pose(f, "touch", -out); await wait(500);
      pose(f, "stand", -out); await wait(500);
      await leave(f, out);
    }));
    await Promise.all(off);
    await wait(600);
  },
};
// One lath of the cross on the cross's own grid: the upright, or the crosspiece.
function scLath(bar) {
  const g = grid(26, 20), [, H, V] = pen(g);
  if (bar) { H(0, 17, 5, "o"); H(0, 17, 8, "o"); H(1, 16, 6, "W"); H(1, 16, 7, "W"); V(0, 6, 7, "o"); V(17, 6, 7, "o"); }
  else { V(7, 0, 19, "o"); V(10, 0, 19, "o"); V(8, 1, 18, "W"); V(9, 1, 18, "W"); H(8, 9, 0, "o"); H(8, 9, 19, "o"); }
  return out(g);
}

// ---- where it plays
function stageCard(run) {
  const st = run.sc || (run.sc = {}), cards = DECOR.forPass(run.owner).filter((c) => c.width >= 180 && c.room >= 72);
  const had = st.el && cards.find((c) => c.el === st.el);
  if (had) return had;
  const score = (c) => (c.width >= 280 ? 4000 : 0) + (c.room >= 128 ? 2000 : 0) + Math.min(130, c.room) * 10 + Math.min(420, c.width);
  const best = blankFirst(cards.slice().sort((a, b) => score(b) - score(a)))[0] || null;
  st.el = best && best.el;
  return best;
}
function geometry(card, P) {
  const W = Math.round(card.width), SW = Math.min(380, W), ox = Math.round((W - SW) / 2);
  return { ox, L: layout(SW >= 280 ? "wide" : "mid", SW, card.room, P) };
}
// what the standing site shows in a scene
function siteData(ctx, P, scene, L) {
  const eating = scene === "meal" || scene === "look-up";
  return {
    scene, walls: P.walls, night: ctx.phase === "night" || (ctx.phase === "dawn" && P.walls === "low"),
    cross: scene === "raise" || scene === "make" ? null : P.cross,
    meal: eating, sheet: eating && P.rain, shade: eating,
    dog: eating ? null : "sleep",
    fog: P.fog && scene !== "raise",
  };
}
// what a way goes round in a scene
function blocksOf(L, scene, P) {
  const own = Object.entries(L.solid).filter(([k]) => !(k === "stack" && L.noStack && scene === "raise") && !(k === "barrow" && !barrowStands(L, P, scene))).map(([, e]) => e);
  if (scene !== "meal") return own;
  const at = (x, half) => [x - half, x + half];
  return [...own, at(L.B, 13), ...(L.crate != null ? [at(L.crate, 9)] : []), ...[L.boss, ...Object.values(L.seats)].map((x) => at(x, 11))];
}
// Without a card the site at the screen's edge is the window's own: it stays
// from one sequence to the next and changes by a fade where something changes.
function edgeSet(run, now) {
  const st = run.sc, old = st.set;
  const gone = (el) => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  if (!now) { if (old) { st.set = null; gone(old.el); } return; }
  const L = layout("bottom", innerWidth, 200, now.P), data = siteData(now.ctx, now.P, now.scene, L), html = siteHtml(L, data, now.P);
  if (!old) {
    const el = run.actor(sprites().sand, "set");
    el.dataset.sfFixed = "";
    el.fr.innerHTML = "";
    el.style.cssText += ";width:0;height:0";
    run.atEnd(() => st.set && gone(st.set.el));
    st.set = { el };
  }
  const { el } = st.set;
  el.style.transform = `translate(0px,${innerHeight - 4 - LANE + 2}px)`;
  el.dataset.scScene = now.scene;
  if (st.set.html === html) return;
  st.set.html = html;
  const was = st.set.layer, layer = document.createElement("div");
  layer.style.cssText = "position:absolute;left:0;bottom:0;width:0;height:0";
  layer.innerHTML = html;
  el.append(layer);
  st.set.layer = layer;
  enliven(run, layer, now.P);
  run.fx(layer, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 }).finished.then(() => was && was.remove(), () => was && was.remove());
}
async function play(run, ctx) {
  const S = sprites(), P = planOf(ctx);
  const D = diaryOf(run, "santaCruz", {});
  const slot = slotOf(ctx), n = D.st[slot] || 0, scene = pickScene(ctx, n);
  if (!(await run.settle(1500))) return;
  const card = stageCard(run);
  diaryMark(D, slot, n + 1);
  const st = run.sc;
  let geo = null;
  if (card) {
    geo = geometry(card, P);
    const { L, ox } = geo, data = { ...siteData(ctx, P, scene, L), L, P, ox };
    if (st.d && st.d.data && st.el === st.on) {
      Object.assign(st.d.data, data);
      DECOR.redraw(st.d);
    } else {
      st.on = st.el;
      st.d = run.decorate({
        id: "santacruz", zone: "top-left", inset: 0, sink: 0, slide: false, w: Math.round(card.width), h: Math.max(40, Math.min(L.H + 42 + LANE, Math.floor(card.room) - 2)),
        pick: (cards) => cards.filter((c) => c.el === st.el),
        draw: (box) => {
          const d = box.data;
          box.el.innerHTML = `<div data-sc-scene="${d.scene}" style="position:absolute;left:${d.ox}px;bottom:${LANE}px;width:${d.L.W}px;height:0">${siteHtml(d.L, d, d.P)}</div>`;
          enliven(run, box.el, d.P);
          const lamp = d.night && box.el.querySelector('[data-sc="lamp"] > div');
          if (lamp) run.glow(lamp, 26, S.lamp.w / 2, S.lamp.h / 2);
        },
        grow: fadeIn, leave: fadeOut, data,
      });
    }
  }
  const o = { side: 1, legs: null };
  if (card) {
    const y = card.top - (card.cap ? 2 : 0);
    o.legs = [{ c: card, x0: card.l + 14, x1: card.r - 14, y }];
  }
  edgeSet(run, card ? null : { ctx, P, scene });
  await castPass(run, o, async (C, legs) => {
    const L = legs ? geo.L : layout("bottom", innerWidth, 200, P);
    const X = {
      run, ctx, P, C, S, L,
      x0: legs ? card.l + geo.ox : 0,
      y: (legs ? o.legs[0].y : innerHeight - 4) - LANE,
      blocks: blocksOf(L, scene, P),
      left: legs ? 14 - geo.ox : -6,
      right: legs ? Math.round(card.width) - geo.ox - 14 : Math.min(innerWidth - 12, 380),
      art: (key, make) => art(key, make),
    };
    const K = crewOf(X);
    // fog over the top of the building, in front of the one who climbs into it
    const doScene = SCENES[scene](X, K);
    if (legs && P.fog && scene === "raise") {
      const fog = K.thing("fog", fogArt(L));
      fog.el.fr.style.opacity = "0.86";
      K.place(fog, L.Cx - 8, L.H - 14, 1);
      run.fx(fog.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, fill: "forwards" });
    }
    await doScene;
  });
}

defineSeason({
  id: "dia-de-la-santa-cruz-mx",
  name: "Día de la Santa Cruz",
  since: "0.3.7",
  aka: ["Día del Albañil"],
  cultures: ["mexico"],
  date: DATE.fixed(5, 3),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: { part: "day", decor: { name: "the building site", id: "santacruz", min: 1 } },
  internals: { ART, SC_POSES, SC_CAST, CROSSES, SCENES, sceneOf, pickScene, planOf, layout, wayOf, LANE },
});
