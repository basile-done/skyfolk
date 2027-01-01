// mladenci-rs: Mladenci, 22 March (Serbia: the newlyweds' day; forty honey buns, one missing, presents for the new home that are all vases)
//
// One kitchen on one card, one decoration as wide as the card: the oven at one
// end, the table, the house door and the step beyond it. A scene is a pure
// function of its time: state(scene, t, lay, wx, again) → who is where, what
// each hand does, and the things; layers() turns that into pictures. A thing
// in a hand is placed from the hand's own position, so it never leaves it.
// Cards of 180 to 300 px show the oven and half a table, or half a table and
// the door. With no card for it, a walk along the bottom of the screen.
//
// By time of day (sceneOf): small hours "dough", dawn "glass", morning "honey"
// then "door" and "postman" in turn, afternoon "gifts" then "board" and
// "postman" in turn, dusk "vases", night "half" then "lamp".

const ML_PAL = {
  ...PAL, S: "#d99a74", P: "#e98f86", m: "#a86b45", M: "#7f4e2e",
  B: "#4a76c0", C: "#345691", A: "#f2f0e8", J: "#2f8f7f", K: "#e9e2c8",
  D: "#e8d2a0", L: "#f3c45a", R: "#c4362f", Q: "#8f2420", G: "#3f9a50", H: "#2c6c38",
  E: "#ee8a2c", F: "#b4601a", N: "#31447a", O: "#202d52", V: "#8a55b0", W: "#613b80",
  T: "#989ea9", U: "#6b7079", Y: "#e8c02c", Z: "#ac8812", I: "#2f6249", i: "#1f4332",
  h: "#c0542a", z: "#b9bdc4", q: "#3a3f4b",
  c: "#efe6cc", j: "#383b42", x: "#f1e3bc", f: "#dc9c3c", t: "#a2641f", p: "#f29a12",
  1: "#aab2bc", 2: "#e6ebf0", 3: "#bfe0f5", 4: "#d3e3f5", 5: "#7f97b8",
  6: "#232c4d", 7: "#e4a98c", 8: "#9fcdf0", 9: "#d98a62", 0: "#8d97a5",
};
const FLOOR = 52, TABLE_Y = 42, BOARD_Y = 19, DIP = 5;

// the wall's tint starts here; the lamp's plate is screwed to it
const WALL_TOP = 12;
// ---- the people
const WHO = {
  wife: { h: 30, hw: 11, skin: "s", hair: "a", style: "tied", top: "B", shade: "C", legs: "S", skirt: true, apron: true },
  man: { h: 30, hw: 11, skin: "s", hair: "k", style: "curls", top: "J", shade: "J", legs: "q", stripes: "K", ears: true, thin: true },
  pj: { h: 30, hw: 11, skin: "s", hair: "k", style: "curls", top: "D", shade: "L", legs: "D", cuffs: "L", ears: true, thin: true },
  girl: { h: 25, hw: 9, skin: "s", hair: "y", style: "plaits", top: "R", shade: "Q", legs: "q", coat: true },
  boy: { h: 23, hw: 9, skin: "m", hair: "k", style: "short", top: "G", shade: "H", legs: "N", coat: true },
  tiny: { h: 19, hw: 9, skin: "s", hair: "b", style: "short", top: "E", shade: "F", legs: "a", coat: true, hat: true },
  post: { h: 30, hw: 11, skin: "s", hair: "z", style: "short", top: "N", shade: "O", legs: "O", coat: true, beard: "z", cap: true, bag: true },
  godma: { h: 29, hw: 11, skin: "s", hair: "a", style: "curls", top: "V", shade: "W", legs: "q", coat: true, stout: true },
  godpa: { h: 30, hw: 11, skin: "s", hair: "k", style: "bald", top: "T", shade: "U", legs: "q", coat: true, moustache: "k" },
  friend: { h: 32, hw: 11, skin: "s", hair: "h", style: "short", top: "Y", shade: "Z", legs: "N", coat: true, beard: "h" },
  aunt: { h: 29, hw: 11, skin: "s", hair: "A", style: "crop", top: "I", shade: "i", legs: "q", coat: true },
};
const headTop = (who) => FLOOR - WHO[who].h + 1;
const shoulderY = (who) => headTop(who) + WHO[who].hw + 1;
const halfW = (who) => (WHO[who].hw === 11 ? 4 : 3);
WHO.tinyBare = { ...WHO.tiny, hat: false };
const skinShade = (s) => (s === "m" ? "M" : "S");

// Heads, 17 × 17, the head's top on row 3. FACES: how the face is turned.
const FACES = ["open", "shut", "left", "right", "up", "down", "cheeks", "full", "laugh", "bite", "nose", "noseShut", "lick", "bliss"];
function head(who, face) {
  const p = WHO[who], g = grid(17, 17), [P, L, V] = pen(g), c = 8, y0 = 3, w = p.hw, r = w >> 1, s = p.skin, hair = p.hair;
  const widths = w === 11 ? [5, 9, 11, 11, 11, 11, 11, 11, 11, 9, 5] : [5, 7, 9, 9, 9, 9, 9, 7, 5];
  widths.forEach((n, i) => L(c - (n >> 1), c + (n >> 1), y0 + i, s));
  const back = face === "up" || face === "full" || face === "bliss";
  if (p.ears) for (const d of [-1, 1]) { V(c + d * (r + 1), y0 + 4, y0 + 7, s); P(c + d * (r + 1), y0 + 5, "S"); V(c + d * (r + 2), y0 + 5, y0 + 6, s); }
  // full cheeks: they stand well out of the face, pink
  if (face === "cheeks" || face === "full") for (const d of [-1, 1]) { V(c + d * (r + 1), y0 + 6, y0 + 10, s); V(c + d * (r + 2), y0 + 7, y0 + 9, s); L(c + d * (r + 1), c + d * (r + 2), y0 + 8, "P"); P(c + d * r, y0 + 9, s); }
  // hair; laid back, the crown goes out of sight and the chin comes up
  const top = back ? 1 : 2;
  if (p.style !== "bald") {
    L(c - 2, c + 2, y0, hair); L(c - r + 1, c + r - 1, y0 + 1, hair);
    if (top > 1) L(c - r, c + r, y0 + 2, hair);
    V(c - r, y0 + 2, y0 + (back ? 6 : 4), hair); V(c + r, y0 + 2, y0 + (back ? 6 : 4), hair);
  } else { V(c - r, y0 + 4, y0 + 6, hair); V(c + r, y0 + 4, y0 + 6, hair); P(c - 2, y0 + 1, "n"); }
  if (p.style === "tied") { L(c - 2, c + 2, y0 - 1, hair); L(c - 1, c + 1, y0 - 2, hair); P(c, y0 - 2, "b"); for (const d of [-1, 1]) { V(c + d * (r + 1), y0 + 4, y0 + 12, hair); V(c + d * r, y0 + 5, y0 + 8, hair); } }
  if (p.style === "curls") for (let x = -r; x <= r; x += 2) { P(c + x, y0 - (Math.abs(x) < r ? 1 : -1), hair); if (!back) P(c + x, y0 + 2, hair); }
  if (p.style === "curls") for (const d of [-1, 1]) { P(c + d * (r + 1), y0 + 2, hair); P(c + d * (r + 1), y0 + 3, hair); }
  if (p.style === "plaits") { for (const d of [-1, 1]) { for (let y = 4; y <= 12; y++) { const x = c + d * (r + 2); if (y % 3 === 0) P(x, y0 + y, "t"); else L(x - 1, x + 1, y0 + y, hair); } L(c + d * (r + 2) - 1, c + d * (r + 2) + 1, y0 + 13, "r"); } }
  if (p.style === "crop") { V(c - r - 1, y0 + 2, y0 + 7, hair); V(c + r + 1, y0 + 2, y0 + 7, hair); if (!back) L(c - r, c, y0 + 3, hair); }
  // the cap goes back with the head, so that the eyes stay clear of it
  if (p.cap) { const u = back ? 1 : 0; L(c - 3, c + 3, y0 - 1 - u, "N"); L(c - r, c + r, y0 - u, "N"); L(c - r, c + r, y0 + 1 - u, "N"); L(c - r - 1, c + r + 1, y0 + 2 - u, "O"); }
  if (p.hat) { P(c, y0 - 3, "A"); L(c - 1, c + 1, y0 - 2, "A"); L(c - 3, c + 3, y0 - 1, "B"); L(c - r, c + r, y0, "B"); L(c - r, c + r, y0 + 1, "A"); }
  // the face
  const small = w === 9;
  const look = face === "left" ? -2 : face === "right" || face === "lick" ? 2 : 0;
  const floury = face === "nose" || face === "noseShut";
  const ey = y0 + (back ? 3 : face === "down" ? (small ? 5 : 6) : small ? 4 : 5), my = y0 + (back ? 7 : face === "down" || floury ? (small ? 8 : 9) : small ? 6 : 8);
  for (const d of [-1, 1]) {
    const x = c + d * 2 + look;
    if (face === "shut" || face === "noseShut" || face === "laugh" || face === "bite" || face === "bliss") L(x - (d > 0 ? 0 : 1), x + (d > 0 ? 1 : 0), ey + 1, "k");
    else V(x, ey, ey + 1, "k");
  }
  P(c - r + 1, my - 1, "P"); P(c + r - 1, my - 1, "P");
  if (p.beard) { for (let y = my - 1; y <= y0 + w; y++) L(c - r + (y > y0 + w - 2 ? 2 : 0), c + r - (y > y0 + w - 2 ? 2 : 0), y, p.beard); L(c - 2 + look, c + 2 + look, my - 1, p.beard); L(c - 1 + look, c + 1 + look, my, s); }
  if (face === "laugh" || face === "bite") { L(c - 1 + look, c + 1 + look, my, "d"); L(c - 1 + look, c + 1 + look, my + 1, "d"); }
  else if (face === "lick") { L(c - 1 + look, c + look, my, "d"); P(c + 1 + look, my, "r"); P(c + 1 + look, my + 1, "r"); }
  else if (face === "full") P(c + look, my, "d");
  else L(c - 1 + look, c + 1 + look, my, "d");
  if (face === "cheeks" || face === "full") { V(c + 2, my, my + 1, "p"); P(c + 1, my + 1, "n"); }
  // flour on the nose only: skin stays between it and each eye
  if (floury) { P(c, ey + 1, "n"); L(c - 1, c + 1, ey + 2, "n"); }
  if (back) { L(c - 1, c + 1, y0 + w, s); L(c - 1, c + 1, y0 + w - 1, "S"); }
  if (p.moustache) { L(c - 3 + look, c + 3 + look, my - 1, p.moustache); P(c - 3 + look, my, p.moustache); P(c + 3 + look, my, p.moustache); }
  return out(g);
}
// The hood of a rain coat, over the head, the face left open.
function hood(who) {
  const p = WHO[who], g = grid(17, 17), [P, L, V] = pen(g), c = 8, y0 = 3, r = p.hw >> 1;
  L(c - 2, c + 2, y0 - 2, p.top); L(c - r + 1, c + r - 1, y0 - 1, p.top); L(c - r, c + r, y0, p.top); L(c - r - 1, c + r + 1, y0 + 1, p.top);
  L(c - r - 1, c + r + 1, y0 + 2, p.shade);
  for (const d of [-1, 1]) { V(c + d * (r + 1), y0 + 3, y0 + p.hw - 1, p.top); V(c + d * r, y0 + 3, y0 + 4, p.top); P(c + d * r, y0 + p.hw - 1, p.top); }
  return out(g);
}
// Bodies, 19 wide, from the neck to the feet. Frames: 0 standing, 1 and 2 the
// two steps, 3 a knee up, 4 sitting (no legs seen), 5 the wind in the cloth.
function body(who, frame, coat) {
  const p = WHO[who], hh = p.h - p.hw, g = grid(19, hh), [P, L, V] = pen(g), c = 9;
  const legH = who === "tiny" ? 4 : p.h < 28 ? 7 : 9, hip = hh - legH - 1;
  const w = p.stout ? 6 : p.thin ? 3 : halfW(who);
  if (frame !== 4) for (const d of [-1, 1]) {
    const spread = frame === 1 ? 4 : frame === 2 ? 1 : 2;
    for (let y = hip; y < hh - 1; y++) {
      const k = (y - hip) / Math.max(1, hh - 2 - hip), x = Math.round(c + d * (2 + (spread - 2) * k));
      if (frame === 3 && d > 0 && y > hip + 4) continue;
      L(x - (d < 0 ? 1 : 0), x + (d > 0 ? 1 : 0), y, p.legs);
    }
    if (frame === 3 && d > 0) { L(c + 2, c + 5, hip + 3, p.legs); L(c + 4, c + 5, hip + 4, "k"); continue; }
    const x = c + d * spread; L(x - (d < 0 ? 2 : 0), x + (d > 0 ? 2 : 0), hh - 1, "k");
  }
  for (let y = 0; y <= hip; y++) {
    const n = y === 0 ? Math.min(w, 3) : p.stout && y > 2 ? w : y === 1 ? w - (p.stout ? 1 : 0) : w;
    L(c - n, c + n, y, p.stripes && y % 3 === 1 ? p.stripes : p.top);
    if (!p.stripes) L(c + n - 1, c + n, y, p.shade);
  }
  if (p.skirt) for (let y = hip - 1; y <= hip + 5; y++) { const n = w + Math.min(2, y - hip + 2); L(c - n, c + n, y, p.top); L(c + n - 1, c + n, y, p.shade); }
  if (p.apron) { for (let y = 4; y <= hip + 4; y++) L(c - 2, c + 2, y, "A"); L(c - 3, c + 3, hip - 2, "K"); V(c - 3, 1, 3, "A"); V(c + 3, 1, 3, "A"); }
  if (p.coat && coat) { for (let y = hip + 1; y <= hip + 3; y++) L(c - w - 1, c + w + 1, y, p.top); L(c + w, c + w + 1, hip + 2, p.shade); V(c, 1, hip + 3, p.shade); for (let y = 2; y < hip; y += 3) P(c + 1, y, "K"); }
  if (p.cuffs) { L(c - 1, c + 1, 0, p.cuffs); V(c, 1, hip, p.cuffs); }
  // the coat's skirt blows out, below the hands
  if (frame === 5) for (let y = hip - 1; y <= hip + 4 && y < hh; y++) { const n = Math.min(c - w - 1, y - hip + 3); L(c - w - n, c - w, y, p.top); L(c - w - n, c - w - n + 1, y, p.shade); }
  if (p.bag) { for (let i = 0; i <= hip; i++) P(c - w + Math.round((i * (2 * w)) / Math.max(1, hip)), i, "b"); for (let y = hip - 2; y <= hip + 3; y++) L(c + 1, c + 7, y, y === hip - 2 ? "a" : "b"); P(c + 4, hip, "y"); }
  // leaning: the shoulders go over to the side, the feet stay
  if (frame === 6) g.forEach((row, y) => { const n = leanAt(who, y); if (n) g[y] = [...Array(n).fill("."), ...row.slice(0, row.length - n)]; });
  return out(g);
}
const LEAN_PX = 4;
const leanAt = (who, y) => Math.max(0, Math.min(LEAN_PX, Math.round((1 - y / (WHO[who].h - WHO[who].hw - 1)) * (LEAN_PX + 1))));

// The arms: where a hand is from its shoulder, [out to its own side, down].
const HANDS = {
  rest: [2, 9], hip: [1, 6], hold: [-1, 5], chest: [-2, 3], lap: [-2, 8], fwd: [9, 1], fwdUp: [8, -5], fwdDown: [8, 5], far: [11, -1], farDown: [10, 7],
  table: [5, 7], low: [3, 11], near: [3, 2], up: [2, -13], cheer: [7, -9], head: [1, -5], mouth: [-3, -2], lips: [-1, -1], shoulder: [-2, -1], side: [8, 4],
  under: [1, 6], serve: [10, 13], across: [-7, 6], acrossFar: [-11, 5], out: [11, 3], ear: [6, -5],
  reachUp: [14, -9], meet: [-11, -2], tuck: [-15, -7], handDown: [-12, 9], bag: [-7, 8],
  push1: [1, 2], push2: [5, 2], push3: [9, 2], push4: [13, 2], pull1: [9, -3], pull2: [12, -4], pull3: [15, -4], keep: [-11, -3], take: [3, -4], pillow: [-9, 3],
  corner: [5, 1], cornerUp: [5, -3], pat: [9, -3], patUp: [9, -5], press: [0, 3], pressDown: [0, 5], deep: [10, 11],
  point: [10, -3], pointBun: [7, -5], grab: [0, 3], brk1: [5, 0], brk2: [9, 0], brk3: [12, 0], brk4: [15, 0],
  keepLow: [-11, 0], takeLow: [3, 0], leanIn: [-1, 2], leanR: [-7, 2], eat: [-4, -1],
  pick: [4, 5], lift: [4, -6], over: [-13, -2], into: [-15, 3], towel: [-9, 2], aside: [6, 8], reachIn: [-13, 4], pocket: [-1, 9],
};
// the smallest one's arms are short
const reachOf = (who, name) => (who.startsWith("tiny") ? HANDS[name].map((v) => Math.round(v * 0.6)) : HANDS[name]);
const HN = Object.keys(HANDS);
function arm(who, name, d, short) {
  const p = WHO[who], g = grid(35, 39), [P] = pen(g), o = 17, oy = 19, [out_, dy] = reachOf(who, name), hx = d * out_, hy = dy;
  const len = who.startsWith("tiny") ? 7 : 12, dist = Math.hypot(hx, hy), bend = dist < len ? Math.sqrt((len / 2) ** 2 - (dist / 2) ** 2) : 0;
  let nx = dist ? -hy / dist : d, ny = dist ? hx / dist : 0;
  if (nx * d + ny * 0.7 < 0) { nx = -nx; ny = -ny; }
  const ex = Math.round(hx / 2 + nx * bend), ey = Math.round(hy / 2 + ny * bend);
  const fore = short ? p.skin : p.top, fore2 = short ? skinShade(p.skin) : p.shade;
  line(g, o, oy, o + ex, oy + ey, p.top); line(g, o + d, oy, o + ex + d, oy + ey, p.shade); line(g, o, oy + 1, o + ex, oy + ey + 1, p.top);
  line(g, o + ex, oy + ey, o + hx, oy + hy, fore); line(g, o + ex, oy + ey + 1, o + hx, oy + hy + 1, fore2);
  if (p.cuffs) P(o + Math.round((ex + hx * 2) / 3), oy + Math.round((ey + hy * 2) / 3), p.cuffs);
  for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(o + hx + a - (d < 0 ? 1 : 0), oy + hy + b, a === 1 && b === 1 ? skinShade(p.skin) : p.skin);
  return out(g);
}
const armFrame = (name, d) => HN.indexOf(name) * 2 + (d > 0 ? 1 : 0);

// ---- the things
const make = (w, h, f) => { const g = grid(w, h); f(...pen(g), g); return out(g); };
const BUN = [["x", "x", "x"], ["x", "t", "x"], ["f", "f", "t"], ["p", "f", "t"]].map(([hi, mid], i) => (i < 2
  ? [`${hi}${mid}${hi}`, "lxl".replace(/x/g, "x")] : i === 2 ? ["fff", "tft"] : ["pnp", "tpt"]));
// The chicken: a round body, a head with an eye and a beak, a tail.
const CHICK = [["x", "l", "x"], ["f", "t", "f"], ["p", "t", "n"]].map(([a, b, hi]) => [
  "....aa.", "a..akar", "aa.aaa.", "baahaa.", ".bbbb..",
].map((row) => row.replace(/a/g, a).replace(/b/g, b).replace(/h/g, hi)));
const TRAY = [make(35, 17, (P, L, V) => { for (let y = 0; y < 17; y++) L(y < 8 ? 1 : 0, y < 8 ? 33 : 34, y, "j"); L(1, 33, 0, "1"); L(0, 34, 16, "U"); V(0, 8, 15, "U"); V(34, 8, 15, "U"); })];
// The tray held or lying flat: with no buns, with the full load, with one row.
// (frame 3: the raw rounds on their way to the oven)
const FLAT = [0, 1, 2, 3].map((k) => make(27, 4, (P, L) => { L(0, 26, 2, "j"); L(1, 25, 3, "U"); P(0, 1, "1"); P(26, 1, "1"); if (k) for (let x = 2; x <= 23; x += 3) { L(x, x + 1, 1, k === 3 ? "x" : "f"); P(x, 0, k === 1 ? "f" : k === 3 ? "x" : "."); P(x + 1, 0, k === 3 ? "D" : "p"); } }));
// the tray end on, as it goes into the oven
const FLATN = make(13, 4, (P, L) => { L(0, 12, 2, "1"); L(1, 11, 3, "U"); for (const x of [1, 5, 9]) { L(x, x + 2, 1, "x"); P(x + 1, 0, "x"); } });
// the empty tray on the night table, tilted a little towards us
const TRAYN = make(31, 5, (P, L) => { L(1, 29, 0, "1"); L(0, 30, 1, "j"); L(0, 30, 2, "j"); L(0, 30, 3, "j"); L(0, 30, 4, "U"); P(0, 1, "U"); P(30, 1, "U"); });
const OVEN = [0, 1, 2].map((k) => make(20, 14, (P, L, V) => {
  for (let y = 0; y < 14; y++) L(0, 19, y, y === 0 ? "1" : "2");
  L(2, 3, 2, "k"); L(6, 7, 2, "k"); L(15, 17, 2, "R");
  for (let y = 4; y <= 11; y++) L(3, 16, y, k === 1 ? "E" : "q");
  if (k === 1) { L(4, 15, 9, "L"); L(5, 14, 10, "L"); }
  L(3, 16, 4, "1"); L(2, 17, 13, "U");
  if (k === 2) { for (let y = 4; y <= 10; y++) L(3, 16, y, "k"); L(1, 18, 11, "1"); L(1, 18, 12, "2"); }
}));
const BOWL = [0, 1, 2, 3].map((k) => make(20, 13, (P, L) => {
  const top = 3 - Math.min(2, k === 3 ? 0 : k);
  for (let y = top; y <= 5; y++) { const n = 5 + Math.min(3, y - top); L(10 - n, 9 + n, y, "A"); }
  L(7, 9, top, "n"); P(12, top + 2, "K"); L(4, 6, 5, "K");
  if (k === 3) { for (let y = 0; y <= 4; y++) L(13 + Math.max(0, 2 - y), 19 - Math.max(0, y - 2), y, "A"); L(12, 16, 5, "x"); L(13, 17, 4, "K"); }
  L(1, 18, 6, "c"); L(1, 18, 7, "c"); L(2, 17, 8, "c"); L(3, 16, 9, "c"); L(4, 15, 10, "l"); L(5, 14, 11, "c"); L(6, 13, 12, "l");
}));
const vase = (k) => [
  [".BBBBB.", "..BgB..", "..BgB..", "..BgB..", ".BBgBB.", ".BgBBC.", ".BgBBC.", ".BBBBC.", "..BBC.."],
  [".YYYYY.", "..YYZ..", ".YYYYZ.", "YYnYYYZ", "YYnYYYZ", "YYYYYYZ", ".YYYYZ.", "..ZZZ.."],
  ["GGGGG..", ".GGH...", "..GGH..", "..GGH..", ".GGGH..", ".GGGGH.", "..GGGGH", "...GGH.", "..HHH.."],
][k];
// a table under a plain cloth that hangs to the floor: whoever stands behind it
// is seen from the waist up
const CLOTHED = (w) => make(w, 11, (P, L) => {
  L(0, w - 1, 0, "l"); L(0, w - 1, 1, "l"); L(0, w - 1, 2, "b");
  for (let y = 3; y < 11; y++) { L(1, w - 2, y, y === 8 ? "r" : "K"); for (let x = 7; x < w - 3; x += 9) P(x, y, "A"); }
});
const PARCEL = [["..RR.RR..", "...RRR...", "....L....", "...LLL...", "...RRR...", "..RRRRQ..", "..RRRRQ..", "..RRRRQ..", "..RRRRQ..", "..RRRRQ..", "..RRRRQ..", "...QQQ..."]];
const PAPER = [["..R...R....", ".RRRRRQRR..", "RRQRRRRRQR.", ".QRRRQRRRRR"], [".....", "RRRRR", "RQRQR", "QQQQQ"], ["RRR", "QRQ"]];
const BOARD = [0, 1].map((k) => make(66, 14, (P, L, V) => {
  for (let x = 0; x < 66; x++) { const y = k ? Math.round((x * 8) / 65) : 4; P(x, y, "l"); P(x, y + 1, "b"); }
  for (const [x, d] of [[5, 1], [60, -1]]) { const y = (k ? Math.round((x * 8) / 65) : 4) + 2; V(x, y, y + 3, "q"); L(Math.min(x, x + d * 3), Math.max(x, x + d * 3), y, "q"); P(x + d, y + 2, "q"); P(x + d * 2, y + 1, "q"); }
}));
const LEAN = [make(12, 30, (P, L, V, g) => { for (let i = 4; i <= 9; i++) line(g, i, 0, i - 4, 29, i === 4 || i === 9 ? "b" : "l"); for (const y of [4, 19]) { const x = 10 - Math.round((y * 4) / 29); for (let j = 0; j < 4; j++) L(x, x + 3 - j, y + j, "q"); } })];
const PLATE = [make(15, 4, (P, L) => { L(0, 14, 2, "A"); L(2, 12, 3, "K"); for (const x of [1, 4, 7]) { L(x, x + 2, 1, "f"); P(x + 1, 0, "p"); } }), make(15, 4, (P, L) => { L(0, 14, 2, "A"); L(2, 12, 3, "K"); for (const x of [2, 7, 10]) { L(x, x + 2, 1, "f"); P(x + 1, 0, "p"); } }), make(15, 4, (P, L) => { L(0, 14, 2, "A"); L(2, 12, 3, "K"); for (const x of [2, 7]) { L(x, x + 2, 1, "f"); P(x + 1, 0, "p"); } })];
// it hangs on a short rod from an iron plate screwed to the wall
const LAMP = [0, 1].map((k) => make(9, 12, (P, L, V) => { L(1, 7, 0, "q"); L(1, 7, 1, "j"); P(2, 0, "1"); P(6, 0, "1"); V(4, 2, 5, "q"); V(3, 2, 2, "q"); V(5, 2, 2, "q"); L(2, 6, 5, "I"); L(1, 7, 6, "I"); L(1, 7, 7, "I"); L(0, 8, 8, "i"); L(2, 6, 9, k ? "L" : "1"); if (k) { L(3, 5, 10, "y"); L(3, 5, 9, "n"); } }));
const DOOR = [0, 1].map((open) => make(17, 37, (P, L, V) => {
  for (let y = 0; y < 37; y++) { P(0, y, "b"); P(1, y, "l"); P(15, y, "l"); P(16, y, "b"); }
  L(0, 16, 0, "b"); L(1, 15, 1, "l");
  if (!open) { for (let y = 2; y < 37; y++) L(2, 14, y, "l"); for (const y of [4, 16, 20, 33]) L(4, 12, y, "b"); L(11, 12, 19, "y"); }
  else { for (let y = 2; y < 37; y++) L(2, 3, y, "l"); V(4, 3, 36, "b"); L(2, 14, 36, "1"); }
}));
const SKY = [6, 7, 8, 8, 9, 6, 0].map((s) => make(13, 16, (P, L) => { for (let y = 0; y < 16; y++) L(0, 12, y, y === 0 || y === 15 ? "b" : String(s)); for (let y = 0; y < 16; y++) { P(0, y, "b"); P(12, y, "b"); } L(1, 11, 8, "l"); for (let y = 1; y < 15; y++) P(6, y, "l"); }));
const PANE = ["rain", "snow", "fog", "frost", "sill", "open", "moon"].flatMap((k) => [0, 1].map((f) => make(19, 18, (P, L, V) => {
  if (k === "rain") for (const [x, y] of [[4, 3], [9, 5], [6, 11], [11, 12], [4, 13], [10, 2]]) V(x, y + f, y + f + 2, "2");
  if (k === "snow") for (const [x, y] of [[4, 3], [9, 5], [6, 11], [11, 12], [4, 14], [10, 2]]) L(x + f, x + f + 1, y + f, "n");
  if (k === "fog") for (let y = 2; y < 15; y++) L(4, 14, y, (y + f) % 4 ? "z" : "2");
  if (k === "frost") for (const [x, y, dx, dy] of [[4, 2, 1, 1], [14, 2, -1, 1], [4, 14, 1, -1], [14, 14, -1, -1]]) for (let i = 0; i < 3; i++) { P(x + dx * i, y, "4"); P(x, y + dy * i, "4"); P(x + dx, y + dy, "n"); }
  if (k === "sill") { L(2, 16, 16, "4"); L(3, 15, 15, "n"); L(4, 7, 14, "n"); }
  if (k === "open") for (let y = 0; y < 18; y++) { L(0, 2, y, y === 0 || y === 17 || y === 8 ? "b" : "3"); P(0, y, "b"); }
  if (k === "moon") { L(11, 13, 3, "2"); L(12, 13, 4, "2"); L(11, 13, 5, "2"); P(5 + f, 6, "n"); P(9, 12, "n"); }
})));
const PANES = ["rain", "snow", "fog", "frost", "sill", "open", "moon"];
const STEAMY = [[".55555.", "5444445", "544n445", ".55555.", "......."], ["..555..", ".54445.", "544n445", "5444445", ".55555."]];
const CAP = [["...44444...", ".44nnnnn44.", "4nnnnnnnnn4", "5.........5"]];
const THREAD_MAX = 18, threadFrame = (n, sag) => (n - 2) * 4 + sag;
// every frame of a sprite the same size: the smaller ones stand on the same
// foot, in the middle
const same = (frames) => {
  const w = Math.max(...frames.map((f) => f[0].length)), h = Math.max(...frames.map((f) => f.length));
  return frames.map((f) => [...blank(w, h - f.length), ...f.map((r) => (".".repeat((w - r.length) >> 1) + r).padEnd(w, "."))]);
};
const art = (frames, o) => ({ frames: same(frames), pal: ML_PAL, ...o });
const bare = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(WHO).filter((who) => who !== "tinyBare").flatMap((who) => {
    const p = WHO[who], heads = FACES.map((f) => head(who, f));
    return [
      [`${who}Head`, art(heads)],
      [`${who}Body`, art([0, 1, 2, 3, 4, 5, 6].map((f) => body(who, f, true)))],
      [`${who}Arm`, art(HN.flatMap((n) => [arm(who, n, -1, false), arm(who, n, 1, false)]))],
      [`${who}Bare`, art(HN.flatMap((n) => [arm(who, n, -1, true), arm(who, n, 1, true)]))],
      ...(p.coat ? [[`${who}Shirt`, art([0, 1, 2, 3, 4, 5, 6].map((f) => body(who, f, false)))], [`${who}Hood`, art([hood(who)])]] : []),
      ...(p.hat ? [[`${who}Uncap`, art(FACES.map((f) => head("tinyBare", f)))]] : []),
    ];
  })),
  bun: bare(BUN), chick: art(CHICK), tray: art(TRAY), flat: art(FLAT), oven: art(OVEN), bowl: art(BOWL),
  table: art([CLOTHED(75)]),
  tableS: art([CLOTHED(46)]),
  chair: art([make(13, 24, (P, L, V) => { L(0, 12, 0, "b"); L(0, 12, 1, "l"); L(0, 12, 5, "b"); V(0, 0, 23, "b"); V(12, 0, 23, "b"); L(0, 12, 14, "b"); })]),
  dough: art([make(14, 3, (P, L) => { L(1, 12, 0, "x"); L(0, 13, 1, "x"); L(0, 13, 2, "K"); })]),
  glass: art([["33333", "3.n.3", "3.n.3", "3...3", "33333", "2...2"]]),
  ball: art([[".xx.", "xnxx", "xxxx", ".xx."], [".x.", "xxx", ".x."]]),
  fork: art([["1.1.1", "1.1.1", "11111", "..1..", "..b..", "..b.."]]),
  driver: art([["..1..", "..1..", "..1..", ".rrr.", ".rrr.", ".rrr."]]),
  spoons: art([["ll.....ll", "lbl...lbl", "lbl...lbl", "ll.....ll", ".l.....l.", "..l...l..", "...l.l...", "....l...."]]),
  brush: art([["..b..", "..b..", "..b..", "..b..", ".111.", ".lll.", ".lll.", ".ppp."], [".ppp.", ".lll.", ".lll.", ".111.", "..b..", "..b..", "..b..", "..b.."]]),
  jar: art([[".bbbb.", "333333", "pppppp", "pnpppp", "pppppp", "pppppp", ".3333."]]),
  blue: art([vase(0)]), yellow: art([vase(1)]), green: art([vase(2)]), parcel: art(PARCEL), paper: art(PAPER),
  towel: art([["AAAAA", "ArrrA", "AAAAA", "AAAAA", "ArrrA", "AAAAA", "A.A.A"], ["...AAAA", "..AArAA", ".AArrAA", "AAAAAA.", ".AAA...", "..AA..."]]),
  shawl: art([["..RRRRRRRRRRR..", ".RRLRRLRRLRRRR.", "RRRRR.....RRRRR", "RRQR.......RQRR", ".RR.........RR.", ".L...........L."], ["RRRRRRR", "RLRRLRR", "RRRRRRR", "RRQRRQR", "RRRRRRR", "L.L.L.L"]]),
  board: art(BOARD), lean: art(LEAN), plate: art(PLATE), lamp: art(LAMP), door: art(DOOR), sky: art(SKY), pane: bare(PANE),
  postbox: art([["lllyll.", "llllllb", "yyyyyyy", "lllyllb", "lllyllb", "bbbbbbb"]]),
  pencil: art([["yyyyyk", "......"], [".y", ".y", ".y", ".y", "rk"], ["k...", "y...", ".y..", ".y..", "..y.", "..y.", "...r"]]),
  flatN: art([FLATN]), trayN: art([TRAYN]),
  bagfront: art([["aaaaaaa", "bbbbbbb", "bbbbbbb", "bbbybbb", "bbbbbbb"]]),
  knee: art([["..BBBB", ".BBBBC", "SSBBC.", "SS....", ".S....", "kk...."]]),
  bite: art([[".fpf.", "fpnpf", "tfffp", ".ttt."], ["..pf.", ".pnpf", ".fffp", "..tt."]]),
  half: art([["fp.", "xfp", "xff", "tt."], [".pf", "pfx", "ffx", ".tt"]]),
  // one pixel thin, and it hangs: every length, four depths
  thread: bare(Array.from({ length: THREAD_MAX - 1 }, (_, i) => i + 2).flatMap((n) => [0, 1, 2, 3].map((sag) => { const rows = Array.from({ length: 4 }, () => Array(n).fill(".")); for (let x = 0; x < n; x++) { const k = x / (n - 1); rows[Math.round(sag * 4 * k * (1 - k))][x] = x % 4 === 1 ? "y" : "p"; } return rows.map((r) => r.join("")); }))),
  puff: bare(STEAMY), cap: bare(CAP), flake: bare([[".nn.", "n4nn", "4..4"]]), streak: art([["..yyyy", "yyy..."], ["..aaaa", "aaa..."]]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const DUR = { dough: 16000, glass: 32000, honey: 38000, door: 32000, postman: 24000, gifts: 40000, board: 34000, vases: 28000, half: 28000, lamp: 18000, walk: 24000 };
const CELLS = [["dough"], ["glass"], ["honey", "door", "postman"], ["gifts", "board", "postman"], ["vases"], ["half", "lamp"]];
const sceneOf = (ctx) => CELLS[cell(ctx)];
// The n-th sequence of this part of the day, from 0: the first scene opens,
// the others take turns after it (at night the second is every later one).
const planOf = (ctx, n = 0) => { const l = sceneOf(ctx); return n === 0 || l.length === 1 ? l[0] : l[1 + ((n - 1) % (l.length - 1))]; };
function weatherOf(ctx) {
  const f = ctx.family, rain = f === "rain", storm = f === "storm" || f === "exceptional", snow = f === "snow", wind = windOf(ctx) >= 2;
  return { rain, storm, snow, wind, wet: rain || storm || snow, fog: f === "fog", freeze: ctx.band === "freezing", hot: ctx.temperature >= 25 };
}
const DRY = { rain: false, storm: false, snow: false, wind: false, wet: false, fog: false, freeze: false, hot: false };
const DOOR_SCENES = ["door", "postman", "gifts"];
// Where everything stands on a box W art px wide (the walk has no kitchen).
function layout(W, scene) {
  if (W >= 146) {
    const win = W >= 178, doorX = win ? 111 : 99;
    return { W, small: false, t0: 20, t1: 95, wife: 28, man: 84, tray: 54, oven: 0, win: win ? 96 : null, door: doorX, step: win ? [134, 148, 162] : [117, 128, 139] };
  }
  if (DOOR_SCENES.includes(scene)) return { W, small: true, t0: 0, t1: 46, wife: 9, man: 33, tray: 22, oven: null, win: null, door: W - 40, step: [W - 20, W - 7] };
  return { W, small: true, t0: 22, t1: 68, wife: 29, man: W - 12, tray: 50, oven: 0, win: null, door: null, step: [] };
}

// ---- moments
const during = (t, a, b) => t >= a && t < b;
const ease = (t, from, ms) => Math.max(0, Math.min(1, (t - from) / ms));
const mix = (a, b, k) => Math.round(a + (b - a) * k);
const move = (t, from, ms, a, b) => mix(a, b, ease(t, from, ms));
// A walk from x0 to x1: { x, step (a body frame), on }.
function walking(t, from, ms, x0, x1) {
  const on = during(t, from, from + ms) && x0 !== x1;
  return { x: move(t, from, ms, x0, x1), step: on ? 1 + (Math.floor(t / 220) % 2) : 0, on };
}
const msFor = (x0, x1, speed = 17) => Math.max(300, (Math.abs(x1 - x0) / speed) * 1000);
const person = (who, x, o) => ({ who, x, face: "open", l: "rest", r: "rest", step: 0, dy: 0, hx: 0, hy: 0, op: 1, z: 0, ...o });
// Where a hand is (the skin's middle), in art px.
function hand(p, side) {
  const d = side === "l" ? -1 : 1, [o, dy] = reachOf(p.who, p[side]);
  return { x: p.x + (p.lean || 0) + d * (halfW(p.who) + o), y: shoulderY(p.who) + p.dy + dy };
}

// Slot i of the tray (8 to a row), its bun's top left, the tray's middle at cx.
const TRAY_TOP = 38;
const slot = (i, cx) => ({ x: cx - 15 + (i % 8) * 4, y: TRAY_TOP + 1 + Math.floor(i / 8) * 3 });
function traySet(s, cx, { n = 40, gap = -1, raw = 0, honey = 0, pricked = null }) {
  s.thing("tray", "tray", 0, cx, TRAY_TOP + 16, 20);
  for (let i = 0; i < n; i++) if (i !== gap) { const q = slot(i, cx); s.put(`bun-${i}`, "bun", Math.floor(i / 8) < honey ? 3 : raw ? (pricked && !pricked(i) ? 0 : 1) : 2, q.x, q.y, 21); }
}
// the board's middle on a wide card: far enough from the lamp to show wall between
const BOARD_MID = 49;
const VX = (lay) => (lay.small ? [lay.t0 + 9, lay.t0 + 23, lay.t0 + 37] : [BOARD_MID - 20, BOARD_MID, BOARD_MID + 20]); // on the board
const TX = (lay) => (lay.small ? (lay.oven === null ? [8, 19, 30] : [lay.t0 + 9, lay.t0 + 20, lay.t0 + 31]) : [57, 66, 75]); // on the table
// the board's right-hand bracket, where the folded paper is wedged
const bracketX = (lay) => { const w = lay.small ? lay.t1 - lay.t0 : 66, mid = lay.small ? lay.t0 + 23 : BOARD_MID; return mid - (w >> 1) + Math.round((60 * w) / 66); };
const COLOURS = ["blue", "yellow", "green"], VPOS = { blue: 0, green: 1, yellow: 2 };

// ---- the scenes
const SCENES = {
  dough(s, t) {
    const { lay } = s, bx = lay.tray, at = bx + 17, edge = lay.W - 8;
    const inT = msFor(edge, at, Math.max(16, (edge - at) / 3)), back = 11500;
    const a = walking(t, 500, inT, edge, at), b = walking(t, back, msFor(at, edge, Math.max(16, (edge - at) / 3.6)), at, edge);
    const m = person("pj", t < back ? a.x : b.x, { step: a.step || b.step, op: Math.min(ease(t, 200, 500), 1 - ease(t, DUR.dough - 500, 450)) });
    if (a.on || b.on) { m.dy = -1 - (Math.floor(t / 220) % 2); m.l = m.r = "chest"; m.face = a.on ? "left" : "right"; }
    else if (t < back) m.face = "left";
    const lift = during(t, 4400, 9200);
    // the hand takes the corner, holds it up, lays it down
    if (during(t, 4000, 4400) || during(t, 9200, 9700)) m.l = "corner";
    if (lift) { m.l = "cornerUp"; if (during(t, 5200, 8200)) { m.x = at - 3; m.hx = -5; m.hy = 4; m.face = "down"; m.dy = 1; } }
    if (t >= 8200) m.face = t >= back ? "nose" : during(t, 8600, 9400) ? "noseShut" : "nose";
    if (during(t, 9800, 11200)) m.l = Math.floor(t / 300) % 2 ? "pat" : "patUp";
    s.thing("bowl", "bowl", lift ? 3 : t < 4400 ? Math.min(2, Math.floor(t / 1500)) : 2, bx, TABLE_Y, 25);
    s.add(m);
    if (lay.oven !== null) s.thing("oven", "oven", 0, lay.oven + 10, FLOOR, 12);
  },
  glass(s, t) {
    const { lay } = s, cx = lay.tray, wx = lay.wife - 3, dx = wx - 4;
    const w = person("wife", wx, { l: "press", r: "table" }), m = person("man", lay.man, { l: "rest" });
    const laid = [3400, 7000, 15200], n = 37 + laid.filter((a) => t >= a).length;
    const pricks = [8600, 10200, 11800], done = (i) => i < 36 || t >= (i === 36 ? pricks[0] : i === 37 ? pricks[1] : pricks[2]);
    const stepping = () => 1 + (Math.floor(t / 220) % 2);
    // cutting: the glass down into the dough, the round lifted out, carried
    // along to its place and laid there by the same hand
    let round = null;
    for (const [k, a] of laid.entries()) {
      const from = a - 2600;
      if (!during(t, from, a + 500)) continue;
      const q = slot(37 + k, cx), there = q.x - 13;
      if (during(t, from + 300, from + 1100)) { w.l = "pressDown"; w.face = "down"; }
      if (during(t, from + 1000, a)) {
        w.face = "down";
        if (t < from + 1300) w.r = "across";
        else if (t < from + 2100) { w.r = "fwdDown"; w.x = move(t, from + 1300, 800, wx, there); w.step = stepping(); }
        else { w.r = "deep"; w.x = there; w.dy = 4; }
        const h = hand(w, "r");
        round = { x: h.x - 1, y: h.y };
      } else if (t >= a) { w.x = move(t, a, 500, there, wx); w.step = during(t, a, a + 500) ? stepping() : 0; }
    }
    // pricking: bent low over the tray, one and one and one
    const fx = Math.min(cx + 20, lay.t1 - 4);
    if (during(t, 7600, 13200)) {
      const k = t < 9400 ? 0 : t < 11000 ? 1 : 2, q = slot(36 + k, cx);
      const reach = during(t, pricks[k] - 500, pricks[k] + 200);
      m.x = move(t, 7600, 800, lay.man, cx + 23); m.l = reach ? "farDown" : "fwdDown"; m.face = "down"; m.hx = -3; m.hy = 4; m.dy = 1;
      const f = hand(m, "l");
      s.thing("fork", "fork", 0, reach ? Math.max(q.x + 1, f.x - 2) : f.x, f.y + (reach ? 6 : 4), 29);
    } else {
      m.x = t < 7600 ? lay.man : move(t, 13200, 800, cx + 23, lay.man);
      s.thing("fork", "fork", 0, fx, TABLE_Y + 1, 24);
      if (t >= 13200) m.face = "left";
    }
    // counting along the rows, and a nod
    if (during(t, 16000, 19400)) { w.l = "rest"; w.r = Math.floor((t - 16000) / 560) % 2 ? "farDown" : "far"; w.x = move(t, 16000, 2800, wx, wx + 7); w.face = "right"; }
    if (during(t, 19400, 20400)) { w.l = "rest"; w.x = wx + 7; w.face = "down"; w.hy = Math.floor(t / 250) % 2 ? 2 : 0; }
    if (during(t, 20400, 25800)) {
      // the chicken, of the scraps: a ball, a small ball, a beak and a tail
      w.x = move(t, 20000, 600, wx + 7, wx); w.l = "chest"; w.r = "chest"; w.face = "down";
      const hy = hand(w, "r").y;
      if (t < 22000) s.thing("ball", "ball", 0, w.x, hy + 1, 31);
      else if (t < 23400) { s.thing("ball", "ball", 0, w.x - 1, hy + 1, 31); s.thing("ball2", "ball", 1, w.x + 3, hy - 2, 31); }
      else {
        if (t >= 24800) { w.r = "fwdDown"; w.l = "table"; }
        const k = ease(t, 24800, 800), rr = hand(w, "r");
        s.thing("chick", "chick", 0, t < 24800 ? w.x + 1 : mix(rr.x, cx - 20, k), t < 24800 ? hy + 1 : mix(rr.y + 1, TABLE_Y + 2, k), 32);
      }
    }
    // the oven door first, then the tray in both hands, in, and the knee
    const toTray = 26400, lift = 27300, atOven = 29000, inside = 29800, shut = 30400, goal = 30, near = 22;
    if (t >= 25800) { w.l = "rest"; w.r = "rest"; w.face = "left"; w.x = move(t, 25800, 400, wx, goal); w.step = during(t, 25800, 26200) ? stepping() : 0; }
    if (during(t, 26200, toTray + 100)) w.l = "farDown";
    if (t >= toTray + 100) { w.x = move(t, toTray + 100, 700, goal, cx - 4); w.step = during(t, toTray + 100, lift - 100) ? stepping() : 0; w.face = "right"; }
    if (t >= 25800 && t < lift) s.thing("chick", "chick", 0, cx - 20, TABLE_Y + 2, 32);
    if (during(t, lift - 200, lift)) { w.l = "farDown"; w.r = "farDown"; }
    s.thing("dough", "dough", 0, dx, TABLE_Y + 1, 23);
    let ov = t >= 26300 ? 2 : 0;
    if (t < lift) traySet(s, cx, { n, raw: 1, pricked: done });
    else if (t < atOven) {
      w.x = move(t, lift, atOven - lift, cx - 4, goal); w.step = stepping(); w.face = "left"; w.l = "fwdDown"; w.r = "across";
      const y = hand(w, "l").y;
      s.thing("flat", "flat", 3, w.x - 8, y + 1, 31); s.thing("chick", "chick", 0, w.x - 20, y - 1, 32);
    } else {
      ov = 2; w.face = "left";
      w.x = move(t, atOven, inside - atOven, goal, near); w.dy = t < shut ? Math.min(3, Math.floor((t - atOven) / 150)) : 0;
      w.l = "fwdDown"; w.r = "across";
      if (t < shut) {
        const k = ease(t, atOven, inside - atOven), y = hand(w, "l").y;
        s.thing("flatN", "flatN", 0, mix(goal - 8, lay.oven + 10, k), y + 2, 31);
        if (t < inside) s.thing("chick", "chick", 0, w.x - 14, y - 2, 32);
      }
      if (t >= inside) { w.l = "rest"; w.r = "rest"; }
      if (during(t, inside, shut + 600)) { w.step = 3; s.thing("knee", "knee", 0, lay.oven + 18, t < shut ? FLOOR - 2 : FLOOR - 3, 33, Math.min(ease(t, inside, 200), 1 - ease(t, shut + 350, 250))); }
      if (t >= shut) ov = 1;
    }
    if (t >= 26300 && t < atOven) ov = 2;
    s.thing("oven", "oven", ov, lay.oven + 10, FLOOR, 12);
    // the glass in her left hand, until the last round is cut
    const gh = hand(w, "l");
    if (t < 16000) s.thing("glass", "glass", 0, gh.x, gh.y + 3, 29);
    else s.thing("glass", "glass", 0, dx - 6, TABLE_Y + 1, 24);
    if (round) s.put("round", "bun", 0, round.x, round.y, 33);
    s.thing("jar", "jar", 0, lay.t1 - 6, TABLE_Y, lay.small ? 19 : 24); s.thing("brush", "brush", 1, lay.t1 - 1, TABLE_Y, lay.small ? 19 : 24);
    s.add(w); s.add(m);
  },
  honey(s, t) {
    const { lay } = s, cx = lay.tray, home = cx - 16;
    const w = person("wife", home, {}), m = person("man", lay.wife - (lay.small ? 9 : 6), {});
    const ROW = 2400, rows = ["fwdUp", "fwd", "fwdDown", "fwdDown", "farDown"];
    let honey = 0, brush = null, gap = 39;
    if (t < 1200) { w.r = "fwdDown"; }
    for (let i = 0; i < 5; i++) {
      const a = 1200 + i * ROW;
      if (t >= a + ROW - 500) honey = i + 1;
      if (!during(t, a, a + ROW)) continue;
      w.x = move(t, a + 300, ROW - 700, home - 1, home + 18); w.r = rows[i]; w.face = "right"; w.step = 0;
      const h = hand(w, "r"), y = TRAY_TOP + 3 + i * 3;
      brush = { x: h.x + 1, y: Math.max(y, h.y + 5) };
    }
    if (during(t, 13200, 21200)) {
      // counting with the brush in the air; a dark gap; counting again
      const k = t < 15800 ? ease(t, 13400, 2000) : t < 17400 ? 1 : ease(t, 17600, 2400);
      w.x = mix(home, home + 18, k); w.r = "far"; w.face = during(t, 15600, 17400) || t >= 20200 ? "down" : "right";
      if (during(t, 15600, 17400) || t >= 20200) { w.r = "fwdDown"; w.hy = 1; }
    }
    if (t >= 21200) w.x = move(t, 21200, 900, home + 18, home);
    if (during(t, 22200, 31200)) { w.face = "left"; }
    m.face = t >= 15000 && t < 26600 ? (t >= 22600 ? "full" : "cheeks") : "open";
    if (during(t, 22600, 26600)) { m.hx = -2; m.hy = -2; }
    if (during(t, 25000, 30400)) { w.l = "near"; m.r = t >= 26600 ? "near" : "rest"; }
    if (during(t, 26600, 30400)) m.face = "shut";
    if (t >= 30400) m.face = "right";
    if (!brush && t >= 1200) { const h = hand(w, "r"); brush = { x: h.x + 1, y: h.y + 5 }; }
    if (!brush) { const h = hand(w, "r"); brush = { x: h.x + 1, y: h.y + 5 }; }
    const rim = { x: cx - 20, y: TABLE_Y + 2 }, last = slot(39, cx), to = { x: last.x + 2, y: last.y + 3 };
    let chick = { ...rim, f: 1 };
    if (t >= 31200) {
      w.face = "down"; w.x = move(t, 32200, 1100, home, home + 17);
      w.l = t < 32100 ? "table" : "rest"; w.r = "fwdDown";
      if (t < 32100) { w.l = "fwdDown"; }
      if (t >= 32200) {
        w.r = "farDown";
        const k = ease(t, 32200, 1200), h = hand(w, "r");
        chick = t < 33400 ? { x: mix(rim.x, h.x, ease(t, 32200, 400)), y: mix(rim.y, h.y + 3, ease(t, 32200, 400)), f: 1 } : { x: mix(h.x, to.x, ease(t, 33400, 500)), y: mix(h.y + 3, to.y, ease(t, 33400, 500)), f: t >= 35600 ? 2 : 1 };
        if (k >= 1 && t >= 34400) { w.r = "fwdDown"; w.x = home + 17 + (during(t, 34400, 36000) ? (Math.floor(t / 250) % 2) : 0); }
      }
      if (t >= 36400) { w.face = "open"; w.r = "rest"; w.l = "hip"; }
      brush = t < 34200 ? null : t < 36400 ? { x: to.x - 2 + (Math.floor(t / 250) % 2) * 3, y: to.y - 1 } : null;
    }
    traySet(s, cx, { n: 40, gap, honey });
    s.thing("chick", "chick", chick.f, chick.x, chick.y, 32);
    if (brush) s.thing("brush", "brush", 0, brush.x, brush.y, 29);
    else s.thing("brush", "brush", 1, lay.t1 - 1, TABLE_Y, lay.small ? 19 : 24);
    s.thing("jar", "jar", 0, lay.t1 - 6, TABLE_Y, lay.small ? 19 : 24);
    s.thing("oven", "oven", 0, lay.oven + 10, FLOOR, 8);
    m.z = -1; s.add(m); s.add(w);
  },
  door(s, t, again) {
    const { lay } = s, dc = lay.door + 8, edge = lay.W - 7, list = lay.small ? ["tiny", "girl"] : ["tiny", "girl", "boy"];
    const stepping = () => 1 + (Math.floor(t / 220) % 2);
    // on every card she stands the same way from the smallest one, so that his
    // hand finds what is on the plate
    const post = lay.step[0] - 16 - (lay.small && s.gale ? LEAN_PX : 0);
    const w = person("wife", move(t, 600, 1500, post - 11, post), { r: "far", l: "rest", face: "right", step: during(t, 600, 2100) ? stepping() : 0, op: ease(t, 200, 500), z: 1 });
    // in a wind she leans with her shoulder on the door's frame, and the three
    // stand so much farther out
    const gust = s.gale && t >= 2100 ? LEAN_PX : 0;
    if (gust) w.lean = gust;
    const leave = 23000, kids = list.map((who, i) => {
      const at = lay.step[i] + (s.gale && !lay.small ? LEAN_PX : 0), v = Math.max(17, (edge - lay.step[0]) / 3.5), a = walking(t, 300 + i * 850, msFor(edge, at, v), edge, at);
      const go = leave + (list.length - 1 - i) * 500, end = lay.W - 3, ms = msFor(at, end, v), b = walking(t, go, ms, at, end);
      const p = person(who, t < go ? a.x : b.x, { step: a.step || b.step, face: t < go ? "left" : "right", z: i * 0.1 });
      p.op = Math.min(ease(t, 300 + i * 850, 500), 1 - ease(t, go + ms - 350, 450));
      return p;
    });
    const [tiny, girl, boy] = kids;
    // the plate: up over his head, then down to him
    w.r = t < 4500 ? "fwd" : t < 11800 ? "fwdUp" : t < 23000 ? "serve" : "hip";
    // the big ones take in turn: she holds the plate on to the boy
    if (boy) w.x += during(t, 8000, 9600) ? Math.round(10 * Math.min(ease(t, 8000, 500), 1 - ease(t, 9100, 500))) : 0;
    const took = [7600, 8800];
    for (const [i, p] of [girl, boy].entries()) {
      if (!p) continue;
      if (during(t, i ? 8300 : 6400, took[i] + (i ? 600 : 300))) { p.l = i ? "reachUp" : "fwdUp"; p.z = 3; }
      if (t >= took[i] + (i ? 600 : 300)) {
        p.l = during(t, 9400, 10200) || (during(t, 12000, leave) && Math.floor(t / 1400 + i) % 2 === 0) || (t >= leave && Math.floor(t / 900 + i) % 2 === 0) ? "lips" : "chest";
        p.face = p.l === "lips" ? "bite" : p.face;
        if (during(t, 10200, 12000) && Math.floor(t / 280) % 2) p.face = "bite";
      }
    }
    if (again) { tiny.l = t >= 6000 ? "fwdUp" : "fwd"; tiny.r = "chest"; tiny.z = 3; }
    if (during(t, 12000, 15200)) { tiny.hx = [-2, 0, 2, 0][Math.floor((t - 12000) / 500) % 4]; tiny.hy = 2; tiny.face = "down"; }
    if (during(t, 17000, 18400)) { w.face = "left"; }
    if (during(t, 18400, 21000)) w.face = "down";
    if (!again) {
      // he points at the chicken; she takes it and puts it in his hand
      if (during(t, 15200, 20800)) { tiny.l = "point"; tiny.face = "left"; tiny.z = 3; tiny.zl = 36; }
      if (during(t, 18800, 20000)) w.l = "handDown";
      if (during(t, 20000, 21600)) { w.l = "handDown"; tiny.l = "fwd"; tiny.z = 3; }
      if (t >= 21600) { tiny.l = "across"; tiny.r = "fwd"; tiny.z = 3; }
    } else {
      // the chicken stays in one hand; the other points at a bun and takes it
      tiny.zr = 35; // the hand is in front, on the near side of the bun
      if (during(t, 15200, 18400)) { tiny.r = "pointBun"; tiny.face = "left"; }
      // down onto the bun, and away with it
      if (during(t, 18400, 20000)) { tiny.r = "grab"; tiny.face = "down"; }
      if (during(t, 20000, leave)) tiny.r = "fwd";
      if (t >= leave) { tiny.l = "across"; tiny.r = "fwd"; }
    }
    const plate = hand(w, "r"), op = w.op;
    const taken = !again && t >= 19600;
    s.thing("plate", "plate", again ? 2 : taken ? 1 : 0, plate.x + 1, plate.y + 1, 29, op);
    for (const [i, p] of [girl, boy].entries()) if (p && t >= took[i]) { const h = hand(p, "l"); s.thing(`bun-${p.who}`, "bite", t >= 10200 + i * 300 ? 1 : 0, h.x, h.y + (p.l === "lips" ? 2 : 0), 33, p.op); }
    // the later door: one round bun lies at the plate's outer rim until he takes it
    if (again && t < 19200) s.thing("bun-tiny", "bite", 0, plate.x + 8, plate.y, 34.5, op);
    else if (again) { const h = hand(tiny, "r"); s.thing("bun-tiny", "bite", 0, h.x + 3, h.y + 2, 34.5, tiny.op); }
    if (!again) {
      // on the plate's near rim, under his pointing finger
      let c = { x: plate.x - 6, y: plate.y - 1 };
      if (taken) { const g = hand(w, "l"); c = { x: g.x, y: g.y + 2 }; }
      if (t >= 20800) {
        const h = hand(tiny, "l"), k = ease(t, 21600, 500), mid = { x: Math.round((hand(tiny, "l").x + hand(tiny, "r").x) / 2) + 1, y: h.y + 2 };
        c = t < 21600 ? { x: h.x, y: h.y + 2 } : { x: mix(h.x, mid.x, k), y: mid.y };
      }
      s.thing("chick", "chick", 1, c.x, c.y, 34, t >= 20800 ? tiny.op : op);
    } else {
      const h = hand(tiny, "l");
      s.thing("chick", "chick", 1, h.x + (t >= leave ? 1 : 0), h.y + 2, 34, tiny.op);
    }
    if (s.rain && t >= leave) {
      tiny.r = "chest"; tiny.l = "chest"; tiny.hx = 1; tiny.hy = 3; tiny.face = "down";
      s.thing("chick", "chick", 1, tiny.x + 2, shoulderY("tiny") + 5, 34, tiny.op);
    }
    s.add(w); kids.forEach((k) => s.add(k));
  },
  postman(s, t) {
    const { lay } = s, dc = lay.door + 8, edge = lay.W - 7, at = lay.step[0] + (lay.small ? 8 : 12) + (s.gale && !lay.small ? LEAN_PX : 0), out_ = Math.min(edge, at + 16), v = Math.max(17, (edge - at) / 3.6);
    const stepping = () => 1 + (Math.floor(t / 220) % 2);
    const w = person("wife", dc - 1, { r: "hip", face: "right", z: 1, op: ease(t, 200, 700) });
    if (s.gale) w.lean = LEAN_PX;
    // where she stands to hand him something: hand to hand
    const by = at - 22 - (s.gale ? LEAN_PX : 0), floorAt = { x: dc + 4, y: FLOOR };
    const inT = msFor(edge, at, v), a = walking(t, 200, inT, edge, at), away = walking(t, 13600, 900, at, out_), back = walking(t, 14700, 900, out_, at), go = walking(t, 20700, DUR.postman - 21200, at, edge);
    const p = person("post", t < 13600 ? a.x : t < 14700 ? away.x : t < 20700 ? back.x : go.x, { step: a.step || away.step || back.step || go.step, face: "left", l: "far", r: "under", z: 3 });
    if (away.on || go.on) p.face = "right";
    p.op = Math.min(ease(t, 200, 500), 1 - ease(t, DUR.postman - 500, 450));
    const nearBy = (from, until_) => { if (during(t, from, until_)) { w.x = Math.round(mix(dc - 1, by, Math.min(ease(t, from, 400), 1 - ease(t, until_ - 400, 400)))); w.step = t < from + 400 || t >= until_ - 400 ? stepping() : 0; } };
    nearBy(3800, 6300); nearBy(6500, 8200); nearBy(17300, 19300);
    // the pencil: he holds it out, she takes it, tucks it behind his ear
    if (during(t, 4400, 5200)) w.l = "meet";
    if (during(t, 5200, 6000)) w.l = "tuck";
    if (t >= 5200) p.l = "rest";
    // a bun from the plate into the empty hand
    if (during(t, 6500, 6900)) w.l = "across";
    if (during(t, 6900, 7700)) { w.l = "meet"; p.l = "far"; }
    if (during(t, 7700, 8600)) { p.l = "fwd"; p.face = "down"; }
    if (during(t, 8600, 9600)) { p.l = "lips"; p.face = "bite"; }
    if (during(t, 9600, 11400)) { p.l = "chest"; p.face = "bliss"; p.hx = 2; p.hy = -2; }
    if (during(t, 11400, 12200)) { p.l = "lips"; p.face = "bite"; }
    // the parcel carried to the door and set down inside it
    const setX = floorAt.x + 3;
    if (during(t, 12200, 13600)) {
      p.x = Math.round(t < 12900 ? mix(at, setX, ease(t, 12200, 500)) : mix(setX, at, ease(t, 13100, 500)));
      p.step = t < 12700 || t >= 13100 ? stepping() : 0; p.face = t < 13100 ? "down" : "right"; p.l = "rest";
      // she steps back into the kitchen to give him room
      w.x = Math.round(mix(dc - 1, dc - 13, Math.min(ease(t, 12200, 400), 1 - ease(t, 13200, 400)))); w.step = t < 12600 || t >= 13200 ? stepping() : 0;
      if (during(t, 12700, 13100)) { p.r = "bag"; p.dy = 3; }
    }
    if (t >= 13100) p.r = "rest";
    // one for at home: he points at the plate, then over his shoulder
    if (during(t, 15700, 16700)) { p.l = "farDown"; p.face = "left"; }
    if (during(t, 16700, 17500)) { p.l = "rest"; p.r = "ear"; }
    if (during(t, 17500, 17900)) w.l = "across";
    if (during(t, 17900, 18900)) { w.l = "meet"; p.l = "far"; }
    // into his bag with both hands
    if (during(t, 18900, 19300)) p.l = "fwd";
    if (during(t, 19300, 20700)) { p.l = "across"; p.r = "under"; p.face = "down"; p.dy = t < 19900 ? 0 : 1; }
    if (t >= 20700) { p.l = p.r = "rest"; }
    const ear = { x: p.x - 7 + p.hx, y: headTop("post") + 10 + p.dy + p.hy };
    if (t < 4800) { const h = hand(p, "l"); s.thing("pencil", "pencil", 0, h.x - 2, h.y + 2, 33, p.op); }
    else if (t < 5200) { const h = hand(w, "l"); s.thing("pencil", "pencil", 0, h.x + 2, h.y + 2, 33); }
    else if (t < 5900) { const h = hand(w, "l"); s.thing("pencil", "pencil", 2, h.x + 2, h.y + 3, 33); }
    else s.thing("pencil", "pencil", 2, ear.x, ear.y, 13.2, p.op);
    if (during(t, 6600, 12200)) {
      const h = t < 7300 ? hand(w, "l") : hand(p, "l");
      s.thing("bun", "bite", t >= 9200 ? 1 : 0, h.x, h.y + 1, 34, 1 - ease(t, 11800, 400));
    }
    if (during(t, 17600, 20500)) {
      const h = t < 18500 ? hand(w, "l") : hand(p, "l"), k = ease(t, 19800, 600);
      // down behind the bag's front
      s.thing("bun2", "bite", 0, h.x, mix(h.y + 1, FLOOR - 7, k), k > 0 ? 29.5 : 34);
    }
    if (during(t, 19300, 20700)) s.thing("bagfront", "bagfront", 0, p.x + 4, FLOOR - 6 + p.dy, 30, p.op);
    let box;
    if (t < 12700) { const h = hand(p, "r"); box = { x: h.x, y: h.y + 3, z: 33, op: p.op }; }
    else if (t < 13100) { const h = hand(p, "r"); box = { x: h.x, y: mix(h.y + 3, floorAt.y, ease(t, 12700, 250)), z: 33, op: 1 }; }
    else box = { ...floorAt, x: setX - 3, z: 14, op: 1 };
    if (t >= 21800) {
      // she bends for it and takes it up under her free arm
      w.x = Math.round(mix(dc - 1, setX - 6, ease(t, 21800, 400)));
      if (t < 22700) { w.l = "bag"; w.dy = t < 22200 ? 1 : 3; } else w.l = "under";
      if (t >= 22400) { const h = hand(w, "l"); box = { x: h.x, y: h.y + 3, z: 33, op: 1 }; }
    }
    s.thing("postbox", "postbox", 0, box.x, box.y, box.z, box.op);
    const plate = hand(w, "r");
    s.thing("plate", "plate", 1, plate.x + 1, plate.y, 29, w.op);
    s.add(w); s.add(p);
  },
  gifts(s, t) {
    const { lay } = s, edge = lay.W - 7, dc = lay.door + 8, vx = TX(lay);
    const w = person("wife", lay.wife - 2, {}), m = person("man", lay.man, {}), people = [w, m];
    // [who, parcel's colour, comes, hands over, the vase's place, stands at last]
    const stand = lay.small ? [null, null, null] : [39, null, 65];
    const giftAt = lay.small ? dc : lay.man + 15, offer = [3800, 14000, 24800], VASE = [0, 1, 2], open = [7600, 17600, 30200];
    const list = lay.small ? [["godma", 0], ["friend", 1], ["aunt", 2]] : [["godma", 0], ["godpa", -1], ["friend", 1], ["aunt", 2]];
    const comes = { godma: 600, godpa: 1500, friend: 10800, aunt: 21600 }, leaves = { godma: 9400, godpa: 9400, friend: 19200 };
    const spot = lay.small ? {} : { godma: 40, godpa: 54, friend: 68 };
    for (const [who, k] of list) {
      const from = comes[who], first = who === "godpa" ? giftAt + 13 : giftAt, v = Math.max(16, (edge - first) / 2.8);
      if (t < from) continue;
      const a = walking(t, from, msFor(edge, Math.min(edge, first), v), edge, Math.min(edge, first));
      const p = person(who, a.x, { step: a.step, face: "left", op: ease(t, from, 500), z: who === "godpa" ? 0 : 0.5 });
      if (k >= 0 && t < offer[k] + 600) { p.l = t >= offer[k] - 600 ? "fwd" : "chest"; p.r = t >= offer[k] - 600 ? "across" : "chest"; }
      if (leaves[who] !== undefined && t >= leaves[who]) {
        if (lay.small) {
          const b = walking(t, leaves[who], msFor(dc, edge, v), a.x, edge); p.x = b.x; p.step = b.step; p.face = "right";
          p.op = 1 - ease(t, leaves[who] + msFor(dc, edge, v) - 300, 450);
        } else {
          const ms = msFor(first, spot[who], Math.max(20, (first - spot[who]) / 2.6)), b = walking(t, leaves[who], ms, a.x, spot[who]);
          p.x = b.x; p.step = b.step; p.z = -2; p.face = b.on ? "left" : "open";
        }
      }
      if (p.op > 0) people.push(p);
    }
    // the aunt makes room for his head while her present is unwrapped
    const aunt = people.find((p) => p.who === "aunt");
    if (aunt && !lay.small && during(t, 26000, 32000)) {
      aunt.x = Math.round(mix(giftAt, giftAt + 6, Math.min(ease(t, 26000, 500), 1 - ease(t, 31400, 500))));
      if (t < 26500 || t >= 31400) aunt.step = 1 + (Math.floor(t / 220) % 2);
    }
    const carried = [null, null, null];
    const home = lay.man, take = giftAt - 18, stepping = () => 1 + (Math.floor(t / 220) % 2);
    const walkMan = (from, ms, a, b) => { m.x = move(t, from, ms, a, b); if (during(t, from, from + ms) && a !== b) m.step = stepping(); };
    const between = (p) => { const h = hand(p, "l"), g = hand(p, "r"); return { x: Math.round((h.x + g.x) / 2), y: Math.max(h.y, g.y) + 4 }; };
    for (let k = 0; k < 3; k++) {
      const giver = people.find((p) => p.who === ["godma", "friend", "aunt"][k]), tx = vx[k], near = tx + 13;
      const takeAt = offer[k] + 600, unwrapAt = open[k], goMs = msFor(home, take, 30), backMs = msFor(take, k === 2 ? home : near, 30);
      const lowerAt = k === 2 ? 29900 : takeAt + backMs;
      if (t < comes[["godma", "friend", "aunt"][k]]) continue;
      if (t < takeAt) {
        // he goes to meet the present: for a moment both hold it
        if (t >= offer[k] - 100 - goMs) { walkMan(offer[k] - 100 - goMs, goMs, home, take); m.face = "right"; }
        if (giver) carried[k] = { ...between(giver), op: giver.op, z: 31 };
        if (t >= offer[k]) { m.r = "fwd"; m.l = "across"; if (giver) { const a0 = between(giver), b0 = between(m), u = ease(t, offer[k] + 100, 300); carried[k] = { x: mix(a0.x, b0.x, u), y: mix(a0.y, b0.y, u), z: 31 }; } }
        continue;
      }
      if (t < lowerAt) {
        m.l = "hold"; m.r = "hold";
        if (k < 2) walkMan(takeAt, backMs, take, near);
        else if (t < 29000) walkMan(takeAt, backMs, take, home);
        else walkMan(29000, 900, home, near);
        // the third: a look at his wife
        m.face = k === 2 && t < 29000 && t > takeAt + backMs ? "left" : "open";
        if (k === 2 && t > takeAt + backMs && t < 29000) { m.face = "left"; w.face = "right"; }
        const a0 = between({ ...m, x: take, l: "across", r: "fwd" }), u = ease(t, takeAt, 350);
        carried[k] = { x: mix(a0.x, m.x, u), y: mix(a0.y, shoulderY("man") + 9, u), z: 31 };
        continue;
      }
      if (t < unwrapAt) {
        m.x = near; m.l = "farDown"; m.face = "left";
        const u = ease(t, lowerAt, 300);
        carried[k] = { x: mix(near, tx, u), y: mix(shoulderY("man") + 9, TABLE_Y, u), z: 31 };
        continue;
      }
      if (t < unwrapAt + 900) {
        m.x = near; m.l = "farDown"; m.face = "left";
        const u = ease(t, unwrapAt, 800), h = hand(m, "l");
        s.thing(`paper-${k}`, "paper", 0, mix(h.x, tx - 1, u), mix(h.y + 1, TABLE_Y + 3, u), 30);
      } else {
        s.thing(`paper-${k}`, "paper", 0, tx - 1, TABLE_Y + 3, 23);
        if (during(t, unwrapAt + 900, unwrapAt + 1700)) walkMan(unwrapAt + 900, 700, near, lay.man);
      }
      s.thing(`vase-${COLOURS[k]}`, COLOURS[k], 0, tx, TABLE_Y + 1, 28.5, 1);
    }
    carried.forEach((c, k) => c && s.thing(`parcel-${k}`, "parcel", 0, c.x, c.y, c.z, c.op ?? 1));
    if (during(t, 8600, 10400)) { w.l = w.r = "cheer"; w.face = "laugh"; m.l = m.r = "cheer"; m.face = "laugh"; }
    if (during(t, 18600, 19900)) { w.l = w.r = "fwd"; w.face = "laugh"; m.l = m.r = "fwd"; m.face = "laugh"; }
    // all stand still, heads bent to three vases
    if (during(t, 31200, 33400)) for (const p of people) { p.l = p.r = "rest"; p.face = "down"; p.hy = 2; }
    // one laughs, then another, then all of them
    if (during(t, 33400, 35000)) people.forEach((p) => {
      const at = p.who === "wife" ? 33400 : p.who === "aunt" ? 33800 : 34300;
      if (t >= at) { p.face = "laugh"; p.hy = 3; p.hx = Math.floor(t / 220) % 2; p.dy = 1; p.l = "hold"; p.r = "hold"; } else { p.face = "down"; p.hy = 2; }
    });
    // the plate of buns from the oven's top goes from hand to hand: each takes
    // one and holds the plate on to the next
    const plateHome = lay.oven !== null ? { x: lay.oven + 9, y: FLOOR - 13 } : null;
    let plate = plateHome;
    if (t >= 35000) {
      const chain = (lay.small ? ["wife", "man", "aunt"] : ["wife", "godma", "godpa", "friend", "man", "aunt"]).map((n) => people.find((p) => p.who === n)).filter(Boolean);
      w.x = lay.small ? w.x : 27; w.face = "right";
      const on = 35900, each = lay.small ? 1800 : 750;
      if (t < 35500) { w.l = "farDown"; w.face = "left"; }
      else if (t < on) { w.l = "chest"; w.r = "across"; const h = hand(w, "r"), k = ease(t, 35500, 350), from = plateHome || { x: h.x, y: h.y }; plate = { x: mix(from.x, h.x, k), y: mix(from.y, h.y, k) }; }
      for (let i = 0; i + 1 < chain.length && t >= on; i++) {
        const a = chain[i], b = chain[i + 1], t0 = on + i * each, far = b.x - a.x > 17 ? b.x - 15 - a.x : 0, gone = far ? each - 750 : 0;
        if (t >= t0 && far) { if (during(t, t0, t0 + gone)) { a.step = stepping(); a.r = "near"; plate = null; } a.x += Math.round(far * ease(t, t0, gone)); }
        if (t < t0) break;
        if (t < t0 + gone + 350) { a.r = "near"; if (t >= t0 + gone) b.r = "acrossFar"; }
        else { a.r = "rest"; b.r = "acrossFar"; }
        const h = hand(a, "r");
        if (t < t0 + gone + 350) plate = { x: h.x, y: h.y };
        else { const g = hand(b, "r"); plate = { x: g.x, y: g.y }; }
        // and one for himself
        if (t >= t0 + gone + 350) {
          b.l = t < t0 + gone + 600 ? "fwd" : "chest";
          const hh = hand(b, "l");
          s.thing(`bun-${b.who}`, "bite", 0, hh.x, hh.y + 1, 34);
          if (t >= t0 + gone + 750) b.face = "laugh";
        }
      }
    }
    if (plate) s.thing("plate", "plate", 1, plate.x, plate.y, 29);
    s.thing("jar", "jar", 0, lay.t0 + 4, TABLE_Y, 24); s.thing("brush", "brush", 1, lay.t0 + 9, TABLE_Y, 24);
    if (lay.oven !== null) { s.thing("flat", "flat", 1, lay.oven + 13, FLOOR - 13, 8.5); s.thing("oven", "oven", 0, lay.oven + 10, FLOOR, 8); }
    void stand; void VASE;
    people.forEach((p) => s.add(p));
  },
  board(s, t, again) {
    const { lay } = s, tx = TX(lay), bx = VX(lay), W = lay.small ? lay.t1 - lay.t0 : 66, mid = lay.small ? lay.t0 + 23 : BOARD_MID;
    const left = mid - W / 2, right = mid + W / 2 - 1, high = bx[0], low = bx[2], side = lay.small ? Math.min(lay.W - 10, lay.t1 + 8) : 97;
    const w = person("wife", lay.wife - 2, {}), m = person("man", lay.man, {});
    const vases = { blue: { x: tx[0], y: TABLE_Y + 1, z: 26 }, yellow: { x: tx[1], y: TABLE_Y + 1, z: 26 }, green: { x: tx[2], y: TABLE_Y + 1, z: 26 } };
    let tilt = false, boardY = BOARD_Y, hung = !!again, leaning = !again, papers = [1, 1, 1], wedge = !!again;
    if (again) for (const c of COLOURS) vases[c] = { x: bx[VPOS[c]], y: BOARD_Y, z: 8 };
    const level = BOARD_Y + 1;
    const walk = (p, from, ms, a, b) => { const q = walking(t, from, ms, a, b); p.x = q.x; if (q.step) p.step = q.step; };
    if (!again) {
      // she holds it up against the wall, he drives the screws
      walk(w, 200, 900, lay.wife - 2, mid);
      if (t >= 1100) {
        leaning = false; hung = true; boardY = move(t, 1100, 900, TABLE_Y - 6, BOARD_Y);
        if (t < 8600) { w.x = mid; w.l = w.r = t < 1500 ? "fwd" : t < 1900 ? "cheer" : "up"; w.dy = -2; }
      }
      if (during(t, 2000, 8000)) {
        const inset = lay.small ? 5 : 14, at = t < 5000 ? left + inset : right - inset;
        walk(m, 2000, 900, lay.man, left + inset); if (t >= 2900) m.x = left + inset;
        if (t >= 5000) walk(m, 5000, 900, left + inset, right - inset);
        const turning = during(t, 3000, 5000) || during(t, 6000, 8000);
        m.r = m.l = "rest"; m[at < mid ? "l" : "r"] = "up"; m.dy = -2; m.face = at < mid ? "left" : "right"; m.z = -1;
        const h = hand(m, at < mid ? "l" : "r");
        if (t >= 2500) s.thing("driver", "driver", 0, h.x + (turning ? Math.floor(t / 220) % 2 : 0), h.y - 1, 31);
      }
      if (during(t, 2000, 2500)) { m.r = "pocket"; const h = hand(m, "r"); s.thing("driver", "driver", 0, h.x, h.y + 2, 31); }
      if (during(t, 8000, 8500)) { m.r = "pocket"; const h = hand(m, "r"); s.thing("driver", "driver", 0, h.x, h.y + 2, 31); }
      if (during(t, 1600, 2500)) { m.r = "hip"; }
      if (t >= 8000) { walk(m, 8000, 800, lay.small ? right - 5 : right - 14, side); if (t >= 8800) m.x = side; m.l = m.r = "hip"; m.face = "left"; }
      if (during(t, 8000, 8500)) m.r = "pocket";
      tilt = t >= 9000;
    } else {
      // one more turn at the yellow one's end
      walk(m, 1000, 1200, lay.man, right - 8);
      if (during(t, 2200, 2600) || during(t, 6000, 6400)) { m.r = "pocket"; const h = hand(m, "r"); s.thing("driver", "driver", 0, h.x, h.y + 2, 31); }
      if (during(t, 2600, 6000)) { m.x = right - 8; m.r = "up"; m.dy = -2; m.face = "right"; const h = hand(m, "r"); s.thing("driver", "driver", 0, h.x + (Math.floor(t / 220) % 2), h.y - 1, 31); }
      if (t >= 6400) { walk(m, 6400, 900, right - 8, side); if (t >= 7300) m.x = side; m.l = m.r = "hip"; m.face = "left"; }
      tilt = t >= 9000;
    }
    const tiltY = (x) => (tilt ? BOARD_Y - 4 + Math.round(((x - left) * 8) / (W - 1)) : BOARD_Y);
    const who = again ? "yellow" : "blue", start = again ? low - 6 : high, end = again ? right - 1 : low;
    const hold = (p) => ({ x: p.x, y: hand(p, "l").y + 1, z: 31 });
    if (t >= 8800 && !again) {
      // the blue one up onto the high end
      if (t < 10000) { walk(w, 8800, 800, mid, tx[0]); w.face = "down"; }
      else if (t < 11000) { w.x = tx[0]; w.l = w.r = "near"; vases.blue = hold(w); }
      else if (t < 12400) { walk(w, 11000, 900, tx[0], high); w.l = w.r = "up"; w.dy = -2; vases.blue = hold(w); }
    }
    if (again && during(t, 8200, 9000)) { w.x = right - 10; }
    if (again && t < 9000) walk(w, 6800, 1400, lay.wife - 2, Math.round(end - 6));
    if (t >= (again ? 9000 : 12400)) {
      const a = again ? 9600 : 12800, u = ease(t, a, 3400), x = mix(start, end, u);
      if (t < a + 4200) {
        vases[who] = { x, y: tiltY(x), z: 8 };
        if (!again) w.x = mix(high, end, ease(t, a + 200, 3400));
        else w.x = mix(Math.round(end - 6), end, ease(t, a, 1500));
        w.step = during(t, a + 200, a + 3600) ? 1 + (Math.floor(t / 220) % 2) : 0;
        w.l = w.r = "up"; w.dy = -2;
        if (t >= a + 3400) { vases[who] = hold(w); w.face = "open"; m.face = "left"; }
      } else {
        const give = a + 4200;
        w.x = end; w.face = "right"; m.face = "left"; m.l = m.r = "hip";
        const paperAt = give + 2000, wedged = paperAt + 2600, backAt = wedged + 800;
        if (t < paperAt) {
          // into his arms
          w.r = "fwd"; w.l = "across"; if (t >= give + 800) { m.l = "fwd"; m.r = "across"; }
          walk(m, give, 700, side, end + 13);
          if (t >= give + 700) m.x = end + 13;
          const a0 = hand(w, "r"), b0 = hand(m, "l"), k = ease(t, give + 1000, 600);
          vases[who] = { x: mix(a0.x + 2, b0.x - 1, k), y: mix(a0.y + 2, b0.y + 2, k), z: 31 };
        } else if (t < backAt) {
          m.x = end + 13; m.l = m.r = "hold"; vases[who] = { x: m.x, y: shoulderY("man") + 7, z: 31 };
          if (t < paperAt + 1600) {
            w.face = "down"; w.l = w.r = "chest";
            s.thing("fold", "paper", t < paperAt + 700 ? 0 : t < paperAt + 1200 ? 1 : 2, w.x, hand(w, "l").y + 2, 31);
          } else if (t < wedged) {
            w.l = w.r = "up"; w.dy = -2; w.face = "open";
            const k = ease(t, paperAt + 1600, 700), h = hand(w, "r");
            s.thing("fold", "paper", 2, mix(h.x, bracketX(lay), k), mix(h.y, tiltY(right - 5) + 4, k), 31);
          }
          papers = [0, 1, 1];
        }
        if (t >= wedged) { tilt = false; wedge = true; papers = [0, 1, 1]; }
        if (t >= backAt) {
          // and up they go: the first again, then the other two
          const P = (i) => bx[i];
          m.x = move(t, backAt + 800, 800, end + 13, side); m.l = m.r = "hip"; m.face = "left";
          const order = again ? [who] : ["blue", "green", "yellow"];
          const each = again ? 2600 : 2200;
          vases[who] = { x: again ? low : P(0), y: BOARD_Y, z: 8 };
          order.forEach((c, i) => {
            const a1 = backAt + i * each, to = P(VPOS[c]), from = i ? tx[COLOURS.indexOf(c)] : end;
            if (t < a1) return;
            if (t >= a1 + each) { vases[c] = { x: to, y: BOARD_Y, z: 8 }; return; }
            const prev = i ? P(VPOS[order[i - 1]]) : end;
            if (i === 0) { walk(w, a1, each - 800, end, to); w.l = w.r = "up"; w.dy = -2; vases[c] = t < a1 + each - 500 ? hold(w) : { x: to, y: BOARD_Y, z: 8 }; }
            else if (t < a1 + 700) { walk(w, a1, 600, prev, from); w.l = w.r = t > a1 + 500 ? "near" : "rest"; w.face = "down"; }
            else { walk(w, a1 + 700, each - 1300, from, to); w.l = w.r = "up"; w.dy = -2; vases[c] = t < a1 + each - 400 ? hold(w) : { x: to, y: BOARD_Y, z: 8 }; }
          });
          const done = backAt + order.length * each;
          if (t >= done) { w.x = move(t, done, 600, P(VPOS[order[order.length - 1]]), lay.wife - 2); w.l = w.r = "rest"; w.dy = 0; w.face = "right"; m.face = "down"; m.hy = Math.floor(t / 300) % 2 ? 2 : 0; m.l = m.r = "hip"; }
        }
      }
    }
    if (leaning) s.thing("lean", "lean", 0, lay.oven + 6, FLOOR, 6);
    if (hung) s.thing("board", "board", tilt ? 1 : 0, mid - (W >> 1) + 33, boardY + (tilt ? 9 : 9), 7, 1, W);
    // its handle stands out of his pocket whenever it is not in his hand
    if (!s.things.some((q) => q.k === "driver")) s.thing("driver", "driver", 0, m.x + 3, shoulderY("man") + 11 + m.dy, 27.5);
    if (wedge && !tilt) s.thing("wedge", "paper", 2, bracketX(lay), BOARD_Y + 3, 9);
    for (const c of COLOURS) s.thing(`vase-${c}`, c, 0, vases[c].x, vases[c].y, vases[c].z);
    if (!again) papers.forEach((on, k) => on && s.thing(`paper-${k}`, "paper", 0, tx[k] - 1, TABLE_Y + 3, 23));
    s.thing("jar", "jar", 0, lay.t0 + 4, TABLE_Y, 24); s.thing("brush", "brush", 1, lay.t0 + 9, TABLE_Y, 24);
    s.thing("flat", "flat", 1, lay.oven + 13, FLOOR - 13, 8.5); s.thing("oven", "oven", 0, lay.oven + 10, FLOOR, 8);
    void level; void wedge;
    s.add(w); s.add(m);
  },
  vases(s, t) {
    const { lay } = s, bx = VX(lay);
    const w = person("wife", bx[0], { face: "up" }), m = person("man", bx[2], { face: "up" });
    const vases = Object.fromEntries(COLOURS.map((c) => [c, { x: bx[VPOS[c]], y: BOARD_Y, z: 8 }]));
    let towelShoulder = true;
    // one vase: taken down, held in one arm, the thing put in with the other
    // hand, and up again
    const fill = (p, c, at, thing, spf, drawn, lies) => {
      const home = { x: bx[VPOS[c]], y: BOARD_Y, z: 8 };
      let have = null;
      // beside the head, before the wall, the hand in front of it
      const inHand = () => { const h = hand(p, "l"); return { x: h.x, y: h.y + 4, z: 26 }; };
      const between = (k) => { const q = inHand(); return { x: mix(home.x, q.x, k), y: mix(home.y, q.y, k), z: 26 }; };
      if (during(t, at, at + 1000)) { p.l = p.r = "up"; p.dy = -2; p.face = "up"; if (t >= at + 600) vases[c] = between(ease(t, at + 600, 400)); }
      if (during(t, at + 1000, at + 1600)) { p.l = "cheer"; p.r = "rest"; p.dy = -1; vases[c] = inHand(); }
      if (during(t, at + 1600, at + 5000)) { p.l = "aside"; p.r = t < at + 2000 || t >= at + 4300 ? "reachIn" : "rest"; p.face = "down"; const q = inHand(); vases[c] = { ...q, x: q.x - 2 }; }
      const way = [[2000, lies], [2600, "over"], [3600, "into"], [4300, null]];
      for (let i = 0; i + 1 < way.length; i++) if (during(t, at + way[i][0], at + way[i + 1][0])) {
        p.r = way[i][1];
        const h = hand(p, "r");
        have = { x: h.x, y: h.y + 3 };
      }
      if (during(t, at + 5000, at + 5600)) { p.l = "cheer"; p.r = "rest"; p.dy = -1; vases[c] = inHand(); }
      if (during(t, at + 5600, at + 6400)) { p.l = p.r = "up"; p.dy = -2; p.face = "up"; }
      if (t >= at + 5600) vases[c] = t < at + 6000 ? between(1 - ease(t, at + 5600, 400)) : home;
      // the thing: in the hand, then standing out of the vase
      if (have) s.thing(thing, thing, spf, have.x, have.y, 30.9);
      else if (t >= at + 4300) { const v = vases[c]; s.thing(thing, thing, drawn[0], v.x + drawn[1], v.y - drawn[2], v.z === 8 ? 7.5 : v.z - 0.1); }
    };
    const a = 1500, b = 9000, c3 = 16500;
    // where each thing lies until a hand is on it
    const lying = (p, x, pose) => { const h = hand({ ...p, x, dy: 0, r: pose }, "r"); return { x: h.x, y: h.y + 3 }; };
    const onTable = [lying(w, bx[0], "pick"), lying(m, bx[2], "pick")];
    fill(w, "blue", a, "spoons", 0, [0, 0, 8], "pick");
    if (t < a + 2000) s.thing("spoons", "spoons", 0, onTable[0].x, onTable[0].y, 24);
    fill(m, "yellow", b, "brush", 1, [1, 1, 5], "pick");
    if (t < b + 2000) s.thing("brush", "brush", 1, onTable[1].x, onTable[1].y, 24);
    if (t >= 15400) { m.x = move(t, 15400, 1100, bx[2], bx[1]); m.step = during(t, 15400, 16500) ? 1 + (Math.floor(t / 220) % 2) : 0; if (t < c3) m.face = "left"; }
    if (t >= c3 - 1000 && t < c3 + 2000) m.face = "down";
    fill(m, "green", c3, "towel", 1, [1, 0, 5], "towel");
    towelShoulder = t < c3 + 2000;
    if (towelShoulder) s.thing("towel", "towel", 0, m.x - 5, shoulderY("man") + 5 + m.dy, 30.5);
    if (t >= 23000) { m.x = move(t, 23000, 1000, bx[1], bx[2]); m.step = during(t, 23000, 24000) ? 1 + (Math.floor(t / 220) % 2) : 0; }
    if (t >= 24200) { for (const p of [w, m]) { p.l = p.r = "hip"; p.face = during(t, 25800, 27200) && Math.floor(t / 350) % 2 ? "down" : "up"; } }
    for (const c of COLOURS) s.thing(`vase-${c}`, c, 0, vases[c].x, vases[c].y, vases[c].z);
    s.thing("board", "board", 0, lay.small ? lay.t0 + 23 - ((lay.t1 - lay.t0) >> 1) + 33 : BOARD_MID, BOARD_Y + 9, 7, 1, lay.small ? lay.t1 - lay.t0 : 66);
    s.thing("wedge", "paper", 2, bracketX(lay), BOARD_Y + 3, 9);
    s.thing("jar", "jar", 0, lay.t0 + 4, TABLE_Y, 24);
    s.thing("flat", "flat", 2, lay.oven + 13, FLOOR - 13, 8.5); s.thing("oven", "oven", 0, lay.oven + 10, FLOOR, 8);
    s.add(w); s.add(m);
  },
  half(s, t) {
    const { lay } = s, c = lay.tray, w = person("wife", c - 13, { dy: DIP, step: 4, l: "lap", r: "lap" }), m = person("man", c + 13, { dy: DIP, step: 4, l: "lap", r: "lap" });
    const PUSH = ["push1", "push2", "push3", "push4"], left = c - 6, right = c + 6;
    // the bun goes just ahead of the pushing hand
    let x = left;
    const push = (from, p, side, to) => {
      if (!during(t, from, from + 1800)) return;
      const i = Math.min(3, Math.floor(ease(t, from + 300, 1000) * 4));
      p[side] = PUSH[i];
      const h = hand(p, side);
      x = t < from + 300 ? (to > 0 ? left : right) : h.x + 2 * to;
    };
    if (t >= 3800) x = right; push(2000, w, "r", 1);
    if (t >= 7000) x = left; push(5200, m, "l", -1);
    if (t >= 10200) x = right; push(8400, w, "r", 1);
    // she keeps her hand on it until he nods
    if (during(t, 10200, 12400)) { w.r = "push4"; w.face = "right"; m.face = during(t, 11200, 12400) && Math.floor(t / 300) % 2 ? "down" : "left"; m.hy = m.face === "down" ? 2 : 0; }
    const broke = 15000, shared = 19000, y = TABLE_Y + 2;
    if (t < 12600) s.thing("bun", "bite", 0, x, y, 33);
    else if (t < broke) { m.l = "brk1"; m.r = "keepLow"; m.face = "down"; const a = hand(m, "l"), b = hand(m, "r"); s.thing("bun", "bite", 0, (a.x + b.x + 1) >> 1, a.y + 2, 33); }
    else {
      // broken, and the halves go apart; the thread hangs from one to the other
      let a, b;
      if (t < shared) {
        const k = Math.min(3, Math.floor((t - broke) / 800));
        m.l = ["brk1", "brk2", "brk3", "brk4"][k]; m.r = "keepLow"; m.face = "down"; w.face = "right";
        a = hand(m, "l"); b = hand(m, "r");
        if (t >= 18200) w.r = "takeLow";
      } else if (t < 20400) {
        // hers now
        m.l = t < shared + 500 ? "brk4" : "rest"; m.r = "keepLow"; w.r = "takeLow"; w.face = "right"; m.face = "left";
        a = hand(w, "r"); b = hand(m, "r");
      } else {
        const k = ease(t, 20400, 800), eat = t >= 21600 && Math.floor(t / 1100) % 2;
        w.x = c - 13 + Math.round(5 * k); m.x = c + 13 - Math.round(5 * k);
        w.hy = m.hy = Math.round(2 * k); w.face = eat ? "bite" : "right"; m.face = eat ? "bite" : "left";
        w.r = eat ? "eat" : k < 0.5 ? "takeLow" : "leanIn"; m.r = eat ? "eat" : k < 0.5 ? "keepLow" : "leanR"; m.l = "rest";
        a = hand(w, "r"); b = hand(m, "r");
      }
      s.thing("half-l", "half", 0, a.x, a.y + 2, 33); s.thing("half-r", "half", 1, b.x + 1, b.y + 2, 33);
      // from the one half's edge to the other's; it gives way as they eat
      const n = Math.min(THREAD_MAX, b.x - a.x), op = 1 - ease(t, 21600, 300);
      if (n >= 2) s.put("thread", "thread", threadFrame(n, Math.min(3, Math.floor(n / 4) + (t >= shared ? 1 : 0))), a.x + 1 - ((THREAD_MAX - n) >> 1), a.y, 32, op);
    }
    s.night(lay, c);
    s.thing("chair-w", "chair", 0, c - 13, FLOOR, 5); s.thing("chair-m", "chair", 0, c + 13, FLOOR, 5);
    s.thing("trayN", "trayN", 0, c, TABLE_Y + 4, 24);
    s.add(w); s.add(m);
  },
  lamp(s, t) {
    const { lay } = s, c = lay.tray, edge = lay.W - 8, bx = VX(lay), chairX = c + 10;
    // asleep, her cheek on her arm
    const w = person("wife", c - 8, { dy: DIP, step: 4, face: "shut", l: "lap", r: "pillow", hx: -6, hy: 4, headZ: 25 });
    const v = Math.max(17, (edge - chairX) / 3), inT = msFor(edge, chairX + 3, v);
    const a = walking(t, 200, inT, edge, chairX + 3), m = person("pj", a.x, { step: a.step, face: "left", op: ease(t, 200, 500), z: 0.5 });
    const got = 200 + inT + 200, over = w.x + 19;
    let shawl = { x: chairX, y: FLOOR - 12, f: 1, z: 6 };
    if (during(t, got, got + 800)) { m.l = "chest"; }
    if (during(t, got, got + 800)) { const h = hand(m, "l"); shawl = { x: h.x, y: h.y + 4, f: 1, z: 28 }; }
    if (during(t, got + 800, got + 2400)) {
      m.x = move(t, got + 800, 900, chairX + 3, over); m.step = during(t, got + 800, got + 1700) ? 1 + (Math.floor(t / 220) % 2) : 0;
      m.l = t < got + 1800 ? "farDown" : "far";
      const h = hand(m, "l"), k = ease(t, got + 1800, 500);
      // it goes on from below, under her chin
      shawl = { x: mix(h.x, w.x + 5, k), y: mix(h.y + 4, TABLE_Y + 2, k), f: k > 0.4 ? 0 : 1, z: 28 };
    }
    if (t >= got + 2400) shawl = { x: w.x + 5, y: TABLE_Y + 2, f: 0, z: 27.6 };
    const up = got + 2800, vase = { x: bx[2], y: BOARD_Y, z: 8 };
    let brush = { x: bx[2] + 1, y: BOARD_Y - 3, f: 1, z: 7.5 };
    if (t >= got + 2400) { m.x = move(t, got + 2400, 700, over, bx[2]); m.step = during(t, got + 2400, got + 3100) ? 1 + (Math.floor(t / 220) % 2) : 0; }
    if (during(t, up + 400, up + 1200)) { m.l = m.r = "up"; m.dy = -2; m.face = "up"; }
    if (during(t, up + 1200, up + 2800)) {
      m.l = "hold"; m.r = "hold"; m.face = "down"; vase.y = shoulderY("pj") + 9; vase.z = 31; vase.x = m.x;
      brush = { x: m.x + 1, y: vase.y - 3, f: 1, z: 30 };
      if (t >= up + 2000) { m.r = "over"; const h = hand(m, "r"); brush = { x: h.x + 1, y: h.y + 6, f: 0, z: 30.9 }; }
    }
    if (during(t, up + 2800, up + 3600)) { m.l = "up"; m.r = "side"; m.dy = -2; const h = hand(m, "l"); vase.x = h.x + 1; vase.y = h.y + 3; }
    if (t >= up + 2800) {
      const held = () => { const h = hand(m, "r"); return { x: h.x + 1, y: h.y + 6, f: 0, z: 33 }; };
      const round = up + 3800, lick = up + 4600, turns = up + 8000;
      if (t < round) { m.r = "side"; brush = held(); }
      else if (t < turns) {
        m.face = t < lick ? "right" : "lick"; m.r = "lips"; m.hx = t >= lick && Math.floor(t / 500) % 2 ? 1 : 0;
        if (t < lick) m.r = "side";
        brush = held(); if (m.r === "lips") brush = { x: m.x + 3, y: headTop("pj") + 14 + m.dy, f: 1, z: 33 };
      } else { m.face = "left"; m.l = "fwd"; m.r = "rest"; const h = hand(m, "l"); brush = { x: h.x - 1, y: h.y + 5, f: 0, z: 33 }; }
      // awake, the shawl lies over her sleeves
      if (t >= up + 5600) { w.hx = 0; w.hy = 0; w.face = "right"; w.r = "table"; w.l = "table"; shawl = { ...shawl, x: w.x, y: TABLE_Y + 3 }; }
    }
    s.night(lay, c);
    s.thing("chair-w", "chair", 0, c - 8, FLOOR, 5); s.thing("chair-m", "chair", 0, chairX, FLOOR, 5);
    s.thing("trayN", "trayN", 0, c + 2, TABLE_Y + 4, 24);
    s.thing("shawl", "shawl", shawl.f, shawl.x, shawl.y, shawl.z);
    s.thing("brush", "brush", brush.f, brush.x, brush.y, brush.z);
    s.thing("vase-yellow", "yellow", 0, vase.x, vase.y, vase.z);
    s.filled = ["blue", "green"];
    s.add(w); if (m.op > 0) s.add(m);
  },
  // No card for the kitchen: across the bottom of the screen.
  walk(s, t, again, cellNo) {
    const W = s.lay.W, group = [["pj"], ["wife"], ["boy", "girl", "tiny"], ["godma", "friend", "aunt"], ["man", "wife"], ["man", "wife"]][cellNo];
    const gap = cellNo === 1 ? 0 : 19, span = W - 24 - gap * (group.length - 1), sp = span / (DUR.walk - 2000);
    group.forEach((who, i) => {
      const x = Math.round(12 + gap * (group.length - 1 - i) + Math.max(0, t - 900) * sp), on = t > 900 && t < DUR.walk - 1100;
      const p = person(who, Math.min(W - 12, x), { step: on ? 1 + (Math.floor(t / 260 + i) % 2) : 0, face: "right", op: Math.min(ease(t, 0, 700), 1 - ease(t, DUR.walk - 900, 800)) });
      if (cellNo === 0) { p.face = "nose"; p.dy = -1 - (Math.floor(t / 260) % 2); p.l = p.r = "chest"; }
      if (cellNo === 1) { p.l = "near"; p.r = "near"; const h = hand(p, "r"); s.thing("flat", "flat", 3, p.x, h.y + 2, 31, p.op); }
      if (cellNo === 2) {
        if (who === "tiny") { p.l = "across"; p.r = "fwd"; const h = hand(p, "r"); s.thing("chick", "chick", 1, h.x - 1, h.y + 2, 33, p.op); }
        else { p.r = Math.floor(t / 1200 + i) % 2 ? "lips" : "fwd"; p.face = p.r === "lips" ? "bite" : "right"; const h = hand(p, "r"); s.thing(`bun-${who}`, "bite", 0, h.x, h.y + 1, 33, p.op); }
      }
      if (cellNo === 3) { p.l = "chest"; p.r = "chest"; s.thing(`parcel-${i}`, "parcel", 0, p.x + 1, shoulderY(who) + 10, 31, p.op); }
      if (cellNo === 4) {
        p.l = p.r = "hold";
        if (who === "man") { p.r = "fwdDown"; p.l = "across"; [["blue", -1], ["yellow", 5], ["green", 11]].forEach(([c, dx]) => s.thing(`vase-${c}`, c, 0, p.x + dx, shoulderY(who) + 9, 31 + dx / 100, p.op)); }
        else { p.r = "fwd"; p.l = "rest"; const h = hand(p, "r"); s.thing("spoons", "spoons", 0, h.x, h.y + 3, 33, p.op); }
      }
      if (cellNo === 5) { p.r = Math.floor(t / 1300 + i) % 2 ? "lips" : "fwd"; p.face = p.r === "lips" ? "bite" : "right"; const h = hand(p, "r"); s.thing(`half-${who}`, "half", i, h.x, h.y + 1, 33, p.op); }
      s.add(p);
    });
  },
};

// The state of a moment. again: a later door or board of the same date.
function state(scene, t, lay, again = false, cellNo = 0, wx = DRY) {
  const s = {
    scene, lay, people: [], things: [], filled: [],
    gale: wx.storm || wx.wind, rain: wx.rain || wx.storm,
    put(k, sp, f, x, y, z, op = 1) { if (op > 0) this.things.push({ k, sp, f, x, y, z, op }); },
    // by its foot: the middle of its bottom row
    thing(k, sp, f, cx, by, z, op = 1, w = null) {
      const fr0 = ART[sp].frames[f], W = fr0[0].length;
      this.things = this.things.filter((q) => q.k !== k);
      if (op > 0) this.things.push({ k, sp, f, x: Math.round(cx - (W >> 1)), y: Math.round(by - fr0.length + 1), z, op, ...(w ? { w } : {}) });
    },
    add(p) { this.people.push(p); },
    night() {},
  };
  SCENES[scene](s, Math.max(0, Math.min(DUR[scene], t)), again, cellNo);
  return s;
}

// ---- the pictures of a moment, back to front: [{ k, sp, f, x, y, z, op }]
// (x, y: art px of the frame's top left; the ring is one px more).
// o: { wx, cell, amb, again, boarded, lit }
function layers(lay, scene, t, o = {}) {
  const wx = o.wx || DRY, cellNo = o.cell ?? 0, amb = o.amb ?? t, tick = Math.floor(amb / 400) % 2;
  const s = state(scene, t, lay, o.again, cellNo, wx), L = [];
  const add = (k, sp, f, x, y, z, op = 1, extra) => { if (op > 0) L.push({ k, sp, f, x, y, z, op, ...extra }); };
  for (const q of s.things) add(q.k, q.sp, q.f, q.x, q.y, q.z, q.op, q.w ? { w: q.w } : null);
  const kitchen = scene !== "walk", night = cellNo === 0 || cellNo === 5, doorScene = DOOR_SCENES.includes(scene);
  if (kitchen) {
    const open = lay.door !== null && (doorScene || wx.hot);
    add("table", lay.small ? "tableS" : "table", 0, lay.t0, TABLE_Y + 1, 18);
    if (lay.door !== null) add("door", "door", open ? 1 : 0, lay.door, FLOOR - 36, 4);
    if (lay.win !== null) {
      const sky = wx.fog ? 6 : wx.wet && !night ? 6 : [0, 1, 2, 3, 4, 5][cellNo];
      add("sky", "sky", sky, lay.win, 20, 3);
      const pane = (name, f = tick) => add(`pane-${name}`, "pane", PANES.indexOf(name) * 2 + f, lay.win - 3, 19, 3.5);
      if (night && !wx.wet && !wx.fog) pane("moon");
      if (wx.rain || wx.storm) pane("rain");
      if (wx.snow) { pane("snow"); pane("sill", 0); }
      if (wx.fog) pane("fog");
      if (wx.freeze) pane("frost", 0);
      if (wx.hot) pane("open", 0);
    }
    const lit = scene === "vases" || scene === "half" || scene === "lamp" || wx.fog;
    add("lamp", "lamp", lit ? 1 : 0, lampX(lay), WALL_TOP, 6.5);
    // the board and the vases outside the scenes that move them
    const has = (k) => s.things.some((q) => q.k === k), bx = VX(lay), mid = lay.small ? lay.t0 + 23 : BOARD_MID;
    const hung = o.boarded || scene === "half" || scene === "lamp";
    if (!["board", "vases"].includes(scene) && lay.oven !== null) {
      if (!hung) { if (scene !== "door" && scene !== "postman") add("lean", "lean", 0, lay.oven, FLOOR - 29, 6); }
    }
    if (!["board", "vases"].includes(scene) && hung && cellNo >= 3) {
      const w = lay.small ? lay.t1 - lay.t0 : 66;
      add("board", "board", 0, mid - (w >> 1), BOARD_Y - 4, 7, 1, { w });
      add("wedge", "paper", 2, bracketX(lay) - 1, BOARD_Y + 2, 9);
      for (const c of COLOURS) if (!has(`vase-${c}`)) {
        const fr0 = ART[c].frames[0];
        add(`vase-${c}`, c, 0, bx[VPOS[c]] - (fr0[0].length >> 1), BOARD_Y - fr0.length + 1, 8);
      }
      // at night they are full: the spoons, the brush, the towel
      if (cellNo === 5) {
        add("spoons", "spoons", 0, bx[0] - 4, BOARD_Y - 15, 7.5);
        add("towel", "towel", 1, bx[1] - 4, BOARD_Y - 10, 7.5);
        if (scene === "half" && !has("brush")) add("brush", "brush", 1, bx[2] - 1, BOARD_Y - 10, 7.5);
      }
    }
    if ((scene === "door" || scene === "postman") && lay.oven !== null) {
      add("oven", "oven", 0, lay.oven, FLOOR - 13, 8);
      add("flat", "flat", 1, lay.oven, FLOOR - 16, 8.5);
    }
  }
  // the people: legs, head and arms, each a picture of its own
  for (const p of s.people) {
    const P = WHO[p.who], outside = kitchen && lay.door !== null && p.x > lay.door + 9 && !(doorScene && p.who === "wife"), out_ = outside || !kitchen;
    // the open door is as cold as the step
    const cold = out_ || (kitchen && doorScene && p.who === "wife" && p.x > lay.door);
    // the hood goes back and the snow goes, by a fade, as they come in at the door
    const fresh = !kitchen ? 1 : lay.door === null ? 0 : Math.max(0, Math.min(1, (p.x - lay.door - 9) / 7));
    const coat = !wx.hot || wx.wet, hooded = P.coat && wx.wet && fresh > 0 && !(wx.snow && (P.hat || P.cap));
    const short = wx.hot && (!P.coat || !coat);
    const bare = P.hat && wx.hot && !wx.wet;
    const z = 10 + p.z, x = p.x, hy = headTop(p.who) - 3 + p.dy + p.hy;
    const step = p.lean ? 6 : !p.step && wx.wind && outside && Math.floor(amb / 400) % 3 ? 5 : p.step, lean = p.lean || 0;
    const bodyH = P.h - P.hw;
    add(`body-${p.who}`, `${p.who}${P.coat && !coat ? "Shirt" : "Body"}`, step, x - 9, FLOOR - bodyH + 1 + p.dy, z, p.op);
    add(`head-${p.who}`, `${p.who}${bare ? "Uncap" : "Head"}`, Math.max(0, FACES.indexOf(p.face)), x - 8 + p.hx + lean, hy, p.headZ ?? z + 0.3, p.op);
    if (hooded) add(`hood-${p.who}`, `${p.who}Hood`, 0, x - 8 + p.hx + lean, hy, z + 0.4, p.op * fresh);
    for (const side of ["l", "r"]) {
      const d = side === "l" ? -1 : 1, sx = x + lean + d * halfW(p.who), sy = shoulderY(p.who) + p.dy;
      add(`arm${side}-${p.who}`, `${p.who}${short ? "Bare" : "Arm"}`, armFrame(p[side], d), sx - 17, sy - 19, (side === "l" ? p.zl : p.zr) || 27 + p.z, p.op, { hand: p[side] });
    }
    if (out_ && wx.snow) {
      add(`cap-${p.who}`, "cap", 0, x - 5 + p.hx, hy + (hooded ? 0 : P.hat || P.cap ? 0 : 2), z + 0.5, p.op * fresh);
      for (const d of [-1, 1]) add(`cap${d}-${p.who}`, "flake", 0, x + d * 4 - 2, shoulderY(p.who) - 1 + p.dy, z + 0.6, p.op * fresh);
    }
    if (wx.wind && outside && (P.style === "plaits" || P.style === "tied") && !hooded) add(`streak-${p.who}`, "streak", P.style === "plaits" ? 0 : 1, x - 11 + p.hx, hy + 7 + tick, z - 0.1, p.op);
    if (cold && wx.freeze && p.op > 0.5) {
      const k = ((amb + p.x * 37) % 1800) / 1800, d = p.face === "left" ? -1 : 1;
      if (k < 0.7) add(`breath-${p.who}`, "puff", k < 0.3 ? 0 : 1, x + p.hx + d * (6 + Math.round(k * 5)) - 3, hy + (P.hw === 9 ? 8 : 10) - Math.round(k * 3), 35, p.op * 0.95);
    }
  }
  return L.sort((a, b) => a.z - b.z);
}

// the lamp's left edge: at the table's door end, clear of the board
const lampX = (lay) => Math.min(lay.W - 12, lay.small ? lay.t1 + (lay.oven === null ? 6 : 12) : lay.t1 - 10);

// ---- the kitchen on its card (one decoration), or on the screen's bottom edge
const HPX = (FLOOR + 3) * 2, SINK = 4, UP_PX = HPX - SINK;
function paintBox(S, el, d) {
  const W = Math.floor(el.clientWidth / 2) - 2 || d.W, lay = layout(W, d.scene);
  const list = layers(lay, d.scene, d.t, d), old = new Map([...el.children].filter((n) => n.dataset.k).map((n) => [n.dataset.k, n]));
  let prev = null;
  if (d.scene !== "walk") {
    const night = d.cell === 0 || d.cell === 5, right = lay.door !== null ? lay.door + 17 : lay.W - 4;
    let wall = old.get("wall");
    if (!wall) { wall = document.createElement("div"); wall.dataset.k = "wall"; wall.style.cssText = "position:absolute;left:0;top:0;border-radius:4px 4px 0 0"; el.appendChild(wall); }
    old.delete("wall");
    wall.style.transform = `translate(0px,${WALL_TOP * 2}px)`;
    wall.style.width = `${Math.min(lay.W, right) * 2 + 2}px`; wall.style.height = `${(FLOOR + 1 - WALL_TOP) * 2}px`;
    wall.style.background = night ? "rgba(40,50,95,.38)" : "rgba(150,165,190,.2)";
    if (el.firstChild !== wall) el.insertBefore(wall, el.firstChild);
    prev = wall;
  }
  for (const l of list) {
    const sp = S[l.sp], ring = ART[l.sp].ring === false ? 0 : 1;
    let n = old.get(l.k);
    if (n && n.dataset.sp !== l.sp) { n.remove(); old.delete(l.k); n = null; }
    if (!n) n = frameEl(sp, l.f, 0, 0, { attrs: `data-k="${l.k}" data-sp="${l.sp}" data-f="${l.f}"` });
    old.delete(l.k);
    const sx = l.w ? l.w / ART[l.sp].frames[0][0].length : 1;
    const tf = `translate(${(l.x + 1 - ring) * 2}px,${(l.y + 1 - ring) * 2}px)${sx !== 1 ? ` scaleX(${sx.toFixed(3)})` : ""}`;
    if (sx !== 1) n.style.transformOrigin = "0 0";
    if (n.style.transform !== tf) n.style.transform = tf;
    if (n.style.opacity !== String(l.op)) n.style.opacity = String(l.op);
    if (n.dataset.f !== String(l.f)) { setFrame(n, sp, l.f); n.dataset.f = String(l.f); }
    if (l.hand) n.dataset.hand = l.hand;
    const after = prev ? prev.nextSibling : el.firstChild;
    if (n !== after) el.insertBefore(n, after);
    prev = n;
  }
  for (const n of old.values()) n.remove();
  let g = el.querySelector("[data-glow]");
  const on = d.scene !== "walk" && (d.scene === "vases" || d.scene === "half" || d.scene === "lamp" || d.wx.fog);
  if (!on) { if (g) g.remove(); return; }
  if (!g) el.insertAdjacentHTML("beforeend", steadyGlowHtml(34, (lampX(lay) + 5) * 2, (WALL_TOP + 9) * 2, { opacity: 0.55, attrs: "data-glow=\"lamp\"", bg: "radial-gradient(circle,rgba(255,205,110,.7),rgba(255,180,70,0) 68%)" }));
}
const MIN = 180, WIDE = 300;
function placeFor(run) {
  const cards = DECOR.forPass(run.owner), own = ownCard(run);
  for (const need of [WIDE, MIN]) {
    const fit = cards.filter((c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75 && (c.room != null ? c.room : c.top - KEEP.y) >= UP_PX);
    if (!fit.length) continue;
    const spec = { zone: "centre-top", w: Math.min(need, 300), h: HPX, inset: 0, sink: SINK }, spot = spotNeed(spec);
    const cost = Math.min(...fit.map((c) => blankCost(c, spot)));
    const c = pickCard(fit.filter((q) => blankCost(q, spot) <= cost + 1), need, { own, spot: spec });
    if (c) return c;
  }
  return null;
}
function onScreen(run, data) {
  const floor = keepClear(run.owner).floor, el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.dataset.kitchen = "";
  el.style.cssText = `position:absolute;left:0;width:100%;bottom:${Number.isFinite(floor) ? Math.max(0, innerHeight - floor) : 0}px;height:${HPX}px`;
  run.stage.appendChild(el);
  paintBox(sprites(), el, data);
  run.atEnd(() => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()));
  return { el, data, dead: false };
}
const kitEls = (kit) => (kit.el ? [kit.el] : boxesOf(kit).map((b) => b.el));
const kitOn = (kit) => !!kit && !kit.dead && kitEls(kit).length > 0;
function kitchenOn(run, H0, data) {
  if (kitOn(H0.kit)) return H0.kit;
  if (H0.kit && !H0.kit.dead) DECOR.retire(H0.kit);
  const at = placeFor(run), S = sprites();
  if (!at) { data.scene = "walk"; H0.kit = onScreen(run, data); return H0.kit; }
  data.W = Math.floor(at.width / 2) - 2;
  H0.kit = run.decorate({
    id: "kitchen", zone: "centre-top", w: Math.floor(at.width), h: HPX, inset: 0, sink: SINK, pick: onCardEl(at.el), grow: fadeIn, leave: fadeOut,
    data, draw: (box) => paintBox(S, box.el, box.data),
  });
  if (H0.kit.dead) return null;
  if (!kitOn(H0.kit)) { DECOR.retire(H0.kit); data.scene = "walk"; H0.kit = onScreen(run, data); }
  return H0.kit;
}
// Another scene: the picture as it was fades out over the new one, never a cut.
function crossFade(run, kit, was) {
  const S = sprites();
  for (const el of kitEls(kit)) {
    const old = el.cloneNode(true), o = { duration: 900, easing: "ease-in-out", fill: "forwards" }, gone = () => old.remove();
    for (const n of old.querySelectorAll("[data-k]")) n.removeAttribute("data-k");
    el.parentNode.insertBefore(old, el);
    paintBox(S, el, kit.data);
    run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o).finished.then(gone, gone);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { ...o, fill: "none" });
  }
  void was;
}
const STEP_MS = 70;
async function painter(run, H0) {
  const S = sprites();
  while (await run.sleep(STEP_MS)) {
    if (!kitOn(H0.kit)) continue;
    const d = H0.kit.data, now = performance.now();
    d.t = Math.min(DUR[d.scene], now - H0.from);
    d.amb = now - H0.born;
    for (const el of kitEls(H0.kit)) paintBox(S, el, d);
    // marked the moment the board is seen level, never when the sequence ends
    if (d.scene === "board" && d.t >= 26000 && !H0.D.st.boarded) diaryMark(H0.D, "boarded");
  }
}
async function play(run, ctx) {
  if (!(await run.settle(900))) return false;
  const H0 = run.sus || (run.sus = { born: performance.now(), D: diaryOf(run, "mlDate") });
  const st = H0.D.st, c = cell(ctx), n = st[`n${c}`] || 0;
  let scene = planOf(ctx, n);
  const again = !!st[scene];
  const data = { scene, t: 0, cell: c, amb: performance.now() - H0.born, wx: weatherOf(ctx), again, boarded: !!st.boarded || c >= 4, W: 150 };
  if (kitOn(H0.kit) && H0.kit.el) data.scene = scene = "walk";
  H0.from = performance.now();
  const had = H0.kit, kit = kitchenOn(run, H0, data);
  if (!kit) return run.sleep(1000);
  if (kit.el) scene = "walk";
  diaryMark(H0.D, `n${c}`, n + 1);
  if (scene === "door" || scene === "board") diaryMark(H0.D, scene);
  if (kit === had) {
    const before = kit.data.scene;
    data.W = kit.data.W;
    Object.assign(kit.data, data, { scene });
    crossFade(run, kit, before);
  }
  if (!H0.painting) { H0.painting = true; painter(run, H0).catch(() => {}); }
  for (;;) {
    if (!(await run.sleep(STEP_MS)) || kit.dead) return false;
    if (performance.now() - H0.from >= DUR[scene]) return true;
  }
}

defineSeason({
  id: "mladenci-rs",
  name: "Mladenci",
  aka: ["Младенци", "Mladenčići"],
  since: "0.3.4",
  version: 3,
  cultures: ["serbia"],
  region: "nationwide",
  date: DATE.fixed(3, 22),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the kitchen", id: "kitchen", min: 1 },
  },
  internals: { ART, ML_PAL, WHO, HANDS, FACES, DUR, CELLS, COLOURS, sceneOf, planOf, weatherOf, layout, state, layers, hand, slot, headTop, shoulderY },
});
