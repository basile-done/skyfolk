// Skyfolk 0.3.5, show file "mid-autumn-us": built from src/seasons/mid-autumn-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "mid-autumn-us";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, actorAt, blankFirst, breath, cardLeg, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, fadeFrame, fadeIn, fadeOut, firstBox, frameHtml, grid, lampsLit, lazyArt, line, midAutumn, onActor, onCardEl, out, pen, puff, px, rise, setFrame, shown, smallHours, steadyGlowHtml, upperCards, windOf } = K;
{ // the show's own code
// mid-autumn-us: the Mid-Autumn Festival, the 15th of the eighth Chinese month (a family at a garden table under a string of lanterns shares one mooncake, the children walk with a star, a rabbit and a fish, a lion visits by day)
//
// Sourced: the meal and the mooncake under the full moon, the lanterns, the
// lion. The show's own: the family, the glue, the guarded cake, the hours and
// the weather. No goddess and no moon are drawn (the moon is the dashboard's),
// nothing is written anywhere, no fireworks, no costume but the lion's. No
// umbrellas: in rain a clear roof cloth stands over the table and the walking
// children wear hooded capes.
//
// The garden is one decoration (posts, string, table and the family as its
// parts, so their order is the show's own); the walkers, the lion, the girl
// who goes to it and the shadow are actors.

// ---- art
const MA_PAL = {
  ...PAL,
  J: "#2b3f7a", j: "#1b2955", R: "#c8382f", V: "#8f241f", C: "#8a8d96", c: "#62656f", G: "#2f8a47", g: "#1f6132",
  O: "#e07b24", X: "#a85514", Y: "#f0c22c", z: "#b08a14", L: "#3b3f4d", H: "#2a2226", W: "#dcdad4", S: "#f3c39c",
  q: "#c48a62", Q: "#8b5a2e", T: "#efe6d4", t: "#cfc3ab", B: "#4a6fb0", F: "#d99a3f", f: "#a8691f", D: "#5a2f1e",
  P: "#ffe9b0", p: "#ffb347", N: "#ffffff", n: "#a9bccf", M: "#d43a2f", m: "#f2c443", A: "#6e8fb8", a: "#c9d8ea",
  E: "#d8eefb", h: "#f4fbff", i: "#ffe6aa", K: "#1d1a1a", U: "#f6a5a0", e: "#5fa893",
};
const W = 40, HT = 40, CX = 18; // a person's grid: feet on the last row
const WHO = {
  grandfather: { h: 29, J: "J", d: "j", hair: "W", beard: true },
  mother: { h: 28, J: "R", d: "V", hair: "H", short: true },
  father: { h: 29, J: "C", d: "c", hair: "H", glasses: true },
  boy: { h: 23, J: "G", d: "g", hair: "H" },
  girl: { h: 21, J: "O", d: "X", hair: "H", buns: true },
  little: { h: 17, J: "Y", d: "z", hair: "H", fringe: true },
};
// Hands from the shoulder row (l, r: [dx, dy] from the middle), head turn t,
// up, eyes (o c w), mouth (n s o b).
const POSES = {
  stand: {}, tab: { l: [-4, 6], r: [4, 6] }, tabL: { l: [-4, 6], r: [4, 6], t: -1 }, tabR: { l: [-4, 6], r: [4, 6], t: 1 },
  up: { l: [-4, 6], r: [4, 6], up: 1 }, shut: { l: [-4, 6], r: [4, 6], e: "c" },
  cup: { l: [-2, 4], r: [2, 4] }, cupPoint: { l: [-2, 4], r: [8, 6], t: 1 }, cupUp: { l: [-2, 4], r: [2, 4], up: 1 },
  touch: { l: [-5, 6], r: [9, 5], t: 1 }, reachR: { l: [-4, 6], r: [11, 5], t: 1 }, reachL: { l: [-11, 5], r: [4, 6], t: -1 },
  overR: { l: [-4, 6], r: [13, -7], t: 1 }, overL: { l: [-13, -7], r: [4, 6], t: -1 },
  passR: { l: [-4, 6], r: [10, 3], t: 1 }, passL: { l: [-10, 3], r: [4, 6], t: -1 },
  hold: { l: [-2, 3], r: [2, 3] }, holdL: { l: [-2, 3], r: [2, 3], t: -1 }, holdR: { l: [-2, 3], r: [2, 3], t: 1 }, holdUp: { l: [-2, 3], r: [2, 3], up: 1 },
  high: { l: [-6, 6], r: [12, -7], up: 1, e: "w", m: "s" }, bite: { l: [-6, 6], r: [3, 0], e: "c", m: "b" }, chew: { l: [-4, 6], r: [4, 4], e: "c", m: "s" },
  blow: { l: [-9, -1], r: [4, 6], t: -1, m: "o" }, glue: { l: [-9, 3], r: [-5, 0], t: -1 }, glue2: { l: [-9, 3], r: [-7, 3], t: -1 },
  stuckR: { l: [-4, 6], r: [13, -2], t: 1, m: "o" }, pull: { l: [-6, 4], r: [13, 0], t: 1, m: "o" }, stuckL: { l: [-13, -2], r: [4, 6], t: -1, m: "o" },
  both: { l: [-3, 2], r: [3, 2], m: "o" }, meet: { l: [-4, 6], r: [13, 1], t: 1, m: "o" }, hug: { l: [-9, -1], r: [4, 6], t: -1, m: "s" },
  cough: { l: [-4, 7], r: [3, -3], e: "c", m: "o", t: 1 }, lift: { l: [-8, -3], r: [4, 6], t: -1 },
  fold: { l: [-3, 1], r: [3, 1], up: 1, m: "s" }, chin: { l: [-7, 6], r: [6, 6], t: -1 },
  cut1: { l: [-4, 6], r: [8, 1], t: 1 }, cut2: { l: [-4, 6], r: [8, 5], t: 1 },
  grab: { l: [-5, 2], r: [4, 6], t: -1 }, shake: { l: [-7, -3], r: [4, 6], t: -1, m: "o" }, shake2: { l: [-4, 0], r: [4, 6], t: -1, m: "o" }, stuck: { l: [-4, 2], r: [4, 6], t: -1, m: "o" },
  point: { l: [-13, -10], r: [4, 6], up: 1, t: -1, m: "o" }, pointW: { l: [-13, -10], r: [2, 3], up: 1, t: -1, m: "o" }, fanA: { l: [-4, 6], r: [12, -7], t: 1 }, fanB: { l: [-4, 6], r: [12, -4], t: 1 },
  peek: { l: [-4, 5], r: [5, 3], t: 1 }, laugh: { l: [-7, 1], r: [7, 1], e: "c", m: "o" }, stroke1: { l: [-5, 7], r: [10, 2], t: 1, m: "s" }, stroke2: { l: [-5, 7], r: [10, 5], t: 1, m: "s" },
  step: { l: [-5, 6], r: [6, 4], t: 1, walk: 1 }, gaze: { up: 1 },
  liftL: { l: [-12, 2], r: [-6, 5], t: -1 }, carry: { l: [-7, -4], r: [7, -4], m: "s" }, carryBite: { l: [-7, -4], r: [3, 0], e: "c", m: "b" }, carryDown: { l: [-7, -4], r: [8, 6], t: 1 },
  ride: { l: [-4, 4], r: [4, 4], ride: 1 }, rideHigh: { l: [-6, 4], r: [12, -7], up: 1, e: "w", m: "s", ride: 1 }, rideBite: { l: [-4, 4], r: [2, 0], e: "c", m: "b", ride: 1 },
};
// A hand that carries something goes its way in small steps, one pose each, so
// the thing is in the hand on every picture of the way. ...F: the same for the
// grandfather lifted four rows (in his blanket).
const PATHS = {};
function path(name, who, side, pts, base = {}) {
  const seq = [pts[0]];
  for (let k = 1; k < pts.length; k++) {
    const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / 2) || 1;
    for (let i = 1; i <= n; i++) seq.push([Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n)]);
  }
  PATHS[name] = seq.map((v, i) => {
    const other = side === "l" ? { r: [4, 6] } : { l: [-4, 6] };
    POSES[`${name}${i}`] = { ...other, ...base, [side]: v, for: who };
    return `${name}${i}`;
  });
}
for (const [F, d] of [["", 0], ["F", 4]]) {
  const gf = "grandfather";
  // the glass cover by its knob: up, over to the table's end, down
  path(`lid${F}`, gf, "l", [[8, -5 + d], [8, -9 + d], [3, -3 + d], [-5, -3 + d], [-8, -5 + d]]);
  // the knife by its handle: from the table up over the cake, and down through it
  path(`take${F}`, gf, "r", [[2, 6 + d], [3, -4 + d]], { t: 1 });
  path(`cut${F}`, gf, "r", [[3, -4 + d], [3, 4 + d]], { t: 1 });
}
path("fanDown", "grandfather", "r", [[12, -6], [15, -2], [15, 6]], { t: 1 });
// the smallest: her hand on the cover's rim, a finger's width up
path("peek", "little", "l", [[-8, -3], [-8, -7]], { t: -1 });
path("smell", "little", "l", [[-8, -7], [-8, -7]], { t: -1, e: "c", m: "o" });
for (const [side, name] of [["r", "in"], ["l", "out"]]) path(name, "little", side, side === "r" ? [[13, -2], [3, 2]] : [[-3, 2], [-13, -2]], { m: "o" });
for (const [F, d] of [["", 0], ["F", 4]]) POSES[`knob${F}`] = { l: [8, -5 + d], r: [4, 6], for: "grandfather" };
// the boy's free hand with the red paper: held up beside him, then across to the star's empty point
path("patch", "boy", "r", [[8, -6], [6, 3], [-3, 3], [-11, 0]], { l: [-9, 3], t: -1 });
// and back, empty, to rest against his jacket
path("rest", "boy", "r", [[-11, 0], [-3, 3], [3, 3]], { l: [-9, 3], t: -1 });
const PK = Object.keys(POSES), PF = Object.fromEntries(PK.map((k, i) => [k, i]));
const thick = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); if (Math.abs(x1 - x0) > Math.abs(y1 - y0)) line(g, x0, y0 + 1, x1, y1 + 1, ch); else line(g, x0 + 1, y0, x1 + 1, y1, ch); };
// The measures of a figure: top row, head rows, shoulder row, hip row.
const measure = (k) => { const h = WHO[k].h, hh = h >= 26 ? 9 : 8, top = HT - h, sy = top + hh + 1, hip = top + hh + (h >= 26 ? 10 : h >= 20 ? 7 : 5); return { top, hh, sy, hip, scale: h >= 26 ? 1 : h >= 20 ? 0.85 : 0.75 }; };
// Where a hand of who in pose is, in its grid.
function handAt(k, pose, side) {
  const M = measure(k), p = POSES[pose], v = p[side] || [side === "l" ? -6 : 6, 8];
  return [CX + Math.round(v[0] * M.scale), M.sy + Math.round(v[1] * M.scale)];
}
// One figure. o: wear (plain coat short cape), snow, step (0-3), sit, hands.
function person(k, pose, o = {}) {
  const S = WHO[k], M = measure(k), p = POSES[pose], g = grid(W, HT), [P, H, V] = pen(g);
  const low = o.sit ? 4 : 0, top = M.top + low, sy = M.sy + low, hip = M.hip + low, t = p.t || 0;
  const coat = o.wear === "coat", cape = o.wear === "cape", J = cape ? "A" : S.J, d = cape ? "a" : S.d;
  // legs
  if (p.ride) {
    for (const s of [-1, 1]) { thick(g, CX + s * 3, hip, CX + s * 7, hip + 2, "L"); V(CX + s * 7, hip + 2, hip + 2, "L"); V(CX + s * 7 + 1, hip + 2, hip + 2, "L"); H(CX + s * 7, CX + s * 7 + 1, hip + 3, "K"); }
  } else if (o.sit) {
    H(CX - 3, CX + 7, hip, "L"); H(CX - 3, CX + 7, hip + 1, "L");
    for (const x of [CX + 3, CX + 6]) { for (let y = hip + 2; y < HT - 1; y++) H(x, x + 1, y, "L"); H(x, x + 2, HT - 1, "K"); }
  } else {
    const st = o.step, sw = st === 0 ? 2 : st === 2 ? -2 : p.walk ? 1 : 0;
    for (const [x, s] of [[CX - 3, -1], [CX + 1, 1]]) for (let y = hip; y < HT; y++) {
      const dx = Math.round((s * sw * (y - hip)) / Math.max(1, HT - 1 - hip));
      H(x + dx, x + dx + (y === HT - 1 ? 2 : 1), y, y === HT - 1 ? "K" : "L");
    }
  }
  // torso
  const wd = coat ? 5 : 4, end = cape ? Math.min(HT - 4, hip + 4) : coat ? Math.min(HT - 3, hip + 2) : hip;
  for (let y = sy - 1; y <= end; y++) { const a = wd + (y > hip - 3 && (coat || cape) ? 1 : 0) - (y === sy - 1 ? 1 : 0); H(CX - a, CX + a, y, J); }
  if (coat) { V(CX, sy, end, d); H(CX - 3, CX + 3, sy - 1, "M"); H(CX - 2, CX + 2, sy, "M"); }
  else if (!cape) V(CX, sy + 1, end - 1, d);
  // head
  const hx = CX + t, up = p.up ? 1 : 0, b = top + M.hh - 1;
  for (let y = top; y <= b; y++) { const a = y === top || y === b ? 3 : 4; H(hx - a, hx + a, y, "s"); }
  const hair = S.hair;
  H(hx - 3, hx + 3, top, hair); if (!up) H(hx - 4, hx + 4, top + 1, hair);
  V(hx - 4, top + 1, top + (S.short || S.buns ? b - top : 4), hair); V(hx + 4, top + 1, top + (S.short || S.buns ? b - top : 4), hair);
  if (S.short) { V(hx - 5, top + 2, b, hair); V(hx + 5, top + 2, b, hair); if (!up) H(hx - 3, hx + 3, top + 1, hair); }
  if (t) V(hx - 3 * t, top + 1, b - 1, hair), V(hx - 2 * t, top + 1, top + 3, hair);
  if (S.fringe && !up) H(hx - 3, hx + 3, top + 2, hair);
  if (S.buns) for (const s of [-1, 1]) { H(hx + s * 5 - 1, hx + s * 5 + 1, top - 1, hair); H(hx + s * 5 - 1, hx + s * 5 + 1, top, hair); H(hx + s * 5 - 1, hx + s * 5 + 1, top + 1, hair); P(hx + s * 5, top - 2, hair); P(hx + s * 4, top + 2, "M"); }
  const ey = top + (up ? 2 : 4), ex = hx + t, e = p.e || "o";
  if (S.glasses) for (const s of [-2, 2]) { H(ex + s - 1, ex + s + 1, ey - 1, "A"); H(ex + s - 1, ex + s + 1, ey + 1, "A"); P(ex + s - 1, ey, "A"); P(ex + s + 1, ey, "A"); P(ex, ey - 1, "A"); }
  for (const s of [-2, 2]) if (e === "c" || (e === "w" && s < 0)) H(ex + s - 1, ex + s, ey, "Q"); else if (e === "w") { V(ex + s - 1, ey, ey + 1, "N"); V(ex + s, ey, ey + 1, "K"); } else P(ex + s, ey, "K");
  const my = top + (up ? 4 : 6), m = p.m || "n";
  if (m === "o" || m === "b") { H(ex - 1, ex, my, "D"); H(ex - 1, ex, my + 1, "D"); } else if (m === "s") { H(ex - 1, ex + 1, my + 1, "D"); P(ex - 2, my, "D"); P(ex + 2, my, "D"); } else H(ex - 1, ex + 1, my, "D");
  if (S.beard) { H(ex - 2, ex + 2, my - 1, "W"); H(ex - 1, ex + 1, my, m === "o" ? "D" : "q"); for (let y = my + 1; y <= b + 3; y++) { const a = y <= b ? 1 : 0; H(ex - a, ex + a, y, "W"); } }
  if (cape) { H(hx - 4, hx + 4, top - 2, "A"); H(hx - 5, hx + 5, top - 1, "A"); H(hx - 5, hx + 5, top, "A"); V(hx - 5, top + 1, b + 1, "A"); V(hx + 5, top + 1, b + 1, "A"); V(hx - 4, top + 1, top + 2, "a"); V(hx + 4, top + 1, top + 2, "a"); }
  // arms, each with its own hand
  for (const side of ["l", "r"]) arm(g, k, pose, side, o.wear, sy);
  if (o.snow) { H(hx - 3, hx + 3, top - (cape ? 3 : 1), "N"); H(hx - 4, hx + 4, top - (cape ? 2 : 0), "N"); H(hx - 3, hx + 3, top - (cape ? 1 : -1), "n"); for (const s of [-1, 1]) { H(CX + s * 3, CX + s * 5, sy - 1, "N"); H(CX + s * 3, CX + s * 5, sy, "n"); } }
  return g;
}
// One arm from its shoulder to its hand (also drawn alone, over what it holds).
function arm(g, k, pose, side, wear, sy = measure(k).sy, handOnly = false) {
  const S = WHO[k], M = measure(k), [, H] = pen(g), s = side === "l" ? -1 : 1;
  const d = wear === "cape" ? "a" : S.d, wd = wear === "coat" || wear === "cape" ? (wear === "coat" ? 5 : 4) : 4;
  const v = POSES[pose][side] || [s * 6, 8], x = CX + Math.round(v[0] * M.scale), y = sy + Math.round(v[1] * M.scale), x0 = CX + s * wd, y0 = sy;
  const ex = Math.round((x0 + x) / 2) + (Math.abs(x - x0) < 6 ? s * 2 : 0), ey = Math.round((y0 + y) / 2) + (Math.abs(y - y0) < 7 ? 2 : 0);
  if (!handOnly) { thick(g, x0, y0, ex, ey, d); thick(g, ex, ey, x, y, wear === "short" ? "s" : d); }
  H(x - 1, x + 1, y, "S"); H(x - 1, x + 1, y + 1, "S");
  return g;
}
// The paper lanterns (their middle at cx, cy), each about as big as a head.
function lantern(g, kind, cx, cy, lit, stage = 3) {
  const [P, H, V] = pen(g);
  if (kind === "star") {
    const c = lit ? "M" : "V";
    const rows = [[0], [0], [1], [1], [5], [4], [3], [3], [4], [4]];
    const spans = [[[0, 0]], [[0, 0]], [[-1, 1]], [[-1, 1]], [[-6, 6]], [[-4, 4]], [[-3, 3]], [[-3, 3]], [[-4, -1], [1, 4]], [[-5, -3], [3, 5]]];
    rows.forEach((_, i) => spans[i].forEach(([a, b]) => H(cx + a, cx + b, cy - 5 + i, c)));
    if (lit) { H(cx - 1, cx + 1, cy, "m"); H(cx - 1, cx + 1, cy + 1, "m"); P(cx, cy - 1, "m"); }
    // 1: the top point still missing; 4: just glued on, in the brighter paper
    if (stage === 1 || stage === 4) for (let y = cy - 5; y <= cy - 2; y++) for (let x = cx - 1; x <= cx + 1; x++) if (g[y][x] === c) g[y][x] = stage === 1 ? "." : "M";
  } else if (kind === "rabbit") {
    const c = lit ? "P" : "N", full = stage, ry = full === 1 ? 1 : full === 2 ? 2 : 4;
    for (let y = -ry; y <= ry; y++) { const a = Math.round(5 * Math.sqrt(1 - (y * y) / ((ry + 0.6) ** 2))); H(cx - a, cx + a, cy + 1 + y, c); }
    const eh = full === 1 ? 2 : full === 2 ? 3 : 6;
    for (const x of [cx, cx + 3]) { V(x, cy + 1 - ry - eh, cy + 1 - ry, c); V(x + 1, cy + 1 - ry - eh + 1, cy + 1 - ry, "U"); }
    P(cx + 3, cy, "M"); P(cx - 5, cy + 2, "n"); V(cx - 1, cy + 2 - ry, cy + ry, "n");
  } else {
    const c = lit ? "p" : "O";
    for (let y = -4; y <= 4; y++) { const a = Math.round(5 * Math.sqrt(1 - (y * y) / 21)); H(cx + 1 - a, cx + 1 + a, cy + y, c); }
    for (let i = 0; i < 5; i++) V(cx - 4 - i, cy - i, cy + i, c);
    P(cx + 4, cy - 1, "K"); V(cx, cy - 3, cy + 3, "X"); V(cx + 2, cy - 2, cy + 2, lit ? "P" : "X"); H(cx + 4, cx + 5, cy + 1, "M");
  }
}
// The walking children: 0-3 walk, 4 stand, 5 the lantern high, 6 low.
const KIDS = [{ who: "boy", lamp: "star" }, { who: "girl", lamp: "rabbit" }, { who: "little", lamp: "fish" }];
const KW = 48, LAMP_AT = 31;
function walker(i, f, o) {
  const { who, lamp } = KIDS[i], M = measure(who);
  const dy = f === 5 ? -7 : f === 6 ? 2 : 0;
  POSES.walkHold = { l: [-6, 7], r: [8, 3 + dy / M.scale], t: 1 };
  const body = person(who, "walkHold", { wear: o.wear, snow: o.snow, step: f < 4 ? f : null });
  delete POSES.walkHold;
  const g = grid(KW, HT), [, H, V] = pen(g);
  body.forEach((r, y) => r.forEach((c, x) => { if (c !== ".") g[y][x] = c; }));
  const hy = M.sy + Math.round((3 + dy / M.scale) * M.scale), hx = CX + Math.round(8 * M.scale);
  const lx = LAMP_AT + o.wind * 4 + (f === 1 ? 1 : f === 3 ? -1 : 0) * (o.wind ? 0 : 1), ly = Math.min(HT - 7, hy + 3) - (o.wind ? 4 : 0);
  const tip = [LAMP_AT, ly - 9];
  const fx = lx + (lamp === "fish" ? 2 : 0);
  lantern(g, lamp, fx, ly, o.lit);
  line(g, tip[0], tip[1], fx, ly - 4, "K"); thick(g, hx, hy, tip[0], tip[1], "Q");
  if (o.bag) { const rb = lx + (lamp === "fish" ? 10 : 7); for (let y = ly - 7; y <= ly + 6; y++) for (const x of [lx - 8, rb]) if (y > ly - 5) g[y][x] = "n"; H(lx - 8, rb, ly + 6, "n"); line(g, lx - 8, ly - 5, lx - 1, ly - 8, "n"); line(g, rb, ly - 5, lx + 1, ly - 8, "n"); V(lx - 6, ly - 2, ly + 2, "N"); }
  H(hx - 1, hx + 1, hy, "S"); H(hx - 1, hx + 1, hy + 1, "S");
  return out(g);
}
// The lion, facing left: 0 1 dancing, 2 3 the head shaken, 4 a blink, 5 flat, 6 flat and the tail up, 7 leaping.
const LW = 52, LH = 36;
function lion(f) {
  const g = grid(LW, LH), [P, H, V] = pen(g), flat = f === 5 || f === 6;
  const by = flat ? 24 : f === 7 ? 10 : 15, hy = flat ? 17 : f === 7 ? 3 : f === 1 ? 10 : 7, hx = f === 2 ? -1 : f === 3 ? 3 : 1;
  // the cloth and the two dancers' legs under it
  for (let y = 0; y < 10; y++) { const a = y < 2 ? 3 - y : 0; H(16 + a, 44 - a, by + y, y > 7 ? "m" : "M"); }
  for (let x = 20; x < 44; x += 6) { H(x, x + 2, by + 2, "m"); H(x + 3, x + 4, by + 5, "m"); }
  H(18, 43, by + 9, "N");
  if (!flat) for (const [x, s] of [[19, 1], [25, -1], [33, 1], [39, -1]]) {
    const k = f === 1 ? s * 2 : f === 7 ? s * 3 : 0, end = f === 7 ? by + 17 : LH - 2;
    for (let y = by + 10; y <= end; y++) { const d = Math.round((k * (y - by - 10)) / Math.max(1, end - by - 10)); H(x + d, x + d + 2, y, y > end - 2 ? "m" : "M"); }
    H(x + k - 1, x + k + 2, end + 1, "K");
  } else for (const x of [19, 27, 35, 43]) { H(x, x + 4, LH - 2, "M"); H(x - 1, x + 1, LH - 1, "m"); }
  // the tail
  const up = f === 6 ? -8 : 0;
  thick(g, 44, by + 3, 48, by + up, "M"); H(46, 50, by + up - 2, "N"); H(47, 49, by + up - 3, "N"); H(47, 49, by + up - 1, "N");
  // the big head
  for (let y = 0; y < 17; y++) { const a = y === 0 ? 5 : y === 1 ? 3 : y === 2 ? 1 : y > 14 ? 1 : 0; H(hx + 2 + a, hx + 20 - a, hy + y, "M"); }
  H(hx + 9, hx + 13, hy - 2, "m"); H(hx + 10, hx + 12, hy - 3, "m");
  H(hx + 4, hx + 18, hy + 2, "m");
  for (const x of [hx + 4, hx + 13]) {
    H(x, x + 4, hy + 3, "N"); H(x - 1, x + 5, hy + 4, "N");
    if (f === 4) { H(x - 1, x + 5, hy + 5, "M"); H(x - 1, x + 5, hy + 6, "m"); H(x - 1, x + 5, hy + 7, "K"); H(x, x + 4, hy + 4, "M"); H(x, x + 4, hy + 3, "M"); H(x - 1, x + 5, hy + 4, "M"); }
    else { for (let y = 5; y <= 7; y++) H(x - (y < 7 ? 1 : 0), x + (y < 7 ? 5 : 4), hy + y, "N"); H(x + 1, x + 3, hy + 5, "K"); H(x + 1, x + 3, hy + 6, "K"); P(x + 1, hy + 5, "N"); }
  }
  H(hx + 9, hx + 13, hy + 9, "m"); H(hx + 10, hx + 12, hy + 10, "m");
  H(hx + 3, hx + 19, hy + 12, "K"); H(hx + 4, hx + 18, hy + 13, "D");
  for (let x = hx + 2; x <= hx + 20; x++) { const n = x % 3 === 0 ? 5 : x % 3 === 1 ? 4 : 3; for (let i = 0; i < n; i++) P(x, hy + 14 + i, "N"); }
  for (let x = hx + 1; x <= hx + 3; x++) V(x, hy + 7, hy + 14, "N");
  return out(g);
}
// The table with its cloth; a chair; posts; the string's round lanterns.
function tableArt(w) {
  const g = grid(w, 14), [P, H, V] = pen(g);
  H(8, w - 9, 0, "n"); H(3, w - 4, 1, "n"); H(0, w - 1, 2, "n");
  H(0, w - 1, 3, "t");
  // the cloth, its hem hanging round
  for (let x = 0; x < w; x++) { const u = (2 * x) / (w - 1) - 1, end = 8 + Math.round(5 * Math.sqrt(Math.max(0, 1 - u * u))); V(x, 4, end, "T"); P(x, end - 1, "B"); if (x % 9 === 6) V(x, 5, end - 2, "t"); }
  return out(g);
}
const CUP = [["NNNNN", "BBBBB", "NNNNN", ".NNN."], ["NN...", "BNNN.", ".BNNN", "..BNN", "...B."]].map((rows) => { const g = grid(7, 7); stamp2(g, rows, 1, 6 - rows.length); return out(g); });
function stamp2(g, rows, x, y) { rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") px(g, x + i, y + j, c); })); }
const small = (rows) => { const g = grid(rows[0].length + 2, rows.length + 2); stamp2(g, rows, 1, 1); return out(g); };
// a round blue pot: the knob on its lid, the spout to the left, the handle to the right
const TEAPOT = small([
  ".......JJ......",
  ".......BB......",
  ".....JJJJJJ....",
  "BB..BBBBBBBB...",
  ".BB.BaaBBBBBBBB",
  "..BBBaBBBBBB..B",
  "...BBaBBBBBB..B",
  "....BBBBBBBBBBB",
  ".....BBBBBBB...",
  ".....JJJJJJ....",
]);
// The mooncake on its plate: 0 whole, 1 2 3 cut across once, twice, three times, then 5 4 3 2 1 wedges left, 9 none.
function cake(f) {
  const g = grid(16, 10), [P, H] = pen(g);
  H(1, 14, 8, "N"); H(3, 12, 9, "a");
  if (f === 9) return out(g);
  const rows = [[5, 10], [3, 12], [2, 13], [3, 12]];
  rows.forEach(([a, b], i) => H(a, b, 2 + i, "F"));
  H(2, 13, 6, "f"); H(3, 12, 7, "f");
  if (f === 0) { for (const [x, y] of [[7, 3], [8, 3], [6, 4], [9, 4], [7, 4], [8, 4], [7, 5], [8, 5], [5, 3], [10, 3], [4, 4], [11, 4], [5, 5], [10, 5]]) P(x, y, (x === 7 || x === 8) && y === 4 ? "P" : "f"); return out(g); }
  if (f >= 1) for (let y = 2; y <= 7; y++) H(7, 8, y, "D");
  if (f >= 2) for (let i = 0; i < 6; i++) { H(3 + i * 2, 4 + i * 2, 2 + i, "D"); }
  if (f >= 3) for (let i = 0; i < 6; i++) { H(11 - i * 2, 12 - i * 2, 2 + i, "D"); }
  if (f >= 4) { const gone = f - 3, W6 = [[1, 6], [9, 14], [1, 5], [10, 14], [6, 9]]; for (let k = 0; k < gone && k < 5; k++) for (let y = k < 2 ? 2 : 5; y <= (k < 2 ? 4 : 7); y++) for (let x = W6[k][0]; x <= W6[k][1]; x++) if (g[y][x] !== "N") g[y][x] = "."; }
  return out(g);
}
const WEDGE = [small(["..FFF", "FFFFF", "DDDDD", "fffff"]), small(["..F..", ".FFF.", ".DDD.", ".fff."])];
const COVER = (() => { const g = grid(18, 13), [P, H, V] = pen(g); H(8, 9, 0, "n"); H(8, 9, 1, "n"); H(5, 12, 2, "n"); H(3, 4, 3, "n"); H(13, 14, 3, "n"); P(2, 4, "n"); P(15, 4, "n"); V(1, 5, 12, "n"); V(16, 5, 12, "n"); V(4, 4, 7, "N"); P(5, 3, "N"); P(13, 5, "h"); P(13, 6, "h"); H(1, 16, 12, "n"); return out(g); })();
const KNIFE = small(["QQQQNNNNNN", "....nnnnnn"]);
const post = () => { const g = grid(5, 53), [, H, V] = pen(g); V(1, 1, 52, "Q"); V(2, 1, 52, "b"); V(3, 1, 52, "Q"); H(1, 3, 0, "Q"); return out(g); };
const snowCap = small(["NNN", "nnn"]);
// the string's sag at x of w; a strong wind drags its belly to one side
const sag = (x, w, wind) => Math.round(6 * Math.sin(Math.PI * Math.max(0, Math.min(1, x / (w - 1))) ** (wind ? 2.2 : 1)));
const rope = (w, wind) => { const g = grid(w, 8), [P] = pen(g); let was = 0; for (let x = 0; x < w; x++) { const y = sag(x, w, wind); for (let k = Math.min(was, y); k <= Math.max(was, y); k++) if (k !== was || was === y) P(x, k, "K"); was = y; } return out(g); };
const ropeSnow = (w) => { const g = grid(w, 8), [P] = pen(g); for (let x = 2; x < w - 2; x++) { const y = Math.round(6 * Math.sin((Math.PI * x) / (w - 1))); if ((x >> 2) % 3) { P(x, y - 1, "N"); P(x, y, "n"); } } return g.map((r) => r.join("")); };
const ball = (c, lit, lean) => { const g = grid(15, 12), [, H, V] = pen(g); const row = (y, a, b, ch) => { const d = lean ? Math.floor(y / 2) : 0; H(a + d, b + d, y, ch); }; row(0, 4, 4, "K"); row(1, 4, 4, "K"); row(2, 2, 6, "m"); for (let y = 3; y <= 8; y++) { row(y, y === 3 || y === 8 ? 2 : 1, y === 3 || y === 8 ? 6 : 7, c); if (y > 3 && y < 7) row(y, 2, lit ? 3 : 2, lit ? "P" : c === "M" ? "V" : "z"); } row(9, 2, 6, "m"); row(10, 4, 4, "M"); row(11, 4, 4, "M"); return out(g); };
const balls = [false, true].flatMap((lean) => [ball("M", false, lean), ball("Y", false, lean), ball("M", true, lean), ball("Y", true, lean)]);
// the same lanterns taken in and stood on the table: squat, below every face
const lamp = (c, lit) => { const g = grid(10, 12), [P, H, V] = pen(g); H(4, 5, 1, "m"); P(3, 2, "m"); P(6, 2, "m"); H(2, 7, 3, "m"); for (let y = 4; y <= 8; y++) H(y === 4 || y === 8 ? 2 : 1, y === 4 || y === 8 ? 7 : 8, y, c); V(3, 5, 7, lit ? "P" : c === "M" ? "V" : "z"); H(3, 6, 9, "m"); return out(g); };
const lamps = [lamp("M", false), lamp("Y", false), lamp("M", true), lamp("Y", true)];
const CHAIR = (() => { const g = grid(16, 22), [, H, V] = pen(g); V(1, 0, 21, "Q"); V(2, 0, 21, "b"); H(1, 12, 13, "b"); H(1, 12, 14, "Q"); V(12, 14, 21, "Q"); H(1, 5, 1, "Q"); H(1, 5, 5, "Q"); return out(g); })();
// a clear cloth: a pale sheet with a hem, drawn half through
const roof = (w) => { const g = grid(w, 14), [P, H] = pen(g); for (let x = 0; x < w; x++) { const y = 1, hem = y + 8 + (x % 10 < 5 ? 1 : 0); for (let k = y; k <= hem; k++) P(x, k, (x + k) % 17 < 3 ? "h" : "E"); P(x, y, "A"); P(x, y + 1, "a"); P(x, hem, "A"); } return out(g); };
// the missing point, cut to fit
const PAPER = small([".M.", ".M.", "MMM", "MMM"]);
// the round paper fan: its stick in the hand (the same spot in all three), the
// leaf up and to the right; the third is the fan laid flat
const FAN = [0, 1, 2].map((k) => { const g = grid(17, 17), [P] = pen(g), flat = k === 2, cx = flat ? 11 : 10 + k, cy = flat ? 14 : 5 + k; line(g, 1, 14, flat ? 6 : cx - 3, flat ? 14 : cy + 3, "Q"); for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { if (flat ? (x * x) / 30 + (y * y) / 6 <= 1 : x * x + y * y <= 30) P(cx + x, cy + y, (Math.floor((Math.atan2(y - 5, x) + 3.2) * 6) % 2) ? "e" : "P"); } return out(g); });
// the one blanket: round the two of them in one piece, or left round him alone
const blanket = (necks) => { const g = grid(36, 13), [P] = pen(g), last = necks[necks.length - 1] + 9; for (let x = 0; x <= last; x++) { const d = Math.min(...necks.map((c) => Math.abs(x - c))); let top = d <= 2 ? 3 : d <= 7 ? 0 : 1; if (x < necks[0] - 7) top = necks[0] - 7 - x + 1; if (x > last - 2) top = x - (last - 2) + 2; for (let y = top; y < 13; y++) P(x, y, x % 7 === 3 || y === 7 ? "m" : "R"); } return out(g); };
const BLANKET = [blanket([9, 25]), blanket([9])];
// the paper lanterns alone (the morning's table)
const loose = (kind, stage) => { const g = grid(17, 17); lantern(g, kind, 8, 9, false, stage); return out(g); };
const LOOSE = { star1: loose("star", 1), star3: loose("star", 4), rabbit1: loose("rabbit", 1), rabbit2: loose("rabbit", 2), rabbit3: loose("rabbit", 3), fish: loose("fish", 3) };
// The fish's shadow on the ground, in the pool of the lantern's light.
const shadow = (k) => { const g = grid(32, 11); for (let y = 0; y < 11; y++) for (let x = 0; x < 32; x++) if (((x - 15.5) / 16) ** 2 + ((y - 5) / 5.6) ** 2 <= 1) g[y][x] = "i"; const d = [0, 2, 0, -2][k], cx = 17 + d; for (let y = 1; y <= 9; y++) for (let x = 0; x < 32; x++) if (((x - cx) / 8) ** 2 + ((y - 5) / 4.4) ** 2 <= 1) g[y][x] = "L"; for (let i = 0; i < 6; i++) for (let y = 5 - i + 1; y <= 5 + i - 1; y++) px(g, cx - 7 - i, y + (i > 2 ? [0, 1, 0, -1][k] : 0), "L"); px(g, cx + 4, 4, "i"); return g.map((r) => r.join("")); };
const PUFF = small([".NNN.", "NNNNN", ".NNn."]);

const art = (frames, o) => ({ frames, pal: MA_PAL, ...o });
const thin = (frames) => art(frames, { ring: false });
const WEARS = ["plain", "coat", "short"];
const pkey = (who, wear, snow, sit) => `${who}-${wear}${snow ? "-snow" : ""}${sit ? "-sit" : ""}`;
const PEOPLE = Object.fromEntries(WEARS.map((wear) => [wear, Object.fromEntries(Object.keys(WHO).flatMap((who) => [false, true].flatMap((snow) =>
  (who === "grandfather" ? [false, true] : [false]).map((sit) => [pkey(who, wear, snow, sit), art(PK.map((p) => out(person(who, p, { wear, snow, sit }))))]))))]));
const akey = (who, side, wear) => `arm-${who}-${side}-${wear}`;
const ARMS = Object.fromEntries(WEARS.map((wear) => [wear, Object.fromEntries(Object.keys(WHO).flatMap((who) => ["l", "r"].map((side) =>
  [akey(who, side, wear), art([false, true].flatMap((handOnly) => PK.map((p) => out(arm(grid(W, HT), who, p, side, wear, undefined, handOnly)))))])))]));
const wkey = (i, wear, snow, wind, lit, bag) => `w${i}-${wear}${snow ? "-snow" : ""}-${wind}${lit ? "-lit" : ""}${bag ? "-bag" : ""}`;
const WALKERS = {};
for (const [wear, bag] of [["plain", false], ["coat", false], ["short", false], ["cape", true]]) {
  WALKERS[wear] = {};
  for (let i = 0; i < 3; i++) for (const snow of [false, true]) for (const wind of [-1, 0, 1]) for (const lit of [false, true])
    WALKERS[wear][wkey(i, wear, snow, wind, lit, bag)] = art(Array.from({ length: 7 }, (_, f) => walker(i, f, { wear, snow, wind, lit, bag })));
}
const THINGS = {
  table: art([tableArt(76)]), tableN: art([tableArt(58)]), chair: art([CHAIR]), post: art([post()]), cap: art([snowCap]),
  rope: thin([rope(120)]), ropeN: thin([rope(94)]), ropeW: thin([rope(120, 1)]), ropeWN: thin([rope(94, 1)]), lamp: art(lamps), ropeSnow: thin([ropeSnow(120)]), ropeSnowN: thin([ropeSnow(94)]), ball: art(balls), cup: art(CUP), teapot: art([TEAPOT]),
  cake: art([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(cake)), wedge: art(WEDGE), cover: thin([COVER]), knife: art([KNIFE]), roof: thin([roof(62)]), roofN: thin([roof(96)]),
  paper: art([PAPER]), fan: art(FAN), blanket: art(BLANKET), lion: art([0, 1, 2, 3, 4, 5, 6, 7].map(lion)), shadow: thin([0, 1, 2, 3].map(shadow)), puff: art([PUFF]),
  ...Object.fromEntries(Object.entries(LOOSE).map(([k, v]) => [k, art([v])])),
};
const things = lazyArt(THINGS);
const PEOPLE_ART = Object.fromEntries(WEARS.map((w) => [w, lazyArt(PEOPLE[w])]));
const ARM_ART = Object.fromEntries(WEARS.map((w) => [w, lazyArt(ARMS[w])]));
const WALKER_ART = Object.fromEntries(Object.keys(WALKERS).map((w) => [w, lazyArt(WALKERS[w])]));
const ART = { ...THINGS, ...Object.assign({}, ...Object.values(PEOPLE)), ...Object.assign({}, ...Object.values(ARMS)), ...Object.assign({}, ...Object.values(WALKERS)) };

// ---- the story's choices (pure; the unit tests check it)
// The scenes of this part of the day, the one that opens first: by day, two take turns.
function sceneOf(ctx) {
  const storm = ctx.family === "storm";
  if (ctx.phase === "dawn" || smallHours(ctx)) return ["early"];
  if (ctx.phase === "morning") return ["paper"];
  if (ctx.phase === "dusk") return ["lanterns"];
  if (ctx.phase === "night") return storm ? ["moon"] : ["moon", "lanterns"];
  return storm ? ["guard"] : ["lion", "guard"];
}
function planOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", freezing = ctx.band === "freezing", hot = ctx.band === "hot";
  return {
    scenes: sceneOf(ctx),
    wet, storm: f === "storm", wind: windOf(ctx) >= 2 ? 1 : 0, snow: f === "snow" || freezing, freezing, hot, fog: f === "fog",
    wear: freezing ? "coat" : hot ? "short" : "plain",
    walkWear: wet ? "cape" : freezing ? "coat" : hot ? "short" : "plain",
    lit: lampsLit(ctx),
  };
}

// ---- the garden (art px in its box: feet on the last row, H - 1)
const BH = 56, WIDE = 132, NARROW = 100;
const AT = { chair: 14, gf: 34, little: 52, father: 66, mother: 80, girl: 98, boy: 114 };
const CAKE_X = 42, TOP_ROW = BH - 14; // the table's top surface
const CUPS = { wide: [25, 31, 56, 62, 68, 74], narrow: [25, 31, 53, 59, 56, 62], early: [28, 37, 46, 55, 64, 73], storm: [25, 31, 52, 62, 72, 82] };
const part = (id, sp, x, y, z, o = {}) => ({ id, sp, f: 0, x, y, z, op: 1, ...o }); // x, y: art px of the picture's top left
const sheet = (X, who, sit) => PEOPLE_ART[X.P.wear]()[pkey(who, X.P.wear, X.P.snow, sit)];
// A figure with its middle at cx, lifted `lift` rows (behind the table: 0 for the grown, more for the little one).
const fig = (X, id, who, cx, pose, o = {}) => part(id, sheet(X, who, o.sit), cx - CX - 1, BH - HT - 2 - (o.lift || 0), o.z || 2, { f: PF[pose], who, pose, cx, lift: o.lift || 0, sit: o.sit || false });
const LIFT = { boy: 4, girl: 6, little: 10 };
// The hand of figure p, in art px of the box.
const handOf = (p, side = "r") => { const [hx, hy] = handAt(p.who, p.pose, side); return [p.cx - CX + hx + 1 - 1, BH - HT - 1 - p.lift + hy + (p.sit ? 4 : 0)]; };
const mid = (sp, x, y, sc = 2) => [x - Math.round(sp.w / sc / 2), y - Math.round(sp.h / sc / 2)];

function garden(X, narrow, counting, patching) {
  const S = things(), P = X.P, w = narrow ? NARROW : WIDE, N = narrow ? "N" : "";
  const list = [], add = (...a) => list.push(part(...a));
  const wind = P.wind, len = narrow ? 94 : 120, rx = narrow ? 2 : 4; // the wide string from post to post
  for (const [i, x] of [1, narrow ? w - 6 : w - 10].entries()) { add(`post${i}`, S.post, x, BH - 55, 1); if (P.snow) add(`cap${i}`, S.cap, x, BH - 56, 6); }
  add("rope", S[`rope${wind ? "W" : ""}${N}`], rx, 1, 1);
  if (P.snow && !wind) add("ropeSnow", S[`ropeSnow${N}`], narrow ? 3 : 4, 2, 6);
  const tx = 20;
  add("table", S[`table${N}`], tx - 1, TOP_ROW - 1, 4);
  const cups = CUPS[counting ? "early" : narrow ? "narrow" : P.storm ? "storm" : "wide"];
  // in a storm in front of the lanterns; the two by the grandfather before the
  // cover he sets down there; on the small table the last two stand in front
  cups.forEach((x, i) => add(`cup${i}`, S.cup, x - 3, TOP_ROW - (P.storm ? 2 : 6) + (narrow && !counting && i > 3 ? 3 : 0), i < 2 ? 6.2 : P.storm ? 5.6 : 5));
  add("teapot", S.teapot, narrow ? (P.storm ? 68 : 63) : P.storm || patching ? 84 : 81, TOP_ROW - (patching && !narrow ? 8 : 11), 5);
  // the string's lanterns hang from it, or are taken in and stand on the table
  if (!P.storm) (narrow ? [10, 44, 74] : [18, 43, 98]).forEach((x, i) => {
    const bx = x + wind * 3, y = sag(bx + 5 - rx, len, wind), lit = P.lit, mx = bx + 4 + wind * 3;
    if (lit) list.push({ id: `glow${i}`, glow: P.fog ? 46 : 30, x: mx, y: y + 7, z: 1, op: 0.9 });
    if (P.fog) list.push({ id: `disc${i}`, glow: 40, x: mx, y: y + 7, z: 1, op: 1, bg: "radial-gradient(circle, rgba(200,205,215,.75) 40%, rgba(200,205,215,0) 70%)" });
    add(`ball${i}`, S.ball, bx, y, 3, { f: (i % 2) + (lit ? 2 : 0) + (wind ? 4 : 0), sway: wind });
    if (P.snow) add(`ballSnow${i}`, S.cap, bx + 2, y + 1, 6, { sway: wind });
  });
  else (narrow ? [58, 67] : [53, 63, 73]).forEach((x, i) => {
    if (P.lit) list.push({ id: `glow${i}`, glow: 26, x: x + 5, y: TOP_ROW - 3, z: 4.5, op: 0.9 });
    add(`ball${i}`, S.lamp, x - 1, TOP_ROW - 10, 5.5, { f: (i % 2) + (P.lit ? 2 : 0) });
  });
  // (the wide cloth in two halves, side by side: one picture is at most 120 wide)
  if (P.wet) (narrow ? [2] : [2, 64]).forEach((x, i) => add(i ? "roofR" : "roof", S[`roof${N}`], x, 0, 8, { op: 0.6 }));
  return list;
}
// The cake (frame f) and, over it, its glass cover.
function cakeParts(X, list, f, covered) {
  const S = things();
  list.push(part("cake", S.cake, CAKE_X - 8, TOP_ROW - 9, 5, { f }));
  if (covered) list.push(part("cover", S.cover, CAKE_X - 9, TOP_ROW - 12, 6));
}

// The pictures of the box, drawn from data.parts (a redraw after a scroll shows the same).
const partHtml = (p) => (p.glow ? steadyGlowHtml(p.glow, p.x * 2, p.y * 2, { opacity: p.op, bg: p.bg, attrs: `data-p="${p.id}"` })
  : frameHtml(p.sp, p.f, p.x * 2, p.y * 2, { attrs: `data-p="${p.id}"${p.who ? ` data-who="${p.who}" data-pose="${p.pose}"` : ` data-f="${p.f}"`}`, style: `z-index:${Math.round(p.z * 10)};opacity:${p.op};` }));
function drawGarden(box) {
  box.el.innerHTML = `<div data-garden style="position:absolute;inset:0;isolation:isolate">${box.data.parts.map(partHtml).join("")}</div>`;
  box.data.drawn = box.el;
}
function gardenFor(run, cards, narrow, parts) {
  const st = run.ma || (run.ma = {});
  const w = (narrow ? NARROW : WIDE) * 2;
  if (!st.d || st.d.dead || st.d.data.narrow !== narrow) {
    st.d = run.decorate({
      id: "ma-garden", zone: "top", w, h: BH * 2, inset: 4, sink: 2,
      data: { parts, narrow },
      pick: onCardEl(cards.el), draw: drawGarden, grow: (b) => fadeIn(b, 600), leave: fadeOut,
    });
  }
  return st.d;
}
// The box's element now, and a part of it.
const boxEl = (X) => { const b = X.d && firstBox(X.d); return b ? b.el : null; };
const elOf = (X, id) => { const e = boxEl(X); return e ? e.querySelector(`[data-p="${id}"]`) : null; };
const partsOf = (X) => (X.d ? X.d.data.parts : X.list) || [];
const get = (X, id) => partsOf(X).find((p) => p.id === id);
// Change a part (frame or pose, place, opacity), at once.
function put(X, id, o) {
  const p = get(X, id);
  if (!p) return;
  if (o.pose != null) o.f = PF[o.pose];
  if (o.cx != null) o.x = o.cx - CX - 1;
  if (o.lift != null) o.y = BH - HT - 2 - o.lift;
  Object.assign(p, o);
  const el = elOf(X, id);
  if (!el) return;
  if (o.f != null) { setFrame(el, p.sp, p.f); if (p.who) el.dataset.pose = p.pose; else el.dataset.f = p.f; }
  el.style.left = `${p.x * 2}px`; el.style.top = `${p.y * 2}px`;
  if (o.op != null) el.style.opacity = p.op;
  if (o.z != null) el.style.zIndex = Math.round(p.z * 10);
}
// Who holds what is kept in one place (X.held: thing -> who, which hand, and
// the thing's spot under that hand). After every change the thing is put into
// that hand again and the arm is drawn over it.
const TWO = /^(both|hold|holdL|holdR|holdUp|fold|carry)$/;
function sync(X) {
  const hands = new Set();
  for (const [id, h] of Object.entries(X.held)) {
    const p = get(X, h.who), t = get(X, id);
    if (h.touch) { hands.add(`${h.who} ${h.side}`); continue; } // a hand laid on something another holds
    if (!p || !t || !t.op) continue;
    const [x, y] = handOf(p, h.side);
    put(X, id, { x: x - h.off[0], y: y - h.off[1] });
    hands.add(`${h.who} ${h.side}`);
    if (TWO.test(p.pose)) hands.add(`${h.who} l`).add(`${h.who} r`);
  }
  for (const p of partsOf(X).filter((q) => q.arm)) {
    const f = get(X, p.arm);
    const on = f && f.op > 0.5 && (hands.has(`${p.arm} ${p.side}`) || f.pose === "fold");
    // out of the blanket only the hand shows, but for the one who reaches with it
    const under = get(X, "blanket")?.op > 0.5 && (p.arm === "gf" || p.arm === "little") && f?.z < 4 && !POSES[f.pose].for;
    if (f) put(X, p.id, { x: f.x, y: f.y + (f.sit ? 4 : 0), f: PF[f.pose] + (under ? PK.length : 0), op: on ? 1 : 0 });
  }
}
function set(X, id, o) { put(X, id, o); sync(X); }
const hold = (X, id, who, side, off) => { X.held[id] = { who, side, off }; sync(X); };
const release = (X, id) => { delete X.held[id]; sync(X); };
// Move a part, seen all the way: what it holds and its arms go with it.
function glide(X, id, o, ms = 600) {
  const was = new Map(partsOf(X).map((p) => [p, [p.x, p.y]]));
  set(X, id, o);
  for (const [p, [x, y]] of was) {
    if (p.x === x && p.y === y) continue;
    const el = elOf(X, p.id);
    if (el) X.run.fx(el, [{ transform: `translate(${(x - p.x) * 2}px,${(y - p.y) * 2}px)` }, { transform: "translate(0px,0px)" }], { duration: ms, easing: "ease-in-out" });
  }
}
function fade(X, id, to, ms = 400) {
  const p = get(X, id);
  if (!p) return;
  const from = p.op;
  set(X, id, { op: to });
  const el = elOf(X, id);
  if (el) X.run.fx(el, [{ opacity: from }, { opacity: to }], { duration: ms });
}
const pose = (X, id, name) => set(X, id, { pose: name });
// The spot of a thing that sits under a hand: its middle, dy rows off.
const spot = (t, dy = 0) => [Math.round(t.sp.w / 4), Math.round(t.sp.h / 4) - dy];
// Put part id in a figure's hand (its middle there), moving there if ms.
function inHandOf(X, id, who, side = "r", ms = 0, dy = 0) {
  const p = get(X, who), t = get(X, id);
  if (!p || !t) return;
  delete X.held[id];
  if (ms) { const [x, y] = handOf(p, side), o = spot(t, dy); glide(X, id, { x: x - o[0], y: y - o[1] }, ms); }
  hold(X, id, who, side, spot(t, dy));
}
const wait = async (X, ms) => { await $(X.C.wait(ms)); };
// The hand goes its way step by step (back: the way home), with what it holds.
async function along(X, who, name, ms = 90, back = false) {
  for (const p of back ? [...PATHS[name]].reverse() : PATHS[name]) { pose(X, who, p); await wait(X, ms); }
}
// One puff from a figure's mouth (a cough).
function puffAt(X, id) {
  const e = boxEl(X), p = get(X, id), g = e && e.querySelector("[data-garden]");
  if (g && p) rise(X.run, g, things().puff, p.x * 2 + (CX + 9) * 2, (p.y + measure(p.who).top + 4 + 8) * 2, { up: 8, dx: 14, ms: 600 });
}
// Rising puffs: breath at mouths and steam over the tea (snow).
function puffs(X) {
  const S = things(), go = () => {
    const e = boxEl(X);
    if (X.C.done || !e || !X.d || X.d.dead) return;
    const e0 = e.querySelector("[data-garden]");
    if (e0) for (const p of X.d.data.parts) {
      if (p.who && p.op > 0.5) { const M = measure(p.who); rise(X.run, e0, S.puff, p.x * 2 + (CX + 1 + (POSES[p.pose].t || 0) * 2 + 5) * 2, (p.y + M.top + (p.sit ? 4 : 0) + 8) * 2 + 8, { up: 6, dx: 8, ms: 1300 }); }
      else if (/^cup[035]$|^teapot$/.test(p.id)) rise(X.run, e0, S.puff, p.x * 2 + p.sp.w / 2, (p.y + 1) * 2, { up: 14, ms: 1400, op: 0.8 });
    }
    X.run.later(1500, go);
  };
  X.run.later(700, go);
}

// ---- what is on stage as a scene opens
function stageOf(X, scene, narrow, alone) {
  X.held = {};
  X.d = null;
  const P = X.P, list = garden(X, narrow, scene === "early", scene === "paper"), add = (...f) => list.push(...f), S = things();
  X.list = list;
  const chair = () => list.push(part("chair", S.chair, AT.chair - 9, BH - 22, 1));
  const gfSit = (name = "tab") => { chair(); add(fig(X, "gf", "grandfather", AT.chair, name, { sit: true, z: 3 })); };
  const little = (cx, name, lift = LIFT.little, z = 3) => add(fig(X, "little", "little", cx, name, { lift, z }));
  const get2 = (id) => list.find((p) => p.id === id);
  const wedgeFor = (id, f) => { list.push(part(`wedge-${id}`, S.wedge, 0, 0, 7, { f, op: 1 })); };
  const F = scene === "moon" && P.freezing ? "F" : "";
  if (scene === "early") { add(fig(X, "gf", "grandfather", 22, "cup", { lift: 4 })); list.push(part("tea", S.cup, 0, 0, 7)); }
  else if (scene === "paper") {
    gfSit();
    little(narrow ? 54 : 56, "stuckR");
    if (!narrow) add(fig(X, "father", "father", 80, "tabL"), fig(X, "boy", "boy", 98, "patch0", { lift: LIFT.boy }), fig(X, "girl", "girl", 116, "blow", { lift: 0, z: 3 }));
    list.push(part("fish", S.fish, 0, 0, 7));
    if (!narrow) list.push(part("star", S.star1, 0, 0, 6), part("paper", S.paper, 0, 0, 7), part("rabbit", S.rabbit1, 0, 0, 7));
    cakeParts(X, list, 0, true);
  } else if (scene === "guard") {
    gfSit("shut");
    little(55, "chin", 5);
    cakeParts(X, list, 0, true);
  } else if (scene === "lion") {
    gfSit();
    add(fig(X, "mother", "mother", 72, "tabR"));
    little(63, "up", LIFT.little, 1.5);
    cakeParts(X, list, 0, true);
  } else if (scene === "lanterns") {
    if (alone) {
      add(fig(X, "gf", "grandfather", AT.gf, X.cut ? "hold" : P.wind ? "knob" : "tab"));
      if (!narrow) add(fig(X, "father", "father", AT.father, X.cut ? "hold" : "tabL"), fig(X, "mother", "mother", AT.mother, X.cut ? "hold" : "tab"));
      else little(AT.little + 4, "tabL");
      if (X.cut) for (const id of narrow ? ["gf"] : ["gf", "father", "mother"]) wedgeFor(id, 1);
    }
    cakeParts(X, list, X.cut ? (narrow ? 5 : 9) : 0, !X.cut);
  } else { // moon
    const ids = ["gf", "little", ...(narrow ? [] : ["father", "mother", "girl", "boy"])];
    for (const id of ids) {
      const who = id === "gf" ? "grandfather" : id;
      add(fig(X, id, who, AT[id], X.cut ? "hold" : who === "grandfather" && P.wind ? `knob${F}` : "tab", { lift: LIFT[who] || 0, z: id === "little" ? 3 : 2 }));
    }
    for (const id of ids) wedgeFor(id, X.cut ? 1 : 0);
    if (!X.cut) for (const id of ids) get2(`wedge-${id}`).op = 0;
    cakeParts(X, list, X.cut ? (narrow ? 5 : 9) : 0, !X.cut);
    // the knife lies on the table, its handle where his hand takes it
    if (!X.cut) list.push(part("knife", S.knife, 34, TOP_ROW - 1, 7));
  }
  if (P.hot && get2("gf") && scene !== "lanterns" && scene !== "early") list.push(part("fan", S.fan, 0, 0, 7, { f: 0 }));
  // the one blanket round the grandfather and the smallest, who sits close
  if (F) {
    const g = get2("gf"), l = get2("little");
    for (const q of [g, l]) { q.lift += 4; q.y -= 4; }
    Object.assign(l, { cx: g.cx + 16, x: g.cx + 16 - CX - 1 });
    const row = BH - HT - 2 - g.lift + measure("grandfather").sy;
    list.push(part("blanket", S.blanket, g.cx - 10, row, 3.5, { f: 0 }), part("blanket1", S.blanket, g.cx - 10, row, 3.4, { f: 1, op: 0 }));
  }
  // every figure's two arms, drawn over what its hands hold
  for (const p of list.filter((q) => q.who)) for (const side of ["l", "r"]) {
    list.push(part(`arm-${p.id}-${side}`, ARM_ART[P.wear]()[akey(p.who, side, P.wear)], p.x, p.y, 7.5, { arm: p.id, side, op: 0, f: p.f }));
  }
  // what is held starts in its hand
  const give = (id, who, side = "r", dy = 0) => { const t = get2(id); if (t && get2(who)) X.held[id] = { who, side, off: spot(t, dy) }; };
  if (scene === "early") { const t = get2("tea"), [x, y] = handOf(get2("gf"), "r"); Object.assign(t, { x: x - spot(t)[0] - 2, y: y - 2 - spot(t)[1] }); }
  if (get2("fan")) {
    if (scene === "moon" && X.cut) Object.assign(get2("fan"), { f: 2, x: AT.gf + 13, y: TOP_ROW - 15 });
    else X.held.fan = { who: "gf", side: "r", off: [2, 15] };
  }
  if (get2("cover") && get2("gf") && get2("gf").pose.startsWith("knob")) X.held.cover = { who: "gf", side: "l", off: [9, 1] };
  give("fish", "little"); if (X.held.fish) X.held.fish.off = [4, 10];
  give("star", "boy", "l", -3); if (get2("paper")) X.held.paper = { who: "boy", side: "r", off: [2, 7] }; give("rabbit", "girl", "l", -3);
  for (const p of list.filter((q) => q.id.startsWith("wedge-"))) give(p.id, p.id.slice(6), "r", -1);
  sync(X);
  return list;
}

// ---- the scenes
const SCENES = {
  // the grandfather counts the cups, looks up, sets one straight
  async early(X) {
    const cups = CUPS.early;
    // the cup of tea goes where his hands go (one hand keeps it while he points)
    const tea = (ms = 0) => { const g = get(X, "gf"), t = get(X, "tea"); if (!g || !t) return; const [x, y] = handOf(g, "l"), [r] = handOf(g, "r"), [tx, ty] = mid(t.sp, g.pose === "cupPoint" || g.pose === "touch" ? x : (x + r) / 2, y - 2); if (ms) glide(X, "tea", { x: tx, y: ty }, ms); else set(X, "tea", { x: tx, y: ty }); };
    set(X, "cup3", { f: 1 });
    await wait(X, 2000);
    for (let i = 0; i < 6; i++) {
      pose(X, "gf", "cup"); tea();
      glide(X, "gf", { cx: cups[i] - 8 }, 500); tea(500);
      await wait(X, 550);
      pose(X, "gf", "cupPoint"); tea();
      await wait(X, 800);
    }
    pose(X, "gf", "cupUp"); tea();
    await wait(X, 2600);
    pose(X, "gf", "cup"); tea();
    glide(X, "gf", { cx: cups[3] - 9 }, 700); tea(700);
    await wait(X, 800);
    pose(X, "gf", "touch"); tea();
    await wait(X, 500);
    set(X, "cup3", { f: 0 });
    await wait(X, 900);
    pose(X, "gf", "cup"); tea();
    await wait(X, 1600);
  },
  // glue: the star, the rabbit that swells, the fish that sticks
  async paper(X) {
    const S = things(), fish = (who, side, off) => hold(X, "fish", who, side, off);
    // the red paper in his free hand, then pressed on the star's empty point
    await wait(X, 1500);
    await along(X, "boy", "patch", 100);
    const star = get(X, "star");
    if (star) { release(X, "paper"); X.held.press = { who: "boy", side: "r", touch: true }; set(X, "paper", { x: star.x + 6, y: star.y + 3 }); }
    await wait(X, 1200);
    await along(X, "boy", "rest", 80);
    delete X.held.press;
    if (star) { set(X, "star", { sp: S.star3 }); set(X, "paper", { op: 0 }); refresh(X); }
    for (const k of ["rabbit2", "rabbit3"]) {
      pose(X, "girl", "blow"); await wait(X, 900);
      set(X, "rabbit", { sp: S[k] }); refresh(X);
      await wait(X, 600);
    }
    pose(X, "girl", "hug");
    // stuck to one hand: she shakes it, she pulls
    for (let i = 0; i < 4; i++) { pose(X, "little", i % 2 ? "stuckR" : "meet"); await wait(X, 550); }
    pose(X, "little", "pull"); await wait(X, 1200);
    // the other hand comes to help, and there it stays
    const way = PATHS.in.length;
    for (let i = 0; i < way; i++) { pose(X, "little", PATHS.in[i]); fish("little", "r", [4 + Math.round((5 * i) / (way - 1)), 10]); await wait(X, 110); }
    pose(X, "little", "both"); await wait(X, 800);
    fish("little", "l", [9 + (handOf(get(X, "little"), "l")[0] - handOf(get(X, "little"), "r")[0]), 10]);
    pose(X, "little", "both");
    await wait(X, 300);
    const gap = X.held.fish.off[0];
    for (let i = 0; i < PATHS.out.length; i++) { pose(X, "little", PATHS.out[i]); fish("little", "l", [gap + Math.round(((15 - gap) * i) / (PATHS.out.length - 1)), 10]); await wait(X, 110); }
    for (let i = 0; i < 4; i++) { pose(X, "little", i % 2 ? "stuckL" : PATHS.out[PATHS.out.length - 3]); await wait(X, 500); }
    pose(X, "little", "stuckL"); await wait(X, 400);
    // back to the first hand, the same way
    for (let i = PATHS.out.length - 1; i >= 0; i--) { pose(X, "little", PATHS.out[i]); fish("little", "l", [gap + Math.round(((15 - gap) * i) / (PATHS.out.length - 1)), 10]); await wait(X, 80); }
    pose(X, "little", "both"); fish("little", "r", [9, 10]); await wait(X, 400);
    for (let i = way - 1; i >= 0; i--) { pose(X, "little", PATHS.in[i]); fish("little", "r", [4 + Math.round((5 * i) / (way - 1)), 10]); await wait(X, 80); }
    // the father takes hold: both hands on it, then hers is free and his is not
    pose(X, "little", "meet"); fish("little", "r", [4, 10]);
    if (get(X, "father")) {
      await wait(X, 500);
      X.held.touch = { who: "father", side: "l", touch: true };
      pose(X, "father", "grab");
      await wait(X, 1400);
      delete X.held.touch;
      const t = get(X, "fish"), [x, y] = handOf(get(X, "father"), "l");
      fish("father", "l", [x - t.x, y - t.y]);
      pose(X, "little", "laugh");
      await wait(X, 500);
      for (let i = 0; i < 6; i++) { pose(X, "father", i % 2 ? "shake2" : "shake"); await wait(X, 450); }
      // and there it stays, on his cardigan
      pose(X, "father", "stuck");
      await wait(X, 2500);
    } else {
      pose(X, "little", "stuckR");
      await wait(X, 4000);
    }
  },
  // the smallest and the cake under its cover
  async guard(X) {
    await wait(X, 3500);
    // her hand on the cover's rim: a finger's width up, and she smells
    set(X, "little", { lift: 7 }); pose(X, "little", "peek0");
    hold(X, "cover", "little", "l", [16, 8]);
    await wait(X, 600);
    await along(X, "little", "peek", 250);
    await along(X, "little", "smell", 100);
    await wait(X, 4200);
    pose(X, "gf", "cough");
    for (let i = 0; i < 3; i++) { puffAt(X, "gf"); glide(X, "gf", { lift: 2 }, 120); await wait(X, 220); glide(X, "gf", { lift: 0 }, 150); await wait(X, 260); }
    await along(X, "little", "peek", 120, true);
    await wait(X, 400);
    release(X, "cover");
    pose(X, "little", "chin"); set(X, "little", { lift: 5 });
    await wait(X, 900);
    pose(X, "gf", "shut");
    set(X, "little", { lift: 10 });
    pose(X, "little", "fold");
    await wait(X, 7000);
    pose(X, "little", "chin"); set(X, "little", { lift: 5 });
    await wait(X, 3000);
  },
  // the lion comes, lies down, has its fringe stroked, jumps up
  async lion(X) {
    const { C, L, run } = X, S = things(), box = firstBox(X.d);
    if (!box || !L) return;
    const a = C.actor(S.lion, "lion", { speed: 40 });
    const rest = box.x + 92 * 2 + a.w / 2 - 4, far = Math.max(rest, Math.min(L.x0 > L.x1 ? L.x0 : L.x1, rest + 200));
    const from = Math.max(far, rest + 40), y = L.y;
    a.speed = Math.max(30, (from - rest) / 7);
    C.place(a, from, y, 1);
    a.el.style.opacity = "0";
    await $(C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 600));
    a.el.style.opacity = "1";
    pose(X, "mother", "tabR"); pose(X, "little", "peek"); set(X, "little", { cx: 65 });
    C.cycle(a, 0, 2, 600);
    await $(C.move(a.el, [C.at(a, from, y), C.at(a, rest, y)], ((from - rest) / a.speed) * 1000, "linear"));
    C.place(a, rest, y, 1);
    for (const f of [2, 3, 2, 3, 0, 4, 0, 4, 0]) { C.pose(a, f, 1); await wait(X, f === 4 ? 350 : 420); }
    C.pose(a, 5, 1);
    await wait(X, 1600);
    // she comes, a step at a time: the same figure, now in front
    const g = C.actor(sheet(X, "little"), "little-girl"), p = get(X, "little");
    const at = (cx) => box.x + (cx + 1 - CX - 1) * 2 + g.w / 2, gy = y;
    C.place(g, at(p.cx), gy - 2 * LIFT.little, 1);
    C.pose(g, PF.peek, 1);
    g.el.style.opacity = "0";
    fade(X, "little", 0, 300);
    await wait(X, 350);
    C.place(g, at(68), gy, 1);
    await $(C.move(g.el, [{ opacity: 0 }, { opacity: 1 }], 350));
    g.el.style.opacity = "1";
    for (const cx of [73, 78, 83]) {
      C.pose(g, PF.step, 1);
      await $(C.move(g.el, [C.at(g, g.x, gy), C.at(g, at(cx), gy)], 500));
      C.place(g, at(cx), gy, 1);
      C.pose(g, PF.stand, 1);
      await wait(X, 600);
    }
    for (let i = 0; i < 6; i++) { C.pose(g, i % 2 ? PF.stroke2 : PF.stroke1, 1); if (i > 1) C.pose(a, i % 2 ? 6 : 5, 1); await wait(X, 500); }
    C.pose(g, PF.laugh, 1);
    await wait(X, 900);
    C.pose(a, 7, 1);
    await $(C.move(a.el, [C.at(a, rest, y), C.at(a, rest + 6, y - 10), C.at(a, rest + 8, y)], 700, "ease-in-out"));
    C.place(a, rest + 8, y, 1);
    C.cycle(a, 0, 2, 600);
    await wait(X, 900);
    // she goes back to her mother as the lion turns for home
    C.pose(g, PF.step, -1);
    const back = C.move(g.el, [C.at(g, g.x, gy), C.at(g, at(68), gy)], 900);
    await $(back);
    C.place(g, at(68), gy, 1);
    C.pose(g, PF.laugh, 1);
    await $(C.move(g.el, [{ opacity: 1 }, { opacity: 0 }], 350));
    g.el.style.opacity = "0";
    set(X, "little", { cx: 68, pose: "laugh", z: 1.5 });
    fade(X, "little", 1, 350);
    // the lion turns round to go
    C.place(a, rest + 8, y, -1);
    C.cycle(a, 0, 2, 600);
    const end = Math.max(rest + 60, Math.min(from, rest + 140));
    await $(C.move(a.el, [C.at(a, rest + 8, y), C.at(a, end, y)], 2200, "linear"));
    C.place(a, end, y, -1);
    await $(C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 500));
    a.el.style.opacity = "0";
  },
  // the cake cut, the wedges handed round, the smallest up on her father's shoulders
  async moon(X) {
    const P = X.P, narrow = X.narrow, F = P.freezing ? "F" : "";
    const wedge = (id, who = id, side = "r", ms = 0) => inHandOf(X, `wedge-${id}`, who, side, ms, -1);
    const all = narrow ? ["gf", "little"] : ["gf", "little", "father", "mother", "girl", "boy"];
    if (!X.cut) {
      // hot: the fan waved over her, then laid flat on the table
      if (get(X, "fan")) {
        for (let i = 0; i < 12; i++) { pose(X, "gf", i % 2 ? "fanB" : "fanA"); set(X, "fan", { f: i % 2 }); await wait(X, 450); }
        await along(X, "gf", "fanDown", 110);
        set(X, "fan", { f: 2 });
        await wait(X, 250);
        release(X, "fan");
        pose(X, "gf", "tab");
      } else await wait(X, 1500);
      pose(X, "little", "tabL");
      // the cover off, held by its knob, and down at the table's end
      pose(X, "gf", `lid${F}0`); hold(X, "cover", "gf", "l", [9, 1]);
      await wait(X, 900);
      await along(X, "gf", `lid${F}`, 130);
      await wait(X, 500);
      release(X, "cover");
      pose(X, "gf", "tab");
      await wait(X, 400);
      // the knife by its handle: across, across, across
      pose(X, "gf", `take${F}0`); hold(X, "knife", "gf", "r", [2, 1]);
      await wait(X, 600);
      await along(X, "gf", `take${F}`, 90);
      for (let i = 1; i <= 3; i++) {
        await along(X, "gf", `cut${F}`, 120);
        set(X, "cake", { f: i });
        await wait(X, 350);
        await along(X, "gf", `cut${F}`, 90, true);
        await wait(X, 350);
      }
      await along(X, "gf", `take${F}`, 90, true);
      await wait(X, 300);
      release(X, "knife");
      pose(X, "gf", "tab");
      diaryMark(X.D, "cut");
      await wait(X, 700);
      // the first wedge to the smallest: both hold it for a moment
      pose(X, "gf", "touch");
      await wait(X, 400);
      set(X, "cake", { f: 4 });
      set(X, "wedge-little", { op: 1 });
      wedge("little", "gf");
      pose(X, "gf", "passR"); wedge("little", "gf", "r", 500); pose(X, "little", "reachL");
      await wait(X, 1100);
      pose(X, "little", "hold"); wedge("little", "little", "r", 400);
      pose(X, "gf", "tab");
      await wait(X, 700);
      // the rest go round, hand to hand, the farthest first
      let left = 4;
      const chain = narrow ? [] : ["boy", "girl", "mother", "father"];
      for (const [k, to] of chain.entries()) {
        const id = `wedge-${to}`;
        pose(X, "gf", "touch"); await wait(X, 250);
        set(X, "cake", { f: Math.min(8, ++left) });
        set(X, id, { op: 1 }); wedge(to, "gf");
        pose(X, "gf", "overR"); pose(X, "father", "overL");
        pose(X, "little", k % 2 ? "holdR" : "holdL");
        wedge(to, "gf", "r", 400);
        await wait(X, 500);
        wedge(to, "father", "l", 250);
        await wait(X, 350);
        pose(X, "gf", "tab");
        if (to !== "father") {
          pose(X, "father", "passR"); pose(X, "mother", "passL"); wedge(to, "father", "r", 300); await wait(X, 450);
          wedge(to, "mother", "l", 250); await wait(X, 300); pose(X, "father", "tab");
          if (to !== "mother") {
            pose(X, "mother", "passR"); pose(X, "girl", "passL"); wedge(to, "mother", "r", 300); await wait(X, 450);
            wedge(to, "girl", "l", 250); await wait(X, 300); pose(X, "mother", "tab");
            if (to === "boy") { pose(X, "girl", "passR"); pose(X, "boy", "passL"); wedge(to, "girl", "r", 300); await wait(X, 450); wedge(to, "boy", "l", 250); await wait(X, 300); pose(X, "girl", "tab"); }
          }
        }
        pose(X, to, "hold"); wedge(to, to, "r", 300);
        await wait(X, 450);
      }
      // (at a small table the other four stay on the plate for the children)
      set(X, "cake", { f: narrow ? 5 : 9 });
      set(X, "wedge-gf", { op: 1 });
      pose(X, "gf", "hold"); wedge("gf");
      pose(X, "little", "holdL"); wedge("little"); await wait(X, 900);
      pose(X, "little", "holdR"); wedge("little"); await wait(X, 900);
    } else {
      await wait(X, 2000);
    }
    // in fog they look up all the same
    if (P.fog) {
      const looks = all.filter((id) => id !== "little");
      for (const id of looks) { pose(X, id, "holdUp"); wedge(id); }
      await wait(X, 2500);
      for (const id of looks) { pose(X, id, "hold"); wedge(id); }
    }
    // up on her father's shoulders, against the sky
    const at0 = { cx: get(X, "little").cx, lift: get(X, "little").lift };
    const down = () => { release(X, "wedge-father"); glide(X, "wedge-father", { x: 71, y: TOP_ROW - 4 }, 400); };
    if (!narrow) {
      // his own wedge down on the table first
      pose(X, "father", "carryDown");
      down();
      await wait(X, 600);
      pose(X, "father", "liftL");
      // she comes out of the blanket; it stays round him
      if (get(X, "blanket")) { fade(X, "blanket1", 1, 500); fade(X, "blanket", 0, 500); }
      await wait(X, 600);
      set(X, "little", { z: 4.5 });
      pose(X, "little", "ride"); wedge("little");
      glide(X, "little", { cx: AT.father, lift: 23 }, 1400);
      await wait(X, 700);
      pose(X, "father", "carry");
      await wait(X, 900);
      pose(X, "little", "rideHigh"); wedge("little");
      pose(X, "mother", "up"); wedge("mother");
      await wait(X, 4500);
      pose(X, "little", "rideBite"); wedge("little");
      pose(X, "father", "carryDown");
      wedge("father");
      await wait(X, 250);
      pose(X, "father", "carryBite");
    } else {
      pose(X, "little", "high"); wedge("little");
      await wait(X, 4500);
      pose(X, "little", "bite");
    }
    wedge("little", "little", "r", 200);
    for (const id of all) if (id !== "little") { if (id !== "father") pose(X, id, "bite"); wedge(id, id, "r", 250); }
    if (!narrow) wedge("father", "father", "r", 250);
    await wait(X, 900);
    for (const id of all) set(X, `wedge-${id}`, { f: 1 });
    for (const id of all) { wedge(id); }
    await wait(X, 1400);
    if (P.wet && !narrow) {
      // where the moon must be
      pose(X, "little", "ride"); wedge("little", "little", "r", 300);
      pose(X, "mother", "point"); inHandOf(X, "wedge-mother", "mother", "r", 200);
      await wait(X, 500);
    }
    // down again
    if (!narrow) {
      pose(X, "father", "carry");
      down();
      await wait(X, 500);
      pose(X, "father", "liftL");
      pose(X, "little", "hold"); wedge("little");
      glide(X, "little", { cx: at0.cx, lift: at0.lift }, 1200);
      await wait(X, 1200);
      set(X, "little", { z: 3 });
      if (get(X, "blanket")) { fade(X, "blanket", 1, 500); fade(X, "blanket1", 0, 500); }
      pose(X, "father", "carryDown"); await wait(X, 200);
      pose(X, "father", "hold"); wedge("father");
      if (P.wet) { pose(X, "father", "pointW"); wedge("father"); }
    }
    for (const id of all) if (!(P.wet && id === "father")) { pose(X, id, "hold"); wedge(id); }
    await wait(X, P.wet ? 3000 : 1800);
  },
};
// A part whose picture changed for another one (a lantern finished): drawn anew where it is.
function refresh(X) {
  const e = boxEl(X);
  if (!e) return;
  for (const p of X.d.data.parts) {
    const el = p.sp && !p.who && e.querySelector(`[data-p="${p.id}"]`), img = el && el.querySelector("img");
    if (img && img.getAttribute("src") !== p.sp.url) img.src = p.sp.url;
  }
}

// ---- the lantern walk
// the names written out for the self-test's conformance check
const KID_NAMES = [{ name: "star-child" }, { name: "rabbit-child" }, { name: "fish-child" }];
async function walk(X, stop) {
  const { C, L, P, run } = X, S = things(), y = L.y;
  const sheets = WALKER_ART[P.walkWear](), lit = P.lit;
  const sheetFor = (i, dir) => sheets[wkey(i, P.walkWear, P.snow, P.wind * dir, lit, P.walkWear === "cape")];
  const x0 = L.x0, x1 = L.x1, d = x1 > x0 ? 1 : -1, len = Math.abs(x1 - x0);
  const G = Math.max(40, Math.min(58, len / 4.2)), m = (x0 + x1) / 2 - d * G * 0.4;
  const speed = Math.max(36, len / 16);
  const shade = C.actor(S.shadow, "shadow");
  C.place(shade, m + d * 20, y + 16, 1);
  shade.el.style.opacity = "0";
  const kids = [0, 1, 2].map((i) => {
    const a = C.actor(sheetFor(i, d), KID_NAMES[i].name, { speed, cycle: 640, dress: (el) => { if (lit) run.glow(el, P.fog ? 64 : 40, LAMP_AT * 2 + 2, el.offsetHeight ? el.offsetHeight * 0.7 : 56); } });
    a.still = null;
    C.place(a, x0, y, d);
    a.el.style.opacity = "0";
    a.el.dataset.lamp = KIDS[i].lamp;
    return a;
  });
  // (a.x is the figure's middle: the lantern is drawn ahead of it)
  const enter = async (a, i) => {
    await wait(X, (i * G * 1000) / speed);
    X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
    const to = m + d * G * (2 - i);
    await $(C.walk(a, L, to));
    C.pose(a, 4, d);
  };
  await Promise.all(kids.map(enter));
  const [boy, girl, little] = kids;
  if (P.snow) breathe(X, kids);
  if (stop) {
    // the others walk on; she stops and finds her fish on the ground
    const on = (a, to) => C.walk(a, L, to).then((ok) => { if (ok) C.pose(a, 4, d); return ok; });
    const gone = Promise.all([on(boy, m + d * G * 2.7), on(girl, m + d * G * 1.55)]);
    await wait(X, 600);
    C.move(shade.el, [{ opacity: 0 }, { opacity: 1 }], 500);
    shade.el.style.opacity = "1";
    for (let i = 0; i < 12; i++) { C.pose(little, i % 4 < 2 ? 5 : 6, d); C.pose(shade, i % 4, 1); await wait(X, 450); }
    await $(gone);
    // they come back for her, one on each side
    const back = async (a, sp, to, behind) => {
      C.swap(a, sp);
      if (behind) { a.el.parentNode.insertBefore(a.el, little.el); }
      await $(C.walk(a, L, to));
      C.swap(a, sheetFor(behind ? 1 : 0, d));
      C.pose(a, 4, d);
    };
    C.pose(little, 4, d);
    await Promise.all([back(boy, sheetFor(0, -d), m + d * G, false), back(girl, sheetFor(1, -d), m - d * G, true)]);
    C.move(shade.el, [{ opacity: 1 }, { opacity: 0 }], 500);
    shade.el.style.opacity = "0";
    await wait(X, 1000);
  }
  await Promise.all(kids.map(async (a) => {
    const to = x1 - (a === girl && stop ? d * G * 2 : a === little && stop ? d * G : a === girl ? d * G : a === little ? d * G * 2 : 0);
    await $(C.walk(a, L, to));
    C.pose(a, 4, d);
  }));
  await Promise.all(kids.map((a) => { a.el.style.opacity = "0"; return C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600); }));
}
function breathe(X, kids) {
  const S = things(), go = () => {
    if (X.C.done) return;
    for (const a of kids) {
      const at = actorAt(a.el);
      if (!at || !shown(a.el)) continue;
      const M = measure(KIDS[kids.indexOf(a)].who), { x, y } = onActor(at, [(CX + 8) * 2, (M.top + 8) * 2]);
      rise(X.run, X.run.stage, S.puff, x, y, { up: 8, dx: at.d * 8, ms: 1200, clear: true });
    }
    X.run.later(1300, go);
  };
  X.run.later(300, go);
}

// ---- the sequence
// The way along the screen's bottom edge, raised so the shadow on the ground is seen.
const bottom = () => { const L = edgeLeg(1, 40); return { ...L, y: L.y - 14 }; };
async function midAutumn(run, ctx) {
  if (!(await run.settle(800))) return;
  const P = planOf(ctx), D = diaryOf(run, "midAutumnDate", { turn: {} });
  const key = P.scenes.join(), n = D.turn[key] || 0, scene = P.scenes[n % P.scenes.length];
  D.turn[key] = n + 1;
  const cards = DECOR.forPass(run.owner);
  const fit = (w, room) => blankFirst(upperCards(cards, w, 0.95).filter((c) => c.room >= room), { w: w - 4, up: 104 });
  const wide = fit(268, 108), narrow = wide.length ? [] : fit(204, 108);
  const low = wide.length ? [] : fit(268, 72);
  const garde = wide[0] || narrow[0] || low[0] || fit(204, 72)[0] || null;
  const isNarrow = !!garde && !wide[0] && !low[0];
  const walks = scene === "lanterns" || !garde;
  const other = walks ? upperCards(cards, 200, 0.95).find((c) => !garde || c.el !== garde.el) : null;
  const walkCard = walks ? other || (garde ? garde : null) : null;
  const L = walkCard ? cardLeg(walkCard, 1, 22) : walks || !garde ? bottom() : cardLeg(garde, 1, 14);
  return castPass(run, { legs: garde || walkCard ? [L] : null, speed: 60, stand: 4 }, async (C) => {
    const X = { run, ctx, P, C, L, D, cut: !!D.st.cut, narrow: isNarrow, d: null };
    if (!garde) { if (!walkCard) X.L = L; await walk(X, true); return true; }
    const alone = !!other;
    const parts = stageOf(X, scene, isNarrow, alone);
    const had = run.ma && run.ma.d && !run.ma.d.dead;
    X.d = gardenFor(run, garde, isNarrow, parts);
    if (had && X.d.data.parts !== parts) await $(fadeFrame(run, X.d, parts, 700, "parts"));
    else { X.d.data.parts = parts; DECOR.redraw(X.d); }
    if (P.wind) sway(X);
    if (P.snow) puffs(X);
    if (P.hot && scene !== "moon" && get(X, "fan")) fanning(X);
    if (scene === "lanterns") await Promise.all([walk(X, true), point(X)]);
    else await SCENES[scene](X);
    return true;
  });
}
// in rain the father shows where the moon must be, while the children walk
async function point(X) {
  if (!X.P.wet || !get(X, "father")) return;
  const was = get(X, "father").pose;
  await wait(X, 6000);
  pose(X, "father", X.cut ? "pointW" : "point");
  await wait(X, 3500);
  pose(X, "father", was);
}
function sway(X) {
  const e = boxEl(X);
  if (e) for (const p of X.d.data.parts) if (p.sway) { const el = e.querySelector(`[data-p="${p.id}"]`); if (el) X.run.fx(el, [{ transform: "translateX(-2px)" }, { transform: "translateX(3px)" }], { duration: 900, iterations: 40, direction: "alternate", easing: "ease-in-out" }); }
}
// The grandfather's round paper fan over the smallest (hot).
function fanning(X) {
  let k = 0;
  const go = () => {
    const g = get(X, "gf");
    if (X.C.done || !g || !get(X, "fan") || g.pose === "cough") { if (!X.C.done && g) X.run.later(600, go); return; }
    pose(X, "gf", k % 2 ? "fanB" : "fanA");
    set(X, "fan", { f: k++ % 2 });
    X.run.later(450, go);
  };
  go();
}

defineSeason({
  id: "mid-autumn-us",
  name: "Mid-Autumn Festival",
  since: "0.3.4",
  version: 2,
  aka: ["Moon Festival", "Tết Trung Thu"],
  cultures: ["usa"],
  date: DATE.midAutumn(),
  region: ["Chinese American communities", "Vietnamese American communities"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: midAutumn,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "the child with the star", select: '[data-sf-actor="star-child"]' },
    decor: { name: "the garden table", id: "ma-garden", min: 1 },
  },
  internals: { ART, MA_PAL, WHO, POSES, PF, PATHS, KIDS, AT, CUPS, person, handAt, measure, sceneOf, planOf },
});
} // end of the show's own code
}
