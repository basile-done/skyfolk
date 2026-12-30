// Skyfolk 0.3.4, show file "mi-careme-fr": built from src/seasons/mi-careme-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "mi-careme-fr";
export const helpers = ["diary","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, HELD_K, LOOKS, PAL, actorAt, blankFirst, bob, breath, cardLeg, cast, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, fadeIn, fadeOut, footsteps, fr, grid, imgHtml, lazyArt, line, nod, onCardEl, out, paint, pen, puff, px, rise, safe, shown, snowTop, stamp, steadyGlowHtml, sway, sweat, upperCards, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// mi-careme-fr: La Mi-Carême in Guadeloupe, the Thursday of the third week of Lent, afternoon and dusk (carnival comes back for one afternoon: three drummers and a group all in red and black go at a quick walk along a card, past a grandmother on her chair, a father and a girl; at dusk the drums go home under a lamp)
//
// Only the two colours and the parades behind drums are sourced. The plain cut
// of the clothes, the plain round drums, the family on the pavement, the red
// scarf, the last drum, the empty street and the weather are the show's own.
// No mask, paint or headdress; no umbrella (the drummers need both hands):
// clear capes are drawn by the show. Vaval is recalled in the text only.

// ---- art
const MC_PAL = {
  ...PAL,
  1: "#8d5a3b", 2: "#6b432d", 3: "#a8714f", 4: "#543526", H: "#211714", G: "#c4c4ca",
  R: "#d6302b", r: "#9c1d1b", K: "#26262e", M: "#55556a",
  B: "#a9cbe8", b: "#7fa5cc", C: "#f1e7cb", c: "#cbbd95", Y: "#f3e29a", y: "#cfbc66", T: "#cdbc98", t: "#a3936d", E: "#bfe6c6", e: "#8fc39b",
  L: "#f2e3bf", l: "#c4a56c", D: "#a06a38", d: "#6b4222", p: "#d6ab70",
  5: "#6c3f28", 6: "#4e2e1f", 7: "#83492f", 8: "#3a2318", F: "#ecc86f", f: "#a9813a", A: "#a8723e", a: "#70471f", v: "#7db8e4", g: "#dff1fb", z: "#a4a9b2", q: "#8da1b8", n: "#ffffff", O: "#2a1a10", h: "#3a3f4a", I: "#ffdf7a",
};
const LIP = { 1: "5", 2: "6", 3: "7", 4: "8" }; // a mouth: a darker tone of its own skin
const W = 26, H = 28; // one grid for everybody, facing right, the feet on the bottom row
// Who is who: skin, hair, top and lower colours (cloth, its shade), cut.
const RED = ["R", "r"], BLACK = ["K", "M"];
const WHO = {
  drumA: { skin: "1", hair: "H", top: RED, low: BLACK, drum: true },
  drumB: { skin: "2", hair: "H", top: BLACK, low: RED, drum: true, woman: true },
  drumC: { skin: "3", hair: "H", top: RED, low: BLACK, drum: true },
  g0: { skin: "3", hair: "H", top: BLACK, low: RED, kind: "skirt", woman: true },
  g1: { skin: "4", hair: "G", top: RED, low: BLACK },
  g2: { skin: "1", hair: "H", top: RED, low: RED, kind: "dress", woman: true },
  g3: { skin: "2", hair: "H", top: BLACK, low: BLACK },
  g4: { skin: "1", hair: "H", top: BLACK, low: RED, kind: "skirt", woman: true },
  father: { skin: "2", hair: "H", top: ["Y", "y"], low: ["T", "t"] },
  gran: { skin: "1", hair: "G", top: ["B", "b"], low: ["C", "c"], kind: "skirt", woman: true, old: true },
  girl: { skin: "3", hair: "H", top: ["E", "e"], low: ["E", "e"], kind: "dress", woman: true, child: true },
};
// The frames of each kind of figure: [name, pose]. The first four are the walk.
const walk = (more = {}, pre = "walk") => [0, 1, 2, 3].map((s) => [`${pre}${s}`, { s, ...more }]);
const POSES = {
  drum: [...walk({ a: "play" }), ["stand", { a: "play0" }], ["still", { a: "still" }], ["strike", { a: "strike" }], ["hit", { a: "hit" }],
    ["lift", { a: "still", l: "lift" }], ["stamp", { a: "still", l: "stamp" }], ["play0", { a: "play0" }], ["play1", { a: "play1" }],
    ["palms", { a: "palms" }], ["shift", { a: "shift" }], ...walk({ a: "hip" }, "hip"), ["hipstand", { a: "hip" }]],
  group: [...walk({ a: "swing" }), ["stand", { a: "down" }], ["lift", { a: "down", l: "lift" }], ["stamp", { a: "out", l: "stamp" }],
    ...walk({ a: "wave" }, "wave"), ["pull", { a: "neck" }], ["give", { a: "give" }]],
  father: [...walk({ a: "swing" }), ["stand", { a: "down" }], ...walk({ a: "carry" }, "carry"), ["hold", { a: "carry" }], ["set", { a: "set", h: "nod" }],
    ["nod0", { a: "down" }], ["nod1", { a: "down", h: "nod" }], ...walk({ a: "clap" }, "clap")],
  girl: [...walk({ a: "swing" }), ["stand", { a: "down" }], ["step0", { a: "out", l: "lift" }], ["step1", { a: "down" }], ["lookup", { a: "down", h: "back" }],
    ["reach", { a: "reach" }], ["tie", { a: "neck" }]],
  gran: [...walk({ a: "swing" }), ["stand", { a: "down" }], ["sit", { a: "lap", sit: true }], ["knee0", { a: "kneeUp", sit: true }], ["knee1", { a: "kneeDown", sit: true }],
    ["wave0", { a: "wave0", sit: true }], ["wave1", { a: "wave1", sit: true }], ["fan0", { a: "fan0", sit: true }], ["fan1", { a: "fan1", sit: true }],
    ...walk({ a: "carry" }, "carry"), ["hold", { a: "carry" }], ["tap0", { a: "carry", l: "tap" }], ["tap1", { a: "carry", l: "down" }], ["smile", { a: "carry", h: "smile" }]],
};
const kindOf = (who) => (WHO[who].drum ? "drum" : who === "father" || who === "girl" || who === "gran" ? who : "group");
const FR = Object.fromEntries(Object.entries(POSES).map(([k, list]) => [k, Object.fromEntries(list.map(([n], i) => [n, i]))]));
const topOf = (o) => (o.child ? H - 19 : o.old ? H - 23 : H - 24);

// One figure in pose p. v: its weather { wind: 1 behind, -1 before, 0; cold; hot }.
function figure(who, p, v) {
  const o = WHO[who], g = grid(W, H), [P, Hr, V] = pen(g);
  const sk = o.skin, [top, shade] = v.cold ? (o.drum || o.top[0] === "R" || o.top[0] === "K" ? BLACK : ["h", "K"]) : o.top, [low, lowShade] = o.low;
  const s = p.s, stride = s == null ? 0 : [-3, 0, 3, 0][s], bob = s === 1 || s === 3 ? 1 : 0;
  const sit = !!p.sit, legs = o.child ? 6 : 8, torso = o.child ? 6 : 8;
  const T = sit ? H - 7 - torso - 7 : topOf(o) + bob, hip = T + 7 + torso, ground = H - 1;
  const trousers = !o.kind, blow = v.wind || 0;
  const shoe = (x, y) => Hr(x, x + 2, y, "O");
  // ---- legs and skirt
  if (sit) {
    for (let y = hip - 1; y <= hip + 1; y++) Hr(10, 17, y, low);
    Hr(10, 17, hip + 1, lowShade);
    for (let y = hip + 2; y < ground - 1; y++) { Hr(15, 18, y, low); P(15, y, lowShade); }
    Hr(16, 17, ground - 1, sk); shoe(16, ground);
  } else {
    const leg = (x0, dx, lift, ch) => {
      const n = ground - hip + 1;
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1), x = Math.round(x0 + dx * k), end = ground - lift;
        if (hip + i > end) break;
        if (hip + i === end) shoe(x, end);
        else Hr(x, x + 1, hip + i, ch);
      }
    };
    const a = p.l === "stamp" ? -3 : stride, b = p.l === "stamp" ? 3 : -stride;
    if (p.l === "lift") { leg(10, 0, 0, trousers ? low : sk); V(13, hip, hip + 1, trousers ? lowShade : sk); Hr(14, 16, hip + 2, trousers ? low : sk); V(16, hip + 2, hip + 4, trousers ? low : sk); shoe(16, hip + 5); }
    else {
      leg(10, a, s === 3 ? 1 : 0, trousers ? low : sk);
      if (p.l === "tap") { // the front foot out past the hem, the whole shoe off the ground, its toe up
        line(g, 15, ground - 3, 19, ground - 3, sk); line(g, 16, ground - 4, 19, ground - 4, sk);
        Hr(19, 21, ground - 2, "O"); Hr(20, 22, ground - 3, "O"); Hr(22, 23, ground - 4, "O"); P(23, ground - 5, "O");
      } else if (p.l === "down") { // and put down flat on the beat
        line(g, 15, ground - 3, 19, ground - 1, sk); line(g, 16, ground - 3, 20, ground - 1, sk);
        Hr(19, 23, ground, "O");
      } else leg(13, b, s === 1 ? 1 : 0, trousers ? (low === "K" ? "M" : "r" === lowShade ? "r" : lowShade) : sk);
    }
    if (!trousers) {
      const len = legs - 2 + (o.child ? -1 : 0);
      for (let i = 0; i < len; i++) {
        const flare = Math.floor((i + 1) / 2), sway = i > 1 ? Math.round(stride / 3) * (i > 3 ? 2 : 1) : 0;
        let l = 10 - flare + sway, r = 14 + flare + sway;
        if (blow) { const push = Math.ceil(i * 1.1); if (blow > 0) { l -= push; r -= Math.floor(push / 3); } else { r += push; l += Math.floor(push / 3); } }
        Hr(l, r, hip + i, low);
        P(Math.round((l + r) / 2) - 1, hip + i, lowShade); if (i > 1) P(Math.round((l + r) / 2) + 2, hip + i, lowShade);
      }
    }
  }
  // ---- torso
  for (let y = T + 7; y < hip; y++) Hr(9, 15, y, o.kind === "dress" ? o.low[0] : top);
  if (o.kind === "dress" && v.cold) for (let y = T + 7; y < T + 11; y++) Hr(9, 15, y, top);
  if (v.cold && (o.kind || o.old)) { Hr(8, 16, T + 7, shade); Hr(8, 16, T + 8, top); Hr(9, 15, T + 9, shade); }
  if (trousers && !sit) Hr(9, 15, hip - 1, "O");
  V(13, T + 8, hip - 2, o.kind === "dress" ? o.low[1] : shade);
  if (blow && trousers) for (let i = 0; i < 3; i++) P(blow > 0 ? 8 - i : 16 + i, hip - 1 - (i === 2 ? 1 : 0), top); // the shirt tail out
  // ---- head (nod: forward and down; back: turned round, looking up)
  const nod = p.h === "nod", back = p.h === "back", hx = nod ? 3 : 0, hy = T + (nod ? 3 : back ? -1 : 0);
  const X = (x) => (back ? 24 - x : x) + hx;
  const R = (a, b, r, ch) => Hr(Math.min(X(a), X(b)), Math.max(X(a), X(b)), hy + r, ch);
  R(11, 12, 6, sk);
  R(10, 14, 0, o.hair); R(9, 15, 1, o.hair); R(9, 11, 2, o.hair); R(12, 15, 2, sk); R(9, 10, 3, o.hair); R(11, 15, 3, sk); R(9, 9, 4, o.hair); R(10, 15, 4, sk); R(11, 14, 5, sk);
  P(X(14), hy + 3, "O");
  R(13, 14, 5, nod ? sk : LIP[sk]);
  if (nod) { R(11, 15, 2, o.hair); R(13, 14, 3, "O"); }
  if (p.h === "smile") { R(12, 14, 5, "n"); P(X(12), hy + 4, LIP[sk]); P(X(15), hy + 4, LIP[sk]); }
  if (o.woman) { R(8, 9, 3, o.hair); R(8, 9, 4, o.hair); if (!o.child && !o.old) R(8, 9, 5, o.hair); }
  if (o.old || (o.woman && !o.child && who === "g2")) { R(7, 9, 0, o.hair); R(7, 9, 1, o.hair); } // a knot
  if (o.child) { R(7, 9, 1, o.hair); R(7, 8, 2, o.hair); } // a bunch
  // ---- the drum and the arms
  const sy = T + 8, sleeve = shade, bare = (v.hot && o.drum) || (o.child && !v.cold);
  const hand = (x, y, w = 2) => { for (let i = 0; i < w; i++) { P(x + i, y, sk); P(x + i, y + 1, sk); } };
  const arm = (x, y, sx = 11, elbow) => {
    const pts = elbow ? [[sx, sy], elbow, [x, y]] : bare ? [[sx, sy], [Math.round((sx + x) / 2), Math.round((sy + y) / 2) + 2], [x, y]] : [[sx, sy], [x, y]];
    for (let i = 1; i < pts.length; i++) {
      const c = bare && i > 1 ? sk : sleeve;
      line(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], c);
      line(g, pts[i - 1][0], pts[i - 1][1] + 1, pts[i][0], pts[i][1] + 1, c);
    }
    hand(x, y);
  };
  const drum = (x, y) => { // a plain round drum, its skin on top; (x, y) the skin's left end
    Hr(x + 2, x + 6, y - 1, "L"); Hr(x + 1, x + 7, y, "L"); P(x, y, "l"); P(x + 8, y, "l"); Hr(x, x + 8, y + 1, "l");
    for (let r = 2; r <= 5; r++) { const in_ = r === 5 ? 1 : 0; Hr(x + in_, x + 8 - in_, y + r, "D"); P(x + in_, y + r, "d"); P(x + 8 - in_, y + r, "d"); }
    Hr(x + 2, x + 6, y + 6, "d");
  };
  // the strap: over the shoulder and across the chest to the drum, under the arm
  const strap = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "L"); line(g, x0 + 1, y0, x1 + 1, y1, "l"); };
  const front = () => { strap(9, T + 7, 14, T + 14); drum(15, T + 11); };
  const beat = p.a === "play" ? s % 2 : p.a === "play1" ? 1 : 0;
  const up = (x, y) => arm(x, y, 11, [x - 1, sy + 1]);
  switch (p.a) {
    case "play": case "play0": case "play1": case "still": case "strike": case "hit": case "palms": {
      front();
      if (p.a === "still") { arm(15, T + 8, 10); arm(21, T + 8, 12, [17, T + 11]); }
      else if (p.a === "strike") { arm(15, T + 9, 10); arm(19, T - 3 < 0 ? 0 : T - 3, 12, [17, T + 4]); }
      else if (p.a === "hit") { arm(15, T + 9, 10); arm(19, T + 9, 12, [17, T + 11]); P(23, T + 7, "I"); P(24, T + 6, "I"); P(22, T + 5, "I"); P(25, T + 9, "I"); }
      else if (p.a === "palms") { // both arms down to the skin, a palm laid flat at each side of it
        line(g, 12, sy - 1, 21, T + 8, sleeve); line(g, 10, sy, 13, T + 9, sleeve); line(g, 10, sy + 1, 13, T + 10, sleeve);
        for (const x of [14, 21]) { Hr(x, x + 2, T + 9, sk); Hr(x - 1, x + 3, T + 10, sk); }
        Hr(18, 19, T + 10, "L"); Hr(17, 19, T + 11, "L");
      }
      else if (beat) { up(14, T + 4); arm(21, T + 9, 12, [17, T + 11]); }
      else { arm(15, T + 9, 10); up(20, T + 3); }
      break;
    }
    case "shift": strap(9, T + 7, 11, T + 12); drum(9, T + 12); arm(9, T + 11, 11); arm(16, T + 13, 12); break;
    case "hip": strap(11, T + 7, 8, T + 12); drum(2, T + 12); arm(6, T + 11, 11, [8, T + 9]); arm(o.woman ? 16 : 16 - Math.round(stride / 2), T + 14, 12); break;
    case "swing": arm(12 - stride, T + 14 - (stride ? 1 : 0), 11); break;
    case "down": arm(11, T + 14, 11); break;
    case "out": arm(17, T + 11, 11); arm(5, T + 11, 10); break;
    case "wave": arm(12 + stride, T + 14, 12); arm(s % 2 ? 5 : 8, Math.max(0, T - 1), 10, [6, T + 7]); break;
    case "neck": arm(13, T + 6, 11, [16, T + 11]); break;
    case "give": arm(20, T + 12, 11); break;
    case "reach": arm(19, T + 7, 11); arm(17, T + 9, 12); break;
    case "carry": arm(17, o.old ? T + 12 : T + 12, 11, [13, T + 13]); break;
    case "set": arm(18, T + 17, 11); break;
    case "clap": if (s % 2) arm(18, T + 9, 11, [14, T + 12]); else { arm(21, T + 6, 11, [15, T + 11]); arm(17, T + 14, 10, [13, T + 13]); } break;
    case "lap": arm(15, hip - 3, 11, [11, T + 12]); break;
    case "kneeUp": arm(18, hip - 8, 11, [13, T + 12]); break;
    case "kneeDown": arm(17, hip - 3, 11, [12, T + 12]); break;
    case "wave0": arm(20, Math.max(0, T - 1), 11, [18, T + 9]); break;
    case "wave1": arm(15, Math.max(0, T - 1), 11, [17, T + 9]); break;
    case "fan0": case "fan1": {
      const near = p.a === "fan1", fx = near ? 17 : 19, fy = near ? T + 5 : T;
      arm(fx, fy + 5, 11, [13, T + 11]);
      for (let r = -3; r <= 3; r++) Hr(fx + (Math.abs(r) === 3 ? 1 : -1), fx + (Math.abs(r) === 3 ? 3 : 5), fy + r, r % 2 ? "f" : "F");
      V(fx + 1, fy + 3, fy + 4, "f");
      break;
    }
    default: break;
  }
  return out(g);
}
// A clear rain cape over the clothes: a solid pale blue hem and hood, the inside dotted so the red and black show.
function cape(who, p) {
  const o = WHO[who], g = grid(W, H), [P, Hr, V] = pen(g), sit = !!p.sit, bob = p.s === 1 || p.s === 3 ? 1 : 0;
  const torso = o.child ? 6 : 8, T = sit ? H - 7 - torso - 7 : topOf(o) + bob, nod = p.h === "nod", hx = nod ? 3 : 0, hy = T + (nod ? 3 : 0);
  Hr(10 + hx, 14 + hx, hy - 1, "v"); P(9 + hx, hy, "v"); V(8 + hx, hy + 1, hy + 5, "v"); P(15 + hx, hy, "v"); V(16 + hx, hy + 1, hy + 3, "v"); Hr(9 + hx, 13 + hx, hy, "g");
  const end = Math.min(H - 4, T + 7 + torso + 2), wide = (y) => Math.floor((y - T - 6) / 5);
  for (let y = T + 6; y <= end; y++) {
    P(8 - wide(y), y, "v");
    if (!o.drum) P(16 + wide(y), y, "v");
  }
  if (!o.drum) Hr(9 - wide(end), 15 + wide(end), end, "v");
  // two glints on the clear plastic
  for (let i = 0; i < 3; i++) { P(10 + i, T + 10 - i, "g"); P(9 + i, T + 14 - i, "g"); }
  return out(g);
}
// Rain off a drum skin, one overlay per pose: low on the skin, then jumped up a little, with the beat.
const DROP_AT = [[[17, 8], [20, 9], [22, 8]], [[16, 6], [19, 5], [22, 6]]]; // [column, rows below the head's top]
function drops(p) {
  const g = grid(W + 2, H + 2), T = H - 24 + (p.s === 1 || p.s === 3 ? 1 : 0);
  const beat = p.a === "play" ? p.s % 2 : p.a === "play1" || p.a === "hit" ? 1 : 0;
  if (["play", "play0", "play1", "hit"].includes(p.a)) for (const [c, r] of DROP_AT[beat]) { g[T + r + 1][c + 1] = "v"; g[T + r + 2][c + 1] = "b"; g[T + r + 2][c + 2] = "v"; }
  return g.map((r) => r.join(""));
}
const sheet = (who, v) => POSES[kindOf(who)].map(([, p]) => figure(who, p, v));
// Snow on the head and a white line along each shoulder (over the hair and shawl alike).
function snowOn(who) {
  const poses = POSES[kindOf(who)], cold = sheet(who, { cold: true });
  return snowTop(sheet(who, {}), { rel: true, maxRow: 8 }).map((f, i) => {
    const p = poses[i][1], o = WHO[who], bob = p.s === 1 || p.s === 3 ? 1 : 0;
    const T = p.sit ? H - 14 - (o.child ? 6 : 8) : topOf(o) + bob, y = T + 7, g = f.map((r) => [...r]);
    for (const x of [7, 8, 9, 10, 14, 15, 16]) if (cold[i][y][x] !== ".") g[y + 1][x + 1] = "n";
    return g.map((r) => r.join(""));
  });
}
const padded = (rows) => [".".repeat(W + 2), ...rows.map((r) => `.${r}.`), ".".repeat(W + 2)];
const VARIANT = { d: {}, w: { wind: 1 }, f: { wind: -1 }, c: { cold: true }, cw: { cold: true, wind: 1 }, cf: { cold: true, wind: -1 }, h: { hot: true } };

// The chair, facing right: seat at knee height.
const CHAIR = (() => {
  const g = grid(11, 16), [P, Hr, V] = pen(g);
  V(1, 0, 15, "a"); V(2, 0, 15, "A"); Hr(1, 4, 1, "A"); Hr(1, 4, 4, "A"); Hr(1, 10, 8, "A"); Hr(1, 10, 9, "a"); V(9, 10, 15, "A"); V(10, 10, 15, "a"); Hr(2, 9, 13, "a");
  return out(g);
})();
// The red scarf: round a neck with a tail down the front, or hanging an arm long from a hand; in the wind both stream.
const SCARF = {
  neck: ["RRRRR.", ".rRRr.", "...RR.", "...RR.", "...Rr.", "...RR."],
  neckWind: ["...RRRRR", "RRRRrRR.", "rRRr....", "Rr......"],
  hang: ["RRR", "RRr", "RR.", "RR.", ".RR", ".RR", ".rR", "RR.", "RR.", "R.R"],
  hangWind: ["......RRR", "...RRRRRR", "RRRRrr...", "Rr......."],
};
const flip = (rows) => rows.map((r) => [...r].reverse().join(""));
const NOTE = [["....F.", "....FF", "....F.", "....F.", ".FFFF.", "FFFFF.", ".FFF.."]];
const BANG = [["I...I...I", ".I..I..I.", "..I.I.I..", ".........", "III...III"]];
// Breath: nothing, a small puff, a puff of 10 by 6 px with a blue-grey edge.
const BREATH = [[".....", ".....", "....."], [".....", ".qq..", "....."], [".qqq.", "qnnnq", ".qqq."], ["..qqq", ".qnnq", "..qqq"], [".....", ".....", "....."], [".....", ".....", "....."]];
// The street lamp, two persons high.
const LAMP = (() => {
  const g = grid(11, 45), [P, Hr, V] = pen(g);
  Hr(4, 6, 0, "h"); Hr(2, 8, 1, "h"); Hr(1, 9, 2, "h");
  for (let y = 3; y <= 9; y++) { Hr(2, 8, y, "I"); P(2, y, "h"); P(8, y, "h"); P(5, y, "n"); }
  Hr(2, 8, 10, "h"); Hr(4, 6, 11, "h"); V(5, 12, 41, "h"); V(4, 12, 41, "M"); Hr(3, 7, 14, "h"); Hr(3, 7, 42, "h"); Hr(2, 8, 43, "h"); Hr(2, 8, 44, "M");
  return out(g);
})();
const PAPER = ["..RR.....RRr", "RRrrRRRRRr..", "rr..rrr....."];

const art = (make, o) => ({ get frames() { return this.made || (this.made = make()); }, pal: MC_PAL, ...o });
const one = (frames, o) => ({ frames, pal: MC_PAL, ...o });
const ART = {};
for (const who of Object.keys(WHO)) {
  for (const [k, v] of Object.entries(VARIANT)) ART[`${who}_${k}`] = art(() => sheet(who, v));
  ART[`${who}_cape`] = art(() => POSES[kindOf(who)].map(([, p]) => padded(cape(who, p))), { ring: false });
  ART[`${who}_snow`] = art(() => snowOn(who), { ring: false });
  if (WHO[who].drum) ART[`${who}_drops`] = art(() => POSES.drum.map(([, p]) => drops(p)), { ring: false });
  ART[`${who}_grey`] = art(() => sheet(who, {}).map((f) => f.map((r) => r.replace(/[^.]/g, "z"))));
}
Object.assign(ART, {
  chair: one([CHAIR]), neck: one([SCARF.neck]), neckWind: one([flip(SCARF.neckWind)]), hangWindR: one([flip(SCARF.hangWind)]), hang: one([SCARF.hang]), hangWind: one([SCARF.hangWind]),
  note: one(NOTE), bang: one(BANG, { ring: false }), breath: one(BREATH, { ring: false }),
  lamp: one([LAMP]), paper: one([PAPER], { ring: false }),
});
const SPRITES = Object.fromEntries(Object.keys(ART).map((n) => [n, lazyArt({ [n]: ART[n] })]));
const sprite = (n) => SPRITES[n]()[n];

// ---- the story's choices (pure; the unit tests check it)
// scene: the one to play now. The text's order: opener, then scene.
function plan(ctx, st = {}) {
  const phase = ctx.phase;
  const pair = phase === "afternoon" ? ["street", "join"] : phase === "dusk" ? ["last", "quiet"] : null;
  if (!pair) return { scene: null, next: null };
  const next = phase === "afternoon" ? pair[(st.turn || 0) % 2] : st.last ? "quiet" : "last";
  return { opener: pair[0], scene: pair[1], next };
}
function weatherOf(ctx) {
  const f = ctx.family, storm = f === "storm", rain = f === "rain" || storm;
  return {
    rain, storm, wind: windOf(ctx) >= 2 && !rain ? true : ctx.condition === "windy" || ctx.condition === "windy-variant" || storm,
    snow: f === "snow", cold: ctx.band === "freezing", fog: f === "fog", hot: ctx.band === "hot",
    speed: storm ? 80 : 46, cycle: storm ? 340 : 480, stop: !storm,
  };
}
// The cast on a card w px wide: full from 260 px, small from 200; `off` px behind the first drummer, `back` the far row.
const FULL = [["drumA", 0], ["drumB", 32], ["drumC", 64], ["g0", 100], ["g1", 120, true], ["g2", 142], ["g3", 162, true], ["g4", 184]];
const SMALL = [["drumA", 0], ["drumB", 32], ["g0", 68], ["g1", 89, true], ["g2", 111]];
// How much faster everybody goes on a long way, so no crossing drags.
const paceOn = (len) => Math.max(1, len / 360);
function stageOn(w) {
  if (w < 200) return null;
  const full = w >= 260, cast = full ? FULL : SMALL, len = cast[cast.length - 1][1];
  return {
    full, cast, len, father: full,
    street: { gran: 18, girl: 46, father: full ? 70 : null }, join: { gran: 18, father: full ? 42 : null, girl: full ? 66 : 46 },
    lead: Math.max(24, Math.min(w - 16 - len, 112)),
  };
}

// ---- playing it
const at = (col, row) => [(col + 1) * 2, (row + 1) * 2]; // a grid cell in the figure's outlined picture
const lookOf = (w, who, dir) => {
  const lee = w.wind ? (dir === "front" ? "f" : "w") : "";
  return `${who}_${w.cold ? `c${lee}` : lee || (w.hot && WHO[who].drum ? "h" : "d")}`;
};
function person(X, who, x, y, d, o = {}) {
  const { C, run, w } = X, kind = kindOf(who), F = FR[kind], T = topOf(WHO[who]);
  const a = C.actor(sprite(lookOf(w, who, o.lee)), o.name || (kind === "drum" ? "drummer" : kind === "group" ? "dancer" : who), {
    speed: w.speed, cycle: w.cycle,
    dress: (el) => {
      LOOKS.dress(run, el, X.look, { umbrella: null, sweat: who !== "gran", brow: [3, T * 2 + 6] });
      if (w.snow) run.wear(el, sprite(`${who}_snow`), null, null, "snow");
      if (w.rain) run.wear(el, sprite(`${who}_cape`), null, null, "cape");
      if (w.rain && kind === "drum") run.wear(el, sprite(`${who}_drops`), null, null, "drops");
      if (w.cold) {
        const sp = sprite("breath"), sit = o.sit ? 3 : 0, [bx, by] = at(16, T + 3 + sit);
        const box = wearFrame(el, sp, bx, by, "breath");
        run.loop(box.querySelector("img"), sp.w, 1700 + (who.charCodeAt(who.length - 1) % 5) * 110, sp.n);
      }
    },
  });
  a.who = who;
  a.F = F;
  a.el.dataset.who = who;
  C.place(a, x, y, d);
  C.pose(a, F.stand, d);
  if (w.fog && kind !== "gran" && who !== "girl" && who !== "father") { a.grey = C.wear(a, sprite(`${who}_grey`), "grey"); a.grey.style.opacity = "0.92"; }
  a.el.style.opacity = "0";
  return a;
}
const fade = (X, el, from, to, ms, delay = 0) => X.run.later(delay, () => { if (!X.C.halted && !X.C.done) X.run.fx(el, [{ opacity: from }, { opacity: to }], { duration: ms, fill: "forwards" }); });
const show = (X, a, delay = 0, ms = 500) => {
  fade(X, a.el, 0, 1, ms, delay);
  if (a.grey) { const img = a.grey; X.run.later(delay + 2200, () => { if (!X.C.halted && !X.C.done) X.run.fx(img, [{ opacity: 0.92 }, { opacity: 0 }], { duration: 1800, fill: "forwards" }); }); }
};
// Walk (or carry, clap, wave: the four frames from `pre`) to x, then stand in frame `rest`.
function stride(X, a, x, { pre = "walk", rest = "stand", speed = X.w.speed, dir, with: also } = {}) {
  const { C, run, L } = X, x0 = a.x, ms = (Math.abs(x - x0) / speed) * 1000, d = dir || Math.sign(x - x0) || a.d;
  if (ms < 40) { C.pose(a, a.F[rest], d); return Promise.resolve(!C.halted && !run.dead); }
  C.cycle(a, a.F[`${pre}0`], 4, a.cycle * (X.w.speed / speed), d);
  for (const an of a.walk) an.startTime = 0; // one common beat, whenever a walk begins: all legs together
  footsteps(run, L.c, x0, x, ms, a.cycle / 2, d, () => C.halted);
  a.x = x;
  const moves = [C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms)];
  if (also) { const b = also.a, bx = x + d * also.dx; moves.push(C.move(b.el, [C.at(b, b.x, b.y), C.at(b, bx, b.y)], ms)); b.x = bx; }
  return Promise.all(moves).then(([ok]) => { if (ok) C.pose(a, a.F[rest], d); return ok; });
}
// A note off each drum, now and then, while `X.playing`.
function sound(X, drummers) {
  let k = 0;
  const tick = () => {
    if (X.C.halted || X.C.done || X.run.dead) return;
    if (X.playing) {
      const a = drummers[k++ % drummers.length];
      if (a && shown(a.el)) {
        const p = actorAt(a.el);
        if (p) {
          rise(X.run, X.run.stage, sprite("note"), p.x + p.d * 16, p.y - 40, { up: 24, ms: 1100, clear: true, dx: p.d * 8 });
        }
      }
    }
    X.run.later(X.beat || 300, tick);
  };
  tick();
}
// Everybody of the parade, standing at x0, faded out; the far row first, so the near one lies over it.
function parade(X, cast, x0, d = -1) {
  const M = [];
  const order = cast.map((m, i) => i).sort((i, j) => (cast[j][2] ? 1 : 0) - (cast[i][2] ? 1 : 0));
  for (const i of order) {
    const [who, off] = cast[i];
    M[i] = { a: person(X, who, x0, X.foot, d, { lee: d > 0 ? "front" : "" }), off, who, drum: !!WHO[who].drum };
  }
  return M;
}
// The parade walks on the same edge, drawn behind the onlookers, who stay whole in front of it.
function behind(X, F, M) {
  const fam = [F.chair, F.gran, F.girl, F.father].filter(Boolean).map((a) => a.el), mine = M.map((m) => m.a.el);
  const stage = X.run.stage, first = [...stage.children].find((c) => fam.includes(c));
  for (const el of [...stage.children].filter((c) => mine.includes(c))) stage.insertBefore(el, first);
}
// In from the far end one after the other, each fading in on the card's edge at its end, and on to lead + its place.
function comeIn(X, M, enter, lead, opt = {}) {
  const speed = opt.speed || X.w.speed;
  return Promise.all(M.map(async (m) => {
    const ms = (m.off / speed) * 1000;
    if (ms && !(await X.C.wait(ms))) return false;
    X.C.place(m.a, enter, m.a.y, -1);
    show(X, m.a, 0, 450);
    return stride(X, m.a, lead + m.off, { speed, pre: opt.wave && !m.drum ? "wave" : "walk" });
  }));
}
// On and off at the near end.
function goOff(X, m, exit, opt = {}) {
  const speed = opt.speed || X.w.speed, ms = (Math.abs(m.a.x - exit) / speed) * 1000;
  fade(X, m.a.el, 1, 0, 450, Math.max(0, ms - 450));
  return stride(X, m.a, exit, { speed, pre: opt.wave && !m.drum ? "wave" : "walk" });
}
// The family at the near end of the card: the chair and the grandmother, then the girl and the father.
function family(X, spots) {
  const y = X.foot, l = X.left;
  const chair = X.C.actor(sprite("chair"), "chair");
  X.C.place(chair, l + spots.gran - 2, y, 1);
  chair.el.style.opacity = "0";
  const gran = person(X, "gran", l + spots.gran, y, 1, { lee: "front", sit: true });
  const girl = person(X, "girl", l + spots.girl, y, 1, { lee: "front" });
  const father = spots.father ? person(X, "father", l + spots.father, y, 1, { lee: "front" }) : null;
  girl.el.parentNode.insertBefore(girl.el, gran.el); // the grandmother and her fan in front
  return { chair, gran, girl, father, spots };
}
const hand = (X, name) => sprite(X.w.wind ? `${name}Wind` : name);

// `street`: the chair, the drums, the group, the stop on one beat.
async function street(X) {
  const { C, S, run, w } = X;
  const F = S && family(X, S.street), G = FR.gran;
  if (F) {
    const { chair, gran, girl, father } = F, ly = X.foot;
    C.pose(gran, G.stand, 1);
    const enter = X.left + 12, carrier = father || gran, CF = carrier.F;
    C.place(carrier, enter, ly, 1);
    C.place(chair, enter + 20, ly - 8, 1);
    show(X, carrier);
    fade(X, chair.el, 0, 1, 500);
    // the chair carried to its spot and set down
    const to = X.left + S.street.gran - 2;
    carrier.el.parentNode.appendChild(carrier.el);
    await $(stride(X, carrier, to - 20, { pre: "carry", rest: "hold", dir: 1, speed: 36, with: { a: chair, dx: 20 } }));
    if (father) C.pose(father, CF.set, 1);
    await $(C.move(chair.el, [C.at(chair, chair.x, ly - 8), C.at(chair, to, ly)], 450, "ease-in"));
    C.place(chair, to, ly, 1);
    await $(C.wait(250));
    if (father) {
      const gone = stride(X, father, X.left + S.street.father, { speed: 46 });
      await $(C.wait(500));
      C.place(girl, enter, ly, 1);
      show(X, girl, 0, 350);
      const g1 = stride(X, girl, X.left + S.street.girl, { speed: 46 });
      await $(C.wait(550));
      C.place(gran, enter, ly, 1);
      show(X, gran, 0, 300);
      await $(stride(X, gran, X.left + S.street.gran, { speed: 30 }));
      await $(g1);
      await $(gone);
      C.pose(father, father.F.stand, 1);
    } else {
      await $(stride(X, gran, X.left + S.street.gran, { speed: 30 }));
      C.place(girl, X.left + S.street.girl, ly, 1);
      show(X, girl);
      await $(C.wait(300));
    }
    C.pose(gran, G.sit, 1);
    gran.el.parentNode.appendChild(chair.el);
    gran.el.parentNode.appendChild(gran.el);
  }
  const M = parade(X, X.cast, X.enter), drummers = M.filter((m) => m.drum).map((m) => m.a);
  if (F) behind(X, F, M);
  if (w.fog) await $(fogFirst(X));
  X.playing = true;
  sound(X, drummers);
  const beatFamily = () => {
    if (!F) return;
    const gran = F.gran;
    if (w.hot) C.cycle(gran, G.fan0, 2, 700, 1);
    else C.cycle(gran, G.knee0, 2, w.cycle, 1);
    C.cycle(F.girl, FR.girl.step0, 2, w.cycle, 1);
    if (F.father) C.pose(F.father, FR.father.stand, 1);
  };
  beatFamily();
  await $(comeIn(X, M, X.enter, X.lead).then((r) => r.every(Boolean)));
  if (w.stop) {
    // the drums stop on one beat and everybody stands
    X.playing = false;
    for (const m of M) C.pose(m.a, m.drum ? m.a.F.still : m.a.F.stand, -1);
    if (F) { C.pose(F.gran, w.hot ? G.fan0 : G.sit, 1); C.pose(F.girl, FR.girl.stand, 1); }
    await $(C.wait(1500));
    // one drummer strikes once
    const one = drummers[drummers.length > 2 ? 1 : 0];
    C.pose(one, one.F.strike, -1);
    await $(C.wait(1100));
    C.pose(one, one.F.hit, -1);
    rise(run, run.stage, sprite("bang"), one.x - 13, one.y - 28, { up: 14, ms: 700, clear: true, dx: 0 });
    await $(C.wait(550));
    // and everybody answers with one stamp
    for (const m of M) C.pose(m.a, m.a.F.lift, -1);
    await $(C.wait(450));
    for (const m of M) { C.pose(m.a, m.a.F.stamp, -1); puff(run, m.a.x - 6, m.a.y - 2, { n: 4, spread: 12, colour: "#cbbfa8" }); }
    await $(C.wait(600));
    X.playing = true;
    beatFamily();
  }
  await $(Promise.all(M.map((m) => goOff(X, m, X.exit))).then((r) => r.every(Boolean)));
  X.playing = false;
  await $(C.wait(900));
  if (F) {
    const all = [F.chair, F.gran, F.girl, F.father].filter(Boolean);
    for (const a of all) fade(X, a.el, 1, 0, 600);
    await $(C.wait(700));
  }
  return true;
}

// `join`: the red scarf to the girl, who walks off among the group, the father beside her.
async function join(X) {
  const { C, S, run, w } = X, G = FR.gran;
  const F = S && family(X, S.join);
  if (F) {
    for (const a of [F.chair, F.gran, F.girl, F.father].filter(Boolean)) (a.who ? show(X, a) : fade(X, a.el, 0, 1, 500));
    C.pose(F.gran, w.hot ? G.fan0 : G.sit, 1);
    if (w.hot) C.cycle(F.gran, G.fan0, 2, 700, 1);
  }
  // they come in from the grandmother's end and pass behind the family, the whole card before them
  const near = X.exit, far = X.enter;
  const M = parade(X, X.cast, near, 1), drummers = M.filter((m) => m.drum), group = M.filter((m) => !m.drum), giver = group[group.length - 1];
  if (F) behind(X, F, M);
  const tail = giver.off, lead = F ? X.left + S.join.girl + 30 + tail : far;
  // her scarf, from her first step
  const neck = (a, T) => { const [x, yy] = at(w.wind ? 8 : 10, T + 6); return run.wear(a.el, hand(X, "neck"), x, yy, "scarf"); };
  let worn = neck(giver.a, topOf(WHO[giver.who]));
  if (w.fog) await $(fogFirst(X));
  else if (F) await $(C.wait(600)); // the family first: nobody fades in through it
  X.playing = true;
  sound(X, drummers.map((m) => m.a));
  const come = async (m) => {
    await $(C.wait((m.off / w.speed) * 1000));
    C.place(m.a, near, m.a.y, 1);
    show(X, m.a, 0, 450);
    return true;
  };
  if (!F) {
    await $(Promise.all(M.map(async (m) => { await come(m); return goOff(X, m, far); })).then((r) => r.every(Boolean)));
    return true;
  }
  // the drummers go on past; the group halts with her before the girl
  const drumsGone = Promise.all(drummers.map((m) => safe(async () => { await come(m); return goOff(X, m, far); })));
  await $(Promise.all(group.map(async (m) => { await come(m); return stride(X, m.a, lead - m.off, { speed: w.speed }); })).then((r) => r.every(Boolean)));
  C.pose(giver.a, giver.a.F.stand, -1);
  const { girl, father } = F, W2 = giver.a, GF = FR.group, K = FR.girl;
  // turned to the girl, mirrored: her other wind form, so her skirt still blows with everybody's
  C.swap(W2, sprite(lookOf(w, giver.who, "")));
  C.pose(W2, GF.pull, -1);
  await $(C.wait(900));
  // from her neck into her hand, held out
  const hang = hand(X, "hang"), GT = topOf(WHO[giver.who]);
  worn.remove();
  C.pose(W2, GF.give, -1);
  const [hx, hy] = at(w.wind ? 13 : 20, GT + 12);
  const held = run.wear(W2.el, hang, hx, hy, "scarf");
  C.pose(girl, K.stand, 1);
  await $(C.wait(1400));
  if (father) {
    C.pose(girl, K.lookup, 1);
    await $(C.wait(1100));
    for (let i = 0; i < 3; i++) {
      C.pose(father, father.F.nod1, 1);
      await $(C.wait(420));
      C.pose(father, father.F.nod0, 1);
      await $(C.wait(300));
    }
  }
  // her hand on it, and it is hers: one scarf, taken at the same spot
  C.pose(girl, K.reach, 1);
  await $(C.wait(600));
  const [kx, ky] = at(w.wind ? 17 : 16, topOf(WHO.girl) + 7);
  held.remove();
  const mine = run.wear(girl.el, sprite(w.wind ? "hangWindR" : "hang"), kx, ky, "scarf");
  girl.el.fl.insertBefore(mine, girl.el.fr); // behind her: her hand and arm lie over it
  await $(C.wait(900));
  C.pose(W2, GF.stand, -1);
  await $(C.wait(700));
  C.pose(girl, K.tie, 1);
  mine.style.visibility = "hidden"; // up to her neck with her hand: nothing stays behind
  mine.remove();
  worn = neck(girl, topOf(WHO.girl));
  await $(C.wait(1700));
  // off among the group, her father beside her, clapping; the grandmother waves
  if (!w.hot) C.cycle(F.gran, G.wave0, 2, 600, 1);
  girl.speed = w.speed;
  C.pose(girl, K.walk1, 1);
  if (father) { C.pose(father, father.F.walk1, 1); father.el.parentNode.insertBefore(father.el, girl.el); }
  const leaving = group.filter((m) => m !== giver).map((m) => goOff(X, m, far));
  leaving.push(goOff(X, { a: girl }, far));
  if (father) {
    const ms = (Math.abs(father.x - far) / w.speed) * 1000;
    fade(X, father.el, 1, 0, 450, Math.max(0, ms - 450));
    leaving.push(stride(X, father, far, { pre: "clap" }));
  }
  // she lets them by and comes after
  await $(C.wait(2000));
  C.swap(W2, sprite(lookOf(w, giver.who, "front"))); // at the moment she turns, not before
  leaving.push(goOff(X, giver, far));
  await $(Promise.all(leaving).then((r) => r.every(Boolean)));
  await $(drumsGone.then(() => true));
  X.playing = false;
  await $(C.wait(1200));
  for (const a of [F.chair, F.gran]) fade(X, a.el, 1, 0, 600);
  await $(C.wait(700));
  return true;
}

// `last`: the group goes home under the lit lamp, waving; then one drum alone.
async function last(X) {
  const { C, run, w } = X;
  const slow = Math.min(w.speed, 46 * w.k) * 0.85;
  const M = parade(X, X.cast, X.enter);
  if (w.fog) await $(fogFirst(X));
  X.playing = true;
  X.beat = 500;
  sound(X, M.filter((m) => m.drum).map((m) => m.a));
  await $(Promise.all(M.map(async (m) => {
    await $(C.wait((m.off / slow) * 1000));
    C.place(m.a, X.enter, m.a.y, -1);
    show(X, m.a, 0, 450);
    m.a.cycle = 640;
    return goOff(X, m, X.exit, { speed: slow, wave: true });
  })).then((r) => r.every(Boolean)));
  X.playing = false;
  await $(C.wait(800));
  // one drummer alone, slower and slower
  const a = person(X, "drumA", X.enter, X.foot, -1, { name: "drummer" });
  const stop = Math.min(X.enter - 40, X.lamp + 34), span = X.enter - stop;
  show(X, a, 0, 500);
  X.playing = true;
  sound(X, [a]);
  for (const [k, speed, cycle, beat] of [[0.45, 34, 650, 600], [0.75, 26, 900, 900], [1, 18, 1300, 1300]]) {
    a.cycle = cycle;
    X.beat = beat;
    await $(stride(X, a, X.enter - span * k, { speed: speed * w.k, rest: "stand" }));
  }
  await $(C.hold([[a, a.F.play0, -1]], 700));
  await $(C.hold([[a, a.F.play1, -1]], 900));
  X.playing = false;
  C.pose(a, a.F.still, -1);
  await $(C.wait(700));
  C.pose(a, a.F.palms, -1);
  await $(C.wait(3200));
  C.pose(a, a.F.shift, -1);
  await $(C.wait(600));
  C.pose(a, a.F.hipstand, -1);
  await $(C.wait(700));
  a.cycle = 560;
  const ms = (Math.abs(a.x - X.exit) / (36 * w.k)) * 1000;
  fade(X, a.el, 1, 0, 500, Math.max(0, ms - 500));
  await $(stride(X, a, X.exit, { speed: 36 * w.k, pre: "hip", rest: "hipstand" }));
  await $(C.wait(600));
  return true;
}

// `quiet`: the empty street, a strip of red paper, the grandmother going home with her chair.
async function quiet(X) {
  const { C, w } = X, y = X.foot, G = FR.gran;
  const paper = C.actor(sprite("paper"), "paper");
  C.place(paper, Math.min(X.enter - 30, X.lamp + 74), X.y, 1);
  paper.el.style.opacity = "0";
  fade(X, paper.el, 0, 1, 600);
  await $(C.wait(1500));
  const gran = person(X, "gran", X.enter - 8, y, -1, { lee: "" }), chair = C.actor(sprite("chair"), "chair");
  // the chair in her hands, before her
  C.place(chair, gran.x - 18, y - 14, -1); // held clear of the tapping shoe
  C.pose(chair, 0, -1);
  chair.el.style.opacity = "0";
  gran.el.parentNode.insertBefore(chair.el, gran.el);
  C.pose(gran, G.hold, -1);
  show(X, gran);
  fade(X, chair.el, 0, 1, 500);
  const to = Math.min(X.enter - 40, X.lamp + 40);
  await $(stride(X, gran, to, { pre: "carry", rest: "hold", speed: 30 * w.k, with: { a: chair, dx: 18 } }));
  for (let i = 0; i < 5; i++) {
    C.pose(gran, G.tap0, -1);
    await $(C.wait(380));
    C.pose(gran, G.tap1, -1);
    await $(C.wait(320));
  }
  C.pose(gran, G.smile, -1);
  await $(C.wait(1400));
  const ms = (Math.abs(gran.x - X.exit) / (30 * w.k)) * 1000;
  fade(X, gran.el, 1, 0, 500, Math.max(0, ms - 500));
  fade(X, chair.el, 1, 0, 500, Math.max(0, ms - 500));
  await $(stride(X, gran, X.exit, { pre: "carry", rest: "hold", speed: 30 * w.k, with: { a: chair, dx: 18 } }));
  fade(X, paper.el, 1, 0, 700);
  await $(C.wait(900));
  return true;
}
// In fog the drums are heard first: their marks at the far end before anybody is seen.
async function fogFirst(X) {
  for (let i = 0; i < 5; i++) {
    rise(X.run, X.run.stage, sprite("note"), X.enter - 20 - (i % 2) * 16, X.y - 40, { up: 22, ms: 1200, clear: true, dx: -6 });
    if (!(await X.C.wait(380))) return false;
  }
  return true;
}
const SCENES = { street, join, last, quiet };

// ---- the lamp on its card
const lampHtml = (fog, sp) => {
  const cx = sp.w / 2, cy = 14;
  return (fog ? steadyGlowHtml(92, cx, cy, { bg: "radial-gradient(circle, rgba(255,236,180,.95) 0%, rgba(255,226,150,.7) 40%, rgba(255,226,150,0) 70%)" }) : steadyGlowHtml(46, cx, cy, { opacity: 0.85 })) + imgHtml(sp, 0, 0);
};
function lampOn(run, card, fog) {
  const st = run.mc;
  if (st.lamp && !st.lamp.dead) return st.lamp;
  const sp = sprite("lamp");
  st.lamp = run.decorate({
    id: "mc-lamp", zone: "top", h: sp.h, inset: 0, sink: 2,
    pick: onCardEl(card.el),
    draw: (box) => {
      const x = Math.round(Math.max(26, Math.min(box.w - 100, box.w * 0.22)));
      st.lampX = box.x + x + sp.w / 2;
      box.held = [{ l: box.x + x, r: box.x + x + sp.w, t: box.card.top - sp.h, b: box.card.top, k: HELD_K }];
      box.el.innerHTML = `<div data-lamp style="position:absolute;left:${x}px;top:${box.h - sp.h}px;width:${sp.w}px;height:${sp.h}px">${lampHtml(fog, sp)}</div>`;
    },
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return st.lamp;
}

async function miCareme(run, ctx) {
  const D = diaryOf(run, "miCareme"), P = plan(ctx, D.st);
  if (!P.next) return run.sleep(2000);
  if (!(await run.settle(800))) return;
  const st = run.mc || (run.mc = { el: null });
  const sky = weatherOf(ctx);
  const fit = DECOR.forPass(run.owner).filter((c) => c.room >= 68 && c.width >= 200);
  let card = fit.find((c) => c.el === st.el);
  if (!card && fit.length) {
    let pool = upperCards(fit, 260, 0.9);
    if (!pool.length) pool = upperCards(fit, 200, 0.95);
    const low = pool.filter((c) => c.room >= 120);
    card = blankFirst(low.length ? low : pool, { w: 200, up: 60 })[0];
    if (card) st.el = card.el;
  }
  const L = card ? cardLeg(card, -1, 14) : edgeLeg(-1, 40);
  const stage = card ? stageOn(card.width) : null;
  const k = paceOn(card ? card.width : innerWidth), w = { ...sky, k, speed: sky.speed * k };
  // what the date has seen: the turns of the afternoon, and that the last drum has begun
  if (P.next === "last") diaryMark(D, "last");
  else if (ctx.phase === "afternoon") diaryMark(D, "turn", (D.st.turn || 0) + 1);
  const dusk = ctx.phase === "dusk";
  if (dusk && card) lampOn(run, card, w.fog);
  return castPass(run, { legs: card ? [L] : null, speed: w.speed, cycle: w.cycle }, async (C) => {
    const X = {
      run, ctx, w, C, L, look: LOOKS.of(ctx), S: stage, y: L.y, playing: false,
      foot: card ? L.y + 3 : L.y, // everybody's feet on the card's edge (no card: the screen's)
      left: card ? card.l : 0,
      enter: card ? card.r - 14 : innerWidth + 30,
      exit: card ? card.l + 12 : -30,
    };
    X.cast = stage ? stage.cast : innerWidth >= 300 ? FULL : SMALL;
    X.lead = card ? card.l + stage.lead : Math.round(innerWidth * 0.12);
    if (dusk) {
      if (card) {
        if (!(await C.wait(500))) return false;
        X.lamp = st.lampX != null ? st.lampX : card.l + 60;
      } else {
        const sp = sprite("lamp"), lamp = C.actor(sp, "lamp");
        X.lamp = Math.round(innerWidth * 0.22);
        C.place(lamp, X.lamp, X.y, 1);
        run.glow(lamp.el, 46, sp.w / 2, 14);
      }
    }
    return SCENES[P.next](X);
  });
}

defineSeason({
  id: "mi-careme-fr",
  name: "La Mi-Carême",
  since: "0.3.4",
  version: 2,
  cultures: ["france"],
  date: DATE.westernEaster(-24),
  region: "Guadeloupe",
  parts: { lead: { days: 0 }, day: { phases: ["afternoon", "dusk"] }, after: { days: 0 } },
  snowCaps: true,
  play: miCareme,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a drummer", select: '[data-sf-actor="drummer"]' },
  },
  internals: { ART, MC_PAL, WHO, POSES, FR, FULL, SMALL, stageOn, plan, weatherOf, figure, sheet, drops, paceOn },
});
} // end of the show's own code
}
