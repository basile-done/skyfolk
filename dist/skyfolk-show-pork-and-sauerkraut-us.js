// Skyfolk 0.3.5, show file "pork-and-sauerkraut-us": built from src/seasons/pork-and-sauerkraut-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "pork-and-sauerkraut-us";
export const helpers = ["diary","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, LOOKS, PAL, STOP, blankFirst, bob, boxesOf, breath, castPass, defineSeason, diaryMark, diaryOf, fadeIn, fadeOut, grid, hl, lazyArt, line, out, paint, pen, puff, px, rise, snowTop, sway, sweat, upperCards, windOf } = K;
{ // the show's own code
// pork-and-sauerkraut-us: New Year's Day in Pennsylvania (a pig ploughs a furrow forward and a hen scratches backward; indoors a girl smells the sauerkraut barrel, and at the table everybody looks for the longest shred)
//
// The saying of the day: pork and sauerkraut for luck, because a pig roots
// forward, into the year ahead, and a chicken scratches backward. The pig is
// alive and well and never on the screen with food; no meat is cut or seen.
// The hours, the family, the contest and the weather are the show's own.

const PK_PAL = {
  ...PAL, P: "#f3a6b4", Q: "#d97d91", N: "#f8c3cc", B: "#9a6037", W: "#fbfbf4", G: "#c9ccd6", O: "#e8922f", R: "#d8362e",
  E: "#6b4426", F: "#4a2d1a", M: "#8b8f98", Y: "#f2cf55", Z: "#d9b24a", I: "#8ec5ff", V: "#7d96ad", H: "#a9603f", J: "#eef5fd", 7: "#a4603c",
};
const ell = (g, cx, cy, rx, ry, ch) => {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++)
    if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) px(g, x, y, ch);
};

// A dark rim of ch round what is drawn on g, so that a pale thing shows on a pale ground; not above row top.
function rim(g, ch, top = 0) {
  const add = [];
  g.forEach((r, y) => r.forEach((c, x) => { if (c === "." && y >= top && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => g[y + j] && g[y + j][x + i] && g[y + j][x + i] !== "." && g[y + j][x + i] !== ch)) add.push([x, y]); }));
  for (const [x, y] of add) g[y][x] = ch;
}
// ---- the pig, facing right. 0-3 trot (head up), 4-7 ploughing (snout on the ground), 8 standing, 9 standing snout down,
// 10 11 asleep on its side (out, in), 12 13 digging in its sleep, 14 lying, awake.
const PW = 30, PH = 18;
const pigFrame = (f, flying) => {
  const g = grid(PW, PH), [P, H, V] = pen(g);
  const lying = f >= 10, down = (f >= 4 && f <= 7) || f === 9;
  if (lying) {
    const up = f === 11 ? 1 : 0;
    // on its side: flat on the ground, the pale belly towards us
    ell(g, 11.5, 9.5 - up / 2, 10.5, 5.2 + up / 2, "P");
    ell(g, 8, 5.8 - up, 3.6, 2.1, "B"); // the brown patch
    ell(g, 11, 11.6, 9, 3, "N");
    const hy = f === 12 ? -4 : f === 13 ? 1 : 0, hx = f === 13 ? 2 : 0;
    ell(g, 21 + hx, 9 + hy, 4.6, 4, "P");
    for (let y = 9; y <= 12; y++) H(25 + hx, 27 + hx, y + hy, "N");
    P(27 + hx, 10 + hy, "d"); P(25 + hx, 10 + hy, "d");
    // the ear
    H(19, 22, 5 + hy, "Q"); H(20, 22, 6 + hy, "Q"); P(19, 4 + hy, "Q"); P(20, 4 + hy, "Q");
    if (f === 14) { P(22, 8 + hy, "k"); P(22, 7 + hy, "k"); } else H(21, 23, 8 + hy, "k"); // shut
    // the curly tail
    P(2, 10, "Q"); P(1, 9, "Q"); P(0, 10, "Q"); P(1, 11, "Q"); P(1, 8, "Q");
    // and the four legs stretched straight out to one side, level, the front ones past the snout: the far
    // two darker, the near two below them, each rimmed, with its dark trotter
    const legs = grid(PW, PH), [lP, lH] = pen(legs);
    for (const [x, y, c] of [[3, 13, "Q"], [18, 13, "Q"], [1, 16, "P"], [16, 16, "P"]]) {
      lH(x, x + 8, y, c); lH(x, x + 8, y + 1, c); lH(x + 9, x + 10, y, "F"); lH(x + 9, x + 10, y + 1, "F"); lP(x, y - 1, c); lP(x + 1, y - 1, c);
    }
    rim(legs, "H");
    legs.forEach((r, j) => r.forEach((c, i) => { if (c !== ".") px(g, i, j, c); }));
    if (f >= 12) { P(28, 17, "Y"); P(29, 15, "Z"); P(29, 17, "Y"); P(26, 17, "Z"); }
    return g;
  }
  const step = f < 8 ? f % 4 : 4, bob = step % 2 ? -1 : 0;
  // legs
  [[6, 0], [9, 2], [15, 2], [18, 0]].forEach(([x, ph], i) => {
    const lift = step < 4 && (step === ph + 1) ? 1 : 0, sway = step < 4 ? (step === ph ? 1 : step === (ph + 2) % 4 ? -1 : 0) : 0;
    for (let y = 12; y <= 17 - lift; y++) H(x + (y > 14 ? sway : 0), x + 1 + (y > 14 ? sway : 0), y, i % 2 ? "Q" : "P");
    H(x + sway, x + 1 + sway, 17 - lift, "F");
  });
  ell(g, 11.5, 9 + bob, 9.5, 5.4, "P");
  ell(g, 9, 6.6 + bob, 3.8, 2.6, "B");
  // the curly tail
  P(2, 6 + bob, "Q"); P(1, 5 + bob, "Q"); P(0, 6 + bob, "Q"); P(0, 7 + bob, "Q"); P(1, 8 + bob, "Q"); P(1, 3 + bob, "Q"); P(2, 4 + bob, "Q"); P(0, 4 + bob, "Q");
  if (down) {
    ell(g, 20.5, 11, 4.6, 4.4, "P");
    for (let y = 12; y <= 17; y++) H(23 + (y > 15 ? 0 : 1) - (y < 13 ? 1 : 0), 26 + (y > 13 ? 1 : 0), y, "N");
    P(25, 17, "d"); P(27, 15, "d");
    P(28, 17, "E"); P(29, 17, "F"); P(28, 16, "F"); P(29, 15 - (f % 2), "E"); P(27, 17, "F");
    P(21, 9, "k"); P(21, 10, "k");
    if (flying) { H(12, 15, 0, "Q"); H(13, 17, 1, "Q"); H(15, 19, 2, "Q"); H(16, 20, 3, "Q"); H(17, 21, 4, "Q"); H(18, 21, 5, "Q"); H(19, 22, 6, "Q"); }
    else { H(19, 22, 6, "Q"); H(20, 22, 7, "Q"); H(21, 22, 5, "Q"); P(22, 4, "Q"); }
  } else {
    ell(g, 20.5, 7 + bob, 4.8, 4.8, "P");
    for (let y = 6; y <= 10; y++) H(24, 27, y + bob, "N");
    P(27, 7 + bob, "d"); P(27, 9 + bob, "d");
    H(23, 25, 11 + bob, "Q");
    P(22, 5 + bob, "k"); P(22, 6 + bob, "k");
    if (flying) { H(9, 14, 0, "Q"); H(11, 17, 1, "Q"); H(14, 19, 2, "Q"); H(16, 21, 3 + bob, "Q"); }
    else { H(18, 21, 2 + bob, "Q"); H(19, 21, 1 + bob, "Q"); H(19, 20, 0, "Q"); H(19, 21, 3 + bob, "Q"); }
  }
  return g;
};
const PIG = Array.from({ length: 15 }, (_, f) => pigFrame(f, false));
const PIG_STORM = Array.from({ length: 15 }, (_, f) => pigFrame(f, true));

// ---- the hen, facing right. 0 1 walking, 2 head down, 3 4 scratching backward (one foot, the other), 5 looking up,
// 6 neck stretched, 7 sitting, eyes shut, 8 sitting, awake, 9 standing.
const HW = 20, HH = 18, HT = 4; // HT: rows of air above, for the comb of the stretched neck
const henFrame = (f, ruffled) => {
  const g = grid(HW, HH + HT), low4 = g.slice(HT); // the body is drawn HT rows down; the head over the whole
  const [P, H, V] = pen(low4);
  const sit = f === 7 || f === 8, low = f >= 2 && f <= 4, by = sit ? 13 : low ? 10 : 9;
  const leg = (x, y1) => { V(x, y1, 16, "O"); H(x, x + 1, 17, "O"); };
  if (!sit) {
    if (f === 0) { leg(8, 13); leg(12, 13); }
    else if (f === 1) { leg(10, 13); V(8, 13, 14, "O"); H(7, 8, 15, "O"); }
    else if (f === 3 || f === 4) {
      leg(f === 3 ? 12 : 10, 13);
      line(low4, f === 3 ? 9 : 8, 13, 3, f === 3 ? 15 : 14, "O"); line(low4, f === 3 ? 9 : 8, 14, 3, f === 3 ? 16 : 15, "O"); // the leg thrown back
      H(1, 3, f === 3 ? 16 : 15, "O");
      P(0, 13, "E"); P(1, 11, "E"); P(0, 17, "E"); P(2, 12, "E"); P(0, 9, "F");
    } else { leg(9, 13); leg(12, 13); }
  }
  ell(low4, 9, by, 6, sit ? 4.4 : 4, "W");
  ell(low4, 8, by + 1, 3.4, 2.2, "G"); // the wing
  // the tail, up (higher when she bends forward)
  const tb = by - (low ? 3 : 1);
  H(2, 4, tb, "W"); H(1, 3, tb - 1, "W"); H(1, 2, tb - 2, "W"); P(1, tb - 3, "G"); H(3, 5, tb + 1, "W");
  if (ruffled) for (const [x, y] of [[3, by - 6], [5, by - 5], [7, by - 6], [9, by - 5], [11, by - 6], [1, by - 7], [4, by - 7], [2, by + 2], [0, by], [0, tb - 1]]) { P(x, y, "W"); P(x + 1, y + 1, "W"); }
  // neck and head
  let hx, hy;
  if (low) { hx = 16; hy = 13; } else if (f === 6) { hx = 13; hy = 1; } else if (f === 5) { hx = 14; hy = 4; } else if (sit) { hx = 14; hy = 8; } else { hx = 14; hy = 5; }
  const [hP, hH] = [(x, y, c) => px(g, x, y + HT, c), (x0, x1, y, c) => { for (let x = x0; x <= x1; x++) px(g, x, y + HT, c); }];
  line(low4, 12, by - 1, hx - 1, hy + 1, "W"); line(low4, 13, by, hx, hy + 1, "W"); line(low4, 12, by - 2, hx - 2, hy + 1, "W");
  ell(g, hx, hy + HT, 2.4, 2.4, "W");
  hH(hx - 1, hx + 1, hy - 3, "R"); hP(hx - 1, hy - 4, "R"); hP(hx + 1, hy - 4, "R"); // the comb
  hH(hx + 3, hx + 3, hy, "O"); hH(hx + 3, hx + 3, hy + 1, "O"); hP(hx + 2, hy + 1, "O"); hP(hx + 2, hy + 2, "R");
  if (f === 7) hH(hx, hx + 1, hy, "V"); else if (f === 8) { hH(hx - 1, hx + 1, hy - 1, "Y"); hH(hx - 1, hx + 1, hy + 1, "Y"); hP(hx - 1, hy, "Y"); hP(hx, hy, "k"); hP(hx + 1, hy, "k"); } else { hP(hx + 1, hy - 1, "k"); hP(hx + 1, hy, "k"); }
  return g;
};
const HEN = Array.from({ length: 10 }, (_, f) => henFrame(f, false));
const HEN_WIND = Array.from({ length: 10 }, (_, f) => henFrame(f, true));
const PIG_SNOW = snowTop(PIG, { maxRow: 30, thick: 2 }).map((o, f) => {
  const g = o.map((r) => [...r]), rows = PIG[f];
  for (let x = 4; x <= 16; x++) { const y = rows.findIndex((r) => r[x] !== "."); if (y >= 0) for (let j = 0; j <= (x > 5 && x < 15 ? 2 : 1); j++) if (g[y + 1 + j] && rows[y + j] && rows[y + j][x] !== ".") g[y + 1 + j][x + 1] = "n"; }
  return g.map((r) => r.join(""));
});
// Snow on the hen: very pale, with a blue-grey edge under it; the comb and head left bare.
const HEN_SNOW = HEN.map((_, f) => {
  const rows = HEN[f], g = grid(HW + 2, rows.length + 2);
  for (let x = 1; x <= 11; x++) {
    const y = rows.findIndex((r) => r[x] !== ".");
    if (y < 0 || rows[y][x] === "R") continue;
    for (let j = 0; j < 2; j++) px(g, x + 1, y + j, "J");
    if (rows[y + 1] && rows[y + 1][x] !== ".") px(g, x + 1, y + 2, "V");
  }
  return out(g);
});

// The furrow, one tile: clods at both sides of a trench of dark earth; in rain mud with a puddle; in snow white banks.
const furrowTile = (kind) => {
  const g = grid(37, 8), [P, H] = pen(g);
  if (kind === "snow") { H(0, 36, 1, "W"); H(0, 36, 6, "W"); for (const x of [1, 9, 15, 24, 31]) { H(x, x + 2, 0, "W"); H(x + 3, x + 4, 7, "W"); } }
  for (let y = 2; y <= 5; y++) H(0, 36, y, y === 2 ? "E" : y === 5 ? "E" : "F");
  if (kind !== "snow") {
    for (const [x, n, y] of [[1, 4, 1], [2, 2, 0], [9, 2, 1], [14, 1, 0], [18, 5, 1], [19, 3, 0], [27, 2, 1], [32, 3, 1], [33, 1, 0]]) H(x, x + n - 1, y, y ? "B" : "E");
    for (const [x, n] of [[0, 2], [6, 4], [15, 1], [22, 3], [30, 1], [35, 2]]) H(x, x + n - 1, 6, "E");
  } else for (const x of [4, 13, 19, 29]) P(x, 3, "E");
  if (kind === "rain") { H(6, 15, 3, "V"); H(7, 14, 4, "I"); H(8, 10, 3, "I"); P(12, 4, "W"); }
  return g;
};
const STRAW = (() => {
  const g = grid(40, 8), [P, H] = pen(g);
  for (let x = 1; x < 39; x++) { const top = 3 + ((x * 7) % 3) - (x > 3 && x < 36 ? 1 : 0); for (let y = top; y < 8; y++) if ((x + y * 3) % 5) P(x, y, (x * 3 + y) % 4 ? "Y" : "Z"); }
  H(0, 39, 7, "Z"); H(2, 7, 2, "Y"); H(31, 38, 3, "Y"); P(0, 5, "Z"); P(39, 5, "Z");
  return g;
})();
const FOG = (() => {
  const g = grid(60, 26), [P] = pen(g);
  for (const [cx, cy, rx, ry] of [[20, 18, 18, 7], [40, 15, 17, 9], [48, 21, 12, 5], [30, 9, 11, 6], [12, 22, 11, 4]])
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      if (d <= 1 && (d < 0.5 ? (x + y) % 2 === 0 : x % 2 === 0 && y % 2 === 0)) P(x, y, "G");
    }
  return g;
})();
const BREATH = [[".VVVV.", "VWWWWV", "VWWWWV", ".VVVV."]];
const DROP = [[".I", "II", "II"]];
const CLOD = [[".EE", "EFE", "FF."]];
const WISP = [["..Y", ".Z.", "Y.."]];

const PK_ART = {
  pig: { frames: PIG, pal: PK_PAL }, pigStorm: { frames: PIG_STORM, pal: PK_PAL }, pigSnow: { frames: PIG_SNOW, pal: PK_PAL, ring: false },
  hen: { frames: HEN, pal: PK_PAL }, henWind: { frames: HEN_WIND, pal: PK_PAL }, henSnow: { frames: HEN_SNOW, pal: PK_PAL, ring: false },
  furrow: { frames: [furrowTile("dry")], pal: PK_PAL, ring: false }, furrowRain: { frames: [furrowTile("rain")], pal: PK_PAL, ring: false },
  furrowSnow: { frames: [furrowTile("snow")], pal: PK_PAL, ring: false }, straw: { frames: [STRAW], pal: PK_PAL },
  fog: { frames: [FOG], pal: PK_PAL, ring: false }, breath: { frames: BREATH, pal: PK_PAL, ring: false }, drop: { frames: DROP, pal: PK_PAL, ring: false }, clod: { frames: CLOD, pal: PK_PAL }, wisp: { frames: WISP, pal: PK_PAL, ring: false },
};
const pkSprites = lazyArt(PK_ART);

// ---- the story's choices (pure; the unit tests check it)
const pkWeather = (ctx) => ({
  rain: ctx.family === "rain" || ctx.family === "storm",
  storm: ctx.family === "storm",
  wind: windOf(ctx) >= 2,
  snow: ctx.family === "snow",
  freezing: ctx.band === "freezing",
  fog: ctx.family === "fog",
  hot: ctx.band === "hot" || (Number.isFinite(ctx.temperature) && ctx.temperature >= 25),
});
// The sequences of a time of day, taken in turn.
const pkList = (ctx) => (ctx.phase === "night" ? ["asleep"] : ctx.phase === "dawn" ? ["forward"] : ctx.phase === "morning" ? ["barrel", "forward"]
  : ctx.phase === "dusk" ? ["shred"] : ["dinner", "shred"]);
// What plays: the sequence by its turn, and where: "kitchen" (a card of 260 px or more), "small" (200 to 260: the girl
// and the grandfather only), "yard" (a card of 200 px or more) or "bottom" (no card for it: the pig and the hen).
function pkPlan(ctx, turn = 0, cardW = 400) {
  const list = pkList(ctx);
  let scene = list[turn % list.length];
  const indoor = scene === "barrel" || scene === "dinner" || scene === "shred";
  if (!cardW) return { scene: "forward", where: "bottom", wx: pkWeather(ctx) };
  return { scene, where: indoor ? (cardW >= 260 ? "kitchen" : "small") : "yard", wx: pkWeather(ctx) };
}

// ---- the kitchen: painted whole into one canvas, so that every thing is where a hand holds it.
const KH = 42, KF = 40; // the canvas' height and the floor's row
// The places; shred: what stands elsewhere when the shreds go up (their threads need free air).
const KW = { kitchen: 128, small: 100 };
const PLACE = {
  // at dinner the mother's place is between the children, the pot before her: every plate within her spoon's reach
  kitchen: { gp: 30, girl: 47, boy: 87, mum: 66, pot: 66, plates: [41, 53, 82, 95], mash: 105, sauce: 115, table: [21, 125], barrel: 64, bgp: 49, bgirl: 82,
    // at the shreds the boy sits beside the grandfather: nobody's arm goes over a head
    shred: { boy: 58, girl: 83, mum: 121, pot: 118, steamX: -3, plates: [32, 83, 58, 45], mash: 95, sauce: 105 } },
  small: { gp: 30, girl: 64, boy: null, mum: null, pot: 47, plates: [32, 64], mash: 80, sauce: 91, table: [21, 98], barrel: 50, bgp: 35, bgirl: 68,
    shred: { girl: 62, pot: 73, plates: [32, 62], mash: 85, sauce: 94 } },
};
const placeOf = (size, scene) => (scene === "shred" ? { ...PLACE[size], ...PLACE[size].shred } : PLACE[size]);
const WHO = {
  gp: { h: 26, leg: 8, w: 11, shirt: "R", hair: "W" }, mum: { h: 31, leg: 8, w: 11, shirt: "e", hair: "F" },
  boy: { h: 20, leg: 5, w: 9, shirt: "u", hair: "B" }, girl: { h: 18, leg: 4, w: 9, shirt: "Y", hair: "E" },
};
const shoulder = (p, side) => [Math.round(p.x) + side * 4, KF - Math.round(p.lift) - WHO[p.k].h + Math.round(p.bend || 0) + 11];
// One person, without the arms (they are drawn over the table).
function person(g, p) {
  const [P, H, V] = pen(g), W = WHO[p.k], x = Math.round(p.x), base = KF - Math.round(p.lift), bend = Math.round(p.bend || 0), top = base - W.h + bend, half = W.w >> 1;
  const hip = p.seated ? Math.min(KF - 7, base - W.leg) : base - W.leg + Math.min(bend, W.leg - 3);
  if (p.stool) { // the chair behind the table, there also while its sitter stands
    H(x - half - 1, x + half + 1, KF - 6, "B"); H(x - half - 1, x + half + 1, KF - 5, "E");
    for (const i of [-half - 1, half]) { V(x + i, KF - 4, KF, "E"); V(x + i + 1, KF - 4, KF, "E"); }
  }
  if (p.seated) {
    const l = p.k === "gp" ? "M" : "u", foot = p.k === "girl" ? KF - 2 : KF; // the little one's feet do not reach the floor
    H(x - 3, x + 3, KF - 7, l);
    for (const s of [-3, 2]) { for (let y = KF - 6; y < foot; y++) H(x + s, x + s + 1, y, l); H(x + s - (s < 0 ? 1 : 0), x + s + (s < 0 ? 1 : 2), foot, "F"); }
  } else if (p.k === "mum") {
    for (let y = hip - 1; y <= KF - 1; y++) H(x - half - (y > hip + 2 ? 1 : 0), x + half + (y > hip + 2 ? 1 : 0), y, "e");
    H(x - 2, x - 1, KF, "F"); H(x + 1, x + 2, KF, "F");
  } else {
    const l = p.k === "gp" ? "E" : "u";
    for (let y = hip; y < KF; y++) { H(x - 3, x - 1, y, l); H(x + 1, x + 3, y, l); }
    if (p.tip && base < KF) { for (const s of [-2, 2]) { V(x + s, KF - 2, KF, "F"); } } // on tiptoe: heels up, only the toes down
    else { H(x - 4, x - 1, KF, "F"); H(x + 1, x + 4, KF, "F"); }
  }
  for (let y = top + 9; y <= hip; y++) H(x - half, x + half, y, W.shirt);
  if (p.k === "gp") { // a checked shirt, braces
    for (let y = top + 9; y <= hip; y++) for (let i = x - half; i <= x + half; i++) if ((y % 3 === 0) || ((i - x + 9) % 3 === 0)) px(g, i, y, y % 3 === 0 && (i - x + 9) % 3 === 0 ? "W" : "d");
    V(x - 3, top + 9, hip, "F"); V(x + 3, top + 9, hip, "F"); H(x - half, x + half, hip, "F");
  }
  if (p.k === "mum") { for (let y = top + 13; y <= base - 3; y++) H(x - 3, x + 3, y, "W"); V(x - 3, top + 9, top + 12, "W"); V(x + 3, top + 9, top + 12, "W"); H(x - half, x + half, top + 13, "G"); }
  if (p.hot) for (const s of [-1, 1]) px(g, x + s * half, top + 12, "s");
  // the head, 8 wide (9 with the middle), turned or tipped with hx and hy
  const hx = x + Math.round(p.hx || 0), hy = top + Math.round(p.hy || 0), d = p.look || 0;
  for (let y = Math.min(hy + 8, top + 8); y <= top + 8; y++) H(Math.min(x, hx) - 1, Math.max(x, hx) + 1, y, "s"); // the neck, also under a head drawn up
  for (let y = 1; y <= 8; y++) { const h = p.k === "gp" && y === 1 ? 3 : y === 1 || y === 8 ? 2 : 4; H(hx - h, hx + h, hy + y, "s"); }
  if (p.k === "gp") {
    H(hx - 1, hx + 1, hy, "s"); P(hx - 1, hy + 1, "W"); // bald
    for (const s of [-1, 1]) { V(hx + s * 4, hy + 3, hy + 6, "W"); V(hx + s * 5, hy + 3, hy + 5, "W"); }
    for (let y = 6; y <= 8; y++) H(hx - (y === 8 ? 2 : 4), hx + (y === 8 ? 2 : 4), hy + y, "W");
    H(hx - 1 + d, hx + d, hy + 7, "d");
    if (p.mouth === "o") { H(hx - 1, hx + 1, hy + 6, "d"); H(hx - 1, hx + 1, hy + 7, "d"); }
  } else {
    H(hx - 2, hx + 2, hy, W.hair); H(hx - 4, hx + 4, hy + 1, W.hair); H(hx - 4, hx + 4, hy + 2, W.hair);
    for (const s of [-1, 1]) V(hx + s * 4, hy + 2, hy + (p.k === "girl" ? 9 : p.k === "mum" ? 6 : 3), W.hair);
    if (p.k === "girl") { for (const i of [-3, -1, 1, 3]) P(hx + i, hy + 3, W.hair); for (const s of [-1, 1]) V(hx + s * 5, hy + 4, hy + 10, W.hair); }
    if (p.k === "mum") { ell(g, hx, hy - 1.5, 2.6, 1.8, "F"); }
    const m = p.mouth || "";
    if (m === "o") { H(hx - 1 + d, hx + d, hy + 6, "d"); H(hx - 1 + d, hx + d, hy + 7, "d"); }
    else if (m !== "none") H(hx - 1 + d, hx + d + (m === "smile" ? 1 : 0), hy + 7, "d");
  }
  const ex = [hx - 2 + d, hx + 2 + d], ey = hy + (p.k === "gp" ? 4 : 4);
  for (const e of ex) {
    if (p.eyes === "shut") H(e - 1, e, ey + (p.pinch ? 0 : 1), "k");
    else if (p.eyes === "wide") { H(e - 1, e, ey, "W"); H(e - 1, e, ey + 1, "W"); P(e, ey + (e < hx ? 1 : 0), "k"); P(e, ey + 1, "k"); H(e - 1, e, ey - 2, "F"); }
    else { P(e, ey, "k"); P(e, ey + 1, "k"); }
  }
}
// One arm from the shoulder to the hand, a skin hand of 3 px at its end.
function arm(g, p, side, hand) {
  const [sx, sy] = shoulder(p, side), [x, y] = hand.map(Math.round), c = WHO[p.k].shirt;
  const k = p.hot ? 0.3 : 0.5;
  const mid = [Math.round(sx + (x - sx) * k) + side * (side > 0 && p.elbow ? p.elbow : 1), Math.round(sy + (y - sy) * k) + 1];
  const half = (a, b, ch) => { line(g, a[0], a[1], b[0], b[1], ch); line(g, a[0], a[1] + 1, b[0], b[1] + 1, ch); };
  half([sx, sy], mid, c);
  half(mid, [x, y], p.hot ? "s" : c);
  if (p.pinch && side > 0) return; // the small hand at the nose is drawn over the face
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) px(g, x + i, y + j, "s");
}
const armsOf = (g, p) => { arm(g, p, -1, p.hl || restHand(p, -1)); arm(g, p, 1, p.hr || restHand(p, 1)); };
const restHand = (p, side) => (p.seated ? [p.x + side * 7, KF - 10] : [p.x + side * 6, KF - p.lift - WHO[p.k].h + (p.bend || 0) + (WHO[p.k].h > 22 ? 19 : 15)]);

const kraut = (g, x, y, w) => { const [P, H] = pen(g); H(x - w, x + w, y, "4"); H(x - w + 1, x + w - 1, y - 1, "4"); for (let i = -w; i <= w; i += 2) P(x + i, y - (i % 4 ? 1 : 0), "6"); };
// A long pale thread of cabbage hanging from (x, y), len px: wavy, with an olive edge so that it shows.
function thread(g, x, y, len) {
  for (let i = 0; i <= len; i++) {
    const w = [0, 0, 0, 1, 1, 1, 0, 0, 0, -1, -1, -1][i % 12], yy = y + i;
    px(g, x + w - 1, yy, "4"); px(g, x + w, yy, "4"); px(g, x + w + 1, yy, "6");
  }
}
// The same thread sagging from the fork's tines at a to the mouth at b: the end being eaten.
function threadTo(g, a, b, sag) {
  const c = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40, at = (k) => Math.round((1 - u) * (1 - u) * a[k] + 2 * u * (1 - u) * c[k] + u * u * b[k]);
    px(g, at(0), at(1), "4"); px(g, at(0), at(1) + 1, "6");
  }
}
// A fork in a hand: the handle runs from the hand toward the tip, three tines there.
function fork(g, hand, tip, up) {
  const [hx, hy] = hand.map(Math.round), [tx, ty] = tip.map(Math.round);
  line(g, hx, hy, tx, ty, "B"); line(g, hx + 1, hy, tx + 1, ty, "E");
  for (let i = tx - 2; i <= tx + 2; i++) px(g, i, ty, "B");
  const d = up ? -1 : 1;
  for (const i of [-2, 0, 2]) { px(g, tx + i, ty + d, "B"); px(g, tx + i, ty + 2 * d, "B"); }
}
function spoon(g, hand, tip, load) {
  const [hx, hy] = hand.map(Math.round), [tx, ty] = tip.map(Math.round);
  line(g, hx, hy, tx, ty, "M"); line(g, hx + 1, hy, tx + 1, ty, "G");
  for (let j = 0; j <= 2; j++) for (let i = -2; i <= 2; i++) if (j < 2 || Math.abs(i) < 2) px(g, tx + i, ty + j, "G");
  if (load) kraut(g, tx, ty, 2);
}
// The big black pot, its bottom at y: two handles; its lid with a knob, or the sauerkraut up to the rim.
function pot(g, x, y, lid) {
  const [P, H, V] = pen(g);
  for (let j = 0; j < 7; j++) H(x - (j === 6 ? 4 : 5), x + (j === 6 ? 4 : 5), y - j, "k");
  V(x - 3, y - 4, y - 2, "M");
  H(x - 6, x + 6, y - 7, "M");
  for (const s of [-1, 1]) { P(x + s * 7, y - 5, "k"); P(x + s * 6, y - 6, "k"); P(x + s * 6, y - 4, "k"); P(x + s * 7, y - 4, "k"); }
  if (lid) potLid(g, x, y - 8);
  else { H(x - 5, x + 5, y - 8, "4"); H(x - 4, x + 4, y - 9, "4"); H(x - 2, x + 2, y - 10, "4"); for (const i of [-4, -1, 2, 4]) P(x + i, y - 8, "6"); P(x, y - 9, "6"); }
}
function potLid(g, x, y, edge) {
  const [P, H, V] = pen(g);
  if (edge) { V(x, y - 9, y + 2, "M"); V(x + 1, y - 8, y + 1, "k"); P(x + 2, y - 4, "M"); P(x + 2, y - 3, "M"); return; } // leaning against the pot
  H(x - 6, x + 6, y, "M"); H(x - 4, x + 4, y - 1, "k"); H(x - 1, x + 1, y - 2, "M"); H(x - 1, x + 1, y - 3, "M"); }
function steam(g, x, y, t, beside) {
  for (let s = 0; s < 3; s++) for (let i = 0; i < 9; i++) {
    const yy = y - i - ((t >> 7) % 2), xx = x + (beside ? [-9, 9, 11][s] : s * 4 - 4) + [0, 1, 1, 0, -1, -1][(i + (t >> 8) + s * 2) % 6];
    if ((i + s) % 5 !== 4) { px(g, xx, yy, "W"); px(g, xx + 1, yy, "G"); }
  }
}
// The barrel: staves, two iron hoops, no tap; its lid with a stone on it, or the pale shreds inside.
function barrel(g, x, open) {
  const [P, H, V] = pen(g);
  for (let y = KF - 10; y <= KF; y++) { const b = y > KF - 8 && y < KF - 1 ? 1 : 0; H(x - 7 - b, x + 7 + b, y, "B"); }
  for (const i of [-5, -2, 2, 5]) V(x + i, KF - 10, KF, "E");
  H(x - 8, x + 8, KF - 8, "M"); H(x - 8, x + 8, KF - 2, "M"); H(x - 8, x + 8, KF - 7, "F"); H(x - 8, x + 8, KF - 1, "F");
  if (open) { H(x - 7, x + 7, KF - 10, "E"); H(x - 6, x + 6, KF - 10, "4"); H(x - 5, x + 5, KF - 11, "4"); H(x - 2, x + 3, KF - 12, "4"); for (const i of [-4, -1, 2, 5]) P(x + i, KF - 10, "6"); P(x, KF - 11, "6"); P(x + 3, KF - 11, "6"); }
}
const barrelLid = (g, x, y, up) => { const [, H, V] = pen(g); if (up) { V(x - 2, y - 12, y - 2, "E"); V(x - 1, y - 13, y - 1, "l"); V(x, y - 14, y, "l"); V(x + 1, y - 13, y - 1, "l"); V(x + 2, y - 12, y - 2, "E"); } else { H(x - 8, x + 8, y, "E"); H(x - 7, x + 7, y - 1, "l"); } };
const stone = (g, x, y) => { const [, H] = pen(g); H(x - 2, x + 2, y, "M"); H(x - 3, x + 3, y - 1, "M"); H(x - 2, x + 1, y - 2, "G"); };
function table(g, [a, b]) {
  const [P, H, V] = pen(g), y = KF - 9;
  H(a, b, y, "l"); H(a, b, y + 1, "B"); H(a, b, y + 2, "E");
  for (let j = y + 3; j <= KF; j++) { H(a + 2, a + 4, j, "E"); H(b - 4, b - 2, j, "E"); }
}
const plate = (g, x, food) => {
  const [P, H] = pen(g), y = KF - 10;
  if (food.mash) { // the heap with its own rim, so that it shows on white and the sauerkraut lies on something
    const m = grid(g[0].length, KH), [, mH] = pen(m);
    mH(x - 5, x, y - 1, "n"); mH(x - 4, x - 1, y - 2, "n");
    if (food.mash === 2) { mH(x - 5, x - 4, y - 3, "n"); mH(x - 1, x, y - 3, "n"); mH(x - 5, x - 4, y - 2, "n"); mH(x - 1, x, y - 2, "n"); mH(x - 3, x - 2, y - 2, "."); }
    rim(m, "V");
    if (food.mash === 2) { m[y - 2][x - 3] = "."; m[y - 2][x - 2] = "."; m[y - 1][x - 3] = "M"; m[y - 1][x - 2] = "M"; }
    m.forEach((r, j) => r.forEach((c, i) => { if (c !== ".") px(g, i, j, c); }));
  }
  H(x - 5, x + 5, y, "v"); H(x - 4, x + 4, y + 1, "u");
  if (food.kraut) kraut(g, x + 3, y - 1, 2);
  if (food.in) { H(x - 3, x - 2, y - 2, "4"); px(g, x - 3, y - 3, "4"); px(g, x - 2, y - 2, "6"); }
};
// A bowl on a free stretch of the table: heaped high when full, its filling low inside when half empty.
const bowl = (g, x, ch, shade, full) => {
  const [, H] = pen(g), y = KF - 10;
  H(x - 3, x + 3, y, "u"); H(x - 4, x + 4, y - 1, "v"); H(x - 4, x + 4, y - 2, "v");
  if (full) { H(x - 3, x + 3, y - 3, ch); H(x - 3, x + 3, y - 4, ch); H(x - 1, x + 1, y - 5, ch); px(g, x, y - 4, shade); px(g, x - 1, y - 3, shade); }
  else { H(x - 3, x + 3, y - 2, ch); H(x - 3, x - 1, y - 3, ch); px(g, x, y - 2, shade); }
  rim(g, "V");
};
// The window on its piece of wall, at the left: the weather outside.
function wallAndWindow(g, S, t) {
  const [P, H, V] = pen(g), wx = S.wx, k = t >> 7;
  for (let y = KF - 31; y <= KF; y++) H(0, 19, y, "5");
  H(0, 19, KF - 1, "E"); H(0, 19, KF, "E"); H(0, 19, KF - 31, "l");
  const x0 = 2, x1 = 17, y0 = KF - 28, y1 = KF - 12;
  const sky = wx.storm ? "M" : wx.fog ? "G" : S.phase === "dusk" ? "O" : S.phase === "night" ? "u" : wx.rain || wx.snow ? "G" : "v";
  for (let y = y0; y <= y1; y++) H(x0, x1, y, sky);
  H(x0, x1, y1 - 1, wx.snow ? "n" : "e"); H(x0, x1, y1, wx.snow ? "n" : "e"); H(x0 + 2, x0 + 7, y1 - 2, wx.snow ? "n" : "e");
  if (wx.hot) { for (let j = 0; j < 4; j++) H(x0 + 2, x0 + 5, y0 + 2 + j, "y"); }
  if (wx.rain) for (let i = 0; i < 9; i++) { const x = x0 + (i * 5) % 15, y = y0 + ((i * 7 + k * 3) % 14); V(x, y, y + 2, "u"); if (wx.storm) P(x + 1, y + 1, "u"); }
  if (wx.storm && t % 2600 < 160) { line(g, 11, y0 + 1, 8, y0 + 7, "y"); line(g, 8, y0 + 7, 11, y0 + 8, "y"); line(g, 11, y0 + 8, 9, y0 + 13, "y"); }
  if (wx.snow) for (let i = 0; i < 11; i++) P(x0 + (i * 7 + (k % 2)) % 15, y0 + ((i * 5 + k) % 16), "n");
  if (wx.wind && !wx.rain) for (let i = 0; i < 4; i++) { const x = x0 + ((i * 6 + k * 2) % 14); H(x, x + 1, y0 + 3 + i * 3, i % 2 ? "B" : "W"); }
  if (wx.fog) for (let y = y0 + 4; y <= y1; y += 3) H(x0, x1, y, "n");
  // the frame and cross bars; in the heat the right leaf swung open into the room
  H(x0 - 1, x1 + 1, y0 - 1, "E"); H(x0 - 1, x1 + 1, y1 + 1, "E"); H(x0 - 2, x1 + 2, y1 + 2, "B"); V(x0 - 1, y0, y1, "E"); V(x1 + 1, y0, y1, "E");
  if (wx.hot) { V(9, y0, y1, "W"); H(x0, 9, y0 + 8, "W"); for (let i = 0; i < 6; i++) { V(x1 - i + 2, y0 + 1 + (i >> 1), y1 + 3 - (i >> 1), i === 0 || i === 5 ? "W" : sky); P(x1 - i + 2, y0 + 1 + (i >> 1), "W"); P(x1 - i + 2, y1 + 3 - (i >> 1), "W"); } }
  else { V(9, y0, y1, "W"); H(x0, x1, y0 + 8, "W"); }
  if (wx.freezing) for (const [cx, cy, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]])
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3 - j; i++) P(cx + sx * i, cy + sy * j, "n");
}
const KPAL = { ...PK_PAL, 4: "#ece7b4", 5: "#e3c79a", 6: "#8a8a3c" };
// Paint the whole kitchen as S says.
function paintRoom(cv, S, t) {
  const c = cv.getContext("2d"), W = cv.width, M = placeOf(S.size, S.scene);
  c.clearRect(0, 0, W, KH);
  const layer = (fn, a = 1, ring = true) => {
    if (a <= 0) return;
    const g = grid(W, KH);
    fn(g);
    const rows = ring ? out(g) : g.map((r) => (Array.isArray(r) ? r.join("") : r)), o = ring ? 1 : 0;
    c.globalAlpha = a;
    rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== ".") { c.fillStyle = KPAL[r[x]] || "#000"; c.fillRect(x - o, y - o, 1, 1); } });
    c.globalAlpha = 1;
  };
  layer((g) => wallAndWindow(g, S, t));
  const people = Object.values(S.p).filter(Boolean);
  // those behind: the mother first
  for (const p of [...people].sort((a, b) => (a.k === "mum" ? -1 : b.k === "mum" ? 1 : 0))) {
    layer((g) => person(g, p), p.a);
    if (S.behind && p.k === "mum") { // carrying the pot in, she passes behind those who sit, and the pot with her
      layer((g) => pot(g, Math.round(S.pot[0]), Math.round(S.pot[1]), S.pot[2]), S.potA);
      layer((g) => armsOf(g, p), p.a);
    }
  }
  if (S.scene === "barrel") {
    layer((g) => barrel(g, M.barrel, S.open));
    if (S.lid) layer((g) => barrelLid(g, Math.round(S.lid[0]), Math.round(S.lid[1]), S.lid[2]));
    if (S.stone) layer((g) => stone(g, Math.round(S.stone[0]), Math.round(S.stone[1])));
  } else {
    layer((g) => table(g, M.table));
    M.plates.forEach((x, i) => layer((g) => plate(g, x, S.plates[i] || {})));
    layer((g) => bowl(g, M.mash, "n", "G", S.full));
    layer((g) => bowl(g, M.sauce, "y", "O", S.full));
    const potA = S.potA == null ? 1 : S.potA; // carried in, it fades in with the one who carries it
    if (S.pot && !S.behind) layer((g) => pot(g, Math.round(S.pot[0]), Math.round(S.pot[1]), S.pot[2]), potA);
    if (S.lid) layer((g) => potLid(g, Math.round(S.lid[0]), Math.round(S.lid[1]), S.lid[2]));
    if (S.steam && S.pot) layer((g) => steam(g, Math.round(S.pot[0]) + (M.steamX || 0), Math.round(S.pot[1]) - (S.pot[2] ? 13 : 12), t, S.carried), S.steam * potA, false);
  }
  // arms and hands, over the table
  for (const p of people) if (!(S.behind && p.k === "mum")) layer((g) => armsOf(g, p), p.a);
  // what the hands hold
  for (const it of Object.values(S.held).filter(Boolean)) {
    layer((g) => {
      if (it.kind === "pinch") { // finger and thumb at her nose, the hand coming up past the chin; skin, shaded, no outline
        const [x, y] = it.hand.map(Math.round);
        for (const [i, j] of [[0, 0], [0, 1], [1, 0], [1, 1], [2, 1], [1, 2], [2, 2], [3, 2], [3, 3]]) px(g, x + i, y + j, "s");
        for (const [i, j] of [[-1, 0], [0, -1], [1, -1], [2, 0], [3, 1], [4, 2], [-1, 1], [0, 2], [1, 3], [2, 3]]) px(g, x + i, y + j, "7");
      }
      if (it.thread && it.to) threadTo(g, it.tip, it.to, it.sag);
      else if (it.thread) thread(g, Math.round(it.tip[0]) - 1, Math.round(it.tip[1]) + 2, Math.round(it.thread));
      if (it.kind === "fork") { fork(g, it.hand, it.tip, it.up); if (it.load) kraut(g, Math.round(it.tip[0]), Math.round(it.tip[1]) + 3, 3); }
      if (it.kind === "spoon") spoon(g, it.hand, it.tip, it.load);
    }, 1, it.kind !== "pinch");
    if (it.over) layer((g) => { const [x, y] = it.hand.map(Math.round); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) px(g, x + i, y + j, "s"); });
  }
  const q = (v) => (v ? v.map(Math.round).join(",") : "");
  Object.assign(cv.dataset, {
    pk: "kitchen", scene: S.scene, size: S.size, open: S.open ? 1 : 0, full: S.full ? 1 : 0, pot: q(S.pot && S.pot.slice(0, 2)), lidded: S.pot && S.pot[2] ? 1 : 0,
    plates: M.plates.map((_, i) => (S.plates[i] && S.plates[i].kraut ? 1 : 0)).join(""), mash: M.plates.map((_, i) => (S.plates[i] && S.plates[i].mash) || 0).join(""),
    threads: ["girl", "boy", "gp"].map((k) => Math.round((S.held[k] && S.held[k].thread) || 0)).join(","),
    who: people.filter((p) => p.a > 0.5).map((p) => p.k).join(" "), girl: S.p.girl ? `${S.p.girl.eyes || "open"}:${Math.round(S.p.girl.lift)}` : "",
    holder: Object.keys(S.held).filter((k) => S.held[k]).join(" "), nose: S.nose ? 1 : 0, gp: S.p.gp ? Math.round(S.p.gp.lift) : "",
  });
}
const canvasOf = (parent, W) => {
  let cv = parent.querySelector("canvas");
  if (!cv || cv.width !== W) { parent.innerHTML = `<canvas width="${W}" height="${KH}" style="display:block;width:${2 * W}px;height:${2 * KH}px;image-rendering:pixelated"></canvas>`; cv = parent.firstChild; }
  return cv;
};
const KIT = { id: "pk-kitchen" };

// ---- the kitchen's sequences
async function kitchen(run, ctx, P, D, card) {
  const size = P.where === "small" ? "small" : "kitchen", scene = P.scene, M = placeOf(size, scene), W = KW[size];
  const full = scene !== "shred" || ctx.phase !== "dusk";
  const who = (k, x, o) => ({ k, x, lift: 0, a: 1, hot: P.wx.hot, ...o });
  const S = { scene, size, wx: P.wx, phase: ctx.phase, p: {}, held: {}, plates: [], full, open: false, lid: null, stone: null, pot: null, steam: 0 };
  if (scene === "barrel") {
    S.p.gp = who("gp", M.bgp, { look: 1 });
    S.p.girl = who("girl", M.bgirl, { look: -1 });
    S.lid = [M.barrel, KF - 11]; S.stone = [M.barrel, KF - 13];
    // the wooden fork leans by the barrel until he takes it
    S.held.rest = { kind: "fork", up: true, hand: [M.barrel - 10, KF], tip: [M.barrel - 9, KF - 13] };
  } else {
    const seat = (k, x, lift, o) => who(k, x, { seated: true, stool: true, lift, ...o });
    S.p.gp = seat("gp", M.gp, 2, { look: 1 });
    S.p.girl = seat("girl", M.girl, 7);
    if (M.boy) S.p.boy = seat("boy", M.boy, 6);
    if (M.mum && scene !== "dinner") S.p.mum = who("mum", M.mum, { look: -1 });
    const served = scene === "shred";
    S.plates = M.plates.map(() => (served ? { kraut: true, mash: 1 } : { mash: 1 }));
    if (served) { S.pot = [M.pot, KF - 10, true]; S.steam = 0.6; }
    else if (!M.mum || D.st.pot) S.pot = [M.pot, KF - 10, true];
  }
  const d = run.decorate({
    id: KIT.id, zone: "centre-top", at: 0.5, w: 2 * W, h: 2 * KH, inset: 0, sink: 2, data: { el: card.el },
    pick: (cards, me) => cards.filter((k) => k.el === me.data.el),
    draw: (box) => paintRoom(canvasOf(box.el, W), S, performance.now()),
    grow: (box) => fadeIn(box, 700), leave: fadeOut,
  });
  const paint = () => { for (const b of boxesOf(d)) paintRoom(canvasOf(b.el, W), S, performance.now()); };
  // fn(0 … 1) over ms, painted as it goes
  const over = async (ms, fn) => {
    const t0 = performance.now();
    for (;;) {
      const u = Math.min(1, (performance.now() - t0) / ms);
      if (fn) fn(u);
      paint();
      if (u >= 1) return;
      if (!(await run.sleep(70))) throw STOP;
    }
  };
  const mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const env = { run, S, M, D, over, mix, paint };
  try {
    paint();
    await over(1200);
    await { barrel: barrelScene, dinner: dinnerScene, shred: shredScene }[scene](env);
    await over(1200);
  } catch (e) {
    if (e !== STOP) throw e;
    return;
  }
  if (!d.dead) await DECOR.retire(d);
}

async function barrelScene({ S, M, over, mix }) {
  const gp = S.p.gp, girl = S.p.girl, bx = M.barrel, rim = KF - 11;
  const rest = (p, s) => restHand(p, s);
  // he lifts the stone off and sets it on the floor, bending, then the lid, and stands it against the barrel
  const reach = [bx - 6, KF - 14], reach2 = [bx - 2, KF - 14];
  await over(900, (u) => { gp.hr = mix(rest(gp, 1), reach2, u); gp.hl = mix(rest(gp, -1), reach, u); });
  const down = [gp.x - 9, KF];
  const both = (at, dx, dy) => { gp.hr = [at[0] + dx, at[1] - dy]; gp.hl = [at[0] - dx, at[1] - dy]; };
  await over(1400, (u) => { const at = mix([bx, KF - 13], down, u); at[1] -= Math.sin(u * Math.PI) * 10; S.stone = at; gp.bend = 6 * u * u; both(at, 3, 2); });
  await over(600, (u) => { gp.bend = 6 * (1 - u); gp.hr = mix([down[0] + 3, down[1] - 2], reach2, u); gp.hl = mix([down[0] - 3, down[1] - 2], reach, u); });
  S.open = true;
  const lean = [bx - 13, KF];
  await over(1300, (u) => { const at = mix([bx, rim], lean, u); at[1] -= Math.sin(u * Math.PI) * 10; S.lid = [at[0], at[1], u > 0.55]; both(at, 2, u > 0.55 ? 13 : 2); });
  await over(700, (u) => { gp.hr = mix([lean[0] + 2, lean[1] - 13], rest(gp, 1), u); gp.hl = mix([lean[0] - 2, lean[1] - 13], rest(gp, -1), u); });
  // on tiptoe, over the barrel, and she smells it
  await over(900, (u) => { girl.tip = true; girl.lift = 3 * u; girl.hx = -3 * u; girl.hy = 2 * u; });
  await over(1500);
  S.nose = true;
  // the nose, between the eyes and the mouth, and the wrist beside the chin
  const nose = () => [girl.x + (girl.hx || 0) - 1, KF - girl.lift - 18 + (girl.hy || 0) + 5];
  const wrist = () => [nose()[0] + 3, nose()[1] + 4];
  await over(500, (u) => { girl.hx = -3 + 6 * u; girl.hy = 2 - 3 * u; girl.hr = mix(rest(girl, 1), [girl.x + 7, KF - 11], u); });
  girl.eyes = "shut"; girl.pinch = true; girl.hr = wrist(); girl.elbow = 5;
  S.held.nose = { kind: "pinch", hand: nose() };
  await over(2500);
  delete S.held.nose; S.nose = false; girl.pinch = false;
  await over(600, (u) => { girl.lift = 3 * (1 - u); girl.hx = 3 * (1 - u); girl.hy = -(1 - u); girl.hr = mix(wrist(), rest(girl, 1), u); });
  girl.eyes = ""; girl.mouth = ""; girl.elbow = 0; girl.tip = false;
  // he takes the fork, dips it and holds shreds out to her
  const lie = [bx + 10, KF - 1];
  const grip = [bx - 10, KF - 3];
  await over(700, (u) => { gp.hr = mix(rest(gp, 1), grip, u); });
  delete S.held.rest;
  const F = (hand, tip, load) => ({ kind: "fork", hand, tip, load, over: true });
  const holdF = (p, side, hand, tip, load) => { p[side] = hand; return F(hand, tip, load); };
  await over(900, (u) => { const h = mix(grip, [bx - 6, KF - 20], u); S.held.gp = { ...holdF(gp, "hr", h, mix([bx - 9, KF - 13], [bx, KF - 18], u)), up: u < 0.5 }; });
  await over(700, (u) => { S.held.gp = holdF(gp, "hr", [bx - 6, KF - 20 + 4 * u], [bx, KF - 18 + 5 * u]); });
  const her = [girl.x - 7, KF - 12]; // the shreds hang at her mouth
  await over(1200, (u) => { S.held.gp = holdF(gp, "hr", mix([bx - 6, KF - 16], [bx + 1, KF - 18], u), mix([bx, KF - 13], her, u), true); });
  await over(700);
  girl.eyes = "shut";
  await over(900, (u) => { girl.hx = -3 * u; girl.mouth = "o"; });
  await over(700, (u) => { S.held.gp.load = u < 0.4; girl.mouth = u < 0.6 ? "o" : "smile"; });
  await over(900);
  // her eyes go wide; she takes the fork and dips it herself
  girl.eyes = "wide"; girl.hx = 0; girl.mouth = "o";
  await over(1800);
  girl.eyes = ""; girl.mouth = "smile";
  const meet = [girl.x - 11, KF - 15];
  await over(900, (u) => {
    const h = mix([bx + 1, KF - 18], meet, u);
    S.held.gp = holdF(gp, "hr", h, mix(her, [meet[0] - 4, meet[1] - 8], u));
    girl.hl = mix(rest(girl, -1), [meet[0] + 2, meet[1] + 1], u);
  });
  await over(600);
  delete S.held.gp;
  S.held.girl = F([meet[0] + 2, meet[1] + 1], [meet[0] - 4, meet[1] - 8]);
  await over(700, (u) => { gp.hr = mix(meet, rest(gp, 1), u); });
  const mine = (h, tip, load) => { S.held.girl = holdF(girl, "hl", h, tip, load); };
  await over(1000, (u) => { girl.hx = -Math.round(3 * u); girl.lift = 3 * u; mine(mix([meet[0] + 2, meet[1] + 1], [bx + 9, KF - 18], u), mix([meet[0] - 4, meet[1] - 8], [bx + 3, KF - 17], u)); });
  await over(800, (u) => mine([bx + 9, KF - 18 + 4 * u], [bx + 3, KF - 17 + 5 * u]));
  await over(900, (u) => mine([bx + 9, KF - 14 - 8 * u], [bx + 3, KF - 12 - 10 * u], true));
  await over(2200);
}

async function dinnerScene({ run, S, M, D, over, mix }) {
  const gp = S.p.gp, girl = S.p.girl, boy = S.p.boy, small = !M.mum, pot0 = [M.pot, KF - 10];
  let cook = gp;
  if (!small) {
    const first = !D.st.pot, mum = (S.p.mum = { k: "mum", x: first ? 121 : M.mum, lift: 0, a: 0, hot: S.wx.hot, look: -1 });
    cook = mum;
    if (first) {
      // in from the end of the card with the pot in both hands
      const carry = (x) => { mum.x = x; S.pot = [x, KF - 5, true]; mum.hl = [x - 7, KF - 10]; mum.hr = [x + 7, KF - 10]; }; // carried below the seated faces
      S.potA = 0; carry(121); S.steam = 0.8; S.carried = true; S.behind = true;
      await over(700, (u) => { mum.a = S.potA = u; });
      await over(3000, (u) => carry(121 + (M.pot + 3 - 121) * u));
      await over(900, (u) => { mum.x = M.pot + 3 - 3 * u; S.pot = [M.pot, KF - 5 - 5 * u, true]; mum.hl = [M.pot - 7, KF - 10 - 5 * u]; mum.hr = [M.pot + 7, KF - 10 - 5 * u]; });
      S.behind = false; // set down: it stands on the table
      diaryMark(D, "pot");
      await over(500);
    } else await over(800, (u) => { mum.a = u; });
    mum.hl = mum.hr = null;
  }
  const away = cook === gp;
  if (away) { await over(700, (u) => { gp.seated = false; gp.lift = 2 + 3 * u; }); } // the mother serves from her place, upright
    // the lid comes off: steam, and sauerkraut to the rim
  S.carried = !away; // the steam passes beside her face
  const top = [pot0[0], KF - 18], hand = () => (away ? "hr" : "hl");
  await over(700, (u) => { cook[hand()] = mix(restHand(cook, away ? 1 : -1), [top[0], top[1] - 4], u); });
  S.pot = [...pot0, false]; S.steam = 1;
  const rest = [M.pot + 9, KF - 10];
  const up = away ? [top[0], top[1] - 9] : [M.pot + 10, top[1] - 5]; // the mother takes it off to the side, clear of her face
  await over(600, (u) => { const at = mix(top, up, u); S.lid = at; cook[hand()] = [at[0], at[1] - 3]; });
  await over(900);
  await over(1000, (u) => { const at = mix(up, rest, u); S.lid = [at[0], at[1], !away && u > 0.7]; cook[hand()] = [at[0], at[1] - 3]; });
  cook[hand()] = null;
  await over(500);
  // the plates filled with the big spoon, one after another
  const spoonAt = (tip, load) => {
    // the mother's spoon goes to either side of her; over the pot both her hands are on it
    const dx0 = tip[0] - cook.x, lean = away ? 1 : Math.max(-4, Math.min(4, dx0)) / 4, sh = [shoulder(cook, 1)[0] - 4 + 4 * lean, shoulder(cook, 1)[1]];
    const dx = tip[0] - sh[0], dy = tip[1] - 2 - sh[1], k = Math.min(1, 9 / Math.hypot(dx, dy));
    const h = [sh[0] + dx * k, sh[1] + dy * k];
    cook.hl = !away && dx0 < 5 ? h : null;
    cook.hr = away || dx0 > -5 ? h : null;
    S.held.cook = { kind: "spoon", hand: h, tip, load, over: true };
  };
  const inPot = [pot0[0], KF - 18];
  let tip = [cook.x - 6, KF - 18], at = cook.x;
  const move = async (ms, to, stand, load) => { const from = tip, x0 = at; await over(ms, (u) => { at = x0 + (stand - x0) * u; cook.x = at; tip = mix(from, to, u); spoonAt(tip, load); }); };
  const order = M.plates.map((_, i) => i).reverse();
  for (const i of order) {
    const x = M.plates[i];
    await move(500, inPot, away ? M.pot - 11 : M.mum, false);
    await move(800, [x + 2, KF - 13], away ? (i ? x - 11 : M.gp) : M.mum, true);
    S.plates[i] = { mash: 1, kraut: true };
    await move(250, [x + 2, KF - 12], at, false);
  }
  await move(700, [(away ? M.gp + 10 : M.mum + 5), KF - 18], away ? M.gp : M.mum, false);
  delete S.held.cook; cook.hl = cook.hr = null;
  if (away) { await over(500, (u) => { gp.lift = 5 - 3 * u; }); gp.seated = true; }
  // the hollow in the mashed potatoes: the boy (on a narrow card the girl) first, then the grandfather looks and copies
  const maker = async (p, i, side2) => {
    const x = M.plates[i], mx = x - 2;
    const sp = (tipAt, load) => {
      const h = [tipAt[0] + side2 * 6, tipAt[1]]; // the spoon stays below the chin
      p[side2 > 0 ? "hr" : "hl"] = h; S.held[p.k] = { kind: "spoon", hand: h, tip: tipAt, load, over: true };
    };
    await over(600, (u) => sp(mix([x + side2 * 3, KF - 13], [mx, KF - 14], u)));
    await over(500, (u) => sp([mx, KF - 14 + 2 * u]));
    S.plates[i] = { mash: 2, kraut: true };
    await over(400, (u) => sp([mx, KF - 12 - 2 * u]));
    await over(600, (u) => sp(mix([mx, KF - 14], [x + 2, KF - 12], u)));
    await over(600, (u) => sp(mix([x + 2, KF - 12], [mx, KF - 15], u), true));
    await over(300, (u) => sp([mx, KF - 15 + 3 * u], u < 0.7));
    S.plates[i] = { mash: 2, kraut: true, in: true };
    await over(500);
    delete S.held[p.k]; p.hl = p.hr = null;
  };
  const first = boy || girl;
  first.hy = 1;
  await maker(first, boy ? 2 : 1, 1);
  first.hy = 0; first.mouth = "smile";
  gp.hx = 2; gp.hy = 1; gp.look = 1;
  await over(1500);
  gp.hx = 0; gp.hy = 1;
  await maker(gp, 0, -1);
  gp.hy = 0;
  await over(2000);
}

async function shredScene({ S, M, over, mix }) {
  const gp = S.p.gp, girl = S.p.girl, boy = S.p.boy, small = !M.mum;
  const plateY = KF - 13;
  // a fork in a hand (side: which arm), the hand on its holder's side of the thread that hangs from the tines
  const lift = (who, p, side, tip, len) => {
    const h = [tip[0] - side * 4, tip[1] + 2];
    p[side > 0 ? "hr" : "hl"] = h; p[side > 0 ? "hl" : "hr"] = null; S.held[who] = { kind: "fork", hand: h, tip, thread: len, over: true };
  };
  const rise = async (who, p, side, from, to, len, ms) => {
    await over(500, (u) => { p[side > 0 ? "hr" : "hl"] = mix(restHand(p, side), [from[0] - side * 4, from[1] + 2], u); });
    await over(ms, (u) => lift(who, p, side, mix(from, to, u), Math.max(1, len * u)));
  };
  // the girl's and the boy's side by side between the two of them; the grandfather's beside him
  const tx = gp.x + 13, gt = [small ? tx + 9 : girl.x - 10, KF - 27], bt = boy ? [boy.x + 10, KF - 31] : null;
  await rise("girl", girl, -1, [gt[0], plateY - 2], gt, 8, 1600);
  girl.mouth = "smile";
  await over(1000);
  if (boy) {
    await rise("boy", boy, 1, [bt[0], plateY - 2], bt, 12, 1600);
    boy.mouth = "smile";
    await over(1800);
  }
  // the grandfather's keeps coming, and he has to stand up
  gp.hr = null;
  await over(500, (u) => { gp.hr = mix(restHand(gp, 1), [tx - 4, plateY], u); });
  const own = (tip, len) => { const h = [tip[0] - 4, tip[1] + 1]; gp.hr = h; S.held.gp = { kind: "fork", hand: h, tip, thread: len, over: true }; };
  await over(1500, (u) => own([tx, plateY - 8 * u], 1 + 7 * u));
  gp.seated = false;
  await over(2200, (u) => { gp.lift = 2 + 3 * u; own([tx, plateY - 8 - 9 * u], 8 + 9 * u); gp.hy = 0; gp.look = 1; });
  gp.mouth = "o";
  await over(800);
  // both children stand up and measure theirs against his, the tops level: the boy lays his down and lifts it on
  // the grandfather's side, right beside the long one
  const top = plateY - 17, g2 = [small ? tx + 7 : gt[0], top], b2 = [tx + 5, top];
  if (boy) {
    await over(600, (u) => lift("boy", boy, 1, mix(bt, [bt[0], plateY], u), 12 - 10 * u));
    await over(700, (u) => lift("boy", boy, u < 0.5 ? 1 : -1, mix([bt[0], plateY], [b2[0], plateY], u), 2));
  }
  await over(1400, (u) => {
    girl.seated = false; girl.lift = 7 + u;
    lift("girl", girl, -1, mix(gt, g2, u), 8);
    if (boy) { boy.seated = false; boy.lift = 6 + 3 * u; lift("boy", boy, -1, mix([b2[0], plateY], b2, u), 2 + 10 * u); }
  });
  girl.eyes = "wide";
  if (boy) boy.eyes = "wide";
  await over(2200);
  girl.eyes = ""; if (boy) boy.eyes = "";
  await over(900, (u) => {
    girl.lift = 8 - u; lift("girl", girl, -1, mix(g2, gt, u), 8);
    if (boy) { boy.lift = 9 - 3 * u; lift("boy", boy, -1, mix(b2, [b2[0], plateY], u), 12 - 10 * u); }
  });
  girl.seated = true; if (boy) { boy.seated = true; delete S.held.boy; boy.hl = null; }
  // he eats it from the end, slowly, all of it: the free end in his open mouth, the fork and the arm beside his face
  const mouth = () => [gp.x + 1, KF - gp.lift - 26 + 7];
  const eat = (tip, len) => {
    const h = [tip[0] + 2, tip[1] + 3];
    gp.hr = h; S.held.gp = { kind: "fork", up: true, hand: h, tip, thread: len, to: mouth(), sag: 8 * (len / 17), over: true };
  };
  const out1 = [gp.x + 14, mouth()[1] - 3];
  gp.look = 0; gp.hy = 0; gp.eyes = "shut";
  await over(1200, (u) => eat(mix([tx, top], out1, u), 17));
  await over(4200, (u) => eat(mix(out1, [gp.x + 6, mouth()[1]], u), Math.max(1, 17 * (1 - u))));
  delete S.held.gp;
  await over(700, (u) => { gp.hr = mix([gp.x + 8, mouth()[1] + 3], restHand(gp, 1), u); });
  gp.mouth = ""; gp.hr = null; gp.eyes = "";
  await over(1200, (u) => { gp.lift = 5 - 3 * u; });
  gp.seated = true;
  await over(900);
  // the girl puts hers down
  await over(900, (u) => lift("girl", girl, -1, mix(gt, [gt[0], plateY], u), 8 - 6 * u));
  delete S.held.girl; girl.hl = null;
}

// ---- the yard: the pig and the hen
// the pig's name, written out for the conformance check
const PIG_IS = { name: "pig" };
// The leg they go along, the pig in front (pure): x0 the hen's place, x1 where the pig leaves.
const pkLeg = (l, r, y) => ({ x0: l + 24, x1: r - 30, y });
async function yard(run, ctx, P, card) {
  const S = pkSprites(), w = P.wx;
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  const L = card ? pkLeg(card.l, card.r, y) : pkLeg(0, innerWidth, y);
  const furrows = [];
  const clear = () => furrows.splice(0).forEach((e) => e.remove());
  const legs = card ? [{ c: card, x0: L.x0, x1: L.x1, y }] : null;
  await castPass(run, { legs, halt: clear }, async (C) => {
    const actors = [];
    const make = (sheet, name, snow) => {
      const a = C.actor(sheet, name, { dress: (el) => {
        LOOKS.dress(run, el, LOOKS.of(ctx), { umbrella: null, sweat: false });
        if (w.snow && snow) run.wear(el, snow, null, null, "snowcap");
      } });
      a.el.style.opacity = "0";
      actors.push(a);
      return a;
    };
    const show = (a, ms = 600) => $(C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms)).then(() => { a.el.style.opacity = "1"; });
    const fade = async (a, to, ms) => { const from = +a.el.style.opacity; await $(C.move(a.el, [{ opacity: from }, { opacity: to }], ms)); a.el.style.opacity = String(to); };
    // walk to x in ms, stepping n frames from `from`
    const go = async (a, x, ms, from, n, cyc) => {
      if (n > 1) C.cycle(a, from, n, cyc, a.d); else C.pose(a, from, a.d);
      const to = Math.round(x);
      await $(C.move(a.el, [C.at(a, a.x, a.y), C.at(a, to, a.y)], ms, "linear"));
      C.place(a, to, a.y, a.d);
    };
    // breath in the freezing air, drops shaken off in rain
    const airs = (a, mx, my, ex, ey) => {
      const at = () => { const r = a.el.getBoundingClientRect(); return r.left + r.width / 2; };
      const breathe = () => {
        if (C.done || run.halted || !a.el.isConnected) return;
        const low = a.low; // snout in the ground: the breath stays by it
        if (+a.el.style.opacity > 0.5 && !a.quiet) rise(run, run.stage, S.breath, at() + (mx(a) - (low ? 4 : 0)) * a.d, a.y - my(a), { dx: (low ? 3 : 6) * a.d, up: low ? 3 : 9, ms: 1100, clear: !card });
        run.later(1100, breathe);
      };
      const shake = () => {
        if (C.done || run.halted || !a.el.isConnected) return;
        if (+a.el.style.opacity > 0.5 && !a.quiet) {
          const from = { x: at() + ex * a.d, y: a.y - ey };
          for (const [dx, dy, lf] of [[-18, 6, 14], [-6, -2, 18], [12, 8, 12], [-24, 16, 8]]) C.toss(S.drop, 0, from, { x: from.x + dx * a.d, y: from.y + dy }, lf, 650, { attrs: 'data-pk="drop"' });
          run.fx(a.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(7deg)" }, { transform: "rotate(-7deg)" }, { transform: "rotate(0deg)" }], { duration: 320 });
        }
        run.later(2100, shake);
      };
      if (w.freezing) run.later(500, breathe);
      if (w.rain) run.later(1200, shake);
    };
    const henSheet = w.wind ? S.henWind : S.hen, pigSheet = w.storm ? S.pigStorm : S.pig;

    if (P.scene === "asleep") {
      const mid = Math.round((L.x0 + L.x1) / 2);
      const pig = make(pigSheet, PIG_IS.name, S.pigSnow), hen = make(henSheet, "hen", S.henSnow), straw = make(S.straw, "straw");
      C.place(pig, mid, y, 1); C.place(straw, mid - 2, y + 3, 1);
      const sit = (up) => C.place(hen, mid - 10, y - 23 - up, -1);
      sit(0); C.pose(pig, 10, 1); C.pose(hen, 7, -1);
      pig.el.parentNode.appendChild(straw.el); // the straw lies over its belly's edge
      pig.el.parentNode.appendChild(pig.el); pig.el.parentNode.appendChild(hen.el);
      airs(pig, () => 30, () => 12, 14, 24);
      await Promise.all([show(pig), show(hen), show(straw)]);
      const breathe = async (n) => { for (let i = 0; i < n; i++) { C.pose(pig, 11, 1); sit(4); await $(C.wait(1000)); C.pose(pig, 10, 1); sit(0); await $(C.wait(1000)); } };
      const dig = async () => {
        for (let i = 0; i < 2; i++) {
          C.pose(pig, 12, 1); await $(C.wait(330)); C.pose(pig, 13, 1); puff(run, mid + 30, y - 2, { n: 8, spread: 18, colour: "#d9b24a" });
          for (const [dx, lf] of [[18, 16], [8, 24], [26, 8]]) C.toss(S.wisp, 0, { x: mid + 30, y }, { x: mid + 30 + dx, y }, lf, 500, { attrs: 'data-pk="wisp"' });
          await $(C.wait(450));
        }
        C.pose(pig, 10, 1);
      };
      await breathe(2);
      await dig();
      C.pose(hen, 8, -1);
      await $(C.wait(1500));
      C.pose(hen, 7, -1);
      await breathe(2);
      await dig();
      await breathe(1);
      pig.quiet = true;
      await $(C.wait(1200));
      await Promise.all([fade(pig, 0, 800), fade(hen, 0, 800), fade(straw, 0, 800)]);
      return;
    }

    // ---- forward
    const len = L.x1 - L.x0;
    const E = L.x0 + (w.wind ? Math.min(24, Math.round(len * 0.08)) : 0);
    const tile = w.snow ? S.furrowSnow : w.rain ? S.furrowRain : S.furrow;
    const pig = make(pigSheet, PIG_IS.name, S.pigSnow), hen = make(henSheet, "hen", S.henSnow);
    pig.d = hen.d = 1;
    const start = L.x0 + Math.min(58, Math.round(len * 0.4));
    C.place(pig, L.x0 + 8, y, 1); C.place(hen, E, y, 1);
    airs(pig, () => 30, (a) => (a.low ? 9 : 20), 14, 28);
    airs(hen, () => 18, () => 24, -4, 24);
    // the pig in, to where its snout goes down
    const trot = (start - pig.x) / 40 * 1000;
    C.cycle(pig, 0, 4, 480, 1);
    await Promise.all([show(pig), go(pig, start, Math.max(900, trot), 0, 4, 480)]);
    C.pose(pig, 9, 1);
    await $(C.wait(600));
    // the furrow grows behind its snout
    const snout = 24;
    const furrow = document.createElement("div");
    furrow.dataset.pk = "furrow";
    furrow.dataset.kind = w.snow ? "snow" : w.rain ? "rain" : "dry";
    furrow.style.cssText = `position:fixed;left:${start + snout}px;top:${y - 8}px;height:${tile.h}px;width:0;background:url(${tile.url}) repeat-x;background-size:${tile.w}px ${tile.h}px;image-rendering:pixelated`;
    if (!card) furrow.style.top = `${y - 13}px`;
    run.stage.insertBefore(furrow, run.stage.firstChild);
    furrows.push(furrow);
    const fog = w.fog ? make(S.fog, "fog") : null;
    if (fog) { C.place(fog, L.x1 - 20, y + 4, 1); await show(fog, 500); fog.el.parentNode.appendChild(fog.el); }
    const PIG_MS = 17000;
    let ploughing = null; // { from, to, ms, t0 }: the pig's place while it moves
    const pigX = () => { const m = ploughing; return m ? m.from + (m.to - m.from) * Math.min(1, (performance.now() - m.t0) / m.ms) : pig.x; };
    const plough = async (to, ms) => {
      const w0 = Math.max(0, pig.x - start), w1 = to - start;
      const anim = run.fx(furrow, [{ width: `${w0}px` }, { width: `${w1}px` }], { duration: ms, fill: "forwards" });
      if (anim && anim.finished) anim.finished.catch(() => {});
      ploughing = { from: pig.x, to, ms, t0: performance.now() };
      pig.low = true;
      await go(pig, to, ms, 4, 4, 520);
      pig.low = false;
      ploughing = null;
      furrow.style.width = `${w1}px`;
      furrow.dataset.to = String(Math.round(to + snout));
    };
    const pigRun = (async () => {
      const span = L.x1 - start;
      if (w.hot) {
        await plough(start + span * 0.5, PIG_MS * 0.4);
        C.pose(pig, 14, 1);
        await $(C.wait(3500));
        await plough(L.x1, PIG_MS * 0.4);
      } else await plough(L.x1, PIG_MS);
      C.pose(pig, 9, 1);
      await $(C.wait(600));
      pig.quiet = true;
      C.cycle(pig, 0, 4, 480, 1);
      await fade(pig, 0, 900);
      C.pose(pig, 8, 1);
    })();
    pigRun.catch(() => {});
    if (fog) run.later(PIG_MS * 0.45, () => { if (!C.done && pig.el.isConnected) fade(pig, 0.2, 3500).catch(() => {}); });

    // the hen after it
    const henRun = (async () => {
      await $(C.wait(700));
      await show(hen, 500);
      const step = (w.wind ? 1.6 : 1);
      const scratch = async (n, back) => {
        for (let i = 0; i < n; i++) {
          C.pose(hen, 2, 1);
          await $(C.wait(350));
          C.pose(hen, i % 2 ? 4 : 3, 1);
          puff(run, hen.x - 18, y - 2, { n: 5, spread: 10, dx: -10, colour: w.snow ? "#eef4fa" : "#8b5a2b" });
          await $(C.move(hen.el, [C.at(hen, hen.x, y), C.at(hen, hen.x - back, y)], 450, "ease-out"));
          C.place(hen, hen.x - back, y, 1);
          await $(C.wait(300));
        }
      };
      const run2 = async (to) => { const ms = Math.max(500, Math.abs(to - hen.x) / 70 * 1000); await go(hen, to, ms, 0, 2, 200); };
      const look = async (ms) => { C.pose(hen, w.fog ? 6 : 5, 1); await $(C.wait(ms)); };
      const near = E + Math.max(16, Math.min(46, Math.round(len * 0.18)));
      await go(hen, near, Math.max(700, (near - E) / 34 * 1000), 0, 2, 320);
      await scratch(3, Math.round(((near - E) / 4) * step));
      await look(1300);
      if (w.storm) {
        // she tucks in close behind the pig, out of the wind, and stays there as it goes
        for (let i = 0; i < 12; i++) {
          const to = Math.max(hen.x, Math.min(L.x1 - 40, Math.round(pigX() + (pigX() < L.x1 - 1 ? 8 : 0) - 38)));
          if (to - hen.x < 4) { C.pose(hen, 2, 1); await $(C.wait(500)); }
          else { await go(hen, to, 800, 0, 2, 200); C.pose(hen, 2, 1); await $(C.wait(150)); }
        }
        await scratch(3, Math.round((hen.x - E) / 3));
      } else {
        const far = E + Math.round(len * (len > 200 ? 0.34 : 0.3));
        await run2(far);
        await look(500);
        await scratch(5, Math.round(((far - E) / 5) * (w.wind ? 1.2 : 1)));
      }
      await look(1500);
      await pigRun;
      await $(C.wait(800));
      if (w.fog) { C.pose(hen, 6, 1); await $(C.wait(1500)); }
      C.pose(hen, 8, 1);
    })();
    await henRun;
    await $(C.wait(1400));
    hen.quiet = true;
    await $(C.wait(1200));
    const gone = [fade(hen, 0, 900), $(C.move(furrow, [{ opacity: 1 }, { opacity: 0 }], 900))];
    if (fog) gone.push(fade(fog, 0, 900));
    await Promise.all(gone);
  });
  clear();
}

async function porkAndSauerkraut(run, ctx) {
  if (!(await run.settle(1200))) return;
  const D = diaryOf(run, "porkDate", { turn: {} });
  const list = pkList(ctx), key = list.join(), turn = D.turn[key] || 0;
  const scene = list[turn % list.length];
  const indoor = scene === "barrel" || scene === "dinner" || scene === "shred";
  const cards = DECOR.forPass(run.owner);
  let card = null;
  if (indoor) {
    const fits = (min) => blankFirst(upperCards(cards, min, 0.95).filter((c) => c.room >= 2 * KH - 4), { w: 2 * KW[min >= 260 ? "kitchen" : "small"], up: 2 * KH });
    card = fits(260)[0] || fits(200)[0] || null;
  }
  if (!card && !indoor) card = blankFirst(upperCards(cards, 200, 0.95).filter((c) => c.room >= 44), { w: 140, up: 40 })[0] || null;
  const P = pkPlan(ctx, turn, card ? card.width : 0);
  D.turn[key] = turn + 1;
  if (P.where === "kitchen" || P.where === "small") await kitchen(run, ctx, P, D, card);
  else {
    // with no card for the kitchen, the pig and the hen go along the bottom
    await yard(run, ctx, P, P.where === "bottom" ? null : card);
  }
}

defineSeason({
  id: "pork-and-sauerkraut-us",
  name: "New Year's pork and sauerkraut",
  since: "0.3.4",
  version: 2,
  cultures: ["usa"],
  date: DATE.fixed(1, 1),
  region: "Pennsylvania",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: porkAndSauerkraut,
  art: PK_ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "the pig", select: '[data-sf-actor="pig"]' },
  },
  internals: { PK_ART, PK_PAL, PIG, HEN, HEN_SNOW, PLACE, placeOf, KW, KH, sceneOf: (ctx) => pkList(ctx), pkPlan, pkList, pkWeather, pkLeg, pkSprites, paintRoom },
});
} // end of the show's own code
}
