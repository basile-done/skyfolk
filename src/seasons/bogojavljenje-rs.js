// bogojavljenje-rs: Epiphany, 19 January, and Krstovdan the eve (18 January: an old man and his granddaughter climb a hill to see which wind wins, and the wind takes his hat to her head; 19 January: three swimmers go through the icy river to a small plain cross, the water is carried home, a little ash is let fall)
//
// The cross is an object of veneration: small, plain, upright on the water,
// held at its foot with both hands and let go again, never lifted, and in no
// other scene. No priest, no blessing, no prayer, no figure in the sky. The
// winds have no faces. No umbrellas: hands hold a hat, blankets or a bottle.
// The family, the hat, the duck and which wind wins are the show's own.

// ---- art: the figures
const BG_PAL = {
  ...PAL,
  h: "#2a2a30", H: "#4b4b55", // the black hat and its band
  m: "#c4c8d0", M: "#8e93a0", // grey hair and moustache
  c: "#6e4a2e", C: "#543620", // brown coat
  R: "#c23b36", Q: "#8f2724", // red coat
  G: "#2f6b48", F: "#1f4c33", // green coat, trunks
  D: "#2c4a86", K: "#1d325e", // dark blue suit and coat
  O: "#e8852a", J: "#b5601a", // orange trunks
  W: "#eceae2", V: "#c3c1ba", // white coat, nightgown
  T: "#8a5a34", t: "#c08a54", // wood, the trousers
  i: "#eef8ff", z: "#a8cdea", // ice
  Y: "#f0c33c", q: "#5d86ad", p: "#4a6f96", P: "#b9d2e6", // scarf; water
  J: "#fcf04a", // the scarf: a lemon yellow, apart from the yellow blanket
  f: "#e6cf82", S: "#d9a878", // fair hair, shaded skin
  L: "#3c3a42", N: "#b8cbe0", // boots, the edge of snow
};
const FW = 24, FH = 26, CX = 11;
// hands as [dx, dy] from (the centre, the top of the torso); "via": the elbow
const REST = { b: [-4, 5], f: [4, 5] };
const POSES = {
  w0: { ...REST, legs: "a" }, w1: { ...REST, legs: "p" }, w2: { ...REST, legs: "b" }, w3: { ...REST, legs: "p" },
  // walking into the wind, a hand on the hat
  h0: { b: [-4, 5], f: [5, -6], fv: [8, 0], lean: 2, tilt: 4, legs: "a", brim: true }, h1: { b: [-4, 5], f: [5, -6], fv: [8, 0], lean: 2, tilt: 4, legs: "p", brim: true },
  h2: { b: [-4, 5], f: [5, -6], fv: [8, 0], lean: 2, tilt: 4, legs: "b", brim: true }, h3: { b: [-4, 5], f: [5, -6], fv: [8, 0], lean: 2, tilt: 4, legs: "p", brim: true },
  // an arm out to the one ahead (his coat, his hand)
  r0: { b: [-4, 5], f: [8, 3], legs: "a" }, r1: { b: [-4, 5], f: [8, 3], legs: "p" }, r2: { b: [-4, 5], f: [8, 3], legs: "b" }, r3: { b: [-4, 5], f: [8, 3], legs: "p" },
  // the bottle in both arms
  g0: { b: [1, 4], f: [6, 4], legs: "a", over: true }, g1: { b: [1, 4], f: [6, 4], legs: "p", over: true }, g2: { b: [1, 4], f: [6, 4], legs: "b", over: true }, g3: { b: [1, 4], f: [6, 4], legs: "p", over: true },
  // both hands held out, ready
  y0: { b: [7, 4], f: [9, 2], legs: "a" }, y1: { b: [7, 4], f: [9, 2], legs: "p" }, y2: { b: [7, 4], f: [9, 2], legs: "b" }, y3: { b: [7, 4], f: [9, 2], legs: "p" },
  // leaning into the wind, nothing in the hands
  k0: { b: [-6, 4], f: [3, 5], tilt: 4, legs: "a" }, k1: { b: [-6, 4], f: [3, 5], tilt: 4, legs: "p" }, k2: { b: [-6, 4], f: [3, 5], tilt: 4, legs: "b" }, k3: { b: [-6, 4], f: [3, 5], tilt: 4, legs: "p" },
  stand: { ...REST },
  finger: { b: [-4, 5], f: [9, -10], fv: [8, -1], tip: true },
  hat: { b: [-4, 5], f: [5, -6], fv: [8, 0], lean: 1, brim: true },
  both: { b: [-5, -6], bv: [-8, 1], f: [5, -6], fv: [8, 1], over: true, brim: true },
  bald: { b: [-4, 5], f: [2, -8], fv: [8, -3], over: true },
  shrug: { b: [-9, -1], bv: [-6, 3], f: [9, -1], fv: [6, 3] },
  eyes: { b: [-2, -5], bv: [-7, 0], f: [2, -5], fv: [7, 0], over: true, shut: true },
  peek: { b: [-2, -5], bv: [-7, 0], f: [4, 5], over: true, shut: 1 },
  ears: { b: [-5, -4], bv: [-7, 2], f: [5, -4], fv: [7, 2], over: true },
  chest: { b: [-4, 5], f: [0, 2], fv: [6, 3], over: true },
  u0: { ...REST, up: true, head: [-1, 0], legs: "a" }, u1: { ...REST, up: true, head: [-1, 0], legs: "p" }, u2: { ...REST, up: true, head: [-1, 0], legs: "b" }, u3: { ...REST, up: true, head: [-1, 0], legs: "p" },
  b0: { b: [-5, -6], bv: [-8, 1], f: [5, -6], fv: [8, 1], lean: 2, tilt: 4, over: true, brim: true, legs: "a" }, b1: { b: [-5, -6], bv: [-8, 1], f: [5, -6], fv: [8, 1], lean: 2, tilt: 4, over: true, brim: true, legs: "p" }, b2: { b: [-5, -6], bv: [-8, 1], f: [5, -6], fv: [8, 1], lean: 2, tilt: 4, over: true, brim: true, legs: "b" }, b3: { b: [-5, -6], bv: [-8, 1], f: [5, -6], fv: [8, 1], lean: 2, tilt: 4, over: true, brim: true, legs: "p" },
  reach: { b: [-4, 5], f: [9, 1] },
  back: { b: [-9, 3], f: [4, 5] },
  wide: { b: [-4, 5], f: [10, -2] },
  wideB: { b: [-10, -2], f: [4, 5] },
  point: { b: [-4, 5], f: [10, -4] },
  pocket: { b: [-4, 5], f: [2, 5], over: true },
  tin: { b: [4, 3], f: [8, 1], over: true },
  lift: { b: [6, -2], f: [9, -3], over: true },
  // up to the shelf; a hand's width apart
  high: { b: [6, -6], f: [9, -8], over: true },
  near: { b: [3, -4], f: [6, -7], over: true },
  far: { b: [7, -4], f: [11, -7], over: true },
  // the tin in one hand, the ash from the other over the toe
  sprinkle: { b: [4, 3], f: [5, 5], over: true, legs: "boot" },
  wipe: { b: [-4, 5], f: [10, -1], over: true },
  hug: { b: [1, 4], f: [6, 4], over: true },
  ready: { b: [7, 4], f: [9, 2] },
  // chest-deep, one hand on each side of the cross's foot
  grip: { b: [-2, 6], bv: [-4, 4], f: [2, 6], fv: [4, 4], over: true, wade: 18 },
  side: { ...REST, head: [2, 1] },
  look: { ...REST, up: true },
  down: { ...REST, head: [1, 2] },
  ear: { b: [-4, 5], f: [4, 5], head: [4, 1], lean: 2 },
  toe: { b: [-9, 0], bv: [-5, 3], f: [9, -1], fv: [6, 3], legs: "toe", lean: -1 },
  bend: { b: [-1, 7], f: [6, 8], lean: 2, drop: 3, head: [0, 1], legs: "bent" },
  swim0: { b: [-7, 0], f: [9, -4], sink: 3, swim: true },
  swim1: { b: [-8, -4], bv: [-7, 1], f: [8, 1], sink: 3, swim: true },
  chin: { b: [-6, 3], f: [8, 2], sink: 3, swim: true, up: true },
};
const PNAMES = Object.keys(POSES), PI = Object.fromEntries(PNAMES.map((k, i) => [k, i]));
// who: the build of the body; fit: what is worn
const WHO = {
  grandfather: { hair: "m", bald: true, tache: true, tw: 4 },
  girl: { child: true, curls: true, hair: "a", tw: 3 },
  sister: { name: "sister", curls: true, hair: "a", tw: 3 },
  broad: { hair: "k", beard: true, tw: 5 },
  thin: { hair: "f", glasses: true, tw: 3, long: 1 },
  grandmother: { hair: "n", bun: true, tw: 5 },
};
function body(who, fit, wx, p) {
  const B = WHO[who], g = grid(FW, FH), [P, H] = pen(g);
  const hT = B.child ? 11 : 7, T0 = B.child ? 18 : 15, legTop = B.child ? 23 : 22;
  const drop = p.drop || 0, sink = p.sink || 0, lean = p.lean || 0;
  const T = T0 + drop + sink, cx = CX + lean;
  const coat = { coat: { grandfather: "c", girl: "R", sister: "W", thin: "D", grandmother: "G" }[who], indoor: { grandfather: "w", girl: "R", grandmother: "G" }[who], gown: "W" }[fit.base] || null;
  const shade = { c: "C", R: "Q", W: "V", D: "K", G: "F", w: "V" }[coat];
  const bare = !coat && !fit.blanket;
  const suit = { sister: "D", broad: "G", thin: "O" }[who];
  const isCoat = fit.base === "coat", hood = wx === "rain" && isCoat && !fit.hat, white = wx === "snow" && isCoat;
  // legs
  if (!p.swim) {
    const legC = fit.base === "indoor" && who === "grandfather" ? "c" : bare || (who === "sister" && fit.base === "coat") || who === "thin" ? "s" : "k";
    const foot = bare || fit.blanket || who === "sister" || who === "thin" ? "S" : "L";
    const leg = (x, x2, yT = legTop) => {
      const n = 25 - yT;
      for (let j = 0; j <= n; j++) { const xx = Math.round(x + ((x2 - x) * j) / Math.max(1, n)), c = j === n ? foot : legC; H(xx, xx + 1, yT + j, c); }
      if (x2 !== undefined) P(Math.round(x2) + 2, 25, foot);
    };
    const l = p.legs, c = CX;
    if (l === "a") { leg(c - 2, c - 5); leg(c + 1, c + 3); }
    else if (l === "b") { leg(c - 2, c - 3); leg(c + 1, c + 1); }
    else if (l === "p") { leg(c - 1, c - 1); leg(c, c + 1); }
    else if (l === "toe") leg(c - 3, c - 3); // the other leg is drawn over the coat, below
    else if (l === "boot") { leg(c - 3, c - 3); leg(c + 1, c + 1); H(c + 3, c + 4, 25, foot); }
    else if (l === "bent") { leg(c - 1, c - 2, 23); leg(c + 3, c + 1, 23); }
    else { leg(c - 3, c - 3); leg(c + 1, c + 1); }
  }
  // the torso (and the skirt of a coat, a gown, a blanket)
  const tw = B.tw;
  const bottom = p.swim ? T + 2 : fit.blanket ? Math.min(23, legTop + 1) : coat ? (fit.base === "indoor" && who === "grandfather" ? legTop - 1 : who === "girl" || fit.base === "gown" || who === "grandmother" ? legTop + 1 : legTop + 1) : legTop - 1;
  const end = Math.min(FH - 1, bottom - (fit.hem ? 3 : 0));
  for (let y = T; y <= end; y++) {
    const k = y - T, flare = (coat || fit.blanket) && k > 2 ? 1 : 0, round = B.bun && k > 1 && k < 6 ? 1 : 0;
    let x0 = cx - tw + 1 - flare - round, x1 = cx + tw + flare + round - (k === 0 ? 1 : 0);
    if (k === 0) x0++;
    if (drop && k < 3) { x0 += 1; x1 += 1; }
    if (wx === "windF" && isCoat && y > end - 4) x1 += 3 - Math.min(2, end - y);
    if (wx === "windB" && isCoat && y > end - 4) x0 -= 3 - Math.min(2, end - y);
    if (fit.blanket) H(x0 - 1, x1 + 1, y, k % 3 === 2 ? fit.stripe : fit.blanket);
    else if (coat) { H(x0, x1, y, coat); P(x0, y, shade); if (y === end) H(x0, x1, y, shade); }
    else if (who === "sister") H(x0, x1, y, k < 2 ? "s" : suit);
    else H(x0, x1, y, k >= (p.swim ? 9 : 4) ? suit : "s");
    if (coat && wx === "hot" && isCoat && k > 0) P(cx + 1, y, "w"), P(cx + 2, y, who === "sister" ? "s" : "w");
    else if (coat && isCoat && k > 0 && k % 2 === 1) P(cx + 2, y, who === "sister" ? "k" : "Y");
    if (fit.wet && fit.blanket && y === end) H(x0 - 1, x1 + 1, y, "K");
  }
  // the nightgown showing under the coat
  if (fit.hem) for (let y = end + 1; y <= Math.min(FH - 2, end + 3); y++) H(cx - tw, cx + tw + 1, y, y === end + 3 ? "w" : "n");
  if (who === "grandmother" && fit.base !== "gown") { H(cx - 2, cx + 3, T, "J"); if (isCoat) { const d = wx === "windB" ? -1 : 1; H(cx + (d > 0 ? 3 : -5), cx + (d > 0 ? 6 : -2), T + 1, "J"); } }
  // the grey shawl: over both shoulders and down to a point
  if (fit.shawl) for (let k = 0; k < 7; k++) { const in_ = Math.max(0, k - 3) * 2; H(cx - tw - 1 + in_, cx + tw + 2 - in_, T + k, k === 0 ? "m" : "M"); P(cx - tw - 1 + in_, T + k, "m"); P(cx + tw + 2 - in_, T + k, "m"); }
  // one leg stretched out to the water
  if (p.legs === "toe") { for (let i = 0; i <= 6; i++) { const x = CX + 2 + i, y = legTop + Math.floor(i / 2); P(x, y, "s"); P(x + 1, y, "s"); P(x, y - 1, "s"); } H(CX + 8, CX + 10, 25, "S"); }
  if (white && !drop) { H(cx - tw + 1, cx - tw + 3, T, "n"); H(cx + tw - 2, cx + tw, T, "n"); P(cx - tw, T, "N"); P(cx + tw + 1, T, "N"); }
  // arms
  const sleeve = fit.blanket ? fit.blanket : fit.shawl ? "M" : coat || "s";
  const edge = fit.shawl ? "m" : coat ? shade : fit.blanket ? fit.stripe : "S";
  const line = (a, b, cells) => { const n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), 1); for (let i = 0; i <= n; i++) cells.push([Math.round(a[0] + ((b[0] - a[0]) * i) / n), Math.round(a[1] + ((b[1] - a[1]) * i) / n), Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1])]); };
  const arm = (side) => {
    const h = p[side], v = p[side + "v"], sx = side === "f" ? cx + tw - 1 : cx - tw + 2;
    const sh = [sx, T + 1], long = B.long && !v && h === REST[side] ? 1 : 0;
    const rest = !v && h === REST[side];
    const brimY = p.brim && h[1] < 0 ? (B.child ? -5 : -7) : null;
    const hand = [rest ? cx + (side === "f" ? tw + 1 : -tw - 1) : cx + h[0], T + (brimY != null ? brimY : Math.min(h[1], B.child && h[1] < -6 ? -7 : h[1])) + long - (rest && B.child ? 1 : 0)];
    const cells = [];
    if (v) { const e = [cx + v[0], T + v[1]]; line(sh, e, cells); line(e, hand, cells); } else line(sh, hand, cells);
    const two = cells.flatMap(([x, y, flat]) => (flat ? [[x, y], [x, y + 1]] : [[x, y], [x + (side === "f" ? 1 : -1), y]]));
    if (fit.blanket && !p.tip) return; // wrapped: the arms are inside
    for (const [x, y] of two) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (g[y + dy] && g[y + dy][x + dx] && g[y + dy][x + dx] !== "." && !two.some(([a, b]) => a === x + dx && b === y + dy)) P(x + dx, y + dy, edge);
    for (const [x, y] of two) P(x, y, sleeve);
    H(hand[0], hand[0] + 1, hand[1], "s"); H(hand[0], hand[0] + 1, hand[1] + 1, "s");
    if (p.tip && side === "f") { P(hand[0], hand[1] - 1, "s"); P(hand[0], hand[1] - 2, "s"); }
  };
  if (!p.over) { arm("b"); arm("f"); }
  // the head
  const [hx0, hy0] = p.head || [0, 0];
  const hx = cx + hx0 + (drop ? 2 : 0), y0 = hT + hy0 + drop + sink, e = y0 + (B.child ? 3 : 3) - (p.up ? 1 : 0);
  if (hood) for (let y = y0 - 1; y <= y0 + 7; y++) { const in_ = y === y0 - 1 ? 2 : y === y0 ? 1 : 0; H(hx - 4 + in_, hx + 4 - in_, y, coat); P(hx - 4 + in_, y, shade); P(hx + 4 - in_, y, shade); }
  for (let y = y0; y <= y0 + 7; y++) { const r = y === y0 || y === y0 + 7 ? 1 : 0; H(hx - 3 + r, hx + 3 - r, y, "s"); }
  const hr = B.hair;
  if (B.bald) { P(hx - 3, y0 + 2, hr); H(hx - 3, hx - 2, y0 + 3, hr); P(hx - 3, y0 + 4, hr); P(hx + 3, y0 + 2, hr); P(hx + 3, y0 + 3, hr); }
  else {
    H(hx - 2, hx + 2, y0, hr); H(hx - 3, hx + 3, y0 + 1, hr); P(hx - 3, y0 + 2, hr); P(hx - 3, y0 + 3, hr); P(hx - 2, y0 + 2, hr);
    if (B.curls) { H(hx - 4, hx - 3, y0 + 2, hr); P(hx - 4, y0 + 4, hr); P(hx - 3, y0 + 5, hr); P(hx + 4, y0 + 2, hr); P(hx + 3, y0 + 3, hr); P(hx - 1, y0 - 1, hr); P(hx + 2, y0 - 1, hr); P(hx - 4, y0 + 1, hr); P(hx + 4, y0, hr); }
    if (B.bun) { H(hx - 4, hx - 2, y0 - 1, hr); H(hx - 4, hx - 3, y0, hr); P(hx - 3, y0 - 2, hr); P(hx + 3, y0 + 2, hr); }
  }
  // the face: two eyes, a mouth
  if (p.shut === true) { P(hx - 1, e, "S"); P(hx + 2, e, "S"); } else { P(hx - 1, e, "k"); P(hx + 2, e, "k"); }
  const my = y0 + 6 - (p.up ? 1 : 0);
  H(hx, hx + 1, my, "d");
  if (B.tache) { H(hx - 2, hx + 3, my - 1, "m"); P(hx - 2, my, "m"); P(hx + 3, my, "m"); P(hx - 3, my + 1, "M"); P(hx + 4, my + 1, "M"); }
  if (B.beard) { H(hx - 2, hx + 2, y0 + 7, hr); P(hx - 3, y0 + 5, hr); P(hx - 3, y0 + 6, hr); H(hx - 3, hx - 1, my, hr); H(hx + 2, hx + 3, my, hr); P(hx + 3, my - 1, hr); }
  if (B.glasses) {
    if (fit.fogged) { H(hx - 2, hx - 1, e, "n"); H(hx + 1, hx + 2, e, "n"); H(hx - 2, hx - 1, e + 1, "n"); H(hx + 1, hx + 2, e + 1, "n"); P(hx, e, "M"); P(hx + 3, e, "M"); }
    else { P(hx - 2, e, "M"); P(hx, e, "M"); P(hx + 1, e, "M"); P(hx + 3, e, "M"); H(hx - 2, hx - 1, e + 1, "M"); H(hx + 1, hx + 3, e + 1, "M"); }
  }
  if (fit.cap) { H(hx - 2, hx + 2, y0 - 1, "u"); H(hx - 3, hx + 3, y0, "u"); H(hx - 4, hx + 3, y0 + 1, "K"); P(hx, y0 - 2, "v"); }
  if (fit.hat) {
    const br = B.child ? e - 2 : y0 + 1;
    for (let y = br - 3; y < br; y++) H(hx - 3 + (y === br - 3 ? 1 : 0), hx + 3 - (y === br - 3 ? 1 : 0), y, y === br - 1 ? "H" : "h");
    H(hx - 5, hx + 5, br, "h");
    // pulled down over her ears
    if (fit.low) for (let y = br + 1; y <= br + 4; y++) { H(hx - 5, hx - 4, y, "h"); H(hx + 4, hx + 5, y, "h"); }
    if (wx === "snow") { H(hx - 2, hx + 2, br - 3, "n"); P(hx - 5, br, "N"); H(hx - 5, hx - 4, br - 1, "n"); H(hx + 4, hx + 5, br - 1, "n"); }
    if (wx === "rain") { P(hx - 5, br + 1, "v"); P(hx + 5, br + 2, "v"); P(hx + 5, br + 1, "v"); }
  } else if (white) { H(hx - 2, hx + 2, y0 - (B.bun ? 0 : 1), "n"); P(hx - 3, y0, "N"); P(hx + 3, y0, "N"); }
  if (fit.blanket && fit.nose) { for (let y = e + 2; y <= T; y++) { H(hx - 4, hx + 4, y, y % 3 === 0 ? fit.stripe : fit.blanket); } }
  if (p.wade) { for (let y = p.wade; y < FH; y++) H(0, FW - 1, y, "."); H(cx - 4, cx + 4, T, "s"); H(cx - 4, cx + 4, T + 1, "s"); H(cx - tw, cx + tw, T + 2, suit || "s"); H(cx - tw - 1, cx + tw + 1, p.wade, "P"); }
  if (p.over) { arm("b"); arm("f"); }
  // a hand laid over an eye: two fingers wide, with a shaded edge
  if (p.shut) for (const x of p.shut === 1 ? [hx - 2] : [hx - 2, hx + 1]) { H(x, x + 2, e - 1, "S"); H(x, x + 2, e, "s"); P(x + 1, e, "S"); H(x, x + 2, e + 1, "s"); H(x, x + 2, e + 2, "S"); }
  if (p.swim) for (let y = 21; y < FH; y++) H(0, FW - 1, y, ".");
  if (p.tilt) for (let y = 0; y < legTop; y++) g[y] = [...Array(Math.round(((legTop - y) * p.tilt) / 15)).fill("."), ...g[y]].slice(0, FW);
  return out(g);
}
// one sheet for a person in one dress and one weather, made on first use
const FITS = {};
function sheetOf(who, fit, wx) {
  const key = `${who}_${fit.base}${fit.hat ? "h" : ""}${fit.low ? "l" : ""}${fit.cap ? "c" : ""}${fit.shawl ? "s" : ""}${fit.hem ? "m" : ""}${fit.blanket ? "b" + fit.blanket : ""}${fit.wet ? "w" : ""}${fit.nose ? "n" : ""}${fit.fogged ? "f" : ""}_${wx}`;
  if (!FITS[key]) {
    let frames = null;
    const defs = { s: { pal: BG_PAL, get frames() { return frames || (frames = PNAMES.map((n) => body(who, fit, wx, POSES[n]))); } } };
    FITS[key] = { def: defs.s, art: lazyArt(defs) };
  }
  return FITS[key].art().s;
}
const WXS = ["", "rain", "snow", "hot", "windF", "windB"];
const BL = (c, stripe) => ({ base: "swim", blanket: c, stripe });
const DRESS = {
  grandfather: { coatHat: { base: "coat", hat: true }, coat: { base: "coat" }, indoor: { base: "indoor" } },
  girl: { coat: { base: "coat" }, coatHat: { base: "coat", hat: true }, coatLow: { base: "coat", hat: true, low: true }, indoor: { base: "indoor" }, indoorHat: { base: "indoor", hat: true }, indoorLow: { base: "indoor", hat: true, low: true }, gown: { base: "gown" }, nightCoat: { base: "coat", hem: true } },
  sister: { swim: { base: "swim" }, coat: { base: "coat" }, wrap: BL("R", "Y") },
  broad: { swim: { base: "swim" }, wrap: BL("u", "n") },
  thin: { swim: { base: "swim" }, coat: { base: "coat" }, coatCap: { base: "coat", cap: true }, wrap: { ...BL("Y", "O"), nose: true, fogged: true }, wrapClear: { ...BL("Y", "O"), nose: true } },
  grandmother: { coat: { base: "coat" }, indoor: { base: "indoor" }, shawl: { base: "indoor", shawl: true } },
};
// every dress in every weather it can be drawn in, for the art checks
const ART_PEOPLE = {};
for (const [who, list] of Object.entries(DRESS)) for (const [k, fit] of Object.entries(list)) for (const wx of WXS) {
  if (wx && fit.base !== "coat" && !(wx === "rain" && fit.blanket)) continue;
  const f = wx === "rain" && fit.blanket ? { ...fit, wet: true } : fit;
  let frames = null;
  ART_PEOPLE[`${who}_${k}_${wx || "dry"}`] = { pal: BG_PAL, get frames() { return frames || (frames = PNAMES.map((n) => body(who, f, wx, POSES[n]))); } };
}

// ---- art: things
const art = (w, h, draw) => { const g = grid(w, h); draw(...pen(g), g); return out(g); };
// The cross: small and plain, of wood or of ice
const crossRows = (main, lit, dark) => art(6, 7, (P, H, V) => { V(2, 0, 6, lit); V(3, 0, 6, main); H(0, 5, 1, lit); H(0, 5, 2, dark); V(2, 1, 2, main); V(3, 3, 6, dark); });
// The bare thorn tree, bent: -1, 0, 1 and two trembling
function treeRows(bend, shake = 0) {
  const g = grid(52, 35), [P] = pen(g); // eight cells of room to each side for the bent crown
  const sh = (x, y) => Math.round(8 + x + bend * 9 * ((34 - y) / 34) + (y < 16 ? shake : 0));
  const br = (x0, y0, x1, y1, th = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) { const y = Math.round(y0 + ((y1 - y0) * i) / n), x = sh(x0 + ((x1 - x0) * i) / n, y); for (let t = 0; t < th; t++) P(x + t, y, t ? "T" : "a"); } };
  br(17, 34, 17, 20, 3); br(17, 20, 18, 12, 2); br(18, 12, 17, 3); br(17, 22, 8, 15, 2); br(8, 15, 3, 14); br(8, 15, 7, 7); br(18, 18, 27, 13, 2); br(27, 13, 33, 14); br(27, 13, 29, 5); br(18, 12, 12, 6); br(18, 9, 24, 3); br(12, 6, 8, 2); br(12, 6, 13, 1);
  br(5, 14, 3, 10); br(30, 14, 33, 9); br(23, 15, 24, 9); br(12, 18, 11, 11); br(15, 34, 13, 34); br(20, 34, 22, 34);
  return out(g);
}
// A wind: two long curled lines that move together; what it carries. Frame 1 torn.
function windRows(carry, torn) {
  return art(44, 13, (P, H, V, g) => {
    const strand = (dy, from, to) => {
      for (let x = from; x <= to; x++) { const y = Math.round(dy + Math.sin(x / 5) * 1.6); if (torn && (x % 13) > 8) continue; P(x, y + (torn ? ((x / 13) | 0) % 2 * 2 - 1 : 0), "P"); P(x, y + 1 + (torn ? ((x / 13) | 0) % 2 * 2 - 1 : 0), "p"); }
    };
    const curl = (cx, cy) => { for (const [x, y] of [[0, 0], [1, 0], [2, 1], [3, 2], [2, 3], [1, 3], [0, 2], [1, 1.6]]) { P(cx + x, Math.round(cy + y), "P"); P(cx + x + 1, Math.round(cy + y), "p"); } };
    strand(3, 0, 38); strand(9, 5, 34); curl(38, 2); curl(34, 7);
    if (carry === "leaf") for (const [x, y] of [[6, 5], [15, 1], [21, 6], [29, 3], [12, 11], [26, 11]]) { H(x, x + 2, y, "a"); H(x + 1, x + 3, y + 1, "l"); }
    if (carry === "straw") for (const [x, y] of [[5, 6], [13, 0], [20, 5], [30, 2], [10, 11], [24, 12]]) { H(x, x + 1, y + 1, "Y"); H(x + 2, x + 3, y, "Y"); P(x + 4, y - 1, "t"); }
  });
}
const DUCK = (() => {
  // float, dip: on the water, no legs; up: the neck stretched up to somebody
  const make = (mode) => art(14, 13, (P, H, V) => {
    const sit = ["sit", "up", "float", "dip"].includes(mode), base = sit ? 11 : 10;
    H(2, 9, base - 3, "b"); H(1, 10, base - 2, "b"); H(2, 10, base - 1, "l"); H(3, 9, base, "l"); P(0, base - 4, "a"); P(1, base - 3, "a");
    if (!sit) { P(5, 11, "O"); P(8, 11, "O"); H(5, 6, 12, "O"); H(8, 9, 12, "O"); }
    const [hx, hy] = mode === "peck" || mode === "dip" ? [10, base - 2] : mode === "up" ? [7, 2] : [8, base - 7];
    H(hx, hx + 2, hy, "a"); H(hx, hx + 3, hy + 1, "a"); P(hx + 2, hy + 1, "k"); H(hx + 3, hx + 4, hy + 2, "O"); H(hx, hx + 1, hy + 2, "w"); H(hx, hx + 1, hy + 3, "b");
    if (mode === "up") { V(7, 6, base - 3, "b"); V(8, 6, base - 3, "a"); }
    H(3, 7, base - 2, "a");
    if (mode === "float" || mode === "dip") { H(0, 11, base + 1, "P"); H(2, 4, base, "n"); }
    if (mode === "dip") { H(11, 13, base + 1, "n"); P(12, base, "n"); }
  });
  return ["stand", "walk", "peck", "sit", "up", "float", "dip"].map((m) => make(m === "walk" ? "stand" : m));
})();
const HARE = [0, 1, 2, 3].map((f) => art(16, 17, (P, H, V) => {
  for (let y = 10; y <= 15; y++) H(y === 10 ? 3 : 2, y > 12 ? 11 : 10, y, "l"); H(1, 2, 12, "n"); H(3, 6, 16, "b"); H(9, 11, 16, "b");
  for (let y = 6; y <= 10; y++) H(7, 12, y, "l"); P(10, 7, "k"); P(12, 8, "a"); H(10, 11, 10, "w");
  const ear = (x, lean) => { for (let j = 0; j < 6; j++) { const xx = x + Math.round((lean * (j * j)) / 8); H(xx, xx + 1, 5 - j, "l"); P(xx + 1, 5 - j, "s"); } };
  if (f === 3) { H(6, 12, 5, "l"); H(5, 6, 6, "l"); V(5, 6, 12, "l"); V(6, 6, 12, "s"); H(12, 13, 6, "l"); V(14, 6, 12, "l"); V(13, 6, 12, "s"); H(3, 6, 8, "a"); H(3, 7, 9, "b"); H(3, 7, 10, "b"); H(13, 15, 8, "a"); H(12, 15, 9, "b"); H(12, 15, 10, "b"); H(7, 9, 14, "b"); H(10, 12, 14, "b"); }
  else { const lean = f === 1 ? -1 : f === 2 ? 1 : 0; ear(7, lean); ear(11, lean); V(9, 13, 15, "b"); }
}));
const CAP = [art(11, 4, (P, H) => { H(3, 7, 0, "u"); H(1, 9, 1, "u"); H(0, 10, 2, "u"); H(0, 10, 3, "K"); P(5, 0, "v"); })];
const HAT = [art(11, 4, (P, H) => { H(3, 7, 0, "h"); H(2, 8, 1, "h"); H(2, 8, 2, "H"); H(0, 10, 3, "h"); })];
const BOTTLE = [art(5, 8, (P, H, V) => { H(1, 3, 0, "T"); V(2, 1, 1, "P"); for (let y = 2; y < 8; y++) { P(0, y, "p"); P(4, y, "p"); H(1, 3, y, y < 4 ? "i" : "v"); } P(1, 5, "n"); H(1, 3, 7, "p"); })];
// what is left over her arm: yellow; blue and yellow; all three; the blue alone
const BLANKETS = [["Y"], ["u", "Y"], ["R", "u", "Y"], ["u"]].map((left) => art(9, 9, (P, H) => { left.forEach((c, i) => { const y = 6 - i * 3; H(0, 8, y, c); H(0, 8, y + 1, c); H(0, 8, y + 2, c === "R" ? "Q" : c === "u" ? "K" : "O"); }); }));
const PUFF = [art(6, 4, (P, H) => { H(1, 4, 0, "N"); P(0, 1, "N"); H(1, 4, 1, "n"); P(5, 1, "N"); P(0, 2, "N"); H(1, 4, 2, "i"); P(5, 2, "N"); H(1, 4, 3, "N"); })];
const STEAM = [art(5, 8, (P) => { for (const [x, y] of [[2, 7], [1, 6], [1, 5], [2, 4], [3, 3], [3, 2], [2, 1], [2, 0]]) { P(x, y, "n"); P(x + 1, y, "N"); } })];
// a drop off a hat's brim, in rain
const DRIP = [art(3, 5, (P) => { P(1, 0, "u"); P(1, 1, "u"); P(0, 2, "u"); P(1, 2, "n"); P(2, 2, "u"); P(0, 3, "u"); P(1, 3, "u"); P(2, 3, "u"); P(1, 4, "u"); })];
const BRANCH = [art(14, 9, (P, H) => { H(4, 13, 7, "a"); H(7, 13, 8, "a"); H(3, 6, 6, "a"); H(1, 3, 5, "a"); P(0, 4, "a"); P(6, 5, "a"); P(7, 4, "a"); P(7, 3, "a"); P(2, 3, "a"); P(2, 4, "a"); H(9, 10, 6, "a"); P(10, 5, "a"); P(11, 4, "a"); })];

// a small brown leaf with its stalk; a pale straw, one thin slanting line
const STRAWLEAF = [art(8, 5, (P, H) => { H(2, 3, 2, "l"); H(1, 4, 3, "b"); H(2, 3, 4, "a"); P(5, 4, "a"); }), art(8, 5, (P) => { for (let i = 0; i < 8; i++) { const y = 3 - (i >> 1); P(i, y, "f"); P(i, y + 1, "t"); } })];
const ASH = [art(2, 2, (P) => { P(0, 0, "m"); P(1, 1, "M"); })];
// a pinch: a few grey pixels
const HEAP = [art(4, 2, (P, H) => { P(1, 0, "m"); P(3, 0, "M"); H(0, 2, 1, "m"); })];
const TIN = [art(5, 4, (P, H) => { H(1, 3, 0, "H"); H(0, 4, 1, "m"); H(0, 4, 2, "T"); H(1, 3, 3, "a"); })];
const STOOL = [art(10, 6, (P, H, V) => { H(0, 9, 0, "t"); H(0, 9, 1, "T"); V(1, 2, 5, "T"); V(8, 2, 5, "T"); H(2, 7, 3, "a"); })];
const SHELF = [art(14, 3, (P, H, V) => { H(0, 13, 0, "t"); H(0, 13, 1, "T"); P(1, 2, "a"); P(12, 2, "a"); })];
const WINDOW = [0, 1].map((night) => art(22, 22, (P, H, V) => { for (let y = 0; y < 22; y++) H(0, 21, y, y < 2 || y > 19 ? "T" : night ? "K" : "g"); V(0, 0, 21, "T"); V(1, 0, 21, "t"); V(20, 0, 21, "t"); V(21, 0, 21, "T"); V(10, 2, 19, "T"); H(2, 19, 10, "T"); H(0, 21, 21, "a"); }));
const WATER = [0, 1, 2, 3].map((f) => art(16, 9, (P, H) => {
  for (let y = 1; y < 9; y++) H(0, 15, y, y < 5 ? "q" : "p");
  const wave = f > 1;
  for (let x = 0; x < 16; x++) { const u = (x + (f % 2) * (wave ? 4 : 2)) % 8; if (wave) { if (u < 3) { P(x, 0, "P"); P(x, 1, "n"); } else P(x, 1, u < 5 ? "P" : "q"); } else P(x, 0, "P"); }
  const o = (f % 2) * 3; H(2 + o, 5 + o, 3, "P"); H(9 + o, 11 + o, 6, "v");
}));
// the end of the grandmother's scarf in a wind: it climbs and waves
const SCARF = [0, 1, 2].map((f) => art(9, 8, (P) => {
  for (let i = 0; i < 9; i++) { const y = 5 - Math.min(3, i >> 1) + Math.round(Math.sin(((i - f * 2.33) * Math.PI) / 3.5) * Math.min(1, i / 3)); P(i, y, "J"); P(i, y + 1, i % 3 === 2 ? "O" : "J"); }
}));
const PLATE = [art(10, 3, (P, H) => { H(1, 7, 0, "i"); H(0, 9, 1, "i"); H(1, 8, 2, "z"); P(3, 1, "z"); })];
// a ring on the water: white, with a dark blue shadow under it
const RING = [art(13, 6, (P, H) => { for (const [dy, c] of [[1, "K"], [0, "n"]]) { H(4, 8, dy, c); H(2, 3, 1 + dy, c); H(9, 10, 1 + dy, c); P(1, 2 + dy, c); P(11, 2 + dy, c); H(2, 3, 3 + dy, c); H(9, 10, 3 + dy, c); H(4, 8, 4 + dy, c); } })];
const PUDDLE = [0, 1].map((ice) => art(26, 6, (P, H) => { const c = ice ? "i" : "q", e = ice ? "z" : "p"; H(7, 18, 0, e); H(3, 22, 1, c); H(1, 24, 2, c); H(0, 25, 3, c); H(2, 23, 4, c); H(6, 19, 5, e); P(1, 2, e); P(24, 2, e); H(6, 12, 2, ice ? "n" : "v"); H(15, 19, 4, ice ? "n" : "P"); }));
const ITEMS = {
  wood: { frames: [crossRows("T", "t", "a")], pal: BG_PAL },
  ice: { frames: [crossRows("i", "n", "z")], pal: BG_PAL },
  tree: { frames: [treeRows(0), treeRows(-1), treeRows(1), treeRows(0, 1), treeRows(1, 1)], pal: BG_PAL },
  windLeaf: { frames: [windRows("leaf"), windRows("leaf", 1)], pal: BG_PAL, ring: false },
  windStraw: { frames: [windRows("straw"), windRows("straw", 1)], pal: BG_PAL, ring: false },
  wind: { frames: [windRows(), windRows(null, 1)], pal: BG_PAL, ring: false },
  duck: { frames: DUCK, pal: BG_PAL }, hare: { frames: HARE, pal: BG_PAL }, cap: { frames: CAP, pal: BG_PAL }, hat: { frames: HAT, pal: BG_PAL },
  drip: { frames: DRIP, pal: BG_PAL, ring: false }, bottle: { frames: BOTTLE, pal: BG_PAL }, load: { frames: BLANKETS, pal: BG_PAL }, scarf: { frames: SCARF, pal: BG_PAL }, puff: { frames: PUFF, pal: BG_PAL, ring: false }, steam: { frames: STEAM, pal: BG_PAL, ring: false },
  branch: { frames: BRANCH, pal: BG_PAL, ring: false }, bits: { frames: STRAWLEAF, pal: BG_PAL, ring: false }, ash: { frames: ASH, pal: BG_PAL, ring: false }, heap: { frames: HEAP, pal: BG_PAL, ring: false },
  tin: { frames: TIN, pal: BG_PAL }, stool: { frames: STOOL, pal: BG_PAL }, shelf: { frames: SHELF, pal: BG_PAL }, window: { frames: WINDOW, pal: BG_PAL },
  water: { frames: WATER, pal: BG_PAL, ring: false }, plate: { frames: PLATE, pal: BG_PAL }, rings: { frames: RING, pal: BG_PAL, ring: false }, puddle: { frames: PUDDLE, pal: BG_PAL },
};
const things = lazyArt(ITEMS);
const ART = { ...ITEMS, ...ART_PEOPLE };

// ---- the story: which scene plays, and what the weather changes
const TABLE = {
  lead: { small: ["hare"], dawn: ["climb"], morning: ["winds"], afternoon: ["hat", "winds"], dusk: ["down"], night: ["house"] },
  day: { small: ["heavens"], dawn: ["bank"], morning: ["swim", "blankets"], afternoon: ["water", "ash"], dusk: ["trodden"], night: ["shelf"] },
};
const cellOf = (ctx) => (ctx.phase === "night" && ctx.rising ? "small" : ctx.phase || "morning");
// the last light of a day without a night: dusk plays its own first, the night's later
const isLast = (ctx) => ctx.phase === "dusk" && ctx.lastPhase === "dusk";
function sceneOf(ctx) {
  const t = TABLE[ctx.part === "lead" ? "lead" : "day"];
  return isLast(ctx) ? [t.dusk[0], t.night[0]] : t[cellOf(ctx)];
}
// the n-th sequence (from 0) of this part of the day
function planOf(ctx, n = 0) {
  const list = sceneOf(ctx);
  return { scene: isLast(ctx) ? list[Math.min(n, 1)] : list[n % list.length] };
}
function weatherOf(ctx) {
  const f = ctx.family, rain = f === "rain" || f === "storm" || f === "exceptional", storm = f === "storm" || f === "exceptional";
  const windy = /^windy/.test(ctx.condition || ""), hot = ctx.temperature != null ? ctx.temperature >= 25 : ctx.band === "hot";
  const snow = f === "snow", freezing = ctx.band === "freezing";
  return {
    rain, storm, snow, freezing, fog: f === "fog", hot, oneWins: windy || storm, windy: windy || storm,
    ice: snow || freezing, breath: freezing && !hot, steam: !hot,
    wx: hot ? "hot" : snow ? "snow" : rain ? "rain" : windy ? "wind" : "",
  };
}

// ---- the stage
const DEPTH = 16, BANK = 18; // the water's depth and the bank's height, px
const NEED = 182;
// the card the scene stands on (kept for the window), or null: the screen's bottom
function cardFor(run) {
  const st = run.bg || (run.bg = {});
  const cards = DECOR.forPass(run.owner);
  let c = st.el && cards.find((q) => q.el === st.el);
  if (!c) {
    const fit = cards.filter((q) => q.r - q.l >= NEED && q.room >= 92), wide = fit.filter((q) => q.r - q.l >= 300);
    const list = wide.length ? wide : fit;
    c = list.length ? pickCard(list, NEED, { own: ownCard(run), tall: 96, spot: { w: NEED, up: 92 }, rnd: () => 0 }) || list[0] : null;
    if (c) st.el = c.el;
  }
  return c || null;
}
// One sequence's stage: places are px along the card (x) and above its edge (y)
function stageOf(run, C, ctx, c) {
  const W = weatherOf(ctx), L = c ? Math.min(c.r - c.l, 460) : innerWidth, X0 = c ? c.l : 0;
  const base = c ? c.top - (c.cap ? 2 : 0) : innerHeight - 3;
  const S = things(), wide = L >= 300;
  const ok = () => !C.halted && !run.dead;
  const G = { run, C, ctx, W, S, L, X0, base, wide, c, ok, figs: [] };
  G.wait = async (ms) => { if (!(await C.wait(ms))) throw STOP; };
  const fade = (el, from, to, ms = 500) => run.fx(el, [{ opacity: from }, { opacity: to }], { duration: ms, fill: "forwards" });
  G.fade = (a, from, to, ms) => fade(a.el, from, to, ms);
  // a box of the scene's own (scenery): x, the y of its foot above the edge
  G.box = (name, x, y, w, h, z, html, ms = 500) => {
    const el = document.createElement("div");
    el.className = "a";
    el.dataset.sfActor = name;
    el.dataset[c ? "sfTied" : "sfFixed"] = "";
    const at = (xx, yy) => `translate(${Math.round(X0 + xx)}px,${Math.round(base - yy - h)}px)`;
    el.style.cssText = `width:${Math.round(w)}px;height:${Math.round(h)}px;z-index:${z};transform:${at(x, y)}`;
    el.innerHTML = html;
    run.stage.appendChild(el);
    const b = { el, walk: [], at, x, y, w, h };
    C.actors.push(b);
    if (ms) fade(el, 0, 1, ms);
    return b;
  };
  G.pic = (name, sp, x, y, z, f = 0, o = {}) => {
    const b = G.box(name, x - sp.w / 2, y, sp.w, sp.h, z, frameHtml(sp, f, 0, 0, o), o.ms != null ? o.ms : 500);
    b.sp = sp;
    b.el.dataset.f = f;
    b.set = (k) => { if (ok()) { setFrame(b.el, sp, k); b.el.dataset.f = k; } };
    b.to = (xx, yy, ms, easing) => C.move(b.el, [{ transform: b.el.style.transform }, { transform: b.at(xx - sp.w / 2, yy) }], ms, easing);
    return b;
  };
  // (not mirrored with her: the wind blows one way whichever way she faces)
  const flying = (a) => {
    a.el.insertAdjacentHTML("beforeend", frameHtml(S.scarf, 0, 30, 14, { attrs: `data-look="scarf"` }));
    const box = a.el.lastElementChild;
    (async () => { for (let k = 1; ok() && !C.done; k++) { if (!(await C.wait(220))) return; setFrame(box, S.scarf, k % 3); box.dataset.f = k % 3; } })().catch(() => {});
  };
  // in the river nothing shows under its lower edge: a lane below the card's edge is cut off
  const cut = (y) => (y < -0.5 ? `inset(-40px -40px ${Math.round(-y)}px -40px)` : "none");
  // ---- people
  const wxOf = (a, fit, dir) => {
    const w = W.wx;
    // the coats go with the tree (a.gust: the side on the screen it bends to)
    if (a.gust && fit.base === "coat" && (w === "" || w === "wind")) return a.gust === dir ? "windF" : "windB";
    if (fit.base !== "coat" && !(w === "rain" && fit.blanket)) return "";
    return w === "wind" ? (dir > 0 ? "windF" : "windB") : w;
  };
  const sheet = (a, dir) => {
    const fit = DRESS[a.who][a.dress], wx = wxOf(a, fit, dir);
    return sheetOf(a.who, wx === "rain" && fit.blanket ? { ...fit, wet: true } : fit, wx === "rain" && fit.blanket ? "" : wx);
  };
  // a person: feet at (x, y)
  G.person = (who, dress, x, y = 0, o = {}) => {
    const probe = { who, dress };
    const a = C.actor(sheet(probe, o.d || 1), who, { speed: o.speed || 30, cycle: o.cycle || 640 });
    a.el.dataset.dress = dress;
    Object.assign(a, probe, { sx: x, sy: y, style: o.style || "w", pose: "stand" });
    a.el.style.zIndex = o.z != null ? o.z : 3;
    C.place(a, X0 + x, base - y + (c ? 0 : 0), o.d || 1);
    G.pose(a, o.pose || "stand", o.d || 1);
    if (o.ms !== 0) fade(a.el, 0, 1, o.ms || 500);
    G.figs.push(a);
    if (who === "grandmother" && dress === "coat" && W.wx === "wind") flying(a);
    return a;
  };
  G.pose = (a, name, dir = a.d) => {
    if (!ok()) throw STOP;
    a.pose = a.el.dataset.pose = name;
    a.el.dataset.wx = wxOf(a, DRESS[a.who][a.dress], dir);
    C.swap(a, sheet(a, dir));
    C.pose(a, PI[name], dir);
  };
  G.dress = (a, dress) => { if (!ok()) throw STOP; a.dress = a.el.dataset.dress = dress; C.swap(a, sheet(a, a.d)); C.pose(a, PI[a.pose], a.d); };
  // walk to x over the ground (a function of x, or level), in the walking style
  G.go = async (a, x, o = {}) => {
    const x0 = a.sx, y0 = a.sy, d = o.d || Math.sign(x - x0) || a.d, speed = o.speed || a.speed, ground = o.ground || (o.y != null ? (xx) => y0 + (o.y - y0) * ((xx - x0) / (x - x0 || 1)) : () => y0);
    const ms = Math.max(o.ms || (Math.hypot(x - x0, ground(x) - y0) / speed) * 1000, 60), style = o.style || a.style;
    if (!ok()) throw STOP;
    C.swap(a, sheet(a, d));
    a.pose = a.el.dataset.pose = o.pose || style + "0";
    C.cycle(a, o.pose ? PI[o.pose] : PI[style + "0"], o.pose ? 1 : 4, a.cycle, d);
    const kf = Array.from({ length: 13 }, (_, i) => { const xx = x0 + ((x - x0) * i) / 12; return C.at(a, X0 + xx, base - ground(xx)); });
    a.el.style.clipPath = cut(Math.min(y0, ground(x)));
    a.sx = x; a.sy = ground(x); a.x = X0 + x; a.y = base - a.sy;
    if (!(await C.move(a.el, kf, ms))) throw STOP;
    a.el.style.clipPath = cut(a.sy);
    if (!o.on) G.pose(a, o.then || (style === "w" ? "stand" : style === "h" ? "hat" : style === "g" ? "hug" : style === "y" ? "ready" : style === "u" ? "look" : style === "b" ? "both" : style === "k" ? "k1" : "reach"), d);
  };
  // the place of a point of the figure: cells from its centre (towards where it faces) and rows from its top
  const lean = (p, row) => Math.round(((p.tilt || 0) * Math.max(0, 22 - row)) / 15);
  G.spot = (a, dx, row) => ({ x: a.sx + a.d * (dx + lean(POSES[a.pose], row)) * 2, y: a.sy + (FH - row) * 2 });
  // what was just put on the stage goes over the scenery and the people
  G.over = (z = 8) => { const el = run.stage.lastElementChild; if (el) el.style.zIndex = z; };
  G.head = (a) => { const B = WHO[a.who], p = POSES[a.pose]; return G.spot(a, (p.lean || 0) + (p.head ? p.head[0] : 0), (B.child ? 11 : 7) + (p.sink || 0) + (p.drop || 0) + (p.head ? p.head[1] : 0)); };
  // small rising marks: breath from the mouth, steam from bare shoulders
  G.air = () => {
    (async () => {
      let k = 0;
      while (ok() && !C.done) {
        for (const a of G.figs) {
          if (!ok() || !a.el.isConnected || !shown(a.el)) continue;
          const p = actorAt(a.el), B = WHO[a.who], P = POSES[a.pose] || POSES.stand;
          if (!p) continue;
          const sink = (P.sink || 0) * 2 + (P.drop || 0) * 2, fit = DRESS[a.who][a.dress];
          if (a.drips) rise(run, run.stage, S.drip, p.x - p.d * (k % 2 ? 12 : -12), p.y - 30, { dx: 0, up: -24, ms: 1000, op: 1 });
        if (W.rain && !a.indoor && fit.hat) rise(run, run.stage, S.drip, p.x + p.d * 14, p.y - p.h + (B.child ? 26 : 20) + sink, { dx: 0, up: -18, ms: 900, op: 1 });
        if (W.breath && !a.indoor) rise(run, run.stage, S.puff, p.x + p.d * (12 + 2 * lean(P, 10)), p.y - p.h + (B.child ? 40 : 34) + sink, { dx: p.d * 9, up: 9, ms: 1000, op: 0.95 });
          if (W.steam && (fit.base === "swim") && (fit.blanket ? k % 2 === 0 : true) && !(P.swim && !W.freezing)) {
            for (const s of W.freezing ? [-13, 13] : [k % 2 ? -13 : 13]) rise(run, run.stage, S.steam, p.x + s, p.y - p.h + 40 + sink, { dx: s / 3, up: 10, ms: 1500, op: 0.9 });
          }
        }
        k++;
        if (!(await C.wait(1100))) return;
      }
    })().catch(() => {});
  };
  return G;
}

// ---- scenery
const snowy = (G, plain) => (G.W.snow ? "#eef3fa" : plain);
// the bare hill, centred at hx; → its height at x
function hillOn(G, hx, hw, hh = 14) {
  const x0 = hx - hw / 2, at = (x) => { const u = (x - x0) / hw; return u > 0 && u < 1 ? hh * Math.sin(Math.PI * u) ** 1 : 0; };
  const pts = Array.from({ length: 25 }, (_, i) => { const x = (hw * i) / 24; return `${x.toFixed(1)},${(hh + 1 - at(x0 + x)).toFixed(1)}`; }).join(" ");
  const fog = G.W.fog ? "-webkit-mask-image:linear-gradient(#000 35%,transparent 90%);mask-image:linear-gradient(#000 35%,transparent 90%)" : "";
  G.box("hill", x0, -1, hw, hh + 2, 1, `<svg width="${hw}" height="${hh + 2}" style="display:block;${fog}"><polygon points="0,${hh + 2} ${pts} ${hw},${hh + 2}" fill="${snowy(G, "#9a8a5c")}" stroke="${G.W.snow ? "#9fb6d2" : "#5e5236"}" stroke-width="1.5"/></svg>`);
  return at;
}
const treeOn = (G, x, y, small) => G.pic("tree", G.S.tree, x, y - 3, 2, 0, small ? { style: "scale:.82;transform-origin:50% 100%;" } : {});
// the river from x = e to the card's end, the bank before it; → the ground at x
function riverOn(G, e, o = {}) {
  const { S, W, L } = G, end = o.end || L, slope = 20;
  const ground = (x) => (x <= e ? BANK : x >= e + slope ? 0 : BANK * (1 - (x - e) / slope));
  const bw = e + slope + 2, top = snowy(G, "#8a9a5a"), soil = W.snow ? "#dbe3ee" : "#8b6b47";
  G.box("bank", 0, -2, bw, BANK + 3, 1, `<svg width="${bw}" height="${BANK + 3}" style="display:block"><polygon points="0,1 ${e},1 ${e + slope},${BANK + 1} ${e + slope},${BANK + 3} 0,${BANK + 3}" fill="${soil}" stroke="#5a4530"/><polyline points="0,2 ${e},2 ${e + slope},${BANK + 2}" fill="none" stroke="${top}" stroke-width="3"/></svg>`);
  const wx = e + 4, ww = end - wx, wave = W.windy;
  const water = G.box("water", wx, -4, ww, DEPTH + 4, 5, `<div style="position:absolute;inset:0;overflow:hidden;opacity:.94;clip-path:polygon(${BANK - 3}px 0,100% 0,100% 100%,${slope - 4}px 100%)"><img alt="" style="display:none" src="${S.water.url}">${[0, 1].map((k) => `<div data-w="${k}" style="position:absolute;inset:0;background:url(${S.water.url}) repeat-x;background-size:${S.water.w * 4}px ${S.water.h}px;background-position:${-S.water.w * (k + (wave ? 2 : 0))}px 0;image-rendering:pixelated"></div>`).join("")}</div>`);
  const second = water.el.querySelector('[data-w="1"]');
  G.run.fx(second, [{ opacity: 0 }, { opacity: 0, offset: 0.49 }, { opacity: 1, offset: 0.5 }, { opacity: 1 }], { duration: wave ? 620 : 1700, iterations: Infinity });
  // (low, along the near edge: whoever walks in is under the water there; on a
  // small card only beyond the cross, where nobody goes in or stands)
  const plates = L >= 300 ? [e + 26, e + 62, L - 14].filter((x) => x <= L - 14) : [crossX(L) + 24, L - 10];
  if (W.ice) for (const x of plates) G.pic("ice", S.plate, x, -2, 5);
  // short waves with a height, running along the river
  if (wave) {
    const x0 = e + slope, n = Math.ceil((end - x0) / 16) + 1;
    const crests = G.box("waves", x0, DEPTH - 4, end - x0, 8, 5, `<div style="position:absolute;inset:0;overflow:hidden"><svg width="${n * 16}" height="8" style="display:block"><path d="M0 8V6${"q8 -8 16 0".repeat(n)}V8Z" fill="#5d86ad" stroke="#e8f2ff" stroke-width="1.5"/></svg></div>`);
    G.run.fx(crests.el.querySelector("svg"), [{ transform: "translateX(0px)" }, { transform: "translateX(-16px)" }], { duration: 650, iterations: Infinity });
  }
  // rings where the drops fall: they open and go
  if (W.rain) (async () => {
    for (let k = 0; G.ok() && !G.C.done; k++) {
      const ring = G.pic("rings", S.rings, wx + 30 + ((k * 0.618) % 1) * (ww - 44), 1 + ((k * 0.414) % 1) * (DEPTH - 6), 5, 0, { ms: 100 });
      G.run.fx(ring.el.firstChild, [{ transform: "scale(.3)", opacity: 1 }, { transform: "scale(1.5)", opacity: 0 }], { duration: 1200, fill: "forwards" }).finished.then(() => ring.el.remove(), () => {});
      if (!(await G.C.wait(220))) return;
    }
  })().catch(() => {});
  if (W.fog) G.box("fog", L - 130, -2, 130, 56, 7, `<div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(190,196,204,0),rgba(190,196,204,.75) 70%);-webkit-mask-image:linear-gradient(transparent,#000 40%);mask-image:linear-gradient(transparent,#000 40%)"></div>`);
  return ground;
}
// the cross: on the water, in its one place, never moved
const crossX = (L) => L - (L >= 300 ? 68 : 56);
function crossOn(G) {
  const c = G.pic("cross", G.W.ice ? G.S.ice : G.S.wood, crossX(G.L), 4, 7);
  c.el.dataset.made = G.W.ice ? "ice" : "wood";
  return c;
}
// footprints on the bank
function printsOn(G, x0, x1) {
  const deep = G.W.snow, w = x1 - x0;
  const marks = Array.from({ length: Math.floor(w / 11) }, (_, i) => `<i style="position:absolute;left:${i * 11 + (i % 3)}px;top:${i % 2 ? 0 : deep ? 4 : 3}px;width:${deep ? 7 : 6}px;height:${deep ? 4 : 3}px;border-radius:50%;background:${deep ? "#8aa2c2" : "#4e3820"}"></i>`).join("");
  G.box("prints", x0, BANK - (deep ? 6 : 5), w, 8, 2, marks);
}
// the room: a tint, a window with a branch outside, a shelf, a stool, the lamp
function roomOn(G, night, lamp = true) {
  const { S, L } = G, rw = Math.min(L - 4, 196), x = Math.max(2, (L - rw) / 2), wx = x + rw * 0.5;
  G.box("room", x, -1, rw, 84, 1, `<div style="position:absolute;inset:0;border-radius:6px 6px 0 0;background:${night ? "rgba(28,28,62,.45)" : "rgba(150,100,56,.34)"};border:2px solid rgba(90,62,40,.7);border-bottom:3px solid #5a3e28"></div>${lamp ? steadyGlowHtml(90, 16, 30, { opacity: 0.8 }) : ""}${lamp ? '<i style="position:absolute;left:11px;top:14px;width:10px;height:3px;background:#5a3e28"></i><i style="position:absolute;left:12px;top:17px;width:8px;height:9px;border-radius:3px;background:#ffd86b;border:1px solid #7a5a20"></i>' : ""}`);
  G.pic("window", S.window, wx, 22, 2, night);
  const branch = G.pic("branch", S.branch, wx + 6, 42, 2);
  const stool = G.pic("stool", S.stool, wx - 28, 0, 2);
  G.pic("shelf", S.shelf, wx + 46, 32, 2);
  return { x, rw, wx, stoolX: wx - 28, stoolH: S.stool.h - 3, shelfX: wx + 46, shelfY: 37, branch, stool };
}
// a thing falling or flying in a low arc, then gone (or kept)
const toss = (G, sp, f, from, to, lift, ms, o) => G.C.toss(sp, f, { x: G.X0 + from.x, y: G.base - from.y }, { x: G.X0 + to.x, y: G.base - to.y }, lift, ms, o);
const hopSame = async (G, a, px = 9) => { if (!(await G.C.move(a.el, [G.C.at(a, a.x, a.y), G.C.at(a, a.x, a.y - px), G.C.at(a, a.x, a.y)], 520, "ease-in-out"))) throw STOP; };
// up onto the stool, or down
const step = async (G, a, x, y) => { a.sx = x; a.sy = y; G.pose(a, "w0", Math.sign(G.X0 + x - a.x) || a.d); if (!(await G.C.jump(a, G.X0 + x, G.base - y, 8, PI.w0, 520))) throw STOP; G.pose(a, "stand"); };

// ---- the eve
// where the hill's things stand
function hillSet(G, tree = true, hx = G.wide ? G.L * 0.64 : G.L - 58, hw = G.wide ? Math.min(230, (G.L - hx) * 2 - 4) : 112) {
  const { wide } = G;
  const at = hillOn(G, hx, hw);
  const t = tree ? treeOn(G, hx + (wide ? 8 : 16), at(hx + (wide ? 8 : 16)), !wide) : null;
  const gx = hx - (wide ? 34 : 30);
  return { hx, hw, at, tree: t, gx, kx: gx - 32 };
}
async function hare(run, G) {
  const H = hillSet(G), x = H.hx - 34, h = G.pic("hare", G.S.hare, x, H.at(x) - 3, 4);

  await G.wait(1800);
  for (const [f, ms] of [[1, 1900], [0, 500], [2, 1900], [0, 500], [1, 1000]]) { h.set(f); H.tree.set(f === 1 ? 1 : f === 2 ? 2 : 0); await G.wait(ms); }
  h.set(3); H.tree.set(0);
  await G.wait(3800);
}
async function climb(run, G) {
  const H = hillSet(G), x0 = 40, speed = Math.max(14, (H.gx - x0) / 9);
  const old = G.person("grandfather", "coatHat", x0, H.at(x0), { style: "h", pose: "hat", speed, z: 4 });
  const girl = G.person("girl", "coat", x0 - 24, H.at(x0 - 24), { style: "r", pose: "reach", speed, z: 3 });
  G.air();
  await G.wait(800);
  await Promise.all([G.go(old, H.gx, { ground: H.at }), G.go(girl, H.gx - 24, { ground: H.at })]);
  await G.wait(1200);
  // he lets go for a moment: the hat lifts, and he catches it
  const top = G.head(old);
  G.dress(old, "coat");
  const hat = G.pic("hat", G.S.hat, top.x, top.y - 5, 6, 0, { ms: 0 });
  G.pose(old, "stand");
  await hat.to(top.x + 8, top.y + 12, 900, "ease-out");
  G.pose(old, "finger");
  await G.wait(350);
  await hat.to(top.x, top.y - 5, 600, "ease-in");
  G.pose(old, "both");
  G.dress(old, "coatHat");
  hat.el.remove();
  await G.wait(700);
  G.pose(old, "hat");
  await G.wait(3500);
}
async function winds(run, G) {
  const { W, S, L, wide } = G, H = hillSet(G);
  const old = G.person("grandfather", "coatHat", H.gx, H.at(H.gx), { z: 4 });
  const girl = G.person("girl", "coat", H.kx, H.at(H.kx), { z: 4 });
  G.air();
  await G.wait(900);
  G.pose(old, "finger"); await G.wait(1300);
  G.pose(girl, "finger"); await G.wait(3000);
  G.pose(old, "stand"); G.pose(girl, "stand");
  const lowY = 58, hiY = 74, w = 88;
  const wind = (name, sp, x, y, flip) => G.pic(name, sp, x, y, 6, 0, { flip, ms: 700 });
  const lowL = wind("windLeaf", S.windLeaf, w / 2, lowY, false), lowR = wind("windStraw", S.windStraw, L - w / 2, lowY - 4, true);
  const high = wide ? [wind("wind", S.wind, w / 2 - 6, hiY, false), wind("wind", S.wind, L - w / 2 + 6, hiY - 2, true)] : [];
  const meet = H.hx;
  if (wide) {
    const ms = 7000;
    lowL.to(w / 2 + (meet - w) * 0.55, lowY, ms).catch(() => {});
    lowR.to(L - w / 2 - (L - meet - w / 2) * 0.4, lowY - 4, ms).catch(() => {});
    high[0].to(meet - 70, hiY + 2, ms).catch(() => {});
    high[1].to(Math.min(L - w / 2, meet + 60), hiY - 4, ms).catch(() => {});
    for (const [t, d] of [[1, 1], [2, -1], [1, 1], [2, -1]]) { H.tree.set(t); old.gust = girl.gust = t === 1 ? -1 : 1; G.pose(old, "stand", -d); G.pose(girl, "stand", -d); await G.wait(1750); }
    high.forEach((h, i) => { h.set(1); h.to(h.x + (i ? 40 : -10) + h.w / 2, hiY + 14, 1800).catch(() => {}); G.fade(h, 1, 0, 1800); });
  }
  old.gust = girl.gust = 0;
  G.pose(old, "stand", -1); G.pose(girl, "stand", 1);
  H.tree.set(0);
  const at = [lowL.to(meet - w / 2 + 8, lowY, 2500), lowR.to(meet + w / 2 - 8, lowY - 4, 2500)];
  if (!(await at[0]) || !(await at[1])) return;
  G.pose(old, "reach", -1); G.pose(girl, "reach", 1);
  G.go(girl, H.gx - 27, { ground: H.at, pose: "reach", on: true, ms: 500 }).catch(() => {});
  for (let i = 0; i < 9; i++) {
    const d = i % 2 ? -5 : 5;
    lowL.to(meet - w / 2 + 8 + d, lowY, 600).catch(() => {});
    lowR.to(meet + w / 2 - 8 + d, lowY - 4, 600).catch(() => {});
    H.tree.set(i % 2 ? 0 : 3);
    await G.wait(650);
  }
  if (W.oneWins) {
    H.tree.set(2);
    old.gust = girl.gust = 1;
    G.pose(old, "reach", -1); G.pose(girl, "reach", 1);
    lowL.to(L - 20, lowY, 2600, "ease-in").catch(() => {});
    lowR.to(L + 70, lowY + 8, 2600, "ease-in").catch(() => {});
    G.fade(lowR, 1, 0, 2600);
    await G.wait(2600);
    H.tree.set(4); await G.wait(500);
    H.tree.set(2); await G.wait(4000);
    G.fade(lowL, 1, 0, 900);
    await G.wait(900);
  } else {
    H.tree.set(0);
    G.fade(lowL, 1, 0, 1600); G.fade(lowR, 1, 0, 1600);
    G.go(girl, H.kx, { ground: H.at, pose: "stand", on: true, ms: 600 }).catch(() => {});
    const bits = [], from = H.kx - 30, span = H.gx - H.kx + 62;
    // on his hat and shoulders, on her hair and shoulders: [x, height over the hill]
    const on = [[H.gx, 45], [H.gx - 10, 20], [H.gx + 10, 21], [H.kx, 31], [H.kx - 8, 14], [H.kx + 7, 15]];
    for (let i = 0; i < 20; i++) {
      // the others down on the hill, side by side
      const x = from + (((i - on.length) * 23) % span), to = i < on.length ? { x: on[i][0], y: H.at(on[i][0]) + on[i][1] } : { x, y: H.at(x) - 3 };
      bits.push(toss(G, S.bits, i % 2, { x: to.x + ((i * 13) % 31) - 15, y: 64 + ((i * 17) % 28) }, to, 3, 2200 + ((i * 431) % 2600), { keep: true }));
      G.over();
    }
    G.pose(old, "stand", -1);
    await G.wait(900);
    G.pose(old, "shrug"); G.pose(girl, "look");
    await G.wait(4200);
    const left = await Promise.all(bits);
    for (const el of left) if (el && el.isConnected) G.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    await G.wait(700);
  }
}
async function hat(run, G) {
  const { S, L, wide } = G, H = wide ? hillSet(G, true, L - 139, 270) : hillSet(G, true, L - 89, 170);
  const gx = wide ? L * 0.42 : L - 108, a0 = wide ? H.gx + 10 : L - 68, far = L - 24, left = Math.max(H.hx - H.hw / 2 - 2, gx - 74);
  const lift = (x) => H.at(x) + 2;
  const girl = G.person("girl", "coat", gx, 0, { z: 5 });
  const old = G.person("grandfather", "coatHat", a0, lift(a0), { z: 3, speed: 50 });
  G.air();
  await G.wait(1800);
  const h = G.head(old);
  // a wind: its curled end holds the hat, the rest streams behind (d: the way it blows)
  const wind = (name, x, y, d) => G.pic(name, S[name], x - d * 34, y - 10, 6, 0, { flip: d < 0, ms: 400 });
  let hp = null, air = null, way = 1;
  const ride = async (x, y, ms, easing) => (await Promise.all([hp.to(x, y, ms, easing), air.to(x - way * 34, y - 10, ms, easing)])).every(Boolean);
  // round and round where it is, until something else has happened
  const hover = async (x, y, until) => { let done = false; until.then(() => (done = true), () => (done = true)); for (let i = 0; !done && G.ok(); i++) if (!(await ride(x + (i % 2 ? 5 : -5), y + (i % 2 ? 6 : -4), 600, "ease-in-out"))) return; };
  const letGo = (w) => { w.set(1); G.fade(w, 1, 0, 900); };
  air = wind("wind", h.x - 46, h.y - 6, 1);
  H.tree.set(2);
  await air.to(h.x - 34, h.y - 16, 800, "ease-in");
  G.dress(old, "coat");
  hp = G.pic("hat", S.hat, h.x, h.y - 6, 7, 0, { ms: 0 });
  G.pose(old, "both");
  await ride(h.x + 4, h.y + 14, 600, "ease-out");
  await ride(far, 64, 1500, "ease-in-out");
  G.pose(girl, "look");
  await hover(far, 64, G.go(old, far - 22, { ground: lift, speed: 34, then: "reach", style: "r" }));
  await hover(far, 64, G.wait(700));
  // the other wind carries it back over his head
  letGo(air);
  way = -1;
  air = wind("windStraw", far, 64, -1);
  H.tree.set(1);
  const back = G.go(old, left + 24, { ground: lift, speed: 36, style: "r", then: "reach" });
  await ride(left + 10, 66, 2200, "ease-in-out");
  await hover(left + 10, 66, back);
  H.tree.set(0);
  await hover(left + 10, 66, G.wait(800));
  G.pose(girl, "look", -1);
  await hover(left + 10, 66, G.wait(1200));
  // the winds let go: it comes down on her head
  if (!(await ride(gx - 12, 68, 1200, "ease-out"))) return;
  letGo(air);
  G.pose(girl, "look", 1);
  const gh = G.head(girl);
  if (!(await hp.to(gx, gh.y - 5, 1500, "ease-in"))) return;
  G.dress(girl, "coatHat");
  G.pose(girl, "stand");
  hp.el.remove();
  await G.wait(1000);
  G.go(old, gx - 34, { ground: lift, speed: 30, then: "reach" }).then(() => G.pose(old, "reach", 1)).catch(() => {});
  await G.wait(2400);
  G.pose(old, "side", 1);
  await G.wait(1600);
  G.pose(old, "bald", 1);
  await G.wait(4200);
}
async function down(run, G) {
  const H = hillSet(G), end = 28, speed = Math.max(16, (H.gx - end) / 9);
  const girl = G.person("girl", "coatHat", H.gx - 24, H.at(H.gx - 24), { d: -1, speed, z: 4 });
  const old = G.person("grandfather", "coat", H.gx + 4, H.at(H.gx + 4), { d: -1, speed, z: 4 });
  G.air();
  await G.wait(1200);
  const mid = (H.gx - 24 + end + 24) / 2;
  await Promise.all([G.go(girl, mid, { ground: H.at }), G.go(old, mid + 28, { ground: H.at })]);
  G.pose(girl, "stand", 1);
  await G.wait(400);
  G.pose(girl, "finger", 1);
  H.tree.set(2); await G.wait(700); H.tree.set(0); await G.wait(700); H.tree.set(1); await G.wait(700); H.tree.set(0);
  await G.wait(700);
  G.pose(girl, "stand", -1);
  await Promise.all([G.go(girl, end, { ground: H.at }), G.go(old, end + 28, { ground: H.at })]);
  G.fade(girl, 1, 0, 800); G.fade(old, 1, 0, 800);
  await G.wait(1500);
}
async function house(run, G) {
  const R = roomOn(G, G.ctx.phase === "night" || G.ctx.lastPhase === "dusk" ? 1 : 0);
  const girl = G.person("girl", "indoorHat", R.stoolX, R.stoolH, { z: 4 });
  const old = G.person("grandfather", "indoor", R.stoolX - 40, 0, { z: 4 });
  girl.indoor = old.indoor = true;
  const swing = (async () => { let k = 0; while (G.ok() && !G.C.done) { G.run.fx(R.branch.el.firstChild, [{ transform: "rotate(0deg)" }, { transform: `rotate(${(k++ % 2 ? 1 : -1) * (G.W.windy ? 16 : 7)}deg)` }, { transform: "rotate(0deg)" }], { duration: 1100 }); if (!(await G.C.wait(1150))) return; } })();
  swing.catch(() => {});
  await G.wait(1500);
  G.pose(girl, "ear", 1);
  await G.wait(5000);
  G.pose(old, "wide", 1); await G.wait(2200);
  G.pose(old, "wideB", 1); await G.wait(2200);
  G.pose(old, "stand", 1); await G.wait(700);
  G.pose(girl, G.W.oneWins ? "point" : "shrug", G.W.oneWins ? -1 : 1);
  await G.wait(5000);
}

// ---- Epiphany
// the opened sky: a soft pale band among stars, nothing in it
function skyOn(G, wx) {
  const clear = G.ctx.family === "clear", w = 150, h = 40;
  const stars = clear ? Array.from({ length: 16 }, (_, i) => `<i style="position:absolute;left:${(i * 53) % (w - 6)}px;top:${(i * 29) % (h - 6)}px;width:${i % 3 ? 2 : 3}px;height:${i % 3 ? 2 : 3}px;background:#fff6c8;box-shadow:0 0 0 1px rgba(60,60,110,.8)"></i>`).join("") : "";
  const b = G.box("sky", wx - w / 2, 80, w, h, 1, `<div style="position:absolute;inset:0;border-radius:50%;background:radial-gradient(closest-side,${clear ? "rgba(46,48,100,.75) 40%" : "rgba(108,112,132,.6) 40%"},transparent)"></div>${stars}<div data-band style="position:absolute;left:10px;top:13px;width:${w - 20}px;height:14px;border-radius:50%;background:radial-gradient(closest-side,${clear ? "rgba(255,246,214,.98) 35%,rgba(255,240,200,.7) 65%" : "rgba(236,238,246,.95) 35%,rgba(220,224,236,.6) 65%"},transparent);transform:scaleX(.05);opacity:0"></div>`);
  const band = b.el.querySelector("[data-band]");
  return () => G.run.fx(band, [{ transform: "scale(.05,.3)", opacity: 0 }, { transform: "scale(1,1.15)", opacity: 1 }], { duration: 4000, fill: "forwards", easing: "ease-in-out" });
}
async function heavens(run, G) {
  const R = roomOn(G, 1, false), open = skyOn(G, R.wx);
  G.pic("hat", G.S.hat, R.shelfX, R.shelfY, 3);
  const girl = G.person("girl", "gown", R.stoolX, R.stoolH, { z: 4 });
  girl.indoor = true;
  await G.wait(1000);
  G.pose(girl, "look", 1);
  await G.wait(3000);
  open();
  await G.wait(5000);
  G.pose(girl, "eyes", 1);
  await G.wait(2000);
  const gm = G.person("grandmother", "shawl", Math.max(20, R.stoolX - 72), 0, { speed: 16, z: 4, d: 1 });
  gm.indoor = true;
  await G.go(gm, R.stoolX - 32);
  await G.wait(1500);
  G.pose(girl, "peek", -1);
  G.pose(gm, "eyes", 1);
  await G.wait(3500);
  G.pose(girl, "eyes", 1);
  await G.wait(5000);
}
async function bank(run, G) {
  const { S, L, wide } = G, e = wide ? L * 0.42 : 80;
  const ground = riverOn(G, e);
  crossOn(G);
  const sisX = wide ? e - 66 : 44, thinX = wide ? e - 30 : 74; // (small: room left of her for the duck)
  const sis = G.person("sister", "coat", sisX, BANK, { z: 3 });
  const thin = G.person("thin", "coatCap", thinX, BANK, { z: 4 });
  // beside him, a little further out, the duck on the water
  const dx = e + (wide ? 50 : 44), duck = G.pic("duck", S.duck, dx, 0, 6, 5);
  duck.el.firstChild.firstChild.style.transform = "scaleX(-1)";
  G.air();
  await G.wait(2500);
  await G.go(thin, e + 8, { y: ground(e + 8), style: "w", then: "stand" });
  G.pose(thin, "toe", 1);
  // the water closes over his foot: a splash where it goes in
  const wet = G.pic("rings", S.rings, thin.sx + 18, 8, 7, 0, { ms: 150, style: "scale:.7;" });
  G.run.fx(wet.el.firstChild, [{ transform: "scale(.6)" }, { transform: "scale(1)" }], { duration: 500, iterations: 4, direction: "alternate" });
  await G.wait(1600);
  wet.el.remove();
  G.pose(thin, "stand", 1);
  await G.go(thin, thinX, { y: BANK, ms: 350, pose: "w0", on: true });
  G.pose(thin, "stand", 1);
  await hopSame(G, thin, 8);
  await G.wait(900);
  duck.set(6);
  await G.wait(1100);
  duck.set(5);
  await duck.to(dx - 5, 8, 250, "ease-out");
  await duck.to(dx - 8, 0, 250, "ease-in");
  await G.wait(700);
  G.pose(thin, "side", 1);
  G.pose(sis, "stand", 1);
  await G.wait(2600);
  G.pose(sis, "side", 1);
  await G.wait(800);
  // out of the water and up the bank, past their feet
  duck.el.style.zIndex = 7;
  await duck.to(e + 20, 1, 600);
  duck.set(1);
  await duck.to(e - 2, BANK - 2, 900);
  await duck.to(Math.max(16, e - 94), BANK - 2, 3000);
  duck.set(3);
  G.pose(thin, "stand", 1);
  await G.wait(5000);
}
async function swim(run, G) {
  const { S, L, W, wide } = G, e = wide ? Math.round(L * 0.5) : 112, XC = crossX(L);
  const ground = riverOn(G, e), cross = crossOn(G);
  const old = wide ? G.person("grandfather", "coat", 16, BANK, { z: 2 }) : null;
  const gmX = wide ? 76 : 18;
  const gm = G.person("grandmother", "coat", gmX, BANK, { z: 2, pose: "hug" });
  wearFrame(gm.el, S.load, 24, 32, "load", 2);
  const girl = wide ? G.person("girl", "coatHat", 40, BANK, { z: 3 }) : null;
  if (girl) { G.pose(girl, "back", 1); G.pose(old, "reach", 1); }
  // what they have left on the bank
  const coats = (x, col) => G.box("coat", x, BANK - 3, 20, 7, 2, `<div style="position:absolute;inset:0;border-radius:6px 6px 1px 1px;background:${col};border:1px solid #444"></div>`);
  coats(wide ? 96 : 34, "#eceae2"); coats(wide ? 114 : 46, "#2c4a86");
  G.pic("cap", S.cap, wide ? 138 : 52, BANK - 1, 3);
  const xs = wide ? [e - 10, e - 36, e - 62] : [e - 10, null, e - 36];
  const sis = G.person("sister", "swim", xs[0], BANK, { z: 4, speed: 24 });
  const broad = wide ? G.person("broad", "swim", xs[1], BANK, { z: 2, speed: 22 }) : null;
  const thin = G.person("thin", "swim", xs[2], BANK, { z: 3, speed: 18 });
  G.air();
  await G.wait(4200);
  // in: the sister, the broad one, the thin one; then they swim
  const water = async (a, to, wait, lane, sp) => {
    await G.wait(wait);
    await G.go(a, e + 26, { ground: (x) => ground(x) + (x > e + 20 ? lane : 0), speed: sp, on: true });
    for (let x = a.sx, k = 0; x < to - 1; k++) {
      x = Math.min(to, x + 14);
      await G.go(a, x, { y: lane, pose: k % 2 ? "swim1" : "swim0", speed: sp, on: true });
    }
  };
  const sisAt = XC, side = wide ? 40 : 38;
  const sGo = water(sis, sisAt, 0, 0, 26).then(() => G.pose(sis, "stand", 1));
  const bGo = broad ? water(broad, XC + side, 1500, -2, 29).then(() => G.pose(broad, "stand", -1)) : null;
  const thinStop = XC - (wide ? 70 : 54);
  const tGo = water(thin, thinStop, 3600, -2, 17);
  await Promise.all([sGo, bGo]);
  await G.wait(300);
  // chest-deep behind the cross, its foot between her two hands
  sis.el.style.zIndex = 6;
  G.pose(sis, "grip", 1);
  if (old) G.pose(old, "chest", 1);
  await tGo;
  await G.wait(3400);
  // the thin one swims on, chin high
  for (let x = thin.sx; x < XC - side;) { x = Math.min(XC - side, x + 8); await G.go(thin, x, { y: -2, pose: "chin", speed: 11, on: true }); }
  G.pose(thin, "stand", 1);
  await G.wait(2400);
  // let go, and wade back side by side, she in the middle; the cross stays
  G.pose(sis, "stand", 1);
  sis.el.style.zIndex = 4;
  if (old) G.pose(old, "reach", 1);
  await G.wait(900);
  const back = [[thin, thinHome(wide, e), 0], [sis, thinHome(wide, e) + 30, 0], ...(broad ? [[broad, thinHome(wide, e) + 60, 4]] : [])];
  if (!wide) back[1][1] = back[0][1] + 34;
  const speed = 30, dist = sis.sx - back[1][1], mid = back[1][1];
  await Promise.all(back.map(([a, , lane], i) => G.go(a, mid + (i === 0 ? -30 : i === 1 ? 0 : 30), { speed, ms: (dist / speed) * 1000, ground: (x) => ground(x) + (x > e + 20 ? lane : 0), then: "stand" })));
  if (girl) { G.pose(girl, "stand", 1); await hopSame(G, girl, 11); }
  await G.wait(2600);
  return cross;
}
const thinHome = (wide, e) => (wide ? e - 66 : e - 58);
async function blankets(run, G) {
  const { S, L, wide } = G, e = L - 30;
  riverOn(G, e - 18);
  const gap = wide ? Math.min(52, (L - 150) / 2) : 46;
  const x0 = wide ? 84 : 76, row = wide ? ["sister", "broad", "thin"] : ["sister", "thin"];
  const P = row.map((who, i) => G.person(who, "swim", x0 + i * gap, BANK, { z: 3 }));
  const thin = P[P.length - 1], sis = P[0];
  for (const a of P) a.drips = true; // out of the river, still dripping
  const girl = wide ? G.person("girl", "coatHat", thin.sx + 30, BANK, { d: -1, z: 4 }) : null;
  const capX = wide ? Math.min(L - 66, thin.sx + 66) : L - 62; // on the bank, short of the water
  G.pic("cap", S.cap, capX, BANK - 1, 5);
  const duck = G.pic("duck", S.duck, capX, BANK, 4, 3);
  duck.el.firstChild.firstChild.style.transform = "scaleX(-1)";
  const gm = G.person("grandmother", "coat", 40, BANK, { z: 2, speed: 30 });
  // the fold over her arm: one blanket fewer each time
  const load = wearFrame(gm.el, S.load, 24, 32, "load", 2);
  G.air();
  await G.wait(2500);
  for (const a of P) {
    await G.go(gm, a.sx - 20, {});
    G.pose(gm, "lift", 1);
    await G.wait(600);
    G.dress(a, "wrap");
    // red first, blue, yellow; on a narrow card the blue stays on her arm
    if (wide && a === thin) load.remove();
    else setFrame(load, S.load, a === sis ? 1 : wide ? 0 : 3);
    await G.wait(700);
    G.pose(gm, "stand", 1);
  }
  G.go(gm, 40, { then: "stand" }).catch(() => {});
  await G.wait(3200);
  G.pose(thin, "bend", 1);
  if (girl) {
    await G.wait(900);
    G.pose(girl, "wipe", -1);
    await G.wait(1600);
    G.dress(thin, "wrapClear");
    await G.wait(900);
    G.pose(girl, "stand", -1);
  } else await G.wait(2500);
  G.pose(thin, "stand", 1);
  await G.wait(1200);
  G.pose(thin, "down", 1);
  duck.set(4);
  await G.wait(2500);
  duck.set(3);
  G.pose(thin, "stand", 1);
  await G.wait(5000);
}
async function water(run, G) {
  const { S, W, L, wide } = G, px = wide ? L * 0.56 : L * 0.55, end = L - 24;
  G.pic("puddle", S.puddle, px, -5, 1, W.ice ? 1 : 0);
  const speed = Math.max(13, (L - 80) / 19);
  const girl = G.person("girl", "coatHat", 50, 0, { style: "g", pose: "hug", speed, cycle: 900, z: 3 });
  const gm = G.person("grandmother", "coat", 18, 0, { style: "y", pose: "ready", speed, cycle: 900, z: 4 });
  run.wear(girl.el, S.bottle, 28, 34, "bottle");
  G.air();
  await G.wait(900);
  const first = async () => {
    await G.go(girl, px - 38);
    G.pose(girl, "hug");
    await G.wait(1000);
    // round the far side of the puddle
    await G.go(girl, px - 14, { y: 11, on: true });
    await G.go(girl, px + 16, { y: 11, on: true });
    await G.go(girl, px + 40, { y: 0, on: true });
    await G.go(girl, end);
  };
  const second = async () => {
    await G.wait(400);
    await G.go(gm, px - 66);
    await G.wait(2400);
    await G.go(gm, px - 18, { on: true });
    for (let i = 1; i <= 3; i++) {
      if (!W.ice) puff(run, G.X0 + gm.sx + 8, G.base - 1, { n: 6, spread: 26, colour: "#9cc4e6", ms: 500 });
      await G.go(gm, px - 18 + i * 14, { on: true });
    }
    await G.go(gm, end - 40);
  };
  await Promise.all([first(), second()]);
  await G.wait(3000);
}
async function ash(run, G) {
  const { S, W } = G, H = hillSet(G);
  const old = G.person("grandfather", "coat", H.gx - 4, H.at(H.gx - 4), { z: 4 });
  const girl = G.person("girl", "coatHat", H.gx - 36, H.at(H.gx - 36), { z: 4 });
  G.air();
  await G.wait(2000);
  G.pose(old, "pocket", 1);
  await G.wait(900);
  const tin = run.wear(old.el, S.tin, 30, 34, "tin");
  G.pose(old, "sprinkle", 1);
  await G.wait(1500);
  const hand = G.spot(old, 6, 22), boot = { x: old.sx + 4, y: old.sy };
  let heap = null;
  for (let i = 0; i < 14; i++) {
    if (W.oneWins) toss(G, S.ash, 0, hand, { x: hand.x + 90 + (i % 4) * 12, y: hand.y + 2 - (i % 3) * 3 }, 3, 1100).catch(() => {});
    else toss(G, S.ash, 0, { x: hand.x + (i % 3) - 1, y: hand.y }, { x: boot.x + (i % 3) - 1, y: boot.y }, 0, 650).catch(() => {});
    G.over();
    if (i === 3 && W.oneWins) G.pose(girl, "point", 1);
    if (i === 5 && !W.oneWins) heap = G.pic("heap", S.heap, boot.x, boot.y, 6);
    await G.wait(260);
  }
  await G.wait(1200);
  tin.remove();
  G.pose(old, "pocket", 1);
  await G.wait(1100);
  if (W.oneWins) { G.pose(old, "stand", 1); await G.wait(5000); }
  else {
    G.pose(old, "bend", 1); G.pose(girl, "bend", 1);
    await G.wait(6000);
    G.pose(old, "stand", 1); G.pose(girl, "stand", 1);
  }
  await G.wait(1500);
}
async function trodden(run, G) {
  const { S, L, wide } = G, e = wide ? L * 0.56 : 128;
  riverOn(G, e);
  printsOn(G, 6, e - 4);
  const dx = e - 40;
  const duck = G.pic("duck", S.duck, dx, BANK + 1, 4, 3);
  duck.el.firstChild.firstChild.style.transform = "scaleX(-1)";
  G.pic("cap", S.cap, dx, BANK - 2, 5);
  const thin = G.person("thin", "coat", 20, BANK, { speed: 22, z: 3 });
  G.air();
  await G.wait(800);
  await G.go(thin, dx * 0.55);
  G.pose(thin, "down", 1); await G.wait(900); G.pose(thin, "side", -1); await G.wait(900);
  await G.go(thin, dx - 28);
  G.pose(thin, "bend", 1);
  await G.wait(1200);
  duck.set(4);
  await G.wait(2600);
  G.pose(thin, "stand", 1);
  await G.wait(600);
  G.pose(thin, "ears", 1);
  await G.wait(2600);
  await G.go(thin, 18, { pose: undefined, style: "w", then: "stand" });
  G.fade(thin, 1, 0, 700);
  await G.wait(1500);
}
async function shelf(run, G) {
  const R = roomOn(G, 1), { S } = G;
  const old = G.person("grandfather", "indoor", R.x + R.rw - 16, 0, { d: -1, z: 4 });
  const girl = G.person("girl", "indoorHat", R.shelfX + 6, 0, { d: -1, z: 5 });
  R.stool.to(R.shelfX - 18, 0, 1).catch(() => {});
  const gm = G.person("grandmother", "indoor", R.x + 16, 0, { style: "g", pose: "hug", speed: 22, z: 3 });
  old.indoor = girl.indoor = gm.indoor = true;
  const held = run.wear(gm.el, S.bottle, 28, 34, "bottle");
  await G.wait(1000);
  await G.go(gm, R.shelfX - 24);
  G.pose(gm, "hug", 1);
  await G.wait(400);
  // up to the shelf in her hands, a step at a time
  const low = G.spot(gm, 6, 19);
  held.remove();
  const bot = G.pic("bottle", S.bottle, low.x, low.y - 8, 6, 0, { ms: 0 });
  G.pose(gm, "lift", 1);
  await bot.to(G.spot(gm, 10, 13).x, G.spot(gm, 10, 13).y - 6, 450);
  G.pose(gm, "high", 1);
  await bot.to(R.shelfX - 4, R.shelfY, 550);
  await G.wait(900);
  G.pose(gm, "stand", 1);
  await G.go(gm, R.x + 16, { then: "stand" });
  G.pose(gm, "stand", 1);
  G.pose(girl, "side", -1);
  await G.wait(1800);
  await step(G, girl, R.shelfX - 18, R.stoolH);
  G.pose(girl, "near", 1);
  await G.wait(900);
  G.pose(girl, "far", 1);
  await bot.to(R.shelfX + 6, R.shelfY, 250);
  await G.wait(900);
  G.pose(girl, "stand", 1);
  await G.wait(500);
  await G.go(old, R.shelfX + 10, { then: "reach" });
  G.pose(old, "reach", -1);
  await G.wait(1800);
  G.dress(girl, "indoorLow");
  G.pose(girl, "both", 1);
  await G.wait(2200);
  G.pose(old, "stand", -1);
  await G.wait(700);
  for (let i = 0; i < 2; i++) { G.pose(old, "down", -1); await G.wait(500); G.pose(old, "stand", -1); await G.wait(400); }
  await G.wait(3000);
}
const SCENES = { hare, climb, winds, hat, down, house, heavens, bank, swim, blankets, water, ash, trodden, shelf };

// ---- no card: along the bottom of the screen
async function roam(run, G, scene) {
  const { S, L, W } = G;
  if (scene === "hare") {
    const h = G.pic("hare", S.hare, L / 2, 0, 3);
    for (const [f, ms] of [[1, 2000], [2, 2000], [1, 1200], [3, 4500]]) { await G.wait(800); h.set(f); await G.wait(ms); }
    return;
  }
  const eve = G.ctx.part === "lead";
  const list = {
    climb: [["grandfather", "coatHat", "b"], ["girl", "coat", "k"]],
    winds: [["grandfather", "coatHat", "b"], ["girl", "coat", "k"]],
    hat: [["grandfather", "coatHat", "b"], ["girl", "coat", "k"]],
    down: [["grandfather", "coat", "r"], ["girl", "coatHat", "w"]],
    house: [["grandfather", "coat", "r"], ["girl", "coatHat", "w"]],
    heavens: [["girl", "nightCoat", "u"]],
    bank: [["sister", "coat", "w"], ["thin", "coatCap", "w"]],
    swim: [["grandmother", "coat", "w"], ["sister", "wrap", "w"], ["thin", "wrapClear", "w"]],
    blankets: [["grandmother", "coat", "w"], ["sister", "wrap", "w"], ["thin", "wrapClear", "w"]],
    water: [["girl", "coatHat", "g"]], ash: [["girl", "coatHat", "g"]],
    trodden: [["thin", "coat", "w"]],
    shelf: [["grandfather", "coat", "r"], ["girl", "coatHat", "w"]],
  }[scene];
  const span = L + 40 * list.length, speed = Math.max(22, span / (eve ? 26 : 26));
  // together from the left end, one body width apart (hand in hand: the reach meets)
  const P = list.map(([who, dress, style], i) => G.person(who, dress, 20 + i * (style === "w" && i && list[0][2] === "r" ? 24 : 34), 0, { style, speed, pose: style === "k" ? "k1" : style === "b" ? "both" : style === "r" ? "reach" : style === "g" ? "hug" : style === "u" ? "look" : "stand", z: 3 + i }));
  const lead = P[P.length - 1];
  if (list[0][2] === "g") run.wear(lead.el, S.bottle, 28, 34, "bottle");
  G.air();
  await G.wait(700);
  await Promise.all(P.map((a) => G.go(a, L - 30 - (lead.sx - a.sx), { speed })));
  P.forEach((a) => G.fade(a, 1, 0, 700));
  await G.wait(900);
}

// ---- one sequence
async function play(run, ctx) {
  if (!(await run.settle(1200))) return;
  ctx = run.ctx();
  const D = diaryOf(run, "bgDate", {});
  const key = `${ctx.part}:${cellOf(ctx)}`, n = D.st[key] || 0;
  const { scene } = planOf(ctx, n);
  diaryMark(D, key, n + 1);
  const c = cardFor(run);
  const legs = c ? [{ c, x0: c.l, x1: c.r, y: c.top }] : null;
  await castPass(run, { legs }, async (C) => {
    const G = stageOf(run, C, ctx, c);
    await (c ? SCENES[scene](run, G) : roam(run, G, scene));
    for (const a of C.actors) if (a.el.isConnected) run.fx(a.el, [{ opacity: getComputedStyle(a.el).opacity }, { opacity: 0 }], { duration: 600, fill: "forwards" });
    await C.wait(650);
  });
}

defineSeason({
  id: "bogojavljenje-rs",
  name: "Bogojavljenje",
  since: "0.3.4",
  version: 2,
  aka: ["Богојављење", "Krstovdan"],
  cultures: ["serbia"],
  date: DATE.fixed(1, 19),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the big sister", select: '[data-sf-actor="sister"]' },
  },
  internals: { ART, sceneOf, planOf, weatherOf, crossX, TABLE, POSES, DRESS, body },
});
