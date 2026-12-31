// Skyfolk 0.3.6, show file "slaviq-us": built from src/seasons/slaviq-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "slaviq-us";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, HELD_K, LOOKS, PAL, STOP, actorAt, blankFirst, bob, breath, cast, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeFrame, fadeIn, fadeOut, follow, fr, frameEl, frameHtml, grid, imgHtml, keepChoice, lazyArt, line, onActor, out, paint, pen, puff, px, rise, setFrame, shown, snowTop, stamp, steadyGlowHtml, upperCards, windOf } = K;
{ // the show's own code
// slaviq-us: Slaviq, Orthodox Christmas in Alaska, 7 to 9 January (a man spins a great tinsel star while singers follow it from house to house, a table of food waits in a small lit room, and on the last evening a boy learns to spin the star)
//
// Outdoors a house front stands at one end of a card and the line comes along
// its edge; indoors a room stands on a card with a window, a lamp and a table.
// The star has eight points, a plain cream middle and no picture on it; no
// priest, service or church is drawn, and the clothes are plain winter clothes.
// The hours, the boy who learns to spin it and the weather are the show's own.
// No umbrellas: hands are on the star.

// ---- art
const SL_PAL = {
  ...PAL,
  H: "#2a2220", h: "#4f3f39", W: "#f1eee6", Z: "#aaa6a2", K: "#5c3920", q: "#9a5443",
  G: "#2f6b46", J: "#1f4a32", T: "#eadfc2", R: "#b8572f", V: "#85391f", U: "#33528f", I: "#22386a", M: "#e3b232", X: "#a97f1f",
  D: "#7488bd", F: "#f4bccb", C: "#7a5a8e", c: "#553c66", A: "#c73a31", a: "#8f241f", P: "#3b3f52", p: "#4a2f1e", O: "#dcd6c6",
  N: "#7a5230", E: "#f7edca", Y: "#ffe07a", Q: "#e8e4da", z: "#7f97b5", B: "#8fb8d8",
  1: "#d33a30", 2: "#efb92c", 3: "#2e9a4f", 4: "#2f6fd0", 5: "#f58377", 6: "#ffe27c", 7: "#78cf8a", 8: "#86b6f6",
  9: "#8e6a66", L: "#96896a", S: "#647a6c", j: "#667690", t: "#b9a5a0", e: "#c4ba9e", f: "#96aa9e", i: "#9aa8c0",
};

// `src` drawn onto the grid `g` in place.
const onto = (g, src, dx, dy) => src.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") px(g, x + dx, y + dy, ch); }));

// -- people. One grid for everybody: 28 px wide, the feet on the bottom row, two free rows above for a hood.
const GW = 28, CX = 14, TOP = 2;
const WHO = {
  bearer: { H: 26, tw: 12, coat: "GJ", hair: "H", legs: "P", boots: "p", trim: "T", style: "short", shirt: "QZ" },
  woman: { H: 25, tw: 10, coat: "RV", hair: "H", legs: "P", boots: "p", style: "plait", shirt: "QZ" },
  oldman: { H: 25, tw: 10, coat: "UI", hair: "W", legs: "P", boots: "p", style: "short", shirt: "QZ" },
  girl: { H: 21, tw: 9, coat: "MX", hair: "K", legs: "P", boots: "p", style: "bob", shirt: "QZ" },
  host: { H: 25, tw: 10, coat: "Cc", hair: "Z", legs: "s", boots: "p", style: "bun", dress: true },
  boy: { H: 19, tw: 8, coat: "Aa", hair: "H", legs: "P", boots: "O", style: "short", jumper: true },
};
// poses: the names of the frames of every sheet, in order
const POSES = ["w0", "w1", "w2", "w3", "jump", "slip", "stand", "sing", "hold", "waveA", "waveB", "point", "stamp", "low", "shoulder", "kneel", "sit", "push", "pull", "headL", "headU", "headR", "headD", "back", "kneelHold", "cup", "carry"];
const P = {};
POSES.forEach((n, i) => { P[n] = i; });

function headOn(g, spec, x, y, open, back) {
  const [p, , V] = pen(g), H = spec.hair, rows = [
    "..HHHH..", ".HHHHHH.", "HHHHHHHH", "HHHssssH", "HHsksskS", "HHssssss", ".Hssqqss", "..ssss..",
  ];
  const face = open ? { 6: ".Hsskkss" } : {};
  rows.forEach((r, j) => {
    const row = (face[j] || r).replace(/H/g, H).replace(/S/g, "s");
    const line = back ? [...row].reverse().join("") : row;
    [...line].forEach((ch, i) => { if (ch !== ".") p(x + i, y + j, ch); });
  });
  const L = back ? x + 7 : x, s = back ? -1 : 1;
  if (spec.style === "plait") { V(L, y + 3, y + 8, H); for (let j = 8; j < 17; j++) { p(L, y + j, j % 3 ? H : "h"); p(L + s, y + j, j % 3 === 1 ? "h" : H); } p(L, y + 17, "1"); }
  if (spec.style === "bun") { [[-1, 0], [-2, 1], [-1, 1], [-2, 2], [-1, 2], [0, 1]].forEach(([i, j]) => p(L + s * i, y + j, H)); }
  if (spec.style === "bob") { V(L, y + 3, y + 7, H); V(L + s, y + 4, y + 7, H); p(L - s, y + 6, H); }
}
function hoodOn(g, spec, x, y) {
  const [p, hl2, V] = pen(g), [A, B] = spec.coat, t = spec.trim || B;
  hl2(x + 1, x + 6, y - 2, A); hl2(x, x + 7, y - 1, A); hl2(x - 1, x + 8, y, A);
  hl2(x - 1, x + 2, y + 1, A); V(x - 1, y + 1, y + 8, A); V(x, y + 1, y + 8, A); V(x + 1, y + 2, y + 7, A); V(x + 8, y + 1, y + 5, t);
  hl2(x + 2, x + 7, y + 1, t); V(x + 2, y + 2, y + 6, t); p(x + 3, y + 7, t); p(x + 1, y + 8, A);
}
// An arm from the shoulder to a hand: a sleeve two px thick, a 2 x 2 hand (bare forearm when hot).
function armOn(g, sx, sy, hx, hy, sleeve, hot) {
  const [p] = pen(g), n = Math.max(Math.abs(hx - sx), Math.abs(hy - sy), 1);
  for (let k = 0; k <= n; k++) {
    const x = Math.round(sx + ((hx - sx) * k) / n), y = Math.round(sy + ((hy - sy) * k) / n), ch = hot && k > n * 0.35 ? "s" : sleeve;
    p(x, y, ch); p(x + 1, y, ch);
  }
  [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j]) => p(hx + i, hy + j, "s"));
}
// One frame. o: arms ("none": the hands are drawn with what they carry), hood, hot, hold (the hand at the hood).
function figure(who, pose, o = {}) {
  const spec = WHO[who], H = spec.H, g = grid(GW, 28 + TOP), [p, hl2] = pen(g), floor = 28 + TOP - 1;
  const [A, B] = spec.coat, small = H < 23, tl = small ? Math.round(H * 0.32) : 9;
  const kneel = pose === "kneel" || pose === "kneelHold", sit = pose === "sit", drop = kneel ? 5 : sit ? 4 : 0;
  const top = floor - H + 1 + drop, ty = top + 8, hip = ty + tl, w = spec.tw, l = CX - (w >> 1), r = l + w - 1;
  const boot = spec.boots, leg = spec.legs;
  // legs
  const stick = (x, y0, y1, ch) => { for (let y = y0; y <= y1; y++) { p(x, y, ch); p(x + 1, y, ch); p(x + 2, y, ch); } };
  const foot = (x, y) => { hl2(x, x + 3, y - 1, boot); hl2(x, x + 3, y, boot); };
  if (kneel) {
    hl2(CX - 1, CX + 5, hip, leg); hl2(CX - 1, CX + 6, hip + 1, leg); stick(CX + 4, hip + 2, floor - 2, leg); foot(CX + 4, floor);
    stick(CX - 4, hip, floor - 1, leg); hl2(CX - 8, CX - 2, floor, leg); hl2(CX - 9, CX - 8, floor, boot); hl2(CX - 9, CX - 8, floor - 1, boot);
  } else if (sit) {
    hl2(CX - 3, CX + 6, hip, leg); hl2(CX - 3, CX + 7, hip + 1, leg); stick(CX + 5, hip + 2, floor - 2, leg); foot(CX + 5, floor);
  } else {
    const walk = { w0: [-2, 1, 0, 0], w1: [-1, 0, 0, 1], w2: [0, -1, 0, 0], w3: [-1, 0, 1, 0], stamp: [-1, 1, 0, 4] }[pose] || [-1, 1, 0, 0];
    [[CX - 3 + walk[0], walk[2]], [CX + 1 + walk[1], walk[3]]].forEach(([x, up]) => { stick(x, hip, floor - 2 - up, leg); foot(x, floor - up); });
  }
  // body
  for (let y = ty; y <= hip; y++) hl2(l, r, y, A);
  for (let y = ty + 1; y <= hip; y++) p(r - 2, y, B);
  if (spec.dress) {
    const hem = sit ? hip + 1 : floor - 4;
    for (let y = ty + 1; y <= hem; y++) { const out = y > hip ? 1 : 0; hl2(l + 3 - out - (y > hip ? 3 : 0), r - 1 + out - (y > hip ? 0 : 2), y, "D"); }
    for (let y = ty + 2; y <= hem; y += 3) for (let x = l + 2 + (y % 2); x < r - 1; x += 3) p(x, y, "F");
  }
  if (spec.jumper) { hl2(l, r, hip, B); hl2(l + 2, r - 2, ty, B); }
  if (o.hot && !spec.dress && !spec.jumper) for (let y = ty; y <= hip; y++) hl2(r - 4, r - 1, y, y === ty ? "s" : spec.shirt[0]);
  if (!o.hot && !spec.dress && !spec.jumper) { hl2(l, r, hip, B); p(r - 2, ty + 2, "Q"); p(r - 2, ty + 5, "Q"); }
  // head
  const move = { headL: [-3, 1], headU: [0, -2], headR: [3, 1], headD: [0, 2] }[pose] || [0, 0];
  const hx = CX - 4 + move[0], hy = top + move[1];
  if (!o.hood) { hl2(l, l + 2, ty, o.hot ? A : spec.trim || B); }
  headOn(g, spec, hx, hy, o.mouth || pose === "sing", pose === "back");
  if (o.hood && !spec.jumper && !spec.dress) hoodOn(g, spec, hx, hy);
  // arms
  if (o.arms !== "none") {
    const sh = ty + 1, fx = r - 1, bx = l, low = hip - 1;
    let back = [bx - 3, low], front = [r + 1, low];
    if (pose === "w1") { back = [bx - 2, low]; front = [r + 2, low - 1]; }
    if (pose === "w3") { back = [bx - 4, low - 1]; front = [r, low]; }
    if (pose === "hold") { back = [r - 1, ty + 5]; front = [r + 4, ty + 4]; }
    if (pose === "waveA") front = [r + 3, top - 2];
    if (pose === "waveB") front = [r + 7, top + 3];
    if (pose === "point") front = [r + 7, ty + 2];
    if (pose === "low") { front = [r + 6, ty + 6]; }
    if (pose === "shoulder") { front = [r + 7, ty + 6]; }
    if (pose === "kneel") front = [r + 2, hip - 1];
    if (pose === "kneelHold") front = [r + 8, ty + 8];
    if (pose === "sit") { back = [r + 1, hip - 2]; front = [r + 5, hip - 2]; }
    if (pose === "push") front = [r + 7, ty + 1];
    if (pose === "pull") front = [r + 3, ty];
    if (pose === "back") front = [r, low];
    // a share of food held before oneself, a hand at each side of it
    if (pose === "cup") { back = [CX - 6, ty + 5]; front = [CX + 4, ty + 5]; }
    // the boy at the standing star: one hand on its rod, the other flat at its points
    if (spec.jumper && (pose === "push" || pose === "pull")) { back = [r + 8, ty + 1]; front = pose === "push" ? [r + 4, ty - 5] : [r + 2, ty - 2]; }
    // both hands on the standing star's rod, one above the other
    if (pose === "carry") { back = [r + 7, ty + 9]; front = [r + 8, ty + 4]; }
    if (o.hold && /^w|stand|sing|jump|slip/.test(pose)) back = [hx - 2, hy + 1];
    armOn(g, bx, sh, back[0], back[1], B, o.hot);
    armOn(g, fx, sh, front[0], front[1], B, o.hot);
  }
  return out(g);
}
const sheet = (who, o) => POSES.map((n) => figure(who, n, { ...o, mouth: o && o.singing && /^w[13]/.test(n) }));
// bare: the hands are drawn with the thing in them (the bearer under his star)
const LOOKS_OF = {
  dry: {}, hood: { hood: true }, wind: { hood: true, hold: true }, hot: { hot: true },
};
const PEOPLE = {};
for (const who of Object.keys(WHO)) for (const [n, o] of Object.entries(LOOKS_OF)) PEOPLE[`${who}_${n}`] = sheet(who, { ...o, singing: who !== "host" && who !== "boy" });
for (const [n, o] of Object.entries(LOOKS_OF)) PEOPLE[`bare_${n}`] = sheet("bearer", { ...o, hold: false, arms: "none", singing: true });

// -- the star: eight long sharp points, tinsel in four colours lit on one side, a plain
// cream middle. N spin frames make half a turn. The tails hang as loose strands past
// the tips, painted after the outline so that they never blunt a point.
const SPIN = 16, SW = 34, SH = 31, SCX = 13, SCY = 13, SR = 12, SV = 6.2;
const DULL = { 1: "9", 2: "L", 3: "S", 4: "j", 5: "t", 6: "e", 7: "f", 8: "i" };
// A dark edge round the letters `of` (every letter: none given), on a grid's rows.
const edged = (rows, of) => rows.map((r, y) => [...r].map((c, x) => (c === "." && [rows[y][x - 1], rows[y][x + 1], (rows[y - 1] || [])[x], (rows[y + 1] || [])[x]].some((n) => n && n !== "." && (!of || of.includes(n))) ? "o" : c)).join(""));
function star(k, o = {}) {
  const g = grid(SW, SH), [p] = pen(g), sx = o.sx || 1, sy = o.sy || 1, turn = (k * Math.PI) / SPIN;
  const col = (n) => String(1 + (((n % 4) + 4) % 4)), lit = (n) => String(5 + (((n % 4) + 4) % 4));
  const rr = Math.PI / 4, vx = SV * Math.cos(rr / 2), vy = SV * Math.sin(rr / 2), edge = Math.hypot(SR - vx, vy);
  for (let y = -SR; y <= SR; y++) for (let x = -SR; x <= SR; x++) {
    const X = x / sx, Y = y / sy, d = Math.hypot(X, Y), a = Math.atan2(Y, X) - turn, n = Math.round(a / rr), off = a - n * rr;
    const along = d * Math.cos(off), across = d * Math.abs(Math.sin(off));
    if (d > 4.4 && ((vx - SR) * across - vy * (along - SR)) / edge < -0.45) continue;
    // one side of each point is lit, and turns with it; gold wound round the first one
    const gold = o.gold && ((n % 8) + 8) % 8 === 0 && [5, 7, 9].some((r) => Math.abs(along - r) < 0.6);
    p(SCX + x, SCY + y, d <= 3.4 ? "E" : d <= 4.4 ? "2" : Math.abs(along - 7) < 0.7 && Math.abs(off) * d < 0.7 ? "n" : gold ? (off > 0 ? "6" : "2") : off > 0.02 ? lit(n) : col(n));
  }
  // snow lies on whatever faces up, so it turns with the star
  if (o.snow) for (let x = 0; x < SW; x++) { const y = g.findIndex((row) => row[x] !== "."); if (y >= 0 && y < SCY) for (let j = y; j < y + 3; j++) if (g[j][x] !== "." && g[j][x] !== "E") g[j][x] = "n"; }
  if (o.drops) [[-6, -1], [5, -5], [2, 7], [-4, 4], [7, 1]].forEach(([x, y]) => p(SCX + Math.round(x * sx), SCY + Math.round(y * sy), "g"));
  const rows = edged(out(g)).map((row) => [...row]);
  const strand = (x, y, ch) => { if (y <= (o.floor ?? SH) && rows[y] && rows[y][x] === ".") rows[y][x] = ch; };
  // a short tail of tinsel from every point; in wind they all stream one way, forward, away from the bearer's face
  for (let n = 0; n < 8; n++) {
    const a = turn + n * rr, tx = Math.round(SCX + Math.cos(a) * SR * sx), ty = Math.round(SCY + Math.sin(a) * SR * sy);
    const long = o.gold && n === 0, len = long ? 6 : o.flat ? 2 : o.wind ? 6 : 4;
    const side = Math.cos(a) < -0.1 ? -1 : 1;
    for (let i = 1; i <= len; i++) {
      const ch = long ? (i % 2 ? "2" : "6") : i % 2 ? col(n) : lit(n);
      if (o.wind) strand(tx + i + 1, ty + ((i + k) >> 1) % 2, ch);
      else strand(tx + side * (i > 1 ? 1 + ((i + k + n) >> 1) % 2 : 1), ty + i, ch);
    }
    if (o.drops && n % 2 === 0) strand(tx + side, ty + len + 2, "B");
  }
  const flat = rows.map((row) => row.join(""));
  return o.dull ? flat.map((row) => row.replace(/[1-8]/g, (c) => DULL[c])) : flat;
}
const VARIANTS = { dry: {}, wind: { wind: true }, rain: { drops: true }, snow: { snow: true }, fog: { dull: true }, gold: { gold: true } };
const SIDE = { sx: 0.42 }; // turned sideways for a door: the same star in the same place
const spinOf = (o) => Array.from({ length: SPIN }, (_, k) => star(k, o));
// The bearer's rig, on the bearer's grid from (RX, RY): the star held out before him in
// both hands, clear of his face, one on the slanting rod and one that spins it.
// HELD_AT: the middle of the star on that grid [column, rows from the shoulder line].
const RW = 50, RH = 34, RX = 6, RY = -3;
const HELD_AT = { high: [CX + 19, 0], chest: [CX + 13, 6] };
function rig(k, o, chest) {
  const g = grid(RW, RH), [p] = pen(g), spec = WHO.bearer, ty = 28 + TOP - spec.H + 8, sh = ty + 1 - RY;
  const l = CX - 6 - RX, r = l + spec.tw - 1;
  const [gx, gy] = HELD_AT[chest ? "chest" : "high"], cx = gx - RX, cy = ty + gy - RY;
  const hands = chest ? [[cx - 7, cy + 4], [cx - 2, cy + 9]] : [[cx - 9, cy + 6], [cx - 3, cy + 11]];
  const palm = ([x, y]) => [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j]) => p(x + i, y + j, "s"));
  armOn(g, l, sh, hands[0][0], hands[0][1], "J", o.hot);
  if (chest) armOn(g, r - 1, sh, hands[1][0], hands[1][1], "J", o.hot);
  const foot = chest ? cx : cx - 5, end = ty + 15 - RY;
  line(g, cx, cy + 6, foot, end, "N"); line(g, cx + 1, cy + 6, foot + 1, end, "N");
  onto(g, star(k, { ...o, floor: 28 - (ty + gy) + SCY }), cx - SCX, cy - SCY);
  if (!chest) {
    // the front arm goes under the star, elbow first: no sleeve lies across it
    const elbow = [r - 1, ty + 9 - RY];
    armOn(g, r - 1, sh, elbow[0], elbow[1], "J", o.hot);
    armOn(g, elbow[0], elbow[1], hands[1][0], hands[1][1], "J", o.hot);
  }
  hands.forEach(palm);
  return edged(out(g), "JNs");
}
// The seated bearer holds it flat on his knees: 0 a tail loose, 1-3 gold wound round a point, 4 whole.
const FW = 40, FH = 17, FX = 9, FY = 28 + TOP - 26 + 12;
function flatRig(stage) {
  const g = grid(FW, FH), [p] = pen(g), cx = CX + 9 - FX, cy = 6;
  onto(g, star(0, { sy: 0.45, flat: true }), cx - SCX, cy - SCY);
  const tx = cx + 8;
  if (stage === 0) [[1, 0], [2, 0], [2, 1], [3, 2], [3, 3], [2, 4], [3, 5], [3, 6], [4, 7]].forEach(([i, j]) => p(cx + SR + i, cy + j, j % 2 ? "1" : "5"));
  if (stage >= 1 && stage <= 3) for (let i = 0; i < stage; i++) { const x = tx - 4 + i * 3; [-2, -1, 0, 1, 2].forEach((j) => { p(x + (j < 0 ? 1 : 0), cy + j, "2"); p(x + 1 + (j < 0 ? 1 : 0), cy + j, "6"); }); }
  if (stage === 3) [[1, 0], [2, 1], [2, 2], [3, 3]].forEach(([i, j]) => p(cx + SR + i, cy + j, j % 2 ? "6" : "2"));
  [[cx - 8, cy + 1], [cx - 3, cy + 4]].forEach(([x, y]) => [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j]) => p(x + i, y + j, "s")));
  return edged(out(g), "s");
}
// The star on its own rod: standing on a long one (learn) or leaning on a short one.
const PW = 41, PH = 33, PH_STAND = 41, PCX = 20, PCY = 13;
function pole(k, o, lean) {
  const h = lean ? PH : PH_STAND, g = grid(PW, h);
  line(g, PCX + (lean ? -1 : 0), PCY + 5, PCX + (lean ? 4 : 0), h - 1, "N"); line(g, PCX + (lean ? 0 : 1), PCY + 5, PCX + (lean ? 5 : 1), h - 1, "N");
  onto(g, star(k, o), PCX - SCX, PCY - SCY);
  return edged(out(g), "N");
}
const spot = (rows) => rows;
const ITEMS = {
  pot: ["...kk...", ".kkkkkk.", "kZZZZZZk", "kZQZZZZk", "kZZZZZZk", ".kZZZZk.", "..kkkk.."],
  bread: ["...ll.ll.", "..llllllb", ".lbllbllb", "QQQQQQQQQ", ".QQQQQQQ."],
  berries: [".1.1.1", "111111", "QQQQQQ", ".QQQQ.", "..QQ.."],
  sweets: [".1.4.3.", "2142314", "UUUUUUU", ".UUUUU."],
  sweet: ["1w1", "121"],
  bowl: ["1mm1.", "QQQQQ", ".QQQ."],
  loaf: [".lll.", "lblbl", "bbbbb"],
  step: ["llllllllllllllllll", "NNNNNNNNNNNNNNNNNN", ".N..............N."],
  stool: ["NNNNNNNN", "llllllll", ".N....N.", ".N....N.", ".NNNNNN.", "N......N", "N......N"],
  gold: [".62.", "6226", "2262", ".26."],
  cloth: ["nnn.", "nQnn", ".nQn", "..n."],
  note: ["...kk.", "...k.k", "...k..", "...k..", ".kkk..", "kkkk..", ".kk..."],
  breath: [".zzz.z..", "znnnznz.", ".znnnnnz", "..zzzz.."],
  print: ["UU", "UU"],
  puff: [".nn..n.", "nnnnnnn", ".nnnnn."],
};
ITEMS.bowl = [".3113.", "QQQQQQ", ".QQQQ.", "..QQ.."];

// -- the house front (colour by date) and the things of the room
const HW = 52, HH = 44, DOORX = 27; // the door's middle, art px
const PAINTS = ["1", "4", "M"]; // red on the 7th, blue on the 8th, yellow on the 9th
function house(paintCh, door, o = {}) {
  const g = grid(HW, HH), [p, hl2, V] = pen(g);
  for (let y = 0; y < 8; y++) hl2(10 - y - 2, 41 + y + 2, y, y < 2 ? "k" : "a");
  for (let y = 8; y < HH - 2; y++) hl2(2, HW - 3, y, paintCh);
  for (let y = 12; y < HH - 2; y += 6) hl2(2, HW - 3, y, "N");
  hl2(1, HW - 2, 8, "k");
  // the window and the lamp
  for (let y = 18; y <= 29; y++) hl2(5, 15, y, y === 18 || y === 29 ? "Q" : "Y");
  V(5, 18, 29, "Q"); V(15, 18, 29, "Q"); V(10, 18, 29, "Q");
  if (o.frost) [[6, 19], [7, 19], [6, 20], [14, 28], [13, 28], [14, 27], [14, 19], [6, 28], [8, 19], [6, 21]].forEach(([x, y]) => p(x, y, "n"));
  V(18, 15, 17, "k"); hl2(17, 19, 18, "k"); hl2(17, 19, 19, "Y"); hl2(17, 19, 20, "Y"); hl2(17, 19, 21, "k");
  // the door: 0 shut, 1 ajar (a hand's width), 2 open
  for (let y = 10; y < HH - 2; y++) { hl2(DOORX - 7, DOORX + 7, y, "Q"); hl2(DOORX - 6, DOORX + 6, y, door === 2 ? "Y" : "N"); }
  if (door < 2) {
    for (let y = 12; y < HH - 3; y += 1) { p(DOORX - 4, y, "p"); p(DOORX + 2, y, "p"); }
    p(DOORX + (door === 1 ? 0 : 4), 27, "2"); p(DOORX + (door === 1 ? 0 : 4), 28, "2");
    if (door === 1) for (let y = 11; y < HH - 2; y++) hl2(DOORX + 1, DOORX + 6, y, "Y");
  } else {
    for (let y = 10; y < HH - 2; y++) { hl2(DOORX - 6, DOORX - 4, y, "N"); p(DOORX - 3, y, "p"); }
  }
  hl2(DOORX - 9, DOORX + 9, HH - 2, "Z"); hl2(DOORX - 10, DOORX + 10, HH - 1, "k");
  if (o.snow) for (let x = 0; x < HW; x++) { let y = 0; while (y < 9 && g[y][x] === ".") y++; if (y < 9) { g[y][x] = "n"; g[y + 1][x] = "n"; } }
  if (o.wet) [[10, 0], [16, 0], [34, 0], [40, 0], [13, 1], [37, 1]].forEach(([x, dy]) => p(x, HH - 1 - dy, "B"));
  return out(g);
}
const HOUSES = [];
for (const c of PAINTS) for (const door of [0, 1, 2]) for (const [snow, frost, wet] of [[0, 0, 0], [1, 1, 0], [0, 0, 1], [0, 1, 0]]) HOUSES.push(house(c, door, { snow, frost, wet }));
const houseFrame = (day, door, look) => (day % 3) * 12 + door * 4 + ["dry", "snow", "wet", "frost"].indexOf(look);
// the window of the room: what is outside
const PANES = ["day", "dusk", "night", "rain", "snow", "fog"];
function pane(kind, frost) {
  const g = grid(18, 16), [p, hl2, V] = pen(g), sky = { day: "v", dusk: "i", night: "I", rain: "j", snow: "i", fog: "Z" }[kind];
  for (let y = 0; y < 16; y++) hl2(0, 17, y, y === 0 || y === 15 ? "N" : sky);
  V(0, 0, 15, "N"); V(17, 0, 15, "N"); V(9, 0, 15, "N");
  if (kind === "night") [[3, 3], [13, 5], [6, 9], [14, 11]].forEach(([x, y]) => p(x, y, "Y"));
  if (kind === "rain") for (let k = 0; k < 9; k++) { const x = 2 + (k * 7) % 14, y = 2 + (k * 5) % 10; p(x, y, "g"); p(x, y + 1, "g"); p(x - 1, y + 2, "g"); }
  if (kind === "snow") for (let k = 0; k < 14; k++) p(2 + (k * 5) % 15, 2 + (k * 7) % 12, "n");
  if (kind === "snow" || frost) hl2(1, 16, 14, "n");
  if (frost) [[1, 1], [2, 1], [1, 2], [3, 1], [16, 13], [15, 13], [16, 12], [16, 1], [15, 1], [1, 13], [2, 13], [1, 12]].forEach(([x, y]) => p(x, y, "n"));
  return out(g);
}
const PANE_FRAMES = [0, 1].flatMap((f) => PANES.map((k) => pane(k, f)));
const LAMP = ["...kk...", "...kk...", ".kkkkkk.", "kYYYYYYk", "kYYYYYYk", ".kkkkkk."];
function table() {
  const g = grid(36, 13), [p, hl2, V] = pen(g);
  hl2(0, 35, 0, "n"); for (let y = 1; y < 4; y++) hl2(0, 35, y, "Q"); hl2(0, 35, 4, "4");
  for (const x of [0, 35]) for (let y = 4; y < 7; y++) p(x, y, "4");
  hl2(2, 33, 5, "N"); V(3, 6, 12, "N"); V(4, 6, 12, "N"); V(31, 6, 12, "N"); V(32, 6, 12, "N");
  return out(g);
}
function roomDoor() {
  const g = grid(14, 32), [p, hl2] = pen(g);
  for (let y = 0; y < 32; y++) hl2(0, 13, y, y < 2 ? "p" : "N");
  for (let y = 2; y < 32; y++) { p(0, y, "p"); p(13, y, "p"); p(5, y, "p"); }
  p(10, 17, "2"); p(10, 18, "2");
  return out(g);
}
// a second row under the snow, so it reads against a pale sky with the outline above it
const deeper = (rows) => rows.map((r, y) => [...r].map((ch, x) => (ch === "." && y && rows[y - 1][x] === "n" ? "Q" : ch)).join(""));
const SL_ART = {};
const art = (name, frames, o = {}) => { SL_ART[name] = { frames, pal: SL_PAL, ...o }; };
for (const [n, f] of Object.entries(PEOPLE)) art(n, f);
for (const who of ["bearer", "woman", "oldman", "girl"]) art(`${who}_snow`, snowTop(PEOPLE[`${who === "bearer" ? "bare" : who}_hood`], { rel: true, maxRow: 2 }).map(deeper), { ring: false });
for (const [n, o] of Object.entries(VARIANTS)) for (const [turned, side] of [["", {}], ["_side", SIDE]]) {
  art(`rig_${n}${turned}`, spinOf({}).map((_, k) => rig(k, { ...o, ...side }, false)), { ring: false });
  art(`rig_${n}${turned}_hot`, spinOf({}).map((_, k) => rig(k, { ...o, ...side, hot: true }, false)), { ring: false });
}
// against the chest in a storm, held still with no point up to the face
art("rig_chest", spinOf({}).map((_, k) => rig((k + 2) % SPIN, { drops: true }, true)), { ring: false });
art("rig_chest_side", spinOf({}).map((_, k) => rig(k, { drops: true, ...SIDE }, true)), { ring: false });
art("flat", [0, 1, 2, 3, 4].map(flatRig), { ring: false });
art("pole", spinOf({}).map((_, k) => pole(k, {}, false)), { ring: false });
art("lean", spinOf({}).map((_, k) => pole(k, {}, true)), { ring: false });
art("lean_fog", spinOf({}).map((_, k) => pole(k, VARIANTS.fog, true)), { ring: false });
for (const [n, rows] of Object.entries(ITEMS)) art(n, [spot(rows)], n === "print" || n === "breath" || n === "note" ? { ring: false } : {});
art("house", HOUSES);
art("pane", PANE_FRAMES);
art("lamp", [LAMP]);
art("table", [table()]);
art("door", [roomDoor()]);
const sprites = lazyArt(SL_ART);

// ---- the story's choices (pure; the unit tests check it)
const CELL = (ctx) => (ctx.phase === "night" && ctx.rising ? "small" : ctx.phase || "afternoon");
function sceneOf(ctx) {
  const last = ctx.dayIndex === 2;
  return { small: "rest", dawn: "rest", morning: ["table", "tinsel"], afternoon: "walk", dusk: ["walk", "sing"], night: last ? "learn" : "sing" }[CELL(ctx)];
}
function weatherOf(ctx) {
  const list = [].concat(sceneOf(ctx)), f = ctx.family, wind = windOf(ctx) === 2 && f !== "storm";
  const storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow", hot = ctx.band === "hot", freezing = ctx.band === "freezing", fog = f === "fog";
  return {
    list, rain, storm, snow, wind, hot, freezing, fog, night: ctx.phase === "night", day: ctx.dayIndex % 3,
    hood: !hot && (rain || snow || wind),
    coat: hot ? "hot" : wind ? "wind" : rain || snow ? "hood" : "dry",
    star: rain ? "rain" : snow ? "snow" : fog ? "fog" : wind ? "wind" : "dry",
    look: snow ? "snow" : rain ? "wet" : freezing ? "frost" : "dry",
    pane: rain ? "rain" : snow ? "snow" : fog ? "fog" : ctx.phase === "night" ? "night" : ctx.phase === "dusk" || ctx.phase === "dawn" ? "dusk" : "day",
  };
}
// The table as the date has it (pure): empty until set on the first morning, full from the afternoon, half empty at night.
// each thing's left edge from the table's middle, art px: all of them on the cloth
const ON_TABLE = [["pot", -17], ["bread", -8], ["berries", 2], ["sweets", 9]];
function tableAt(ctx, st = {}) {
  if (ctx.phase === "night") return ["pot", "bread", "sweets"];
  if ((ctx.phase === "morning" || ctx.phase === "dawn") && !st.laid) return [];
  return ON_TABLE.map(([n]) => n);
}
// The room and the porch on a card w px wide (pure): places in px from the card's left; null where there is no room.
function roomOn(w) {
  if (w < 200) return null;
  const narrow = w < 260, W = Math.min(w - 4, narrow ? 250 : 284), x0 = Math.round((w - W) / 2);
  const at = narrow
    ? { man: null, girl: 22, woman: null, bearer: 58, boy: Math.round(W * 0.56), host: W - 66, table: W - 36 }
    : W < 280 ? { man: 36, girl: 54, woman: 72, bearer: 90, boy: W - 86, host: W - 64, table: W - 38 }
    : { man: 52, girl: 72, woman: 91, bearer: 110, boy: W - 94, host: W - 70, table: W - 38 };
  return { narrow, W, x0, ...at };
}
const PORCH_W = 2 * (HW + 2);
const porchOn = (w) => (w < 200 ? null : { left: w - PORCH_W - 2, door: w - PORCH_W - 2 + 2 * DOORX + 2 });
// walking speed: a long edge is walked in the same time as a short one
const paceOf = (px) => Math.max(46, px / 13);

// ---- the stage on a card
function drawStage(box) {
  const S = sprites(), d = box.data, c = box.card, floor = box.h - 2, bx = c.left - box.x;
  let h = "";
  if (d.kind === "porch") {
    const at = porchOn(c.width), x = bx + at.left;
    h += frameHtml(S.house, houseFrame(d.day, d.door, d.look), x, floor - S.house.h + 2, { attrs: `data-porch data-door="${d.door}" data-paint="${d.day}" data-look="${d.look}"` });
    h += steadyGlowHtml(34, x + 39, floor - S.house.h + 40, { opacity: d.night ? 1 : 0.55 });
    if (d.door === 2) h += `<div data-light-out style="position:absolute;left:${x + at.door - at.left - 24}px;top:${floor - 6}px;width:48px;height:6px;background:rgba(255,224,122,.75)"></div>`;
    box.held = [{ l: x, r: x + S.house.w, t: c.top - S.house.h, b: c.top, k: HELD_K }];
  } else {
    const at = roomOn(c.width), x = bx + at.x0, W = at.W, ht = 74, top = floor - ht + 2;
    h += `<div data-room style="position:absolute;left:${x}px;top:${top}px;width:${W}px;height:${ht}px;background:#d8b98a;border:2px solid #5d4330;box-sizing:border-box"></div>`;
    h += `<div style="position:absolute;left:${x + 2}px;top:${floor - 6}px;width:${W - 4}px;height:6px;background:#9a7350"></div>`;
    const wx = x + (at.narrow ? W - 70 : Math.round(W * 0.6));
    h += frameHtml(S.pane, (d.frost ? PANES.length : 0) + PANES.indexOf(d.pane), wx, top + 8, { attrs: `data-window="${d.pane}" data-frost="${d.frost ? 1 : 0}"` });
    const lx = x + (at.man || at.girl) - 9;
    h += steadyGlowHtml(46, lx + 9, top + 12, { opacity: d.night ? 1 : 0.7 }) + imgHtml(S.lamp, lx, top + 2, { attrs: "data-lamp" });
    if (!at.narrow && d.roomDoor) h += imgHtml(S.door, x + Math.round(W * 0.38), floor - S.door.h + 2, { attrs: "data-room-door" });
    const tx = x + at.table - S.table.w / 2, ty = floor - S.table.h + 2;
    h += imgHtml(S.table, tx, ty, { attrs: "data-table" });
    for (const [n, dx] of ON_TABLE) if (d.on.includes(n)) h += imgHtml(S[n], x + at.table + 2 * dx - (dx > 0 ? 0 : 2), ty - S[n].h + 4, { attrs: `data-food="${n}"` });
    if (d.side) {
      h += `<div data-shelf style="position:absolute;left:${x + 6}px;top:${floor - 22}px;width:88px;height:4px;background:#7a5230"></div>`;
      for (const [i, n] of ON_TABLE.map((t) => t[0]).entries()) if (d.side.includes(n)) h += imgHtml(S[n], x + 6 + i * 22, floor - 22 - S[n].h + 2, { attrs: `data-side="${n}"` });
    }
    for (const sx of d.stools) h += imgHtml(S.stool, x + sx - S.stool.w / 2, floor - S.stool.h + 2, { attrs: "data-stool" });
    box.held = [{ l: x, r: x + W, t: c.top - ht, b: c.top, k: HELD_K }];
  }
  box.el.innerHTML = h;
}
// The card for the stage: a wide one for the room, else any of 200 px.
function cardFor(run, st) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 80), spot = { w: 220, up: 78 };
  let pool = blankFirst(upperCards(cards, 260, 0.92), spot);
  if (!pool.length) pool = blankFirst(upperCards(cards, 200, 0.92), spot);
  const low = pool.filter((c) => c.room >= 120), from = low.length ? low : pool;
  return keepChoice(from, st.els, 1, (c) => from.some((k) => k.el === c.el), spot)[0] || null;
}
function stageFor(run, data) {
  const st = run.sl || (run.sl = { els: new Set(), turn: {} });
  const card = cardFor(run, st);
  if (!card) return { d: null, card: null };
  if (!st.d || st.d.dead) {
    st.d = run.decorate({
      id: "sl-stage", zone: "top", h: 92, inset: 0, sink: 2, data: { ...data },
      pick: (cs) => cs.filter((c) => c.el === st.card),
      draw: drawStage, grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
    st.card = card.el;
    DECOR.redraw(st.d);
  } else {
    st.card = card.el;
    const kind = st.d.data.kind;
    Object.assign(st.d.data, data);
    if (kind !== data.kind) { st.d.data.kind = kind; fadeFrame(run, st.d, data.kind, 800, "kind"); } else DECOR.redraw(st.d);
  }
  return { d: st.d, card };
}
const stageSet = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };

// ---- the cast
const BEARER = { name: "bearer" };
const NAME = { bearer: BEARER.name, woman: "woman", oldman: "old-man", girl: "girl", host: "hostess", boy: "boy" };
const sheetName = (who, coat) => (who === "host" || who === "boy" ? (coat === "hot" ? "hot" : "dry") : coat);
function person(X, who, o = {}) {
  const { C, S, run, look } = X, coat = o.indoor ? (X.plan.hot ? "hot" : "dry") : sheetName(who, X.plan.coat);
  const bare = o.bare, sp = S[`${bare ? "bare" : who}_${coat}`];
  const a = C.actor(sp, NAME[who], { speed: o.speed || 46, cycle: 520, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, brow: [-2, 20] });
    if (X.plan.snow && !o.indoor && who !== "host" && who !== "boy") run.wear(el, S[`${who}_snow`], null, null, "snowcap");
  } });
  a.still = null;
  a.who = who;
  a.coat = coat;
  a.el.dataset.coat = coat;
  a.el.style.opacity = "0";
  return a;
}
const pose = (X, a, n, d) => X.C.pose(a, P[n], d);
const fade = (X, el, from, to, ms = 400) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms);
const must = async (p) => { if ((await p) === false) throw STOP; return true; };
const wait = (X, ms) => must(X.C.wait(ms));
// stand a figure somewhere, faded in
const put = async (X, a, x, d, frame = "stand", ms = 500) => { X.C.place(a, x, X.y, d); pose(X, a, frame, d); await must(fade(X, a.el, 0, 1, ms)); };
const walk = async (X, a, x, d) => { if (d) a.d = d; await must(X.C.walk(a, X.L, x)); };
// the scene's end: the people, what they hold and (gone: the stage too) fade out together
async function curtain(X, gone) {
  X.over = true;
  const all = X.C.actors.filter((a) => a.el.isConnected && shown(a.el));
  await Promise.all([...all.map((a) => fade(X, a.el, 1, 0, 700)), gone ? DECOR.retire(X.d) : null]);
}
// a thing of its own, moved with a hand
function thing(X, sp, name, x, y) {
  const t = X.C.actor(sp, name, { speed: 46 });
  t.el.style.opacity = "1";
  t.still = 0;
  X.C.place(t, x, y, 1);
  return t;
}
const glide = (X, t, x, y, ms, ease = "ease-in-out") => { const from = X.C.at(t, t.x, t.y); t.x = x; t.y = y; return must(X.C.move(t.el, [from, X.C.at(t, x, y)], ms, ease)); };
// where a figure's hand is: art px (gx, gy) of its grid, on screen
const handAt = (a, gx, gy) => ({ x: a.x + a.d * ((gx - CX) * 2), y: a.y - (28 + TOP - gy) * 2 });
const handOf = (a, frame) => {
  const s = WHO[a.who], top = 28 + TOP - s.H, ty = top + 8, r = CX - (s.tw >> 1) + s.tw - 1;
  const at = { cup: [CX, ty + 5], hold: [r + 5, ty + 5], low: [r + 7, ty + 7], shoulder: [r + 8, ty + 4], point: [r + 8, ty + 3] }[frame];
  return handAt(a, at[0], at[1]);
};
// notes and breath, from where the figure is seen to be (a walking one too)
const mouthOf = (a, dx, dy) => { const at = actorAt(a.el); return at && onActor(at, [at.w / 2 + dx, at.h - 2 * WHO[a.who].H + dy]); };
function puff(X, a) {
  const at = shown(a.el) && mouthOf(a, 16, 18 + (a.low || 0)), seen = actorAt(a.el);
  if (at) rise(X.run, X.run.stage, X.S.breath, at.x, at.y, { dx: seen.d * (a.moving ? a.speed * 1.1 : 7), up: 4, ms: 1100, clear: true });
}
// a.cold: outdoors in frost, where a puff leaves the mouth with every note, on the same clock
function song(X, a, i) {
  const { C, S, run } = X;
  const go = () => {
    if (C.halted || run.dead || X.over || !a.el.isConnected || a.quiet) return;
    const at = mouthOf(a, 8, 8);
    if (at) rise(run, run.stage, S.note, at.x + 4, at.y, { dx: 8, up: 22, ms: 1500, clear: true });
    if (a.cold) puff(X, a);
    run.later(1900, go);
  };
  run.later(300 + i * 450, go);
}
// breath of those who do not sing
function breathing(X, a, i) {
  const { C, run, plan: p } = X;
  if (!p.freezing) return;
  const go = () => {
    if (C.halted || run.dead || X.over || !a.el.isConnected || a.quiet) return;
    puff(X, a);
    run.later(1500, go);
  };
  run.later(i * 220, go);
}
// A frame box on a figure that is there at once and gone at once: a star is never faded
// against itself, so there is only ever one.
const pin = (a, sp, x, y, look, f = 0) => { a.el.fl.insertAdjacentHTML("beforeend", frameHtml(sp, f, x, y, { attrs: `data-look="${look}"` })); return a.el.fl.lastElementChild; };
// the star in the bearer's hands: fixed to him, spinning unless held still
const rigName = (X, variant, side) => `rig_${variant}${side ? "_side" : ""}${X.plan.hot && variant !== "chest" ? "_hot" : ""}`;
function starOn(X, a, variant, spinning = true) {
  const sp = X.S[rigName(X, variant)];
  const box = pin(a, sp, 2 * RX, 2 * RY, "star");
  box.dataset.star = variant;
  a.rig = { box, sp, variant, anim: null };
  if (spinning) spin(X, a);
}
const spin = (X, a) => { if (a.rig && !a.rig.anim) { a.rig.anim = X.run.loop(a.rig.box.querySelector("img"), a.rig.sp.w, 1800, SPIN); a.rig.box.dataset.spin = "1"; } };
const unstar = (a) => { if (a.rig) { if (a.rig.anim) a.rig.anim.cancel(); a.rig.box.remove(); a.rig = null; } };
// turned sideways in his hands: the same star, its drawing changed where it is
const sideways = (X, a) => { a.rig.box.querySelector("img").src = X.S[rigName(X, a.rig.variant, true)].url; a.rig.box.dataset.star = "side"; spin(X, a); };
// The middle of the star in his hands, on screen, and the frame it shows.
function heldAt(a) {
  const r = a.rig.box.getBoundingClientRect(), [gx, gy] = HELD_AT[a.rig.variant === "chest" ? "chest" : "high"];
  const ty = 28 + TOP - WHO.bearer.H + 8, x = 2 * (gx - RX) + 1, t = a.rig.anim ? a.rig.anim.currentTime % 1800 : 0;
  return { x: a.d > 0 ? r.left + x : r.right - x, y: r.top + 2 * (ty + gy - RY) + 1, f: Math.floor((t / 1800) * SPIN) % SPIN };
}
// The star leaves his hands: the free one s takes its very place and frame, at once.
function handOver(X, a, s) {
  const from = heldAt(a), r = s.img.parentNode.getBoundingClientRect(), t = s.t;
  X.C.place(t, t.x + from.x - (r.left + 2 * PCX + 1), t.y + from.y - (r.top + 2 * PCY + 1), 1);
  s.show(from.f);
  t.el.style.opacity = "1";
  unstar(a);
  X.C.swap(a, X.S[`bearer_${a.coat}`]);
}
// a free star (leaned or stood): its frames
function freeStar(X, x, sp, spinning) {
  const t = thing(X, sp, "star", x, X.y);
  const img = t.el.querySelector("img");
  const s = { t, img, anim: null, f: 0 };
  s.show = (f) => { s.f = f % SPIN; img.style.transform = `translateX(${-s.f * sp.w}px)`; t.el.dataset.f = String(s.f); };
  s.spin = (ms = 1900) => { if (!s.anim) { s.anim = X.run.loop(img, sp.w, ms, SPIN); t.el.dataset.spin = "1"; } };
  // some frames on, and stop there
  s.step = async (n, ms) => {
    for (let k = 0; k < n; k++) { s.show(s.f + 1); await wait(X, ms); }
  };
  return s;
}

// ---- scenes on the porch
async function walkScene(X, at, d) {
  const { run, C, S, plan: p } = X, doorX = X.card ? X.card.left + at.door : null;
  const stopX = X.card ? doorX - 56 : innerWidth + 40, x0 = X.card ? X.card.l + 20 : -60, speed = paceOf(stopX - x0) * (p.storm ? 1.25 : 1), stepX = doorX - 14, inX = doorX + 4;
  const starStep = doorX - 34; // the bearer stands further back: his star is out before him, in the doorway
  const gap = p.storm ? 26 : 44;
  const names = ["bearer", "woman", "girl", "oldman"].filter((w) => !X.card ? w !== "oldman" : X.card.width >= 260 || w === "bearer" || w === "woman");
  const M = names.map((who) => person(X, who, { bare: who === "bearer", speed }));
  const [star] = M;
  starOn(X, star, p.storm ? "chest" : p.star, !p.storm);
  let fog = null;
  if (p.fog && X.card) {
    fog = document.createElement("div");
    fog.dataset.sl = "fog";
    fog.style.cssText = `position:absolute;left:0;top:0;width:150px;height:76px;border-radius:50%;background:radial-gradient(closest-side, rgba(190,196,204,.95), rgba(190,196,204,0));transform:translate(${x0 - 70}px,${X.y - 76}px)`;
    run.stage.appendChild(fog);
  }
  M.forEach((a) => {
    if (p.storm) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = "skewX(-10deg)"; }
    if (p.freezing) a.cycle = 520;
    a.cold = p.freezing;
  });
  if (!X.card) {
    const all = M.map((a, i) => { const x = -40 - i * gap; C.place(a, x, X.y, 1); a.el.style.opacity = "1"; a.moving = true; song(X, a, i); return C.walk(a, null, innerWidth + 140 - i * gap); });
    if ((await Promise.all(all)).some((g) => !g)) throw STOP;
    return;
  }
  const prints = [];
  if (p.snow || p.rain) {
    let n = 0;
    const step = () => {
      if (C.halted || run.dead || X.over) return;
      for (const a of M) if (shown(a.el) && a.moving) { const e = frameEl(S.print, 0, actorAt(a.el).x - 4 + (n % 2) * 6, X.y - 4 - (n % 2), { attrs: 'data-sl="print"' }); e.style.opacity = p.snow ? "0.9" : "0.75"; run.stage.appendChild(e); prints.push(e); }
      n++;
      run.later(260, step);
    };
    run.later(200, step);
  }
  const go = async (a, x) => { a.moving = true; await walk(X, a, x); a.moving = false; pose(X, a, "stand", 1); };
  // each fades in standing on the card's end once the one before is a body ahead, and walks from there
  let ahead = Promise.resolve();
  const lines = M.map((a, i) => {
    const before = ahead;
    let release; ahead = new Promise((r) => (release = r));
    return (async () => {
      try {
        await before;
        await put(X, a, x0, 1, "stand", 300);
        song(X, a, i);
        const x = Math.max(x0, stopX - i * gap);
        const clear = wait(X, Math.max(0, ((gap + 4) / speed) * 1000 - 300));
        clear.then(release, release);
        await go(a, x);
        await clear;
      } finally { release(); }
    })();
  });
  lines.forEach((l) => l.catch(() => {})); // each is awaited in its turn; a halt may come first
  // the door opens as the star comes up, and the hostess waves them in
  const host = person(X, "host", { indoor: true });
  const open = async () => {
    await wait(X, Math.max(0, ((stopX - x0) / speed) * 1000 - 2000));
    stageSet(X.d, { door: 2 });
    // out of the lit doorway, and a step aside to leave it free
    await put(X, host, inX, 1, "stand", 500);
    await walk(X, host, doorX + 32, 1);
    breathing(X, host, 5);
    for (let k = 0; k < 4; k++) { pose(X, host, k % 2 ? "waveB" : "waveA", -1); await wait(X, 380); }
    pose(X, host, "stand", -1);
  };
  await Promise.all([lines[0], open()]);
  for (let i = 0; i < M.length; i++) {
    const a = M[i];
    if (i) { await lines[i]; if (a.x < stopX - 1) await go(a, stopX); }
    // sideways for the door, then up on the step: stamp the boots, the snow comes off
    // (no puff from him from here on: he would walk into it)
    a.quiet = true;
    if (a.rig) { sideways(X, a); await wait(X, 500); }
    const step = a === star ? starStep : stepX;
    await go(a, step);
    for (let k = 0; k < 2; k++) {
      pose(X, a, "stamp", 1); await wait(X, 260); pose(X, a, "stand", 1);
      if (p.snow) rise(run, run.stage, S.puff, step + 6, X.y, { dx: k ? -14 : 14, up: 8, ms: 700, clear: true });
      await wait(X, 200);
    }
    if (p.snow) for (const e of [...a.el.querySelectorAll('[data-look="snowcap"]')]) e.remove();
    // in at the door: all the way into the light before he is gone
    if (a === star) {
      // the star goes through first: he steps after it, gone as it reaches the far post
      await Promise.all([go(a, starStep + 14), must(fade(X, a.el, 1, 0, 450))]);
    } else {
      await go(a, inX);
      await must(fade(X, a.el, 1, 0, 450));
    }
    // the others move up
    await Promise.all(M.slice(i + 1).map((b, k) => lines[i + 1 + k].then(() => { const x = Math.max(x0, stopX - k * gap); return b.x < x - 1 ? go(b, x) : null; })));
  }
  if (fog) await run.move(fog, [{ opacity: 1 }, { opacity: 0 }], 400);
  X.over = true;
  await wait(X, 300);
  host.quiet = true;
  await walk(X, host, inX, -1);
  await must(fade(X, host.el, 1, 0, 400));
  stageSet(X.d, { door: p.hot ? 2 : 0 });
  await Promise.all(prints.map((e) => run.move(e, [{ opacity: +e.style.opacity }, { opacity: 0 }], 1200).then(() => e.remove())));
  if (fog) fog.remove();
}
async function tinselScene(X, at, d) {
  const { run, C, S, plan: p } = X, D = X.D, first = !D.st.tail;
  const doorX = X.card.left + at.door, seat = doorX - 22;
  const bearer = person(X, "bearer", { bare: true }), girl = person(X, "girl");
  let box = null;
  const show = (f) => { setFrame(box, S.flat, f); box.dataset.f = String(f); };
  // the step he sits on
  const step = thing(X, S.step, "step", seat - 2, X.y);
  step.el.style.opacity = "0";
  X.C.place(bearer, seat, X.y, -1);
  box = pin(bearer, S.flat, 2 * FX, 2 * FY, "flat");
  show(first ? 0 : 4);
  await Promise.all([fade(X, step.el, 0, 1, 500), put(X, bearer, seat, -1, "sit")]);
  bearer.low = 8;
  breathing(X, bearer, 0);
  // the flat star's outer point, on screen
  const tip = { x: bearer.x - (CX + 9 + SR - CX) * 2, y: bearer.y - (28 + TOP - (FY + 6)) * 2 };
  await put(X, girl, tip.x - 24, 1, "low");
  breathing(X, girl, 1);
  await wait(X, 1800);
  const g = thing(X, first ? S.gold : S.cloth, first ? "gold" : "cloth", handOf(girl, "low").x, handOf(girl, "low").y + 4);
  // round the point and round again, the thing staying in her hand
  const hand = handOf(girl, "low"), round = [[0, -5], [-5, 0], [0, 4], [3, 0]];
  for (let t = 0; t < 3; t++) {
    for (const [dx, dy] of round) await glide(X, g, hand.x + dx, hand.y + 4 + dy, 320);
    if (first) show(t + 1);
  }
  if (first) diaryMark(D, "tail");
  await glide(X, g, hand.x, hand.y + 4, 300);
  await must(fade(X, g.el, 1, 0, 500));
  g.el.remove();
  pose(X, girl, "stand", 1);
  // she steps back to give the star room, and turns to watch
  girl.speed = 40;
  await walk(X, girl, girl.x - 22);
  pose(X, girl, "stand", 1);
  await wait(X, 500);
  // he gets up, by way of one knee, the star in his hands all the time, and spins it for a trial
  pose(X, bearer, "kneel", -1);
  await wait(X, 220);
  box.remove(); box = null;
  pose(X, bearer, "stand", -1);
  bearer.low = 0;
  starOn(X, bearer, first ? "gold" : p.star, false);
  await wait(X, 900);
  spin(X, bearer);
  await wait(X, 5000);
  // off they go the way they face, the girl ahead, and are gone as they walk
  const off = async (a, dx, after) => {
    await wait(X, after);
    a.quiet = true;
    a.speed = 36;
    await Promise.all([walk(X, a, a.x - dx, -1), wait(X, (dx / 36) * 1000 - 600).then(() => must(fade(X, a.el, 1, 0, 600)))]);
  };
  await Promise.all([off(girl, 56, 0), off(bearer, 44, 500), fade(X, step.el, 1, 0, 1600)]);
  await curtain(X, false);
}
async function restScene(X, at, d) {
  const { C, S, plan: p } = X, doorX = X.card.left + at.door, left = X.card.left + at.left;
  const s = freeStar(X, left + 88, S.lean, false);
  s.t.el.style.opacity = "0";
  await must(fade(X, s.t.el, 0, 1, 400));
  await wait(X, 2500);
  stageSet(X.d, { door: 1 });
  // the boy's head in the gap, one arm out to the nearest point
  const boy = person(X, "boy", { indoor: true });
  boy.el.fr.style.clipPath = `inset(0 0 ${2 * 4}px 40%)`;
  C.place(boy, doorX + 2, X.y, 1);
  pose(X, boy, "stand", 1);
  await must(fade(X, boy.el, 0, 1, 600));
  breathing(X, boy, 0);
  await wait(X, 1600);
  pose(X, boy, "waveB", 1);
  await wait(X, 700);
  await s.step(8, 130); // a quarter turn and a little swing, then still
  pose(X, boy, "stand", 1);
  await wait(X, 2200);
  pose(X, boy, "back", 1);
  await wait(X, 1800);
  pose(X, boy, "stand", 1);
  await wait(X, 600);
  boy.quiet = true;
  await must(fade(X, boy.el, 1, 0, 900));
  stageSet(X.d, { door: p.hot ? 2 : 0 });
  await wait(X, 2600);
  await curtain(X, true);
}

// ---- scenes in the room
async function tableScene(X, at) {
  const { C, S, run } = X, D = X.D, on = [...X.on], x = X.card.left + at.x0;
  const host = person(X, "host", { indoor: true }), boy = at.narrow ? null : person(X, "boy", { indoor: true });
  const tableTop = X.y - S.table.h + 4;
  await put(X, host, x + (at.narrow ? at.table - 56 : on.length ? at.W - 18 : 66), -1, "stand");
  // from the shelf to the table, one thing at a time, in her two hands
  if (!on.length && !at.narrow) {
    let side = ON_TABLE.map(([n]) => n);
    for (const [i, [n, dx]] of ON_TABLE.entries()) {
      host.speed = 70;
      await walk(X, host, x + 6 + i * 22 + 34, -1);
      pose(X, host, "hold", -1);
      const shelfY = X.y - 22;
      const item = thing(X, S[n], "food", x + 6 + i * 22 + S[n].w / 2, shelfY);
      item.el.dataset.food = n;
      side = side.filter((k) => k !== n);
      stageSet(X.d, { side });
      const h = handOf(host, "hold");
      await glide(X, item, h.x, h.y + 4, 450);
      const to = x + at.table + 2 * dx - (dx > 0 ? 0 : 2) + S[n].w / 2, hostX = to - 34;
      host.d = 1;
      pose(X, host, "hold", 1);
      const h1 = handOf(host, "hold");
      await glide(X, item, h1.x, h1.y + 4, 200);
      const dx1 = hostX - host.x, ms = (Math.abs(dx1) / host.speed) * 1000;
      host.still = P.hold;
      await Promise.all([walk(X, host, hostX, 1), glide(X, item, h1.x + dx1, h1.y + 4, ms)]);
      host.still = null;
      pose(X, host, "hold", 1);
      await glide(X, item, to, tableTop, 450);
      stageSet(X.d, { on: [...X.d.data.on, n] });
      item.el.remove();
    }
    diaryMark(D, "laid");
  } else {
    if (!on.length) { stageSet(X.d, { on: ON_TABLE.map(([n]) => n) }); diaryMark(D, "laid"); }
    await wait(X, 1500);
  }
  pose(X, host, "stand", -1);
  if (!boy) { await wait(X, 4000); await curtain(X, true); return; }
  // back to her kitchen, through the room's door
  const doorAt = x + Math.round(at.W * 0.38) + 14;
  const leave = (async () => { await walk(X, host, doorAt); await must(fade(X, host.el, 1, 0, 600)); })();
  leave.catch(() => {});
  await put(X, boy, x + at.table - 116, 1, "stand");
  // the boy counts the chairs, looks at the door, brings a stool and then another
  const stools = [...X.d.data.stools];
  for (let k = 0; k < 2; k++) { boy.d = 1; pose(X, boy, "point", 1); await wait(X, 550); pose(X, boy, "stand", 1); await wait(X, 250); pose(X, boy, "low", 1); await wait(X, 450); }
  pose(X, boy, "headL", 1);
  await wait(X, 1300);
  await leave;
  const place = [at.table - 80, at.table - 101];
  for (let k = 0; k < 2; k++) {
    const corner = x + 14;
    await walk(X, boy, corner + 20, -1);
    pose(X, boy, "hold", -1);
    const h = handOf(boy, "hold"), low = X.y - 4;
    const stool = thing(X, S.stool, "stool", h.x - 4, low);
    stool.el.style.opacity = "0";
    await must(fade(X, stool.el, 0, 1, 300));
    const to = x + place[k], boyX = to - 20;
    pose(X, boy, "hold", 1);
    await glide(X, stool, handOf(boy, "hold").x + 4, low, 250);
    const dx = boyX - boy.x, ms = (Math.abs(dx) / boy.speed) * 1000;
    boy.still = P.hold;
    await Promise.all([walk(X, boy, boyX, 1), glide(X, stool, stool.x + dx, low, ms)]);
    boy.still = null;
    pose(X, boy, "low", 1);
    await glide(X, stool, to, X.y, 300);
    stools.push(place[k]);
    stageSet(X.d, { stools: [...stools] });
    stool.el.remove();
    pose(X, boy, "stand", 1);
    await wait(X, 500);
  }
  await wait(X, 2500);
  await curtain(X, true);
}
function roomCast(X, at) {
  const x = X.card.left + at.x0;
  const who = [["oldman", at.man], ["girl", at.girl], ["woman", at.woman]].filter(([, px]) => px != null);
  return {
    x,
    bearer: person(X, "bearer", { bare: true, indoor: true }),
    others: who.map(([w, px]) => { const a = person(X, w, { indoor: true }); a.at = x + px; return a; }),
    host: person(X, "host", { indoor: true }),
  };
}
async function singScene(X, at) {
  const { C, S, run, plan: p } = X, { x, bearer, others, host } = roomCast(X, at), boy = at.narrow ? null : person(X, "boy", { indoor: true });
  starOn(X, bearer, p.fog ? "fog" : "dry", true);
  await Promise.all([put(X, bearer, x + at.bearer, 1), put(X, host, x + at.host, -1), ...others.map((a) => put(X, a, a.at, 1)), ...(boy ? [put(X, boy, x + at.boy, -1)] : [])]);
  const singers = [bearer, ...others];
  singers.forEach((a, i) => song(X, a, i));
  // they sing; the boy's head goes round with the star, the hostess holds him by the shoulder
  const turn = ["headL", "headU", "headR", "headD"];
  if (boy) { pose(X, host, "shoulder", -1); }
  for (let k = 0; k < 52; k++) {
    if (boy) pose(X, boy, turn[k % 4], -1);
    others.forEach((a, i) => pose(X, a, (k + i) % 4 < 2 ? "sing" : "stand", 1));
    pose(X, bearer, k % 4 < 2 ? "sing" : "stand", 1);
    await wait(X, 230);
  }
  // the song ends; the bearer lets the star turn out and leans it at the wall
  singers.forEach((a) => { a.quiet = true; pose(X, a, "stand", 1); });
  if (boy) pose(X, boy, "stand", -1);
  pose(X, host, "stand", -1);
  await wait(X, 800);
  // still in his hand, the star comes down and is leaned at the wall behind, turning out
  const lean = freeStar(X, bearer.x + 38, p.fog ? S.lean_fog : S.lean, false);
  lean.t.el.style.opacity = "0";
  others.concat(bearer, host, boy || []).forEach((a) => a.el.parentNode.appendChild(a.el));
  handOver(X, bearer, lean);
  pose(X, bearer, "push", 1);
  await Promise.all([glide(X, lean.t, bearer.x + 48, X.y - 6, 900), (async () => { for (let k = 1; k <= 5; k++) await lean.step(1, 60 + k * 40); })()]);
  await wait(X, 500);
  pose(X, bearer, "stand", 1);
  // bowls and bread: from hand to hand along the line, both holding it for a moment
  const chain = [bearer, ...others.slice(at.man != null ? 1 : 0).reverse()];
  // where a thing stands on the table; the pot, the plate and the berries stay, a share is taken from them
  const onTable = (n) => ({ x: x + at.table + 2 * ON_TABLE.find(([k]) => k === n)[1] + S[n].w / 2, y: X.y - S.table.h + 4 });
  // she picks a thing up at the table: it starts there and goes into her hand
  const pickUp = async (name, from, hidden) => {
    // to take a share she steps beside its dish, so that it is seen to come out of it
    const d = hidden ? -1 : 1;
    if (hidden) await walk(X, host, from.x + 22, -1);
    pose(X, host, "hold", d);
    const t = thing(X, S[name], "food", from.x, from.y);
    t.el.dataset.food = name;
    if (hidden) { t.el.style.opacity = "0"; await must(fade(X, t.el, 0, 1, 300)); }
    const h = handOf(host, "hold");
    await glide(X, t, h.x, h.y + 4, hidden ? 600 : 350);
    pose(X, host, "hold", -1);
    await glide(X, t, handOf(host, "hold").x, h.y + 4, 250);
    return t;
  };
  // she carries it to where `meet` is, the thing in her hands all the way
  const carry = async (t, meet) => {
    const dx = meet - host.x;
    host.still = P.hold;
    await Promise.all([walk(X, host, meet, -1), glide(X, t, t.x + dx, t.y, (Math.abs(dx) / host.speed) * 1000)]);
    host.still = null;
    pose(X, host, "hold", -1);
  };
  const hand = async (name, n, last) => {
    host.speed = 90;
    const t = await pickUp(name, onTable(n), true);
    await carry(t, bearer.x + 34);
    for (let i = 0; i <= last; i++) {
      const a = chain[i];
      if (i) pose(X, chain[i - 1], "hold", -1), await glide(X, t, handOf(chain[i - 1], "hold").x, handOf(chain[i - 1], "hold").y - 2, 300);
      pose(X, a, "hold", 1);
      // it rests on the hand, which stays in sight under it
      const to = handOf(a, "hold");
      await glide(X, t, to.x, to.y - 2, 500);
      await wait(X, 250);
      if (i === 0) pose(X, host, "stand", -1); else pose(X, chain[i - 1], "stand", 1);
      // whoever keeps it draws it in, between the two hands
      if (i === last) {
        pose(X, a, "cup", 1);
        const own = handOf(a, "cup");
        await glide(X, t, own.x, own.y, 300);
      }
    }
    await walk(X, host, x + at.host, 1);
    pose(X, host, "stand", -1);
    return t;
  };
  // the bread goes down the line, so that it is not held up under a point of the star
  await hand("bowl", "pot", chain.length - 1);
  if (chain.length > 2 && !at.narrow) {
    await hand("loaf", "bread", chain.length - 2);
    await hand("bowl", "pot", 0);
  } else await hand("loaf", "bread", 0);
  // the boy goes round with the sweets and puts two in the old man's hand
  const old = others.find((a) => a.who === "oldman");
  if (boy && old) {
    // she takes the dish off the table and puts it in the boy's hands
    const src = onTable("sweets");
    stageSet(X.d, { on: X.d.data.on.filter((k) => k !== "sweets") });
    const dish = await pickUp("sweets", src, false);
    await carry(dish, boy.x + 34);
    pose(X, boy, "low", 1);
    const h = handOf(boy, "low");
    await glide(X, dish, h.x, h.y, 400);
    pose(X, host, "stand", -1);
    // past them all to the old man's free side, by the wall
    const to = Math.max(x + 15, old.at - 37);
    // he turns, and the dish goes round with his hand
    pose(X, boy, "low", -1);
    await glide(X, dish, handOf(boy, "low").x, h.y, 250);
    const dx = to - boy.x, ms = (Math.abs(dx) / 55) * 1000;
    boy.speed = 55;
    boy.still = P.low;
    const home = walk(X, host, x + at.host, 1);
    // the dish keeps the walk's even pace, so it never leaves his hand
    await Promise.all([home.then(() => pose(X, host, "stand", -1)), walk(X, boy, to, -1), glide(X, dish, dish.x + dx, h.y, ms, "linear")]);
    boy.still = null;
    pose(X, boy, "low", 1);
    await glide(X, dish, handOf(boy, "low").x, h.y, 250);
    // the old man's free hand, held out low over the dish, under the boy's chin
    pose(X, old, "low", -1);
    const palm = handOf(old, "low");
    for (let k = 0; k < 2; k++) {
      const s = thing(X, S.sweet, "sweet", dish.x, dish.y - 6);
      await glide(X, s, palm.x - 3 + k * 6, palm.y - 1, 700);
      await wait(X, 500);
    }
  }
  await wait(X, 3500);
  await curtain(X, true);
}
async function learnScene(X, at) {
  const { C, S } = X, { x, bearer, others, host } = roomCast(X, at), boy = person(X, "boy", { indoor: true });
  const boyX = x + (at.narrow ? at.bearer + 6 : Math.round(at.W * 0.44));
  // the rod where the boy's hand and, under it, the bearer's reach it
  const starX = boyX + 25, kneelX = starX + 29;
  const s = freeStar(X, starX, S.pole, false);
  s.t.el.style.opacity = "0";
  starOn(X, bearer, "dry", false);
  await Promise.all([put(X, bearer, kneelX + 26, -1, "stand"), put(X, boy, boyX, 1, "stand"), put(X, host, x + at.W - 24, -1), ...others.slice(0, at.narrow ? 1 : 3).map((a, i) => put(X, a, boyX - 34 - i * 26, 1))]);
  await wait(X, 2000);
  // the song is over: he lifts the star in his two hands, carries it before the boy,
  // sets it on the floor and goes down on one knee
  s.t.el.parentNode.insertBefore(s.t.el, bearer.el);
  handOver(X, bearer, s);
  if (bearer.old) bearer.old.done(); // his arms are there as soon as the star is out of the rig
  // the rod ends at the floor: what would reach below it is not drawn
  const cut = (px) => `inset(-4px -4px ${px}px -4px)`, box = s.img.parentNode;
  const under = Math.max(0, Math.round(s.t.y - X.y));
  box.style.clipPath = cut(under);
  pose(X, bearer, "carry", -1);
  bearer.speed = 30;
  bearer.still = P.carry;
  // he steps up to the rod, raises the star, walks it over and stands it down
  await walk(X, bearer, s.t.x + 29, -1);
  pose(X, bearer, "carry", -1); // a walk ends standing: the hands go back to the rod
  await Promise.all([glide(X, s.t, s.t.x, X.y, 600, "linear"), X.C.move(box, [{ clipPath: cut(under) }, { clipPath: cut(0) }], 600)]);
  await glide(X, s.t, s.t.x, X.y - 4, 200);
  const dx = starX - s.t.x;
  await Promise.all([walk(X, bearer, bearer.x + dx, -1), glide(X, s.t, starX, X.y - 4, (Math.abs(dx) / bearer.speed) * 1000, "linear")]);
  pose(X, bearer, "carry", -1);
  await glide(X, s.t, starX, X.y, 200);
  bearer.still = null;
  pose(X, bearer, "kneelHold", -1);
  await wait(X, 2500);
  pose(X, boy, "pull", 1);
  await wait(X, 2000);
  // he pushes: it jerks round by a quarter turn and stops
  pose(X, boy, "pull", 1); await wait(X, 600);
  pose(X, boy, "push", 1); await s.step(SPIN / 2, 60); // SPIN frames are half a turn
  await wait(X, 2200);
  // a flat hand, and again
  for (let k = 0; k < 2; k++) { pose(X, boy, "pull", 1); await wait(X, 500); pose(X, boy, "push", 1); await s.step(4, 110); await wait(X, 350); }
  s.spin(1800);
  for (let k = 0; k < 3; k++) { pose(X, boy, "pull", 1); await wait(X, 450); pose(X, boy, "push", 1); await wait(X, 450); }
  // the bearer takes his hand away; the girl begins to sing, and the others with her
  pose(X, bearer, "kneel", -1);
  await wait(X, 1800);
  const girl = others.find((a) => a.who === "girl"), rest = others.filter((a) => a !== girl);
  if (girl) { pose(X, girl, "sing", 1); song(X, girl, 0); }
  await wait(X, 2200);
  const all = [...rest.slice(0, at.narrow ? 0 : 2), bearer, host];
  all.forEach((a, i) => song(X, a, i + 1));
  for (let k = 0; k < 24; k++) {
    if (k === 20) [girl, ...all].forEach((a) => a && (a.quiet = true));
    pose(X, boy, k % 4 < 2 ? "push" : "pull", 1);
    [girl, ...rest].forEach((a, i) => a && shown(a.el) && pose(X, a, (k + i) % 4 < 3 ? "sing" : "stand", 1));
    await wait(X, 350);
  }
  await curtain(X, true);
}

// ---- the show
const PORCH = { walk: walkScene, tinsel: tinselScene, rest: restScene };
const ROOM = { table: tableScene, sing: singScene, learn: learnScene };
async function slaviq(run, ctx) {
  const p = weatherOf(ctx);
  if (!(await run.settle(800))) return;
  const S = sprites(), D = diaryOf(run, "slaviq", {}), st = run.sl || (run.sl = { els: new Set(), turn: {} });
  const key = CELL(ctx), n = st.turn[key] || 0, scene = p.list[n % p.list.length];
  const room = !!ROOM[scene];
  const on = tableAt(ctx, D.st);
  const data = {
    kind: room ? "room" : "porch", day: p.day, door: p.hot ? 2 : 0, look: p.look, night: p.night || ctx.phase === "dusk", pane: p.pane, frost: p.freezing,
    on, side: scene === "table" && !on.length ? ON_TABLE.map(([k]) => k) : null, roomDoor: scene === "table", stools: [],
  };
  const { d, card } = stageFor(run, data);
  const at = card && (room ? roomOn(card.width) : porchOn(card.width));
  if (card && scene === "table") data.stools = at.narrow ? [] : [at.table - 56, at.table - 36];
  if (card) stageSet(d, { stools: data.stools });
  const y = card ? card.top - (card.cap ? 2 : 0) : null, L = card ? { c: card, x0: card.l + 6, x1: card.r - 6, y } : edgeLeg(-1, 40);
  // a halt leaves no print or fog behind
  const sweep = () => run.stage.querySelectorAll("[data-sl]").forEach((e) => e.remove());
  const ok = await castPass(run, { legs: card ? [L] : null, speed: 46, cycle: 520, stand: P.stand, halt: sweep }, async (C) => {
    const X = { run, ctx, plan: p, S, C, D, d, card, L, y: L.y, on, look: room && card ? LOOKS.of(ctx, { indoor: true }) : LOOKS.of(ctx) };
    if (!card) await walkScene(X, null, null);
    else {
      await wait(X, 500);
      await (PORCH[scene] || ROOM[scene])(X, at, d);
    }
    return true;
  });
  if (ok) st.turn[key] = n + 1;
}

defineSeason({
  id: "slaviq-us",
  name: "Slaviq",
  since: "0.3.4",
  version: 2,
  cultures: ["usa"],
  date: DATE.fixed(1, 7, 1, 9),
  region: ["Alaska"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: slaviq,
  art: SL_ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the bearer with the star", select: '[data-sf-actor="bearer"]' },
    decor: { name: "the house front", id: "sl-stage", min: 1 },
  },
  internals: { SL_ART, SL_PAL, POSES, WHO, SPIN, SCX, SCY, SR, RX, RY, HELD_AT, ON_TABLE, star, figure, house, sceneOf, weatherOf, tableAt, roomOn, porchOn, paceOf, PAINTS, sprites },
});
} // end of the show's own code
}
