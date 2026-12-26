// Skyfolk 0.3.4, show file "carnaval-de-dunkerque-fr": built from src/seasons/carnaval-de-dunkerque-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "carnaval-de-dunkerque-fr";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blankCost, bob, breath, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, fr, frameEl, frameHtml, grid, hl, imgHtml, lampsLit, lazyArt, line, onCardEl, out, pickCard, px, rise, setFrame, snowTop, steadyGlowHtml, westernEaster, windOf } = K;
{ // the show's own code
// carnaval-de-dunkerque-fr: Carnaval de Dunkerque (Western Easter −49 to −47, a lead day of dressing up; rows arm in arm behind a drum major, herrings from the town hall, the rigodon, the ball)
//
// Dunkirk's walking carnival, the three days before Ash Wednesday.
//   lead   (the show's own) an open trunk of old clothes: a fur coat goes
//          on, last year's hat gets one more feather, flower and soft toy,
//          then the umbrella goes up. Before dawn: the hat waits on its stand.
//   days   morning: revellers gather and link arms (every other time two of
//          them call like gulls). Afternoon: the band (drum major, drum,
//          fife, horn, then rows arm in arm: the ones behind shove, the
//          front ones stand fast), then wrapped smoked herrings from a
//          town-hall balcony. Dusk: the rigodon round a bandstand, then hand
//          in hand, kneeling, arms up.
//          Evening: the ball, hats going in at the door. Small hours and
//          dawn (own), the first day's too: a door with an umbrella propped
//          against it, a gull.
// Weather: rain puts more umbrellas up; wind: hats held, feathers fly; snow
// settles on hats; cold: steam over the rigodon. Plain faces, no drink, no
// weapon, no real people.

// ---- art
const KD_PAL = {
  ...PAL,
  p: "#e8559a", t: "#27b3a4", O: "#f28a24", m: "#8a4fc0", L: "#8cc63f", G: "#e3b23c",
  h: "#c9c2b4", q: "#8d8678", F: "#ffd98a", c: "#27365e", R: "#b5533c",
};
// a copy of rows with a one-pixel dark outline round them (2 wider and taller)
const kdRing = (rows) => {
  const H = rows.length, W = rows[0].length, at = (x, y) => (rows[y] && rows[y][x]) || ".";
  return Array.from({ length: H + 2 }, (_, j) => Array.from({ length: W + 2 }, (_, i) => {
    const x = i - 1, y = j - 1, ch = at(x, y);
    return ch !== "." ? ch : [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].some((c) => c !== "." && c !== "o") ? "o" : ".";
  }).join(""));
};
const kdPut = (g, x, y, rows) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, ch); }));

// Who is in the crowd: hat (H brim and crown), feathers (f), flowers (fl), a
// soft toy, coat (C), its trim (A), trousers (T); wig and skirt: a man
// dressed as a woman; fur: a fur coat.
const KD_WHO = [
  { H: "r", f: ["e", "t"], fl: ["y", "p"], toy: "bear", C: "y", A: "r", T: "u" },
  { H: "u", f: ["p", "O"], fl: ["n", "r"], C: "p", A: "m", wig: "y", skirt: "m" },
  { H: "m", f: ["t", "u"], fl: ["r", "y"], toy: "duck", C: "t", A: "O", T: "R" },
  { H: "p", f: ["L", "e"], fl: ["y", "n"], toy: "bunny", C: "l", A: "a", T: "v", fur: true, cheek: "p" },
  { H: "e", f: ["y", "O"], fl: ["p", "r"], toy: "bunny", C: "m", A: "y", T: "l" },
  { H: "O", f: ["m", "u"], fl: ["n", "t"], C: "r", A: "y", wig: "O", skirt: "t" },
  { H: "m", f: ["r", "y"], fl: ["L", "n"], toy: "duck", C: "u", A: "y", T: "q", cheek: "r" },
  { H: "y", f: ["u", "t"], fl: ["r", "p"], toy: "bear", C: "e", A: "p", T: "v" },
];
// The soft toys that sit on a hat, 7 × 5: ears or a beak, and two eyes; in
// toy colours only, never a skin's or a brown (a unit test holds it).
const KD_TOYS = {
  bear: ["pp...pp", "ppppppp", ".pkpkp.", ".ppnpp.", "..ppp.."],
  bunny: [".n...n.", ".p...p.", ".nnnnn.", ".nknkn.", "..npn.."],
  duck: ["..yyy..", ".ykyky.", "..OOO..", ".yyyyy.", "..yyy.."],
};
// The loaded hat on rows 0–8 of a 13-wide figure, centre x 6. load: 0
// as last year left it (short feathers, one flower), 1 full plumes, 2 the
// other flowers too, 3 the soft toy too.
function kdHat(g, w, load = 3) {
  hl(g, 2, 10, 8, w.H);
  hl(g, 3, 9, 7, w.A); hl(g, 4, 8, 6, w.H); hl(g, 4, 8, 5, w.H);
  const plume = [[4, 6], [3, 6], [3, 5], [2, 5], [2, 4], [3, 4], [1, 3], [2, 3], [1, 2], [2, 2], [1, 1]];
  plume.slice(0, load >= 1 ? 11 : 7).forEach(([x, y]) => { px(g, x, y, w.f[0]); px(g, 12 - x, y, w.f[1]); });
  [[3, 7, w.fl[0]], [9, 7, w.fl[1]]].slice(0, load >= 2 ? 2 : 1).forEach(([x, y, c]) => { [[0, -1], [-1, 0], [1, 0], [0, 1]].forEach(([a, b]) => px(g, x + a, y + b, c)); px(g, x, y, c === "n" ? "y" : "n"); });
  if (load >= 2) {
    // without a toy: one big flower on the crown
    if (!w.toy) { hl(g, 5, 7, 1, w.fl[1]); hl(g, 4, 8, 2, w.fl[1]); hl(g, 4, 8, 3, w.fl[1]); hl(g, 5, 7, 4, w.fl[1]); hl(g, 5, 7, 2, "y"); hl(g, 5, 7, 3, "y"); px(g, 6, 5, "e"); }
  }
  if (load >= 3 && w.toy) kdPut(g, 3, 1, KD_TOYS[w.toy]);
}
// One figure from the front, 13 × 20: hat 0–8, face 9–11, coat 12–16, legs
// 17–19. arms: down, swing, up, hat (a hand on the hat), front, one (one arm
// high, its fist where an umbrella's handle goes), none; legs: stand, a, b,
// brace (planted wide), push, push2 (digging in towards the right), tuck,
// kneel (on one knee, the other foot in front). tall: that many more rows of
// coat (somebody standing behind a row, seen over it).
const KD_ARMS = {
  down: [[3, 13], [3, 14], [3, 15], [9, 13], [9, 14], [9, 15]],
  swing: [[3, 13], [2, 14], [2, 15], [9, 13], [9, 14], [9, 15]],
  swing2: [[3, 13], [3, 14], [3, 15], [9, 13], [10, 14], [10, 15]],
  up: [[3, 12], [2, 11], [1, 10], [0, 9], [0, 8], [0, 7], [0, 6], [0, 5], [0, 4], [0, 3], [0, 2], [9, 12], [10, 11], [11, 10], [12, 9], [12, 8], [12, 7], [12, 6], [12, 5], [12, 4], [12, 3], [12, 2]],
  hat: [[3, 13], [3, 14], [3, 15], [9, 12], [10, 12], [11, 11], [11, 10], [11, 9]],
  front: [[3, 13], [3, 14], [4, 14], [9, 13], [9, 14], [8, 14]],
  one: [[3, 13], [3, 14], [3, 15], [9, 12], [10, 12], [10, 11], [11, 11], [11, 10], [11, 9], [11, 8]],
  none: [],
};
const KD_FISTS = { down: [[3, 16], [9, 16]], swing: [[2, 16], [9, 16]], swing2: [[3, 16], [10, 16]], up: [[0, 1], [12, 1], [0, 0], [12, 0]], hat: [[3, 16], [10, 8], [11, 8]], front: [[5, 14], [7, 14]], one: [[3, 16], [10, 7], [11, 7], [12, 7], [10, 8], [11, 8], [12, 8]], none: [] };
function kdFig(w, o = {}) {
  const { arms = "down", legs = "stand", load = 3, mouth = false, tall = 0 } = o, g = grid(13, 20), kneel = legs === "kneel", T = w.T;
  kdHat(g, w, load);
  for (let y = 9; y <= 11; y++) hl(g, 4, 8, y, "s");
  px(g, 5, 10, "k"); px(g, 7, 10, "k");
  if (w.cheek) px(g, 4, 11, w.cheek);
  if (mouth) { px(g, 6, 11, "d"); px(g, 5, 11, "d"); }
  if (w.wig) { for (let y = 9; y <= 13; y++) { px(g, 3, y, w.wig); px(g, 9, y, w.wig); } px(g, 2, 12, w.wig); px(g, 10, 12, w.wig); }
  for (let y = 12; y <= 16; y++) hl(g, 4, 8, y, w.fur && (y % 2) ? "b" : w.C);
  hl(g, 4, 8, 12, w.A); px(g, 6, 14, w.A); px(g, 6, 16, w.A);
  // a leg pixel: trousers, or a skirt's fishnet stocking
  const leg = (list) => list.forEach(([x, y]) => px(g, x, y, w.skirt ? ((x + y) % 2 ? "s" : "k") : T)), boot = (x0, x1, y = 19) => hl(g, x0, x1, y, "k");
  if (w.skirt && !kneel) { hl(g, 4, 8, 15, w.skirt); hl(g, 3, 9, 16, w.skirt); hl(g, 3, 9, 17, w.skirt); }
  const two = (a, b) => { leg([[4, 17], [5, 17], [4, 18], [5, 18], [7, 17], [8, 17], [7, 18], [8, 18]].filter(([, y]) => !w.skirt || y > 17)); boot(3, 5, 19 - a); boot(7, 9, 19 - b); };
  if (legs === "stand") two(0, 0);
  else if (legs === "a") two(0, 1);
  else if (legs === "b") two(1, 0);
  else if (legs === "tuck") two(1, 1);
  else if (legs === "brace") { leg([[4, 17], [3, 17], [3, 18], [2, 18], [8, 17], [9, 17], [9, 18], [10, 18]]); boot(0, 2); boot(10, 12); }
  else if (legs === "push") { leg([[4, 17], [3, 17], [3, 18], [2, 18], [8, 17], [7, 17], [8, 18], [9, 18]]); boot(0, 2); boot(8, 10); }
  else if (legs === "push2") { leg([[5, 17], [4, 17], [4, 18], [5, 18], [8, 17], [9, 17], [9, 18], [10, 18]]); boot(3, 5); boot(10, 11, 18); }
  let rows = g;
  if (kneel) {
    // three rows lower; the near thigh out in front, its shin down to a boot,
    // the other knee on the ground with the lower leg behind it
    rows = grid(13, 20);
    for (let y = 0; y < 17; y++) for (let x = 0; x < 13; x++) if (g[y][x] !== ".") px(rows, x, y + 3, g[y][x]);
    hl(rows, 0, 12, 18, "."); hl(rows, 0, 12, 19, ".");
    const c = w.skirt || T, sh = (x, y) => px(rows, x, y, w.skirt ? ((x + y) % 2 ? "s" : "k") : T);
    hl(rows, 4, 5, 17, w.C); hl(rows, 6, 11, 17, c);
    [[10, 18], [11, 18]].forEach(([x, y]) => sh(x, y));
    hl(rows, 10, 12, 19, "k");
    hl(rows, 4, 6, 18, c); hl(rows, 3, 6, 19, w.skirt ? "s" : T); hl(rows, 1, 2, 19, "k");
  }
  for (const [x, y] of KD_ARMS[arms]) px(rows, x, y + (kneel ? 3 : 0), w.fur ? "b" : w.C);
  for (const [x, y] of KD_FISTS[arms]) px(rows, x, y + (kneel ? 3 : 0), "s");
  if (tall) rows = [...rows.slice(0, 16), ...Array.from({ length: tall }, () => (kneel ? [...`....${w.C.repeat(5)}....`] : [...rows[15]])), ...rows.slice(16)];
  return out(rows);
}
// The walker's sheet: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 a hand on the
// hat, 8 calling, 9 arms up. how: "wind" a hand on the hat walking, "pole"
// an umbrella's handle in one fist in every frame.
function kdWalker(w, how) {
  const F = (arms, legs, more) => kdFig(w, { arms: how === "pole" ? "one" : arms, legs, ...more }), hat = how === "wind";
  const W = hat ? ["hat", "hat", "hat", "hat"] : ["swing", "down", "swing2", "down"];
  return [F(W[0], "a"), F(W[1], "stand"), F(W[2], "b"), F(W[3], "stand"), F("up", "tuck"), F("up", "brace"),
    F(hat ? "hat" : "down", "stand"), F("hat", "stand"), F("down", "stand", { mouth: true }), F("up", "stand")];
}
// The drum major, 13 × 22: a tall hat with a plume, an old-army coat, white
// trousers and boots; no weapon: a bare hand beats time.
// hold: the other hand on the hat (a wind).
function kdMajor(arms, legs, hold) {
  const g = grid(13, 22);
  hl(g, 6, 7, 0, "r"); hl(g, 5, 7, 1, "r");
  for (let y = 2; y <= 6; y++) hl(g, 4, 8, y, "k");
  hl(g, 4, 8, 5, "G"); hl(g, 3, 9, 7, "k");
  for (let y = 8; y <= 10; y++) hl(g, 4, 8, y, "s");
  px(g, 5, 9, "k"); px(g, 7, 9, "k");
  hl(g, 5, 7, 11, "r");
  for (let y = 12; y <= 16; y++) hl(g, 4, 8, y, "u");
  hl(g, 2, 4, 11, "G"); hl(g, 8, 10, 11, "G");
  [12, 14, 16].forEach((y) => { px(g, 5, y, "G"); px(g, 7, y, "G"); });
  hl(g, 4, 8, 17, "n");
  const A = { down: [[3, 12], [3, 13], [3, 14], [9, 12], [9, 13], [9, 14]], beat: [[3, 12], [3, 13], [3, 14], [10, 11], [11, 10], [11, 9], [11, 8]], high: [[2, 11], [1, 10], [1, 9], [1, 8], [10, 11], [11, 10], [11, 9], [11, 8]] }[arms];
  A.forEach(([x, y]) => px(g, x, y, "u"));
  ({ down: [[3, 15], [9, 15]], beat: [[3, 15], [11, 7]], high: [[1, 7], [11, 7]] })[arms].forEach(([x, y]) => px(g, x, y, "s"));
  if (hold) {
    [[3, 12], [3, 13], [3, 14], [3, 15], [2, 11], [1, 10], [1, 9], [1, 8], [1, 7]].forEach(([x, y]) => px(g, x, y, "."));
    [[2, 11], [1, 11], [1, 10], [1, 9], [1, 8]].forEach(([x, y]) => px(g, x, y, "u"));
    [[1, 7], [2, 7], [1, 6], [2, 6], [3, 6]].forEach(([x, y]) => px(g, x, y, "s"));
  }
  const L = { stand: [[5, 0], [7, 0]], a: [[4, 0], [8, 1]], b: [[5, 1], [7, 0]] }[legs] || [[3, 0], [9, 0]];
  L.forEach(([x, up]) => { for (let y = 18; y <= 21 - up; y++) px(g, x, y, y >= 20 - up ? "k" : "n"); });
  return out(g);
}
const kdMajors = (hold) => [["beat", "a"], ["down", "stand"], ["high", "b"], ["down", "stand"], ["high", "x"], ["high", "x"], ["beat", "stand"], ["high", "stand"]].map(([a, l]) => kdMajor(a, l, hold));
// The musicians: a reveller with a drum (plain slanting cords), a fife at the
// mouth, a brass horn.
const KD_INSTR = {
  drum: (g) => { hl(g, 3, 9, 13, "n"); for (let y = 14; y <= 16; y++) for (let x = 3; x <= 9; x++) px(g, x, y, (x + y) % 3 ? "r" : "y"); hl(g, 3, 9, 17, "n"); px(g, 2, 12, "l"); px(g, 3, 12, "l"); px(g, 10, 12, "l"); px(g, 9, 12, "l"); px(g, 1, 12, "s"); px(g, 11, 12, "s"); },
  fife: (g) => { hl(g, 6, 12, 11, "a"); px(g, 12, 11, "G"); px(g, 6, 11, "G"); px(g, 8, 12, "s"); px(g, 10, 12, "s"); },
  horn: (g) => { hl(g, 6, 10, 11, "G"); for (let y = 9; y <= 13; y++) px(g, 11, y, "G"); for (let y = 8; y <= 14; y++) px(g, 12, y, "G"); hl(g, 7, 9, 13, "G"); px(g, 7, 12, "G"); px(g, 9, 12, "G"); px(g, 8, 12, "s"); },
};
function kdPlayer(w, kind) {
  return ["a", "stand", "b", "stand", "tuck", "brace", "stand"].map((legs) => {
    const g = kdFig(w, { arms: kind === "drum" ? "none" : "front", legs }).map((r) => [...r]);
    KD_INSTR[kind](g);
    return out(g);
  });
}

// A carnival umbrella on a long handle: the canopy 13 × 5 in bright gores.
const KD_GORES = [["r", "y", "u"], ["p", "t", "y"], ["m", "O", "L"], ["y", "r", "t"], ["u", "L", "p"]];
const kdCanopy = (k) => {
  const c = KD_GORES[k % KD_GORES.length];
  return ["....XXXXX....", "..XXXXXXXXX..", ".XXXXXXXXXXX.", "XXXXXXXXXXXXX", "X..X..X..X..X"]
    .map((r, y) => [...r].map((ch, x) => (ch === "X" ? c[Math.floor((x + (y > 2 ? 0 : 1)) / 2) % 3] : ".")).join(""));
};
const kdBrolly = (k) => { const g = grid(13, 24); for (let y = 2; y < 24; y++) px(g, 6, y, "a"); kdPut(g, 0, 0, kdCanopy(k)); return out(g); };

// A rank: people side by side on a grid W × H, their feet on the last row but
// one (the outline's), held to each other. who: numbers in KD_WHO; o:
//   step   art px from one to the next (12)
//   x0     the first one's centre column
//   lift   rows above the ground line (a rank behind another), their coats
//          that much longer less two, so nobody ever hangs in the air
//   legs   a kdFig leg pose, or (i) → one
//   hold   what the arms do between two neighbours: "link" (elbows hooked),
//          "hands" (hands clasped between them; "low": those of people
//          kneeling, clear of their legs), "high" (clasped hands
//          above the hats), "hat" (nobody held: both hands on the hat),
//          "reach" (nobody held: everyone's arms up)
//   ends   [left, right] the outer arms: "side", "hat", "high" or "pole"
//   poles  { i: side } an umbrella in person i's fist on that side (-1, 1)
//   k      the first umbrella's colours; bob: rows the umbrellas stand lower
// → rows with one outline round the whole rank
const KD_ARM = {
  link: [[3, 13], [4, 14], [5, 14], [6, 14]],
  hands: [[3, 13], [4, 14], [5, 15], [6, 15]],
  low: [[3, 12], [4, 12], [5, 12], [6, 12]],
  high: [[3, 12], [4, 11], [5, 10], [6, 9], [6, 8], [6, 7], [6, 6], [6, 5], [6, 4], [6, 3], [6, 2], [6, 1], [6, 0]],
  side: [[3, 13], [3, 14], [3, 15]],
  hat: [[3, 12], [4, 12], [5, 11], [5, 10], [5, 9]],
  pole: [[3, 12], [4, 12], [4, 11], [5, 11], [5, 10], [5, 9], [5, 8]],
};
const KD_FIST = { side: [[3, 16]], hat: [[4, 7], [5, 7], [4, 8], [5, 8]], pole: [[4, 7], [5, 7], [6, 7], [4, 8], [5, 8], [6, 8]], high: [[5, -1], [6, -1], [5, -2], [6, -2]] };
function kdRank(W, H, who, o = {}) {
  const { step = 12, x0 = 7, lift = 0, legs = "stand", hold = "link", ends = ["side", "side"], poles = {}, k = 0, bob = 0, load = 3 } = o, g = grid(W, H);
  const top = H - 21 - lift, sleeve = (w) => (w.fur ? "b" : w.C), kind = {}, cx = (i) => x0 + i * step;
  who.forEach((n, i) => {
    const l = typeof legs === "function" ? legs(i) : legs, low = l === "kneel" ? 3 : 0;
    kdPut(g, cx(i) - 6, top, kdFig(KD_WHO[n], { arms: "none", legs: l, load, tall: lift ? lift - 2 : 0 }));
    for (const dir of [-1, 1]) {
      const j = i + dir, out1 = j < 0 || j >= who.length;
      const a = poles[i] === dir ? "pole" : hold === "high" && poles[j] === -dir ? "side" // clear of the neighbour's handle
        : low && hold === "hands" && !out1 ? "low" : hold === "reach" ? "high" : out1 ? ends[dir < 0 ? 0 : 1] : hold;
      kind[`${i}${dir}`] = [a, low];
    }
  });
  who.forEach((n, i) => [-1, 1].forEach((dir) => {
    const [a, low] = kind[`${i}${dir}`], c = sleeve(KD_WHO[n]), y = top + low, x = (dx) => cx(i) + dir * dx;
    if (a === "pole") {
      const cap = (k + i + (dir > 0 ? 1 : 0)) % KD_GORES.length;
      for (let yy = 4 + bob; yy <= y + 6; yy++) px(g, x(5), yy, "a");
      kdPut(g, x(5) - 6, 1 + bob, kdCanopy(cap));
    }
    KD_ARM[a].forEach(([dx, dy]) => { px(g, x(dx), y + dy, c); if (["link", "hands", "low"].includes(a)) px(g, x(dx), y + dy + 1, c); });
    (KD_FIST[a] || []).forEach(([dx, dy]) => px(g, x(dx), y + dy, "s"));
  }));
  // where two meet: a hand on the other's arm, or two hands clasped
  for (let i = 0; i + 1 < who.length; i++) {
    const [a, low] = kind[`${i}1`], b = kind[`${i + 1}-1`][0], x = cx(i) + step / 2, y = top + low;
    if (a !== b) continue;
    if (a === "link") { px(g, x, y + 14, "s"); px(g, x, y + 15, "s"); }
    if (a === "hands") for (const dy of [15, 16]) hl(g, x - 1, x + 1, y + dy, "s");
    if (a === "low") for (const dy of [12, 13]) hl(g, x - 1, x + 1, y + dy, "s");
    if (a === "high" && hold === "high") for (const dy of [-2, -1]) hl(g, x - 1, x + 1, y + dy, "s");
  }
  const at = (x, y) => (g[y] && g[y][x]) || ".";
  return g.map((r, y) => r.map((ch, x) => (ch === "." && [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].some((c) => c !== ".") ? "o" : ch)).join(""));
}
// Rows leaning: every row pushed sideways, the more the higher (n px at the
// height of a head, half as much again above the hats; the feet stay where
// they are; n > 0 to the right).
const kdLean = (rows, n) => rows.map((r, y) => {
  const d = Math.round((n * Math.min(27, rows.length - 1 - y)) / 18), a = Math.abs(d), p = ".".repeat(a);
  return d > 0 ? p + r.slice(0, r.length - a) : d < 0 ? r.slice(a) + p : r;
});
const kdOver = (back, front) => back.map((r, y) => [...r].map((ch, x) => (front[y][x] === "." ? ch : front[y][x])).join(""));

// The band is two groups two ranks deep, arm in arm: the front rows
// ("hold"), who brace, and the rows behind ("push"), who shove them. n: how
// many in the front rank of a group; one fewer stands behind, seen over the
// gaps. o: wet (more umbrellas), wind
// (the rows seen over the front ones hold their hats, both hands; the front
// ones, whose arms are linked, with the outer hands). → rows, KD_TALL high,
// painted without a ring (the ranks carry their own).
const KD_TALL = 41, KD_PAD = 10;
const KD_CAST = { hold: [[3, 1, 0, 7], [4, 2, 6]], push: [[6, 5, 2, 4], [0, 7, 3]] };
const kdWide = (n) => (n - 1) * 12 + 13 + 2 * KD_PAD;
function kdBlock(role, n, pose, o = {}) {
  const W = kdWide(n), [front, back] = KD_CAST[role], beh = back.slice(0, n - 1), walk = pose === "walk" || pose === "walk2", odd = pose === "walk2";
  // who holds an umbrella behind: one, or two in the rain
  const poles = o.wet ? (n > 2 ? { 0: -1, [n - 2]: 1 } : { 0: 1 }) : { [role === "hold" ? n - 2 : 0]: role === "hold" ? 1 : -1 };
  const legs = walk ? (i) => ((i + (odd ? 1 : 0)) % 2 ? "a" : "b") : pose === "brace" || pose === "hit" ? "brace" : pose === "push" ? "push" : pose === "push2" ? "push2" : "stand";
  const B = kdRank(W, KD_TALL, beh, { x0: KD_PAD + 12, lift: 13, poles, k: role === "hold" ? 1 : 3, bob: odd || pose === "push2" ? 1 : 0, load: 2, ...(o.wind ? { hold: "hat", ends: ["hat", "hat"] } : {}) });
  const F = kdRank(W, KD_TALL, front.slice(0, n), { x0: KD_PAD + 6, legs, ends: o.wind ? ["hat", "hat"] : ["side", "side"] });
  const lean = { brace: -2, hit: -6, push: 6, push2: 5 }[pose] || 0;
  return kdLean(kdOver(B, F), lean);
}
// A group's sheet: 0–1 walking, 2–3 the push (holding: braced, then taking
// the weight; pushing: digging in), 4 jump, 5 slip, 6 standing.
const kdMarch = (role, n, o) => ["walk", "walk2", ...(role === "hold" ? ["brace", "hit"] : ["push", "push2"]), "stand", "stand", "stand"].map((p) => kdBlock(role, n, p, o));
// The last song, the whole crowd before and beside the bandstand, everyone
// hand in hand: a front rank of n (8, or 6 on a narrow card) and behind it, at
// both sides so that the musicians stay in sight, more of them, their faces
// over the gaps. 0 standing, 1 kneeling, 2 kneeling, arms high, 3 standing,
// arms high. wet: two umbrellas over the crowd.
const KD_SONG = {
  8: { W: 111, front: [6, 2, 5, 0, 3, 1, 4, 7], left: [4, 1, 7], right: [6, 5, 2] },
  6: { W: 87, front: [2, 5, 0, 3, 1, 6], left: [4, 7], right: [0, 5] },
};
const kdSong = (n, wet) => [["stand", "hands"], ["kneel", "hands"], ["kneel", "high"], ["stand", "high"]].map(([legs, hold]) => {
  const { W, front, left, right } = KD_SONG[n], c = (W - 1) / 2, m = left.length - 1, o = { legs, hold, ends: hold === "high" ? ["high", "high"] : ["side", "side"] };
  return [kdRank(W, KD_TALL, left, { ...o, x0: c - 24 - m * 12, lift: 15, poles: wet ? { 0: 1 } : {}, k: 1 }),
    kdRank(W, KD_TALL, right, { ...o, x0: c + 24, lift: 15, poles: wet ? { [m]: -1 } : {}, k: 2 }),
    kdRank(W, KD_TALL, front, { ...o, x0: c - (n - 1) * 6 })].reduce(kdOver);
});
// The crowd under the balcony, arms up: two frames (the umbrella bobs). In
// the rain umbrellas stand at both ends (of two people, one keeps both hands
// free).
const KD_CATCH = [6, 1, 7, 3, 0], KD_REACH = 14, KD_GRIP = 21; // the px of a held herring's top on this sheet: on the fingertips, clear of the hat
const kdReach = (n, wet) => [0, 1].map((bob) => kdRank((n - 1) * KD_REACH + 25, KD_TALL, KD_CATCH.slice(0, n), { step: KD_REACH, x0: 12, hold: "reach", poles: wet && n > 2 ? { 0: -1, [n - 1]: 1 } : { [n - 1]: 1 }, k: 1, bob: 2 + bob }));
// The three of the morning, arm in arm at last: the same three, the same
// umbrella (in the rain one at each end; in a wind the outer hand without one
// is on the hat). 0–1 stepping together, 6 standing.
const KD_THREE = [2, 4, 1];
const kdRow = (wet, wind) => ["a", "b", "stand", "stand", "stand", "stand", "stand"].map((l, f) => kdRank(49, KD_TALL, KD_THREE, { x0: 12, legs: l === "stand" ? l : (i) => ((i + f) % 2 ? "a" : "b"), poles: wet ? { 0: -1, 2: 1 } : { 2: 1 }, ends: wind ? ["hat", "hat"] : ["side", "side"], k: 3, bob: 2 }));

// A gull, 12 × 10: 0 stand, 1 step, 2 calling (head back), 3 pecking.
const KD_GULL = [
  ["............", ".....nnn....", ".....nkn yy.", ".....nnnn...", "..hhhnnnn...", "qhhhhhnnn...", ".qqhhnnnn...", "...nnnnn....", ".....O.O....", "....OO.OO..."],
  ["............", ".....nnn....", ".....nknyy..", ".....nnnn...", "..hhhnnnn...", "qhhhhhnnn...", ".qqhhnnnn...", "...nnnnn....", "....O...O...", "...OO...OO.."],
  [".......yy...", "......yy....", ".....nny....", ".....nkn....", "..hhhnnnn...", "qhhhhhnnn...", ".qqhhnnnn...", "...nnnnn....", ".....O.O....", "....OO.OO..."],
  ["............", "............", "............", "..hhhnnnn...", ".hhhhhnnnn..", "qhhhhhnnnnn.", ".qqhhnnnnkn.", "...nnnnn.nnn", ".....O.O..y.", "....OO.OO.y."],
].map((f) => f.map((r) => r.replace(/ /g, ".")));
// A whole smoked herring in its clear wrapping (the pale film round it, a
// glint on it), a gull's call, a note.
const KD_HERRING = ["a...GGGG...", "aaGGGGGGkG.", ".aGnnyyyGGG", "aaGyyyyyyG.", "a...gggg..."];
const KD_CALL = ["....n..", ".....n.", "n....n.", ".n....n", ".n....n", ".n....n", "n....n.", ".....n.", "....n.."];
const KD_NOTE = ["..kkkkkkk", "..kkkkkkk", "..k.....k", "..k.....k", "..k.....k", ".kk....kk", "kkk...kkk", "kk....kk."];
const KD_STEAM = ["...nnn...", ".nnnnnnn.", "nnnnnnnnn", ".nnnnnnn.", "..nnn...."];
// Out of the trunk, in this order: an old fur coat, then a feather, a flower
// and a soft toy for the hat.
const KD_BITS = [
  ["..aaaaa..", ".blblblb.", "bbblblbbb", "ll.blb.ll", "bb.lbl.bb", "...blb...", "...lbl...", "..blblb..", "..lblbl.."],
  ["......uu.", ".....tut.", "....tut..", "....tut..", "...tut...", "...tu....", "..tt.....", "..a......", ".a......."],
  [".........", "...ppp...", "..ppppp..", "..ppyyp..", "..ppyyp..", "...ppp...", "....e....", "...ee....", "....e...."],
  [".........", ".........", ".pp...pp.", ".ppppppp.", "..pkpkp..", "..ppnpp..", "...ppp...", ".........", "........."],
];
// The trunk of old clothes: 0 open, clothes spilling; 1 shut.
function kdTrunk(open) {
  const g = grid(26, 16);
  if (open) {
    for (let y = 0; y <= 4; y++) hl(g, 3, 21, y, y === 0 || y === 4 ? "a" : "b");
    hl(g, 3, 8, 5, "l"); hl(g, 4, 9, 6, "b"); hl(g, 9, 15, 5, "p"); hl(g, 10, 14, 6, "p"); px(g, 8, 5, "p");
    hl(g, 15, 21, 6, "u"); hl(g, 17, 20, 5, "u"); hl(g, 2, 7, 7, "l");
    for (let y = 7; y <= 14; y++) px(g, 23, y, "u");
    px(g, 22, 7, "u"); px(g, 24, 13, "u"); px(g, 24, 14, "u");
  }
  for (let y = 8; y <= 14; y++) hl(g, 2, 21, y, "b");
  hl(g, 2, 21, 8, "a"); hl(g, 2, 21, 14, "a");
  [6, 17].forEach((x) => { for (let y = 8; y <= 14; y++) px(g, x, y, "a"); });
  hl(g, 11, 12, 10, "G");
  hl(g, 3, 4, 15, "k"); hl(g, 19, 20, 15, "k");
  if (!open) { hl(g, 3, 20, 6, "b"); hl(g, 2, 21, 7, "b"); hl(g, 3, 20, 5, "a"); }
  return out(g);
}
// The one who dresses, and the hat stand holding that hat as last year left it.
const KD_DRESS = { ...KD_WHO[4], H: "e", f: ["u", "O"], fl: ["y", "r"], toy: "bear", A: "a", T: "v" };
const KD_STAND = (() => {
  const g = grid(13, 22);
  kdHat(g, KD_DRESS, 0);
  for (let y = 9; y <= 20; y++) px(g, 6, y, "a");
  hl(g, 3, 9, 21, "a"); px(g, 4, 20, "a"); px(g, 8, 20, "a");
  return [out(g)];
})();
// A town hall, 34 × 38: a stepped gable, a doorway with its curtains and a
// balcony between two tall windows, and the door between windows below; the
// people behind the balustrade are only sleeves and hands.
function kdHall() {
  const g = grid(34, 38), box = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, c); };
  box(14, 19, 0, 1, "R"); box(10, 23, 2, 3, "R"); box(6, 27, 4, 5, "R");
  box(1, 32, 6, 37, "h");
  hl(g, 0, 33, 6, "q");
  for (let y = 9; y <= 35; y += 3) for (let x = 1 + ((y >> 1) % 4); x < 33; x += 6) px(g, x, y, "q");
  box(11, 22, 9, 20, "k"); box(11, 12, 9, 20, "d"); box(21, 22, 9, 20, "d"); hl(g, 10, 23, 8, "q");
  // a tall window on each side of it, with a cross-bar
  [3, 27].forEach((x) => { box(x - 1, x + 4, 10, 20, "n"); box(x, x + 3, 11, 19, "c"); hl(g, x, x + 3, 14, "n"); });
  hl(g, 7, 26, 16, "a");
  for (let x = 8; x <= 25; x += 3) for (let y = 17; y <= 20; y++) px(g, x, y, "a");
  hl(g, 0, 33, 21, "q"); hl(g, 6, 27, 22, "q");
  // the ground floor: the door between two double windows
  [2, 23].forEach((x) => { box(x, x + 8, 25, 33, "n"); box(x + 1, x + 3, 26, 32, "c"); box(x + 5, x + 7, 26, 32, "c"); hl(g, x, x + 8, 28, "n"); });
  box(13, 20, 25, 25, "q"); box(12, 21, 26, 37, "q"); box(13, 20, 27, 37, "a"); px(g, 19, 32, "G");
  [[1, 11], [22, 32]].forEach(([x0, x1]) => box(x0, x1, 36, 37, "q"));
  ["r", "y", "u", "e", "p", "t"].forEach((c, i) => { const x = 3 + i * 5; hl(g, x, x + 2, 7, c); px(g, x + 1, 8, c); });
  return out(g);
}
// The arms over the balustrade (on the hall's grid), a wrapped herring in
// each: frame 3 l + r, the left and the right arm each 0 holding one up, 1
// just thrown (an open, empty hand flung out), 2 down behind the rail.
const KD_ARMS_AT = [11, 22];
function kdHands(f) {
  const g = grid(34, 38), arm = (x, dir, c, how) => {
    if (how > 1) return;
    const top = how ? 8 : 11, end = x + dir * (how ? 6 : 4);
    for (let y = 16; y >= top; y--) { const xx = Math.round(x + ((end - x) * (16 - y)) / (16 - top)); px(g, xx, y, c); px(g, xx + dir, y, c); }
    hl(g, end - 1, end + 1, top - 1, "s"); hl(g, end - 1, end + 1, top - 2, "s");
    if (!how) kdPut(g, end - 5, top - 7, KD_HERRING);
    else { [-1, 1].forEach((k) => px(g, end + k, top - 3, "s")); px(g, end - dir * 2, top - 1, "s"); }
  };
  arm(KD_ARMS_AT[0], -1, "y", Math.floor(f / 3)); arm(KD_ARMS_AT[1], 1, "t", f % 3);
  return out(g);
}
const KD_HALL = [kdHall()], KD_HANDS = Array.from({ length: 9 }, (_, f) => kdHands(f));
// The bandstand, 42 × 34, its floor 17 px of art above the ground, with
// three musicians on it (two frames).
function kdKiosk(f) {
  const g = grid(42, 34);
  px(g, 20, 0, "G"); px(g, 21, 0, "G");
  hl(g, 17, 24, 1, "e"); hl(g, 12, 29, 2, "e"); hl(g, 8, 33, 3, "e"); hl(g, 4, 37, 4, "e"); hl(g, 1, 40, 5, "e");
  for (let x = 1; x <= 40; x += 3) px(g, x, 6, "G");
  [3, 14, 27, 38].forEach((x) => { for (let y = 6; y <= 17; y++) px(g, x, y, "n"); });
  [[9, "r", "drum"], [20, "y", "horn"], [32, "p", "fife"]].forEach(([x, c, kind], i) => {
    const dy = (f + i) % 2;
    hl(g, x - 3, x + 3, 7 + dy, c); hl(g, x - 1, x + 1, 6 + dy, c); px(g, x + 2, 6 + dy, "t"); px(g, x + 3, 5 + dy, "t");
    for (let y = 8; y <= 10; y++) hl(g, x - 2, x + 2, y + dy, "s");
    px(g, x - 1, 9 + dy, "k"); px(g, x + 1, 9 + dy, "k");
    for (let y = 11; y <= 16; y++) hl(g, x - 2, x + 2, y, i === 1 ? "u" : i ? "m" : "t");
    if (kind === "drum") { hl(g, x - 3, x + 3, 13, "n"); hl(g, x - 3, x + 3, 14, "r"); hl(g, x - 3, x + 3, 15, "n"); }
    if (kind === "horn") { hl(g, x, x + 4, 11 + dy, "G"); for (let y = 9; y <= 13; y++) px(g, x + 5, y + dy, "G"); }
    if (kind === "fife") { hl(g, x, x + 5, 11 + dy, "a"); px(g, x + 5, 11 + dy, "G"); }
  });
  // a little lantern hangs beside each of them
  [15, 26].forEach((x) => { px(g, x, 7, "a"); for (let y = 8; y <= 10; y++) px(g, x, y, "F"); });
  hl(g, 1, 40, 17, "q"); hl(g, 2, 39, 18, "h");
  for (let y = 19; y <= 31; y++) hl(g, 4, 37, y, "h");
  for (let x = 6; x <= 36; x += 5) for (let y = 20; y <= 30; y++) px(g, x, y, "q");
  hl(g, 2, 39, 32, "q"); hl(g, 1, 40, 33, "q");
  return out(g);
}
const KD_KIOSK = [kdKiosk(0), kdKiosk(1)];
// The ball hall, 40 × 33: three tall warm windows with hats bobbing inside
// and an open door (two frames).
function kdBall(f) {
  const g = grid(40, 33);
  hl(g, 16, 23, 0, "R"); hl(g, 10, 29, 1, "R"); hl(g, 5, 34, 2, "R"); hl(g, 1, 38, 3, "R"); hl(g, 1, 38, 4, "R");
  for (let y = 5; y <= 32; y++) hl(g, 2, 37, y, "h");
  hl(g, 2, 37, 32, "q");
  [4, 16, 28].forEach((x0, i) => {
    hl(g, x0 + 1, x0 + 6, 7, "F");
    for (let y = 8; y <= (i === 1 ? 15 : 24); y++) hl(g, x0, x0 + 7, y, "F");
    const base = i === 1 ? 15 : 24, d = (f + i) % 2;
    const c = [["r", "t", "u"], ["u", "p", "e"], ["m", "e", "r"]][i];
    const y = base - d;
    // a wide brim, a crown, a flower, two thick plumes and a third between
    hl(g, x0, x0 + 7, y, c[0]); for (let k = 1; k <= 3; k++) hl(g, x0 + 1, x0 + 6, y - k, c[0]); hl(g, x0 + 1, x0 + 6, y - 1, "k");
    [[1, 4], [2, 4], [0, 5], [1, 5], [0, 6], [1, 6], [1, 7], [2, 7]].forEach(([a, b]) => px(g, x0 + a, y - b, c[1]));
    [[5, 4], [6, 4], [6, 5], [7, 5], [6, 6], [7, 6], [5, 7], [6, 7]].forEach(([a, b]) => px(g, x0 + a, y - b, c[2]));
    [[3, 4], [4, 4], [3, 5], [4, 5]].forEach(([a, b]) => px(g, x0 + a, y - b, "p"));
    [[2, 2], [1, 3], [3, 3], [2, 4]].forEach(([a, b]) => px(g, x0 + a, y - b, "n")); px(g, x0 + 2, y - 3, "y");
    hl(g, x0, x0 + 7, base + 1, "q");
  });
  for (let y = 19; y <= 32; y++) hl(g, 15, 24, y, "F");
  hl(g, 14, 25, 18, "a"); for (let y = 19; y <= 32; y++) { px(g, 14, y, "a"); px(g, 25, y, "a"); }
  return out(g);
}
const KD_BALL = [kdBall(0), kdBall(1)];
// A house door with an umbrella propped against it, 30 × 32.
const KD_DOOR = (() => {
  const g = grid(30, 32);
  for (let y = 2; y <= 30; y++) hl(g, 2, 21, y, "R");
  for (let y = 4; y <= 30; y += 3) for (let x = 3 + ((y % 2) * 2); x < 22; x += 5) px(g, x, y, "d");
  hl(g, 1, 22, 1, "q"); hl(g, 1, 22, 2, "q");
  for (let y = 6; y <= 30; y++) hl(g, 6, 17, y, "u");
  hl(g, 6, 17, 5, "n"); for (let y = 6; y <= 30; y++) { px(g, 5, y, "n"); px(g, 18, y, "n"); }
  [8, 19].forEach((y) => { hl(g, 8, 15, y, "c"); hl(g, 8, 15, y + 8, "c"); });
  px(g, 15, 18, "G");
  hl(g, 3, 20, 31, "h");
  // the umbrella, open, propped against the door: its handle leans to the
  // step and ends in a crook
  for (let k = 0; k <= 17; k++) { const x = 20 + Math.round(k * 0.3); px(g, x, 13 + k, "a"); px(g, x + 1, 13 + k, "a"); }
  px(g, 27, 30, "a"); px(g, 27, 29, "a");
  kdPut(g, 14, 8, kdRing(kdCanopy(0)).slice(1));
  px(g, 20, 7, "k"); px(g, 20, 8, "k");
  return [out(g)];
})();

// The sheets: one reveller per person, calm, windy (w) and with an umbrella's
// handle in one fist (u), each with its snow.
// The one dressing, a sheet like a walker's: 0–5 in plain old clothes with
// last year's hat, then standing: 6 so, 7 in the fur coat, 8 with full plumes,
// 9 one more flower, 10 the soft toy, 11 one fist up for the umbrella.
const KD_DRESSER = (() => {
  const w = KD_DRESS, plain = { ...w, C: "n", A: "g" }, fur = { ...w, C: "l", fur: true };
  const F = (arms, legs, load, who = plain) => kdFig(who, { arms, legs, load });
  return [F("swing", "a", 0), F("down", "stand", 0), F("swing2", "b", 0), F("down", "stand", 0), F("up", "tuck", 0), F("up", "brace", 0),
    F("down", "stand", 0), ...[0, 1, 2, 3].map((l) => F("down", "stand", l, fur)), F("one", "stand", 3, fur)];
})();
const KD_FLAT = { ring: false }; // drawn with its outlines already
// Snow on the hats: the top edges, and two rows on every brim, over the face
// (a face is the row "sksks"; hands on a hat stay bare). grown: the overlay's
// grid is one px larger all round, as snowTop's is.
const kdBrims = (snow, frames, grown) => snow.map((r, n) => {
  const g = r.map((t) => [...t]), f = frames[n], d = grown ? 1 : 0;
  f.forEach((row, y) => [...row.matchAll(/sksks/g)].forEach((m) => [2, 3].forEach((up) => {
    for (let x = m.index - 2; x <= m.index + 6; x++) { const ch = f[y - up] && f[y - up][x]; if (ch && !".os".includes(ch) && (up === 2 || x < m.index || x > m.index + 4)) g[y - up + d][x + d] = "n"; }
  })));
  return g.map((l) => l.join(""));
});
const KD_SNOW = {
  rev: (f) => kdBrims(snowTop(f, { maxRow: 2, rel: true }), f, true),
  // on a sheet painted without a ring: the overlay on the very same grid
  crowd: (f) => kdBrims(snowTop(f.map((r) => r.map((s) => s.replace(/o/g, "."))), { maxRow: 24 }).map((r) => r.slice(1, -1).map((s) => s.slice(1, -1))), f),
};
const ART = (() => {
  const a = {}, add = (name, frames, o = {}) => { a[name] = { frames, pal: KD_PAL, ...o }; };
  const snowy = (name, frames) => { add(name, frames); add(`${name}Snow`, KD_SNOW.rev(frames), KD_FLAT); };
  const crowd = (name, frames) => { add(name, frames, KD_FLAT); add(`${name}Snow`, KD_SNOW.crowd(frames), KD_FLAT); };
  KD_WHO.forEach((w, i) => { snowy(`rev${i}`, kdWalker(w)); snowy(`rev${i}w`, kdWalker(w, "wind")); snowy(`rev${i}u`, kdWalker(w, "pole")); });
  snowy("major", kdMajors(false)); snowy("majorw", kdMajors(true));
  [["drum", 2], ["fife", 4], ["horn", 6]].forEach(([k, i]) => snowy(k, kdPlayer(KD_WHO[i], k)));
  for (const n of [4, 3, 2]) for (const role of ["hold", "push"]) for (const how of ["", "wet", "wind"]) crowd(`${role}${n}${how}`, kdMarch(role, n, { [how || "dry"]: true }));
  for (const n of [8, 6]) { crowd(`song${n}`, kdSong(n)); crowd(`song${n}wet`, kdSong(n, true)); }
  for (const n of [5, 4, 3, 2]) { crowd(`reach${n}`, kdReach(n)); crowd(`reach${n}wet`, kdReach(n, true)); }
  crowd("row", kdRow(false)); crowd("rowwet", kdRow(true)); crowd("roww", kdRow(false, true));
  snowy("dresser", KD_DRESSER);
  add("gull", KD_GULL);
  add("herring", [KD_HERRING]);
  add("call", [KD_CALL]);
  add("note", [KD_NOTE]);
  add("steam", [KD_STEAM], { ring: false, scale: 3 });
  add("bits", KD_BITS);
  KD_GORES.forEach((_, i) => add(`brolly${i}`, [kdBrolly(i)]));
  add("trunk", [kdTrunk(true), kdTrunk(false)]);
  add("stand", KD_STAND);
  add("hall", KD_HALL);
  add("hands", KD_HANDS);
  add("kiosk", KD_KIOSK);
  add("ball", KD_BALL);
  add("door", KD_DOOR);
  return a;
})();
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["waiting", "dressing", "quiet", "gather", "march", "herrings", "rigodon", "ball"];
// by the time of day: small hours, dawn, morning, afternoon, dusk, evening
const LEAD_SCENE = ["waiting", "waiting", "dressing", "dressing", "dressing", "dressing"];
const DAY_SCENE = ["quiet", "quiet", "gather", "herrings", "rigodon", "ball"];
// One sequence's plan, n the sequence's number in the window, seen the date's
// marks (seen.band: the push has been seen, its herrings have not). → { scene,
// opener ("march" in the afternoon, else undefined), play (the scenes of this
// sequence in turn: the band, then the herrings; the herrings alone when a
// scroll came between the two), wind (0–3), wet, steam
// (cold air over the crowd), breath, hurry, lamps, call (the gull calls),
// herrings (how many fly) }
function plan(ctx, n = 0, seen = {}) {
  const c = cell(ctx), lead = ctx.part === "lead", scene = (lead ? LEAD_SCENE : DAY_SCENE)[c];
  const opener = !lead && c === 3 ? "march" : undefined;
  const storm = ctx.family === "storm", wind = windOf(ctx);
  return {
    scene, opener, play: opener && !seen.band ? [opener, scene] : [scene],
    wind, wet: ctx.family === "rain" || storm,
    steam: ctx.band === "freezing" || ctx.band === "cold", breath: ctx.band === "freezing",
    hurry: storm || ctx.family === "exceptional", lamps: lampsLit(ctx),
    call: scene === "gather" && n % 2 === 0, herrings: storm ? 3 : 6,
  };
}

// ---- the stage
const KD_UP = 80; // px a card needs above it: an umbrella held high
// The card a scene plays on, kept while it still fits: at least `need` px
// wide with room above, one with an empty spot `spot` px wide above it first (a
// scene that names a spot leaves a card without one for a card that has it).
// → the card, or null (the bottom edge of the screen).
function kdCard(run, st, need, spot = need) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room == null || c.room >= KD_UP + 4);
  const held = cards.find((c) => c.el === st.el && c.width >= need), clear = (c) => c.width >= need && !blankCost(c, { w: spot, up: KD_UP });
  if (held && (spot === need || clear(held) || !cards.some(clear))) return held;
  const c = pickCard(cards, need, { room: KD_UP + 4, spot: { w: spot, up: KD_UP } }) || pickCard(cards, Math.min(need, 180), { room: KD_UP + 4 });
  st.el = c ? c.el : null;
  return c;
}
const kdDrop = (st) => { const d = st.d; st.d = st.key = null; return d && !d.dead ? DECOR.retire(d) : Promise.resolve(); };
// The endless animations of a drawn scenery, kept with its data: cancelled
// when it is drawn anew or goes, so none runs on for a picture that is gone.
const kdStill = (data) => { (data.loops || []).forEach((a) => a.cancel()); data.loops = []; };
// The scene's standing things, a picture w × h drawn by draw(box) (box: { el,
// w, h, data }): one decoration on the card, kept from one sequence to the
// next, its data set before the first draw. → its box { x, w, el(), data }
// once it is drawn, or null (no card: kdEdge, inside the scene). zone: where
// on the card it would like to stand; the core slides it to an empty stretch.
async function kdStage(run, st, card, key, w, h, draw, data = {}, zone = "centre-top") {
  if (!card) return kdDrop(st).then(() => null);
  if (st.d && (st.d.dead || st.key !== key || st.on !== card.el)) await kdDrop(st);
  if (!st.d) {
    st.key = key; st.on = card.el;
    st.d = run.decorate({ id: "carnaval", zone, pick: onCardEl(card.el), w, h, inset: 4, sink: 2, data: { ...data },
      draw: (b) => { kdStill(b.data); draw(b); }, grow: fadeIn, leave: (g) => fadeOut(g, 700), gone: (d) => kdStill(d.data) });
  }
  const d = st.d, box = firstBox(d);
  return box ? { x: box.x, w, data: d.data, el: () => (firstBox(d) || box).el } : null;
}
// The same standing things without a card to stand on: on the bottom edge of
// the screen, centred on x, in the scene's own cast (gone with it). An actor
// is the only thing castPass fades with a halt, so an emptied one carries the
// drawing: its own strip goes and its size is the drawing's. → the box.
async function kdEdge(C, G, x, w, h, draw, data = {}) {
  const a = C.actor(sprites().hall, "kd-scenery"), b = { el: a.el, w, h, data: { ...data } };
  a.el.innerHTML = "";
  a.strips = [];
  a.w = w; a.h = h;
  a.el.style.width = `${w}px`; a.el.style.height = `${h}px`;
  a.el.style.opacity = "0";
  C.place(a, x, G.y, 1);
  draw(b);
  C.edge = { a, data: b.data };
  kdShow(C, a);
  return { x: x - w / 2, w, data: b.data, el: () => a.el };
}
// A reveller's looks: the weather's, and the umbrella held high (its handle
// in the fist of a sheet with one arm up).
function kdDress(run, S, el, look, P, name, o = {}) {
  LOOKS.dress(run, el, look, { strips: { snow: S[`${name}Snow`] }, glow: o.glow != null ? o.glow : 48, mouth: P.breath && o.mouth !== false ? [4, 24] : undefined });
  if (o.brolly != null) run.wear(el, S[`brolly${o.brolly}`], 10, -34, "brolly");
}
// the reveller walking on a card: the actor the self-test looks for
const KD_REVELLER = "kd-reveller";
// make(sheet, name, o): an actor, faded out until kdShow; make.rev(i, name,
// o): reveller i, with an umbrella in the rain or when o.always (o.brolly:
// which one; null: never one)
function kdActors(run, S, C, look, P) {
  const make = (name, label, o = {}) => {
    const a = C.actor(S[name], label, { speed: o.speed || 60, cycle: o.cycle || 480, n: o.n || 4, dress: (el) => kdDress(run, S, el, look, P, name, o) });
    a.el.style.opacity = "0";
    return a;
  };
  make.rev = (i, label, o = {}) => {
    const brolly = o.brolly !== undefined ? o.brolly : P.wet || o.always ? i % 5 : null;
    return make(`rev${i}${brolly != null ? "u" : P.wind >= 2 ? "w" : ""}`, label || KD_REVELLER, { ...o, brolly });
  };
  return make;
}
const kdShow = (C, a, ms = 500) => C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
const kdHide = (C, a, ms = 500) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
// A note, a feather or a breath of steam rising from (x, y) on the stage and
// fading, moved in the screen's px from its first keyframe on (not the core's
// rise: on the stage its keyframes from 0 are lowered under the strip). It is
// tied to the card as its scene is: a halt fades it out (kdClear).
function kdRise(run, sp, x, y, o = {}) {
  const el = frameEl(sp, o.frame || 0, 0, 0, {}), at = (dx, dy) => `translate(${Math.round(x - sp.w / 2 + dx)}px,${Math.round(y - sp.h + dy)}px)`;
  const up = o.up || 30, dx = o.dx || 0, air = run.kdAir || (run.kdAir = new Set()), gone = () => { air.delete(el); el.remove(); };
  el.style.opacity = "0";
  run.stage.appendChild(el);
  air.add(el);
  run.fx(el, [{ transform: at(0, 0), opacity: 0 }, { transform: at(dx * 0.4, -up * 0.35), opacity: o.op || 1, offset: 0.3 }, { transform: at(dx, -up), opacity: 0 }],
    { duration: o.ms || 1600, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(gone, gone);
}
// Everything of the scene that is in the air fades at once (a scroll).
function kdClear(run) {
  for (const el of run.kdAir || []) {
    const gone = () => el.remove();
    run.fx(el, [{ opacity: getComputedStyle(el).opacity }, { opacity: 0 }], { duration: 150, fill: "forwards" }).finished.then(gone, gone);
  }
  if (run.kdAir) run.kdAir.clear();
}
// feathers torn off a hat by a wind: they sail off and fade (an actor made but
// not placed yet waits at x -999, far off the screen: none from there)
function kdFeathers(run, S, P, a) {
  if (P.wind < 2 || a.x <= -900) return;
  [-20, 8, 30].forEach((dx, i) => kdRise(run, S.bits, a.x + dx, a.y - 44, { frame: 1, dx: 46 + i * 8, up: 8 + i * 5, ms: 1700, delay: i * 500 }));
}
// a scene on a card (or along the bottom edge): script(C, $, G), G the span
// { x0, x1, y, c (the leg, for footprints; null at the bottom) }. → true once
// played to its end
async function kdScene(run, card, need, script) {
  const leg = card ? { c: card, x0: card.l + 4, x1: card.r - 4, y: card.top } : null;
  let edge = null;
  try {
    return await castPass(run, { legs: leg ? [leg] : null, stand: 6, halt: () => kdClear(run) }, async (C) => {
      const $ = async (p) => { if (!(await p)) throw STOP; return true; };
      const w = leg ? leg.x1 - leg.x0 : Math.min(need, innerWidth - 8);
      const G = leg ? { x0: leg.x0, x1: leg.x1, y: leg.y, c: leg } : { x0: (innerWidth - w) / 2, x1: (innerWidth + w) / 2, y: innerHeight - 2, c: null };
      const stage = async (...a) => { const b = await kdEdge(C, G, ...a); edge = C.edge; return b; };
      await script(C, $, G, stage);
      if (edge) await $(kdHide(C, edge.a));
    });
  } finally { if (edge) kdStill(edge.data); }
}

// ---- the scenes
// The band comes along the street: drum major, drum, fife, horn, then the
// front rows and the rows behind them. When the horn sounds the front rows
// plant their feet and stay; the rows behind step back and shove into them.
async function kdMarchScene(run, S, st, look, P, dir) {
  await kdDrop(st);
  const card = kdCard(run, st, 270);
  return kdScene(run, card, 320, async (C, $, G) => {
    const span = G.x1 - G.x0, n = span >= 340 ? 4 : span >= 256 ? 3 : 2, players = n > 2 ? ["horn", "fife", "drum"] : ["drum"];
    const make = kdActors(run, S, C, look, P), how = P.wet ? "wet" : P.wind >= 2 ? "wind" : "";
    const rows = (role) => make(`${role}${n}${how}`, role === "hold" ? "kd-band" : "kd-pushers", { n: 2, cycle: P.hurry ? 360 : 520, glow: 100, mouth: false });
    const push = rows("push"), hold = rows("hold");
    // where each stands, px ahead of the rows behind
    const half = (n - 1) * 12 + 13, M = [{ a: push, s: 0 }, { a: hold, s: half * 2 }];
    let s = half * 3 + 14;
    for (const k of players) { M.push({ a: make(k, `kd-${k}`), s }); s += 25; }
    const major = make(P.wind >= 2 ? "majorw" : "major", "kd-drum-major");
    M.push({ a: major, s: s + 3 });
    const travel = Math.max(0, span - (half + s + 3 + 15)), x0 = dir > 0 ? G.x0 + half : G.x1 - half, at = (m, d) => x0 + dir * (d + m.s);
    for (const m of M) { C.place(m.a, at(m, 0), G.y, dir); C.pose(m.a, -1, dir); }
    const quick = P.hurry ? 0.7 : 1;
    // on by d px, all together (as they fade in and out too: never a stop)
    const walk = (d0, d1, ms) => Promise.all(M.map((m) => {
      C.pose(m.a, -1, dir);
      m.a.x = at(m, d1);
      return C.move(m.a.el, [C.at(m.a, at(m, d0), G.y), C.at(m.a, m.a.x, G.y)], ms);
    }));
    M.forEach((m) => kdShow(C, m.a, 500));
    kdFeathers(run, S, P, major);
    await $(walk(0, travel / 2, 2000 * quick));
    // the brass: the push
    const horn = M.find((m) => m.a.el.dataset.sfActor === "kd-horn") || M[2];
    for (const m of M) if (m.a !== push && m.a !== hold) C.pose(m.a, 6, dir);
    C.pose(major, 7, dir);
    const px0 = push.x, go = (list, ms, ease) => C.move(push.el, list.map((d) => C.at(push, px0 + dir * d, G.y)), ms, ease);
    st.seen("band", true); // a scroll from here on: the herrings are next
    for (let i = 0; i < 2; i++) {
      C.pose(hold, 2, dir);
      C.pose(push, -1, dir);
      kdRise(run, S.note, horn.a.x + dir * 13, G.y - 24, { dx: dir * 7, up: 30, ms: 1500 });
      await $(go([0, -18], 420 * quick, "ease-out"));
      C.cycle(push, 2, 2, 240, dir);
      await $(go([-18, 12], 380 * quick, "ease-in"));
      C.pose(hold, 3, dir);
      kdRise(run, S.note, horn.a.x + dir * 13, G.y - 24, { dx: dir * 12, up: 30, ms: 1500 });
      kdFeathers(run, S, P, hold);
      await $(go([12, 8, 13, 9, 14, 10, 13], 1050 * quick, "ease-in-out"));
      C.pose(hold, 2, dir);
      await $(go([13, 0], 260, "ease-out"));
    }
    await $(Promise.all([walk(travel / 2, travel, 1500 * quick), C.wait(1000 * quick).then((ok) => ok && Promise.all(M.map((m) => kdHide(C, m.a))))]));
  });
}
// The town hall: sleeves and hands on the balcony, wrapped herrings fly down
// into the hands raised below; the last one to a reveller beside the crowd.
// The hall stands at its own width where the card above is empty; the crowd
// gathers on the side of it with more room, as many as fit there.
async function kdHerringScene(run, S, st, look, P) {
  const w = S.hall.w, h = S.hall.h, card = kdCard(run, st, 260, w);
  const draw = (b) => {
    const A = sprites();
    b.el.innerHTML = frameHtml(A.hall, 0, 0, b.h - A.hall.h, {}) + frameHtml(A.hands, b.data.arms || 0, 0, b.h - A.hands.h, { cls: "kd-hands" });
  };
  const box = await kdStage(run, st, card, "hall", w, h, draw, {}, "top-left");
  return kdScene(run, card, 300, async (C, $, G, stage) => {
    const B = box || (await stage(G.x0 + w / 2, w, h, draw)), make = kdActors(run, S, C, look, P);
    const right = G.x1 - B.x - w, left = B.x - G.x0, side = right >= left ? 1 : -1, room = Math.max(right, left);
    const n = [5, 4, 3, 2].find((k) => S[`reach${k}`].w + 22 <= room) || 2, from = side > 0 ? B.x + w - 4 : B.x + 4, last = side > 0 ? G.x1 - 14 : G.x0 + 14;
    // the balcony's two arms: 0 a herring held up, 1 just thrown, 2 down
    const arms = [0, 0], arm = (i, how) => { arms[i] = how; B.data.arms = arms[0] * 3 + arms[1]; setFrame(B.el().querySelector(".kd-hands"), S.hands, B.data.arms); };
    arm(0, 0);
    const crowd = make(`reach${n}${P.wet ? "wet" : ""}`, "kd-crowd", { n: 2, glow: 110, mouth: false }), top = G.y - crowd.h + 2;
    C.place(crowd, from + (side * crowd.w) / 2, G.y, side);
    C.cycle(crowd, 0, 2, 900, side);
    const catcher = make.rev(5, "kd-catcher", { brolly: null }), beside = from + side * (crowd.w + 10), cx = side > 0 ? Math.min(last, beside) : Math.max(last, beside);
    C.place(catcher, last, G.y, -side);
    await $(kdShow(C, crowd, 400));
    // everyone under the balcony with both hands free
    const free = Array.from({ length: n }, (_, i) => i).filter((i) => i !== n - 1 && !(P.wet && n > 2 && i === 0)), order = [...free.filter((i) => i % 2), ...free.filter((i) => !(i % 2))];
    const fast = P.hurry ? 0.75 : 1, held = {};
    const thrown = async (i, to) => {
      const k = i % 2;
      arm(k, 1);
      st.seen("band", false); // the first herring has flown: the story starts again
      C.wait(420).then((ok) => ok && arm(k, 2));
      return C.toss(S.herring, 0, { x: B.x + (KD_ARMS_AT[k] + (k ? 5 : -3)) * 2 + 1, y: G.y - h + 20 }, to, 22, 1050 * fast, { spin: 360 });
    };
    const reach = async (i) => {
      const who = order[i % order.length], x = (12 + who * KD_REACH) * 2 + 1 - S.herring.w / 2;
      if (held[who]) { const old = held[who]; run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" }).finished.then(() => old.remove(), () => old.remove()); }
      if (!(await thrown(i, { x: crowd.x + side * (x + S.herring.w / 2 - crowd.w / 2), y: top + KD_GRIP + S.herring.h }))) return false;
      held[who] = run.wear(crowd.el, S.herring, x, KD_GRIP, "herring");
      return true;
    };
    const flights = [(async () => { await kdShow(C, catcher); return C.walk(catcher, G.c, cx, 30).then((ok) => { if (ok) C.pose(catcher, 6, -side); return ok; }); })()];
    for (let i = 0; i < P.herrings; i++) {
      flights.push(reach(i));
      await $(C.wait(800 * fast));
      if (i + 2 <= P.herrings) arm(i % 2, 0); // the next one from behind the rail
    }
    await $(Promise.all(flights).then((l) => l.every(Boolean)));
    C.pose(catcher, 9, -side);
    await $(thrown(P.herrings, { x: catcher.x, y: catcher.y - catcher.h + 4 }));
    run.wear(catcher.el, S.herring, 15 - S.herring.w / 2, 2 - S.herring.h, "herring");
    await $(C.move(catcher.el, [C.at(catcher, cx, G.y), C.at(catcher, cx, G.y - 8), C.at(catcher, cx, G.y)], 500));
    kdFeathers(run, S, P, catcher);
    await $(C.wait(1900));
    await $(Promise.all([kdHide(C, crowd), kdHide(C, catcher)]));
  });
}
// The rigodon: the crowd turns round the bandstand, behind it and in front
// of it; then the same crowd stands still, hand in hand, kneels, throws its
// arms high and is on its feet again.
// The round is two layers, behind and before the bandstand; for the last song
// they stand still and the crowd's own sheet comes up over them before they go
// (kdTurn), so the square is never empty. Drawn (again), it always turns.
function kdRound(run, S, b, P) {
  const k = S.kiosk, mid = b.w / 2, floor = b.h, W = KD_WHO.length;
  b.data.stage = "turn";
  const lamps = P.lamps ? [-28, 0, 28].map((x) => steadyGlowHtml(44, mid + x, floor - 50)).join("") : "";
  const ring = [[84, 6, 15, 0], [56, 3, 11, 0.5]].flatMap(([rx, ry, count, turn], r) =>
    Array.from({ length: count }, (_, i) => ({ rx: Math.min(rx, mid - 16), ry, t: (i + turn) / count, who: (i * 3 + r) % W, r, brolly: P.wet && !r && i % 4 === 0 ? i / 4 + 1 : 0 })));
  const one = (m) => {
    const sp = S[`rev${m.who}${m.brolly ? "u" : P.wind >= 2 ? "w" : ""}`];
    return `<div class="kd-d" style="position:absolute;left:0;top:0">${frameHtml(sp, P.wind >= 2 && !m.brolly ? 7 : 9 - (m.who % 2) * 3, 0, 0, {})}${m.brolly ? imgHtml(S[`brolly${m.brolly}`], 10, -34, {}) : ""}</div>`;
  };
  const layer = (side, list) => `<div class="kd-ring" data-side="${side}" style="position:absolute;inset:0">${list.map(one).join("")}</div>`;
  const near = [...ring].reverse(); // before the bandstand the outer round is the nearer
  b.el.innerHTML = lamps + layer("back", ring) + frameHtml(k, 0, mid - k.w / 2, floor - k.h, { cls: "kd-kiosk" }) + layer("front", near);
  const loops = [run.loop(b.el.querySelector(".kd-kiosk img"), k.w, 640, 2)];
  b.data.turning = [];
  for (const [side, list] of [["back", ring], ["front", near]]) b.el.querySelectorAll(`.kd-ring[data-side="${side}"] .kd-d`).forEach((el, j) => {
    const m = list[j], sp = S.rev0;
    const frames = Array.from({ length: 33 }, (_, i) => {
      const a = (m.t + i / 32) * Math.PI * 2, s = Math.sin(a);
      return { transform: `translate(${Math.round(mid + m.rx * Math.cos(a) - sp.w / 2)}px,${Math.round(floor - sp.h - m.ry + s * m.ry + (i % 2 ? -1 : 0))}px)`, opacity: (s >= 0) === (side === "front") ? 1 : 0 };
    });
    const an = run.fx(el, frames, { duration: P.hurry ? 8000 : 12000, iterations: Infinity });
    b.data.turning.push(an);
    loops.push(an);
  });
  b.data.loops = loops;
}
// The round stands still and fades out ("song"), or fades in and turns again
// ("turn").
function kdTurn(run, B, stage, ms = 700) {
  if (!B || B.data.stage === stage) return;
  B.data.stage = stage;
  const on = stage === "turn", turning = B.data.turning || [];
  turning.forEach((a) => { if (on) a.play(); else a.pause(); });
  B.el().querySelectorAll(".kd-ring").forEach((el) => {
    run.fx(el, [{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: ms, easing: "ease-in-out" });
    el.style.opacity = on ? "1" : "0";
  });
}
async function kdRigodonScene(run, S, st, look, P) {
  const card = kdCard(run, st, 210), w = card ? Math.max(160, Math.min(210, card.width - 8)) : Math.min(210, innerWidth - 16);
  const draw = (b) => kdRound(run, sprites(), b, P);
  const box = await kdStage(run, st, card, `kiosk${w}${P.wet}${P.wind >= 2}${P.lamps}${P.hurry}`, w, 70, draw, { stage: "turn" });
  return kdScene(run, card, 240, async (C, $, G, stage) => {
    const B = box || (await stage((G.x0 + G.x1) / 2, w, 70, draw, { stage: "turn" }));
    kdTurn(run, B, "turn");
    const mid = B.x + w / 2, make = kdActors(run, S, C, look, P), late = make.rev(4);
    const side = G.x1 - mid > mid - G.x0 ? 1 : -1, end = side > 0 ? G.x1 - 14 : G.x0 + 14;
    const stop = side > 0 ? Math.min(end, mid + w / 2 - 6) : Math.max(end, mid - w / 2 + 6);
    C.place(late, end, G.y, -side);
    await $(Promise.all([kdShow(C, late), C.walk(late, G.c, stop, 30)]));
    C.pose(late, 9, -side);
    for (let i = 0; i < 7; i++) {
      if (P.steam) for (const off of [-52, -8, 40]) kdRise(run, S.steam, mid + off + (i % 3) * 9, G.y - 30, { dx: (i % 2 ? 8 : -8), up: 40, ms: 2600, delay: (off + 52) * 5, op: 0.8 });
      if (i % 3 === 0) kdRise(run, S.note, mid + 14 + i, G.y - 48, { up: 24, ms: 1500 });
      kdFeathers(run, S, P, late);
      await $(C.wait(1100));
    }
    // the last song: the round stops, everyone takes hands where they are
    const choir = make(`song${G.x1 - G.x0 >= S.song8.w ? 8 : 6}${P.wet ? "wet" : ""}`, "kd-song", { n: 1, glow: 120, mouth: false });
    C.place(choir, mid, G.y, 1);
    C.pose(choir, 0, 1);
    (B.data.turning || []).forEach((a) => a.pause());
    await $(Promise.all([kdShow(C, choir, 700), kdHide(C, late, 700)]));
    kdTurn(run, B, "song");
    for (const [f, ms] of [[0, 1500], [1, 2500], [2, 2200], [3, 1900]]) {
      C.pose(choir, f, 1);
      await $(C.wait(ms));
    }
    C.pose(choir, 0, 1);
    kdTurn(run, B, "turn");
    await $(C.wait(700));
    await $(kdHide(C, choir, 700));
  });
}
// The ball: the windows lit, hats bobbing inside; revellers go in at the door.
async function kdBallScene(run, S, st, look, P) {
  const card = kdCard(run, st, 200);
  const draw = (b) => {
    const sp = sprites().ball;
    b.el.innerHTML = [14, 42, 70].map((x) => steadyGlowHtml(34, x, b.h - 28)).join("") + frameHtml(sp, 0, (b.w - sp.w) / 2, b.h - sp.h, { cls: "kd-ball" });
    b.data.loops = [run.loop(b.el.querySelector(".kd-ball img"), sp.w, 1100, 2)];
  };
  const box = await kdStage(run, st, card, "ball", 84, 70, draw);
  return kdScene(run, card, 260, async (C, $, G, stage) => {
    const B = box || (await stage((G.x0 + G.x1) / 2, 84, 70, draw));
    const door = B.x + 42, side = door - G.x0 > G.x1 - door ? 1 : -1;
    const start = side > 0 ? G.x0 + 14 : G.x1 - 14, make = kdActors(run, S, C, look, P);
    const guests = [0, 5, 2, 7].map((i) => make.rev(i, null, { speed: P.hurry ? 62 : 42 }));
    await $(Promise.all(guests.map(async (a, i) => {
      await $(C.wait(i * (P.hurry ? 900 : 1500)));
      C.place(a, start, G.y, side);
      kdShow(C, a);
      kdFeathers(run, S, P, a);
      await $(C.walk(a, G.c, door));
      C.pose(a, 6, side);
      return kdHide(C, a, 600);
    })));
    await $(C.wait(900));
  });
}
// The morning: three arrive from both sides, one under an umbrella, and link
// arms; every other time two call like gulls first, and a gull answers.
async function kdGatherScene(run, S, st, look, P) {
  await kdDrop(st);
  const card = kdCard(run, st, 240);
  return kdScene(run, card, 260, async (C, $, G) => {
    const make = kdActors(run, S, C, look, P), mid = Math.round((G.x0 + G.x1) / 2), hop = { speed: 55 };
    // in the order they will stand (KD_THREE), the middle one bareheaded of
    // any umbrella: the two at the ends hold theirs over the row
    const who = [make.rev(KD_THREE[0], null, { ...hop, brolly: P.wet ? 3 : null }), make.rev(KD_THREE[1], null, { ...hop, brolly: null }), make.rev(KD_THREE[2], null, { ...hop, always: true })];
    const to = [mid - 24, mid, mid + 24];
    await $(Promise.all([2, 1, 0].map(async (i, k) => {
      await $(C.wait(k * 600));
      C.place(who[i], i === 2 ? G.x1 - 14 : G.x0 + 14, G.y, i === 2 ? -1 : 1);
      kdShow(C, who[i]);
      return C.walk(who[i], G.c, to[i]);
    })));
    if (P.call) {
      const gull = make("gull", "kd-gull", { n: 2, glow: 0, mouth: false }), gx = Math.min(G.x1 - 14, mid + 82);
      // the call's marks are worn by the one who calls, and go with them
      const call = async (a, f, d, x, y, ms) => {
        C.pose(a, f, d);
        const mark = run.wear(a.el, S.call, x, y, "call");
        await $(C.wait(ms));
        mark.remove();
      };
      C.place(gull, gx, G.y, -1);
      await $(kdShow(C, gull));
      for (const [a, d] of [[who[0], -1], [who[2], 1]]) {
        await call(a, 8, d, 34, 14, 1100);
        C.pose(a, 6, d);
      }
      await call(gull, 2, -1, 26, -6, 1300);
      C.pose(gull, 0, -1);
      await $(C.wait(400));
      await $(kdHide(C, gull));
    } else {
      for (const a of who) C.pose(a, 7, a.d);
      await $(C.wait(1400));
    }
    // elbows hooked: the row is the same three where they stand, and steps
    // out together
    who.forEach((a, i) => C.pose(a, 6, i ? 1 : -1));
    const row = make(P.wet ? "rowwet" : P.wind >= 2 ? "roww" : "row", "kd-row", { n: 2, cycle: 520, glow: 90, mouth: false });
    C.place(row, mid, G.y, 1);
    C.pose(row, 6, 1);
    await $(kdShow(C, row, 350));
    who.forEach((a) => { a.el.style.opacity = "0"; });
    await $(C.wait(900));
    kdFeathers(run, S, P, row);
    await $(C.walk(row, G.c, Math.min(mid + 34, G.x1 - 46), 14));
    await $(C.wait(700));
    await $(kdHide(C, row));
  });
}
// The lead day, out in the street: old clothes out of the trunk: a fur coat goes
// on, and last year's hat gets one more feather, flower and soft toy; then the
// umbrella goes up.
async function kdDressScene(run, S, st, look, P) {
  const card = kdCard(run, st, 150);
  const draw = (b) => { const sp = sprites().trunk; b.el.innerHTML = frameHtml(sp, 0, 4, b.h - sp.h, {}); };
  const box = await kdStage(run, st, card, "trunk", 120, 40, draw);
  return kdScene(run, card, 160, async (C, $, G, stage) => {
    const B = box || (await stage((G.x0 + G.x1) / 2, 120, 40, draw));
    const tx = B.x + 4 + S.trunk.w / 2, make = kdActors(run, S, C, look, P), a = make("dresser", "kd-dresser", { n: 4, speed: 45 });
    const x = Math.min(G.x1 - 16, tx + 48);
    C.place(a, Math.min(G.x1 - 14, x + 34), G.y, -1);
    await $(Promise.all([kdShow(C, a), C.walk(a, G.c, x)]));
    for (let k = 0; k < S.bits.n; k++) {
      C.pose(a, 6 + k, -1);
      await $(C.wait(400));
      await $(C.toss(S.bits, k, { x: tx, y: G.y - 22 }, { x: a.x, y: a.y - (k ? 34 : 6) }, 18, 850, { spin: k ? 360 : 0 }));
      C.pose(a, 7 + k, -1);
      await $(C.move(a.el, [C.at(a, x, G.y), C.at(a, x, G.y - 4), C.at(a, x, G.y)], 320));
      await $(C.wait(600));
    }
    C.pose(a, 7 + S.bits.n, -1);
    run.wear(a.el, S.brolly1, 10, -34, "brolly");
    kdFeathers(run, S, P, a);
    await $(C.wait(2600));
    await $(kdHide(C, a));
  });
}
// Before the day: the hat waits on its stand beside the shut trunk; a gull.
// The three days' small hours and dawn: a shut door, an umbrella propped, a gull.
async function kdQuietScene(run, S, st, look, P, waiting, dir) {
  const card = kdCard(run, st, 160), w = waiting ? 96 : 64, h = waiting ? 50 : 70;
  const draw = (b) => {
    const A = sprites();
    b.el.innerHTML = waiting ? frameHtml(A.trunk, 1, 4, b.h - A.trunk.h, {}) + frameHtml(A.stand, 0, 62, b.h - A.stand.h, {})
      : (P.lamps ? steadyGlowHtml(40, 22, 14) : "") + frameHtml(A.door, 0, (b.w - A.door.w) / 2, b.h - A.door.h, {});
  };
  const box = await kdStage(run, st, card, `${waiting ? "stand" : "door"}${P.lamps}`, w, h, draw);
  return kdScene(run, card, 240, async (C, $, G, stage) => {
    const B = box || (await stage((G.x0 + G.x1) / 2, w, h, draw)), make = kdActors(run, S, C, look, P);
    const gull = make("gull", "kd-gull", { n: 2, speed: P.hurry ? 40 : 24, cycle: 420, glow: 0, mouth: false });
    const clear = [B.x, B.x + w], side = clear[0] - G.x0 > G.x1 - clear[1] ? -1 : 1;
    const near = side > 0 ? Math.min(G.x1 - 14, clear[1] + 12) : Math.max(G.x0 + 14, clear[0] - 12);
    const far = side > 0 ? Math.min(G.x1 - 14, near + 90) : Math.max(G.x0 + 14, near - 90);
    C.place(gull, far, G.y, -side);
    await $(Promise.all([kdShow(C, gull), C.walk(gull, G.c, (far + near) / 2)]));
    C.pose(gull, 3, -side);
    await $(C.wait(1600));
    await $(C.walk(gull, G.c, near));
    C.pose(gull, dir > 0 ? 2 : 0, -side);
    await $(C.wait(2200));
    C.pose(gull, 0, side);
    await $(C.wait(900));
    await $(C.walk(gull, G.c, far));
    await $(kdHide(C, gull));
  });
}

async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx), st = run.kd || (run.kd = { n: 0 }), D = diaryOf(run, "kdDate");
  st.seen = (mark, v) => diaryMark(D, mark, v);
  const P = plan(ctx, st.n++, D.st), dir = st.n % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  const PLAYS = { march: () => kdMarchScene(run, S, st, look, P, dir), herrings: () => kdHerringScene(run, S, st, look, P), rigodon: () => kdRigodonScene(run, S, st, look, P),
    ball: () => kdBallScene(run, S, st, look, P), gather: () => kdGatherScene(run, S, st, look, P), dressing: () => kdDressScene(run, S, st, look, P),
    waiting: () => kdQuietScene(run, S, st, look, P, true, dir), quiet: () => kdQuietScene(run, S, st, look, P, false, dir) };
  for (const k of P.play) if (!(await PLAYS[k]())) return;
}

defineSeason({
  id: "carnaval-de-dunkerque-fr",
  name: "Carnaval de Dunkerque",
  since: "0.3.4",
  aka: ["Les Trois Joyeuses", "Bande des Pêcheurs", "Visschersbende"],
  cultures: ["france"],
  region: ["Hauts-de-France"],
  date: DATE.westernEaster(-49, 3),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" }, // they gather on a card
    actor: { name: "kd-reveller", select: '[data-sf-actor="kd-reveller"]' },
  },
  internals: { ART, SCENES, plan, KD_WHO, KD_TOYS, kdFig, kdBlock, kdSong, kdReach, kdRow, sprites },
});
} // end of the show's own code
}
