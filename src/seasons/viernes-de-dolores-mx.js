// viernes-de-dolores-mx: Viernes de Dolores in Mexico, the Friday before Palm Sunday (a quiet home altar to Our Lady of Sorrows on three white steps: a small framed image, sprouted wheat, bitter oranges with little flags, candles and four jars of coloured water that a girl serves to those who come to see it)
//
// The scenes (planOf decides from the time of day and what the date has
// seen): "sill" (the window before light, the wheat pots, a cat; at dawn
// the girl waters them), "build" (the altar grows step by step), "flags"
// (the girl sticks little flags into an orange), "visit" (the neighbour, an
// old man, a mother and child are handed a glass), "still" (grandmother on
// her chair, the girl at her feet), "candles" (lit at dusk, grandmother
// asleep at night). The image is a plain dark shape without a face. No
// umbrellas: nobody here carries one. Without a card wide enough the four
// jars stand on the bottom edge and a passer-by is handed a glass.

// ---- art
const VD_PAL = {
  ...PAL,
  s: "#b5805a", z: "#6d442f", m: "#8a5040", k: "#2a1b14",
  H: "#2b1e1a", G: "#a9a6a8", D: "#4a3a55", V: "#6c5879", Q: "#8a726c", B: "#4d7399", b: "#6c93b8",
  N: "#7d2f49", n: "#a04763", T: "#54705f", t: "#6f8d7a", C: "#dcd5c3", c: "#bdb49f", R: "#6b5340", r: "#3a2c22",
  M: "#3f7d77", E: "#5e9a92", O: "#b23a36", o: "#33231f", P: "#e2c16a", K: "#d4484e", I: "#e58a92", i: "#d9b8f5", e: "#a873dc", p: "#8a6a38",
  // things
  w: "#f5f2ea", x: "#d3cdc0", u: "#6f4492", v: "#533072", y: "#e6b93a", F: "#6a4526", f: "#c8d2de", d: "#231d38",
  g: "#3f9b3f", h: "#7cd254", j: "#c06a3a", J: "#8e4a28", a: "#f39a2a", A: "#c8701a", L: "#d8eaf2", l: "#9dbacb",
  1: "#eceee2", 2: "#74bd55", 3: "#f29234", 4: "#c52f3c", 5: "#8a8f98", 6: "#b9bec6", 7: "#ffd766", 8: "#fff3c0", 9: "#7a5a3a", q: "#a87f52",
};

// a figure's measures: W × H art px, cx its middle, head and body
const FIGS = {
  gran: { W: 34, H: 27, k: 1, top: 1, torso: 10, hip: 18, hem: 23, hw: 4, hair: "G", dress: "D", sleeve: "V", bun: true, shawl: "Q", down: { sit: 3, crouch: 2 } },
  girl: { W: 28, H: 22, k: 0.75, top: 1, torso: 9, hip: 14, hem: 17, hw: 3, hair: "H", dress: "B", sleeve: "b", plait: true, down: { sit: 5, cnt0: 5, cnt1: 5, cnt2: 5, crouch: 3, tsit: 2, tlift: 2, tpush: 2 } },
  neighbour: { W: 30, H: 27, k: 1, top: 1, torso: 10, hip: 18, hem: 23, hw: 4, hair: "H", dress: "N", sleeve: "n", long: true },
  oldman: { W: 30, H: 27, k: 1, top: 1, torso: 10, hip: 18, hem: 18, hw: 4, hair: "G", dress: "C", sleeve: "c", legs: "R", man: true, head: "old" },
  mother: { W: 30, H: 27, k: 1, top: 1, torso: 10, hip: 18, hem: 22, hw: 4, hair: "H", dress: "M", sleeve: "E", bun: true },
  child: { W: 22, H: 19, k: 0.65, top: 0, torso: 8, hip: 13, hem: 13, hw: 3, hair: "H", dress: "O", sleeve: "K", legs: "B", man: true },
};
// hands from the shoulder, [front x, y, back x, y], for a grown-up (a figure's
// k scales them); then the front elbow when the arm is bent out, and how far
// forward the back arm starts
const POSES = {
  walk0: [5, 7, -5, 7], walk1: [2, 8, -2, 8], walk2: [1, 7, -1, 7], walk3: [2, 8, -2, 8],
  stand: [3, 8, -4, 8], fold: [4, 5, 2, 5], carry: [10, 4, 5, 5], carry1: [10, 4, 5, 5], carry2: [10, 4, 5, 5],
  reach: [10, 2, -4, 8], high: [10, -5, 8, -3], high1: [10, -5, 5, 5], top: [10, -13, 7, -11], low: [9, 7, 6, 7], drink: [4, -2, -4, 8, [8, 3]], cheek: [12, 1, -4, 8],
  fanA: [6, -6, -4, 8], fanB: [7, -2, -4, 8], browA: [-2, -9, -4, 8, [8, -7]], browB: [1, -9, -4, 8, [9, -7]], crouch: [5, 6, 3, 6], sit: [6, 6, 3, 6],
  lookup: [4, 5, 2, 5], one: [10, 6, -4, 8], shakeA: [12, -3, 4, -3], shakeB: [12, -2, 4, -2], grab: [9, -6, -4, 8],
  // the frame in both hands, one under it and one at its side; the snips at a wick
  both: [13, -5, 5, -9, null, 4], trim: [11, -10, -4, 8],
  // over a jar, into it, its lid, its lid laid down (the back hand keeps the ladle)
  over: [13, -11, -4, 8], dip: [13, -7, -4, 8], lid: [13, -6, 4, 4], lidlow: [13, 9, 4, 4],
  // at the table on her stool: the bundle in the back hand, a flag over the orange, a flag pushed in
  tsit: [5, 5, 2, 5], tlift: [14, -9, 2, 5], tpush: [14, -6, 2, 5],
  // on the floor: a finger from flag to flag
  cnt0: [7, -7, 6, 4], cnt1: [11, -8, 6, 4], cnt2: [15, -7, 6, 4],
};
const PN = Object.keys(POSES);
const PI = Object.fromEntries(PN.map((k, i) => [k, i]));
const HEAD = {
  8: ["..HHHH..", ".HHHHHH.", "HHHHHHHH", "HHsssss.", "HHsksks.", "HHsssss.", "HHssmms.", ".Hsssss."],
  // the old man: short hair, the forehead, the ear and the neck free, a moustache
  old: ["..HHHH..", ".HHHHHH.", ".HHssss.", ".Hsksks.", ".szssss.", "..ssHHH.", "..ssmms.", "...ssss."],
  6: [".HHHH.", "HHHHHH", "HHsss.", "Hsksk.", "Hssss.", "Hssms.", ".ssss."],
};
// the two hands of figure c in pose p, art px on its grid
function handsOf(c, p) {
  const o = POSES[p], sit = (c.down && c.down[p]) || 0, cx = c.W >> 1, sy = c.torso + 1 + sit;
  const at = (dx, dy) => [cx + Math.round(dx * c.k), sy + Math.round(dy * c.k)];
  return { f: at(o[0] + (o[0] > 0 ? 1 : 0), o[1]), b: at(o[2], o[3]) };
}
// down: the rows the body is lowered by (sitting on a chair, on the floor, half way)
function figure(c, p, o = {}) {
  const down = (c.down && c.down[p]) || 0, seated = down > 0;
  const g = grid(c.W, c.H), [P, Hl] = pen(g), cx = c.W >> 1, D = c.dress, T = c.torso + down, hip = c.hip + down;
  const hw = c.hw, ground = c.H - 1, bw = c.k < 0.6 ? 2 : c.k < 0.9 ? 3 : 4;
  const head = [...HEAD[c.head || hw * 2]];
  const n = head.length, eye = head.findIndex((r) => r.includes("k"));
  if (p === "lookup") { const e = head[eye]; head[eye] = head[eye - 1]; head[eye - 1] = e.replace(/^HH(?=s)/, "HH"); }
  if (o.shut) head[eye] = hw === 4 ? "HHzzszz." : "Hzszz.";
  const hx = cx - hw + (p === "drink" || p === "lookup" ? -1 : p === "cheek" ? 1 : 0) + (o.shut ? 2 : 0), hy = c.top + down + (o.shut ? 2 : 0);
  const h = handsOf(c, p);
  const arm = (sx, sy, [ex, ey], elbow) => {
    const mx = elbow ? cx + Math.round(elbow[0] * c.k) : Math.round((sx + ex) / 2), my = elbow ? sy + Math.round(elbow[1] * c.k) : Math.round((sy + ey) / 2) + (Math.abs(ex - sx) + Math.abs(ey - sy) > 4 ? 1 : 0);
    for (const d of [0, 1]) { line(g, sx + d, sy, mx + d, my, c.sleeve); line(g, mx + d, my, ex + d, ey, c.sleeve); }
    const s = c.k < 0.6 ? 1 : 2;
    for (let y = 0; y < 2; y++) Hl(ex, ex + s - 1, ey + y, "s");
  };
  const behind = POSES[p][2] <= 0;
  if (behind) arm(cx - bw + 1, T + 1, h.b);
  // legs and feet
  const walk = p.startsWith("walk") ? +p[4] : p === "carry1" ? 0 : p === "carry2" ? 2 : -1;
  const leg = c.legs || "s", skirt = !c.man;
  const feet = walk === 0 ? [-bw, bw - 1] : walk === 2 ? [-bw + 1, bw - 2] : walk === 1 || walk === 3 ? [-1, 0] : [-bw + 1, 1];
  const hem = c.hem + down;
  if (seated) {
    const seat = hip, knee = cx + Math.round(7 * c.k);
    for (let y = seat - 1; y <= seat + 1; y++) Hl(cx - 2, knee + 1, Math.min(y, ground - 1), skirt ? D : leg);
    for (let y = seat + 1; y < ground; y++) Hl(knee - 1, knee, y, leg);
    Hl(knee - 1, knee + 2, ground, "r");
  } else {
    feet.forEach((fx, i) => {
      for (let y = Math.min(hem, ground - 1); y < ground; y++) {
        const t = (y - hem) / Math.max(1, ground - hem), x = cx + Math.round((i ? 0 : -1) + (fx - (i ? 0 : -1)) * t);
        Hl(x, x + (c.k < 0.6 ? 0 : 1), y, leg);
      }
      Hl(cx + fx, cx + fx + (c.k < 0.6 ? 1 : 2), ground, "r");
    });
  }
  // body
  for (let y = T; y < hip; y++) Hl(cx - bw, cx + bw - 1, y, D);
  if (!seated) for (let y = hip; y < hem; y++) {
    if (skirt) { const s = y - hip > 1 ? 1 : 0; Hl(cx - bw - s, cx + bw - 1 + s, y, D); }
  }
  if (c.man) { Hl(cx - bw, cx + bw - 1, hip - 1, leg); }
  Hl(cx - 1, cx + 1, T - 1, "s");
  if (c.shawl) { Hl(cx - bw - 1, cx + bw, T, c.shawl); Hl(cx - bw - 1, cx + bw, T + 1, c.shawl); Hl(cx - bw, cx + 1, T + 2, c.shawl); Hl(cx - bw, cx - 1, T + 3, c.shawl); }
  // head
  head.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(hx + i, hy + j, ch === "H" ? c.hair : ch); }));
  if (c.bun) { Hl(hx - 1, hx, hy + 4, c.hair); Hl(hx - 1, hx, hy + 5, c.hair); }
  if (c.long) for (let y = hy + 4; y < hy + n + 3; y++) Hl(hx - 1, hx + (y < hy + n - 1 ? 0 : 1), y, c.hair);
  if (c.plait) { for (let y = hy + 4; y < hy + n + 5; y++) Hl(hx - 1 - (y % 2), hx - (y % 2), y, c.hair); P(hx - 1, hy + n + 5, "u"); }
  if (!behind) arm(cx - bw + 1 + (POSES[p][5] || 0), T + 1, h.b);
  // her tongue between her teeth while she sticks the flags in
  if (p === "tlift" || p === "tpush") Hl(hx + 3, hx + 4, hy + n - 1, "I");
  const onHat = o.hat && POSES[p][0] < 9 && p !== "drink";
  arm(cx + bw - 2, T + 1, onHat ? [cx + 6, T + 5] : h.f, POSES[p][4]);
  // the old man's straw hat held before his chest: crown, dark band, wide
  // brim, his back hand on it and the front one too while it is free
  if (o.hat) {
    const y = T + (p === "drink" ? 5 : 1), x = cx - 1;
    Hl(x + 2, x + 6, y - 1, "r"); Hl(x + 1, x + 7, y, "r"); Hl(x - 2, x + 10, y + 3, "r");
    Hl(x + 2, x + 6, y, "P"); Hl(x + 2, x + 6, y + 1, "P"); Hl(x + 2, x + 6, y + 2, "P"); Hl(x + 2, x + 6, y + 3, "F");
    P(x + 1, y + 1, "r"); P(x + 1, y + 2, "r"); P(x - 1, y + 4, "r");
    Hl(x, x + 9, y + 4, "P"); Hl(x, x + 9, y + 5, "p"); Hl(x - 1, x + 9, y + 6, "r");
    for (const d of [0, 1]) line(g, cx - bw, T + 2 + d, x, y + 5 + d, c.sleeve);
    Hl(x, x + 1, y + 4, "s"); Hl(x, x + 1, y + 5, "s");
    if (onHat) { Hl(x + 7, x + 8, y + 4, "s"); Hl(x + 7, x + 8, y + 5, "s"); }
  }
  finger(g, p, h);
  return out(g);
}
// the pointing finger that counts the flags
function finger(g, p, h) { if (p.startsWith("cnt")) pen(g)[0](h.f[0], h.f[1] + 2, "s"); }
// only the two hands, drawn again over what they hold
function handsFrame(c, p) {
  const g = grid(c.W, c.H), [, Hl] = pen(g), h = handsOf(c, p), s = c.k < 0.6 ? 1 : 2;
  for (const [x, y] of [h.f, h.b]) for (let j = 0; j < 2; j++) Hl(x, x + s - 1, y + j, "s");
  finger(g, p, h);
  return out(g);
}
const sheetOf = (who, o) => PN.map((p) => figure(FIGS[who], p, o));
const PEOPLE = Object.fromEntries(Object.keys(FIGS).map((who) => [who, sheetOf(who, { hat: who === "oldman" })]));
const HANDS = Object.fromEntries(Object.keys(FIGS).map((who) => [who, PN.map((p) => handsFrame(FIGS[who], p))]));
const ASLEEP = [figure(FIGS.gran, "sit", { shut: true })];

// ---- the things
const draw = (w, h, fn) => { const g = grid(w, h); fn(...pen(g), g); return out(g); };
// the three steps under a white cloth, 80 × 22 (the floor is the last row)
const STEPS = draw(80, 22, (P, H, V) => {
  const step = (x0, x1, top) => {
    for (let y = top; y < 22; y++) H(x0, x1, y, "w");
    H(x0, x1, top + 1, "x");
    for (let x = x0 + 5; x < x1; x += 11) V(x, top + 3, 21, "x");
  };
  step(11, 68, 1); step(3, 76, 8); step(0, 79, 18);
});
const CLOTH = draw(56, 14, (P, H, V) => { for (let y = 0; y < 14; y++) H(0, 55, y, "u"); for (let x = 5; x < 56; x += 9) V(x, 1, 13, "v"); H(0, 55, 0, "v"); });
// the image: a dark wooden frame, a plain dark shape under a mantle; no face
const IMAGE = draw(10, 11, (P, H) => {
  for (let y = 0; y < 11; y++) H(0, 9, y, "F");
  for (let y = 1; y < 10; y++) H(1, 8, y, "f");
  H(4, 5, 2, "d"); H(3, 6, 3, "d"); H(3, 6, 4, "d"); H(3, 6, 5, "d"); H(2, 7, 6, "d"); H(2, 7, 7, "d"); H(2, 7, 8, "d"); H(1, 8, 9, "d");
});
// a glass jar with its water at level 6…2, then the same with beads of water
function jar(c, level, beads) {
  return draw(10, 10, (P, H, V) => {
    H(3, 6, 0, "l"); H(2, 7, 1, "L");
    for (let y = 2; y < 10; y++) H(y === 2 || y === 9 ? 1 : 0, y === 2 || y === 9 ? 8 : 9, y, "L");
    for (let y = 9 - level; y < 10; y++) H(y === 9 ? 1 : 0, y === 9 ? 8 : 9, y, c);
    H(1, 8, 9 - level, c);
    V(2, 3, 7, "w");
    if (beads) for (const [x, y] of [[4, 4], [7, 6], [5, 8]]) { P(x, y, "w"); P(x, y + 1, "l"); }
  });
}
const COLOURS = ["1", "2", "3", "4"], LEVELS = [6, 5, 4, 3, 2];
const JARS = [0, 1].flatMap((b) => COLOURS.flatMap((c) => LEVELS.map((l) => jar(c, l, b))));
const jarFrame = (j, level, beads) => (beads ? 20 : 0) + j * 5 + (6 - Math.max(2, Math.min(6, level)));
const LID = [draw(8, 3, (P, H) => { H(3, 4, 0, "5"); H(1, 6, 1, "6"); H(0, 7, 2, "5"); })];
// the ladle, upright: a hook, its handle, its cup (empty, then full of each
// water, then tilted and pouring each)
const LADLE = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((f) => draw(5, 12, (P, H, V) => {
  const c = COLOURS[(f - 1) % 4];
  H(2, 4, 0, "5"); V(4, 1, 2, "5"); V(2, 1, 7, "5");
  if (f < 5) { H(0, 4, 8, f ? c : "5"); H(0, 4, 9, f ? c : "6"); H(0, 4, 10, "5"); H(1, 3, 11, "5"); if (!f) P(1, 9, "f"); }
  else { H(1, 2, 7, "5"); H(0, 3, 8, "5"); H(1, 4, 9, c); H(1, 3, 10, "5"); V(4, 8, 11, c); }
}));
// the big glass and the child's small one: empty, then with each water
const glass = (w, h, c) => draw(w, h, (P, H) => {
  for (let y = 0; y < h; y++) H(0, w - 1, y, "L");
  H(0, w - 1, 0, "l");
  if (c) for (let y = 1; y < h - 1; y++) H(0, w - 1, y, c);
  H(0, w - 1, h - 1, "l");
});
const GLASS = [glass(4, 6), ...COLOURS.map((c) => glass(4, 6, c))];
const SMALL = [glass(3, 5), glass(3, 5, "3"), glass(3, 5, "2")];
const POT = [draw(6, 9, (P, H, V) => {
  for (const [x, y] of [[0, 1], [1, 0], [2, 2], [3, 0], [4, 1], [5, 2]]) { V(x, y, 5, x % 2 ? "h" : "g"); }
  H(0, 5, 5, "j"); H(1, 4, 6, "j"); H(1, 4, 7, "j"); H(1, 4, 8, "J");
})];
// an orange with n little flags (0 to 5), each one plain colour on its own
// dark stick; the second set leans in the wind. Painted without the usual
// ring, which would close the gaps between the sticks: the fruit has its own
// outline. A flag: its colour, its stick's top, where the stick goes into the
// fruit, and the side of the stick its cloth is on. The purple ones stand low,
// before the white step, the gold and white ones above, before the purple cloth
const FLAGS = [["u", 4, 5, 4, 8, -1], ["u", 6, 5, 6, 8, 1], ["y", 2, 2, 4, 8, -1], ["y", 8, 2, 6, 8, 1], ["w", 5, 0, 5, 8, 1]], FULL = FLAGS.length;
const flagOn = (g, [c, x, y, fx, fy, side], lean = 0) => {
  const [, H] = pen(g), l = side > 0 ? x + 1 : x - 2;
  line(g, x, y, fx, fy, "r");
  // (the white one has a pale hem, for it may stand before a white wall)
  if (c === "w") for (const j of [0, 1, 2]) H(l, l + 2, y + j + lean, "l");
  for (const j of [0, 1]) H(l, l + 1, y + j + lean, c);
};
const orange = (n, lean) => draw(11, 13, (P, H, V, g) => {
  FLAGS.slice(0, n).reverse().forEach((f) => flagOn(g, f, lean));
  H(4, 6, 7, "o"); H(3, 7, 8, "o"); H(2, 8, 9, "o"); H(2, 8, 10, "o"); H(3, 7, 11, "o"); H(4, 6, 12, "o");
  H(4, 6, 8, "a"); H(3, 7, 9, "a"); H(3, 7, 10, "a"); H(4, 6, 11, "A"); P(4, 9, "7");
});
const ORANGES = [0, 1].flatMap((lean) => Array.from({ length: FULL + 1 }, (_, n) => orange(n, lean)));
// the bundle in her hand, n flags of it left
const FLAGBUNCH = Array.from({ length: FULL + 1 }, (_, n) => draw(10, 11, (P, H, V, g) => FLAGS.slice(FULL - n).forEach(([c], i) => {
  const [x, y] = [[1, 1], [5, 0], [7, 3], [3, 4], [6, 6]][FULL - n + i];
  flagOn(g, [c, x, y, 4, 10, 1]);
})));
// one flag alone, at its place on the orange
const ONEFLAG = FLAGS.map((f) => draw(11, 13, (P, H, V, g) => flagOn(g, f)));
const FLOWERS = [draw(8, 13, (P, H, V) => {
  for (const [x, y] of [[1, 2], [3, 0], [5, 1], [2, 4], [4, 3], [6, 4], [0, 5]]) { H(x, x + 1, y, "i"); H(x, x + 1, y + 1, "e"); }
  V(2, 6, 7, "h"); V(4, 5, 7, "h"); V(5, 6, 7, "h");
  H(1, 6, 7, "w"); H(1, 6, 8, "L"); H(1, 6, 9, "L"); H(1, 6, 10, "l"); H(2, 5, 11, "L"); H(2, 5, 12, "l");
})];
// a candle in its holder: unlit, lit, lit and leaning, burning too high, just trimmed
const CANDLE = [0, 1, 2, 3, 4].map((f) => draw(4, 12, (P, H, V) => {
  V(1, 6, 9, "w"); V(2, 6, 9, "w"); H(0, 3, 10, "p"); H(1, 2, 11, "p"); P(1, 5, "k");
  if (f === 1 || f === 2) { const x = f === 2 ? 0 : 1; H(x, x + 1, 4, "7"); H(x, x + 1, 3, "7"); P(x, 2, "8"); P(x + (f === 2 ? 1 : 0), 4, "a"); }
  if (f === 3) { H(0, 3, 4, "a"); H(0, 3, 3, "7"); H(1, 2, 2, "7"); H(1, 2, 1, "8"); P(2, 0, "8"); }
  if (f === 4) { H(1, 2, 4, "7"); P(1, 3, "8"); }
}));
// the snips that trim a wick: open, closed
const SNIPS = [0, 1].map((f) => draw(7, 6, (P, H, V, g) => { line(g, 0, 5, 6 - f, f ? 0 : 1, "6"); line(g, 1, 5, f ? 6 : 4, f ? 1 : 0, "5"); H(0, 1, 4, "5"); H(0, 2, 5, "5"); }));
const TAPER = [draw(8, 8, (P, H, V, g) => { line(g, 0, 7, 5, 2, "w"); H(5, 6, 1, "7"); P(6, 0, "a"); })];
const CAN = [draw(11, 8, (P, H, V, g) => { H(1, 5, 2, "5"); for (let y = 3; y < 8; y++) H(0, 6, y, "6"); H(1, 5, 0, "5"); V(1, 1, 2, "5"); line(g, 7, 5, 10, 1, "5"); })];
const DROPS = [draw(6, 11, (P, H) => { for (const [x, y] of [[2, 0], [0, 4], [3, 7]]) { H(x, x + 1, y, "v"); H(x, x + 1, y + 1, "b"); H(x, x + 1, y + 2, "b"); } })];
// a string of cut tissue sheets, purple and white, each with a lace of eight
// small holes (three, two, three) and a straight edge with its corners
// rounded; the second set stirs. The wall shows pale through the holes: dark
// ones, or one big one, would read as a face
const sheet = (P, H, x, y, c, sway = () => 0) => {
  for (let j = 0; j < 6; j++) H(x + (j === 5 ? 1 : 0) - sway(j), x + (j === 5 ? 5 : 6) - sway(j), y + j, c);
  for (const [dx, j] of [[1, 1], [3, 1], [5, 1], [2, 2], [4, 2], [1, 3], [3, 3], [5, 3]]) P(x + dx - sway(j), y + j, c === "u" ? "i" : "e");
};
const PAPER = [0, 1].map((f) => draw(76, 7, (P, H) => {
  H(2, 73, 0, "9");
  for (let i = 0; i < 9; i++) sheet(P, H, 3 + i * 8 - (i > 7 ? 1 : 0), 1, i % 2 ? "w" : "u", (j) => (f ? (j > 0) + (j > 4) : 0));
}));
// the same sheets folded in a hand, the top one seen
const FOLDED = [draw(7, 7, (P, H) => { sheet(P, H, 0, 0, "u"); H(1, 5, 6, "w"); })];
const TABLE = [draw(16, 7, (P, H, V) => { H(0, 15, 0, "q"); H(0, 15, 1, "9"); for (const x of [1, 2, 12, 13]) V(x, 2, 6, "9"); })];
const STOOL = [draw(8, 5, (P, H, V) => { H(0, 7, 0, "q"); V(1, 1, 4, "9"); V(6, 1, 4, "9"); })];
// grandmother's chair, its back on the right
const CHAIR = [draw(13, 19, (P, H, V) => { V(0, 0, 18, "9"); V(1, 0, 18, "q"); H(0, 11, 12, "q"); H(0, 11, 13, "9"); V(10, 14, 18, "9"); V(11, 14, 18, "9"); H(0, 1, 3, "9"); H(0, 1, 6, "9"); }).map((row) => [...row].reverse().join(""))];
// the cat asleep: still, breathing in (its back a row higher), an ear twitched
const CAT = [0, 1, 2].map((f) => draw(11, 7, (P, H) => {
  P(f === 2 ? 6 : 7, f === 2 ? 2 : 1, "5"); P(10, 1, "5"); H(7, 10, 2, "6"); H(2, 10, 3, "6"); if (f === 1) H(2, 6, 2, "6");
  H(1, 10, 4, "6"); H(1, 10, 5, "6"); H(0, 8, 6, "5"); H(8, 8, 4, "k"); H(10, 10, 4, "k"); H(3, 6, 4, "5");
}));
// a shawl on the shoulders, and held out and shaken (two ways)
const SHAWL = [false, true].map((snow) => draw(12, 9, (P, H) => {
  H(2, 9, 0, snow ? "f" : "T"); H(1, 10, 1, "T"); H(0, 10, 2, "T"); H(0, 9, 3, "t"); H(0, 7, 4, "T"); H(1, 5, 5, "T"); H(2, 3, 6, "t"); H(2, 2, 7, "t");
}));
const SHAKE = [0, 1].map((f) => draw(14, 10, (P, H) => {
  for (let y = 0; y < 9; y++) {
    const s = f ? y >> 1 : -(y >> 1);
    for (let x = 0; x < 9; x++) if (y < 7 + ((x + f) % 3 ? 1 : 0) + (x === (f ? 8 : 0) ? 1 : 0)) P(3 + x + (s >> (y < 4 ? 1 : 0)), y, (x + (y >> 2) * (f ? 1 : -1) + 3) % 4 === 0 || !y ? "t" : "T");
  }
}));
// the window, 46 × 27: six skies (night, dawn, day, dusk, grey, white), each plain, wet (two ways) and snowed
const SKIES = { night: 0, dawn: 1, day: 2, dusk: 3, grey: 4, fog: 5 };
const SKY_PAL = { ...VD_PAL, A: "#232a52", B: "#e9a99c", C: "#a5d4f2", D: "#e28a5c", E: "#8793a6", G: "#e8ecef", F: "#6a4526", q: "#a87f52", I: "#eef6ff", R: "#d4e8ff" };
function windowArt(sky, w) {
  return draw(46, 27, (P, H, V) => {
    const c = "ABCDEG"[sky];
    for (let y = 0; y < 24; y++) H(1, 44, y, "F");
    for (let y = 2; y < 23; y++) H(3, 42, y, c);
    V(22, 2, 22, "F"); V(23, 2, 22, "F");
    if (sky === 0 && !w) for (const [x, y] of [[7, 5], [15, 9], [29, 4], [37, 10], [33, 7]]) P(x, y, "I");
    // rain: slanted streaks of unequal length, no two in a row; snow: small flakes, strewn
    const pane = (x, y, ch) => { if (x > 2 && x < 43 && x !== 22 && x !== 23 && y > 1 && y < 23) P(x, y, ch); };
    const strewn = (i, o) => [3 + Math.floor(((i * 0.7549 + o * 0.31) % 1) * 40), 1 + Math.floor(((i * 0.5698 + o * 0.47) % 1) * 21)];
    if (w === 1 || w === 2) for (let i = 1; i < 19; i++) {
      const [x, y] = strewn(i, w), n = 2 + ((i * 7) % 4);
      for (let k = 0; k < n; k++) pane(x - (k >> 1), y + k, "R");
    }
    if (w === 3) {
      for (let i = 1; i < 23; i++) pane(...strewn(i, 0), "I");
      for (let i = 0; i < 6; i++) { H(3, 8 - i, 22 - i, "I"); H(37 + i, 42, 22 - i, "I"); }
    }
    H(0, 45, 24, "q"); H(0, 45, 25, "q"); H(1, 44, 26, "F");
  });
}
const WINDOWS = Object.keys(SKIES).flatMap((_, s) => [0, 1, 2, 3].map((w) => windowArt(s, w)));

const ART = {
  ...Object.fromEntries(Object.keys(FIGS).map((who) => [who, { frames: PEOPLE[who], pal: VD_PAL }])),
  ...Object.fromEntries(Object.keys(FIGS).map((who) => [`${who}Hands`, { frames: HANDS[who], pal: VD_PAL, ring: false }])),
  asleep: { frames: ASLEEP, pal: VD_PAL },
  steps: { frames: [STEPS], pal: VD_PAL }, cloth: { frames: [CLOTH], pal: VD_PAL }, image: { frames: [IMAGE], pal: VD_PAL },
  jar: { frames: JARS, pal: VD_PAL }, lid: { frames: LID, pal: VD_PAL }, ladle: { frames: LADLE, pal: VD_PAL }, snips: { frames: SNIPS, pal: VD_PAL }, folded: { frames: FOLDED, pal: VD_PAL },
  glass: { frames: GLASS, pal: VD_PAL }, small: { frames: SMALL, pal: VD_PAL }, pot: { frames: POT, pal: VD_PAL }, orange: { frames: ORANGES, pal: VD_PAL, ring: false },
  bunch: { frames: FLAGBUNCH, pal: VD_PAL, ring: false }, flag: { frames: ONEFLAG, pal: VD_PAL, ring: false }, flowers: { frames: FLOWERS, pal: VD_PAL }, candle: { frames: CANDLE, pal: VD_PAL },
  taper: { frames: TAPER, pal: VD_PAL }, can: { frames: CAN, pal: VD_PAL }, drops: { frames: DROPS, pal: VD_PAL }, paper: { frames: PAPER, pal: VD_PAL },
  table: { frames: TABLE, pal: VD_PAL }, stool: { frames: STOOL, pal: VD_PAL }, chair: { frames: CHAIR, pal: VD_PAL }, cat: { frames: CAT, pal: VD_PAL },
  shawl: { frames: SHAWL, pal: VD_PAL }, shake: { frames: SHAKE, pal: VD_PAL }, window: { frames: WINDOWS, pal: SKY_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan
const SCENE_LIST = [["sill"], ["sill", "build"], ["build", "flags"], ["visit", "still"], ["visit", "candles"], ["candles"]];
const sceneOf = (ctx) => SCENE_LIST[cell(ctx)];
const VISITORS = ["neighbour", "oldman", "mother"];
// along the middle step: each orange alone between two pots, in the gap between two jars' lids below
const POT_X = [3, 10, 25, 39, 53, 70], ORANGE_X = [15, 29, 43, 58], FLOWER_X = [27, 45];
const LADLE_HOME = 5, JAR_X = [8, 22, 36, 50], CANDLE_AT = [[0, 4], [14, 21], [62, 21], [76, 4]];
// the candles in the order they are brought: the two upper ones, then the two lower; the glasses' places on the lowest step
const CANDLE_ORDER = [1, 2, 0, 3], GLASS_X = 63, SMALL_X = 70;
// What stands on the altar: by the record in the night, at dawn and in the
// morning; complete from the afternoon on. levels: each water, 6 full to 3.
function altarState(ctx, st = {}) {
  const k = cell(ctx), full = k >= 3, b = st.builds || 0;
  const jars = full ? 4 : Math.min(4, b);
  const levels = [6, 6, 6, 6];
  if (full) for (const j of st.served || []) levels[j] = Math.max(2, levels[j] - 1);
  if (k >= 4) levels[3] = 3;
  return { jars, pots: full ? 6 : Math.min(6, 2 * b), oranges: full ? 4 : Math.min(4, st.flags || 0), frame: full || b > 0, flowers: full || b > 0, candles: full ? 4 : Math.min(4, 2 * Math.max(0, b - 1)), glasses: full || b >= 4, paper: jars >= 4, levels };
}
const complete = (a) => a.jars === 4 && a.oranges === 4;
// This sequence's scene: "A then B", "in turn".
function planOf(ctx, st = {}) {
  const k = cell(ctx), list = SCENE_LIST[k], n = (st.n && st.n[k]) || 0;
  let scene = k === 1 || k === 4 ? list[Math.min(n, 1)] : list[n % list.length];
  if (k === 2 && complete(altarState(ctx, st))) scene = "still";
  const who = VISITORS[((st[k === 4 ? "dusk" : "vis"] || 0)) % 3];
  return { scene, cell: k, who, light: k === 4 && !st.lit };
}

// ---- the room
const ROOM_H = 84, FLOOR = ROOM_H - 2;
// a thing at art x, h art rows above the floor, in a box whose altar starts at ax px
const put = (sp, f, x, h, attrs, flip = false) => frameHtml(sp, f, x - 2, FLOOR - 2 * h - sp.h + 2, { attrs, flip });
const at = (ax, sp, f, x, h, attrs) => put(sp, f, ax + 2 * x, h, attrs);
function loop2(run, box, sel, sp, f0, f1, ms, once = false) {
  // the steps are in the keyframes: on the whole run they would hold its first frame
  const k = (f, offset) => ({ transform: `translateX(${-f * sp.w}px)`, offset, easing: "steps(1)" });
  for (const el of box.el.querySelectorAll(sel)) run.fx(el.querySelector("img"), once ? [k(f0, 0), k(f1, 0.25), k(f0, 0.6), k(f0, 1)] : [k(f0, 0), k(f1, 0.5), k(f0, 1)], { duration: ms, iterations: once ? 1 : Infinity });
}
// where grandmother's chair stands in the room, px
const chairX = (d) => (d.wide ? d.ax + 196 : Math.min(d.ax + 172, d.R - 40));
// the work table in the room: its stool, the orange on it and the girl's middle, px from its left end
const STOOL_X = 28, ORANGE_ON = 4, SEAT_X = 38;
const windowFrame = (ctx, frost) => {
  const f = ctx.family, sky = f === "fog" ? "fog" : ctx.phase === "night" ? "night" : ctx.phase === "dawn" ? "dawn" : ["rain", "storm", "snow", "cloudy", "exceptional"].includes(f) ? "grey" : ctx.phase === "dusk" ? "dusk" : ctx.phase === "night" ? "night" : "day";
  const w = f === "rain" || f === "storm" ? 1 : f === "snow" || frost ? 3 : 0;
  return SKIES[sky] * 4 + w;
};
// the window with its sill (46 art wide) at px x, with `pots` on the sill
function windowHtml(S, d, x) {
  let s = put(S.window, d.win, x, 4, `data-vd="window" data-f="${d.win}"`);
  const inset = d.cold ? 2 : 0;
  for (let i = 0; i < d.sill; i++) {
    const slot = [0, 1, 2, 3, 4, 5][i];
    s += put(S.pot, 0, x + 2 * (2 + slot * 5 + (slot > 2 ? 12 : 0) + (slot > 2 ? -inset : inset)), 7 - (d.cold ? 1 : 0), `data-vd="sillpot" data-i="${i}"`);
  }
  if (d.cat) s += put(S.cat, 0, x + 2 * 18, 7, 'data-vd="cat"');
  return s;
}
function roomHtml(S, d) {
  const { ax, R, st } = d;
  const dim = d.phase === "night" ? "rgba(34,24,52,.42)" : d.lit ? "rgba(64,40,66,.36)" : "rgba(214,178,140,.24)";
  let s = `<div data-vd="wall" style="position:absolute;left:0;top:0;width:${R}px;height:${FLOOR}px;background:${dim};box-shadow:inset 0 0 0 2px rgba(110,80,60,.55)"></div>`;
  if (d.wide) s += windowHtml(S, d, R - S.window.w - 2);
  s += at(ax, S.cloth, 0, 12, 20, 'data-vd="cloth"');
  if (st.paper) s += at(ax, S.paper, 0, 2, 34, 'data-vd="paper"');
  // glows behind the jars and the candles, steady
  const RGB = ["236,238,226", "116,189,85", "242,146,52", "197,47,60"];
  if (d.lit) {
    for (let j = 0; j < st.jars; j++) s += steadyGlowHtml(44, ax + 2 * (JAR_X[j] + 5), FLOOR - 18, { attrs: 'data-vd="jarglow"', opacity: 0.85, bg: `radial-gradient(circle,rgba(${RGB[j]},.8),rgba(${RGB[j]},0) 70%)` });
    CANDLE_AT.forEach(([x, h], i) => { if (i < d.candlesLit) s += steadyGlowHtml(30, ax + 2 * (x + 2), FLOOR - 2 * (h + 9), { opacity: 0.55, attrs: 'data-vd="glow"' }); });
  }
  s += at(ax, S.steps, 0, 0, 0, 'data-vd="steps"');
  if (d.lit) for (let j = 0; j < st.jars; j++) s += `<div data-vd="colour" style="position:absolute;left:${ax + 2 * JAR_X[j] + 2}px;top:${FLOOR - 8}px;width:18px;height:6px;border-radius:50%;background:rgba(${RGB[j]},.65)"></div>`;
  if (st.frame) s += at(ax, S.image, 0, 35, 21, 'data-vd="image"');
  FLOWER_X.slice(0, st.flowers === true ? 2 : +st.flowers).forEach((x) => { s += at(ax, S.flowers, 0, x, 21, 'data-vd="flowers"'); });
  CANDLE_ORDER.slice(0, st.candles).forEach((i) => {
    const [x, h] = CANDLE_AT[i], lit = i < d.candlesLit;
    s += at(ax, S.candle, lit ? (i === 1 && d.trim ? 2 + d.trim : 1) : 0, x, h, `data-vd="candle" data-i="${i}" data-lit="${lit ? 1 : 0}"`);
  });
  POT_X.slice(0, st.pots).forEach((x) => { s += at(ax, S.pot, 0, x, 14, 'data-vd="pot"'); });
  ORANGE_X.slice(0, st.oranges - (d.held ? 1 : 0)).forEach((x) => { s += at(ax, S.orange, FULL, x - 1, 14, 'data-vd="orange"'); });
  for (let j = 0; j < st.jars; j++) {
    const f = jarFrame(j, st.levels[j], d.beads);
    s += at(ax, S.jar, f, JAR_X[j], 4, `data-vd="jar" data-j="${j}" data-level="${st.levels[j]}" data-f="${f}"`);
    if (d.lidOff === j) s += at(ax, S.lid, 0, JAR_X[j] + 1, 1, 'data-vd="lid-down"');
    else if (d.lidOff !== -2 - j) s += at(ax, S.lid, 0, JAR_X[j] + 1, 14, 'data-vd="lid"'); // in her hand: nowhere else
  }
  if (st.jars && d.ladle != null) s += at(ax, S.ladle, 0, d.ladle, 5, 'data-vd="ladle"');
  if (st.glasses && d.glass) s += at(ax, S.glass, d.glassC, GLASS_X, 4, 'data-vd="glass"');
  if (st.glasses && d.small) s += at(ax, S.small, d.smallC, SMALL_X, 4, 'data-vd="small"');
  if (d.table != null) {
    s += put(S.stool, 0, d.table + STOOL_X, 0, 'data-vd="stool"') + put(S.table, 0, d.table, 0, 'data-vd="table"');
    if (d.onTable != null) s += put(S.orange, d.onTable, d.table + ORANGE_ON, 7, `data-vd="table-orange" data-n="${d.onTable}"`);
  }
  if (d.chair != null) s += put(S.chair, 0, d.chair, 0, 'data-vd="chair"');
  if (d.asleep) s += put(S.asleep, 0, d.chair - 22, 0, 'data-vd="asleep"', true);
  return s;
}
function drawRoom(run, box) {
  const S = sprites(), d = box.data;
  box.el.innerHTML = roomHtml(S, d);
  const wind = d.wind, stir = wind >= 2 || d.draught;
  if (stir) {
    loop2(run, box, '[data-vd="paper"]', S.paper, 0, 1, 900);
    loop2(run, box, '[data-vd="orange"]', S.orange, FULL, 2 * FULL + 1, 700);
    loop2(run, box, '[data-vd="candle"][data-lit="1"]', S.candle, 1, 2, wind < 2 ? 4600 : 800, wind < 2);
  }
  if (d.phase === "night" && d.lit) for (const el of box.el.querySelectorAll('[data-vd="colour"]')) run.fx(el, [{ transform: "translateX(-3px)" }, { transform: "translateX(3px)" }, { transform: "translateX(-3px)" }], { duration: 5200, iterations: Infinity });
  if (d.family === "rain" || d.family === "storm") loop2(run, box, '[data-vd="window"]', S.window, d.win, d.win + 1, 500);
}
// The cat asleep on the sill: it breathes, and now and then an ear twitches.
function catSleeps(run, box, S) {
  const k = (f, t) => ({ transform: `translateX(${-f * S.cat.w}px)`, offset: t / 9, easing: "steps(1)" });
  for (const img of box.el.querySelectorAll('[data-vd="cat"] img')) run.fx(img, [k(0, 0), k(1, 1.4), k(0, 2.9), k(1, 4.4), k(0, 5.9), k(2, 6.6), k(0, 6.9), k(2, 7.1), k(0, 7.4), k(0, 9)], { duration: 9000, iterations: Infinity });
}
// The widest card with room over it for the room (or none).
function roomCard(run, need, not) {
  const own = ownCard(run), roomOf = (c) => (c.room != null ? c.room : c.top - KEEP.y);
  const fit = DECOR.forDecor(run.owner).filter((c) => c.el !== not && c.width >= need && c.top >= 0 && c.top < innerHeight * 0.85 && roomOf(c) >= ROOM_H - 2);
  // the card with the emptiest place above it first
  const cost = new Map(fit.map((c) => [c, inkCost(c, c.l + Math.max(0, (c.width - need) / 2), Math.min(c.width, 372), ROOM_H)]));
  fit.sort((a, b) => (a.el === own) - (b.el === own) || (b.width >= 300) - (a.width >= 300) || cost.get(a) - cost.get(b) || a.top - b.top);
  return fit[0] || null;
}
function retire(U, key) {
  const d = U[key];
  U[key] = null;
  if (propLive(d)) { DECOR.retire(d); return true; }
  return false;
}
function roomOn(run, U, data) {
  if (propLive(U.room)) {
    Object.assign(U.room.data, data, { ax: U.room.data.ax, R: U.room.data.R, wide: U.room.data.wide });
    DECOR.redraw(U.room);
    return U.room;
  }
  const c = roomCard(run, 190);
  if (!c) return null;
  const wide = c.width >= 300, R = Math.round(Math.min(c.width - 6, wide ? 372 : 296));
  U.el = c.el;
  U.room = run.decorate({
    id: "vd-room", zone: "centre-top", at: 0.5, inset: 3, sink: 2, w: R, h: ROOM_H, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
    data: { ...data, R, wide, ax: wide ? 44 : 24 }, draw: (box) => drawRoom(run, box),
  });
  return U.room;
}
const set = (room, o) => { if (propLive(room)) { Object.assign(room.data, o); DECOR.redraw(room); } };

// ---- people
// A figure of the cast, with what it holds; P.pose keeps the hands that
// are drawn over a held thing in step.
function person(X, C, who, speed = 56) {
  const S = X.S, a = C.actor(S[who], who, { speed, cycle: 520 });
  a.who = who;
  a.el.style.opacity = "0";
  a.held = {};
  return a;
}
function pose(X, a, p, d = a.d) {
  X.C.pose(a, PI[p], d);
  a.el.dataset.p = p;
  follow(X, a, p);
}
// What it holds goes with the hands of pose p. A thing with a hand's side
// keeps it when she turns; the others look as they do standing in the room.
const SIDED = new Set(["ladle", "can", "taper", "snips", "shake", "shawl"]);
function follow(X, a, p) {
  for (const [key, w] of Object.entries(a.held)) {
    const h = w.still ? [0, 0] : handsOf(FIGS[a.who], p)[w.back ? "b" : "f"];
    w.el.style.left = `${Math.round(2 * (h[0] + w.dx))}px`;
    w.el.style.top = `${Math.round(2 * (h[1] + w.dy))}px`;
    if (!SIDED.has(key)) w.el.firstElementChild.style.transform = a.d < 0 ? "scaleX(-1)" : "";
  }
  if (a.hands) setFrame(a.hands, X.S[`${a.who}Hands`], PI[p]);
}
const gone = (el) => { el.sfOut = true; el.remove(); }; // at once: what it was is drawn in its place in the same moment
function worn(a, sp, x, y, look, f) {
  const el = wearFrame(a.el, sp, x, y, look, f);
  for (const an of el.getAnimations()) an.cancel();
  return el;
}
// What a hand holds: sprite sp, frame f, its art origin at (dx, dy) art px
// from the front hand of pose p (o.back: the back hand; o.still: from the
// figure's own corner, no hand carries it).
function hold(X, a, key, sp, f, p, dx, dy, o = {}) {
  if (a.held[key] && a.held[key].sp !== sp) letGo(a, key);
  let w = a.held[key];
  if (w) setFrame(w.el, sp, f);
  else {
    w = a.held[key] = { sp, el: worn(a, sp, 0, 0, key, f) };
    if (a.hands) gone(a.hands);
    a.hands = worn(a, X.S[`${a.who}Hands`], 2, 2, "hands", PI[p]);
  }
  Object.assign(w, { f, dx, dy, back: !!o.back, still: !!o.still });
  follow(X, a, p);
}
// The same, its picture's corner at (l, t) of the viewport: a thing is taken and set down where it stands.
function holdAt(X, a, key, sp, f, p, [l, t], o = {}) {
  const left = a.x - a.w / 2, h = o.still ? [0, 0] : handsOf(FIGS[a.who], p)[o.back ? "b" : "f"];
  hold(X, a, key, sp, f, p, (a.d > 0 ? l - left : left + a.w - l - sp.w) / 2 - h[0], (t - (a.y - a.h + 2)) / 2 - h[1], o);
}
// soft: it fades (folded away); else it is gone at once, seen elsewhere in the same moment
function letGo(a, key, soft = false) {
  const w = a.held[key];
  if (w) { if (soft) w.el.remove(); else gone(w.el); delete a.held[key]; }
  if (a.hands && !Object.values(a.held).some((v) => !v.still)) { gone(a.hands); a.hands = null; }
}
// the viewport corner of a room thing at art x, h above the floor, and of one on the card's edge at px x
const spot = (X, sp, x, h) => [X.bx + X.ax + 2 * x - 2, X.by + FLOOR - 2 * h - sp.h + 2];
// where a figure stands so that in pose p, facing d, its front hand is at viewport x
const standFor = (who, p, x, d) => x - d * 2 * (handsOf(FIGS[who], p).f[0] + 1 - FIGS[who].W / 2);
// from one hand into another: both have hold of it where it is, then the first lets go
async function pass(X, from, to, key, p, dx, dy) {
  const w = from.held[key], left = from.x - from.w / 2, l = parseFloat(w.el.style.left);
  const at = [from.d > 0 ? left + l : left + from.w - l - w.sp.w, from.y - from.h + 2 + parseFloat(w.el.style.top)];
  const f = w.f;
  await wait(X, 450);
  holdAt(X, to, key, w.sp, f, p, at);
  letGo(from, key);
  await wait(X, 250);
  hold(X, to, key, w.sp, f, p, dx, dy);
}
async function go(X, a, x, laden = Object.values(a.held).some((w) => !w.still), d = null) {
  const { C } = X;
  a.carry = laden ? PI.carry1 : null;
  a.el.dataset.p = "walk";
  const walk = C.walk(a, X.leg, X.minX != null && (a.who === "girl" || a.who === "gran") ? Math.max(X.minX, x) : x);
  follow(X, a, laden ? "carry" : "stand");
  const ok = await walk;
  a.carry = null;
  if (!ok) throw STOP;
  pose(X, a, laden ? "carry" : "stand", d != null ? d : a.d);
  return true;
}
// The room's two doors are the ends of its wall, where the wall ends near the
// card's own: who walks in or out is cut there, as by a door post, and never
// turns see-through before the window or the altar. On a longer card people
// come along its bare top, and fade at its far end.
function doorAt(X, x) {
  const d = X.doors;
  if (!d) return null;
  const side = x > (d.l + d.r) / 2 ? 1 : -1;
  return (side > 0 ? X.leg.c.r - d.r : d.l - X.leg.c.l) < 60 ? { side, x: side > 0 ? d.r : d.l } : null;
}
// what of the figure at x is inside the door
const inside = (a, door, x) => { const cut = Math.round(door.side > 0 ? x + a.w / 2 - door.x : door.x - x + a.w / 2); return { clipPath: door.side > 0 ? `inset(-90px ${cut}px -90px -90px)` : `inset(-90px -90px -90px ${cut}px)` }; };
const beyond = (a, door) => door.x + door.side * (a.w / 2 + 16);
// C.walk with the cut in the same animation, so that the two cannot part
async function through(X, a, door, to, laden, out) {
  const { C } = X, from = a.x, d = Math.sign(to - from) || a.d, ms = (Math.abs(to - from) / a.speed) * 1000;
  // (on the way out the cut runs 4 px ahead: a slow screen may paint it a frame late)
  const post = out ? { ...door, x: door.x - 4 * door.side } : door, at = (x) => ({ ...C.at(a, x, a.y), ...inside(a, post, x) });
  a.carry = laden ? PI.carry1 : null;
  a.el.dataset.p = "walk";
  C.pose(a, -1, d);
  follow(X, a, laden ? "carry" : "stand");
  footsteps(X.run, X.leg.c, from, to, ms, a.cycle / 2, d, () => C.halted);
  a.x = to;
  const ok = await C.move(a.el, [at(from), at(to)], ms);
  a.carry = null;
  if (!ok) throw STOP;
  if (out) a.el.style.opacity = "0";
  a.el.style.clipPath = "";
  pose(X, a, laden ? "carry" : "stand");
  return true;
}
async function enter(X, a, from, to, laden) {
  const { C } = X, d = Math.sign(to - from) || 1, door = doorAt(X, from), x0 = door ? beyond(a, door) : from;
  C.place(a, x0, X.leg.y, d);
  a.speed = Math.max(a.speed, Math.abs(to - x0) / 3.2);
  if (door) { Object.assign(a.el.style, inside(a, door, x0), { opacity: "1" }); return through(X, a, door, to, laden); }
  C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 700).catch(() => {});
  return go(X, a, to, laden);
}
async function goOut(X, a, to, laden) {
  const { C } = X, door = doorAt(X, to), x1 = door ? beyond(a, door) : to, ms = (Math.abs(x1 - a.x) / a.speed) * 1000;
  if (ms > 3200) a.speed = Math.abs(x1 - a.x) / 3.2;
  if (door) return through(X, a, door, x1, laden, true);
  const t = (Math.abs(to - a.x) / a.speed) * 1000;
  const fade = C.wait(Math.max(0, t - 700)).then((ok) => ok && C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], Math.min(700, t)));
  fade.catch(() => {});
  await go(X, a, to, laden);
  await $(fade);
  return true;
}
const wait = (X, ms) => $(X.C.wait(ms));
async function show1(X, a, p, ms, d = a.d) { pose(X, a, p, d); return wait(X, ms); }
// a walker's way out: to its own end of the card
const endR = (X) => X.leg.c.r - 14, endL = (X) => X.leg.c.l + 14;
// a thing of the room comes or goes softly
const soften = (X, sel, to, ms = 700) => { for (const el of firstBox(X.U.room)?.el.querySelectorAll(`[data-vd="${sel}"]`) || []) X.run.fx(el, [{ opacity: 1 - to }, { opacity: to }], { duration: ms, fill: "both" }); };
const ux = (X, art) => X.bx + X.ax + 2 * art; // the viewport x of altar art column `art`

// ---- the scenes
// The sill: the window alone, the pots and the cat; at dawn the girl waters them.
async function sillScene(X) {
  const { run, U, S } = X, data = { win: windowFrame(X.ctx), sill: 6, cat: true, cold: X.cold, family: X.ctx.family };
  if (retire(U, "room")) await run.sleep(2100);
  const first = roomCard(run, 200), other = first && roomCard(run, 200, first.el);
  const cost = (k) => inkCost(k, k.l + (k.width - 108) / 2, 108, 74);
  const c = other && cost(other) <= cost(first) ? other : first;
  if (!c) return bottom(X);
  if (!propLive(U.win)) {
    const R = S.window.w + 16;
    U.win = run.decorate({
      id: "vd-sill", zone: "centre-top", at: 0.55, inset: 3, sink: 2, w: R, h: 76, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data,
      draw: (box) => {
        box.el.innerHTML = `<div data-vd="wall" style="position:absolute;left:0;top:0;width:${R}px;height:74px;background:rgba(214,178,140,.3);box-shadow:inset 0 0 0 2px rgba(110,80,60,.55)"></div>` + windowHtml(S, box.data, 8).replace(/;left:(-?\d+)px;top:(-?\d+)px/g, (_, l, t) => `;left:${l}px;top:${+t - (ROOM_H - 76)}px`);
        if (box.data.family === "rain" || box.data.family === "storm") loop2(run, box, '[data-vd="window"]', S.window, box.data.win, box.data.win + 1, 500);
        catSleeps(run, box, S);
      },
    });
  } else set(U.win, data);
  await run.sleep(1200);
  const b = firstBox(U.win);
  if (!b) return bottom(X);
  if (!(await run.settle(8000))) throw STOP; // no pass starts while a dialog is open
  return castPass(run, { legs: [{ c: b.card, x0: b.card.l, x1: b.card.r, y: b.card.top - (b.card.cap ? 2 : 0) }] }, async (C, legs) => {
    X.C = C; X.leg = legs[0];
    if (X.ctx.phase !== "dawn") return wait(X, 7000);
    await wait(X, 800);
    const girl = person(X, C, "girl", 44), wx = b.x + 8;
    const h = handsOf(FIGS.girl, "high"), hx = 2 * (h.f[0] - (FIGS.girl.W >> 1));
    const potX = (i) => wx + 2 * (2 + i * 5 + (i > 2 ? 12 : 0)) + 6;
    // she waters from the left of each pot, the spout over it
    const stand = (i) => potX(i) - hx - 14;
    C.place(girl, b.card.l + 12, X.leg.y, 1);
    hold(X, girl, "can", S.can, 0, "carry", -1, -2);
    await enter(X, girl, b.card.l + 12, stand(0), true);
    for (let i = 0; i < 6; i++) {
      await go(X, girl, stand(i), true);
      hold(X, girl, "can", S.can, 0, "high", -1, -3);
      pose(X, girl, "high", 1);
      const d = frameEl(S.drops, 0, potX(i) - 4, b.y + b.h - 2 - 38);
      d.dataset.vd = "drops";
      run.stage.appendChild(d);
      run.fx(d, [{ transform: "translateY(-4px)", opacity: 1 }, { transform: "translateY(8px)", opacity: 0.6 }], { duration: 400, iterations: 2 }).finished.then(() => d.remove(), () => d.remove());
      await wait(X, 800);
      hold(X, girl, "can", S.can, 0, "carry", -1, -2);
    }
    // she sets the can down, and her flat hand strokes the tops
    await go(X, girl, stand(5) - 14, true, 1);
    await show1(X, girl, "low", 500, 1);
    const down = frameEl(S.can, 0, girl.x + 16, b.y + b.h - 2 - S.can.h + 2);
    down.dataset.vd = "can-down";
    run.stage.appendChild(down);
    letGo(girl, "can");
    await show1(X, girl, "low", 300, 1);
    for (const i of [5, 4, 3]) {
      await go(X, girl, stand(i) + 10, false, 1);
      for (const p of ["high", "grab", "high", "grab"]) await show1(X, girl, p, 320, 1);
    }
    await go(X, girl, down.offsetLeft - 16, false, 1);
    await show1(X, girl, "low", 300, 1);
    hold(X, girl, "can", S.can, 0, "low", -1, -2);
    down.remove();
    await show1(X, girl, "low", 300, 1);
    hold(X, girl, "can", S.can, 0, "carry", -1, -2);
    girl.carry = PI.carry1;
    await show1(X, girl, "carry", 100, 1);
    await goOut(X, girl, b.card.r - 12);
    return true;
  });
}

// Build: the altar grows by one turn.
async function buildScene(X) {
  const { S, D, U, st } = X, before = altarState(X.ctx, st), n = st.builds || 0;
  const room = U.room, gran = person(X, X.C, "gran", 58), girl = person(X, X.C, "girl", 64);
  const now = { ...before }, wide = room.data.wide, aside = ux(X, wide ? 92 : -8);
  // the girl comes from the altar's side in a wide room; in a narrow one grandmother stands there
  const girlDoor = () => (wide ? endL(X) : endR(X)), nearest = () => (gran.x < ux(X, 40) ? endL(X) : endR(X));
  const show = (o) => { Object.assign(now, o); set(room, { st: { ...now } }); };
  // the girl sets down what she holds as `key`, in pose p, at art x and h
  const setDown = async (key, sp, p, x, h, done, d = 1) => {
    const mid = ux(X, x) + sp.w / 2 - 2;
    await go(X, girl, standFor("girl", p, mid, d), true, d);
    holdAt(X, girl, key, sp, 0, p, spot(X, sp, x, h));
    await show1(X, girl, p, 600, d);
    done();
    letGo(girl, key);
    await show1(X, girl, p, 250, d);
  };
  if (!before.frame) {
    // 1. grandmother sets the frame at the top, with both hands
    hold(X, gran, "image", S.image, 0, "carry", -3, -8);
    const at = spot(X, S.image, 35, 21), fx = standFor("gran", "both", at[0] + S.image.w / 2 + 6, 1);
    await enter(X, gran, endR(X), fx + 10, true);
    await go(X, gran, fx, true, 1);
    await show1(X, gran, "carry", 400, 1);
    holdAt(X, gran, "image", S.image, 0, "both", at);
    await show1(X, gran, "both", 1500, 1);
    show({ frame: true });
    letGo(gran, "image");
    await show1(X, gran, "both", 500, 1);
    await show1(X, gran, "stand", 300, 1);
    await go(X, gran, ux(X, -6), false, 1);
    await show1(X, gran, "lookup", 1600, 1);
  } else await enter(X, gran, endL(X), ux(X, -8));
  pose(X, gran, "stand", 1);
  // 2. the girl brings two pots of wheat from the sill
  if (before.pots < 6) {
    const slots = POT_X.slice(before.pots, before.pots + 2), d = room.data;
    if (wide) {
      // she takes them off the sill, the last two of the row
      const i = 6 - before.pots - 1, off = (k) => 2 + k * 5 + (k > 2 ? 12 : 0) + (k > 2 ? -1 : 1) * (d.cold ? 2 : 0);
      const px = (k) => d.R - S.window.w - 2 + 2 * off(k);
      const corner = (k) => [X.bx + px(k) - 2, X.by + FLOOR - 2 * (7 - (d.cold ? 1 : 0)) - S.pot.h + 2];
      await enter(X, girl, endR(X), standFor("girl", "reach", corner(i - 1)[0] + S.pot.w / 2, 1));
      await show1(X, girl, "reach", 500, 1);
      holdAt(X, girl, "pot1", S.pot, 0, "reach", corner(i - 1));
      holdAt(X, girl, "pot2", S.pot, 0, "reach", corner(i));
      set(room, { sill: Math.max(0, 6 - before.pots - 2) });
      await wait(X, 300);
    }
    hold(X, girl, "pot1", S.pot, 0, "carry", -1, -6);
    hold(X, girl, "pot2", S.pot, 0, "carry", -3, -7, { back: true });
    if (wide) { pose(X, girl, "carry", -1); await wait(X, 300); } else await enter(X, girl, endR(X), ux(X, 86), true);
    await show1(X, gran, "reach", 900, 1);
    await setDown("pot1", S.pot, "high1", slots[0], 14, () => show({ pots: before.pots + 1 }), -1);
    await setDown("pot2", S.pot, "high", slots[1], 14, () => show({ pots: before.pots + 2 }), -1);
    await show1(X, gran, "stand", 100, 1);
    await goOut(X, girl, endR(X));
  }
  // 3. grandmother carries in a jar in both arms (the ladle hangs on the first)
  if (before.jars < 4) {
    const j = before.jars, jf = jarFrame(j, 6), at = spot(X, S.jar, JAR_X[j], 4);
    await goOut(X, gran, endR(X));
    X.C.place(gran, endR(X), X.leg.y, -1);
    hold(X, gran, "jar", S.jar, jf, "carry", -6, -5);
    if (!j) hold(X, gran, "hook", S.ladle, 0, "carry", 2, -8);
    await enter(X, gran, endR(X), standFor("gran", "low", at[0] + S.jar.w / 2 - 2, -1), true);
    await wait(X, 300);
    holdAt(X, gran, "jar", S.jar, jf, "low", at);
    if (!j) holdAt(X, gran, "hook", S.ladle, 0, "low", spot(X, S.ladle, LADLE_HOME, 5));
    await show1(X, gran, "low", 900, -1);
    show({ jars: j + 1, levels: before.levels });
    letGo(gran, "jar");
    letGo(gran, "hook");
    await show1(X, gran, "low", 400, -1);
    await show1(X, gran, "stand", 300, -1);
    // she makes room, and looks on from the side
    const look = wide ? -1 : 1;
    await go(X, gran, aside, false, look);
    if (j === 3) {
      // the cut paper is hung last: she draws the string out along the wall from her side
      hold(X, gran, "folded", S.folded, 0, "carry", -3, -3);
      await show1(X, gran, "carry", 500, look);
      await show1(X, gran, "top", 600, look);
      show({ paper: true });
      const from = wide ? "inset(-4px 0 -4px 100%)" : "inset(-4px 100% -4px 0)";
      for (const el of firstBox(room).el.querySelectorAll('[data-vd="paper"]')) X.run.fx(el, [{ clipPath: from }, { clipPath: "inset(-4px 0 -4px 0)" }], { duration: 1700, easing: "ease-in-out" });
      await show1(X, gran, "top", 1700, look);
      letGo(gran, "folded", true);
      await show1(X, gran, "top", 400, look);
      pose(X, gran, "stand", look);
    }
  }
  // 4. what the girl brings last: purple flowers to the image's sides on the
  // first turn, then the upper candles, the lower ones, and the two glasses
  const two = async (sp1, sp2, lift, a, b) => {
    hold(X, girl, "first", sp1, 0, "carry", -1, lift);
    hold(X, girl, "second", sp2, 0, "carry", -2, lift, { back: true });
    await enter(X, girl, girlDoor(), ux(X, wide ? -2 : 84), true);
    await setDown(...(wide ? ["second", sp2] : ["first", sp1]), ...a);
    await setDown(...(wide ? ["first", sp1] : ["second", sp2]), ...b);
    pose(X, girl, "stand");
    await goOut(X, girl, girlDoor());
  };
  if (!before.flowers) await two(S.flowers, S.flowers, -6, ["top", FLOWER_X[0], 21, () => show({ flowers: 1 })], ["top", FLOWER_X[1], 21, () => show({ flowers: 2 })]);
  else if (before.candles < 2) await two(S.candle, S.candle, -7, ["top", CANDLE_AT[1][0], 21, () => show({ candles: 1 })], ["top", CANDLE_AT[2][0], 21, () => show({ candles: 2 })]);
  else if (before.candles < 4) await two(S.candle, S.candle, -7, ["low", CANDLE_AT[0][0], 4, () => show({ candles: 3 }), wide ? 1 : -1], ["low", CANDLE_AT[3][0], 4, () => show({ candles: 4 }), -1]);
  else if (!before.glasses) {
    set(room, { glass: false, small: false });
    show({ glasses: true });
    hold(X, girl, "small", S.small, 0, "carry", -1, -3);
    hold(X, girl, "glass", S.glass, 0, "carry", -2, -5, { back: true });
    await enter(X, girl, girlDoor(), ux(X, wide ? -2 : 84), true);
    await setDown("glass", S.glass, "low", GLASS_X, 4, () => set(room, { glass: true }));
    await setDown("small", S.small, "low", SMALL_X, 4, () => set(room, { small: true }));
    await goOut(X, girl, girlDoor());
  }
  diaryMark(D, "builds", n + 1);
  await show1(X, gran, "lookup", 900, gran.x > ux(X, 40) ? -1 : 1);
  return goOut(X, gran, nearest());
}

// The flags: the girl at the table sticks them into an orange one by one.
async function flagsScene(X) {
  const { S, D, U, st } = X, room = U.room, d = room.data, a = altarState(X.ctx, st), n = st.flags || 0;
  const girl = person(X, X.C, "girl", 56), seat = X.bx + d.table + SEAT_X;
  const onTable = [X.bx + d.table + ORANGE_ON - 2, X.by + FLOOR - 14 - S.orange.h + 2];
  // she brings the orange and the bundle of flags to the table
  hold(X, girl, "orange", S.orange, 0, "carry", -5, -8);
  hold(X, girl, "bunch", S.bunch, FULL, "carry", -5, -7, { back: true });
  await enter(X, girl, endR(X), seat, true);
  holdAt(X, girl, "orange", S.orange, 0, "low", onTable);
  await show1(X, girl, "low", 500, -1);
  set(room, { onTable: 0 });
  letGo(girl, "orange");
  hold(X, girl, "bunch", S.bunch, FULL, "tsit", -2, -7, { back: true });
  await show1(X, girl, "tsit", 600, -1);
  for (let i = 0; i < FULL; i++) {
    // out of the bundle, over the orange, and in
    await show1(X, girl, "tsit", 350, -1);
    hold(X, girl, "bunch", S.bunch, FULL - 1 - i, "tsit", -2, -7, { back: true });
    hold(X, girl, "flag", S.flag, i, "tsit", -5, -6);
    await wait(X, 250);
    holdAt(X, girl, "flag", S.flag, i, "tlift", [onTable[0], onTable[1] - 6]);
    await show1(X, girl, "tlift", 400, -1);
    holdAt(X, girl, "flag", S.flag, i, "tpush", onTable);
    await show1(X, girl, "tpush", 400, -1);
    set(room, { onTable: i + 1 });
    letGo(girl, "flag");
    await wait(X, 200);
  }
  letGo(girl, "bunch");
  await show1(X, girl, "tsit", 500, -1);
  // she carries it to the altar in both hands, out in front of her
  pose(X, girl, "low", -1);
  holdAt(X, girl, "orange", S.orange, FULL, "low", onTable);
  set(room, { onTable: null });
  await wait(X, 400);
  hold(X, girl, "orange", S.orange, FULL, "carry", -5, -8);
  await show1(X, girl, "carry", 400, -1);
  const slot = ORANGE_X[Math.min(3, n)] - 1;
  girl.speed = 34;
  await go(X, girl, standFor("girl", "high", ux(X, slot) + S.orange.w / 2 - 2, -1), true, -1);
  holdAt(X, girl, "orange", S.orange, FULL, "high", spot(X, S.orange, slot, 14));
  await show1(X, girl, "high", 900, -1);
  if (n < 4) set(room, { st: { ...a, oranges: n + 1 } });
  letGo(girl, "orange");
  diaryMark(D, "flags", n + 1);
  await show1(X, girl, "high", 300, -1);
  await show1(X, girl, "lookup", 900, -1);
  girl.speed = 60;
  return goOut(X, girl, endR(X));
}

// The girl fills a glass (the room's `key`) at jar j: the ladle off the first
// jar, the lid laid down, a ladleful into the glass, lid and ladle back.
async function ladleInto(X, girl, j, key, sp, lower) {
  const room = X.U.room, { S } = X, colour = j + 1, big = key === "glass", jarX = ux(X, JAR_X[j] + 5);
  const rest = spot(X, S.ladle, LADLE_HOME, 5), home = standFor("girl", "dip", rest[0] + S.ladle.w / 2, 1);
  const at = standFor("girl", "dip", jarX, 1), lidUp = spot(X, S.lid, JAR_X[j] + 1, 14), lidDown = spot(X, S.lid, JAR_X[j] + 1, 1);
  const inBack = (p) => hold(X, girl, "ladle", S.ladle, 0, p, -2, -6, { back: true });
  await go(X, girl, home, false, 1);
  await show1(X, girl, "dip", 400, 1);
  holdAt(X, girl, "ladle", S.ladle, 0, "dip", rest);
  set(room, { ladle: null });
  await wait(X, 250);
  hold(X, girl, "ladle", S.ladle, 0, "over", -2, -6);
  await show1(X, girl, "over", 250, 1);
  await go(X, girl, at, true, 1);
  // the lid off and down
  inBack("lid");
  await show1(X, girl, "lid", 350, 1);
  holdAt(X, girl, "lid", S.lid, 0, "lid", lidUp);
  set(room, { lidOff: -2 - j });
  await wait(X, 300);
  holdAt(X, girl, "lid", S.lid, 0, "lidlow", lidDown);
  await show1(X, girl, "lidlow", 350, 1);
  letGo(girl, "lid");
  set(room, { lidOff: j });
  // down into the water, and up full
  hold(X, girl, "ladle", S.ladle, 0, "over", -2, -6);
  await show1(X, girl, "over", 300, 1);
  hold(X, girl, "ladle", S.ladle, 0, "dip", -2, 0);
  await show1(X, girl, "dip", 700, 1);
  lower();
  hold(X, girl, "ladle", S.ladle, colour, "over", -2, -6);
  await show1(X, girl, "over", 500, 1);
  // and into the glass
  const gx = big ? ux(X, GLASS_X) + 5 : ux(X, SMALL_X) + 4, dy = big ? -4 : -3;
  await go(X, girl, standFor("girl", "dip", gx - 4, 1), true, 1);
  hold(X, girl, "ladle", S.ladle, colour, "dip", -2, dy);
  await show1(X, girl, "dip", 300, 1);
  hold(X, girl, "ladle", S.ladle, colour + 4, "dip", -2, dy);
  await wait(X, 400);
  set(room, big ? { glassC: colour } : { smallC: 1 });
  await wait(X, 300);
  hold(X, girl, "ladle", S.ladle, 0, "dip", -2, dy);
  await wait(X, 250);
  // the lid on again, and the ladle back on the first jar
  await go(X, girl, at, true, 1);
  inBack("lidlow");
  await show1(X, girl, "lidlow", 250, 1);
  holdAt(X, girl, "lid", S.lid, 0, "lidlow", lidDown);
  set(room, { lidOff: -2 - j });
  await wait(X, 200);
  holdAt(X, girl, "lid", S.lid, 0, "lid", lidUp);
  await show1(X, girl, "lid", 300, 1);
  set(room, { lidOff: -1 });
  letGo(girl, "lid");
  hold(X, girl, "ladle", S.ladle, 0, "carry", -2, -6);
  await go(X, girl, home, true, 1);
  holdAt(X, girl, "ladle", S.ladle, 0, "dip", rest);
  await show1(X, girl, "dip", 350, 1);
  set(room, { ladle: LADLE_HOME });
  letGo(girl, "ladle");
  await wait(X, 150);
}
// the big glass's frame with the water of jar j
const glassFrame = (j) => j + 1;
const GLASS_HOLD = { glass: [-3, -4], small: [-3, -2] }, TAKEN = { glass: [-2, -4], small: [-2, -2] };
// where the girl stands to hand `to` a glass: the glass in the hands of both
const handAt = (to, key, sp) => to.x - 2 * (handsOf(FIGS[to.who], "one").f[0] + TAKEN[key][0] - FIGS[to.who].W / 2) - 2 * (handsOf(FIGS.girl, "carry").f[0] + GLASS_HOLD[key][0] - FIGS.girl.W / 2) - sp.w + 4;
async function give(X, girl, to, key, sp) {
  await go(X, girl, handAt(to, key, sp), true, 1);
  pose(X, to, "one", -1);
  await pass(X, girl, to, key, "one", ...TAKEN[key]);
  await show1(X, girl, "stand", 300, 1);
}
async function drink(X, to, key, sp, after, ms) {
  hold(X, to, key, sp, to.held[key].f, "drink", -2, -3);
  await show1(X, to, "drink", ms, to.d);
  hold(X, to, key, sp, after, "one", ...TAKEN[key]);
  await show1(X, to, "one", 400, to.d);
}
async function back(X, girl, from, key) {
  pose(X, from, "one", -1);
  await show1(X, girl, "carry", 100, 1);
  await pass(X, from, girl, key, "carry", ...GLASS_HOLD[key]);
  pose(X, from, from.who === "oldman" ? "stand" : "fold", -1);
  await wait(X, 300);
}
// the mother hands her child the small glass, and takes it back empty
async function childDrinks(X, v, child, sp) {
  hold(X, v, "small", sp, v.held.small.f, "low", -1, -2);
  await show1(X, v, "low", 200, 1);
  pose(X, child, "carry", -1);
  await pass(X, v, child, "small", "carry", -2, -3);
  await show1(X, v, "fold", 1400, 1);
  await show1(X, child, "drink", 1400, -1);
  hold(X, child, "small", sp, 0, "carry", -2, -3);
  await show1(X, child, "carry", 500, -1);
  await show1(X, v, "low", 200, 1);
  await pass(X, child, v, "small", "low", -1, -2);
  pose(X, child, "stand", -1);
}

// Visit: one visitor, received at the altar.
async function visitScene(X) {
  const { S, D, U, st, P, ctx } = X, room = U.room, d = room.data, who = P.who, wide = d.wide;
  const j = who === "neighbour" ? 3 : who === "oldman" ? 0 : 1;
  const a = altarState(ctx, st);
  const hot = ctx.band === "hot", cold = ctx.band === "freezing" || ctx.band === "cold" || ctx.family === "snow";
  const rain = ctx.family === "rain" || ctx.family === "storm";
  diaryMark(D, P.cell === 4 ? "dusk" : "vis", (st[P.cell === 4 ? "dusk" : "vis"] || 0) + 1);
  // the visitor stands close to the altar; on a narrow card the mother makes
  // room for her child between her and the card's end
  const gap = wide ? 34 : d.R < 210 ? 26 : 28;
  const vx = X.bx + X.ax + (wide ? 192 : Math.min(206, d.R - X.ax - 14) - (who === "mother" ? gap : 0));
  const girl = person(X, X.C, "girl", 74), v = person(X, X.C, who, 52), gran = wide ? person(X, X.C, "gran", 50) : null;
  const child = who === "mother" ? person(X, X.C, "child", 52) : null;
  await enter(X, girl, endL(X), ux(X, -6));
  pose(X, girl, "stand", 1);
  // 1. the visitor comes in at the door
  const door = endR(X) - 6;
  if (cold && !rain) shawlOn(X, v);
  let inside = null;
  if (rain) {
    hold(X, v, "shake", S.shake, 0, "shakeA", -11, -1);
    await enter(X, v, door + 6, wide ? Math.min(door - 30, vx + 40) : vx);
    for (let i = 0; i < 6; i++) {
      hold(X, v, "shake", S.shake, i % 2, i % 2 ? "shakeB" : "shakeA", -11, -1);
      await show1(X, v, i % 2 ? "shakeB" : "shakeA", 260, -1);
    }
    letGo(v, "shake", true);
    shawlOn(X, v);
    pose(X, v, "stand", -1);
    await wait(X, 300);
    inside = true;
  }
  // in file, each as far behind as they will stand: her child, then grandmother
  const lag = (px) => (px / v.speed) * 1000;
  const childIn = child ? wait(X, lag(gap)).then(() => enter(X, child, endR(X), vx + gap)) : null;
  if (childIn) childIn.catch(() => {});
  const vIn = inside ? go(X, v, vx) : enter(X, v, endR(X), vx);
  vIn.catch(() => {});
  const beside = child ? gap + 32 : 36;
  const gIn = gran ? wait(X, lag(beside) + 300).then(() => enter(X, gran, endR(X), vx + beside)) : null;
  if (gIn) gIn.catch(() => {});
  await vIn;
  if (childIn) await childIn;
  if (gIn) await gIn;
  if (child) pose(X, child, "stand", -1);
  if (gran) pose(X, gran, "fold", -1);
  if (hot) await fanned(X, v);
  // 2. she stands quietly before it
  await show1(X, v, "fold", 3000, -1);
  // 3. the girl ladles a glass
  const fill = async (k, key, sp) => {
    const big = key === "glass", x = big ? GLASS_X : SMALL_X;
    await ladleInto(X, girl, k, key, sp, () => {
      a.levels = a.levels.map((l, i) => (i === k ? Math.max(2, l - 1) : l));
      set(room, { st: { ...a } });
    });
    await go(X, girl, standFor("girl", "low", ux(X, x) + sp.w / 2 - 2, 1), false, 1);
    await show1(X, girl, "low", 300, 1);
    holdAt(X, girl, key, sp, big ? glassFrame(k) : 1, "low", spot(X, sp, x, 4));
    set(room, { [key]: false, [`${key}C`]: 0 });
    await wait(X, 250);
    hold(X, girl, key, sp, big ? glassFrame(k) : 1, "carry", ...GLASS_HOLD[key]);
    await show1(X, girl, "carry", 250, 1);
    diaryMark(D, "served", [...(X.D.st.served || []), k]);
  };
  // the glass goes back on its step as it is
  const putDown = async (key) => {
    const w = girl.held[key], x = key === "glass" ? GLASS_X : SMALL_X, side = child && !wide ? 1 : -1; // (from the side where nobody stands)
    await go(X, girl, standFor("girl", "low", ux(X, x) + w.sp.w / 2 - 2, side), true, side);
    holdAt(X, girl, key, w.sp, w.f, "low", spot(X, w.sp, x, 4));
    await show1(X, girl, "low", 350, side);
    set(room, { [key]: true, [`${key}C`]: w.f });
    letGo(girl, key);
    await wait(X, 200);
  };
  await fill(j, "glass", S.glass);
  // 4. the visitor takes it, drinks, hands it back
  await give(X, girl, v, "glass", S.glass);
  await drink(X, v, "glass", S.glass, cold ? glassFrame(j) : 0, hot ? 2200 : cold ? 700 : 1500);
  await back(X, girl, v, "glass");
  if (hot) {
    // a second glass is offered
    await putDown("glass");
    await fill(j, "glass", S.glass);
    await give(X, girl, v, "glass", S.glass);
    await wait(X, 1000);
    await drink(X, v, "glass", S.glass, 0, 900);
    await back(X, girl, v, "glass");
  }
  if (child) {
    await putDown("glass");
    await fill(2, "small", S.small);
    await give(X, girl, v, "small", S.small);
    await childDrinks(X, v, child, S.small);
    hold(X, v, "small", S.small, 0, "one", ...TAKEN.small);
    await back(X, girl, v, "small");
  }
  // the glass goes back on the step
  await putDown(girl.held.small ? "small" : "glass");
  if (who === "neighbour") {
    // and the visitor's hand on her cheek
    await go(X, girl, vx - 32, false, 1);
    await show1(X, girl, "stand", 300, 1);
    await show1(X, v, "cheek", 2000, -1);
    await show1(X, v, "fold", 400, -1);
  } else {
    await go(X, girl, vx - 44, false, 1);
    pose(X, girl, "stand", -1);
  }
  // 5. one more look at the altar, and out by the door in file:
  // grandmother sees them to it, the child before its mother
  await show1(X, v, "lookup", 1600, -1);
  await Promise.all([...[gran, child, v].filter(Boolean).map((b, i) => wait(X, i * 750).then(() => { b.speed = 55; return goOut(X, b, endR(X)); })),
    wait(X, wide ? 900 : 2600).then(() => goOut(X, girl, endL(X)))]);
  return true;
}
// a shawl over the shoulders (snow on it); she fans herself with her hand, then wipes her brow with her forearm
function shawlOn(X, v) {
  const c = FIGS[v.who];
  v.held.shawl = { sp: X.S.shawl, el: wearFrame(v.el, X.S.shawl, 0, 0, "shawl", X.ctx.family === "snow" ? 1 : 0), dx: (c.W >> 1) - 6, dy: c.torso - 1, still: true };
  follow(X, v, "stand");
}
async function fanned(X, v) {
  for (let i = 0; i < 6; i++) await show1(X, v, i % 2 ? "fanB" : "fanA", 240, -1);
  for (let i = 0; i < 4; i++) await show1(X, v, i % 2 ? "browB" : "browA", 420, -1);
}

// Still: nobody is visiting; grandmother on her chair, the girl at her feet.
async function stillScene(X) {
  const { S, U, st } = X, room = U.room, d = room.data;
  const a = altarState(X.ctx, st);
  const cx = chairX(d), gx = X.bx + cx + 12, setAt = gx + 20;
  const gran = person(X, X.C, "gran", 44), girl = person(X, X.C, "girl", 52);
  // (on a narrow card she reaches for the orange from the side away from the chair)
  const from = d.wide ? -1 : 1;
  const chairAt = [X.bx + cx - 2, X.by + FLOOR - S.chair.h + 2];
  // the chair lifted from where it stands, or about to stand there
  const lift = (x, dir) => { X.C.place(gran, x, X.leg.y, dir); holdAt(X, gran, "chair", S.chair, 0, "carry", [chairAt[0], chairAt[1] - 6]); };
  // grandmother brings her own chair, sets it down and sits
  lift(setAt, -1);
  const girlIn = wait(X, 400).then(() => enter(X, girl, endL(X), standFor("girl", "high", ux(X, ORANGE_X[3] + 4), from)));
  girlIn.catch(() => {});
  await enter(X, gran, endR(X), setAt, true);
  await show1(X, gran, "carry", 200, -1);
  holdAt(X, gran, "chair", S.chair, 0, "carry", chairAt);
  await wait(X, 350);
  set(room, { chair: cx });
  letGo(gran, "chair");
  await go(X, gran, gx, false, -1);
  await $(girlIn.then(() => true));
  await show1(X, gran, "crouch", 300, -1);
  await show1(X, gran, "sit", 400, -1);
  const held = a.oranges === 4, home = spot(X, S.orange, ORANGE_X[3] - 1, 14), back = girl.x;
  if (held) {
    await show1(X, girl, "high", 600, from);
    holdAt(X, girl, "orange", S.orange, FULL, "high", home);
    set(room, { held: true });
    await wait(X, 300);
  }
  await go(X, girl, gx - 50, held, 1);
  const rest = [FIGS.girl.W / 2 + 5, FIGS.girl.H - 11];
  if (held) hold(X, girl, "orange", S.orange, FULL, "carry", -6, -4);
  await show1(X, girl, "crouch", 300, 1);
  // the orange on the floor before her, a finger from flag to flag
  if (held) hold(X, girl, "orange", S.orange, FULL, "sit", rest[0], rest[1], { still: true });
  await show1(X, girl, "sit", 500, 1);
  for (let i = 0; i < 9; i++) await show1(X, girl, held ? `cnt${i % 3}` : "sit", 650, 1);
  await show1(X, girl, "sit", 300, 1);
  if (held) hold(X, girl, "orange", S.orange, FULL, "crouch", -4, -7);
  await show1(X, girl, "crouch", 300, 1);
  if (held) {
    pose(X, girl, "carry", 1);
    await go(X, girl, back, true, from);
    holdAt(X, girl, "orange", S.orange, FULL, "high", home);
    await show1(X, girl, "high", 600, from);
    set(room, { held: false });
    letGo(girl, "orange");
    await show1(X, girl, "high", 200, from);
  }
  await show1(X, gran, "crouch", 300, -1);
  pose(X, gran, "stand", -1);
  const girlOut = goOut(X, girl, endL(X));
  girlOut.catch(() => {});
  // and she takes the chair away with her
  await go(X, gran, gx - 24, false, 1);
  await show1(X, gran, "carry", 250, 1);
  holdAt(X, gran, "chair", S.chair, 0, "carry", chairAt);
  set(room, { chair: null });
  await wait(X, 250);
  lift(gran.x, 1);
  await wait(X, 200);
  await goOut(X, gran, endR(X), true);
  return girlOut;
}

// Candles: lit one by one the first dusk, later trimmed; at night she sleeps.
async function candlesScene(X) {
  const { run, S, U, D, P } = X, room = U.room;
  if (X.ctx.phase === "night") {
    await wait(X, 3500);
    set(room, { draught: true });
    await wait(X, 5000);
    set(room, { draught: false });
    return wait(X, 4000);
  }
  const gran = person(X, X.C, "gran", 50), c = FIGS.gran.W >> 1;
  const reach = (p) => 2 * (handsOf(FIGS.gran, p).f[0] - c);
  const order = [0, 1, 2, 3], poseFor = (i) => (i === 1 || i === 2 ? "high" : "low"), dirFor = (i) => (i < 2 ? 1 : -1);
  const stand = (i) => ux(X, CANDLE_AT[i][0] + 2) - dirFor(i) * (reach(poseFor(i)) + 12);
  if (P.light) {
    hold(X, gran, "taper", S.taper, 0, "carry", -1, -6);
    await enter(X, gran, endL(X), stand(0), true);
    for (const i of order) {
      await go(X, gran, stand(i), true, dirFor(i));
      const p = poseFor(i);
      hold(X, gran, "taper", S.taper, 0, p, -1, -6);
      await show1(X, gran, p, 900, dirFor(i));
      set(room, { candlesLit: i + 1, lit: true });
      await wait(X, 600);
      hold(X, gran, "taper", S.taper, 0, "carry", -1, -6);
      pose(X, gran, "carry", dirFor(i));
    }
    diaryMark(D, "lit");
    await show1(X, gran, "lookup", 1500, -1);
    return goOut(X, gran, endR(X));
  }
  // one has burnt too high: she trims its wick, and it stands steady again
  const trimAt = standFor("gran", "trim", ux(X, CANDLE_AT[1][0] - 3), 1);
  set(room, { trim: 1 });
  hold(X, gran, "snips", S.snips, 0, "carry", 0, -4);
  await enter(X, gran, endL(X), trimAt);
  await show1(X, gran, "carry", 400, 1);
  await show1(X, gran, "trim", 700, 1);
  for (let i = 0; i < 3; i++) {
    hold(X, gran, "snips", S.snips, 1, "trim", 0, -4);
    if (i === 1) set(room, { trim: 2 });
    await wait(X, 260);
    hold(X, gran, "snips", S.snips, 0, "trim", 0, -4);
    await wait(X, 260);
  }
  await wait(X, 500);
  await show1(X, gran, "carry", 300, 1);
  set(room, { trim: 0 });
  await show1(X, gran, "carry", 2200, 1);
  return goOut(X, gran, endL(X));
}

// Without a card wide enough: the four jars on the bottom edge, the girl
// behind them, a passer-by handed a glass.
async function bottom(X) {
  const { run, S } = X;
  if (!(await run.settle(8000))) throw STOP; // no pass starts while a dialog is open
  return castPass(run, { legs: null }, async (C) => {
    X.C = C;
    const y = innerHeight - 2, mid = Math.round(innerWidth / 2);
    X.leg = { c: { l: 0, r: innerWidth, top: y }, x0: 0, x1: innerWidth, y };
    const { D } = X, n = D.st.edge || 0, who = VISITORS[n % 3], f = X.ctx.family;
    diaryMark(D, "edge", n + 1); // the three take turns here too
    const girl = person(X, C, "girl", 66), v = person(X, C, who, 70), child = who === "mother" ? person(X, C, "child", 70) : null;
    // the passer-by is dressed for the weather too
    if (X.cold || f === "rain" || f === "storm") shawlOn(X, v);
    const thing = (sp, name, frame, x) => { const a = C.actor(sp, name); C.pose(a, frame, 1); C.place(a, x, y); return a; };
    const k = who === "neighbour" ? 3 : who === "oldman" ? 0 : 1, jarX = (j) => mid - 66 + j * 26, glassX = mid + 38;
    const jars = [0, 1, 2, 3].map((j) => thing(S.jar, "jar", jarFrame(j, 6), jarX(j)));
    // the ladle hangs on the rim of the first jar; the glass stands beyond the last
    const ladle = thing(S.ladle, "ladle", 0, jarX(0) - 11), cup = child ? "small" : "glass", sp = S[cup];
    C.place(ladle, ladle.x, y - 2);
    const glassOn = thing(sp, "cup", 0, glassX), end = [...jars, ladle, glassOn];
    const corner = (a) => [a.x - a.w / 2, a.y - a.h + 2], seen = (a, on) => { a.el.style.visibility = on ? "" : "hidden"; };
    for (const a of end) C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 700).catch(() => {});
    const home = standFor("girl", "dip", ladle.x, 1);
    await enter(X, girl, -20, home);
    const childIn = child ? wait(X, 300).then(() => enter(X, child, innerWidth + 20, mid + 120)) : null;
    if (childIn) childIn.catch(() => {});
    await enter(X, v, innerWidth + 20, mid + 86);
    if (childIn) await childIn;
    pose(X, girl, "stand", 1);
    if (X.ctx.band === "hot") await fanned(X, v);
    await show1(X, v, "fold", 1200, -1);
    // behind the jars she ladles one of the waters into the glass
    await show1(X, girl, "dip", 350, 1);
    holdAt(X, girl, "ladle", S.ladle, 0, "dip", corner(ladle));
    seen(ladle, false);
    await wait(X, 200);
    await go(X, girl, standFor("girl", "dip", jarX(k), 1), true, 1);
    hold(X, girl, "ladle", S.ladle, 0, "over", -2, -6);
    await show1(X, girl, "over", 300, 1);
    hold(X, girl, "ladle", S.ladle, 0, "dip", -2, 0);
    await show1(X, girl, "dip", 700, 1);
    C.pose(jars[k], jarFrame(k, 5), 1);
    hold(X, girl, "ladle", S.ladle, k + 1, "over", -2, -6);
    await show1(X, girl, "over", 400, 1);
    await go(X, girl, standFor("girl", "dip", glassX - 4, 1), true, 1);
    hold(X, girl, "ladle", S.ladle, k + 5, "dip", -2, child ? 1 : 0);
    await show1(X, girl, "dip", 400, 1);
    const full = child ? 2 : glassFrame(k);
    C.pose(glassOn, full, 1);
    await wait(X, 300);
    hold(X, girl, "ladle", S.ladle, 0, "carry", -2, -6);
    await go(X, girl, home, true, 1);
    holdAt(X, girl, "ladle", S.ladle, 0, "dip", corner(ladle));
    await show1(X, girl, "dip", 300, 1);
    letGo(girl, "ladle");
    seen(ladle, true);
    await go(X, girl, standFor("girl", "low", glassX, 1), false, 1);
    await show1(X, girl, "low", 300, 1);
    holdAt(X, girl, cup, sp, full, "low", corner(glassOn));
    seen(glassOn, false);
    await wait(X, 200);
    hold(X, girl, cup, sp, full, "carry", ...GLASS_HOLD[cup]);
    await give(X, girl, v, cup, sp);
    const left = !child && X.cold ? full : 0;
    if (child) {
      await childDrinks(X, v, child, sp);
      hold(X, v, cup, sp, 0, "one", ...TAKEN[cup]);
    } else await drink(X, v, cup, sp, left, 1500);
    await back(X, girl, v, cup);
    // the glass back beside the jars
    await go(X, girl, standFor("girl", "low", glassX, 1), true, 1);
    holdAt(X, girl, cup, sp, left, "low", corner(glassOn));
    await show1(X, girl, "low", 300, 1);
    C.pose(glassOn, left, 1);
    seen(glassOn, true);
    letGo(girl, cup);
    await show1(X, girl, "stand", 200, 1);
    await Promise.all([child, v].filter(Boolean).map((a, i) => wait(X, i * 600).then(() => goOut(X, a, innerWidth + 20))));
    await goOut(X, girl, -20);
    await Promise.all(end.map((a) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 700)));
    return true;
  });
}

const SCENES = { build: buildScene, flags: flagsScene, visit: visitScene, still: stillScene, candles: candlesScene };

// ---- one sequence
// the work table stands in the room while the altar is being made
const worksAt = (scene) => scene === "build" || scene === "flags";
async function play(run, ctx) {
  const U = run.vd || (run.vd = { room: null, win: null });
  const D = diaryOf(run, "vdDate");
  if (!(await run.settle(1500))) return;
  const P = planOf(ctx, D.st);
  const n = { ...(D.st.n || {}) };
  n[P.cell] = (n[P.cell] || 0) + 1;
  diaryMark(D, "n", n);
  const X = { run, ctx, U, D, P, S: sprites(), st: D.st, cold: ctx.band === "freezing" || ctx.band === "cold" || ctx.family === "snow" };
  try {
    if (P.scene === "sill") await sillScene(X);
    else {
      if (retire(U, "win")) await run.sleep(2100);
      const st = altarState(ctx, D.st), night = P.scene === "candles", lit = night && !P.light;
      const data = {
        st, phase: ctx.phase, family: ctx.family, wind: windOf(ctx) >= 2 ? 2 : 1, beads: ctx.band === "hot", cold: X.cold,
        win: windowFrame(ctx), sill: Math.max(0, 6 - st.pots), cat: false, lit: lit || (P.cell >= 4 && !!D.st.lit), candlesLit: lit || D.st.lit ? 4 : 0,
        ladle: LADLE_HOME, glass: true, small: true, trim: 0, glassC: 0, smallC: 0, lidOff: -1, table: null, onTable: null, chair: null, asleep: false, held: false, draught: false,
      };
      if (ctx.phase === "night") { data.lit = true; data.candlesLit = 4; }
      if (!worksAt(P.scene) && propLive(U.room) && U.room.data.table != null) { soften(X, "table", 0); soften(X, "stool", 0); await run.sleep(700); }
      const slept = propLive(U.room) ? !!U.room.data.asleep : null, room = roomOn(run, U, data);
      if (room && worksAt(P.scene)) set(room, { table: room.data.wide ? room.data.ax + 168 : room.data.R - 62 });
      if (!room) await bottom(X);
      else {
        if (ctx.phase === "night") {
          set(room, { asleep: true, chair: chairX(room.data) });
          if (slept === false) { soften(X, "asleep", 1); soften(X, "chair", 1); } // the dusk's room, its first night scene
        }
        await run.sleep(900);
        const b = firstBox(room);
        if (!b) await bottom(X);
        else {
          X.bx = b.x; X.by = b.y; X.ax = room.data.ax; X.minX = b.card.l + 14; X.doors = { l: b.x, r: b.x + room.data.R };
          const leg = { c: b.card, x0: b.card.l, x1: b.card.r, y: b.card.top - (b.card.cap ? 2 : 0) };
          if (!(await run.settle(8000))) throw STOP; // no pass starts while a dialog is open
          await castPass(run, { legs: [leg] }, async (C, legs) => {
            X.C = C; X.leg = legs[0];
            return SCENES[P.scene](X);
          });
          // what a halted scene left off its place goes back
          set(room, { ladle: LADLE_HOME, glass: true, small: true, glassC: 0, smallC: 0, lidOff: -1, onTable: null, held: false, draught: false, trim: 0, ...(ctx.phase === "night" ? {} : { chair: null }), st: altarState(ctx, D.st) });
        }
      }
    }
  } catch (e) { if (e !== STOP) throw e; }
  await run.sleep(1200);
}

defineSeason({
  id: "viernes-de-dolores-mx",
  name: "Viernes de Dolores",
  aka: ["Altar de Dolores"],
  since: "0.3.7",
  cultures: ["mexico"],
  region: "nationwide",
  date: DATE.westernEaster(-9),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the altar", id: "vd-room", min: 1 },
  },
  internals: {
    ART, VD_PAL, FIGS, POSES, PEOPLE, HANDS, JARS, ORANGES, IMAGE, PAPER, FLAGS, CANDLE, ONEFLAG, FLAGBUNCH, handsOf, loop2, SCENES, VISITORS, POT_X, ORANGE_X, JAR_X, sceneOf, planOf, altarState, sprites, windowFrame, SKIES,
  },
});
