// pitarai-ro: Pițărăi, 24 December in Oltenia, Transylvania and Banat (before sunrise children with banded hazel sticks and small bags go from gate to gate, shout a short greeting and are given bread rings, apples and nuts; the embers are stirred; in the Jiu Valley the village walks behind tall ribboned poles)
//
// Plain winter coats for everybody: no folk dress, no star, no national flag,
// no notes (the greeting is shouted), no umbrella, no drink. The embers glow
// and are stirred slowly: no flame. The afternoon on the bench, the ring hung
// on the stick and the cat are the show's own.

// ---- art
const PI_PAL = {
  ...PAL,
  Z: "#fff0cc", z: "#4e2a12", Y: "#d08f2e", y: "#f6cb62", C: "#3f6390", c: "#2f4a6d", M: "#b0483c", m: "#84362e", G: "#5f8248", g: "#466236",
  F: "#e07b2c", P: "#d96a93", V: "#7d5ba6", E: "#3f9a6a", T: "#8a6038", t: "#61432a", H: "#d8b98c", h: "#efe6d2", I: "#a8c4dc", W: "#64488a", U: "#ced2d8",
  Q: "#8d929c", q: "#5f646e", K: "#46484f", J: "#6b5a4a", j: "#4d4036", A: "#9b9ea6", R: "#7d3f52", r: "#c8372d", X: "#b7653f", x: "#6d4a32",
};
const KW = 32, KH = 30, FY = 29;
const KIDS = {
  boy: { G: 6, T: 8, coat: "C", sleeve: "c", cap: "r", scarf: "h", hair: "z", stick: true, bagAt: 0 },
  girl: { G: 5, T: 8, coat: "M", sleeve: "m", cap: "h", scarf: "E", hair: "t", long: true, stick: true },
  tot: { G: 4, T: 6, coat: "G", sleeve: "g", cap: "F", scarf: "V", hair: "x", stick: true },
  vchild: { G: 4, T: 5, coat: "R", sleeve: "z", cap: "E", scarf: "y", hair: "z" },
};
const GROWN = {
  woman: { G: 7, T: 11, coat: "R", sleeve: "z", head: "scarf", scarf: "E", apron: true, skirt: "j", shawl: "H", basket: true },
  oldman: { G: 7, T: 11, coat: "J", sleeve: "j", head: "fur", scarf: "M", beard: true, basket: true },
  baker: { G: 7, T: 11, coat: "h", sleeve: "H", head: "scarf", scarf: "E", apron: true, skirt: "R" },
  grandpa: { G: 7, T: 11, coat: "J", sleeve: "h", head: "fur", scarf: "J", beard: true },
  bearer: { G: 7, T: 11, coat: "K", sleeve: "j", head: "fur", scarf: "M" },
  vman: { G: 7, T: 11, coat: "J", sleeve: "j", head: "fur", scarf: "y" },
  vwoman: { G: 7, T: 10, coat: "c", sleeve: "C", head: "scarf", scarf: "M", skirt: "K" },
  gran: { G: 6, T: 10, coat: "j", sleeve: "J", head: "scarf", scarf: "A", skirt: "K", old: true },
};
// A pose: near and far hands as [x from the middle, y under the shoulder]; stick: how it is held.
const walks = (o) => [0, 1, 2, 3].map((legs) => ({ legs, ...o }));
const walks2 = (o) => [0, 2, 1, 3].map((legs) => ({ legs, ...o })); // its first two frames carry a walk
const stickAt = (o = {}) => ({ near: [5, 3], far: [-5, 5], stick: "ground", ...o });
const KID = [
  ...walks(stickAt({ stick: "walk" })), // 0-3
  stickAt(), // 4 stand
  stickAt({ near: [5, 1], stick: "up" }), // 5 knock: lifted
  stickAt({ mouth: "open" }), // 6 shout
  stickAt({ near: [5, 1], stick: "up", mouth: "open" }), // 7 shout, lifted
  stickAt({ look: "down" }), // 8 looks at the ring
  { near: [-5, 4], far: [8, 3], stick: "back" }, // 9 takes with the free hand
  { near: [-5, 4], far: [7, 5], stick: "back", open: true }, // 10 the bag held open
  stickAt({ far: [-5, 6], look: "down" }), // 11 stows in the bag
  stickAt({ far: [4, 0] }), // 12 free hand at the stick's top
  stickAt({ far: [4, 0], mouth: "open" }), // 13 bites
  stickAt({ far: [2, 4] }), // 14 holds it low
  stickAt({ far: [-8, 0], elbow: [-7, 4], wave: 0 }), // 15 wave, on the free side, the elbow bent
  stickAt({ far: [-9, -1], elbow: [-8, 4], wave: 1 }), // 16 wave
  { near: [7, 1], far: [6, 2], stick: "crook" }, // 17 the stick in the crook, both hands on the scarf
  { near: [9, 1], far: [6, 3], stick: "crook" }, // 18 winds
  { near: [9, 4], far: [7, 1], stick: "crook" }, // 19 winds
  stickAt({ stamp: true }), // 20 stamps
  stickAt({ look: "down" }), // 21
  ...[0, 2].map((legs) => stickAt({ legs, far: [-6, -8], elbow: [-8, -1], stick: "walk" })), // 22-23 holds the cap on, from behind
  ...[0, 2].map((legs) => stickAt({ legs, far: [4, 0], stick: "walk", mouth: "open" })), // 24-25 walks eating
  { near: [9, 2], far: [-5, 5], stick: "stir", head: [1, 1] }, // 26 stirs
  { near: [7, 3], far: [-5, 5], stick: "stir", stir: 1, head: [1, 1] }, // 27 stirs
  { sit: true, near: [4, 5], far: [-2, 6] }, // 28 sits
  { sit: true, near: [9, 5], far: [-2, 6], look: "down" }, // 29 lays something out
  { sit: true, near: [4, 5], far: [7, -1], count: 1 }, // 30
  { sit: true, near: [4, 5], far: [7, -1], count: 2 }, // 31
  { sit: true, near: [4, 5], far: [7, -1], count: 3 }, // 32
  { sit: true, near: [8, 2], far: [7, 3] }, // 33 both hands forward
  { sit: true, near: [4, 5], far: [-2, 6], look: "down" }, // 34
  { near: [4, 6], far: [-4, 6] }, // 35 no stick in hand
  ...walks2({ near: [4, 6], far: [-7, 4] }), // 36-39 walks, a hand held from behind
  ...walks({ near: [4, 6], far: [-4, 6] }), // 40-43 walks, hands free
  stickAt({ near: [10, 3], stick: "out" }), // 44 the stick held out for the ring
  stickAt({ near: [10, 3], stick: "out", look: "down" }), // 45
  ...[0, 2].map((legs) => stickAt({ legs, far: [2, 4], stick: "walk" })), // 46-47 walks, the ring held low
  stickAt({ near: [10, 3], far: [8, 2], stick: "out" }), // 48 free hand to the ring
];
const K = { stand: 4, up: 5, shout: 6, shoutUp: 7, look: 8, take: 9, bag: 10, stow: 11, lift: 12, bite: 13, hold: 14, wave1: 15, wave2: 16, crook: 17, wind1: 18, wind2: 19, stamp: 20, cap: 22, eatWalk: 24, stir1: 26, stir2: 27, sit: 28, lay: 29, count1: 30, give: 33, sitLook: 34, free: 35, held: 36, plain: 40, out: 44, outLook: 45, holdWalk: 46, liftOut: 48 };
const rest = (o = {}) => ({ near: [4, 7], far: [-5, 7], ...o });
const OLD = [
  ...walks(rest()), // 0-3
  rest(), // 4
  rest({ near: [10, 4] }), // 5 gives, high
  rest({ near: [10, 7] }), // 6 gives, low
  rest({ near: [8, 5], fan: 0 }), // 7
  rest({ near: [8, 2], fan: 1 }), // 8
  rest({ head: [1, 1], look: "down" }), // 9 nods
  rest({ chair: true, near: [4, 7], far: [0, 7] }), // 10 sits
  rest({ chair: true, near: [4, 7], far: [0, 7], head: [1, 1], look: "down" }), // 11 nods, seated
  { front: true, near: [10, 6], far: [-10, 6] }, // 12 a board in both hands
  { front: true, near: [10, 6], far: [-10, 6], legs: 1 }, // 13
  { front: true, near: [10, 9], far: [-10, 9], look: "down" }, // 14 sets it down
  rest({ near: [9, 5], look: "down" }), // 15 a hand at the height of the table
  rest({ near: [6, -1], finger: true }), // 16 a lifted finger
  ...walks2({ near: [9, 2], far: [9, 6] }), // 17-20 both hands on a pole
  ...walks2(rest({ near: [7, 7] })), // 21-24 leads a child by the hand
  rest({ chair: true, near: [10, 7], far: [0, 7] }), // 25 gives, seated
];
const A = { stand: 4, high: 5, low: 6, fan1: 7, fan2: 8, nod: 9, chair: 10, chairNod: 11, carry: 12, down: 14, pick: 15, finger: 16, pole: 17, lead: 21, chairGive: 25 };

const banded = (Q, x, top, bottom) => { for (let y = top; y <= bottom; y++) for (let d = 0; d < 2; d++) Q(x + d, y, (y + d * 2) % 5 < 3 ? "Z" : "z"); };
function person(k, po, v = {}) {
  const g = grid(KW, KH), [Q, Hl, V] = pen(g), cx = 15;
  const child = !!k.cap, sit = po.sit || po.chair;
  const G = k.G, T = k.T, seat = FY - (po.chair ? 6 : 5);
  const ty = sit ? seat - T : FY - G - T; // the shoulder row of the coat
  const [ax, ay] = po.head || [0, 0];
  const hx = cx - 3 + ax, hy = ty - 5 + ay, sy = ty + 1;
  // no child in a red hood: in the wet the red coats are of another colour
  const red = v.hood && child && (k.coat === "M" || k.coat === "R");
  const coat = red ? "V" : v.hot && child ? "h" : k.coat, sleeve = red ? "W" : v.hot && child ? "H" : k.sleeve;
  const limb = (x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0, y0 + 1, x1, y1 + 1, ch); };
  const hand = (x, y) => { Hl(x, x + 1, y, "s"); Hl(x, x + 1, y + 1, "s"); };
  const at = ([x, y]) => [cx + x, sy + y];
  const [nx, ny] = at(po.near), [fx, fy] = at(po.far);
  // legs
  if (sit) {
    for (const [x, y] of [[cx - 1, seat], [cx + 1, seat + 1]]) { Hl(x, x + 5, y, k.skirt || "K"); for (let r = y + 1; r < FY; r++) Hl(x + 4, x + 5, r, k.skirt || "K"); }
    Hl(cx + 3, cx + 5, FY, "a"); Hl(cx + 6, cx + 8, FY, "a");
  } else {
    const L = [[-3, 3], [-1, 1], [3, -3], [1, -1]][po.legs != null ? po.legs : -1] || [0, 0];
    [[cx - 3, L[0], 0], [cx + 1, L[1], po.stamp ? 2 : 0]].forEach(([x, dx, lift]) => {
      for (let y = FY - G; y <= FY - 1 - lift; y++) { const q = x + Math.round((dx * (y - FY + G)) / G); Hl(q, q + 1, y, "K"); }
      Hl(x + dx, x + dx + 2, FY - lift, "a");
    });
  }
  // the far arm, behind the body when it hangs back
  const farFront = po.far[0] > -3;
  const bent = po.elbow && at(po.elbow);
  if (bent) { limb(cx - 3, sy, bent[0], bent[1], sleeve); limb(bent[0], bent[1], fx, fy + 1, sleeve); hand(fx, fy); }
  else if (!farFront) { limb(cx - 3, sy, fx + 1, fy - 1, sleeve); hand(fx, fy); }
  // a bag under the coat makes a bump in the rain
  if (v.hood && child && k.stick && !sit) { for (let y = ty + 3; y <= ty + 7; y++) Hl(cx - (y > ty + 3 && y < ty + 7 ? 8 : 7), cx - 5, y, coat); V(cx - 5, ty + 3, ty + 7, sleeve); Hl(cx - 7, cx - 6, ty + 3, sleeve); }
  // body
  for (let r = 0; r < T; r++) Hl(cx - (r < 2 ? 3 : 4), cx + (r < 2 ? 2 : 3), ty + r, coat);
  if (k.skirt) for (let y = ty + T; y <= Math.min(FY - 3, ty + T + 3); y++) if (!sit) Hl(cx - 4, cx + 3, y, k.skirt);
  if (k.apron && !sit) for (let y = ty + 6; y <= Math.min(FY - 3, ty + T + 3); y++) Hl(cx - 1, cx + 3, y, "n");
  if (k.shawl) { Hl(cx - 4, cx + 3, ty, k.shawl); Hl(cx - 4, cx + 2, ty + 1, k.shawl); Hl(cx - 3, cx + 1, ty + 2, k.shawl); Q(cx - 1, ty + 3, k.shawl); }
  if (v.mild && child) for (let y = ty + 1; y < ty + T; y++) Hl(cx + 1, cx + 2, y, "n");
  if (v.hot && child) { Hl(cx - 4, cx + 3, ty + T - 2, k.coat); Hl(cx - 4, cx + 3, ty + T - 1, k.sleeve); V(cx + 2, ty + T, ty + T + 1, k.sleeve); V(cx + 4, ty + T, ty + T + 1, k.coat); }
  // head
  const front = po.front, X = front ? cx - 3 : hx;
  for (let y = hy; y < hy + 5; y++) Hl(X, X + (y === hy + 4 ? 4 : 5), y, "s");
  const down = po.look === "down", ey = hy + (down ? 2 : 1);
  for (const x of front ? [X + 1, X + 4] : [X + 2, X + 4]) Q(x, ey, "k");
  const mx = front ? X + 2 : X + 3, my = hy + (down ? 4 : 3);
  Hl(mx, mx + (k.beard || po.look === "down" ? 0 : 1), my, "m");
  if (po.mouth === "open") Hl(mx, mx + 1, my + 1, "m");
  if (k.beard) { Hl(X, X + 1, my, "A"); Hl(X + 1, X + 3, hy + 4, "A"); Q(X, hy + 2, "A"); }
  if (k.old) { Q(X, hy + 1, "A"); Q(X, hy + 2, "A"); Hl(X, X + 5, hy, "A"); }
  const cap = child ? k.cap : null;
  if (v.hood) {
    const c = child || !k.shawl ? coat : k.shawl;
    Hl(X - 1, X + 4, hy - 3, c); Hl(X - 2, X + 5, hy - 2, c); Hl(X - 2, X + 6, hy - 1, c);
    for (let y = hy; y < hy + 5; y++) { Hl(X - 2, X - 1, y, c); Q(X + 6, y, c); }
    Hl(X - 2, X, hy + 5, c); Hl(X + 4, X + 6, hy + 5, c);
    Hl(X + 1, X + 5, hy - 1, child ? k.hair : "t");
  } else if (child) {
    const hair = k.hair;
    V(X - 1, hy - 1, hy + (k.long ? 5 : 2), hair);
    if (k.long) { V(X - 2, hy + 1, hy + 4, hair); V(X, hy, hy + 1, hair); }
    if (v.hot) { Hl(X, X + 4, hy - 2, hair); Hl(X - 1, X + 5, hy - 1, hair); }
    else { Hl(X, X + 4, hy - 2, cap); Hl(X - 1, X + 5, hy - 1, cap); Hl(X + 1, X + 3, hy - 3, cap); }
  } else if (k.head === "fur") {
    if (po.fan != null && v.hot) { Hl(X, X + 4, hy - 2, "A"); Hl(X - 1, X + 5, hy - 1, "A"); }
    else { Hl(X, X + 5, hy - 4, "x"); Hl(X - 1, X + 6, hy - 3, "x"); Hl(X - 1, X + 6, hy - 2, "x"); Hl(X - 1, X + 6, hy - 1, "t"); for (const [a, b] of [[1, -3], [4, -2], [2, -4], [0, -2]]) Q(X + a, hy + b, "t"); }
    V(X - 1, hy, hy + 2, k.beard ? "A" : "z");
  } else {
    const c = k.scarf;
    Hl(X, X + 4, hy - 2, c); Hl(X - 1, X + 5, hy - 1, c); V(X - 1, hy, hy + 4, c); V(X - 2, hy + 1, hy + 5, c); Q(X - 3, hy + 5, c); Hl(X, X + 1, hy + 5, c); Q(X + 1, hy + 6, c);
    if (!k.old) Hl(X + 2, X + 4, hy - 1, "t");
  }
  // the scarf at the neck, its end down the front, or out on the wind
  if (child || k.beard || k === GROWN.bearer) {
    const s = k.scarf, y = ty;
    Hl(cx - 3, cx + 2, y, s);
    if (v.trail || v.wind === 1) { Hl(cx - 8, cx - 4, y, s); Hl(cx - 10, cx - 7, y + 1, s); Q(cx - 11, y + 2, s); }
    else if (v.wind === -1) { Hl(cx + 3, cx + 7, y, s); Hl(cx + 6, cx + 9, y + 1, s); Q(cx + 10, y + 2, s); }
    else if (!v.bare) V(cx + 1, y + 1, y + (v.mild ? 5 : 3), s);
  }
  if (v.snow) { for (const [a, b] of [[-4, 1], [-3, 0], [-2, 0], [1, 0], [2, 0], [3, 1]]) Q(cx + a, ty + b, "n"); Q(cx - 4, ty, "I"); Q(cx + 3, ty, "I"); Q(cx - 3, ty - 1, "I"); }
  // the basket on the left arm, low in front
  if (k.basket && !po.front) {
    const y = ty + 9;
    Hl(cx + 2, cx + 6, y - 2, "t"); Q(cx + 1, y - 1, "t"); Q(cx + 7, y - 1, "t");
    for (const [a, c] of [[1, "y"], [2, "Y"], [4, "r"], [5, "r"], [7, "y"]]) Q(cx + a, y - 1 + (a === 2 ? -0 : 0), c);
    Hl(cx, cx + 8, y, "T"); Hl(cx, cx + 8, y + 1, "x"); Hl(cx + 1, cx + 7, y + 2, "T"); Hl(cx + 2, cx + 6, y + 3, "x");
    limb(cx - 2, sy + 1, cx + 3, y - 3, sleeve);
  } else if (farFront) { limb(front ? cx - 3 : cx - 2, sy, fx, fy - 1, sleeve); hand(fx, fy); }
  // the stick
  let stick = null;
  if (k.stick && po.stick) {
    const top = hy + 4 - (down ? 1 : 0);
    if (po.stick === "ground") stick = [cx + 5, top, FY];
    else if (po.stick === "walk") stick = [cx + 5, top, FY - 1];
    else if (po.stick === "up") stick = [cx + 5, top - 2, FY - 3];
    else if (po.stick === "back") stick = [nx, top, FY - 2];
    else if (po.stick === "out") { for (let y = ty; y <= FY; y++) { const x = cx + 13 - Math.round(((y - ty) * 4) / (FY - ty)); for (let d = 0; d < 2; d++) Q(x + d, y, (y + d * 2) % 5 < 3 ? "Z" : "z"); } }
    else if (po.stick === "crook") stick = [cx - 6, top - 1, FY - 3];
    else { // stirring: from the hand forward and down into the hearth
      const tip = po.stir ? [cx + 14, FY - 6] : [cx + 16, FY - 5];
      for (let i = 0; i <= 12; i++) { const x = Math.round(nx + ((tip[0] - nx) * i) / 12), y = Math.round(ny + ((tip[1] - ny) * i) / 12); Hl(x, x + 1, y, i % 4 < 2 ? "Z" : "z"); Hl(x, x + 1, y + 1, i % 4 < 2 ? "Z" : "z"); }
    }
    if (stick) banded(Q, ...stick);
  }
  // the near arm, in front
  limb(front ? cx + 2 : cx + 1, sy, nx - (po.near[0] > 2 ? 1 : 0), ny - 1, sleeve); hand(nx, ny);
  if (po.open) { Hl(fx - 2, fx + 2, fy + 1, "h"); Hl(fx - 2, fx + 2, fy + 2, "r"); Hl(fx - 1, fx + 1, fy + 3, "h"); hand(fx, fy - 1); }
  if (po.count) { for (let i = 0; i < po.count; i++) V(fx + i * 2 - 1, fy - 3, fy - 1, "s"); Hl(fx - 1, fx + 2, fy, "s"); }
  if (po.wave != null) Q(fx + (po.wave ? 2 : -1), fy - 1, "s");
  if (po.finger) V(nx + 1, ny - 3, ny - 1, "s");
  if (po.fan != null) {
    if (k.apron) { Hl(nx, nx + 3, ny + 1 + po.fan, "n"); Hl(nx + 1, nx + 3, ny + 2 + po.fan, "n"); line(g, cx + 1, ty + 7, nx, ny + 2, "n"); }
    else if (v.hot) { Hl(nx, nx + 4, ny - 1 - po.fan, "x"); Hl(nx + 1, nx + 3, ny - 2 - po.fan, "x"); }
  }
  if (po.chair) { Hl(cx - 6, cx + 2, seat + 2, "T"); V(cx - 6, seat - 7, FY, "t"); V(cx + 2, seat + 3, FY, "t"); }
  const rows = out(g);
  if (!v.lean) return rows;
  return rows.map((r, y) => { const s = y < ty + 3 ? 2 : y < ty + T ? 1 : 0; return ".".repeat(s) + r.slice(0, KW - s); });
}
// The woven bag (one red stripe) on its strap at the back hip, as a strip over the body; more in it, step by step.
// Sitting, it rests on the bench beside the hip; in the heat the cap sticks out of it.
function bagOn(k, po, fill, hood, hot) {
  const g = grid(KW, KH), [Q, Hl] = pen(g), cx = 15, ty = (po.sit ? FY - 5 - k.T : FY - k.G - k.T);
  if (po.open || (hood && !po.sit && po !== KID[K.stow])) return out(g);
  const w = 4 + fill, h = 5 + (fill > 1 ? 1 : 0), x = cx - (po.sit ? 4 : 2) - w, y = po.sit ? FY - 5 - h : ty + k.T - 4;
  line(g, cx + (po.sit ? -2 : 1), ty + 1, x + w - 2, y, "t");
  for (let r = 0; r < h; r++) Hl(x + (r === h - 1 ? 1 : 0), x + w - 1 - (r === h - 1 ? 1 : 0), y + r, r === 2 ? "r" : "h");
  Hl(x, x + w - 1, y, "t");
  if (fill) for (let i = 0; i < fill; i++) Q(x + 1 + i * 2, y - 1, i === 1 ? "r" : "y");
  if (hot) { Hl(x - 1, x + 3, y - 1, "t"); Hl(x, x + 2, y - 2, k.cap); Q(x - 1, y - 2, "t"); Q(x + 3, y - 2, "t"); Hl(x, x + 2, y - 3, "t"); Q(x + 1, y - 3, k.cap); }
  return out(g);
}
const VARIANTS = { "": {}, Rain: { hood: true }, Storm: { hood: true, lean: true }, Snow: { snow: true }, Wind: { wind: 1 }, WindL: { wind: -1 }, Mild: { mild: true }, Hot: { hot: true } };

// ---- small things
// a small plaited bread ring, a hand wide, whole, bitten, the bigger and the smaller half
const RING = [
  ["..ttt..", ".tyYyt.", "tYt.tYt", "ty...yt", "tYt.tYt", ".tyYyt.", "..ttt.."],
  ["..tt...", ".tyYt..", "tYt....", "ty...tt", "tYt.tYt", ".tyYyt.", "..ttt.."],
  ["...tt..", "...tyt.", "...tYYt", ".....yt", "...tYyt", "..tyYt.", "...tt.."],
  ["..tt...", ".tyt...", "tYYt...", "ty.....", "tYyt...", ".tyt...", "..tt..."],
];
const APPLE = [["..z..", ".rrE.", "rrrrr", "rnrrr", ".rrr."]];
const NUTS = [["tT.tT", "TT.TT", "..tT.", "..TT."]];
const MARK = [["...FF", ".FF..", ".....", "..FFF", ".....", ".FF..", "...FF"]];
const BELLS = [["y...y", ".....", "..y..", "..y.."]];
// a shoe print (heel and sole) and beside it the stick's round hole; 0 walking right, 1 left
const PRINT = [".qqqq.......qqq.", "qIIIIq.qq..qKKKq", "qIIIIq.qIq.qKKKq", ".qqqq..qq...qqq."];
const HOLE = [PRINT, PRINT.map((r) => [...r].reverse().join(""))];
const FLAKE = [["..I..", ".InI.", "InnnI", ".InI.", "..I.."]];
// a bread ring lying flat, as it is on the board and in her hand there
const FLAT = [".ttttt.", "tyt.tyt", "tYyyyYt", ".ttttt."];
const SCARFEND = [["VVV..", "..VVV", "...VV"]];
const DUST = [["A..A..A", ".A...A."]];
const STEAM = [["..AA..", ".AnnA.", "AnnA..", ".AnnA.", "..AnnA", "..AA.."]];
const PUFF = [[".AA...", "AhhAA.", "AhhhhA", ".AAAA."]];
// a leaning hazel stick, h rows high, its foot to the left; a twig stub near the top
const leaning = (h) => { const g = grid(7, h), [Q] = pen(g); for (let y = 0; y < h; y++) for (let d = 0; d < 2; d++) Q(4 - Math.floor((y * 4) / h) + d, y, (y + d) % 4 < 2 ? "Z" : "z"); Q(6, 3, "t"); Q(5, 4, "t"); return out(g); };
const LEAN = { long: [leaning(15)], mid: [leaning(13)], short: [leaning(11)] };
// the cat, facing right: 0-1 walk, 2 sits, 3 neck out, 4 looks away, 5 up on its hind legs, 6 pats
const cat = (f) => {
  const g = grid(16, 13), [Q, Hl, V] = pen(g);
  const head = (x, y, away) => { Hl(x, x + 3, y, "Q"); Hl(x, x + 3, y + 1, "Q"); Hl(x, x + 3, y + 2, "Q"); Q(x, y - 1, "Q"); Q(x + 3, y - 1, "Q"); if (away) { Q(x + 1, y + 1, "y"); } else { Q(x + 1, y + 1, "y"); Q(x + 3, y + 1, "y"); } };
  if (f < 2) { for (let y = 6; y <= 8; y++) Hl(3, 11, y, "Q"); for (const x of f ? [4, 6, 8, 10] : [3, 7, 9, 11]) V(x, 9, 12, "q"); head(10, 3); V(2, 3, 6, "q"); Q(3, 2, "q"); }
  else if (f < 5) {
    for (let y = 7; y <= 11; y++) Hl(3, 9 - (y < 9 ? 1 : 0), y, "Q"); Hl(3, 10, 12, "q"); Hl(0, 2, 12, "q"); Q(0, 11, "q");
    if (f === 3) { line(g, 7, 7, 10, 4, "Q"); line(g, 8, 8, 11, 5, "Q"); head(10, 2); }
    else if (f === 4) head(3, 3, true);
    else head(6, 3);
  } else {
    for (let y = 4; y <= 10; y++) Hl(5, 8, y, "Q"); V(5, 11, 12, "q"); V(7, 11, 12, "q"); head(6, 1); V(3, 7, 11, "q"); Q(4, 11, "q");
    if (f === 6) { Hl(9, 13, 5, "Q"); Q(13, 4, "Q"); } else { Hl(9, 11, 6, "Q"); }
  }
  return out(g);
};
const CAT = [0, 1, 2, 3, 4, 5, 6].map(cat);
// a house front: snow or eaves by frame; 0 dark window, 1 lit; 2 dark, door open; 3 lit, door open
const house = (f, snow) => {
  const g = grid(30, 36), [Q, Hl, V] = pen(g);
  for (let y = 0; y <= 5; y++) for (let x = Math.max(0, 5 - y); x < 30; x++) Q(x, y, (x + y) % 3 ? "X" : "m");
  if (snow) { Hl(5, 29, 0, "n"); Hl(3, 6, 2, "n"); Hl(1, 3, 4, "n"); }
  for (let y = 6; y < 36; y++) Hl(2, 29, y, y >= 32 ? "A" : "h");
  const lit = f % 2, open = f > 1;
  for (let y = 10; y <= 18; y++) Hl(4, 12, y, lit ? "y" : "q");
  V(8, 10, 18, "t"); Hl(4, 12, 14, "t"); V(3, 9, 19, "t"); V(13, 9, 19, "t"); Hl(3, 13, 9, "t"); Hl(3, 13, 19, "t");
  for (let y = 11; y < 36; y++) Hl(16, 26, y, open ? "k" : "T");
  V(15, 10, 35, "t"); V(27, 10, 35, "t"); Hl(15, 27, 10, "t");
  if (!open) { V(21, 11, 35, "t"); Q(24, 23, "y"); Q(24, 24, "y"); } else V(26, 11, 35, "T");
  return out(g);
};
const HOUSE = [0, 1, 2, 3].map((f) => house(f, false)), HOUSE_SNOW = [0, 1, 2, 3].map((f) => house(f, true));
// a knee-high picket fence with the gate's two posts at its right end
const fence = (() => {
  const g = grid(66, 22), [Q, Hl, V] = pen(g);
  Hl(0, 52, 14, "H"); Hl(0, 52, 18, "H");
  for (let x = 1; x <= 51; x += 5) { V(x, 12, 21, "H"); V(x + 1, 12, 21, "A"); Q(x, 11, "H"); }
  for (const x of [54, 63]) { V(x, 11, 21, "T"); V(x + 1, 11, 21, "t"); Hl(x - 1, x + 2, 10, "t"); Hl(x, x + 1, 9, "t"); } // no higher than the small boy's shoulder
  return out(g);
})();
const FENCE = [fence];
// the oven (a clay dome with a low glow in its mouth), the table, the stool, the lamp, the window, the bench
const oven = () => {
  const g = grid(22, 24), [Q, Hl, V] = pen(g);
  for (const [y, x0, x1] of [[5, 7, 14], [6, 5, 16], [7, 4, 17], [8, 3, 18]]) Hl(x0, x1, y, "h");
  for (let y = 9; y <= 17; y++) Hl(2, 19, y, "h");
  for (let y = 18; y <= 23; y++) Hl(1, 20, y, (y % 3 ? "X" : "m"));
  Hl(8, 13, 10, "k"); Hl(6, 15, 11, "k"); for (let y = 12; y <= 16; y++) Hl(5, 16, y, "k"); Hl(6, 15, 16, "F"); Hl(8, 12, 15, "x"); Hl(4, 17, 17, "A");
  return out(g);
};
const table = () => { const g = grid(48, 11), [, Hl, V] = pen(g); Hl(0, 47, 0, "H"); Hl(0, 47, 1, "T"); for (const x of [2, 44]) { V(x, 2, 10, "t"); V(x + 1, 2, 10, "t"); } Hl(4, 43, 6, "t"); return out(g); };
// where the six rings lie on the board (art px): the back row first, so the front one covers it
const LIE = [[0, 0], [8, 0], [16, 0], [3, 1], [10, 1], [17, 1]];
const board = (n) => {
  const g = grid(24, 7), [Q, Hl] = pen(g);
  Hl(1, 22, 4, "H"); Hl(0, 23, 5, "T"); Hl(0, 23, 6, "t");
  LIE.slice(0, n).forEach(([x, y]) => FLAT.forEach((r, j) => { for (let k = 0; k < r.length; k++) if (r[k] !== ".") Q(x + k, y + j, r[k]); }));
  return out(g);
};
const basket = (n) => {
  const g = grid(14, 10), [Q, Hl] = pen(g);
  for (let i = 0; i < n; i++) { const x = 1 + (i % 3) * 4, y = i > 2 ? 0 : 2; Hl(x, x + 2, y, "y"); Q(x, y + 1, "y"); Q(x + 1, y + 1, "H"); Q(x + 2, y + 1, "Y"); Hl(x, x + 2, y + 2, "Y"); }
  Hl(0, 13, 5, "t"); Hl(0, 13, 6, "T"); Hl(1, 12, 7, "x"); Hl(1, 12, 8, "T"); Hl(2, 11, 9, "x");
  return out(g);
};
const BOARD = [0, 1, 2, 3, 4, 5, 6].map(board), BASKET = [0, 1, 2, 3, 4, 5, 6].map(basket);
const OVEN = [oven()], TABLE = [table()];
const STOOL = [["HHHHHHHHHH", "TTTTTTTTTT", ".t......t.", ".t......t.", ".t......t.", "tt......tt"]];
const LAMP = [["...k...", "...k...", "..kkk..", ".kyyyk.", ".kynyk.", ".kyyyk.", "..kkk.."]];
const windowPane = (dark, snow, rain, fog) => {
  const g = grid(18, 16), [Q, Hl, V] = pen(g);
  for (let y = 0; y < 16; y++) Hl(0, 17, y, "t");
  for (let y = 1; y < 15; y++) Hl(1, 16, y, fog ? (dark ? "A" : "U") : dark ? "c" : snow || rain ? "A" : "v");
  V(8, 1, 14, "H"); Hl(1, 16, 7, "H");
  if (dark && !snow && !rain && !fog) for (const [x, y] of [[3, 3], [12, 2], [14, 11]]) Q(x, y, "n");
  if (snow) for (const [x, y] of [[3, 2], [6, 5], [11, 3], [14, 6], [4, 10], [12, 12], [15, 10]]) Q(x, y, "n");
  if (rain) for (const x of [3, 6, 11, 14]) { V(x, 2 + (x % 3), 4 + (x % 3), "u"); V(x, 9 + (x % 2), 11 + (x % 2), "u"); }
  return out(g);
};
const WINDOWS = [false, true].flatMap((d) => [windowPane(d), windowPane(d, true), windowPane(d, false, true)]).concat([windowPane(false, false, false, true), windowPane(true, false, false, true)]);
const bench = () => { const g = grid(78, 8), [, Hl, V] = pen(g); Hl(0, 77, 0, "H"); Hl(0, 77, 1, "T"); for (const x of [2, 38, 74]) { V(x, 2, 7, "t"); V(x + 1, 2, 7, "t"); } return out(g); };
const BENCH = [bench()];
const eaves = () => { const g = grid(70, 7), [Q] = pen(g); for (let y = 0; y < 6; y++) for (let x = 6 - y; x < 64 + y; x++) Q(x, y, (x + y) % 3 ? "X" : "m"); return out(g); };
const EAVES = [eaves()];
// the hearth: low stones and a bed of embers; 0 glowing, 1 and 2 a patch brighter where the stick stirs
const hearth = (f) => {
  const g = grid(22, 9), [Q, Hl] = pen(g);
  Hl(3, 18, 2, "m"); Hl(2, 19, 3, "r"); Hl(1, 20, 4, "m");
  for (const x of [4, 8, 11, 15, 17]) { Q(x, 3, "F"); Q(x + 1, 2, "d"); Q(x, 4, "F"); }
  if (f) { const a = f === 1 ? 3 : 8; Hl(a + 1, a + 5, 2, "F"); Hl(a, a + 6, 3, "y"); Hl(a + 1, a + 5, 4, "F"); }
  for (let y = 5; y <= 8; y++) Hl(0, 21, y, y % 2 ? "A" : "q");
  for (let x = 3; x < 21; x += 6) { Q(x, 5, "K"); Q(x + 3, 7, "K"); }
  return out(g);
};
const HEARTH = [0, 1, 2].map(hearth);
// the decorated pole: a round bunch of cloth on top, ribbons, kerchiefs, tassels, bells. 0 and 1 swing, 2 streaming, 3 wet
const bunch = (Q, x, y) => { for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) if (a * a + b * b <= 11) Q(x + a, y + b, ["h", "P", "E", "h", "V"][(a * 3 + b * 5 + 40) % 5]); };
const pole = (f) => {
  const g = grid(19, 52), [Q, Hl, V] = pen(g);
  V(9, 4, 51, "t"); V(10, 4, 51, "T");
  ["E", "P", "n", "V", "F"].forEach((c, i) => {
    const side = [-7, -4, 3, 7, 5][i], len = [18, 15, 24, 20, 32][i];
    for (let j = 0; j < len; j++) {
      let x = 9 + side, y = 8 + j;
      if (f === 2) { x = 8 - Math.round(j * 0.35) - (i % 2); y = 6 + i * 4 + Math.round(j * 0.25) + ((j >> 2) % 2); if (j > 22) break; }
      else if (f === 3) x = 9 + (side >> 1);
      else x += Math.round(Math.sin(j / 5 + i + f * 2) * 1.2);
      Q(x, y, c);
    }
  });
  const bell = (x, y) => { Hl(x, x + 1, y, "y"); Hl(x, x + 1, y + 1, "Y"); Q(x, y + 2, "k"); };
  for (const [x, y, c] of [[3, 14, "P"], [13, 20, "E"]]) { const k = f === 2 ? x - 2 : x + (f === 1 ? 1 : 0); for (let r = 0; r < 4; r++) Hl(k + (r > 2 ? 1 : 0), k + 3, y + r, c); Q(k + 1, y + 1, "n"); }
  bell(2 + (f === 1 ? 1 : 0), 27); bell(14 - (f === 1 ? 1 : 0), 12); bell(13, 31);
  Hl(5, 13, 8, "y");
  for (const x of [6, 12]) { V(x, 9, 11, "y"); Hl(x - 1, x + 1, 12, "Y"); }
  bunch(Q, 9, 3);
  return out(g);
};
const POLE = [0, 1, 2, 3].map(pole);
// tilted back over the shoulder: from the hands up and back
const tilted = (f) => {
  const g = grid(30, 30), [Q, Hl, V] = pen(g);
  line(g, 29, 29, 5, 6, "T"); line(g, 28, 29, 4, 6, "t");
  ["E", "P", "n", "V", "F"].forEach((c, i) => {
    const bx = 5 + i * 3, by = 6 + i * 3, len = 9 + (i % 2) * 3;
    for (let j = 1; j < len; j++) {
      const blown = f === 2 || f === 4; // 4: to the front, for a bearer who walks the other way (the wind stays the same)
      const x = f === 2 ? bx - j : f === 4 ? bx + j : bx - (j >> 3) + (f === 1 && j > 4 ? 1 : 0), y = blown ? by + (j >> 2) : by + j;
      Q(x, y, c); Q(x + (blown ? 0 : 1), y + (blown ? 1 : 0), c);
    }
  });
  for (const [x, y] of [[9, 19], [18, 25]]) { Hl(x, x + 1, y, "y"); Hl(x, x + 1, y + 1, "Y"); Q(x, y + 2, "k"); }
  bunch(Q, 4, 4);
  return out(g);
};
const TILTED = [0, 1, 2, 3, 4].map(tilted);

const art = (frames, o) => ({ frames, pal: PI_PAL, ...o });
const ART = (() => {
  const o = {};
  for (const [n, k] of Object.entries(KIDS)) for (const [v, w] of Object.entries(VARIANTS)) o[n + v] = art(KID.map((po) => person(k, po, w)));
  for (const [n, k] of Object.entries(GROWN)) for (const [v, w] of Object.entries(VARIANTS)) {
    if (["baker", "grandpa"].includes(n) && v) continue;
    o[n + v] = art(OLD.map((po) => person(k, po, w)));
  }
  o.totTrail = art(KID.map((po) => person(KIDS.tot, po, { trail: true })));
  for (const n of ["boy", "girl", "tot"]) for (let f = 0; f < 4; f++) {
    o[`${n}Bag${f}`] = art(KID.map((po) => bagOn(KIDS[n], po, f, false)));
    o[`${n}Wet${f}`] = art(KID.map((po) => bagOn(KIDS[n], po, f, true)));
    o[`${n}Hot${f}`] = art(KID.map((po) => bagOn(KIDS[n], po, f, false, true)));
  }
  return Object.assign(o, {
    ring: art(RING, { ring: false }), flat: art([FLAT], { ring: false }), flake: art(FLAKE, { ring: false }), apple: art(APPLE), nuts: art(NUTS), mark: art(MARK, { ring: false }), bells: art(BELLS), hole: art(HOLE, { ring: false }), scarfEnd: art(SCARFEND), dust: art(DUST, { ring: false }),
    steam: art(STEAM, { ring: false }), puff: art(PUFF, { ring: false }), long: art(LEAN.long), mid: art(LEAN.mid), short: art(LEAN.short), cat: art(CAT),
    house: art(HOUSE), houseSnow: art(HOUSE_SNOW), fence: art(FENCE), oven: art(OVEN), table: art(TABLE), board: art(BOARD), basket: art(BASKET), stool: art(STOOL), lamp: art(LAMP),
    window: art(WINDOWS), bench: art(BENCH), eaves: art(EAVES), hearth: art(HEARTH), pole: art(POLE), tilted: art(TILTED),
  });
})();
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// The scenes of each time of day: 0 small hours … 5 night (cell()).
const LISTS = [["bake", "gather"], ["round"], ["round", "embers", "poles"], ["share"], ["stick"], ["stick"]];
const sceneOf = (ctx) => LISTS[cell(ctx)];
function planOf(ctx, st = {}, turn = 0) {
  const f = ctx.family, c = cell(ctx), l = LISTS[c];
  const storm = f === "storm" || f === "exceptional", rain = f === "rain", snow = f === "snow";
  const hot = ctx.temperature >= 25, wind = !rain && !storm && windOf(ctx) >= 2, mild = ctx.temperature >= 8;
  return {
    scene: c === 0 ? l[Math.min(turn, 1)] : l[turn % l.length], cell: c, storm, rain, snow, wind, hot, mild,
    wear: storm ? "Storm" : rain ? "Rain" : snow ? "Snow" : hot ? "Hot" : wind ? "Wind" : mild ? "Mild" : "",
    frost: ctx.band === "freezing", fog: f === "fog", dark: c === 0 || c === 4 || c === 5,
    bag: c === 3 ? 3 : c === 2 ? Math.min(3, Math.max(1, st.bag || 0)) : Math.min(3, st.bag || 0),
    gate: (st.gate || 0) % 2 ? "oldman" : "woman",
    walk: c === 1 || c === 2 ? "call" : c === 0 ? "cross" : c === 3 ? "eat" : "cat",
  };
}
// Who comes on a card w px wide (pure): all three, or the girl's part falls away.
const castFor = (w) => (w >= 215 ? ["boy", "girl", "tot"] : ["boy", "tot"]);
// Where they stand along a gate's card, from its left end: the small boy next to the gate, the host's door behind.
function gateSpots(w) {
  const who = castFor(w), door = w - 38, tot = door - 34, gap = Math.min(56, Math.max(44, Math.floor((tot - 20) / 2)));
  return { who, door, x: who.length === 3 ? { tot, girl: tot - gap, boy: tot - 2 * gap } : { tot, boy: Math.max(20, tot - 60) } };
}

// ---- on the cards
const NAMES = { boy: "big-boy", girl: "girl", tot: "small-boy" };
const HERO = { name: "small-boy" }, GATE = { id: "pi-gate" }; // written out for the self-test's conformance check
const dead = (d) => !d || d.dead || d.leaving;
// The writing behind a stage w px wide and up px high on card c: the card's ink of the height of a line or a small icon.
const writing = (c, w, up) => (Array.isArray(c.ink) ? inkCost({ top: c.top, ink: c.ink.filter((q) => q.b - q.t > 8 && q.b - q.t <= 26) }, c.left + 4, w, up) : 0);
const leftFrom = (a, x, y) => { const p = onActor(a, [x * 2 + 2, y * 2 + 2]); return [p.x, p.y]; };
const kidHand = (a, po) => { const p = KID[po], ty = FY - KIDS[a.kind].G - KIDS[a.kind].T; return leftFrom(a, 15.5 + p.far[0], ty + 1 + p.far[1]); };
const grownHand = (a, po) => { const p = OLD[po], k = GROWN[a.kind], ty = p.chair ? FY - 6 - k.T : FY - k.G - k.T; return leftFrom(a, 15.5 + p.near[0], ty + 1 + p.near[1]); };
const stickTop = (a) => leftFrom(a, 28.5, FY - KIDS[a.kind].G - KIDS[a.kind].T); // held out for the ring (K.out)
const mouthAt = (a) => {
  const k = KIDS[a.kind] || GROWN[a.kind], p = (KIDS[a.kind] ? KID : OLD)[+a.el.dataset.pose] || {};
  return leftFrom(a, 18, (p.sit ? FY - 5 - k.T : p.chair ? FY - 6 - k.T : FY - k.G - k.T) - 2);
};
const move = (from, to) => [from, to].map(([x, y]) => ({ transform: `translate(${Math.round(x)}px,${Math.round(y)}px)` }));
// A small thing of its own on the stage, moved with the hand that holds it.
function thing(X, sp, f, at, name, z = 6) {
  const el = frameEl(sp, f, 0, 0, { attrs: `data-thing="${name}"` });
  if (!X.tied) el.dataset.sfFixed = "";
  el.style.zIndex = z;
  X.run.stage.appendChild(el);
  const T = {
    el, p: at,
    put(p) { T.p = p; el.style.transform = `translate(${Math.round(p[0] - sp.w / 2)}px,${Math.round(p[1] - sp.h / 2)}px)`; return T; },
    go(to, ms) { const from = T.p; T.put(to); return X.C.move(el, move([from[0] - sp.w / 2, from[1] - sp.h / 2], [to[0] - sp.w / 2, to[1] - sp.h / 2]), ms); },
    fade(a, b, ms = 300) { el.style.opacity = String(b); return X.C.move(el, [{ opacity: a }, { opacity: b }], ms); },
    frame: (f) => setFrame(el, sp, f),
    remove: () => el.remove(),
  };
  T.put(at);
  X.things.push(T);
  return T;
}
const wait = async (X, ms) => $(X.C.wait(ms));
const fade = (X, a, to, ms = 500) => {
  const from = a.el.style.opacity === "" ? 1 : +a.el.style.opacity;
  a.el.style.opacity = String(to);
  return X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
};
// A figure's sheet by the weather; a wind blows every cloth to the left, whichever way it looks.
const sheetOf = (X, kind, d, indoor) => {
  if (indoor) return X.S[kind];
  const w = X.plan.wear === "Wind" && d < 0 ? "WindL" : X.plan.wear;
  return X.S[kind + w] || X.S[kind];
};
function pose(X, a, f, d = a.d) {
  if (X.plan.wear === "Wind" && !a.indoor && d !== a.d && a.img) a.img.src = sheetOf(X, a.kind, d, false).url;
  a.el.dataset.pose = f;
  X.C.pose(a, f, d);
}
const step = async (X, a, f, ms, d) => { pose(X, a, f, d != null ? d : a.d); await wait(X, ms); };
// Breath in the cold, beside the mouth, drifting ahead of a walker.
function breathes(X, a) {
  if (!X.plan.frost) return;
  let next = 0, last = null;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, now };
    if (now < next || !shown(a.el)) return;
    next = now + 1500;
    const pace = was && now > was.now ? Math.min(60, (Math.abs(pos.x - was.x) / (now - was.now)) * 1100) : 0;
    const [, y] = mouthAt(a);
    rise(X.run, X.run.stage, X.S.puff, pos.x + pos.d * 12, y + 4, { dx: pos.d * (12 + pace), up: 5, ms: 1100, clear: true });
  }, 200);
}
function figure(X, kind, name, x, d, o = {}) {
  const { C, S, run, plan } = X, indoor = !!o.indoor, look = LOOKS.of(X.ctx, { indoor });
  const a = C.actor(sheetOf(X, kind, d, indoor), name, { speed: o.speed || X.speed, cycle: 560, n: 4, dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, glow: look.glow ? 80 : 0, sweat: false }) });
  a.kind = kind; a.indoor = indoor;
  a.img = a.el.querySelector(".fr img");
  a.el.style.opacity = "0";
  a.el.style.zIndex = o.z != null ? o.z : 3;
  if (KIDS[kind] && kind !== "vchild") {
    const wet = !indoor && (plan.rain || plan.storm);
    C.wear(a, S[`${kind}${wet ? "Wet" : !indoor && plan.hot ? "Hot" : "Bag"}${o.bag || 0}`], "bag");
  }
  C.place(a, x, o.y != null ? o.y : X.y, d);
  pose(X, a, o.pose != null ? o.pose : KIDS[kind] ? K.stand : A.stand, d);
  if (!indoor) breathes(X, a);
  return a;
}
// Walks to x; `walkAt`: a walk of its own (two frames, the hands as they are).
async function walk(X, a, x, walkAt = 0) {
  if (Math.abs(x - a.x) < 2) return true;
  const then = walkAt ? walkAt : KIDS[a.kind] ? K.stand : A.stand;
  pose(X, a, walkAt || 0, x < a.x ? -1 : 1);
  delete a.el.dataset.pose;
  if (walkAt) a.carry = walkAt;
  const ok = await $(X.C.walk(a, null, x));
  if (walkAt) a.carry = null;
  pose(X, a, then);
  return ok;
}
const spot = (a, x) => ({ transform: `translate(${Math.round(x - a.w / 2)}px,${Math.round(a.y - a.h)}px)` });
// Appears at the card's end walking, and walks on to x.
async function enters(X, a, x, walkAt = 0) {
  fade(X, a, 1, 450);
  await walk(X, a, x, walkAt);
}
// Walks on to x, fading over the last stretch, still walking.
async function leaves(X, a, x, over = 30, walkAt = 0) {
  const ms = (Math.abs(x - a.x) / a.speed) * 1000, tail = Math.min(ms, (over / a.speed) * 1000);
  await $(Promise.all([walk(X, a, x, walkAt), X.C.wait(ms - tail).then((ok) => ok && fade(X, a, 0, tail))]));
}
// The shouted greeting: sharp marks at every mouth.
const shout = (X, who) => { for (const a of who) { const [x, y] = mouthAt(a); rise(X.run, X.run.stage, X.S.mark, x + a.d * 12, y + 6, { dx: a.d * 7, up: 5, ms: 900, hold: 0.7, cls: "pi-shout", clear: true }); } };
// Round holes the sticks leave beside the footprints.
function holes(X, a) {
  if (!X.plan.snow || !X.tied) return;
  let last = null;
  follow(X.run, a.el, (pos) => {
    if (a.hopping || !shown(a.el) || (last != null && Math.abs(pos.x - last) < 48)) return;
    last = pos.x;
    thing(X, X.S.hole, pos.d < 0 ? 1 : 0, [pos.x - pos.d * 4, pos.y - 4], "hole", 1);
  }, 120);
}
// ---- the decorations
function deco(X, key, card, w, h, draw, data = {}) {
  const d = X.run.decorate({
    id: `pi-${key}`, zone: "top-left", slide: false, w, h, inset: 4, sink: 2, data: { el: card.el, ...data },
    pick: (cs, me) => cs.filter((c) => c.el === me.data.el),
    draw, grow: (box) => fadeIn(box, 600), leave: (g) => fadeOut(g, 600),
  });
  X.run.pi.decos.push(d);
  return d;
}
const setData = (d, o) => { if (!dead(d)) { Object.assign(d.data, o); DECOR.redraw(d); } };
const clearAway = (W) => { const gone = (W.decos || []).splice(0).filter((d) => d && !d.dead).map((d) => DECOR.retire(d)); return gone.length ? Promise.all(gone) : null; };
// The scene leaves together: people, things and what stands on the card.
async function allGone(X, people) {
  const gone = clearAway(X.run.pi);
  await $(Promise.all([...people.map((a) => fade(X, a, 0, 600)), ...X.things.map((t) => t.fade(1, 0, 600))]));
  await gone;
}
const pin = (d, sp, f, x, y, attrs = "", style = "") => frameHtml(sp, f, x, y, { attrs, style });
function gateOn(X, card) {
  const w = card.width - 8, S = X.S;
  return deco(X, GATE.id.slice(3), card, w, 74, (box) => {
    const sp = X.plan.snow ? S.houseSnow : S.house;
    const left = box.w - sp.w;
    box.el.innerHTML = pin(box, S.fence, 0, left - S.fence.w + 18, box.h - S.fence.h + 2, "data-fence", "opacity:.5")
      + pin(box, sp, box.data.f, left, box.h - sp.h + 2, `data-house="${box.data.f}"`, "opacity:.55")
      + (X.plan.snow ? `<i data-postsnow style="position:absolute;left:${left - 16}px;top:${box.h - 26}px;width:12px;height:4px;background:#fff;border:1px solid #a8c4dc;border-radius:3px"></i>` : "");
  }, { f: 0 });
}
function roomOn(X, card, draw, data) {
  return deco(X, "room", card, 210, 86, (box) => {
    const dark = X.plan.cell === 0 ? 1 : 0, win = X.plan.fog ? 6 + dark : dark * 3 + (X.plan.snow ? 1 : X.plan.rain || X.plan.storm ? 2 : 0);
    box.el.innerHTML = `<div data-room style="position:absolute;inset:0 0 2px 0;background:rgba(214,166,104,0.4);border:2px solid rgba(110,74,42,0.55);border-width:0 2px;border-radius:6px 6px 0 0"></div>` + draw(box, win);
  }, data);
}

// ---- the scenes on a card
async function round(X) {
  const { C, S, run, plan, card } = X, W = run.pi;
  const L = card.left + 4, w = card.width - 8, spots = gateSpots(w);
  const gates = [X.card, ...(X.second ? [X.second] : [])];
  const decos = gates.map((c) => gateOn(X, c));
  const D = decos[0]; // X.card is the gate whose turn it is
  const who = spots.who.slice().reverse(); // the small boy leads
  const end = L + 14;
  const far = L + spots.x.tot - end;
  X.speed = Math.max(48, far / 6) * (plan.storm ? LOOKS.HURRY : 1);
  if (plan.fog) { for (let i = 0; i < 2; i++) { rise(run, run.stage, S.mark, end + 24, X.y - 24, { dx: 8, up: 6, ms: 900, cls: "pi-shout", clear: true }); await wait(X, 600); } }
  const kids = {};
  const coming = [];
  // in a storm they shout huddled by the gate's post
  const first = plan.storm ? Object.fromEntries(who.map((k, i) => [k, spots.x.tot - 6 - i * 28])) : spots.x;
  for (const [i, kind] of who.entries()) {
    const a = figure(X, kind, NAMES[kind], end, 1, { bag: plan.bag });
    kids[kind] = a;
    coming.push((async () => {
      await wait(X, Math.round((i * 38000) / X.speed));
      if (plan.wind && kind === "tot") { fade(X, a, 1, 450); a.carry = K.cap; } else fade(X, a, 1, 450);
      if (!i) holes(X, a); // the leader's trail: several on one line run together
      await walk(X, a, L + first[kind]);
      a.carry = null;
      pose(X, a, K.stand, 1);
    })());
  }
  await $(Promise.all(coming).then(() => true));
  const all = Object.values(kids);
  await wait(X, 700);
  // 2: the greeting, all together, with one knock of the sticks
  for (let i = 0; i < 2; i++) {
    for (const a of all) pose(X, a, K.shoutUp);
    await wait(X, 420);
    for (const a of all) pose(X, a, K.shout);
    shout(X, all);
    await wait(X, 800);
    for (const a of all) pose(X, a, K.stand);
    await wait(X, 300);
  }
  if (plan.storm) {
    await $(Promise.all(all.filter((a) => a !== kids.tot).map((a) => walk(X, a, L + spots.x[a.kind]).then(() => pose(X, a, K.stand, 1)))).then(() => true));
  }
  // 3: the window lights, the host comes out of the doorway
  setData(D, { f: 1 }); await wait(X, 800);
  setData(D, { f: 3 }); await wait(X, 300);
  const hostKind = plan.gate, door = L + w - 17; // the middle of the open door
  const host = figure(X, hostKind, hostKind === "woman" ? "woman" : "old-man", door, -1, { z: 2, speed: 46 });
  await $(fade(X, host, 1, 600));
  // the fanning is done in the doorway, away from every head
  if (plan.hot) { for (let i = 0; i < 3; i++) { await step(X, host, A.fan1, 250, -1); await step(X, host, A.fan2, 250, -1); } pose(X, host, A.stand, -1); }
  const tot = kids.tot;
  pose(X, tot, K.out, 1);
  // 4: the ring over the top of the small boy's stick; it slides down to his hand
  const reach = (p, po) => { const h = grownHand(host, po); return Math.round(host.x + (p[0] - h[0])); };
  pose(X, host, A.high, -1);
  const top = stickTop(tot);
  pose(X, host, A.stand, -1);
  await walk(X, host, reach([top[0] + 2, top[1]], A.high));
  pose(X, host, A.stand, -1);
  const ring = thing(X, S.ring, 0, grownHand(host, A.stand), "ring");
  await $(ring.fade(0, 1, 250));
  pose(X, host, A.high, -1);
  await $(ring.go([top[0], top[1] - 4], 500));
  await wait(X, 900);
  pose(X, tot, K.outLook);
  const grip = [top[0] - 4, X.y - 13];
  await $(ring.go([grip[0], grip[1]], 900));
  pose(X, host, A.stand, -1);
  await wait(X, 1300);
  // 5: a ring for the girl, an apple and nuts into the big boy's open bag
  let girlRing = null;
  if (kids.girl) {
    const g = kids.girl, hand = kidHand(g, K.take);
    await walk(X, host, reach(hand, A.low));
    pose(X, host, A.stand, -1);
    girlRing = thing(X, S.ring, 0, grownHand(host, A.stand), "ring2");
    await $(girlRing.fade(0, 1, 250));
    pose(X, g, K.take); pose(X, host, A.low, -1);
    await $(girlRing.go(kidHand(g, K.take), 450));
    await wait(X, 800);
    pose(X, host, A.stand, -1);
  }
  const boy = kids.boy;
  await walk(X, host, reach(kidHand(boy, K.bag), A.low));
  pose(X, boy, K.bag);
  const mouth = kidHand(boy, K.bag);
  for (const [sp, name] of [[S.apple, "apple"], [S.nuts, "nuts"]]) {
    pose(X, host, A.stand, -1);
    const t = thing(X, sp, 0, grownHand(host, A.stand), name);
    await $(t.fade(0, 1, 250));
    pose(X, host, A.low, -1);
    await $(t.go([mouth[0], mouth[1] - 3], 500));
    await wait(X, 600);
    await $(t.go([mouth[0], mouth[1] + 3], 350));
    await $(t.fade(1, 0, 200));
    t.remove();
  }
  await wait(X, 500);
  pose(X, host, A.stand, -1);
  // 6: the girl stows hers, the small boy lifts his off over the top and bites
  if (girlRing) {
    const g = kids.girl;
    pose(X, g, K.stow);
    await $(girlRing.go(kidHand(g, K.stow), 500));
    await $(girlRing.fade(1, 0, 300));
    girlRing.remove();
    pose(X, g, K.stand);
  }
  pose(X, boy, K.stand);
  pose(X, tot, K.liftOut);
  await $(ring.go([top[0], top[1] - 4], 600));
  await $(ring.go(kidHand(tot, K.hold), 450));
  pose(X, tot, K.hold);
  await wait(X, 250);
  pose(X, tot, K.bite);
  const m = kidHand(tot, K.bite);
  await $(ring.go([m[0] + 4, m[1]], 350));
  await wait(X, 400);
  ring.frame(1);
  pose(X, tot, K.hold);
  await $(ring.go(kidHand(tot, K.hold), 300));
  // the other two wave; the host goes in; they go on to the next gate
  const others = all.filter((a) => a !== tot);
  for (let i = 0; i < 4; i++) { for (const a of others) pose(X, a, i % 2 ? K.wave2 : K.wave1); await wait(X, 320); }
  for (const a of others) pose(X, a, K.stand);
  host.speed = 70;
  await walk(X, host, door);
  pose(X, host, A.stand, -1);
  await wait(X, 500);
  // the door closes on the host
  setData(D, { f: 1 });
  await $(fade(X, host, 0, 300));
  diaryMark(X.D, "gate", (X.D.st.gate || 0) + 1);
  diaryMark(X.D, "bag", Math.min(3, (X.D.st.bag || 0) + 1));
  ring.remove();
  const eaten = wearFrame(tot.el, S.ring, 28, 40, "ring", 1);
  tot.carry = null;
  const off = card.left + card.width - 12;
  const speed = Math.max(52, (off - L - spots.x.boy) / 5) * (plan.storm ? LOOKS.HURRY : 1);
  const going = [];
  for (const a of all) {
    a.speed = speed;
    going.push(leaves(X, a, off, 30, a === tot ? K.holdWalk : 0));
  }
  await $(Promise.all(going).then(() => true));
  eaten.remove();
  await allGone(X, []);
}
async function gather(X) {
  const { C, S, plan, card } = X, L = card.left, w = card.width;
  const three = castFor(w - 8).length === 3;
  const gx = L + Math.max(34, Math.round(w / 2) - 50);
  const boyX = three ? gx + 88 : Math.max(L + 40, gx - 10);
  const boy = figure(X, "boy", NAMES.boy, three ? L + w - 16 : L + 14, three ? -1 : 1, { bag: plan.bag, speed: 70 });
  await enters(X, boy, boyX);
  pose(X, boy, K.stand, three ? -1 : 1);
  for (let i = 0; i < 2; i++) {
    await step(X, boy, K.up, 320);
    await step(X, boy, K.stand, 120);
    rise(X.run, X.run.stage, S.dust, boy.x + boy.d * 12, X.y + 1, { up: 5, ms: 600, dx: 0 });
    await wait(X, 300);
  }
  const speed = Math.min(110, Math.max(44, w / 7));
  const girl = three ? figure(X, "girl", NAMES.girl, L + 14, 1, { bag: plan.bag, speed }) : null;
  const tot = figure(X, "tot", NAMES.tot, L + w - 16, -1, { bag: 0, speed: speed * 1.6, z: 2 });
  const plain = tot.img.src;
  tot.img.src = S.totTrail.url;
  const totX = three ? gx + 30 : gx + 30;
  await $(Promise.all([girl ? enters(X, girl, gx) : true, (async () => { await wait(X, 700); await enters(X, tot, totX); })()]).then(() => true));
  pose(X, tot, K.stand, -1);
  const winder = girl || boy;
  await wait(X, 300);
  if (girl) {
    pose(X, girl, K.crook, 1);
    const neck = [tot.x - 6, X.y - 18];
    const end = thing(X, S.scarfEnd, 0, [tot.x + 12, neck[1]], "scarfend");
    await wait(X, 300);
    await $(end.go(kidHand(girl, K.wind1), 500));
    for (let i = 0; i < 2; i++) {
      pose(X, girl, K.wind1); await $(end.go([neck[0] + 10, neck[1] - 1], 420));
      pose(X, girl, K.wind2); await $(end.go([neck[0] - 2, neck[1] + 4], 420));
    }
    tot.img.src = plain;
    await $(end.fade(1, 0, 250)); end.remove();
    pose(X, girl, K.wind1); await wait(X, 500);
    pose(X, girl, K.stand);
  } else { await wait(X, 800); tot.img.src = plain; }
  if (plan.frost) for (let i = 0; i < 4; i++) { for (const a of [boy, winder, tot]) pose(X, a, i % 2 ? K.stand : K.stamp); await wait(X, 300); }
  const all = [girl, tot, boy].filter(Boolean);
  await wait(X, 400);
  for (const a of all) pose(X, a, K.up, 1);
  await wait(X, 900);
  // off together along the card, the front one first
  const off = L + w - 12;
  const order = all.slice().sort((a, b) => b.x - a.x);
  const s2 = Math.max(44, (off - gx) / 5) * (plan.storm ? LOOKS.HURRY : 1);
  await $(Promise.all(order.map((a, i) => (async () => {
    pose(X, a, K.stand, 1);
    await wait(X, i * 250);
    a.speed = s2; if (!i) holes(X, a);
    await leaves(X, a, off);
  })())).then(() => true));
}
async function bake(X) {
  const { C, S, plan, card } = X, x0 = card.left + 4, y = X.y;
  roomOn(X, card, (box, win) => pin(box, S.window, win, box.w - 40, 2, "data-window") + pin(box, S.oven, 0, 2, box.h - S.oven.h + 2, "data-oven", X.busy ? "opacity:.6" : "")
    + pin(box, S.lamp, 0, 92, 2, "data-lamp") + steadyGlowHtml(70, 100, 14, { opacity: 0.8 }) + pin(box, S.stool, 0, box.w - 28, box.h - S.stool.h + 2, "data-stool"));
  const woman = figure(X, "baker", "woman", x0 + 50, -1, { indoor: true, pose: A.low, speed: 34, z: 2 });
  const solid = X.busy ? 0.6 : 1;
  const tEl = thing(X, S.table, 0, [x0 + 126, y - S.table.h / 2], "table", 4);
  const basketT = thing(X, S.basket, 0, [x0 + 160, y - 20 - S.basket.h / 2], "basket", 6);
  const catT = thing(X, S.cat, 2, [x0 + 190, y - 12 - S.cat.h / 2 + 4], "cat", 3);
  catT.el.firstChild.style.transform = "scaleX(-1)";
  await $(Promise.all([fade(X, woman, 1, 600), tEl.fade(0, solid, 600), basketT.fade(0, 1, 600), catT.fade(0, 1, 600)]));
  // the board, a cloth at each end, is drawn out of the oven's mouth and stays at the height of her hands
  const half = S.board.w / 2, mouth = x0 + 30, level = (bottom) => y - bottom - S.board.h / 2;
  const b = thing(X, S.board, 6, [mouth - half, level(18)], "board", 5);
  for (const s of [-1, 1]) { const el = document.createElement("i"); el.dataset.cloth = "1"; el.style.cssText = `position:absolute;left:${s < 0 ? 0 : S.board.w - 11}px;top:${S.board.h - 6}px;width:9px;height:6px;background:#f1ead8;border:1px solid #a8a090;border-radius:3px`; b.el.appendChild(el); }
  b.el.style.clipPath = `inset(0 0 0 ${S.board.w}px)`;
  await wait(X, 500);
  // she steps back with its end in her hand
  const back = x0 + 98, end = [mouth + half, level(21)];
  const tr = (p) => `translate(${Math.round(p[0] - half)}px,${Math.round(p[1] - S.board.h / 2)}px)`;
  const from = tr(b.p), to = tr(end);
  b.p = end; b.el.style.transform = to; b.el.style.clipPath = "inset(0 0 0 0px)";
  await $(Promise.all([
    C.move(woman.el, [spot(woman, woman.x), spot(woman, back)], 1500),
    C.move(b.el, [{ transform: from, clipPath: `inset(0 0 0 ${S.board.w}px)` }, { transform: to, clipPath: "inset(0 0 0 0px)" }], 1500),
  ]));
  C.place(woman, back, y, -1);
  // before her, in both hands, and to the table
  pose(X, woman, A.carry, -1);
  await $(b.go([woman.x, level(21)], 450));
  await wait(X, 300);
  const stepTo = async (x, ms, held) => {
    const d = x - woman.x;
    await $(Promise.all([C.move(woman.el, [spot(woman, woman.x), spot(woman, x)], ms), ...(held ? [held.go([held.p[0] + d, held.p[1]], ms)] : [])]));
    C.place(woman, x, y, woman.d);
  };
  await stepTo(x0 + 106, 700, b);
  await $(b.go([x0 + 106, level(20)], 300));
  await wait(X, 400);
  pose(X, woman, A.stand, -1);
  if (plan.frost) for (const p of [b.p, basketT.p]) rise(X.run, X.run.stage, S.steam, p[0], p[1] - 12, { up: 18, ms: 1800, clear: true });
  // the rings, one by one, into the basket; the cat stretches its neck, a finger, it looks away
  const basketAt = [basketT.p[0] - 6, basketT.p[1] - 6];
  for (let i = 5; i >= 0; i--) {
    const [lx, ly] = LIE[i], at = [b.p[0] - half + lx * 2 + 7, b.p[1] - S.board.h / 2 + ly * 2 + 4];
    pose(X, woman, A.pick, -1);
    await stepTo(Math.round(at[0] + 19), 220);
    const r = thing(X, S.flat, 0, at, "ring", 7);
    b.frame(i);
    await $(r.go([woman.x - 19, y - 27], 150));
    // her hand carries it over, at the height of the table
    const put = Math.round(basketAt[0] - 19);
    await $(r.go([woman.x, y - 27], 120));
    pose(X, woman, A.pick, 1);
    const d = put - woman.x;
    await $(Promise.all([stepTo(put, 300), r.go([r.p[0] + 19, r.p[1]], 150).then(() => r.go([put + 19, y - 27], 150))]));
    await $(r.go(basketAt, 150));
    basketT.frame(6 - i);
    r.remove();
    if (i === 3) {
      catT.frame(3);
      await wait(X, 1100);
      pose(X, woman, A.finger, 1);
      await wait(X, 700);
      catT.frame(4);
      await wait(X, 900);
    }
  }
  if (plan.frost) rise(X.run, X.run.stage, S.steam, basketT.p[0], basketT.p[1] - 8, { up: 18, ms: 1800, clear: true });
  pose(X, woman, A.stand, -1);
  await wait(X, 1800);
  await allGone(X, [woman]);
}
async function embers(X) {
  const { C, S, card } = X, x0 = card.left + 4, y = X.y;
  roomOn(X, card, (box, win) => pin(box, S.window, win, 6, -2, "data-window"));
  const fire = deco(X, "hearth", card, 210, 40, (box) => { box.el.innerHTML = steadyGlowHtml(60, 186, 30, { opacity: 0.6 }) + pin(box, S.hearth, box.data.f, box.w - S.hearth.w - 2, box.h - S.hearth.h + 2, `data-hearth="${box.data.f}"`, X.busy ? "opacity:.6" : ""); }, { f: 0 });
  const girl = figure(X, "girl", NAMES.girl, x0 + 18, 1, { indoor: true, bag: X.plan.bag });
  const tot = figure(X, "tot", NAMES.tot, x0 + 54, 1, { indoor: true, bag: 0 });
  const man = figure(X, "grandpa", "old-man", x0 + 96, 1, { indoor: true, pose: A.chair, z: 2 });
  const boy = figure(X, "boy", NAMES.boy, x0 + 140, 1, { indoor: true, bag: X.plan.bag });
  await $(Promise.all([girl, tot, man, boy].map((a) => fade(X, a, 1, 600))));
  await wait(X, 600);
  for (let i = 0; i < 3; i++) {
    pose(X, boy, K.stir1);
    await $(fadeFrame(X.run, fire, 1, 900));
    pose(X, boy, K.stir2);
    shout(X, [boy]);
    await $(fadeFrame(X.run, fire, 2, 900));
    pose(X, man, A.chairNod);
    pose(X, boy, K.stir1);
    await $(fadeFrame(X.run, fire, 0, 900));
    pose(X, man, A.chair);
    await wait(X, 300);
  }
  pose(X, boy, K.stand, 1); await wait(X, 500);
  pose(X, boy, K.take, -1);
  await wait(X, 300);
  const apple = thing(X, S.apple, 0, grownHand(man, A.chair), "apple");
  await $(apple.fade(0, 1, 250));
  pose(X, man, A.chairGive);
  await $(apple.go(grownHand(man, A.chairGive), 400));
  await $(apple.go(kidHand(boy, K.take), 350));
  await wait(X, 700);
  pose(X, man, A.chair);
  await wait(X, 1200);
  await allGone(X, [girl, tot, man, boy]);
}
async function share(X) {
  const { C, S, plan, card } = X, x0 = card.left + 4, w = card.width - 8, y = X.y;
  const three = w >= 190;
  const bx = Math.max(2, Math.round(w / 2) - 82);
  const wet = plan.rain || plan.storm;
  deco(X, "bench", card, w, 100, (box) => {
    box.el.innerHTML = `<div data-wall style="position:absolute;left:${bx}px;top:${box.h - 88}px;width:${Math.min(180, w - bx)}px;height:88px;background:rgba(239,230,210,0.42);border:2px solid rgba(110,74,42,0.5);border-bottom:0"></div>`
      + pin(box, S.window, (plan.fog ? 6 : plan.snow ? 1 : wet ? 2 : 0), bx + 66, box.h - 86, "data-window", "opacity:.7")
      + (wet ? pin(box, S.eaves, 0, bx + 10, box.h - 100, "data-eaves") : "")
      + pin(box, S.bench, 0, bx + 4, box.h - S.bench.h + 1, "data-bench", X.busy ? "opacity:.6" : "")
      + pin(box, S.long, 0, bx + 1, box.h - S.long.h + 2, 'data-leans="0"') + pin(box, S.mid, 0, bx + 146, box.h - S.mid.h + 2, 'data-leans="1"', "transform:scaleX(-1)")
      + (three ? pin(box, S.short, 0, bx + 162, box.h - S.short.h + 2, 'data-leans="2"', "transform:scaleX(-1)") : "");
  });
  const L = x0 + bx;
  const boy = figure(X, "boy", NAMES.boy, L + 24, 1, { pose: K.sit, bag: 3 });
  const girl = three ? figure(X, "girl", NAMES.girl, L + 74, 1, { pose: K.sit, bag: 3 }) : null;
  const tot = figure(X, "tot", NAMES.tot, L + (three ? 126 : 84), -1, { pose: K.sit, bag: 3 });
  const all = [boy, girl, tot].filter(Boolean);
  await $(Promise.all(all.map((a) => fade(X, a, 1, 600))));
  await wait(X, 400);
  const seat = y - 14;
  const lay = async (a, sp, dx, f = 0) => {
    pose(X, a, K.lay);
    const t = thing(X, sp, f, kidHand(a, K.sit), "laid");
    await $(t.fade(0, 1, 200));
    await $(t.go([a.x + a.d * dx, seat - sp.h / 2 + 3], 450));
    pose(X, a, K.sit);
  };
  await lay(boy, S.ring, 24); await lay(tot, S.apple, 22);
  if (girl) await lay(girl, S.nuts, 24);
  await lay(boy, S.apple, 36);
  await wait(X, 500);
  // the small boy counts, runs out of fingers, and goes on with the girl's
  for (let i = 0; i < 3; i++) await step(X, tot, K.count1 + i, 600);
  const other = girl || boy;
  pose(X, other, K.give, 1);
  await step(X, tot, K.give, 500, -1);
  for (let i = 0; i < 2; i++) { await step(X, tot, K.count1, 350); await step(X, tot, K.give, 350); }
  await step(X, tot, K.sit, 300);
  // she breaks a ring and gives him the bigger half
  const giver = other;
  pose(X, giver, K.give, 1);
  const c = kidHand(giver, K.give);
  const whole = thing(X, S.ring, 0, c, "break");
  await $(whole.fade(0, 1, 300));
  await wait(X, 600);
  const big = thing(X, S.ring, 1, [c[0] + 3, c[1]], "half"), small = thing(X, S.ring, 3, [c[0] - 5, c[1]], "half");
  whole.remove();
  await $(Promise.all([big.go([c[0] + 8, c[1] - 2], 300), small.go([c[0] - 8, c[1]], 300)]));
  await wait(X, 600);
  pose(X, tot, K.give, -1);
  await $(big.go(kidHand(tot, K.give), 600));
  await wait(X, 700);
  await $(small.go(kidHand(giver, K.sit), 400));
  pose(X, giver, K.sit);
  await $(big.go(mouthAt(tot).map((v, i) => v + (i ? 4 : -4)), 400));
  await wait(X, 500);
  big.frame(3);
  await $(big.go(kidHand(tot, K.give), 400));
  await wait(X, 1500);
  await allGone(X, all);
}
async function stick(X) {
  const { S, plan, card } = X, x0 = card.left + 4, w = card.width - 8, y = X.y;
  const hx = Math.max(24, Math.min(w - 66, Math.round(w / 2)));
  deco(X, "house", card, w, 74, (box) => { const sp = plan.snow ? S.houseSnow : S.house; box.el.innerHTML = pin(box, sp, 1, hx, box.h - sp.h + 2, 'data-house="1"', "opacity:.55"); });
  const put = (sp, x) => thing(X, sp, 0, [x0 + x, y - sp.h / 2 + 2], "leaning", 2);
  const sticks = [put(S.long, hx + 11), put(S.mid, hx + 26), put(S.short, hx + 42)]; // all three against the house
  const hang = [x0 + hx + 48, y - S.short.h + 12];
  const ring = thing(X, S.ring, 0, hang, "hung", 4);
  ring.el.style.transformOrigin = `${S.ring.w / 2}px 0`;
  await $(Promise.all([...sticks, ring].map((t) => t.fade(0, 1, 600))));
  const cat = X.C.actor(S.cat, "cat", { speed: 34, cycle: 400, n: 2, stand: 2 });
  cat.el.style.opacity = "0";
  cat.el.style.zIndex = 5;
  const start = Math.min(card.left + card.width - 18, x0 + hx + 100);
  X.C.place(cat, start, y, -1);
  fade(X, cat, 1, 500);
  await $(X.C.walk(cat, null, hang[0] + 16));
  X.C.pose(cat, 5, -1);
  await wait(X, 900);
  for (let i = 0; i < 3; i++) {
    X.C.pose(cat, 6, -1);
    const base = ring.el.style.transform;
    await wait(X, 150);
    await $(X.C.move(ring.el, [0, -22, 16, -9, 0].map((d) => ({ transform: `${base} rotate(${d}deg)` })), 900));
    X.C.pose(cat, 5, -1);
    await wait(X, 400);
  }
  X.C.pose(cat, 2, -1);
  await wait(X, 2200);
  await allGone(X, [cat]);
}
// The village behind the tall poles, over the cards.
async function poles(X, legs, cards) {
  const { C, S, plan, run } = X;
  const narrow = Math.max(...cards.map((c) => c.width)) < 220;
  const room = Math.min(...cards.map((c) => c.room));
  const tilt = room < 120; // upright in a storm too: a slanting pole would cross faces
  const list = [
    ...Array.from({ length: narrow ? 1 : 3 }, () => ["bearer", "bearer"]),
    ["vman", "villager"], ["vwoman", "villager"],
    ...(narrow ? [] : [["tot", NAMES.tot], ["girl", NAMES.girl], ["boy", NAMES.boy], ["gran", "old-woman"]]),
  ];
  const len = legs.reduce((s, g) => s + Math.abs(g.x1 - g.x0), 0);
  const speed = Math.max(44, len / 15) * (plan.storm ? LOOKS.HURRY : 1);
  const d = legDir(legs[0]);
  const frame = plan.storm || plan.wind ? 2 : plan.rain ? 3 : 0;
  const M = list.map(([kind, name]) => {
    const a = figure(X, kind, name, legs[0].x0, d, { bag: plan.bag, speed });
    a.el.style.opacity = "0";
    if (kind === "bearer") {
      const sp = tilt ? S.tilted : S.pole;
      // the pole's column at the hands; tilted, its foot at the hands
      const box = tilt ? wearFrame(a.el, sp, 50 - sp.w, 36 - sp.h + 2, "pole", frame) : wearFrame(a.el, sp, 30, -50, "pole", frame);
      box.dataset.tilt = tilt ? "1" : "0";
      // the wind is one way: the ribbons stream to the left whichever way the bearer looks
      box.style.zIndex = tilt ? -1 : 2; // a slanting pole goes behind the head
      if (d < 0 && frame === 2 && !tilt) box.firstChild.style.transform = "scaleX(-1)";
      if (!tilt) a.el.dataset.sfReach = "50";
      // his two hands round the pole, in front of it
      for (const top of tilt ? [30, 36] : [30, 38]) { const grip = document.createElement("i"); grip.dataset.grip = "1"; grip.style.cssText = `position:absolute;left:${tilt ? 46 : 49}px;top:${top}px;width:6px;height:4px;background:#f2c29b;border:1px solid #5a3a28;border-radius:2px;z-index:3`; a.el.querySelector(".fl").appendChild(grip); }
      a.pole = box;
    }
    if (kind === "gran") {
      // the village child is drawn with her, so the two hands never part, over a hop between cards too
      const sp = sheetOf(X, "vchild", d, false);
      a.child = wearFrame(a.el, sp, 28, a.h - sp.h, "child", K.held);
      a.childSheet = sp;
      a.el.dataset.sfReach = "40";
    }
    return { a, kind, i: 0 };
  });
  const WALK = { bearer: A.pole, vman: 0, vwoman: 0, gran: A.lead, tot: 0, girl: 0, boy: 0 };
  let i = 0;
  const walking = [];
  let along = 0;
  for (const m of M) {
    const { a, kind } = m;
    const prev = M[i - 1];
    const gap = i === 0 ? 0 : kind === "gran" ? 62 : prev.kind === "bearer" ? 54 : 34;
    along += gap;
    const delay = (along / speed) * 1000;
    walking.push((async () => {
      await wait(X, delay);
      fade(X, a, 1, 450);
      if (m === M[0]) holes(X, a);
      for (let g = 0; g < legs.length; g++) {
        const leg = legs[g], dir = legDir(leg);
        if (g) { a.hopping = true; await $(legHop(C, a, leg, WALK[kind])); a.hopping = false; }
        a.d = dir;
        if (m.a.pole && frame === 2) { if (tilt) setFrame(m.a.pole, S.tilted, dir < 0 ? 4 : 2); else m.a.pole.firstChild.style.transform = dir < 0 ? "scaleX(-1)" : ""; }
        const last = g === legs.length - 1;
        if (last) await leaves(X, a, leg.x1, 30, WALK[kind]);
        else await walk(X, a, leg.x1, WALK[kind]);
      }
    })());
    i++;
  }
  // a small mark at the bells with each step; snow is shaken off the ribbons
  let rang = 0;
  const ringing = (async () => {
    while (await C.wait(560)) {
      let any = false;
      for (const m of M) if (m.a.child) setFrame(m.a.child, m.a.childSheet, K.held + (rang % 2 ? 2 : 0));
      for (const m of M) if (m.a.pole && shown(m.a.el)) {
        const r = actorAt(m.a.el);
        if (!r) continue;
        any = true;
        rise(run, run.stage, S.bells, r.x + r.d * (tilt ? -20 : 24), r.y - (tilt ? 62 : 92), { up: 5, ms: 500, dx: rang % 2 ? 6 : -6, cls: "pi-bell", clear: true });
        if (plan.snow && rang % 2 === 0) for (const [fx, fy] of [[6, 70], [18, 62], [28, 78]]) rise(run, run.stage, S.flake, r.x + r.d * fx, r.y - (tilt ? fy - 25 : fy), { up: -22, dx: -8, ms: 1200, clear: true });
        if (!plan.storm && !plan.wind && !plan.rain) setFrame(m.a.pole, tilt ? S.tilted : S.pole, rang % 2);
      }
      rang++;
      if (!any && rang > 12) break;
      if (!M.some((m) => m.a.pole && m.a.el.isConnected && +m.a.el.style.opacity !== 0)) break;
    }
  })().catch(() => {});
  await $(Promise.all(walking).then(() => true));
  await ringing;
}

// ---- along the bottom of the screen
async function alongBottom(run, ctx, plan) {
  const S = sprites();
  const speed = Math.max(48, innerWidth / 12) * (plan.storm ? LOOKS.HURRY : 1);
  return castPass(run, { legs: null, speed, cycle: 560 }, async (C) => {
    const X = { run, ctx, plan, S, C, speed, y: innerHeight - 2, things: [], tied: false };
    run.stage.dataset.piScene = "walk";
    try {
      if (plan.walk === "cat") {
        const cat = C.actor(S.cat, "cat", { speed: Math.max(34, innerWidth / 14), cycle: 400, n: 2, stand: 2 });
        await C.stroll(cat, 1, 16000);
        return true;
      }
      const kids = ["tot", "girl", "boy"].map((k) => figure(X, k, NAMES[k], -22, 1, { bag: plan.bag }));
      const stopAt = Math.round(innerWidth * 0.55);
      const eats = plan.walk === "eat" ? kids.map((a) => wearFrame(a.el, S.ring, 40, mouthAt(a)[1] - a.y + a.h - 2, "ring", 1)) : [];
      const w = plan.walk === "eat" ? K.eatWalk : 0;
      if (plan.walk !== "call") {
        await $(Promise.all(kids.map((a, i) => (async () => { await wait(X, (i * 38000) / speed); fade(X, a, 1, 400); await leaves(X, a, innerWidth + 22, 40, w); })())).then(() => true));
        eats.forEach((e) => e.remove());
        return true;
      }
      await $(Promise.all(kids.map((a, i) => (async () => { await wait(X, (i * 38000) / speed); fade(X, a, 1, 400); await walk(X, a, stopAt - i * 40); })())).then(() => true));
      for (let i = 0; i < 2; i++) {
        for (const a of kids) pose(X, a, K.shoutUp);
        await wait(X, 400);
        for (const a of kids) pose(X, a, K.shout);
        shout(X, kids);
        await wait(X, 800);
        for (const a of kids) pose(X, a, K.stand);
      }
      const tot = kids[0];
      const woman = figure(X, "woman", "woman", innerWidth - 20, -1, { speed: speed * 1.3, z: 2 });
      fade(X, woman, 1, 400);
      pose(X, tot, K.out, 1);
      const top = stickTop(tot);
      pose(X, woman, A.high, -1);
      const hand = grownHand(woman, A.high);
      await walk(X, woman, Math.round(woman.x + top[0] - hand[0]));
      pose(X, woman, A.stand, -1);
      const ring = thing(X, S.ring, 0, grownHand(woman, A.stand), "ring");
      await $(ring.fade(0, 1, 250));
      pose(X, woman, A.high, -1);
      await $(ring.go([top[0], top[1] - 4], 500));
      await wait(X, 500);
      pose(X, tot, K.outLook);
      await $(ring.go([top[0] - 4, X.y - 13], 700));
      pose(X, woman, A.stand, -1);
      await wait(X, 800);
      woman.speed = speed * 1.6;
      const held = wearFrame(tot.el, S.ring, 44, tot.h - 19, "ring", 0);
      ring.remove();
      pose(X, tot, K.stand, 1);
      await Promise.all([leaves(X, woman, innerWidth + 22, 40), (async () => {
        await wait(X, 600);
        await $(Promise.all(kids.map((a) => leaves(X, a, innerWidth + 22, 40))).then(() => true));
      })()]);
      held.remove();
      return true;
    } finally { X.things.forEach((t) => t.remove()); }
  });
}

// ---- which cards take a scene
const WIDE = { bake: 200, embers: 200 }; // what stands in front of the writing
const NEED = { bake: [220, 90], embers: [220, 90], round: [160, 76], share: [160, 82], stick: [160, 76], gather: [160, 64] };
const takes = (scene, c) => c.width >= NEED[scene][0] && c.room >= NEED[scene][1];
async function day(run, ctx) {
  if (!(await run.settle(800))) return;
  run.pi = run.pi || { decos: [] };
  const D = diaryOf(run, "piDate", { turn: {} }), c = cell(ctx), n = D.turn[c] || 0;
  const plan = planOf(ctx, D.st, n), scene = plan.scene, S = sprites();
  D.turn[c] = n + 1;
  await clearAway(run.pi); // what the scene before left is gone before this one comes
  if (run.dead) return;
  const cards = DECOR.forPass(run.owner);
  if (scene === "poles") {
    if (cards.length < 2) return alongBottom(run, ctx, plan);
    return castPass(run, { side: 1, cycle: 560, pad: 22 }, async (C, legs, cs) => {
      if (!legs) return false;
      const X = { run, ctx, plan, S, C, D, things: [], tied: true, speed: 50, y: legs[0].y };
      run.stage.dataset.piScene = scene;
      try { await poles(X, legs, cs && cs.length ? cs : cards); } finally { X.things.forEach((t) => t.remove()); }
      return true;
    }).then((ok) => ok);
  }
  // a card wide enough for all three first: the girl's part falls away only where there is none
  const fits = cards.filter((k) => takes(scene, k)), wide = fits.filter((k) => k.width >= 223);
  // the card with the least writing behind the people first
  const cost = (c) => writing(c, WIDE[scene] || c.width - (scene === "round" ? 68 : 8), 56);
  const good = blankFirst(upperCards(wide.length ? wide : fits, 150, 0.95), { w: 200, up: NEED[scene][1] }).sort((a, b) => cost(a) - cost(b));
  if (!good.length) return alongBottom(run, ctx, plan);
  // two gates on two cards, the host at each in turn
  const two = good.filter((c) => c.width >= 200).slice(0, 2); // a second gate only on a card of 200 px or more
  const pair = scene === "round" && two.length === 2 ? byTop(two) : [good[0]];
  const card = scene === "round" ? pair[(D.st.gate || 0) % pair.length] : good[0];
  const second = scene === "round" ? pair.find((k) => k !== card) : null;
  const y = card.top - (card.cap ? 2 : 0);
  return castPass(run, { legs: [cardLeg(card, 1, 8)], speed: 56, cycle: 560 }, async (C) => {
    const X = { run, ctx, plan, S, C, D, y, card, second, speed: 56, things: [], tied: true, busy: cost(card) > 0 };
    const play = { bake, gather, round, embers, share, stick }[scene];
    run.stage.dataset.piScene = scene;
    try {
      if (!(await C.wait(200))) return false;
      await play(X);
    } finally { X.things.forEach((t) => t.remove()); }
    return true;
  });
}

defineSeason({
  id: "pitarai-ro",
  name: "Pițărăi",
  since: "0.3.7",
  aka: ["Colindeți", "Pițăratul"],
  cultures: ["romania"],
  date: DATE.fixed(12, 24),
  region: ["Oltenia", "Transilvania", "Banat"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: day,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "the small boy", select: '[data-sf-actor="small-boy"]' },
    decor: { name: "the gate", id: "pi-gate", min: 1 },
  },
  internals: { ART, PI_PAL, KIDS, GROWN, KID, OLD, K, A, LISTS, sceneOf, planOf, castFor, gateSpots, sprites },
});
