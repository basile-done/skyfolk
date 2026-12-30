// Skyfolk 0.3.5, show file "mothers-day-us": built from src/seasons/mothers-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "mothers-day-us";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, NAMES, PAL, blank, blankFirst, bob, byTop, castPass, cell, defineSeason, diaryMark, diaryOf, dots, fadeIn, fadeOut, firstBox, follow, frameHtml, glowHtml, grid, lazyArt, line, mirror, nod, onActor, onCardEl, out, ownCard, pen, px, safe, stamp, wearFrame, windOf } = K;
{ // the show's own code
// mothers-day-us: Mother's Day in the USA, the second Sunday of May (a card with a crooked red heart, a pink carnation, breakfast in bed, a meal, a bunch for the grandmother)
//
// One family in one room on one card: a window that shows the weather, a door,
// and what the scene needs (a table, a bed, a shelf). Small hours: the boy
// draws his card and hides it from a step on the stairs. Dawn: breakfast in
// bed. Morning: the card and the pink carnation, and a hug that squashes it.
// Afternoon: a meal, then a bunch for the grandmother, in turns. Dusk and
// night: the card on the shelf, the carnation in the vase. No white flower, no
// writing, no umbrella. The family, the breakfast in bed, the hours and the
// weather are the show's own.

// ---- art: one palette, a letter for each thing
const MD_PAL = {
  ...PAL,
  1: "#9c6541", 2: "#aa7049", 3: "#9a6440", 4: "#7c4d33", 5: "#b07a55", // skins: mother, boy, sister, father, grandmother
  6: "#231815", 7: "#513a32", 8: "#c4c4cc", 9: "#8e8e98", // black curls and their light, grey curls and their shade
  K: "#140d0b", M: "#5e1f1a", Q: "#e06f86", // eyes, mouth, tongue
  B: "#3f7cc9", C: "#2b4a78", // blue blouse, skirt
  G: "#d8d4ee", g: "#7b66ad", // the striped dressing gown
  Y: "#f4c531", J: "#4b5d92", // the yellow jumper, trousers
  P: "#a5d8c9", q: "#d9557a", // pyjamas and their dots
  E: "#3f9d57", // the green dress
  w: "#f3f2ea", R: "#c4573a", Z: "#4d4854", // white shirt, apron, dark trousers
  O: "#dd7c93", // the rose dress
  U: "#2f5f9c", V: "#c99d10", X: "#2e7a43", I: "#d9d5c4", // thick jumpers: mother, boy, sister, father
  y: "#e8b21c", // rain coat
  c: "#6d5b8e", // winter coat
  F: "#3b2a20", r: "#b7445a", // shoes, slippers
  p: "#ef7fae", d: "#c63a68", e: "#3f8a3a", z: "#d62f3a", // carnation pink, its shade, stem, red
  H: "#fbf7ec", h: "#d8d1bd", // paper
  u: "#e8b890", // the finger laid on the lips
  W: "#c98a4c", D: "#8d5a2e", T: "#e8c07a", // wood, dark wood, toast crumb
  N: "#dfe8f5", a: "#9db2c8", // snow, frost and steam edge
  x: "#e9dcc0", j: "#cbb894", // wall, its shade
  L: "#b9d8ea", l: "#6fa9d6", m: "#8b98a8", t: "#8a5a34", // glass, rain, metal, bark
  f: "#8fc4b4", // the quilt
};
const draw = (w, h, f) => { const g = grid(w, h); f(g, ...pen(g)); return out(g); };
const thick = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0, y0 + 1, x1, y1 + 1, ch); };

// ---- the family. A figure faces right. Hands are offsets from the shoulder
// point [dx, dy]; dy down.
const WHO = {
  mother: { name: "mother", W: 30, H: 29, cx: 14, leg: 9, torso: 9, head: 8, skin: "1", hair: "curls", top: "B", skirt: "C" },
  father: { W: 24, H: 31, cx: 11, leg: 11, torso: 10, head: 8, skin: "4", hair: "none", top: "w", trousers: "Z", apron: "R" },
  gran: { W: 24, H: 28, cx: 11, leg: 8, torso: 9, head: 8, skin: "5", hair: "grey", top: "O", skirt: "O", glasses: true },
  sister: { W: 24, H: 24, cx: 11, leg: 7, torso: 7, head: 7, skin: "3", hair: "puffs", top: "E", skirt: "E" },
  boy: { W: 22, H: 22, cx: 10, leg: 4, torso: 6, head: 7, skin: "2", hair: "boy", top: "Y", trousers: "J" },
};
const rest = (s) => ({ f: [2, s.torso - 2], b: [-3, s.torso - 2] });
function figure(s, p, o = {}) {
  const g = grid(s.W, s.H), [P, H, V] = pen(g), cx = s.cx + (p.shift || 0), S = s.skin;
  const legs = p.legs || "stand", base = s.H - 1;
  const low = legs === "kneel" ? s.leg - 3 : legs === "sit" ? s.leg - Math.ceil(s.leg / 2) - 1 : legs === "half" ? 2 : legs === "lie" ? s.leg - 2 : 0;
  const tip = legs.startsWith("tip"), hip = s.H - s.leg + low - (tip ? 2 : 0), top = hip - s.torso, lean = p.lean || 0;
  const coat = o.coat, gown = o.gown, pj = o.pj;
  const body = coat || (gown ? "G" : pj ? "P" : o.knit || s.top), under = coat ? coat : gown ? "G" : pj ? "P" : s.skirt ? s.skirt : s.trousers;
  const sleeve = coat || (gown ? "G" : pj ? "P" : o.knit || (s.top === "w" ? "h" : s.top));
  const shoe = o.slippers ? "r" : "F", skirted = !!(s.skirt || coat || gown);
  const legCol = skirted ? S : under;
  const hands = { ...rest(s), ...(p.f ? { f: p.f } : {}), ...(p.b ? { b: p.b } : {}) };
  const sh = [cx + lean, top + 1];
  const arm = (side, from) => {
    const [hx, hy] = [sh[0] + hands[side][0], sh[1] + hands[side][1]], x0 = sh[0] + from;
    thick(g, x0, sh[1], hx, hy, sleeve);
    if (o.short) line(g, Math.round((x0 + hx) / 2), Math.round((sh[1] + hy) / 2) + 1, hx, hy + 1, S), line(g, Math.round((x0 + hx) / 2), Math.round((sh[1] + hy) / 2), hx, hy, S);
    for (let dx = 0; dx < 2; dx++) for (let dy = 0; dy < 2; dy++) P(hx + dx, hy + dy, S);
  };
  if (!p.noBack && !p.cover && !p.folded) arm("b", -2);
  // legs and feet
  const foot = (x, y) => H(x, x + 2, y, shoe);
  if (legs === "kneel") {
    for (let y = hip; y < s.H; y++) H(cx - 3, cx + 2, y, under);
    for (let y = s.H - 2; y < s.H; y++) H(cx + 3, cx + 4, y, under);
    H(cx - 6, cx - 4, s.H - 1, shoe);
  } else if (legs === "sit" || legs === "half") {
    const reach = legs === "sit" ? 4 : 2;
    for (let y = hip; y < hip + 2; y++) H(cx - 2, cx + reach, y, under);
    for (let y = hip + 2; y < s.H - 1; y++) { H(cx + reach - 1, cx + reach, y, legCol); if (skirted && y < hip + 4) H(cx - 1, cx + reach, y, under); }
    foot(cx + reach - 1, s.H - 1);
  } else if (legs === "lie") {
    for (let y = hip; y < s.H; y++) H(cx - 2, cx + 6, y, under);
  } else if (tip) { // heels well up, only the toes on the floor; a step lifts one foot
    [[-3, "tipw1"], [1, "tipw2"]].forEach(([dx, step]) => {
      const x = cx + dx, b = base - (legs === step ? 1 : 0);
      for (let y = hip; y < b - 3; y++) H(x, x + 1, y, legCol);
      H(x, x + 1, b - 3, S); H(x, x + 1, b - 2, shoe); P(x + 1, b - 1, shoe); H(x + 1, x + 2, b, shoe);
    });
  } else {
    const spread = legs === "walk1" ? 2 : legs === "walk2" ? 1 : 0;
    for (let y = hip; y < base; y++) {
      const k = Math.round((spread * (y - hip + 1)) / Math.max(1, base - hip));
      H(cx - 2 - k, cx - 1 - k, y, legCol); H(cx + 1 + k, cx + 2 + k, y, legCol);
    }
    if (legs === "hopL") { foot(cx - 3, base - 2); foot(cx + 1, base); } else if (legs === "hopR") { foot(cx - 3, base); foot(cx + 1, base - 2); }
    else { foot(cx - 2 - spread - 1, base); foot(cx + 1 + spread, base); }
    if (skirted) for (let y = hip; y <= hip + Math.min(4, s.leg - 3) + (coat ? 1 : 0); y++) { const k = y - hip > 1 ? 1 : 0; H(cx - 3 - k, cx + 2 + k, y, under); }
  }
  // torso, leaning from the hip
  for (let y = top; y < hip; y++) {
    const k = Math.round((lean * (hip - y)) / s.torso);
    H(cx - 3 + k, cx + 2 + k, y, body);
    if (pj && (y - top) % 2 === 1) { P(cx - 2 + k + ((y - top) % 3), y, "q"); P(cx + 1 + k, y, "q"); }
  }
  if (s.apron && !coat) { for (let y = top + 3; y < hip + 5; y++) H(cx - 1, cx + 3, y, s.apron); V(cx + 2 + lean, top, top + 3, s.apron); }
  if (o.knit && !coat) H(cx - 1 + lean, cx + 1 + lean, top, "h");
  if (pj && legs !== "lie") for (let y = hip; y < (tip ? base - 4 : base); y += 2) { P(cx - 2, y, "q"); P(cx + 2, y, "q"); }
  // the head
  if (p.headOnly) for (const row of g) row.fill(".");
  const n = s.head, hx0 = cx - Math.floor(n / 2) + lean + (p.head ? p.head[0] : 0), hy0 = top - n + (p.head ? p.head[1] : 0), hx1 = hx0 + n - 1;
  H(cx - 1 + lean, cx + lean, top - 1, S);
  for (let y = 0; y < n - 1; y++) H(hx0 + (y === 0 ? 1 : 0), hx1 - (y === 0 ? 1 : 0), hy0 + y, S);
  H(hx0 + 1, hx1 - 1, hy0 + n - 1, S);
  const ey = hy0 + Math.floor(n / 2) - 1 + (p.look === "down" ? 1 : 0), e1 = hx1 - 1, e0 = hx1 - 4 + (n < 8 ? 1 : 0);
  if (s.glasses) { H(e0 - 1, e1 + 1, ey + 1, "m"); for (const x of [e0 - 1, e0 + 1, e1 - 1, e1 + 1]) P(x, ey, "a"); P(e0, ey - 1, "a"); P(e1, ey - 1, "a"); }
  if (p.eyes === "shut") { H(e0 - 1, e0, ey, "K"); H(e1, e1 + (n < 8 ? 0 : 1), ey, "K"); } else { P(e0, ey, "K"); P(e1, ey, "K"); }
  const my = ey + 3 - (n < 8 ? 1 : 0), m = p.mouth || "smile";
  if (m === "o") { H(e0 + 1, e0 + 2, my, "M"); H(e0 + 1, e0 + 2, my - 1, "M"); }
  else if (m === "smile") { H(e0, e1 - 1, my, "M"); P(e0 - 1, my - 1, "M"); P(e1, my - 1, "M"); }
  else { H(e0, e1 - 1, my, "M"); if (m === "tongue") { H(e1 - 1, e1, my, "Q"); P(e1, my + 1, "Q"); } }
  // hair
  const hair = s.hair, up = o.windy ? 1 : 0;
  if (hair === "curls" || hair === "grey") {
    const c = hair === "grey" ? "8" : "6", d = hair === "grey" ? "9" : "7";
    for (let x = hx0 - 1; x <= hx1; x++) P(x, hy0 - 2 + (Math.abs(x - hx0) % 3 === 2 ? 1 : 0), c);
    H(hx0 - 1, hx1 + 1, hy0 - 1, c); H(hx0 - 1, hx1, hy0, c);
    const long = hair === "curls" ? n : n - 3;
    for (let y = 1; y <= long; y++) H(hx0 - 2 + (y % 3 === 0 ? 1 : 0), hx0 + (y < 4 ? 1 : 0), hy0 + y, c);
    for (let y = -1; y <= long - 1; y += 2) P(hx0 - 1 + (y < 1 ? y + 3 : 0), hy0 + y, d);
    P(hx0 + 4, hy0 - 1, d);
    if (up) for (let i = 0; i < 3; i++) line(g, hx0 + 4 * i, hy0 - 3, hx0 - 4 + 4 * i, hy0 - 7 + (i % 2), c);
  } else if (hair === "puffs") {
    H(hx0, hx1, hy0 - 1, "6"); H(hx0, hx1 - 1, hy0, "6"); for (let y = 1; y < 4; y++) H(hx0 - 1, hx0, hy0 + y, "6");
    for (const x of [hx0 - 2, hx1 - 2]) { H(x + 1, x + 2, hy0 - 4, "6"); H(x, x + 3, hy0 - 3, "6"); H(x, x + 3, hy0 - 2, "6"); P(x + 1, hy0 - 3, "7"); H(x + 1, x + 2, hy0 - 1, "Q"); }
  } else if (hair === "boy") {
    for (let x = hx0; x <= hx1; x += 2) P(x, hy0 - 2, "6");
    H(hx0 - 1, hx1, hy0 - 1, "6"); H(hx0 - 1, hx1 - 1, hy0, "6"); P(hx1, hy0, "6");
    for (let y = 1; y < 4; y++) H(hx0 - 1, hx0 + (y < 2 ? 1 : 0), hy0 + y, "6");
    P(hx0 + 1, hy0 - 1, "7"); P(hx0 + 4, hy0 - 1, "7");
  } else H(hx0 + 2, hx0 + 4, hy0, "5");
  if (o.hood) { // the rain coat's hood, round the face
    H(hx0, hx1, hy0 - 3, "y"); H(hx0 - 2, hx1 + 1, hy0 - 2, "y"); H(hx0 - 2, hx1 + 1, hy0 - 1, "y");
    for (let y = 0; y <= n; y++) H(hx0 - 2, hx0, hy0 + y, "y");
    H(hx0, hx1 - 2, hy0 + n, "y"); V(hx1 + 1, hy0, hy0 + 2, "y");
  }
  if (o.hat) { H(hx0, hx1 - 1, hy0 - 4, "c"); for (const y of [-3, -2]) H(hx0 - 1, hx1, hy0 + y, "c"); H(hx0 - 2, hx1 + 2, hy0 - 1, "c"); H(hx0 - 1, hx1, hy0 - 2, "z"); }
  if (o.snow) { const t = o.hat ? hy0 - 5 : hy0 - 4; H(hx0, hx1 - 1, t, "N"); H(hx0 - 1, hx1, t + 1, "N"); H(hx0 - 2, hx0 - 1, o.hat ? hy0 - 2 : hy0, "N"); H(hx1 + 1, hx1 + 2, hy0 - 2, "N"); H(cx - 4, cx - 2, top, "N"); H(cx + 1, cx + 3, top, "N"); H(cx - 4, cx - 3, top + 1, "N"); }
  if (p.pin && !p.headOnly) flat(g, cx + lean, top + 1);
  if (p.over) p.over(g, cx + lean, top);
  // hands at the face: the elbows out, the lighter palms on the mouth or under the chin
  const elbow = (from, x, y, px_, py) => { thick(g, sh[0] + from, sh[1], sh[0] + x, sh[1] + y, sleeve); thick(g, sh[0] + x, sh[1] + y, px_, py, sleeve); for (const y of [py, py + 1]) H(px_, px_ + 1, y, "u"); };
  if (p.folded) { // the arms bent, the two hands clasped in front of her
    for (const [x0, x1] of [[cx - 3, cx], [cx + 3, cx + 3]]) { thick(g, x0, top + 2, x0, top + 4, "C"); thick(g, x0, top + 4, x1, top + 5, "C"); }
    for (let y = top + 5; y <= top + 7; y++) H(cx, cx + 4, y, S);
    H(cx + 1, cx + 3, top + 6, "4"); P(cx + 2, top + 5, "4"); P(cx + 2, top + 7, "4");
  } else if (p.pinning) { // the flower on her breast, her hand on it
    flat(g, cx, top + 1);
    thick(g, sh[0] + 1, sh[1], cx + 4, top + 5, "C"); thick(g, cx + 4, top + 5, cx + 4, top + 3, "C");
    for (let y = top + 2; y <= top + 4; y++) H(cx + 3, cx + 5, y, S);
  } else if (p.cover) { elbow(1, 5, 3, e1 - 1, my - 1); elbow(-2, -5, 3, e0 - 1, my - 1); }
  else if (p.underChin) { // the chin in her hand: the forearm up, the fingers along the jaw
    const y = my + 2;
    thick(g, sh[0] + 1, sh[1], sh[0] + 5, sh[1] + 4, sleeve); thick(g, sh[0] + 5, sh[1] + 4, e1, y + 2, sleeve);
    H(e1 - 3, e1 + 1, y, S); H(e1 - 1, e1 + 1, y + 1, S); H(e1 - 3, e1 - 1, y + 1, "K"); V(e1 + 2, my, y + 1, S); V(e1 + 3, my, y + 1, "K"); P(e1 + 2, my - 1, "K");
  }
  else arm("f", 1);
  if (p.finger) { // a finger on the lips, the fist under the chin, lighter than the face, a dark edge round both
    for (let y = my - 1; y <= my + 1; y++) P(e0 + 1, y, "u");
    V(e0 + 2, my, my + 1, "4");
    for (const y of [my + 2, my + 3]) { H(e0, e0 + 2, y, "u"); P(e0 - 1, y, "4"); P(e0 + 3, y, "4"); }
    H(e0, e0 + 2, my + 4, "4");
  }
  if (gown) g.forEach((row) => row.forEach((c, x) => { if (c === "G" && (x >> 1) % 2) row[x] = "g"; }));
  return out(g);
}
// the pinned carnation, squashed or whole, its top left at (x, y)
function flat(g, x, y) {
  const [P, H] = pen(g);
  H(x, x + 4, y, "p"); P(x - 1, y + 1, "p"); H(x, x + 4, y + 1, "d"); P(x + 5, y + 1, "p"); H(x + 1, x + 3, y + 2, "p"); P(x + 2, y + 3, "e"); P(x + 3, y + 3, "e");
}

// ---- the poses (by name) of each
const walk = (hold) => [{ legs: "walk1", ...hold }, { legs: "walk2", ...hold }];
function poses(name) {
  const s = WHO[name], t = s.torso;
  const carry = { f: [6, 3], b: [3, 4] };
  const P = {
    stand: {}, walk0: { legs: "walk1", f: [4, t - 3], b: [-5, t - 3] }, walk1: { legs: "walk2" }, walk2: { legs: "walk1", f: [0, t - 2], b: [-1, t - 2] }, walk3: { legs: "walk2" },
    carry: { f: carry.f, b: carry.b }, carry0: walk(carry)[0], carry1: walk(carry)[1],
    reach: { f: [8, 1] }, reachHigh: { f: [7, -3] }, reachLow: { f: [7, 4] },
    both: { f: [7, 1], b: [5, 2] },
  };
  if (name === "boy") Object.assign(P, {
    give: { f: [7, 0], b: [-5, 2] }, give0: { legs: "walk1", f: [7, 0], b: [-5, 2] }, give1: { legs: "walk2", f: [7, 0], b: [-5, 2] },
    behind: { f: [2, 4], b: [-5, 2] }, hopL: { legs: "hopL", f: [4, 1], b: [-5, 2] }, hopR: { legs: "hopR", f: [4, 1], b: [-5, 2] },
    out: { f: [7, 0] },
    kneel: { legs: "kneel", f: [6, 2], b: [3, 3], mouth: "tongue", look: "down" }, draw2: { legs: "kneel", f: [8, 2], b: [3, 3], mouth: "tongue", look: "down" },
    hear: { legs: "kneel", f: [6, 2], b: [3, 3], mouth: "o", head: [1, -1] },
    sprawl: { legs: "kneel", lean: 5, head: [2, 3], f: [8, 2], b: [6, 3], eyes: "shut", mouth: "flat" },
    peek: { legs: "kneel", lean: 2, head: [1, 1], f: [7, 4], b: [3, 5] },
    kneelTake: { legs: "kneel", f: [7, -1], b: [2, 3] }, kneelShh: { legs: "kneel", f: [2, 0], b: [-6, 2], mouth: "flat", finger: true },
    tray: { legs: "tip", f: [7, 0], b: [4, 1] }, tray0: { legs: "tipw1", f: [7, 0], b: [4, 1] }, tray1: { legs: "tipw2", f: [7, 0], b: [4, 1] },
    tip: { legs: "tip", f: [7, -2], b: [4, -1], mouth: "flat" }, tipLow: { legs: "tip", f: [7, 1], b: [4, 2], mouth: "o" },
    sit: { legs: "sit", f: [4, 3], b: [2, 3] }, bite: { legs: "sit", f: [3, -2], b: [2, 3], mouth: "o" }, chew: { legs: "sit", f: [5, 1], b: [2, 3] },
    plate: { legs: "sit", f: [7, 1], b: [3, 3] }, eat: { legs: "sit", f: [3, -2], b: [7, 1], mouth: "o" },
    grab: { legs: "sit", f: [9, 0], b: [7, 1], mouth: "o", lean: 2 },
    mouth: { cover: true, mouth: "o" }, // both hands on his mouth
    ladle: { f: [8, -4] }, ladle2: { f: [9, -2] },
    hold: { f: [4, 2], b: [2, 3] },
  });
  if (name === "mother") Object.assign(P, {
    kneel: { legs: "kneel" }, take: { legs: "kneel", f: [7, 2] }, read: { legs: "kneel", f: [6, 2], b: [4, 3], look: "down", head: [1, 1] },
    open: { legs: "kneel", f: [8, 7], b: [3, 7], look: "down", head: [1, 1], mouth: "o" },
    kneelPin: { legs: "kneel", pinning: true, b: [1, 3], look: "down" }, kneelOut: { legs: "kneel", f: [8, 2] },
    lie: { legs: "lie", lean: -3, head: [-1, 1], f: [7, 3], b: [4, 3] }, smileShut: { legs: "lie", lean: -3, head: [-1, 1], f: [7, 3], b: [4, 3], eyes: "shut" },
    wow: { legs: "lie", f: [8, -9], b: [-8, -9], mouth: "o", head: [0, -1] }, inbed: { legs: "lie", f: [7, 3], b: [4, 3] },
    sit: { legs: "sit", f: [5, 4], b: [3, 4] }, half: { legs: "half", lean: 2, f: [7, 2], b: [3, 5] },
    reachJug: { legs: "half", lean: 3, f: [10, 3], b: [2, 6], mouth: "o" }, fold: { legs: "sit", folded: true },
    eat: { legs: "sit", f: [3, -2], b: [3, 4], mouth: "o" }, holdPlate: { legs: "sit", f: [7, 3], b: [3, 4] },
    share: { legs: "sit", f: [-7, 4], b: [7, 3], head: [-1, 0] },
    hidden: { f: [2, t - 2], b: [-5, 4] }, out: { f: [8, 2], b: [5, 3] },
    finger: { f: [7, -3] }, chin: { underChin: true, b: [2, 3], head: [1, 0], look: "down" },
  });
  if (name === "sister") Object.assign(P, {
    give: { f: [7, -1] }, shh: { f: [2, 0], mouth: "flat", finger: true }, press: { f: [10, -2], b: [9, -2], lean: 1 }, pressUp: { f: [10, -5], b: [9, -5], lean: 1 }, low: { f: [7, 0], b: [4, 1] },
    sit: { f: [5, 3], b: [2, 3] }, eat: { f: [3, -2], b: [4, 3], mouth: "o" }, fan: { f: [7, -3] }, fan2: { f: [8, 1] },
    tray: { f: [7, 2], b: [4, 3] }, tray0: { legs: "walk1", f: [7, 2], b: [4, 3] }, tray1: { legs: "walk2", f: [7, 2], b: [4, 3] },
  });
  if (name === "father") Object.assign(P, {
    coat0: { legs: "walk1", f: [8, 1] }, coat1: { legs: "walk2", f: [8, 1] },
    dish: { f: [7, 3], b: [4, 4] }, dish0: { legs: "walk1", f: [7, 3], b: [4, 4] }, dish1: { legs: "walk2", f: [7, 3], b: [4, 4] },
    ladle: { lean: 2, head: [-2, 0], f: [8, -3], look: "down" }, ladle2: { lean: 2, head: [-2, 0], f: [9, -1], look: "down" },
    eat: { f: [3, -2], b: [4, 4], mouth: "o" },
  });
  if (name === "gran") Object.assign(P, { take: { f: [8, 2], b: [5, 3] }, eat: { f: [3, -2], b: [4, 3], mouth: "o" }, sit: { f: [5, 4], b: [2, 4] } });
  return P;
}
const NAMES = Object.fromEntries(Object.keys(WHO).map((n) => [n, Object.keys(poses(n))]));
const HANDS = Object.fromEntries(Object.keys(WHO).map((n) => [n, poses(n)]));
// ---- the two hugs and the arm in arm, drawn on the mother's own grid
// each keeps the jumper worn just before
const own = (o, knit) => (o.knit ? { ...o, knit } : o);
// her hug: kneeling, the boy pressed to her, the flower squashed, her cheek on his curls
function hugFrame(o) {
  const M = WHO.mother, g = grid(M.W, M.H), pose_ = { legs: "kneel", lean: 3, head: [5, 1], eyes: "shut", noBack: true, f: [-1, 6] };
  const back = figure(M, pose_, o), head = figure(M, { ...pose_, headOnly: true }, o);
  const boy = figure(WHO.boy, { legs: "kneel", head: [3, 5], f: [9, 3], b: [8, 3], eyes: "shut" }, own(o, "V"));
  const top = stamp(blank(M.W, M.H), back, -1, -1);
  const kid = stamp(top, mirror(boy.map((r) => r.slice(1, -1))), M.cx, M.H - WHO.boy.H);
  const G = stamp(kid, head, -1, -1).map((r) => [...r]);
  // her arm round him, and the flower between them
  const sh = [M.cx + 1, M.H - 3 - M.torso + 1];
  thick(G, sh[0] - 2, sh[1] + 4, sh[0] + 9, sh[1] + 6, o.knit || "B");
  for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(G, sh[0] + 10 + x, sh[1] + 6 + y, "1");
  flat(G, M.cx - 1, sh[1] + 1);
  return out(G);
}
// two women in each other's arms, the boy squeezed in between
function embraceFrame(o) {
  const M = WHO.mother, g = grid(M.W, M.H);
  const a = figure(M, { noBack: true, f: [-1, 7], head: [3, 0], eyes: "shut" }, o).map((r) => r.slice(1, -1));
  const b = figure(WHO.gran, { noBack: true, f: [-1, 7], head: [3, 0], eyes: "shut" }, own(o, "O")).map((r) => r.slice(1, -1));
  let rows = stamp(stamp(blank(M.W, M.H), a, -7, 0), mirror(b), 11, M.H - WHO.gran.H);
  const G = rows.map((r) => [...r]);
  const y = M.H - M.leg - M.torso + 1;
  // their arms round each other, behind the boy's head
  thick(G, 8, y + 1, 21, y + 2, o.knit || "B"); thick(G, 21, y + 4, 8, y + 5, "O");
  for (const [x, c, d] of [[22, "1", 2], [6, "5", 5]]) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(G, x + i, y + d + j, c);
  const boy = figure(WHO.boy, { f: [4, 0], b: [-5, 0] }, own(o, "V")).map((r) => r.slice(1, -1));
  return stamp(out(G), boy, 5, M.H - WHO.boy.H);
}
function armInArm(o) {
  const M = WHO.mother;
  const a = figure(M, { legs: "sit", f: [7, 6], b: [-2, 6], pin: true, mouth: "smile" }, o).map((r) => r.slice(1, -1));
  const b = figure(WHO.gran, { legs: "sit", f: [3, 6], b: [-2, 6] }, own(o, "O")).map((r) => r.slice(1, -1));
  let rows = stamp(stamp(blank(M.W, M.H), a, -5, 0), mirror(b), 9, M.H - WHO.gran.H);
  const G = rows.map((r) => [...r]);
  const y = M.H - 5 - M.torso;
  thick(G, 9, y + 3, 17, y + 5, "O");
  for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(G, 17 + i, y + 5 + j, "5");
  return out(G);
}
const MOTHER_EXTRA = ["hug", "embrace", "arms"];
function sheet(name, o) {
  const P = poses(name), rows = NAMES[name].map((k) => figure(WHO[name], { ...P[k], pin: o.pin }, o));
  if (name === "mother") rows.push(hugFrame(o), embraceFrame(o), armInArm(o));
  return rows;
}
const frameOf = (name, pose) => { const i = NAMES[name].indexOf(pose); return i >= 0 ? i : NAMES[name].length + MOTHER_EXTRA.indexOf(pose); };

// ---- things
const PETALS = [".p.p.p.", "ppdpdpp", "pdpppdp", ".ppdpp.", "..eee.."];
const carnationRows = () => draw(9, 18, (g, P, H, V) => {
  PETALS.forEach((r, y) => [...r].forEach((c, x) => c !== "." && P(x + 1, y, c)));
  V(4, 5, 17, "e"); H(5, 6, 10, "e"); P(7, 9, "e");
});
// the heart, crooked; `done` 0..3 how far it is drawn
const HEART = [".zz..z.", "zzzzzzz", "zzzzzz.", ".zzzz..", "..zz...", "..z...."];
const cardRows = (done) => draw(9, 9, (g, P, H, V) => {
  for (let y = 0; y < 9; y++) H(0, 8, y, "H");
  V(0, 0, 8, "h");
  HEART.slice(0, [0, 2, 4, 6][done]).forEach((r, y) => [...r].forEach((c, x) => c !== "." && P(x + 1, y + 1, c)));
});
const openRows = () => draw(14, 9, (g, P, H, V) => {
  for (let y = 0; y < 9; y++) H(0, 13, y, "H");
  V(6, 0, 8, "h"); V(7, 0, 8, "h");
  HEART.forEach((r, y) => [...r].forEach((c, x) => c !== "." && P(x + 7, y + 2, c)));
});
const paperRows = (done) => draw(10, 4, (g, P, H) => {
  H(1, 8, 1, "H"); H(0, 9, 2, "H"); H(0, 9, 3, "h");
  if (done > 0) H(3, 4, 1, "z"); if (done > 1) { H(6, 7, 1, "z"); H(3, 7, 2, "z"); } if (done > 2) { H(4, 6, 3, "z"); }
});
// the tray, 20 wide: tilt -1 its left end lower, 1 its right; the cup at cx
const trayRows = (tilt, cx, toast) => draw(22, 9, (g, P, H, V) => {
  const y = (x) => 6 + (tilt < 0 ? (x < 7 ? 1 : x > 14 ? -1 : 0) : tilt > 0 ? (x < 7 ? -1 : x > 14 ? 1 : 0) : 0);
  for (let x = 0; x < 22; x++) { P(x, y(x), "W"); P(x, y(x) + 1, "D"); }
  const c = y(cx + 2);
  H(cx, cx + 3, c - 4, "w"); for (let k = 1; k < 4; k++) H(cx, cx + 3, c - k, "w"); P(cx + 4, c - 3, "w"); P(cx + 4, c - 2, "w"); H(cx + 1, cx + 2, c - 4, "D");
  if (toast) { H(13, 17, y(15) - 1, "W"); H(14, 16, y(15) - 2, "T"); H(13, 17, y(15) - 2, "D"); H(14, 16, y(15) - 3, "D"); H(14, 16, y(15) - 2, "T"); }
  H(8, 11, y(9) - 1, "m"); P(12, y(12) - 1, "m"); P(12, y(12) - 2, "m");
});
const TRAYS = [[0, 9, 1], [-1, 6, 1], [-1, 2, 1], [0, 2, 1], [1, 6, 1], [0, 9, 1], [0, 9, 0]];
const toastRows = () => draw(6, 5, (g, P, H) => { H(1, 4, 0, "D"); for (let y = 1; y < 5; y++) { H(0, 5, y, "D"); H(1, 4, y, "T"); } H(1, 4, 4, "D"); });
const flowerHead = (g, x, y, c) => { const [P, H] = pen(g); P(x + 1, y, c); P(x + 3, y, c); H(x, x + 4, y + 1, c); H(x, x + 4, y + 2, c); H(x + 1, x + 3, y + 3, c); P(x + 2, y + 1, c === "p" ? "d" : "M"); P(x + 1, y + 2, c === "p" ? "d" : "M"); };
// the bunch: round, red and pink heads in a paper cone; upside: held behind, the stems up
const bunchRows = () => draw(15, 17, (g, P, H, V) => {
  for (const [x, y, c] of [[5, 0, "p"], [1, 2, "z"], [9, 2, "z"], [5, 4, "z"], [0, 5, "p"], [10, 5, "p"], [3, 6, "p"], [7, 6, "p"]]) flowerHead(g, x, y, c);
  P(3, 1, "e"); P(11, 1, "e");
  for (let y = 10; y < 15; y++) { const k = y - 10; H(2 + k, 12 - k, y, "H"); P(2 + k, y, "h"); }
  for (let x = 6; x < 9; x++) V(x, 15, 16, "e");
});
const hiddenRows = () => draw(15, 24, (g, P, H, V) => {
  for (const [x, t] of [[4, 0], [7, 1], [10, 0]]) { V(x, t, 12, "e"); V(x + 1, t, 12, "e"); }
  for (let y = 9; y < 14; y++) { const k = 13 - y; H(2 + k, 12 - k, y, "H"); P(12 - k, y, "h"); }
  for (const [x, y, c] of [[1, 14, "p"], [9, 14, "z"], [5, 15, "z"], [0, 17, "z"], [10, 17, "p"], [3, 19, "p"], [7, 19, "z"]]) flowerHead(g, x, y, c);
});
const jugBunchRows = () => stamp(stamp(stamp(blank(15, 24), bunchRows().slice(0, 11).map((r) => r.slice(1, -1)), 0, 0), draw(3, 12, (g, P, H, V) => { for (let x = 0; x < 3; x++) V(x, 0, 11, "e"); }), 6, 10), jugRows(), 3, 24 - jugRows().length);
const dishRows = () => draw(14, 8, (g, P, H) => { H(6, 7, 0, "D"); H(4, 9, 1, "R"); H(2, 11, 2, "R"); H(0, 13, 3, "m"); for (let y = 4; y < 7; y++) H(1, 12, y, "R"); H(3, 10, 7, "R"); H(3, 5, 4, "p"); });
const jugRows = () => draw(8, 9, (g, P, H, V) => { H(1, 5, 0, "L"); V(1, 1, 8, "L"); V(5, 1, 8, "L"); H(1, 5, 8, "l"); V(7, 2, 5, "L"); H(6, 7, 2, "L"); H(6, 7, 5, "L"); });
const plateRows = (food) => draw(10, 5, (g, P, H) => { // food 2 heaped, 1 half, 0 none
  H(0, 9, 3, "w"); H(2, 7, 4, "m");
  if (food > 0) { H(1, 4, 2, "W"); H(2, 3, 1, "W"); P(2, 0, "D"); }
  if (food > 1) { H(5, 8, 2, "e"); H(6, 7, 1, "e"); P(6, 0, "R"); H(4, 5, 1, "T"); }
});
const morselRows = () => draw(5, 3, (g, P, H) => { H(1, 3, 0, "W"); H(0, 4, 1, "W"); P(2, 0, "e"); H(1, 3, 2, "D"); });
const spoonRows = () => draw(9, 3, (g, P, H) => { H(0, 5, 1, "m"); H(6, 7, 0, "W"); H(5, 8, 1, "m"); H(6, 7, 2, "m"); });
// the long ladle over the jug: held top right, its bowl low on the left
const longRows = () => draw(9, 9, (g, P, H) => { line(g, 8, 0, 2, 6, "m"); H(1, 2, 6, "m"); H(0, 3, 7, "m"); H(1, 2, 8, "m"); H(1, 2, 6, "W"); });
const crayonRows = () => draw(2, 6, (g, P, H, V) => { V(0, 0, 4, "z"); V(1, 0, 4, "z"); P(0, 5, "d"); });
// two soft wisps of steam, climbing as the frames turn
const wispRows = (k) => draw(7, 8, (g, P) => {
  for (const x0 of [0, 4]) for (let y = 0; y < 8; y++) {
    const i = (y + k + x0) % 8;
    if (i === 0) continue;
    const x = x0 + [0, 1, 1, 0][i % 4];
    P(x, y, y < 2 ? "a" : "N");
    if (y >= 2) P(x + 1, y, "a");
  }
});
const envelopeRows = () => draw(10, 7, (g, P, H) => { for (let y = 0; y < 7; y++) H(0, 9, y, "H"); line(g, 0, 0, 4, 3, "h"); line(g, 9, 0, 5, 3, "h"); H(0, 9, 6, "h"); });
const coatRows = (c) => draw(9, 13, (g, P, H) => { H(2, 6, 0, c); H(1, 7, 1, c); for (let y = 2; y < 13; y++) H(y > 7 ? 0 : 1, y > 7 ? 8 : 7, y, c); H(3, 5, 1, "F"); for (const y of [4, 7, 10]) P(4, y, "F"); });
const lampRows = (on) => draw(9, 11, (g, P, H, V) => { H(2, 6, 0, on ? "y" : "j"); H(1, 7, 1, on ? "y" : "j"); H(0, 8, 2, on ? "y" : "j"); H(0, 8, 3, on ? "y" : "j"); V(4, 4, 8, "D"); H(2, 6, 9, "D"); H(2, 6, 10, "D"); });
const vaseRows = (full) => draw(11, 18, (g, P, H, V) => {
  for (let y = 9; y < 18; y++) { H(3, 7, y, "l"); } H(2, 8, 9, "L"); V(4, 10, 16, "L");
  if (full) { V(5, 4, 12, "e"); flat(g, 3, 1); P(4, 5, "p"); }
});
// the table, its front over the people behind it: a cloth and two legs
const tableRows = (w) => draw(w, 11, (g, P, H, V) => {
  H(0, w - 1, 0, "W"); H(0, w - 1, 1, "w"); for (let y = 2; y < 5; y++) H(1, w - 2, y, "w");
  for (let x = 2; x < w - 2; x += 4) P(x, 4, "h");
  for (const x of [3, w - 5]) { V(x, 5, 10, "D"); V(x + 1, 5, 10, "D"); }
});
const chairRows = () => draw(9, 18, (g, P, H, V) => { V(0, 0, 17, "D"); V(1, 0, 17, "D"); H(0, 4, 2, "D"); H(0, 4, 6, "D"); H(0, 8, 11, "W"); H(0, 8, 12, "D"); V(7, 13, 17, "D"); V(8, 13, 17, "D"); });
const stoolRows = () => draw(9, 6, (g, P, H, V) => { H(0, 8, 0, "W"); H(0, 8, 1, "D"); V(1, 2, 5, "D"); V(7, 2, 5, "D"); });
// the bed: the headboard behind, the quilt over her in front
const headRows = () => draw(8, 22, (g, P, H, V) => { for (let y = 1; y < 22; y++) H(1, 4, y, "D"); H(2, 3, 0, "D"); V(2, 3, 16, "W"); for (let y = 9; y < 16; y++) H(5, 7, y, "w"); });
const quiltRows = () => draw(44, 14, (g, P, H, V) => {
  H(2, 40, 0, "w"); H(1, 41, 1, "w"); for (let y = 2; y < 10; y++) H(0, 42, y, "f");
  for (let x = 3; x < 42; x += 6) for (let y = 3; y < 9; y += 4) { P(x, y, "H"); P(x + 1, y + 1, "H"); }
  for (let y = 10; y < 12; y++) H(1, 42, y, "D"); V(42, 0, 13, "D"); V(43, 0, 13, "D"); V(1, 12, 13, "D"); V(2, 12, 13, "D");
});
// ---- the room's own pieces
const SKY = { night: "#1f2b52", dawn: "#e0aaa8", morning: "#a8d5f0", afternoon: "#87c0e9", dusk: "#70618f" };
const winRows = () => draw(32, 24, (g, P, H, V) => { // the wall round a frame with a see-through pane
  for (let y = 0; y < 24; y++) H(0, 31, y, "x");
  for (let y = 2; y < 22; y++) H(3, 28, y, "w");
  for (let y = 3; y < 20; y++) H(4, 27, y, ".");
  V(15, 3, 19, "w"); V(16, 3, 19, "w"); H(2, 29, 21, "W"); H(2, 29, 22, "D"); H(0, 31, 23, "j");
});
const openWinRows = () => draw(42, 26, (g, P, H, V) => { // the casements swung out past the frame
  for (let y = 1; y < 25; y++) H(5, 36, y, "x");
  for (let y = 4; y < 21; y++) H(9, 32, y, ".");
  H(8, 33, 3, "w"); H(8, 33, 21, "w"); for (const x of [8, 33]) V(x, 3, 21, "w");
  for (const [a, d] of [[8, -1], [33, 1]]) {
    for (let k = 1; k < 8; k++) { const top = 3 - Math.ceil(k / 3), bot = 21 + Math.ceil(k / 3); V(a + d * k, top, bot, k === 7 ? "w" : "L"); P(a + d * k, top, "w"); P(a + d * k, bot, "w"); P(a + d * k, 12, "w"); }
  }
  H(7, 34, 22, "W"); H(7, 34, 23, "D"); H(5, 36, 24, "j");
});
const branchRows = () => draw(20, 14, (g, P, H) => {
  thick(g, 19, 9, 8, 6, "t"); line(g, 12, 7, 6, 1, "t"); line(g, 9, 6, 2, 9, "t");
  for (const [x, y] of [[4, 0], [0, 8], [5, 11], [10, 2], [2, 3], [13, 11]]) { H(x, x + 2, y + 1, "e"); P(x + 1, y, "e"); P(x + 1, y + 2, "e"); }
});
const starsRows = () => draw(24, 17, (g, P) => { for (const [x, y] of [[2, 2], [8, 6], [15, 1], [20, 8], [5, 12], [18, 14]]) P(x, y, "y"); });
const fallRows = (k) => draw(24, 32, (g, P) => {
  for (let y = 0; y < 32; y++) for (let x = 0; x < 24; x++) {
    const p = y % 8;
    if (k === 0 && x % 4 === 1 && (p === (x % 3) * 2 || p === (x % 3) * 2 + 1)) P(x, y, "l");
    if (k === 1 && x % 7 === 2 && p === 2) P(x, y, "n");
    if (k === 1 && x % 7 === 5 && p === 6) P(x, y, "n");
  }
});
const sillRows = () => draw(28, 4, (g, P, H) => { H(2, 7, 0, "N"); H(0, 27, 2, "N"); H(1, 26, 1, "N"); H(16, 22, 0, "N"); H(0, 27, 3, "a"); });
const frostRows = () => draw(24, 17, (g, P, H, V) => {
  for (let i = 0; i < 9; i++) { H(0, 7 - i, i, "N"); H(16 + i, 23, i, "N"); }
  for (let i = 0; i < 6; i++) { H(0, 5 - i, 16 - i, "N"); H(18 + i, 23, 16 - i, "N"); }
  for (const [x, y] of [[8, 1], [15, 2], [2, 9], [21, 10], [6, 15], [17, 16]]) P(x, y, "N");
});
const DOOR = 19; // wide
// 0 shut, 1 ajar with two faces one above the other, 2 open
const doorRows = (k) => draw(DOOR, 34, (g, P, H, V) => {
  for (let y = 0; y < 34; y++) { H(0, DOOR - 1, y, "D"); }
  for (let y = 2; y < 34; y++) H(2, DOOR - 3, y, k === 2 ? "Z" : "W");
  if (k === 2) { for (let y = 2; y < 34; y++) H(12, DOOR - 3, y, "W"); V(12, 2, 33, "D"); P(14, 19, "y"); return; }
  for (const y of [5, 20]) { H(5, DOOR - 6, y, "D"); H(5, DOOR - 6, y + 10, "D"); V(5, y, y + 10, "D"); V(DOOR - 6, y, y + 10, "D"); }
  H(3, 4, 19, "y"); H(3, 4, 18, "y");
  if (k === 1) {
    for (let y = 2; y < 34; y++) H(2, 9, y, "Z");
    const face = (y, s) => {
      for (let j = 1; j < 8; j++) H(2, 8, y + j, s);
      H(2, 8, y, "6"); H(3, 9, y + 1, "6"); V(2, y + 1, y + 4, "6"); P(4, y + 3, "K"); P(7, y + 3, "K"); H(4, 7, y + 6, "M"); P(3, y + 5, "M"); P(8, y + 5, "M");
    };
    face(12, "3"); H(1, 4, 10, "6"); H(7, 10, 10, "6"); H(2, 3, 11, "6"); H(8, 9, 11, "6"); // the sister, her puffs
    face(22, "2"); for (const x of [2, 4, 6, 8]) P(x, 21, "6");
  }
});
const shelfRows = (card) => draw(30, 6, (g, P, H, V) => { H(0, 29, 0, "W"); H(0, 29, 1, "D"); for (const x of [3, 25]) { V(x, 2, 5, "D"); P(x + 1, 2, "D"); } });
const wallRows = (w, h) => draw(w, h, (g, P, H) => { for (let y = 0; y < h; y++) H(0, w - 1, y, y === h - 1 ? "j" : "x"); });

const one = (rows, o) => ({ frames: rows, pal: MD_PAL, ...o });
const person = (name, o) => ({ frames: sheet(name, o), pal: MD_PAL });
// every dress a figure can wear: [key, name, options]
const DRESSES = {
  mother: ["mother", {}], motherPin: ["mother", { pin: true }], motherGown: ["mother", { gown: true }],
  motherShort: ["mother", { short: true }], motherPinShort: ["mother", { pin: true, short: true }], motherGownShort: ["mother", { gown: true, short: true }],
  motherKnit: ["mother", { knit: "U", slippers: true }], motherPinKnit: ["mother", { pin: true, knit: "U", slippers: true }], motherGownKnit: ["mother", { gown: true, slippers: true }],
  boy: ["boy", {}], boyShort: ["boy", { short: true }], boyKnit: ["boy", { knit: "V", slippers: true }],
  boyPj: ["boy", { pj: true }], boyPjShort: ["boy", { pj: true, short: true }], boyPjKnit: ["boy", { pj: true, slippers: true }],
  sister: ["sister", {}], sisterShort: ["sister", { short: true }], sisterKnit: ["sister", { knit: "X", slippers: true }],
  father: ["father", {}], fatherShort: ["father", { short: true }], fatherKnit: ["father", { knit: "I", slippers: true }],
  gran: ["gran", {}], granShort: ["gran", { short: true }], granKnit: ["gran", { knit: "O", slippers: true }], granWind: ["gran", { windy: true }],
  granShortWind: ["gran", { short: true, windy: true }], granKnitWind: ["gran", { knit: "O", slippers: true, windy: true }],
  granRain: ["gran", { coat: "y", hood: true }], granSnow: ["gran", { coat: "c", hat: true, snow: true }], granCoat: ["gran", { coat: "c", hat: true }],
};
const THINGS = {
  carnation: [carnationRows()], card: [0, 1, 2, 3].map(cardRows), cardOpen: [openRows()], paper: [0, 1, 2, 3].map(paperRows),
  tray: TRAYS.map((t) => trayRows(...t)), toast: [toastRows()], bunch: [bunchRows()], hidden: [hiddenRows()], jugBunch: [jugBunchRows()],
  dish: [dishRows()], jug: [jugRows()], plate: [0, 1, 2].map(plateRows), morsel: [morselRows()], spoon: [spoonRows()], ladle: [longRows()], crayon: [crayonRows()],
  envelope: [envelopeRows()], coatRain: [coatRows("y")], coatWinter: [coatRows("c")], lamp: [lampRows(false), lampRows(true)], vase: [vaseRows(false), vaseRows(true)],
  table: [tableRows(62)], tableHeart: [tableRows(40)], tableSmall: [tableRows(30)], chair: [chairRows()], stool: [stoolRows()], head: [headRows()], quilt: [quiltRows()],
  win: [winRows()], winOpen: [openWinRows()], branch: [branchRows()], stars: [starsRows()], fall: [fallRows(0), fallRows(1)], sill: [sillRows()], frost: [frostRows()],
  door: [0, 1, 2].map(doorRows), shelf: [shelfRows()], wallShelf: [wallRows(34, 24)], wisps: [0, 1, 2, 3].map(wispRows),
};
const ART = Object.fromEntries(Object.entries(THINGS).map(([k, rows]) => [k, one(rows, ["win", "frost", "stars", "fall", "wallShelf", "wisps"].includes(k) ? { ring: false } : {})]));
// the family's sheets are painted when first worn
const SHEETS = Object.fromEntries(Object.entries(DRESSES).map(([k, d]) => [k, person(...d)]));
const FAMILY = Object.fromEntries(Object.entries(SHEETS).map(([k, d]) => [k, lazyArt({ [k]: d })]));
const PIECES = lazyArt({ ...ART });
Object.assign(ART, SHEETS);
const spritesOf = () => ({ ...PIECES(), dress: (k) => FAMILY[k]()[k] });

// ---- the story, pure
// The scenes of each part of the day, in their order: the afternoon's two take turns.
const SCENE_OF = [["heart"], ["tray"], ["give"], ["meal", "bunch"], ["shelf"], ["shelf"]];
const sceneOf = (ctx) => SCENE_OF[cell(ctx)];
// The scene to play now (st.n: the afternoon's sequences so far).
function planOf(ctx, st = {}) {
  const k = cell(ctx), turn = sceneOf(ctx), scene = turn[(st.n || 0) % turn.length];
  return { cell: k, scene, seen: scene === "bunch" && !!st.bunch, gran: !!st.bunch };
}
function weatherOf(ctx) {
  const f = ctx.family, hot = ctx.band === "hot", cold = ctx.band === "freezing", storm = f === "storm", wet = f === "rain" || storm;
  const snow = f === "snow" && !hot, windy = !wet && !snow && (windOf(ctx) >= 2);
  const dark = ctx.phase === "night" || ctx.phase === "dusk";
  const sky = f === "fog" && !hot ? "#eef1f3" : wet ? (storm ? "#3a4256" : "#8592a3") : snow || f === "cloudy" ? (dark ? "#4a5266" : "#aab5c2") : SKY[ctx.phase] || SKY.afternoon;
  return {
    hot, cold, storm, wet, snow, windy, sky, fog: f === "fog" && !hot,
    stars: ctx.phase === "night" && (f === "clear" || f === "partly"),
    fall: wet ? 0 : snow ? 1 : -1,
    lamp: storm || dark || ctx.phase === "dawn",
  };
}
// What somebody wears: the indoor dress for the weather; `kind` "gown", "pj", "pin".
function dressOf(name, wx, kind = "") {
  const k = { gown: "Gown", pj: "Pj", pin: "Pin" }[kind] || "";
  return name + k + (wx.hot ? "Short" : wx.cold ? "Knit" : "");
}
// The grandmother at the door: the coat of the weather, or none.
const granOut = (wx) => (wx.wet ? "granRain" : wx.snow ? "granSnow" : wx.cold ? "granCoat" : null);
const granIn = (wx) => "gran" + (wx.hot ? "Short" : wx.cold ? "Knit" : "") + (wx.windy ? "Wind" : "");

// ---- the room
const ROOM = { wide: 130, narrow: 100, h: 46, floor: 45 }; // art px
const ry = (h, ph = 0) => (ROOM.floor - h - ph) * 2; // top of a thing ph tall whose foot is h above the floor
function roomHtml(S, d) {
  const W = d.wx, w = d.w, wide = w === ROOM.wide;
  const winX = d.scene === "shelf" ? (wide ? 80 : 62) : wide ? 62 : 46, wy = ry(16, 24), x = winX * 2;
  const clip = (inner) => `<div data-pane style="position:absolute;left:${x + 8}px;top:${wy + 6}px;width:48px;height:34px;overflow:hidden">${inner}</div>`;
  const at = (sp, f, l, t, more = "") => frameHtml(sp, f, l, t, more ? { attrs: more } : {});
  let pane = `<div data-sky="${W.sky}" style="position:absolute;inset:0;background:${W.sky}"></div>`;
  if (W.stars) pane += at(S.stars, 0, 0, 0);
  if (W.windy) pane += `<div data-branch style="position:absolute;left:10px;top:2px;width:${S.branch.w}px;height:${S.branch.h}px;transform-origin:100% 70%">${at(S.branch, 0, 0, 0)}</div>`;
  if (W.fall >= 0) pane += `<div data-fall="${W.fall}" style="position:absolute;left:0;top:-16px">${at(S.fall, W.fall, 0, 0)}</div>`;
  if (W.cold) pane += at(S.frost, 0, 0, 0, "data-frost");
  let h = "";
  if (d.shelf) h += at(S.wallShelf, 0, d.shelf.x * 2 - 4, ry(d.shelf.h - 4, 24));
  h += at(W.hot ? S.winOpen : S.win, 0, x - (W.hot ? 10 : 0), wy - (W.hot ? 2 : 0), W.hot ? "data-open" : "") + clip(pane);
  // the frame's middle bar over what falls
  if (!W.hot) h += `<div style="position:absolute;left:${x + 32}px;top:${wy + 8}px;width:4px;height:34px;background:#f3f2ea"></div>`;
  if (W.snow) h += at(S.sill, 0, x + 2, wy + 36, "data-sill");
  if (d.shelf) {
    const sx = d.shelf.x * 2;
    h += at(S.shelf, 0, sx, ry(d.shelf.h - 6, 6), "data-shelf");
    if (W.lamp) h += glowHtml(46, sx + 9, ry(d.shelf.h, 8));
    h += at(S.lamp, W.lamp ? 1 : 0, sx, ry(d.shelf.h, 11), "data-lamp");
    h += at(S.vase, d.shelf.flower ? 1 : 0, sx + 18, ry(d.shelf.h, 18), `data-vase="${d.shelf.flower ? 1 : 0}"`);
    h += at(S.card, 3, (d.shelf.x + 24) * 2 - 9 + (d.cardX || 0), ry(d.shelf.h, 9), "data-card");
  }
  h += at(S.door, d.door, (w - DOOR) * 2 - 2, ry(0, 34), `data-door="${d.door}"`);
  return h;
}
const moveRoom = (run) => (el, d) => {
  const f = el.querySelector("[data-fall]");
  if (f) run.fx(f, [{ transform: "translateY(0px)" }, { transform: "translateY(16px)" }], { duration: d.wx.snow ? 2600 : d.wx.storm ? 380 : 600, iterations: Infinity });
  const b = el.querySelector("[data-branch]");
  if (b) run.fx(b, [{ transform: "rotate(10deg)" }, { transform: "rotate(-22deg)" }, { transform: "rotate(4deg)" }, { transform: "rotate(-16deg)" }, { transform: "rotate(10deg)" }], { duration: 1300, iterations: Infinity });
};

// ---- the scenes' tools. X: { C, S, run, wx, x0, floor, w }
// An actor at art column ax, `up` art px above the floor. people face d.
const sx = (X, ax) => X.x0 + ax * 2;
function add(X, sp, name, ax, d = 1, up = 0, n = 1) {
  const a = X.C.actor(sp, name, { n, cycle: 420 });
  X.C.place(a, sx(X, ax), X.floor - up * 2, d);
  a.el.style.opacity = 0;
  X.C.pose(a, 0, d);
  return a;
}
function who(X, name, dress, ax, d = 1, up = 0) {
  const a = add(X, X.S.dress(dress), name, ax, d, up, 4);
  a.name = name;
  a.el.dataset.outfit = dress;
  X.C.pose(a, frameOf(name, "stand"), d);
  return a;
}
const pose = (X, a, p, d) => { a.now = a.el.dataset.pose = p; X.C.pose(a, frameOf(a.name, p), d); };
const fade = (X, a, to = 1, ms = 450) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: +getComputedStyle(a.el).opacity }, { ...X.C.at(a, a.x, a.y), opacity: to }], ms));
const comeAll = (X, ...list) => Promise.all(list.map((a) => fade(X, a, 1)));
const vanish = (X, ...list) => Promise.all(list.map((a) => fade(X, a, 0)));
const slide = (X, a, x, y, ms, ease = "ease-in-out") => {
  const from = X.C.at(a, a.x, a.y);
  a.x = x; a.y = y;
  return $(X.C.move(a.el, [from, X.C.at(a, x, y)], ms, ease));
};
// walk to art column ax, stepping between the two frames; then stand in `then`
async function go(X, a, ax, { then = "stand", d, legs = ["walk0", "walk2"], ms } = {}) {
  const x = sx(X, ax), dir = Math.sign(x - a.x) || a.d, t = ms || Math.max(500, (Math.abs(x - a.x) / 34) * 1000);
  let done = false;
  const step = safe(async () => { for (let i = 0; !done; i++) { pose(X, a, legs[i % 2], d || dir); await $(X.C.wait(210)); } });
  try { await slide(X, a, x, a.y, t, "linear"); } finally { done = true; }
  await step;
  pose(X, a, then, d || dir);
}
// the point of an actor's hand (f front, b back) in pose p, or [dx, dy] art from its top left
function hand(a, p = a.now, side = "f") {
  const s = WHO[a.name], P = HANDS[a.name][p] || {}, h = P[side] || rest(s)[side];
  const legs = P.legs || "stand", low = legs === "kneel" ? s.leg - 3 : legs === "sit" ? s.leg - Math.ceil(s.leg / 2) - 1 : legs === "half" ? 2 : legs === "lie" ? s.leg - 2 : 0;
  const top = s.H - s.leg + low - s.torso - (legs === "tip" ? 2 : 0);
  return onActor(a, [(s.cx + (P.shift || 0) + (P.lean || 0) + h[0] + 1) * 2 + 1, (top + 1 + h[1] + 1) * 2 + 1]);
}
// a thing's place so that its grip [gx, gy] (art) lies on the point
const seat = (a, pt, [gx, gy]) => ({ x: pt.x - (gx + 1) * 2 - 1 + a.w / 2, y: pt.y - (gy + 1) * 2 - 1 + a.h - 2 });
const put = (X, a, pt, grip) => { const p = seat(a, pt, grip); X.C.place(a, p.x, p.y); };
const to = (X, a, pt, grip, ms = 450) => { const p = seat(a, pt, grip); return slide(X, a, p.x, p.y, ms); };
// a thing standing on something: its foot's middle at art column ax, `up` high
const stand = (X, a, ax, up, ms) => (ms ? slide(X, a, sx(X, ax), X.floor - up * 2, ms) : X.C.place(a, sx(X, ax), X.floor - up * 2));
const frame = (X, a, f) => { a.el.dataset.f = f; X.C.pose(a, f, 1); };
// steam that rises from a dish or a cup and goes where it goes: it is pinned
// on the thing, its foot at art column col, row `row` of the thing's picture
function wisps(X, a, col, row) {
  const sp = X.S.wisps, box = wearFrame(a.el, sp, col * 2, row * 2 - sp.h, "wisps");
  X.run.fx(box.querySelector("img"), [{ transform: "translateX(0px)" }, { transform: `translateX(${-sp.n * sp.w}px)` }], { duration: 1200, easing: `steps(${sp.n})`, iterations: Infinity });
  return box;
}
// The steam never lies on a face: it thins while one of `faces` is behind it
function veil(X, a, box, faces) {
  const mid = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
  box.style.transition = "opacity .15s";
  follow(X.run, a.el, () => { const x = mid(box); box.style.opacity = faces.some((f) => Math.abs(mid(f.el) - x) < 23) ? 0 : ""; }, 50);
}
// out from behind the open door's leaf, at viewport x `line`: nothing right of it shows
async function comeOut(X, a, x1, ms, line) {
  const x0 = a.x, n = 24;
  const kf = Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n;
    return { ...X.C.at(a, x, a.y), clipPath: `inset(-20px ${Math.max(-20, Math.round(x + a.w / 2 - line))}px -20px -20px)` };
  });
  a.el.style.clipPath = kf[0].clipPath;
  a.el.style.opacity = 1;
  a.x = x1;
  if (await X.C.move(a.el, kf, ms)) a.el.style.clipPath = "";
}
const wait = (X, ms) => $(X.C.wait(ms));
const nodSome = (X, a) => nod(X.run, a, 500);

// ---- small hours: the heart
async function heart(X) {
  const { wx, S, narrow } = X, o = narrow ? -22 : 0;
  const chair = add(X, S.stool, "chair", 50 + o, 1);
  const boy = who(X, "boy", dressOf("boy", wx, "pj"), 50 + o + (wx.storm ? 2 : 0), 1, 7);
  const table = add(X, S.tableHeart, "table", 68 + o, 1);
  const lamp = add(X, S.lamp, "lamp", 84 + o, 1, 11);
  frame(X, lamp, 1);
  const paper = add(X, S.paper, "paper", 62 + o, 1, 11);
  const pen_ = add(X, S.crayon, "crayon", 0);
  pose(X, boy, "kneel", 1);
  put(X, pen_, hand(boy), [1, 5]);
  await comeAll(X, chair, boy, table, lamp, paper, pen_);
  // he draws, the tongue between his lips
  for (let k = 1; k <= 6; k++) {
    const p = k % 2 ? "draw2" : "kneel";
    pose(X, boy, p);
    await to(X, pen_, hand(boy), [1, 5], 260);
    if (k % 2 === 0) frame(X, paper, k / 2);
    await wait(X, 420);
  }
  await wait(X, 600);
  // a step: he looks up, then throws himself over the paper
  pose(X, boy, "hear");
  await to(X, pen_, hand(boy), [1, 5], 200);
  await wait(X, 1100);
  await vanish(X, pen_);
  pose(X, boy, "sprawl");
  nodSome(X, boy);
  await wait(X, 1400);
  if (narrow) { await wait(X, 2500); pose(X, boy, "peek"); await wait(X, 2500); pose(X, boy, "kneelShh"); await wait(X, 2500); }
  else {
    const sis = who(X, "sister", dressOf("sister", wx), 118, -1);
    const fl = add(X, S.carnation, "carnation", 0);
    table.el.parentNode.insertBefore(sis.el, table.el); // she comes up behind the table
    pose(X, sis, "give", -1);
    put(X, fl, hand(sis), [4, 12]);
    X.setRoom({ door: 2 });
    await comeAll(X, sis, fl);
    // she walks in with the flower in her hand
    await Promise.all([go(X, sis, 73, { legs: ["tray0", "tray1"], then: "give", ms: 2600 }), slide(X, fl, fl.x + (73 - 118) * 2, fl.y, 2600, "linear")]);
    X.setRoom({ door: 0 });
    await wait(X, 500);
    pose(X, boy, "peek");
    await wait(X, 1200);
    pose(X, boy, "kneelTake");
    await to(X, fl, hand(boy), [4, 12], 900);
    await wait(X, 500);
    pose(X, sis, "shh", -1); // a finger on her lips
    await wait(X, 1500);
    pose(X, boy, "kneelShh"); // and so does he: the flower in his other hand
    await to(X, fl, hand(boy, "kneelShh", "b"), [4, 12], 300);
    await wait(X, 3200);
  }
}

// ---- dawn: the tray
async function tray(X) {
  const { wx, S, narrow } = X, o = narrow ? -2 : 0;
  const head = add(X, S.head, "headboard", 6);
  const mum = who(X, "mother", dressOf("mother", wx, "gown"), 18, 1, 8);
  const quilt = add(X, S.quilt, "quilt", 27);
  pose(X, mum, "lie", 1);
  await comeAll(X, head, mum, quilt);
  await wait(X, 1200);
  // the door opens a hand's width: two faces, and her eyes are shut at once
  X.setRoom({ door: 1 });
  await wait(X, 1400);
  pose(X, mum, "smileShut");
  await wait(X, 2200);
  X.setRoom({ door: 2 });
  const boyX = narrow ? 52 : 72;
  const boy = who(X, "boy", dressOf("boy", wx, "pj"), X.w - 36, -1);
  const sis = narrow ? null : who(X, "sister", dressOf("sister", wx), X.w - 14, -1);
  const tr = add(X, S.tray, "tray", 0);
  // the boy faces back to her, the tray between the two
  pose(X, boy, "tray", narrow ? -1 : 1);
  if (sis) pose(X, sis, "tray", -1);
  const grip = () => (narrow ? [19, 6] : [1, 6]);
  put(X, tr, hand(boy), grip());
  if (sis) { // the sister stands where her hands meet the tray's other end
    const want = hand(boy).x + 36, h = hand(sis);
    X.C.place(sis, sis.x + want - h.x, sis.y, -1);
    pose(X, sis, "tray", -1);
  }
  const all = [boy, tr, ...(sis ? [sis] : [])];
  // the two start behind the leaf of the open door and walk out into the room;
  // alone, with the tray ahead of him, he appears in the doorway itself
  const line_ = sx(X, X.w - DOOR + 12), dx = (boyX - (X.w - 36)) * 2;
  const back = narrow ? sx(X, X.w - 10) - boy.x : line_ - Math.min(...all.map((a) => a.x - a.w / 2));
  const ends = all.map((a) => a.x + dx);
  for (const a of all) X.C.place(a, a.x + back, a.y);
  const ms = Math.abs(dx - back) * 32;
  if (narrow) await comeAll(X, ...all);
  let walking = true;
  const steps = safe(async () => {
    for (let i = 0; walking; i++) { pose(X, boy, i % 2 ? "tray1" : "tray0"); if (sis) pose(X, sis, i % 2 ? "tray0" : "tray1"); await wait(X, 380); }
  });
  await Promise.all(all.map((a, i) => (narrow ? slide(X, a, ends[i], a.y, ms, "linear") : comeOut(X, a, ends[i], ms, line_))));
  walking = false;
  await steps;
  pose(X, boy, "tray");
  if (sis) pose(X, sis, "tray");
  // the cup slides to him; up on tiptoe he lifts his side, and it slides back
  pose(X, boy, "tipLow");
  frame(X, tr, 1);
  await wait(X, 600);
  frame(X, tr, 2);
  await wait(X, 1300);
  pose(X, boy, "tip");
  frame(X, tr, 3);
  await wait(X, 600);
  frame(X, tr, 4);
  await wait(X, 700);
  frame(X, tr, 5);
  await wait(X, 900);
  if (wx.cold) wisps(X, tr, 8, 3);
  // she stretches and is so surprised
  pose(X, mum, "wow");
  await wait(X, 2400);
  pose(X, mum, "inbed");
  // the tray is carried to the bed, the boy climbs up beside her
  const bx = narrow ? 31 : 36, tx = narrow ? 34 : 39;
  const climb = async () => {
    pose(X, boy, "hopL", -1);
    await slide(X, boy, sx(X, bx + 6), X.floor - 15 * 2, 600);
    pose(X, boy, "sit", 1);
    await slide(X, boy, sx(X, bx - 6), X.floor - 9 * 2, 600);
  };
  const carry = async (who_, walkers) => { // the hands stay on the tray all the way
    const move = sx(X, tx) - tr.x, t = Math.max(900, Math.abs(move) * 16);
    let on = true;
    const step = safe(async () => { for (let i = 0; on; i++) { pose(X, who_, walkers[i % 2], -1); await wait(X, 260); } });
    await Promise.all([slide(X, who_, who_.x + move, who_.y, t, "linear"), slide(X, tr, tr.x + move, tr.y, t, "linear")]);
    on = false;
    await step;
  };
  if (sis) { // he lets go and runs ahead; she brings it
    await go(X, boy, bx + 20, { d: -1, then: "stand", ms: 900 });
    await climb();
    quilt.el.parentNode.appendChild(tr.el);
    await carry(sis, ["tray0", "tray1"]);
    pose(X, sis, "low", -1);
  } else await carry(boy, ["tray0", "tray1"]);
  await slide(X, tr, tr.x, X.floor - 9 * 2, 500);
  if (sis) await go(X, sis, 62, { d: -1, ms: 900 });
  else {
    await go(X, boy, bx + 20, { d: -1, then: "stand", ms: 700 });
    await climb();
  }
  // behind the tray, which lies before him
  quilt.el.parentNode.appendChild(tr.el);
  await wait(X, 900);
  // her toast
  const toast = add(X, S.toast, "toast", 0);
  put(X, toast, { x: tr.x + 8, y: tr.y - 12 }, [3, 3]);
  toast.el.style.opacity = 1;
  frame(X, tr, 6);
  pose(X, boy, "plate");
  await to(X, toast, hand(boy), [1, 3], 600);
  for (let i = 0; i < 3; i++) {
    pose(X, boy, "bite");
    await to(X, toast, hand(boy), [1, 3], 350);
    await wait(X, 550);
    pose(X, boy, "chew");
    await to(X, toast, hand(boy), [1, 3], 350);
    await wait(X, 750);
  }
  await wait(X, 1500);
}

// ---- morning: the card and the carnation
async function give(X) {
  const { wx, S, narrow } = X, o = narrow ? -12 : 0;
  const table = add(X, S.tableSmall, "table", 30 + o);
  const mum = who(X, "mother", dressOf("mother", wx), 52 + o, 1);
  const boy = who(X, "boy", dressOf("boy", wx), X.w - 12, -1);
  const card = add(X, S.card, "card", 0), fl = add(X, S.carnation, "carnation", 0), open = add(X, S.cardOpen, "cardopen", 0);
  frame(X, card, 3);
  await comeAll(X, table, mum);
  pose(X, boy, "give", -1);
  const cg = [1, 3], fg = [4, 17];
  X.setRoom({ door: 2 });
  put(X, card, hand(boy), cg);
  put(X, fl, hand(boy, "give", "b"), fg);
  await comeAll(X, boy, card, fl);
  // the card held out, the other hand behind his back: the flower looks out over his head
  const end = (narrow ? 69 : 75) + o + (wx.storm ? -2 : 0), dx = (end - (X.w - 12)) * 2;
  await Promise.all([go(X, boy, end, { legs: ["give0", "give1"], then: "give", ms: 3600 }), slide(X, card, card.x + dx, card.y, 3600, "linear"), slide(X, fl, fl.x + dx, fl.y, 3600, "linear")]);
  X.setRoom({ door: 0 });
  await wait(X, 2600);
  // she kneels down, takes it, opens it and looks for a long time
  pose(X, mum, "kneel");
  await wait(X, 900);
  pose(X, mum, "take");
  await wait(X, 600);
  pose(X, boy, "behind");
  await Promise.all([to(X, card, hand(mum), [7, 4], 800), to(X, fl, hand(boy, "behind", "b"), fg, 500)]);
  await wait(X, 500);
  pose(X, mum, "open");
  put(X, open, { x: hand(mum).x - 6, y: hand(mum).y - 4 }, [7, 4]);
  await Promise.all([fade(X, open, 1, 500), fade(X, card, 0, 500)]);
  await wait(X, 800);
  // from one foot to the other, while she looks
  for (let i = 0; i < 10; i++) {
    pose(X, boy, i % 2 ? "hopL" : "hopR");
    await wait(X, 420);
  }
  pose(X, boy, "behind");
  // the card goes onto the table behind her
  pose(X, mum, "read");
  card.x = open.x; card.y = open.y;
  X.C.place(card, open.x, open.y);
  await Promise.all([fade(X, card, 1, 400), fade(X, open, 0, 400)]);
  pose(X, mum, "take", -1);
  await to(X, card, hand(mum), [7, 4], 500);
  await stand(X, card, 32 + o, 10, 800);
  pose(X, mum, "kneel", 1);
  await wait(X, 500);
  // he brings out the carnation
  pose(X, boy, "out");
  await to(X, fl, hand(boy), [4, 12], 800);
  await wait(X, 1100);
  pose(X, mum, "kneelOut");
  await to(X, fl, hand(mum), [4, 12], 700);
  await wait(X, 500);
  // she pins it on her blouse, by hand
  pose(X, mum, "kneelPin");
  pose(X, boy, "stand");
  await fade(X, fl, 0, 300);
  await wait(X, 2000);
  C_swap(X, mum, dressOf("mother", wx, "pin"));
  pose(X, mum, "kneel");
  await wait(X, 1200);
  // and he hugs her with all his might
  const mx = 52 + o;
  await go(X, boy, mx + 10, { legs: ["walk0", "walk2"], then: "hold", ms: 700 });
  pose(X, mum, "hug", 1);
  await fade(X, boy, 0, 1);
  nod(X.run, mum, 700);
  await wait(X, 5500);
  return [mum, table, card];
}
function C_swap(X, a, dress) { X.C.swap(a, X.S.dress(dress)); a.el.dataset.outfit = dress; }

// ---- afternoon: the meal
const SHELF_L = { x: 3, h: 22 };
async function meal(X) {
  const { wx, S, narrow, gran } = X, o = narrow ? -10 : 0;
  const mx = 35 + o, bx = 21 + o + (wx.storm ? 2 : 0);
  const chairM = add(X, S.chair, "chair", mx - 2), stool = add(X, S.stool, "chair", bx);
  const mum = who(X, "mother", dressOf("mother", wx, "pin"), mx, 1);
  const boy = who(X, "boy", dressOf("boy", wx), bx, 1);
  const sis = narrow ? null : who(X, "sister", dressOf("sister", wx), 90, -1);
  const gm = !narrow && gran ? who(X, "gran", granIn({ ...wx, windy: false }), 104, -1) : null;
  const table = add(X, narrow ? S.tableSmall : S.table, "table", narrow ? 46 : 72);
  const jug = add(X, S.jug, "jug", narrow ? 44 : 45, 1, 10);
  const plate = add(X, S.plate, "plate", 0), mine = add(X, S.plate, "boyplate", 0);
  const pot = narrow ? add(X, S.dish, "dish", 58, 1, 10) : null; // with no father the dish is there already
  if (pot) wisps(X, pot, 1, 3);
  const others = [[sis, 85], [!narrow, 77], [gm, 99]].filter(([who_]) => who_).map(([, ax]) => add(X, S.plate, "otherplate", ax, 1, 10));
  const plates = [plate, mine, ...others];
  for (const a of plates) frame(X, a, 2);
  pose(X, mum, "sit");
  pose(X, boy, "sit");
  if (sis) pose(X, sis, "sit");
  // his plate lies on his lap, clear of her
  const lap = () => stand(X, mine, bx + 2, 3);
  lap();
  stand(X, plate, mx + (narrow ? 10 : 18), 10);
  await comeAll(X, chairM, stool, mum, boy, table, jug, ...plates, ...(pot ? [pot] : []), ...(sis ? [sis] : []), ...(gm ? [gm] : []));
  await wait(X, 800);
  // the dish is brought, steaming
  let dad = null, dish = null;
  if (!narrow) {
    dad = who(X, "father", dressOf("father", wx), 118, -1);
    dish = add(X, S.dish, "dish", 0);
    pose(X, dad, "dish", -1);
    put(X, dish, hand(dad), [7, 4]);
    X.setRoom({ door: 2 });
    await comeAll(X, dad, dish);
    const dx = (68 - 118) * 2;
    // behind the table, in front of nobody
    table.el.parentNode.appendChild(table.el);
    table.el.parentNode.appendChild(dish.el);
    table.el.parentNode.appendChild(jug.el);
    for (const a of [plate, ...others]) table.el.parentNode.appendChild(a.el);
    veil(X, dish, wisps(X, dish, 1, 3), [sis, ...(gm ? [gm] : [])]);
    await Promise.all([go(X, dad, 68, { legs: ["dish0", "dish1"], then: "dish", ms: 2800 }), slide(X, dish, dish.x + dx, dish.y, 2800, "linear")]);
    X.setRoom({ door: 0 });
    await stand(X, dish, 64, 10, 800);
    pose(X, dad, "stand", -1);
  }
  // the mother gets up to help, and is pressed gently back on her chair
  await wait(X, 700);
  pose(X, mum, "stand");
  await wait(X, 1100);
  if (sis) {
    await go(X, sis, 47, { d: -1, then: "pressUp", ms: 1500 });
    await wait(X, 1300);
    pose(X, mum, "half");
    pose(X, sis, "press", -1);
    await wait(X, 800);
    pose(X, mum, "sit");
    await wait(X, 1600);
    pose(X, sis, "stand", 1);
    await go(X, sis, 90, { d: -1, then: "sit" });
  } else { await wait(X, 1400); pose(X, mum, "sit"); await wait(X, 600); }
  // all eat
  const eaters = [mum, boy, ...(sis ? [sis] : []), ...(dad ? [dad] : []), ...(gm ? [gm] : [])];
  for (let i = 0; i < 6; i++) {
    eaters.forEach((a, k) => {
      const up = (i + k) % 2;
      pose(X, a, up ? "eat" : a === dad ? "stand" : "sit");
    });
    await wait(X, 480);
    if (i === 2 || i === 5) for (const a of plates) frame(X, a, i === 2 ? 1 : 0);
  }
  eaters.forEach((a) => pose(X, a, a === dad ? "stand" : "sit"));
  // hot: the sister fans her with the card's envelope
  if (wx.hot && sis) {
    const env = add(X, S.envelope, "envelope", 0);
    await go(X, sis, 53, { d: -1, then: "fan", ms: 1200 });
    put(X, env, hand(sis), [8, 3]);
    await comeAll(X, env);
    for (let i = 0; i < 9; i++) {
      pose(X, sis, i % 2 ? "fan" : "fan2", -1);
      await to(X, env, hand(sis), [8, 3], 260);
    }
    await vanish(X, env);
    await go(X, sis, 90, { d: -1, then: "sit" });
  }
  // she reaches for the empty jug and half rises; the boy holds her by the skirt
  pose(X, mum, "reachJug");
  await wait(X, 800);
  pose(X, boy, "grab");
  await wait(X, 2750);
  pose(X, mum, "sit");
  await wait(X, 600);
  pose(X, boy, "sit");
  pose(X, mum, "fold"); // she folds her hands and lets herself be served
  await wait(X, 1800);
  // the spoon, its bowl away from whoever holds it
  const ladle = async (sp, a, p, d, ms) => { pose(X, a, p, d); if (a === dad) return to(X, sp, hand(a), [8, 0], ms); X.C.pose(sp, 0, d); await to(X, sp, hand(a), [d < 0 ? 7 : 1, 1], ms); };
  if (dad) {
    const sp = add(X, S.ladle, "spoon", 0);
    await go(X, dad, 68, { d: -1, then: "ladle", ms: 600 });
    put(X, sp, hand(dad), [8, 0]);
    await comeAll(X, sp);
    for (let i = 0; i < 2; i++) {
      await ladle(sp, dad, "ladle2", -1, 500);
      frame(X, plate, i + 1);
      await wait(X, 600);
      await ladle(sp, dad, "ladle", -1, 500);
    }
    await vanish(X, sp);
    await go(X, dad, 74, { d: -1, then: "stand", ms: 900 });
  } else { // the boy serves her
    await stand(X, mine, bx, 6, 500);
    boy.el.parentNode.appendChild(boy.el);
    await go(X, boy, 46, { then: "ladle", ms: 1000 });
    const sp = add(X, S.spoon, "spoon", 0);
    put(X, sp, hand(boy), [1, 1]);
    await comeAll(X, sp);
    for (let i = 0; i < 2; i++) {
      await ladle(sp, boy, "ladle2", 1, 500);
      await wait(X, 300);
      await ladle(sp, boy, "ladle", -1, 600);
      frame(X, plate, i + 1);
      await wait(X, 500);
    }
    await vanish(X, sp);
    pose(X, boy, "stand", -1);
    await go(X, boy, bx, { then: "sit", d: -1, ms: 900 });
    pose(X, boy, "sit", 1);
    await stand(X, mine, bx + 2, 3, 400);
  }
  await wait(X, 700);
  // half of it to the boy, as always
  pose(X, mum, "holdPlate");
  await to(X, plate, hand(mum), [1, 3], 700);
  await wait(X, 600);
  const bit = add(X, S.morsel, "morsel", 0);
  put(X, bit, { x: plate.x, y: plate.y - 9 }, [2, 1]);
  await comeAll(X, bit);
  pose(X, mum, "share");
  await to(X, bit, hand(mum), [2, 1], 500);
  await to(X, bit, { x: mine.x, y: mine.y - 7 }, [2, 1], 700);
  frame(X, mine, 1);
  await vanish(X, bit);
  frame(X, plate, 1);
  pose(X, mum, "holdPlate");
  await wait(X, 2600);
}

// ---- afternoon: the bunch for the grandmother
async function bunch(X) {
  const { wx, S, seen } = X;
  if (seen) return arms(X);
  const bx = 33 + (wx.storm ? 4 : 0);
  const table = add(X, S.tableSmall, "table", 98), jug = add(X, S.jug, "jug", 98, 1, 10);
  const mum = who(X, "mother", dressOf("mother", wx, "pin"), 58, 1);
  const boy = who(X, "boy", dressOf("boy", wx), bx, 1);
  const hid = add(X, S.hidden, "hidden", 0);
  pose(X, mum, "hidden");
  put(X, hid, hand(mum, "hidden", "b"), [9, 12]);
  mum.el.parentNode.insertBefore(hid.el, mum.el); // behind her
  await comeAll(X, table, jug, hid, mum, boy);
  await wait(X, 1200);
  // the door: the grandmother comes in
  X.setRoom({ door: 2 });
  const out_ = granOut(wx);
  const gm = who(X, "gran", out_ || granIn(wx), 119, -1);
  await comeAll(X, gm);
  const stop = 88;
  await go(X, gm, stop, { ms: 2800 });
  if (out_) {
    // the father takes her coat
    const dad = who(X, "father", dressOf("father", wx), 118, -1);
    await comeAll(X, dad);
    await go(X, dad, 104, { then: "reach", ms: 900 });
    const coat = add(X, out_ === "granRain" ? S.coatRain : S.coatWinter, "coat", 0);
    await wait(X, 700);
    put(X, coat, { x: gm.x + 8, y: gm.y - 34 }, [4, 2]);
    await fade(X, coat, 1, 300);
    C_swap(X, gm, granIn(wx));
    await to(X, coat, hand(dad), [4, 1], 900);
    await wait(X, 900);
    pose(X, dad, "reach", 1); // turning, the coat on his arm
    put(X, coat, hand(dad), [4, 1]);
    const dx = (118 - 104) * 2;
    await Promise.all([go(X, dad, 118, { legs: ["coat0", "coat1"], then: "reach", ms: 900 }), slide(X, coat, coat.x + dx, coat.y, 900, "linear")]);
    await vanish(X, dad, coat);
  }
  X.setRoom({ door: 0 });
  await wait(X, 900);
  // the boy sees it and claps both hands over his mouth
  pose(X, boy, "mouth");
  nod(X.run, boy, 500);
  await wait(X, 3400);
  // she brings it round and holds it out
  const bu = add(X, S.bunch, "bunch", 0);
  pose(X, mum, "out");
  put(X, bu, hand(mum), [7, 14]);
  await Promise.all([fade(X, bu, 1, 400), fade(X, hid, 0, 400)]);
  await go(X, mum, 64, { then: "out", ms: 600 });
  await to(X, bu, hand(mum), [7, 14], 200);
  await wait(X, 900);
  pose(X, gm, "take");
  await to(X, bu, hand(gm), [7, 14], 900);
  await wait(X, 1800);
  // she stands them in the jug
  pose(X, gm, "reachLow", 1);
  await to(X, bu, hand(gm), [7, 14], 400);
  await stand(X, bu, 98, 14, 700);
  const full = add(X, S.jugBunch, "jugbunch", 98, 1, 10);
  await Promise.all([fade(X, full, 1, 350), fade(X, bu, 0, 350), fade(X, jug, 0, 350)]);
  // the two women embrace, and the boy squeezes in between
  pose(X, gm, "stand", -1);
  await go(X, gm, 78, { then: "reach", ms: 800 });
  await go(X, boy, 70, { then: "stand", d: 1, ms: 1000 });
  pose(X, mum, "embrace", 1);
  X.C.place(mum, sx(X, 71), mum.y, 1);
  await Promise.all([fade(X, gm, 0, 1), fade(X, boy, 0, 1)]);
  nod(X.run, mum, 700);
  await wait(X, 5500);
}
// The second time: the bunch in a jug on the table, the two women arm in arm.
async function arms(X) {
  const { wx, S } = X;
  const pair = who(X, "mother", dressOf("mother", wx, "pin"), 62, 1);
  pose(X, pair, "arms");
  const table = add(X, S.tableSmall, "table", 88), jug = add(X, S.jugBunch, "jugbunch", 90, 1, 10);
  const boy = who(X, "boy", dressOf("boy", wx), 36 + (wx.storm ? 4 : 0), 1);
  const seats = [add(X, S.stool, "chair", 59), add(X, S.stool, "chair", 69)]; // under each of the two
  for (const b of seats) pair.el.parentNode.insertBefore(b.el, pair.el);
  await comeAll(X, ...seats, pair, table, jug, boy);
  for (let i = 0; i < 5; i++) {
    await wait(X, 2400);
    bob(X.run, pair, [0, -2, 0], 1200, "X");
    if (i === 1) { await go(X, boy, 42, { then: "reachHigh", ms: 700 }); }
    if (i === 3) pose(X, boy, "stand");
  }
}

// ---- dusk and night: the card on the shelf
const SHELF_M = { wide: 44, narrow: 30, h: 17 };
async function shelf(X) {
  const { wx, S, narrow } = X, at = narrow ? SHELF_M.narrow : SHELF_M.wide;
  await wait(X, 1600);
  const near = at + 34, mum = who(X, "mother", dressOf("mother", wx), X.w - 10, -1);
  X.setRoom({ door: 2 });
  await comeAll(X, mum);
  await go(X, mum, near, { ms: 2200 });
  X.setRoom({ door: 0 });
  // the card straightened by a finger's width
  pose(X, mum, "finger", -1);
  await wait(X, 900);
  for (let cardX = -3; cardX <= 0; cardX++) { X.setRoom({ cardX }); await wait(X, 180); }
  await wait(X, 700);
  pose(X, mum, "stand", -1);
  await wait(X, 500);
  await go(X, mum, narrow ? X.w - 14 : X.w - 24, { ms: 1900 });
  await wait(X, 1400); // stops
  await go(X, mum, near - 1, { ms: 1900 });
  pose(X, mum, "chin", -1);
  await wait(X, 5000);
}
const SCENES = { heart, tray, give, meal, bunch, shelf };

// What the room holds besides the window and the door.
function roomFor(scene, narrow) {
  if (scene === "shelf") return { x: narrow ? SHELF_M.narrow : SHELF_M.wide, h: SHELF_M.h, flower: true };
  if (scene === "meal" || scene === "bunch") return { x: SHELF_L.x, h: SHELF_L.h, flower: false };
  return null;
}
// The card for the room: 260 px and more for the whole family, 200 for two.
function choose(cards, own) {
  const ok = (w) => cards.filter((c) => c.width >= w && c.room >= ROOM.h * 2 - 2 && c.top < innerHeight * 0.95);
  for (const w of [ROOM.wide * 2, ROOM.narrow * 2]) {
    const l = ok(w), far = l.filter((c) => c.el !== own);
    const best = blankFirst(byTop(far.length ? far : l), { w, up: ROOM.h * 2 - 2 })[0];
    if (best) return { card: best, narrow: w === ROOM.narrow * 2 };
  }
  return null;
}

// No card for the room: the boy and the sister along the bottom, the card and the carnation in hand.
async function along(X, side) {
  const { C, S, wx, run } = X;
  const make = (name, dress, p0, p1, thing, f, grip) => {
    const sp = S.dress(dress), a = C.actor(sp, name, { cycle: 420 });
    a.name = name;
    a.carry = frameOf(name, p0); // two frames from it
    const s = WHO[name], h = HANDS[name][p0].f || rest(s).f, top = s.H - s.leg - s.torso;
    wearFrame(a.el, thing, (s.cx + h[0] + 2) * 2 - (grip[0] + 1) * 2, (top + h[1] + 2) * 2 - (grip[1] + 1) * 2, f, f === "card" ? 3 : 0);
    return a;
  };
  const boy = make("boy", dressOf("boy", wx), "give0", "give1", S.card, "card", [1, 5]);
  const sis = make("sister", dressOf("sister", wx), "tray0", "tray1", S.carnation, "carnation", [4, 12]);
  const ms = Math.min(36000, ((innerWidth + 160) / 60) * 1000);
  const off = [boy, sis].map((a, i) => {
    const x0 = side > 0 ? -30 - i * 56 : innerWidth + 30 + i * 56;
    C.place(a, x0, innerHeight - 2, side);
    C.pose(a, -1, side);
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x0 + side * (innerWidth + 160), a.y)], ms);
  });
  await Promise.all(off);
}

async function play(run, ctx) {
  const S = spritesOf();
  const D = diaryOf(run, "mdDate"), H = run.md || (run.md = { d: null, seq: 0 });
  if (!(await run.settle(1500))) return;
  const P = planOf(ctx, D.st), wx = weatherOf(ctx);
  if (H.d) { DECOR.retire(H.d); H.d = null; }
  const c = choose(DECOR.forPass(run.owner), ownCard(run));
  const bottom = async () => {
    const side = H.seq++ % 2 ? -1 : 1;
    await castPass(run, { side, legs: null }, async (C) => along({ run, ctx, S, C, wx }, side));
    return run.sleep(2000);
  };
  if (!c) return bottom();
  const narrow = c.narrow, w = narrow ? ROOM.narrow : ROOM.wide;
  let scene = P.scene;
  if (narrow && scene === "bunch") scene = "meal";
  const data = { wx, w, scene, door: 0, cardX: scene === "shelf" ? -4 : 0, shelf: roomFor(scene, narrow) };
  H.d = run.decorate({
    id: "md-room", zone: "centre-top", slide: false, at: 1, inset: 4, sink: 2, w: w * 2, h: ROOM.h * 2, pick: onCardEl(c.card.el), grow: fadeIn, leave: fadeOut, data,
    draw: (box) => { box.el.innerHTML = roomHtml(PIECES(), box.data); moveRoom(run)(box.el, box.data); },
  });
  const box = firstBox(H.d);
  if (!box) return bottom();
  const card = box.card;
  if (P.scene === "meal" || P.scene === "bunch") diaryMark(D, "n", (D.st.n || 0) + 1);
  await castPass(run, { legs: [{ c: card, x0: card.l + 16, x1: card.r - 16, y: card.top }] }, async (C) => {
    const X = {
      run, ctx, S, C, wx, w, narrow, seen: P.seen && !narrow, gran: P.gran,
      x0: box.x, floor: card.top - (card.cap ? 2 : 0),
      setRoom: (more) => { if (H.d && !H.d.dead) { Object.assign(H.d.data, more); DECOR.redraw(H.d); } },
    };
    await SCENES[scene](X);
    if (scene === "bunch") diaryMark(D, "bunch");
    await Promise.all(C.actors.filter((a) => +getComputedStyle(a.el).opacity > 0.05).map((a) => fade(X, a, 0, 600)));
  });
  return run.sleep(1500);
}

defineSeason({
  id: "mothers-day-us",
  name: "Mother's Day",
  since: "0.3.4",
  version: 2,
  cultures: ["usa"],
  region: "nationwide",
  date: DATE.nthWeekday(5, 0, 2),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the mother", select: '[data-sf-actor="mother"]' },
    decor: { name: "the room", id: "md-room", min: 1 },
  },
  internals: { sceneOf, planOf, weatherOf, dressOf, granOut, granIn, roomFor, choose, roomHtml, WHO, NAMES, DRESSES, TRAYS, ROOM, frameOf, figure, poses, THINGS, MD_PAL },
});
} // end of the show's own code
}
