// Skyfolk 0.3.5, show file "kirchweih-de": built from src/seasons/kirchweih-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "kirchweih-de";
export const helpers = ["church","diary","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, NAMES, PAL, STOP, blank, blankFirst, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, hl, imgHtml, lampsLit, lazyArt, line, out, pen, plainCross, puff, px, quietX, safe, snowTop, stamp, steadyGlowHtml, sway, windOf } = K;
{ // the show's own code
// kirchweih-de: Kirchweih, the third Sunday of October and the Monday, with the Saturday before (the young people raise a tall trimmed tree with long poles, dance round it as couples passing a bunch of flowers until an alarm clock rings, and on Monday night bury the fair in a small crate under leaves)
//
// The Bavarian village fair of the church's dedication. Drawn from the
// written scenario: a bare trunk with a green top and one wreath (no maypole),
// plain best clothes, no regional dress, no beer and no mugs. The crate is
// short and square so that it cannot be taken for a coffin. The wreath, the
// watch at night, the sweeping, the crate and the leaves are the show's own.
// Nobody carries an umbrella: hands are busy, so rain means coats and hoods.
// With no card wide or high enough, the scenes play along the bottom of the
// screen without a tree.

// ---- art
const KW_PAL = {
  ...PAL, H: "#4a3929", J: "#2f3346", L: "#3b4459", W: "#eae7dc", A: "#f4f1e8", Y: "#d8b04a", G: "#3f6b39", g: "#5b8a48",
  T: "#8a5f3a", t: "#6d4628", D: "#54351f", c: "#4f7040", R: "#b23b34", B: "#3f62a8", E: "#4e8a4a", M: "#c98f2a",
  Q: "#d9a441", q: "#b9631f", z: "#7b3f1c", F: "#dfe4ea", f: "#aab3bf", V: "#cfd4d8", S: "#d8c9a8", N: "#8e2f2a",
  1: "#ffd66b", 2: "#8a5f3a", 3: "#5b6f8f", 4: "#c8b48e",
};
const PW = 16, PH = 22; // a person's grid, facing right
// The hands of each pose, [x, y] on the grid: f the front hand, b the back one; k the hand that holds the handkerchief.
const POSE = {
  stand: { f: [11, 14], b: [4, 14] },
  walkA: { f: [11, 14], b: [4, 14], legs: "a" }, walkB: { f: [11, 13], b: [5, 14], legs: "b" },
  armF: { f: [14, 12], b: [4, 14] }, armFa: { f: [14, 12], b: [4, 14], legs: "a" }, armFb: { f: [14, 12], b: [4, 14], legs: "b" },
  armB: { f: [11, 14], b: [1, 12] }, armBa: { f: [11, 14], b: [1, 12], legs: "a" }, armBb: { f: [11, 14], b: [1, 12], legs: "b" },
  push: { f: [14, 10], b: [13, 11] }, pushA: { f: [14, 10], b: [13, 11], legs: "a" }, pushB: { f: [14, 10], b: [13, 11], legs: "b" },
  reach: { f: [15, 15], b: [14, 15] }, reachUp: { f: [15, 7], b: [14, 8] }, tie: { f: [15, 14], b: [14, 16] },
  shade: { f: [14, 3], b: [4, 14], brim: true }, // clapping: both hands in front of the chest, together and apart
  clapA: { f: [12, 10], b: [12, 10], big: true }, clapB: { f: [12, 14], b: [12, 6], big: true },
  sit: { f: [11, 15], b: [9, 15], legs: "sit", down: 3 }, // wiping the brow: the elbow out, the forearm level across the forehead, to and fro
  wipe: { f: [14, 6], b: [9, 15], legs: "sit", down: 3, wipe: 7 }, wipeB: { f: [14, 6], b: [9, 15], legs: "sit", down: 3, wipe: 10 },
  stoop: { f: [14, 19], b: [13, 19], legs: "stoop", down: 4, lean: 2 }, cup: { f: [13, 12], b: [12, 12] },
  touchLow: { f: [15, 16], b: [3, 13] }, touchMid: { f: [15, 11], b: [3, 13] },
  lampA: { f: [11, 14], b: [3, 13], legs: "a" }, lampB: { f: [11, 13], b: [3, 13], legs: "b" }, lamp: { f: [11, 14], b: [3, 13] },
  brush: { f: [13, 11], b: [11, 13], legs: "a" }, brushB: { f: [13, 12], b: [11, 14], legs: "b" },
  behind: { f: [11, 14], b: [2, 14] }, behindA: { f: [11, 14], b: [2, 14], legs: "a" }, behindB: { f: [11, 13], b: [2, 14], legs: "b" },
  lean: { f: [14, 10], b: [4, 14] },
  pocket: { f: [9, 14], b: [4, 14], k: "f" }, sobA: { f: [11, 6], b: [4, 14], k: "f" }, sobB: { f: [11, 5], b: [4, 13], k: "f", down: -1 },
  wringA: { f: [14, 11], b: [11, 12], k: "f" }, wringB: { f: [13, 13], b: [12, 10], k: "f" }, look: { f: [13, 12], b: [12, 12], k: "f", look: true },
  nose: { f: [11, 7], b: [4, 14], k: "f" }, laugh: { f: [11, 14], b: [4, 14], k: "f", laugh: true },
  waveA: { f: [13, 2], b: [4, 14], k: "f", laugh: true }, waveB: { f: [10, 1], b: [4, 14], k: "f", laugh: true },
  linkA: { f: [13, 11], b: [2, 11], legs: "a" }, linkB: { f: [13, 11], b: [2, 11], legs: "b" },
  // the carriers: the leader holds the handle behind him, the one behind holds it in front
  leadA: { f: [11, 7], b: [1, 15], legs: "a", k: "f" }, leadB: { f: [11, 7], b: [1, 15], legs: "b", k: "f" }, lead: { f: [11, 6], b: [1, 15], k: "f" },
  tailA: { f: [15, 15], b: [8, 7], legs: "a", k: "b" }, tailB: { f: [15, 15], b: [8, 7], legs: "b", k: "b" }, tail: { f: [15, 15], b: [8, 6], k: "b" },
  followA: { f: [11, 6], b: [4, 14], legs: "a", k: "f" }, followB: { f: [11, 6], b: [4, 14], legs: "b", k: "f" },
};
const NAMES = Object.keys(POSE);
const IX = Object.fromEntries(NAMES.map((n, i) => [n, i]));
// One figure on grid g, its middle at column cx, facing dir (1 right, -1 left).
function figure(g, cx, dir, o, p) {
  const at = (x) => (dir > 0 ? cx + x - 8 : cx + 7 - x); // x on the person's own grid
  const down = p.down || 0, lean = p.lean || 0;
  const put = (x, y, c) => px(g, at(x), y, c);
  const row = (x0, x1, y, c) => { for (let x = x0; x <= x1; x++) put(x, y, c); };
  const arm = (sx, to, c) => { line(g, at(sx + lean), 9 + Math.max(0, down), at(to[0]), to[1], c); put(to[0], to[1], "s"); };
  const sleeve = o.coat ? o.coat : o.woman ? o.dress : "W";
  arm(6, p.b, sleeve);
  // legs
  const leg = o.woman ? "s" : "L";
  if (p.legs === "sit") {
    row(6, 12, 18, o.woman ? o.dress : "L"); row(6, 12, 17, o.woman ? o.dress : "L");
    for (let y = 19; y <= 20; y++) { put(11, y, leg); put(12, y, leg); put(9, y, leg); }
    row(11, 13, 21, "k"); row(9, 10, 21, "k");
  } else if (p.legs === "stoop") {
    for (let y = 18; y <= 20; y++) { row(6, 7, y, leg); row(9, 10, y, leg); }
    row(6, 8, 21, "k"); row(9, 11, 21, "k");
  } else {
    const [a, b] = p.legs === "a" ? [-2, 2] : p.legs === "b" ? [1, -1] : [0, 0];
    for (let y = 15; y <= 20; y++) {
      const k = (y - 15) / 5, xa = Math.round(6 + a * k), xb = Math.round(9 + b * k);
      row(xa, xa + 1, y, leg); row(xb, xb + 1, y, leg);
    }
    row(Math.round(6 + a), Math.round(8 + a), 21, "k"); row(Math.round(9 + b), Math.round(11 + b), 21, "k");
  }
  // body
  const top = 8 + down, bend = (y) => (lean ? Math.round((lean * (18 - y)) / 8) : 0);
  if (o.woman) {
    const hem = p.legs === "sit" ? 16 : p.legs === "stoop" ? 19 : 19;
    for (let y = top; y <= hem; y++) {
      const w = y < 14 + down ? 0 : Math.min(2, Math.floor((y - 13 - down) / 2) + 1), d = bend(y);
      row(6 - w + d, 9 + w + d, y, o.dress);
      if (y >= 13 + down) row(8 + d, 9 + d + Math.min(1, w) + (o.blow ? 2 : 0), y, "A");
    }
    row(7 + bend(top), 8 + bend(top), top, "A");
  } else {
    for (let y = top; y <= Math.min(17, 14 + down); y++) {
      const d = bend(y);
      row(5 + d, 10 + d, y, "J");
      row(8 + d, o.open ? 10 + d : 8 + d, y, "W");
      if (o.open) put(7 + d, y, "W");
    }
    row(6 + bend(top), 9 + bend(top), top, "W");
  }
  if (o.coat) { // a rain coat to the knees
    for (let y = top; y <= Math.min(19, 17 + down); y++) { const d = bend(y); row(5 + d, 10 + d, y, o.coat); put(8 + d, y, "k"); }
  }
  // head
  const h = lean + (p.laugh ? -1 : 0), y0 = 1 + down + (p.legs === "stoop" ? 1 : 0), face = p.look ? -1 : 1;
  const hrow = (x0, x1, y, c) => row(x0 + h, x1 + h, y0 + y, c);
  hrow(6, 9, 1, o.hair); hrow(5, 10, 2, o.hair);
  for (let y = 3; y <= 5; y++) { hrow(6, 10, y, "s"); put((face > 0 ? 5 : 10) + h, y0 + y, o.hair); }
  put((face > 0 ? 6 : 9) + h, y0 + 3, o.hair);
  put((face > 0 ? 9 : 7) + h, y0 + 3, "k");
  hrow(7, 9, 6, "s");
  if (p.laugh) hrow(8, 9, 5, "N");
  if (o.woman) { for (let y = 3; y <= 7; y++) put((face > 0 ? 5 : 10) + h, y0 + y, o.hair); put(4 + h, y0 + 3, o.hair); put(4 + h, y0 + 4, o.hair); }
  if (o.coat) { // the hood up
    hrow(6, 9, 0, o.coat); hrow(5, 10, 1, o.coat); hrow(4, 10, 2, o.coat);
    for (let y = 3; y <= 7; y++) { put(4 + h, y0 + y, o.coat); put(5 + h, y0 + y, o.coat); }
  }
  arm(10, p.f, sleeve);
  if (p.wipe) { row(p.wipe + 2, 14, 6 , sleeve); for (const y of [5, 6]) row(p.wipe, p.wipe + 1, y, "s"); }
  // clapping hands, and a fanned handkerchief before the face
  if (p.big) arm(6, p.b, sleeve); // both arms reach forward, in front of the body
  if (p.big) for (const [x, y] of [p.f, p.b]) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) put(x + i, y + j, "s");
  if (p.fan) for (let x = p.f[0] - 1; x <= p.f[0] + 1; x++) for (let y = p.f[1] - 3; y < p.f[1]; y++) put(x, y, "A");
  // a hand over the eyes, standing out past the face
  if (p.brim) for (let x = 10; x <= 14; x++) { put(x, 3 + down, "s"); put(x, 2 + down, "o"); }
}
const personFrame = (o, name) => { const g = grid(PW, PH); figure(g, 8, 1, o, POSE[name]); return out(g); };
const personSheet = (o) => NAMES.map((n) => personFrame(o, n));
// A child: smaller, plain.
// (frames: standing, the hands together, the hands apart)
const KID = [0, 1, 2].map((clap) => {
  const g = grid(12, 17), [P, H] = pen(g);
  H(4, 7, 1, "H"); H(3, 8, 2, "H"); for (let y = 3; y <= 5; y++) { H(4, 8, y, "s"); P(3, y, "H"); } P(7, 4, "k");
  for (let y = 7; y <= 12; y++) H(4, 7, y, y < 9 ? "M" : "M");
  H(3, 8, 12, "M");
  for (let y = 13; y <= 15; y++) { H(4, 4, y, "s"); H(7, 7, y, "s"); } H(4, 5, 16, "k"); H(7, 8, 16, "k");
  if (!clap) { line(g, 7, 8, 9, 11, "M"); P(9, 11, "s"); }
  else for (const y of clap === 1 ? [8] : [6, 11]) { line(g, 7, 8, 9, y, "M"); H(9, 10, y, "s"); H(9, 10, y + 1, "s"); }
  return out(g);
});
const KIDWET = KID.map((f) => f.map((r) => r.replace(/M/g, "3").replace(/H/g, "3")));
// A thing carried in the hands of the frame: rows drawn with their top left at the hand plus (dx, dy).
const handStrip = (rows, dx, dy, when) => NAMES.map((n) => {
  const empty = blank(PW + 2, PH + 2), h = when(POSE[n], n);
  return h ? stamp(empty, rows, h[0] + 1 + dx, h[1] + 1 + dy) : empty;
});
const COUPLE = { name: "pair" };
const HANKY = ["AAA", "AAA", "A.A"];
const hankyStrip = handStrip(HANKY, -1, 0, (p) => (p.k ? p[p.k] : null));
// the handful: dry leaves, wet ones, or snow
const [leafStrip, wetStrip, snowStrip] = [["qQzq", "zqQ."], ["zDzD", "Dzz."], ["nnVn", "nnn."]].map((rows) => handStrip(rows, -2, -2, (p, n) => (n === "cup" || n === "reach" ? p.f : null)));
const lanternStrip = handStrip([".k.", "kkk", "k1k", "k1k", "kkk"], -1, 1, (p) => p.b);
const flowerBehind = handStrip([".R.Y", "RBYR", ".GG.", "..G."], -2, -3, (p, n) => (n.startsWith("behind") ? p.b : null));
const broomStrip = NAMES.map((n) => {
  const g = grid(PW + 2, PH + 2);
  if (n.startsWith("brush")) {
    const p = POSE[n], end = n === "brush" ? 14 : 13;
    line(g, p.f[0], p.f[1] - 1, end, 19, "T");
    for (let i = 0; i < 3; i++) { hl(g, end - 1 - i, end + 1 + i, 19 + i, "Q"); }
    px(g, p.f[0] + 1, p.f[1] + 1, "s"); px(g, p.b[0] + 1, p.b[1] + 1, "s");
  }
  return out(g);
});
// A couple facing each other, the man on the left; inner hands joined. Poses:
// 0 1 dancing, 2 the bunch held out to the right, 3 held out to the left, 4 both free arms up, 5 9 clapping (hands together, apart),
// 6 standing, 7 8 fanning. To clap and to fan the two let go and turn outwards (away), so that the hands are clear of the partner.
const CW = 20;
const PAIR = [
  { m: { f: [12, 12], b: [3, 14], legs: "a" }, w: { f: [12, 12], b: [3, 14], legs: "b" } },
  { m: { f: [12, 11], b: [3, 13], legs: "b" }, w: { f: [12, 11], b: [3, 13], legs: "a" } },
  { m: { f: [12, 12], b: [3, 14] }, w: { f: [12, 12], b: [1, 9] } },
  { m: { f: [12, 12], b: [1, 9] }, w: { f: [12, 12], b: [3, 14] } },
  { m: { f: [12, 8], b: [2, 1], laugh: true }, w: { f: [12, 8], b: [2, 1], laugh: true } },
  { m: POSE.clapA, w: POSE.clapA, away: true },
  { m: { f: [12, 12], b: [4, 14] }, w: { f: [12, 12], b: [4, 14] } },
  { m: { f: [11, 5], b: [4, 14], fan: true }, w: { f: [11, 5], b: [4, 14], fan: true }, away: true },
  { m: { f: [12, 10], b: [4, 14], fan: true }, w: { f: [12, 10], b: [4, 14], fan: true }, away: true },
  { m: POSE.clapB, w: POSE.clapB, away: true },
];
const C_MAN = 5, C_WOMAN = 14;
const pairFrame = (o, i) => {
  const g = grid(CW, PH);
  const turned = PAIR[i].away ? -1 : 1;
  figure(g, C_MAN, turned, o.man, PAIR[i].m);
  figure(g, C_WOMAN, -turned, o.woman, PAIR[i].w);
  return out(g);
};
const pairSheet = (o) => PAIR.map((_, i) => pairFrame(o, i));
const BUNCH = [".oo.oo.", "oRRoYYo", "oRRBYYo", ".oBBBo.", "..oGo..", "..oGo..", "...o..."];
// Where the bunch is in each pose of the holding couple (its top left, on the couple's grid): in a hand, always (the holders never clap or fan: null).
const BUNCH_AT = [[8, 9], [8, 8], [16, 6], [-1, 6], [8, 4], null, [8, 9], null, null, null];
const bunchStrip = BUNCH_AT.map((at) => (at ? stamp(blank(CW + 2, PH + 2), BUNCH, ...at) : blank(CW + 2, PH + 2)));
const DRESS = ["R", "B", "E", "M"];
const HAIR = ["H", "D", "q", "k"];
const man = (i, o = {}) => ({ hair: HAIR[(i + 1) % 4], ...o });
const woman = (i, o = {}) => ({ woman: true, dress: DRESS[i % 4], hair: HAIR[i % 4], ...o });
const COAT = ["3", "c", "t", "N"];

// The wreath, a ring of green a person's width.
const wreathRows = (snow) => {
  const g = grid(14, 14);
  for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) {
    const d = Math.hypot(x - 6.5, y - 6.5);
    if (d <= 6.8 && d >= 3.8) px(g, x, y, snow && y < 3 ? "n" : (x * 3 + y * 5) % 7 < 3 ? "g" : "G");
  }
  return out(g);
};
// The tree: a small green top, and the bare trunk in pieces under it (so that it fits its card).
const crownRows = (snow) => {
  const g = grid(14, 14), [P, L] = pen(g);
  const crown = [[6, 7], [6, 7], [5, 8], [4, 9], [5, 8], [3, 10], [4, 9], [2, 11], [3, 10], [1, 12], [2, 11], [0, 13], [2, 11], [5, 8]];
  crown.forEach(([a, b], y) => {
    L(a, b, y, "G"); P(a + 1, y, "g"); if (y % 2) P(b - 2, y, "g");
    if (snow && [0, 3, 5, 7, 9, 11].includes(y)) { L(a, Math.min(b, a + 2), y, "n"); L(Math.max(a, b - 2), b, y, "n"); }
  });
  return out(g);
};
const trunkRows = () => {
  const g = grid(4, 40), [P, L] = pen(g);
  for (let y = 0; y < 40; y++) { L(0, 3, y, "T"); P(0, y, "t"); if (y % 11 === 6) P(2, y, "D"); }
  return out(g);
};
const POLE = ["..........................................SS..", "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS...", "..........................................SS.."];
const TRESTLE = ["TTTTTTTT", ".T....T.", "..T..T..", "...TT...", "..T..T..", ".T....T.", "T......T"];
const STOOL = ["TTTTTTTTTT", ".tttttttt.", ".T......T.", ".T......T.", ".T......T.", ".T......T."];
const clockRows = () => {
  const g = grid(11, 11), [P, H] = pen(g);
  H(1, 2, 0, "Y"); H(8, 9, 0, "Y"); H(0, 3, 1, "Y"); H(7, 10, 1, "Y"); P(5, 1, "k");
  for (let y = 2; y < 10; y++) for (let x = 0; x < 11; x++) { const d = Math.hypot(x - 5, y - 5.6); if (d <= 4.4) P(x, y, d > 3.2 ? "R" : "n"); }
  for (let y = 4; y <= 5; y++) P(5, y, "k"); H(5, 7, 6, "k"); P(2, 10, "k"); P(8, 10, "k");
  return out(g);
};
const MARKS = ["y.......................y", ".y.....................y.", "..y...................y..", ".........................", "yyy...................yyy", ".........................", "..y...................y..", ".y.....................y."];
// The crate: short, square, with a lid and rope handles.
const crateRows = () => {
  const g = grid(16, 11), [P, H, V] = pen(g);
  H(2, 13, 0, "4"); H(2, 13, 1, "S"); H(2, 13, 2, "t");
  for (let y = 3; y <= 10; y++) H(3, 12, y, "T");
  for (const x of [3, 6, 9, 12]) V(x, 3, 10, "t");
  H(3, 12, 10, "t");
  for (const [a, b] of [[0, 2], [13, 15]]) { H(a, b, 4, "S"); P(a === 0 ? 0 : 15, 5, "S"); P(a === 0 ? 0 : 15, 6, "S"); H(a, b, 7, "S"); }
  return out(g);
};
// The heap over the crate, four stages; leaves, wet leaves or snow: an uneven
// outline, leaves in small clumps and a few lying beside it.
const speck = (x, y) => { const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return n - Math.floor(n); };
const heapRows = (stage, kind) => {
  const g = grid(24, 15), cols = kind === "wet" ? ["z", "D", "t"] : ["z", "t", "q", "z", "Q"];
  const top = [13, 9, 6, 3, 1][stage], wide = [0, 5, 7, 8.5, 10][stage];
  for (let y = 0; y < 15; y++) for (let x = 0; x < 24; x++) {
    if (!stage) continue;
    const dx = Math.abs(x - 11.5) / wide, dy = (14 - y) / (14 - top);
    const rough = 0.12 * Math.sin(x * 1.9) + 0.1 * Math.sin(x * 0.7 + 2) + (speck(x, y) - 0.5) * 0.35;
    const lid = stage < 4 && y < 9 && speck(y, x) > 0.25 + stage / 5;
    const over = stage === 4 && ((y >= 4 && x >= 6 && x <= 17) || (y >= 7 && x >= 4 && x <= 19)); // the crate is covered
    const beside = stage > 1 && y >= 13 && dx < 1.4 && speck(x + 7, y) > 0.55;
    if (!over && !beside && !(dx ** 2.4 + dy ** 3 <= 1 + rough && !lid)) continue;
    const c = speck(Math.floor((x + (y >> 1)) / 2) + 3, Math.floor((y + (x % 3 ? 0 : 1)) / 2));
    px(g, x, y, kind === "snow" ? (speck(x + 3, y + 5) > 0.86 - y / 60 ? "V" : "n") : cols[Math.floor(c * cols.length)]);
  }
  return out(g);
};
const LEAF = [["qQ.", ".qz"], ["nn.", ".nV"], ["zD.", ".Dz"]];
// A small church tower with a red and white cloth hanging straight down.
const towerRows = (snow) => {
  const g = grid(18, 46), [P, H, V] = pen(g);
  plainCross(g, 8, 0, "Y"); // the plain cross every church has
  for (let y = 3; y < 13; y++) H(9 - Math.ceil((y - 2) * 0.8), 8 + Math.ceil((y - 2) * 0.8), y, snow && y < 7 ? "n" : "N");
  for (let y = 13; y < 46; y++) H(2, 15, y, "S");
  H(2, 15, 13, "4"); V(2, 14, 45, "4");
  for (let y = 16; y <= 21; y++) H(7, 10, y, "k");
  H(5, 12, 22, "D");
  for (let y = 23; y <= 39; y++) { H(6, 8, y, "R"); H(9, 11, y, "A"); }
  return out(g);
};
const POST = ["kkk", "k1k", "k1k", "kkk", ".T.", ".T.", ".T.", ".T.", ".T.", ".T.", ".T.", ".T.", ".T.", ".T.", ".T.", ".T.", ".T.", ".T.", ".T.", ".T."];
const art = (frames, o) => ({ frames, pal: KW_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const PEOPLE = {
  man0: man(0), man1: man(1), man2: man(2), man3: man(3), girl0: woman(0), girl1: woman(1), woman0: { woman: true, dress: "3", hair: "D" },
};
const SHEETS = {};
for (const [k, o] of Object.entries(PEOPLE)) {
  SHEETS[k] = personSheet(o);
  SHEETS[`${k}Open`] = personSheet({ ...o, open: !o.woman });
  SHEETS[`${k}Blow`] = o.woman ? personSheet({ ...o, blow: true }) : SHEETS[k];
  SHEETS[`${k}Wet`] = personSheet({ ...o, coat: COAT[Object.keys(PEOPLE).indexOf(k) % 4] });
}
const PAIRS = {};
for (let i = 0; i < 4; i++) {
  PAIRS[`pair${i}`] = pairSheet({ man: man(i), woman: woman(i) });
  PAIRS[`pair${i}Open`] = pairSheet({ man: man(i, { open: true }), woman: woman(i) });
  PAIRS[`pair${i}Blow`] = pairSheet({ man: man(i), woman: woman(i, { blow: true }) });
  PAIRS[`pair${i}Wet`] = pairSheet({ man: man(i, { coat: COAT[i] }), woman: woman(i, { coat: COAT[(i + 2) % 4] }) });
}
// Snow lies on every head, in every pose: a stooping head sits lower than the rest.
const snowPersonStrip = SHEETS.man0.map((f, i) => snowTop([f], { maxRow: NAMES[i] === "stoop" ? 8 : 6 })[0]);
const ART = {
  ...Object.fromEntries(Object.entries({ ...SHEETS, ...PAIRS }).map(([k, f]) => [k, art(f)])),
  snowPerson: over(snowPersonStrip), snowKid: over(snowTop(KID, { maxRow: 2 })), snowPair: over(snowTop(PAIRS.pair0, { maxRow: 6 })),
  kid: art(KID), kidWet: art(KIDWET),
  hanky: over(hankyStrip), leaves: over(leafStrip), leavesWet: over(wetStrip), leavesSnow: over(snowStrip), lantern: over(lanternStrip), behind: over(flowerBehind), broom: over(broomStrip), bunch: over(bunchStrip),
  wreath: art([wreathRows(false)]), wreathSnow: art([wreathRows(true)]),
  crown: art([crownRows(false), crownRows(true)]), trunk: art([trunkRows()]),
  pole: art([POLE]), trestle: art([TRESTLE]), stool: art([STOOL]), clock: art([clockRows()]), marks: over([MARKS]),
  crate: art([crateRows()]),
  ...Object.fromEntries(["leaf", "wet", "snow"].map((k) => [`heap-${k}`, art([0, 1, 2, 3, 4].map((s) => heapRows(s, k)))])),
  leaf: art(LEAF), tower: art([towerRows(false), towerRows(true)]), post: art([POST]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// The fair's own Monday by its date (a preview given a date keeps the first day's index).
const mondayOf = (d) => !!d && d.getMonth() === 9 && d.getDay() === 1 && d.getDate() >= 16 && d.getDate() <= 22;
// cell(ctx): 0 the small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 night.
// plan(ctx, st) → the once-only scene still to play (opener, else null), the scene that repeats (scene),
// the tree as the part of the day starts it (angle from upright, the wreath) and the weather's choices.
function plan(ctx, st = {}) {
  const c = cell(ctx), lead = ctx.part === "lead", mon = !lead && (ctx.dayIndex > 0 || mondayOf(ctx.date));
  let opener = null, scene;
  if (c === 0) scene = "watch";
  else if (lead) {
    if (c === 1) { opener = st.tie ? null : "tie"; scene = "rest"; }
    else if (c === 2) { opener = st.half ? null : "raise-half"; scene = "rest"; }
    else if (c === 3) { opener = st.up ? null : "raise-up"; scene = "admire"; }
    else scene = "admire";
  } else if (!mon) {
    if (c === 1) scene = "sweep";
    else if (c === 2) scene = "gather";
    else if (c === 3) { opener = st.rang ? null : "ring"; scene = "ring-slow"; }
    else scene = "ring-slow";
  } else if (c === 1) scene = "sweep";
  else if (c === 2 || c === 3) scene = "mon-ring";
  else if (c === 4) scene = "sorrow";
  else { opener = st.buried ? null : "burial"; scene = "heap"; }
  const tree = !lead ? { ang: 0, wreath: true }
    : c === 0 ? { ang: 90, wreath: false }
      : c === 1 ? { ang: 90, wreath: !!st.tie }
        : c === 2 ? { ang: st.half ? 45 : 90, wreath: true }
          : c === 3 ? { ang: st.up ? 0 : 45, wreath: true } : { ang: 0, wreath: true };
  const f = ctx.family, wet = f === "rain" || f === "storm", snow = f === "snow";
  return {
    opener, scene, tree, cell: c,
    wet, snow, storm: f === "storm", fog: f === "fog",
    wind: windOf(ctx) >= 2,
    warm: Number.isFinite(ctx.temperature) ? ctx.temperature >= 20 && !wet : ["warm", "hot"].includes(ctx.band),
    lamps: lampsLit(ctx) && !(c === 3 && f !== "fog"),
    tower: !lead,
    heap: snow ? "snow" : wet ? "wet" : "leaf",
  };
}
// The stage on a card w px wide with room px over it (pure): the trunk a third of the way along, the tree's
// height, how many couples; null when the card is too small for the tree.
const TREE_MIN = 138, TREE_MAX = 218;
function stageOn(w, room) {
  if (w < 170 || room < TREE_MIN + 14) return null;
  const fx = Math.round(w / 3), pairs = w < 240 ? 2 : 4;
  const max = Math.min(room - 14, Math.max(TREE_MIN, w - fx - 12));
  const h = Math.max(TREE_MIN, Math.min(TREE_MAX, max));
  return { fx, h, pairs };
}
// The ring on that card: its middle, its half width and the couples; under the roof's edge beside the tree when wet.
function ringOn(w, at, wet) {
  if (!wet) return { cx: at.fx, rx: Math.max(24, Math.min(78, at.fx - 23, w - at.fx - 23)), pairs: at.pairs, roof: null };
  const x0 = at.fx + 12, x1 = w - 4, pairs = x1 - x0 >= 180 ? at.pairs : 2, half = (x1 - x0) / 2;
  return { cx: Math.round(x0 + half - (pairs === 4 ? 8 : 0)), rx: Math.round(Math.max(22, Math.min(70, half - 34))), pairs, roof: [x0, x1] };
}
// The couples' places round the ring at turn `turn` (degrees): four at 20, 110, 200, 290; two at 0 and 180.
const ringSpot = (ring, i, turn) => {
  const a = ((ring.pairs === 4 ? 20 + i * 90 : i * 180) + turn) * Math.PI / 180;
  return { x: ring.cx + ring.rx * Math.cos(a), lift: (ring.pairs === 4 ? 9 : 8) * (1 - Math.sin(a)) };
};

// ---- the tree and what stands round it (one decoration on the card)
const rad = (a) => (a * Math.PI) / 180;
// The trunk's axis at angle a (0 upright, 90 lying to the right), s px from its foot: [dx from the foot, px above the card].
const liftOf = (a) => 12 * Math.sin(rad(a)) ** 4; // the lying trunk rests on the trestles, the raised one on the ground
const onTrunk = (a, s) => [s * Math.sin(rad(a)), liftOf(a) + s * Math.cos(rad(a))];
const wreathAt = (a, h) => onTrunk(a, h - 40);
const boxBase = (box) => box.card.top - box.y; // the card's top edge in the box
const place = (el, x, y) => { el.style.left = `${Math.round(x)}px`; el.style.top = `${Math.round(y)}px`; };
const poleStyle = (el, base, p, fx) => {
  const [x0, u0, x1, u1] = p, len = Math.hypot(x1 - x0, u1 - u0), turn = Math.atan2(u0 - u1, x1 - x0);
  place(el, fx + x0, base - u0 - 5);
  Object.assign(el.style, { width: `${Math.round(len)}px`, height: "10px", transformOrigin: "0px 5px", transform: `rotate(${turn}rad)` });
};
// Move the trunk, the wreath and the poles in place (during a push, without a redraw).
function paintTree(box) {
  const S = sprites(), s = box.data, base = boxBase(box), fx = s.fx + box.card.left - box.x, tree = box.el.querySelector("[data-kw=trunk]");
  if (!tree) return;
  const lift = liftOf(s.ang);
  place(tree, fx - 15, base - lift - s.h + 2);
  tree.style.transform = `rotate(${s.ang}deg)`;
  const w = box.el.querySelector("[data-kw=wreath]");
  if (w) { const [dx, up] = wreathAt(s.ang, s.h); place(w, fx + dx - 15, base - up - 15); }
  box.el.querySelectorAll("[data-kw=pole]").forEach((el, i) => { if (s.poles[i]) poleStyle(el, base, s.poles[i], fx); });
  box.el.querySelectorAll("[data-kw=trestle]").forEach((el) => { el.style.opacity = s.ang > 60 ? "1" : "0"; });
}
// The bare trunk, h px of it from y down, in a box 30 px wide.
function trunkHtml(h, y) {
  const sp = sprites().trunk;
  let html = `<div style="position:absolute;left:${15 - sp.w / 2}px;top:${y}px;width:${sp.w}px;height:${h}px;overflow:hidden">`;
  for (let k = 0; k * (sp.h - 2) < h; k++) html += imgHtml(sp, 0, k * (sp.h - 2) - 1);
  return html + "</div>";
}
function drawTree(run, box) {
  const S = sprites(), s = box.data, base = boxBase(box), dx = box.card.left - box.x, fx = s.fx + dx;
  const tag = (k) => ({ attrs: `data-kw="${k}"` });
  let html = "";
  const img = (sp, x, y, k, style) => imgHtml(sp, x, y, { attrs: `data-kw="${k}"`, style });
  if (s.roof) {
    const [a, b] = [s.roof[0] + dx, s.roof[1] + dx], top = base - Math.min(92, s.h - 30);
    const bar = (x, y, w, h, c) => `<div data-kw="roof" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(w)}px;height:${h}px;background:${c};box-shadow:0 0 0 1px #20202a"></div>`;
    html += bar(a + 4, top + 8, 4, base - top - 8, "#6d4628") + bar(b - 8, top + 8, 4, base - top - 8, "#6d4628");
    html += bar(a, top, b - a, 7, "repeating-linear-gradient(90deg,#8e2f2a 0 8px,#73412c 8px 10px)") + bar(a, top + 7, b - a, 4, s.snow ? "#eef4fa" : "#54351f");
  }
  if (s.lamps) for (const x of s.posts) {
    html += steadyGlowHtml(40, x + dx, base - 36, { opacity: 0.95 }) + img(S.post, x + dx - S.post.w / 2, base - S.post.h + 1, "lamp");
  }
  if (s.trestles) for (const d of [26, s.h - 66]) html += img(S.trestle, fx + d - S.trestle.w / 2, base - 13, "trestle", "transition:opacity .4s");
  html += `<div data-kw="sway" style="position:absolute;left:0;top:0;width:0;height:0"><div data-kw="trunk" style="position:absolute;width:30px;height:${s.h}px;transform-origin:50% 100%">${trunkHtml(s.h - 24, 24)}${frameHtml(S.crown, s.snow ? 1 : 0, 0, 0)}</div>${s.wreath ? img(S[s.snow ? "wreathSnow" : "wreath"], 0, 0, "wreath", "transform-origin:50% 0") : ""}</div>`;
  for (let i = 0; i < s.poles.length; i++) html += `<img alt="" data-kw="pole" src="${S.pole.url}" style="position:absolute;image-rendering:pixelated">`;
  if (s.clock) {
    const x = s.clock + dx;
    html += img(S.stool, x - S.stool.w / 2, base - S.stool.h + 1, "stool") + img(S.clock, x - S.clock.w / 2, base - S.stool.h - S.clock.h + 4, "clock", "transform-origin:50% 100%");
    if (s.ring) html += img(S.marks, x - S.marks.w / 2, base - S.stool.h - S.clock.h - 4, "marks");
  }
  if (s.crate) html += img(S.crate, s.crate + dx - S.crate.w / 2, base - S.crate.h + 2, "crate");
  if (s.stage) {
    const hp = S[`heap-${s.heapKind}`];
    html += frameHtml(hp, s.stage, s.heapAt + dx - hp.w / 2, base - hp.h + 3, tag("heap"));
  }
  if (s.fog) html += `<div data-kw="fog" style="position:absolute;left:${Math.round(fx - 23)}px;top:${Math.round(base - s.h - 14)}px;width:46px;height:88px;background:radial-gradient(closest-side,rgba(207,212,216,.95) 34%,rgba(207,212,216,.6) 66%,rgba(207,212,216,0))"></div>`; // soft, no wider than the crown needs
  box.el.innerHTML = html;
  paintTree(box);
  const q = (k) => box.el.querySelector(`[data-kw=${k}]`);
  if (s.storm && s.ang === 0) {
    const w = q("sway"), lift = base;
    sway(w, 3, { k: 0.2, origin: `${fx}px ${lift}px` });
  }
  if (s.wind && q("wreath")) sway(q("wreath"), 2, { k: 2 });
  if (s.ring && q("clock")) sway(q("clock"), 3, { k: 1.2 });
}
const treeBox = (d) => firstBox(d);
const setTree = (d, o) => { if (!d || d.dead) return; Object.assign(d.data, o); DECOR.redraw(d); };
// Poles, the trunk and the wreath glide to a new setting in small steps.
async function glide(C, d, to, ms, step = 60) {
  if (!d || d.dead) return true;
  const s = d.data, a0 = s.ang, p0 = s.poles.map((p) => [...p]), n = Math.max(1, Math.round(ms / step));
  for (let i = 1; i <= n; i++) {
    const k = i / n;
    if (to.ang != null) s.ang = a0 + (to.ang - a0) * k;
    if (to.poles) s.poles = to.poles.map((p, j) => (p0[j] ? p.map((v, m) => p0[j][m] + (v - p0[j][m]) * k) : p));
    const box = treeBox(d);
    if (box) paintTree(box);
    if (!(await C.wait(ms / n))) return false;
  }
  return true;
}

// Where the trunk covers least of what is above card c, about a third of the way along → { x, cost }.
const spotFor = (c, at) => {
  const x = c.l + at.fx - 15, give = c.width >= 240 ? c.width / 10 : 0;
  return quietX(c, x, 30, at.h, x - give, x + give);
};
// Cards: the tree's card (kept), then the tower's.
function stageFor(run, P) {
  const st = run.kiw || (run.kiw = {});
  const all = DECOR.forPass(run.owner).filter((c) => c.top < innerHeight - 20);
  let card = all.find((c) => c.el === st.el && stageOn(c.width, c.room));
  if (!card) {
    const fit = byTop(all, (c) => !!stageOn(c.width, c.room)), wide = fit.filter((c) => c.width >= 240);
    const cost = (c) => spotFor(c, stageOn(c.width, c.room)).cost;
    card = (wide.length ? wide : fit).reduce((best, c) => (!best || cost(c) < cost(best) ? c : best), null);
  }
  if (!card) return null;
  st.el = card.el;
  let at = stageOn(card.width, card.room);
  if (!st.d || st.d.dead) st.fx = Math.round(spotFor(card, at).x + 15 - card.l);
  at = { ...at, fx: st.fx };
  if (!st.d || st.d.dead) {
    st.d = run.decorate({
      id: "kiw-tree", zone: "top", h: at.h + 10, inset: 0, sink: 2, slide: false, reach: { t: 2, l: 4, r: 4 },
      data: { el: card.el, ang: P.tree.ang, wreath: P.tree.wreath, poles: [], trestles: false, posts: [], stage: 0, fx: at.fx, h: at.h },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: (box) => drawTree(run, box),
      grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
  }
  if (P.tower && !(st.t && !st.t.dead)) {
    const other = byTop(all, (c) => c.el !== card.el && c.width >= 170 && c.room >= 96);
    const pick = blankFirst(other, { w: 36, up: 92 })[0];
    if (pick) st.t = run.decorate({
      id: "kiw-tower", zone: "top-right", w: 36, h: 92, inset: 14, sink: 2,
      data: { el: pick.el, snow: P.snow },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: (box) => { const sp = sprites().tower; box.el.innerHTML = frameHtml(sp, box.data.snow ? 1 : 0, 0, box.h - sp.h); },
      grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
  }
  return { card, d: st.d, at };
}

// ---- figures
function person(X, kind, name = kind) {
  const { C, S, run, P, look } = X;
  const v = P.wet ? "Wet" : P.warm && kind.startsWith("man") ? "Open" : P.wind && /girl|woman/.test(kind) ? "Blow" : "";
  const a = C.actor(S[kind + v], name, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, strips: { snow: S.snowPerson }, brow: [-2, 12], mouth: [8, 14] }) });
  a.kind = kind;
  C.pose(a, IX.stand, 1);
  return a;
}
const hold = (X, a, sheet, name = sheet) => X.C.wear(a, X.S[sheet], name);
const unhold = (a, name) => a.el.querySelector(`[data-look="${name}"]`)?.remove();
const pose = (X, a, name, dir = a.d) => { a.el.dataset.pose = name; X.C.pose(a, IX[name], dir); };
const face = (a, x) => (x < a.x ? -1 : 1);
const fade = (X, a, from, to, ms = 500) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
// Walk to x in the two frames of a gait; stand (or take `end`) there.
async function go(X, a, x, gait = ["walkA", "walkB"], end = "stand") {
  const { C, L } = X, dir = x < a.x ? -1 : 1;
  if (Math.abs(x - a.x) < 2) { pose(X, a, end); return true; }
  pose(X, a, gait[0], dir);
  let on = true, i = 0;
  const step = async () => { while (on) { pose(X, a, gait[i++ % 2], dir); if (!(await C.wait(240))) return; } };
  const stepping = safe(step);
  const y = a.y;
  const ok = await C.move(a.el, [C.at(a, a.x, y), C.at(a, x, y)], (Math.abs(x - a.x) / a.speed) * 1000);
  on = false;
  if (!ok) return false;
  a.x = x;
  C.place(a, x, y, dir);
  pose(X, a, end, dir);
  await stepping;
  return true;
}
// Come in at the end of the card (or screen) at x0, fading in on the way.
const enter = (X, a, x0, x, gait, end, lift = 0) => {
  X.C.place(a, x0, X.y - lift, x < x0 ? -1 : 1);
  a.el.style.opacity = "0";
  X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: "forwards" });
  return go(X, a, x, gait, end);
};
// Walk off to x, fading out at the end.
const goOff = (X, a, x, gait) => {
  X.run.later(Math.max(0, (Math.abs(x - a.x) / a.speed) * 1000 - 500), () => X.run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 480, fill: "forwards" }));
  return go(X, a, x, gait);
};
const all = async (list) => { if ((await Promise.all(list)).some((v) => !v)) throw STOP; };
const stagger = (X, i, gap = 40) => X.C.wait((i * gap * 1000) / 60);
const later = async (X, i, fn, gap) => (await stagger(X, i, gap)) && fn();
// Somebody is put there already, fading in.
const standIn = (X, a, x, lift = 0, dir = 1) => { X.C.place(a, x, X.y - lift, dir); a.el.style.opacity = "0"; return fade(X, a, 0, 1); };

// ---- onlookers
function onlookers(X, x0, x1) {
  const { C, S, P, run, look } = X;
  const w = person(X, "woman0", "onlooker");
  const k = C.actor(S[P.wet ? "kidWet" : "kid"], "child", { dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, strips: { snow: S.snowKid }, mouth: [5, 10] }) });
  standIn(X, w, x0, 0, x1 < X.fx ? 1 : -1);
  standIn(X, k, x1, 0, x1 < X.fx ? 1 : -1);
  C.pose(k, 0);
  return { w, k, clap: async (ms) => { for (let t = 0, i = 0; t < ms; t += 250, i++) { pose(X, w, i % 2 ? "clapB" : "clapA"); C.pose(k, 1 + (i % 2)); if (!(await C.wait(250))) return false; } pose(X, w, "stand"); C.pose(k, 0); return true; } };
}

// ---- watch: the young man with the lantern
async function watch(X) {
  const { C, P, at, fx, d } = X, lying = P.tree.ang > 0;
  const a = person(X, "man0", "watcher");
  hold(X, a, "lantern");
  X.run.glow(a.el, 34, a.w - 7, 32); // round the lantern in the rear hand: he faces left
  const x = d ? fx + (lying ? 70 : 20) : -40;
  if (d) {
    await all([enter(X, a, X.right, x, ["lampA", "lampB"], "lamp")]);
    await $(C.wait(700));
    pose(X, a, lying ? "touchLow" : "touchMid", -1);
    await $(C.wait(3600));
    pose(X, a, "lamp", -1);
    await $(C.wait(500));
    await all([goOff(X, a, X.left, ["lampA", "lampB"])]);
  } else {
    a.speed = Math.max(60, (innerWidth + 50) / 30);
    await all([enter(X, a, innerWidth + 20, -30, ["lampA", "lampB"], "lamp")]);
  }
  return true;
}
// ---- tie: the wreath carried between two, lifted over the trunk's end, tied
async function tie(X) {
  const { C, S, P, at, fx, d, y } = X, h = at.h;
  setTree(d, { wreath: false, trestles: true });
  const a = person(X, "man0", "carrier"), b = person(X, "girl0", "carrier");
  const w = C.actor(S[P.snow ? "wreathSnow" : "wreath"], "wreath", {});
  const [wdx, wup] = wreathAt(90, h), station = fx + wdx, end = X.card ? Math.min(fx + h + 26, X.card.r - 44) : fx + h + 26;
  const start = X.card ? X.card.l + 48 : 60;
  const wy = (up) => y - up + 15; // the wreath's foot, its middle `up` px above the card
  C.place(a, start - 27, y, 1); C.place(b, start + 27, y, 1); C.place(w, start, wy(19), 1);
  const move = async (x, up, ms) => {
    const gait = x !== w.x;
    const list = [C.move(w.el, [C.at(w, w.x, w.y), C.at(w, x, wy(up))], ms)];
    for (const [p, off] of [[a, -27], [b, 27]]) {
      list.push(C.move(p.el, [C.at(p, p.x, p.y), C.at(p, x + off, p.y)], ms));
      p.x = x + off;
    }
    let on = true;
    const steps = safe(async () => { for (let i = 0; on && gait; i++) { pose(X, a, i % 2 ? "armFa" : "armFb", 1); pose(X, b, i % 2 ? "armBa" : "armBb", 1); if (!(await C.wait(260))) return; } });
    await all(list);
    on = false;
    C.place(w, x, wy(up), 1); w.x = x; w.y = wy(up);
    await steps;
  };
  w.x = start; w.y = wy(19);
  for (const k of [a, b, w]) { k.el.style.opacity = "0"; fade(X, k, 0, 1); }
  await move(end, 19, ((end - start) / 55) * 1000);
  pose(X, a, "armF", 1); pose(X, b, "armB", 1);
  await $(C.wait(400));
  // up, over the green top, down round the trunk
  pose(X, a, "reachUp", 1); pose(X, b, "reachUp", -1);
  await move(end, 42, 700);
  a.el.parentNode.appendChild(w.el);
  const lifted = async (x, ms) => {
    const list = [C.move(w.el, [C.at(w, w.x, w.y), C.at(w, x, w.y)], ms)];
    for (const [p, off] of [[a, -27], [b, 27]]) { list.push(C.move(p.el, [C.at(p, p.x, p.y), C.at(p, x + off, p.y)], ms)); p.x = x + off; }
    await all(list);
    w.x = x; C.place(w, x, w.y, 1);
  };
  await lifted(station, 2000);
  pose(X, a, "push", 1); pose(X, b, "push", -1);
  await $(C.wait(300));
  pose(X, a, "reach", 1); pose(X, b, "reach", -1);
  await move(station, wup, 600);
  diaryMark(X.D, "tie");
  setTree(d, { wreath: true });
  w.el.remove();
  // tied with both hands
  for (let i = 0; i < 8; i++) { pose(X, a, i % 2 ? "reach" : "tie", 1); pose(X, b, i % 2 ? "tie" : "reach", -1); await $(C.wait(300)); }
  pose(X, a, "stand", 1); pose(X, b, "stand", -1);
  await $(C.wait(500));
  const off = Math.max(0, Math.min(60, (X.card ? X.card.r - 18 : innerWidth + 30) - b.x));
  await all([goOff(X, a, a.x + off), goOff(X, b, b.x + off)]);
  return true;
}
// ---- the raising
const MEN_AT = [50, 82, 114, 146]; // where the four pushers stand, px right of the foot
const HAND = 22, PX = 12; // a pusher's hands: px above the card, px ahead of him
// The pole of a man standing at mx (from the foot) against the trunk at angle a.
function pushPole(mx, a, h) {
  const hx = mx - PX, sn = Math.sin(rad(a)), cs = Math.cos(rad(a)), mid = hx * sn + (HAND - 12 * sn) * cs, L = 96;
  const disc = mid * mid - (hx * hx + (HAND - 12 * sn) ** 2 - L * L);
  const s = Math.max(34, Math.min(h * 0.78, disc > 0 ? mid + Math.sqrt(disc) : mid));
  const [cx, cu] = onTrunk(a, s);
  return [hx + 2, HAND, cx + 3, cu - 3];
}
const groundPole = (i) => [34 + i * 14, 3 + i, 126 + i * 14, 3 + i];
const stayPole = (i, a, h) => { const [cx, cu] = onTrunk(a, h * (i ? 0.38 : 0.56)); return [cx + 22 + i * 8, 0, cx + 3, cu - 3]; };
// a pole in a man's hand, its fork against the trunk
const leanPole = (mx, a, h) => { const [cx, cu] = onTrunk(a, Math.min(h * 0.9, (mx - PX - 20) / Math.sin(rad(a)))); return [mx - PX + 8, 0, cx + 3, cu - 3]; };
// The half-raised trunk's poles: two hold it; the other two are leant by the men, or lie on the ground.
const halfPoles = (h, held) => [stayPole(0, 45, h), stayPole(1, 45, h), ...[2, 3].map((i) => (held ? leanPole(MEN_AT[i], 45, h) : groundPole(i)))];
async function raise(X, half) {
  const { C, P, at, fx, d } = X, h = at.h, start = half ? 90 : 45, goal = half ? 45 : 0;
  const men = [0, 1, 2, 3].map((i) => person(X, `man${i}`, "lad"));
  const poles = half ? [0, 1, 2, 3].map(groundPole) : halfPoles(h, false);
  setTree(d, { ang: start, wreath: true, trestles: half, poles });
  const who = onlookers(X, X.wx0, X.wx1);
  await all(men.map((a, i) => later(X, i, () => enter(X, a, Math.max(X.right, fx + MEN_AT[i] + 30), fx + MEN_AT[i], ["walkA", "walkB"], "stand", i % 2 ? 3 : 0), 34)));
  men.forEach((a) => pose(X, a, "push", -1));
  await $(glide(C, d, { poles: MEN_AT.map((m) => pushPole(m, start, h)) }, 800));
  const pushes = P.storm ? 2 : 3, step = (start - goal) / pushes;
  for (let k = 1; k <= pushes; k++) {
    // the count, then everybody together
    men.forEach((a) => pose(X, a, "stand", -1));
    for (const a of men) pose(X, a, "push", -1);
    await $(C.wait(P.storm ? 350 : 900));
    if (k === 1 && half) diaryMark(X.D, "half");
    if (k === 1 && !half) diaryMark(X.D, "up");
    men.forEach((a) => pose(X, a, "pushA", -1));
    const ang = start - step * k;
    await $(glide(C, d, { ang, poles: MEN_AT.map((m) => pushPole(m, ang, h)) }, P.storm ? 700 : 1300));
    men.forEach((a) => pose(X, a, "push", -1));
    await $(C.wait(P.storm ? 200 : 600));
  }
  if (half) { // two poles hold it, two men lean on the others
    men.forEach((a) => pose(X, a, "lean", -1));
    await $(glide(C, d, { poles: halfPoles(h, true) }, 900));
    pose(X, men[0], "stand", -1); pose(X, men[1], "stand", -1);
    await who.clap(1200);
    await restHalf(X, men, 2000);
    await $(glide(C, d, { poles: halfPoles(h, false) }, 700)); // laid down before they go
  } else {
    setTree(d, { trestles: false });
    for (const ang of [-3.5, 2.5, -1, 0]) await $(glide(C, d, { ang }, 350));
    men.forEach((a) => pose(X, a, "reach", -1));
    await $(glide(C, d, { poles: [0, 1, 2, 3].map(groundPole) }, 900));
    men.forEach((a, i) => pose(X, a, "clapA", -1));
    const c = who.clap(2600);
    for (let i = 0; i < 9; i++) { men.forEach((a) => pose(X, a, i % 2 ? "clapB" : "clapA", -1)); await $(C.wait(260)); }
    await c;
    setTree(d, { storm: P.storm });
  }
  await all([...men, who.w].map((a) => fade(X, a, 1, 0)).concat(fade(X, who.k, 1, 0)));
  if (!half) { // the poles lie a while, and go by a fade
    await $(C.wait(1500));
    const box = treeBox(d);
    if (box) box.el.querySelectorAll("[data-kw=pole]").forEach((el) => X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }));
    await $(C.wait(550));
    setTree(d, { poles: [] });
  }
  return true;
}
async function restHalf(X, men, ms) {
  const { C } = X;
  for (let t = 0, i = 0; t < ms; t += 500, i++) { pose(X, men[1], i % 4 === 1 || i % 4 === 2 ? "shade" : "stand", -1); await $(C.wait(500)); }
}
// ---- rest: sitting on the lying trunk, or leaning by the half-raised one
async function rest(X) {
  const { C, P, at, fx, d, y } = X, h = at.h, half = P.tree.ang < 90;
  if (half) {
    setTree(d, { ang: 45, wreath: true, trestles: false, poles: halfPoles(h, false) });
    const men = [person(X, "man0", "lad"), person(X, "man1", "lad"), person(X, "man2", "lad"), person(X, "man3", "lad")];
    const xs = [fx - 46, fx - 14, fx + MEN_AT[2], fx + MEN_AT[3]];
    men.forEach((a, i) => { standIn(X, a, xs[i], 0, i < 2 ? 1 : -1); if (i > 1) pose(X, a, "lean", -1); });
    await $(glide(C, d, { poles: halfPoles(h, true) }, 700));
    for (let t = 0; t < 8; t++) { pose(X, men[1], t % 4 === 1 || t % 4 === 2 ? "shade" : "stand", 1); await $(C.wait(1000)); }
    await $(glide(C, d, { poles: halfPoles(h, false) }, 700));
    await all(men.map((a) => fade(X, a, 1, 0)));
  } else {
    setTree(d, { ang: 90, wreath: true, trestles: true, poles: [] });
    const room = h - 102, men = [0, 1, 2, 3].map((i) => person(X, `man${i}`, "lad"));
    const xs = men.map((_, i) => fx + 44 + Math.round((i * room) / 3));
    men.forEach((a, i) => { standIn(X, a, xs[i], 8, i % 2 ? -1 : 1); pose(X, a, "sit"); });
    for (let t = 0; t < 32; t++) { pose(X, men[1], (t >> 2) % 4 === 1 || (t >> 2) % 4 === 2 ? (t % 2 ? "wipeB" : "wipe") : "sit"); await $(C.wait(250)); }
    await all(men.map((a) => fade(X, a, 1, 0)));
  }
  return true;
}
// ---- admire
async function admire(X) {
  const { C, fx, d } = X;
  setTree(d, { ang: 0, wreath: true, trestles: false, poles: [], storm: X.P.storm });
  const a = person(X, "man2", "villager"), b = person(X, "woman0", "villager");
  await all([enter(X, a, X.right, fx + 34), enter(X, b, X.left, fx - 34)]);
  pose(X, a, "shade", -1); pose(X, b, "shade", 1);
  await $(C.wait(3600));
  pose(X, a, "stand", -1); pose(X, b, "stand", 1);
  await $(C.wait(300));
  await all([goOff(X, a, X.right), goOff(X, b, X.left)]);
  return true;
}
// ---- sweep: a young woman sweeps, a young man waits with the flowers behind his back
async function sweep(X) {
  const { C, fx } = X;
  const w = person(X, "girl1", "sweeper"), m = person(X, "man1", "suitor");
  hold(X, w, "broom"); hold(X, m, "behind");
  pose(X, w, "brush", 1); pose(X, m, "behind", -1);
  standIn(X, w, fx - 40); pose(X, w, "brush", 1);
  await all([enter(X, m, X.right, fx + 62, ["behindA", "behindB"], "behind")]);
  pose(X, m, "behind", -1);
  let x = fx - 40;
  for (let i = 0; i < 16; i++) {
    pose(X, w, i % 2 ? "brushB" : "brush", 1);
    if (i % 2 === 0 && x < fx + 4) { await $(C.move(w.el, [C.at(w, x, w.y), C.at(w, x + 8, w.y)], 260)); x += 8; w.x = x; C.place(w, x, w.y, 1); }
    puff(X.run, x + 24, X.y - 3, { n: 3, spread: 12, colour: "#b9863f", fixed: !X.d });
    await $(C.wait(340));
  }
  await all([fade(X, w, 1, 0), fade(X, m, 1, 0)]);
  return true;
}

// ---- the ring
function couples(X, ring) {
  const { C, S, P, run, look } = X, n = ring.pairs;
  const v = P.wet && !ring.roof ? "Wet" : P.warm ? "Open" : P.wind ? "Blow" : "";
  const list = Array.from({ length: n }, (_, i) => {
    const a = C.actor(S[`pair${i}${v}`], COUPLE.name, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, strips: ring.roof ? {} : { snow: S.snowPair }, brow: [-10, 12], mouth: [10, 14] }) });
    a.el.dataset.n = i;
    return { a, i };
  });
  return list;
}
// The trunk's lower part again, over the couples behind it, so the tree is never hidden by the far side of the ring.
function trunkFront(X) {
  if (!X.d) return null;
  const { C, S, fx, y } = X;
  const piece = { url: S.trunk.url, w: S.trunk.w, h: 60, n: 1 };
  const a = C.actor(piece, "trunk");
  C.place(a, fx, y, 1);
  a.el.style.opacity = "0";
  return a;
}
function ringing(X, ring, list, front) {
  const { C } = X;
  const R = { turn: 0, holder: 0, flowers: null, way: -1 };
  const sort = () => {
    const P = list.map((c) => ({ el: c.a.el, depth: -c.lift }));
    if (front) P.push({ el: front.el, depth: -8.5 });
    P.sort((a, b) => a.depth - b.depth).forEach((p) => p.el.parentNode && p.el.parentNode.appendChild(p.el));
  };
  R.put = (turn) => {
    R.turn = turn;
    list.forEach((c) => { const s = ringSpot(ring, c.i, turn); c.lift = Math.round(s.lift); C.place(c.a, X.ox + s.x, X.y - c.lift, 1); });
    sort();
  };
  // round by `deg` degrees over ms, stepping in time
  R.go = async (deg, ms) => {
    const n = Math.max(2, Math.round(ms / 200)), from = R.turn;
    for (let k = 1; k <= n; k++) {
      const moves = list.map((c) => {
        const s = ringSpot(ring, c.i, from + (deg * k) / n), x = X.ox + s.x, y = X.y - Math.round(s.lift);
        C.pose(c.a, k % 2, 1);
        const m = C.move(c.a.el, [C.at(c.a, c.a.x, c.a.y), C.at(c.a, x, y)], ms / n);
        c.a.x = x; c.a.y = y; c.lift = Math.round(s.lift);
        return m;
      });
      sort();
      await all(moves);
      list.forEach((c) => C.place(c.a, c.a.x, c.a.y, 1));
    }
    R.turn = from + deg;
    list.forEach((c) => C.pose(c.a, c.i === R.holder ? 0 : 6, 1));
  };
  R.give = (i) => { if (R.flowers) R.flowers.remove(); R.flowers = X.C.wear(list[i].a, X.S.bunch, "bunch"); R.holder = i; };
  // the holder hands the bunch to the neighbour: both reach, the hands meet
  R.pass = async (to, ms, refused) => {
    const a = list[R.holder].a, b = list[to].a, right = b.x > a.x, mid = (a.x + b.x) / 2;
    const near = 36, ax = a.x, bx = b.x;
    C.pose(a, right ? 2 : 3, 1);
    const lean = (c, x, t) => { const m = C.move(c.el, [C.at(c, c.x, c.y), C.at(c, x, c.y)], t); c.x = x; return m; };
    if (refused) {
      await all([lean(a, mid - (right ? near : -near) / 2 - (right ? 6 : -6), ms * 0.4)]);
      C.pose(a, 0, 1);
      await $(C.wait(ms * 0.3));
      C.pose(a, right ? 2 : 3, 1);
      await $(C.wait(ms * 0.3));
    }
    C.pose(b, right ? 3 : 2, 1);
    const lo = mid - near / 2, hi = mid + near / 2;
    await all([lean(a, right ? lo : hi, ms * 0.35), lean(b, right ? hi : lo, ms * 0.35)]);
    R.give(to);
    await $(C.wait(ms * 0.3));
    C.pose(a, 6, 1); C.pose(b, 0, 1);
    await all([lean(a, ax, ms * 0.35), lean(b, bx, ms * 0.35)]);
    C.place(a, ax, a.y, 1); C.place(b, bx, b.y, 1);
  };
  return R;
}
// The neighbour along the ring as it is seen: the next one along `R.way`, turning back at the ends.
const nextOf = (list, R) => {
  const s = [...list].sort((a, b) => a.a.x - b.a.x), k = s.findIndex((c) => c.i === R.holder);
  if (k + R.way < 0 || k + R.way >= s.length) R.way = -R.way;
  return s[k + R.way].i;
};
// The neighbour on the way to couple 0.
const toward = (list, R) => {
  const s = [...list].sort((a, b) => a.a.x - b.a.x), k = s.findIndex((c) => c.i === R.holder), z = s.findIndex((c) => c.i === 0);
  return s[k + Math.sign(z - k)].i;
};
// (the pair with the flowers only rests: its hands are not free)
const fan = async (X, list, holder, ms) => { for (let t = 0, i = 0; t < ms; t += 260, i++) { list.forEach((c) => X.C.pose(c.a, c.i === holder ? 6 : 7 + (i % 2), 1)); if (!(await X.C.wait(260))) return false; } return true; };
// The clock and its stool, part of the tree's decoration, come and go by a fade.
const fadeClock = (X, from, to) => {
  const box = treeBox(X.d);
  if (box) box.el.querySelectorAll("[data-kw=clock], [data-kw=stool]").forEach((el) => X.run.fx(el, [{ opacity: from }, { opacity: to }], { duration: 400, fill: "forwards" }));
};
async function ringScene(X, kind) {
  const { C, P, S, d, at, run } = X;
  const ring = X.ring, list = couples(X, ring), front = ring.roof || !d ? null : trunkFront(X);
  const R = ringing(X, ring, list, front);
  const clockAt = d ? Math.min(X.card.width - 12, ring.cx + ring.rx + (ring.roof ? 36 : 44)) : X.fx + ring.rx + 44;
  if (d) {
    setTree(d, { ang: 0, wreath: true, trestles: false, poles: [], roof: ring.roof, clock: kind === "ring" ? clockAt : null, ring: false, storm: P.storm, lamps: P.lamps, posts: [Math.max(8, ring.cx - ring.rx - 26), Math.min(X.card.width - 8, ring.cx + ring.rx + 22)], fog: P.fog });
    if (kind === "ring") fadeClock(X, 0, 1);
  }
  let clock = null;
  if (!d && kind === "ring") { // along the bottom: the clock on its stool is its own figure
    clock = [C.actor(S.stool, "stool"), C.actor(S.clock, "clock")];
    standIn(X, clock[0], X.ox + clockAt); standIn(X, clock[1], X.ox + clockAt, S.stool.h - 3);
  }
  let who = null;
  if (d && ring.pairs === 4) {
    const w = X.card.width, at = (v) => X.ox + v;
    who = ring.roof ? onlookers(X, at(Math.max(18, X.at.fx - 30)), at(Math.max(40, X.at.fx - 58)))
      : onlookers(X, at(Math.min(w - 40, ring.cx + ring.rx + 72)), at(Math.min(w - 14, ring.cx + ring.rx + 100)));
  }
  let windy = true;
  const leaves = P.wind ? safe(async () => {
    while (windy) {
      const x = X.ox + ring.cx + ring.rx + 60, yy = X.y - 14 - Math.random() * 50;
      C.toss(S.leaf, 0, { x, y: yy }, { x: X.ox + ring.cx - ring.rx - 70, y: yy + 16 }, 14, 1500, { spin: -540 });
      if (!(await C.wait(230))) return;
    }
  }) : null;
  R.put(0);
  R.give(kind === "ring" ? 1 : 0);
  list.forEach((c) => { c.a.el.style.opacity = "0"; if (kind !== "gather") fade(X, c.a, 0, 1); });
  if (front) fade(X, front, 0, 1);
  const turn = ring.pairs === 4 ? 90 : 180;
  if (kind === "gather") {
    // two by two they come, and try a first turn: each pair appears at the
    // card's end away from the onlookers, the one with the furthest to go first
    const from = ring.roof ? X.right : X.left;
    const queue = list.map((c) => ({ c, x: c.a.x, y: c.a.y })).sort((p, q) => Math.abs(q.x - from) - Math.abs(p.x - from));
    queue.forEach(({ c }) => C.place(c.a, from, X.y, 1));
    await all(queue.map(({ c, x, y }, i) => later(X, i, async () => {
      fade(X, c.a, 0, 1);
      for (let k = 1, n = Math.max(1, Math.ceil(Math.abs(x - from) / 18)); k <= n; k++) {
        const nx = from + ((x - from) * k) / n, ny = X.y + ((y - X.y) * k) / n;
        C.pose(c.a, k % 2, 1);
        if (!(await C.move(c.a.el, [C.at(c.a, c.a.x, c.a.y), C.at(c.a, nx, ny)], (Math.abs(nx - c.a.x) / 60) * 1000))) return false;
        C.place(c.a, nx, ny, 1);
      }
      C.pose(c.a, 6, 1);
      return true;
    }, 46)));
    await $(C.wait(600));
    await R.go(turn, 2600);
    await $(C.wait(900));
    await R.go(turn, 2600);
    await $(C.wait(600));
  } else if (kind === "ring-slow") {
    await $(C.wait(1200));
    for (let i = 0; i < (ring.pairs === 4 ? 3 : 2); i++) { await R.go(turn, 3000); await $(C.wait(600)); }
  } else if (kind === "mon-ring") {
    await $(C.wait(800));
    for (let i = 0; i < 3; i++) {
      await R.go(turn, 1800);
      await R.pass(nextOf(list, R), 1400);
    }
    if (P.warm) await $(fan(X, list, R.holder, 1600));
    await R.pass(nextOf(list, R), 1400);
  } else {
    // the ring turns and the flowers go from pair to pair
    await $(C.wait(2200));
    for (let i = 0; i < 2; i++) { await R.pass(nextOf(list, R), 1500); await R.go(turn, 1600); }
    if (P.warm) await $(fan(X, list, R.holder, 2200));
    // faster; one pair tries to give them away twice
    for (let i = 0; i < 2; i++) { await R.pass(nextOf(list, R), 850); await R.go(turn, 800); }
    await R.pass(nextOf(list, R), 1500, true);
    await R.go(turn, 700);
    // the last hand-over, to the pair with the red dress
    for (let i = 0; i < 6 && R.holder !== 0; i++) {
      await R.pass(toward(list, R), 700);
    }
    // the clock rings
    diaryMark(X.D, "rang");
    if (d) setTree(d, { ring: true });
    else if (clock) {
      const m = run.wear(clock[1].el, S.marks, (clock[1].w - S.marks.w) / 2, -8, "ring");
      m.style.zIndex = "1";
      const shaking = sway(clock[1].el.fr, 3, { k: 1.2 });
      run.later(3600, () => { shaking.cancel(); m.remove(); });
    }
    list.forEach((c) => C.pose(c.a, 6, 1));
    await $(C.wait(2000));
    C.pose(list[0].a, 4, 1);
    for (let i = 0; i < 16; i++) {
      list.slice(1).forEach((c) => C.pose(c.a, i % 2 ? 9 : 5, 1));
      if (who) { pose(X, who.w, i % 2 ? "clapB" : "clapA"); C.pose(who.k, 1 + (i % 2)); }
      if (i === 8 && d) setTree(d, { ring: false });
      await $(C.wait(260));
    }
    if (who) { pose(X, who.w, "stand"); C.pose(who.k, 0); }
    // and the ring turns on, slower, behind them; the red pair still cheers
    const rest = list.slice(1), me = list[0].a;
    const back = (c, k) => {
      const a = ((220 + (c.i - 1) * 50 + k * 3) * Math.PI) / 180;
      return { x: X.ox + ring.cx + ring.rx * 1.2 * Math.cos(a), y: X.y - 26 };
    };
    const glide = (c, x, y, ms) => { const m = C.move(c.a.el, [C.at(c.a, c.a.x, c.a.y), C.at(c.a, x, y)], ms); c.a.x = x; c.a.y = y; return m; };
    rest.forEach((c) => me.el.parentNode.insertBefore(c.a.el, me.el));
    if (front) me.el.parentNode.insertBefore(front.el, me.el);
    list[0].lift = 0;
    // two couples only: the other one stays where it is and claps a while more
    if (rest.length === 1) {
      for (let i = 0; i < 10; i++) { C.pose(rest[0].a, i % 2 ? 9 : 5, 1); await $(C.wait(300)); }
    } else {
    await all([glide(list[0], X.ox + ring.cx, X.y, 800), ...rest.map((c) => { const p = back(c, 0); c.lift = 26; return glide(c, p.x, p.y, 800); })]);
    for (let k = 1; k <= 12; k++) {
      await all(rest.map((c) => { C.pose(c.a, k % 2, 1); const p = back(c, k); return glide(c, p.x, p.y, 280); }));
    }
    rest.forEach((c) => C.place(c.a, c.a.x, c.a.y, 1));
    }
  }
  windy = false;
  if (leaves) await leaves;
  const gone = list.map((c) => fade(X, c.a, 1, 0));
  if (front) gone.push(fade(X, front, 1, 0));
  if (who) gone.push(fade(X, who.w, 1, 0), fade(X, who.k, 1, 0));
  if (clock) gone.push(...clock.map((c) => fade(X, c, 1, 0)));
  if (d && kind === "ring") fadeClock(X, 1, 0);
  await all(gone);
  if (d) { await $(C.wait(450)); setTree(d, { ring: false, clock: null }); }
  return true;
}

// ---- Monday evening: the crate
const CRATE_UP = 4; // px the carried crate's foot is above the ground
function mourners(X) {
  const a = person(X, "man0", "mourner"), b = person(X, "man1", "mourner"), c = person(X, "girl0", "mourner"), d = person(X, "girl1", "mourner");
  return [a, b, c, d];
}
// In a slow line: the two with the crate between them, the other two behind.
async function carryIn(X, m, x, from, hankies) {
  const { C, S } = X, [a, b, c, e] = m;
  const crate = C.actor(S.crate, "crate");
  const off = [-30, 30, 66, 100], gaits = [["leadA", "leadB"], ["tailA", "tailB"], ["followA", "followB"], ["followA", "followB"]], ends = ["lead", "tail", "sobA", "sobA"];
  const plain = [["armBa", "armBb"], ["armFa", "armFb"], ["walkA", "walkB"], ["walkA", "walkB"]], still = ["armB", "armF", "stand", "stand"];
  if (hankies) m.forEach((p) => hold(X, p, "hanky"));
  const speed = Math.max(34, (from - x) / 9);
  m.forEach((p) => { p.speed = speed; });
  const lift = [0, 0, 3, 0];
  C.place(crate, from, X.y - CRATE_UP, 1);
  crate.el.style.opacity = "0";
  fade(X, crate, 0, 1);
  await all([
    ...m.map((p, i) => enter(X, p, from + off[i], x + off[i], hankies ? gaits[i] : plain[i], hankies ? ends[i] : still[i], lift[i])),
    C.move(crate.el, [C.at(crate, from, X.y - CRATE_UP), C.at(crate, x, X.y - CRATE_UP)], ((from - x) / speed) * 1000),
  ]);
  crate.x = x;
  C.place(crate, x, X.y - CRATE_UP, 1);
  m.forEach((p, i) => pose(X, p, (hankies ? ends : still)[i], -1));
  return crate;
}
const shake = async (X, list, ms) => {
  for (let t = 0, i = 0; t < ms; t += 220, i++) {
    list.forEach(([p, a, b]) => pose(X, p, (i + list.indexOf(p)) % 2 ? b : a, p.d));
    if (!(await X.C.wait(220))) return false;
  }
  return true;
};
async function sorrow(X) {
  const { C, d, fx } = X, m = mourners(X), [a, b, c, e] = m;
  if (d) setTree(d, { ang: 0, wreath: true, trestles: false, poles: [], clock: null, roof: null, storm: X.P.storm, lamps: X.P.lamps, posts: [fx - X.card.l + 140], fog: X.P.fog });
  const x = d ? fx + 10 : X.fx;
  const crate = await carryIn(X, m, x, d ? Math.max(X.right - 70, x + 70) : x + 130, false);
  // handkerchiefs out of the pockets, with the free hand
  pose(X, c, "pocket", -1); pose(X, e, "pocket", -1);
  await $(C.wait(500));
  m.forEach((p) => hold(X, p, "hanky"));
  pose(X, a, "lead", -1); pose(X, b, "tail", -1);
  await $(shake(X, [[a, "lead", "leadA"], [b, "tail", "tailA"], [c, "sobA", "sobB"], [e, "sobA", "sobB"]], 3200));
  for (let i = 0; i < 6; i++) { pose(X, e, i % 2 ? "wringB" : "wringA", -1); await $(shake(X, [[c, "sobA", "sobB"]], 440)); }
  pose(X, e, "look", -1);
  await $(shake(X, [[c, "sobA", "sobB"]], 1600));
  // and on they go with it
  m.forEach((p) => { p.speed = 60; });
  const gaits = [["leadA", "leadB"], ["tailA", "tailB"], ["followA", "followB"], ["followA", "followB"]];
  const out1 = x - X.left;
  await all([
    ...m.map((p, i) => goOff(X, p, p.x - out1, gaits[i])),
    C.move(crate.el, [C.at(crate, crate.x, X.y - CRATE_UP), C.at(crate, crate.x - out1, X.y - CRATE_UP)], (out1 / 60) * 1000),
    X.run.sleep(Math.max(0, (out1 / 60) * 1000 - 500)).then((go) => go && fade(X, crate, 1, 0, 480)),
  ]);
  return true;
}
async function burial(X) {
  const { C, S, P, d, fx, y, run } = X, m = mourners(X), [a, b, c, e] = m;
  if (d) setTree(d, { ang: 0, wreath: true, trestles: false, poles: [], clock: null, roof: null, stage: 0, crate: null, storm: P.storm, lamps: true, posts: [fx - X.card.l - 62], fog: P.fog });
  const x = d ? fx + 14 : X.fx;
  const crate = await carryIn(X, m, x, d ? Math.max(X.right - 70, x + 80) : x + 140, true);
  await $(C.wait(300));
  // set down at the tree's foot
  pose(X, a, "stoop", 1); pose(X, b, "stoop", -1);
  unhold(a, "hanky"); unhold(b, "hanky");
  m.slice(2).forEach((p) => pose(X, p, "sobA", -1));
  await $(C.move(crate.el, [C.at(crate, x, y - CRATE_UP), C.at(crate, x, y)], 700));
  C.place(crate, x, y, 1);
  m.forEach((p) => unhold(p, "hanky"));
  // the heap: a figure over the crate along the bottom of a screen, a part of the tree's decoration on a card
  const hp = S[`heap-${P.heap}`];
  let heap = null, stage = 0;
  if (d) { setTree(d, { crate: x - X.card.l, heapAt: x - X.card.l, heapKind: P.heap }); crate.el.remove(); }
  else { heap = C.actor(hp, "heap"); C.place(heap, x, y + 1, 1); C.pose(heap, 0, 1); }
  const grow = (n) => {
    stage = n;
    if (d) setTree(d, { stage: n });
    else { C.pose(heap, n, 1); heap.el.parentNode.appendChild(heap.el); }
  };
  // two handfuls each: gathered from the ground, let fall on the crate
  const handfuls = async (p, q) => {
    for (let k = 0; k < 2; k++) {
      pose(X, p, "stoop", 1); pose(X, q, "stoop", -1);
      await $(C.wait(450));
      for (const s of [p, q]) hold(X, s, P.snow ? "leavesSnow" : P.wet ? "leavesWet" : "leaves", "leaves");
      pose(X, p, "cup", 1); pose(X, q, "cup", -1);
      await $(C.wait(350));
      pose(X, p, "reach", 1); pose(X, q, "reach", -1);
      await $(C.wait(300));
      diaryMark(X.D, "buried");
      unhold(p, "leaves"); unhold(q, "leaves");
      for (let i = 0; i < 4; i++) for (const s of [p, q]) {
        C.toss(S.leaf, P.snow ? 1 : P.wet ? 2 : 0, { x: s.x + s.d * (12 + i * 2), y: y - 14 + i * 2 }, { x: x + (i - 1.5) * 7 - s.d * 3, y: y - 16 + (i % 2) * 6 }, 8, 450 + i * 60);
      }
      await $(C.wait(550));
      grow(stage + 1);
    }
  };
  pose(X, a, "stand", 1); pose(X, b, "stand", -1);
  await handfuls(a, b);
  // the two steps back and the other two step in
  c.speed = e.speed = a.speed = b.speed = 70;
  await all([go(X, a, x - 66), go(X, b, x + 66), go(X, c, x - 32), go(X, e, x + 32)]);
  await handfuls(c, e);
  // one pats the heap twice
  for (let i = 0; i < 2; i++) { pose(X, e, "reach", -1); await $(C.wait(450)); pose(X, e, "tie", -1); puff(run, x + 6, y - 24, { n: 4, spread: 16, colour: P.snow ? "#eef4fa" : "#d9a441", fixed: !d }); await $(C.wait(450)); }
  pose(X, e, "stand", -1);
  await $(C.wait(300));
  // everybody blows their nose at once, straightens, laughs, waves at the heap
  m.forEach((p) => { p.d = face(p, x); hold(X, p, "hanky"); pose(X, p, "nose"); });
  await $(C.wait(500));
  m.forEach((p) => puff(run, p.x + p.d * 10, y - 38, { n: 5, spread: 14, colour: "#eef4fa", fixed: !d }));
  await $(C.wait(800));
  m.forEach((p) => pose(X, p, "stand"));
  await $(C.wait(500));
  m.forEach((p) => pose(X, p, "laugh"));
  await $(C.wait(700));
  for (let i = 0; i < 6; i++) { m.forEach((p) => pose(X, p, i % 2 ? "waveB" : "waveA")); await $(C.wait(260)); }
  // and off, arm in arm, two and two; the one furthest on still waves
  m.forEach((p) => { unhold(p, "hanky"); p.speed = 55; });
  const order = [a, c, e, b], xs = [x + 30, x + 52, x + 92, x + 114];
  await all(order.map((p, i) => go(X, p, xs[i], ["linkA", "linkB"], "linkA")));
  hold(X, e, "hanky");
  const off = X.right + 30 - xs[0];
  await all(order.map((p, i) => {
    const gait = p === e ? ["waveA", "waveB"] : ["linkA", "linkB"];
    run.later(((off - 40) / p.speed) * 1000, () => run.fx(p.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }));
    return go(X, p, xs[i] + off, gait);
  }));
  if (!d) { await $(C.wait(1500)); await all([fade(X, crate, 1, 0), fade(X, heap, 1, 0)]); }
  return true;
}
// The fair is buried: the heap lies at the tree's foot and nobody dances.
async function heapOnly(X) {
  const { C, S, P, d, fx, y } = X, x = d ? fx + 14 : X.fx;
  if (d) {
    setTree(d, { ang: 0, wreath: true, trestles: false, poles: [], clock: null, roof: null, crate: x - X.card.l, heapAt: x - X.card.l, heapKind: P.heap, stage: 4, storm: P.storm, lamps: P.lamps, posts: [fx - X.card.l - 62], fog: P.fog });
    await $(C.wait(9000));
  } else {
    const heap = C.actor(S[`heap-${P.heap}`], "heap");
    C.pose(heap, 4, 1);
    standIn(X, heap, x, -1);
    await $(C.wait(8000));
    await all([fade(X, heap, 1, 0)]);
  }
  return true;
}
// ---- no card for the tree: two men carry a pole along the bottom of the screen
async function carryPole(X) {
  const { C, S, run } = X, w = innerWidth;
  const a = person(X, "man0", "lad"), b = person(X, "man1", "lad");
  const pole = C.actor(S.pole, "pole");
  const speed = Math.max(55, (w + 200) / 24);
  a.speed = b.speed = speed;
  const x0 = w + 30, x1 = -110;
  C.place(pole, x0 + 33, X.y - 16, -1);
  await all([
    enter(X, a, x0, x1, ["armBa", "armBb"], "armB"),
    enter(X, b, x0 + 66, x1 + 66, ["armFa", "armFb"], "armF"),
    C.move(pole.el, [C.at(pole, x0 + 33, X.y - 16), C.at(pole, x1 + 33, X.y - 16)], ((x0 - x1) / speed) * 1000),
  ]);
  return !!run;
}

// ---- one sequence
async function play(X) {
  const { C, P, D, d } = X;
  const scene = P.opener || P.scene;
  if (!d && (P.cell >= 1) && X.ctx.part === "lead") return carryPole(X);
  switch (scene) {
    case "watch": return watch(X);
    case "tie": return tie(X);
    case "raise-half": return raise(X, true);
    case "raise-up": return raise(X, false);
    case "rest": return rest(X);
    case "admire": return admire(X);
    case "sweep": return sweep(X);
    case "gather": case "ring-slow": case "mon-ring": case "ring":
      // along the bottom the couples dance and pass the flowers; the clock rings once, on Sunday afternoon
      return ringScene(X, d || scene === "ring" ? scene : "mon-ring");
    case "sorrow": return sorrow(X);
    case "burial": return burial(X);
    default: return heapOnly(X);
  }
}
async function kirchweih(run, ctx) {
  if (!(await run.settle(800))) return;
  const S = sprites(), D = diaryOf(run, "kiwDate", {}), P = plan(ctx, D.st);
  const stage = stageFor(run, P), card = stage && stage.card;
  const L = card ? cardLeg(card, -1, 14) : edgeLeg(-1, 40);
  return castPass(run, { legs: card ? [L] : null, speed: 60, cycle: 480 }, async (C) => {
    const y = card ? card.top - (card.cap ? 2 : 0) : L.y;
    const at = card ? stage.at : null, d = card ? stage.d : null;
    const fx = card ? card.l + at.fx : Math.round(innerWidth * 0.5), ox = card ? card.l : 0;
    const ring = card ? ringOn(card.width, at, P.wet) : { cx: fx, rx: 62, pairs: 2, roof: null };
    const X = {
      run, ctx, C, L, P, D, S, d, at, card, y, fx, ox, ring, look: LOOKS.of(ctx),
      left: card ? card.l + 20 : -30, right: card ? card.r - 20 : innerWidth + 30,
      wx0: card ? fx - 34 : -40, wx1: card ? Math.max(card.l + 12, fx - 62) : -70,
    };
    if (card) {
      if (!(await C.wait(350))) return false;
      setTree(d, { snow: P.snow, wind: P.wind, lamps: P.lamps && ctx.part !== "lead" && P.cell > 1, fog: P.fog, storm: false, ring: false, clock: null, roof: P.wet && ctx.part !== "lead" && ["gather", "ring", "ring-slow", "mon-ring"].includes(P.opener || P.scene) ? ring.roof : null, crate: null, stage: 0, poles: [], trestles: P.tree.ang === 90 && ctx.part === "lead", ang: P.tree.ang, wreath: P.tree.wreath, posts: [at.fx - 70, Math.min(card.width - 10, at.fx + 110)] });
    }
    try { await play(X); }
    finally {
      if (d && !d.dead && C.halted) setTree(d, { ring: false, clock: null, crate: null, stage: 0, poles: [] });
    }
    return true;
  });
}

defineSeason({
  id: "kirchweih-de",
  name: "Kirchweih",
  since: "0.3.3",
  version: 2,
  aka: ["Kirta", "Kirwa", "Kerwa", "Kerwe", "Kirmes"],
  cultures: ["germany"],
  date: DATE.nthWeekday(10, 0, 3, 2),
  region: ["Bavaria"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: kirchweih,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a dancing couple", select: '[data-sf-actor="pair"]' },
    decor: { name: "the fair's tree", id: "kiw-tree", min: 1 },
  },
  internals: { ART, KW_PAL, POSE, IX, PAIR, BUNCH_AT, TREE_MIN, TREE_MAX, DRESS, plan, stageOn, ringOn, ringSpot, pushPole, sprites },
});
} // end of the show's own code
}
