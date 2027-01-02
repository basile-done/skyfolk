// huey-atlixcayotl-mx: Huey Atlixcáyotl, Puebla, the last Sunday of September (dance groups on a hilltop above Atlixco, a tall pole with flyers), with the Saturday walk up the hill before it
//
// Dancers wear plain white with paper streamers; no village and no people is
// drawn. The Flower Woman is bare-headed with flowers in her arms. The flyers
// are small, far back and slow. The whole hilltop is one canvas redrawn ten
// times a second: compose() says what stands where (x from the left, u up
// from the bottom edge, art pixels), paint() draws it.

const HV_PAL = {
  ...PAL,
  o: "#24191a", s: "#b97a50", S: "#9a6240", h: "#2b1b14", H: "#aaa49c", m: "#7a3f34", k: "#241713",
  W: "#fbf9f3", q: "#c9d0db", Q: "#8f9db3", F: "#dd3f8c", f: "#f48cc0", p: "#b8276d", Y: "#f2bf27", E: "#3b9648", g: "#c98f12",
  P: "#9c2f62", j: "#7e2450", J: "#b9558a", V: "#a3821a", X: "#2b6a37", z: "#7f6a14",
  1: "#c8483f", 2: "#2f7fb8", 3: "#7a4a8e", 4: "#2f8f86", 5: "#5a7fa8", 6: "#6b6f86", 7: "#8a6a4a", 8: "#4f7d5a",
  y: "#e6c66a", Z: "#a8832f", b: "#8a5a34", B: "#5f3d24", n: "#e08a2a", G: "#d8ad2c", t: "#ffffff", v: "#a9c4e0", D: "#7f93a8", R: "#b4573c", C: "#5a3a22", L: "#f3e6bd",
};
const SKINS = ["s", "S", "s", "S", "s"];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const mix = (a, b, u) => a + (b - a) * u;
const beat = (t, ms) => Math.floor(t / ms) % 2;
const seg = (g, a, b, ch) => line(g, Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), ch);

// ---- a person: 45 × 48, feet on row 44, centre 22
const PX = 22, PF = 44, PW = 45;
// p: kind "w" | "m", v (seen from: "f" the front, "b" the back, "l" | "r"
// turned to that side), hv (the head's own v), kid, sit, c (skirt or
// trousers), c2 (blouse or shirt), skin, grey, hat, hood, shawl (a colour
// over the shoulders), head ("front" | "up" | "down"), look (the eyes one
// pixel to a side), arms, hl, hr (a hand at [dx, up from the feet]), leg
// (0, 1, 2), cloth (swing of the belt's cloths), streak (a group: one of its
// paper strips in the hair); str, dir, wet, fl: the headdress (streamRows)
const STREAM = { pink: ["F", "f", "p"], yg: ["Y", "E", "g"] }, SOAKED = { F: "P", f: "J", p: "j", Y: "V", E: "X", g: "z" };
const headTopRow = (p) => PF - (p.sit ? (p.kid ? 11 : 14) : p.kid ? 13 : 16);
const MIRROR = { l: "r", r: "l" };
const handsAt = (p) => {
  const T = headTopRow(p), sh = T + 7, waist = T + (p.kid ? 9 : 11), a = p.arms || "down";
  const H = (p.v === "l" ? {
    down: [[1 - 2 * (p.leg === 1 ? 1 : 0), waist + 1]], out: [[-7, sh + 1], [6, sh + 2]], hips: [[1, waist]], point: [[-9, T - 2]], climb: [[-6, T], [-5, T + 4]],
    cup: [[-6, sh + 3]], drink: [[-6, sh]], rope: [[-7, sh + 1], [7, sh + 1]], hold: [[-5, sh + 3]],
  } : {
    down: [[-5, waist + 1], [5, waist + 1]], out: [[-8, sh + 2], [8, sh + 2]], hips: [[-4, waist], [4, waist]],
    sheaf: [[3, sh + 4], [6, sh + 2]], flowers: [[-4, sh + 4], [5, sh + 3]], basket: [[-4, waist], [4, waist]],
    wave: [[-5, waist + 1], [7, sh - 2]], hat: [[-5, waist + 1], [6, T]], trumpet: [[2, T + 7], [5, T + 7]], low: [[-2, waist], [3, waist]],
    clarinet: [[4, sh + 1], [6, sh + 3]], drum: [[-5, waist - 2], [5, waist - 2]], cup: [[-5, waist + 1], [5, sh + 3]], drink: [[-5, waist + 1], [5, sh]],
    flute: [[4, sh + 1], [7, sh + 2]], rope: [[-8, sh + 1], [8, sh + 1]],
    broom: [[3, sh + 1], [5, sh + 4]], cushion: [[-5, sh + 4], [5, waist + 1]],
    lap: [[-2, waist], [2, waist]], umbrella: [[-5, waist + 1], [6, sh + 1]], umbrellaL: [[-6, sh + 1], [5, waist + 1]], hold: [[-2, sh + 3], [2, sh + 3]],
  })[a] || (p.v === "l" ? [[1, waist + 1]] : [[-5, waist + 1], [5, waist + 1]]);
  const give = (h, i) => { const o = i ? p.hr : p.hl; return o ? [o[0], PF - o[1]] : h; };
  return H.map(give);
};
function personRows(p) {
  if (p.v === "r") {
    const turn = (h) => h && [-h[0], h[1]], q = { ...p, v: "l", hv: MIRROR[p.hv] || p.hv, hl: turn(p.hr), hr: turn(p.hl), cloth: -(p.cloth || 0), look: -(p.look || 0) };
    return personRows(q).map((r) => [...r].reverse().join(""));
  }
  const g = grid(PW, 48), [D, H, V] = pen(g), cx = PX, F = PF, kid = !!p.kid, v = p.v || "f", side = v === "l", back = v === "b";
  const T = headTopRow(p), sh = T + 6, waist = T + (kid ? 9 : 11), w = p.kind === "w", skin = p.skin || "s", hair = p.grey ? "H" : "h";
  const c = p.c || "W", c2 = p.c2 || "W", sw = p.cloth || 0, a = p.arms || "down";
  // the cloths hanging from the back of the belt: seen whole from behind, in
  // profile behind the hip, from the front only past the hips
  if (p.str && !side && !back) for (const [x, ch] of [[-5, "2"], [-4, "n"], [4, "3"], [5, "2"]]) V(cx + x + (Math.sign(x) === Math.sign(sw) ? Math.sign(sw) : 0), waist, waist + (Math.abs(x) === 4 ? 4 : 3), ch);
  // legs or skirt
  if (p.sit) {
    const y = F - 2;
    if (w) { H(cx - 4, cx + 4, y - 1, c); for (const r of [0, 1, 2]) H(cx - (r === 2 && p.sit === "bench" ? 3 : 5), cx + (r === 2 && p.sit === "bench" ? 3 : 5), y + r, c === "W" && r === 1 ? "q" : c); }
    else for (const r of [0, 1, 2]) H(cx - (r ? 5 : 4), cx + (r ? 5 : 4), y + r, c);
  } else if (side) {
    if (w) {
      for (let y = waist; y <= F - 1; y++) { const k = (y - waist) / (F - 1 - waist), x = 2 + Math.round(k * (kid ? 1 : 2)); H(cx - x - (p.leg === 1 && y > F - 3 ? 1 : 0), cx + x, y, c); if (c === "W") D(cx + x, y, "q"); }
      H(cx - (p.leg === 1 ? 4 : 2), cx - (p.leg === 1 ? 3 : 1), F, "k"); H(cx + 1, cx + 2, F, "k");
    } else {
      const f = p.leg === 1 ? 3 : 1, r = p.leg === 1 ? 3 : 0;
      seg(g, [cx + 1, waist], [cx + 1 + r, F - 1], c === "W" ? "q" : c); seg(g, [cx + 2, waist], [cx + 2 + r, F - 1], c === "W" ? "q" : c);
      seg(g, [cx - 1, waist], [cx - f, F - 1], c); seg(g, [cx, waist], [cx + 1 - f, F - 1], c); H(cx - 2, cx + 2, waist, c);
      H(cx - f - 1, cx - f + 1, F, "k"); H(cx + r, cx + r + 2, F, "k");
    }
  } else if (w) {
    for (let y = waist; y <= F - 1; y++) { const x = 3 + Math.round(((y - waist) / (F - 1 - waist)) * (kid ? 1 : 2)) + (p.leg === 1 && y > F - 3 ? 1 : 0); H(cx - x, cx + x, y, c); if (c === "W") D(cx + x - 1, y, "q"); }
    const d = p.leg === 1 ? 3 : 2; H(cx - d, cx - d + 1, F, "k"); H(cx + d - 1, cx + d, F, "k");
  } else {
    const d = p.leg === 1 ? 4 : p.leg === 2 ? 2 : 1;
    for (const s of [-1, 1]) { seg(g, [cx + s, waist], [cx + s * (1 + d), F - 1], c); seg(g, [cx + s * 2, waist], [cx + s * (2 + d), F - 1], c === "W" && s > 0 ? "q" : c); H(cx + s * (d + 1) - (s < 0 ? 1 : 0), cx + s * (d + 1) + (s < 0 ? 0 : 1), F, "k"); }
    H(cx - 2, cx + 2, waist, c);
  }
  // torso
  const tw = side ? 2 : 3;
  for (let y = sh; y <= waist; y++) { H(cx - tw, cx + tw, y, c2); if (c2 === "W") D(cx + 2, y, "q"); }
  if (c2 === "W") H(cx - tw, cx + tw, waist, "q");
  if (p.shawl && p.drape) { for (const d of [-1, 1]) { seg(g, [cx + d * 4, sh], [cx + d * 3, waist - 1], p.shawl); seg(g, [cx + d * 3, sh], [cx + d * 2, waist - 2], p.shawl); } }
  else if (p.shawl) { const x = side ? 3 : 4; for (const y of [0, 1, 2]) H(cx - x, cx + x, sh + y, p.shawl); if (back) { H(cx - 4, cx + 4, sh + 3, p.shawl); H(cx - 4, cx + 4, sh + 4, p.shawl); } else { if (!side) { H(cx - 1, cx + 1, sh + 2, c2); } H(cx - 3, cx - 2, sh + 3, p.shawl); H(cx + 2, cx + 3, sh + 3, p.shawl); } }
  if (p.str && back) for (const [x, ch, n] of [[-3, "2", 5], [-2, "n", 4], [-1, "3", 6], [1, "2", 5], [2, "n", 6], [3, "3", 4]]) V(cx + x + Math.sign(sw), waist, waist + n, ch);
  if (p.str && side) for (const [x, ch, n] of [[2, "2", 5], [3, "n", 4], [4, "3", 5]]) V(cx + x + (sw > 0 ? 1 : 0), waist, waist + n, ch);
  if (p.hood) { for (let y = sh; y <= waist + 2; y++) H(cx - (side ? 3 : 4), cx + (side ? 3 : 4), y, p.hood); if (!side) V(cx, sh + 1, waist + 2, back ? "D" : "o"); }
  // the head: black hair, a face from the front or in profile, or the back of it
  const head = p.head || "front", hx = cx + (p.hx || 0), hv = p.hv || v, t = T + (p.hy || 0) + (head === "down" ? 1 : 0), up = head === "up" ? 1 : 0;
  if (hv === "b") {
    H(hx - 2, hx + 2, t, hair); for (let y = t + 1; y <= t + 4; y++) H(hx - 3, hx + 3, y, hair);
    if (w) { for (let y = t + 5; y <= T + (up ? 9 : 8); y++) H(hx - 3, hx + 3, y, hair); H(hx - 2, hx + 2, T + 9 + up, hair); } else H(hx - 1, hx + 1, t + 5, skin);
  } else if (hv === "l" || hv === "r") {
    // one eye, a small nose; tipped up: the face a row higher, the chin out
    const e = hv === "l" ? 1 : -1, P = (x, y, ch) => D(hx + e * x, y, ch), R = (x0, x1, y, ch) => { for (let x = x0; x <= x1; x++) P(x, y, ch); };
    H(hx - 2, hx + 2, t, hair); for (let y = t + 1; y <= t + 4; y++) { R(-3, 0, y, skin); R(1, 3, y, hair); }
    R(-2, 1, t + 5, skin); if (w) for (let y = t + 5; y <= T + 8; y++) R(2, 3, y, hair); else { P(1, t + 4, skin); R(2, 2, t + 4, hair); }
    if (up) { R(-3, -3, t + 5, skin); P(-3, t + 1, skin); } else P(-3, t + 1, hair);
    P(0, t + 1, hair); P(-4, t + 3 - up, skin); P(-2, t + 2 - (up ? 0 : 0), "k"); P(-3, t + 4, "m");
  } else {
    const ex = p.look || 0;
    H(hx - 2, hx + 2, t, hair); for (let y = t + 1; y <= t + 4; y++) H(hx - 3, hx + 3, y, skin); H(hx - 2, hx + 2, t + 5, skin);
    V(hx - 3, t + 1, t + (w ? 5 : 1), hair); V(hx + 3, t + 1, t + (w ? 5 : 1), hair);
    if (head === "down") H(hx - 3, hx + 3, t + 1, hair);
    const ey = head === "down" ? t + 3 : up ? t + 1 : t + 2;
    D(hx - 2 + ex, ey, "k"); D(hx + 2 + ex, ey, "k"); D(hx + ex, head === "down" ? t + 4 : up ? t + 3 : t + 4, "m");
    if (kid && w) { V(hx - 4, t + 3, t + 6, hair); V(hx + 4, t + 3, t + 6, hair); }
  }
  // a straw hat; tipped back it sits a row lower on the back of the head
  const top = t + (up && hv === "b" ? 1 : 0);
  if (p.hat) { H(hx - 5, hx + 5, top, "y"); H(hx - 3, hx + 3, top - 1, "Z"); H(hx - 3, hx + 3, top - 2, "y"); H(hx - 2, hx + 2, top - 3, "y"); }
  if (p.hood) {
    H(hx - 2, hx + 2, t - 1, p.hood);
    if (hv === "b") for (let y = t; y <= t + 5; y++) H(hx - (y > t ? 4 : 3), hx + (y > t ? 4 : 3), y, p.hood);
    else { H(hx - 4, hx + 4, t, p.hood); for (const s of hv === "f" ? [-1, 1] : [hv === "l" ? 1 : -1]) { V(hx + s * 4, t, t + 6, p.hood); if (hv !== "f") { V(hx + s * 3, t + 1, t + 6, p.hood); V(hx + s * 2, t + 1, t + 6, p.hood); } } }
  }
  if (p.streak) { const s = hv === "l" ? 1 : hv === "r" ? -1 : 1, [A, B] = STREAM[p.streak]; V(hx + s * 3, t + 1, t + 6, A); V(hx + s * 4, t + 2, t + 8, B === "f" ? A : B); D(hx + s * 2, t + 1, A); }
  // arms from the shoulders, every hand skin-coloured; seen from behind the
  // hands in the lap are not seen
  const hands = handsAt(p), sleeve = p.hood || (p.shawl && w && !p.drape ? p.shawl : c2);
  if (back && a === "lap" && !p.hl && !p.hr) { V(cx - 4, sh + 1, waist, sleeve); V(cx + 4, sh + 1, waist, sleeve); }
  hands.forEach(([x, y], i) => {
    if (back && a === "lap" && !(i ? p.hr : p.hl)) { V(cx + (i ? 4 : -4), sh + 1, waist, sleeve); return; }
    const s = i ? 1 : -1, from = side ? [cx + (hands.length > 1 ? s : 0), sh + 1] : [cx + s * 4, sh + 1], to = [cx + x, y];
    const el = [(from[0] + to[0]) / 2 + (side ? 0 : s * (Math.abs(x) < 6 ? 2 : 0)), (from[1] + to[1]) / 2 + 1];
    seg(g, from, el, sleeve); seg(g, el, to, sleeve);
    if (sleeve === "W") { seg(g, [from[0], from[1] + 1], [el[0], el[1] + 1], "q"); if (side) seg(g, from, [to[0] + 1, to[1]], "q"); }
  });
  // what lies in the arms
  if (a === "flowers") {
    // an armful, every flower another colour, a few dark leaves under it
    const y = sh + 1;
    H(cx - 2, cx + 3, y + 4, "X"); H(cx - 4, cx + 5, y + 3, "X");
    for (const [x, r, ch] of [[-5, 1, "3"], [-4, 2, "F"], [-3, 0, "n"], [-2, 2, "2"], [-1, 1, "Y"], [0, 3, "F"], [1, 0, "3"], [2, 2, "n"], [3, 1, "f"], [4, 3, "Y"], [5, 0, "F"], [5, 2, "2"], [0, -1, "f"], [3, -1, "Y"]]) { D(cx + x, y + r, ch); D(cx + x + 1, y + r, ch); }
  }
  // what the hands hold
  if (a === "sheaf") { [9, 12, 11, 13, 10].forEach((n, i) => V(cx + 4 + i, waist + 1 - n, waist + 1, STREAM[p.col][i % 2])); H(cx + 4, cx + 8, sh + 3, "b"); }
  if (p.bunch) for (const [x, y, ch] of [[-1, 1, "Y"], [0, 1, "3"], [1, 1, "n"], [-1, 2, "3"], [0, 2, "Y"], [1, 2, "f"], [0, 3, "X"], [0, 4, "X"]]) D(cx + x, sh + y, ch);
  if (a === "basket") { H(cx - 4, cx + 4, waist - 1, "n"); H(cx - 3, cx + 3, waist - 2, "n"); H(cx - 3, cx - 2, waist - 2, "1"); H(cx + 1, cx + 2, waist - 1, "1"); H(cx - 4, cx + 4, waist, "b"); H(cx - 4, cx + 4, waist + 1, "B"); H(cx - 3, cx + 3, waist + 2, "b"); }
  if (a === "trumpet") { H(cx + 1, cx + 9, T + 6, "G"); V(cx + 10, T + 4, T + 8, "G"); H(cx + 3, cx + 6, T + 7, "Z"); }
  if (a === "low" && p.tool === "trumpet") { H(cx - 4, cx + 4, waist - 1, "G"); V(cx + 5, waist - 3, waist + 1, "G"); H(cx - 1, cx + 2, waist, "Z"); }
  if (p.tool === "clarinet") { const q = a === "low" ? [[cx - 4, waist - 1], [cx + 5, waist - 1]] : [[cx + 2, T + 5], [cx + 9, T + 12]]; seg(g, q[0], q[1], "L"); seg(g, [q[0][0] + 1, q[0][1]], [q[1][0] + 1, q[1][1]], "L"); for (const [x, y] of a === "low" ? [[6, -1], [6, 0], [6, 1]] : [[2, 0], [1, 1], [0, 1]]) D(q[1][0] + x - (a === "low" ? 4 : 0), q[1][1] + y, "Z"); }
  if (a === "flute") { seg(g, [cx + 5, T + 5], [cx + 10, T + 8], "L"); H(cx - 7, cx - 4, waist - 2, "1"); for (const y of [-1, 0]) H(cx - 7, cx - 4, waist + y, "L"); H(cx - 7, cx - 4, waist + 1, "1"); }
  if (a === "drum") { for (let y = waist - 1; y <= waist + 3; y++) H(cx - 4, cx + 4, y, "L"); H(cx - 4, cx + 4, waist - 1, "1"); H(cx - 4, cx + 4, waist + 3, "1"); seg(g, [cx - 5, waist - 2], [cx - 2, waist - 3], "b"); seg(g, [cx + 5, waist - 2], [cx + 2, waist - 3], "b"); }
  if (a === "broom") { seg(g, [cx + 2, sh], [cx + 9, F - 2], "b"); H(cx + 7, cx + 12, F - 1, "Z"); H(cx + 7, cx + 13, F, "y"); }
  if (a === "cushion") { for (let y = sh + 4; y <= sh + 8; y++) H(cx - 10, cx - 5, y, y % 2 ? "3" : "5"); }
  // a cup, under the chin and never on the face
  if (a === "cup" || a === "drink") { const [x, y] = hands[hands.length - 1], s = side ? -1 : 1; for (const r of [1, 2, 3]) H(cx + x - 1 + s, cx + x + 1 + s, y - r, r === 3 ? "v" : "t"); }
  hands.forEach(([x, y], i) => { if (back && a === "lap" && !(i ? p.hr : p.hl)) return; const s = x < 0 ? -1 : 1; D(cx + x, y, skin); D(cx + x - s, y, skin); D(cx + x, y + 1, skin); });
  return out(g);
}

// ---- the headdress: a bunch of thin paper strips, drawn over the person
// without an outline, so that every strip is seen by itself. It rises a
// head's height from the crown, bends over and falls behind to the waist.
// str: "rest" | "half" | "fly" (the whole bunch swung out to one side, dir
// -1 | 1, in a slanting fan); wet: darker, closer; fl: the wind's flutter.
function streamRows(p) {
  const g = grid(PW, 48), [D] = pen(g), cx = PX;
  if (!p.str) return out(g);
  const v = p.v || "f", T = headTopRow(p) + (p.head === "down" ? 1 : 0), y0 = T - 1, sc = STREAM[p.col] || STREAM.pink, back = v === "r" ? -1 : 1, wet = p.wet, fl = p.fl || 0;
  const strip = (a, b, c, d, n) => {
    let ch = sc[[0, 1, 0, 2, 1][n % 5]];
    if (wet) ch = SOAKED[ch];
    for (let i = 0; i <= 60; i++) {
      const k = i / 60, m = 1 - k, q = (j) => m * m * m * a[j] + 3 * m * m * k * b[j] + 3 * m * k * k * c[j] + k * k * k * d[j];
      D(Math.round(cx + q(0)), Math.round(y0 + q(1)), ch);
    }
  };
  const uneven = [1, -1, 2, 0, -2, 1, 2, -1, 0, 2, -1];
  if (p.str === "rest") {
    const h = wet ? 6 : 8;
    if (v === "f") {
      // from the front: up like a fountain, the outer strips bending over and
      // out, their tips free in the air beside the head
      for (let i = 0; i < 13; i++) {
        const s = (i - 6) / 6, r = Math.abs(s), H = h + 2 - r * 3 + uneven[i % 11] * 0.5, wd = wet ? 6.6 : 9, e = i % 2 ? 1 : -1;
        strip([s * 3, 0], [s * 3.2, -H * 1.1], [s * (wd - 1) + e * 0.8, -H * 1.25], [s * wd + e * (1 - r) * 2.5, r > 0.45 ? mix(-6, 3, (r - 0.45) / 0.55) + uneven[i % 11] * 0.6 : -H * (0.62 + 0.1 * e)], i);
      }
    } else if (v === "b") {
      // from behind: over the top and down the back to the waist
      for (let i = 0; i < 11; i++) {
        const s = (i - 5) / 5, r = Math.abs(s), H = h + 1 - r * r * r * 4 + uneven[i] * 0.4, wd = wet ? 4.6 : 7;
        strip([s * 2.5, -1], [s * 3, -H * 1.2], [s * 4.4, -H], [s * 4.4, 1], i);
        strip([s * 4.4, 1], [s * 4.6, 5], [s * 4.8, 8], [s * wd, 12 + uneven[i]], i);
      }
    } else {
      // in profile: up, over and down behind the back
      for (let i = 0; i < 9; i++) {
        const H = h + 1 - i * 0.35, x = (wet ? 3.6 : 4) + (8 - i) * (wet ? 0.45 : 0.8);
        strip([back * (-1.5 + i * 0.4), 0], [back * (-1 + i * 0.3), -H * 1.35], [back * (x + 1), -H * 1.3], [back * (x + 0.4), 3], i);
        strip([back * (x + 0.4), 3], [back * (x + 0.2), 6], [back * x, 8], [back * (x + (i % 2 ? 0.8 : -0.2)), 12 + uneven[i]], i);
      }
    }
  } else {
    // swung out: the fan slants from above the head down to one side
    const d = p.dir || 1, L = p.str === "fly" ? 16 : 11, N = 10, low = (p.str === "fly" ? 3 : 6) + (wet ? 1 : 0);
    for (let i = 0; i < N; i++) {
      const k = i / (N - 1), x = d * (L * (0.62 + 0.38 * Math.sin(k * 2.4 + 0.35)) + uneven[i] * 0.5), y = mix(-11 + (wet ? 3 : 0), low, k) + ((i + fl) % 2) * 1.2;
      strip([d * (-2.5 + k * 5), 0], [d * (-1 + k * 6), -7 + k * 2], [x * 0.7, y - 5 + k], [x, y + 1], i);
    }
  }
  return out(g);
}

// ---- a flyer: about half a person high, in plain white without a detail,
// 27 × 27, the ankles (or the seat) at (13, 13)
// pose: "stand", "reach" (one hand up on the rope), "climb", "sit", "play"
// (seated, a flute and a small drum), "fall" (arms spread, the body leaning
// out from the ankles by o.a degrees: 0 upright, 180 head down), "swing1" to
// "swing3" (head down to upright; the head to the left, o.e 1: to the right),
// "untie" (both hands at the waist), "off" (the rope in the hand on o.e's side)
// the drawings of the swing; "@" is the rope's place on him: the ankles in
// the first, the waist in the others
const SWINGS = {
  swing1: ["........k..", ".......W.@k", "..s....WWW.", "..WW..WWW..", "...WWWWW...", "...WWWq....", ".sssW.W....", "hsss...W...", "hhs....s..."],
  swing2: ["......s......", ".....W.......", ".hs.WW.......", "hhssWWW@WWW..", "hhssWWWWq..W.", "....W..qWW.Wk", "...W.....W...", "...s.....Wk.."],
  swing3: [".hhh.....", ".sss.....", ".sss..s..", "..WWWW...", "sWWWW....", "..WWW@...", "...WWWW..", "...W..W..", "...W..k..", "...k....."],
};
function tinyRows(pose, o = {}) {
  const g = grid(27, 27), [D, H, V] = pen(g), cx = 13, c2 = o.wet ? "q" : o.c2 || "W", c = o.wet ? "q" : o.c || "W", sk = "s";
  if (SWINGS[pose]) {
    const rows = SWINGS[pose], ay = rows.findIndex((q) => q.includes("@")), ax = rows[ay].indexOf("@"), e = o.e > 0 ? -1 : 1;
    rows.forEach((q, y) => [...q].forEach((ch, x) => { if (ch !== ".") D(cx + e * (x - ax), cx + y - ay, ch === "@" ? (pose === "swing1" ? "k" : "C") : ch === "W" ? c : ch); }));
    return out(g);
  }
  if (pose === "fall") {
    const a = ((o.a || 0) * Math.PI) / 180, ax = [Math.sin(a), -Math.cos(a)], sx = [Math.cos(a), Math.sin(a)];
    const at = (s, w, ch) => D(Math.round(cx + ax[0] * s + sx[0] * w), Math.round(cx + ax[1] * s + sx[1] * w), ch);
    const bar = (s0, s1, w0, w1, ch) => { for (let s = s0; s <= s1 + 0.01; s += 0.5) for (let w = w0; w <= w1 + 0.01; w += 0.5) at(s, w, ch); };
    // ankles together, two long legs side by side, the arms (spread while he
    // hangs, along the body while he leans), head and black hair
    bar(1, 3, -1, 1, c); bar(1, 2.6, 0, 0, "q"); at(0, 0, "k"); at(0, -1, "k"); at(0, 1, "k");
    if (!o.close) for (const e of [-1, 1]) for (let k = 0; k <= 4; k += 0.5) at(5 + (k > 2 ? 0.6 : 0), e * (1.5 + k), k > 3.5 ? sk : c2);
    bar(4, 5, -1, 1, c2); bar(6, 7, -1, 1, sk); bar(8, 8, -1, 1, "h");
    return out(g);
  }
  const seat = pose === "sit" || pose === "play", y = seat ? cx + 1 : cx, back = pose === "climb";
  // head, body, arms, legs, feet
  H(cx - 1, cx + 1, y - 7, "h"); for (const r of [6, 5]) H(cx - 1, cx + 1, y - r, back ? "h" : sk);
  if (o.hat) { H(cx - 2, cx + 2, y - 7, "y"); H(cx - 1, cx + 1, y - 8, "y"); }
  for (const r of [4, 3]) H(cx - 1, cx + 1, y - r, c2);
  if (pose === "play") {
    // upright on the little platform, his legs hanging down before it; the
    // flute at his mouth, held off to one side, and the drum at the other
    H(cx - 1, cx + 1, y - 2, c2); H(cx - 2, cx + 2, y - 1, c); H(cx - 2, cx + 2, y, "q"); for (const e of [-2, 2]) { V(cx + e, y + 1, y + 2, c); D(cx + e, y + 3, "k"); }
    for (const [x, r] of [[2, 5], [3, 5], [4, 4], [5, 4], [6, 3], [7, 3]]) D(cx + x, y - r, "L");
    D(cx + 2, y - 3, c2); D(cx + 3, y - 3, c2); D(cx + 4, y - 3, sk);
    H(cx - 7, cx - 4, y - 2, "1"); H(cx - 7, cx - 4, y - 1, "L"); H(cx - 7, cx - 4, y, "1");
    D(cx - 2, y - 4, c2); D(cx - 3, y - (o.hit ? 3 : 4), c2); D(cx - 4, y - (o.hit ? 3 : 5), sk); if (!o.hit) D(cx - 5, y - 6, "b");
    return out(g);
  }
  if (seat) { H(cx - 2, cx + 2, y - 2, c); D(cx - 1, y - 1, "k"); D(cx + 1, y - 1, "k"); }
  else { const s = o.step ? 1 : 0; V(cx - 1, y - 2, y - 1, c); V(cx + 1, y - 2, y - 1, c); D(cx - 1 - s, y, "k"); D(cx + 1 + (back ? 0 : s), y - (back && s ? 1 : 0), "k"); }
  if (pose === "climb") { const s = o.step ? 1 : 0; for (const [e, h] of [[-1, 6 + s], [1, 7 - s]]) { D(cx + e * 2, y - 4, c2); D(cx + e * 2, y - 5, c2); D(cx + e * 2, y - h, sk); } }
  else if (pose === "reach") { D(cx - 2, y - 4, c2); D(cx - 2, y - 3, c2); D(cx - 2, y - 2, sk); D(cx + 2, y - 4, c2); D(cx + 2, y - 5, c2); D(cx + 2, y - 6, c2); D(cx + 2, y - 7, sk); }
  else if (pose === "untie") for (const e of [-1, 1]) { D(cx + e * 2, y - 4, c2); D(cx + e * 2, y - 3, c2); D(cx + e, y - 2, sk); }
  else if (pose === "off") { const e = o.e < 0 ? -1 : 1; D(cx - e * 2, y - 4, c2); D(cx - e * 2, y - 3, c2); D(cx - e * 2, y - 2, sk); D(cx + e * 2, y - 4, c2); D(cx + e * 3, y - 4, c2); D(cx + e * 4, y - 4, sk); }
  else for (const e of [-1, 1]) { D(cx + e * 2, y - 4, c2); D(cx + e * 2, y - 3, c2); D(cx + e * 2, y - 2, sk); }
  return out(g);
}
// ---- the chapel: white, a low bell gable with the plain cross; 30 × 36
function chapelRows() {
  const g = grid(30, 36), [D, H, V] = pen(g);
  for (let y = 14; y <= 35; y++) { H(3, 26, y, "W"); H(24, 26, y, "q"); }
  H(2, 27, 14, "R"); H(2, 27, 15, "q");
  for (let y = 7; y <= 13; y++) H(y < 9 ? 12 : y < 11 ? 10 : 8, y < 9 ? 18 : y < 11 ? 20 : 22, y, "W");
  H(13, 17, 9, "B"); H(13, 17, 10, "B"); H(13, 17, 11, "B"); H(14, 16, 10, "G"); H(13, 17, 11, "G"); D(15, 11, "B");
  plainCross(g, 15, 3);
  for (let y = 25; y <= 35; y++) H(y < 27 ? 13 : 12, y < 27 ? 17 : 18, y, "B");
  for (const x of [6, 21]) { H(x, x + 2, 20, "D"); H(x, x + 2, 21, "D"); H(x, x + 2, 22, "D"); }
  H(3, 26, 35, "q");
  return out(g);
}
// a fox on its way, facing left: trotting (2 frames), or stopped, nose up
const FOX = [
  ["..............", ".n.n..........", ".nnn.......tn.", "knnn......nnn.", "..tnnnnnnnnn..", "...nnnnnnnn...", "...n.n...n.n..", "..k...k.k...k."],
  ["..............", ".n.n..........", ".nnn.......tn.", "knnn......nnn.", "..tnnnnnnnnn..", "...nnnnnnnn...", "....nn....nn..", "....kk....kk.."],
  ["k.............", ".nn.n.........", "..nnn.........", "..tnn......tn.", "..tnnnnnnnnnn.", "...nnnnnnnnn..", "...n.n...n.n..", "...k.k...k.k.."],
];
const NOTES = [["...nn", "...n.n", "...n..", "nnn...", "nnn..."], ["..nnnn", "..n..n", "..n..n", "nnn.nn", "nnn.nn"]];
// the voice of somebody who speaks: two small waves, no words; to the right, to the left
const TALK = [["..k...", "k..k..", ".k..k.", ".k..k.", "k..k..", "..k..."], ["...k..", "..k..k", ".k..k.", ".k..k.", "..k..k", "...k.."]];
const dressed = (p) => stamp(personRows(p), streamRows(p));
const HV_ART = {
  note: { frames: NOTES.map((r) => r.map((x) => x.replace(/n/g, "2").padEnd(6, "."))), pal: HV_PAL, scale: 2 },
  talk: { frames: TALK, pal: HV_PAL, scale: 2, ring: false },
  fox: { frames: FOX, pal: HV_PAL },
  chapel: { frames: [chapelRows()], pal: HV_PAL },
  dancer: { frames: ["f", "l", "b", "r"].map((v) => dressed({ kind: "w", v, str: "rest", col: "pink" })), pal: HV_PAL },
  flyer: { frames: [tinyRows("fall", { a: 180 }), tinyRows("sit"), tinyRows("play")], pal: HV_PAL },
};
const sprites = lazyArt(HV_ART);

// ---- the weather as the show sees it
function weatherOf(ctx) {
  const fam = ctx.family, t = ctx.temperature, storm = fam === "storm", rain = fam === "rain" || storm;
  const snow = fam === "snow", cold = snow || (typeof t === "number" && t < 8) || ctx.band === "freezing";
  return {
    rain, storm, snow, cold, fog: fam === "fog", wind: !rain && windOf(ctx) >= 2,
    hot: !rain && !cold && (ctx.band === "hot" || (typeof t === "number" && t >= 28)),
    dark: ctx.phase === "night", dusk: ctx.phase === "dusk" || ctx.phase === "dawn",
  };
}

// ---- what plays when
function sceneOf(ctx) {
  const p = ctx.phase, lead = ctx.part === "lead";
  if (p === "night") return ["hill-empty"];
  if (p === "dawn") return lead ? ["hill-empty"] : ["climb"];
  if (p === "dusk") return lead ? ["walk-up"] : ["going-down"];
  if (p === "morning") return lead ? ["pole-bare"] : ["flower-woman", "dance", "flyers"];
  return lead ? ["walk-up"] : ["dance", "flyers", "fruit"];
}
// the n-th sequence of this part of the day (from 0): in the morning the
// Flower Woman once, then the dance and the flyers in turn
function planOf(ctx, n = 0) {
  const list = sceneOf(ctx);
  if (list[0] === "flower-woman") return n === 0 ? list[0] : list[1 + ((n - 1) % 2)];
  return list[n % list.length];
}
const LEN = { "hill-empty": 8000, "pole-bare": 10000, "walk-up": 17000, climb: 18500, "flower-woman": 15000, dance: 27000, flyers: 43000, fruit: 16000, "going-down": 14000 };
const other = (col) => (col === "pink" ? "yg" : "pink");
// which group dances and who is on the ground, from the date's record; in a
// storm the group stays under the canvas and no other takes its place
function turnOf(name, D, storm = false) {
  const group = storm && name === "dance" && D.ground ? D.ground : D.dances % 2 ? "yg" : "pink";
  if (name === "dance") return { group, ground: D.ground === group ? group : null, after: storm ? group : other(group) };
  if (name === "fruit") return { group: D.ground || other(group), ground: D.ground || other(group), after: null };
  if (name === "flyers") return { group: D.ground || group, ground: D.ground || group, after: D.ground || group };
  return { group, ground: name === "flower-woman" ? null : D.ground, after: name === "flower-woman" ? null : D.ground };
}

// ---- where things stand; W and H in art pixels
const MINW = 100;
const layoutOf = (W, band) => (band || W < MINW ? "band" : W < 165 ? "mid" : "full");
// u from the bottom edge: the watchers on the slope, the lanes of the dance,
// the Flower Woman and the band behind them, the chapel, and far behind, on
// the hill's far edge, the pole
function geomOf(S) {
  const { W, H, mode } = S, mid = mode === "mid", band = mode === "band";
  const px = band ? 37 : mid ? 33 : clamp(Math.round(W * 0.2), 36, 46);
  const base = band ? 25 : 66;
  // where the card is low the pole runs off the top
  const P = Math.min(150, H - base - 20), cut = !band && P < 80, top = band ? H + 4 : cut ? H + 14 : base + P;
  const fw = band ? W - 26 : mid ? 20 : Math.max(27, Math.min(38, Math.round(W * 0.15) - 2)), side = mid ? 11 : 13, seatU = band ? 26 : 40, bandU = band ? 26 : 44;
  const players = (band ? [] : mid ? [W - 30, W - 11] : [W - 61, W - 45, W - 29, W - 13]).map((x) => [x, bandU]);
  const ring = band ? 112 : Math.round(mid ? (fw + 17 + W - 37) / 2 : (fw + 19 + W - 69) / 2);
  const edge = (x) => (band ? 32 : mix(72, 69, span(x, px + 22, W * 0.62)));
  const path = { "walk-up": [[W, 18], [W - 66, 18], [8, 46], [0, 46]], climb: [[W, 4], [px + 20, 46], [0, 46]] };
  path["going-down"] = path.climb;
  const wait = band ? [0, 1, 2, 3, 4, 5].map((i) => [W - 48 + i * 8, i % 2 ? 4 : 1])
    : mid ? [[W - 19, 15], [W - 7, 24], [W + 9, 15], [W + 21, 24]] : [[W - 52, 15], [W - 43, 24], [W - 34, 15], [W - 25, 24], [W - 16, 15], [W - 8, 24]];
  return {
    px, base, P: top - base, top, cut, rmax: Math.min(30, px - 9), ring, fw, side, seatU, bandU, players, edge, path, wait, mid, band,
    chapel: { x: W - (mid ? 16 : 18), u: 57 }, jar: { x: ring + (mid ? 30 : 43), u: band ? 9 : 24 },
  };
}
// the places of a group in its two lines: [x from the middle, front or back],
// and each one's place in the ring (degrees)
const LINES = (G) => (G.mid ? [[-18, 0, 225], [6, 0, 315], [-6, 1, 135], [18, 1, 45]] : [[-30, 0, 210], [-6, 0, 270], [18, 0, 330], [-18, 1, 150], [6, 1, 90], [30, 1, 30]]);
const LANE = (G) => (G.band ? [2, 12] : [20, 33]);

// ---- the people of the slope
const CROWD = {
  gf: { kind: "m", c: "6", c2: "2", grey: true, hat: true, skin: "S" },
  girl: { kind: "w", kid: true, c: "1", c2: "Y", skin: "s" },
  w1: { kind: "w", c: "4", c2: "5", skin: "s" }, m1: { kind: "m", c: "6", c2: "8", hat: true, skin: "S" },
  w2: { kind: "w", c: "3", c2: "1", skin: "S" }, m2: { kind: "m", c: "B", c2: "4", hat: true, skin: "s" },
  w3: { kind: "w", c: "5", c2: "v", skin: "s" }, m3: { kind: "m", c: "6", c2: "3", hat: true, skin: "S" },
};
function crowdOf(S) {
  const { W, mode } = S;
  if (mode === "band") return ["gf", "girl", "m1"].map((k, i) => ({ k, x: 13 + i * 24, u: 1 }));
  const who = mode === "mid" ? ["gf", "girl", "w1", "m1", "w2"] : ["m2", "gf", "girl", "w1", "m1", "w2", "m3", "w3"];
  return who.map((k, i) => ({ k, x: Math.round(12 + (i * (W - 25)) / (who.length - 1)), u: 3 }));
}
const BLANKET = ["6", "7", "5", "8"];
const CAPE = ["8", "6", "5", "7"];
const dress = (S, p, i) => {
  const { env } = S;
  if (env.cold) p.shawl = BLANKET[i % 4];
  return p;
};
const person = (k, x, u, p, more = {}) => ({ k, x: Math.round(x), u: Math.round(u), type: "person", p, op: 1, ...more });
const thing = (k, x, u, type, p, z, more = {}) => ({ k, x: Math.round(x), u: Math.round(u), type, p, z, op: 1, ...more });
// put a hand of somebody (side -1 or 1) at a place on the canvas
const reach = (it, side, x, u) => { it.p[side < 0 ? "hl" : "hr"] = [Math.round(x - it.x), Math.round(u - it.u)]; };
// a way along straight pieces, d px from its start: where, which way, there?
function along(pts, d) {
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = [pts[i - 1], pts[i]], n = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (d < n) return { x: mix(a[0], b[0], d / n), u: mix(a[1], b[1], d / n), dx: Math.sign(b[0] - a[0]), done: false };
    d -= n;
  }
  const e = pts[pts.length - 1];
  return { x: e[0], u: e[1], dx: 0, done: true };
}

// ---- the dancers
// o: v (seen from), str, dir, leg, head, arms, cloth
function dancer(S, col, i, x, u, o = {}) {
  const { env, t = 0 } = S, woman = i % 2 === 0, v = o.v || "f", turned = v === "l" || v === "r";
  let str = o.str || "rest", dir = o.dir || (v === "r" ? -1 : 1);
  // wet paper flies lower; in the wind all of it streams one way, always
  if (env.rain && str === "fly") str = "half";
  if (env.wind) { if (str === "rest") str = "half"; dir = 1; }
  const p = { kind: woman ? "w" : "m", v, c: env.rain ? "q" : "W", c2: "W", col, str, dir, skin: SKINS[i % 5], leg: o.leg || 0, head: o.head || "front", arms: o.arms || (turned ? "down" : woman ? "hips" : "down"), cloth: o.cloth != null ? o.cloth : env.wind ? 1 : 0 };
  if (str === "rest") delete p.dir;
  if (env.rain) p.wet = true;
  if (env.wind) p.fl = beat(t + i * 130, 300);
  if (o.look) p.look = o.look;
  if (env.cold) p.shawl = "H";
  return person("dancer", x, u, p, { i, col });
}
// one turn on the spot is front, side, back, side; the paper swings out to
// the side away from the turn
const FACES = ["f", "l", "b", "r"], AWAY = { f: -1, l: 1, b: 1, r: -1 };
const turning = (n, str) => { const v = FACES[((n % 4) + 4) % 4]; return { v, dir: AWAY[v], str, arms: "out" }; };
// where the group stands: in its two lines, or in a storm side by side
// under the canvas
function spots(S, G) {
  if (!S.env.storm) { const lane = LANE(G); return LINES(G).map(([dx, row]) => [G.ring + dx, lane[row]]); }
  const n = G.mid ? 4 : 6, a = G.band ? 12 : G.fw + (G.mid ? 24 : 24), b = G.band ? 67 : G.players[0][0] - (G.mid ? 13 : 14);
  return Array.from({ length: n }, (_, i) => [Math.round(mix(a, b, i / (n - 1))), G.band ? 26 - (i % 2) * 7 : 58 - (i % 2) * 8]);
}
const standing = (S, G, col, o = () => ({})) => spots(S, G).map(([x, u], i) => { const q = o(i) || {}; return dancer(S, col, i, x + (q.dx || 0), u + (q.du || 0), q); });
// one after another: way(i) is each one's way, in the order of `order`
function file(S, col, order, way, t, pace, o = () => ({})) {
  return order.map((i, rank) => {
    const d = Math.max(0, t - (rank * 14) / pace) * pace, at = along(way(i), d), go = d > 0 && !at.done;
    const it = dancer(S, col, i, at.x, at.u, { v: go ? (at.dx > 0 ? "r" : "l") : "f", leg: go ? beat(t + i * 110, 220) : 0, ...(go ? {} : o(i, d > 0)) });
    it.walking = go; it.gone = at.done;
    return it;
  });
}
const byX = (list, e = 1) => list.map((q, i) => i).sort((a, b) => e * (list[a][0] - list[b][0]));
// on from the right edge to the group's places
function comeOn(S, G, col, t, from = null, o) {
  const at = spots(S, G), lane = S.env.storm ? (G.band ? 10 : 29) : from ? (G.band ? 3 : 26) : G.band ? 2 : 26, pace = from ? 0.036 : (S.W + 14 - Math.min(...at.map((q) => q[0])) + (S.env.storm ? 26 : 0)) / 4300;
  const order = byX(at), rank = order.map((_, i) => order.indexOf(i));
  return file(S, col, order, (i) => { const s = from ? from[rank[i]] : [S.W + 14 + 0, lane]; return [s, [s[0], lane], [at[i][0], lane], at[i]]; }, t, pace, o);
}

// ---- the band and the Flower Woman
const PLAY = ["trumpet", "clarinet", "drum", "trumpet"];
function players(S, G, t, on, o = {}) {
  const { env } = S;
  return G.players.map(([x, u], i) => {
    const tool = G.mid ? ["trumpet", "drum"][i] : PLAY[i];
    const p = { kind: "m", c: BLANKET[i % 4], c2: ["W", "3", "2", "y"][i], hat: true, skin: SKINS[(i + 1) % 5], arms: on || tool === "drum" ? tool : "low", tool, ...o };
    if (on && tool === "drum" && beat(t, 300)) p.hl = [-4, PF - headTopRow(p) - 7];
    if (env.cold) p.shawl = BLANKET[(i + 2) % 4];
    return person("band", x, u, p, { i, playing: !!on });
  });
}
const FW = { kind: "w", c: "3", c2: "W", shawl: "4", drape: true, skin: "s" };
const ATT = (i) => ({ kind: "w", c: i ? "5" : "4", c2: "W", shawl: "v", drape: true, skin: i ? "s" : "S", bunch: true });
// an attendant; in the rain she holds an umbrella over the Flower Woman
function attendant(S, G, i, x, u, o = {}) {
  const p = { ...ATT(i), drape: !S.env.cold, arms: "hold", ...o }, e = i ? -1 : 1;
  if (!S.env.rain || S.env.storm) return [person("attendant", x, u, p, { i })];
  p.arms = i ? "umbrellaL" : "umbrella"; p[i ? "hr" : "hl"] = [-e * 3, 7];
  return [person("attendant", x, u, p, { i }), thing("cover", x + e * 6, u + 11, "umbrella", { c: i ? "5" : "4" }, -u + 0.3, { i })];
}
// seated at the ground's side, her attendants standing beside her, all day;
// her eyes on the dance
function presiding(S, G, o = {}) {
  const look = G.band ? -1 : 1, res = [...fixed(S, G), person("flower", G.fw, G.seatU + 1, { ...FW, drape: !S.env.cold, sit: "seat", arms: "flowers", head: o.head || "front", look })];
  for (const i of [0, 1]) res.push(...attendant(S, G, i, G.fw + (i ? G.side : -G.side), G.seatU, { head: o.head || "front", look }));
  return res;
}
// what stands there in every scene of the Sunday: her bench, and in the heat
// a jar of water at the ground's edge; in a storm the flyers' ropes in a coil
function fixed(S, G) {
  const res = [thing("bench", G.fw, G.seatU, "bench", {}, -G.seatU - 0.5)];
  if (S.env.hot) res.push(thing("jar", G.jar.x, G.jar.u, "jar", {}, -G.jar.u));
  if (S.env.storm) { const c = roundOf(S, G); res.push(thing("coil", c.x, c.u + 1, "coil", {}, -c.u - 1)); }
  return res;
}
function notes(res, t, from, to, x, u, id, step = 900) {
  for (let s = from, i = 0; s < to; s += step, i++) if (t >= s && t < s + step) res.push({ k: "note", id: `${id}${i}`, x: Math.round(x + (i % 3) * 5), u: Math.round(u), type: "none", p: {}, z: 500, op: 1, f: i % 2 });
}
// breath beside the mouth, on the side the face looks to; none from somebody
// seen from behind
function breaths(S, res, t) {
  if (!S.env.cold) return;
  res.filter((i) => i.type === "person").forEach((i, n) => {
    const hv = i.p.hv || i.p.v || "f", at = (t + n * 370) % 2400;
    if (at > 900 || hv === "b") return;
    const e = hv === "l" ? -1 : hv === "r" ? 1 : i.face || 1;
    // the three who sit close together breathe upwards, not at each other
    const close = i.k === "flower" || i.k === "attendant";
    res.push(thing("breath", i.x + (i.p.hx || 0) + e * (close ? 6 : 7 + at / 250), i.u + PF - headTopRow(i.p) - 4 + (close ? at / 250 : 0), "puff", {}, -i.u - 0.1, { of: i.k, side: e }));
  });
}
// the slope's crowd sits between us and the dance: backs, hair and hats. Now
// and then two neighbours turn their heads to each other. how[k] = changes
// keeps: what was handed out in an earlier scene is still in their hands
function slope(S, t, how = {}, keeps = true) {
  const { env, gifts } = S, res = [], given = gifts ? GIVEN(geomOf(S)) : {}, turnN = Math.floor(t / 1700);
  crowdOf(S).forEach((c, i) => {
    const { has = keeps ? given[c.k] : null, ate, ...h } = how[c.k] || {}, pair = Math.floor((i + turnN) / 2), talks = pair % 3 === 1;
    const p = dress(S, { ...CROWD[c.k], sit: "ground", v: "b", arms: "lap", ...(talks && !h.hv && !h.head ? { hv: (i + turnN) % 2 ? "l" : "r" } : {}), ...h }, i);
    if (has && !p.hl) p.hl = [-7, 7];
    if (gifts && c.k === "girl" && !p.streak) p.streak = gifts.col;
    if (env.hot && c.k !== "girl") p.hat = true;
    if (env.rain && !env.storm) { p.hat = false; if (!p.hr) p.arms = "umbrella"; }
    res.push(person("crowd", c.x, c.u, p, { who: c.k }));
    // the fruit in the left hand; eaten, it goes up before the face, unseen from behind
    if (has) res.push(thing("orange", c.x + p.hl[0], c.u + p.hl[1] + 1, "fruit", { c: has }, ate ? -c.u - 0.1 : 420, { held: c.k, to: c.k }));
    if (env.rain && !env.storm) res.push(thing("umbrella", c.x + 6, c.u + (p.kid ? 5 : 8), "umbrella", { c: ["u", "E", "3", "2"][i % 4] }, -c.u + 0.3, { who: c.k }));
    if (env.hot && (i === 0 || i === 5)) { p.arms = "umbrella"; res.push(thing("sunshade", c.x + 6, c.u + 9, "umbrella", { c: i ? "n" : "1" }, -c.u + 0.3, { who: c.k })); }
  });
  return res;
}
// the canvas roof at the ground's side: in rain over the band, in a storm
// wide enough for everybody, from the slope to the back
function shelter(S, G) {
  const { env } = S;
  if (!env.rain) return [];
  if (env.storm) return [thing("roof", 2, G.band ? 62 : 85, "roof", { w: S.W - 4, h: (G.band ? 62 : 85) - 1 }, -G.bandU - 4)];
  if (G.band) return [];
  const x0 = G.players[0][0] - 10;
  return [thing("roof", x0, 73, "roof", { w: S.W - 2 - x0, h: 73 - G.bandU }, -G.bandU - 1)];
}
const chapelAt = (G) => (G.band ? [] : [thing("chapel", G.chapel.x, G.chapel.u, "chapel", {}, -G.chapel.u)]);
const poleAt = (S, G) => (G.band ? [] : [thing("pole", G.px, G.base, "pole", { h: G.top - G.base, frame: !G.cut }, -G.base, {})]);
const tiny = (k, x, u, pose, o, z, more) => thing(k, x, u, "flyer", { pose, ...o }, z, more);

// ---- the scenes on the hilltop
// a fox across the dance ground, up to below the pole, a look, and on
function hillEmpty(S, G, t) {
  const stop = G.px + 13, hi = G.band ? 14 : 50, lo = G.band ? 6 : 26;
  const x = t < 3200 ? mix(S.W + 10, stop, t / 3200) : t < 5600 ? stop : mix(stop, -12, span(t, 5600, 7900));
  const u = t < 3200 ? mix(lo, hi, clamp(t / 3200, 0, 1)) : mix(hi, hi - 8, span(t, 5600, 7900));
  const looks = t >= 3500 && t < 5400, moving = t < 3200 || t >= 5600;
  return [...chapelAt(G), ...poleAt(S, G), thing("fox", x, u, "fox", { f: looks ? 2 : moving ? beat(t, 180) : 1 }, -u, { looks })];
}
// two men far back at the pole, small; a sweeper on the dance ground
function poleBare(S, G, t) {
  const { W, env } = S, res = [...chapelAt(G), ...poleAt(S, G)];
  const come = span(t, 0, 2000), go = span(t, 8000, 9900), up = Math.min(span(t, 2300, 4300), 1 - span(t, 6300, 8000)), walking = (come < 1 && come > 0) || go > 0, busy = come >= 1 && !go;
  const men = [{ c: "6", c2: "v" }, { c: "B", c2: "1" }];
  men.forEach((m, i) => {
    const stand = G.px + (i ? 9 : 0), x = mix(mix(-10 - (i ? 0 : 12), stand, come), -10 - (i ? 0 : 12), go), climbing = !G.band && i === 0 && up > 0;
    const o = { ...m, hat: !env.rain, step: walking ? beat(t + i * 150, 220) : climbing ? beat(t, 400) : 0 };
    if (env.rain) o.c2 = CAPE[i]; else if (env.cold) o.c2 = BLANKET[i];
    res.push(tiny("man", x, G.base + (climbing ? up * 26 : 0) - (i ? 2 : 0), climbing ? "climb" : busy ? "reach" : "stand", o, -G.base + 0.4 + i * 0.1, { i, climbing }));
  });
  // the rope's end in the second man's hand, hanging down the pole
  if (busy) res.push(thing("rope", G.px + 11, G.base + 5, "rope", G.band ? { x2: G.px + 2, u2: G.base + 7, sag: 3 } : { x2: G.px + 1, u2: G.base + 20, sag: 2 }, -G.base + 0.45));
  const s = mix(W + 16, -18, span(t, 300, 9800)), q = { kind: "w", c: "5", c2: "1", skin: "s", arms: "broom", leg: beat(t, 260) };
  if (env.rain) q.hood = "7";
  if (env.cold) q.shawl = "6";
  res.push(person("sweeper", s, G.band ? 2 : 24, q, { face: -1 }));
  return res;
}
// how high the path lies at x
const pathUp = (pts, x) => { for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]]; if (x >= b[0]) return mix(a[1], b[1], clamp((a[0] - x) / (a[0] - b[0]), 0, 1)); } return pts[pts.length - 1][1]; };
const laneOf = (G, name) => (x) => (G.band ? Math.min(18, pathUp(G.path[name], x)) : pathUp(G.path[name], x));
function walker(S, p, i) {
  const { env } = S;
  if (env.cold) p.shawl = BLANKET[i % 4];
  if (env.rain) { p.hood = CAPE[i % 4]; p.hat = false; }
  return p;
}
function walkUp(S, G, t) {
  const { W, env } = S, res = [...chapelAt(G), ...poleAt(S, G)];
  const GAP = 17, row = [...[0, 1, 2].map((i) => ["pink", i]), ...[0, 1, 2].map((i) => ["yg", i]), ...[0, 1, 2, 3].map((i) => ["band", i])];
  const childX = W - 24, give = 1, total = W + 30 + row.length * GAP, speed = total / 15600;
  // the file stops for a moment while the child is given a streamer
  const meetAt = (W + 10 + give * GAP - (childX + 7)) / speed, HOLD = 1300;
  const clock = t < meetAt ? t : t < meetAt + HOLD ? meetAt : t - HOLD, got = t >= meetAt + 800;
  const lane = laneOf(G, "walk-up");
  row.forEach(([kind, i], n) => {
    const x = W + 10 + n * GAP - clock * speed;
    if (x < -15 || x > W + 14) return;
    const u = lane(x), halt = t >= meetAt && t < meetAt + HOLD, leg = halt ? 0 : beat(t + n * 130, 240);
    if (kind === "band") {
      const p = walker(S, { kind: "m", c: BLANKET[i], c2: ["W", "3", "2", "y"][i], hat: true, skin: SKINS[i], arms: PLAY[i], tool: PLAY[i], leg }, i);
      res.push(person("band", x, u, p, { i, face: -1 })); return;
    }
    const flowers = (kind === "yg" && i < 2);
    const p = walker(S, { kind: i % 2 ? "m" : "w", c: env.rain ? "q" : "W", c2: "W", skin: SKINS[(i + n) % 5], col: kind, arms: flowers ? "flowers" : "sheaf", leg, str: "" }, i);
    p.cloth = env.wind ? 1 : 0;
    res.push(person(flowers ? "carrier" : "dancer", x, u, p, { i: n, col: kind, face: -1 }));
  });
  // townspeople at the path's foot; they wave while the file goes by
  const town = [["w1", W - 58], ["m1", W - 41]], passing = t < 13600;
  town.forEach(([k, x], i) => {
    const waves = passing && t % 2600 < 1700, it = person("town", x, 1, walker(S, { ...CROWD[k], arms: waves ? "wave" : "down" }, i), { who: k });
    if (waves) it.p.hr = [7 + beat(t + i * 200, 300), PF - headTopRow(it.p) - 2];
    res.push(it);
  });
  const child = person("child", childX, 2, walker(S, { ...CROWD.girl, arms: "down" }, 2), { who: "child" });
  res.push(child);
  const d = res.find((i) => i.k === "dancer" && i.i === give), mx = childX + 4, mu = 17;
  if (t >= meetAt && t < meetAt + HOLD && d) {
    reach(d, -1, mx + 1, mu + 1); reach(child, 1, mx, mu - 1);
    res.push(thing("streamer", mx, mu, "strip", { c: d.col }, 400, { held: t < meetAt + 800 ? "dancer" : "both" }));
  } else if (got) {
    const wx = childX + 8, wu = 13 + beat(t, 400);
    reach(child, 1, wx, wu);
    res.push(thing("streamer", wx, wu, "strip", { c: "pink" }, 400, { held: "child" }));
  }
  return res;
}
// dawn: up the path with cushions; the girl runs ahead and stops below the
// pole, her head tipped back
function climbScene(S, G, t) {
  const { W, env } = S, res = [...chapelAt(G), ...poleAt(S, G)];
  const who = W < 160 ? ["gf", "w1", "m1"] : ["gf", "w1", "m1", "w2", "m2"], lane = laneOf(G, "climb");
  who.forEach((k, n) => {
    const x = W + 14 + n * 22 - span(t, 4600, 18200) * (W + 40 + who.length * 22);
    if (x < -15 || x > W + 14) return;
    const p = walker(S, { ...CROWD[k], arms: "cushion", leg: beat(t + n * 170, 300) }, n);
    res.push(person("climber", x, lane(x), p, { who: k, i: n, face: -1 }));
  });
  // she walks on before the others reach her
  const stop = G.px + 13, run = span(t, 0, 4200), goes = Math.min(10000, 4600 + (13600 * (W - 4 - stop)) / (W + 40 + who.length * 22)), away = span(t, goes, goes + 1600), x = away ? mix(stop, -14, away) : mix(W + 12, stop, run);
  const moving = run < 1 || away > 0, looks = run >= 1 && !away && t > 4500;
  const q = walker(S, { ...CROWD.girl, v: "l", leg: moving ? beat(t, 150) : 0, arms: moving ? "out" : looks ? "point" : "down", head: looks ? "up" : "front" }, 1);
  if (looks) q.hx = 1;
  res.push(person("girl", x, lane(x), q, { who: "girl", looks }));
  return res;
}
// dusk: down the path; she walks backwards, looking at the pole's top
function goingDown(S, G, t) {
  const { W } = S, res = [...chapelAt(G), ...poleAt(S, G)];
  const who = W < 160 ? ["w1", "gf", "girl"] : ["w2", "m1", "w1", "gf", "girl"], n = who.length, lane = laneOf(G, "going-down");
  const go = (t / 13900) * (W + 28 + n * 20);
  who.forEach((k, i) => {
    const x = go - 14 - i * 20;
    if (x < -15 || x > W + 14) return;
    const girl = k === "girl", backwards = girl && x < W * 0.7;
    const p = walker(S, { ...CROWD[k], arms: girl ? "down" : "cushion", leg: beat(t + i * 170, backwards ? 420 : 300), head: backwards ? "up" : "front" }, i);
    if (girl) { p.streak = S.given || "pink"; p.v = backwards ? "l" : "r"; if (backwards) p.hx = 1; }
    res.push(person(girl ? "girl" : "climber", x, lane(x), p, { who: k, i, backwards, face: 1 }));
  });
  return res;
}
// the Flower Woman comes with her attendants, speaks, and takes her seat
function flowerWoman(S, G, t) {
  const res = [...chapelAt(G), ...poleAt(S, G), ...shelter(S, G), ...fixed(S, G), ...players(S, G, t, false)];
  const how = {};
  if (t > 6200 && t < 10200) how.gf = { head: beat(t, 550) ? "down" : "front", hv: "b" };
  if (S.flown && t < 2500) how.girl = { head: "up", hv: "l" };
  res.push(...slope(S, t, how));
  const lane = G.band ? 4 : 24, tight = G.mid && S.env.storm, gap = tight ? 13 : G.mid ? 20 : 24, come = span(t, 0, 4200), back = span(t, 10600, 14200), stop = G.ring - (tight ? 4 : 0); // clear of the ropes' coil
  const seats = [G.fw, G.fw - G.side, G.fw + G.side], talks = t > 4600 && t < 10400;
  [0, 1, 2].forEach((i) => {
    const dx = [0, -gap, gap][i], x = mix(mix(S.W + 14 + (i === 0 ? gap : i === 1 ? 0 : 2 * gap), stop + dx, come), seats[i], back), u = mix(lane, G.seatU, back);
    const moving = (come > 0 && come < 1) || (back > 0 && back < 1), leg = moving ? beat(t + i * 140, 260) : 0;
    if (i) { res.push(...attendant(S, G, i - 1, x, u, { leg })); return; }
    const p = { ...FW, drape: !S.env.cold, arms: "flowers", leg };
    if (back >= 1) p.sit = "seat";
    if (talks) p.hy = beat(t, 900) ? 0 : -1;
    res.push(person("flower", x, u + (back >= 1 ? 1 : 0), p, { z: -u - 0.2 }));
    // beside her head, now to one side and now to the other: to everybody (never over it, where it could be taken for a crown)
    if (talks) { const n = Math.floor((t - 4600) / 1000), e = n % 2 ? -1 : 1; res.push({ k: "speech", id: `s${n}`, x: Math.round(x + e * 9), u: u + PF - headTopRow(p) - 3, type: "none", p: {}, z: 500, op: 1, f: n % 2, e }); }
  });
  return res;
}
// the group: in one after another, step, turn, cross, ring, stop; off one
// after another, and the others, who have waited at the edge, on
const DANCE = { on: 6300, turned: 9500, crossed: 12000, ring: 13300, round: 17300, lines: 18600, off: 20000 };
function danceScene(S, G, t) {
  const { W, env, turn } = S, col = turn.group, D = DANCE;
  const res = [...chapelAt(G), ...poleAt(S, G), ...shelter(S, G), ...presiding(S, G)];
  const how = S.flown && t < 2500 ? { girl: { head: "up", hv: "l" } } : {};
  res.push(...players(S, G, t, t > 300 && t < D.lines), ...slope(S, t, how));
  G.players.forEach(([x, u], i) => { if (i % 2 === 0) notes(res, t, 500 + i * 300, D.lines - 400, x + 6, u + (env.rain ? 30 : 20), `d${i}-`, 1300); });
  const steps = (i) => ({ leg: beat(t + i * 60, 380), du: beat(t, 380) });
  const spin = (from, ms, str) => (i) => ({ ...turning(Math.floor((t - from) / ms) + (str === "ring" ? i : 0), str === "ring" ? "half" : str), leg: beat(t, 200), cloth: beat(t, 300) ? 1 : -1 });
  if (!turn.ground && t < D.on) res.push(...comeOn(S, G, col, t, null, steps).filter((d) => d.x < W + 14));
  else if (t < D.on) res.push(...standing(S, G, col, steps));
  else if (t < D.turned) res.push(...standing(S, G, col, spin(D.on, 200, t > D.on + 300 && t < D.turned - 300 ? "fly" : "half"))); // all at once: the paper flies out
  else if (env.storm) {
    // under the canvas they stay in their places: steps to the side, and turn
    const n = Math.floor((t - D.turned) / 2000), r = t - D.turned - n * 2000;
    res.push(...standing(S, G, col, (i) => (t > D.lines ? { leg: Math.floor(t / 700) % 6 === i ? 1 : 0, look: Math.floor(t / 1400 + i / 3) % 3 - 1 } : n % 2 ? spin(D.turned, 250, "half")(i) : { leg: beat(t, 250), dx: Math.round(3 * Math.sin((r / 2000) * 2 * Math.PI)) })));
  } else if (t < D.crossed) {
    // the two lines change places and back
    const a = Math.sin(span(t, D.turned, D.crossed) * Math.PI), lane = LANE(G), L = LINES(G);
    res.push(...standing(S, G, col, (i) => ({ du: mix(0, lane[1 - L[i][1]] - lane[L[i][1]], a), leg: beat(t + i * 90, 220), cloth: beat(t, 350) ? 1 : -1, v: L[i][1] === (t < (D.turned + D.crossed) / 2 ? 0 : 1) ? "b" : "f" })));
  } else if (t < D.lines) {
    // a ring that goes round, every dancer turning in it; each steps into it
    // from the nearest place in the lines, one after another
    const lane = LANE(G), rx = G.mid ? 21 : G.band ? 28 : 33, ry = G.band ? 6 : 9, mu = (lane[0] + lane[1]) / 2, L = LINES(G), round = span(t, D.ring, D.round) * 2 * Math.PI;
    res.push(...standing(S, G, col, (i) => {
      const a = (L[i][2] * Math.PI) / 180 + round, late = i * 90, w = t < D.ring ? span(t, D.crossed + late, D.ring - 540 + late) : 1 - span(t, D.round + late, D.lines - 540 + late);
      const x = mix(L[i][0], rx * Math.cos(a), w), u = mix(lane[L[i][1]], mu + ry * Math.sin(a), w);
      return { ...spin(D.crossed, 300, "ring")(i), dx: x - L[i][0], du: u - lane[L[i][1]] };
    }));
  } else if (t < D.off) res.push(...standing(S, G, col, () => ({ str: t < D.lines + 400 ? "half" : "rest", dir: -1 }))); // the paper falls back a moment late
  else {
    const at = spots(S, G), low = G.band ? 9 : 16, pace = (Math.max(...at.map((q) => q[0])) + 34) / 3400;
    res.push(...file(S, col, byX(at), (i) => [at[i], [at[i][0], low], [-16, low]], t - D.off, pace).filter((d) => d.x > -15));
  }
  if (env.storm) return res;
  // the second group comes to the edge while the ring goes round, and waits
  if (t >= D.ring - 800 && t < D.off + 1700) {
    const lane = G.band ? 2 : 20, sips = env.hot && t > 16200 && t < 19600;
    res.push(...file(S, turn.after, G.wait.map((q, i) => i), (i) => [[W + 14 + (G.mid ? 12 : 0), lane], [G.wait[i][0], lane], G.wait[i]], t - D.ring + 800, 0.036, (i) => ({ v: "l", arms: sips && i === 0 ? (t > 17000 && t < 18900 ? "drink" : "cup") : null })).filter((d) => d.x < W + 14).map((d) => ({ ...d, waits: true })));
  } else if (t >= D.off + 1700) res.push(...comeOn(S, G, turn.after, t - D.off - 1700, G.wait).filter((d) => d.x < W + 14).map((d) => ({ ...d, next: true })));
  return res;
}
// ---- the flyers: up the pole, four to the frame's four sides and one to the
// top; they lean back together, go round and round and down, swing upright,
// land on their feet, let go of the rope and walk off behind the chapel
const LEAN = 11000, DOWN = 13000, CLIMB = 4200;
// where no pole is drawn they come in over the edge sooner; down: when the
// circle has sunk to the ground and stands still. Then one after another
// swings upright (three drawings), stands, takes the rope off and goes
const downAt = (S) => (S.mode === "band" ? 9000 : DOWN), downEnd = (S) => DOWN + (S.env.rain ? 17000 : 15500);
const NEXT = 700, UPRIGHT = 950, landAt = (S) => downEnd(S) + 3 * NEXT + UPRIGHT;
// the way down, 0 to 1, with a gentle beginning and end
const sunk = (S, t) => { const q = span(t, downAt(S), downEnd(S)); return (q < 0.1 ? 5 * q * q : q > 0.9 ? 0.9 - 5 * (1 - q) * (1 - q) : q - 0.05) / 0.9; };
// the phone row has no pole: up there everything goes softly out of sight, the
// ropes high up, the men lower (each as a whole, by where his feet are), so
// that he comes into sight under a rope that is already seen, and joined to it.
// [nothing is seen from here up, all is from here down]
const veilOf = (S) => { const man = Math.min(86, S.H - 18); return { rope: [S.H, S.H - 20], man: [man, man - 14] }; };
const TURNS = 3 + 5 / 9, LAST = 200; // and where that leaves the first of them, in degrees
// the frame's four sides, seen a little from below: right, back, left, front
const SIDES = [[13, 0, 1], [5, 2, 1], [-13, 0, -1], [-5, -1, -1]];
// in a storm: the leader in the middle, the four round him, under the canvas,
// between the Flower Woman and the band, behind the slope's heads and in
// front of the dancers. The ring is deep enough for the one behind the leader
// to be seen over him, and for the one in front to leave his face free
function roundOf(S, G) {
  const x0 = G.band ? 76 : G.fw + G.side + 10, x1 = G.band ? S.W - 48 : G.players[0][0] - (G.mid ? 4 : 10), x = Math.round((x0 + x1) / 2);
  return { x, u: G.band ? 14 : 34, rx: Math.min(34, x1 - x), ry: G.band ? 11 : 12 };
}
function roundWalk(S, G, t) {
  const c = roundOf(S, G), res = [], end = 38000, leaving = t > end, turn = span(t, 4300, end) * 2 * Math.PI * 4;
  const plain = (i) => ({ kind: "m", c: "W", c2: "W", skin: SKINS[i % 5] }), lane = c.u - c.ry, out = S.W + 10;
  const place = (i) => { const a = Math.PI * 1.25 + (i * Math.PI) / 2 + turn; return [c.x + c.rx * Math.cos(a), c.u + c.ry * Math.sin(a), a]; };
  // in one after another from the chapel's side, each straight up to his
  // place (left back, left front, the leader, right back, right front), and
  // off again the other way round
  const ways = [3, 0, 4, 2, 1].map((i) => { const [x, u] = i === 4 ? [c.x, c.u] : place(i); return { i, x, u, far: out - x + u - lane }; }), pace = ways[0].far / 3200;
  const walk = (i) => {
    const rank = ways.findIndex((w) => w.i === i), w = ways[rank], late = (leaving ? 4 - rank : rank) * 11, d = Math.max(0, (leaving ? t - end - 300 : t) * pace - late);
    const at = along(leaving ? [[w.x, w.u], [w.x, lane], [out, lane]] : [[out, lane], [w.x, lane], [w.x, w.u]], d);
    return { x: at.x, u: at.u, moving: d > 0 && !at.done, off: leaving ? at.done : d <= 0, v: at.dx > 0 ? "r" : at.dx < 0 ? "l" : leaving ? "f" : "b" };
  };
  const L = walk(4), plays = t >= 3600 && t < end - 400;
  if (!L.off) res.push(person("leader", L.x, L.u, { ...plain(4), arms: plays ? "flute" : "down", v: L.moving ? L.v : "f", leg: L.moving ? beat(t, 240) : 0 }, { playing: plays }));
  for (let i = 0; i < 4; i++) {
    // a slow, even circle; each faces the way he walks
    const q = walk(i), on = t >= 4300 && t < end, [x, u, a] = place(i), s = Math.sin(a), holds = t >= 3700 && t < end + 200;
    if (q.off) continue;
    const v = q.moving ? q.v : s < -0.5 ? "r" : s > 0.5 ? "l" : Math.cos(a) > 0 ? "b" : "f";
    const it = person("walker", q.moving ? q.x : x, q.moving ? q.u : u, { ...plain(i), v, arms: holds ? "rope" : "down", leg: q.moving || on ? beat(t + i * 120, 300) * (v === "f" || v === "b" ? 2 : 1) : 0 }, { i, round: on });
    res.push(it);
    if (holds) {
      // the rope's end in the hand nearer the middle; the rope sags to its
      // coil, behind the leader for whoever is behind him
      const hands = handsAt(v === "r" ? { ...it.p, v: "l" } : it.p).map(([hx, y]) => [it.x + (v === "r" ? -hx : hx), it.u + PF - y]), h = hands.sort((m, n) => Math.abs(m[0] - c.x) - Math.abs(n[0] - c.x))[0];
      const k = Math.min(span(t, 3700, 4300), 1 - span(t, end - 500, end + 100)), z = it.u > c.u ? Math.min(-it.u + 0.1, -c.u - 0.1) : -it.u + 0.1;
      if (k > 0) res.push(thing("ropeend", c.x, c.u + 1, "rope", { x2: mix(c.x, h[0], k), u2: mix(c.u + 1, h[1], k), sag: 3 }, z, { i, hand: k === 1 ? h : null }));
    }
  }
  return res;
}
function flyerScene(S, G, t) {
  const { W, env, turn } = S, col = turn.group, land = landAt(S), { px, base, top, rmax } = G;
  // where the climb is not seen, the heads go back one after another
  const late = { gf: 900, girl: 1900, m1: 2900 }, risen = (at) => !G.band || t > at, up = t > 800 && t < land + 300, sigh = t >= land + 300 && t < land + 3000, res = [...chapelAt(G), ...poleAt(S, G), ...shelter(S, G), ...presiding(S, G, { head: up && risen(7000) && !env.storm ? "up" : "front" }), ...players(S, G, t, t > land + 4200, up && !env.storm ? { head: "up", look: -1 } : {})];
  // on the slope the heads turn to the pole and tip back
  const how = {};
  const a = sunk(S, t) * TURNS * 2 * Math.PI, turns = up && t > downAt(S) && t < downEnd(S);
  for (const c of crowdOf(S)) how[c.k] = env.storm ? {} : up && !risen(late[c.k]) ? { hv: "b" } : up ? { head: "up", hv: c.x > px + 26 ? "l" : c.x < px - 12 ? "r" : "b" } : sigh ? { head: "down", hv: "b" } : {};
  if (turns && !env.storm) {
    // the girl's head goes round with one of them; the grandfather holds his hat
    how.girl = { head: "up", hv: ["r", "b", "l", "b"][Math.floor(((a + Math.PI / 4) / (Math.PI / 2)) % 4)], hx: Math.round(1.4 * Math.cos(a)), hy: Math.round(-Math.sin(a)) };
    how.gf = { ...how.gf, arms: "hat", hl: [-4, 4], holds: true };
  }
  else if (G.band && !env.storm && up && t < downAt(S)) {
    // the girl points up to where they will come from; he takes hold of his hat
    if (t > 7800) how.girl = { ...how.girl, hr: [6, 15 + beat(t, 500)] };
    if (t > 8400) how.gf = { ...how.gf, arms: "hat", hl: [-4, 4], holds: true };
  }
  res.push(...slope(S, t, how));
  G.players.forEach(([x, u], i) => { if (i % 2 === 0) notes(res, t, land + 4400 + i * 200, LEN.flyers - 500, x + 6, u + (env.rain ? 30 : 20), `f${i}-`, 900); });
  const flute = G.band && !env.storm ? 6200 : env.fog ? 9800 : env.storm ? 3900 : 10500;
  if (env.storm) {
    // nobody on the pole: the slow circle goes round on the ground
    const c = roundOf(S, G);
    res.push(...standing(S, G, col, (i) => ({ look: Math.sign(Math.round(1.4 * Math.cos(span(t, 4300, 38000) * 8 * Math.PI + i * 0.3))), leg: Math.floor(t / 900) % 6 === i ? 1 : 0 })), ...roundWalk(S, G, t));
    notes(res, t, flute, 37000, c.x + 8, G.band ? 62 : 87, "l", 1500);
    return res;
  }
  // the dancers stand in their lines, turned to the pole, and look up; in the
  // heat two of them first drink at the jar
  const sip = env.hot ? { [G.mid ? 1 : 2]: [G.jar.x - 9, G.jar.u - 2, "r", 300], [G.mid ? 3 : 5]: [G.jar.x + 9, G.jar.u - 1, "l", 900] } : {}, at = spots(S, G);
  res.push(...at.map(([x, u], i) => {
    const q = sip[i], s = q ? t - q[3] : 9e9;
    if (s < 7600 && q) {
      const w = Math.min(span(s, 0, 1300), 1 - span(s, 6200, 7500)), there = w === 1, v = there ? q[2] : s < 1300 === q[0] > x ? "r" : "l";
      return dancer(S, col, i, mix(x, q[0], w), mix(u, q[1], w), { v, leg: there ? 0 : beat(t, 200), arms: !there ? null : s > 2300 && s < 5200 ? "drink" : "cup" });
    }
    return dancer(S, col, i, x, u, up && risen(3700 + i * 500) ? { v: "l", head: "up" } : up ? { v: "l" } : sigh ? { v: "l", head: "down" } : t > land ? { leg: Math.floor(t / 600) % 6 === i ? 1 : 0 } : {});
  }));
  const white = { wet: env.rain }, drift = env.wind ? 4 : 0;
  // round the pole: how far each has turned, from his side of the frame
  const low = sunk(S, t), turned = low * TURNS * 2 * Math.PI, end = downEnd(S), from = downAt(S);
  if (G.band) res.push({ k: "veil", type: "none", x: 0, u: 0, z: 0, op: 1, p: veilOf(S) });
  const climbFrom = (i) => 1700 + i * 900, walkIn = (i) => { const wait = px - i * 6, x = t < climbFrom(i) - 450 ? mix(-8, wait, span(t, i * 250, i * 250 + 1300)) : mix(wait, px, span(t, climbFrom(i) - 450, climbFrom(i))); return { x, on: t >= i * 250, step: x === wait ? 0 : beat(t, 200) }; };
  for (let i = 0; i < 4; i++) {
    const s = climbFrom(i), c = span(t, s, s + CLIMB), [sx, su, out] = SIDES[i];
    // with no pole they only come down from above the band's edge
    if (G.band && t < from) {
      // the ropes come down first
      const a0 = (i * Math.PI) / 2, hx = px + 12 * Math.cos(a0), hu = top + 2 * Math.sin(a0) - 1, k = span(t, from - 1600, from);
      if (k > 0) res.push(thing("rope", hx, hu, "rope", { x1: hx, u1: hu, x2: mix(hx, Math.round(px + 11 * Math.cos(a0)), k), u2: mix(hu, Math.round(Math.min(90, S.H - 14) + 2 * Math.sin(a0)), k), flight: true }, -base, { i, on: null }));
      continue;
    }
    if (t < s) { const w = walkIn(i); if (w.on) res.push(tiny("flyer", w.x, base, "stand", { ...white, step: w.step }, -base + 0.2 + i * 0.01, { i })); continue; }
    if (c < 1) { res.push(tiny("flyer", px, mix(base, top, c), "climb", { ...white, step: beat(t, 260) }, -base + 0.2, { i, climbing: true })); continue; }
    const z = -base + (i === 1 ? -0.3 : 0.3);
    if (!G.band && t < LEAN) {
      const w = span(t, s + CLIMB, s + CLIMB + 700);
      res.push(tiny("flyer", px + sx * w, top + su * w, w < 1 ? "stand" : "sit", { ...white, step: w < 1 ? beat(t, 180) : 0 }, z, { i, seated: w >= 1 })); continue;
    }
    if (!G.band && t < DOWN) {
      // all four together, slowly, out from the frame until the head is down
      const deg = Math.round((180 * span(t, LEAN + 200, DOWN - 100)) / 15) * 15;
      res.push(deg < 20 ? tiny("flyer", px + sx, top + su, "sit", white, z, { i, seated: true }) : tiny("flyer", px + sx, top + su, "fall", { ...white, a: out * deg }, z, { i, leaning: deg }));
      res.push(thing("rope", px, top + 1, "rope", { x2: px + sx, u2: top + su }, z - 0.01, { i, on: "feet" }));
      continue;
    }
    const ang = (i * Math.PI) / 2 + turned, cos = Math.cos(ang), sin = Math.sin(ang), blend = G.band ? 1 : span(t, DOWN, DOWN + 1500), r = mix(11, rmax, low);
    const x = Math.round(mix(px + sx, px + r * cos, blend) + drift * Math.min(1, low * 3)), // the circle is seen almost level, so that no rope crosses who is behind;
      // its depth opens in the last piece, where they stand apart
      ground = Math.round(base + mix(2, 4, span(low, 0.988, 1)) * sin), hub = { x: px + 12 * cos, u: top + 2 * sin - 1 };
    const front = sin < 0, zz = -base + (front ? 0.5 : -0.5) - sin * 0.1, h0 = G.band ? Math.min(90, S.H - 14) + 2 * sin : mix(top + su, top + 2 * sin, blend);
    // the rope: straight from the frame to his feet, or to his waist from the
    // side, or hanging slack beside him (pts: the loose loop at its end)
    const rope = (x2, u2, on, more = {}, pts = null) => res.push(thing("rope", hub.x, hub.u, "rope", { x2, u2, x1: hub.x, u1: hub.u, ...(pts ? { pts } : {}), flight: true }, zz + (on === "feet" ? -0.01 : 0.01), { i, on, ...more }));
    // whose turn it is to land: the nearest to the way off first
    const order = [0, 1, 2, 3].sort((m, n) => (G.band ? -1 : 1) * (Math.cos(((n * 90 + LAST) * Math.PI) / 180) - Math.cos(((m * 90 + LAST) * Math.PI) / 180))), s0 = end + order.indexOf(i) * NEXT, d = t - s0;
    const e = cos < 0 ? 1 : -1, side = G.mid || G.band ? 4 : 5; // e: the side of the pole, where the rope comes from
    if (d < 0) {
      const u = Math.round(mix(h0, ground + 12, low));
      res.push(tiny("flyer", x, u, "fall", { ...white, a: 180 }, zz, { i, hanging: true, behind: !front, r })); rope(x, u, "feet");
    } else if (d < UPRIGHT) {
      // near the ground he swings upright round his own waist: on his side,
      // level, then feet down. The drawings have their places in SWINGS
      const n = d < 300 ? 1 : d < 600 ? 2 : 3, u = ground + [0, 11, 8, 5][n] - (d > 800 ? 1 : 0);
      res.push(tiny("flyer", x, u, `swing${n}`, { ...white, e: -e }, zz, { i, swings: n, off: n === 1 ? 0 : 1 })); rope(x, u, n === 1 ? "feet" : "waist");
    } else {
      // on his feet, the rope slack beside him; he takes it off his waist,
      // holds it out, lets go, and it is drawn up; he walks off
      const s1 = d - UPRIGHT, goal = G.band ? -12 : G.chapel.x, w = Math.max(0, s1 - 2400) * 0.034, xx = G.band ? Math.max(goal, x - w) : Math.min(goal, x + w);
      const pose = s1 < 600 ? "stand" : s1 < 1500 ? "untie" : s1 < 2100 ? "off" : "stand", loop = [[x + e * side, ground + 2], [x + e * (side - 1), ground + 1], [x + e * 3, ground + 2], [x + e * 2, ground + 3]];
      if (s1 < 1500) rope(x + e * 2, ground + 2, "waist", {}, [[x + e * side, ground + 9], ...loop.slice(0, 3)]);
      else if (s1 < 2100) rope(x + e * 4, ground + 4, "hand");
      else { const k = span(s1, 2100, 3700); if (k < 1) rope(mix(x + e * 5, hub.x, Math.min(1, k * 1.3)), mix(ground + 4, hub.u, k), null); }
      if (xx !== goal) { const k = span(w, 0, 25), u = mix(ground, G.band ? ground : G.edge(xx) - 3, k); res.push(tiny("flyer", xx, u, pose, { ...white, step: w ? beat(t + i * 90, 200) : 0, ...(pose === "off" ? { e } : {}) }, w ? -Math.max(u, G.band ? 0 : G.chapel.u + 0.5) : zz, { i, landed: true, held: s1 < 2100, walks: w > 0 })); }
    }
  }
  const s5 = climbFrom(4), c5 = span(t, s5, s5 + CLIMB), dn = span(t, land + 300, land + 4500), high = top + 8, off = Math.max(0, t - land - 4500) * 0.036;
  if (G.band) { /* the fifth is above the edge: only his marks */ }
  else if (t < s5) { const w = walkIn(4); if (w.on) res.push(tiny("leader", w.x, base, "stand", { ...white, step: w.step }, -base + 0.25)); }
  else if (c5 < 1) res.push(tiny("leader", px, mix(base, high, c5), "climb", { ...white, step: beat(t, 260) }, -base + 0.2, { climbing: true }));
  else if (!dn) { const playing = t >= 10000; res.push(tiny("leader", px, high, playing ? "play" : "stand", { ...white, ...(playing ? { hit: beat(t, 350) } : {}) }, -base + 0.35, { playing })); }
  else if (dn < 1) res.push(tiny("leader", px, mix(high, base, dn), "climb", { ...white, step: beat(t, 260) }, -base + 0.2, { climbing: true }));
  else if (px + off < G.chapel.x) res.push(tiny("leader", px + off, mix(base, G.edge(px + off) - 3, span(off, 0, 25)), "stand", { ...white, step: beat(t, 200) }, -Math.max(base - off / 8, G.chapel.u + 0.5), { walks: true }));
  // his marks: from the top, from over the band's edge, or from where the fog begins
  notes(res, t, flute, land + 200, px + 8, G.band ? S.H - 12 : env.fog ? base + 58 : Math.min(top + 16, S.H - 12), "h", 1500);
  return res;
}
// who is given something, and what: oranges and apples
const GIVEN = (G) => (G.mid || G.band ? { girl: "n", m1: "1" } : { girl: "n", m1: "1", m3: "n" });
// the dancers come back with baskets of fruit: along the open ground, then
// each in between two of the first row, and back the same way
function fruitScene(S, G, t) {
  const { W, env, turn } = S, col = turn.group, had = S.gifts;
  const res = [...chapelAt(G), ...poleAt(S, G), ...shelter(S, G), ...presiding(S, G), ...players(S, G, t, t < 14000)];
  G.players.forEach(([x, u], i) => { if (i % 2 === 0) notes(res, t, 500 + i * 400, 13500, x + 6, u + (env.rain ? 30 : 20), `r${i}-`, 1600); });
  const crowd = crowdOf(S), at = spots(S, G), lane = G.band ? 2 : 33, pace = (W + 14 - Math.min(...at.map((q) => q[0])) + (env.storm ? 26 : 13)) / 2700;
  if (t < 4600) res.push(...file(S, col, byX(at, -1), (i) => [at[i], [at[i][0], lane], [W + 14, lane]], t, pace).filter((d) => d.x < W + 13));
  const gives = GIVEN(G), girlX = crowd.find((q) => q.k === "girl").x, row = G.band ? 6 : 10;
  const how = S.flown && t < 2500 ? { girl: { head: "up", hv: "l" } } : {}, list = [];
  const way = (stop) => { const x = W + 16 + stop - girlX - 11; return G.band ? [[x, 8], [100, 8], [80, 21], [stop, 21], [stop, row]] : [[x, 24], [stop, 24], [stop, row]]; };
  const len = (p) => p.reduce((n, q, i) => (i ? n + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);
  const came = span(t, 3000, 6300), go = span(t, 11800, 15400);
  Object.keys(gives).forEach((k, i) => {
    const c = crowd.find((q) => q.k === k), pts = way(c.x + 11), q = along(pts, len(pts) * (go ? 1 - go : came)), girl = k === "girl", mx = c.x + 8, mu = c.u + (girl ? 11 : 13), h = (how[k] = how[k] || {});
    // what was given before is eaten first
    if (had && t < 2600) { h.ate = true; h.hl = [-3, girl ? 12 + beat(t, 430) : 15 + beat(t, 430)]; }
    if (t >= 6000 && t < 11000) h.hv = "r"; // the head turns to the giver
    const near = girl && t >= 6500 && t < 8300; // her paper strips brush the girl's face
    if (t >= 3000 && q.x <= W + 14 && go < 1) {
      const d = dancer(S, col, i * 2 + 1, q.x, q.u, { leg: (came < 1 || go > 0) ? beat(t + i * 110, 220) : 0, arms: "basket", ...(near ? { str: "half", dir: -1 } : {}) });
      d.face = -1; d.to = k;
      if (t >= 6400 && t < 10200) d.p.head = "down";
      list.push(d);
      if (near) list.push(thing("brush", d.x - 9, d.u + 17, "brush", { x2: c.x + 4 + beat(t, 380), u2: c.u + 8, c: col, wet: !!env.rain }, 425, { to: k }));
      if (t >= 6400 && t < 8000) reach(d, -1, mx + 1, mu + 1);
      if (girl && !had) {
        // one of her own strips, pulled loose and put into the girl's hand;
        // the girl puts it into her hair
        const T = PF - headTopRow(d.p), pull = span(t, 8300, 9100);
        if (t >= 8300 && t < 9100) { const sx = mix(d.x - 6, mx, pull), su = mix(d.u + T + 1, mu + 2, pull); reach(d, -1, sx + 1, su); list.push(thing("streamer", sx, su, "strip", { c: col }, 430, { held: "dancer" })); }
        if (t >= 9100 && t < 10100) { reach(d, -1, mx + 1, mu + 2); h.hr = [mx - c.x, mu - c.u]; list.push(thing("streamer", mx, mu + 2, "strip", { c: col }, 430, { held: "both" })); }
      }
    }
    if (t >= 6400 && t < 8000) { h.hr = [mx - c.x, mu - 1 - c.u]; list.push(thing("orange", mx, mu, "fruit", { c: gives[k] }, 420, { held: "both", to: k })); }
    // from the hand that took it into the other one, where it stays
    else if (t >= 8000 && t < 8300) { h.hr = [7, 7]; list.push(thing("orange", c.x + 7, c.u + 8, "fruit", { c: gives[k] }, 420, { held: k, to: k })); }
    else if (t >= 8300) h.has = gives[k];
    if (girl && !had && t >= 10100 && t < 11000) { const w = span(t, 10100, 10800), sx = mix(mx, c.x + 4, w), su = mix(mu + 1, c.u + 11, w); h.hr = [sx - c.x, su - c.u]; list.push(thing("streamer", sx, su + 1, "strip", { c: col }, 430, { held: "girl" })); }
    if (girl && !had && t >= 11000) h.streak = col;
  });
  res.push(...slope(S, t, how, t < 2600), ...list);
  return res;
}
const SCENES = { "hill-empty": hillEmpty, "pole-bare": poleBare, "walk-up": walkUp, climb: climbScene, "going-down": goingDown, "flower-woman": flowerWoman, dance: danceScene, flyers: flyerScene, fruit: fruitScene };
// one moment of a scene. S: { W, H, mode, env, flown, given, gifts, turn }
function compose(name, S, t) {
  const G = geomOf(S), list = SCENES[name]({ ...S, t }, G, t);
  if (S.env.cold) breaths(S, list, t);
  // fog, in every scene and from its first moment: nothing is seen of the
  // pole above gone, everything below clear
  if (S.env.fog) list.push(G.band ? { k: "fog", type: "none", x: 0, u: 0, z: 0, op: 1, p: name === "flyers" ? { gone: S.H - 4, clear: S.H - 30 } : { gone: 68, clear: 42 } } : { k: "fog", type: "none", x: 0, u: 0, z: 0, op: 1, p: { gone: Math.max(G.base + 46, G.base + Math.round(G.P * 0.6)), clear: G.base + 28 } });
  for (const it of list) if (it.z == null) it.z = -it.u;
  return { list, G };
}

// ---- drawing on the one canvas
const CANVAS = new Map();
function cvOf(rows, pal = HV_PAL, ring = false) {
  const c = document.createElement("canvas"), w = Math.max(...rows.map((r) => r.length));
  c.width = w + 2; c.height = rows.length + 2;
  const g = c.getContext("2d"), ch = (x, y) => (rows[y] && rows[y][x] && rows[y][x] !== "." ? rows[y][x] : ".");
  for (let y = -1; y <= rows.length; y++) for (let x = -1; x <= w; x++) {
    let v = ch(x, y);
    if (v === "." && ring && ch(x - 1, y) + ch(x + 1, y) + ch(x, y - 1) + ch(x, y + 1) !== "....") v = "o";
    if (v === ".") continue;
    g.fillStyle = pal[v] || "#000"; g.fillRect(x + 1, y + 1, 1, 1);
  }
  return c;
}
// a kept drawing and the anchor in it (the item's x and u)
function drawingOf(type, p) {
  const key = type + JSON.stringify(p);
  let d = CANVAS.get(key);
  if (d) return d;
  if (CANVAS.size > 900) CANVAS.clear();
  if (type === "person") {
    d = { cv: cvOf(personRows(p), HV_PAL, true), ax: PX + 1, ay: PF + 1 };
    // the paper strips lie over the outline and have none of their own
    if (p.str) d.cv.getContext("2d").drawImage(cvOf(streamRows(p)), 0, 0);
  } else if (type === "flyer") d = { cv: cvOf(tinyRows(p.pose, p), HV_PAL, true), ax: 14, ay: 14 };
  else if (type === "chapel") d = { cv: cvOf(chapelRows(), HV_PAL, true), ax: 16, ay: 37 };
  else if (type === "fox") d = { cv: cvOf(FOX[p.f], HV_PAL, true), ax: 8, ay: 9 };
  else if (type === "umbrella") d = { cv: cvOf(UMBRELLA, { ...PAL, u: HV_PAL[p.c] || PAL.u, v: p.c === "u" ? PAL.v : "#f1e2c0", k: "#3a2c28" }), ax: 9, ay: 14 };
  else if (type === "puff") d = { cv: cvOf([".DDD.", "DtttD", ".DDD."]), ax: 3, ay: 2 };
  else if (type === "strip") { const [A, B] = STREAM[p.c]; d = { cv: cvOf([`.${A}${B}.`, `${A}${B}..`, `${A}${B}..`, `.${A}${B}.`, `.${A}${B}.`, `..${A}${B}`, `.${A}.${B}`, `.${A}..`]), ax: 2, ay: 1 }; }
  else if (type === "fruit") d = { cv: cvOf([".X..", `${p.c}${p.c}${p.c}${p.c}`, `${p.c}t${p.c}${p.c}`, `.${p.c}${p.c}.`], HV_PAL, true), ax: 3, ay: 3 };
  else if (type === "bench") d = { cv: cvOf(["bbbbbbbbbbbbb", ".B.........B.", ".B.........B."], HV_PAL, true), ax: 7, ay: 3 };
  else d = { cv: cvOf([".RRRRR..", "..RRR...", ".RRRRRR.", "RRRRRR.R", "RtRRRRR.", "RtRRRR..", "RRRRRR..", ".RRRR..."], HV_PAL, true), ax: 5, ay: 9 };
  CANVAS.set(key, d);
  return d;
}
const put = (g, d, x, y) => g.drawImage(d.cv, Math.round(x) - d.ax, y - d.ay);
const box = (g, x, y, w, h, fill, edge) => { if (edge) { g.fillStyle = edge; g.fillRect(x - 1, y - 1, w + 2, h + 2); } g.fillStyle = fill; g.fillRect(x, y, w, h); };
// a line of single pixels; sag: how far its middle hangs below the straight
function pixelLine(g, x0, y0, x1, y1, c, sag = 0) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) + sag * 2));
  g.fillStyle = c;
  for (let i = 0; i <= n; i++) { const k = i / n; g.fillRect(Math.round(mix(x0, x1, k)), Math.round(mix(y0, y1, k) + sag * 4 * k * (1 - k)), 1, 1); }
}
// behind everything: the valley and the cone of a mountain; then the hill,
// whose far edge lies behind everybody and under the pole and the chapel
function backdrop(g, S, G, name) {
  const { W, H, env } = S, Y = (u) => H - u;
  g.clearRect(0, 0, W, H);
  const dark = env.dark || env.dusk;
  const poly = (pts, fill, a, edge) => {
    g.globalAlpha = a; g.fillStyle = fill; g.beginPath(); g.moveTo(pts[0][0], Y(pts[0][1]));
    for (const [x, u] of pts.slice(1)) g.lineTo(x, Y(u));
    g.closePath(); g.fill();
    if (edge) { g.globalAlpha = Math.min(1, a + 0.35); g.strokeStyle = edge; g.lineWidth = 1; g.stroke(); }
  };
  if (G.band) {
    g.globalAlpha = 0.6; box(g, 3, Y(G.edge(0)), W - 6, G.edge(0), env.snow ? "#eef3fa" : "#ded5bd"); g.globalAlpha = 0.9; box(g, 3, Y(G.edge(0)), W - 6, 1, "#75694f");
    g.globalAlpha = 1;
    return;
  }
  // in fog the far things are not there at all: no valley, no mountain
  if (!env.fog) {
    const mx = Math.round(W * 0.56);
    poly([[mx - 48, 66], [mx - 4, 99], [mx + 4, 99], [mx + 48, 66]], dark ? "#39466e" : "#6d87ad", 0.45, dark ? "#55628c" : "#5d769c");
    poly([[mx - 12, 93], [mx - 4, 99], [mx + 4, 99], [mx + 12, 93], [mx + 5, 95], [mx, 92], [mx - 6, 95]], "#eef3fa", 0.6);
    poly([[0, 66], [0, 84], [W * 0.25, 80], [W * 0.5, 82], [W, 80], [W, 66]], env.snow ? "#e6edf6" : dark ? "#27403c" : "#8db36a", 0.42, "#5f7d52");
    // fields in squares and the roofs of the town
    for (let i = 0, n = Math.floor(W / 13); i < n; i++) {
      const x = 4 + ((i * 47) % Math.max(1, W - 12)), u = 73 + ((i * 5) % 6);
      if (i % 2) { g.globalAlpha = 0.75; box(g, x, Y(u), 5, 2, "#f4efe4"); box(g, x, Y(u + 1), 5, 1, "#b4573c"); } else { g.globalAlpha = 0.6; box(g, x, Y(u), 8, 2, env.snow ? "#f4f7fb" : "#c9b06a"); }
    }
    if (dark) for (let i = 0, n = Math.floor(W / 5); i < n; i++) { g.globalAlpha = 0.95; g.fillStyle = i % 3 ? "#ffd56a" : "#fff3c4"; g.fillRect((i * 53) % W, Y(72 + ((i * 7) % 9)), 1, 1); }
  }
  // the hill
  const top = [], green = env.snow ? "#eef3fa" : dark ? "#4d6339" : "#9fb771";
  for (let i = 0; i <= 12; i++) top.push([(W * i) / 12, G.edge((W * i) / 12)]);
  poly([[0, 0], ...top, [W, 0]], green, env.snow ? 0.7 : 0.46);
  g.globalAlpha = env.fog ? 0.25 : 0.7; g.strokeStyle = "#55733c"; g.lineWidth = 1; g.beginPath(); top.forEach(([x, u], i) => (i ? g.lineTo(x, Y(u)) : g.moveTo(x, Y(u)))); g.stroke();
  if (G.path[name]) {
    const pts = G.path[name];
    g.globalAlpha = 0.85; g.strokeStyle = "#d9cdb0"; g.lineWidth = 5; g.beginPath(); pts.forEach(([x, u], i) => (i ? g.lineTo(x, Y(u - 2)) : g.moveTo(x, Y(u - 2)))); g.stroke();
  } else {
    // the round floor of pale stone, and the slope with the watchers
    g.globalAlpha = env.snow ? 0.85 : 0.65; g.fillStyle = env.rain ? "#b4b2ae" : dark ? "#a9a398" : "#eadfc4";
    g.beginPath(); g.ellipse(W / 2, Y(30), W / 2 - 6, 17, 0, 0, Math.PI * 2); g.fill();
    g.globalAlpha = 0.8; g.strokeStyle = "#75694f"; g.lineWidth = 1; g.stroke();
    poly([[0, 0], [0, 10], [W * 0.5, 11], [W, 13], [W, 0]], env.snow ? "#e3ebf5" : dark ? "#34482a" : "#7da050", 0.7, "#55733c");
  }
  // trodden earth at the pole's foot
  g.globalAlpha = 0.75; g.fillStyle = "#8c7a56"; g.beginPath(); g.ellipse(G.px, Y(G.base) + 1, 10, 2.5, 0, 0, Math.PI * 2); g.fill();
  g.globalAlpha = 1;
}
const ROPE = "#a07a48";
function paintHill(cv, name, S, r) {
  const g = cv.getContext("2d"), H = S.H, Y = (u) => H - u, { env } = S;
  g.imageSmoothingEnabled = false;
  g.globalCompositeOperation = "source-over";
  backdrop(g, S, r.G, name);
  const veil = r.list.find((i) => i.k === "veil");
  for (const it of [...r.list].sort((a, b) => a.z - b.z)) {
    g.globalAlpha = clamp(it.op, 0, 1);
    const x = it.x;
    if (it.type === "none") continue;
    if (it.type === "pole") {
      const top = Y(it.u + it.p.h), bottom = Y(it.u);
      if (it.p.frame) pixelLine(g, x - 11, top - 2, x + 11, top - 2, "#6b4426");
      box(g, x - 1, top, 2, bottom - top, "#b08250", "#4a3020");
      // the rope wound round it as a ladder
      for (let y = bottom - 4; y > top + 3; y -= 4) pixelLine(g, x - 2, y, x + 1, y - 1, "#f0dfb4");
      if (it.p.frame) {
        // the square frame, seen a little from below, and the tiny platform
        box(g, x - 1, top - 5, 2, 5, "#8a5a34", "#4a3020");
        for (const e of [-1, 1]) pixelLine(g, x + e * 14, top + 1, x + e * 11, top - 2, "#6b4426");
        box(g, x - 14, top + 1, 29, 1, "#a5713f", "#4a3020"); box(g, x - 3, top - 6, 6, 1, "#b08250", "#4a3020");
      }
      continue;
    }
    if (it.type === "rope" && it.p.flight) {
      // drawn as one smooth straight line, so that it has no steps
      const { x1, u1, x2, u2, pts } = it.p, way = [[x1, u1], ...(pts || []), [x2, u2]];
      g.strokeStyle = ROPE; g.lineWidth = 1.2;
      if (veil) { const q = g.createLinearGradient(0, Y(veil.p.rope[0]), 0, Y(veil.p.rope[1])); q.addColorStop(0, `${ROPE}00`); q.addColorStop(1, ROPE); g.strokeStyle = q; } g.lineJoin = "round"; g.beginPath();
      way.forEach(([a, b], n) => (n ? g.lineTo(a + 0.5, Y(b) + 0.5) : g.moveTo(a + 0.5, Y(b) + 0.5))); g.stroke();
      continue;
    }
    if (it.type === "rope") { pixelLine(g, x, Y(it.u), it.p.x2, Y(it.p.u2), ROPE, it.p.sag || 0); continue; }
    if (it.type === "brush") {
      // thin strips from her bent head across the girl's cheek
      const sc = STREAM[it.p.c].map((q) => HV_PAL[it.p.wet ? SOAKED[q] : q]);
      [0, 1, 2, 3].forEach((n) => pixelLine(g, x + n, Y(it.u) - (n % 2), it.p.x2 - 2 + n, Y(it.p.u2 + (n % 2)), sc[n % 3], -2));
      continue;
    }
    if (it.type === "coil") { g.fillStyle = ROPE; for (const [dx, dy, w] of [[-3, 0, 7], [-4, -1, 2], [3, -1, 2], [-3, -2, 7], [-1, -1, 3]]) g.fillRect(x + dx, Y(it.u) + dy, w, 1); continue; }
    if (it.type === "roof") {
      const w = it.p.w, top = Y(it.u);
      for (const q of [x + 1, x + w - 3]) box(g, q, top + 5, 2, it.p.h - 5, "#8a5a34", "#4a3020");
      box(g, x, top, w, 5, "#e2d3aa", "#6f5a36");
      for (let i = x + 1; i < x + w - 3; i += 8) box(g, i, top + 5, 4, 2, "#c7b07c");
      continue;
    }
    if (it.type === "jar" || it.type === "fox") { g.globalAlpha = 0.3; box(g, Math.round(x) - 4, Y(Math.round(it.u)), 9, 2, "#4a3a28"); g.globalAlpha = 1; }
    const d = drawingOf(it.type, it.p), y = Y(Math.round(it.u));
    if (veil && it.type === "flyer") g.globalAlpha *= span(it.u, veil.p.man[0], veil.p.man[1]);
    put(g, d, x, y);
  }
  // fog: what is high and far goes out of sight little by little, in every
  // scene, with no edge of its own
  const fog = r.list.find((i) => i.k === "fog");
  if (fog) {
    const q = g.createLinearGradient(0, Y(fog.p.gone), 0, Y(fog.p.clear));
    q.addColorStop(0, "rgba(0,0,0,1)"); q.addColorStop(0.5, "rgba(0,0,0,.62)"); q.addColorStop(1, "rgba(0,0,0,0)");
    g.globalAlpha = 1; g.globalCompositeOperation = "destination-out"; g.fillStyle = q; g.fillRect(0, 0, S.W, Y(fog.p.clear)); g.globalCompositeOperation = "source-over";
  }
  g.globalAlpha = 1;
  if (env.dark && S.mode !== "band") { g.globalCompositeOperation = "source-atop"; g.globalAlpha = 0.16; g.fillStyle = "#1a2448"; g.fillRect(0, 0, S.W, H); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; }
  cv.sfState = { scene: name, mode: S.mode, W: S.W, H, list: r.list, group: S.turn.group };
}

// ---- where it plays
function placeOf(run) {
  const cards = DECOR.forDecor(run.owner), list = cards.standIn ? [] : [...cards];
  const fits = list.filter((c) => c.width >= MINW * 2 && c.top < innerHeight - 40);
  // one row of cards, or none wide enough: along the bottom of the screen
  if (!fits.length || (list.length > 1 && list.every((c) => Math.abs(c.top - list[0].top) < 4))) return null;
  const whole = fits.filter((c) => c.top + c.height <= innerHeight + 2), pool = whole.length ? whole : fits;
  const most = Math.max(...pool.map((c) => c.width));
  // the widest card; of equally wide ones the tallest, of equally tall ones
  // the lowest, which has the most room above it for the pole
  const wide = pool.filter((c) => c.width >= most - 8 && roomFor(c) >= 150), low = (c) => c.top + c.height;
  const tall = Math.max(0, ...wide.map((c) => c.height));
  return blankFirst(wide.filter((c) => c.height >= tall - 8).sort((a, b) => low(b) - low(a)), { w: 40, up: 200 })[0] || pool.filter((c) => c.width >= most - 8).sort((a, b) => low(b) - low(a))[0];
}
const roomFor = (card) => Math.floor((card.top + card.height - KEEP.y - 6) / 2);
const sizeCanvas = (cv, W, H) => { cv.width = W; cv.height = H; cv.style.cssText = `position:absolute;left:0;bottom:0;width:${W * 2}px;height:${H * 2}px;image-rendering:pixelated;pointer-events:none`; };
const HIGH = 214, BAND_H = 104;

async function play(run, ctx) {
  const env = weatherOf(ctx), D = diaryOf(run, "hvDate", { n: {}, dances: 0, ground: null, flown: false, given: null });
  const key = `${ctx.part}-${ctx.phase}`, n = D.n[key] || 0, name = planOf(ctx, n), turn = turnOf(name, D, env.storm);
  if (!(await run.settle(1500))) return;
  const card = placeOf(run);
  D.n[key] = n + 1;
  const S = { env, turn, flown: D.flown, given: D.given, gifts: run.hvGifts || null };
  run.stage.dataset.hvScene = name;
  run.hvCanvas = null;
  const cv = document.createElement("canvas");
  let holder = null;
  const room = card ? roomFor(card) : 0;
  if (!card || room < 110) {
    S.W = Math.floor(innerWidth / 2); S.H = Math.min(BAND_H, Math.max(40, Math.floor((innerHeight - KEEP.y) / 2))); S.mode = "band";
    sizeCanvas(cv, S.W, S.H);
    let band = run.hvBand && run.hvBand.isConnected ? run.hvBand : null; // it stays from scene to scene
    if (band) band.replaceChildren(cv);
    else {
      band = run.hvBand = document.createElement("div");
      band.dataset.sfFixed = "1"; band.dataset.hvBand = "1";
      band.style.cssText = `position:fixed;left:0;bottom:0;width:${S.W * 2}px;height:${S.H * 2}px;pointer-events:none;opacity:0`;
      band.appendChild(cv); run.stage.appendChild(band);
      run.fx(band, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
    }
    holder = () => band;
  } else {
    if (run.hvBand) { run.hvBand.remove(); run.hvBand = null; }
    S.W = Math.floor(card.width / 2); S.H = Math.min(HIGH, room); S.mode = layoutOf(S.W);
    sizeCanvas(cv, S.W, S.H);
    let d = run.hvD && propLive(run.hvD) && run.hvOn === card.el && run.hvH === S.H ? run.hvD : null;
    if (!d) {
      if (run.hvD && propLive(run.hvD)) DECOR.retire(run.hvD);
      run.hvOn = card.el; run.hvH = S.H;
      d = run.hvD = run.decorate({
        id: "hv-stage", zone: "bottom", w: S.W * 2, h: S.H * 2, sink: S.H * 2 - 2, inset: 0,
        pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { cv: null },
        draw: (b) => { b.el.innerHTML = ""; if (b.data.cv) b.el.appendChild(b.data.cv); },
      });
    }
    d.data.cv = cv;
    const b = boxesOf(d)[0];
    if (b) { b.el.innerHTML = ""; b.el.appendChild(cv); }
    holder = () => { const q = boxesOf(d)[0]; return q && q.el; };
  }
  // what this scene leaves behind for the next ones of the day
  if (name === "dance") D.dances++;
  if (name === "dance" || name === "flyers" || name === "fruit" || name === "flower-woman") D.ground = turn.after;
  if (name === "flyers") D.flown = true;
  if (name === "fruit") { D.given = turn.group; run.hvGifts = run.hvGifts || { col: turn.group }; } // seen from the next scene on, while the stage stands
  const len = LEN[name], t0 = performance.now(), seen = new Set();
  for (;;) {
    const t = Math.min(performance.now() - t0, len - 1);
    const r = compose(name, S, t);
    paintHill(cv, name, S, r);
    cv.sfState.t = t;
    // notes rise from the players and the flute
    for (const it of r.list) if ((it.k === "note" || it.k === "speech") && !seen.has(it.id)) {
      seen.add(it.id);
      const h = holder();
      if (h && it.k === "speech") rise(run, h, sprites().talk, it.x * 2, (S.H - it.u) * 2, { frame: it.f, up: 10, ms: 1400, dx: it.e * 6 });
      else if (h) rise(run, h, sprites().note, it.x * 2, (S.H - it.u) * 2, { frame: it.f, up: 22, ms: 1500, dx: it.f ? 8 : -6 });
    }
    if (t >= len - 1) break;
    if (!(await run.sleep(100))) return;
  }
  // until the next scene the last picture stays
  run.hvCanvas = cv;
}

defineSeason({
  id: "huey-atlixcayotl-mx",
  name: "Huey Atlixcáyotl",
  aka: ["Atlixcáyotl"],
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.nthWeekday(9, 0, -1),
  region: "Puebla",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: HV_ART,
  selftest: { part: "day", decor: { name: "the hilltop", id: "hv-stage", min: 1 } },
  internals: { sceneOf, planOf, turnOf, compose, weatherOf, crowdOf, layoutOf, geomOf, LEN, HV_ART, personRows, streamRows, tinyRows, headTopRow, handsAt, streamOf: STREAM, paintHill, paintPerson: (g, x, y, p) => put(g, drawingOf("person", p), x, y), paintTiny: (g, x, y, p) => put(g, drawingOf("flyer", p), x, y) },
});
