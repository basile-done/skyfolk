// vingt-deux-me-fr: 22 mé (Martinique, 22 May), the abolition of slavery: a conch shell at daybreak and rows of drummers astride their drums, people walking up a hill road, a singer, a chorus and two dancers before the drum with dominoes nearby, and at dusk and night a line of torches
//
// A memorial day: sober and proud, never playful. The people are people of
// today in ordinary clothes; nothing of 1848 is drawn. The only fire is the
// flame of the torches, held still. Nobody jumps or bounces: walkers fade in,
// walk and fade out. The drum lies on its side, the drummer sits astride it
// with both hands on the skin, a second player behind with two short sticks.
//
// One scene for each time of day (sceneOf): the small hours one person
// waiting by a drum (the show's own), dawn the conch and the drums, morning
// the march, afternoon the song and dance, dusk and night the torches. The
// scenes that stay put are card decorations (they come back after a scroll or
// a resize); the walkers are cast actors. Without cards everything stands or
// walks along the bottom of the screen.

// ---- palette: skins 1-5, then plain clothes, wood, goat skin, flame
const VD_PAL = {
  ...PAL, 1: "#5c3624", 2: "#754529", 3: "#8d5836", 4: "#a66c44", 5: "#bd845a", h: "#1c1514", x: "#aaa39c",
  q: "#e9e4d6", c: "#c96a4a", t: "#2f8683", p: "#76508c", j: "#3d5a85", m: "#8a7a55", z: "#474752",
  i: "#ecd9ad", f: "#f08a2a", 6: "#e79a8c", 7: "#f9d9c6",
};

// ---- the people: capitals are tinted per person (H hair, S skin, J top,
// D the top's shade, P trousers or skirt, Q the far leg, F shoes)
const HAIR = {
  short: ["....HHHH....", "...HHHHHH...", "...HHSSSS...", "...HSSSkS...", "...HSSSSSS..", "....SSSSS...", ".....SS....."],
  round: ["...HHHHH....", "..HHHHHHH...", "..HHHHSSS...", "..HHHSSkS...", "..HHSSSSSS..", "....SSSSS...", ".....SS....."],
  bun: [".HH.HHHH....", ".HHHHHHHH...", "...HHSSSS...", "...HSSSkS...", "...HSSSSSS..", "....SSSSS...", ".....SS....."],
  long: ["....HHHH....", "...HHHHHH...", "..HHHSSSS...", "..HHSSSkS...", "..HHSSSSSS..", "..HH.SSSS...", "..HH.SS....."],
  bald: ["............", "....SSSS....", "...SSSSSS...", "...HSSSkS...", "...HSSSSSS..", "....SSSSS...", ".....SS....."],
};
const TORSO = ["....JJJJ....", "...JJJJJJ...", "...JJDDJJ...", "...JJDDJJ...", "...JJDDJJ...", "...JJJDDJ...", "...JJJJSS..."];
const LEGS = {
  trousers: {
    stand: ["....PPPP....", "....PPPP....", "....PPPP....", "....PPPP....", "....PPPP....", "....PPPP....", "....PPPP....", "....FFFFF..."],
    stride: ["....PPPP....", "...QPPPPP...", "...QQ..PP...", "..QQ....PP..", "..QQ....PP..", ".QQ......PP.", ".QQ......PP.", ".FF......FFF"],
    pass: ["....PPPP....", "....PPPP....", "....PPPPP...", "....PP.QQ...", "....PP..QQ..", "....PP..FF..", "....PP......", "....FFF....."],
  },
  skirt: {
    stand: ["....PPPP....", "...PPPPPP...", "...PPPPPP...", "..PPPPPPPP..", "..PPPPPPPP..", "....SS.SS...", "....SS.SS...", "....FF.FFF.."],
    stride: ["....PPPP....", "...PPPPPP...", "...PPPPPPP..", "..PPPPPPPPP.", "..PPPPPPPPP.", "...SS....SS.", "..SS......SS", "..FF......FF"],
    pass: ["....PPPP....", "...PPPPPP...", "...PPPPPP...", "..PPPPPPPP..", "..PPPPPPPP..", "....SS.SS...", "....SS..FF..", "....FF......"],
  },
};
// hair, skin, top, top's shade, legs, their colour, shoes
const PEOPLE = [
  { hair: "short", S: "2", H: "h", J: "q", D: "x", legs: "trousers", P: "j", F: "k" },
  { hair: "bun", S: "4", H: "h", J: "t", D: "j", legs: "skirt", P: "z", F: "a" },
  { hair: "round", S: "3", H: "h", J: "y", D: "b", legs: "trousers", P: "z", F: "k" },
  { hair: "long", S: "5", H: "k", J: "c", D: "d", legs: "trousers", P: "m", F: "a" },
  { hair: "bald", S: "1", H: "x", J: "e", D: "z", legs: "trousers", P: "m", F: "k" },
  { hair: "short", S: "3", H: "x", J: "p", D: "z", legs: "skirt", P: "j", F: "k" },
  { hair: "round", S: "2", H: "h", J: "v", D: "u", legs: "trousers", P: "a", F: "k" },
  { hair: "long", S: "1", H: "h", J: "q", D: "x", legs: "skirt", P: "c", F: "a" },
];
const colours = (w) => ({ H: w.H, S: w.S, J: w.J, D: w.D, P: w.P, Q: w.P === "z" ? "k" : "z", F: w.F });
const bodyOf = (w, legs) => [...HAIR[w.hair], ...TORSO, ...LEGS[w.legs][legs]];
// Walkers: 0-3 the walk, 4 standing.
const WALKER = PEOPLE.map((w) => tint(["stride", "pass", "stride", "pass", "stand"].map((k) => bodyOf(w, k)), colours(w)));
const WALKER_SNOW = WALKER.map((f) => snowTop(f, { rel: true }));

// A figure on a wider grid (its left edge at x 0), then details.
const wide = (rows, w, h, dy = 0) => { const g = grid(w, h); rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x, y + dy, ch); })); return g; };
const limb = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0, y0 + 1, x1, y1 + 1, ch); };
const block = (g, x, y, ch) => { hl(g, x, x + 1, y, ch); hl(g, x, x + 1, y + 1, ch); };

// Torch bearers: the arm forward, the stick beyond the face, the flame above
// the head; 0-3 the walk, 4 standing. Flame 0 upright, 1 leaning back (wind),
// 2 low (rain). The flame is the same in every walk frame: it never flickers.
const FLAMES = [
  ["..y..", ".fyf.", ".fyyf", "ffyyf", "ffyff", ".fff."],
  [".....", "y....", "ffy..", ".fyyf", ".ffyf", "..fff"],
  [".....", ".....", ".....", "..y..", ".fyf.", ".fff."],
];
function bearerOf(w, legs, flame) {
  const g = wide(bodyOf(w, legs), 17, 28, 6);
  limb(g, 6, 15, 12, 14, w.D);
  block(g, 12, 14, w.S);
  for (let y = 6; y <= 13; y++) px(g, 13, y, "a");
  FLAMES[flame].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + 11, y, ch); }));
  return out(g);
}
const BEARER_PEOPLE = [0, 1, 2, 3, 4, 6];
const BEARER = BEARER_PEOPLE.map((i) => [0, 1, 2].flatMap((flame) => tint(["stride", "pass", "stride", "pass", "stand"].map((k) => bearerOf(PEOPLE[i], k, flame)), colours(PEOPLE[i]), true)));
const BEARER_SNOW = BEARER.map((f) => snowTop(f, { rel: true, maxRow: 8, skip: "yfa" }));

// ---- the drum, lying on its side: a hollowed trunk, the goat skin at its right end
function drumOn(g, x) {
  for (let y = 13; y <= 20; y++) {
    const end = y === 13 || y === 20 ? 1 : 0;
    hl(g, x + end, x + 17, y, y === 15 ? "l" : y === 20 ? "a" : "b");
    px(g, x + end, y, "a");
    for (const hoop of [3, 13]) px(g, x + hoop, y, "a");
  }
  for (let y = 11; y <= 20; y++) {
    const end = y === 11 || y === 20 ? 1 : 0, l = x + 16 + end, r = x + 22 - end;
    hl(g, l, r, y, "i");
    px(g, l, y, "a"); px(g, r, y, "a");
    if (end) hl(g, l, r, y, "a");
  }
}
// One drum with its two players, 33 × 22, facing right. f: 0 both hands on
// the skin and both sticks on the drum, 1 and 2 one hand and one stick lifted.
function unitOf(d, t, f) {
  const g = grid(33, 22);
  drumOn(g, 9);
  // the second player, kneeling behind the drum, two short sticks on its wood
  [".HHHH.", "HHHSSS", "HHSSkS", "HSSSSS", ".SSSS."].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + 3, y + 4, ch === "H" ? t.H : ch === "S" ? t.S : ch); }));
  px(g, 5, 9, t.S); px(g, 6, 9, t.S);
  for (let y = 10; y <= 15; y++) hl(g, 3, 7, y, t.J);
  for (let y = 16; y <= 18; y++) hl(g, 2, 7, y, t.P);
  hl(g, 2, 8, 19, t.P); hl(g, 1, 8, 20, t.P); px(g, 0, 20, t.F); px(g, 0, 19, t.F);
  const a = f === 1 ? 3 : 0, b = f === 2 ? 3 : 0;
  limb(g, 6, 10, 10, 9 - b, t.D); block(g, 10, 9 - b, t.S); line(g, 12, 9 - b, 15, 11 - b * 2, "l");
  limb(g, 6, 12, 9, 12 - a, t.J); block(g, 9, 12 - a, t.S); line(g, 11, 13 - a, 15, 13 - a, "l");
  // the drummer astride the drum, leaning to the skin
  [".HHHH..", "HHHHHH.", "HHSSSS.", "HSSSkS.", "HSSSSSS", ".SSSS.."].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + 19, y, ch === "H" ? d.H : ch === "S" ? d.S : ch); }));
  px(g, 21, 6, d.S); px(g, 22, 6, d.S);
  [[18, 22], [18, 23], [18, 23], [17, 22], [17, 22], [16, 21]].forEach(([x0, x1], i) => hl(g, x0, x1, 7 + i, i === 5 ? d.P : d.J));
  // the leg first, its dark edge parting it from the wood; then both arms down onto the skin
  const leg = d.P === "m" || d.P === "a" ? "j" : d.P;
  line(g, 17, 14, 21, 17, "o"); line(g, 19, 18, 18, 20, "o");
  limb(g, 17, 12, 22, 15, leg); line(g, 18, 12, 23, 15, leg); limb(g, 22, 16, 21, 18, leg); line(g, 23, 16, 22, 19, leg);
  hl(g, 20, 23, 20, d.F); hl(g, 20, 22, 19, d.F);
  const m = f === 1 ? 3 : 0, n = f === 2 ? 2 : 0;
  // both arms forward and down: a short sleeve, a bare forearm and a hand
  // flat on the pale goat skin; the far hand beyond the near one
  line(g, 23, 9, 26, 9 - (n >> 1), d.D); line(g, 26, 9 - (n >> 1), 30, 11 - n, d.S); hl(g, 29, 31, 11 - n, d.S); hl(g, 29, 31, 12 - n, d.S);
  limb(g, 21, 8, 23, 10 - (m >> 1), d.J); line(g, 23, 12 - (m >> 1), 26, 17 - m, "o"); limb(g, 23, 10 - (m >> 1), 26, 14 - m, d.S);
  hl(g, 26, 29, 15 - m, d.S); hl(g, 27, 29, 16 - m, d.S); hl(g, 27, 29, 17 - m, "o");
  return out(g);
}
const PAIRS = [[0, 1], [2, 3], [4, 7], [6, 5], [3, 0], [1, 2]];
const UNIT = PAIRS.flatMap(([a, b]) => [0, 1, 2].map((f) => unitOf(PEOPLE[a], PEOPLE[b], f)));
const UNIT_SNOW = snowTop(UNIT, { maxRow: 21, skip: "12345ik" });

// ---- the conch shell: 0 held at the waist, 1 at the lips, 2 sounding
const CONCH_ROWS = ["...66.", "66767.", "..6776", "...66."];
function conchOf(w, f) {
  const g = wide(bodyOf(w, "stand"), 20, 22);
  const at = f ? [10, 3] : [10, 11];
  if (f) { limb(g, 7, 8, 11, 7, w.D); block(g, 11, 7, w.S); } else { limb(g, 7, 9, 10, 12, w.D); block(g, 9, 13, w.S); }
  CONCH_ROWS.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + at[0], y + at[1], ch); }));
  if (f === 2) for (const [x, y] of [[17, 2], [18, 3], [18, 4], [18, 5], [17, 6]]) px(g, x, y, "v");
  return out(g);
}
const CONCH = tint([0, 1, 2].map((f) => conchOf(PEOPLE[2], f)), colours(PEOPLE[2]), true);

// ---- the song: 0 quiet, 1 singing (mouth open, a hand raised, a note)
const NOTE = ["..qqqqq", "..q...q", "..q...q", "qqq.qqq", "qqq.qqq"];
function singerOf(w, f, leader) {
  const g = wide(bodyOf(w, "stand"), 17, 26, 4);
  if (f) {
    px(g, 8, 9, "k");
    limb(g, 6, 13, 10, leader ? 14 : 15, w.D); block(g, 10, leader ? 13 : 14, w.S);
    NOTE.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + 10, y, ch); }));
  }
  return out(g);
}
const sing = (i, leader) => tint([0, 1].map((f) => singerOf(PEOPLE[i], f, leader)), colours(PEOPLE[i]), true);
const SINGERS = [sing(5, true), sing(6, false), sing(1, false)];

// ---- the two dancers: 0 standing, 1 and 2 a step, the arms open; their feet
// never leave the ground
function dancerOf(w, f) {
  const g = wide(bodyOf(w, f === 1 ? "stride" : f === 2 ? "pass" : "stand"), 16, 22);
  if (f === 1) { limb(g, 7, 8, 12, 9, w.D); block(g, 12, 9, w.S); limb(g, 4, 8, 1, 11, w.D); block(g, 0, 11, w.S); }
  if (f === 2) { limb(g, 7, 8, 12, 12, w.D); block(g, 12, 12, w.S); limb(g, 4, 8, 1, 13, w.D); block(g, 0, 13, w.S); }
  return out(g);
}
const DANCERS = [7, 0].map((i) => tint([0, 1, 2].map((f) => dancerOf(PEOPLE[i], f)), colours(PEOPLE[i]), true));

// ---- neighbours at dominoes: 34 × 20, frames: tiles 2, 3 (left puts one), 4 (right)
function seated(g, w, x, flip, reach) {
  const P = (X, y, ch) => px(g, flip ? x + 10 - X : x + X, y, ch);
  const H = (x0, x1, y, ch) => { for (let X = x0; X <= x1; X++) P(X, y, ch); };
  [".HHHH.", "HHHHHH", "HHSSSS", "HSSSkS", "HSSSSS", ".SSSS."].forEach((r, y) => [...r].forEach((ch, X) => { if (ch !== ".") P(X + 2, y + 1, ch === "H" ? w.H : ch === "S" ? w.S : ch); }));
  P(4, 7, w.S); P(5, 7, w.S);
  for (let y = 8; y <= 13; y++) H(2, 6, y, w.J);
  H(2, 9, 14, w.P); H(2, 9, 15, w.P);
  for (let y = 16; y <= 18; y++) H(8, 9, y, w.P);
  H(8, 10, 19, w.F);
  for (let y = 16; y <= 19; y++) H(2, 3, y, "a");
  H(1, 5, 16, "b");
  const hy = reach ? 9 : 11;
  H(5, 8, 10, w.D); H(7, 9, hy, w.D); P(10, hy, w.S); P(9, hy, w.S);
}
function dominoOf(f) {
  const g = grid(34, 20);
  seated(g, PEOPLE[4], 0, false, f === 1);
  seated(g, PEOPLE[3], 23, true, f === 2);
  hl(g, 10, 23, 12, "l"); hl(g, 10, 23, 13, "a");
  for (let y = 14; y <= 19; y++) { px(g, 12, y, "a"); px(g, 21, y, "a"); }
  for (let k = 0; k < 2 + f; k++) hl(g, 11 + k * 3, 12 + k * 3, 11, "n"); // flat tiles on the table
  return out(g);
}
const DOMINOES = tint([0, 1, 2].map(dominoOf), {}, true);

// ---- the small hours: one person on the ground beside a silent drum; 0 the
// hands on the knees, 1 one hand laid on the drum
function waitOf(w, f) {
  const g = grid(36, 22);
  drumOn(g, 13);
  [".HHHH.", "HHHHHH", "HHSSSS", "HSSSkS", "HSSSSS", ".SSSS."].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + 1, y + 6, ch === "H" ? w.H : ch === "S" ? w.S : ch); }));
  px(g, 3, 12, w.S); px(g, 4, 12, w.S);
  for (let y = 13; y <= 18; y++) hl(g, 1, 5, y, w.J);
  hl(g, 1, 7, 19, w.P); hl(g, 1, 7, 20, w.P);
  limb(g, 5, 19, 8, 15, w.P); limb(g, 8, 15, 10, 19, w.P); hl(g, 9, 11, 20, w.F);
  if (f) { limb(g, 4, 14, 8, 13, w.D); limb(g, 8, 13, 15, 12, w.D); block(g, 15, 11, w.S); } else { limb(g, 4, 14, 7, 15, w.D); block(g, 7, 14, w.S); }
  return out(g);
}
const WAIT = tint([0, 1].map((f) => waitOf(PEOPLE[0], f)), {}, true);
const WAIT_SNOW = snowTop(WAIT, { maxRow: 21, skip: "12345ik" });

const art = (frames, extra) => ({ frames, pal: VD_PAL, ...extra });
const ART = {
  unit: art(UNIT), unitSnow: art(UNIT_SNOW, { ring: false }),
  conch: art(CONCH), dominoes: art(DOMINOES),
  dancer0: art(DANCERS[0]), dancer1: art(DANCERS[1]),
  singer: art(SINGERS[0]), chorus0: art(SINGERS[1]), chorus1: art(SINGERS[2]),
  wait: art(WAIT), waitSnow: art(WAIT_SNOW, { ring: false }),
};
WALKER.forEach((f, i) => { ART[`walker${i}`] = art(f); ART[`walkerSnow${i}`] = art(WALKER_SNOW[i], { ring: false }); });
BEARER.forEach((f, i) => { ART[`bearer${i}`] = art(f); ART[`bearerSnow${i}`] = art(BEARER_SNOW[i], { ring: false }); });
const sprites = lazyArt(ART);

// ---- the plan of one sequence: pure, from the context alone
const SCENES = ["wait", "drums", "march", "bele", "torches"];
function sceneOf(ctx) {
  const c = ctx || {};
  if (c.phase === "dawn") return "drums";
  if (c.phase === "morning") return "march";
  if (c.phase === "dusk") return "torches";
  if (c.phase === "night") return c.rising === true ? "wait" : "torches";
  return "bele";
}
function plan(ctx) {
  const c = ctx || {}, fam = c.family, band = c.band, scene = sceneOf(c);
  const rain = fam === "rain" || fam === "storm", snow = fam === "snow", windy = windOf(c) >= 2;
  return {
    scene,
    rain, snow,
    umbrellas: rain,
    flame: rain ? 2 : windy ? 1 : 0,
    glow: fam === "fog" ? 64 : c.phase === "night" ? 52 : 40,
    dominoes: scene === "bele" && !rain && !snow && fam !== "exceptional",
    breath: band === "freezing" || band === "cold",
    sweat: band === "hot" && !rain && !snow,
    pace: fam === "storm" || fam === "exceptional" ? 1.35 : 1,
    beat: 320,
  };
}

// ---- the scenes that stay put: rows of figures along a card
const GAP = 6, INSET = 4, ROW_H = 52;
// The figures of a row that fit w px, centred; need: kept in this order when
// the card is narrow (the rest is left out, never squeezed). → [{ …item, x }]
function layout(items, w) {
  const keep = items.slice();
  const total = () => keep.reduce((s, it) => s + it.w + (it.gap != null ? it.gap : GAP), -GAP);
  while (keep.length > 1 && total() > w) {
    let worst = 0;
    keep.forEach((it, i) => { if ((it.drop || 0) >= (keep[worst].drop || 0)) worst = i; });
    keep.splice(worst, 1);
  }
  let x = Math.round((w - total()) / 2);
  return keep.map((it) => { const at = { ...it, x }; x += it.w + (it.gap != null ? it.gap : GAP); return at; });
}
// (a picture's width on screen: its frame and the ring round it, 2 px a pixel)
const item = (fig, sp, o = {}) => ({ fig, sp, w: (ART[sp].frames[0][0].length + 2) * 2, drop: 0, ...o });
// The rows of each scene, one list per card (the first card first).
function rows(scene, P) {
  if (scene === "drums") {
    const unit = (k, drop) => item("drum", "unit", { variant: k % PAIRS.length, drop });
    return [
      [item("conch", "conch"), unit(0, 0), unit(1, 1), unit(2, 2)],
      [unit(3, 0), unit(4, 1), unit(5, 2)],
    ];
  }
  if (scene === "bele") {
    const first = [
      item("drum", "unit", { variant: 0, gap: 10 }),
      item("dancer", "dancer0", { flip: true }), item("dancer", "dancer1", { flip: true, gap: 10, drop: 1 }),
      item("singer", "singer", { flip: true, drop: 1 }),
      item("chorus", "chorus0", { flip: true, drop: 2 }), item("chorus", "chorus1", { flip: true, drop: 3 }),
    ];
    return P.dominoes ? [first, [item("dominoes", "dominoes")]] : [first];
  }
  if (scene === "wait") return [[item("waiter", "wait")]];
  return [];
}
// Which frame a figure shows at the step t of the scene (begun: drums joined).
function frameOf(it, k, t, begun) {
  if (it.fig === "drum") return it.variant * 3 + (k < begun ? [1, 0, 2, 0][t % 4] : 0);
  if (it.fig === "conch") return t < 3 ? 0 : (t % 20) < 12 ? (t % 4 < 2 ? 2 : 1) : 1;
  if (it.fig === "singer") return (t % 12) < 6 ? 1 : 0;
  if (it.fig === "chorus") return (t % 12) >= 6 ? 1 : 0;
  if (it.fig === "dancer") return [1, 0, 2, 0][Math.floor((t + (k % 2) * 2) / 2) % 4];
  if (it.fig === "dominoes") return [0, 0, 0, 1, 1, 0, 0, 2, 2, 0, 0, 0][Math.floor(t / 2) % 12];
  return (t % 16) >= 9 ? 1 : 0; // the one waiting
}
const UMBRELLA_FOR = { chorus: 1, singer: 1, waiter: 1 };
function drawRow(box) {
  const S = sprites(), d = box.data, row = layout(d.items, box.w);
  // the row stands where the card above is emptiest (the middle when all is alike)
  const x0 = row[0].x, rw = row[row.length - 1].x + row[row.length - 1].w - x0;
  const off = rw < box.w ? Math.round(quietX(box.card, box.x + x0, rw, box.h - 2, box.x, box.x + box.w - rw).x - box.x - x0) : 0;
  let h = "", drum = 0;
  for (const [i, it0] of row.entries()) {
    const it = { ...it0, x: it0.x + off };
    const sp = S[it.sp], y = box.h - sp.h, k = it.fig === "drum" ? d.first + drum++ : i;
    const f = frameOf(it, k, d.t, d.begun);
    h += frameHtml(sp, f, it.x, y, { flip: it.flip, attrs: `data-fig="${it.fig}" data-k="${k}" data-i="${i}"` });
    if (d.snow && it.fig === "drum") h += frameHtml(S.unitSnow, f, it.x, y, { attrs: `data-snow="${i}"` });
    if (d.snow && it.fig === "waiter") h += frameHtml(S.waitSnow, f, it.x, y, { attrs: `data-snow="${i}"` });
    if (d.umbrellas && UMBRELLA_FOR[it.fig]) {
      const u = sharedArt().umbrella;
      h += imgHtml(u, it.x + (it.flip ? sp.w - 7 - u.w / 2 : 7 - u.w / 2), y + (it.fig === "waiter" ? -6 : -10), { attrs: "data-umbrella" });
    }
  }
  box.el.innerHTML = h;
}
// Step every figure of a row on, in place (a redraw gives the same picture).
function stepRow(dec, t, begun) {
  if (!dec || dec.dead) return;
  Object.assign(dec.data, { t, begun });
  const S = sprites();
  for (const b of boxesOf(dec)) {
    const items = layout(dec.data.items, b.w);
    let drum = 0;
    items.forEach((it, i) => {
      const k = it.fig === "drum" ? dec.data.first + drum++ : i, f = frameOf(it, k, t, begun);
      const el = b.el.querySelector(`[data-i="${i}"]`), snow = b.el.querySelector(`[data-snow="${i}"]`);
      if (el) setFrame(el, S[it.sp], f);
      if (snow) setFrame(snow, S[it.fig === "drum" ? "unitSnow" : "waitSnow"], f);
    });
  }
}
// Cards that can hold a row, those where it would cover least of what is
// drawn above them first (an empty spot before any other).
function rowCards(run, h, list = DECOR.forDecor(run.owner)) {
  const own = ownCard(run), need = { w: 240, up: h };
  const fit = list.filter((c) => c.el !== own && c.width >= 170 && c.room >= h && c.top < innerHeight - 24);
  const cost = new Map(fit.map((c) => [c, blankCost(c, { ...need, w: Math.min(need.w, c.width - 2 * INSET) })]));
  return blankFirst(byTop(fit).sort((a, b) => cost.get(a) - cost.get(b)), need);
}
// Of cards in order of choice, those at least w px wide before the rest.
const wideFirst = (cards, w) => [...cards.filter((c) => c.width >= w), ...cards.filter((c) => c.width < w)];
// The decorations of a sitting scene, one per card, kept while the scene lasts.
function setRows(run, st, P) {
  const list = rows(P.scene, P), cards = rowCards(run, ROW_H);
  const made = [];
  let drums = 0;
  list.forEach((items, n) => {
    const first = drums;
    drums += items.filter((it) => it.fig === "drum").length;
    let d = st.rows[n];
    const want = { items, snow: P.snow, umbrellas: P.umbrellas, first };
    if (d && !d.dead) {
      if (d.data.key !== JSON.stringify(want)) { Object.assign(d.data, want, { key: JSON.stringify(want) }); DECOR.redraw(d); }
    } else {
      // the first row (the conch, the song) wants a card wide enough for all of it; another row takes the emptiest
      const free = cards.filter((k) => !st.rows.some((o) => o && !o.dead && o.data.el === k.el));
      const c = wideFirst(free, n ? 0 : items.reduce((s, it) => s + it.w + GAP, 2 * INSET + 8))[0];
      if (!c) return;
      d = run.decorate({
        id: n ? "drums-2" : "drums", zone: "top", h: ROW_H, inset: INSET, sink: 2,
        pick: onCardEl(c.el), data: { ...want, el: c.el, key: JSON.stringify(want), t: 0, begun: st.begun },
        draw: drawRow, grow: (b) => fadeIn(b, 900), leave: fadeOut,
      });
      st.rows[n] = d;
    }
    made.push(d);
  });
  while (st.rows.length > list.length) { const d = st.rows.pop(); if (d && !d.dead) DECOR.retire(d); }
  return made.filter((d) => !d.dead && boxesOf(d).length);
}
function clearRows(st) {
  for (const d of st.rows) if (d && !d.dead) DECOR.retire(d);
  st.rows = [];
}
// Breath in the cold, sweat in the heat, rain off the skins: now and then.
function rowWeather(run, P, decs, t) {
  if (t % 5) return;
  for (const d of decs) for (const b of boxesOf(d)) {
    const figs = [...b.el.querySelectorAll("[data-fig]")];
    if (!figs.length) continue;
    const i = (t / 5) % figs.length, el = figs[i], x = b.x + parseFloat(el.style.left), y = b.y + parseFloat(el.style.top);
    const w = parseFloat(el.style.width), drum = el.dataset.fig === "drum", flip = !!el.querySelector('[style*="scaleX(-1)"]');
    if (P.breath) breath(run, drum ? x + 56 : x + (flip ? w - 22 : 22), y + 12, { parent: d.g });
    else if (P.sweat) puff(run, drum ? x + 52 : x + w / 2 + (flip ? -5 : 5), y + 8, { parent: d.g, n: 2, spread: 8, colour: "#9ad0ff", dy: 8, ms: 900 });
    if (P.rain && drum) puff(run, x + 60, y + 34, { parent: d.g, n: 3, spread: 10, colour: "#9ad0ff", dy: -3, ms: 700 });
  }
}
// A sitting scene with cards: play for about ms, stepping every beat.
async function sitting(run, st, P, ms) {
  const decs = setRows(run, st, P);
  if (!decs.length) return false;
  for (let n = Math.round(ms / P.beat); n > 0; n--) {
    const t = st.t++;
    // the drummers come in one after another once the conch has sounded
    if (P.scene !== "drums") st.begun = 99;
    else if (t > 6 && t % 3 === 0 && st.begun < 6) st.begun++;
    for (const d of st.rows) stepRow(d, t, st.begun);
    rowWeather(run, P, st.rows.filter((d) => d && !d.dead), t);
    if (!(await run.sleep(P.beat))) break;
  }
  return true;
}
// Without cards: the same figures along the bottom of the screen.
async function bottomRow(run, st, P, ms) {
  const S = sprites(), all = rows(P.scene, P);
  const items = P.scene === "drums" ? all[0] : all.flat();
  return castPass(run, { legs: null }, async (C) => {
    let drum = 0;
    const M = layout(items, innerWidth - 2 * INSET).map((it, i) => {
      const a = C.actor(S[it.sp], it.fig), k = it.fig === "drum" ? drum++ : i;
      C.place(a, INSET + it.x + it.w / 2, innerHeight - 2, it.flip ? -1 : 1);
      if (P.snow && it.fig === "drum") a.snow = C.wear(a, S.unitSnow, "snow");
      if (P.snow && it.fig === "waiter") a.snow = C.wear(a, S.waitSnow, "snow");
      if (P.umbrellas && UMBRELLA_FOR[it.fig]) run.wear(a.el, sharedArt().umbrella, 7 - sharedArt().umbrella.w / 2, -10, "umbrella");
      return { it, a, k };
    });
    const pose = (t) => M.forEach(({ it, a, k }) => C.pose(a, frameOf(it, k, t, st.begun), a.d));
    pose(st.t);
    M.forEach(({ a }) => C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 700));
    for (let n = Math.round(ms / P.beat); n > 0; n--) {
      const t = st.t++;
      if (P.scene !== "drums") st.begun = 99;
      else if (t > 6 && t % 3 === 0 && st.begun < 6) st.begun++;
      pose(t);
      if (!(await C.wait(P.beat))) return;
    }
    await Promise.all(M.map(({ a }) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 500)));
  });
}

// ---- the walkers: fade in, walk a path, fade out; nobody jumps
const fade = (C, a, from, to, ms = 500) => C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
// Walk straight from where a stands to (x, y).
async function climb(C, a, x, y, speed) {
  const x0 = a.x, y0 = a.y, ms = (Math.hypot(x - x0, y - y0) / speed) * 1000;
  if (ms < 30) return true;
  C.pose(a, -1, x >= x0 ? 1 : -1);
  a.x = x;
  a.y = y;
  return C.move(a.el, [C.at(a, x0, y0), C.at(a, x, y)], ms);
}
// One walker along each path in turn, a path: [[x, y], …].
async function follow22(C, a, paths, speed) {
  for (const path of paths) {
    C.place(a, path[0][0], path[0][1], path[path.length - 1][0] >= path[0][0] ? 1 : -1);
    C.pose(a, -1);
    a.el.style.opacity = "0";
    const inn = fade(C, a, 0, 1);
    for (const [x, y] of path.slice(1)) if (!(await climb(C, a, x, y, speed))) return false;
    await inn;
    C.pose(a, 4);
    if (!(await fade(C, a, 1, 0, 400))) return false;
  }
  return true;
}
// ---- the hill road: a low slope on one card, the road along its top
const RISE = 20;
const slopeAt = (u) => Math.round(RISE * Math.min(1, Math.max(0, (u - 0.12) / 0.62)));
function drawHill(box) {
  let h = "";
  for (let x = 0; x < box.w; x += 4) {
    const u = x / box.w, y = slopeAt(box.data.dir > 0 ? u : 1 - u - 4 / box.w), w = Math.min(4, box.w - x), top = box.h - y - 4;
    h += `<div data-hill style="position:absolute;left:${x}px;top:${top}px;width:${w}px;height:${y + 4}px;background:${(x / 4) % 5 === 2 ? "#47793f" : "#53884a"}"></div>`
      + `<div data-road style="position:absolute;left:${x}px;top:${top}px;width:${w}px;height:3px;background:${box.data.snow ? "#f4f7fb" : "#d2bb8f"}"></div>`;
  }
  box.el.innerHTML = h;
}
// The walkers' path over that hill, from the box it stands in (dir 1: uphill to the right).
function hillPath(box, dir) {
  const at = (u) => [dir > 0 ? box.x + u * box.w : box.x + box.w * (1 - u), box.y + box.h - 3 - slopeAt(u)];
  return [at(0.05), at(0.12), at(0.74), at(0.95)];
}
function setHill(run, st, P) {
  const dir = st.dir;
  if (st.hill && !st.hill.dead) {
    if (st.hill.data.dir !== dir || st.hill.data.snow !== P.snow) { Object.assign(st.hill.data, { dir, snow: P.snow }); DECOR.redraw(st.hill); }
    return st.hill;
  }
  const c = wideFirst(rowCards(run, 84), WIDE)[0];
  if (!c) return null;
  st.hill = run.decorate({
    id: "hill", zone: "top", h: RISE + 4, inset: INSET, sink: 1, pick: onCardEl(c.el), data: { dir, snow: P.snow },
    draw: drawHill, grow: (b) => fadeIn(b, 900), leave: fadeOut,
  });
  return st.hill;
}
const MARCHERS = [0, 1, 2, 3, 4, 5, 6, 7];
// Spacing in px between the walkers of a line, centre to centre.
const SPACE = 40;
async function march(run, st, P) {
  const S = sprites(), hill = setHill(run, st, P), b = hill && firstBox(hill);
  if (st.hill && !st.hill.dead && !(await run.sleep(700))) return;
  const dir = st.dir, E = edgeLeg(dir, 20);
  const path = b ? hillPath(b, dir) : [[E.x0, E.y], [E.x1, E.y]];
  const n = innerWidth < 600 ? 5 : 7, speed = (b ? 36 : Math.max(60, innerWidth / 14)) * P.pace;
  st.dir = -st.dir;
  await castPass(run, { legs: b ? [{ c: null, x0: path[0][0], x1: path[path.length - 1][0], y: path[0][1] }] : null }, async (C) => {
    const look = LOOKS.of(run.ctx());
    await Promise.all(MARCHERS.slice(0, n).map(async (i, k) => {
      const a = C.actor(S[`walker${i}`], "marcher", { dress: (el) => LOOKS.dress(run, el, { ...look, acc: look.acc === "shades" ? null : look.acc, glow: false }, { umbrella: [3, -14], strips: { snow: S[`walkerSnow${i}`] }, mouth: [7, 12] }) });
      a.el.style.opacity = "0";
      if (!(await C.wait((k * SPACE * 1000) / speed))) return;
      await follow22(C, a, [path], speed);
    }));
  });
}
// ---- the torches: a line along one card, then along the next
const TORCH_H = 62, WIDE = 280;
function torchPaths(run, dir) {
  const cards = wideFirst(rowCards(run, TORCH_H, DECOR.forPass(run.owner)), WIDE).slice(0, 2).sort((a, b) => a.top - b.top || a.left - b.left);
  return cards.map((c) => { const L = cardLeg(c, dir, 16); return [[L.x0, L.y], [L.x1, L.y]]; });
}
async function torches(run, st, P) {
  const S = sprites(), dir = st.dir;
  let paths = torchPaths(run, dir);
  const tied = paths.length > 0;
  if (!tied) { const E = edgeLeg(dir, 20); paths = [[[E.x0, E.y], [E.x1, E.y]]]; }
  const n = innerWidth < 600 ? 4 : 6, speed = (tied ? 42 : Math.max(60, innerWidth / 14)) * P.pace;
  st.dir = -st.dir;
  await castPass(run, { legs: tied ? [{ c: null, x0: paths[0][0][0], x1: paths[0][1][0], y: paths[0][0][1] }] : null }, async (C) => {
    const look = LOOKS.of(run.ctx());
    await Promise.all(BEARER_PEOPLE.slice(0, n).map(async (_, i) => {
      const a = C.actor(S[`bearer${i}`], "torch-bearer", {
        dress: (el) => {
          // no umbrella (the hand holds the torch) and no flickering glow: a still one round the flame
          LOOKS.dress(run, el, { ...look, acc: look.acc === "snow" ? "snow" : null, glow: false }, { strips: { snow: S[`bearerSnow${i}`] }, mouth: [7, 24] });
          el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.glow, 29, 8, { opacity: 0.8 }));
        },
      });
      // where this weather's flame starts in the sheet: 5 frames a flame, the walk its first four
      a.base = P.flame * 5;
      a.el.style.opacity = "0";
      if (!(await C.wait((i * SPACE * 1000) / speed))) return;
      await torchWalk(C, a, paths, speed);
    }));
  });
}
// A torch bearer along the paths, its walk the four frames of its flame.
async function torchWalk(C, a, paths, speed) {
  for (const path of paths) {
    const [[x0, y0], [x1, y1]] = path, dir = x1 >= x0 ? 1 : -1;
    C.place(a, x0, y0, dir);
    C.cycle(a, a.base, 4, a.cycle, dir);
    a.el.style.opacity = "0";
    const inn = fade(C, a, 0, 1);
    a.x = x1;
    if (!(await C.move(a.el, [C.at(a, x0, y0), C.at(a, x1, y1)], (Math.abs(x1 - x0) / speed) * 1000))) return false;
    await inn;
    C.pose(a, a.base + 4, dir);
    if (!(await fade(C, a, 1, 0, 400))) return false;
  }
  return true;
}

// ---- one sequence
async function play(run, ctx) {
  const st = run.vd || (run.vd = { rows: [], hill: null, scene: null, t: 0, begun: 0, dir: 1 });
  const P = plan(ctx);
  if (!(await run.settle(1500))) return;
  if (st.scene !== P.scene) {
    clearRows(st);
    if (st.hill && !st.hill.dead) DECOR.retire(st.hill);
    Object.assign(st, { hill: null, scene: P.scene, t: 0, begun: 0 });
  }
  if (P.scene === "march") return march(run, st, P);
  if (P.scene === "torches") return torches(run, st, P);
  if (!(await sitting(run, st, P, 14000))) await bottomRow(run, st, P, 12000);
}

defineSeason({
  id: "vingt-deux-me-fr",
  name: "22 mé",
  since: "0.3.4",
  cultures: ["france"],
  date: DATE.fixed(5, 22),
  region: "Martinique",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    decor: { name: "the drummers", id: "drums", min: 1 },
  },
  internals: { sceneOf, plan, SCENES, rows, layout, frameOf, slopeAt, hillPath, ART, PEOPLE, PAIRS, VD_PAL, FLAMES, SPACE, sprites },
});
