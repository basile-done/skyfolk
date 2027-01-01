// husvet-ro: Húsvét, Western Easter Sunday and Monday as the Hungarians of Romania keep it (Sunday: a girl and her mother dye eggs red and set a plate by the door; Monday: three boys in Sunday clothes come to the gate dressed with fir and ribbons, say a rhyme, sprinkle the girl with three drops of scent and are thanked with red eggs and sweet bread)
//
// The custom is kept in its gentlest form: it is called "Easter Monday
// sprinkling", the bottle holds scent, the eggs are plain red, the clothes are
// plain Sunday clothes. The bucket of water of older times is only the show's
// own joke: the girl shakes her head, it is set down, never lifted at anyone
// and never emptied. Nothing of the churches, no words, no drink taken (the
// jug and glasses on the bench stand untouched). The Sunday dyeing is the
// show's own.

// ---- art
const HV_PAL = {
  ...PAL,
  m: "#9c4a3a", q: "#d79a3c", z: "#55371f", j: "#c98c68", h: "#6a4a2a", i: "#37682f", f: "#2f5b34",
  P: "#e77fa6", O: "#ee9436", V: "#8a63c8", W: "#e8e1d0", R: "#a4472f", Q: "#7c3222", D: "#7a5230",
  F: "#b9bcc6", G: "#4a3018", Y: "#ffdc7a", B: "#3b4459", c: "#c7d6e6",
  E: "#a81f24", L: "#e4695c", t: "#9a5f28", J: "#f6e4b4", M: "#1d4468",
};
const FW = 33, FH = 34, CX = 16, FLOOR = 33;
const EGG = [".EE.", "ELEE", "EEEE", "EEEE", ".EE."]; // an oval, narrow above, wide below, one light spot
const BUN = [".tt...", "ttDt..", "tttttt", ".DDDD."]; // a small sweet bun, brown all over, a bite out of it
// An egg with its own dark edge, so that eggs lying together stay apart.
const eggAt = (g, x, y) => {
  EGG.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) px(g, x + i + a, y + j + b, "k"); }));
  stampAt(g, EGG, x, y);
};
const BOTTLE = [".n.", ".g.", "vnv", "vgv", "vvv"]; // a round stopper, a neck, a small glass belly
// The bucket, 8 wide: its handle above the rim. kind: 0 full, 1 slopping, 2 iced, 3 running over, 4 empty, 5 a third, 6 two thirds
const pail = (g, x, y, kind) => {
  const [P, H] = pen(g);
  // a bow handle, high enough to stay open
  for (const [a, b] of [[0, -1], [0, -2], [1, -3], [1, -4], [2, -5], [3, -5], [4, -5], [5, -5], [6, -4], [6, -3], [7, -2], [7, -1]]) P(x + a, y + b, "k");
  const top = kind === 2 ? "nnggnnnn" : kind === 4 || kind === 5 || kind === 6 ? "BBBBBBBB" : "cccccccc";
  [top, "BBBBBBBB", "FnFFFFBB", "FnFFFFBB", "BBBBBBBB", ".FFFFBB."].forEach((row, i) => { for (let k = 0; k < 8; k++) if (row[k] !== ".") P(x + k, y + i, row[k]); });
  if (kind === 5) H(x + 1, x + 6, y + 3, "v");
  if (kind === 6) H(x + 1, x + 6, y + 1, "v");
  if (kind === 1) { P(x - 1, y + 1, "v"); P(x - 1, y + 2, "v"); P(x + 8, y + 2, "v"); }
  if (kind === 3) { H(x + 1, x + 6, y - 1, "v"); for (const [a, b] of [[-1, 0], [-1, 1], [-1, 3], [-2, 4], [8, 0], [8, 2], [8, 4], [9, 5]]) P(x + a, y + b, "v"); }
};
const stampAt = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") px(g, x + i, y + j, c); }));
const capOn = (g, cx, y) => { const [, H] = pen(g); H(cx - 2, cx + 2, y - 1, "C"); H(cx - 4, cx + 3, y, "C"); H(cx - 4, cx + 5, y + 1, "C"); };
const capInHand = (g, x, y) => { const [, H] = pen(g); H(x - 2, x + 2, y, "C"); H(x - 3, x + 3, y + 1, "C"); H(x - 2, x + 2, y + 2, "k"); };
// The face, its top row at y; o: shut, mouth ("smile" "talk" "laugh" "none"), turn (the head turned), wrinkle
const head = (g, cx, y, o) => {
  const [P, H] = pen(g), t = o.turn || 0;
  H(cx - 2, cx + 2, y, "H"); H(cx - 3, cx + 3, y + 1, "H");
  for (let r = 2; r <= 5; r++) H(cx - 2, cx + (r === 5 ? 3 : 4), y + r, "s");
  H(cx - 1, cx + 2, y + 6, "s");
  H(cx - 3, cx - 2, y + 2, "H"); P(cx - 3, y + 3, "H"); P(cx - 3, y + 4, "H"); P(cx - 3, y + 5, "s");
  const e = cx - 0 + t;
  if (o.lids) { H(e + 1, e + 2, y + 3, "D"); H(e + 4, e + 5, y + 3, "D"); } // shut: two thin lines in a soft brown
  else if (o.shut) for (const x of [e - 2, e + 2]) { P(x, y + 3, "h"); P(x + 1, y + 2, "h"); P(x + 2, y + 3, "h"); } // two short curved lids
  else { P(e, y + 3, "k"); P(e + 3, y + 3, "k"); }
  if (o.mouth === "talk") { H(e + 1, e + 2, y + 5, "k"); H(e + 1, e + 2, y + 6, "m"); }
  else if (o.mouth === "laugh") { P(e, y + 5, "m"); H(e + 1, e + 2, y + 5, "n"); P(e + 3, y + 5, "m"); H(e + 1, e + 2, y + 6, "m"); }
  else { H(e + 1, e + 2, y + 5, "m"); if (o.mouth === "smile" && !o.lids) { P(e, y + 4, "m"); P(e + 3, y + 4, "m"); } }
  if (o.wrinkle) P(e + 4, y + 4, "j"); // a small crease at the nose
};
// An arm from the shoulder to the hand: sleeve, a shaded underside, a hand of 2 × 2.
const arm = (g, sx, sy, hx, hy, c) => {
  line(g, sx, sy + 1, hx, hy + 1, "F"); line(g, sx, sy, hx, hy, c);
  const [P] = pen(g); P(hx, hy, "s"); P(hx + 1, hy, "s"); P(hx, hy + 1, "s"); P(hx + 1, hy + 1, "s");
};
const STEP = [[-2, 2], [-1, 1], [1, -1], [-1, 1]];
const leg = (g, hx, hy, fx, colour, skin) => {
  line(g, hx, hy, fx, FLOOR - 1, colour); line(g, hx + 1, hy, fx + 1, FLOOR - 1, colour);
  if (skin) { const [P] = pen(g); P(fx, FLOOR - 1, "s"); P(fx + 1, FLOOR - 1, "s"); }
  const [, H] = pen(g); H(fx, fx + 2, FLOOR, "k");
};
// ---- a boy. o: T torso, L legs; f: the pose
//   hands [[back x, back y], [front x, front y]] from (cx, shoulder)
function boy({ T, L }, f, wet) {
  const g = grid(FW, FH), [P, H] = pen(g), cx = CX;
  const p = BOY_POSE[f], sit = p.sit;
  const hipY = sit ? FLOOR - 7 : FLOOR - L, lean = p.lean || 0, sh = hipY - T + (lean ? 2 : 0), hx = cx + lean;
  const top = sh - 7 + (p.nod || 0);
  if (sit) {
    for (const dy of [0, 1]) H(cx - 2, cx + 5, hipY + dy, "T");
    for (const x of [cx + 2, cx + 4]) { line(g, x + 1, hipY + 1, x + 1, FLOOR - 1, "T"); P(x + 2, hipY + 2, "T"); H(x + 1, x + 2, FLOOR, "k"); }
  } else {
    const w = p.walk != null ? STEP[p.walk] : [0, 0];
    leg(g, cx - 2, hipY, cx - 2 + w[0] - (lean ? 1 : 0), "T"); leg(g, cx + 1, hipY, cx + 1 + w[1] + (lean ? 1 : 0), "T");
  }
  for (let y = sh; y < sh + T + (lean ? -2 : 0); y++) {
    const d = lean ? Math.round(((sh + T - y) * lean) / T) : 0;
    H(cx - 3 + d, cx + 3 + d, y, "S"); H(cx - 3 + d, cx - 1 + d, y, "V"); H(cx + 2 + d, cx + 3 + d, y, "V");
    if (y > sh + 2) H(cx - 3 + d, cx + 3 + d, y, "V");
  }
  H(cx - 3, cx + 3, hipY - 1, "T");
  H(hx - 1, hx + 1, sh, "S");
  const capped = p.cap === "on";
  head(g, hx, top, p);
  if (wet) { // a short cape and hood in the coat's own colour, a darker edge, the face free
    const c = "V", e = "M";
    for (let y = sh; y < sh + T - 1; y++) { const d = lean ? Math.round(((sh + T - y) * lean) / T) : 0, s = Math.min(3, y - sh); H(cx - 3 - s + d, cx - 1 + d, y, c); H(cx + 1 + d, cx + 3 + s + d, y, c); P(cx + d, y, e); }
    H(cx - 6, cx + 6, sh + T - 2, e);
    if (capped) {
      H(hx - 2, hx + 3, top - 1, c); H(hx - 4, hx + 4, top, c); H(hx - 4, hx + 5, top + 1, c); H(hx - 2, hx + 4, top + 1, e);
      for (let y = top + 2; y <= top + 5; y++) { H(hx - 4, hx - 3, y, c); P(hx - 2, y, e); P(hx + 5, y, e); }
      H(hx - 3, hx - 2, top + 6, c); P(hx - 1, top + 6, e); P(hx + 3, top + 6, e); H(hx + 4, hx + 4, top + 6, c);
    } else { H(hx - 6, hx - 3, sh - 1, c); H(hx - 6, hx - 4, sh - 2, c); H(hx - 6, hx - 4, sh - 3, e); } // the hood down on his back
  } else if (capped) capOn(g, hx, top);
  const [b, fr_] = p.hands, bx = hx + b[0], by = sh + b[1], fx = hx + fr_[0], fy = sh + fr_[1];
  arm(g, hx - 3, sh + 1, bx, by, wet ? "V" : "S");
  if (p.hold === "cap" && !wet) capInHand(g, bx + 1, by - 1);
  arm(g, hx + 3, sh + 1, fx, fy, wet ? "V" : "S");
  if (p.pail != null) { pail(g, fx - 5, fy + 3, wet && p.pail !== 2 ? 3 : p.pail); P(fx, fy + 1, "s"); P(fx + 1, fy + 1, "s"); P(fx - 4, fy + 1, "s"); P(fx - 3, fy + 1, "s"); }
  if (p.egg) stampAt(g, EGG, fx - 1, fy - 4);
  if (p.bread === "both") { // held below the mouth in the fingers of both hands
    stampAt(g, BUN, bx + 1, by - 1);
    for (const x of [bx + 1, fx - 1]) { P(x, by + 1, "s"); P(x, by + 2, "s"); }
  } else if (p.bread) stampAt(g, BUN, fx - 2, fy - 4);
  if (p.bottle === "hold") stampAt(g, BOTTLE, fx, fy - 4);
  if (p.bottle === "pocket") stampAt(g, BOTTLE.slice(0, 3), fx, fy - 2);
  if (p.bottle === "tip") stampAt(g, ["vv....", "vnvg..", "vvvggn", "....n."], fx + 1, fy - 1);
  return out(g);
}
const HANG = [[-5, 7], [5, 7]], CHEST = [[-5, 4], [5, 5]];
const CARRY = [[3, 4], [8, 4]];
const BOY_POSE = {
  stand: { cap: "on", hands: HANG },
  walk0: { cap: "on", walk: 0, hands: [[-7, 6], [6, 6]] }, walk1: { cap: "on", walk: 1, hands: HANG },
  walk2: { cap: "on", walk: 2, hands: [[-4, 7], [4, 6]] }, walk3: { cap: "on", walk: 3, hands: HANG },
  buck0: { cap: "on", walk: 0, hands: CARRY, pail: 1 }, buck1: { cap: "on", walk: 1, hands: CARRY, pail: 0 },
  buck2: { cap: "on", walk: 2, hands: CARRY, pail: 1 }, buck3: { cap: "on", walk: 3, hands: CARRY, pail: 0 },
  ice0: { cap: "on", walk: 0, hands: CARRY, pail: 2 }, ice1: { cap: "on", walk: 1, hands: CARRY, pail: 2 },
  ice2: { cap: "on", walk: 2, hands: CARRY, pail: 2 }, ice3: { cap: "on", walk: 3, hands: CARRY, pail: 2 },
  buckStand: { cap: "on", hands: CARRY, pail: 1 },
  buckIce: { cap: "on", hands: CARRY, pail: 2 }, buckOver: { cap: "on", hands: CARRY, pail: 3 },
  bend: { cap: "on", lean: 3, hands: [[3, 7], [5, 7]] },
  knock: { cap: "on", lean: 3, hands: [[-4, 6], [6, 5]] }, knock2: { cap: "on", lean: 3, hands: [[-4, 6], [6, 8]] },
  wipeA: { cap: "on", hands: [[-3, 6], [3, 6]] }, wipeB: { cap: "on", hands: [[-3, 10], [3, 10]] },
  capTouch: { cap: "on", hands: [[-5, 7], [5, -6]] },
  held: { hold: "cap", hands: CHEST },
  rhyme: { hold: "cap", mouth: "talk", hands: CHEST }, rhymeB: { hold: "cap", hands: CHEST },
  draw: { hold: "cap", hands: [[-5, 4], [4, 7]], bottle: "pocket" },
  lift: { hold: "cap", hands: [[-5, 4], [8, 1]], bottle: "hold" },
  tip: { hold: "cap", hands: [[-5, 4], [8, -6]], bottle: "tip" },
  recv: { hold: "cap", hands: [[-5, 4], [8, 4]] },
  recvEgg: { hold: "cap", hands: [[-5, 4], [8, 4]], egg: true },
  pocket: { hold: "cap", hands: [[-5, 4], [2, 7]], egg: true },
  recvBread: { hold: "cap", hands: [[-5, 4], [8, 4]], bread: true },
  pocketBread: { hold: "cap", hands: [[-5, 4], [2, 7]], bread: true },
  eatBread: { hold: "cap", hands: [[-5, 4], [6, 1]], bread: true },
  showOn: { cap: "on", hands: [[-5, 7], [8, 1]], bottle: "hold" },
  pocketOn: { cap: "on", hands: [[-5, 7], [4, 7]], bottle: "pocket" },
  pumpUp: { cap: "on", hands: [[-5, 7], [8, -2]] }, pumpDown: { cap: "on", lean: 1, hands: [[-5, 7], [7, 5]] },
  combA: { hands: [[-5, 7], [7, -6]] }, combB: { hands: [[-5, 7], [4, -8]] },
  watch: { cap: "on", lean: 2, hands: [[1, 7], [5, 7]] },
  nape: { cap: "on", hands: [[-4, -1], [5, 7]] },
  sit: { sit: true, cap: "on", hands: [[-2, 5], [5, 5]] },
  sitEgg: { sit: true, cap: "on", hands: [[-2, 5], [8, 2]], egg: true },
  sitLay: { sit: true, cap: "on", lean: 3, hands: [[-2, 5], [8, 7]], egg: true },
  sitDown: { sit: true, cap: "on", lean: 3, hands: [[-2, 5], [8, 7]] },
  sitBread: { sit: true, cap: "on", hands: [[-2, 4], [5, 4]], bread: "both" },
  sitBite: { sit: true, cap: "on", mouth: "talk", hands: [[-2, 1], [5, 1]], bread: "both" },
  sitDip: { sit: true, cap: "on", lean: 2, hands: [[-4, 6], [9, 4]] },
  sitNeck: { sit: true, cap: "on", hands: [[-2, 5], [-4, -1]] },
};
// ---- a girl or a mother. o: T, L, apron; f: the pose
const GIRL_POSE = {
  stand: { hands: HANG },
  walk0: { walk: 0, hands: [[-6, 6], [6, 6]] }, walk1: { walk: 1, hands: HANG }, walk2: { walk: 2, hands: [[-4, 7], [4, 6]] }, walk3: { walk: 3, hands: HANG },
  laugh: { shut: true, mouth: "laugh", hands: [[-5, 7], [3, 3]] },
  wagA: { mouth: "smile", turn: -2, hands: [[-5, 7], [7, -5]], finger: true },
  wagB: { mouth: "smile", turn: 1, hands: [[-5, 7], [10, -5]], finger: true },
  nod: { nod: 2, hands: HANG },
  glad: { shut: true, mouth: "smile", hands: [[-5, 6], [4, 6]] },
  joy: { shut: true, mouth: "laugh", shrug: true, hands: [[-6, 3], [6, 3]] },
  reach: { hands: [[-5, 7], [8, 4]] }, reachEgg: { hands: [[-5, 7], [8, 4]], egg: true },
  reachBread: { hands: [[-5, 7], [8, 4]], bread: true },
  walkEgg0: { walk: 0, hands: [[-6, 6], [7, 4]], egg: true }, walkEgg1: { walk: 1, hands: [[-5, 7], [7, 4]], egg: true },
  walkEgg2: { walk: 2, hands: [[-4, 7], [7, 4]], egg: true }, walkEgg3: { walk: 3, hands: [[-5, 7], [7, 4]], egg: true },
  hold: { hands: [[4, 5], [11, 5]] },
  carry0: { walk: 0, hands: [[4, 5], [11, 5]] }, carry1: { walk: 1, hands: [[4, 5], [11, 5]] }, carry2: { walk: 2, hands: [[4, 5], [11, 5]] }, carry3: { walk: 3, hands: [[4, 5], [11, 5]] },
  place: { lean: 2, hands: [[2, 8], [7, 8]] },
  countA: { lean: 1, hands: [[-5, 7], [6, -2]], finger: "down" }, countB: { lean: 1, hands: [[-5, 7], [10, -2]], finger: "down" },
  rain: { hands: [[-5, 7], [10, 2]], palm: true }, point: { hands: [[-5, 7], [8, -6]], finger: true, mouth: "talk" },
  // her plait: taken by its end in front of her chest, then lifted to under her nose
  plaitTake: { mouth: "smile", turn: -2, hands: [[-5, 7], [3, 4]], plait: 1 },
  plait: { mouth: "smile", turn: -2, hands: [[-5, 7], [3, 0]], plait: 2, lids: true },
  wrinkle: { mouth: "smile", turn: -2, hands: [[-5, 7], [3, 0]], plait: 2, lids: true, wrinkle: true },
  plaitLaugh: { turn: -2, hands: [[-5, 7], [3, 0]], plait: 2, lids: true, mouth: "laugh" },
  dryA: { hands: [[3, 4], [7, 3]], cloth: 0 }, dryB: { hands: [[3, 4], [7, 5]], cloth: 1 },
  takeCloth: { hands: [[3, 4], [9, 3]], cloth: 2 },
  lay: { lean: 3, hands: [[3, 7], [8, 7]], egg: true },
  spoonIn: { lean: 2, hands: [[-5, 7], [5, 1]], spoon: "in" }, spoonUp: { hands: [[-5, 7], [5, 2]], spoon: "up" },
  spoonEmpty: { hands: [[-5, 7], [5, 2]], spoon: "bare" },
  wave: { mouth: "smile", hands: [[-5, 7], [7, -5]] },
};
function girl({ T, L, apron }, f) {
  const g = grid(FW, FH), [P, H, V] = pen(g), cx = CX, p = GIRL_POSE[f];
  const hipY = FLOOR - L, lean = p.lean || 0, sh = hipY - T + (lean ? 2 : 0), hx = cx + lean, top = sh - 7 + (p.nod || 0);
  const w = p.walk != null ? STEP[p.walk] : [0, 0];
  leg(g, cx - 2, hipY + 1, cx - 2 + w[0], "w"); leg(g, cx + 1, hipY + 1, cx + 1 + w[1], "w");
  const hem = FLOOR - 3;
  for (let y = hipY; y <= hem; y++) { const s = Math.min(3, Math.ceil((y - hipY) / 2)); H(cx - 3 - s, cx + 3 + s, y, "S"); }
  for (let y = sh; y < hipY + (lean ? 1 : 0); y++) { const d = lean ? Math.round(((hipY - y) * lean) / T) : 0; H(cx - 3 + d, cx + 3 + d, y, "S"); }
  H(hx - 1, hx + 1, sh, "w");
  if (apron) { for (let y = hipY; y < hem; y++) H(cx - 1, cx + 4, y, "W"); H(cx - 3, cx + 4, hipY, "W"); }
  if (p.shrug) { H(hx - 4, hx - 2, sh - 1, "S"); H(hx + 2, hx + 4, sh - 1, "S"); }
  head(g, hx, top, p);
  if (apron) { H(hx - 4, hx - 3, top + 4, "H"); H(hx - 5, hx - 3, top + 5, "H"); H(hx - 5, hx - 3, top + 6, "H"); H(hx - 2, hx + 2, top - 1, "H"); }
  else if (!p.plait) { // the plait down her back, tied at the end
    for (let y = top + 3; y <= top + 12; y++) { P(hx - 4, y, y % 2 ? "H" : "h"); P(hx - 5, y, y % 2 ? "h" : "H"); P(hx - 3, y, y < top + 7 ? "H" : "."); }
    H(hx - 5, hx - 4, top + 13, "O"); H(hx - 5, hx - 4, top + 14, "H");
  }
  const [b, fr_] = p.hands, bx = hx + b[0], by = sh + b[1], fx = hx + fr_[0], fy = sh + fr_[1];
  arm(g, hx - 3, sh + 1, bx, by, "S");
  arm(g, hx + 3, sh + 1, fx, fy, "S");
  if (p.plait) { // one rope of her hair, from behind her ear over the shoulder to her hand
    const up = p.plait === 2;
    const way = up ? [[-5, -4], [-5, 1], [-3, 3], [0, 4], [3, 3]] : [[-5, -4], [-5, 2], [-3, 5], [0, 6], [3, 5]];
    if (up) { line(g, hx + 4, sh + 2, hx + 6, sh + 4, "S"); line(g, hx + 6, sh + 4, fx + 2, fy + 2, "S"); } // the elbow out: a lifted arm
    let n = 0;
    const twist = [];
    for (let i = 1; i < way.length; i++) {
      const [x0, y0] = way[i - 1], [x1, y1] = way[i], steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      for (let j = i === 1 ? 0 : 1; j <= steps; j++, n++) {
        const X = hx + x0 + Math.round(((x1 - x0) * j) / steps), Y = sh + y0 + Math.round(((y1 - y0) * j) / steps);
        H(X, X + 1, Y, "H"); H(X, X + 1, Y + 1, "H");
        if (n % 3 === 1) twist.push([X, Y + 1]); // even twists
      }
    }
    for (const [x, y] of twist) P(x, y, "G");
    // above her closed hand the tie and the tip of the brush, ending under her nose
    H(fx, fx + 1, fy - 1, "O"); H(fx, fx + 1, fy - 2, "H"); P(fx, fy - 3, "H");
    for (const dy of [0, 1]) H(fx, fx + 2, fy + dy, "s");
    H(fx, fx + 2, fy + 2, "G"); P(fx - 1, fy, "G"); P(fx - 1, fy + 1, "G"); P(fx + 1, fy, "j"); P(fx + 1, fy + 1, "j");
  }
  if (p.finger === true) V(fx + 1, fy - 3, fy - 1, "s");
  if (p.finger === "down") { P(fx + 2, fy + 2, "s"); P(fx + 3, fy + 3, "s"); }
  if (p.palm) H(fx, fx + 3, fy, "s");
  if (p.egg) stampAt(g, EGG, fx - 1, fy - 4);
  if (p.bread) stampAt(g, BUN, fx - 2, fy - 4);
  if (p.cloth != null) {
    const x = p.cloth === 2 ? fx - 2 : bx + 1, y = p.cloth === 2 ? fy - 1 : by - 2;
    stampAt(g, [".www.", "wwwww", "wwwww", ".w.w."], x, y);
    if (p.cloth !== 2) eggAt(g, x + p.cloth, y - 4);
    P(fx, fy, "s"); P(bx, by + 1, "s");
  }
  if (p.spoon) {
    const down = p.spoon === "in", bx0 = fx + 5, by0 = down ? fy + 6 : fy - 1; // the bowl's floor
    line(g, fx + 1, fy, bx0, by0, "l"); H(bx0, bx0 + 3, by0, "l"); P(bx0 - 1, by0 - 1, "l"); P(bx0 + 4, by0 - 1, "l");
    if (p.spoon === "up") stampAt(g, EGG, bx0, by0 - 5);
  }
  return out(g);
}
const BOY_F = Object.keys(BOY_POSE), GIRL_F = Object.keys(GIRL_POSE);
const BI = Object.fromEntries(BOY_F.map((k, i) => [k, i])), GI = Object.fromEntries(GIRL_F.map((k, i) => [k, i]));
const SIZES = { tall: { T: 8, L: 10 }, mid: { T: 7, L: 8 }, small: { T: 6, L: 6 }, girl: { T: 6, L: 7 }, mother: { T: 8, L: 8, apron: true } };
const LOOK_OF = {
  tall: { C: "#33343f", V: "#2f5f8f", H: "#6a4a2a", h: "#8a6a42" },
  mid: { C: "#5a4535", V: "#7a3f60", H: "#c99a63", h: "#dcb57f" },
  small: { C: "#3f4a3a", V: "#57793a", H: "#3a2a1c", h: "#5a432c" },
};
const boyPal = (k, warm) => ({ ...HV_PAL, ...LOOK_OF[k], S: "#f2f0e8", T: "#33323c", P: "#6d7a8c", F: "#b9bcc6", ...(warm ? { V: "#f2f0e8" } : {}) });
const GIRL_PAL = { a: { ...HV_PAL, S: "#e0567a", H: "#8b5a2e", h: "#c99a63", F: "#a83a5a" }, b: { ...HV_PAL, S: "#2f9c98", H: "#3a2a1c", h: "#6a4a2a", F: "#1f6f6c" }, mother: { ...HV_PAL, S: "#6a6ab0", H: "#5a432c", h: "#8a6a42", F: "#474784" } };
const art = (frames, o) => ({ frames, pal: HV_PAL, ...o });
const over = (frames) => art(frames, { ring: false });

// ---- things
const PLATE_W = 26, PLATE_AT = 32; // px from the one who carries it to the plate's middle
// the plate with n red eggs (two rows) and the sliced loaf at its end; front: one egg moved to the front
const plateRows = (n, bread, front) => {
  const g = grid(PLATE_W + 2, 13), [, H] = pen(g);
  if (bread) stampAt(g, ["..tttt..", ".tqyqyt.", "tqyqyqyt", "tyqyqyqt", "tttttttt"], 20, 6); // a round plaited loaf
  const m = front ? n - 1 : n;
  for (let i = 4; i < m; i++) eggAt(g, 3 + (i - 4) * 5, 3); // the second layer, in the hollows of the first
  for (let i = 0; i < Math.min(4, m); i++) eggAt(g, 1 + i * 5, 6);
  if (front) eggAt(g, 13, 7);
  H(0, PLATE_W + 1, 11, "n"); H(1, PLATE_W, 12, "c");
  return out(g);
};
const PLATES = [...Array.from({ length: 9 }, (_, n) => plateRows(n, true, false)), plateRows(8, true, true)];
const pailRows = (k) => { const g = grid(12, 12); pail(g, 2, 5, k); return out(g); };
const PAILS = [0, 1, 2, 3, 4, 5, 6].map(pailRows);
// the gate: two posts and a top bar, fir branches upright at the posts, three paper ribbons on each; f: sway, kind: 0 hanging, 1 streaming, 2 pulled by the sparrow
const GW = 30, GH = 36;
const gateRows = (sway, stream, snow, tug) => {
  const g = grid(GW, GH), [P, H, V] = pen(g);
  for (const x of [4, 24]) { V(x, 12, 35, "b"); V(x + 1, 12, 35, "a"); }
  H(4, 25, 13, "l"); H(4, 25, 14, "a"); H(6, 23, 24, "b");
  for (const x of [9, 14, 19]) V(x, 15, 35, "l");
  for (const x of [4, 24]) {
    V(x + 1, 1, 12, "D");
    for (let y = 2; y <= 10; y += 2) { const w = 1 + Math.floor((y + 1) / 4); H(x + 1 - w, x + w, y + 1, "f"); P(x - w, y + 2, "f"); P(x + 1 + w, y + 2, "f"); P(x + 1, y, "i"); }
    P(x + 1, 0, "f");
    if (snow) { for (let y = 3; y <= 11; y += 4) H(x - 1, x + 2, y, "n"); P(x + 1, 0, "n"); H(x, x + 1, 12, "n"); }
  }
  if (snow) H(7, 22, 12, "n");
  [[4, "P", "O", "V"], [24, "V", "P", "O"]].forEach(([x, ...cols], side) => cols.forEach((c, i) => {
    const y = 4 + i * 4, x0 = i === 1 ? x + 3 : x - 1 - (i ? 1 : 0), dir = i === 1 ? 1 : -1;
    if (stream) for (let k = 0; k < 7; k++) { const yy = y + (((k + sway) >> 1) % 2); H(x0 - k, x0 - k, yy, c); P(x0 - k, yy + 1, c); }
    else if (tug && side === 1 && i === 0) { line(g, x0, y, x0 - 3, y + 5, c); line(g, x0 - 1, y, x0 - 4, y + 5, c); V(x0 - 3, y + 6, y + 7, c); } // pulled to the beak
    else for (let k = 0; k < 8; k++) { const xx = x0 + (k > 3 ? dir * (sway ? 1 : 0) : 0); P(xx, y + k, c); P(xx + (dir > 0 ? 1 : -1), y + k, c); }
  }));
  return out(g);
};
// frames: 0 1 sway, 2 3 streaming, 4 pulled; then the same under snow (+5)
const GATE = [false, true].flatMap((s) => [gateRows(0, false, s), gateRows(1, false, s), gateRows(0, true, s), gateRows(1, true, s), gateRows(0, false, s, true)]);
// the house front: a window left of the door, eaves; wet: the eaves reach out over the girl
const houseRows = (lit, wide, snow) => {
  const W = wide ? 58 : 30, g = grid(W, 34), [P, H, V] = pen(g);
  for (let y = 8; y <= 33; y++) H(1, 26, y, y > 31 ? "F" : "W");
  for (let y = 0; y < 8; y++) H(Math.max(0, 5 - y), Math.min(29, 22 + y), y, y % 3 === 2 ? "Q" : "R");
  H(0, W - 1, 8, "Q"); if (wide) { H(24, W - 1, 6, "R"); H(24, W - 1, 7, "R"); }
  for (let y = 16; y <= 23; y++) H(2, 7, y, lit ? "Y" : "B");
  H(1, 8, 15, "G"); H(1, 8, 24, "G"); V(1, 15, 24, "G"); V(8, 15, 24, "G"); V(4, 16, 23, "G"); H(2, 7, 19, "G");
  for (let y = 11; y <= 33; y++) H(11, 24, y, "z");
  V(10, 10, 33, "G"); V(25, 10, 33, "G"); H(10, 25, 10, "G");
  if (snow) { H(2, 22, 0, "n"); H(1, W - 2, 7, wide ? "n" : "."); H(1, 3, 6, "n"); H(1, 8, 14, "n"); }
  return out(g);
};
const HOUSES = [false, true].flatMap((s) => [houseRows(false, false, s), houseRows(true, false, s), houseRows(false, true, s), houseRows(true, true, s)]).map((f) => padTo(f, 60));
// a bench by the door: a tray with a jug and three small glasses nobody lifts
const BENCH = [
  "..zz..........", ".nnnn.........", ".RRRR.z.......", "RRqRRz.g..g..g", "RRqRRz.g..g..g", ".RRRR..g..g..g",
  "FFFFFFFFFFFFFF", "llllllllllllll", "bbbbbbbbbbbbbb", ".a..........a.", ".a..........a.",
];
const STOOL_POT = [
  [".zzzzzzzzzz.", "BddddddddddB", "BBBBBBBBBBBB", "BBFBBBBBBBBB", "BBFBBBBBBBBB", ".BBBBBBBBBB.", "llllllllllll", "bbbbbbbbbbbb", ".a........a.", ".a........a.", ".a........a."],
];
const TABLE_ROWS = ["llllllllllllllllllllllllllll", "bbbbbbbbbbbbbbbbbbbbbbbbbbbb", ".aa......................aa.", ".aa......................aa.", ".aa......................aa."];
// the doorway the boys sit in when it storms: eaves, two posts, the open dark door
const PORCH = (() => {
  const g = grid(80, 32), [, H, V] = pen(g);
  for (let y = 0; y < 5; y++) H(5 - y, 74 + y, y, y % 3 === 2 ? "Q" : "R");
  for (let y = 5; y < 32; y++) { H(2, 77, y, "W"); H(8, 71, y, y < 8 ? "G" : "z"); }
  V(7, 5, 31, "G"); V(72, 5, 31, "G");
  return out(g);
})();
const pumpRows = (up) => {
  const g = grid(18, 26), [P, H, V] = pen(g);
  for (const x of [3, 4, 5]) V(x, 6, 25, x === 4 ? "F" : "B");
  H(2, 6, 5, "B"); H(3, 5, 4, "F"); H(6, 11, 11, "B"); H(6, 11, 12, "B"); V(11, 13, 14, "B"); H(1, 8, 25, "B");
  if (up) line(g, 4, 6, 14, 1, "k"); else line(g, 4, 6, 14, 10, "k");
  H(13, 15, up ? 1 : 10, "l");
  return out(g);
};
const PUMP = [pumpRows(true), pumpRows(false)];
const STREAM = [["vv", "v.", "vv", ".v", "vv", "v.", "vv", "vv"], ["v.", "vv", ".v", "vv", "v.", "vv", "vv", ".v"]];
const WALL = (() => { const g = grid(68, 7), [, H] = pen(g); H(0, 67, 0, "W"); for (let y = 1; y < 7; y++) { H(0, 67, y, "F"); for (let x = (y % 2) * 5; x < 68; x += 10) px(g, x, y, "k"); } return out(g); })();
// the sparrow: 0 stand, 1 hop, 2 peck (head down), 3 with a bit of ribbon, 4 hop with it
const SPARROW = (() => {
  const a = [".....bb..", "....bbkb.", "a..bbbbyy", "aabbllbb.", ".abbbbbw.", "...bbww..", "...y..y.."];
  const hop = fr(a, { 5: "..ybbwwy.", 6: "........." });
  const peck = ["........", "...bbb...", "a..bbbbb.", "aabbllbbb", ".abbbbbkb", "...bbww.y", "...y..y.."].map((r) => (r + ".........").slice(0, 9));
  return [a, hop, peck, fr(a, { 3: "aabbllbbP", 4: ".abbbbbwP", 5: "...bbww.P", 6: "...y..yPP" }), fr(hop, { 3: "aabbllbbP", 4: ".abbbbbwP", 5: "..ybbwwyP", 6: ".......PP" })];
})();
const DROP = [[".g.", ".g.", "gvg", "vvv", ".u."]]; // its own light edge, seen before the dark fir too
const SNIFF = [["..k", ".k.", "..k", ".k."]]; // a small breath line over the end of the plait
const NOTE = [["..nnn", "..n.n", "..n..", "..n..", "nnn..", "nnn.."]];
const MARK = [["k..k", ".k.k", "....", ".k.k", "k..k"].map((r) => r.replace(/k/g, "y"))];
const EGGS = [EGG];
const SOLO_SLICE = [BUN];

const BOY_SHEETS = Object.fromEntries(["tall", "mid", "small"].flatMap((k) => [false, true].map((wet) => [`${k}${wet ? "Wet" : ""}`, BOY_F.map((f) => boy(SIZES[k], f, wet))])));
const GIRL_SHEET = GIRL_F.map((f) => girl(SIZES.girl, f)), MOTHER_SHEET = GIRL_F.map((f) => girl(SIZES.mother, f));
const ART = {
  ...Object.fromEntries(["tall", "mid", "small"].flatMap((k) => [
    [k, art(BOY_SHEETS[k], { pal: boyPal(k) })], [`${k}Warm`, art(BOY_SHEETS[k], { pal: boyPal(k, true) })],
    [`${k}Wet`, art(BOY_SHEETS[`${k}Wet`], { pal: boyPal(k) })],
    [`${k}Snow`, over(snowTop(BOY_SHEETS[k], { rel: true }))],
  ])),
  girlA: art(GIRL_SHEET, { pal: GIRL_PAL.a }), girlB: art(GIRL_SHEET, { pal: GIRL_PAL.b }), mother: art(MOTHER_SHEET, { pal: GIRL_PAL.mother }),
  girlSnow: over(snowTop(GIRL_SHEET, { rel: true })), motherSnow: over(snowTop(MOTHER_SHEET, { rel: true })),
  plate: art(PLATES), pail: art(PAILS), gate: art(GATE), house: art(HOUSES), bench: art([BENCH]), pot: art(STOOL_POT), table: art([TABLE_ROWS]),
  pump: art(PUMP), stream: over(STREAM), wall: art([WALL]), porch: art([PORCH]), sparrow: art(SPARROW), drop: over(DROP), note: art(NOTE), sniff: over(SNIFF), egg: art(EGGS), slice: art(SOLO_SLICE),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
const CELLS = [
  [["gate"], ["gate"], ["dye"], ["plate"], ["plate"], ["gate"]], // Easter Sunday
  [["gate"], ["set-out"], ["sprinkle"], ["sprinkle", "count"], ["count"], ["scent"]], // Easter Monday
];
// The scenes of this part of the day in their order (more than one: in turn).
const sceneOf = (ctx) => CELLS[ctx.dayIndex === 1 ? 1 : 0][cell(ctx)];
function planOf(ctx) {
  const monday = ctx.dayIndex === 1, k = cell(ctx), dark = k === 0 || k === 1 || k === 5;
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm;
  const freezing = ctx.band === "freezing", snow = f === "snow";
  const hot = Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot";
  return {
    scenes: sceneOf(ctx),
    monday,
    walk: dark ? "bird" : monday ? "round" : "plate",
    second: monday && k === 3, // the second household, in the afternoon
    rain, storm, snow, freezing, hot: hot && !rain && !snow,
    windy: windOf(ctx) >= 2,
    ice: freezing,
    night: ctx.phase === "night",
    speed: storm ? 1.5 : 1,
  };
}
// The stage on a card w px wide (pure): where things stand, px from the stage's left; null under 170 px.
function stageOn(w, wet) {
  if (!(w >= 170)) return null;
  const full = w >= 240, girlX = wet ? 70 : 86, tall = girlX + 50; // room for the drops to arc
  const gap = full ? Math.max(44, Math.min(56, (w - tall - 16) / 2)) : 0;
  const mid = full ? Math.round(tall + gap) : null, small = full ? Math.round(tall + 2 * gap) : null;
  const pailX = tall + (full ? 22 : 30);
  return { full, w: Math.round(Math.max(full ? small + 16 : pailX + 16, 170)), door: 36, gate: 54, girl: girlX, tall, mid, small, pail: pailX, mother: 36 };
}

// ---- where nothing written is hidden
// Does anything of the stage on card c (its home from x0, w px wide and 72
// up; the figures anywhere along the card, 60 up) stand before a line of text
// or an icon? What is drawn above a card comes from the card (c.ink); bars,
// graphs and card edges are no names. Unknown: only the free height counts.
function hides(c, x0, w = 120) {
  if (!Array.isArray(c.ink)) return (c.free != null ? c.free : c.room) < 72;
  return c.ink.some((q) => {
    const tall = q.b - q.t;
    if (q.k < 1 || tall < 8 || tall > 26 || q.r - q.l < 8) return false;
    const over = (a, b, up) => q.r > a && q.l < b && q.b > c.top - up && q.t < c.top;
    return over(x0, x0 + w, 72) || over(c.left, c.left + c.width, 60);
  });
}
const insetOn = (c, w) => Math.max(0, Math.min(40, Math.floor((c.width - w) / 2)));
const clear = (c) => !hides(c, c.left + insetOn(c, (stageOn(c.width, false) || { w: 170 }).w));

// ---- the home: house, bench and gate (one decoration a household)
function drawHome(box) {
  const S = sprites(), d = box.data;
  if (d.off) { box.el.innerHTML = ""; return; }
  const gateF = (d.snow ? 5 : 0) + (d.tug ? 4 : (d.windy ? 2 : 0) + d.sway), houseF = (d.snow ? 4 : 0) + (d.wet ? 2 : 0) + (d.lit ? 1 : 0);
  let html = "";
  if (d.lit) html += steadyGlowHtml(34, 10, box.h - 28, { opacity: 0.9 });
  html += frameHtml(S.house, houseF, 6, box.h - S.house.h);
  if (d.bench) html += frameHtml(S.bench, 0, 0, box.h - S.bench.h);
  html += `<div data-hv="gate">${frameHtml(S.gate, gateF, d.gateX, box.h - S.gate.h)}</div>`;
  box.el.innerHTML = html;
}
function homeOn(run, card, P, st) {
  const hv = run.hv, key = P.second ? "b" : "a";
  let d = hv.home[key];
  if (d && !d.dead) return d;
  const data = { el: card.el, off: false, snow: P.snow, windy: P.windy, wet: P.rain, lit: false, tug: false, sway: 0, bench: P.monday && !P.rain, gateX: st.gate - 2 };
  d = run.decorate({
    id: "hv-home", zone: "top-left", w: st.w, h: 74, inset: insetOn(card, st.w), sink: 2, slide: false,
    data,
    pick: (cs, self) => cs.filter((c) => c.el === self.data.el),
    draw: drawHome,
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  hv.home[key] = d;
  run.later(700, function sway() {
    if (d.dead) return;
    setDecor(d, "sway", d.data.sway ? 0 : 1);
    run.later(P.windy ? 320 : 900, sway);
  });
  return d;
}

// ---- figures
const EASE = "ease-in-out";
const fadeTo = (X, a, from, to, ms = 450) => { a.el.style.opacity = String(from); return X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms); };
const pose = (X, a, name, d = a.d) => { const m = a.el.dataset.kind === "boy" ? BI : GI; a.pose = name; a.el.dataset.pose = name; X.C.pose(a, m[name], d); };
// A walk whose steps are the figure's own frames (w: "walk", "buck", "walkEgg", "carry"), ending in the pose `end`.
// face: the way it looks all along (a plate carried backwards keeps facing the plate)
async function walk(X, a, x, w = "walk", end = "stand", speed = a.speed, face = 0) {
  const d = face || Math.sign(x - a.x) || a.d, m = a.el.dataset.kind === "boy" ? BI : GI, x0 = a.x;
  const ms = (Math.abs(x - x0) / speed) * 1000;
  if (ms < 40) { C_place(X, a, x, d); pose(X, a, end, d); return true; }
  X.C.cycle(a, m[`${w}0`], 4, 560, d);
  a.el.dataset.pose = w;
  a.x = x;
  const ok = await X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms);
  if (!ok) throw STOP;
  pose(X, a, end, d);
  return true;
}
const C_place = (X, a, x, d) => X.C.place(a, x, a.y, d);
// A breath in the cold: a puff with a blue-grey edge at the mouth, drifting ahead of the one who breathes.
function breathes(X, a) {
  const { run } = X;
  const tick = () => {
    if (!a.el.isConnected || X.C.halted || X.C.done) return;
    const at = actorAt(a.el);
    if (at && shown(a.el) && !a.el.dataset.hidden) {
      const p = document.createElement("div"), d = at.d, x = at.x + d * 12 - 5, y = at.y - a.mouth;
      p.dataset.hv = "breath";
      p.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:10px;height:6px;border-radius:50%;background:#eef4fa;border:1px solid #8a9cb4;box-sizing:border-box`;
      if (X.fixed) p.dataset.sfFixed = "";
      run.stage.appendChild(p);
      const walking = /walk|buck|carry/.test(a.el.dataset.pose || "") ? a.speed * 0.9 : 0;
      run.fx(p, [{ transform: "translate(0px,0px) scale(.7)", opacity: 0.95 }, { transform: `translate(${Math.round(d * (9 + Math.min(60, walking)))}px,-6px) scale(1.2)`, opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    run.later(1300 + Math.random() * 400, tick);
  };
  run.later(400 + Math.random() * 600, tick);
}
const heightOf = (kind) => { const o = SIZES[kind]; return (33 - (o.T + o.L + 7) + 6); };
// kind: tall mid small girlA girlB mother; → an actor standing at (x, X.y), unseen until faded
function person(X, kind, x, d, name) {
  const { C, S, P, run, look } = X, isBoy = !!LOOK_OF[kind], size = isBoy ? kind : kind === "mother" ? "mother" : "girl";
  const sheet = isBoy ? S[`${kind}${P.rain ? "Wet" : P.hot ? "Warm" : ""}`] : S[kind];
  const a = C.actor(sheet, name, { speed: 60 * P.speed, dress: (el) => {
    el.dataset.kind = isBoy ? "boy" : "girl";
    const mouth = (FH + 1 - heightOf(size)) * 2, brow = (FH + 1 - heightOf(size) + 3) * 2;
    LOOKS.dress(run, el, { ...look, breath: false, sweat: false }, { umbrella: null, glow: 44 });
    if (P.snow) run.wear(el, S[isBoy ? `${kind}Snow` : kind === "mother" ? "motherSnow" : "girlSnow"], null, null, "snow");
    if (P.hot) follow(run, el, breather(run, [8, brow + 2], { every: 1400, fx: sweat }), 200);
    el.sfMouth = mouth;
  } });
  a.mouth = 68 - a.el.sfMouth + 2;
  C.place(a, x, X.y, d);
  a.el.style.opacity = "0";
  pose(X, a, "stand", d);
  if (P.freezing) breathes(X, a);
  return a;
}
const thing = (X, sp, name, x, y = X.y, f = 0) => {
  const a = X.C.actor(sp, name);
  X.C.place(a, x, y, 1);
  a.el.style.opacity = "0";
  X.C.pose(a, f, 1);
  return a;
};
const show = (X, list, ms = 500) => Promise.all(list.map((a) => fadeTo(X, a, 0, 1, ms)));
const hide = (X, list, ms = 500) => Promise.all(list.map((a) => { a.el.dataset.hidden = "1"; return fadeTo(X, a, 1, 0, ms); }));
const w$ = async (X, ms) => { await $(X.C.wait(ms)); };
const at = (a, dx, dy) => [a.x + a.d * dx, a.y + 2 - dy];
// a drop flying in an arc from (x, y) up by rise and down to (x1, y1), blown aside by the wind
async function fall(X, x, y, x1, y1) {
  const a = thing(X, X.S.drop, "drop", x, y), slant = X.P.windy ? -10 : 0;
  a.el.style.opacity = "1";
  const path = [0, 0.25, 0.5, 0.75, 1].map((t) => X.C.at(a, x + (x1 - x + slant) * t, y + (y1 - y) * t - 44 * t * (1 - t)));
  await $(X.C.move(a.el, path, 1150, "linear"));
  a.el.remove();
}
const notes = (X, a, n) => { for (let i = 0; i < n; i++) X.run.later(i * 420, () => { if (!X.C.halted && a.el.isConnected) rise(X.run, X.run.stage, X.S.note, a.x + a.d * (16 + (i % 2) * 3), a.y - 36, { up: 28, ms: 1300, dx: 0, clear: false }); }); };
// an egg or a slice goes from one hand to the next: taken off one figure's frame and put on the other's at once, the two hands touching
const handOver = async (X, from, to, fromPose, toPose) => { pose(X, from, fromPose); pose(X, to, toPose); await w$(X, 500); };

// ---- Monday: the sprinkling at a gate
async function sprinkle(X, st, x0, d, card) {
  const { C, S, P } = X, x = (v) => x0 + v;
  const g = person(X, P.second ? "girlB" : "girlA", x(st.girl), 1, "girl");
  const m = person(X, "mother", x(st.mother), 1, "mother");
  await $(show(X, [g, m]));
  const end = Math.min(card.r - 14, innerWidth - 14);
  const kinds = st.full ? ["tall", "mid", "small"] : ["tall"];
  const homes = st.full ? [x(st.tall), x(st.mid), x(st.small)] : [x(st.tall)];
  // the others wait on the next card when this one is narrow
  if (!st.full) await waiting(X, card);
  const speed = Math.max(55, Math.min(150, (end - homes[0]) / 5)) * P.speed;
  const boys = kinds.map((k, i) => { const a = person(X, k, end, -1, `boy-${k}`); a.speed = speed; return a; });
  const tall = boys[0];
  const carried = P.ice ? "buckIce" : P.rain ? "buckOver" : "buckStand";
  // 1. up to the gate, one after another from the card's end, the tall one with the full bucket
  await $(Promise.all(boys.map(async (a, i) => {
    pose(X, a, i ? "stand" : carried, -1);
    await w$(X, (i * 30000) / speed);
    const go = walk(X, a, homes[i], i ? "walk" : X.laden, i ? "stand" : carried, speed);
    await $(Promise.all([fadeTo(X, a, 0, 1, 400), go]));
  })));
  // 2. she sees the bucket, laughs and wags her finger; in rain she is being watered already
  pose(X, g, "laugh");
  await w$(X, 900);
  if (P.rain) {
    pose(X, g, "rain"); await w$(X, 1300);
    pose(X, g, "point"); await w$(X, 1000);
  }
  for (let i = 0; i < 6; i++) { pose(X, g, i % 2 ? "wagB" : "wagA"); await w$(X, 420); }
  pose(X, g, "stand");
  // 3. the bucket is set down behind him, on the side of the card's end
  pose(X, tall, carried, 1);
  await w$(X, 350);
  const bx = tall.x + 24, pail = thing(X, S.pail, "bucket", bx, X.y, P.ice ? 2 : P.rain ? 3 : 1);
  pose(X, tall, "bend", 1); pail.el.style.opacity = "1";
  await w$(X, 600);
  if (P.ice) {
    for (let i = 0; i < 4; i++) { pose(X, tall, i % 2 ? "knock" : "knock2", 1); await w$(X, 380); }
  } else X.C.pose(pail, P.rain ? 3 : 0, 1);
  pose(X, tall, "stand", -1);
  await w$(X, 300);
  for (let i = 0; i < 4; i++) { pose(X, tall, i % 2 ? "wipeB" : "wipeA"); await w$(X, 280); }
  for (const a of boys) { pose(X, a, "capTouch"); }
  await w$(X, 500);
  for (const a of boys) pose(X, a, "held");
  await w$(X, 600);
  // 4. the rhyme: notes at his mouth; she nods
  notes(X, tall, 5);
  for (let i = 0; i < 6; i++) { pose(X, tall, i % 2 ? "rhymeB" : "rhyme"); await w$(X, 340); }
  pose(X, tall, "held");
  for (let i = 0; i < 2; i++) { pose(X, g, "nod"); await w$(X, 350); pose(X, g, "stand"); await w$(X, 300); }
  // 5. the bottle out of his pocket, tipped above her head: three drops
  pose(X, tall, "draw"); await w$(X, 600);
  pose(X, tall, "lift"); await w$(X, 600);
  pose(X, tall, "tip"); pose(X, g, "joy");
  await w$(X, 300);
  for (let i = 0; i < 3; i++) { fall(X, tall.x - 29, X.y - 47, g.x, X.y - 39).catch(() => {}); await w$(X, 370); }
  await w$(X, 1200);
  pose(X, tall, "lift"); await w$(X, 400);
  pose(X, tall, "draw"); await w$(X, 500);
  pose(X, tall, "held");
  await w$(X, 300);
  // 6. her mother brings the plate; she hands each boy a red egg, the small one a slice as well
  pose(X, g, "stand", -1);
  const plate = thing(X, S.plate, "plate", m.x + PLATE_AT, X.y - 16, 8);
  pose(X, m, "hold"); await $(show(X, [plate], 250));
  const mx1 = g.x - 62;
  g.el.parentNode.appendChild(g.el); // she passes in front of the bucket and the boys
  await $(Promise.all([walk(X, m, mx1, "carry", "hold", m.speed, 1), C.move(plate.el, [C.at(plate, plate.x, plate.y), C.at(plate, mx1 + PLATE_AT, plate.y)], (Math.abs(mx1 - m.x) / m.speed) * 1000 || 1)]));
  C.place(plate, mx1 + PLATE_AT, plate.y);
  for (let i = 0; i < boys.length; i++) {
    const a = boys[i], stop = a.x - 32;
    pose(X, g, "reach", -1); await w$(X, 300);
    pose(X, g, "reachEgg", -1); C.pose(plate, 7 - i, 1); await w$(X, 350);
    pose(X, g, "reachEgg", 1);
    if (Math.abs(stop - g.x) > 6) await walk(X, g, stop, "walkEgg", "reachEgg", 70 * P.speed);
    pose(X, g, "reachEgg", 1); pose(X, a, "recv", -1); await w$(X, 350);
    await handOver(X, g, a, "reach", "recvEgg");
    pose(X, g, "stand");
    pose(X, a, "pocket"); await w$(X, 450); pose(X, a, "held");
    if (i === boys.length - 1) {
      // the slice off the plate's end
      const home = plate.x + 36;
      await walk(X, g, home, "walk", "stand", 80 * P.speed);
      pose(X, g, "reach", -1); await w$(X, 300); pose(X, g, "reachBread", -1); await w$(X, 350);
      await walk(X, g, stop, "walk", "reachBread", 90 * P.speed);
      pose(X, g, "reachBread", 1); pose(X, a, "recv", -1); await w$(X, 300);
      await handOver(X, g, a, "reach", "recvBread");
      await w$(X, 500);
      pose(X, a, "pocketBread"); await w$(X, 450); pose(X, a, "held");
    }
    if (i === boys.length - 1 || Math.abs(g.x - x(st.girl)) > 6) await walk(X, g, x(st.girl), "walk", "stand", 90 * P.speed);
    pose(X, g, "stand", -1); await w$(X, 150);
  }
  // 7. caps on, the bucket picked up again, still full, and they go
  pose(X, g, "stand", 1);
  for (const a of boys) pose(X, a, "capTouch");
  await w$(X, 500);
  for (const a of boys) pose(X, a, "stand");
  await w$(X, 250);
  pose(X, tall, "bend", 1);
  await w$(X, 500);
  pail.el.remove();
  pose(X, tall, carried, 1);
  await w$(X, 400);
  pose(X, g, "wave", 1);
  await $(Promise.all(boys.map(async (a, i) => {
    await walk(X, a, end, i ? "walk" : X.laden, i ? "stand" : carried, speed);
    await $(hide(X, [a], 400));
  }).concat((async () => {
    await walk(X, m, x(st.mother), "carry", "hold", m.speed, 1).catch(() => {});
  })(), C.move(plate.el, [C.at(plate, plate.x, plate.y), C.at(plate, x(st.mother) + PLATE_AT, plate.y)], (Math.abs(x(st.mother) - m.x) / m.speed) * 1000 || 1))));
  await $(hide(X, [g, m, plate], 500));
}
// On a narrow card the two others wait on another card for their turn.
async function waiting(X, card) {
  const other = X.cards.find((c) => c.el !== card.el && c.width >= 90 && c.room >= 60 && !hides(c, c.left, c.width));
  if (!other) return;
  const y = X.y;
  X.y = other.top - (other.cap ? 2 : 0);
  const a = person(X, "mid", other.l + other.width - 54, -1, "boy-mid"), b = person(X, "small", other.l + other.width - 22, -1, "boy-small");
  X.y = y;
  await $(show(X, [a, b]));
}

// ---- the small scenes
async function gateScene(X, d, x0) {
  const { C, S, run } = X, bar = X.y - 44, x = x0 + d.data.gateX + 6;
  const b = thing(X, S.sparrow, "sparrow", x, bar);
  if (X.look.glow) run.glow(b.el, 40, S.sparrow.w / 2, S.sparrow.h / 2);
  await $(show(X, [b]));
  for (let i = 1; i <= 3; i++) {
    C.pose(b, 1, 1);
    const from = b.x, to = x + i * 11;
    await $(C.jump(b, to, bar, 8, 1, 300));
    b.x = to; C.pose(b, i === 2 ? 2 : 0, 1); await w$(X, 500);
  }
  C.pose(b, 0, 1);
  const held = b.x;
  for (let i = 0; i < 6; i++) { // beak on the ribbon, a step back with it, and again
    const pulled = i % 2 === 0;
    C.place(b, pulled ? held - 6 : held, bar, 1); setDecor(d, "tug", pulled); await w$(X, 450);
  }
  setDecor(d, "tug", false); C.place(b, held, bar, 1);
  C.pose(b, 0, -1); await w$(X, 1200);
  await $(hide(X, [b]));
}
async function dye(X, x0) {
  const { C, S, P } = X, x = (v) => x0 + v;
  const low = thing(X, S.table, "table", x(44), X.y), plate = thing(X, S.plate, "plate", x(44), X.y - 10, 0);
  const pot = thing(X, S.pot, "pot", x(114), X.y);
  const g = person(X, "girlA", x(88), 1, "girl"), m = person(X, "mother", x(140), -1, "mother");
  await $(show(X, [low, plate, pot, g, m], 600));
  for (let i = 0; i < 8; i++) {
    pose(X, m, "spoonIn"); await w$(X, 260);
    pose(X, m, "spoonUp"); await w$(X, 260);
    pose(X, g, "takeCloth", 1); await w$(X, 220);
    pose(X, m, "spoonEmpty"); pose(X, g, "dryA", 1); await w$(X, 180);
    pose(X, g, "dryB", 1); await w$(X, 180);
    pose(X, g, "dryA", -1); await w$(X, 120);
    pose(X, g, "lay", -1); await w$(X, 220);
    C.pose(plate, i + 1, 1); pose(X, g, "stand", -1); await w$(X, 120);
  }
  pose(X, g, "glad", 1); pose(X, m, "stand");
  await w$(X, 900);
  await $(hide(X, [low, plate, pot, g, m], 600));
}
async function plate(X, x0, d) {
  const { C, S } = X, x = (v) => x0 + v;
  const table = thing(X, S.table, "table", x(112), X.y);
  const g = person(X, "girlA", x(36), 1, "girl"), pl = thing(X, S.plate, "plate", x(36) + PLATE_AT, X.y - 16, 8);
  g.speed = 30;
  pose(X, g, "hold");
  await $(show(X, [table, g, pl]));
  const stop = x(112) - PLATE_AT;
  await $(Promise.all([walk(X, g, stop, "carry", "hold"), C.move(pl.el, [C.at(pl, pl.x, pl.y), C.at(pl, stop + PLATE_AT, pl.y)], ((stop - g.x) / g.speed) * 1000)]));
  C.place(pl, stop + PLATE_AT, pl.y);
  pose(X, g, "place");
  await $(C.move(pl.el, [C.at(pl, pl.x, pl.y), C.at(pl, pl.x, X.y - 10)], 500, EASE));
  C.place(pl, pl.x, X.y - 10);
  g.el.parentNode.appendChild(g.el); // her finger over the eggs
  await w$(X, 250);
  for (let i = 0; i < 8; i++) { pose(X, g, i % 2 ? "countB" : "countA"); await w$(X, 420); }
  pose(X, g, "countB"); await w$(X, 300);
  C.pose(pl, 9, 1); await w$(X, 900);
  pose(X, g, "glad"); await w$(X, 1200);
  pose(X, g, "stand", -1); await w$(X, 400);
  pose(X, g, "stand", 1);
  await $(hide(X, [g, table, pl], 600));
}
async function setOut(X, x0, card) {
  const { C, S, P, run } = X, x = (v) => x0 + v, end = Math.min(card.r - 14, innerWidth - 14);
  const pump = thing(X, S.pump, "pump", x(33), X.y), pail = thing(X, S.pail, "bucket", x(38), X.y, 4);
  await $(show(X, [pump, pail]));
  const speed = Math.max(60, Math.min(150, (end - x(60)) / 3)) * P.speed;
  const T = person(X, "tall", end, -1, "boy-tall"), M = person(X, "small", end, -1, "boy-small"), N = person(X, "mid", end, -1, "boy-mid");
  await $(Promise.all([[T, 56, 0], [M, 104, 500], [N, 152, 1000]].map(async ([a, v, wait]) => {
    await w$(X, wait);
    await $(Promise.all([fadeTo(X, a, 0, 1, 400), walk(X, a, x(v), "walk", "stand", speed)]));
  })));
  pose(X, T, "stand", -1);
  // the tall one pumps: the water rises
  const spout = thing(X, S.stream, "stream", x(38), X.y - 14);
  C.cycle(spout, 0, 2, 220, 1);
  pose(X, M, "watch", -1);
  const full = [5, 6, 0];
  for (let i = 0; i < 6; i++) {
    pose(X, T, i % 2 ? "pumpDown" : "pumpUp", -1); C.pose(pump, i % 2, 1);
    if (i === 0) spout.el.style.opacity = "1";
    if (i % 2) C.pose(pail, full[i >> 1], 1);
    await w$(X, 520);
  }
  spout.el.style.opacity = "0";
  if (P.ice) C.pose(pail, 2, 1);
  pose(X, M, "stand", -1);
  pose(X, T, "pocketOn", 1); await w$(X, 500);
  pose(X, T, "showOn", 1); pose(X, M, "watch", -1); await w$(X, 1500);
  pose(X, T, "pocketOn", 1); await w$(X, 600);
  pose(X, T, "stand", -1); pose(X, M, "stand", -1);
  for (let i = 0; i < 6; i++) { pose(X, N, i % 2 ? "combB" : "combA", -1); await w$(X, 350); }
  pose(X, N, "stand", -1);
  await w$(X, 600);
  // he takes the bucket up and they set off
  pose(X, T, "bend", -1); await w$(X, 400);
  pail.el.remove();
  const carried = P.ice ? "buckIce" : P.rain ? "buckOver" : "buckStand";
  pose(X, T, carried, -1); await w$(X, 300);
  await $(Promise.all([T, M, N].map(async (a, i) => { await walk(X, a, end, i ? "walk" : X.laden, i ? "stand" : carried, speed); await $(hide(X, [a], 400)); })));
  await $(hide(X, [pump]));
}
async function count(X, x0, card, door) {
  const { C, S, P, run } = X, x = (v) => x0 + v, seat = X.y;
  const back = P.storm ? thing(X, S.porch, "doorway", x(72), X.y) : null;
  const wall = thing(X, S.wall, "wall", x(76), X.y);
  const xs = [x(26), x(72), x(118)], kinds = ["tall", "mid", "small"];
  const boys = kinds.map((k, i) => { const a = person(X, k, xs[i], 1, `boy-${k}`); pose(X, a, "sit"); return a; });
  const pail = thing(X, S.pail, "bucket", x(164), X.y, P.ice ? 2 : P.rain ? 3 : 0);
  const bird = thing(X, S.sparrow, "sparrow", x(172), X.y - 13); // on the rim
  await $(show(X, [...(back ? [back] : []), wall, ...boys, pail], 600));
  const eggs = [];
  for (let r = 0; r < 2; r++) {
    for (let i = 0; i < 3; i++) {
      const a = boys[i], ex = xs[i] + 14 + r * 14;
      pose(X, a, "sitEgg"); await w$(X, 300);
      pose(X, a, "sitLay"); await w$(X, 300);
      const e = thing(X, S.egg, "egg", ex, X.y); e.el.style.opacity = "1"; eggs.push(e);
      pose(X, a, "sit"); await w$(X, 150);
    }
    await w$(X, 300);
  }
  pose(X, boys[2], "sitBread"); await w$(X, 400);
  for (let i = 0; i < 2; i++) { pose(X, boys[2], "sitBite"); await w$(X, 500); pose(X, boys[2], "sitBread"); await w$(X, 450); }
  pose(X, boys[2], "sit");
  await $(show(X, [bird], 300));
  C.pose(bird, 0, -1);
  for (let i = 0; i < 4; i++) { C.pose(bird, 2, -1); await w$(X, 450); C.pose(bird, 0, -1); await w$(X, 350); }
  if (P.hot) {
    await $(hide(X, [bird], 200));
    pose(X, boys[2], "sitDip"); await w$(X, 900);
    pose(X, boys[2], "sitNeck"); await w$(X, 1200);
    pose(X, boys[2], "sit");
  }
  await w$(X, 900);
  await $(hide(X, [...(back ? [back] : []), wall, ...boys, pail, ...eggs, bird], 600));
}
async function scent(X, x0, d) {
  const x = (v) => x0 + v;
  const g = person(X, "girlA", x(104), 1, "girl");
  await $(show(X, [g]));
  await w$(X, 800);
  pose(X, g, "plaitTake"); await w$(X, 900);
  pose(X, g, "plait");
  const air = thing(X, X.S.sniff, "sniff", g.x + 14, g.y - 32);
  await w$(X, 300); await $(show(X, [air], 250)); await w$(X, 1450);
  pose(X, g, "wrinkle"); await w$(X, 1800);
  air.el.remove();
  pose(X, g, "plaitLaugh"); await w$(X, 1800);
  pose(X, g, "stand", -1); await w$(X, 300);
  g.speed = 32;
  await walk(X, g, x(40), "walk", "stand");
  await $(hide(X, [g], 600));
  setDecor(d, "lit", true);
  await w$(X, 2500);
}

// ---- no card wide enough: along the bottom of the screen
async function bottom(X) {
  const { C, S, P, run } = X, w = innerWidth, mid = Math.round(w / 2);
  X.y = C.y;
  if (P.walk === "bird") {
    const b = thing(X, S.sparrow, "sparrow", -14, X.y);
    if (X.look.glow) run.glow(b.el, 40, S.sparrow.w / 2, S.sparrow.h / 2);
    b.el.style.opacity = "1";
    for (let x = 0; x < w + 30; x += 24) { C.pose(b, 4, 1); await $(C.jump(b, x, X.y, 10, 4, Math.max(180, 5200 / (w / 24 + 1)))); C.pose(b, 3, 1); await w$(X, 60); }
    return;
  }
  const speed = Math.max(60, w / 8) * P.speed;
  if (P.walk === "plate") {
    const m = person(X, "mother", -20, 1, "mother"), g = person(X, "girlA", -60, 1, "girl"), pl = thing(X, S.plate, "plate", 0, X.y - 16, 8);
    m.speed = g.speed = speed;
    pose(X, m, "hold");
    C.place(pl, m.x + PLATE_AT, pl.y);
    await $(show(X, [m, g, pl], 100));
    const d = w + 90;
    await $(Promise.all([walk(X, m, m.x + d, "carry", "hold"), walk(X, g, g.x + d), C.move(pl.el, [C.at(pl, pl.x, pl.y), C.at(pl, pl.x + d, pl.y)], (d / speed) * 1000)]));
    return;
  }
  const carried = P.ice ? "buckIce" : P.rain ? "buckOver" : "buckStand";
  const boys = ["tall", "mid", "small"].map((k, i) => { const a = person(X, k, w + 20 + [0, 54, 90][i], -1, `boy-${k}`); a.speed = speed; pose(X, a, i ? "stand" : carried, -1); a.el.style.opacity = "1"; return a; });
  const g = person(X, "girlA", -20, 1, "girl"), tall = boys[0];
  g.speed = speed * 0.7;
  pose(X, g, "reachEgg"); g.el.style.opacity = "1";
  const meet = Math.max(100, Math.round(w * 0.38));
  await $(Promise.all([walk(X, g, meet - 50, "walkEgg", "reachEgg"), ...boys.map((a, i) => walk(X, a, meet + [0, 54, 90][i], i ? "walk" : X.laden, i ? "stand" : carried))]));
  pose(X, g, "laugh"); await w$(X, 600);
  // the bucket goes down behind him
  pose(X, tall, carried, 1); await w$(X, 300);
  pose(X, tall, "bend", 1);
  const pail = thing(X, S.pail, "bucket", tall.x + 24, X.y, P.ice ? 2 : P.rain ? 3 : 0);
  pail.el.style.opacity = "1"; await w$(X, 500);
  for (const a of boys) pose(X, a, "held");
  pose(X, g, "reachEgg"); await w$(X, 300);
  pose(X, tall, "draw", -1); await w$(X, 400);
  pose(X, tall, "tip", -1); pose(X, g, "joy"); await w$(X, 250);
  for (let i = 0; i < 3; i++) { fall(X, tall.x - 29, X.y - 47, g.x, X.y - 39).catch(() => {}); await w$(X, 370); }
  await w$(X, 1200);
  pose(X, tall, "held", -1);
  await walk(X, g, meet - 32, "walkEgg", "reachEgg");
  pose(X, tall, "recv", -1); await w$(X, 300);
  await handOver(X, g, tall, "reach", "recvEgg");
  pose(X, g, "glad"); pose(X, tall, "pocket"); await w$(X, 500);
  for (const a of boys) pose(X, a, "capTouch");
  await w$(X, 400);
  for (const a of boys) pose(X, a, "stand", -1);
  const d = -(meet + 150);
  g.speed = speed;
  await $(Promise.all([walk(X, g, g.x + d), ...boys.map((a) => walk(X, a, a.x + d))]));
  // and he comes back for the bucket
  await walk(X, tall, pail.x - 24);
  pose(X, tall, "bend", 1); await w$(X, 500);
  pail.el.remove(); pose(X, tall, carried, 1); await w$(X, 300);
  await walk(X, tall, -40, X.laden, carried);
}

// ---- one sequence
const WIDE = 170, ROOM = 76;
async function husvet(run, ctx) {
  const P = planOf(ctx);
  if (!(await run.settle(800))) return;
  const S = sprites(), hv = run.hv || (run.hv = { home: {}, els: {} });
  const D = diaryOf(run, "hvDate", { turn: 0 });
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= ROOM && c.width >= WIDE && clear(c)); // none: the walk
  // the gate wants a card of 240 px; a narrower one only when there is none
  const big = cards.filter((c) => c.width >= 240);
  const pool = blankFirst(byTop(big.length ? big : cards), { w: 240, up: 72 });
  const scene = P.scenes[P.scenes.length > 1 ? D.turn++ % P.scenes.length : 0];
  // the two households keep a card each
  const key = P.second && scene === "sprinkle" ? "b" : "a";
  if (!hv.els.a || !pool.some((c) => c.el === hv.els.a)) hv.els.a = pool[0] && pool[0].el;
  if (!hv.els.b || !pool.some((c) => c.el === hv.els.b)) hv.els.b = (pool.find((c) => c.el !== hv.els.a) || pool[0] || {}).el;
  const card = pool.find((c) => c.el === hv.els[key]);
  const look = LOOKS.of(ctx), laden = P.ice ? "ice" : "buck";
  if (!card) {
    return castPass(run, { legs: null, side: 1 }, async (C) => {
      C.y = edgeLeg(1, 24).y;
      await bottom({ run, ctx, P, S, C, look, laden, cards: [], y: C.y, fixed: true });
    });
  }
  const st = stageOn(card.width, P.rain && scene === "sprinkle");
  const y = card.top - (card.cap ? 2 : 0), leg = cardLeg(card, -1, 12);
  const homely = scene === "gate" || scene === "sprinkle" || scene === "scent" || scene === "dye" || scene === "plate";
  const dry = stageOn(card.width, false);
  let d = null;
  if (homely) {
    d = homeOn(run, card, { ...P, second: key === "b" }, dry);
    Object.assign(d.data, { off: false, wet: P.rain, bench: P.monday && !P.rain, lit: false, tug: false, gateX: P.rain && scene === "sprinkle" ? 86 : dry.gate - 2 });
    DECOR.redraw(d);
  }
  for (const o of Object.values(hv.home)) if (o !== d && o.data.el === card.el) { o.data.off = true; DECOR.redraw(o); }
  const x0 = card.l + insetOn(card, dry.w);
  return castPass(run, { legs: [leg], cards: DECOR.forPass(run.owner), stand: 0 }, async (C, legs, all) => {
    const X = { run, ctx, P, S, C, look, laden, cards: all, y, fixed: false };
    await w$(X, 500);
    const box = d && firstBox(d), left = box ? box.x : x0;
    if (scene === "sprinkle") await sprinkle(X, st, left, d, card);
    else if (scene === "gate") await gateScene(X, d, left);
    else if (scene === "dye") await dye(X, left);
    else if (scene === "plate") await plate(X, left, d);
    else if (scene === "set-out") await setOut(X, x0, card);
    else if (scene === "count") await count(X, x0, card);
    else await scent(X, left, d);
    await w$(X, 600);
  });
}

defineSeason({
  id: "husvet-ro",
  name: "Húsvét",
  aka: ["Paștele catolic"],
  since: "0.3.7",
  cultures: ["romania"],
  region: ["Transilvania", "Crișana"],
  date: DATE.westernEaster(0, 2),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: husvet,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the gate dressed with fir and ribbons", id: "hv-home", min: 1 },
  },
  internals: { hides, ART, HV_PAL, BI, GI, SIZES, BOY_F, GIRL_F, PLATES, PAILS, CELLS, sceneOf, planOf, stageOn, sprites },
});
