// Skyfolk 0.3.4, show file "flamme-du-canigou-fr": built from src/seasons/flamme-du-canigou-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "flamme-du-canigou-fr";
export const helpers = ["diary","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, STOP, blank, blankFirst, breath, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, fadeFrame, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, imgHtml, lazyArt, line, nod, onCardEl, out, ownCard, pen, pickCard, puff, px, setDecor, setFrame, stamp, steadyGlowHtml, sway, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// flamme-du-canigou-fr: Flama del Canigó, 23 and 24 June (the flame kept in the gate tower is carried up the mountain, comes down from hand to hand, lights the bonfire, and the sardana turns round it; herbs on the 24th)
//
// The custom of Roussillon. The flame is never blown out, dropped or raced
// with for laughs, and is always in a hand or standing in its window. No flag,
// no stripes, no saint. The keeper, the lantern's look, the runners and the
// hours are the show's own.

// ---- colours
const FC_PAL = {
  ...PAL,
  G: "#3f8f57", 1: "#2c6a3f", U: "#3a6ea8", 2: "#2a5282", W: "#eeeae0", 3: "#b9b4a8", P: "#7a6690", 4: "#594a6c",
  K: "#7d7a52", 5: "#5c5a3c", T: "#3d8a8a", 6: "#2b6464", D: "#454458", 7: "#2f2e3e", J: "#7a5436", 8: "#553a24",
  N: "#cfc4ad", 9: "#a49a86", X: "#8a8d96", x: "#666a73",
  H: "#b9a06a", h: "#5a4330", C: "#56687a", R: "#d8c49a", B: "#5a4030", A: "#b8b8bc", z: "#3a2a20",
  c: "#58727c", V: "#6b6152", E: "#56694f", Q: "#5e3b20", q: "#92623a", l: "#d3a96f", L: "#9c6a36",
  I: "#3c3a3a", j: "#566f93", g: "#bfe3ea", F: "#ffc845", f: "#fff3c0", i: "#e8862a",
  M: "#4f8a3a", m: "#6fae55", t: "#9fd07a",
};
// The tower, the mountain, the door and their night colours.
const FC_STONE = { ...FC_PAL, "%": "#a8624f", "&": "#8a4d3f", "=": "#d8c8b0", "^": "#6c6f7c", "?": "#2e2b36", "!": "#ffe3a0", "*": "#c58a70" };
const FC_STONE_NIGHT = { ...FC_STONE, "%": "#6e4540", "&": "#593834", "=": "#8f8676", "^": "#474a58", "*": "#80594c" };
const FC_HILL = { ...FC_PAL, "%": "#a9c0da", "&": "#91abcb", "=": "#e8ddc4", "^": "#7e98bb", "?": "#f4f7fb" };
const FC_HILL_NIGHT = { ...FC_HILL, "%": "#4d5e7e", "&": "#425270", "=": "#8c8ea0", "^": "#394763", "?": "#c3cde0" };

// ---- people, side view, facing right
const PW = 28, PH = 26, CX = 13;
const SHADE = { G: "1", U: "2", W: "3", P: "4", K: "5", T: "6", D: "7", J: "8", N: "9", X: "x", c: "I", V: "h", E: "1" };
const PEOPLE = {
  girl: { name: "girl", top: 3, c: "G", leg: "G", hair: "a", style: "pony", shorts: true, shoe: "B", cape: "E" },
  man: { top: 3, c: "U", leg: "U", hair: "A", shorts: true, shoe: "B", cape: "c" },
  boy: { top: 5, c: "W", leg: "W", hair: "z", shorts: true, shoe: "B", cape: "V" },
  oldw: { top: 5, c: "P", leg: "D", hair: "A", style: "bun", hat: "brim", hatc: "h", pack: "q", shoe: "B", cape: "V" },
  father: { top: 3, c: "K", leg: "h", hair: "z", hat: "brim", hatc: "H", pack: "Q", shoe: "B", cape: "c" },
  child: { top: 9, c: "T", leg: "K", hair: "a", hat: "cap", hatc: "C", pack: "q", shoe: "B", cape: "E" },
  keeper: { top: 3, c: "D", leg: "D", hair: "z", style: "bun", dress: true, shoe: "B", cape: "c" },
  shepherd: { top: 3, c: "J", leg: "h", hair: "a", hat: "wide", hatc: "h", shoe: "B", cape: "V" },
};
// Hands: f the front hand, b the back hand, from (CX, the shoulders' row); crouch: the body lowered.
const POSE = {
  stand: { f: [2, 8], b: [-3, 8] }, carry: { f: [8, 4], b: [-3, 8] }, two: { f: [8, 4], b: [7, 5] },
  run: { f: [9, 2], b: [8, 3] }, open: { f: [8, 3], b: [8, 6] }, knees: { f: [4, 10], b: [3, 10], crouch: 2 },
  wave: { f: [6, -6], b: [3, 10], crouch: 2 }, wave2: { f: [9, -4], b: [3, 10], crouch: 2 }, up: { f: [6, -7], b: [-6, -7] },
  low: { f: [9, 8], b: [2, 8], crouch: 4 }, low2: { f: [9, 11], b: [2, 9], crouch: 4 }, eat: { f: [3, -1], b: [-3, 8] },
  high: { f: [7, -8], b: [-3, 8] }, pour: { f: [5, -9], b: [-6, 7], bare: true }, face: { f: [7, -2], b: [-3, 8] },
  back: { f: [8, 4], b: [-7, 5] }, nose: { f: [3, 0], b: [2, 1] }, sit: { f: [7, 7], b: [5, 7], crouch: 6, sit: true },
  wrap: { f: [3, 8], b: [2, 8], crouch: 6, sit: true, blanket: true }, turn: { f: [8, 4], b: [7, 5], turn: true },
  eatb: { f: [3, -1], b: [-7, 5] }, breadup: { f: [6, -7], b: [-7, 6] }, kindle: { f: [9, 8], b: [-7, 1], crouch: 4 },
  // the next runner's hands reaching back to the handle; the man behind her; eyes on the flame
  reach: { f: [-7, 2], b: [-8, 3] }, swing: { f: [1, 7], b: [-2, 7] }, guard: { f: [8, 5], b: [-3, 8] }, gaze: { f: [8, 4], b: [7, 5], nod: true },
  // sitting on a stone, the lantern on the lap: both hands, the stick into it, the stick to the pile
  lap: { f: [12, 3], b: [3, 3], crouch: 5, sit: true, lap: true }, lapl: { f: [2, 2], b: [12, 3], crouch: 5, sit: true, lap: true },
  lapk: { f: [12, 1], b: [3, 3], crouch: 5, sit: true, lap: true, noF: true },
  // the stick's hand on its way into the lantern's open pane
  lapo: { f: [-3, 2], b: [12, 3], crouch: 5, sit: true, lap: true }, lapm: { f: [0, 2], b: [12, 3], crouch: 5, sit: true, lap: true },
  // the shepherd's back hand stays on his staff
  shold: { f: [8, 4], b: [-7, 6] }, seat: { f: [3, -1], b: [-7, 6] },
  light: { f: [5, 5], b: [11, 1] }, nod: { f: [2, 8], b: [-3, 8], nod: true }, stickb: { f: [2, 8], b: [-7, 5] },
};
// In the wind the free arm goes round the lantern's glass: those frames are
// drawn without it, and it is drawn with the lantern.
const SHELTERS = ["carry", "two", "run", "face", "gaze"];
for (const n of SHELTERS) POSE[n + "S"] = { ...POSE[n], noB: true };
// The walk cycles, four frames each: legs walk, the arms of the named pose (none: swinging).
const WALKS = { walk: null, wcarry: "carry", wtwo: "two", wrun: "run", wback: "back", wstick: "stickb", wreach: "reach", wguard: "guard", wgaze: "gaze", wcarryS: "carryS", wtwoS: "twoS", wrunS: "runS", wgazeS: "gazeS" };
const STRIDE = [[-2, 2], [0, 1], [2, -2], [1, 0]];
const FRAMES = [];
for (const [w, arms] of Object.entries(WALKS)) for (let i = 0; i < 4; i++) {
  const swing = [3, 1, -2, 1][i];
  FRAMES.push({ name: w + i, legs: STRIDE[i], ...(arms ? POSE[arms] : { f: [swing, 7], b: [-swing - 1, 7] }) });
}
for (const [name, p] of Object.entries(POSE)) FRAMES.push({ name, legs: [0, 0], ...p });
const FI = Object.fromEntries(FRAMES.map((p, i) => [p.name, i]));
// Where a hand is on a figure's grid, in a frame.
function handAt(kind, frame, which = "f") {
  const K = PEOPLE[kind], p = FRAMES[FI[frame]] || FRAMES[FI[frame + "0"]], c = p.crouch || 0;
  const [dx, dy] = p[which], sy = K.top + 7 + c;
  const short = K.top >= 9 ? 0.7 : 1;
  return [CX + Math.round(dx * short) + (c === 4 ? 2 : 0), Math.min(PH - 2, sy + Math.round(dy * short) - 1)];
}
const thick = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0, y0 + 1, x1, y1 + 1, ch); };
// One figure. w: { cape, wind, snow, cold, hot }.
function personFrame(kind, p, w) {
  const K = PEOPLE[kind], g = grid(PW, PH), [P, H, V] = pen(g), c = p.crouch || 0, lean = c === 4 ? 2 : 0;
  const top = K.top + c, by = top + 6, legTop = Math.min(PH - 2, K.top + (K.top >= 9 ? 12 : 15) + (p.sit ? 3 : c === 4 ? 2 : c ? 1 : 0));
  const hx = CX + lean + (p.turn ? 0 : 0), cape = w.cape, body = cape ? K.cape : K.c, shade = SHADE[body] || "I";
  const short = !cape && !w.cold && (K.shorts || w.hot);
  const hand = (which) => handAt(kind, p.name, which);
  const arm = (sx, to, ch) => {
    const sy = by + 1, mx = Math.round((sx + to[0]) / 2), my = Math.round((sy + to[1]) / 2);
    if (short) { thick(g, sx, sy, mx, my, ch); line(g, mx, my, to[0], to[1], "s"); } else thick(g, sx, sy, to[0], to[1], ch);
    H(to[0], to[0] + 1, to[1], "s"); H(to[0], to[0] + 1, to[1] + 1, "s");
  };
  if (!p.noB) arm(hx - 2, hand("b"), shade);
  if (K.pack && !cape && !p.blanket) for (let y = by + 1; y <= by + 5; y++) H(hx - 6, hx - 4, y, K.pack);
  // legs
  const leg = K.dress ? "s" : K.leg, skin = K.shorts && !w.cold;
  if (p.lap) {
    // a stone to sit on, the thighs level (the lap), the shins down to the ground
    for (let y = 22; y < PH; y++) H(hx - 5, hx + 2, y, y === 22 ? "9" : "x");
    H(hx - 2, hx + 9, 20, shade); H(hx - 2, hx + 9, 21, shade);
    for (let y = 21; y < PH - 1; y++) H(hx + 8, hx + 9, y, skin ? "s" : leg);
    H(hx + 8, hx + 11, PH - 1, K.shoe);
  } else if (p.sit) {
    const hy = legTop - 1;
    for (let d = 0; d < 2; d++) { H(hx - 2, hx + 4, hy + d, leg); }
    thick(g, hx + 4, hy, hx + 5, PH - 2, skin ? "s" : leg);
    H(hx + 4, hx + 7, PH - 1, K.shoe);
  } else {
    const [a, b] = p.legs;
    [[hx - 2, a], [hx + 1, b]].forEach(([x, dx], i) => {
      const len = PH - 1 - legTop, kneeX = c >= 4 ? 2 : 0;
      for (let y = legTop; y < PH - 1; y++) {
        const t = (y - legTop + 1) / Math.max(1, len), ox = Math.round(dx * t + kneeX * (1 - Math.abs(2 * t - 1)));
        const ch = skin && t > 0.45 ? "s" : leg;
        P(x + ox - lean, y, ch); P(x + ox + 1 - lean, y, ch);
      }
      H(x + dx - lean, x + dx + 2 - lean + (i ? 0 : 0), PH - 1, K.shoe);
    });
  }
  // the body
  const end = p.lap ? 19 : Math.min(PH - 2, legTop);
  for (let y = by; y <= end; y++) H(hx - 3, hx + 2, y, body);
  if (K.shorts && !cape) H(hx - 3, hx + 2, end - 1, shade);
  if (K.dress && !cape && !p.sit) for (let y = end; y <= PH - 4; y++) { const s = Math.floor((y - end) / 3); H(hx - 3 - s - (w.wind ? s : 0), hx + 2 + s, y, K.c); }
  if (w.cold && !cape) { V(hx + 1, by, end - 1, shade); H(hx - 2, hx + 1, by, "R"); }
  if (cape) {
    const low = p.sit ? end : Math.min(PH - 4, end + 3);
    for (let y = by; y <= low; y++) { const s = Math.floor((y - by) / 4); H(hx - 3 - s - (w.wind ? Math.floor((y - by) / 2) : 0), hx + 2 + Math.min(1, s), y, body); }
  }
  if (p.blanket) for (let y = by; y <= PH - 3; y++) { const s = Math.floor((y - by) / 3); H(hx - 4 - s, hx + 3 + s, y, "N"); }
  // the head
  const ty = top + (p.nod ? 2 : 0), d = p.turn ? -1 : 1, hc = hx + (p.nod ? 1 : 0);
  const at = (dx) => hc + dx * d, row = (a, b, y, ch) => H(Math.min(at(a), at(b)), Math.max(at(a), at(b)), y, ch);
  row(-2, 2, ty, K.hair);
  for (let y = 1; y <= 5; y++) { row(-1, 2, ty + y, "s"); P(at(-2), ty + y, y < 5 ? K.hair : "s"); }
  row(-2, -1, ty + 1, K.hair);
  P(at(1), ty + 3, "k");
  if (K.style === "bun" && !cape) { row(-4, -3, ty + 1, K.hair); row(-4, -3, ty + 2, K.hair); }
  if (K.style === "pony" && !cape) {
    if (w.wind) { row(-6, -3, ty + 1, K.hair); row(-7, -4, ty + 2, K.hair); } else { for (let y = 1; y <= 5; y++) row(-4, -3, ty + y + (y > 2 ? 1 : 0), K.hair); }
  }
  if (w.wind && K.style !== "pony" && !cape) row(-4, -3, ty + 2, K.hair);
  if (cape) {
    row(-3, 2, ty - 1, body); row(-3, 2, ty, body);
    for (let y = 1; y <= 6; y++) row(-3, y === 6 ? 1 : -2, ty + y, body);
    P(at(3), ty, body);
  } else {
    const hat = p.bare ? null : K.hat || (w.cold ? "cap" : w.hot ? "brim" : null), hc2 = K.hat ? K.hatc : w.cold ? "C" : "H";
    if (hat === "cap") { row(-1, 1, ty - 1, hc2); row(-2, 2, ty, hc2); row(-2, 3, ty + 1, hc2); }
    if (hat === "brim" || hat === "wide") { const r = hat === "wide" ? 5 : 4; row(-2, 1, ty - 2, hc2); row(-2, 2, ty - 1, hc2); row(-2, 2, ty, hc2); row(-r, r, ty + 1, hc2); }
  }
  if (!p.noF) arm(hx + 1, hand("f"), shade);
  if (w.snow) {
    for (let x = 0; x < PW; x++) for (let y = Math.max(0, ty - 3); y <= ty + 1; y++) if (g[y][x] !== ".") { g[y][x] = "n"; break; }
    H(hx - 3, hx - 2, by, "n");
  }
  return out(g);
}
const personSheet = (kind, w) => FRAMES.map((p) => personFrame(kind, p, w));

// ---- the dancers, seen from the front (their arms are drawn between them)
const DW = 16, DH = 26;
const DANCERS = [
  { c: "N", skirt: "D", hair: "z" }, { c: "U", leg: "h", hair: "a" }, { c: "P", skirt: "P", hair: "A" },
  { c: "W", leg: "D", hair: "A" }, { c: "G", skirt: "h", hair: "a" }, { c: "X", leg: "2", hair: "z", young: true },
  { c: "J", leg: "h", hair: "a", hat: true }, // the shepherd
];
const CAPES = ["c", "V", "E", "c", "E", "V", "V"];
function dancerFrame(i, f, w) {
  const K = DANCERS[i], g = grid(DW, DH), [P, H, V] = pen(g), top = K.young ? 4 : 2, by = 9 + (K.young ? 1 : 0);
  const body = w.cape ? CAPES[i] : K.c, sway = f === 1 ? -1 : f === 2 ? 1 : 0;
  const legs = K.skirt ? "s" : K.leg;
  [[5 + sway * 2, 0], [8 + sway, 1]].forEach(([x], n) => { V(x, 19, f && n === (f === 1 ? 0 : 1) ? 23 : 24, legs); V(x + 1, 19, f && n === (f === 1 ? 0 : 1) ? 23 : 24, legs); H(x, x + 1, f && n === (f === 1 ? 0 : 1) ? 24 : 25, "R"); });
  for (let y = by; y <= 18; y++) H(5, 10, y, body);
  if (K.skirt) for (let y = 16; y <= 21; y++) { const s = Math.floor((y - 15) / 2); H(5 - s - (w.wind ? 1 : 0), 10 + s, y, w.cape ? body : K.skirt); }
  if (w.cape) for (let y = by; y <= 20; y++) { const s = Math.floor((y - by) / 3); H(5 - s - (w.wind ? 1 : 0), 10 + s, y, body); }
  if (w.cold && !w.cape) H(6, 9, by, "R");
  H(6, 9, top, K.hair);
  for (let y = top + 1; y <= top + 6; y++) { H(5, 10, y, "s"); if (y < top + 4) { P(5, y, K.hair); P(10, y, K.hair); } }
  H(5, 10, top + 1, K.hair);
  P(6, top + 3, "k"); P(9, top + 3, "k");
  if (w.wind) { H(0, 4, top + 1, K.hair); H(0, 4, top + 2, K.hair); H(1, 3, top + 3, K.hair); }
  if (w.cape) { H(5, 10, top - 1, body); H(4, 11, top, body); H(4, 11, top + 1, body); V(4, top + 2, by, body); V(11, top + 2, by, body); }
  else if (K.hat) { H(5, 10, top - 1, "h"); H(5, 10, top, "h"); H(2, 13, top + 1, "h"); }
  else if (w.cold) { H(5, 10, top, "C"); H(5, 10, top + 1, "C"); }
  else if (w.hot) { H(5, 10, top, "H"); H(3, 12, top + 1, "H"); }
  if (w.snow) { const t = g.findIndex((r) => r.some((c) => c !== ".")); g[t] = g[t].map((c) => (c === "." ? c : "n")); }
  if (f === 3) { for (const x of [4, 11]) { V(x, by + 1, by + 7, SHADE[body] || "I"); P(x, by + 8, "s"); } }
  return out(g);
}
const dancerSheet = (i, w) => [0, 1, 2, 3].map((f) => dancerFrame(i, f, w));

// ---- things in hands
const rows = (s) => s.split("/");
const LANTERN = [
  rows("..III../.I...I./.IIIII./IgFFFgI/IgFffgI/IFfffFI/IgFfFgI/IIIIIII").map((r) => "..." + r + "..."),
  // the little front door swung open to the side: the dark inside, the flame bare
  rows("..III../.I...I./.IIIII./I7FFF7I/I7Fff7I/IFfffFI/I7FfF7I/IIIIIII").map((r, i) => "..." + r + ["...", "...", "...", "III", "IgI", "IgI", "IgI", "III"][i]),
  // under the edge of a cape, in the cape's colour: c, V, E
  ...["c", "V", "E"].map((c) => rows("..ccc../.ccccc./ccccccc/cccccccc/ccFffcc/.FfffF./IgFfFgI/IIIIIII").map((r) => "..." + r.slice(0, 7).replace(/c/g, c) + "...")),
];
const TWIGS = rows("q..q..q..q/.qqqnnqqq./qQQQnnQQQq/.qqqnnqqq./Q..Q..Q..Q");
const PATCH = {
  lantern: LANTERN,
  bundle: [TWIGS],
  stick: [rows("qq/Q./Q./Q./Q./Q./Q./Q./Q./Q./Q.")],
  pole: [rows("qQQQQQQQQQq/qQQQQQQQQQq")],
  staff: [Array.from({ length: 15 }, (_, i) => (i === 5 || i === 6 ? "ssss" : ".Qq."))],
  taper: [rows("......../qqqqqqqq/QQQQQQQQ"), rows("......f./qqqqqFfF/QQQQQQF."), rows("ss....../ssqqqqqq/ssQQQQQQ"), rows("ss....f./ssqqqFfF/ssQQQQF.")],
  loaf: [rows("..llll../.llLlll./llLllLll/llllLlll/.LllllL./..LLLL.."), rows("..ll..../.lll..../llll..../llll..../.lll..../..LL....")],
  basket: [rows("..qqqqq../.q.....q./q.......q/ynMynMnyM/MyMnMyMMn/qQqQqQqQq/.qQqQqQq./..qqqqq..")],
  bunch: [
    rows("......./...y.../..y.y../...m.../...m.../..mm..."),
    rows("......./.n.y.../.nny.y./..mmm../...m.../..mm..."),
    rows("......./.n.y.n./nnyyynn/.mmmmm./...m.../..mm..."),
    rows("..y..../.nyy.n./nnyyynn/MMmmmm./MM.m.../..mm..."),
    rows("..y..../.nyy.n./nnyyynn/MMmmmm./MMnnn../..mm..."),
  ],
  leaf: [rows("..MM./.MMMM/MMtMM/.MtM./..t..")],
  thread: [rows("nnnnnnnn/........")],
  keys: [rows("AA./A.A/.AA/..A")],
  flask: [rows("....UUU./...UUUUU/..UUUUU./.UUUUU../.IUU..../II......")],
  hat: [rows("..HHH../..HHH../HHHHHHH")],
};
// Breath: a puff of 10 × 6 px with a blue-grey edge.
const BREATH = [rows(".jjj./jnnnj/jnnnj/.jjj.")];
// Water poured over the head: a few thin drops falling on both sides of the face.
const WATER = [rows("...v..../..v..v../.v....v./......../v......v/......../.v....v.")];

// ---- the bonfire: f 0 laid, 1 caught, 2 low, 3 half, 4-6 full; for the ring, burnt
// down to a low pile on a tuft of grass: 7 8 knee high, 9 10 waist high
const RAISE = 4; // the tuft, in art pixels
const BW = 26, BH = 32;
function fireFrame(f, v) {
  const g = grid(BW, BH), [P, H] = pen(g), foot = BH - 1;
  const low = f >= 7;
  const bundle = (x, y) => TWIGS.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch); }));
  if (low) {
    for (let i = 0; i < RAISE; i++) H(4 - i, 21 + i, foot - RAISE + 1 + i, i ? "M" : "m");
    for (const [x, y] of [[2, 4], [13, 4], [7, 6]]) bundle(x, foot - RAISE - y);
  } else {
    // bundles of twigs, each tied white, stacked, and loose sticks standing over them
    for (const [x0, y0, x1, y1] of [[6, 18, 12, 12], [20, 18, 14, 11], [11, 17, 16, 13], [4, 26, 2, 21], [22, 26, 24, 21]]) line(g, x0, foot - 31 + y0, x1, foot - 31 + y1, "Q");
    for (const [x, y] of [[0, 27], [8, 27], [16, 27], [4, 22], [13, 22], [8, 17]]) bundle(x, foot - 31 + y);
  }
  const size = [0, 4, 10, 17, 27, 27, 27, 4, 4, 6, 6][f] * (v === "rain" ? 0.65 : 1);
  if (size) {
    const base = f === 1 ? foot : low ? foot - RAISE - 1 : foot - 4;
    [[13, 1, 7], [8, 0.65, 4], [18, 0.7, 4]].forEach(([cx, k, wid], n) => {
      if (f === 1 && n) return;
      const x0 = f === 1 ? 5 : cx + (v === "wind" && f < 7 ? 4 : 0), tall = Math.round(size * k) - ((f + n) % 3 === 0 ? 2 : 0);
      for (let i = 0; i < tall; i++) {
        const t = i / tall, half = Math.round((f === 1 ? 2 : f >= 7 ? wid - 1 : wid) * (1 - t * t)), wob = Math.round(Math.sin(i / 2.4 + f * 2 + n * 2) * 1.2 * t * 2) - (v === "wind" ? Math.round(i * 0.6) : 0);
        H(x0 - half + wob, x0 + half + wob, base - i, "i");
        if (half > 1) H(x0 - half + 2 + wob, x0 + half - 2 + wob, base - i, t < 0.75 ? "F" : "i");
        if (half > 3 && t < 0.45) H(x0 - 1 + wob, x0 + 1 + wob, base - i, "f");
      }
    });
  }
  return out(g);
}
const fireSheet = (v) => Array.from({ length: 11 }, (_, f) => fireFrame(f, v));

// ---- the mountain: broad, two shoulders, a flat top, a path in bends
const HH = 52, HILL_W = [168, 130, 100];
const SKY = [[0, 0.04], [0.1, 0.46], [0.2, 0.68], [0.26, 0.6], [0.36, 0.86], [0.44, 0.97], [0.54, 1], [0.62, 0.95], [0.7, 0.99], [0.78, 0.86], [0.83, 0.66], [0.89, 0.73], [1, 0.04]];
// The height of the skyline at u.
function skyAt(u) {
  let i = 1;
  while (i < SKY.length - 1 && SKY[i][0] < u) i++;
  const [a, p] = SKY[i - 1], [b, q] = SKY[i];
  return p + ((q - p) * (u - a)) / (b - a);
}
const PATH = [[0.04, 0], [0.56, 0], [0.8, 0.2], [0.62, 0.36], [0.2, 0.38], [0.3, 0.56], [0.6, 0.62], [0.5, 0.84], [0.54, 1]];
const yOf = (v) => HH - 1 - Math.round(v * (HH - 9)); // the path's row
// mode 0 plain, 1 snow, 2 fog
function hillFrame(cols, mode) {
  const g = grid(cols, HH), [P, H, V] = pen(g);
  for (let x = 0; x < cols; x++) {
    const u = x / (cols - 1);
    const v = skyAt(u), y = yOf(v) - 1;
    for (let j = y; j < HH; j++) P(x, j, u > 0.54 + (j - yOf(1)) * 0.006 && u < 0.83 + (j - yOf(1)) * 0.006 ? "&" : "%");
    if (mode === 1 && v > 0.55) V(x, y, y + 3 + ((x >> 1) % 3), "?");
  }
  if (mode !== 2) {
    for (let i = 1; i < PATH.length; i++) {
      const [a, b] = [PATH[i - 1], PATH[i]].map(([u, v]) => [Math.round(u * (cols - 1)), yOf(v)]);
      thick(g, a[0], Math.min(HH - 2, a[1]), b[0], Math.min(HH - 2, b[1]), mode === 1 ? "?" : "=");
    }
  } else for (let y = 8; y < HH - 4; y++) for (let x = 0; x < cols; x++) if (g[y][x] !== "." && (x + y * 3 + ((y >> 2) % 2) * 7) % 2 === 0 && (y >> 2) % 3 !== 0) g[y][x] = "?";
  return out(g);
}
// (in two halves: a sprite is at most 120 wide)
const hillSheet = (cols, side) => [0, 1, 2].map((m) => hillFrame(cols, m).map((r) => (side ? r.slice(cols / 2) : r.slice(0, cols / 2))));
const STONE = [rows("..999../.99999./9999999")];
const PILE = [1, 2, 3].map((n) => {
  const g = blank(12, 9), at = [[0, 4], [2, 2], [1, 0]];
  return at.slice(0, n).reduce((r, [x, y]) => stamp(r, TWIGS, x, y), g);
});

// ---- the gate tower: f 0 dark, 1 the low stair light, 2 the higher one, 3 the flame in the window, 4 the keeper, 5 her two fingers, 6 her nod
const TW = 36, TH = 68;
function towerFrame(f, snow) {
  const g = grid(TW, TH), [P, H, V] = pen(g);
  for (let y = 16; y < TH; y++) H(4, 31, y, y % 4 === 3 ? "&" : "%");
  for (let y = 17; y < TH; y += 4) for (let x = 6 + ((y >> 2) % 2) * 3; x < 31; x += 7) V(x, y, y + 2, "&");
  H(2, 33, 14, "="); H(2, 33, 15, "=");
  for (let x = 3; x < 21; x += 6) for (let y = 10; y < 14; y++) H(x, x + 3, y, "%");
  // the small round turret, its domed cap
  for (let y = 6; y < 14; y++) H(22, 30, y, y === 13 ? "=" : "%");
  H(24, 28, 9, "?"); H(21, 31, 5, "="); H(22, 30, 4, "^"); H(23, 29, 3, "^"); H(24, 28, 2, "^"); P(26, 1, "^"); P(26, 0, "^");
  // the window near the top
  H(12, 22, 18, "="); H(11, 23, 19, "=");
  for (let y = 19; y < 33; y++) { P(11, y, "="); P(23, y, "="); H(12, 22, y, f >= 3 ? "!" : "?"); }
  H(10, 24, 33, "=");
  if (f >= 3) {
    stamp(blank(13, 8), LANTERN[0]).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") P((f >= 4 ? 9 : 11) + x, 25 + y, ch); }));
  }
  if (f >= 4) {
    const n = f === 6 ? 3 : 0;
    H(18, 22, 22 + n, "z"); H(18, 22, 23 + n, "z");
    for (let y = 24; y <= 27; y++) { H(18, 21, y + n, "s"); P(22, y + n, "z"); }
    P(19, 25 + n, "k");
    for (let y = 28 + n; y < 33; y++) H(17, 22, y, "D");
    if (f === 5) { line(g, 18, 30, 16, 26, "D"); H(15, 16, 25, "s"); H(15, 16, 27, "s"); }
  }
  // the stair openings
  for (const [x, y, on] of [[7, 49, 1], [27, 39, 2]]) { H(x - 1, x + 2, y - 1, "="); for (let k = 0; k < 6; k++) H(x, x + 1, y + k, f === on ? "!" : "?"); }
  // the arch
  for (let y = 42; y < TH; y++) { const i = y < 45 ? 45 - y : 0; H(11 + i, 24 - i, y, "?"); P(10 + i, y, "="); P(25 - i, y, "="); }
  H(13, 22, 41, "=");
  H(0, 35, TH - 1, "=");
  if (snow) { for (let x = 3; x < 21; x += 6) H(x, x + 3, 10, "n"); H(2, 33, 14, "n"); H(22, 30, 4, "n"); H(24, 28, 2, "n"); H(10, 24, 33, "n"); H(0, 9, TH - 1, "n"); }
  return out(g);
}
const towerSheet = (snow) => [0, 1, 2, 3, 4, 5, 6].map((f) => towerFrame(f, snow));
const CAT = [
  rows("x...x../xxxxx../xkxkx../xxxxx../.xxx..x/xxxxx.x/xxxxxx./x.x.x.."),
  rows("..x.x../.xxxkx./.xxxxxx/.xxxx../.xxx..x/xxxxx.x/xxxxxx./x.x.x.."),
  rows("..x..../..xx.xx/..xxyx./.xxxx../.xxx..x/xxxxx.x/xxxxxx./x.x.x.."),
];

// ---- the morning's herbs: the dewy grass (frames: fewer flowers as they are picked), a walnut branch
function grassFrame(n, rime) {
  const g = grid(48, 10), [P, H, V] = pen(g);
  for (let x = 0; x < 48; x++) { const t = 4 + ((x * 7) % 5); V(x, t, 9, x % 3 ? "m" : "M"); if (x % 5 === 2) P(x, t - 1, rime ? "n" : "g"); if (rime && x % 2) P(x, t, "n"); }
  [6, 14, 22, 30, 38, 44].forEach((x, i) => {
    if (i < n) return;
    const c = i % 2 ? "n" : "y", up = i % 3 === 1 ? 1 : 0; V(x, 4, 7, "t"); P(x - 1, 6, "t"); P(x + 1, 5, "t"); H(x - 1, x + 1, 1 + up, c); H(x - 2, x + 2, 2 + up, c); P(x, 2 + up, "q"); H(x - 1, x + 1, 3 + up, c);
  });
  return out(g);
}
const grassSheet = (rime) => [0, 1, 2, 3].map((n) => grassFrame(n, rime));
function walnutFrame(picked) {
  const g = grid(20, 30), [P, H, V] = pen(g);
  for (let y = 6; y < 30; y++) H(2, 4, y, "Q");
  line(g, 4, 9, 17, 12, "Q"); line(g, 4, 14, 10, 18, "Q");
  for (const [x, y] of [[0, 1], [4, 0], [2, 4], [7, 5], [9, 9], [13, 12], [15, 8], [8, 18], [6, 2]]) { if (picked && x === 13) continue; H(x + 1, x + 3, y, "M"); H(x, x + 4, y + 1, "M"); H(x, x + 4, y + 2, "m"); H(x + 1, x + 3, y + 3, "M"); }
  return out(g);
}
const WALNUT = [walnutFrame(false), walnutFrame(true)];
// The house door: f 1 with the bunch pinned over it.
function doorFrame(f) {
  const g = grid(24, 40), [P, H, V] = pen(g);
  for (let y = 4; y < 40; y++) H(1, 22, y, "N");
  H(0, 23, 2, "%"); H(0, 23, 3, "&");
  H(4, 19, 12, "="); H(4, 19, 13, "=");
  for (let y = 14; y < 40; y++) { P(5, y, "="); P(18, y, "="); H(6, 17, y, "q"); }
  for (const x of [9, 12, 15]) V(x, 15, 39, "Q");
  P(15, 27, "A");
  if (f) PATCH.bunch[4].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") P(8 + x, 6 + y, ch); }));
  return out(g);
}
const DOOR = [doorFrame(0), doorFrame(1)];

// ---- the art: one set of figures for each weather's dress
const lazyFrames = (make, o) => { let f = null; return { get frames() { return f || (f = make()); }, pal: FC_PAL, ...o }; };
const wkey = (w) => ["cape", "wind", "snow", "cold", "hot"].filter((k) => w[k]).join("-") || "plain";
const ART = {}, PEOPLE_ART = {};
const VARIANTS = [];
for (const sky of [{}, { cape: true }, { wind: true }, { cape: true, wind: true }, { snow: true }])
  for (const t of [{}, { cold: true }, { hot: true }]) VARIANTS.push({ ...sky, ...t });
for (const w of VARIANTS) {
  const set = {};
  for (const kind of Object.keys(PEOPLE)) set[kind] = ART[`${kind}_${wkey(w)}`] = lazyFrames(() => personSheet(kind, w));
  DANCERS.forEach((_, i) => { set["d" + i] = ART[`d${i}_${wkey(w)}`] = lazyFrames(() => dancerSheet(i, w)); });
  PEOPLE_ART[wkey(w)] = lazyArt(set);
}
const THINGS = {
  ...Object.fromEntries(Object.entries(PATCH).map(([k, f]) => [k, { frames: f, pal: FC_PAL }])),
  taper: { frames: PATCH.taper, pal: FC_PAL, ring: false },
  breath: { frames: BREATH, pal: FC_PAL, ring: false },
  water: { frames: WATER, pal: FC_PAL, ring: false },
  fire: lazyFrames(() => fireSheet("dry")), fireWind: lazyFrames(() => fireSheet("wind")), fireRain: lazyFrames(() => fireSheet("rain")),
  stone: { frames: STONE, pal: FC_PAL }, pile: { frames: PILE, pal: FC_PAL },
  cat: { frames: CAT, pal: FC_PAL },
  grass: lazyFrames(() => grassSheet(false)), rime: lazyFrames(() => grassSheet(true)),
  walnut: { frames: WALNUT, pal: FC_PAL }, door: { frames: DOOR, pal: FC_STONE },
  tower: lazyFrames(() => towerSheet(false), { pal: FC_STONE }), towerSnow: lazyFrames(() => towerSheet(true), { pal: FC_STONE }),
  towerNight: lazyFrames(() => towerSheet(false), { pal: FC_STONE_NIGHT }), towerNightSnow: lazyFrames(() => towerSheet(true), { pal: FC_STONE_NIGHT }),
};
for (const cols of HILL_W) for (const [side, half] of ["L", "R"].entries()) {
  THINGS[`hill${half}${cols}`] = lazyFrames(() => hillSheet(cols, side), { pal: FC_HILL, ring: false });
  THINGS[`hillNight${half}${cols}`] = lazyFrames(() => hillSheet(cols, side), { pal: FC_HILL_NIGHT, ring: false });
}
const sprites = lazyArt(THINGS);
for (const k of Object.keys(THINGS)) Object.defineProperty(ART, k, { get: () => THINGS[k], enumerable: true });

// ---- what plays when (pure)
//   columns: small hours, dawn, morning, afternoon, dusk, night
const TABLE = [
  ["window", "window", "climb", "climb", "climb", "window"], // 21 June
  ["window", "leave", "leave", "upward", "upward", "summit"], // 22 June
  ["summit", "relay", "relay", "relay", "tower", "fire"], // 23 June
  ["sardana", "herbs", "herbs", "gifts", "window", "window"], // 24 June
];
const MOUNTAIN = ["climb", "upward", "summit", "relay"];
const dayRow = (ctx) => (ctx.part === "lead" ? Math.min(1, ctx.dayIndex || 0) : ctx.dayIndex >= 1 ? 3 : 2);
// The scenes of a window, in order: the fire is lit once, then the ring dances.
function sceneOf(ctx) {
  const s = TABLE[dayRow(ctx)][cell(ctx)];
  if (ctx.family === "storm" && MOUNTAIN.includes(s)) return ["window"];
  return s === "fire" ? ["fire", "sardana"] : [s];
}
const sceneNow = (ctx, st = {}) => { const l = sceneOf(ctx); return l.length > 1 && st.fired ? l[1] : l[0]; };
function weatherOf(ctx) {
  const f = ctx.family, cape = f === "rain" || f === "storm", cold = ctx.band === "freezing", hot = ctx.band === "hot" && !cold;
  const snow = f === "snow" && !cape, wind = windOf(ctx) >= 2 && !snow;
  return {
    cape, wind, snow, cold, hot: hot && !cape && !wind && !snow, fog: f === "fog", storm: f === "storm",
    night: ctx.phase === "night" || ctx.phase === "dusk",
    knee: cell(ctx) === 0 && ctx.part === "day" && ctx.dayIndex >= 1,
  };
}

// ---- the stage
const HILL_DECOR = { id: "fc-mountain" }, TOWER_DECOR = { id: "fc-tower" }, FIRE_DECOR = { id: "fc-fire" }, HERB_DECOR = { id: "fc-herbs" }, DOOR_DECOR = { id: "fc-door" };
function cardFor(run, minW, up) {
  const cards = DECOR.forPass(run.owner), own = ownCard(run), wide = upperCards(cards, minW, 0.95);
  return pickCard(wide.filter((c) => c.width >= minW), minW, { room: up, own, rnd: () => 0 })
    || blankFirst(cards.filter((c) => c.width >= minW).sort((p, q) => q.room - p.room), { w: minW, up })[0] || null;
}
// One decoration of the window, made once, retired when the story moves to a scene without it.
function stand(run, key, scenes, card, spec) {
  const all = run.fc || (run.fc = {});
  let d = all[key];
  if (d && !d.dead && !d.leaving) {
    // the light or the weather may have changed since it was made
    for (const k of ["sheet", "night", "mode", "fireSheet"]) if (spec.data && k in spec.data) setDecor(d, k, spec.data[k]);
    return d;
  }
  d = all[key] = run.decorate({
    inset: 0, sink: 2, slide: false, grow: (b) => fadeIn(b, 600), leave: fadeOut, ...spec,
    pick: onCardEl(card.el), keep: () => scenes.includes(sceneNow(run.ctx(), diaryOf(run, "fcDate").st)),
  });
  d.cardEl = card.el;
  return d;
}
const boxOf = (d) => firstBox(d);
function drawHill(box) {
  const S = sprites(), D = box.data, [sp, right] = ["L", "R"].map((h) => S[(D.night ? "hillNight" : "hill") + h + D.cols]);
  const at = (u, v) => [Math.round(2 + u * (D.cols - 1) * 2), box.h - 2 * (HH - yOf(v))];
  let html = frameHtml(sp, D.mode, 0, box.h - sp.h) + frameHtml(right, D.mode, sp.w, box.h - right.h);
  const stone = S.stone, pile = S.pile, fire = S[D.fireSheet];
  if (D.stone) { const [x, y] = at(0.44, 0.37); html += imgHtml(stone, x - stone.w / 2, y - stone.h + 3, { attrs: 'data-fc="stone"' }); }
  const [px0] = at(0.6, 1), top = at(0.6, 1)[1] + 2;
  if (D.fire >= 0) {
    if (D.fire > 0) html += steadyGlowHtml(46, px0, top - 14, { opacity: 0.9 });
    html += `<div style="position:absolute;left:${px0 - fire.w / 2}px;top:${top - fire.h}px;width:${fire.w}px;height:${fire.h}px;transform:scale(.7);transform-origin:50% 100%">${frameHtml(fire, D.fire, 0, 0, { attrs: `data-fc="summit-fire" data-f="${D.fire}"` })}</div>`;
  } else if (D.pile) html += frameHtml(pile, D.pile - 1, px0 - pile.w / 2, top - pile.h, { attrs: `data-fc="pile" data-n="${D.pile}"` });
  box.el.innerHTML = html;
}
function hill(run, card, W) {
  const cols = HILL_W.find((c) => 2 * c + 4 <= card.width) || HILL_W[2];
  return stand(run, "hill", ["climb", "upward", "summit", "relay"], card, {
    ...HILL_DECOR, zone: "top-left", w: 2 * cols, h: 2 * HH,
    data: { cols, mode: W.fog ? 2 : W.snow ? 1 : 0, night: W.night, pile: 0, fire: -1, stone: false, fireSheet: W.cape ? "fireRain" : W.wind ? "fireWind" : "fire" },
    draw: drawHill,
  });
}
function drawTower(box) {
  const S = sprites(), D = box.data, sp = S[D.sheet], cat = S.cat;
  let html = "";
  if (D.f >= 3) html += steadyGlowHtml(D.night ? 54 : 34, 4 + 36, box.h - sp.h + 2 * 29, { opacity: D.night ? 1 : 0.6 });
  html += frameHtml(sp, D.f, 0, box.h - sp.h, { attrs: `data-fc="tower" data-f="${D.f}"` });
  if (D.cat >= 0) html += frameHtml(cat, D.cat, 6, box.h - cat.h - 2, { attrs: `data-fc="cat" data-f="${D.cat}"` });
  box.el.innerHTML = html;
}
function tower(run, card, W, f, cat) {
  return stand(run, "tower", ["window", "leave", "tower"], card, {
    ...TOWER_DECOR, zone: "top-right", w: 2 * TW + 4, h: 2 * TH + 4, inset: card.width >= 300 ? 30 : 4,
    data: { f, cat: cat ? 0 : -1, night: W.night, sheet: "tower" + (W.night ? "Night" : "") + (W.snow ? "Snow" : "") },
    draw: drawTower,
  });
}
function drawFire(box) {
  const S = sprites(), D = box.data, sp = S[D.sheet], x = Math.round((box.w - sp.w) / 2), y = box.h - sp.h;
  box.el.innerHTML = (D.f > 0 ? steadyGlowHtml(D.f >= 4 && D.f <= 6 ? 84 : 50, box.w / 2, box.h - 22, { opacity: 0.85 }) : "") + frameHtml(sp, D.f, x, y, { attrs: `data-fc="bonfire" data-f="${D.f}"` });
  const img = box.el.querySelector('[data-fc="bonfire"] img');
  if (D.f >= 4) box.run.loop(img, sp.w, D.f >= 7 ? 600 : 750, D.f >= 7 ? 2 : 3, D.f >= 9 ? 9 : D.f >= 7 ? 7 : 4);
}
function fire(run, card, W, f) {
  return stand(run, "fire", ["fire", "sardana"], card, {
    ...FIRE_DECOR, zone: "centre-top", w: 2 * BW + 4, h: 2 * BH + 4,
    data: { f, sheet: W.cape ? "fireRain" : W.wind ? "fireWind" : "fire" },
    draw: (box) => { box.run = run; drawFire(box); },
  });
}
function herbBed(run, card, W) {
  return stand(run, "herbs", ["herbs"], card, {
    ...HERB_DECOR, zone: "centre-top", w: Math.min(230, card.width - 20), h: 64, sink: 3,
    data: { n: 0, picked: 0, sheet: W.cold ? "rime" : "grass" },
    draw: (box) => {
      const S = sprites(), g = S[box.data.sheet], tree = S.walnut;
      box.el.innerHTML = frameHtml(tree, box.data.picked, 0, box.h - tree.h) + frameHtml(g, box.data.n, box.w - g.w, box.h - g.h, { attrs: `data-fc="grass" data-n="${box.data.n}"` });
    },
  });
}
function door(run, card) {
  return stand(run, "door", ["gifts"], card, {
    ...DOOR_DECOR, zone: "top-right", w: 52, h: 84, inset: 6,
    data: { f: 0 },
    draw: (box) => { const sp = sprites().door; box.el.innerHTML = frameHtml(sp, box.data.f, 0, box.h - sp.h, { attrs: `data-fc="door" data-f="${box.data.f}"` }); },
  });
}

// ---- the figures
const tf = (X, k) => `scale(${k})${X.W.wind ? " rotate(-4deg)" : ""}`;
function person(X, kind, x, y, dir, o = {}) {
  const { C, W } = X, k = o.k || 1;
  const a = C.actor(X.A[kind], (PEOPLE[kind] && PEOPLE[kind].name) || kind);
  a.kind = kind;
  a.el.sq.style.transformOrigin = "50% 100%";
  a.el.sq.style.transform = tf(X, k);
  C.place(a, x, y, dir);
  a.x = x; a.y = y; a.k = k;
  a.items = {};
  a.el.style.opacity = "0";
  pose(X, a, o.pose || "stand", dir);
  if (W.cold) {
    const b = X.S.breath, K = PEOPLE[kind];
    const el = wearFrame(a.el, b, 2 * (CX + 4), 2 * (K ? K.top + 5 : 8), "breath", 0);
    X.run.fx(el, [{ opacity: 0.55 }, { opacity: 1 }, { opacity: 1 }, { opacity: 0.55 }], { duration: 2200, iterations: Infinity, delay: Math.random() * 900 });
  }
  return a;
}
// A frame of a figure, and its things kept in the hands.
// in wind the free hand comes up to shelter the lantern
const holdsOut = (a) => !!(a.items && a.items.lantern && a.items.lantern.hand === "f" && !a.items.taper);
const sheltered = (X, a, name) => (X.W.wind && holdsOut(a) && SHELTERS.includes(name.replace(/^w/, "")) ? name + "S" : name);
function pose(X, a, name, dir = a.d) {
  name = sheltered(X, a, name);
  X.C.pose(a, FI[name], dir);
  a.frame = name;
  a.el.dataset.pose = name.replace(/S$/, "");
  seat(a);
}
function walkIn(X, a, set, dir, ms = 560) {
  set = sheltered(X, a, set);
  X.C.cycle(a, FI[set + "0"], 4, ms, dir);
  a.frame = set + "0";
  a.el.dataset.pose = set.replace(/S$/, "");
  seat(a);
}
const HOLD = { lantern: [13, 2], bundle: [11, 7], stick: [2, 2], pole: [23, 2], taper: [1, 3], loaf: [9, 6], basket: [11, 3], bunch: [8, 12], leaf: [5, 10], thread: [0, 2], keys: [2, 0], flask: [10, 6], water: [8, 0], hat: [7, 2], staff: [4, 12] };
// A limb drawn as a bar from one point to another (px).
const bar = (x0, y0, x1, y1, t, colour) => `<div style="position:absolute;left:${x0}px;top:${y0 - t / 2}px;width:${Math.hypot(x1 - x0, y1 - y0)}px;height:${t}px;background:${colour};box-shadow:0 0 0 1px ${FC_PAL.o};transform-origin:0 50%;transform:rotate(${Math.atan2(y1 - y0, x1 - x0)}rad)"></div>`;
const dab = (x, y, w, h, colour) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${colour};box-shadow:0 0 0 1px ${FC_PAL.o}"></div>`;
const sleeveOf = (a, cape) => { const K = PEOPLE[a.kind], c = cape ? K.cape : K.c; return FC_PAL[SHADE[c] || "I"]; };
// The free arm in the wind: from the body below the lantern to the glass's windy
// side, the fingers curled over its edge. (l, t: where the lantern's picture is.)
function shelterArm(a, l, t) {
  const K = PEOPLE[a.kind], sleeve = FC_PAL[a.cape ? K.cape : K.c], skin = FC_PAL.s;
  // the wind comes from the screen's right: the far side of the glass, or his own side when he faces left
  const near = a.d < 0, x = near ? 5 : 19, down = FRAMES[FI[a.frame]].crouch || 0;
  const sx = 2 * CX - l, sy = 2 * (K.top + down + 9) - t, ex = near ? 4 : 12, ey = 18, fore = K.shorts && !a.cape ? skin : sleeve;
  // the elbow is filled over the two outlines: one limb, not two sticks
  return bar(sx, sy, ex, ey, 4, sleeve) + bar(ex, ey, x, 12, 4, fore) + `<div style="position:absolute;left:${ex - 2}px;top:${ey - 2}px;width:4px;height:4px;background:${sleeve}"></div>` + dab(x - 2, 9, 4, 4, skin);
}
// Sitting with the lantern on her lap, the arm with the stick goes over it: the
// hand at (hx, hy), the burning tip at (tx, ty), in the figure's own px.
function reachOut(X, a, hx, hy, tx, ty) {
  putAway(a);
  const el = document.createElement("div"), sx = 29, sy = 31, mx = (sx + hx) / 2, my = (sy + hy) / 2;
  el.style.cssText = "position:absolute;left:0;top:0";
  const stick = `<div data-fc="taper" style="position:absolute;left:0;top:0;width:${tx}px;height:${ty}px">${bar(hx, hy, tx, ty, 2, FC_PAL.q)}${dab(tx - 2, ty - 3, 5, 5, FC_PAL.F)}</div>`;
  el.innerHTML = stick + bar(sx, sy, mx, my, 4, sleeveOf(a, a.cape)) + bar(mx, my, hx, hy, 4, FC_PAL.s) + dab(hx - 3, hy - 3, 6, 6, FC_PAL.s);
  a.el.fl.appendChild(el);
  a.reach = el;
}
function putAway(a) { if (a.reach) a.reach.remove(); a.reach = null; }
function seat(a) {
  for (const it of Object.values(a.items || {})) {
    const [gx, gy] = it.at || handAt(a.kind, a.frame, it.hand);
    const [ax, ay] = HOLD[it.name];
    it.el.style.left = `${2 * (gx + 1 + (it.dx || 0)) - ax}px`;
    it.el.style.top = `${2 * (gy + 1 + (it.dy || 0)) - ay}px`;
    const guard = it.el.querySelector('[data-fc="shelter"]');
    if (guard) guard.innerHTML = /S\d?$/.test(a.frame) ? shelterArm(a, parseFloat(it.el.style.left), parseFloat(it.el.style.top)) : "";
  }
}
// Put a thing in a figure's hand (o.hand "f" | "b", o.f its frame, o.at a fixed place on the figure's grid).
function give(X, a, name, o = {}) {
  take(a, o.key || name);
  const sp = X.S[name], el = document.createElement("div");
  el.dataset.fc = name;
  el.style.cssText = `position:absolute;width:${sp.w}px;height:${sp.h}px`;
  let html = frameHtml(sp, o.f || 0, 0, 0);
  if (name === "lantern") {
    const size = X.W.fog ? 46 : X.W.night || X.W.cape ? 36 : 30;
    html = steadyGlowHtml(size, 13, 11, { opacity: X.W.night || X.W.fog || X.W.cape ? 1 : 0.9, bg: X.W.fog ? "radial-gradient(circle,#ffd25a 0 30%,#ffd25acc 45%,#ffd25a00 72%)" : undefined }) + html;
  }
  if (name === "lantern" && X.W.wind) { html += '<div data-fc="shelter" style="position:absolute;left:0;top:0"></div>'; a.cape = X.W.cape; }
  el.innerHTML = html;
  a.el.fl.appendChild(el);
  a.items[o.key || name] = { el, name, hand: o.hand || "f", at: o.at, dx: o.dx, dy: o.dy, sp };
  seat(a);
  return el;
}
const frameItem = (a, key, f) => { const it = a.items[key]; if (it) setFrame(it.el.querySelector("div:not(.glow)") || it.el, it.sp, f); };
function take(a, key) { const it = a.items && a.items[key]; if (it) { it.el.remove(); delete a.items[key]; } }
const capeF = (X, a) => 2 + ["c", "V", "E"].indexOf(PEOPLE[a.kind].cape);
const lantern = (X, a, o = {}) => {
  const el = give(X, a, "lantern", { f: X.W.cape ? capeF(X, a) : 0, ...o });
  // in the wind the figure takes its sheltering pose as soon as it has the lantern
  if (X.W.wind && !/\d$/.test(a.frame)) pose(X, a, a.frame.replace(/S$/, ""));
  return el;
};
// From now on a thing moves to its new place in sight, never jumps.
const glide = (a, ...keys) => keys.forEach((k) => { if (a.items[k]) a.items[k].el.style.transition = "left .5s, top .5s"; });
const slide = (a, key, dx) => { a.items[key].dx = dx; seat(a); };
const show = (X, a, ms = 600) => X.C.move(a.el, [{ opacity: 0 }, { opacity: a.dim || 1 }], ms);
const hide = (X, a, ms = 600) => X.C.move(a.el, [{ opacity: a.dim || 1 }, { opacity: 0 }], ms);
// Walk a figure through points { x, y, k, o } (k its size, o how clearly it is seen).
async function go(X, a, pts, speed, set = "walk", dir = null) {
  for (const p of pts) {
    const dist = Math.hypot(p.x - a.x, p.y - a.y), k = p.k || a.k, ms = (dist / speed) * 1000;
    if (dist < 1) continue;
    walkIn(X, a, set, dir || (p.x > a.x + 0.5 ? 1 : p.x < a.x - 0.5 ? -1 : a.d), set === "wrun" ? 420 : 600);
    const from = X.C.at(a, a.x, a.y), to = X.C.at(a, p.x, p.y);
    if (p.o != null) { from.opacity = a.dim || 1; to.opacity = p.o; a.dim = p.o; }
    const all = [X.C.move(a.el, [from, to], ms)];
    if (k !== a.k) all.push(X.C.move(a.el.sq, [{ transform: tf(X, a.k) }, { transform: tf(X, k) }], ms));
    const ok = await Promise.all(all);
    if (ok.some((v) => !v)) throw STOP;
    a.x = p.x; a.y = p.y; a.k = k;
  }
  return true;
}
const wait = async (X, ms) => $(X.C.wait(ms));

// ---- the mountain
function mountain(X, d) {
  const b = boxOf(d), cols = d.data.cols;
  const x0 = b ? b.x : X.card.l, foot = X.y;
  const pt = (u, v) => ({ x: Math.round(x0 + 2 + u * (cols - 1) * 2), y: foot - 2 * (HH - 1 - yOf(v)), k: 1 - 0.3 * v, ...(X.W.fog ? { o: 1 - 0.6 * v } : {}) });
  const path = (i, j) => (i <= j ? PATH.slice(i, j + 1) : PATH.slice(j, i + 1).reverse()).map(([u, v]) => pt(u, v));
  return { pt, path, x0 };
}
const onPath = (X, kind, p, dir, o = {}) => { const a = person(X, kind, p.x, p.y, dir, { k: p.k, ...o }); if (p.o != null) a.dim = p.o; return a; };

async function climb(X, d) {
  const { run, W } = X, M = mountain(X, d);
  await setDecorFade(X, d, "pile", 0);
  d.data.fire = -1;
  setDecor(d, "stone", true);
  const start = M.pt(0.05, 0), V = 62;
  const father = onPath(X, "father", start, 1), oldw = onPath(X, "oldw", start, 1), child = onPath(X, "child", start, 1);
  give(X, father, "bundle", { hand: "f" });
  give(X, oldw, "stick", { hand: "f" });
  give(X, oldw, "bundle", { at: [CX - 7, 10] });
  give(X, child, "bundle", { hand: "f" });
  const ledge = [...M.path(1, 3)];
  const up = async (a, set, after, ...on) => { await wait(X, after); await $(show(X, a, 500)); await go(X, a, [...ledge, ...on], V, set); pose(X, a, "stand"); };
  const stoneAt = M.pt(0.43, 0.37);
  await Promise.all([
    up(father, "wcarry", 0, M.pt(0.2, 0.38), M.pt(0.3, 0.56), M.pt(0.58, 0.61)),
    up(oldw, "walk", 1100, M.pt(0.43 - 25 / d.data.cols, 0.37)),
    up(child, "wcarry", 2300, stoneAt),
  ]);
  // the child sits down on a stone; she holds out her stick and pulls
  pose(X, child, "sit", -1);
  await wait(X, 900);
  pose(X, oldw, "stickb", -1);
  take(oldw, "stick");
  const gap = child.x - oldw.x;
  give(X, oldw, "pole", { hand: "b" });
  await wait(X, 900);
  // the bundle on her back while she holds the stick
  child.items.bundle.at = [CX - 6, 15];
  pose(X, child, "carry", -1);
  await wait(X, 500);
  const to = M.pt(0.21, 0.38), shift = to.x - oldw.x;
  await Promise.all([
    go(X, oldw, [to], 26, "wstick", -1),
    go(X, child, [{ ...M.pt(0.34, 0.37), x: child.x + shift }], 26, "wcarry", -1),
  ]);
  pose(X, oldw, "stand", -1);
  pose(X, child, "stand", -1);
  take(oldw, "pole");
  child.items.bundle.at = null;
  seat(child);
  give(X, oldw, "stick", { hand: "f" });
  // at the top, each lays the bundle on the pile, the child last
  const top = M.pt(0.52, 1), pile = M.pt(0.6, 1);
  const lay = async (a, after, rest, n, pat, from = 4) => {
    await wait(X, after);
    await go(X, a, [...M.path(from, 7), { ...pile, x: pile.x - 16 * a.k, k: top.k }], V * 1.25, a === oldw ? "walk" : "wcarry", null);
    pose(X, a, "low", 1);
    if (a.items.bundle) a.items.bundle.at = null;
    seat(a);
    await wait(X, 500);
    take(a, "bundle");
    await setDecorFade(X, d, "pile", n);
    if (pat) for (let i = 0; i < 2; i++) { pose(X, a, "low2", 1); await wait(X, 300); pose(X, a, "low", 1); await wait(X, 300); }
    pose(X, a, "stand", 1);
    if (rest) { await go(X, a, [{ ...pile, x: M.pt(rest, 1).x, k: top.k }], V); pose(X, a, "stand", -1); }
    return true;
  };
  await Promise.all([lay(father, 0, 0.77, 1, false, 7), lay(oldw, 1200, 0.69, 2), lay(child, 3000, 0, 3, true)]);
  await wait(X, 1500);
}
async function setDecorFade(X, d, k, v) {
  if (d.data[k] === v) return true;
  await fadeFrame(X.run, d, v, 500, k);
  if (X.C.halted || X.run.dead) throw STOP;
  return true;
}

async function upward(X, d) {
  const M = mountain(X, d), p = M.pt(0.16, 0);
  d.data.pile = 0; d.data.fire = -1;
  setDecor(d, "stone", false);
  const girl = onPath(X, "girl", p, 1, { pose: "carry" }), man = onPath(X, "man", { ...p, x: p.x - 22 }, 1, { pose: "guard" });
  // she and the flame are in front where the bends lay one over the other
  girl.el.style.zIndex = "5";
  man.el.style.zIndex = "4";
  lantern(X, girl);
  await Promise.all([show(X, girl), show(X, man)]);
  await Promise.all([go(X, girl, [...M.path(1, 3), M.pt(0.34, 0.37)], 44, "wcarry"), go(X, man, [...M.path(1, 3), M.pt(0.34 + 32 / (2 * d.data.cols), 0.37)], 44, "wguard")]);
  // she turns and shows him the flame is well
  pose(X, girl, "face", 1);
  pose(X, man, "open", -1);
  await wait(X, 1800);
  for (let i = 0; i < 2; i++) { pose(X, man, "nod", -1); await wait(X, 450); pose(X, man, "open", -1); await wait(X, 450); }
  pose(X, girl, "carry", -1);
  pose(X, man, "guard", -1);
  await Promise.all([go(X, girl, M.path(4, 8), 40, "wcarry"), go(X, man, M.path(4, 5), 40, "wguard")]);
  // at the top she looks on ahead: the lantern stays beside her, clear of him
  pose(X, girl, "carry", 1);
  await wait(X, 1200);
}

async function summit(X, d) {
  const M = mountain(X, d);
  setDecor(d, "stone", false);
  // the pile laid from the start, the same one that burns
  d.data.pile = 0; d.data.fire = 0;
  DECOR.redraw(d);
  const at = (u) => M.pt(u, skyAt(u)), narrow = d.data.cols < 130;
  const girl = onPath(X, "girl", at(0.45), 1, { pose: "lap" });
  const sit = [["oldw", 0.31, 1], ["father", 0.71, -1], ["child", 0.8, -1]].slice(0, narrow ? 2 : 3)
    .map(([kind, u, dir]) => onPath(X, kind, at(u), dir, { pose: "wrap" }));
  const onLap = [CX + 8, 12];
  lantern(X, girl, { at: onLap });
  await Promise.all([girl, ...sit].map((a) => show(X, a, 900)));
  await wait(X, 1800);
  // the little door opened, a thin stick in, out again burning, and to the pile
  frameItem(girl, "lantern", 1);
  await wait(X, 900);
  // the stick held at its end all the way: into the open pane, out burning
  const draw = async (...names) => { for (const n of names) { pose(X, girl, n, 1); await wait(X, 160); } };
  pose(X, girl, "lapo", 1);
  give(X, girl, "taper", { hand: "f", f: 2 }); // her fingers round its end
  await wait(X, 900);
  await draw("lapm", "lapl");
  await wait(X, 1200);
  frameItem(girl, "taper", 3);
  await wait(X, 1000);
  await draw("lapm", "lapo");
  await wait(X, 700);
  // over the lantern and down to the pile: the tip where the first flame shows
  take(girl, "taper");
  pose(X, girl, "lapk", 1);
  const tipX = 28 + (at(0.6).x - girl.x - 11) / girl.k, tipY = 52 - 5 / girl.k;
  reachOut(X, girl, 50, 22, 68, 18);
  await wait(X, 350);
  reachOut(X, girl, 56, 27, tipX, tipY);
  await wait(X, 1400);
  for (const f of [1, 2, 3, 4]) { await setDecorFade(X, d, "fire", f); await wait(X, f === 1 ? 900 : 700); }
  putAway(girl);
  pose(X, girl, "lap", 1);
  frameItem(girl, "lantern", X.W.cape ? capeF(X, girl) : 0);
  for (let i = 0; i < 9; i++) { await wait(X, 800); setDecor(d, "fire", 4 + (i % 3)); steam(X, at(0.6).x, at(0.6).y - 26); }
}
const steam = (X, x, y) => { if (X.W.cape) puff(X.run, x, y, { n: 4, spread: 10, colour: "#eef2f6", dy: -14 }); };

// The lantern from hand to hand: `to` stands with both hands open, runs beside
// `from` for a few steps with the hands back on the handle, then she lets go.
async function pass(X, from, to, at, dir, speed) {
  const k = at.k, on = (a, dx) => ({ ...at, x: a.x + dir * dx * k });
  pose(X, to, "open", -dir);
  await go(X, from, [{ ...at, x: to.x - dir * 52 * k }], speed, "wrun", dir);
  await Promise.all([go(X, from, [on(from, 40)], 40 * k, "wrun", dir), go(X, to, [on(to, 20)], 20 * k, "wreach", dir)]);
  // both on the handle, both running
  await Promise.all([go(X, from, [on(from, 30)], 30 * k, "wrun", dir), go(X, to, [on(to, 30)], 30 * k, "wreach", dir)]);
  pose(X, from, "run", dir);
  pose(X, to, "reach", dir);
  await wait(X, 300);
  lantern(X, to);
  take(from, "lantern");
  pose(X, from, "stand", dir);
  await wait(X, 500);
  // he swings it round in front of him
  glide(to, "lantern");
  pose(X, to, "swing", dir);
  await wait(X, 250);
  if (X.W.wind) to.items.lantern.el.style.transition = "";
  pose(X, to, "run", dir);
  await wait(X, 500);
}
async function rested(X, a, dir) {
  pose(X, a, "knees", dir);
  await wait(X, 600);
  for (let i = 0; i < 2; i++) { pose(X, a, "wave", dir); await wait(X, 350); pose(X, a, "wave2", dir); await wait(X, 350); }
  if (X.W.hot) {
    // the hat off into the other hand, a flask over the bare head
    pose(X, a, "pour", dir);
    give(X, a, "hat", { hand: "b" });
    give(X, a, "flask", { hand: "f" });
    await wait(X, 500);
    give(X, a, "water", { at: [CX, PEOPLE[a.kind].top - 1] });
    X.run.fx(a.items.water.el, [{ transform: "translateY(-1px)" }, { transform: "translateY(4px)" }], { duration: 400, iterations: Infinity });
    await wait(X, 2200);
    take(a, "water");
    take(a, "flask");
    take(a, "hat");
  }
  pose(X, a, "knees", dir);
}
// The relay, on the mountain's path or along the bottom of the screen.
async function relay(X, d) {
  const three = !d || d.data.cols >= 130;
  let start, down, meet1, rest, meet2, end;
  if (d) {
    const M = mountain(X, d);
    d.data.pile = 0; d.data.fire = -1;
    setDecor(d, "stone", false);
    start = M.pt(0.54, 1);
    // the first hand-over high up, so that the next ones pass well below her
    down = M.path(7, 6);
    meet1 = M.pt(0.4, 0.58);
    rest = M.path(4, 1);
    meet2 = M.pt(three ? 0.46 : 0.5, 0);
    end = M.pt(0.04, 0);
  } else {
    const w = innerWidth, p = (x) => ({ x: Math.round(x), y: X.y, k: 1 });
    start = p(24); down = []; meet1 = p(w * 0.42); rest = []; meet2 = p(w * (three ? 0.68 : 0.42)); end = p(w - 24);
  }
  const speed = d ? 80 : Math.max(70, innerWidth / 12), dir1 = d ? -1 : 1, dir2 = d ? -1 : 1;
  const girl = onPath(X, "girl", start, d ? -1 : 1, { pose: "run" });
  lantern(X, girl);
  const boy = onPath(X, "boy", meet2, -dir2, { pose: "open" });
  let holder = girl;
  const resting = [];
  const rest_ = (a, dir) => { const p = rested(X, a, dir); p.catch(() => {}); resting.push(p); };
  const man = three ? onPath(X, "man", meet1, -dir1, { pose: "open" }) : null;
  // each one waiting fades in once the runner above has gone by
  await Promise.all([girl, man ? null : boy].filter(Boolean).map((a) => show(X, a)));
  if (man) {
    await go(X, girl, down.slice(0, -1), speed, "wrun");
    await show(X, man, 500);
    await go(X, girl, down.slice(-1), speed, "wrun");
    await pass(X, girl, man, meet1, dir1, speed);
    holder = man;
    rest_(girl, dir1);
    pose(X, man, "run", dir1);
    await Promise.all([show(X, boy), go(X, man, rest, speed, "wrun")]);
  }
  await pass(X, holder, boy, meet2, dir2, speed);
  rest_(holder, dir2);
  await wait(X, 500);
  // the boy walks the last part, his eyes on the flame
  pose(X, boy, "gaze", dir2);
  await go(X, boy, [end], d ? 30 : Math.max(36, innerWidth / 20), "wgaze", dir2);
  pose(X, boy, "gaze", dir2);
  await wait(X, 800);
  await Promise.all(resting);
  await $(hide(X, boy, 700));
}

// ---- the tower
const towerX = (X, d) => { const b = boxOf(d); return (b ? b.x : X.card.r - 110) + 36; }; // the arch's middle
const towerF = (X, d, f, ms = 500) => setDecorFade(X, d, "f", f, ms);

async function windowScene(X, d) {
  await towerF(X, d, 3);
  setDecor(d, "cat", 2);
  await wait(X, 2500);
  await towerF(X, d, 4);
  await wait(X, 1800);
  await towerF(X, d, 5);
  await wait(X, 2000);
  await towerF(X, d, 4);
  await wait(X, 800);
  await towerF(X, d, 6);
  await wait(X, 1100);
  await towerF(X, d, 4);
  await wait(X, 600);
  await towerF(X, d, 3);
  await wait(X, 2000);
}

async function leaveScene(X, d) {
  const x = towerX(X, d), y = X.y;
  await towerF(X, d, 0);
  const girl = person(X, "girl", x - 76, y, 1);
  await $(show(X, girl));
  await wait(X, 800);
  const keeper = person(X, "keeper", x, y, -1, { pose: "two" });
  give(X, keeper, "keys", { at: [CX - 2, 17] });
  lantern(X, keeper);
  await $(show(X, keeper, 1000));
  await go(X, keeper, [{ x: x - 44, y }], 26, "wtwo");
  pose(X, keeper, "two", -1);
  await wait(X, 500);
  // both her hands and both the girl's on it
  pose(X, girl, "two", 1);
  await wait(X, 1400);
  lantern(X, girl);
  keeper.items.lantern.el.style.opacity = "0";
  await wait(X, 1200);
  take(keeper, "lantern");
  pose(X, keeper, "stand", -1);
  girl.items.lantern.dx = -3;
  pose(X, girl, "two", 1);
  await wait(X, 1800);
  girl.items.lantern.dx = 0;
  pose(X, girl, "carry", -1);
  await wait(X, 600);
  await go(X, girl, [{ x: X.card.l + 20, y }], 34, "wcarry");
  await $(hide(X, girl));
  await wait(X, 2000);
  await go(X, keeper, [{ x, y }], 26, "walk");
  await $(hide(X, keeper, 900));
}

async function towerScene(X, d) {
  const x = towerX(X, d), y = X.y, room = x - X.card.l;
  await towerF(X, d, 0);
  const shep = person(X, "shepherd", x - 56, y, 1, { pose: "shold" });
  give(X, shep, "staff", { hand: "b" });
  give(X, shep, "loaf", { hand: "f", dx: -2 });
  const below = [["girl", x - 98], ["man", x - 132]].filter((_, i) => room > 112 + i * 34).map(([k, bx]) => person(X, k, bx, y, 1));
  const boy = person(X, "boy", Math.min(X.card.r - 14, x + 58), y, -1, { pose: "back" });
  lantern(X, boy, { hand: "b" });
  await Promise.all([shep, ...below].map((a) => show(X, a)));
  await $(show(X, boy));
  await go(X, boy, [{ x: x - 20, y }], 36, "wback");
  pose(X, boy, "back", -1);
  await wait(X, 1500);
  // the loaf broken in two, half given: never more than the two halves
  take(shep, "loaf");
  give(X, shep, "loaf", { key: "half", f: 1, hand: "f", dx: -6 });
  give(X, shep, "loaf", { key: "other", f: 1, hand: "f", dx: 1 });
  await wait(X, 1800);
  take(shep, "other");
  give(X, boy, "loaf", { key: "other", f: 1, hand: "f" });
  await wait(X, 1200);
  slide(shep, "half", -1);
  for (let i = 0; i < 2; i++) {
    pose(X, boy, "eatb", -1); pose(X, shep, "seat", 1);
    await wait(X, 800);
    pose(X, boy, "back", -1); pose(X, shep, "shold", 1);
    await wait(X, 600);
  }
  // in at the arch, up the stairs, to the high window
  await go(X, boy, [{ x, y }], 26, "wback");
  await $(hide(X, boy, 900));
  await towerF(X, d, 1);
  await wait(X, 1300);
  await towerF(X, d, 2);
  await wait(X, 1300);
  await towerF(X, d, 3);
  await wait(X, 400);
  pose(X, shep, "breadup", 1);
  below.forEach((a) => pose(X, a, "up", 1));
  await wait(X, 4000);
}

// ---- the fire
async function fireScene(X, d) {
  const b = boxOf(d), fx = (b ? b.x + b.w / 2 : X.card.l + X.card.width / 2), y = X.y;
  await setDecorFade(X, d, "f", 0);
  const boy = person(X, "boy", Math.max(X.card.l + 16, fx - 110), y, 1, { pose: "carry" });
  lantern(X, boy);
  await $(show(X, boy));
  await go(X, boy, [{ x: Math.max(X.card.l + 16, fx - 60), y }], 34, "wcarry");
  // the lantern held out, its little door open, the stick in and out again burning
  glide(boy, "lantern");
  boy.items.lantern.hand = "b";
  pose(X, boy, "light", 1);
  await wait(X, 800);
  frameItem(boy, "lantern", 1);
  give(X, boy, "taper", { hand: "f", dx: -6 });
  await wait(X, 1100);
  glide(boy, "taper");
  slide(boy, "taper", 0);
  await wait(X, 1400);
  frameItem(boy, "taper", 1);
  await wait(X, 1100);
  slide(boy, "taper", -5);
  await wait(X, 1000);
  frameItem(boy, "lantern", X.W.cape ? capeF(X, boy) : 0);
  slide(boy, "taper", 0);
  await go(X, boy, [{ x: fx - 46, y }], 22, "wback", 1);
  boy.items.taper.el.style.transition = ""; // the stick stays in the hand as he kneels
  pose(X, boy, "kindle", 1);
  await wait(X, 1800);
  await setDecorFade(X, d, "f", 1);
  await wait(X, 900);
  await setDecorFade(X, d, "f", 2);
  await wait(X, 900);
  take(boy, "taper");
  boy.items.lantern.hand = "f";
  if (X.W.wind) boy.items.lantern.el.style.transition = ""; // the arm round it comes with it
  pose(X, boy, "carry", 1);
  await setDecorFade(X, d, "f", 3);
  await wait(X, 800);
  await setDecorFade(X, d, "f", 4);
  pose(X, boy, "face", 1);
  for (let i = 0; i < 5; i++) { await wait(X, 800); steam(X, fx, y - 40); }
  await $(hide(X, boy, 700));
}

// ---- the sardana
// Places round the fire as [across, depth] (px from the fire's middle; depth 1
// front, -1 back), in the order they go round: a horseshoe open to the front.
// Nobody stands before or behind the fire, and nobody behind another; the two at
// the opening hold their free hand out at the shoulder.
const SIX = [[80, 1], [122, -0.1], [44, -1], [-44, -1], [-122, -0.1], [-80, 1]];
// the seventh, the shepherd's, is the second: at the front on the right
const SEVEN = [[72, 1], [110, 0.4], [146, -0.4], [40, -1], [-44, -1], [-122, -0.1], [-80, 1]];
// a narrow card: a half ring behind the fire, the shepherd at its right end
const HALF = [[-92, 0], [-44, -1], [44, -1], [70, 0]], JOINS = [102, 0];
const SHOULDER = 30;
// a place on this card: what lies outside the fire's middle is drawn in to fit
function ringAt(R, [x, z]) {
  const wide = Math.abs(x), k = wide > 44 ? 44 + (wide - 44) * R.fit : wide;
  return { x: R.cx + Math.sign(x) * Math.max(40, k * (R.close || 1)), y: R.y - (1 - z) * R.ry, z };
}
function dancer(X, i, p) {
  const sp = X.A["d" + i], a = X.C.actor(sp, i === 6 ? "shepherd" : "dancer");
  X.C.place(a, p.x, p.y, 1);
  a.x = p.x; a.y = p.y; a.i = i; a.links = [];
  a.el.style.opacity = "0";
  X.C.pose(a, 0, 1);
  return a;
}
const SLEEVE = (X, i) => FC_PAL[X.W.cape ? CAPES[i] : DANCERS[i].c];
// The arm of a towards b, to their joined hands half way: a line at the shoulders, a hand at its end.
function armTo(X, a, b) {
  const el = document.createElement("div"), hand = document.createElement("div");
  el.dataset.fc = "arm";
  el.style.cssText = `position:absolute;left:${a.w / 2}px;top:${a.h - 2 - SHOULDER}px;width:100px;height:5px;margin-top:-2.5px;background:linear-gradient(90deg,${SLEEVE(X, a.i)} 60%,${FC_PAL.s} 60%);box-shadow:0 0 0 1px ${FC_PAL.o};transform-origin:0 50%`;
  hand.dataset.fc = "hand";
  hand.style.cssText = `position:absolute;left:${a.w / 2 - 3}px;top:${a.h - 2 - SHOULDER - 3}px;width:6px;height:6px;background:${FC_PAL.s};box-shadow:0 0 0 1px ${FC_PAL.o}`;
  a.el.insertBefore(el, a.el.firstChild);
  a.el.appendChild(hand);
  const l = { el, hand, a, b };
  a.links.push(l);
  return l;
}
// Where an arm of a reaches to, with a at `pos`: the partner, or a point beside a (a free hand).
const reachOf = (b, pos, next) => (b.off ? { x: pos.x + b.off, y: pos.y } : (next && next.get(b)) || b);
const armKf = (from, to, near) => {
  const dx = (to.x - from.x) / 2, dy = (to.y - from.y) / 2, len = Math.hypot(dx, dy);
  let ang = Math.atan2(dy, dx);
  if (near != null) ang -= 2 * Math.PI * Math.round((ang - near) / (2 * Math.PI));
  return [{ transform: `rotate(${ang}rad) scaleX(${len / 100})` }, { transform: `translate(${dx}px,${dy}px)` }, ang];
};
function setArm(l) {
  const [line_, hand] = armKf(l.a, reachOf(l.b, l.a));
  l.el.style.transform = line_.transform;
  l.hand.style.transform = hand.transform;
}
function openHand(X, a, off) { setArm(armTo(X, a, { off })); }
const closeHand = (a) => { a.links.filter((l) => l.b.off).forEach((l) => { l.el.remove(); l.hand.remove(); }); a.links = a.links.filter((l) => !l.b.off); };
function join(X, a, b) { const l = [armTo(X, a, b), armTo(X, b, a)]; l.forEach(setArm); return l; }
const unjoin = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) { p.links.filter((l) => l.b === q).forEach((l) => { l.el.remove(); l.hand.remove(); }); p.links = p.links.filter((l) => l.b !== q); } };
const depth = (a, z) => { a.el.style.zIndex = String(20 + Math.round(z * 9)); };
// Everybody to where `at(a)` says, their arms with them.
async function move(X, D, at, ms) {
  const next = new Map(D.map((a) => [a, at(a)])), all = [];
  for (const a of D) {
    const p = next.get(a);
    all.push(X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, p.x, p.y)], ms));
    for (const l of a.links) {
      // followed step by step, so that the arm and its hand stay together as partners pass
      const mate = next.get(l.b), line = [], hand = [];
      let was;
      for (let i = 0; i <= 8; i++) {
        const mid = (u, v) => ({ x: u.x + ((v.x - u.x) * i) / 8, y: u.y + ((v.y - u.y) * i) / 8 });
        const me = mid(a, p), [f, h, ang] = armKf(me, l.b.off ? reachOf(l.b, me) : mid(l.b, mate || l.b), was);
        was = ang;
        line.push(f);
        hand.push(h);
      }
      all.push(X.C.move(l.el, line, ms), X.C.move(l.hand, hand, ms));
    }
  }
  const ok = await Promise.all(all);
  if (ok.some((v) => !v)) throw STOP;
  for (const a of D) { const p = next.get(a); a.x = p.x; a.y = p.y; }
}
async function sardana(X, d) {
  const { W, C } = X, b = boxOf(d), y = X.y, cx = Math.round(b ? b.x + b.w / 2 : X.card.l + X.card.width / 2);
  // the fire burns down before anybody comes to it
  const low = W.knee ? 7 : 9;
  if (d.data.f !== low) {
    await fadeFrame(X.run, d, low, 1600, "f");
    if (C.halted || X.run.dead) throw STOP;
    await wait(X, 600);
  }
  const half = X.card.width < 260, outer = half ? JOINS[0] : SEVEN[2][0];
  const R = { cx, y, ry: 6, fit: Math.min(1, (X.card.width / 2 - 12 - 44) / (outer - 44)), close: W.storm ? 0.75 : 1 };
  // the flames drawn again over the dancers behind the fire
  const F = X.S[d.data.sheet], flame = C.actor(F, "flames");
  C.place(flame, cx, y + 2, 1);
  C.pose(flame, { from: low, n: 2, ms: 1200 }, 1);
  depth(flame, 0);
  flame.el.style.opacity = "0";
  // at: the place each one stands in
  const D = (half ? HALF : SIX).map((spot, i) => { const p = ringAt(R, spot), a = dancer(X, i, p); a.at = i; depth(a, p.z); return a; });
  if (W.storm) {
    D.forEach((a) => C.pose(a, 3, 1));
  } else {
    D.forEach((a, i) => { if (i + 1 < D.length) join(X, a, D[i + 1]); });
  }
  // the two at the opening: their free hands held out towards each other
  const opening = () => {
    D.forEach(closeHand);
    openHand(X, D.find((a) => a.at === 0), -30);
    openHand(X, D.find((a) => a.at === D.length - 1), 30);
  };
  if (!W.storm && !half) opening();
  await Promise.all([...D.map((a) => show(X, a, 900)), show(X, flame, 900)]);
  const smoke = () => steam(X, cx, y - 40);
  if (W.storm) { for (let i = 0; i < 10; i++) { await wait(X, 1000); smoke(); } } else {
    // small steps, two to one side, two to the other, all together
    let shift = 0;
    for (const s of [6, 12, 6, 0, -6, -12, -6, 0, 6, 12, 6, 0]) {
      D.forEach((a) => C.pose(a, s > shift ? 2 : 1, 1));
      const by = s - shift;
      await move(X, D, (a) => ({ x: a.x + by, y: a.y }), 420);
      shift = s;
      D.forEach((a) => C.pose(a, 0, 1));
      await wait(X, 120);
    }
    smoke();
    // the ring turns slowly round (a half ring sways on)
    if (!half) {
      // each on to the next place: past the fire in well under a second
      // the one crossing the opening lets go behind, passes and takes hands ahead
      for (let n = 0; n < 4; n++) {
        const at = (i) => D.find((a) => a.at === i), over = at(SIX.length - 1), front = at(0);
        unjoin(at(SIX.length - 2), over);
        D.forEach(closeHand);
        D.forEach((a) => { a.at = (a.at + 1) % SIX.length; C.pose(a, n % 2 ? 2 : 1, 1); });
        depth(over, 1);
        await move(X, D, (a) => ringAt(R, SIX[a.at]), 900);
        D.forEach((a) => { depth(a, SIX[a.at][1]); C.pose(a, 0, 1); });
        join(X, over, front);
        opening();
        await wait(X, 250);
      }
      smoke();
    }
    // the shepherd steps up: two dancers open their hands and take him in between them
    let l, r, p;
    if (half) { l = D[D.length - 1]; r = null; p = ringAt(R, JOINS); } else {
      // the ring makes room for a seventh place, at the front on the right
      [l, r] = [0, 1].map((n) => D.find((a) => a.at === n));
      unjoin(l, r);
      D.forEach((a) => { a.at = a.at ? a.at + 1 : 0; C.pose(a, 1, 1); });
      D.forEach(closeHand);
      await move(X, D, (a) => ringAt(R, SEVEN[a.at]), 700);
      D.forEach((a) => { depth(a, SEVEN[a.at][1]); C.pose(a, 0, 1); });
      p = ringAt(R, SEVEN[1]);
    }
    p.x = Math.min(p.x, X.card.r - 20);
    const out_ = { x: Math.max(X.card.l + 12, Math.min(X.card.r - 12, p.x + 40)), y: p.y };
    const s = dancer(X, 6, out_);
    depth(s, p.z);
    await $(show(X, s));
    await wait(X, 500);
    D.forEach((a) => { if (a === l || a === r) C.pose(a, 0, 1); });
    for (let i = 0; i < 6; i++) { C.pose(s, 1 + (i % 2), 1); await move(X, [s], () => ({ x: out_.x + ((p.x - out_.x) * (i + 1)) / 6, y: p.y }), 250); }
    C.pose(s, 0, 1);
    join(X, l, s);
    if (r) join(X, s, r);
    D.push(s);
    s.at = half ? D.length - 1 : 1;
    if (!half) opening();
    shift = 0;
    for (const v of [6, 12, 6, 0, -6, -12, -6, 0]) {
      D.forEach((a) => C.pose(a, v > shift ? 2 : 1, 1));
      const by = v - shift;
      await move(X, D, (a) => ({ x: a.x + by, y: a.y }), 420);
      shift = v;
      D.forEach((a) => C.pose(a, 0, 1));
      await wait(X, 120);
    }
    smoke();
    await wait(X, 1200);
  }
  await Promise.all([...D.map((a) => hide(X, a, 700)), hide(X, flame, 700)]);
}
// No card for the fire: three dancers go hand in hand along the bottom of the screen.
async function threeGo(X) {
  const y = X.y, D = [0, 1, 2].map((i) => dancer(X, i, { x: 24 + i * 34, y }));
  join(X, D[0], D[1]);
  join(X, D[1], D[2]);
  await Promise.all(D.map((a) => show(X, a)));
  const dist = innerWidth - 140, n = Math.ceil(dist / 24), ms = Math.min(700, 40000 / n);
  for (let i = 0; i < n; i++) {
    D.forEach((a) => X.C.pose(a, X.W.storm ? 0 : 1 + (i % 2), 1));
    await move(X, D, (a) => ({ x: a.x + dist / n, y }), ms);
  }
  await Promise.all(D.map((a) => hide(X, a)));
}

// ---- the 24th
async function herbs(X, d) {
  const b = boxOf(d), x0 = b ? b.x : X.card.l + 20, w = b ? b.w : 200, y = X.y;
  await setDecorFade(X, d, "n", 0);
  await setDecorFade(X, d, "picked", 0);
  const grass = x0 + w - 96;
  const girl = person(X, "girl", grass - 12, y, 1), boy = person(X, "boy", x0 + 56, y, -1);
  await Promise.all([show(X, girl), show(X, boy)]);
  await wait(X, 800);
  const picking = (async () => {
    for (let n = 1; n <= 3; n++) {
      pose(X, girl, "low", 1);
      await wait(X, 700);
      give(X, girl, "bunch", { f: n - 1, hand: "f" });
      await setDecorFade(X, d, "n", n);
      await wait(X, 300);
      pose(X, girl, "carry", 1);
      await wait(X, 700);
      if (n < 3) await go(X, girl, [{ x: girl.x + 16, y }], 30, "wcarry", 1);
    }
    return true;
  })();
  const leaf = (async () => {
    await go(X, boy, [{ x: x0 + 46, y }], 24, "walk", -1);
    pose(X, boy, "high", -1);
    await wait(X, 1100);
    give(X, boy, "leaf", { hand: "f" });
    await setDecorFade(X, d, "picked", 1);
    await wait(X, 600);
    pose(X, boy, "carry", -1);
    return true;
  })();
  await Promise.all([picking, leaf]);
  await go(X, boy, [{ x: girl.x - 46, y }], 40, "wcarry", 1);
  pose(X, boy, "carry", 1);
  pose(X, girl, "carry", -1);
  await wait(X, 1200);
  // the leaf into the bunch; she ties it, he holds the thread's end with a finger
  frameItem(girl, "bunch", 3);
  take(boy, "leaf");
  await wait(X, 900);
  pose(X, girl, "two", -1);
  pose(X, boy, "carry", 1);
  give(X, boy, "thread", { hand: "f", dx: 2, dy: 1 });
  await wait(X, 1800);
  frameItem(girl, "bunch", 4);
  for (let i = 0; i < 3; i++) { pose(X, girl, "open", -1); await wait(X, 400); pose(X, girl, "two", -1); await wait(X, 500); }
  take(boy, "thread");
  pose(X, girl, "face", -1);
  await wait(X, 2500);
  await Promise.all([hide(X, girl), hide(X, boy)]);
}

async function gifts(X, d) {
  const b = boxOf(d), dx = (b ? b.x : X.card.r - 72) + 26, y = X.y;
  await setDecorFade(X, d, "f", 0);
  const boy = person(X, "boy", dx - 92, y, 1, { pose: "back" });
  give(X, boy, "basket", { hand: "b" });
  const oldw = person(X, "oldw", Math.max(X.card.l + 16, dx - 24), y, -1);
  await $(show(X, boy));
  await wait(X, 700);
  await $(show(X, oldw));
  await go(X, oldw, [{ x: boy.x + 34, y }], 26, "walk", -1);
  pose(X, oldw, "stand", -1);
  pose(X, boy, "back", 1);
  give(X, boy, "bunch", { f: 4, hand: "f" });
  await wait(X, 1100);
  pose(X, oldw, "carry", -1);
  give(X, oldw, "bunch", { f: 4, hand: "f" });
  await wait(X, 1000);
  take(boy, "bunch");
  pose(X, boy, "stickb", 1);
  await wait(X, 600);
  pose(X, oldw, "nose", -1);
  await wait(X, 2000);
  pose(X, oldw, "carry", 1);
  await wait(X, 500);
  await go(X, oldw, [{ x: dx - 14, y }], 24, "wcarry", 1);
  pose(X, oldw, "high", 1);
  await wait(X, 1300);
  await setDecorFade(X, d, "f", 1);
  take(oldw, "bunch");
  await wait(X, 600);
  pose(X, oldw, "stand", 1);
  await wait(X, 2200);
  await Promise.all([hide(X, oldw), hide(X, boy)]);
}

// ---- one sequence
const NEED = { window: [200, 140], leave: [200, 140], tower: [200, 140], climb: [260, 130], upward: [260, 130], summit: [260, 130], relay: [200, 130], fire: [200, 70], sardana: [200, 70], herbs: [200, 70], gifts: [200, 90] };
const KIND = { window: "tower", leave: "tower", tower: "tower", climb: "hill", upward: "hill", summit: "hill", relay: "hill", fire: "fire", sardana: "fire", herbs: "herbs", gifts: "door" };
const BOTTOM_DANCE = ["summit", "fire", "sardana", "window"];
async function flama(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "fcDate"), scene = sceneNow(ctx, D.st), W = weatherOf(ctx);
  const S = sprites(), A = PEOPLE_ART[wkey(W)]();
  // one card for a scene, for the window
  const kept = run.fcCards || (run.fcCards = {}), all = DECOR.forPass(run.owner);
  const kind = KIND[scene], standing = run.fc && run.fc[kind] && !run.fc[kind].dead ? run.fc[kind].cardEl : kept[kind];
  let card = standing && all.find((c) => c.el === standing);
  if (!card) { card = cardFor(run, ...NEED[scene]); if (card) kept[kind] = card.el; }
  const fire_ = scene === "fire" || scene === "sardana";
  let d = null;
  if (card) {
    if (MOUNTAIN.includes(scene)) d = hill(run, card, W);
    else if (fire_) d = fire(run, card, W, scene === "fire" ? 0 : W.knee ? 7 : 9);
    else if (scene === "herbs") d = herbBed(run, card, W);
    else if (scene === "gifts") d = door(run, card);
    else d = tower(run, card, W, scene === "window" ? 3 : 0, scene === "window");
  }
  if (scene === "fire") diaryMark(D, "fired");
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 6;
  const legs = card ? [cardLeg(card, -1, 14)] : null;
  return castPass(run, { legs }, async (C) => {
    const X = { run, ctx, C, W, S, A, card, y };
    await wait(X, 500);
    if (!card) {
      const night = ctx.phase === "night" || (ctx.phase === "dusk" && fire_);
      if (night && BOTTOM_DANCE.includes(scene)) await threeGo(X);
      else await relay(X, null);
      return true;
    }
    const play = { climb, upward, summit, relay, window: windowScene, leave: leaveScene, tower: towerScene, fire: fireScene, sardana, herbs, gifts }[scene];
    await play(X, d);
    // whoever is still there fades, never cut
    await Promise.all(C.actors.map((a) => { const o = +a.el.style.opacity; return o > 0 ? C.move(a.el, [{ opacity: o }, { opacity: 0 }], 700) : true; }));
    return true;
  });
}

defineSeason({
  id: "flamme-du-canigou-fr",
  name: "Flama del Canigó",
  since: "0.3.4",
  version: 2,
  aka: ["Flamme du Canigou", "Focs de Sant Joan", "Feux de la Saint-Jean"],
  cultures: ["france"],
  date: DATE.fixed(6, 23, 6, 24),
  region: ["Occitanie"],
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play: flama,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "morning" },
    actor: { name: "a runner", select: '[data-sf-actor="girl"]' },
    decor: { name: "the mountain", id: "fc-mountain", min: 1 },
  },
  internals: { ART, TABLE, PEOPLE, FRAMES, FI, DANCERS, CAPES, PATH, SIX, SEVEN, HALF, JOINS, LANTERN, sceneOf, sceneNow, weatherOf, handAt, personFrame, ringAt, sprites },
});
} // end of the show's own code
}
