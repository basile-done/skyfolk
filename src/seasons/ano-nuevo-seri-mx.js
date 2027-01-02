// ano-nuevo-seri-mx: Año Nuevo Seri, 30 June and 1 July (a hut of bent desert branches with blue, white and red ribbons on a pale beach, an island across the strait, women and girls in long plain skirts dancing a ring; the building, the games, the shared food, the embraces, the night of song, the washing at first light and the packing)
//
// The new year of the Comcaac of the Sonoran coast. The dress, the cheek
// paint and the ribboned huts are as the sources have them and no further; no
// flag, and the men wear plain clothes and no paint. Where the ring stands,
// who does what and the hours are mostly the show's own. A card of 330 px has
// the whole shore; one of 200 px the hut and three dancers; a narrower one a
// girl at a ribbon or the grandfather at the cactus; with no card wide enough
// the bottom of the screen is the beach.

// ---- the people
const SE_PAL = {
  ...PAL,
  s: "#b5764d", q: "#96603f", m: "#7b3f34", e: "#2a1a10", z: "#6a4430", h: "#241a17", y: "#8d8a88",
  M: "#4b67a6", W: "#37507f", N: "#ffffff", B: "#3f86e8", R: "#dd3f35", o: "#6d4f37", F: "#3a2a20", a: "#c9a15e", A: "#8a6a38",
};
const CW = 18; // a figure's grid, facing right
// h: rows; w: the waist row; J blouse or shirt, K skirt or trousers, T the ribbon trim.
const PEOPLE = {
  grandma: { h: 23, w: 12, woman: true, paint: 2, kerchief: true, hair: "y", J: "#7b49a8", K: "#2f7a4c", T: "#f2c53d", rug: "grey" },
  mother: { h: 24, w: 13, woman: true, paint: 2, hair: "h", J: "#c93b3b", K: "#2f62ad", T: "#ffffff", rug: "blue" },
  mother2: { h: 24, w: 13, woman: true, paint: 2, hair: "h", J: "#2f8a55", K: "#c93b3b", T: "#f2c53d", rug: "red" },
  young: { h: 24, w: 13, woman: true, paint: 2, hair: "h", J: "#e3b12c", K: "#2f62ad", T: "#c93b3b", rug: "blue" },
  girl12: { h: 20, w: 11, woman: true, paint: 1, hair: "h", J: "#2f62ad", K: "#e3b12c", T: "#c93b3b", rug: "red" },
  girl9: { h: 18, w: 10, woman: true, paint: 1, hair: "h", J: "#c93b3b", K: "#2f8a55", T: "#ffffff", rug: "grey" },
  girl7: { h: 15, w: 9, woman: true, paint: 1, hair: "h", J: "#2f8a55", K: "#d2453f", T: "#f2c53d", rug: "blue" },
  grandpa: { h: 24, w: 14, hat: true, old: true, hair: "y", J: "#ded6c4", K: "#6a5a49", T: "#6a5a49", rug: "blue" },
  father: { h: 25, w: 14, hat: true, hair: "h", J: "#7f8c99", K: "#3e4a5e", T: "#3e4a5e", rug: "red" },
  boy1: { h: 18, w: 11, hat: true, hair: "h", J: "#b9a27e", K: "#5b4b3c", T: "#5b4b3c", rug: "grey" },
  boy2: { h: 16, w: 10, hat: true, hair: "h", J: "#8fa58c", K: "#4a4f5c", T: "#4a4f5c", rug: "red" },
  visitor1: { h: 24, w: 14, hat: true, hair: "F", J: "#a9b3bd", K: "#5f5a52", T: "#5f5a52", rug: "red" },
  visitor2: { h: 23, w: 13, hair: "F", J: "#d8cdb8", K: "#77705f", T: "#77705f", trousers: true, rug: "blue" },
};
const dark = (hex, k = 0.72) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
// A blanket in the cold: one plain colour far from skin, its edge and its fold.
const RUGS = { grey: ["#8f99a3", "#c3cad1", "#66707b"], blue: ["#34497a", "#7187b8", "#22325a"], red: ["#8c3434", "#d8c0bd", "#642222"] };
// In fog the clothes are greyed, the skin keeps its warmth.
const greyed = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)), g = (c[0] + c[1] + c[2]) / 3; return "#" + c.map((v) => Math.round(v * 0.25 + (g * 0.7 + 50) * 0.75).toString(16).padStart(2, "0")).join(""); };
const palFor = (p, wet, fog) => {
  const see = fog ? greyed : (c) => c, J = see(wet ? dark(p.J) : p.J), K = see(wet ? dark(p.K) : p.K), rug = RUGS[p.rug || "grey"].map(see);
  return { ...SE_PAL, J, j: dark(J, 0.8), K, k: dark(K, 0.8), T: see(wet ? dark(p.T, 0.85) : p.T), M: see(SE_PAL.M), W: see(SE_PAL.W), Z: rug[0], Y: rug[1], X: rug[2] };
};
// The poses: the first four are the walk, 4 and 5 the walk with both hands full.
const F = { stepL: 0, stand: 1, stepR: 2, stand2: 3, carryL: 4, carryR: 5, two: 6, fwd: 7, up: 8, high: 9, open: 10, hug: 11, skirt: 12, skirtL: 13, skirtR: 14, sit: 15, sitHand: 16, sitSing: 17, lean: 18, kneel: 19, kneelFwd: 20, bend: 21, bend2: 22, shut: 23, sing: 24, look: 25, sitFwd: 26, point: 27, nod: 28, serve: 29, lift: 30, sitUp: 31, kneelHug: 32 };
const POSES = Object.keys(F).sort((a, b) => F[a] - F[b]);
const SITTING = ["sit", "sitHand", "sitSing", "lean", "sitFwd", "sitUp"], KNEELING = ["kneel", "kneelFwd", "serve", "kneelHug"];
// How far the head and body come down in a pose.
const dropOf = (p, pose) => (SITTING.includes(pose) ? p.h - 1 - (p.w + 3) : KNEELING.includes(pose) ? Math.max(0, p.h - 1 - (p.w + 5)) : 0);
// Where the two hands are, in the grid.
function handsOf(p, pose) {
  const d = dropOf(p, pose), w = p.w + d, sh = 8 + d;
  if (pose === "two" || pose === "carryL" || pose === "carryR") return [[7, w - 1], [10, w - 1]];
  if (pose === "fwd" || pose === "kneelFwd" || pose === "sitFwd") return [[4, w + 1], [16, sh + 2]];
  if (pose === "up") return [[4, w + 1], [15, 5]];
  if (pose === "high") return [[4, w + 1], [16, 2]];
  if (pose === "open") return [[1, sh - 2], [16, sh - 2]];
  if (pose === "hug") return [[16, sh + 3], [16, sh]];
  if (pose === "skirt" || pose === "skirtL" || pose === "skirtR") return [[3, w + 1], [15, w + 1]]; // both hands at the skirt
  if (pose === "sitHand") return [[4, w + 1], [15, w - 1]];
  if (pose === "sitUp") return [[4, w + 1], [15, w - 4]];
  if (pose === "point") return [[4, w + 1], [16, sh]];
  if (pose === "serve") return [[9, w], [16, sh - 1]];
  if (pose === "kneelHug") return [[16, sh + 4], [16, sh + 1]];
  if (p.woman && SITTING.includes(pose)) return [[8, w + 1], [12, w + 1]]; // both hands in the lap
  if (pose === "lift") return [[15, sh + 1], [16, sh + 4]];
  if (pose === "bend" || pose === "bend2") return [[13, p.h - (pose === "bend" ? 4 : 2)], [15, p.h - (pose === "bend" ? 4 : 2)]];
  return [[4, w + 1], [13, w + 1]];
}
// The cheek paint, a short line on each cheekbone and a dot under its outer
// end, a row of bare skin between it and the eye, nothing under the dot. It
// stays out on the cheeks: closer in, white under blue looks like a second
// pair of eyes. A girl's is blue with a red dot; a woman's has all three colours.
const PAINT = { 1: ["BB....BB", "R......R"], 2: ["RB....BR", "N......N"] };
// The head, its top row at (dx, dy). Looking up, it is tipped back: the face
// sits higher, the hair, hat or cloth shows only as an edge above it. Women
// and girls have a longer face, with room for the paint and a smile.
function headOn(g, p, dx, dy, mood, o) {
  const [P, H] = pen(g), at = (x, y, ch) => P(x + dx, y + dy, ch), row = (a, b, y, ch) => H(a + dx, b + dx, y + dy, ch);
  const up = mood === "look", fair = p.woman ? 1 : 0, ey = (up ? 2 : 3) - fair, my = (up ? 5 : 6) + fair;
  if (up) { row(5, 12, 0, p.hair); row(5, 12, 1, "s"); } else { row(6, 11, 0, p.hair); row(5, 12, 1, p.hair); if (fair) row(7, 10, 1, "s"); } // a woman's hair is parted in the middle
  for (let y = 2; y <= 5 + fair; y++) row(5, 12, y, "s");
  row(6, 11, 6 + fair, up ? "q" : "s");
  if (p.woman || p.trousers) {
    const end = p.woman ? p.w - 1 : 8;
    for (let y = up ? 1 : 2; y <= end; y++) {
      const out1 = o.wind && y > 4 ? o.wind * Math.min(3, y - 4) : 0;
      if (o.wind > 0) { at(4, y, p.hair); row(13, 13 + Math.max(0, out1), y, p.hair); }
      else if (o.wind < 0) { at(13, y, p.hair); row(4 + Math.min(0, out1), 4, y, p.hair); }
      else { at(4, y, p.hair); at(13, y, p.hair); if (p.woman && y > 5) { at(3, y, p.hair); at(14, y, p.hair); } }
    }
  } else for (let y = 2; y <= 3; y++) { at(4, y, p.hair); at(13, y, p.hair); }
  if (p.kerchief) { // a cloth over the head, tied under the chin; her grey hair shows under its edge
    if (up) row(5, 12, 0, "M"); else { row(6, 11, 0, "M"); row(4, 13, 1, "M"); row(6, 11, 1, p.hair); row(7, 10, 1, "s"); }
    for (let y = up ? 1 : 2; y <= 7; y++) { at(4, y, "M"); at(13, y, y > 2 ? "W" : "M"); }
    at(5, 7, "M"); at(12, 7, "W"); row(6, 11, 8, "M"); row(8, 9, 8, "W"); at(7, 9, "M"); at(10, 9, "M"); at(7, 10, "W"); at(10, 10, "W");
  }
  const eye = mood === "shut" || mood === "nod" ? "z" : "e";
  at(7, ey, eye); at(10, ey, eye);
  if (eye === "z") { at(6, ey, "z"); at(11, ey, "z"); }
  if (p.old) row(7, 10, my - 1, "y");
  row(8, 9, my, "m");
  if (mood === "sing" || mood === "nod") row(8, 9, my - 1, "m"); // singing
  else if (fair) { at(7, my - 1, "m"); at(10, my - 1, "m"); } // a smile
  const paint = o.paint ?? p.paint;
  if (paint) PAINT[p.paint].forEach((r, i) => { if (!i || paint >= 1) [...r].forEach((ch, x) => { if (ch !== ".") at(5 + x, ey + 2 + i, ch); }); });
  if (p.hat && up) { row(5, 12, 0, "a"); at(4, 1, "a"); at(5, 1, "A"); at(12, 1, "A"); at(13, 1, "a"); }
  else if (p.hat) { row(6, 11, 0, "a"); row(6, 11, 1, "A"); row(4, 13, 2, "a"); }
}
// An arm; down to row `under` it is beneath the blanket.
const armOn = (g, x0, y0, x1, y1, under = -1) => {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1), [P] = pen(g);
  for (let d = 0; d < 2; d++) for (let i = 0; i <= n; i++) { const y = Math.round(y0 + ((y1 - y0) * i) / n) + d; P(Math.round(x0 + ((x1 - x0) * i) / n), y, y <= under ? (d ? "X" : "Z") : "j"); }
};
function figure(p, pose, o = {}) {
  const g = grid(CW, p.h), [P, H, V] = pen(g), d = dropOf(p, pose), woman = p.woman, trousers = !woman;
  const step = pose === "stepL" || pose === "carryL" || pose === "skirtL" ? -1 : pose === "stepR" || pose === "carryR" || pose === "skirtR" ? 1 : 0;
  const sit = SITTING.includes(pose), kneel = KNEELING.includes(pose), bend = pose === "bend" || pose === "bend2", lift = pose === "skirt" || pose === "skirtL" || pose === "skirtR";
  const bx = bend ? 4 : 0, by = bend ? 4 : d;
  // the lower half
  if (sit && woman) { // the skirt spread over the folded legs, the knees forward
    const top = p.w + d + 1;
    H(4, 14, top, "K"); H(3, 16, top + 1, "K"); H(6, 13, top + 1, "k"); H(2, 15, top + 2, "T"); H(16, 17, top + 2, "F");
  } else if (sit || kneel) {
    const top = p.w + d + 1;
    for (let y = top; y < p.h; y++) H(Math.max(2, 5 - (y - top)), Math.min(15, 12 + (y - top) + (sit ? 1 : 0)), y, y === p.h - 2 ? "T" : "K");
    H(sit ? 14 : 3, sit ? 16 : 5, p.h - 1, "F");
    if (woman) V(8, top + 1, p.h - 3, "k");
  } else if (woman && !p.trousers) {
    const top = p.w + (bend ? 3 : 1), end = p.h - 2, n = Math.max(1, end - top);
    H(4, 13, p.w + 1, "J"); P(5, p.w + 1, "j"); P(8, p.w + 1, "j"); P(11, p.w + 1, "j"); // the frill
    for (let y = Math.max(top, p.w + 2); y <= end; y++) {
      const t = (y - top) / n, half = Math.round(4 + 2.4 * t), sw = Math.round((step + (o.wind || 0) * 1.4) * t);
      const x0 = 9 - half + sw, x1 = 8 + half + sw;
      if (lift && y > end - 3) { // the hem drawn up at both sides by the two hands
        if (y === end - 2) { H(x0, x1, y, "K"); H(x0, x0 + 2, y, "T"); H(x1 - 2, x1, y, "T"); } else if (y === end - 1) { H(x0 + 2, x1 - 2, y, "T"); }
        continue;
      }
      H(x0, x1, y, y === end - 1 ? "T" : "K");
      if (y < end - 1) P(8 + sw, y, "k");
    }
    // the feet under the hem; where the hands hold the skirt up a little, the hem is above them
    const l = step < 0 ? -2 : 0, rr = step > 0 ? 2 : 0;
    for (let y = lift ? p.h - 2 : p.h - 1; y < p.h; y++) { H(6 + l, 7 + l, y, "F"); H(10 + rr, 11 + rr, y, "F"); }
    if (lift) for (const [a, b] of [[2, 3], [15, 14]]) { V(a, p.w + 2, end - 3, "K"); V(b, p.w + 3, end - 3, "k"); }
  } else {
    const top = p.w + (bend ? 3 : 1), n = Math.max(1, p.h - 2 - top);
    H(6, 11, top, "K");
    for (let y = top; y <= p.h - 1; y++) {
      const t = Math.min(1, (y - top) / n), a = 6 + Math.round(step < 0 ? -2.4 * t : step > 0 ? 0.8 * t : 0), b = 10 + Math.round(step > 0 ? 2.4 * t : step < 0 ? -0.8 * t : 0), ch = y >= p.h - 1 ? "F" : "K";
      H(a, a + 1, y, ch); H(b, b + 1, y, y >= p.h - 1 ? "F" : "k");
    }
  }
  // the body
  const ty = 7 + by, wy = p.w + (bend ? 3 : d);
  for (let y = ty; y <= wy; y++) { const lean = bend ? Math.round(bx * (1 - (y - ty) / Math.max(1, wy - ty))) : 0; H(5 + lean, 12 + lean, y, "J"); }
  if (woman) { H(5 + bx, 12 + bx, ty + 2, "T"); P(9 + (bend ? 2 : 0), wy - 1, "T"); }
  else if (!o.cold) { P(9, ty + 1, "j"); P(9, ty + 3, "j"); H(6, 11, wy, "k"); }
  // a plain blanket in the cold, laid round both shoulders and held shut in front
  if (o.cold) for (let i = 0, n = Math.min(6, p.w - 5); i <= n; i++) {
    const y = ty + i, lean = bend ? Math.round(bx * (1 - i / 7)) : 0, x0 = i ? 3 : 4, x1 = i ? 14 : 13;
    H(x0 + lean, x1 + lean, y, i === n ? "Y" : "Z");
    if (i && i < n) { P(9 + lean, y, "X"); if (i > 1) { P(4 + lean, y, "X"); P(13 + lean, y, "X"); } }
  }
  const mood = pose === "shut" || pose === "lean" ? "shut" : pose === "sing" || pose === "sitSing" ? "sing" : pose === "nod" ? "nod" : pose === "look" ? "look" : "";
  headOn(g, p, bend ? bx + 1 : pose === "lean" ? 2 : pose === "look" ? 1 : 0, by + (pose === "nod" ? 2 : 0), mood, o);
  // the arms, the cuffs in the trim, the hands
  const hands = handsOf(p, pose), sh = 8 + by;
  const arm = (x0, y0, x1, y1) => armOn(g, x0, y0, x1, y1, o.cold ? ty + 5 : -1);
  const cuff = (x0, y0, x1, y1) => { arm(x0, y0, x1, y1); const cx = x1 > x0 ? x1 - 1 : x1 < x0 ? x1 + 1 : x1, cy = y1 > y0 + 1 ? y1 - 1 : y1 < y0 ? y1 + 1 : y1; if (woman) { P(cx, cy, "T"); P(cx, cy + 1, "T"); } H(x1, x1 + 1, y1, "s"); H(x1, x1 + 1, y1 + 1, "s"); };
  const [[lx, ly], [rx, ry]] = hands;
  if (bend) { cuff(11 + bx - 2, sh + 1, lx, ly); cuff(11 + bx, sh, rx, ry); }
  else if (pose === "up" || pose === "high") { cuff(4, sh, lx - 1, ly - 1); arm(12, sh, 15, sh + 1); cuff(15, sh + 1, rx - 1, ry); }
  else if (pose === "two" || pose === "carryL" || pose === "carryR") { arm(4, sh, 4, ly - 2); cuff(4, ly - 2, lx - 1, ly - 1); arm(13, sh, 13, ry - 2); cuff(13, ry - 2, rx, ry - 1); }
  else if (pose === "hug" || pose === "kneelHug") { cuff(11, sh + 1, lx - 1, ly); cuff(11, sh - 1, rx - 1, ry - 1); }
  else if (pose === "fwd" || pose === "kneelFwd" || pose === "sitFwd" || pose === "sitHand" || pose === "sitUp") { cuff(4, sh, lx - 1, ly - 1); cuff(12, sh, rx - 1, ry - 1); }
  else if (pose === "point") { cuff(4, sh, lx - 1, ly - 1); H(13, 15, sh, o.cold ? "Z" : "j"); H(13, 15, sh + 1, o.cold ? "X" : "j"); if (woman) { P(15, sh, "T"); P(15, sh + 1, "T"); } H(16, 17, sh, "s"); P(16, sh + 1, "s"); }
  else if (pose === "serve") { cuff(5, sh + 1, lx, ly); cuff(13, sh, rx, ry); }
  else if (pose === "lift") { cuff(11, sh - 1, lx, ly); cuff(11, sh + 1, rx, ry); }
  else if (pose === "open") { arm(4, sh + 1, 1, sh + 2); cuff(1, sh + 2, lx - 1, ly); arm(13, sh + 1, 16, sh + 2); cuff(15, sh + 2, rx, ry); }
  else { cuff(4, sh, lx - 1, ly - 1); cuff(13, sh, rx, ry - 1); }
  return out(g);
}
const sheetOf = (who, o) => ({ frames: POSES.map((pose) => figure(PEOPLE[who], pose, o)), pal: palFor(PEOPLE[who], o.wet, o.fog) });
// The nine-year-old before the paint and with only the line of it.
const NAMES = [...Object.keys(PEOPLE), "bare9", "line9", "boyBare"];
const castDefs = (o) => Object.fromEntries(NAMES.map((n) => {
  if (n === "bare9") return [n, sheetOf("girl9", { ...o, paint: 0 })];
  if (n === "line9") return [n, sheetOf("girl9", { ...o, paint: 0.5 })];
  if (n === "boyBare") { const p = { ...PEOPLE.boy2, hat: false }; return [n, { frames: POSES.map((pose) => figure(p, pose, o)), pal: palFor(p, o.wet, o.fog) }]; }
  return [n, sheetOf(n, o)];
}));

// ---- the shore's things
const TH_PAL = {
  ...PAL,
  b: "#8b6a46", a: "#5f442c", l: "#b08d63", e: "#5f7a4a", E: "#8aa070", g: "#43724c", G: "#2f5537", f: "#d6382f", h: "#efe8d8", H: "#c8bca0",
  i: "#8794aa", I: "#6a768e", j: "#a7b2c4", N: "#ffffff", B: "#2f7be0", R: "#d93a32", o: "#6b5240", t: "#b5643c", T: "#8a4526",
  d: "#c9913f", D: "#9a6a28", v: "#b9c9d4", V: "#7e93a3", c: "#e8dcc0", C: "#c3b18c", k: "#2e2620", y: "#ffd54a", Y: "#ff8a2a", A: "#8a6a38", S: "#b9b4aa", w: "#9cc4d6", u: "#8f8477", s: "#b5764d", n: "#eef4fa",
};
// The hut: a rounded open shelter of bent branches. step 0 a heap of cut branches, 1 two ribs, 2 four, 3 all.
const HW = 50, HH = 30;
function hutArt(step, sheet) {
  const g = grid(HW, HH), [P, H] = pen(g);
  if (step === 0) {
    for (let i = 0; i < 9; i++) line(g, 3 + ((i * 7) % 13), HH - 1 - (i % 4) * 2, 24 + ((i * 11) % 19), HH - 1 - ((i * 3) % 7), i % 2 ? "b" : "a");
    for (let i = 0; i < 22; i++) P(6 + ((i * 13) % 36), HH - 2 - ((i * 5) % 7), i % 2 ? "e" : "E");
    if (sheet) for (let y = HH - 11; y < HH - 2; y++) { const half = Math.round(20 * Math.sqrt(Math.max(0, 1 - ((HH - 2 - y) / 10) ** 2))); H(24 - half, 23 + half, y, y === HH - 3 || (y + half) % 7 === 0 ? "C" : "c"); } // a cloth tied over the heap
    return out(g);
  }
  const arc = (x0, x1, top, ch) => {
    const cx = (x0 + x1) / 2, rx = (x1 - x0) / 2;
    let last = null;
    for (let k = 0; k <= 24; k++) {
      const a = Math.PI * (1 - k / 24), x = Math.round(cx + rx * Math.cos(a)), y = Math.round(HH - 1 - (HH - 1 - top) * Math.sqrt(Math.sin(a)));
      if (last) line(g, last[0], last[1], x, y, ch);
      last = [x, y];
    }
  };
  arc(1, 48, 2, "a"); arc(3, 40, 4, "b");
  if (step >= 2) { arc(10, 46, 5, "b"); arc(8, 42, 2, "l"); }
  if (step >= 3) {
    arc(1, 48, 1, "b"); arc(4, 45, 3, "a");
    for (const [x0, y0, x1, y1] of [[5, 12, 20, 3], [30, 2, 45, 13], [14, 5, 36, 4], [2, 20, 9, 8], [47, 20, 40, 8]]) line(g, x0, y0, x1, y1, "l");
    for (let i = 0; i < 44; i++) { // dry leaves along the roof
      const a = Math.PI * (0.06 + 0.88 * ((i * 17) % 44) / 44), r = 1 - (i % 3) * 0.06, x = Math.round(25 + 23 * r * Math.cos(a)), y = Math.round(HH - 1 - (HH - 3) * r * Math.sqrt(Math.sin(a)));
      P(x, y, i % 2 ? "e" : "E"); P(x + 1, y, i % 3 ? "E" : "e");
    }
  }
  if (sheet) for (let y = 2; y < 13; y++) { const half = Math.round(23 * Math.sqrt(Math.max(0, 1 - ((13 - y) / 12) ** 2))); H(25 - half, 24 + half, y, y === 12 ? "C" : "c"); }
  return out(g);
}
// A ribbon an arm long: frames 0 1 lifting in the breeze, 2 3 straight out in the wind.
const ribbonArt = (ch) => [0, 1, 2, 3].map((f) => {
  const g = grid(11, 11), [P] = pen(g);
  for (let i = 0; i < 9; i++) {
    if (f < 2) { const x = 1 + Math.round(i * 0.3 + (f ? Math.sin(i / 1.6) : -Math.sin(i / 1.6 + 0.6) * 0.7)) + 1; P(x, i, ch); P(x + 1, i, ch); }
    else { const y = Math.round((f === 2 ? 0.25 : 0.4) * i + Math.sin(i / 1.4 + f) * 0.7); P(1 + i, y + 1, ch); P(1 + i, y + 2, ch); }
  }
  return out(g);
});
const RIBBONS = ["B", "N", "R"];
const HELD = ["ribHeldB", "ribHeldN", "ribHeldR"]; // one strip in a hand
// The island: long, low, mountainous.
function islandArt(w) {
  const h = 15, g = grid(w, h), [P] = pen(g);
  const top = (x) => { const t = x / (w - 1), edge = Math.min(1, t * 5, (1 - t) * 5); return h - 1 - Math.max(1, Math.round(edge * (6 + 4 * Math.sin(t * 9.4 + 1) + 2.4 * Math.sin(t * 27) + 1.2 * Math.sin(t * 61)))); };
  for (let x = 0; x < w; x++) { const y0 = Math.max(0, top(x)); for (let y = y0; y < h; y++) P(x, y, y === y0 ? "I" : y > h - 3 ? "j" : "i"); }
  return g.map((r) => r.join ? r.join("") : r);
}
// A tall columnar cactus, n rows high, with `left` of three red fruits on the
// tip of its near arm (the ones within reach of the pole); in snow white caps.
const armTop = (n) => Math.round(n * 0.28);
const nearFruit = (n, k) => [[6, armTop(n) + 1], [0, armTop(n) + 1], [3, armTop(n) - 2]][k]; // in the order they are knocked down
function cactusArt(n, left, snow) {
  const g = grid(22, n), [, H, V] = pen(g), trunk = (x, y0, y1) => { V(x, y0, y1, "G"); V(x + 1, y0, y1, "g"); V(x + 2, y0, y1, "g"); V(x + 3, y0, y1, "G"); H(x + 1, x + 2, y0 - 1, "g"); };
  trunk(9, 4, n - 1);
  const a = Math.round(n * 0.55), b = Math.round(n * 0.68), t = armTop(n), u = Math.round(n * 0.4);
  H(4, 9, a, "g"); H(4, 9, a + 1, "g"); H(5, 9, a + 2, "G"); trunk(2, t, a + 1);
  H(13, 17, b, "g"); H(13, 17, b + 1, "g"); H(13, 16, b + 2, "G"); trunk(16, u, b + 1);
  if (snow) for (const [x, y] of [[9, 3], [2, t - 1], [16, u - 1]]) { H(x, x + 3, y, "n"); H(x, x + 3, y + 1, "n"); }
  const berry = (x, y) => { H(x, x + 1, y, "f"); H(x, x + 1, y + 1, "f"); };
  berry(10, 1); berry(12, 3); berry(17, u - 3); berry(20, u);
  for (let k = 3 - left; k < 3; k++) berry(...nearFruit(n, k));
  if (snow) { H(10, 11, 0, "n"); H(17, 18, u - 4, "n"); }
  return out(g);
}
const allOf = (n) => Array.from({ length: n }, (_, i) => i);
const CACTI = [40, 46, 52, 58, 64, 70, 76], POLES = [36, 42, 48, 50], RODS = [24, 30, 36, 42, 48, 54, 60];
// The largest of the sizes (rows) that fits in px of height.
const fitOf = (sizes, px) => sizes.filter((n) => (n + 2) * 2 <= px).pop() || sizes[0];
// A sheet tied as a second roof, from the hut (or a pole of its own) to two poles.
const AWN_H = 30;
function awningArt(w, left) {
  const g = grid(w, AWN_H), [, H, V] = pen(g), posts = w > 40 ? [w >> 1, w - 4] : [w - 4];
  if (left) posts.push(2);
  for (const x of posts) { V(x, 1, AWN_H - 1, "b"); V(x + 1, 3, AWN_H - 1, "a"); }
  const span = w > 40 ? w / 2 : w;
  for (let x = 0; x < w; x++) { const y = 2 + Math.round(1.6 * Math.sin((Math.PI * (x % span)) / span)); V(x, y, y + 2, "c"); V(x, y + 3, y + 3, "C"); }
  H(0, 1, 2, "C");
  return out(g);
}
const bushArt = (green) => { const g = grid(20, 8), [P, H] = pen(g); for (let y = 1; y < 8; y++) H(Math.max(0, 7 - y * 2), Math.min(19, 12 + y * 2), y, y % 2 ? (green ? "g" : "e") : (green ? "e" : "E")); for (let i = 0; i < 12; i++) P(3 + ((i * 7) % 14), 1 + (i % 6), green ? "G" : "H"); P(9, 0, green ? "g" : "E"); return out(g); };
const POLE = (n) => { const g = grid(3, n), [, , V] = pen(g); V(1, 0, n - 1, "b"); V(2, 2, n - 1, "a"); return out(g); };
const BIRD = (() => { // the pelican asleep on a low stone, its neck folded, the long bill laid down its breast
  const g = grid(24, 21), [P, H, V] = pen(g);
  H(4, 19, 17, "S"); H(2, 21, 18, "S"); H(1, 22, 19, "S"); H(1, 22, 20, "V");
  for (const [a, b, y] of [[7, 15, 8], [5, 17, 9], [4, 18, 10], [3, 18, 11], [3, 18, 12], [3, 17, 13], [4, 16, 14], [6, 15, 15], [7, 14, 16]]) H(a, b, y, "o");
  H(5, 13, 10, "u"); H(4, 13, 11, "u"); H(3, 12, 12, "u"); H(0, 3, 12, "u"); H(1, 4, 13, "u"); H(4, 11, 13, "a"); H(4, 10, 14, "a");
  V(14, 4, 9, "u"); V(15, 3, 9, "u"); V(16, 5, 9, "o"); H(14, 17, 2, "u"); H(13, 18, 3, "u"); H(13, 18, 4, "u"); H(14, 17, 5, "u"); H(16, 17, 3, "k");
  V(18, 5, 13, "d"); V(19, 6, 12, "D"); V(17, 7, 12, "D"); P(18, 14, "D");
  return [out(g)];
})();
// A small fire in its ring of stones.
const FLAME = [["......y.....", ".....yYy....", "....yYYyy...", ".SS.yYYYYySS", "SVSSkkkkSSVS", ".SSVSSVSSSS."], [".....y......", "....yYyy....", "....yyYYy...", ".SSyYYYYy.SS", "SVSSkkkkSSVS", ".SSVSSVSSSS."]];
const BIGFLAME = [["......y.......", ".....yyYy.....", "....yYYYyy....", "....yYYYYYy...", ".SS.yYYYYYy.SS", "SVSSkkkkkkSSVS", ".SSVSSVSSVSSS."], [".......y......", "....yYyyy.....", "....yyYYYy....", "...yYYYYYy....", ".SS.yYYYYYy.SS", "SVSSkkkkkkSSVS", ".SSVSSVSSVSSS."]];
const LANTERN = [[".k.", "kkk", "kyk", "kYk", "kkk"], [".k.", "kkk", "kSk", "kSk", "kkk"]];
const PELICAN = (() => {
  const stand = (legs) => {
    const g = grid(18, 14), [P, H] = pen(g);
    H(3, 10, 5, "S"); H(2, 11, 6, "o"); H(3, 11, 7, "o"); H(4, 10, 8, "a"); H(0, 2, 6, "a");
    for (let y = 1; y <= 5; y++) H(10, 11, y, "u"); H(10, 12, 0, "u"); H(11, 12, 1, "u"); P(11, 1, "k"); H(13, 17, 1, "d"); H(13, 16, 2, "D"); H(12, 14, 3, "D");
    const [l, r] = legs; for (let y = 9; y <= 12; y++) { P(6 + Math.round(l * (y - 9) / 3), y, "d"); P(8 + Math.round(r * (y - 9) / 3), y, "d"); } H(6 + l, 7 + l, 13, "d"); H(8 + r, 9 + r, 13, "d");
    return out(g);
  };
  const fly = (up) => { // long wings spread, the bill ahead
    const g = grid(18, 14), [P, H] = pen(g);
    H(5, 11, 7, "o"); H(6, 11, 8, "o"); H(3, 5, 7, "a"); H(11, 12, 6, "u"); H(12, 13, 5, "u"); P(12, 5, "k"); H(14, 17, 5, "d"); H(14, 16, 6, "D");
    for (let i = 0; i < 6; i++) { const y = up ? 6 - i : 9 + (i >> 1); H(7 - i, 8 - i + 1, y, i > 3 ? "k" : "a"); H(9 + (i >> 2), 10 + (i >> 2), y, "a"); }
    return out(g);
  };
  return [stand([0, 0]), stand([-2, 2]), stand([2, -2]), fly(true), fly(false)];
})();
const PE = { stand: 0, a: 1, b: 2, up: 3, down: 4 };
const CLOTH = (() => { const g = grid(36, 4), [, H] = pen(g); H(2, 33, 0, "c"); H(1, 34, 1, "c"); H(0, 35, 2, "c"); H(0, 35, 3, "C"); return [out(g)]; })();
const BREAD = [[".dddd.", "dddddd", "dDddDd", ".DDDD."]];
// The pot of beans, with the ladle standing in it and without; the ladle empty and full; a plate empty and with beans.
const POT = [["......aa..", "......aa..", ".kkkkkaak.", "tttttttttt", ".TtttttTT.", "tttttttttT", "ttttttttTT", ".ttttttTT.", "..TTTTTT.."], ["..........", "..........", ".kkkkkkkk.", "tttttttttt", ".TtttttTT.", "tttttttttT", "ttttttttTT", ".ttttttTT.", "..TTTTTT.."]];
const LADLE = [["..a.", "..a.", "..a.", "aaa.", "aaa."], ["..a.", "..a.", "TTT.", "aaa.", "aaa."]];
const PLATE = [[".......", "SNNNNNS", ".SSSSS."], [".TtTtT.", "STtTtTS", ".SSSSS."]];
const FISH = [["..vvvv...v", "vvkvvvv.vv", "vVVVVVVVVv", "..VVVV...V", "bbbbbbbbbb", ".aaaaaaaa."]];
const FOLDED = [["........", "........", "cccccccc", "CCCCCCCC", "cccccccc", "CCCCCCCC"], [".NNNNNN.", "SSSSSSSS", "cccccccc", "CCCCCCCC", "cccccccc", "CCCCCCCC"]]; // the cloth, and with the plates on it
const LOAVES = [["..dddd..", ".dddddd.", ".DDDDDD.", "dddddddd", "dDddddDd", ".DDDDDD."]];
const HAT = [["a......a", "aa....aa", "AaaaaaaA", ".AAAAAA."]];
const FRUIT = [["ff", "ff"]]; // as large as those on the cactus
const BUNDLE = [[".h...h.", "..hCh..", "...C...", "..hhh..", ".hhhhH.", ".hhhHH.", "..HHH.."]]; // a cloth tied over something small, its two corners loose above the knot
const STICK = [[".......R", "......A.", ".....A..", "....A...", "..AA....", "AA......"]]; // one pixel thin, the colour at its tip
const FOAM = [0, 1].map((f) => { const g = grid(20, 3), [P] = pen(g); for (let x = 0; x < 20; x++) { const y = Math.round(1 + 0.9 * Math.sin((x + f * 6) / 3.1)); if ((x + f * 3) % 7 < 5) P(x, y, "N"); if (y < 2 && (x + f) % 3) P(x, y + 1, "w"); } return out(g); }); // a thin run of white with the wet under it
const BRANCH = (() => { const g = grid(26, 9), [P] = pen(g); for (let x = 0; x < 26; x++) { const y = 2 + Math.round(5 * ((x - 13) / 13) ** 2); P(x, y, "b"); P(x, y + 1, "a"); if (x % 4 === 1) { P(x, y - 1, "e"); P(x + 1, y - 2, "E"); } } return [out(g)]; })();
// The smallest lies down curled up, her head in a lap: on her way down, lying, and under the blanket.
const LYING = [0, 1, 2].map((f) => {
  const g = grid(24, 13), [P, H, V] = pen(g), x = f ? 0 : 5, y = f ? 1 : 0;
  for (let r = f ? 5 : 3; r <= 12; r++) { // her back, her knees drawn up, the hem round her feet
    const a = f ? 8 : 9 - Math.max(0, r - 8), b = f ? [14, 17, 19, 20, 21, 21, 21, 20][r - 5] : [14, 15, 16, 17, 18, 19, 20, 20, 19, 18][r - 3];
    H(a, b, r, f === 2 ? "Z" : r < (f ? 8 : 7) && !f ? "J" : "K");
    if (f === 1) { H(a, Math.min(b, 13), r, "J"); P(14, r, "T"); }
    if (f === 2) { P(b, r, "Y"); if (r > 7 && r < 12) P(15, r, "X"); }
  }
  if (!f) { H(8, 18, 7, "T"); H(10, 19, 11, "T"); H(17, 19, 12, "F"); } else if (f === 1) { V(20, 8, 11, "T"); H(20, 22, 12, "F"); H(9, 12, 9, "j"); } else H(9, 20, 12, "Y");
  const at = (c, r, ch) => P(c + x, r + y, ch), row = (a, b, r, ch) => H(a + x, b + x, r + y, ch);
  row(2, 7, 0, "h"); row(1, 8, 1, "h"); row(3, 6, 1, "s");
  for (let r = 2; r <= 6; r++) { row(1, 8, r, "s"); at(0, r, "h"); at(9, r, "h"); }
  at(0, 7, "h"); at(1, 7, "h"); row(2, 7, 7, "s");
  row(2, 3, 2, "z"); row(6, 7, 2, "z");
  PAINT[1].forEach((t, i) => [...t].forEach((ch, c) => { if (ch !== ".") at(1 + c, 4 + i, ch); }));
  at(3, 6, "m"); at(6, 6, "m"); row(4, 5, 7, "m");
  return out(g);
});
const NOTE = [["..ccc", "..c.c", "..c..", "ccc..", "ccc.."]];
const TALK = [["yy....", "..yy..", "......", "yyyy..", "......", "..yy..", "yy...."]];
const DROP = [[".v.", "vvv", "vNv", ".v."]];
const art = (frames, o) => ({ frames, pal: TH_PAL, ...o });
const ISLANDS = { islandS: 60, island: 92, islandL: 120 };
const THINGS = {
  ...Object.fromEntries([0, 1, 2, 3].map((s) => [`hut${s}`, art([hutArt(s, false)])])),
  hutSheet: art([hutArt(3, true)]), heapSheet: art([hutArt(0, true)]),
  ribB: art(ribbonArt("B")), ribN: art(ribbonArt("N")), ribR: art(ribbonArt("R")),
  ribHeldB: art([ribbonArt("B")[0]]), ribHeldN: art([ribbonArt("N")[0]]), ribHeldR: art([ribbonArt("R")[0]]),
  ...Object.fromEntries(Object.entries(ISLANDS).map(([n, w]) => [n, art([islandArt(w)], { ring: false })])),
  ...Object.fromEntries(CACTI.map((n) => [`cactus${n}`, art([0, 1].flatMap((snow) => [0, 1, 2, 3].map((left) => cactusArt(n, left, snow))))])),
  ...Object.fromEntries(POLES.map((n) => [`pole${n}`, art([POLE(n)])])), ...Object.fromEntries(RODS.map((n) => [`rod${n}`, art([allOf(n).map((y) => (y % 9 === 4 ? "ab" : "bb"))], { ring: false })])),
  awning: art([awningArt(54, false), awningArt(54, true)]), awningM: art([awningArt(46, false), awningArt(46, true)]), awningS: art([awningArt(28, false), awningArt(28, true)]),
  bush: art([bushArt(false)]), bushGreen: art([bushArt(true)]),
  flame: art(FLAME), bigflame: art(BIGFLAME), lantern: art(LANTERN), pelican: art(PELICAN), bird: art(BIRD), foam: art(FOAM, { ring: false }),
  cloth: art(CLOTH), bread: art(BREAD), loaves: art(LOAVES), pot: art([POT[0]]), potBare: art([POT[1]]), ladle: art([LADLE[0]]), ladleB: art([LADLE[1]]), plate: art([PLATE[0]]), beans: art([PLATE[1]]), fish: art(FISH), rug: art([["ZZZZZZZZ", "YYYYYYYY", "ZZZZZZZZ", "XXXXXXXX"]], { pal: { ...TH_PAL, Z: RUGS.blue[0], Y: RUGS.blue[1], X: RUGS.blue[2] } }), folded: art([FOLDED[0]]), foldedP: art([FOLDED[1]]), hat: art(HAT), fruit: art(FRUIT), bundle: art(BUNDLE), stick: art(STICK, { ring: false }),
  branch: art(BRANCH), note: art(NOTE), talk: art(TALK), grit: art([["..DD...dd", "DD..ddd..", "...d....D"]], { ring: false }), breath: art([[".VVV.", "VnnnV", ".VVV."]], { ring: false }), drop: art(DROP),
};
const things = lazyArt(THINGS);
const LYING_DEF = { lying: { frames: LYING, pal: palFor(PEOPLE.girl7, false) } };
const lying = lazyArt(LYING_DEF);
// One set of the cast for each look of the weather: wet, cold, and which side the wind takes the hair.
const CAST_ART = {};
for (const wet of [0, 1]) for (const cold of [0, 1]) for (const wind of [-1, 0, 1]) for (const fog of [0, 1]) {
  let defs = null;
  const key = `${wet}${cold}${wind}${fog}`, make = () => defs || (defs = castDefs({ wet, cold, wind, fog }));
  CAST_ART[key] = lazyArt(Object.fromEntries(NAMES.map((n) => [n, { get frames() { return make()[n].frames; }, get pal() { return make()[n].pal; } }])));
}

// ---- the story's choices (pure; the unit tests check it)
const DAY0 = { small: ["shore-before"], dawn: ["shore-before"], morning: ["building", "ribbons"], afternoon: ["dance", "games", "food", "embraces"], dusk: ["dance", "food"], night: ["night-song"] };
const DAY1 = { small: ["night-song"], dawn: ["first-light"], morning: ["dance", "games", "food"], afternoon: ["dance", "games", "food"], dusk: ["packing"], night: ["shore-after"] };
const cellOf = (ctx) => (ctx.phase === "night" ? (ctx.rising === true ? "small" : "night") : ctx.phase);
// Where no night comes, the song comes in the last light of 30 June.
const lastLight = (ctx) => !ctx.dayIndex && ctx.phase === "dusk" && ctx.lastPhase === "dusk";
const sceneOf = (ctx) => (lastLight(ctx) ? ["dance", "night-song"] : (ctx.dayIndex ? DAY1 : DAY0)[cellOf(ctx)] || ["dance"]);
// "A then B": the later ones stay at B; "in turn": round again.
const pickScene = (ctx, k) => { const list = sceneOf(ctx), then = lastLight(ctx) || (!ctx.dayIndex && ctx.phase === "morning"); return list[then ? Math.min(k, list.length - 1) : k % list.length]; };
function planOf(ctx) {
  const f = ctx.family, wind = windOf(ctx) === 2, t = ctx.temperature;
  const snow = f === "snow", cold = snow || (Number.isFinite(t) ? t < 8 : ctx.band === "freezing" || ctx.band === "cold");
  const rain = f === "rain", storm = f === "storm" || f === "exceptional";
  return {
    rain, storm, wind, snow, cold, fog: f === "fog",
    inside: rain || storm, // whoever sits, sits under a roof
    cloud: f === "cloudy" || f === "partly",
    hot: !cold && (Number.isFinite(t) ? t >= 28 : ctx.band === "hot"),
    fire: !lastLight(ctx) && !storm,
  };
}
// The shore on a card w px wide (pure): tier, and where things stand (px from
// the card's left). roof: the second roof in rain and storm, [left, width].
function stageOf(w) {
  if (w >= 330) {
    const ring = Math.max(160, Math.min(Math.round(w * 0.43), w - 190));
    return { tier: "wide", hut: 2, cactus: w - 46, bush: [98, w - 82], poles: [w - 156, w - 52], roof: [86, 112], rainRoof: [86, 96], bird: w - 138, ring, ...danceOf(w, 112, RING) };
  }
  if (w >= 200) return { tier: "mid", hut: 0, cactus: null, bush: [w - 46], poles: [w - 98, w - 8], roof: [84, 60], bird: 116, ring: 120, ...danceOf(w, 112, RING_MID) };
  return w >= 130 ? { tier: "narrow", hut: null, cactus: w - 46, bush: [w - 82], poles: [10, Math.max(80, w - 56)], roof: [6, 60], bird: 44 } : null;
}
// Where the dancers stand from `from` to the card's right end (pure): one open
// round, its two ends nearest to us, and everybody a place of their own; where
// the room is short, fewer come. Then who watches: two in the hut's shade, the
// others beside it, as many as there is room for.
const RING = ["grandma", "girl7", "mother2", "girl9", "mother", "girl12", "young"], RING_MID = ["grandma", "girl7", "girl12"];
const BODY = 28, NEAR = 22; // px a figure is wide; the least from one to the next
const ROUND = (u) => Math.round(13 * (1 - u * u)); // how far back the round goes, u -1 to 1 along it
function danceOf(w, from, names) {
  const room = w - 6 - from - BODY, n = Math.max(1, Math.min(names.length, Math.floor((room - 5) / NEAR) + 1)), wide = names.length > 3;
  const gap = n > 1 ? Math.max(NEAR, Math.min(wide ? (w < 430 ? 23 : 30) : 34, Math.floor((room - 6) / (n - 1)))) : 0, sway = Math.max(2, Math.min(8, Math.floor((room - gap * (n - 1)) / 2)));
  const first = w - 6 - BODY / 2 - sway - gap * (n - 1), slots = names.slice(0, n).map((who, i) => ({ who, x: first + i * gap, u: n > 1 ? (2 * i) / (n - 1) - 1 : 0 }));
  const side = [];
  for (let x = from + 15; x + 15 <= first - sway - BODY / 2; x += 28) side.push(x);
  return { slots, gap, sway, watch: wide ? [42, 74, ...side.slice(0, 4)] : [50] };
}

// ---- the shore, drawn: one box on a card, or a strip along the bottom of the screen
const BOX_H = 168;
// Where ribbons are tied to the hut, px in its picture: three at each side
// for the girls on their feet, six over the opening for the one who is lifted.
const HUT_SPOTS = [[92, 26], [86, 33], [96, 36], [7, 27], [14, 33], [4, 37], [46, 9], [57, 10], [67, 12], [77, 15], [34, 11], [23, 14]];
const LOW = 6, LIFTED = [6, 10, 11, 7, 8, 9]; // the first six are within reach from the ground; the others in the order she ties them
const LINE_N = 9, FREE = [1, 4, 7], MORNING = [0, 2, 3, 5, 6, 8]; // places on the line; three stay free until the embraces
const LINE_RIB = [2, 0, 1, 2, 1, 0, 1, 2, 0]; // the colour at each place: no two alike side by side
const knotX = (at, i) => at.poles[0] + ((at.poles[1] - at.poles[0]) * (i + 0.5)) / LINE_N;
const lowOf = (rows) => (rows + 2) * 2 - 37; // px the line is let down, to a girl's raised hand
const ribImg = (T, k, i, x, y, windy, attr) => frameHtml(T[["ribB", "ribN", "ribR"][k]], windy ? 2 + (i % 2) : i % 2, x, y, { attrs: `data-rib="${RIBBONS[k]}" data-from="${windy ? 2 : 0}" ${attr}` });
function shoreHtml(w, h, o) {
  const T = things(), at = o.at, y0 = h - 2; // the card's top edge
  const img = (sp, x, y, attrs = "", f = 0) => frameHtml(sp, f, Math.round(x), Math.round(y), { attrs });
  const div = (x, y, dw, dh, css, attrs = "") => `<div ${attrs} style="position:absolute;left:${x}px;top:${y}px;width:${dw}px;height:${dh}px;${css}"></div>`;
  let s = "";
  const fade = o.fog ? "filter:saturate(.25);opacity:.7;" : o.dark ? "filter:brightness(.6);" : "";
  const sea = o.dark ? "rgba(14,36,66,.78)" : "rgba(52,124,168,.5)";
  // the island across the strait, the sea, the sand
  if (!o.fog) {
    const isl = T[w >= 520 ? "islandL" : w >= 300 ? "island" : "islandS"];
    s += `<div data-se="island" style="position:absolute;left:${Math.round(w * 0.5 - isl.w / 2)}px;top:${y0 - 29 - isl.h}px;width:${isl.w}px;height:${isl.h}px;opacity:${o.dark ? ".8;filter:brightness(.4)" : ".62"}">${imgHtml(isl)}</div>`;
  }
  s += div(0, y0 - 31, w, 15, `background:${sea};`, 'data-se="sea"');
  const crests = o.storm ? 16 : o.wind ? 9 : 4;
  for (let i = 0; i < crests; i++) s += div(Math.min(w - 14, Math.round(((i + 0.4) * w) / crests)), y0 - 29 + ((i * 5) % 12) - (o.storm ? 3 : 0), o.storm ? 12 : 8, o.storm ? 4 : 2, "background:rgba(255,255,255,.85);border-radius:3px", 'data-se="crest"');
  s += div(0, y0 - 16, w, 18, `background:${o.snow ? "rgba(236,232,220,.92)" : o.rain ? "rgba(196,170,120,.9)" : "rgba(232,208,152,.9)"};${fade}`, 'data-se="sand"');
  for (let i = 0; i < w / 26; i++) s += div((i * 61) % Math.max(1, w - 4), y0 - 10 + ((i * 7) % 10), 3, 2, "background:rgba(150,120,80,.55)");
  // where the sea runs up the sand (the washing at first light)
  if (o.bay) { // along the card's edge, in front of the poles and the bushes
    const [b0] = o.bay, top = y0 - 6, n = Math.max(2, Math.round((w - b0 - 30) / 24)), step = (w - b0 - 30) / n;
    let d = `M${b0} ${y0 + 2} Q${b0 + 12} ${top + 1} ${b0 + 30} ${top}`;
    for (let i = 0; i < n; i++) d += ` q${step / 2} ${i % 2 ? 3 : -2} ${step} 0`;
    s += `<svg data-se="bay" width="${w}" height="${h}" style="position:absolute;left:0;top:0"><path d="${d} L${w} ${y0 + 2} Z" fill="${o.dark ? "#1b3350" : "#6c9fbb"}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2" opacity=".9"/></svg>`;
  }
  if (at) {
    let back = "";
    for (const x of at.bush || []) if (!o.fire || Math.abs(x + 22 - o.fire) > 46) back += img(o.rain ? T.bushGreen : T.bush, x, y0 - 29, `data-se="bush" data-green="${o.rain ? 1 : 0}"`);
    if (at.cactus != null) { const cac = T[`cactus${o.cn}`]; back += img(cac, at.cactus, y0 - 10 - cac.h, `data-se="cactus" data-fruit="${o.fruit}"`, o.fruit + (o.snow ? 4 : 0)); }
    s += `<div style="${fade}">${back}</div>`;
    if (at.hut != null) {
      const hut = T[!o.sheet ? `hut${o.hut}` : o.hut ? "hutSheet" : "heapSheet"];
      if (o.hut === 3) s += div(at.hut + 8, y0 - 6 - hut.h + 10, hut.w - 16, hut.h - 10, "background:rgba(86,60,38,.38);border-radius:50% 50% 0 0 / 80% 80% 0 0", 'data-se="inside"'); // the shade inside, see-through
      s += `<div style="${o.fog ? "filter:saturate(.5);" : ""}">${img(hut, at.hut, y0 - 6 - hut.h, `data-se="hut" data-step="${o.hut}" data-sheet="${o.sheet ? 1 : 0}"`)}</div>`;
      for (const i of o.rib) { const [x, y] = HUT_SPOTS[i]; s += ribImg(T, i % 3, i, at.hut + x - 6, y0 - 6 - hut.h + y, o.windy, `data-on="hut" data-spot="${i}"`); }
      if (o.hut === 3) for (const [k, x] of [[0, 30], [1, 66]]) {
        s += img(T.lantern, at.hut + x, y0 - 50, `data-se="lantern" data-lit="${o.lit ? 1 : 0}"`, o.lit ? 0 : 1);
        if (o.lit && !k) s += steadyGlowHtml(60, at.hut + 52, y0 - 42, { opacity: 0.8 });
        if (o.lit) s += steadyGlowHtml(26, at.hut + x + 5, y0 - 45);
      }
      for (let i = 0; i < o.spare; i++) s += img(T.branch, at.hut + 94 + i * 30, y0 - T.branch.h - 1, 'data-se="spare"');
    }
    if (o.awn) { const a = T[o.awn[1] > 105 ? "awning" : o.awn[1] > 70 ? "awningM" : "awningS"]; s += img(a, o.awn[0], y0 - 4 - a.h, 'data-se="awning"', at.hut != null && o.hut === 3 ? 0 : 1); }
    if (o.poles) {
      const pole = T[`pole${o.pn}`], [a, b] = at.poles, top = y0 - 8 - pole.h;
      s += img(pole, a - 5, top, 'data-se="pole"') + img(pole, b - 5, top, 'data-se="pole"');
      if (o.cord) { // the line, its ends running on the poles: let down to tie a ribbon, drawn up again
        const e = a + (b - a) * o.cord;
        s += `<div data-se="cord" style="position:absolute;left:0;top:0;width:${w}px;height:${h}px;transform:translateY(${o.drop}px)"><svg data-se="line" width="${w}" height="${h}" style="position:absolute;left:0;top:0;overflow:visible"><path d="M${a} ${top + 5} Q${(a + e) / 2} ${top + 5 + 8 * o.cord} ${e} ${top + 5}" fill="none" stroke="#5f442c" stroke-width="1.5"/></svg>`;
        for (const i of o.line) { const t = (i + 0.5) / LINE_N; s += ribImg(T, LINE_RIB[i], i, knotX(at, i) - 6, top + 3 + 16 * t * (1 - t), o.windy, `data-on="line" data-place="${i}"`); }
        s += "</div>";
      }
    }
    if (o.pelican) s += `<div style="${o.dark ? "filter:brightness(.85)" : fade}">${img(T.bird, at.bird, y0 - 2 - T.bird.h, 'data-se="bird"')}</div>`;
    if (o.mark) for (let i = 0; i < Math.round(5 * o.mark); i++) s += div(o.markX + 8 - i * 3, y0 - 14 + i * 3, 5, 3, "background:#7a5a30", 'data-se="mark"');
    if (o.fire) { const f = T[o.cold ? "bigflame" : "flame"], g = o.cold ? 64 : 44; s += steadyGlowHtml(g, o.fire, y0 - 8) + img(f, o.fire - f.w / 2, y0 - 1 - f.h, 'data-se="fire" data-from="0"'); }
    if (o.cloth) {
      const cx = o.clothX, c = T.cloth, d = o.potSide;
      if (o.cloth === 1) {
        s += img(c, cx - c.w / 2, y0 - c.h + 2, 'data-se="cloth"');
        if (o.pot) s += img(o.pot === 1 ? T.pot : T.potBare, cx + d * 20 - T.pot.w / 2, y0 - T.pot.h - 1, `data-se="pot" data-ladle="${o.pot === 1 ? 1 : 0}"`);
        for (let i = 0; i < o.plates; i++) s += img(T.plate, cx + d * 33 - T.plate.w / 2, y0 - T.plate.h + 1 - i * 3, 'data-se="plate"');
        if (o.fish) s += img(T.fish, cx - d * (o.fish === 2 ? 2 : 22) - T.fish.w / 2, y0 - T.fish.h, 'data-se="fish"');
        for (let i = 0; i < o.bread; i++) s += img(T.bread, cx + d * 2 - 6 - (i % 2) * 5, y0 - 10 - i * 4, 'data-se="bread"');
      } else s += img(T.folded, cx - d * 20 - T.folded.w / 2, y0 - T.folded.h, 'data-se="folded"');
    }
  }
  if (o.sheet && at && at.hut != null && o.hut >= 1) s += div(at.hut + 2, y0 - 30, 2, 26, "background:#8a7a5c");
  return s;
}
// What moves by itself in the picture, in step whenever it is drawn again.
const loops = (run, el, o) => {
  (el.sfLoops || []).forEach((a) => a.cancel());
  const T = things(), now = performance.now();
  const turn = (box, sp, ms) => { const a = run.loop(box.querySelector("img"), sp.w, ms, 2, +box.dataset.from); a.currentTime = now % ms; return a; };
  el.sfLoops = [
    ...[...el.querySelectorAll("[data-rib]")].map((box, i) => turn(box, T.ribB, o.windy ? 220 + (i % 3) * 30 : 700 + (i % 4) * 90)),
    ...[...el.querySelectorAll('[data-se="cord"]')].filter(() => o.slide).map((cord) => { const { from, to, t0, ms } = o.slide, a = run.fx(cord, [{ transform: `translateY(${from}px)` }, { transform: `translateY(${to}px)` }], { duration: ms, easing: "ease-in-out", fill: "forwards" }); a.currentTime = Math.min(ms, now - t0); return a; }), // the line on its way, also when somebody ties a ribbon meanwhile
    ...[...el.querySelectorAll('[data-se="fire"]')].map((box) => turn(box, T[o.cold ? "bigflame" : "flame"], 300)),
  ];
};

// ---- the people on the stage
const castKey = (X, dir) => `${X.P.inside ? 1 : 0}${X.P.cold ? 1 : 0}${X.P.wind ? (dir < 0 ? -1 : 1) : 0}${X.P.fog ? 1 : 0}`;
const sheet = (X, who, dir) => CAST_ART[castKey(X, dir)]()[who];
// the singer's name, written out for the self-test's conformance check
const ELDER = { name: "grandma" };
const HERO = { girl9: "girl9", bare9: "girl9", line9: "girl9", boyBare: "boy2" };
function person(X, who, x, y, dir = 1) {
  const { C, run, look } = X, sp = sheet(X, who, dir);
  const a = C.actor(sp, who === "grandma" ? ELDER.name : HERO[who] || who, {
    speed: X.P.storm ? 100 : 80, cycle: 440,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, sweat: false }),
  });
  a.who = who; a.key = castKey(X, dir);
  a.spec = PEOPLE[HERO[who] || who];
  a.el.dataset.who = HERO[who] || who;
  C.place(a, Math.round(X.left + x), y, dir);
  a.el.style.opacity = "0";
  X.all.push(a);
  if (X.P.cold) breathes(X, a);
  return a;
}
// A breath in the cold: a puff beside the mouth that drifts the way they
// look, and ahead of them while they walk.
function breathes(X, a) {
  let next = performance.now() + Math.random() * 1200, last = null;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, now };
    if (now < next || !shown(a.el)) return;
    next = now + 1800 + Math.random() * 600;
    const pace = was && now > was.now ? Math.min(60, (Math.abs(pos.x - was.x) / (now - was.now)) * 900) : 0;
    rise(X.run, X.run.stage, things().breath, pos.x + pos.d * 13, pos.top + 20 + dropOf(a.spec, a.el.dataset.pose) * 2, { up: 5, ms: 900, dx: pos.d * (7 + pace) });
  }, 150);
}
function pose(X, a, name, dir = a.d) {
  const key = castKey(X, dir);
  if (key !== a.key) { a.key = key; X.C.swap(a, CAST_ART[key]()[a.who]); }
  a.el.dataset.pose = name;
  X.C.pose(a, F[name], dir);
}
const swapTo = (X, a, who) => { a.who = who; a.el.dataset.who = HERO[who] || who; X.C.swap(a, CAST_ART[a.key]()[who]); };
const fadeTo = (X, a, to, ms = 400) => X.C.move(a.el, [{ opacity: +a.el.style.opacity || 0 }, { opacity: to }], ms);
const pause = (X, ms) => $(X.C.wait(ms));
// Walk to x (px from the card's left) at the row y; o: carry (both hands full), skirt, ms.
async function go(X, a, x, y = a.y, o = {}) {
  const C = X.C, to = Math.round(X.left + x), dir = to >= a.x ? 1 : -1;
  if (Math.abs(to - a.x) < 2 && Math.abs(y - a.y) < 2) return true;
  pose(X, a, "stand", dir);
  a.el.dataset.pose = o.carry ? "carry" : o.skirt ? "skirt" : "walk";
  a.carry = o.carry ? F.carryL : o.skirt ? F.skirtL : undefined;
  const ms = (Math.hypot(to - a.x, y - a.y) / (o.speed || a.speed)) * 1000, from = { x: a.x, y: a.y };
  C.cycle(a, o.carry ? F.carryL : o.skirt ? F.skirtL : 0, o.carry || o.skirt ? 2 : 4, o.speed > 100 ? 260 : 440, dir);
  const ok = await C.move(a.el, [C.at(a, from.x, from.y), C.at(a, to, y)], Math.max(200, ms), "linear");
  if (ok === false) return false;
  C.place(a, to, y, dir);
  pose(X, a, o.carry ? "two" : o.skirt ? "skirt" : "stand", dir);
  return true;
}
// Come in walking from a card's end (the side: -1 left, 1 right), fading in on the way.
async function come(X, a, x, y, side, wait = 0, o = {}) {
  const C = X.C, end = side < 0 ? 14 : X.w - 14;
  if (!(await C.wait(wait))) return false;
  C.place(a, Math.round(X.left + end), y, side < 0 ? 1 : -1);
  fadeTo(X, a, 1, 350);
  return go(X, a, x, y, o);
}
// Several from one end: the one with the farthest to go first, each a body behind the one before.
function comeAll(X, list, side, gap = 380) {
  const order = list.slice().sort((p, q) => (side < 0 ? q[1] - p[1] : p[1] - q[1]));
  return Promise.all(order.map(([a, x, y, then], i) => come(X, a, x, y, side, i * gap).then((ok) => { if (ok && then) pose(X, a, then[0], then[1]); return ok; })));
}
// Off the card's end, walking, fading as they get there.
function walkOut(X, a, side, o = {}) {
  const end = side < 0 ? 12 : X.w - 12, ms = (Math.abs(X.left + end - a.x) / (o.speed || a.speed)) * 1000;
  a.off = true;
  return Promise.all([go(X, a, end, a.y, o), X.C.wait(Math.max(0, ms - 500)).then((ok) => ok && fadeTo(X, a, 0, 500))]).then((r) => r.every((ok) => ok !== false));
}
const all = (list) => Promise.all(list).then((r) => { if (r.some((ok) => ok === false)) throw STOP; return true; });
// A thing in a hand (hand 0 or 1), or in front of both (2); → its element.
function hold(X, a, name, hand = 1, f = 0) {
  const sp = things()[name], h = handsOf(a.spec, a.el.dataset.pose in F ? a.el.dataset.pose : "two");
  const [hx, hy] = hand === 2 ? [(h[0][0] + h[1][0]) / 2, h[0][1]] : h[hand];
  return X.run.wear(a.el, sp, Math.round((hx + 2) * 2 - sp.w / 2), Math.round((hy + 2) * 2 - sp.h / 2), name);
}
const drop1 = (a, name) => a.el.querySelectorAll(`[data-look="${name}"]`).forEach((w) => w.remove());
const held = (a) => [...a.el.querySelectorAll("[data-look]")].map((w) => w.dataset.look).filter((n) => n in THINGS);
// Everybody still on the stage walks off by the nearer end of the card, with
// what they have in their hands; the stage itself stays as it is.
function goHome(X) {
  const here = X.all.filter((a) => a.who && !a.off && a.el.isConnected && shown(a.el));
  return all(here.map(async (a, i) => {
    if (!(await X.C.wait((i % 4) * 110))) return false;
    const has = held(a), side = X.exit || (a.x - X.left < X.w / 2 ? -1 : 1);
    pose(X, a, has.length ? "two" : "stand", side);
    if (has.length && !a.keeps) { has.forEach((n) => drop1(a, n)); has.forEach((n) => hold(X, a, n, 2)); }
    return walkOut(X, a, side, { carry: has.length > 0 });
  }));
}
const mouthOf = (X, a) => ({ x: a.x + a.d * 8, y: a.y - a.h + 16 + dropOf(a.spec, a.el.dataset.pose) * 2 });
const note = (X, a, n = 0) => { const m = mouthOf(X, a); rise(X.run, X.run.stage, things().note, m.x + 2 * a.d, m.y - 8, { up: 34, ms: 2200, dx: ((n % 3) - 1) * 4, op: 0.95 }); };
const talk = (X, a) => { const m = mouthOf(X, a); rise(X.run, X.run.stage, things().talk, m.x + 15 * a.d, m.y + 2, { up: 6, ms: 900, dx: a.d * 3 }); };
const setShore = (X, o) => { Object.assign(X.o, o); X.redraw(); };
// Something of the stage goes by a fade (an old line in the sand), then it is off the picture.
async function vanish(X, sel, patch) {
  for (const e of X.box().querySelectorAll(sel)) X.run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
  await pause(X, 520);
  setShore(X, patch);
}
// The line let down to a girl's raised hand, or drawn up again, slowly, hand
// over hand by those at the poles ([who, which way they look]).
const LINE_MS = 2400;
async function moveLine(X, drop, by = []) {
  X.o.slide = { from: X.o.drop, to: drop, t0: performance.now(), ms: LINE_MS };
  X.redraw();
  for (let i = 0; i < 6; i++) { by.forEach(([a, d]) => pose(X, a, i % 2 ? "two" : "high", d)); await pause(X, LINE_MS / 6); }
  X.o.slide = null;
  setShore(X, { drop });
  return true;
}
// A ribbon tied: held up where it goes, then it hangs there.
async function tie(X, a, k, dir, done) {
  pose(X, a, "high", dir);
  const strip = hold(X, a, HELD[k]);
  await pause(X, 620);
  done();
  strip.remove();
  await pause(X, 180);
  return true;
}
const yb = (X) => X.y - 9; // the back row

// ---- the dance
// Cloud: the grandfather and the grandmother look towards it over the desert, then say something to each other.
async function cloudTalk(X, grandpa, gran) {
  pose(X, grandpa, "look", 1); pose(X, gran, "look", 1);
  await pause(X, 1500);
  const d = gran.x > grandpa.x ? 1 : -1;
  pose(X, grandpa, "stand", d); pose(X, gran, "stand", -d);
  talk(X, grandpa);
  await pause(X, 900);
  talk(X, gran);
  await pause(X, 900);
}
// The round steps along with small quick steps, all one way and back again,
// each keeping the same room to the next; they look where they step.
async function ringDance(X, ring, ms) {
  const slow = X.P.hot ? 1.35 : 1, tick = Math.round(260 * slow), n = Math.round(ms / tick), last = ring.length - 1;
  const STEP = ["stepL", "stand", "stepR", "stand"], row = (d, x) => (d.y != null ? d.y : X.y - ROUND(last ? Math.max(-1, Math.min(1, d.u + ((x - d.x) * 2) / (last * X.at.gap))) : 1));
  const home = (d) => { C.place(d.a, Math.round(X.left + d.x), row(d, d.x), d.dir); pose(X, d.a, "stand", d.dir); }, { C } = X;
  for (let t = 0; t < n; t++) {
    ring.forEach((d, i) => {
      const k = t - (d.lag || 0), at = (q) => (q < 0 ? 0 : Math.round(X.at.sway * Math.sin((q * Math.PI) / 6))), go1 = t - Math.min(1, d.lag || 0), x = d.x + at(go1); // her feet may be late, her place never is
      const dir = d.look || d.nods ? d.dir : at(go1) >= at(go1 - 1) ? 1 : -1;
      pose(X, d.a, d.look ? "look" : d.nods ? (t % 4 < 2 ? "nod" : "sing") : STEP[((k % 4) + 4) % 4], dir);
      C.place(d.a, Math.round(X.left + x), row(d, x) - (!d.nods && k % 2 ? 2 : 0), dir);
      if (d.sings && t % 4 === 1) note(X, d.a, t >> 2);
    });
    if (X.tap) X.tap(t);
    await pause(X, tick);
  }
  ring.forEach(home);
  return true;
}
const WOMEN = ["grandma", "mother", "mother2", "young"], GIRLS = ["girl12", "girl9", "girl7"];
const make = (X, names, dir = 1) => names.map((n) => person(X, n, 0, X.y, dir));
// Everybody under the roofs (a storm): two rows, the singers behind. On a
// narrow card only the ones there is room for.
async function shelter(X, ms) {
  const tier = X.at.tier, wide = tier === "wide", left = X.o.awn ? X.o.awn[0] : 0;
  const back = make(X, wide ? ["visitor1", "grandpa", ...WOMEN, "father"] : tier === "mid" ? ["grandma", "grandpa"] : tier === "edge" ? ["grandma", "young"] : ["grandma"]);
  const front = make(X, wide ? ["boy2", ...GIRLS, "boy1", "visitor2"] : tier === "narrow" ? ["girl12"] : ["girl12", "girl7"]);
  const bx = wide ? allOf(7).map((i) => 17 + i * 27) : tier === "mid" ? [26, 78] : tier === "edge" ? [left + 18, left + 72] : [left + 15];
  const fx = wide ? allOf(6).map((i) => 31 + i * 27) : tier === "mid" ? [50, 104] : tier === "edge" ? [left + 45, left + 96] : [left + 43];
  const sings = back.filter((a) => a.spec.woman);
  await all([
    comeAll(X, back.map((a, i) => [a, bx[i], yb(X) - 2, [a.spec.woman ? "sitSing" : "sit", 1]]), -1, 240),
    comeAll(X, front.map((a, i) => [a, fx[i], X.y + 1, ["sit", i < fx.length / 2 ? 1 : -1]]), 1, 240),
  ]);
  for (let t = 0; t < ms / 700; t++) {
    note(X, sings[t % sings.length], t);
    pose(X, sings[(t + 1) % sings.length], t % 2 && sings.length > 1 ? "sit" : "sitSing", 1);
    await pause(X, 700);
  }
  return true;
}
// A narrow card in the first rain: the grandmother sings under the sheet, the girl runs out with open hands.
async function rainNarrow(X) {
  const gran = person(X, "grandma", 0, X.y), girl = person(X, "girl12", 0, X.y), out = Math.min(X.w - 18, Math.max(96, (X.at.hut || 0) + X.at.roof[0] + X.at.roof[1] + 20));
  await all([comeAll(X, [[gran, 22, yb(X), ["sitSing", 1]], [girl, 50, X.y, ["stand", 1]]], -1, 300)]);
  for (let i = 0; i < 2; i++) { note(X, gran, i); await pause(X, 600); }
  await all([go(X, girl, out, X.y, { speed: 120 })]);
  for (let t = 0; t < 14; t++) { pose(X, girl, "open", 1); X.C.place(girl, girl.x, X.y - (t % 2 ? 4 : 0), 1); if (t % 3 === 0) note(X, gran, t); await pause(X, 300); }
  X.C.place(girl, girl.x, X.y, 1);
  pose(X, girl, "look", 1);
  await pause(X, 1800);
  await all([go(X, girl, 50, X.y)]);
  pose(X, girl, "sit", 1);
  for (let t = 0; t < 4; t++) { note(X, gran, t); await pause(X, 700); }
  return true;
}
async function dance(X) {
  const { C, at, P } = X;
  if (P.storm) return shelter(X, 11000);
  if (at.tier === "narrow") return girlRibbon(X);
  if (P.rain && at.slots.length < 2) return rainNarrow(X); // room for one on the open sand
  const wide = at.tier === "wide", sitY = (i) => (wide && i > 1 ? X.y - 5 : yb(X) - 3);
  // who watches: a visitor and the grandfather in the hut, then a boy, the other visitor and more of the family beside it
  const WATCH = wide ? (P.rain ? ["visitor1", "grandpa"] : ["visitor1", "grandpa", ...(at.watch.length > 3 ? ["visitor2", "boy1"] : ["boy1"]), "father", "boy2"]) : ["grandpa"];
  const watch = WATCH.slice(0, at.watch.length).map((who, i) => ({ a: person(X, who, 0, X.y), x: at.watch[i], y: sitY(i) }));
  const names = at.slots.map((d) => d.who), folk = {};
  for (const n of [...names.filter((m) => WOMEN.includes(m)), ...names.filter((m) => GIRLS.includes(m))]) folk[n] = person(X, n, 0, X.y, -1); // the girls before the women
  const ring = at.slots.map((d) => ({ ...d, a: folk[d.who], dir: d.u < 0 ? 1 : -1, sings: d.who === "grandma", lag: d.who === "girl7" ? 1 : 0 }));
  const gran = folk.grandma, smallest = ring.find((d) => d.who === "girl7"), least = smallest.a, one = (n) => watch.find((d) => d.a.who === n), grandpa = one("grandpa").a;
  const guests = watch.filter((d) => /^visitor/.test(d.a.who)), host = one("boy1");
  const standing = (d) => [d.a, d.x, X.y - ROUND(d.u), ["stand", d.dir]];
  if (P.rain) { // the first rain: the women dance on in it, the girls run out to them from under the roofs with open hands
    const girls = ring.filter((d) => GIRLS.includes(d.who)), women = ring.filter((d) => !girls.includes(d)), from = at.hut + at.roof[0];
    await all([
      comeAll(X, women.map(standing), 1, 260),
      comeAll(X, watch.map((d) => [d.a, d.x, d.y, ["sit", 1]]), -1, 260),
      comeAll(X, girls.map((d, i) => [d.a, wide ? from + 20 + i * 30 : 88 + i * 30, X.y, ["stand", 1]]), -1, 220),
    ]);
    const out1 = all(girls.slice().reverse().map((d, i) => C.wait(900 + i * 350).then((ok) => ok && go(X, d.a, d.x, X.y - ROUND(d.u), { speed: 120 })).then((ok) => { if (ok) pose(X, d.a, "open", 1); return ok; })));
    await all([out1, ringDance(X, women, 5000)]);
    const granny = ring[0];
    granny.look = true; // the grandmother lifts her face to it
    const hop = (async () => { for (let t = 0; t < 10; t++) { girls.forEach((d, i) => C.place(d.a, d.a.x, X.y - ROUND(d.u) - ((t + i) % 2 ? 4 : 0), d.a.d)); if (!(await C.wait(300))) return false; } girls.forEach((d) => C.place(d.a, d.a.x, X.y - ROUND(d.u), d.a.d)); return true; })();
    await all([hop, ringDance(X, women, 3400)]);
    granny.look = false;
    await ringDance(X, women, 3600);
    return true;
  }
  // 1: the round takes its places; the men and boys sit in the hut's shade and beside it
  await all([
    comeAll(X, ring.map(standing), 1, 260),
    comeAll(X, watch.filter((d) => !guests.includes(d)).map((d) => [d.a, d.x, d.y, ["sit", 1]]), -1, 300),
  ]);
  pose(X, gran, "sing", 1);
  for (let i = 0; i < 3; i++) { note(X, gran, i); await pause(X, 600); }
  // 2 and 3: the steps; the smallest comes a half step behind and looks up at the grandmother, who nods to her and sings on; the grandfather keeps time on his knee
  X.tap = (t) => pose(X, grandpa, t % 2 ? "sitUp" : "sitHand", 1);
  await ringDance(X, ring, 4700);
  smallest.lag = 3; smallest.look = true; smallest.dir = -1;
  await ringDance(X, ring, 1300);
  ring[0].nods = true;
  await ringDance(X, ring, 2600);
  ring[0].nods = false; smallest.look = false; smallest.lag = 1;
  // 4: a boy gets up, waves the visitors in and shows them where to sit, on either side of the grandfather
  if (guests.length) {
    const welcome = (async () => {
      const come1 = () => guests.forEach((d, j) => { come(X, d.a, d.x, d.y, -1, (guests.length - 1 - j) * 420).then((ok) => { if (ok) { pose(X, d.a, "sit", 1); d.in = true; } }); });
      if (host) for (let i = 0; i < 8; i++) { pose(X, host.a, i % 2 ? "open" : "high", -1); if (i === 2) come1(); await pause(X, 300); }
      else come1();
      if (host) talk(X, host.a);
      while (!guests.every((d) => d.in)) await pause(X, 100);
      if (host) pose(X, host.a, "sit", 1);
      return true;
    })();
    await all([welcome, ringDance(X, ring, 6500)]);
  }
  await ringDance(X, ring, 3000);
  X.tap = null;
  // 5: the song ends, the round stands, the smallest claps by herself and her mother kneels down beside her and hugs her
  await pause(X, 700);
  for (let i = 0; i < 6; i++) { pose(X, least, i % 2 ? "hug" : "two", -1); await pause(X, 220); }
  const mum = folk.mother2;
  if (mum) {
    await all([go(X, mum, least.x - X.left + 22, least.y)]);
    pose(X, mum, "kneelHug", -1); pose(X, least, "hug", 1);
    await pause(X, 2000);
    pose(X, mum, "stand", -1); pose(X, least, "stand", 1);
  } else await pause(X, 900);
  if (P.cloud) { if (wide) await cloudTalk(X, grandpa, gran); else { pose(X, gran, "look", 1); pose(X, grandpa, "look", 1); await pause(X, 1800); } }
  return true;
}

// ---- the morning
async function building(X) {
  const { C, at, P, run } = X;
  if (at.hut == null) return P.storm ? shelter(X, 11000) : knockAlone(X);
  const wide = at.tier === "wide";
  const father = person(X, "father", 0, X.y), grandpa = person(X, "grandpa", 0, X.y), gran = wide ? person(X, "grandma", 0, X.y, -1) : null;
  const boys = wide ? make(X, ["boy1", "boy2"]) : [];
  const gx = P.inside ? at.hut + at.roof[0] + at.roof[1] - 15 : at.ring + 34, bx = P.inside ? 102 : 124, fy = X.y - 5; // the father bends down in the sand, not below it
  await all([come(X, father, 22, fy, -1), come(X, grandpa, 84, yb(X), 1), ...(gran ? [come(X, gran, gx, yb(X), 1, 300)] : [])]);
  let more = null;
  for (let step = 1; step <= 3; step++) {
    pose(X, father, "high", 1); pose(X, grandpa, "high", -1);
    hold(X, father, "branch"); hold(X, grandpa, "branch");
    if (step === 3 && X.o.spare) setShore(X, { spare: 0 }); // the boys' branches go into the roof
    await pause(X, 1100);
    bob(run, father, [0, 6, 0, 6, 0], 900); bob(run, grandpa, [0, 6, 0, 6, 0], 900);
    await pause(X, 900);
    pose(X, father, "two", 1); pose(X, grandpa, "two", -1);
    drop1(father, "branch"); drop1(grandpa, "branch");
    setShore(X, { hut: step });
    bob(run, father, [0, 4, 0], 500); bob(run, grandpa, [0, 4, 0], 500);
    await pause(X, 900);
    if (step === 1) { // the boys carry more and lay it down beside the men
      more = all(boys.map(async (b, i) => {
        pose(X, b, "two", -1);
        hold(X, b, "branch", 2);
        if (!(await come(X, b, bx + i * 42, X.y, 1, i * 600, { carry: true }))) return false;
        pose(X, b, "bend", -1);
        await pause(X, 350);
        drop1(b, "branch"); setShore(X, { spare: Math.max(X.o.spare, i + 1) });
        await pause(X, 250);
        pose(X, b, "stand", -1);
        return true;
      }));
    }
    if (step === 2) await more;
    if (step === 2 && gran) { pose(X, gran, "point", 1); talk(X, gran); }
  }
  if (gran) { pose(X, gran, "point", 1); talk(X, gran); }
  if (P.cloud) pose(X, grandpa, "look", 1);
  await pause(X, 2000);
  return true;
}
// The ribbons: the men set up the poles and run the line between them, let
// down low; each ribbon is tied by a girl who stands at its place; then the
// men draw the line up. In a later round of the same morning the hut and the
// line keep most of theirs. In rain and storm the line waits: only the hut
// is hung, and everybody is under the two roofs.
async function ribbons(X) {
  const { C, at, P } = X;
  if (at.hut == null) return P.storm ? shelter(X, 11000) : girlRibbon(X);
  const wide = at.tier === "wide", again = X.again && X.o.rib.length > 0, hx = at.hut, [a0, a1] = at.poles, low = lowOf(X.o.pn);
  if (again) await vanish(X, [...[6, 7, 8, 9, 10, 11].map((i) => `[data-spot="${i}"]`), ...[5, 6, 8].map((i) => `[data-place="${i}"]`)].join(), { rib: X.o.rib.filter((i) => i < LOW), line: X.o.line.filter((i) => ![5, 6, 8].includes(i)) });
  const hang = (i) => setShore(X, { rib: [...X.o.rib, i] }), onLine = (i) => setShore(X, { line: [...X.o.line, i] });
  const men = P.inside ? [] : make(X, ["father", "grandpa"], -1), [g12, g7, g9] = make(X, ["girl12", "girl7", again ? "girl9" : "bare9"], -1), young = person(X, "young", 0, X.y);
  let low1 = false, tied = 0, room = false;
  // who works the line, one at each pole; on a mid card there is room for one
  const crew = [[men[0], 1], [men[1], -1]].slice(wide ? 0 : 1), hold1 = (name) => crew.forEach(([m, dir]) => pose(X, m, name, dir));
  const poles = async () => {
    if (!again) {
      for (const m of men) { pose(X, m, "two", -1); m.keeps = true; const sp = things()[`pole${X.o.pn}`]; X.run.wear(m.el, sp, m.w / 2 - sp.w / 2, m.h - 2 - sp.h, "pole"); m.el.dataset.sfReach = String(Math.max(0, sp.h - m.h + 4)); }
      await all([come(X, men[0], a0, X.y - 8, 1, 0, { carry: true }), come(X, men[1], a1, X.y - 8, 1, 0, { carry: true })]);
      await pause(X, 300);
      setShore(X, { poles: true, drop: low, cord: 0 });
      men.forEach((m) => { m.el.querySelectorAll('[data-look="pole"]').forEach((w) => w.remove()); delete m.el.dataset.sfReach; pose(X, m, "high", 1); });
      await pause(X, 350);
      // the father walks the line over to the other pole
      const span = a1 - 20 - a0, walk = go(X, men[0], a1 - 20, X.y - 8);
      for (let i = 1; i <= 8; i++) { await pause(X, (span / men[0].speed) * 125); setShore(X, { cord: Math.min(1, (i * span) / 8 / (a1 - a0) + 0.06) }); }
      if (!(await walk)) throw STOP;
      pose(X, men[0], "high", 1); pose(X, men[1], "high", -1);
      await pause(X, 450);
      setShore(X, { cord: 1 });
      await all([go(X, men[1], Math.min(X.w - 14, a1 + 14), X.y - 8), wide ? go(X, men[0], a0 - 18, X.y - 8) : walkOut(X, men[0], 1)]);
    } else {
      await all([come(X, men[1], Math.min(X.w - 14, a1 + 14), X.y - 8, 1), ...(wide ? [come(X, men[0], a0 - 18, X.y - 8, 1)] : [])]);
      hold1("high");
      await moveLine(X, low, crew);
    }
    hold1("two");
    low1 = true;
    while (tied < 2) await pause(X, 120);
    hold1("high");
    await pause(X, 200);
    await moveLine(X, 0, crew);
    hold1("look");
    return true;
  };
  const atLine = async (g, places) => {
    if (P.inside) return g === g12 ? go(X, g, hx + 138, X.y) : true; // out of the way of the two at the opening
    while (!low1) await pause(X, 120);
    for (const i of places) {
      if (X.o.line.includes(i)) continue;
      const dir = i ? 1 : -1; // each at the left of the place, so that the two keep apart; at the first place the pole is there
      if (!(await go(X, g, knotX(at, i) - 16 * dir, X.y))) throw STOP;
      await tie(X, g, LINE_RIB[i], dir, () => onLine(i));
    }
    pose(X, g, "stand", 1);
    tied++;
    return true;
  };
  const atHut = async (g, spots, dir) => {
    for (const i of spots) {
      if (X.o.rib.includes(i)) continue;
      if (!(await go(X, g, hx + HUT_SPOTS[i][0] - 16 * dir, X.y))) throw STOP;
      await tie(X, g, i % 3, dir, () => hang(i));
    }
    pose(X, g, "stand", dir);
    return true;
  };
  // the smallest cannot reach: the young woman lifts her, along the opening
  const lifted = async () => {
    while (!room) await pause(X, 120); // once the eldest girl is done at that side of the hut
    await all([come(X, young, hx + 88, X.y, 1, 700), come(X, g7, hx + 62, X.y, 1, 400)]);
    pose(X, young, "stand", -1);
    if (X.o.rib.length < HUT_SPOTS.length) {
      pose(X, g7, "high", -1);
      await pause(X, 700);
      if (!(await go(X, young, hx + 84, X.y))) throw STOP;
      pose(X, young, "lift", -1);
      const up = X.y - 26;
      await $(C.move(g7.el, [C.at(g7, g7.x, X.y), C.at(g7, g7.x, up)], 600, "ease-out"));
      C.place(g7, g7.x, up, -1);
      g7.el.dataset.lifted = "1";
      for (const i of LIFTED) {
        if (X.o.rib.includes(i)) continue;
        const x = hx + HUT_SPOTS[i][0] + 16, ms = Math.max(250, Math.abs(X.left + x - g7.x) * 14), from = [g7.x, young.x], to = [Math.round(X.left + x), Math.round(X.left + x + 22)];
        pose(X, g7, "high", -1);
        C.cycle(young, F.lift, 1, 440, -1);
        await all([C.move(g7.el, [C.at(g7, from[0], up), C.at(g7, to[0], up)], ms), C.move(young.el, [C.at(young, from[1], X.y), C.at(young, to[1], X.y)], ms)]);
        C.place(g7, to[0], up, -1); C.place(young, to[1], X.y, -1);
        await tie(X, g7, i % 3, -1, () => hang(i));
      }
      await $(C.move(g7.el, [C.at(g7, g7.x, up), C.at(g7, g7.x, X.y)], 600, "ease-in"));
      C.place(g7, g7.x, X.y, -1);
      delete g7.el.dataset.lifted;
      pose(X, g7, "stand", 1); pose(X, young, "stand", 1);
    }
    return true;
  };
  await all([
    ...(P.inside ? [] : [poles()]),
    come(X, g12, hx + 108, X.y, -1).then((ok) => ok && atHut(g12, [0, 1, 2], -1)).then((ok) => { room = true; return ok && atLine(g12, wide ? [0, 2, 3] : MORNING.slice().reverse()); }),
    come(X, g9, hx + 30, X.y, -1, 300).then((ok) => ok && atHut(g9, [3, 4, 5], -1)).then(async (ok) => {
      if (!ok) return false;
      if (!wide) { tied++; return true; }
      return atLine(g9, [8, 6, 5]);
    }),
    lifted(),
  ]);
  if (!wide || again) { await pause(X, 1500); return true; }
  // the mother paints the nine-year-old's cheek with a small stick: a line,
  // then dots; the girl holds still, her eyes shut
  const px = P.inside ? at.hut + at.roof[0] + at.roof[1] - 32 : a0 - 20; // in rain and storm under the sheet
  await all([walkOut(X, young, -1), walkOut(X, g7, -1), walkOut(X, g12, -1), ...men.map((m) => walkOut(X, m, 1)), go(X, g9, px, X.y)]);
  const mum = person(X, "mother", 0, X.y);
  pose(X, g9, "stand", -1);
  await all([come(X, mum, px - 34, X.y, -1)]);
  pose(X, mum, "kneelFwd", 1);
  pose(X, g9, "shut", -1);
  // she kneels where the tip of the stick touches the near cheek
  const st = things().stick, left = (handsOf(mum.spec, "kneelFwd")[1][0] + 2) * 2 - 2, home = g9.x - 7 - (left + st.w - 1 - mum.w / 2);
  C.place(mum, home, X.y, 1);
  const brush = X.run.wear(mum.el, st, left, mum.h - (g9.h - 13), "stick");
  for (let i = 0; i < 12; i++) {
    C.place(mum, home + (i < 5 ? (i % 2) * 2 : i % 2 ? -2 : 0), X.y, 1); // one stroke over, then dots, lifted between
    if (i === 4) swapTo(X, g9, "line9");
    if (i === 9) swapTo(X, g9, "girl9");
    await pause(X, 330);
  }
  brush.remove();
  await pause(X, 260); // the stick is put away before the arm comes down
  pose(X, mum, "kneel", 1);
  pose(X, g9, "stand", -1);
  await pause(X, 900);
  return true;
}
// A narrow card: one girl lets the line down, ties its last three ribbons where she stands, and draws it up.
async function girlRibbon(X) {
  const { at, P } = X;
  if (P.storm) return shelter(X, 11000);
  if (P.rain) return rainNarrow(X);
  if (X.o.line.length > 6) await vanish(X, FREE.map((i) => `[data-place="${i}"]`).join(), { line: MORNING });
  const g = person(X, "girl12", 0, X.y, -1);
  const post = at.poles[0] + 16;
  await all([come(X, g, post, X.y, 1)]);
  pose(X, g, "high", -1);
  await pause(X, 400);
  await moveLine(X, lowOf(X.o.pn), [[g, -1]]);
  for (const i of FREE) {
    const dir = knotX(at, i) < 34 ? -1 : 1; // never past the card's end
    await all([go(X, g, knotX(at, i) - 16 * dir, X.y)]);
    await tie(X, g, LINE_RIB[i], dir, () => setShore(X, { line: [...X.o.line, i] }));
    pose(X, g, "stand", 1);
    await pause(X, 500);
  }
  await all([go(X, g, post, X.y)]);
  pose(X, g, "high", -1);
  await pause(X, 250);
  await moveLine(X, 0, [[g, -1]]);
  await all([go(X, g, at.poles[0] + 26, X.y)]);
  pose(X, g, "look", 1);
  await pause(X, 2200);
  return true;
}
// The grandfather knocks a red fruit from the cactus with his long pole; a
// boy catches it in his hat, or it falls in the sand and he picks it up.
async function knock(X, withBoy) {
  const { C, run, at } = X, T = things(), Y = X.y - 4;
  if (!X.o.fruit) return true; // none left within reach
  const gp = person(X, "grandpa", 0, Y), side = withBoy ? 1 : -1, gx = withBoy ? at.cactus - 64 : Math.max(20, at.cactus - 40);
  const cac = T[`cactus${X.o.cn}`], [fc, fr] = nearFruit(X.o.cn, 3 - X.o.fruit);
  const tip = { x: X.left + at.cactus + (fc + 2) * 2, y: X.y - 10 - cac.h + (fr + 2) * 2 };
  const hand = { x: X.left + gx + 16, y: Y + 2 - gp.h + 8 }, dx = tip.x - hand.x, dy = hand.y - tip.y, reach = Math.hypot(dx, dy);
  const rod = RODS.find((n) => n * 2 >= reach + 14) || RODS[RODS.length - 1], pole = T[`rod${rod}`], name = `rod${rod}`;
  const b = withBoy ? person(X, "boy2", 0, Y, 1) : null;
  pose(X, gp, "two", 1); gp.keeps = true;
  let stick = run.wear(gp.el, pole, gp.w / 2 + 8, gp.h - 4 - pole.h, name);
  gp.el.dataset.sfReach = String(Math.ceil(Math.max(pole.h - gp.h, reach - 8) + 8));
  await all([come(X, gp, gx, Y, side, 0, { carry: true }), ...(b ? [come(X, b, at.cactus - 22, Y, side, 0)] : [])]);
  if (b) { swapTo(X, b, "boyBare"); pose(X, b, "two", -1); hold(X, b, "hat", 2); } // off with the hat, held up in both hands
  pose(X, gp, "high", 1);
  stick.remove();
  const h = handsOf(gp.spec, "high")[1], ang = Math.round((Math.atan2(dx, dy) * 180) / Math.PI);
  stick = run.wear(gp.el, pole, (h[0] + 2) * 2 - pole.w / 2, (h[1] + 2) * 2 - Math.round(reach), name);
  stick.style.transformOrigin = `50% ${Math.round(reach)}px`;
  stick.style.transform = `rotate(${ang}deg)`;
  await pause(X, 400);
  for (let i = 0; i < 2; i++) {
    run.fx(stick, [{ transform: `rotate(${ang}deg)` }, { transform: `rotate(${ang - 7}deg)` }, { transform: `rotate(${ang + 2}deg)` }, { transform: `rotate(${ang}deg)` }], { duration: 560 });
    await pause(X, 700);
  }
  setShore(X, { fruit: X.o.fruit - 1 });
  const to = b ? { x: b.x, y: b.y - b.h + (handsOf(b.spec, "two")[0][1] + 1) * 2 } : { x: tip.x - 6, y: X.y - 5 };
  const upright = () => { pose(X, gp, "two", 1); stick.remove(); stick = run.wear(gp.el, pole, gp.w / 2 + 8, gp.h - 4 - pole.h, name); };
  X.run.later(350, () => { if (!C.halted) upright(); }); // the pole comes down while the fruit still falls
  const fell = await C.toss(T.fruit, 0, tip, to, 4, b ? 700 : 900, { mid: true, keep: true });
  if (fell === false) throw STOP;
  if (b) { hold(X, b, "fruit", 2); fell.remove(); bob(run, b, [0, -4, 0, -3, 0], 700); }
  await pause(X, b ? 1400 : 700);
  if (b) { await all([walkOut(X, b, 1, { carry: true }), C.wait(300).then((ok) => ok && walkOut(X, gp, 1, { carry: true }))]); return true; }
  await all([go(X, gp, Math.round(to.x - X.left) - 20, Y, { carry: true })]);
  pose(X, gp, "bend", 1);
  await pause(X, 450);
  hold(X, gp, "fruit"); fell.remove();
  await pause(X, 300);
  drop1(gp, "fruit"); pose(X, gp, "fwd", 1); hold(X, gp, "fruit");
  await pause(X, 1600);
  return true;
}
const knockAlone = (X) => (X.P.storm ? shelter(X, 11000) : X.P.rain ? rainNarrow(X) : X.o.fruit ? knock(X, false) : girlRibbon(X));

// ---- the games
async function games(X) {
  const { C, at, P, run } = X;
  if (at.tier === "narrow") return girlRibbon(X);
  const T = things(), wide = at.tier === "wide";
  const gp = P.inside ? null : person(X, "grandpa", 0, X.y, -1);
  const kids = make(X, wide ? ["girl7", "boy2", "girl9", "boy1", "girl12"] : ["girl7", "girl12"]), n = kids.length;
  if (gp) {
    const goal = X.w - (wide ? 96 : 62), row = (i) => (i % 2 ? yb(X) + 2 : X.y);
    await all([come(X, gp, goal + 14, X.y - 13, 1)]);
    // the line in the sand, drawn with his heel
    setShore(X, { markX: goal });
    for (let i = 1; i <= 5; i++) { pose(X, gp, i % 2 ? "stepL" : "stepR", -1); C.place(gp, X.left + goal + 14 - i * 2, X.y - 13 + i * 2, -1); setShore(X, { mark: i / 5 }); await pause(X, 260); }
    await all([go(X, gp, goal - 46, X.y - 13)]); // back from it, out of the way of those who run
    pose(X, gp, "stand", -1);
    const start = kids.map((a, i) => 16 + i * (wide ? 23 : 28));
    await all([comeAll(X, kids.map((a, i) => [a, start[i], row(i), ["stand", 1]]), -1, 220)]);
    // from one end of the beach to the other, past the line
    const race = (side) => all(kids.map((a, i) => go(X, a, side > 0 ? X.w - 18 - (n - 1 - i) * (wide ? 23 : 28) : start[i], row(i), { speed: (P.wind && side > 0 ? 84 : 122) + i * 5, skirt: a.who === "girl7" })));
    await race(1);
    kids.forEach((a, i) => { if (a.who !== "girl7") bob(run, a, [0, -5, 0], 400 + i * 40); });
    await pause(X, 1000);
    if (P.wind) await race(-1); // and back with it
    if (P.snow) { kids.forEach((a) => pose(X, a, "look", 1)); await pause(X, 1800); } // the white caps on the cactus
  } else await all([comeAll(X, kids.map((a, i) => [a, 20 + i * 34, X.y, ["stand", 1]]), -1, 220)]);
  // the ring of toss and catch; who drops it laughs and sits out
  const base = P.inside ? 22 : wide ? at.ring - 60 : 90, gap = P.inside ? (wide ? Math.round((at.roof[1] + at.roof[0] - 38) / 4) : 76) : wide ? 44 : 60;
  const mid = (n - 1) / 2, back = (i) => (P.inside || !wide ? (i % 2 ? yb(X) : X.y) : X.y - Math.round(13 * (1 - ((i - mid) / mid) ** 2)));
  if (gp) go(X, gp, Math.min(X.w - 20, base + (n - 1) * gap + 30), X.y - 13).then((ok) => { if (ok) pose(X, gp, "stand", -1); });
  await all(kids.map((a, i) => C.wait(i * 120).then((ok) => ok && go(X, a, base + i * gap, back(i))).then((ok) => { if (ok) pose(X, a, "stand", i <= mid ? 1 : -1); return ok; })));
  const handAt = (a) => { const h = handsOf(a.spec, "fwd")[1]; return { x: a.x + a.d * ((h[0] + 2) * 2 - a.w / 2), y: a.y + 2 - a.h + (h[1] + 2) * 2 }; };
  let holder = 0;
  pose(X, kids[0], "fwd");
  hold(X, kids[0], "bundle");
  const order = n > 2 ? [2, 4, 1, 3] : [1, 0, 1];
  for (let k = 0; k < order.length; k++) {
    const next = order[k], a = kids[holder], b = kids[next], last = k === order.length - 1;
    await pause(X, 350);
    const from = handAt(a);
    drop1(a, "bundle"); pose(X, a, "stand");
    pose(X, b, last ? "open" : "fwd");
    const to = last ? { x: b.x + b.d * 15, y: b.y - 8 } : handAt(b);
    const thing = await C.toss(T.bundle, 0, from, to, 30, 700, { mid: true, keep: true });
    if (thing === false) throw STOP;
    if (!last) { hold(X, b, "bundle"); thing.remove(); holder = next; continue; }
    await pause(X, 200);
    bob(run, b, [0, -4, 0, -4, 0, -4, 0], 900);
    for (let i = 0; i < 3; i++) { talk(X, b); await pause(X, 300); }
    pose(X, b, "sit");
    await pause(X, 1300);
    // the one who sits out takes it up and brings it along
    pose(X, b, "bend");
    await pause(X, 300);
    hold(X, b, "bundle"); thing.remove();
    await pause(X, 250);
    drop1(b, "bundle"); pose(X, b, "two"); hold(X, b, "bundle", 2);
  }
  return true;
}

// ---- the food
// Beans from the pot: the plate in her near hand, the ladle in the other, down into the pot, over, and emptied on the plate.
async function ladle(X, mum, dir) {
  const { run } = X, T = things();
  pose(X, mum, "serve", dir);
  setShore(X, { plates: Math.max(0, X.o.plates - 1), pot: 2 });
  hold(X, mum, "plate", 0);
  const h = handsOf(mum.spec, "serve")[1], put = (name) => run.wear(mum.el, T[name], (h[0] + 2) * 2 - 6, (h[1] + 2) * 2 - 4, "ladle");
  const turn = (el, kf, ms) => { run.fx(el, kf.map(([x, y]) => ({ transform: `translate(${x}px,${y}px)` })), { duration: ms, easing: "ease-in-out", fill: "forwards" }); return pause(X, ms); };
  const l = put("ladle");
  await turn(l, [[0, -6], [0, 3]], 420);
  l.src = T.ladleB.url;
  await turn(l, [[0, 3], [0, -8], [-12, -8], [-12, -1]], 620);
  drop1(mum, "plate"); hold(X, mum, "beans", 0);
  l.src = T.ladle.url;
  await turn(l, [[-12, -1], [-12, -8], [0, -8], [0, 2]], 420);
  l.remove();
  setShore(X, { pot: 1 });
  drop1(mum, "beans");
  return true;
}
async function food(X) {
  const { C, at, P } = X;
  if (at.tier === "narrow") return knockAlone(X);
  const T = things(), wide = at.tier === "wide", inside = P.inside;
  const cx = inside ? (wide ? 82 : 62) : wide ? Math.max(176, at.ring + 12) : Math.min(124, X.w - 106);
  const d = inside && !wide ? 1 : -1; // the side of the pot, where the first share is handed out
  const helpers = make(X, ["girl12", "young"], -1);
  const m1 = person(X, "mother", 0, X.y), m2 = person(X, "mother2", 0, X.y, -1), mP = d < 0 ? m1 : m2, mC = d < 0 ? m2 : m1;
  // everything is brought: the pot, the cloth with the plates, the bread and the fish
  const load = (a, name) => { pose(X, a, "two", a.d); hold(X, a, name, 2); return a; };
  load(mP, "pot"); load(mC, "foldedP"); if (wide || !inside) load(helpers[0], "loaves"); load(helpers[1], "fish");
  const row = yb(X) - 4, behind = [cx + d * 12, cx - d * 12]; // the two helpers stand behind the cloth, between the mothers
  await all([
    come(X, mP, cx + d * 36, X.y, d, 0, { carry: true }), come(X, mC, cx - d * 36, X.y, -d, 0, { carry: true }),
    come(X, helpers[0], behind[0], row, d, 900, { carry: wide || !inside }), come(X, helpers[1], behind[1], row, -d, 900, { carry: true }),
  ]);
  const fruit = wide && !inside ? knock(X, true) : Promise.resolve(true); // a fruit from the cactus, caught in a hat, meanwhile
  const plates = wide && !inside ? 3 : 1;
  Object.assign(X.o, { clothX: cx, potSide: d, bread: 0, fish: 0, pot: 0, plates: 0 });
  pose(X, mC, "kneelFwd", d); drop1(mC, "foldedP"); setShore(X, { cloth: 2 });
  await pause(X, 450);
  setShore(X, { cloth: 1 });
  await pause(X, 350);
  pose(X, mP, "kneelFwd", -d); drop1(mP, "pot"); setShore(X, { pot: 1, plates });
  drop1(helpers[0], "loaves"); pose(X, helpers[0], "stand", d); setShore(X, { bread: wide ? (inside ? 1 : 3) : inside ? 0 : 1 });
  await pause(X, 350);
  drop1(helpers[1], "fish"); pose(X, helpers[1], "stand", -d); setShore(X, { fish: inside && !wide ? 2 : 1 }); // 2: in the middle, with no bread there
  await pause(X, 350);
  pose(X, mP, "kneel", -d); pose(X, mC, "kneel", d);
  // A share handed over: both hands at it, then it is the other's. who: a name
  // (they come for it) or somebody who is there already; seat: where they sit
  // down with it; without one they stay where they are.
  const share = async (mum, who, thing, seat) => {
    const here = typeof who !== "string", sits = here && who.el.dataset.pose === "sit";
    const side = here ? (who.x < mum.x ? -1 : 1) : mum === m1 ? -1 : 1; // served from the side away from the cloth
    const r = here ? who : person(X, who, 0, X.y, -side);
    const meet = (a, p) => (handsOf(a.spec, p)[1][0] + 2) * 2 - a.w / 2;
    const rx = Math.max(16, mum.x - X.left + side * (meet(mum, "kneelFwd") + meet(r, "fwd") - 2));
    const take = async () => {
      if (thing === "beans") return ladle(X, mum, mum === m1 ? 1 : -1);
      pose(X, mum, "kneelFwd", mum === m1 ? 1 : -1);
      await pause(X, 500);
      hold(X, mum, thing);
      setShore(X, thing === "bread" ? { bread: Math.max(0, X.o.bread - 1) } : { fish: 0 });
      await pause(X, 400);
      drop1(mum, thing);
      return true;
    };
    await all([here ? true : come(X, r, rx, X.y, side), take()]);
    pose(X, mum, "kneelFwd", side);
    hold(X, mum, thing);
    pose(X, r, sits ? "sitFwd" : "fwd", -side);
    await pause(X, 700);
    hold(X, r, thing); drop1(mum, thing);
    await pause(X, 450);
    pose(X, mum, "kneel", side);
    drop1(r, thing); pose(X, r, "two", seat ? side : -side); if (!sits) hold(X, r, thing, 2);
    r.el.dataset.given = thing;
    if (seat) await all([go(X, r, seat[0], seat[1], { carry: true })]);
    if (seat || sits) {
      pose(X, r, "sit", r.x - X.left < cx ? 1 : -1);
      drop1(r, thing);
      const sp = T[thing];
      X.run.wear(r.el, sp, r.w / 2 + 2 - sp.w / 2, r.h - 12 - sp.h / 2, thing);
    }
    return r;
  };
  const [girl, young] = helpers;
  // first the grandmother, then the visitors, then everybody
  if (wide && inside) {
    const gran = person(X, "grandma", 0, X.y);
    await all([come(X, gran, m1.x - X.left - 30, X.y, -1)]);
    pose(X, gran, "sit", 1);
    await share(m1, gran, "beans");
    await share(m2, "visitor2", "fish", [m2.x - X.left + 53, row]);
    await share(m2, "visitor1", "bread", [m2.x - X.left + 30, X.y]);
    await share(m1, girl, "bread");
  } else if (wide) {
    await share(m1, "grandma", "beans", [28, row]);
    await all([share(m1, "visitor1", "beans", [64, row]), fruit.then(() => share(m2, "visitor2", "fish", [X.w - 62, row]))]);
    await all([share(m1, girl, "bread"), share(m2, young, "bread")]);
    await walkOut(X, await share(m2, "father", "bread"), 1, { carry: true });
  } else if (inside) {
    await share(m2, "grandma", "beans", [m2.x - X.left + 30, X.y]);
    await all([walkOut(X, young, -1)]);
    const guest = person(X, "visitor1", 0, X.y);
    await all([come(X, guest, behind[1], row, -1)]);
    await share(m2, guest, "fish");
    await pause(X, 1000);
  } else {
    await share(m1, "grandma", "beans", [Math.min(22, m1.x - X.left - 32), row]);
    await share(m2, "visitor1", "fish", [Math.min(X.w - 18, m2.x - X.left + 46), row]);
    await share(m1, girl, "bread");
    await pause(X, 1000);
  }
  await fruit;
  await pause(X, 1200);
  // what is over is put together and carried off
  pose(X, mP, "kneelFwd", -d); pose(X, mC, "kneelFwd", d);
  await pause(X, 350);
  setShore(X, { pot: 0 }); pose(X, mP, "two", d); hold(X, mP, "pot", 2);
  await pause(X, 400);
  setShore(X, { cloth: 2 });
  await pause(X, 450);
  setShore(X, { cloth: 0 }); pose(X, mC, "two", -d); hold(X, mC, "folded", 2);
  await pause(X, 400);
  return true;
}

// ---- the embraces
async function embraces(X) {
  const { C, at, run, P } = X;
  if (at.tier === "narrow") return girlRibbon(X);
  const wide = at.tier === "wide", a1 = at.poles[1], low = lowOf(X.o.pn);
  const girls = make(X, ["girl7", "girl9", "girl12"], 1); // at the three free places
  const grandpa = wide ? person(X, "grandpa", 0, X.y, -1) : null;
  if (!P.storm) {
    if (X.o.line.length > 6) await vanish(X, FREE.map((i) => `[data-place="${i}"]`).join(), { line: MORNING });
    const spots = FREE.map((i) => knotX(at, i) - 16);
    await all([...girls.map((a, i) => come(X, a, spots[i], X.y, 1, (2 - i) * 260)), ...(grandpa ? [come(X, grandpa, a1 + 16, X.y - 8, 1, 800)] : [])]);
    // the line is let down for them, and drawn up when the last three are on it
    const puller = grandpa || girls[2], toPole = grandpa ? a1 + 16 : a1 - 16, face = grandpa ? -1 : 1;
    if (!grandpa) await all([go(X, puller, toPole, X.y)]);
    pose(X, puller, "high", face);
    await pause(X, 250);
    await moveLine(X, low, [[puller, face]]);
    pose(X, puller, "two", face);
    if (!grandpa) await all([go(X, puller, spots[2], X.y)]);
    for (let i = 0; i < 3; i++) { await tie(X, girls[i], LINE_RIB[FREE[i]], 1, () => setShore(X, { line: [...X.o.line, FREE[i]] })); await pause(X, 250); pose(X, girls[i], "stand", 1); }
    if (!grandpa) await all([go(X, puller, toPole, X.y)]);
    pose(X, puller, "high", face);
    await pause(X, 200);
    await moveLine(X, 0, [[puller, face]]);
    await all(girls.map((a, i) => go(X, a, spots[i] - 12, X.y))); // a step back
    girls.forEach((a) => pose(X, a, "look", 1));
    pose(X, puller, "stand", -1);
    await pause(X, 1000);
  }
  // everybody stands; then everybody embraces everybody. Pairs take turns in depth, a gap between them.
  const packed = wide && P.storm; // all under the roofs: fewer come, and each pair has its place
  const groups = packed
    ? [["grandma", "young"], ["grandpa", "boy2"], ["mother", "visitor1"]]
    : wide
      ? [["grandma", "young"], ["grandpa", "boy2"], ["mother", "visitor1"], ["father", "boy1"], ["mother2", "visitor2"]]
      : [["grandma", "mother"]];
  const span = (X.w - 24) / (wide ? 6 : 3), last = packed ? 3 : wide ? 5 : 2;
  const centre = (i) => (packed ? 32 + i * 46 : P.inside && !wide ? [32, 0, 100][i] : Math.round(12 + span * (i + 0.5))), row = (i) => (i % 2 ? X.y : yb(X) - 4);
  const there = new Set([...(P.storm ? [] : girls), ...(grandpa && !P.storm ? [grandpa] : [])]);
  const list = [...groups.map((names, i) => [names.map((n) => (n === "grandpa" ? grandpa : person(X, n, 0, X.y))), i]), [packed ? [person(X, "mother2", 0, X.y), girls[0]] : girls, last]];
  const place = ([folk, i], gap) => folk.map((a, j) => [a, centre(i) + (j - (folk.length - 1) / 2) * gap, row(i), ["stand", j < folk.length / 2 ? 1 : -1]]);
  const meet = (groupsNow, gap) => all(groupsNow.flatMap((g) => place(g, gap)).map(([a, x, y, p]) => go(X, a, x, y).then((ok) => { if (ok) pose(X, a, p[0], p[1]); return ok; })));
  const spot = list.flatMap((g) => place(g, g[0].length > 2 ? 22 : 26)), fresh1 = spot.filter(([a]) => !there.has(a));
  const half = X.w / 2;
  await all([
    ...spot.filter(([a]) => there.has(a)).map(([a, x, y, p]) => go(X, a, x, y).then((ok) => { if (ok) pose(X, a, p[0], p[1]); return ok; })),
    comeAll(X, fresh1.filter(([, x]) => x < half), -1, 250), comeAll(X, fresh1.filter(([, x]) => x >= half), 1, 250),
  ]);
  const pairs = list.filter(([f]) => f.length === 2);
  for (let k = 0; k < 2; k++) {
    await meet(pairs, 18);
    list.forEach(([folk]) => folk.forEach((a, j) => { pose(X, a, "hug", j < folk.length / 2 ? 1 : -1); bob(run, a, [0, 2, 0, 2, 0], 1600); }));
    await pause(X, 2200);
    list.forEach(([folk]) => folk.forEach((a, j) => pose(X, a, "stand", j < folk.length / 2 ? 1 : -1)));
    await meet(pairs, 26);
  }
  await pause(X, 500);
  return true;
}

// ---- the night, the dawn, the packing, the quiet shore
async function night(X) {
  const { C, at, P } = X;
  if (P.storm) return shelter(X, 11000);
  const wide = at.tier === "wide", narrow = at.tier === "narrow";
  const women = make(X, wide ? WOMEN : ["grandma"]), girls = make(X, wide ? GIRLS : narrow ? [] : ["girl12"]);
  const step = X.w >= 366 ? 30 : 26, seat = (k) => 22 + k * step;
  const wx = wide ? [0, 2, 4, 6].map(seat) : [34], gx = wide ? [seat(1), seat(3), seat(5)] : [66]; // the smallest has the place beside her mother for lying down
  const mum = women[2], [g12, g9, g7] = girls;
  if (wide && !P.cold) { pose(X, mum, "two", 1); hold(X, mum, "rug", 2); } // the mother brings a blanket for her; in the cold she has her own
  await all([comeAll(X, [...women.map((a, i) => [a, wx[i], yb(X), ["sit", 1]]), ...[g12, g9].slice(0, girls.length).map((a, i) => [a, gx[i] - (i ? 5 : 0), X.y - 3, ["lean", i ? 1 : -1]]), ...(g7 ? [[g7, gx[2], X.y - 3, ["sit", -1]]] : [])], -1, 260)]);
  let sleeper = null;
  if (X.o.fire) X.exit = -1; // nobody walks past the fire
  const sl = lying().lying;
  if (wide) { // the smallest lies down with her head in a lap, and the blanket is laid over her
    if (!P.cold) { drop1(mum, "rug"); hold(X, mum, "rug", 2); }
    pose(X, g7, "lean", -1);
    await pause(X, 900);
    sleeper = C.actor(sl, "sleeper");
    C.place(sleeper, mum.x + 23, X.y - 1, 1);
    sleeper.w = sl.w;
    g7.el.style.opacity = "0";
    X.all.push(sleeper);
    if (!P.cold) {
      await pause(X, 260);
      C.pose(sleeper, 1, 1);
      await pause(X, 900);
      drop1(mum, "rug");
    }
    C.pose(sleeper, 2, 1);
  }
  for (let t = 0; t < 16; t++) {
    const s = women[t % women.length];
    women.forEach((a) => pose(X, a, a === s || a === women[(t + 2) % women.length] ? "sitSing" : "sit", 1));
    note(X, s, t);
    women.forEach((a, i) => { if (a !== mum || !sleeper) C.place(a, a.x, yb(X) - ((t + i) % 2), a.d); });
    await pause(X, 700);
  }
  if (sleeper) { // she is woken, the blanket taken off her, and she goes along
    if (!P.cold) {
      C.pose(sleeper, 1, 1);
      hold(X, mum, "rug", 2);
      await pause(X, 700);
      C.pose(sleeper, 0, 1);
      await pause(X, 260);
    }
    sleeper.el.remove();
    g7.el.style.opacity = "1";
    pose(X, g7, "sit", -1);
    await pause(X, 400);
  }
  return true;
}
async function firstLight(X) {
  const { C, at, run } = X;
  if (X.P.storm) return shelter(X, 11000);
  const wide = at.tier === "wide", mid = at.tier === "mid";
  const gran = person(X, "grandma", 0, X.y), others = make(X, wide ? ["mother", "mother2", "young", "girl12", "girl9", "girl7"] : mid ? ["mother", "girl12"] : []);
  const edge = X.y - 7, [, gx] = X.o.bay, step = wide ? 26 : 28, xs = others.map((a, i) => gx - 34 - i * step);
  await all([comeAll(X, [[gran, gx, edge, ["stand", 1]], ...others.map((a, i) => [a, xs[i], edge - (i % 2 ? 4 : 0), ["stand", 1]])], -1, 340)]);
  // small waves run in over their feet, and over the grandmother's hands when she bends to them
  const foam = [gran, ...others].map((a, i) => { const f = C.actor(things().foam, "wave"); C.place(f, a.x + (i ? 0 : 6), a.y + 2, 1); f.el.style.opacity = "0"; X.all.push(f); return f; });
  const lap = (t) => foam.forEach((f, i) => { const on = (t + i) % 3; C.pose(f, t % 2); C.place(f, f.x, f.y, 1); fadeTo(X, f, on === 2 ? 0.55 : 1, 300); });
  for (let t = 0; t < 3; t++) { lap(t); await pause(X, 400); }
  for (let i = 0; i < 12; i++) {
    pose(X, gran, i % 4 < 2 ? "bend2" : "bend", 1);
    lap(i);
    if (i % 4 === 2) for (const dx of [12, 20]) rise(run, run.stage, things().drop, gran.x + dx, gran.y - 8, { up: 8, ms: 600, dx: dx > 15 ? 4 : -3 });
    await pause(X, 430);
  }
  pose(X, gran, "stand", 1);
  for (let t = 0; t < 6; t++) { if (t < 4) { pose(X, gran, t % 2 ? "stepL" : "stepR", 1); } lap(t); await pause(X, 430); } // and her feet
  pose(X, gran, "stand", 1);
  await pause(X, 700);
  await all(foam.map((f) => fadeTo(X, f, 0, 400)));
  return true;
}
async function packing(X) {
  const { at, P } = X;
  const inside = P.inside;
  if (at.tier === "narrow") { // the grandfather looks at the sky over the desert
    const gp = person(X, "grandpa", 0, X.y);
    await all([come(X, gp, inside ? 40 : at.poles[1] - 20, X.y, 1)]);
    pose(X, gp, "look", 1);
    await pause(X, 5000);
    return true;
  }
  const wide = at.tier === "wide", cx = X.o.clothX, set = X.o.cloth === 1;
  const gp = person(X, "grandpa", 0, X.y), gran = P.cloud ? person(X, "grandma", 0, X.y) : null;
  const m1 = person(X, "mother", 0, X.y), m2 = person(X, "mother2", 0, X.y, -1);
  const more = wide ? make(X, ["young", "girl12", "girl9"], -1) : [];
  const px = inside ? (wide ? 176 : 118) : wide ? 60 : 24;
  await all([
    come(X, m1, cx - 36, X.y, -1), come(X, m2, cx + 36, X.y, 1), come(X, gp, px, yb(X), -1),
    ...(gran ? [come(X, gran, px + 34, yb(X), -1)] : []),
  ]);
  const look = async () => { if (gran) await cloudTalk(X, gp, gran); else { pose(X, gp, "look", 1); await pause(X, 2600); } return true; };
  const pack = async () => {
    if (!set) return true;
    pose(X, m1, "kneelFwd", 1); pose(X, m2, "kneelFwd", -1);
    await pause(X, 900);
    setShore(X, { pot: 0 }); pose(X, m1, "two", 1); hold(X, m1, "pot", 2);
    await pause(X, 500);
    setShore(X, { cloth: 2 });
    await pause(X, 900);
    pose(X, m2, "two", 1); hold(X, m2, "folded", 2);
    setShore(X, { cloth: 0 });
    return true;
  };
  await all([look(), pack()]);
  more.forEach((a, i) => { pose(X, a, "two", 1); hold(X, a, ["pot", "loaves", "fish"][i], 2); });
  // the others come by from the hut with the rest, and all carry it off along the beach
  await all([...[m2, m1].map((a) => walkOut(X, a, 1, { carry: held(a).length > 0 })), ...more.map((a, i) => come(X, a, X.w - 12, X.y, -1, 300 + i * 420, { carry: true }).then((ok) => { a.off = true; return ok && fadeTo(X, a, 0, 300); }))]);
  pose(X, gp, "look", 1);
  if (gran) pose(X, gran, "look", 1);
  await pause(X, 1800);
  return true;
}
// The pelican at the water's edge: three steps, then off low over the strait.
async function shoreBefore(X) {
  const { C, at } = X, sp = things().pelican;
  const a = C.actor(sp, "pelican");
  const y = X.y - 10, x0 = X.left + (at.tier === "wide" ? at.ring - 10 : X.w * 0.55);
  C.place(a, x0, y, 1);
  a.el.style.opacity = "0";
  X.all.push(a);
  await fadeTo(X, a, 1, 600);
  await pause(X, 1800);
  for (let i = 1; i <= 3; i++) {
    C.pose(a, i % 2 ? PE.a : PE.b, 1);
    await C.move(a.el, [C.at(a, x0 + (i - 1) * 10, y), C.at(a, x0 + i * 10, y)], 550);
    C.place(a, x0 + i * 10, y, 1);
    C.pose(a, PE.stand, 1);
    await pause(X, 350);
  }
  const tx = x0 + Math.min(150, X.left + X.w - 20 - x0 - 30);
  a.el.dataset.pose = "fly";
  C.cycle(a, PE.up, 2, 420, 1);
  X.run.later(1900, () => fadeTo(X, a, 0, 700));
  await $(C.move(a.el, [C.at(a, x0 + 30, y), C.at(a, x0 + 60, y - 24), C.at(a, tx, y - 30)], 2600, "ease-in"));
  a.el.remove();
  await pause(X, 1200);
  return true;
}
const shoreAfter = (X) => pause(X, 8000).then(() => true);
const SCENES = { "shore-before": shoreBefore, building, ribbons, dance, games, food, embraces, "night-song": night, "first-light": firstLight, packing, "shore-after": shoreAfter };

// ---- with no card wide enough: the bottom of the screen is the beach
async function edgeScene(X, name) {
  const { P } = X;
  if (name === "shore-before") return shoreBefore(X);
  if (name === "shore-after") return shoreAfter(X);
  if (P.storm) return shelter(X, 11000);
  const mid = Math.round(X.w / 2);
  const dancers = ["grandma", "girl12", "girl7", "young"].map((n) => person(X, n, 0, X.y, 1));
  const xs = [mid - 66, mid - 38, mid - 10, mid + 20];
  if (name === "night-song") {
    await all([comeAll(X, dancers.map((a, i) => [a, xs[i], X.y, ["sit", 1]]), -1, 300)]);
    for (let t = 0; t < 14; t++) { pose(X, dancers[t % 4], "sitSing", 1); note(X, dancers[t % 4], t); await pause(X, 700); pose(X, dancers[t % 4], "sit", 1); }
    return true;
  }
  await all([comeAll(X, dancers.map((a, i) => [a, xs[i], X.y - 14, ["stand", 1]]), 1, 280)]);
  const line = dancers.map((a, i) => ({ a, x: xs[i], y: X.y - 14, dir: 1, sings: i === 0 })); // a line here, in step along the beach
  for (const [i, a] of make(X, ["boy1", "girl9"]).entries()) come(X, a, 30, X.y + 1, -1, i * 500, { speed: 130 }).then((ok) => { if (ok) walkOut(X, a, 1, { speed: 120 + i * 4 }); });
  await ringDance(X, line, 9000);
  return true;
}

// ---- one sequence
const SHORE_DECOR = "se-shore";
const roomOf = (c) => c.room == null || c.room >= 72;
const boxOf = (card) => Math.max(72, Math.min(BOX_H, card.room == null ? 128 : card.room + 2));
function cardFor(run, st) {
  const cards = DECOR.forPass(run.owner).filter(roomOf), spot = { w: 200, up: 100 };
  for (const [lo, up] of [[330, true], [330, false], [200, false], [130, false]]) {
    const pool = cards.filter((c) => c.width >= lo);
    if (!pool.length) continue;
    const tall = pool.filter((c) => c.room == null || c.room >= 96), from = tall.length ? tall : pool;
    const list = up ? blankFirst(upperCards(from, lo, 0.9), spot) : blankFirst(from, spot);
    const kept = list.find((c) => c.el === st.el);
    const card = kept || list[0] || from[0];
    st.el = card.el;
    return card;
  }
  return null;
}
// The stage as a scene finds it (pure): in a later scene of the same time of
// day it is the one the scene before left.
function stageAt(name, ctx, P, at, h) {
  const morning = name === "shore-before" || name === "building", first = name === "ribbons", cell = cellOf(ctx), narrow = at.hut == null, wide = at.tier === "wide";
  const o = {
    hut: morning ? 0 : 3, rib: morning || first ? [] : allOf(HUT_SPOTS.length), spare: 0,
    poles: narrow ? name !== "shore-before" : !morning && !first, cord: 1, drop: 0, line: (morning || first) && !narrow ? [] : MORNING,
    fruit: 3, cloth: 0, clothX: 0, potSide: -1, pot: 0, plates: 0, fish: 0, bread: 0, mark: 0, markX: 0,
    lit: false, fire: 0, pelican: name === "shore-after", sheet: P.storm && !narrow, awn: null, bay: null,
    windy: P.wind || P.storm, rain: P.rain, storm: P.storm, wind: P.wind, snow: P.snow, cold: P.cold, fog: P.fog, dark: ctx.phase === "night",
    cn: fitOf(CACTI, h - 12), pn: fitOf(POLES, h - 10),
  };
  if (ctx.dayIndex || cell === "night" || cell === "dusk") o.line = allOf(LINE_N); // the girls tied the last three in the afternoon
  if (P.inside && !/^shore/.test(name) && at.roof) o.awn = [(at.hut || 0) + at.roof[0], at.roof[1]];
  if (name === "night-song") { o.lit = P.fire; if (P.fire && at.hut != null) o.fire = wide ? at.cactus - 42 : at.poles[1] - 16; }
  if (name === "first-light" && !P.storm) o.bay = wide ? [at.cactus - 250, at.cactus - 52] : at.tier === "mid" ? [at.poles[1] - 134, at.poles[1] - 32] : at.tier === "narrow" ? [6, at.cactus - 38] : null; // from where the water runs up the sand, and where the grandmother stands
  if (name === "packing" && at.hut != null) Object.assign(o, { cloth: 1, pot: 1, clothX: P.inside ? (wide ? 82 : 62) : wide ? Math.max(176, at.ring + 12) : 130 });
  return o;
}
async function anoNuevo(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "sfSeri", { n: {} }), cell = `${ctx.dayIndex}-${cellOf(ctx)}`;
  const k = D.n[cell] || 0, name = pickScene(ctx, k), P = planOf(ctx);
  D.n[cell] = k + 1;
  const st = run.se || (run.se = {});
  const card = cardFor(run, st), L = card ? cardLeg(card, -1, 14) : edgeLeg(-1, 40);
  const y = card ? card.top - (card.cap ? 2 : 0) : L.y, w = card ? card.width : innerWidth, h = card ? boxOf(card) : 64;
  const e0 = Math.round(w * 0.14), e1 = Math.round(w * 0.86);
  const at = card ? stageOf(w) : { tier: "edge", hut: null, cactus: null, poles: [e0, e1], ring: Math.round(w / 2) - 20, roof: [Math.round(w / 2) - 56, 112], bird: Math.round(w / 2) + 30, sway: 8 };
  if (P.rain && at.rainRoof) at.roof = at.rainRoof; // a narrower second roof in rain, which leaves the open sand to the dance
  if (P.rain && at.slots) Object.assign(at, danceOf(w, at.hut + at.roof[0] + at.roof[1] + 2, at.slots.map((d) => d.who)));
  if (P.rain && at.sway) at.sway = Math.min(at.sway, 4); // the girls stand still between the women there
  const X = { run, ctx, P, at, y, name, look: LOOKS.of(ctx), all: [], left: card ? card.l : 0, w };
  // the stage stays between two sequences of one time of day; anything else that changes goes by a fade
  const key = [cell, name === "shore-before", P.inside, P.storm, P.wind, P.snow, P.cold, P.fog, w, h].join();
  const alive = card ? st.d && !st.d.dead && st.on === card.el : st.strip && st.strip.isConnected && st.w === w;
  X.again = !!alive && st.key === key;
  X.o = X.again ? st.o : stageAt(name, ctx, P, at, card ? h : 84);
  X.o.at = at;
  st.key = null;
  if (card) {
    if (st.strip) { st.strip.remove(); st.strip = null; }
    let decor = st.d;
    if (!alive) {
      if (decor && !decor.dead) DECOR.remove && DECOR.remove(decor);
      st.on = card.el;
      decor = st.d = run.decorate({
        id: SHORE_DECOR, zone: "top", h, inset: 0, sink: 2, data: { o: X.o },
        pick: onCardEl(card.el),
        draw: (box) => {
          const o = box.data.o;
          if (!o) { box.el.innerHTML = ""; return; }
          box.el.innerHTML = shoreHtml(box.w, box.h, o);
          loops(run, box.el, o);
        },
        grow: (box) => fadeIn(box, 600), leave: fadeOut,
      });
    } else if (!X.again) await run.move(decor.g, [{ opacity: 1 }, { opacity: 0 }], 500);
    X.redraw = () => { if (!decor.dead) { decor.data.o = X.o; DECOR.redraw(decor); } };
    X.box = () => { const b = boxesOf(decor)[0]; return b ? b.el : document.createElement("div"); };
    X.redraw();
    if (alive && !X.again) run.move(decor.g, [{ opacity: 0 }, { opacity: 1 }], 600);
  } else {
    let strip = alive ? st.strip : null;
    if (strip && !X.again) await run.move(strip, [{ opacity: 1 }, { opacity: 0 }], 500);
    if (!strip) {
      if (st.strip) st.strip.remove();
      strip = st.strip = document.createElement("div");
      st.w = w;
      strip.dataset.sfFixed = "";
      strip.dataset.se = "strip";
      strip.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${h}px;opacity:0;transform:translate(0px,${Math.round(y - h + 2)}px)`;
      run.stage.insertBefore(strip, run.stage.firstChild);
    }
    X.redraw = () => { strip.innerHTML = shoreHtml(w, h, X.o); loops(run, strip, X.o); };
    X.box = () => strip;
    X.redraw();
    if (!X.again) run.fx(strip, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, fill: "forwards" });
  }
  await castPass(run, { legs: card ? [L] : null, speed: 80, cycle: 440, stand: F.stand }, async (C) => {
    X.C = C;
    await pause(X, 300);
    if (X.o.mark) await vanish(X, '[data-se="mark"]', { mark: 0 }); // the old line in the sand
    // in fog the song is heard first
    if (P.fog && ["dance", "night-song"].includes(name)) {
      for (let i = 0; i < 4; i++) { rise(run, run.stage, things().note, X.left + X.w / 2 + (i % 2) * 22, y - 20, { up: 30, ms: 1500 }); await pause(X, 500); }
    }
    if (P.wind) sand(X);
    await (card ? SCENES[name](X) : edgeScene(X, name));
    await goHome(X); // only the people go
    st.o = X.o;
    st.key = key;
    return true;
  });
}
// Sand running low along the beach in the wind.
async function sand(X) {
  for (let i = 0; i < 90; i++) {
    for (let j = 0; j < 2; j++) {
      const x = X.left + 10 + (((i * 2 + j) * 97) % Math.max(20, X.w - 90));
      rise(X.run, X.run.stage, things().grit, x, X.y - 1 - ((i + j * 2) % 4) * 4, { up: 2, ms: 900, dx: 56, op: 0.95 });
    }
    if (!(await X.C.wait(300))) return;
  }
}

defineSeason({
  id: "ano-nuevo-seri-mx",
  name: "Año Nuevo Seri",
  since: "0.3.7",
  aka: ["Año Nuevo Comcáac"],
  cultures: ["mexico"],
  date: DATE.fixed(6, 30, 7, 1),
  region: ["Sonora", "Comcaac communities"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: anoNuevo,
  art: { ...THINGS, ...LYING_DEF },
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the grandmother", select: '[data-sf-actor="grandma"]' },
    decor: { name: "the shore with its hut", id: "se-shore", min: 1 },
  },
  internals: { PEOPLE, POSES, F, PE, THINGS, LYING_DEF, CAST_ART, NAMES, castDefs, figure, handsOf, SCENES, sceneOf, pickScene, planOf, stageOf, stageAt, danceOf, PAINT, BODY, NEAR, LIFTED, shoreHtml, HUT_SPOTS, LINE_N, FREE, LINE_RIB, CACTI, POLES, RODS, armTop, nearFruit, lowOf, RUGS, SE_PAL, TH_PAL },
});
