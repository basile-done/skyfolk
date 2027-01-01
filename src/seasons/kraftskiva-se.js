// kraftskiva-se: the first Wednesday of August (friends in paper hats and bibs round a dish of red crayfish under dill on a long table in a garden; the table is measured in the small hours, the cook brings dill, the dish is filled, they eat and sing, and one falls asleep)
//
// The garden, the four guests and the canopy are the show's own. Nothing moves
// in the pot or the dish, glasses stand and nobody lifts one, there is no
// lantern and no umbrella (hands hold crayfish: a canopy stands over the table
// when it is wet). With no card for it three walk in file along the bottom.

// ---- art
const KS_PAL = {
  ...PAL,
  P: "#fbfbf7", q: "#8fa0bd", G: "#9bd14f", E: "#2f7a33", R: "#e5372a", D: "#8f1a14", j: "#f0825a",
  H: "#7a4a2e", Z: "#c4c7cf", z: "#8b8f9b", F: "#eec55c", f: "#b8892f", L: "#3f9150", B: "#4f74c9", J: "#444654",
  V: "#dfe3ec", Y: "#f3bd22", W: "#a4703f", T: "#f4efe0", t: "#d5ccb5", c: "#f4d35e", M: "#b5362d",
  1: "#77528a", 2: "#4a5d80", 3: "#3d716c", 4: "#a6473c",
};
const KW = 30, KH = 28, KC = 15; // a figure's grid and its middle column
const FOLK = {
  cook: { skin: "s", hair: "Z", style: "curls", top: "L", dress: true, coat: "1", strong: true, half: 5 },
  exact: { skin: "s", hair: "a", style: "part", top: "V", bottom: "J", coat: "2", glasses: true, shirt: true, half: 4 },
  happy: { skin: "H", hair: "k", style: "short", top: "Y", bottom: "u", coat: "3", laugh: true, half: 7 },
  new: { skin: "s", hair: "F", style: "plait", top: "B", dress: true, coat: "4", half: 5 },
};
// A crayfish (cooked: it never moves), its halves, a dill crown, a bunch.
const CRAY = ["RR...RR", "R.....R", ".D...D.", "..RRR..", ".DRRRD.", "..DRD..", ".RRRRR."];
const CLAWS = ["RR...RR", "R.....R", ".D...D.", "..RRR.."];
const TAIL = [".DRRRD.", "..DRD..", ".RRRRR."];
const CLAW = ["R..R", "RR.R", "RRRR", ".DD.", ".D.."];
const CROWN = [".y.G.y.", "GGyGyGG", "yGEGEGy", "..EEE..", "...E...", "...E..."];
const BUNCH = [".y.G.y.G.y.", "GGyGGyGGyGG", "yGEGyGEGyGy", ".GGEGGGEGG.", "..E.E.E.E..", "...EEEEE...", "....EEE....", "....EEE....", "....E.E...."];
// The pointed paper hat, one shape worn, in the hand and flying: half widths from the tip down.
const CONE = [0, 1, 1, 2, 3, 3, 4];
const RED_ON_HAT = { 3: [-1, 1], 4: [-1, 0, 1], 5: [0] };
const coneRow = (P, x, y, r, edge) => {
  const w = CONE[r];
  for (let i = -w; i <= w; i++) P(x + i, y, r === CONE.length - 1 ? "q" : (RED_ON_HAT[r] || []).includes(i) ? "R" : "P");
  if (edge) { P(x - w - 1, y, "k"); P(x + w + 1, y, "k"); if (!r) P(x, y - 1, "k"); }
};
const coneRows = (edge) => {
  const g = Array.from({ length: CONE.length + (edge ? 1 : 0) }, () => Array(edge ? 11 : 9).fill("."));
  CONE.forEach((_, r) => coneRow((x, y, ch) => { g[y][x] = ch; }, edge ? 5 : 4, r + (edge ? 1 : 0), r, edge));
  return g.map((row) => row.join(""));
};
const HAND_HAT = coneRows(true);
const RULE_FOLDED = ["ykyyk", "kyyky", "yykyy"];
const SPOON_FISH = ["R.R..", "RRRRD", ".D.D."];
const DISH_SMALL = ["....G..G....", "...GGGGGG...", ".R.RRERRR.R.", "RRDRRRDRRDRR", "qPPPPPPPPPPq", ".qqqqqqqqqq."];
const ITEMS = { cray: CRAY, claws: CLAWS, tail: TAIL, claw: CLAW, crown: CROWN, bunch: BUNCH, hat: HAND_HAT, rule: RULE_FOLDED, spoonfish: SPOON_FISH, dish: DISH_SMALL };

// ---- poses: what a figure does, the same for all four
const REST_L = [-6, 17, -6, 18], REST_R = [5, 17, 5, 18];
const mirrorArm = ([ex, ey, hx, hy]) => [-ex - 1, ey, -hx - 1, hy];
const POSES = {};
const NAMES = [];
const pose = (name, o) => { POSES[name] = o; NAMES.push(name); };
const front = (name, o = {}) => pose(name, { v: "f", L: REST_L, R: REST_R, items: [], ...o });
const side = (name, o = {}) => pose(name, { v: "s", R: [1, 17, 2, 19], items: [], ...o });
// walks, four frames each, in a row
const walks = (name, o) => { for (let i = 0; i < 4; i++) side(name + i, { leg: i, ...o, R: o.R || [[1, 17, 3, 18], [0, 17, 1, 19], [-1, 17, -3, 18], [0, 17, 1, 19]][i] }); };
walks("walk", {});
side("still");
front("stand");
front("reach", { R: [8, 16, 11, 17] });
front("reachC", { R: [8, 16, 11, 17], items: [["cray", 8, 13]] });
front("tuck", { R: [8, 18, 11, 19] });
front("hold", { L: [-8, 18, -5, 19], R: [7, 18, 4, 19], items: [["cray", -4, 17]] });
front("lookL", { h: [-2, 1], L: [-10, 15, -9, 12], R: [3, 17, -3, 13], items: [["cray", -10, 8]] });
front("lookR", { h: [2, 1], L: [-4, 17, 2, 13], R: [9, 15, 8, 12], items: [["cray", 3, 8]] });
front("twist", { mouth: "o", L: [-9, 15, -10, 15], R: [8, 15, 9, 15], items: [["claws", -13, 12], ["tail", 6, 13]] });
front("bite", { h: [0, 1], mouth: "n", L: [-8, 17, -6, 18], R: [6, 15, 2, 13], items: [["tail", -1, 11], ["claws", -10, 15]] });
front("chew", { mouth: "o", L: [-8, 17, -6, 18], R: [6, 17, 4, 16], items: [["tail", 2, 14], ["claws", -10, 15]] });
front("wow", { h: [0, -1], eyes: "w", mouth: "o", L: [-9, 15, -9, 13], R: [8, 15, 8, 13], items: [["claws", -12, 9], ["tail", 5, 11]] });
front("low", { h: [0, 1], R: [6, 18, 1, 19], items: [["claw", -1, 15]] });
front("lay", { h: [0, 1], R: [6, 18, 1, 19] });
front("singA", { mouth: "l", L: [-7, 17, -5, 18], R: [6, 17, 4, 18] });
front("singB", { mouth: "n", h: [0, 1], L: [-7, 17, -5, 18], R: [6, 17, 4, 18] });
front("beatU", { mouth: "l", R: [9, 12, 10, 7], items: [["claw", 8, 2]] });
front("beatD", { mouth: "n", R: [9, 16, 10, 16], items: [["claw", 8, 11]] });
for (const s of [2, 4]) front(`slide${s}`, { mouth: "l", slide: s, R: [9, 12, 10, 7], items: [["claw", 8, 2]] });
front("blindU", { mouth: "l", slide: 4, R: [9, 12, 10, 7], items: [["claw", 8, 2]] });
front("blindD", { mouth: "n", slide: 4, R: [9, 16, 10, 16], items: [["claw", 8, 11]] });
front("hatHold", { R: [10, 12, 6, 5] });
front("hatC", { R: [10, 12, 6, 5], L: [-8, 18, -4, 19], items: [["cray", -6, 16]] });
front("hatSing", { mouth: "l", R: [10, 12, 6, 5] });
front("hatLook", { h: [-1, 1], R: [10, 12, 6, 5], L: [-10, 15, -8, 12], items: [["cray", -10, 8]] });
front("fanA", { noHat: true, R: [10, 14, 8, 11], items: [["hat", 4, 2]] });
front("fanB", { noHat: true, R: [11, 16, 11, 15], items: [["hat", 6, 7]] });
front("yawn", { h: [0, -1], eyes: "x", mouth: "o", L: [-10, 12, -10, 7], R: [9, 12, 9, 7] });
front("doze", { h: [1, 3], eyes: "x", L: [-9, 18, -3, 18], R: [8, 18, 2, 19] });
front("sleepSlip", { h: [2, 7], eyes: "x", L: [-9, 18, 1, 19], R: [9, 18, -2, 18], slip: true });
front("sleep", { h: [2, 7], eyes: "x", L: [-9, 18, 1, 19], R: [9, 18, -2, 18] });
front("reachHi", { h: [1, 0], R: [8, 13, 12, 12] });
front("holdUp", { mouth: "l", R: [8, 11, 9, 6], items: [["cray", 6, 0]] });
// with the dill: the cook's bunch, the new one's three crowns
walks("bunch", { R: [3, 17, 6, 15], items: [["bunch", 3, 7]] });
side("bunchStill", { R: [3, 17, 6, 15], items: [["bunch", 3, 7]] });
side("smell", { eyes: "x", h: [1, 1], R: [3, 17, 6, 14], items: [["bunch", 4, 6]] });
side("draw", { eyes: "x", mouth: "o", h: [-3, -1], R: [4, 17, 8, 14], items: [["bunch", 5, 6]] });
side("sneeze", { eyes: "x", mouth: "o", h: [3, 3], R: [3, 18, 6, 17], items: [["bunch", 4, 9]] });
walks("crowns", { R: [3, 17, 6, 14], items: [["crown", 3, 7], ["crown", 7, 8], ["crown", 5, 5]] });
[[3, "crowns3"], [2, "crowns2"], [1, "crowns1"]].forEach(([n, name]) => front(name, {
  R: [8, 15, 10, 13], L: [-6, 17, -5, 18], items: [["crown", 7, 8], ["crown", 9, 6], ["crown", 5, 5]].slice(0, n),
}));
// the folding rule
walks("rule", { R: [2, 17, 5, 17], items: [["rule", 4, 15]] });
side("ruleStill", { R: [2, 17, 5, 17], items: [["rule", 4, 15]] });
front("measure", { h: [1, 2], L: [-8, 18, -8, 19] });
front("pocket", { R: [7, 18, 4, 21] });
front("writeA", { h: [-1, 2], L: [-7, 18, -3, 16], R: [6, 18, 2, 13], write: 1 });
front("writeB", { h: [-1, 2], L: [-7, 18, -3, 16], R: [6, 18, 1, 15], write: 2 });
// the spoon: down into the pot, along with a crayfish on it, tipped over the dish
side("dip", { h: [2, 2], R: [4, 17, 8, 19], spoon: [12, 23] });
side("lifted", { h: [1, 0], R: [4, 16, 7, 15], spoon: [12, 14], items: [["spoonfish", 11, 11]] });
walks("spoon", { R: [3, 16, 6, 14], spoon: [11, 11], items: [["spoonfish", 9, 8]] });
walks("spoonback", { R: [2, 17, 5, 17], spoon: [10, 16] });
side("over", { h: [1, 1], R: [5, 15, 8, 12], spoon: [12, 11], items: [["spoonfish", 10, 8]] });
side("tip", { h: [1, 1], R: [5, 15, 8, 11], spoon: [12, 13] });
// the plates
walks("plates", { R: [3, 17, 6, 17] });
side("platesStill", { R: [3, 17, 6, 17] });
side("stoop", { h: [3, 3], eyes: "x", R: [4, 18, 6, 19] });
// the walk along the bottom with the dish
walks("carry", { R: [3, 17, 8, 17], items: [["dish", 4, 11]] });
side("carryStill", { R: [3, 17, 8, 17], items: [["dish", 4, 11]] });

// One figure. o: who's FOLK entry, p a pose, w: { coat, mitt, rolled, bib, apron }.
function ksFigure(o, p, w) {
  const g = grid(KW, KH), [P, H, V] = pen(g), sk = o.skin, C = KC;
  const [dx, dy] = p.h || [0, 0], isSide = p.v === "s", half = isSide ? (o.half > 5 ? 4 : 3) : o.half;
  const top = w.coat ? o.coat : o.top, bare = !w.coat && (w.rolled || o.strong);
  // legs and skirt
  const leg = p.leg == null ? -1 : p.leg;
  const feet = isSide ? [[-4, 3], [-1, 0], [3, -4], [0, -1]][leg < 0 ? 1 : leg] : [-3, 1];
  feet.forEach((fx, i) => {
    for (let y = 21; y <= 26; y++) {
      const k = isSide ? Math.round((fx + 1) * ((y - 20) / 7)) - 1 : fx;
      H(C + k, C + k + 1, y, o.dress ? sk : o.bottom);
    }
    const k = isSide ? fx - 1 : fx;
    H(C + k - (isSide || i ? 0 : 1), C + k + 1 + (isSide || i ? 1 : 0), 27, "k");
  });
  if (o.dress) for (let y = 19; y <= 24; y++) H(C - half - (y > 21 ? 1 : 0), C + half - 1 + (y > 21 ? 1 : 0), y, w.coat && y < 23 ? o.coat : o.top);
  else H(C - half + 1, C + half - 2, 21, o.bottom);
  // torso
  H(C - half + 1, C + half - 2, 13, top);
  for (let y = 14; y <= 20; y++) H(C - half, C + half - 1, y, top);
  if (o.shirt && !w.coat) for (let y = 14; y <= 20; y += 2) P(isSide ? C + 2 : C, y, "z");
  if (w.apron) for (let y = 17; y <= 24; y++) { H(C - (isSide ? 0 : 4), C + 3, y, "P"); P(C + 3, y, "q"); if (!isSide) P(C - 4, y, "q"); }
  // the bib, a red crayfish on it
  if (w.bib) {
    if (isSide) { for (let y = 14; y <= 18; y++) { H(C + 1, C + half - 1, y, "P"); P(C + half, y, "q"); } P(C + 2, 15, "R"); P(C + 2, 16, "R"); }
    else {
      H(C - 2, C + 1, 13, "P");
      for (let y = 14; y <= 19; y++) { H(C - 4, C + 3, y, "P"); P(C - 5 < C - half ? C - 4 : C - 5, y, "q"); P(C + 4 > C + half - 1 ? C + 3 : C + 4, y, "q"); }
      H(C - 4, C + 3, 20, "q");
      P(C - 2, 14, "R"); P(C + 1, 14, "R"); H(C - 1, C, 15, "R"); P(C - 1, 16, "D"); P(C, 16, "D");
    }
  }
  // the head
  const hx = C + dx, big = o.half > 6, x0 = isSide ? hx - 3 : hx - (big ? 5 : 4), x1 = isSide ? hx + 3 : hx + (big ? 4 : 3), Y = (y) => y + dy;
  H(x0 + 1, x1 - 1, Y(6), sk);
  for (let y = 7; y <= 11; y++) H(x0, x1, Y(y), sk);
  H(x0 + 1, x1 - 1, Y(12), sk);
  const hr = o.hair;
  H(x0 + 1, x1 - 1, Y(6), hr); H(x0, x1, Y(7), hr);
  if (isSide) { for (let y = 8; y <= 10; y++) H(x0, x0 + (y < 10 ? 2 : 1), Y(y), hr); }
  else { for (const y of [8, 9]) { P(x0, Y(y), hr); P(x1, Y(y), hr); } }
  if (o.style === "curls") {
    for (const [a, b] of [[x0 - 1, 7], [x0 - 1, 9], [x0 - 1, 11], [x0, 12], [x0 + 2, 5], [x0 + 5, 5], [x0, 6]]) { P(a, Y(b), hr); P(a + 1, Y(b), "z"); P(a, Y(b + 1), "z"); }
    if (!isSide) for (const [a, b] of [[x1 + 1, 7], [x1 + 1, 9], [x1 + 1, 11], [x1, 12], [x1, 6]]) { P(a, Y(b), hr); P(a - 1, Y(b), "z"); P(a, Y(b + 1), "z"); }
  }
  if (o.style === "part") { H(x0 + 1, x1 - 1, Y(5), hr); P(x0 + 2, Y(5), sk); P(x0 + 2, Y(6), sk); }
  if (o.style === "plait") {
    for (let y = 9; y <= 17; y++) { const a = isSide ? x0 - 1 : x1 + (y > 11 ? 0 : 1); P(a, Y(y), y % 2 ? hr : "f"); P(a + 1, Y(y), y % 2 ? "f" : hr); }
  }
  if (isSide) {
    P(x1 + 1, Y(10), sk);
    if (p.eyes === "x") H(x1 - 2, x1 - 1, Y(9), "k"); else P(x1 - 1, Y(9), "k");
    if (o.glasses) { P(x1, Y(9), "z"); P(x1 - 2, Y(9), "z"); H(x1 - 4, x1 - 3, Y(9), "z"); P(x1 - 1, Y(8), "z"); }
    if (p.mouth === "o" || p.mouth === "l") { H(x1 - 1, x1, Y(11), "k"); P(x1, Y(12), "d"); } else P(x1, Y(11), "d");
    if (o.laugh) H(x1 - 2, x1, Y(11), "k");
  } else {
    const l = hx - (big ? 3 : 2), r = hx + (big ? 2 : 1), dark = sk === "H";
    const grin = o.laugh && p.mouth !== "n" && p.eyes !== "w" && p.eyes !== "x";
    if (p.eyes === "x") { H(l - 1, l, Y(9), "k"); H(r, r + 1, Y(9), "k"); }
    else if (p.eyes === "w") { for (const a of [l - 1, r]) { H(a, a + 1, Y(8), "n"); P(a, Y(9), "n"); P(a + 1, Y(9), "k"); P(a, Y(10), "k"); P(a + 1, Y(10), "n"); H(a, a + 1, Y(6), "k"); } }
    else { P(l, Y(9), "k"); P(r, Y(9), "k"); if (dark) { P(l + 1, Y(9), "n"); P(r - 1, Y(9), "n"); P(l, Y(8), "k"); P(r, Y(8), "k"); } }
    if (o.glasses) { for (const a of [l, r]) { P(a - 1, Y(9), "q"); P(a + 1, Y(9), "q"); P(a, Y(8), "z"); P(a, Y(10), "q"); } }
    const m = dark ? "k" : "d";
    if (grin) {
      // corners turned up, a row of teeth, the mouth open under them (wider when he sings)
      P(hx - 3, Y(10), "n"); P(hx + 2, Y(10), "n");
      H(hx - 2, hx + 1, Y(11), "n");
      H(hx - 1, hx, Y(12), "d");
      if (p.mouth === "l") { H(hx - 2, hx + 1, Y(12), "d"); H(hx - 1, hx, Y(11), "k"); }
    } else if (p.mouth === "o") { H(hx - 1, hx, Y(11), "k"); H(hx - 1, hx, Y(12), m); }
    else if (p.mouth === "l") { H(hx - 2, hx + 1, Y(11), "k"); H(hx - 1, hx, Y(12), "d"); }
    else H(hx - 1, hx, Y(11), m);
  }
  // arms
  const arm = (shx, [ex, ey, ax, ay]) => {
    const sh = [shx, 14], el = [C + ex, ey], hd = [C + ax, ay];
    for (const o1 of [0, 1]) {
      line(g, sh[0] + o1, sh[1], el[0] + o1, el[1], w.coat ? o.coat : o.top);
      line(g, el[0] + o1, el[1], hd[0] + o1, hd[1], bare ? sk : w.coat ? o.coat : o.top);
    }
  };
  if (isSide) arm(C - 1, p.R);
  else { arm(C - half - 1, p.L); arm(C + half - 1, p.R); }
  // the spoon
  if (p.spoon) {
    const [sx, sy] = p.spoon;
    line(g, C + p.R[2], p.R[3], C + sx, sy, "z");
    H(C + sx - 1, C + sx + 3, sy, "z"); H(C + sx, C + sx + 2, sy + 1, "Z"); P(C + sx + 1, sy + 1, "k");
  }
  for (const [name, ix, iy] of p.items) {
    const it = ITEMS[name];
    it.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") P(C + ix + i, iy + j, ch); }));
  }
  // hands last, over what they hold
  const hand = (ax, ay) => {
    const a = C + ax, c = w.mitt ? "M" : sk;
    H(a, a + 1, ay, c); H(a, a + 1, ay + 1, c);
    if (w.mitt) P(a + (ax < 0 ? 0 : 1), ay - 1, sk);
  };
  if (isSide) hand(p.R[2], p.R[3]); else { hand(p.L[2], p.L[3]); hand(p.R[2], p.R[3]); }
  if (p.write) {
    // the palm held up, the number growing on it, the pencil from the other hand down to it
    H(C + p.L[2] - 1, C + p.L[2] + 2, p.L[3], sk); H(C + p.L[2] - 1, C + p.L[2] + 2, p.L[3] + 1, sk);
    P(C + p.L[2], p.L[3], "k"); if (p.write > 1) { P(C + p.L[2] + 1, p.L[3] + 1, "k"); P(C + p.L[2] - 1, p.L[3] + 1, "k"); }
    line(g, C + p.R[2], p.R[3] + 1, C + p.L[2] + 1, p.L[3] - 1, "a");
  }
  return out(g);
}
// The pointed paper hat of one pose, on the figure's outlined grid.
function ksHat(p, lean, snow) {
  const g = grid(KW + 2, KH + 2), [P, H] = pen(g);
  if (p.noHat) return g;
  const [dx, dy] = p.h || [0, 0], down = p.slide || 0;
  CONE.forEach((w, r) => {
    const y = 1 + r + dy + down, x = 1 + KC + dx + (lean ? Math.round((6 - r) / 2) : 0) + (p.slip ? Math.round((6 - r) * 0.9) : 0);
    coneRow(P, x, y, r, true);
    if (snow && r < 2) H(x - w, x + w, y, "g");
  });
  return g;
}
// The snow on a walker's shoulders (no canopy along the bottom).
const ksShoulders = (p) => { const g = grid(KW + 2, KH + 2), [, H] = pen(g); H(KC - 3, KC + 3, 14, "n"); H(KC - 3, KC + 3, 15, "q"); return g; };

const OUTFITS = { plain: {}, coat: { coat: true }, mitt: { coat: true, mitt: true }, rolled: { rolled: true } };
const sheetOf = (who, outfit, extra = {}) => NAMES.map((n) => ksFigure(FOLK[who], POSES[n], { ...OUTFITS[outfit], ...extra }));

// ---- things
// The table: a, laid or bare; flags: how they stand (0 up, 1 to one side, 2 flat); party: the left flag
// stands at the right end instead, clear of the row of claws and the heaps.
function ksTable(w, laid, flags, party) {
  const g = grid(w, 16), [P, H, V] = pen(g), mid = w >> 1;
  if (!laid) {
    H(0, w - 1, 8, "W"); H(0, w - 1, 9, "a");
    for (const x of [3, mid - 1, w - 5]) for (let y = 10; y <= 15; y++) H(x, x + 1, y, "a");
    H(4, w - 4, 13, "W");
    return out(g);
  }
  H(0, w - 1, 8, "P"); H(0, w - 1, 9, "T");
  for (let y = 10; y <= 13; y++) H(1, w - 2, y, "T");
  for (let x = 6; x < w - 3; x += 9) V(x, 10, 13, "t");
  H(1, w - 2, 13, "t");
  for (const x of [4, w - 6]) for (let y = 14; y <= 15; y++) H(x, x + 1, y, "a");
  const glass = (x) => { for (let y = 4; y <= 7; y++) { P(x, y, "q"); P(x + 2, y, "q"); P(x + 1, y, y > 5 ? "g" : "n"); } };
  const bread = (x) => { for (let y = 5; y <= 7; y++) { H(x, x + 6, y, y % 2 ? "l" : "b"); } P(x + 2, 5, "b"); P(x + 5, 7, "b"); };
  const cheese = (x) => { H(x + 4, x + 5, 4, "c"); H(x + 2, x + 5, 5, "c"); H(x, x + 5, 6, "c"); H(x, x + 5, 7, "y"); P(x + 4, 6, "y"); };
  const flag = (x) => {
    if (flags === 2) { H(x, x + 6, 7, "a"); H(x + 1, x + 6, 5, "u"); H(x + 1, x + 6, 6, "y"); P(x + 3, 5, "y"); return; }
    V(x, 1, 7, "a");
    for (let y = 1; y < 6; y++) for (let i = 1; i <= 6; i++) P(x + i, y + (flags === 1 && i > 3 ? 1 : 0), y === 3 || i === 3 ? "y" : "u");
  };
  const at = w > 100 ? [mid - 34, mid + 28, mid - 45, mid + 37] : [mid - 26, mid + 17, mid - 37, mid + 33];
  if (party) at[0] = w - 7; // the left one moves to the far end: the row of claws has its place
  flag(at[0]); flag(at[1]);
  bread(2); cheese(w - (party ? 16 : 8)); glass(at[2]); glass(at[3]);
  return out(g);
}
// The dish: n crayfish of the heap, d dill crowns, hang: the claw over the edge.
const HEAP = [[1, 9], [9, 9], [17, 9], [5, 9], [13, 9], [3, 7], [15, 7], [9, 7], [6, 5], [13, 5], [10, 4], [8, 3]];
const MINI = ["R.R....", "RRRDRR.", ".DRRRRD", "..D.D.."];
function ksDish(n, d, hang, lean) {
  const g = grid(28, 16), [P, H] = pen(g);
  H(1, 26, 12, "P"); H(0, 27, 13, "P"); H(2, 25, 14, "q"); P(0, 12, "q"); P(27, 12, "q");
  const list = n === -1 ? [[3, 9], [15, 9], [10, 9]] : HEAP.slice(0, n);
  list.forEach(([x, y], i) => MINI.forEach((row, j) => [...(i % 2 ? [...row].reverse() : [...row])].forEach((ch, k) => { if (ch !== ".") P(x + 1 + k, y + j, ch); })));
  if (n >= 3) for (const [x, y, flip] of [[0, 7, false], [23, 7, true]]) ["R.R.", "RRR.", ".DR.", "..RR"].forEach((row, j) => [...(flip ? [...row].reverse() : [...row])].forEach((ch, k) => { if (ch !== ".") P(x + 1 + k, y + j, ch); }));
  const topAt = (x) => { for (let y = 0; y < 16; y++) if (g[y][x] !== ".") return y; return 12; };
  const spots = [[2, 0], [18, 0], [10, 0]].slice(0, d);
  spots.map(([x]) => [x, Math.max(0, topAt(x + 3) - 4)]).forEach(([x, y]) => CROWN.forEach((row, j) => [...row].forEach((ch, k) => { if (ch !== ".") P(x + k + (lean && j < 2 ? 2 : 0), y + j, ch); })));
  if (hang) { H(24, 27, 11, "R"); P(27, 12, "R"); P(27, 13, "R"); P(26, 14, "R"); P(27, 14, "R"); P(27, 15, "D"); P(25, 15, "D"); P(26, 15, "R"); }
  return out(g);
}
const DISH_FRAMES = [
  [0, 0], [3, 0], [7, 0], [12, 0], [12, 1], [12, 2], [12, 3, true], [12, 3], // empty; filled; dilled; the claw over, tucked in
  [12, 3], [9, 3], [7, 3], [5, 2], [-1, 1], // the heap as it is eaten: levels 4 down to 0
];
const D_FULL = 3, D_HANG = 6, D_TUCKED = 7;
const dishAt = (level) => 12 - level; // level 4 full … 0 a few
// A plate: 0 bare, 1-3 a heap of shells, 4-7 the exact one's claws in a row by size, 8 the biggest heap of all.
// The empty claws he lays out, the largest first: two jaws, the palm, the wrist; a gap between two.
const ROW = [
  ["..RR...", ".RR....", "RR....R", "RR...RR", "RjR..RR", "RjRRRRR", ".RRRRR.", "..DD...", "..DD..."],
  [".RR..", "RR...", "R...R", "Rj.RR", "RRRRR", ".DD.."],
  ["R...", "R..R", "RR.R", "RRR.", ".D.."],
  ["R.R", "RRR", ".D."],
];
const PW = 27; // a plate's grid: wide enough for the row of claws, two pixels between them
function ksPlate(f) {
  const g = grid(PW, 12), [P, H] = pen(g), row = f >= 4 && f <= 7;
  const [a0, a1] = row ? [1, PW - 2] : [5, 20]; // the rim
  H(a0, a1, 9, "P"); H(a0 + 1, a1 - 1, 10, "q"); P(a0 - 1, 9, "q"); P(a1 + 1, 9, "q");
  const shells = (rows) => rows.forEach(([a, b], i) => { for (let x = a; x <= b; x++) P(x + 4, 8 - i, (x + i * 2) % 5 === 0 ? "D" : (x + i) % 3 === 0 ? "j" : "R"); });
  if (f === 1) shells([[6, 11], [8, 9]]);
  if (f === 2) shells([[4, 13], [5, 12], [8, 10]]);
  if (f === 3) shells([[3, 14], [4, 13], [5, 12], [7, 10], [8, 9]]);
  if (f === 8) shells([[1, 16], [1, 16], [2, 15], [3, 14], [4, 13], [5, 12], [6, 10], [8, 9]]);
  if (row) ROW.slice(0, f - 3).forEach((claw, i) => claw.forEach((line_, j) => [...line_].forEach((ch, k) => { if (ch !== ".") P([1, 10, 17, 23][i] + k, 9 - claw.length + j, ch); })));
  // a dark edge round a heap and the rim; under the rim alone where the claws are, so that the gaps stay open
  const bare = (x, y) => (g[y] && g[y][x] !== undefined ? g[y][x] === "." : false);
  const full = (x, y) => !!g[y] && g[y][x] !== undefined && g[y][x] !== "." && g[y][x] !== "k";
  for (let y = 0; y < 12; y++) for (let x = 0; x < PW; x++) {
    if (bare(x, y) && (!row || y > 8) && (full(x - 1, y) || full(x + 1, y) || full(x, y - 1) || full(x, y + 1))) P(x, y, "k");
  }
  return out(g);
}
const PLATES = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(ksPlate);
const stackSheet = [1, 2, 3].map((n) => { const g = grid(14, 7), [P, H] = pen(g); for (let i = 0; i < n; i++) { const y = 5 - i * 2; H(1, 12, y, "P"); H(2, 11, y + 1, "q"); P(0, y, "q"); P(13, y, "q"); } return out(g); });
// The pot with its two handles; the round lid stands beside it, apart, its knob in the middle.
const POT = (() => {
  const g = grid(24, 7), [P, H, V] = pen(g);
  H(11, 20, 0, "Z"); H(12, 19, 1, "k"); for (let y = 2; y <= 6; y++) H(12, 19, y, y === 6 ? "J" : "z"); V(13, 2, 5, "Z");
  for (const x of [9, 21]) { H(x, x + 1, 2, "J"); H(x, x + 1, 4, "J"); V(x === 9 ? 9 : 22, 2, 4, "J"); }
  [1, 2, 3, 3, 3, 2, 1].forEach((w, y) => { H(3 - w, 3 + w, y, "V"); P(3 - w, y, "q"); P(3 + w, y, "q"); if (!y || y === 6) H(3 - w, 3 + w, y, "q"); });
  H(2, 4, 3, "J"); H(2, 4, 2, "k");
  return out(g);
})();
// The canopy: a white roof on four posts; rain drops at its edge; storm: the edge beats.
function ksCanopy(w, f) {
  const g = grid(w, 39), [P, H, V] = pen(g);
  for (const x of [1, 7, w - 9, w - 3]) { V(x, 5, x === 7 || x === w - 9 ? 32 : 38, "q"); V(x + 1, 5, x === 7 || x === w - 9 ? 32 : 38, "Z"); }
  H(5, w - 6, 0, "q"); H(3, w - 4, 1, "P"); H(1, w - 2, 2, "P"); H(0, w - 1, 3, "P"); H(0, w - 1, 4, "q");
  const beat = f >= 2 ? (f % 2 ? 2 : 0) : 0;
  for (let x = 0; x < w - 5; x += 7) { const up = f >= 2 && ((x / 7) % 2 === f % 2) ? 0 : beat; H(x, x + 5, 5 + up, "P"); H(x + 1, x + 4, 6 + up, "P"); H(x + 2, x + 3, 7 + up, "q"); if (up) H(x, x + 5, 4 + up, "P"); }
  for (let x = 3, i = 0; x < w - 3; x += 7, i++) { const y = 9 + ((i * 3 + (f % 2) * 2) % 3); P(x, y, "v"); P(x, y + 1, "u"); }
  return out(g);
}
const BUSH_ROWS = (snow) => {
  const g = grid(18, 15);
  for (let y = 0; y < 15; y++) for (let x = 0; x < 18; x++) {
    const d = Math.min(((x - 6) / 6) ** 2 + ((y - 8) / 7) ** 2, ((x - 11) / 7) ** 2 + ((y - 7) / 7) ** 2, ((x - 9) / 9) ** 2 + ((y - 12) / 4) ** 2);
    if (d <= 1) px(g, x, y, (x * 3 + y * 5) % 7 < 2 ? "G" : (x + y) % 5 === 0 ? "E" : "e");
  }
  if (snow) for (let x = 0; x < 18; x++) for (let y = 0; y < 15; y++) if (g[y][x] !== ".") { px(g, x, y, "n"); px(g, x, y + 1, "n"); px(g, x, y + 2, "q"); break; }
  return out(g);
};
const GRASS = (snow) => (snow ? ["..n......n......n...", ".nnn..n.nnn.n..nnn..", "nnnnnnnnnnnnnnnnnnnn"] : ["..G......G......E...", ".GeG..E.eGe.G..eGe..", "eeEeeeeeeEeeeeeeEeee"]);
const HATTED = coneRows(false);
const RULE = [12, 26, 40].map((n) => { const g = grid(40, 3), [P, H] = pen(g); H(0, n - 1, 0, "y"); H(0, n - 1, 1, "y"); for (let x = 2; x < n; x += 3) P(x, 1, "k"); for (let x = 9; x < n; x += 10) P(x, 0, "a"); return out(g); });
const NOTE = ["..uuu", "..u.u", "..u..", "..u..", "uuu..", "uuu.."];
const BREATH = [["..qqq..", "qqnnnqq", ".qqqqq."]];
const SNEEZE = [["q..vv.", "vv.qv.", "..vv.q", "qv..vv", ".vv.q."]];

const art = (frames, o) => ({ frames, pal: KS_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const WHO = Object.keys(FOLK);
const bodies = {};
for (const who of WHO) for (const outfit of Object.keys(OUTFITS)) {
  bodies[`${who}-${outfit}`] = art(sheetOf(who, outfit, { bib: true }));
  bodies[`${who}-${outfit}-work`] = art(sheetOf(who, outfit, { apron: who === "cook" }));
}
const TW = { wide: 108, narrow: 88 };
const ART = {
  ...bodies,
  hat: over(NAMES.map((n) => ksHat(POSES[n], false, false))),
  hatWind: over(NAMES.map((n) => ksHat(POSES[n], true, false))),
  hatSnow: over(NAMES.map((n) => ksHat(POSES[n], false, true))),
  shoulders: over(NAMES.map((n) => ksShoulders(POSES[n]))),
  ...Object.fromEntries(Object.entries(TW).flatMap(([k, w]) => [
    [`table-${k}`, art([ksTable(w, false, 0), ...[false, true].flatMap((party) => [0, 1, 2].map((fl) => ksTable(w, true, fl, party)))])],
    [`canopy-${k}`, art([0, 1, 2, 3].map((f) => ksCanopy(w + 12, f)))],
  ])),
  dish: art(DISH_FRAMES.map(([n, d, h]) => ksDish(n, d, h, false))),
  dishWind: art(DISH_FRAMES.map(([n, d, h]) => ksDish(n, d, h, true))),
  plate: over(PLATES), stack: art(stackSheet), pot: art([POT]), rule: art(RULE),
  bush: art([BUSH_ROWS(false), BUSH_ROWS(true)]), grass: art([GRASS(false), GRASS(true)]), hatOff: art([HATTED]),
  claw: art([CLAW]), note: art([NOTE]), breath: over(BREATH), sneeze: over(SNEEZE),
};
const sprites = lazyArt(ART);
const F = Object.fromEntries(NAMES.map((n, i) => [n, i]));

// ---- the story's choices (pure; the unit tests check it)
const SCENES = ["quiet", "dill", "lay", "party", "clear"];
// The scenes of a time of day, in order, the one that opens first; night: three parties, then clear.
function sceneOf(ctx) {
  if (smallHours(ctx)) return ["quiet"];
  if (ctx.phase === "dawn" || ctx.phase === "morning") return ["dill"];
  if (ctx.phase === "afternoon") return ctx.lastPhase === "afternoon" ? ["lay", "party"] : ["lay"];
  if (ctx.phase === "night") return ["party", "party", "party", "clear"];
  return ["party"];
}
// The n-th sequence (0, 1, …) of this time of day: the last light takes turns, the night ends on clear.
function sceneAt(ctx, n) {
  const list = sceneOf(ctx);
  return ctx.phase === "night" ? list[Math.min(n, list.length - 1)] : list[n % list.length];
}
// The heap (4 full … 0 a few) as a party starts: full at dusk, half at the start of the night, a step lower each party.
const heapAt = (ctx, n) => (ctx.phase === "night" ? Math.max(0, 2 - n) : ctx.phase === "dusk" ? Math.max(0, 4 - n) : 4);
function planOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", snow = f === "snow", cold = ctx.band === "freezing";
  const hot = Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot";
  return {
    canopy: wet || snow, storm: f === "storm", snow, fog: f === "fog",
    wind: !wet && !snow && windOf(ctx) >= 2,
    hot, breath: cold,
    outfit: cold ? "mitt" : snow ? "coat" : hot ? "rolled" : "plain",
  };
}
// The stage on a card w px wide (pure): null when it is too narrow; offsets in px from the card's middle.
function stageOn(w) {
  if (w < 200) return null;
  return w >= 280
    ? { size: "wide", half: 108, dish: 0, at: { cook: -92, exact: -42, new: 42, happy: 84 }, row: -54, pot: -126, clear: { plates: [-84, -62, -40], new: 36, heap: 58, exact: 76 } }
    : { size: "narrow", half: 88, dish: -16, at: { exact: -62, new: 20, happy: 58 }, row: -68, pot: -88, clear: { plates: [-76, -60, -48], new: 22, heap: 44, exact: 66 } };
}

// ---- the pieces of a scene
const LIFT = 8; // px a guest behind the laid table stands higher, so that hands and crayfish show over it
const show = (X, a, to = 1, ms = 500, delay = 0) => X.C.move(a.el, [{ opacity: +a.el.style.opacity || 0 }, { opacity: to }], ms, "linear", delay);
function thing(X, sp, name, x, y, f = 0, hidden = true) {
  const a = X.C.actor(sp, name);
  X.C.place(a, x, y, 1);
  X.C.pose(a, f, 1);
  if (hidden) a.el.style.opacity = "0";
  X.all.push(a);
  return a;
}
const NEW = { name: "new" };
function person(X, who, x, o = {}) {
  const { C, S, P, run } = X;
  const a = C.actor(S[`${who}-${P.outfit}${o.work ? "-work" : ""}`], who === "new" ? NEW.name : who, { dress: (el) => {
    if (o.hat) run.wear(el, S[P.wind ? "hatWind" : P.snow ? "hatSnow" : "hat"], null, null, "hat");
    if (o.snow && P.snow) run.wear(el, S.shoulders, null, null, "snow");
  } });
  a.el.dataset.outfit = P.outfit;
  C.place(a, x, X.y - (o.lift || 0), 1);
  set(X, a, o.pose || "stand", o.dir || 1);
  a.el.style.opacity = "0";
  X.all.push(a);
  if (P.breath) breathe(X, a);
  return a;
}
function set(X, a, name, dir = a.d) {
  X.C.pose(a, F[name], dir);
  a.el.dataset.pose = name;
}
// Breath at the mouth, in the freezing band.
function breathe(X, a) {
  const { run, S, C } = X;
  const puffOut = () => {
    if (C.done || C.halted || run.dead || !a.el.isConnected) return;
    const at = actorAt(a.el);
    if (at && shown(a.el)) {
      const p = POSES[a.el.dataset.pose] || POSES.stand, [hx, hy] = p.h || [0, 0];
      rise(run, run.stage, S.breath, at.x + at.d * (15 + hx * 2), at.y - 26 + hy * 2, { up: 8, ms: 1200, dx: at.d * 7, cls: "ks-breath" });
    }
    run.later(1500, puffOut);
  };
  run.later(400 + Math.random() * 900, puffOut);
}
// Walk to x in the frames of a walk (name0 … name3), then stand in `stand`.
async function go(X, a, name, x, stand, speed = X.speed, y = a.y) {
  const { C } = X, d = Math.sign(x - a.x) || a.d, x0 = a.x, y0 = a.y, ms = (Math.abs(x - x0) / speed) * 1000;
  C.cycle(a, F[`${name}0`], 4, 480, d);
  a.el.dataset.pose = `${name}1`;
  a.x = x;
  a.y = y;
  const ok = await C.move(a.el, [C.at(a, x0, y0), C.at(a, x, y)], Math.max(1, ms));
  if (ok) set(X, a, stand, d);
  return ok;
}
// Behind the laid table and out again: a walker steps up there (the cloth hides the feet) and down at its end.
async function behind(X, a, name, x, stand, speed) {
  const end = X.at.half - 6, up = X.y - LIFT;
  if (a.y === up && Math.abs(x - X.mid) > end) { if (!(await go(X, a, name, X.mid + Math.sign(x - X.mid) * end, stand, speed))) return false; return go(X, a, name, x, stand, speed, X.y); }
  if (a.y !== up && Math.abs(x - X.mid) < end && Math.abs(a.x - X.mid) > end) { if (!(await go(X, a, name, X.mid + Math.sign(a.x - X.mid) * end, stand, speed))) return false; return go(X, a, name, x, stand, speed, up); }
  return go(X, a, name, x, stand, speed, Math.abs(x - X.mid) < end ? up : X.y);
}
// Somebody comes in: faded in standing at the card's end, then walks to x.
async function enter(X, a, end, name, x, stand) {
  X.C.place(a, end, X.y, Math.sign(x - end) || 1);
  set(X, a, stand, Math.sign(x - end) || 1);
  if (!(await show(X, a, 1, 450))) return false;
  return go(X, a, name, x, stand, Math.max(X.speed, Math.abs(x - end) / 3.5));
}
async function goOff(X, a, end, name) {
  if (!(await go(X, a, name, end, "still", Math.max(X.speed, Math.abs(end - a.x) / 3.5), X.y))) return false;
  return show(X, a, 0, 400);
}
const fadeOutAll = (X, ms = 600) => Promise.all(X.all.map((a) => show(X, a, 0, ms)));
// The dish, the table, the canopy of a scene.
function tableAt(X, laid, party) {
  const { S, P, at } = X;
  const t = thing(X, S[`table-${at.size}`], "table", X.mid, X.y, laid ? (P.storm ? 3 : P.wind ? 2 : 1) + (party ? 3 : 0) : 0);
  t.el.dataset.laid = laid ? "1" : "0";
  t.el.dataset.flags = laid ? (P.storm ? "flat" : P.wind ? "side" : "up") : "";
  return t;
}
function canopy(X) {
  const { S, C, P, at } = X;
  if (!P.canopy) return null;
  const a = thing(X, S[`canopy-${at.size}`], "canopy", X.mid, X.y);
  if (!P.snow) C.cycle(a, P.storm ? 2 : 0, 2, P.storm ? 500 : 700, 1);
  return a;
}
const dishOf = (X, f, dx = X.at.dish) => { const a = thing(X, X.S[X.P.wind ? "dishWind" : "dish"], "dish", X.mid + dx, X.y - 14, f); a.el.dataset.f = f; return a; };
const dishTo = (X, a, f) => { X.C.swap(a, X.S[X.P.wind ? "dishWind" : "dish"]); X.C.pose(a, f, 1); a.el.dataset.f = f; };
const plateAt = (X, dx, f) => { const a = thing(X, X.S.plate, "plate", X.mid + dx, X.y - 14, f); a.el.dataset.f = f; return a; };
const plateTo = (X, a, f) => { X.C.pose(a, f, 1); a.el.dataset.f = f; };

// ---- the scenes
// The small hours: the bare table; the exact one measures it and writes the number on his hand.
async function quiet(X) {
  const { C, S, at, mid } = X;
  const t = tableAt(X, false);
  await $(show(X, t));
  const e = person(X, "exact", X.left, { work: true });
  const x = mid - at.half + 26;
  await $(enter(X, e, X.left, "rule", x, "ruleStill"));
  await $(C.wait(300));
  set(X, e, "measure", 1);
  const r = thing(X, S.rule, "rule", x - 14 + 40, X.y - 12, 0, false);
  for (let i = 0; i < 3; i++) { C.pose(r, i, 1); r.el.dataset.f = i; await $(C.wait(750)); }
  await $(C.wait(1300));
  for (let i = 1; i >= 0; i--) { C.pose(r, i, 1); r.el.dataset.f = i; await $(C.wait(400)); }
  r.el.remove();
  X.all.splice(X.all.indexOf(r), 1);
  set(X, e, "ruleStill", 1);
  await $(C.wait(500));
  set(X, e, "pocket", 1);
  await $(C.wait(500));
  for (let i = 0; i < 8; i++) { set(X, e, i % 2 ? "writeB" : "writeA", 1); await $(C.wait(420)); }
  await $(C.wait(500));
  await $(goOff(X, e, X.left, "walk"));
  await $(C.wait(600));
  return fadeOutAll(X);
}
// Dawn and morning: the cook with dill crowns: she smells them, sneezes, smells again.
async function dill(X) {
  const { C, S, run, at, mid } = X;
  canopy(X);
  const t = tableAt(X, false);
  await $(Promise.all(X.all.map((a) => show(X, a))));
  const c = person(X, "cook", X.left, { work: true });
  C.pose(t, 0, 1);
  t.el.parentNode.appendChild(t.el);
  const x = mid - Math.round(at.half * 0.45);
  await $(enter(X, c, X.left, "bunch", x, "bunchStill"));
  await $(C.wait(700));
  set(X, c, "smell", 1);
  await $(C.wait(2000));
  set(X, c, "draw", 1);
  await $(C.wait(900));
  set(X, c, "sneeze", 1);
  for (const [sx, sy, up] of [[32, -24, 2], [30, -38, 12], [40, -32, 6]]) rise(run, run.stage, S.sneeze, c.x + sx, c.y + sy, { up, ms: 1100, dx: 14, hold: 0.6, cls: "ks-sneeze" });
  await $(C.wait(900));
  set(X, c, "bunchStill", 1);
  await $(C.wait(1100));
  set(X, c, "smell", 1);
  await $(C.wait(2400));
  set(X, c, "bunchStill", 1);
  await $(C.wait(700));
  await $(goOff(X, c, X.right, "bunch"));
  return fadeOutAll(X);
}
// The afternoon: the cook fills the dish from the pot, the new one sets the dill on, the exact one tucks a claw in.
async function lay(X) {
  const { C, at, mid } = X;
  // walkers are made first: the table, made after them, hides their legs
  const c = person(X, "cook", X.left, { work: true }), nw = person(X, "new", X.right, { work: true }), e = person(X, "exact", X.right, { work: true });
  const cv = canopy(X);
  if (cv) cv.el.parentNode.insertBefore(cv.el, c.el);
  const t = tableAt(X, true), pot = thing(X, X.S.pot, "pot", mid + at.pot, X.y), d = dishOf(X, 0);
  await $(Promise.all([t, pot, d, ...(cv ? [cv] : [])].map((a) => show(X, a))));
  const potX = mid + at.pot + 24, dishX = mid + at.dish - 30;
  await $(enter(X, c, X.left, "spoonback", potX, "still"));
  for (let i = 1; i <= 3; i++) {
    set(X, c, "dip", -1);
    await $(C.wait(700));
    set(X, c, "lifted", -1);
    await $(C.wait(500));
    await $(behind(X, c, "spoon", dishX, "over", 90));
    await $(C.wait(600));
    set(X, c, "tip", 1);
    dishTo(X, d, i);
    await $(C.wait(500));
    if (i < 3) await $(behind(X, c, "spoonback", potX, "dip", 100));
  }
  await $(behind(X, c, "spoonback", potX, "still", 100));
  set(X, c, "still", 1);
  await $(enter(X, nw, X.right, "crowns", mid + at.half - 6, "crowns3"));
  await $(behind(X, nw, "crowns", mid + at.dish + 42, "crowns3", 70));
  set(X, nw, "crowns3", -1);
  for (let i = 1; i <= 3; i++) {
    await $(C.wait(700));
    dishTo(X, d, i === 3 ? D_HANG : D_FULL + i);
    set(X, nw, i === 3 ? "reach" : `crowns${3 - i}`, -1);
  }
  await $(C.wait(600));
  await $(behind(X, nw, "walk", mid + at.half - 6, "still", 70));
  await $(goOff(X, nw, X.right, "walk"));
  await $(enter(X, e, X.right, "walk", mid + at.half - 6, "still"));
  await $(behind(X, e, "walk", mid + at.dish + 46, "still", 70));
  await $(C.wait(300));
  set(X, e, "tuck", -1);
  await $(C.wait(600));
  dishTo(X, d, D_TUCKED);
  await $(C.wait(700));
  set(X, e, "stand", -1);
  await $(C.wait(400));
  await $(behind(X, e, "walk", mid + at.half - 6, "still", 70));
  await $(goOff(X, e, X.right, "walk"));
  await $(C.wait(1200));
  return fadeOutAll(X);
}
// The party.
async function party(X) {
  const { C, S, P, run, at, mid, D } = X;
  const who = ["cook", "exact", "new", "happy"].filter((w) => at.at[w] != null);
  const cv = canopy(X);
  const M = {};
  for (const w of who) M[w] = person(X, w, mid + at.at[w], { hat: true, lift: LIFT });
  const t = tableAt(X, true, true), d = dishOf(X, dishAt(X.heap));
  const shellsAt = Math.min(3, 4 - X.heap);
  const plates = {};
  for (const w of who) plates[w] = plateAt(X, w === "exact" ? at.row : at.at[w], w === "exact" ? 0 : shellsAt);
  const { exact, happy, cook } = M, nw = M.new, knows = !!D.st.knows;
  const all = who.map((w) => M[w]);
  if (P.wind && run.ksHat) exact.el.querySelector('[data-look="hat"]').style.visibility = "hidden";
  // fog: the red heap on its table is seen first, the people after
  if (P.fog) {
    await $(Promise.all(X.all.filter((a) => !all.includes(a)).map((a) => show(X, a, 1, 400))));
    await $(Promise.all(all.map((a) => show(X, a, 1, 2200, 800))));
  } else await $(Promise.all(X.all.map((a) => show(X, a, 1, 600))));
  // where the dish is, for a figure: facing it
  const to = (a) => (a.x < mid + at.dish ? 1 : -1);
  // the storm: a hand on the hat whenever nothing needs two
  const hold = (a) => (P.storm ? "hatC" : "hold");
  const rest = () => (P.storm ? "hatHold" : "stand");
  const eat = async (list, ms) => {
    for (let t0 = 0; t0 < ms; t0 += 900) {
      for (const a of list) set(X, a, "bite", a.d);
      if (!(await C.wait(450))) return false;
      for (const a of list) set(X, a, "chew", a.d);
      if (!(await C.wait(450))) return false;
    }
    return true;
  };
  // the shells on a plate only grow
  const shells = (w, n) => { const a = plates[w]; if (a) plateTo(X, a, Math.min(3, Math.max(+a.el.dataset.f, n))); };
  // 1: each takes a crayfish; the outer two are handed theirs
  const inner = [exact, nw], outer = [cook, happy];
  for (const a of all) set(X, a, rest(), 1);
  await $(C.wait(300));
  for (const a of inner) set(X, a, "reach", to(a));
  await $(C.wait(450));
  for (const a of inner) set(X, a, "reachC", to(a));
  dishTo(X, d, dishAt(Math.max(1, X.heap)));
  await $(C.wait(450));
  for (let i = 0; i < 2; i++) {
    const a = inner[i], b = outer[i];
    if (!b) continue;
    set(X, a, "reachC", -to(a));
    set(X, b, "reach", to(b));
    await $(C.wait(500));
    set(X, b, "reachC", to(b));
    set(X, a, "reach", -to(a));
    await $(C.wait(350));
    set(X, b, hold(b), 1);
    set(X, a, "reach", to(a));
    await $(C.wait(300));
    set(X, a, "reachC", to(a));
    await $(C.wait(300));
  }
  if (!outer[0]) await $(C.wait(300));
  dishTo(X, d, dishAt(Math.max(0, X.heap - 1)));
  for (const a of all) set(X, a, hold(a), 1);
  await $(C.wait(1800));
  // the wind takes a hat and hangs it in the bush
  if (P.wind && !run.ksHat && X.bush) {
    run.ksHat = true;
    exact.el.querySelector('[data-look="hat"]').style.visibility = "hidden";
    await $(C.toss(S.hatOff, 0, { x: exact.x, y: exact.y - 48 }, { x: X.bush.x, y: X.bush.y - 22 }, 30, 1500, { spin: 360, attrs: 'data-ks="flying-hat"', keep: true }).then((el) => { if (el) el.remove(); return el; }));
    setDecor(X.garden, "hat", true);
  }
  // 2: where does one begin? she turns it about; he shows her (from the second party on, she shows him)
  const [pupil, master] = knows ? [happy, nw] : [nw, happy];
  for (let i = 0; i < 2; i++) {
    set(X, pupil, P.storm ? "hatLook" : "lookL", 1); await $(C.wait(800));
    set(X, pupil, P.storm ? "hatLook" : "lookR", 1); await $(C.wait(800));
  }
  set(X, pupil, hold(pupil), 1);
  set(X, master, "lookL", to(pupil) === 1 ? -1 : 1);
  await $(C.wait(700));
  set(X, master, "twist", 1);
  // under the canopy it flies out low at his side, else high over his shoulder
  const [from, to_, arc] = P.canopy ? [16, 48, 8] : [-20, master === happy ? 40 : 30, 56];
  const claw = C.toss(S.claw, 0, { x: master.x + from, y: master.y - 30 }, { x: master.x + to_, y: master.y - 4 }, arc, 1700, { spin: 300, attrs: 'data-ks="flying-claw"' });
  // the other two twist theirs too
  const others_ = all.filter((a) => a !== master && a !== pupil);
  for (const a of others_) set(X, a, "twist", 1);
  await $(claw);
  await $(C.wait(700));
  // 3: the pupil twists, eats, eyes wide, and takes the next at once
  set(X, pupil, "twist", 1);
  await $(C.wait(900));
  set(X, master, "bite", 1);
  await $(eat([pupil, ...others_], 1800));
  // the other two lay the shells down: a little heap for her, his first claw
  for (const a of others_) set(X, a, "lay", 1);
  if (cook) shells("cook", 1);
  plateTo(X, plates.exact, 4);
  set(X, pupil, "wow", 1);
  for (const a of others_) set(X, a, rest(), 1);
  await $(C.wait(1500));
  shells(pupil === happy ? "happy" : "new", 1);
  set(X, pupil, "reach", to(pupil) * (pupil === happy && at.at.happy - at.dish > 60 ? -1 : 1));
  await $(C.wait(450));
  set(X, pupil, "reachC", pupil.d);
  await $(C.wait(450));
  set(X, pupil, hold(pupil), 1);
  if (!knows) diaryMark(D, "knows");
  await $(C.wait(600));
  // 4: his claws in a row by size; a heap for the happy one
  const eaters = [nw, cook].filter(Boolean);
  for (let i = 0; i < 4; i++) {
    for (const a of eaters) set(X, a, i % 2 ? "chew" : "bite", 1);
    set(X, exact, "low", 1);
    set(X, happy, P.hot ? "fanA" : "twist", 1);
    await $(C.wait(550));
    plateTo(X, plates.exact, 4 + i);
    set(X, exact, "lay", 1);
    set(X, happy, P.hot ? "fanB" : "chew", 1);
    if (i < 3) for (const w of who) if (w !== "exact") shells(w, i + 1);
    await $(C.wait(550));
    set(X, exact, rest(), 1);
    if (P.hot) { set(X, happy, "fanA", 1); await $(C.wait(250)); set(X, happy, "fanB", 1); }
    await $(C.wait(350));
  }
  for (const a of eaters) set(X, a, "low", 1);
  await $(C.wait(550));
  for (const a of eaters) set(X, a, "lay", 1);
  await $(C.wait(550));
  // 5: the song, mouths together; the happy one beats time, and his hat slides over his eyes
  let beat = 0;
  const others = all.filter((a) => a !== happy);
  for (const a of others) set(X, a, P.storm ? "hatSing" : "singA", 1);
  const bar = async (hp) => {
    const openM = beat++ % 2 === 0;
    for (const a of others) set(X, a, openM ? (P.storm ? "hatSing" : "singA") : P.storm ? "hatHold" : "singB", 1);
    set(X, happy, hp || (openM ? "beatU" : "beatD"), 1);
    if (openM) for (const a of all) rise(run, run.stage, S.note, a.x + 16, a.y - 40, { up: 14, ms: 1300, dx: 4, cls: "ks-note" });
    return C.wait(520);
  };
  for (let i = 0; i < 4; i++) await $(bar());
  await $(bar("slide2"));
  await $(bar("slide4"));
  for (let i = 0; i < 8; i++) await $(bar(i % 2 ? "blindD" : "blindU"));
  set(X, happy, "blindD", 1);
  for (const a of others) set(X, a, rest(), 1);
  await $(C.wait(900));
  return fadeOutAll(X);
}
// After the parties: the cook stacks the plates; the new one, behind the biggest heap, falls asleep; the exact one sets her hat straight.
async function clear(X) {
  const { C, S, run, at, mid } = X, k = at.clear;
  const cv = canopy(X);
  const cook = person(X, "cook", mid + k.plates[2], { hat: true, pose: "platesStill", dir: -1, lift: LIFT });
  const nw = person(X, "new", mid + k.new, { hat: true, lift: LIFT });
  const e = person(X, "exact", mid + k.exact, { hat: true, lift: LIFT });
  if (X.P.wind && run.ksHat) e.el.querySelector('[data-look="hat"]').style.visibility = "hidden";
  const t = tableAt(X, true), d = dishOf(X, dishAt(0));
  const plates = k.plates.map((x, i) => plateAt(X, x, [0, 1, 0][i]));
  const heap = plateAt(X, k.heap, 8);
  await $(Promise.all(X.all.map((a) => show(X, a, 1, 600))));
  await $(C.wait(800));
  set(X, nw, "yawn", 1);
  await $(C.wait(1600));
  let stack = null;
  const stacking = safe(async () => {
    for (let n = 0; n < 3; n++) {
      const i = 2 - n, x = mid + k.plates[i];
      if (n) {
        const d0 = Math.sign(x - cook.x) || -1;
        $(show(X, stack, 1, 1)).catch(() => {});
        C.move(stack.el, [C.at(stack, cook.x + d0 * 14, X.y - 14), C.at(stack, x + d0 * 14, X.y - 14)], (Math.abs(x - cook.x) / 45) * 1000);
        stack.x = x + d0 * 14;
        await $(go(X, cook, "plates", x, "platesStill", 45));
      }
      set(X, cook, "stoop", -1);
      await $(C.wait(550));
      if (!stack) stack = thing(X, S.stack, "stack", x - 14, X.y - 14, 0, false);
      else { C.place(stack, x - 14, X.y - 14); C.pose(stack, n, 1); }
      stack.el.dataset.n = n + 1;
      show(X, plates[i], 0, 200);
      await $(C.wait(600));
      set(X, cook, "platesStill", -1);
      await $(C.wait(500));
    }
    return true;
  });
  await $(C.wait(700));
  set(X, nw, "doze", 1);
  await $(C.wait(1500));
  set(X, nw, "sleepSlip", 1);
  await $(stacking);
  await $(C.wait(1500));
  await $(go(X, e, "walk", mid + k.new + 26, "still", 30));
  set(X, e, "reachHi", -1);
  await $(C.wait(900));
  set(X, nw, "sleep", 1);
  await $(C.wait(1100));
  set(X, e, "stand", -1);
  await $(C.wait(3200));
  return fadeOutAll(X);
}
// No card for it: three in hats and bibs in file along the bottom, the first with the dish.
async function march(X) {
  const { C, L, S } = X, w = innerWidth, dir = -1;
  const list = ["happy", "exact", "new"].map((who, i) => {
    X.y = L.y;
    const a = person(X, who, w + 24 + i * 46, { hat: true, snow: true, pose: i ? "still" : "carryStill", dir });
    a.el.style.opacity = "1";
    return a;
  });
  const speed = Math.max(60, (w + 140) / 12), mid = Math.round(w * 0.3);
  const walk = (i, x) => go(X, list[i], i ? "walk" : "carry", x, i ? "still" : "carryStill", speed);
  if ((await Promise.all(list.map((a, i) => walk(i, mid + i * 46)))).some((ok) => !ok)) throw STOP;
  await $(C.wait(400));
  set(X, list[1], "holdUp", 1);
  set(X, list[2], "holdUp", 1);
  await $(C.wait(2600));
  if ((await Promise.all(list.map((a, i) => walk(i, -30 - (2 - i) * 46)))).some((ok) => !ok)) throw STOP;
  return true;
}
// The garden under it: a strip of grass and a bush at one end (and a hat the wind hung in it).
function garden(run, card, P) {
  const d = run.ksGarden;
  if (d && !d.dead) return d;
  return (run.ksGarden = run.decorate({
    id: "kk-garden", zone: "top", h: 34, inset: 0, sink: 2, data: { snow: P.snow, hat: false },
    pick: onCardEl(card.el),
    draw: (box) => {
      const S = sprites(), f = box.data.snow ? 1 : 0, g = S.grass;
      let html = "";
      for (let x = 2; x + g.w <= box.w - 2; x += g.w) html += frameHtml(g, f, x, box.h - g.h);
      html += frameHtml(S.bush, f, box.w - S.bush.w - 4, box.h - S.bush.h, { attrs: 'data-ks="bush"' });
      if (box.data.hat) html += frameHtml(S.hatOff, 0, box.w - S.bush.w / 2 - 14, box.h - S.bush.h - 4, { attrs: 'data-ks="hung-hat"' });
      box.el.innerHTML = html;
    },
    grow: (box) => fadeIn(box, 600), leave: fadeOut,
  }));
}
function pickStage(run) {
  const els = run.ksEls || (run.ksEls = new Set());
  const cards = DECOR.forPass(run.owner), spot = { w: 230, up: 76 };
  for (const min of [280, 200]) {
    let pool = upperCards(cards, min, 0.95);
    const roomy = pool.filter((c) => c.room >= 90);
    if (roomy.length) pool = roomy;
    pool = blankFirst(pool, spot);
    const list = keepChoice(pool, els, 1, (c) => pool.some((k) => k.el === c.el), spot);
    if (list.length) return list[0];
  }
  return null;
}

async function kraftskiva(run, ctx) {
  if (!(await run.settle(1200))) return;
  const P = planOf(ctx), D = diaryOf(run, "ksDate", { dusk: 0, night: 0, turn: 0, knows: false });
  const S = sprites(), card = pickStage(run), at = card && stageOn(card.width);
  // which sequence of this part of the day it is
  const part = ctx.phase === "night" && !smallHours(ctx) ? "night" : ctx.phase === "dusk" ? "dusk" : "turn";
  const n = D[part], scene = sceneAt(ctx, n);
  const L = at ? cardLeg(card, -1, 14) : edgeLeg(-1, 40);
  return castPass(run, { legs: at ? [L] : null, speed: 60, stand: F.still }, async (C) => {
    const X = { run, ctx, P, S, C, L, D, at, all: [], speed: 60 };
    D[part] = n + 1;
    if (!at) return march(X);
    const g = garden(run, card, P);
    X.garden = g;
    X.mid = Math.round(card.left + card.width / 2);
    X.y = card.top - (card.cap ? 2 : 0);
    X.left = Math.round(card.l + 16);
    X.right = Math.round(card.r - 16);
    X.bush = { x: card.left + card.width - 22, y: X.y };
    X.heap = heapAt(ctx, part === "turn" ? 0 : n);
    run.ksScene = scene;
    await $(C.wait(200));
    const play = { quiet, dill, lay, party, clear }[scene];
    await play(X);
    return true;
  });
}

defineSeason({
  id: "kraftskiva-se",
  name: "Kräftskiva",
  since: "0.3.7",
  aka: ["Kräftpremiär"],
  cultures: ["sweden"],
  date: DATE.nthWeekday(8, 3, 1),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: kraftskiva,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "the new one", select: '[data-sf-actor="new"]' },
    decor: { name: "the garden", id: "kk-garden", min: 1 },
  },
  internals: { ART, ROW, CONE, KS_PAL, F, NAMES, POSES, FOLK, SCENES, DISH_FRAMES, PLATES, sceneOf, sceneAt, heapAt, planOf, stageOn, sprites, ksFigure },
});
