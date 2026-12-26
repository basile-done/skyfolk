// Skyfolk 0.3.4, show file "georgiritt-de": built from src/seasons/georgiritt-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "georgiritt-de";
export const helpers = ["church","diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankCost, blankFirst, bob, breath, breather, byTop, cardLeg, castPass, cell, churchRows, defineSeason, diaryMark, diaryOf, dots, evening, fadeFrame, fadeIn, firstBox, follow, fr, frameEl, frameHtml, grid, hl, lampsLit, lazyArt, line, out, propLive, propSet, puff, px, roofSnow, shadesOn, sharedArt, shown, snowTop, spotNeed, stamp, steadyGlowHtml, westernEaster } = K;
{ // the show's own code
// georgiritt-de: the Georgiritt of Traunstein (Easter Monday, no lead-up or afterglow; in the morning a man leads a horse with a flower-decked mane, riders, and a team with a plain wagon climb the hill path past the small church, a priest standing still at its door; in the afternoon six dancers come as a chain of swords held point to hilt, close into a ring, turn, open and close again; before dawn a horse dozes, its mane loose; at dawn manes and tails are plaited and get their flowers; at dusk and night the horses are led home)
//
// One day, the ride in honour of Saint George, who is not drawn. The blessing
// is not acted: the priest only stands. The swords stay low, hand to hand.
// The cell of the day:
//   small hours  one horse dozes at its place, its mane still loose, the
//                church on its hill.
//   dawn         two people stand beside two horses, plait the manes and
//                put the flowers in, then the tails; the next sequence has
//                the next two horses.
//   morning      the ride up the hill path to the church.
//   afternoon    the sword dance on a patch of paving, without the hill.
//   dusk         the horses are led home.
//   night        one last horse is led home with a lantern; then nobody is
//                left for the rest of the window, only the church.
// Weather: blankets on the horses in rain, a storm, snow and exceptional
// weather; the dancers under an arcade in rain, storms and exceptional
// weather; a slower climb on a white hill; breath in the cold; lanterns at
// night and in fog; the church's windows lit from dusk and in fog. Nothing stops
// the ride.

// ---- art
const GR_PAL = {
  ...PAL,
  c: "#8a4b2a", D: "#5e321c", // bay: near and far legs
  h: "#b06a33", i: "#764420", // chestnut
  q: "#6a5348", t: "#46362f", // dark brown
  M: "#2b1d14", // mane and tail
  J: "#e8d9b0", // the plaits
  P: "#e86a8a", // pink flowers
  K: "#525a6e", Q: "#3b4152", // dark coats; hats
  j: "#626877", // trousers
  G: "#d9a520", S: "#cfd6df", // the sword: guard, blade
  N: "#3d5a48", E: "#2c4035", // a wool blanket
  B: "#9a6a3a", W: "#6d4a28", // the wagon's planks and rails
  U: "#efe6d2", V: "#9a4a32", C: "#f0cd62", L: "#ffa81f", // the church: walls, roofs, cross, lit windows
  F: "#4f8a45", H: "#6ea855", I: "#dbe3ee", T: "#d8c092", // the hill behind, in front, the path
  Z: "#d6cdbd", z: "#b9ae9b", // the stone of the arcade and the paving
  Y: "#fff2b0", // lantern light
};
const SMOCK_PAL = { ...GR_PAL, K: "#d9cfb6", j: "#6f7890" };
const A = (frames, o = {}) => ({ frames, pal: GR_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
// The hill and its church from dusk to dawn: every colour of theirs dimmed
// towards the night's blue, but the lit windows.
const dimmed = (hex) => "#" + [1, 3, 5].map((i, k) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.5 + [22, 30, 62][k] * 0.5).toString(16).padStart(2, "0")).join("");
const DUSK_PAL = Object.fromEntries(Object.entries(GR_PAL).map(([k, v]) => [k, k === "L" ? v : dimmed(v)]));

// ---- horses (26 × 18, facing right)
const HORSE_TOP = [
  "..................MX.X....",
  ".................MMXXX....",
  "................MMXXXkX...",
  "...............MMXXXXXXX..",
  "..............MMXXXXXXXXa.",
  ".............MMXXXX...XXa.",
  "....XXXXXXXXMMXXXX........",
  "..XXXXXXXXXXXXXXXX........",
  ".MXXXXXXXXXXXXXXXX........",
  "MM.XXXXXXXXXXXXXXX........",
  "MM.XXXXXXXXXXXXXX.........",
  "MM.XXXXXXXXXXXXXX.........",
  "MM........................",
  "MM........................",
  "M.........................",
];
// Legs: [hip x, hoof x, lift] for far hind, far front, near hind, near front.
const GAIT = [
  [[7, 6, 0], [15, 17, 0], [4, 6, 0], [13, 11, 0]],
  [[7, 8, 1], [15, 15, 0], [4, 4, 0], [13, 14, 2]],
  [[7, 9, 0], [15, 13, 0], [4, 2, 0], [13, 16, 0]],
  [[7, 7, 0], [15, 16, 2], [4, 5, 1], [13, 13, 0]],
  [[7, 7, 0], [15, 15, 0], [4, 4, 0], [13, 13, 0]], // standing
];
// How far a horse is decorated: 0 the mane and tail loose, 1 the first plaits
// at the ears, 2 the mane plaited, 3 to 5 a flower more in it, 6 the tail
// plaited too, with its own flower.
const DECKED = 6;
const FLOWERS = [[17, 1, "r"], [14, 4, "n"], [11, 6, "P"]]; // the ears' end first
// The plaits: light bands across the mane, the ears' end first.
const PLAITS = [[17, 1], [15, 3], [13, 5]];
// A loose mane hangs ragged over the neck: [x, first row, last row].
const LOOSE = [[18, 1, 2], [17, 2, 4], [16, 4, 5], [15, 5, 8], [14, 6, 7], [13, 7, 9], [12, 7, 7]];
const LOOSE_TAIL = [[2, 10, 14], [1, 14, 15], [0, 14, 14]];
// Dozing: the neck stretched forward, the head hung low.
const HORSE_DOZE = [
  "", "", "", "", "",
  "..............MMM.........",
  "....XXXXXXXXXXXXXMMM......",
  "..XXXXXXXXXXXXXXXXXMMX.X..",
  ".MXXXXXXXXXXXXXXXXXXXXX...",
  "MM.XXXXXXXXXXXXXXXXXXXXX..",
  "MM.XXXXXXXXXXXXXX..XXXXXX.",
  "MM.XXXXXXXXXXXXXX...XXXXXa",
  "MM....................XXXa",
  "MM........................",
  "M.........................",
];
const LOOSE_DOZE = [[14, 6, 7], [15, 6, 9], [16, 6, 7], [17, 7, 9], [18, 7, 8], [19, 8, 10], [20, 8, 9]];
// One horse. o: gait (0–3 walk, 4 stand), deck (0–6), blanket, coat (near,
// far), doze (head hung, the eye shut, the mane loose), snow (on its back
// and its blanket).
function horseRows(o = {}) {
  const g = grid(26, 18), coat = o.coat || "c", far = o.far || "D", deck = o.doze ? 0 : o.deck || 0;
  const legs = GAIT[o.gait == null ? 4 : o.gait];
  legs.forEach(([hx, fx, lift], k) => {
    const ch = k < 2 ? far : coat, foot = 17 - lift;
    line(g, hx, 11, fx, foot, ch);
    line(g, hx + 1, 11, fx + 1, foot, ch);
    hl(g, fx, fx + 1, foot, "k");
  });
  (o.doze ? HORSE_DOZE : HORSE_TOP).forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y, ch === "X" ? coat : ch)));
  const hang = (list) => { for (const [x, y0, y1] of list) for (let y = y0; y <= y1; y++) px(g, x, y, "M"); };
  if (o.doze) hang(LOOSE_DOZE);
  else if (deck < 2) hang(deck ? LOOSE.slice(3) : LOOSE);
  if (deck < DECKED) hang(LOOSE_TAIL);
  else for (const y of [10, 12]) hl(g, 0, 1, y, "J");
  if (deck) for (const [x, y] of PLAITS.slice(0, deck < 2 ? 1 : 3)) hl(g, x, x + 1, y, "J");
  FLOWERS.slice(0, Math.max(0, deck - 2)).forEach(([x, y, c]) => { hl(g, x - 1, x + 1, y, c); px(g, x, y - 1, c); px(g, x, y + 1, c); px(g, x, y, "y"); });
  if (deck >= DECKED) { hl(g, 1, 3, 8, "r"); px(g, 2, 7, "r"); px(g, 2, 9, "r"); px(g, 2, 8, "y"); }
  if (o.blanket) { for (let y = 6; y <= 10; y++) hl(g, 4, 12, y, "N"); hl(g, 4, 12, 11, "E"); }
  // the eye shut
  if (o.doze) px(g, 22, 9, "M");
  if (o.snow) for (let x = 3; x < 13; x++) px(g, x, g.findIndex((row) => row[x] !== "."), "n");
  return out(g);
}
// The horse at its place: deck 0–6, or dozing (deck null); cover: 0 none, 1
// a blanket, 2 a blanket and snow.
const standFrame = (deck, cover) => (deck == null ? DECKED + 1 : deck) * 3 + (cover | 0);
function standRows(coat, far) {
  const f = [];
  for (const cover of [0, 1, 2]) {
    const o = { coat, far, blanket: cover > 0, snow: cover > 1 };
    for (let deck = 0; deck <= DECKED; deck++) f[standFrame(deck, cover)] = horseRows({ ...o, deck });
    f[standFrame(null, cover)] = horseRows({ ...o, doze: true });
  }
  return f;
}

// ---- the riders (26 × 23): the horse five rows down, the rider on its back
const RIDER = [
  "..QQQQ....",
  "..QQQQ....",
  "QQQQQQQQ..",
  "..sssk....",
  "..ssss....",
  "...nn.....",
  "..KKKK....",
  ".KKKKKK...",
  ".KKKKKKKKs",
  ".KKKKK....",
  ".KKKKKK...",
  "...jjjj...",
  "....jjj...",
  ".....jj...",
  ".....jj...",
  ".....kkk..",
];
function riderRows(gait, coat, far, blanket) {
  let rows = stamp(blank(26, 23), horseRows({ gait, coat, far, deck: DECKED }), 0, 5);
  if (blanket) rows = dots(rows, [3, 4, 5, 6, 7].flatMap((x) => [11, 12, 13, 14, 15].map((y) => [x, y, y === 15 ? "E" : "N"])));
  rows = stamp(rows, RIDER, 7, 0);
  // the reins, from his hand to the muzzle
  const g = rows.map((r) => [...r]);
  line(g, 17, 8, 23, 10, "a");
  return out(g);
}

// ---- people on foot (10 × 18, facing right)
const HEAD_M = ["..........", "...QQQQ...", "...QQQQ...", ".QQQQQQQQ.", "...ssks...", "...ssss...", "....ss...."];
const HEAD_W = ["..........", "...QQQQ...", "..QQQQQQ..", "..aaaaaa..", "..assks...", "..assss...", "....ss...."];
const BODY = ["..KKnKK...", "..KKKKK...", "..KKKKKK..", "..KKKKKK..", "..sKKKKs..", "..KKKKK..."];
const LEGS = {
  a: ["...jj.jj..", "..jj...jj.", "..jj...jj.", ".jj.....jj", ".kk.....kk"],
  b: ["...jj.j...", "...jj.j...", "...jj.j...", "...jj.j...", "...kkkkk.."],
  jump: ["..jj..jj..", ".jj....jj.", ".kk....kk.", "..........", ".........."],
};
const SKIRT = ["..KKKKKK..", ".KKKKKKK..", ".KKKKKKKK.", "...j..j...", "...kk.kk.."];
// Frames: 0–3 walk, 4 jump, 5 stand; at the horse: 6 and 7 both hands at the
// mane, higher and lower, 8 at the tail.
function personRows(head, legs) {
  const H = (l, body = BODY, top = head) => [...top, ...body, ...legs(l)], hands = { 4: "..KKKKK..." };
  const up = fr(BODY, { ...hands, 0: "..KKnKKK..", 1: "..KKKKKK.." }), reach = fr(head, { 5: `${head[5].slice(0, 9)}s`, 6: "....ss..Ks" });
  const low = fr(BODY, { ...hands, 0: "..KKnKKKss", 1: "..KKKKKK.." }), tail = fr(BODY, { ...hands, 3: "..KKKKKKss" });
  return [H("a"), H("b"), H("a"), H("b"), H("jump"), H("b"), H("b", up, reach), H("b", low), H("b", tail)];
}
const MAN = personRows(HEAD_M, (l) => LEGS[l]);
const WOMAN = personRows(HEAD_W, (l) => (l === "a" ? fr(SKIRT, { 3: "..j....j..", 4: "..kk...kk." }) : SKIRT));
const FR = { jump: 4, stand: 5, up: 6, low: 7, tail: 8 };
// A man leading a horse (38 × 19): the horse behind, the man at its head,
// the rein in the hand he holds back. Frames 0–3 walk, 4 stand.
function ledRows(gait, coat, far, blanket) {
  let rows = stamp(blank(38, 19), horseRows({ gait, coat, far, deck: DECKED, blanket }), 0, 1);
  rows = stamp(rows, MAN[gait === 4 ? FR.stand : gait], 27, 1);
  const g = rows.map((r) => [...r]);
  line(g, 25, 6, 28, 11, "a");
  return out(g);
}

// ---- the team and the wagon
// Two harnessed horses side by side (36 × 20), the far one dark, higher and
// ahead; the traces run back to the wagon.
function teamRows(gait, blanket) {
  const other = gait === 4 ? 4 : (gait + 2) % 4;
  let rows = stamp(blank(36, 20), horseRows({ gait: other, coat: "q", far: "t", deck: DECKED, blanket }), 10, 0);
  rows = stamp(rows, horseRows({ gait, coat: "h", far: "i", deck: DECKED, blanket }), 3, 2);
  const g = rows.map((r) => [...r]);
  // the collar on the near horse, the traces
  line(g, 16, 8, 19, 13, "k"); line(g, 17, 8, 20, 13, "a"); px(g, 19, 11, "G");
  line(g, 0, 13, 18, 13, "a");
  return out(g);
}
// A plain open wagon (30 × 20): three people sitting, plank sides, two
// spoked wheels; the pole forward. Frame f turns the spokes.
function wagonRows(f) {
  const g = grid(30, 20);
  for (const [x, y] of [[3, 1], [10, 1], [19, 0]]) {
    hl(g, x + 1, x + 4, y, "Q"); hl(g, x + 1, x + 4, y + 1, "Q"); hl(g, x, x + 5, y + 2, "Q");
    hl(g, x + 1, x + 4, y + 3, "s"); px(g, x + 4, y + 3, "k"); hl(g, x + 1, x + 4, y + 4, "s");
    for (let r = y + 5; r <= 9; r++) hl(g, x, x + 5, r, "K");
  }
  hl(g, 1, 26, 9, "W");
  for (let y = 10; y <= 13; y++) hl(g, 1, 26, y, "B");
  for (const x of [1, 7, 13, 19, 26]) for (let y = 9; y <= 14; y++) px(g, x, y, "W");
  hl(g, 1, 26, 14, "W");
  hl(g, 27, 29, 13, "a");
  for (const cx of [7, 20]) {
    const cy = 15;
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) {
      const q = Math.hypot(x, y);
      if (q > 4.4) continue;
      px(g, cx + x, cy + y, q > 3.1 ? "k" : "l");
    }
    for (let s = 0; s < 4; s++) {
      const a = (s * Math.PI) / 4 + (f * Math.PI) / 16;
      line(g, cx - Math.round(3 * Math.cos(a)), cy - Math.round(3 * Math.sin(a)), cx + Math.round(3 * Math.cos(a)), cy + Math.round(3 * Math.sin(a)), "a");
    }
    px(g, cx, cy, "G");
  }
  return out(g);
}

// ---- the priest (7 × 13): a plain long robe, grey hair, the hands folded,
// standing still
const PRIEST = [
  "..zzz..", ".zsssz.", ".sksks.", "..sss..", "..QnQ..", ".QQQQQ.", "QQQQQQQ", "QQsssQQ", ".QQQQQ.", ".QQQQQ.", ".QQQQQ.", "QQQQQQQ", ".kk.kk.",
];

// ---- the sword dancers
// Six dancers in one picture (112 × 32), each holding the hilt of a sword in
// one hand, the point of the next one's in the other: a chain, or closed to
// a ring. The ring is a long track, two straight sides with round ends, and
// the dancers keep the same distance along it: at the ends one stands a whole
// figure behind the other, never on top of him.
const DANCE = { w: 112, h: 32, n: 6, side: 36, r: 8, gap: 19 };
const TRACK = 4 * DANCE.side + 2 * Math.PI * DANCE.r, RING_GAP = TRACK / DANCE.n;
const DANCER = [
  "..QQQQQ..", "..QQQQQ..", ".QQQQQQQ.", "..sksks..", "..sssss..", "...nnn...", ".KKKnKKK.",
  "sKKKKKKKs", ".KKKKKKK.", "..KKKKK..", "..jj.jj..", "..jj.jj..", "..jj.jj..", "..kk.kk..",
];
const DANCER_STEP = fr(DANCER, { 11: ".jj...jj.", 12: ".kk...jj.", 13: "......kk." });
// The track at s px from the middle of its front side (to the right):
// → [x from its middle, y from its front side, up].
function trackAt(s) {
  const { side, r } = DANCE;
  s = ((((s + TRACK / 2) % TRACK) + TRACK) % TRACK) - TRACK / 2;
  const a = Math.abs(s), t = Math.min(Math.PI, Math.max(0, (a - side) / r));
  const x = a <= side ? a : t < Math.PI ? side + r * Math.sin(t) : side - (a - side - Math.PI * r);
  return [Math.sign(s) * x, r - r * Math.cos(t)];
}
// Where the dancers stand (the middle of each, his feet). o: gap (along the
// track, the chain's by default), turn (of the ring, in dancers), bob (1 or
// 2: every second one lifted, in turn). A chain wider than its own gap curls
// round the track's ends; at RING_GAP it is the ring.
function dancePlaces(o = {}) {
  const { w, h, n } = DANCE, gap = o.gap || DANCE.gap, turn = o.turn || 0;
  return Array.from({ length: n }, (_, i) => {
    const s = (i - (n - 1) / 2 + turn) * gap, [x, y] = gap > DANCE.gap ? trackAt(s) : [s, 0];
    const step = (i + (o.bob || 0) + Math.floor(turn * 3 + 1e-9)) % 2;
    return { x: Math.round(w / 2 + x), y: h - 1 - Math.round(y) - (o.bob && step ? 2 : 0), step };
  });
}
// A pixel of a dancer's hat or face, at p.
const onHead = (p, x, y) => { const up = p.y - y, dx = Math.abs(x - p.x); return up >= 9 && up <= 13 && dx <= (up === 11 ? 3 : 2); };
// The pixels of a straight sword from the hand that holds the hilt to the
// hand that holds the point: the grip, its guard across it, the blade, the
// point. → [[x, y, colour], …]
function swordDots(x0, y0, x1, y1) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1, list = [];
  for (let i = 0; i <= n; i++) list.push([Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), i ? (i === n ? "n" : "S") : "a"]);
  const [gx, gy] = list[1], flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
  for (const k of [-1, 0, 1]) list.push([gx + (flat ? 0 : k), gy + (flat ? k : 0), "G"]);
  return list;
}
// The swords: from dancer i's hand (the hilt) to a hand of the next one (the
// point). A hand is beside the body, at the chest or, for two on one side, a
// little lower; each holds one sword. Of all such ways the shortest that
// crosses no hat or face, and no body if it can. In an open chain the last
// holds his own, point down. → [{ from, to, y (drawn at), dots }]
const REACH = 5, HANDS = [[REACH, 6], [-REACH, 6], [REACH, 4], [-REACH, 4]];
function swordsOf(at, ring) {
  const used = at.map(() => ({})), n = at.length;
  const onBody = (p, x, y) => Math.abs(x - p.x) <= 3 && p.y - y >= 0 && p.y - y <= 8;
  return at.map((p, i) => {
    const j = (i + 1) % n, q = at[j];
    if (!j && !ring) { const from = [p.x + REACH, p.y - 6], to = [p.x + REACH, p.y - 1]; return { from, to, y: p.y, dots: swordDots(...from, ...to) }; }
    let best = null;
    HANDS.forEach(([ax, ay], a) => HANDS.forEach(([bx, by], b) => {
      if (used[i][a] || used[j][b]) return;
      const from = [p.x + ax, p.y - ay], to = [q.x + bx, q.y - by], dots = swordDots(...from, ...to);
      let cost = Math.hypot(to[0] - from[0], to[1] - from[1]) + (a > 1 ? 3 : 0) + (b > 1 ? 3 : 0);
      for (const [x, y] of dots) for (const m of at) cost += onHead(m, x, y) ? 1000 : onBody(m, x, y) ? 6 : 0;
      if (!best || cost < best.cost) best = { from, to, y: Math.max(p.y, q.y), dots, cost, a, b };
    }));
    used[i][best.a] = used[j][best.b] = true;
    return best;
  });
}
function danceRows(at, ring) {
  const g = grid(DANCE.w, DANCE.h);
  const things = at.map((p) => ({ y: p.y, draw: () => (p.step ? DANCER_STEP : DANCER).forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, p.x - 4 + x, p.y - 13 + y, c))) }));
  for (const s of swordsOf(at, ring)) things.push({ y: s.y + 0.5, draw: () => s.dots.forEach(([x, y, c]) => px(g, x, y, c)) });
  things.sort((a, b) => a.y - b.y).forEach((t) => t.draw());
  return out(g);
}
// The frames: 0–1 the chain stepping, 2 standing, 3–6 its ends curling round
// until they meet, 7–14 the ring turning one dancer on.
const RING_FRAMES = 8;
const DANCE_AT = [
  { bob: 1 }, { bob: 2 }, {}, ...[20.5, 23, 26, 29.5].map((gap) => ({ gap })),
  ...Array.from({ length: RING_FRAMES }, (_, f) => ({ gap: RING_GAP, turn: f / RING_FRAMES, ring: true })),
];
const DF = { step: 0, chain: 2, curl: [3, 4, 5, 6], ring: DANCE_AT.flatMap((o, i) => (o.ring ? [i] : [])) };
const DANCERS = DANCE_AT.map((o) => danceRows(dancePlaces(o), o.ring));
// Snow on the dancers' and walkers' hats: white on the top pixel of each hat.
const hatSnow = (frames) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2);
  f.forEach((r, y) => [...r].forEach((c, x) => { if (c === "Q" && (!y || f[y - 1][x] === ".")) px(g, x + 1, y + 1, "n"); }));
  return out(g);
});

// ---- the church on its hill (112 × 50): a knoll behind with the small
// church (the plain cross on its tower), a lower bank in front with the path
// the horses walk, a branch of it going up to the church door.
const HILL = { w: 112, h: 50, path: 6, ramp: 30, knoll: 22, church: [58, 34, 28], porch: 50, priest: 52 };
// The path's height over the card (art px) at column x of the hill.
const pathHeight = (x) => (x <= 0 || x >= HILL.w ? 0 : HILL.path * Math.min(1, x / HILL.ramp, (HILL.w - x) / HILL.ramp));
// The knoll's height: flat under the priest and the church.
const knollHeight = (x) => (x < 14 || x > HILL.w ? 0 : x < 48 ? (HILL.knoll * Math.sin(((x - 14) / 34) * (Math.PI / 2))) : x <= 96 ? HILL.knoll : HILL.knoll * Math.cos(((x - 96) / (HILL.w - 96)) * (Math.PI / 2)));
// The church's lit windows, from its top-left corner [x, y, w, h]: the
// belfry's opening and four of the nave's.
const WINDOWS = [[3, 11, 3, 3], ...[9, 13, 17, 21].map((x) => [x, 21, 2, 4])];
// o: snow, lit (the church's windows), priest (he stands by the door).
function hillRows(o = {}) {
  const g = grid(HILL.w, HILL.h), [cx0, cw, ch] = HILL.church, base = HILL.h - HILL.knoll;
  const grass = o.snow ? ["I", "I"] : ["F", "H"], path = o.snow ? "n" : "T";
  for (let x = 0; x < HILL.w; x++) {
    const k = Math.round(knollHeight(x + 0.5));
    for (let y = HILL.h - k; y < HILL.h; y++) px(g, x, y, grass[0]);
  }
  let church = churchRows(cw, ch, { nave: 8 });
  if (o.lit) church = dots(church, WINDOWS.flatMap(([x, y, w, h]) => Array.from({ length: w * h }, (_, i) => [x + (i % w), y + Math.floor(i / w), "L"])));
  if (o.snow) church = roofSnow(church, "V", 3);
  church.forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, cx0 + x, base - ch + y, c)));
  // the porch over the door, on the tower's near side: a roof on a post;
  // the priest stands under it, beside the door
  const x0 = HILL.porch;
  for (let y = base - 14; y < base; y++) { hl(g, x0 + 1, cx0 + 1, y, "Z"); px(g, x0, y, "U"); }
  hl(g, x0 + 5, cx0 + 1, base - 17, o.snow ? "n" : "V"); hl(g, x0 + 2, cx0 + 1, base - 16, "V"); hl(g, x0 - 1, cx0 + 1, base - 15, "V");
  if (o.snow) { hl(g, x0 + 2, x0 + 4, base - 16, "n"); hl(g, x0 - 1, x0 + 1, base - 15, "n"); }
  if (o.priest) PRIEST.forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, HILL.priest + x, base - PRIEST.length + y, c)));
  for (let x = 0; x < HILL.w; x++) {
    const p = Math.round(pathHeight(x + 0.5));
    for (let y = HILL.h - p; y < HILL.h; y++) px(g, x, y, grass[1]);
    // the path, white in snow with only its edge to see
    px(g, x, HILL.h - Math.max(1, p), path); px(g, x, HILL.h - Math.max(1, p) + 1, path);
  }
  // the branch to the door
  for (let w = 0; w < 3; w++) line(g, 32 + w, HILL.h - HILL.path - 1, x0 + 4 + w, base, path);
  return out(g);
}
const hillFrame = (snow, lit, priest) => (snow ? 4 : 0) + (lit ? 2 : 0) + (priest ? 1 : 0);
const HILLS = [];
for (const snow of [false, true]) for (const lit of [false, true]) for (const priest of [false, true]) HILLS[hillFrame(snow, lit, priest)] = hillRows({ snow, lit, priest });

// ---- the square: a patch of paving the ring stands on (120 × 21), seen from
// the front, a little narrower at the back (straight: under the arcade).
// Over it, when it is wet, the arcade (120 × 38): a tiled roof just above the
// hats on four slender pillars, open between them, so that it covers little
// more than the dancers do.
const SQUARE = { w: 120, h: 21 };
function pavingRows(snow, straight) {
  const g = grid(SQUARE.w, SQUARE.h);
  // rows of slabs deeper towards the front, their joints running together
  // towards the back, so that it lies flat
  const joints = [0, 3, 7, 13, 20], c = (SQUARE.w - 1) / 2, back = 0.72;
  const inset = (y) => (straight ? 0 : Math.round((SQUARE.h - 1 - y) * 0.6));
  for (let y = 0; y < SQUARE.h; y++) for (let x = inset(y); x < SQUARE.w - inset(y); x++) px(g, x, y, snow ? "n" : "Z");
  for (const y of joints) for (let x = inset(y); x < SQUARE.w - inset(y); x++) if (!snow || x % 7 < 2) px(g, x, y, snow ? "I" : "z");
  for (let k = straight ? -6 : -4; k <= (straight ? 6 : 4) && !snow; k++) line(g, c + (k + 0.5) * 13 * back, 0, c + (k + 0.5) * 13, SQUARE.h - 1, "z");
  return out(g);
}
const ARCADE = { w: SQUARE.w, h: 38, pillars: [[1, 3], [39, 40], [79, 80], [116, 118]], top: 5, spring: 8 };
function arcadeRows() {
  const { w, h, pillars, top, spring } = ARCADE, g = grid(w, h);
  for (let y = 0; y < 3; y++) hl(g, 2 - y, w - 3 + y, y, y % 2 ? "d" : "V");
  hl(g, 1, w - 2, 3, "z");
  for (let y = 4; y < h; y++) hl(g, 1, w - 2, y, "Z");
  for (let i = 0; i < 3; i++) {
    const a = pillars[i][1] + 1, b = pillars[i + 1][0] - 1, c = (a + b) / 2, half = (b - a + 1) / 2;
    for (let x = a; x <= b; x++) {
      const y0 = Math.round(spring - (spring - top) * Math.sqrt(Math.max(0, 1 - ((x - c) / half) ** 4)));
      for (let y = y0; y < h; y++) px(g, x, y, ".");
    }
  }
  for (const [x0, x1] of pillars) for (const y of [spring, h - 2, h - 1]) hl(g, x0, x1, y, "z");
  return out(g);
}

const LANTERN = [[".k.", "kkk", "kYk", "kYk", "kkk"]];

// ---- the sprites
const PEOPLE = { man: MAN, woman: WOMAN };
const COATS = { bay: ["c", "D"], chestnut: ["h", "i"], brown: ["q", "t"] };
const GAITS = [0, 1, 2, 3, 4];
const RIGS = {};
for (const [name, [coat, far]] of Object.entries(COATS)) for (const b of [0, 1]) {
  RIGS[`rider_${name}${b}`] = GAITS.map((k) => riderRows(k, coat, far, !!b));
  RIGS[`led_${name}${b}`] = GAITS.map((k) => ledRows(k, coat, far, !!b));
}
for (const b of [0, 1]) RIGS[`team${b}`] = GAITS.map((k) => teamRows(k, !!b));
const ART = {
  // at dawn in plain light work smocks, so that the whole figure, down to
  // the feet, stands out before the horse
  man: A(MAN, { pal: SMOCK_PAL }), woman: A(WOMAN, { pal: SMOCK_PAL }),
  manSnow: strip(hatSnow(MAN)), womanSnow: strip(hatSnow(WOMAN)),
  manShades: strip(shadesOn(MAN, () => [4, 5, 6])), womanShades: strip(shadesOn(WOMAN, () => [4, 4, 6])),
  ...Object.fromEntries(Object.entries(RIGS).map(([k, f]) => [k, A(f)])),
  riderSnow: strip(snowTop(RIGS.rider_bay0, { maxRow: 22 })), ledSnow: strip(snowTop(RIGS.led_bay0, { maxRow: 18 })), teamSnow: strip(snowTop(RIGS.team0, { maxRow: 19 })),
  wagon: A([0, 1, 2, 3].map(wagonRows)), wagonSnow: strip(snowTop([0, 1, 2, 3].map(wagonRows), { maxRow: 19 })),
  ...Object.fromEntries(Object.entries(COATS).map(([name, [coat, far]]) => [`stand_${name}`, A(standRows(coat, far))])),
  dancers: A(DANCERS), dancersSnow: strip(hatSnow(DANCERS)),
  hill: A(HILLS), hillDusk: A(HILLS, { pal: DUSK_PAL }), arcade: A([arcadeRows()]), paving: A([pavingRows(false), pavingRows(true), pavingRows(false, true)]), lantern: A(LANTERN),
};
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
// The scene of each cell (the small hours, dawn, morning, afternoon, dusk,
// the evening).
const SCENES = Object.freeze(["doze", "plait", "ride", "dance", "home", "late"]);
function plan(ctx) {
  const fam = ctx.family, band = ctx.band, scene = SCENES[cell(ctx)];
  const wet = ["rain", "storm", "exceptional"].includes(fam), snow = fam === "snow";
  return {
    scene,
    blanket: wet || snow,
    cover: snow ? 2 : wet ? 1 : 0, // of a horse at its place (standFrame)
    breath: band === "freezing" || band === "cold",
    speed: band === "hot" ? 28 : 34,
    climb: snow ? 0.55 : 0.8,
    hill: scene !== "dance" && scene !== "plait",
    priest: scene === "ride",
    lit: lampsLit(ctx),
    dim: ctx.phase === "dusk" || ctx.phase === "night",
    lantern: ctx.phase === "night" || fam === "fog",
    arcade: scene === "dance" && wet,
    snow,
  };
}
const sceneOf = (ctx) => plan(ctx).scene;
// The procession, from the front: each its actor's name, its sprite and its
// width in px; the team draws the wagon, its traces over the wagon's pole.
// (Written out: the check of the self-test's actor reads the names here.)
const member = (name, key, w) => ({ name, key, w });
const TRAIN = [
  { name: "leader", key: "led_bay", w: 78 }, { name: "rider", key: "rider_chestnut", w: 56 }, { name: "rider", key: "rider_brown", w: 56 },
  { name: "team", key: "team", w: 76 }, { name: "wagon", key: "wagon", w: 64 },
];
// How far behind the leader's centre each follows, px: half of each width and
// a gap; the wagon up to its team.
function offsets(list) {
  const at = [0];
  for (let i = 1; i < list.length; i++) at.push(at[i - 1] + (list[i - 1].w + list[i].w) / 2 + (list[i].name === "wagon" ? -10 : 6));
  return at;
}
// The decoration after one more touch at dawn.
const nextDeck = (n) => Math.min(DECKED, (n | 0) + 1);
// The coats of the pairs that are plaited, one pair after another.
const PAIRS = [["bay", "chestnut"], ["chestnut", "brown"], ["brown", "bay"]];
// What stands at dawn when a sequence starts, from what the date has seen:
// a pair begun is finished; after a pair that is done comes the next one,
// its manes loose. → { deck, pair }
const dawnStart = (st) => { const deck = st.deck | 0, pair = st.pair | 0; return deck >= DECKED ? { deck: 0, pair: pair + 1 } : { deck, pair }; };
// Where a column walks between the ends l and r of its card (or the screen):
// round the hill at hx, or else WAY px in the middle, so that a wide card
// does not make the ride longer. → [l, r]
const WAY = 520, ROUND_HILL = 150;
function walkway(l, r, hx) {
  if (hx != null) return [Math.max(l, hx - ROUND_HILL), Math.min(r, hx + HILL.w * 2 + ROUND_HILL)];
  const m = (l + r) / 2;
  return r - l > WAY ? [m - WAY / 2, m + WAY / 2] : [l, r];
}
// The column's way: the leader's places from one end of the walkway until
// the last of the column (tail px behind) is at the other, going d, and the
// time at each, s; slower while the leader is on a slope of the hill.
function journey(l, r, hx, d, tail, P) {
  const X0 = d > 0 ? l + 24 : r - 24, X1 = d > 0 ? r - 24 + tail : l + 24 - tail;
  const slope = (x) => { const u = (x - hx) / 2; return hx != null && ((u > 0 && u < HILL.ramp) || (u > HILL.w - HILL.ramp && u < HILL.w)); };
  const n = Math.max(2, Math.ceil(Math.abs(X1 - X0) / 4) + 1), xs = [], ts = [0];
  for (let i = 0; i < n; i++) xs.push(X0 + ((X1 - X0) * i) / (n - 1));
  for (let i = 1; i < n; i++) ts.push(ts[i - 1] + Math.abs(xs[i] - xs[i - 1]) / (P.speed * (slope(xs[i]) ? P.climb : 1)));
  return { X0, X1, xs, ts };
}

// ---- decorations
// The card for a decoration d (its spec): the one it is on already, else of
// those that fit (ok) the one where it covers least of what is drawn above
// (nothing, on a blank spot), the top ones first among equals; low down on
// the screen only when no other fits. → [card] or []
function quietPick(cards, d, ok) {
  const chosen = d.data.cards, was = cards.find((c) => chosen.has(c.el));
  if (was) return [was];
  const fit = byTop(cards, ok), up = fit.filter((c) => c.top < innerHeight * 0.85), need = spotNeed(d);
  const list = (up.length ? up : fit).map((c) => ({ c, cost: Math.round(blankCost(c, need) / 100) }));
  const c = blankFirst(list.sort((p, q) => p.cost - q.cost).map((x) => x.c), d)[0];
  if (!c) return [];
  chosen.clear();
  chosen.add(c.el);
  return [c];
}
const cardOfDecor = (d) => { const b = propLive(d) && firstBox(d); return b ? b.card.el : null; };
function hillDecor(run, X) {
  const sp = X.S.hill;
  return run.decorate({
    id: "gr-hill", zone: "centre-top", at: 0.62, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: { cards: new Set(), f: 0, dim: false },
    pick: (cards, d) => {
      const r = quietPick(cards, d, (c) => c.width >= sp.w + 90);
      return r.length ? r : quietPick(cards, d, (c) => c.width >= sp.w + 16);
    },
    draw: (box) => {
      const { f, dim } = box.data, [cx, , ch] = HILL.church, y0 = HILL.h - HILL.knoll - ch;
      box.el.innerHTML = frameHtml(dim ? X.S.hillDusk : sp, f, 0, 0, { attrs: "data-hill" })
        + (f & 2 ? steadyGlowHtml(76, (cx + 17) * 2, (y0 + 23) * 2, { opacity: 0.5, attrs: "data-window-glow" }) + steadyGlowHtml(36, (cx + 5) * 2, (y0 + 13) * 2, { opacity: 0.5 }) : "");
    },
    grow: fadeIn,
    keep: () => plan(run.ctx()).hill,
  });
}
// The horses at their place: the pair being plaited, or the one that dozes.
const STAND_AT = [20, 104];
function standDecor(run, X) {
  const sp = X.S.stand_bay, w = STAND_AT[1] + sp.w;
  return run.decorate({
    id: "gr-stand", zone: "centre-top", at: 0.35, w, h: sp.h, inset: 8, sink: 2,
    data: { cards: new Set(), deck: 0, pair: 0, cover: 0, doze: false },
    pick: (cards, d) => {
      const hill = cardOfDecor(X.W.hill);
      const r = quietPick(cards, d, (c) => c.el !== hill && c.width >= w + 20);
      return r.length ? r : quietPick(cards, d, (c) => c.width >= w);
    },
    draw: (box) => {
      const D = box.data, f = standFrame(D.doze ? null : D.deck, D.cover);
      box.el.innerHTML = STAND_AT.slice(0, D.doze ? 1 : 2).map((x, i) => frameHtml(X.S[`stand_${PAIRS[D.pair % PAIRS.length][i]}`], f, x, 0, { attrs: "data-horse" })).join("");
    },
    grow: fadeIn,
    keep: () => ["plait", "doze"].includes(plan(run.ctx()).scene),
  });
}
// The dancers' place: the paving, with the arcade over it when it is wet.
function squareDecor(run, X, wet) {
  const sp = wet ? X.S.arcade : X.S.paving, pave = X.S.paving;
  return run.decorate({
    id: wet ? "gr-arcade" : "gr-square", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 4, sink: 2,
    data: { cards: new Set(), snow: X.P.snow },
    pick: (cards, d) => {
      const r = quietPick(cards, d, (c) => c.width >= sp.w + 120);
      return r.length ? r : quietPick(cards, d, (c) => c.width >= sp.w + 8);
    },
    draw: (box) => {
      box.el.innerHTML = frameHtml(pave, wet ? 2 : box.data.snow ? 1 : 0, 0, sp.h - pave.h, { attrs: "data-paving" }) + (wet ? frameHtml(sp, 0, 0, 0, { attrs: "data-arcade" }) : "");
    },
    grow: fadeIn,
    keep: () => { const P = plan(run.ctx()); return P.scene === "dance" && P.arcade === wet; },
  });
}
// A decoration's picture (frame f of sp, at x in its box b) once more on the
// stage, over the people there: they pass behind it. It lies on the
// decoration's own pixel for pixel. → the element
function inFront(X, sp, f, b, x, attrs) {
  const el = frameEl(sp, f, 0, 0, { attrs });
  el.style.transform = `translate(${Math.round(b.x + x)}px,${Math.round(b.y)}px)`;
  X.run.stage.appendChild(el);
  return el;
}

// ---- people
function dressPerson(X, el, kind) {
  const { run, S } = X;
  LOOKS.dress(run, el, X.look, { umbrella: [-16, -14], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, mouth: [6, 11] });
}
function lantern(X, el, x, y) {
  X.run.wear(el, X.S.lantern, x, y, "lantern");
  el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(40, x + 3, y + 5, { opacity: 0.45, attrs: "data-lantern-glow" }));
}
// Where breath starts: px from the picture's middle the way it faces, and
// from its top: the horses' muzzles.
const MUZZLE = { leader: [15, 14], rider: [26, 22], team: [[36, 14], [22, 18]], stand: [54, 14], doze: [54, 25] };
// What a member of a procession wears for the weather.
function dressRig(X, el, name, d) {
  const { run, S, P, look } = X, snow = look.acc === "snow";
  // the puff goes on ahead: the horse walks after it
  const breathe = (at, every) => { if (P.breath) follow(run, el, breather(run, at, { every, puff: { dx: 14 * d, spread: 4, ms: 420 } }), 200); };
  if (name === "wagon") { if (snow) run.wear(el, S.wagonSnow, null, null, "snow"); return; }
  if (name === "team") {
    if (snow) run.wear(el, S.teamSnow, null, null, "snow");
    breathe(MUZZLE.team, 1300);
    return;
  }
  if (snow) run.wear(el, name === "leader" ? S.ledSnow : S.riderSnow, null, null, "snow");
  if (name === "leader") {
    if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, 54, -12, "umbrella");
    if (P.lantern) lantern(X, el, 68, 22);
    breathe(MUZZLE.leader, 1500);
  } else breathe(MUZZLE.rider, 1700);
}

// ---- the procession
// Members of list walking one behind the other from the near end of card c
// (or the bottom of the screen) to the far end, going d; on the hill's box hb
// they take its path. → true if they all got across.
async function process(X, C, list, c, d, hb) {
  const { S, P } = X, at = offsets(list);
  const M = list.map(({ name, key, w }, i) => {
    const sp = S[key.startsWith("led") || key.startsWith("rider") || key === "team" ? `${key}${P.blanket ? 1 : 0}` : key];
    const a = C.actor(sp, name, { n: 4, cycle: 620, dress: (el) => dressRig(X, el, name, d) });
    a.el.style.opacity = "0";
    return { a, name, w, off: at[i] };
  });
  const team = M.find((m) => m.name === "team");
  const el = c ? c.l : -100, er = c ? c.r : innerWidth + 100, top = c ? c.top : innerHeight - 2;
  const [l, r] = walkway(el, er, hb ? hb.x : null), hx = hb ? hb.x : 0, onHill = (x) => !!hb && x > hx && x < hx + HILL.w * 2;
  // the ground under a picture w px wide: the lower of its two ends, so that
  // no hoof hangs over the slope
  const path = (x) => (onHill(x) ? Math.round(pathHeight((x - hx) / 2) * 2) : 0), ground = (x, w) => top - Math.min(path(x - w * 0.35), path(x + w * 0.35));
  // gone at the ends of the way, solid 14 px further in at a card's end, 40
  // px where the way ends before the card does
  const inL = l > el ? 40 : 14, inR = r < er ? 40 : 14;
  const vis = (x, w) => Math.max(0, Math.min(1, (x - l - w * 0.3) / inL, (r - x - w * 0.3) / inR));
  const { X1, xs, ts } = journey(l, r, hb ? hx : null, d, at[at.length - 1], P), n = xs.length;
  const T = ts[n - 1];
  const moves = M.map(({ a, name, w, off }) => {
    // the wagon is never more solid than the team that draws it, except where
    // the way ends off the screen: there it rolls out of sight after the team
    const solid = (cx) => (name === "wagon" && r <= innerWidth ? Math.min(vis(cx, w), vis(cx + d * (off - team.off), team.w)) : vis(cx, w));
    C.pose(a, -1, d);
    const kf = xs.map((x, i) => { const cx = x - d * off; return { ...C.at(a, cx, ground(cx, w)), opacity: Math.round(solid(cx) * 100) / 100, offset: ts[i] / T }; });
    a.x = X1 - d * off;
    return C.move(a.el, kf, T * 1000);
  });
  return (await Promise.all(moves)).every(Boolean);
}
// A card for a column of led horses or the dance: the widest without the
// show's hill, else the widest.
function widestCard(run, X, minW) {
  const all = blankFirst(DECOR.forPass(run.owner).filter((k) => k.room >= 56 && k.r - k.l >= minW).sort((p, q) => q.r - q.l - (p.r - p.l)), { w: minW, up: 48 });
  return all.find((k) => k.el !== cardOfDecor(X.W.hill)) || all[0] || null;
}
async function column(X, list, c, d, hb) {
  const L = c ? cardLeg(c, d, 6) : null;
  return castPass(X.run, { side: d, legs: L ? [L] : null }, async (C) => { await process(X, C, list, c, d, hb); });
}

// ---- the scenes
function rideScene(X) {
  const { run, W } = X, hb = propLive(W.hill) && firstBox(W.hill);
  const c = hb && DECOR.forPass(run.owner).find((k) => k.el === hb.card.el);
  return column(X, TRAIN, c || widestCard(run, X, 200), 1, c ? hb : null);
}
const HOME = [member("leader", "led_bay", 78), member("leader", "led_chestnut", 78)];
function homeScene(X) {
  const c = widestCard(X.run, X, 160);
  return column(X, innerWidth < 600 ? HOME.slice(0, 1) : HOME, c, X.side, null);
}
function lateScene(X) {
  const c = widestCard(X.run, X, 160);
  return column({ ...X, P: { ...X.P, speed: X.P.speed * 0.75 } }, [member("leader", "led_brown", 78)], c, X.side, null);
}
// Dawn: two people walk in before the horses, stand at their shoulders, both
// feet on the card, plait the mane and put its flowers in, then go to the
// tail, plait it and leave. From a pair already begun they go on where the
// date left it. Their umbrellas are down while their hands work.
const GROOM = { neck: 20, tail: -6, touch: 1500 };
async function plaitScene(X) {
  const { run, S, W, D, P } = X, b = propLive(W.stand) && firstBox(W.stand);
  const c = b && DECOR.forPass(run.owner).find((k) => k.el === b.card.el);
  if (!c) return column(X, [member("leader", "led_bay", 78)], widestCard(run, X, 100), X.side, null);
  const L = cardLeg(c, 1, 6);
  return castPass(run, { side: 1, legs: [L], stand: FR.stand }, async (C) => {
    const who = ["woman", "man"].map((kind) => C.actor(S[kind], "groom", { dress: (el) => dressPerson(X, el, kind) }));
    const each = (f) => Promise.all(who.map((a, i) => f(a, b.x + STAND_AT[i], i)));
    const umbrellas = (up) => who.forEach((a) => LOOKS.stow(a.el, "umbrella", !up));
    const breathe = () => { if (P.breath) STAND_AT.forEach((x) => breath(run, b.x + x + MUZZLE.stand[0], b.y + MUZZLE.stand[1], { dx: 2 })); };
    // one more step of the decoration
    const touch = () => {
      const deck = nextDeck(D.st.deck);
      diaryMark(D, "deck", deck);
      if (propLive(W.stand)) propSet(run, W.stand, { deck }, false);
      breathe();
    };
    // the far one goes first, so nobody walks through the other
    await each((a, x, i) => C.wait(i ? 0 : 900).then((go) => go && C.drop(a, L, L.x0, 1)).then((go) => go && C.walk(a, L, x + GROOM.neck)));
    umbrellas(false);
    while ((D.st.deck | 0) < DECKED - 1) {
      await $(C.hold(who.map((a, i) => [a, i ? [FR.low, FR.up] : [FR.up, FR.low], 1]), GROOM.touch, 380));
      touch();
    }
    await $(C.hold(who.map((a) => [a, FR.stand, 1]), 500));
    await each((a, x) => C.walk(a, L, x + GROOM.tail));
    await $(C.hold(who.map((a) => [a, [FR.tail, FR.low], 1]), GROOM.touch, 380));
    touch();
    umbrellas(true);
    await $(C.hold(who.map((a) => [a, FR.stand, 1]), 1300));
    await each((a, x, i) => C.wait(i ? 0 : 500).then((go) => go && C.walk(a, L, L.x1)).then((go) => go && C.exit(a, 1)));
  });
}
// The small hours: nothing but the horse dozing; it breathes in the cold.
async function dozeScene(X) {
  const { run, W, P } = X;
  for (let k = 0; k < 4; k++) {
    const b = propLive(W.stand) && firstBox(W.stand);
    if (P.breath && b && DECOR.state === "shown") breath(run, b.x + STAND_AT[0] + MUZZLE.doze[0], b.y + MUZZLE.doze[1], { dx: 2 });
    if (!(await run.sleep(1900))) return;
  }
}
// The afternoon: the chain comes in from the card's end onto the paving,
// curls round to a ring that turns, opens for a figure, closes again and
// turns back, opens and goes on. The arcade's front stands before them.
async function danceScene(X) {
  const { run, S, W, look } = X, sp = S.dancers;
  const sq = propLive(W.square) && firstBox(W.square);
  const c = (sq && DECOR.forPass(run.owner).find((k) => k.el === sq.card.el)) || widestCard(run, X, sp.w + 8);
  const stage = c || { l: 0, r: innerWidth, top: innerHeight - 2 }, on = sq && c && sq.card.el === c.el;
  const half = sp.w / 2, mid = Math.max(stage.l + half + 2, Math.min(stage.r - half - 2, on ? sq.x + sq.w / 2 : (stage.l + stage.r) / 2));
  const L = c ? cardLeg(c, X.side, 6) : null;
  const front = { el: null }, uncover = () => { if (front.el) front.el.remove(); front.el = null; };
  return castPass(run, { side: X.side, legs: L ? [L] : null, halt: uncover }, async (C) => {
    const a = C.actor(sp, "dancers", { n: 2, cycle: 700, dress: (el) => { if (look.acc === "snow") run.wear(el, S.dancersSnow, null, null, "snow"); } });
    if (on && X.P.arcade) front.el = inFront(X, S.arcade, 0, sq, 0, "data-arcade-front");
    const y = stage.top, d = X.side, way = 180;
    const x0 = Math.max(stage.l + half - 20, Math.min(stage.r - half + 20, mid - d * way)), x1 = Math.max(stage.l + half - 20, Math.min(stage.r - half + 20, mid + d * way));
    const at = (x, o) => ({ ...C.at(a, x, y), opacity: o }), ms = (x) => Math.max(1200, Math.abs(x - mid) / 0.05);
    try {
      C.place(a, x0, y, 1);
      a.el.style.opacity = "0";
      C.pose(a, -1, 1);
      await $(C.move(a.el, [at(x0, 0), { ...at(x0 + (mid - x0) * 0.25, 1), offset: 0.25 }, at(mid, 1)], ms(x0)));
      a.x = mid;
      a.el.style.opacity = "1";
      const steps = [DF.step, DF.step + 1], close = DF.curl, open = close.slice().reverse(), back = DF.ring.slice().reverse();
      for (const ring of [DF.ring, back]) {
        await $(C.hold([[a, DF.chain, 1]], 500));
        await $(C.hold([[a, close]], 240 * close.length, 240));
        await $(C.hold([[a, ring]], 180 * ring.length * (ring === back ? 2 : 4), 180));
        await $(C.hold([[a, open]], 240 * open.length, 240));
        if (ring !== back) await $(C.hold([[a, steps]], 2000, 400));
      }
      await $(C.hold([[a, DF.chain]], 500));
      C.pose(a, -1, 1);
      await $(C.move(a.el, [at(mid, 1), { ...at(mid + (x1 - mid) * 0.75, 1), offset: 0.75 }, at(x1, 0)], ms(x1)));
      a.el.style.opacity = "0";
    } finally { uncover(); }
  });
}

// ---- one sequence
const SCENE_FN = { doze: dozeScene, plait: plaitScene, ride: rideScene, dance: danceScene, home: homeScene, late: lateScene };
async function play(run, ctx) {
  const S = sprites(), W = run.gr || (run.gr = {}), D = diaryOf(run, "grDate", { step: 0 });
  const side = D.step++ % 2 ? -1 : 1, P = plan(ctx);
  const X = { run, S, P, D, W, side, look: LOOKS.of(ctx) };
  if (P.hill) {
    const f = hillFrame(P.snow, P.lit, P.priest);
    if (!propLive(W.hill, true)) W.hill = hillDecor(run, X);
    propSet(run, W.hill, { f, dim: P.dim }, false);
  }
  if (P.scene === "plait" || P.scene === "doze") {
    const doze = P.scene === "doze";
    if (!doze) for (const [k, v] of Object.entries(dawnStart(D.st))) diaryMark(D, k, v);
    const data = { deck: doze ? 0 : D.st.deck, pair: doze ? 0 : D.st.pair, cover: P.cover, doze };
    const laid = propLive(W.stand, true);
    if (!laid) W.stand = standDecor(run, X);
    // the next pair takes the place of the one standing there by a
    // cross-fade, not in a cut
    if (laid && laid.data.pair !== data.pair) {
      const { pair, ...rest } = data;
      Object.assign(laid.data, rest);
      fadeFrame(run, laid, pair, 1200, "pair");
    } else propSet(run, W.stand, data);
  }
  if (P.scene === "dance") {
    if (W.wet !== P.arcade || !propLive(W.square, true)) { W.square = squareDecor(run, X, P.arcade); W.wet = P.arcade; }
    propSet(run, W.square, { snow: P.snow }, false);
  }
  if (!(await run.settle(1500))) return;
  await SCENE_FN[P.scene](X);
  // after the last horse nobody comes (to the end of a window)
  await run.sleep(P.scene === "late" ? 45000 : 1200);
}

defineSeason({
  id: "georgiritt-de",
  name: "Georgiritt",
  aka: ["Traunsteiner Georgiritt"],
  since: "0.3.4",
  version: 3,
  cultures: ["germany"],
  region: ["Bavaria"],
  date: DATE.westernEaster(1), // Easter Monday
  // One day: the inviting round has no named day, and Easter Sunday is the
  // Easter show's.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the riders", select: '[data-sf-actor="rider"]' },
    decor: { name: "the church on its hill", id: "gr-hill", min: 1 },
  },
  internals: {
    GR_PAL, DUSK_PAL, GROOM, ART, sprites, SCENES, HILL, DANCE, DANCE_AT, DF, RING_GAP, ARCADE, TRAIN, FR, DECKED, PAIRS, MUZZLE, DANCER, PRIEST, MAN, WOMAN,
    plan, sceneOf, offsets, nextDeck, dawnStart, walkway, journey, pathHeight, knollHeight, dancePlaces, onHead, swordsOf, danceRows, horseRows, riderRows, ledRows, teamRows, wagonRows, hillRows, hillFrame, standFrame, arcadeRows, WINDOWS, dimmed, pavingRows,
  },
});
} // end of the show's own code
}
