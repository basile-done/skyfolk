// pancake-day-gb: Pancake Day (UK, Shrove Tuesday): a father and his two children make pancakes and toss them, women in aprons and headscarves race with frying pans to the church, a bell rings, and a seafront skips over one long rope
//
// One scene a sequence, taken from the part of the day (nothing else is remembered than how many
// sequences of that part have run): small hours `eggs`; dawn `batter`; morning `bell`, then `batter`
// and `rope` in turn; afternoon `race` and `rope` in turn; dusk `toss`; night `toss`, then `last`
// and `toss` in turn. The family, the hours, who wins, the last small pancake and the weather are
// the show's own. No card for a scene: the three runners along the bottom of the screen.
// Nobody has an umbrella: hands hold pans and rope or are needed for jumping.

// ---- art
const PK_PAL = {
  ...PAL,
  D: "#8a5636", E: "#6b3f26", // the family's skin and its shade
  H: "#2a1c14", // dark hair and beard
  m: "#b8655a", // a mouth
  i: "#e8707c", // a tongue
  P: "#f2c66a", Q: "#a8641f", // pancake gold, brown patches
  c: "#f7e8bc", C: "#d9c488", // batter
  A: "#d63a33", B: "#2f66b8", F: "#2f9b76", G: "#8a4fa8", // cloths
  J: "#f0c233", K: "#c23a30", // the children's jumpers
  L: "#3c4258", M: "#7a6048", N: "#565a63", // legs
  R: "#c9a24a", // bronze
  S: "#b9b4aa", T: "#8f8a82", // stone and its shade
  U: "#5c7f86", V: "#86a5a8", // sea
  W: "#d8d3c6", // apron, rope
  X: "#5a3a22", // wood shade
  Y: "#e8c531", // wellingtons, lemon
  Z: "#8a93a3", // rain coat shade, grey edge
  h: "#c9d6e6", // snow edge, breath edge
  j: "#5b7b48", q: "#b9812f", x: "#9aa4ad", z: "#3b4459",
};
const sh = { A: "d", B: "u", F: "j", G: "z", J: "q", K: "d", y: "q", r: "d", u: "z", w: "Z", a: "X", b: "X", e: "j", v: "u", n: "Z", N: "z", L: "z", M: "X", D: "E", s: "l", x: "N" };
const W2 = 36, CX = 18; // a person's grid; its middle

// One person, facing right. o: L legs, T torso, hh head rows, hw head width, w torso width, skin, hair, style
// (short, bald, puffs, scarf), scarf, top, low (legs), shoe, apron, stripe, vest, coat, hood, beard, roll (sleeves up),
// open and suit (a coat worn open; its tails fly in the jump pose), stream (-1 behind, 1 in front: scarf and apron strings in the wind), snow, welly.
// p (the pose): a, b (front and back hand [dx from the middle, rows above the feet]; "hang" by default),
// legs, gaze (-1 back, 0 to us, 1 ahead), eyes ("shut"), mouth ("o", "tongue"), hdx, hdy, lean, pan, hat (a hand
// holds the top of the head), sit.
function person(o, p = {}) {
  const H = 34, g = grid(W2, H), P = (x, y, c) => px(g, x, y, c), F = H - 1; // the floor row
  const sit = p.legs === "sit", toe = p.legs === "toe" ? 2 : 0, L = sit ? Math.max(2, o.L - 3) : o.L;
  const hipY = F - L + 1 - toe - (p.up || 0), topY = hipY - o.T, lean = p.lean || 0;
  const w = o.w, x0 = CX - Math.floor(w / 2), x1 = x0 + w - 1;
  const coat = o.coat, body = coat || o.top, skin = o.skin || "s", dim = sh[skin] || "l";
  // legs
  const low = o.low || "L", shoe = o.shoe || "k";
  const leg = (hx, fx, fy, c) => {
    const n = Math.max(1, fy - hipY);
    for (let y = hipY; y <= fy; y++) {
      const x = Math.round(hx + ((fx - hx) * (y - hipY)) / n), boot = y > fy - (o.welly ? 4 : 1);
      hl(g, x, x + 1, y, boot ? shoe : c);
    }
    P(fx + 2, fy, shoe);
  };
  const fy = F - (p.up || 0) - toe, lx = CX - 3, rx = CX + 1;
  const STEP = {
    stand: [[lx, fy], [rx, fy]], ready: [[lx - 2, fy], [rx + 3, fy]], run0: [[lx - 5, fy - 1], [rx + 4, fy]], run1: [[lx, fy - 3], [rx - 1, fy]],
    run2: [[lx + 3, fy], [rx - 4, fy - 1]], run3: [[lx + 2, fy], [rx - 1, fy - 3]], walk0: [[lx - 2, fy], [rx + 2, fy]], walk1: [[lx + 1, fy], [rx - 1, fy - 1]],
    walk2: [[lx + 3, fy], [rx - 3, fy]], walk3: [[lx + 1, fy - 1], [rx - 1, fy]], toe: [[lx, fy], [rx, fy]], jump: [[lx - 3, fy - 3], [rx + 3, fy - 3]],
    crouch: [[lx - 2, fy], [rx + 2, fy]], step: [[lx - 3, fy], [rx + 4, fy]],
  };
  if (sit) { // thighs forward along the seat, shins down
    hl(g, CX - 2, CX + 6, hipY, low); hl(g, CX - 2, CX + 6, hipY + 1, low);
    for (let y = hipY + 2; y <= F; y++) { hl(g, CX + 5, CX + 6, y, y > F - 1 ? shoe : low); }
    P(CX + 7, F, shoe);
  } else {
    const [a, b] = STEP[p.legs || "stand"];
    leg(rx, b[0], b[1], sh[low] || "z");
    leg(lx, a[0], a[1], low);
    if (toe) for (const x of [lx + 2, rx + 2]) { P(x, F - 1, shoe); P(x + 1, F, shoe); P(x, F, shoe); }
  }
  // torso
  for (let y = topY; y < hipY + (coat ? 3 : 1); y++) {
    const d = lean ? Math.round((lean * (hipY - y)) / o.T) : 0;
    hl(g, x0 + d, x1 + d, Math.min(y, F - 1), body);
    P(x0 + d, Math.min(y, F - 1), sh[body] || "k");
    if (o.stripe && !coat) for (let x = x0 + 2; x < x1; x += 3) P(x + d, y, o.stripe);
  }
  if (o.open && coat) { // an everyday coat worn open: the jumper shows, and the tails fly in a jump
    const mid = (a, b, y, c) => { hl(g, a, b, y, c); };
    if (o.suit) { // white shirt, red tie, pale lapels
      [3, 3, 2, 2, 1].forEach((hf, k) => mid(CX - hf, CX + hf - 1, topY + k, "w"));
      for (let k = 0; k < 6; k++) mid(CX - 1, CX, topY + k, k ? "A" : "d");
      [4, 4, 3, 3, 2, 1].forEach((hf, k) => { P(CX - hf, topY + k, "x"); P(CX + hf - 1, topY + k, "x"); });
      P(CX - 1, topY + 7, "x"); P(CX - 1, topY + 9, "x");
    } else {
      for (let y = topY; y < hipY + 1; y++) { mid(CX - 1, CX, y, o.top); P(CX - 2, y, sh[coat] || "k"); P(CX + 1, y, sh[coat] || "k"); }
      mid(CX - 3, CX + 2, topY, o.top); P(CX - 3, topY + 1, sh[coat] || "k"); P(CX + 2, topY + 1, sh[coat] || "k");
    }
    if (p.legs === "jump") for (let k = 0; k < 4; k++) {
      const y = Math.min(F - 1, hipY - 1 + k), d = k + 1;
      hl(g, x0 - d, x0 - 1, y, coat); hl(g, x1 + 1, x1 + d, y, coat); P(x0 - d, y, sh[coat] || "k"); P(x1 + d, y, sh[coat] || "k");
    }
  }
  if (o.vest && !coat) for (let y = topY; y < hipY; y++) { P(x0 + 1, y, "z"); P(x0 + 2, y, "z"); P(x1 - 1, y, "z"); P(x1 - 2, y, "z"); P(CX, y, "n"); }
  if (o.tie && !coat) { P(CX - 1, topY, "n"); P(CX, topY, "n"); P(CX + 1, topY, "n"); P(CX, topY + 1, "r"); P(CX, topY + 2, "r"); P(CX, topY + 3, "r"); }
  if (o.apron) {
    for (let y = topY + 3; y < Math.min(F - 1, hipY + 4); y++) {
      const d = lean ? Math.round((lean * (hipY - y)) / o.T) : 0, half = y < topY + 5 ? 2 : 3;
      for (let x = CX - half + 1 + d; x <= CX + half + d; x++) P(x, y, o.stripeApron && x % 2 ? o.stripeApron : o.apron);
    }
    P(CX - 1, topY + 1, o.apron); P(CX - 1, topY + 2, o.apron); P(CX + 2, topY + 1, o.apron); P(CX + 2, topY + 2, o.apron);
    hl(g, x0, x1, topY + 6, "Z"); // the apron's strings tied round
  }
  if (o.stream) { // apron strings stream in the wind
    const from = o.stream < 0 ? x0 - 1 : x1 + 1, s = o.stream;
    for (let i = 0; i < 6; i++) { P(from + s * i, topY + 6 + (i % 3 === 1 ? 1 : 0), o.apron || body); P(from + s * i, topY + 9 + (i % 3 === 2 ? 1 : 0), i < 4 ? o.apron || body : "."); }
  }
  if (o.stream && o.coat) for (let y = hipY - 3; y <= hipY + 2; y++) hl(g, o.stream < 0 ? x0 - 3 - (y - hipY > 0 ? 1 : 0) : x1 + 1, o.stream < 0 ? x0 - 1 : x1 + 3 + (y - hipY > 0 ? 1 : 0), y, body);
  if (o.welly) for (let y = fy - 3; y <= fy; y++) { if (!p.legs || p.legs === "stand") { hl(g, lx, lx + 1, y, shoe); hl(g, rx, rx + 1, y, shoe); } }
  // head
  const hw = o.hw, hh = o.hh, g1 = p.gaze == null ? 1 : p.gaze;
  const hx = CX - Math.floor(hw / 2) + (p.hdx || 0) + lean, hy = topY - hh + (p.hdy || 0), hr = hx + hw - 1;
  for (let y = hy + 1; y < hy + hh; y++) hl(g, hx + (y === hy + hh - 1 ? 1 : 0), hr - (y === hy + hh - 1 ? 1 : 0), y, skin);
  hl(g, hx + 1, hr - 1, hy, skin);
  const ey = hy + Math.floor(hh / 2), e1 = hx + 1 + Math.max(0, g1 + 1), e2 = e1 + 3;
  if (p.eyes === "shut") { hl(g, e1, e1 + 1, ey, dim === "l" ? "a" : "H"); hl(g, e2, e2 + 1, ey, dim === "l" ? "a" : "H"); }
  else { P(e1, ey, "k"); P(e2, ey, "k"); if (skin === "D") { P(e1, ey - 1, "E"); P(e2, ey - 1, "E"); } }
  const my = hy + hh - 2, mx = e1 + 1, lip = skin === "D" ? "m" : "d";
  if (p.mouth === "o") { P(mx, my, "k"); P(mx + 1, my, "k"); P(mx, my + 1, lip); }
  else if (p.mouth === "tongue") { P(mx, my, lip); P(mx + 1, my, "i"); P(mx + 2, my, "i"); P(mx + 2, my + 1, "i"); }
  else hl(g, mx, mx + 1, my, lip);
  const hair = o.hair || "a";
  if (o.beard) {
    for (let y = ey + 1; y < hy + hh + 1; y++) { P(hx, y, "H"); P(hx + 1, y, "H"); P(hr, y, "H"); P(hr - 1, y, y > ey + 1 ? "H" : skin); }
    hl(g, hx + 1, hr - 1, hy + hh - 1, "H"); hl(g, hx + 2, hr - 2, hy + hh, "H");
    hl(g, mx, mx + 1, my, "m");
  }
  if (o.style === "short") { hl(g, hx + 1, hr - 1, hy - 1, hair); hl(g, hx, hr, hy, hair); hl(g, hx, hr, hy + 1, hair); P(hx, hy + 2, hair); P(hx, hy + 3, hair); }
  if (o.bowler) { hl(g, hx + 1, hr - 1, hy - 3, "k"); hl(g, hx + 1, hr - 1, hy - 2, "k"); hl(g, hx + 1, hr - 1, hy - 1, "a"); hl(g, hx - 1, hr + 1, hy, "k"); }
  if (o.style === "bald") { P(hx, ey - 1, "x"); P(hx, ey, "x"); P(hx + 1, ey, "x"); P(hr, ey - 1, "x"); P(hx + 2, hy + 1, "w"); P(hx + 3, hy + 1, "w"); }
  if (o.style === "puffs") {
    hl(g, hx, hr, hy, hair); hl(g, hx, hr, hy + 1, hair); P(hx, hy + 2, hair); P(hr, hy + 2, hair);
    for (const cx of [hx, hr - 1]) { hl(g, cx - 1, cx + 2, hy - 4, hair); hl(g, cx - 2, cx + 3, hy - 3, hair); hl(g, cx - 2, cx + 3, hy - 2, hair); hl(g, cx - 1, cx + 2, hy - 1, hair); }
  }
  if (o.style === "scarf" && !o.hood) { // tied over the hair, a knot and a tail behind, a fringe at the brow
    const s = o.scarf;
    hl(g, hx + 1, hr - 1, hy - 1, s); hl(g, hx, hr, hy, s); hl(g, hx - 1, hr, hy + 1, s); hl(g, hx - 1, hx + 1, hy + 2, s); hl(g, hx + 2, hr, hy + 2, hair);
    P(hx - 1, hy + 3, s); P(hx - 2, hy + 3, s); P(hx - 2, hy + 4, s); P(hx - 1, hy + hh - 1, s); P(hx, hy + hh, s);
    for (let x = hx + 1; x < hr; x += 3) P(x, hy, "n");
    if (o.stream) { const f = o.stream < 0 ? hx - 2 : hr + 1, d = o.stream; for (let i = 0; i < 7; i++) { P(f + d * i, hy + 2 + (i > 3 ? 1 : 0), s); if (i < 5) P(f + d * i, hy + 3 + (i > 2 ? 1 : 0), s); } }
  }
  if (o.hood) {
    const c = coat || "Y";
    hl(g, hx, hr, hy - 2, c); hl(g, hx - 1, hr + 1, hy - 1, c);
    for (let y = hy; y <= hy + hh; y++) { P(hx - 1, y, c); P(hx - 2, y, sh[c] || "Z"); P(hr + 1, y, c); }
    hl(g, hx, hr, hy, o.scarf || c); // the headscarf under the hood
    if (o.scarf) hl(g, hx, hr, hy + 1, o.scarf);
  }
  if (o.snow) {
    const t = o.hood ? hy - 3 : hy - (o.style === "puffs" ? 5 : 2);
    hl(g, hx + 1, hr - 1, t, "h"); hl(g, hx + 1, hr - 1, t + 1, "n"); P(hx, t + 1, "h"); P(hr, t + 1, "h");
    P(x0, topY, "n"); P(x0 + 1, topY, "n"); P(x1, topY, "n"); P(x1 - 1, topY, "n"); P(x0, topY - 1, "h"); P(x1, topY - 1, "h");
  }
  // arms: two px thick from the shoulder to a two-by-two hand; rolled sleeves bare the forearm
  const sleeve = body, arm = (sx, to, c, front) => {
    const sy = topY + 1, tx = CX + to[0], ty = F - to[1];
    const n = Math.max(Math.abs(tx - sx), Math.abs(ty - sy), 1);
    for (let i = 0; i <= n; i++) {
      const x = Math.round(sx + ((tx - sx) * i) / n), y = Math.round(sy + ((ty - sy) * i) / n), bare = o.roll && !coat && i > n / 3;
      const col = bare ? skin : c;
      P(x, y, col); P(x + 1, y, bare ? dim : sh[c] || "k"); P(x, y + 1, col);
    }
    P(tx, ty, skin); P(tx + 1, ty, skin); P(tx, ty + 1, skin); P(tx + 1, ty + 1, front ? dim : skin);
    if (o.egg && front) { const mx2 = Math.round((sx + tx) / 2), my2 = Math.round((sy + ty) / 2); for (let i = -1; i < 3; i++) for (let j = 0; j < 3; j++) P(mx2 + i, my2 + j, (i + j) % 2 ? "y" : "c"); P(mx2, my2 + 3, "y"); P(mx2, my2 + 4, "y"); }
  };
  const hang = (side) => [side * (Math.floor(w / 2) + 1) - (side > 0 ? 1 : 0), o.L + 2 + (p.up || 0)];
  arm(x0 - 1 + lean, p.b || hang(-1), p.two ? sh[sleeve] || sleeve : sleeve, false); // two hands on the pan: the far arm darker across the body
  arm(x1 + lean, p.a || hang(1), sleeve, true);
  if (p.pan) { // the pan: handle in the front hand, the round bowl beyond it
    const [dx, up] = p.a, x = CX + dx + 2, y = F - up;
    hl(g, x, x + 1, y, "k");
    hl(g, x + 2, x + 10, y - 1, "Z"); hl(g, x + 2, x + 10, y, "k"); hl(g, x + 3, x + 9, y + 1, "k");
  }
  return out(g);
}

// ---- the cast
const ADULT = { L: 8, T: 9, hh: 9, hw: 9, w: 10 };
const FATHER = { ...ADULT, L: 9, skin: "D", hair: "H", style: "short", beard: true, top: "B", apron: "w", stripeApron: "A", low: "N" };
const DAUGHTER = { L: 6, T: 6, hh: 8, hw: 8, w: 8, skin: "D", hair: "H", style: "puffs", top: "J", low: "B" };
const SON = { L: 4, T: 5, hh: 8, hw: 8, w: 8, skin: "D", hair: "H", style: "short", top: "K", low: "N" };
const RUNNERS = [
  { L: 11, T: 10, hh: 9, hw: 9, w: 9, style: "scarf", scarf: "A", top: "F", apron: "w", low: "N", hair: "b" }, // tall and young
  { L: 7, T: 10, hh: 9, hw: 9, w: 13, style: "scarf", scarf: "B", top: "G", apron: "v", low: "M", hair: "a" }, // stout, fifty
  { L: 6, T: 7, hh: 9, hw: 9, w: 9, style: "scarf", scarf: "F", top: "A", apron: "w", low: "N", hair: "x" }, // small and old
];
const RINGER = { ...ADULT, style: "bald", top: "w", vest: true, low: "N" };
const TURNERS = [{ ...ADULT, w: 12, style: "short", hair: "b", top: "F", low: "L" }, { ...ADULT, w: 12, style: "short", hair: "H", skin: "D", top: "A", low: "N" }];
const SKIPPERS = [
  { ...ADULT, style: "short", hair: "a", top: "N", low: "z", bowler: true, tie: true, wrap: "z", suit: true }, // the man in a suit
  { L: 7, T: 8, hh: 8, hw: 8, w: 9, style: "scarf", scarf: "B", top: "c", low: "N", wrap: "A" },
  { L: 5, T: 6, hh: 8, hw: 8, w: 8, style: "short", hair: "Y", top: "y", low: "L", wrap: "F" },
  { ...ADULT, L: 9, style: "short", hair: "x", top: "B", low: "L", wrap: "M" },
  { L: 6, T: 7, hh: 8, hw: 8, w: 8, style: "puffs", hair: "b", top: "w", low: "N", wrap: "G" },
  { ...ADULT, style: "scarf", scarf: "y", top: "c", low: "z", wrap: "B" },
  { L: 5, T: 6, hh: 8, hw: 8, w: 8, style: "short", hair: "H", skin: "D", top: "J", low: "N", wrap: "K" },
  { ...ADULT, L: 9, style: "short", hair: "k", top: "A", low: "M", wrap: "N" },
  { L: 7, T: 8, hh: 8, hw: 8, w: 10, style: "short", hair: "l", top: "w", low: "L", wrap: "e" },
];
const GIRL = { L: 7, T: 6, hh: 8, hw: 8, w: 8, style: "puffs", hair: "b", top: "w", low: "M", welly: true, shoe: "Y", wrap: "B" };

// Poses by name. A hand is [dx, rows above the feet].
const PAN = [5, 12];
const runner = (ru) => {
  const up = ru.L + 4, hand = [Math.floor(ru.w / 2), up], back = (dx, u) => [-Math.floor(ru.w / 2) - dx, u];
  const base = { a: hand, pan: true };
  return {
    ready: { ...base, legs: "ready" }, glance: { ...base, legs: "ready", gaze: -1, hdx: -1 },
    run0: { ...base, legs: "run0", b: back(4, up - 1), lean: 2 }, run1: { ...base, legs: "run1", b: back(1, up - 3), lean: 2 },
    run2: { ...base, legs: "run2", b: back(-1, up - 4), lean: 2 }, run3: { ...base, legs: "run3", b: back(2, up - 2), lean: 2 },
    stand: { ...base }, feel: { ...base, b: [-3, ru.L + ru.T + ru.hh - 1], gaze: 0, mouth: "o" },
    serve: { ...base, a: [hand[0] + 3, up], legs: "step" }, reach: { ...base, a: [hand[0] + 4, up - 3], lean: 3, legs: "step" },
    cheer: { ...base, b: [-9, ru.L + ru.T + 6], gaze: 0 },
  };
};
const ringerPoses = {
  stand: {}, low: { a: [8, 14], b: [7, 11], gaze: 1 }, high: { a: [8, 25], b: [8, 20], legs: "toe", gaze: 1 },
  mid: { a: [8, 19], b: [8, 15], gaze: 1 }, take: { a: [9, 12] }, hold: { a: [9, 14], gaze: 1 }, bow: { a: [9, 11], b: [-9, 10], lean: 5, hdy: 4, eyes: "shut" },
};
const fatherPoses = {
  stand: { gaze: 0 }, jug: { a: [6, 13], b: [-7, 13], gaze: 0 }, down: { a: [6, 10], b: [-7, 10], gaze: 0 },
  spoon: { a: [3, 16], b: [-7, 13], gaze: 0, hdy: 1 }, whiskUp: { a: [9, 23], b: [-7, 12], gaze: 0 }, whisk: { a: [8, 17], b: [-7, 12], gaze: 0 },
  cook: { a: [6, 13], gaze: 1 }, cookUp: { a: [7, 18], gaze: 1, mouth: "o" }, serious: { a: [6, 13], gaze: 1, eyes: "open" },
  clap0: { a: [2, 14], b: [-4, 14], gaze: 0, mouth: "o" }, clap1: { a: [6, 16], b: [-8, 16], gaze: 0, mouth: "o" },
  wipe: { a: [2, 24], gaze: 0, eyes: "shut" }, reach: { a: [9, 13], gaze: 1 }, give: { a: [8, 14], gaze: 1 },
  rim: { a: [3, 17], b: [-7, 13], gaze: 1 }, rimUp: { a: [3, 19], b: [-7, 13], gaze: 1 }, set: { a: [6, 12], gaze: 1 },
  pickNear: { a: [2, 11], gaze: 1, hdy: 1 }, pickFar: { a: [3, 11], gaze: 1, hdy: 1 }, squeeze: { a: [12, 17], gaze: 1 }, pour: { a: [11, 19], gaze: 1 },
  carry0: { a: [6, 13], legs: "walk0" }, carry1: { a: [6, 13], legs: "walk1" }, carry2: { a: [6, 13], legs: "walk2" }, carry3: { a: [6, 13], legs: "walk3" },
  walk0: { legs: "walk0" }, walk1: { legs: "walk1" }, walk2: { legs: "walk2" }, walk3: { legs: "walk3" },
};
const childPoses = (c) => {
  const s = c.L + c.T, W = Math.floor(c.w / 2);
  return {
    stand: { gaze: 0 }, side: { gaze: 1 }, egg: { a: [W + 3, s - 1] }, tap: { a: [W + 5, s + 1] }, empty: { a: [W + 4, s - 1] },
    shells: { a: [W + 4, s], b: [-W - 5, s], gaze: 0, mouth: "o" }, both: { a: [W + 3, s - 2], b: [W + 3, s - 4], two: true, mouth: "tongue" },
    bothHigh: { a: [W + 4, s + 1], b: [W + 4, s - 1], two: true, mouth: "tongue" }, step: { a: [W + 3, s - 2], b: [W + 3, s - 4], two: true, mouth: "tongue", legs: "step" },
    catch: { a: [W + 3, s - 1], b: [W + 3, s - 3], two: true, gaze: 1 }, look: { a: [W + 2, s - 1], b: [W - 1, s - 1], hdy: 2, gaze: 1 },
    brk: { a: [W + 5, s], b: [-1, s - 1] }, hold: { a: [W + 4, s - 1] }, bite: { gaze: 1, hdx: 3, hdy: 1, mouth: "o", lean: 1 },
    chin: { a: [W + 7, s - 4], b: [W + 3, s - 4], lean: 5, hdy: 4, gaze: 1 }, sit: { legs: "sit", lean: -2, eyes: "shut", a: [2, c.L + 1], b: [-6, c.L - 1], gaze: 0 },
    sitUp: { legs: "sit", gaze: 1 },
    rim: { a: [W + 4, 17], gaze: 1 }, rimUp: { a: [W + 4, 19], gaze: 1 }, set: { a: [W + 5, 12], b: [W + 3, 10], two: true, gaze: 1 },
    ...Object.fromEntries([0, 1, 2, 3].map((i) => [`carry${i}`, { a: [W + 3, s - 2], b: [W + 3, s - 4], two: true, mouth: "tongue", legs: `walk${i}` }])),
    walk0: { legs: "walk0" }, walk1: { legs: "walk1" }, walk2: { legs: "walk2" }, walk3: { legs: "walk3" },
  };
};
const skipPoses = (c) => {
  const s = c.L + c.T, W = Math.floor(c.w / 2), head = s + c.hh - 1;
  return {
    stand: { gaze: 0 }, crouch: { legs: "crouch", up: 0, a: [W + 4, c.L + 4], b: [-W - 5, c.L + 4], gaze: 0 },
    jump: { legs: "jump", a: [W + 5, s + 3], b: [-W - 6, s + 3], gaze: 0, mouth: "o" },
    hat: { legs: "jump", a: [3, head], b: [-W - 6, s + 1], gaze: 0, mouth: "o" },
    open: { a: [W + 5, c.L + 5], b: [-W - 6, c.L + 5], gaze: 1 }, nod: { a: [W + 5, c.L + 5], b: [-W - 6, c.L + 5], gaze: 1, hdy: 3, hdx: 2 },
    walk0: { legs: "run0" }, walk1: { legs: "run1" }, walk2: { legs: "run2" }, walk3: { legs: "run3" },
  };
};
const turnPoses = { // a small circle of the wrist: the hand stays on the rope's end
  t0: { a: [7, 16], gaze: 1, legs: "step" }, t1: { a: [8, 15], gaze: 1, legs: "step" }, t2: { a: [7, 14], gaze: 1, legs: "step" }, t3: { a: [6, 15], gaze: 1, legs: "step" },
  stand: {},
};
const NAMES = (poses) => Object.keys(poses);
const sheet = (cast, poses) => Object.values(poses).map((p) => person(cast, p));
// The weather's clothes. kind: dry, rain (hooded coat), snow (coat and snow), hot (sleeves up, no coat); wind: -1, 1 or 0.
const dress = (cast, role, kind, wind) => {
  const o = { ...cast, stream: wind };
  // in the rain each runner's coat is her scarf's colour, darker, so that the three stay apart
  if (kind === "rain") { o.hood = true; o.coat = role === "runner" ? sh[cast.scarf] : role === "turner" ? "y" : "u"; }
  if (kind === "snow") { o.coat = role === "runner" ? "M" : role === "turner" ? "N" : "u"; o.snow = true; }
  if (kind === "hot") o.roll = true;
  if (role === "skipper" && kind === "dry") { o.coat = cast.wrap; o.open = true; } // everyday coats, each in its own colour
  return o;
};
const KINDS = ["dry", "rain", "snow", "hot"];
const PEOPLE = {
  runner0: [RUNNERS[0], "runner"], runner1: [RUNNERS[1], "runner"], runner2: [RUNNERS[2], "runner"], ringer: [RINGER, "ringer"],
  turner0: [TURNERS[0], "turner"], turner1: [TURNERS[1], "turner"], girl: [GIRL, "skipper"],
  ...Object.fromEntries(SKIPPERS.map((c, i) => [`skip${i}`, [c, "skipper"]])),
};
const posesOf = (name) => {
  const [c, role] = PEOPLE[name];
  return role === "runner" ? runner(c) : role === "ringer" ? ringerPoses : role === "turner" ? turnPoses : skipPoses(c);
};
const FAMILY = {
  father: [FATHER, fatherPoses], daughter: [DAUGHTER, childPoses(DAUGHTER)], son: [SON, childPoses(SON)], sonEgg: [{ ...SON, egg: true }, childPoses(SON)],
  fatherHot: [{ ...FATHER, roll: true }, fatherPoses], daughterHot: [{ ...DAUGHTER, roll: true }, childPoses(DAUGHTER)],
  sonHot: [{ ...SON, roll: true }, childPoses(SON)], sonEggHot: [{ ...SON, egg: true, roll: true }, childPoses(SON)],
};

// ---- things
// The pancake, 11 × 8, its foot on the bottom row: 0 flat, 1 cupped, 2 tilted, 3 edge on, 4 arched, 5 turned over,
// 6 batter poured, 7 batter spread, 8 draped on a head, 9 rolled, 10 bitten, 11 the biscuit-sized one, 12 a half of it.
const cake = (rows) => [...Array.from({ length: 8 - rows.length }, () => "..........."), ...rows];
const CAKE = [
  ["..PPPPPPP..", "PPPQPPPQPPP", ".qqqqqqqqq."],
  ["PP.......PP", ".PPQ...QPP.", "..PPPPPPP..", "....qqq...."],
  ["........PPP", "......QPPq.", "...PPPPq...", ".PPQPq.....", "PPPq......."],
  [".....P.....", "....PP.....", "....PQ.....", "....PP.....", "....QP.....", "....PP.....", "....P......"],
  ["....PPP....", "..PPQPQPP..", ".PPq...qPP.", "PPq.....qPP"],
  ["..QPPQPPQ..", "QPPQQPPQQPP", ".qqqqqqqqq."],
  ["....ccc....", "..ccccccc.."],
  ["..ccccccc..", "ccccCccCccc"],
  ["..PPPPPPP..", ".PPQPPPQPP.", "PPq.....qPP", "Pq.......qP"],
  [".qPPPPPPq..", "qPQPPQPPPq.", ".qqqqqqqq.."],
  [".qPPPPP....", "qPQPPQP....", ".qqqqqq...."],
  ["....PPP....", "...PPQPP...", "....qqq...."],
  [".....PP....", "....PQq....", ".....q....."],
].map(cake);
const art9 = (rows) => rows;
// Small things in hands and on the table.
const EGG = art9([".w.", "wwn", "www", ".w."]);
const HALVES = ["l...l", "ll.ll"];
const HALF = ["w.w.w", "lwwwl", "lwywl", ".lll."];
const SPOON = [".....x", "....x.", "...x..", "..x...", "xx....", "xx...."];
const SHELLBIT = [".....x", "....x.", "...x..", "..x...", "ww....", "xx...."];
const WHISK = ["...k...", "...k...", "...x...", "..xxx..", ".x.x.x.", ".x.x.x.", ".x.x.x.", "..xxx.."];
const POUR = ["cc", "cc", "cc", "cc", "cc", "cc", "cc", "cc"];
const LEMON = ["..YYY..", ".YcYcY.", "YccYccY", "YYYYYYY", "YccYccY", ".YcYcY.", "..YYY.."];
const SUGARFALL = ["n..n.", "..n..", ".n..n", "n..n.", "..n.."];
const BOWL = ["..ww.ll..", ".wwwwllw.", "vvvvvvvvv", ".vvvvvvv.", "..vvvvv.."];
const FLOUR = [".lll.", "lllll", "llnll", "lnnnl", "llnll", "lllll", "lllll"];
const SUGARBOWL = ["..nnn..", "vvvvvvv", "vvvvvvv", ".vvvvv."];
const PLATE = ["wwwwwwwwwww", ".ZZZZZZZZZ."];
const SHELLS = [".l..ll.", "lllllll"];
// The jug, 10 × 11: empty, half, full. Glass, so the batter's level shows.
const jug = (level) => {
  const g = grid(11, 8);
  for (let y = 1; y <= 7; y++) hl(g, 1, 8, y, y > 7 - level ? "c" : "g");
  for (let y = 1; y <= 7; y++) { px(g, 1, y, "Z"); px(g, 8, y, "Z"); }
  hl(g, 0, 8, 0, "Z"); hl(g, 1, 8, 7, "Z");
  for (let y = 2; y <= 5; y++) px(g, 10, y, "Z");
  px(g, 9, 2, "Z"); px(g, 9, 5, "Z"); px(g, 3, 2, "n"); px(g, 3, 3, "n");
  return out(g);
};
const JUG = [0, 3, 5].map(jug);
// The pan as a thing of its own, a round black bowl with a pale rim, the handle to the right (mirrored for the other
// way); the bowl sits in the middle of the sprite, so what lies in it is placed at the actor.
const PANSP = [[".......xxxxxxxxxx......", ".......xkkkkkkkkxkkkkkk", "........kkkkkkkk.......", ".........kkkkkk........"]];
// The stove, 16 × 26: 0 one ring glowing, 1 the clean pan hanging on its hook above.
const stove = (hook) => {
  const g = grid(16, 26), top = 15;
  hl(g, 1, 14, top, "k"); hl(g, 5, 10, top, "r"); hl(g, 6, 9, top - 1, "r");
  for (let y = top + 1; y < 26; y++) { hl(g, 1, 14, y, "w"); px(g, 1, y, "Z"); px(g, 14, y, "Z"); }
  for (let x = 3; x <= 11; x += 4) px(g, x, top + 2, "k");
  hl(g, 3, 12, top + 4, "Z"); for (let y = top + 5; y <= top + 8; y++) hl(g, 4, 11, y, "z"); hl(g, 1, 14, 25, "Z");
  if (hook) { // the pan hung on the rail by its long thin handle, its round inside to the room
    hl(g, 1, 14, 0, "X"); px(g, 7, 1, "x"); for (let y = 2; y <= 5; y++) px(g, 7, y, "k");
    [[5, 10], [4, 11], [3, 12], [3, 12], [3, 12], [4, 11], [5, 10]].forEach(([a, b], i) => { hl(g, a, b, 6 + i, "k"); if (i > 0 && i < 6) hl(g, i > 1 && i < 5 ? 5 : 6, i > 1 && i < 5 ? 10 : 9, 6 + i, "N"); });
    px(g, 5, 9, "x"); px(g, 6, 8, "x");
  }
  return out(g);
};
const STOVE = [stove(false), stove(true)];
// The table, 44 × 9 (small: 40 × 9).
const table = (w) => {
  const g = grid(w, 9);
  hl(g, 0, w - 1, 0, "l"); hl(g, 0, w - 1, 1, "b");
  for (let y = 2; y < 9; y++) { px(g, 2, y, "X"); px(g, 3, y, "b"); px(g, w - 4, y, "b"); px(g, w - 3, y, "X"); }
  return out(g);
};
// The daughter's chair, 9 × 16, its back on the left.
const chair = () => {
  const g = grid(10, 15);
  for (let y = 0; y < 15; y++) { px(g, 0, y, "X"); px(g, 1, y, "b"); }
  hl(g, 1, 9, 9, "l"); hl(g, 1, 9, 10, "b");
  for (let y = 11; y < 15; y++) px(g, 8, y, "X");
  return out(g);
};
// The kitchen window, 22 × 20: 0 clear, 1 cloudy, 2 rain, 3 storm, 4 snow, 5 fog, 6 night, 7 night rain; + 8 open (hot).
const winFrame = (k, open) => {
  const g = grid(30, 20), sky = ["g", "h", "x", "z", "h", "h", "z", "z"][k];
  for (let y = 1; y < 19; y++) hl(g, 5, 24, y, sky);
  if (k === 0) for (const [x, y] of [[19, 3], [20, 3], [18, 4], [19, 4], [20, 4], [21, 4], [19, 5], [20, 5]]) px(g, x, y, "y");
  if (k === 1) for (const y of [4, 5, 6]) hl(g, 8 + (6 - y), 20 - (6 - y), y, "n");
  if (k === 2 || k === 3 || k === 7) for (let x = 6; x < 24; x += 3) for (let y = 2 + (x % 4); y < 17; y += 6) { px(g, x, y, "n"); px(g, x - 1, y + 1, "g"); }
  if (k === 4) for (let x = 6; x < 24; x += 3) for (let y = 2 + (x % 5); y < 18; y += 5) px(g, x, y, "n");
  if (k === 4) hl(g, 5, 24, 18, "n");
  if (k === 5) for (const y of [5, 9, 13]) hl(g, 6, 23, y, "w");
  if (k === 6) for (const [x, y] of [[18, 3], [19, 3], [17, 4], [17, 5], [18, 6], [19, 6], [9, 5], [13, 11]]) px(g, x, y, "y");
  hl(g, 4, 25, 0, "X"); hl(g, 4, 25, 19, "l");
  for (let y = 0; y < 20; y++) { px(g, 4, y, "X"); px(g, 25, y, "X"); }
  if (!open) { for (let y = 1; y < 19; y++) px(g, 14, y, "X"); hl(g, 5, 24, 9, "X"); }
  else for (let y = 0; y < 20; y++) { hl(g, 0, 2, y, y === 0 || y === 19 || y === 9 ? "X" : "v"); hl(g, 27, 29, y, y === 0 || y === 19 || y === 9 ? "X" : "v"); px(g, 3, y, "X"); px(g, 26, y, "X"); }
  return out(g);
};
const WINDOW = [false, true].flatMap((open) => [0, 1, 2, 3, 4, 5, 6, 7].map((k) => winFrame(k, open)));
// The cat on the table, 12 × 13, facing right: 0 a paw lifted to the eggs, 1 looking round at us, 2 paw down, 3 looking away.
const cat = (f) => {
  const g = grid(13, 13), C = "N", [P, H] = pen(g);
  for (let y = 6; y <= 11; y++) H(2, 7 + (y > 8 ? 1 : 0), y, C);
  H(2, 8, 12, C); H(0, 1, 11, C); P(0, 10, C); P(0, 9, C); P(0, 8, C);
  const hx = f === 3 ? 0 : 3;
  for (let y = 2; y <= 6; y++) H(hx + 1, hx + 6, y, C);
  P(hx + 1, 0, C); P(hx + 1, 1, C); P(hx + 2, 1, C); P(hx + 6, 0, C); P(hx + 6, 1, C); P(hx + 5, 1, C);
  if (f === 1) { P(hx + 2, 3, "y"); P(hx + 5, 3, "y"); P(hx + 3, 4, "i"); P(hx + 4, 4, "i"); H(hx + 3, hx + 4, 5, "w"); }
  else if (f === 3) { P(hx + 2, 3, "y"); P(hx + 1, 4, "i"); }
  else { P(hx + 4, 3, "y"); P(hx + 6, 4, "i"); }
  H(7, 8, 12, "w");
  if (f === 0) { H(8, 9, 8, C); H(9, 11, 7, C); H(10, 12, 6, "w"); H(10, 12, 7, "w"); }
  else for (let y = 8; y <= 12; y++) H(7, 8, y, y > 11 ? "w" : C);
  return out(g);
};
const CAT = [0, 1, 2, 3].map(cat);
// The bell in the belfry, 16 × 13: swung -2 … 2 (frames 0…4), marks of the sound on the side it swings to.
const bellFrame = (s) => {
  const g = grid(18, 13), [P, H] = pen(g), x = 9;
  [[1, 0, 0], [0, 2, 0], [1, 3, 0], [3, 3, 1], [4, 3, 1], [5, 3, 1], [6, 4, 1], [7, 4, 2], [8, 5, 2], [9, 6, 2]].forEach(([y, hw, k]) => { const d = s * k >> 1; H(x - hw + d, x + hw + d, y, "R"); P(x - hw + d, y, "q"); });
  P(x + s * 2, 10, "k"); P(x + s * 2, 11, "k");
  if (s) { const side = s > 0 ? 1 : -1, at = x + side * 7; for (const [dx, dy] of [[0, 3], [1, 4], [1, 5], [1, 6], [0, 7]]) P(at + side * dx, dy, "y"); if (Math.abs(s) > 1) for (const [dx, dy] of [[0, 2], [1, 3], [1, 7], [0, 8]]) P(at + side * (dx + 1), dy, "y"); }
  return out(g);
};
const BELL = [-2, -1, 0, 1, 2].map(bellFrame);
// The church tower, 24 × H: a plain cross, a low roof, the open belfry (for the bell), a rope down to the door.
const tower = (H, snow) => {
  const g = grid(24, H), [P, Hl, V] = pen(g);
  plainCross(g, 12, 0, "k");
  for (let i = 0; i < 4; i++) Hl(11 - i * 3, 13 + i * 3, 3 + i, snow ? "n" : "N");
  Hl(1, 22, 7, snow ? "h" : "N");
  for (let y = 8; y < H; y++) { Hl(2, 21, y, "S"); P(2, y, "T"); P(21, y, "T"); }
  for (let y = 11; y < H - 16; y += 5) for (let x = 4 + (y % 2) * 3; x < 20; x += 7) Hl(x, x + 2, y, "T");
  for (let y = 9; y <= 21; y++) Hl(y === 9 ? 6 : 4, y === 9 ? 17 : 19, y, "z");
  Hl(2, 21, 22, "T"); if (snow) Hl(2, 21, 23, "n");
  for (let y = H - 14; y < H; y++) Hl(y === H - 14 ? 10 : 9, y === H - 14 ? 17 : 18, y, "X");
  V(14, H - 12, H - 1, "a"); P(16, H - 6, "y");
  V(5, 21, H - 9, "W"); P(5, H - 8, "y"); P(5, H - 7, "y");
  return out(g);
};
const TOWER_H = [48, 62, 80]; // drawn at double size: the tallest is 160 px
const TOWERS = TOWER_H.flatMap((h) => [false, true].map((snow) => [`tower${h}${snow ? "s" : ""}`, [tower(h, snow)]]));
// The lamp over the church door: 0 dark, 1 lit.
const LAMP = [["..k..", ".kkk.", ".zzz.", ".kkk."], ["..k..", ".kkk.", ".yyy.", ".kkk."]];
// The window across the way, 22 × 30 (a narrow house front): 0 shut, 1 open with the woman and her pan.
const house = (open) => {
  const g = grid(24, 34), [P, H, V] = pen(g);
  for (let y = 0; y < 5; y++) H(5 - y, 18 + y, y, "d");
  for (let y = 5; y < 34; y++) H(2, 21, y, "l");
  for (let y = 8; y <= 21; y++) H(5, 18, y, open ? "y" : "F");
  H(4, 19, 7, "X"); H(4, 19, 22, "w"); V(4, 7, 22, "X"); V(19, 7, 22, "X");
  if (!open) { V(11, 8, 21, "X"); V(12, 8, 21, "X"); }
  else {
    for (let y = 8; y <= 21; y++) { H(1, 3, y, "F"); H(20, 22, y, "F"); }
    // the woman: a headscarf, a face, the pan held up beside her
    H(8, 12, 9, "A"); H(7, 13, 10, "A"); H(7, 13, 11, "A");
    for (let y = 12; y <= 16; y++) { H(8, 12, y, "s"); P(7, y, "A"); }
    P(9, 13, "k"); P(11, 13, "k"); P(10, 15, "d"); P(11, 15, "d");
    for (let y = 17; y <= 21; y++) H(7, 13, y, "B");
    // her pan, level in her hand, a pancake lying in it
    H(15, 19, 15, "P"); H(14, 20, 16, "P"); P(16, 16, "Q"); P(18, 15, "Q");
    H(13, 21, 17, "k"); H(14, 20, 18, "k"); H(10, 13, 17, "k"); H(10, 11, 18, "s"); H(10, 11, 19, "s");
  }
  return out(g);
};
const HOUSE = [house(false), house(true)];
// The sea behind a railing, tiles of 32. Calm: a level horizon, a pale line of foam of its own and a few low waves
// (0; 1 with snow on the rail). High (frames 0…3, the waves running left): long rounded waves leaning the way the wind
// blows, white tops curling over, above the same level water; never a pointed top.
const WAVE = [10, 10, 10, 9, 7, 5, 3, 2, 2, 2, 2, 2, 3, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 10, 10, 10];
const seaTile = (high, f, snow) => {
  const h = high ? 28 : 18, top = high ? 10 : 0, g = grid(32, h), [P, H] = pen(g);
  H(0, 31, top, "z"); // the horizon, level
  for (let y = top + 1; y < h - 3; y++) H(0, 31, y, "U");
  H(0, 31, top + 4, "w"); H(0, 31, top + 5, "V"); for (const x of [6, 7, 22]) P(x, top + 4, "V"); // the pale line of foam
  if (high) {
    for (let x = 0; x < 32; x++) {
      const i = (x + f * 8) % 32, crest = WAVE[i];
      if (crest >= top) continue;
      for (let y = crest; y <= top; y++) P(x, y, "U");
      P(x, crest, "z"); // a dark edge, so that the white top shows on a white card too
      for (let y = crest + 1; y < Math.min(top, crest + (i < 17 ? 3 : 2)); y++) P(x, y, "h"); // the white top, a little blue
    }
    for (let x = 0; x < 32; x++) { const i = (x + f * 8) % 32; if (i >= 2 && i <= 6) { P(x, 2, "z"); P(x, 3, "h"); if (i < 5) { P(x, 4, "h"); P(x, 5, "z"); } } } // the lip curling over
  } else for (const x of [3, 19]) { H(x + 2, x + 5, 8, "V"); H(x, x + 1, 9, "V"); H(x + 6, x + 8, 9, "V"); }
  H(0, 31, h - 7, snow ? "n" : "N"); // the rail
  for (let y = h - 6; y < h; y++) { P(3, y, "N"); P(19, y, "N"); }
  H(0, 31, h - 3, "S"); H(0, 31, h - 2, "S"); H(0, 31, h - 1, "T");
  if (snow) H(0, 31, h - 8, "h");
  return g.map((r) => r.join(""));
};
const SEA = [seaTile(false, 0, false), seaTile(false, 0, true)];
const SEAHIGH = [0, 1, 2, 3].map((f) => seaTile(true, f, false));
const BREATH = [["..hhh..", ".hnnnh.", "hnnnnnh", ".hhhhh."]];
const STEAM = [["..xx...xx.", ".xx...xx..", ".xx...xx..", "..xx...xx.", "..xx...xx.", ".xx...xx.."]];
const DROP = [["..B..", "..B..", ".BvB.", "BvhvB", "BvvvB", ".BBB."]];
const HOOK = [["..", ".."]];

const things = {
  cake: CAKE, egg: [EGG], halves: [HALVES], half: [HALF], spoon: [SPOON, SHELLBIT], whisk: [WHISK], pour: [POUR], lemon: [LEMON], sugar: [SUGARFALL],
  bowl: [BOWL], flour: [FLOUR], sugarbowl: [SUGARBOWL], plate: [PLATE], shells: [SHELLS], jug: JUG, pan: PANSP, stove: STOVE,
  table: [table(44)], tableSmall: [table(40)], chair: [chair()], window: WINDOW, cat: CAT, bell: BELL, lamp: LAMP, house: HOUSE, blank: HOOK,
};
const art = (frames, o) => ({ frames, pal: PK_PAL, ...o });
// One sheet group per weather's clothes and wind side, painted only when a scene wears it.
const clothes = (kind, wind) => Object.fromEntries(Object.entries(PEOPLE).map(([n, [cast, role]]) => {
  let frames; // drawn when first asked for
  return [`${n}_${kind}_${wind}`, { get frames() { return frames || (frames = sheet(dress(cast, role, kind, wind), posesOf(n))); }, pal: PK_PAL }];
}));
const WARDROBE = Object.fromEntries(KINDS.flatMap((k) => [0, -1, 1].map((w) => [`${k}_${w}`, clothes(k, w)])));
const BASE_ART = {
  ...Object.fromEntries(Object.entries(things).map(([n, f]) => [n, art(f, ["pour", "sugar", "blank"].includes(n) ? { ring: false } : {})])),
  ...Object.fromEntries(TOWERS.map(([n, f]) => [n, art(f)])),
  sea: art(SEA, { ring: false }), seaHigh: art(SEAHIGH, { ring: false }),
  breath: art(BREATH, { ring: false }), steam: art(STEAM, { ring: false }), drop: art(DROP, { ring: false }),
  ...Object.fromEntries(Object.entries(FAMILY).map(([n, [cast, poses]]) => [n, art(sheet(cast, poses))])),
};
const ART = Object.assign({}, BASE_ART, ...Object.values(WARDROBE));
const sprites = lazyArt(BASE_ART);
const worn = Object.fromEntries(Object.entries(WARDROBE).map(([k, defs]) => [k, lazyArt(defs)]));
const spritesFor = (P) => ({ ...sprites(), ...worn[`${P.kind}_0`](), ...(P.wind ? { ...worn[`${P.kind}_-1`](), ...worn[`${P.kind}_1`]() } : {}) });

// ---- the story's choices (pure; the unit tests check them)
const cellOf = (ctx) => (ctx.phase === "night" ? (ctx.rising === true ? "small" : "night") : ctx.phase);
const SCENES = { small: ["eggs"], dawn: ["batter"], morning: ["bell", "batter", "rope"], afternoon: ["race", "rope"], dusk: ["toss"], night: ["toss", "last"] };
// The scenes of a part of the day, the one that opens it first.
const sceneOf = (ctx) => SCENES[cellOf(ctx)] || SCENES.afternoon;
// The i-th sequence's scene. The morning's bell rings once; after it batter and rope take turns.
const turnOf = (ctx, i) => {
  const list = sceneOf(ctx);
  return cellOf(ctx) === "morning" ? (i === 0 ? list[0] : list[1 + ((i - 1) % 2)]) : list[i % list.length];
};
function planOf(ctx, i = 0) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", wet = f === "rain" || storm;
  const hot = Number.isFinite(ctx.temperature) && ctx.temperature >= 25, snow = f === "snow";
  const windy = windOf(ctx) >= 2;
  return {
    scene: turnOf(ctx, i), cell: cellOf(ctx), storm, wet, snow, hot, fog: f === "fog",
    freeze: ctx.band === "freezing", wind: windy ? -1 : 0, // one wind: everything streams to the left
    kind: hot ? "hot" : wet ? "rain" : snow ? "snow" : "dry",
    lift: storm ? 14 : 34, lean: storm ? -24 : 0, drift: windy ? -10 : 0,
    turn: storm ? 2100 : 1400, seaHigh: storm,
    window: (ctx.phase === "night" ? (wet ? 7 : 6) : storm ? 3 : wet ? 2 : snow ? 4 : f === "fog" ? 5 : f === "clear" ? 0 : 1) + (hot ? 8 : 0),
  };
}
// Which card a scene plays on (pure): cards [{ l, r, top, width, room }], vw; → { scene, card } or card null (the bottom).
function stageOf(scene, cards, room = (c) => c.room) {
  // of the cards wide and high enough, the widest, blank above first
  const fit = (w, h) => blankFirst(cards.filter((c) => c.width >= w && room(c) >= h).sort((a, b) => b.width - a.width || a.top - b.top), { w, up: h })[0] || null;
  if (scene === "rope") { const c = fit(360, 80); if (c) return { scene, card: c }; scene = "race"; }
  if (scene === "bell") { const c = fit(140, 104); if (c) return { scene, card: c }; scene = "batter"; }
  if (scene === "race") return { scene, card: fit(200, 64) };
  const c = fit(260, 72) || fit(170, 64);
  return c ? { scene, card: c } : { scene: "race", card: null };
}
// How many skippers: ten, or as many as stand 16 px apart, at least four.
const skippersOn = (width) => Math.max(4, Math.min(10, Math.floor((width - 110) / 24) + 1));

// ---- the stage hands
const IDX = new Map();
const poseIndex = (name, pose) => {
  let list = IDX.get(name);
  if (!list) IDX.set(name, (list = NAMES(FAMILY[name] ? FAMILY[name][1] : posesOf(name))));
  return list.indexOf(pose);
};
// A person: an actor whose poses are named. key: the sprite, who: whose poses.
const RUNNER = { name: "runner", speed: 60, cycle: 420 }; // the live self-test looks for her
function figure(X, who, key, name, x, y, d = 1) {
  const a = X.C.actor(X.S[key], name, name === RUNNER.name ? RUNNER : { speed: 60, cycle: 420 });
  a.who = who;
  X.C.place(a, x, y, d);
  X.C.pose(a, poseIndex(who, "stand") >= 0 ? poseIndex(who, "stand") : 0, d);
  a.el.style.opacity = "0";
  return a;
}
const family = (X, who, x, y, d, name = who) => figure(X, who, who + (X.P.hot ? "Hot" : ""), name, x, y, d);
const dressed = (X, who, name, x, y, d, wind = X.P.wind) => figure(X, who, `${who}_${X.P.kind}_${wind * d}`, name, x, y, d);
const pose = (X, a, p, d = a.d) => X.C.pose(a, poseIndex(a.who, p), d);
const walk = async (X, a, g, x, speed = 60, gait = "walk") => {
  const i = poseIndex(a.who, `${gait}0`), d = x >= a.x ? 1 : -1, x0 = a.x, ms = Math.max(1, (Math.abs(x - x0) / speed) * 1000);
  X.C.cycle(a, i, 4, 420 * (gait === "run" ? 0.8 : 1), d);
  if (g) footsteps(X.run, g.c, x0, x, ms, 210, d, () => X.C.halted); // prints in snow, splashes in puddles
  a.x = x;
  return X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms);
};
// A thing: an actor, its foot at (x, y).
function thing(X, key, name, x, y, f = 0, d = 1, show = false) {
  const a = X.C.actor(X.S[key], name);
  X.C.place(a, x, y, d);
  X.C.pose(a, f, d);
  if (!show) a.el.style.opacity = "0";
  return a;
}
const go = (X, a, x, y, ms, easing = "ease-in-out") => {
  const x0 = a.x, y0 = a.y;
  a.x = x; a.y = y;
  return X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x, y)], ms, easing);
};
const arc = (X, a, x, y, lift, ms) => {
  const from = { x: a.x, y: a.y };
  a.x = x; a.y = y;
  return X.C.move(a.el, arcFrames(from, { x, y }, lift, (u, v) => X.C.at(a, u, v)), ms);
};
const fade = (X, a, to, ms = 300) => X.C.move(a.el, [{ opacity: +a.el.style.opacity || 0 }, { opacity: to }], ms);
const showAll = (X, list, ms = 600) => Promise.all(list.map((a) => fade(X, a, 1, ms))).then((r) => r.every(Boolean));
const front = (...list) => list.forEach((a) => a.el.parentNode && a.el.parentNode.appendChild(a.el));
// A point on a figure: dx art px ahead of its middle, up art rows above its feet.
const at = (a, dx, up) => ({ x: a.x + a.d * dx * 2, y: a.y - up * 2 });
// A loop on a figure's body (cut short with the pass).
const endless = (X, el, kf, o) => X.run.fx(el, kf, { iterations: Infinity, ...o });
// Every mouth out of doors breathes in the freezing cold.
function breathing(X, a, up) {
  if (!X.P.freeze) return;
  let n = Math.random() * 6 | 0;
  follow(X.run, a.el, (pos) => {
    if (++n % 9 || !shown(a.el)) return;
    rise(X.run, X.run.stage, X.S.breath, pos.x + pos.d * 14, pos.y - up * 2 + 6, { up: 9, dx: pos.d * 8, ms: 1100, cls: "pk-breath" });
  }, 150);
}
function steaming(X, a, dx, up) {
  if (!X.P.freeze) return;
  let n = 0;
  follow(X.run, a.el, (pos) => {
    if (++n % 5 || !shown(a.el)) return;
    rise(X.run, X.run.stage, X.S.steam, pos.x + pos.d * dx * 2, pos.y - up * 2 - 4, { up: 18, ms: 1100, cls: "pk-steam" });
  }, 150);
}

// ---- the kitchen
// Where everything stands on a card (small: 170 to 260 px).
function kitchenOn(width) {
  const small = width < 260;
  const tx = small ? width - 62 : Math.min(width - 70, Math.max(184, Math.round(width * 0.62)));
  return { small, stove: 22, table: tx, win: width >= 300 ? Math.round((40 + tx - 50) / 2) + 12 : null };
}
function kitchen(X, o = {}) {
  const { card, y, P } = X, k = kitchenOn(card.width), x = (v) => card.l + v;
  const out2 = { k, x, list: [] };
  const add = (a) => { out2.list.push(a); return a; };
  if (k.win != null) out2.win = add(thing(X, "window", "window", x(k.win), y - 46, P.window));
  out2.stove = add(thing(X, "stove", "stove", x(k.stove), y, o.hook ? 1 : 0));
  return out2;
}
const addTable = (X, K, dx = 0) => {
  const t = thing(X, K.k.small ? "tableSmall" : "table", "table", K.x(K.k.table + dx), X.y);
  K.list.push(t);
  return t;
};
const onTable = (X, K, key, name, dx, f = 0) => {
  const a = thing(X, key, name, K.x(K.k.table + dx), X.y - 18, f);
  K.list.push(a);
  return a;
};
const clearAll = async (X, list) => { await Promise.all(list.map((a) => fade(X, a, 0, 600))); };
// The father wipes his brow in the heat.
async function wipe(X, a) {
  if (!X.P.hot) return true;
  const d = a.d;
  pose(X, a, "wipe", d);
  await $(X.C.wait(900));
  pose(X, a, "stand", d);
  return X.C.wait(200);
}

async function eggs(X) {
  const { C, y } = X, K = kitchen(X, { hook: true }), t = addTable(X, K);
  const cx = t.x;
  const flour = onTable(X, K, "flour", "flour", 16), lemon = onTable(X, K, "lemon", "lemon", K.k.small ? 9 : 25);
  const bowl = onTable(X, K, "bowl", "eggbowl", 2);
  const puss = thing(X, "cat", "cat", cx - (K.k.small ? 14 : 20), y - 18);
  K.list.push(puss);
  void flour; void lemon; void bowl;
  await $(showAll(X, K.list));
  await $(C.wait(3200));
  C.pose(puss, 1, 1);
  await $(C.wait(2200));
  C.pose(puss, 2, 1);
  await $(C.wait(1800));
  C.pose(puss, 3, 1);
  await $(C.wait(3200));
  await clearAll(X, K.list);
  return true;
}

const handOf = (X, a, name) => {
  const p = FAMILY[a.who][1][name], h = p.a || [6, 8];
  return at(a, h[0] + 1, h[1] - 1);
};
// Where an egg sits in the hand of a pose: just over the fingers, a little to the front.
const eggAt = (X, a, name) => { const h = handOf(X, a, name); return { x: h.x + a.d * 4, y: h.y }; };
// The egg is cracked by the hand itself at the jug's rim: the hand holds it over the rim, taps twice, and it drops in.
async function crack(X, who, egg, jx, rim) {
  const { C } = X;
  const put = (name) => { pose(X, who, name); const p = eggAt(X, who, name); C.place(egg, p.x, p.y, 1); };
  put("rimUp");
  await $(fade(X, egg, 1, 200));
  await $(C.wait(500));
  for (let i = 0; i < 2; i++) {
    put("rim");
    await $(C.wait(220));
    put("rimUp");
    await $(C.wait(260));
  }
  put("rim");
  await $(C.wait(500));
  const out = thing(X, "egg", "egg", egg.x, egg.y, 0, 1, true); // what was in it falls into the jug
  out.el.dataset.sfActor = "yolk";
  await $(go(X, out, jx, rim + 10, 320, "ease-in"));
  await $(fade(X, out, 0, 150));
  return true;
}
async function batter(X) {
  const { C, y } = X, K = kitchen(X), small = K.k.small, tx = K.x(K.k.table);
  const dad = family(X, "father", tx, y, 1);
  K.list.push(dad);
  addTable(X, K);
  const jugA = thing(X, "jug", "jug", tx, y - 18, 0);
  K.list.push(jugA);
  onTable(X, K, "bowl", "eggbowl", small ? -22 : -34);
  const shellHeap = thing(X, "shells", "shells", tx + (small ? 17 : 24), y - 18);
  pose(X, dad, "jug");
  const son = family(X, "son", tx + (small ? 40 : 46), y, -1);
  K.list.push(son);
  const girl = small ? null : family(X, "daughter", tx - 46, y, 1);
  if (girl) K.list.push(girl);
  await $(showAll(X, K.list));
  await $(C.wait(1500));
  const rim = y - 34;
  let leftShell = null;
  if (girl) {
    // the daughter: one neat crack on the rim, the egg drops in, her shell goes on the table
    await $(walk(X, girl, null, tx - 28, 30));
    girl.d = 1;
    const egg = thing(X, "egg", "egg", tx, rim, 0, 1);
    await $(crack(X, girl, egg, tx, rim));
    jugA.el.style.opacity = "1";
    const p = eggAt(X, girl, "rim");
    leftShell = thing(X, "half", "eggshell", p.x, p.y, 0, 1);
    await $(Promise.all([fade(X, egg, 0, 150), fade(X, leftShell, 1, 150)]));
    await $(C.wait(600));
    await $(carry(X, girl, tx - 40, 40, [leftShell]));
    pose(X, girl, "set", 1);
    const low = handOf(X, girl, "set");
    await $(go(X, leftShell, low.x, y - 18, 300));
    K.list.push(leftShell);
    pose(X, girl, "stand", 1);
    await $(walk(X, girl, null, tx - 56, 40));
    girl.d = 1;
    pose(X, girl, "stand", 1);
  } else {
    // a narrow kitchen: the father cracks the second egg
    const egg = thing(X, "egg", "egg", tx, rim, 0, 1);
    await $(crack(X, dad, egg, tx, rim));
    await $(fade(X, egg, 0, 150));
    pose(X, dad, "jug");
  }
  // the son: half a shell in each hand and egg on his sleeve
  await $(walk(X, son, null, tx + 28, 30));
  son.d = -1;
  const egg2 = thing(X, "egg", "egg", tx, rim, 0, 1);
  await $(crack(X, son, egg2, tx, rim));
  const hh = FAMILY.son[1].shells;
  C.swap(son, X.S[`sonEgg${X.P.hot ? "Hot" : ""}`]);
  pose(X, son, "shells");
  const left = at(son, hh.b[0] + 1, hh.b[1] - 1), right = at(son, hh.a[0] + 1, hh.a[1] - 1);
  const s1 = thing(X, "half", "shell", left.x, left.y), s2 = thing(X, "half", "shell", right.x, right.y);
  jugA.el.style.opacity = "1";
  C.pose(jugA, 1, 1);
  await $(Promise.all([fade(X, egg2, 0, 200), showAll(X, [s1, s2], 200)]));
  await $(C.wait(2400));
  // the father fishes a bit of shell out with a spoon
  pose(X, dad, "spoon");
  const sp = thing(X, "spoon", "spoon", tx + 12, y - 34, 0, 1);
  await $(fade(X, sp, 1, 200));
  await $(go(X, sp, tx + 4, y - 28, 600));
  await $(C.wait(300));
  C.pose(sp, 1, 1);
  await $(go(X, sp, tx + 12, y - 36, 700));
  await $(C.wait(900));
  await $(Promise.all([go(X, sp, tx + (small ? 17 : 24), y - 22, 600), fade(X, sp, 0, 700)]));
  // the son puts his halves on the heap
  pose(X, son, "hold");
  front(s1, s2);
  await $(Promise.all([go(X, s1, shellHeap.x - 4, y - 18, 600), go(X, s2, shellHeap.x + 4, y - 18, 600), fade(X, shellHeap, 1, 600)]));
  await $(Promise.all([fade(X, s1, 0, 200), fade(X, s2, 0, 200)]));
  pose(X, son, "stand", -1);
  await $(wipe(X, dad));
  // he whisks; the batter runs from the whisk in a smooth pale band
  pose(X, dad, "whisk");
  const wh = thing(X, "whisk", "whisk", tx + 11, y - 24, 0, 1);
  await $(fade(X, wh, 1, 250));
  for (let i = 0; i < 8; i++) {
    await $(go(X, wh, tx + (i % 2 ? 13 : 7), y - 24, 220));
    if (i === 3) C.pose(jugA, 2, 1);
  }
  pose(X, dad, "whiskUp");
  await $(go(X, wh, tx + 12, y - 40, 500));
  const band = thing(X, "pour", "pour", tx + 8, y - 28, 0, 1);
  front(wh);
  await $(fade(X, band, 1, 200));
  await $(C.wait(1600));
  await $(fade(X, band, 0, 300));
  await $(Promise.all([go(X, wh, tx + (small ? 16 : 22), y - 18, 600), fade(X, wh, 0, 800)]));
  // left to stand: the son puts his chin on the table and watches
  pose(X, dad, "stand");
  await $(walk(X, son, null, tx + (small ? 30 : 34), 30));
  son.d = -1;
  pose(X, son, "chin", -1);
  await $(C.wait(4200));
  pose(X, son, "stand", -1);
  await $(C.wait(300));
  await clearAll(X, [...K.list, shellHeap]);
  return true;
}

// ---- the toss
// The pan's middle and its foot, held by the handle in a's front hand.
const panBy = (X, a, name) => {
  const h = handOf(X, a, name);
  return { x: h.x + a.d * (a.who.startsWith("daughter") ? 24 : 20), y: h.y + 4 }; // hers a little further out: the hand shows on the handle
};
// A pose with the pan in its hand: the pan (its handle towards the holder) and what lies in it go with the hand at once.
function hold(X, a, name, d, pan, ck) {
  pose(X, a, name, d);
  const p = panBy(X, a, name);
  X.C.place(pan, p.x, p.y, pan.d);
  X.C.pose(pan, 0, -d);
  if (ck) X.C.place(ck, p.x, p.y - 4, ck.d);
  return p;
}
// Walking with something in the hands: the legs go, the hands stay, and what they hold goes along.
async function carry(X, a, x, speed, held) {
  const step = x - a.x;
  if (Math.abs(step) < 3) return true;
  const d = step > 0 ? 1 : -1, ms = (Math.abs(step) / speed) * 1000, x0 = a.x;
  X.C.cycle(a, poseIndex(a.who, "carry0"), 4, 420, d);
  a.x = x;
  return (await Promise.all([X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms), ...held.map((t) => go(X, t, t.x + step, t.y, ms, "linear"))])).every(Boolean);
}
// A pancake tossed from the pan (where it lies) and caught: it bends and turns over in the air.
async function flip(X, ck, x1, y1, lift, ms, lastF = 5) {
  const { C } = X;
  C.pose(ck, 1, 1);
  const x0 = ck.x, y0 = ck.y, top = y0 - lift, xt = (x0 + x1) / 2; // indoors: no wind
  if (!(await go(X, ck, xt, top, ms * 0.2, "ease-out"))) return false;
  C.pose(ck, 2, 1);
  if (!(await C.wait(ms * 0.14))) return false;
  C.pose(ck, 3, 1);
  if (!(await C.wait(ms * 0.14))) return false;
  C.pose(ck, 4, 1);
  if (!(await C.wait(ms * 0.14))) return false;
  if (!(await go(X, ck, x1, y1, ms * 0.34, "ease-in"))) return false;
  C.pose(ck, lastF, 1);
  return true;
}
const liftFor = (X, y0, want) => Math.max(10, Math.min(want, y0 - KEEP.y - 24));

// Where the things stand on the table in a toss, from its middle.
const LAID = { full: { pan: -8, lemon: 24, sugar: 10, plate: -30, jug: 42 }, small: { pan: 6, lemon: -20, sugar: -33, plate: -2, jug: 33 } };
async function toss(X) {
  const { C, y } = X, K = kitchen(X), small = K.k.small, sx = K.x(K.k.stove), tx = K.x(K.k.table), L = small ? LAID.small : LAID.full;
  // the father at the stove, the pan over the ring
  const dad = family(X, "father", sx + 44, y, -1);
  addTable(X, K);
  onTable(X, K, "jug", "jug", L.jug, 2);
  onTable(X, K, "plate", "plate", L.plate);
  onTable(X, K, "sugarbowl", "sugarbowl", L.sugar);
  const lemon = onTable(X, K, "lemon", "lemon", L.lemon);
  const home = { x: lemon.x, y: lemon.y };
  const girl = small ? null : family(X, "daughter", sx + 98, y, -1);
  const son = family(X, "son", small ? tx + 44 : tx + 62, y, -1);
  if (girl) K.list.push(girl);
  const pan = thing(X, "pan", "pan", 0, 0, 0, 1);
  const ck = thing(X, "cake", "pancake", 0, 0, 6, 1);
  const p = hold(X, dad, "cook", -1, pan, ck);
  K.list.push(dad, son, pan, ck);
  await $(showAll(X, K.list));
  // 1: he swirls the batter round the pan; the round turns pale gold
  await $(C.wait(700));
  C.pose(ck, 7, 1);
  for (let i = 0; i < 6; i++) {
    const dx = i % 2 ? 4 : -4, dy = i % 3 ? -3 : 0;
    await $(Promise.all([go(X, pan, p.x + dx, p.y + dy, 300), go(X, ck, p.x + dx, p.y - 4 + dy, 300)]));
  }
  await $(Promise.all([go(X, pan, p.x, p.y, 200), go(X, ck, p.x, p.y - 4, 200)]));
  C.pose(ck, 0, 1);
  await $(C.wait(1600));
  await $(wipe(X, dad));
  // 2: he tosses it: up, bent, turned over, and back into the pan
  const up = hold(X, dad, "cookUp", -1, pan, ck);
  await $(flip(X, ck, up.x, up.y - 4, liftFor(X, up.y - 4, 44), 2200));
  hold(X, dad, "cook", -1, pan, ck);
  await $(C.wait(1200));
  let holder = dad;
  if (girl) {
    // 3: he turns and holds the pan out; she takes it with both hands
    hold(X, dad, "cook", 1, pan, ck);
    await $(C.wait(300));
    const gx = dad.x + 66;
    await $(walk(X, girl, null, gx, 40));
    pose(X, girl, "both", -1);
    const gp = panBy(X, girl, "both");
    C.pose(pan, 0, 1); // the handle to her hands
    await $(Promise.all([go(X, pan, gp.x, gp.y, 500), go(X, ck, gp.x, gp.y - 4, 500)]));
    front(pan, ck, girl); // her hands over the handle
    await $(C.wait(600));
    pose(X, dad, "stand", 1);
    await $(walk(X, dad, null, sx + 34, 40));
    dad.d = 1;
    pose(X, dad, "stand", 1);
    holder = girl;
    await $(C.wait(700));
    // she tosses it: it goes up crooked; a step to the side, and she catches it
    const high = hold(X, girl, "bothHigh", -1, pan, ck);
    const to = gx + 22;
    const air = flip(X, ck, gp.x + 22, gp.y - 4, liftFor(X, high.y - 4, 36), 2400, 0);
    await $(C.wait(700));
    hold(X, girl, "step", -1, pan);
    const x0 = girl.x;
    girl.x = to;
    await $(Promise.all([C.move(girl.el, [C.at(girl, x0, y), C.at(girl, to, y)], 800, "ease-in-out"), go(X, pan, gp.x + 22, gp.y, 800)]));
    await $(air);
    hold(X, girl, "both", -1, pan, ck);
    // the father claps
    for (let i = 0; i < 4; i++) { pose(X, dad, i % 2 ? "clap1" : "clap0", 1); await $(C.wait(360)); }
    pose(X, dad, "stand", 1);
  }
  // 4: the pan goes on the table; lemon from the table, sugar, rolled up; the son bites off the end while it is held
  hold(X, holder, girl ? "both" : "cook", 1, pan, ck);
  front(pan, ck, holder);
  const reach = girl ? 44 : (FAMILY.father[1].set.a[0] + 1) * 2 + 20; // from the holder to the middle of the pan set down
  await $(carry(X, holder, tx + L.pan - reach, 45, [pan, ck]));
  hold(X, holder, "set", 1, pan, ck);
  front(pan, ck);
  await $(Promise.all([go(X, pan, tx + L.pan, y - 18, 300), go(X, ck, tx + L.pan, y - 22, 300)]));
  await $(C.wait(300));
  pose(X, holder, "stand", 1);
  // the father takes the half lemon from the table, squeezes it over the pan and lays it back
  const side = girl ? -1 : 1; // where he faces: towards the pan
  if (girl) { await $(walk(X, dad, null, tx + 30, 60)); }
  const near = girl ? "pickNear" : "pickFar";
  pose(X, dad, near, side);
  C.place(lemon, home.x, home.y, 1);
  front(lemon);
  await $(C.wait(350));
  pose(X, dad, "squeeze", side);
  const q = handOf(X, dad, "squeeze");
  C.place(lemon, q.x, q.y + 2, 1);
  for (let i = 0; i < 4; i++) await $(go(X, lemon, q.x, q.y + (i % 2 ? 2 : 5), 250));
  await $(C.wait(300));
  pose(X, dad, near, side);
  C.place(lemon, home.x, home.y, 1);
  await $(C.wait(400));
  pose(X, dad, "squeeze", side);
  const fall = thing(X, "sugar", "sugar", q.x, q.y + 8, 0, 1);
  await $(fade(X, fall, 1, 200));
  await $(go(X, fall, q.x, y - 22, 700, "linear"));
  await $(fade(X, fall, 0, 200));
  pose(X, dad, "stand", side);
  C.pose(ck, 9, 1);
  await $(C.wait(600));
  // the roll goes into the hand that had the pan, and the son comes round in front of the table for his bite
  pose(X, holder, girl ? "hold" : "give", 1);
  const h = handOf(X, holder, girl ? "hold" : "give");
  front(ck);
  await $(go(X, ck, h.x + 8, h.y + 4, 500));
  front(son, ck);
  await $(walk(X, son, null, ck.x + 14, 60)); // close enough to bite the end
  son.d = -1;
  pose(X, son, "side", -1);
  await $(C.wait(700));
  pose(X, son, "bite", -1);
  await $(C.wait(500));
  C.pose(ck, 10, 1);
  await $(C.wait(400));
  pose(X, son, "side", -1);
  await $(C.wait(500));
  pose(X, son, "bite", -1);
  await $(C.wait(500));
  pose(X, son, "stand", -1);
  await $(C.wait(1500));
  await clearAll(X, K.list);
  return true;
}

// ---- the last one
async function last(X) {
  const { C, y } = X, K = kitchen(X), small = K.k.small, sx = K.x(K.k.stove), tx = K.x(K.k.table), L = small ? LAID.small : LAID.full;
  const dad = family(X, "father", tx - 10, y, -1);
  K.list.push(dad);
  let seat = null, girl = null;
  addTable(X, K);
  onTable(X, K, "plate", "plate", L.plate);
  onTable(X, K, "sugarbowl", "sugarbowl", L.sugar);
  onTable(X, K, "lemon", "lemon", L.lemon);
  if (!small) {
    seat = thing(X, "chair", "chair", tx + 56, y);
    girl = family(X, "daughter", tx + 58, y, -1);
    C.place(seat, tx + 64, y, -1);
    girl.d = -1;
    pose(X, girl, "sitUp", -1);
    K.list.push(seat, girl);
  }
  const son = family(X, "son", small ? tx + 44 : Math.min(K.x(150), tx - 50), y, -1);
  K.list.push(son);
  // the pan waits on the ring, its handle to the room
  const pan = thing(X, "pan", "pan", 0, 0, 0, 1);
  dad.x = sx + 44;
  pose(X, dad, "cook", -1);
  const stoveAt = panBy(X, dad, "cook");
  dad.x = tx - 10;
  C.place(pan, stoveAt.x, stoveAt.y, 1);
  K.list.push(pan);
  // the jug in his hands, scraped with the spoon
  pose(X, dad, "jug", -1);
  const jugA = thing(X, "jug", "jug", dad.x, y - 22, 1);
  const sp = thing(X, "spoon", "spoon", dad.x + 8, y - 30);
  K.list.push(jugA, sp);
  await $(showAll(X, K.list));
  for (let i = 0; i < 6; i++) await $(go(X, sp, dad.x + (i % 2 ? 2 : 10), y - (i % 2 ? 26 : 34), 330));
  await $(fade(X, sp, 0, 300));
  // to the stove: the last of the batter goes into the pan
  pose(X, dad, "carry0", -1);
  C.place(jugA, dad.x - 8, y - 22, 1);
  await $(carry(X, dad, sx + 44, 60, [jugA]));
  pose(X, dad, "pour", -1);
  const hp = handOf(X, dad, "pour");
  C.place(jugA, hp.x - 2, hp.y + 8, 1);
  jugA.el.sq.style.transformOrigin = "50% 50%";
  await $(C.move(jugA.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(-55deg)" }], 400));
  const band = thing(X, "pour", "pour", stoveAt.x + 2, stoveAt.y - 3, 0, 1);
  const ck = thing(X, "cake", "pancake", stoveAt.x, stoveAt.y - 4, 6, 1);
  K.list.push(ck);
  await $(showAll(X, [band, ck], 250));
  await $(C.wait(900));
  await $(fade(X, band, 0, 200));
  C.pose(jugA, 0, 1);
  await $(C.move(jugA.el.sq, [{ transform: "rotate(-55deg)" }, { transform: "rotate(0deg)" }], 300));
  // he sets the jug back on the table while it turns golden
  pose(X, dad, "carry0", 1);
  C.place(jugA, dad.x + 14, y - 22, 1);
  await $(carry(X, dad, tx + L.jug - 14, 60, [jugA]));
  pose(X, dad, "set", 1);
  await $(go(X, jugA, tx + L.jug, y - 18, 300));
  C.pose(ck, 11, 1);
  await $(walk(X, dad, null, sx + 44, 60));
  // a pancake as small as a biscuit, golden, and a serious face
  hold(X, dad, "cook", -1, pan, ck);
  await $(C.wait(1200));
  // he turns with it and tosses it very high; the son's two hands
  hold(X, dad, "cook", 1, pan, ck);
  await $(C.wait(500));
  pose(X, son, "catch", -1);
  const up = hold(X, dad, "cookUp", 1, pan, ck);
  const h = handOf(X, son, "catch");
  const top = liftFor(X, up.y - 4, 90);
  await $(go(X, ck, (up.x + h.x) / 2, up.y - top, 900, "ease-out"));
  await $(C.wait(150));
  await $(go(X, ck, h.x, h.y + 2, 900, "ease-in"));
  front(ck);
  // the pan goes back on the ring
  hold(X, dad, "cook", -1, pan);
  await $(C.wait(400));
  pose(X, dad, "stand", 1);
  // he looks at it, breaks it, and gives half to his father
  pose(X, son, "look", -1);
  let lk = handOf(X, son, "look");
  await $(go(X, ck, lk.x, lk.y + 2, 300));
  await $(C.wait(1600));
  // he brings it to his father in both hands
  await $(carry(X, son, dad.x + 40, 50, [ck]));
  pose(X, son, "look", -1);
  lk = handOf(X, son, "look");
  C.place(ck, lk.x, lk.y + 2, 1);
  pose(X, son, "brk", -1);
  C.pose(ck, 12, 1);
  const hb = FAMILY.son[1].brk, mine = at(son, hb.b[0] + 1, hb.b[1] - 1), his = at(son, hb.a[0] + 1, hb.a[1] - 1);
  const other = thing(X, "cake", "pancake", ck.x, ck.y, 12, -1, true);
  K.list.push(other);
  await $(Promise.all([go(X, ck, mine.x, mine.y + 4, 500), go(X, other, his.x - 2, his.y + 4, 500)]));
  await $(C.wait(900));
  pose(X, dad, "give", 1);
  const dh = handOf(X, dad, "give");
  await $(C.wait(500));
  await $(go(X, other, dh.x, dh.y + 4, 500));
  pose(X, son, "hold", -1);
  const sh2 = handOf(X, son, "hold");
  await $(go(X, ck, sh2.x, sh2.y + 4, 400));
  if (girl) pose(X, girl, "sit", -1);
  await $(wipe(X, dad));
  await $(C.wait(3800));
  await clearAll(X, K.list);
  return true;
}

// ---- the bell
const towerKey = (room, snow, max = 80) => `tower${[...TOWER_H].reverse().find((h) => h * 2 <= Math.min(max * 2, room - 10)) || TOWER_H[0]}${snow ? "s" : ""}`;
function church(X, cx, room, max) {
  const { P, S, y } = X, key = towerKey(room, P.snow, max), h = +/\d+/.exec(key)[0];
  const t = thing(X, key, "tower", cx, y);
  // the bell hangs in the open belfry
  const bell = thing(X, "bell", "bell", cx, y - (h - 22) * 2, 2);
  const lamp = thing(X, "lamp", "lamp", cx + 8, y - 30, P.fog ? 1 : 0);
  if (P.fog) X.run.glow(lamp.el, 34, S.lamp.w / 2, S.lamp.h / 2);
  return { t, bell, list: [t, bell, lamp] };
}
async function bell(X) {
  const { C, card, y, P } = X, room = card.room, cx = card.r - 30;
  const ch = church(X, cx, room, 80);
  const man = dressed(X, "ringer", "ringer", cx - 30, y, 1, P.wind);
  const hx = card.l + Math.min(34, card.width - 110);
  const hs = thing(X, "house", "house", hx, y);
  const list = [...ch.list, man, hs];
  pose(X, man, "low", 1);
  breathing(X, man, 22);
  await $(showAll(X, list));
  await $(C.wait(1200));
  const ring = async (n) => {
    for (let i = 0; i < n; i++) {
      pose(X, man, "low", 1);
      C.pose(ch.bell, i % 2 ? 0 : 4, 1);
      if (!(await C.wait(380))) return false;
      pose(X, man, "mid", 1);
      C.pose(ch.bell, 2, 1);
      if (!(await C.wait(180))) return false;
      pose(X, man, "high", 1);
      C.pose(ch.bell, i % 2 ? 4 : 0, 1);
      if (!(await C.wait(620))) return false;
      C.pose(ch.bell, i % 2 ? 3 : 1, 1);
      if (!(await C.wait(120))) return false;
    }
    return true;
  };
  await $(ring(4));
  const bells = ring(6);
  await $(C.wait(1400));
  C.pose(hs, 1, 1);
  await $(C.wait(2600));
  C.pose(hs, 0, 1);
  await $(bells);
  pose(X, man, "stand", 1);
  C.pose(ch.bell, 2, 1);
  await $(C.wait(900));
  await clearAll(X, list);
  return true;
}

// ---- the race
// The pancake of a runner: in the pan, riding with her, tossed again and again.
function cakeOn(X, a) {
  const cast = PEOPLE[a.who][0], up = cast.L + 4, dx = Math.floor(cast.w / 2) + 8;
  const sp = X.S.cake;
  const box = wearFrame(a.el, sp, a.sp.w / 2 + dx * 2 - sp.w / 2 + 1, a.sp.h - 2 - (up + 1) * 2 - sp.h + 2, "pancake", 0);
  box.style.overflow = "visible";
  return { a, box, anims: [], up, dx };
}
const stopCake = (c) => { c.anims.forEach((an) => an.cancel()); c.anims = []; };
function tossing(X, c, period, lift) {
  stopCake(c);
  const img = c.box.querySelector("img"), sp = X.S.cake, f = (i) => `translateX(${-i * sp.w}px)`;
  const d = X.P.drift * c.a.d, lean = X.P.lean;
  c.anims.push(X.run.fx(c.box, [
    { transform: "translate(0px,0px) rotate(0deg)", easing: "ease-out" }, { transform: "translate(0px,0px) rotate(0deg)", offset: 0.14, easing: "ease-out" },
    { transform: `translate(${d / 2}px,${-lift}px) rotate(${lean}deg)`, offset: 0.55, easing: "ease-in" },
    { transform: `translate(${d}px,0px) rotate(0deg)`, offset: 0.92 }, { transform: "translate(0px,0px) rotate(0deg)" },
  ], { duration: period, iterations: Infinity }));
  if (d) { // the wind: it comes down beside the pan, and she leans to reach for it
    const side = Math.sign(X.P.drift) * 14;
    c.a.el.sq.style.transformOrigin = "50% 100%";
    c.anims.push(X.run.fx(c.a.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(0deg)", offset: 0.6 }, { transform: `rotate(${side}deg)`, offset: 0.9 }, { transform: "rotate(0deg)" }], { duration: period, iterations: Infinity }));
  }
  c.anims.push(X.run.fx(img, [0, 1, 2, 3, 4, 0].map((i, k) => ({ transform: f(i), offset: [0, 0.18, 0.36, 0.52, 0.7, 0.92][k], easing: "step-end" })).concat({ transform: f(0), offset: 1 }), { duration: period, iterations: Infinity }));
}
const rest = (X, c, f = 0) => { stopCake(c); setFrame(c.box, X.S.cake, f); };
const runOn = (X, m, g, x, speed) => walk(X, m, g, x, speed, "run");

async function race(X) {
  const { C, card, cards, y, P, S } = X;
  if (!card) return bottomRace(X);
  const hasTower = card.width >= 280, door = hasTower ? card.r - 30 : card.r - 20;
  // the start line on another card when there is one, else at this card's left end
  const other = blankFirst(cards.filter((c) => c !== card && c.width >= 200 && c.room >= 64 && c.top < card.top).sort((a, b) => b.top - a.top), { w: 200, up: 64 })[0] || null;
  const sc = other || card, sy = sc.top - (sc.cap ? 2 : 0);
  const legA = { c: sc, x0: sc.l + 20, x1: sc.r - 24, y: sy };
  const ringX = door - (hasTower ? 26 : 0);
  const ch = hasTower ? church(X, door, card.room, 48) : null;
  const man = dressed(X, "ringer", "ringer", ringX, y, -1);
  const M = [0, 1, 2].map((i) => dressed(X, `runner${i}`, `runner`, 0, sy, 1));
  M.forEach((m, i) => { m.el.dataset.who = ["young", "stout", "old"][i]; });
  // at the line, one body apart: old, stout, young in front
  const gap = Math.max(36, Math.min(46, (legA.x1 - legA.x0) / 5));
  const start = [legA.x0 + 2 * gap, legA.x0 + gap, legA.x0];
  M.forEach((m, i) => { C.place(m, start[i], sy, 1); pose(X, m, "ready", 1); });
  front(M[2], M[1], M[0]);
  const cakes = M.map((m) => cakeOn(X, m));
  M.forEach((m, i) => { breathing(X, m, PEOPLE[`runner${i}`][0].L + 14); steaming(X, m, cakes[i].dx, cakes[i].up); });
  const scenery = [...(ch ? ch.list : []), man];
  pose(X, man, "stand", -1);
  await $(showAll(X, [...scenery, ...M]));
  // 1: they look at each other sideways
  await $(C.wait(900));
  pose(X, M[0], "glance", 1); pose(X, M[2], "ready", 1);
  await $(C.wait(1100));
  pose(X, M[1], "glance", 1); pose(X, M[2], "glance", 1); pose(X, M[0], "ready", 1);
  await $(C.wait(1300));
  M.forEach((m) => pose(X, m, "ready", 1));
  await $(C.wait(500));
  // 2: they run, the young one ahead, three pancakes in the air
  const lift = liftFor(X, sy - 40, P.lift);
  cakes.forEach((c, i) => tossing(X, c, [1000, 1150, 700][i], i === 2 ? Math.min(lift, 18) : lift));
  const len = legA.x1 - start[0], v = Math.max(26, len / 7);
  // where the young one stops, and how far the others are by then (the finish is worked from the church)
  const finish = other ? legA.x1 - 4 : ringX - 42;
  const mid = [finish - 96, finish - 146, Math.max(legA.x0, finish - 190)];
  await $(Promise.all(M.map((m, i) => runOn(X, m, legA, mid[i], [v, v * 0.82, v * 0.72][i]))));
  // 3: the young one's pancake lands on her own headscarf; she stops and feels for it
  const young = PEOPLE.runner0[0], yc = cakes[0];
  pose(X, M[0], "stand", 1);
  rest(X, yc);
  const headUp = young.L + young.T + young.hh + 1, ox = -yc.dx * 2, oy = -(headUp - yc.up - 1) * 2;
  setFrame(yc.box, S.cake, 4);
  const up = X.run.fx(yc.box, [{ transform: "translate(0px,0px)" }, { transform: `translate(${ox / 2}px,${oy - 26}px)`, offset: 0.55, easing: "ease-in" }, { transform: `translate(${ox}px,${oy + 4}px)` }], { duration: 900, fill: "forwards" });
  yc.anims.push(up);
  await $(C.wait(900));
  setFrame(yc.box, S.cake, 8);
  yc.box.dataset.on = "head";
  C.pose(M[0], poseIndex("runner0", "stand"), 1);
  await $(C.wait(700));
  pose(X, M[0], "feel", 1);
  M.slice(1).forEach((m) => pose(X, m, "stand", 1));
  await $(C.wait(900));
  // 4: the stout one overtakes her, then the old one overtakes both
  tossing(X, cakes[1], 1150, lift);
  front(M[1]);
  await $(runOn(X, M[1], legA, finish - 48, v * 1.1));
  pose(X, M[1], "stand", 1);
  rest(X, cakes[1]);
  // 5: the old one is first at the church door
  front(M[2]);
  let from = M[2].x;
  if (other) {
    // off the end of this card and on to the church's
    await $(runOn(X, M[2], legA, legA.x1, v * 1.3));
    pose(X, M[2], "stand", 1);
    from = card.l + 24;
    await $(C.jump(M[2], from, y, 34, poseIndex("runner2", "run0"), 800));
    C.land(M[2]);
  }
  const stop = man.x - 42;
  await $(runOn(X, M[2], { c: card }, stop, Math.max(42, Math.abs(stop - from) / 5)));
  pose(X, M[2], "stand", 1);
  rest(X, cakes[2]);
  await $(C.wait(600));
  pose(X, M[2], "serve", 1);
  await $(C.wait(300));
  pose(X, man, "take", -1);
  await $(C.wait(700));
  // he takes it with two fingers: from her pan to his hand
  const sp = S.cake, hand = at(man, ringerPoses.take.a[0] + 2, ringerPoses.take.a[1]);
  const taken = thing(X, "cake", "served", M[2].x + (cakes[2].dx + 3) * 2, y - (cakes[2].up + 1) * 2 + 2, 0, 1, true);
  cakes[2].box.remove();
  await $(go(X, taken, hand.x, hand.y + 4, 500));
  pose(X, man, "hold", -1);
  const held = at(man, ringerPoses.hold.a[0] + 2, ringerPoses.hold.a[1]);
  C.pose(taken, 1, 1);
  await $(go(X, taken, held.x, held.y + 6, 250));
  pose(X, M[2], "stand", 1);
  await $(C.wait(600));
  pose(X, man, "bow", -1);
  const low = at(man, ringerPoses.bow.a[0] + 2, ringerPoses.bow.a[1]);
  await $(go(X, taken, low.x, low.y + 6, 250));
  await $(C.wait(1300));
  pose(X, man, "hold", -1);
  await $(go(X, taken, held.x, held.y + 6, 250));
  pose(X, M[2], "cheer", 1);
  // the other two come in after her
  if (other) await $(Promise.all([runOn(X, M[1], legA, legA.x1, v), runOn(X, M[0], legA, legA.x1 - 48, v)]));
  await $(C.wait(1800));
  await clearAll(X, [...scenery, ...M, taken]);
  return true;
}
// No card for it: the three along the bottom of the screen, one after another, pancakes in the air.
async function bottomRace(X) {
  const { C, P, S } = X, y = innerHeight - 2, vw = innerWidth, speed = Math.max(46, (vw + 120) / 14);
  const M = [0, 1, 2].map((i) => dressed(X, `runner${i}`, "runner", -60, y, 1));
  M.forEach((m, i) => { m.el.dataset.sfFixed = ""; m.el.dataset.who = ["young", "stout", "old"][i]; delete m.el.dataset.sfTied; });
  const cakes = M.map((m) => cakeOn(X, m));
  M.forEach((m, i) => steaming(X, m, cakes[i].dx, cakes[i].up));
  M.forEach((m, i) => breathing(X, m, PEOPLE[`runner${i}`][0].L + 14));
  cakes.forEach((c, i) => tossing(X, c, [1000, 1150, 700][i], i === 2 ? Math.min(P.lift, 18) : P.lift));
  void S;
  await $(Promise.all([2, 1, 0].map(async (i, k) => {
    const m = M[i];
    if (!(await C.wait(k * 1300))) return false;
    C.place(m, 16, y, 1);
    fade(X, m, 1, 500);
    if (!(await runOn(X, m, null, vw - 50, speed))) return false;
    fade(X, m, 0, 600);
    return runOn(X, m, null, vw - 10, speed);
  })).then((r) => r.every(Boolean)));
  return true;
}

// ---- the rope
// A thick pale rope from x0 to x1 (px along the actor), its ends at hand height, bowed by k (px down at the middle).
function ropeEl(X, x0, x1, handY) {
  const host = thing(X, "blank", "rope", x0, X.y, 0, 1);
  const n = Math.ceil((x1 - x0) / 5), segs = [];
  for (let i = 0; i <= n; i++) {
    const s = document.createElement("div"), t = i / n;
    s.dataset.look = "ropeseg";
    s.style.cssText = `position:absolute;left:${Math.round((x1 - x0) * t) - 3}px;top:${-handY - 2}px;width:6px;height:5px;background:#e3d3a8;border-top:1px solid #8a7040;border-bottom:2px solid #6f582e;box-sizing:border-box`;
    host.el.fl.appendChild(s);
    segs.push({ s, t });
  }
  return { host, segs };
}
// The rope turning: highest (top px over the hands) at the start of a turn, on the ground halfway through it.
const ropeAt = (phase, top, low) => (top + low) / 2 - ((low - top) / 2) * Math.cos(phase * 2 * Math.PI);
function turnRope(X, R, period, top, low, lean) {
  R.segs.forEach(({ s, t }) => {
    const b = 4 * t * (1 - t);
    const kf = Array.from({ length: 17 }, (_, i) => {
      const ph = i / 16, v = ropeAt(ph, top, low) * b;
      return { transform: `translate(${Math.round(lean * b)}px,${Math.round(v)}px)` };
    });
    X.run.fx(s, kf, { duration: period, iterations: Infinity });
  });
}
async function rope(X) {
  const { C, card, y, P, S, run } = X, w = card.width, n = skippersOn(w);
  const lx = card.l + 62, rx = card.r - 14;
  // the sea behind, then the turners, the skippers, the rope in front
  const sea = thing(X, "blank", "sea", card.l, y, 0, 1);
  if (!P.fog) {
    const sp = P.seaHigh ? S.seaHigh : S.sea, f = P.seaHigh ? 0 : P.snow ? 1 : 0;
    let html = "";
    for (let px2 = 0; px2 < w; px2 += sp.w) html += frameHtml(sp, f, px2, -sp.h, { style: `width:${Math.min(sp.w, w - px2)}px` });
    sea.el.fl.insertAdjacentHTML("beforeend", html);
    if (P.seaHigh) sea.el.fl.querySelectorAll("img").forEach((img) => endless(X, img, [{ transform: "translateX(0px)" }, { transform: `translateX(${-4 * sp.w}px)` }], { duration: 2400, easing: "steps(4)" }));
  }
  const turners = [dressed(X, "turner0", "turner", lx - 14, y, 1), dressed(X, "turner1", "turner", rx - 6, y, -1)];
  const inner = [lx + 14, rx - 34], slot = (inner[1] - inner[0]) / Math.max(1, n - 1);
  const names = [1, 0, 2, 3, 4, 5, 6, 7, 8].slice(0, n - 1);
  if (n - 1 > 3) names.splice(1, 1, 0);
  const jumpers = names.map((k, i) => {
    const a = dressed(X, `skip${k}`, "skipper", inner[0] + slot * (i + (i >= 2 ? 1 : 0)), y, i % 2 ? -1 : 1);
    return { a, k };
  });
  const girlSlot = inner[0] + slot * Math.min(2, names.length);
  const girl = dressed(X, "girl", "welly", card.l + 14, y, 1);
  const hand = 30, R = ropeEl(X, lx, rx - 20, hand); // from one turner's hand to the other's
  R.host.el.dataset.n = String(n);
  const list = [sea, ...turners, ...jumpers.map((j) => j.a), girl, R.host];
  pose(X, girl, "open", 1);
  [...jumpers.map((j) => j.a), ...turners].forEach((a) => breathing(X, a, 24));
  breathing(X, girl, 22);
  front(...turners); // their hands over the rope's ends
  await $(showAll(X, list));
  await $(C.wait(700));
  // the turning: a high slow bow; everybody inside jumps as it comes under
  const period = P.turn, top = Math.max(-(Math.min(78, y - KEEP.y - 10) - hand), -48), low = hand - 3;
  turnRope(X, R, period, top, low, P.storm ? -26 : P.wind ? -10 : 0);
  const t0 = performance.now();
  turners.forEach((a, i) => { C.cycle(a, 0, 4, period, a.d); void i; });
  const hop = (a, k, delay) => {
    const jp = poseIndex(a.who, k === 0 ? "hat" : "jump"), st = poseIndex(a.who, "stand");
    // the frame and the lift, both in step with the rope (in the air around the half turn)
    const img = a.strips[0], f = (i) => `translateX(${-i * a.w}px)`;
    a.walk.forEach((q) => q.cancel());
    a.walk = [X.run.fx(img, [{ transform: f(st), easing: "step-end" }, { transform: f(jp), offset: 0.3, easing: "step-end" }, { transform: f(st), offset: 0.74, easing: "step-end" }, { transform: f(st) }], { duration: period, iterations: Infinity, delay })];
    endless(X, a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(0px)", offset: 0.28 }, { transform: "translateY(-18px)", offset: 0.5 }, { transform: "translateY(0px)", offset: 0.72 }, { transform: "translateY(0px)" }], { duration: period, delay });
  };
  jumpers.forEach((j) => hop(j.a, j.k, 0));
  // the fan of drops at every turn in the rain: thrown off the rope as it is at its highest, up and away from the faces
  if (P.wet) run.later(period, function drops() {
    if (C.halted || C.done || run.dead) return;
    const lean = P.storm ? -26 : P.wind ? -10 : 0;
    for (let i = 0; i < 9; i++) {
      const t = 0.14 + i * 0.09, b = 4 * t * (1 - t);
      rise(run, run.stage, S.drop, lx + (rx - 20 - lx) * t + lean * b, y - hand + top * b - 2, { up: 20, ms: 800, hold: 0.7, dx: (i - 4) * 8, cls: "pk-drop" });
    }
    run.later(period, drops);
  });
  // the girl comes too late: hands open, she counts the turns with her head
  await $(C.wait(period * 3));
  for (let i = 0; i < 4; i++) {
    pose(X, girl, "nod", 1);
    if (!(await C.wait(period / 2))) return false;
    pose(X, girl, "open", 1);
    if (!(await C.wait(period / 2))) return false;
  }
  // and runs in at the right moment: as the rope is high
  const since = (performance.now() - t0) % period;
  await $(C.wait(period - since));
  await $(walk(X, girl, null, girlSlot, Math.max(60, (girlSlot - girl.x) / ((period * 0.3) / 1000)), "walk"));
  pose(X, girl, "stand", 1);
  const into = (performance.now() - t0) % period;
  hop(girl, 9, -into);
  R.host.el.dataset.in = "1";
  await $(C.wait(period * 6));
  list.forEach((a) => { a.walk.forEach((q) => q.pause()); });
  await clearAll(X, list);
  return true;
}

const SHOWS = { eggs, batter, bell, race, rope, toss, last };
async function pancakeDay(run, ctx) {
  if (!(await run.settle(1200))) return;
  const D = diaryOf(run, "pancakeDate"), cell = cellOf(ctx), i = D.st[cell] || 0, P = planOf(ctx, i), S = spritesFor(P);
  const cards = DECOR.forPass(run.owner);
  const st = stageOf(P.scene, cards);
  diaryMark(D, cell, i + 1);
  const card = st.card, y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  return castPass(run, { legs: card ? [cardLeg(card, 1, 14)] : null, speed: 60, cycle: 420 }, async (C) => {
    const X = { run, ctx, P, S, C, card, cards, y };
    await SHOWS[st.scene](X);
    return true;
  });
}

defineSeason({
  id: "pancake-day-gb",
  name: "Pancake Day",
  since: "0.3.4",
  version: 3,
  aka: ["Shrove Tuesday", "Pancake Tuesday"],
  cultures: ["uk"],
  date: DATE.westernEaster(-47),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: pancakeDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a runner with her pan", select: '[data-sf-actor="runner"]' },
  },
  internals: { ART, PK_PAL, SCENES, sceneOf, turnOf, planOf, stageOf, skippersOn, kitchenOn, person, PEOPLE, FAMILY, CAKE, sprites, spritesFor },
});
