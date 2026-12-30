// Skyfolk 0.3.4, show file "braderie-de-lille-fr": built from src/seasons/braderie-de-lille-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "braderie-de-lille-fr";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, STOP, arcFrames, blank, blankCost, blankFirst, breath, cast, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, fadeIn, fadeOut, fr, frameEl, grid, lazyArt, line, mirror, nod, out, pen, px, quietX, rise, setFrame, steadyGlowHtml, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// braderie-de-lille-fr: La Braderie de Lille (the weekend of the first Sunday of September and the Friday before: a pavement stall where a woman bargains a floor lamp with her fingers, mussels and chips at a table by a door, a heap of black shells that grows, a sleeping stallholder at night and the way home with the finds)
//
// The stall stands at the right end of a card, the restaurant (door, table,
// heap) at the left end of a second card, or both on one wide card; on one
// card of 200 px they take turns. With no such card the bargain hunter walks
// along the bottom of the screen with her finds, her friend behind. All of it
// is drawn inside one card decoration, so the stallholder can stand behind his
// table. The pavement, the chalk marks, the packing, the way home, the pigeon
// and the weather are the show's own. No writing, no glass, no umbrella.

// ---- art: the people
const BL_PAL = {
  ...PAL,
  s: "#eab58c", S: "#c98f6a", k: "#23201f", r: "#8e3f3d",
  A: "#a8472a", J: "#5a3b26", W: "#dcd8d0", N: "#3a2c24",
  M: "#dca82c", m: "#a9791a", G: "#4f8c4b", g: "#376336", V: "#7a5236", v: "#5a3a26",
  I: "#e9e4d6", i: "#bdb8aa", C: "#3f5f94", c: "#2e456e", U: "#3f7ac8", F: "#f6f3ea", f: "#c9c5ba",
  R: "#bc443a", q: "#8a2f2a", T: "#2f8f8a", t: "#22645f", L: "#4d4c5c", l: "#34343f", Z: "#2a2320",
  E: "#77756e", e: "#55534e", n: "#ffffff", K: "#17161d", B: "#7890b4", O: "#ee8a2a",
  P: "#8d6238", p: "#bd9059", D: "#59391f", Y: "#ffcf4a", y: "#fff0b0", X: "#e6d3a8", x: "#b8955c",
  Q: "#b4bec8", H: "#6c7580", d: "#d6d8dc", b: "#b48d55", a: "#8a6a3c", j: "#9a9ea8", u: "#5d606c", z: "#3f7d68", w: "#d8707a", h: "#8a5a36",
};
const GW = 34, GH = 36, GY = 34, CX = 16; // a person's grid: feet on row GY, facing right
// Who: hair, coat (and its shade), sleeve, legs, height (torso, legs), half width.
const BL_WHO = {
  hunter: { hair: "A", bun: true, coat: "M", shade: "m", legs: "L", torso: 8, leg: 7, half: 4, long: 3 },
  friend: { hair: "J", beard: true, coat: "G", shade: "g", legs: "L", torso: 9, leg: 7, half: 4 },
  holder: { hair: "W", cap: true, coat: "V", shade: "v", sleeve: "I", cuff: "i", legs: "l", torso: 8, leg: 7, half: 4, shirt: true },
  // the stallholder in his own coat, to go home
  packer: { hair: "W", cap: true, coat: "c", shade: "l", legs: "l", torso: 8, leg: 7, half: 4, long: 2 },
  cook: { hair: "N", scarf: "U", coat: "C", shade: "c", legs: "l", torso: 8, leg: 6, half: 5, apron: true },
  gran: { hair: "W", bun: true, coat: "R", shade: "q", legs: "l", torso: 7, leg: 5, half: 4, bib: true },
  boy: { hair: "J", coat: "C", shade: "c", legs: "l", torso: 5, leg: 5, half: 3, bib: true, small: true },
  youth: { hair: "N", coat: "T", shade: "t", legs: "L", torso: 7, leg: 7, half: 3 },
};
// Poses: legs, near hand [dx, dy] from the shoulder, far hand, extras.
const REST = [-4, 7], FAR = [4, 7];
const UPPER = {
  rest: { n: REST, f: FAR }, sw1: { n: [3, 7], f: [-3, 7] }, sw3: { n: [-5, 6], f: [5, 6] },
  hold: { n: [7, 4], f: [9, 5] }, carry: { n: [3, 4], f: [8, 5] }, high: { n: [8, -9], ne: [8, 0], f: FAR },
  heart: { n: [1, 3], ne: [-4, 5], f: FAR }, over: { n: [-9, -8], ne: [-7, 1], f: FAR }, reach: { n: [10, 2], f: FAR },
  shake: { n: [9, 4], f: [-4, 7] }, pick: { n: [9, 9], f: [6, 9] }, eat: { n: [5, -3], ne: [6, 4], f: [7, 4] },
  akimbo: { n: [-3, 6], ne: [-8, 2], f: [3, 6], fe: [8, 2] }, clap1: { n: [8, -7], f: [10, 1] }, clap2: { n: [9, -3], f: [9, -3] },
  stretch: { n: [13, -11], f: FAR }, fan1: { n: [8, -2], ne: [4, 5], f: FAR }, fan2: { n: [7, -7], ne: [8, 1], f: FAR },
  cap: { n: [3, -10], ne: [-7, -3], f: FAR }, look: { n: [3, -3], ne: [6, 3], f: [8, -1] }, up: { n: [12, -4], f: [9, 0] },
  between: { n: [7, 4], f: [-7, 4] },
  fingers: { n: [5, -9], ne: [9, -1], f: FAR },
  // the pocket lamp low and high, a touch, a point, the box, the pot and the shells
  shine: { n: [8, -6], ne: [6, 1], f: FAR }, shinehi: { n: [9, -10], ne: [9, -2], f: FAR }, tap: { n: [9, -5], f: FAR }, point: { n: [12, 1], f: FAR },
  boxlow: { n: [8, 7], f: [9, 8] }, boxhi: { n: [10, 0], f: [11, 1] }, dip: { n: [10, -7], f: [7, 4] }, sitput: { n: [4, 1], f: [6, 5] },
  serve: { n: [3, -4], f: [13, -4] }, put: { n: [3, 5], f: [13, 5] }, pay: { n: [10, 2], f: [-11, 3] }, reachup: { n: [13, -17], f: FAR },
  fold: { n: [3, 1], ne: [-4, 4], f: [-4, 2], fe: [6, 4] }, grip: { n: [10, 0], f: [12, 2] }, coat: { n: [1, 2], ne: [6, 5], f: [2, 6] },
};
const POSE_LIST = [
  ["stand", "stand", "rest"], ["w1", "w1", "sw1"], ["w2", "w2", "rest"], ["w3", "w3", "sw3"], ["w4", "w4", "rest"],
  ["hold1", "w1", "hold"], ["hold2", "w2", "hold"], ["hold3", "w3", "hold"], ["hold4", "w4", "hold"],
  ["carry1", "w1", "carry"], ["carry2", "w2", "carry"], ["carry3", "w3", "carry"], ["carry4", "w4", "carry"],
  ["hold", "stand", "hold"], ["carry", "stand", "carry"], ["high", "stand", "high"], ["heart", "stand", "heart"],
  ["over", "stand", "over"], ["reach", "stand", "reach"], ["shake", "stand", "shake"], ["pick", "stand", "pick", { lean: 2 }],
  ["eat", "stand", "eat"], ["akimbo", "stand", "akimbo"], ["clap1", "stand", "clap1"], ["clap2", "stand", "clap2"],
  ["stretch", "stand", "stretch"], ["fan1", "stand", "fan1"], ["fan2", "stand", "fan2"], ["cap", "stand", "cap"],
  ["look", "stand", "look"], ["up", "stand", "up"], ["grip", "stand", "grip"], ["coat", "stand", "coat"], ["between", "stand", "between"], ["between1", "w1", "between"], ["between2", "w2", "between"], ["between3", "w3", "between"], ["between4", "w4", "between"], ["pocket", "stand", "rest", { pot: true }], ["pot1", "w1", "sw1", { pot: true }], ["pot2", "w2", "rest", { pot: true }], ["pot3", "w3", "sw3", { pot: true }], ["pot4", "w4", "rest", { pot: true }], ["fingers", "stand", "fingers"],
  ["turn", "stand", "rest", { turn: true, hx: -3 }], ["noside", "stand", "rest", { hx: 2 }], ["nod", "stand", "rest", { hx: 2, hy: 3, shut: true }],
  ["tip", "tip", "rest", { hy: -1 }], ["tipup", "tip", "up", { hy: -1 }], ["tiplamp", "tip", "fingers", { hy: -1 }], ["duck", "kneel", "hold", { hx: 5, hy: 4, lean: 3 }],
  ["bow", "stand", "rest", { hx: 7, hy: 6, lean: 5, shut: true }], ["step", "step", "fold"], ["kneel", "kneel", "pick", { lean: 1 }],
  ["sit", "sit", "rest"], ["sitfold", "sit", "fold"], ["sitnod", "sit", "fold", { hx: 2, hy: 2, shut: true }],
  ["sitdoze", "sit", "rest", { hx: 3, hy: 3, shut: true }], ["sithigh", "sit", "high", { hx: 2, hy: 2, shut: true }],
  ["sitfingers", "sit", "fingers", { hx: 2, hy: 2, shut: true }], ["sitpick", "sit", "up", { lean: 2 }], ["siteat", "sit", "eat"], ["sitreach", "sit", "reach"], ["sitclap1", "sit", "clap1"],
  ["sitclap2", "sit", "clap2"],
  ["shine", "stand", "shine"], ["shinetip", "tip", "shinehi", { hy: -1 }], ["tap", "stand", "tap"], ["point", "stand", "point"], ["boxlow", "stand", "boxlow"], ["boxhi", "stand", "boxhi"],
  ["dip", "sit", "dip", { lean: 2 }], ["sitput", "sit", "sitput"], ["serve", "stand", "serve"], ["serve1", "w1", "serve"], ["serve2", "w2", "serve"], ["serve3", "w3", "serve"], ["serve4", "w4", "serve"],
  ["put", "stand", "put"], ["pay", "stand", "pay"], ["reachup", "stand", "reachup"], ["walkfold", "stand", "fold"], ["bowfold", "stand", "fold", { hx: 2, hy: 2 }],
];
const BL_F = Object.fromEntries(POSE_LIST.map((p, i) => [p[0], i]));
// Where the body's parts are in one pose (grid px).
function bodyAt(who, pose) {
  const o = BL_WHO[who], [, legs, upper, x = {}] = POSE_LIST[BL_F[pose]], u = UPPER[upper];
  const hip = legs === "sit" ? GY - 4 : legs === "kneel" ? GY - o.leg + 3 : legs === "tip" ? GY - o.leg - 2 : GY - o.leg;
  const top = hip - o.torso + 1, lean = x.lean || 0;
  const sh = [CX + lean, top + 1];
  const at = ([dx, dy]) => [sh[0] + dx, sh[1] + (o.small ? Math.round(dy * 0.8) : dy)];
  const near = at(u.n), far = at(u.f);
  const head = [CX - 3 + (x.hx || 0) + lean, top - 8 + (x.hy || 0)];
  return { o, legs, u, x, hip, top, lean, sh, near, far, ne: u.ne ? at(u.ne) : null, fe: u.fe ? at(u.fe) : null, head };
}
function personFrame(who, pose, look) {
  const b = bodyAt(who, pose), { o, legs, x, hip, top, lean, head } = b;
  const g = grid(GW, GH), [P, H, V] = pen(g);
  const thick = (from, to, ch) => { line(g, from[0], from[1], to[0], to[1], ch); line(g, from[0] + 1, from[1], to[0] + 1, to[1], ch); };
  const coat = look.rain ? o.coat : o.coat, hot = look.hot && who !== "holder" && who !== "cook";
  const hunterHot = who === "hunter" && look.hot;
  const body = hunterHot ? "I" : coat, shade = hunterHot ? "i" : o.shade;
  const sleeve = o.sleeve || body, cuff = o.cuff || shade;
  const glove = look.cold ? "q" : "s";
  const arm = (hand, elbow, ch, from) => {
    const mid = elbow || [Math.round((from[0] + hand[0]) / 2), Math.round((from[1] + hand[1]) / 2) + 1];
    thick(from, mid, ch);
    thick(mid, hand, look.hot ? "s" : ch);
    H(hand[0], hand[0] + 1, hand[1], glove); H(hand[0], hand[0] + 1, hand[1] + 1, glove);
  };
  arm(b.far, b.fe, cuff, [b.sh[0] + 1, b.sh[1]]);
  // legs
  const leg = (at, ch, up = 0) => { // a standing leg, its foot `at` px from the middle
    for (let y = hip + 1; y <= GY - up; y++) {
      const k = (y - hip) / Math.max(1, GY - hip), xx = Math.round(CX - 1 + at * k);
      H(xx, xx + 1, y, y >= GY - up - 1 ? "Z" : ch);
    }
    H(CX - 1 + at, CX + 1 + at, GY - up, "Z");
  };
  if (legs === "sit") {
    H(CX - 1, CX + 5, hip + 1, "l"); H(CX - 1, CX + 5, hip, o.legs);
    V(CX + 4, hip + 1, GY, o.legs); V(CX + 5, hip + 1, GY, o.legs); H(CX + 4, CX + 6, GY, "Z");
  } else if (legs === "kneel") {
    thick([CX - 2, hip], [CX - 2, GY - 1], "l"); H(CX - 7, CX - 1, GY, "l"); H(CX - 8, CX - 7, GY, "Z");
    H(CX, CX + 5, hip + 1, o.legs); V(CX + 4, hip + 1, GY, o.legs); V(CX + 5, hip + 1, GY, o.legs); H(CX + 4, CX + 7, GY, "Z");
  } else {
    const [a, c, ua, uc] = { stand: [-2, 2, 0, 0], tip: [-1, 1, 0, 0], w1: [-4, 4, 0, 0], w2: [-1, 1, 2, 0], w3: [4, -4, 0, 0], w4: [1, -1, 0, 2], step: [-2, 7, 0, 2] }[legs];
    leg(a, "l", ua); leg(c, o.legs, uc);
  }
  // the body: a torso, a long coat, apron, waistcoat, napkin
  const h = o.half;
  for (let y = top; y <= hip + (o.long && !hunterHot && legs !== "sit" ? o.long : 0); y++) {
    const d = Math.round(lean * Math.max(0, hip - y) / Math.max(1, hip - top));
    H(CX - h + d + (y === top ? 1 : 0), CX + h - 1 + d - (y === top ? 1 : 0), y, body);
    P(CX - h + d + (y === top ? 1 : 0), y, shade);
  }
  if (o.shirt) for (let y = top; y <= hip - 1; y++) { P(CX + h - 2 + (y < top + 3 ? lean : 0), y, "I"); P(CX + h - 3 + (y < top + 3 ? lean : 0), y, y < top + 3 ? "I" : "V"); }
  if (o.apron) { for (let y = top + 3; y <= GY - 3; y++) H(CX - 1 + lean, CX + h - 1 + lean, y, "F"); H(CX - h + lean, CX + lean, top + 3, "F"); line(g, CX - 1 + lean, top + 3, CX + 1 + lean, top, "f"); }
  if (o.bib) { for (let i = 0; i < 4; i++) H(CX + h - 4 + lean + Math.floor(i / 2), CX + h - 1 + lean, top + i, "F"); }
  if (who === "hunter") { line(g, CX - 2 + lean, top, CX + 2 + lean, hip - 2, "D"); H(CX - 1, CX + 3, hip - 1, "h"); H(CX - 1, CX + 3, hip, "h"); }
  // the head, facing right (turned: looking back)
  const [hx, hy] = head, face = (col) => (x.turn ? hx + 6 - col : hx + col);
  const F = (c0, c1, y, ch) => H(Math.min(face(c0), face(c1)), Math.max(face(c0), face(c1)), hy + y, ch);
  F(2, 5, 0, o.hair); F(0, 6, 1, o.hair); F(0, 1, 2, o.hair); F(2, 6, 2, "s");
  F(0, 1, 3, o.hair); F(2, 6, 3, "s"); F(0, 0, 4, o.hair); F(1, 6, 4, "s"); F(1, 6, 5, "s"); F(1, 5, 6, "s"); F(2, 4, 7, "S");
  F(3, 3, 4, "k"); F(5, 5, 4, x.shut ? "S" : "k");
  if (x.shut) { F(2, 3, 4, "k"); F(5, 6, 4, "k"); }
  F(4, 5, 6, "r");
  if (o.bun) { F(-2, 0, 0, o.hair); F(-3, 0, 1, o.hair); F(-2, -1, 2, o.hair); }
  if (o.beard) { F(1, 2, 5, o.hair); F(1, 3, 6, o.hair); F(6, 6, 5, o.hair); F(6, 6, 6, o.hair); F(2, 6, 7, o.hair); F(3, 5, 8, o.hair); F(4, 5, 6, "r"); }
  if (o.cap) { F(1, 5, -1, "E"); F(0, 6, 0, "E"); F(0, 6, 1, "e"); F(6, 8, 1, "E"); }
  if (o.scarf) { F(1, 5, -1, "U"); F(0, 6, 0, "U"); F(0, 6, 1, "U"); F(0, 1, 2, "U"); F(0, 1, 3, "U"); F(-2, 0, 4, "U"); F(-2, -1, 5, "U"); }
  if (look.rain) { F(1, 5, -2, o.coat); F(0, 6, -1, o.coat); F(-1, 6, 0, o.coat); F(-1, 1, 1, o.coat); F(2, 6, 1, o.shade); for (let y = 2; y <= 6; y++) F(-1, 1, y, o.coat); F(-1, 2, 7, o.coat); F(-1, 2, 8, o.coat); }
  if (look.cold) { H(CX - 3 + lean, CX + 3 + lean, top, "R"); H(CX - 2 + lean, CX + 3 + lean, top - 1, "R"); V(CX - 3 + lean, top + 1, top + 4, "R"); V(CX - 2 + lean, top + 1, top + 4, "q"); }
  if (look.snow && !look.hot) { F(1, 4, look.rain ? -3 : -1, "n"); F(2, 3, look.rain ? -4 : -2, "n"); H(CX - h + lean, CX - h + 1 + lean, top, "n"); }
  // the teapot inside his coat: a bulge, its lid, rim and spout looking out
  if (x.pot) {
    for (let y = top + 3; y < top + 7; y++) H(CX + h - 1, CX + h + (y > top + 3 && y < top + 6 ? 2 : 1), y, o.coat);
    P(CX + 1, top - 1, "C"); H(CX - 1, CX + 3, top, "F"); H(CX - 2, CX + 4, top + 1, "F"); H(CX - 2, CX + 4, top + 2, "C"); P(CX + 5, top, "F"); P(CX + 6, top - 1, "F"); H(CX - 3, CX + 5, top + 3, "l");
  }
  // the near arm over the body
  arm(b.near, b.ne, o.sleeve ? sleeve : shade, b.sh);
  if (hunterHot) { const [nx, ny] = [b.sh[0] + 3, b.sh[1] + 3]; H(nx - 2, nx + 3, ny - 1, "m"); for (let i = 0; i < 10; i++) H(nx - 3 + (i < 2 ? 1 : 0), nx + 3, ny + i, i === 9 || (i % 4 === 3) ? "m" : "M"); V(nx + 1, ny + 2, ny + 9, "m"); }
  return out(g);
}
// The sheets: the same poses in the weather's clothes (made while the file loads, painted on first use).
const LOOK_KEYS = ["dry", "hot", "rain", "raincold", "cold", "snow", "snowcold", "rainhot"];
const lookOf = (key) => ({ rain: key.startsWith("rain"), cold: key.endsWith("cold"), hot: key.endsWith("hot"), snow: key.startsWith("snow") });
const peopleDefs = (key) => Object.fromEntries(Object.keys(BL_WHO).map((who) => [who, { frames: POSE_LIST.map((p) => personFrame(who, p[0], lookOf(key))), pal: BL_PAL }]));
const BL_PEOPLE_DEFS = Object.fromEntries(LOOK_KEYS.map((k) => [k, peopleDefs(k)]));
const BL_PEOPLE = Object.fromEntries(LOOK_KEYS.map((k) => [k, lazyArt(BL_PEOPLE_DEFS[k])]));

// ---- art: the things
const draw = (w, h, fn) => { const g = grid(w, h), [P, H, V] = pen(g); fn(P, H, V, g); return out(g); };
const CLOCK = draw(8, 9, (P, H) => { H(2, 5, 0, "D"); H(1, 6, 1, "P"); for (let y = 2; y < 7; y++) H(0, 7, y, "P"); for (let y = 2; y < 6; y++) H(2, 5, y, "n"); P(3, 3, "k"); P(3, 4, "k"); P(4, 4, "k"); H(0, 7, 7, "D"); P(1, 8, "D"); P(6, 8, "D"); });
const CLOCK_FLAT = draw(14, 9, (P, H) => { H(3, 10, 3, "D"); H(1, 12, 4, "n"); H(0, 13, 5, "n"); H(1, 12, 6, "n"); H(0, 0, 4, "D"); H(13, 13, 4, "D"); H(3, 10, 7, "P"); H(2, 11, 8, "D"); H(6, 9, 5, "k"); P(6, 4, "k"); });
const CLOCK_SNOW = CLOCK.map((r, y) => (y === 0 ? "..nnnn.." : y === 1 ? ".nnnnnn." : r));
const CLOCK_FLAT_SNOW = CLOCK_FLAT.map((r, y) => (y === 3 ? "..nnnnnnnnnn.." : r));
const BOOKS = [0, 1, 2].map((f) => draw(10, 12, (P, H, V) => {
  H(0, 9, 11, "R"); H(1, 9, 10, "I"); H(0, 9, 9, "R"); H(1, 8, 8, "T"); H(1, 8, 7, "I"); H(1, 8, 6, "T");
  if (f === 0) { H(2, 7, 5, "C"); H(2, 7, 4, "C"); return; }
  H(0, 9, 5, "C"); H(1, 4, 4, "n"); H(5, 8, 4, "n");
  if (f === 1) { V(6, 0, 3, "n"); V(7, 0, 3, "n"); V(8, 1, 2, "n"); } else { V(3, 0, 3, "n"); V(2, 0, 3, "n"); V(1, 1, 2, "n"); }
}));
const TEAPOT = draw(10, 8, (P, H) => { H(4, 5, 0, "C"); H(3, 6, 1, "F"); for (let y = 2; y < 7; y++) H(2, 7, y, "F"); H(2, 7, 4, "C"); P(1, 4, "F"); P(0, 3, "F"); P(0, 2, "F"); P(8, 3, "F"); P(9, 4, "F"); P(8, 5, "F"); H(3, 6, 7, "f"); });
const HORSE = draw(10, 10, (P, H, V) => { H(6, 8, 0, "D"); H(6, 9, 1, "p"); H(6, 9, 2, "p"); P(8, 1, "k"); H(5, 7, 3, "p"); P(5, 2, "D"); H(1, 7, 4, "p"); H(1, 7, 5, "p"); P(0, 4, "D"); P(0, 5, "D"); V(2, 6, 7, "P"); V(6, 6, 7, "P"); H(0, 8, 8, "R"); H(1, 7, 9, "R"); });
const CAGE = draw(11, 13, (P, H, V) => { H(4, 6, 0, "Q"); P(5, 1, "Q"); H(3, 7, 2, "Q"); P(2, 3, "Q"); P(8, 3, "Q"); P(1, 4, "Q"); P(9, 4, "Q"); for (const x of [1, 3, 5, 7, 9]) V(x, 4, 11, "Q"); V(5, 2, 11, "Q"); H(1, 9, 7, "Q"); H(0, 10, 12, "H"); H(1, 9, 11, "H"); });
const FRAME = draw(11, 13, (P, H, V) => { H(0, 10, 0, "Y"); H(0, 10, 1, "x"); H(0, 10, 11, "x"); H(0, 10, 12, "Y"); V(0, 0, 12, "Y"); V(1, 1, 11, "x"); V(9, 1, 11, "x"); V(10, 0, 12, "Y"); });
const shadeRows = (P, H, x, y, snow) => { H(x + 3, x + 7, y, snow ? "n" : "X"); H(x + 2, x + 8, y + 1, snow ? "n" : "X"); H(x + 2, x + 8, y + 2, "X"); H(x + 1, x + 9, y + 3, "X"); H(x + 1, x + 9, y + 4, "X"); H(x, x + 10, y + 5, "x"); for (let i = 0; i <= 10; i += 2) P(x + i, y + 6, "x"); };
const LAMP = [false, true].map((snow) => draw(11, 24, (P, H, V) => { shadeRows(P, H, 0, 0, snow); V(5, 6, 21, "D"); H(3, 7, 22, "D"); H(2, 8, 23, "D"); }));
const SHADE = [false, true].map((snow) => draw(11, 7, (P, H) => shadeRows(P, H, 0, 0, snow)));
const LAMP_CARRIED = draw(30, 15, (P, H, V, g) => { for (let i = 0; i < 2; i++) line(g, 8, 6 + i, 27, 12 + i, "D"); H(26, 29, 14, "D"); shadeRows(P, H, 0, 2, false); });
const LAMP_FLAT = draw(28, 11, (P, H, V) => { for (let x = 0; x < 9; x++) { const h = 2 + Math.floor(x / 2.2); V(x + 1, 5 - h, 5 + h, x % 3 === 2 ? "x" : "X"); } for (let y = 0; y < 11; y += 2) P(0, y, "x"); H(10, 24, 5, "D"); H(10, 24, 6, "D"); V(25, 3, 8, "D"); V(26, 3, 8, "D"); });
const CHAIR = draw(10, 17, (P, H, V) => { V(0, 0, 16, "P"); V(1, 0, 16, "P"); H(2, 3, 2, "P"); H(2, 3, 5, "P"); H(0, 9, 9, "p"); H(0, 9, 10, "p"); V(8, 11, 16, "P"); V(9, 11, 16, "P"); });
const TABLE = [0, 1].map((f) => draw(44, 11, (P, H, V, g) => {
  H(0, 43, 0, "I"); H(0, 43, 1, "I"); for (let x = 1; x < 43; x++) { const drop = 3 + ((x + f * 3) % 8 < 4 ? (f ? 2 : 1) : 0); V(x, 2, drop, Math.floor(x / 4) % 2 ? "R" : "I"); }
  line(g, 8, 5, 14, 10, "D"); line(g, 14, 5, 8, 10, "D"); line(g, 29, 5, 35, 10, "D"); line(g, 35, 5, 29, 10, "D");
}));
const TABLE_FOLDED = draw(20, 22, (P, H, V, g) => { for (let i = 0; i < 4; i++) line(g, 2 + i, 21, 12 + i, 0, i === 0 || i === 3 ? "D" : "p"); line(g, 9, 17, 17, 6, "H"); line(g, 6, 8, 16, 20, "H"); });
const BOX = draw(14, 9, (P, H, V) => { for (let y = 1; y < 9; y++) H(0, 13, y, "b"); H(0, 13, 0, "a"); H(0, 13, 1, "a"); V(6, 0, 4, "X"); V(7, 0, 4, "X"); H(0, 13, 8, "a"); });
const BOX_OPEN = draw(15, 11, (P, H) => { H(0, 2, 0, "X"); H(12, 14, 0, "X"); H(1, 3, 1, "b"); H(11, 13, 1, "b"); H(2, 12, 2, "D"); H(2, 12, 3, "a"); for (let y = 4; y < 11; y++) H(1, 13, y, "b"); H(1, 13, 10, "a"); H(6, 8, 4, "X"); H(6, 8, 5, "X"); });
const PAPER = draw(11, 8, (P, H) => { H(2, 7, 0, "d"); H(1, 9, 1, "d"); H(0, 10, 2, "d"); H(0, 10, 3, "i"); H(1, 10, 4, "d"); H(0, 9, 5, "d"); H(1, 8, 6, "i"); H(3, 6, 7, "d"); });
// the pocket lamp points right, its lit end in front; the beam leaves that end and widens downwards
const TORCH = draw(6, 4, (P, H, V) => { H(0, 4, 1, "Q"); H(0, 4, 2, "H"); V(4, 0, 3, "H"); V(5, 0, 3, "y"); });
const BEAM = draw(8, 8, (P, H) => { for (let y = 0; y < 8; y++) H(Math.floor(y / 2), Math.min(7, y + 1), y, "y"); });
const STICK = draw(3, 3, (P, H) => { H(1, 2, 0, "n"); H(0, 2, 1, "n"); H(0, 1, 2, "n"); });
const COIN = draw(3, 3, (P, H) => { P(1, 0, "Y"); H(0, 2, 1, "Y"); P(1, 1, "y"); P(1, 2, "Y"); });
const CHALK = draw(14, 5, (P, H) => { H(0, 11, 3, "n"); H(0, 11, 4, "n"); H(0, 1, 0, "n"); H(0, 1, 1, "n"); H(0, 1, 2, "n"); });
const POT = [false, true].map((snow) => draw(12, 9, (P, H) => {
  H(2, 4, 0, "K"); H(7, 9, 0, "K"); H(1, 5, 1, "K"); H(6, 10, 1, "K"); P(3, 1, "O"); P(8, 1, "O"); H(1, 10, 2, "K"); P(2, 2, "O"); P(5, 2, "B"); P(6, 2, "O"); P(9, 2, "B");
  H(0, 11, 3, "H"); for (let y = 4; y < 8; y++) H(1, 10, y, "K"); H(2, 9, 8, "K"); P(0, 4, "H"); P(11, 4, "H"); P(2, 5, "H"); P(2, 6, "H");
}));
const CONE = draw(7, 11, (P, H, V) => { V(1, 0, 4, "Y"); V(2, 2, 4, "x"); V(3, 0, 4, "Y"); V(4, 1, 4, "Y"); V(5, 0, 4, "x"); H(0, 6, 5, "F"); H(0, 6, 6, "F"); H(1, 5, 7, "F"); H(1, 5, 8, "f"); H(2, 4, 9, "F"); P(3, 10, "F"); });
const SHELL = [draw(5, 4, (P, H) => { H(1, 3, 0, "K"); H(0, 4, 1, "K"); H(1, 3, 2, "B"); H(1, 3, 3, "K"); }), draw(5, 4, (P, H) => { H(1, 3, 0, "K"); H(0, 4, 1, "O"); H(1, 3, 2, "B"); H(1, 3, 3, "K"); })];
const BUCKET = [true, false].map((full) => draw(11, 11, (P, H, V) => { H(3, 7, 0, "H"); P(2, 1, "H"); P(8, 1, "H"); if (full) { H(3, 5, 1, "K"); H(4, 7, 2, "K"); P(5, 2, "B"); H(1, 9, 3, "K"); P(3, 3, "B"); P(7, 3, "B"); } H(1, 9, 4, "Q"); for (let y = 5; y < 10; y++) H(2, 8, y, y === 7 ? "H" : "Q"); H(3, 7, 10, "H"); }));
const LADDER = draw(14, 7, (P, H, V, g) => { H(2, 11, 0, "p"); H(2, 11, 1, "P"); line(g, 3, 1, 0, 6, "P"); line(g, 10, 1, 13, 6, "P"); line(g, 4, 1, 1, 6, "P"); line(g, 9, 1, 12, 6, "P"); });
const DOOR = draw(18, 34, (P, H, V) => { for (let y = 0; y < 34; y++) H(0, 17, y, "I"); for (let y = 2; y < 34; y++) H(2, 15, y, "h"); for (const y of [4, 18]) { for (let i = 0; i < 10; i++) H(4, 13, y + i, "P"); H(4, 13, y, "D"); V(4, y, y + 9, "D"); } P(13, 18, "Y"); P(13, 19, "Y"); P(14, 18, "Y"); });
const DTABLE = draw(28, 7, (P, H, V) => { H(0, 27, 0, "F"); H(0, 27, 1, "F"); for (let x = 0; x < 28; x++) V(x, 2, 3, x % 4 < 2 ? "F" : "f"); V(13, 4, 5, "D"); V(14, 4, 5, "D"); H(9, 18, 6, "D"); });
const STOOL = [false, true].map((flip) => { const r = draw(9, 14, (P, H, V) => { V(0, 0, 13, "P"); H(0, 8, 8, "p"); H(0, 8, 9, "p"); V(8, 10, 13, "P"); H(1, 2, 2, "P"); }); return flip ? mirror(r) : r; });
const AWNING = draw(48, 41, (P, H, V) => { for (let x = 0; x < 48; x++) { const c = Math.floor(x / 6) % 2 ? "F" : "R"; V(x, 0, 4 + (x % 6 > 0 && x % 6 < 5 ? 1 : 0), c); } V(2, 6, 40, "H"); V(45, 6, 40, "H"); });
const SMALL_LAMP = draw(6, 9, (P, H, V) => { H(2, 3, 0, "H"); P(1, 1, "H"); P(4, 1, "H"); H(1, 4, 2, "H"); for (let y = 3; y < 7; y++) H(1, 4, y, "Y"); V(2, 4, 5, "y"); H(0, 5, 7, "H"); H(0, 5, 8, "H"); });
const SMALL_LAMP_OFF = SMALL_LAMP.map((r) => r.replace(/[Yy]/g, "d"));
const STREET_LAMP = draw(11, 38, (P, H, V) => { H(3, 7, 0, "K"); H(1, 9, 1, "K"); for (let y = 2; y < 8; y++) H(2, 8, y, "y"); V(2, 2, 7, "K"); V(8, 2, 7, "K"); H(3, 7, 8, "K"); V(5, 9, 35, "H"); V(6, 9, 35, "K"); H(3, 8, 36, "K"); H(2, 9, 37, "K"); });
const pigeonRows = (o) => draw(13, 11, (P, H, V, g) => {
  const y = o.sit ? 2 : 0;
  H(2, 8, 4 + y, "j"); H(1, 9, 5 + y, "j"); H(0, 9, 6 + y, "u"); H(2, 8, 7 + y, "j"); P(0, 5 + y, "u"); H(3, 7, 5 + y, "u");
  const hx = o.back ? 3 : 8 + (o.peck ? 1 : 0);
  H(hx, hx + 2, 1 + y, "j"); H(hx, hx + 2, 2 + y, "j"); H(o.back ? 3 : 7, o.back ? 5 : 9, 3 + y, "z");
  P(o.back ? 3 : 10, 2 + y, "k"); if (o.back) { P(2, 2 + y, "Y"); } else P(hx + 3, 2 + y, "Y");
  if (!o.sit) { if (o.step) { line(g, 4, 8, 3, 10, "w"); line(g, 6, 8, 8, 10, "w"); } else { V(4, 8, 10, "w"); V(6, 8, 10, "w"); } } else H(3, 7, 10, "u");
});
const PIGEON = [pigeonRows({}), pigeonRows({ step: true }), pigeonRows({ back: true }), pigeonRows({ sit: true }), pigeonRows({ sit: true, back: true })];
const SPARROW = draw(8, 6, (P, H) => { H(4, 6, 0, "h"); H(1, 6, 1, "h"); P(6, 1, "k"); P(7, 1, "Y"); H(0, 5, 2, "P"); H(1, 5, 3, "p"); P(3, 4, "D"); P(3, 5, "D"); P(0, 1, "P"); });
const BAG = draw(8, 9, (P, H) => { H(2, 5, 0, "D"); P(1, 1, "D"); P(6, 1, "D"); P(1, 2, "D"); P(6, 2, "D"); for (let y = 3; y < 9; y++) H(0, 7, y, "h"); H(0, 7, 3, "D"); });
const BLANKET = draw(13, 9, (P, H, V) => { H(0, 8, 0, "T"); H(0, 10, 1, "T"); H(0, 11, 2, "T"); H(1, 12, 3, "T"); for (let y = 4; y < 8; y++) H(5, 12, y, "T"); for (const x of [3, 7, 10]) V(x, 1, 7, "F"); H(1, 12, 3, "F"); for (let x = 5; x < 13; x += 2) P(x, 8, "T"); });
const FAN_BOOK = draw(7, 8, (P, H, V) => { for (let y = 0; y < 8; y++) H(0, 6, y, "C"); V(5, 1, 6, "n"); V(0, 0, 7, "c"); });
const HANDS = [2, 3, 4, 5].map((n) => draw(9, 11, (P, H, V) => { for (let i = 0; i < n; i++) V(i * 2, 0, 5, "s"); H(0, n * 2 - 2, 6, "s"); H(0, 7, 7, "s"); H(0, 7, 8, "s"); H(2, 5, 9, "S"); H(2, 5, 10, "S"); }));
const HEART_BREATH = [draw(5, 3, (P, H) => { H(1, 3, 0, "n"); H(0, 4, 1, "n"); H(1, 3, 2, "n"); })];
// The heap: a cone of black mussel shells, open ones showing blue-grey inside.
function heapRows(h, half, o = {}) {
  const w = half * 2 + 5, g = grid(w, h), [P, H] = pen(g), c = half + 2;
  const at = (y) => Math.round(2 + (half - 2) * Math.pow((y + 1) / h, 0.85));
  for (let y = 0; y < h; y++) H(c - at(y), c + at(y), y, "K");
  // open shells lying every way: each a pointed almond, black rim, blue-grey inside with a pale pearl line
  const SH = [["uu....", "uBBu..", ".uBBu.", "..uBBu", "....uu"], ["....uu", "..uBBu", ".uBBu.", "uBBu..", "uu...."], [".uuu..", "uBBBuu", ".uuBBu", "...uu."], ["..uuu.", "uuBBBu", "uBBuu.", ".uu..."]];
  let seed = 7 + h;
  const rnd = () => (seed = (seed * 75 + 74) % 65537) / 65537;
  for (let y = 0; y < h - 1; y += 4) for (let x = (y % 8) / 2; x < w - 3; x += 6) {
    const xx = x + Math.floor(rnd() * 3) - 1, yy = y + Math.floor(rnd() * 2), sh = SH[Math.floor(rnd() * SH.length)];
    if (Math.abs(xx + 3 - c) > at(Math.min(h - 1, yy + 1)) - 1) continue;
    sh.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== "." && yy + j < h && Math.abs(xx + i - c) <= at(yy + j)) P(xx + i, yy + j, o.fog ? (row[i] === "K" ? "K" : "l") : row[i]); });
  }
  for (let y = 1; y < h; y += 2) { P(c - at(y) - 1, y, "K"); if (y % 4 === 1) P(c + at(y) + 1, y, "K"); }
  if (o.snow) for (let x = 0; x < w; x++) { let y = 0; while (y < h && g[y][x] === ".") y++; if (y < h - 1) for (let k = 0; k < (h > 6 ? 3 : 1) && y + k < h; k++) P(x, y + k, "n"); for (let y2 = y + 8; y2 < h - 2; y2 += 9) if ((x + y2) % 6 < 2 && g[y2][x] !== ".") P(x, y2 - (x % 5 === 0 ? 1 : 0), "n"); }
  return out(g);
}
const HEAP_SIZE = [[0, 0], [4, 9], [8, 12], [13, 14], [29, 16]]; // by level: rows, half width
const HEAPS = {};
for (const [key, o] of [["heap", {}], ["heapSnow", { snow: true }], ["heapFog", { fog: true }]]) {
  for (let lv = 1; lv <= 4; lv++) for (const more of [0, 1]) {
    const [h, half] = HEAP_SIZE[lv];
    HEAPS[`${key}${lv}${more ? "m" : ""}`] = { frames: [heapRows(h + more * 3, half + (more && lv < 4 ? 1 : 0), o)], pal: BL_PAL };
  }
}
const one = (rows, o) => ({ frames: [rows], pal: BL_PAL, ...o });
const many = (frames, o) => ({ frames, pal: BL_PAL, ...o });
const BL_ART = {
  clock: many([CLOCK, CLOCK_SNOW]), clockFlat: many([CLOCK_FLAT, CLOCK_FLAT_SNOW]), books: many(BOOKS), teapot: one(TEAPOT), horse: one(HORSE),
  cage: one(CAGE, { ring: false }), frame: one(FRAME), lamp: many(LAMP), shade: many(SHADE), lampCarried: one(LAMP_CARRIED), lampFlat: one(LAMP_FLAT),
  chair: one(CHAIR), table: many(TABLE), tableFolded: one(TABLE_FOLDED), box: one(BOX), boxOpen: one(BOX_OPEN), paper: one(PAPER),
  torch: one(TORCH), beam: one(BEAM, { ring: false }), coin: one(COIN), chalk: one(CHALK, { pal: { ...BL_PAL, o: "#7d818c" } }), stick: one(STICK), pot: many(POT), cone: one(CONE), shell: many(SHELL),
  bucket: many(BUCKET), ladder: one(LADDER), door: one(DOOR), dtable: one(DTABLE), stool: many(STOOL), awning: one(AWNING),
  lantern: many([SMALL_LAMP, SMALL_LAMP_OFF]), streetLamp: one(STREET_LAMP), pigeon: many(PIGEON), sparrow: one(SPARROW), bag: one(BAG),
  blanket: one(BLANKET), book: one(FAN_BOOK), hands: many(HANDS), breath: many(HEART_BREATH, { pal: { ...BL_PAL, o: "#8fa6c4" } }), ...HEAPS,
};
const sprites = lazyArt(BL_ART);

// ---- the plan
const SCENES_BY = {
  lead: [["pavement"], ["pavement"], ["chalk"], ["chalk"], ["early"], ["early"]],
  sat: [["early"], ["early"], ["bargain"], ["mussels", "bargain"], ["lamps"], ["lamps"]],
  sun: [["lamps"], ["lamps"], ["cage"], ["heap", "cage"], ["pack"], ["homeward"]],
};
const FOOD_SCENES = ["mussels", "heap", "homeward"];
// The heap's level: 0 none, 1 ankle high, 2 knee, 3 hip, 4 a head over the seated diners.
function heapLevel(part, dayIndex, cl) {
  if (part !== "day") return 0;
  if (dayIndex === 0) return cl < 3 ? 0 : cl === 3 ? 1 : 2;
  return cl < 3 ? 3 : 4;
}
function plan(ctx) {
  const cl = cell(ctx), part = ctx.part === "lead" ? "lead" : ctx.dayIndex === 0 ? "sat" : "sun";
  const t = ctx.temperature;
  const rain = ctx.family === "rain" || ctx.family === "storm", hot = ctx.band === "hot" || t >= 25;
  const scenes = hot && part === "sat" && cl === 3 ? ["bargain", "mussels"] : SCENES_BY[part][cl];
  const storm = ctx.family === "storm", wind = !rain && windOf(ctx) === 2, snow = ctx.family === "snow";
  const cold = ctx.band === "freezing", fog = ctx.family === "fog";
  const look = rain ? (cold ? "raincold" : hot ? "rainhot" : "rain") : snow ? (cold ? "snowcold" : hot ? "hot" : "snow") : cold ? "cold" : hot ? "hot" : "dry";
  const lit = cl === 0 || cl === 1 || cl >= 4 || fog;
  return { part, cl, scenes, heap: heapLevel(ctx.part, ctx.dayIndex, cl), rain, storm, wind, snow, cold, fog, hot, look, lit,
    meals: (part !== "lead" && cl === 3), lampBy: part === "lead" || (part === "sat" && cl < 4), key: `${part}${cl}` };
}
// What bargain is for now: the floor lamp, then the chair, then the clock.
function bargainFor(P, st) {
  if (P.lampBy && !st.lamp) return "lamp";
  if (st.chairGone !== P.key) return "chair";
  return st.clockGone !== P.key ? "clock" : null;
}
// Which cards carry what: a wide one both, else two of 200 px, else one (the two take turns), else none.
function stageCards(cards) {
  const wide = cards.find((c) => c.width >= 460);
  if (wide) return [{ el: wide.el, parts: ["stall", "food"] }];
  const two = cards.filter((c) => c.width >= 200).slice(0, 2);
  if (two.length === 2) return [{ el: two[0].el, parts: ["stall"] }, { el: two[1].el, parts: ["food"] }];
  return two.length ? [{ el: two[0].el, parts: ["stall", "food"], turns: true }] : [];
}

// ---- the stage
const BH = 76, FLOOR = 74, RW = 200;
function rootEl(part) {
  const el = document.createElement("div");
  el.dataset.brPart = part;
  el.style.cssText = `position:absolute;left:0;top:0;width:${RW}px;height:${BH}px;z-index:0`;
  return el;
}
function stageFor(run) {
  let st = run.br;
  if (st && st.d && !st.d.dead) return st;
  const all = DECOR.forDecor(run.owner).filter((c) => c.width >= 200), spot = { w: 200, up: 64 };
  // where no card is blank, the ones with the least drawn above them first
  // (a graph behind the set is less harm than words under it)
  const words = (c) => (Array.isArray(c.ink) ? quietX({ top: c.top, ink: c.ink.filter((q) => q.k >= 1) }, c.l, spot.w, spot.up, c.l, c.l + c.width - spot.w).cost : 0);
  const pool = blankFirst(upperCards(all, 200, 0.95).sort((a, b) => words(a) - words(b) || blankCost(a, spot) - blankCost(b, spot)), spot);
  const list = stageCards(pool);
  if (!list.length) return null;
  st = run.br = { list, roots: { stall: rootEl("stall"), food: rootEl("food") }, things: {}, turns: !!list[0].turns };
  st.d = run.decorate({
    id: "braderie", zone: "top", h: BH, inset: 0, sink: 2,
    pick: (cards) => cards.filter((c) => st.list.some((s) => s.el === c.el)),
    draw: (box) => {
      const own = st.list.find((s) => s.el === box.card.el);
      st.w = st.w || {};
      own.parts.forEach((part) => {
        // the restaurant alone on its card takes the stretch with the least drawn above it
        const root = st.roots[part], c = box.card, quiet = () => Math.round(quietX(c, c.l, RW, 60, c.l, c.l + Math.max(0, box.w - RW)).x - c.l);
        const left = part === "stall" ? Math.max(0, box.w - RW) : own.parts.length > 1 ? 0 : quiet();
        root.style.left = `${left}px`;
        st.w[part] = { left, box: box.w };
        box.el.appendChild(root);
      });
    },
    grow: (box) => fadeIn(box, 600), leave: fadeOut,
  });
  return st;
}
// A picture in a root: x its middle, y its foot's height above the card.
function place(o) {
  o.el.style.transform = `translate(${Math.round(o.x - o.sp.w / 2)}px,${Math.round(FLOOR - o.sp.h + 2 - o.y)}px)`;
}
function thing(root, name, sp, x, y = 0, z = 3, f = 0) {
  const el = document.createElement("div");
  el.dataset.br = name;
  el.style.cssText = `position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px;z-index:${z}`;
  const pic = frameEl(sp, f, 0, 0);
  el.appendChild(pic);
  root.appendChild(el);
  const o = { el, pic, sp, x, y, f, name, dir: 1 };
  place(o);
  return o;
}
function setPic(o, f, sp) {
  if (sp && sp !== o.sp) {
    o.sp = sp; o.el.style.width = `${sp.w}px`; o.el.style.height = `${sp.h}px`;
    const n = frameEl(sp, f, 0, 0);
    n.style.transform = o.pic.style.transform;
    o.pic.replaceWith(n); o.pic = n; place(o);
  }
  o.f = f;
  setFrame(o.pic, o.sp, f);
}
const flipPic = (o, dir) => { o.dir = dir; o.pic.style.transform = dir < 0 ? "scaleX(-1)" : ""; };
function move(X, o, x, y, ms, easing) {
  const from = o.el.style.transform;
  o.x = x; o.y = y;
  place(o);
  return X.run.move(o.el, [{ transform: from }, { transform: o.el.style.transform }], ms, easing || "linear");
}
function fade(X, o, to, ms = 500) {
  const el = o.el, from = el.style.opacity === "" ? 1 : +el.style.opacity;
  el.style.opacity = String(to);
  return X.run.move(el, [{ opacity: from }, { opacity: to }], ms);
}
async function fadeAway(X, o, ms = 400) { if (!o || !o.el.isConnected) return; await fade(X, o, 0, ms); o.el.remove(); }
// A thing of the set, kept by name: there or not, faded when it changes.
function keep(X, name, want, make) {
  const things = X.st.things;
  let o = things[name];
  if (want && !o) {
    o = things[name] = make();
    if (X.started) { o.el.style.opacity = "0"; fade(X, o, 1, 600); }
  } else if (!want && o) { delete things[name]; if (X.started) fadeAway(X, o, 600); else o.el.remove(); }
  return o || null;
}

// ---- people
const HAND = (p, which) => { const b = bodyAt(p.who, p.pose), [gx, gy] = b[which], x = (gx + 2) * 2; return [p.dir > 0 ? x : p.sp.w - x, (gy + 2) * 2]; };
function person(X, part, who, x, dir = 1, z = 6, name = who) {
  const p = thing(X.st.roots[part], name, X.people[who], x, 0, z, BL_F.stand);
  Object.assign(p, { who, pose: "stand", items: [] });
  flipPic(p, dir);
  p.el.style.opacity = "0";
  X.cast.add(p);
  return p;
}
// An item in a hand: its point (ax, ay, art px) lies on the hand.
function carry(X, p, name, sp, which = "near", ax = 0, ay = 0, f = 0, under = false) {
  const el = document.createElement("div");
  el.dataset.br = name;
  el.style.cssText = `position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px;z-index:${under ? -1 : 2}`;
  const pic = frameEl(sp, f, 0, 0);
  el.appendChild(pic);
  p.el.appendChild(el);
  const it = { el, pic, sp, which, ax, ay, name, f };
  p.items.push(it);
  seat(p, it);
  return it;
}
function seat(p, it) {
  if (it.hat) return seatHat(p, it);
  const [hx, hy] = HAND(p, it.which), ax = (it.ax + 1) * 2;
  it.pic.style.transform = p.dir < 0 && !it.upright ? "scaleX(-1)" : "";
  it.el.style.transform = `translate(${Math.round(hx - (p.dir < 0 && !it.upright ? it.sp.w - ax : ax))}px,${Math.round(hy - (it.ay + 1) * 2)}px)`;
}
function release(p, it) { p.items.splice(p.items.indexOf(it), 1); it.el.remove(); }
function pose(p, name, dir) {
  if (dir && dir !== p.dir) flipPic(p, dir);
  p.pose = name;
  setPic(p, BL_F[name]);
  p.items.forEach((it) => seat(p, it));
}
// Put a held thing where `to` says (its grip moves, not the hand): taking it up and setting it down.
function gripAt(p, it, to) {
  const a = itemAt(p, it);
  it.ax += Math.round((a.x - to.x) / 2) * p.dir;
  it.ay += Math.round((to.y - a.y) / 2);
  seat(p, it);
}
const grip = (p, it, ax, ay) => { it.ax = ax; it.ay = ay; seat(p, it); };
// Out of the hand onto the ground or a table, where it then stands.
function standDown(X, part, p, it, y, z = 8) {
  if (y !== undefined) gripAt(p, it, { x: itemAt(p, it).x, y });
  const at = itemAt(p, it), o = thing(X.st.roots[part], it.name, it.sp, at.x, at.y, z, it.f);
  if (p.dir < 0) flipPic(o, -1);
  release(p, it);
  return o;
}
// From where it stands into the hand, without a jump.
function takeUp(X, p, o, name, ax, ay, which = "near") {
  const it = carry(X, p, name, o.sp, which, ax, ay, o.f);
  gripAt(p, it, o);
  o.el.remove();
  return it;
}
const itemAt = (p, it) => {
  const m = /translate\((-?[\d.]+)px, ?(-?[\d.]+)px\)/.exec(it.el.style.transform);
  return { x: p.x - p.sp.w / 2 + +m[1] + it.sp.w / 2, y: FLOOR - (FLOOR - p.sp.h + 2 - p.y + +m[2] + it.sp.h - 2) };
};
// A thing on its way between two places (x: middle, y: foot above the card), solid, with a little arc.
async function fly(X, part, name, sp, from, to, ms = 500, lift = 6, f = 0, keepIt = false) {
  const o = thing(X.st.roots[part], name, sp, from.x, from.y, 8, f);
  const top = (x, y) => `translate(${Math.round(x - sp.w / 2)}px,${Math.round(FLOOR - sp.h + 2 - y)}px)`;
  const kf = arcFrames(from, to, -lift, (x, y) => ({ transform: top(x, y) }));
  o.x = to.x; o.y = to.y; place(o);
  await X.$(X.run.move(o.el, kf, ms));
  if (!keepIt) o.el.remove();
  return o;
}
// From one person's hand to another's: both reach, the thing crosses between.
async function give(X, part, a, it, b, which = "near", ax = it.ax, ay = it.ay, ms = 700) {
  const from = itemAt(a, it);
  const probe = carry(X, b, it.name, it.sp, which, ax, ay);
  const to = itemAt(b, probe);
  probe.el.style.visibility = "hidden";
  release(a, it);
  await fly(X, part, it.name, probe.sp, from, to, ms, 4);
  probe.el.style.visibility = "";
  return probe;
}
// Walk to x, the legs stepping (mode: "w", "hold" or "carry").
async function walk(X, p, x, o = {}) {
  const mode = o.mode || "w", speed = o.speed || X.speed, ms = Math.abs(x - p.x) / speed * 1000, dir = o.dir || (x < p.x ? -1 : 1);
  if (ms < 30) return;
  let going = true, k = 0;
  const step = () => { if (!going || !p.el.isConnected) return; pose(p, `${mode}${(k++ % 4) + 1}`, dir); X.run.later(150, step); };
  step();
  const ok = await move(X, p, x, p.y, ms);
  going = false;
  if (!ok) throw STOP;
  pose(p, mode === "w" ? "stand" : mode === "pot" ? "pocket" : mode, dir);
}
const show = (X, p, ms = 450) => X.$(fade(X, p, 1, ms));
// Comes in at x (fading in where it stands, both feet on the card) and walks to `to`.
async function enter(X, p, to, o = {}) {
  if (o.mode && o.mode !== "w") pose(p, o.mode);
  await show(X, p);
  await walk(X, p, to, o);
}
async function goOff(X, p, to, o = {}) {
  await walk(X, p, to, o);
  await X.$(fade(X, p, 0, 500));
  p.el.remove(); X.cast.delete(p);
}
const hop = (X, p, ys, ms) => X.run.fx(p.pic, ys.map((v) => ({ transform: `translateY(${v}px)${p.dir < 0 ? " scaleX(-1)" : ""}` })), { duration: ms });
const W = async (X, ms) => X.$(X.run.sleep(ms));
// Poses in turn, `n` times.
async function beat(X, p, list, ms, n = 1) {
  for (let i = 0; i < n; i++) for (const q of list) { pose(p, q); await W(X, ms); }
}
function fingers(X, p, n, on) {
  p.items.filter((i) => i.name === "fingers").forEach((i) => release(p, i));
  if (on) { const it = carry(X, p, "fingers", X.S.hands, "near", 3, 9, n - 2); it.el.dataset.n = n; }
}

// ---- the set
function zzz(X, p) { X.run.fx(p.pic, [{ transform: `translateY(0px)${p.dir < 0 ? " scaleX(-1)" : ""}` }, { transform: `translateY(1px)${p.dir < 0 ? " scaleX(-1)" : ""}` }, { transform: `translateY(0px)${p.dir < 0 ? " scaleX(-1)" : ""}` }], { duration: 1600, iterations: 3 }); }
const glowOn = (o, size, dy, op, bg) => { if (!o.glow) { o.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(size, o.sp.w / 2, dy, { opacity: op, bg })); o.glow = o.el.firstElementChild; } };
// in fog a lamp is a soft disc
const DISC = "radial-gradient(circle, rgba(255,226,150,.8) 0 34%, rgba(255,226,150,.45) 52%, rgba(255,226,150,0) 70%)";
function setStall(X) {
  const { P, D, S, st, scene } = X, R = st.roots.stall, sm = st.things;
  const stall = !(scene === "pavement" || scene === "chalk" || scene === "pack" || scene === "homeward");
  if ((!stall || scene === "pack") && sm.holder) { fadeAway(X, sm.holder, 500); delete sm.holder; }
  keep(X, "chalk0", scene === "chalk" ? !!sm.chalk0 : stall, () => thing(R, "chalk", S.chalk, 22, -2, 1));
  const c1 = keep(X, "chalk1", scene === "chalk" ? !!sm.chalk1 : stall, () => thing(R, "chalk", S.chalk, 112, -2, 1));
  if (c1) flipPic(c1, -1);
  const tab = keep(X, "table", stall, () => thing(R, "table", S.table, 66, 0, 3));
  if (tab && P.wind) X.run.loop(tab.pic.querySelector("img"), S.table.w, 700, 2);
  // the old chair stays where it was last set down; the sleeper's stands clear of the table
  const chairX = scene === "lamps" ? 170 : sm.chair ? sm.chair.x : 13;
  const chair = keep(X, "chair", stall && D.st.chairGone !== P.key, () => thing(R, "chair", S.chair, chairX, 0, scene === "lamps" ? 4 : 1));
  if (chair && scene === "lamps") flipPic(chair, -1);
  // on Sunday the birdcage is at the buyers' end of the table, on Saturday the clock
  const night = scene === "lamps", sun = P.part === "sun", horseX = night ? 103 : 74, end = night ? 74 : 103;
  const clockX = sun ? 35 : end, cageX = sun ? (night ? 74 : 105) : 35;
  const lampAt = P.lampBy && !D.st.lamp && stall;
  const lamp = keep(X, "lamp", lampAt, () => thing(R, "floorlamp", S.lamp, 170, 0, 5));
  if (lamp) setPic(lamp, P.snow ? 1 : 0);
  const clockAt = stall && D.st.clockGone !== P.key, flat = P.wind && (!!D.st.laid || scene !== "bargain");
  const clock = keep(X, "clock", clockAt, () => thing(R, "clock", flat ? S.clockFlat : S.clock, clockX, flat ? 11 : 20, 5));
  if (clock) { clock.x = flat ? clockX - 7 : clockX; clock.y = flat ? 11 : 20; setPic(clock, P.snow ? 1 : 0, flat ? S.clockFlat : S.clock); place(clock); }
  const books = keep(X, "books", stall, () => thing(R, "books", S.books, 60, 20, 4));
  if (books && P.wind) X.run.loop(books.pic.querySelector("img"), S.books.w, 900, 3);
  keep(X, "horse", stall, () => thing(R, "horse", S.horse, horseX, 20, 4));
  keep(X, "teapot", stall && scene !== "early", () => thing(R, "teapot", S.teapot, 88, 20, 4));
  const cageAt = stall && ((P.part === "sat" && P.cl >= 2) || (P.part === "sun" && !D.st.cage));
  keep(X, "cage", cageAt, () => thing(R, "birdcage", S.cage, cageX, 20, 4));
  keep(X, "frame", stall && P.part === "sun" && !!D.st.cage && !D.st.frame, () => thing(R, "frame", S.frame, cageX, 20, 4));
  [23, 48].forEach((x, i) => {
    const l = keep(X, `lantern${i}`, stall, () => thing(R, "stalllamp", S.lantern, x, 20, 4));
    if (!l) return;
    setPic(l, P.lit ? 0 : 1);
    if (P.lit) glowOn(l, P.fog ? 46 : 24, 10, P.fog ? 0.95 : 0.7, P.fog ? DISC : undefined); else if (l.glow) { l.glow.remove(); l.glow = null; }
  });
  keep(X, "sheet", stall && P.rain, () => {
    const el = document.createElement("div");
    el.dataset.br = "sheet";
    // a crumpled plastic sheet thrown over the things: a ragged edge and creases, no frame (never a glass case)
    el.style.cssText = `position:absolute;left:18px;top:30px;width:${P.storm ? 88 : 100}px;height:36px;z-index:5;clip-path:polygon(0 66%,6% 32%,18% 14%,34% 20%,48% 8%,64% 18%,80% 10%,93% 24%,100% 0,100% 40%,97% 78%,99% 100%,84% 90%,66% 98%,48% 88%,30% 97%,14% 90%,2% 100%);background:linear-gradient(96deg,transparent 0 22%,rgba(255,255,255,.4) 26%,transparent 31% 58%,rgba(255,255,255,.35) 63%,transparent 70%),rgba(175,215,240,.42)`;
    R.appendChild(el);
    return { el, name: "sheet" };
  });
}
// Where the restaurant's parts stand (a storm pulls the table to the door).
const foodAt = (storm) => storm
  ? { door: 18, gran: 38, table: 75, boy: 103, heap: 140, ladder: 176, gdir: 1, bdir: -1, turnB: 1, cdir: -1, cook: 83, pot: 73, cone: 57 }
  : { door: 18, gran: 172, table: 136, boy: 104, heap: 64, ladder: 33, gdir: -1, bdir: 1, turnB: -1, cdir: 1, cook: 122, pot: 132, cone: 149 };
function heapName(P, lv, more) { return `${P.snow ? "heapSnow" : P.fog ? "heapFog" : "heap"}${lv}${more ? "m" : ""}`; }
function setFood(X) {
  const { P, S, st, scene } = X, R = st.roots.food, at = foodAt(P.storm);
  const home = scene === "homeward";
  const there = P.part !== "lead" && !(P.part === "sat" && P.cl < 2);
  const table = there && !home;
  keep(X, "door", there, () => thing(R, "door", S.door, at.door, 0, 1));
  const heap = keep(X, "heap", there && P.heap > 0, () => thing(R, "heap", S[heapName(P, P.heap, X.D.st.tipped === P.key)], at.heap, 0, 2));
  if (heap) { setPic(heap, 0, S[heapName(P, P.heap, X.D.st.tipped === P.key)]); heap.el.dataset.level = P.heap; }
  keep(X, "stoolB", table, () => thing(R, "stool", S.stool, at.boy - at.bdir * 4, 0, 3, at.bdir > 0 ? 0 : 1));
  keep(X, "stoolG", table, () => thing(R, "stool", S.stool, at.gran - at.gdir * 4, 0, 3, at.gdir > 0 ? 0 : 1));
  keep(X, "dtable", table, () => thing(R, "dtable", S.dtable, at.table, 0, 6));
  keep(X, "awning", table && P.rain, () => thing(R, "awning", S.awning, P.storm ? 75 : 134, 0, 1));
  const lampPost = keep(X, "streetLamp", home, () => thing(R, "streetlamp", S.streetLamp, 112, 0, 1));
  if (lampPost) glowOn(lampPost, 44, 12, 0.8);
  if (!(table && P.meals)) ["gran", "boy"].forEach((n) => { const p = st.things[n]; if (p) { delete st.things[n]; fadeAway(X, p, 500); } });
  ["pot", "cone"].forEach((n) => { if (!(table && P.meals) && st.things[n]) { fadeAway(X, st.things[n], 500); delete st.things[n]; } });
}
function diners(X) {
  const { P, st } = X, at = foodAt(P.storm);
  return ["gran", "boy"].map((who) => {
    let p = st.things[who];
    if (!p) {
      p = st.things[who] = person(X, "food", who, at[who], who === "gran" ? at.gdir : at.bdir, 8);
      pose(p, "sit");
      fade(X, p, 1, 600);
    }
    p.sp = X.people[who];
    return p;
  });
}
const TOP = 14; // the diners' table top
// A diner takes one: the empty shell goes to the pot, picks a mussel, brings it
// to the mouth; the hand then lays the empty one on the heap of empties.
async function eat(X, p, pile) {
  const shell = (full) => carry(X, p, "shellbit", X.S.shell, "near", 2, 1, full ? 1 : 0);
  let it = shell(false);
  pose(p, "dip"); await W(X, 800);
  release(p, it); it = shell(true);
  await W(X, 500);
  pose(p, "siteat"); grip(p, it, 1, 0); await W(X, 1100);
  release(p, it); it = shell(false);
  if (pile) {
    pose(p, "sitput");
    const n = pile.length, x = itemAt(p, it).x + (n % 3 - 1) * 2;
    gripAt(p, it, { x, y: TOP + n * 3 });
    await W(X, 450);
    pile.push(standDown(X, "food", p, it, undefined, 9));
    pile[n].el.dataset.br = "empties";
  }
  pose(p, "sit");
  return pile ? null : it;
}
function pot(X) {
  const { P, S, st } = X, at = foodAt(P.storm);
  if (!st.things.pot) st.things.pot = thing(st.roots.food, "pot", S.pot, at.pot, TOP, 7);
  if (!st.things.cone) st.things.cone = thing(st.roots.food, "cone", S.cone, at.cone, TOP, 7);
}
// Breath at every mouth in the cold, steam off the pot.
function weatherLoop(X) {
  const { run, S, P } = X;
  if (!P.cold) return;
  const tick = () => {
    if (!X.on) return;
    X.cast.forEach((p) => {
      if (!p.el.isConnected || +p.el.style.opacity < 0.5) return;
      const b = bodyAt(p.who, p.pose), x = (b.head[0] + (p.pose === "turn" ? 0 : 10) + 1) * 2, y = (b.head[1] + 6) * 2;
      const root = p.el.parentNode, px0 = p.x - p.sp.w / 2 + (p.dir > 0 ? x : p.sp.w - x), py = FLOOR - p.sp.h + 2 - p.y + y;
      rise(run, root, S.breath, px0, py + 4, { dx: p.dir * 8, up: 7, ms: 1100, op: 0.95 });
      root.lastElementChild.dataset.br = "breath";
      root.lastElementChild.style.zIndex = 9;
    });
    const po = X.st.things.pot;
    if (po) { rise(run, po.el.parentNode, S.breath, po.x, FLOOR - po.y - po.sp.h + 4, { up: 14, ms: 1400, op: 0.8 }); po.el.parentNode.lastElementChild.style.zIndex = 9; }
    run.later(1500, tick);
  };
  tick();
}

// ---- the stallholder, always behind his table
const HOLDER_X = 112;
const post = (X) => (X.P.part === "sun" ? 128 : HOLDER_X);
// He stays from one sequence to the next while the stall is his to mind.
function holder(X) {
  const things = X.st.things;
  let h = things.holder;
  if (!h) {
    h = things.holder = person(X, "stall", "holder", post(X), 1, 2);
    if (X.started) fade(X, h, 1, 600); else h.el.style.opacity = "1";
  } else {
    X.cast.add(h);
    setPic(h, BL_F.stand, X.people.holder);
    h.items.slice().forEach((i) => release(h, i));
    h.x = post(X); h.el.style.zIndex = 2; place(h);
    pose(h, "stand", 1);
  }
  return h;
}
function idleHolder(X, h) {
  const { P } = X;
  if (P.storm) { pose(h, "grip", -1); h.el.style.zIndex = 6; }
  else if (P.wind) pose(h, "cap");
  else if (P.hot) { carry(X, h, "fanbook", X.S.book, "near", 2, 6); const fan = () => { if (!X.on || !h.fan) return; pose(h, h.pose === "fan1" ? "fan2" : "fan1"); X.run.later(400, fan); }; h.fan = true; pose(h, "fan1"); X.run.later(400, fan); }
  else pose(h, "stand");
}
function busy(X, h) { h.fan = false; h.items.filter((i) => i.name === "fanbook").forEach((i) => release(h, i)); }
// The hunter's extras: the lampshade as a rain hat.
function hat(X, h) {
  const sh = carry(X, h, "rainhat", X.S.shade, "near", 0, 0);
  sh.hat = true;
  seatHat(h, sh);
  return sh;
}
function seatHat(p, sh) {
  const b = bodyAt(p.who, p.pose), x = (b.head[0] + 4 + 1) * 2;
  sh.el.style.transform = `translate(${Math.round((p.dir > 0 ? x : p.sp.w - x) - sh.sp.w / 2)}px,${Math.round((b.head[1] + 3 + 1) * 2 - sh.sp.h)}px)`;
}
function hunterIn(X, x, dir, z = 6) {
  const h = person(X, "stall", "hunter", x, dir, z);
  if (X.P.rain) {
    hat(X, h);
  }
  return h;
}

// ---- the scenes
async function pavement(X) {
  const { S, st, P } = X, R = st.roots.stall;
  const b = thing(R, "pigeon", S.pigeon, 176, 0, 6);
  flipPic(b, -1);
  b.el.style.opacity = "0"; X.cast.add(b);
  await X.$(fade(X, b, 1, 700));
  let step = true, k = 0;
  const go = () => { if (!step) return; setPic(b, k++ % 2); X.run.later(220, go); };
  go();
  await X.$(move(X, b, 80, 0, P.wind ? 3200 : 4200));
  step = false;
  setPic(b, 0);
  await W(X, 800);
  setPic(b, 2); await W(X, 1200);
  setPic(b, 0); flipPic(b, 1); await W(X, 1200);
  flipPic(b, -1); await W(X, 700);
  setPic(b, 3); hop(X, b, [0, -2, 0], 300);
  await W(X, 3200);
  await X.$(fade(X, b, 0, 800));
  b.el.remove();
}
async function chalk(X) {
  const { S, st, P } = X, R = st.roots.stall;
  ["chalk0", "chalk1"].forEach((n) => { if (st.things[n]) { st.things[n].el.remove(); delete st.things[n]; } });
  const box = thing(R, "box", S.box, 74, 0, 1);
  box.el.style.opacity = "0";
  fade(X, box, 1, 600);
  const h = person(X, "stall", "holder", 186, -1, 3);
  await enter(X, h, 140, {});
  // heel to toe across his place
  pose(h, "walkfold", -1);
  for (let x = 132; x >= 36; x -= 12) { pose(h, "w2"); await W(X, 110); pose(h, "w1"); await X.$(move(X, h, x, 0, 220)); pose(h, "walkfold"); await W(X, 100); }
  const corner = async (name, x, dir) => {
    pose(h, "kneel", dir);
    const at = h.x + dir * 22;
    const c = st.things[name] = thing(R, "chalk", S.chalk, name === "chalk0" ? 22 : 112, -2, 1);
    if (name === "chalk1") flipPic(c, -1);
    c.el.style.opacity = "0";
    const stick = carry(X, h, "stick", S.stick, "near", 1, 1);
    await W(X, 400);
    fade(X, c, 1, 900);
    for (let i = 0; i < 2; i++) { await X.$(move(X, h, h.x + dir * 4, 0, 250)); await X.$(move(X, h, h.x - dir * 4, 0, 250)); }
    release(h, stick);
    return at;
  };
  await X.$(move(X, h, 40, 0, 200));
  await corner("chalk0", 22, -1);
  pose(h, "stand", 1);
  await walk(X, h, 92, { speed: 46 });
  await corner("chalk1", 112, 1);
  pose(h, "stand", -1);
  await walk(X, h, 74, { speed: 36, dir: -1 });
  pose(h, "sit", 1);
  await W(X, 500);
  pose(h, "sitfold");
  await W(X, 900);
  await beat(X, h, ["sitnod", "sitfold"], 420, 2);
  const b = thing(R, "pigeon", S.pigeon, 190, 0, 6);
  flipPic(b, -1); b.el.style.opacity = "0"; X.cast.add(b);
  await X.$(fade(X, b, 1, 400));
  let going = true, k = 0;
  const go = () => { if (!going) return; setPic(b, k++ % 2); X.run.later(200, go); };
  go();
  await X.$(move(X, b, 112, 0, 2200));
  // he draws his foot aside as it walks through
  pose(h, "step");
  await X.$(move(X, b, 30, 0, 2600));
  going = false;
  pose(h, "sitfold");
  await X.$(fade(X, b, 0, 500)); b.el.remove();
  await beat(X, h, ["sitnod", "sitfold"], 450, 2);
  await W(X, 1200);
  await Promise.all([fade(X, h, 0, 600), fade(X, box, 0, 600)]);
  h.el.remove(); box.el.remove(); X.cast.delete(h);
}
async function early(X) {
  const { S, st, P } = X, R = st.roots.stall;
  const h = holder(X);
  const u = hunterIn(X, 188, -1, 6);
  // the box stands by him until he takes it up
  let crate = thing(R, "box", S.boxOpen, 124, 0, 1);
  crate.el.style.opacity = "0"; fade(X, crate, 1, 600);
  await enter(X, u, 150, {});
  // the teapot comes out of its newspaper
  pose(h, "hold", 1);
  const pap = carry(X, h, "newspaper", S.paper, "near", 3, 4);
  await W(X, 900);
  let tea = carry(X, h, "teapot", S.teapot, "far", 4, 5);
  pose(h, "hold"); hop(X, h, [0, -3, 0], 500);
  await W(X, 900);
  fadeAway(X, { el: pap.el }, 500);
  await W(X, 600);
  release(h, tea);
  tea = carry(X, h, "teapot", S.teapot, "near", 4, 7);
  pose(h, "reach", -1);
  await W(X, 500);
  const t = standDown(X, "stall", h, tea, 20, 4);
  st.things.teapot = t;
  await W(X, 700);
  // she shines her pocket lamp into the box in his arms
  pose(h, "pick", 1);
  const bx = takeUp(X, h, crate, "box", 9, 9);
  await W(X, 500);
  pose(h, "boxlow"); grip(h, bx, 9, 9);
  pose(u, "shine", -1);
  const torch = carry(X, u, "torch", S.torch, "near", 1, 1);
  const beam = carry(X, u, "beam", S.beam, "near", -4, 0);
  beam.el.style.opacity = P.lit ? "0.8" : "0.6";
  await W(X, 2400);
  pose(h, "boxhi");
  await W(X, 500);
  pose(u, "shinetip");
  await W(X, 2800);
  pose(u, "shine"); pose(h, "boxlow");
  await W(X, 1000);
  pose(h, "boxhi"); await W(X, 400); pose(u, "shinetip");
  await W(X, 2600);
  release(u, beam); release(u, torch);
  pose(u, "stand"); pose(h, "boxlow");
  await W(X, 600);
  pose(h, "pick");
  gripAt(h, bx, { x: 124, y: 0 });
  await W(X, 400);
  crate = standDown(X, "stall", h, bx, 0, 1);
  idleHolder(X, h);
  await goOff(X, u, 188, {});
  await fadeAway(X, crate, 600);
  await W(X, 500);
}
// In the wind he steps along behind his table and lays the clock down on the cloth.
async function layClock(X, h) {
  const { S, st, D } = X, c = st.things.clock;
  await walk(X, h, c.x - 22, { speed: 40 });
  pose(h, "reach", 1);
  await W(X, 500);
  await X.$(move(X, c, c.x, 24, 300));
  setPic(c, X.P.snow ? 1 : 0, S.clockFlat);
  await X.$(move(X, c, c.x - 7, 11, 500));
  diaryMark(D, "laid");
  await W(X, 600);
  await walk(X, h, HOLDER_X, { speed: 40 });
  idleHolder(X, h);
  pose(h, "cap", 1);
}
async function bargain(X) {
  const { S, st, D, P } = X, what = bargainFor(P, D.st);
  const h = holder(X);
  idleHolder(X, h);
  // all three are sold: he minds the gaps
  if (!what) { await W(X, 9000); return; }
  if (P.wind && !D.st.laid && st.things.clock) await layClock(X, h);
  const u = hunterIn(X, 188, -1, 6), f = person(X, "stall", "friend", 192, -1, 6);
  let item = st.things[what];
  // the old chair: he carries it round to the buyers' end
  if (what === "chair" && item && item.x < 150) {
    busy(X, h);
    await walk(X, h, item.x + 22, { speed: 60 });
    pose(h, "reach", -1);
    await W(X, 250);
    const old = takeUp(X, h, item, "chair", 8, 6);
    await walk(X, h, 166, { speed: 50, mode: "hold", dir: 1 });
    pose(h, "reach", 1);
    await W(X, 250);
    item = st.things.chair = standDown(X, "stall", h, old, 0, 1);
    await walk(X, h, HOLDER_X, { speed: 60 });
    idleHolder(X, h);
  }
  await enter(X, u, what === "chair" ? 150 : 176, {});
  // the thing itself: she goes round the lamp, or points at the chair or the clock, and touches it
  const rock = async (deg) => { for (let i = 0; i < 2; i++) { X.run.fx(item.el, [0, -deg, 0].map((r) => ({ transform: `${item.el.style.transform} rotate(${r}deg)` })), { duration: 300 }); await W(X, 450); } };
  if (item && what === "lamp") {
    u.el.style.zIndex = 4;
    await walk(X, u, 188, { speed: 40 });
    u.el.style.zIndex = 7;
    await walk(X, u, 141, { speed: 40 });
    pose(u, "tap", 1);
    await W(X, 350);
    await rock(5);
  } else if (item) {
    // he steps aside, so that nothing of him is in her way to the table
    if (what !== "chair") walk(X, h, 68, { speed: 60 });
    const at = what === "chair" ? item.x - 30 : Math.max(item.x + 22, 110), side = what === "chair" ? 1 : -1;
    await walk(X, u, at - side * 10, { speed: 40 });
    pose(u, "point", side);
    await W(X, 1100);
    await walk(X, u, at, { speed: 30, dir: side });
    pose(u, "reach", side); await W(X, 350); await rock(3);
    await W(X, 400);
  }
  pose(u, "akimbo"); hop(X, u, [0, -4, 0, -4, 0], 900);
  await W(X, 900);
  await Promise.all([walk(X, u, 148, { speed: 40, dir: -1 }), h.x === HOLDER_X ? null : walk(X, h, HOLDER_X, { speed: 60 })]);
  pose(u, "stand", -1);
  busy(X, h);
  // five fingers against two
  pose(h, "fingers", 1); fingers(X, h, 5, true);
  await W(X, 1600);
  pose(u, "fingers", -1); fingers(X, u, 2, true);
  await W(X, 2600);
  fingers(X, h, 5, false); pose(h, "heart"); hop(X, h, [0, 2, 0], 500);
  await W(X, 1300);
  fingers(X, u, 2, false); pose(u, "stand");
  pose(h, "over", -1); fingers(X, h, 4, true);
  await W(X, 2200);
  fingers(X, h, 4, false);
  // she walks off three steps and stops
  // she stops clear of what they bargain for: past the lamp, short of the chair
  await walk(X, u, what === "lamp" ? 194 : what === "chair" ? 162 : 186, { speed: 40, dir: 1 });
  pose(u, "stand", 1);
  await W(X, 800);
  pose(h, "fingers", 1); fingers(X, h, 3, true);
  await W(X, 1300);
  pose(u, "stand", -1);
  await W(X, 500);
  fingers(X, h, 3, false);
  await walk(X, u, 144, { speed: 40, dir: -1 });
  h.el.style.zIndex = 5;
  pose(u, "shake", -1); pose(h, "shake", 1);
  await W(X, 300);
  for (let i = 0; i < 3; i++) { hop(X, u, [0, 3, 0], 300); hop(X, h, [0, 3, 0], 300); await W(X, 320); }
  // bought
  if (what === "lamp") diaryMark(D, "lamp");
  else diaryMark(D, `${what}Gone`, P.key);
  pose(h, "stand"); h.el.style.zIndex = 2;
  await W(X, 200);
  const sp = what === "lamp" ? S.lampCarried : what === "chair" ? S.chair : item && item.sp || S.clock;
  let got;
  if (what === "lamp" || !item) {
    if (item) {
      // her hand on the pole, she tips it over and has it under her arm
      await walk(X, u, 148, { speed: 40, dir: 1 });
      pose(u, "reach", 1);
      await W(X, 250);
      const t = item.el.style.transform;
      item.el.style.transform = `${t} rotate(-72deg)`;
      await X.$(X.run.move(item.el, [{ transform: `${t} rotate(0deg)` }, { transform: `${t} rotate(-72deg)` }], 350));
      delete st.things[what];
      item.el.remove();
    }
    pose(u, "carry", 1);
    got = carry(X, u, "bought", sp, "near", 16, 9);
  } else {
    // he takes it up himself and puts it in her hands
    const chair = what === "chair";
    h.el.style.zIndex = 5;
    await walk(X, h, item.x - 22, { speed: 46 });
    pose(u, "stand", -1);
    pose(h, "reach", 1);
    await W(X, 300);
    delete st.things[what];
    let mine = takeUp(X, h, item, "bought", chair ? 0 : Math.round(sp.w / 4) - 1, chair ? 9 : 7);
    if (chair) grip(h, mine, 8, 7);
    await walk(X, h, HOLDER_X, { speed: 40, mode: "hold", dir: 1 });
    h.el.style.zIndex = chair ? 5 : 2;
    await walk(X, u, 156, { speed: 40, dir: -1 });
    pose(h, "reach", 1); pose(u, "reach", -1);
    if (chair) grip(h, mine, 8, 6);
    await W(X, 600);
    got = await give(X, "stall", h, mine, u, "near", chair ? 0 : mine.ax, mine.ay, 350);
    await W(X, 500);
    pose(h, "stand"); h.el.style.zIndex = 2;
    pose(u, "carry", 1); grip(u, got, chair ? -2 : 4, chair ? 8 : 6);
  }
  got.el.dataset.what = what;
  await W(X, 900);
  if (what === "lamp") {
    // her friend comes up and ducks under the shade as she turns, and again as she turns back
    fade(X, f, 1, 450);
    await walk(X, f, 184, { speed: 30, dir: -1 });
    for (const dir of [1, -1]) {
      await walk(X, u, 156, { speed: 40, mode: "carry", dir: 1 });
      pose(u, "carry", dir);
      pose(f, "duck");
      await W(X, 1100);
      pose(f, "stand");
      await W(X, 300);
    }
    pose(u, "carry", 1);
    await Promise.all([goOff(X, u, 190, { mode: "carry", speed: 36 }), (async () => { await walk(X, f, 160, { speed: 40 }); await W(X, 700); await goOff(X, f, 190, { speed: 36 }); })()]);
  } else await goOff(X, u, 190, { mode: "carry", speed: 36 });
  if (h.x !== HOLDER_X) await walk(X, h, HOLDER_X, { speed: 40 });
  h.el.style.zIndex = 2;
  idleHolder(X, h);
  await W(X, 800);
}
// From the door to the heap and back. In a storm the table stands between: she
// goes clearly behind it and the diners.
const PAST = 126;
async function cookTo(X, c, to, o) {
  if (!X.P.storm) return enter(X, c, to, o);
  c.el.style.zIndex = 2;
  await enter(X, c, PAST, o);
  c.el.style.zIndex = 7;
  await walk(X, c, to, o);
}
async function cookOff(X, c, o) {
  if (X.P.storm) { await walk(X, c, PAST, o); c.el.style.zIndex = 2; }
  await goOff(X, c, foodAt(X.P.storm).door, o);
}
async function mussels(X) {
  const { S, st, P, scene } = X, at = foodAt(P.storm);
  idleHolder(X, holder(X));
  const [gran, boy] = diners(X);
  pose(gran, "sit"); pose(boy, "sit");
  if (st.things.pot) { await Promise.all([fade(X, st.things.pot, 0, 400), fade(X, st.things.cone, 0, 400)]); ["pot", "cone"].forEach((n) => { st.things[n].el.remove(); delete st.things[n]; }); }
  const heap = st.things.heap;
  await W(X, 800);
  const cook = person(X, "food", "cook", at.door, 1, 2);
  // she carries them in, steps behind the table and sets them on it with her hands
  pose(cook, "serve", 1);
  let a = carry(X, cook, "pot", S.pot, "near", 5, 8), b = carry(X, cook, "cone", S.cone, "far", 3, 10);
  await enter(X, cook, at.cook, { mode: "serve", speed: 44 });
  pose(cook, "serve", P.storm ? -1 : 1);
  await W(X, 300);
  pose(cook, "put");
  gripAt(cook, a, { x: at.pot, y: TOP }); gripAt(cook, b, { x: at.cone, y: TOP });
  await W(X, 600);
  release(cook, a); release(cook, b);
  pot(X);
  pose(cook, "stand");
  await W(X, 700);
  await goOff(X, cook, at.door, { speed: 44 });
  // she shows him: an empty shell picks the next mussel out
  const pile = [];
  await eat(X, gran, pile);
  await W(X, 400);
  await eat(X, boy, pile);
  await eat(X, boy, pile);
  // the empties go on the heap
  const c2 = person(X, "food", "cook", at.door, 1, 7);
  pose(c2, "hold", 1);
  let bk = carry(X, c2, "bucket", S.bucket, "near", 4, 6);
  pile.forEach((o) => fadeAway(X, o, 700));
  await cookTo(X, c2, at.ladder, { mode: "hold", speed: 40 });
  pose(c2, "up", at.cdir);
  await W(X, 300);
  const grown = () => { diaryMark(X.D, "tipped", P.key); if (heap && X.P.heap) setPic(heap, 0, S[heapName(P, P.heap, true)]); };
  await tip(X, bk, c2, heap, grown, at);
  // the bucket goes down beside her while she looks at the heap, and leaves with her
  pose(c2, "pick", -at.cdir);
  const down = standDown(X, "food", c2, bk, 0, 7);
  await W(X, 250);
  pose(c2, "akimbo", at.cdir);
  await W(X, 2200);
  pose(c2, "pick", -at.cdir);
  bk = takeUp(X, c2, down, "bucket", 4, 6);
  await W(X, 300);
  pose(c2, "hold"); grip(c2, bk, 4, 6);
  await cookOff(X, c2, { speed: 44, mode: "hold" });
  await W(X, 800);
}
// The bucket turns over at the top of the heap, shells clatter out, the heap rattles and grows.
async function tip(X, bk, c, heap, grown, at) {
  const { S } = X;
  bk.pic.style.transform = `${c.dir < 0 ? "scaleX(-1) " : ""}rotate(115deg)`;
  const top = heap ? heap.sp.h - 6 : 4, hx = heap ? heap.x : c.x + at.cdir * 24;
  const from = itemAt(c, bk);
  const drops = [0, 1, 2, 3, 4, 5].map(async (i) => {
    await W(X, i * 130);
    await fly(X, "food", "falling", S.shell, { x: from.x + at.cdir * 8, y: from.y }, { x: hx + (i % 3 - 1) * 8, y: top - (i % 2) * 6 }, 420, 6);
  });
  await Promise.all(drops);
  if (heap) X.run.fx(heap.pic, [0, -2, 2, -1, 0].map((v) => ({ transform: `translateX(${v}px)` })), { duration: 500 });
  grown();
  await W(X, 500);
  bk.f = 1;
  setFrame(bk.pic, S.bucket, 1);
  bk.pic.style.transform = c.dir < 0 ? "scaleX(-1)" : "";
}
async function heapScene(X) {
  const { S, st, P, run } = X, at = foodAt(P.storm), heap = st.things.heap;
  idleHolder(X, holder(X));
  const [gran, boy] = diners(X);
  pot(X);
  pose(gran, "sit"); pose(boy, "sit");
  await W(X, 600);
  // they eat, and each takes the shell to the heap by hand
  const left = [];
  const lay = (p, it) => { const o = standDown(X, "food", p, it, undefined, 3); o.el.dataset.br = "shellbit"; left.push(o); };
  let it = await eat(X, boy);
  pose(boy, "stretch", at.turnB);
  await W(X, 700);
  lay(boy, it);
  pose(boy, "sit", at.bdir);
  it = await eat(X, gran);
  const near = at.heap - at.gdir * 22;
  pose(gran, "hold"); gran.el.style.zIndex = 9;
  await walk(X, gran, near, { speed: 52, mode: "hold", dir: at.gdir });
  // beside the boy, her face and hand free
  pose(gran, "stretch");
  await W(X, 900);
  lay(gran, it);
  pose(gran, "stand");
  await walk(X, gran, at.gran, { speed: 52 });
  gran.el.style.zIndex = 8;
  pose(gran, "sit", at.gdir);
  // the cook comes out with a full bucket, up one step, and tips it on the very top
  const ladder = thing(st.roots.food, "ladder", S.ladder, at.ladder, 0, 6);
  ladder.el.style.opacity = "0";
  const cook = person(X, "food", "cook", at.door, 1, 7);
  pose(cook, "hold", 1);
  let bk = carry(X, cook, "bucket", S.bucket, "near", 4, 6);
  fade(X, ladder, 1, 500);
  await cookTo(X, cook, at.ladder, { mode: "hold", speed: 40 });
  await X.$(move(X, cook, at.ladder, 12, 500));
  pose(cook, "up", at.cdir);
  await W(X, 900);
  const grown = () => { diaryMark(X.D, "tipped", P.key); if (heap) setPic(heap, 0, S[heapName(P, 4, true)]); };
  await tip(X, bk, cook, heap, grown, at);
  pose(cook, "hold");
  await W(X, 700);
  await X.$(move(X, cook, at.ladder, 0, 500));
  pose(cook, "pick", -at.cdir);
  const down = standDown(X, "food", cook, bk, 0, 7);
  await W(X, 250);
  pose(cook, "stand", at.cdir);
  // one last shell slides all the way down; everybody holds still
  const side = at.cdir > 0 ? 1 : -1, top = heap ? heap.sp.h - 8 : 0;
  const sh = thing(st.roots.food, "lastshell", S.shell, at.heap, top, 8);
  for (let i = 1; i <= 5; i++) { await X.$(move(X, sh, at.heap + side * i * 6, Math.max(0, Math.round(top * (1 - i / 5))), 230, "ease-in")); await X.$(move(X, sh, sh.x + side * 1, sh.y + 3, 80)); }
  await X.$(move(X, sh, sh.x + side * 3, 0, 200));
  pose(gran, "sit"); pose(boy, "sit"); pose(cook, "stand");
  await W(X, 1900);
  // it stands: they clap
  for (let i = 0; i < 6; i++) { pose(gran, i % 2 ? "sitclap2" : "sitclap1"); pose(boy, i % 2 ? "sitclap2" : "sitclap1"); pose(cook, i % 2 ? "clap2" : "clap1"); await W(X, 340); }
  pose(gran, "sit"); pose(cook, "stand"); pose(boy, "sit");
  // the boy picks the shell up, climbs on his chair and puts it back on the top
  const stool = st.things.stoolB, climbX = at.heap - at.turnB * 38, pickX = sh.x - at.turnB * 24;
  pose(boy, "stand", at.turnB);
  await walk(X, boy, pickX, { speed: 46, dir: pickX < boy.x ? -1 : 1 });
  pose(boy, "pick", at.turnB);
  await W(X, 200);
  const held = takeUp(X, boy, sh, "lastshell", 2, 2);
  await W(X, 400);
  pose(boy, "stand"); grip(boy, held, 2, 2);
  if (stool) move(X, stool, climbX - at.turnB * 2, 0, 700);
  await walk(X, boy, climbX, { speed: 40 });
  pose(boy, "stand", at.turnB);
  await W(X, 300);
  await X.$(move(X, boy, climbX, 10, 450, "ease-out"));
  await W(X, 300);
  pose(boy, "reachup"); grip(boy, held, 2, 2);
  await W(X, 1600);
  const back = standDown(X, "food", boy, held, undefined, 8);
  pose(boy, "stand");
  await W(X, 300);
  pose(boy, "bow");
  await W(X, 2200);
  pose(boy, "stand");
  await W(X, 400);
  await X.$(move(X, boy, climbX, 0, 400));
  if (stool) move(X, stool, at.boy - at.bdir * 4, 0, 900);
  await walk(X, boy, at.boy, { speed: 46 });
  pose(boy, "sit", at.bdir);
  pose(cook, "pick", -at.cdir);
  bk = takeUp(X, cook, down, "bucket", 4, 6);
  await W(X, 300);
  pose(cook, "hold"); grip(cook, bk, 4, 6);
  await cookOff(X, cook, { speed: 44, mode: "hold" });
  await Promise.all([ladder, back, ...left].map((o) => fade(X, o, 0, 500)));
  [ladder, back, ...left].forEach((o) => o.el.remove());
  await W(X, 500);
}
async function lamps(X) {
  const { S, st, D } = X;
  let h = st.things.holder;
  if (!h) {
    h = st.things.holder = person(X, "stall", "holder", 164, -1, 5);
    pose(h, "sit");
    await show(X, h);
  } else X.cast.add(h);
  h.x = 164; place(h); pose(h, "sit", -1);
  h.items.slice().forEach((i) => release(h, i));
  const bl = carry(X, h, "blanket", S.blanket, "far", 9, 5);
  const seatBlanket = () => { const b = bodyAt("holder", h.pose), x = (CX + 3 + 1) * 2; bl.pic.style.transform = h.dir < 0 ? "scaleX(-1)" : ""; bl.el.style.transform = `translate(${Math.round((h.dir > 0 ? x : h.sp.w - x) - bl.sp.w / 2)}px,${Math.round((b.hip + 1) * 2 - 7)}px)`; };
  const P_ = (n) => { pose(h, n); seatBlanket(); };
  seatBlanket();
  await W(X, 1600);
  for (let i = 0; i < 3; i++) { P_("sitdoze"); await W(X, 900); if (i < 2) { P_("sit"); await W(X, 350); } }
  const y = person(X, "stall", "youth", 192, -1, 3, "youth");
  await enter(X, y, 188, { speed: 34 });
  const horse = st.things.horse;
  // he walks up to the table, where he can take it
  await walk(X, y, 126, { speed: 40 });
  pose(y, "reach", -1);
  await W(X, 500);
  let held = null;
  if (horse) {
    delete st.things.horse;
    held = takeUp(X, y, horse, "horse", 6, 9);
    await W(X, 300);
    pose(y, "up", -1); grip(y, held, 6, 8);
  }
  zzz(X, h);
  await W(X, 900);
  pose(h, "sitfingers"); seatBlanket(); fingers(X, h, 3, true);
  await W(X, 3200);
  if (held) {
    pose(y, "reach", -1);
    await W(X, 300);
    gripAt(y, held, { x: 103, y: 20 });
    await W(X, 300);
    st.things.horse = standDown(X, "stall", y, held, undefined, 4);
  }
  fingers(X, h, 3, false); P_("sitdoze");
  pose(y, "stand", 1);
  await goOff(X, y, 192, { speed: 46 });
  await W(X, 2500);
}
async function cage(X) {
  const { S, st, D, P } = X;
  const first = !D.st.cage, name = first ? "cage" : "frame", sp = first ? S.cage : S.frame;
  const h = holder(X);
  idleHolder(X, h);
  const u = hunterIn(X, 188, -1, 6), f = person(X, "stall", "friend", 194, -1, 5);
  if (!P.rain) {
    const sh = carry(X, u, "shadehat", S.shade, "near", 0, 0); sh.hat = true;
    seatHat(u, sh);
  }
  const bag = carry(X, f, "bag", S.bag, "far", 3, 0);
  // he steps along behind his table, so that she does not stand over him
  await Promise.all([enter(X, u, 130, { speed: 40 }), walk(X, h, 98, { speed: 34 })]);
  idleHolder(X, h);
  fade(X, f, 1, 450); await walk(X, f, 188, { speed: 40, dir: -1 });
  if (P.wind) { pose(u, "cap"); await W(X, 900); }
  const item = st.things[name];
  // she picks it up and looks at him through it
  pose(u, "reach", -1);
  await W(X, 400);
  let c;
  if (item) { delete st.things[name]; c = takeUp(X, u, item, name, 5, 9); }
  else c = carry(X, u, name, sp, "near", 5, 9);
  pose(u, "look", -1); grip(u, c, 5, 2);
  await W(X, 500);
  pose(u, "look", 1);
  await W(X, 3000);
  for (let i = 0; i < 3; i++) { pose(f, "turn"); await W(X, 380); pose(f, "noside"); await W(X, 380); }
  pose(f, "stand");
  // she pays: the cage hangs from her other hand, the coin goes from hand to hand
  pose(u, "carry", 1); grip(u, c, 5, 6);
  await walk(X, u, 142, { speed: 30, mode: "carry", dir: 1 });
  c.which = "far";
  pose(u, "pay", -1); grip(u, c, 5, 2);
  busy(X, h); pose(h, "reach", 1);
  h.el.style.zIndex = 5;
  const coin = carry(X, u, "coin", S.coin, "near", 1, 1);
  await W(X, 800);
  await give(X, "stall", u, coin, h, "near", 1, 1, 500);
  await W(X, 800);
  h.items.filter((i) => i.name === "coin").forEach((i) => release(h, i));
  pose(h, "coat"); h.el.style.zIndex = 2;
  diaryMark(D, name);
  // and hands it to him
  c.which = "near";
  pose(u, "carry", 1); grip(u, c, 5, 3);
  await walk(X, u, 142, { speed: 30, mode: "carry", dir: 1 });
  pose(u, "reach", 1); grip(u, c, 5, 3);
  await walk(X, f, 186, { speed: 24, dir: -1 });
  pose(f, "reach", -1);
  await W(X, 500);
  const got = await give(X, "stall", u, c, f, "near", 5, 3, 500);
  pose(u, "stand"); pose(f, "hold", -1);
  await W(X, 800);
  // off he walks with cage and bag, and a sparrow comes down on the cage
  pose(f, "hold", 1);
  await walk(X, f, 168, { speed: 24, mode: "hold", dir: 1 });
  const top = itemAt(f, got);
  const sw = thing(st.roots.stall, "sparrow", S.sparrow, 120, 66, 8);
  sw.el.style.opacity = "0";
  fade(X, sw, 1, 300);
  await X.$(move(X, sw, top.x, top.y + got.sp.h - 6, 1300, "ease-out"));
  sw.el.remove();
  const perch = document.createElement("div");
  perch.dataset.br = "sparrow";
  perch.style.cssText = "position:absolute;left:0;top:0";
  perch.appendChild(frameEl(S.sparrow, 0, (got.sp.w - S.sparrow.w) / 2, -S.sparrow.h + 6));
  got.el.appendChild(perch);
  await W(X, 1200);
  await Promise.all([goOff(X, f, 192, { mode: "hold", speed: 20 }), (async () => { await W(X, 600); await goOff(X, u, 192, { speed: 24 }); })()]);
  idleHolder(X, h);
  await W(X, 600);
}
async function pack(X) {
  const { S, st, P } = X, R = st.roots.stall;
  const mk = (n, sp, x, y, z) => { const o = thing(R, n, sp, x, y, z); o.el.style.opacity = "0"; fade(X, o, 1, 600); return o; };
  const set = [mk("folded", S.tableFolded, 26, 0, 1), mk("box", S.box, 60, 0, 2), mk("box", S.box, 82, 0, 3), mk("box", S.box, 70, 18, 3)];
  const tea = mk("teapot", S.teapot, 90, 18, 4);
  const h = person(X, "stall", "packer", 188, -1, 6, "holder");
  await enter(X, h, 112, { speed: 34 });
  const b = thing(R, "pigeon", S.pigeon, 190, 0, 6);
  flipPic(b, -1); b.el.style.opacity = "0"; X.cast.add(b);
  pose(h, "stand", -1);
  await W(X, 500);
  pose(h, "nod"); await W(X, 1800);
  fade(X, b, 1, 400);
  await X.$(move(X, b, 154, 0, 1500));
  pose(h, "stand", 1);
  await W(X, 1800);
  pose(h, "stand", -1);
  await W(X, 900);
  pose(h, "reach");
  await W(X, 400);
  const it = takeUp(X, h, tea, "teapot", 7, 5);
  await W(X, 900);
  // into his own coat
  pose(h, "coat");
  it.ax = 5; it.ay = 4; seat(h, it);
  await W(X, 1400);
  await X.$(fade(X, { el: it.el }, 0, 700));
  release(h, it);
  pose(h, "pocket");
  await W(X, 2000);
  await X.$(fade(X, b, 0, 500)); b.el.remove();
  await goOff(X, h, 188, { speed: 34, mode: "pot" });
  await Promise.all(set.map((o) => fade(X, o, 0, 600)));
  set.forEach((o) => o.el.remove());
  await W(X, 400);
}
async function homeward(X) {
  const { S, st, P } = X, R = st.roots.food, at = foodAt(P.storm), heap = st.things.heap;
  const b = thing(R, "pigeon", S.pigeon, at.heap, heap ? heap.sp.h - 6 : 0, 5, 3);
  b.el.style.opacity = "0"; fade(X, b, 1, 700); X.cast.add(b);
  const u = person(X, "food", "hunter", 98, -1, 6), f = person(X, "food", "friend", 176, -1, 6);
  const cg = carry(X, u, "cage", S.cage, "near", 5, 3), ch = carry(X, f, "chair", S.chair, "far", 2, 7);
  pose(u, "between", -1); pose(f, "between", -1);
  const lampBetween = thing(R, "floorlamp", S.lampFlat, 137, 14, 8);
  lampBetween.el.style.opacity = "0";
  await Promise.all([show(X, u), show(X, f), fade(X, lampBetween, 1, 450)]);
  const go = async (d, ms) => {
    const speed = Math.abs(d) / ms * 1000;
    await Promise.all([walk(X, u, u.x + d, { speed, mode: "between", dir: -1 }), walk(X, f, f.x + d, { speed, mode: "between", dir: -1 }), X.$(move(X, lampBetween, lampBetween.x + d, 14, ms))]);
  };
  await go(-42, 3400);
  // stop; all is set down and the arms get a shake; then they change places,
  // so each takes the load on the other side, in the other hand
  pose(u, "pick", 1); pose(f, "pick", -1);
  const c0 = standDown(X, "food", u, cg, 0), h0 = standDown(X, "food", f, ch, 0);
  await X.$(move(X, lampBetween, lampBetween.x, 0, 600));
  await W(X, 500);
  await beat(X, u, ["stretch", "stand"], 380, 2);
  pose(f, "stretch", -1);
  await W(X, 500);
  lampBetween.el.style.zIndex = 4;
  const left = u.x, right = f.x;
  pose(u, "pick", -1); pose(f, "pick", 1);
  const c2 = takeUp(X, u, c0, "cage", 5, 3), h2 = takeUp(X, f, h0, "chair", 2, 7, "far");
  await W(X, 300);
  pose(u, "carry", 1); grip(u, c2, 5, 3);
  pose(f, "carry", -1); grip(f, h2, 2, 7);
  u.el.style.zIndex = 5;
  await Promise.all([walk(X, u, right, { speed: 34, mode: "carry", dir: 1 }), walk(X, f, left, { speed: 34, mode: "carry", dir: -1 })]);
  c2.which = "far"; h2.which = "near";
  pose(u, "between", -1); pose(f, "between", -1); grip(u, c2, 5, 3); grip(f, h2, 4, 7);
  await X.$(move(X, lampBetween, lampBetween.x, 14, 500));
  lampBetween.el.style.zIndex = 8;
  await go(-20, 2000);
  await Promise.all([fade(X, u, 0, 600), fade(X, f, 0, 600), fade(X, lampBetween, 0, 600)]);
  u.el.remove(); f.el.remove(); lampBetween.el.remove(); X.cast.delete(u); X.cast.delete(f);
  await W(X, 1800);
  await X.$(fade(X, b, 0, 600)); b.el.remove();
}
const PLAY = { pavement, chalk, early, bargain, mussels, lamps, cage, heap: heapScene, pack, homeward };

// ---- no wide card: she walks along the bottom with her finds, he behind with more
async function alongBottom(run, ctx, P) {
  const S = sprites(), people = BL_PEOPLE[P.look](), L = edgeLeg(-1, 40), speed = Math.max(46, (innerWidth + 120) / 24);
  return castPass(run, { legs: null, speed, cycle: 600 }, async (C) => {
    const mk = (who, name) => { const a = C.actor(people[who], name, { speed }); a.carry = BL_F.carry1; a.still = BL_F.carry; return a; };
    const u = mk("hunter", "hunter"), f = mk("friend", "friend");
    // each find held at the hand (its own grip point), the shade on her head
    const hold = (a, sp, who, at, ax, ay) => {
      const b = bodyAt(who, "carry"), [gx, gy] = b[at];
      wearFrame(a.el, sp, (gx + 2) * 2 - (ax + 1) * 2, (gy + 2) * 2 - (ay + 1) * 2, "find");
    };
    const h = bodyAt("hunter", "carry").head;
    wearFrame(u.el, S.shade, (h[0] + 5) * 2 - S.shade.w / 2, (h[1] + 4) * 2 - S.shade.h, "find");
    hold(u, S.lampCarried, "hunter", "near", 16, 9);
    hold(u, S.bag, "hunter", "far", 3, 0);
    hold(f, S.cage, "friend", "near", 5, 3);
    hold(f, S.chair, "friend", "far", 2, 5);
    const w = innerWidth, y = L.y;
    C.place(u, -40, y, 1); C.place(f, -100, y, 1);
    C.pose(u, BL_F.carry, 1); C.pose(f, BL_F.carry, 1);
    const go = async (a, x0, x1) => {
      let going = true, k = 0;
      const step = () => { if (!going) return; C.pose(a, BL_F[`carry${(k++ % 4) + 1}`], 1); run.later(160, step); };
      step();
      const ok = await C.move(a.el, [C.at(a, x0, y), C.at(a, x1, y)], (x1 - x0) / speed * 1000);
      going = false;
      return ok;
    };
    const ok = await Promise.all([go(u, -20, w + 100), go(f, -80, w + 40)]);
    return ok.every(Boolean);
  });
}

async function braderie(run, ctx) {
  const P = plan(ctx);
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "braderie", { turns: {} });
  const st = stageFor(run);
  if (!st) return alongBottom(run, ctx, P);
  const n = D.turns[P.key] || 0;
  D.turns[P.key] = n + 1;
  const scene = P.scenes[n % P.scenes.length];
  const X = { run, ctx, P, D, S: sprites(), st, scene, people: BL_PEOPLE[P.look](), cast: new Set(), on: true, started: !!st.seen, speed: 42,
    $: async (p) => { const r = await p; if (r === false) throw STOP; return r; } };
  // a change of weather or part of the day builds the set anew
  const key = `${P.key}|${P.look}|${P.wind}|${P.fog}|${P.storm}`;
  if (st.key !== key) {
    Object.values(st.things).forEach((o) => o.el.remove());
    st.things = {}; st.key = key;
    Object.values(st.roots).forEach((r) => r.replaceChildren());
  }
  if (st.turns) {
    const want = FOOD_SCENES.includes(scene) ? "food" : "stall";
    for (const [part, root] of Object.entries(st.roots)) {
      const to = part === want ? 1 : 0, from = root.style.opacity === "" ? (st.seen ? 1 : to) : +root.style.opacity;
      root.style.opacity = String(to);
      if (from !== to) run.fx(root, [{ opacity: from }, { opacity: to }], { duration: 500 });
    }
  }
  setStall(X);
  setFood(X);
  st.seen = true;
  X.started = true;
  Object.values(st.roots).forEach((r) => { r.dataset.scene = scene; });
  weatherLoop(X);
  try { await PLAY[scene](X); } catch (e) { if (e !== STOP) throw e; } finally {
    X.on = false;
    X.cast.forEach((p) => { if (!Object.values(st.things).includes(p)) p.el.remove(); });
  }
  return true;
}

defineSeason({
  id: "braderie-de-lille-fr",
  name: "Braderie de Lille",
  aka: ["la Grande Braderie"],
  since: "0.3.4",
  version: 2,
  cultures: ["france"],
  region: ["Hauts-de-France"],
  date: DATE.weekdayOnOrAfter(9, 1, 0, 2, -1),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: braderie,
  art: { ...BL_ART, ...BL_PEOPLE_DEFS.dry },
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the stall", id: "braderie", min: 1 },
  },
  internals: { planOf: plan, sceneOf: (ctx) => plan(ctx).scenes, heapLevel, bargainFor, stageCards, heapRows, HEAP_SIZE, BL_ART, BL_PAL, BL_PEOPLE_DEFS, BL_WHO, POSE_LIST, UPPER, bodyAt, personFrame, LOOK_KEYS, SCENES_BY, foodAt, sprites },
});
} // end of the show's own code
}
