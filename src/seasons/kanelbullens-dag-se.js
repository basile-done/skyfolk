// kanelbullens-dag-se: Kanelbullens dag, 4 October (Sweden; a kitchen on a card: the dough rises under its cloth, is rolled out, spread and rolled up, sliced, baked golden, and the smell goes out at the window to a neighbour who comes with his cup)
//
// One kitchen on one card, one decoration: the oven at one end, the worktop
// along the middle, the window at the other end (cards of 260 px or more);
// on a card of 200 to 260 px the oven and the worktop only, the neighbour
// coming in at the card's edge; with no card for it the three walk along the
// bottom of the screen with the golden tray.
//
// The story, by time of day (planOf() decides; the unit tests pin it):
//   small hours and dawn "rise", morning "roll" then "slice" in turn,
//   afternoon "bake", dusk "fika", night "fika" three times then "last".
//
// A scene is a pure function of its time: state(scene, t, P, o); layers()
// turns a state into the pictures to draw. The painter repaints the box.

// ---- art. All frames are in art px on the kitchen's grid; scale 2.
const KB_PAL = {
  ...PAL, S: "#d99a74", M: "#a8693f", N: "#8a522e", P: "#e98f86", // skin's shade, the girl's skin and its shade, a cheek
  D: "#ecd7a4", E: "#c9a765", G: "#d9902c", H: "#6b3216", // pale dough and its shade, golden crust, the cinnamon spiral
  I: "#3f444c", J: "#6b727c", W: "#a9764a", X: "#70482a", // the dark worktop, wood and its shade
  C: "#c3cad2", K: "#6d7580", Q: "#efe6d2", q: "#c9bb9c", B: "#4a6fb0", Z: "#35528a", // steel, cloth, the blue shirt
  V: "#8a5c38", U: "#62402a", R: "#dbb42e", T: "#a5821c", A: "#dfe3e6", F: "#ffd27a", O: "#e89a3c", L: "#b7d1ef", // cardigan, raincoat, oven, its light, nightshirt
  8: "#f3bd5e", 1: "#232c4d", 2: "#e4a98c", 3: "#a9d6f4", 4: "#d98a62", 5: "#98a2ae", 6: "#7a4520", 7: "#d9ecfa", 9: "#c2443a", // the sky by phase and grey, the smell, frost, the oven gloves
};
const FLOOR = 45, H = 47, PW = 37, PC = 18, COUNTER = 31, STOOL = 7; // the kitchen's height in art px, a person's grid, the worktop's top row
const LAY = {
  wide: { W: 122, oven: 4, wl: 31, wr: 97, stool: 86, bk: 46, girl: 86, tray: 64, nb: 109, win: 73, buns: 8 },
  narrow: { W: 97, oven: 1, wl: 28, wr: 81, stool: 69, bk: 40, girl: 69, tray: 54, nb: 84, win: null, buns: 4 },
};

// ---- heads: 17 x 16, the head itself 11 wide in the middle, its top at row 4.
const FACES = ["open", "shut", "left", "right", "tilt", "sniff"];
const PEOPLE = {
  baker: { adult: true, skin: "s", shade: "S", hair: "b", top: "B", shade2: "Z", legs: "X", apron: 1 },
  girl: { adult: false, skin: "M", shade: "N", hair: "k", top: "9", shade2: "d", legs: "Z", apron: 2 },
  nb: { adult: true, skin: "s", shade: "S", hair: "C", top: "V", shade2: "U", legs: "K", thin: true },
  night: { adult: false, skin: "M", shade: "N", hair: "k", top: "L", shade2: "B", legs: "M", gown: true },
};
function head(who, face, wear = "") {
  const p = PEOPLE[who], g = grid(19, 18), [P, L, V] = pen(g), c = 9, y0 = 4, s = p.skin;
  [5, 9, 11, 11, 11, 11, 11, 11, 11, 9, 5].forEach((w, i) => L(c - (w >> 1), c + (w >> 1), y0 + i, s));
  V(c + 5, y0 + 4, y0 + 7, p.shade); V(c + 4, y0 + 8, y0 + 9, p.shade);
  const lift = face === "sniff" ? -1 : 0, look = face === "left" || face === "tilt" || face === "sniff" ? -2 : face === "right" ? 2 : 0;
  if (who === "girl" || who === "night") {
    L(c - 3, c + 3, y0, "k"); L(c - 4, c + 4, y0 + 1, "k"); L(c - 5, c + 5, y0 + 2, "k"); V(c - 5, y0 + 3, y0 + 5, "k"); V(c + 5, y0 + 3, y0 + 5, "k");
    for (const d of [-1, 1]) { const x = c + d * 5; L(x - 1, x + 1, y0 - 3, "k"); L(x - 2, x + 2, y0 - 2, "k"); L(x - 2, x + 2, y0 - 1, "k"); L(x - 1, x + 1, y0, "k"); P(x - 1, y0 - 2, "I"); }
  } else if (who === "baker") {
    L(c - 2, c + 2, y0, "b"); L(c - 4, c + 4, y0 + 1, "b"); L(c - 5, c + 5, y0 + 2, "b"); V(c - 5, y0 + 3, y0 + 6, "b"); V(c + 5, y0 + 3, y0 + 6, "b"); L(c - 1, c + 2, y0 + 1, "l");
  } else {
    V(c - 5, y0 + 2, y0 + 6, "C"); V(c + 5, y0 + 2, y0 + 6, "C"); V(c - 4, y0 + 1, y0 + 2, "C"); V(c + 4, y0 + 1, y0 + 2, "C"); P(c - 1, y0, "C"); P(c + 1, y0, "C");
  }
  const ey = y0 + 5 + lift;
  for (const d of [-1, 1]) {
    const x = c + d * 3 - (d > 0 ? 1 : 0) + look;
    if (who === "nb") { L(x - 1, x + 2, ey - 2, "n"); P(x - 1, ey - 1, "n"); }
    if (face === "shut" || face === "sniff") L(x - 1, x + 1, ey + 1, "k");
    else { L(x, x + 1, ey, "k"); L(x, x + 1, ey + 1, "k"); P(x, ey, "n"); }
  }
  // the nose: a bump past the cheek when turned, so that it leads
  if (look < 0) { P(c - 6, ey + 1, p.shade); P(c - 6, ey + 2, p.shade); if (face === "sniff") P(c - 7, ey + 1, p.shade); }
  else if (look > 0) { P(c + 6, ey + 1, p.shade); P(c + 6, ey + 2, p.shade); }
  else P(c, ey + 3, p.shade);
  const mx = c + (look < 0 ? -1 : look > 0 ? 1 : 0);
  if (who === "baker") {
    for (let y = y0 + 8 + lift; y <= y0 + 12; y++) { const w = y < y0 + 11 ? 5 : y === y0 + 11 ? 4 : 2; L(c - w, c + w, y, "b"); }
    V(c - 5, y0 + 6, y0 + 8, "b"); V(c + 5, y0 + 6, y0 + 8, "b"); L(mx - 2, mx + 2, y0 + 8 + lift, "a"); L(mx - 1, mx + 1, y0 + 9 + lift, "d");
    for (const [dx, dy] of look > 0 ? [[-4, 7], [-3, 7], [-4, 6]] : look < 0 ? [[3, 7], [4, 7], [3, 6]] : [[4, 8], [5, 8]]) P(c + dx, y0 + dy, "n"); // flour on one cheek, a skin pixel from the eye
  } else {
    L(mx - 1, mx + 1, y0 + 8 + lift, "d");
    if (who !== "nb") { P(c - 4, y0 + 7, "P"); P(c + 4, y0 + 7, "P"); }
  }
  if (wear.includes("hat")) { L(c - 7, c + 7, y0 + 1, "X"); L(c - 4, c + 4, y0 - 2, "a"); L(c - 4, c + 4, y0 - 1, "a"); L(c - 4, c + 4, y0, "X"); L(c - 3, c + 3, y0 - 3, "a"); if (wear.includes("snow")) { L(c - 3, c + 3, y0 - 3, "n"); L(c - 4, c + 4, y0 - 2, "n"); L(c - 3, c + 3, y0 - 4, "g"); L(c - 7, c - 5, y0 + 1, "n"); L(c + 5, c + 7, y0 + 1, "n"); P(c - 5, y0, "g"); P(c + 5, y0, "g"); } }
  if (wear.includes("hood")) {
    const cl = who === "nb" ? ["R", "T"] : who === "girl" ? ["9", "d"] : ["e", "X"];
    L(c - 4, c + 4, y0 - 1, cl[0]); L(c - 6, c + 6, y0, cl[0]); L(c - 6, c + 6, y0 + 1, cl[0]);
    for (let y = y0 + 2; y <= y0 + 11; y++) { L(c - 7, c - 5, y, cl[0]); L(c + 5, c + 7, y, cl[1]); }
  }
  if (wear.includes("snow") && !wear.includes("hat")) { const top = wear.includes("hood") ? y0 - 1 : wear.includes("hat") ? y0 - 3 : who === "nb" ? y0 : who === "baker" ? y0 : y0 - 3;
    for (let x = 0; x < 19; x++) for (let y = top - 1; y < top + 5; y++) if (g[y] && g[y][x] !== "." && (y === 0 || g[y - 1][x] === ".")) { P(x, y, "n"); if (y > 0) P(x, y - 1, "g"); break; } }
  return out(g);
}
// The head's two tilts and the hats it can wear, as frames.
const WEARS = ["", "hat", "snow", "hat snow", "hood", "hood snow"];
const headFrames = (who) => WEARS.flatMap((w) => FACES.map((f) => {
  const rows = head(who, f, w);
  if (f !== "tilt") return rows;
  // tilted: the crown leans three px, the cheeks one
  return rows.map((r, y) => (y < 8 ? r.slice(3) + "..." : y < 12 ? r.slice(1) + "." : r));
}));
const headIdx = (face, wear) => WEARS.indexOf(wear) * FACES.length + FACES.indexOf(face);

// ---- bodies. A hand's place is [from the person's centre, from the shoulder row].
const POSES = {
  rest: { l: [-7, 9], r: [7, 9] }, work: { l: [-8, 6], r: [8, 6] }, pin: { l: [-9, 6], r: [9, 6] },
  tray: { l: [-14, 11], r: [14, 11] }, trayLow: { l: [-13, 10], r: [13, 10] },
  inL: { l: [-12, 10], r: [-7, 11] }, holdL: { l: [-11, 4], r: [6, 9] }, pat: { l: [-10, 7], r: [6, 9] }, pickL: { l: [-12, 5], r: [6, 9] }, touch: { l: [-6, 9], r: [2, 4] }, lean: { l: [-12, 3], r: [-5, 5] },
  cut0: { l: [-6, 7], r: [9, 2] }, cut1: { l: [-6, 7], r: [9, 6] },
  high: { l: [-11, -9], r: [10, -3] }, high2: { l: [-9, -10], r: [10, -2] },
  spoonA: { l: [-7, 6], r: [-3, 6] }, spoonB: { l: [-7, 6], r: [3, 6] },
  lift: { l: [-6, 9], r: [8, 2] }, look: { l: [-8, 7], r: [6, 9] },
  offerL: { l: [-12, 0], r: [-8, 1] }, offerR: { l: [5, -2], r: [12, -2] }, both: { l: [-3, 6], r: [3, 6] },
  cup: { l: [-6, 9], r: [8, 3] }, cupPut: { l: [-6, 9], r: [11, 6] }, takeL: { l: [-11, -4], r: [6, 9] }, getL: { l: [-11, -1], r: [6, 9] },
  cupHi: { l: [-6, 9], r: [8, -3] }, cupTake: { l: [-12, 4], r: [8, 3] },
  strip1: { l: [-9, 2], r: [0, 5] }, strip2: { l: [-9, 2], r: [3, 8] }, strip3: { l: [-9, 2], r: [6, 11] },
  give: { l: [-12, -4], r: [6, 9] }, eat: { l: [-7, 9], r: [2, -4] },
  reachR: { l: [-7, 9], r: [13, 6] }, reachL: { l: [-13, 6], r: [7, 9] }, holdHat: { l: [-6, -9], r: [8, 3] },
  fan0: { l: [-13, -9], r: [6, 9] }, fan1: { l: [-12, -4], r: [6, 9] },
  trayCarry: { l: [-14, 11], r: [14, 11] },
  grab: { l: [-8, -2], r: [6, 9] }, peel: { l: [-13, -5], r: [6, 9] }, whisper: { l: [-16, -9], r: [2, -5] },
  cupL: { l: [-9, 3], r: [7, 9] }, cupPutL: { l: [-14, 6], r: [7, 9] }, cupPutN: { l: [-11, 6], r: [7, 9] },
  stripEat: { l: [-11, -1], r: [1, -5] }, chopUp: { l: [-6, 7], r: [9, -1] }, chopDn: { l: [-6, 7], r: [9, 1] },
};
const POSE_NAMES = Object.keys(POSES);
const WALK = ["rest", "trayCarry", "cup", "both"];
const BODY_FRAMES = [...POSE_NAMES.map((n) => [n, 0]), ...WALK.flatMap((n) => [[n, 1], [n, 2]])];
const bodyFrame = (pose, step = 0) => (step && WALK.includes(pose) ? POSE_NAMES.length + WALK.indexOf(pose) * 2 + step - 1 : POSE_NAMES.indexOf(pose));
const shoulder = (who) => (PEOPLE[who].adult ? 24 : 30);
const reachOf = (who) => (PEOPLE[who].adult ? 1 : 0.85);
// Where a person's two hands are, in the kitchen's art px.
function handsAt(who, pose, x, lift = 0) {
  const k = reachOf(who), s = shoulder(who) - lift;
  return Object.fromEntries(Object.entries(POSES[pose]).map(([side, [dx, dy]]) => [side, [x + Math.round(dx * k), s + Math.round(dy * k)]]));
}
function body(who, [name, step], sleeves) {
  const p = PEOPLE[who], g = grid(PW, H), [P, L, V] = pen(g), c = PC, t = shoulder(who), hip = p.adult ? 35 : 38, w = p.thin ? 4 : who === "baker" ? 7 : 4;
  const rain = sleeves === "rain", top = rain ? (who === "nb" ? "R" : who === "girl" ? "9" : "e") : p.top, shade = rain ? (who === "nb" ? "T" : who === "girl" ? "d" : "X") : p.shade2;
  const spread = [2, 4, 1][step];
  for (const d of [-1, 1]) {
    const foot = c + d * spread;
    for (let y = hip; y <= FLOOR - 2; y++) { const x = Math.round(c + d * 2 + ((foot - c - d * 2) * (y - hip)) / Math.max(1, FLOOR - 2 - hip)); L(x - 1, x + (d > 0 ? 1 : 0), y, p.legs); }
    if (who === "night") L(foot - 1, foot + 1, FLOOR, p.skin); else { L(foot - 2, foot + 1, FLOOR - 1, "k"); L(foot - 2, foot + 1, FLOOR, "k"); }
  }
  for (let y = t - 1; y <= hip; y++) { const half = y === t - 1 ? 2 : y === t ? w - 1 : w + (who === "baker" && y > t + 3 && y < hip ? 1 : 0); L(c - half, c + half, y, top); L(c + half - 1, c + half, y, shade); }
  if (p.gown || rain) for (let y = hip; y <= (p.gown ? FLOOR - 3 : hip + 4); y++) { const half = w + ((y - hip) >> 2); L(c - half, c + half, y, top); L(c + half - 1, c + half, y, shade); }
  if (who === "nb" && !rain) { V(c, t, hip, "U"); P(c - 1, t, "w"); P(c + 1, t, "w"); P(c + 1, t + 3, "y"); P(c + 1, t + 6, "y"); }
  if (p.apron && !rain) {
    const end = p.apron === 2 ? FLOOR - 1 : hip + 4, a = p.apron === 2 ? 4 : 5;
    for (let y = t + 3; y <= end; y++) L(c - a, c + a, y, "n");
    V(c - a, t, t + 2, "n"); V(c + a, t, t + 2, "n"); L(c - a, c + a, t + 7, "q"); V(c + a, t + 3, end, "q"); L(c - a, c + a, end, "q");
  }
  const pose = POSES[name], k = reachOf(who);
  for (const [side, d] of [["l", -1], ["r", 1]]) {
    const hx = c + Math.round(pose[side][0] * k), hy = t + Math.round(pose[side][1] * k), sx = c + d * (w - 1), sy = t + 1;
    const ex = Math.round((sx + hx) / 2) + d * 2, ey = Math.round((sy + hy) / 2) + 2;
    for (const o of [0, 1]) {
      line(g, sx, sy + o, ex, ey + o, o ? shade : top);
      line(g, ex, ey + o, hx, hy + o, sleeves === "rolled" ? (o ? p.shade : p.skin) : o ? shade : top);
    }
  }
  return out(g);
}
// The hands alone, drawn over what they hold; mitts: the oven gloves.
function hands(who, [name], mitts) {
  const p = PEOPLE[who], g = grid(PW, H), [, L] = pen(g), pose = POSES[name], k = reachOf(who), t = shoulder(who);
  for (const side of ["l", "r"]) {
    const x = PC + Math.round(pose[side][0] * k), y = t + Math.round(pose[side][1] * k);
    if (mitts) { L(x - 2, x + 2, y - 1, "9"); L(x - 2, x + 2, y, "9"); L(x - 2, x + 2, y + 1, "d"); L(x - 1, x + 1, y + 2, "Q"); }
    else { L(x - 1, x + 1, y, p.skin); L(x - 1, x, y + 1, p.skin); L(x + 1, x + 1, y + 1, p.shade); }
  }
  return out(g);
}
const SLEEVES = ["long", "rolled", "rain"];
const bodyFrames = (who) => SLEEVES.flatMap((s) => BODY_FRAMES.map((b) => body(who, b, s)));
const handFrames = (who) => [false, true].flatMap((m) => BODY_FRAMES.map((b) => hands(who, b, m)));
// Crouched before the oven, facing left: 27 wide, on the floor; the head goes
// on top. CHIN: the chin's row, and the head's top, in this sprite.
const CRH = 24;
function crouch(who, sleeves) {
  const p = PEOPLE[who], g = grid(27, CRH), [P, L, V] = pen(g), ad = p.adult, t = ad ? 8 : 12;
  const top = p.top, shade = p.shade2, chin = t + 1;
  for (let y = t; y <= 20; y++) { const x0 = 9 + ((y - t) >> 2); L(x0, x0 + (ad ? 9 : 6), y, top); L(x0 + (ad ? 8 : 5), x0 + (ad ? 9 : 6), y, shade); }
  for (let y = 19; y <= 21; y++) L(12, ad ? 22 : 19, y, p.legs); // the seat, on its heels
  for (const o of [0, 1, 2]) line(g, 15 + o, 20, 3 + o, 15, p.legs); // the thigh, the knee up
  for (const o of [0, 1, 2]) line(g, 3 + o, 15, 6 + o, 22, p.legs);
  L(3, 9, 22, "k"); L(3, 9, 23, "k"); L(17, 21, 23, "k"); V(19, 20, 22, p.legs); V(20, 20, 22, p.legs);
  if (p.apron) { L(9, 13, 18, "n"); L(9, 12, 19, "n"); }
  const sleeve = (x0, y0, x1, y1, c, d) => { for (const o of [0, 1]) line(g, x0, y0 + o, x1, y1 + o, o ? d : c); };
  const skin = sleeves === "rolled" ? [p.skin, p.shade] : [top, shade];
  {
    sleeve(12, t + 3, 6, 16, top, shade); sleeve(6, 16, 5, chin + 3, ...skin);
  }
  return out(g);
}
// The two hands under the chin, drawn over the head.
function chinHands(who) {
  const p = PEOPLE[who], g = grid(27, CRH), [, L] = pen(g), y = (p.adult ? 8 : 12) + 1;
  for (const x of [3, 9]) { L(x, x + 2, y, p.skin); L(x, x + 2, y + 1, p.skin); L(x, x + 2, y + 2, p.shade); }
  return out(g);
}
const CROUCH = (who) => [crouch(who, "long"), crouch(who, "rolled")];

// ---- things
// A coil, 8 x 8: a round bun, the spiral dark, two specks of pearl sugar.
const COIL = (golden) => { const rows = ["..GGGG..", ".GHHHHn.", "GH8888HG", "GH8HH8HG", "GH8H88HG", "GH8HHHHG", ".nH8888.", "..GGGG.."]; return golden ? rows : rows.map((r) => r.replace(/G/g, "E").replace(/8/g, "D").replace(/H/g, "l")); };
// The tray: frames golden * 9 + count (up to 8, two rows of four, the front
// row below the back one).
function tray(golden, count, rows = 2) {
  const w = 37, h = rows * 8 + 3, g = grid(w, h), [, L] = pen(g);
  for (let y = 0; y < h; y++) L(0, w - 1, y, y === 0 ? "K" : y === h - 1 ? "k" : "I");
  let rowsOut = out(g);
  for (let i = 0; i < count; i++) rowsOut = stamp(rowsOut, COIL(golden), 1 + (i % 4) * 9, 1 + Math.floor(i / 4) * 8);
  return rowsOut;
}
const TRAY8 = [0, 1].flatMap((k) => [...Array(9).keys()].map((n) => tray(k, n)));
const TRAY4 = [0, 1].flatMap((k) => [...Array(9).keys()].map((n) => tray(k, Math.min(4, n), 1)));
// The bun by itself: golden whole, then less for each strip pulled, the soft middle, half eaten.
const BUN = [COIL(1), COIL(0),
  ["........", "..GGG...", ".GHHHG..", "GH888HG.", "GH8H8HG.", ".H8HHHG.", "..HGGG..", "........"],
  ["........", "........", "..GGGG..", ".GHHHHG.", ".GH88HG.", ".GH8HHG.", ".GH888G.", "..GGGG.."],
  ["........", "........", "........", "..DDDD..", "..DHHD..", "..DHDD..", "..DDDD..", "........"],
  ["........", "........", "........", "........", "..DD....", "..DHD...", "..DDDD..", "........"],
];
const STRIP = [1, 2, 3].map((n) => { const g = grid(10, 13), [P] = pen(g); for (let y = 0; y < n * 3; y++) { const x = 4 + Math.round(2 * Math.sin(y * 0.9)); P(x, y, y % 4 === 3 ? "H" : "G"); P(x + 1, y, "G"); } return out(g); });
// The oven, 26 x 19. 0: shut, its window lit; 1: the door down and the hole.
function oven(open) {
  const g = grid(26, 19), [P, L, V] = pen(g);
  L(0, 25, 0, "K"); for (let y = 1; y <= 17; y++) L(0, 25, y, "A"); V(25, 1, 17, "C"); L(0, 25, 18, "K");
  L(2, 23, 1, "C"); for (const x of [4, 7, 18, 21]) { P(x, 2, "k"); P(x, 3, "K"); }
  for (let y = 5; y <= 15; y++) L(2, 23, y, "K");
  for (let y = 6; y <= 14; y++) L(3, 22, y, open ? "k" : "X");
  if (!open) { L(3, 22, 14, "F"); L(3, 22, 13, "O"); L(3, 22, 6, "F"); L(6, 19, 16, "K"); }
  else { L(3, 22, 9, "K"); L(3, 22, 13, "K"); for (let y = 15; y <= 18; y++) L(0, 25, y, y === 15 ? "K" : y === 18 ? "K" : "C"); }
  return out(g);
}
// The four buns seen through the oven's window, growing and browning: 5 stages.
const BAKE = [0, 1, 2, 3, 4].map((k) => {
  const g = grid(20, 8), [P, L] = pen(g), c = k < 2 ? "D" : k < 3 ? "l" : "G", s = k < 2 ? "l" : "H";
  L(0, 19, 7, "K");
  for (let i = 0; i < 4; i++) {
    const x = 2 + i * 5, hh = [3, 4, 5, 5, 6][k], y0 = 7 - hh;
    for (let y = y0; y < 7; y++) L(x - (y === y0 ? 1 : 2), x + (y === y0 ? 1 : 2), y, c);
    P(x, y0 + 1, s); P(x + 1, y0 + 2, s); P(x, Math.min(6, y0 + 3), s); P(x - 1, y0 + 2, s); if (k > 1) { P(x - 1, y0, "n"); P(x + 1, y0, "n"); }
  }
  return out(g);
});
// The worktop: a dark slab, cupboards under its left part, an open end on a leg.
function counter(w, cup) {
  const g = grid(w, FLOOR - COUNTER + 1), [P, L, V] = pen(g), n = FLOOR - COUNTER;
  L(0, w - 1, 0, "J"); L(0, w - 1, 1, "I"); L(0, w - 1, 2, "I");
  for (let y = 3; y <= n - 1; y++) L(1, cup, y, "W");
  for (let x = 3; x + 11 <= cup; x += 14) { V(x, 5, n - 3, "X"); V(x + 11, 5, n - 3, "X"); L(x, x + 11, 5, "X"); L(x, x + 11, n - 3, "X"); P(x + 9, 8, "Q"); }
  L(1, cup, n, "X"); V(w - 2, 3, n, "W"); V(w - 3, 3, n, "X");
  return out(g);
}
const STOOL_ART = [[".WWWWWWWWW.", ".XXXXXXXXX.", "..W.....W..", "..W.....W..", "..WWWWWWW..", "..W.....W..", "..W.....W.."]];
// The dough under its cloth: 0 covered, 1 lifted by a finger, 2 a corner held up.
const CLOTH = [0, 1, 2, 3].map((k) => {
  const g = grid(19, 14), [P, L] = pen(g), up = k === 1 ? 3 : 0;
  const dome = [5, 9, 13, 13, 15, 17, 17];
  dome.forEach((w, i) => { const y = 6 + i - up; L(9 - (w >> 1), 9 + (w >> 1), y, "Q"); if (i % 3 === 2) L(9 - (w >> 1), 9 + (w >> 1), y, "9"); });
  if (up) { for (let y = 10; y <= 12; y++) L(3, 15, y, y === 12 ? "E" : "D"); L(2, 16, 9, "q"); }
  if (k >= 2) {
    const [tx, ty] = k === 2 ? [10, 4] : [13, 8];
    for (let y = 6; y <= 13; y++) L(10, 18, y, ".");
    for (let y = 7; y <= 12; y++) L(9, y < 9 ? y + 7 : 16, y, y === 12 ? "E" : "D");
    for (const [dx, c] of [[-1, "Q"], [0, "Q"], [1, "9"]]) line(g, 8 + dx, 8, tx + dx, ty, c);
    L(tx - 1, tx + 1, ty, "Q");
  }
  return out(g);
});
// The dough: the ball, two sheets on the way, the sheet (frames 0 to 3).
const DOUGH = [[12, 10], [18, 8], [23, 9], [28, 9]].map(([w, h]) => {
  const g = grid(28, 10), [, L] = pen(g), x0 = (28 - w) >> 1;
  for (let y = 10 - h; y < 10; y++) { const e = w < 20 && (y === 10 - h || y === 9) ? 2 : w < 20 && (y === 11 - h || y === 8) ? 1 : 0; L(x0 + e, x0 + w - 1 - e, y, y === 9 ? "E" : "D"); }
  return out(g);
});
// The sheet spread brown from the left, 0 to 6 parts.
const SPREAD = [0, 1, 2, 3, 4, 5, 6].map((k) => {
  const g = grid(28, 9), [P, L] = pen(g), n = Math.round((28 * k) / 6);
  for (let y = 0; y < 9; y++) L(0, 27, y, y === 8 ? "E" : "D");
  if (n) for (let y = 1; y < 8; y++) { L(1, Math.max(1, n - 2), y, "6"); for (let x = 3 + (y % 3); x < n - 3; x += 4) P(x, y, "H"); }
  return out(g);
});
// Rolling up: each half's roll grows from the near edge (frames left * 5 +
// right); his half comes out a pixel thicker. The spiral shows at both ends.
const ROLL = [0, 1, 2, 3, 4].flatMap((a) => [0, 1, 2, 3, 4].map((b) => {
  const g = grid(32, 11), [P, L, V] = pen(g);
  for (const [k, x0, x1, thick, end] of [[a, 2, 15, 1, 3], [b, 16, 29, 0, 28]]) {
    const hh = k ? Math.min(8, 2 + k + (k > 1 ? thick : 0)) : 0, flat = Math.max(0, Math.floor(9 - k * 2.25)), top = 11 - hh;
    for (let y = top - flat; y < top; y++) L(x0, x1, y, y === top - flat ? "D" : "6");
    if (!hh) continue;
    for (let y = top; y < 11; y++) L(x0, x1, y, y === top ? "n" : y === 10 ? "X" : y >= 8 ? "E" : "D");
    for (let x = x0 + 4; x < x1 - 1; x += 5) for (let y = top + 1; y < 10; y++) P(x + ((y - top) >> 2), y, "E");
    if (hh < 4) continue;
    // the cut end: a round face with the cinnamon wound in it
    const cy = top + (hh >> 1), r = hh / 2;
    for (let y = top; y < 11; y++) for (let x = end - 3; x <= end + 3; x++) {
      const d = Math.hypot((x - end) * 1.15, y + 0.5 - (top + r));
      if (d > r + 0.4) { if (end < 16 ? x < end : x > end) P(x, y, "."); continue; }
      P(x, y, d > r - 0.9 ? "G" : "D");
    }
    for (const [dx, dy] of [[0, 0], [1, 0], [1, -1], [0, -2], [-1, -1], [-2, 0], [-1, 1], [0, 2], [1, 2], [2, 1]]) if (Math.abs(dy) < r - 0.5) P(end + dx, cy + dy, "H");
  }
  return out(g);
}));
// The log being sliced, its cut end with the spiral: n slices gone, 0 to 8.
const LOG = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
  const g = grid(26, 7), [P, L] = pen(g), w = 25 - Math.round(n * 2.6);
  for (let y = 1; y < 7; y++) L(0, w - 1, y, y === 6 ? "E" : "D");
  L(1, w - 2, 0, "D"); for (let x = 3; x < w - 4; x += 5) { P(x, 2, "E"); P(x + 1, 3, "E"); }
  if (w > 3) { for (let y = 1; y < 6; y++) L(w - 4, w - 1, y, "D"); L(w - 3, w - 2, 1, "H"); P(w - 4, 2, "H"); P(w - 4, 3, "H"); L(w - 3, w - 2, 4, "H"); P(w - 1, 3, "H"); P(w - 2, 2, "H"); }
  return out(g);
});
const PIN = [["...WWWWWWWWWWWW...", "XXXllllllllllllXXX", "XXXWWWWWWWWWWWWXXX", "...XXXXXXXXXXXX..."]];
// pointing down in the hand; lying on the worktop.
const KNIFE = [[".XX.", ".XX.", ".XX.", "KKKK", "nCCK", "nCCK", "nCCK", "nCCK", ".nCK", "..CK", "...K"]];
KNIFE.push([...blank(11, 9), "XXXKnnnnnn.", "XXXKCCCCCKK"]);
KNIFE[0] = KNIFE[0].map((r) => r + ".......");
const SPOON = [[".WW", ".W.", ".W.", "WWW", "WWW", ".W."]];
const BOWL = [[".nnnnn.", "BnnnnnB", "BBBBBBB", ".ZZZZZ."]];
const CUP = [["BBBBB..", "BvBBBBB", "BvBBB.B", "BvBBBBB", ".BBB..."]];
const STEAM = [[".C...", "..C..", ".C...", "..C.."], ["..C..", ".C...", "..C..", ".C..."]];
// The smell: three thin wavy brown lines; 0 and 1 upright, 2 bent by the wind.
const SMELL = [0, 1].map((k) => { const g = grid(13, 12), [P] = pen(g); for (const x of [2, 6, 10]) for (let y = 0; y < 12; y++) P(x + [0, 1, 1, 0, -1, -1][(y + k * 3) % 6], y, "6"); return out(g); });
SMELL.push((() => { const g = grid(13, 12), [P] = pen(g); for (const y of [2, 6, 10]) for (let x = 0; x < 13; x++) P(x, y + [0, 1, 1, 0, -1, -1][x % 6] - (x > 7 ? 1 : 0), "6"); return out(g); })());
const SPECK = [["n.", ".."]];
const BEARD = [["n...n..n", "..n....n", ".n..n...", "....n..n"]];
const DROP = [["vv", "vv"]];
// The cloth he fans with, two frames: hanging and swung out.
const RAG = [["nnnnnn.", "999999.", "nnnnnn.", "nnnnnn.", "999999.", "nnnnn..", ".nnn..."], ["..nnnnn", ".999999", "nnnnnnn", "nnnnnn.", "99999..", "nnnn...", "nn....."]];
const PUFFB = [[".ggg.", "gnnng", ".ggg."]];
const HUSH = [["nn", "nn"]];
// The window, 34 wide, 24 tall: its sky (night, dawn, day, dusk, grey), then
// what is in the weather, the frost, the frame with its two panes, and a
// casement swung open (left or right).
const WW = 34, WH = 24, PANE = 15;
const rect = (ch) => { const g = grid(WW - 2, WH - 2), [, L] = pen(g); for (let y = 0; y < WH - 2; y++) L(0, WW - 3, y, ch); return out(g); };
const SKY = ["1", "2", "3", "4", "5"].map(rect);
const WEATHER = (() => {
  const mk = (fn) => { const g = grid(32, 22), [P, L, V] = pen(g); fn(P, L, V); return out(g); };
  const rain = (s) => mk((P) => { for (let i = 0; i < 26; i++) { const x = (i * 13 + 3) % 31, y = (i * 7 + s * 3) % 20; P(x, y, "v"); P(x, y + 1, "g"); } });
  const snow = (s) => mk((P, L) => { for (let i = 0; i < 22; i++) { const x = (i * 11 + s) % 31, y = (i * 7 + s * 2) % 19; P(x, y, "n"); P(x + 1, y, "n"); } L(0, 31, 21, "n"); L(0, 31, 20, "n"); });
  const fog = mk((P, L) => { for (const y of [3, 4, 8, 9, 10, 14, 15, 19]) for (let x = (y * 3) % 2; x < 32; x += 1) if ((x + y) % 4) P(x, y, "A"); });
  const bare = (s) => { const g = grid(32, 22), [P] = pen(g); const y = s ? 3 : 12, to = s ? 26 : 30;
    line(g, 31, 9, 17, y, "X"); line(g, 31, 10, 17, y + 1, "X"); line(g, 22, 8, 15, y + (s ? 8 : -6), "X"); line(g, 25, 9, 20, to > 28 ? 20 : 1, "X");
    for (const [x, dy] of [[16, 0], [14, s ? 8 : -6], [20, 3], [24, -2], [19, -1]]) { P(x, y + dy, "e"); P(x + 1, y + dy, "e"); P(x, y + dy + 1, "e"); }
    for (let i = 0; i < 18; i++) { const x = (i * 17 + s * 5) % 30, yy = (i * 7 + s * 4) % 19; P(x, yy, "g"); P(x + 1, yy + 1, "v"); } return out(g); };
  return { frames: [blank(32, 22), rain(0), rain(1), snow(0), snow(1), fog, bare(0), bare(1)] };
})();
const WX = { none: 0, rain: 1, snow: 3, fog: 5, storm: 6 };
// frost flowers, clear in a round hole where he breathed (right pane). 0: the
// round hole; 1 to 3: it grows when he comes, until only a ring is left along
// the right pane's sides and bottom, over his coat but never over his hat,
// face, cup or hand.
const FROST = [0, 10, 13, 99].map((grown) => {
  const g = grid(32, 22), [P] = pen(g);
  for (let y = 0; y < 22; y++) for (let x = 0; x < 32; x++) {
    const d = Math.hypot(x - 23.5, (y - 11) * 1.05), edge = Math.min(x, 31 - x, y, 21 - y, Math.abs(x - 15.5));
    if (grown && x > 15 && ((y > 3 && y < 7) || (x < 24 && y > 11 && y < 20))) continue; // his hat's brim, his cup and hand
    const ring = grown && x > 15 && (x < 19 || x > 29 || y > 18);
    if (!ring && d < (grown || 8)) continue;
    if (ring || (!grown && d < 9.2) || edge < 2 || (x * 5 + y * 3) % 7 < 3) P(x, y, (x + y * 2) % 5 === 0 ? "n" : "7");
  }
  return out(g);
});
// the frame: 0 both panes shut, 1 the left casement open, 2 both open; 3 + the same with a white sill
function windowFrame(open, sill) {
  const g = grid(WW + 8, WH + 3), [P, L, V] = pen(g), x0 = 4;
  L(x0, x0 + WW - 1, 0, "W"); L(x0, x0 + WW - 1, WH - 1, "W"); V(x0, 0, WH - 1, "W"); V(x0 + WW - 1, 0, WH - 1, "W");
  if (open < 2) V(x0 + 16, 1, WH - 2, "W");
  L(x0 - 1, x0 + WW, WH, "q"); L(x0 - 1, x0 + WW, WH + 1, "X");
  for (const [d, x, on] of [[-1, x0, open >= 1], [1, x0 + WW - 1, open >= 2]]) if (on) for (let i = 1; i <= 4; i++) { V(x + d * i, i, WH - 1 - i, i === 4 ? "W" : "g"); P(x + d * i, i, "W"); P(x + d * i, WH - 1 - i, "W"); }
  if (open === 0) { line(g, x0 + 3, 9, x0 + 9, 3, "n"); line(g, x0 + 20, 9, x0 + 26, 3, "n"); }
  if (sill) { L(x0 - 1, x0 + WW, WH - 1, "n"); L(x0 - 1, x0 + WW, WH, "n"); }
  return out(g);
}
const FRAME = [0, 1].flatMap((s) => [0, 1, 2].map((o) => windowFrame(o, s)));
// The neighbour outside the right pane, clipped to it: nose first, further,
// all of the face with eyes shut, eyes open with the cup held up. Frames:
// variant (fair, snow, rain, storm) * 4 + stage.
const NB_WIN = (() => {
  const make = (variant, stage) => {
    const g = grid(PANE, 22), rain = variant === "rain", storm = variant === "storm";
    const wear = variant === "snow" ? "hat snow" : "hat";
    const h = head("nb", stage === 3 ? "open" : "sniff", wear);
    const coat = rain || storm ? "R" : "V", [P, L] = pen(g);
    const shift = [10, 5, 0, 0][stage];
    let rows = out(g);
    const gg = grid(PANE, 22), [Q, M, N] = pen(gg);
    for (let y = 16; y < 22; y++) M(1 + shift, 13 + shift, y, coat);
    for (let y = 17; y < 22; y++) Q(7 + shift, y, rain || storm ? "T" : "U");
    rows = stamp(out(gg), h, -2 + shift, 0);
    const k = rows.map((r) => r.split("")), put = (x, y, ch) => { if (x >= 0 && x < PANE && y >= 0 && y < 22) k[y][x] = ch; };
    if (stage === 3) {
      // the cup held up, a hand over it in the rain
      for (let y = 13; y < 18; y++) for (let x = 0; x < 5; x++) put(x, y, x === 1 ? "v" : "B");
      put(5, 14, "B"); put(5, 16, "B");
      for (let x = 0; x < 4; x++) { put(x, 18, "s"); put(x, 19, "S"); put(x, 20, coat); put(x + 1, 21, coat); }
      if (rain || storm) { for (let x = 0; x < 6; x++) { put(x, 11, "s"); put(x, 12, "S"); } put(5, 13, coat); put(6, 13, coat); put(6, 14, coat); }
    }
    if (storm) {
      // an arm up, the hand holding the brim down
      for (let x = 9; x < 14; x++) { put(x + shift, 2, "s"); put(x + shift, 3, "s"); put(x + shift, 4, "S"); }
      for (let y = 5; y < 18; y++) for (let x = 12; x < 15; x++) put(x + shift, y, x === 12 ? "k" : coat);
    }
    if (rain || storm) for (const [x, y] of [[0, 3], [12, 16], [3, 20], [13, 20], [9, 17], [1, 15], [6, 19], [11, 20]]) { put(x + shift, y, "g"); put(x + shift, y + 1, "v"); }
    return k.map((r) => r.join(""));
  };
  return ["fair", "snow", "rain", "storm"].flatMap((v) => [0, 1, 2, 3].map((s) => make(v, s)));
})();
const NB_VARIANT = ["fair", "snow", "rain", "storm"];

const art = (frames, ring = true) => ({ frames, pal: KB_PAL, ring });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((w) => [
    [`${w}Body`, art(bodyFrames(w))], [`${w}Head`, art(headFrames(w))], [`${w}Hands`, art(handFrames(w))],
  ])),
  girlCrouch: art(CROUCH("girl")), bakerCrouch: art(CROUCH("baker")), girlChin: art([chinHands("girl")]), bakerChin: art([chinHands("baker")]),
  tray8: art(TRAY8), tray4: art(TRAY4), bun: art(BUN), strip: art(STRIP),
  oven: art([oven(false), oven(true)]), bake: art(BAKE, false),
  counterWide: art([counter(LAY.wide.wr - LAY.wide.wl + 1, 45)]), counterNarrow: art([counter(LAY.narrow.wr - LAY.narrow.wl + 1, 34)]),
  stool: art(STOOL_ART), cloth: art(CLOTH), dough: art(DOUGH), spread: art(SPREAD), roll: art(ROLL), log: art(LOG),
  pin: art(PIN), knife: art(KNIFE), spoon: art(SPOON), bowl: art(BOWL), cup: art(CUP), steam: art(STEAM, false),
  smell: art(SMELL, false), speck: art(SPECK, false), beard: art(BEARD, false), drop: art(DROP, false), rag: art(RAG), breath: art(PUFFB, false), hush: art(HUSH),
  sky: art(SKY, false), weather: art(WEATHER.frames, false), frost: art(FROST, false), frame: art(FRAME), nbWin: art(NB_WIN, false),
};
const sprites = lazyArt(ART);

// ---- the story (pure)
const DUR = { rise: 18000, roll: 28000, slice: 26000, bake: 36000, fika: 28000, last: 22000 };
function sceneOf(ctx) {
  if (ctx.phase === "dawn" || (ctx.phase === "night" && ctx.rising)) return ["rise"];
  if (ctx.phase === "morning") return ["roll", "slice"];
  if (ctx.phase === "dusk") return ["fika"];
  if (ctx.phase === "night") return ["fika", "last"];
  return ["bake"];
}
// The nth sequence (from 0) of this part of the day.
function planOf(ctx, n = 0) {
  const list = sceneOf(ctx);
  if (ctx.phase === "night" && list.length > 1) return n < 3 ? "fika" : "last";
  return list[n % list.length];
}
// The buns on the tray as a fika opens: eight at dusk and four at night (four
// and two on a narrow card), one less for each fika seen, never the last.
function bunsAt(ctx, narrow, eaten = 0) {
  const full = ctx.phase === "night" ? (narrow ? 2 : 4) : narrow ? 4 : 8;
  return Math.max(2, full - eaten); // so that one is left after it
}
// Whether the fikas before left one bun only, so that one is fetched first.
function refillOf(ctx, narrow, eaten) {
  return eaten > 0 && bunsAt(ctx, narrow, 0) - eaten < 2;
}
// What the weather changes.
function looksOf(ctx) {
  const f = ctx.family, hot = ctx.temperature != null && ctx.temperature >= 25 && f !== "rain" && f !== "storm" && f !== "snow";
  const freezing = ctx.band === "freezing", storm = f === "storm", rain = f === "rain", snow = f === "snow";
  const wind = windOf(ctx) >= 2 && !rain;
  return {
    wx: storm ? "storm" : rain ? "rain" : snow ? "snow" : f === "fog" ? "fog" : "none",
    nb: storm ? "storm" : rain ? "rain" : snow ? "snow" : "fair",
    wind: wind || storm, frost: freezing, hot, snow, fog: f === "fog", rain: rain || storm, storm,
    sweat: ctx.band === "hot" && !rain && !storm && !snow,
    sky: snow || rain || storm || f === "fog" || f === "cloudy" || f === "exceptional" ? 4 : ctx.phase === "night" ? 0 : ctx.phase === "dawn" ? 1 : ctx.phase === "dusk" ? 3 : 2,
    open: hot ? 2 : 0,
  };
}

const ramp = (t, a, ms) => Math.max(0, Math.min(1, (t - a) / ms));
const mix = (a, b, k) => Math.round(a + (b - a) * k);
const during = (t, a, b) => t >= a && t < b;
const blink = (t, i) => (t + i * 1370) % 3900 < 160;
const walkStep = (t) => 1 + (Math.floor(t / 180) % 2);
// A walk from x to x, at `speed` art px a second.
function walk(t, from, a, b, speed = 14) {
  const ms = (Math.abs(b - a) / speed) * 1000, k = ramp(t, from, ms || 1);
  return { x: mix(a, b, k), step: k > 0 && k < 1 ? walkStep(t) : 0, end: from + ms, done: k >= 1 };
}

// state(scene, t, P, o) → { people, items, win, oven, smell }. P: the layout;
// o: { buns, L (looksOf) }. A person: { who, x, pose, face, step, lift,
// front, crouch, mitts, op }. An item: { key, sp, f, x (centre), y (its
// bottom row), op, z: "back" | "top" | "air" }.
const person = (who, x, o = {}) => ({ who, x, pose: "rest", face: "open", step: 0, lift: 0, front: false, crouch: null, mitts: false, op: 1, ...o });
// (with four buns or fewer lying on the worktop, the short tray of one row)
const SHEET_Y = COUNTER + 2;
// Where a tray lies on the worktop: the tall one of eight further to the
// front, clear of the faces behind it.
const trayY = (P) => SHEET_Y + (P.buns === 8 ? 7 : 2);
const trayItem = (P, x, y, golden, n, op = 1, lying = false) => {
  const tall = P.buns === 8 && !(lying && n <= 4);
  return { key: "tray", sp: tall ? "tray8" : "tray4", f: golden * 9 + n, x, y: tall || !lying ? y : SHEET_Y + 2, op, z: "top" };
};
const item = (key, sp, f, x, y, z = "top", op = 1) => ({ key, sp, f, x, y, z, op });
const STATES = {
  rise(t, P) {
    // the girl comes in her nightshirt, lifts a corner, whispers, turns, goes
    const x = P.tray, from = x + 15, items = [], people = [];
    const inW = walk(t, 800, Math.min(P.W - 9, from + 12), from, 8), outW = walk(t, 11200, from, Math.min(P.W - 9, from + 20), 9);
    const g = person("night", t < 11200 ? inW.x : outW.x, { step: t < 11200 ? inW.step : outW.step, front: true, face: "left" });
    g.op = Math.min(ramp(t, 800, 600), 1 - ramp(t, outW.end - 400, 800));
    // her hand takes the edge, turns the corner up and holds it; the other beside her mouth
    let cloth = 0;
    if (during(t, 4000, 4500)) g.pose = "grab";
    else if (during(t, 4500, 5000) || during(t, 9200, 9600)) { g.pose = "peel"; cloth = 3; }
    else if (during(t, 5000, 9200)) { g.pose = "whisper"; cloth = 2; }
    else if (during(t, 9600, 10000)) g.pose = "grab";
    if (during(t, 6000, 9200)) g.face = "tilt";
    if (t >= 10400) g.face = t < 11200 ? "open" : "right";
    if (g.op > 0) people.push(g);
    if (cloth === 0 && t >= 13000) cloth = 1;
    items.push(item("cloth", "cloth", cloth, x, COUNTER, "back"));
    // the whisper: pale breath from her mouth into the opening
    if (during(t, 6000, 9000)) for (const i of [0, 1]) {
      const k = ((t - 6000) / 1400 + i / 2) % 1;
      items.push(item(`whisper${i}`, "hush", 0, mix(x + 7, x + 4, k), mix(26, 27, k), "air", Math.min(1, (1 - k) * 2.5)));
    }
    return { people, items };
  },
  roll(t, P) {
    // three strokes of the pin, the spoon over the sheet, two rolling it up
    const cx = P.tray, items = [], b = person("baker", cx, { pose: "pin" }), g = person("girl", P.girl, { lift: STOOL, face: "left" });
    let dough = 0;
    if (t < 8600) {
      // the strokes: out to the right and back, the sheet wider after each
      const k = t < 1500 ? -1 : Math.floor((t - 1500) / 2200), ph = ((t - 1500) % 2200) / 2200;
      const dx = k >= 0 && k < 3 ? Math.round(9 * Math.sin(ph * Math.PI * 2)) : 0;
      dough = t < 1500 ? 0 : Math.min(3, k + (ph > 0.5 ? 1 : 0));
      b.x = cx + dx; b.face = blink(t, 0) ? "shut" : "open";
      items.push(item("dough", "dough", dough, cx, SHEET_Y, "top"));
      const h = handsAt("baker", "pin", b.x);
      items.push(item("pin", "pin", 0, b.x, h.l[1] + 1, "top"));
    } else if (t < 17500) {
      // the pin laid by; the girl spreads with the back of a spoon
      const away = walk(t, 8600, cx, P.bk - 6, 24);
      b.x = away.x; b.pose = "rest"; b.face = "right";
      items.push(item("pin", "pin", 0, P.wl + 10, COUNTER + 1, "back"));
      const inG = walk(t, 9000, P.girl, cx + 8, 22), brown = ramp(t, 10800, 6000);
      g.x = t < 10800 ? inG.x : mix(cx - 8, cx + 8, brown);
      if (during(t, 10200, 10800)) g.x = mix(cx + 8, cx - 8, ramp(t, 10200, 600));
      g.pose = Math.floor(t / 350) % 2 ? "spoonA" : "spoonB"; g.face = blink(t, 1) ? "shut" : "open";
      items.push(item("dough", "spread", Math.round(brown * 6), cx, SHEET_Y, "top"));
      const h = handsAt("girl", g.pose, g.x, g.lift);
      items.push(item("spoon", "spoon", 0, h.r[0] + 1, h.r[1] + 5, "top"));
    } else {
      // roll it up: he from the left end, she from the right, hers faster
      const bx = walk(t, 17500, P.bk - 6, cx - 9, 20), gx = walk(t, 17500, cx + 8, cx + 9, 6);
      b.x = bx.x; g.x = gx.x; b.pose = t < 25600 ? "work" : "rest"; g.pose = t < 25600 ? "work" : "rest";
      b.face = t > 24200 ? "right" : "open"; g.face = t > 24200 ? "left" : "open";
      const he = Math.min(4, Math.floor(ramp(t, 19000, 6000) * 4.001)), she = Math.min(4, Math.floor(ramp(t, 19000, 3600) * 4.001));
      items.push(item("dough", "roll", he * 5 + she, cx, SHEET_Y, "top"));
    }
    return { people: [b, g], items };
  },
  slice(t, P) {
    // the baker cuts, the girl lays each slice spiral up and pats it; then the sugar
    const n = P.buns, items = [], trayX = P.tray + (n === 8 ? 5 : 8), gx = trayX + 1, logX = trayX - (n === 8 ? 28 : 29);
    const b = person("baker", logX + 2, { pose: "cut0" }), g = person("girl", gx, { lift: STOOL, face: "left" });
    const each = 20000 / n, k = Math.min(n, Math.floor((t - 1000) / each)), ph = t < 1000 ? 0 : ((t - 1000) % each) / each;
    let onTray = Math.max(0, Math.min(n, k)), gone = onTray;
    const slot = (i) => [trayX - 18 + 5 + (i % 4) * 9, trayY(P) - 2 - (n === 8 && i < 4 ? 8 : 0)];
    if (t >= 1000 && k < n) {
      b.pose = ph < 0.25 ? (Math.floor(t / 250) % 2 ? "cut1" : "cut0") : "cut0";
      gone = k + (ph > 0.2 ? 1 : 0);
      const end = [logX + 14 - Math.round(gone * 2.6), SHEET_Y];
      if (ph > 0.2) {
        const [sx, sy] = slot(k), m = ramp(ph, 0.4, 0.3);
        g.pose = ph < 0.4 ? "pickL" : ph < 0.72 ? "holdL" : "pat";
        const at = ph < 0.4 ? [end[0] + 3, end[1]] : [mix(end[0] + 3, sx, m), mix(end[1], sy, m) - Math.round(5 * Math.sin(Math.PI * m))];
        items.push(item("slice", "bun", 1, at[0], at[1], "top"));
        if (ph > 0.4 && ph < 0.72) g.x = Math.max(gx - 6, Math.min(gx + 6, at[0] + 9));
        if (ph >= 0.72) { g.x = Math.max(gx - 6, Math.min(gx + 6, sx + 8)); g.pose = Math.floor(t / 180) % 2 ? "pat" : "pickL"; }
      }
    }
    let sugar = 0;
    if (t >= 21200) {
      b.x = logX + 8; b.pose = "rest"; g.pose = Math.floor(t / 250) % 2 && t < 24600 ? "high2" : "high"; g.x = gx; g.face = "left";
      b.face = t > 23600 ? "right" : "open";
      sugar = ramp(t, 21600, 2600);
      const h = handsAt("girl", g.pose, g.x, g.lift);
      items.push(item("bowl", "bowl", 0, h.r[0], h.r[1] + 1, "top"));
      if (t < 24800) for (let i = 0; i < 14; i++) {
        const f = ((t - 21200) / 900 + i / 14) % 1, to = i % 5 === 0 ? [b.x + 1 + (i % 3), 22 + (i % 2)] : [trayX - 13 + ((i * 7) % 27), trayY(P) - 9 - (i % 3)];
        items.push(item(`sugar${i}`, "speck", 0, mix(h.l[0] - 1, to[0], f * f * f), mix(h.l[1] + 2, to[1], f), "air"));
      }
      if (t >= 22600) items.push(item("beardsugar", "beard", 0, b.x, 25, "air", ramp(t, 22600, 900)));
    } else if (t > 1000 && k >= n) { b.pose = "rest"; g.pose = "rest"; }
    if (t < 1000 || (k < n && ph < 0.72)) onTray = Math.max(0, Math.min(n, k));
    else onTray = Math.min(n, k + 1);
    items.unshift(trayItem(P, trayX, trayY(P), 0, onTray));
    items.unshift(item("log", "log", Math.min(8, Math.round((gone * 8) / n)), logX + 1, SHEET_Y, "top"));
    if (sugar > 0.4) for (let i = 0; i < n * 2; i++) items.push(item(`pearl${i}`, "speck", 0, slot(i % n)[0] + (i < n ? -2 : 1), slot(i % n)[1] - 2 - (i < n ? 2 : 0), "air"));
    const knife = handsAt("baker", b.pose, b.x);
    if (t < 21200) items.push(item("knife", "knife", 0, knife.r[0] + 1, knife.r[1] + 10, "top"));
    else items.push(item("knife", "knife", 1, logX - 7, SHEET_Y + 1, "top"));
    g.under = g.pose === "rest"; // (her resting hands are behind the tray)
    return { people: [b, g], items };
  },
  bake(t, P, o) {
    const n = P.buns, ov = P.oven + 13, by = ov + 20, items = [], s = { oven: { open: false, buns: null }, smell: null, win: { stage: -1, open: o.L.open } };
    const b = person("baker", P.tray), g = person("girl", P.girl, { front: true });
    const tw = walk(t, 1400, P.tray, by, 16), CARRY = 41;
    // 1: the pale tray into the oven, the door shut
    let tray = null;
    if (t < 1400) { b.pose = t < 800 ? "work" : "tray"; tray = [b.x, mix(trayY(P), CARRY, ramp(t, 800, 500)), 0, 1]; }
    else if (t < tw.end + 200) { b.x = tw.x; b.step = tw.step; b.pose = "trayCarry"; tray = [b.x, CARRY, 0, 1]; b.face = "left"; }
    else if (t < 6000) {
      s.oven.open = true; b.x = by; b.face = "left";
      const m = ramp(t, tw.end + 400, 1100);
      b.pose = t < tw.end + 1700 ? "inL" : "rest";
      if (t < tw.end + 1700) tray = [mix(by, Math.max(19, ov), m), mix(CARRY, 42, m), 0, 1 - ramp(t, tw.end + 1400, 300)];
    } else if (t < 22000) { b.x = by; s.oven.buns = 0; }
    // 2: the girl before the window, chin in hands; he crouches beside her
    const gx = ov + 22, gw = walk(t, 2000, P.girl, gx, 18);
    if (t < gw.end) { g.x = gw.x; g.step = gw.step; g.face = "left"; }
    else if (t < 21800) { g.crouch = 0; g.x = gx; g.face = "left"; }
    if (t >= 9000 && t < 21800 && !o.L.hot) { b.crouch = 0; b.front = true; b.x = ov + 40; b.face = "left"; b.pose = "rest"; }
    // 3: the buns grow and turn golden, both heads tilt the same way
    if (t >= 6000 && t < 24000) s.oven.buns = Math.min(4, Math.floor(ramp(t, 10000, 9000) * 4.99));
    if (during(t, 15500, 21800)) g.face = b.face = "tilt";
    if (o.L.hot && during(t, 9000, 21800)) {
      b.x = ov + 34; b.front = true; b.face = t >= 15500 ? "tilt" : "left"; b.pose = Math.floor(t / 320) % 2 ? "fan0" : "fan1";
      const h = handsAt("baker", b.pose, b.x);
      items.push(item("rag", "rag", Math.floor(t / 320) % 2, h.l[0] - 2, h.l[1] + 2, "air"));
    }
    // 4: gloves on, the tray out, the smell along the worktop and out
    if (t >= 21800) {
      b.x = by; b.mitts = t >= 22300; b.pose = t < 23000 ? "rest" : "inL"; b.face = "left";
      s.oven.open = during(t, 23000, 26200);
      if (t >= 23600 && t < 26200) { const m = ramp(t, 23600, 1600); s.oven.buns = null; tray = [mix(Math.max(19, ov), by, m), mix(42, CARRY, m), 1, ramp(t, 23600, 300)]; if (t >= 25200) { b.pose = "trayCarry"; tray = [b.x, CARRY, 1, 1]; } }
      const narrow = P.win == null, endX = P.tray - (narrow ? 7 : 6), rest = endX - (narrow ? 18 : 22);
      const back = walk(t, 26200, by, endX, 16);
      if (t >= 26200) { b.x = back.x; b.step = back.step; b.pose = "trayCarry"; b.face = "right"; tray = [b.x, CARRY, 1, 1]; }
      if (t >= back.end) {
        // the tray set down, he steps back from it
        const away = walk(t, back.end + 500, endX, rest, 16);
        b.x = away.x; b.step = away.step; b.pose = t < back.end + 500 ? "work" : "rest"; tray = [endX, trayY(P), 1, 1]; b.face = t < back.end + 500 || away.done ? "open" : "left"; // (the tray is hot: the gloves stay on)
      }
      // the girl gets up, out of his way, and follows her nose
      const aside = P.win != null ? P.girl - 3 : P.girl + 1, gb = walk(t, 21800, gx, aside, 28);
      g.x = gb.x; g.step = gb.step; g.face = gb.done ? (t >= 26000 ? "sniff" : "left") : "right";
      const sm = t - 26400;
      if (sm > 0) s.smell = { from: [P.tray - 6, 24], k: ramp(t, 26400, 4200), loop: sm };
      // 5: the neighbour's face, nose first; eyes open; the cup up
      s.win.open = o.L.open || (t >= 26800 ? 1 : 0);
      if (t >= 30000) s.win.stage = t < 30800 ? 0 : t < 31500 ? 1 : t < 32800 ? 2 : 3;
      if (t >= 30000) { s.win.op = ramp(t, 30000, 500); s.win.hole = Math.min(3, 1 + Math.floor((t - 30000) / 500)); }
      if (t >= 33400) { g.face = "right"; b.face = "right"; }
    }
    if (blink(t, 0) && b.face === "open") b.face = "shut";
    if (tray) items.push(trayItem(P, tray[0], tray[1], tray[2], n, tray[3]));
    if (P.win == null && t >= 30000) {
      // no window: he comes in at the card's edge, nose first
      const nw = walk(t, 30000, P.W - 11, P.nb, 2), h = person("nb", nw.x, { step: nw.step, pose: "cup", face: t < 33000 ? "sniff" : "open" });
      h.op = ramp(t, 30000, 700);
      if (t >= 33600) h.pose = "cupHi";
      const c = handsAt("nb", h.pose, h.x);
      items.push(item("cup", "cup", 0, c.r[0], c.r[1] + 2, "top", h.op));
      return { people: [b, g, h], items, ...s };
    }
    return { people: [b, g], items, ...s };
  },
  fika(t, P, o) {
    const items = [], b = person("baker", P.bk - 5), g = person("girl", P.girl, { lift: STOOL }), h = person("nb", P.nb, { pose: "cupL", face: "open" });
    const tx = P.tray - 2, last = [tx + 9, SHEET_Y + 2], narrow = P.win == null, offX = P.nb - 21;
    const mid = (a) => Math.round((a.l[0] + a.r[0]) / 2);
    let left = o.buns, bun = null, strip = null, cup = null;
    // he stands with his steaming cup, then sets it on the worktop
    const c0 = handsAt("nb", "cupL", h.x).l, down = [P.nb - (narrow ? 11 : 14), COUNTER], m = ramp(t, 2000, 900);
    if (t >= 2000) h.pose = t < 2900 ? (narrow ? "cupPutN" : "cupPutL") : "rest";
    cup = t < 2000 ? [c0[0], c0[1] + 2] : [mix(c0[0], down[0], m), mix(c0[1] + 2, down[1], m)];
    // one bun left only: the baker first fetches another from on top of the oven
    if (o.refill) {
      const ovenX = P.oven + 13, to = [tx - 4, SHEET_Y], oAt = P.oven + 24, putAt = to[0] - 10;
      const there = walk(t, 0, b.x, oAt, 34), back = walk(t, 1100, oAt, putAt, 34), home = walk(t, back.end + 500, putAt, b.x, 34);
      let spare = [ovenX, FLOOR - 19];
      if (t < there.end) { b.x = there.x; b.step = there.step; b.face = "left"; }
      else if (t < 1100) { b.x = oAt; b.pose = "getL"; b.face = "left"; if (t >= there.end + 200) spare = [ovenX + 1, FLOOR - 19]; }
      else if (t < back.end) { b.x = back.x; b.step = back.step; b.pose = "both"; b.face = "right"; const q = handsAt("baker", "both", b.x); spare = [mid(q), q.r[1] + 2]; }
      else if (t < back.end + 500) {
        b.x = putAt; b.pose = "cupPut"; b.face = "right";
        const k = ramp(t, back.end, 350), q = handsAt("baker", "both", putAt);
        spare = [mix(mid(q), to[0], k), mix(q.r[1] + 2, to[1], k)];
      } else { b.x = home.x; b.step = home.step; spare = null; }
      if (spare) { left = 1; items.push(item("spare", "bun", 0, spare[0], spare[1], "top")); }
    }
    // the girl takes a bun and hands it to him with both hands
    if (during(t, 4000, 5200)) { g.pose = "pickL"; g.face = "left"; g.x = last[0] + 9; }
    else if (t >= 5200 && t < 6200) { g.pose = "both"; g.x = mix(last[0] + 9, P.girl, ramp(t, 5200, 900)); }
    else if (t >= 6200 && t < 10200) { g.pose = "offerR"; g.x = mix(P.girl, offX, ramp(t, 6200, 500)); g.face = "right"; }
    if (t >= 4700) left = o.buns - 1;
    const gh = handsAt("girl", g.pose, g.x, g.lift);
    // (the bun lies under the hands, so that every hand on it is seen)
    if (during(t, 4700, 5200)) bun = [gh.l[0] - 1, gh.l[1] + 1, 0];
    else if (during(t, 5200, 9000)) bun = [mid(gh), gh.r[1] + 1, 0];
    if (during(t, 7200, 9000)) { h.pose = "takeL"; h.face = "left"; }
    if (t >= 9000 && t < 21000) {
      // unrolled from the outside, strip by strip, to the soft middle
      const k = Math.min(3, Math.floor((t - 10600) / 2800) + 1);
      const pull = ramp(t, 9000 + Math.max(0, k - 1) * 2800, 1800);
      h.pose = t < 10600 ? "takeL" : `strip${k}`;
      h.face = blink(t, 2) ? "shut" : "left";
      const nh = handsAt("nb", h.pose, h.x), held = [nh.l[0] - 2, nh.l[1] + 1];
      if (t < 9800) { const k9 = ramp(t, 9000, 800), from = [offX + 7, gh.r[1] + 1]; bun = [mix(from[0], held[0], k9), mix(from[1], held[1], k9), 0]; }
      else if (t < 10600) bun = [...held, 0];
      else {
        const stage = pull < 0.5 ? k - 1 : k;
        bun = [...held, [0, 2, 3, 4][stage]];
        strip = [k - 1, nh.r[0], nh.r[1]];
      }
      if (t >= 19600) {
        // and the long strip he has in the other hand he eats, shorter and shorter
        h.pose = t < 20800 ? "stripEat" : "takeL"; h.face = t < 20000 ? "left" : "shut";
        const n2 = handsAt("nb", h.pose, h.x);
        bun = [n2.l[0] - 1, n2.l[1], 4];
        strip = t < 20800 ? [2 - Math.floor((t - 19600) / 400), n2.r[0] - 1, n2.r[1]] : null;
      }
    }
    if (t >= 10400 && t < 21000) { g.face = blink(t, 1) ? "shut" : "right"; g.x = P.girl; g.pose = "rest"; }
    // the middle is hers
    if (t >= 21000 && t < 23600) {
      h.pose = "give"; h.face = "left"; g.pose = "offerR"; g.x = offX; g.face = "right";
      const a = handsAt("nb", "give", h.x), c = handsAt("girl", "offerR", g.x, g.lift), m = ramp(t, 21600, 1400);
      bun = [mix(a.l[0] - 1, c.r[0], m), mix(a.l[1], c.r[1], m), 4];
    } else if (t >= 23600) {
      g.pose = t < 24600 ? "both" : "eat"; g.face = t < 24600 ? "open" : "shut"; g.x = P.girl;
      const c = handsAt("girl", g.pose, g.x, g.lift);
      if (t < 26400) bun = [g.pose === "eat" ? c.r[0] - 1 : (c.l[0] + c.r[0]) / 2, c.r[1] + (g.pose === "eat" ? 2 : 1), t < 25500 ? 4 : 5];
      h.pose = "rest"; h.face = "shut";
    }
    b.face = blink(t, 0) ? "shut" : t > 7000 ? "right" : "open";
    items.push(trayItem(P, tx, trayY(P), 1, Math.max(0, left), 1, true));
    if (cup) { items.push(item("cup", "cup", 0, cup[0], cup[1], "top")); items.push(item("cupsteam", "steam", Math.floor(t / 400) % 2, cup[0] - 1, cup[1] - 5, "top", 0.9)); }
    if (strip) items.push(item("strip", "strip", strip[0], strip[1], strip[2] + 13, "top"));
    if (bun) items.push(item("bun", "bun", bun[2], Math.round(bun[0]), bun[1], "top"));
    return { people: [b, g, h], items };
  },
  last(t, P) {
    const bunX = P.tray + 1, items = [], trayShift = during(t, 7200, 9000) ? Math.round(5 * ramp(t, 7200, 800)) : during(t, 9000, 10600) ? Math.round(5 - 10 * ramp(t, 9000, 800)) : t >= 10600 ? Math.round(-5 + 5 * ramp(t, 10600, 800)) : 0;
    const bx = bunX - 17, gx = bunX - 1;
    // to cut, he steps up to the bun and she makes room
    const bw = walk(t, 15200, bx, bunX - 10, 30), gw = walk(t, 15200, gx, bunX + 4, 24);
    const b = person("baker", bw.x, { step: bw.step }), g = person("night", gw.x, { step: gw.step, lift: STOOL });
    b.face = "right"; g.face = "left";
    if (during(t, 2500, 7200)) { b.pose = "reachR"; g.pose = "touch"; }
    if (during(t, 5000, 7200)) { b.face = "open"; g.face = "open"; }
    if (during(t, 7200, 9000)) { b.pose = "reachR"; b.face = "shut"; g.face = "open"; }
    if (during(t, 9000, 10800)) { g.pose = "touch"; g.face = "shut"; b.face = "open"; }
    const h = person("nb", 0, { face: "left" });
    const inW = walk(t, 11400, Math.min(P.W - 12, bunX + 33), bunX + 16, 12);
    h.x = inW.x; h.step = inW.step; h.op = ramp(t, 11400, 700); h.pose = "cup";
    if (t >= inW.end) { h.pose = "cupTake"; }
    if (t >= 13400 && t < 18400) { b.pose = "reachR"; g.pose = "touch"; g.face = "open"; b.face = "right"; }
    const cutting = during(t, 15500, 16900);
    if (during(t, 15200, 18000)) { b.pose = "rest"; g.pose = "rest"; }
    if (cutting) b.pose = Math.floor(t / 250) % 2 ? "chopDn" : "chopUp";
    if (t >= 19200) { b.pose = "eat"; g.pose = "eat"; b.face = g.face = "shut"; }
    const tx = P.tray + trayShift;
    items.push(trayItem(P, tx, SHEET_Y + 2, 1, 0, 1, true));
    const bk = handsAt("baker", b.pose, b.x), nh = handsAt("nb", h.pose, h.x), gh = handsAt("night", g.pose, g.x, g.lift);
    if (t < 16600) items.push(item("bun", "bun", 0, bunX + trayShift, SHEET_Y - 1, "top"));
    else {
      // three pieces, one for each
      const m = ramp(t, 18000, 900), to = [bk.r, gh.r, nh.l].map(([x, y]) => [x, y + 2]);
      // (at the mouth only the bitten rest, small, under the eyes)
      [-4, 0, 4].forEach((dx, i) => { const bite = t >= 19200 && i < 2; items.push(item(`piece${i}`, "bun", bite ? 5 : 3, mix(bunX + dx, to[i][0], m), mix(SHEET_Y - 1, to[i][1], m) + (bite ? 1 : 0), "air")); });
    }
    if (cutting) { const k = handsAt("baker", b.pose, b.x); items.push(item("knife", "knife", 0, k.r[0] + 4, k.r[1] + 9, "top")); }
    else items.push(item("knife", "knife", 1, bunX - 9, SHEET_Y + 1, "top"));
    if (h.op > 0) { const c = handsAt("nb", h.pose, h.x); items.push(item("cup", "cup", 0, c.r[0], c.r[1] + 2, "top", h.op)); }
    return { people: h.op > 0 ? [b, g, h] : [b, g], items };
  },
};
function state(scene, t, P, o) {
  const s = STATES[scene](Math.max(0, Math.min(DUR[scene], t)), P, o);
  return { people: [], items: [], oven: { open: false, buns: null }, smell: null, win: { stage: -1, open: o.L.open }, ...s };
}

// ---- the pictures of a moment, back to front: [{ key, sp, f, x, y, op }]
// (x, y: art px of the frame's top left, without the ring outline).
function layers(P, scene, t, o) {
  const L = o.L, s = state(scene, t, P, o), out_ = [], tick = Math.floor(t / 400) % 2;
  const add = (key, sp, f, x, y, op = 1) => { if (op > 0) out_.push({ key, sp, f, x, y, op }); };
  const foot = (key, sp, f, cx, fy, op) => { const fr0 = ART[sp].frames[0]; add(key, sp, f, Math.round(cx - (fr0[0].length >> 1)), Math.round(fy - fr0.length + 1), op); };
  if (P.win != null) {
    const x = P.win, y = 5;
    add("sky", "sky", L.sky, x + 1, y + 1);
    add("weather", "weather", L.wx === "none" ? 0 : WX[L.wx] + (L.wx === "fog" ? 0 : tick), x + 1, y + 1);
    if (s.win.stage >= 0) {
      add("nbwin", "nbWin", NB_VARIANT.indexOf(L.nb) * 4 + s.win.stage, x + 18, y + 1, (s.win.op ?? 1) * (L.fog ? 0.75 : 1));
    }
    // (frame by frame the hole grows while he comes)
    if (L.frost) add("frost", "frost", s.win.stage < 0 ? 0 : s.win.hole ?? 3, x + 1, y + 1);
    add("frame", "frame", (L.snow ? 3 : 0) + s.win.open, x - 4, y);
    if (L.frost && s.win.stage >= 2) add("breath", "breath", 0, x + 15, y + 12, tick ? 0.9 : 0.5);
  }
  add("oven", "oven", s.oven.open ? 1 : 0, P.oven, FLOOR - 18);
  if (s.oven.buns != null && !s.oven.open) add("baked", "bake", s.oven.buns, P.oven + 3, FLOOR - 18 + 7);
  const frameOf = (p) => bodyFrame(p.pose, p.step);
  const sleeves = L.hot ? 1 : 0;
  const person_ = (p, hands_) => {
    const x = p.x - PC, hw = WEARS.includes(p.wear) ? p.wear : "";
    if (p.crouch != null) {
      const ad = PEOPLE[p.who].adult;
      if (!hands_) {
        foot(`body-${p.who}`, `${p.who}Crouch`, L.hot ? 1 : 0, p.x + 2, FLOOR, p.op);
        add(`head-${p.who}`, `${p.who}Head`, headIdx(p.face, hw), p.x - 13, FLOOR - CRH + 1 + (ad ? 8 : 12) - (ad ? 14 : 13), p.op);
      } else foot(`hands-${p.who}`, `${p.who}Chin`, 0, p.x + 2, FLOOR, p.op);
      return;
    }
    if (hands_) add(`hands-${p.who}`, `${p.who}Hands`, frameOf(p) + (p.mitts ? BODY_FRAMES.length : 0), x, -p.lift, p.op);
    else {
      add(`body-${p.who}`, `${p.who}Body`, frameOf(p) + BODY_FRAMES.length * sleeves, x, -p.lift, p.op);
      const top = (PEOPLE[p.who].adult ? 24 : 30) - 17;
      add(`head-${p.who}`, `${p.who}Head`, headIdx(p.face, hw), p.x - 9, top - p.lift, p.op);
      if (L.sweat) add(`sweat-${p.who}`, "drop", 0, p.x + 5, top + 6 + (Math.floor(t / 600) % 3) - p.lift, p.op);
    }
  };
  const back = s.people.filter((p) => !p.front), front = s.people.filter((p) => p.front);
  for (const p of s.items.filter((i) => i.z === "stool")) foot(p.key, p.sp, p.f, p.x, p.y, p.op);
  for (const p of back) if (p.lift && scene !== "rise") foot(`stool-${p.who}`, "stool", 0, P.stool, FLOOR, 1);
  for (const p of back) person_(p, false);
  for (const p of back) if (p.under) person_(p, true);
  foot("counter", P.win != null ? "counterWide" : "counterNarrow", 0, (P.wl + P.wr) / 2 + 0.5, FLOOR, 1);
  for (const it of s.items.filter((i) => i.z === "back")) foot(it.key, it.sp, it.f, it.x, it.y, it.op);
  for (const it of s.items.filter((i) => i.z === "top")) foot(it.key, it.sp, it.f, it.x, it.y, it.op);
  for (const p of back) if (!p.under) person_(p, true);
  for (const p of front) person_(p, false);
  for (const p of front) person_(p, true);
  // a tray held in front of its bearer goes over him, under his hands
  const held = s.people.find((p) => p.pose === "trayCarry" || p.pose === "tray" || p.pose === "inL");
  if (held && held.who === "baker") {
    const i = out_.findIndex((l) => l.key === "tray");
    if (i >= 0) { const [tr] = out_.splice(i, 1), j = out_.findIndex((l) => l.key === "hands-baker"); out_.splice(j < 0 ? out_.length : j, 0, tr); }
  }
  for (const it of s.items.filter((i) => i.z === "air")) foot(it.key, it.sp, it.f, it.x, it.y, it.op);
  if (s.smell) {
    // from the tray along the worktop to the window and out; bent by the wind once outside
    const [fx, fy] = s.smell.from, to = P.win != null ? [P.win + 7, 18] : [P.W - 27, 18];
    for (const i of [0, 1]) {
      const k = ((s.smell.loop / 4200) + i * 0.5) % 1;
      if (i && s.smell.loop < 2100) continue;
      const a = Math.min(1, k * 9, (1 - k) * 6), m = Math.min(1, k / 0.65), outK = Math.max(0, (k - 0.65) / 0.35);
      const bent = L.wind && k > 0.6;
      foot(`smell-${i}`, "smell", bent ? 2 : tick, Math.min(P.W - 8, mix(fx, to[0], m) + Math.round(outK * (bent ? 2 : 4))), mix(fy, to[1], m) - Math.round(outK * (bent ? 0 : 5)), Math.round(a * 10) / 10);
    }
  }
  return out_;
}
// The three along the bottom of the screen: the baker ahead with the golden
// tray, the girl behind him with her nose up, the neighbour with his cup.
const STROLL_W = 96;
function strollLayers(t, ctx, moving = true) {
  const L = looksOf(ctx), out_ = [], add = (key, sp, f, x, y) => out_.push({ key, sp, f, x, y, op: 1 });
  const foot = (key, sp, f, cx, fy) => { const fr0 = ART[sp].frames[0]; add(key, sp, f, cx - (fr0[0].length >> 1), fy - fr0.length + 1); };
  const step = moving ? walkStep(t) : 0, sleeves = L.rain ? 2 : L.hot ? 1 : 0;
  const people = [["nb", 17, "cup", "right"], ["girl", 42, "rest", "sniff"], ["baker", 73, "trayCarry", "right"]];
  for (const [who, x, pose, face] of people) {
    const top = (PEOPLE[who].adult ? 24 : 30) - 17;
    const wear = L.rain ? "hood" : who === "nb" ? (L.snow ? "hat snow" : "hat") : L.snow ? "snow" : "";
    add(`body-${who}`, `${who}Body`, bodyFrame(pose, step) + BODY_FRAMES.length * sleeves, x - PC, 0);
    add(`head-${who}`, `${who}Head`, headIdx(face === "sniff" ? "sniff" : face, wear), x - 9, top);
    if (L.frost) add(`breath-${who}`, "breath", 0, x + 7, top + 11);
  }
  foot("tray", "tray8", 17, 73, 40);
  for (const [who, x, pose] of people) add(`hands-${who}`, `${who}Hands`, bodyFrame(pose, step) + (who === "baker" ? BODY_FRAMES.length : 0), x - PC, 0); // the oven gloves
  const c = handsAt("nb", "cup", 17);
  foot("cup", "cup", 0, c.r[0], c.r[1] + 2);
  if (L.storm) { const h = handsAt("nb", "holdHat", 17); foot("hathand", "bun", 4, h.l[0] + 3, h.l[1]); }
  return out_;
}

// ---- the kitchen on its card (one decoration)
const INSET = 1, SINK = 4, BOX_H = (H + 2) * 2, UP_PX = BOX_H - SINK;
const boxW = (P) => (P.W + 2) * 2;
function paintList(S, el, list) {
  const old = new Map([...el.children].filter((n) => n.dataset.k).map((n) => [n.dataset.k, n]));
  let prev = null;
  for (const l of list) {
    const sp = S[l.sp], ring = ART[l.sp].ring === false ? 0 : 1;
    let n = old.get(l.key);
    if (n && n.dataset.sp !== l.sp) { n.remove(); old.delete(l.key); n = null; }
    if (!n) n = frameEl(sp, l.f, 0, 0, { attrs: `data-k="${l.key}" data-sp="${l.sp}" data-f="${l.f}"` });
    old.delete(l.key);
    const tf = `translate(${(l.x + 1 - ring) * 2}px,${(l.y + 1 - ring) * 2}px)`;
    if (n.style.transform !== tf) n.style.transform = tf;
    if (n.style.opacity !== String(l.op)) n.style.opacity = String(l.op);
    if (n.dataset.f !== String(l.f)) { setFrame(n, sp, l.f); n.dataset.f = String(l.f); }
    const after = prev ? prev.nextSibling : el.firstChild;
    if (n !== after) el.insertBefore(n, after);
    prev = n;
  }
  for (const n of old.values()) n.remove();
}
function paintBox(S, el, d) {
  paintList(S, el, layers(d.P, d.scene, d.t, d.o));
  el.dataset.kitchen = d.scene;
}
// The card for the whole kitchen (260 px and more), else for the oven and worktop.
function placeFor(run) {
  const cards = DECOR.forPass(run.owner), own = ownCard(run);
  for (const P of [LAY.wide, LAY.narrow]) {
    const need = boxW(P) + 2 * INSET + (P === LAY.wide ? 8 : 0), spec = { zone: "centre-top", w: boxW(P), h: BOX_H, inset: INSET, sink: SINK };
    const fit = cards.filter((c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75 && (c.room != null ? c.room : c.top - KEEP.y) >= UP_PX);
    // the places that cover least of what is drawn above the card
    const spot = spotNeed(spec), cost = Math.min(...fit.map((q) => blankCost(q, spot)));
    const c = pickCard(fit.filter((q) => blankCost(q, spot) <= cost + 1), need, { own, spot: spec });
    if (c) return { c, P };
  }
  return null;
}
const kitOn = (kit) => !!kit && !kit.dead && boxesOf(kit).length > 0;
// Another scene (or the same again): the picture as it was fades out over the new one.
function crossFade(run, kit) {
  const S = sprites();
  for (const { el } of boxesOf(kit)) {
    const was = el.cloneNode(true), o = { duration: 900, easing: "ease-in-out", fill: "forwards" }, gone = () => was.remove();
    for (const n of was.querySelectorAll("[data-k]")) n.removeAttribute("data-k");
    delete was.dataset.kitchen;
    el.parentNode.insertBefore(was, el);
    paintBox(S, el, kit.data);
    run.fx(was, [{ opacity: 1 }, { opacity: 0 }], o).finished.then(gone, gone);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { ...o, fill: "none" }).finished.catch(() => {});
  }
}
const STEP_MS = 75;
// No card for it: along the bottom of the screen with the golden tray.
async function stroll(run, ctx) {
  const S = sprites(), w = (STROLL_W + 2) * 2, floor = keepClear(run.owner).floor, el = document.createElement("div");
  el.dataset.sfActor = "stroll";
  el.style.cssText = `position:absolute;left:0;bottom:${Number.isFinite(floor) ? Math.max(0, innerHeight - floor) : 0}px;width:${w}px;height:${BOX_H}px;opacity:0`;
  run.stage.appendChild(el);
  const way = innerWidth + w, ms = Math.max(9000, Math.min(30000, (way / 50) * 1000)), born = performance.now();
  paintList(S, el, strollLayers(0, ctx));
  el.style.opacity = "1";
  let done = false;
  run.move(el, [{ transform: `translateX(${-w}px)` }, { transform: `translateX(${innerWidth}px)` }], ms, "linear").then(() => { done = true; }, () => { done = true; });
  while (!done) {
    if (!(await run.sleep(150))) return false;
    paintList(S, el, strollLayers(performance.now() - born, run.ctx()));
  }
  el.remove();
  return true;
}
async function play(run, ctx) {
  if (!(await run.settle(900))) return false;
  const S = sprites(), K = run.sus || (run.sus = { D: diaryOf(run, "kbDate", { turns: {}, eaten: {} }), kit: null, last: null });
  const phase = ctx.phase === "night" && ctx.rising ? "small" : ctx.phase;
  const n = K.D.turns[phase] || 0, scene = planOf(ctx, n);
  let at = null;
  if (!kitOn(K.kit)) {
    if (K.kit && !K.kit.dead) DECOR.retire(K.kit);
    K.kit = null;
    at = placeFor(run);
    if (!at) { K.D.turns[phase] = n + 1; return stroll(run, ctx); }
  }
  const P = at ? at.P : K.kit.data.P, narrow = P.win == null;
  const eaten = K.D.eaten[phase] || 0, o = { L: looksOf(ctx), buns: bunsAt(ctx, narrow, eaten), refill: refillOf(ctx, narrow, eaten) };
  const data = { P, scene, o, t: 0 };
  K.D.turns[phase] = n + 1;
  if (at) {
    K.kit = run.decorate({
      id: "kitchen", zone: "centre-top", w: boxW(P), h: BOX_H, inset: INSET, sink: SINK, pick: onCardEl(at.c.el), grow: fadeIn, leave: fadeOut,
      data, draw: (box) => paintBox(S, box.el, box.data),
    });
    if (!kitOn(K.kit)) { if (K.kit) DECOR.retire(K.kit); K.kit = null; return stroll(run, ctx); }
  } else { Object.assign(K.kit.data, data); crossFade(run, K.kit); }
  const from = performance.now(), kit = K.kit;
  let marked = false;
  while (await run.sleep(STEP_MS)) {
    if (kit.dead) return false;
    const d = kit.data;
    d.t = Math.min(DUR[scene], performance.now() - from);
    for (const { el } of boxesOf(kit)) paintBox(S, el, d);
    // the bun is marked the moment it is taken
    if (scene === "fika" && !marked && d.t >= 4700 && DECOR.state === "shown") { marked = true; K.D.eaten[phase] = (K.D.eaten[phase] || 0) + 1; }
    if (performance.now() - from >= DUR[scene]) return true;
  }
  return false;
}

defineSeason({
  id: "kanelbullens-dag-se",
  name: "Kanelbullens dag",
  since: "0.3.7",
  cultures: ["sweden"],
  date: DATE.fixed(10, 4),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the kitchen", id: "kitchen", min: 1 },
  },
  internals: { ART, KB_PAL, PEOPLE, POSES, FACES, WEARS, LAY, DUR, handsAt, planOf, sceneOf, bunsAt, refillOf, looksOf, state, layers, strollLayers, ROOM: { wide: boxW(LAY.wide) + 10, narrow: boxW(LAY.narrow) + 2 } },
});
