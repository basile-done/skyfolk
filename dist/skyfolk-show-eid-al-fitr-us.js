// Skyfolk 0.3.6, show file "eid-al-fitr-us": built from src/seasons/eid-al-fitr-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "eid-al-fitr-us";
export const helpers = ["diary","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankFirst, breath, byTop, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, fadeOut, firstBox, follow, frameHtml, grid, lazyArt, line, nod, onActor, onCardEl, out, ownCard, pen, propLive, px, rise, setFrame, shown, steadyGlowHtml, sweat, wearFrame, windOf } = K;
{ // the show's own code
// eid-al-fitr-us: Eid al-Fitr, the end of Ramadan (new clothes, a breakfast by daylight, visits, small gifts, balloons, sugared cookies)
//
// A room on a wide card (a door, a low table, a window), the relatives' door
// at the end of a card, or a balloon man with his stand. Small hours: the new
// clothes hang on the door. Dawn: the boy's sleeves are turned up. Morning:
// breakfast and a visit in turn. Afternoon: a visit and the fair in turn.
// Dusk: a visit. Night: the last cookies. Without a card the family walks
// along the bottom with a plate of cookies. No umbrella: clear rain capes.
// Family customs only: no prayer, no place of prayer, no letters.

// ---- art
const EID_PAL = {
  ...PAL,
  S: "#b9825a", q: "#7a4f32", m: "#4a1f16", // brown skin, its shade, mouth
  Z: "#7a4a32", h: "#221610", // the uncle's darker skin, hair
  z: "#c3cfde", // glasses' rims
  Y: "#f0c232", y: "#c99a1c", // the mother's scarf
  T: "#1fb5b0", t: "#148a87", // turquoise dress
  V: "#8a58b8", v: "#66408c", // violet dress
  W: "#f6f3ea", w: "#cfc9ba", // white scarf, shirt
  R: "#d6456a", r: "#a82f50", G: "#f2c641", // rose-red dress, gold hem
  N: "#d9bc86", n: "#b7996a", // sand shirt
  E: "#3fa65a", e: "#2c7a41", // green shirt
  U: "#2f5fb8", u: "#1f418a", // blue jacket
  P: "#a9cdf0", p: "#6f97c6", // pyjamas
  J: "#d8453a", j: "#f4efe2", // the balloon man's stripes
  H: "#e2b84a", a: "#8a5a2c", // his round hat, its band
  d: "#3b3f55", k: "#160e0a", // trousers, eyes
  A: "#d9f2ff", B: "#8fc4e0", // clear cape
  C: "#7a5a48", c: "#5b4033", D: "#41536b", // coats
  M: "#b23a3a", // mittens
  O: "#ff8c1a", o: "#2a1c14", L: "#ffd9a0", // orange balloon, outline, its shine
  F: "#2f6fc4", f: "#1f4c8c", I: "#c0392b", // door frames: blue, its shade, red
  K: "#a5703f", Q: "#7c4f2a", // wood
  X: "#d9a862", x: "#a8783c", // cookie, bread crust
  l: "#efd39a", // crumb
  g: "#6fbf73", i: "#3e8e4c", // banknote
  s: "#ffffff", b: "#e8b990", // a palm held open
  1: "#93e3df", 2: "#62c6c1", 3: "#c6a8e8", 4: "#a184c8", // lighter cloth for the heat
};

// The cast: H rows, the head's top row, the shoulder row, the hip row, the
// arm's length, the hem row of a long dress.
const CAST = {
  mother: { H: 25, hy: 1, sh: 10, hip: 18, L: 7, hem: 22, skin: "S", body: "T", arm: "t", scarf: "Y", shade: "y", kind: "dress" },
  grandma: { H: 24, hy: 1, sh: 10, hip: 17, L: 7, hem: 21, skin: "S", body: "V", arm: "v", scarf: "W", shade: "w", kind: "dress" },
  father: { H: 26, hy: 1, sh: 10, hip: 19, L: 8, hem: 20, skin: "S", body: "N", arm: "n", hair: "h", beard: true, kind: "tunic" },
  uncle: { H: 26, hy: 1, sh: 10, hip: 18, L: 8, skin: "Z", body: "U", arm: "u", hair: "h", glasses: true, kind: "jacket" },
  girl: { H: 20, hy: 1, sh: 10, hip: 15, L: 6, hem: 16, skin: "S", body: "R", arm: "r", hair: "h", plaits: true, kind: "frock" },
  boy: { H: 18, hy: 1, sh: 10, hip: 13, L: 5, skin: "S", body: "E", arm: "e", hair: "h", kind: "shirt" },
  man: { H: 28, hy: 4, sh: 13, hip: 21, L: 8, skin: "S", body: "J", arm: "J", hair: "h", hat: true, kind: "stripes" },
};
const GW = 30, GC = 13; // grid width, the body's middle column

// Poses: f/b the front and back hand from its shoulder in arm lengths
// (forward, down), with an elbow [..., ex, ey]; hd the head's shift; eyes
// shut; turn (the head looks back); sit (rows down, no legs); kneel; spin;
// tip (tiptoe); step (the feet).
const REST_F = [0.35, 1], REST_B = [-0.35, 1];
const POSE_LIST = [
  ["w0", { step: 0 }], ["w1", { step: 1 }], ["w2", { step: 2 }], ["w3", { step: 3 }],
  ["stand", {}],
  ["hw0", { step: 0, f: [0.5, 0.55], b: [1.15, 0.6] }], ["hw1", { step: 2, f: [0.5, 0.55], b: [1.15, 0.6] }],
  ["hold", { f: [0.5, 0.55], b: [1.15, 0.6] }],
  ["tip0", { step: 0, tip: true, f: [0.7, 0.4], b: [-0.7, 0.4] }], ["tip1", { step: 2, tip: true, f: [0.7, 0.4], b: [-0.7, 0.4] }],
  ["reach", { f: [1.2, 0.15] }], ["reachLo", { f: [1, 0.7] }], ["reachHi", { f: [0.9, -0.6] }],
  ["knock", { f: [1.1, -0.4] }], ["knock2", { f: [0.6, -0.5] }],
  ["wide", { f: [1.3, -0.35], b: [-1.3, -0.35] }], ["hug", { f: [1.4, 0.15], b: [1.6, 0.5], hd: [2, 1], shut: true, over: true }], ["hugB", { f: [1.4, 0.5], b: [1.6, 0.1], hd: [-1, 2], shut: true, over: true }],
  ["up", { f: [0.55, -1.15], b: [-0.55, -1.15], open: true }],
  ["chest", { f: [-0.35, 0.3, 0.45, 0.6] }], ["mouth", { f: [-0.1, -0.35, 0.6, 0.45] }],
  ["ears", { f: [0.15, -0.75, 1.1, 0.1], b: [-0.15, -0.75, -1.1, 0.1], shut: true }],
  ["fists", { f: [1.3, -0.5], b: [1.85, 0.6], over: true, fist: true }], ["open", { f: [1.3, -0.5], b: [1.85, 0.6], flat: true, over: true, fist: true }],
  ["look", { f: [0.55, -0.05, 0.2, 0.8], b: [1.1, 0, 0.3, 0.9] }],
  ["nod", { hd: [1, 3], shut: true }], ["up2", { hd: [0, -1] }], ["away", { turn: true }],
  ["lift", { f: [1.2, -0.5], b: [1.4, -0.2] }], ["raised", { f: [1.2, -0.3], dangle: true }],
  ["held", { f: [1.5, 0] }], ["lead", { f: [1, 0.55], b: [-0.5, 0.9] }],
  ["handF", { f: [1, 0.75] }], ["handB", { b: [-1, 0.6] }], ["holdB", { b: [-1.3, -0.1] }],
  ["spin0", { spin: 1, f: [1.3, -0.1], b: [-1.3, -0.1] }], ["spin1", { spin: 2, f: [1, -0.8], b: [-1, -0.8], turn: true }],
  ["kn", { kneel: true }], ["knR", { kneel: true, f: [1.15, 0.1], b: [1.4, 0.3] }],
  ["knW", { kneel: true, f: [1.3, -0.3], b: [-1.3, -0.3] }], ["knH", { kneel: true, f: [1.2, 0.3], b: [1.4, 0], hd: [2, 1], shut: true }],
  ["sit", { sit: true, f: [0.5, 0.55], b: [-0.6, 0.55] }], ["sitR", { sit: true, f: [1.2, 0.15] }], ["sitFar", { sit: true, f: [1.75, -0.1], hd: [1, 0] }],
  ["sitHold", { sit: true, f: [0.45, 0.2], b: [-0.6, 0.6] }], ["sitBoth", { sit: true, f: [0.45, 0.2], b: [-0.45, 0.2] }],
  ["sitLook", { sit: true, f: [0.45, 0.2], b: [-0.45, 0.2], turn: true }],
  ["sitBreak", { sit: true, f: [0.6, -0.05], b: [0.5, 0] }], ["sitBite", { sit: true, f: [-0.1, -0.4, 0.7, 0.4], b: [-0.6, 0.6] }],
  ["sitBite2", { sit: true, f: [0.45, 0.2], b: [0.7, -0.45, -0.3, 0.6] }],
  ["sitPour", { sit: true, f: [1.15, -0.25] }], ["cheek", { sit: true, f: [0.75, -0.15] }],
  ["chin", { f: [1.15, -0.85] }], ["sleep", { b: [-1.4, -0.25], hd: [3, 2], shut: true }],
  ["sleep2", { hd: [3, 2], shut: true }],
  ["sitNod", { sit: true, f: [0.5, 0.55], b: [-0.6, 0.55], hd: [1, 2], shut: true }],
];
const F = Object.fromEntries(POSE_LIST.map(([n], i) => [n, i]));
const POSE = Object.fromEntries(POSE_LIST);
const SIT = { mother: 3, grandma: 3, father: 3, uncle: 3, girl: 1, boy: 0, man: 3 };

// Where a figure's parts are in a pose (grid cells).
function geo(who, pose) {
  const c = CAST[who], p = POSE[pose] || {};
  const drop = p.sit ? SIT[who] : p.kneel ? (c.H > 20 ? 5 : 3) : p.tip ? -1 : 0;
  const hd = p.hd || [0, 0];
  const hx = GC - 3 + hd[0], hy = c.hy + drop + hd[1];
  const sy = c.sh + drop;
  const hand = (side) => {
    const rel = (side > 0 ? p.f : p.b) || (side > 0 ? REST_F : REST_B);
    const sx = GC + (side > 0 ? 3 : -3);
    const cl = (v, max) => Math.max(0, Math.min(max, Math.round(v)));
    const h = [cl(sx + rel[0] * c.L, GW - 2), cl(sy + rel[1] * c.L, c.H - 2)];
    const e = rel.length > 2 ? [cl(sx + rel[2] * c.L, GW - 2), cl(sy + rel[3] * c.L, c.H - 2)] : null;
    return { s: [sx - (side > 0 ? 1 : 0), sy], h, e };
  };
  return { c, p, drop, hx, hy, sy, f: hand(1), b: hand(-1) };
}
// A hand's middle in the actor's box (px, unmirrored, facing right).
function handPx(who, pose, side = 1) {
  const g = geo(who, pose), h = (side > 0 ? g.f : g.b).h;
  return [2 + 2 * h[0] + 2, 2 + 2 * h[1] + 2];
}

// One figure in one pose, one layer: "body", or what goes over it ("cape",
// "coat", "mitt", "snow", "windF", "windB", "plate", "half", "cloth").
function figure(who, pose, layer, variant) {
  const G = geo(who, pose), { c, p, drop, hx, hy, sy, f, b } = G;
  const g = grid(GW, c.H), [P, H, V] = pen(g);
  const skin = c.skin;
  let body = c.body, sleeve = c.arm, kind = c.kind;
  if (variant === "pj") { body = "P"; sleeve = "p"; }
  if (variant === "shirt") { body = "W"; sleeve = "w"; kind = "shirt"; }
  if (variant === "light") { body = who === "grandma" ? "3" : "1"; sleeve = who === "grandma" ? "4" : "2"; }
  const limb = (a, ch, ch2) => {
    const pts = a.e ? [a.s, a.e, a.h] : [a.s, a.h];
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      const k = ch2 && i === pts.length - 1 && a.e == null ? ch2 : ch;
      line(g, x0, y0, x1, y1, k);
      if (Math.abs(x1 - x0) >= Math.abs(y1 - y0)) line(g, x0, y0 + 1, x1, y1 + 1, k);
      else line(g, x0 + 1, y0, x1 + 1, y1, k);
    }
    if (variant === "roll") { // turned up to the elbow: a bare forearm and a cuff
      const mx = Math.round((a.s[0] + a.h[0]) / 2), my = Math.round((a.s[1] + a.h[1]) / 2);
      line(g, mx, my, a.h[0], a.h[1], skin); line(g, mx, my + 1, a.h[0], a.h[1] + 1, skin);
      P(mx, my, "j"); P(mx, my + 1, "j");
    }
    if (variant === "short") { // a short sleeve: the arm bare below it
      const [ex, ey] = a.e || a.s, t = a.e ? 0 : 0.4;
      const mx = Math.round(ex + (a.h[0] - ex) * t), my = Math.round(ey + (a.h[1] - ey) * t);
      line(g, mx, my, a.h[0], a.h[1], skin); line(g, mx, my + 1, a.h[0], a.h[1] + 1, skin);
    }
  };
  const hand = (a, ch, side) => {
    const [x, y] = a.h;
    H(x, x + 1, y, ch); H(x, x + 1, y + 1, ch);
    if (p.open && ch === skin) { P(x - 1, y - 1, ch); P(x + 1, y - 1, ch); P(x + 2, y, ch); }
    if (p.fist && ch === skin) { H(x, x + 2, y - 1, ch); H(x, x + 2, y, ch); H(x, x + 2, y + 1, ch); P(x + 2, y, "q"); }
    if (p.flat && side > 0 && ch === skin) { H(x - 1, x + 4, y - 1, "."); H(x, x + 2, y - 1, "."); H(x - 1, x + 4, y, "b"); H(x, x + 4, y + 1, ch); P(x + 5, y - 1, "b"); }
  };
  // the sleeves too long: they hang past the hand, which is lost in them
  const droop = variant === "long" ? 5 : variant === "half" ? 2 : 0;
  const armWith = (a, side) => {
    limb(a, sleeve);
    const [x, y] = a.h;
    if (droop) {
      for (let i = 0; i <= droop; i++) H(x + (i > 2 ? side : 0), x + 1 + (i > 2 ? side : 0), y + i, i === droop ? "E" : sleeve);
    } else hand(a, skin, side);
  };
  const bottom = c.H - 1;
  const skirtW = (y) => 3 + Math.round(((y - sy) / Math.max(1, c.hem - c.sh)) * 3);
  if (layer === "body") {
    if (!p.over) armWith(b, -1);
    // legs and feet
    if (!p.sit) {
      if (p.kneel) {
        H(GC - 6, GC + 4, bottom - 1, kind === "dress" ? body : "d"); H(GC - 6, GC + 4, bottom, kind === "dress" ? sleeve : "d");
        H(GC - 7, GC - 6, bottom, "a"); H(GC + 3, GC + 5, bottom - 2, kind === "dress" ? body : "d");
      } else {
        const off = [[-2, 2], [0, 0], [2, -2], [0, 0]][p.step == null ? 1 : p.step];
        const stand = p.step == null || p.step % 2;
        const feet = stand ? [-2, 2] : [-1 + off[0], 1 + off[1]];
        const top = c.hip + drop;
        feet.forEach((dx, i) => {
          const x = GC + dx, up = p.step === (i ? 3 : 1) || p.dangle && i === 1 ? 1 : 0;
          const from = GC + (i ? 1 : -2);
          line(g, from, top, x, bottom - 1 - up, variant === "pj" ? "P" : kind === "dress" || kind === "frock" ? skin : "d");
          line(g, from + 1, top, x + 1, bottom - 1 - up, variant === "pj" ? "p" : kind === "dress" || kind === "frock" ? skin : "d");
          if (p.tip) { P(x + 1, bottom - 1, "a"); P(x + 1, bottom - 2, "a"); } else H(x, x + 2, bottom - up, "a");
        });
      }
    }
    // torso
    const low = p.sit ? bottom : p.kneel ? bottom - 2 : 99;
    if (kind === "dress" || kind === "frock") {
      const hem = Math.min(low, c.hem + drop);
      if (p.spin) { // the skirt flies out
        for (let y = sy - 1; y <= c.hem - 2; y++) { const w = y < sy + 2 ? 3 : 3 + (y - sy - 1) * (p.spin === 1 ? 3 : 4); H(GC - w, GC + w, y, y >= c.hem - 3 ? "G" : body); }
        for (let x = -9; x <= 9; x += 4) P(GC + x, c.hem - 1, "G");
      } else {
        for (let y = sy - 1; y <= hem; y++) {
          const w = Math.min(6, skirtW(Math.max(sy, y)));
          H(GC - w, GC + w, y, body);
          if (y > sy + 2) P(GC - w, y, sleeve);
        }
        if (kind === "frock" && !p.sit) { H(GC - 5, GC + 5, hem, "G"); H(GC - 5, GC + 5, hem - 1, "G"); }
      }
    } else if (kind === "tunic") {
      for (let y = sy - 1; y <= Math.min(low, c.hip + drop + 2); y++) H(GC - 3 - (y > sy + 5 ? 1 : 0), GC + 3 + (y > sy + 5 ? 1 : 0), y, body);
      V(GC + 1, sy, sy + 3, sleeve);
    } else {
      const hem = Math.min(low, c.hip + drop);
      for (let y = sy - 1; y <= hem; y++) H(GC - 3, GC + 3, y, body);
      if (kind === "jacket") { for (let y = sy - 1; y <= sy + 4; y++) H(GC, GC + 2 - (y > sy + 1 ? 1 : 0), y, "W"); P(GC, sy - 1, skin); V(GC - 1, sy, hem, sleeve); }
      if (kind === "stripes") for (let y = sy; y <= hem; y += 2) H(GC - 3, GC + 3, y, "j");
      if (kind === "shirt" && variant === "pj") for (let x = GC - 2; x <= GC + 3; x += 2) V(x, sy, hem, "p");
      else if (kind === "shirt") { V(GC + 1, sy, hem, sleeve); H(GC - 1, GC + 2, sy - 1, "W"); }
    }
    // neck and head
    H(hx + 3, hx + 5, hy + 7, skin);
    drawHead(g, c, hx, hy, p, G);
    if (p.over) armWith(b, -1);
    armWith(f, 1);
    if (c.plaits) { // two plaits, over the shoulders, gold at their ends
      const fly = p.spin ? 2 : 0;
      for (const [x, d] of [[hx - 1, -1], [hx + 8, 1]]) {
        P(x, hy + 3, "h"); P(x, hy + 4, "h");
        for (let i = 0; i < 9; i++) {
          const X = x + d * (fly ? i : Math.min(1 + Math.ceil(i / 2), 3)), Yy = hy + 5 + (fly ? Math.round(i / 2) - 1 : i);
          P(X, Yy, i % 2 ? "C" : "h"); P(X + d, Yy, i % 2 ? "h" : "C");
          if (i === 8) { H(X - 1, X + 2, Yy + 1, "G"); P(X, Yy + 2, "h"); P(X + d, Yy + 2, "h"); }
        }
      }
    }
  } else if (layer === "cape") {
    // clear plastic: a pale rim and a few glints, the clothes seen through
    const hem = p.sit ? bottom : Math.min(bottom - 2, c.hip + drop + 3);
    for (let y = sy - 1; y <= hem; y++) {
      const w = 4 + Math.round(((y - sy) / 8) * 3);
      P(GC - w, y, "B"); P(GC - w - 1, y, "A"); P(GC + w, y, "B"); P(GC + w + 1, y, "A");
      
    }
    H(GC - 7, GC + 7, hem, "B");
    for (let i = 0; i < 4; i++) { P(GC - 4 + i, sy + 4 - i, "A"); P(GC + 1 + i, sy + 7 - i, "A"); }
    if (!c.scarf && !c.plaits) H(hx, hx + 7, hy - 1, "A"); V(hx - 2, hy, hy + 7, "A"); V(hx - 1, hy, hy + 8, "B"); V(hx + 9, hy + 1, hy + 6, "A"); P(hx + 8, hy, "A"); H(hx + 1, hx + 3, hy + 1, "A");
  } else if (layer === "coat") {
    const col = who === "boy" || who === "man" ? "D" : who === "mother" || who === "girl" ? "C" : "D", dk = "c";
    limb(b, col); hand(b, skin, -1);
    const hem = p.sit ? bottom : p.kneel ? bottom - 2 : Math.min(bottom - 2, c.hip + drop + 3);
    for (let y = sy - 1; y <= hem; y++) {
      const w = 4 + (y > sy + 4 ? 1 : 0) + (y > sy + 8 ? 1 : 0);
      H(GC - w, GC - 2, y, col); H(GC + 3, GC + w, y, col); P(GC - 2, y, dk); P(GC + 3, y, dk);
    }
    limb(f, col); hand(f, skin, 1);
    line(g, f.s[0], f.s[1] + 2, (f.e || f.h)[0], (f.e || f.h)[1] + 2, dk);
  } else if (layer === "mitt") {
    if (!droop) { hand(f, "M", 1); hand(b, "M", -1); P(f.h[0] + 2, f.h[1], "M"); }
  } else if (layer === "snow") {
    const top = c.hat ? hy - 3 : hy - 1;
    H(hx + 1, hx + 6, top, "s"); H(hx, hx + 2, top + 1, "s"); H(hx + 6, hx + 7, top + 1, "s"); H(GC - 4, GC - 3, sy - 1, "s"); H(GC + 3, GC + 4, sy - 1, "s");
  } else if (layer === "windF" || layer === "windB") {
    const d = layer === "windF" ? 1 : -1, edge = d > 0 ? hx + 8 : hx - 1;
    if (c.scarf) for (let i = 0; i < 7; i++) { const x = edge + d * i, y = hy + (d > 0 ? -1 : 2) + (i % 4 > 1 ? 1 : 0); P(x, y, c.scarf); P(x, y + 1, c.scarf); if (i < 5) P(x, y + 2, c.shade); }
    else if (c.hair) for (let i = 0; i < 3; i++) P(edge + d * i, hy + 1 + (i % 2), c.hair);
    if (!p.sit && !p.kneel && who !== "boy") {
      const hem = c.hem ? c.hem + drop : c.hip + drop;
      for (let i = 0; i < 5; i++) for (let y = hem - 5 + i; y <= hem - 1; y++) P(GC + d * (5 + i), y, y >= hem - 2 && kind === "frock" ? "G" : body);
    }
  } else { // the plate of cookies in the hands, a cloth over it in the wet
    const x = Math.max(0, Math.min(GW - 20, Math.round((f.h[0] + b.h[0]) / 2) - 9)), y = f.h[1];
    H(x, x + 18, y, "F"); H(x + 2, x + 16, y + 1, "f");
    if (layer === "cloth") { H(x, x + 18, y, "J"); H(x + 1, x + 17, y - 1, "J"); H(x + 3, x + 15, y - 2, "J"); H(x + 6, x + 12, y - 3, "j"); }
    else {
      cookieAt(H, x, y - 6); cookieAt(H, x + 10, y - 6);
      if (layer === "plate") cookieAt(H, x + 5, y - 9);
    }
    hand(f, skin, 1);
  }
  return out(g);
}
function drawHead(g, c, hx, hy, p, G) {
  const h = grid(16, 14), [P, H, V] = pen(h), ox = 4, oy = 3; // drawn apart, so that a turned head is the same head mirrored
  const skin = c.skin;
  for (let y = 0; y <= 6; y++) H(ox + (y === 0 || y === 6 ? 1 : 0), ox + 7 - (y === 0 || y === 6 ? 1 : 0), oy + y, skin);
  if (c.scarf) {
    H(ox + 1, ox + 6, oy - 1, c.scarf); H(ox, ox + 7, oy, c.scarf); H(ox - 1, ox + 8, oy + 1, c.scarf);
    for (let y = 2; y <= 8; y++) H(ox - 1, ox + (y > 6 ? 3 : 1), oy + y, c.scarf);
    V(ox + 8, oy + 2, oy + 5, c.scarf); V(ox + 2, oy + 2, oy + 6, c.shade); H(ox + 2, ox + 7, oy + 7, c.scarf); H(ox + 2, ox + 6, oy + 8, c.shade);
  } else {
    H(ox + 1, ox + 6, oy, c.hair); H(ox, ox + 7, oy + 1, c.hair); V(ox, oy + 2, oy + 4, c.hair); V(ox + 1, oy + 2, oy + 3, c.hair);
    if (c.plaits) { H(ox + 1, ox + 6, oy - 1, c.hair); V(ox + 7, oy + 2, oy + 2, c.hair); }
  }
  // the face: eyes and a mouth, always
  if (p.shut) { H(ox + 3, ox + 4, oy + 3, "k"); H(ox + 6, ox + 7, oy + 3, "k"); }
  else { P(ox + 4, oy + 2, "k"); P(ox + 4, oy + 3, "k"); P(ox + 6, oy + 2, "k"); P(ox + 6, oy + 3, "k"); }
  if (c.glasses) { H(ox + 3, ox + 7, oy + 1, "o"); for (const x of [3, 5, 7]) { P(ox + x, oy + 2, "o"); P(ox + x, oy + 3, "o"); } H(ox + 3, ox + 4, oy + 4, "z"); H(ox + 6, ox + 7, oy + 4, "z"); P(ox + 2, oy + 2, "o"); P(ox + 1, oy + 2, "o"); }
  if (c.beard) { H(ox + 1, ox + 2, oy + 5, "h"); H(ox + 3, ox + 6, oy + 5, "q"); P(ox + 7, oy + 5, "h"); H(ox + 2, ox + 6, oy + 6, "h"); H(ox + 3, ox + 5, oy + 7, "h"); V(ox + 1, oy + 3, oy + 4, "h"); }
  H(ox + 4, ox + 5, oy + 5, "m");
  if (c.hat) { H(ox + 1, ox + 6, oy - 3, "H"); H(ox, ox + 7, oy - 2, "H"); H(ox, ox + 7, oy - 1, "a"); H(ox - 3, ox + 10, oy, "H"); }
  let rows = out(h);
  if (p.turn) rows = rows.map((r) => r.slice(0, 2 * ox + 8).split("").reverse().join("") + r.slice(2 * ox + 8));
  rows.forEach((r, y) => r.split("").forEach((ch, x) => { if (ch !== ".") px(g, hx + x - ox, hy + y - oy, ch); }));
}
const sheet = (who, layer = "body", variant) => POSE_LIST.map(([n]) => figure(who, n, layer, variant));
// The overlays go on the body's outlined grid: a clear pixel round each.
const over = (frames) => frames.map((r) => [".".repeat(GW + 2), ...r.map((x) => `.${x}.`), ".".repeat(GW + 2)]);
const BODY = (who, variant) => ({ frames: sheet(who, "body", variant), pal: EID_PAL });
const OVER = (who, layer, variant) => ({ frames: over(sheet(who, layer, variant)), pal: EID_PAL, ring: false });

// ---- things
function box(w, h, draw) {
  const g = grid(w, h), [P, H, V] = pen(g);
  draw(P, H, V, g);
  return out(g);
}
const thing = (w, h, draw, ring = true) => ({ frames: [box(w, h, draw)], pal: EID_PAL, ring });
const frames = (w, h, ...draws) => ({ frames: draws.map((d) => box(w, h, d)), pal: EID_PAL });
// A flat round cookie, 9 by 6: white with sugar on top, a tan rim, its own
// dark edge, so that each is told from the next. cut: only that many of its
// columns, from the left (5 a half, 3 what one bite leaves of the half).
const COOKIE = ["..aaaaa..", ".aXXsXXa.", "aXsssssXa", "aXXsssXXa", ".axxxxxa.", "..aaaaa.."];
function cookieAt(H, x, y, cut = 9) {
  COOKIE.forEach((r, j) => r.split("").forEach((c, i) => { if (c !== "." && i < cut) H(x + i, x + i, y + j, c); }));
}
// A plate of three at x (20 cells): one on two; on a short table lower, the
// third in front, so that no hand is behind it.
function heapAt(H, x, low) {
  H(x, x + 19, 9, "F"); cookieAt(H, x, 4); cookieAt(H, x + 10, 4); cookieAt(H, x + 5, low ? 6 : 1);
}
// The low table, its top 8 rows above the ground, the cloth down to it: w
// cells wide. 0 breakfast with the bread, 1 the bread taken, 2 the evening
// (three cookies, the lamp). Only the pot and the heap stand high.
const SPOTS = (w) => (w > 70 ? { cup: [8, 46], cookies: 15, bread: 36, fruit: 55, pot: 65 } : { cup: [37], cookies: 17, bread: 43, fruit: 8, pot: 53 });
function tableRows(w, k, pot = true) {
  return box(w, 16, (P, H, V) => {
    H(0, w - 1, 10, "s"); H(0, w - 1, 11, "s");
    for (let y = 12; y <= 14; y++) H(1, w - 2, y, "j");
    H(1, w - 2, 15, "J");
    for (let x = 3; x < w - 3; x += 6) V(x, 12, 14, "J");
    const S = SPOTS(w), Hd = (x0, x1, y, ch) => H(x0, x1, y + 2, ch), Pd = (x, y, ch) => P(x, y + 2, ch);
    const c = S.cookies;
    if (k < 2) {
      // eggs in a dish
      let x = 0; Hd(x, x + 7, 7, "v"); for (const d of [1, 4]) { Hd(x + d, x + d + 1, 4, "s"); Hd(x + d, x + d + 2, 5, "s"); Hd(x + d, x + d + 1, 6, "w"); }
      // the flat bread
      x = S.bread; if (k === 0) { Hd(x + 1, x + 7, 6, "X"); Hd(x, x + 8, 7, "x"); Hd(x + 3, x + 4, 6, "x"); } else Hd(x + 1, x + 7, 7, "v");
      // the cups
      for (const at of S.cup) { Hd(at, at + 3, 5, "a"); Hd(at, at + 3, 6, "T"); Hd(at, at + 3, 7, "t"); Pd(at + 4, 6, "T"); }
      // the fruit bowl
      x = S.fruit; Hd(x, x + 8, 6, "F"); Hd(x + 1, x + 7, 7, "f"); for (const [d, col] of [[0, "r"], [3, "O"], [6, "G"]]) { Hd(x + d, x + d + 2, 4, col); Hd(x + d, x + d + 2, 5, col); }
      // the pot of tea
      if (pot) { x = S.pot; Hd(x + 4, x + 5, 0, "G"); Hd(x + 2, x + 7, 1, "H"); for (let y = 2; y <= 6; y++) Hd(x + 2, x + 7, y, "G"); Hd(x + 3, x + 6, 7, "a"); Pd(x + 8, 4, "G"); Pd(x + 9, 3, "G"); Pd(x + 10, 2, "G"); Pd(x + 1, 3, "H"); Pd(x, 4, "H"); Pd(x + 1, 5, "H"); Pd(x + 3, 3, "s"); }
      // a plate of cookies: two, and one on top
      heapAt(H, c, w < 70);
    } else {
      // the last three: in a row, on a short table two and one on them
      if (w > 70) { H(c - 2, c + 29, 9, "F"); for (const d of [-1, 9, 19]) cookieAt(H, c + d, 4); }
      else heapAt(H, c, true);
      // the lamp: a shade, a stem, a foot
      const x = w - 8; H(x + 2, x + 4, 0, "G"); H(x + 1, x + 5, 1, "G"); H(x + 1, x + 5, 2, "G"); H(x, x + 6, 3, "y"); P(x + 2, 1, "s");
      V(x + 3, 4, 8, "Q"); H(x + 1, x + 5, 9, "Q");
    }
  });
}
const TABW = { wide: 76, narrow: 64 };
// The pot in her hand; tipped, each column sits lower towards the spout.
function potAt(P, H, tip) {
  const q = (x, y, ch) => P(x, y + 2 + (tip ? Math.floor((x - 5) / 3) : 0), ch), h = (x0, x1, y, ch) => { for (let x = x0; x <= x1; x++) q(x, y, ch); };
  q(5, 0, "a"); h(4, 6, 1, "H"); h(3, 7, 2, "G"); for (let y = 3; y <= 7; y++) h(2, 8, y, "G"); h(3, 7, 8, "H"); h(3, 7, 9, "a");
  q(3, 4, "s"); q(3, 5, "s"); q(9, 6, "G"); q(9, 5, "G"); q(10, 4, "G"); q(11, 3, "G"); q(12, 2, "G"); q(10, 5, "H"); q(1, 3, "H"); q(0, 4, "H"); q(0, 5, "H"); q(1, 6, "H");
}
const ART = {
  mother: BODY("mother"), grandma: BODY("grandma"), father: BODY("father"), fatherHot: BODY("father", "roll"), uncle: BODY("uncle"), uncleHot: BODY("uncle", "shirt"),
  girl: BODY("girl"), boy: BODY("boy"), motherHot: BODY("mother", "light"), grandmaHot: BODY("grandma", "light"), girlHot: BODY("girl", "short"), boyHot: BODY("boy", "short"), boyLong: BODY("boy", "long"), boyHalf: BODY("boy", "half"), boyPj: BODY("boy", "pj"), man: BODY("man"),
  ...Object.fromEntries(["mother", "grandma", "father", "uncle", "girl", "boy", "man"].flatMap((w) => ["cape", "coat", "mitt", "snow", "windF", "windB"].map((l) => [`${w}_${l}`, OVER(w, l)]))),
  boyLong_cape: OVER("boy", "cape"),
  ...Object.fromEntries([["mother", "light"], ["grandma", "light"], ["girl", "short"]].flatMap(([w, v]) => ["windF", "windB"].map((l) => [`${w}Hot_${l}`, { frames: over(sheet(w, l, v)), pal: EID_PAL, ring: false }]))),
  plate: OVER("mother", "plate"), halfPlate: OVER("mother", "half"), cloth: OVER("mother", "cloth"),
  tabW0: { frames: [...[0, 1, 2].map((k) => tableRows(TABW.wide, k)), tableRows(TABW.wide, 1, false), tableRows(TABW.wide, 0, false)], pal: EID_PAL },
  tabN0: { frames: [...[0, 1, 2].map((k) => tableRows(TABW.narrow, k)), tableRows(TABW.narrow, 1, false), tableRows(TABW.narrow, 0, false)], pal: EID_PAL },
  teapot: frames(13, 14, (P, H) => potAt(P, H, 0), (P, H) => potAt(P, H, 1)),
  bread: frames(14, 6, (P, H) => { H(3, 10, 0, "X"); H(1, 12, 1, "X"); H(0, 13, 2, "X"); H(0, 13, 3, "x"); H(2, 11, 4, "x"); P(4, 2, "x"); P(9, 1, "x"); },
    (P, H) => { H(2, 5, 0, "X"); H(1, 5, 1, "X"); H(0, 4, 2, "X"); H(0, 5, 3, "x"); H(2, 4, 4, "x"); P(5, 2, "l"); H(8, 11, 0, "X"); H(8, 12, 1, "X"); H(9, 13, 2, "X"); H(8, 13, 3, "x"); H(9, 11, 4, "x"); P(8, 2, "l"); }),
  piece: frames(6, 5, (P, H) => { H(1, 4, 0, "X"); H(0, 5, 1, "l"); H(0, 5, 2, "X"); H(1, 5, 3, "x"); H(2, 3, 4, "x"); },
    (P, H) => { H(2, 3, 1, "l"); H(0, 4, 2, "X"); H(1, 5, 3, "x"); H(2, 3, 4, "x"); }),
  cookie: frames(9, 6, (P, H) => cookieAt(H, 0, 0), (P, H) => cookieAt(H, 0, 0, 5), (P, H) => cookieAt(H, 0, 0, 3)),
  sugar: thing(4, 3, (P) => { P(0, 0, "s"); P(2, 0, "s"); P(1, 1, "s"); P(3, 1, "s"); P(0, 2, "s"); P(2, 2, "s"); }, false),
  lipSugar: thing(3, 2, (P) => { P(0, 0, "s"); P(2, 0, "s"); P(1, 1, "s"); }, false),
  fist: thing(3, 2, (P, H) => { H(0, 2, 0, "S"); H(0, 2, 1, "S"); }),
  note: frames(7, 4, (P, H, V) => { for (let y = 0; y < 4; y++) H(0, 6, y, y % 3 ? "g" : "i"); V(0, 0, 3, "i"); V(6, 0, 3, "i"); H(3, 3, 1, "i"); H(3, 3, 2, "i"); },
    (P, H, V) => { for (let y = 0; y < 4; y++) H(0, 6, y, "i"); H(1, 5, 1, "g"); V(3, 0, 3, "g"); }),
  // the balloon: long, twisted once, twice, the dog (facing right, its tail up at the left), the round hat
  long: thing(16, 4, (P, H) => { H(1, 14, 0, "O"); H(0, 15, 1, "O"); H(0, 15, 2, "O"); H(1, 14, 3, "O"); H(2, 9, 1, "L"); }),
  twist: thing(14, 9, (P, H) => { for (const [x, y] of [[0, 3], [5, 0], [6, 5]]) { H(x + 1, x + 5, y, "O"); H(x, x + 6, y + 1, "O"); H(x, x + 6, y + 2, "O"); H(x + 1, x + 5, y + 3, "O"); H(x + 1, x + 3, y + 1, "L"); } }),
  dog: thing(15, 11, (P, H, V) => {
    V(0, 0, 3, "O"); V(1, 1, 4, "O"); H(2, 3, 4, "O");
    for (let y = 5; y <= 6; y++) H(2, 10, y, "O"); H(4, 8, 5, "L");
    for (const x of [2, 3, 9, 10]) V(x, 7, 10, "O");
    V(9, 3, 4, "O"); V(10, 3, 4, "O"); H(9, 14, 2, "O"); H(9, 14, 3, "O"); V(10, 0, 1, "O"); P(12, 2, "o"); P(14, 2, "o");
  }),
  hat: thing(14, 8, (P, H, V) => { H(5, 8, 0, "O"); H(4, 9, 1, "O"); H(5, 8, 2, "F"); H(2, 11, 3, "O"); H(1, 12, 4, "O"); H(0, 13, 5, "O"); H(0, 13, 6, "O"); H(1, 12, 7, "F"); H(3, 6, 4, "L"); }),
  stand: thing(22, 36, (P, H, V, g) => {
    V(10, 14, 35, "Q"); V(11, 14, 35, "K"); H(6, 15, 35, "Q");
    for (const [x, y, c] of [[0, 3, "r"], [7, 0, "F"], [14, 4, "G"]]) { H(x + 2, x + 5, y, c); for (let i = 1; i < 7; i++) H(x + (i < 6 ? 0 : 2), x + (i < 6 ? 7 : 5), y + i, c); P(x + 2, y + 2, "s"); P(x + 2, y + 3, "s"); line(g, x + 4, y + 7, 10, 16, "w"); }
  }),
  squeak: thing(9, 7, (P) => { for (const [x, y] of [[0, 1], [1, 2], [2, 3], [8, 1], [7, 2], [6, 3], [4, 0], [4, 1], [4, 2], [0, 5], [1, 5], [7, 5], [8, 5]]) P(x, y, "G"); }),
  shirt: thing(9, 12, (P, H, V) => { P(4, 0, "d"); V(4, 1, 1, "d"); H(1, 7, 2, "d"); H(1, 7, 3, "E"); P(4, 3, "W"); for (let y = 4; y <= 11; y++) H(2, 6, y, "E"); V(4, 4, 11, "e"); V(0, 3, 8, "e"); V(1, 3, 6, "E"); }),
  frock: thing(10, 15, (P, H, V) => { P(4, 0, "d"); P(4, 1, "d"); H(1, 7, 2, "d"); H(2, 6, 3, "R"); V(1, 3, 5, "r"); V(7, 3, 5, "r"); for (let y = 4; y <= 14; y++) { const w = 2 + Math.round((y - 4) / 5); H(4 - w, 4 + w, y, y >= 13 ? "G" : "R"); } }),
  sleeve: thing(10, 2, (P, H) => { H(0, 9, 0, "E"); H(0, 9, 1, "e"); P(8, 0, "j"); P(9, 0, "s"); }),
  stars: thing(41, 14, (P, H, V) => {
    const sag = (x) => Math.round(Math.sin((x / 40) * Math.PI) * 2);
    const STAR = ["...#...", "..###..", "#######", ".#####.", "..###..", ".##.##.", ".#...#."], MOON = [".###", "##..", "#...", "#...", "##..", ".###"];
    const lit = new Map(), thread = [];
    for (const [cx, shape, ch] of [[4, STAR, "G"], [12, MOON, "s"], [20, STAR, "G"], [28, MOON, "s"], [36, STAR, "G"]]) {
      const top = sag(cx) + 3, left = cx - Math.floor(shape[0].length / 2);
      for (let y = sag(cx) + 1; y < top; y++) thread.push([cx, y]);
      shape.forEach((r, y) => r.split("").forEach((c, x) => { if (c === "#") lit.set(`${left + x},${top + y}`, ch); }));
    }
    for (const [at, ch] of lit) {
      const [x, y] = at.split(",").map(Number);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!lit.has(`${x + dx},${y + dy}`) && x + dx >= 0 && x + dx < 41 && y + dy < 14) P(x + dx, y + dy, "a");
      P(x, y, ch);
    }
    for (let x = 0; x < 41; x++) P(x, sag(x), "a");
    for (const [x, y] of thread) P(x, y, "a");
  }, false),
  lamp: frames(7, 10, (P, H, V) => { H(2, 4, 0, "d"); H(1, 5, 1, "d"); for (let y = 2; y <= 7; y++) { H(1, 5, y, "w"); P(0, y, "d"); P(6, y, "d"); } H(1, 5, 8, "d"); V(3, 9, 9, "d"); },
    (P, H, V) => { H(2, 4, 0, "d"); H(1, 5, 1, "d"); for (let y = 2; y <= 7; y++) { H(1, 5, y, "G"); P(0, y, "d"); P(6, y, "d"); } V(3, 3, 6, "s"); H(1, 5, 8, "d"); V(3, 9, 9, "d"); },
    // burning low: the glass warm, a small flame
    (P, H, V) => { H(2, 4, 0, "d"); H(1, 5, 1, "d"); for (let y = 2; y <= 7; y++) { H(1, 5, y, "H"); P(0, y, "d"); P(6, y, "d"); } V(3, 4, 6, "G"); P(3, 5, "s"); H(1, 5, 8, "d"); V(3, 9, 9, "d"); }),
};
const sprites = lazyArt(ART);

// ---- the story, pure
// The scenes of each part of the day: one, or two that take turns.
const TABLE = [["hangers"], ["dress"], ["breakfast", "visit"], ["visit", "fair"], ["visit"], ["cookies"]];
function scenesAt(k, family) {
  const list = TABLE[k];
  return family === "storm" ? [...new Set(list.map((s) => (s === "fair" ? "visit" : s)))] : list;
}
function plan(ctx, st = {}) {
  const k = cell(ctx), list = scenesAt(k, ctx.family), n = (st[`n${k}`] || 0) % list.length;
  const cookies = k <= 2 ? "heap" : k <= 4 ? "half" : "three";
  const p = { cell: k, cookies, list, now: list[n], scene: list[list.length - 1], visits: st.visits || 0 };
  if (list.length > 1) p.opener = list[0];
  return p;
}
function weatherOf(ctx) {
  const f = ctx.family, hot = ctx.band === "hot", freezing = ctx.band === "freezing";
  const wet = f === "rain" || f === "storm", snow = f === "snow" && !hot;
  return {
    cape: wet, coat: !wet && (snow || freezing), mitt: freezing, snow, breath: freezing, hot, storm: f === "storm",
    wind: windOf(ctx) >= 2, lamp: ctx.phase === "dusk" || ctx.phase === "night" || f === "fog",
    low: ctx.phase === "night" && !!ctx.rising, fall: f === "rain" ? 1 : f === "storm" ? 2 : snow ? 3 : 0,
    sky: f === "fog" ? "#b9c0c8" : wet ? "#6d7c92" : snow ? "#aab6c6" : { night: "#1f2b52", dawn: "#e0aaa8", morning: "#a5d8f5", afternoon: "#8ec4ee", dusk: "#8a6c96" }[ctx.phase] || "#8ec4ee",
    day: ctx.phase === "morning" || ctx.phase === "afternoon",
  };
}

// ---- the stage pieces
// The room: the door with the clothes at one end, the window at the other,
// (the table is an actor, in front of those who sit at it). Box: room wide.
const ROOM = { wide: 260, narrow: 200, h: 84 }, DOORBOX = { w: 76, h: 84 }, STANDBOX = { w: 48, h: 76 };
const div = (x, y, w, h, bg, attrs = "") => `<div ${attrs} style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg}"></div>`;
// The door, its middle at x, its foot on the box's: frame colour, open, the lamp, the paper stars.
function doorHtml(S, d, x) {
  const H = 84, w = 44, top = H - 66, frame = d.red ? "#c0392b" : "#2f6fc4", dark = d.red ? "#8a2a20" : "#1f4c8c";
  let h = div(x - w / 2, top, w, 66, dark, `data-door="${d.red ? "red" : "blue"}"`) + div(x - w / 2 + 2, top + 2, w - 4, 64, frame);
  h += div(x - w / 2 + 6, top + 6, w - 12, 60, d.open ? "#4a2e22" : "#a5703f", `data-open="${d.open ? 1 : 0}"`);
  if (d.open) h += div(x - w / 2 + 6, top + 6, 6, 60, "#7c4f2a") + div(x - w / 2 + 8, H - 6, w - 14, 6, "#c99a5b");
  else h += div(x - 10, top + 12, 20, 20, "#8e5c31") + div(x - 10, top + 38, 20, 22, "#8e5c31") + div(x + 9, top + 34, 4, 4, "#f2c641");
  const wind = d.wx.wind && !d.indoors ? -5 : 0;
  h += `<div data-stars style="position:absolute;left:0;top:0;${wind ? `transform:translateX(${wind}px) skewX(18deg);transform-origin:0 0;` : ""}">${frameHtml(S.stars, 0, x - 41, -12)}</div>`;
  h += frameHtml(S.lamp, d.wx.lamp ? (d.wx.low ? 2 : 1) : 0, x + w / 2 - 1, top + 12, { attrs: `data-lamp="${d.wx.lamp ? (d.wx.low ? "low" : "lit") : "off"}"` });
  if (d.wx.lamp) h += `<div class="glow" style="width:${d.wx.low ? 22 : 34}px;height:${d.wx.low ? 22 : 34}px;left:${x + w / 2 + 7 - (d.wx.low ? 11 : 17)}px;top:${top + 22 - (d.wx.low ? 11 : 17)}px;animation:none;opacity:${d.wx.low ? 0.7 : 0.9}"></div>`;
  if (d.wx.snow && !d.indoors) h += div(x - w / 2 - 2, top - 3, w + 4, 4, "#ffffff", "data-doorsnow") + div(x - w / 2 + 4, top - 5, w - 14, 2, "#ffffff");
  return h;
}
function roomHtml(S, d) {
  const W = d.wx, rw = d.rw, H = ROOM.h;
  const wx = rw - 40, wy = 22;
  let pane = "";
  if (W.fall) for (let i = 0; i < 14; i++) pane += `<div data-drop style="position:absolute;left:${(i * 11) % 30}px;top:${(i * 7) % 30}px;width:${W.fall === 3 ? 3 : 1}px;height:${W.fall === 3 ? 3 : 5}px;background:${W.fall === 3 ? "#fff" : "#cfe6ff"}"></div>`;
  if (d.wx.sky === "#1f2b52") pane += div(5, 6, 2, 2, "#f2e27a") + div(22, 11, 2, 2, "#f2e27a") + div(14, 22, 2, 2, "#f2e27a");
  let h = div(wx - 3, wy - 3, 38, 38, "#8e5c31") + `<div data-window data-sky="${W.sky}" style="position:absolute;left:${wx}px;top:${wy}px;width:32px;height:32px;overflow:hidden;background:${W.sky}">${pane}</div>`;
  h += div(wx + 15, wy, 2, 32, "#f6f3ea") + div(wx, wy + 15, 32, 2, "#f6f3ea") + div(wx - 4, wy + 34, 40, 4, "#c99a5b");
  h += doorHtml(S, { ...d, indoors: true }, 34);
  if (d.hangers) {
    h += div(40, 49, 6, 4, "#5b3a1e", "data-peg") + div(20, 42, 6, 4, "#5b3a1e", "data-peg");
    h += `<div data-hanger="shirt">${frameHtml(S.shirt, 0, 33, 50)}</div>`;
    h += `<div data-hanger="dress">${frameHtml(S.frock, 0, 13, 43)}</div>`;
    h += `<div data-sleeve style="position:absolute;left:46px;top:55px;width:24px;height:8px;transform-origin:3px 4px;transform:rotate(84deg)">${frameHtml(S.sleeve, 0, 0, 0)}</div>`;
  }
  if (d.way) h += div(rw - 82, H - 54, 28, 54, "#8e5c31", "data-way") + div(rw - 79, H - 51, 22, 51, "#3a2a2a");
  return h;
}
function standHtml(S) { return frameHtml(S.stand, 0, 0, 0); }

const spec = (id, size, card, at, data, html, after) => ({
  id, zone: "centre-top", at, slide: false, inset: 2, sink: 2, ...size, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data,
  draw: (b) => { b.el.innerHTML = html(sprites(), b.data); if (after) after(b); },
});

// ---- the people
const WHO = { mother: { name: "mother" }, grandma: { name: "grandmother" }, father: { name: "father" }, uncle: { name: "uncle" }, girl: { name: "girl" }, boy: { name: "boy" }, man: { name: "balloon-man" } };
function sheetKey(X, who, variant) {
  if (variant) return who + variant;
  return X.wx.hot && who !== "man" ? `${who}Hot` : who;
}
// A new person, dressed for the weather.
function who_(X, who, variant) {
  const a = X.C.actor(X.S[sheetKey(X, who, variant)], WHO[who].name, {
    speed: 70, cycle: 460,
    dress: (el) => {
      const W = X.wx, wear = (l) => { const own = X.wx.hot && X.S[`${who}Hot_${l}`]; return X.run.wear(el, own || X.S[`${who}_${l}`], undefined, undefined, l); };
      el.dataset.who = who;
      LOOKS.dress(X.run, el, X.look, { umbrella: null, sweat: false });
      if (X.indoors) return; // the weather is in the window only
      if (W.coat) wear("coat");
      if (W.cape) wear("cape");
      if (W.mitt) wear("mitt");
      if (W.snow) wear("snow");
      if (W.wind) { wear("windF").style.display = "none"; wear("windB"); }
      if (W.breath) follow(X.run, el, breathe(X.run, who, el), 150);
    },
  });
  a.who = who;
  a.pose = "stand";
  return a;
}
function breathe(run, who, el) {
  let next = performance.now() + Math.random() * 600;
  return (pos) => {
    const now = performance.now();
    if (now < next || !shown(el)) return;
    next = now + 1500 + Math.random() * 700;
    const c = CAST[who], p = document.createElement("div");
    p.dataset.eidBreath = "";
    p.style.cssText = "position:absolute;left:0;top:0;width:8px;height:4px;background:#fff;border:1px solid #6d8bb0;border-radius:3px";
    const at = `translate(${2 * GC + 9}px,${2 * (c.hy + 5)}px)`;
    el.fl.appendChild(p);
    run.fx(p, [{ transform: `${at} translate(0px,0px)`, opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: `${at} translate(8px,-3px)`, opacity: 0 }],
      { duration: 1100, easing: "ease-out", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
  };
}
// The wind blows to the left of the screen, whichever way one faces.
function windSide(a) {
  const f = a.el.querySelector('[data-look="windF"]'), b = a.el.querySelector('[data-look="windB"]');
  if (f && b) { f.style.display = a.d > 0 ? "none" : ""; b.style.display = a.d > 0 ? "" : "none"; }
}
function pose(X, a, name, d) { a.pose = name; a.el.dataset.pose = name; X.C.pose(a, F[name], d || a.d); windSide(a); }
// Another sheet (the sleeves, turned up).
function change(X, a, variant) { a.el.dataset.sheet = variant; X.C.swap(a, X.S[sheetKey(X, a.who, variant)]); }
// Carry pose: the walk that holds something.
function carry(X, a, kind) { a.carry = kind === "plate" ? F.hw0 : kind === "tip" ? F.tip0 : kind === "lead" ? F.lead : null; a.still = null; a.rest = kind === "plate" ? "hold" : kind === "lead" ? "lead" : "stand"; }
async function walkTo(X, a, x, d, speed) {
  if (Math.abs(x - a.x) > 2) {
    const s = speed || Math.max(a.speed, Math.abs(x - a.x) / 4) * (X.look.hurry ? 1.4 : 1);
    a.d = x > a.x ? 1 : -1;
    windSide(a);
    await $(X.C.walk(a, X.leg, x, s));
  }
  pose(X, a, a.rest || "stand", d || a.d);
  return true;
}
async function fadeTo(X, a, on, ms = 400) {
  const at = X.C.at(a, a.x, a.y);
  return $(X.C.move(a.el, [{ ...at, opacity: on ? 0 : 1 }, { ...at, opacity: on ? 1 : 0 }], ms));
}
const hide = (X, a) => { a.el.style.visibility = "hidden"; };
// In from the card's end at `from`, one after the other, a body apart, each
// to its place. list: [a, x, facing]
async function enter(X, from, list, dirIn) {
  const step = 44 / (90 * (X.look.hurry ? 1.4 : 1)) * 1000;
  list.forEach(([a]) => { X.C.place(a, from, X.y, dirIn); hide(X, a); });
  const all = list.map(async ([a, x, d], i) => {
    await $(X.C.wait(i * step));
    a.el.style.visibility = "";
    pose(X, a, a.rest || "stand", dirIn);
    await fadeTo(X, a, true, 300);
    await walkTo(X, a, x, d || dirIn, 90 * (X.look.hurry ? 1.4 : 1));
  });
  await Promise.all(all);
}
// Out at the card's end `to`, the nearest first, a body apart.
async function goOff(X, to, list) {
  const d = to > list[0].x ? 1 : -1, sorted = list.slice().sort((p, q) => d * (q.x - p.x));
  await Promise.all(sorted.map(async (a, i) => {
    pose(X, a, a.rest || "stand", d);
    await $(X.C.wait(i * 420));
    await walkTo(X, a, to, d, Math.max(80, Math.abs(to - a.x) / 4) * (X.look.hurry ? 1.4 : 1));
    await fadeTo(X, a, false, 300);
    a.el.remove();
  }));
  return true;
}
// ---- things in hands
// The screen place of a hand of a, in pose p.
const handAt = (a, p, side = 1) => onActor(a, handPx(a.who, p, side));
// A thing worn by a, its middle at local (x, y).
function wear(X, a, key, x, y, f = 0) {
  const sp = X.S[key], el = wearFrame(a.el, sp, x - sp.w / 2, y - sp.h / 2, key, f);
  el.dataset.eid = key;
  el.sfMid = [x, y];
  el.sfBase = [x, y];
  el.sfSp = sp;
  return el;
}
const inHand_ = (X, a, key, p, side = 1, dx = 0, dy = 0, f = 0) => { const [x, y] = handPx(a.who, p, side); return wear(X, a, key, x + dx, y + dy, f); };
// Move a worn thing to local (x, y).
async function slide(X, el, x, y, ms = 500) {
  const [bx, by] = el.sfBase, [x0, y0] = el.sfMid;
  el.sfMid = [x, y];
  el.style.transform = `translate(${x - bx}px,${y - by}px)`;
  return $(X.C.move(el, [{ transform: `translate(${x0 - bx}px,${y0 - by}px)` }, { transform: `translate(${x - bx}px,${y - by}px)` }], ms, "ease-in-out"));
}
const slideHand = (X, a, el, p, ms, side = 1, dx = 0, dy = 0) => { const [x, y] = handPx(a.who, p, side); return slide(X, el, x + dx, y + dy, ms); };
// Local (in a's box) of a screen point.
const toLocal = (a, s) => [a.d > 0 ? s.x - (a.x - a.w / 2) : a.x + a.w / 2 - s.x, s.y - (a.y - a.h + 2)];
// The same thing, now b's: taken off a and worn by b where it is on screen.
function pass(X, el, a, b, key, f = 0) {
  const s = onActor(a, el.sfMid), [x, y] = toLocal(b, s);
  el.remove();
  return wear(X, b, key, x, y, f);
}
async function vanish(X, el, ms = 350) {
  await $(X.C.move(el, [{ transform: el.style.transform || "none", opacity: 1 }, { transform: el.style.transform || "none", opacity: 0 }], ms));
  el.remove();
  return true;
}
const beats = async (X, n, ms, f) => { for (let i = 0; i < n; i++) { f(i); await $(X.C.wait(ms)); } };

// ---- the scenes
// The table, standing from the first frame; frame k.
function tableAt(X, k) {
  const key = X.narrow ? "tabN0" : "tabW0", a = X.C.actor(X.S[key], "table");
  X.C.place(a, X.x0 + (X.narrow ? 120 : 156), X.y, 1);
  X.C.pose(a, k, 1);
  a.key = key;
  return a;
}
const seats = (X) => (X.narrow ? { girl: 80, boy: 116, mother: 160 } : { girl: 96, father: 132, boy: 166, mother: 204 });
function family(X, list, table) {
  const m = {};
  for (const w of list) if (!(X.narrow && (w === "father" || w === "uncle"))) m[w] = who_(X, w);
  if (table) table.el.parentNode.appendChild(table.el); // in front of those who sit at it
  return m;
}

// Night: the clothes on the door; the boy in pyjamas comes to see.
async function hangers(X) {
  const { C } = X, boy = who_(X, "boy", "Pj");
  const far = X.x0 + firstBox(X.H.room).data.rw - 68, at = X.x0 + 76;
  carry(X, boy, "tip");
  C.place(boy, far, X.y, -1);
  pose(X, boy, "stand", -1);
  await fadeTo(X, boy, true, 600);
  await walkTo(X, boy, at, -1, 55);
  await $(C.wait(700));
  const sleeve = () => firstBox(X.H.room).el.querySelector("[data-sleeve]");
  const turn = (from, to, ms) => { const el = sleeve(); if (!el) return; el.style.transform = `rotate(${to}deg)`; X.run.fx(el, [{ transform: `rotate(${from}deg)` }, { transform: `rotate(${to}deg)` }], { duration: ms, easing: "ease-in-out" }); };
  // he strokes the sleeve
  pose(X, boy, "reach", -1);
  turn(84, 55, 500);
  await $(C.wait(600));
  await beats(X, 4, 450, (i) => pose(X, boy, i % 2 ? "reach" : "reachLo", -1));
  // and holds it against his own arm
  pose(X, boy, "held", -1);
  const ang = 24; // along his arm
  turn(55, ang, 700);
  await $(C.wait(900));
  pose(X, boy, "nod", -1);
  await $(C.wait(700));
  pose(X, boy, "held", -1);
  await $(C.wait(900));
  turn(ang, 84, 700);
  pose(X, boy, "stand", -1);
  await $(C.wait(500));
  // back to bed: at the door he turns round, once more
  await walkTo(X, boy, far, 1, 55);
  pose(X, boy, "stand", -1);
  await $(C.wait(1800));
  pose(X, boy, "up2", -1);
  await $(C.wait(600));
  await fadeTo(X, boy, false, 600);
  return true;
}
// Dawn: the sleeves.
async function dress(X) {
  const { C } = X;
  const m = family(X, ["father", "boy", "girl", "mother"]);
  if (m.boy) change(X, m.boy, "Long");
  const at = X.narrow ? { boy: 86, girl: 130, mother: 166 } : { father: 84, boy: 118, girl: 166, mother: 214 };
  await enter(X, X.r, Object.keys(m).map((k) => [m[k], X.x0 + at[k], -1]), -1);
  const { father, boy, girl, mother } = m;
  // 1: his hands are lost in the sleeves
  await $(C.wait(500));
  await beats(X, 2, 1300, () => pose(X, boy, "up", -1));
  pose(X, boy, "reach", -1);
  await $(C.wait(900));
  // 2: the sleeves turned up, once, twice (the father; with no room for him, the mother)
  const helper = father || mother;
  if (father) pose(X, father, "kn", 1);
  else await walkTo(X, mother, boy.x - 36, 1);
  pose(X, boy, "reach", -1);
  for (const v of ["Half", ""]) {
    pose(X, helper, father ? "knR" : "reachLo", 1);
    await $(C.wait(700));
    await beats(X, 2, 250, (i) => pose(X, helper, father ? (i % 2 ? "knR" : "kn") : (i % 2 ? "reachLo" : "reach"), 1));
    pose(X, helper, father ? "knR" : "reachLo", 1);
    change(X, boy, v);
    await $(C.wait(900));
  }
  pose(X, helper, father ? "kn" : "stand", 1);
  pose(X, boy, "up", -1); // ten fingers
  await $(C.wait(1800));
  pose(X, boy, "stand", 1);
  if (!father) await walkTo(X, mother, X.x0 + at.mother, -1);
  // 3: the girl spins, the gold hem flies out
  for (let i = 0; i < 10; i++) { pose(X, girl, i % 2 ? "spin1" : "spin0", i % 4 < 2 ? -1 : 1); await $(C.wait(260)); }
  pose(X, girl, "stand", -1);
  pose(X, boy, "stand", 1);
  await $(C.wait(500));
  await beats(X, 2, 600, () => { pose(X, girl, "up2", -1); pose(X, boy, "up2", 1); });
  pose(X, girl, "nod", -1); pose(X, boy, "up2", 1);
  await $(C.wait(700));
  pose(X, girl, "nod", -1); pose(X, boy, "nod", 1);
  await $(C.wait(600));
  pose(X, girl, "stand", -1); pose(X, boy, "stand", 1);
  await $(C.wait(300));
  pose(X, girl, "nod", -1); pose(X, boy, "nod", 1);
  await $(C.wait(600));
  pose(X, girl, "stand", -1); pose(X, boy, "stand", 1);
  if (father) pose(X, father, "stand", 1);
  await $(C.wait(600));
  await outOfDoor(X, Object.values(m));
  return true;
}
// The family sits down to the table.
async function sitDown(X, m, at) {
  await enter(X, X.r, ["girl", "father", "boy", "mother"].filter((k) => m[k]).map((k) => [m[k], X.x0 + at[k], k === "mother" ? -1 : 1]), -1);
  for (const [k, a] of Object.entries(m)) pose(X, a, "sit", k === "mother" ? -1 : 1);
  for (const [k, a] of Object.entries(m)) X.C.place(a, a.x, X.y - (k === "boy" ? 8 : 4), k === "mother" ? -1 : 1); // on cushions
}
const standUp = (X, list) => list.forEach((a) => X.C.place(a, a.x, X.y, a.d));
// Out by the house door at the room's end: it opens, they go, it shuts.
async function outOfDoor(X, list) {
  setFrameDoor(X, 1);
  await goOff(X, X.x0 + 38, list);
  setFrameDoor(X, 0);
  await $(X.C.wait(500));
}
const tableAway = async (X, table) => { await fadeTo(X, table, false, 600); table.el.remove(); };
async function breakfast(X) {
  const { C } = X, table = tableAt(X, 0), m = family(X, ["girl", "father", "boy", "mother"], table), at = seats(X);
  await sitDown(X, m, at);
  const { girl, father, boy, mother } = m, breaker = father || mother, bd = father ? 1 : -1;
  // 1: the mother pours tea
  await $(C.wait(400));
  pose(X, mother, "sitPour", -1);
  // she takes the pot from the table, and lifts it
  const spot = { x: table.x - table.w / 2 + 2 + 2 * SPOTS(X.narrow ? TABW.narrow : TABW.wide).pot + 12, y: table.y - 22 };
  const pot = wear(X, mother, "teapot", ...toLocal(mother, spot));
  X.C.pose(table, 4, 1);
  await slideHand(X, mother, pot, "sitPour", 700, 1, -4, 2);
  setFrame(pot, X.S.teapot, 1);
  const stream = wear(X, mother, "sugar", ...handPx("mother", "sitPour"));
  stream.style.visibility = "hidden";
  const tea = document.createElement("div");
  tea.style.cssText = `position:absolute;left:${handPx("mother", "sitPour")[0] + 7}px;top:${handPx("mother", "sitPour")[1] + 3}px;width:2px;height:9px;background:#a85a1c`;
  tea.dataset.eidTea = "";
  mother.el.fl.appendChild(tea);
  X.run.fx(tea, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
  await $(C.wait(1800));
  tea.remove(); stream.remove();
  setFrame(pot, X.S.teapot, 0);
  await $(C.wait(300));
  await slide(X, pot, ...toLocal(mother, spot), 600);
  X.C.pose(table, 0, 1);
  pot.style.visibility = "hidden"; // no fading second pot over the table's
  pot.remove();
  pose(X, mother, "sit", -1);
  // 2: the bread broken, a piece for everybody
  pose(X, breaker, "sitBreak", bd);
  X.C.pose(table, 1, 1);
  const bread = inHand_(X, breaker, "bread", "sitBreak", 1, 0, -4);
  await $(C.wait(1200));
  setFrame(bread, X.S.bread, 1);
  await $(C.wait(1300));
  const got = {};
  const others = [girl, boy, mother].filter((a) => a && a !== breaker);
  for (const a of others) {
    const far = a === mother;
    const d = a.x > breaker.x ? 1 : -1, mine = far && father ? "sitFar" : "sitR", theirs = far && father ? "sitFar" : "sitR";
    pose(X, breaker, mine, d);
    const piece = inHand_(X, breaker, "piece", mine);
    pose(X, a, theirs, -d);
    const [tx, ty] = toLocal(breaker, handAt(a, theirs));
    const [hx, hy] = handPx(breaker.who, mine);
    await slide(X, piece, Math.round((hx + tx) / 2), Math.round((hy + ty) / 2), 350);
    await $(C.wait(450)); // both hold it
    const own = pass(X, piece, breaker, a, "piece");
    await slideHand(X, a, own, theirs, 200);
    pose(X, a, "sitHold", -d);
    await slideHand(X, a, own, "sitHold", 250);
    got[a.who] = own;
  }
  pose(X, breaker, "sitHold", bd);
  setFrame(bread, X.S.bread, 0);
  await vanish(X, bread, 250);
  got[breaker.who] = inHand_(X, breaker, "piece", "sitHold");
  // all hold theirs and look at each other
  const all = Object.values(m), face = (a) => (a === mother ? -1 : 1);
  for (const a of all) pose(X, a, "sitHold", face(a));
  await $(C.wait(900));
  if (father) { pose(X, father, "sitHold", -1); got.father.remove(); got.father = inHand_(X, father, "piece", "sitHold"); }
  pose(X, boy, "sitLook", 1);
  got.boy.remove(); got.boy = inHand_(X, boy, "piece", "sitHold");
  await $(C.wait(1400));
  for (const a of all) pose(X, a, "sitHold", face(a));
  await $(C.wait(700));
  // 3: they bite, all at the same time
  const bite = async (p, f) => {
    const moving = all.map((a) => { pose(X, a, p, face(a)); return slideHand(X, a, got[a.who], p, 250); });
    await Promise.all(moving);
    if (f) for (const a of all) setFrame(got[a.who], X.S.piece, 1);
    await $(C.wait(700));
  };
  await bite("sitBite", false);
  await bite("sitHold", false);
  await bite("sitBite", true);
  await bite("sitHold", false);
  // the boy: one piece in each hand
  pose(X, boy, "sitBoth", 1);
  const second = inHand_(X, boy, "piece", "sitBoth", -1);
  await $(C.wait(800));
  pose(X, boy, "sitBite", 1);
  await slideHand(X, boy, got.boy, "sitBite", 250);
  await $(C.wait(500));
  pose(X, boy, "sitBite2", 1);
  await Promise.all([slideHand(X, boy, got.boy, "sitHold", 250), slideHand(X, boy, second, "sitBite2", 250, -1)]);
  await $(C.wait(600));
  pose(X, boy, "sitBoth", 1);
  await Promise.all([slideHand(X, boy, got.boy, "sitBoth", 200), slideHand(X, boy, second, "sitBoth", 200, -1)]);
  await $(C.wait(900));
  await Promise.all([...Object.values(got), second].map((el) => vanish(X, el)));
  standUp(X, all); // up from the cushions
  await outOfDoor(X, all);
  await tableAway(X, table);
  return true;
}
async function cookies(X) {
  const { C } = X, table = tableAt(X, 2), m = family(X, ["girl", "father", "boy", "mother"], table), at = seats(X);
  Object.assign(at, X.narrow ? { boy: 130, mother: 158 } : { boy: 170, mother: 194 }); // clear of the lamp
  const lx = 2 + 2 * ((X.narrow ? TABW.narrow : TABW.wide) - 5);
  if (X.wx.lamp || X.ctx.phase === "night") table.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(44, lx, 8, { opacity: 0.85 }));
  await sitDown(X, m, at);
  const { girl, father, boy, mother } = m;
  await $(C.wait(500));
  // sugar on his cheek, and her thumb
  const cheek = wear(X, boy, "sugar", 2 * GC + 14, 2 * (CAST.boy.hy + 5) + 2);
  await $(C.wait(1200));
  pose(X, mother, "cheek", -1);
  await $(C.wait(700));
  await slide(X, cheek, cheek.sfMid[0] - 4, cheek.sfMid[1] - 2, 350);
  await vanish(X, cheek);
  // sugar on her chin, and his
  pose(X, mother, "sit", -1);
  const chin = wear(X, mother, "sugar", 2 * GC + 8, 2 * (CAST.mother.hy + SIT.mother + 7) + 2);
  await $(C.wait(1100));
  pose(X, boy, "chin", 1);
  pose(X, mother, "sitNod", -1);
  await slide(X, chin, chin.sfMid[0], chin.sfMid[1] + 2, 200);
  await $(C.wait(700));
  await slide(X, chin, chin.sfMid[0] + 4, chin.sfMid[1], 350);
  await vanish(X, chin);
  pose(X, mother, "sit", -1);
  // asleep against her, half a cookie in his hand
  pose(X, boy, "holdB", 1);
  const half = inHand_(X, boy, "cookie", "holdB", -1, 0, -2, 1);
  await $(C.wait(1500));
  await walkTo(X, boy, boy.x + 2, 1, 20);
  pose(X, boy, "sleep", 1);
  await slideHand(X, boy, half, "sleep", 500, -1, 0, -2);
  await $(C.wait(2200));
  // the father takes it out of his fingers and eats it
  const eater = father || girl || mother;
  if (eater !== mother) {
    pose(X, eater, "sitR", 1);
    await $(C.wait(300));
    const s = handAt(eater, "sitR"), [bx, by] = toLocal(boy, s);
    await $(C.wait(600));
    const [hx, hy] = handPx("boy", "sleep", -1);
    await slide(X, half, Math.round((hx + bx) / 2), Math.round((hy + by) / 2), 350);
    const own = pass(X, half, boy, eater, "cookie", 1);
    pose(X, boy, "sleep2", 1); // his arm sinks
    await slideHand(X, eater, own, "sitR", 250);
    await $(C.wait(500));
    // two bites: smaller after the first, gone after the second, and white
    // sugar left at the lips
    const to = async (p) => { pose(X, eater, p, 1); await slideHand(X, eater, own, p, 400); };
    await to("sitBite");
    await $(C.wait(600));
    setFrame(own, X.S.cookie, 2);
    const lips = wear(X, eater, "lipSugar", 2 * GC + 6, 2 * (CAST[eater.who].hy + SIT[eater.who] + 5) + 3);
    await to("sitR"); // held out: the smaller piece is seen
    await $(C.wait(1100));
    await to("sitBite");
    await $(C.wait(600));
    await vanish(X, own, 300);
    pose(X, eater, "sit", 1);
    await $(C.wait(2200));
    await vanish(X, lips);
    pose(X, eater, "sitNod", 1);
  }
  await $(C.wait(2000));
  const goers = [girl, father].filter(Boolean);
  if (goers.length) { standUp(X, goers); await outOfDoor(X, goers); }
  await $(C.wait(600));
  await Promise.all([mother, boy, table].map((a) => fadeTo(X, a, false, 900)));
  return true;
}

// The plate in the mother's hands: what is left of the cookies, under a cloth in the wet.
function plateOn(X, a) {
  carry(X, a, "plate");
  X.run.wear(a.el, X.S[X.wx.cape ? "cloth" : X.P.cookies === "heap" ? "plate" : "halfPlate"], undefined, undefined, "cookies");
  X.C.pose(a, F.hold, a.d);
}
async function visit(X) {
  const { C } = X, D = X.x0 + X.doorAt, second = X.P.visits > 0, W = X.wx;
  const m = family(X, ["mother", "father", "boy", "girl"]);
  const { mother, father, boy, girl } = m;
  plateOn(X, mother);
    const at = X.narrow ? { girl: -30, boy: -66, mother: -108 } : W.storm ? { girl: -34, boy: -66, father: -96, mother: -128 } : { girl: -40, boy: -82, father: -124, mother: -172 };
  await enter(X, X.l, [girl, boy, father, mother].filter(Boolean).map((a) => [a, D + at[a.who], 1]), 1);
  if (W.storm && father) { pose(X, father, "handF", 1); pose(X, boy, "handB", 1); await $(C.wait(2600)); pose(X, father, "stand", 1); pose(X, boy, "stand", 1); }
  // 1: the girl knocks
  await walkTo(X, girl, D - 12, 1);
  await beats(X, 6, 260, (i) => pose(X, girl, i % 2 ? "knock2" : "knock", 1));
  pose(X, girl, "stand", 1);
  await walkTo(X, girl, D + 18, -1); // out of her brother's way
  // the boy wants to knock too, and is lifted up
  pose(X, boy, "up", 1);
  await $(C.wait(700));
  const lifter = father;
  const bx = D - 30;
  if (lifter) await walkTo(X, lifter, bx - 26, 1);
  await walkTo(X, boy, bx, 1);
  const rise_ = async (to, ms, ease) => {
    await $(C.move(boy.el, [C.at(boy, boy.x, boy.y), C.at(boy, boy.x, to)], ms, ease));
    boy.y = to;
    C.place(boy, boy.x, to, 1);
  };
  if (lifter) {
    pose(X, lifter, "lift", 1);
    pose(X, boy, "raised", 1);
    await rise_(X.y - 20, 500, "ease-out");
    await beats(X, 6, 260, (i) => { pose(X, boy, i % 2 ? "raised" : "knock", 1); });
    await rise_(X.y, 450, "ease-in");
    pose(X, lifter, "stand", 1);
  } else { // nobody to lift him: he hops up to reach it, three times
    for (let i = 0; i < 3; i++) {
      pose(X, boy, "knock", 1);
      await rise_(X.y - 14, 230, "ease-out");
      pose(X, boy, "knock2", 1);
      await rise_(X.y, 230, "ease-in");
      pose(X, boy, "stand", 1);
      await $(C.wait(200));
    }
  }
  pose(X, boy, "stand", 1);
  // they step back from the door, the boy nearest: the door's side is left free
  await Promise.all([
    walkTo(X, girl, D + (X.narrow ? -130 : -170), 1),
    walkTo(X, boy, D + (X.narrow ? -96 : -100), 1),
    ...(lifter ? [walkTo(X, lifter, D - 134, 1), walkTo(X, mother, D - 206, 1)] : [walkTo(X, mother, D - 164, 1)]),
  ]);
  // 2: the door opens: the grandmother (the second time the uncle) spreads the arms
  setFrameDoor(X, 1);
  mark(X, "visits", X.P.visits + 1);
  const host = who_(X, second ? "uncle" : "grandma"), other = who_(X, second ? "grandma" : "uncle");
  const g = second ? other : host, uncle = second ? host : other;
  hide(X, other);
  C.place(host, D, X.y, -1);
  pose(X, host, "stand", -1);
  await fadeTo(X, host, true, 500);
  await walkTo(X, host, D - 44, -1, 60);
  other.el.style.visibility = "";
  C.place(other, D + (second ? 20 : 2), X.y, -1);
  pose(X, other, "stand", -1);
  await fadeTo(X, other, true, 500);
  pose(X, host, "wide", -1);
  await $(C.wait(1100));
  pose(X, host, second ? "wide" : "knW", -1);
  await $(C.wait(700));
  // the boy runs into them
  await walkTo(X, boy, host.x - (second ? 24 : 22), 1, 130);
  pose(X, boy, "wide", 1);
  pose(X, host, second ? "hug" : "knH", -1);
  await walkTo(X, boy, host.x - 16, 1, 40);
  pose(X, boy, "hug", 1);
  pose(X, host, second ? "hug" : "knH", -1);
  await $(C.wait(2200));
  // the uncle and the father: one shoulder, then the other
  if (father) {
    pose(X, host, second ? "stand" : "knH", -1);
    if (second) { await walkTo(X, boy, D - 104, 1); await walkTo(X, host, D - 20, -1); }
    await walkTo(X, father, uncle.x - 18, 1);
    pose(X, father, "hug", 1); pose(X, uncle, "hug", -1);
    father.el.parentNode.appendChild(father.el);
    await $(C.wait(1400));
    pose(X, father, "stand", 1); pose(X, uncle, "stand", -1);
    await $(C.wait(350));
    father.el.parentNode.appendChild(uncle.el);
    pose(X, father, "hugB", 1); pose(X, uncle, "hugB", -1);
    await $(C.wait(1400));
    pose(X, father, "stand", 1); pose(X, uncle, "stand", -1);
  }
  // 3: two closed hands
  const giver = host;
  pose(X, boy, "stand", 1);
  pose(X, giver, "stand", -1);
  const gx = D - (X.narrow ? 58 : 84);
  const moves = [];
  if (father) moves.push(walkTo(X, father, D - 16, 1));
  if (second) moves.push(walkTo(X, g, D + 22, -1));
  else moves.push(walkTo(X, uncle, D + 20, -1));
  moves.push(walkTo(X, giver, gx, -1), walkTo(X, boy, gx + 44, -1));
  await Promise.all(moves);
  const taker = async (kid, side) => {
    await walkTo(X, kid, gx + side * 42, -side);
    pose(X, giver, "chest", side); // into the pocket
    await $(C.wait(700));
    pose(X, giver, "fists", side);
    await $(C.wait(900));
  };
  await taker(girl, -1);
  pose(X, girl, "reachHi", 1); // she taps one
  await $(C.wait(700));
  pose(X, giver, "open", -1); // empty
  pose(X, girl, "stand", 1);
  await $(C.wait(1400));
  pose(X, giver, "fists", -1);
  await $(C.wait(600));
  pose(X, girl, "reachLo", 1); // the other
  await $(C.wait(700));
  const gift = async (kid, side) => {
    const note = inHand_(X, giver, "note", "fists", -1, 0, -4);
    await $(C.wait(1000));
    pose(X, kid, "reach", -side);
    const [tx, ty] = toLocal(giver, handAt(kid, "reach"));
    const [hx, hy] = handPx(giver.who, "fists", -1);
    await slide(X, note, Math.round((hx + tx) / 2), Math.round((hy + ty) / 2) - 2, 350);
    await $(C.wait(450));
    const own = pass(X, note, giver, kid, "note");
    await slideHand(X, kid, own, "reach", 200);
    pose(X, giver, "stand", side);
    return own;
  };
  const n1 = await gift(girl, -1);
  pose(X, girl, "look", 1);
  await slideHand(X, girl, n1, "look", 350);
  await $(C.wait(800));
  // the boy gets one too, and looks at it from both sides
  await taker(boy, 1);
  pose(X, boy, "reach", -1);
  await $(C.wait(600));
  const n2 = await gift(boy, 1);
  pose(X, boy, "look", -1);
  await slideHand(X, boy, n2, "look", 350);
  for (const f of [1, 0, 1]) { await $(C.wait(800)); setFrame(n2, X.S.note, f); pose(X, boy, f ? "look" : "reach", -1); await slideHand(X, boy, n2, f ? "look" : "reach", 150); }
  await $(C.wait(800));
  // into their pockets: the hand takes each to the chest
  pose(X, boy, "chest", -1); pose(X, girl, "chest", 1);
  await Promise.all([slideHand(X, girl, n1, "chest", 450), slideHand(X, boy, n2, "chest", 450)]);
  await $(C.wait(500));
  await Promise.all([vanish(X, n1), vanish(X, n2)]);
  await $(C.wait(500));
  // in at the door, one after the other
  const goIn = [other, giver, boy, father, girl, mother].filter(Boolean).sort((a, b) => b.x - a.x);
  await Promise.all(goIn.map(async (a, i) => {
    await $(C.wait(i * 520));
    pose(X, a, a.rest || "stand", D > a.x ? 1 : -1);
    await walkTo(X, a, D, D > a.x ? 1 : -1, Math.max(70, Math.abs(D - a.x) / 2.5));
    await fadeTo(X, a, false, 350);
    a.el.remove();
  }));
  setFrameDoor(X, 0);
  await $(C.wait(700));
  return true;
}
const setFrameDoor = (X, open) => { const d = X.H.door || X.H.room; if (d) fadeFrame(X.run, d, open, 500, "open").catch(() => {}); };
const mark = (X, k, v) => diaryMark(X.D, k, v);

async function fair(X) {
  const { C, S } = X, D = X.x0 + X.doorAt;
  const man = who_(X, "man");
  C.place(man, D - 26, X.y, -1);
  pose(X, man, "stand", -1);
  await fadeTo(X, man, true, 500);
  const m = family(X, ["mother", "father", "boy", "girl"]);
  const { mother, father, boy, girl } = m;
  const at = X.narrow ? { girl: -64, boy: -102, mother: -144 } : { girl: -64, boy: -100, mother: -138, father: -178 };
  await enter(X, X.l, [girl, boy, mother, father].filter(Boolean).map((a) => [a, D + at[a.who], 1]), 1);
  // the balloon, twisted
  pose(X, man, "look", -1);
  const b = inHand_(X, man, "long", "look", 1, 2, -2);
  await $(C.wait(1400));
  const remake = (key, el) => { const [x, y] = el.sfMid; el.remove(); return wear(X, man, key, x, y); };
  const squeak = () => { const h = handAt(man, "look"); rise(X.run, X.run.stage, S.squeak, h.x - 4, h.y - 8, { up: 16, ms: 900, clear: true }); };
  squeak();
  let bal = remake("twist", b);
  pose(X, boy, "ears", 1);
  await $(C.wait(600));
  squeak();
  await beats(X, 4, 300, (i) => pose(X, man, i % 2 ? "look" : "hold", -1));
  await $(C.wait(500));
  pose(X, man, "look", -1);
  squeak();
  bal = remake("dog", bal);
  await $(C.wait(1400));
  pose(X, boy, "stand", 1);
  // to the girl: both hold it a moment
  pose(X, man, "reach", -1);
  pose(X, girl, "reach", 1);
  const tail = (p) => { const [x, y] = handPx("girl", p); return [x + 13, y + 1]; };
  const [hx, hy] = handPx("man", "reach"), [tx, ty] = toLocal(man, handAt(girl, "reach"));
  await slide(X, bal, Math.round((hx + tx) / 2), Math.round((hy + ty) / 2), 500);
  await $(C.wait(700));
  let dog = pass(X, bal, man, girl, "dog");
  await slide(X, dog, ...tail("reach"), 300);
  pose(X, man, "stand", -1);
  // she leads it along the edge by its tail
  carry(X, girl, "lead");
  pose(X, girl, "lead", -1);
  await slide(X, dog, ...tail("lead"), 350);
  inHand_(X, girl, "fist", "lead");
  if (X.wx.wind) {
    dog.style.transformOrigin = "4px 14px";
    X.run.fx(dog, [{ rotate: "0deg" }, { rotate: "-22deg" }, { rotate: "3deg" }], { duration: 700, iterations: 14 });
  }
  const far = X.l + 34;
  await walkTo(X, girl, far, -1, 42);
  pose(X, girl, "lead", 1);
  // the boy: me too
  await walkTo(X, boy, D - 58, 1);
  await beats(X, 3, 450, (i) => pose(X, boy, i % 2 ? "stand" : "chest", 1));
  pose(X, boy, "chest", 1);
  pose(X, man, "look", -1);
  let h = inHand_(X, man, "long", "look", 1, 2, -2);
  await $(C.wait(900));
  squeak();
  h = remake("hat", h);
  await $(C.wait(1100));
  pose(X, boy, "stand", 1);
  pose(X, man, "reach", -1);
  const head = { x: boy.x + 2, y: boy.y - boy.h + 2 + 2 * CAST.boy.hy + 2 };
  await slide(X, h, ...toLocal(man, { x: head.x, y: head.y - 4 }), 700);
  await $(C.wait(400));
  const hat = pass(X, h, man, boy, "hat");
  hat.dataset.on = "head";
  pose(X, man, "stand", -1);
  await $(C.wait(1200));
  // and it slides down to his nose
  await slide(X, hat, hat.sfMid[0], hat.sfMid[1] + 4, 900);
  hat.dataset.on = "nose";
  await $(C.wait(700));
  pose(X, boy, "up", 1);
  await $(C.wait(1800));
  pose(X, boy, "stand", 1);
  const rest = [mother, father, girl, boy].filter(Boolean);
  await goOff(X, X.l, rest);
  await fadeTo(X, man, false, 500);
  return true;
}
const SCENES = { hangers, dress, breakfast, visit, fair, cookies };

// Without a card for it: the family along the bottom, the plate in the mother's hands.
async function along(X, side) {
  const { C } = X;
  const list = ["girl", "boy", "father", "mother"].map((w) => who_(X, w));
  plateOn(X, list[3]);
  const ms = Math.min(40000, ((innerWidth + 200) / (X.look.hurry ? 95 : 65)) * 1000);
  list.forEach((a, i) => C.place(a, side > 0 ? -40 - i * 46 : innerWidth + 40 + i * 46, innerHeight - 2, side));
  await Promise.all(list.map(async (a) => {
    windSide(a);
    a.d = side;
    const to = side > 0 ? innerWidth + 140 : -140;
    await $(C.walk(a, null, to, Math.abs(innerWidth + 180) / (ms / 1000)));
  }));
  return true;
}

// ---- the stage
const NEED = { room: ROOM.wide, roomN: ROOM.narrow, edge: 200, wide: 260 };
const roomScene = (s) => s === "hangers" || s === "dress" || s === "breakfast" || s === "cookies";
// The card for a scene: [card, narrow] or null.
function choose(cards, own) {
  const ok = cards.filter((c) => c.width >= NEED.edge && c.room >= ROOM.h && c.top < innerHeight * 0.95);
  if (!ok.length) return null;
  const wide = ok.filter((c) => c.width >= NEED.wide);
  let list = wide.length ? wide : ok;
  const others = list.filter((c) => c.el !== own);
  if (others.length) list = others;
  return { card: blankFirst(byTop(list), { w: list[0].width, up: ROOM.h - 2 })[0], narrow: !wide.length };
}
function clearStage(H) {
  for (const k of ["room", "door", "stand"]) if (H[k]) { DECOR.retire(H[k]); H[k] = null; }
}

async function eid(run, ctx) {
  const S = sprites(), H = run.eid || (run.eid = {});
  const D = diaryOf(run, "eidDate");
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st), wx = weatherOf(ctx), scene = P.now;
  const X = { run, ctx, S, H, P, D, wx, look: LOOKS.of(ctx) };
  const pick = choose(DECOR.forPass(run.owner), ownCard(run));
  let box_ = null;
  if (pick) {
    const c = pick.card, narrow = pick.narrow;
    X.narrow = narrow;
    X.indoors = roomScene(scene);
    if (X.indoors) X.look = LOOKS.of(ctx, { indoor: true });
    X.leg = X.indoors ? null : { c }; // footprints and splashes on this card
    let want, data, at, size, html;
    if (roomScene(scene)) {
      const rw = Math.min(c.width - 4, narrow ? NEED.roomN - 4 : NEED.room);
      want = "room"; size = { w: rw, h: ROOM.h }; data = { wx, rw, hangers: scene === "hangers", way: scene === "hangers", open: 0 }; at = 0.5; html = roomHtml;
    } else if (scene === "visit") {
      want = "door"; size = DOORBOX; data = { wx, open: 0, red: P.visits > 0 }; at = (c.width - DOORBOX.w / 2 - 2) / c.width; html = (S_, d) => doorHtml(S_, d, 38);
    } else {
      want = "stand"; size = STANDBOX; data = { wx }; at = (c.width - STANDBOX.w / 2 - 2) / c.width; html = standHtml;
    }
    const key = `${want} ${scene} ${rwKey(c)}`;
    if (!(H[want] && H.key === key && propLive(H[want]) && firstBox(H[want]))) {
      const old = H.room || H.door || H.stand;
      clearStage(H);
      if (old && !(await run.sleep(2100))) return;
      H.key = key;
      H[want] = run.decorate(spec(`eid-${want}`, size, c, at, data, html, want === "room" ? rain(run) : null));
    } else { Object.assign(H[want].data, data); DECOR.redraw(H[want]); }
    box_ = firstBox(H[want]);
    if (box_) {
      X.x0 = box_.x;
      X.doorAt = want === "door" ? 38 : 40;
      X.y = c.top - (c.cap ? 2 : 0);
      X.l = c.l + 16;
      X.r = c.r - 16;
    }
  }
  diaryMark(D, `n${P.cell}`, (D.st[`n${P.cell}`] || 0) + 1);
  if (!box_) {
    clearStage(H);
    const side = (H.seq = (H.seq || 0) + 1) % 2 ? 1 : -1;
    await castPass(run, { side, legs: null, stand: F.stand }, async (C) => along({ ...X, C }, side));
    return run.sleep(2500);
  }
  const c = box_.card;
  await castPass(run, { legs: [{ c, x0: X.l, x1: X.r, y: c.top }], stand: F.stand, speed: 70 }, async (C) => SCENES[scene]({ ...X, C }));
  return run.sleep(1500);
}
const rwKey = (c) => Math.round(c.width);
// Rain and snow past the window.
const rain = (run) => (b) => {
  if (!b.data.wx.fall) return;
  b.el.querySelectorAll("[data-drop]").forEach((d, i) => run.fx(d, [{ transform: "translateY(-30px)" }, { transform: "translateY(30px)" }],
    { duration: b.data.wx.fall === 3 ? 3200 : b.data.wx.fall === 2 ? 600 : 900, delay: -i * 137, iterations: Infinity }));
};

defineSeason({
  id: "eid-al-fitr-us",
  name: "Eid al-Fitr",
  since: "0.3.4",
  version: 4,
  cultures: ["usa"],
  region: "Muslim communities nationwide",
  date: DATE.islamic(10, 1, 1, { 2026: "2026-03-20", 2027: "2027-03-09", 2028: "2028-02-26", 2029: "2029-02-14", 2030: "2030-02-04", 2031: "2031-01-24", 2032: "2032-01-14", 2033: ["2033-01-03", "2033-12-23"], 2034: "2034-12-12", 2035: "2035-12-01", 2036: "2036-11-19", 2037: "2037-11-09", 2038: "2038-10-29", 2039: "2039-10-19", 2040: "2040-10-07", 2041: "2041-09-27", 2042: "2042-09-16", 2043: "2043-09-05", 2044: "2044-08-24", 2045: "2045-08-14", 2046: "2046-08-04" }),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: eid,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the room", id: "eid-room", min: 1 },
  },
  internals: { plan, weatherOf, scenesAt, choose, F, handPx, CAST, ART, TABLE, NEED },
});
} // end of the show's own code
}
