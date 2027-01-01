// lazarice-rs: Lazarice, Lazarus Saturday in Sirinićka Župa (four girls in white with red at the waist go from yard to yard and sing: dressed at dawn, the round by day with the three passes, the son's song, the child and the gifts, the eggs and the scarves indoors in the evening)
//
// The Serb villages round Štrpce, eight days before Orthodox Easter. The
// round from house to house, the songs and the gifts of eggs, sweets and
// money are sourced; the two small girls who pass three times between the two
// big ones and the mother who dresses her daughter rest on one source each.
// The hen, the son's red face, the grandmother's steps, the basket, dusk,
// night and the small hours are the show's own. No word of a song, no place
// mark, no figure of Lazarus; the girls are never the joke, and they are
// outdoors by daylight only.
//
// The story (sceneOf() lists a phase's scenes, sceneAt() takes the n-th):
//   small hours  roost: the hen asleep on the gate
//   dawn         dress: the smallest girl on a stool, three scarves, a headscarf
//   morning      yard, then passing and son in turn
//   afternoon    gifts and little in turn
//   dusk         bowl: six eggs into the mother's bowl, the coin beside it
//   night        scarves, then hum (the last light plays them where no night comes)
// No umbrellas: in rain, storm, snow and frost the girls wear a short dark
// cape (hood up when wet), the lady a shawl over her head.

// ---- art: one figure, many people
const LZ_PAL = {
  ...PAL,
  W: "#fbfaf4", V: "#c6cfdf", // the white dress and its sleeve and shade
  R: "#d5342f", Q: "#93191f", // the red scarves
  F: "#b9d6ee", // a light headscarf
  h: "#6b4326", j: "#2f2833", y: "#e0b54a", t: "#4a3428", z: "#b9b6ae", // hair: brown, black, fair, dark, grey
  C: "#2f5a55", P: "#79a89c", // the short cape and the rim of its hood
  M: "#6f86a6", N: "#556a89", // the mother's blue-grey
  D: "#453c4e", J: "#2c2735", // the grandmother's dark dress and headscarf
  B: "#8c5a38", A: "#f3f0e8", // the lady's brown dress, her apron
  S: "#99a0ab", T: "#353944", Z: "#6a5b46", // the son's shirt, trousers, cap
  H: "#8a4d6c", // the lady's shawl
  Y: "#f0c419", // the child's smock
  p: "#e06a5a", // red cheeks
  m: "#7a2430", // a mouth
};
const GW = 28, CX = 13, TOP = 2;
// rows: head 7, torso, (band 3), skirt or legs, feet 1
const KINDS = {
  tiny: { torso: 3, skirt: 3, half: 3, girl: true, hair: "h", plait: "short" },
  small: { torso: 4, skirt: 4, half: 3, girl: true, hair: "j", plait: "two" },
  sister: { torso: 5, skirt: 7, half: 3, girl: true, hair: "t", plait: "long" },
  fair: { torso: 5, skirt: 7, half: 3, girl: true, hair: "y", plait: "long" },
  mother: { torso: 6, skirt: 9, half: 3, hair: "t", knot: true, dress: "M", shade: "N" },
  gran: { torso: 5, skirt: 6, half: 3, hair: "z", scarf: "J", dress: "D", shade: "J", bent: true },
  lady: { torso: 6, skirt: 8, half: 5, hair: "h", knot: true, dress: "B", shade: "t", apron: true, cheeks: true },
  son: { torso: 8, skirt: 10, half: 4, hair: "h", dress: "S", shade: "S", legs: true },
};
const heightOf = (k) => 7 + k.torso + (k.girl ? 3 : 0) + k.skirt + 1;

// A pose: v view ("s" facing right, "f" front, "b" back), head [dx, dy], eyes
// ("o", "c"), mouth (0, 1, 2 open), near and far hand (px from the shoulder),
// leg (the step), bow, sit.
const down = (k) => k.torso + 1;
// joined hands at one height over the ground, whatever the girl's size
const joinY = (k) => (k.torso === 3 ? 2 : 4);
const POSE = {
  w0: (k) => ({ leg: 0, near: [2, down(k) - 1], far: [-2, down(k) - 1] }),
  w1: (k) => ({ leg: 1 }),
  w2: (k) => ({ leg: 2, near: [-2, down(k) - 1], far: [2, down(k) - 1] }),
  w3: (k) => ({ leg: 1 }),
  stand: () => ({}),
  sing: () => ({ mouth: 2 }),
  reach: () => ({ near: [7, 2] }),
  low: (k) => ({ near: [6, k.torso - 1] }),
  up: () => ({ near: [6, -4] }),
  heart: () => ({ near: [2, 2], far: null }),
  nod: () => ({ head: [1, 1], eyes: "c" }),
  back: () => ({ head: [-2, 0], mouth: 2, eyes: "c", chin: true }),
  carry: (k) => ({ near: [5, 3], far: [6, 2] }),
  cw0: () => ({ leg: 0, near: [5, 3] }),
  cw1: () => ({ leg: 2, near: [5, 3] }),
  jb0: (k) => ({ leg: 0, near: [-6, joinY(k)], far: null }),
  jb1: (k) => ({ leg: 2, near: [-6, joinY(k)], far: null }),
  jf0: (k) => ({ leg: 0, near: [6, joinY(k)], far: null }),
  jf1: (k) => ({ leg: 2, near: [6, joinY(k)], far: null }),
  aw0: () => ({ leg: 0, near: [5, 3], far: [6, 2] }),
  aw1: () => ({ leg: 2, near: [5, 3], far: [6, 2] }),
  cheek: () => ({ near: [4, -2], head: [0, 0], eyes: "c" }),
  waist: (k) => ({ near: [2, k.torso] }),
  swaysing: () => ({ head: [1, 0], mouth: 2 }),
  look: () => ({ head: [-1, -1], look: true }),
  tilt: () => ({ head: [3, 1], mouth: 2, tail: true }),
  behind: () => ({ near: [-7, 2] }),
  // the big sister with her basket: held out before her, or behind
  bk: () => ({ near: [8, 3] }),
  bk0: () => ({ leg: 0, near: [8, 3] }),
  bk1: () => ({ leg: 2, near: [8, 3] }),
  bksing: () => ({ near: [8, 3], mouth: 2 }),
  bkput: () => ({ near: [8, -4] }),
  bb: () => ({ near: [-8, 3] }),
  bbsing: () => ({ near: [-8, 3], mouth: 2 }),
  bbw0: () => ({ leg: 0, near: [-8, 3] }),
  bbw1: () => ({ leg: 2, near: [-8, 3] }),
  bbtilt: () => ({ head: [3, 1], mouth: 2, tail: true, near: [-8, 3] }),
  // the small ones hand in hand, standing and singing
  stand_b: (k) => ({ near: [-6, joinY(k)] }),
  sing_b: (k) => ({ near: [-6, joinY(k)], mouth: 2 }),
  back_b: (k) => ({ head: [-2, 0], mouth: 2, eyes: "c", chin: true, near: [-6, joinY(k)] }),
  stand_f: (k) => ({ near: [6, joinY(k)] }),
  sing_f: (k) => ({ near: [6, joinY(k)], mouth: 2 }),
  // two hands up to a rim; a thing laid on the table
  lift: () => ({ near: [7, -5], far: [8, -5] }),
  lw0: () => ({ leg: 0, near: [7, -5], far: [8, -5] }),
  lw1: () => ({ leg: 2, near: [7, -5], far: [8, -5] }),
  lay: () => ({ near: [7, -2] }),
  // the scarf held round her waist, in her steps
  hw0: (k) => ({ leg: 0, near: [2, k.torso] }),
  hw1: (k) => ({ leg: 2, near: [2, k.torso] }),
  // bending down to a small girl
  bend: () => ({ stoop: 3, near: [8, 7] }),
  offer: () => ({ stoop: 6, near: [9, 6], head: [1, 0] }),
  // an arm across, in front of her
  bar: () => ({ near: [10, 2] }),
  // the apron lifted to fan with
  fan0: () => ({ near: [5, 3], flap: true }),
  fan1: () => ({ near: [6, -1], flap: true }),
  // the lady's free hand at the little fist, under the child's chin
  unclasp: () => ({ near: [13, 1], elbow: [7, 5] }),
  bow: () => ({ bow: true }),
  sit: () => ({ sit: true }),
  front: () => ({ v: "f" }),
  fsing: () => ({ v: "f", mouth: 2 }),
  fw0: () => ({ v: "f", leg: 0 }),
  fw1: () => ({ v: "f", leg: 2 }),
  bw0: () => ({ v: "b", leg: 0 }),
  bw1: () => ({ v: "b", leg: 2 }),
  out: (k) => ({ v: "f", near: [7, 0], far: [-7, 0] }),
  bout: () => ({ v: "b", near: [7, 0], far: [-7, 0] }),
  joinR: () => ({ v: "f", near: [6, 3], mouth: 0 }),
  joinL: () => ({ v: "f", far: [-6, 3] }),
  joinRb: () => ({ v: "b", near: [6, 3] }),
  joinLb: () => ({ v: "b", far: [-6, 3] }),
  jr0: () => ({ v: "f", leg: 0, near: [6, 3] }),
  jr1: () => ({ v: "f", leg: 2, near: [6, 3] }),
  jl0: () => ({ v: "f", leg: 0, far: [-6, 3] }),
  jl1: () => ({ v: "f", leg: 2, far: [-6, 3] }),
  kr0: () => ({ v: "b", leg: 0, near: [6, 3] }),
  kr1: () => ({ v: "b", leg: 2, near: [6, 3] }),
  kl0: () => ({ v: "b", leg: 0, far: [-6, 3] }),
  kl1: () => ({ v: "b", leg: 2, far: [-6, 3] }),
};
const NAMES = Object.keys(POSE);
const F = Object.fromEntries(NAMES.map((n, i) => [n, i]));
const poseOf = (kind, name) => {
  const k = KINDS[kind], p = POSE[name](k);
  return { v: "s", head: [0, 0], eyes: "o", mouth: 1, leg: 1, near: [p.v && p.v !== "s" ? 1 : 0, down(k)], far: [p.v && p.v !== "s" ? -1 : 0, down(k)], ...p };
};
// where the near hand is, in art px of the figure's grid
function handAt(kind, name, o = {}) {
  const k = KINDS[kind], p = poseOf(kind, name), sit = p.sit ? 4 : 0;
  if (p.bow) return [CX + 2, TOP + 7 + k.torso + 10];
  const sx = p.v === "s" ? CX : CX + k.half, sy = TOP + 8 + sit + (p.stoop || 0);
  const hand = p.near || [0, down(k)];
  return [sx + hand[0], sy + hand[1]];
}

function figure(kind, name, o = {}) {
  const k = KINDS[kind], p = poseOf(kind, name), H = heightOf(k), g = grid(GW, H + TOP), [P, Hl, V] = pen(g);
  const cape = k.girl ? o.cape || 0 : 0, shawl = kind === "lady" && o.cape, wind = o.wind || 0, half = k.half, v = p.v;
  const dress = k.girl ? "W" : k.dress, shade = k.girl ? "V" : k.shade;
  const floor = H + TOP - 1, sit = p.sit ? 4 : p.stoop || 0;
  const yT = TOP + 7 + sit, yB = yT + k.torso, yS = yB + (k.girl ? 3 : 0);
  const side = v === "s", lx = side ? CX - half + 1 : CX - half, rx = side ? CX + half - 1 : CX + half;
  const arm = (sx, sy, hand, elbow) => {
    if (!hand) return;
    // in frost the small ones' free hands are under their capes
    if (o.muff && Math.abs(hand[0]) <= 2 && hand[1] >= down(k) - 1) return;
    if (elbow) {
      for (const d of [0, 1]) { line(g, sx, sy + d, sx + elbow[0], sy + elbow[1] + d, shade); line(g, sx + elbow[0], sy + elbow[1] + d, sx + hand[0], sy + hand[1] + d, shade); }
      P(sx + hand[0], sy + hand[1], "s"); P(sx + hand[0], sy + hand[1] + 1, "s"); P(sx + hand[0] + 1, sy + hand[1], "s");
      return;
    }
    const ex = sx + hand[0], ey = sy + hand[1], c = k.girl ? "V" : kind === "lady" || kind === "gran" || kind === "mother" ? shade : dress;
    if (kind === "son" && o.hot) {
      // the sleeve rolled up above the elbow: a fat cuff, then the bare forearm
      const fwd = hand[0] >= 3, bx = fwd ? ex - 5 : Math.round(sx + hand[0] * 0.4), by = fwd ? ey + 1 : Math.round(sy + hand[1] * 0.4);
      const cy = by - 3;
      for (const d of [0, 1]) {
        line(g, sx, sy + d, bx, cy, c);
        line(g, bx + d, cy + 2, bx + d, by + 1, "s");
        line(g, bx, by + d, ex, ey + d, "s");
      }
      for (let r = -1; r <= 1; r++) Hl(bx - 1, bx + 2, cy + r, "V");
      P(ex, ey, "s"); P(ex, ey + 1, "s"); P(ex + 1, ey + 1, "s");
      return;
    }
    line(g, sx, sy, ex, ey, c);
    line(g, sx, sy + 1, ex, ey + 1, c);
    P(ex, ey, "s"); P(ex, ey + 1, "s"); P(ex + (hand[0] >= 0 ? 1 : -1), ey + 1, "s");
  };
  const legs = () => {
    const step = p.leg;
    if (k.legs && p.stoop) {
      // knees bent forward
      const ky = Math.round((yB + floor) / 2);
      for (const x of [CX - 2, CX + 1]) { for (const d of [0, 1]) { line(g, x + d, yB, x + 4 + d, ky, "T"); line(g, x + 4 + d, ky, x + d, floor - 1, "T"); } Hl(x, x + 2, floor, "k"); }
      return;
    }
    if (k.legs) {
      const a = side ? (step === 0 ? [-2, 2] : step === 2 ? [2, -2] : [-1, 1]) : [-2, 1];
      a.forEach((dx, i) => {
        const top = yB, x = CX + dx, up = !side && ((step === 0 && i === 0) || (step === 2 && i === 1)) ? 1 : 0;
        for (let y = top; y < floor - up; y++) { const xx = side ? Math.round(CX + (dx * (y - top)) / Math.max(1, floor - top)) : x; Hl(xx - (side ? 1 : 0), xx + 1, y, i ? "T" : "T"); }
        Hl(x - (side ? 1 : 0), x + 2, floor - up, "k");
      });
      return;
    }
    const a = side ? (step === 0 ? [-3, 2] : step === 2 ? [2, -3] : [-2, 1]) : [-2, 1];
    a.forEach((dx, i) => { const up = !side && ((step === 0 && i === 0) || (step === 2 && i === 1)) ? 1 : 0; Hl(CX + dx, CX + dx + 1, floor - up, i && side ? "a" : "k"); });
  };
  if (p.bow) {
    // legs straight, the body folded forward from the hips, the face to the ground ahead
    const hip = TOP + 7 + k.torso;
    for (let y = hip; y < floor; y++) { Hl(CX - 3, CX - 2, y, "T"); Hl(CX, CX + 1, y, "T"); }
    Hl(CX - 3, CX - 1, floor, "k"); Hl(CX, CX + 3, floor, "k");
    for (let i = 0; i <= 8; i++) V(CX - 3 + i, hip - 4 + Math.round(i * 0.6), hip + Math.round(i * 0.6), "S");
    const hx = CX + 9, hy = hip + 1;
    const top = o.capless ? "h" : "Z";
    Hl(hx - 2, hx + 1, hy, top); Hl(hx - 3, hx + 2, hy + 1, top); Hl(hx - 3, hx + (o.capless ? 2 : 4), hy + 2, top);
    for (let y = hy + 3; y <= hy + 6; y++) { Hl(hx - 3, hx - 2, y, "h"); Hl(hx - 1, hx + 2, y, "s"); }
    P(hx + 1, hy + 4, "k"); P(hx + 1, hy + 6, "m"); P(hx + 2, hy + 6, "m");
    line(g, CX + 2, hip + 2, CX + 2, hip + 9, "S"); P(CX + 2, hip + 10, "s"); P(CX + 2, hip + 11, "s");
    return out(g);
  }
  const shoulder = yT + 1;
  // the far arm, behind the body
  if (side) arm(CX + 1, shoulder, p.far);
  // the hump of the bent grandmother
  if (k.bent) for (let y = yT; y < yT + 4; y++) Hl(lx - 2, lx, y, dress);
  // torso
  for (let y = yT; y < yB; y++) Hl(lx, rx, y, dress);
  if (k.girl) for (let y = yT + 1; y < yB; y++) P(lx, y, "V");
  // skirt or trousers
  if (k.legs) legs();
  else if (p.sit) {
    for (let y = yS; y < yS + 3; y++) Hl(lx - 1, CX + 7, y, dress);
    for (let y = yS + 3; y < floor; y++) Hl(CX + 3, CX + 7, y, dress);
    Hl(CX + 5, CX + 8, floor, "k");
  } else {
    const n = floor - yS;
    for (let i = 0; i < n; i++) {
      const e = Math.min(3, Math.floor((i + 1) / 3)), low = i >= n - 3 ? (i - (n - 4)) : 0;
      const wl = wind < 0 ? low : 0, wr = wind > 0 ? low : 0;
      const sway = side && p.leg !== 1 && i > n - 3 ? 1 : 0;
      const a = lx - e - wl - sway, b = rx + e + wr + sway;
      Hl(a, b, yS + i, dress);
      P(a, yS + i, shade);
      if (i > 0) P(CX + 1, yS + i, shade);
    }
    legs();
  }
  if (k.apron) for (let y = yB; y < floor - 2; y++) Hl(side ? CX + 1 : CX - 3, side ? rx + Math.min(2, Math.floor((y - yB) / 3)) : CX + 3, y, "A");
  // the red scarves: one band of three
  if (k.girl && o.band !== 0) { Hl(lx, rx, yB, "R"); Hl(lx, rx, yB + 1, "Q"); Hl(lx, rx, yB + 2, "R"); }
  else if (k.girl) for (let y = yB; y < yB + 3; y++) { Hl(lx, rx, y, "W"); P(lx, y, "V"); }
  // the cape: on the back and shoulders, open in front
  if (cape) {
    const end = v === "b" ? yB - 1 : Math.min(floor - 2, yS);
    for (let y = yT; y <= end; y++) {
      const e = Math.min(2, Math.floor((y - yT) / 3)), w = y > end - 3 ? wind : 0, wl = w < 0 ? 2 : 0, wr = w > 0 ? 2 : 0;
      if (v === "s") Hl(lx - 1 - e - wl, CX - 1, y, "C");
      else if (v === "b") Hl(lx - 1 - e - wl, rx + 1 + e + wr, y, "C");
      else { Hl(lx - 1 - e - wl, CX - 3, y, "C"); Hl(CX + 3, rx + 1 + e + wr, y, "C"); }
    }
  }
  // the head
  const hx = CX + p.head[0] + (k.bent && side ? 3 : 0), hy = TOP + sit + p.head[1] + (k.bent ? 1 : 0);
  const face = (x0, x1, y) => Hl(x0, x1, y, "s");
  if (side) {
    Hl(hx - 2, hx + 1, hy, k.hair); Hl(hx - 3, hx + 2, hy + 1, k.hair);
    Hl(hx - 3, hx + 1, hy + 2, k.hair); face(hx + 2, hx + 3, hy + 2);
    Hl(hx - 3, hx - 2, hy + 3, k.hair); face(hx - 1, hx + 3, hy + 3);
    Hl(hx - 3, hx - 2, hy + 4, k.hair); face(hx - 1, hx + 3, hy + 4);
    P(hx - 3, hy + 5, k.hair); face(hx - 2, hx + 3, hy + 5); face(hx - 1, hx + 2, hy + 6);
    const ey = p.look || p.chin ? hy + 2 : hy + 3;
    if (p.chin) { face(hx, hx + 3, hy + 2); face(hx, hx + 3, hy + 3); }
    if (p.eyes === "c") { P(hx + 1, ey, "a"); P(hx + 2, ey, "a"); } else P(hx + 2, ey, "k");
    if (p.chin) { Hl(hx + 2, hx + 3, hy + 4, "m"); Hl(hx + 2, hx + 3, hy + 5, "m"); }
    else { P(hx + 2, hy + 5, "m"); if (p.mouth) P(hx + 1, hy + 5, "m"); if (p.mouth > 1) { P(hx + 1, hy + 4, "m"); P(hx + 2, hy + 4, "m"); } }
    if (k.cheeks || o.blush) { P(hx, hy + 4, "p"); if (o.blush) { P(hx - 1, hy + 4, "R"); P(hx, hy + 4, "R"); P(hx - 1, hy + 5, "R"); P(hx, hy + 5, "R"); } }
  } else if (v === "f") {
    Hl(hx - 2, hx + 2, hy, k.hair); Hl(hx - 3, hx + 3, hy + 1, k.hair);
    for (let y = hy + 2; y <= hy + 5; y++) { P(hx - 3, y, k.hair); P(hx + 3, y, k.hair); face(hx - 2, hx + 2, y); }
    face(hx - 1, hx + 1, hy + 6);
    P(hx - 1, hy + 3, "k"); P(hx + 1, hy + 3, "k");
    P(hx, hy + 5, "m"); if (p.mouth > 1) P(hx, hy + 4, "m");
    if (k.cheeks || o.blush) { P(hx - 2, hy + 4, o.blush ? "R" : "p"); P(hx + 2, hy + 4, o.blush ? "R" : "p"); if (o.blush) { P(hx - 2, hy + 5, "R"); P(hx + 2, hy + 5, "R"); } }
  } else {
    Hl(hx - 2, hx + 2, hy, k.hair);
    for (let y = hy + 1; y <= hy + 5; y++) Hl(hx - 3, hx + 3, y, k.hair);
    face(hx - 1, hx + 1, hy + 6);
  }
  if (k.knot && v !== "f") { const x = side ? hx - 5 : hx - 1; Hl(x, x + 1, hy + 1, k.hair); Hl(x, x + 2, hy + 2, k.hair); Hl(x, x + 1, hy + 3, k.hair); }
  // plaits
  const W1 = wind < 0 ? -1 : wind > 0 ? 1 : 0;
  if (k.plait === "long") {
    for (let y = hy + 5; y <= yB + 2; y++) {
      const t = Math.floor(((y - hy - 5) * W1) / 2);
      const x = v === "s" ? hx - 4 + t : v === "f" ? hx - 4 + t : hx + t;
      Hl(x, x + 1, y, y % 2 ? k.hair : k.hair === "t" ? "a" : "b");
    }
  } else if (k.plait) {
    const end = k.plait === "two" ? hy + 8 : hy + 7;
    for (const x0 of v === "s" ? [hx - 5] : [hx - 5, hx + 4]) for (let y = hy + 4; y <= end; y++) Hl(x0 + (y > hy + 5 ? W1 : 0), x0 + 1 + (y > hy + 5 ? W1 : 0), y, k.hair);
  }
  // headscarf
  const sc = k.girl ? (o.bare ? null : "F") : k.scarf || (shawl ? "H" : null);
  if (sc && !(cape === 2)) {
    const tx = W1 * 2;
    if (side) {
      Hl(hx - 2, hx + 1, hy, sc); Hl(hx - 3, hx + 2, hy + 1, sc); Hl(hx - 3, hx, hy + 2, sc); if (k.girl) { if (!p.chin) P(hx + 1, hy + 2, k.hair); P(hx + 3, hy + 1, k.hair); }
      for (let y = hy + 3; y <= hy + 5; y++) Hl(hx - 4, hx - 2, y, sc);
      Hl(hx - 5 + tx, hx - 3 + tx, hy + 6, sc); P(hx - 5 + tx, hy + 7, sc);
      if (p.tail) for (let y = hy + 2; y <= hy + 8; y++) Hl(hx + 3, hx + 4, y, sc);
    } else if (v === "f") {
      Hl(hx - 2, hx + 2, hy, sc); Hl(hx - 3, hx + 3, hy + 1, sc);
      for (let y = hy + 2; y <= hy + 4; y++) { P(hx - 3, y, sc); P(hx + 3, y, sc); }
      Hl(hx - 4 + tx, hx - 3 + tx, hy + 5, sc); Hl(hx + 3 + tx, hx + 4 + tx, hy + 5, sc);
      if (k.girl) { P(hx - 2, hy + 2, k.hair); P(hx + 2, hy + 2, k.hair); } // the forehead stays clear over the eyes
    } else {
      Hl(hx - 2, hx + 2, hy, sc);
      for (let y = hy + 1; y <= hy + 6; y++) { const r = y < hy + 4 ? 3 : hy + 6 - y; Hl(hx - r + (y > hy + 4 ? tx : 0), hx + r + (y > hy + 4 ? tx : 0), y, sc); }
    }
    if (shawl) for (let y = hy + 5; y <= yT + 3; y++) Hl(side ? lx - 1 : lx, side ? CX - 1 : CX - 3, y, sc);
  }
  if (cape === 1) { const x = v === "s" ? lx - 2 : v === "b" ? CX - 3 : lx - 1; Hl(x, x + (v === "b" ? 6 : 2), yT, "C"); Hl(x, x + (v === "b" ? 6 : 2), yT + 1, "C"); }
  if (cape === 2) {
    Hl(hx - 1, hx + 1, hy - 2, "C"); Hl(hx - 3, hx + 2, hy - 1, "C"); Hl(hx - 4, hx + 3, hy, "C");
    if (side) { for (let y = hy + 1; y <= hy + 6; y++) Hl(hx - 4, hx - 2, y, "C"); Hl(hx - 1, hx + 3, hy + 1, "P"); for (let y = hy + 2; y <= hy + 5; y++) P(hx - 2, y, "P"); }
    else if (v === "f") { Hl(hx - 4, hx + 4, hy + 1, "C"); Hl(hx - 2, hx + 2, hy + 2, "P"); for (let y = hy + 2; y <= hy + 6; y++) { P(hx - 4, y, "C"); P(hx - 3, y, "P"); P(hx + 3, y, "P"); P(hx + 4, y, "C"); } }
    else { for (let y = hy + 1; y <= hy + 6; y++) Hl(hx - 4, hx + 4, y, "C"); for (let y = hy; y <= hy + 5; y++) P(hx, y, "P"); }
    if (p.tail) for (let y = hy + 2; y <= hy + 8; y++) { P(hx + 3, y, "P"); P(hx + 4, y, "C"); } // the hood's edge, pulled
  }
  if (kind === "son" && !o.capless) {
    Hl(hx - 2, hx + 2, hy - 1, "Z"); Hl(hx - 3, hx + 3, hy, "Z"); Hl(hx - 3, hx + (side ? 5 : 3), hy + 1, "Z");
    if (v === "f") Hl(hx - 4, hx + 4, hy + 1, "Z");
  }
  // the child on the lady's arm: 1 stares, 2 a fist out, 3 both arms up
  if (o.child) {
    const x = CX + 5, y = yT - 3;
    Hl(x, x + 3, y, "y"); Hl(x - 1, x + 4, y + 1, "y");
    for (let r = 2; r <= 5; r++) Hl(x - 1, x + 3, y + r, "s");
    P(x - 1, y + 2, "y"); P(x, y + 3, "k"); P(x + 2, y + 3, "k"); P(x + 1, y + 5, "m");
    for (let r = 6; r <= 10; r++) Hl(x - 1, x + 3, y + r, "Y");
    Hl(x, x + 1, y + 11, "s");
    if (o.child === 2) { line(g, x + 4, y + 6, x + 7, y + 4, "Y"); line(g, x + 4, y + 7, x + 7, y + 5, "Y"); for (const r of [3, 4]) { P(x + 8, y + r, "s"); P(x + 9, y + r, "s"); } }
    if (o.child === 4) { line(g, x + 4, y + 6, x + 6, y + 6, "Y"); P(x + 7, y + 6, "s"); P(x + 8, y + 7, "s"); }
    if (o.child === 3) for (const a of [-2, 5]) { line(g, x + a + (a < 0 ? 1 : -1), y + 6, x + a, y + 1, "Y"); P(x + a, y, "s"); P(x + a, y - 1, "s"); if (a > 0) P(x + a + 1, y, "s"); }
    Hl(CX, x + 2, y + 10, shade); Hl(CX, x + 1, y + 11, shade);
  }
  if (k.apron && p.flap) {
    const ex = CX + p.near[0], ey = shoulder + p.near[1];
    for (let i = 0; i <= 5; i++) line(g, CX + 1, yB + 1 + i, ex, ey + 1 + Math.floor(i / 2), i === 5 ? "V" : "A");
  }
  // the near arm, in front
  if (side) arm(CX, shoulder, p.near, p.elbow);
  else { arm(rx, shoulder, p.near); arm(lx, shoulder, p.far); }
  return out(g);
}
const sheet = (kind, o = {}) => NAMES.map((n) => figure(kind, n, o));

// ---- the hen: 0 stand, 1 and 2 walk, 3 neck out, 4 asleep, 5 leaning, 6 a wing out, 7 head in, 8 flat, 9 and 10 on one leg, 11 and 12 sideways
const HEN_PAL = { ...LZ_PAL, e: "#a8522c", E: "#7b3418", l: "#f2b134" };
function henFrame(f) {
  const g = grid(16, 13), [P, H] = pen(g);
  const flat = f === 8, dy = flat ? 3 : 0, dx = f === 5 ? -1 : 0;
  H(3 + dx, 8 + dx, 4 + dy, "e"); H(2 + dx, 10 + dx, 5 + dy, "e"); H(2 + dx, 10 + dx, 6 + dy, "e"); H(2, 10, 7 + dy, "e"); H(3, 9, 8 + dy, "e");
  H(4, 8, 6 + dy, "E"); H(5, 7, 7 + dy, "E");
  P(1 + dx, 3 + dy, "E"); P(1 + dx, 4 + dy, "E"); P(2 + dx, 4 + dy, "E"); P(0 + dx, 2 + dy, "E");
  if (f === 6) { H(3, 6, 2, "E"); H(2, 7, 3, "E"); H(4, 8, 4, "E"); }
  const head = f === 3 ? [13, 1] : f === 4 ? [10, 4] : f === 7 ? [9, 3] : flat ? [11, 6] : f === 5 ? [8, 3] : [10, 2];
  const [x, y] = head;
  if (f === 3) { line(g, 9, 5, x, y + 1, "e"); line(g, 10, 5, x + 1, y + 1, "e"); }
  H(x - 1, x + 1, y, "e"); H(x - 1, x + 1, y + 1, "e"); H(x - 1, x + 1, y + 2, "e");
  P(x, y - 1, "R"); P(x - 1, y - 1, "R");
  if (f === 4 || f === 5 || f === 7) H(x, x + 1, y + 1, "a"); else P(x + 1, y, "k");
  P(x + 2, y + 1, "l"); if (f !== 7) P(x + 2, y + 2, "R");
  if (!flat) {
    const legs = f === 1 ? [4, 8] : f === 2 ? [7, 6] : f === 9 ? [5] : f === 10 ? [7] : [5, 7];
    legs.forEach((lx) => { P(lx, 9, "l"); P(lx, 10, "l"); P(lx, 11, "l"); P(lx + 1, 11, "l"); });
  } else H(3, 10, 11, "E");
  return out(g);
}
// face to us, stepping to the side
function henSide(f) {
  const g = grid(16, 13), [P, H] = pen(g);
  H(6, 9, 1, "e"); H(6, 9, 2, "e"); H(6, 9, 3, "e"); H(7, 8, 0, "R"); P(6, 2, "k"); P(9, 2, "k"); H(7, 8, 3, "l"); H(7, 8, 4, "R");
  H(5, 10, 4, "e"); H(7, 8, 4, "R"); H(3, 12, 5, "e"); for (let y = 6; y <= 7; y++) H(2, 13, y, "e"); H(3, 12, 8, "e");
  H(2, 4, 6, "E"); H(11, 13, 6, "E"); H(2, 4, 7, "E"); H(11, 13, 7, "E");
  for (const x of f ? [3, 10] : [6, 8]) { P(x, 9, "l"); P(x, 10, "l"); P(x, 11, "l"); P(x + 1, 11, "l"); }
  return out(g);
}
const HEN = Array.from({ length: 11 }, (_, f) => henFrame(f)).concat([henSide(0), henSide(1)]);
const HF = { stand: 0, walk: 1, stretch: 3, sleep: 4, lean: 5, wing: 6, tuck: 7, flat: 8, one: 9, two: 10, side: 11 };

// ---- things
const THING_PAL = { ...LZ_PAL, u: "#b9854a", U: "#86592c", e: "#f7f3ea", E: "#c99b6b", v: "#d6dce6", c: "#c43a7c", g: "#3f9d58", i: "#3f79c9", x: "#8aa0bd", l: "#a9784f", n: "#c99a6c", j: "#5d7d4a", y: "#d9b45a", 1: "#aa9c90", 2: "#8c7d71", 3: "#d0c6ba" };
const eggXY = [[2, 3], [6, 3], [4, 2], [8, 3], [3, 1], [6, 1]];
function basketFrame(n, cloth) {
  const g = grid(12, 11), [P, H] = pen(g);
  H(3, 8, 0, "U"); P(2, 1, "U"); P(9, 1, "U"); P(1, 2, "U"); P(10, 2, "U"); P(1, 3, "U"); P(10, 3, "U");
  for (let i = 0; i < n; i++) { const [x, y] = eggXY[i], c = i % 2 ? "E" : "e"; H(x, x + 1, y + 1, c); H(x, x + 1, y + 2, c); }
  if (cloth === 1) { H(2, 9, 3, "x"); H(1, 10, 4, "x"); H(1, 10, 5, "x"); }
  if (cloth === 2) { H(7, 10, 2, "x"); H(8, 11, 3, "x"); }
  H(0, 11, 5 + (cloth === 1 ? 1 : 0), "u");
  for (let y = 6; y <= 10; y++) H(y > 8 ? 2 : 1, y > 8 ? 9 : 10, y, y % 2 ? "u" : "U");
  return out(g);
}
const BASKET = [0, 1, 2, 3, 4, 5, 6].map((n) => basketFrame(n, 0)).concat([0, 1, 2, 3, 4, 5, 6].map((n) => basketFrame(n, 1)), [0, 1, 2, 3, 4, 5, 6].map((n) => basketFrame(n, 2)));
const basketF = (n, cloth = 0) => n + 7 * cloth;
function bowlFrame(n) {
  const g = grid(12, 8);
  const [, H] = pen(g);
  for (let i = 0; i < n; i++) { const [x, y] = eggXY[i], c = i % 2 ? "E" : "e"; H(x, x + 1, y, c); H(x, x + 1, y + 1, c); }
  H(0, 11, 4, "v"); H(1, 10, 5, "i"); H(2, 9, 6, "i"); H(3, 8, 7, "v");
  return out(g);
}
const BOWL = [0, 1, 2, 3, 4, 5, 6].map(bowlFrame);
const EGG = [[".ee.", "eeee", "eeee", ".ee."], [".EE.", "EEEE", "EEEE", ".EE."]];
// a sweet: its paper twisted to a light tip at each end
const SWEET = ["c", "g", "y", "i"].map((c) => ["c.cc.c", ".cWcc.", "c.cc.c"].map((r) => r.replace(/c/g, c)));
const DISH = [[
  "....cc.gg.....", "...ccyyggbb...", "..yybbccyycc..", ".ggccyyggbbyy.", "vvvvvvvvvvvvvv", "..vvvvvvvvvv..", "....vvvvvv....",
]];
const COIN = [["xWx", "xxx"], ["...", "xWx"]];
// four split logs, each with its pale cut end, a dark line between them
const logs = () => {
  const g = grid(14, 11), [P, H] = pen(g);
  [1, 0, 2, 1].forEach((x, i) => {
    const y = i * 3;
    H(x, x + 11, y, "l"); H(x, x + 11, y + 1, "U");
    for (const e of [x, x + 10]) { H(e, e + 1, y, "y"); H(e, e + 1, y + 1, "n"); }
    if (i < 3) H(x + 1, x + 10, y + 2, "k");
  });
  return out(g);
};
const WOOD = [logs()];
const CAP = [["..ZZZZ..", ".ZZZZZZ.", "ZZZZZZZZ", "...ZZZZZ"], [".ZZZZ...", "ZZZZZZ..", "ZZZZZZZZ", "ZZZZZ..."]];
// a red scarf: 0 hanging from a hand, 1 to 3 over an arm, 4 to 6 folded in a pile (1 to 3), 7 held round a waist
const SCARF = [
  ["...RR....", "...RR....", "...QR....", "....RR...", "....RR...", "....RQ...", "...RR....", "...RR...."],
  ["RRRR.....", "R..R.....", "R..R.....", "R..R.....", "R..R.....", "R..R.....", "Q..Q.....", "........."],
  ["RRRRQQQ..", "R..RQ.Q..", "R..RQ.Q..", "R..RQ.Q..", "R..RQ.Q..", "R..RQ.Q..", "Q..QQ.Q..", "........."],
  ["RRRRQQQRR", "R..RQ.QR.", "R..RQ.QRR", "R..RQ.QRR", "R..RQ.QRR", "R..RQ.QRR", "Q..QQ.QQQ", "........."],
  [".........", ".........", ".........", ".........", ".........", ".........", "RRRRRRRRR", "QRRRRRRRQ"],
  [".........", ".........", ".........", ".........", "RRRRRRRRR", "QQQQQQQQQ", "RRRRRRRRR", "QRRRRRRRQ"],
  [".........", ".........", "RRRRRRRRR", "QQQQQQQQQ", "RRRRRRRRR", "QQQQQQQQQ", "RRRRRRRRR", "QRRRRRRRQ"],
  ["QQ.......", "RRRRRRRRR", "QQQQQQQQQ", "RRRRRRRRR", ".......RR", ".......RQ", "........R", "........."],
];
const HEADSC = [["..FFFF..", ".FFFFFF.", "FFFFFFFF", "F......F"]];
// the smallest girl asleep on the bench, head to the window: 0 asleep, 1 arms straight up
function lyingFrame(f) {
  const g = grid(28, 14), [P, H, V] = pen(g);
  H(0, 8, 13, "v"); H(0, 8, 12, "v");
  H(2, 7, 5, "h"); H(1, 8, 6, "h"); H(0, 1, 7, "h"); for (let y = 7; y <= 11; y++) { H(0, 1, y, "h"); H(2, 7, y, "s"); }
  H(2, 3, 7, "h"); P(4, 8, "a"); P(5, 8, "a"); P(7, 8, "a"); H(5, 6, 10, "m"); P(3, 10, "p");
  for (let y = 9; y <= 13; y++) H(9, 22, y, y === 9 ? "V" : "W");
  H(23, 25, 11, "W"); H(23, 25, 12, "W"); H(26, 27, 11, "k"); H(26, 27, 12, "k");
  if (f === 2) { for (const x of [11, 15]) { line(g, x, 9, x + 4, 6, "W"); line(g, x + 1, 9, x + 5, 6, "V"); P(x + 5, 5, "s"); P(x + 6, 5, "s"); P(x + 5, 6, "s"); } }
  else if (f) { V(11, 4, 9, "W"); V(12, 4, 9, "V"); H(11, 12, 3, "s"); H(10, 12, 2, "s"); H(10, 12, 1, "s"); V(15, 5, 9, "W"); V(16, 5, 9, "V"); H(15, 16, 4, "s"); H(15, 17, 3, "s"); H(15, 17, 2, "s"); }
  else { H(10, 16, 10, "V"); H(17, 18, 10, "s"); }
  return out(g);
}
const LYING = [0, 1, 2].map(lyingFrame);
const lyingBand = (i) => { const g = grid(30, 16), [, H] = pen(g); const x = 15 + i * 2; for (let y = 10; y <= 14; y++) H(x, x + 1, y, i === 1 ? "Q" : "R"); return g.map((r) => r.join("")); };
// the blanket: folded in two soft layers on the bench's end, or spread from her
// chin to her feet, turned down at the chin, its lower edge hanging in a fringe
const blanketFrame = (f) => {
  const g = grid(28, 11), [P, H, V] = pen(g);
  if (!f) { H(1, 7, 6, "1"); H(0, 8, 7, "1"); H(1, 8, 8, "2"); H(0, 8, 9, "1"); H(1, 7, 10, "1"); V(1, 7, 9, "3"); }
  else {
    const top = [5, 4, 4, 4, 4, 5, 5, 4, 4, 4, 4, 5, 5, 4, 4, 4, 5, 6, 7];
    top.forEach((y, i) => V(9 + i, y, 9, "1"));
    for (let x = 10; x <= 26; x += 2) P(x, 10, "1");
    V(9, 5, 9, "3"); V(10, 4, 9, "3");
    for (const [x, y] of [[14, 6], [15, 7], [16, 7], [19, 5], [20, 6]]) P(x, y, "2");
    V(23, 5, 9, "2"); V(25, 7, 9, "2");
  }
  return out(g);
};
const BLANKET = [blanketFrame(0), blanketFrame(1)];
const HEAD_PEEK = [["..ZZZZ...", ".ZZZZZZZ.", ".hsssss..", ".hsksks..", ".hsssss..", "..ssmm...", "...ss...."]];
const NOTE = [["..kk.", "..k.k", "..k..", "..k..", "kkk..", "kkk.."], ["..RR.", "..R.R", "..R..", "..R..", "RRR..", "RRR.."]];
const PUFF = [[".xxx.", "xnnnx", ".xxx."]];

// ---- the set: a gate, a house, the room
const SET_PAL = { ...THING_PAL, w: "#efe8d8", d: "#c9bfa8", r: "#8f4a34", q: "#b0644a", o: "#3b2a26", t: "#9a9ea6", l: "#b9854a", L: "#86592c", G: "#8d95a0", p: "#33415e", i: "#ffd98a", n: "#ffffff", k: "#2c2a33" };
function gatePost(snow, fog) {
  const g = grid(3, 17), [P, H, V] = pen(g);
  V(0, 2, 16, fog ? "G" : "L"); V(1, 2, 16, fog ? "G" : "l"); V(2, 3, 16, fog ? "G" : "L"); P(1, 1, fog ? "G" : "l");
  if (snow) { H(0, 2, 0, "n"); H(0, 2, 1, "n"); H(0, 2, 2, "v"); }
  return out(g);
}
function gateLeaf(snow, fog) {
  const g = grid(13, 14), [, H, V] = pen(g), c = fog ? "G" : "l", e = fog ? "G" : "L";
  for (const x of [0, 4, 8, 11]) { V(x, 1, 12, c); V(x + 1, 1, 12, e); }
  H(0, 12, 3, c); H(0, 12, 4, e); H(0, 12, 9, c); H(0, 12, 10, e);
  if (snow) { H(0, 12, 2, "n"); for (const x of [0, 4, 8, 11]) H(x, x + 1, 0, "n"); }
  return out(g);
}
function houseFrame(open, snow, lit) {
  const g = grid(28, 34), [P, H, V] = pen(g);
  for (let y = 0; y < 7; y++) H(Math.max(0, 5 - y), Math.min(27, 22 + y), y + 1, y % 2 ? "r" : "q");
  for (let y = 8; y < 32; y++) H(1, 26, y, "w");
  H(1, 26, 8, "d"); V(26, 8, 31, "d");
  V(3, 10, 31, "L"); V(14, 10, 31, "L"); H(3, 14, 10, "L");
  for (let y = 11; y <= 31; y++) H(4, 13, y, open ? "o" : "l");
  if (!open) { V(8, 11, 31, "L"); P(12, 21, "k"); P(12, 22, "k"); }
  else V(13, 11, 31, "L");
  H(17, 24, 13, "L"); for (let y = 14; y <= 20; y++) H(17, 24, y, lit ? "i" : "p"); V(17, 14, 20, "L"); V(24, 14, 20, "L"); V(20, 14, 20, "L"); V(21, 14, 20, "L"); H(17, 24, 21, "L");
  H(0, 18, 32, "t"); H(0, 18, 33, "G");
  if (snow) { H(5, 22, 0, "n"); for (let y = 0; y < 5; y++) { P(Math.max(0, 5 - y), y, "n"); P(Math.min(27, 22 + y), y, "n"); } H(0, 18, 31, "n"); H(0, 18, 32, "n"); H(17, 24, 22, "n"); }
  return out(g);
}
const HOUSE = [0, 1, 2, 3, 4, 5, 6, 7].map((f) => houseFrame(f & 1, f & 2, f & 4));
// the pane: 0 day, 1 night, 2 rain, 3 frost, 4 snow, 5 lit (storm, fog)
function paneFrame(f) {
  const g = grid(18, 18), [P, H, V] = pen(g);
  for (let y = 0; y < 18; y++) H(0, 17, y, "L");
  for (let y = 2; y < 16; y++) H(2, 15, y, f === 1 ? "p" : f === 5 ? "i" : f === 2 ? "G" : "v");
  V(8, 2, 15, "L"); V(9, 2, 15, "L"); H(2, 15, 8, "L");
  if (f === 2) for (const [x, y] of [[4, 3], [6, 10], [12, 4], [14, 11], [11, 13], [3, 12]]) { P(x, y, "n"); P(x, y + 1, "p"); P(x, y + 2, "p"); }
  if (f === 3) for (const [x, y, a, b] of [[2, 2, 1, 1], [15, 2, -1, 1], [2, 15, 1, -1], [15, 15, -1, -1]]) for (let i = 0; i < 4; i++) for (let j = 0; j < 4 - i; j++) P(x + a * j, y + b * i, "n");
  if (f === 4) for (const [x, y] of [[4, 4], [6, 12], [12, 3], [14, 10], [11, 13], [4, 14], [13, 14]]) { P(x, y, "n"); P(x + 1, y, "n"); P(x, y + 1, "n"); }
  return out(g);
}
const PANE = [0, 1, 2, 3, 4, 5].map(paneFrame);
const planks = (w, h, legs, seat) => { const g = grid(w, h), [, H, V] = pen(g); H(0, w - 1, 0, "l"); H(0, w - 1, 1, "l"); H(0, w - 1, seat || 2, "L"); for (const x of legs) { V(x, 2, h - 1, "L"); V(x + 1, 2, h - 1, "l"); } return out(g); };
const BENCH = [planks(34, 7, [1, 16, 31])];
const TABLE = [planks(34, 7, [2, 30])];
const STOOL = [planks(10, 7, [1, 7])];
const LAMP = [["...ii...", "...ii...", "..viiv..", ".viiiiv.", ".viiiiv.", "..vvvv..", "...LL...", "..LLLL..", ".LLLLLL."]];
const PRINTS = [["GG........", "GG....GG..", "......GG.."]];
const PUDDLE = [["..pppppppppppp..", "ppppvvpppppppppp", "..pppppppppppp.."]];

// ---- the sheets: one set of people for each cape and wind
const GIRLS = ["tiny", "small", "sister", "fair"];
const art = (frames, o = {}) => ({ frames, pal: LZ_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const things = (frames, o = {}) => ({ frames, pal: THING_PAL, ...o }), setArt = (frames, o = {}) => ({ frames, pal: SET_PAL, ...o });
const windKey = (w) => (w < 0 ? "b" : w > 0 ? "f" : "");
const keyOf = (kind, cape, wind) => `${kind}${cape || ""}${windKey(wind)}`;
const PEOPLE_ART = {};
for (const cape of [0, 1, 2]) for (const wind of [0, -1, 1]) {
  const defs = {};
  for (const kind of [...GIRLS, "lady", "mother", "gran"]) {
    if (kind !== "lady" && !GIRLS.includes(kind) && cape) continue;
    if (kind === "lady" && cape === 1) continue;
    const frames = sheet(kind, { cape, wind }), key = keyOf(kind, cape, wind);
    defs[key] = art(frames);
    if (cape && (kind === "tiny" || kind === "small")) defs[`${key}Muff`] = art(sheet(kind, { cape, wind, muff: true }));
    if (cape === 2) defs[`${key}Snow`] = over(snowTop(frames, { maxRow: 2, rel: true }));
    if (kind === "lady") for (const child of [1, 2, 3, 4]) defs[`${key}Kid${child}`] = art(sheet(kind, { cape, wind, child }));
  }
  PEOPLE_ART[`${cape}${windKey(wind)}`] = defs;
}
const SON = {};
for (const hot of [0, 1]) for (const capless of [0, 1]) for (const blush of [0, 1]) SON[`son${hot}${capless}${blush}`] = art(sheet("son", { hot, capless, blush }));
SON.sonSnow = over(snowTop(sheet("son"), { maxRow: 2, rel: true }));
const DRESSING = { tinyBare: art(sheet("tiny", { bare: true, band: 0 })) };
const maskOf = (kind, o, base) => NAMES.map((n) => { const a = figure(kind, n, o), b = figure(kind, n, base); return a.map((r, y) => [...r].map((c, x) => (c !== b[y][x] ? c : ".")).join("")); });
const ring = (frames) => frames.map((f) => { const w = f[0].length, blankRow = ".".repeat(w + 2); return [blankRow, ...f.map((r) => `.${r}.`), blankRow]; });
// the three scarves and the headscarf as the mother puts them on, over the bare dress
const bandRows = (n) => NAMES.map((name) => { const a = figure("tiny", name, { bare: true, band: 1 }), b = figure("tiny", name, { bare: true, band: 0 }); const rows = []; const out2 = a.map((r, y) => { const diff = [...r].map((c, x) => (c !== b[y][x] ? c : ".")); if (diff.some((c) => c !== ".")) rows.push(y); return diff; }); return out2.map((r, y) => r.map((c) => (rows.indexOf(y) === n ? c.replace("Q", n === 1 ? "Q" : "R") : ".")).join("")); });
for (const n of [0, 1, 2]) DRESSING[`band${n}`] = over(ring(bandRows(n)));
DRESSING.kerchief = over(ring(maskOf("tiny", { band: 0 }, { bare: true, band: 0 })));
const REST = {
  hen: { frames: HEN, pal: HEN_PAL },
  basket: things(BASKET), bowl: things(BOWL), egg: things(EGG), sweet: things(SWEET), dish: things(DISH), coin: things(COIN), wood: things(WOOD), cap: things(CAP), scarf: things(SCARF), kerchiefThing: things(HEADSC),
  lying: things(LYING), blanket: things(BLANKET), peek: things(HEAD_PEEK), note: things(NOTE, { ring: false }), bigNote: things(NOTE, { scale: 3, ring: false }), puff: things(PUFF, { ring: false }),
  lyingBand0: things([lyingBand(0)], { ring: false }), lyingBand1: things([lyingBand(1)], { ring: false }), lyingBand2: things([lyingBand(2)], { ring: false }),
  post: setArt([gatePost(false), gatePost(true), gatePost(false, true), gatePost(true, true)]), leaf: setArt([gateLeaf(false), gateLeaf(true), gateLeaf(false, true), gateLeaf(true, true)]),
  house: setArt(HOUSE), pane: setArt(PANE), bench: setArt(BENCH), table: setArt(TABLE), stool: setArt(STOOL), lamp: setArt(LAMP), prints: setArt(PRINTS, { ring: false }), puddle: setArt(PUDDLE, { ring: false }),
};
const BASE = lazyArt({ ...REST, ...SON, ...DRESSING });
const VARIANTS = Object.fromEntries(Object.entries(PEOPLE_ART).map(([k, d]) => [k, lazyArt(d)]));
const ART = Object.assign({}, REST, SON, DRESSING, ...Object.values(PEOPLE_ART));
const sprites = () => BASE();
const variant = (cape, wind) => VARIANTS[`${cape}${windKey(wind)}`]();

// ---- the story's choices (pure; unit-tested)
const SCENES = { small: ["roost"], dawn: ["dress"], morning: ["yard", "passing", "son"], afternoon: ["gifts", "little"], dusk: ["bowl"], night: ["scarves", "hum"] };
const phaseKey = (ctx) => (smallHours(ctx) ? "small" : ctx.phase);
const sceneOf = (ctx) => {
  const key = phaseKey(ctx);
  if (key === "dusk" && ctx.lastPhase === "dusk") return ["bowl", "scarves", "hum"];
  return SCENES[key] || [];
};
// the n-th sequence of a part of the day
function sceneAt(ctx, n) {
  const list = sceneOf(ctx), key = phaseKey(ctx);
  if (!list.length) return null;
  if (key === "morning") return n === 0 ? list[0] : list[1 + ((n - 1) % 2)];
  if (key === "afternoon") return list[n % 2];
  return list[Math.min(n, list.length - 1)];
}
const INDOOR = ["dress", "bowl", "scarves", "hum"];
const WIDE = 300, NARROW = 180;
function planOf(ctx) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow", frost = ctx.band === "freezing";
  const hot = ctx.temperature >= 25;
  return {
    rain, storm, snow, frost, hot, fog: f === "fog",
    cape: hot ? 0 : rain || snow ? 2 : frost ? 1 : 0,
    windy: windOf(ctx) >= 2, gap: storm ? 28 : 34,
    pane: rain ? (storm ? 5 : 2) : snow ? 4 : frost ? 3 : f === "fog" ? 5 : phaseKey(ctx) === "night" || phaseKey(ctx) === "small" ? 1 : 0,
  };
}

// ---- places
const SET_ID = "lazarice-set";
const TABLE_UP = 14; // px: the table's top over the floor
const HOUSE_EDGE = 56; // px: the house's left wall, from the stage's right end
const SET_H = 72, SINK = 2, FLOOR = SET_H - SINK;
const MAXW = 470;
// where things stand on a card w px wide from x0: screen x
function spots(x0, x1, wide) {
  const w = x1 - x0;
  if (wide) {
    const lady = x1 - 66, sis = lady - 48;
    return { x0, x1, w, gate: x0 + 34, door: x1 - 40, lady, sis, win: x0 + 26, bench: x0 + 40, table: x1 - 62, mid: x0 + Math.round(w * 0.46) };
  }
  const lady = x1 - 22;
  return { x0, x1, w, gate: x0 + 22, door: x1 - 10, lady, sis: lady - 84, win: x0 + 22, bench: x0 + 40, table: x1 - 54, mid: x0 + Math.round(w * 0.46) };
}
// the set of one sequence: what stands on the card
function setData(X, name) {
  const { P, G, wide } = X, indoor = INDOOR.includes(name);
  return {
    indoor, wide, P, G, name,
    gate: !indoor && (wide || ["roost", "yard", "gifts"].includes(name)), house: !indoor && wide,
    gateOpen: false, door: false, puddles: [], prints: [], stool: name === "dress", lit: ["bowl", "scarves", "hum"].includes(name) || (indoor && (P.storm || P.fog)),
  };
}
// footprints lie in the snow on the card's edge, one line a little under the other
const printHtml = (S, x, row) => frameHtml(S.prints, 0, x - S.prints.w / 2, FLOOR - 2 + row * 2, { attrs: "data-k=\"prints\"" });
const puddleHtml = (S, x) => frameHtml(S.puddle, 0, x - S.puddle.w / 2, FLOOR - 4, { attrs: "data-k=\"puddle\"" });
// something laid on the ground while the scene runs: kept, and faded in
function onGround(X, list, item, html) {
  const box = X.set && firstBox(X.set);
  list.push(item);
  if (!box) return;
  box.el.insertAdjacentHTML("beforeend", html(sprites(), Math.round((Array.isArray(item) ? item[0] : item) - box.x)));
  X.run.fx(box.el.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
}
const addPrint = (X, x, row) => X.set && onGround(X, X.set.data.prints, [x, row], (S, px) => printHtml(S, px, row));
const puddleAt = (X, x) => X.P.rain && X.set && !X.set.data.puddles.some((q) => Math.abs(q - x) < 20) && onGround(X, X.set.data.puddles, x, puddleHtml);
function drawSet(box, D) {
  const S = sprites(), { G, P, wide } = D, X = (x) => Math.round(x - box.x);
  const at = (sp, f, x, o = {}, up = 0) => frameHtml(sp, f, X(x - sp.w / 2), FLOOR - sp.h - up + 2, o);
  let html = "";
  if (D.indoor) {
    html += `<div data-k="wall" style="position:absolute;left:${X(G.x0)}px;top:${FLOOR - 64}px;width:${Math.round(G.w)}px;height:66px;background:rgba(176,132,92,0.3);border-radius:4px"></div>`;
    if (!(D.name === "bowl" && !wide)) html += at(S.pane, D.lit && P.pane < 2 ? (D.name === "bowl" ? 0 : 1) : P.pane, G.win, { attrs: "data-k=\"pane\"" }, 24);
    html += at(S.bench, 0, G.bench, { attrs: "data-k=\"bench\"" });
    html += at(S.table, 0, G.table, { attrs: "data-k=\"table\"" });
    if (D.stool) html += at(S.stool, 0, G.mid, { attrs: "data-k=\"stool\"" });
    if (D.lit) html += steadyGlowHtml(52, X(G.table + 30), FLOOR - 26, { opacity: 0.75 });
    html += at(S.lamp, 0, G.table + 32, { attrs: "data-k=\"lamp\"" }, TABLE_UP - 2);
  } else {
    if (D.house) html += at(S.house, (D.door ? 1 : 0) + (P.snow ? 2 : 0) + (P.pane === 5 ? 4 : 0), G.x1 - 30, { attrs: "data-k=\"house\"" });
    if (D.gate) {
      const f = (P.snow ? 1 : 0) + (P.fog ? 2 : 0);
      html += at(S.post, f, G.gate - 16, { attrs: "data-k=\"gate\"" }) + at(S.post, f, G.gate + 16, { attrs: "data-k=\"post\"" });
      html += `<div data-k="leaf" style="position:absolute;left:${X(G.gate - 13)}px;top:${FLOOR - S.leaf.h + 2}px;width:${S.leaf.w}px;height:${S.leaf.h}px;transform-origin:0 50%;transform:scaleX(${D.gateOpen ? 0.25 : 1})">${frameHtml(S.leaf, f, 0, 0)}</div>`;
    }
    for (const [x, row] of D.prints) html += printHtml(S, X(x), row);
    for (const x of D.puddles) html += puddleHtml(S, X(x));
  }
  box.el.innerHTML = html;
}
function standSet(run, X, name) {
  const st = run.sf, data = setData(X, name);
  // where the girls are in the yard already, their two lines of prints lie there
  if (X.P.snow && !data.indoor && name !== "roost" && name !== "yard") for (let x = X.G.gate + 12; x < ROW(X).tiny - 10; x += 22) data.prints.push([x, 0], [x + 10, 1]);
  if (st.set && st.setCard === X.card.el) { Object.assign(st.set.data, data); DECOR.redraw(st.set); return st.set; }
  if (st.set) DECOR.retire(st.set);
  st.setCard = X.card.el;
  st.set = run.decorate({
    id: SET_ID, zone: "top", h: SET_H, inset: 0, sink: SINK, data,
    pick: onCardEl(X.card.el), draw: (box) => drawSet(box, box.data), grow: fadeIn, leave: fadeOut,
  });
  return st.set;
}
const inSet = (X, k) => { const b = X.set && firstBox(X.set); return b && b.el.querySelector(`[data-k="${k}"]`); };
// the gate swings on its post; the door of the house
async function gate(X, open) {
  X.set.data.gateOpen = open;
  const el = inSet(X, "leaf");
  if (!el) return true;
  el.style.transform = `scaleX(${open ? 0.25 : 1})`;
  X.run.fx(el, [{ transform: `scaleX(${open ? 1 : 0.25})` }, { transform: `scaleX(${open ? 0.25 : 1})` }], { duration: 700 });
  return $(X.C.wait(700));
}
const door = (X, open) => { if (X.wide) setDecor(X.set, "door", open); };

// ---- people and things on the stage
// (lift: she is kept in front of one who passes her)
const order = (X, a, y) => { a.el.style.zIndex = String(100 + Math.round(y - X.y) + (a.lift || 0)); };
const handPx = (a, name = a.pn) => { const [x, y] = handAt(a.kind, name); return [(x + 1) * 2, (y + 1) * 2]; };
const BASKET_AT = { dx: 2, dy: 10 }; // the basket's handle in her hand
// the pose that keeps what she has: the basket out of her skirt's way, the other small girl's hand
function poseFor(a, name) {
  if (a.basket) {
    const back = a.basket === "back";
    if (name === "stand" || name === "carry" || name === "low") return back ? "bb" : "bk";
    if (name === "sing") return back ? "bbsing" : "bksing";
    if (name === "tilt") return "bbtilt";
  }
  if (a.join && (name === "stand" || name === "sing" || name === "back")) return POSE[`${name}_${a.join}`] ? `${name}_${a.join}` : name;
  return name;
}
// what a person holds stays in the hand in every pose
function settle(a) {
  const [hx, hy] = handPx(a);
  for (const h of a.held) { h.box.style.left = `${Math.round(hx + h.dx - h.sp.w / 2)}px`; h.box.style.top = `${Math.round(hy + h.dy - h.sp.h / 2)}px`; }
}
const sheetFor = (X, a, d) => {
  if (a.kind === "son") return X.S[`son${X.P.hot && !X.indoor ? 1 : 0}${a.capless ? 1 : 0}${a.blush ? 1 : 0}`];
  if (a.bare) return X.S.tinyBare;
  const girl = GIRLS.includes(a.kind);
  const cape = X.indoor ? 0 : girl ? X.P.cape : a.kind === "lady" && X.P.cape ? 2 : 0;
  const wind = !X.indoor && X.P.windy ? (d > 0 ? -1 : 1) : 0;
  const muff = cape && X.P.frost && (a.kind === "tiny" || a.kind === "small") ? "Muff" : "";
  return variant(cape, wind)[keyOf(a.kind, cape, wind) + (a.child ? `Kid${a.child}` : muff)];
};
function dressSheet(X, a) { X.C.swap(a, sheetFor(X, a, a.d)); }
function pose(X, a, want, d = a.d) {
  const name = poseFor(a, want);
  a.pn = name;
  if (d !== a.d && X.P.windy && !X.indoor) { a.d = d; dressSheet(X, a); }
  X.C.pose(a, F[name], d);
  settle(a);
}
const LOOPS = { bb: ["bbw0", 2], w: ["w0", 4], c: ["cw0", 2], bk: ["bk0", 2], lf: ["lw0", 2], hw: ["hw0", 2], jb: ["jb0", 2], jf: ["jf0", 2], a: ["aw0", 2], fw: ["fw0", 2], bw: ["bw0", 2], jr: ["jr0", 2], jl: ["jl0", 2], kr: ["kr0", 2], kl: ["kl0", 2] };
function person(X, kind, x, o = {}) {
  const y = o.y != null ? o.y : X.y, d = o.d || 1, name = o.actor || { tiny: "tiny", small: "small", sister: "sister", fair: "fair", mother: "mother", gran: "gran", lady: "lady", son: "son" }[kind];
  const probe = { kind, capless: o.capless, blush: 0, bare: o.bare, child: o.child || 0, d };
  const sp = sheetFor(X, probe, d);
  const a = X.C.actor(sp, `lazarice-${name}`, {
    ...(kind === "sister" ? { name: "lazarice-sister" } : {}),
    speed: o.speed || X.speed, cycle: o.cycle || (kind === "tiny" || kind === "small" ? 440 : 560),
    dress: (el) => {
      if (X.indoor || !X.P.snow) return;
      const snow = kind === "son" ? X.S.sonSnow : X.P.cape === 2 ? variant(2, X.P.windy ? (d > 0 ? -1 : 1) : 0)[`${keyOf(kind, 2, X.P.windy ? (d > 0 ? -1 : 1) : 0)}Snow`] : null;
      if (snow) LOOKS.dress(X.run, el, LOOKS.of(X.ctx), { umbrella: null, strips: { snow }, sweat: false });
    },
  });
  Object.assign(a, probe, { held: [], pn: "stand" });
  X.C.place(a, x, y, d);
  order(X, a, y);
  pose(X, a, o.pose || "stand", d);
  a.el.style.opacity = "0";
  X.people.push(a);
  if (o.show !== false) show(X, a, o.ms);
  return a;
}
const fadeTo = (X, a, from, to, ms) => X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: from }, { ...X.C.at(a, a.x, a.y), opacity: to }], ms);
const show = (X, a, ms = 500) => safe(async () => { await $(fadeTo(X, a, 0, 1, ms)); a.el.style.opacity = ""; return true; });
async function vanish(X, a, ms = 500) { await $(fadeTo(X, a, 1, 0, ms)); a.el.style.opacity = "0"; return true; }
// walk to (x, y); loop: the step's frames
async function walk(X, a, x, o = {}) {
  const y = o.y != null ? o.y : a.y, dx = x - a.x, dy = y - a.y, d = o.d || (dx ? Math.sign(dx) : a.d);
  const ms = o.ms || Math.max(250, (Math.hypot(dx, dy) / (o.speed || a.speed)) * 1000);
  let loop = o.loop || (a.held.length ? "c" : "w");
  if (a.basket && (loop === "c" || loop === "w")) loop = a.basket === "back" ? "bb" : "bk";
  const [from, n] = LOOPS[loop];
  if (d !== a.d && X.P.windy && !X.indoor) { a.d = d; dressSheet(X, a); }
  a.pn = from;
  X.C.cycle(a, F[from], n, n > 2 ? a.cycle : a.cycle / 2, d);
  settle(a);
  const x0 = a.x, y0 = a.y;
  a.x = x;
  a.y = y;
  order(X, a, Math.max(y, y0));
  a.vx = dx / ms;
  a.until = performance.now() + ms;
  if (o.trail != null && X.P.snow) for (let px = 12; px < Math.abs(dx); px += 22) X.run.later((px / Math.abs(dx)) * ms, () => { if (!X.C.halted) addPrint(X, x0 + d * (px - 12), o.trail); });
  await $(X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x, y)], ms));
  a.vx = 0;
  order(X, a, y);
  pose(X, a, o.end || "stand", o.face || d);
  return true;
}
// something taken into the near hand: it fades in there, and stays in it
function hold(X, a, sp, f = 0, o = {}) {
  const box = wearFrame(a.el, sp, 0, 0, o.name || "thing", f);
  const h = { box, sp, dx: o.dx || 0, dy: o.dy || 0, name: o.name || "thing" };
  a.held.push(h);
  if (h.name === "basket" && a.kind === "sister") { a.basket = "front"; pose(X, a, a.pn === "stand" ? "stand" : a.pn); }
  settle(a);
  return h;
}
function release(a, h) {
  if (!h) return;
  h.box.remove();
  a.held = a.held.filter((q) => q !== h);
  if (h.name === "basket" && a.basket) a.basket = null;
}
// from one hand to another in one moment
function pass(X, from, h, to, o = {}) {
  const f = h.f || 0;
  const q = hold(X, to, o.sp || h.sp, o.f != null ? o.f : f, { name: h.name, dx: o.dx != null ? o.dx : h.dx, dy: o.dy != null ? o.dy : h.dy });
  release(from, h);
  return q;
}
// a thing standing on something: its bottom centre at (x, up px over the floor)
function thing(X, sp, x, up = 0, o = {}) {
  const a = X.C.actor(sp, `lazarice-${o.name || "thing"}`);
  X.C.place(a, x, X.y - up, 1);
  a.el.style.zIndex = String(o.z || 99);
  if (o.f) X.C.pose(a, o.f, 1);
  a.el.style.opacity = "0";
  if (o.show !== false) show(X, a, o.ms || 300);
  return a;
}
const setF = (X, a, f) => X.C.pose(a, f, a.d);
async function gone(X, a, ms = 300) { await $(vanish(X, a, ms)); a.el.remove(); return true; }
// notes and breath at the mouth
const mouthOf = (a) => { const k = KINDS[a.kind]; const hx = (CX + 3 + (k.bent ? 3 : 0) + 1) * 2; return [a.d > 0 ? hx : a.w - hx, (TOP + 6) * 2]; };
function note(X, a, big) {
  const at = actorAt(a.el);
  if (!at || !shown(a.el)) return;
  const [mx, my] = mouthOf(a), wind = X.P.storm || X.P.windy, ms = big ? 2200 : 1500;
  // a walker's notes come along for as long as the walk lasts
  const along = a.vx ? a.vx * Math.max(0, Math.min(ms, a.until - performance.now())) : 0;
  rise(X.run, X.run.stage, big ? X.S.bigNote : X.S.note, at.left + mx + a.d * 6, at.top + my, { cls: "sf-note", up: big ? 40 : 28, ms, dx: along + (wind ? -44 : a.d * (4 + Math.random() * 8)), frame: 0, clear: true });
  if (X.P.frost) breathe(X, a);
}
function breathe(X, a) {
  const at = actorAt(a.el);
  if (!at || X.indoor || !shown(a.el)) return;
  const [mx, my] = mouthOf(a);
  rise(X.run, X.run.stage, X.S.puff, at.left + mx + a.d * 8, at.top + my + 4, { cls: "sf-breath", up: 8, ms: 1100, dx: X.P.windy ? -16 : a.d * 12, clear: true });
}
// breath in frost, also while walking
function breathing(X) {
  if (!X.P.frost || X.indoor) return;
  let i = 0;
  const tick = () => {
    if (X.C.halted || X.C.done || X.run.dead) return;
    const list = X.people.filter((a) => a.el.isConnected);
    if (list.length) breathe(X, list[i++ % list.length]);
    X.run.later(Math.max(160, 900 / Math.max(1, list.length)), tick);
  };
  X.run.later(400, tick);
}
// singing for ms: mouths open and shut, notes rise
async function sing(X, list, ms, o = {}) {
  const n = Math.max(1, Math.round(ms / 500));
  for (let k = 0; k < n; k++) {
    list.forEach((a, i) => {
      if (o.poses && o.poses[i]) { pose(X, a, (k + i) % 2 ? o.poses[i] : o.poses[i] === "back" ? "back" : "stand"); return; }
      if (!o.still) pose(X, a, (k + i) % 2 ? "sing" : "stand");
    });
    if (!o.few || k % 3 === 0) note(X, list[k % list.length]);
    if (o.big && k % 4 === 2) note(X, o.big, true);
    if (o.each) o.each(k);
    await $(X.C.wait(500));
  }
  return true;
}
// several things at once; a halt of any stops the scene
async function all(...fs) {
  const ok = await Promise.all(fs.map((f) => safe(async () => { await (typeof f === "function" ? f() : f); return true; })));
  if (!ok.every(Boolean)) throw STOP;
}

// ---- the hen
function hen(X, x, o = {}) {
  const a = X.C.actor(X.S.hen, "lazarice-hen", { speed: o.speed || 34, cycle: 400 });
  X.C.place(a, x, o.y != null ? o.y : X.y + 1, o.d || 1);
  a.el.style.zIndex = String(o.z || 120);
  X.C.pose(a, o.f != null ? o.f : X.P.hot ? HF.flat : HF.stand, o.d || 1);
  a.pose = o.f != null || X.P.hot ? "other" : "stand";
  a.el.style.opacity = "0";
  if (o.show !== false) show(X, a);
  return a;
}
// in rain she stands on one leg, then the other, over a puddle
const henPose = (X, a, f, d = a.d) => { a.pose = f; X.C.pose(a, HF[f === "stand" && X.P.rain ? "one" : f], d); };
function henLegs(X, a) {
  let n = 0;
  const tick = () => {
    if (X.C.halted || X.C.done || X.run.dead || !a.el.isConnected) return;
    if (a.pose === "stand") X.C.pose(a, HF[++n % 2 ? "two" : "one"], a.d);
    X.run.later(1600, tick);
  };
  X.run.later(1600, tick);
}
async function henGo(X, a, x, o = {}) {
  const d = o.d || Math.sign(x - a.x) || a.d, ms = o.ms || Math.max(200, (Math.abs(x - a.x) / (o.speed || a.speed)) * 1000), x0 = a.x, y0 = a.y;
  a.pose = "walk";
  // in a strong wind she goes sideways, face to us
  X.C.cycle(a, X.P.windy ? HF.side : HF.walk, 2, 200, d);
  a.x = x;
  if (o.y != null) a.y = o.y;
  await $(X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x, a.y)], ms));
  henPose(X, a, o.end || "stand", d);
  puddleAt(X, x);
  return true;
}
// how a hen stands at the start of a scene: up from lying in the heat, on one leg in a puddle
async function henRest(X, a) {
  if (X.P.hot) { await $(X.C.wait(1500)); henPose(X, a, "stand"); }
  if (!X.P.rain) return;
  henPose(X, a, "stand");
  puddleAt(X, a.x);
  henLegs(X, a);
}

// ---- the scenes
const JOIN = 25; // px between the two small girls: their joined hands meet
const ROW = (X) => { const { G, P } = X, tiny = G.sis - P.gap; return { sister: G.sis, tiny, small: tiny - JOIN, fair: tiny - JOIN - P.gap }; };
const CAST = (X) => (X.wide ? ["sister", "tiny", "small", "fair"] : ["sister", "tiny"]);
const BACK = 2; // px: the row stands a step back, never off the card's edge
function rowUp(X, o = {}) {
  const R = ROW(X), girls = {};
  for (const k of CAST(X)) girls[k] = person(X, k, R[k], { y: X.y - BACK });
  return girls;
}
const basketFor = (X, a, n) => { const h = hold(X, a, X.S.basket, basketF(n, X.P.rain ? 1 : 0), { name: "basket", ...BASKET_AT }); a.eggs = n; return h; };
const basketEggs = (X, h, n, lift) => setFrame(h.box, X.S.basket, basketF(n, X.P.rain ? (lift ? 2 : 1) : 0));
const ladyUp = (X, x, o = {}) => person(X, "lady", x, { y: X.y - BACK, d: -1, ...o });
// the lady comes out of her door
async function ladyOut(X, x = X.G.lady) {
  door(X, true);
  const a = ladyUp(X, X.wide ? X.G.door : x, {});
  if (X.wide) await walk(X, a, x, { face: -1 });
  else await $(X.C.wait(500));
  door(X, false);
  return a;
}
// out from behind the house, or back behind it: what is past the wall is hidden
async function emerge(X, a, x, o = {}) {
  const edge = X.G.x1 - HOUSE_EDGE, ms = (Math.abs(x - a.x) / (o.speed || 34)) * 1000;
  const cut = (px) => `inset(-40px ${Math.round(px + a.w / 2 - edge)}px -6px -40px)`;
  if (a.clip) a.clip.cancel();
  a.clip = X.run.fx(a.el, [{ clipPath: cut(a.x) }, { clipPath: cut(x) }], { duration: ms, fill: "forwards" });
  a.el.style.opacity = "";
  await walk(X, a, x, { ms, loop: "a", end: "carry" });
  if (x < a.x0) { a.clip.cancel(); a.clip = null; }
  return true;
}
async function fan(X, a) {
  if (!X.P.hot) return true;
  for (let i = 0; i < 8; i++) { pose(X, a, i % 2 ? "fan1" : "fan0"); await $(X.C.wait(300)); }
  pose(X, a, "stand");
  return true;
}

const PLAYS = {
  async roost(X) {
    const { C, G } = X, y = X.y - (X.S.leaf.h - 4);
    const h = hen(X, G.gate, { y, f: HF.sleep });
    await $(C.wait(3200));
    henPose(X, h, "lean");
    await $(C.move(h.el, [C.at(h, G.gate, y), { transform: `${C.at(h, G.gate - 5, y).transform} rotate(-18deg)` }], 2200));
    h.el.style.transform = `${C.at(h, G.gate - 5, y).transform} rotate(-18deg)`;
    await $(C.wait(600));
    henPose(X, h, "wing");
    await $(C.wait(1300));
    henPose(X, h, "stand");
    await $(C.move(h.el, [{ transform: `${C.at(h, G.gate - 5, y).transform} rotate(-18deg)` }, C.at(h, G.gate, y)], 600));
    await $(C.wait(1200));
    henPose(X, h, "tuck");
    await $(C.wait(3000));
  },

  async dress(X) {
    const { C, G, S, wide } = X, y = X.y, stoolX = G.mid, up = 12;
    const mA = stoolX + 34, table = G.table;
    const sis = wide ? person(X, "sister", G.bench + 6, { y: y - 2, pose: "sit" }) : null;
    const tiny = person(X, "tiny", stoolX, { y: y - up, bare: true, pose: "out" });
    const mother = person(X, "mother", mA, { d: -1 });
    const pile = thing(X, S.scarf, table - 14, TABLE_UP, { f: 6, name: "scarves" });
    const ker = thing(X, S.kerchiefThing, table + 8, TABLE_UP, { name: "kerchief" });
    await $(C.wait(1200));
    for (let n = 0; n < 3; n++) {
      await walk(X, mother, table - 28, { end: "reach" });
      setF(X, pile, n === 2 ? 4 : 5 - n);
      if (n === 2) pile.el.style.opacity = "0";
      const s = hold(X, mother, S.scarf, 0, { name: "scarf", dy: 4 });
      await walk(X, mother, mA - 12, { face: -1, end: "reach", d: -1 });
      if (n === 0) {
        for (let i = 0; i < 4; i++) { pose(X, mother, i % 2 ? "low" : "reach"); await $(C.wait(420)); }
      } else {
        // the girl turns round on the stool; the mother holds her by the elbow
        pose(X, mother, "reach");
        for (const p of ["bout", "bout", "out"]) { pose(X, tiny, p); await $(C.wait(650)); }
      }
      release(mother, s);
      C.wear(tiny, S[`band${n}`], `band${n}`);
      pose(X, tiny, "out");
      await $(C.wait(700));
    }
    // the headscarf
    await walk(X, mother, table - 22, { end: "reach" });
    pose(X, tiny, "front");
    await $(gone(X, ker, 200));
    const k = hold(X, mother, S.kerchiefThing, 0, { name: "kerchief" });
    await walk(X, mother, stoolX + 26, { face: -1, d: -1, end: "up" });
    await $(C.wait(700));
    release(mother, k);
    C.wear(tiny, S.kerchief, "kerchief");
    for (let i = 0; i < 4; i++) { pose(X, mother, i % 2 ? "reach" : "up"); await $(C.wait(380)); }
    await walk(X, mother, mA + 12, { d: -1, face: -1, end: "carry" });
    await $(C.wait(1500));
    // down from the stool; three times between her mother and her sister
    await $(C.jump(tiny, stoolX + 14, y, 10, F.stand, 500));
    order(X, tiny, y);
    const a = wide ? G.mid - 38 : mother.x - 88, b = mother.x;
    if (sis) {
      pose(X, sis, "stand");
      sis.y = y; C.place(sis, sis.x, y);
      await walk(X, sis, a - 14, { face: 1 });
    }
    const left = wide ? a + 16 : a + 24, right = b - 24;
    pose(X, mother, "stand", -1);
    for (let n = 0; n < 3; n++) {
      await walk(X, tiny, n % 2 ? right : left, { speed: 40 });
      await $(C.wait(350));
    }
    const other = sis || mother;
    pose(X, tiny, "look", Math.sign(other.x - tiny.x) || 1);
    await $(C.wait(1200));
    for (let i = 0; i < 4; i++) { pose(X, other, i % 2 ? "stand" : "nod"); await $(C.wait(420)); }
    await $(C.wait(1500));
  },

  async yard(X) {
    const { C, G, wide, S } = X, y = X.y, R = ROW(X), back = y - BACK;
    // the hen is ahead of them and out of their way: she ends beside the step
    const h = wide ? hen(X, G.mid, {}) : null;
    if (h) await henRest(X, h);
    await $(C.wait(900));
    const fair = wide ? person(X, "fair", G.gate - 24, { y: back }) : null;
    const opener = fair || person(X, "sister", G.gate - 8, { y: back });
    await $(C.wait(700));
    pose(X, opener, "reach", 1);
    await gate(X, true);
    const sis = wide ? person(X, "sister", G.gate + 2, { y: back, show: false }) : opener;
    const walks = [], singers = [sis];
    const notes = { on: true };
    const chorus = safe(async () => { for (let k = 0; notes.on; k++) { note(X, singers[k % singers.length]); await $(C.wait(600)); } });
    if (h) walks.push(safe(() => henGo(X, h, G.x1 - 14, { d: 1 })));
    if (wide) {
      basketFor(X, sis, 2);
      walks.push(safe(async () => { await show(X, sis, 400); await walk(X, sis, R.sister, { y: back, face: 1 }); }));
      await $(C.wait(1300));
    }
    // the two small ones set off together, one body width apart, hand in hand
    const tiny = person(X, "tiny", G.gate + 8, { y: back, show: false });
    const small = wide ? person(X, "small", G.gate + 8 - (R.tiny - R.small), { y: back, show: false }) : null;
    singers.push(tiny);
    const ms = ((R.tiny - tiny.x) / X.speed) * 1000;
    if (small) { tiny.join = "b"; small.join = "f"; singers.push(small); }
    walks.push(safe(async () => { await all(show(X, tiny, 400), walk(X, tiny, R.tiny, { loop: small ? "jb" : "w", ms, face: 1, trail: 0 })); }));
    if (small) walks.push(safe(async () => { await all(show(X, small, 400), walk(X, small, R.small, { loop: "jf", ms, face: 1, trail: 1 })); }));
    await all(...walks);
    if (!wide) basketFor(X, sis, 2);
    // she comes last and shuts it
    if (wide) { singers.push(fair); await walk(X, fair, G.gate + 14, { y: back }); pose(X, fair, "behind", 1); await gate(X, false); await walk(X, fair, R.fair, { face: 1 }); }
    else { pose(X, sis, "behind", 1); await gate(X, false); await walk(X, sis, R.sister, { face: 1 }); }
    notes.on = false;
    await chorus;
    const girls = wide ? [sis, tiny, small, fair] : [sis, tiny];
    // the lady comes out, drying her hands on her apron
    const lady = await ladyOut(X);
    for (let i = 0; i < 6; i++) { pose(X, lady, i % 2 ? "waist" : "carry"); await $(C.wait(320)); }
    await fan(X, lady);
    // they sing for her
    pose(X, lady, "heart");
    await sing(X, girls, 9000, { poses: girls.map((a) => (a.kind === "tiny" ? "back" : null)), big: tiny, each: (k) => { pose(X, lady, k % 2 ? "heart" : "swaysing"); if (k % 2 === 0) lady.pn = "heart"; } });
    girls.forEach((a) => pose(X, a, "stand"));
    pose(X, lady, "stand");
    await $(C.wait(500));
    // the lady calls into the house; her son looks out, and is gone
    if (wide) {
      door(X, true);
      pose(X, lady, "cheek", 1);
      await $(C.wait(900));
      const head = thing(X, S.peek, G.door + 8, 34, { name: "peek", z: 98 });
      await $(C.wait(2200));
      await $(gone(X, head, 250));
      door(X, false);
    }
    pose(X, lady, "stand", -1);
    await $(C.wait(1500));
  },

  async passing(X) {
    const { C, G, wide, S, D } = X, y = X.y, back = y - BACK, R = ROW(X);
    const again = !!D.st.passed;
    diaryMark(D, "passed");
    const girls = rowUp(X);
    if (girls.small) { girls.tiny.join = "b"; girls.small.join = "f"; pose(X, girls.tiny, "stand"); pose(X, girls.small, "stand"); }
    const lady = wide ? ladyUp(X, G.lady) : null;
    const h = wide ? hen(X, G.gate - 10, {}) : null; // by the gate
    if (h) await henRest(X, h);
    thing(X, S.basket, wide ? G.gate + 28 : G.x1 - 14, 0, { f: basketF(2, X.P.rain ? 1 : 0), name: "basket", z: 121 });
    await $(C.wait(900));
    // the two big ones face each other
    const opp = girls.fair || person(X, "fair", G.x0 + 44, { y: back });
    const mc = wide ? Math.round((G.gate + G.lady) / 2) : Math.round((G.x0 + G.x1) / 2);
    const half = wide ? 56 : Math.round(G.w / 2) - 44;
    const pair = girls.small || null, tiny = girls.tiny, sis = girls.sister;
    // the small ones pass by order in depth: at the back behind the big two, in front of them at the front
    tiny.lift = -1;
    if (pair) pair.lift = -1;
    await all(
      () => walk(X, sis, mc + half, { y: back, face: -1 }),
      () => walk(X, opp, mc - half, { y: back, face: 1 }),
      () => walk(X, tiny, pair ? mc + 12 : mc, { y: back, end: pair ? "joinL" : "front", face: 1 }),
      pair ? () => walk(X, pair, mc - 12, { y: back, end: "joinR", face: 1 }) : Promise.resolve(),
    );
    pose(X, tiny, pair ? "joinL" : "front", 1);
    const bigs = [sis, opp];
    const song = { on: true };
    const chorus = safe(async () => { for (let k = 0; song.on; k++) { pose(X, sis, k % 2 ? "sing" : "stand", sis.d); if (!opp.barring) pose(X, opp, k % 2 ? "stand" : "sing", 1); note(X, bigs[k % 2]); await $(C.wait(700)); } });
    await $(C.wait(2200));
    // once, twice, three times
    for (let n = 1; n <= 3; n++) {
      const front = n % 2 === 1;
      await all(
        () => walk(X, tiny, tiny.x, { y: front ? y : back, loop: pair ? (front ? "jl" : "kl") : front ? "fw" : "bw", end: pair ? (front ? "joinL" : "joinLb") : "front", d: 1, speed: 9 }),
        pair ? () => walk(X, pair, pair.x, { y: front ? y : back, loop: front ? "jr" : "kr", end: front ? "joinR" : "joinRb", d: 1, speed: 9 }) : Promise.resolve(),
      );
      await $(C.wait(1200));
    }
    if (again) {
      pose(X, tiny, "look", pair ? -1 : 1);
      await $(C.wait(3500));
    } else {
      // a fourth time: held back
      if (pair) {
        pose(X, pair, "joinR", 1);
        await walk(X, tiny, mc + 17, { y: back, loop: "kl", end: "joinLb", d: 1, speed: 9 });
      } else {
        await walk(X, tiny, tiny.x, { y: back, loop: "bw", end: "front", d: 1, speed: 9 });
        opp.barring = true;
        await walk(X, opp, tiny.x - 24, { y: y - 2, ms: 700, end: "bar", face: 1 });
      }
      await $(C.wait(700));
      song.on = false;
      await chorus;
      if (pair) await walk(X, sis, tiny.x + 23, { y: y - 2, face: -1, end: "up", d: -1 });
      pose(X, tiny, pair ? "joinL" : "front", 1);
      const hum = safe(async () => { for (let k = 0; k < 6; k++) { note(X, sis); await $(C.wait(700)); } });
      await hum;
    }
    song.on = false;
    await chorus;
    await $(C.wait(1200));
  },

  async son(X) {
    const { C, G, wide, S } = X, y = X.y, back = y - BACK;
    const girls = rowUp(X), list = Object.values(girls), { sister: sis, tiny } = girls;
    const lady = wide ? ladyUp(X, G.door) : null; // on the step
    const h = wide ? hen(X, G.gate + 40, {}) : null;
    if (h) await henRest(X, h);
    await $(C.wait(1000));
    const sonX = wide ? G.x1 - 84 : G.lady - 6, hid = G.x1 - HOUSE_EDGE + 32;
    const son = person(X, "son", wide ? hid : sonX, { y: back, d: -1, show: false });
    son.lift = -3; // the lady and the girls go before him
    order(X, son, back);
    if (wide) son.el.style.clipPath = "inset(0 100% 0 0)";
    const wood = hold(X, son, S.wood, 0, { name: "wood", dy: -2, dx: -2 });
    if (wide) {
      son.x0 = hid;
      son.el.style.clipPath = "";
      await emerge(X, son, sonX);
    } else {
      await show(X, son, 600);
      pose(X, son, "carry", -1);
    }
    await $(C.wait(900));
    // he sees them and turns to go; his mother points to the place beside her
    if (wide) {
      await emerge(X, son, hid, { speed: 40 });
      await $(C.wait(500));
      pose(X, lady, "reach", -1);
      await $(C.wait(1400));
      await emerge(X, son, sonX);
      pose(X, lady, "stand", -1);
    }
    // this song is for him
    son.blush = 1; dressSheet(X, son);
    pose(X, son, "look", -1);
    await sing(X, list, 5000);
    list.forEach((a) => pose(X, a, "stand"));
    if (wide) {
      // his mother takes the wood and carries it in
      pose(X, son, "carry", 1);
      await walk(X, lady, sonX + 24, { face: -1, end: "carry" });
      await $(C.wait(700));
      pass(X, son, wood, lady, {});
      await $(C.wait(500));
      door(X, true);
      await walk(X, lady, G.door, { loop: "a", end: "carry" });
      await $(vanish(X, lady, 500));
    } else {
      pose(X, son, "low", 1);
      await $(C.wait(600));
      release(son, wood);
      thing(X, S.wood, G.x1 - 16, 0, { name: "wood", z: 90 });
      await walk(X, son, sis.x + 50, { d: -1 });
    }
    // two empty hands: off with the cap, round and round
    pose(X, son, "up", -1);
    await $(C.wait(400));
    son.capless = 1; dressSheet(X, son);
    const cap = hold(X, son, S.cap, 0, { name: "cap" });
    await $(C.wait(300));
    pose(X, son, "carry", -1);
    for (let k = 0; k < 10; k++) { setFrame(cap.box, S.cap, k % 2); await $(C.wait(300)); }
    // the song ends; he bows much too low, the cap in his hand, and puts it on
    pose(X, son, "bow", -1);
    await $(C.wait(1500));
    pose(X, son, "up", -1);
    await $(C.wait(500));
    release(son, cap);
    son.capless = 0; son.blush = 0; dressSheet(X, son);
    await $(C.wait(700));
    // in, and out again with the sweets
    let offer = null;
    if (wide) {
      door(X, true);
      await walk(X, son, G.door);
      await $(vanish(X, son, 400));
      hold(X, son, S.dish, 0, { name: "dish", dx: 14, dy: -10 });
      await $(C.wait(700));
      pose(X, son, "low", -1);
      await $(fadeTo(X, son, 0, 1, 400));
      son.el.style.opacity = "";
      door(X, false);
      son.lift = 0;
      await walk(X, son, sis.x + 62, { y, loop: "c", end: "low" });
    }
    // he holds it down to her; she takes one for her sister, and only then her own
    const bend = async () => { pose(X, son, "bend", -1); await $(C.wait(300)); pose(X, son, "offer", -1); };
    if (!wide) { pose(X, son, "waist", -1); await $(C.wait(500)); offer = [hold(X, son, S.sweet, 0, { name: "sweet", dx: -2 }), hold(X, son, S.sweet, 1, { name: "sweet", dx: 5 })]; }
    await bend();
    const at = son.x - (wide ? 44 : 30);
    tiny.lift = 5; // her hand is seen in the dish
    await walk(X, tiny, at, { y, face: 1 });
    const take = async (f, i) => {
      pose(X, tiny, "reach", 1);
      await $(C.wait(700));
      if (offer) release(son, offer[i]);
      const s = hold(X, tiny, S.sweet, f, { name: "sweet" });
      await $(C.wait(500));
      return s;
    };
    const first = await take(0, 0);
    const other = girls.small || sis;
    await walk(X, tiny, other.x + 30, { loop: "c", y: wide ? y : back + 2, face: -1, end: "reach" });
    pose(X, other, "reach", 1);
    await $(C.wait(900));
    release(tiny, first);
    hold(X, other, S.sweet, 0, { name: "sweet" });
    await $(C.wait(700));
    await walk(X, tiny, at, { y, face: 1 });
    await take(1, 1);
    pose(X, tiny, "carry", 1);
    await $(C.wait(1800));
  },

  async gifts(X) {
    const { C, G, wide, S } = X, y = X.y, back = y - BACK, R = ROW(X);
    const girls = rowUp(X), { sister: sis, tiny, small, fair } = girls;
    const basket = basketFor(X, sis, 3);
    // the hen waits at the far end, beyond everybody
    const rest = G.x1 - (wide ? 12 : 14);
    const h = hen(X, rest, { d: -1 });
    await henRest(X, h);
    const near = sis.x + 30;
    const lady = ladyUp(X, wide ? G.door : near, { show: false });
    const bowl = hold(X, lady, S.bowl, 6, { name: "bowl", dx: -12, dy: -2 });
    door(X, true);
    await show(X, lady, 500);
    if (wide) await walk(X, lady, near, { loop: "c", face: -1 });
    door(X, false);
    let n = 3;
    for (let i = 0; i < 3; i++) {
      pose(X, lady, "carry", -1);
      const egg = hold(X, lady, S.egg, i % 2, { name: "egg" });
      if (X.P.rain) basketEggs(X, basket, n, true);
      await $(C.wait(600));
      pose(X, lady, "reach", -1);
      await $(C.wait(700));
      release(lady, egg);
      basketEggs(X, basket, ++n, X.P.rain && i < 2);
      await $(C.wait(400));
    }
    const list = [sis, tiny, small, fair].filter(Boolean);
    const sweet = (a, i) => { pose(X, a, "reach", a.d); hold(X, a, S.sweet, i % 4, { name: "sweet" }); };
    // on a narrow card the lady gives the sweets: the sister's while she stands by her
    if (!wide) { pose(X, lady, "reach", -1); await $(C.wait(500)); sweet(sis, 0); await $(C.wait(600)); }
    // the bowl goes down on the step
    await walk(X, lady, wide ? G.door : G.lady, { loop: "c", face: 1, end: "low" });
    release(lady, bowl);
    thing(X, S.bowl, wide ? lady.x + 20 : lady.x + 8, wide ? 2 : 0, { f: 6, name: "bowl", ms: 200, z: 95 });
    pose(X, lady, "stand", -1);
    // the hen comes up beside the basket and stretches her neck to see in
    await henGo(X, h, sis.x + 44, { y: back + 1, d: -1, end: "stretch", speed: 46 });
    await $(C.wait(2600));
    await henGo(X, h, rest, { y: y + 1, d: 1, speed: 60 });
    henPose(X, h, "stand", -1);
    // the son goes along in front of the row; each girl takes one
    if (wide) {
      door(X, true);
      const son = person(X, "son", G.door, { y: y + 2, d: -1, show: false });
      hold(X, son, S.dish, 0, { name: "dish", dx: 14, dy: -10 });
      await $(show(X, son, 400));
      door(X, false);
      for (let i = 0; i < list.length; i++) {
        await walk(X, son, list[i].x + 26, { loop: "c", end: "low", speed: 52 });
        sweet(list[i], i);
        await $(C.wait(500));
      }
      door(X, true);
      await walk(X, son, G.door, { loop: "c", y: back, speed: 60 });
      await $(vanish(X, son, 400));
      door(X, false);
    }
    // the coin, from the apron pocket into the smallest girl's palm; the sister steps aside for it
    const sisX = sis.x;
    sis.lift = 20; // the lady goes behind her
    lady.lift = -3; // and behind the others
    await all(
      () => walk(X, sis, wide ? G.lady - 2 : sisX + 50, { face: 1, speed: 44 }),
      () => walk(X, lady, tiny.x + 30, { y: back, loop: "c", face: -1, end: "reach", speed: 44 }),
    );
    if (!wide) { sweet(tiny, 1); await $(C.wait(700)); }
    pose(X, lady, "waist", -1);
    await $(C.wait(700));
    const coin = hold(X, lady, S.coin, 0, { name: "coin", dy: -2 });
    await $(C.wait(500));
    pose(X, lady, "reach", -1);
    pose(X, tiny, "reach", 1);
    await $(C.wait(700));
    release(lady, coin);
    const palm = hold(X, tiny, S.coin, 0, { name: "coin", dy: -2 });
    await $(C.wait(700));
    pose(X, lady, "low", -1);
    await $(C.wait(700));
    pose(X, tiny, "waist", 1);
    await $(C.wait(800));
    release(tiny, palm);
    // (on a narrow card she stops short of where the hen stands)
    await all(() => walk(X, lady, wide ? G.lady : G.lady - 24, { y: back, face: -1 }), () => walk(X, sis, sisX, { face: 1, d: -1 }));
    sis.lift = 0;
    lady.lift = 0;
    order(X, sis, sis.y);
    await fan(X, lady);
    // out through the gate, singing
    const opener = fair || sis;
    await walk(X, opener, G.gate + 18, { y: back, d: -1, end: "reach" });
    await gate(X, true);
    await walk(X, opener, G.gate - 24, { y: back, d: -1, face: 1, end: "reach" });
    const leave = [small, tiny, fair ? sis : null].filter(Boolean);
    const song = { on: true };
    const chorus = safe(async () => { for (let k = 0; song.on; k++) { const a = leave[k % leave.length]; if (a && a.el.style.opacity !== "0") note(X, a); await $(C.wait(550)); } });
    await all(
      ...leave.map((a, i) => async () => { await $(C.wait(i * 900)); await walk(X, a, G.gate + 2, { y: back, d: -1 }); await $(vanish(X, a, 450)); }),
      // the hen walks behind the last of them all the way
      async () => { await $(C.wait((leave.length - 1) * 900 + 500)); await henGo(X, h, G.gate + 34, { d: -1, speed: X.speed }); },
    );
    song.on = false;
    await chorus;
    // the last one shuts it from outside
    pose(X, opener, "reach", 1);
    await gate(X, false);
    await walk(X, opener, G.gate - 32, { d: -1 });
    await $(vanish(X, opener, 400));
    await henGo(X, h, G.gate + 28, { d: -1 });
    await $(C.wait(800));
    henPose(X, h, "stand", 1);
    await $(C.wait(900));
    pose(X, lady, "out", -1);
    await $(C.wait(2600));
  },

  async little(X) {
    const { C, G, wide } = X, y = X.y, back = y - BACK;
    const girls = rowUp(X), { sister: sis, tiny } = girls, list = Object.values(girls);
    const basket = basketFor(X, sis, 3);
    const lx = wide ? G.lady + 6 : G.lady - 4;
    const lady = ladyUp(X, lx, { child: 1 });
    const h = wide ? hen(X, G.gate + 40, {}) : null;
    if (h) await henRest(X, h);
    await $(C.wait(1500));
    await sing(X, list, 6000, { few: true });
    list.forEach((a) => pose(X, a, "stand"));
    // the basket goes round behind her, and she steps close: a small fist gets hold of her headscarf
    basket.box.style.transition = "left .4s, top .4s";
    sis.basket = "back";
    basket.dx = -4;
    pose(X, sis, "stand", 1);
    await $(C.wait(500));
    basket.box.style.transition = "";
    await walk(X, sis, lady.x - 38, { face: 1 });
    pose(X, sis, "tilt", 1);
    lady.child = 2; dressSheet(X, lady);
    const notes = safe(async () => { for (let k = 0; k < 9; k++) { note(X, sis); await $(C.wait(700)); } });
    await $(C.wait(3600));
    // the lady's free hand opens the little fist
    pose(X, lady, "unclasp", -1);
    await $(C.wait(900));
    lady.child = 4; dressSheet(X, lady);
    pose(X, sis, "sing", 1);
    await $(C.wait(900));
    lady.child = 1; dressSheet(X, lady);
    pose(X, lady, "stand", -1);
    await notes;
    await walk(X, sis, sis.x - 8, { d: 1, ms: 500, end: "sing" });
    note(X, sis, true);
    lady.child = 3; dressSheet(X, lady);
    await $(C.wait(3000));
    lady.child = 1; dressSheet(X, lady);
    list.forEach((a) => pose(X, a, "stand"));
    await $(C.wait(1500));
  },

  async bowl(X) {
    const { C, G, S, wide } = X, y = X.y;
    const tx = G.table;
    const mother = person(X, "mother", tx + 46, { d: -1 });
    const bowl = thing(X, S.bowl, tx, TABLE_UP, { f: 0, name: "bowl" });
    await $(C.wait(1000));
    const sis = person(X, "sister", G.x0 + 14, { show: false }), tiny = person(X, "tiny", G.x0 + 14, { show: false });
    const b = hold(X, sis, S.basket, basketF(6), { name: "basket", ...BASKET_AT });
    await all(
      async () => { await show(X, sis, 400); await walk(X, sis, tx - 38, { loop: "c", end: "carry" }); },
      async () => { await $(C.wait(1200)); await show(X, tiny, 400); await walk(X, tiny, tx - 66, {}); },
    );
    // the full basket on the table
    pose(X, sis, "bkput", 1);
    await $(C.wait(700));
    release(sis, b);
    const basket = thing(X, S.basket, tx - 22, TABLE_UP, { f: basketF(6), name: "basket", ms: 150 });
    await $(C.wait(300));
    await walk(X, sis, wide ? G.bench + 10 : G.x0 + 12, { d: -1, face: 1 });
    const from = tx - 34, into = tx - 12;
    await walk(X, tiny, from, { y: y + 2 });
    // six eggs, one at a time, with both hands
    let n = 6;
    for (let i = 0; i < 6; i++) {
      await walk(X, tiny, from, { ms: 400, end: "lift", d: 1 });
      await $(C.wait(300));
      const egg = hold(X, tiny, S.egg, i % 2, { name: "egg", dx: 2 });
      setF(X, basket, basketF(--n));
      await $(C.wait(250));
      await walk(X, tiny, into, { loop: "lf", end: "lift", speed: 44 });
      if (i === 5) {
        // the last one, to her cheek for a moment
        pose(X, tiny, "cheek", 1);
        await $(C.wait(2200));
        pose(X, tiny, "lift", 1);
      }
      await $(C.wait(400));
      release(tiny, egg);
      setF(X, bowl, i + 1);
      await $(C.wait(300));
    }
    // the coin from under the red band
    pose(X, tiny, "waist", 1);
    await $(C.wait(1300));
    const coin = hold(X, tiny, S.coin, 0, { name: "coin", dy: -2 });
    await $(C.wait(700));
    await walk(X, tiny, tx + 5, { end: "lay", ms: 500 });
    await $(C.wait(700));
    release(tiny, coin);
    thing(X, S.coin, tx + 17, TABLE_UP, { f: 1, name: "coin", ms: 150, z: 122 });
    await $(C.wait(500));
    await walk(X, tiny, from, { d: -1, face: 1 });
    pose(X, mother, "nod", -1);
    await $(C.wait(1500));
  },

  async scarves(X) {
    const { C, G, S, wide } = X, y = X.y;
    const bx = G.bench + (wide ? 4 : 0);
    const girl = thing(X, S.lying, bx, 13, { name: "sleeper", z: 101 });
    const bands = [0, 1, 2].map((i) => wearFrame(girl.el, S[`lyingBand${i}`], 0, 0, "band"));
    const folded = thing(X, S.blanket, bx + 44, 12, { f: 0, name: "blanket", z: 102 });
    const mother = person(X, "mother", bx + (wide ? 36 : 30), { d: -1, y: y + 2 });
    const sis = wide ? person(X, "sister", bx + 70, { d: -1, y: y + 2 }) : null;
    thing(X, S.bowl, G.table + 10, TABLE_UP, { f: 6, name: "bowl" });
    const keeper = sis || mother;
    let arm = null;
    await $(C.wait(1500));
    for (let i = 0; i < 3; i++) {
      pose(X, mother, "low", -1);
      await $(C.wait(900));
      bands[i].remove();
      const s = hold(X, mother, S.scarf, 0, { name: "scarf", dy: 4 });
      if (i === 2) setF(X, girl, 1);
      for (const p of ["reach", "up", "reach"]) { pose(X, mother, p, -1); await $(C.wait(450)); }
      if (sis) {
        pose(X, mother, "behind", -1);
        pose(X, sis, "reach", -1);
        await $(C.wait(700));
      }
      release(mother, s);
      if (arm) setFrame(arm.box, S.scarf, i + 1);
      else arm = hold(X, keeper, S.scarf, 1, { name: "arm", dy: 6, dx: sis ? 6 : -2 });
      if (sis) pose(X, sis, "low", -1);
      await $(C.wait(700));
    }
    // she takes the little hands, lays the arms down and draws the blanket over her
    await walk(X, mother, bx + 18, { face: -1, end: "up", d: -1 });
    await $(C.wait(700));
    setF(X, girl, 2);
    pose(X, mother, "reach", -1);
    await $(C.wait(700));
    setF(X, girl, 0);
    pose(X, mother, "low", -1);
    await $(C.wait(900));
    // she stands at its foot end, her hands on the hem
    await walk(X, mother, bx + 28, { face: -1, end: "low", d: 1, ms: 500 });
    await $(gone(X, folded, 300));
    thing(X, S.blanket, bx, 11, { f: 1, name: "blanket", z: 101, ms: 900 });
    await $(C.wait(1200));
    pose(X, mother, "stand", -1);
    // the scarves, folded, on the table beside the eggs
    await walk(X, keeper, G.table - 26, { loop: "c", d: 1, end: "reach" });
    release(keeper, arm);
    thing(X, S.scarf, G.table - 14, TABLE_UP, { f: 6, name: "scarves", ms: 150 });
    await $(C.wait(2200));
  },

  async hum(X) {
    const { C, G, S, wide } = X;
    const tx = G.table;
    const gran = person(X, "gran", tx - 40, { d: 1 });
    thing(X, S.bowl, tx + 10, TABLE_UP, { f: 6, name: "bowl" });
    const pile = thing(X, S.scarf, tx - 14, TABLE_UP, { f: 6, name: "scarves" });
    thing(X, S.blanket, G.bench + 12, 12, { f: 0, name: "blanket" });
    await $(C.wait(1200));
    for (let i = 0; i < 4; i++) { pose(X, gran, i % 2 ? "low" : "reach", 1); await $(C.wait(450)); }
    pose(X, gran, "reach", 1);
    setF(X, pile, 5);
    const s = hold(X, gran, S.scarf, 0, { name: "scarf", dy: 4 });
    await $(C.wait(900));
    await walk(X, gran, tx - 66, { d: -1, face: 1, end: "waist" });
    setFrame(s.box, S.scarf, 7);
    s.dx = 4; s.dy = 0;
    settle(gran);
    // two steps: forward, back, forward, humming
    const hum = safe(async () => { for (let k = 0; k < 9; k++) { note(X, gran); await $(C.wait(800)); } });
    await $(C.wait(1200));
    for (const dx of [-26, 26, -26]) {
      await walk(X, gran, gran.x + dx, { d: 1, speed: 20, loop: "hw", end: "waist" });
      await $(C.wait(700));
    }
    await hum;
    setFrame(s.box, S.scarf, 4);
    s.dy = 2;
    settle(gran);
    pose(X, gran, "carry", 1);
    await $(C.wait(1200));
    await walk(X, gran, tx - 40, { d: 1, end: "reach" });
    release(gran, s);
    setF(X, pile, 6);
    await $(C.wait(2000));
  },
};

// ---- no card wide enough for any of it: a walk along the bottom of the screen
async function stroll(X) {
  const { C, S, P } = X, vw = innerWidth, y = innerHeight - 2, key = phaseKey(X.ctx);
  const speed = Math.max(52, (vw + 140) / 24);
  X.y = y;
  const who = {
    small: [["hen", 0]], dawn: [["mother", 34], ["tiny", 0]], morning: [["tiny", 56], ["small", 78], ["sister", 0]],
    afternoon: [["sister", 0], ["tiny", 38], ["hen", 74]], dusk: [["mother", 0]], night: [["gran", 0]],
  }[key] || [];
  const order2 = key === "morning" ? { sister: 0, tiny: 40, small: 62 } : Object.fromEntries(who);
  const lead = -20, list = [];
  for (const [kind] of who) {
    const back = order2[kind];
    if (kind === "hen") {
      const h = hen(X, lead - back, { y, show: true, f: HF.stand });
      list.push(() => henGo(X, h, vw + 30 + (74 - back), { speed }));
      continue;
    }
    const a = person(X, kind, lead - back, { y, speed });
    let loop = "w";
    if (key === "dawn" && kind === "mother") { hold(X, a, S.scarf, 1, { name: "scarf", dy: 6, dx: 6 }); loop = "c"; }
    if (kind === "sister") { basketFor(X, a, key === "afternoon" ? 6 : 2); loop = "c"; }
    if (kind === "mother" && key === "dusk") { hold(X, a, S.basket, basketF(6, P.rain ? 1 : 0), { name: "basket", dy: 8 }); loop = "c"; }
    if (kind === "gran") { hold(X, a, S.scarf, 4, { name: "scarf", dy: -4, dx: 6 }); loop = "a"; }
    if (kind === "tiny" && key === "morning") loop = "jb";
    if (kind === "small") loop = "jf";
    list.push(async () => {
      await walk(X, a, vw + 30 + 78 - back, { loop, speed });
    });
  }
  if (key === "morning" || key === "night") {
    let on = true;
    const notes = safe(async () => { for (let k = 0; on; k++) { const a = X.people[k % X.people.length]; if (a) note(X, a); await $(C.wait(700)); } });
    await all(...list);
    on = false;
    await notes;
  } else await all(...list);
}

// ---- one sequence
async function play(run, ctx) {
  if (!sceneOf(ctx).length) return;
  const S = sprites(), st = run.sf || (run.sf = {});
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "lzDate", {}), key = phaseKey(ctx), n = D.st[`n_${key}`] || 0, name = sceneAt(ctx, n);
  const P = planOf(ctx), indoor = INDOOR.includes(name);
  const plats = DECOR.forPass(run.owner), decor = DECOR.forDecor(run.owner);
  const fit = (min) => blankFirst(upperCards(decor, min, 0.95), { w: min, up: SET_H }).find((c) => plats.some((p) => p.el === c.el));
  const card = st.setCard && decor.find((c) => c.el === st.setCard && c.width >= NARROW && plats.some((p) => p.el === c.el)) || fit(WIDE) || fit(NARROW);
  const plat = card && plats.find((c) => c.el === card.el);
  diaryMark(D, `n_${key}`, n + 1);
  const leg = plat ? cardLeg(plat, 1, 0) : edgeLeg(1);
  const wide = !!card && card.width >= WIDE;
  const done = await castPass(run, { legs: plat ? [leg] : null, speed: 48, cycle: 560 }, async (C) => {
    const X = { C, run, S, P, D, ctx, card, indoor: indoor && !!plat, people: [], y: leg.y, wide };
    if (!plat) { breathing(X); await stroll(X); return; }
    const x0 = card.left + 4, x1 = Math.min(card.left + card.width - 4, x0 + MAXW);
    X.G = spots(x0, x1, wide);
    X.speed = Math.max(46, (X.G.w - 60) / 7);
    X.set = standSet(run, X, name);
    if (!indoor) breathing(X);
    await $(C.wait(300));
    await PLAYS[name](X);
    X.people.length = 0;
    await all(...C.actors.filter((a) => a.el.isConnected && a.el.style.opacity !== "0").map((a) => () => $(C.move(a.el, [{ transform: a.el.style.transform, opacity: 1 }, { transform: a.el.style.transform, opacity: 0 }], 600))));
  });
  await run.sleep(done ? 1500 : 800);
}

defineSeason({
  id: "lazarice-rs",
  name: "Lazarice",
  aka: ["Лазарице", "Lazareva subota"],
  since: "0.3.4",
  version: 2,
  cultures: ["serbia"],
  date: DATE.orthodoxEaster(-8),
  region: "Sirinićka Župa",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the big sister", select: '[data-sf-actor="lazarice-sister"]' },
    decor: { name: "the yard", id: "lazarice-set", min: 1 },
  },
  internals: { ART, sprites, sceneOf, sceneAt, planOf, spots, figure, handAt, KINDS, F, HF, NAMES, HEN, BASKET, HOUSE, PANE, SCENES, INDOOR, WIDE, NARROW, JOIN },
});
