// knutmasso-se: Knutmasso, 13 January (by day a mask is built in secret and hidden when a fur hat passes the window; at dusk four huge home-made heads walk along a card with a cart and are guessed at; every third sequence of the night one of them is given a rosette)
//
// The masked carnival of St Knut's day in Gimo and other old ironworks towns
// of Uppland. Every mask is the show's own invention (a hare, an owl, a
// troll, a face of bound straw): no real person, film figure or brand, no
// darkened face, and nobody is ever unmasked or seen putting a mask on. No
// umbrellas: the heads are their own roofs. With a card of 340 px the four
// walk in file with the cart behind the last; on a narrower card the hare
// and the owl with the cart; with no card of 200 px three heads walk along
// the bottom of the screen. The onlookers go home ahead of the parade, so
// that nobody is walked through.

// ---- art
const KM_PAL = {
  ...PAL,
  H: "#a08a76", h: "#7f6a59", I: "#d9a19a", J: "#cbbba2", // the hare: fur, shade, inner ear, a paper patch
  O: "#80532f", Q: "#5b3720", F: "#c08a52", f: "#a4512f", q: "#d8c39a", // the owl, its cape
  T: "#93a67c", t: "#66784f", M: "#4c8a35", C: "#7d4b52", c: "#d3a63e", // the troll, moss, coat, patches
  S: "#e6bf5c", Z: "#b08a34", B: "#a78a66", x: "#836a4c", // straw and sacking
  1: "#eea63a", 2: "#4a8fd0", 3: "#d8506a", 4: "#f4ead0", 5: "#b3352f", 6: "#7a5a36", z: "#c3cad5", j: "#d6aa48", 7: "#cfe0f2", 8: "#9a9aa4", 9: "#55514c",
  A: "#465273", D: "#2e3550", E: "#8a3d52", G: "#2f6d5c", K: "#b9602e", L: "#3a3c48", N: "#e9e4da", P: "#c9a227", R: "#8c7a1e", U: "#3f78a8", V: "#e8ecf2", W: "#6b5140", X: "#8c6c50", Y: "#f6e27a",
};
// the masks a shade darker in the wet: everything but eyes, teeth and buttons
const WET_PAL = Object.fromEntries(Object.entries(KM_PAL).map(([k, v]) => [k, "ynksd".includes(k) || !/^#[0-9a-f]{6}$/i.test(v) ? v : "#" + [1, 3, 5].map((i) => Math.round(parseInt(v.slice(i, i + 2), 16) * ("SZj1".includes(k) ? 0.9 : 0.74)).toString(16).padStart(2, "0")).join("")]));

const MW = 28, MH = 36, CX = 13;
const span = (g, cx, y, w, ch) => hl(g, cx - (w >> 1) + 1, cx - (w >> 1) + w, y, ch);
const disc = (g, x, y, w, h, ch) => { for (let j = 0; j < h; j++) { const edge = w > 2 && h > 2 && (j === 0 || j === h - 1) ? 1 : 0; hl(g, x + edge, x + w - 1 - edge, y + j, ch); } };
const WIDE = {
  hare: [8, 12, 14, 16, 18, 18, 18, 18, 18, 18, 18, 16, 16],
  owl: [12, 16, 18, 20, 22, 22, 22, 22, 22, 20, 20, 18, 16],
  troll: [8, 12, 14, 16, 18, 18, 18, 18, 18, 16, 16, 16, 14, 12, 8],
  straw: [8, 12, 14, 16, 16, 18, 18, 18, 18, 18, 16, 16, 14, 10, 8],
};
// One long ear: (x, y) its foot; lean px at the tip.
const earOn = (g, x, y, lean, wind, len = 9) => {
  for (let i = 0; i < len; i++) {
    const dx = Math.round(((lean + (wind ? -5 : 0)) * i * i) / 64), w = i > len - 2 ? 2 : 4, x0 = x + dx + (i > len - 2 ? 1 : 0);
    hl(g, x0, x0 + w - 1, y - i, "H");
    if (i > 1 && i < len - 2) hl(g, x0 + 1, x0 + 2, y - i, "I");
  }
};
// A mask's head, 15 rows from `top`, centred at cx. o: turn (-1 back, 0, 1 front), wind, ears (0..2, the hare), whisk, flop (ears out), nose.
function headOn(g, kind, cx, top, o = {}) {
  const [P, H] = pen(g), t = o.turn || 0, fx = cx + t * 4 + 1, W = WIDE[kind];
  if (kind === "hare") {
    const n = o.ears == null ? 2 : o.ears, l = o.flop ? 9 : 0;
    if (n > 0) earOn(g, cx - 5 + t, top + 1, -1 - l, o.wind, o.len);
    if (n > 1) earOn(g, cx + 3 + t, top + 1, 1 + l, o.wind, o.len);
  }
  if (kind === "troll") for (const s of [-1, 1]) { const x = s < 0 ? cx - 12 : cx + 9; disc(g, x, top + 3, 5, 7, "T"); disc(g, x + 1 + (s < 0 ? 0 : 1), top + 5, 2, 3, "t"); }
  W.forEach((w, i) => span(g, cx, top + i, w, { hare: "H", owl: "O", troll: "T", straw: "S" }[kind]));
  if (kind === "hare") {
    disc(g, fx - 5, top + 7, 11, 5, "J"); // the muzzle of glued paper
    for (const x of [fx - 6, fx + 4]) { disc(g, x, top + 3, 3, 4, "k"); P(x + 1 + (o.look || 0), top + 4, "n"); }
    hl(g, fx - 1, fx + 1, top + 6, "I"); P(fx, top + 7, "h");
    hl(g, fx - 4, fx + 4, top + 8, "h");
    for (let y = 9; y <= 11; y++) { hl(g, fx - 2, fx - 1, top + y, "n"); hl(g, fx + 1, fx + 2, top + y, "n"); }
    for (let y = 1; y < 12; y += 2) { P(cx - 6 + t, top + y, "4"); P(cx - 6 + t, top + y + 1, "h"); } // long seams
    for (let y = 2; y < 11; y += 2) P(cx + 7 + t, top + y, "4");
    disc(g, cx + 2 - t * 2, top + 1, 4, 3, "J"); // a patch
    for (let x = cx - 7; x <= cx + 8; x++) P(x, top + 12, x % 3 ? "J" : "6"); // the paper edge of the mask
  } else if (kind === "owl") {
    for (const x of [fx - 9, fx + 1]) { disc(g, x, top + 2, 8, 8, "q"); disc(g, x + 1, top + 3, 6, 6, "y"); disc(g, x + 3, top + 4, 3, 4, "k"); P(x + 3, top + 4, "n"); }
    for (let i = 0; i < 4; i++) hl(g, fx - 2 + (i > 1 ? 1 : 0) + t * 2, fx + 1 - (i > 1 ? 1 : 0) + t * 2, top + 8 + i, "1");
    for (let y = 1; y < 12; y += 2) { P(cx - 9 + t * 2, top + y, "4"); P(cx + 10 + t, top + y, "4"); } // long seams
    for (let x = cx - 7; x <= cx + 8; x++) P(x, top + 12, x % 3 ? "q" : "6"); // the paper edge of the mask
  } else if (kind === "troll") {
    for (const x of [fx - 6, fx + 3]) { disc(g, x, top + 4, 4, 4, "n"); disc(g, x + 1 + t, top + 5, 2, 2, "k"); }
    hl(g, fx - 6, fx - 6, top + 9, "k"); hl(g, fx - 5, fx + 5, top + 11, "k"); P(fx + 6, top + 10, "k"); P(fx - 5, top + 10, "k"); // a wide shut smile
    disc(g, cx - 7 - t, top + 1, 4, 3, "t"); for (let x = cx - 2; x < cx + 8; x += 2) P(x + t, top + 13, "t");
    const w = o.wind ? -4 : 0;
    for (const [dx, h] of [[-3, 3], [-1, 5], [1, 4], [3, 3]]) for (let i = 0; i < h; i++) hl(g, cx + dx + Math.round((w * i) / 4), cx + dx + 1 + Math.round((w * i) / 4), top - i, "M");
    troNose(g, fx, top, o.nose || 0);
  } else {
    for (const s of [-1, 1]) for (let i = 1; i < 14; i += 3) { const x = s < 0 ? cx - (W[i] >> 1) + 1 : cx - (W[i] >> 1) + W[i]; hl(g, Math.min(x, x + s * 2), Math.max(x, x + s * 2), top + i, "S"); P(x + s * 2, top + i + 1, "Z"); }
    const w = o.wind ? -5 : 0;
    for (let i = 1; i < W.length - 1; i++) for (let x = cx - (W[i] >> 1) + 2; x < cx - (W[i] >> 1) + W[i]; x++) if (!((x + i) & 3) || !((x - i) & 3)) P(x, top + i, "j"); // plaited
    for (const [dx, h] of [[-4, 4], [-2, 6], [0, 5], [2, 6], [4, 4]]) for (let i = 0; i < h; i++) P(cx + dx + Math.round((dx * i) / 8) + Math.round((w * i) / 6), top - i, i % 2 ? "Z" : "S");
    hl(g, cx - 6, cx + 6, top + 1, "6"); hl(g, cx - 6, cx + 6, top + 13, "6");
    for (const x of [fx - 6, fx + 3]) { disc(g, x, top + 4, 4, 4, "2"); P(x + 1, top + 5, "n"); } // two round button eyes
    for (const [x, y] of [[-4, 9], [-3, 10], [-2, 11], [-1, 11], [0, 11], [1, 11], [2, 11], [3, 10], [4, 9]]) P(fx + x, top + y, "6"); // a soft closed smile
    for (const x of [fx - 7, fx + 6]) hl(g, x, x + 1, top + 9, "3");
  }
}
// The troll's long soft nose. n: 0 hanging, 1 swung, 2 caught (long, out and down), 3 lifted.
function troNose(g, fx, top, n) {
  const path = [
    [[1, 8], [2, 9], [3, 10], [4, 11], [4, 12], [4, 13]],
    [[1, 8], [3, 8], [5, 8], [7, 7], [9, 6], [11, 5], [12, 4]],
    [[1, 8], [3, 9], [5, 11], [7, 12], [9, 14], [11, 15], [13, 15]],
    [[1, 8], [3, 6], [5, 4], [7, 3], [9, 3], [11, 3], [12, 4]],
  ][n];
  for (const [x, y] of path) disc(g, fx + x - 1, top + y - 1, 4, 4, "t");
  for (const [x, y] of path) hl(g, fx + x - 1, fx + x, top + y, "T");
}
const hands = { hare: "5", owl: "s", troll: "U", straw: "4" };
const arm = (g, x0, y0, x1, y1, sleeve, hand) => {
  line(g, x0, y0, x1, y1, sleeve); line(g, x0, y0 + 1, x1, y1 + 1, sleeve);
  disc(g, x1 - 1, y1 - 1, 3, 3, hand);
};
// One masker's frame. Frames: 0-7 walk, 8 stand, 9 head turned back, 10 head turned front, 11 shrug,
// 12 13 wave, 14 15 clap, 16 kneel, 17 18 fanning, 19 nose caught, 20 nose lifted.
// o: hold (a storm: hands on the head), wind, sheet (the owl's oilcloth), hot.
const POSES = 21;
function maskerFrame(kind, f, o = {}) {
  const g = grid(MW, MH), [P, H, V] = pen(g), walk = f < 8, step = walk ? f % 4 : -1, kneel = f === 16, dy = kneel ? 6 : 0;
  const stiff = kind === "straw", bobUp = walk && !stiff && (step === 1 || step === 3) ? 1 : 0;
  const top = 8 + dy - bobUp + (f === 11 ? 1 : 0);
  let turn = f === 9 ? -1 : f === 10 ? 1 : 0;
  if (walk && kind === "owl") turn = [0, -1, -1, -1, 0, 1, 1, 1][f];
  const suit = { hare: "H", owl: "Q", troll: "C", straw: "B" }[kind], hand = hands[kind];
  // legs and feet
  const off = step === 0 ? (stiff ? 2 : 3) : step === 2 ? (stiff ? -2 : -3) : 0;
  if (kneel) { for (const y of [34, 35]) H(6, 20, y, suit); H(15, 20, 35, hand); H(6, 9, 35, hand); }
  else for (const [x, s] of [[8, -1], [15, 1]]) {
    for (let y = 31; y < 36; y++) { const d = Math.round((off * s * (y - 30)) / 5); H(x + d, x + d + 2, y, kind === "troll" ? "L" : suit); }
    const d = off * s;
    const boot = kind === "owl" ? "9" : hand;
    H(x + d, x + d + 3, 35, boot); H(x + d, x + d + 3, 34, boot);
  }
  // body
  const by = 22 + dy;
  const masked = kind === "hare" || kind === "owl"; // room for a neck under the mask
  [10, 12, 12, 14, 14, 14, 14, 14, 14, 12].slice(0, kneel ? 7 : 10).forEach((w, i) => { if (i || !masked) span(g, CX, by + i, w, suit); });
  if (kind === "troll") {
    if (o.hot) { for (let y = 0; y < 8; y++) span(g, CX, by + y, 10 + (y > 2 ? 2 : 0), "q"); }
    else { disc(g, CX - 4, by + 2, 4, 3, "c"); disc(g, CX + 2, by + 5, 4, 3, "U"); V(CX + 1, by + 1, by + 8, "a"); }
  }
  if (kind === "straw") { H(CX - 6, CX + 7, by + 5, "6"); for (let x = CX - 4; x <= CX + 4; x += 4) { P(x, by + 2, "x"); P(x + 1, by + 7, "x"); } }
  if (kind === "hare") disc(g, CX - 2, by + 2, 7, 6, "J");
  if (kind === "owl" && !o.hot) for (let r = 0; r < 4; r++) { // the cape of cloth feathers
    const w = 14 + r * 2, y = by + 1 + r * 2, x0 = CX - (w >> 1) + 1;
    for (let x = 0; x < w; x++) { const c = ["F", "f", "q"][(Math.floor((x + r) / 2)) % 3]; P(x0 + x - (o.wind ? 1 : 0), y, c); if (x % 4 !== 3) P(x0 + x - (o.wind ? 1 : 0), y + 1, c); if (x % 4 === 1) P(x0 + x - (o.wind ? 1 : 0), y + 2, c); }
  }
  // the head
  if (!(kind === "owl" && o.sheet)) headOn(g, kind, CX + turn * 2 + (f === 11 ? -1 : 0), top, { turn, wind: o.wind, flop: f === 11, nose: f === 19 ? 2 : f === 20 ? 3 : walk && (step === 1 || step === 2) ? 1 : 0 });
  else { // a sheet of oilcloth over the owl, plain yellow with a few folds, two holes for its eyes
    const cx = CX + turn * 2, W = [12, 16, 20, 22, 22, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 26, 26, 26, 26, 24];
    W.forEach((w, i) => { const x0 = cx - (w >> 1) + 1; for (let x = 0; x < w; x++) P(x0 + x, top + i - 1, i > 10 && (x0 + x - cx + 24) % 7 === (i > 15 ? 3 : 4) ? "Z" : "1"); });
    H(cx - 12, cx + 13, top + 17, "Z"); // its hem
    const fx = cx + turn * 4 + 1;
    for (const x of [fx - 8, fx + 1]) { disc(g, x, top + 3, 8, 8, "k"); disc(g, x + 1, top + 4, 6, 6, "y"); disc(g, x + 3, top + 5, 3, 4, "k"); P(x + 3, top + 5, "n"); }
  }
  if (masked && !(kind === "owl" && o.sheet)) { // the person under the mask: a neck, a scarf, buttons
    for (const y of [top + 13, top + 14]) { H(CX - 2, CX + 3, y, "s"); P(CX - 3, y, "a"); }
    const sc = kind === "hare" ? "2" : "G", sd = kind === "hare" ? "U" : "e";
    H(CX - 5, CX + 6, by + 1, sc); H(CX - 4, CX + 5, by + 2, sd);
    for (let y = 3; y < 7; y++) H(CX + 2, CX + 4, by + y, y % 2 ? sc : sd);
    for (const y of [4, 6]) if (!kneel || y < 6) P(CX - 1, by + y, "4");
  }
  // the arms: rear (art left) and front
  const sy = by + 2, rx = CX - 5, frx = CX + 6, sleeve = kind === "troll" && o.hot ? "q" : kind === "owl" ? "O" : suit;
  const sw = walk && !stiff ? [2, 0, -2, 0][step] : 0;
  let rear = [rx - 2 + sw, sy + 6], front = [frx + 2 - sw, sy + 6];
  const up = o.hold && f !== 16;
  if (f === 11) { rear = [1, sy - 1]; front = [26, sy - 1]; }
  if (f === 12 || f === 13) front = f === 12 ? [26, sy - 8] : [23, sy - 10];
  if (f === 14 || f === 15) { rear = f === 14 ? [CX + 3, sy + 1] : [1, sy - 3]; front = f === 14 ? [CX + 6, sy + 1] : [26, sy - 3]; }
  const fan = f === 17 || f === 18;
  if (fan) front = kind === "owl" ? [26, top + (f === 17 ? 6 : 10)] : f === 17 ? [CX + 9, top + 5] : [CX + 4, top + 10]; // the cape held out, or a mitten waved before the mask
  if (f === 20) { rear = [CX + 9, top + 6]; front = [CX + 13, top + 6]; }
  if (kind === "straw" && f !== 14 && f !== 15) rear = [2, 29 + dy]; // the hand on the cart's handle
  const raised = (s) => { // elbow out, the mitten flat against the head's side
    const sx = s < 0 ? rx : frx, ex = s < 0 ? 1 : 26, hx = s < 0 ? 2 : 24;
    for (const d of [0, 1, 2]) { line(g, sx, sy + d, ex, sy - 2 + d, d === 1 ? sleeve : "k"); line(g, ex, sy - 2 + d, hx + 1, top + 10 + d, d === 1 ? sleeve : "k"); }
    disc(g, hx - 1, top + 5, 5, 6, "k"); disc(g, hx, top + 6, 3, 4, hand);
  };
  const waving = f === 12 || f === 13;
  if (up && f !== 14 && f !== 15) { if (kind !== "straw") raised(-1); else arm(g, rx, sy, rear[0], rear[1], sleeve, hand); if (!waving) raised(1); else arm(g, frx, sy, front[0], front[1], sleeve, hand); }
  else { arm(g, f === 20 && kind === "troll" ? rx + 4 : rx, sy, rear[0], rear[1], sleeve, hand); arm(g, frx, sy, front[0], front[1], sleeve, hand); }
  if (kind === "owl" && (f === 12 || f === 13)) { const [x, y] = front; for (let i = 0; i < 7; i++) { hl(g, x - 1 + (i > 4 ? 1 : 0), x + 1 - (i > 5 ? 1 : 0), y - 2 - i, i % 2 ? "f" : "q"); } } // one feather
  if (fan && kind !== "owl") { // a big mitten with its thumb and cuff, waved before the mask
    const [x, y] = front, mitt = ["..kkk....", ".kmmmk...", "kmmmmmk..", "kmmmmmkkk", "kmmmmmkmk", "kmmmmmmmk", ".kmmmmmk.", ".kqqqqk..", ".kkkkkk.."];
    mitt.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") P(x - 3 + i, y - 4 + j, c === "m" ? hand : c); }));
  }
  if (!fan && masked && f !== 14 && f !== 15 && !up) for (const [x, y] of [rear, front]) V(x + (x < CX ? 2 : -2), y - 1, y + 1, kind === "hare" ? "J" : "q"); // cuffs
  if (kind === "owl" && o.hot && f !== 17 && f !== 18) { for (let y = 0; y < 8; y++) H(rear[0] - 3, rear[0] + 1, rear[1] + y - 2, ["F", "f", "q"][Math.floor(y / 2) % 3]); } // over the arm
  if (kind === "troll" && o.hot) { const [x, y] = fan ? rear : front; for (let i = 0; i < 8; i++) H(x - 2, x + 2, y - 2 + i, i === 3 ? "c" : "C"); disc(g, x - 1, y - 3, 3, 3, hand); }
  return out(g);
}
const maskerSheet = (kind, o) => Array.from({ length: POSES }, (_, f) => maskerFrame(kind, f, o));
// Snow on whatever is on top: a pale blue line over white, on a frame's own outlined grid.
const snowOn = (frames, maxRow = 14) => frames.map((rows) => {
  const g = grid(rows[0].length + 2, rows.length + 2);
  const first = rows.findIndex((r) => /[^.o]/.test(r));
  for (let x = 0; x < rows[0].length; x++) {
    const y = rows.findIndex((r) => r[x] !== "." && r[x] !== "o");
    if (y >= 0 && y - first <= maxRow) { px(g, x + 1, y + 1, "n"); px(g, x + 1, y, "7"); px(g, x + 1, y + 2, "7"); }
  }
  return out(g);
});
// The hare's rosette on each of its frames (the overlay is on the outlined grid: one pixel more each side).
const ROSE = ["..yyy..", ".yYYYy.", "yYPPPYy", "yYPPPYy", ".yYYYy.", "..yyy..", ".y...y.", ".y...y.", "y.....y"];
const rosetteFrames = Array.from({ length: POSES }, (_, f) => {
  const top = 8 + (f === 16 ? 6 : 0) - (f < 8 && f % 2 ? 1 : 0) + (f === 11 ? 1 : 0), turn = f === 9 ? -1 : f === 10 ? 1 : 0;
  return stamp(blank(MW + 2, MH + 2), ROSE, CX + turn * 2 + 5, top - 5); // at the ear's root, clear of the eyes
});

// ---- the people. Frames: 0-3 walk, 4 stand, 5 pointing, 6 pointing high, 7 8 head shaken, 9 10 waving, 11 peering, 12 reaching up, 13 hands clapped.
const PW = 26, PH = 30, PCX = 11;
const BREATH = [".7777.", "7nnnn7", "7nnnn7", ".7777."].map((r) => r.replace(/7/g, "8").replace(/n/g, "7"));
function personFrame(o, f) {
  const g = grid(PW, PH), [P, H, V] = pen(g), child = !!o.child, walk = f < 4;
  const top = o.child === 2 ? 13 : child ? 11 : 6; // the face's top row
  const lean = f === 11 ? 3 : 0, shake = f === 7 ? -2 : f === 8 ? 2 : 0;
  const by = top + 7, hem = child ? PH - 5 : PH - 7;
  const coat = o.rain ? (o.child ? "1" : "P") : o.hot ? "N" : o.coat;
  const off = walk ? [2, 0, -2, 0][f] : 0;
  for (const [x, s] of [[PCX - 3, -1], [PCX + 1, 1]]) { // legs and boots
    for (let y = hem; y < PH; y++) { const d = Math.round((off * s * (y - hem + 1)) / (PH - hem)); H(x + d, x + d + 1, y, "L"); }
    H(x + off * s, x + off * s + 2, PH - 1, "k");
  }
  for (let y = by; y < hem + (o.hot ? -2 : 1); y++) { const d = Math.round((lean * (hem - y)) / (hem - by)), w = y - by < 2 ? 0 : 1; H(PCX - 3 - w + d, PCX + 3 + w + d, y, coat); }
  if (!o.hot) V(PCX + 2 + lean, by + 1, hem - 1, "D");
  const hx = PCX - 3 + lean + shake;
  for (let y = 0; y < 6; y++) H(hx + (y === 5 ? 1 : 0), hx + 6 - (y === 5 ? 1 : 0), top + y, "s");
  const ex = hx + 4 + Math.round(shake);
  P(ex - 2, top + 2, "k"); P(ex + 1, top + 2, "k"); H(ex - 1, ex, top + 4, "d");
  // hair and hats
  if (o.old) { // a tall fur hat, white brows and moustache
    for (let y = top - 6; y < top; y++) H(hx - (y === top - 6 ? -1 : 0), hx + 6 - (y === top - 6 ? 1 : 0), y, (y % 2) ? "W" : "X");
    H(hx - 1, hx + 7, top, "W"); V(hx, top + 1, top + 3, "V"); H(ex - 2, ex + 1, top + 3, "V");
  } else if (o.rain) {
    H(hx, hx + 6, top - 2, coat); H(hx - 1, hx + 7, top - 1, coat); V(hx - 1, top, by, coat); V(hx, top, by - 1, coat); V(hx + 7, top, top + 2, coat);
  } else {
    H(hx, hx + 6, top - 2, o.cap); H(hx - 1, hx + 7, top - 1, o.cap); H(hx - 1, hx + 7, top, o.cap);
    V(hx, top + 1, top + (o.long ? 7 : 3), o.hair); if (o.long) V(hx - 1, top + 1, top + 8, o.hair);
  }
  if (!o.rain && !o.hot) H(PCX - 3 + lean, PCX + 3 + lean, by, o.scarf);
  // arms
  const sy = by + 2, len = child ? 5 : 7, skin = "s", sl = o.hot ? "N" : coat;
  const a = (x0, x1, y1) => { line(g, x0, sy, x1, y1, o.hot ? sl : "D"); line(g, x0, sy - 1, x1, y1 - 1, sl); H(x1, x1 + 1, y1, skin); H(x1, x1 + 1, y1 - 1, skin); };
  let rear = [PCX - 6, sy + len - 1], front = [PCX + 4 + lean, sy + len - 1];
  if (walk) { rear = [PCX - 6 + off, sy + len - 1]; front = [PCX + 4 - off, sy + len - 1]; }
  if (f === 5) front = [PCX + 12, sy];
  if (f === 6) front = [PCX + (child ? 7 : 9), sy - (child ? 4 : 6)];
  if (f === 9) front = [PCX + 7, sy - (child ? 5 : 8)];
  if (f === 10) front = [PCX + 10, sy - (child ? 3 : 5)];
  if (f === 12) front = [PCX + 6, sy - 6];
  if (f === 14) front = [PCX + 10, sy + 7];
  if (f === 13) { rear = [PCX + 3, sy + 1]; front = [PCX + 6, sy + 1]; }
  a(PCX - 3 + lean, rear[0], rear[1]);
  a(PCX + 3 + lean, front[0], front[1]);
  if (o.hot) { // the coat folded over the forearm, a sleeve of it hanging lower
    const x = PCX - 5 + (walk ? Math.round(off / 2) : 0), y = sy + len - 3;
    for (let i = 0; i < (child ? 5 : 8); i++) H(x - 2, x + 1, y + i, o.coat);
    V(x - 2, y + 1, y + (child ? 6 : 10), "D"); H(x - 2, x + 1, y, "D"); H(x - 1, x + 2, y - 1, "s");
  }
  return out(g);
}
const personSheet = (o) => Array.from({ length: 15 }, (_, f) => personFrame(o, f));
const PEOPLE = {
  old: { old: true, coat: "A", scarf: "5", hair: "V" },
  mum: { coat: "E", cap: "U", hair: "a", long: true, scarf: "4" },
  kid: { child: 1, coat: "G", cap: "5", hair: "y", scarf: "y" },
  tot: { child: 2, coat: "K", cap: "U", hair: "b", scarf: "4" },
};
const LOOK_V = { "": {}, Rain: { rain: true }, Hot: { hot: true } };

// ---- the maker: grey hair in a bun, a jumper with paste on the sleeves, an apron.
// Frames: 0 stand, 1 2 both hands pressing (lips moving), 3 the cloth held out, 4 leaning on it, eyes to the ceiling,
// 5 one finger down, 6 the cloth lifted, 7-10 walking with a big thing in both arms.
const QW = 30, QH = 27, QX = 9;
// Where her hands are, off the ear's place: on the table, on the way, on the cheeks, under a drooping ear.
const REACH = { 11: [-8, 10], 12: [-6, 7], 13: [-3, 4], 14: [0, 0], 15: [0, 0], 16: [-6, 3], 17: [-3, 1], 18: [-3, 5], 19: [-1, 2] };
function makerFrame(f) {
  const g = grid(QW, QH), [P, H, V] = pen(g), walk = f >= 7 && f <= 10, off = walk ? [2, 0, -2, 0][f - 7] : 0, lean = f === 4 ? 2 : f === 1 || f === 2 || f === 5 || f > 10 ? 1 : 0;
  for (const [x, s] of [[QX - 2, -1], [QX + 1, 1]]) { for (let y = 20; y < QH; y++) { const d = Math.round((off * s * (y - 19)) / 7); H(x + d, x + d + 1, y, "L"); } H(x + off * s, x + off * s + 2, QH - 1, "k"); }
  for (let y = 10; y < 21; y++) { const d = y < 14 ? lean : y < 17 ? Math.round(lean / 2) : 0; H(QX - 3 + d, QX + 3 + d, y, "U"); if (y > 13) H(QX - 1 + d, QX + 4 + d, y, "4"); }
  V(QX - 1 + lean, 11, 13, "4");
  const hx = QX - 3 + lean + (f === 4 ? -2 : 0), top = f === 4 ? 2 : 3;
  for (let y = 0; y < 7; y++) H(hx + (y === 6 ? 1 : 0), hx + 6 - (y === 6 ? 1 : 0), top + y, "s");
  H(hx, hx + 6, top - 1, "8"); H(hx - 1, hx + 5, top, "8"); V(hx - 1, top + 1, top + 4, "8"); V(hx, top + 1, top + 4, "8"); disc(g, hx - 3, top, 4, 4, "8");
  if (f === 4) { // the chin up, looking at the ceiling
    hl(g, hx + 5, hx + 8, top + 1, "s"); P(hx + 8, top, "s"); P(hx + 3, top + 2, "n"); P(hx + 3, top + 1, "k"); P(hx + 6, top + 2, "n"); P(hx + 6, top + 1, "k"); H(hx + 4, hx + 5, top + 5, "d");
  } else {
    P(hx + 3, top + 3, "k"); P(hx + 6, top + 3, "k");
    if (f === 2 || f === 15) { H(hx + 4, hx + 5, top + 5, "d"); H(hx + 4, hx + 5, top + 6, "k"); } else H(hx + 4, hx + 5, top + 5, "d");
  }
  const sy = 12, a = (x0, x1, y1) => { line(g, x0, sy, x1, y1, "D"); line(g, x0, sy - 1, x1, y1 - 1, "U"); P(Math.round((x0 + x1) / 2), Math.round((sy + y1) / 2) - 1, "n"); H(x1, x1 + 1, y1, "s"); H(x1, x1 + 1, y1 - 1, "s"); };
  const sh = QX + lean;
  if (f === 0) { a(sh - 2, QX - 4, 19); a(sh + 2, QX + 6, 18); }
  else if (f === 1 || f === 2) { a(sh, sh + 14, 8); a(sh + 2, sh + 16, 3); }
  else if (f === 3) { a(sh, sh + 9, 14); a(sh + 2, sh + 17, 13); }
  else if (f === 4) { a(sh, sh + 11, 13); a(sh + 2, sh + 17, 13); }
  else if (f === 5) { a(sh - 2, QX - 3, 18); a(sh + 2, sh + 15, 2); V(sh + 16, 3, 6, "s"); }
  else if (f === 6) { a(sh, sh + 10, 8); a(sh + 2, sh + 16, 2); }
  else if (walk) { a(sh - 2, sh + 5, 16); a(sh + 2, sh + 11, 17); }
  else { // both hands on one thing: the ear's place, or the whiskers' on the cheeks
    const cheek = f >= 14 && f <= 17, [dx, dy] = REACH[f];
    a(sh, sh + (cheek ? 13 : 14) + dx, (cheek ? 17 : 8) + dy); a(sh + 2, sh + 16 + dx, (cheek ? 13 : 3) + dy);
  }
  return out(g);
}
const MAKER = Array.from({ length: 20 }, (_, f) => makerFrame(f));

// ---- the half-made hare on the table (the same head the hare wears), its spare parts, the cloth
const HDW = 24, HDH = 25, HDX = 11, HTOP = 11;
// Whiskers: thin light lines spread like a fan, an overlay on the outlined head so that they get no outline.
const WHISK = (() => {
  const g = grid(HDW + 2, HDH + 2), fx = HDX + 3;
  for (const s of [-1, 1]) for (const k of [-1, 0, 1]) for (let i = 0; i < 9; i++) px(g, fx + s * (4 + i), HTOP + 9 + 2 * k + Math.round((k * i) / 4), i < 4 ? "6" : "8");
  return out(g);
})();
const headFrame = (ears, droop) => {
  const g = grid(HDW, HDH);
  headOn(g, "hare", HDX, HTOP, { ears, look: 1 });
  if (droop === 1) { // the second ear half off, hanging out to the side
    for (let i = 0; i < 4; i++) hl(g, HDX + 3, HDX + 6, HTOP + 1 - i, "H");
    for (let i = 0; i < 7; i++) { const x = HDX + 6 + i, y = HTOP - 3 + Math.round((i * i) / 7); for (let j = 0; j < 3; j++) px(g, x, y + j, j === 1 ? "I" : "H"); }
  }
  if (droop === 2) earOn(g, HDX + 3, HTOP + 1, 6, false);
  hl(g, HDX - 3, HDX + 4, HDH - 1, "J");
  return out(g);
};
// 0-2: none, one, both ears; 3: with whiskers; 4 5: the second ear drooping, half up
const HEADS = [headFrame(0), headFrame(1), headFrame(2), headFrame(2), headFrame(1, 1), headFrame(1, 2)];
// the piece about to go on, drawn where it will sit: an ear (0 the first, 1 the second) or the whiskers
const pieceFrame = (k) => { const g = grid(HDW, HDH); earOn(g, HDX - 5 + 8 * k, HTOP + 1, k ? 1 : -1); return out(g); };
const PIECES = [0, 1].map(pieceFrame);
// the cloth: 0 folded, 1 held out, 2-6 over the head with the ear under it rising (0 to 8 px)
const CW = 24, CH = 25;
const clothDome = (rise) => {
  const g = grid(CW, CH), [P] = pen(g);
  [8, 14, 18, 20, 22, 22, 22, 22, 22, 22, 24, 24, 24].forEach((w, i) => span(g, HDX, HTOP - 1 + i, w, i === 12 ? "U" : "2"));
  for (let x = 3; x < 21; x += 5) for (let y = 14; y < CH - 2; y++) P(x + (y > 19 ? 1 : 0), y, "U");
  for (let i = 0; i < rise; i++) hl(g, HDX + 2 + (i > rise - 3 ? 1 : 0), HDX + 7 - (i > rise - 3 ? 1 : 0), HTOP - 1 - i, "2");
  return out(g);
};
const CLOTH = [
  (() => { const g = grid(CW, CH); for (let y = 0; y < 4; y++) hl(g, 7, 17, CH - 4 + y, y % 2 ? "U" : "2"); return out(g); })(),
  (() => { const g = grid(CW, CH); for (let y = 0; y < 12; y++) hl(g, 1 + (y > 8 ? y - 8 : 0), 22 - (y % 3 === 0 ? 1 : 0), 8 + y, y % 4 === 3 ? "U" : "2"); return out(g); })(),
  clothDome(0), clothDome(3), clothDome(5), clothDome(7), clothDome(9),
];
// The table: a plain top on two legs, the paste pot with its brush at the left end.
const TABLE = (() => {
  const g = grid(46, 15), [P, H, V] = pen(g);
  H(0, 45, 7, "X"); H(0, 45, 8, "W");
  for (const x of [3, 40]) { for (let y = 9; y < 15; y++) H(x, x + 2, y, "W"); }
  disc(g, 1, 2, 7, 5, "8"); H(2, 6, 2, "4"); V(5, 0, 2, "a"); V(6, 0, 1, "a"); P(5, 2, "n");
  return out(g);
})();
// The window in a bit of wall: what the weather and the hour show outside.
const WW = 30, WH = 32, PANE = { x: 4, y: 5, w: 22, h: 19 };
const windowFrame = (sky) => {
  const g = grid(WW, WH), [P, H, V] = pen(g);
  for (let y = 0; y < WH; y++) H(0, WW - 1, y, y % 6 === 5 ? "x" : "B");
  const c = { day: "v", night: "D", dawn: "g", rain: "8", snow: "g", fog: "V", storm: "8" }[sky];
  for (let y = PANE.y; y < PANE.y + PANE.h; y++) H(PANE.x, PANE.x + PANE.w - 1, y, c);
  for (let y = 0; y < 5; y++) H(PANE.x, PANE.x + PANE.w - 1, PANE.y + PANE.h - 1 - y, sky === "night" || sky === "storm" ? "8" : "n"); // the snowy ground
  if (sky === "rain" || sky === "storm") for (let i = 0; i < 22; i++) { const x = PANE.x + ((i * 7) % 21), y = PANE.y + ((i * 5) % 13); P(x, y, "n"); P(x, y + 1, "v"); }
  if (sky === "snow") for (let i = 0; i < 18; i++) P(PANE.x + ((i * 7) % 22), PANE.y + ((i * 5) % 13), "n");
  if (sky === "night") for (const [x, y] of [[6, 7], [13, 9], [22, 6], [19, 12]]) P(x, y, "n");
  return out(g);
};
// The panes' bars and the frame lie over what passes outside.
const BARS = (() => {
  const g = grid(WW, WH), [, H, V] = pen(g);
  V(PANE.x + 10, PANE.y, PANE.y + PANE.h - 1, "4"); H(PANE.x, PANE.x + PANE.w - 1, PANE.y + 4, "4");
  for (const y of [PANE.y - 1, PANE.y + PANE.h]) H(PANE.x - 2, PANE.x + PANE.w + 1, y, "4");
  for (const x of [PANE.x - 1, PANE.x + PANE.w]) V(x, PANE.y - 1, PANE.y + PANE.h, "4");
  H(PANE.x - 3, PANE.x + PANE.w + 2, PANE.y + PANE.h + 1, "X");
  return out(g);
})();
// A man in a tall fur hat going by (0: the hat's round crown and brim, a strip of forehead, white hair), holding it on with his mitten (1).
const HAT = [0, 1].map((hand) => {
  const g = grid(18, 17), [P, H, V] = pen(g);
  H(5, 8, 0, "X"); H(4, 9, 1, "X"); for (let y = 2; y < 6; y++) H(3, 10, y, "W");
  for (const [x, y] of [[5, 2], [8, 3], [4, 4], [7, 5], [6, 1]]) P(x, y, "X");
  H(1, 12, 6, "X"); H(1, 12, 7, "a"); // the brim
  for (let y = 8; y < 12; y++) H(3, 10, y, "s");
  for (const x of [2, 11]) V(x, 8, 11, "V");
  H(4, 5, 9, "V"); H(8, 9, 9, "V"); P(5, 10, "k"); P(8, 10, "k"); H(4, 9, 12, "V"); H(5, 8, 13, "s");
  for (let y = 13; y < 17; y++) { H(1, 3, y, "A"); H(10, 12, y, "A"); H(3, 10, y === 13 ? 14 : y, "A"); }
  if (hand) { // the arm up beside the head, the mitten laid on the brim
    for (let y = 7; y < 15; y++) { H(14, 16, y, "A"); P(13, y, "k"); }
    H(12, 15, 14, "A"); H(14, 16, 7, "n");
    H(13, 16, 3, "5"); H(12, 17, 4, "5"); H(12, 17, 5, "5"); H(13, 16, 6, "5"); H(14, 15, 2, "5"); H(11, 11, 5, "5"); P(11, 4, "k");
  }
  return out(g);
});
// The owl's cape held out in one hand: flung out (0), falling back (1). The grip is its top right corner.
const FLAP = [0, 1].map((k) => {
  const g = grid(13, 15), [P] = pen(g);
  for (let x = k ? 4 : 0; x < 13; x++) {
    const top = k ? 0 : Math.round((12 - x) / 4), h = k ? 7 + Math.round((12 - x) / 1.6) : 6 + Math.round((12 - x) / 2.2);
    for (let y = 0; y < h; y++) if (y < h - 1 || x % 3 !== 2) P(x, top + y, ["F", "f", "q"][Math.floor((x + y) / 2) % 3]);
  }
  return out(g);
});
const BRANCH = (() => {
  const g = grid(18, 9), [P] = pen(g);
  line(g, 17, 1, 4, 5, "k"); line(g, 17, 2, 5, 6, "a"); line(g, 17, 3, 8, 6, "k"); line(g, 11, 3, 6, 1, "a"); line(g, 8, 4, 2, 7, "a"); line(g, 4, 5, 0, 3, "a");
  return out(g);
})();

// ---- the cart: four wheels, an arch of paper flowers, a paper sun on a stick at its tail, the handle forward
const CTW = 31, CTH = 34;
const cartFrame = (wind, turnW) => {
  const g = grid(CTW, CTH), [P, H, V] = pen(g), bed = CTH - 11, w = wind ? -3 : 0;
  for (const x of [5, 17]) disc(g, x, CTH - 7, 5, 5, "9"); // the far pair of wheels
  for (let x = 5; x <= 22; x++) { // the arch
    const u = (x - 13.5) / 8.5, y = Math.round(bed - 1 - 11 * Math.sqrt(Math.max(0, 1 - u * u)));
    V(x, y, y + 1, "e");
  }
  for (const [x, y, c] of [[5, bed - 5, "3"], [8, bed - 10, "y"], [13, bed - 12, "2"], [18, bed - 10, "3"], [22, bed - 5, "y"]]) { disc(g, x - 2 + (y < bed - 6 ? w : Math.round(w / 2)), y - 2, 4, 4, c); P(x - 1 + (y < bed - 6 ? w : Math.round(w / 2)), y - 1, "n"); }
  V(2, 9, bed, "a"); // the stick
  const sx = 3 + w, sy = 6;
  for (const [dx, dy] of [[0, -5], [4, -3], [5, 1], [3, 4], [-3, -3], [-4, 1], [-2, 5]]) P(sx + dx, sy + dy, "1");
  disc(g, sx - 3, sy - 3, 7, 7, "y"); disc(g, sx - 1, sy - 1, 3, 3, "1");
  for (let y = bed; y < bed + 6; y++) H(2, 23, y, y === bed ? "X" : y === bed + 3 ? "a" : "5");
  H(23, 29, bed + 2, "a"); V(30, bed + 1, bed + 3, "a");
  for (const x of [2, 18]) { disc(g, x, CTH - 6, 6, 6, "k"); disc(g, x + 2, CTH - 4, 2, 2, "8"); P(x + 2 + turnW, CTH - 5, "8"); }
  return out(g);
};
const CARTS = [cartFrame(false, 0), cartFrame(false, 1)], CARTS_W = [cartFrame(true, 0), cartFrame(true, 1)];

// Four kinds of prints in the snow: the hare's two long pads, the owl's three toes, the troll's great round heel, the straw's scratches.
const PRINTS = {
  hare: ["DD..DD.", "DDD.DDD", ".DDD.DD", ".......", "......."],
  owl: ["D..D..D", ".D.D.D.", "..DDD..", "...D...", "...D..."],
  troll: [".DDDDD.", "DDDDDDD", "DDDDDDD", ".DDDDD.", "......."],
  straw: ["D.D....", ".D.D...", "..D.D..", "...D.D.", "....D.D"],
};
const fogBank = (() => {
  const g = grid(52, 44);
  for (const [cx, cy, rx, ry] of [[12, 30, 12, 12], [28, 20, 18, 19], [40, 24, 12, 18], [28, 36, 24, 8]]) for (let y = 0; y < 44; y++) for (let x = 0; x < 52; x++) {
    const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
    if (d <= 0.6 || (d <= 1 && (x + y) % 2)) px(g, x, y, "z");
  }
  return out(g);
})();

const art = (frames, o) => ({ frames, pal: KM_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const MASKS = ["hare", "owl", "troll", "straw"];
const VAR = { "": {}, Wind: { wind: true }, Rain: {}, Storm: { wind: true, hold: true }, Hot: { hot: true } };
const SHEETS = Object.fromEntries(MASKS.flatMap((k) => Object.entries(VAR).map(([v, o]) => [k + v, maskerSheet(k, { ...o, sheet: k === "owl" && (v === "Rain" || v === "Storm") })])));
const FOLK = Object.fromEntries(Object.entries(PEOPLE).flatMap(([n, p]) => Object.entries(LOOK_V).map(([v, o]) => [n + v, personSheet({ ...p, ...o })])));
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).map(([n, f]) => [n, art(f, /Rain|Storm/.test(n) ? { pal: WET_PAL } : {})])),
  ...Object.fromEntries(MASKS.flatMap((k) => Object.keys(VAR).map((v) => [`snow_${k}${v}`, over(snowOn(SHEETS[k + v]))]))),
  ...Object.fromEntries(Object.entries(FOLK).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.keys(PEOPLE).map((n) => [`snow_${n}`, over(snowOn(FOLK[n], 9))])),
  rosette: over(rosetteFrames), pin: art([ROSE]),
  maker: art(MAKER), head: art(HEADS), piece: art(PIECES), cloth: art(CLOTH), table: art([TABLE]), flap: art(FLAP), whisk: art(Array(6).fill(WHISK), { ring: false }),
  window: art(["day", "night", "dawn", "rain", "snow", "fog", "storm"].map(windowFrame)), bars: art([BARS]), hat: art(HAT), branch: art([BRANCH]),
  cart: art(CARTS), cartWind: art(CARTS_W), cartSnow: over(snowOn(CARTS, 8)),
  print_hare: art([PRINTS.hare], { ring: false }), print_owl: art([PRINTS.owl], { ring: false }), print_troll: art([PRINTS.troll], { ring: false }), print_straw: art([PRINTS.straw], { ring: false }),
  fog: art([fogBank], { ring: false }), breath: art([BREATH], { ring: false }),
};
const sprites = lazyArt(ART);
const F = { stand: 8, back: 9, front: 10, shrug: 11, wave: 12, clap: 14, kneel: 16, fan: 17, caught: 19, lifted: 20 };
const H = { stand: 4, point: 5, high: 6, shake: 7, wave: 9, peer: 11, reach: 12, clap: 13, down: 14 };
const Q = { stand: 0, press: 1, hold: 3, lean: 4, finger: 5, lift: 6, walk: 7 };

// ---- the story's choices (pure; the unit tests check it)
const sceneOf = (ctx) => (smallHours(ctx) || ["dawn", "morning", "afternoon"].includes(ctx.phase) ? ["making"] : ctx.phase === "night" ? ["parade", "prize"] : ["parade"]);
// n: the sequences of this night already played
function planOf(ctx, n = 0) {
  const list = sceneOf(ctx), scene = list.length > 1 && n % 3 === 2 ? "prize" : list[0];
  const f = ctx.family, hot = Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot";
  const storm = f === "storm" || f === "exceptional", wet = f === "rain" || storm, wind = windOf(ctx) >= 2;
  // the upper row wins: storm, rain, wind; heat adds to it
  const mask = storm ? "Storm" : wet ? "Rain" : wind ? "Wind" : hot ? "Hot" : "";
  const folk = wet ? "Rain" : hot ? "Hot" : "";
  const sky = storm ? "storm" : wet ? "rain" : f === "snow" ? "snow" : f === "fog" ? "fog" : ctx.phase === "night" ? "night" : ctx.phase === "dawn" ? "dawn" : "day";
  // what the hare's head has when the maker begins, and after
  const at = smallHours(ctx) ? [0, 1] : ctx.phase === "dawn" ? [1, 2] : ctx.phase === "afternoon" ? [2, 3] : [2, 2];
  return { scene, mask, folk, sky, storm, wind, hot, snow: f === "snow", fog: f === "fog", head: at };
}
// Where the parade stands on a card w px wide (px from its left end): null under 200.
function stageOn(w) {
  if (w >= 348) return { full: true, mum: 12, old: 37, peer: 57, ask: 60, hare: 94, far: 126, owl: 154, troll: 213, straw: 272 };
  if (w < 200) return null;
  const hare = w < 230 ? 74 : 84, step = w < 230 ? 50 : 60, mum = w < 230 ? 8 : 10;
  return { full: false, mum, old: 30, peer: hare - 30, ask: hare - 31, hare, far: hare + 32, owl: hare + step };
}
const CART_BACK = 46; // the cart's middle, behind the one who pulls it
const GUESS = ["mum", "kid", "tot"];

// ---- the scenes
const must = async (p) => { const r = await p; if (!r) throw STOP; return r; };
function world(X, card) {
  const y = card.top - (card.cap ? 2 : 0);
  return Object.assign(X, { card, y, l: card.l, r: card.r });
}
const fade = (X, a, from, to, ms = 600) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
// A figure fades in standing where it is put.
function put(X, a, x, d, f, y = X.y) {
  X.C.place(a, x, y, d);
  X.C.pose(a, f, d);
  a.el.style.opacity = "1";
  X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
}
function leanOn(X, a) {
  if (!X.P.wind) return;
  a.el.sq.style.transformOrigin = "50% 100%";
  a.el.sq.style.transform = "rotate(6deg)"; // one wind: everybody's head goes to the right
  a.el.dataset.sfReach = "4";
}
function person(X, who, name = who) {
  const { C, S, P, look, run } = X;
  const a = C.actor(S[who + P.folk], name, { speed: 40, cycle: 520, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, sweat: false });
    if (P.snow) run.wear(el, S[`snow_${who}`], null, null, "snowcap");
  } });
  a.el.dataset.who = who;
  a.el.style.opacity = "0";
  const up = who === "tot" ? 26 : who === "kid" ? 30 : 40; // the mouth's height
  if (look.breath) follow(run, a.el, (at) => {
    if (!shown(a.el) || a.el.dataset.quiet !== undefined) return;
    rise(run, run.stage, S.breath, at.x + at.d * 13, at.y - up + 4, { dx: at.d * 4, up: 9, ms: 1100 });
  }, 1500);
  return a;
}
// the hare's name, written out for the self-test's conformance check
const HARE = { name: "hare" };
function masker(X, kind) {
  const { C, S, P, run } = X;
  const a = C.actor(S[kind + P.mask], kind === "hare" ? HARE.name : kind, { n: 8, cycle: kind === "owl" ? 3200 : kind === "straw" ? 1400 : 960, dress: (el) => {
    if (P.snow) run.wear(el, S[`snow_${kind}${P.mask}`], null, null, "snowcap");
  } });
  a.kind = kind;
  a.el.style.opacity = "0";
  return a;
}
function cartFor(X) {
  const { C, S, P, run } = X;
  const a = C.actor(P.wind ? S.cartWind : S.cart, "cart", { n: 2, cycle: 500, dress: (el) => { if (P.snow) run.wear(el, S.cartSnow, null, null, "snowcap"); } });
  a.el.style.opacity = "0";
  a.still = null;
  return a;
}
// Prints of its own kind behind a masker, step by step.
function prints(X, kind, x0, x1, ms) {
  const { P, run, S, l } = X;
  if (!P.snow || Math.abs(x1 - x0) < 1) return;
  const lo = Math.min(x0, x1), hi = Math.max(x0, x1), slot = MASKS.indexOf(kind) * 16;
  for (let x = l + slot + Math.ceil((lo - l - slot) / 64) * 64; x <= hi; x += 64) run.later((ms * Math.abs(x - x0)) / (hi - lo), () => {
    if (X.C.halted) return;
    run.stage.insertAdjacentHTML("afterbegin", imgHtml(S[`print_${kind}`], x, X.y - 2, { attrs: `data-km="print" data-kind="${kind}"` }));
    X.prints.push(run.stage.firstElementChild);
  });
}
// Walk a masker (and what it pulls) to x.
async function walkTo(X, a, x, speed = X.speed) {
  const from = a.x, ms = (Math.abs(x - from) / speed) * 1000;
  prints(X, a.kind, from, x, ms);
  const moves = [X.C.walk(a, null, x, speed)];
  if (a.cart) moves.push(X.C.walk(a.cart, null, x + CART_BACK, speed));
  const ok = (await Promise.all(moves)).every(Boolean);
  if (ok) { X.C.pose(a, F.stand, -1); if (a.cart) X.C.pose(a.cart, 0, -1); }
  return ok;
}
// In from the card's far end: a fade where it stands, then on to its place. The hare's two ears
// come first (out of the grey, in a fog), then the rest of it.
async function enter(X, a, to, delay) {
  const { C, P, run } = X, from = a.cart ? X.r - CART_BACK - 26 : X.r - 20;
  if (delay) await must(C.wait(delay));
  C.place(a, from, X.y, -1);
  if (a.cart) C.place(a.cart, from + CART_BACK, X.y, -1);
  C.pose(a, F.stand, -1);
  for (const k of [a, a.cart].filter(Boolean)) { k.el.style.opacity = "1"; run.fx(k.el, [{ opacity: 0 }, { opacity: 1 }], { duration: P.fog ? 1400 : 700 }); }
  if (a.kind === "hare") {
    const st = a.el.sq.style, at = (v) => ({ maskPosition: `0px ${v}px` }), ms = P.fog ? 3000 : 2200;
    Object.assign(st, { maskImage: "linear-gradient(#000 120px, transparent 130px)", maskSize: "100% 200px", maskRepeat: "no-repeat", maskPosition: "0px -108px" });
    run.fx(a.el.sq, [at(-108), at(-104), at(-102), at(-50)], { duration: ms, fill: "forwards" }).finished.then(() => { st.maskImage = ""; }, () => {});
    await must(C.wait(ms));
  }
  return walkTo(X, a, to);
}
// Off at the card's near end.
async function goOff(X, a, end = X.l + 18) {
  const speed = X.speed, ms = (Math.abs(a.x - end) / speed) * 1000;
  for (const k of [a, a.cart].filter(Boolean)) X.run.later(Math.max(0, ms - 600), () => { if (!X.C.halted) fade(X, k, 1, 0, 600); });
  const ok = await walkTo(X, a, end, speed);
  if (ok) await X.C.wait(60);
  return ok;
}
const poses = async (X, a, list, ms) => { for (const f of list) { X.C.pose(a, f, a.d); await must(X.C.wait(ms)); } };
const shake = (X, a) => poses(X, a, [H.shake, H.shake + 1, H.shake, H.shake + 1, H.stand], 300);

function troupe(X, st) {
  const { C } = X, order = st.full ? ["troll", "straw", "owl", "hare"] : ["owl", "hare"];
  const M = Object.fromEntries(order.map((k) => [k, masker(X, k)]));
  const puller = st.full ? M.straw : M.owl;
  puller.cart = cartFor(X);
  return M;
}
// The one with the cart comes only when the one ahead has cleared its place.
function lineUp(X, st, M) {
  let t = X.P.fog ? 3000 : 2200; // the hare's ears
  return Promise.all((st.full ? ["hare", "owl", "troll", "straw"] : ["hare", "owl"]).map((k, i) => {
    if (i) t += ((M[k].cart ? 112 : 60) / X.speed) * 1000;
    return must(enter(X, M[k], X.l + st[k], i ? t : 0));
  }));
}

// In the heat: the owl holds its cape out and flaps it at the hare; the troll (on a narrow card the hare) waves a mitten.
async function fanning(X, st, M) {
  const { C, S } = X, owl = M.owl, second = st.full ? M.troll : M.hare;
  const flap = C.actor(S.flap, "flap");
  const at = (i) => C.place(flap, owl.x - 35, X.y - (i % 2 ? 8 : 16), 1);
  at(0);
  owl.el.parentNode.insertBefore(flap.el, owl.el); // under the owl's hand, over the hare
  owl.el.parentNode.insertBefore(M.hare.el, flap.el);
  flap.el.style.opacity = "0";
  await fade(X, flap, 0, 1, 300);
  flap.el.style.opacity = "1";
  for (let i = 0; i < 12; i++) {
    C.pose(owl, F.fan + (i % 2), -1);
    C.pose(second, F.fan + (i % 2), -1);
    C.pose(flap, i % 2, 1);
    at(i);
    await must(C.wait(360));
  }
  await fade(X, flap, 1, 0, 300);
  flap.el.remove();
  C.pose(owl, F.stand, -1);
  C.pose(second, F.stand, -1);
}

async function parade(X, st, other) {
  const { C, P, S, run, D, l } = X;
  if (P.fog) { const bank = C.actor(S.fog, "fog"); C.place(bank, X.r - 50, X.y + 3, 1); run.fx(bank.el, [{ opacity: 0 }, { opacity: 0.85 }], { duration: 500 }); X.bank = bank; }
  const man = person(X, "old"), mum = person(X, "mum");
  const kids = [];
  if (other) for (const [i, who] of ["kid", "tot"].entries()) { const k = person(X, who); kids.push(k); const ky = other.top - (other.cap ? 2 : 0); put(X, k, other.l + 16 + i * 25, 1, H.stand, ky); leanOn(X, k); }
  put(X, mum, l + st.mum, 1, H.stand);
  put(X, man, l + st.old, 1, H.stand);
  leanOn(X, mum);
  const M = troupe(X, st);
  if (D.st.rosette) C.wear(M.hare, S.rosette, "rosette");
  await must(C.wait(900));
  await lineUp(X, st, M);
  if (X.bank) fade(X, X.bank, 0.85, 0, 1500);
  if (M.owl) await poses(X, M.owl, [F.back, F.stand, F.front, F.stand], 500);
  if (P.hot) await fanning(X, st, M);
  // the old man looks the hare over from one side and from the other, comes back and guesses; no breath of his on the hare
  const who = st.full && kids.length ? GUESS[(D.st.guess || 0) % GUESS.length] : "mum";
  D.st = { ...D.st, guess: (D.st.guess || 0) + 1 };
  man.el.dataset.guess = who;
  man.el.dataset.quiet = "";
  await must(C.walk(man, null, l + st.peer));
  await poses(X, man, [H.peer], 1500);
  C.pose(man, H.stand, 1);
  man.el.parentNode.appendChild(man.el); // in front, on his way round the hare
  await must(C.walk(man, null, l + st.far, 55));
  C.pose(man, H.peer, -1);
  await must(C.wait(1500));
  await must(C.walk(man, null, l + st.ask, 55));
  delete man.el.dataset.quiet;
  const target = who === "mum" ? mum : kids[who === "kid" ? 0 : 1];
  const drop = target.y - man.y; // a child on a lower card: the arm points down
  C.pose(man, who === "mum" ? H.point : drop > 20 ? H.down : drop < -20 ? H.high : H.point, target.x > man.x ? 1 : -1);
  man.el.dataset.pointing = who;
  await must(C.wait(1100));
  await shake(X, target);
  await must(C.wait(900));
  delete man.el.dataset.pointing;
  C.pose(man, H.stand, -1);
  // the hare shrugs with its whole body, ears too
  for (let i = 0; i < 3; i++) { await poses(X, M.hare, [F.shrug], 650); await poses(X, M.hare, [F.stand], 300); }
  await must(C.walk(man, null, l + st.old, 40));
  // the two who stood here go home ahead of the parade, at the card's end
  await Promise.all([man, mum].map((k) => { C.pose(k, H.stand, -1); return fade(X, k, 1, 0, 900); }));
  // on they go
  const owl = M.owl;
  if (st.full) {
    const straw = M.straw, troll = M.troll, end = troll.x - 102 - l;
    const owlTo = Math.max(18, end - 56);
    const first = goOff(X, M.hare);
    await must(walkTo(X, owl, l + owlTo));
    const second = walkTo(X, straw, l + end);
    await must(second);
    await must(first);
    // the troll has stayed to look at the paper sun, and its nose catches on the cart
    troll.el.parentNode.appendChild(troll.el);
    await must(C.wait(500));
    C.pose(troll, F.caught, -1);
    await must(C.wait(2200));
    C.pose(troll, F.lifted, -1);
    await must(C.wait(1800));
    C.pose(troll, F.stand, -1);
    for (const k of kids) C.pose(k, H.wave, 1);
    if (kids[1]) kids[1].el.dataset.waving = "";
    await poses(X, owl, [F.front, F.wave, F.wave + 1, F.wave, F.wave + 1, F.wave, F.wave + 1], 380);
    if (kids[1]) C.pose(kids[1], H.wave + 1, 1);
    C.pose(owl, F.stand, -1);
    await Promise.all([goOff(X, owl), C.wait(300).then((ok) => ok && goOff(X, straw)), C.wait(1600).then((ok) => ok && goOff(X, troll))].map(must));
  } else {
    await must(goOff(X, M.hare));
    await must(goOff(X, owl));
  }
  for (const k of kids) fade(X, k, 1, 0, 700);
  await must(C.wait(900));
  return true;
}

async function prize(X, st, other) {
  const { C, P, S, D, l, run } = X;
  D.st = { ...D.st, rosette: false };
  const man = person(X, "old"), kid = person(X, "kid");
  put(X, man, l + st.mum, 1, H.stand);
  put(X, kid, l + st.old + 2, 1, H.stand);
  const M = troupe(X, st);
  await lineUp(X, st, M);
  const hare = M.hare;
  const pin = C.actor(S.pin, "pin");
  pin.el.style.opacity = "0";
  await must(C.walk(kid, null, l + st.hare - 30, 30));
  C.pose(kid, H.reach, 1);
  // the rosette in the child's lifted hand
  const hx = () => kid.x + 11, hy = () => kid.y - 26;
  put(X, pin, hx(), 1, 0, hy() + 8);
  await must(C.wait(1800)); // too high
  C.pose(hare, F.kneel, -1);
  await must(C.wait(900));
  const spot = { x: hare.x - 14, y: hare.y - 31 };
  await must(C.move(pin.el, [C.at(pin, hx(), hy() + 8), C.at(pin, spot.x, spot.y)], 900, "ease-in-out"));
  C.place(pin, spot.x, spot.y);
  await must(C.wait(500));
  C.wear(hare, S.rosette, "rosette");
  C.pose(hare, F.kneel, -1);
  diaryMark(D, "rosette");
  pin.el.remove();
  await must(C.wait(700));
  C.pose(kid, H.stand, 1);
  await must(C.wait(500));
  C.pose(hare, F.stand, -1);
  // the others clap their mittens; the old man still points at one after another
  const others = Object.values(M).filter((a) => a !== hare);
  await Promise.all([must(C.walk(kid, null, l + st.mum, 40)), must(C.walk(man, null, l + st.hare - 42, 40))]);
  for (let i = 0; i < 16; i++) {
    for (const a of others) C.pose(a, F.clap + (i % 2), -1);
    C.pose(kid, i % 2 ? H.clap : H.stand, 1);
    const atChild = Math.floor(i / 4) % 2 === 0; // one person after another: the child, then a masker
    C.pose(man, atChild ? H.point : H.high, atChild ? -1 : 1);
    man.el.dataset.pointing = atChild ? "kid" : "masker";
    await must(C.wait(420));
  }
  delete man.el.dataset.pointing;
  for (const a of others) C.pose(a, F.stand, -1);
  C.pose(man, H.stand, -1);
  C.pose(kid, H.stand, -1);
  await must(C.wait(600));
  await Promise.all([fade(X, man, 1, 0, 900), fade(X, kid, 1, 0, 900)]);
  await Promise.all((st.full ? ["hare", "owl", "troll", "straw"] : ["hare", "owl"]).map((k, i) => must(C.wait(i * 250).then((ok) => ok && goOff(X, M[k])))));
  await must(C.wait(800));
  return true;
}

// Indoors: a window at one end, the table in the middle, the maker beside it.
async function making(X) {
  const { C, P, S, run, l, card, y, ctx } = X;
  const w = card.width, mid = l + Math.round(Math.max(w / 2, 118)), tx = mid, hx = mid - 2;
  const look = LOOKS.of(ctx, { indoor: true });
  const skies = ["day", "night", "dawn", "rain", "snow", "fog", "storm"];
  const win = C.actor(S.window, "window");
  C.place(win, l + 36, y, 1);
  C.pose(win, skies.indexOf(P.sky), 1);
  const pane = document.createElement("div");
  pane.style.cssText = `position:absolute;left:${(PANE.x + 1) * 2}px;top:${(PANE.y + 1) * 2}px;width:${PANE.w * 2}px;height:${PANE.h * 2}px;overflow:hidden`;
  win.el.fl.appendChild(pane);
  if (P.storm) {
    pane.insertAdjacentHTML("beforeend", imgHtml(S.branch, PANE.w * 2 - S.branch.w + 6, -6, { attrs: 'data-km="branch"', style: "transform-origin:100% 20%" }));
    run.fx(pane.lastElementChild, [{ transform: "rotate(-16deg)" }, { transform: "rotate(18deg)" }], { duration: 520, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
  }
  const hat = frameEl(S.hat, P.storm ? 1 : 0, 0, PANE.h * 2 - S.hat.h + 6, {});
  hat.dataset.km = "hat";
  hat.style.transform = "translateX(-60px)";
  pane.appendChild(hat);
  win.el.fl.insertAdjacentHTML("beforeend", imgHtml(S.bars, 0, 0));
  const table = C.actor(S.table, "table");
  const who = C.actor(S.maker, "maker", { speed: 30, dress: (el) => LOOKS.dress(run, el, look, {}) });
  const head = C.actor(S.head, "head"), piece = C.actor(P.head[1] === 3 ? S.whisk : S.piece, "piece"), cloth = C.actor(S.cloth, "cloth");
  who.el.parentNode.appendChild(who.el); // her hands lie over what they hold
  const top = y - 14; // the table top
  C.place(table, tx, y, 1);
  C.place(head, hx, top, 1);
  const [from, to] = P.head;
  const again = from === to, k = to === 3 ? 2 : Math.max(0, to - 1); // again: the second ear is half off
  C.place(who, mid + (k || again ? 30 : 14), y, -1);
  C.pose(who, Q.stand, -1);
  C.place(cloth, hx + 27, top + 14, 1);
  C.pose(cloth, 0, 1);
  C.pose(head, again ? 4 : from, 1);
  const all = [win, table, who, head, cloth];
  for (const a of all) { a.el.style.opacity = "1"; run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 }); }
  if (P.sky === "night") run.glow(table.el, 60, table.w / 2, 0);
  // the next thing lies on the table; she takes it in both hands, carries it to its place and holds it there, counting
  const off = { 11: [-8, 10], 12: [-6, 7], 13: [-3, 4], 16: [-6, 3], 17: [-3, 1] };
  const carry = (f) => { const [dx, dy] = off[f] || [0, 0]; C.pose(who, f, -1); C.place(piece, hx - dx * 2, top + dy * 2); };
  head.el.dataset.ears = from;
  if (!again) {
    const [dx, dy] = off[k === 2 ? 16 : 11];
    C.pose(piece, k === 2 ? 0 : k, 1);
    C.place(piece, hx - dx * 2, top + dy * 2, 1);
    piece.el.style.opacity = "1";
    run.fx(piece.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
  } else piece.el.remove();
  await must(C.wait(1400));
  if (again) { // her hands under the drooping ear, and up it goes
    for (const [f, h] of [[18, 4], [19, 5]]) { C.pose(who, f, -1); C.pose(head, h, 1); await must(C.wait(600)); }
    C.pose(head, 2, 1);
  } else for (const f of k === 2 ? [16, 17] : [11, 12, 13]) { carry(f); await must(C.wait(450)); }
  for (let i = 0; i < 10; i++) {
    const f = (k === 2 ? [14, 15] : [Q.press, Q.press + 1])[i % 2];
    C.pose(who, f, -1);
    if (!again) C.place(piece, hx, top);
    who.el.dataset.holding = "";
    await must(C.wait(420));
  }
  delete who.el.dataset.holding;
  C.pose(head, to, 1);
  head.el.dataset.ears = to;
  if (to === 3) C.wear(head, S.whisk, "whisk");
  piece.el.remove();
  who.el.dataset.pressed = "";
  C.pose(who, Q.stand, -1);
  await must(C.wait(1200));
  // a fur hat goes past the window
  const pass = (a, b, ms) => C.move(hat, [{ transform: `translateX(${a}px)` }, { transform: `translateX(${b}px)` }], ms);
  const first = pass(-S.hat.w - 4, PANE.w * 2 + 4, 3200);
  await must(C.wait(900));
  C.pose(who, Q.hold, -1);
  C.pose(cloth, 1, 1);
  await must(C.move(cloth.el, [C.at(cloth, hx + 27, top + 14), C.at(cloth, hx + 14, top - 8)], 350));
  await must(C.move(cloth.el, [C.at(cloth, hx + 14, top - 8), C.at(cloth, hx, top)], 350));
  C.place(cloth, hx, top);
  C.pose(cloth, 2, 1);
  C.pose(who, Q.lean, -1);
  head.el.dataset.hidden = "";
  C.pose(head, 0, 1);
  await must(first);
  await must(C.wait(500));
  // under the cloth one ear slowly rises
  for (let i = 3; i <= 6; i++) { C.pose(cloth, i, 1); cloth.el.dataset.rise = i - 2; await must(C.wait(750)); }
  await must(C.wait(900));
  // the hat comes back, slower; one finger pushes the ear down, and up it comes again
  const back = pass(PANE.w * 2 + 4, -S.hat.w - 4, 6000);
  await must(C.wait(700));
  C.pose(who, Q.finger, -1);
  for (const i of [6, 5, 4, 3, 2]) { C.pose(cloth, i, 1); cloth.el.dataset.rise = i - 2; await must(C.wait(320)); }
  await must(C.wait(500));
  C.pose(who, Q.lean, -1);
  for (const i of [3, 4, 5, 6]) { C.pose(cloth, i, 1); cloth.el.dataset.rise = i - 2; await must(C.wait(600)); }
  await must(back);
  await must(C.wait(800));
  // gone: she lifts the cloth, and the hare looks at her
  C.pose(who, Q.lift, -1);
  C.pose(cloth, 1, 1);
  delete head.el.dataset.hidden;
  C.pose(head, to, 1);
  await must(C.move(cloth.el, [C.at(cloth, hx, top), C.at(cloth, hx + 22, top - 22)], 700, "ease-out"));
  C.pose(head, to, 1);
  await must(C.wait(500));
  C.pose(who, Q.hold, -1);
  await must(C.move(cloth.el, [C.at(cloth, hx + 22, top - 22), C.at(cloth, hx + 27, top + 14)], 700));
  C.place(cloth, hx + 27, top + 14);
  C.pose(cloth, 0, 1);
  C.pose(who, Q.stand, -1);
  await must(C.wait(2600));
  await Promise.all([...all].map((a) => fade(X, a, 1, 0, 800)));
  return true;
}

// No card for it: along the bottom of the screen.
async function bottom(X) {
  const { C, S, P, ctx } = X, y = innerHeight - 2, w = innerWidth;
  Object.assign(X, { y, l: 0, r: w });
  if (P.scene === "making") { // the maker with something big under a cloth; one ear rises under it
    const who = C.actor(S.maker, "maker", { speed: 30, n: 4, dress: (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, sweat: false, mouth: [6, 14] }) });
    who.still = null;
    who.carry = Q.walk;
    const cloth = C.actor(S.cloth, "cloth");
    const at = (x) => [x, y - 6];
    C.place(who, w - 30, y, -1);
    C.place(cloth, ...at(w - 62), 1);
    C.pose(cloth, 2, 1);
    for (const a of [who, cloth]) { a.el.style.opacity = "1"; X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 }); }
    const walk = async (x) => {
      const x0 = who.x, ms = (Math.abs(x - x0) / 30) * 1000;
      C.pose(who, { from: Q.walk, n: 4, ms: 800 }, -1);
      who.x = x;
      const r = await Promise.all([C.move(who.el, [C.at(who, x0, y), C.at(who, x, y)], ms), C.move(cloth.el, [C.at(cloth, ...at(x0 - 32)), C.at(cloth, ...at(x - 32))], ms)]);
      C.pose(who, Q.walk, -1);
      return r.every(Boolean);
    };
    await must(walk(Math.round(w * 0.62)));
    for (let i = 3; i <= 6; i++) { C.pose(cloth, i, 1); cloth.el.dataset.rise = i - 2; await must(C.wait(700)); }
    await must(C.wait(900));
    for (const i of [4, 2]) { C.pose(cloth, i, 1); await must(C.wait(300)); }
    for (const a of [who, cloth]) X.run.later(((w * 0.62 - 60) / 30) * 1000 - 900, () => { if (!C.halted) fade(X, a, 1, 0, 900); });
    await must(walk(60));
    return true;
  }
  const M = Object.fromEntries(["troll", "owl", "hare"].map((k) => [k, masker(X, k)]));
  X.speed = Math.max(40, w / 11);
  const halt = Math.round(w * 0.28), order = ["hare", "owl", "troll"];
  X.r = w;
  await Promise.all(order.map((k, i) => must(enter(X, M[k], halt + i * 60, i && (P.fog ? 3000 : 2200) + i * (60 / X.speed) * 1000)))); // behind the hare, whose ears come first
  for (const k of order) { C.pose(M[k], F.back, -1); }
  await must(C.wait(900));
  for (const k of order) { C.pose(M[k], F.front, -1); }
  await must(C.wait(900));
  for (const k of order) C.pose(M[k], F.stand, -1);
  await must(C.wait(500));
  await Promise.all(order.map((k, i) => must(C.wait(i * 250).then((ok) => ok && goOff(X, M[k], 20)))));
  await must(C.wait(800));
  return true;
}

// The cards of a sequence: the one the scene is on, and another for the two children.
function cardsFor(run, scene) {
  const all = DECOR.forPass(run.owner), need = scene === "making" ? 240 : 200, room = scene === "making" ? 66 : 74;
  const fit = blankFirst(byTop(all, (c) => c.width >= need && c.room >= room && c.top < innerHeight - 4), { w: 240, up: room });
  const wide = scene === "making" ? fit : [...fit.filter((c) => c.width >= 348), ...fit.filter((c) => c.width < 348)];
  const card = wide[0] || null;
  // the children's card: the nearest other row, one with room above it first
  const other = card && scene === "parade" ? blankFirst(byTop(all, (c) => c.el !== card.el && c.width >= 90 && c.room >= 50 && c.top < innerHeight - 4 && Math.abs(c.top - card.top) > 30)
    .sort((a, b) => Math.abs(a.top - card.top) - Math.abs(b.top - card.top)), { w: 60, up: 40 })[0] || null : null;
  return { card, other };
}

async function knutmasso(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "kmDate", { seq: 0 });
  const night = sceneOf(ctx).length > 1;
  const P = planOf(ctx, night ? D.seq : 0);
  if (night) D.seq += 1;
  const S = sprites(), { card, other } = cardsFor(run, P.scene);
  return castPass(run, { legs: card ? [cardLeg(card, -1, 14)] : null, stand: null }, async (C) => {
    const X = { run, ctx, P, S, C, D, look: LOOKS.of(ctx), prints: [], speed: 52 };
    const sweep = () => { X.prints.forEach((el) => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" })); run.later(520, () => X.prints.forEach((el) => el.remove())); };
    try {
      if (card) {
        world(X, card);
        X.speed = Math.max(52, card.width / 7.5);
        if (P.scene === "making") await making(X);
        else await (P.scene === "prize" ? prize : parade)(X, stageOn(card.width), other);
      } else await bottom(X);
    } finally { if (C.halted) X.prints.forEach((el) => el.remove()); else sweep(); }
    return true;
  });
}

defineSeason({
  id: "knutmasso-se",
  name: "Knutmasso",
  since: "0.3.7",
  aka: ["Knutsmasso", "Knutsmäss"],
  cultures: ["sweden"],
  date: DATE.fixed(1, 13),
  region: "Uppland",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: knutmasso,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "the hare's mask", select: '[data-sf-actor="hare"]' },
  },
  internals: { ART, SHEETS, FOLK, MAKER, HEADS, HAT, FLAP, PIECES, WHISK, CLOTH, PRINTS, F, H, Q, sceneOf, planOf, stageOn, sprites },
});
