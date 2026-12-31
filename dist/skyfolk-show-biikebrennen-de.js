// Skyfolk 0.3.6, show file "biikebrennen-de": built from src/seasons/biikebrennen-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "biikebrennen-de";
export const helpers = ["diary","embers","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, PAL, blank, blankFirst, breath, breather, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, emberFire, emberSet, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, lazyArt, line, mirror, onCardEl, out, ownCard, pen, pickCard, propLive, puff, px, rise, setFrame, shadesAt, shadesOn, shown, snowTop, steadyGlowHtml, sway, tint, upperCards, windOf } = K;
{ // the show's own code
// biikebrennen-de: Biikebrennen (North Frisia, 21 February: on the 20th builders stack a broad heap of brushwood and brown firs on a dark beach; on the evening of the 21st people walk to it with torches, a citizen speaks and calls, the heap is lit and burns by the sea, then embers and a kale supper; on the 22nd cold ash, a gull and a walk by the surf)
//
// The pile is one decoration (an ember fire) with the sea behind it, and it
// is the only thing that stays between sequences. The figures stand on the
// wider side of its card, which the flames lean away from in a wind. The fire
// is lit once for the date: afterwards the heap is embers, never whole again.

// ---- art
const BK_PAL = {
  ...PAL, ...EMBER,
  a: "#3a2a1e", b: "#5a4029", c: "#7a5a38", q: "#a57f4e", R: "#d9552f", p: "#8f6a3f", t: "#96633c", T: "#6e4428",
  m: "#2f6b39", M: "#4f8a45", z: "#2d4a6b", x: "#625f5c", G: "#a29e99", P: "#f4f1e8", i: "#c9a37b", j: "#bfc5ce",
};

// A person facing right, 12 x 17. H cap, I hair, C scarf, J coat, A sleeve,
// O the coat's front edge (open in the mild), M hand, L trousers, B boots.
const HEAD = ["...HHHHH....", "..HHHHHHH...", "..HHHHHHHHH.", "..IIssss....", "..IIsssks...", "...Issss....", "...CCCCC...."];
const BODY = ["..JJJCCC....", "..JJJAJJO...", "..JJJAJJO...", "..JJJMJJO...", "..JJJJJJO...", "..JJJJJJO..."];
const LEGS = {
  stand: ["...LL.LL....", "...LL.LL....", "...LL.LL....", "..BBB.BBB..."],
  a: ["...LL.LL....", "..LL...LL...", "..LL...LL...", ".BBB...BBB.."],
  b: ["....LLL.....", "....LL......", "....LL......", "...BBB......"],
  c: ["...LL.LL....", "...LL..LL...", "..LL....LL..", "..BB....BBB."],
  d: ["....LLL.....", ".....LL.....", ".....LL.....", "....BBB....."],
  jump: ["..LL...LL...", ".LL.....LL..", "BBB....BBB..", "............"],
  slip: [".LL.....LL..", "LL.......LL.", "BB.......BB.", "............"],
  kick: ["...LL.LL....", "...LL..LL...", "...LL...LLBB", "..BBB.....BB"],
};
const side = (legs, rows) => [...HEAD, ...fr(BODY, rows || {}), ...LEGS[legs]];
const ARMS = {
  reach: { 2: "..JJAAAAAAMM" },
  carry: { 2: "..JJAAJJO...", 3: "..JJJAAAAMM." },
  talkA: { 1: "..JJJAJJO...", 2: "..JJJAAAAMM.", 3: "..JJJJJJO..." },
  talkB: { 2: "..JJJAJJO...", 3: "..JJJAAJO...", 4: "..JJJJJAMM.." },
  pocket: { 3: "..JJAAJJO..." },
};
const BACK = ["....HHHH....", "...HHHHHH...", "..HHHHHHHH..", "...IIIIII...", "...IIIIII...", "....IIII....", "...CCCCCC...",
  "..JJJCCJJJ..", ".AJJJJJJJJA.", ".AJJJJJJJJA.", ".AJJJJJJJJA.", ".MJJJJJJJJM.", "..JJJJJJJJ..", "...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const HALF = fr(BACK, { 3: "...IIIIIss..", 4: "...IIIIssk..", 5: "....IIIss...", 12: "..JJJJJJJO.." });
const PALMS = fr(HALF, { 8: "..AJJJJJJAAA", 9: "..AJJJJJJAMM", 10: "..AJJJJJJ.MM", 11: "..MJJJJJJ..." });
const RAISE = fr(side("stand"), { 0: "...HHHHH..MM", 1: "..HHHHHHH.MM", 2: "..HHHHHHHHAA", 3: "..IIssss..AA", 4: "..IIsssks.AA", 5: "...Issss.AA.", 6: "...CCCCCAA..", 7: "..JJJCCAA..." });
const HAT = fr(side("stand"), { 1: "..HHHHHHHMM.", 2: "..HHHHHHHAA.", 3: "..IIssss.AA.", 4: "..IIsssksAA.", 5: "...IssssAA..", 7: "..JJJCCAA..." });
const HHAT = fr(BACK, { 1: "...HHHHHHMM.", 2: "..HHHHHHHHAA", 3: "...IIIIII.AA", 4: "...IIIIII.AA", 5: "....IIII.AA.", 6: "...CCCCCCAA.", 8: ".AJJJJJJJJ..", 9: ".AJJJJJJJJ..", 10: ".AJJJJJJJJ..", 11: ".MJJJJJJJJ.." });
// bent over, both forearms out low: pushing a bundle
const PUSH = ["............", "............", ...HEAD.map((r) => `.${r.slice(0, 11)}`), "..JJJCCC....", "..JJJAAAAAMM", "..JJJAAAAAMM", "..JJJJJJ....", ...LEGS.c];
// both arms up and forward, laying something high
const LIFT = fr(side("stand"), { 4: "..IIsssks.MM", 5: "...Issss.AA.", 6: "...CCCCCAA..", 7: "..JJJCCAA..." });
const ADULT = [
  side("a"), side("b"), side("c"), side("d"), side("jump"), side("slip"),
  side("stand"), side("stand", ARMS.reach), side("a", ARMS.carry), side("c", ARMS.carry),
  BACK, HALF, PALMS, RAISE, side("stand", ARMS.talkA), side("stand", ARMS.talkB), side("stand", ARMS.pocket),
  side("kick"), HAT, HHAT, PUSH, LIFT,
];
// The child: the same frames, 10 x 13.
const childOf = (rows) => [0, 1, 3, 4, 5, 6, 7, 9, 10, 12, 13, 15, 16].map((y) => rows[y].slice(1, 11));
const CHILD = ADULT.map(childOf);
const F = { JUMP: 4, STAND: 6, REACH: 7, CARRY: 8, BACK: 10, HALF: 11, PALMS: 12, RAISE: 13, TALKA: 14, TALKB: 15, POCKET: 16, KICK: 17, HAT: 18, HHAT: 19, PUSH: 20, LIFT: 21 };
const PEOPLE = {
  builderA: { H: "a", I: "b", C: "y", J: "e", A: "m", L: "k", B: "k", M: "a" },
  builderB: { H: "r", I: "a", C: "w", J: "c", A: "b", L: "k", B: "k", M: "a" },
  speaker: { H: "k", I: "x", C: "d", J: "z", A: "a", L: "k", B: "k", M: "s" },
  v1: { H: "u", I: "a", C: "r", J: "x", A: "k", L: "k", B: "k", M: "s" },
  v2: { H: "d", I: "y", C: "g", J: "b", A: "a", L: "u", B: "k", M: "s" },
  v3: { H: "e", I: "b", C: "y", J: "u", A: "z", L: "k", B: "a", M: "s" },
  v4: { H: "w", I: "a", C: "u", J: "d", A: "a", L: "k", B: "k", M: "s" },
  child: { H: "r", I: "y", C: "w", J: "y", A: "c", L: "u", B: "a", M: "s" },
};
const gridOf = (who) => (who === "child" ? CHILD : ADULT);
const coatRows = (who, open) => tint(gridOf(who), { ...PEOPLE[who], O: open ? "w" : PEOPLE[who].J });

// A villager with a torch, drawn into the figure: the arm out at shoulder
// height, a fist closed round the stick, the flame over it. The same frames as
// ADULT, 24 x 20 with the body's foot in the middle; F.REACH holds it low and
// forward, to the foot of the heap.
const TOX = 6, TOY = 3;
const padded = (rows) => [...blank(24, TOY), ...rows.map((r) => ".".repeat(TOX) + r + ".".repeat(24 - TOX - r.length))];
const PADDED = ADULT.map(padded);
const HOLDS = { [F.RAISE]: F.STAND, [F.HAT]: F.STAND, [F.HHAT]: F.HALF, [F.POCKET]: F.STAND, [F.REACH]: F.STAND };
function torchFrame(i) {
  const at = HOLDS[i] != null ? HOLDS[i] : i, g = padded(ADULT[at]).map((r) => r.split(""));
  const [P, H, V] = pen(g), X = (c) => c + TOX, Y = (r) => r + TOY, back = at === F.BACK || at === F.HALF || at === F.PALMS;
  // the arm it has goes
  for (let r = 8; r <= 12; r++) {
    if (back) { for (const c of [10, 11]) P(X(c), Y(r), "."); continue; }
    for (let c = 2; c < 12; c++) if ("AM".includes(g[Y(r)][X(c)])) P(X(c), Y(r), "J");
  }
  const flame = (c, r) => { P(X(c), Y(r), "E"); H(X(c - 1), X(c + 1), Y(r + 1), "E"); H(X(c - 1), X(c + 1), Y(r + 2), "E"); P(X(c), Y(r + 1), "F"); P(X(c), Y(r + 2), "F"); P(X(c), Y(r + 3), "E"); };
  if (i === F.REACH) {
    H(X(5), X(6), Y(9), "A"); H(X(6), X(8), Y(10), "A"); H(X(8), X(10), Y(11), "A");
    for (let k = 0; k < 7; k++) P(X(10 + k), Y(9 + k), "q");
    for (const [c, r] of [[11, 11], [12, 11], [11, 12], [12, 12]]) P(X(c), Y(r), "M");
    for (const [c, r, ch] of [[16, 13, "E"], [15, 14, "E"], [16, 14, "F"], [17, 14, "E"], [15, 15, "E"], [16, 15, "F"], [17, 15, "F"], [18, 15, "E"], [16, 16, "E"], [17, 16, "E"]]) P(X(c), Y(r), ch);
  } else {
    H(X(back ? 9 : 5), X(10), Y(8), "A"); H(X(back ? 9 : 6), X(10), Y(9), "A");
    V(X(12), Y(4), Y(11), "q");
    flame(12, 0);
    H(X(11), X(13), Y(8), "M"); H(X(11), X(12), Y(9), "M");
  }
  return g.map((r) => r.join(""));
}
const TORCHED = ADULT.map((_, i) => torchFrame(i));
const torchRows = (who, open) => tint(TORCHED, { ...PEOPLE[who], E: "E", F: "F", O: open ? "w" : PEOPLE[who].J });
// where its flame is in the actor's box (px)
const flameAt = (low) => (low ? [(TOX + 16.5) * 2 + 2, (TOY + 15) * 2 + 2] : [(TOX + 12.5) * 2 + 2, (TOY + 2) * 2 + 2]);

// Things.
const BUNDLE = ["..b....c.a.", ".abcab.acb.", "bacbacbcabc", "cbabcabacab", "abcacbacbca", ".bacabcab..", "..a...b...."];
// A dry fir's crown from its tip at (x, y): saw-edged tiers widening towards
// the trunk, dir the way from tip to trunk, rise px of climb per column.
function crown(g, x, y, dir, len, fat, rise = 0) {
  for (let i = 0; i <= len; i++) {
    const tier = i % 4, half = Math.max(0, Math.round((i * fat) / len) - (tier === 0 ? 2 : tier === 1 ? 1 : 0));
    const cx = x + dir * i, cy = y - Math.round(i * rise);
    for (let d = -half; d <= half; d++) px(g, cx, cy + d, Math.abs(d) === half && half > 0 ? "T" : tier === 3 && d < 0 ? "q" : "t");
    px(g, cx, cy, "a");
  }
  for (let i = len + 1; i <= len + 5; i++) { px(g, x + dir * i, y - Math.round(i * rise), "a"); px(g, x + dir * i, y - Math.round(i * rise) + 1, "c"); }
}
function firRows() {
  // lying, the tip to the left and the bare trunk to the right: 22 x 11
  const g = grid(22, 11);
  crown(g, 0, 5, 1, 16, 5);
  return out(g);
}
const FIR = firRows();
const MARK = ["....y", "y..y.", ".....", "yy...", ".....", "y..y.", "....y"], MARK2 = ["...y.", "y.y..", ".....", "yyy..", ".....", "y.y..", "...y."];
const WIDE = ["......yy", "..y..yy.", "..y.y...", "........", "..yyyyyy", "........", "..y.y...", "..y..yy.", "......yy"];
const STICK = ["a........", ".a.......", "..a......", "...a.....", "....a....", ".....a...", "......a..", ".......a."];
const CONE = [".a.", "aka", "kak", "aka", ".k."];
const TWIG = ["q....q...", ".qq.q....", "...qqqqqq", "....c...."];
const GULL = [
  ["......ww..", ".....wwwky", "..wwwwww..", "xGGGGGww..", "..wwwww...", "....y.y..."],
  ["......ww..", ".....wwwky", "..wwwwww..", "xGGGGGww..", "..wwwww...", "...y...y.."],
];
const SPARK = [["FF", "FE"], ["EE", "ER"]];
// pale steam over a wet fire
const STEAM = ["....jjj.....", "..jjjjjjj...", ".jjjjjjjjjj.", "jjjjjjjjjjjj", ".jjjjjjjjj..", "...jjj.jj..."];

// The heap, drawn from one seed: a broad mound of brushwood, brown firs in
// it, nothing on top. 88 x 58, the foot on the last row, centred on 44.
const PW = 88, PH = 58, PC = 44, GY = PH - 1;
const seeded = (s) => () => ((s = (s * 48271) % 2147483647) / 2147483647);
// firs: where each lies, [px in art from the middle to its centre, its foot
// above the ground], on the builders' flank (the right one; the heap is
// mirrored when they come from the left)
const FIRS = [[13, 0], [9, 10]];
const HEAPS = [{ w: 30, h: 6, firs: 0 }, { w: 44, h: 15, firs: 0 }, { w: 52, h: 25, firs: 1 }, { w: 56, h: 36, firs: 2 }];
function twigs(g, w, h, seed, dark) {
  const rnd = seeded(seed), half = w / 2;
  const top = (x) => h * (1 - Math.pow(Math.abs(x - PC) / half, 2.2));
  for (let x = Math.ceil(PC - half); x <= PC + half; x++) {
    const t = Math.round(top(x) - rnd() * 2);
    for (let y = 0; y <= t; y++) {
      const v = (x * 7 + y * 5 + Math.floor(rnd() * 3)) % 7;
      px(g, x, GY - y, v < 3 ? "a" : v < 5 ? (dark ? "a" : "b") : v === 5 ? (dark ? "." : "k") : dark ? "b" : "c");
    }
  }
  for (let i = 0; i < w * 1.3; i++) {
    const x = PC - half + rnd() * w, y = rnd() * Math.max(2, top(x)), len = 3 + rnd() * 6, d = rnd() < 0.5 ? -1 : 1;
    const x1 = Math.max(PC - half - 1, Math.min(PC + half + 1, x + d * len)), y1 = Math.min(h + 1, y + rnd() * 3);
    line(g, Math.round(x), GY - Math.round(y), Math.round(x1), GY - Math.round(y1), i % 3 ? (dark ? "a" : "b") : dark ? "b" : "q");
  }
}
// The carried fir, stamped where it was laid: its tip outwards, outlined.
function firIn(g, [dx, up]) {
  const rows = mirror(FIR), x0 = PC + dx - 11, y0 = GY - up - rows.length + 1;
  const each = (fn) => rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") fn(x0 + x, y0 + y, ch); }));
  each((x, y) => [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([a, b]) => px(g, x + a, y + b, "k")));
  each((x, y, ch) => px(g, x, y, ch));
}
function heapGrid(stage) {
  const g = grid(PW, PH), s = HEAPS[stage];
  twigs(g, s.w, s.h, 11 + stage);
  for (const fir of FIRS.slice(0, s.firs)) firIn(g, fir);
  return g;
}
const heapRows = (stage) => out(heapGrid(stage));
const capped = (rows, ch, every) => {
  const g = rows.map((r) => r.split(""));
  for (let y = 1; y < PH; y++) for (let x = 0; x < PW; x++) if (rows[y][x] !== "." && rows[y - 1][x] === "." && (x % every === 0 || every === 1)) { g[y][x] = ch; if (every === 1 && y + 1 < PH && x % 3 === 0) g[y + 1][x] = ch; }
  return g.map((r) => r.join(""));
};
// snow lies thick on the upper half of every column; brown shows below
const snowed = (rows) => {
  const g = rows.map((r) => r.split(""));
  for (let x = 0; x < PW; x++) {
    const top = rows.findIndex((r) => r[x] !== ".");
    if (top < 0) continue;
    const deep = Math.round((PH - top) * 0.55) + (x % 5 < 2 ? 3 : x % 3);
    for (let y = top; y < Math.min(PH, top + deep); y++) if (g[y][x] !== "." && (y < top + 3 || (x * 3 + y * 5) % 11 > 1)) g[y][x] = (x + y * 2) % 9 === 0 ? "g" : "n";
  }
  return g.map((r) => r.join(""));
};
function tongue(g, cx, base, height, width, lean, sway) {
  for (let j = 0; j < height; j++) {
    const t = j / Math.max(1, height - 1), half = Math.round((width / 2) * Math.pow(1 - t, 0.75));
    const mid = Math.round(cx + lean * Math.pow((j + GY - base) / 52, 1.5) + (t > 0.5 ? sway * Math.round(Math.sin(j / 4)) : 0)), y = base - j;
    for (let dx = -half; dx <= half; dx++) {
      const x = mid + dx;
      if (y < 0 || y >= PH || x < 0 || x >= PW) continue;
      const rim = half - Math.abs(dx), ch = rim === 0 || j >= height - 3 ? "R" : rim <= 4 || t > 0.4 ? "E" : "F", old = g[y][x];
      if (old === "F" || (old === "E" && ch === "R")) continue;
      g[y][x] = ch;
    }
  }
}
const TONGUES = [[0, 0, 57, 22], [-13, 1, 40, 16], [13, 1, 43, 16], [-22, 0, 24, 11], [22, 0, 26, 11], [-6, 6, 44, 10], [8, 8, 40, 10]];
// size 0..1 of the whole fire; lean in art px at the tip
function fireRows(size, lean = 0, sway = 0) {
  const g = grid(PW, PH), body = heapGrid(3);
  for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) g[y][x] = body[y][x];
  for (const [dx, up, h, w] of TONGUES) tongue(g, PC + Math.round(dx * (0.35 + 0.65 * size)), GY - up, Math.max(4, Math.round(h * size)), Math.max(4, Math.round(w * (0.45 + 0.55 * size))), lean * size, sway);
  // branches in front of the flames, black against them
  const rnd = seeded(31);
  for (let i = 0; i < 46; i++) {
    const up = Math.pow(rnd(), 1.7) * 22, half = 27 * (1 - up / 40), x = PC - half + rnd() * half * 2, d = rnd() < 0.5 ? -1 : 1, len = 3 + rnd() * 7;
    line(g, Math.round(x), GY - Math.round(up), Math.round(x + d * len * 0.8), GY - Math.round(up + len * 0.5), i % 3 ? "a" : "b");
  }
  for (let x = PC - 27; x <= PC + 27; x++) for (let y = 0; y < 3; y++) if ((x * 5 + y * 3) % 8) px(g, x, GY - y, (x + y) % 4 ? "a" : "b");
  return out(g);
}
function embersRows(shift) {
  const g = grid(PW, PH), rnd = seeded(5);
  twigs(g, 48, 9, 21, true);
  for (let y = GY - 8; y <= GY; y++) for (let x = 20; x < 68; x++) if (g[y][x] !== "." && rnd() < 0.42) g[y][x] = (x + y + shift) % 9 === 0 ? "F" : rnd() < 0.5 ? "R" : "E";
  return out(g);
}
// burning down: less and less flame over the red heap, never whole again
function sinkRows(size, sway) {
  const g = embersRows(sway * 3).map((r) => r.split(""));
  const flames = grid(PW, PH);
  for (const [dx, up, h, w] of TONGUES) tongue(flames, PC + Math.round(dx * 0.8), GY - up, Math.max(4, Math.round(h * size)), Math.max(4, Math.round(w * size)), 0, sway);
  for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) if (flames[y][x] !== ".") g[y][x] = flames[y][x];
  return g.map((r) => r.join(""));
}
function ashRows(snow) {
  const g = grid(PW, PH);
  for (let x = PC - 27; x <= PC + 27; x++) {
    const t = Math.round(4 * (1 - Math.pow(Math.abs(x - PC) / 28, 2)));
    for (let y = 0; y <= t; y++) px(g, x, GY - y, (x * 5 + y * 3) % 7 < 2 ? "x" : (x + y * 4) % 11 === 0 ? "k" : "G");
  }
  for (const [x, y] of [[30, 2], [39, 4], [52, 3], [57, 1]]) line(g, x, GY - y, x + 4, GY - y - 1, "a");
  if (snow) for (let x = PC - 22; x <= PC + 22; x += 3) px(g, x, GY - 3, "n");
  return out(g);
}
const LEAN = 14;
const PILE_NAMES = ["s0", "s1", "s2", "s3", "s0n", "s1n", "s2n", "s3n", "s0f", "s1f", "s2f", "s3f", "small", "small1", "grow1", "grow1b", "grow2", "grow2b", "full", "fullb", "embers", "embersb", "ash", "ashn", "sink1", "sink1b", "sink2", "sink2b"];
function pileFrames(lean) {
  const bare = [0, 1, 2, 3].map(heapRows);
  const fire = (size) => [fireRows(size, lean, 0), fireRows(size, lean, 1)];
  return [...bare, ...bare.map(snowed), ...bare.map((r) => capped(r, "g", 2)),
    ...fire(0.2), ...fire(0.45), ...fire(0.72), ...fire(1), embersRows(0), embersRows(3), ashRows(false), ashRows(true),
    ...[0.62, 0.32].flatMap((size) => [sinkRows(size, 0), sinkRows(size, 1)])];
}
const STATES = Object.fromEntries(PILE_NAMES.map((n, i) => [n, i]));
Object.assign(STATES, { small: [12, 2], grow1: [14, 2], grow2: [16, 2], full: [18, 2], embers: [20, 2], sink1: [24, 2], sink2: [26, 2] });
for (const n of ["small1", "grow1b", "grow2b", "fullb", "embersb", "sink1b", "sink2b"]) delete STATES[n];

// The supper: six at a long table, coats on the chair backs, plates of kale.
const TW = 100, TH = 34;
function diner(g, x, y, who, face) {
  const c = PEOPLE[who], [P, H] = pen(g);
  H(x + 2, x + 8, y, c.I); H(x + 1, x + 9, y + 1, c.I);
  for (let r = 2; r <= 6; r++) H(x + 2, x + 8, y + r, "s");
  P(x + 1, y + 2, c.I); P(x + 9, y + 2, c.I);
  P(x + 4 + face, y + 4, "k"); P(x + 6 + face, y + 4, "k");
  H(x + 4, x + 6, y + 7, "s");
  for (let r = 8; r <= 14; r++) H(x + (r === 8 ? 2 : 1), x + (r === 8 ? 8 : 9), y + r, c.J);
  P(x + 4, y + 8, c.C); P(x + 5, y + 8, c.C); P(x + 6, y + 8, c.C);
}
// A chair with a coat hung over its back: the collar on top, one sleeve down
// the outer side (out: -1 left, 1 right). COATS: [x, out, cloth, collar], none
// in the colour of the one who sits there.
const COATS = [[2, -1, "m", "M"], [88, 1, "R", "q"]];
function chair(g, [x, out, coat, collar]) {
  const [P, H, V] = pen(g);
  V(x, 9, 33, "b"); V(x + 9, 9, 33, "b"); H(x, x + 9, 25, "c"); H(x, x + 9, 26, "c");
  H(x + 2, x + 7, 9, coat);
  for (let y = 10; y <= 22; y++) H(x + 1, x + 8, y, coat);
  H(x + 1, x + 8, 22, "k");
  // two collar points standing over the back, a dark notch between
  H(x + 2, x + 3, 7, collar); H(x + 6, x + 7, 7, collar); H(x + 2, x + 4, 8, collar); H(x + 5, x + 7, 8, collar);
  H(x + 3, x + 4, 9, collar); H(x + 5, x + 6, 9, collar); V(x + 4, 10, 21, "k");
  // the sleeve, out past the chair, its cuff well below the coat's hem
  const edge = out < 0 ? x : x + 9, at = (i, y, ch) => P(edge + out * i, y, ch);
  for (let y = 11; y <= 29; y++) { const lean = y < 13 ? 0 : 1; at(lean, y, coat); at(lean + 1, y, y < 13 ? "." : coat); }
  for (let y = 12; y <= 24; y++) at(0, y, "k");
  for (const y of [28, 29]) { at(1, y, collar); at(2, y, collar); }
}
// The bowl goes from hand to hand: frame 2k diner k holds it in both hands,
// frame 2k + 1 he and his neighbour do, one hand each.
const DINERS = [["v1", 12, 7, 1], ["v2", 27, 6, 0], ["speaker", 42, 6, 0], ["v3", 57, 6, 0], ["child", 66, 8, -1], ["v4", 78, 7, -1]];
const BOWL = ["..mMmMm..", ".MmMmMmM.", "ggggggggg", "PPPPPPPPP", ".PPPPPPP.", "..uuuuu.."];
const bowlX = (f) => { const k = f >> 1; return f % 2 ? Math.round((DINERS[k][1] + DINERS[k + 1][1]) / 2) + 1 : DINERS[k][1] + 1; };
function tableRows(f) {
  const g = grid(TW, TH), [P, H, V] = pen(g);
  for (const c of COATS) chair(g, c);
  for (const [who, x, y, face] of DINERS) diner(g, x, y, who, face);
  H(9, 90, 21, "z"); H(9, 90, 22, "z"); for (let y = 23; y <= 25; y++) H(9, 90, y, "u");
  V(13, 26, 33, "b"); V(86, 26, 33, "b"); V(50, 26, 33, "b");
  for (const x of [13, 27, 41, 55, 69, 79]) { H(x, x + 9, 21, "P"); H(x + 1, x + 8, 22, "g"); H(x + 1, x + 8, 20, "m"); H(x + 2, x + 7, 19, "M"); P(x + 3, 20, "M"); P(x + 6, 19, "m"); }
  // the bowl, held clear of the faces
  const k = f >> 1, x = bowlX(f);
  BOWL.forEach((r, y) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, 15 + y, ch); }));
  const arm = (i, shoulder, hand) => {
    const [who, at, y] = DINERS[i], c = PEOPLE[who].J;
    line(g, at + shoulder, y + 9, hand, 17, c); line(g, at + shoulder, y + 10, hand, 18, c);
    H(hand - (shoulder > 5 ? 0 : 1), hand + (shoulder > 5 ? 1 : 0), 17, "s"); H(hand - (shoulder > 5 ? 0 : 1), hand + (shoulder > 5 ? 1 : 0), 18, "s");
  };
  if (f % 2) { arm(k, 9, x - 1); arm(k + 1, 1, x + 9); }
  else { arm(k, 1, x - 1); arm(k, 9, x + 9); }
  return out(g);
}
const TABLES = Array.from({ length: DINERS.length * 2 - 1 }, (_, f) => tableRows(f));

const BK = (frames, o = {}) => ({ frames, pal: BK_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((w) => [[w, BK(coatRows(w, false))], [`${w}Open`, BK(coatRows(w, true))]])),
  ...Object.fromEntries(["v1", "v2", "v3", "v4"].flatMap((w) => [[`${w}T`, BK(torchRows(w, false))], [`${w}TOpen`, BK(torchRows(w, true))]])),
  ...Object.fromEntries([["adult", ADULT], ["child", CHILD], ["adultT", PADDED]].flatMap(([k, rows]) => [[`${k}Snow`, BK(snowTop(rows, { rel: true }), { ring: false })], [`${k}Shades`, BK(shadesOn(rows, shadesAt([], true)), { ring: false })]])),
  pile: BK(pileFrames(0)), pileL: BK(pileFrames(-LEAN)), pileR: BK(pileFrames(LEAN)),
  bundle: BK([BUNDLE]), fir: BK([FIR]), steam: BK([STEAM], { ring: false, scale: 3 }), mark: BK([MARK]), mark2: BK([MARK2]), wide: BK([WIDE]),
  stick: BK([STICK]), cone: BK([CONE]), twig: BK([TWIG]), gull: BK(GULL), spark: BK(SPARK, { scale: 2, ring: false }),
  table: BK(TABLES),
};
const sprites = lazyArt(ART);

// ---- pure story choices
// lead cells: small hours, dawn, morning, afternoon, dusk, night
const LEAD = ["shore", "brush", "firs", "ready", "check", "shore"];
const DAYS = ["shore", "look", "look", "gather", "torches", "fire"];
const AFTER = ["ash", "ash", "free-morning", "ash", "ash", "shore"];
function planOf(ctx, st = {}) {
  st = st || {};
  const c = cell(ctx);
  if (ctx.part === "lead") {
    const scene = LEAD[c], built = st.built || 0;
    if (c >= 1 && c <= 3) {
      const stage = Math.max(c - 1, built);
      return { scene, stage, grow: stage < c ? stage + 1 : null, pile: `s${stage}` };
    }
    const stage = c === 0 ? built : 3;
    return { scene, stage, grow: null, pile: `s${stage}` };
  }
  if (ctx.part === "after") return { scene: AFTER[c], stage: 0, grow: null, pile: "ash" };
  if (c === 5 && st.lit) return { scene: (st.turn || 0) % 2 ? "kale" : "embers", stage: 3, grow: null, pile: "embers" };
  return { scene: DAYS[c], stage: 3, grow: null, pile: st.lit && c === 5 ? "embers" : "s3" };
}
// what a phase plays, in order (with a memory: the one scene due now)
function sceneOf(ctx, st) {
  if (st) return planOf(ctx, st).scene;
  return ctx.part === "day" && cell(ctx) === 5 ? ["fire", "embers", "kale"] : planOf(ctx).scene;
}
function weatherOf(ctx) {
  const t = ctx.temperature, wind = windOf(ctx), storm = ctx.family === "storm" || ctx.family === "exceptional";
  const mild = typeof t === "number" && t >= 15;
  return {
    mild, storm, snow: ctx.family === "snow", fog: ctx.family === "fog", rain: ctx.family === "rain" || ctx.family === "storm",
    cold: ctx.band === "freezing" || ctx.band === "cold", frost: ctx.band === "freezing" && ctx.family !== "snow",
    windy: wind >= 2, gap: storm ? 20 : 26, back: mild ? 14 : 0,
  };
}
// frames with fire in them
const burning = (f) => (f >= 12 && f <= 21) || f >= 24;
// the frame the pile shows for a plan's state in this weather
const pileState = (pile, w) => (pile === "ash" ? (w.snow ? "ashn" : "ash") : /^s\d$/.test(pile) ? pile + (w.snow ? "n" : w.frost ? "f" : "") : pile);
// Where the people stand, as distances from the heap's edge on their side:
// room is the px from that edge to the card's end. narrow: two villagers and
// the speaker.
function spotsOf(room, w, narrow) {
  // in the mild everybody stands one step farther from the fire
  const speaker = (narrow ? 12 : 38) + w.back, child = narrow ? null : speaker + 25, first = narrow ? speaker + 26 : speaker + 49;
  let gap = narrow ? 22 : w.gap;
  if (!narrow && w.back && first + 3 * gap + 8 > room) gap = Math.max(17, Math.floor((room - first - 8) / 3));
  const n = narrow ? 2 : Math.max(1, Math.min(4, 1 + Math.floor((room - first - 8) / gap)));
  return { speaker, child: child != null && child < room - 8 ? child : null, villagers: Array.from({ length: n }, (_, i) => Math.min(room - 4, first + i * gap)) };
}

// ---- the pile and the sea
const SPRITE_W = (PW + 2) * 2, SPRITE_H = (PH + 2) * 2;
const SEA = (card, box, ctx) => {
  const night = ctx.phase === "night" || ctx.phase === "dusk", fog = ctx.family === "fog";
  const left = Math.round(card.left - box.x) + 6, width = Math.round(card.width) - 12, foot = box.h - 3;
  const sea = fog ? "#6d7885" : night ? "#14223b" : "#27435f", snow = ctx.family === "snow", sand = snow ? (night ? "#cfd8e8" : "#eef2f7") : fog ? "#7d786d" : night ? "#3d362b" : "#6f6149";
  // in snow the sand shows a little higher, and the surf stands clear of it
  const edge = snow ? 11 : 13;
  const surf = fog ? "" : `<div data-k="surf" style="position:absolute;left:0;top:${edge - (snow ? 4 : 3)}px;width:calc(100% + 32px);height:3px;background:repeating-linear-gradient(90deg,${night ? "#aebfd6" : "#e6eef4"} 0 20px,transparent 20px 24px,${night ? "#7e90ab" : "#bcd0dd"} 24px 29px,transparent 29px 32px)"></div>`;
  return `<div data-k="sea" style="position:absolute;left:${left}px;top:${foot - 18}px;width:${width}px;height:18px;overflow:hidden;border-radius:6px;background:linear-gradient(${sea} 0 ${edge}px,${sand} ${edge}px 18px)">${surf}</div>`;
};
// In snow the fire melts a bare patch: from under the heap's foot it spreads
// to half as wide again as the heap, and stays.
const PATCH_MS = 5000;
function patch(run, box) {
  const b = box.data, s = b.scale, wrap = box.el.querySelector(".ember-w");
  if (box.el.querySelector('[data-k="ring"]')) return;
  wrap.insertAdjacentHTML("beforebegin", `<div data-k="ring" style="position:absolute;left:${Math.round(box.w / 2 - 86 * s)}px;top:${box.h - 10}px;width:${Math.round(172 * s)}px;height:9px;border-radius:40% / 50%;background:#46311f"></div>`);
  const since = performance.now() - b.ringAt;
  if (since < PATCH_MS) run.fx(box.el.querySelector('[data-k="ring"]'), [{ transform: "scaleX(.6)" }, { transform: "scaleX(1)" }], { duration: PATCH_MS, delay: -since, fill: "both" });
}
const SOFT_MS = 6000;
// in fog a large soft round glow, the flames pale and blurred inside it
function fogFire(run, box) {
  const wrap = box.el.querySelector(".ember-w"), glow = box.el.querySelector('[data-k="fog"]');
  const soft = "blur(2.5px) saturate(.75) brightness(1.15)";
  wrap.style.filter = soft;
  glow.style.opacity = "1";
  // both grow with the fire: the heap stays solid and turns soft as the flames climb; a redraw goes on from there
  const since = performance.now() - (box.data.fogAt ?? -Infinity), o = { duration: SOFT_MS, delay: -since, fill: "both" };
  if (!(since < SOFT_MS)) return;
  run.fx(glow, [{ opacity: 0 }, { opacity: 1 }], o);
  run.fx(wrap, [{ filter: "blur(0px) saturate(1) brightness(1)" }, { filter: soft }], { ...o, easing: "ease-in" });
}
// The pile to a state: the new picture comes up over the old one, which stays
// solid until it is covered, so nothing shows through the heap.
async function setPile(run, d, state, ms) {
  while (d.ember && d.ember.fading) await d.ember.fading;
  const box = firstBox(d), old = box && box.el.querySelector(".ember-f");
  const done = emberSet(run, d, state, ms);
  // nothing new over it (the same state): leave it be
  if (old && old.isConnected && old.parentNode.querySelectorAll(".ember-f").length > 1) run.fx(old, [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: ms, fill: "forwards" });
  return done;
}
function dressPile(run, box) {
  const ctx = run.ctx(), w = weatherOf(ctx), b = box.data;
  box.el.insertAdjacentHTML("afterbegin", SEA(box.card, box, ctx));
  const surf = box.el.querySelector('[data-k="surf"]');
  if (surf) run.fx(surf, [{ transform: "translateX(0)" }, { transform: "translateX(-32px)" }], { duration: 5200, iterations: Infinity });
  const wrap = box.el.querySelector(".ember-w"), glow = box.el.querySelector(".ember-g .glow");
  if (glow) { glow.style.animation = "none"; glow.style.opacity = "0.82"; }
  // the builders' flank is drawn on the right; from the left it is mirrored
  if (sideOf(box) < 0) wrap.style.transform = `scale(${-b.scale}, ${b.scale})`;
  if (w.fog) {
    const gw = Math.round(250 * b.scale);
    wrap.insertAdjacentHTML("beforebegin", `<div data-k="fog" style="position:absolute;left:${Math.round((box.w - gw) / 2)}px;top:0;width:${gw}px;height:${box.h}px;border-radius:50%;opacity:0;background:radial-gradient(closest-side,rgba(255,196,110,.95),rgba(255,170,85,.75) 45%,rgba(255,160,75,.35) 72%,rgba(255,160,75,0))"></div>`);
    if (burning(b.f)) fogFire(run, box);
  }
  if (w.snow && b.ringAt != null) patch(run, box);
}
function pickPile(run, D) {
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= 170), kept = all.find((c) => c.el === D.el);
  if (kept) return kept;
  const own = ownCard(run), upper = upperCards(all, 170);
  const card = pickCard(upper.filter((c) => c.width >= 240), 240, { room: 120, own }) || pickCard(upper, 170, { room: 100, own })
    || blankFirst(all.slice().sort((p, q) => q.room - p.room), { w: 140, up: 110 })[0] || null;
  if (card) D.el = card.el;
  return card;
}
// the side of the card the people stand on (the wider one): 1 right, -1 left
const sideOf = (box) => (box.x + box.w / 2 < box.card.left + box.card.width / 2 ? 1 : -1);
function layPile(X) {
  const { run, p, D, S, W, ctx } = X, card = pickPile(run, D);
  if (!card) return false;
  const narrow = card.width < 240, scale = Math.min(narrow ? 0.6 : 1, Math.max(0.6, ((card.room || 120) - 6) / 116));
  const state = pileState(p.pile, weatherOf(ctx));
  let d = propLive(run.bkPile);
  if (!d) {
    const w = weatherOf(ctx), sp = () => S.pile;
    // the flames lean away from the people (mirrored with the heap)
    const sheet = w.windy ? S.pileL : sp();
    d = run.bkPile = emberFire(run, card, {
      id: "biike", sprite: sheet, frames: STATES, lit: burning, state, at: narrow ? 0.08 : 0.33, w: Math.round(124 * scale), scale, step: 800,
      glow: 96, glowMax: 96, glowAt: [SPRITE_W / 2, SPRITE_H - 36], smokeAt: [SPRITE_W / 2, 14],
      smoke: false, grow: fadeIn, leave: (g) => fadeOut(g, 1200), drawn: (box) => dressPile(run, box),
    });
    d.slide = false;
    // lit earlier in the date: the patch is there already
    if (D.st.lit) d.data.ringAt = -PATCH_MS;
    DECOR.redraw(d);
  } else if (p.scene === "embers" && d.data.f >= STATES.full[0] && d.data.f < STATES.embers[0]) W.sink = true; // the scene lets it burn down
  else setPile(run, d, state, 1800);
  const box = firstBox(d);
  if (!box) return false;
  const s = sideOf(box), cx = box.x + box.w / 2, edge = cx + s * 56 * scale;
  const end = s > 0 ? card.left + card.width - 14 : card.left + 14, far = s > 0 ? card.left + 14 : card.left + card.width - 14;
  W.g = { card: box.card, box, d, s, cx, edge, scale, room: Math.abs(end - edge), narrow: card.width < 240, L: { c: box.card, x0: end, x1: far, y: box.card.top - (box.card.cap ? 2 : 0) } };
  return true;
}
// slow sparks over a burning or glowing heap, for ms; low: from the embers
async function sparks(X, ms, low = false) {
  const { run, ctx, S } = X, g = X.W.g, dx = windOf(ctx) >= 2 ? -g.s * 26 : 0, end = performance.now() + ms;
  const wet = ctx.family === "rain" || ctx.family === "storm" || ctx.family === "snow";
  while (!run.dead && performance.now() < end) {
    if (DECOR.state === "shown" && !g.d.dead) {
      // pale steam above the fire in rain and snow
      if (wet) rise(run, g.d.g, S.steam, g.cx + (Math.random() - 0.5) * 50 * g.scale, g.L.y - (low ? 22 : 96 * g.scale) - Math.random() * 14, { up: 26, dx: dx + (Math.random() - 0.5) * 20, ms: 2800, op: 0.85, clear: true });
      const x = g.cx + (Math.random() - 0.5) * 60 * g.scale, y = g.L.y - (low ? 14 : 70 * g.scale) - Math.random() * 12;
      rise(run, g.d.g, S.spark, x, y, { up: 34, dx: dx + (Math.random() - 0.5) * 14, ms: 2800, frame: Math.random() < 0.5 ? 0 : 1, clear: true });
    }
    if (!(await run.sleep(low ? 900 : 420))) return false;
  }
  return !run.dead;
}

// ---- people
function person(X, C, who, o = {}) {
  const { run, ctx, S, look } = X, w = weatherOf(ctx), kid = who === "child";
  const t = o.torch ? "T" : "", strip = kid ? "child" : `adult${t}`;
  const a = C.actor(S[`${who}${t}${w.mild ? "Open" : ""}`], who === "child" ? "child" : who.startsWith("builder") ? "builder" : who === "speaker" ? "speaker" : "villager", {
    speed: (o.speed || 46) * (look.hurry ? LOOKS.HURRY : 1), cycle: 520 / (look.hurry ? LOOKS.HURRY : 1),
    dress: (el) => {
      // an umbrella is held behind the head, clear of the face
      LOOKS.dress(run, el, (o.busy || o.torch || w.storm) && look.acc === "umbrella" ? { ...look, acc: null } : look, {
        umbrella: o.umbrella || (kid ? [-12, -16] : [-14, -19]), strips: { snow: S[`${strip}Snow`], shades: S[`${strip}Shades`] },
      });
      // breath in the freezing cold, a shade darker than the toolkit's so it reads on a white card
      if (look.breath) follow(run, el, breather(run, [kid ? [6, 9] : o.torch ? [21, 15] : [9, 9]], { every: 1300, puff: { colour: "#a9bddc", n: 4, ms: 900 } }), 150);
      if (w.frost) run.wear(el, S[`${strip}Snow`], null, null, "frost");
    },
  });
  a.who2 = who;
  // not seen until it is put somewhere
  a.el.style.opacity = "0";
  if (o.torch) {
    const [x, y] = flameAt(false);
    a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(26, x, y, { opacity: 0.4, attrs: 'data-look="torch"' }));
  }
  return a;
}
// the torch's glow goes with its flame, held up or low to the heap
function moveGlow(a, low) {
  const g = a.el.fl.querySelector('[data-look="torch"]'), [x, y] = flameAt(low);
  g.style.left = `${x - 13}px`;
  g.style.top = `${y - 13}px`;
}
const hidden = (a) => { a.el.style.opacity = "0"; return a; };
const fadeActor = (C, a, from, to, ms = 700) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: from }, { ...C.at(a, a.x, a.y), opacity: to }], ms);
async function showUp(C, L, a, x, d, f = F.STAND) {
  C.place(a, x, L.y, d); C.pose(a, f, d);
  return $(fadeActor(C, a, 0, 1));
}
const walk = async (C, L, a, x) => $(C.walk(a, L, x));
const pose = (C, a, f, d = a.d) => C.pose(a, f, d);
// A part that starts now and is waited for later: when the scene stops in between, nobody is
// waiting yet, and the stop must not become an error of the page.
const begun = (p) => { p.catch(() => {}); return p; };
const vanish = (C, a) => $(fadeActor(C, a, 1, 0, 600));
async function goHome(C, L, a, x = L.x0) { await walk(C, L, a, x); return vanish(C, a); }
const wait = async (C, ms) => $(C.wait(ms));
const go = (X, script) => castPass(X.run, { side: -X.W.g.s, legs: [X.W.g.L] }, (C) => script(C, X.W.g.L, X.W.g));

// ---- the lead-up
// The builder carries the bundle to the flank, bends and pushes it in with
// both forearms: it slides behind the heap's edge until it is gone, and the
// heap grows over the place.
async function bringBundle(X, C, L) {
  const { run, S } = X, g = X.W.g, s = g.s, to = -s;
  const bundle = C.actor(S.bundle, "bundle", { n: 1 }), a = person(X, C, "builderA", { busy: true });
  bundle.el.style.opacity = "0";
  const flank = g.cx + s * HEAPS[X.p.stage].w * g.scale * 0.8, at = flank + s * 33;
  const move = (m, x, y, ms) => { const from = C.at(m, m.x, m.y); m.x = x; m.y = y; return C.move(m.el, [from, C.at(m, x, y)], ms); };
  const both = (x, off, y, ms) => $(Promise.all([move(a, x, L.y, ms), move(bundle, x - s * off, y, ms)]).then((r) => r.every(Boolean)));
  C.place(a, L.x0, L.y, to); C.place(bundle, L.x0 - s * 16, L.y - 8, to); C.pose(bundle, 0, to); C.pose(a, F.CARRY, to);
  await $(Promise.all([fadeActor(C, bundle, 0, 1), fadeActor(C, a, 0, 1)]).then((r) => r.every(Boolean)));
  C.pose(a, { from: F.CARRY, n: 2, ms: 420 }, to);
  await both(at, 16, L.y - 8, (Math.abs(L.x0 - at) / Math.max(46, Math.abs(L.x0 - at) / 2.4)) * 1000);
  pose(C, a, F.PUSH, to);
  await both(at, 20, L.y - 3, 500);
  await wait(C, 400);
  const ms = 2200, deep = bundle.w, clip = (n) => ({ clipPath: s > 0 ? `inset(0 0 0 ${n}px)` : `inset(0 ${n}px 0 0)` });
  const grown = grow(X);
  run.fx(bundle.el, [clip(0), clip(deep)], { duration: ms, fill: "forwards" });
  await both(at - s * deep, 20, L.y - 3, ms);
  bundle.el.style.opacity = "0";
  await grown;
  return a;
}
async function grow(X) {
  if (X.p.grow == null) return true;
  diaryMark(X.D, "built", X.p.grow);
  return setPile(X.run, X.W.g.d, pileState(`s${X.p.grow}`, weatherOf(X.ctx)), 1500);
}
const brush = (X) => go(X, async (C, L, g) => {
  const a = await bringBundle(X, C, L);
  pose(C, a, F.STAND, -g.s);
  await wait(C, 1500);
  await goHome(C, L, a);
});
// Where the fir number i lies on the heap as drawn: its centre x and foot.
function firSpot(X, i) {
  const g = X.W.g, [dx, up] = FIRS[i], r = firstBox(g.d).el.querySelector(".ember-w").getBoundingClientRect();
  return { x: (r.left + r.right) / 2 + g.s * dx * 2 * g.scale, y: r.bottom - up * 2 * g.scale - 2 };
}
// one builder drags the fir in by its trunk, the second takes its other end:
// they lift it together and lay it on the flank, where it stays
async function bringFir(X, C, L, i) {
  const { S, run } = X, g = X.W.g, a = person(X, C, "builderA", { busy: true, speed: 40 }), b = person(X, C, "builderB", { busy: true, speed: 52 });
  const fir = C.actor(S.fir, "fir", { speed: 40 }), s = g.s;
  fir.el.style.opacity = "0";
  const lead = g.edge + s * 12, GAP = 30, END = 28;
  // he walks backwards, the trunk in his hands, the crown dragging on the sand
  const from = L.x0 - s * (GAP + 6), ms = (Math.abs(from - lead) / a.speed) * 1000;
  C.place(a, from, L.y, s); C.place(fir, from + s * GAP, L.y, -s); pose(C, fir, 0, -s);
  await $(Promise.all([fadeActor(C, fir, 0, 1), fadeActor(C, a, 0, 1)]).then((r) => r.every(Boolean)));
  C.pose(a, { from: F.CARRY, n: 2, ms: 420 }, s);
  await $(Promise.all([
    C.move(a.el, [C.at(a, from, L.y), C.at(a, lead, L.y)], ms),
    C.move(fir.el, [C.at(fir, from + s * GAP, L.y), C.at(fir, lead + s * GAP, L.y)], ms),
  ]).then((r) => r.every(Boolean)));
  a.x = lead; fir.x = lead + s * GAP; a.y = fir.y = L.y;
  pose(C, a, F.CARRY, s);
  const tip = fir.x + s * END;
  await showUp(C, L, b, s > 0 ? Math.min(L.x0, tip + s * 30) : Math.max(L.x0, tip + s * 30), -s);
  await walk(C, L, b, tip);
  pose(C, b, F.CARRY, -s);
  b.x = tip; b.y = L.y;
  await wait(C, 700);
  const move = (m, x, y, t) => { const was = C.at(m, m.x, m.y); m.x = x; m.y = y; return C.move(m.el, [was, C.at(m, x, y)], t); };
  const all = (t, ...moves) => $(Promise.all(moves.map((m) => move(...m, t))).then((r) => r.every(Boolean)));
  // both lift it by its ends and carry it along the front of the heap
  await all(500, [fir, fir.x, L.y - 4]);
  await wait(C, 500);
  const spot = firSpot(X, i);
  if (g.scale < 1) {
    fir.el.sq.style.transformOrigin = "50% 100%";
    run.fx(fir.el.sq, [{ transform: "scale(1)" }, { transform: `scale(${g.scale})` }], { duration: 1500, fill: "forwards" });
  }
  await all(1500, [a, spot.x - s * GAP, L.y], [b, spot.x + s * END, L.y], [fir, spot.x, L.y - 4]);
  // and lay it on the flank
  if (i) { pose(C, a, F.LIFT, s); pose(C, b, F.LIFT, -s); }
  await all(900, [fir, spot.x, spot.y]);
  await wait(C, 400);
  await grow(X);
  await $(fadeActor(C, fir, 1, 0, 500));
  return { a, b };
}
const firs = (X) => go(X, async (C, L, g) => {
  const { a, b } = await bringFir(X, C, L, 0);
  pose(C, a, F.HALF, -g.s); pose(C, b, F.HALF, -g.s);
  await wait(C, 1200);
  await Promise.all([goHome(C, L, a), goHome(C, L, b)]);
});
// Walk to x1 behind the heap: what is inside the heap's outline is not seen.
async function behind(X, C, L, a, x1) {
  const g = X.W.g, half = 44 * g.scale, w = a.w, dir = Math.sign(x1 - a.x) || 1;
  const leg = async (to, edge, leaving) => {
    const x0 = a.x, far = Math.abs(to - x0) || 1, ms = (far / a.speed) * 1000;
    // the figure's front reaches the edge
    const t0 = Math.min(1, Math.max(0, (dir * (edge - x0) - w / 2) / far)), t1 = Math.min(1, t0 + w / far);
    const cut = (n, front) => ({ clipPath: (dir > 0) === front ? `inset(0 ${n}px 0 0)` : `inset(0 0 0 ${n}px)` });
    const kf = leaving
      ? [{ ...cut(w, false), offset: 0 }, { ...cut(w, false), offset: t0 }, { ...cut(0, false), offset: t1 }, { ...cut(0, false), offset: 1 }]
      : [{ ...cut(0, true), offset: 0 }, { ...cut(0, true), offset: t0 }, { ...cut(w, true), offset: t1 }, { ...cut(w, true), offset: 1 }];
    X.run.fx(a.el, kf, { duration: ms, fill: "forwards" });
    await walk(C, L, a, to);
    a.x = to;
  };
  await leg(g.cx, g.cx - dir * half, false);
  await leg(x1, g.cx + dir * half, true);
}
const ready = (X) => go(X, async (C, L, g) => {
  const { S } = X, s = g.s, { a, b } = await bringFir(X, C, L, 1);
  await Promise.all([walk(C, L, a, g.edge + s * 24), walk(C, L, b, g.edge + s * 56)]);
  pose(C, a, F.HALF, -s); pose(C, b, F.HALF, -s);
  await wait(C, 1400);
  // one walks round: along the front to the far side, pushes a branch in with
  // a boot there, and comes back behind the heap
  const round = g.cx - s * (56 * g.scale + 13);
  await walk(C, L, b, round);
  b.x = round; b.y = L.y;
  C.place(b, round, L.y, s);
  const twig = C.actor(S.twig, "twig");
  twig.el.style.opacity = "0";
  C.place(twig, round + s * 20, L.y, s); pose(C, twig, 0, s);
  await $(fadeActor(C, twig, 0, 1, 500));
  for (let i = 0; i < 3; i++) {
    pose(C, b, F.STAND, s);
    await wait(C, 450);
    pose(C, b, F.KICK, s);
    await $(C.move(twig.el, [C.at(twig, twig.x, L.y), C.at(twig, twig.x + s * 5, L.y)], 300));
    twig.x += s * 5;
    await wait(C, 800);
  }
  await $(fadeActor(C, twig, 1, 0, 500));
  pose(C, b, F.STAND, s);
  await wait(C, 500);
  await behind(X, C, L, b, g.edge + s * 30);
  await Promise.all([goHome(C, L, a), goHome(C, L, b)]);
});
const check = (X) => go(X, async (C, L, g) => {
  const a = person(X, C, "builderA", { speed: 52 });
  await showUp(C, L, a, L.x0, -g.s);
  await walk(C, L, a, g.edge + g.s * 16);
  pose(C, a, F.HALF, -g.s);
  await wait(C, 3200);
  await goHome(C, L, a);
});

// ---- the day
const look = (X) => go(X, async (C, L, g) => {
  const a = person(X, C, "v1", { speed: 44 });
  await showUp(C, L, a, L.x0, -g.s);
  await walk(C, L, a, g.edge + g.s * 14);
  pose(C, a, F.HALF, -g.s);
  await wait(C, 2200);
  pose(C, a, F.BACK);
  await wait(C, 2000);
  await goHome(C, L, a, L.x1);
});
const places = (X) => {
  const g = X.W.g, sp = spotsOf(g.room, weatherOf(X.ctx), g.narrow);
  return { sp, at: (off) => g.edge + g.s * off };
};
const gather = (X) => go(X, async (C, L, g) => {
  const w = weatherOf(X.ctx), { sp, at } = places(X), s = g.s;
  const who = ["v1", "v2", "v3", "v4"].slice(0, sp.villagers.length);
  const come = async (name, x, i) => {
    await wait(C, i * 1100);
    const a = person(X, C, name, { speed: 70 });
    await showUp(C, L, a, L.x0, -s);
    await walk(C, L, a, x);
    // hands in the coat pockets (in a storm one holds the hat)
    pose(C, a, w.storm && name !== "child" ? F.HAT : F.POCKET, -s);
    return a;
  };
  // the child first, to its own place; then the villagers one by one, each
  // stopping short of those who stand there already
  const first = sp.child != null ? 1 : 0;
  const kid = first ? begun(come("child", at(sp.child), 0)) : null;
  const all = begun(Promise.all(who.map((n, i) => come(n, at(sp.villagers[i]), i + first))));
  const c = kid && await kid;
  if (c) {
    // once round the heap: out in front, back behind it
    c.speed = 90;
    await walk(C, L, c, g.cx - s * (56 * g.scale + 12));
    await behind(X, C, L, c, at(sp.child));
    pose(C, c, F.POCKET, -s);
  }
  const M = await all;
  await wait(C, 3500);
  await Promise.all([...M, c].filter(Boolean).map((a) => vanish(C, a)));
});
const torches = (X) => go(X, async (C, L, g) => {
  const w = weatherOf(X.ctx), { sp, at } = places(X), s = g.s;
  const list = sp.villagers.map((off, i) => ({ who: `v${i + 1}`, x: at(off) }));
  if (sp.child != null) list.splice(1, 0, { who: "child", x: at(sp.child) });
  const M = [];
  await Promise.all(list.map(async (m, i) => {
    await wait(C, i * 900);
    const a = person(X, C, m.who, { torch: m.who !== "child", busy: true, speed: 55 });
    M.push(a);
    await showUp(C, L, a, L.x0, -s);
    await walk(C, L, a, m.x);
    pose(C, a, w.storm ? F.HAT : i % 2 ? F.BACK : F.HALF, -s);
  }));
  await wait(C, 4000);
  await Promise.all(M.map((a) => vanish(C, a)));
});

// the call's marks at a mouth, alternating, for ms
async function speak(X, C, a, ms, every = 450) {
  const { run, S } = X;
  let mark = null;
  for (let t = 0; t < ms; t += every) {
    const i = (t / every) % 2 | 0;
    pose(C, a, i ? F.TALKB : F.TALKA);
    if (mark) mark.remove();
    mark = run.wear(a.el, i ? S.mark2 : S.mark, a.w - 7, a.who2 === "child" ? -4 : -3, "mark");
    await wait(C, every);
  }
  if (mark) mark.remove();
  pose(C, a, F.STAND);
}
// where the two torch bearers stand to light, px from the heap's edge
const LIGHT = [-28, 8];
const fire = (X) => {
  const { run, D, S, ctx } = X, w = weatherOf(ctx);
  return go(X, async (C, L, g) => {
    const { sp, at } = places(X), s = g.s, to = -s, start = performance.now();
    const till = (ms) => wait(C, Math.max(0, start + ms - performance.now()));
    const V = sp.villagers.map((off, i) => person(X, C, `v${i + 1}`, { torch: i < 2, busy: i < 2 }));
    const talker = person(X, C, "speaker");
    // the child stands beside a torch: no umbrella there
    const kid = sp.child != null ? person(X, C, "child", { busy: true }) : null;
    const stand = (i) => (w.storm ? F.HHAT : i % 2 ? F.BACK : F.HALF);
    await $(Promise.all([
      ...V.map((a, i) => showUp(C, L, a, at(sp.villagers[i]), to, stand(i))),
      showUp(C, L, talker, at((sp.child != null ? sp.child : sp.speaker) + 16), to),
      kid ? showUp(C, L, kid, at(sp.child), s) : true,
    ]).then(() => true));
    // he steps forward and faces them
    await walk(C, L, talker, at(sp.speaker));
    pose(C, talker, F.STAND, s);
    await till(1500);
    await speak(X, C, talker, 3600);
    if (kid) {
      pose(C, kid, F.STAND, s);
      await speak(X, C, kid, 700);
      await wait(C, 200);
      await speak(X, C, kid, 700);
    }
    // the call: one arm up, one wide mark
    await till(7000);
    pose(C, talker, F.RAISE, s);
    const call = run.wear(talker.el, S.wide, talker.w - 8, -12, "call");
    // the two torches go side by side to the foot, the first a little in
    // front of the flank, both flames on the lowest branches
    const lighters = V.slice(0, 2), spots = [at(LIGHT[0]), at(LIGHT[1])];
    // out of their way: the speaker and the child step back from the heap
    const clear = Math.min(g.room - 4, Math.max(sp.speaker + 8, LIGHT[1] + 32));
    // the raised arm is seen before anyone passes in front of him
    await wait(C, 900);
    const stepBack = async () => {
      await Promise.all([walk(C, L, talker, at(clear)), kid ? walk(C, L, kid, at(clear + 24)) : true]);
      talker.x = at(clear);
      pose(C, talker, F.RAISE, s);
      if (kid) { kid.x = at(clear + 24); pose(C, kid, F.STAND, to); }
    };
    const back = begun(stepBack());
    await wait(C, 300);
    await Promise.all([back, ...lighters.map((a, i) => walk(C, L, a, spots[i]))]);
    for (const a of lighters) {
      pose(C, a, F.REACH, to);
      moveGlow(a, true);
    }
    await wait(C, 200);
    diaryMark(D, "lit");
    const d = g.d;
    if (w.rain) {
      // a first small flame that goes out, then a second that takes
      await setPile(run, d, "small", 500);
      await wait(C, 800);
      await setPile(run, d, pileState("s3", w), 700);
      await wait(C, 900);
    }
    const lit = setPile(run, d, "small", 700);
    if (w.fog && firstBox(d)) { firstBox(d).data.fogAt = performance.now(); fogFire(run, firstBox(d)); }
    await wait(C, 1200);
    call.remove();
    await wait(C, 700);
    pose(C, talker, F.STAND, to);
    await lit;
    // the torches stay in their hands; the others take their places again
    const home = async () => {
      await Promise.all([walk(C, L, talker, at(sp.speaker)), kid ? walk(C, L, kid, at(sp.child)) : true]);
      talker.x = at(sp.speaker);
      pose(C, talker, F.STAND, to);
      if (kid) kid.x = at(sp.child);
    };
    await Promise.all([home(), ...lighters.map(async (a, i) => {
      moveGlow(a, false);
      C.pose(a, -1, to);
      await $(C.move(a.el, [C.at(a, a.x, a.y), C.at(a, at(sp.villagers[i]), a.y)], 1000));
      a.x = at(sp.villagers[i]);
      pose(C, a, stand(i), to);
    })]);
    if (kid) pose(C, kid, F.HALF, to);
    const rising = sparks(X, 15000);
    if (w.snow) { d.data.ringAt = performance.now(); for (const b of d.boxes.values()) patch(run, b); }
    for (const state of ["grow1", "grow2", "full"]) await setPile(run, d, state, 1200);
    // everybody stands and looks; in the cold, palms held out
    await wait(C, 1200);
    if (w.cold) [...V.slice(2), talker, kid].filter(Boolean).forEach((a) => pose(C, a, F.PALMS, to));
    await wait(C, 8000);
    await Promise.all([...V, talker, kid].filter(Boolean).map((a) => vanish(C, a)));
    await rising;
  });
};
const embers = (X) => go(X, async (C, L, g) => {
  const { run } = X, { at } = places(X), s = g.s, w = weatherOf(X.ctx);
  const a = person(X, C, "v2"), b = person(X, C, "v4");
  await Promise.all([showUp(C, L, a, at(14), -s, w.cold ? F.PALMS : F.HALF), showUp(C, L, b, at(40), -s, w.storm ? F.HHAT : F.BACK)]);
  // the blaze sinks, step by step, to the red heap
  const sink = async () => {
    for (const state of ["sink1", "sink2", "embers"]) if (!(await setPile(run, g.d, state, 1800))) return;
  };
  await Promise.all([X.W.sink ? sink() : true, sparks(X, 9500, true)]);
  await Promise.all([vanish(C, a), vanish(C, b)]);
});

async function kale(X) {
  const { run, D, S } = X, g = X.W.g;
  const cards = DECOR.forDecor(run.owner).filter((c) => c.width >= 220 && (!g || c.el !== g.card.el) && c.room >= 70);
  const card = cards.find((c) => c.el === D.table) || pickCard(upperCards(cards, 220), 220, { room: 76, own: ownCard(run) }) || cards[0];
  if (!card) return embers(X);
  D.table = card.el;
  const sp = S.table;
  const d = run.decorate({
    id: "supper", zone: "centre-top", w: sp.w, h: sp.h, sink: 4, pick: onCardEl(card.el), grow: (b) => fadeIn(b, 900), leave: (gr) => fadeOut(gr, 800),
    data: { f: 0 },
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { cls: "bk-table" }); },
  });
  // the bowl goes along the table, hand to hand
  for (let i = 0; i < TABLES.length + 2; i++) {
    const f = Math.min(TABLES.length - 1, i), b = firstBox(d);
    d.data.f = f;
    if (b) setFrame(b.el.querySelector(".bk-table"), sp, f);
    if (b && DECOR.state === "shown") puff(run, b.x + (bowlX(f) + 5) * 2, b.y + 30, { n: 2, spread: 8, colour: "#e4e6ea", dy: -12, ms: 1400, parent: d.g });
    if (!(await run.sleep(1100))) return;
  }
  await fadeOut(d.g, 900);
  DECOR.retire(d);
}

// ---- the day after
const ash = (X) => go(X, async (C, L, g) => {
  const { S } = X, s = g.s, gull = C.actor(S.gull, "gull", { speed: 14, cycle: 800, n: 2 });
  gull.el.style.opacity = "0";
  await showUp(C, L, gull, g.edge + s * 40, -s, 0);
  await walk(C, L, gull, g.edge + s * 4);
  pose(C, gull, 0);
  await wait(C, 1500);
  pose(C, gull, 0, s);
  await walk(C, L, gull, g.edge + s * 30);
  await wait(C, 1200);
  await vanish(C, gull);
});
const freeMorning = (X) => go(X, async (C, L, g) => {
  const { run, S } = X, s = g.s, grown = person(X, C, "v1", { speed: 34 }), kid = person(X, C, "child", { speed: 36 });
  await Promise.all([showUp(C, L, grown, L.x0, -s), showUp(C, L, kid, L.x0 - s * 22, -s)]);
  await Promise.all([walk(C, L, grown, g.edge + s * 40), walk(C, L, kid, g.edge + s * 4)]);
  pose(C, grown, F.HALF, -s);
  const stick = run.wear(kid.el, S.stick, 16, 12, "stick");
  for (let i = 0; i < 3; i++) {
    pose(C, kid, F.REACH, -s); await wait(C, 550);
    pose(C, kid, F.STAND, -s); await wait(C, 350);
  }
  stick.remove();
  // one black fir cone, held up
  pose(C, kid, F.RAISE, s);
  const cone = run.wear(kid.el, S.cone, 18, -3, "cone");
  pose(C, grown, F.STAND, -s);
  await wait(C, 2600);
  cone.remove();
  pose(C, kid, F.STAND, -s);
  await Promise.all([goHome(C, L, grown, L.x1), goHome(C, L, kid, L.x1)]);
});
const shore = async (X) => X.run.sleep(8000);

// No card wide enough: along the bottom of the screen, and no fire there.
function bottom(X) {
  const { run, ctx, S } = X, c = cell(ctx);
  const night = ctx.part === "day" && (c === 4 || c === 5);
  const who = ctx.part === "lead" ? (c === 0 ? [] : ["builderA"]) : night ? ["v1", "v2", "v3", "v4"] : ctx.part === "day" ? (c ? ["v1"] : []) : c && c < 5 ? ["v1", "child"] : [];
  if (!who.length) return run.sleep(6000);
  return castPass(run, { side: X.side, legs: null }, async (C) => {
    const L = edgeLeg(X.side, 30), d = Math.sign(L.x1 - L.x0), ms = 11000;
    // lag: ms; back: px behind the start; face: the way it faces
    const along = async (a, lag, o = {}) => {
      await wait(C, lag);
      const off = d * (o.back || 0), face = o.face || d;
      C.place(a, L.x0 - off, L.y, face); C.pose(a, o.pose != null ? o.pose : -1, face);
      a.el.style.opacity = "1";
      await $(C.move(a.el, [C.at(a, L.x0 - off, L.y), C.at(a, L.x1 - off, L.y)], ms));
    };
    // on the 20th the builder walks backwards, the fir's trunk in his hands
    const lead = ctx.part === "lead";
    const jobs = who.map((n, i) => along(person(X, C, n, { torch: night, busy: night || lead }), i * 800, lead ? { face: -d, pose: { from: F.CARRY, n: 2, ms: 420 } } : {}));
    if (lead) jobs.push(along(hidden(C.actor(S.fir, "fir", { n: 1 })), 0, { back: 30, pose: 0 }));
    await Promise.all(jobs);
  });
}

const SCENES = { shore, brush, firs, ready, check, look, gather, torches, fire, embers, kale, ash, "free-morning": freeMorning };
async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "bkDate", { el: null, table: null }), p = planOf(ctx, D.st);
  run.bkSide = -(run.bkSide || -1);
  const X = { run, ctx, p, D, W: {}, S: sprites(), side: run.bkSide, look: LOOKS.of(ctx) };
  // from the dusk of the 20th the heap is finished, seen or not
  if (ctx.part === "lead" && cell(ctx) >= 4 && (D.st.built || 0) < 3) diaryMark(D, "built", 3);
  if (!layPile(X)) await bottom(X);
  else {
    await SCENES[p.scene](X);
    if (p.scene === "embers" || p.scene === "kale") diaryMark(D, "turn", (D.st.turn || 0) + 1);
  }
  await run.sleep(900);
}

defineSeason({
  id: "biikebrennen-de",
  name: "Biikebrennen",
  aka: ["Biike"],
  since: "0.3.3",
  version: 3,
  cultures: ["germany"],
  region: ["Schleswig-Holstein"],
  date: DATE.fixed(2, 21),
  parts: { lead: { days: 1 }, after: { days: 1 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the Biike pile", id: "biike", min: 1 },
  },
  internals: { ART, ADULT, TORCHED, CHILD, PEOPLE, STATES, HEAPS, FIRS, FIR, BUNDLE, F, COATS, DINERS, LIGHT, planOf, sceneOf, weatherOf, pileState, spotsOf },
});
} // end of the show's own code
}
