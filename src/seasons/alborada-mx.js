// alborada-mx: La Alborada, San Miguel de Allende, the Saturday on or after 28 September (neighbourhoods carry huge tissue-paper stars on poles into the square before dawn; brass bands, dancing, the great bell)
//
// The scenes (sceneOf): Friday "square-asleep", "making", "bands", then
// "bands" and "lighting" in turn; Saturday small hours "stars-in",
// "the-bell", "after-bell" (one after the other), "daybreak", "asleep",
// "square-evening". One stage: a paved square before a pink church front
// with arcades at two sides; on a narrow card fewer people, without a wide
// card the bottom of the screen. Nothing flashes; one slow pale blossom
// after the bell, none in a storm; no umbrella over a carrier.

// ---- art
const AL_PAL = {
  ...PAL,
  // skin, hair, faces
  s: "#b98158", z: "#8a5a3c", m: "#8a4a40", k: "#24170f", H: "#2a1e18", G: "#aaa5a4", W: "#e6e2de",
  // clothes
  1: "#4b6a8f", 2: "#30425e", 3: "#7c4f56", 4: "#5b3640", 5: "#58704a", 6: "#3d4f35", 7: "#8a6a42", 8: "#61492d",
  9: "#6b5a85", 0: "#483c5c", A: "#8b8f97", B: "#5c606a", C: "#a4643f", D: "#784329", E: "#3f3a38", F: "#2b2726",
  I: "#d9cdb4", J: "#b4a78c", N: "#c9d3e0", j: "#54402a",
  // wood, brass, drum, paper, wax
  t: "#a9784a", T: "#7a5433", q: "#e0b548", Q: "#a67c22", x: "#d8d2c4", X: "#f6f3ea", f: "#fff0b0", h: "#f08c2c",
  // the church's pink stone
  a: "#d58d86", b: "#b56c6c", c: "#eaaca2", d: "#4a2c33", e: "#8f5257", M: "#3a3a46", K: "#5b5b68", L: "#d9b56a",
  // greens, grey stone, water
  i: "#4d8048", n: "#6fa55a", l: "#8c8580", p: "#c8c2ba", v: "#7fa6c8", w: "#eef2f7",
  // red and yellow paper, clay, glue, a tongue
  r: "#e0382f", R: "#8a2a22", y: "#f4c418", S: "#b0623a", g: "#f7f2e2", U: "#f08a96",
  // water, and three plain blankets with the light of their folds
  "~": "#9fd0ee", "[": "#2f6f6c", "]": "#74b3ac", "(": "#8f4636", ")": "#cf8a6c", "<": "#756a30", ">": "#b9aa66",
};
// the church in fog: a pale whole shape
const FOG_PAL = { ...AL_PAL, a: "#c6c3cd", b: "#b3b0bd", c: "#d8d6de", d: "#9c9aaa", e: "#aaa7b5", L: "#d3cfc4", o: "#a6a4b2" };

// The stars: a centre, the paper, the tips in a second colour, and the same
// unlit (pale) by daylight.
const STAR_KINDS = {
  red: ["#ffd9b8", "#e0382f", "#f2a02a", "#dcaaa2", "#e4c29c"],
  yellow: ["#fffbe0", "#f4c418", "#e2572a", "#e6dcae", "#dcb9a4"],
  green: ["#eaffd0", "#3aa84a", "#d8d236", "#b3cbb0", "#d5d3a4"],
  blue: ["#d6f0ff", "#2b76dc", "#e2558f", "#a9bed8", "#dab4c2"],
  pink: ["#ffe6f0", "#e8549a", "#8a52c2", "#e2bccc", "#c3b3d2"],
  white: ["#fffef4", "#f1ead4", "#3aa2d8", "#e8e4da", "#b0c8d6"],
  orange: ["#fff0c4", "#f07c1c", "#c52f3a", "#e4c3a0", "#d4a8a8"],
  purple: ["#f0defc", "#8c4ec4", "#36b0a8", "#c3b2d4", "#b2ccc8"],
};
const SKINDS = Object.keys(STAR_KINDS);
const starPal = (k) => { const [c, m, t, pm, pt] = STAR_KINDS[k]; return { o: "#33261f", c, m, t, n: "#fff8d8", p: pm, q: pt, x: "#f3efe4", k: "#3a231b", d: "#5a3a2c", f: "#fff0b0", h: "#f08c2c" }; };
// n points, R art px; state: lit, turn (turned half a point), core, half,
// most, unlit, flap (an unlit paper with the flap open, the candle in it),
// burn (the same, the candle alight), blow (a lit paper with the flap open)
function starRows(n, R, state) {
  const S = 2 * R + 3, C = (S - 1) / 2, g = grid(S, S), r = n === 12 ? R * 0.58 : n === 8 ? R * 0.48 : R * 0.44;
  const turned = state === "turn" ? Math.PI / n : 0;
  const pts = [];
  for (let i = 0; i < 2 * n; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n + turned, q = i % 2 ? r : R + 0.5; pts.push([C + q * Math.cos(a), C + q * Math.sin(a)]); }
  const inside = (x, y) => { let on = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) on = !on; } return on; };
  const open = state === "flap" || state === "burn" || state === "blow", pale = state === "unlit" || state === "flap" || state === "burn";
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    if (!inside(x, y)) continue;
    const u = Math.hypot(x - C, y - C) / R;
    let ch = pale ? (u > 0.68 ? "q" : "p") : u < 0.24 ? "n" : u < 0.42 ? "c" : u < 0.72 ? "m" : "t";
    if (state === "core") ch = u < 0.3 ? (u < 0.16 ? "n" : "c") : u > 0.68 ? "q" : "p";
    if (state === "half") ch = u < 0.24 ? "n" : u < 0.42 ? "c" : u < 0.6 ? "m" : u > 0.68 ? "q" : "p";
    if (state === "most" && u >= 0.72) ch = "q";
    if (pale && u < 0.2) ch = "x";
    px(g, x, y, ch);
  }
  // the flap in the paper: a dark three-cornered opening under the middle,
  // the candle standing in it
  if (open) {
    const [P, H] = pen(g);
    for (let y = 0; y < 6; y++) { const w = Math.min(3, 1 + (y >> 1)); H(C - w, C + w, C + y, "k"); }
    H(C - 3, C + 3, C + 6, "d");
    for (let y = 3; y < 6; y++) P(C, C + y, "x");
    if (state !== "flap") { P(C, C + 2, "f"); P(C, C + 1, "h"); }
  }
  return out(g);
}
const STAR_STATES = ["lit", "turn", "core", "half", "most", "unlit", "flap", "burn", "blow"];
const STAR_SIZES = { big: [11, 0], small: [8, 0] };
const POINTS = { red: 8, yellow: 12, green: 6, blue: 8, pink: 12, white: 6, orange: 6, purple: 8 };
const STAR_ART = {};
for (const k of SKINDS) for (const [size, [R]] of Object.entries(STAR_SIZES)) STAR_ART[`${k}_${size}`] = lazyArt({ [k]: { frames: STAR_STATES.map((s) => starRows(POINTS[k], R, s)), pal: starPal(k) } });
const starArt = (k, size) => STAR_ART[`${k}_${size}`]()[k];

// The clear sheet of a rainy night: laid loose over the star's upper points
// (a peak on each, slack between them), its two corners hanging at different
// lengths, the cloth drawn in by folds to a string under the star, a ragged
// end below. Two pictures on one grid: the sheet itself and its edges.
function coverRows(n, R) {
  const W = 2 * R + 9, H = 2 * R + 14, cx = (W - 1) / 2, cy = R + 4, fill = grid(W, H), edge = grid(W, H), tips = [];
  for (let i = -n; i <= n; i++) { const a = (i * 2 * Math.PI) / n; if (Math.abs(a) <= Math.PI / 2 + 0.25) tips.push(a); }
  const at = (a, q) => [cx + q * Math.sin(a), cy - q * Math.cos(a)], top = [];
  tips.forEach((a, i) => { top.push(at(a, R + 2)); if (i + 1 < tips.length) top.push(at((a + tips[i + 1]) / 2, R * (n === 6 ? 0.52 : 0.74))); });
  const [lx, ly] = top[0], [rx, ry] = top[top.length - 1], knot = cy + R + 3;
  const path = [...top, [rx + 1, ry + R * 0.62], [rx - R * 0.45, ry + R * 0.3], [rx - R * 0.64, ry + R * 0.6], [cx + 2, knot], [cx + 4, knot + 5], [cx + 1, knot + 3], [cx - 1, knot + 6], [cx - 4, knot + 3], [cx - 2, knot], [lx + R * 0.64, ly + R * 0.6], [lx + R * 0.45, ly + R * 0.34], [lx - 1, ly + R * 0.9]];
  const inside = (x, y) => { let on = false; for (let i = 0, j = path.length - 1; i < path.length; j = i++) { const [xi, yi] = path[i], [xj, yj] = path[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) on = !on; } return on; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (inside(x, y)) { px(fill, x, y, "a"); if (y > cy + R) px(edge, x, y, "e"); }
  path.forEach(([x, y], i) => { const [u, v] = path[(i + 1) % path.length]; line(edge, Math.round(x), Math.round(y), Math.round(u), Math.round(v), "b"); });
  // the folds, from the slack between the points down to the string
  for (const [u, v] of [[-0.55, 0.45], [0.5, 0.35]]) line(edge, Math.round(cx + u * R), Math.round(cy + v * R), cx + Math.sign(u), knot - 1, "c");
  hl(edge, cx - 2, cx + 2, knot, "d");
  return [out(fill), out(edge)];
}
const COVER_PAL = { a: "#cfe6f8", b: "#a9cbe6", c: "#e6f4ff", d: "#7a5433", e: "#c4dbee" };
const COVERS = {};
for (const k of SKINDS) for (const [size, [R]] of Object.entries(STAR_SIZES)) COVERS[`${k}_${size}`] = lazyArt({ cover: { frames: coverRows(POINTS[k], R), pal: COVER_PAL, ring: false } });
// over a star whose picture is at (0, 0) of its box
function coverHtml(kind, size) {
  const sp = COVERS[`${kind}_${size}`]().cover, star = starArt(kind, size), x = (star.w - sp.w) / 2, y = star.h / 2 - (STAR_SIZES[size][0] + 4) * 2 - 1;
  return `<div data-al="cover" style="position:absolute;left:0;top:0;width:${star.w}px;height:${star.h}px">${frameHtml(sp, 0, x, y, { style: "opacity:.3" })}${frameHtml(sp, 1, x, y, { style: "opacity:.8" })}</div>`;
}

// ---- people: every face front on, with two eyes and a mouth (or from
// behind, hair only). A grid W × H, the feet on the last row but one.
const PEOPLE = {
  grandpa: { s: "a", hair: "W", hat: "7", top: "1", low: "E", stache: true },
  daughter: { s: "a", hair: "H", top: "3", low: "2", shawl: "C", long: true },
  girl: { s: "c", hair: "H", top: "5", low: "3", skirt: true, plait: true },
  mother: { s: "a", hair: "H", top: "9", low: "0", skirt: true, long: true },
  carA: { s: "a", hair: "H", top: "5", low: "F", hat: "8" },
  carB: { s: "a", hair: "H", top: "C", low: "2", long: true, skirt: true },
  carC: { s: "a", hair: "G", top: "A", low: "E", stache: true },
  carD: { s: "a", hair: "H", top: "9", low: "B", shawl: "I" },
  carE: { s: "a", hair: "H", top: "7", low: "F", hat: "E" },
  carF: { s: "a", hair: "H", top: "1", low: "2", long: true },
  helper: { s: "a", hair: "H", top: "B", low: "F", hat: "B" },
  neighbour: { s: "a", hair: "G", top: "7", low: "E", long: true, skirt: true, shawl: "5" },
  carG: { s: "a", hair: "G", top: "4", low: "E", hat: "7", stache: true },
  carH: { s: "a", hair: "H", top: "6", low: "4", long: true, skirt: true },
  carI: { s: "a", hair: "H", top: "D", low: "F", shawl: "J" },
  helpB: { s: "a", hair: "H", top: "9", low: "4", long: true, skirt: true },
  helpC: { s: "a", hair: "G", top: "7", low: "2", stache: true },
  helpD: { s: "a", hair: "H", top: "D", low: "E", long: true },
  helpE: { s: "a", hair: "H", top: "6", low: "F", hat: "J" },
  helpF: { s: "a", hair: "W", top: "0", low: "B", shawl: "A" },
  crowdA: { s: "a", hair: "H", top: "2", low: "F", hat: "F" },
  crowdB: { s: "a", hair: "H", top: "4", low: "E", long: true, skirt: true },
  crowdC: { s: "a", hair: "G", top: "6", low: "F", stache: true },
  crowdD: { s: "a", hair: "H", top: "0", low: "2", long: true },
  crowdE: { s: "a", hair: "H", top: "D", low: "E" },
  oldman: { s: "a", hair: "W", top: "8", low: "F", hat: "J", stache: true },
  oldwoman: { s: "a", hair: "W", top: "0", low: "4", skirt: true, shawl: "A" },
  frienda: { s: "a", hair: "H", top: "C", low: "2" },
  friendb: { s: "a", hair: "H", top: "5", low: "4", skirt: true, long: true },
  dad: { s: "a", hair: "H", top: "A", low: "F" },
  tot: { s: "s", hair: "H", top: "3", low: "D", skirt: true, plait: true },
  bm0: { s: "a", hair: "H", top: "2", low: "F", hat: "E" },
  bm1: { s: "a", hair: "H", top: "1", low: "E", hat: "8" },
  bm2: { s: "a", hair: "G", top: "6", low: "F", hat: "J", stache: true },
  bm3: { s: "a", hair: "H", top: "4", low: "2", hat: "F" },
  vendor: { s: "a", hair: "H", top: "9", low: "E", apron: true },
};
const SIZE = { a: { head: 7, body: 8, leg: 7, w: 8 }, c: { head: 7, body: 5, leg: 5, w: 6 }, s: { head: 6, body: 4, leg: 3, w: 4 } };
const HEADS = {
  8: ["..HHHH..", ".HHHHHH.", "HHssssHH", "HsksskHs", "HssssssH", ".ssmmss.", "..ssss.."],
  short: ["..HHHH..", ".HHHHHH.", ".HssssH.", ".sksskss", ".ssssss.", ".ssmmss.", "..ssss.."],
  6: [".HHHH.", "HHssHH", "Hkssks", "Hssssh", ".smms.", "..ss.."],
};
const GW = 48, GH = 66, GY = 64, CX = 22;
// the blankets of a cold night: one plain colour each, its folds lighter
const BLANKETS = [["[", "]"], ["(", ")"], ["<", ">"]];
const blanketOf = (who) => BLANKETS[[...who].reduce((n, ch) => n + ch.charCodeAt(0), 0) % 3];
// where the parts are, art px: shoulders row, hip row, head top
const frameBox = (c) => { const z = SIZE[c.s]; const hip = GY - z.leg + 1, sh = hip - z.body; return { z, hip, sh, top: sh - z.head }; };
// A figure. o: look f/up/l/r/shut, mouth o, hands [[dx, dyFromShoulder], …]
// (dx from CX), legs 0/1/2, head [dx, dy], wear "" | cold | rain | hot, back,
// pole {to: [x, y]}, prop
function person(who, o = {}) {
  const c = PEOPLE[who], g = grid(GW, GH), [P, H, V] = pen(g);
  const b0 = frameBox(c), sit = o.sit ? 4 : 0, z = b0.z, hip = b0.hip + sit, sh = b0.sh + sit, top = b0.top + sit, w = z.w, x0 = CX - w / 2, umb = o.wear === "umb", wear = umb ? "rain" : o.wear || "";
  const look0 = o.look || "f";
  const hot = wear === "hot", cloth = c.top, arm = hot ? "s" : c.top;
  // the pole, from the hands up to the star (behind the body)
  const pole = () => { const [sx, sy] = o.pole.to, [hx, hy] = o.pole.from; line(g, sx, sy, hx, hy, "t"); line(g, sx + 1, sy, hx + 1, hy, "T"); };
  if (o.pole && !o.pole.front) pole();
  // legs and shoes
  const legs = o.legs || 0, lw = c.s === "s" ? 1 : 2;
  if (sit) { H(CX - 4, CX + 7, hip, c.low); H(CX - 4, CX + 7, hip + 1, c.low); for (const x of [CX + 2, CX + 6]) { V(x, hip + 2, GY - 1, c.low); V(x + 1, hip + 2, GY - 1, c.low); H(x, x + 2, GY, "j"); } }
  else for (const side of [-1, 1]) {
    const lx = side < 0 ? CX - lw - (legs === 1 ? 2 : 1) : CX + (legs === 1 ? 2 : 1), lift = legs === 2 && side > 0 ? 1 : 0;
    for (let y = hip; y <= GY - lift; y++) H(lx, lx + lw - 1, y, c.skirt ? "s" : c.low);
    H(side < 0 ? lx - 1 : lx, side < 0 ? lx + lw - 1 : lx + lw, GY - lift, "j");
  }
  if (c.skirt) for (let y = hip - 1; y < GY - 2; y++) { const s = Math.min(2, Math.floor((y - hip + 2) / 2)); H(x0 - s, x0 + w - 1 + s, y, c.low); }
  // body
  for (let y = sh; y < hip; y++) H(x0, x0 + w - 1, y, cloth);
  if (!hot && c.s === "a" && o.look !== "back") V(CX, sh + 2, hip - 1, "k");
  if (c.shawl && !hot && wear !== "cold") { H(x0 - 1, x0 + w, sh, c.shawl); H(x0 - 1, x0 + w, sh + 1, c.shawl); H(x0, x0 + 1, sh + 2, c.shawl); H(x0 + w - 2, x0 + w - 1, sh + 2, c.shawl); }
  if (c.apron) { for (let y = sh + 3; y < hip + 3; y++) H(x0 + 1, x0 + w - 2, y, "I"); V(x0 + 2, sh, sh + 2, "I"); V(x0 + w - 3, sh, sh + 2, "I"); }
  const cold = wear === "cold" || wear === "snow", [bc, bl] = blanketOf(who), long = c.s === "a" ? 6 : 4;
  // a blanket about the shoulders, open below the chin, one end thrown over
  // the other: the fold and the hem are lighter
  if (cold) for (let y = 0; y < long; y++) {
    const e = y ? 2 : 1, gap = look0 === "back" || y < 3 ? 0 : y - 2;
    H(x0 - e, CX - 1 - gap, sh + y, y === long - 1 ? bl : bc); H(CX + gap, x0 + w - 1 + e, sh + y, y === long - 1 ? bl : bc);
    if (look0 !== "back") P(CX + 2 - y, sh + y, bl);
  }
  if (wear === "snow") { H(x0 - 1, x0 + 1, sh, "w"); H(x0 + w - 2, x0 + w, sh, "w"); }
  // head
  const [hdx, hdy] = o.head || [0, 0], hx = CX - (z.head === 6 ? 3 : 4) + hdx, hy = top + hdy + 1;
  const kind = c.s === "s" ? 6 : c.long || c.plait || c.s === "c" || c.skirt ? 8 : "short";
  const look = look0;
  let head = [...HEADS[kind]];
  // the head back: little hair, the eyes high, a large chin, the throat
  if (look === "up") head = kind === 6 ? [".HHHH.", "Hssssh", "Hkssks", ".smms.", ".ssss.", "..zz.."] : kind === "short" ? ["..HHHH..", ".HssssH.", ".sksskss", ".ssssss.", ".ssmmss.", ".ssssss.", "..zzzz.."] : ["..HHHH..", "HHssssHH", "HsksskHs", "HssssssH", "HssmmssH", ".ssssss.", "..zzzz.."];
  // and the hat tipped back behind it
  if (look === "up" && c.hat) { H(hx + 1, hx + 6, hy - 2, c.hat); H(hx - 1, hx + 8, hy - 1, c.hat); H(hx - 1, hx + 8, hy, c.hat); }
  if (look === "back") head = head.map((r, i) => r.replace(/[skmh]/g, i < head.length - 1 ? "H" : "s"));
  else {
    if (look === "l" || look === "r") head = head.map((r) => (r.includes("k") ? (look === "l" ? r.replace(/sk/g, "ks") : r.replace(/ks/g, "sk")) : r));
    if (look === "shut") head = head.map((r) => r.replace(/k/g, "z"));
    if (o.mouth === "o") head = head.map((r) => r.replace("mm", "kk"));
  }
  if (look === "up") for (let y = top + 7; y <= sh; y++) H(CX - 1, CX, y - 1 + hdy, "s");
  head.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") P(hx + x, hy + y - (look === "up" ? 1 : 0), ch === "H" ? c.hair : ch === "h" ? "s" : ch); }));
  if (c.stache && look !== "back") { const y = hy + (look === "up" ? 2 : 4); H(hx + 3, hx + 4, y, c.hair); }
  if (o.tongue) { P(hx + 4, hy + 5, "U"); P(hx + 4, hy + 6, "U"); }
  if (c.long) for (let y = hy + 3; y < hy + (c.s === "a" ? 10 : 8); y++) { P(hx - 1, y, c.hair); P(hx + (kind === 6 ? 6 : 8), y, c.hair); }
  if (c.plait) for (let y = hy + 3; y < hy + (c.s === "a" ? 10 : 8); y++) P(hx - 1 - (y % 2), y, c.hair);
  if (wear === "rain" && !c.hat && (c.s !== "a" || /^(old|friend|dad|neigh)/.test(who))) { H(hx + 1, hx + 6, hy - 1, cloth); H(hx - 1, hx + 8, hy, cloth); for (let y = hy + 1; y < hy + 8; y++) { P(hx - 1, y, cloth); P(hx + (kind === 6 ? 6 : 8), y, cloth); } }
  else if (c.hat && look !== "up") {
    const t = hy - (o.hitch || 0);
    H(hx + 1, hx + 6, t - 1, c.hat); H(hx + 1, hx + 6, t, c.hat); H(hx - 1, hx + 8, t + 1, c.hat);
  }
  // asleep under his hat, tipped over his face
  if (o.nap) { for (let y = 1; y < 7; y++) H(hx + (y < 2 ? 2 : 1), hx + (y < 2 ? 5 : 6), top + y, c.hat); H(hx - 2, hx + 9, top + 7, "D"); }
  if (o.pole && o.pole.front) pole();
  // arms and hands: from the shoulder to the hand, the elbow a little out
  // a child's arms are shorter
  const short = c.s !== "a" && !o.pole && !o.full;
  const hands = (o.hands || [[-6, 6], [5, 6]]).map(([dx, dy, ...e]) => (short ? [Math.round(dx * 0.75), Math.round(dy * 0.65), ...e] : [dx, dy, ...e]));
  // an umbrella is held up beside the head
  if (umb) hands[1] = [5, 0, 7, 3];
  hands.forEach(([dx, dy, ex, ey], i) => {
    const side = i ? 1 : -1, shx = i ? x0 + w - 1 : x0 - 1, tx = CX + dx, ty = sh + dy;
    const mx = ex != null ? CX + ex : Math.round((shx + tx) / 2) + side, my = ey != null ? sh + ey : Math.round((sh + 1 + ty) / 2) + 1;
    for (const d of [0, 1]) { line(g, shx + d, sh + 1, mx + d, my, cold ? bc : arm); line(g, mx + d, my, tx + d, ty, arm); }
    if (o.prop !== "nohands") { H(tx, tx + 1, ty, "s"); H(tx, tx + 1, ty + 1, "s"); }
  });
  if (o.prop && PROPS[o.prop]) PROPS[o.prop](g, sh, hands, o);
  // a hand closed on somebody's pole: dark above and below it, to be seen on the wood
  if (o.grip) { const x = CX + hands[0][0], y = sh + hands[0][1]; H(x, x + 1, y - 1, "j"); H(x - 1, x + 1, y, "s"); H(x - 1, x + 1, y + 1, "s"); H(x, x + 1, y + 2, "j"); }
  // glue on the fingers of who makes a star
  if (o.glue) hands.forEach(([dx, dy], i) => { const x = CX + dx, y = sh + dy; H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s"); P(i ? x : x + 1, y + 1, "g"); if (i) P(x + 1, y, "g"); });
  return out(g);
}
// what a band's player or a worker holds, drawn under the hands' place
const PROPS = {
  tuba(g, sh, h) { const [P, H, V] = pen(g), [x, y] = [CX + h[1][0], sh + h[1][1]]; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const d = Math.hypot(i, j); if (d <= 4.4 && d >= 2.2) P(x - 2 + i, y + j, d > 3.4 ? "Q" : "q"); } V(x + 2, y - 10, y - 2, "q"); V(x + 3, y - 10, y - 2, "Q"); H(x, x + 5, y - 11, "q"); H(x - 1, x + 6, y - 12, "Q"); },
  trumpet(g, sh, h) { const [P, H, V] = pen(g), [x, y] = [CX + h[1][0], sh + h[1][1]]; H(CX + 1, x + 4, y, "q"); H(CX + 2, x + 2, y + 1, "Q"); V(x + 5, y - 2, y + 2, "q"); V(x + 6, y - 2, y + 2, "Q"); },
  trombone(g, sh, h) { const [x, y] = [CX + h[1][0], sh + h[1][1]]; line(g, CX + 1, y, x + 8, y + 5, "q"); line(g, CX + 1, y + 2, x + 8, y + 7, "Q"); line(g, x + 8, y + 5, x + 8, y + 7, "q"); const [P, H, V] = pen(g); V(CX - 5, y - 3, y + 1, "q"); H(CX - 5, CX, y - 1, "q"); },
  clarinet(g, sh, h) { const [P, H] = pen(g), y = sh - 1, e = sh + h[1][1]; line(g, CX, y + 1, CX + 1, e + 4, "E"); line(g, CX + 1, y + 1, CX + 2, e + 4, "F"); H(CX, CX + 3, e + 5, "F"); P(CX + 1, y + 4, "x"); P(CX + 1, y + 7, "x"); },
  // a drum: a round belly, the pale skin on top with its rim, two sticks
  drum(g, sh, h, o) {
    const [P, H] = pen(g), y0 = sh + 4;
    [6, 6, 6, 6, 6, 6, 5].forEach((w, i) => { H(CX - w, CX + w - 1, y0 + 1 + i, i === 5 ? "L" : "R"); if (i !== 5) { H(CX + w - 2, CX + w - 1, y0 + 1 + i, "4"); H(CX - w + 1, CX - w + 2, y0 + 1 + i, "r"); } });
    H(CX - 4, CX + 3, y0 - 1, "L"); H(CX - 6, CX + 5, y0, "L"); H(CX - 5, CX + 4, y0 + 1, "L"); H(CX - 4, CX + 3, y0, "X"); H(CX - 3, CX + 2, y0 + 1, "x");
    // a stick in each hand: down on the skin, lifted, or hanging
    h.forEach(([dx, dy], i) => { const x = CX + dx + (i ? 0 : 1), y = sh + dy, d = i ? -1 : 1; if (o.down) line(g, x, y + 2, x - d, y + 6, "t"); else line(g, x, y, x + 5 * d, y + 1, "j"); });
  },
  // the grandfather's brush: straight down into the pot, or along to the point
  brushdown(g, sh, h) { const [P, H, V] = pen(g), [x, y] = [CX + h[1][0], sh + h[1][1]]; V(x, y - 1, y + 3, "t"); V(x + 1, y - 1, y + 3, "T"); H(x, x + 1, y + 4, "g"); H(x, x + 1, y + 5, "g"); },
  brushover(g, sh, h) { const [x, y] = [CX + h[1][0], sh + h[1][1]]; line(g, x + 3, y - 1, x - 3, y + 2, "t"); line(g, x + 3, y, x - 3, y + 3, "T"); const [P, H] = pen(g); H(x - 5, x - 4, y + 3, "g"); H(x - 5, x - 4, y + 4, "g"); },
  // a sheet of red paper hanging from the left hand, more and more cut to a
  // point, and the scissors at its edge
  cut(g, sh, h, o) {
    const [P, H] = pen(g), x = CX + h[0][0], y = sh + h[0][1];
    for (let j = 0; j < 9; j++) H(x - 1, x + 6 - (o.cut === 3 || (o.cut === 2 && j < 4) ? Math.abs(j - 4) * 1.5 : 0), y + j, j === 8 ? "R" : "r");
    H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s");
    if (o.cut && o.open != null) { const sx = CX + h[1][0], sy = sh + h[1][1], n = o.open ? 2 : 0; for (const d of [0, 1]) { line(g, sx, sy + d, sx - 6, sy + d - n, "A"); line(g, sx, sy + 1 + d, sx - 6, sy + 1 + d + n, "K"); } H(sx, sx + 1, sy, "s"); H(sx, sx + 1, sy + 1, "s"); }
  },
  // the cut piece of red paper in the left or the right hand
  piecel(g, sh, h) { const [P, H] = pen(g), x = CX + h[0][0], y = sh + h[0][1]; for (let j = -3; j <= 3; j++) H(x - 7, x - 1 - Math.abs(j) * 1.5, y + j, Math.abs(j) === 3 ? "R" : "r"); },
  piecer(g, sh, h) { const [P, H] = pen(g), x = CX + h[1][0], y = sh + h[1][1]; for (let j = -3; j <= 3; j++) H(x - 6, x - Math.abs(j) * 1.5, y + j, Math.abs(j) === 3 ? "R" : "r"); },
  sheetr(g, sh, h) { const [P, H] = pen(g), x = CX + h[1][0], y = sh + h[1][1]; for (let j = -1; j <= 7; j++) H(x, x + 6, y + j, j === 7 ? "R" : "r"); H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s"); },
  // the pot of glue between the girl's two hands: round clay, glue to its
  // brim and one drop down its side; the brush may stand in it
  pot(g, sh, h, o) {
    const [P, H] = pen(g), x = CX - 10;
    if (o.brush) { line(g, x + 3, sh - 4, x + 1, sh - 9, "t"); line(g, x + 4, sh - 4, x + 2, sh - 9, "T"); }
    H(x, x + 5, sh - 3, "g"); H(x - 1, x + 6, sh - 2, "S");
    for (let y = -1; y <= 2; y++) { H(x - (y < 2 ? 1 : 0), x + (y < 2 ? 6 : 5), sh + y, "S"); P(x + (y < 2 ? 6 : 5), sh + y, "D"); }
    P(x + 2, sh - 2, "g"); P(x + 2, sh - 1, "g");
  },
  // the long taper: up to the candle in the flap; held away in the other hand
  taper(g, sh, h) { const [x, y] = [CX + h[1][0] + 1, sh + h[1][1]]; line(g, x, y, x + 9, y - 3, "X"); const [P] = pen(g); P(x + 10, y - 4, "f"); P(x + 10, y - 5, "h"); P(x + 9, y - 4, "f"); },
  taperl(g, sh, h) { const [x, y] = [CX + h[0][0], sh + h[0][1]]; line(g, x, y + 1, x - 3, y - 7, "X"); const [P, H] = pen(g); P(x - 3, y - 8, "f"); P(x - 3, y - 9, "h"); H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s"); },
  // the same taper upright in the left hand, alight or put out
  taperv(g, sh, h, o) { const [x, y] = [CX + h[0][0], sh + h[0][1]], [P, H, V] = pen(g); V(x, y - 6, y + 2, "X"); H(x, x + 1, y, "s"); if (o.out) P(x, y - 7, "k"); else { P(x, y - 7, "f"); P(x, y - 8, "h"); } },
  // a round fan of palm leaf beside the cheek, broad or turned
  fan(g, sh, h, o) {
    const [P, H, V] = pen(g), x = CX + h[1][0], y = sh + h[1][1], w = o.turned ? 1 : 2, m = x + (o.turned ? 0 : 1);
    for (let j = 0; j < 6; j++) { const e = j === 0 || j === 5 ? w - 1 : w; H(m - e, m + e, y - 7 + j, "I"); P(m + e, y - 7 + j, "J"); }
    V(m, y - 6, y - 1, "7");
  },
  // a cup of water on the left or the right hand
  cupl(g, sh, h) { cupAt(g, CX + h[0][0], sh + h[0][1]); },
  cupr(g, sh, h) { cupAt(g, CX + h[1][0], sh + h[1][1]); },
};
function cupAt(g, x, y) { const H = pen(g)[1]; H(x, x + 2, y - 3, "~"); H(x, x + 2, y - 2, "S"); H(x, x + 2, y - 1, "S"); }
// the water seller's big clear jar on its crate, a lid on it
const JAR = lazyArt({ jar: { frames: [(() => {
  const g = grid(11, 15), [P, H, V] = pen(g);
  // a lid, a neck, round shoulders; the water reaches two thirds up the glass
  H(3, 7, 0, "7"); H(3, 7, 1, "8");
  [3, 2, 1, 0, 0, 0, 0, 0, 0, 1].forEach((e, i) => { const y = 2 + i; H(e, 10 - e, y, y < 5 ? "w" : y === 5 ? "N" : "~"); P(e, y, "v"); P(10 - e, y, "v"); });
  V(2, 7, 9, "w");
  H(0, 10, 12, "7"); H(0, 10, 13, "8"); H(0, 10, 14, "7");
  return out(g);
})()], pal: AL_PAL } });
// the tuba by itself, as its player holds it
const TUBA = lazyArt({ tuba: { frames: [(() => { const g = grid(14, 18); PROPS.tuba(g, 0, [[0, 0], [6 - CX, 13]]); return out(g); })()], pal: AL_PAL } });
// a carrier's poses: where the star's middle is (art px), the hands, the head
// (tier A high, B lower; the girl's pole shorter)
const POLE_X = CX + 7;
const CARRY = { A: 14, M: 18, B: 24, C: 26, G: 29 };
const CARRY_POSES = ["stand", "walk0", "walk1", "up", "gaze", "lean0", "lean1", "blow", "overl0", "overl1", "overr0", "overr1", "overl0h", "overl1h", "overr0h", "overr1h", "yawn"];
function starSpot(tier, pose) {
  const y = CARRY[tier];
  if (pose === "up") return [POLE_X, y - 3];
  if (pose === "yawn") return [POLE_X + 3, y + 5];
  if (pose === "lean0") return [POLE_X + 3, y + 1];
  if (pose === "lean1") return [POLE_X + 5, y + 2];
  // lowered over the own head, never beside it: no star before a face
  if (pose === "blow") return [POLE_X - 2, tier === "G" ? 37 : 30];
  // over the shoulder, behind who walks: to the right of one who goes left
  // (h: the pole steeper, the star higher, so that it does not lie on the next)
  const hi = pose.endsWith("h"), d = tier === "G" ? (hi ? 14 : 16) : hi ? 15 : 19, oy = tier === "G" ? (hi ? 29 : 40) : hi ? 15 : 30;
  if (pose.startsWith("overl")) return [CX + d, oy];
  if (pose.startsWith("overr")) return [CX - 1 - d, oy];
  return [POLE_X, y];
}
function carrier(who, tier, pose, wear) {
  const c = PEOPLE[who], { sh } = frameBox(c), star = starSpot(tier, pose), up = pose === "up" ? 3 : 0, girl = who === "girl";
  const o = { wear, hood: false, legs: /^(walk|over.)0/.test(pose) ? 1 : /^(walk|over.)1/.test(pose) ? 2 : 0 };
  // both hands on the pole, one above the other, just right of the body: the
  // far arm crosses the chest to the upper hand
  let from = [CX + 7, sh + 8 - up], front = false;
  o.hands = [[7, -1 - up, 2, 3 - up], [7, 6 - up, 6, 7 - up]];
  // the pole on the shoulder, one hand on it before the chest
  if (pose.startsWith("overl")) { o.hands = [[-6, 6], [1, 5, 5, 5]]; from = [CX - 1, sh + 7]; front = true; }
  if (pose.startsWith("overr")) { o.hands = [[-3, 5, -6, 5], [5, 6]]; from = [CX, sh + 7]; front = true; }
  if (pose === "blow") { o.mouth = "o"; o.look = "up"; }
  if (pose === "yawn") { o.mouth = "o"; o.look = "shut"; o.head = [-1, 0]; }
  if (pose === "up" || pose === "gaze") o.look = "up";
  // her tongue between her teeth
  if (girl && /^(stand|walk|lean)/.test(pose)) o.tongue = true;
  o.pole = { from, front, to: front ? star : [star[0], star[1] + (tier === "G" ? 6 : 8)] };
  return person(who, o);
}
const WEARS = ["", "cold", "rain", "hot", "snow"];
const SHEETS = new Map();
const sheet = (key, make) => {
  let s = SHEETS.get(key);
  if (!s) SHEETS.set(key, (s = make()));
  return s;
};
// the sheets: a carrier (who, tier, wear) and a walker or player (who, poses)
const carrierArt = (who, tier, wear) => sheet(`c_${who}_${tier}_${wear}`, () => lazyArt({ s: { frames: CARRY_POSES.map((p) => carrier(who, tier, p, wear)), pal: AL_PAL } }))().s;
// the poses of everybody else
const H0 = [[-6, 6], [5, 6]];
const FIG_POSES = {
  stand: {}, walk0: { legs: 1, hands: [[-7, 5], [6, 5]] }, walk1: { legs: 2 },
  up: { look: "up" }, upo: { look: "up", mouth: "o" }, left: { look: "l" }, right: { look: "r" }, shut: { look: "shut" }, yawn: { look: "shut", mouth: "o", hands: [[-8, 2], [5, 6]] },
  back: { look: "back" }, backsing: { look: "back", head: [0, -1] }, sing: { mouth: "o" }, lean: { head: [2, 1], look: "f" }, leanl: { head: [-2, 1] },
  dance0: { legs: 1, hands: [[-9, 0], [8, 0]] }, dance1: { legs: 2, hands: [[-7, -3], [6, 4]], head: [1, 0] }, dance2: { legs: 0, hands: [[-9, 3], [8, -4]], head: [-1, 0] },
  pair0: { legs: 1, hands: [[-6, 6], [8, 2]] }, pair1: { legs: 2, hands: [[-6, 6], [8, -1]], head: [1, 0] },
  pairb0: { legs: 2, hands: [[-9, 2], [5, 6]] }, pairb1: { legs: 1, hands: [[-9, -1], [5, 6]], head: [-1, 0] },
  reach: { look: "up", hands: [[-6, 6], [9, -8]] }, point: { look: "up", hands: [[-6, 6], [11, -9]] }, pointyawn: { look: "shut", mouth: "o", hands: [[-7, 2], [11, -9]] },
  reachl: { look: "up", hands: [[-4, -16, -4, -3], [5, 6]] }, pointl: { look: "up", hands: [[-12, -9], [5, 6]] }, pointlyawn: { look: "shut", mouth: "o", hands: [[-12, -9], [6, 2]] },
  // a hand on somebody's pole: low, between the carrier's two; high, above
  // them; and there while the pole tips over
  holdl: { grip: true, look: "l", hands: [[-9, 3], [5, 6]] }, holdlup: { grip: true, look: "up", hands: [[-9, 3], [5, 6]] },
  holdg: { grip: true, look: "l", hands: [[-9, 7, -7, 6], [5, 6]] }, holdgup: { grip: true, look: "up", hands: [[-9, 7, -7, 6], [5, 6]] },
  holdh: { grip: true, look: "l", hands: [[-9, -3, -8, 1], [5, 6]] }, holdtip: { grip: true, look: "l", hands: [[-7, -3, -8, 1], [5, 6]] },
  fan0: { prop: "fan", hands: [[-6, 6], [6, 1]] }, fan1: { prop: "fan", turned: true, hands: [[-6, 6], [6, 1]] },
  fanu0: { prop: "fan", look: "up", hands: [[-6, 6], [6, 1]] }, fanu1: { prop: "fan", look: "up", turned: true, hands: [[-6, 6], [6, 1]] },
  // the water seller fills a cup at the jar and holds it out; who takes it
  // drinks and gives it back
  vhold: { prop: "cupr", hands: [[-6, 6], [3, 4]] }, vholdu: { prop: "cupr", look: "up", hands: [[-6, 6], [3, 4]] }, vswap: { prop: "cupr", hands: [[-3, 5, -5, 5], [-1, 5, 3, 5]] }, vfill: { prop: "cupl", look: "l", hands: [[-8, 2], [5, 6]] },
  voffer: { prop: "cupr", look: "r", hands: [[-6, 6], [9, 2]] }, vopen: { look: "r", hands: [[-6, 6], [9, 2]] },
  cask: { look: "l", hands: [[-9, 2], [5, 6]] }, ctake: { prop: "cupl", look: "l", hands: [[-9, 2], [5, 6]] }, chold: { prop: "cupl", hands: [[-4, 4], [5, 6]] }, choldu: { prop: "cupl", look: "up", hands: [[-4, 4], [5, 6]] }, cdrink: { prop: "cupl", hands: [[-3, 0, -7, 3], [5, 6]] },
  blow: { mouth: "o", head: [1, 1] }, nap: { sit: true, nap: true, look: "shut", head: [1, 1], hands: [[-3, 7], [2, 7]] }, nap2: { sit: true, nap: true, look: "shut", head: [1, 2], hands: [[-3, 6], [2, 6]] },
  nap3: { sit: true, nap: true, look: "shut", head: [3, 4], hands: [[-3, 6], [2, 6]] },
  // awake with a start, the hat back on his hair; he hitches it
  awake: { sit: true, hands: [[-5, 6], [4, 6]] }, hitch0: { sit: true, hands: [[-5, 6], [6, -6, 8, -1]] }, hitch1: { sit: true, hitch: 1, hands: [[-5, 6], [6, -7, 8, -2]] },
  gluey: { glue: true }, dip0: { prop: "brushdown", glue: true, look: "r", hands: [[-6, 6], [6, 0]] }, dip1: { prop: "brushdown", glue: true, look: "r", hands: [[-6, 6], [6, 3]] },
  glue0: { prop: "brushover", glue: true, hands: [[-6, 6], [0, 0, 5, 3]], head: [-1, 0] }, glue1: { prop: "brushover", glue: true, hands: [[-6, 6], [-2, 1, 4, 4]], head: [-1, 1] },
  take: { look: "r", glue: true, hands: [[-6, 6], [12, -1]] }, piece: { glue: true, prop: "piecer", hands: [[-6, 6], [5, 2]] }, lay: { glue: true, prop: "piecer", hands: [[-5, 5], [-1, 3, 4, 5]], head: [-1, 1] }, press: { glue: true, hands: [[-6, 4], [-4, 3, 2, 5]], head: [-1, 1] },
  cut0: { prop: "cut", glue: true, cut: 1, open: true, hands: [[-9, 2], [1, 5]] }, cut1: { prop: "cut", glue: true, cut: 1, open: false, hands: [[-9, 2], [0, 5]] },
  cut2: { prop: "cut", glue: true, cut: 2, open: true, hands: [[-9, 2], [0, 5]] }, cut3: { prop: "cut", glue: true, cut: 3, open: false, hands: [[-9, 2], [1, 6]] },
  give: { prop: "piecel", glue: true, look: "l", hands: [[-10, -1], [5, 6]] }, gave: { look: "l", glue: true, hands: [[-8, 1], [5, 6]] }, fetch: { look: "r", glue: true, hands: [[-6, 6], [9, 7]] }, sheetr: { prop: "sheetr", glue: true, hands: [[-6, 6], [7, 2]] },
  pot: { prop: "pot", full: true, glue: true, look: "l", hands: [[-12, 0], [-4, 1, 2, 4]] }, potb: { prop: "pot", brush: true, full: true, glue: true, look: "l", hands: [[-12, 0], [-4, 1, 2, 4]] }, potf: { prop: "pot", brush: true, full: true, glue: true, hands: [[-12, 0], [-4, 1, 2, 4]] },
  taper0: { prop: "taper", hands: [[-6, 6], [7, 5]] }, taper: { prop: "taper", hands: [[-6, 6], [9, 1]] }, shutflap: { prop: "taperl", hands: [[-8, 2], [10, -1]] },
  // the taper in both hands, in the left one (standing, walking), upright, and
  // a hand over its flame; then it is out
  taperx: { prop: "taper", hands: [[4, 6, -2, 7], [7, 5]] }, tapl: { prop: "taperl", hands: [[-8, 2], [5, 6]] }, walkt0: { prop: "taperl", legs: 1, hands: [[-8, 2], [6, 5]] }, walkt1: { prop: "taperl", legs: 2, hands: [[-8, 2], [5, 6]] },
  tapv: { prop: "taperv", look: "l", hands: [[-9, 6], [5, 6]] }, snuff: { prop: "taperv", out: true, look: "l", hands: [[-9, 6], [-9, -2, -1, 4]] }, snuffed: { prop: "taperv", out: true, hands: [[-9, 6], [5, 6]] },
  peek: { look: "r", head: [3, 1], hands: [[-6, 6], [10, 1]] },
};
const BAND = { tuba: ["bm0", "tuba", [[-5, 4], [7, 4]]], trumpet: ["bm1", "trumpet", [[-1, 0], [5, 0]]], trumpet2: ["bm3", "trumpet", [[-1, 0], [5, 0]]], drum: ["bm2", "drum", [[-8, 3], [7, 3]]], trombone: ["bm1", "trombone", [[-6, 0], [4, 0]]], clarinet: ["bm3", "clarinet", [[-2, 4], [1, 7]]] };
const LOW = { tuba: [[-5, 7], [6, 7]], trumpet: [[-2, 7], [4, 7]], drum: [[-8, 6], [7, 6]], trombone: [[-6, 7], [3, 7]], clarinet: [[-2, 7], [1, 9]] };
function playing(inst, pose, wear) {
  const key = inst.replace("2", ""), [who, prop, hands] = BAND[inst];
  const low = pose.startsWith("low"), back = pose === "back";
  const o = { wear, prop: back ? null : prop, hands: back ? H0 : low ? LOW[key] : pose === "play1" ? hands.map(([x, y]) => [x, y - 1]) : hands, legs: pose === "walk0" ? 1 : pose === "walk1" ? 2 : 0 };
  if (pose === "play1") o.head = [0, key === "drum" ? 1 : -1];
  // the drummer's sticks: one on the skin, the other lifted
  if (key === "drum" && !back) { o.down = low; if (!low) o.hands = pose === "play1" ? [[-8, 0], [7, 3]] : [[-8, 3], [7, 0]]; }
  if (pose === "lowl") o.look = "l";
  if (pose === "lowr") o.look = "r";
  if (pose === "lowup") o.look = "up";
  if (back) o.look = "back";
  if (low) o.look = o.look || "f";
  if (prop === "drum" && !back) return person(who, { ...o, prop: "drum", hands: o.hands });
  return person(who, o);
}
const PLAY_POSES = ["play0", "play1", "low", "lowl", "lowr", "back", "walk0", "walk1", "lowup"];
const POSE_NAMES = Object.keys(FIG_POSES);
const figArt = (who, wear) => sheet(`f_${who}_${wear}`, () => lazyArt({ s: { frames: POSE_NAMES.map((p) => person(who, { wear, ...FIG_POSES[p], hands: FIG_POSES[p].hands || H0 })), pal: AL_PAL } }))().s;
const bandArt = (inst, wear) => sheet(`b_${inst}_${wear}`, () => lazyArt({ s: { frames: PLAY_POSES.map((p) => playing(inst, p, wear)), pal: AL_PAL } }))().s;
const ALL_WHO = Object.keys(PEOPLE);
// every sheet exists from the start, painted on first use
for (const w of WEARS) {
  for (const who of ["grandpa", "daughter", "girl", "carA", "carB", "carC", "carD", "carE", "carF", "carG", "carH", "carI"]) for (const t of who === "girl" ? ["G"] : ["A", "M", "B", "C"]) sheet(`c_${who}_${t}_${w}`, () => lazyArt({ s: { frames: CARRY_POSES.map((p) => carrier(who, t, p, w)), pal: AL_PAL } }));
  for (const who of ALL_WHO) sheet(`f_${who}_${w}`, () => lazyArt({ s: { get frames() { return POSE_NAMES.map((p) => person(who, { wear: w, ...FIG_POSES[p], hands: FIG_POSES[p].hands || H0 })); }, pal: AL_PAL } }));
  for (const inst of Object.keys(BAND)) sheet(`b_${inst}_${w}`, () => lazyArt({ s: { get frames() { return PLAY_POSES.map((p) => playing(inst, p, w)); }, pal: AL_PAL } }));
}
// and the grown people with a hand up for an umbrella
for (const who of ALL_WHO) if (PEOPLE[who].s === "a") sheet(`f_${who}_umb`, () => lazyArt({ s: { get frames() { return POSE_NAMES.map((p) => person(who, { wear: "umb", ...FIG_POSES[p], hands: FIG_POSES[p].hands || H0 })); }, pal: AL_PAL } }));

// ---- things: the church front, the bell, pigeons, notes
// A tall narrow front of pink stone, foot on the last row: a middle tower
// with the bell opening, two towers beside it, two pinnacles; pointed
// arches; the plain cross on top.
const CH_W = 45, CH_H = 61, CH_CX = 22, BELL_ROW = 20;
// tower: the middle tower alone, a small bell tower on the ground
function churchRows(tower) {
  const g = grid(CH_W, CH_H), [P, H] = pen(g), end = CH_H - 1;
  const block = (x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) { H(x0, x1, y, "a"); P(x0, y, "c"); P(x1, y, "b"); P(x1 - 1, y, "b"); } H(x0 - 1, x1 + 1, y0, "c"); };
  const spire = (cx, y0, y1, hw) => { for (let y = y0; y <= y1; y++) { const w = Math.round((hw * (y - y0)) / (y1 - y0)); H(cx - w, cx + w, y, "a"); P(cx - w, y, "c"); if (w) P(cx + w, y, "b"); } H(cx - hw - 1, cx + hw + 1, y1 + 1, "e"); };
  const arch = (cx, y0, y1, hw, ch = "d") => { for (let y = y0; y <= y1; y++) { const w = Math.min(hw, (y - y0) * (hw > 2 ? 2 : 1)); H(cx - w, cx + w, y, ch); } P(cx, y0 - 1, "c"); };
  if (!tower) {
    // the nave's front
    block(CH_CX - 15, CH_CX + 15, 41, end);
    for (let i = 0; i < 7; i++) H(CH_CX - i * 2 - 2, CH_CX + i * 2 + 2, 34 + i, "a");
  }
  // the middle tower, the opening of the bell high in it
  block(CH_CX - 9, CH_CX + 9, 12, tower ? end : 45);
  spire(CH_CX, 4, 10, 8);
  plainCross(g, CH_CX, 2, "L");
  arch(CH_CX, 13, 27, 7);
  if (!tower) for (const s of [-1, 1]) {
    const cx = CH_CX + s * 14;
    block(cx - 3, cx + 3, 30, end); spire(cx, 19, 28, 3);
    arch(cx, 33, 39, 1); arch(cx, 46, 52, 1);
    const ox = CH_CX + s * 20;
    block(ox - 1, ox + 1, 43, end); spire(ox, 34, 42, 1);
  }
  // a round window and the pointed door
  const wy = tower ? 35 : 43;
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (i * i + j * j <= 10) P(CH_CX + i, wy + j, i === 0 || j === 0 ? "c" : "d");
  arch(CH_CX, 49, end, 5, "e"); arch(CH_CX, 51, end, 4, "d");
  H(tower ? CH_CX - 11 : 1, tower ? CH_CX + 11 : 43, end, "b");
  return out(g);
}
const churchFrames = [churchRows(false), churchRows(true)];
const CHURCH = lazyArt({ church: { frames: churchFrames, pal: AL_PAL } });
const CHURCH_FOG = lazyArt({ church: { frames: churchFrames, pal: FOG_PAL } });
// the bell in its opening, three places of its swing, a small ringer beside
// it; the last frame the bell alone, at rest
function bellRows(s, ringer = true) {
  const g = grid(15, 11), [P, H] = pen(g), at = (j) => 5 + Math.round((s * j) / 4);
  H(0, 14, 0, "T"); line(g, 5, 1, 5, 2, "T");
  for (let j = 0; j < 7; j++) { const w = [1, 2, 2, 2, 3, 3, 4][j], cx = at(j); H(cx - w, cx + w, 2 + j, j > 5 ? "K" : "M"); P(cx - w + 1, 2 + j, "K"); }
  H(at(8), at(8) + 1, 9, "L");
  if (!ringer) return out(g);
  // the ringer: head, body, both hands on the rope
  H(12, 14, 3, "H"); H(12, 14, 4, "s"); H(12, 14, 5, "s"); P(12, 4, "k"); P(14, 4, "k"); P(13, 5, "m");
  for (let y = 6; y < 9; y++) H(12, 14, y, "1"); H(12, 14, 9, "2"); P(12, 10, "2"); P(14, 10, "2");
  line(g, 10, 6 + s, 12, 7, "s"); line(g, 7, 1, 10, 6 + s, "x");
  return out(g);
}
const BELL_FRAMES = [bellRows(-1), bellRows(0), bellRows(1), bellRows(0, false)];
const BELL = lazyArt({ bell: { frames: BELL_FRAMES, pal: AL_PAL, ring: false } });
const PIGEON = lazyArt({ pigeon: { frames: [
  ["..........", "......GG..", "......Gk..", "..AAAAAAq.", ".AAABBAA..", "AAAAAAA...", "...h.h....", "...h.h...."],
  ["..........", ".......GG.", ".......Gk.", "..AAAAAAq.", ".AAABBAA..", "AAAAAAA...", "..h...h...", "..h...h..."],
  ["..BB......", "..BBB.....", "...BBB....", "..AAAAGGk.", "AAAAAAAAGq", "..AAAA....", "..........", ".........."],
  ["..........", "..........", "......GGk.", "..AAAAAAGq", "AAABBBAA..", "...BBB....", "....BB....", ".........."],
], pal: AL_PAL } });
const NOTE = lazyArt({ note: { frames: [["...ff.", "...f.f", "...f..", "...f..", ".fff..", "ffff..", ".ff..."], [".ffff.", ".f..f.", ".f..f.", ".f..f.", "ff.ff.", "ff.ff.", "......"]], pal: AL_PAL, ring: true } });
const ART = {
  church: { frames: churchFrames, pal: AL_PAL },
  bell: { frames: BELL_FRAMES, pal: AL_PAL, ring: false },
  grandpa: { frames: CARRY_POSES.map((p) => carrier("grandpa", "A", p, "")), pal: AL_PAL },
  girl: { frames: CARRY_POSES.map((p) => carrier("girl", "G", p, "")), pal: AL_PAL },
  star: { frames: STAR_STATES.map((s) => starRows(8, 11, s)), pal: starPal("red") },
};

// ---- the plan
const CELLS = (ctx) => (ctx.phase === "night" ? (smallHours(ctx) ? 0 : 5) : { dawn: 1, morning: 2, afternoon: 3, dusk: 4 }[ctx.phase]);
const isFriday = (ctx) => ctx.part === "lead";
function sceneOf(ctx) {
  const k = CELLS(ctx);
  if (isFriday(ctx)) return [["square-asleep"], ["square-asleep"], ["making"], ["making"], ["bands"], ["bands", "lighting"]][k];
  return [["stars-in", "the-bell", "after-bell"], ["daybreak"], ["asleep"], ["asleep"], ["square-evening"], ["square-evening"]][k];
}
// "A then B", "A, B, then C", and the night's two in turn
function planOf(ctx, st = {}) {
  const k = CELLS(ctx), list = sceneOf(ctx), key = `${ctx.part}-${k}`, n = (st.n && st.n[key]) || 0;
  return { key, n, scene: list[isFriday(ctx) && k === 5 ? n % list.length : Math.min(n, list.length - 1)] };
}
const weatherOf = (ctx) => {
  const f = ctx.family, t = typeof ctx.temperature === "number" ? ctx.temperature : 16;
  const storm = f === "storm", rain = storm || f === "rain", snow = f === "snow", cold = !rain && (snow || t < 6), hot = !rain && t >= 24;
  return { rain, storm, snow, cold, hot, fog: f === "fog", wind: windOf(ctx) === 2, wear: rain ? "rain" : snow ? "snow" : cold ? "cold" : hot ? "hot" : "" };
};

// ---- the stage: STAGE_H px high; FOOT is where the front row stands, MID
// and BACK further off; the paving reaches above the farthest feet
const STAGE_H = 200, FOOT = 196, MID = 188, BACK = 176, PAVE = 168;
const box = (x, y, w, h, css, attrs = "") => `<div ${attrs} style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${css}"></div>`;
const img = (sp, f, x, y, attrs = "", flip = false) => frameHtml(sp, f, Math.round(x), Math.round(y), { attrs, flip });
// the size of the stage by its width: wide, mid, narrow, or the bottom edge
const sizeOf = (R, edge) => (edge ? "edge" : R >= 300 ? "wide" : R >= 196 ? "mid" : "narrow");
// ---- who stands where. Everything follows from the stage's width, its size
// and the weather: the carriers in the front row, each star's height, the
// church (or the small bell tower), the arcades of a storm, and behind the
// carriers the back row, each face in a gap between two poles. The girl
// stands first, with a place beside her for the neighbour.
const SELL = { v: 26, c: 62, x0: 86 }; // a hot night: the water seller, who drinks, the first carrier
const sells = (R, size, w) => !!w.hot && (size === "wide" || size === "edge" || (size === "mid" && R >= 216));
const GIRL_GAP = 22, POLE_DX = (POLE_X - CX) * 2, CH_HALF = 47;
const LAYS = new Map();
function layoutOf(R, size, w = {}) {
  const wet = w.rain || w.wind, key = [R, size, !!w.rain, !!w.wind, !!w.storm, !!w.hot].join();
  if (LAYS.has(key)) return LAYS.get(key);
  const edge = size === "edge", stormy = w.storm && size === "wide";
  let xs = [], c, arcs = null, girl = 0;
  const row = (x0, x1, n, gapAt) => { const u = n > 1 ? (x1 - x0 - (n - 1 > gapAt ? GIRL_GAP : 0)) / (n - 1) : 0; return Array.from({ length: n }, (_, i) => Math.round(x0 + u * i + (i > gapAt ? GIRL_GAP : 0))); };
  if (stormy) {
    // under the arcades at the two sides, the church between them; a wide
    // arch for the girl and the neighbour
    c = Math.min(Math.round(R * 0.77), R - CH_HALF - 1);
    // a right arcade one arch wide at least, where the left one keeps room
    if (R - c - CH_HALF - 1 < 40) c = R - CH_HALF - 41 - CH_HALF >= 190 ? R - CH_HALF - 41 : R - CH_HALF - 1;
    const left = Math.min(c - CH_HALF - 1, 64 + 5 * 50), k = Math.max(1, Math.round((left - 64) / 46)), bay = (left - 64) / k, r0 = c + CH_HALF + 1, kr = R - r0 < 40 ? 0 : Math.min(5, Math.max(1, Math.round((R - r0) / 50))), bayr = kr ? (R - r0) / kr : 0;
    arcs = { left: [0, 64], right: kr ? [r0] : [] };
    xs.push(16);
    for (let i = 0; i < k; i++) { xs.push(Math.round(64 + bay * (i + 0.5) - POLE_DX + 6)); arcs.left.push(Math.round(64 + bay * (i + 1))); }
    for (let i = 0; i < kr; i++) { xs.push(Math.round(r0 + bayr * (i + 0.5) - POLE_DX + 4)); arcs.right.push(Math.round(r0 + bayr * (i + 1))); }
  } else if (edge) {
    const x0 = w.hot ? 172 : 100, x1 = R - 84, n = Math.max(2, Math.min(6, Math.floor((x1 - x0 - GIRL_GAP) / (wet ? 54 : 40)) + 1));
    girl = 1;
    xs = row(x0, x1, n, 1);
    c = R - 26;
  } else if (size === "narrow") {
    xs = [14, R - 40];
    c = Math.round(R / 2 - 3);
  } else {
    const x0 = sells(R, size, w) ? SELL.x0 : 16, x1 = R - (w.wind ? 46 : 38), n = size === "mid" ? 3 : Math.min(12, Math.floor((x1 - x0 - GIRL_GAP) / (wet ? 52 : 38)) + 1);
    xs = row(x0, x1, n, 0);
  }
  const poles = xs.map((x) => x + POLE_DX);
  if (c == null) {
    // in the right half, its bell between two stars
    const mids = poles.slice(1, -1).map((p, i) => Math.round((p + poles[i + 2]) / 2)).filter((m) => m >= R / 2 && m + CH_HALF + 1 <= R);
    c = mids.length ? mids.reduce((m, a) => (Math.abs(a - R * 0.77) < Math.abs(m - R * 0.77) ? a : m)) : Math.min(Math.round(R * 0.77), R - CH_HALF - 1);
  }
  const tiers = poles.map((p, i) => (i === girl ? "G" : size !== "edge" && size !== "narrow" && !stormy && Math.abs(p - c) < 36 ? (w.wind ? "B" : "C") : edge || stormy ? "B" : size === "narrow" ? "A" : i % 2 ? "A" : w.rain ? "M" : "B"));
  // the back row: one or two faces in each gap between two poles
  const g = xs[girl], home = edge ? g + 40 : stormy ? g + 31 : g + 50, lean = w.wind ? 8 : 0, spots = [];
  const gaps = [[10, poles[0] - 10], ...poles.map((p, i) => [p + 12 + lean, i + 1 < poles.length ? poles[i + 1] - 10 : R - 14])], fans = [];
  // in a storm everybody is under an arch, beside its pillars
  if (stormy) { const P = [...arcs.left.slice(1), null, ...arcs.right]; P.forEach((a, i) => { const b = P[i + 1]; if (a != null && b != null) spots.push(a + 12, Math.min(b - 8, R - 14)); }); }
  else for (const [u, v] of gaps) {
    if (v < u) continue;
    const k = 1 + Math.floor((v - u) / (v - u < 24 ? 16 : 20));
    // in the heat somebody with a fan has a whole gap, the fan beside the cheek
    if (w.hot && !edge && u > home && v - u >= 14 && v - u < 30 && fans.length < (R < 450 ? 1 : 2) && !fans.some((x) => u - x < 60)) { fans.push(u); continue; }
    for (let i = 0; i < k; i++) spots.push(Math.round(k === 1 ? (u + v) / 2 : u + ((v - u) * i) / (k - 1)));
  }
  // the father beside a tall star, his small daughter on the arm towards it
  let dad = null;
  if (size === "wide" || size === "mid") {
    const tall = poles.map((p, i) => i).filter((i) => fans.every((f) => f < poles[i] || f > poles[i] + 46) && /A|M/.test(tiers[i]) && (i + 1 < poles.length ? poles[i + 1] - poles[i] >= 36 : R - poles[i] > 40));
    if (tall.length) { const i = tall.reduce((m, a) => (Math.abs(poles[a] - R * 0.45) < Math.abs(poles[m] - R * 0.45) ? a : m)); dad = { x: poles[i] + 29 + lean / 2, tot: poles[i] + 16 + lean / 2 }; }
  }
  // in rain an umbrella needs a whole gap: its holder stands a step nearer
  const dry = poles.slice(0, -1).map((p, i) => i).filter((i) => w.rain && !w.storm && !edge && i !== girl && poles[i + 1] - poles[i] >= 44 && !(dad && dad.x > poles[i] && dad.x < poles[i + 1]));
  const brollies = dry.sort((i, j) => Math.abs(poles[i] + 26 - R / 2) - Math.abs(poles[j] + 26 - R / 2)).slice(0, size === "mid" ? 1 : R < 450 ? 2 : 4).map((i) => poles[i] + 13);
  if (size === "mid" && w.rain && !brollies.length) brollies.push(xs[1] - 21);
  const free = edge ? [] : spots.filter((x) => !(w.hot && x > home && x < home + 26) && fans.every((f) => Math.abs(x - f) >= 15) && poles.every((p) => x + 7 < p || x - 7 > p + 3) && brollies.every((b) => x < b - 8 || x > b + 40) && (x < g - 9 || x > g + 47) && Math.abs(x - home) >= 15 && (!dad || (Math.abs(x - dad.x) >= 15 && Math.abs(x - dad.tot) >= 15)));
  const even = (list, n) => (list.length <= n ? list : Array.from({ length: n }, (_, i) => list[Math.round(((i + 0.5) * list.length) / n - 0.5)]));
  let bands = [], mid = free;
  if (size === "wide") { const nb = free.length >= 10 || (brollies.length && free.length >= 8) ? 4 : 3; bands = [free.slice(0, nb), free.slice(-nb)]; mid = free.slice(nb, -nb); }
  if (edge) bands = [[18, 43, 68]];
  const names = brollies.length ? ["crowdA", "crowdD", "oldman", "frienda", "friendb"] : ["crowdB", "crowdE", "crowdA", "crowdC", "crowdD"], crowd = even(mid, size === "wide" ? (w.hot ? 4 : 5) : size === "mid" ? 3 : 1).map((x, i) => [names[i], x]);
  fans.forEach((x, i) => crowd.push([["frienda", "friendb"][i], x]));
  brollies.forEach((x, i) => crowd.push([["crowdB", "crowdC", "crowdE", "crowdD"][i], x, "umb"]));
  if (dad) crowd.push(["dad", dad.x]); else if (!brollies.length) if (size === "wide" && !fans.length && crowd.length) { const last = crowd[crowd.length - 1]; last[0] = "dad"; dad = { x: last[1], tot: last[1] - 13 }; }
  const lay = { xs, poles, tiers, c, girl, home, bands, crowd, dad, arcs, fans };
  if (LAYS.size > 40) LAYS.clear();
  LAYS.set(key, lay);
  return lay;
}
// an arcade: pillars and pointed arches from x0 to x1, its roof at top
function arcadeHtml(x0, x1, top, attrs = "", front = false, posts = null) {
  const wd = x1 - x0, n = Math.max(1, Math.round(wd / 46)), h = FOOT - top - (front ? 0 : 14), P = posts || Array.from({ length: n + 1 }, (_, i) => Math.round(x0 + (i * wd) / n));
  let s = box(x0, top, wd, 10, "background:#c98a6a;border:1px solid #6e3f33;border-radius:2px", attrs);
  for (let i = 0; i + 1 < P.length; i++) s += box(P[i], top + 10, P[i + 1] - P[i], 12, "box-sizing:border-box;border:4px solid #c98a6a;border-bottom:0;border-radius:50% 50% 0 0/100% 100% 0 0", attrs);
  P.forEach((x, i) => { s += box(x - (i === P.length - 1 ? 5 : i ? 2 : 0), top + 10, 5, h - 10, "background:#b9775a;border-left:1px solid #6e3f33;border-right:1px solid #6e3f33", attrs); });
  return s;
}
const treeHtml = (x, foot) => box(x - 2, foot - 20, 4, 20, "background:#7a5433") + box(x - 12, foot - 38, 24, 20, "background:#4d8048;border:2px solid #2f5230;border-radius:45% 45% 30% 30%", 'data-al="tree"');
const bandstandHtml = (x) => box(x, BACK - 48, 40, 8, "background:#3f7a63;border:1px solid #24483a;box-sizing:border-box;border-radius:50% 50% 0 0/100% 100% 0 0", 'data-al="bandstand"') + [2, 13, 25, 36].map((u) => box(x + u, BACK - 40, 2, 38, "background:#3f6a58")).join("") + box(x, BACK - 15, 40, 2, "background:#3f6a58") + box(x, BACK - 5, 40, 5, "background:#8c8580");
// the church, or the small bell tower where there is no room for it: whole,
// its foot on the ground, the bell at rest in it
const churchArt = (w) => (w.fog ? CHURCH_FOG() : CHURCH()).church;
const churchTop = (size) => (size === "edge" ? FOOT + 2 : PAVE + 4) - (CH_H + 2) * 2;
const isTower = (size) => size === "edge" || size === "narrow";
const churchFront = (R, size, w, attrs = `data-al="${isTower(size) ? "tower" : "church"}"`) => img(churchArt(w), isTower(size) ? 1 : 0, layoutOf(R, size, w).c - CH_HALF, churchTop(size), attrs);
// where the middle of the bell's opening is, on the stage
const bellAt = (R, size, w) => [layoutOf(R, size, w).c, churchTop(size) + 2 + BELL_ROW * 2 + 1];
const bellHtml = (R, size, w, f, attrs) => { const sp = BELL().bell, [x, y] = bellAt(R, size, w); return frameHtml(sp, f, x - sp.w / 2, y - 9, { attrs, style: w.fog ? "opacity:.6" : "" }); };
// a house with a balcony, a star hung from it, unlit; its door on the ground
function balconyHtml(x, foot, rain) {
  const sp = starArt("pink", "big"), y = foot - 82;
  let s = box(x - 30, y, 60, 82, "box-sizing:border-box;background:#cf9a78;border:2px solid #7a4c38", 'data-al="house"') + box(x - 33, y - 7, 66, 8, "box-sizing:border-box;background:#a4583f;border:1px solid #6e3f33;border-radius:2px");
  s += box(x - 9, foot - 30, 18, 30, "box-sizing:border-box;background:#5a3a2c;border:2px solid #8a6038;border-bottom:0;border-radius:9px 9px 0 0") + box(x - 10, y + 12, 20, 32, "background:#4a2c33;border-radius:10px 10px 0 0");
  s += box(x - 26, y + 42, 52, 4, "background:#6e3f33", 'data-al="balcony"');
  for (let i = 0; i < 9; i++) s += box(x - 24 + i * 6, y + 31, 2, 11, "background:#3a3a46");
  return s + box(x - 26, y + 29, 52, 2, "background:#3a3a46") + box(x - 1, y - 6, 2, 14, "background:#7a5433") + img(sp, STAR_STATES.indexOf("unlit"), x - sp.w / 2, y - 4, 'data-al="hung"') + (rain ? `<div style="position:absolute;left:${Math.round(x - sp.w / 2)}px;top:${Math.round(y - 4)}px">${coverHtml("pink", "big")}</div>` : "");
}
// where that house stands: left, in the free half; on the narrowest card
// right of the bell tower
const houseAt = (R, size) => (size === "wide" ? Math.round(R * 0.2) + 36 : size === "mid" ? 36 : size === "edge" ? Math.round(R * 0.3) : R - 32);
// the house with the open door of the sleepy day, its foot on the ground: its
// wall goes on to the card's left edge and, over the sleeper's chair, to the
// right, with a shuttered window
function doorHouse(x, R) {
  const end = R - x - 124 < 30 ? R : x + 124, css = "box-sizing:border-box;background:#cf9a78;border:0 solid #7a4c38";
  let s = box(0, 94, end, FOOT - 94, `${css};border-right-width:${end < R ? 2 : 0}px`, 'data-al="house"') + box(0, 86, Math.min(R, end + 4), 9, "box-sizing:border-box;background:#a4583f;border:1px solid #6e3f33") + box(0, FOOT - 12, end, 12, "background:#b47f60");
  s += box(x - 2, 110, 54, FOOT - 110, "box-sizing:border-box;background:#4a2c22;border:4px solid #8a6038;border-bottom:0;border-radius:27px 27px 0 0", 'data-al="door"');
  const wx = x + 74;
  return s + box(wx, 108, 30, 32, "box-sizing:border-box;background:#4d6f5c;border:2px solid #6e3f33", 'data-al="window"') + box(wx + 14, 110, 2, 28, "background:#33503f") + [0, 1, 2, 3].map((i) => box(wx + 4, 113 + i * 6, 22, 1, "background:#3b5a48")).join("") + box(wx - 3, 140, 36, 4, "background:#a4583f");
}
function stageHtml(d) {
  const { R, w, kind, size } = d, lay = layoutOf(R, size, w);
  const yardGround = () => box(0, PAVE + 8, R, STAGE_H - PAVE - 8, `background:${w.snow ? "#e6edf7" : "#9a7a5c"}`, 'data-al="ground"');
  let s = "";
  if (kind === "yard") {
    s += box(0, MID - 60, R, 60 + STAGE_H - MID, "background:rgba(206,150,104,.45);border-top:3px solid rgba(122,76,52,.85)", 'data-al="wall"');
    s += yardGround();
    return s;
  }
  const church = () => churchFront(R, size, w) + bellHtml(R, size, w, 3, 'data-al="still"');
  if (kind === "bottom") {
    // along the bottom of the screen: no paving, only the small bell tower
    if (d.yard) s += yardGround();
    if (d.door) s += doorHouse(doorAt(R, size), R);
    if (d.tower) s += church();
    if (d.balcony) s += balconyHtml(houseAt(R, size), FOOT + 2, w.rain);
    return s;
  }
  if (kind === "doorway") {
    const x = doorAt(R, size);
    s += box(0, PAVE, R, STAGE_H - PAVE, `background:${w.snow ? "#e6edf7" : "#a59d94"}`, 'data-al="ground"');
    s += doorHouse(x, R);
    return s;
  }
  // the square
  s += box(0, PAVE, R, STAGE_H - PAVE, `background:${w.snow ? "#e9eff8" : "#a8a099"};border-top:2px solid ${w.snow ? "#b7c6dc" : "#6f6862"}`, 'data-al="paving"');
  if (!w.snow) s += box(0, MID + 2, R, 2, "background:#918983") + box(0, BACK + 2, R, 2, "background:#918983");
  if (size === "wide") {
    // on the left an arcade (in rain long enough for the band), the
    // bandstand and the trees; on the right what the church leaves free
    const c = lay.c, l = c - CH_HALF, band = lay.bands[0], a1 = w.rain && !d.balcony && band.length ? Math.min(l - 4, band[band.length - 1] + 16) : Math.round(R * 0.2), a2 = Math.max(c + CH_HALF + 3, Math.round(R * 0.8));
    let x = a1 + 6;
    if (!w.storm) {
      s += arcadeHtml(0, a1, FOOT - 78, 'data-al="arcade"');
      if (R - a2 >= 22) s += arcadeHtml(a2, R, FOOT - 78, 'data-al="arcade"');
      if (a2 - c - CH_HALF > 30) s += treeHtml(Math.round((a2 + c + CH_HALF) / 2), PAVE + 4);
    }
    if (d.balcony) x = houseAt(R, size) + 40;
    else if (x + 40 < l - 30 && !w.storm) { s += bandstandHtml(x); x += 44; }
    if (!w.storm) for (const t of [l - 14, l - 58]) if (t - 13 > x) s += treeHtml(t, PAVE + 4);
  }
  if (d.pale) s += box(lay.c - 86, 20, 172, 146, "background:radial-gradient(ellipse at 50% 60%,rgba(255,222,190,.55),rgba(255,222,190,0) 70%);z-index:-1", 'data-al="dawn"');
  s += church();
  if (d.balcony) s += balconyHtml(houseAt(R, size), PAVE + 6, w.rain);
  return s;
}
const doorAt = (R, size) => Math.round(R * (size === "wide" ? 0.22 : 0.1)) + 2;
const inkOf = (c, R) => inkCost(c, c.l + 3, Math.min(c.width - 6, R), STAGE_H) / Math.max(1, Math.min(c.width - 6, R));
// the cards with room above for the stage, the widest and emptiest first
function stageCards(run) {
  const roomOf = (c) => (c.room != null ? c.room : c.top - KEEP.y);
  const fit = DECOR.forDecor(run.owner).filter((c) => c.width >= 150 && c.top >= 0 && c.top < innerHeight * 0.92 && (roomOf(c) >= STAGE_H - 4 || c.top - KEEP.y >= STAGE_H - 4));
  const own = ownCard(run);
  const cls = (c) => (c.width >= 300 ? 0 : c.width >= 196 ? 1 : 2);
  fit.sort((a, b) => (a.el === own) - (b.el === own) || cls(a) - cls(b) || inkOf(a, 700) - inkOf(b, 700) || a.top - b.top);
  return fit;
}
function dress(run, card, data) {
  return run.decorate({
    id: "al-square", zone: "centre-top", at: 0.5, inset: 3, sink: 2, w: data.R, h: STAGE_H, pick: onCardEl(card.el), grow: (b) => fadeIn(b, 700), leave: fadeOut, data, slide: false,
    draw: (b) => { b.el.innerHTML = stageHtml(b.data); },
  });
}
// the square stays up from one sequence of a window to the next on its card
function stage(run, card, data) {
  const d = propLive(run.alStage), b = d && firstBox(d);
  if (b && b.card.el === card.el && d.data.R === data.R) { d.data = data; DECOR.redraw(d); return d; }
  if (d) DECOR.remove(d, true);
  return (run.alStage = dress(run, card, data));
}

// ---- actors
const ax = (X, x) => X.bx + x, ay = (X, y) => X.by + y;
// a figure whose feet's middle is at stage (x, y)
const off = (a) => (CX + 1) * 2 - a.w / 2;
function put(X, a, x, y = a.fy) {
  a.fx = x; a.fy = y;
  X.C.place(a, ax(X, x) - off(a), ay(X, y) + (GH - GY) * 2, 1);
  a.el.style.zIndex = String(a.z != null ? a.z : Math.round(y));
}
function spawn(X, sp, name, x, y, z) {
  const a = X.C.actor(sp, name, { cycle: 560 });
  X.clip.appendChild(a.el);
  a.el.style.opacity = "0";
  a.z = z; a.out = false;
  X.all.push(a);
  put(X, a, x, y);
  return a;
}
const pose = (X, a, p) => { a.p = p; a.el.dataset.p = p; X.C.pose(a, a.poses.indexOf(p), 1); if (a.star) place(X, a); };
function fig(X, who, x, y = FOOT, p = "stand", z, wear = X.w.wear) {
  const a = spawn(X, figArt(who, wear), who, x, y, z);
  Object.assign(a, { who, poses: POSE_NAMES });
  pose(X, a, p);
  return a;
}
function player(X, inst, x, y = BACK, p = "play0") {
  const a = spawn(X, bandArt(inst, X.w.wear), "band", x, y);
  Object.assign(a, { inst, poses: PLAY_POSES });
  a.el.dataset.inst = inst;
  pose(X, a, p);
  return a;
}
// a carrier: the figure, the pole in its frames, the star (and its glow,
// cover, round of colour on snow) on the pole's top
function bearer(X, who, kind, tier, x, y = FOOT, o = {}) {
  const t = who === "girl" ? "G" : tier, a = spawn(X, carrierArt(who, t, X.w.wear), who, x, y);
  Object.assign(a, { who, tier: t, kind, poses: CARRY_POSES, size: who === "girl" ? "small" : "big", lit: o.state || "lit" });
  const sp = starArt(kind, a.size);
  if (X.w.snow) a.el.insertAdjacentHTML("afterbegin", box(0, a.h - 9, sp.w * 0.72, 9, `background:${kind === "white" ? "#d9b86a" : STAR_KINDS[kind][1]};opacity:.6;border-radius:50%`, 'data-al="round"'));
  a.glow = document.createElement("div");
  a.glow.style.cssText = "position:absolute;left:0;top:0";
  const rad = sp.w * 1.35;
  a.glow.innerHTML = steadyGlowHtml(rad, sp.w / 2, sp.w / 2, { opacity: 0.5, bg: `radial-gradient(circle, ${STAR_KINDS[kind][1]} 0%, rgba(0,0,0,0) 68%)`, attrs: 'data-al="glow"' });
  a.el.insertBefore(a.glow, a.el.firstChild);
  a.star = document.createElement("div");
  a.star.style.cssText = `position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px`;
  a.star.dataset.al = "star";
  a.star.dataset.kind = kind;
  a.star.dataset.points = String(POINTS[kind]);
  // in fog a ball of colour without points, until it is close
  const ball = X.w.fog && !o.near;
  a.star.innerHTML = ball ? box(0, 0, sp.w, sp.h, `border-radius:50%;background:radial-gradient(circle,${STAR_KINDS[kind][0]} 0%,${STAR_KINDS[kind][1]} 38%,rgba(0,0,0,0) 72%)`, 'data-al="ball"') : frameHtml(sp, 0, 0, 0);
  if (X.w.rain) {
    let s = coverHtml(kind, a.size);
    for (let i = 0; i < 3; i++) s += box(6 + i * (sp.w / 3.2), 4 + (i % 2) * 6, 3, 5, "background:#d4ecff;border:1px solid #4f7aa8;border-radius:50% 50% 50% 50%/70% 70% 40% 40%", 'data-al="drop"');
    a.star.insertAdjacentHTML("beforeend", s);
    a.star.querySelectorAll('[data-al="drop"]').forEach((el, i) => X.run.fx(el, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(16px)", opacity: 0.4 }], { duration: 1500 + i * 230, iterations: Infinity }));
  }
  a.el.appendChild(a.star);
  pose(X, a, o.pose || "stand");
  state(X, a, a.lit);
  return a;
}
function place(X, a) {
  const [sx, sy] = starSpot(a.tier, a.p), sp = starArt(a.kind, a.size), left = (sx + 1) * 2 - sp.w / 2, top = (sy + 1) * 2 - sp.h / 2;
  a.star.style.transform = `translate(${left}px,${top}px)`;
  const g = a.glow.firstChild, d = parseFloat(g.style.width);
  g.style.left = `${Math.round(left + sp.w / 2 - d / 2)}px`;
  g.style.top = `${Math.round(top + sp.h / 2 - d / 2)}px`;
  // the round of colour on the snow lies right under the star
  const r = a.el.querySelector('[data-al="round"]');
  if (r) { r.style.left = `${Math.round(left + sp.w / 2 - parseFloat(r.style.width) / 2)}px`; r.style.opacity = a.lit === "unlit" || a.lit === "flap" ? "0" : ".6"; }
}
// the paper: lit, turned, its middle, half, unlit, a flap open
function state(X, a, s) {
  a.lit = s;
  a.star.dataset.state = s;
  place(X, a);
  const el = a.star.firstElementChild;
  if (el && !el.dataset.al) setFrame(el, starArt(a.kind, a.size), STAR_STATES.indexOf(s));
  a.glow.style.opacity = s === "unlit" || s === "flap" ? "0" : "1";
}
// a star standing or leaning by itself (on the wall, on a stand)
function loose(X, kind, x, y, s = "unlit", size = "big", name = "leaning") {
  const sp = starArt(kind, size), el = document.createElement("div");
  el.dataset.al = name; el.dataset.kind = kind; el.dataset.state = s;
  el.style.cssText = `position:absolute;left:${Math.round(ax(X, x) - sp.w / 2)}px;top:${Math.round(ay(X, y) - sp.h)}px;width:${sp.w}px;height:${sp.h}px;opacity:0;z-index:${Math.round(y) - 2}`;
  el.innerHTML = steadyGlowHtml(sp.w * 1.4, sp.w / 2, sp.h / 2, { opacity: s === "lit" ? 0.5 : 0, bg: `radial-gradient(circle, ${STAR_KINDS[kind][1]} 0%, rgba(0,0,0,0) 68%)` }) + frameHtml(sp, STAR_STATES.indexOf(s), 0, 0);
  X.clip.appendChild(el);
  const o = { el, star: el, glow: el.firstElementChild, kind, size, x, y };
  // the light in the paper comes slowly
  o.glow.style.transition = "opacity 1.1s linear";
  X.extra.push(el);
  X.loose.push(o);
  return o;
}
function looseState(o, s) {
  o.el.dataset.state = s;
  setFrame(o.el.lastElementChild, starArt(o.kind, o.size), STAR_STATES.indexOf(s));
  o.glow.style.opacity = { unlit: "0", flap: "0", burn: "0.12", core: "0.25", half: "0.38", most: "0.48" }[s] || "0.55";
}
// a box of the show's own on the stage (a trestle, a bench, an arcade)
function prop(X, html, z, name = "prop") {
  const el = document.createElement("div");
  el.dataset.al = name;
  el.style.cssText = `position:absolute;left:${X.bx}px;top:${X.by}px;width:0;height:0;opacity:0;z-index:${z}`;
  el.innerHTML = html;
  X.clip.appendChild(el);
  X.extra.push(el);
  return el;
}
const wait = (X, ms) => $(X.C.wait(ms));
// a loop beside the script: false once the sequence is over
const tick = async (X, ms) => (await X.C.wait(ms)) && !X.over;
const fade = (X, el, from, to, ms = 700) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms);
const show = (X, el, ms = 600) => { el.style.opacity = "1"; fade(X, el, 0, 1, ms).catch(() => {}); };
const reveal = (X) => { for (const a of X.all) if (!a.out && !a.shown) { a.shown = true; show(X, a.el); } for (const el of X.extra) if (el.style.opacity === "0" && el.dataset.al !== "later") show(X, el); };
const vanish = async (X) => { await $(Promise.all([fade(X, X.air, 1, 0, 600), ...X.all.filter((a) => !a.out && a.el.style.opacity !== "0").map((a) => fade(X, a.el, 1, 0, 600)), ...X.extra.filter((el) => el.style.opacity !== "0").map((el) => fade(X, el, 1, 0, 600))]).then((r) => r.every(Boolean))); };
// walking from where it is to stage x, legs moving; fade in or out at an end
async function walk(X, a, x, ms, o = {}) {
  const from = a.fx, y = a.fy;
  a.el.dataset.p = "walk";
  a.walking = true;
  X.C.cycle(a, a.poses.indexOf(o.step || "walk0"), 2, o.cycle || 500, 1);
  const y1 = o.y ?? y, pos = (u, v) => ({ x: ax(X, u) - off(a), y: ay(X, v) + (GH - GY) * 2 });
  const p = pos(from, y), q = pos(x, y1);
  if (y1 !== y) { a.fy = y1; a.el.style.zIndex = String(a.z != null ? a.z : Math.round(y1)); }
  if (o.in) { a.el.style.opacity = "1"; a.shown = true; fade(X, a.el, 0, 1, 700).catch(() => {}); }
  const moved = X.C.move(a.el, [X.C.at(a, p.x, p.y), X.C.at(a, q.x, q.y)], ms);
  if (o.out) (async () => { if (await X.C.wait(Math.max(0, ms - 600))) await fade(X, a.el, 1, 0, 600); })().catch(() => {});
  a.fx = x; a.x = q.x; a.y = q.y;
  if (!(await moved)) throw STOP;
  a.walking = false;
  if (o.out) { a.out = true; a.el.style.opacity = "0"; }
  pose(X, a, o.end || "stand");
}
// a note from stage (x, y); the notes' own layer goes when the players go
const note = (X, x, y, f = 0) => rise(X.run, X.air, NOTE().note, ax(X, x), ay(X, y), { frame: f, up: 26, ms: 1700 });
// breath in the cold: a small puff that leaves the mouth beside the face,
// grows and goes; it travels with who walks. In the back row it goes to the
// side with room, or behind the heads: never over a neighbour's face.
const BREATH = lazyArt({ breath: { frames: [["......", "....ff", "....ee"], ["...ff.", "..fff.", "..eee."], ["..fff.", ".fffff", ".eeee."]], pal: { f: "#c3d3e6", e: "#7f97b5" }, ring: false } });
function breathe(X, a) {
  const p = a.el.dataset.p || "", who = PEOPLE[a.who || BAND[a.inst][0]], z = SIZE[who.s], sp = BREATH().breath;
  if (/back|blow|^play|nap/.test(p)) return;
  const near = X.all.filter((b) => b !== a && !b.out && Math.abs(b.fy - a.fy) < 8).map((b) => b.fx - a.fx), room = (d) => near.every((u) => u * d <= 0 || Math.abs(u) >= 24);
  const right = /^overr/.test(a.p) || (!a.star && (p === "right" || p === "peek" || !room(-1)) && room(1)), free = a.star || a.walking || room(right ? 1 : -1);
  const y = GY - z.leg - z.body - 2 - (/up|gaze/.test(p) ? 2 : 0), col = right ? CX + (z.head === 6 ? 3 : 4) : CX - (z.head === 6 ? 3 : 4) - 6;
  const el = document.createElement("div"), left = (col + 1) * 2, top = y * 2;
  el.dataset.al = "breath";
  el.style.cssText = `position:absolute;left:${free ? left : Math.round(ax(X, a.fx) - off(a) + left)}px;top:${free ? top : Math.round(ay(X, a.fy) + (GH - GY) * 2 - a.h + 2 + top)}px;opacity:0${free ? "" : `;z-index:${BACK - 2}`}`;
  el.innerHTML = frameHtml(sp, 0, 0, 0, { flip: right });
  (free ? a.el : X.clip).appendChild(el);
  const d = right ? 1 : -1;
  X.run.fx(el, [{ transform: "translate(0,0)", opacity: 0 }, { transform: `translate(${d}px,-1px)`, opacity: 0.95, offset: 0.2 }, { transform: `translate(${3 * d}px,-3px)`, opacity: 0.9, offset: 0.65 }, { transform: `translate(${5 * d}px,-6px)`, opacity: 0 }], { duration: 1500, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  (async () => { for (const f of [1, 2]) { if (!(await X.C.wait(330))) return; setFrame(el.firstChild, sp, f); } })().catch(() => {});
}
function breathing(X) {
  if (!X.w.cold) return;
  (async () => { for (let n = 0; await tick(X, 900); n++) X.all.forEach((a, i) => { if (!a.out && (a.who || a.inst) && (i + n) % 2 === 0 && shown(a.el)) breathe(X, a); }); })().catch(() => {});
}

// ---- the crowd, the bands, the weather on them
// the umbrella's shaft ends in the raised hand; its top is just over the head
function umbrellas(X, a) {
  if (!X.w.rain) return;
  const at = [(CX + 1) * 2 - 5, (frameBox(PEOPLE[a.who]).sh + 2) * 2 - 30];
  LOOKS.dress(X.run, a.el, LOOKS.of(X.ctx), { umbrella: at });
  // the stars' colours on its wet top
  if (a.tint) a.el.insertAdjacentHTML("beforeend", box(at[0], at[1], 34, 9, `border-radius:50% 50% 0 0;opacity:.6;background:linear-gradient(90deg,${STAR_KINDS[a.tint][1]},${STAR_KINDS[SKINDS[(SKINDS.indexOf(a.tint) + 3) % 8]][1]})`, 'data-al="sheen"'));
}
function crowd(X, list, p = "stand") {
  return list.map(([who, x, umb]) => {
    const held = !!umb, a = fig(X, who, x, held ? MID : BACK, p, undefined, held ? "umb" : X.w.wear);
    a.held = held;
    a.tint = X.size === "narrow" ? "red" : nearest(X, x).kind;
    if (held) umbrellas(X, a);
    return a;
  });
}
// the star nearest to a place on the stage
const nearest = (X, x) => cast(X).reduce((m, s) => (Math.abs(s.x + POLE_DX - x) < Math.abs(m.x + POLE_DX - x) ? s : m));
// the people behind the carriers: the crowd, the father with his small
// daughter on his arm, the neighbour who carries no star
function people(X, coming) {
  const lay = layoutOf(X.R, X.size, X.w), edge = X.size === "edge";
  X.crowd = crowd(X, lay.crowd);
  // along the bottom of the screen all stand on one line: she comes in behind
  // the girl, so that nobody walks through her
  if (!(edge && coming)) { X.neighbour = neighbourAt(X, lay.home); X.crowd.push(X.neighbour); }
  if (lay.dad) {
    X.tot = fig(X, "tot", lay.dad.tot, BACK - 18, "stand", BACK + 1);
    X.tot.el.dataset.al = "tot";
  }
  return edge ? FOOT : BACK;
}
function neighbourAt(X, x) { const n = fig(X, "neighbour", x, X.size === "edge" ? FOOT - 1 : BACK); n.tint = "orange"; return n; }
const bandsOf = (X, p) => layoutOf(X.R, X.size, X.w).bands.map((xs, i) => xs.map((x, j) => player(X, (X.size === "edge" ? ["tuba", "trumpet", "drum"] : bandNames[i])[j], x, X.size === "edge" ? FOOT : BACK, p)));
// a face takes the colour of the star nearest to it on one cheek
function cheek(X, a) {
  const z = SIZE[PEOPLE[a.who].s], el = document.createElement("div");
  el.dataset.al = "cheek";
  el.style.cssText = `position:absolute;left:${(CX + 3) * 2}px;top:${(GY - z.leg - z.body) * 2}px;width:3px;height:3px;background:${STAR_KINDS[a.tint || "red"][1]};opacity:.6`;
  a.el.appendChild(el);
}
const bandNames = [["tuba", "trumpet", "trumpet2", "drum"], ["trumpet", "trombone", "clarinet", "drum"]];
// a band at x0 (its first player), step px apart
const band = (X, i, x0, step, y = BACK, names = bandNames[i], p = "play0") => names.map((n, j) => player(X, n, x0 + j * step, y, p));
// a band plays: two poses in turn while on(), a note now and then
function playOn(X, list, on, slow = 1) {
  (async () => {
    for (let n = 0; await tick(X, 330 * slow); n++) {
      if (!on()) continue;
      list.forEach((a, j) => { if (!a.out) pose(X, a, (n + j) % 2 ? "play1" : "play0"); });
      if (n % 2 === 0) { const a = list[(n >> 1) % list.length]; if (!a.out) note(X, a.fx + 6, a.fy - 48, n % 3 ? 0 : 1); }
    }
  })().catch(() => {});
}
// the water seller of a hot night: a big clear jar before him; he fills a cup
// and holds it out, a friend takes it, drinks and gives it back. While all
// look up at the bell the two wait, the cup in the hand of who has it.
const SELLING = [["vhold", "stand", 1000, 1], ["vswap", "stand", 300], ["vfill", "stand", 1200], ["vswap", "stand", 300], ["vhold", "stand", 500, 1], ["voffer", "stand", 500], ["voffer", "cask", 700], ["vopen", "ctake", 500], ["stand", "chold", 700, 2], ["stand", "cdrink", 1800], ["stand", "chold", 700, 2], ["vopen", "ctake", 600], ["voffer", "cask", 600], ["vhold", "stand", 900, 1]];
function hot(X, x0 = 0) {
  if (!sells(X.R, X.size, X.w)) return;
  const sp = JAR().jar, v = fig(X, "vendor", x0 + SELL.v, FOOT - 1, "vhold"), c = fig(X, "crowdD", x0 + SELL.c, FOOT - 1, "stand");
  prop(X, img(sp, 0, x0 + SELL.v - 27, FOOT - sp.h + 2, 'data-al="jar"'), FOOT + 1, "jarbox");
  v.el.dataset.al = "water"; c.el.dataset.al = "drinks";
  v.own = c.own = true;
  (async () => {
    for (;;) for (const [a, b, ms, rest] of SELLING) {
      pose(X, v, a); pose(X, c, b);
      if (!(await tick(X, ms))) return;
      while (rest && X.still) { pose(X, v, rest === 1 ? "vholdu" : "up"); pose(X, c, rest === 1 ? "up" : "choldu"); if (!(await tick(X, 300))) return; }
    }
  })().catch(() => {});
}
// the neighbour and whoever stands in a gap of their own fan themselves
function fanning(X) {
  const own = layoutOf(X.R, X.size, X.w).fans;
  if (!X.w.hot) return;
  (async () => {
    for (let n = 0; await tick(X, 420); n++) X.crowd.forEach((a, i) => {
      if (a.out || a.walking || !(a === X.neighbour || own.includes(a.fx))) return;
      const up = /^(up|fanu\d)$/.test(a.p), f = (n + i) % 2;
      if (up || /^(stand|leanl?|fan\d)$/.test(a.p)) pose(X, a, `${up ? "fanu" : "fan"}${f}`);
    });
  })().catch(() => {});
}

// ---- who carries which star, and where they stand when gathered
// [who, star kind, side it comes from (-1 left, 1 right)]
// the left neighbourhood, by how many it is: the grandfather first, the girl
// always there, last, her mother before her
const LEFT = { 1: [0], 2: [0, 5], 3: [0, 4, 5], 4: [0, 1, 4, 5], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] };
// (the kind each would like; kindsOf gives every star a colour of its own)
const LEFT_ALL = [["grandpa", "red"], ["carA", "yellow"], ["carB", "pink"], ["carE", "white"], ["daughter", "green"], ["girl", "orange"]];
const RIGHT = [["carC", "blue"], ["carD", "pink"], ["carF", "white"], ["carG", "purple"], ["carH", "yellow"], ["carI", "green"]];
const EDGE = [["grandpa", "red"], ["girl", "orange"], ["daughter", "green"], ["carC", "blue"], ["carD", "pink"], ["carF", "white"]];
// among eight stars eight colours; of a dozen none more than twice, and never
// two alike side by side. The grandfather's is red, the girl's orange.
function kindsOf(list) {
  const got = list.map((s) => (s.who === "grandpa" || s.who === "girl" ? s.kind : null)), n = (k) => got.filter((g) => g === k).length;
  list.forEach((s, i) => {
    if (got[i]) return;
    const most = Math.min(...SKINDS.map(n)), ok = SKINDS.filter((k) => n(k) === most && got[i - 1] !== k && got[i + 1] !== k);
    got[i] = ok.includes(s.kind) ? s.kind : ok[0] || s.kind;
  });
  return list.map((s, i) => ({ ...s, kind: got[i] }));
}
// the places of the gathered stars: x of the carrier, tier, row
const slots = (X) => { const l = layoutOf(X.R, X.size, X.w); return l.xs.map((x, i) => ({ x, tier: l.tiers[i], y: FOOT })); };
// who gets which place: the left neighbourhood from the left, the right from
// the right; along the bottom of the screen all come from the right
function cast(X) {
  const S = slots(X), n = S.length, l = layoutOf(X.R, X.size, X.w);
  if (X.size === "edge") return kindsOf(S.map((s, i) => ({ ...s, who: EDGE[i][0], kind: EDGE[i][1], side: 1, rank: i })));
  const nl = l.arcs ? S.filter((s) => s.x < l.c).length : n <= 3 ? n : Math.ceil(n / 2), left = LEFT[nl].map((i) => LEFT_ALL[i]);
  return kindsOf(S.map((s, i) => {
    const lft = i < nl, k = lft ? nl - 1 - i : i - nl, [who, kind] = (lft ? left : RIGHT)[k];
    return { ...s, who, kind, side: lft ? -1 : 1, rank: k };
  }));
}
const near = (s) => s.who === "grandpa" || s.who === "girl";
// the stars already gathered before the church (for the later sequences)
function gathered(X) {
  people(X);
  X.bands = bandsOf(X, "low");
  X.bearers = cast(X).map((s) => Object.assign(bearer(X, s.who, s.kind, s.tier, s.x, s.y, { near: near(s) }), { slot: s }));
  hot(X);
  fanning(X);
  if (X.w.wind) { X.bearers.forEach((a, i) => helper(X, a, i, a.fx)); X.neighbour.z = FOOT + 1; put(X, X.neighbour, X.bearers.find((a) => a.who === "girl").fx + HOLD_DX, FOOT - 1); pose(X, X.neighbour, "holdg"); }
  reveal(X);
  breathing(X);
}
// in wind a helper steadies each pole's foot, a hand over the wood, another person at
// each star; the girl's pole is the neighbour's
const HELPERS = ["helper", "helpB", "helpC", "helpD", "helpE", "helpF"], HOLD_DX = 32;
function helper(X, a, i, x) {
  if (a.tier === "G") return null;
  const h = fig(X, HELPERS[i % HELPERS.length], x + HOLD_DX, FOOT - 2, "holdl", FOOT + 1);
  h.el.dataset.al = "steady";
  a.helper = h;
  return h;
}
// the stars move a little: shifting feet, turning on their poles in wind
function sway(X, on) {
  (async () => {
    for (let n = 0; await tick(X, X.w.wind ? 520 : 1100); n++) {
      if (!on()) continue;
      X.bearers.forEach((a, i) => {
        if (a.out || a.busy) return;
        if (X.w.wind) { pose(X, a, (n + (i >> 2)) % 2 ? "lean1" : "lean0"); if (a.lit === "lit" || a.lit === "turn") state(X, a, (n + i) % 3 ? "lit" : "turn"); }
        else if ((n + i) % 3 === 0) put(X, a, a.slot.x + ((n >> 1) % 2 ? 1 : -1), a.fy);
      });
    }
  })().catch(() => {});
}

// ---- the scenes
async function asleepSquare(X) {
  // pigeons on the paving; one flies up to the bell's opening
  const sp = PIGEON().pigeon, R = X.R, n = X.size === "narrow" ? 1 : 3, [bx, by] = bellAt(R, X.size, X.w), paved = X.size !== "edge";
  const birds = [];
  for (let i = 0; i < n; i++) {
    const x = Math.round(R * (0.1 + 0.3 * i)) + 10, y = paved ? FOOT - 2 - (i % 2) * 10 : FOOT, el = prop(X, img(sp, 0, x, y - sp.h, 'data-al="pigeon"', i % 2 === 1), Math.round(y), "bird");
    birds.push({ el, x, y, i });
  }
  reveal(X);
  (async () => { for (let k = 0; await tick(X, 340); k++) birds.forEach((b) => { if (!b.gone) setFrame(b.el.firstChild, sp, (k + b.i) % 2); }); })().catch(() => {});
  const b = birds[0], others = birds.slice(1);
  for (const o of others) X.C.move(o.el, [{ transform: "translateX(0px)" }, { transform: `translateX(${o.i % 2 ? -26 : 26}px)` }], 7000).catch(() => {});
  await $(X.C.move(b.el, [{ transform: "translate(0px,0px)" }, { transform: "translate(18px,0px)" }], 2500));
  // head first, up in a bow and down onto the sill from above
  const to = [bx - 7 - b.x, by + 15 - b.y], from = [18, 0], c1 = [from[0] + (to[0] - from[0]) * 0.55, from[1] - 6], c2 = [to[0] - 34, to[1] - 44];
  const at = (t) => { const u = 1 - t, q = (i) => u * u * u * from[i] + 3 * u * u * t * c1[i] + 3 * u * t * t * c2[i] + t * t * t * to[i]; return { transform: `translate(${q(0).toFixed(1)}px,${q(1).toFixed(1)}px)` }; };
  b.gone = true;
  b.el.dataset.al = "flyer";
  b.el.style.zIndex = "400";
  let fly = true;
  (async () => { for (let k = 0; fly; k++) { setFrame(b.el.firstChild, sp, 2 + (k % 2)); if (!(await X.C.wait(150))) return; } })().catch(() => {});
  await $(X.C.move(b.el, Array.from({ length: 17 }, (_, i) => at(i / 16)), 3000, "ease-in-out"));
  fly = false;
  await wait(X, 160);
  for (let k = 0; k < 5; k++) { setFrame(b.el.firstChild, sp, k % 2); await wait(X, 420); }
}
// the yard: a trestle and on it a star's frame of canes; two pale stars
// against the wall. o: glue and paper (on the frame's point towards the pot,
// which the girl holds), scissors (on the stool with the sheets)
function trestleHtml(cx) {
  const top = MID - 10;
  let s = box(cx - 48, top, 68, 3, "background:#8a6038", 'data-al="trestle"');
  for (const x of [cx - 42, cx + 12]) s += box(x, top + 2, 3, 8, "background:#8a6038") + box(x - 3, MID - 2, 9, 2, "background:#6e4a2c");
  return s;
}
const stoolHtml = (x, o) => box(x + 2, MID - 10, 2, 10, "background:#6e4a2c") + box(x + 12, MID - 10, 2, 10, "background:#6e4a2c") + box(x, MID - 12, 16, 3, "background:#8a6038", 'data-al="stool"') + box(x + 1, MID - 16, 14, 2, "background:#e0382f") + box(x + 1, MID - 14, 14, 2, "background:#8a2a22") + (o.scissors ? box(x + 3, MID - 18, 7, 2, "background:#8b8f97", 'data-al="scissors"') + box(x + 10, MID - 19, 3, 3, "background:#3a3a46") : "");
function canesHtml(cx, o) {
  const y = MID - 24, fc = cx - 22;
  let s = "";
  // the canes: a star's eight spokes and its rim, lying on the trestle
  const line2 = (x0, y0, x1, y1) => box(x0, y0, Math.ceil(Math.hypot(x1 - x0, y1 - y0)), 2, `background:#c9a25e;transform-origin:0 1px;transform:rotate(${Math.atan2(y1 - y0, x1 - x0)}rad)`, 'data-al="cane"');
  const pts = [];
  for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8 - Math.PI / 2, r = i % 2 ? 9 : 22; pts.push([fc + Math.round(r * Math.cos(a)), y + Math.round(r * 0.62 * Math.sin(a))]); }
  pts.forEach((p, i) => { const q = pts[(i + 1) % 16]; s += line2(p[0], p[1], q[0], q[1]); if (i % 2 === 0) s += line2(fc, y, p[0], p[1]); });
  if (o.glue) s += box(fc + 12, y - 3, 10, 6, "background:#f7f2e2;border-radius:0 50% 50% 0", 'data-al="glue"');
  if (o.paper) s += box(fc + 4, y - 8, 21, 17, "background:#8a2a22;clip-path:polygon(0 0,100% 50%,0 100%)") + box(fc + 5, y - 6, 17, 13, "background:#e0382f;clip-path:polygon(0 0,100% 50%,0 100%)", 'data-al="paper"');
  return s;
}
// one thing after another: the mother cuts the sheet in her hand; the
// grandfather dips his brush in the pot the girl holds up to him and glues the
// point; the brush stands in her pot while the mother hands him the piece over
// the girl's head; he lays it on the glue; the mother takes the next sheet
async function making(X) {
  const R = X.R, narrow = X.size === "narrow", c = narrow ? R - 92 : Math.round(R * 0.5) - (X.size === "mid" ? 18 : 0);
  const foot = FOOT - 8, stars = narrow ? [loose(X, "orange", 19, foot, "unlit", "small")] : [loose(X, "yellow", Math.max(28, c - 128), foot, "unlit"), loose(X, "orange", Math.min(R - 22, c + 124), foot, "unlit", "small")];
  for (const s of stars) { s.el.style.transform = "rotate(-8deg)"; s.el.style.zIndex = String(MID - 8); show(X, s.el); }
  const on = { glue: false, paper: false, scissors: false }, sx = Math.min(R - 14, c + MAKE.mother + 12), frame = prop(X, canesHtml(c, on), MID - 5, "frame"), stool = prop(X, stoolHtml(sx, on), MID - 3, "stoolbox"), lay = (o) => { Object.assign(on, o); frame.innerHTML = canesHtml(c, on); stool.innerHTML = stoolHtml(sx, on); };
  prop(X, trestleHtml(c), MID, "table");
  const gp = fig(X, "grandpa", c + MAKE.grandpa, MID - 4, "gluey", MID - 3), da = fig(X, "daughter", c + MAKE.mother, MID - 2, "cut0", MID + 1), gl = fig(X, "girl", c + MAKE.girl, FOOT - 2, "potb");
  // a square of yellow paper stuck to her elbow
  gl.el.insertAdjacentHTML("beforeend", box((CX + 4) * 2, (GY - 5 - 5 + 3) * 2, 7, 7, "background:#f4c418;border:1px solid #8a6a10", 'data-al="scrap"'));
  reveal(X);
  breathing(X);
  const turns = async (a, list, ms) => { for (const p of list) { pose(X, a, p); await wait(X, ms); } };
  await turns(da, ["cut0", "cut1", "cut0", "cut1", "cut2", "cut1", "cut2", "cut3"], 480);
  await wait(X, 300);
  // he takes the brush out of her pot, dips it again and wipes it off
  pose(X, gp, "dip1");
  await wait(X, 350);
  pose(X, gl, "pot");
  await turns(gp, ["dip0", "dip1", "dip0", "dip1", "dip0"], 480);
  await turns(gp, ["glue0", "glue1"], 380);
  lay({ glue: true });
  await turns(gp, ["glue0", "glue1", "glue0", "glue1"], 380);
  await turns(gp, ["dip0", "dip1"], 450);
  pose(X, gl, "potb"); pose(X, gp, "gluey");
  await wait(X, 300);
  // the piece goes from hand to hand over the girl's pot
  lay({ scissors: true });
  pose(X, gp, "take"); pose(X, da, "give");
  await wait(X, 1000);
  pose(X, gp, "piece"); pose(X, da, "gave");
  await wait(X, 600);
  pose(X, da, "gluey"); pose(X, gp, "lay");
  await wait(X, 900);
  lay({ paper: true }); pose(X, gp, "press");
  await wait(X, 1100);
  pose(X, gp, "gluey"); pose(X, gl, "potf");
  // and the mother takes the next sheet and the scissors from the stool
  pose(X, da, "fetch");
  await wait(X, 700);
  pose(X, da, "sheetr");
  await wait(X, 600);
  lay({ scissors: false });
  await turns(da, ["cut0", "cut1", "cut0", "cut1", "cut2"], 480);
}
const MAKE = { grandpa: 10, girl: 38, mother: 70 };
async function lighting(X) {
  const R = X.R, size = X.size, c = Math.round(R * 0.5), two = size !== "narrow", wide = size === "wide" || size === "edge";
  // two stars on short stands, unlit, each with its flap
  const stand = (x) => box(x - 2, FOOT - 22, 4, 22, "background:#8a6038") + box(x - 9, FOOT - 3, 18, 3, "background:#6e4a2c");
  const x1 = two ? (wide ? c - 34 : 68) : R - 62, x2 = wide ? c + 62 : R - 62;
  const s1 = loose(X, "red", x1, FOOT - 14, "unlit", "big", "star1"), s2 = two ? loose(X, "yellow", x2, FOOT - 14, "unlit", "big", "star2") : null;
  prop(X, stand(x1) + (two ? stand(x2) : ""), FOOT - 20);
  show(X, s1.el); if (s2) show(X, s2.el);
  const gp = fig(X, "grandpa", x1 - 50, FOOT, "taper0");
  const gl = fig(X, "girl", wide ? x1 - 98 : R - 20, MID + 4, "stand"), da = wide ? fig(X, "daughter", x2 + 46, MID, "stand") : null;
  reveal(X);
  breathing(X);
  const step = async (x, p) => { const from = gp.fx; pose(X, gp, p); await $(X.C.move(gp.el, [from, x].map((u) => X.C.at(gp, ax(X, u) - off(gp), ay(X, FOOT) + (GH - GY) * 2)), 500)); put(X, gp, x, FOOT); };
  await wait(X, 900);
  for (const [i, s] of [s1, s2].filter(Boolean).entries()) {
    const x = i ? x2 : x1;
    // the taper goes with him, from hand to hand
    if (i) { await walk(X, gp, x - 50, 1700, { step: "walkt0", end: "tapl" }); await wait(X, 250); pose(X, gp, "taperx"); await wait(X, 300); pose(X, gp, "taper0"); }
    looseState(s, "flap");
    await wait(X, 800);
    // the taper goes up through the flap to the candle
    await step(x - 42, "taper");
    await wait(X, 900);
    looseState(s, "burn");
    await wait(X, 900);
    // he closes the flap; the light comes slowly, from the middle outward
    pose(X, gp, "taperx");
    await wait(X, 300);
    await step(x - 30, "shutflap");
    await wait(X, 500);
    looseState(s, "core");
    await step(x - 50, "tapl");
    for (const st of ["half", "most", "lit"]) { await wait(X, 1000); looseState(s, st); }
    pose(X, gl, "up");
    await wait(X, 700);
  }
  // he puts the taper out with his hand and keeps it
  pose(X, gp, "tapv");
  await wait(X, 800);
  pose(X, gp, "snuff");
  await wait(X, 800);
  pose(X, gp, "snuffed");
  const at = actorAt(gp.el);
  if (at) puff(X.run, at.left + (CX - 8) * 2, at.top + (GY - 15) * 2 - 6, { n: 2, spread: 3, w: 4, h: 4, round: 3, colour: "#b9bec8", dx: 2, dy: -14, ms: 900 });
  await wait(X, two ? 1200 : 3000);
}
// the dancers: an old couple (slow), two friends (fast), a father with his
// daughter standing on his shoes; between the bands
function dancers(X, n) {
  const R = X.R, size = X.size, cold = X.w.cold;
  const pairs = [["oldman", "oldwoman", 1000], ["frienda", "friendb", 360]];
  // in the heat the water seller has the left end
  const at = sells(R, size, X.w) ? (size === "wide" ? [R * 0.4, R * 0.57, R * 0.72] : [R * 0.5, R * 0.8]) : size === "wide" ? [R * 0.34, R * 0.52, R * 0.68] : size === "mid" ? [R * 0.2, R * 0.5, R * 0.8] : [R * 0.5];
  const out = [];
  const count = size === "narrow" ? 1 : 2;
  for (let i = 0; i < count; i++) {
    const [l, r, ms] = pairs[i], x = Math.round(at[i]) - 10;
    const a = fig(X, l, x - 12, FOOT - i * 2, "pair0"), b = fig(X, r, x + 12, FOOT - i * 2, "pairb0");
    out.push({ a, b, x, ms: cold ? ms * 0.6 : ms, y: FOOT - i * 2 });
  }
  let dad = null;
  if (size === "wide") {
    const x = Math.round(at[2]);
    const d = fig(X, "dad", x, FOOT - 2, "pair0", FOOT - 2), t = fig(X, "tot", x, FOOT - 4, "stand", FOOT);
    t.el.dataset.al = "tot";
    dad = { d, t, x };
  }
  return { out, dad };
}
function dancing(X, D, on) {
  D.out.forEach((p) => (async () => {
    for (let n = 0; await tick(X, p.ms); n++) {
      if (!on()) continue;
      pose(X, p.a, n % 2 ? "pair1" : "pair0"); pose(X, p.b, n % 2 ? "pairb1" : "pairb0");
      // they change places every fourth step
      const swap = Math.floor(n / 4) % 2, step = [0, 5, 0, -5][n % 4];
      put(X, p.a, p.x + (swap ? 12 : -12) + step, p.y); put(X, p.b, p.x + (swap ? -12 : 12) + step, p.y);
    }
  })().catch(() => {}));
  if (D.dad) (async () => {
    for (let n = 0; await tick(X, 700); n++) {
      if (!on()) continue;
      const x = D.dad.x + [0, 5, 0, -5][n % 4];
      pose(X, D.dad.d, n % 2 ? "pair1" : "pair0"); put(X, D.dad.d, x, FOOT - 2); put(X, D.dad.t, x, FOOT - 5);
    }
  })().catch(() => {});
}
async function bandsScene(X) {
  const R = X.R, size = X.size;
  let B;
  if (size === "wide") B = [band(X, 0, 12, 24), band(X, 1, R - 112, 24)];
  else if (size === "mid") B = [band(X, 0, 18, 40, BACK, ["tuba", "trumpet", "drum"])];
  else if (size === "edge") B = [band(X, 0, 20, 28, FOOT, ["tuba", "trumpet", "drum"])];
  else B = [[player(X, "trumpet", Math.max(20, R * 0.2))]];
  // along the bottom of the screen they dance between the band and the tower
  const DX = size === "edge" ? Object.assign(Object.create(X), { size: "mid", R: R - 140, bx: X.bx + 90, w: { ...X.w, hot: false } }) : X, D = dancers(DX);
  hot(X, size === "edge" ? R - 96 : 0);
  reveal(X);
  breathing(X);
  let tune = [true, false];
  B.forEach((b, i) => playOn(X, b, () => tune[i]));
  dancing(DX, D, () => true);
  const lower = (i) => B[i] && B[i].forEach((a) => pose(X, a, i ? "lowl" : "lowr"));
  if (B[1]) lower(1);
  for (let k = 0; k < 3; k++) {
    await wait(X, 4200);
    const now = k % 2, next = 1 - now;
    if (!B[1]) { tune = [false]; lower(0); await wait(X, 900); tune = [true]; continue; }
    // the next band starts before this one has put its trumpets down
    B[next].forEach((a) => pose(X, a, next ? "lowl" : "lowr"));
    await wait(X, 500);
    tune = [true, true];
    await wait(X, 900);
    tune = next ? [false, true] : [true, false];
    lower(now);
  }
  await wait(X, 2000);
}
async function starsIn(X) {
  const R = X.R, size = X.size, edge = size === "edge";
  people(X, true);
  X.bands = bandsOf(X, "play0");
  // people stand closer until the stars come
  const own = X.crowd.filter((a) => !a.held && a.who !== "dad" && a !== X.neighbour), home = new Map(own.map((a) => [a, a.fx]));
  for (const a of own) put(X, a, a.fx + (a.fx < R / 2 ? 8 : -8));
  hot(X);
  fanning(X);
  reveal(X);
  breathing(X);
  let soft = true;
  X.bands.forEach((b) => playOn(X, b, () => soft, 1.8));
  await wait(X, 2200);
  const S = cast(X);
  // the glow comes first, above the heads, from the left-hand street
  const speed = 28, startOf = (side) => (side < 0 ? -6 : edge ? R + OUT : R - 22), gx = edge ? R + 2 : 6;
  const glow = prop(X, steadyGlowHtml(90, gx, MID - 80, { opacity: 0.8, bg: "radial-gradient(circle, rgba(224,56,47,.8) 0%, rgba(0,0,0,0) 68%)" }), 10, "later");
  glow.firstChild.dataset.al = "herald";
  show(X, glow, 1200);
  await wait(X, 1400);
  // then it goes along with the red star and into its own glow
  (async () => {
    if (edge) await wait(X, ((startOf(1) + POLE_DX - gx) / speed) * 1000);
    await X.C.move(glow, [{ opacity: 1, transform: "translateX(0px)" }, { opacity: 0, transform: `translateX(${(edge ? -1 : 1) * speed * 1.6}px)` }], 1600);
    glow.style.opacity = "0";
  })().catch(() => {});
  // each side's innermost place first, so that nobody walks past anybody
  const jobs = [];
  X.bearers = [];
  for (const side of [-1, 1]) for (const s of S.filter((q) => q.side === side).sort((p, q) => p.rank - q.rank)) {
    const from = startOf(side), i = S.indexOf(s);
    jobs.push((async () => {
      await wait(X, s.rank * (X.w.storm ? 1100 : 1350) + (edge ? (s.rank > 1 ? 1100 : 0) : side > 0 ? 300 : 0));
      const a = bearer(X, s.who, s.kind, s.tier, from, s.y, { near: false });
      a.slot = s; a.busy = true; X.bearers.push(a);
      const ms = Math.max(1200, (Math.abs(s.x - from) / speed) * 1000), h = X.w.wind ? helper(X, a, i, from) : null;
      await Promise.all([walk(X, a, s.x, ms, { in: true }), h && walk(X, h, s.x + HOLD_DX, ms, { in: true, end: "holdl" })]);
      if (X.w.wind && a.tier === "G" && !edge) { X.neighbour.z = FOOT + 1; await walk(X, X.neighbour, s.x + HOLD_DX, 900, { y: FOOT - 1, end: "holdg" }); }
      a.busy = false;
      if (X.w.fog && near(s)) { a.star.innerHTML = frameHtml(starArt(a.kind, a.size), 0, 0, 0); }
    })());
  }
  // on the bottom line the neighbour follows the girl
  if (edge) jobs.push((async () => {
    const girl = S.find((q) => q.who === "girl"), home = X.w.wind ? girl.x + HOLD_DX : layoutOf(R, size, X.w).home, from = startOf(1);
    await wait(X, girl.rank * (X.w.storm ? 1100 : 1350) + 1450);
    const n = (X.neighbour = neighbourAt(X, from));
    n.z = FOOT + 1;
    await walk(X, n, home, ((from - home) / speed) * 1000, { in: true, end: X.w.wind ? "holdg" : "up" });
    X.crowd.push(n);
    cheek(X, n);
  })());
  // the crowd opens lanes and tilts its faces up
  jobs.push((async () => {
    await wait(X, 2600);
    await Promise.all(X.crowd.map(async (a, i) => {
      await wait(X, i * 250);
      if (home.has(a)) await walk(X, a, home.get(a), 600, { end: "up" });
      else if (a.p === "stand") pose(X, a, "up");
      cheek(X, a);
    }));
  })());
  await $(Promise.all(jobs).then(() => true));
  sway(X, () => true);
  soft = false;
  // the band plays for them
  X.bands.forEach((b) => playOn(X, b, () => X.playing));
  X.playing = true;
  await wait(X, 1800);
  // the small daughter reaches up to the nearest star, far out of reach
  if (X.tot) for (let k = 0; k < 4; k++) { pose(X, X.tot, k % 2 ? "up" : "reachl"); await wait(X, k % 2 ? 400 : 1300); }
  else await wait(X, 2500);
  await wait(X, 1400);
  X.playing = false;
}
// everybody on the stage with the head back
const LOOK_UP = { holdl: "holdlup", holdg: "holdgup" };
// where the bottom line begins and ends: beyond the screen's right edge
const OUT = 44;
function lookUp(X) {
  for (const b of X.bands) for (const a of b) pose(X, a, "lowup");
  for (const a of X.bearers) { pose(X, a, "gaze"); a.busy = true; }
  X.still = true;
  for (const a of X.all) if (!a.out && !a.own && a.who && a.poses === POSE_NAMES) pose(X, a, LOOK_UP[a.p] || "up");
}
// where the blossom opens: over the roof, as large as the card behind the
// roof (or the open sky down to it) leaves; on a low card, whose edge the roof
// reaches, a smaller one beside the tower, where no star stands
function blossomAt(X, cx, top) {
  const cards = (DECOR.all && DECOR.all.length ? DECOR.all : DECOR.forDecor(X.run.owner)).map((c) => c.el.getBoundingClientRect()), vx = ax(X, cx), over = (q, x, r) => q.left < x + r && q.right > x - r;
  const roofY = ay(X, top + 4), bellY = ay(X, top + 2 + BELL_ROW * 2);
  const card = cards.find((q) => q.left <= vx && q.right >= vx && q.top <= bellY && q.bottom >= bellY);
  // the card's edge, or the foot of whatever lies over the roof
  const sky = Math.max(KEEP.y, ...cards.filter((q) => q !== card && q.top < roofY && over(q, vx, 40)).map((q) => q.bottom));
  const edge = (card && card.top < roofY ? card.top : sky) + 3, side = card ? Math.min(vx - card.left, card.right - vx) - 2 : 44;
  const r = Math.floor(Math.min(44, (ay(X, top + 13) - edge) / 2, side));
  if (r >= 15 && vx + r <= innerWidth) return { x: cx, y: top + 13 - r, r };
  // the free place nearest to the tower, clear of the stars (lifted too)
  const y0 = card ? Math.max(0, card.top + 3 - X.by) : top + 8, stars = X.bearers.map((a) => [a.fx + POLE_DX, a.fy - (64 - CARRY[a.tier]) * 2 - 3, a.size === "small" ? 20 : 27]);
  // whole on one card, or wholly in the open sky
  const whole = (x, y, q) => cards.every((c) => c.right <= x - q || c.left >= x + q || c.bottom <= y - q || c.top >= y + q || (c.left <= x - q && c.right >= x + q && c.top <= y - q && c.bottom >= y + q));
  for (const q of [22, 19, 16, 13]) for (let d = 24 + q; d < X.R; d += 2) for (const x of [cx - d, cx + d]) {
    const wing = !isTower(X.size) && Math.abs(x - cx) < 40 + q && y0 + 2 * q > top + 44; // the side towers
    if (x - q >= 2 && x + q <= X.R - 2 && !wing && whole(ax(X, x), ay(X, y0 + q), q) && stars.every(([u, v, w]) => Math.hypot(x - u, y0 + q - v) >= q + w)) return { x, y: y0 + q, r: q };
  }
  return { x: cx, y: y0 + 13, r: 13 };
}
async function theBell(X) {
  const R = X.R, size = X.size;
  X.playing = false;
  // everything stops
  for (const b of X.bands) for (const a of b) pose(X, a, "low");
  for (const a of X.bearers) { pose(X, a, "stand"); if (a.lit === "turn") state(X, a, "lit"); a.busy = true; }
  await wait(X, 1000);
  lookUp(X);
  // the church once more over the blossom behind it; the bell and its ringer
  const [cx, cy] = bellAt(R, size, X.w), sp = BELL().bell, top = churchTop(size);
  const front = prop(X, churchFront(R, size, X.w, 'data-al="front"') + bellHtml(R, size, X.w, 3, ""), 2, "later");
  front.style.opacity = "1";
  const bell = prop(X, bellHtml(R, size, X.w, 1, 'data-al="bell"'), 5, "bellbox");
  show(X, bell);
  await wait(X, 900);
  for (let k = 0; k < 3; k++) {
    for (const f of [0, 1, 2, 1]) { setFrame(bell.firstChild, sp, f); if (f !== 1) await wait(X, 300); else await wait(X, 180); }
    const d = 44, ring = prop(X, box(cx - d / 2, cy - d / 2, d, d, "box-sizing:border-box;border-radius:50%;border:3px solid transparent;border-left-color:#ffe6b0;border-right-color:#ffe6b0;filter:drop-shadow(0 0 1px #5a3c28)"), 400, "later");
    ring.dataset.al = "ring";
    const el = ring.firstChild;
    ring.style.opacity = "1";
    X.run.fx(el, [{ transform: "scale(.4)", opacity: 0.9 }, { transform: `scale(${Math.min(3.6, R / d)})`, opacity: 0 }], { duration: 2600, fill: "forwards" }).finished.then(() => ring.remove(), () => ring.remove());
    await wait(X, 1500);
  }
  // one soft pale blossom above the towers, behind the roof and the cross;
  // none in a storm
  if (!X.w.storm) {
    const { x, y, r } = blossomAt(X, cx, top);
    const b = prop(X, box(x - r, y - r, 2 * r, 2 * r, `border-radius:50%;background:${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `radial-gradient(circle at ${Math.round(50 + 27 * Math.cos((i * Math.PI) / 4))}% ${Math.round(50 + 27 * Math.sin((i * Math.PI) / 4))}%,rgba(255,236,214,.95) 0%,rgba(244,180,212,.65) 9%,rgba(250,205,225,0) 16%)`).join(",")},radial-gradient(circle,rgba(255,251,235,1) 0%,rgba(255,226,196,.85) 20%,rgba(244,186,214,.5) 40%,rgba(250,210,225,0) 60%)`, 'data-al="blossom"'), 1, "later");
    b.style.opacity = "1";
    const el = b.firstChild;
    el.style.opacity = "0";
    await $(X.C.move(el, [{ transform: "scale(.25)", opacity: 0 }, { transform: "scale(1)", opacity: 0.9 }], 3000));
    el.style.opacity = "0.9";
    X.C.move(el, [{ opacity: 0.9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.02)" }], 4000).catch(() => {});
    el.style.opacity = "0";
  }
  await wait(X, X.w.storm ? 1500 : 800);
  // the stars a hand higher, all together
  for (const a of X.bearers) pose(X, a, "up");
  await wait(X, 3600);
  setFrame(bell.firstChild, sp, 1);
  // and everybody looks about again
  X.still = false;
  for (const a of X.all) if (!a.out && !a.own && a.who && a.poses === POSE_NAMES) pose(X, a, { holdlup: "holdl", holdgup: "holdg" }[a.p] || "stand");
}
async function afterBell(X) {
  X.playing = true;
  for (const b of X.bands) playOn(X, b, () => X.playing, 1.7);
  for (const a of X.bearers) { a.busy = false; pose(X, a, "stand"); }
  for (const el of X.clip.querySelectorAll('[data-al="cheek"]')) el.remove();
  // people lean on each other
  X.crowd.forEach((a, i) => { if (!a.out && a !== X.neighbour) pose(X, a, i % 2 ? "leanl" : "lean"); });
  await wait(X, 2500);
  // the girl's star dips as she yawns; the neighbour puts a hand on the pole
  const girl = X.bearers.find((a) => a.who === "girl"), n = X.neighbour;
  girl.busy = true;
  // she is on her way already as the star begins to sink
  n.z = FOOT + 1;
  const comes = walk(X, n, girl.fx + HOLD_DX, 1100, { y: FOOT - 1, end: "holdtip" });
  await wait(X, 600);
  pose(X, girl, "yawn");
  await comes;
  await wait(X, 2600);
  // the two right the pole together
  pose(X, girl, "stand"); pose(X, n, "holdh");
  await wait(X, 2400);
  pose(X, n, X.w.wind ? "holdg" : "stand");
  await wait(X, 1800);
  X.playing = false;
}
async function daybreak(X) {
  const R = X.R;
  // everybody faces the church, singing; seen from behind
  const singers = [...X.crowd, ...(X.tot ? [X.tot] : []), ...X.bands.flat()];
  for (const a of singers) { a.poses === PLAY_POSES ? pose(X, a, "back") : pose(X, a, "backsing"); }
  for (const el of X.clip.querySelectorAll('[data-al="sheen"], [data-al="cheek"]')) el.remove();
  for (let i = 0; i < 6; i++) {
    const a = singers[(i * 3) % singers.length];
    if (a) note(X, a.fx + 8, a.fy - 46, i % 2);
    else note(X, R * (0.2 + 0.12 * i), BACK - 46, i % 2);
    await wait(X, 450);
  }
  // one by one: lower, open the flap, blow the candle out
  const list = [...X.bearers].sort((a, b) => a.fx - b.fx), edge = X.size === "edge";
  for (const a of list) a.home = !edge && a.fx < X.R / 2 ? -1 : 1;
  // every second star, as they will lie one beside the other, on a steeper pole
  [...list].sort((a, b) => a.fx - a.home * 38 - (b.fx - b.home * 38)).forEach((a, i) => { a.high = i % 2 ? "h" : ""; });
  const jobs = list.map(async (a, i) => {
    await wait(X, i * (5200 / Math.max(1, list.length)));
    a.busy = true;
    if (a.helper) pose(X, a.helper, "stand");
    pose(X, a, "blow");
    await wait(X, 500);
    state(X, a, "blow");
    await wait(X, 900);
    const p = actorAt(a.el);
    if (p) { const z = SIZE[PEOPLE[a.who].s]; puff(X.run, p.left + (CX + 4) * 2, p.top + (GY - z.leg - z.body - 4) * 2, { n: 3, spread: 4, w: 5, h: 4, round: 3, colour: "#e4e8ee", dx: 7, dy: -18, ms: 700 }); }
    await wait(X, 300);
    state(X, a, "flap");
    const s = actorAt(a.el), [sx, sy] = starSpot(a.tier, "blow");
    if (s) puff(X.run, s.left + (sx + 1) * 2, s.top + sy * 2 - 8, { n: 3, spread: 4, w: 9, h: 9, round: 5, colour: "#b9bec8", dx: 3, dy: -18, ms: 1400, gap: 250 });
    await wait(X, 900);
    state(X, a, "unlit");
    await wait(X, 300);
    // the pole on the shoulder, the star behind
    pose(X, a, (a.home < 0 ? "overl0" : "overr0") + a.high);
  });
  await $(Promise.all(jobs).then(() => true));
  await wait(X, 700);
  // home, the stars over their shoulders
  const gone = (a) => (a.home > 0 ? R - a.fx : a.fx), out = list.sort((a, b) => gone(a) - gone(b)), line = edge ? out.flatMap((a) => [a.who === "girl" ? X.neighbour : a.helper, a].filter(Boolean)) : out;
  await $(Promise.all(line.map(async (a, i) => {
    await wait(X, i * 420);
    if (!a.star) { pose(X, a, "right"); await walk(X, a, R + OUT + 30, ((R + OUT + 30 - a.fx) / 34) * 1000, { out: true }); return; }
    const to = a.home < 0 ? -14 : edge ? R + OUT + 30 : R - 8;
    const from = a.fx, y = a.fy;
    a.p = (a.home < 0 ? "overl0" : "overr0") + a.high;
    a.walking = true;
    X.C.cycle(a, a.poses.indexOf(a.p), 2, 500, 1);
    const pos = (u) => [ax(X, u) - off(a), ay(X, y) + (GH - GY) * 2];
    (async () => { const ms = (Math.abs(to - from) / 34) * 1000; if (await X.C.wait(Math.max(0, ms - 600))) await fade(X, a.el, 1, 0, 600); })().catch(() => {});
    if (!(await X.C.move(a.el, [X.C.at(a, ...pos(from)), X.C.at(a, ...pos(to))], (Math.abs(to - from) / 34) * 1000))) throw STOP;
    a.out = true; a.el.style.opacity = "0";
  })).then(() => true));
  await wait(X, 600);
}
async function asleepScene(X) {
  const R = X.R, x = doorAt(R, X.size) - 2, run = X.run;
  const s = loose(X, "red", x + 25, FOOT - 2, "unlit", "big", "doorstar");
  show(X, s.el);
  // it moves in the air, slowly, its foot on the ground
  s.el.style.transformOrigin = "50% 100%";
  s.el.style.transform = "rotate(3deg)";
  run.fx(s.el, [{ transform: "rotate(2deg)" }, { transform: "rotate(9deg)" }], { duration: 2600, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
  const cx = x + 88;
  // the chair
  prop(X, box(cx - 17, FOOT - 46, 5, 46, "background:#8a6038;border:1px solid #4a2c22") + box(cx - 17, FOOT - 44, 16, 4, "background:#8a6038") + box(cx - 17, FOOT - 16, 30, 4, "background:#8a6038;border:1px solid #4a2c22") + box(cx + 8, FOOT - 12, 4, 12, "background:#8a6038"), FOOT - 6, "chair");
  const gp = fig(X, "grandpa", cx, FOOT, "nap", FOOT + 1);
  let bx = 0, tuba = null;
  if (X.size !== "narrow") {
    bx = Math.round(R * (X.size === "wide" ? 0.7 : 0.78));
    prop(X, box(bx - 24, FOOT - 14, 48, 4, "background:#8a6038") + box(bx - 20, FOOT - 10, 4, 10, "background:#6e4a2c") + box(bx + 16, FOOT - 10, 4, 10, "background:#6e4a2c"), FOOT - 2, "bench");
    // a tuba, alone, on the bench
    tuba = prop(X, img(TUBA().tuba, 0, bx - 12, FOOT - 14 - 36 + 1), FOOT, "tuba");
  }
  reveal(X);
  breathing(X);
  // he nods off, his head sinks, he wakes, hitches his hat and nods off again
  (async () => {
    for (;;) for (const [p, ms] of [["nap", 1400], ["nap2", 1100], ["nap3", 900], ["nap2", 700], ["nap3", 900], ["awake", 900], ["hitch0", 350], ["hitch1", 350], ["hitch0", 350], ["hitch1", 350], ["awake", 700]]) { pose(X, gp, p); if (!(await tick(X, ms))) return; }
  })().catch(() => {});
  await wait(X, 3600);
  if (tuba) {
    // its player comes, takes it up and carries it home
    const at = bx - 10, y = FOOT - 4, m = fig(X, "bm0", R - 4, y, "stand", FOOT - 3);
    await walk(X, m, at, ((R - 4 - at) / 42) * 1000, { in: true });
    pose(X, m, "blow");
    await wait(X, 700);
    const p = player(X, "tuba", at, y, "low");
    p.z = FOOT + 1; put(X, p, at, y);
    p.el.style.opacity = "1"; p.shown = true;
    m.out = true; m.el.style.opacity = "0"; tuba.style.opacity = "0"; tuba.dataset.al = "taken";
    await wait(X, 800);
    await walk(X, p, R - 2, ((R - 2 - at) / 36) * 1000, { out: true, end: "low" });
  }
  // the girl looks into the star
  const gl = fig(X, "girl", -12, FOOT, "stand"), to = Math.max(6, x - 12);
  await walk(X, gl, to, Math.max(900, ((to + 12) / 36) * 1000), { in: true });
  pose(X, gl, "peek");
  await wait(X, 600);
  looseState(s, "flap");
  await wait(X, 2800);
  looseState(s, "unlit");
  pose(X, gl, "stand");
  await wait(X, 700);
  await walk(X, gl, -12, Math.max(900, ((to + 12) / 36) * 1000), { out: true });
  await wait(X, 600);
}
async function squareEvening(X) {
  const R = X.R, house = houseAt(R, X.size), right = X.size === "narrow", speed = 44;
  // the girl is always on the side of the star, nobody between
  const stop = right ? house - 44 : house + 46, gx = stop, mxx = right ? stop - 26 : stop + 26;
  const mx = fig(X, "mother", right ? -34 : -8, FOOT, "stand", undefined, X.w.rain ? "umb" : X.w.wear), gl = fig(X, "girl", right ? -8 : -34, FOOT, "stand");
  umbrellas(X, mx);
  for (const a of [mx, gl]) a.shown = true;
  reveal(X);
  breathing(X);
  const go = (a, x, o) => walk(X, a, x, (Math.abs(x - a.fx) / speed) * 1000, o);
  await Promise.all([go(mx, mxx, { in: true }), go(gl, gx, { in: true })]);
  pose(X, gl, right ? "point" : "pointl");
  pose(X, mx, "up");
  await wait(X, 2000);
  pose(X, gl, right ? "pointyawn" : "pointlyawn");
  await wait(X, 1600);
  pose(X, gl, "stand"); pose(X, mx, "stand");
  await wait(X, 400);
  const end = X.size === "edge" ? R + OUT : R - 4;
  await Promise.all([go(mx, right ? end - 26 : end, { out: true }), go(gl, right ? end : end - 26, { out: true })]);
}
const SCENES = { "square-asleep": asleepSquare, making, bands: bandsScene, lighting, "stars-in": starsIn, "the-bell": theBell, "after-bell": afterBell, daybreak, asleep: asleepScene, "square-evening": squareEvening };
const KIND = { making: "yard", lighting: "yard", asleep: "doorway" };

// ---- one sequence
async function play(run, ctx) {
  const D = diaryOf(run, "alDate");
  if (!(await run.settle(1500))) return;
  const P = planOf(ctx, D.st), w = weatherOf(ctx);
  const mark = (n) => diaryMark(D, "n", { ...(D.st.n || {}), [P.key]: n });
  mark(P.n + 1);
  const cards = stageCards(run), main = cards[0] || null;
  const R = main ? Math.floor(main.width - 6) : Math.round(Math.min(innerWidth - 8, 520));
  const size = sizeOf(R, !main);
  const data = { R: Math.min(R, 700), w, size, kind: main ? KIND[P.scene] || "square" : "bottom", pale: P.scene === "daybreak", balcony: P.scene === "square-evening", tower: !KIND[P.scene], door: KIND[P.scene] === "doorway", yard: KIND[P.scene] === "yard" };
  const X = { run, ctx, w, R: data.R, size, all: [], extra: [], loose: [], bands: [], crowd: [], bearers: [], clip: null, playing: false };
  let deco = null, ground = null;
  try {
    if (main) deco = stage(run, main, data);
    else {
      ground = document.createElement("div");
      ground.dataset.al = "ground";
      ground.style.cssText = `position:absolute;left:${Math.round((innerWidth - X.R) / 2)}px;top:${innerHeight - STAGE_H}px;width:${X.R}px;height:${STAGE_H}px`;
      ground.innerHTML = stageHtml(data);
      run.stage.appendChild(ground);
      run.move(ground, [{ opacity: 0 }, { opacity: 1 }], 600).catch(() => {});
    }
    await run.sleep(800);
    const b = deco ? firstBox(deco) : null;
    if (deco && !b) return;
    X.bx = b ? b.x : Math.round((innerWidth - X.R) / 2);
    X.by = b ? b.y : innerHeight - STAGE_H;
    if (!(await run.settle(8000))) return;
    X.clip = document.createElement("div");
    X.clip.dataset.al = "stage";
    // nothing is cut above the stage; the sides are the card's ends
    X.clip.style.cssText = `position:absolute;left:0;top:0;width:${innerWidth}px;height:${innerHeight}px;clip-path:inset(-300px ${main ? Math.max(0, innerWidth - X.bx - X.R - 8) : 0}px -300px ${main ? Math.max(0, X.bx - 8) : 0}px)`;
    X.air = document.createElement("div");
    X.air.dataset.al = "air";
    X.air.style.cssText = "position:absolute;left:0;top:0;width:0;height:0;z-index:450";
    X.clip.appendChild(X.air);
    run.stage.appendChild(X.clip);
    const leg = main ? { c: main, x0: main.l, x1: main.r, y: main.top } : null;
    await castPass(run, { legs: leg ? [leg] : null }, async (C) => {
      X.C = C;
      const storm = () => {
        if (!w.storm || size !== "wide" || P.scene === "asleep" || KIND[P.scene]) return;
        const { arcs } = layoutOf(X.R, size, w), front = (P) => (P.length > 1 ? arcadeHtml(P[0], P[P.length - 1], FOOT - 130, 'data-al="stormarcade"', true, P) : "");
        prop(X, front(arcs.left) + front(arcs.right), 300, "arcades");
      };
      storm();
      if (P.scene === "stars-in") {
        await starsIn(X);
        mark(P.n + 2);
        await theBell(X);
        mark(P.n + 3);
        await afterBell(X);
      } else if (["the-bell", "after-bell", "daybreak"].includes(P.scene)) {
        gathered(X);
        await wait(X, 900);
        if (P.scene === "the-bell") { await theBell(X); mark(P.n + 2); await afterBell(X); }
        else if (P.scene === "after-bell") { sway(X, () => true); await afterBell(X); }
        else await daybreak(X);
      } else await SCENES[P.scene](X);
      X.over = true;
      await vanish(X);
    });
  } catch (e) { if (e !== STOP) throw e; } finally {
    X.over = true;
    if (X.clip) X.clip.remove();
    if (ground) { run.move(ground, [{ opacity: 1 }, { opacity: 0 }], 500).then(() => ground.remove(), () => ground.remove()); }
  }
  await run.sleep(900);
}

defineSeason({
  id: "alborada-mx",
  name: "La Alborada",
  since: "0.3.7",
  cultures: ["mexico"],
  region: "Guanajuato",
  date: DATE.weekdayOnOrAfter(9, 28, 6),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the square", id: "al-square", min: 1 },
  },
  internals: { ART, AL_PAL, PEOPLE, POSE_NAMES, CARRY_POSES, PLAY_POSES, STAR_KINDS, POINTS, STAR_STATES, starRows, person, carrier, starSpot, churchRows, sceneOf, planOf, weatherOf, SCENES, slots, cast, sizeOf, bellAt, kindsOf, coverRows, MAKE, SELL, SELLING, sells, HOLD_DX, FIG_POSES, blanketOf, playing, layoutOf, churchTop, houseAt, CH_HALF, CX, GW, CARRY, STAGE_H, FOOT, MID, BACK, PAVE },
});
