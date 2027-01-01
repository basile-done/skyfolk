// udatul-ro: Udatul, the Easter Monday sprinkling of Transilvania (a very small boy, the little gardener of the verse, sprinkles scent on the bowed head of a girl who leans out beside her flower pot, and is given a red egg and a coin; an older lad calls at a second house; a grandmother tells of the well)
//
// Small, polite and funny. Two drops on a head that is bowed for them: nobody
// is chased or soaked, the bucket of the well never leaves its rim, no drink,
// plain Sunday clothes. The mother who dresses the boy, the counting at dusk
// and the cat at night are the show's own.

// ---- art
const UD_PAL = {
  ...PAL,
  c: "#f2bf8f", m: "#a4554a", z: "#6b4a32", q: "#c99a55", i: "#3f7a45", f: "#2c5f45", F: "#4f8a5a",
  R: "#7a6a5c", Q: "#584a40", D: "#8a5a36", G: "#5e3b22", E: "#b3232a", L: "#ee7a68", Y: "#ffd76a",
  B: "#33405c", M: "#d9dde6", I: "#8fa0bb", t: "#a8632c", J: "#f3d488", O: "#c4683e", K: "#98491f",
  j: "#4f586b", x: "#d8a62c", X: "#9c7417", h: "#cdb89a", C: "#4b4f63",
};
const FW = 35, FH = 36, CX = 17, FLOOR = 35;
const row = (h) => FLOOR - h; // the row h art px above the ground
const put = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") px(g, x + i, y + j, c); }));
const EGG = [".dd.", "dLEd", "dEEd", "dEEd", ".dd."]; // plain red, no stem
const COIN = ["MnM", "MMM", "IMI"]; // three px, round, light silver; the outline round it is its darker rim
const BOTTLE = [".k.", ".n.", "kvk", "kuk", ".k."]; // a stopper, a neck, blue glass
const TIPPED = ["kkk...", "kvvk..", "kvnvk.", ".kvvk.", "..kkvk", "....kk"]; // mouth down and forward
const FLOWER = [".E.", "EyE", ".E.", ".i.", ".i."];
const SLICE = [".tttt.", "tJJtJt", "tJtJJt", ".tttt."];
const BITE = ["t.tt.", "ttttt", ".ttt."]; // what is left of the slice
const PLATE = (full) => (full ? ["..tttt...", ".tJtJJt..", ".tJJtJt..", "nnnnnnnnn", ".IIIIIII."] : [".........", ".........", ".........", "nnnnnnnnn", ".IIIIIII."]);

// An arm of one sleeve from the shoulder to a hand of 2 × 2.
const arm = (g, sx, sy, hx, hy, c, dark) => {
  line(g, sx, sy + 1, hx, hy + 1, dark); line(g, sx, sy, hx, hy, c);
  for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(g, hx + a, hy + b, "s");
};
// A head seen a little from the side, facing right: a flat face, two eyes, a mouth.
const headAt = (g, cx, y, o) => {
  const [P, H] = pen(g);
  H(cx - 3, cx + 2, y, "H"); H(cx - 4, cx + 3, y + 1, "H");
  for (let r = 2; r <= 6; r++) H(cx - 2, cx + (r === 6 ? 2 : 3), y + r, "s");
  H(cx - 4, cx - 3, y + 2, "H"); H(cx - 4, cx - 3, y + 3, "H"); H(cx - 4, cx - 3, y + 4, "H"); P(cx - 3, y + 5, "H"); P(cx - 2, y + 2, "H");
  if (o.shut) { H(cx - 1, cx, y + 3, "D"); P(cx + 3, y + 3, "D"); } // lids, never a dark band
  else { P(cx, y + 3, "k"); P(cx + 3, y + 3, "k"); }
  if (o.bowed) { // the head bent: the crown towards us, the face low
    H(cx - 2, cx + 3, y + 2, "H"); H(cx - 2, cx + 3, y + 3, "H"); H(cx - 2, cx + 3, y + 4, "s"); H(cx - 2, cx + 3, y + 5, "s");
    H(cx - 1, cx, y + 4, "D"); P(cx + 3, y + 4, "D"); P(cx, y + 5, "c"); H(cx + 1, cx + 2, y + 6, "m");
    return;
  }
  P(cx - 1, y + 4, "c");
  if (o.mouth === "talk") { H(cx + 1, cx + 2, y + 5, "m"); P(cx + 1, y + 6, "m"); }
  else if (o.mouth === "smile") { H(cx + 1, cx + 2, y + 5, "m"); P(cx, y + 4, "m"); P(cx + 3, y + 4, "m"); }
  else if (o.mouth === "laugh") { P(cx, y + 4, "m"); H(cx + 1, cx + 2, y + 5, "n"); P(cx + 3, y + 4, "m"); H(cx + 1, cx + 2, y + 6, "m"); }
  else H(cx + 1, cx + 2, y + 5, "m");
};
const STEPS = [[-2, 2], [0, 0], [2, -2], [0, 0]];
const legAt = (g, hx, hy, fx, colour) => {
  const [, H] = pen(g);
  line(g, hx, hy, fx, FLOOR - 1, colour); line(g, hx + 1, hy, fx + 1, FLOOR - 1, colour);
  H(fx, fx + 2, FLOOR, "k");
};

// ---- the boy and the lad. Hands are [dx, dy] from (cx, shoulder).
const HANG = { b: [-5, 5], f: [4, 5] };
const B = (o) => ({ ...HANG, ...o });
const walkSet = (name, o) => Object.fromEntries(STEPS.map((s, i) => [`${name}${i}`, B({ walk: i, b: [-6 + (i % 2), 5], f: [i % 2 ? 4 : 5, 5 - (i === 0 ? 1 : 0)], ...o })]));
const BOY_POSE = {
  stand: B(), hold: B({ item: "bottle", f: [5, 3] }),
  ...walkSet("walk"), ...walkSet("march", { item: "bottle", f: [5, 3] }), ...walkSet("bare", { cap: "none" }),
  ...walkSet("count", { b: [2, 3], f: [5, 2], finger: true }),
  ...walkSet("arm", { cap: "arm", b: [-3, 3] }),
  countA: B({ b: [2, 3], f: [5, 1], finger: true, mouth: "talk" }), countB: B({ b: [2, 3], f: [5, 3], finger: true }),
  bareStand: B({ cap: "none" }), capPick: B({ cap: "none", lean: 4, f: [9, 9] }),
  capHold: B({ cap: "none", f: [6, 1], item: "cap" }), capTop: B({ f: [6, -5] }),
  knockA: B({ f: [5, 1], b: [-5, 5] }), knockB: B({ f: [7, 1], lean: 1 }),
  push: B({ f: [6, -5], item: "bottle", b: [-5, 4] }),
  off: B({ cap: "none", f: [6, -5], b: [-5, 2], item: "cap" }),
  tuck: B({ cap: "arm", b: [-3, 3], f: [4, 4] }),
  pointFlower: B({ cap: "arm", b: [-3, 3], el: [6, 0], f: [6, -8], finger: true }),
  pointGirl: B({ cap: "arm", b: [-3, 3], f: [6, 0], finger: true, mouth: "talk" }),
  verseA: B({ cap: "arm", b: [-3, 3], f: [3, 4], mouth: "talk" }), verseB: B({ cap: "arm", b: [-3, 3], f: [4, 3] }),
  blow: B({ cap: "arm", b: [-3, 3], f: [5, -2], mouth: "talk", lean: 1 }),
  draw: B({ cap: "arm", b: [-3, 3], f: [3, 5], item: "bottle" }),
  lift: B({ cap: "arm", b: [-3, 3], f: [6, -4], item: "bottle", tip: 1 }),
  tipped: B({ cap: "arm", b: [-3, 3], f: [5, -10], item: "tipped", tip: 2, mouth: "smile" }),
  pocket: B({ cap: "arm", b: [-3, 3], f: [1, 6] }),
  palm: B({ cap: "arm", b: [-3, 3], f: [6, 0], palm: true }),
  gotEgg: B({ cap: "arm", b: [-3, 3], f: [7, 1], item: "egg" }),
  turnPalm: B({ cap: "arm", b: [-7, 2], bItem: "egg", f: [6, 1], palm: true }),
  gotCoin: B({ cap: "arm", b: [-7, 2], bItem: "egg", f: [6, 3], item: "coin" }),
  look: B({ cap: "arm", b: [-7, 2], bItem: "egg", f: [6, 3], item: "coin", nod: 1 }),
  eggBag: B({ cap: "arm", b: [1, 4], bItem: "egg", f: [7, 0], item: "coin" }),
  eggOnly: B({ cap: "arm", b: [-3, 3], f: [2, 5], item: "egg" }),
  coinPocket: B({ cap: "arm", b: [-3, 3], f: [1, 6], item: "coin" }),
  capOn: B({ f: [6, -5], b: [-6, -3] }),
  rub: B({ cap: "none", b: [-5, 5], f: [4, 5] }), // before his mother
  // the lad's
  give: B({ cap: "hand", b: [-5, 5], f: [7, -7], item: "tipped" }),
  ladEgg: B({ cap: "hand", b: [-5, 5], f: [7, 0], item: "egg" }),
  ladPocket: B({ cap: "hand", b: [-5, 5], f: [1, 6], item: "egg" }),
  ladAway: B({ cap: "hand", b: [-5, 5], f: [1, 6] }),
  ladTake: B({ cap: "hand", b: [-5, 5], f: [7, 3], item: "slice" }),
  ladEat: B({ cap: "hand", b: [-5, 5], el: [6, 4], f: [4, 0], item: "slice", mouth: "talk" }),
  ladTakeHalf: B({ cap: "hand", b: [-5, 5], f: [7, 3], item: "bit" }),
  ladEatHalf: B({ cap: "hand", b: [-5, 5], el: [6, 4], f: [4, 0], item: "bit", mouth: "talk" }),
  ladStand: B({ cap: "hand", b: [-5, 5] }),
  ladBottle: B({ cap: "hand", b: [-5, 5], f: [4, 4], item: "bottle" }),
  ladVerse: B({ cap: "hand", b: [-5, 5], f: [6, 1], mouth: "talk" }),
  flowerCap: B({ cap: "hand", b: [-5, 5], f: [-4, 3] }), // down to the cap in his other hand
  flowerHold: B({ cap: "hand", b: [-5, 5], f: [6, 0], item: "flower" }),
  flowerLay: B({ cap: "hand", b: [-5, 5], f: [7, 0], item: "flower", lean: 1 }),
  // on the doorstep
  sit: { sit: true, b: [-4, 4], f: [5, 4] },
  sitDip: { sit: true, b: [-4, 4], f: [2, 5], nod: 1 },
  sitShow: { sit: true, b: [-4, 4], f: [7, 1], item: "egg" },
  sitShowC: { sit: true, b: [-4, 4], f: [7, 1], item: "coin" },
  ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`egg${i}`, { sit: true, lean: 2 + i, b: [-2, 4], f: [6 + Math.round(2.5 * i), 5], item: "egg" }])),
  ...Object.fromEntries([5, 11, 13].map((fx, i) => [`coin${i}`, { sit: true, lean: 2 + i, b: [-2, 4], f: [fx, 9], item: "coin" }])),
  sitCountA: { sit: true, b: [4, 2], f: [6, 0], finger: true, mouth: "talk" },
  sitCountB: { sit: true, b: [4, 2], f: [6, 2], finger: true },
};
const BOY_SIZE = { boy: { L: 5, T: 6 }, lad: { L: 8, T: 8 } };
function lad({ L, T }, name, o = {}) {
  const g = grid(FW, FH), [P, H] = pen(g), p = BOY_POSE[name], small = L === 5;
  const sit = p.sit, tip = p.tip || 0, lean = p.lean || 0;
  const hipY = row(sit ? 5 : L + tip), sh = hipY - T + (sit && lean > 2 ? 1 : 0), cx = CX, hx = cx + Math.min(lean, 4), top = sh - 7 + (p.nod || 0);
  if (sit) {
    H(cx - 3, cx + 5, hipY, "Q"); H(cx - 3, cx + 5, hipY - 1, "Q");
    for (const x of [cx + 2, cx + 5]) { line(g, x, hipY, x, FLOOR - 1, "Q"); line(g, x + 1, hipY, x + 1, FLOOR - 1, "Q"); H(x, x + 2, FLOOR, "k"); }
  } else {
    const w = p.walk != null ? STEPS[p.walk] : [0, 0];
    legAt(g, cx - 2, hipY, cx - 2 + w[0], "Q"); legAt(g, cx + 1, hipY, cx + 1 + w[1], "Q");
    if (tip) for (const x of [cx - 2, cx + 1]) { H(x, x + 2, FLOOR, "."); for (let y = FLOOR - tip; y <= FLOOR; y++) { P(x, y, "."); P(x + 1, y, "."); } H(x + 1, x + 2, FLOOR, "k"); P(x + 1, FLOOR - 1, "k"); }
  }
  // the shirt and the plain waistcoat (hanging open in the heat)
  for (let y = sh; y <= hipY - (sit ? 2 : 0); y++) {
    const d = lean ? Math.round((Math.min(lean, 4) * (hipY - y)) / T) : 0;
    H(cx - 3 + d, cx + 3 + d, y, "n");
    if (y > sh) {
      if (o.hot) { const s = y > sh + T - 4 ? 1 : 0; H(cx - 4 - s + d, cx - 2 - s + d, y, "V"); H(cx + 3 + s + d, cx + 5 + s + d, y, "V"); }
      else { H(cx - 3 + d, cx + d, y, "V"); H(cx + 2 + d, cx + 3 + d, y, "V"); }
    }
  }
  H(cx - 3, cx + 3, hipY - (sit ? 2 : 0), "k");
  headAt(g, hx, top, p);
  // the cloth bag across the chest (the boy's), flat or full
  if (small) {
    line(g, hx - 3, sh + 1, cx + 2, hipY - 2, "z");
    const y = hipY - (sit ? 4 : 2), bx = cx + 1;
    if (o.round) { H(bx, bx + 3, y - 1, "q"); for (let k = 0; k <= 2; k++) H(bx - 1, bx + 4, y + k, "q"); H(bx, bx + 3, y + 3, "z"); H(bx - 1, bx + 4, y, "z"); P(bx + 1, y - 2, "E"); P(bx + 2, y - 2, "E"); }
    else { for (let k = 0; k <= 2; k++) H(bx, bx + 3, y + k, "q"); H(bx, bx + 3, y, "z"); }
  }
  const coat = o.wet && small;
  if (coat) { // a rain coat far too big for him
    for (let y = sh; y < FLOOR - 1 - tip - (sit ? 3 : 0); y++) { const s = Math.min(3, Math.floor((y - sh) / 2)), d = lean ? Math.max(0, Math.round((Math.min(lean, 4) * (hipY - y)) / T)) : 0; H(cx - 4 - s + d, cx + 4 + s + d, y, "x"); P(cx + 2 + d, y, "X"); }
    H(cx - 7, cx + 7, FLOOR - 2 - tip - (sit ? 3 : 0), "X"); H(hx - 3, hx + 3, sh, "X");
  }
  if (o.wet && !small) { // the collar of his waistcoat turned up in two points, against the rain
    H(cx - 5, cx - 3, sh, "V"); H(cx + 3, cx + 5, sh, "V"); H(cx - 5, cx - 4, sh - 1, "V"); H(cx + 4, cx + 5, sh - 1, "V");
    P(cx - 5, sh - 2, "V"); P(cx + 5, sh - 2, "V"); P(cx - 5, sh - 3, "k"); P(cx + 5, sh - 3, "k"); P(cx - 4, sh - 2, "k"); P(cx + 4, sh - 2, "k");
  }
  const cap = p.cap || "on";
  if (coat) { // the hood: over his eyes (blind), or pushed back so the face is free
    const down = !!o.blind && cap === "on";
    H(hx - 3, hx + 3, top - 2, "x"); H(hx - 5, hx + 5, top - 1, "x"); H(hx - 5, hx + (down ? 5 : 4), top, "x");
    H(hx - 6, hx + (down ? 5 : 3), top + 1, down ? "x" : "X");
    if (down) { H(hx - 5, hx + 5, top + 2, "x"); H(hx - 5, hx + 5, top + 3, "X"); }
    for (let y = top + 2; y <= top + 6; y++) { H(hx - 6, hx - 4, y, "x"); P(hx - 3, y, "X"); }
    for (let y = top + 4; y <= top + 6; y++) P(hx + 4, y, "x");
  } else if (cap === "on") { // a cap a size too big
    H(hx - 3, hx + 2, top - 2, "C"); H(hx - 5, hx + 3, top - 1, "C"); H(hx - 5, hx + 4, top, "C"); H(hx - 5, hx + (small ? 6 : 5), top + 1, "C"); H(hx - 5, hx + 2, top + 1, "k"); H(hx - 4, hx - 3, top + 2, "C");
    if (!small && !o.bare) put(g, [".y.", "yEy", ".y."], hx - 3, top - 2);
  }
  const [b, f] = [p.b, p.f], c = coat ? "x" : "M", dk = coat ? "X" : "I";
  const bx = hx + b[0], by = sh + b[1], fx = hx + f[0], fy = sh + f[1];
  arm(g, hx - 3, sh + 1, bx, by, c, dk);
  if (cap === "arm") { put(g, [".CCC.", "CCCCC", ".kkk."], hx - 6, sh + 2); H(hx - 3, hx - 2, sh + 4, "s"); }
  if (cap === "hand") { put(g, [".CCC.", "CCCCC", "CCCCC", "kkkkkk"], bx - 3, by + 1); if (!small && !o.bare) put(g, ["yEy", ".y."], bx - 2, by + 1); H(bx, bx + 1, by, "s"); H(bx, bx + 1, by + 1, "s"); }
  if (p.bItem === "egg") { put(g, EGG, bx - 1, by - 4); P(bx, by, "s"); P(bx + 1, by, "s"); }
  if (p.el) { // a bent elbow
    const ex = hx + p.el[0], ey = sh + p.el[1];
    line(g, hx + 3, sh + 2, ex, ey + 1, dk); line(g, hx + 3, sh + 1, ex, ey, c);
    arm(g, ex, ey, fx, fy, c, dk);
  } else arm(g, hx + 3, sh + 1, fx, fy, c, dk);
  if (p.item === "bottle") { put(g, BOTTLE, fx, fy - 4); H(fx, fx + 1, fy, "s"); }
  if (p.item === "tipped") { put(g, TIPPED, fx, fy - 3); P(fx, fy, "s"); P(fx, fy + 1, "s"); }
  if (p.item === "egg") { put(g, EGG, fx - 1, fy - 4); H(fx, fx + 1, fy, "s"); }
  if (p.item === "coin") { put(g, COIN, fx - 1, fy - 3); H(fx - 1, fx + 2, fy + 1, "s"); }
  if (p.item === "flower") { put(g, FLOWER, fx, fy - 4); H(fx, fx + 1, fy + 1, "s"); }
  if (p.item === "slice") { put(g, SLICE, fx - 1, fy - 3); H(fx, fx + 1, fy + 1, "s"); }
  if (p.item === "bit") { put(g, BITE, fx - 1, fy - 2); H(fx, fx + 1, fy + 1, "s"); }
  if (p.item === "cap") { put(g, [".CCCCC.", "CCCCCCC", "kkkkkkk"], fx - 3, fy - 2); H(fx, fx + 1, fy + 1, "s"); }
  if (p.finger) { P(fx + 2, fy - 1, "s"); P(fx + 3, fy - 2, "s"); }
  if (p.palm) H(fx, fx + 3, fy, "s");
  return out(g);
}

// ---- girls, grandmothers and the mother
const G = (o) => ({ ...HANG, ...o });
const gwalk = (name, o) => Object.fromEntries(STEPS.map((s, i) => [`${name}${i}`, G({ walk: i, ...o })]));
const HAIRUP = { b: [-5, -6], f: [3, -7] }; // both hands on her hair, clear of the face
const LADY_POSE = {
  stand: G(), ...gwalk("walk"),
  laugh: G({ shut: true, mouth: "laugh", f: [5, 2] }),
  tilt: G({ nod: 3, lean: 2, shut: true, f: [4, 5] }),
  tiltWet: G({ nod: 3, lean: 2, shut: true, mouth: "laugh", wet: true }),
  crouch: G({ crouch: 4, lean: 2, nod: 1, shut: true, f: [6, 4] }),
  crouchWet: G({ crouch: 4, lean: 2, nod: 1, shut: true, mouth: "laugh", wet: true, f: [6, 4] }),
  eggStand: G({ f: [6, 4], item: "egg" }),
  crouchEgg: G({ crouch: 4, lean: 4, nod: 1, shut: true, f: [6, 4], item: "egg" }),
  crouchEggWet: G({ crouch: 4, lean: 4, nod: 1, shut: true, mouth: "laugh", wet: true, f: [6, 4], item: "egg" }),
  reach: G({ f: [8, 3] }), reachEgg: G({ f: [8, 3], item: "egg" }),
  ...gwalk("eggWalk", { f: [7, 3], item: "egg" }),
  squeal: G({ ...HAIRUP, mouth: "laugh", shut: true }), squealB: G({ ...HAIRUP, mouth: "talk" }),
  listen: G({ mouth: "smile" }), wave: G({ el: [7, 3], f: [6, -2] }),
  coin: G({ f: [6, 6], item: "coin" }), holdOut: G({ f: [8, 6] }),
  plate: G({ f: [8, 3], b: [2, 4], item: "plate" }), plateEmpty: G({ f: [8, 3], b: [2, 4], item: "empty" }),
  fanA: G({ f: [9, 0], item: "empty" }), fanB: G({ f: [9, 6], item: "empty" }),
  rim: G({ b: [-8, 1] }), rimTalk: G({ b: [-8, 1], mouth: "talk" }),
  lift: G({ b: [-8, 1], f: [7, -5], mouth: "talk" }), liftHigh: G({ b: [-8, 1], f: [6, -9], mouth: "talk" }),
  rimLaugh: G({ b: [-8, 1], mouth: "laugh", shut: true }),
  ...gwalk("capWalk", { f: [8, 2], b: [3, 2], item: "cap" }),
  ...gwalk("plateWalk", { f: [8, 3], b: [2, 4], item: "plate" }), ...gwalk("emptyWalk", { f: [8, 3], b: [2, 4], item: "empty" }),
  capIn: G({ f: [8, 2], b: [3, 2], item: "cap" }), capSet: G({ f: [9, -5], b: [5, -4], item: "cap", lean: 2 }),
  vestA: G({ f: [9, 4], b: [5, 3], lean: 3 }), vestB: G({ f: [8, 6], b: [5, 5], lean: 3 }),
  giveB: G({ f: [8, 4], item: "bottle", lean: 2 }), giveE: G({ f: [8, 4], lean: 2 }),
};
const LADY_SIZE = { young: { L: 5, T: 6 }, older: { L: 7, T: 7 }, gran: { L: 6, T: 7, scarf: true }, mother: { L: 8, T: 8, apron: true } };
function lady({ L, T, scarf, apron }, name) {
  const g = grid(FW, FH), [P, H] = pen(g), p = LADY_POSE[name], cx = CX, young = L === 5;
  const lean = p.lean || 0, drop = p.crouch || 0, hipY = row(Math.max(1, L - drop)), sh = hipY - T + (drop ? 1 : 0), hx = cx + lean, top = sh - 7 + (p.nod || 0);
  const w = p.walk != null ? STEPS[p.walk] : [0, 0], hem = FLOOR - (scarf ? 2 : 3);
  legAt(g, cx - 2, Math.min(hipY, FLOOR - 2), cx - 2 + w[0], "w"); legAt(g, cx + 1, Math.min(hipY, FLOOR - 2), cx + 1 + w[1], "w");
  for (let y = hipY; y <= Math.max(hem, hipY + 1); y++) { const s = Math.min(drop ? 4 : 3, Math.ceil((y - hipY) / 2) + (drop ? 1 : 0)); H(cx - 3 - s, cx + 3 + s, y, "S"); }
  for (let y = sh; y < hipY; y++) { const d = lean ? Math.round((lean * (hipY - y)) / T) : 0; H(cx - 3 + d, cx + 3 + d, y, "S"); }
  H(cx - 3, cx + 3, hipY, "A");
  if (apron) { for (let y = hipY; y < hem; y++) H(cx, cx + 4, y, "w"); H(cx - 3, cx + 4, hipY, "w"); }
  H(hx - 1, hx + 1, sh, "w");
  headAt(g, hx, top, p);
  if (scarf) { // the headscarf, tied under the chin
    H(hx - 3, hx + 2, top - 1, "T"); H(hx - 4, hx + 3, top, "T"); H(hx - 5, hx + 4, top + 1, "T"); H(hx - 5, hx + 4, top + 2, "T"); H(hx - 1, hx + 3, top + 2, "h");
    for (let y = top + 3; y <= top + 6; y++) H(hx - 5, hx - 3, y, "T");
    P(hx - 2, top + 6, "T"); H(hx - 2, hx + 1, top + 7, "T"); P(hx - 5, top + 8, "T");
  } else if (apron) { H(hx - 5, hx - 4, top + 3, "H"); H(hx - 6, hx - 4, top + 4, "H"); H(hx - 6, hx - 4, top + 5, "H"); P(hx - 5, top + 6, "H"); }
  else if (young) { // two short braids behind
    for (let y = top + 5; y <= top + 10; y++) { P(hx - 4, y, y % 2 ? "H" : "z"); P(hx - 5, y, y % 2 ? "z" : "H"); }
    H(hx - 5, hx - 4, top + 11, "E"); P(hx - 2, top - 1, "E"); P(hx - 3, top - 1, "E");
  } else { // long loose hair with a band
    for (let y = top + 3; y <= top + 11; y++) H(hx - 5 - (y > top + 7 ? 1 : 0), hx - 3, y, "H");
    H(hx - 3, hx + 2, top + 1, "E");
  }
  if (p.wet) for (const [a, b] of [[-1, 0], [1, 1]]) { P(hx + a, top + b, "v"); P(hx + a, top + b + 1, "u"); }
  const bx = hx + p.b[0], by = sh + p.b[1], fx = hx + p.f[0], fy = sh + p.f[1];
  arm(g, hx - 3, sh + 1, bx, by, "S", "A");
  if (p.el) { // a small wave, the elbow bent
    const ex = hx + p.el[0], ey = sh + p.el[1];
    line(g, hx + 3, sh + 2, ex, ey + 1, "A"); line(g, hx + 3, sh + 1, ex, ey, "S"); arm(g, ex, ey, fx, fy, "S", "S");
  } else arm(g, hx + 3, sh + 1, fx, fy, "S", "A");
  if (p.item === "egg") { put(g, EGG, fx - 1, fy - 4); H(fx, fx + 1, fy, "s"); }
  if (p.item === "coin") { put(g, COIN, fx, fy - 3); H(fx, fx + 1, fy + 1, "s"); }
  if (p.item === "bottle") { put(g, BOTTLE, fx, fy - 4); H(fx, fx + 1, fy, "s"); }
  if (p.item === "cap") { put(g, [".CCCCC.", "CCCCCCC", "kkkkkkk"], fx - 3, fy - 2); H(bx, bx + 1, fy + 1, "s"); H(fx, fx + 1, fy + 1, "s"); }
  if (p.item === "plate" || p.item === "empty") { put(g, PLATE(p.item === "plate"), fx - 6, fy - 4); H(fx, fx + 1, fy + 1, "s"); H(bx, bx + 1, by + 1, "s"); }
  return out(g);
}

// ---- the girl at her window: the upper body only, the sill cuts her off.
// Column WC is her place; row wrow(h) is h art px above the ground.
const WW = 27, WH = 26, WC = 11, WLOW = 7, SILL = 13;
const wrow = (h) => WH - 1 - (h - WLOW);
// The red egg lies in her back hand, on her other side from him, until she passes it over.
const BACK_EGG = [-6, 13];
const WIN_POSE = {
  hold: { mouth: "smile", hands: [BACK_EGG, [2, 14]], back: true },
  look: { mouth: "smile", hands: [[-3, 14], [4, 14]] },
  laugh: { shut: true, mouth: "laugh", hands: [BACK_EGG, [5, 17]], back: true },
  dip: { down: 4, lean: 3, shut: true, hands: [BACK_EGG, [6, 14]], back: true },
  bow: { down: 7, lean: 4, bowed: true, mouth: "smile", hands: [BACK_EGG, [8, 13]], back: true },
  bowWet: { down: 7, lean: 4, bowed: true, mouth: "smile", wet: true, hands: [BACK_EGG, [8, 13]], back: true },
  pass: { mouth: "smile", hands: [[3, 15], [5, 15]], egg: true }, // both hands on it
  egg: { mouth: "smile", hands: [[-3, 14], [6, 17]], egg: true },
  egdown: { lean: 2, mouth: "smile", hands: [[-3, 14], [8, 12]], egg: true },
  empty: { lean: 2, mouth: "smile", hands: [[-3, 14], [8, 12]] },
  // one low palm out into the rain for a moment
  palmEgg: { mouth: "smile", hands: [BACK_EGG, [5, 15]], back: true, palm: true },
  wave: { mouth: "smile", hands: [[-3, 14], [6, 21]], el: [7, 16] }, // a small wave, the elbow bent
};
function atWindow(name, young, o = {}) {
  const g = grid(WW, WH), [P, H] = pen(g), p = WIN_POSE[name], lean = p.lean || 0, down = p.down || 0;
  const sh = down >= 7 ? 16 : 17 - Math.round(down / 3), hx = WC + lean, top = wrow(25 - down), half = Math.round(lean / 2);
  for (let y = wrow(sh); y <= wrow(SILL) - 1; y++) H(WC - 3 + half, WC + 3 + half, y, "S");
  H(WC - 3, WC + 3, wrow(SILL), "A");
  if (down >= 7) { for (let h = SILL + 1; h <= sh; h++) H(WC - 5, WC + 3, wrow(h), "S"); H(WC - 4, WC + 1, wrow(sh + 1), "S"); H(WC - 3, WC, wrow(sh + 2), "S"); } // her bent back
  else H(WC - 1 + lean, WC + 1 + lean, wrow(sh), "w");
  headAt(g, hx, top, p);
  if (young) {
    for (let y = top + 5; y <= top + 9; y++) { P(hx - 4, y, y % 2 ? "H" : "z"); P(hx - 5, y, y % 2 ? "z" : "H"); }
    H(hx - 5, hx - 4, top + 10, "E"); P(hx - 2, top - 1, "E"); P(hx - 3, top - 1, "E");
  } else {
    for (let y = top + 3; y <= top + 10; y++) H(hx - 5, hx - 3, y, "H");
    H(hx - 3, hx + 2, top + 1, "E");
  }
  if (p.wet) for (const [a, b] of [[-1, 0], [2, 0]]) { P(hx + a, top + b, "v"); P(hx + a, top + b + 1, "u"); }
  const [b, f] = p.hands;
  arm(g, WC - 3 + half, wrow(sh) + 1, WC + b[0], wrow(b[1]), "S", "A");
  if (p.back) { const bx = WC + b[0], by = wrow(b[1]); put(g, EGG, bx - 1, by - 4); H(bx, bx + 1, by, "s"); }
  // in a storm this hand holds the window; while the egg goes over, the other one holds the sill
  if (o.grip && !p.egg && name !== "empty") { arm(g, WC + 3 + half, wrow(sh) + 1, WC + 6, wrow(21), "S", "A"); return out(g); }
  const fx = WC + f[0], fy = wrow(f[1]);
  const ex = p.el && WC + p.el[0], ey = p.el && wrow(p.el[1]);
  if (p.el) { line(g, WC + 3 + half, wrow(sh) + 2, ex, ey + 1, "A"); line(g, WC + 3 + half, wrow(sh) + 1, ex, ey, "S"); arm(g, ex, ey, fx, fy, "S", "S"); }
  else arm(g, WC + 3 + half, wrow(sh) + 1, fx, fy, "S", "A");
  if (p.egg) { put(g, EGG, fx - 1, fy - 4); H(fx, fx + 1, fy, "s"); }
  if (p.palm) H(fx, fx + 3, fy, "s");
  return out(g);
}

// ---- the houses, the well, the things
const HW = 54, HH = 40;
// wall, plinth and trim; the gabled shingle roof; a window with green shutters; a door
function houseRows({ wall, plinth, door, narrow, open, snow }) {
  const W = narrow ? 36 : HW, g = grid(W, HH), [P, H, V] = pen(g), y = (h) => HH - 1 - h;
  for (let h = 0; h <= 31; h++) H(1, W - 2, y(h), h < 4 ? plinth : wall);
  for (let h = 31; h <= 38; h++) { const s = (h - 31) * 2; H(Math.max(0, s - 1), Math.min(W - 1, W - s), y(h), h % 2 ? "R" : "Q"); for (let x = s + (h % 2) * 2; x < W - s; x += 4) P(x, y(h), "k"); }
  H(0, W - 1, y(30), "G");
  for (const x of [1, 2, 31, 32]) V(x, y(29), y(13), x === 1 || x === 32 ? "f" : "F"); // shutters
  for (let h = 16; h <= 27; h += 3) { H(1, 2, y(h), "f"); H(31, 32, y(h), "f"); }
  for (let h = 12; h <= 13; h++) H(3, 31, y(h), h === 13 ? "l" : "D"); // the sill
  if (door) {
    for (let h = 2; h <= 25; h++) H(39, 49, y(h), open ? "k" : "D");
    V(38, y(26), y(2), "G"); V(50, y(26), y(2), "G"); H(38, 50, y(26), "G");
    if (!open) { for (const x of [42, 46]) V(x, y(24), y(3), "G"); P(40, y(13), "y"); }
    H(37, 51, y(1), "I"); H(37, 51, y(0), "I");
  }
  if (snow) { H(0, W - 1, y(30), "n"); for (let h = 31; h <= 38; h += 7) { const s = (h - 31) * 2; H(Math.max(0, s - 1), Math.min(W - 1, W - s), y(h), "n"); } H(13, W - 13, y(39), "n"); H(2, W - 3, y(31), "n"); H(3, 31, y(14), "n"); }
  return out(g);
}
// the window, frame x 6..28, h 14..29 (as a picture of its own: 23 × 16): 0 shut, 1 lit, 2 open (the right casement)
function windowRows(kind) {
  const g = grid(25, 16), [, H, V] = pen(g);
  for (let y = 0; y < 16; y++) H(0, 22, y, "w");
  for (let y = 1; y < 15; y++) { H(1, 10, y, kind === 1 ? "Y" : "g"); H(12, 21, y, kind === 1 ? "Y" : kind === 2 ? "B" : "g"); }
  V(11, 0, 15, "w"); H(0, 11, 5, "w"); if (kind !== 2) { H(11, 22, 5, "w"); V(17, 1, 14, "w"); }
  V(6, 1, 14, "w"); if (kind === 0) for (const x of [2, 13]) { H(x, x + 1, 3, "n"); H(x, x, 4, "n"); }
  if (kind === 2) { V(23, 0, 15, "w"); V(24, 1, 14, "g"); }
  return out(g);
}
// a clay pot with one red flower; behind the glass: the window's bars across it
const POT = [".kEEk..", ".EEyEE.", ".kEEk..", "...i...", ".ii i..", "...iii.", "KKKKKKK", "KOOOOOK", ".KOOOK.", ".KOOOK."].map((r) => r.replace(/ /g, "."));
// the same pot seen through the pane: paler, with a glazing bar and a gleam across it
const POT_IN = POT.map((r, j) => (j === 5 ? "wwwwwwwww" : `.${r}.`).split("").map((c, i) => (c === "." && i - j === -1 ? "n" : c === "." && i + j === 13 ? "n" : c)).join(""));
const GLASS_PAL = { ...PAL, E: "#c22f45", y: "#f0d878", i: "#5f9678", K: "#a2644f", O: "#c98468", k: "#6d7c9c", w: "#f2f0e8", n: "#ffffff" };
const BLOOM = [".EE.......", "EEyEE.i...", "EyyEiiiiii", ".EE..ii..."]; // a cut flower lying on the sill
const HOME = (open, snow) => {
  const W = 48, g = grid(W, HH), [P, H, V] = pen(g), y = (h) => HH - 1 - h;
  for (let h = 0; h <= 28; h++) H(1, 26, y(h), h < 3 ? "z" : "w");
  for (let h = 28; h <= 35; h++) { const s = (h - 28) * 2; H(Math.max(0, s - 1), Math.min(28, 28 - s), y(h), h % 2 ? "R" : "Q"); }
  H(0, 28, y(27), "G");
  for (let h = 3; h <= 24; h++) H(6, 16, y(h), open ? "k" : "D");
  V(5, y(25), y(3), "G"); V(17, y(25), y(3), "G"); H(5, 17, y(25), "G");
  if (!open) { for (const x of [9, 13]) V(x, y(23), y(5), "G"); P(15, y(13), "y"); }
  V(22, y(22), y(13), "G"); H(20, 24, y(22), "G"); H(20, 24, y(13), "G"); for (let h = 14; h <= 21; h++) { H(20, 21, y(h), "g"); H(23, 24, y(h), "g"); }
  for (let h = 0; h <= 3; h++) H(4, W - 2, y(h), h === 3 ? "M" : "I"); // the doorstep, long enough for a row of eggs
  if (snow) { H(0, 28, y(27), "n"); H(13, 15, y(36), "n"); H(28, W - 2, y(4), "n"); }
  return out(g);
};
// a covered well: a broad shingle roof on two posts, a low stone ring, the bucket on its rim
const wellRows = (snow) => {
  const g = grid(50, HH), [P, H, V] = pen(g), y = (h) => HH - 1 - h;
  for (let h = 32; h <= 38; h++) { const s = (h - 32) * 3; H(s, 49 - s, y(h), h % 2 ? "R" : "Q"); }
  H(0, 49, y(32), "G");
  for (const x of [1, 47]) { V(x, y(31), y(0), "D"); V(x + 1, y(31), y(0), "G"); }
  for (let h = 0; h <= 8; h++) { H(3, 16, y(h), h % 3 === 2 ? "Q" : "I"); if (h % 3 !== 2) for (const x of h < 3 || h > 5 ? [7, 13] : [4, 10]) P(x, y(h), "Q"); } // dressed stone, in courses
  H(2, 17, y(9), "M"); H(2, 17, y(8), "I");
  put(g, [".kkkkkk.", "k......k", "kIIIIIIk", "kDDDDDDk", "kGGGGGGk", "kDDDDDDk", ".kkkkkk."], 8, y(16));
  if (snow) { H(0, 49, y(32), "n"); H(18, 31, y(39), "n"); H(2, 10, y(10), "n"); }
  return out(g);
};
const CAT = (() => {
  const a = ["........kk..", "k......kOOk.", "kk.....OOkO.", ".kOOOOOOOOy.", "..OOOOOOOw..", "..OKOOOKO...", "..k.k..k.k.."];
  const b = fr(a, { 6: "...kk...kk.." });
  const sit = ["......k..k..", "......OOOO..", "......OkOk..", "......OOwy..", ".....OOOOw..", "kk..OOOOOw..", ".kkkOOOOkk.."];
  return [a, b, sit];
})();
const DROP = [[".kk.", "kvnk", "kvuk", ".kk."]];
const NOTE = [["..yy.", "..y.y", "..y..", "yyy..", "yyy.."]];
const CAP = [[".CCCCC.", "CCCCCCC", "kkkkkkk"]];
const EGGS = [EGG], COINS = [COIN];

// ---- sheets and their colours
const BOY_F = Object.keys(BOY_POSE), LADY_F = Object.keys(LADY_POSE), WIN_F = Object.keys(WIN_POSE);
const index = (l) => Object.fromEntries(l.map((k, i) => [k, i]));
const BI = index(BOY_F), GI = index(LADY_F), WI = index(WIN_F);
const art = (frames, pal = UD_PAL, o = {}) => ({ frames, pal, ...o });
// an empty house at night, in the night's own dark colours
const NIGHT_PAL = { ...UD_PAL, W: "#57606f", U: "#3c4254", R: "#3d3a42", Q: "#2e2c34", D: "#4a3a30", G: "#2e241e", F: "#2f4f42", f: "#223a30", l: "#7c6a58", I: "#5a6272", n: "#c3cdde", I: "#5a6272", M: "#77808f", k: "#1c1a20" };
const over = (frames) => art(frames, UD_PAL, { ring: false });
const boys = (size, o) => BOY_F.map((f) => lad(BOY_SIZE[size], f, o));
const BOY_PAL = { ...UD_PAL, H: "#6a4326", C: "#4b4f63", V: "#6e3f37", Q: "#2f3140" };
const LAD_PAL = { ...UD_PAL, H: "#33241a", C: "#6b5f4c", V: "#44586e", Q: "#2b2c36" };
const LOOK_OF = {
  youngA: { size: "young", S: "#c0446c", A: "#8a2a4c", H: "#b9813f", z: "#8a5a2a" },
  olderB: { size: "older", S: "#2f8f8a", A: "#1f625f", H: "#4a2f1c", z: "#33200f" },
  granA: { size: "gran", S: "#4a4562", A: "#322e45", H: "#9b9ba2", T: "#3f7a45", h: "#9b9ba2" },
  granB: { size: "gran", S: "#3f3a38", A: "#292524", H: "#b9b9c0", T: "#3f6fa8", h: "#b9b9c0" },
  mother: { size: "mother", S: "#7a6aa8", A: "#55487c", H: "#5a3a22", z: "#3d2716" },
};
const palOf = (who) => { const { size, ...c } = LOOK_OF[who]; return { ...UD_PAL, ...c }; };
const LADY_SHEET = Object.fromEntries(Object.keys(LADY_SIZE).map((s) => [s, LADY_F.map((f) => lady(LADY_SIZE[s], f))]));
const winSheet = (young, o) => WIN_F.map((f) => atWindow(f, young, o));
const ART = {
  ...Object.fromEntries(["", "Wet", "Blind", "Hot"].flatMap((k) => ["", "Full"].map((full) => [`boy${k}${full}`, art(boys("boy", { wet: k === "Wet" || k === "Blind", blind: k === "Blind", hot: k === "Hot", round: !!full }), BOY_PAL)]))),
  lad: art(boys("lad"), LAD_PAL), ladWet: art(boys("lad", { wet: true }), LAD_PAL), ladBare: art(boys("lad", { bare: true }), LAD_PAL), ladWetBare: art(boys("lad", { wet: true, bare: true }), LAD_PAL),
  ...Object.fromEntries(Object.keys(LOOK_OF).map((who) => [who, art(LADY_SHEET[LOOK_OF[who].size], palOf(who))])),
  winA: art(winSheet(true), palOf("youngA")), winB: art(winSheet(false), palOf("olderB")),
  winAGrip: art(winSheet(true, { grip: true }), palOf("youngA")), winBGrip: art(winSheet(false, { grip: true }), palOf("olderB")),
  ...Object.fromEntries([["houseA", "#bcd3e6", "u"], ["houseB", "#ecc77c", "t"]].flatMap(([id, wall, plinth]) => [
    [id, art([false, true].flatMap((snow) => [false, true].map((open) => houseRows({ wall: "W", plinth: "U", door: true, open, snow }))), { ...UD_PAL, W: wall, U: UD_PAL[plinth] })],
    [`${id}Small`, art([false, true].map((snow) => houseRows({ wall: "W", plinth: "U", narrow: true, snow })), { ...UD_PAL, W: wall, U: UD_PAL[plinth] })],
  ])),
  houseNight: art([false, true].map((snow) => houseRows({ wall: "W", plinth: "U", door: true, snow })), NIGHT_PAL),
  houseNightSmall: art([false, true].map((snow) => houseRows({ wall: "W", plinth: "U", narrow: true, snow })), NIGHT_PAL),
  window: art([0, 1, 2].map(windowRows)), pot: art([POT]), potIn: art([POT_IN], GLASS_PAL, { ring: false }), bloom: art([BLOOM]),
  home: art([HOME(false), HOME(true), HOME(false, true), HOME(true, true)]), well: art([wellRows(false), wellRows(true)]), wellNight: art([wellRows(false), wellRows(true)], NIGHT_PAL),
  cat: art(CAT), drop: over(DROP), note: art(NOTE), cap: art(CAP, BOY_PAL), egg: over(EGGS), coin: art(COINS),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
const CELLS = [["sill"], ["ready"], ["gardener"], ["gardener", "lad", "well"], ["bag"], ["sill"]];
const sceneOf = (ctx) => CELLS[cell(ctx)];
function planOf(ctx, st = {}, turn = 0) {
  const k = cell(ctx), list = CELLS[k], f = ctx.family;
  const storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  const freezing = ctx.band === "freezing";
  const hot = Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot";
  const scene = list[turn % list.length];
  const night = k === 0 || k === 5;
  return {
    scene, list, next: turn + 1,
    house: k === 2 ? "A" : "B",
    walk: night ? "cat" : k === 1 || k === 4 ? "count" : "meet",
    night, rain, storm, snow, freezing, inside: snow || freezing,
    hot: hot && !rain && !snow,
    windy: windOf(ctx) >= 2,
    full: k === 2 ? !!st.bagged : k >= 3,
    bloom: night || !!st.bloom,
    speed: storm ? 1.5 : 1,
  };
}
// Art columns from the house's window side; a house turned round has its door on the left.
const WINX = 17, DOORX = 44;
const atU = (flip, u) => (flip ? HW - u : u) * 2;
// What a card can hold (pure): "full" the house with its door, "small" the window alone, null nothing.
const stageOn = (w) => (!(w >= 160) ? null : w >= 220 ? "full" : "small");
// Does a box x0 … x0 + w, h px above card c, stand before a line of text?
function onText(c, x0, w, h = 78) {
  if (!Array.isArray(c.ink)) return (c.free != null ? c.free : c.room) < h;
  return c.ink.some((q) => {
    const tall = q.b - q.t;
    return q.k >= 1 && tall >= 8 && tall <= 26 && q.r - q.l >= 8 && q.r > x0 && q.l < x0 + w && q.b > c.top - h && q.t < c.top;
  });
}
const houseWide = (form) => (form === "full" ? HW * 2 : 80);
// where the house stands on a card: its window near the middle, slid off written things
function insetOn(c, form, flip) {
  const w = houseWide(form), win = form === "full" ? atU(flip, WINX) : atU(flip, WINX) - (flip ? (HW - 36) * 2 : 0);
  const max = Math.max(0, Math.floor(c.width - w));
  const want = Math.max(0, Math.min(max, Math.round(c.width / 2 - win)));
  const left = c.l != null ? c.l : c.left;
  // (room is kept beside it, on the window's outer side, where the boy stands to point at the flower)
  for (const room of [16, 0]) {
    const lo = flip ? 0 : room, hi = flip ? max - room : max;
    for (let d = 0; d <= max; d += 8) for (const x of d ? [want - d, want + d] : [want]) if (x >= lo && x <= hi && !onText(c, left + x, w)) return x;
  }
  return null;
}

// ---- the stage on the cards: the houses and the well (decorations that stay for the window)
const layer = (S, sp, f, x, y, mark) => `<div data-ud="${mark}" data-f="${f}">${frameHtml(S[sp], f, x, y)}</div>`;
function drawHouse(box) {
  const S = sprites(), d = box.data;
  if (d.off) { box.el.innerHTML = ""; return; }
  const small = d.form !== "full", at = (sp) => box.h - S[sp].h;
  let html = "";
  if (d.kind === "home") html += layer(S, "home", (d.snow ? 2 : 0) + (d.door ? 1 : 0), 0, at("home"), "home");
  else {
    const flip = d.kind === "B", W = small ? 36 : HW, shift = small && flip ? -(HW - 36) * 2 : 0;
    // a house turned round: the picture mirrored, its things placed the same way
    const name = `house${d.night ? "Night" : d.kind}${small ? "Small" : ""}`;
    const f = d.night || small ? (d.snow ? 1 : 0) : (d.snow ? 2 : 0) + (d.door ? 1 : 0);
    if (d.night) html += steadyGlowHtml(44, atU(flip, WINX) + shift, box.h - 44, { opacity: 0.9 });
    html += `<div data-ud="house" data-f="${f}" style="${flip ? "transform:scaleX(-1);transform-origin:" + W + "px 0;" : ""}">${frameHtml(S[name], f, 0, at(name))}</div>`;
    const wx = (u, wide) => (flip ? W - u - wide : u) * 2;
    const win = d.win === 2 ? 2 : d.night ? 1 : 0;
    html += `<div data-ud="window" data-f="${win}" style="${flip ? `transform:scaleX(-1);transform-origin:${wx(5, 25) + S.window.w / 2}px 0;` : ""}">${frameHtml(S.window, win, wx(5, 25), box.h - (SILL + 18) * 2)}</div>`;
    const pot = d.inside ? "potIn" : "pot";
    html += layer(S, pot, 0, wx(7, 9), box.h - (SILL + 1) * 2 - S[pot].h + 2, pot);
    if (d.bloom) html += layer(S, "bloom", 0, wx(13, 12), box.h - (SILL + 1) * 2 - S.bloom.h + 2, "bloom");
  }
  box.el.innerHTML = html;
}
function drawWell(box) {
  const S = sprites();
  box.el.innerHTML = layer(S, box.data.night ? "wellNight" : "well", box.data.snow ? 1 : 0, 0, box.h - S.well.h, "well");
}
function decor(run, key, card, x, w, draw, data) {
  const ud = run.ud;
  let d = ud.decor[key];
  if (!d || d.dead) {
    d = ud.decor[key] = run.decorate({
      id: `ud-${key.toLowerCase()}`, zone: "centre-top", w, h: 82, at: (x + w / 2) / card.width, inset: 0, sink: 2, slide: false,
      data: { el: card.el, ...data },
      pick: (cs, self) => cs.filter((c) => c.el === self.data.el),
      draw, grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
  } else { Object.assign(d.data, data); DECOR.redraw(d); }
  return d;
}
const setHouse = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };

// ---- figures
const poseIndex = { boy: BI, lady: GI, win: WI };
const pose = (X, a, name, d = a.d) => { a.el.dataset.pose = name; X.C.pose(a, poseIndex[a.el.dataset.kind][name], d); };
const fadeTo = (X, a, from, to, ms = 450) => { a.el.style.opacity = String(from); return X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; }); };
const show = (X, list, ms = 500) => Promise.all(list.map((a) => fadeTo(X, a, 0, 1, ms)));
const hide = (X, list, ms = 500) => Promise.all(list.map((a) => { a.el.dataset.hidden = "1"; return fadeTo(X, a, 1, 0, ms); }));
const pause = async (X, ms) => { await $(X.C.wait(ms)); };
// A breath in the cold: a puff with a blue-grey edge beside the mouth, drifting ahead.
function breathes(X, a, high) {
  const { run } = X;
  const tick = () => {
    if (!a.el.isConnected || X.C.halted || X.C.done) return;
    const at = actorAt(a.el);
    if (at && shown(a.el) && !a.el.dataset.hidden && !a.el.dataset.hush && !/^(bow|tilt|crouch)/.test(a.el.dataset.pose || "")) { // none from a bent head
      const p = document.createElement("div"), d = at.d, walking = /walk|march|bare|count\d/.test(a.el.dataset.pose || "") ? a.speed * 0.9 : 0;
      p.dataset.ud = "breath";
      p.style.cssText = `z-index:3;position:absolute;left:${Math.round(at.x + d * a.el.udAhead - 5)}px;top:${Math.round(at.y - high)}px;width:10px;height:6px;border-radius:50%;background:#eef4fa;border:1px solid #8a9cb4;box-sizing:border-box`;
      if (X.fixed) p.dataset.sfFixed = "";
      run.stage.appendChild(p);
      run.fx(p, [{ transform: "translate(0px,0px) scale(.7)", opacity: 0.95 }, { transform: `translate(${Math.round(d * ((a.el.udAhead > 9 ? 9 : 4) + Math.min(60, walking)))}px,-6px) scale(1.2)`, opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    run.later(1300 + Math.random() * 400, tick);
  };
  run.later(400 + Math.random() * 600, tick);
}
// kind "boy" (the boy and the lad), "lady" (a whole girl or woman), "win" (a girl at her window)
function person(X, kind, sheet, name, x, d, o = {}) {
  const { C, S, P, run, look } = X;
  const a = C.actor(S[sheet], name, { speed: 60 * P.speed, dress: (el) => {
    el.dataset.kind = kind; el.dataset.sheet = sheet;
    if (kind === "boy") el.style.zIndex = "2"; // he passes in front of the sill and the window
    const size = o.size || "boy", high = { boy: 29, lad: 38, young: 29, older: 34, gran: 32, mother: 38, win: 28 }[size];
    LOOKS.dress(run, el, { ...look, breath: false, sweat: false }, { umbrella: null, glow: 44 });
    if (P.hot && kind !== "win") follow(run, el, breather(run, [6, 72 - high - 6], { every: 1500, fx: sweat }), 200);
    el.udHigh = high;
    el.udAhead = kind === "win" ? 9 : 17;
  } });
  C.place(a, x, o.y == null ? X.y : o.y, d);
  a.el.style.opacity = "0";
  pose(X, a, o.pose || (kind === "win" ? "hold" : "stand"), d);
  if (P.freezing && !o.quiet) breathes(X, a, a.el.udHigh);
  return a;
}
// the boy's sheet for the weather and the bag
const boySheet = (P, full, blind) => `boy${blind && P.rain ? "Blind" : P.rain ? "Wet" : P.hot ? "Hot" : ""}${full ? "Full" : ""}`;
const boyAt = (X, x, d, o = {}) => person(X, "boy", boySheet(X.P, o.full, o.blind), "gardener", x, d, { size: "boy", ...o });
const swap = (X, a, sheet) => { a.el.dataset.sheet = sheet; X.C.swap(a, X.S[sheet]); };
// A walk in the figure's own steps (frames w0…w3), ending in pose `end`.
async function walk(X, a, x, w = "walk", end = "stand", speed = a.speed) {
  const d = Math.sign(x - a.x) || a.d, ms = (Math.abs(x - a.x) / speed) * 1000, x0 = a.x;
  if (ms < 40) { X.C.place(a, x, a.y, d); pose(X, a, end, d); return; }
  X.C.cycle(a, poseIndex[a.el.dataset.kind][`${w}0`], 4, 520, d);
  a.el.dataset.pose = `${w}0`;
  a.x = x;
  await $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms));
  pose(X, a, end, d);
}
const thing = (X, sp, name, x, y, f = 0) => {
  const a = X.C.actor(X.S[sp], name);
  X.C.place(a, x, y, 1);
  X.C.pose(a, f, 1);
  a.el.style.opacity = "1";
  a.el.style.zIndex = "3";
  return a;
};
// In while walking (out of a door or from the card's end) and out the same way:
// nobody fades where they stand.
const enter = (X, a, x, w, end, d = a.d, speed = a.speed) => Promise.all([fadeTo(X, a, 0, 1, 450), walk(X, a, x, w, end, speed)]).then(() => pose(X, a, end, d));
const goOut = (X, a, x, w = "walk", end = "stand", speed = a.speed) => {
  const ms = (Math.abs(x - a.x) / speed) * 1000, f = Math.min(500, ms);
  return Promise.all([walk(X, a, x, w, end, speed), pause(X, ms - f).then(() => hide(X, [a], f))]);
};
// The girl comes up into her window from behind the sill, and goes down again.
async function rises(X, a, up) {
  const h = parseFloat(a.el.style.height) || a.h;
  const sill = (SILL - WLOW) * 2; // nothing of her shows below the sill while she moves
  const low = { translate: `0px ${h - sill}px`, clipPath: `inset(-20px -20px ${h}px -20px)` }, high = { translate: "0px 0px", clipPath: `inset(-20px -20px ${sill}px -20px)` };
  if (!up) a.el.dataset.hidden = "1";
  const moved = X.C.move(a.el, up ? [low, high] : [high, low], 700);
  a.el.style.opacity = "1";
  await $(moved);
  if (!up) a.el.style.opacity = "0";
}
// The boy's verse: marks from beside his own mouth, drifting down clear of every face.
const sings = (X, a, d, high, n) => { for (let i = 0; i < n; i++) X.run.later(i * 450, () => {
  if (X.C.halted) return;
  const note = thing(X, "note", "note", a.x + d * 17, X.y - high + 7);
  if (X.fixed) note.el.dataset.sfFixed = "";
  X.C.move(note.el, [{ ...X.C.at(note, note.x, note.y), opacity: 1 }, { ...X.C.at(note, note.x + d * 4, note.y + 12), opacity: 0 }], 1300).then(() => note.el.remove(), () => note.el.remove());
}); };
// one drop from the bottle's mouth onto bowed hair, blown aside by the wind
async function fall(X, x, y, y1) {
  const a = thing(X, "drop", "drop", x, y), slant = X.P.windy ? -12 : 0;
  await $(X.C.move(a.el, [X.C.at(a, x, y), X.C.at(a, x + slant, y1)], 900, "linear"));
  a.el.remove();
}
const twoDrops = async (X, x, y, y1) => {
  const one = fall(X, x + 4, y, y1);
  one.catch(() => {});
  await pause(X, 380);
  await Promise.all([one, fall(X, x - 4, y, y1)]);
};
// notes of the verse, rising from his mouth and clear of her face
const verse = (X, x, y, n) => { for (let i = 0; i < n; i++) X.run.later(i * 450, () => { if (!X.C.halted) rise(X.run, X.run.stage, X.S.note, x + (i % 2) * 6, y, { up: 26, ms: 1500, dx: 0, clear: false }); }); };

// ---- the scenes
async function gardener(X, T) {
  const { P, C, run } = X, { house, X0, flip, end, form } = T;
  const d = flip ? -1 : 1, x = (u) => X0 + atU(flip, u) + T.shift, full = form === "full";
  const young = !flip, win = young ? "winA" : "winB";
  const stop = x(36), face = -d; // under the window, side-on, facing her
  const speed = Math.max(55, Math.min(150, Math.abs(end - stop) / 4.5)) * P.speed;
  const boy = boyAt(X, end, Math.sign(stop - end) || face, { full: P.full, blind: P.rain, pose: "hold" });
  boy.speed = speed;
  // 1. he fades in at the card's end and walks up
  const way = (u) => end + (stop - end) * u;
  await $(Promise.all([fadeTo(X, boy, 0, 1, 500), walk(X, boy, P.windy && !P.rain ? way(0.4) : stop, "march", "hold")]));
  if (P.windy && !P.rain) { // the cap blows off ahead of him; he chases it two steps
    const dir = Math.sign(stop - boy.x) || face, gap = 40;
    pose(X, boy, "bareStand", dir);
    const cap = thing(X, "cap", "cap", boy.x + dir * 2, X.y - 34);
    await $(C.move(cap.el, [C.at(cap, cap.x, cap.y), C.at(cap, boy.x + dir * gap * 0.6, X.y - 44), C.at(cap, boy.x + dir * gap, X.y)], 800, "ease-out"));
    C.place(cap, boy.x + dir * gap, X.y, 1);
    await pause(X, 500);
    await walk(X, boy, cap.x - dir * 18, "bare", "capPick", speed * 0.8);
    await pause(X, 400);
    cap.el.remove(); pose(X, boy, "capHold"); await pause(X, 400);
    pose(X, boy, "capTop"); await pause(X, 400);
    await walk(X, boy, stop, "march", "hold");
  }
  pose(X, boy, "stand", face);
  if (P.rain) { // the hood has fallen over his eyes: he pushes it back
    await pause(X, 700);
    pose(X, boy, "capTop", face); swap(X, boy, boySheet(P, P.full)); await pause(X, 600);
    pose(X, boy, "stand", face);
  }
  for (let i = 0; i < 6; i++) { pose(X, boy, i % 2 ? "knockA" : "knockB", face); await pause(X, 260); }
  pose(X, boy, "stand", face); await pause(X, 300);
  // 2. the window opens and she leans out beside the flower pot
  setHouse(house, { win: 2 });
  const girl = person(X, "win", win, "girl", x(22), d, { size: "win", y: X.y - WLOW * 2, pose: "hold" });
  girl.x = x(22) + d * (WW / 2 - WC - 0.5) * 2;
  C.place(girl, girl.x, X.y - WLOW * 2, d);
  if (P.storm) swap(X, girl, `${win}Grip`);
  await rises(X, girl, true);
  if (P.rain && !P.storm) { await pause(X, 300); pose(X, girl, "palmEgg"); await pause(X, 1300); pose(X, girl, "hold"); }
  await pause(X, 700);
  // 3. cap off and under his arm; the flower, then her; the verse
  pose(X, boy, "off", face); await pause(X, 600);
  pose(X, boy, "tuck", face); await pause(X, 500);
  await walk(X, boy, x(flip ? -0.5 : -2), "arm", "tuck", 80 * P.speed); // to the flower, in front of the window
  pose(X, boy, "pointFlower", d); await pause(X, 1300);
  await walk(X, boy, stop, "arm", "tuck", 80 * P.speed);
  pose(X, boy, "pointGirl", face); await pause(X, 900);
  sings(X, boy, face, 26, 5);
  for (let i = 0; i < 8; i++) { pose(X, boy, i % 2 ? "verseB" : "verseA", face); await pause(X, 340); }
  pose(X, boy, "tuck", face);
  // 4. she laughs and bows her head over the sill
  pose(X, girl, "laugh"); await pause(X, 900);
  pose(X, girl, "dip"); await pause(X, 250);
  pose(X, girl, "bow"); await pause(X, 500);
  // 5. on tiptoe, two drops
  if (P.freezing) for (let i = 0; i < 3; i++) { pose(X, boy, "blow", face); await pause(X, 350); pose(X, boy, "tuck", face); await pause(X, 200); }
  pose(X, boy, "draw", face); await pause(X, 500);
  pose(X, boy, "lift", face); await pause(X, 350);
  pose(X, boy, "tipped", face); await pause(X, 500);
  await twoDrops(X, boy.x + face * 21, X.y - 43, X.y - 33);
  pose(X, girl, "bowWet"); await pause(X, 700);
  pose(X, boy, "lift", face); await pause(X, 300);
  pose(X, boy, "draw", face); await pause(X, 350);
  pose(X, boy, "pocket", face); await pause(X, 400);
  // 6. a red egg down into his hand; the grandmother's coin into the other
  pose(X, girl, "pass"); pose(X, boy, "tuck", face); await pause(X, 400);
  pose(X, girl, "egg"); await pause(X, 500);
  pose(X, boy, "palm", face); await pause(X, 300);
  pose(X, girl, "egdown"); await pause(X, 700);
  pose(X, girl, "empty"); pose(X, boy, "gotEgg", face); await pause(X, 700);
  pose(X, girl, "look");
  let gran = null;
  if (full) {
    setHouse(house, { door: 1 });
    gran = person(X, "lady", young ? "granA" : "granB", "grandmother", x(DOORX), face, { size: "gran", pose: "coin", quiet: true }); // close beside him: a puff of hers would lie on his face
    pose(X, boy, "turnPalm", d);
    boy.el.dataset.hush = "1"; // face to face with her: no puff into hers
    await enter(X, gran, x(P.rain ? 51 : 47), "walk", "coin", face, 24);
    await pause(X, 800);
    pose(X, gran, "holdOut", face); pose(X, boy, "gotCoin", d); await pause(X, 900);
    pose(X, gran, "stand", face);
  }
  // 7. the coin on his palm; egg in the bag, coin in the pocket, cap on
  const turn = full ? d : face;
  if (full) { pose(X, boy, "look", turn); await pause(X, 1200); pose(X, boy, "eggBag", turn); } else pose(X, boy, "eggOnly", turn);
  await pause(X, 700);
  swap(X, boy, boySheet(P, true));
  diaryMark(X.D, "bagged");
  pose(X, boy, full ? "coinPocket" : "tuck", turn); await pause(X, 700);
  pose(X, boy, "capOn", turn); await pause(X, 600);
  pose(X, boy, "stand", turn);
  if (gran) {
    await goOut(X, gran, x(DOORX), "walk", "stand", 24);
    delete boy.el.dataset.hush;
    setHouse(house, { door: 0 });
  }
  pose(X, girl, "wave");
  await pause(X, 300);
  // he marches on, to the other end of the card
  await goOut(X, boy, T.far, "march", "hold");
  await rises(X, girl, false);
  setHouse(house, { win: 0 });
  run.stage.dataset.udDone = "gardener";
}
async function ladScene(X, T) {
  const { P, C } = X, { house, X0, flip, form } = T;
  const d = flip ? -1 : 1, x = (u) => X0 + atU(flip, u) + T.shift, full = form === "full";
  const sheet = P.rain ? "ladWet" : "lad", bare = P.rain ? "ladWetBare" : "ladBare";
  const boy = person(X, "boy", sheet, "lad", T.near, d, { size: "lad" });
  boy.speed = Math.max(55, Math.min(150, Math.abs(T.near - x(30)) / 4)) * P.speed;
  let girl, gran = null;
  if (full) {
    setHouse(house, { door: 1 });
    girl = person(X, "lady", "olderB", "girl", x(DOORX + 5), -d, { size: "older" });
    await enter(X, girl, x(DOORX), "walk", "stand", -d, 24);
  } else {
    setHouse(house, { win: 2 });
    girl = person(X, "win", "winB", "girl", x(22), d, { size: "win", y: X.y - WLOW * 2, pose: "hold" });
    girl.x = x(22) + d * (WW / 2 - WC - 0.5) * 2;
    C.place(girl, girl.x, X.y - WLOW * 2, d);
    await rises(X, girl, true);
  }
  const stop = full ? x(28) : x(37), face = full ? d : -d;
  await $(Promise.all([fadeTo(X, boy, 0, 1, 500), walk(X, boy, stop, "walk", "stand")]));
  pose(X, boy, "off", face); await pause(X, 500);
  pose(X, boy, "ladStand", face); await pause(X, 300);
  sings(X, boy, face, 36, 3);
  for (let i = 0; i < 4; i++) { pose(X, boy, i % 2 ? "ladStand" : "ladVerse", face); await pause(X, 380); }
  pose(X, girl, full ? "tilt" : "bow"); await pause(X, 500);
  pose(X, boy, "ladBottle", face); await pause(X, 450);
  pose(X, boy, "give", face); await pause(X, 400);
  await twoDrops(X, boy.x + face * 24, X.y - (full ? 44 : 46), X.y - (full ? 36 : 34));
  pose(X, girl, full ? "tiltWet" : "bowWet"); await pause(X, 600);
  pose(X, boy, "ladBottle", face); await pause(X, 300);
  pose(X, boy, "ladAway", face); await pause(X, 400);
  pose(X, boy, "ladStand", face);
  if (!full) { pose(X, girl, "pass"); await pause(X, 400); }
  pose(X, girl, full ? "reachEgg" : "egdown"); await pause(X, 800);
  pose(X, girl, full ? "reach" : "empty"); pose(X, boy, "ladEgg", face); await pause(X, 500);
  pose(X, boy, "ladPocket", face); await pause(X, 600);
  pose(X, boy, "ladStand", face);
  pose(X, girl, full ? "stand" : "look");
  if (full) { // she steps aside; her grandmother comes to the door with the plate
    await walk(X, girl, x(60), "walk", "stand", 45);
    pose(X, girl, "listen", -d);
    gran = person(X, "lady", "granB", "grandmother", x(DOORX + 5), -d, { size: "gran", pose: "plate" });
    await enter(X, gran, x(DOORX), "plateWalk", "plate", -d, 24);
    await pause(X, 700);
    pose(X, boy, "ladTake", face); pose(X, gran, "plateEmpty"); await pause(X, 600);
    for (const k of ["", "Half"]) { pose(X, boy, `ladTake${k}`, face); await pause(X, 350); pose(X, boy, `ladEat${k}`, face); await pause(X, 550); }
    pose(X, boy, "ladStand", face);
    pose(X, gran, "plateEmpty");
    await walk(X, boy, x(21), "walk", "ladStand", 40);
    pose(X, boy, "ladStand", face);
    if (P.hot) for (let i = 0; i < 8; i++) { pose(X, gran, i % 2 ? "fanB" : "fanA"); await pause(X, 250); }
    pose(X, gran, "plateEmpty");
  }
  // last, the flower from his cap band, laid on the sill beside her pot
  if (!full) { // on a narrow card she goes in and shuts the window first
    pose(X, girl, "wave"); await pause(X, 700);
    await rises(X, girl, false);
    setHouse(house, { win: 0 });
    await walk(X, boy, x(23), "walk", "ladStand", 40);
  }
  const toSill = -d;
  pose(X, boy, "flowerCap", toSill); await pause(X, 500);
  swap(X, boy, bare);
  pose(X, boy, "flowerHold", toSill); await pause(X, 600);
  pose(X, boy, "flowerLay", toSill); await pause(X, 900);
  diaryMark(X.D, "bloom");
  setHouse(house, { bloom: true });
  pose(X, boy, "ladStand", toSill); await pause(X, 1500);
  pose(X, boy, "capOn", toSill); swap(X, boy, bare); await pause(X, 500);
  await goOut(X, boy, T.near);
  if (full) { // they go in: the grandmother first, the girl after her through the door
    if (gran) await goOut(X, gran, x(DOORX + 5), "emptyWalk", "plateEmpty", 24);
    await goOut(X, girl, x(DOORX + 2), "walk", "stand", 40);
  }
  setHouse(house, { win: 0, door: 0 });
}
async function wellScene(X, T) {
  const { C, P } = X, x = (u) => T.wellX + u * 2;
  const close = P.storm;
  // she faces the girls, one hand behind her on the bucket's rim
  const gran = person(X, "lady", "granB", "grandmother", x(close ? 22 : 23), 1, { size: "gran", pose: "rim" });
  const a = person(X, "lady", "youngA", "girl", x(close ? 32 : 35), -1, { size: "young", pose: "listen" });
  const b = person(X, "lady", "olderB", "girl-older", x(close ? 41 : 46), -1, { size: "older", pose: "listen" });
  // they walk in from the card's end, the one with farthest to go first
  const row = [[gran, "rim", 1], [a, "listen", -1], [b, "listen", -1]], from = T.wellEdge;
  const order = from > gran.x ? row : [...row].reverse(), places = new Map(row.map(([w]) => [w, w.x]));
  for (const [w] of row) C.place(w, from, X.y, w.d);
  await Promise.all(order.map(([w, end, d], i) => pause(X, i * 700).then(() => enter(X, w, places.get(w), "walk", end, d, 60 * P.speed))));
  await pause(X, 600);
  for (let i = 0; i < 6; i++) { pose(X, gran, i % 2 ? "rim" : "rimTalk"); await pause(X, 340); }
  verse(X, gran.x + 8, X.y - 40, 3);
  pose(X, gran, "lift"); await pause(X, 700);
  pose(X, gran, "liftHigh"); await pause(X, 900);
  pose(X, a, "squeal"); await pause(X, 250); pose(X, b, "squeal");
  for (let i = 0; i < 4; i++) { pose(X, a, i % 2 ? "squeal" : "squealB"); pose(X, b, i % 2 ? "squealB" : "squeal"); await pause(X, 450); }
  pose(X, a, "squeal"); pose(X, b, "squeal"); pose(X, gran, "rimLaugh"); await pause(X, 1500);
  pose(X, a, "laugh"); pose(X, b, "laugh"); await pause(X, 1300);
  await Promise.all([...order].reverse().map(([w], i) => pause(X, i * 500).then(() => goOut(X, w, from, "walk", "stand", 60 * P.speed))));
}
async function ready(X, T) {
  const { P } = X, x = (u) => T.X0 + u * 2;
  setHouse(T.house, { door: 1 });
  const mum = person(X, "lady", "mother", "mother", x(11), 1, { size: "mother", pose: "capIn" });
  const boy = boyAt(X, x(11), 1, { full: false, pose: "bareStand" });
  await pause(X, 500);
  await Promise.all([enter(X, boy, x(29), "bare", "bareStand", -1, 50), pause(X, 500).then(() => enter(X, mum, x(17), "capWalk", "capIn", 1, 30))]);
  await pause(X, 1300);
  pose(X, mum, "capSet", 1); await pause(X, 900);
  pose(X, boy, "stand", -1); pose(X, mum, "giveE", 1); await pause(X, 700);
  for (let i = 0; i < 6; i++) { pose(X, mum, i % 2 ? "vestB" : "vestA"); await pause(X, 350); }
  pose(X, mum, "giveB"); await pause(X, 900);
  pose(X, boy, "hold", -1); pose(X, mum, "giveE"); await pause(X, 600);
  pose(X, mum, "stand"); await pause(X, 600);
  boy.speed = Math.max(50, Math.min(140, Math.abs(T.far - boy.x) / 4)) * P.speed;
  pose(X, mum, "wave");
  await goOut(X, boy, T.far, "march", "hold");
  await goOut(X, mum, x(11), "walk", "stand", 24);
  setHouse(T.house, { door: 0 });
}
// how the doorstep is laid out (art columns from the house's left): five eggs on the step, three coins lying apart before it
const EGG_AT = [23, 28, 33, 38, 43], COIN_AT = [22, 29, 36];
async function bag(X, T) {
  const { P } = X, x = (u) => T.X0 + u * 2, seat = X.y;
  const boy = boyAt(X, x(11), 1, { full: true, pose: "stand" });
  setHouse(T.house, { door: 1 });
  await enter(X, boy, x(15), "walk", "stand", 1, 20);
  setHouse(T.house, { door: 0 });
  await pause(X, 300);
  pose(X, boy, "sit");
  const laid = [];
  await pause(X, 500);
  for (let i = 0; i < 5; i++) {
    pose(X, boy, "sitDip"); await pause(X, 200);
    pose(X, boy, "sitShow"); await pause(X, 250);
    pose(X, boy, `egg${4 - i}`); await pause(X, 350);
    laid.push(thing(X, "egg", "egg", x(EGG_AT[4 - i]), seat - 8));
    pose(X, boy, "sit"); await pause(X, 150);
  }
  swap(X, boy, boySheet(P, false));
  for (let i = COIN_AT.length - 1; i >= 0; i--) {
    pose(X, boy, "sitDip"); await pause(X, 200);
    pose(X, boy, "sitShowC"); await pause(X, 200);
    pose(X, boy, `coin${i}`); await pause(X, 300);
    laid.push(thing(X, "coin", "coin", x(COIN_AT[i]), seat + 4)); // in front of the step, clear of the eggs
    pose(X, boy, "sit"); await pause(X, 150);
  }
  for (let i = 0; i < 8; i++) { pose(X, boy, i % 2 ? "sitCountB" : "sitCountA"); await pause(X, 400); }
  pose(X, boy, "sit"); await pause(X, 1200);
  // he stands up and takes himself indoors; what lay on the step goes with the scene
  pose(X, boy, "stand"); await pause(X, 400);
  setHouse(T.house, { door: 1 });
  await goOut(X, boy, x(11), "walk", "stand", 20);
  setHouse(T.house, { door: 0 });
  await $(hide(X, laid, 600));
}
async function sill(X, T) {
  const { C, P } = X, x = (u) => T.X0 + atU(T.flip, u) + T.shift, y = X.y - (SILL + 1) * 2;
  const d = T.flip ? -1 : 1;
  const cat = thing(X, "cat", "cat", T.end, X.y);
  cat.el.style.opacity = "0";
  if (X.look.glow) X.run.glow(cat.el, 36, X.S.cat.w / 2, X.S.cat.h / 2);
  const go = async (to, h, ms) => { C.cycle(cat, 0, 2, 320, Math.sign(to - cat.x) || d); const from = cat.x; cat.x = to; await $(C.move(cat.el, [C.at(cat, from, h), C.at(cat, to, h)], ms, "linear")); };
  const hop = async (to, h) => {
    const from = [cat.x, cat.y], dir = Math.sign(to - cat.x) || d;
    C.pose(cat, 0, dir);
    await $(C.move(cat.el, [C.at(cat, ...from), C.at(cat, (from[0] + to) / 2, Math.min(from[1], h) - 10), C.at(cat, to, h)], 500, "linear"));
    C.place(cat, to, h, dir);
  };
  const trot = (px) => (Math.abs(px) / (45 * P.speed)) * 1000;
  // up from the card's end, a hop onto the sill
  await $(Promise.all([fadeTo(X, cat, 0, 1, 500), go(x(36), X.y, trot(x(36) - T.end))]));
  await hop(x(28), y);
  C.pose(cat, 2, -d); await pause(X, 900);
  await go(x(5), y, 2600);
  await go(x(19), y, 1600);
  C.pose(cat, 2, -d);
  await pause(X, 3500);
  // down again and back the way it came
  await hop(x(34), X.y);
  const ms = trot(T.end - cat.x);
  await $(Promise.all([go(T.end, X.y, ms), pause(X, ms - 500).then(() => fadeTo(X, cat, 1, 0, 500))]));
}

// ---- no card wide enough: along the bottom of the screen
async function bottom(X) {
  const { C, P } = X, w = innerWidth;
  X.y = C.y;
  const speed = Math.max(55, Math.min(150, w / 7)) * P.speed;
  if (P.walk === "cat") {
    const cat = thing(X, "cat", "cat", -14, X.y);
    if (X.look.glow) X.run.glow(cat.el, 36, X.S.cat.w / 2, X.S.cat.h / 2);
    C.cycle(cat, 0, 2, 320, 1);
    await $(C.move(cat.el, [C.at(cat, -14, X.y), C.at(cat, w + 20, X.y)], ((w + 34) / Math.max(45, w / 14)) * 1000, "linear"));
    return;
  }
  const boy = boyAt(X, -24, 1, { full: P.full, pose: "stand" });
  boy.speed = speed;
  boy.el.style.zIndex = ""; // here the girl's hand and egg stay in front of him
  boy.el.style.opacity = "1";
  if (P.walk === "count") {
    await walk(X, boy, Math.round(w * 0.45), "count", "countA");
    for (let i = 0; i < 6; i++) { pose(X, boy, i % 2 ? "countB" : "countA"); await pause(X, 400); }
    await walk(X, boy, w + 24, "count", "countA");
    return;
  }
  const girl = person(X, "lady", "olderB", "girl", w + 24, -1, { size: "older", pose: "eggWalk0" });
  girl.el.style.opacity = "1"; girl.speed = speed;
  const meet = Math.max(70, Math.round(w * 0.42));
  await $(Promise.all([walk(X, boy, meet, "march", "hold"), walk(X, girl, meet + 46, "eggWalk", "eggStand")]));
  await pause(X, 400);
  sings(X, boy, 1, 26, 4);
  for (let i = 0; i < 5; i++) { pose(X, boy, i % 2 ? "verseB" : "pointGirl"); await pause(X, 400); }
  await walk(X, girl, meet + 30, "eggWalk", "eggStand", 30);
  pose(X, girl, "crouchEgg", -1); await pause(X, 700);
  pose(X, boy, "draw"); await pause(X, 400);
  pose(X, boy, "tipped"); await pause(X, 400);
  await twoDrops(X, meet + 21, X.y - 43, X.y - 28); // from the bottle's mouth onto her hair
  pose(X, girl, "crouchEggWet", -1); await pause(X, 600);
  pose(X, boy, "pocket"); await pause(X, 400);
  pose(X, girl, "eggStand", -1); await pause(X, 300);
  pose(X, boy, "palm");
  await walk(X, girl, meet + 32, "eggWalk", "reachEgg", 30);
  await pause(X, 600);
  pose(X, girl, "reach", -1); pose(X, boy, "gotEgg"); await pause(X, 700);
  pose(X, boy, "eggOnly", 1); await pause(X, 500);
  swap(X, boy, boySheet(P, true));
  pose(X, boy, "stand", 1);
  await Promise.all([walk(X, boy, -30, "walk", "stand"), walk(X, girl, w + 30, "walk", "stand")]);
}

// ---- one sequence
const ROOM = 80;
async function udatul(run, ctx) {
  if (!(await run.settle(800))) return;
  const S = sprites(), ud = run.ud || (run.ud = { decor: {}, els: {} });
  const D = diaryOf(run, "udDate", { turn: 0 });
  const P = planOf(ctx, D.st, D.turn);
  D.turn = P.next;
  const scene = P.scene, look = LOOKS.of(ctx);
  run.stage.dataset.udScene = scene;
  delete run.stage.dataset.udDone;
  // the cards that can hold a house with nothing written under it
  const fits = (c, flip) => { const form = c.room >= ROOM && stageOn(c.width); return form && insetOn(c, form, flip) != null; };
  const pool = blankFirst(byTop(DECOR.forPass(run.owner).filter((c) => fits(c, false) || fits(c, true))), { w: 220, up: 78 });
  const wide = pool.filter((c) => c.width >= 220), list = wide.length ? wide : pool;
  for (const k of ["A", "B"]) {
    if (!ud.els[k] || !list.some((c) => c.el === ud.els[k])) {
      const free = list.find((c) => c.el !== ud.els[k === "A" ? "B" : "A"] && fits(c, k === "B"));
      ud.els[k] = (free || list.find((c) => fits(c, k === "B")) || {}).el;
    }
  }
  const homely = scene === "ready" || scene === "bag";
  const which = homely || scene === "well" ? "A" : P.house;
  const main = list.find((c) => c.el === ud.els[which]);
  if (!main) {
    return castPass(run, { legs: null, side: 1 }, async (C) => {
      C.y = edgeLeg(1, 24).y;
      await bottom({ run, ctx, P, S, C, look, D, y: C.y, fixed: true });
    });
  }
  const flip = which === "B", form = stageOn(main.width);
  const y = main.top - (main.cap ? 2 : 0), mainX = insetOn(main, form, flip);
  // the houses: the one this scene is at, and the other on a second card
  const common = { snow: P.snow, inside: P.inside, night: P.night, win: 0, door: 0 };
  const other = list.find((c) => c.el === ud.els[flip ? "A" : "B"] && c.el !== main.el);
  for (const d of Object.values(ud.decor)) if (d && !d.dead && d.data.kind && d.data.el === main.el && d !== ud.decor[which]) setHouse(d, { off: true });
  const house = decor(run, which, main, mainX, houseWide(form), drawHouse, { ...common, off: false, el: main.el, form, kind: homely ? "home" : which, bloom: which === "B" && P.bloom });
  let otherX = null, otherForm = null;
  if (other) {
    const k = flip ? "A" : "B";
    otherForm = stageOn(other.width); otherX = insetOn(other, otherForm, !flip);
    if (otherX != null) decor(run, k, other, otherX, houseWide(otherForm), drawHouse, { ...common, off: false, el: other.el, form: otherForm, kind: k, bloom: k === "B" && P.bloom });
  }
  // the well at a card's end: a third card, else the end of a card that has room beside its house
  const taken = [main, ...(other ? [other] : [])];
  const spot = (c) => {
    const left = c.l != null ? c.l : c.left;
    const h = c === main ? [mainX, mainX + houseWide(form)] : c === other && otherX != null ? [otherX, otherX + houseWide(otherForm)] : null;
    for (const x of [2, c.width - 102]) if (x >= 0 && c.room >= ROOM && (!h || x + 100 <= h[0] + 6 || x >= h[1] - 6) && !onText(c, left + x, 100)) return x;
    return null;
  };
  const third = DECOR.forPass(run.owner).filter((c) => !taken.some((t) => t.el === c.el));
  let wellCard = [...third, ...(other ? [other] : []), main].find((c) => spot(c) != null), wellX = wellCard ? spot(wellCard) : null;
  if (scene === "well" && !wellCard) { setHouse(house, { off: true }); wellCard = main; wellX = Math.max(0, Math.min(main.width - 100, mainX)); }
  const well = wellCard && decor(run, "well", wellCard, wellX, 100, drawWell, { el: wellCard.el, snow: P.snow, night: P.night });
  const card = scene === "well" ? wellCard : main;
  const gy = card.top - (card.cap ? 2 : 0);
  return castPass(run, { legs: [cardLeg(card, -1, 12)], cards: DECOR.forPass(run.owner), stand: 0 }, async (C) => {
    const X = { run, ctx, P, S, C, look, D, y: gy, fixed: false };
    await pause(X, 600);
    const box = firstBox(house), X0 = box ? box.x : (main.l != null ? main.l : main.left) + mainX;
    const right = Math.min(main.r, innerWidth) - 16, left = Math.max(main.l != null ? main.l : main.left, 0) + 16;
    // the end he comes from (beside the door) and the one he goes on to; the lad comes from the window's side
    const end = flip ? left : right, far = flip ? right : left;
    // a narrow house turned round is a narrower picture: its places move with it
    const shift = flip && form !== "full" ? -(HW - 36) * 2 : 0;
    const T = { house, X0, flip, form, shift, end, far, near: form === "full" ? far : end, card: main };
    if (scene === "well") {
      T.wellX = (firstBox(well) || { x: (card.l != null ? card.l : card.left) + wellX }).x;
      const l = card.l != null ? card.l : card.left;
      T.wellEdge = wellX < card.width / 2 ? Math.max(6, l - 10) : Math.min(innerWidth - 6, card.r + 10);
    }
    if (scene === "gardener") await gardener(X, T);
    else if (scene === "lad") await ladScene(X, T);
    else if (scene === "well") await wellScene(X, T);
    else if (scene === "ready") await ready(X, { ...T, far: right });
    else if (scene === "bag") await bag(X, T);
    else await sill(X, T);
    await pause(X, 700);
  });
}

defineSeason({
  id: "udatul-ro",
  name: "Udatul",
  aka: ["Stropitul", "Strochitul"],
  since: "0.3.7",
  cultures: ["romania"],
  region: "Transilvania",
  date: DATE.orthodoxEaster(1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: udatul,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the house with the flower pot on its sill", id: "ud-a", min: 1 },
  },
  internals: { ART, BI, GI, WI, BOY_POSE, LADY_POSE, WIN_POSE, CELLS, EGG_AT, COIN_AT, sceneOf, planOf, stageOn, onText, insetOn, sprites },
});
