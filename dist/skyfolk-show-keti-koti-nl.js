// Skyfolk 0.3.6, show file "keti-koti-nl": built from src/seasons/keti-koti-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "keti-koti-nl";
export const helpers = ["diary","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, actorAt, blankFirst, breath, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, fadeOut, follow, frameHtml, grid, keepChoice, lampsLit, lazyArt, line, nod, onCardEl, out, pen, puff, px, rise, safe, shown, steadyGlowHtml, sway, sweat, upperCards, windOf } = K;
{ // the show's own code
// keti-koti-nl: Keti Koti, 30 June and 1 July (30 June, remembering only: a lamp at the window, heri heri being made, a wreath at a plain stone with heads bowed, a paper garland made at the table; 1 July: the lamp, people gathering at the bare stone, the wreath, the Bigi Spikri parade with drum, trumpet and small white parasols, heri heri shared from one pot, four at the table in the evening)
//
// First remembering, then joy. Nothing of slavery itself is shown: no chain,
// no ship, no enslaved person, no rite, no speaker. The koto and its headscarf
// are not drawn (no page read describes them): the dresses are plain, in one
// colour each. The plain dress, the instruments, the stone, the hours, the
// garland's shape and the weather are the show's own. No rain umbrella: the
// show gives no figure an umbrella place and draws the rain coats itself.

// ---- art
const KK_PAL = {
  ...PAL,
  1: "#c98a5e", 2: "#9a5f3c", 3: "#6e4229", 4: "#efc29c", h: "#2b211d", j: "#8a5a32",
  R: "#d64541", r: "#9e2f2c", B: "#2f6fc0", b: "#8a5a34", G: "#2f9a5c", g: "#1f6e40", V: "#8d55b8", v: "#623a84",
  N: "#54384f", M: "#3a2536", Y: "#f2c230", y: "#c99312", Q: "#1f4f8e", O: "#f08a32", o: "#20232b",
  W: "#f7f5ee", z: "#cfcabd", K: "#3b4150", J: "#282c38", E: "#2f9a9a", e: "#1f6e6e", U: "#4a6ea8",
  C: "#b59a6a", c: "#86704a", D: "#d9c07a", L: "#f4e7c6", l: "#d8c49a", n: "#ffffff", p: "#c3ccda",
  A: "#a9adb3", a: "#83878f", F: "#c6c9ce", q: "#e3b23c", t: "#b9793f", T: "#74512f", P: "#eadbc4",
  S: "#3f8f4a", s: "#f4c39a", x: "#9cc7e8", X: "#2c3a63", m: "#7c2f2a", I: "#f6e8b8", H: "#e8862c",
  5: "#8f5538", 6: "#673a22", 7: "#43241a", 8: "#b57a5a", 9: "#8f9bb3",
};
// A face's mouth and closed eye: a darker tone of its own skin.
const LIP = { 1: "5", 2: "6", 3: "7", 4: "8" };

// Dress and coat colours: [the cloth, its shade for sleeves and folds].
const CLOTH = { red: ["R", "r"], blue: ["B", "Q"], green: ["G", "g"], purple: ["V", "v"], dark: ["N", "M"], yellow: ["Y", "y"], white: ["W", "z"], teal: ["E", "e"], orange: ["O", "m"] };

// One figure on grid g, facing right, its feet on the bottom row. o: who
// (tall: 24, 23 or 17 rows; skin, hair, top, kind: dress | trousers | shorts);
// p: the pose (step 0…3 or none, head, arms, carried things); w: the weather
// on it (coat 0 none, 1 open rain coat, 2 closed; wind; storm; snow; hot);
// dx: its place on the grid.
function figure(g, o, p, w, dx = 0) {
  const [P, H, V] = pen(g), rows = g.length, seat = !!p.sit;
  const child = o.tall < 20, torso = child ? 5 : 7, legs = child ? 6 : o.tall - 14;
  const T = seat ? rows - (7 + torso) - 1 : rows - o.tall;
  const sk = o.skin, [top, shade] = CLOTH[o.top], coat = p.indoor ? 0 : w.coat, wind = !p.indoor && w.wind;
  const hip = T + 7 + torso, ground = rows - 1, x = (v) => v + dx;
  const lean = p.lean || 0; // the body bent forward
  const tx = (y) => (lean ? Math.round(((hip - y) / torso) * lean) : 0);
  const step = p.step, sw = [[-2, 2], [0, 0], [2, -2], [0, 0]][step ?? 1];
  // ---- the lower half
  if (!seat) {
    if (o.kind === "dress") {
      for (let i = 0; i < legs - 1; i++) {
        const flare = Math.floor((i + 1) / 3), blow = wind ? Math.floor(i / 2) * (p.lee ? -1 : 1) : 0, sway = step != null && i > legs - 4 ? (step === 0 ? 1 : step === 2 ? -1 : 0) : 0;
        H(x(9 - flare - blow + sway), x(14 + flare - blow + sway), hip + i, top);
        if (i > 1) P(x(11 - blow + sway), hip + i, shade);
      }
      H(x(10 + sw[0]), x(11 + sw[0]), ground, "o"); H(x(13 + sw[1]), x(14 + sw[1]), ground, "o");
    } else {
      const cloth = o.legs || "J";
      for (let i = 0; i < legs; i++) {
        const k = i / (legs - 1), a = Math.round(10 + sw[0] * k), b = Math.round(12 + sw[1] * k);
        const ch = i === legs - 1 ? "o" : o.kind === "shorts" && i > (legs >> 1) - 1 && coat !== 2 ? sk : cloth;
        H(x(a), x(a + (i === legs - 1 ? 2 : 1)), hip + i, ch);
        H(x(b), x(b + (i === legs - 1 ? 2 : 1)), hip + i, ch);
      }
    }
  }
  // ---- the torso
  for (let y = T + 7; y < hip; y++) H(x(9 + tx(y)), x(14 + tx(y)), y, top);
  if (o.kind !== "dress" && !seat) H(x(9), x(14), hip - 1, "o");
  if (coat === 2 && !seat) {
    const [c, d] = ["C", "c"], end = Math.min(ground - 2, hip + (child ? 2 : 4));
    for (let y = T + 7; y <= end; y++) {
      const below = y >= hip, flare = below && !lean ? Math.floor((y - hip + 1) / 2) + (o.kind === "dress" ? 1 : 0) : 0, on = Math.max(0, tx(y)), l = 8 - flare + on, r = 15 + flare + on;
      H(x(l + 1), x(r - 1), y, c); P(x(12 + on), y, d);
    }
  }
  if (coat === 1 && !seat) { // a rain cape: over the shoulders, above the hands, open in front
    const end = T + (child ? 9 : 11);
    for (let y = T + 7; y <= end; y++) {
      const wide = y > T + 8 ? 1 : 0, c = y === end ? "c" : "C";
      H(x(8 - wide + tx(y)), x(11 + tx(y)), y, c);
      if (y < end) H(x(14 + tx(y)), x(15 + wide + tx(y)), y, y === end - 1 ? "c" : "C");
    }
    H(x(9 + tx(T + 7)), x(14 + tx(T + 7)), T + 7, "C");
  }
  // ---- the head
  const bow = p.head === "bow", up = p.head === "up", turn = up || p.head === "side", hy = T + (bow ? 2 : up ? -1 : 0), hx = (bow ? 2 : 0) + tx(T + 6), lip = LIP[sk];
  // (up: the head turned round, looking up at who stands behind)
  const at = (a, b, r, ch) => H(x((turn ? 23 - b : a) + hx), x((turn ? 23 - a : b) + hx), hy + r, ch);
  H(x(11 + tx(T + 6)), x(12 + tx(T + 6)), T + 6, sk);
  const hair = o.hair;
  if (p.head === "back") {
    at(10, 13, 0, hair); for (let r = 1; r <= 4; r++) at(9, 14, r, hair); at(10, 13, 5, sk);
  } else if (p.head === "front") {
    at(10, 13, 0, hair); at(9, 14, 1, hair); for (let r = 2; r <= 4; r++) { at(9, 14, r, hair); at(10, 13, r, sk); } at(10, 13, 5, sk);
    at(10, 10, 3, "o"); at(13, 13, 3, "o"); at(11, 12, 5, lip);
  } else {
    at(10, 13, 0, hair); at(9, 14, 1, hair);
    at(9, 11, 2, hair); at(12, 14, 2, sk); at(9, 10, 3, hair); at(11, 14, 3, sk); at(9, 9, 4, hair); at(10, 14, 4, sk); at(10, 13, 5, sk);
    if (bow) { at(9, 12, 2, hair); at(12, 13, 3, lip); } // eyes closed, no mouth
    else { at(13, 13, 3, "o"); at(p.smile ? 11 : 12, 12, 5, lip); }
  }
  if (o.bun && !child) { at(9, 10, -1, hair); at(8, 8, 0, hair); at(8, 8, 1, hair); }
  if (o.long) { for (let r = 3; r <= 6; r++) at(8, 9, r, hair); }
  if (o.hat && w.hot) { at(9, 14, -1, "D"); at(10, 13, -2, "D"); at(10, 13, -1, "c"); at(7, 17, 0, "D"); if (p.head !== "back") { at(11, 15, 3, "o"); } }
  // ---- arms: from the shoulder to the hand (hand: [x, rows below T])
  const sleeve = coat && !seat ? "c" : shade, short = o.short && !coat;
  // the spoon at the mouth: beside the face, level with the lips or lower
  const spoonUp = () => { P(x(14), T + 5, "H"); P(x(15), T + 5, "a"); P(x(16), T + 6, "a"); };
  // the ladle from the hand down to the food: all of it above the pot's rim
  const stick = (from) => line(g, x(from), T + 6, x(from + 3), T + 8, "T");
  const arm = (hx2, hr, sx = 11) => {
    const sy = T + 8, ex = hx2 + tx(sy), ey = T + hr;
    line(g, x(sx + tx(sy)), sy, x(ex), ey, short ? sk : sleeve);
    if (short) line(g, x(sx + tx(sy)), sy, x(sx + tx(sy)), sy + 2, sleeve);
    P(x(ex), ey, sk); P(x(ex + 1), ey, sk);
  };
  const low = child ? 11 : 14, swing = step == null ? 11 : [13, 12, 9, 10][step];
  switch (p.arms || "side") {
    case "side": arm(swing, low - 1); break;
    case "fwd": arm(17, child ? 9 : 11); break;
    case "back": arm(5, child ? 9 : 12, 10); break;
    case "low": arm(17, child ? 12 : 17); break;
    case "clasp": arm(13, child ? 10 : 12); break;
    case "parasol": arm(16, 10); break;
    case "both": arm(16, 8); line(g, x(11), T + 9, x(13), T + 14, sleeve); line(g, x(13), T + 14, x(16), T + 12, sleeve); H(x(16), x(17), T + 12, sk); H(x(16), x(17), T + 13, sk); break;
    case "closed": arm(16, 10); break;
    case "fan0": arm(16, 9); arm(3, 5, 10); break;
    case "fan1": arm(16, 9); arm(3, 7, 10); break;
    case "fan2": arm(16, 9); arm(3, 9, 10); break;
    case "horn": arm(16, 5); arm(18, 6); break;
    case "drum0": arm(16, 9); arm(19, 13); break;
    case "drum1": arm(16, 13); arm(19, 9); break;
    case "clap0": arm(17, 9); arm(14, 13, 10); break;
    case "clap1": arm(16, 10); arm(15, 11, 10); break;
    case "eat": arm(16, 7); arm(15, 11, 10); spoonUp(); break;
    case "sill": arm(19, 12); break;
    case "stir0": arm(19, 6); stick(20); break;
    case "stir1": arm(18, 6); stick(19); break;
    case "pour": arm(22, 3); break;
    case "up": arm(18, 0); arm(6, 0, 10); break;
    case "offer": arm(19, 6); arm(18, 7, 10); break; // both hands on the garland's end
    case "rest": arm(15, torso + 6); break;
    case "tell0": arm(17, 9); arm(14, torso + 6, 10); break;
    case "tell1": arm(17, 7); arm(14, torso + 6, 10); break;
    case "chin": { // elbows on the table, the chin in the hand, the forearm bare
      const e = T + torso + 5;
      line(g, x(9), T + 8, x(7), e, sleeve); line(g, x(11), T + 8, x(16), e, sleeve);
      for (const k of [0, 1]) line(g, x(16 + k), e, x(13 + k), T + 6, sk);
      P(x(13), T + 5, sk); P(x(14), T + 5, sk); P(x(6), e, sk); P(x(7), e, sk);
      break;
    }
    case "tie0": arm(16, torso + 4); arm(13, torso + 5, 10); break;
    case "tie1": arm(15, torso + 4); arm(14, torso + 5, 10); break;
    default: break; // "none": the composed picture draws it
  }
  // ---- what is held in both hands: the arms, the thing, then the hands on it
  const hands = (l, r, y) => { for (const k of [0, 1]) { P(x(l), y + k, sk); P(x(r), y + k, sk); } };
  if (p.bowl != null || p.sweet || p.reach) { // (low: held down to a child; reach: the hands held out for it)
    const y = T + (p.low ? 16 : child ? 9 : 11), hr = y + 1 - T, eating = p.spoon != null;
    arm(13, hr, 10); if (!eating) arm(19, hr);
    if (p.reach) hands(13, 21, y);
    else if (p.sweet) { H(x(15), x(18), y, "m"); H(x(14), x(19), y + 1, "m"); P(x(16), y, "H"); }
    else {
      H(x(14), x(20), y, "B"); H(x(15), x(19), y + 1, "B"); H(x(16), x(18), y + 2, "Q");
      if (p.bowl === 0) H(x(15), x(19), y, "Q");
      if (p.bowl === 1) { H(x(15), x(19), y, "L"); P(x(16), y, "H"); P(x(18), y, "Y"); }
      if (p.bowl === 2) { H(x(15), x(19), y - 1, "L"); P(x(16), y - 1, "H"); P(x(18), y - 1, "n"); H(x(16), x(18), y - 2, "n"); P(x(17), y - 2, "Y"); }
    }
    if (eating) { // the other hand takes the spoon from the bowl to the mouth
      hands(13, 13, y);
      const up = p.spoon === 1, hx2 = up ? 16 : 17, row = T + (up ? 7 : child ? 7 : 9);
      line(g, x(11), T + 8, x(hx2), row, coat ? "c" : shade); P(x(hx2), row, sk); P(x(hx2 + 1), row, sk);
      if (up) spoonUp();
      else line(g, x(hx2), row + 1, x(hx2), y - 2, "a");
    } else if (!p.reach) hands(13, 20 + (p.bowl != null ? 1 : 0), y);
  }
  // ---- the root and the knife at the table, a hand on each
  if (p.peel != null) {
    const y = T + 12, k = p.peel;
    arm(13, 12, 10); arm(19, 10);
    H(x(14), x(20), y, "L"); H(x(15), x(20), y + 1, "l"); P(x(21), y, "T"); P(x(21), y + 1, "T"); P(x(14), y + 1, "T");
    hands(13, 13, y);
    line(g, x(19), T + 10, x(17 - k), y - 1 + k, "a"); line(g, x(18), T + 10, x(16 - k), y - 1 + k, "F"); P(x(19), T + 10, "T"); P(x(20), T + 10, sk);
  }
  // ---- things a figure has from its first frame to its last
  if (p.parasol === "open") {
    const c = wind ? 12 : p.head === "front" || p.head === "back" ? 12 : 13, t = T - 8 - (p.high || 0), sx = 17;
    line(g, x(sx), T + 10, x(wind ? 15 : p.head === "back" || p.head === "front" ? 16 : sx), t + 5, "T");
    P(x(c), t, "T");
    H(x(c - 3), x(c + 3), t + 1, "n"); H(x(c - 5), x(c + 5), t + 2, "n"); H(x(c - 6), x(c + 6), t + 3, "n"); H(x(c - 6), x(c + 6), t + 4, "n");
    for (let i = -6; i <= 6; i += 2) P(x(c + i), t + 5, "n");
    for (const i of [-3, 0, 3]) V(x(c + i), t + 2, t + 4, "p");
    if (!p.indoor && w.snow) { H(x(c - 2), x(c + 2), t, "n"); H(x(c - 5), x(c + 5), t + 1, "n"); }
  }
  if (p.parasol === "closed") { // furled and slim, its crook over the forearm, the point down
    P(x(15), T + 10, "T"); P(x(16), T + 9, "T"); P(x(17), T + 9, "T"); V(x(18), T + 10, T + 11, "T");
    V(x(18), T + 12, T + 19, "n"); V(x(19), T + 13, T + 18, "p"); P(x(18), T + 15, "q"); P(x(19), T + 15, "q"); V(x(18), T + 20, T + 22, "T");
  }
  if (p.drum) {
    line(g, x(9), T + 7, x(15), T + 12, "o");
    for (let y = T + 12; y <= T + 17; y++) H(x(14), x(20), y, y === T + 12 ? "L" : y === T + 13 || y === T + 17 ? "r" : "b");
    for (const [a, b] of [[15, 14], [16, 15], [17, 16], [18, 15], [19, 14]]) P(x(a), T + b, "q");
    const up = p.arms === "drum0";
    line(g, x(18), T + (up ? 9 : 13), x(20), T + (up ? 7 : 11), "T"); line(g, x(20), T + (up ? 13 : 9), x(22), T + (up ? 11 : 7), "T");
  }
  if (p.horn) {
    H(x(15), x(21), T + 5, "q"); H(x(16), x(19), T + 6, "q"); V(x(21), T + 4, T + 6, "q"); V(x(22), T + 3, T + 7, "q"); P(x(17), T + 4, "y"); P(x(19), T + 4, "y");
  }
  if (p.fan) { // a plain round leaf fan on a short handle: high, half way or low
    const [left, top] = { fan0: [1, -2], fan1: [1, 0], fan2: [0, 2] }[p.arms], y = T + top;
    H(x(left + 1), x(left + 3), y, "L"); H(x(left + 1), x(left + 3), y + 4, "L");
    ["TST", "TST", "STS"].forEach((row, r) => { P(x(left), y + 1 + r, "L"); [...row].forEach((ch, i) => P(x(left + 1 + i), y + 1 + r, ch)); P(x(left + 4), y + 1 + r, "L"); });
    line(g, x(left + 2), y + 5, x(3), y + 7, "T");
  }
  if (p.wreath) { wreathOn(g, x(12), T + 11, false, false); arm(17, 11); arm(12, 14, 10); }
  // ---- snow on the head and shoulders
  if (!p.indoor && w.snow) {
    H(x(8 + tx(T + 7)), x(10 + tx(T + 7)), T + 7, "n"); H(x(13 + tx(T + 7)), x(15 + tx(T + 7)), T + 7, "n"); P(x(8 + tx(T + 8)), T + 8, "n"); P(x(15 + tx(T + 8)), T + 8, "n");
  }
}
// The wreath, 11 px across: a green ring with white flowers and one plain ribbon.
function wreathOn(g, ox, oy, wind, snow) {
  const [P, H] = pen(g);
  for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) {
    const d = Math.hypot(x - 5, y - 5);
    if (d <= 5.4 && d >= 2.7) P(ox + x, oy + y, (x + 2 * y) % 5 === 0 ? "g" : "S");
  }
  for (const [x, y] of [[4, 0], [1, 3], [8, 2], [9, 7], [1, 7]]) { H(ox + x, ox + x + 1, oy + y, "n"); P(ox + x, oy + y + 1, "n"); P(ox + x + 1, oy + y + 1, "I"); }
  if (wind) { H(ox + 6, ox + 12, oy + 9, "L"); H(ox + 8, ox + 13, oy + 11, "L"); H(ox + 5, ox + 7, oy + 10, "L"); }
  else { for (let r = 9; r < 13; r++) { P(ox + 4 - (r > 10 ? 1 : 0), oy + r, "L"); P(ox + 6 + (r > 10 ? 1 : 0), oy + r, "L"); } H(ox + 4, ox + 6, oy + 9, "L"); }
  if (snow) H(ox + 3, ox + 7, oy, "n");
}

// ---- the cast
const WHO = {
  w1: { tall: 24, skin: "3", hair: "h", top: "red", kind: "dress", bun: true },
  w2: { tall: 24, skin: "2", hair: "h", top: "blue", kind: "dress", bun: true },
  w3: { tall: 24, skin: "1", hair: "j", top: "green", kind: "dress", bun: true },
  wg: { tall: 24, skin: "1", hair: "h", top: "green", kind: "dress", bun: true },
  wp: { tall: 24, skin: "2", hair: "h", top: "purple", kind: "dress", bun: true },
  m1: { tall: 24, skin: "3", hair: "h", top: "white", kind: "trousers" },
  m2: { tall: 24, skin: "1", hair: "h", top: "white", kind: "trousers" },
  drum: { tall: 24, skin: "2", hair: "h", top: "white", kind: "trousers" },
  horn: { tall: 24, skin: "3", hair: "h", top: "white", kind: "trousers" },
  neigh: { tall: 24, skin: "4", hair: "j", top: "teal", kind: "shorts", legs: "C", short: true, hat: true },
  granDark: { tall: 23, skin: "2", hair: "A", top: "dark", kind: "dress", bun: true },
  granSun: { tall: 23, skin: "2", hair: "A", top: "yellow", kind: "dress", bun: true },
  kid: { tall: 17, skin: "2", hair: "h", top: "orange", kind: "shorts", legs: "U", short: true },
};
// The walk: four steps with the same things.
const walking = (more, arms) => [0, 1, 2, 3].map((step) => [`walk${step}`, { step, ...more, ...(arms ? { arms: typeof arms === "function" ? arms(step) : arms } : {}) }]);
// A full bowl in both hands: standing, walking, and the spoon from it to the mouth.
const EATS = [["bowl2", { bowl: 2, arms: "none" }], ["carry0", { step: 0, bowl: 2, arms: "none" }], ["carry1", { step: 2, bowl: 2, arms: "none" }],
  ["eat0", { bowl: 2, spoon: 0, arms: "none", smile: true }], ["eat1", { bowl: 2, spoon: 1, arms: "none" }]];
// The sheets: per kind the figure and its frames [name, pose], made for a weather w.
const parade = (who) => (w) => {
  const par = w.storm ? { parasol: "closed", arms: "closed" } : { parasol: "open", arms: w.wind ? "both" : "parasol" };
  return { who, H: 34, frames: [
    ...walking(par), ["stand", par],
    ["turnF", { ...par, head: "front", high: 2 }], ["turnB", { ...par, head: "back", high: 2 }],
    ...["fan0", "fan1", "fan2", "fan1"].map((arms, i) => [`fan${i}`, { ...par, arms, fan: true, head: "side" }]),
  ] };
};
const plain = (who, more = {}, extra = []) => () => ({ who, H: 26, frames: [
  ...walking(more), ["stand", { arms: "side", ...more }], ["bow", { ...more, head: "bow", arms: more.wreath ? "none" : "clasp" }], ...extra,
] });
const bearer = (who, side) => () => ({ who, H: 26, frames: [
  ...walking({}), ["stand", { arms: "side" }], ["bow", { head: "bow", arms: "clasp" }], ["hold", { arms: "fwd" }], ["low", { arms: "low", lean: 3 }],
  ["carry0", { step: 0, arms: side }], ["carry1", { step: 2, arms: side }],
] });
const SHEETS = {
  w1: parade("w1"), w2: parade("w2"), w3: parade("w3"),
  m1: plain("m1"), m2: plain("m2"),
  drum: () => ({ who: "drum", H: 26, frames: [...walking({ drum: true }, (s) => (s % 2 ? "drum1" : "drum0")), ["stand", { drum: true, arms: "drum0" }], ["beat", { drum: true, arms: "drum1" }]] }),
  horn: () => ({ who: "horn", H: 26, frames: [...walking({ horn: true, arms: "horn" }), ["stand", { horn: true, arms: "horn" }]] }),
  neigh: () => ({ who: "neigh", H: 26, frames: [
    ...walking({}), ["stand", { arms: "side" }], ["clap0", { arms: "clap0", smile: true }], ["clap1", { arms: "clap1", smile: true }],
    ["bowl0", { bowl: 0, arms: "none" }], ["bowl1", { bowl: 1, arms: "none" }], ["give", { bowl: 2, low: true, arms: "none" }], ...EATS,
  ] }),
  bearA: bearer("wp", "back"), bearB: bearer("m1", "fwd"),
  holder: plain("m2", { wreath: true, arms: "none" }),
  guest: plain("wg", {}, [...EATS, ["reach", { reach: true, arms: "none" }]]),
  granDark: (w) => gran("granDark", w), granSun: (w) => gran("granSun", w),
  kid: () => ({ who: "kid", H: 20, frames: [
    ...walking({}), ["sweet0", { step: 0, sweet: true, arms: "none" }], ["sweet1", { step: 2, sweet: true, arms: "none" }],
    ["stand", { arms: "side" }], ["hold", { sweet: true, arms: "none" }], ["tip", { arms: "fwd", lean: 3, smile: true }], ["up", { arms: "up", smile: true }], ["reach", { reach: true, arms: "none" }], ...EATS,
  ] }),
  sitGran: () => sitter("granDark"), sitGranSun: () => sitter("granSun"), sitKid: () => sitter("kid"), sitWoman: () => sitter("w1"), sitMan: () => sitter("m1"),
};
function gran(who) {
  return { who, H: 26, frames: [
    ...walking({}), ["stand", { arms: "side" }], ["sill", { arms: "sill" }], ["peel0", { peel: 0, arms: "none" }], ["peel1", { peel: 1, arms: "none" }],
    ["stir0", { arms: "stir0" }], ["stir1", { arms: "stir1" }], ["pour", { arms: "pour" }], ["bow", { head: "bow", arms: "clasp" }], ...EATS,
  ] };
}
function sitter(who) {
  const s = (more) => ({ sit: true, ...more });
  return { who, H: 17, frames: [
    ["rest", s({ arms: "rest" })], ["tell0", s({ arms: "tell0", smile: true })], ["tell1", s({ arms: "tell1" })], ["chin", s({ arms: "chin" })],
    ["eat", s({ arms: "eat" })], ["tie0", s({ arms: "tie0" })], ["tie1", s({ arms: "tie1" })], ["show", s({ arms: "offer", smile: true })],
  ] };
}
const W_NONE = { coat: 0, wind: false, storm: false, snow: false, hot: false };
const wKey = (w) => `${w.coat}${+w.wind}${+w.storm}${+w.snow}${+w.hot}`;
// The frames of a sheet in a weather.
// (lee: for a figure that faces right, whose picture is mirrored)
function framesOf(kind, w, lee) {
  const s = SHEETS[kind](w);
  return s.frames.map(([, p]) => { const g = grid(24, s.H); figure(g, WHO[s.who], { ...p, lee }, w); return out(g); });
}
const FRAME = (kind, name) => SHEETS[kind](W_NONE).frames.findIndex(([n]) => n === name);

// Grandmother and child, one picture: hand in hand, so they never part.
const PAIR_FRAMES = ["walk0", "walk1", "walk2", "walk3", "stand", "bow", "shoulder", "lookup", "turn0", "turn1"];
function pairFrames(gwho, w) {
  const KX = 13; // the child's place in the picture
  return PAIR_FRAMES.map((name) => {
    // turn*: drawn so that, mirrored, she and the child stand where they stood
    const turned = name.startsWith("turn");
    const g = grid(36, 26), step = turned ? +name.slice(4) * 2 : name.startsWith("walk") ? +name.slice(4) : null, bow = name === "bow", on = name === "shoulder" || name === "lookup";
    figure(g, WHO[gwho], { step, arms: "none", head: bow ? "bow" : undefined, lee: turned }, w, turned ? 12 : 0);
    figure(g, WHO.kid, { step: step == null ? null : (step + 2) % 4, arms: bow ? "clasp" : "none", head: bow ? "bow" : name === "lookup" ? "up" : undefined }, w, turned ? -1 : KX);
    const [P, H] = pen(g), coat = w.coat, gs = coat ? "c" : CLOTH[WHO[gwho].top][1], ks = coat ? "c" : "m", kf = coat ? "c" : "2";
    // full sleeves, two px thick, with a hand of two by two
    const sleeve = (x0, y0, x1, y1, c) => { line(g, x0, y0, x1, y1, c); line(g, x0, y0 + 1, x1, y1 + 1, c); };
    const hand = (x, y) => { H(x, x + 1, y, "2"); H(x, x + 1, y + 1, "2"); };
    const gy = 26 - 23 + 8, ky = 26 - 17 + 7, left = 9 + KX, right = 14 + KX;
    if (turned) {
      sleeve(22, gy + 1, 18, ky + 1, gs);
      sleeve(13, ky, 14, ky + 1, ks); sleeve(14, ky + 1, 15, ky + 2, kf);
      hand(16, ky + 2); hand(17, ky + 2);
    } else if (bow) { sleeve(12, gy, 14, gy + 4, gs); hand(14, gy + 6); }
    else if (on) { // her hand on top of the child's shoulder
      sleeve(13, gy, 18, gy + 2, gs); sleeve(18, gy + 2, left - 1, ky - 1, gs); hand(left, ky - 1);
      sleeve(right, ky, right + 1, ky + 3, ks); line(g, right + 1, ky + 4, right + 1, ky + 5, kf); hand(right + 1, ky + 5);
    } else {
      sleeve(13, gy + 1, 17, ky + 1, gs);
      sleeve(left, ky, left - 1, ky + 1, ks); sleeve(left - 1, ky + 1, left - 3, ky + 2, kf);
      hand(17, ky + 2); hand(18, ky + 2);
    }
    return out(g);
  });
}

// ---- things
const thing = (w, h, draw) => { const g = grid(w, h); draw(g, ...pen(g)); return out(g); };
const wreathSheet = (wind, snow) => [thing(15, 14, (g) => wreathOn(g, 1, 0, wind, snow))];
const stoneRows = (snow) => thing(24, 14, (g, P, H, V) => {
  H(0, 23, 0, "F"); H(0, 23, 1, "F");
  for (let y = 2; y <= 12; y++) { H(0, 23, y, "A"); P(0, y, "F"); H(22, 23, y, "a"); }
  H(0, 23, 13, "a");
  P(6, 5, "a"); P(17, 8, "a"); P(9, 10, "F"); P(19, 4, "F");
  if (snow) { H(0, 23, 0, "n"); H(0, 23, 1, "n"); H(1, 4, 2, "n"); H(9, 11, 2, "n"); H(17, 20, 2, "n"); }
});
const dropRows = thing(2, 3, (g, P) => { P(0, 0, "x"); P(0, 1, "x"); P(0, 2, "U"); P(1, 2, "U"); });
// The home: a low plastered wall with a window at its left end.
const wallRows = (night) => thing(100, 34, (g, P, H, V) => {
  for (let y = 0; y < 34; y++) H(0, 99, y, y < 2 ? "t" : y > 31 ? "T" : "P");
  for (let y = 8; y <= 22; y++) H(3, 19, y, night ? "X" : "x");
  H(2, 20, 7, "W"); V(2, 7, 23, "W"); V(20, 7, 23, "W"); V(11, 8, 22, "W"); H(3, 19, 14, "W");
  H(1, 22, 23, "T"); H(1, 22, 24, "t");
});
const lampRows = (lit) => thing(5, 7, (g, P, H) => {
  H(1, 3, 0, "T"); H(0, 4, 1, "q");
  for (let y = 2; y <= 4; y++) { H(1, 3, y, lit ? "I" : "p"); P(2, y, lit ? (y === 2 ? "Y" : "H") : "F"); }
  H(1, 3, 5, "q"); H(0, 4, 6, "T");
});
const tableRows = thing(56, 11, (g, P, H, V) => {
  H(0, 55, 0, "n"); H(0, 55, 1, "W");
  for (let y = 2; y <= 8; y++) H(1, 54, y, "W");
  for (const x of [7, 19, 33, 46]) V(x, 3, 8, "z");
  H(1, 54, 8, "z");
  V(3, 9, 10, "T"); V(4, 9, 10, "T"); V(51, 9, 10, "T"); V(52, 9, 10, "T");
});
const stoolRows = thing(10, 5, (g, P, H, V) => { H(0, 9, 0, "t"); H(0, 9, 1, "T"); V(1, 2, 4, "T"); V(8, 2, 4, "T"); });
const potRows = (ladle) => thing(15, 11, (g, P, H, V) => {
  H(2, 12, 3, "F"); H(3, 11, 2, "H"); H(5, 6, 2, "I"); H(9, 10, 2, "q");
  for (let y = 4; y <= 9; y++) H(2, 12, y, "K");
  H(3, 11, 10, "J"); V(3, 5, 8, "a"); H(0, 1, 5, "a"); H(13, 14, 5, "a");
  if (ladle) { line(g, 9, 2, 13, 0, "F"); P(14, 0, "F"); }
});
// The ladle reaching over to a bowl held beside the pot.
const pourRows = thing(12, 6, (g, P, H) => { line(g, 0, 0, 9, 3, "t"); H(8, 11, 4, "F"); H(9, 10, 5, "F"); P(9, 3, "H"); P(10, 3, "L"); });
// Steam: soft open wisps, no rim, curling one way or the other.
const WISP = ["..9p", ".9p.", ".9p.", "9p..", ".9p.", "..9p"];
const wispRows = (flip) => thing(4, 6, (g, P) => WISP.forEach((row, y) => [...row].forEach((c, x) => c !== "." && P(flip ? 3 - x : x, y, c))));
// Breath in the frost: a small solid puff, darker below.
const breathRows = thing(5, 3, (g, P, H) => { H(1, 3, 0, "p"); H(0, 4, 1, "p"); P(0, 1, "9"); H(1, 3, 2, "9"); });
// A small bowl on the table: empty, or full.
const tableBowl = (full) => thing(7, 5, (g, P, H) => {
  if (full) { H(2, 4, 0, "n"); H(1, 5, 1, "L"); P(2, 1, "H"); P(4, 1, "Y"); }
  H(0, 6, 2, "B"); H(1, 5, 2, full ? "L" : "Q"); H(0, 6, 3, "B"); H(1, 5, 4, "Q");
});
// A long pale root, its knife lying on it.
const rootRows = thing(8, 3, (g, P, H) => { H(3, 5, 0, "F"); P(6, 0, "T"); H(1, 6, 1, "L"); H(1, 6, 2, "l"); P(0, 1, "T"); P(7, 1, "T"); P(7, 2, "T"); });
const sweetRows = thing(6, 2, (g, P, H) => { H(1, 4, 0, "m"); H(0, 5, 1, "m"); P(2, 0, "H"); });
// Paper flowers on a thin string: no dark rim, at least a flower apart, the
// string plainly seen between them. One flower, 5 px: petals and a centre.
const PAPER = ["S", "n", "R", "Y"];
const flowerOn = (g, x, y, i) => {
  const [P, H] = pen(g), c = PAPER[i % 4], tip = c === "n" ? "9" : c, mid = c === "Y" ? "H" : "Y";
  H(x + 1, x + 3, y, tip); for (let r = 1; r <= 3; r++) { H(x, x + 4, y + r, c); P(x, y + r, tip); P(x + 4, y + r, tip); } H(x + 1, x + 3, y + 4, tip);
  P(x + 2, y + 2, mid);
};
// Along the wall, in three swags; blown: pushed to one side by the wind. The
// string is drawn point to point, so it stays in one piece.
const PITCH = 11;
const garlandRows = (blown) => thing(100, 7, (g) => {
  const at = (x) => { const s = Math.sin(((x % 32) / 32) * Math.PI), y = Math.round(s * 2); return [x + (blown ? 4 : 0), y + 2]; };
  for (let x = 0; x < 92; x++) line(g, ...at(x), ...at(x + 1), "T");
  for (let i = 0; i < 9; i++) { const [a, b] = at(i * PITCH + 2); flowerOn(g, a - 2, b - 2, i); }
});
// The finished length hanging from the table's edge in a swag, growing from
// the right as flowers are tied; up: its end in the child's hands. Its grid
// lies with [0, 0] at the box's x 52, 20 px above the table's top.
const hangY = (x) => 12 + Math.round(Math.sin((Math.PI * (29 - x)) / 29) * 4);
const HANG_AT = [22, 12, 2];
const hangRows = (n, up) => thing(36, 20, (g) => {
  const from = up || n >= 3 ? 0 : HANG_AT[n - 1];
  for (let x = from; x < 29; x++) line(g, x, hangY(x), x + 1, hangY(x + 1), "T");
  line(g, 29, 12, up ? 29 : 21, up ? 3 : 7, "T"); // up to the hands at work
  for (let i = 0; i < n; i++) flowerOn(g, HANG_AT[i] - 2, hangY(HANG_AT[i]) - 2, i);
  if (up) flowerOn(g, 27, 5, 3);
});
// Flowers waiting on the table.
const looseRows = (n) => thing(15, 5, (g) => { flowerOn(g, 0, 0, 0); if (n > 1) flowerOn(g, 10, 0, 2); });
const noteRows = thing(6, 7, (g, P, H, V) => { V(4, 0, 4, "Y"); P(5, 1, "Y"); H(2, 4, 5, "Y"); H(2, 3, 6, "Y"); });

const art = (make, o) => ({ get frames() { return this.made || (this.made = make()); }, pal: KK_PAL, ...o });
const one = (rows, o) => ({ frames: [rows], pal: KK_PAL, ...o });
const ART = {
  stone: one(stoneRows(false)), stoneSnow: one(stoneRows(true)), drop: one(dropRows, { ring: false }),
  wall: one(wallRows(false)), wallNight: one(wallRows(true)), lamp: one(lampRows(true)), lampOff: one(lampRows(false)),
  table: one(tableRows), stool: one(stoolRows), pot: one(potRows(true)), potBare: one(potRows(false)), pour: one(pourRows),
  steam: one(wispRows(false), { ring: false }), steamB: one(wispRows(true), { ring: false }), breath: one(breathRows, { ring: false }), bowl: one(tableBowl(true)), bowlEmpty: one(tableBowl(false)), root: one(rootRows), sweet: one(sweetRows), note: one(noteRows),
  garland: one(garlandRows(false), { ring: false }), garlandBlown: one(garlandRows(true), { ring: false }), loose1: one(looseRows(1), { ring: false }), loose2: one(looseRows(2), { ring: false }),
  ...Object.fromEntries([1, 2, 3].map((n) => [`hang${n}`, one(hangRows(n), { ring: false })])), hangUp: one(hangRows(3, true), { ring: false }),
  wreath: one(wreathSheet(false, false)[0]), wreathWind: one(wreathSheet(true, false)[0]), wreathSnow: one(wreathSheet(false, true)[0]), wreathWindSnow: one(wreathSheet(true, true)[0]),
};
// Every figure's sheet in every weather weatherOf can give (frames made on
// first use), then one lazyArt each, made here so that the show's art is known
// to the card and released with it.
const sheetName = (kind, w = W_NONE) => `${kind}_${wKey(w)}`;
const KINDS = [...Object.keys(SHEETS), "pairDark", "pairSun"];
const WEATHERS = [{ ...W_NONE, coat: 1 }, { ...W_NONE, coat: 1, storm: true }];
for (const wind of [false, true]) {
  for (const more of [{}, { snow: true }, { hot: true }]) WEATHERS.push({ ...W_NONE, wind, ...more });
  for (const snow of [false, true]) WEATHERS.push({ ...W_NONE, coat: 2, wind, snow });
}
for (const kind of KINDS) for (const w of WEATHERS) ART[sheetName(kind, w)] = art(() => (kind.startsWith("pair") ? pairFrames(kind === "pairDark" ? "granDark" : "granSun", w) : framesOf(kind, w)));
for (const kind of Object.keys(SHEETS)) for (const w of WEATHERS) if (w.wind) ART[sheetName(kind, w) + "L"] = art(() => framesOf(kind, w, true));
const SPRITES = Object.fromEntries(Object.keys(ART).map((name) => [name, lazyArt({ [name]: ART[name] })]));
const sprite = (name) => SPRITES[name]()[name];
const figureSprite = (kind, w) => sprite(sheetName(kind, w));
const F = (kind, name) => (kind.startsWith("pair") ? PAIR_FRAMES.indexOf(name) : FRAME(kind, name));

// ---- the story's choices (pure; the unit tests check it)
// The six cells of a day: small hours, dawn, morning, afternoon, dusk, night.
const DAYS = {
  lead: [["lamp"], ["lamp"], ["pot"], ["pot"], ["remember"], ["garland"]],
  day: [["lamp"], ["gather"], ["wreath", "parade"], ["parade", "sharing"], ["sharing"], ["table"]],
};
function weatherOf(ctx) {
  const f = ctx.family, rain = f === "rain", storm = f === "storm", snow = f === "snow", freezing = ctx.band === "freezing";
  return {
    coat: rain || storm ? 1 : freezing ? 2 : 0,
    storm,
    wind: !rain && !storm && windOf(ctx) >= 2,
    snow,
    hot: ctx.band === "hot" && !rain && !storm && !snow,
  };
}
// st: what the date has seen. opener plays first (the wreath once; the parade
// taking turns with the sharing), then scene; next is this sequence's.
function plan(ctx, st = {}) {
  const c = cell(ctx), list = (DAYS[ctx.part] || DAYS.day)[c];
  let opener, scene = list[0], next = list[0];
  if (list.length > 1 && list[0] === "wreath") { opener = st.wreath ? undefined : "wreath"; scene = "parade"; next = opener || scene; }
  else if (list.length > 1) { opener = "parade"; scene = "sharing"; next = (st.turn || 0) % 2 ? scene : opener; }
  return {
    opener, scene, next,
    w: weatherOf(ctx),
    gran: ctx.part === "lead" ? "dark" : "sun",
    garland: ctx.part !== "lead",
    wreathThere: ctx.part === "lead" && !!st.laid, // the stone is bare on 1 July
    lit: lampsLit(ctx) || c === 0,
    night: c === 0 || c >= 4,
    wet: ctx.family === "rain" || ctx.family === "storm",
    wind: windOf(ctx) >= 2,
    fog: ctx.family === "fog",
  };
}
// The parade on a stage w px wide: px behind the leader, far: on the far side
// of the woman beside him. Under 260 px: the drummer, two women and a man.
function paradeOn(w, hot, wind) { // (the pair keeps back: from the fan, from a blown hem)
  if (w >= 260) {
    return [
      { kind: "horn", x: 0 }, { kind: "drum", x: 30 },
      { kind: "w1", x: 60 }, { kind: "m1", x: 98 }, { kind: "w2", x: 115 }, { kind: "m2", x: 151 }, { kind: "w3", x: 168 },
      { kind: "pair", x: hot ? 218 : wind ? 208 : 202 },
    ];
  }
  return [{ kind: "drum", x: 0 }, { kind: "w1", x: 34 }, { kind: "m1", x: 72 }, { kind: "w2", x: 89 }];
}

// In fog the far half of the parade is paler: washed out, never see-through.
const PALE = "saturate(.6) brightness(1.15)";
const paleIn = (list) => { const len = Math.max(...list.map((m) => m.x)); return list.map((m) => m.x > len / 2); };

// the drummer's name, written out for the self-test's conformance check
const DRUMMER = { name: "drum" };

// ---- the decorations: the stone, and the home
const SCENE_W = 200;
// Where they stand in `sharing` (px in the room, each figure's middle): in at
// `from`, at work at `at`; the neighbour between pot and child, the woman's
// place at the right wall, the pile of empty bowls between the child and her.
const SHARE = {
  table: 44, pot: 62, pile: 135,
  gran: { from: 14, at: 38, eats: 26 }, kid: { from: 10, start: 12, at: 112 }, neigh: { from: 188, at: 90 }, guest: { from: 178, meets: 112, eats: 176 },
};
const HALO = "radial-gradient(circle, rgba(255,190,60,.85) 0%, rgba(255,190,60,.4) 35%, rgba(255,190,60,0) 70%)";
const put = (sp, x, y, attrs = "", f = 0) => frameHtml(sp, f, x, y, { attrs });
function drawStone(box) {
  const { v, at } = box.data, st = sprite(v.snow ? "stoneSnow" : "stone"), h = box.h, cx = Math.round(box.w / 2);
  let html = put(st, cx - st.w / 2, h - st.h, 'data-kk="stone"');
  if (v.wreath) { const wr = sprite(v.wreath); html += put(wr, cx - wr.w / 2 + 2, h - wr.h + 2, 'data-kk="wreath"'); }
  if (v.wet) { const d = sprite("drop"); for (const [x, y] of [[-22, 8], [-10, 4], [14, 6], [20, 10]]) html += put(d, cx + x, h - st.h + y, 'data-kk="drip"'); }
  box.el.innerHTML = html;
  box.el.querySelectorAll('[data-kk="drip"]').forEach((e, i) => at.run.fx(e, [{ transform: "translateY(0px)", opacity: 1 }, { transform: "translateY(12px)", opacity: 0 }], { duration: 900, delay: i * 230, iterations: Infinity, easing: "ease-in" }));
  Object.assign(at, { x: box.x, w: box.w, top: box.card.top });
}
function drawHome(box) {
  const { v, at } = box.data, h = box.h, table = h - 24; // the table's top
  const wall = sprite(v.night ? "wallNight" : "wall"), sill = h - wall.h + 2 * 23;
  let html = put(wall, -2, h - wall.h + 2, 'data-kk="wall"');
  const lamp = sprite(v.lit ? "lamp" : "lampOff");
  const lampAt = v.lampOnTable ? { x: 156, y: table - lamp.h + 4 } : { x: 4, y: sill - lamp.h + 4 };
  if (v.lit) html += steadyGlowHtml(60, lampAt.x + lamp.w / 2, lampAt.y + 8, { bg: HALO, attrs: 'data-kk="halo"' });
  if (!v.lampOnTable) html += put(lamp, lampAt.x, lampAt.y, `data-kk="lamp" data-lit="${v.lit ? 1 : 0}"`);
  if (v.garland) {
    const g = put(sprite(v.wind ? "garlandBlown" : "garland"), 2, 1, `data-kk="garland"`);
    // in the wind it swings to and fro; a redraw takes up the swing where it was
    html += v.wind ? `<style>@keyframes kk-sway{from{transform:translateX(-3px)}to{transform:translateX(1px)}}</style><div style="position:absolute;left:0;top:0;animation:kk-sway 1.9s ease-in-out ${-Math.round(performance.now() % 3800)}ms infinite alternate">${g}</div>` : g;
  }
  if (v.table) {
    const t = sprite("table");
    html += put(t, v.tableAt || 52, h - t.h + 2, 'data-kk="table"');
    if (v.lampOnTable) html += put(lamp, lampAt.x, lampAt.y, `data-kk="lamp" data-lit="${v.lit ? 1 : 0}"`);
    if (v.pot) { const p = sprite(v.ladle === false ? "potBare" : "pot"); html += put(p, v.pot - p.w / 2, table - p.h + 12, 'data-kk="pot"'); }
    for (let i = 0; i < (v.empties || 0); i++) { const b = sprite("bowlEmpty"); html += put(b, SHARE.pile, table + 8 - b.h - i * 4, 'data-kk="empty"'); }
    if (v.sweet) { const t2 = sprite("sweet"); html += put(t2, v.sweet - t2.w / 2, table + 10 - t2.h, 'data-kk="sweet"'); }
    if (v.root) { const r = sprite("root"); html += put(r, v.root - r.w / 2, table + 6 - r.h, 'data-kk="root"'); }
    if (v.loose) { const l = sprite(`loose${v.loose}`); html += put(l, 134, table - 2, 'data-kk="loose"'); }
    if (v.hang) { const g = sprite(v.up ? "hangUp" : `hang${v.hang}`); html += put(g, 52, table - 20, `data-kk="hang" data-n="${v.hang}" data-up="${v.up ? 1 : 0}"`); }
  }
  if (v.stool) { const s = sprite("stool"); html += put(s, v.stool - s.w / 2, h - s.h + 2, 'data-kk="stool"'); }
  box.el.innerHTML = html;
  Object.assign(at, { x: box.x, w: box.w, top: box.card.top });
}
const DECORS = { stone: { id: "kk-stone", h: 34, draw: drawStone }, home: { id: "kk-home", h: 70, draw: drawHome } };
// The card for a scene at least minW wide, the same one while it is there.
function cardFor(run, key, minW, room) {
  const st = run.kk || (run.kk = { cards: {} }), set = st.cards[key] || (st.cards[key] = new Set());
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= room), spot = { w: SCENE_W, up: room - 4 };
  const pool = blankFirst(upperCards(cards, minW, 0.9), spot);
  return keepChoice(pool, set, 1, (c) => pool.some((k) => k.el === c.el), spot)[0] || null;
}
// The decoration of this kind standing with v (the other kind goes).
function stand(X, kind, v) {
  const { run } = X, st = run.kk;
  X.gone = [];
  for (const k of Object.keys(DECORS)) if (k !== kind && st[k]) { X.gone.push(DECOR.retire(st[k])); st[k] = null; }
  if (!kind) return null;
  const spec = DECORS[kind], card = X.card;
  let d = st[kind];
  if (d && (d.dead || d.leaving || d.data.el !== card.el)) { if (!d.dead) DECOR.retire(d); d = null; }
  if (!d) {
    d = st[kind] = run.decorate({
      id: spec.id, zone: "centre-top", at: 0.5, w: SCENE_W, h: spec.h, inset: 4, sink: 2,
      data: { v, el: card.el, at: { run } }, pick: onCardEl(card.el), draw: spec.draw,
      grow: (box) => fadeIn(box, 600), leave: (g) => fadeOut(g, 700),
    });
  } else fadeFrame(run, d, v, 500, "v");
  return d;
}
// Change what stands, at once (a thing passing to or from a hand).
const setNow = (d, patch) => { if (d && !d.dead) { d.data.v = { ...d.data.v, ...patch }; DECOR.redraw(d); } };
const setSoft = (X, d, patch, ms = 600) => (d && !d.dead ? fadeFrame(X.run, d, { ...d.data.v, ...patch }, ms, "v") : null);

// ---- faces, and what must stay off them
// Who has a face where: px from the sprite's middle (the way it faces) and the
// mouth's px from its top.
const mouthOf = (sp, tall) => (sp.h / 2 - 2 - tall + 6) * 2 + 1;
function faceList(a) {
  if (!a.kind.startsWith("pair")) return [{ dx: 0, y: mouthOf(a, WHO[SHEETS[a.kind](W_NONE).who].tall) }];
  const k = a.el.dataset.turned ? -1 : 1;
  return [{ dx: -12 * k, y: mouthOf(a, 23) }, { dx: 14 * k, y: mouthOf(a, 17) }];
}
// A breath now and then, from just before each mouth; none on a bowed head,
// and none where it would lie over somebody else's face.
function breathe(X, a) {
  const { run, C } = X;
  let next = 0;
  follow(run, a.el, (pos) => {
    const now = performance.now();
    if (now < next || !pos || !shown(a.el)) return;
    next = now + 1300 + Math.random() * 600;
    if (a.el.dataset.bowed || "sfIndoor" in a.el.dataset) return;
    for (const f of faceList(a)) {
      const x = f.dx + 13, to = pos.x + pos.d * (x + 3), y = pos.top + f.y;
      const onFace = C.actors.some((b) => {
        const q = b !== a && b.kind && shown(b.el) && actorAt(b.el);
        return q && faceList(b).some((o) => Math.abs(q.x + q.d * o.dx - to) < 12 && Math.abs(q.top + o.y - 5 - y) < 14);
      });
      if (!onFace) rise(run, a.el.fl, sprite("breath"), a.w / 2 + x, f.y + 3, { up: 7, dx: 5, ms: 900 });
    }
  }, 200);
}

// ---- actors
function person(X, kind, name, o = {}) {
  const { C, run } = X, w = o.indoor ? { ...W_NONE, hot: X.P.w.hot } : X.P.w, sp = figureSprite(kind, w);
  const a = C.actor(sp, name, { dress: (el) => {
    const look = o.indoor ? X.inLook : X.look;
    LOOKS.dress(run, el, look, { umbrella: null, sweat: false, mouth: null, glow: null });
  } });
  Object.assign(a.el.dataset, { kind, coat: w.coat, parasol: w.storm ? "closed" : "open", hands: w.wind ? 2 : 1, hot: +w.hot });
  a.kind = kind;
  if (w.wind && !kind.startsWith("pair")) { a.sheet = sp; a.lee = sprite(sheetName(kind, w) + "L"); }
  if (!C.kkLee) { // every turn of a figure picks the sheet for the way it faces
    const pose = C.pose;
    C.kkLee = true;
    C.pose = (b, frame, d = b.d) => { if (b.lee) b.strips[0].src = (d < 0 ? b.sheet : b.lee).url; return pose(b, frame, d); };
  }
  a.el.style.opacity = "0";
  if (!o.indoor && X.look.breath) breathe(X, a);
  return a;
}
const posed = (X, a, name, d = a.d) => {
  a.el.dataset.bowed = name === "bow" || name === "low" ? "1" : "";
  X.C.pose(a, F(a.kind, name), d);
};
const fade = (X, a, to, ms = 500, delay = 0) => X.C.move(a.el, [{ opacity: +a.el.style.opacity }, { opacity: to }], ms, "linear", delay);
const speedFor = (dist, base = 36, secs = 6) => Math.max(base, Math.abs(dist) / secs);
// Walk from x0 (fading in) to x, then stand facing d.
async function come(X, a, x0, x, d, o = {}) {
  const { C } = X, dir = Math.sign(x - x0) || d;
  C.place(a, x0, X.y - (o.lift || 0), dir);
  posed(X, a, "stand", dir);
  const show = fade(X, a, o.op ?? 1, 500);
  await $(C.walk(a, X.g, x, o.speed || speedFor(x - x0)));
  await $(show);
  posed(X, a, "stand", d ?? dir);
}
// Walk on to x, fading out on the last steps.
async function go(X, a, x, o = {}) {
  if (a.kind && a.kind.startsWith("pair") && a.d < 0 && x > a.x) { a.carry = F(a.kind, "turn0"); a.el.dataset.turned = "1"; }
  const { C } = X, speed = o.speed || speedFor(x - a.x), ms = (Math.abs(x - a.x) / speed) * 1000;
  const away = fade(X, a, 0, 600, Math.max(0, ms - 600));
  await $(C.walk(a, X.g, x, speed));
  await $(away);
}
const all = async (list) => { const r = await Promise.all(list.map((p) => safe(async () => { await p; return true; }))); if (r.some((v) => !v)) throw STOP; return true; };

// Moved sideways without a step (a thing carried between two, a step back).
const slide = (X, a, x, ms) => { const from = a.x; a.x = x; return X.C.move(a.el, [X.C.at(a, from, a.y), X.C.at(a, x, a.y)], ms); };
// ---- at the stone
// No card wide enough for the stone: the two walk by slowly with the wreath and
// the others follow; nobody stops at a stone that is not there.
async function passBy(X, scene) {
  const { C, D } = X, w = innerWidth, wreath = scene === "wreath";
  stand(X, null);
  await Promise.all(X.gone);
  await $(C.wait(0));
  const cast = [];
  if (scene === "gather") cast.push([person(X, "holder", "holder"), 0], [person(X, "guest", "woman"), 56], [person(X, `pair${X.G}`, "grandmother"), 104]);
  else {
    const wr = C.actor(sprite(X.wreathArt), "wreath");
    wr.el.style.opacity = "0";
    cast.push([person(X, "bearA", "bearer-a"), 0], [wr, 26, 8], [person(X, "bearB", "bearer-b"), 48]);
    if (wreath) cast.push([person(X, "guest", "woman"), 112], [person(X, `pair${X.G}`, "grandmother"), 160]);
    else cast.push([person(X, X.granKind, "grandmother"), 112]);
    diaryMark(D, wreath ? "wreath" : "laid");
  }
  for (const [a] of cast) if (/^bear/.test(a.kind || "")) a.carry = F(a.kind, "carry0");
  const len = cast[cast.length - 1][1], far = w + len + 60, speed = speedFor(far, 30, 40);
  await all(cast.map(([a, off, up = 0]) => {
    C.place(a, w + 24 + off, X.y - up, -1);
    const to = w + 24 + off - far, s = fade(X, a, 1, 400);
    return Promise.all([a.kind ? C.walk(a, X.g, to, speed) : slide(X, a, to, (far / speed) * 1000), s]).then(([ok]) => { if (!ok) throw STOP; });
  }));
  return true;
}

async function stone(X, scene) {
  const { C, run, P, D } = X;
  if (!X.card) return passBy(X, scene);
  const d = X.card && stand(X, "stone", { snow: P.w.snow, wet: P.wet, wreath: P.wreathThere && scene === "remember" ? X.wreathArt : null });
  if (d) { await $(C.wait(200)); if (d.data.at.x == null) await $(C.wait(400)); }
  const cx = d && d.data.at.x != null ? Math.round(d.data.at.x + d.data.at.w / 2) : Math.round(innerWidth / 2);
  const lo = X.card ? X.card.l + 14 : -40, hi = X.card ? X.card.r - 14 : innerWidth + 40;
  const slow = (dist) => speedFor(dist, X.card ? 30 : 46, 6);
  if (scene === "gather") {
    const holder = person(X, "holder", "holder"), guest = person(X, "guest", "woman"), pair = person(X, `pair${X.G}`, "grandmother");
    const nod = async (list) => { list.forEach((a) => posed(X, a, "bow")); await $(C.wait(600)); list.forEach((a) => posed(X, a, "stand")); };
    await come(X, holder, lo, cx - 42, 1, { speed: slow(cx - lo) });
    await come(X, guest, hi, cx + 36, -1, { speed: slow(hi - cx) });
    await nod([holder, guest]);
    await come(X, pair, hi, cx + 74, -1, { speed: slow(hi - cx) });
    await nod([holder, guest, pair]);
    await $(C.wait(3500));
    await all([go(X, holder, holder.x - 30), go(X, guest, guest.x + 20), go(X, pair, pair.x + 20)]);
    return true;
  }
  const wreath = scene === "wreath";
  const A = person(X, "bearA", "bearer-a"), B = person(X, "bearB", "bearer-b");
  const carry = !(d && d.data.v.wreath);
  if (carry) {
    const wr = C.actor(sprite(X.wreathArt), "wreath");
    wr.el.style.opacity = "0";
    const dist = Math.max(70, Math.min(hi - cx - 30, X.card ? 150 : innerWidth / 2 + 40)), speed = slow(dist);
    // one behind the other, the wreath between them, one hand of each on it
    const three = [[A, -24, 0], [B, 24, 0], [wr, 2, 8]];
    for (const [a, off, up] of three) C.place(a, cx + off + dist, X.y - up, -1);
    A.carry = F("bearA", "carry0"); B.carry = F("bearB", "carry0");
    if (wreath) diaryMark(D, "wreath");
    await all(three.map(([a, off]) => { const s = fade(X, a, 1, 600), to = cx + off; return Promise.all([a === wr ? slide(X, a, to, (Math.abs(to - a.x) / speed) * 1000) : C.walk(a, X.g, to, speed), s]).then(([ok]) => { if (!ok) throw STOP; }); }));
    A.carry = B.carry = null;
    posed(X, A, "hold", 1); posed(X, B, "hold", -1);
    await $(C.wait(500));
    posed(X, A, "low", 1); posed(X, B, "low", -1);
    await $(C.move(wr.el, [C.at(wr, cx + 2, X.y - 8), C.at(wr, cx + 2, X.y)], 700, "ease-in-out"));
    wr.y = X.y;
    await $(C.wait(500));
    if (d) { setNow(d, { wreath: X.wreathArt }); wr.el.remove(); }
    if (!wreath) diaryMark(D, "laid");
  } else {
    await all([come(X, A, lo, cx - 40, 1, { speed: slow(cx - lo) }), come(X, B, hi, cx + 40, -1, { speed: slow(hi - cx) })]);
  }
  // they step back, facing the stone
  const back = (a, x, dir) => { posed(X, a, "stand", dir); return slide(X, a, x, 800); };
  if (carry) await all([$(back(A, cx - 40, 1)), $(back(B, cx + 40, -1))]);
  const others = [];
  if (wreath) {
    const guest = person(X, "guest", "woman"), pair = person(X, `pair${X.G}`, "grandmother");
    others.push(guest, pair);
    await all([come(X, guest, lo, cx - 68, 1, { speed: slow(cx - lo) }), come(X, pair, hi, cx + 74, -1, { speed: slow(hi - cx) })]);
  } else {
    const gran = person(X, X.granKind, "grandmother");
    others.push(gran);
    await come(X, gran, hi, cx + 70, -1, { speed: slow(hi - cx) });
  }
  const every = [A, B, ...others];
  every.forEach((a) => posed(X, a, "bow"));
  await $(C.wait(5200));
  every.forEach((a) => posed(X, a, "stand"));
  await $(C.wait(500));
  if (wreath) {
    const pair = others[1];
    posed(X, pair, "shoulder");
    await $(C.wait(900));
    posed(X, pair, "lookup");
    await $(C.wait(1100));
    posed(X, pair, "stand");
  }
  // each leaves by its own side, the outer ones first: nobody passes through anybody
  const out = wreath ? [[others[1], 46], [others[0], -46], [B, 46], [A, -46]] : [[others[0], 40], [B, 40], [A, -40]];
  await all(out.map(([a, by], i) => C.wait(i * 250).then((ok) => { if (!ok) throw STOP; return go(X, a, a.x + by, { speed: 30 }); })));
  return true;
}

// ---- the parade
async function paradeScene(X) {
  const { C, run, P } = X;
  stand(X, null);
  await Promise.all(X.gone);
  await $(C.wait(0));
  const bottom = !X.card;
  const width = X.card ? X.card.width : innerWidth;
  const list = paradeOn(width, P.w.hot, P.w.wind), len = list[list.length - 1].x, full = list.length > 4;
  const left = X.card ? X.card.l : 0, right = X.card ? X.card.r : innerWidth;
  const stopAt = Math.round(left + Math.max(bottom ? 22 : 18, (width - len - (full ? 62 : 0)) / 2));
  const start = bottom ? right + 30 : right - 14, out = bottom ? -34 : left + 14;
  const speed = speedFor(start - stopAt, 42, 8) * (P.w.storm ? 1.45 : 1);
  const M = [];
  list.forEach((m, i) => {
    const kind = m.kind === "pair" ? `pair${X.G}` : m.kind, a = person(X, kind, m.kind === "pair" ? "grandmother" : m.kind === "drum" ? DRUMMER.name : m.kind);
    if (P.fog && paleIn(list)[i]) a.el.style.filter = PALE;
    M[i] = { ...m, a };
  });
  const women = M.filter((m) => /^w\d$/.test(m.kind)), band = M.filter((m) => m.kind === "horn" || m.kind === "drum");
  // the notes, above the drum and the trumpet
  let playing = true, n = 0;
  safe(async () => {
    while (playing) {
      if (!(await C.wait(480))) return;
      const m = band[n++ % band.length];
      if (playing && shown(m.a.el)) rise(run, m.a.el, sprite("note"), m.a.w / 2 - 14 + (n % 3) * 6, 4, { up: 18, ms: 1300, dx: -6 });
    }
  }).catch(() => {});
  try {
    const walkAll = (to, fadeFrom) => all(M.map((m) => {
      const x = to + m.x, jobs = [C.walk(m.a, X.g, x, speed)];
      if (fadeFrom) jobs.push(fadeFrom(m, x));
      return Promise.all(jobs).then((r) => { if (!r[0]) throw STOP; });
    }));
    M.forEach((m) => C.place(m.a, start + m.x, X.y, -1));
    await walkAll(stopAt, (m) => fade(X, m.a, 1, 450, (m.x / speed) * 1000));
    M.forEach((m) => posed(X, m.a, "stand", -1));
    band.forEach((m) => { if (m.kind === "drum") C.cycle(m.a, F("drum", "stand"), 2, 500, -1); });
    const pair = M.find((m) => m.kind === "pair"), w3 = M.find((m) => m.kind === "w3");
    let neigh = null;
    if (full) {
      const nx = Math.min(right - 16, stopAt + len + 52);
      neigh = person(X, "neigh", "neighbour");
      if (P.fog) neigh.el.style.filter = PALE;
      await come(X, neigh, Math.min(right - 8, nx + 40), nx, -1);
    }
    const fanning = P.w.hot && w3 && pair;
    if (fanning) C.cycle(w3.a, F("w3", "fan0"), 4, 1800, -1);
    if (neigh) C.cycle(neigh, F("neigh", "clap0"), 2, 420, -1);
    await $(C.wait(400));
    if (!P.w.storm) { // each woman turns once round on the spot
      for (const [name, dir] of [["turnF", -1], ["stand", 1], ["turnB", -1], ["stand", -1]]) {
        women.forEach((m) => { if (!(fanning && m.kind === "w3")) { m.a.el.dataset.turn = name === "stand" ? (dir > 0 ? "side" : "") : name; posed(X, m.a, name, dir); } });
        await $(C.wait(550));
      }
    }
    await $(C.wait(fanning ? 1800 : 900));
    if (fanning) posed(X, w3.a, "stand", -1);
    if (neigh) { posed(X, neigh, "stand", -1); M.push({ kind: "neigh", a: neigh, x: neigh.x - stopAt }); }
    // and on, each fading at the card's near end
    const pace = speedFor(stopAt - out, 42, 8) * (P.w.storm ? 1.45 : 1);
    await all(M.map((m) => {
      const from = m.a.x, ms = (Math.max(0, from - out) / pace) * 1000;
      // the walk ends where it fades out, the rest stay in step behind
      const walk = C.walk(m.a, X.g, out, pace), away = fade(X, m.a, 0, 450, Math.max(0, ms - 450));
      return Promise.all([walk, away]).then((r) => { if (!r[0]) throw STOP; });
    }));
  } finally { playing = false; }
  return true;
}

// ---- at home
// A little thing on a figure, its bottom centre at (dx towards the way it faces from the figure's middle, up from its feet).
const hold = (X, a, name, dx, up, look = name) => { const sp = sprite(name); return X.run.wear(a.el, sp, Math.round(a.w / 2 + dx - sp.w / 2), Math.round(a.h - 2 - up - sp.h), look); };
const unhold = (a, look) => { const img = a.el.querySelector(`[data-look="${look}"]`); if (img) img.remove(); };
function steam(X, x, y) {
  const { run, C } = X;
  let on = true, held = false;
  safe(async () => { for (let k = 0; on; k++) { if (!(await C.wait(650))) return; if (!held) rise(run, run.stage, sprite(k % 2 ? "steamB" : "steam"), x + ((k % 3) - 1) * 4, y, { up: 18, ms: 1400, dx: k % 2 ? 3 : -3, op: 0.9 }); } }).catch(() => {});
  return { stop: () => { on = false; }, hold: (v) => { held = v; } };
}

// Where the four sit in the evening.
const SEATS = [60, 86, 112, 138];
async function home(X, scene) {
  const { C, run, P, D } = X;
  const base = { night: P.night, lit: P.lit, wind: P.wind, garland: P.garland, table: scene !== "lamp" };
  const v = {
    lamp: base,
    pot: { ...base, pot: 108, root: 67, stool: 74 },
    garland: { ...base, loose: 2, hang: 0 },
    sharing: { ...base, tableAt: SHARE.table, pot: SHARE.pot, empties: 4 },
    table: { ...base, lampOnTable: true },
  }[scene];
  if (!X.card) return stroll(X);
  const d = stand(X, "home", v);
  if (!d) return false;
  await $(C.wait(700));
  if (d.data.at.x == null) return false;
  const x = (n) => Math.round(d.data.at.x + n), y = X.y, table = y - 22;
  if (scene === "lamp") {
    const gran = person(X, X.granKind, "grandmother", { indoor: true });
    await come(X, gran, x(110), x(42), -1, { speed: 30 });
    posed(X, gran, "sill", -1);
    await $(C.wait(4800));
    posed(X, gran, "stand", -1);
    await $(C.wait(400));
    await go(X, gran, x(110), { speed: 30 });
    return true;
  }
  if (scene === "pot") {
    const gran = person(X, X.granKind, "grandmother", { indoor: true });
    const kid = person(X, "kid", "child", { indoor: true });
    const pot = steam(X, x(108), table - 9);
    pot.hold(true);
    try {
      await come(X, gran, x(2), x(56), 1);
      // the root and the knife come up from the table into her hands
      setNow(d, { root: null });
      gran.el.dataset.peel = "1";
      let peeling = true;
      const peel = safe(async () => { for (let k = 0; peeling; k++) { posed(X, gran, k % 2 ? "peel1" : "peel0", 1); if (!(await C.wait(420))) return; } });
      peel.catch(() => {});
      kid.el.dataset.load = "sweet";
      kid.carry = F("kid", "sweet0");
      await come(X, kid, x(176), x(91), -1, { speed: 34 });
      posed(X, kid, "hold", -1);
      await $(C.wait(500));
      // set down on the table where it is held
      setNow(d, { sweet: 84 });
      kid.carry = null;
      delete kid.el.dataset.load;
      posed(X, kid, "stand", -1);
      pot.hold(false);
      await $(C.wait(1400));
      peeling = false;
      await peel;
      delete gran.el.dataset.peel;
      setNow(d, { root: 67 });
      pot.hold(true);
      await $(C.wait(900));
      await all([C.walk(kid, null, x(58), 30), C.walk(gran, null, x(133), 36)]);
      pot.hold(false);
      setNow(d, { ladle: false });
      gran.el.dataset.ladle = "1";
      posed(X, gran, "stir0", -1);
      // the child gets up on the stool to look in
      await $(C.jump(kid, x(76), y - 10, 2, F("kid", "stand"), 450));
      posed(X, kid, "tip", 1);
      for (let k = 0; k < 8; k++) { posed(X, gran, k % 2 ? "stir1" : "stir0", -1); await $(C.wait(420)); }
      posed(X, kid, "stand", 1);
      delete gran.el.dataset.ladle;
      setNow(d, { ladle: true });
      posed(X, gran, "stand", -1);
      await $(C.jump(kid, x(52), y, 2, F("kid", "stand"), 400));
      await all([go(X, gran, x(170)), go(X, kid, x(14))]);
    } finally { pot.stop(); }
    return true;
  }
  if (scene === "garland" || scene === "table") {
    const sun = P.gran === "sun";
    const seats = scene === "garland" ? [[sun ? "sitGranSun" : "sitGran", "grandmother", 84, 1], ["sitKid", "child", 124, -1]]
      : [["sitGranSun", "grandmother", SEATS[0], 1], ["sitKid", "child", SEATS[1], -1], ["sitWoman", "woman", SEATS[2], 1], ["sitMan", "man", SEATS[3], -1]];
    const M = seats.map(([kind, name, at, dir]) => {
      const a = person(X, kind, name, { indoor: true });
      C.place(a, x(at), table + 1, dir);
      posed(X, a, "rest", dir);
      return a;
    });
    // the bowls first: each on the table before its place is taken
    const bowls = scene === "table" ? SEATS.map((at) => {
      const b = C.actor(sprite("bowl"), "bowl");
      delete b.el.dataset.sfActor;
      b.el.dataset.kk = "place";
      C.place(b, x(at), table + 6, 1);
      b.el.style.opacity = "0";
      return b;
    }) : [];
    await all(bowls.map((b) => $(fade(X, b, 1, 700))));
    await all(M.map((a) => $(fade(X, a, 1, 700))));
    const [gran, kid, woman, man] = M;
    if (scene === "garland") {
      for (let k = 1; k <= 3; k++) {
        for (let i = 0; i < 2; i++) {
          posed(X, gran, "tie0", 1); posed(X, kid, "tie1", -1);
          await $(C.wait(600));
          posed(X, gran, "tie1", 1); posed(X, kid, "tie0", -1);
          await $(C.wait(600));
        }
        await setSoft(X, d, { hang: k, loose: Math.max(0, 2 - k) }, 400);
      }
      posed(X, gran, "rest", 1);
      // the child holds up the end, in both hands
      posed(X, kid, "show", -1);
      await setSoft(X, d, { up: true }, 300);
      await $(C.wait(3200));
    } else {
      posed(X, kid, "chin", -1);
      for (let k = 0; k < 24; k++) {
        posed(X, gran, k % 3 === 2 ? "rest" : k % 2 ? "tell1" : "tell0", 1);
        posed(X, woman, k % 5 < 2 ? "eat" : "rest", 1);
        posed(X, man, (k + 3) % 5 < 2 ? "eat" : "rest", -1);
        await $(C.wait(560));
      }
    }
    // the garland leaves with its people: nothing is left hanging in the air
    if (scene === "garland") setSoft(X, d, { hang: 0, up: false, loose: 0 }, 700);
    await all([...M, ...bowls].map((a) => $(fade(X, a, 0, 700))));
    return true;
  }
  // sharing: the neighbour helps at the table; the woman gets the first bowl,
  // the child the second, and all four eat together
  const gran = person(X, X.granKind, "grandmother", { indoor: true }), kid = person(X, "kid", "child", { indoor: true });
  const neigh = person(X, "neigh", "neighbour", { indoor: true }), guest = person(X, "guest", "woman", { indoor: true });
  const pot = steam(X, x(SHARE.pot), table - 9);
  // a bowl in a figure's hands: how full it is (null: none) and its picture
  const bowl = (a, level, frame, dir) => { if (level == null) delete a.el.dataset.bowl; else a.el.dataset.bowl = level; posed(X, a, frame, dir); };
  let empties = 4;
  const take = () => (--empties ? setNow(d, { empties }) : setSoft(X, d, { empties }, 700));
  const dip = async () => {
    setNow(d, { ladle: false });
    gran.el.dataset.ladle = "1";
    posed(X, gran, "stir0", 1);
    await $(C.wait(350));
    posed(X, gran, "stir1", 1);
    await $(C.wait(350));
    delete gran.el.dataset.ladle;
  };
  // he holds out an empty bowl, she fills it from the pot
  const fill = async () => {
    take();
    bowl(neigh, 0, "bowl0", -1);
    await $(C.wait(400));
    for (const level of [1, 2]) {
      await dip();
      posed(X, gran, "pour", 1);
      const ladle = hold(X, gran, "pour", 31, 26);
      ladle.getAnimations().forEach((f) => f.finish());
      await $(C.wait(450));
      bowl(neigh, level, `bowl${level}`, -1);
      await $(C.wait(150));
      ladle.sfOut = true; // it goes back with her hand at once: no fading second ladle
      unhold(gran, "pour");
    }
    posed(X, gran, "stand", 1);
    setNow(d, { ladle: true });
    await $(C.wait(250));
  };
  // and he turns and gives it into the other's two hands (low down for the
  // child, clear of the face): the other reaches, then holds it where it was
  const give = async (to) => {
    bowl(neigh, 2, to === kid ? "give" : "bowl2", 1);
    posed(X, to, "reach", -1);
    await $(C.wait(650));
    bowl(to, 2, "bowl2", -1);
    bowl(neigh, null, "stand", 1);
    await $(C.wait(450));
  };
  const carry = async (a, to) => { a.carry = F(a.kind, "carry0"); await $(C.walk(a, null, to, 34)); a.carry = null; };
  try {
    await all([come(X, gran, x(SHARE.gran.from), x(SHARE.gran.at), 1), come(X, kid, x(SHARE.kid.from), x(SHARE.kid.start), 1), come(X, neigh, x(SHARE.neigh.from), x(SHARE.neigh.at), -1, { speed: 48 })]);
    await fill();
    await come(X, guest, x(SHARE.guest.from), x(SHARE.guest.meets), -1, { speed: 36 });
    await give(guest);
    await carry(guest, x(SHARE.guest.eats));
    bowl(guest, 2, "bowl2", -1);
    posed(X, neigh, "stand", -1);
    await fill();
    pot.hold(true);
    kid.el.parentNode.prepend(kid.el);
    await $(C.walk(kid, null, x(SHARE.kid.at), 52));
    posed(X, kid, "stand", -1);
    pot.hold(false);
    await give(kid);
    bowl(kid, 2, "bowl2", 1);
    posed(X, neigh, "stand", -1);
    // then hers and his
    await fill();
    await dip();
    setNow(d, { ladle: true });
    take();
    bowl(gran, 2, "bowl2", 1);
    await $(C.wait(300));
    await carry(gran, x(SHARE.gran.eats));
    bowl(gran, 2, "bowl2", 1);
    const four = [[gran, 1], [neigh, -1], [kid, 1], [guest, -1]];
    for (let k = 0; k < 10; k++) {
      four.forEach(([a, dir], i) => posed(X, a, (k + i) % 2 ? "eat1" : "eat0", dir));
      await $(C.wait(560));
    }
    await all(four.map(([a]) => $(fade(X, a, 0, 800))));
  } finally { pot.stop(); }
  return true;
}
// No card wide enough for the home: the grandmother (and the child) pass along the bottom.
async function stroll(X) {
  const { C } = X, a = person(X, X.granKind, "grandmother", { indoor: true }), w = innerWidth;
  C.place(a, w + 30, X.y, -1);
  a.el.style.opacity = "1";
  await $(C.walk(a, null, -30, speedFor(w + 60, 40, 9)));
  return true;
}

const HOME = ["lamp", "pot", "garland", "sharing", "table"];
async function ketiKoti(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "kkDate"), P = plan(ctx, D.st), scene = P.next;
  run.kk || (run.kk = { cards: {} });
  if (scene === "parade" || scene === "sharing") diaryMark(D, "turn", (D.st.turn || 0) + (P.opener === "parade" ? 1 : 0));
  const card = scene === "parade" ? cardFor(run, "parade", 260, 76) || cardFor(run, "narrow", 200, 76) : cardFor(run, "scene", 200, 74);
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  const L = card ? { c: card, x0: card.l, x1: card.r, y } : null;
  return castPass(run, { legs: L ? [L] : null, speed: 40, cycle: 520, stand: null }, async (C) => {
    const G = P.gran === "sun" ? "Sun" : "Dark";
    const X = {
      run, ctx, P, D, C, card, y, g: card && !HOME.includes(scene) ? L : null, G, granKind: `gran${G}`,
      look: LOOKS.of(ctx), inLook: LOOKS.of(ctx, { indoor: true }),
      wreathArt: `wreath${P.wind ? "Wind" : ""}${P.w.snow ? "Snow" : ""}`,
    };
    if (scene === "parade") await paradeScene(X);
    else if (HOME.includes(scene)) await home(X, scene);
    else await stone(X, scene);
    return true;
  });
}

defineSeason({
  id: "keti-koti-nl",
  name: "Keti Koti",
  aka: ["Ketikoti", "Dag der Vrijheden"],
  since: "0.3.4",
  version: 3,
  cultures: ["netherlands"],
  region: "nationwide",
  date: DATE.fixed(7, 1),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: ketiKoti,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the drummer", select: '[data-sf-actor="drum"]' },
  },
  internals: { SCENE_W, SHARE, ART, KK_PAL, DAYS, WHO, SHEETS, PAIR_FRAMES, plan, weatherOf, paradeOn, paleIn, framesOf, pairFrames, F },
});
} // end of the show's own code
}
