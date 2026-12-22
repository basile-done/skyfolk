// georgiritt-de: the Georgiritt of Traunstein (Easter Monday, no lead-up or afterglow; in the morning a man leads a horse with a flower-decked mane, riders, and a team with a plain wagon climb the hill path past the small church, a priest standing still at its door; in the afternoon six dancers come as a chain of swords held point to hilt, close into a ring, turn, open and close again; at dawn manes are plaited; at dusk and night the horses are led home)
//
// One day, the ride in honour of Saint George, who is not drawn. The blessing
// is not acted: the priest only stands. The swords stay low, hand to hand.
// The cell of the day:
//   small hours  one horse dozes at its place, the church on its hill.
//   dawn         two people plait the horses' manes, a flower at a time.
//   morning      the ride up the hill path to the church.
//   afternoon    the sword dance on a card without the hill.
//   dusk         the horses are led home.
//   night        one last horse is led home with a lantern; then nobody.
// Weather: blankets on the horses in rain, a storm, snow and exceptional
// weather; the dancers under arcades in rain and storms; a slower climb on a
// white hill; breath in the cold; lanterns at night and in fog; a lit church
// window from dusk and in fog. Nothing stops the ride.

// ---- art
const GR_PAL = {
  ...PAL,
  c: "#8a4b2a", D: "#5e321c", // bay: near and far legs
  h: "#b06a33", i: "#764420", // chestnut
  q: "#4a3b34", t: "#2f2521", // dark brown
  M: "#2b1d14", // mane and tail
  J: "#e8d9b0", // the plaits
  P: "#e86a8a", // pink flowers
  K: "#2f3138", Q: "#1f2026", // dark coats; hats
  j: "#4a4d57", // trousers
  G: "#d9a520", S: "#cfd6df", // the sword: guard, blade
  N: "#3d5a48", E: "#2c4035", // a wool blanket
  B: "#9a6a3a", W: "#6d4a28", // the wagon's planks and rails
  U: "#efe6d2", V: "#9a4a32", C: "#4f5a62", L: "#ffe38a", // the church: walls, roofs, cross, lit window
  F: "#4f8a45", H: "#6ea855", I: "#dbe3ee", T: "#d8c092", // the hill behind, in front, the path
  Z: "#c9bfae", z: "#a89d8a", // the arcade's stone
  Y: "#fff2b0", // lantern light
};
const A = (frames, o = {}) => ({ frames, pal: GR_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });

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
const FLOWERS = [[17, 1, "r"], [14, 4, "n"], [11, 6, "P"]];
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
const FLOWERS_DOZE = [[20, 8, "r"], [16, 6, "n"], [12, 6, "P"]];
// One horse. o: gait (0–3 walk, 4 stand), flowers (0–3 in the mane, 4 also
// the tail), blanket, coat (near, far), doze (head hung, the eye shut).
function horseRows(o = {}) {
  const g = grid(26, 18), coat = o.coat || "c", far = o.far || "D";
  const legs = GAIT[o.gait == null ? 4 : o.gait];
  legs.forEach(([hx, fx, lift], k) => {
    const ch = k < 2 ? far : coat, foot = 17 - lift;
    line(g, hx, 11, fx, foot, ch);
    line(g, hx + 1, 11, fx + 1, foot, ch);
    hl(g, fx, fx + 1, foot, "k");
  });
  (o.doze ? HORSE_DOZE : HORSE_TOP).forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y, ch === "X" ? coat : ch)));
  // the plaited tail: light knots down it
  for (const y of [10, 12]) hl(g, 0, 1, y, "J");
  const fl = o.flowers || 0;
  // the plaits along the neck's crest: a light knot between the flowers
  for (const [x, y] of o.doze ? [[14, 5], [18, 7]] : [[15, 3], [13, 5]]) px(g, x, y, "J");
  (o.doze ? FLOWERS_DOZE : FLOWERS).slice(0, fl).forEach(([x, y, c]) => { hl(g, x - 1, x + 1, y, c); px(g, x, y - 1, c); px(g, x, y + 1, c); px(g, x, y, "y"); });
  if (fl > 3) { hl(g, 1, 3, 8, "r"); px(g, 2, 7, "r"); px(g, 2, 9, "r"); px(g, 2, 8, "y"); }
  if (o.blanket) { for (let y = 6; y <= 10; y++) hl(g, 4, 12, y, "N"); hl(g, 4, 12, 11, "E"); }
  // the eye shut
  if (o.doze) px(g, 22, 9, "M");
  return out(g);
}
// The horse at its place: flowers 0–4, blanket, dozing.
const standFrame = (flowers, blanket, doze) => (flowers * 2 + (blanket ? 1 : 0)) * 2 + (doze ? 1 : 0);
function standRows(coat, far) {
  const f = [];
  for (let n = 0; n <= 4; n++) for (const blanket of [false, true]) for (const doze of [false, true]) f[standFrame(n, blanket, doze)] = horseRows({ coat, far, flowers: n, blanket, doze });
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
  let rows = stamp(blank(26, 23), horseRows({ gait, coat, far, flowers: 4 }), 0, 5);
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
// Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 and 8 the hands up to a mane.
function personRows(head, legs) {
  const H = (l, body = BODY) => [...head, ...body, ...legs(l)];
  const reach = fr(BODY, { 0: "..KKnKKKss", 1: "..KKKKKKK.", 4: "..KKKKK..." });
  // the hands higher: up past the chin
  const high = fr(BODY, { 0: "..KKnKKK..", 1: "..KKKKK...", 4: "..KKKKK..." });
  const raised = fr(head, { 5: fr([head[5]], {})[0].slice(0, 8) + "ss", 6: head[6].slice(0, 7) + "KK." });
  return [H("a"), H("b"), H("a"), H("b"), H("jump"), H("a"), H("b"), [...raised, ...high, ...legs("b")], H("b", reach)];
}
const MAN = personRows(HEAD_M, (l) => LEGS[l]);
const WOMAN = personRows(HEAD_W, (l) => (l === "a" ? fr(SKIRT, { 3: "..j....j..", 4: "..kk...kk." }) : SKIRT));
const FR = { jump: 4, slip: 5, stand: 6, up: 7, low: 8 };
// A man leading a horse (38 × 19): the horse behind, the man at its head,
// the rein in the hand he holds back. Frames 0–3 walk, 4 stand.
function ledRows(gait, coat, far, blanket) {
  let rows = stamp(blank(38, 19), horseRows({ gait, coat, far, flowers: 4, blanket }), 0, 1);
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
  let rows = stamp(blank(36, 20), horseRows({ gait: other, coat: "q", far: "t", flowers: 4, blanket }), 10, 0);
  rows = stamp(rows, horseRows({ gait, coat: "h", far: "i", flowers: 4, blanket }), 3, 2);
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
// Six dancers in one picture (96 × 36), each holding the hilt of a sword in
// one hand, its point in the next one's: a chain, or closed to a ring.
const DANCE = { w: 96, h: 36, n: 6, rx: 36, ry: 10, gap: 16 };
const DANCER = [
  "..QQQQQ..", "..QQQQQ..", "QQQQQQQQQ", "..sksks..", "..sssss..", "...nnn...", ".KKKnKKK.",
  "sKKKKKKKs", ".KKKKKKK.", "..KKKKK..", "..jj.jj..", "..jj.jj..", "..jj.jj..", "..kk.kk..",
];
const DANCER_STEP = fr(DANCER, { 10: "..jj.jj..", 11: ".jj...jj.", 12: ".kk...jj.", 13: "......kk." });
// A straight sword from the hand that holds the hilt to the hand that holds
// the point: the grip and its guard, the blade, the point.
function sword(g, x0, y0, x1, y1) {
  line(g, x0, y0, x1, y1, "S");
  const len = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / len, uy = (y1 - y0) / len;
  const at = (k) => [Math.round(x0 + ux * k), Math.round(y0 + uy * k)];
  px(g, x0, y0, "a");
  const [gx, gy] = at(2);
  line(g, gx + Math.round(uy * 1.5), gy - Math.round(ux * 1.5), gx - Math.round(uy * 1.5), gy + Math.round(ux * 1.5), "G");
  px(g, x1, y1, "n");
}
// Where the dancers stand: a chain (their feet on one line, every second one
// lifted by `bob`) or a ring turned by `turn` (in dancers).
function dancePlaces(shape, turn = 0, bob = 0) {
  const { w, h, n, rx, ry, gap } = DANCE;
  return Array.from({ length: n }, (_, i) => {
    if (shape === "chain") return { x: Math.round(w / 2 + (i - (n - 1) / 2) * gap), y: h - 1 - (i % 2 === bob - 1 ? 2 : 0), step: (i + bob) % 2 };
    const a = ((i + turn) / n) * Math.PI * 2;
    return { x: Math.round(w / 2 + rx * Math.cos(a)), y: Math.round(h - 1 - ry + ry * Math.sin(a)), step: (i + Math.round(turn * 2)) % 2 };
  });
}
// The swords of a shape: from dancer i's hand (the hilt) to the hand of the
// next one (the point). A ring closes; a chain's last holds his own, point
// down.
function swordsOf(shape, at) {
  const hand = (p, q) => [p.x + (q.x >= p.x ? 4 : -4), p.y - 6];
  const list = [];
  for (let i = 0; i < at.length; i++) {
    const p = at[i], q = at[(i + 1) % at.length];
    if (shape === "chain" && i === at.length - 1) list.push({ from: [p.x + 5, p.y - 6], to: [p.x + 5, p.y - 1], y: p.y });
    else list.push({ from: hand(p, q), to: hand(q, p), y: Math.max(p.y, q.y) });
  }
  return list;
}
function danceRows(shape, turn, bob) {
  const g = grid(DANCE.w, DANCE.h), at = dancePlaces(shape, turn, bob);
  const things = at.map((p) => ({ y: p.y, draw: () => (p.step ? DANCER_STEP : DANCER).forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, p.x - 4 + x, p.y - 13 + y, c))) }));
  for (const s of swordsOf(shape, at)) things.push({ y: s.y + 0.5, draw: () => sword(g, ...s.from, ...s.to) });
  things.sort((a, b) => a.y - b.y).forEach((t) => t.draw());
  return out(g);
}
// Frames: 0–1 the chain walking, 2–3 the chain's figure, 4–9 the ring turning.
const RING_FRAMES = 6;
const DANCERS = [
  danceRows("chain", 0, 0), danceRows("chain", 0, 1), danceRows("chain", 0, 1), danceRows("chain", 0, 2),
  ...Array.from({ length: RING_FRAMES }, (_, f) => danceRows("ring", f / RING_FRAMES, 0)),
];
// Snow on the dancers' and walkers' hats: white on the top pixel of each hat.
const hatSnow = (frames) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2);
  f.forEach((r, y) => [...r].forEach((c, x) => { if (c === "Q" && (!y || f[y - 1][x] === ".")) px(g, x + 1, y + 1, "n"); }));
  return out(g);
});

// ---- the church on its hill (112 × 45): a knoll behind with the small
// church (the plain cross on its tower), a lower bank in front with the path
// the horses walk, a branch of it going up to the church door.
const HILL = { w: 112, h: 45, path: 6, ramp: 30, knoll: 17, church: [58, 34, 28], priest: 52 };
// The path's height over the card (art px) at column x of the hill.
const pathHeight = (x) => (x <= 0 || x >= HILL.w ? 0 : HILL.path * Math.min(1, x / HILL.ramp, (HILL.w - x) / HILL.ramp));
// The knoll's height: flat under the priest and the church.
const knollHeight = (x) => (x < 14 || x > HILL.w ? 0 : x < 48 ? (HILL.knoll * Math.sin(((x - 14) / 34) * (Math.PI / 2))) : x <= 96 ? HILL.knoll : HILL.knoll * Math.cos(((x - 96) / (HILL.w - 96)) * (Math.PI / 2)));
// o: snow, lit (a window of the church), priest (he stands by the door).
function hillRows(o = {}) {
  const g = grid(HILL.w, HILL.h), [cx0, cw, ch] = HILL.church, base = HILL.h - HILL.knoll;
  const grass = o.snow ? ["I", "n"] : ["F", "H"];
  for (let x = 0; x < HILL.w; x++) {
    const k = Math.round(knollHeight(x + 0.5));
    for (let y = HILL.h - k; y < HILL.h; y++) px(g, x, y, grass[0]);
  }
  let church = churchRows(cw, ch, { nave: 8, lit: o.lit ? 1 : undefined });
  if (o.snow) church = roofSnow(church, "V", 3);
  church.forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, cx0 + x, base - ch + y, c)));
  if (o.priest) PRIEST.forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, HILL.priest + x, base - PRIEST.length + y, c)));
  for (let x = 0; x < HILL.w; x++) {
    const p = Math.round(pathHeight(x + 0.5));
    for (let y = HILL.h - p; y < HILL.h; y++) px(g, x, y, grass[1]);
    px(g, x, HILL.h - Math.max(1, p), "T"); px(g, x, HILL.h - Math.max(1, p) + 1, "T");
  }
  // the branch to the door
  const door = cx0 + 3;
  for (let w = 0; w < 3; w++) line(g, 34 + w, HILL.h - HILL.path - 1, door - 1 + w, base, "T");
  return out(g);
}
const hillFrame = (snow, lit, priest) => (snow ? 4 : 0) + (lit ? 2 : 0) + (priest ? 1 : 0);
const HILLS = [];
for (const snow of [false, true]) for (const lit of [false, true]) for (const priest of [false, true]) HILLS[hillFrame(snow, lit, priest)] = hillRows({ snow, lit, priest });

// ---- the arcade (104 × 40): three round arches, open, under a tiled roof
function arcadeRows() {
  const g = grid(104, 40);
  for (let y = 0; y < 6; y++) hl(g, 4 - Math.min(4, y), 99 + Math.min(4, y), y, y % 2 ? "d" : "V");
  for (let y = 6; y < 40; y++) hl(g, 1, 102, y, "Z");
  for (const c of [18, 52, 86]) {
    for (let y = 8; y < 40; y++) for (let x = c - 14; x <= c + 14; x++) if (y >= 22 || Math.hypot(x - c, y - 22) <= 14) px(g, x, y, ".");
  }
  hl(g, 1, 102, 6, "z");
  for (const x of [1, 35, 69, 102]) { for (const dx of [-1, 0, 1, 2, 3]) { px(g, x + dx - 1, 22, "z"); px(g, x + dx - 1, 39, "z"); } }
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
  man: A(MAN), woman: A(WOMAN),
  manSnow: strip(hatSnow(MAN)), womanSnow: strip(hatSnow(WOMAN)),
  manShades: strip(shadesOn(MAN, (f, i) => [4, 5, 7])), womanShades: strip(shadesOn(WOMAN, (f, i) => [4, 4, 6])),
  ...Object.fromEntries(Object.entries(RIGS).map(([k, f]) => [k, A(f)])),
  riderSnow: strip(snowTop(RIGS.rider_bay0, { maxRow: 22 })), ledSnow: strip(snowTop(RIGS.led_bay0, { maxRow: 18 })), teamSnow: strip(snowTop(RIGS.team0, { maxRow: 19 })),
  wagon: A([0, 1, 2, 3].map(wagonRows)), wagonSnow: strip(snowTop([0, 1, 2, 3].map(wagonRows), { maxRow: 19 })),
  stand_bay: A(standRows("c", "D")), stand_chestnut: A(standRows("h", "i")),
  dancers: A(DANCERS), dancersSnow: strip(hatSnow(DANCERS)),
  hill: A(HILLS), arcade: A([arcadeRows()]), lantern: A(LANTERN),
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
    breath: band === "freezing" || band === "cold",
    speed: band === "hot" ? 28 : 34,
    climb: snow ? 0.55 : 0.8,
    hill: scene !== "dance",
    priest: scene === "ride",
    lit: lampsLit(ctx),
    lantern: ctx.phase === "night" || fam === "fog",
    arcade: scene === "dance" && wet,
    snow,
  };
}
const sceneOf = (ctx) => plan(ctx).scene;
// The procession, from the front: each its actor's name, its sprite and its
// width in px; the team draws the wagon, its traces over the wagon's pole.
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
// The plaits' flowers after one more sequence at dawn (at most 3, then the tail).
const nextFlowers = (n) => Math.min(4, (n | 0) + 1);

// ---- decorations
const cardOfDecor = (d) => { const b = propLive(d) && firstBox(d); return b ? b.card.el : null; };
function hillDecor(run, X) {
  const sp = X.S.hill;
  return run.decorate({
    id: "gr-hill", zone: "centre-top", at: 0.62, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: { cards: new Set(), f: 0 },
    pick: (cards, d) => {
      const r = keepChoice(cards, d.data.cards, 1, (c) => c.width >= sp.w + 90);
      return r.length ? r : keepChoice(cards, d.data.cards, 1, (c) => c.width >= sp.w + 16);
    },
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: "data-hill" }); },
    grow: fadeIn,
    keep: () => plan(run.ctx()).hill,
  });
}
// The horses at their place: two on a card wide enough, else one.
const STAND_AT = [{ coat: "bay", x: 0 }, { coat: "chestnut", x: 76 }];
function standDecor(run, X) {
  const sp = X.S.stand_bay, w = STAND_AT[1].x + sp.w;
  return run.decorate({
    id: "gr-stand", zone: "centre-top", at: 0.35, w, h: sp.h, inset: 8, sink: 2,
    data: { cards: new Set(), flowers: 0, blanket: false, doze: false },
    pick: (cards, d) => {
      const hill = cardOfDecor(X.W.hill);
      const r = keepChoice(cards, d.data.cards, 1, (c) => c.el !== hill && c.width >= w + 20);
      return r.length ? r : keepChoice(cards, d.data.cards, 1, (c) => c.width >= w);
    },
    draw: (box) => {
      const D = box.data, f = standFrame(D.flowers, D.blanket, D.doze);
      box.el.innerHTML = STAND_AT.slice(0, D.doze ? 1 : 2).map((h) => frameHtml(X.S[`stand_${h.coat}`], f, h.x, 0, { attrs: "data-horse" })).join("");
    },
    grow: fadeIn,
    keep: () => ["plait", "doze"].includes(plan(run.ctx()).scene),
  });
}
function arcadeDecor(run, X) {
  const sp = X.S.arcade;
  return run.decorate({
    id: "gr-arcade", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 4, sink: 2, slide: false,
    data: { cards: new Set() },
    pick: (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= sp.w + 8),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, 0, 0, 0, { attrs: "data-arcade" }); },
    grow: fadeIn,
    keep: () => plan(run.ctx()).arcade,
  });
}

// ---- people
function dressPerson(X, el, kind) {
  const { run, S } = X;
  LOOKS.dress(run, el, X.look, { umbrella: [-4, -14], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, mouth: [6, 11] });
}
function lantern(X, el, x, y) {
  X.run.wear(el, X.S.lantern, x, y, "lantern");
  el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(40, x + 3, y + 5, { opacity: 0.45, attrs: "data-lantern-glow" }));
}
// What a member of a procession wears for the weather.
function dressRig(X, el, name) {
  const { run, S, P, look } = X, snow = look.acc === "snow";
  if (name === "wagon") { if (snow) run.wear(el, S.wagonSnow, null, null, "snow"); return; }
  if (name === "team") {
    if (snow) run.wear(el, S.teamSnow, null, null, "snow");
    if (P.breath) follow(run, el, breather(run, [36, 16], { every: 1800 }), 200);
    return;
  }
  if (snow) run.wear(el, name === "leader" ? S.ledSnow : S.riderSnow, null, null, "snow");
  if (name === "leader") {
    if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, 50, -12, "umbrella");
    if (P.lantern) lantern(X, el, 68, 22);
    if (P.breath) follow(run, el, breather(run, [32, 12], { every: 1700 }), 200);
  } else if (P.breath) follow(run, el, breather(run, [26, 17], { every: 1900 }), 200);
}

// ---- the procession
// Members of list walking one behind the other from the near end of card c
// (or the bottom of the screen) to the far end, going d; on the hill's box hb
// they take its path. → true if they all got across.
async function process(X, C, list, c, d, hb) {
  const { S, P } = X, at = offsets(list);
  const M = list.map(({ name, key, w }, i) => {
    const sp = S[key.startsWith("led") || key.startsWith("rider") || key === "team" ? `${key}${P.blanket ? 1 : 0}` : key];
    const a = C.actor(sp, name, { n: 4, cycle: 620, dress: (el) => dressRig(X, el, name) });
    a.el.style.opacity = "0";
    return { a, w, off: at[i] };
  });
  const l = c ? c.l : -100, r = c ? c.r : innerWidth + 100, top = c ? c.top : innerHeight - 2;
  const hx = hb ? hb.x : 0, onHill = (x) => !!hb && x > hx && x < hx + HILL.w * 2;
  const ground = (x) => top - (onHill(x) ? Math.round(pathHeight((x - hx) / 2) * 2) : 0);
  // gone at a card's end, solid 14 px further in
  const vis = (x, w) => (c ? Math.max(0, Math.min(1, (Math.min(x - l, r - x) - w * 0.3) / 14)) : 1);
  const tail = at[at.length - 1], X0 = d > 0 ? l + 24 : r - 24, X1 = d > 0 ? r - 24 + tail : l + 24 - tail;
  // the pace of the column: slower while its head is on a slope of the hill
  const slope = (x) => { const u = (x - hx) / 2; return !!hb && ((u > 0 && u < HILL.ramp) || (u > HILL.w - HILL.ramp && u < HILL.w)); };
  const n = Math.max(2, Math.ceil(Math.abs(X1 - X0) / 4) + 1), xs = [], ts = [0];
  for (let i = 0; i < n; i++) xs.push(X0 + ((X1 - X0) * i) / (n - 1));
  for (let i = 1; i < n; i++) ts.push(ts[i - 1] + Math.abs(xs[i] - xs[i - 1]) / (P.speed * (slope(xs[i]) ? P.climb : 1)));
  const T = ts[n - 1];
  const moves = M.map(({ a, w, off }) => {
    C.pose(a, -1, d);
    const kf = xs.map((x, i) => { const cx = x - d * off; return { ...C.at(a, cx, ground(cx)), opacity: Math.round(vis(cx, w) * 100) / 100, offset: ts[i] / T }; });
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
  const c = hb ? DECOR.forPass(run.owner).find((k) => k.el === hb.card.el) : widestCard(run, X, 200);
  return column(X, TRAIN, c || null, 1, c ? hb : null);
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
// Dawn: two people walk in, each to a horse's shoulder, plait and put a
// flower in its mane.
async function plaitScene(X) {
  const { run, S, W, D } = X, b = propLive(W.stand) && firstBox(W.stand);
  const c = b && DECOR.forPass(run.owner).find((k) => k.el === b.card.el);
  if (!c) return column(X, [member("leader", "led_bay", 78)], widestCard(run, X, 100), X.side, null);
  const L = cardLeg(c, 1, 6);
  return castPass(run, { side: 1, legs: [L], stand: FR.stand }, async (C) => {
    const who = ["woman", "man"].map((kind) => C.actor(S[kind], "groom", { dress: (el) => dressPerson(X, el, kind) }));
    // each stands at its horse's side, the hands at the mane (about art column
    // 10 of the horse), the neck and head clear of it
    const spots = STAND_AT.map((h) => b.x + h.x + 12);
    // the far one goes first, so nobody walks through the other
    await Promise.all(who.map((a, i) => C.wait(i ? 0 : 900).then((go) => go && C.drop(a, L, L.x0, 1)).then((go) => go && C.walk(a, L, spots[i])).then((go) => { if (go) C.pose(a, FR.stand, 1); })));
    for (let k = 0; k < 2; k++) {
      await $(C.hold(who.map((a) => [a, [FR.up, FR.low]]), 2400, 420));
      const flowers = nextFlowers(D.st.flowers);
      diaryMark(D, "flowers", flowers);
      if (propLive(W.stand)) propSet(run, W.stand, { flowers }, false);
    }
    await $(C.hold(who.map((a) => [a, FR.stand]), 900));
    await Promise.all(who.map((a, i) => C.wait(i ? 500 : 0).then((go) => go && C.walk(a, L, L.x1)).then((go) => go && C.exit(a, 1))));
  });
}
// The small hours: nothing but the horse dozing; it breathes in the cold.
async function dozeScene(X) {
  const { run, W, P } = X;
  for (let k = 0; k < 4; k++) {
    const b = propLive(W.stand) && firstBox(W.stand);
    if (P.breath && b && DECOR.state === "shown") breath(run, b.x + 54, b.y + 25, { dx: 2 });
    if (!(await run.sleep(1900))) return;
  }
}
// The afternoon: the chain comes in, closes to a ring that turns, opens for
// a figure, closes again and turns, opens and goes on.
async function danceScene(X) {
  const { run, S, W, look } = X, sp = S.dancers;
  const arc = propLive(W.arcade) && firstBox(W.arcade);
  const c = (arc && DECOR.forPass(run.owner).find((k) => k.el === arc.card.el)) || widestCard(run, X, sp.w + 8);
  const stage = c || { l: 0, r: innerWidth, top: innerHeight - 2 };
  const half = sp.w / 2, mid = Math.max(stage.l + half + 2, Math.min(stage.r - half - 2, arc && c && arc.card.el === c.el ? arc.x + arc.w / 2 : (stage.l + stage.r) / 2));
  const L = c ? cardLeg(c, X.side, 6) : null;
  return castPass(run, { side: X.side, legs: L ? [L] : null }, async (C) => {
    const a = C.actor(sp, "dancers", { n: 2, cycle: 600, dress: (el) => { if (look.acc === "snow") run.wear(el, S.dancersSnow, null, null, "snow"); } });
    const y = stage.top, d = X.side, x0 = mid - d * Math.min(70, Math.max(0, (stage.r - stage.l) / 2 - half));
    const at = (x, o) => ({ ...C.at(a, x, y), opacity: o });
    C.place(a, x0, y, 1);
    a.el.style.opacity = "0";
    C.pose(a, -1, 1);
    await $(C.move(a.el, [at(x0, 0), { ...at(x0 + (mid - x0) * 0.2, 1), offset: 0.2 }, at(mid, 1)], 2400));
    a.x = mid;
    a.el.style.opacity = "1";
    const ring = Array.from({ length: RING_FRAMES }, (_, i) => 4 + i);
    await $(C.hold([[a, 2, 1]], 700));
    await $(C.hold([[a, ring]], 5600, 200));
    await $(C.hold([[a, [2, 3]]], 2800, 420));
    await $(C.hold([[a, ring.slice().reverse()]], 4200, 200));
    await $(C.hold([[a, 2]], 700));
    const x1 = mid + (mid - x0);
    C.pose(a, -1, 1);
    await $(C.move(a.el, [at(mid, 1), { ...at(mid + (x1 - mid) * 0.8, 1), offset: 0.8 }, at(x1, 0)], 2400));
    a.el.style.opacity = "0";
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
    propSet(run, W.hill, { f }, false);
  }
  if (P.scene === "plait" || P.scene === "doze") {
    const data = { flowers: P.scene === "doze" ? 4 : D.st.flowers | 0, blanket: P.blanket, doze: P.scene === "doze" };
    if (!propLive(W.stand, true)) W.stand = standDecor(run, X);
    propSet(run, W.stand, data, false);
  }
  if (P.arcade && !propLive(W.arcade, true)) W.arcade = arcadeDecor(run, X);
  if (!(await run.settle(1500))) return;
  await SCENE_FN[P.scene](X);
  // the square is left empty a while at night
  await run.sleep(P.scene === "late" ? 5000 : 1200);
}

defineSeason({
  id: "georgiritt-de",
  name: "Georgiritt",
  aka: ["Traunsteiner Georgiritt"],
  since: "0.3.4",
  cultures: ["germany"],
  region: ["Bavaria"],
  date: DATE.westernEaster(1), // Easter Monday
  // One day: the inviting round has no named day, and Easter Sunday is the
  // Easter show's.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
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
    GR_PAL, ART, sprites, SCENES, HILL, DANCE, TRAIN, FR, RING_FRAMES, DANCER, PRIEST, MAN, WOMAN,
    plan, sceneOf, offsets, nextFlowers, pathHeight, knollHeight, dancePlaces, swordsOf, danceRows, horseRows, riderRows, ledRows, teamRows, wagonRows, hillRows, hillFrame, standFrame,
  },
});
