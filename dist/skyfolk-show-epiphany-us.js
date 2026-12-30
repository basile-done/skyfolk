// Skyfolk 0.3.5, show file "epiphany-us": built from src/seasons/epiphany-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "epiphany-us";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, KEEP, PAL, STOP, bob, breath, cast, defineSeason, diaryMark, diaryOf, frameHtml, grid, inHand, lazyArt, line, mirror, out, paint, pen, puff, px, rise, setFrame, steadyGlowHtml } = K;
{ // the show's own code
// epiphany-us: Epiphany in Tarpon Springs, 6 January (a dove let fly over the bayou, a wooden cross the boys dive for, and at dusk towels, bread and music on the dock)
//
// Everything plays on the water along the bottom of the screen: a dock at the
// left, small white boats beside it, open water to the right. Nothing of the
// show is on the cards. No clergy, no church, no blessing acted: the cross is
// seen in the air, in its finder's hand and on his knees, and nowhere else.
// No umbrellas: capes with hoods. The clothes, the three boys, the boatman,
// the hours and the weather are the show's own.

// ---- people: one figure, built from a look and a pose. A 26 x 36 grid, the
// feet on the bottom row, the middle between columns 12 and 13.
const EP_PAL = {
  ...PAL,
  s: "#e9ae7e", z: "#c98a60", k: "#241c1a", m: "#a5503f", n: "#ffffff", W: "#f3f1ea", w: "#d9d8d0",
  B: "#a9cdea", b: "#80a8cc", H: "#33221b", h: "#57392a", A: "#7a4a26", Y: "#e8c15a", G: "#b6b6b6", g: "#8f8f8f",
  N: "#2b4068", J: "#1d2d4c", D: "#383c4a", R: "#8d2c36", r: "#6d1f29", T: "#2f9186", t: "#1f6b63",
  V: "#7a4a2e", v: "#5c3520", E: "#857764", e: "#635746", O: "#c9a227", o: "#2a1c1c", c: "#8a5a2c", L: "#c8914f",
  X: "#66753f", x: "#4d5a2e", P: "#e9b8a0", S: "#c3c9d2",
};
const EPW = 26, EPH = 36;
const LOOK = {
  woman: { legH: 9, torsoH: 11, top: "B", shade: "b", skirt: true, hair: "long", hc: "H" },
  curly: { legH: 9, torsoH: 10, top: "W", shade: "w", shorts: true, hair: "curly", hc: "H", boy: true },
  tall: { legH: 11, torsoH: 10, top: "W", shade: "w", shorts: true, hair: "short", hc: "A", boy: true },
  fair: { legH: 9, torsoH: 10, top: "W", shade: "w", shorts: true, hair: "short", hc: "Y", boy: true },
  boatman: { name: "boatman", legH: 10, torsoH: 11, top: "N", shade: "J", pants: "D", hair: "short", hc: "G", cap: true, moustache: true },
  gran: { legH: 8, torsoH: 11, top: "R", shade: "r", skirt: true, hair: "bun", hc: "G" },
  girl: { legH: 6, torsoH: 7, top: "O", shade: "c", skirt: true, hair: "bob", hc: "h" },
  musician: { legH: 10, torsoH: 11, top: "W", shade: "w", vest: "V", pants: "D", hair: "short", hc: "h" },
};
const kindOf = (who) => LOOK[who];
const topRow = (L) => EPH - L.legH - L.torsoH - 8;
const shoulderRow = (L) => EPH - L.legH - L.torsoH;

const put = (g, x, y, c) => { if (y >= 0 && y < g.length && x >= 0 && x < g[0].length) g[y][x] = c; };
const box = (g, x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(g, x, y, c); };
// An arm two pixels thick through the points, the last one the hand.
const armOn = (g, pts, col, skin, short) => {
  const n = pts.length - 1;
  for (let i = 0; i < n; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], len = Math.max(Math.abs(bx - ax), Math.abs(by - ay), 1);
    for (let k = 0; k <= len; k++) {
      const x = Math.round(ax + ((bx - ax) * k) / len), y = Math.round(ay + ((by - ay) * k) / len), c = short && (i + k / len) / n > 0.4 ? "s" : col;
      put(g, x, y, c); put(g, x + 1, y, c); put(g, x, y + 1, i === n - 1 && k === len ? c : "o");
    }
  }
  const [hx, hy] = pts[n];
  box(g, hx, hx + 1, hy, hy + 1, skin);
};
// The head, 8 wide, its top at row ht. face: -1 left, 0, 1 right; up: looking up.
function headOn(g, L, { ht, dx = 0, face = 0, up = false, hood = null, windy = false, snow = false, wet = false }) {
  const x = 9 + dx, hc = L.hc;
  box(g, x + 1, x + 6, ht, ht + 7, "s"); box(g, x, x + 7, ht + 1, ht + 6, "s");
  const ey = ht + (up ? 2 : 4);
  put(g, x + 2 + face, ey, "k"); put(g, x + 5 + face, ey, "k");
  if (L.moustache) { box(g, x + 2 + face, x + 5 + face, ey + 1, ey + 1, "g"); put(g, x + 1 + face, ey + 2, "g"); put(g, x + 6 + face, ey + 2, "g"); put(g, x + 3 + face, ey + 2, "m"); put(g, x + 4 + face, ey + 2, "m"); } else { put(g, x + 3 + face, ey + 2, "m"); put(g, x + 4 + face, ey + 2, "m"); }
  if (hood) {
    box(g, x, x + 7, ht - 1, ht, hood); box(g, x + 1, x + 6, ht - 2, ht - 2, hood);
    box(g, x - 1, x, ht, ht + 8, hood); box(g, x + 7, x + 8, ht, ht + 8, hood);
    if (snow) box(g, x + 1, x + 6, ht - 2, ht - 2, "n");
    return;
  }
  const top = up ? ht : ht + 1;
  // a lock blown out: a to b px from the head's left side, the other way round for -1
  const blow = (a, b, y0, y1) => box(g, windy < 0 ? x + 7 - b : x + a, windy < 0 ? x + 7 - a : x + b, y0, y1, hc);
  box(g, x + 1, x + 6, ht - 1, ht - 1, hc); box(g, x, x + 7, ht, top, hc);
  if (L.hair === "short") { box(g, x, x, ht + 1, ht + 3, hc); box(g, x + 7, x + 7, ht + 1, ht + 3, hc); }
  if (L.hair === "curly") {
    for (let i = -1; i <= 8; i += 2) { put(g, x + i, ht - 1 - (i % 4 === 1 ? 1 : 0), hc); put(g, x + i, ht, hc); }
    box(g, x, x + 7, ht - 2, ht - 2, hc); box(g, x - 1, x, ht, ht + 3, hc); box(g, x + 7, x + 8, ht, ht + 3, hc);
    put(g, x - 2, ht + 1, hc); put(g, x + 9, ht + 1, hc); put(g, x + 2, ht - 3, hc); put(g, x + 5, ht - 3, hc); put(g, x + 2, ht + 1, hc); put(g, x + 5, ht + 1, hc);
  }
  if (L.hair === "long") {
    box(g, x - 1, x, ht + 1, ht + 11, hc); box(g, x + 7, x + 8, ht + 1, ht + 11, hc);
    if (windy) for (let i = 0; i < 9; i++) blow(8, 13 - (i % 3), ht + 2 + i, ht + 2 + i);
  }
  if (L.hair === "bob") {
    box(g, x - 1, x, ht + 1, ht + 7, hc); box(g, x + 7, x + 8, ht + 1, ht + 7, hc);
    if (windy) { blow(8, 12, ht + 3, ht + 4); blow(8, 11, ht + 6, ht + 6); }
  }
  if (L.hair === "bun") { box(g, x + 2, x + 5, ht - 3, ht - 2, hc); box(g, x, x, ht + 1, ht + 4, hc); box(g, x + 7, x + 7, ht + 1, ht + 4, hc); }
  if (windy && (L.hair === "short" || L.hair === "curly" || L.hair === "bun")) { blow(8, 11, ht - 1, ht - 1); blow(8, 10, ht + 1, ht + 1); }
  if (L.cap) { box(g, x, x + 7, ht - 1, ht + 1, "E"); box(g, x + 1, x + 6, ht - 2, ht - 2, "E"); box(g, x + 4 + face * 3, x + 9 + face * 3, ht + 1, ht + 1, "e"); }
  if (wet) { put(g, x + 1, top + 1, hc); put(g, x + 4, top + 1, hc); put(g, x + 6, top + 1, hc); put(g, x + 2, ht - 1, "g"); put(g, x + 6, ht, "g"); put(g, x - 1, ht + 4, "g"); put(g, x + 8, ht + 5, "g"); }
  if (snow) { const y = L.hair === "curly" ? ht - 3 : L.hair === "bun" ? ht - 4 : L.cap ? ht - 3 : ht - 2; box(g, x + 1, x + 6, y, y, "n"); put(g, x + 2, y - 1, "n"); put(g, x + 3, y - 1, "n"); }
}
// pose: { legs: "stand"|"a"|"b"|"sit"|"bent", l, r: hand [x, y] from the
// shoulder row, or [elbow, hand], x from the grid's middle; face, up, dx (head),
// lean, cross: "high"|"knees", prop(g, sy) }. o: the weather's dress.
function person(who, pose = {}, o = {}) {
  const L = LOOK[who], g = grid(EPW, EPH), [P] = pen(g);
  const cape = o.cape && !L.boy, shirt = o.shirt && who === "boatman";
  const top = shirt ? "S" : L.top, shade = shirt ? "g" : L.shade;
  const bent = pose.legs === "bent", sit = pose.legs === "sit";
  const lean = bent ? 3 : pose.lean || 0;
  const drop = sit ? (pose.dangle || L.legH) - L.legH : 0;
  const sy = shoulderRow(L) - drop + (bent ? 2 : 0), hip = EPH - L.legH - drop, wind = o.windy;
  // legs
  if (sit) {
    const n = (pose.dangle || L.legH) - 1, cloth = L.shorts ? "D" : L.pants || top;
    box(g, 6, 19, hip, hip + 2, cloth); box(g, 6, 19, hip + 2, hip + 2, L.shorts ? "o" : L.pants ? "o" : shade);
    for (const x of [7, 15]) {
      const leg = L.pants || "s";
      box(g, x, x + 3, hip + 3, hip + 3, cloth);
      box(g, x, x + 2, hip + 4, hip + n - 1, leg);
      box(g, x - 1, x + 3, hip + n, hip + n, L.shorts || pose.bare ? "s" : "v");
      box(g, x, x + 3, hip + 1, hip + 1, L.shorts ? "N" : L.pants ? "g" : shade); // the knees, towards us
    }
  } else {
    const off = pose.legs === "a" ? [-2, 2] : pose.legs === "b" ? [1, -1] : [0, 0];
    [9, 14].forEach((x0, i) => {
      for (let y = hip; y < EPH; y++) {
        const x = x0 + Math.round((off[i] * (y - hip)) / (L.legH - 1)), foot = y === EPH - 1;
        let c = L.shorts ? (y < hip + 5 ? "D" : "s") : L.pants || "s";
        if (foot) c = L.shorts ? "s" : "v";
        box(g, x - (foot && i === 0 ? 1 : 0), x + 2 + (foot && i === 1 ? 1 : 0), y, y, c);
      }
    });
    if (L.shorts) box(g, 9, 16, hip, hip + 1, "D");
  }
  // body
  const bodyEnd = sit ? hip + 1 : hip;
  for (let y = sy; y < bodyEnd; y++) {
    const k = (y - sy) / Math.max(1, bodyEnd - sy - 1), d = Math.round(lean * (1 - k));
    box(g, 8 + d, 17 + d, y, y, top);
    put(g, 17 + d, y, shade); put(g, 16 + d, y, shade);
    if (L.vest && !cape) { box(g, 8 + d, 10 + d, y, y, L.vest); box(g, 15 + d, 17 + d, y, y, L.vest); }
  }
  if (L.skirt && !sit) {
    const end = who === "woman" ? EPH - 3 : who === "girl" ? EPH - 4 : EPH - 4, from = sy + L.torsoH - 3;
    for (let y = from; y <= end; y++) {
      const k = (y - from) / Math.max(1, end - from), w = Math.round(2 * k), s = wind ? Math.round(5 * k) : 0;
      // (13 and 12 are the body's two middle columns: -1 mirrors about them)
      const col = (c) => (wind < 0 ? 25 - c : c), a = col(8 - w + Math.round(s / 3)), b = col(17 + w + s);
      box(g, Math.min(a, b), Math.max(a, b), y, y, top); put(g, b, y, shade); put(g, col(13 + Math.round(s / 2)), y, shade);
    }
    box(g, 8, 17, from, from, shade);
  }
  if (cape) {
    const c = "X", end = sit ? hip : Math.min(EPH - 4, sy + L.torsoH + 3);
    for (let y = sy; y <= end; y++) {
      const k = (y - sy) / Math.max(1, end - sy), w = Math.round(3 * k), s = wind ? Math.round(4 * k) : 0;
      box(g, 8 - w, 17 + w + s, y, y, c); put(g, 13, y, "x"); put(g, 17 + w + s, y, "x");
    }
  }
  const ht = topRow(L) - drop + (bent ? 4 : 0);
  headOn(g, L, { ht, dx: (pose.dx || 0) + lean, face: pose.face || 0, up: pose.up, hood: cape ? "X" : null, windy: wind, snow: o.snow, wet: o.wet });
  if (L.hair === "long" && !cape) { box(g, 8, 9, sy, sy + 3, L.hc); box(g, 16, 17, sy, sy + 3, L.hc); }
  // arms
  const col = cape ? "X" : shirt ? "S" : L.vest ? "W" : top, sleeve = col === "W" ? "w" : col === "X" ? "x" : col === "N" ? "J" : col === "S" ? "g" : col === "B" ? "b" : col === "R" ? "r" : col === "O" ? "c" : col;
  const armPts = (spec, side) => {
    const sx = (side < 0 ? 8 : 16) + lean, list = typeof spec[0] === "number" ? [spec] : spec;
    return [[sx, sy + 1], ...list.map(([x, y]) => [13 + x - (side < 0 ? 1 : 0), sy + y])];
  };
  if (pose.prop) pose.prop(g, sy, "back");
  const short = !cape && (L.boy || who === "girl" || shirt);
  armOn(g, armPts(pose.l || [-7, 9], -1), sleeve, "s", short);
  armOn(g, armPts(pose.r || [6, 9], 1), sleeve, "s", short);
  if (pose.prop) pose.prop(g, sy, "front");
  return out(g);
}

// ---- things
const CROSS = [...Array(3).fill("...cc..."), "cccccccc", "cccccccc", ...Array(7).fill("...cc...")];
const stampAt = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") put(g, x + i, y + j, c); }));
// An outlined thing drawn onto a figure, so that it stands out on its shirt.
const stampRing = (g, rows, x, y) => {
  rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put(g, x + i + a, y + j + b, "o"); }));
  stampAt(g, rows, x, y);
};
const crossKnees = (g, sy, layer) => { if (layer === "front") { stampRing(g, CROSS, 9, sy + 4); box(g, 10, 11, sy + 10, sy + 11, "s"); box(g, 14, 15, sy + 10, sy + 11, "s"); } };
// The stringed instrument: a round belly, a neck up to the other hand.
// The hands lie over it: the strumming one on the belly, the other on the neck.
const luteHands = (strum, fret) => (g, sy, layer) => {
  if (layer !== "front") return;
  for (let i = 0; i < 9; i++) { put(g, 14 + i, sy + 6 - Math.round(i * 0.55), "v"); put(g, 14 + i, sy + 7 - Math.round(i * 0.55), "v"); }
  box(g, 7, 13, sy + 5, sy + 10, "L"); box(g, 8, 12, sy + 4, sy + 11, "L"); box(g, 9, 10, sy + 7, sy + 8, "v");
  box(g, 22, 23, sy, sy + 2, "c");
  if (strum !== null) stampRing(g, ["ss", "ss"], 12, sy + strum);
  stampRing(g, ["ss", "ss"], fret, sy + 5 - Math.round((fret - 14) * 0.55));
};
const luteOn = luteHands(7, 19);
const luteEat = luteHands(null, 19); // the other hand is up with the bread

// ---- the sheets: [name, pose] per person, the same order for every dress.
const DOWN = {};
const walk = (p) => [["w0", { ...p, legs: "a", face: 1 }], ["w1", { ...p, legs: "stand", face: 1 }], ["w2", { ...p, legs: "b", face: 1 }], ["w3", { ...p, legs: "stand", face: 1 }]];
const CHEST = { l: [[-6, 6], [-3, 4]], r: [[5, 6], [2, 4]] };
// her two hands at the two ends of the tray
const TRAY = { l: [[-9, 3], [-10, 6]], r: [[8, 3], [9, 6]] };
const POSES = {
  woman: [
    ["stand", DOWN], ["chest", CHEST], ...walk(CHEST),
    ["mid", { l: [[-7, 1], [-4, -5]], r: [[6, 1], [3, -5]], up: true }],
    ["high", { l: [[-8, -5], [-4, -13]], r: [[7, -5], [3, -13]], up: true }],
    ["open", { l: [[-8, -5], [-6, -12]], r: [[7, -5], [5, -12]], up: true }],
    ["look", { r: [[8, -1], [5, -8]], up: true, face: 1, dx: 1 }],
  ],
  boy: [
    ["stand", DOWN], ["ready", { legs: "bent", l: [[-9, 5], [-11, 8]], r: [[2, 6], [0, 9]], up: true, face: 1 }],
    ["up", { up: true, face: 1, dx: 1, r: [[10, -3], [6, -8]] }],
    ["sit", { legs: "sit", l: [[-6, 6], [-5, 10]], r: [[5, 6], [4, 10]] }],
    ["take", { legs: "sit", l: [[-6, 6], [-5, 10]], r: [[8, -2], [6, -10]], up: true, face: 1 }],
    ["eat", { legs: "sit", l: [[-6, 6], [-5, 10]], r: [[9, 4], [3, 1]] }],
    ["takeL", { legs: "sit", l: [[-8, -2], [-6, -10]], r: [[5, 6], [4, 10]], up: true, face: -1 }],
    ["eatL", { legs: "sit", l: [[-9, 4], [-3, 1]], r: [[5, 6], [4, 10]] }],
    ["bringL", { legs: "sit", l: [[-10, 0], [-7, -3]], r: [[5, 6], [4, 10]] }],
    ["sitcross", { legs: "sit", l: [[-7, 7], [-3, 10]], r: [[6, 7], [1, 10]], prop: crossKnees }],
  ],
  boatman: [
    ["stand", DOWN], ...walk(DOWN), ["carry", { r: [[7, 6], [10, 4]], face: 1 }], ...walk({ r: [[7, 6], [10, 4]] }).map(([n, p]) => [`c${n}`, p]),
    ["hang1", { r: [[9, 2], [11, 0]], face: 1 }], ["hang2", { r: [[9, 0], [11, -5]], up: true, face: 1 }],
    ["hang", { r: [[9, -1], [10, -9]], up: true, face: 1 }],
    ["down1", { r: [[9, 1], [6, -5]], face: 1 }], ["down2", { r: [[5, 5], [0, 1]] }], ["down3", { l: [[-6, 5], [-11, 2]], r: [[1, 7], [-6, 2]], face: -1 }],
    ["make0", { l: [[-9, 6], [-12, 9]], r: [[-1, 9], [-10, 9]], face: -1, lean: -2 }], ["make1", { l: [[-9, 7], [-11, 11]], r: [[-1, 8], [-8, 9]], face: -1, lean: -2 }],
    ["wring0", { l: [[-6, 5], [-13, 3]], r: [[-1, 7], [-10, 3]], face: -1 }],
    ["wring1", { l: [[-7, 4], [-13, 1]], r: [[-2, 8], [-10, 5]], face: -1, dx: -1 }],
    ["give", { l: [[-10, 3], [-15, 4]], r: [[-2, 8], [-12, 5]], face: -1, lean: -2 }],
    ["sit", { legs: "sit", dangle: 8, l: [[-9, 6], [-10, 11]], r: [[8, 6], [9, 11]] }], ["lookR", { legs: "sit", dangle: 8, face: 1, dx: 3, l: [[-5, 7], [-1, 9]], r: [[9, 4], [10, 6]] }],
    ["lookL", { legs: "sit", dangle: 8, face: -1, dx: -3, l: [[-10, 4], [-11, 6]], r: [[4, 7], [0, 9]] }],
    ["tie", { r: [[9, 4], [12, 2]], l: [[-1, 7], [7, 5]], face: 1, lean: 2 }],
    ["laugh", { l: [[-9, 3], [-7, 7]], r: [[8, 3], [6, 7]], up: true }],
  ],
  gran: [
    ["stand", DOWN], ...walk({ l: [[-6, 6], [1, 5]], r: [[7, 6], [8, 4]] }).map(([n, p]) => [`c${n}`, p]),
    ["carry", { l: [[-6, 6], [1, 5]], r: [[7, 6], [8, 4]], face: 1 }],
    ["lay", { l: [[-10, 4], [-11, 9]], r: [[9, 4], [10, 9]] }],
    ["offer", TRAY],
    ...walk(TRAY).map(([n, p]) => [`t${n.slice(1)}`, p]),
    ...walk(DOWN),
  ],
  girl: [
    ["stand", DOWN], ["hands", { r: [[8, 3], [11, 2]], l: [[-2, 5], [8, 3]], face: 1 }],
    ["lift", { r: [[9, 3], [8, -1]], l: [[-4, 4], [3, 2]], face: 1 }],
    ["cheek", { r: [[9, 3], [4, -3]], l: [[-6, 3], [-2, 0]], face: 1, dx: 1 }],
    ["sit", { legs: "sit", dangle: 11, bare: true }],
    ["sithands", { legs: "sit", dangle: 11, bare: true, r: [[8, 3], [11, 2]], l: [[-2, 5], [8, 3]], face: 1 }],
    ["sitlift", { legs: "sit", dangle: 11, bare: true, r: [[9, 3], [8, -1]], l: [[-4, 4], [3, 2]], face: 1 }],
    ["sitcheek", { legs: "sit", dangle: 11, bare: true, r: [[9, 3], [4, -3]], l: [[-6, 3], [-2, 0]], face: 1, dx: 1 }],
    ["take", { r: [[8, -2], [8, -9]], up: true, face: 1 }],
    ["eat", { r: [[7, 3], [2, 0]] }], ["bring", { r: [[9, 1], [7, -3]] }],
    ...walk(DOWN),
  ],
  musician: [
    ["play0", { l: [[-7, 5], [-2, 5]], r: [[7, 4], [8, 1]], prop: luteHands(3, 17) }],
    ["play1", { l: [[-7, 5], [-2, 9]], r: [[7, 4], [8, 1]], prop: luteHands(10, 21), dx: 1 }],
    ["rest", { l: [[-7, 6], [-4, 8]], r: [[7, 4], [8, 1]], prop: luteOn }],
    ["take", { l: [[-9, -3], [-11, -8]], r: [[7, 4], [8, 1]], prop: luteEat, up: true }],
    ["eat", { l: [[-8, 3], [-3, 0]], r: [[7, 4], [8, 1]], prop: luteEat }],
    ["bring", { l: [[-10, 0], [-8, -4]], r: [[7, 4], [8, 1]], prop: luteEat }],
    ...walk({ l: [[-7, 6], [-4, 8]], r: [[7, 4], [8, 1]], prop: luteOn }),
  ],
};
const posesOf = (who) => POSES[LOOK[who].boy ? "boy" : who];
const poseIx = (who, name) => posesOf(who).findIndex((p) => p[0] === name);
const sheetOf = (who, o) => posesOf(who).map(([, p]) => person(who, p, o));

// The dance: the grandmother and the girl, hand in hand, two steps.
const DANCE_W = 40;
function danceFrame(i, o) {
  const g = grid(DANCE_W, EPH), gl = LOOK.gran, kl = LOOK.girl;
  const meetY = shoulderRow(kl) - 2 - i * 2;
  const gran = person("gran", { legs: i ? "a" : "stand", r: [[8, 6], [8, meetY - shoulderRow(gl)]], l: [[-7, 5], [-6, 8 - i * 4]], face: 1, dx: i ? 1 : -1 }, o);
  const girl = person("girl", { legs: i ? "b" : "a", l: [[-8, 0], [-6, meetY - shoulderRow(kl)]], r: [[8, 2], [8, i ? -4 : 3]], face: -1, up: !i, dx: i ? -1 : 1 }, o);
  stampAt(g, gran, 0, -i);
  stampAt(g, girl, 14, i ? -2 : 0);
  return out(g);
}

// The dove: folded in two hands, wings up, wings down.
const DOVE = [
  [".............", ".............", ".............", ".......nn....", "......nnkny..", "..nnnnnnnn...", "nnnnSSSnnn...", "..nnSSSnn....", ".....nn......"],
  ["...nn..nn....", "...nnn.nnn...", "....nnnnnn...", ".....nnnnnn..", "......nnnkny.", "nn..nnnnnnn..", "nnnnnnnnnn...", "..nnnnnnn....", "............."],
  [".............", "......nnn....", "......nnnkny.", "nnn.nnnnnnn..", "nnnnnnnnnn...", "..nnnSSnn....", "....nSSSn....", "....nSSn.....", "....nn......."],
];
const SPONGE = [".LLLL.", "LLcLLL", "LcLLcL", "LLLcLL", ".LcLL."];
const FISH = [["S.....SSS..", "SS..SSSSSS.", ".SSSSSSSkS.", "SS..SSSSSS.", "S.....SSS.."]];
const LOAF = ["..LLLL..", ".LLcLLL.", "LLcLLcLL", "LLLLLLLL", ".cccccc."];
// bitten from its right side, once and twice
const LOAF_BITES = [LOAF, ["..LLL...", ".LLcL...", "LLcLLc..", "LLLLLLL.", ".cccccc."], ["..LL....", ".LLc....", "LLcL....", "LLLLL...", ".cccc..."]];
const TOWELS = { a: ["#e9a56b", "#c9824b"], b: ["#8fc0a4", "#6c9d83"], c: ["#d9c27a", "#b59e58"] };
// A towel round sitting shoulders: from the shoulder to the knee, open in front.
function towelRows(c, d, wind) {
  // (wider by the same on both sides, so that its middle stays)
  const m = 4, g = grid(26 + 2 * m, 18);
  for (let y = 0; y < 17; y++) {
    const w = y < 1 ? 0 : Math.min(2, Math.floor(y / 4)), s = wind ? Math.floor(y / 2) : 0;
    box(g, m + 5 - w + (y === 0 ? 1 : 0), m + (y < 2 ? 9 : 8), y, y, c);
    box(g, m + (y < 2 ? 16 : 17), m + 20 + w + s - (y === 0 ? 1 : 0), y, y, c);
    put(g, m + 6 - w, y, d); put(g, m + 19 + w + s, y, d);
  }
  box(g, m + 9, m + 16, 0, 0, c); box(g, m + 5, m + 8, 13, 13, d); box(g, m + 17, m + 20, 13, 13, d);
  return out(g);
}
const NOTE = ["...kk", "...kk", "...k.", "...k.", ".kkk.", "kkkk.", ".kk.."];
const PUFF = ["..xxx..", ".xhhhx.", "xhhhhhx", ".xhhhx.", "..xxx.."];
const EP_ART_PAL = { ...EP_PAL, x: "#6c86a8", h: "#eef5fc", L: "#c8914f", c: "#8a5a2c" };

// Swimmers: head, shoulders and arms, a foam line at the water. 30 x 30, the
// water's line on the bottom row.
const SW = 30, SH = 32;
function swimmer(who, pose) {
  const L = LOOK[who], g = grid(SW, SH), hc = L.hc;
  const head = grid(EPW, EPH), ht = 12;
  headOn(head, L, { ht, dx: pose.dx || 0, face: pose.face || 0, up: pose.up, wet: true });
  const sy = SH - 8;
  box(g, 10, 19, sy, SH - 2, "W"); box(g, 18, 19, sy, SH - 2, "w");
  head.forEach((r, y) => r.forEach((c, x) => { if (c !== ".") put(g, x + 2, y - ht + sy - 8 + (pose.low || 0), c); }));
  const arm = (pts) => armOn(g, pts, "W", "s", true);
  if (pose.l) arm([[10, sy + 1], ...pose.l.map(([x, y]) => [x, sy + y])]);
  else arm([[10, sy + 1], [6, sy + 4], [4, sy + 6]]);
  if (pose.r) arm([[18, sy + 1], ...pose.r.map(([x, y]) => [x, sy + y])]);
  else arm([[18, sy + 1], [22, sy + 4], [24, sy + 6]]);
  // (no ring of its own: paint outlines it once, so its corners stay open)
  if (pose.cross !== undefined) { stampAt(g, CROSS, 21, pose.cross); box(g, 24, 25, pose.cross + 9, pose.cross + 10, "s"); }
  for (let x = 1; x < SW - 1; x++) { if (x % 5 !== 0) put(g, x, SH - 1, "n"); if (x % 4 < 2 && (x < 9 || x > 20)) put(g, x, SH - 2, "g"); }
  return out(g);
}
const SWIM_POSES = [
  ["up", {}], ["shakeL", { dx: -3, face: -1 }], ["shakeR", { dx: 3, face: 1 }],
  ["cross", { r: [[22, -5], [23, -12]], l: [[9, 4], [9, 6]], cross: 1, face: 0 }],
  ["crossLow", { r: [[23, 3], [23, -2]], l: [[9, 4], [9, 6]], cross: 13, face: 0 }],
  ["crossMid", { r: [[24, -1], [23, -7]], l: [[9, 4], [9, 6]], cross: 7, face: 0 }],
  ["reachR", { r: [[22, 0], [27, -1]], face: 1 }], ["reachL", { l: [[6, 0], [0, -1]], face: -1 }],
  ["reachBoth", { l: [[17, 4], [24, 1]], r: [[22, 0], [27, -2]], face: 1 }],
  ["swim0", { l: [[5, 2], [1, 3]], r: [[24, 4], [26, 6]], face: 1 }], ["swim1", { l: [[5, 4], [3, 6]], r: [[23, 1], [27, 2]], face: 1 }],
];
const swimIx = (name) => SWIM_POSES.findIndex((p) => p[0] === name);
// A diver, stretched out, hands first (to the right).
function diverRows(who) {
  const L = LOOK[who], g = grid(34, 11);
  box(g, 0, 1, 4, 7, "s"); box(g, 2, 6, 5, 7, "s"); box(g, 7, 12, 4, 7, "D"); box(g, 13, 20, 3, 8, "W"); box(g, 13, 20, 8, 8, "w");
  box(g, 21, 26, 2, 7, "s"); box(g, 21, 24, 1, 2, L.hc); box(g, 20, 22, 2, 4, L.hc); if (L.hair === "curly") box(g, 20, 25, 0, 1, L.hc);
  put(g, 25, 4, "k"); put(g, 25, 6, "m");
  box(g, 20, 29, 8, 9, "s"); box(g, 27, 33, 7, 8, "s");
  return out(g);
}

// ---- the stage's scenery
// A boat, L art px long, 11 high: rim, white planks, a blue stripe.
function hullRows(L, snow) {
  const g = grid(L, 12);
  for (let y = 0; y < 11; y++) {
    const inset = y < 5 ? 0 : Math.round(((y - 4) * (y - 4)) / 3), far = y < 5 ? 0 : Math.round(((y - 4) * (y - 4)) / 4);
    box(g, inset, L - 1 - far, y, y, y === 0 ? "c" : y === 5 || y === 6 ? "u" : y >= 9 ? "w" : "W");
  }
  put(g, L - 1, 0, "."); box(g, 0, 1, 0, 0, "c");
  if (snow) { box(g, 1, L - 3, 0, 0, "n"); for (let x = 3; x < L - 5; x += 7) box(g, x, x + 3, 1, 1, "n"); }
  return out(g);
}
const DOCK_PLANK = (snow) => (snow ? ["nnnnnnnn", "nnnnnnnn", "GGGgGGGg", "gggggggg"] : ["SSSgSSSg", "GGGgGGGg", "GGGgGGGg", "gggggggg"]);
const WATER_ROWS = (i) => Array.from({ length: 17 }, (_, y) => Array.from({ length: 32 }, (_, x) => {
  if (y === 0) return (x + i * 4) % 16 < 9 ? "v" : "q";
  if ((y === 3 && (x + i * 3) % 32 < 7) || (y === 8 && (x + 17 + i * 5) % 32 < 9) || (y === 13 && (x + 9 + i * 2) % 32 < 6)) return "v";
  return y > 10 ? "p" : "q";
}).join(""));
const WATER_PAL = { ...PAL, q: "#3d8f95", p: "#2f7884", v: "#86c6c0" };

const ART = {
  dove: { frames: DOVE, pal: EP_PAL, ring: true },
  sponge: { frames: [SPONGE], pal: EP_ART_PAL },
  fish: { frames: FISH, pal: EP_PAL },
  cross: { frames: [CROSS], pal: EP_PAL },
  loaf: { frames: LOAF_BITES, pal: EP_ART_PAL },
  note: { frames: [NOTE], ring: false },
  puff: { frames: [PUFF], pal: EP_ART_PAL, ring: false },
  water: { frames: [WATER_ROWS(0), WATER_ROWS(1)], pal: WATER_PAL, ring: false },
  plank: { frames: [DOCK_PLANK(false), DOCK_PLANK(true)], pal: EP_PAL, ring: false },
  diverCurly: { frames: [diverRows("curly")], pal: EP_PAL },
  diverTall: { frames: [diverRows("tall")], pal: EP_PAL },
  diverFair: { frames: [diverRows("fair")], pal: EP_PAL },
};
const sprites = lazyArt(ART);
const HULLS = { wide: hullRows(80, false), wideSnow: hullRows(80, true), narrow: hullRows(70, false), narrowSnow: hullRows(70, true) };
const HULL_ART = Object.fromEntries(Object.entries(HULLS).map(([k, f]) => [`hull${k}`, { frames: [f], pal: EP_PAL }]));
const hulls = lazyArt(HULL_ART);
const TOWEL_ART = Object.fromEntries(Object.entries(TOWELS).flatMap(([k, [c, d]]) => [false, true].map((w) => [`towel${k}${w ? "W" : ""}`, { frames: [towelRows("C", "F", w)], pal: { ...EP_PAL, C: c, F: d } }])));
const towels = lazyArt(TOWEL_ART);
const SWIM_ART = Object.fromEntries(["curly", "tall", "fair"].map((w) => [`swim_${w}`, { frames: SWIM_POSES.map(([, p]) => swimmer(w, p)), pal: EP_PAL }]));
const swimmers = lazyArt(SWIM_ART);
// The people's sheets, painted when first needed, one per person and dress.
const DRESS = { dry: {}, rain: { cape: true }, wind: { windy: true }, snow: { snow: true }, hot: { shirt: true }, wet: { wet: true }, wetsnow: { wet: true, snow: true }, wetwind: { wet: true, windy: true }, wetrain: { wet: true }, windsnow: { windy: true, snow: true } };
// a figure walking or looking left is a mirror picture: its wind is drawn the
// other way round, so that it still blows to the right like everybody's
for (const [d, o] of Object.entries(DRESS)) if (o.windy) DRESS[`${d}_lee`] = { ...o, windy: -1 };
const PEOPLE_ART = Object.fromEntries(Object.keys(LOOK).flatMap((w) => Object.keys(DRESS).map((d) => [`${w}_${d}`, lazyArt({ p: { frames: sheetOf(w, DRESS[d]), pal: EP_PAL } })])));
const danceArt = Object.fromEntries(["dry", "rain", "wind", "snow"].map((d) => [d, lazyArt({ p: { frames: [danceFrame(0, DRESS[d]), danceFrame(1, DRESS[d])], pal: EP_PAL } })]));
const sheet = (who, dress) => PEOPLE_ART[`${who}_${dress}`]().p;

// ---- the plan
const lookOf = (ctx) => {
  const rain = ctx.family === "rain" || ctx.family === "storm", freezing = ctx.band === "freezing";
  return {
    rain, storm: ctx.family === "storm", wind: ctx.condition === "windy" || ctx.condition === "windy-variant",
    snow: !rain && (ctx.family === "snow" || freezing), freezing, fog: ctx.family === "fog", hot: ctx.band === "hot",
    night: ctx.phase === "night" || ctx.phase === "dusk",
  };
};
// The sequences of a part of the day, in their order.
function sceneOf(ctx) {
  if (ctx.phase === "night") return ["still"];
  if (ctx.phase === "dawn") return ["boats"];
  if (ctx.phase === "dusk") return ["docks"];
  return ctx.family === "storm" ? ["boats"] : ["dove", "dive"];
}
// The next one: the first, then in turn (`last` is what the date saw last).
const nextScene = (ctx, last) => { const list = sceneOf(ctx); return list[(list.indexOf(last) + 1) % list.length]; };
// The dress a person wears: the upper row of the weather wins.
function dressOf(who, P, wet) {
  const boy = LOOK[who].boy;
  if (boy) return wet ? (P.snow ? "wetsnow" : P.wind ? "wetwind" : "wet") : P.rain ? "dry" : P.snow ? "snow" : P.wind ? "wind" : "dry";
  if (P.rain) return "rain";
  if (P.snow) return P.wind ? "windsnow" : "snow";
  if (P.wind) return "wind";
  return P.hot ? "hot" : "dry";
}
// Where everything stands, for a screen w px wide. y is up from the bottom.
const DECK = 48, WATER = 34, RIM = 48, FLOOR = 38;
function layoutOf(w) {
  const narrow = w < 500, roomy = w >= 740;
  const dock = narrow ? Math.min(196, w - 186) : roomy ? 286 : 210, len = narrow ? 140 : 160;
  const boatA = dock + (narrow ? 8 : 6), boatB = narrow ? null : boatA + len + (roomy ? 20 : 4);
  const boats = narrow ? [boatA] : [boatA, boatB];
  const mast = Math.round(len * 0.6);
  const boys = narrow
    ? [["fair", boatA + 30], ["curly", boatA + len - 22]]
    : [["fair", boatA + len - 30], ["tall", boatB + 40], ["curly", boatB + len - 26]];
  const find = narrow ? Math.min(w - 34, boatA + len + 30) : Math.min(w - 50, boatB + len + 44);
  const others = narrow ? [find - 34] : [find - 36, find + 36];
  const heads = narrow ? [boatA + 70] : [find - 92, find + 58 < w - 20 ? find + 58 : find - 50];
  return { w, narrow, roomy, dock, len, boatA, boatB, boats, mast, boys, find, others, heads };
}

// The dove's flight from (x0, y0): a bow over the cards and out at the right
// side, never above top. In wind it swings out to the left first and goes far
// higher; in fog it is lower and quicker. y is up from the bottom.
function doveBow(x0, y0, top, w, wind, fog) {
  const h = (top - y0) * (fog ? 0.6 : 1), room = w - x0;
  const P = wind
    ? [[x0, y0], [-0.25 * w, y0 + 0.7 * h], [0.55 * w, y0 + 1.22 * h], [w + 40, y0 + 0.55 * h]]
    : [[x0, y0], [x0 + 0.05 * room, y0 + 0.5 * h], [x0 + 0.4 * room, y0 + 0.82 * h], [w + 40, y0 + 0.42 * h]];
  return Array.from({ length: 25 }, (_, i) => {
    const t = i / 24, k = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3];
    const at1 = (c) => k.reduce((sum, f, j) => sum + f * P[j][c], 0);
    return [at1(0), at1(1)];
  });
}

// ---- the stage: one fixed box along the bottom edge; all in it stands on it.
// z: water 1, rings 2, boats' masts 3, dock 4, people 5, hulls 6, front 7+.
const el = (parent, css, html = "") => {
  const d = document.createElement("div");
  d.style.cssText = `position:absolute;${css}`;
  if (html) d.innerHTML = html;
  parent.appendChild(d);
  return d;
};
const at = (parent, x, y, w, h, z = 1, extra = "") => el(parent, `left:${Math.round(x)}px;bottom:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;z-index:${z};${extra}`);
const tiled = (parent, sp, f, x, y, w, z, extra = "") => at(parent, x, y, w, sp.h, z, `background:url(${sp.url}) repeat-x ${-f * sp.w}px 0/${sp.w * sp.n}px ${sp.h}px;image-rendering:pixelated;${extra}`);
// One frame of a sheet as a tile of its own (the water, the planks).
const frameUrl = (sp, f) => paint([sp.from.frames[f]], sp.from.k, sp.from.ring, sp.from.pal);
function rect(parent, x, y, w, h, color, z, extra = "") { return at(parent, x, y, w, h, z, `background:${color};${extra}`); }

function buildStage(run, P, G, key) {
  const root = el(run.stage, "left:0;bottom:0;width:100%;height:0");
  root.dataset.sfFixed = "";
  root.dataset.epStage = key;
  const S = sprites(), H = hulls(), w = G.w;
  // the water: a band of blue-green with a few light lines, rolling slowly
  const water = at(root, 0, 0, w, WATER, 1, "overflow:hidden");
  water.dataset.ep = "water";
  const ws = frameUrl(S.water, 0);
  const wave = at(water, 0, 0, w + ws.w, WATER, 1, `background:url(${ws.url}) repeat-x 0 0/${ws.w}px ${ws.h}px;image-rendering:pixelated`);
  run.fx(wave, [{ transform: "translateX(0px)" }, { transform: `translateX(${-ws.w}px)` }], { duration: P.wind || P.storm ? 1800 : 5200, iterations: Infinity });
  if (P.wind || P.storm) {
    for (let x = 6, i = 0; x < w; x += 26, i++) {
      const s = at(root, x, P.storm ? WATER - 7 : WATER - 2, P.storm ? 22 : 14, P.storm ? 13 : 3, 2, P.storm ? "background:#3d8f95;border-top:3px solid #dff1ee;border-radius:50% 50% 0 0/100% 100% 0 0" : "background:#dff1ee;opacity:.8;border-radius:2px");
      s.dataset.ep = P.storm ? "wave" : "ripple";
      run.fx(s, [{ transform: "translate(0px,0px)" }, { transform: `translate(${P.storm ? 12 : 8}px,${P.storm ? -3 : 0}px)` }, { transform: "translate(0px,0px)" }], { duration: 1100 + (i % 3) * 200, iterations: Infinity });
    }
  }
  if (P.rain) {
    for (let i = 0; i < Math.round(w / 14); i++) {
      const r = at(root, (i * 67) % (w - 14), 4 + ((i * 23) % (WATER - 12)), 14, 6, 2, "border:2px solid #d5ece9;border-radius:50%;opacity:0");
      r.dataset.ep = "ring";
      run.fx(r, [{ transform: "scale(.2)", opacity: 1 }, { transform: "scale(1.2)", opacity: 0 }], { duration: 900, delay: (i % 9) * 100, iterations: Infinity });
    }
  }
  // the boats: a rope to the dock, a mast without a sail, the sponges' line
  G.boats.forEach((x, i) => {
    const b = at(root, x, 0, G.len, 122, 3, P.fog ? "opacity:.45" : "");
    b.dataset.ep = "boat";
    rect(b, G.mast, RIM - 2, 4, 72, "#8a5a2c", 1, "box-shadow:0 0 0 1px #2a1c1c");
    if (P.snow) rect(b, G.mast - 2, RIM + 70, 8, 4, "#fff", 2);
    if (i === 0) {
      rect(b, 4, RIM - 2, 3, 56, "#6a4a2a", 1);
      rect(b, 4, RIM + 52, G.mast - 4, 2, "#5b4a3a", 1);
      for (const [n, dx] of [[0, 46], [1, 60], [2, 74]].entries()) {
        const sp = S.sponge;
        rect(b, dx[1] + 6, RIM + 48, 2, 6, "#5b4a3a", 1);
        const s = at(b, dx[1], RIM + 36 - (n % 2) * 4, sp.w, sp.h, 2, "", "");
        s.innerHTML = frameHtml(sp, 0, 0, 0);
        s.dataset.ep = "hung";
      }
    }
    const hk = `${G.narrow ? "narrow" : "wide"}${P.snow ? "Snow" : ""}`, hsp = H[`hull${hk}`];
    const hull = at(root, x - 2, RIM - hsp.h + 4, hsp.w, hsp.h, 6, P.fog ? "opacity:.5" : "");
    hull.dataset.ep = "hull";
    hull.innerHTML = frameHtml(hsp, 0, 0, 0);
    // snow lies along the gunwale, blue at its edge so it shows on the white boat
    if (P.snow) for (let dx = 10, n = 0; dx < G.len - 30; dx += 24, n++) rect(at(root, x + dx, RIM - 1, 22, 9, 7), 0, 0, 22, 6 + (n % 2) * 2, "#e4effb", 1, "border-radius:6px 6px 2px 2px;box-shadow:0 0 0 1px #6c86a8").parentNode.dataset.ep = "snow";
    // the water lapping at the hull
    const lap = at(root, x + 4, 26, G.len - 18, 4, 7, "background:repeating-linear-gradient(90deg,#d5ece9 0 8px,transparent 8px 14px);opacity:.8");
    if (P.fog) lap.style.opacity = ".4";
  });
  // the dock: grey planks on posts
  const dock = at(root, 0, 0, G.dock, DECK, 4);
  dock.dataset.ep = "dock";
  const ps = frameUrl(S.plank, P.snow ? 1 : 0);
  at(dock, 0, DECK - ps.h, G.dock, ps.h, 2, `background:url(${ps.url}) repeat-x 0 0/${ps.w}px ${ps.h}px;image-rendering:pixelated;border-right:2px solid #2a1c1c`);
  if (P.snow) for (let x = 0, i = 0; x < G.dock - 4; x += 22, i++) rect(dock, x, DECK - 6, Math.min(22, G.dock - x - 2), 6 + (i % 2) * 2, "#e4effb", 3, "border-radius:6px 6px 2px 2px;box-shadow:0 0 0 1px #6c86a8").dataset.ep = "snow";
  for (let x = 6; x < G.dock; x += 56) rect(dock, x, 10, 8, DECK - 14, "#6f7076", 1, "box-shadow:0 0 0 1px #2a1c1c");
  rect(dock, G.dock - 10, 10, 8, DECK - 14, "#6f7076", 1, "box-shadow:0 0 0 1px #2a1c1c");
  // the first rope: from a post at the dock's end to the boat
  rect(dock, G.dock - 8, DECK, 5, 12, "#5a3820", 3, "box-shadow:0 0 0 1px #2a1c1c");
  const rope = at(root, G.dock - 5, RIM - 6, G.boatA - G.dock + 22, 16, 7);
  rope.innerHTML = `<svg width="${G.boatA - G.dock + 22}" height="16" style="display:block;overflow:visible"><path d="M0 5 Q ${(G.boatA - G.dock + 22) / 2} 20 ${G.boatA - G.dock + 20} 8" fill="none" stroke="#d8b878" stroke-width="2.5"/></svg>`;
  rope.dataset.ep = "rope";
  return { root };
}
// A lamp on a post on the dock; its light a long still streak on the water.
function lamp(layer, x, streak) {
  const post = at(layer, x - 2, DECK, 4, 66, 4, "background:#3a3a44;box-shadow:0 0 0 1px #2a1c1c");
  post.dataset.ep = "lamp";
  at(layer, x - 7, DECK + 64, 14, 16, 4, "background:#ffd866;border:2px solid #2a1c1c;border-radius:4px 4px 2px 2px");
  at(layer, x - 9, DECK + 80, 18, 4, 4, "background:#2a1c1c");
  el(layer, `left:${x - 28}px;bottom:${DECK + 44}px;width:56px;height:56px;z-index:4`, steadyGlowHtml(56, 28, 28, { opacity: 0.9 }));
  if (streak) {
    for (let i = 0; i < 8; i++) {
      const s = at(layer, x - 8 + (i % 2 ? 3 : -1) + (i > 4 ? 2 : 0), WATER - 6 - i * 4, i % 3 ? 12 : 18, 2, 2, `background:#ffe28a;opacity:${0.95 - i * 0.07}`);
      s.dataset.ep = "streak";
    }
  }
}

// ---- a scene's cast
const STOP = {};
function makeScene(run, ctx, P, G, root) {
  const layer = el(root, "left:0;bottom:0;width:0;height:0");
  const S = sprites();
  const ok = async (p) => { if ((await p) === false || run.dead) throw STOP; };
  const X = { run, ctx, P, G, root, layer, S, ok };
  X.wait = (ms) => ok(run.sleep(ms));
  X.bg = (p) => { p.catch((e) => { if (e !== STOP) throw e; }); return p; };
  const tr = (a, x, y) => `translate(${Math.round(x - a.w / 2)}px,${Math.round(-(y - 2))}px)`;
  X.tr = tr;
  // an actor: a sheet's frame, its feet (bottom row) at x, y above the bottom
  X.actor = (sp, name, x, y, z = 5, o = {}) => {
    const d = el(layer, `left:0;bottom:0;width:${sp.w}px;height:${sp.h}px;z-index:${z};opacity:0`);
    if (name) d.dataset.sfActor = name;
    d.innerHTML = frameHtml(sp, 0, 0, 0);
    const a = { el: d, sp, x, y, w: sp.w, h: sp.h, win: d.firstChild.firstChild };
    d.style.transform = tr(a, x, y);
    if (o.flip) d.firstChild.style.transform = "scaleX(-1)";
    return a;
  };
  X.person = (who, x, y, pose = "stand", z = 5, wet = false) => {
    const dress = dressOf(who, P, wet), sp = sheet(who, dress);
    const a = X.actor(sp, LOOK[who].boy ? `boy-${who}` : LOOK[who].name || who, x, y, z);
    a.who = who; a.dress = dress; a.el.dataset.who = who; a.el.dataset.dress = dress;
    X.pose(a, pose);
    return a;
  };
  X.pose = (a, name) => { const i = poseIx(a.who, name); setFrame(a.el, a.sp, i); a.el.dataset.pose = name; a.pose = name; };
  X.fade = (a, to, ms = 500) => ok(run.move(a.el, [{ opacity: +(a.el.style.opacity || 1) }, { opacity: to }], ms));
  X.slide = async (a, x, y, ms, ease = "linear") => {
    const from = tr(a, a.x, a.y);
    a.x = x; a.y = y;
    await ok(run.move(a.el, [{ transform: from }, { transform: tr(a, x, y) }], Math.max(1, ms), ease));
  };
  // turn a figure to the left (a mirror picture) or back, the wind staying
  X.face = (a, left) => {
    a.el.firstChild.style.transform = left ? "scaleX(-1)" : "";
    if (!DRESS[a.dress].windy) return;
    a.sp = sheet(a.who, left ? `${a.dress}_lee` : a.dress);
    a.el.querySelector("img").src = a.sp.url;
  };
  X.walk = async (a, x, speed, frames = "w", end = "stand", y = a.y) => {
    const d = Math.sign(x - a.x) || 1, ms = (Math.hypot(x - a.x, y - a.y) / speed) * 1000, i = poseIx(a.who, `${frames}0`);
    X.face(a, d < 0);
    a.el.dataset.pose = "walk";
    const loop = run.loop(a.el.querySelector("img"), a.w, 620, 4, i);
    try { await X.slide(a, x, y, ms); } finally { loop.cancel(); }
    X.face(a, false);
    X.pose(a, end);
  };
  // a thing: its picture, its bottom middle at x, y
  X.thing = (sp, name, x, y, z = 8) => { const a = X.actor(sp, name, x, y - 0, z); a.y = y; a.el.style.transform = tr(a, x, y); a.el.style.opacity = "1"; return a; };
  X.shoulder = (who) => shoulderRow(kindOf(who));
  // the middle of a person's hand in the pose it has now
  X.grip = (a, side = "r") => {
    const pose = posesOf(a.who)[poseIx(a.who, a.pose)][1], L = LOOK[a.who];
    const spec = pose[side] || (side === "l" ? [-7, 9] : [6, 9]), [x, y] = typeof spec[0] === "number" ? spec : spec[spec.length - 1];
    const sy = shoulderRow(L) - (pose.legs === "sit" ? (pose.dangle || L.legH) - L.legH : 0);
    const dx = (x + (side === "r" ? 1 : 0)) * 2;
    return { x: a.x + (a.el.firstChild.style.transform ? -dx : dx), y: a.y + (35 - sy - y) * 2 };
  };
  X.splash = (x, y, n = 8, up = 22) => {
    for (let i = 0; i < n; i++) {
      const d = at(layer, x - 2, y, 4, 4, 9, "background:#eaf8f6;border-radius:2px");
      const dx = (i - (n - 1) / 2) * 6 + (Math.random() - 0.5) * 6;
      run.fx(d, [{ transform: "translate(0px,0px)", opacity: 1 }, { transform: `translate(${dx}px,${-up - Math.random() * 10}px)`, opacity: 1, offset: 0.45 }, { transform: `translate(${dx * 1.6}px,4px)`, opacity: 0 }], { duration: 700, fill: "forwards" }).finished.then(() => d.remove(), () => d.remove());
    }
  };
  X.rings = (x, n = 3) => {
    for (let i = 0; i < n; i++) {
      const r = at(layer, x - 22, 20, 44, 14, 2, "border:2px solid #eaf8f6;border-radius:50%;opacity:0");
      r.dataset.ep = "cross-ring";
      run.fx(r, [{ transform: "scale(.2)", opacity: 1 }, { transform: "scale(1.9)", opacity: 0 }], { duration: 1500, delay: i * 420, fill: "both" }).finished.then(() => r.remove(), () => r.remove());
    }
  };
  // breath in the frost, at every mouth on the screen
  X.breath = () => {
    if (!P.freezing) return;
    const tick = () => {
      if (run.dead || !layer.isConnected) return;
      for (const a of layer.querySelectorAll("[data-who], [data-sf-actor=dancers]")) {
        if (+getComputedStyle(a).opacity < 0.5) continue;
        const m = new DOMMatrixReadOnly(getComputedStyle(a).transform), mid = m.m41 + a.offsetWidth / 2, feet = 2 - m.m42;
        // [px from the middle, px above the feet] of each mouth
        const mouth = (who) => {
          if (a.dataset.swim) return 18 + 22;
          const L = kindOf(who), pose = posesOf(who)[poseIx(who, a.dataset.pose)], dangle = pose && pose[1].dangle;
          return (35 - (topRow(L) - (dangle ? dangle - L.legH : 0) + 6)) * 2;
        };
        const at2 = a.dataset.who ? [[a.dataset.swim ? 3 : 8, mouth(a.dataset.who)]] : [[-6, mouth("gran")], [20, mouth("girl")]];
        for (const [dx, up] of at2) {
          const p = at(layer, mid + dx, feet + up - 6, 14, 10, 12);
          p.dataset.ep = "breath";
          p.innerHTML = frameHtml(S.puff, 0, 0, 0);
          run.fx(p, [{ transform: "translate(0px,0px)", opacity: 0.2 }, { transform: "translate(4px,-3px)", opacity: 1, offset: 0.3 }, { transform: "translate(10px,-9px)", opacity: 0 }], { duration: 1200, fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
        }
      }
      run.later(1500, tick);
    };
    run.later(700, tick);
  };
  return X;
}

// ---- the scenes
async function still(X) {
  const { run, G, layer, S } = X;
  lamp(layer, G.dock - 84, true);
  const man = X.person("boatman", G.dock - 40, DECK - 8 * 2 + 4, "sit", 7);
  await X.fade(man, 1, 700);
  const jump = async (x, dir) => {
    const f = X.thing(S.fish, "fish", x - dir * 18, 16, 9);
    f.el.dataset.side = dir > 0 ? "right" : "left";
    X.splash(x - dir * 18, 26, 6, 10);
    const k = (t, y, deg) => ({ transform: `${X.tr(f, x + dir * t, y)} rotate(${deg}deg)` });
    await X.ok(run.move(f.el, [k(-18, 18, -55 * dir), k(-9, 56, -28 * dir), k(0, 68, 0), k(9, 56, 28 * dir), k(18, 18, 55 * dir)], 1100));
    X.splash(x + dir * 18, 26, 7, 14);
    f.el.remove();
  };
  const right = Math.min(G.w - 30, G.narrow ? G.boatA + G.len + 24 : G.boats[G.boats.length - 1] + G.len + 36), left = G.dock + 6;
  await X.wait(2200);
  await jump(right, 1);
  await X.wait(450);
  X.pose(man, "lookR");
  await X.wait(2600);
  await jump(left, -1);
  await X.wait(450);
  X.pose(man, "lookL");
  await X.wait(2400);
  X.pose(man, "sit");
  await X.wait(1800);
  await X.fade(man, 0, 800);
}

async function boats(X) {
  const { run, P, G, layer, S } = X;
  const bx = G.boatA, station = bx + 24, sitting = P.hot;
  const girlY = sitting ? DECK - 11 * 2 + 4 : DECK, girl = X.person("girl", P.storm ? G.dock - 108 : G.dock - 24, girlY, sitting ? "sit" : "stand", sitting ? 7 : 5);
  const man = X.person("boatman", G.dock - 70, DECK, "stand");
  if (P.storm) rect(layer, G.dock - 26, DECK, 7, 18, "#5a3820", 4, "box-shadow:0 0 0 1px #2a1c1c").dataset.ep = "post";
  // what he carries: the last sponge, or the second rope, coiled. It goes
  // where his hand goes, step for step.
  const held = P.storm ? at(layer, 0, 0, 16, 16, 8, "border:4px double #d8b878;border-radius:50%;box-sizing:border-box") : null;
  const sponge = P.storm ? null : X.thing(S.sponge, "sponge", 0, 0, 8);
  const coilAt = (p) => `translate(${Math.round(p.x - 8)}px,${Math.round(8 - p.y)}px)`;
  const place = (p) => { if (held) held.style.transform = coilAt(p); else { sponge.x = p.x; sponge.y = p.y; sponge.el.style.transform = X.tr(sponge, p.x, p.y); } };
  const things = held || sponge.el;
  things.style.opacity = "0";
  const carry = async (from, to, ms) => {
    if (held) { await X.ok(run.move(held, [{ transform: coilAt(from) }, { transform: coilAt(to) }], ms)); held.style.transform = coilAt(to); return; }
    sponge.x = from.x; sponge.y = from.y;
    await X.slide(sponge, to.x, to.y, ms);
  };
  // a pose of the one who holds it, and it with the hand
  const inHand = async (a, pose, ms = 220, side = "r") => {
    X.pose(a, pose);
    const p = X.grip(a, side);
    place(p);
    await X.wait(ms);
  };
  if (sitting) {
    const foam = at(layer, girl.x - 17, WATER - 4, 34, 4, 8, "background:repeating-linear-gradient(90deg,#eaf8f6 0 8px,transparent 8px 13px)");
    foam.dataset.ep = "feet";
  }
  X.pose(man, "carry");
  place(X.grip(man));
  await Promise.all([X.fade(man, 1, 700), X.fade(girl, 1, 700), X.ok(run.move(things, [{ opacity: 0 }, { opacity: 1 }], 700))]);
  things.style.opacity = "1";
  await X.wait(500);
  // along the dock, and down into the boat
  const edge = G.dock - 12;
  const step = async (x, y, ms, walk) => {
    const h = X.grip(man), to = { x: h.x + x - man.x, y: h.y + y - man.y };
    await Promise.all([walk ? X.walk(man, x, 34, "cw", "carry") : X.slide(man, x, y, ms), carry(h, to, ms)]);
  };
  await step(edge, DECK, ((edge - man.x) / 34) * 1000, true);
  man.el.style.zIndex = "5";
  await step((edge + station) / 2, DECK + 12, 450);
  await step(station, FLOOR, 450);
  await X.wait(600);
  if (P.storm) {
    await X.wait(900);
    // the second rope: it runs from his hand to the loop from the start
    X.pose(man, "give");
    const hand = X.grip(man, "l"), post = { x: G.dock - 22, y: DECK + 17 }, bow = { x: G.boatA + 6, y: RIM + 2 };
    place(hand);
    const rope = at(layer, 0, -3, 1, 6, 7, "transform-origin:0 50%;box-sizing:border-box;background:#f0d090;border-top:1px solid #2a1c1c;border-bottom:1px solid #2a1c1c");
    rope.dataset.ep = "rope2";
    const span = (a, b) => `translate(${a.x}px,${-a.y}px) rotate(${Math.atan2(a.y - b.y, b.x - a.x)}rad) scaleX(${Math.max(0.1, Math.hypot(b.x - a.x, b.y - a.y))})`;
    rope.style.transform = span(hand, hand);
    await X.wait(500);
    // over the post with the loop
    await Promise.all([carry(hand, post, 900), X.ok(run.move(rope, [{ transform: span(hand, hand) }, { transform: span(hand, post) }], 900))]);
    rope.style.transform = span(post, hand);
    await X.wait(600);
    // and the other end made fast at the boat
    for (const f of ["down3", "make0"]) {
      const from = X.grip(man, "l");
      X.pose(man, f);
      const to = X.grip(man, "l");
      await X.ok(run.move(rope, [{ transform: span(post, from) }, { transform: span(post, to) }], 300));
      rope.style.transform = span(post, to);
    }
    await X.ok(run.move(rope, [{ transform: span(post, X.grip(man, "l")) }, { transform: span(post, bow) }], 250));
    rope.style.transform = span(post, bow);
    for (const f of ["make1", "make0", "make1", "make0"]) { X.pose(man, f); await X.wait(550); }
    X.pose(man, "stand");
    await X.wait(3600);
  } else {
    // onto the line, the last of them
    await inHand(man, "hang1");
    await inHand(man, "hang2");
    await inHand(man, "hang", 0);
    const line = X.grip(man);
    rect(layer, line.x - 1, RIM + 44, 2, 10, "#5b4a3a", 4);
    await X.wait(1600);
    // down again, and he wrings it out over the side
    await inHand(man, "down1");
    await inHand(man, "down2");
    await inHand(man, "down3");
    const wringAt = (f) => { X.pose(man, f); const l = X.grip(man, "l"), r = X.grip(man); return { x: (l.x + r.x) / 2, y: (l.y + r.y) / 2 - 4 }; };
    const over = wringAt("wring0");
    place(over);
    const fall = over.y - 34, streams = [-9, -3, 3, 9].map((dx, i) => {
      const d = at(layer, over.x + dx - 1, 28, 3, fall, 9, "background:repeating-linear-gradient(180deg,#3f8fd0 0 7px,transparent 7px 11px)");
      d.dataset.ep = "stream";
      run.fx(d, [{ transform: "scaleX(1) translateY(-6px)" }, { transform: "scaleX(1) translateY(5px)" }], { duration: 260 + i * 30, iterations: Infinity });
      return d;
    });
    for (let i = 0; i < 14; i++) {
      place(wringAt(i % 2 ? "wring1" : "wring0"));
      sponge.el.firstChild.style.transform = i % 2 ? "scale(.75,1.2)" : "scale(1.2,.8)";
      X.splash(over.x, 30, 8, 22);
      for (const dx of [-16, 16]) {
        const d = at(layer, over.x + dx - 3, over.y - 6, 5, 8, 9, "background:#8fc8f0;border-radius:3px;box-shadow:0 0 0 1px #2f6a9a");
        d.dataset.ep = "drop";
        run.fx(d, [{ transform: "translate(0px,0px)", opacity: 1 }, { transform: `translate(${dx / 2}px,${fall - 6}px)`, opacity: 0.9 }], { duration: 500, fill: "forwards" }).finished.then(() => d.remove(), () => d.remove());
      }
      await X.wait(330);
    }
    sponge.el.firstChild.style.transform = "";
    await Promise.all(streams.map((d) => X.ok(run.move(d, [{ opacity: 1 }, { opacity: 0 }], 500))));
    streams.forEach((d) => d.remove());
    place(wringAt("wring0"));
    // she holds out both hands and gets it; both hold it a moment
    X.pose(girl, sitting ? "sithands" : "hands");
    await X.wait(900);
    await inHand(man, "give", 1400, "l");
    X.pose(man, "stand");
    await inHand(girl, sitting ? "sithands" : "hands", 700);
    await inHand(girl, sitting ? "sitlift" : "lift", 300);
    await inHand(girl, sitting ? "sitcheek" : "cheek", 700);
    X.pose(man, "laugh");
    await X.wait(2800);
    X.pose(man, "stand");
    await X.wait(900);
  }
  await Promise.all([X.fade(man, 0, 800), X.fade(girl, 0, 800), ...(sponge ? [X.fade(sponge, 0, 800)] : [])]);
}

const boyRow = (X, pose, wet = false) => X.G.boys.map(([who, x]) => X.person(who, x, RIM, pose, 7, wet));

async function dove(X) {
  const { run, P, G, layer, S } = X;
  const kids = boyRow(X, "stand");
  const w = X.person("woman", 22, DECK, "chest", 8);
  const bird = X.thing(S.dove, "dove", 0, 0, 9);
  // the dove goes where her two hands are
  const atHands = (row) => ({ x: w.x, y: w.y + (35 - shoulderRow(LOOK.woman) - row) * 2 - 6 });
  const perch = (row) => { const p = atHands(row); bird.x = p.x; bird.y = p.y; bird.el.style.transform = X.tr(bird, p.x, p.y); };
  perch(4);
  bird.el.style.opacity = "0";
  await Promise.all([w, bird, ...kids].map((a) => X.fade(a, 1, 700)));
  const stop = G.dock - 24, start = w.x, ms = ((stop - start) / 26) * 1000;
  const p = atHands(4);
  await Promise.all([X.walk(w, stop, 26, "w", "chest"), X.slide(bird, p.x + stop - start, p.y, ms)]);
  await X.wait(1500);
  const lift = async (pose, row, t) => {
    X.pose(w, pose);
    const q = atHands(row);
    await X.slide(bird, q.x, q.y, t, "ease-in-out");
  };
  await lift("mid", -5, 450);
  await lift("high", -13, 500);
  await X.wait(900);
  X.pose(w, "open");
  await X.wait(900);
  // one beat of the wings, still on her palms
  setFrame(bird.el, bird.sp, 1);
  await X.wait(450);
  setFrame(bird.el, bird.sp, 2);
  await X.wait(450);
  setFrame(bird.el, bird.sp, 1);
  await X.wait(300);
  // and up, in a wide bow over the cards and out at the side, in full flight
  X.pose(w, "look");
  kids.forEach((k) => X.pose(k, "up"));
  const flap = run.loop(bird.el.querySelector("img"), bird.w, 420, 2, 1);
  const top = Math.max(150, innerHeight - Math.max(0, Number.isFinite(KEEP.y) ? KEEP.y : 0) - 26);
  const bow = doveBow(bird.x, bird.y, top, G.w, P.wind, P.fog), flight = P.fog ? 3200 : P.wind ? 6500 : 5200;
  // it turns where the wind carried it out to the left
  const turn = bow.reduce((m, p, i) => (p[0] < bow[m][0] ? i : m), 0);
  const fly = (pts) => X.ok(run.move(bird.el, pts.map(([x, y]) => ({ transform: X.tr(bird, x, y) })), (flight * (pts.length - 1)) / (bow.length - 1)));
  await X.wait(300);
  if (turn) {
    bird.el.firstChild.style.transform = "scaleX(-1)";
    await fly(bow.slice(0, turn + 1));
    bird.el.firstChild.style.transform = "";
  }
  await fly(bow.slice(turn));
  flap.cancel();
  bird.el.remove();
  await X.wait(1600);
  X.pose(w, "stand");
  kids.forEach((k) => X.pose(k, "stand"));
  await X.wait(1800);
  await Promise.all([w, ...kids].map((a) => X.fade(a, 0, 900)));
}

// The towels folded on the dock, n of them.
const PILE = ["#e9a56b", "#8fc0a4", "#d9c27a"];
const pile = (layer, x, n) => {
  const d = at(layer, x - 17, DECK, 34, 8 * n, 5);
  for (let i = 0; i < n; i++) rect(d, i % 2, i * 8, 32, 7, PILE[i], 1, "box-shadow:0 0 0 1px #2a1c1c;border-radius:3px");
  d.dataset.ep = "pile";
  return d;
};

async function dive(X) {
  const { run, P, G, layer, S } = X;
  const stack = pile(layer, G.narrow ? 70 : 120, 3);
  let gran = null;
  if (P.snow) {
    gran = X.person("gran", G.dock - 40, DECK, "carry", 5);
    stack.remove();
    at(gran.el, 10, 22, 34, 12, 3).innerHTML = `<div data-ep="pile" style="width:36px;height:14px;background:linear-gradient(#e9a56b 0 33%,#8fc0a4 33% 66%,#d9c27a 66%);border:1px solid #2a1c1c;border-radius:4px;margin-left:4px"></div>`;
    X.bg(X.fade(gran, 1, 600));
  }
  const kids = boyRow(X, "ready");
  await Promise.all(kids.map((a) => X.fade(a, 1, 900)));
  await X.wait(3000);
  // the cross, from beyond the screen's edge, in a high arc into the water
  const cross = X.thing(S.cross, "cross-air", G.w + 30, 120, 9);
  const fx = G.find, x0 = G.w + 24;
  const kf = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12, x = x0 + (fx - x0) * t, y = 120 * (1 - t) + 14 * t + 4 * 85 * t * (1 - t);
    return { transform: `${X.tr(cross, x, y)} rotate(${Math.round(30 - 60 * t)}deg)` };
  });
  await X.ok(run.move(cross.el, kf, 2000));
  // all three at once, hands first
  const clip = at(layer, 0, 22, G.w, 200, 8, "overflow:hidden");
  clip.dataset.ep = "clip";
  X.splash(fx, 28, 8, 20);
  X.rings(fx);
  const air = kids.map((k, i) => {
    const sp = S[`diver${k.who[0].toUpperCase()}${k.who.slice(1)}`];
    const d = X.actor(sp, "diver", k.x, k.y - 22 + 20, 9);
    d.el.dataset.who2 = k.who;
    clip.appendChild(d.el);
    const ex = k.x + (G.narrow ? 26 : 48);
    d.el.style.opacity = "1";
    const frame = (x, y, deg) => ({ transform: `${X.tr(d, x, y - 22)} rotate(${deg}deg)` });
    d.el.style.transform = frame(k.x, RIM + 16, -20).transform;
    return { d, ex, path: [frame(k.x, RIM + 16, -20), frame(k.x + (ex - k.x) * 0.4, RIM + 42, 5), frame(k.x + (ex - k.x) * 0.75, RIM + 26, 40), frame(ex, WATER - 6, 58), frame(ex + 14, -18, 66)] };
  });
  kids.forEach((k) => k.el.remove());
  cross.el.remove();
  await Promise.all(air.map(async ({ d, ex, path }) => {
    await X.ok(run.move(d.el, path, 1500));
    X.splash(ex, 14, 10, 14);
  }));
  air.forEach(({ d }) => d.el.remove());
  // quiet water
  await X.wait(2600);
  const sw = swimmers();
  const emerge = async (who, x) => {
    const sp = sw[`swim_${who}`];
    const a = X.actor(sp, `boy-${who}`, x, -44, 9);
    clip.appendChild(a.el);
    a.el.dataset.who = who;
    a.el.style.opacity = "1";
    a.win.parentNode.dataset.swimmer = "1";
    a.el.dataset.swim = "1";
    // its bottom row (the water) stands at the water's line
    const up = async (y, ms) => { const f = a.el.style.transform; a.y = y; await X.ok(run.move(a.el, [{ transform: f }, { transform: X.tr(a, x, y) }], ms, "ease-out")); };
    a.el.style.transform = X.tr(a, x, -44);
    X.rings(x, 2);
    X.splash(x, 28, 5, 12);
    await up(0, 700);
    return a;
  };
  const swimPose = (a, name) => { setFrame(a.el, a.sp, swimIx(name)); a.el.dataset.pose = name; };
  const finder = G.boys[G.boys.length - 1][0], rest = G.boys.slice(0, -1).map(([w]) => w);
  const others = [];
  for (let i = 0; i < rest.length; i++) {
    const a = await emerge(rest[i], G.heads[i]);
    others.push(a);
    await X.wait(500);
    for (const f of ["shakeL", "shakeR", "shakeL", "shakeR", "up"]) { swimPose(a, f); await X.wait(330); }
    await X.wait(700);
  }
  await X.wait(600);
  const f = X.actor(sw[`swim_${finder}`], `boy-${finder}`, G.find, -44, 10);
  clip.appendChild(f.el);
  f.el.dataset.who = finder;
  f.el.dataset.swim = "1";
  f.el.style.opacity = "1";
  swimPose(f, "crossLow");
  X.splash(G.find, 28, 9, 24);
  X.rings(G.find, 2);
  f.y = 0;
  await X.ok(run.move(f.el, [{ transform: X.tr(f, G.find, -54) }, { transform: X.tr(f, G.find, 0) }], 800, "ease-out"));
  swimPose(f, "crossMid");
  await X.wait(160);
  swimPose(f, "cross");
  await X.wait(1240);
  await Promise.all(others.map(async (a, i) => {
    const to = G.others[i], left = to < G.find, d = Math.abs(to - a.x);
    swimPose(a, "swim0");
    a.el.firstChild.style.transform = to < a.x ? "scaleX(-1)" : "";
    const loop = run.loop(a.el.querySelector("img"), a.w, 700, 2, swimIx("swim0"));
    try { await X.slide(a, to, 0, Math.max(1200, (d / 40) * 1000)); } finally { loop.cancel(); }
    a.el.firstChild.style.transform = "";
    swimPose(a, G.narrow ? "reachBoth" : left ? "reachR" : "reachL");
    a.el.style.zIndex = "11";
  }));
  await X.wait(5500);
  await Promise.all([f, ...others, ...(gran ? [gran] : [])].map((a) => X.fade(a, 0, 900)));
}

async function docks(X) {
  const { run, P, G, layer, S, ctx } = X;
  lamp(layer, 6, false);
  lamp(layer, G.dock - 6, false);
  const order = G.narrow ? ["fair", "curly"] : ["tall", "fair", "curly"];
  const gap = G.roomy ? 38 : 34, last = G.dock - 22, xs = order.map((_, i) => last - (order.length - 1 - i) * gap);
  if (P.rain) {
    const left = xs[0] - 50, roof = at(layer, left, DECK, G.dock - left + 6, 118, 3);
    roof.dataset.ep = "roof";
    rect(roof, 2, 0, 4, 108, "#8a5a2c", 1);
    rect(roof, G.dock - left - 6, 0, 4, 108, "#8a5a2c", 1);
    // the cloth: striped canvas with a hanging, scalloped hem
    const wide = G.dock - left + 4, cloth = "repeating-linear-gradient(90deg,#c4473a 0 12px,#f3ead2 12px 24px)";
    rect(roof, 0, 104, wide, 16, cloth, 2, "border:1px solid #2a1c1c;border-radius:14px 14px 0 0").dataset.ep = "cloth";
    for (let x = 0, i = 0; x + 12 <= wide; x += 12, i++) rect(roof, x, 96, 12, 8, i % 2 ? "#f3ead2" : "#c4473a", 2, "border:1px solid #2a1c1c;border-top:0;border-radius:0 0 7px 7px;box-sizing:border-box");
  }
  const sit = (who) => DECK - LOOK[who].legH * 2 + 4;
  const kids = order.map((who, i) => X.person(who, xs[i], sit(who), who === "curly" ? "sitcross" : "sit", 7, true));
  const barrelX = G.narrow ? 46 : G.roomy ? 60 : 50;
  const barrel = at(layer, barrelX - 13, DECK, 26, 28, 5, "background:linear-gradient(90deg,#6a4a2a,#a5723f 40%,#6a4a2a);border:2px solid #2a1c1c;border-radius:6px");
  rect(barrel, -2, 5, 26, 3, "#4a4a52", 1);
  rect(barrel, -2, 17, 26, 3, "#4a4a52", 1);
  barrel.dataset.ep = "barrel";
  const player = X.person("musician", barrelX - (G.narrow ? 30 : 38), DECK, "rest", 4);
  const girl = X.person("girl", G.narrow ? 90 : xs[0] - 66, DECK, "stand", 5);
  await Promise.all([...kids, player, girl].map((a) => X.fade(a, 1, 800)));
  // the grandmother comes with the towels and lays one round each
  const tw = towels(), gran = X.person("gran", Math.max(30, barrelX - 10), DECK, "carry", 5);
  const stackOf = (n) => {
    gran.el.querySelectorAll("[data-ep=pile]").forEach((e) => e.remove());
    // the top one first: what is left are the colours still to be laid
    const left = PILE.slice(order.length - n, order.length).reverse();
    for (let i = 0; i < n; i++) rect(gran.el, 26, 24 + i * 7, 26, 6, left[i], 3, "box-shadow:0 0 0 1px #2a1c1c;border-radius:3px").dataset.ep = "pile";
  };
  stackOf(order.length);
  await X.fade(gran, 1, 600);
  const names = ["a", "b", "c"], laid = [];
  for (let i = 0; i < order.length; i++) {
    const k = kids[i];
    await X.walk(gran, k.x, 46, "cw", "carry");
    X.pose(gran, "lay");
    stackOf(order.length - 1 - i);
    const sp = tw[`towel${names[i]}${P.wind ? "W" : ""}`];
    // from her hands down onto his shoulders, and there it stays
    const sh = k.y + (35 - shoulderRow(LOOK[order[i]])) * 2 + 2;
    const t = X.thing(sp, "towel", k.x, sh - sp.h + 16, 8);
    t.el.dataset.who2 = order[i];
    t.el.style.opacity = "0";
    X.bg(X.fade(t, 1, 250));
    await X.slide(t, k.x, sh - sp.h + 2, 800, "ease-in");
    // in wind its ends blow out, and it lies over the one laid before
    if (P.wind) {
      t.el.style.zIndex = "8";
      laid.forEach((u) => layer.appendChild(u.el));
      const cloth = t.el.firstChild;
      cloth.style.transformOrigin = "50% 0";
      run.fx(cloth, [{ transform: "skewX(3deg)" }, { transform: "skewX(17deg)" }, { transform: "skewX(3deg)" }], { duration: 900 + i * 130, iterations: Infinity });
    }
    laid.push(t);
    // the cross stays in his hands, in front of the towel
    if (order[i] === "curly") {
      const c = X.thing(S.cross, "cross-knees", k.x, sh - 28, 9);
      c.el.dataset.who2 = "curly";
      for (const dx of [-7, 3]) rect(c.el, c.w / 2 + dx, 14, 5, 5, "#e9ae7e", 3, "box-shadow:0 0 0 1px #2a1c1c");
      k.cross = c;
    }
    await X.wait(350);
    X.pose(gran, "carry");
  }
  // off for the tray, and back with it
  // (out of the screen at the left and in again, past the musician)
  gran.el.style.zIndex = "3";
  await X.walk(gran, -40, 80, "w", "stand");
  await X.wait(500);
  const tray = at(layer, 0, 0, 48, 26, 6);
  tray.dataset.ep = "tray";
  rect(tray, 0, 0, 48, 4, "#c8914f", 1, "box-shadow:0 0 0 1px #2a1c1c;border-radius:2px");
  for (const [x, y] of [[31, 8], [38, 8], [35, 13]]) rect(tray, x, y, 8, 8, "#f08a24", 3, "border-radius:50%;box-shadow:0 0 0 1px #2a1c1c");
  rect(tray, 28, 4, 21, 7, "#5a7fb0", 4, "border-radius:0 0 9px 9px;box-shadow:0 0 0 1px #2a1c1c").dataset.ep = "bowl";
  const loaves = [[0, 4], [13, 4], [6, 12]].map(([x, y]) => { const l = at(tray, x, y, S.loaf.w, S.loaf.h, 4); l.innerHTML = frameHtml(S.loaf, 0, 0, 0); l.dataset.ep = "loaf"; return l; });
  const trayAt = (x, y) => `translate(${Math.round(x - 24)}px,${Math.round(-y)}px)`;
  // off the screen she takes it up: it is a part of her until she sets it
  // down, with her hands over its two ends
  X.pose(gran, "offer");
  const up = X.grip(gran, "l").y - gran.y;
  gran.el.style.zIndex = "4";
  gran.el.appendChild(tray);
  tray.style.left = `${gran.w / 2 - 24}px`;
  tray.style.bottom = `${up}px`;
  const hands = [2, 42].map((x) => rect(tray, x, 0, 4, 5, "#e9ae7e", 6, "box-shadow:0 0 0 1px #2a1c1c"));
  const reachAt = xs[0] - 28, home = player.x;
  await X.walk(gran, reachAt, 90, "t", "offer");
  // the girl and the musician come to the tray, and three hands take a loaf at once
  // side by side, each one seen
  player.el.style.zIndex = "5";
  await Promise.all([X.walk(girl, reachAt - 34, 50, "w", "stand"), X.walk(player, reachAt - 64, 50, "w", "rest")]);
  X.face(player, true);
  const takers = [girl, kids[0], player];
  [[girl, "take"], [kids[0], "takeL"], [player, "take"]].forEach(([a, f]) => X.pose(a, f));
  await X.wait(700);
  // each loaf stays in the hand that took it, up to the mouth, bite by bite
  const arms = ["r", "l", "l"], poses = [["bring", "eat"], ["bringL", "eatL"], ["bring", "eat"]];
  const inFist = (l, a, i) => {
    const h = X.grip(a, arms[i]);
    l.x = h.x; l.y = h.y - 2;
    l.el.style.transform = X.tr(l, l.x, l.y);
  };
  const lifted = takers.map((a, i) => {
    loaves[i].remove();
    const l = X.thing(S.loaf, "loaf", 0, 0, 9);
    l.el.dataset.by = a.who;
    // the bitten side is towards the mouth
    if (i !== 1) l.el.firstChild.style.transform = "scaleX(-1)";
    inFist(l, a, i);
    return l;
  });
  await X.wait(1200);
  const all = async (k, ms) => {
    takers.forEach((a, i) => { X.pose(a, poses[i][k]); inFist(lifted[i], a, i); });
    await X.wait(ms);
  };
  const crumbs = (l) => {
    for (const dx of [-5, 2, 7]) {
      const c = at(layer, l.x + dx, l.y, 3, 3, 10, "background:#e8c58a;box-shadow:0 0 0 1px #8a5a2c");
      run.fx(c, [{ transform: "translate(0px,0px)", opacity: 1 }, { transform: `translate(${dx}px,22px)`, opacity: 0.8 }], { duration: 500, fill: "forwards" }).finished.then(() => c.remove(), () => c.remove());
    }
  };
  await all(0, 300);
  for (const bite of [1, 2]) {
    await all(1, 350);
    lifted.forEach((l) => { setFrame(l.el, l.sp, bite); crumbs(l); });
    await X.wait(250);
    await all(0, 500);
  }
  // the last morsel
  await all(1, 300);
  lifted.forEach(crumbs);
  await Promise.all(lifted.map((l) => X.fade(l, 0, 150)));
  // the musician goes back to his place first, then the tray onto the barrel
  X.pose(kids[0], "sit");
  X.face(player, false);
  X.pose(player, "rest");
  X.pose(girl, "stand");
  await X.walk(player, home, 50, "w", "rest");
  const pair = G.narrow ? barrelX + 50 : Math.min(xs[0] - 58, barrelX + 62);
  await Promise.all([X.walk(gran, barrelX, 50, "t", "offer"), ...(G.narrow ? [X.walk(girl, pair + 14, 40, "w", "stand")] : [])]);
  // down onto the barrel
  layer.appendChild(tray);
  Object.assign(tray.style, { left: "0px", bottom: "0px", zIndex: "6", transform: trayAt(barrelX, DECK + up) });
  await X.ok(run.move(tray, [{ transform: tray.style.transform }, { transform: trayAt(barrelX, DECK + 28) }], 400));
  tray.style.transform = trayAt(barrelX, DECK + 28);
  hands.forEach((h) => h.remove());
  X.pose(gran, "stand");
  if (P.freezing) {
    for (let i = 0; i < 4; i++) {
      const s = at(layer, barrelX - 16 + i * 9, DECK + 46, 12, 10, 8, "opacity:0", "");
      s.innerHTML = frameHtml(S.puff, 0, 0, 0);
      s.dataset.ep = "steam";
      run.fx(s, [{ transform: "translate(0px,0px) scale(.8)", opacity: 0 }, { transform: "translate(3px,-12px) scale(1.2)", opacity: 1, offset: 0.4 }, { transform: "translate(-3px,-30px) scale(1.5)", opacity: 0 }], { duration: 1700, delay: i * 400, iterations: Infinity });
    }
  }
  // music, and the girl takes the grandmother's hand
  await Promise.all([X.walk(gran, pair - 14, 40, "w", "stand"), X.walk(girl, pair + 14, 40, "w", "stand")]);
  const dsp = danceArt[P.rain ? "rain" : P.snow ? "snow" : P.wind ? "wind" : "dry"]().p;
  const duo = X.actor(dsp, "dancers", pair, DECK, 5);
  await Promise.all([X.fade(duo, 1, 250), X.fade(gran, 0, 250), X.fade(girl, 0, 250)]);
  const strum = run.loop(player.el.querySelector("img"), player.w, 640, 2, poseIx("musician", "play0"));
  const note = S.note;
  for (let i = 0; i < 16; i++) {
    setFrame(duo.el, dsp, i % 2);
    const x = pair + (i % 4 < 2 ? -6 : 6);
    X.bg(X.slide(duo, x, DECK, 380));
    if (i % 2 === 0) rise(run, layer, note, player.x + 14, -(DECK + 56), { dx: 14, up: 44, ms: 1800 });
    await X.wait(520);
  }
  strum.cancel();
  await Promise.all([duo, player, ...kids, ...laid, ...kids.filter((k) => k.cross).map((k) => k.cross)].map((a) => X.fade(a, 0, 900)));
  await X.ok(run.move(tray, [{ opacity: 1 }, { opacity: 0 }], 500));
}

const SCENES = { still, boats, dove, dive, docks };

async function play(run, ctx) {
  if (!(await run.settle(800))) return;
  const P = lookOf(ctx), D = diaryOf(run, "epiphanyUs"), scene = nextScene(ctx, D.st.last), G = layoutOf(innerWidth);
  const key = [G.w, innerHeight, P.rain, P.storm, P.wind, P.snow, P.fog].join();
  let st = run.epUs;
  if (!st || st.key !== key || !st.root.isConnected) {
    if (st) st.root.remove();
    st = run.epUs = { key, ...buildStage(run, P, G, key) };
  }
  diaryMark(D, "last", scene);
  const X = makeScene(run, ctx, P, G, st.root);
  st.root.dataset.epScene = scene;
  // fog lies over the water
  if (P.fog) at(X.layer, 0, 16, G.w, 92, 12, "background:linear-gradient(rgba(225,230,236,0),rgba(225,230,236,.5) 45%,rgba(225,230,236,0))").dataset.ep = "fog";
  X.breath();
  try {
    X.bg(X.ok(run.move(X.layer, [{ opacity: 0 }, { opacity: 1 }], 500)));
    await SCENES[scene](X);
    await X.ok(run.move(X.layer, [{ opacity: 1 }, { opacity: 0 }], 600));
  } catch (e) {
    if (e !== STOP) throw e;
  } finally {
    X.layer.remove();
  }
}

defineSeason({
  id: "epiphany-us",
  name: "Epiphany in Tarpon Springs",
  aka: ["Greek Orthodox Epiphany cross dive"],
  since: "0.3.4",
  version: 2,
  cultures: ["usa"],
  date: DATE.fixed(1, 6),
  region: "Florida",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "the boatman", select: '[data-sf-actor="boatman"]' },
  },
  internals: { ART, CROSS, doveBow, LOOK, POSES, SWIM_POSES, sceneOf, nextScene, lookOf, dressOf, layoutOf, person, swimmer, sheetOf, sprites, posesOf, DECK, WATER, TOWELS },
});
} // end of the show's own code
}
