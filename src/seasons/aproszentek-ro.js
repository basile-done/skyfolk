// aproszentek-ro: Aprószentek, 28 December in Székely villages (two boys go from door to door with a ribboned willow switch; a girl of the house ties on a ribbon; one light, slow touch on the shoulder after her nod, as a wish for health)
//
// The one rule of the switch, held by the unit tests: no pixel of it and no
// hand that holds it is ever above the boy's own shoulder; it is lowered
// slowly from the front onto a shoulder or upper arm, only after the other
// has smiled and nodded, and rests there. It is never moved any other way
// towards a person. The small boy's twig keeps the same height.
// Scenes by time of day (sceneOf):
//   small hours, dawn  plait    the old man plaits, the bigger boy watches
//   morning            round    a door: rhyme, nod, touch, ribbon, bread
//   afternoon          round, count in turn
//   dusk, night        home     the switch by the door; at night a cat
// With no card wide enough a walk along the bottom of the screen takes the
// scene's turn. The date's record keeps the ribbons and the next door.

// ---- art: the people
const APR_PAL = {
  ...PAL,
  m: "#9a5a50", F: "#7a5038", // a mouth, a shut eye
  5: "#d9bf4a", 6: "#6f8a30", // the willow: golden and green, plaited
  7: "#6a5648", 8: "#d9d2c6", // birch: bark, its pale flecks
  1: "#d8342c", 3: "#f6d02c", 4: "#f6f2ea", 9: "#3f9a4c", 0: "#ee8ab4", J: "#8cc4ee", // ribbons
  B: "#c9862c", q: "#edb654", t: "#8a5416", // sweet bread
  z: "#cfcac0", Z: "#6e4a34", // grey hair, fur
  T: "#8a5a34", W: "#f4f1e8",
};
// A figure's colours: N hair, K cap, k its edge, C coat, c its shade, P what
// is under it, U legs or skirt, A boots, M scarf, Q shawl, q its shade.
const APR_COL = (o) => ({ ...APR_PAL, N: "#4a2e1c", K: "#3c6a4a", C: "#3f5f8a", c: "#2e466a", P: "#c8b89a", U: "#44424c", A: "#2a1e18", M: "#c87a2a", Q: "#8a6a9a", ...o });
const GW = 40, CX = 20, SH = 9; // every grid's width, its middle column, the row of every figure's shoulders
const WHO = {
  boy: { kind: "boy", H: 24, hip: 17, hw: 4, pal: APR_COL({}) },
  small: { kind: "boy", H: 19, hip: 14, hw: 3, pal: APR_COL({ N: "#8a5a2a", K: "#8a4a7a", C: "#4f7a4a", c: "#3a5c36", M: "#3f8ab0", U: "#4a3c34" }) },
  g10: { kind: "girl", H: 21, hip: 15, hw: 4, braid: 1, pal: APR_COL({ N: "#6a3c1c", P: "#b8503c", C: "#e0b45a", c: "#b88c3a", U: "#b8503c" }) },
  g16: { kind: "girl", H: 23, hip: 16, hw: 4, pal: APR_COL({ N: "#2e1e14", P: "#3f6a7a", C: "#a84a62", c: "#823448", U: "#3f6a7a" }) },
  gran: { kind: "girl", H: 22, hip: 15, hw: 4, shawl: 1, pal: APR_COL({ N: "#b8b4ae", P: "#5a4a62", C: "#5a4a62", c: "#43364a", U: "#5a4a62", Q: "#6f8a6a", q: "#52684e" }) },
  man: { kind: "man", H: 24, hip: 17, hw: 4, pal: APR_COL({ N: "#b8b4ae", C: "#6a5a48", c: "#50432f", U: "#3a3634", M: "#8a8a80" }) },
};
const GIRLS = ["g10", "g16", "gran"];

// A head seen a little from the front, facing right: two eyes, a mouth.
function aprHead(g, w, o, x, y, wear) {
  const [P, H, V] = pen(g);
  H(x + 1, x + 5, y, "N"); H(x, x + 6, y + 1, "N"); V(x, y + 2, y + 5, "N");
  for (let r = 2; r <= 7; r++) H(x + 1 + (r === 7 ? 1 : 0), x + 6 - (r === 7 ? 1 : 0), y + r, "s");
  P(x + 1, y + 2, "N");
  if (w.kind === "girl") {
    if (w.shawl) { P(x - 1, y + 3, "N"); P(x - 1, y + 4, "N"); P(x - 2, y + 3, "N"); P(x - 2, y + 4, "N"); } // a low round bun
    else { V(x, y + 2, y + 8, "N"); V(x + 1, y + 2, y + 6, "N"); }
    if (w.braid) { V(x - 1, y + 6, y + 9, "N"); P(x - 1, y + 10, "M"); }
  }
  if (o.shut) { P(x + 3, y + 3, "F"); P(x + 5, y + 3, "F"); }
  else { P(x + 3, y + 3, "k"); P(x + 5, y + 3, "k"); }
  if (o.mouth === "open") { P(x + 4, y + 5, "m"); P(x + 4, y + 6, "m"); }
  else if (o.mouth === "smile") { P(x + 3, y + 5, "m"); P(x + 4, y + 6, "m"); P(x + 5, y + 5, "m"); }
  else P(x + 4, y + 5, "m");
  if (w.kind === "man") { H(x + 3, x + 6, y + 4, "z"); P(x + 2, y + 5, "z"); }
  const bare = o.cap && o.cap !== "on";
  if (wear === "h") { // a coat's hood: the coat's own colour round an open face, a fringe, a row of skin over the eyes
    H(x + 1, x + 5, y - 1, "C"); H(x, x + 6, y, "C"); H(x - 1, x + 1, y + 1, "C"); H(x + 2, x + 5, y + 1, "N"); H(x + 6, x + 7, y + 1, "C");
    V(x - 1, y + 1, y + 6, "C"); V(x, y + 2, y + 7, "c"); P(x + 7, y + 2, "C");
  } else if (w.kind === "man") {
    H(x + 2, x + 4, y - 1, "Z"); H(x, x + 6, y, "Z"); H(x, x + 6, y + 1, "Z");
  } else if (w.kind === "boy" && !bare) { // a wool cap with a turned-up edge
    H(x + 2, x + 4, y - 1, "K"); H(x + 1, x + 5, y, "K"); H(x, x + 6, y + 1, "k");
  }
}
// A boy's cap off his head: [x from CX, row] of its top left.
function capAt(g, dx, y) { const [, H] = pen(g), x = CX + dx; H(x + 1, x + 3, y, "K"); H(x, x + 4, y + 1, "K"); H(x, x + 4, y + 2, "k"); }

// One frame. o: legs [a, b], arm and far (the hand: x from CX, row), front
// (the far arm before the body), cap ("off" under the arm, "lift" in the
// hand at the head), mouth, shut, hdx, hdy (the head), turn (the near
// shoulder out), sit, out (an arm held out), twig [tip x, tip row],
// finger, hold (over the hands).
function aprFigure(key, o, wear) {
  const w = WHO[key], g = grid(GW, w.H), [P, H, V] = pen(g);
  const dy = o.sit ? w.H - 5 - w.hip : 0, ty = SH + dy, hip = w.hip + dy, lean = o.lean || 0;
  const boy = w.kind === "boy", girl = w.kind === "girl", x0 = CX - w.hw, x1 = CX + w.hw;
  const arm = o.arm || [w.hw - 1, ty + 5], far = o.far || [-w.hw - 2, ty + 5];
  const limb = (sx, to, ch, bend) => {
    const x = CX + to[0], y = to[1];
    let fx = sx + lean, fy = ty + 1;
    if (bend) { const ex = CX + bend[0], ey = bend[1]; line(g, fx, fy, ex, ey, "C"); line(g, fx, fy + 1, ex, ey + 1, "C"); line(g, fx + 1, fy, ex + 1, ey, "C"); fx = ex; fy = ey; }
    line(g, fx, fy, x, y, ch); line(g, fx, fy + 1, x, y + 1, ch);
    H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s");
  };
  if (!o.front) limb(CX - w.hw + 1, far, "c", o.farElbow);
  if (o.cap === "off") capAt(g, -w.hw - 3, ty + 3);
  // legs
  if (o.sit) {
    for (let y = hip - 1; y <= hip; y++) H(x0 + 1, x1 + 3, y, "U");
    for (let y = hip + 1; y < w.H - 1; y++) H(x1 + 1, x1 + 3, y, "U");
    H(x1 + 1, x1 + 4, w.H - 1, "A");
    if (w.kind === "man") { H(x0 - 1, x0 + 5, hip + 1, "T"); for (let y = hip + 2; y < w.H; y++) { P(x0 - 1, y, "Z"); P(x0 + 5, y, "Z"); } }
  } else if (girl) {
    const [a, b] = o.legs || [0, 0];
    for (let y = hip; y < w.H - 2; y++) { const f = y >= hip + 2 ? 1 : 0; H(x0 - f + 1, x1 + f - 1, y, "U"); }
    H(x0 + 2 + a, x0 + 3 + a, w.H - 2, "A"); H(x0 + 2 + a, x0 + 4 + a, w.H - 1, "A");
    H(x1 - 3 + b, x1 - 2 + b, w.H - 2, "A"); H(x1 - 3 + b, x1 - 1 + b, w.H - 1, "A");
  } else {
    const [a, b] = o.legs || [0, 0], n = w.H - hip;
    for (let i = 0; i < n; i++) {
      const k = i / (n - 1), A = Math.round(a * k), B = Math.round(b * k), boot = i >= n - 2;
      H(x0 + 1 + A, x0 + 2 + A + (boot ? 1 : 0), hip + i, boot ? "A" : "U");
      H(x1 - 2 + B, x1 - 1 + B + (i === n - 1 ? 1 : 0), hip + i, boot ? "A" : "U");
    }
  }
  // the body: a winter coat, shut or open, or a dress under a cardigan
  for (let y = ty; y < hip; y++) {
    const s = Math.round((lean * (hip - y)) / Math.max(1, hip - ty));
    H(x0 + s, x1 + s, y, "C"); P(x0 + s, y, "c");
    if (girl) H(CX + s, CX + 1 + s, y, "P");
    else if (wear === "o") H(CX + s, CX + 2 + s, y, "P");
    else { P(CX + 1 + s, y, "c"); if ((y - ty) % 3 === 2) P(CX + 2 + s, y, "k"); }
  }
  if (o.turn) V(x1 + 1, ty, ty + 4, "C");
  if (w.shawl) { for (let r = 0; r < 4; r++) H(x0 - (r < 2 ? 1 : 0) + r, x1 + (r < 1 ? 1 : 0) - r, ty + r, r === 3 ? "q" : "Q"); }
  if (!girl) { H(CX - 2 + lean, CX + 3 + lean, ty, "M"); V(CX + 3 + lean, ty + 1, ty + 3, "M"); }
  if (wear === "s") { H(x0 + lean - 1, x0 + 2 + lean, ty, "n"); H(x1 - 1 + lean, x1 + lean + 1, ty, "n"); }
  aprHead(g, w, o, CX - 3 + lean + (o.hdx || 0), 1 + dy + (o.hdy || 0), wear);
  if (o.cap === "lift") capAt(g, -w.hw - 4, 2);
  if (o.front) limb(CX - w.hw + 2, far, "C", o.farElbow);
  if (o.out) { for (let y = ty + 1; y <= ty + 3; y++) H(x1, CX + arm[0], y, "C"); H(x1 + 1, CX + arm[0], ty + 3, "c"); H(CX + arm[0], CX + arm[0] + 1, ty + 1, "s"); H(CX + arm[0], CX + arm[0] + 1, ty + 2, "s"); }
  else limb(CX + 1, arm, o.front ? "c" : "C", o.elbow);
  if (o.finger === 1) P(CX + arm[0] + 2, arm[1], "s");
  if (o.finger === 2) P(CX + arm[0] + 1, arm[1] + 2, "s");
  // a short birch twig with one red ribbon, from the near hand (or, while the other one counts, the far one)
  const tip = o.twig || o.twigFar;
  if (tip) {
    const from = o.twig ? arm : far, hx = CX + from[0], hy = from[1], tx = CX + tip[0], tyy = tip[1];
    line(g, hx, hy, tx, tyy, "7");
    for (const k of [0.4, 0.75]) P(Math.round(hx + (tx - hx) * k), Math.round(hy + (tyy - hy) * k), "8");
    P(tx, tyy, "8");
    H(hx, hx + 1, hy, "s"); H(hx, hx + 1, hy + 1, "s");
  }
  if (o.hold) o.hold(g, [CX + arm[0], arm[1]]);
  return out(g);
}

// The small one's twig ribbon in one pose: it hangs, or streams in the wind.
function twigRibbon(o, kind) {
  const g = grid(GW, WHO.small.H), tip = o.twig || o.twigFar;
  if (tip) {
    const from = o.twig ? o.arm || [WHO.small.hw - 1, SH + 5] : o.far, x = Math.round((from[0] + tip[0]) / 2), y = Math.round((from[1] + tip[1]) / 2), way = kind === "back" ? -1 : kind === "fore" ? 1 : 0;
    for (let j = 1; j <= 4; j++) { px(g, CX + x + way * j, y + (way ? j - 1 : j), "1"); px(g, CX + x + way * j + 1, y + (way ? j - 1 : j), "1"); }
  }
  return out(g);
}

// ---- the poses. Walks are four frames.
const STEPS = [[-2, 2], [0, 0], [2, -2], [0, 0]];
const steps = (o) => STEPS.map((legs) => ({ ...o, legs }));
// Both ways a boy's head is: the cap on, or off under his arm (name + "_n").
const capped = (t) => { const o = {}; for (const [k, v] of Object.entries(t)) { o[k] = v; o[k + "_n"] = Array.isArray(v) ? v.map((p) => ({ ...p, cap: "off" })) : { ...v, cap: "off" }; } return o; };
const flat = (t) => { const list = [], at = {}; for (const [k, v] of Object.entries(t)) { at[k] = list.length; list.push(...(Array.isArray(v) ? v : [v])); } return { list, at }; };

// The switch, by pose of the bigger boy: always a curve whose tip droops, from
// its grip (butt) over ctrl to the tip, [x from CX, row]; hands: the columns
// he holds it at. Ribbon slot k (0…6, the newest in 6) hangs at column
// x0 + 3k · dir. Every row is at or under his shoulder row (SH).
const arch = (butt, ctrl, tip, hands, x0 = -4, dir = 1) => ({ butt, ctrl, tip, hands, x0, dir });
const TIE_HOLD = arch([-5, 18], [8, 8], [19, 18], [-1, 4]);
const HOLD = {
  // (carry, low: held back, so that there is air between its tip and her until the touch)
  carry: arch([-9, 18], [1, 4], [13, 15], [2], -8),
  pass: arch([-5, 20], [4, 8], [17, 19], [-4, 2]),
  low: arch([-9, 20], [1, 8], [13, 19], [1, 6], -8),
  low1: arch([-3, 16], [8, 5], [17, 11], [4]),
  near10: arch([-3, 15], [11, 5], [19, 12], [4]),
  near16: arch([-3, 15], [13, 6], [19, 10], [4]),
  neargran: arch([-3, 15], [12, 5], [19, 11], [4]),
  touch10: arch([-3, 15], [11, 5], [19, 13], [4]),
  touch16: arch([-3, 15], [12, 6], [19, 11], [4]),
  touchgran: arch([-3, 15], [11, 5], [19, 12], [4]),
  tie: TIE_HOLD, tied: TIE_HOLD,
  hang: arch([-2, 14], [-11, 6], [-17, 19], [-4], 1, -1),
  show: arch([-5, 16], [6, 5], [17, 15], [3]),
  show2: arch([-5, 16], [6, 7], [17, 17], [3]),
  set: arch([-5, 23], [3, 3], [18, 14], [1]),
};
// The curve's points [x, y, t], and its row at column x.
const curve = (h) => Array.from({ length: 97 }, (_, i) => { const t = i / 96, u = 1 - t; return [0, 1].map((k) => u * u * h.butt[k] + 2 * u * t * h.ctrl[k] + t * t * h.tip[k]).map(Math.round).concat(t); });
const curveY = (h, x) => curve(h).reduce((a, p) => (Math.abs(p[0] - x) < Math.abs(a[0] - x) ? p : a))[1];
const gripOf = (h) => h.hands.map((x) => [x, curveY(h, x)]);
const boyHold = (name, more = {}) => {
  if (name === "hang") return { arm: [3, 13], far: gripOf(HOLD.hang)[0], ...more };
  const h = gripOf(HOLD[name]);
  return { arm: h[h.length - 1], far: h.length > 1 ? h[0] : [-3, SH + 5], front: h.length > 1 ? 1 : 0, ...more };
};
const TOUCHED = ["near10", "near16", "neargran", "touch10", "touch16", "touchgran"];
const BOY = {
  ...capped({
    carry: boyHold("carry"), walk: steps(boyHold("carry")), say: boyHold("carry", { mouth: "open" }),
    low1: boyHold("low1", { mouth: "smile" }), ...Object.fromEntries(TOUCHED.map((k) => [k, boyHold(k, { mouth: "smile" })])),
    tie: boyHold("tie", { mouth: "smile" }), tied: boyHold("tied", { mouth: "smile" }),
    low: boyHold("low"), lowSay: boyHold("low", { mouth: "open" }), lowWalk: steps(boyHold("low")), pass: boyHold("pass"),
    show: boyHold("show"), show2: boyHold("show2", { mouth: "smile" }),
    take: boyHold("hang", { arm: [9, 13] }), bread: boyHold("hang"), breadWalk: steps(boyHold("hang")),
    stamp: [boyHold("carry", { legs: [-1, 0] }), boyHold("carry", { legs: [1, 2] })],
  }),
  capLift: boyHold("carry", { far: [-6, 4], cap: "lift" }), set: boyHold("set"), empty: { arm: [3, 14] }, emptyWalk: steps({ arm: [3, 14] }),
  // on a block, elbows on his knees, his chin on his fists
  sit: { sit: 1, front: 1, arm: [4, 11], far: [2, 11], hdx: 1, hdy: 1, mouth: "smile", hold: (g) => {
    line(g, CX + 6, 18, CX + 6, 14, "C"); line(g, CX + 7, 18, CX + 7, 14, "c");
    for (let x = 1; x <= 6; x++) for (let y = 11; y <= 13; y++) px(g, CX + x, y, x === 1 || x === 6 || y === 13 ? "k" : x === 4 && y > 11 ? "m" : "s");
  } },
};
// The small boy's twig: its tip [x from CX, row], never above his shoulder row.
const twigLow = { arm: [3, 13], twig: [7, 17] }, twigUp = { arm: [3, 13], far: [-6, 11], twigFar: [-9, 10] };
const counting = (x, y, more) => ({ arm: [x, y], finger: 1, far: [-5, 12], twigFar: [-9, 15], ...more });
const SMALL = {
  ...capped({
    stand: twigLow, walk: steps(twigLow), say: { ...twigLow, mouth: "open" },
    knock: { arm: [4, 12], twig: [11, 12] }, knock2: { arm: [3, 12], twig: [10, 12] }, wave: { ...twigUp, arm: [3, 14] }, waveWalk: steps({ ...twigUp, arm: [3, 14] }),
    pass: { arm: [-3, 12], far: [-4, 12], front: 1, twigFar: [-9, 15] },
    take: { ...twigLow, far: [7, 11], front: 1 }, bread: { ...twigLow, far: [0, 11], front: 1 }, breadWalk: steps({ ...twigLow, far: [0, 11], front: 1 }),
    count1: counting(6, 11, { mouth: "open" }), count2: counting(9, 9, {}), count3: counting(11, 8, { mouth: "open" }),
    stamp: [{ ...twigLow, legs: [-1, 0] }, { ...twigLow, legs: [1, 2] }],
  }),
  capLift: { ...twigLow, far: [-5, 4], cap: "lift" },
  fan1: { ...twigLow, cap: "fan", far: [4, 12], front: 1, hold: (g) => capAt(g, 4, 9) },
  fan2: { ...twigLow, cap: "fan", far: [6, 13], front: 1, hold: (g) => capAt(g, 6, 11) },
};
// (off: how much shorter she is than the bigger boy, whose hold her hands meet)
const girlPoses = (off) => {
  const yl = curveY(TIE_HOLD, 11) - off, yr = curveY(TIE_HOLD, 17) - off;
  return {
    stand: {}, walk: steps({}), smile: { mouth: "smile" }, nod: { mouth: "smile", shut: 1, hdy: 2 },
    turn: { mouth: "smile", turn: 1, hdx: -2 }, armOut: { mouth: "smile", out: 1, arm: [11, 10], hdx: -2 },
    back: { far: [-9, 11], mouth: "smile" }, blow: { arm: [4, 10], far: [2, 10], front: 1 },
    pocket: { arm: [2, 14], mouth: "smile" }, choose: { arm: [8, 11], mouth: "smile" },
    // her elbows low, her hands coming up onto the switch from under it
    tie: { arm: [10, yl], elbow: [4, yl + 1], far: [4, yr], farElbow: [0, yr], front: 1, mouth: "smile" },
    tie2: { arm: [10, yl + 1], elbow: [4, yl + 2], far: [4, yr - 1], farElbow: [0, yr - 1], front: 1, mouth: "smile" },
    offer: { arm: [9, 12], mouth: "smile" }, finger: { arm: [10, 2], finger: 2, mouth: "smile" }, // from above, on the top of a small head
  };
};
// The old man: on his stool plaiting (a, b: the hands cross; 1…3: how long
// the rod is), walking with a bundle of shoots, bending to a ribbon.
const rod = (n) => (g, h) => {
  const x = h[0] + 1, y = h[1] + 1, len = 3 + n * 2;
  for (let i = -2; i < len; i++) {
    const t = (i + 2) / (len + 1), j = Math.round(-6 * t * (1 - t) + 4 * t * t * t), p = (i + 4) % 4 < 2;
    px(g, x + i, y + j, p ? "5" : "6"); if (i < len - 3) px(g, x + i, y + 1 + j, p ? "6" : "5");
  }
  for (const [dx, dy] of [[-3, 2], [-4, 3], [-2, 3]]) px(g, x + dx, y + dy, "5");
  px(g, h[0], h[1] + 1, "s"); px(g, h[0] + 1, h[1] + 1, "s");
};
// long thin shoots under his arm, their ends apart
const bundle = (g, h) => {
  const [x, y] = h;
  line(g, x - 8, y + 2, x + 9, y - 3, "5"); line(g, x - 7, y + 3, x + 9, y, "6"); line(g, x - 8, y + 1, x + 7, y - 5, "6"); line(g, x - 6, y + 4, x + 8, y + 2, "5");
  for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(g, x + dx, y + dy, "s");
};
const pinch = (g, h) => { px(g, h[0] + 2, h[1], "s"); };
const plaitO = (n, b) => ({ sit: 1, front: 1, arm: b ? [6, 14] : [4, 16], far: b ? [3, 16] : [5, 13], hold: rod(n) });
const MAN = {
  a0: plaitO(0, 0), b0: plaitO(0, 1), a1: plaitO(1, 0), b1: plaitO(1, 1), a2: plaitO(2, 0), b2: plaitO(2, 1), a3: plaitO(3, 0), b3: plaitO(3, 1),
  stand: {}, step: steps({}), walk: steps({ arm: [3, 13], hold: bundle }),
  bend: { lean: 2, hdy: 2 }, lift: { lean: 2, hdy: 2, arm: [8, 13], hold: pinch }, nod: { lean: 1, hdy: 3, shut: 1, arm: [8, 13], hold: pinch },
};
const POSES = { boy: flat(BOY), small: flat(SMALL), g10: flat(girlPoses(3)), g16: flat(girlPoses(1)), gran: flat(girlPoses(2)), man: flat(MAN) };
const WEARS = { boy: ["c", "o", "h", "s"], small: ["c", "o", "h", "s"], g10: ["c", "h"], g16: ["c", "h"], gran: ["c", "h"], man: ["c", "h", "s"] };
const figureFrames = (key, wear) => POSES[key].list.map((o) => aprFigure(key, o, wear));

// ---- the switch and its ribbons
// In the order they are tied, each of one colour, two pixels wide: red, yellow,
// pink, red, light blue, pink, yellow. No white, and no run of them is a flag.
const RIBBONS = ["11", "33", "00", "11", "JJ", "00", "33"];
const RIB_KIND = ["hang", "back", "fore", "wet"];
const WET = { 1: "#8e2420", 3: "#a8861c", 4: "#b4b8bc", 9: "#2a6a34", 0: "#a85c80", J: "#5c8cb0" };
// The plaited rod: thick at the grip, thin at the tip, golden and green.
function rodOn(g, h) {
  for (const [x, y, t] of curve(h)) {
    const a = (((x + 40) >> 1) % 2) === 0;
    px(g, CX + x, y, a ? "5" : "6");
    if (t < 0.55) px(g, CX + x, y + 1, a ? "6" : "5");
  }
}
// One ribbon in slot k: hanging, or streaming to one side in the wind.
function ribbonOn(g, h, i, k, kind) {
  const x = h.x0 + 3 * k * h.dir, y = curveY(h, x), way = kind === "back" ? -1 : kind === "fore" ? 1 : 0;
  const len = Math.min(way ? 4 : k % 2 ? 6 : 4, 23 - y);
  for (let j = 1; j <= len; j++) for (let s = 0; s < 2; s++) px(g, CX + x + s + way * j, y + j, RIBBONS[i][s]);
}
// The switch of one pose with its first n ribbons and the hands that hold it.
// While she ties ("tie") the newest slot is left free for the next one.
function switchFrame(name, n, kind) {
  const g = grid(GW, WHO.boy.H), h = name && HOLD[name];
  if (h) {
    rodOn(g, h);
    const total = name === "tie" ? Math.min(RIBBONS.length, n + 1) : n;
    for (let i = 0; i < n; i++) ribbonOn(g, h, i, RIBBONS.length - total + i, kind);
    for (const [hx, hy] of gripOf(h)) for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(g, CX + hx + dx, hy + dy, "s");
  }
  return out(g);
}
// The pose name of a frame of the bigger boy → its hold (null: none in his hand).
const holdOf = (name) => {
  const k = name.replace(/_n$/, "");
  if (k === "walk" || k === "say" || k === "capLift" || k === "stamp") return "carry";
  if (k === "lowSay" || k === "lowWalk") return "low";
  if (k === "take" || k === "bread" || k === "breadWalk") return "hang";
  return HOLD[k] ? k : null;
};
const NAME_AT = (() => { const a = []; let n; const { list, at } = POSES.boy, names = Object.fromEntries(Object.entries(at).map(([k, v]) => [v, k])); for (let i = 0; i < list.length; i++) { n = names[i] || n; a.push(n); } return a; })();
const switchFrames = (n, kind) => NAME_AT.map((name) => switchFrame(holdOf(name), n, kind));
// The switch stood by the door, where the pose "set" left it: 0 still, 1 one
// ribbon between the old man's fingers, 2 ribbons moved by a paw.
function standFrame(f) {
  const g = grid(GW, WHO.boy.H), h = HOLD.set;
  rodOn(g, h);
  for (let i = 0; i < RIBBONS.length; i++) {
    if (f === 1 && i === 4) {
      const x = h.x0 + 3 * i, y = curveY(h, x) + 1;
      for (const s of [0, 1]) line(g, CX + x, y + s, CX + 14, 13 + s, RIBBONS[i][s]);
    } else ribbonOn(g, h, i, i, f === 2 && i % 2 === 0 ? "back" : "hang");
  }
  return out(g);
}

// ---- art: the doors and small things
// A door in its frame under a small roof, 28 × 32: f 0 shut, 1 open; 2, 3 the
// same with snow on the roof and the ledges. shed: plank walls, a lit inside.
function aprDoor(f, shed) {
  const open = f % 2, snow = f > 1, g = grid(28, 32), [P, H, V] = pen(g);
  H(3, 24, 0, "X"); H(1, 26, 1, "X"); for (let x = 0; x < 28; x++) { P(x, 2, x % 2 ? "x" : "X"); P(x, 3, "x"); }
  for (let y = 4; y < 30; y++) { H(2, 25, y, "h"); if (shed && y % 4 === 0) H(2, 25, y, "H"); P(25, y, "H"); }
  H(5, 22, 5, "G"); V(5, 5, 29, "G"); V(22, 5, 29, "G"); V(6, 5, 29, "G"); V(21, 5, 29, "G");
  for (let y = 6; y < 30; y++) H(7, 20, y, open ? (shed ? "Y" : "i") : "D");
  if (open) { for (let y = 6; y < 30; y++) { H(7, 8, y, "D"); P(9, y, "d"); } if (shed) for (let y = 9; y < 24; y++) H(12, 18, y, "y"); }
  else { for (let y = 6; y < 30; y++) { P(11, y, "d"); P(16, y, "d"); } P(19, 18, "y"); P(19, 19, "y"); }
  H(4, 23, 30, "t"); H(3, 24, 31, "t");
  if (snow) { H(3, 24, 0, "n"); H(1, 5, 1, "n"); H(20, 26, 1, "n"); H(5, 22, 4, "n"); H(3, 5, 30, "n"); H(22, 24, 30, "n"); }
  return out(g);
}
const DOOR_COL = (o) => ({ ...APR_PAL, X: "#a8503a", x: "#7e3a2a", h: "#ece4d2", H: "#c9bfa8", t: "#9a968e", i: "#5a4030", Y: "#e8a84a", y: "#ffd878", d: "#4a2e1c", ...o });
const DOOR_PALS = [
  DOOR_COL({ D: "#3f6b4a", G: "#5c8a66" }),
  DOOR_COL({ D: "#2f5f98", G: "#4f7fb4", X: "#8a5a3a", x: "#68422a" }),
  DOOR_COL({ D: "#8a4438", G: "#a8624e", X: "#6e7078", x: "#52545c" }),
  DOOR_COL({ D: "#7a5232", G: "#5e3e26", h: "#a87c54", H: "#86603e" }), // the old man's shed
];
// The porch over a door in a storm: a roof on two posts, open between them.
function porchFrame(w) {
  const g = grid(w, 35), [P, H, V] = pen(g);
  H(4, w - 5, 0, "X"); H(2, w - 3, 1, "X"); for (let x = 0; x < w; x++) { P(x, 2, x % 2 ? "x" : "X"); P(x, 3, "x"); }
  V(1, 4, 34, "T"); V(2, 4, 34, "Z"); V(w - 3, 4, 34, "T"); V(w - 2, 4, 34, "Z");
  H(0, w - 1, 4, "Z");
  return out(g);
}
const blockFrame = () => ["TTTTTTTTT", "ZTTTTTTTZ", "ZTTZTTZTZ", "ZTTTTTTTZ", "ZZZZZZZZZ"];
const ribbonFrame = (c) => [c, c, c, c, c];
// a slice of plaited sweet bread, flat where it was cut; 1: bitten
const breadFrame = (bitten) => [bitten ? ".tt..." : ".tttt.", bitten ? "tBtB.." : "tBtBtt", bitten ? "ttBtB." : "ttBtBt", "tttttt"];
const starFrame = () => [".y.", "yny", ".y."];
const handFrame = () => ["ss", "ss"];
const marksFrame = () => ["n....", ".n...", ".....", "..nnn", ".....", ".n...", "n...."];
const cloudFrame = () => [".ggg.", "gnnng", ".ggg."];
// two small boot prints, one a little ahead of the other
const printsFrame = () => ["vvv.v....", "vvv.v....", ".........", "....vvv.v", "....vvv.v"];
// the willow shoots lying by the old man's stool
const shootsFrame = () => { const g = grid(20, 6); for (const [y, a, b] of [[1, "5", 0], [2, "6", 2], [3, "5", 1], [4, "6", 3]]) line(g, b, y + 1, 16 + b, y - 1, a); line(g, 7, 0, 8, 5, "t"); return out(g); };
// A grey cat, 14 × 10: 0, 1 walking, 2 sitting, 3, 4 a paw lifted.
function catFrame(f) {
  const g = grid(16, 11), [P, H, V] = pen(g);
  const head = (x, y) => { P(x, y, "z"); P(x + 4, y, "z"); H(x, x + 4, y + 1, "z"); H(x, x + 4, y + 2, "z"); H(x + 1, x + 3, y + 3, "z"); P(x + 1, y + 2, "k"); P(x + 3, y + 2, "k"); P(x + 2, y + 3, "m"); };
  if (f < 2) {
    for (let y = 5; y <= 7; y++) H(2, 11, y, "z");
    for (const x of f ? [3, 5, 9, 11] : [2, 6, 8, 12]) V(x, 8, 10, "z");
    V(1, 1, 5, "z"); P(2, 1, "z"); head(9, 2);
  } else {
    for (let y = 6; y <= 10; y++) H(2, 7, y, "z");
    H(3, 6, 5, "z"); H(0, 2, 10, "z"); P(0, 9, "z"); V(8, 7, 10, "z"); H(8, 9, 10, "z"); head(5, 1);
    if (f === 3) { line(g, 8, 7, 12, 6, "z"); H(12, 13, 5, "z"); }
    if (f === 4) { line(g, 8, 7, 13, 4, "z"); H(13, 14, 3, "z"); }
  }
  return out(g);
}
const PEOPLE_ART = {};
const RAIN_COAT = { boy: ["#3f8ab8", "#2e6a90"], small: ["#5aa86a", "#43844f"], g10: ["#e0a03a", "#b47c24"], g16: ["#8a6ab8", "#6a4e94"], gran: ["#5a8a8a", "#43696a"], man: ["#7a8a5a", "#5c6a42"] };
for (const key of Object.keys(WHO)) for (const wear of WEARS[key]) {
  const pal = wear === "h" ? { ...WHO[key].pal, C: RAIN_COAT[key][0], c: RAIN_COAT[key][1] } : WHO[key].pal;
  PEOPLE_ART[key + "_" + wear] = { frames: figureFrames(key, wear), pal };
}
for (let n = 0; n <= RIBBONS.length; n++) for (const kind of RIB_KIND) PEOPLE_ART["sw" + n + "_" + kind] = { frames: switchFrames(n, kind), pal: kind === "wet" ? { ...APR_PAL, ...WET } : APR_PAL };
for (const kind of RIB_KIND) PEOPLE_ART["tw_" + kind] = { frames: POSES.small.list.map((o) => twigRibbon(o, kind)), pal: kind === "wet" ? { ...APR_PAL, ...WET } : APR_PAL };
const THINGS_ART = {
  stood: { frames: [0, 1, 2].map(standFrame), pal: APR_PAL },
  shoots: { frames: [shootsFrame()], pal: APR_PAL },
  door0: { frames: [0, 1, 2, 3].map((f) => aprDoor(f)), pal: DOOR_PALS[0] },
  door1: { frames: [0, 1, 2, 3].map((f) => aprDoor(f)), pal: DOOR_PALS[1] },
  door2: { frames: [0, 1, 2, 3].map((f) => aprDoor(f)), pal: DOOR_PALS[2] },
  shed: { frames: [0, 1, 2, 3].map((f) => aprDoor(f, true)), pal: DOOR_PALS[3] },
  porch: { frames: [porchFrame(68)], pal: DOOR_PALS[0] },
  block: { frames: [blockFrame()], pal: APR_PAL },
  ribbon: { frames: RIBBONS.map((c) => ribbonFrame(c)), pal: APR_PAL },
  bread: { frames: [breadFrame(0), breadFrame(1)], pal: APR_PAL },
  star: { frames: [starFrame()], pal: APR_PAL },
  hand: { frames: [handFrame()], pal: APR_PAL },
  marks: { frames: [marksFrame()], pal: APR_PAL },
  cloud: { frames: [cloudFrame()], pal: { ...APR_PAL, g: "#8fa6c0" }, ring: false },
  prints: { frames: [printsFrame()], pal: { ...APR_PAL, v: "#7891b4" }, ring: false },
  cat: { frames: [0, 1, 2, 3, 4].map(catFrame), pal: { ...APR_PAL, z: "#a4a0a0" } },
};
const ART = { ...PEOPLE_ART, ...THINGS_ART };
const sprites = lazyArt(ART);

// ---- the story, pure
const TABLE = [["plait"], ["plait"], ["round"], ["round", "count"], ["home"], ["home"]];
const sceneOf = (ctx) => TABLE[cell(ctx)];
// What people wear: hoods in rain and storms, snow on the shoulders while it
// snows, coats open from 8 degrees.
function wearOf(ctx) {
  if (ctx.family === "rain" || ctx.family === "storm" || ctx.family === "exceptional") return "h";
  if (ctx.family === "snow") return "s";
  return ctx.temperature >= 8 || ctx.band === "hot" || ctx.band === "warm" ? "o" : "c";
}
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx), c = cell(ctx), turn = (st.turn && st.turn[c]) || 0;
  const scene = list[turn % list.length], wild = WILD(ctx.family), wind = windOf(ctx);
  // the switch: none yet before the morning, three at least after noon, full from dusk
  const least = c === 3 ? 3 : c >= 4 ? RIBBONS.length : 0;
  const ribbons = scene === "plait" ? 0 : Math.min(RIBBONS.length, Math.max(least, st.ribbons || 0));
  return {
    scene, turn, ribbons, door: (st.rounds || 0) % 3, wear: wearOf(ctx), wild,
    frost: ctx.band === "freezing", snow: ctx.family === "snow", heat: ctx.temperature >= 25,
    ribbon: wind >= 2 ? "wind" : wind === 0 ? "wet" : "hang",
    walk: c === 2 || c === 3 ? "round" : c === 4 ? "boys" : c === 5 ? "cat" : "man",
  };
}
// The touch, step by step: [who, pose, ms]. She smiles, nods and turns her
// shoulder first; only then is the switch lowered, slowly; it rests; it goes
// back the same way. "touch" and "turn" are named for the girl in the scene.
const TOUCH = [
  ["girl", "smile", 800], ["girl", "nod", 550], ["girl", "smile", 300], ["girl", "turn", 700],
  ["boy", "low1", 500], ["boy", "near", 500], ["boy", "touch", 400], ["boy", "rest", 900], ["boy", "near", 400], ["boy", "low1", 400], ["boy", "carry", 400],
];
// Where people stand, px from the door's middle: the bigger boy on the near
// side (APART), the small one on the far side.
const APART = 48, SMALL_AT = 34;
// While she ties, her middle stands this far from his: her hands on the tip end.
const TIE = 46;
const NEED = { plait: 160, round: 160, count: 160, home: 160 };

// ---- the scenes
const LEAD = { name: "boy" }; // the one the live self-test looks for
const APR_NAMES = { boy: LEAD.name, small: "child", g10: "girl", g16: "girl", gran: "grandmother", man: "old-man" };
const poseAt = (a, name) => POSES[a.who].at[name];
const pose = (X, a, name, d) => { X.C.pose(a, poseAt(a, name), d); redress(X, a); };
// A pose of a boy with his cap where it is now.
const mine = (X, a, name) => pose(X, a, a.bare && POSES[a.who].at[name + "_n"] != null ? name + "_n" : name);
// A point of a figure's art (column, row) on the screen.
const spot = (a, col, row) => onActor(a, [(CX + col + 1.5) * 2, (row + 1.5) * 2]);
function figureOf(X, key, ribbons, indoors) {
  const { C, S, run, P, look } = X;
  const wear = !indoors && WEARS[key].includes(P.wear) ? P.wear : "c", kid = key !== "man" && key !== "gran";
  const dress = (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, glow: kid ? 52 : 64, sweat: false });
    // breath beside the mouth, drifting ahead of the face, faster than a walk
    let next = 0, last = null;
    if (look.breath) follow(run, el, (pos) => {
      const now = performance.now(), moving = last != null && Math.abs(pos.x - last) > 2;
      last = pos.x;
      if (now < next || !shown(el)) return;
      next = now + 1300 + Math.random() * 600;
      rise(run, run.stage, S.cloud, pos.x + pos.d * 19, pos.top + 20, { dx: pos.d * (moving ? 62 : 9), up: 5, ms: 900, hold: 0.6 });
    }, 150);
  };
  const a = C.actor(S[key + "_" + wear], APR_NAMES[key], { speed: (key === "man" || key === "gran" ? 48 : 56) * (look.hurry ? LOOKS.HURRY : 1), cycle: 460 / (look.hurry ? LOOKS.HURRY : 1), dress });
  a.who = key;
  a.el.style.zIndex = key === "boy" ? "3" : "2";
  if (ribbons != null) { a.ribbons = ribbons; a.sw = C.wear(a, S[switchName(X, a, ribbons)], "switch"); }
  if (key === "small") a.tw = C.wear(a, S[twigName(X, a)], "twig");
  // boot prints, one by one behind walking feet
  if (P.snow && !indoors && X.prints) {
    let from = null;
    follow(run, a.el, (pos) => {
      if (!shown(a.el)) { from = null; return; }
      if (from != null && Math.abs(pos.x - from) < 28) return;
      const box = firstBox(X.prints), d = from == null ? 0 : Math.sign(pos.x - from);
      from = pos.x;
      if (!box || !d) return;
      const x = Math.round(pos.x - d * 14 - box.x), list = X.prints.data.list;
      if (list.every((o) => Math.abs(o - x) >= 20)) setDecor(X.prints, "list", [...list, x]); // one walker's prints, not a second row
    }, 100);
  }
  return a;
}
// The sheet of the ribbons for the way one faces: the wind blows to the left.
const flown = (X, a) => (X.P.ribbon === "wind" ? (a.d > 0 ? "back" : "fore") : X.P.ribbon);
const switchName = (X, a, n) => "sw" + n + "_" + flown(X, a);
const twigName = (X, a) => "tw_" + flown(X, a);
const redress = (X, a) => { if (a.sw) a.sw.src = X.S[switchName(X, a, a.ribbons)].url; if (a.tw) a.tw.src = X.S[twigName(X, a)].url; };
// Walk to x in the walk `name`; fade "in" over the first step, "out" over the
// last, "both" for a way right across.
async function go(X, a, x, name, fade) {
  const x0 = a.x, dist = Math.abs(x - x0);
  if (dist < 1) return true;
  const d = Math.sign(x - x0), ms = (dist / a.speed) * 1000, k = Math.min(0.5, 24 / dist);
  const walk = a.bare && POSES[a.who].at[name + "_n"] != null ? name + "_n" : name;
  a.d = d;
  redress(X, a);
  X.C.cycle(a, poseAt(a, walk), 4, a.cycle, d);
  a.x = x;
  const p = (u) => X.C.at(a, x0 + (x - x0) * u, a.y);
  const kf = fade === "in" ? [{ ...p(0), opacity: 0 }, { ...p(k), opacity: 1, offset: k }, { ...p(1), opacity: 1 }]
    : fade === "both" ? [{ ...p(0), opacity: 0 }, { ...p(k), opacity: 1, offset: k }, { ...p(1 - k), opacity: 1, offset: 1 - k }, { ...p(1), opacity: 0 }]
    : fade === "out" ? [{ ...p(0), opacity: 1 }, { ...p(1 - k), opacity: 1, offset: 1 - k }, { ...p(1), opacity: 0 }]
    : [p(0), p(1)];
  return $(X.C.move(a.el, kf, ms));
}
// A small step, the pose kept.
const shift = (X, a, x, ms = 300) => { const x0 = a.x; a.x = x; return $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms)); };
// In at the card's end (facing d), walking on to x.
async function enter(X, a, x, d, name) {
  X.C.place(a, X.end(-d), X.L.y, d);
  a.el.style.opacity = "0";
  return go(X, a, x, name, "in");
}
const walkOff = (X, a, d, name) => go(X, a, X.end(d), name, "out");
// Someone already there when the picture comes, or out of a door.
function comeOut(X, a, x, d, name, ms = 700, from = 0) {
  X.C.place(a, x, X.L.y, d);
  pose(X, a, name, d);
  return $(X.C.move(a.el, [{ ...X.C.at(a, x + from, a.y), opacity: 0 }, { ...X.C.at(a, x, a.y), opacity: 1 }], ms));
}
const vanish = (X, a, ms = 700, to = 0) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x + to, a.y), opacity: 0 }], ms));
const later = (X, ms, f) => X.C.wait(ms).then((ok) => (ok ? safe(f) : false));
const all = (...p) => $(Promise.all(p).then((r) => r.every((x) => x !== false)));
const wait = (X, ms) => $(X.C.wait(ms));
// Out of the open door from behind its far jamb (out), or back in: only what
// is in the doorway or before it is seen.
async function doorway(X, a, out) {
  const d = X.d, inside = X.G + d * 28, jamb = X.G + d * 14, x0 = out ? inside : a.x, x1 = out ? X.G : inside;
  const clip = (x) => { const cut = Math.round(d > 0 ? x + a.w / 2 - jamb : jamb - (x - a.w / 2)) + "px"; return d > 0 ? `inset(-40px ${cut} -40px -40px)` : `inset(-40px -40px -40px ${cut})`; };
  const face = out ? -d : d;
  if (out) X.C.place(a, x0, X.L.y, face);
  a.el.style.clipPath = clip(x0);
  a.el.style.opacity = "1";
  a.d = face;
  redress(X, a);
  X.C.cycle(a, poseAt(a, POSES[a.who].at.step != null ? "step" : "walk"), 4, a.cycle, face);
  a.x = x1;
  await $(X.C.move(a.el, [{ ...X.C.at(a, x0, a.y), clipPath: clip(x0) }, { ...X.C.at(a, x1, a.y), clipPath: clip(x1) }], (Math.abs(x1 - x0) / 40) * 1000));
  a.el.style.clipPath = out ? "none" : clip(x1);
  if (!out) a.el.style.opacity = "0"; // indoors, unseen
  if (out) pose(X, a, "stand", face);
  return true;
}
function say(X, a) {
  const q = spot(a, 10, 5);
  rise(X.run, X.run.stage, X.S.marks, q.x, q.y + 6, { dx: a.d * 5, up: 7, ms: 1500, hold: 0.8 });
}
// A thing in a hand: pinned at (column, row) of the figure's art.
function pin(a, sp, col, row, look, f = 0) {
  return wearFrame(a.el, sp, (CX + col + 2) * 2 - sp.w / 2, (row + 2) * 2 - sp.h / 2, look, f);
}
// The one touch (TOUCH): her yes first, then the switch, slowly.
async function touch(X, boy, girl) {
  const key = girl.who.replace("g1", "1"), low = X.P.wild ? "low" : "carry";
  for (const [who, name, ms] of TOUCH) {
    if (who === "girl") pose(X, girl, name === "turn" && girl.who === "gran" ? "armOut" : name);
    else mine(X, boy, name === "near" ? "near" + key : name === "touch" || name === "rest" ? "touch" + key : name === "carry" ? low : name);
    if (name === "rest") {
      // a tiny twinkle a moment later, above her shoulder on the far side from her face
      later(X, 450, () => {
        const q = spot(girl, -10, SH - 1);
        rise(X.run, X.run.stage, X.S.star, q.x, q.y, { dx: -girl.d * 2, up: 3, ms: 800, hold: 0.7 });
        return true;
      });
    }
    await wait(X, ms);
  }
  pose(X, girl, "smile");
}
// She draws a ribbon from her pocket and ties it on the tip end with both
// hands; the picture holds. Her hands and the new ribbon are pinned over the
// switch (on his actor, which lies over hers), where her arms end under it.
async function tieOn(X, boy, girl) {
  const { S, D } = X, n = boy.ribbons, home = girl.x, off = WHO.boy.H - WHO[girl.who].H;
  mine(X, boy, "tie");
  await shift(X, girl, boy.x + X.d * TIE);
  const at = (x) => [x, curveY(TIE_HOLD, x)];
  const hands = () => [11, 17].map((x, i) => pin(boy, S.hand, ...at(x), "hand" + i));
  const move = (list, up) => list.forEach((h, i) => { const [x, y] = at(i ? 17 : 11); h.style.top = (y + 2 + (up ? (i ? -1 : 1) : 0)) * 2 - S.hand.h / 2 + "px"; });
  let held;
  if (n < RIBBONS.length) {
    const [k, y] = at(TIE_HOLD.x0 + 3 * (RIBBONS.length - 1));
    pose(X, girl, "pocket");
    const one = pin(boy, S.ribbon, 20, 15 + off, "ribbon", n);
    await wait(X, 600);
    one.style.transition = "left .5s, top .5s";
    const put = (col, row) => { one.style.left = (CX + col + 2) * 2 - S.ribbon.w / 2 + "px"; one.style.top = (row + 2) * 2 - S.ribbon.h / 2 + "px"; };
    pose(X, girl, "choose");
    put(13, 12 + off);
    await wait(X, 900);
    pose(X, girl, "tie");
    put(k, y + 1.5);
    held = hands();
    await wait(X, 900);
    for (let i = 0; i < 2; i++) { pose(X, girl, "tie2"); move(held, 1); await wait(X, 350); pose(X, girl, "tie"); move(held, 0); await wait(X, 350); }
    boy.ribbons = n + 1;
    mine(X, boy, "tied");
    one.remove();
    // the switch is drawn anew: her hands stay on top of it
    held.forEach((h) => h.parentNode.appendChild(h));
    if (D) diaryMark(D, "ribbons", Math.max(boy.ribbons, D.st.ribbons || 0));
    await wait(X, 1600);
  } else {
    mine(X, boy, "tied");
    pose(X, girl, "tie");
    held = hands();
    for (let i = 0; i < 2; i++) { pose(X, girl, "tie2"); move(held, 1); await wait(X, 450); pose(X, girl, "tie"); move(held, 0); await wait(X, 450); } // full: she only straightens one
    await wait(X, 800);
  }
  held.forEach((h) => h.remove());
  pose(X, girl, "smile");
  await wait(X, 300);
  await shift(X, girl, home);
}
// A slice goes from her hand to his, both hands on it for a moment.
async function give(X, girl, a, gx, gy, ax, ay) {
  const { S } = X;
  pose(X, girl, "offer");
  const mineB = pin(girl, S.bread, gx, gy, "bread");
  await wait(X, 450);
  mine(X, a, "take");
  await wait(X, 300);
  a.slice = pin(a, S.bread, ax, ay, "bread");
  mineB.remove();
  await wait(X, 600);
  pose(X, girl, "smile");
  mine(X, a, "bread");
  a.slice.remove();
  a.slice = pin(a, S.bread, a.who === "boy" ? 4 : 1, a.who === "boy" ? 13 : 12, "bread");
  await wait(X, 300);
}
// A bite on the way: the slice is smaller.
const bite = (X, a) => later(X, 900, () => { if (a.slice) { a.slice.remove(); a.slice = pin(a, X.S.bread, a.who === "boy" ? 4 : 1, a.who === "boy" ? 13 : 12, "bread", 1); } return true; });
async function caps(X, boys, off) {
  if (X.P.wear === "h") return true; // the hoods stay up
  const list = off ? ["capLift", "off"] : ["capLift", "on"];
  for (const s of list) {
    for (const a of boys) {
      const low = a.who === "boy" ? (X.P.wild ? "low" : "carry") : "stand";
      if (s === "capLift") { a.bare = false; pose(X, a, "capLift" + (off ? "" : "_n")); }
      else { a.bare = off; mine(X, a, low); }
    }
    await wait(X, 450);
  }
  return true;
}
async function rhyme(X, boy, small) {
  const low = X.P.wild ? "low" : "carry";
  const talk = async (a, rest, said, from) => {
    await wait(X, from);
    for (let i = 0; i < 3; i++) { mine(X, a, said); say(X, a); await wait(X, 300); mine(X, a, rest); await wait(X, 250); }
    return true;
  };
  await all(safe(() => talk(boy, low, X.P.wild ? "lowSay" : "say", 0)), small && safe(() => talk(small, "stand", "say", 600)));
}
async function stamp(X, list, n = 6) {
  for (let i = 0; i < n; i++) { for (const a of list) X.C.pose(a, poseAt(a, a.bare ? "stamp_n" : "stamp") + (i % 2)); await wait(X, 220); }
}

// ---- the door on a card
const BOXW = 140, BOXH = 72;
const DOOR_SPOT = { w: BOXW, up: BOXH, inset: 2, l: 0, r: 0 };
const NEXT_TO_NOTHING = 500; // of what is written in the band above a card (blankCost)
const doorAt = (card) => (card.width >= 300 ? 0.58 : 0.5); // clear of a card's own button
function setDoor(X, card, which, data = {}) {
  const { run, S, P } = X, sp = S[which];
  return run.decorate({
    id: which === "shed" ? "aproszentek-shed" : "aproszentek-door" + (which === "door0" ? "" : which.slice(4)), zone: "centre-top", at: doorAt(card), w: BOXW, h: BOXH, inset: 2, sink: 2,
    pick: onCardEl(card.el), grow: fadeIn, leave: (g) => fadeOut(g, 700),
    data: { open: 0, porch: 0, stood: -1, block: 0, side: 1, ...data },
    draw: (box) => {
      const d = box.data, mid = BOXW / 2;
      // the switch by the frame: the very pixels the boy's hand left there
      box.el.innerHTML = frameHtml(sp, d.open + (P.snow ? 2 : 0), mid - sp.w / 2, BOXH - sp.h)
        + (d.porch ? frameHtml(S.porch, 0, mid - S.porch.w / 2, BOXH - S.porch.h) : "")
        + (d.block ? frameHtml(S.shoots, 0, mid + d.side * 26 - S.shoots.w / 2, BOXH - S.shoots.h) + frameHtml(S.block, 0, mid - d.side * APART - S.block.w / 2, BOXH - S.block.h) : "") // the log the boy sits on
        + (d.stood >= 0 ? frameHtml(S.stood, d.stood, mid - d.side * APART - S.stood.w / 2, BOXH - S.stood.h, { flip: d.side < 0 }) : "");
    },
  });
}
// Boot prints on a card's edge in snow, one pair for each x a walker left.
function prints(X, card) {
  const { run, S } = X, w = Math.max(28, card.width - 24);
  return run.decorate({
    id: "aproszentek-prints", zone: "top", inset: 12, w, h: S.prints.h, sink: S.prints.h - 1, slide: false,
    pick: onCardEl(card.el), grow: fadeIn, leave: (g) => fadeOut(g, 700),
    data: { list: [] },
    draw: (box) => { box.el.innerHTML = box.data.list.map((x) => frameHtml(S.prints, 0, Math.round(x - S.prints.w / 2), 0)).join(""); },
  });
}
const openDoor = (X, D, v) => fadeFrame(X.run, D, v, 350, "open");

const SCENES = {
  async round(X) {
    const { P, d, G, Do: door, narrow } = X;
    const who = GIRLS[P.door], boy = figureOf(X, "boy", P.ribbons), small = narrow ? null : figureOf(X, "small");
    const low = P.wild ? "low" : "carry", walk = P.wild ? "lowWalk" : "walk";
    const coming = small ? enter(X, small, G + d * SMALL_AT, d, "walk").then(() => { pose(X, small, "stand", -d); return true; }) : null;
    await all(coming && safe(() => coming), later(X, small ? 1100 : 0, () => enter(X, boy, G - d * APART, d, walk)));
    pose(X, boy, low, d);
    // the knock: the small boy's twig on the door, or his own near hand
    const K = small || boy;
    if (small) for (let i = 0; i < 2; i++) {
      pose(X, small, "knock", -d); await wait(X, 220); pose(X, small, "knock2"); say(X, small); await wait(X, 260);
    } else await wait(X, 600);
    pose(X, K, K === boy ? low : "stand");
    await openDoor(X, door, 1);
    const girl = figureOf(X, who, null, true); // at her own door, in her house clothes
    await doorway(X, girl, true);
    const boys = [boy, small].filter(Boolean);
    if (P.wild) { await rhyme(X, boy, small); } else { await caps(X, boys, true); await rhyme(X, boy, small); }
    if (P.frost) await stamp(X, boys);
    for (const a of boys) mine(X, a, a === boy ? low : "stand");
    await wait(X, 300);
    // in frost she blows on her fingers before he holds the switch out
    if (P.frost) { pose(X, girl, "blow"); await wait(X, 900); pose(X, girl, "smile"); }
    await wait(X, 200);
    await touch(X, boy, girl);
    await tieOn(X, boy, girl);
    mine(X, boy, low);
    await caps(X, boys, false);
    // she reaches back indoors and brings two slices
    pose(X, girl, "back");
    await wait(X, 700);
    await shift(X, girl, G - d * 8);
    mine(X, boy, "pass"); // both hands on the switch, and it goes to the far one
    await wait(X, 500);
    await give(X, girl, boy, 9, 13, 9, 13);
    await shift(X, girl, G);
    if (small) {
      girl.d = d;
      await give(X, girl, small, 10, 13, 7, 12);
      if (who === "gran") {
        await shift(X, small, G + d * 26);
        pose(X, girl, "finger");
        await wait(X, 1300);
        pose(X, girl, "smile");
      }
    }
    await wait(X, 300);
    await doorway(X, girl, false);
    await openDoor(X, door, 0);
    for (const a of boys) bite(X, a);
    await all(small && walkOff(X, small, d, "breadWalk"), later(X, 600, () => walkOff(X, boy, d, "breadWalk")));
  },
  async count(X) {
    const { P, d, G, Do: door, narrow } = X;
    const boy = figureOf(X, "boy", P.ribbons), small = figureOf(X, "small");
    const walk = P.wild ? "lowWalk" : "walk";
    small.el.style.zIndex = "4"; // his finger is seen on the ribbons
    if (door && door.data.porch) await openDoor(X, door, 1);
    const xb = G - d * 30, xs = xb + d * 46;
    const coming = enter(X, small, xs, d, "walk").then(() => { pose(X, small, "stand", -d); return true; });
    await all(safe(() => coming), later(X, 900, () => enter(X, boy, xb, d, walk)));
    // the switch hangs in a curve from the hand at his chest; he turns it
    pose(X, boy, "show", d);
    pose(X, small, "pass", -d);
    await wait(X, 400);
    for (let i = 0; i < 9; i++) {
      pose(X, small, "count" + ((i % 3) + 1), -d);
      if (i % 3 === 0) mine(X, boy, i % 2 ? "show2" : "show");
      await wait(X, 600);
    }
    if (P.heat) for (let i = 0; i < 8; i++) { pose(X, small, i % 2 ? "fan2" : "fan1", d); await wait(X, 300); } // turned away from the switch
    pose(X, small, "pass", -d);
    await wait(X, 400);
    pose(X, small, "wave");
    await wait(X, 700);
    await all(walkOff(X, small, d, "waveWalk"), later(X, 500, () => walkOff(X, boy, d, walk)));
  },
  async plait(X) {
    const { d, G, Do: door } = X;
    const man = figureOf(X, "man"), boy = figureOf(X, "boy");
    await comeOut(X, man, G, -d, "a0", 900); // with the door: he is at work when the picture comes
    await enter(X, boy, G - d * APART, d, "emptyWalk");
    pose(X, boy, "sit", d);
    for (let n = 0; n < 3; n++) {
      for (let i = 0; i < 4; i++) { pose(X, man, (i % 2 ? "b" : "a") + n); await wait(X, 520); }
      pose(X, man, "a" + (n + 1));
      await wait(X, 600);
    }
    await wait(X, 1200);
    await all(vanish(X, man), vanish(X, boy), safe(() => { if (door) DECOR.retire(door); return true; }));
  },
  async home(X) {
    const { P, d, G, Do: door, narrow, night } = X;
    if (night) {
      const cat = X.C.actor(X.S.cat, "cat", { speed: 44, cycle: 400 });
      await wait(X, 2500);
      X.C.place(cat, X.end(-d), X.L.y, d);
      const walk = async (x, fade) => {
        const x0 = cat.x, dist = Math.abs(x - x0);
        X.C.cycle(cat, 0, 2, 320, cat.d);
        cat.x = x;
        const a = { ...X.C.at(cat, x0, cat.y), opacity: fade === "in" ? 0 : 1 }, b = { ...X.C.at(cat, x, cat.y), opacity: fade === "out" ? 0 : 1 };
        return $(X.C.move(cat.el, [a, b], (dist / cat.speed) * 1000));
      };
      await walk(G - d * (APART + 2), "in");
      X.C.pose(cat, 2, d);
      await wait(X, 1200);
      for (let i = 0; i < 3; i++) {
        X.C.pose(cat, 3); await wait(X, 300); X.C.pose(cat, 4); setDecor(door, "stood", 2); await wait(X, 450);
        X.C.pose(cat, 2); setDecor(door, "stood", 0); await wait(X, 700);
      }
      cat.d = -d;
      await walk(X.end(-d), "out");
      await wait(X, 2500);
      return;
    }
    const man = figureOf(X, "man"), boy = figureOf(X, "boy", P.ribbons), small = narrow ? null : figureOf(X, "small");
    // the small one is past the door before the old man comes out
    const coming = small ? enter(X, small, G + d * SMALL_AT, d, "walk").then(() => { pose(X, small, "stand", -d); return true; }) : null;
    await all(coming && safe(() => coming), later(X, small ? 900 : 0, () => enter(X, boy, G - d * APART, d, "walk")));
    pose(X, boy, "carry", d);
    await openDoor(X, door, 1);
    await doorway(X, man, true);
    await wait(X, 600);
    pose(X, boy, "set");
    await wait(X, 900);
    // it stands where his hand left it
    setDecor(door, "stood", 0);
    boy.sw.remove();
    boy.sw = null;
    pose(X, boy, "empty");
    await wait(X, 500);
    await shift(X, boy, G - d * (APART + 14), 500);
    pose(X, man, "bend");
    await wait(X, 800);
    pose(X, man, "lift");
    setDecor(door, "stood", 1);
    await wait(X, 1600);
    pose(X, man, "nod");
    await wait(X, 600);
    pose(X, man, "lift");
    await wait(X, 500);
    pose(X, man, "nod");
    await wait(X, 600);
    pose(X, man, "stand");
    setDecor(door, "stood", 0);
    await all(small && walkOff(X, small, d, "walk"), walkOff(X, boy, -d, "emptyWalk"));
    await wait(X, 600);
    await doorway(X, man, false);
    await openDoor(X, door, 0);
  },
};

// ---- the walk along the bottom of the screen
function stroll(X0) {
  const { run, P, side } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const L = edgeLeg(side, -24), d = legDir(L), X = { ...X0, C, L, d, end: (s) => (s === d ? L.x1 : L.x0) };
    const W = innerWidth, fit = (a) => { a.speed = Math.max(a.speed, W / 9); return a; };
    if (P.walk === "man") {
      const man = fit(figureOf(X, "man"));
      return leaveAcross(X, man, "walk");
    }
    if (P.walk === "cat") {
      const cat = C.actor(X.S.cat, "cat", { speed: Math.max(50, W / 9), cycle: 360 });
      C.place(cat, X.end(-d), L.y, d);
      C.cycle(cat, 0, 2, 320, d);
      return $(C.move(cat.el, [C.at(cat, X.end(-d), L.y), C.at(cat, X.end(d), L.y)], (Math.abs(X.end(d) - X.end(-d)) / cat.speed) * 1000));
    }
    const boy = fit(figureOf(X, "boy", P.ribbons)), small = fit(figureOf(X, "small"));
    const low = P.wild ? "low" : "carry", walk = P.wild ? "lowWalk" : "walk";
    if (P.walk === "boys") return all(leaveAcross(X, boy, walk), later(X, 900, () => leaveAcross(X, small, "walk")));
    // he leads and the small one follows; the girl comes from the other side
    const meet = Math.round(Math.max(94, Math.min(W - 94, W / 2))), girl = fit(figureOf(X, "g16"));
    const gx = meet + d * (APART / 2), bx = gx - d * APART;
    await all(enter(X, boy, bx, d, walk), later(X, 900, () => enter(X, small, bx - d * 58, d, "walk")), later(X, 600, () => { X.C.place(girl, X.end(d), L.y, -d); girl.el.style.opacity = "0"; return go(X, girl, gx, "walk", "in"); }));
    pose(X, girl, "stand", -d);
    pose(X, boy, low, d);
    pose(X, small, "stand", d);
    const boys = [boy, small];
    if (!P.wild) await caps(X, boys, true);
    await rhyme(X, boy, small);
    mine(X, boy, "carry");
    await wait(X, 500);
    await touch(X, boy, girl);
    await tieOn(X, boy, girl);
    mine(X, boy, low);
    await caps(X, boys, false);
    girl.d = d;
    await go(X, girl, X.end(d), "walk", "out");
    await all(walkOff(X, boy, d, walk), later(X, 700, () => walkOff(X, small, d, "waveWalk")));
  });
}
const leaveAcross = async (X, a, name) => {
  X.C.place(a, X.end(-X.d), X.L.y, X.d);
  a.el.style.opacity = "0";
  return go(X, a, X.end(X.d), name, "both");
};

// ---- one sequence
// Cards a door fits on, the best first: room above, not the card itself.
function cardsFor(run, need) {
  const own = ownCard(run), cards = DECOR.forDecor(run.owner);
  const fit = byTop(cards, (c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.92);
  const roomy = fit.filter((c) => (c.room != null ? c.room : c.top - KEEP.y) >= BOXH);
  return blankFirst(roomy.length ? roomy : fit, DOOR_SPOT).sort((a, b) => blankCost(a, DOOR_SPOT) - blankCost(b, DOOR_SPOT));
}
async function show(run, ctx) {
  const S = sprites(), D = diaryOf(run, "sfAproszentek");
  const P = planOf(ctx, D.st), look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  run.apr = run.apr || { seq: 0 };
  const side = run.apr.seq++ % 2 ? -1 : 1, decor = [];
  const cards = cardsFor(run, NEED[P.scene]);
  // marked as the scene starts: whose turn, which door is next
  const c = cell(ctx);
  diaryMark(D, "turn", { ...D.st.turn, [c]: P.turn + 1 });
  if (P.scene === "round") diaryMark(D, "rounds", (D.st.rounds || 0) + 1);
  const X = { run, S, ctx, P, D, look, side, night: ctx.phase === "night" };
  try {
    if (!cards.length) { await stroll(X); return; }
    const shed = P.scene === "plait" || P.scene === "home";
    // the round's doors: up to three cards with nothing written above them
    // (on a filled dashboard too, where another card has next to nothing there)
    const clear = cards.filter((k) => blankCost(k, DOOR_SPOT) <= NEXT_TO_NOTHING).slice(0, 3), row = clear.length ? clear : cards.slice(0, 1);
    const at = P.door % row.length, card = P.scene === "round" ? row[at] : cards[0];
    const porch = P.wild && !shed && card.width >= 150 ? 1 : 0;
    const which = shed ? "shed" : "door" + P.door;
    let door = null;
    const build = () => { door = setDoor(X, card, which, { open: shed ? 1 : 0, porch, block: P.scene === "plait" ? 1 : 0, stood: P.scene === "home" && X.night ? 0 : -1, side }); decor.push(door); };
    if (P.scene !== "plait" && (P.scene !== "count" || porch)) build();
    // the other doors of the round, shut, on their own cards
    if (P.scene === "round") row.forEach((other, i) => { if (other !== card && !blankCost(other, DOOR_SPOT)) decor.push(setDoor(X, other, "door" + ((i + P.door + 3 - at) % 3))); });
    if (P.snow) { X.prints = prints(X, card); decor.push(X.prints); }
    if (!(await run.sleep(700)) || !run.calm()) return; // a scroll or a dialog since: nobody comes in
    const d = side, y = card.top - (card.cap ? 2 : 0);
    await castPass(run, { side: d, legs: [{ c: card, x0: d > 0 ? card.l + 14 : card.r - 14, x1: d > 0 ? card.r - 14 : card.l + 14, y }] }, async (C, legs) => {
      if (!legs) return;
      if (P.scene === "plait") build();
      const L = legs[0], box = door && firstBox(door), G = box ? box.x + BOXW / 2 : (card.l + card.r) / 2;
      await SCENES[P.scene]({ ...X, C, L, d, Do: door, G, narrow: card.width < 200, end: (s) => (s === d ? L.x1 : L.x0) });
    });
    await run.sleep(1000);
  } finally {
    for (const e of decor) if (e && !e.dead) DECOR.retire(e);
  }
}

defineSeason({
  id: "aproszentek-ro",
  name: "Aprószentek",
  since: "0.3.7",
  cultures: ["romania"],
  date: DATE.fixed(12, 28),
  region: "Transilvania",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    actor: { name: "a boy on his round", select: '[data-sf-actor="boy"]' },
    decor: { name: "the door", id: "aproszentek-door", min: 1 },
  },
  internals: { TIE, ART, curve, gripOf, sprites, TABLE, sceneOf, planOf, wearOf, TOUCH, HOLD, POSES, WHO, WEARS, GIRLS, RIBBONS, RIB_KIND, NAME_AT, holdOf, switchFrames, figureFrames, aprFigure, SH, CX, APART, SMALL_AT },
});
