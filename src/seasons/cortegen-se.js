// cortegen-se: Cortègen in Göteborg (30 April, Västergötland): engineering students roll over the cards on home-built machines: a blue coffee pot puffing rings, a rowing boat rowed through the air, and a pedal bathtub that lacks a screw
//
// The day told by the sun. small hours: dark (the workshop shut, the short
// builder in its lit window). dawn, morning: build (a wheel, a spanner, a
// screw left over). afternoon: parade (pot, boat, the tub stops, the screw
// goes in). dusk: parade and vote in turn (three yellow discs, a dog barks at
// the tub). night: home (the builders push the tub home, its pedaller asleep).
// Every float is the show's own invention: no real person, event, party,
// company or work, no drink, no letters. No umbrellas: in rain hoods under
// the caps; the tub's striped sunshade is part of the float.

// ---- art
const CG_PAL = {
  ...PAL, s: "#f2bf96", T: "#8f5634", m: "#8d3a32", M: "#e08a7c",
  W: "#f7f7f2", R: "#141218", // the cap: its white crown, its black band and peak
  B: "#3a62a6", A: "#2b4a83", // blue work coat
  H: "#b4461f", J: "#e9c766", K: "#241e1e", L: "#b4b8bf", N: "#70442a", // hair
  P: "#3f3d49", // trousers
  1: "#6f7f55", 2: "#b8586c", 3: "#d18a2b", 4: "#87705c", 5: "#53866a", 6: "#8c5b9c", 7: "#b4573c", 8: "#3f8b8e", // coats
  X: "#b98f27", x: "#8a6a18", // rain coat
  E: "#3b74c2", F: "#274f8c", G: "#8fbaf0", // enamel
  Q: "#b8854f", q: "#80552f", // wood
  I: "#a3aab4", V: "#59606b", // iron
  Y: "#ffd414", Z: "#d8483c", O: "#c7d1df", D: "#2b3348", h: "#ffe58a",
  C: "#b9ae9c", c: "#96897a", // the workshop wall
};
const SNOW_PAL = { ...PAL, n: "#bdd3f4" };

const disc = (g, cx, cy, r, ch) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) px(g, cx + x, cy + y, ch); };
const block = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
// a wheel: tyre, spokes, hub
const wheel = (g, cx, cy, r, turn = 0, tyre = "k") => {
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = Math.hypot(x, y);
    if (d > r + 0.4) continue;
    if (d >= r - 0.9) px(g, cx + x, cy + y, tyre);
    else if (d < 1) px(g, cx + x, cy + y, "V");
    else px(g, cx + x, cy + y, Math.abs(Math.sin(2 * Math.atan2(y, x) + turn)) < 0.45 ? "V" : "I");
  }
};

// ---- people (22 × 32, facing right; the shoes on row 31, an adult's cap
// from row 10; the rows above are for raised arms and what they hold)
const PW = 22, PH = 32;
const FRAMES = ["w0", "w1", "w2", "w3", "stand", "clapOut", "clapIn", "up", "high", "push", "push2", "bent", "pocket", "fanA", "fanB", "spanA", "spanB", "wheel", "fit", "point", "discLow", "discUp", "discBoth", "capTouch", "capUp", "call", "row0", "row1", "row2", "bail0", "bail1", "sleep", "sleep2", "peek", "screw", "bentScrew", "bow"];
const FR = Object.freeze(Object.fromEntries(FRAMES.map((n, i) => [n, i])));
const WALK = [[-3, 3], [-1, 1], [1, -1], [-1, 1]];
// per pose: the near (front) and the far hand, from the middle of the body
// (x forward) and the shoulder row (y down), each with its elbow
const ARMS = {
  stand: [[[4, 2], [4, 5]], [[-4, 2], [-4, 5]]],
  clapOut: [[[6, 1], [8, -1]], [[-1, 4], [2, -1]]],
  clapIn: [[[5, 2], [6, -1]], [[0, 4], [4, -1]]],
  up: [[[6, -3], [6, -10]], [[-6, -3], [-6, -10]]],
  high: [[[7, -1], [8, -6]], [[-4, 2], [-4, 5]]],
  push: [[[5, 2], [9, 1]], [[3, 3], [8, 2]]],
  push2: [[[5, 2], [9, 1]], [[3, 3], [8, 2]]],
  bent: [[[7, 4], [9, 7]], [[3, 5], [6, 8]]],
  pocket: [[[5, 2], [3, 5]], [[-4, 2], [-4, 5]]],
  fanA: [[[6, 2], [8, -2]], [[-4, 2], [-4, 5]]],
  fanB: [[[6, 2], [9, 1]], [[-4, 2], [-4, 5]]],
  span: [[[3, 3], [4, 4]], [[0, 3], [2, 4]]],
  wheel: [[[5, 3], [8, 2]], [[2, 4], [5, 3]]],
  point: [[[7, -2], [8, -12]], [[-4, 2], [-4, 5]]],
  discLow: [[[5, 3], [7, 4]], [[-4, 2], [-4, 5]]],
  discUp: [[[7, -1], [7, -5]], [[-4, 2], [-4, 5]]],
  discBoth: [[[6, -4], [3, -10]], [[-6, -4], [-2, -10]]],
  capTouch: [[[8, -1], [5, -6]], [[-4, 2], [-4, 5]]],
  capUp: [[[8, -3], [9, -9]], [[-4, 2], [-4, 5]]],
  call: [[[6, 2], [8, -3]], [[-2, 4], [3, 4]]],
  row0: [[[5, 1], [9, 1]], [[2, 2], [7, 2]]],
  row1: [[[3, 3], [6, 1]], [[0, 3], [5, 2]]],
  row2: [[[-1, 3], [3, 2]], [[-2, 4], [2, 3]]],
  bail0: [[[5, 3], [7, 6]], [[2, 4], [5, 6]]],
  bail1: [[[7, -1], [9, -5]], [[-4, 2], [-4, 5]]],
  sleep: [[[4, 3], [2, 2]], [[-3, 3], [0, 3]]],
  drive: [[[4, 2], [8, 3]], [[1, 3], [7, 2]]],
};
// o: coat, skin, hair, style, dy (shorter by), wide, cap, hood, coatless legs
function person(o, name) {
  const g = grid(PW, PH), [P, H, V] = pen(g), sk = o.skin || "s", c = o.coat, dy = o.dy || 0;
  const walk = name[0] === "w" && name.length === 2 ? +name[1] : -1;
  // (asleep, breathing out: the chest sinks in and the head nods lower)
  const asleep = name === "sleep" || name === "sleep2";
  const pose = walk >= 0 ? "stand" : name === "spanA" || name === "spanB" ? "span" : name === "fit" ? "bent" : name === "screw" ? "high" : name === "bentScrew" ? "bent" : name === "bow" ? "stand" : asleep ? "sleep" : name;
  const bend = name === "bent" || name === "fit" || name === "bentScrew" || name === "bail0" ? 1 : name === "bow" ? 2 : 0;
  const lean = name === "push" || name === "push2" ? 2 : name === "row0" ? (o.strong ? 3 : 2) : name === "row2" ? (o.strong ? -5 : -1) : 0;
  // (the strong one comes up off the seat at the end of his pull)
  const heave = o.strong && name === "row2" ? 2 : 0;
  const cx = 11, top = 10 + dy - heave, hip = 26 + Math.round(dy / 3), sh = top + 10;
  const hx = (bend ? 2 + bend : 0) + lean, hy = bend ? 1 + bend * 2 : name === "sleep" ? 1 : name === "sleep2" ? 2 : 0;
  const tx = (y) => Math.round((hx * (hip - y)) / Math.max(1, hip - top - 9)); // the lean of the body at row y
  const wide = o.wide || 0;
  // legs
  if (o.sit) { block(g, cx - 2, hip - 1, cx + 6, hip + 1, "P"); block(g, cx + 5, hip + 2, cx + 6, PH - 2, "P"); H(cx + 5, cx + 8, PH - 1, "k"); }
  else if (!o.nolegs) {
    const [a, b] = walk >= 0 ? WALK[walk] : name === "push" ? [3, -3] : [-1, 1];
    for (const [f, far] of [[b, true], [a, false]]) {
      const x0 = cx + (far ? 1 : -2);
      for (let y = hip; y < PH - 1; y++) H(x0 + Math.round((f * (y - hip)) / (PH - hip)), x0 + 1 + Math.round((f * (y - hip)) / (PH - hip)), y, "P");
      H(x0 + f, x0 + f + 2, PH - 1, "k");
    }
  }
  const R = ARMS[pose] || ARMS.stand;
  const sleeveEnd = o.hot ? 0.45 : 1;
  const arm = (i, extra) => {
    const sgn = i ? -1 : 1, [e, h] = R[i];
    const x0 = cx + sgn * (2 + wide) + tx(sh), y0 = sh + (bend ? bend : 0);
    const ex = cx + e[0] + tx(sh), ey = sh + e[1] + (bend ? bend : 0), x1 = cx + h[0] + tx(sh), y1 = sh + h[1] + (bend ? bend : 0);
    const ch = c === "B" ? "A" : c === "X" ? "x" : c;
    const seg = (ax, ay, bx, by, col) => { line(g, ax, ay, bx, by, col); const steep = Math.abs(by - ay) >= Math.abs(bx - ax); line(g, ax + (steep ? -sgn : 0), ay + (steep ? 0 : 1), bx + (steep ? -sgn : 0), by + (steep ? 0 : 1), col); };
    seg(x0, y0, ex, ey, ch);
    seg(ex, ey, x1, y1, sleeveEnd < 1 ? sk : ch);
    block(g, x1, y1, x1 + 1, y1 + 1, sk);
    if (o.smudge) P(x1 + (i ? 0 : 1), y1 + 1, "D");
    return [x1, y1];
  };
  // (the far arm behind the body, unless it reaches across it)
  const across = ["clapOut", "clapIn", "discBoth", "sleep", "row0", "row1", "row2", "wheel", "span", "push", "push2", "drive"].includes(pose);
  const far = across ? null : arm(1);
  // the coat
  for (let y = top + 9; y <= hip; y++) H(cx - 3 - wide + tx(y), cx + 3 + wide + tx(y), y, c);
  if (!o.nolegs && o.long) H(cx - 4 + tx(hip), cx + 4 + tx(hip), hip, c);
  if (name === "sleep") for (let y = sh - 1; y <= sh + 3; y++) H(cx - 5 - wide, cx + 5 + wide, y, c);
  if (c === "B") { P(cx + tx(sh + 2), sh + 2, "A"); P(cx + tx(sh + 4), sh + 4, "A"); if (o.spanner && !name.startsWith("span")) { V(cx + 2, hip - 3, hip - 2, "I"); P(cx + 1, hip - 4, "I"); P(cx + 3, hip - 4, "I"); } }
  const far2 = across ? arm(1) : far;
  // head
  const x0 = cx - 4 + hx - (asleep ? 1 : 0), y = top + 4 + hy;
  const hair = o.hair || "N";
  const flip = name === "peek";
  if (!flip) {
    if (o.hood) { block(g, x0 - 1, y - 2, x0, y + 5, c); H(x0, x0 + 7, y - 2, c); H(x0, x0 + 8, y - 1, c); V(x0 + 8, y, y + 1, c); }
    H(x0 + 1, x0 + 7, y, sk); H(x0 + 1, x0 + 7, y + 1, sk); H(x0 + 1, x0 + 8, y + 2, sk); H(x0 + 1, x0 + 7, y + 3, sk); H(x0 + 2, x0 + 6, y + 4, sk);
    if (!o.hood) { V(x0, y - 1, y + 2, hair); V(x0 + 1, y, y + 1, hair); }
    if (o.style === "long" && !o.hood) block(g, x0 - 1, y, x0, y + 6, hair);
    if (o.style === "curls" && !o.hood) for (const [a, b] of [[-1, 0], [-1, 2], [0, 3], [-1, 4], [1, -1], [0, 1]]) P(x0 + a, y + b, hair);
    // two eyes, a row of skin above them
    if (asleep) { H(x0 + 2, x0 + 3, y + 1, "k"); H(x0 + 5, x0 + 6, y + 1, "k"); }
    else { P(x0 + 3, y + 1, "k"); P(x0 + 6, y + 1, "k"); }
    if (o.style === "glasses") { for (const [a, b] of [[2, 1], [4, 1], [3, 2], [5, 1], [7, 1], [6, 2]]) P(x0 + a, y + b, "I"); }
    // the mouth, a small one
    const open = name === "call" || (o.strong && name === "row2");
    const mouth = sk === "T" ? "M" : "m";
    H(x0 + 4, x0 + 5, y + 3, mouth); if (open) H(x0 + 4, x0 + 5, y + 4, "k");
    if (o.style === "beard") { V(x0 + 1, y + 1, y + 4, "H"); H(x0 + 2, x0 + 3, y + 3, "H"); H(x0 + 6, x0 + 7, y + 3, "H"); H(x0 + 2, x0 + 7, y + 4, "H"); H(x0 + 3, x0 + 6, y + 5, "H"); }
    if (o.style === "moustache") H(x0 + 3, x0 + 6, y + 2, "L");
    // the cap (a low flat white crown, a thin black band, a long peak) or the hair
    const noCap = !o.cap || name === "capUp" || name === "bail0" || name === "bail1" || name === "fanA" || name === "fanB" || asleep;
    if (!noCap) { H(x0, x0 + 8, y - 3, "W"); H(x0 + 1, x0 + 7, y - 2, "W"); H(x0, x0 + 10, y - 1, "R"); }
    else if (!o.hood) { H(x0 + 2, x0 + 6, y - 2, hair); H(x0 + 1, x0 + 7, y - 1, hair); if (o.style === "curls") for (const a of [1, 3, 5, 7]) P(x0 + a, y - 3, hair); }
    if (o.style === "bun") { block(g, x0 - 2, y - 1, x0 - 1, y + 1, hair); }
  } else {
    // bent over the tub's side, the head hanging: chin up, the cap below
    for (let i = 0; i < 6; i++) H(12 + i, 17 + i, top + 9 + i, c);
    const a = 12, b = 24;
    H(a + 2, a + 6, b, sk); H(a + 1, a + 7, b + 1, sk); H(a + 1, a + 8, b + 2, sk); H(a + 1, a + 7, b + 3, sk); H(a + 1, a + 7, b + 4, sk);
    H(a + 4, a + 5, b + 1, "m"); P(a + 3, b + 3, "k"); P(a + 6, b + 3, "k");
    H(a, a + 9, b + 5, "R"); H(a + 1, a + 7, b + 6, "W"); H(a, a + 8, b + 7, "W");
    V(a, b + 1, b + 5, hair); V(a - 1, b + 3, b + 5, hair);
  }
  // (his teeth set as he pulls)
  if (heave) H(x0 + 3, x0 + 6, y + 3, "w");
  const near = arm(0);
  // what the hands hold
  const [nx, ny] = near;
  const cap = (ax, ay) => { H(ax - 4, ax + 3, ay - 1, "W"); H(ax - 3, ax + 2, ay, "W"); H(ax - 4, ax + 5, ay + 1, "R"); block(g, ax, ay + 2, ax + 1, ay + 2, sk); };
  if (name === "capUp" || name === "fanA" || name === "fanB" || name === "bail1") cap(nx, ny - 2);
  if (name === "bail0") cap(nx + 1, ny - 1);
  if (asleep && o.cap) cap(cx + 1, sh + 2);
  if (name === "spanA" || name === "spanB") {
    const up = name === "spanA" ? -1 : 1, tx = nx + 6, ty = ny + 3 * up;
    line(g, nx - 2, ny - up, tx - 1, ty, "O"); line(g, nx - 2, ny - up + 1, tx - 1, ty + 1, "I");
    V(tx - 1, ty - 2, ty + 2, "O"); P(tx, ty - 2, "O"); P(tx, ty + 2, "I");
  }
  if (o.disc && (name === "discLow" || name === "discUp" || name === "discBoth")) {
    const up = name !== "discLow", both = name === "discBoth", ax = both ? cx + 1 : up ? nx : nx + 2, ay = both ? ny - 4 : up ? ny - 5 : ny - 4;
    V(ax, ay, ny + 1, "q"); disc(g, ax, ay - 2, 3, "Y"); block(g, nx, ny, nx + 1, ny + 1, sk);
  }
  if (name === "screw" || name === "bentScrew") { const sx = nx + 1, sy = ny - (name === "screw" ? 6 : 0); H(sx - 1, sx + 2, sy, "I"); H(sx, sx + 1, sy + 1, "V"); V(sx, sy + 2, sy + 5, "I"); V(sx + 1, sy + 2, sy + 4, "V"); }
  if (name === "pocket" && o.spanner) { H(nx - 1, nx + 2, ny - 3, "I"); V(nx, ny - 2, ny - 1, "I"); }
  if (name === "wheel") wheel(g, nx + 4, ny, 4);
  if (name === "fit") wheel(g, FIT[0], FIT[1], 4);
  void far2;
  return out(g);
}
const FIT = [PW - 4, PH - 5]; // the wheel's hub in the "fit" frame
const WHO = {
  driver: { coat: "7", cap: true, hair: "K", style: "bun", sit: true },
  bigman: { coat: "5", cap: true, hair: "H", style: "beard", dy: -1, wide: 2, strong: true, nolegs: true },
  woman: { coat: "6", cap: true, hair: "K", skin: "T", style: "glasses", dy: 2, nolegs: true },
  thin: { coat: "8", cap: true, hair: "J", style: "curls", nolegs: true },
  thinUp: { coat: "8", cap: true, hair: "J", style: "curls" },
  tall: { coat: "B", cap: true, hair: "N", dy: -1, smudge: true, spanner: true },
  short: { coat: "B", cap: true, hair: "K", dy: 3, smudge: true, spanner: true },
  grandfather: { coat: "1", hair: "L", style: "moustache", disc: true, long: true },
  mother: { coat: "2", hair: "N", style: "long", disc: true, dy: 1, long: true },
  boy: { coat: "3", hair: "J", dy: 7, disc: true },
  man: { coat: "4", hair: "K", long: true },
};
// the variants a scene may ask for: rain coat with hood, rolled sleeves
const castArt = {};
for (const [k, o] of Object.entries(WHO)) {
  const variants = { "": {}, Rain: { coat: "X", hood: true }, Hot: { hot: true } };
  for (const [v, extra] of Object.entries(variants)) {
    const frames = FRAMES.map((n) => person({ ...o, ...extra }, n));
    castArt[`${k}${v}`] = { frames, pal: CG_PAL, ring: true };
  }
  castArt[`${k}Snow`] = { frames: snowTop(castArt[k].frames, { rel: true, thick: 2 }), pal: SNOW_PAL, ring: false };
}

// ---- the dog (18 × 13, facing right): stand, bark, lie, trot, trot
function dogRows(f) {
  const g = grid(18, 13), [P, H, V] = pen(g), lie = f === 2, dy = lie ? 3 : 0, up = f === 1 ? -1 : 0;
  block(g, 3, 6 + dy, 11, 8 + dy, "Q"); H(4, 10, 5 + dy, "Q");
  block(g, 11, 3 + dy + up, 14, 6 + dy + up, "Q"); H(14, 16, 5 + dy + up, "Q"); H(14, 16, 6 + dy + up, "w"); P(17, 5 + dy + up, "k");
  P(13, 4 + dy + up, "k"); V(11, 3 + dy + up, 6 + dy + up, "q"); V(10, 4 + dy + up, 6 + dy + up, "q"); P(15, 4 + dy + up, "k");
  if (f === 1) { H(14, 16, 7 + dy + up, "m"); H(14, 15, 8 + dy + up, "w"); }
  P(2, 5 + dy, "q"); P(1, 4 + dy, "q"); P(1, 3 + dy, "q");
  if (lie) { H(10, 15, 12, "w"); H(3, 8, 12, "q"); }
  else { const s = f === 3 ? 1 : f === 4 ? -1 : 0; for (const [x, d] of [[3, s], [5, -s], [9, s], [11, -s]]) { V(x, 9, 10, "Q"); V(x + d, 11, 12, "q"); } }
  return out(g);
}
const DOG = [0, 1, 2, 3, 4].map(dogRows);

// ---- the pot (grid 56 × 36, facing right, the ground under row 35): the
// seat and the steering wheel behind, the blue pot on a plank, four wheels
const POT = { w: 56, h: 36, seat: [8, 4], spout: [53, 8] };
function potRows(small, turn) {
  const g = grid(POT.w, POT.h), [P, H, V] = pen(g), t = small ? 13 : 7; // the pot's shoulder row
  // far wheels, behind
  wheel(g, 22, 31, 3, turn, "V"); wheel(g, 47, 31, 3, turn, "V");
  // handle at its back
  const hy = t + 3;
  block(g, 17, hy, 22, hy + 1, "F"); block(g, 17, hy, 18, hy + 9, "F"); block(g, 17, hy + 8, 22, hy + 9, "F");
  // the spout, curving forward and up
  for (let i = 0; i <= 10; i++) { const x = 41 + i, y = Math.round(22 - (small ? 0.5 : 1.1) * i - i * i * 0.025); block(g, x, y, x + 1, y + 3 - (i > 6 ? 1 : 0), i > 8 ? "G" : "E"); }
  // body: a fat enamel pot, a little narrower at the top
  for (let y = t; y <= 27; y++) {
    const k = (y - t) / (27 - t), half = Math.round(9 + 4 * Math.sin(k * Math.PI * 0.62));
    H(32 - half, 32 + half, y, "E"); P(32 - half, y, "F"); P(32 + half, y, "F"); P(32 + half - 1, y, "F");
    if (y > t + 1 && y < 25) { P(32 - half + 3, y, "G"); P(32 - half + 4, y, "G"); }
  }
  H(23, 41, t, "w"); H(24, 40, 27, "F");
  // lid and knob
  H(24, 40, t - 1, "F"); H(25, 39, t - 2, "E"); H(27, 37, t - 3, "E"); block(g, 30, t - 5, 34, t - 4, "k"); H(31, 33, t - 6, "k");
  // the plank, the seat and the column with its steering wheel
  block(g, 1, 28, 50, 29, "Q"); H(1, 50, 29, "q");
  block(g, 2, 25, 9, 27, "q"); V(2, 18, 27, "q"); V(3, 18, 27, "Q");
  line(g, 19, 27, 16, 21, "V"); line(g, 20, 27, 17, 21, "V");
  for (let a = 0; a < 360; a += 20) P(16 + Math.round(2 * Math.cos((a * Math.PI) / 180)), 20 + Math.round(4 * Math.sin((a * Math.PI) / 180)), "k");
  wheel(g, 9, 32, 3, turn); wheel(g, 43, 32, 3, turn);
  return out(g);
}
const POTS = [0, 1].map((small) => [0, 0.8].map((turn) => potRows(small, turn)));

// ---- the boat on its flat wagon (grid 74 × 36, facing right)
const BOAT = { w: 74, h: 36, man: 48, woman: 24, sitY: -8 };
function boatBack(wet) {
  const g = grid(BOAT.w, BOAT.h), [, H] = pen(g);
  // the far side of the hull, seen over the near one
  H(8, 66, 18, "q"); H(7, 67, 19, "q"); H(8, 66, 20, "q");
  if (wet) H(12, 62, 20, "v");
  return out(g);
}
function boatFront(turn, wet) {
  const g = grid(BOAT.w, BOAT.h), [P, H] = pen(g);
  wheel(g, 17, 31, 3, turn, "V"); wheel(g, 63, 31, 3, turn, "V");
  for (let y = 21; y <= 27; y++) {
    const k = y - 21, x0 = 4 + k + (k > 4 ? k - 4 : 0), x1 = 70 - k * 2;
    H(x0, x1, y, k === 0 ? "l" : k === 3 || k === 6 ? "q" : "Q");
  }
  for (let y = 17; y <= 20; y++) H(68 - (20 - y), 71 - Math.floor((20 - y) / 2), y, "Q"); // the bow rising
  H(4, 6, 20, "Q");
  // (water inside, standing over the near edge)
  if (wet) for (let x = 9; x <= 65; x++) { px(g, x, 20, "u"); if ((x + Math.round(turn * 4)) % 7 < 3) px(g, x, 19, x % 7 ? "u" : "w"); }
  block(g, 6, 28, 68, 29, "I"); H(6, 68, 29, "V");
  wheel(g, 13, 32, 3, turn); wheel(g, 59, 32, 3, turn);
  return out(g);
}
// The near oars, from the rowers' hands over the gunwale into the air.
const ROW_HAND = ["row0", "row1", "row2"].map((n) => ARMS[n][0][1]);
function oars(f, far, bail) {
  const g = grid(BOAT.w, BOAT.h), [, H] = pen(g);
  for (const [who, cx] of [["bigman", BOAT.man], ["woman", BOAT.woman]]) {
    const o = WHO[who], sh = 20 + (o.dy || 0) + BOAT.sitY, lean = f === 0 ? (o.strong ? 3 : 2) : f === 2 ? (o.strong ? -5 : -1) : 0;
    let [hx, hy] = [cx - ROW_HAND[f][0] - lean, sh + ROW_HAND[f][1] - (o.strong && f === 2 ? 2 : 0)];
    if (bail && who === "woman") [hx, hy] = [cx - 6, 20];
    const piv = [cx - 6 + (far ? 4 : 0), 21 - (far ? 3 : 0)];
    hx += far ? 3 : 0; hy -= far ? 3 : 0;
    const tip = [Math.round(piv[0] + (piv[0] - hx) * 2.6), Math.min(32 - (far ? 3 : 0), Math.round(piv[1] + (piv[1] - hy) * 1.9) + 1)];
    line(g, hx, hy + 1, piv[0], piv[1], far ? "q" : "l");
    line(g, piv[0], piv[1], tip[0], tip[1], far ? "q" : "l");
    line(g, piv[0], piv[1] + 1, tip[0], tip[1] + 1, "q");
    // the blade, clear of the hull's brown
    for (let k = -1; k <= 2; k++) { H(tip[0] - 3 + k, tip[0] + 2 + k, tip[1] + k, far ? "x" : "Z"); px(g, tip[0] + 2 + k, tip[1] + k, "w"); }
  }
  return out(g);
}

// ---- the bathtub on four pram wheels (grid 52 × 22; the rim on row 12)
const TUB = { w: 52, h: 22, sit: 19, shade: [-1, -11] };
// frames: 0-2 all wheels (nobody, pedalling a, b), 3-5 the front wheel off
function tubRows(off, feet) {
  const g = grid(TUB.w, TUB.h), [P, H, V] = pen(g);
  wheel(g, 14, 17, 3, 0, "V"); if (!off) wheel(g, 44, 17, 3, 0, "V");
  if (feet) {
    // his legs through the bottom, on the cranks
    const a = feet === 1 ? [[25, 20], [30, 18]] : [[25, 18], [30, 20]];
    for (const [x, y] of a) { line(g, 24, 17, x, y, "P"); line(g, 25, 17, x + 1, y, "P"); H(x, x + 3, y, "k"); }
  }
  wheel(g, 28, 19, 2, feet === 2 ? 1.4 : 0);
  // the white tub: a rolled rim, round ends
  H(2, 49, 11, "w"); H(2, 49, 12, "O");
  for (let y = 13; y <= 17; y++) { const k = Math.max(0, y - 14); H(4 + k, 47 - k, y, "w"); P(4 + k, y, "O"); P(47 - k, y, "O"); }
  H(8, 43, 17, "O");
  V(49, 8, 10, "I"); H(47, 49, 8, "I"); // the tap
  wheel(g, 10, 18, 3, feet === 2 ? 0.8 : 0);
  if (off) { block(g, 38, 18, 42, 21, "q"); H(38, 42, 18, "l"); H(43, 45, 18, "V"); }
  else wheel(g, 40, 18, 3, feet === 2 ? 0.8 : 0);
  return out(g);
}
const TUBS = [0, 1].flatMap((off) => [0, 1, 2].map((feet) => tubRows(off, feet)));
const HUB = [40, 18]; // the front wheel's place in the tub's grid
const LOOSE = (() => { const g = grid(9, 9); wheel(g, 4, 4, 3); return out(g); })();
// the striped sunshade at the tub's back end (34 × 26): up, leaning, folded
function shadeRows(f) {
  const g = grid(34, 26), [, H, V] = pen(g), lean = f === 1 ? 4 : 0;
  line(g, 6, 25, 6 + Math.round(lean / 2), 12, "I"); line(g, 7, 25, 7 + Math.round(lean / 2), 12, "V");
  if (f === 2) {
    for (let y = 3; y <= 17; y++) { const half = y < 13 ? Math.floor((y - 1) / 3) : y < 16 ? 16 - y : 0; for (let x = 6 - half; x <= 7 + half; x++) px(g, x, y, (x + 8) % 4 < 2 ? "Z" : "w"); }
    V(6, 1, 3, "I");
  } else {
    line(g, 6 + lean / 2, 12, 15 + lean, 4, "I");
    for (let y = 1; y <= 8; y++) {
      const half = Math.round(5 + 11 * Math.sqrt((y - 1) / 7)), mid = 17 + lean + (f === 1 ? Math.round((8 - y) / 2) : 0);
      for (let x = mid - half; x <= mid + half; x++) px(g, x, y, Math.floor((x - mid + 40) / 5) % 2 ? "Z" : "w");
    }
    for (let x = 2 + lean; x <= 32 + lean; x += 5) H(x, x + 1, 9, "Z");
  }
  return out(g);
}
const SHADE = [0, 1, 2].map(shadeRows);
const SHADOW = (() => { const g = grid(22, 3); hl(g, 3, 18, 0, "O"); hl(g, 0, 21, 1, "O"); hl(g, 3, 18, 2, "O"); return g.map((r) => r.join("")); })();

// ---- the workshop (46 × 34, or 36 × 34 on a small card). Frames: 0 shut,
// 1 lit, the head up, 2 lit, the head bent lower, 3 out, the head's outline
const SHOP_W = [36, 46];
function shopRows(big, f) {
  const W = SHOP_W[big], g = grid(W, 34), [P, H, V] = pen(g);
  const door = big ? [5, 22] : [3, 16], win = big ? [28, 41] : [20, 33];
  block(g, 1, 8, W - 2, 33, "C");
  for (let y = 12; y <= 33; y += 5) H(1, W - 2, y, "c");
  H(0, W - 1, 6, "d"); H(0, W - 1, 7, "d"); H(2, W - 3, 5, "d"); H(4, W - 5, 4, "d");
  block(g, door[0], 13, door[1], 33, "a"); block(g, door[0] + 1, 14, door[1] - 1, 33, "Q");
  const mid = (door[0] + door[1]) >> 1;
  V(mid, 14, 33, "a"); H(door[0] + 1, door[1] - 1, 18, "q"); H(door[0] + 1, door[1] - 1, 29, "q"); P(mid - 2, 24, "k"); P(mid + 2, 24, "k");
  if (f === 1 || f === 2) H(door[0], door[1], 33, "h");
  // tools hanging: a saw, a hammer, a spanner
  const x = win[0];
  H(x, x + 6, 10, "I"); H(x + 1, x + 6, 11, "I"); block(g, x + 7, 9, x + 8, 11, "q");
  H(x + 10, x + 13, 9, "V"); V(x + 11, 10, 13, "q");
  if (big) { V(25, 15, 23, "I"); H(24, 26, 14, "I"); P(25, 14, "C"); H(24, 26, 24, "I"); P(25, 24, "C"); }
  // the window and who is bent over something in it
  const glass = f === 3 ? "D" : f ? "h" : "g";
  block(g, win[0], 15, win[1], 29, "a"); block(g, win[0] + 1, 16, win[1] - 1, 28, glass);
  if (f) {
    const cx = win[0] + (big ? 3 : 2), y = f === 2 ? 20 : 18, o = f === 3;
    const row = (a, b, r, ch) => { if (o) { H(a, b, r, "K"); P(a, r, "L"); P(b, r, "L"); } else H(a, b, r, ch); };
    if (o) H(cx, cx + 8, y - 1, "L");
    row(cx, cx + 8, y, "W"); row(cx + 1, cx + 7, y + 1, "W"); row(cx, cx + 9, y + 2, "R");
    row(cx + 1, cx + 7, y + 3, "s"); row(cx + 1, cx + 7, y + 4, "s"); row(cx + 1, cx + 7, y + 5, "s"); row(cx + 2, cx + 6, y + 6, "s");
    if (!o) { P(cx + 3, y + 4, "k"); P(cx + 6, y + 4, "k"); H(cx + 4, cx + 5, y + 6, "m"); V(cx, y + 2, y + 5, "K"); }
    for (let r = y + 7; r <= 28; r++) row(cx - 1, cx + 8, r, "B");
    // what she is bent over, and her hand at it
    if (!o) { const hx = f === 2 ? cx + 6 : cx + 2; H(cx - 1, cx + 8, 28, "V"); H(cx, cx + 2, 27, "I"); H(hx, hx + 1, 26, "s"); H(hx, hx + 1, 27, "s"); }
  } else { line(g, win[0] + 2, 26, win[0] + 6, 18, "w"); }
  V(win[0] + ((win[1] - win[0]) >> 1) + (f ? 6 : 0), 16, 28, "a"); H(win[0], win[1], 29, "l");
  return out(g);
}
const SHOPS = [0, 1].map((big) => [0, 1, 2, 3].map((f) => shopRows(big, f)));
// a lamp on an arm that the tub's chain drives round (8 turns of it)
const LAMP = Array.from({ length: 8 }, (_, i) => {
  const g = grid(19, 19), a = (i * Math.PI) / 4, x = 9 + Math.round(6 * Math.cos(a)), y = 9 + Math.round(6 * Math.sin(a));
  line(g, 9, 9, x, y, "V"); disc(g, 9, 9, 1, "k"); disc(g, x, y, 2, "Y"); px(g, x, y - 2, "V"); px(g, x - 1, y - 2, "V"); px(g, x + 1, y - 2, "V");
  return out(g);
});
const pic = (rows) => { const g = grid(Math.max(...rows.map((r) => r.length)), rows.length); rows.forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, x, y, c))); return out(g); };
const SCREW = pic(["IIIII", ".IVI.", "..II.", "..VI.", "..II.", "..V.."]);
const ring = (w, h, t) => {
  const g = grid(w, h), rx = (w - 1) / 2, ry = (h - 1) / 2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = Math.hypot((x - rx) / rx, (y - ry) / ry); if (d <= 1.08 && d >= 1 - t) px(g, x, y, d > 1 - t / 2.6 || d < 1 - t / 1.5 ? "I" : "W"); }
  return g.map((r) => r.join(""));
};
const RING_PAL = { ...CG_PAL, I: "#8fa9c9" };
const MARK = pic(["Y...Y...Y", ".Y..Y..Y.", "..Y...Y..", ".........", "YY.....YY"]);
const SPLASH = pic(["..v....", "v...u..", "..u..v.", ".v.u...", "...v..u"]);
const TRACK = ["VVVVV...", "IIIII..."];

const A = (frames, o = {}) => ({ frames, pal: CG_PAL, ring: true, ...o });
const strip = (frames) => ({ frames, pal: SNOW_PAL, ring: false });
const ART = {
  ...castArt,
  dog: A(DOG), pot: A(POTS[0]), potSmall: A(POTS[1]), potSnow: strip(snowTop(POTS[0], { maxRow: 26, thick: 2 })), potSmallSnow: strip(snowTop(POTS[1], { maxRow: 26, thick: 2 })),
  boatBack: A([boatBack(false), boatBack(true)]), boat: A([boatFront(0, false), boatFront(0.8, false), boatFront(0, true), boatFront(0.8, true)]),
  oarsFar: A([0, 1, 2].map((f) => oars(f, true))), oars: A([...[0, 1, 2].map((f) => oars(f, false)), ...[0, 1, 2].map((f) => oars(f, false, true))]),
  oarSnow: strip(snowTop([0, 1, 2, 0, 1, 2].map((f, i) => oars(f, false, i > 2)), { maxRow: 34 })),
  tub: A(TUBS), tubSnow: strip(snowTop(TUBS, { maxRow: 14 })), loose: A([LOOSE]), shade: A(SHADE), shadeSnow: strip(snowTop(SHADE, { maxRow: 10 })), shadow: A([SHADOW], { ring: false }),
  shopSmall: A(SHOPS[0]), shop: A(SHOPS[1]), shopSmallSnow: strip(snowTop(SHOPS[0], { maxRow: 8 })), shopSnow: strip(snowTop(SHOPS[1], { maxRow: 8 })), lamp: A(LAMP), screw: A([SCREW]),
  ring: { frames: [ring(11, 8, 0.46)], pal: RING_PAL, ring: false }, ringBig: { frames: [ring(20, 14, 0.34)], pal: RING_PAL, ring: false },
  mark: A([MARK]), splash: A([SPLASH], { ring: false }), track: A([TRACK], { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
const SCENES = ["dark", "build", "parade", "vote", "home"];
// The scenes of this time of day, in the order they take turns.
function sceneOf(ctx) {
  const c = cell(ctx);
  return [["dark"], ["build"], ["build"], ["parade"], ["parade", "vote"], ["home"]][c];
}
function lookOf(ctx) {
  const fam = ctx.family, storm = fam === "storm", rain = fam === "rain" || storm, hot = !rain && ctx.temperature >= 25, wind = windOf(ctx) >= 2;
  return {
    rain, storm, hot, wind, snow: fam === "snow", fog: fam === "fog", freezing: ctx.band === "freezing",
    pace: storm ? 1.3 : 1, shade: storm ? 2 : wind ? 1 : 0, bigRings: ctx.band === "freezing",
    drift: wind ? 170 : 0, umbrella: false,
  };
}
// The sheet of a figure: rain (the thin one stays dry unless it storms) or rolled sleeves.
const sheetOf = (who, L) => (L.rain && !(who.startsWith("thin") && !L.storm) ? `${who}Rain` : L.hot ? `${who}Hot` : who);
// The parade's card (the widest with room), who stands where, and the layout.
function stageOf(all) {
  // (the widest, of those a card with nothing written above it first)
  const fit = all.filter((c) => c.width >= 200 && c.room >= 64);
  const main = blankFirst(fit.sort((a, b) => (b.width >= 260) - (a.width >= 260) || b.width - a.width || b.top - a.top), { w: 260, up: 60 })[0] || null;
  if (!main) return { main: null, others: [], layout: "none" };
  const others = all.filter((c) => c.el !== main.el && c.width >= 80 && c.room >= 56).sort((a, b) => b.width - a.width);
  return { main, others, layout: main.width >= 260 ? "full" : "single", small: main.room < 72 };
}
// How fast something goes dist px in about secs: the speed grows with the length.
const POT_ACTOR = { name: "pot" };
const paceOf = (dist, secs, slow = 1) => Math.max(30, dist / secs) / slow;
const WATCHERS = { full: ["grandfather", "mother", "boy", "man"], single: ["grandfather", "boy"] };

// ---- the cast on the stage
const groundOf = (c) => (c ? c.top - (c.cap ? 2 : 0) : innerHeight - 2);
const clamp01 = (v) => Math.max(0, Math.min(1, v));
// an actor, unseen until it is faded or moved in
function add(X, C, key, name, z = 2, o = {}) {
  const a = C.actor(X.S[key], name, o);
  a.el.style.opacity = "0";
  a.el.style.zIndex = z;
  return a;
}
function figure(X, C, who, name, z = 3) {
  const { run, S, L } = X;
  const a = C.actor(S[sheetOf(who, L)], name, { speed: 40, cycle: 520, dress: (el) => LOOKS.dress(run, el, X.look, { umbrella: null, strips: { snow: S[`${who}Snow`] }, sweat: false }) });
  a.el.style.opacity = "0";
  a.el.style.zIndex = z;
  a.stand = FR.stand;
  a.who = who;
  if (L.freezing) follow(run, a.el, breather(run, [10, a.h - 2 * (PH - 18 - (WHO[who].dy || 0))], { every: 1200, puff: { n: 9, spread: 11, ms: 800, colour: "#a9c3e6" } })).catch(() => {});
  return a;
}
const fade = (C, a, to, ms = 500) => {
  const from = +a.el.style.opacity || 0;
  return C.move(a.el, [{ opacity: from }, { opacity: to }], ms).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; });
};
const show = (C, a, x, y, frame, d = 1, ms = 600) => { C.place(a, x, y, d); C.pose(a, frame, d); return fade(C, a, 1, ms); };
// Keyframes of actor a from a function of the time: at(t) → { x, y, o }.
function moveBy(C, a, secs, at, step = 0.1) {
  const n = Math.max(2, Math.ceil(secs / step)), kf = [];
  for (let k = 0; k <= n; k++) { const q = at((secs * k) / n); kf.push({ ...C.at(a, q.x, q.y), opacity: Math.round(clamp01(q.o === undefined ? 1 : q.o) * 100) / 100, offset: k / n }); }
  const last = at(secs);
  return C.move(a.el, kf, secs * 1000).then((ok) => { if (ok) { a.x = last.x; a.y = last.y; a.el.style.opacity = String(clamp01(last.o === undefined ? 1 : last.o)); } return ok; });
}
const walkTo = async (C, a, x, face, speed = 40) => {
  if (Math.abs(x - a.x) > 1) { C.pose(a, -1, x > a.x ? 1 : -1); await $(C.walk(a, null, x, speed)); }
  C.pose(a, a.stand, face || a.d);
  return true;
};

// A float: a picture and its parts, placed by their left edge in the float's
// grid; `lift` rows of a part's foot above the ground.
function rig(C, w, parts) {
  return {
    w: w * 2, x: 0, d: 1, parts,
    xy(p, x, y, d = this.d) {
      const gx = p.gx + p.gw / 2;
      return { x: x + (d > 0 ? gx : w - gx) * 2, y: y - (p.lift || 0) * 2 };
    },
    put(x, y, d = 1) { this.x = x; this.y = y; this.d = d; for (const p of parts) { const q = this.xy(p, x, y, d); C.place(p.a, q.x, q.y, d); if (p.f != null) C.pose(p.a, p.f, p.back ? -d : d); } },
    fade(to, ms) { return Promise.all(parts.filter((p) => !p.hidden).map((p) => fade(C, p.a, to, ms))).then((r) => r.every(Boolean)); },
    // move to x in secs; alpha(mid) → the opacity at that middle; surge: px
    move(to, secs, alpha, surge = 0) {
      const from = this.x, y = this.y, xt = (t) => from + ((to - from) * t) / secs + surge * Math.sin((t * Math.PI * 2) / 1.2);
      const res = Promise.all(parts.map((p) => {
        const was = +p.a.el.style.opacity || 0;
        return moveBy(C, p.a, secs, (t) => { const q = this.xy(p, xt(t), y); return { x: q.x, y: q.y, o: p.hidden ? 0 : alpha ? alpha(xt(t) + w) : was }; });
      }));
      this.x = to;
      return res.then((r) => r.every(Boolean));
    },
  };
}
const part = (X, C, key, name, gx, gw, o = {}) => ({ a: o.who ? figure(X, C, o.who, name, o.z) : add(X, C, key, name, o.z), gx, gw, ...o });
const wearSnow = (X, C, p, key) => { if (X.L.snow) C.wear(p.a, X.S[key], "snow"); return p; };

function potRig(X, C, small) {
  const pot = wearSnow(X, C, part(X, C, small ? "potSmall" : "pot", POT_ACTOR.name, 0, POT.w, { z: 2, f: 0 }), small ? "potSmallSnow" : "potSnow");
  const driver = part(X, C, null, "driver", -3, PW, { who: "driver", z: 3, lift: 8, f: FR.stand });
  const R = rig(C, POT.w, [pot, driver]);
  R.pot = pot; R.driver = driver; R.small = small;
  return R;
}
function boatRig(X, C) {
  const wet = X.L.rain ? 2 : 0;
  const back = part(X, C, "boatBack", "boat-back", 0, BOAT.w, { z: 1, f: wet ? 1 : 0 });
  const far = part(X, C, "oarsFar", "oars-far", 0, BOAT.w, { z: 1, f: 0 });
  const rower = (who, name, cx) => part(X, C, null, name, cx - PW / 2, PW, { who, z: 2, lift: -BOAT.sitY, f: FR.row1, back: true });
  const man = rower("bigman", "bigman", BOAT.man), woman = rower("woman", "smallwoman", BOAT.woman);
  // (bent over to bail, she is raised so that her face stays over the edge)
  if (X.L.storm) woman.lift += 2;
  const hull = part(X, C, "boat", "boat", 0, BOAT.w, { z: 3, f: wet });
  const near = wearSnow(X, C, part(X, C, "oars", "oars", 0, BOAT.w, { z: 3, f: 0 }), "oarSnow");
  const R = rig(C, BOAT.w, [back, far, man, woman, hull, near]);
  R.hull = hull; R.man = man; R.woman = woman; R.near = near; R.far = far; R.wet = wet;
  return R;
}
// Row: stroke after stroke while on() holds; in a storm she bails.
function row(X, C, B, on) {
  const bail = X.L.storm, seq = [0, 1, 2, 1];
  (async () => {
    for (let i = 0; on(); i++) {
      const f = seq[i % 4];
      C.pose(B.man.a, FR[`row${f}`], -B.d);
      C.pose(B.woman.a, bail ? (i % 4 < 2 ? FR.bail0 : FR.bail1) : i % 4 === 0 ? FR.call : FR[`row${f}`], -B.d);
      C.pose(B.near.a, bail ? f + 3 : f, B.d);
      C.pose(B.far.a, f, B.d);
      C.pose(B.hull.a, B.wet + (i % 2), B.d);
      if (i % 4 === 0 && shown(B.woman.a.el)) mark(X, B.woman.a, bail ? "splash" : "mark", -20, 4);
      if (bail && i % 4 === 2 && shown(B.woman.a.el)) mark(X, B.woman.a, "splash", -22, 8);
      if (!(await C.wait(300 * X.L.pace))) return;
    }
  })().catch(() => {});
}
function tubRig(X, C, o = {}) {
  const sh = part(X, C, "shade", "sunshade", TUB.shade[0], 34, { z: 1, lift: TUB.h - 26 - TUB.shade[1], f: o.folded ? 2 : X.L.shade });
  if (X.L.snow) C.wear(sh.a, X.S.shadeSnow, "snow");
  const man = part(X, C, null, "thinman", 20 - PW / 2, PW, { who: "thin", z: 2, lift: TUB.h - 21, f: FR.stand });
  const tub = wearSnow(X, C, part(X, C, "tub", "tub", 0, TUB.w, { z: 3, f: (o.off ? 3 : 0) + (o.empty ? 0 : 1) }), "tubSnow");
  const R = rig(C, TUB.w, o.empty ? [sh, tub] : [sh, man, tub]);
  R.shade = sh; R.tub = tub; R.man = { ...man };
  if (o.empty) { R.man = man; man.hidden = true; }
  return R;
}
// The pedals go round while on() holds.
function pedal(X, C, T, on, ms = 160, off = () => false) {
  (async () => {
    for (let i = 0; on(); i++) {
      C.pose(T.tub.a, (off() ? 3 : 0) + 1 + (i % 2), T.d);
      if (!(await C.wait(ms))) return;
    }
  })().catch(() => {});
}
function mark(X, a, key, dx, dy) {
  const q = actorAt(a.el);
  if (q) rise(X.run, X.run.stage, X.S[key], q.x + q.d * dx - X.S[key].w / 2, q.top + 2 * (PH - 26) + dy, { up: 14, ms: 800 });
}
// The pot's white rings, out of the spout and up.
function rings(X, C, P, on) {
  const { L, S } = X, sp = L.bigRings ? S.ringBig : S.ring;
  const one_ = () => {
    const q = actorAt(P.pot.a.el);
    if (!q || !shown(P.pot.a.el)) return;
    const from = onActor(q, [(POT.spout[0] + 1) * 2, (POT.spout[1] + (P.small ? 5 : 0)) * 2]);
    C.toss(sp, 0, from, { x: from.x + (L.drift ? L.drift : -6), y: from.y - (L.drift ? 8 : 34) }, L.drift ? 4 : 0, 1500, { mid: true, attrs: `data-ring="${L.bigRings ? "big" : "small"}" data-drift="${L.drift}"` }).catch(() => {});
  };
  (async () => { while (on()) { one_(); if (!(await C.wait(850))) return; } })().catch(() => {});
  return one_;
}
// Wheel tracks in the snow, left behind on the card's top.
function tracks(X, R, c, on) {
  if (!X.L.snow) return;
  // (one dash to a place, however many wheels go over it)
  const laid = (X.laid = X.laid || new Set());
  (async () => {
    while (on()) {
      // (where the float is; always on the card's top, whoever sits on it)
      const w = R.parts[R.parts.length - 1].a.el, q = actorAt(w), at = q && Math.round(q.x / 16);
      if (q && shown(w) && q.x > c.l + 20 && q.x < c.r - 20 && !laid.has(at)) {
        laid.add(at);
        const e = X.extra(frameEl(X.S.track, 0, at * 16 - 8, groundOf(c) - 3, { attrs: "data-track" }));
        X.run.fx(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      }
      if (!(await X.run.sleep(120))) return;
    }
  })().catch(() => {});
}

// ---- who watches: pairs at the ends of other cards, off the way
function watchers(X, C, st) {
  const names = WATCHERS[st.layout], W = {}, m = st.main, o = st.others;
  for (const n of names) W[n] = figure(X, C, n, n, 4);
  if (names.includes("man")) W.dog = add(X, C, "dog", "dog", 4);
  const at = (a, x, c, d) => { C.place(a, x, groundOf(c), d); C.pose(a, a === W.dog ? 0 : FR.stand, d); };
  if (o.length) {
    // the first pair at the far end of one card, the second at the near end of another
    const c1 = o[0], c2 = o[1] || o[0];
    const pair1 = names.length > 2 ? ["grandfather", "mother"] : names;
    const d1 = c1.left + c1.width / 2 > m.left + m.width / 2 ? -1 : 1;
    pair1.forEach((n, i) => at(W[n], c1.r - 18 - (pair1.length - 1 - i) * 30, c1, d1));
    if (names.length > 2) {
      // (on one other card: at its other end)
      const l = o[1] ? c2.l : c1.l;
      at(W.boy, l + 16, c2, 1); at(W.man, l + 44, c2, 1); at(W.dog, l + 72, c2, 1);
    }
  } else {
    names.forEach((n, i) => at(W[n], m.r - 16 - i * 24, m, -1));
  }
  W.all = Object.values(W);
  W.people = W.all.filter((a) => a !== W.dog);
  return W;
}
const look = (C, W, d) => W.people.forEach((a) => C.pose(a, a.stand, d));
async function clap(X, C, W, times, loud) {
  for (let i = 0; i < times; i++) {
    for (const a of W.people) C.pose(a, loud && i % 4 === 2 ? FR.up : i % 2 ? FR.clapIn : FR.clapOut, a.d);
    if (i % 2) for (const a of loud ? W.people : W.people.slice(0, 2)) mark(X, a, "mark", 10, 6);
    await $(C.wait(240));
  }
  for (const a of W.people) C.pose(a, a.stand, a.d);
  return true;
}
async function fans(X, C, list, ms) {
  for (let t = 0; t < ms; t += 300) {
    for (const a of list) C.pose(a, (t / 300) % 2 ? FR.fanA : FR.fanB, a.d);
    await $(C.wait(300));
  }
  for (const a of list) C.pose(a, FR.stand, a.d);
  return true;
}

// ---- parade
async function parade(X, C, st) {
  const { L } = X, c = st.main, y = groundOf(c), full = st.layout === "full";
  const W = watchers(X, C, st);
  const P = potRig(X, C, st.small), B = full ? boatRig(X, C) : null, T = tubRig(X, C);
  await $(Promise.all(W.all.map((a) => fade(C, a, 1, 700))));
  // beat 1 and 2: the pot, three body widths behind it the boat
  const gap = 72, len = full ? P.w + gap + B.w : P.w;
  const alpha = (mid) => Math.min((mid - c.l) / (L.fog ? 110 : 24), (c.r - mid) / 24) + 0.15;
  const dist = c.width + len, v = paceOf(dist, full ? 14 : 9, L.pace), secs = dist / v;
  let going = true;
  const x0 = c.l - P.w / 2;
  P.put(x0, y, 1);
  if (B) B.put(x0 - gap - B.w, y, 1);
  if (L.fog || !L.drift) {
    // two white rings come round the edge first
    for (let i = 0; i < 2; i++) {
      const from = { x: c.l + 8 + i * 22, y: y - 40 };
      C.toss(L.bigRings ? X.S.ringBig : X.S.ring, 0, from, { x: from.x + 26, y: from.y - 26 }, 4, 1600, { mid: true, attrs: 'data-ring="first"' }).catch(() => {});
      await $(C.wait(600));
    }
    if (L.fog) await $(C.wait(900));
  }
  rings(X, C, P, () => going);
  if (B) { row(X, C, B, () => going); tracks(X, B, c, () => going); }
  tracks(X, P, c, () => going);
  await $(Promise.all([
    P.move(x0 + dist, secs, alpha),
    B && B.move(x0 - gap - B.w + dist, secs, alpha, L.storm ? 2 : 5),
    (async () => {
      // they clap for the pot and the boat
      await $(C.wait(secs * 450));
      await clap(X, C, W, 4, false);
      return true;
    })(),
  ]));
  going = false;
  // beat 3: a gap. They look down the road, and at each other; the dog lies down.
  look(C, W, -1);
  if (W.dog) C.pose(W.dog, 0, -1);
  await $(C.wait(1600));
  W.people.forEach((a, i) => C.pose(a, a.stand, i % 2 ? -1 : 1));
  if (W.dog) C.pose(W.dog, 2, W.dog.d);
  await $(C.wait(1800));
  look(C, W, -1);
  // beat 4: the tub, pedalled for dear life, stops in the middle
  const mid = Math.round(c.l + c.width / 2 - T.w / 2), from = c.l - T.w / 2;
  T.put(from, y, 1);
  const man = T.man.a, run_ = { on: true };
  C.pose(man, L.rain && !L.storm ? FR.point : FR.row1, 1);
  pedal(X, C, T, () => run_.on, 110);
  tracks(X, T, c, () => run_.on);
  const inSecs = (mid - from) / paceOf(mid - from, 6, L.pace);
  await $(T.move(mid, inSecs, alpha));
  run_.on = false;
  const slow = { on: true };
  pedal(X, C, T, () => slow.on, 380);
  C.pose(man, FR.stand, 1);
  const shade = [];
  if (L.hot && W.dog) {
    // too warm: the dog trots over and lies in the shade of the sunshade
    const d = W.dog, home = { x: d.x, y: d.y }, sx = mid - 14;
    const s = add(X, C, "shadow", "shadow", 0);
    shade.push(s, home);
    C.pose(d, 3, sx > d.x ? 1 : -1);
    await $(C.jump(d, sx, y, 30, 3, 900));
    C.pose(d, 2, 1);
    await $(show(C, s, sx, y + 2, 0, 1, 300));
  }
  await $(C.wait(1500));
  slow.on = false;
  C.pose(T.tub.a, 1, 1);
  // he looks under it, between his feet
  man.el.style.zIndex = 5;
  C.pose(man, FR.peek, 1);
  await $(C.wait(3200));
  C.pose(man, FR.stand, 1);
  man.el.style.zIndex = 2;
  if (shade.length) {
    const [s, home] = shade;
    fade(C, s, 0, 300).catch(() => {});
    C.pose(W.dog, 3, home.x > W.dog.x ? 1 : -1);
    await $(C.jump(W.dog, home.x, home.y, 30, 3, 900));
    C.pose(W.dog, 0, 1);
  }
  // beat 5: the builders run in from the card's end, one screw, and they push
  const tall = figure(X, C, "tall", "builder-tall", 4), short = figure(X, C, "short", "builder-short", 4);
  const tallAt = Math.max(c.l + 14, mid - 14), shortAt = mid + HUB[0] * 2 - 14;
  C.place(short, c.l + 14, y, 1); C.pose(short, FR.stand, 1);
  C.place(tall, c.l + 14, y, 1); C.pose(tall, FR.stand, 1);
  await $(fade(C, short, 1, 300));
  await $(walkTo(C, short, shortAt, 1, Math.max(95, (shortAt - c.l) / 2.2)));
  const tallRun = (async () => { await $(fade(C, tall, 1, 300)); await $(walkTo(C, tall, tallAt, 1, Math.max(95, (tallAt - c.l) / 2.2))); return true; })();
  C.pose(short, FR.pocket, 1);
  await $(C.wait(500));
  C.pose(short, FR.screw, 1);
  await $(C.wait(1100));
  C.pose(short, FR.bentScrew, 1);
  await $(C.wait(700));
  for (let i = 0; i < 4; i++) { C.pose(short, i % 2 ? FR.spanB : FR.spanA, 1); if (i % 2) mark(X, short, "mark", 18, 18); await $(C.wait(320)); }
  await $(tallRun);
  // the tall one goes round to the front, hands on it; the short one takes the back
  const rear = tall.x, push = L.wind ? 16 : 34, lead = push + (L.wind ? 26 : 0);
  const front = Math.min(mid + T.w - 4, c.r - 46 - lead);
  await $(Promise.all([walkTo(C, tall, front, 1, 90), (async () => { await $(C.wait(700)); return walkTo(C, short, rear, 1, 60); })()]));
  C.pose(short, FR.push, 1); C.pose(tall, FR.push, -1);
  const roll = { on: true };
  pedal(X, C, T, () => roll.on, 130);
  C.pose(man, FR.row1, 1);
  // (with the wind behind it, it runs away from them)
  const pushSecs = 2.6 * L.pace;
  // (they step on as they push)
  const pushing = (a, d) => C.pose(a, { from: FR.push, n: 2, ms: 360 }, d);
  pushing(short, 1); pushing(tall, -1);
  await $(Promise.all([
    T.move(mid + lead, pushSecs),
    C.move(tall.el, [C.at(tall, tall.x, y), C.at(tall, tall.x + lead, y)], pushSecs * 1000),
    C.move(short.el, [C.at(short, short.x, y), C.at(short, short.x + push, y)], pushSecs * 1000),
  ]));
  tall.x += lead; short.x += push;
  roll.on = false;
  C.pose(T.tub.a, 1, 1);
  C.pose(tall, FR.stand, -1); C.pose(short, FR.stand, 1);
  // all clap, louder than for the others; he lifts his cap to them
  const clapping = clap(X, C, W, 12, true);
  // (she gets out of its way)
  await $(walkTo(C, tall, Math.max(c.l + 14, short.x - 40), -1, 110));
  C.pose(tall, FR.stand, 1);
  C.pose(man, FR.capTouch, 1);
  await $(C.wait(350));
  C.pose(man, FR.capUp, 1);
  if (L.hot) { await $(fans(X, C, [tall, short], 1500)); } else await $(C.wait(1500));
  C.pose(man, FR.capTouch, 1);
  await $(C.wait(350));
  C.pose(man, FR.row1, 1);
  await $(clapping);
  // off he goes, too late for the bend, round it all the same
  const last = { on: true };
  pedal(X, C, T, () => last.on, 90);
  tracks(X, T, c, () => last.on);
  const end = c.r - T.w / 2 - 10, outSecs = Math.max(1.2, (end - T.x) / paceOf(end - T.x, 4, L.pace));
  await $(T.move(end, outSecs));
  // the swing round the bend: the whole float tips and goes on round
  const over = 34;
  for (const p of T.parts) p.a.el.dataset.sfReach = "16";
  await $(Promise.all(T.parts.map((p) => moveBy(C, p.a, 1.3, (t) => {
    const k = t / 1.3, q = T.xy(p, end + over * k, y);
    return { x: q.x, y: q.y - Math.round(Math.sin(k * Math.PI) * (p.a === man ? 14 : 8)), o: (1 - k) * 2 };
  }))));
  last.on = false;
  // the builders walk back the way they came
  await $(Promise.all([tall, short].map(async (a, i) => {
    await $(C.wait(i * 500));
    await walkTo(C, a, c.l + 14, -1, Math.max(60, (a.x - c.l) / 3.5));
    return fade(C, a, 0, 400);
  })));
  await $(Promise.all(W.all.map((a) => fade(C, a, 0, 600))));
}

// ---- the workshop's two scenes and the way home
function shopAt(X, C, c, side) {
  const big = c.width >= 260 ? 1 : 0, w = SHOP_W[big] * 2, x = side > 0 ? c.l + 2 : c.r - w - 2;
  const a = add(X, C, big ? "shop" : "shopSmall", "workshop", 0);
  C.place(a, x + w / 2, groundOf(c), 1);
  C.pose(a, 0, 1);
  if (X.L.snow) C.wear(a, big ? X.S.shopSnow : X.S.shopSmallSnow, "snow");
  return { a, big, x, w, frame: (f) => C.pose(a, f, 1) };
}
async function dark(X, C, st) {
  const c = st.main, y = groundOf(c), H = shopAt(X, C, c, 1);
  const winX = H.x + (H.big ? 35 : 27) * 2;
  const clink = async (key) => {
    const e = X.S[key];
    rise(X.run, X.run.stage, e, winX - e.w / 2 + 6, y - 72, { up: 18, ms: 900 });
  };
  H.a.el.dataset.scene = "dark";
  H.frame(1);
  await $(fade(C, H.a, 1, 900));
  for (let i = 0; i < 2; i++) { H.frame(2); await $(C.wait(700)); H.frame(1); await $(C.wait(700)); }
  await clink("mark");
  await $(C.wait(2400));
  H.frame(2);
  await $(C.wait(800));
  // a bigger clink
  await clink("mark"); rise(X.run, X.run.stage, X.S.mark, winX - 24, y - 84, { up: 18, ms: 900 }); rise(X.run, X.run.stage, X.S.mark, winX + 12, y - 80, { up: 18, ms: 900 });
  H.frame(1);
  await $(C.wait(2000));
  H.frame(3);
  await $(C.wait(3200));
  H.frame(1);
  for (let i = 0; i < 2; i++) { await $(C.wait(800)); H.frame(2); await $(C.wait(800)); H.frame(1); }
  await $(fade(C, H.a, 0, 900));
}
async function build(X, C, st) {
  const { L, S } = X, c = st.main, y = groundOf(c), H = shopAt(X, C, c, 1);
  const T = tubRig(X, C, { off: true, empty: true, folded: true }), tx = H.x + (H.big ? 58 : 36);
  T.put(tx, y, 1);
  C.pose(T.tub.a, 3, 1);
  const lamp = add(X, C, "lamp", "lamp", 1);
  C.place(lamp, H.x + 16, y - 50, 1);
  C.pose(lamp, 2, 1);
  const hub = tx + HUB[0] * 2;
  const tall = figure(X, C, "tall", "builder-tall", 4), short = figure(X, C, "short", "builder-short", 5), man = figure(X, C, "thinUp", "thinman", 2);
  // where she stands so that the wheel in her hands sits on the hub (she looks left)
  const tallX = hub + (FIT[0] - PW / 2) * 2, shortX = hub - 22;
  const far = Math.min(c.r - 16, tallX + 34);
  await $(Promise.all([fade(C, H.a, 1, 700), T.fade(1, 700), fade(C, lamp, 1, 700)]));
  C.place(tall, far, y, -1); C.pose(tall, FR.wheel, -1);
  C.place(short, Math.max(c.l + 14, shortX - 60), y, 1); C.pose(short, FR.stand, 1);
  await $(Promise.all([fade(C, tall, 1, 500), fade(C, short, 1, 500)]));
  // one holds the wheel, the other turns the spanner
  await $(C.move(tall.el, [C.at(tall, far, y), C.at(tall, tallX, y)], 1200));
  tall.x = tallX;
  C.pose(tall, FR.fit, -1);
  await $(walkTo(C, short, shortX, 1, 50));
  for (let i = 0; i < 6; i++) { C.pose(short, i % 2 ? FR.spanB : FR.spanA, 1); if (i % 2) mark(X, short, "mark", 16, 20); await $(C.wait(420)); }
  // the wheel is on: the tub's own, in the same place
  C.pose(T.tub.a, 0, 1);
  C.pose(tall, FR.bent, -1);
  C.pose(short, FR.stand, 1);
  const screw = add(X, C, "screw", "screw", 6);
  const sx = tx + T.w + 18; // in front of the tub, where nothing stands
  // they step back; one screw is left on the ground
  await $(show(C, screw, sx, y, 0, 1, 250));
  C.pose(tall, FR.stand, -1);
  await $(Promise.all([walkTo(C, tall, Math.min(c.r - 16, sx + 34), -1, 30), walkTo(C, short, tx + 6, 1, 45)]));
  // the thin one climbs in and pedals: the tub stays, the lamp goes round
  const sit = T.xy(T.man, tx, y, 1);
  C.place(man, c.r - 16, y, -1); C.pose(man, FR.stand, -1);
  await $(fade(C, man, 1, 400));
  await $(walkTo(C, man, Math.min(c.r - 16, tx + TUB.w * 2 + 6), -1, 70));
  C.pose(man, FR.up, 1);
  await $(C.jump(man, sit.x, sit.y, 26, FR.up, 800));
  C.swap(man, S[sheetOf("thin", L)]);
  C.pose(man, L.rain && !L.storm ? FR.point : FR.row1, 1);
  const pedals = async (ms) => {
    let on = true;
    pedal(X, C, T, () => on, 110);
    C.cycle(lamp, 0, 8, 800, 1);
    await $(C.wait(ms));
    on = false;
    return true;
  };
  await $(pedals(2400));
  C.pose(T.tub.a, 1, 1);
  C.pose(lamp, 2, 1);
  // they look at each other, turn the chain over
  C.pose(tall, FR.stand, -1); C.pose(short, FR.stand, 1);
  await $(C.wait(900));
  await $(walkTo(C, tall, tx + 40 * 2, -1, 40));
  C.pose(tall, FR.bent, -1);
  await $(walkTo(C, short, tx + 8 * 2, 1, 40));
  C.pose(short, FR.bent, 1);
  for (let i = 0; i < 4; i++) { mark(X, short, "mark", 18, 18); await $(C.wait(350)); }
  C.pose(tall, FR.stand, -1); C.pose(short, FR.stand, 1);
  await $(Promise.all([walkTo(C, tall, Math.min(c.r - 16, sx + 34), -1, 40), walkTo(C, short, tx + 6, 1, 40)]));
  // again: it rolls half a metre
  const roll = pedals(1600);
  const dx = 16;
  await $(Promise.all([T.move(tx + dx, 1.6), C.move(man.el, [C.at(man, man.x, man.y), C.at(man, man.x + dx, man.y)], 1600), roll]));
  man.x += dx;
  C.pose(T.tub.a, 1, 1);
  C.pose(lamp, 2, 1);
  // all lift their arms
  C.pose(tall, FR.up, -1); C.pose(short, FR.up, 1); C.pose(man, FR.up, 1);
  await $(C.wait(2400));
  C.pose(tall, FR.stand, -1); C.pose(man, FR.stand, 1); C.pose(short, FR.stand, 1);
  await $(C.wait(600));
  // the short one looks at the screw, and puts it in her pocket
  await $(walkTo(C, short, screw.x - 20, 1, 30));
  C.pose(short, FR.bent, 1);
  await $(C.wait(900));
  C.pose(short, FR.bentScrew, 1);
  screw.el.style.opacity = "0";
  await $(C.wait(500));
  C.pose(short, FR.screw, 1);
  await $(C.wait(1100));
  C.pose(short, FR.pocket, 1);
  await $(C.wait(700));
  C.pose(short, FR.stand, 1);
  if (L.hot) await $(fans(X, C, [tall, short], 1800));
  await $(C.wait(1000));
  await $(Promise.all([fade(C, H.a, 0, 700), T.fade(0, 700), ...[lamp, tall, short, man].map((a) => fade(C, a, 0, 700))]));
}
async function home(X, C, st) {
  const { L } = X, c = st.main, y = groundOf(c), H = shopAt(X, C, c, -1);
  const T = tubRig(X, C, { folded: true }), man = T.man.a;
  const to = H.x - (H.big ? 112 : 108), from = Math.min(to - 30, c.l + 18);
  T.parts.find((p) => p.a === man).lift += 4; // (the cap on his chest shows over the rim)
  T.put(from, y, 1);
  C.pose(T.tub.a, 0, 1);
  C.pose(man, FR.sleep, 1);
  const tall = figure(X, C, "tall", "builder-tall", 4), short = figure(X, C, "short", "builder-short", 4);
  const tallDx = T.w - 4, shortDx = -10;
  C.place(tall, from + tallDx, y, 1); C.pose(tall, FR.push, -1);
  C.place(short, from + shortDx, y, 1); C.pose(short, FR.push, 1);
  H.a.el.dataset.scene = "home";
  await $(Promise.all([fade(C, H.a, 1, 800), T.fade(1, 800), fade(C, tall, 1, 800), fade(C, short, 1, 800)]));
  let on = true;
  // he breathes, slowly
  C.pose(man, { from: FR.sleep, n: 2, ms: 1500 }, 1);
  // over the card, step by step
  const secs = Math.max(6, Math.min(12, (to - from) / 24)) * L.pace;
  tracks(X, T, c, () => on);
  C.pose(tall, { from: FR.push, n: 2, ms: 520 }, -1); C.pose(short, { from: FR.push, n: 2, ms: 520 }, 1);
  await $(Promise.all([
    T.move(to, secs),
    moveBy(C, tall, secs, (t) => ({ x: from + tallDx + ((to - from) * t) / secs, y })),
    moveBy(C, short, secs, (t) => ({ x: from + shortDx + ((to - from) * t) / secs, y })),
  ]));
  C.pose(tall, FR.stand, -1); C.pose(short, FR.stand, 1);
  await $(C.wait(1200));
  // she feels in her pocket: another screw
  short.el.style.zIndex = 5;
  await $(walkTo(C, short, Math.max(c.l + 14, to - 24), 1, 40));
  C.pose(short, FR.pocket, 1);
  await $(C.wait(1400));
  C.pose(short, FR.screw, 1);
  await $(C.wait(2600));
  if (L.hot) await $(fans(X, C, [tall], 1500));
  C.pose(short, FR.pocket, 1);
  await $(C.wait(600));
  C.pose(short, FR.stand, 1);
  await $(C.wait(800));
  on = false;
  await $(Promise.all([fade(C, H.a, 0, 900), T.fade(0, 900), fade(C, tall, 0, 900), fade(C, short, 0, 900)]));
}

// ---- the vote
async function vote(X, C, st) {
  // (all floats stand on this one card: a narrow one holds two voters, a
  // long one all three, a very long one the boat as well)
  const { L } = X, c = st.main, y = groundOf(c), full = st.layout === "full" && c.width >= 340, wide = full && c.width >= 700;
  const T = tubRig(X, C), man = T.man.a;
  const tx = wide ? c.l + 470 : c.r - T.w - 6, back = wide ? 30 : 8;
  T.put(tx, y, 1);
  C.pose(T.tub.a, 1, 1);
  C.pose(man, L.rain && !L.storm ? FR.point : FR.stand, 1);
  // the pot at the other end: the voters between look two ways
  const P = potRig(X, C, wide ? st.small : true), B = wide ? boatRig(X, C) : null;
  P.put(c.l - 8, y, 1);
  if (B) B.put(c.l + 196, y, 1);
  const names = full ? ["grandfather", "mother", "boy"] : ["grandfather", "boy"];
  const at = wide ? { grandfather: c.l + 128, mother: c.l + 168, boy: c.l + 374, man: c.l + 406, dog: c.l + 440 }
    : full ? { grandfather: c.l + 112, mother: c.l + 140, man: tx - 66, boy: tx - 34, dog: tx - 8 } : { grandfather: c.l + 90, boy: Math.max(c.l + 116, tx - 34) };
  const V = {};
  for (const n of full ? [...names, "man"] : names) V[n] = figure(X, C, n, n, 4);
  const dog = full ? add(X, C, "dog", "dog", 4) : null;
  for (const [n, a] of Object.entries(V)) { C.place(a, at[n], y, 1); C.pose(a, n === "man" ? FR.stand : FR.discLow, n === "grandfather" || (n === "mother" && !wide) ? -1 : 1); }
  if (dog) { C.place(dog, at.dog, y, 1); C.pose(dog, 0, 1); }
  await $(Promise.all([...Object.values(V).map((a) => fade(C, a, 1, 700)), dog && fade(C, dog, 1, 700), T.fade(1, 700), P.fade(1, 700), B && B.fade(1, 700)]));
  rings(X, C, P, () => V.grandfather.el.isConnected && !X.over);
  const toward = (a, R) => (R && R.x + R.w / 2 < a.x ? -1 : 1);
  await $(C.wait(1200));
  // one yellow disc after the other, and each stays up
  C.pose(V.grandfather, FR.discUp, toward(V.grandfather, P));
  await $(C.wait(2200));
  if (V.mother) { C.pose(V.mother, FR.discUp, toward(V.mother, B || P)); await $(C.wait(2200)); }
  C.pose(V.boy, FR.discBoth, 1);
  await $(C.wait(2000));
  // the dog barks at the tub too: two votes
  const bark = async (n) => {
    if (!dog) return C.wait(n * 500);
    for (let i = 0; i < n; i++) { C.pose(dog, 1, 1); mark(X, dog, "mark", 20, 2 - 2 * (PH - 26)); await $(C.wait(300)); C.pose(dog, 0, 1); await $(C.wait(220)); }
    return true;
  };
  await $(bark(5));
  // the thin one stands up to bow, the tub rolls back, he sits down
  const sit = man.y, stood = sit - 14;
  C.pose(man, FR.stand, -1);
  await $(C.move(man.el, [C.at(man, man.x, sit), C.at(man, man.x, stood)], 700));
  man.y = stood;
  await $(C.wait(300));
  C.pose(man, FR.bow, -1);
  await $(Promise.all([C.wait(1100), bark(2)]));
  C.pose(man, FR.up, -1);
  await $(C.move(man.el, [C.at(man, man.x, stood), C.at(man, man.x - 4, stood)], 200));
  const x1 = man.x - 4;
  await $(Promise.all([T.move(tx - back, 0.9), C.move(man.el, [C.at(man, x1, stood), C.at(man, x1 - back + 4, stood)], 900)]));
  man.x = x1 - back + 4;
  C.pose(man, FR.stand, 1);
  await $(C.move(man.el, [C.at(man, man.x, stood), C.at(man, man.x, sit)], 500));
  man.y = sit;
  if (L.hot && dog) {
    const s = add(X, C, "shadow", "shadow", 0), sx = tx - back - 16;
    await $(walkTo_(C, dog, sx, y));
    C.pose(dog, 2, 1);
    await $(show(C, s, sx, y + 2, 0, 1, 300));
    V.dogShade = s;
  }
  await $(C.wait(3200));
  X.over = true;
  await $(Promise.all([...Object.values(V).map((a) => fade(C, a, 0, 800)), dog && fade(C, dog, 0, 800), T.fade(0, 800), P.fade(0, 800), B && B.fade(0, 800)]));
}
// the dog trots
async function walkTo_(C, d, x, y) {
  C.cycle(d, 3, 2, 260, x > d.x ? 1 : -1);
  await $(C.move(d.el, [C.at(d, d.x, y), C.at(d, x, y)], Math.max(300, Math.abs(x - d.x) * 12)));
  d.x = x;
  return true;
}

// ---- no card for it: the pot along the bottom, the short builder behind it
async function alone(X, C) {
  const { L } = X, y = innerHeight - 2, w = innerWidth;
  const P = potRig(X, C, false), short = figure(X, C, "short", "builder-short", 4);
  const stop = Math.round(w / 2 - 30), from = -P.w, gap = 46;
  P.put(from, y, 1);
  C.place(short, from - gap, y, 1);
  let on = true;
  const puffOne = rings(X, C, P, () => on);
  const speed = paceOf(w / 2 + 120, 7, L.pace);
  const leg = async (x1) => {
    const secs = (x1 - P.x) / speed, a = short.x, dx = x1 - P.x;
    C.pose(short, -1, 1);
    short.el.style.opacity = "1";
    await $(Promise.all([P.move(x1, secs, (mid) => Math.min(mid / 24, (w - mid) / 24) + 0.3), moveBy(C, short, secs, (t) => ({ x: a + (dx * t) / secs, y, o: (a + (dx * t) / secs) / 24 }))]));
    C.pose(short, FR.stand, 1);
    return true;
  };
  await $(leg(stop));
  on = false;
  // she taps it with the spanner, it puffs twice
  await $(walkTo(C, short, stop - 18, 1, 40));
  for (let i = 0; i < 6; i++) { C.pose(short, i % 2 ? FR.spanB : FR.spanA, 1); if (i % 2) mark(X, short, "mark", 18, 18); await $(C.wait(380)); }
  C.pose(short, FR.stand, 1);
  for (let i = 0; i < 2; i++) { puffOne(); await $(C.wait(900)); }
  await $(walkTo(C, short, stop - gap, 1, 40));
  on = true;
  rings(X, C, P, () => on);
  await $(leg(w + 40 + gap));
  on = false;
}

const PLAY = { dark, build, parade, vote, home };

async function cortegen(run, ctx) {
  if (!(await run.settle(800))) return;
  const list = sceneOf(ctx);
  const D = diaryOf(run, "cgDate", { n: 0 });
  const what = list[list.length > 1 ? D.n % list.length : 0];
  const st = stageOf(DECOR.forPass(run.owner));
  const X = { run, ctx, st, S: sprites(), L: lookOf(ctx), look: LOOKS.of(ctx), over: false };
  const extra = [];
  const clear = () => extra.splice(0).forEach((e) => e.remove());
  const c = st.main;
  X.extra = (el) => { if (c) el.dataset.sfTied = ""; run.stage.appendChild(el); extra.push(el); return el; };
  run.stage.dataset.cgScene = c ? what : "alone";
  const ok = await castPass(run, { side: 1, legs: c ? [cardLeg(c, 1, 2)] : null, halt: () => { X.over = true; clear(); }, speed: 40, cycle: 520, stand: FR.stand, jumpMax: 1000 }, async (C) => {
    try { if (c) await PLAY[what](X, C, st); else await alone(X, C); } finally { X.over = true; clear(); }
  });
  if (ok !== false && list.length > 1) D.n += 1;
  return ok;
}

defineSeason({
  id: "cortegen-se",
  name: "Cortègen",
  aka: ["Chalmers Cortège"],
  since: "0.3.7",
  cultures: ["sweden"],
  region: "Västergötland",
  date: DATE.fixed(4, 30),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: cortegen,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the coffee pot on wheels", select: '[data-sf-actor="pot"]' },
  },
  internals: { ART, CG_PAL, FR, FRAMES, WHO, SCENES, sceneOf, lookOf, sheetOf, stageOf, paceOf, WATCHERS, sprites },
});
