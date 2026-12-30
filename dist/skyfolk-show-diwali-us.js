// Skyfolk 0.3.5, show file "diwali-us": built from src/seasons/diwali-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "diwali-us";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, CLAY_JUG, DATE, DECOR, DECOR_ID, HELD_K, LOOKS, NAMES, PAL, STOP, actorAt, blankFirst, breath, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, diwali, edgeLeg, fadeIn, fadeOut, follow, frameHtml, grid, hl, lazyArt, line, mirror, out, paint, pen, puff, px, rise, shown, stamp, steadyGlowHtml, windOf } = K;
{ // the show's own code
// diwali-us: Diwali, the main night and the day before it (small hours a girl counts the clay lamps, at dawn a grandmother sweeps, in the morning sweets are packed, in the afternoon a flower of petals is laid at the door, at dusk lamp after lamp is lit, at night the family sits among them and a neighbour comes)
//
// Indian American and other South Asian American families. A house front at
// the left end of a card, a step, a round pattern of petals and leaves on the
// ground, ten small clay lamps (three on the sill, three on the step, four on
// the path). No holy figure or sign, no firework, no flicker. No umbrellas:
// hoods and a cloth roof in rain. The family, the clothes, the neighbour's
// candle, the hours and the weather are the show's own.
//
// Positions are in art pixels (2 screen px): x from the card's left, up from
// its top edge. Everything a figure carries is a picture of its own, placed
// on the hand of the pose the figure shows.

// ---- art
const DW_PAL = {
  ...PAL,
  S: "#a96f48", T: "#f0c7a0", H: "#1f1712", h: "#3b2a1e", W: "#e9e6e0", Y: "#9a9a9e", K: "#140e0c", M: "#6b2c25",
  A: "#c2306a", B: "#8e1f4c", C: "#2f6b45", D: "#1f4a30", E: "#7d55b5", F: "#573884", I: "#efe3c4", J: "#80582f", j: "#5b3d20",
  O: "#f08a2c", P: "#b95f14", U: "#2fb3b0", V: "#1f807e", N: "#9fc3e8", n: "#ffffff", m: "#6f97c4",
  R: "#394057", Q: "#46607a", q: "#32465a", Z: "#d9dde6", X: "#d9a94e", x: "#7a5330", z: "#c9484a",
  c: "#e3965f", t: "#7d3f22", L: "#b5653a", y: "#ffc93a", i: "#ff8a24", f: "#fff4c4",
  1: "#f7cf3d", 2: "#f28a26", 3: "#e8508f", 4: "#fbf7ee", 5: "#3f9b4f", 6: "#b86a00", 7: "#2f7a3c",
  8: "#c9b08a", 9: "#8f7a5c",
};
const GW = 32, GH = 30, CX = 15, GR = 29;

// ---- the people
const WHO = {
  mother: { skin: "S", hair: "H", top: "A", arm: "B", leg: "R", legs: 7, tor: 8, wide: 3, head: 7, reach: 12, long: 3, knot: true },
  father: { skin: "S", hair: "H", top: "C", arm: "D", leg: "8", legs: 7, tor: 8, wide: 4, head: 7, reach: 12, long: 3, beard: true },
  grandma: { skin: "S", hair: "W", top: "I", arm: "F", leg: "9", legs: 6, tor: 8, wide: 3, head: 7, reach: 12, long: 3, glasses: true, shawl: true, knot: true },
  girl: { skin: "S", hair: "H", top: "O", arm: "P", leg: "R", legs: 5, tor: 6, wide: 2, head: 7, reach: 10, long: 2, plait: true },
  boy: { skin: "S", hair: "H", top: "U", arm: "V", leg: "R", legs: 3, tor: 6, wide: 2, head: 6, reach: 9, long: 0 },
  neighbour: { skin: "T", hair: "Y", top: "J", arm: "j", leg: "R", legs: 7, tor: 8, wide: 4, head: 7, reach: 12, long: 0 },
};

// A pose: legs, lean (the shoulders forward), f and b (the hands: [px
// forward of the figure's middle, px up from its feet]; "h" + n: n px above
// the hip), mouth, eyes, head (a shift), broom.
const HANG = { f: [4, "h0"], b: [-4, "h0"] };
const CARRY = { f: [6, "h3"], b: [4, "h3"] };
const PALM = { f: [9, "h0"], b: [11, "h4"] };
const POSES = {
  stand: { legs: "stand", ...HANG },
  w0: { legs: "w0", f: [-2, "h0"], b: [2, "h1"] }, w1: { legs: "w1", ...HANG }, w2: { legs: "w2", f: [6, "h2"], b: [-6, "h1"] }, w3: { legs: "w1", ...HANG },
  c0: { legs: "w0", ...CARRY }, c1: { legs: "w1", ...CARRY }, c2: { legs: "w2", ...CARRY }, c3: { legs: "w3", ...CARRY },
  p0: { legs: "w0", ...PALM }, p1: { legs: "w1", ...PALM }, p2: { legs: "w2", ...PALM }, p3: { legs: "w3", ...PALM },
  tip0: { legs: "tip0", f: [8, "h6"], b: [-8, "h6"] }, tip1: { legs: "tip1", f: [8, "h4"], b: [-8, "h7"] },
  tc0: { legs: "tip0", ...CARRY }, tc1: { legs: "tip1", ...CARRY },
  hold: { legs: "stand", ...CARRY },
  one: { legs: "stand", f: [8, "h4"], b: [-4, "h0"] },
  offer: { legs: "stand", f: [10, "h4"], b: [8, "h4"] },
  high: { legs: "stand", f: [10, 13], b: [-4, "h0"] },
  touch: { legs: "stand", f: [9, 14], b: [5, 12] },
  bend: { legs: "stand", lean: 5, f: [12, 6], b: [9, 6] },
  low: { legs: "kneel", lean: 4, f: [11, 3], b: [8, 3] },
  knee: { legs: "kneel", f: [5, 4], b: [1, 4] },
  kbox: { legs: "kneel", f: [7, 8], b: [5, 8] },
  r1: { legs: "kneel", lean: 4, f: [13, 3], b: [3, 4] }, r2: { legs: "kneel", lean: 6, f: [17, 2], b: [4, 3] }, r3: { legs: "kneel", lean: 8, f: [21, 1], b: [5, 2] },
  grab: { legs: "kneel", lean: 2, f: [11, 6], b: [2, 4] },
  cup: { legs: "kneel", lean: 3, f: [11, 4], b: [7, 3] },
  warm: { legs: "kneel", lean: 2, f: [9, 6], b: [9, 3] },
  count: { legs: "kneel", lean: 2, f: [10, 5], b: [3, 5], eyes: "down" },
  count2: { legs: "kneel", lean: 3, f: [11, 3], b: [3, 5], eyes: "down" },
  dip: { legs: "kneel", lean: 2, f: [-4, 7], b: [-6, 6], eyes: "down" },
  lay: { legs: "kneel", lean: 3, f: [11, 3], b: [-6, 6], eyes: "down" },
  lift: { legs: "stand", f: [7, "h9"], b: [9, "h3"] },
  lower: { legs: "stand", f: [10, "h2"], b: [2, "h1"] },
  stretch: { legs: "toe", lean: 6, f: [14, 6], b: [-6, 9] },
  sit: { legs: "sit", f: [6, 6], b: [2, 6] },
  pack: { legs: "sit", lean: 1, f: [9, 8], b: [5, 7], eyes: "down" },
  packlow: { legs: "sit", lean: 3, f: [11, 5], b: [5, 6], eyes: "down" },
  take: { legs: "sit", f: [11, 9], b: [3, 6] },
  // the piece changes hands: both arms stretched, the hands together above the box
  give: { legs: "stand", lean: 5, f: [13, 11], b: [-2, "h0"] },
  reach: { legs: "sit", lean: 4, f: [16, 13], b: [3, 6] },
  reachback: { legs: "sit", f: [-9, 6], b: [2, 6] },
  boxhold: { legs: "stand", f: [10, "h3"], b: [6, "h3"] },
  // the match in one hand, the lamp in the other
  strike: { legs: "stand", f: [12, 12], b: [5, 9] },
  shake: { legs: "sit", f: [11, 12], b: [8, 12] },
  shake2: { legs: "sit", f: [11, 14], b: [8, 14] },
  point: { legs: "sit", f: [13, "h7"], b: [2, 6] },
  eat: { legs: "sit", f: [5, "h8"], b: [2, 6], mouth: "full" },
  laugh: { legs: "sit", f: [7, 8], b: [1, 7], head: [-2, 1], mouth: "laugh", eyes: "shut" },
  laugh2: { legs: "sit", f: [7, 9], b: [1, 8], head: [-1, 0], mouth: "laugh", eyes: "shut" },
  wrap: { legs: "sit", lean: 2, f: [11, 8], b: [1, 8], eyes: "down" },
  lap: { legs: "sit", f: [5, 6], b: [2, 6] },
  blow: { legs: "sit", lean: 2, f: [6, 6], b: [2, 6], mouth: "puff", head: [1, 0] },
  puzzled: { legs: "sit", f: [6, "h5"], b: [2, 6], head: [0, -2], eyes: "down", mouth: "o" },
  empty: { legs: "stand", f: [9, "h5"], b: [8, "h1"] },
  mouth: { legs: "stand", f: [5, "h7"], b: [-4, "h0"], mouth: "full" },
  full: { legs: "stand", ...HANG, mouth: "full" },
  look: { legs: "stand", f: [5, "h2"], b: [-4, "h3"], eyes: "up", head: [-1, 1], broom: "arm" },
  bstand: { legs: "stand", f: [7, "h2"], b: [4, "h4"], broom: 9 },
  sw0: { legs: "stand", lean: 3, f: [8, "h1"], b: [3, "h4"], eyes: "down", broom: 8 },
  sw1: { legs: "w1", lean: 4, f: [10, "h0"], b: [5, "h3"], eyes: "down", broom: 12 },
  sw2: { legs: "w1", lean: 3, f: [7, "h1"], b: [2, "h4"], eyes: "down", broom: 6 },
  clutch: { legs: "w0", lean: 3, f: [4, "h4"], b: [-4, "h2"] },
  clutch2: { legs: "w2", lean: 3, f: [4, "h4"], b: [-6, "h2"] },
};
const NAMES = Object.keys(POSES);
const IDX = Object.fromEntries(NAMES.map((n, i) => [n, i]));

// Where the figure's parts are in a pose (pure): hip and shoulder heights,
// the hands (kept within the arm's length), the head.
function bodyOf(who, pose) {
  const L = WHO[who], p = POSES[pose], lean = p.lean || 0;
  const hip = p.legs === "kneel" ? 3 : p.legs === "sit" ? 5 : p.legs.startsWith("t") ? L.legs + 1 : L.legs;
  const sh = hip + L.tor - 1 - Math.floor(lean / 2);
  const hand = (t, sx) => {
    let [x, up] = t;
    if (typeof up === "string") up = hip + +up.slice(1);
    const dx = x - sx, dy = up - (sh - 1), n = Math.hypot(dx, dy);
    if (n > L.reach) { x = sx + Math.round((dx * L.reach) / n); up = sh - 1 + Math.round((dy * L.reach) / n); }
    return [x, Math.max(0, up)];
  };
  const hx = lean + (p.head ? p.head[0] : 0), hy = sh + 1 + (p.head ? p.head[1] : 0);
  return { hip, sh, lean, f: hand(p.f, lean + 1), b: hand(p.b, lean - 1), head: [hx, hy] };
}

// One frame of a figure. o: clothes ("", "hood", "cold", "snow", "hot"),
// wind (0 none, 1 streaming behind, -1 streaming ahead), gown.
function figFrame(who, pose, o) {
  const L = WHO[who], p = POSES[pose], B = bodyOf(who, pose), g = grid(GW, GH);
  const P = (x, up, ch) => px(g, CX + x, GR - up, ch), H = (x0, x1, up, ch) => hl(g, CX + x0, CX + x1, GR - up, ch);
  const limb = (x0, u0, x1, u1, ch) => { line(g, CX + x0, GR - u0, CX + x1, GR - u1, ch); line(g, CX + x0 + 1, GR - u0, CX + x1 + 1, GR - u1, ch); };
  const covered = o.clothes === "hood" || o.clothes === "cold", hot = o.clothes === "hot";
  const coat = o.clothes === "hood" ? ["Q", "q"] : o.clothes === "cold" ? ["q", "Q"] : null;
  const top = o.gown ? "N" : coat ? coat[0] : L.top, sleeve = o.gown ? "m" : coat ? coat[1] : hot ? L.top : L.arm;
  const foot = hot ? L.skin : "K";
  const feet = (x, up = 0) => H(x - 1, x + 1, up, foot);
  const hip = B.hip, leg = L.leg;
  if (p.legs === "kneel") { limb(-1, hip, 4, 1, leg); limb(4, 1, -4, 0, leg); feet(-5); H(-3, 4, 0, leg); }
  else if (p.legs === "sit") { limb(-1, hip, 4, hip, leg); H(-1, 5, hip - 1, leg); limb(4, hip, 4, 1, leg); feet(5); }
  else if (p.legs === "tip0" || p.legs === "tip1") {
    const s = p.legs === "tip0" ? 1 : -1;
    limb(-2, hip, -2 - s, 1, leg); P(-2 - s, 0, foot);
    limb(0, hip, 5, hip - 1 - (s < 0 ? 1 : 0), leg); limb(5, hip - 1, 3, 2, leg); H(3, 4, 1, foot);
  } else if (p.legs === "toe") { limb(-2, hip, -4, 1, leg); P(-3, 0, foot); P(-4, 0, foot); limb(0, hip, -1, 1, leg); P(0, 0, foot); P(-1, 0, foot); }
  else {
    const [a, b] = { stand: [-2, 1], w0: [-5, 4], w1: [-2, 1], w2: [3, -4], w3: [0, -1] }[p.legs];
    limb(-2, hip, a, 1, leg); limb(0, hip, b, 1, leg); feet(a + 1); feet(b + 1);
  }
  // the back arm, behind the body
  const arm = (x, up, ch, back) => {
    const sx = B.lean + (back ? -2 : 1), su = B.sh - 1;
    limb(sx, su, x - (x > sx ? 1 : 0), up, ch);
    if (hot) { const mx = Math.round(sx + (x - sx) / 4), mu = Math.round(su + (up - su) / 4); limb(mx, mu, x - (x > sx ? 1 : 0), up, L.skin); }
    H(x - 1, x, up, L.skin); H(x - 1, x, up + 1, L.skin);
  };
  arm(B.b[0], B.b[1], sleeve, true);
  // the body, leaning from the hip to the shoulder
  const hem = o.gown ? Math.max(0, hip - (p.legs === "sit" || p.legs === "kneel" ? 2 : L.legs - 1)) : p.legs === "sit" ? hip : Math.max(1, hip - (coat ? L.long + 1 : L.long));
  for (let up = hem; up <= B.sh; up++) {
    const t = Math.max(0, up - hip) / Math.max(1, B.sh - hip), c = Math.round(B.lean * t);
    const w = L.wide + (coat ? 1 : 0) - (up === B.sh ? 1 : 0) + (o.gown && up < hip ? 1 : 0);
    H(c - w + (L.wide < 3 ? 0 : 0), c + w - 1, up, top);
  }
  if (coat) { H(B.lean - 1, B.lean + 1, B.sh, L.top); H(B.lean - 1, B.lean + 1, B.sh - 1, o.clothes === "cold" ? "z" : L.top); H(-L.wide, L.wide - 1, hem, L.top); }
  if (L.shawl && !coat) {
    for (let k = 0; k < 6; k++) H(B.lean - L.wide - 1, B.lean + L.wide - 1 - Math.max(0, k - 1), B.sh - k, "E");
    if (o.wind) for (let k = 0; k < 4; k++) H(B.lean - o.wind * (L.wide + 1 + k) - 1, B.lean - o.wind * (L.wide + 1 + k), B.sh - 3 + (k >> 1), "E");
  }
  // the head
  const [hx, hu] = B.head, big = L.head === 7, hc = L.skin;
  const face = big ? [".HHHHH.", "HHHHHHH", "HHsssss", "HHsssss", "HHsssss", ".ssssss", "..ssss."] : [".HHHH.", "HHHHHH", "HHssss", "Hsssss", "Hsssss", ".ssss."];
  const n = face.length, x0 = hx - 3, at = (c, r, ch) => P(x0 + c, hu + n - 1 - r, ch);
  face.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== ".") at(c, r, ch === "H" ? L.hair : hc); }));
  const eyeRow = (big ? 3 : 2) + (p.eyes === "up" ? -1 : p.eyes === "down" ? 1 : 0), e = big ? [3, 5] : [2, 4];
  if (L.glasses) { for (let c = 2; c <= 6; c++) at(c, eyeRow, "Z"); at(1, eyeRow, "Z"); }
  e.forEach((c) => at(c, eyeRow, p.eyes === "shut" ? "h" : "K"));
  const mr = big ? 5 : 4, mc = big ? 3 : 2;
  if (L.beard) { for (let c = 2; c <= 6; c++) at(c, mr, "h"); for (let c = 2; c <= 5; c++) at(c, mr + 1, "h"); at(6, mr - 1, "h"); at(2, mr - 1, "h"); }
  if (p.mouth === "laugh") { at(mc, mr, "M"); at(mc + 1, mr, "M"); at(mc + 2, mr, "M"); at(mc + 1, mr + 1, "M"); }
  else if (p.mouth === "puff" || p.mouth === "full") { const e1 = big ? 7 : 6; at(e1, mr, hc); for (const [c, r] of [[mc, mr - 1], [mc, mr], [mc + 1, mr - 1]]) at(c, r, "c"); at(e1 - 1, mr, p.mouth === "puff" ? "M" : hc); if (p.mouth === "full") at(mc + 1, mr, "M"); }
  else if (p.mouth === "o") { at(mc + 1, mr, "M"); at(mc + 1, mr - (big ? 0 : 0), "M"); }
  else { at(mc + 1, mr, "M"); at(mc + 2, mr, "M"); }
  if (L.knot) { at(-1, 1, L.hair); at(-1, 2, L.hair); at(-2, 1, L.hair); at(-2, 2, L.hair); at(0, 1, L.hair); }
  if (L.plait) for (let k = 0; k < 7; k++) { P(x0 - (k % 2) - (o.wind > 0 ? k : 0), hu + 3 - k, L.hair); P(x0 + 1 - (k % 2) - (o.wind > 0 ? k : 0), hu + 3 - k, L.hair); }
  if (o.wind && !covered) for (let k = 1; k <= 4; k++) {
    if (o.wind > 0) { at(-k, 3 + (k >> 2), L.hair); at(-k, 4, L.hair); } else { at(2 + k + 2, -1, L.hair); at(3 + k, 0, L.hair); }
  }
  if (o.clothes === "hood") {
    for (let c = 1; c <= n - 2; c++) { at(c, -1, "Q"); at(c, 0, "Q"); }
    at(0, 0, "Q"); at(0, 1, "Q"); at(1, 1, "Q"); at(2, 1, "Q"); at(3, 1, "Q"); at(4, 1, "Q"); at(5, 1, "Q"); at(n - 1, 1, "Q");
    for (let r = 2; r <= n - 1; r++) { at(-1, r, "Q"); at(0, r, "Q"); at(1, r, "q"); }
  }
  if (o.clothes === "snow" || o.clothes === "cold") {
    for (let c = 0; c <= n - 1; c++) { at(c, 0, "z"); at(c, 1, "z"); }
    for (let c = 1; c <= n - 2; c++) at(c, -1, "z");
    at(2, -2, "n"); at(3, -2, "n");
  }
  if (o.clothes === "snow") { for (let c = 1; c <= n - 2; c++) at(c, -1, "n"); H(B.lean - L.wide, B.lean - 2, B.sh, "n"); H(B.lean + 2, B.lean + L.wide - 1, B.sh, "n"); }
  // the front arm, and a broom in the hands
  if (p.broom === "arm") { line(g, CX - 9, GR - B.hip - 3, CX + 7, GR - B.hip - 1, "x"); for (let k = 0; k < 5; k++) line(g, CX - 9, GR - B.hip - 3, CX - 14, GR - B.hip - 6 + k, "X"); }
  arm(B.f[0], B.f[1], sleeve, false);
  if (typeof p.broom === "number") {
    const bx = p.broom + 2;
    line(g, CX + B.b[0], GR - B.b[1], CX + bx, GR - 4, "x");
    for (let k = -2; k <= 3; k++) line(g, CX + bx, GR - 4, CX + bx + k, GR, "X");
    H(B.f[0] - 1, B.f[0], B.f[1], L.skin);
  }
  return out(g);
}
const CLOTHES = ["", "hood", "cold", "snow", "hot"];
const sheetName = (who, clothes, wind, gown) => who + (clothes ? "_" + clothes : "") + (wind > 0 ? "_R" : wind < 0 ? "_L" : "") + (gown ? "_gown" : "");
const figArt = (who, clothes, wind, gown) => {
  let made = null;
  return { pal: DW_PAL, get frames() { return (made = made || NAMES.map((n) => figFrame(who, n, { clothes, wind, gown }))); } };
};
const PEOPLE_ART = Object.fromEntries(Object.keys(WHO).flatMap((who) => CLOTHES.flatMap((c) => [0, 1, -1].flatMap((w) =>
  (who === "girl" ? [false, true] : [false]).map((gown) => [sheetName(who, c, w, gown), figArt(who, c, w, gown)])))));

// ---- the things
// A clay lamp, its pinched lip and flame at the right end. Frames: unlit,
// lit, leaning; the same with the lip at the left.
const LAMP_ROWS = {
  unlit: ["......", "......", "......", "......", "....k.", "cccccc", ".LLLt.", "..tt.."],
  lit: ["....y.", "...yy.", "...yfy", "...ifi", "....i.", "cccccc", ".LLLt.", "..tt.."],
  lean: [".....y", "....yy", "...yfy", "...ify", "....i.", "cccccc", ".LLLt.", "..tt.."],
  left: ["..y...", "..yy..", "...yfy", "...ify", "....i.", "cccccc", ".LLLt.", "..tt.."],
};
const UNLIT = 0, LIT = 1, LEAN = 2;
const LAMPS = [LAMP_ROWS.unlit, LAMP_ROWS.lit, LAMP_ROWS.lean, mirror(LAMP_ROWS.unlit), mirror(LAMP_ROWS.lit), mirror(LAMP_ROWS.lean), LAMP_ROWS.left];
// The sweets box, flat and square, seen a little from above: 10 wide, 8 high
// in every scene. Open with up to six pieces (orange spirals, pale squares) in
// two rows; the lid alone; after the shake; shut.
const SPIRAL = ["222", "262", "22."], SQUARE = ["III", "I8I", "III"];
const SMALL = [["22", "26"], ["II", "I8"]];
const SLOTS = [[1, 1], [4, 1], [7, 1], [1, 4], [4, 4], [7, 4]];
function boxRows(n, lid, slid) {
  const g = grid(10, 8), [, H, V] = pen(g);
  if (lid) {
    const top = lid === "shut" ? 0 : 3, edge = lid === "shut" ? 6 : 7;
    for (let y = top; y < 8; y++) H(0, 9, y, y < edge ? "A" : "B");
    H(0, 9, top, "3"); V(4, top, edge - 1, "1"); V(5, top, edge - 1, "1");
    return out(g);
  }
  for (let y = 0; y < 6; y++) H(0, 9, y, "B");
  H(0, 9, 0, "3"); V(0, 1, 5, "A"); V(9, 1, 5, "A");
  H(0, 9, 6, "A"); H(0, 9, 7, "A");
  let r = out(g);
  (slid ? [0, 3, 4, 5] : [0, 1, 2, 3, 4, 5].slice(0, n)).forEach((k, i) => { r = stamp(r, SMALL[[0, 1, 1, 0, 0, 1][i]], SLOTS[k][0], SLOTS[k][1]); });
  return r;
}
const BOXES = [0, 1, 2, 3, 4, 5, 6].map((n) => boxRows(n)).concat([boxRows(0, true), boxRows(4, false, true), boxRows(0, "shut")]);
const LID = 7, SLID = 8, SHUT = 9;
// The plate with 0 to 6 pieces still on it.
const PLATE = [0, 1, 2, 3, 4, 5, 6].map((n) => {
  const g = grid(14, 8), [, H] = pen(g);
  H(0, 13, 6, "Z"); H(2, 11, 7, "Z");
  let r = out(g);
  [[1, 3], [4, 3], [7, 3], [10, 3], [3, 0], [8, 0]].slice(0, n).forEach(([x, y], k) => { r = stamp(r, k % 2 ? SQUARE : SPIRAL, x, y); });
  return r;
});
const PIECES = [SPIRAL, SQUARE];
const BASKET = [["..99999999..", ".9........9.", "9.L.LL.LL..9", "988888888889", "898989898989", ".8888888888.", "..99999999.."], ["..99999999..", ".9........9.", "9..........9", "988888888889", "898989898989", ".8888888888.", "..99999999.."]];
// The neighbour's candle in a glass.
const GLASS = [["...y...", "..yfy..", "m.ifi.m", "m..i..m", "m.III.m", "m.III.m", "m.III.m", ".mmmmm."]];
const LEAF = [["..5..", ".575.", "55755", ".575.", "..7.."], ["....5", "..557", ".5575", "5575.", ".55.."]];
const HANDFUL = [["5.5.", "5757", ".77."], ["1.1.", "1111", ".11."], ["2.2.", "2222", ".22."], ["3.3.", "3333", ".33."], ["4.4.", "4444", ".44."]];
const SHIELD = [["SS", "SS", "SS", ".S"]];
const ARM = [["FFFFFFFFFFFFFSSS", "FFFFFFFFFFFFFSSS"]];
const BREATH = [[".nnn.", "nnnnn", ".nnn."]];
const BREATH_PAL = { ...DW_PAL, n: "#f4f8ff", o: "#7f95b5" };
const SHUSH = [["y...y", ".y.y.", ".....", "..y.."]];
// the match in the fingers that hold it, its flame to the left
const MATCH = [["y.....", "iy....", "..x...", "...SS.", "...SSx"]];
const PANE = (() => { const g = grid(28, 14), [P, H, V] = pen(g); for (const x of [0, 9, 18, 27]) V(x, 0, 13, "x"); H(0, 27, 0, "x"); for (let i = 0; i < 9; i++) { P(3 + i % 3, 2 + i, "Z"); P(12 + i % 4, 1 + i, "Z"); P(22 + (i % 3), 3 + i, "Z"); } return [out(g)]; })();
const DRIP = [0, 1, 2, 3].map((f) => { const g = grid(3, 16), [P] = pen(g); P(1, f * 4, "u"); P(1, f * 4 + 1, "v"); P(1, f * 4 + 2, "v"); return out(g); });
// The grandmother's shawl for the boy on her lap, column 10 at his middle,
// the foot 6 px up: open from her outstretched arm, over his back, then
// round his back and shoulder.
const DRAPE = [0, 1, 2].map((f) => {
  const g = grid(20, 16);
  const P = (x, up, ch) => px(g, 10 + x, 21 - up, ch);
  const band = (x0, x1, u0, u1, ch) => { for (let u = u0; u <= u1; u++) for (let x = x0; x <= x1; x++) P(x, u, ch); };
  const sleeve = (x1, u1) => { for (const du of [0, 1]) line(g, 10 - 7, 21 - 11 - du, 10 + x1, 21 - u1 - du, "F"); band(x1, x1 + 1, u1, u1 + 1, "S"); };
  if (f === 0) { sleeve(0, 14); band(-8, -2, 9, 12, "E"); band(-7, -2, 7, 8, "E"); band(-3, -1, 13, 13, "E"); }
  else if (f === 1) { sleeve(-2, 13); band(-5, -1, 7, 13, "E"); }
  else { band(-5, -3, 7, 12, "E"); band(-4, 2, 13, 13, "E"); band(-5, 1, 12, 12, "E"); band(1, 3, 9, 11, "E"); band(-5, -3, 6, 6, "F"); band(3, 4, 8, 9, "S"); }
  return out(g);
});
// The house front, 44 × 38: the roof, the window with its sill (its foot at
// SILL px up), the door at the right.
const SILL = 13;
function houseRows(lit, snow) {
  const g = grid(46, 38), [P, H, V] = pen(g);
  for (let y = 0; y < 7; y++) H(Math.max(0, 4 - y), Math.min(45, 41 + y), y, y % 3 === 2 ? "t" : "L");
  for (let y = 7; y < 38; y++) H(1, 44, y, "9");
  H(1, 44, 7, "t"); V(1, 8, 37, "x"); V(44, 8, 37, "x");
  const top = 38 - SILL - 14, wall = lit ? "6" : "R";
  for (let y = top; y < 38 - SILL; y++) H(3, 28, y, wall);
  V(2, top - 1, 38 - SILL, "x"); V(29, top - 1, 38 - SILL, "x"); H(2, 29, top - 1, "x");
  V(12, top, 38 - SILL - 1, "x"); V(20, top, 38 - SILL - 1, "x");
  H(1, 30, 38 - SILL, "I"); H(1, 30, 38 - SILL + 1, "8");
  H(31, 43, 10, "x"); V(31, 10, 37, "x"); V(43, 10, 37, "x");
  for (let y = 11; y < 38; y++) H(32, 42, y, "j");
  for (const x of [35, 39]) V(x, 13, 35, "x");
  P(34, 25, "1"); P(34, 26, "1");
  if (snow) { for (let y = 0; y < 3; y++) H(Math.max(0, 4 - y), Math.min(45, 41 + y), y, "n"); H(1, 30, 38 - SILL, "n"); H(1, 30, 38 - SILL - 1, "n"); H(31, 43, 9, "n"); }
  return out(g);
}
const HOUSE = [houseRows(false, false), houseRows(true, false), houseRows(false, true), houseRows(true, true)];
// The pattern, seen flat: rings of petals. Stages: 0 none; 1, 2 the white
// circle (half, whole); 3-5 yellow; 6-8 orange; 9-11 pink (each from both
// ends to the middle); 12 the green leaf in the middle. +13: with pebbles.
function patternRows(rx, ry, stage, pebbles) {
  const W = 2 * rx + 1, H = 2 * ry + 1, g = grid(W, H);
  const rings = [["4", 0.82, 1.1], ["1", 0.6, 0.82], ["2", 0.38, 0.6], ["3", 0.18, 0.38]];
  const done = (k) => (k === 0 ? [0, 0.5, 1][Math.min(2, stage)] : Math.max(0, Math.min(1, (stage - 2 - (k - 1) * 3) / 3)));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = (x - rx) / (rx + 0.3), v = (y - ry) / (ry + 0.3), th = Math.atan2(v, u);
    const r = Math.hypot(u, v) / (0.93 + 0.07 * Math.cos(th * 9 + 0.7));
    const from = Math.abs(u) / Math.max(0.01, Math.hypot(u, v)); // 1 at the sides, 0 at the middle
    rings.forEach(([ch, lo, hi], k) => {
      if (r >= lo && r < hi && from >= 1 - done(k) - 0.001 && done(k) > 0) g[y][x] = (x * 3 + y * 5) % (k ? 11 : 4) === 0 ? { 4: "Z", 1: "6", 2: "i", 3: "B" }[ch] : ch;
    });
    if (stage >= 12 && r < 0.3) g[y][x] = Math.abs(v) < 0.08 ? "7" : "5";
  }
  if (pebbles && stage) for (const [u, v] of [[-0.75, -0.3], [-0.3, 0.7], [0.4, -0.75], [0.8, 0.25], [0.05, 0.1]]) { const x = Math.round(rx + u * rx), y = Math.round(ry + v * ry); hl(g, x - 1, x + 1, y, "R"); hl(g, x - 1, x, y - 1, "Y"); }
  return out(g);
}
const patterns = (rx, ry) => [false, true].flatMap((p) => Array.from({ length: 13 }, (_, s) => patternRows(rx, ry, s, p)));
const TREE = (() => {
  const g = grid(26, 46), [P, H, V] = pen(g);
  for (let y = 18; y < 46; y++) H(17, 20, y, y % 5 ? "x" : "j");
  line(g, 17, 24, 8, 16, "x"); line(g, 17, 23, 8, 15, "x");
  for (const [cx, cy, r] of [[8, 11, 8], [18, 9, 8], [13, 6, 6], [20, 17, 5]]) for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r) P(cx + x, cy + y, (x * 5 + y * 3 + 60) % 7 < 2 ? "7" : (x + y * 2 + 60) % 9 === 0 ? "2" : "5");
  return [out(g)];
})();
const one = (frames, more) => ({ frames, pal: DW_PAL, ...more });
const ART = {
  ...PEOPLE_ART,
  lamp: one(LAMPS), box: one(BOXES), plate: one(PLATE), piece: one(PIECES), basket: one(BASKET), glass: one(GLASS), leaf: one(LEAF), handful: one(HANDFUL),
  breath: { frames: BREATH, pal: BREATH_PAL }, marks: one(SHUSH), match: one(MATCH), shield: one(SHIELD), point: one(ARM), pane: one(PANE, { ring: false }), drip: one(DRIP, { ring: false }), drape: one(DRAPE),
  house: one(HOUSE), rangoli: { frames: patterns(17, 6), pal: { ...DW_PAL, o: "#9a8674" } }, rangoliSmall: { frames: patterns(9, 4), pal: { ...DW_PAL, o: "#9a8674" } }, tree: one(TREE),
};
const SPRITES = Object.fromEntries(Object.keys(ART).map((n) => [n, lazyArt(Object.defineProperty({}, n, { enumerable: true, value: ART[n] }))]));
const sp = (name) => SPRITES[name]()[name];

// ---- the story's choices (pure; the unit tests check it)
const BY_CELL = ["count", "sweep", "sweets", "petals", "light", "glow"];
// The scenes of this time of day, the one that opens first.
const sceneOf = (ctx) => { const c = cell(ctx); return c === 5 ? ["glow", "visit"] : [BY_CELL[c]]; };
function planOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", wind = windOf(ctx) >= 2 && !wet;
  const cold = ctx.band === "freezing", hot = ctx.band === "hot" && !wet && f !== "snow";
  const c = cell(ctx);
  return {
    rain: wet, storm: f === "storm", wind, blow: windOf(ctx) >= 2, snow: f === "snow", cold, hot, fog: f === "fog",
    clothes: cold ? "cold" : wet ? "hood" : f === "snow" ? "snow" : hot ? "hot" : "",
    dark: c === 0 || c >= 4, house: c >= 4, // the window lit from dusk, dark in the small hours
    lit: c === 5, pattern: c >= 4 ? 12 : 0, basket: c >= 1 && c <= 4,
  };
}
// The stage on a card w px wide (pure), in art px from the card's left; null
// under 200 px. people: how many at once; pc: the pattern's middle; lamps:
// [x, up] for the sill, the step, the path, in the order they are lit.
function stageOn(w, P = {}) {
  if (w < 200) return null;
  const aw = Math.floor(w / 2), wide = w >= 260, rx = wide ? 17 : 9;
  const pc = wide ? Math.max(76, Math.min(104, Math.round(aw * 0.58))) : Math.round(aw * 0.62);
  const sill = (wide ? [10, 18, 26] : [11, 23]).map((x) => [x, SILL]);
  const stepX = wide ? [43, 54, 65].map((x) => Math.min(x, pc - rx - 3)) : [40, 49];
  if (wide) { stepX[1] = Math.min(stepX[1], stepX[2] - 11); stepX[0] = Math.min(stepX[0], stepX[1] - 11); }
  const step = stepX.map((x) => [x, 1]);
  const n = wide ? 4 : 2, from = wide ? Math.max(pc + rx + 7, Math.min(pc + rx + 26, aw - 37)) : Math.min(aw - 17, pc + rx + 18), to = wide ? Math.min(aw - 7, from + 16 * (n - 1)) : aw - 7;
  let path = Array.from({ length: n }, (_, i) => [Math.round(from + ((to - from) * i) / (n - 1)), 0]);
  const roofEnd = P.rain ? Math.min(aw - 2, from + 9 * (n - 1) + 8) : 0;
  if (P.rain) path = path.map((_, i) => [Math.min(from, roofEnd - 9 * (n - 1) - 6) + 9 * i, 0]);
  let lamps = [...sill, ...step, ...path];
  if (P.storm) { const rest = lamps.length - sill.length; lamps = [...sill, ...Array.from({ length: rest }, (_, i) => [(wide ? 33 : 30) + i * 7, 4])]; }
  return { aw, wide, rx, pc, people: wide ? 5 : 2, sill: sill.length, step: step.length, lamps, roofEnd, stepEnd: Math.min(pc - rx - 2, 87), treeX: aw - 13 };
}

// ---- the stage as a decoration
const DECOR_ID = "dw-house", BOX_H = 96, SINK = 14;
const rect = (x, up, w, h, colour, attrs = "") => `<div ${attrs} style="position:absolute;left:${Math.round(x * 2)}px;top:${Math.round(BOX_H - SINK - (up + h) * 2)}px;width:${Math.round(w * 2)}px;height:${Math.round(h * 2)}px;background:${colour}"></div>`;
// A picture with the foot of its art `up` px over the card's edge, centred on x.
const stand = (s, f, x, up, attrs = "") => frameHtml(s, f, Math.round(x * 2 - s.w / 2), Math.round(BOX_H - SINK - up * 2 - s.h + 2), { attrs });
const FOG_BG = "radial-gradient(circle, rgba(255,214,140,.8) 0 30%, rgba(255,214,140,.4) 31% 64%, transparent 66%)";
const lampFrame = (P, lit) => (lit ? (P.blow ? 5 : LIT) : UNLIT); // in the wind: leaning, all to one side
const glowOf = (P, x, up) => (P.fog ? steadyGlowHtml(36, x * 2 + 2, BOX_H - SINK - up * 2 - 10, { bg: FOG_BG }) : P.dark ? steadyGlowHtml(30, x * 2 + 2, BOX_H - SINK - up * 2 - 12, { opacity: 0.85 }) : "");
function drawStage(box) {
  const s = box.data.s, P = s.P, at = stageOn(box.card.width, P);
  if (!at || box.card.el !== s.el) return;
  const end = s.longStep ? Math.min(at.aw - 4, 132) : at.stepEnd;
  let h = "";
  const oval = (x, w) => `<div data-dw="swept" style="position:absolute;left:${Math.round(x * 2)}px;top:${BOX_H - SINK - 8}px;width:${Math.round(w * 2)}px;height:22px;border-radius:50%;background:#8f8b86;box-shadow:0 0 0 3px #ffffff,0 0 0 4px #9fb0c8"></div>`;
  if (P.snow) { // a swept place round the pattern and the path's lamps, the snow heaped at its ends
    if (s.stage) h += oval(at.pc - at.rx - 3, 2 * at.rx + 7);
    const xs = at.lamps.filter(([, up]) => !up).map(([x]) => x);
    if (xs.length) h += rect(xs[0] - 7, -2, xs[xs.length - 1] - xs[0] + 14, 3, "#8f8b86", 'data-dw="swept"');
    for (const x of [xs.length ? xs[xs.length - 1] + 7 : at.pc + at.rx + 5]) h += rect(x, -2, 5, 5, "#ffffff") + rect(x + 1, 3, 3, 2, "#ffffff") + rect(x, -2.5, 5, 0.5, "#9fb0c8");
  }
  h += stand(sp("house"), (P.house ? 1 : 0) + (P.snow ? 2 : 0), 23, 0, 'data-dw="house"');
  h += rect(27, 0, end - 27, 4, "#3b3532") + rect(28, 0.5, end - 29, 3, "#b9b2a6", 'data-dw="step"') + rect(28, 2, end - 29, 0.5, "#8f877a");
  if (P.snow) h += rect(28, 3, end - 29, 1, "#f4f8ff");
  const rg = sp(at.wide ? "rangoli" : "rangoliSmall");
  if (s.stage) h += stand(rg, s.stage + (P.blow ? 13 : 0), at.pc, -(at.wide ? 8 : 6), `data-dw="rangoli" data-stage="${s.stage}"`);
  if (s.tree) h += stand(sp("tree"), 0, at.treeX, 0, 'data-dw="tree"');
  if (s.leaves) for (const x of s.leaves) h += stand(sp("leaf"), 1, x, 0, 'data-dw="leaf"');
  if (P.hot) h += stand({ ...jugSprite(), }, 0, 52, 4, 'data-dw="jug"') + [56.5, 60].map((x) => rect(x, 4, 2.5, 4, "#3b4459", 'data-dw="drink"') + rect(x + 0.5, 4.5, 1.5, 3, "#cfe4f6") + rect(x + 0.5, 4.5, 1.5, 1.5, "#f28a26")).join("");
  if (P.rain) {
    const e = at.roofEnd;
    h += rect(e - 2, 0, 1.5, 33, "#5b3d20") + rect(43, 33, e - 43, 3, "#c9484a", 'data-dw="roof"') + rect(43, 32, e - 43, 1, "#8e1f4c");
    for (let x = 46; x < e - 3; x += 8) h += rect(x, 31, 4, 1, "#c9484a");
  }
  if (s.basket) h += stand(sp("basket"), s.basket.f, s.basket.x, s.basket.up, 'data-dw="basket"');
  if (s.glass) { const [x, up] = s.glass; h += glowOf(P, x, up) + stand(sp("glass"), 0, x, up, 'data-dw="glass"'); }
  s.lamps.forEach((lit, i) => {
    if (lit == null || !at.lamps[i]) return;
    const [x, up] = at.lamps[i];
    if (lit) h += glowOf(P, x, up);
    h += stand(sp("lamp"), lampFrame(P, lit), x, up, `data-dw="lamp" data-i="${i}" data-lit="${lit ? 1 : 0}"`);
  });
  if (P.storm) { const s2 = sp("pane"); h += stand(s2, 0, 16, SILL, 'data-dw="pane" data-over').replace("style=\"", "style=\"opacity:.75;"); }
  box.el.dataset.scene = s.scene;
  box.el.innerHTML = h;
  box.held = [{ l: box.x, r: box.x + 92, t: box.card.top - 76, b: box.card.top, k: HELD_K }];
}
let jug = null;
const jugSprite = () => (jug = jug || paint([CLAY_JUG], 2, true, { ...DW_PAL, T: "#b5653a", t: "#7d3f22", f: "#e3965f" }));
// The house on one card, kept for the window: the widest with room for it.
function houseFor(run, s) {
  const st = run.dw || (run.dw = { els: new Set() });
  if (!st.d || st.d.dead) {
    const fit = DECOR.forPass(run.owner).filter((c) => c.width >= 200 && c.room >= 80 && c.top < innerHeight * 0.95);
    if (!fit.length) return null;
    const low = fit.filter((c) => c.room >= 120), from = low.length ? low : fit;
    const widest = Math.max(...from.map((c) => c.width));
    const best = blankFirst(byTop(from, (c) => c.width >= widest - 40), { w: 120, up: 76 })[0];
    st.el = best.el;
    s.el = best.el;
    st.d = run.decorate({
      id: DECOR_ID, zone: "top", h: BOX_H, inset: 0, sink: SINK, data: { s },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.s.el && c.width >= 200),
      draw: drawStage, grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
  } else { s.el = st.el; st.d.data.s = s; DECOR.redraw(st.d); }
  return st.d;
}

// ---- the figures of a scene
// the mother's name, written out for the self-test's conformance check
const MOTHER = { name: "dw-mother" };
const redraw = (X) => { if (X.d && !X.d.dead) DECOR.redraw(X.d); };
const stageSet = (X, o) => { Object.assign(X.s, o); redraw(X); };
const lampSet = (X, i, v) => { X.s.lamps[i] = v; redraw(X); };
const X_ = (X, x) => X.card.l + 2 * x, Y_ = (X, up) => X.floor - 2 * up;
const sheetFor = (X, p) => sp(sheetName(p.who, p.gown ? "" : X.P.clothes, p.gown || !X.P.blow ? 0 : p.d > 0 ? 1 : -1, p.gown));
function fadeTo(X, el, from, to, ms = 500) { el.style.opacity = String(from); return X.C.move(el, [{ opacity: from }, { opacity: to }], ms); }
// A figure at x, facing d, in a pose; up: how high its feet are. It fades in where it stands.
function person(X, who, x, d, pose, o = {}) {
  const p = { who, x, up: o.up || 0, d, pose, gown: !!o.gown, items: [] };
  p.a = X.C.actor(sheetFor(X, p), who === "mother" ? MOTHER.name : "dw-" + who, { dress: (el) => {
    LOOKS.dress(X.run, el, X.look, { umbrella: null });
  } });
  p.a.el.dataset.umbrella = "none";
  stance(X, p, pose, d);
  put(X, p, x, p.up);
  fadeTo(X, p.a.el, 0, 1);
  if (X.P.cold && !o.indoor) {
    let next = performance.now() + 400 + Math.random() * 900;
    follow(X.run, p.a.el, () => {
      const now = performance.now();
      if (now < next || !shown(p.a.el)) return;
      next = now + 1700 + Math.random() * 700;
      const at = actorAt(p.a.el), B = bodyOf(p.who, p.pose);
      if (at) rise(X.run, X.run.stage, sp("breath"), at.x + p.d * (B.head[0] + 6) * 2, at.y - B.head[1] * 2 + 2, { up: 12, dx: p.d * 6, ms: 1200 });
    }, 150);
  }
  X.all.push(p);
  return p;
}
// Where a hand is in the pose the figure shows: [x, up]. k: "f" or "b".
const handOf = (p, k = "f", pose = p.pose, x = p.x, d = p.d) => { const h = bodyOf(p.who, pose)[k]; return [x + d * h[0], p.up + h[1]]; };
function stance(X, p, pose, d = p.d) {
  const turned = d !== p.d;
  p.pose = pose;
  p.d = d;
  if (turned && X.P.blow && !p.gown) X.C.swap(p.a, sheetFor(X, p));
  X.C.pose(p.a, IDX[pose], d);
  p.a.el.dataset.pose = pose;
  for (const it of p.items) hold(X, it);
}
function put(X, p, x, up = p.up) {
  p.x = x;
  p.up = up;
  X.C.place(p.a, X_(X, x), Y_(X, up), p.d);
  for (const it of p.items) hold(X, it);
}
// A thing: its own picture, its foot at (x, up).
function thing(X, name, f, x, up, label = name) {
  const t = { a: X.C.actor(sp(name), "dw-" + label), x, up };
  X.C.pose(t.a, f, 1);
  place(X, t, x, up);
  return t;
}
const frameTo = (X, t, f) => X.C.pose(t.a, f, 1);
function place(X, t, x, up) { t.x = x; t.up = up; X.C.place(t.a, X_(X, x), Y_(X, up), 1); }
function glide(X, t, x, up, ms = 320, ease = "ease-in-out") {
  const from = X.C.at(t.a, X_(X, t.x), Y_(X, t.up));
  t.x = x; t.up = up; t.a.x = X_(X, x); t.a.y = Y_(X, up);
  return X.C.move(t.a.el, [from, X.C.at(t.a, t.a.x, t.a.y)], ms, ease);
}
// The thing rides on a hand: k "f", "b" or "both" (between them); dx, du off it.
const handSpot = (p, k, dx, du, pose, x, d = p.d) => {
  const a = handOf(p, k === "both" ? "f" : k, pose, x, d), b = k === "both" ? handOf(p, "b", pose, x, d) : a;
  return [(a[0] + b[0]) / 2 + d * dx, Math.max(a[1], b[1]) + 1 + du];
};
function hold(X, it) { const [x, up] = handSpot(it.p, it.k, it.dx, it.du, it.p.pose, it.p.x); place(X, it.t, x, up); }
function give(X, p, t, k = "f", dx = 0, du = 0) {
  letGo(X, t);
  const it = { p, t, k, dx, du };
  p.items.push(it);
  t.it = it;
  t.a.el.dataset.held = p.who;
  hold(X, it);
  return t;
}
function letGo(X, t) { if (!t.it) return; const p = t.it.p; p.items = p.items.filter((i) => i !== t.it); t.it = null; delete t.a.el.dataset.held; }
const vanish = async (X, t) => { letGo(X, t); await $(fadeTo(X, t.a.el, 1, 0, 200)); t.a.el.remove(); };
// A walk from where the figure is to x, what it holds going with it. kind:
// "w" (free), "c" (both hands before it), "p" (a lamp on the hand), "t" (tiptoe).
async function walk(X, p, x, o = {}) {
  const kind = o.kind || "w", speed = o.speed || 30, up = o.up != null ? o.up : p.up;
  const d = Math.sign(x - p.x) || p.d, ms = Math.max(1, (Math.hypot(x - p.x, up - p.up) * 2 / speed) * 1000);
  const frames = { w: ["w0", 4], c: ["c0", 4], p: ["p0", 4], t: ["tip0", 2], tc: ["tc0", 2], run: ["clutch", 2] }[kind];
  stance(X, p, frames[0], d);
  X.C.cycle(p.a, IDX[frames[0]], frames[1], o.cycle || (frames[1] === 2 ? 620 : 520), d);
  const moves = p.items.map((it) => { const [ix, iu] = handSpot(it.p, it.k, it.dx, it.du, frames[0], x); return glide(X, it.t, ix, iu + up - p.up, ms, "linear"); });
  const from = X.C.at(p.a, p.a.x, p.a.y);
  p.x = x; p.up = up; p.a.x = X_(X, x); p.a.y = Y_(X, up);
  moves.push(X.C.move(p.a.el, [from, X.C.at(p.a, p.a.x, p.a.y)], ms));
  if ((await Promise.all(moves)).some((ok) => !ok)) throw STOP;
  stance(X, p, o.end || "stand", o.face || d);
}
// Along the card to x, round behind the pattern: the feet go higher while passing it.
async function walkPast(X, p, x, o = {}) {
  const lo = X.at.pc - X.at.rx - 4, hi = X.at.pc + X.at.rx + 4, d = Math.sign(x - p.x) || 1, base = o.up || 0;
  const over = X.at.wide ? 6 : 4; // just over the pattern's far edge
  const crosses = Math.min(p.x, x) < hi && Math.max(p.x, x) > lo;
  if (crosses) {
    const [a, b] = d > 0 ? [lo, hi] : [hi, lo];
    if (d * (a - p.x) > 2) await walk(X, p, a, { ...o, up: base, end: "stand" });
    await walk(X, p, Math.abs(p.x - a) < 9 ? p.x + d * 5 : p.x, { ...o, up: over, end: "stand" });
    if (d * (b - p.x) > 2) await walk(X, p, b, { ...o, up: over, end: "stand" });
    await walk(X, p, Math.abs(x - p.x) < 6 ? x : p.x + d * 5, { ...o, up: base, end: o.end });
    if (Math.abs(p.x - x) < 1) return;
  }
  await walk(X, p, x, { ...o, up: base });
}
// Little marks and puffs that rise from a point.
const mark = (X, x, up, o) => rise(X.run, X.run.stage, sp(o && o.breath ? "breath" : "marks"), X_(X, x), Y_(X, up), { up: 16, ms: 1100, ...o });
const wait = (X, ms) => $(X.C.wait(ms));
// Along the row on her knees, what she holds going with her.
async function shuffle(X, p, x, ms) {
  const moves = p.items.map((it) => { const [ix, iu] = handSpot(it.p, it.k, it.dx, it.du, p.pose, x); return glide(X, it.t, ix, iu, ms); });
  const from = X.C.at(p.a, p.a.x, p.a.y);
  p.x = x; p.a.x = X_(X, x);
  moves.push(X.C.move(p.a.el, [from, X.C.at(p.a, p.a.x, p.a.y)], ms, "ease-in-out"));
  if ((await Promise.all(moves)).some((ok) => !ok)) throw STOP;
}
// The standing lamps once more, over the figures (their feet go behind them).
function lampsOver(X, only) {
  if (X.P.storm) return []; // close to the wall: behind the people
  return X.at.lamps.map(([x, up], i) => {
    if (X.s.lamps[i] == null || (only && !only(i)) || i < X.at.sill) return null;
    return thing(X, "lamp", lampFrame(X.P, X.s.lamps[i]), x, up, "lamp-front");
  });
}

// ---- the scenes
const SCENES = {
  // The small hours: the girl lays the lamps out of the basket and counts nine.
  async count(X) {
    const { at } = X, n = at.wide ? 9 : 5, gap = 9, x0 = at.wide ? 54 : 52;
    stageSet(X, { longStep: true, lamps: at.lamps.map(() => null) });
    const reach = bodyOf("girl", "lay").f[0];
    // on the step, his seat on its top edge
    const boy = person(X, "boy", 32, 1, "lap");
    const basket = thing(X, "basket", 0, 0, 0);
    const girl = person(X, "girl", x0 + (n - 1) * gap - reach, 1, "lay", { gown: true });
    give(X, girl, basket, "b", 0, -7);
    const hat = thing(X, "lamp", UNLIT, 0, 0, "lamp-hat");
    const B = bodyOf("boy", "lap");
    place(X, hat, boy.x + B.head[0], boy.up + B.head[1] + 5);
    hat.a.el.dataset.on = "boy";
    fadeTo(X, hat.a.el, 0, 1);
    await wait(X, 900);
    for (let i = n - 1; i >= 0; i--) {
      const x = x0 + i * gap;
      if (i < n - 1) await shuffle(X, girl, x - reach, 260);
      stance(X, girl, "dip");
      const [hx, hu] = handOf(girl), t = thing(X, "lamp", UNLIT, hx, hu);
      fadeTo(X, t.a.el, 0, 1, 150);
      await wait(X, 260);
      stance(X, girl, "lay");
      await $(glide(X, t, x, 4, 320));
    }
    // all out: the basket is empty, she sets it down behind her
    frameTo(X, basket, 1);
    await wait(X, 300);
    letGo(X, basket);
    await $(glide(X, basket, x0 - 13, 4, 300));
    for (let round = 0; round < 2; round++) {
      for (let i = 0; i < n; i++) {
        await shuffle(X, girl, x0 + i * gap - bodyOf("girl", "count").f[0], i ? 160 : 500);
        stance(X, girl, i % 2 ? "count2" : "count");
        mark(X, x0 + i * gap, 9, { up: 8, ms: 600, dx: 0 });
        await wait(X, round ? 140 : 200);
      }
      stance(X, girl, "knee");
      await wait(X, 300);
    }
    await wait(X, 1200);
  },
  // Dawn: the grandmother sweeps; a leaf, and another.
  async sweep(X) {
    const { at } = X, x0 = 40, x1 = Math.min(at.treeX - 34, at.pc + 10);
    stageSet(X, { tree: true, leaves: [] });
    const g = person(X, "grandma", x0, 1, "sw0");
    const strokes = async (to, k) => {
      for (let i = 0; i < k; i++) {
        stance(X, g, "sw0"); await wait(X, 360);
        stance(X, g, "sw1"); await wait(X, 300);
        stance(X, g, "sw2");
        put(X, g, g.x + (to - g.x) / (k - i), 0); await wait(X, 300);
      }
    };
    await wait(X, 600);
    await strokes(x1, 5);
    // out of the tree's crown, drifting over to where it lands
    const fall = async (x) => {
      const from = at.treeX - 10, leaf = thing(X, "leaf", 0, from, 34);
      fadeTo(X, leaf.a.el, 0, 1, 300);
      for (let i = 1; i <= 6; i++) { const k = i / 6; frameTo(X, leaf, i % 2); await $(glide(X, leaf, from + (x - from) * k + (i < 6 ? (i % 2 ? -3 : 3) : 0), 34 * (1 - k * k), 420)); }
      frameTo(X, leaf, 1);
      return leaf;
    };
    // the first is swept off the front of the step and out of sight
    const off = async (leaf) => {
      stance(X, g, "bstand", -1); await wait(X, 700);
      const dist = bodyOf("grandma", "sw1").f[0] + 5, from = leaf.x;
      put(X, g, from + dist, 0);
      for (const [dx, up] of [[6, 0], [11, -3], [14, -7]]) {
        stance(X, g, "sw0"); await wait(X, 300);
        stance(X, g, "sw1");
        await $(glide(X, leaf, from - dx, up, 300));
        put(X, g, leaf.x + dist, 0);
        await wait(X, 200);
      }
      await vanish(X, leaf);
    };
    await off(await fall(Math.min(x1 - 40, at.stepEnd - 9)));
    stance(X, g, "bstand", 1);
    await wait(X, 300);
    const second = await fall(Math.max(12 + X.at.stepEnd / 2, g.x - 18));
    stance(X, g, "look", 1);
    await wait(X, 4200);
    X.s.leaves.push(second.x); redraw(X); second.a.el.remove();
    await wait(X, 300);
  },
  // Morning: the father packs the box, the boy hands him the pieces; every third goes into his mouth.
  async sweets(X) {
    const fx = 50, boxX = fx + 12, bx = boxX + 18, lidX = fx - 11;
    // the box, its lid and the plate are on the step before the two come
    const box = thing(X, "box", 0, boxX, 4), lid = thing(X, "box", LID, lidX, 4, "lid"), plate = thing(X, "plate", 6, bx - 5, 0);
    for (const t of [box, lid, plate]) fadeTo(X, t.a.el, 0, 1);
    const fa = person(X, "father", fx, 1, "pack");
    const boy = person(X, "boy", bx + 1, -1, "stand");
    await wait(X, 900);
    let inBox = 0;
    for (let i = 0; i < 6; i++) {
      stance(X, boy, "low");
      await wait(X, 300);
      frameTo(X, plate, 5 - i);
      const k = i % 2, t = thing(X, "piece", k, bx - 10, 3);
      give(X, boy, t, "f", 1, 0);
      await wait(X, 500);
      if (i % 3 === 2) {
        stance(X, boy, "mouth");
        await wait(X, 800);
        await vanish(X, t);
        stance(X, boy, "full");
        await wait(X, 800);
        continue;
      }
      stance(X, boy, "give");
      await wait(X, 350);
      stance(X, fa, "reach"); // his hand at the piece, the boy's still on it
      await wait(X, 700);
      give(X, fa, t, "f", 1, 0);
      await wait(X, 250);
      stance(X, boy, "stand");
      await wait(X, 250);
      stance(X, fa, "take");
      await wait(X, 250);
      stance(X, fa, "packlow");
      await wait(X, 250);
      letGo(X, t);
      await $(glide(X, t, boxX, 7, 180));
      inBox++;
      frameTo(X, box, inBox);
      t.a.el.remove();
      stance(X, fa, "pack");
    }
    // the lid from behind him, a shake: it rattles, half empty
    stance(X, fa, "reachback");
    await wait(X, 350);
    give(X, fa, lid, "f", -2, -3);
    await wait(X, 250);
    stance(X, fa, "take");
    await wait(X, 350);
    letGo(X, lid);
    await $(glide(X, lid, boxX, 4, 350));
    stance(X, fa, "packlow");
    await wait(X, 500);
    frameTo(X, box, SHUT);
    lid.a.el.style.opacity = "0";
    stance(X, fa, "shake");
    give(X, fa, box, "both", 0, -2);
    for (let i = 0; i < 6; i++) {
      stance(X, fa, i % 2 ? "shake2" : "shake");
      mark(X, box.x + (i % 2 ? 9 : -8), box.up + 4, { up: 9, ms: 550 });
      await wait(X, 260);
    }
    stance(X, fa, "packlow");
    letGo(X, box);
    await $(glide(X, box, boxX, 4, 350));
    frameTo(X, box, SLID);
    place(X, lid, boxX, 4);
    lid.a.el.style.opacity = "1";
    give(X, fa, lid, "f", 0, -3);
    stance(X, fa, "take");
    await wait(X, 400);
    stance(X, fa, "reachback");
    await wait(X, 300);
    letGo(X, lid);
    await $(glide(X, lid, lidX, 4, 250));
    stance(X, fa, "pack");
    stance(X, boy, "empty");
    await wait(X, 4000);
  },
  // Afternoon: the circle, the rings from both sides, the boy's leaves.
  async petals(X) {
    const { at } = X, pc = at.pc, side = at.rx + 5, small = !at.wide;
    stageSet(X, { stage: 0, basket: { f: 0, x: 34, up: 4 } });
    const boy = at.wide ? person(X, "boy", 40, 1, "stand", { up: 4 }) : null; // made first: he passes behind his mother
    const leaves = boy ? thing(X, "handful", 0, 0, 0, "leaves") : null; // before her too, so that they pass behind her
    if (leaves) leaves.a.el.style.opacity = "0";
    const mo = person(X, "mother", pc - side, 1, "knee"), gi = person(X, "girl", pc + side, -1, "knee");
    await wait(X, 800);
    for (let i = 1; i <= 2; i++) {
      stance(X, mo, i === 1 ? "r1" : "r2");
      for (let k = 0; k < 4; k++) { mark(X, handOf(mo)[0] + k, 2, { breath: true, up: 3, ms: 500, dx: 2 }); await wait(X, 280); }
      stageSet(X, { stage: i });
      await wait(X, 300);
    }
    for (let ring = 0; ring < 3; ring++) {
      const h = [mo, gi].map((p) => thing(X, "handful", ring + 1, 0, 0, "petals"));
      [mo, gi].forEach((p, i) => { stance(X, p, "knee"); give(X, p, h[i], "f", 0, -1); });
      await wait(X, 500);
      for (let i = 1; i <= 3; i++) {
        stance(X, mo, "r" + i);
        stance(X, gi, "r" + i);
        await wait(X, 450);
        stageSet(X, { stage: 2 + ring * 3 + i });
        await wait(X, i < 3 ? 500 : 1100);
      }
      h.forEach((t) => { letGo(X, t); t.a.el.remove(); });
      stance(X, mo, "knee");
      stance(X, gi, "knee");
      await wait(X, 300);
    }
    if (boy) {
      give(X, boy, leaves, "f", 0, -1);
      fadeTo(X, leaves.a.el, 0, 1, 300);
      stance(X, boy, "hold");
      // the mother moves out to make room, and the boy runs up to the edge
      await walk(X, mo, pc - side - 16, { speed: 44, end: "knee", face: 1 });
      await walk(X, boy, pc - at.rx - 8, { up: 8, speed: 80, cycle: 320, end: "hold" });
      await walk(X, boy, pc - at.rx - 1, { up: 0, speed: 50, cycle: 320, end: "hold" });
      await wait(X, 300);
      stance(X, boy, "stretch");
      put(X, mo, boy.x - bodyOf("mother", "grab").f[0] - 2, 0);
      stance(X, mo, "grab", 1);
      await wait(X, 3200);
      letGo(X, leaves);
      await $(glide(X, leaves, pc, 0, 500));
      stageSet(X, { stage: 12 });
      leaves.a.el.remove();
      await wait(X, 1600);
      stance(X, boy, "stand");
      stance(X, mo, "knee");
    } else if (small) stageSet(X, { stage: 12 });
    await wait(X, 2200);
  },
  // Dusk: lamp after lamp, one flame from another.
  async light(X) {
    const { at, P } = X, S = at.sill, T = at.step, n = at.lamps.length;
    stageSet(X, { stage: 12, lamps: at.lamps.map(() => null), basket: { f: 0, x: 32, up: 4 } });
    let match = null;
    const strike = async (p, dx) => { match = thing(X, "match", 0, 0, 0); match.a.el.style.opacity = "0"; give(X, p, match, "f", dx, -1); await $(fadeTo(X, match.a.el, 0, 1, 150)); };
    const out_ = () => vanish(X, match);
    const mo = person(X, "mother", 40, -1, "stand"), gi = person(X, "girl", 56, -1, "stand");
    const far = P.storm ? 0 : at.rx + 12;
    // the father brings the path's lamps in a second basket
    const store = at.wide && !P.storm ? thing(X, "basket", 0, 0, 0) : null;
    const fa = at.wide ? person(X, "father", P.storm ? 72 : at.pc + far, -1, "stand") : null;
    if (store) { give(X, fa, store, "f", 0, -7); fadeTo(X, store.a.el, 0, 1); }
    const boy = at.wide ? person(X, "boy", P.storm ? 82 : Math.min(at.aw - 8, at.pc + far + 16), -1, "stand") : null;
    await wait(X, 700);
    const lip = (p) => (p.d > 0 ? 0 : 3); // the lip and its flame to where the holder looks
    const lampFor = (p, i, lit) => { const t = thing(X, "lamp", lip(p) + (lit ? LIT : UNLIT), 32, 7); give(X, p, t, "f", 1, 0); return t; };
    const stand_ = (t, i, v) => { letGo(X, t); lampSet(X, i, v); t.a.el.remove(); };
    const cupped = P.blow;
    const held = (p) => (P.blow ? (lip(p) ? 5 : 6) : lip(p) + LIT);
    // the first lamp, on the sill
    const [x0, u0] = at.lamps[0];
    const first = thing(X, "lamp", UNLIT, 32, 7);
    give(X, mo, first, "b", 0, 0);
    await walk(X, mo, x0 + bodyOf("mother", "high").f[0] + 4, { end: "high", face: -1 });
    letGo(X, first);
    await $(glide(X, first, x0, u0, 400));
    await strike(mo, 0);
    await wait(X, 900);
    frameTo(X, first, lampFrame(P, true));
    await wait(X, 300);
    stand_(first, 0, true);
    await wait(X, 600);
    await out_();
    // the girl lights one from the next: the sill, the step
    let cup = null;
    if (!cupped) await walk(X, mo, 38, { face: 1, up: 4 });
    for (let i = 1; i < S + T; i++) {
      const [x, up] = at.lamps[i], [fx, fu] = at.lamps[i - 1];
      stance(X, gi, "low", -1);
      const t = lampFor(gi, i, false);
      await wait(X, 150);
      // lip to lip with the flame before it
      const src = fu >= 8 ? { pose: "touch" } : { pose: "low" };
      await walk(X, gi, fx + bodyOf("girl", src.pose).f[0] + 5, { kind: "c", speed: 55, end: src.pose, face: -1 });
      letGo(X, t);
      await $(glide(X, t, fx + 5, fu, 250));
      give(X, gi, t, "f", t.x - handOf(gi)[0] > 0 ? 0 : 1, t.up - handOf(gi)[1] - 1);
      gi.items[0].dx = gi.d * (t.x - handOf(gi)[0]);
      gi.items[0].du = t.up - handOf(gi)[1] - 1;
      if (cupped) { const pose = fu >= 8 ? "high" : "cup"; stance(X, mo, pose, 1); put(X, mo, fx + 5 - bodyOf("mother", pose).f[0], 0); }
      await wait(X, i === 1 ? 2200 : 500);
      frameTo(X, t, held(gi));
      await wait(X, i === 1 ? 800 : 250);
      letGo(X, t);
      await $(glide(X, t, x, up, 450));
      stand_(t, i, true);
      stance(X, gi, "stand");
    }
    // the path: the father sets them down, the boy shields the first flame
    stance(X, gi, "stand", 1);
    const path = Array.from({ length: n - S - T }, (_, k) => S + T + k);
    if (fa && !P.storm) {
      if (cupped) { stance(X, mo, "stand", 1); put(X, mo, 24, 0); await walk(X, mo, 38, { face: 1, up: 4 }); }
      // he sets the basket down past the pattern and lights each lamp at it
      const bx = at.pc + at.rx + 8;
      stance(X, fa, "low", -1);
      put(X, fa, bx + 11, 0);
      letGo(X, store);
      await $(glide(X, store, bx, 0, 300));
      for (let k = 0; k < path.length; k++) {
        const i = path[k], [x, up] = at.lamps[i];
        if (Math.abs(fa.x - bx - 11) > 1) await walk(X, fa, bx + 11, { speed: 60 });
        stance(X, fa, "low", -1);
        const t = thing(X, "lamp", UNLIT, bx, 4);
        fadeTo(X, t.a.el, 0, 1, 150);
        await wait(X, 250);
        stance(X, fa, "hold", 1);
        const [hx, hu] = handOf(fa);
        await $(glide(X, t, hx + 1, hu + 1, 250));
        give(X, fa, t, "f", 1, 0);
        stance(X, fa, "strike");
        give(X, fa, t, "b", 2, 0);
        await strike(fa, -1);
        await wait(X, 300);
        frameTo(X, t, held(fa));
        await wait(X, 200);
        await out_();
        stance(X, fa, "hold");
        give(X, fa, t, "f", 1, 0);
        const to = x - bodyOf("father", "low").f[0] - 1;
        if (k === 0) {
          const help = async () => {
            await walkPast(X, boy, x + bodyOf("boy", "cup").f[0] + 2, { speed: 60, end: "cup", face: -1, cycle: 360 });
          };
          const go = async () => { await walkPast(X, fa, to, { kind: "c", speed: 48, end: "hold", face: 1 }); };
          await Promise.all([go(), help()]);
          await wait(X, 500);
        } else await walkPast(X, fa, to, { kind: "c", speed: 48, end: "hold", face: 1 });
        stance(X, fa, "low", 1);
        await wait(X, k === 0 ? 1600 : 250);
        letGo(X, t);
        await $(glide(X, t, x, up, 350));
        stand_(t, i, true);
        stance(X, fa, "stand");
        // the boy goes on to the far end, out of his father's way
        if (k === 0) { await wait(X, 600); await walkPast(X, boy, Math.min(at.aw - 4, at.lamps[n - 1][0] + 15), { speed: 70, cycle: 320, face: -1 }); }
      }
    } else {
      // she lights each at a lamp on the step and carries it to its place, behind the pattern
      for (const i of path) {
        const [x, up] = at.lamps[i], [fx, fu] = at.lamps[S + T - 2];
        stance(X, gi, "low", -1);
        const t = lampFor(gi, i, false);
        await wait(X, 150);
        await walkPast(X, gi, fx + bodyOf("girl", "low").f[0] + 5, { kind: "c", speed: 70, end: "low", face: -1 });
        await wait(X, 300);
        frameTo(X, t, held(gi));
        await wait(X, 200);
        await walkPast(X, gi, x - bodyOf("girl", "low").f[0] - 1, { kind: "c", speed: 60, end: "hold", face: 1 });
        stance(X, gi, "low", 1);
        await wait(X, 200);
        letGo(X, t);
        await $(glide(X, t, x, up, 350));
        stand_(t, i, true);
        stance(X, gi, "stand");
      }
    }
    // they step back and stand close together before the house
    await walkPast(X, gi, at.wide ? 60 : 56, { speed: 40, face: 1 });
    if (boy && boy.x > at.pc) await walkPast(X, boy, 70, { speed: 70, cycle: 320 });
    if (fa && fa.x > at.pc) await walkPast(X, fa, 80, { speed: 70, cycle: 360 });
    await Promise.all([[mo, 37], [boy, 70], [fa, 81]].filter((p) => p[0]).map(([p, x]) => walk(X, p, x, { up: 0, speed: 45, face: -1 })));
    // in the frost the grandmother kneels out on the path, her hands beside a flame
    if (at.wide) { if (P.cold && !P.storm) person(X, "grandma", at.lamps[S][0] + 11, -1, "warm"); else person(X, "grandma", 49, -1, "stand"); }
    lampsOver(X);
    await wait(X, 4500);
  },
  // Night, first: on the step between the lamps; the boy blows at a far flame.
  async glow(X) {
    const { at, P } = X;
    stageSet(X, { stage: 12, lamps: at.lamps.map(() => true) });
    const fit = Math.min(1, (at.stepEnd - 36) / 49), seat = (i) => Math.round(36 + 13.3 * i * fit);
    if (at.wide) {
      person(X, "girl", seat(0), 1, "sit");
      if (P.cold && !P.storm) person(X, "father", at.lamps[at.sill + at.step][0] + 11, -1, "warm"); // beside a flame, not over it
      else person(X, "father", seat(1), 1, "sit");
      person(X, "mother", seat(2), 1, "sit");
    }
    const gx = at.wide ? seat(3) - 3 : 40;
    const gm = person(X, "grandma", gx, 1, "sit");
    const arm = thing(X, "point", 0, gx + 10, 10); // made before the boy: she reaches round him
    arm.a.el.style.opacity = "0";
    const boy = person(X, "boy", gx + 7, 1, "lap", { up: 3 });
    const shawl = thing(X, "drape", 0, boy.x, 6); // made after him: it lies over him
    shawl.a.el.style.opacity = "0";
    lampsOver(X);
    const target = at.lamps[at.lamps.length - (at.wide && !P.storm ? 3 : 1)];
    await wait(X, 2500);
    stance(X, gm, "point");
    fadeTo(X, arm.a.el, 0, 1, 200);
    await wait(X, 2600);
    await vanish(X, arm);
    stance(X, gm, "sit");
    stance(X, boy, "blow");
    const B = bodyOf("boy", "blow"), mx = boy.x + B.head[0] + 6, mu = boy.up + B.head[1];
    for (let i = 0; i < 4; i++) {
      mark(X, mx, mu, { breath: true, up: 3, dx: Math.min(60, Math.max(16, (target[0] - mx) * 0.9)), ms: 1100 });
      await wait(X, 700);
    }
    await wait(X, 500);
    stance(X, boy, "puzzled");
    mark(X, mx + 2, mu + 1, { breath: true, up: 8, dx: 4, ms: 2200 });
    await wait(X, 2800);
    for (let i = 0; i < 6; i++) { stance(X, gm, i % 2 ? "laugh2" : "laugh"); await wait(X, 300); }
    stance(X, gm, "sit");
    stance(X, boy, "lap");
    fadeTo(X, shawl.a.el, 0, 1, 300);
    await wait(X, 900);
    frameTo(X, shawl, 1);
    await wait(X, 600);
    frameTo(X, shawl, 2);
    await wait(X, 4000);
  },
  // Night, second: the neighbour comes with a candle in a glass.
  async visit(X) {
    const { at, P, D } = X;
    stageSet(X, { stage: 12, lamps: at.lamps.map(() => true), glass: D.st.glass ? glassSpot(at, P) : null });
    const gm = at.wide ? person(X, "grandma", D.st.glass ? 44 : P.storm ? 31 : 38, 1, "sit") : null;
    if (D.st.glass) { // a later visit: he sits with them on the step and eats a spiral
      const fa = at.wide ? person(X, "father", 58, 1, "sit") : null;
      const nb = person(X, "neighbour", at.wide ? 73 : 40, -1, "sit");
      const gi = at.wide ? person(X, "girl", 32, 1, "sit") : person(X, "girl", 56, -1, "stand");
      lampsOver(X);
      await wait(X, 1500);
      const t = thing(X, "piece", 0, nb.x - 14, 6);
      give(X, nb, t, "f");
      fadeTo(X, t.a.el, 0, 1, 300);
      for (let i = 0; i < 3; i++) {
        stance(X, nb, "take"); await wait(X, 1600);
        stance(X, nb, "eat"); await wait(X, 2200);
      }
      await vanish(X, t);
      stance(X, nb, "sit");
      await wait(X, 4000);
      void fa; void gi;
      return;
    }
    const storm = P.storm, [sx, su] = glassSpot(at, P);
    // in a storm all are close to the wall: the mother sits, well clear of the girl
    const fa = at.wide ? person(X, "father", storm ? 43 : 54, 1, "sit") : null;
    const mo = at.wide ? person(X, "mother", storm ? 53 : 70, 1, storm ? "sit" : "stand") : null;
    const gx = storm ? (at.wide ? 69 : 40) : at.wide ? Math.max(at.pc + at.rx + 5, sx - 12) : at.pc + at.rx + 5;
    // made first, so that her hands lie on it; it comes with her
    const box = thing(X, "box", SHUT, 0, 0);
    fadeTo(X, box.a.el, 0, 1);
    const gi = person(X, "girl", gx, 1, "boxhold", { up: 0 });
    give(X, gi, box, "both", 0, -2);
    const fronts = lampsOver(X);
    await wait(X, 900);
    const nb = person(X, "neighbour", at.aw - 8, -1, storm ? "clutch" : "hold");
    const glass = thing(X, "glass", 0, 0, 0);
    const stop = gx + (storm && !at.wide ? 14 : 20);
    if (storm) {
      fadeTo(X, glass.a.el, 0, 0, 1);
      const chest = () => [nb.x - 3, bodyOf("neighbour", "clutch").hip + 3];
      const small = steadyGlowHtml(16, nb.a.w / 2 + 6, nb.a.h / 2 + 4);
      nb.a.el.fl.insertAdjacentHTML("beforeend", small);
      const under = nb.a.el.fl.lastElementChild;
      under.dataset.look = "under-coat";
      await walkPast(X, nb, stop, { kind: "run", speed: 90, cycle: 300, end: "hold" });
      place(X, glass, ...chest());
      under.remove();
      give(X, nb, glass, "f", 0, 1);
      await $(fadeTo(X, glass.a.el, 0, 1, 400));
    } else {
      give(X, nb, glass, "f", 0, 1);
      fadeTo(X, glass.a.el, 0, 1);
      await walk(X, nb, stop, { kind: "tc", speed: 17, cycle: 800, end: "hold" });
    }
    await wait(X, 800);
    // the box with both hands; he raises the glass and his other hand takes it
    stance(X, gi, "offer");
    stance(X, nb, "lift");
    await wait(X, 900);
    give(X, nb, box, "b", 0, -3);
    await wait(X, 600);
    stance(X, gi, "stand");
    await wait(X, 800);
    // he gives her the glass, from his hand to hers
    stance(X, gi, "offer");
    stance(X, nb, "lower");
    await wait(X, 700);
    letGo(X, glass);
    await $(glide(X, glass, ...handSpot(gi, "f", 0, 1, gi.pose, gi.x), 300));
    give(X, gi, glass, "f", 0, 1);
    await wait(X, 800);
    stance(X, nb, "boxhold");
    give(X, nb, box, "both", 0, -2);
    if (storm) await walk(X, gi, sx - bodyOf("girl", "low").f[0], { kind: "c", speed: 30, end: "low", face: 1 });
    stance(X, gi, "low", 1);
    await wait(X, 300);
    letGo(X, glass);
    await $(glide(X, glass, sx, su, 500));
    stageSet(X, { glass: [sx, su] });
    diaryMark(D, "glass");
    glass.a.el.remove();
    stance(X, gi, "knee");
    await wait(X, 5000);
    void gm; void fa; void mo; void fronts;
  },
};
// The neighbour's glass: the eleventh light, in the row.
function glassSpot(at, P) {
  if (P.storm) return [at.lamps[at.lamps.length - 1][0] + 8, 4];
  const from = at.lamps[at.sill + at.step][0];
  return [at.wide ? Math.max(at.pc + at.rx + 10, Math.min(at.pc + at.rx + 17, from - 8)) : at.pc + at.rx + 10, 0];
}

// No card for it: the girl and the mother along the bottom of the screen.
async function along(X) {
  const { C, P, run } = X, w = innerWidth, y = X.floor, speed = Math.max(34, (w + 120) / 30);
  X.card = { l: 0 };
  const mo = person(X, "mother", -20, 1, P.dark ? "p0" : "c0"), gi = person(X, "girl", -42, 1, P.dark ? "p0" : "stand");
  if (P.dark) for (const p of [mo, gi]) {
    const t = thing(X, "lamp", P.blow ? 6 : LIT, 0, 0);
    give(X, p, t, "f", 0, 0);
    give(X, p, thing(X, "shield", 0, 0, 0), "b", 1, -2); // the other hand round the flame
    t.a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(P.fog ? 36 : 30, t.a.w / 2 + 3, 4, P.fog ? { bg: FOG_BG } : {}));
  } else give(X, mo, thing(X, "basket", 0, 0, 0), "both", 2, -3);
  const end = w / 2 + 40, dist = end + 20;
  const go = (p, kind) => walk(X, p, p.x + dist + 22, { kind, speed, end: kind === "w" ? "stand" : kind + "1", cycle: 560 });
  await Promise.all([go(mo, P.dark ? "p" : "c"), go(gi, P.dark ? "p" : "w")]);
  void C; void run; void y;
}

async function diwali(run, ctx) {
  const P = planOf(ctx), scenes = sceneOf(ctx);
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "dwDate", { turn: 0 });
  const scene = scenes[D.turn % scenes.length];
  const s = { P, scene, stage: P.pattern, lamps: Array(10).fill(P.lit ? true : null), glass: P.lit && D.st.glass ? null : null, basket: null, tree: false, leaves: null, longStep: false };
  const d = houseFor(run, s);
  const card = d && DECOR.forPass(run.owner).find((c) => c.el === s.el);
  const at = card && stageOn(card.width, P);
  if (at && P.lit && D.st.glass) { s.glass = glassSpot(at, P); DECOR.redraw(d); }
  const L = card && at ? cardLeg(card, -1, 14) : edgeLeg(-1, 40);
  return castPass(run, { legs: card && at ? [L] : null }, async (C) => {
    const X = { run, ctx, P, C, D, look: LOOKS.of(ctx), all: [], d, s, at, card, floor: card && at ? card.top - (card.cap ? 2 : 0) : L.y };
    if (!at || !card) { await along(X); return true; }
    if (!(await C.wait(300))) return false;
    if (scenes.length > 1) D.turn++;
    if (d && !d.dead) d.data.s.scene = scene;
    let drips = null;
    if (P.rain) drips = Array.from({ length: 1 + Math.floor((at.roofEnd - 47) / 13) }, (_, i) => Math.min(at.roofEnd - 1, 46 + i * 13)).map((x) => { const t = thing(X, "drip", 0, x, 17, "drip"); C.cycle(t.a, 0, 4, 640, 1); return t; });
    await SCENES[scene](X);
    const gone = C.actors.map((a) => C.move(a.el, [{ opacity: +getComputedStyle(a.el).opacity }, { opacity: 0 }], 600));
    await Promise.all(gone);
    void drips;
    return true;
  });
}

defineSeason({
  id: "diwali-us",
  name: "Diwali",
  since: "0.3.4",
  version: 2,
  aka: ["Festival of Lights"],
  cultures: ["usa"],
  date: DATE.diwali(),
  region: ["Indian American communities", "South Asian American communities"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: diwali,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "the mother with a lamp", select: '[data-sf-actor="dw-mother"]' },
    decor: { name: "the house front", id: "dw-house", min: 1 },
  },
  internals: { ART, DW_PAL, WHO, POSES, IDX, sceneOf, planOf, stageOn, glassSpot, bodyOf, figFrame, patternRows, LAMPS, SPRITES },
});
} // end of the show's own code
}
