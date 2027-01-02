// jueves-de-corpus-mx: Jueves de Corpus, the Day of the Mules (a pavement stall of husk mules in every size, a girl who buys the smallest and pins it on her grandfather's lapel)
//
// Only the mules and the stall are drawn, and the giving: plain clothes on
// everybody, no child carries a crate, nothing written, no church. The mules
// are things: they never move by themselves, every one that leaves the shelf
// goes in a hand and its place stays empty. All hours are the show's own.

// ---- the mules (facing right; the shelf shows them mirrored, facing the buyers)
const JC_MULE_PAL = { ...PAL, H: "#f0d68e", h: "#c9a354", D: "#8a6a2e", C: "#7d4c26", c: "#b57f48", r: "#d8402f", y: "#ffd23a", O: "#f08c22", G: "#3f9a46", p: "#f08fb4", o: "#54401f" };
const MULE_L = [
  ".........H..H.",
  ".........H..H.",
  ".........HhHh.",
  ".........HHHH.",
  ".rGy.pOr.HHkHH",
  ".CCC.CCC.HHHHh",
  ".cDc.cDc.HHhh.",
  ".CCC.CCCHHH...",
  "hHHHHHHHHHH...",
  "h.HHhHHhHHH...",
  "h.HHHHHHHHh...",
  "..HH.H..HH.H..",
  "..H..H..H..H..",
  "..H..H..H..H..",
  "..h..h..h..h..",
];
const MULE_M = [
  "......H..H.",
  "......H..H.",
  "......HHHH.",
  "ry.pGHHHkHH",
  "CC.CCHHHHhh",
  "cD.cDHHH...",
  "HHHHHHHH...",
  "h.HhHHhH...",
  "..HHHHHH...",
  "..H.H.H.H..",
  "..H.H.H.H..",
  "..h.h.h.h..",
];
// the smallest: one picture, on the shelf, in every hand and on the lapel
const MULE_S = [
  "...H.H.",
  "...H.H.",
  "r.GHkHH",
  "CHCHHhh",
  "HHHHH..",
  "Hh.Hh..",
];
// the half-plaited mule in the lap: a body, then a neck, then one ear, then both (a middle one; a smallest one)
const HALF = [
  [".........", ".........", ".........", ".........", ".........", "HhHhHhH..", "hHhHhHh..", "HhHhHhH..", ".........", "........."],
  [".........", ".........", ".....HhH.", ".....hHh.", ".....HhH.", "HhHhHhH..", "hHhHhHh..", "HhHhHhH..", ".........", "........."],
  [".....H...", ".....H...", ".....HHHH", ".....HkHh", ".....HhH.", "HhHhHHH..", "hHhHhHh..", "HhHhHhH..", ".H.H.....", "........."],
  [".....H..H", ".....H..H", ".....HHHH", ".....HkHh", ".....HHh.", "HhHhHHH..", "hHhHhHh..", "HhHhHhH..", ".H.H.H.H.", ".h.h.h.h."],
];
const HALF_S = [
  [".......", ".......", ".......", "HhHhH..", "hHhHh..", "......."],
  [".......", ".......", "...Hh..", "HhHhH..", "hHhHh..", "......."],
  ["...H...", "...H...", "...HkHH", "HhHHHhh", "hHhHh..", "......."],
  ["...H.H.", "...H.H.", "...HkHH", "HhHHHhh", "hHhHh..", "Hh.Hh.."],
];
// the husk strands that come out of the work, in two places each
const STRANDS = [
  ["....Hh.", "..Hh..H", "Hh..hH.", "hHHh...", "..hhHH."],
  [".Hh....", "..hHh..", "Hh...hH", "hHhH...", "...hhHh"],
];
// a small mule that the wind has toppled: on its side on the board, the stiff legs up, the ears over the board's edge
const MULE_DOWN = [
  "..h.h.h.h",
  "..HHHHHHH",
  "HkHHhHhHH",
  "HHHCcCcC.",
  "H.H.rGpy.",
  "H.H......",
];
const COIN = [["yy", "yO"]];
const HUSK = [["...H", "..Hh", ".Hh.", "Hh..", "H..."]];

// ---- people: drawn from a pose; u is px ahead of the middle (the way they face), v px above the ground
const PW = 30, PH = 34, PC = 14;
// 1 to 4: basket and husk; 5 and 6: a jacket's buttons and its dark opening
const JC_SKIN = { 1: "#b57f48", 2: "#7d4c26", 3: "#f0d68e", 4: "#c9a354", 5: "#f4f1e8", 6: "#1b2f4c", s: "#b9794d", S: "#9a5f39", k: "#2a1a12", m: "#7d3f30", e: "#5a3b28", P: "#e2808c", n: "#eef3fa", N: "#9fb0c8" };
const JC_WHO = {
  holder: { adult: true, pal: { T: "#7a5a8c", t: "#5c426e", B: "#47506e", A: "#d9cdb4", a: "#b7a98d", W: "#a8433c", w: "#842f2b", h: "#c9c5c0", X: "#3a2a22", C: "#596a80", c: "#42506a" } },
  girl: { adult: false, pal: { T: "#e0a23c", t: "#b87d22", B: "#3f7f8c", h: "#2c1a12", X: "#5a3324", R: "#d8402f", C: "#3f6fae", c: "#2d527f", W: "#3f9a7a", w: "#2d7258" } },
  gp: { adult: true, pal: { T: "#6d7890", t: "#505a70", B: "#55483e", h: "#d8d5cf", X: "#35261c", Q: "#a9834f", q: "#5a3b28", C: "#5c7a62", c: "#425a48", W: "#8c4a3a", w: "#6a342a" } },
  man: { adult: true, pal: { T: "#4d8a58", t: "#356540", B: "#3a4256", h: "#1e1410", X: "#2d221c", C: "#b06a3a", c: "#84492a", W: "#c9a24a", w: "#9a7a30" } },
  woman: { adult: true, pal: { T: "#c2606a", t: "#9a434e", B: "#4e3f62", h: "#33201a", X: "#3a2a22", C: "#4f7d86", c: "#385c64", W: "#6f8a4a", w: "#536a36" } },
};
function jcFigure(who, pose, v) {
  const o = JC_WHO[who], g = grid(PW, PH), adult = o.adult;
  const put = (u, y, ch) => px(g, PC + u, PH - 1 - y, ch);
  const row = (u0, u1, y, ch) => { for (let u = u0; u <= u1; u++) put(u, y, ch); };
  const stroke = (a, b, ch, thick = true) => {
    const n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), 1), flat = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]);
    for (let i = 0; i <= n; i++) {
      const u = Math.round(a[0] + ((b[0] - a[0]) * i) / n), y = Math.round(a[1] + ((b[1] - a[1]) * i) / n);
      put(u, y, ch);
      if (thick) put(u + (flat ? 0 : 1), y + (flat ? 1 : 0), ch);
    }
  };
  const legs = pose.legs || "stand", sit = legs === "sit", tip = legs === "tip" ? 1 : 0;
  const hip = (sit ? (who === "holder" ? 8 : 6) : adult ? 9 : 6) + tip, shoulder = hip + (adult ? 8 : 6), half = adult ? 3 : 2;
  const lean = pose.lean || 0, neck = shoulder + 1 - (pose.stoop || 0);
  const sleeve = v === "w" ? "c" : "t", body = v === "w" ? "C" : "T";
  const armLen = adult ? 10 : 8;
  const arm = (from, to, ch, elbow) => {
    const d = Math.hypot(to[0] - from[0], to[1] - from[1]), slack = Math.max(0, armLen - d) / 2;
    const mid = elbow || [Math.round((from[0] + to[0]) / 2 - slack * 0.4), Math.round((from[1] + to[1]) / 2 - slack)];
    stroke(from, mid, ch); stroke(mid, to, ch);
    const skin = pose.glove && v === "c" ? "c" : "s";
    put(to[0], to[1], "s"); put(to[0] + 1, to[1], "s"); put(to[0], to[1] - 1, skin); put(to[0] + 1, to[1] - 1, skin);
  };
  const far = pose.f || [-half, shoulder - (adult ? 8 : 6)], near = pose.n || [half - 1, shoulder - (adult ? 9 : 7)];
  const look = pose.look || 0, chin = neck - (look < 0 ? 1 : 0), armV = Math.min(shoulder - (pose.stoop || 0), chin - 2); // no sleeve over a chin
  if (!pose.tucked) arm([-1 + lean, armV], far, sleeve, pose.fe);
  // legs and feet
  const trouser = who === "gp" || who === "man", skin = v === "c" ? "w" : "s"; // stockings in the cold
  const leg = (a, b) => { stroke([a, hip], [b, 1], trouser ? "B" : skin); row(b, b + 2, 0, "X"); };
  if (sit) {
    row(-2, adult ? 6 : 4, hip, "B"); row(-2, adult ? 6 : 4, hip - 1, "B");
    stroke([5, hip - 1], [5, 1], trouser ? "B" : "B"); row(5, 7, 0, "X");
  } else if (legs === "w1") { leg(-1, -4); leg(1, 3); } else if (legs === "w2") { leg(1, 0); leg(-1, -1); }
  else if (tip) { stroke([-2, hip], [-2, 2], trouser ? "B" : skin); stroke([1, hip], [1, 2], trouser ? "B" : skin); put(-1, 0, "X"); put(-1, 1, "X"); put(2, 0, "X"); put(2, 1, "X"); }
  else { leg(-3, -3); leg(1, 1); }
  // skirt
  if (!trouser && !sit) for (let y = adult ? 3 : 4; y <= hip; y++) { const w = half + Math.round((hip - y) / 4); row(-w, w, y, "B"); }
  // body
  for (let y = hip; y <= neck - 1; y++) { const s = Math.round((lean * (y - hip)) / Math.max(1, neck - 1 - hip)); row(-half + s, half + s - (y === neck - 1 ? 1 : 0), y, body); }
  if (who === "holder") {
    for (let y = sit ? hip - 1 : 4; y <= hip + 3; y++) row(sit ? 0 : -1, sit ? (y < hip + 1 ? 5 : 3) : half, y, y === hip + 3 ? "a" : "A");
    for (let k = 0; k < 4; k++) row(-half - 1 + lean + Math.floor(k / 2), half + lean - (k > 1 ? k - 1 : 0), neck - 1 - k, k === 3 ? "w" : "W");
  }
  if (v === "c" && who !== "holder") for (let k = 0; k < 3; k++) row(-half - 1 + lean + (k > 1 ? 1 : 0), half + lean - (k > 1 ? 1 : 0), neck - 1 - k, k ? "W" : "w");
  // rain: the small mule inside the buttoned jacket: its two ears and its head stand out of the open collar under
  // her chin, dark between and around them; both her hands hold the jacket closed below it
  if (pose.tucked) {
    for (let y = 4; y <= neck - 1; y++) row(-3, 4, y, "C");
    // its picture with its own dark line round it, so that the two ears stand apart before the jacket
    put(0, 12, "6"); put(2, 12, "6");
    for (const y of [10, 11]) { row(-1, 3, y, "6"); put(0, y, "3"); put(2, y, "3"); }
    for (const y of [8, 9]) { row(-1, 4, y, "6"); row(0, 3, y, "3"); }
    put(2, 9, "k"); put(3, 8, "4");
    row(-1, 4, 7, "6");
    for (const [u, y] of [[-3, 10], [-2, 9], [-2, 8], [-2, 7], [4, 11], [5, 10]]) put(u, y, "c"); // the collar laid open
    for (const u of [-4, 5]) for (let y = 6; y <= 11; y++) put(u, y, "c"); // her sleeves
    for (const y of [5, 6]) { row(-4, -1, y, "c"); row(4, 5, y, "c"); row(0, 1, y, "s"); row(2, 3, y, y === 5 ? "S" : "s"); }
  }
  // the big basket at her hip, mules' ears over its rim; her near arm goes round it
  if (pose.bask) {
    for (let y = 4; y <= 11; y++) { const a = y < 6 ? 1 : 0; for (let u = -1 + a; u <= 12 - a; u++) put(u, y, (u + y) % 2 && y < 11 ? "2" : "1"); }
    for (const u of [0, 2, 5, 7, 10, 12]) { put(u, 13, "3"); put(u, 12, u % 5 ? "4" : "3"); }
    row(-1, 12, 11, "1");
  }
  // head: a flat face edge, eyes with skin over them
  const hu = lean + (pose.hx || 0), base = neck;
  const H = adult
    ? ["..hhhh..", ".hhhhhh.", "hhhssss.", "hhssssss", "hhssssss", "hhssssss", ".hssssS.", "..SSSS.."]
    : ["..hhh..", ".hhhhh.", "hhsssss", "hhsssss", "hhsssss", "hhsssss", ".hsssS."];
  const rows = H.map((r) => r.split(""));
  const eyeRow = (adult ? 4 : 3) + (look < 0 && who !== "gp" ? 1 : 0) - (look > 0 && adult ? 1 : 0), ex = adult ? [3, 6] : [3, 5];
  for (const x of ex) rows[eyeRow][x] = pose.shut ? "e" : "k";
  const mouth = rows.length - 2;
  rows[mouth][adult ? 4 : 4] = "m";
  if (pose.laugh) { rows[mouth][adult ? 5 : 3] = "m"; rows[mouth + 1][4] = "m"; }
  if (pose.tongue) rows[mouth][5] = "P";
  if (who === "gp") { rows[mouth - 1][3] = "h"; rows[mouth - 1][4] = "h"; rows[mouth - 1][5] = "h"; }
  const left = hu - (adult ? 4 : 3), top = base + rows.length - 1 - (look < 0 ? 1 : 0) + (look > 0 && !adult ? 1 : 0);
  rows.forEach((r, j) => r.forEach((ch, i) => { if (ch !== ".") put(left + i, top - j, ch); }));
  if (who === "holder") { put(left - 1, top - 4, "h"); put(left - 1, top - 5, "h"); put(left, top - 5, "h"); }
  if (who === "woman") { put(left - 1, top - 5, "h"); put(left - 1, top - 6, "h"); put(left, top - 6, "h"); }
  if (who === "girl") for (let k = 3; k <= 8; k++) { put(left, top - k, "h"); if (k > 5) put(left - 1, top - k, "h"); if (k === 8) { put(left, top - k, "R"); put(left - 1, top - k, "R"); } }
  if (v === "w") {
    row(left + 1, left + (adult ? 5 : 4), top + 1, "C");
    row(left, left + (adult ? 6 : 5), top, "C");
    for (let k = 1; k < rows.length; k++) { put(left - 1, top - k, "C"); put(left, top - k, "C"); }
    row(left, left + 2, top - rows.length + 1, "c");
  }
  if (v === "c") { row(hu - 2, hu + (adult ? 3 : 2), chin - 1, "w"); put(hu - 2, chin - 2, "w"); put(hu - 2, chin - 3, "w"); }
  if (who === "gp" && !pose.bare) {
    row(left - 1, left + 8, top, "Q");
    row(left + 1, left + 6, top + 1, "q");
    row(left + 1, left + 6, top + 2, "Q");
    row(left + 2, left + 5, top + 3, "Q");
  }
  if (!pose.tucked) arm([1 + lean, armV], near, sleeve, pose.ne);
  return out(g);
}

// ---- the poses (u, v of each hand)
const walking = (more = {}) => ({ w0: { legs: "w1", n: [3, null], ...more }, w1: { ...more }, w2: { legs: "w2", ...more }, w3: { ...more } });
const plain = { w0: { legs: "w1" }, w1: {}, w2: { legs: "w2" }, w3: {} };
const JC_POSES = {
  holder: {
    ...plain, stand: {},
    sit: { legs: "sit", n: [5, 12], f: [3, 12] },
    plaitA: { legs: "sit", n: [6, 12], f: [11, 13], look: -1 },
    plaitB: { legs: "sit", n: [10, 12], f: [6, 13], look: -1 },
    gloveA: { legs: "sit", n: [6, 12], f: [11, 13], look: -1, glove: true },
    gloveB: { legs: "sit", n: [10, 12], f: [6, 13], look: -1, glove: true },
    sitUp: { legs: "sit", n: [8, 12], f: [5, 11] },
    sitBend: { legs: "sit", n: [8, 12], f: [10, 19], look: 1 },
    nod: { legs: "sit", n: [6, 12], f: [10, 12], look: -1, lean: 2, shut: true },
    smile: { legs: "sit", n: [6, 12], f: [10, 12], laugh: true },
    fan1: { legs: "sit", n: [7, 14], f: [3, 12] },
    fan2: { legs: "sit", n: [7, 18], f: [3, 12] },
    catch: { legs: "sit", n: [6, 22], f: [3, 12], look: 1 },
    liftS: { n: [8, 12], f: [9, 19] },
    reachHi: { legs: "tip", f: [10, 30], look: 1 },
    reachMid: { n: [10, 16] },
    reachLo: { n: [10, 11], look: -1 },
    offer: { n: [8, 12], f: [6, 11] },
    midway: { n: [10, 18], f: [6, 11] },
    fetchCoin: { n: [12, 11] },
    offerPocket: { n: [8, 12], f: [2, 11] },
    carry1: { legs: "w1", n: [9, 11], f: [7, 10] },
    carry2: { legs: "w2", n: [9, 11], f: [7, 10] },
    // a large one on her forearm, a middle one on both hands before her, a smallest one high on her flat hand
    loadL1: { legs: "w1", n: [14, 11], ne: [5, 11], f: [9, 11] },
    loadL2: { legs: "w2", n: [14, 11], ne: [5, 11], f: [9, 11] },
    loadM1: { legs: "w1", n: [13, 19], ne: [6, 13], f: [9, 19] },
    loadM2: { legs: "w2", n: [13, 19], ne: [6, 13], f: [9, 19] },
    high1: { legs: "w1", n: [9, 25], ne: [7, 16] },
    high2: { legs: "w2", n: [9, 25], ne: [7, 16] },
    bask1: { legs: "w1", bask: true, n: [10, 7], f: [11, 10] },
    bask2: { legs: "w2", bask: true, n: [10, 7], f: [11, 10] },
    baskS: { bask: true, n: [10, 7], f: [11, 10] },
    baskIn: { bask: true, n: [10, 7], f: [8, 13], look: -1 },
    baskOut: { bask: true, n: [10, 7], f: [10, 13] },
    baskHi: { legs: "tip", bask: true, n: [10, 7], f: [10, 30], look: 1 },
    baskMid: { bask: true, n: [10, 7], f: [11, 18] },
    baskLo: { bask: true, n: [10, 7], f: [13, 11], look: -1 },
    low: { n: [8, 6], f: [6, 6], look: -1, lean: 2 },
    cloth: { f: [7, 10], n: [10, 10], look: -1, lean: 1 },
    trayS: { f: [4, 5], n: [12, 5] },
    trayW1: { legs: "w1", f: [4, 5], n: [12, 5] },
    trayW2: { legs: "w2", f: [4, 5], n: [12, 5] },
    trayPick: { f: [4, 5], n: [14, 9], lean: 2, look: -1 },
    trayGive: { f: [4, 5], n: [16, 11], lean: 2 },
    trayLook: { f: [4, 5], n: [11, 14] },
    trayNod: { f: [4, 5], n: [12, 5], lean: 2, look: -1, shut: true },
    trayA: { f: [7, 15], n: [12, 15], look: -1 },
    trayB: { f: [12, 15], n: [8, 15], look: -1 },
  },
  girl: {
    ...plain, stand: {},
    behindDown: { n: [-3, 7], f: [-3, 7], look: -1, lean: 1 },
    behindUp: { n: [-3, 7], f: [-3, 7], look: 1 },
    point: { n: [7, 15], look: 1 },
    fist: { n: [7, 11] },
    palm: { n: [7, 9], f: [1, 6] },
    cup: { n: [6, 10], f: [5, 9], look: -1 },
    eyes: { n: [9, 11], f: [7, 10], lean: 1 },
    carry1: { legs: "w1", n: [7, 9], f: [5, 8], look: -1 },
    carry2: { legs: "w2", n: [7, 9], f: [5, 8], look: -1 },
    open: { n: [8, 7], f: [6, 6] },
    tip: { legs: "tip", n: [7, 11], f: [6, 9], look: 1, tongue: true },
    close: { n: [6, 7], f: [4, 6] },
    inside: { tucked: true },
    clutch1: { tucked: true, legs: "w1" },
    clutch2: { tucked: true, legs: "w2" },
    hug1: { tucked: true, legs: "w1" },
    hug2: { tucked: true, legs: "w2" },
    handF1: { legs: "w1", f: [-2, 8], n: [6, 9] }, handF2: { legs: "w2", n: [6, 9] }, handF0: { n: [6, 9] },
    handB1: { legs: "w1", n: [-6, 9] }, handB2: { legs: "w2", n: [-6, 9] }, handB0: { n: [-6, 9] },
  },
  gp: {
    ...plain, stand: {},
    sit: { legs: "sit", n: [5, 8], f: [3, 8], bare: true },
    lean: { legs: "sit", n: [5, 8], f: [3, 8], lean: 3, stoop: 2, look: -1, bare: true },
    face: { legs: "sit", n: [5, 8], f: [3, 8], lean: 1, bare: true },
    down: { legs: "sit", n: [5, 8], f: [3, 8], look: -1, bare: true },
    hat1: { legs: "sit", n: [6, 9], f: [3, 8], bare: true },
    hat2: { legs: "sit", n: [8, 17], f: [3, 8], bare: true },
    hat3: { legs: "sit", n: [4, 23], f: [3, 8] },
    sitHat: { legs: "sit", n: [5, 8], f: [3, 8] },
    tall: { n: [2, 8], lean: 0, look: 1 },
    bend: { lean: 3, stoop: 2, look: -1 },
    downS: { look: -1 },
    hatF0: { n: [7, 10], f: [5, 24] },
    handF1: { legs: "w1", n: [7, 10] }, handF2: { legs: "w2", n: [7, 10] }, handF0: { n: [7, 10] },
    handB1: { legs: "w1", f: [-7, 10] }, handB2: { legs: "w2", f: [-7, 10] }, handB0: { f: [-7, 10] },
  },
  man: {
    ...plain, stand: {},
    point: { n: [8, 13], look: -1 },
    coin: { n: [8, 9] },
    lay: { n: [5, 11], look: -1 },
    take: { n: [13, 10], ne: [5, 10], f: [9, 10] },
    palmS: { n: [8, 11], f: [6, 10] }, palm1: { legs: "w1", n: [8, 11], f: [6, 10] }, palm2: { legs: "w2", n: [8, 11], f: [6, 10] },
    armS: { n: [4, 9], f: [-2, 10] },
    arm1: { legs: "w1", n: [4, 9], f: [-2, 10] },
    arm2: { legs: "w2", n: [4, 9], f: [-2, 10] },
  },
  woman: {
    ...plain, stand: {},
    look: { n: [2, 9], look: -1, lean: 2 },
    laugh: { n: [5, 15], laugh: true, shut: true, lean: -1 },
    laugh2: { n: [5, 14], laugh: true, shut: true, lean: 0 },
    point: { n: [8, 13], look: -1 },
    coin: { n: [8, 9] },
    lay: { n: [5, 11], look: -1 },
    // a middle one stands on her forearm
    holdS: { n: [13, 10], ne: [5, 10], f: [9, 10] },
    hold1: { legs: "w1", n: [13, 10], ne: [5, 10], f: [9, 10] },
    hold2: { legs: "w2", n: [13, 10], ne: [5, 10], f: [9, 10] },
    palmS: { n: [8, 11], f: [6, 10] }, palm1: { legs: "w1", n: [8, 11], f: [6, 10] }, palm2: { legs: "w2", n: [8, 11], f: [6, 10] },
  },
};
const JCF = Object.fromEntries(Object.entries(JC_POSES).map(([who, list]) => [who, Object.fromEntries(Object.keys(list).map((k, i) => [k, i]))]));

// ---- the stall, the wall, the doorstep, the window, the cat (u is sx + 2)
const JC_PAL = { ...JC_MULE_PAL, W: "#8a5a32", w: "#6b4225", F: "#f4f1e8", f: "#d8d2c2", B: "#c8574a", b: "#a23f36", S: "#a9a49a", T: "#8f8a80", U: "#bdb8ae", n: "#f4f8ff", N: "#a9bcd6", K: "#2d3148", L: "#46507a", a: "#6a6458", Y: "#e8b04c", z: "#3b2a1e" };
// slot: [sx, v, size]: the large ones on the table, the middle ones on the first raised shelf, the smallest on top
const SLOTS = {
  wide: { 0: [8, 10, "L"], 1: [57, 10, "L"], 2: [21, 17, "M"], 3: [32, 17, "M"], 4: [43, 17, "M"], 5: [19, 31, "S"], 6: [28, 31, "S"], 7: [37, 31, "S"], 8: [46, 31, "S"] },
  narrow: { 0: [8, 10, "L"], 5: [19, 10, "S"], 6: [28, 10, "S"], 2: [39, 10, "M"] },
};
// home: her seat; buyer, tall: where a child and a grown-up stand; counter: where a large thing is handed over, coin: where
// its coin is laid; bask: the basket; round: the way round the table's end
const STALL = {
  wide: { roof: 41, table: 92, home: 73, buyer: 90, tall: 95, counter: 83, coin: 90, bask: 71, round: 101, wall: [66, 97], ledge: 86, box: 103 },
  narrow: { roof: 33, table: 66, home: 52, buyer: 69, tall: 69, counter: 57, coin: 64, bask: 52, round: 74, wall: [46, 70], ledge: 62, box: 76 },
};
const ROOFS = ["plain", "sag", "belly", "snow"];
const stallGrid = (L) => {
  const h = L.roof + 6, g = grid(L.box - 2, h);
  const put = (sx, v, ch) => px(g, sx + 2, h - 1 - v, ch);
  return [g, put, (x0, x1, v0, v1, ch) => { for (let x = x0; x <= x1; x++) for (let v = v0; v <= v1; v++) put(x, v, ch); }];
};
// behind her: the low stone wall with its ledge, the two back poles, and the two raised shelves at her back
function jcBack(narrow) {
  const L = STALL[narrow ? "narrow" : "wide"], [g, , box] = stallGrid(L), [a, b] = L.wall;
  box(a, b, 0, 16, "S");
  for (let v = 4; v <= 12; v += 4) { box(a, b, v, v, "T"); for (let x = a + (v % 8 ? 4 : 8); x <= b; x += 8) box(x, x, v + 1, v + 3, "T"); }
  box(a - 1, b + 1, 17, 18, "U");
  if (!narrow) {
    box(16, 48, 4, 14, "w"); for (let x = 20; x < 48; x += 8) box(x, x, 4, 14, "z"); // the step under the first shelf
    box(16, 16, 0, 29, "w"); box(48, 48, 0, 29, "w");
    box(14, 50, 15, 16, "W"); box(14, 50, 29, 30, "W");
  }
  box(4, 4, 0, L.roof, "w"); box(L.table - 4, L.table - 4, 0, L.roof, "w");
  return out(g);
}
// before her: the table with its cloth, the front poles and the roof on all four
function jcStall(narrow, roof, cloth) {
  const L = STALL[narrow ? "narrow" : "wide"], [g, put, box] = stallGrid(L);
  box(0, L.table, 8, 9, "W"); box(1, 2, 0, 7, "w"); box(L.table - 2, L.table - 1, 0, 7, "w");
  for (let x = cloth === 2 ? 0 : cloth === 1 ? L.table >> 1 : L.table + 1; x <= L.table; x++) { const low = x % 8 < 4 ? 3 : 4; box(x, x, low, 9, "F"); put(x, low + 1, x % 4 < 2 ? "B" : "b"); put(x, low, "f"); }
  if (!cloth) box(L.table - 12, L.table - 4, 10, 11, "F");
  box(0, 0, 0, L.roof, "W"); box(L.table, L.table, 0, L.roof, "W");
  const right = L.table + 1;
  for (let x = -1; x <= right; x++) {
    const t = (x + 1) / (right + 1);
    const dip = roof === "sag" ? Math.round(Math.max(0, 0.17 - t) * 32) : 0;
    const belly = roof === "belly" ? Math.round(Math.sin(t * Math.PI) * 4) : 0;
    const top = L.roof + 3 - dip + (belly >> 1), low = L.roof - dip + belly + (x % 6 < 3 ? -1 : 0);
    box(x, x, Math.min(low, top - 2), top, "B"); box(x, x, top - 2, top - 2, "b");
    if (roof === "snow") { box(x, x, top + 1, top + 1 + (x % 5 < 3 ? 1 : 0), "n"); put(x, top, "N"); }
  }
  return out(g);
}
const stallFrames = (narrow) => ROOFS.flatMap((r) => [0, 1, 2].map((c) => jcStall(narrow, r, c)));
// the basket: husk strips, or the mules' ears over its rim
const BASKET = [0, 1].map((full) => {
  const g = grid(14, 12), [P, H, V] = pen(g);
  if (full) { for (const x of [1, 3, 6, 8, 11, 13]) V(x, 1, 4, x % 5 ? "H" : "h"); H(1, 12, 4, "H"); }
  else for (const [x, y] of [[2, 1], [3, 2], [5, 0], [5, 1], [6, 2], [8, 1], [9, 0], [10, 2], [4, 3], [7, 3], [9, 3], [3, 3], [11, 1], [11, 3]]) P(x, y, (x + y) % 3 ? "H" : "h");
  for (let y = 4; y < 12; y++) { const a = y > 9 ? 1 : 0; for (let x = a; x < 14 - a; x++) P(x, y, y === 4 ? "c" : (x + y) % 2 ? "C" : "c"); }
  return out(g);
});
// the tray in the street with three mules (frame 1: the smallest gone), a strap from her neck to each of its ends
// (its own outline, so that the straps stay thin lines; painted with ring: false)
const TRAY_AT = [1, 8, 15];
const TRAY = [0, 1].map((f) => {
  const m = grid(26, 10), g = grid(26, 10), ring = [[1, 0], [-1, 0], [0, 1], [0, -1]], on = (x, y) => (m[y] || [])[x] && m[y][x] !== ".";
  for (const x of f ? TRAY_AT.slice(0, 2) : TRAY_AT) MULE_S.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") px(m, x + i, 2 + j, ch); }));
  for (let x = 1; x < 25; x++) { px(m, x, 8, "W"); px(m, x, 9, "w"); }
  for (let x = 7; x < 25; x++) px(g, x, Math.round(((x - 7) * 7) / 17), "R"); // behind the mules, and all of it below her chin
  for (let y = 0; y < 8; y++) px(g, Math.round(4 - 0.4 * y), y, "R");
  for (let y = 0; y < 10; y++) for (let x = 0; x < 26; x++) if (on(x, y)) px(g, x, y, m[y][x]); else if (ring.some(([a, b]) => on(x + a, y + b))) px(g, x, y, "o");
  return out(g);
});
// the sheet of plastic: its edges, its hem and a few long glints, nothing that hides the mules (frame 3: her corner lifted)
const jcSheet = (L) => [0, 1, 2, 3].map((f) => {
  const W = L.table + 2, n = L.roof - 4, g = grid(W, n + 1), [P, H, V] = pen(g);
  const low = [3, n >> 1, n, n][f];
  const cut = (y) => (f === 3 && y > n - 22 ? Math.round((y - (n - 22)) * 1.5) : 0);
  for (let y = 0; y <= low; y++) {
    V(0, y, y, "N"); P(W - 1 - cut(y), y, "N"); P(W - 2 - cut(y), y, "n");
    for (const s of [14, 46, 62]) { const x = s - Math.floor(y / 3); if (x > 0 && x < W - 2 - cut(y) && y % 13 < 9) { P(x, y, "n"); P(x + 1, y, "N"); } }
  }
  H(0, W - 1, 0, "N"); H(0, W - 1 - cut(low), low, "N"); H(0, W - 1 - cut(low), low - 1, "n");
  return out(g);
});
const DOORSTEP = (() => {
  const g = grid(26, 36), [P, H, V] = pen(g);
  for (let y = 1; y < 36; y++) H(1, 24, y, y % 7 === 0 ? "f" : "Y");
  H(0, 25, 0, "W"); H(0, 25, 1, "w");
  for (let y = 4; y < 31; y++) H(5, 20, y, "z");
  H(4, 21, 3, "W"); V(4, 3, 30, "W"); V(21, 3, 30, "W");
  for (let y = 30; y < 36; y++) H(2, 23, y, y === 30 ? "U" : "S");
  return [out(g)];
})();
const WINDOW = (() => {
  const g = grid(44, 30), [P, H, V] = pen(g);
  for (let y = 1; y < 25; y++) H(3, 40, y, "K");
  for (let y = 2; y < 24; y++) H(22, 39, y, "L");
  H(2, 41, 0, "W"); V(2, 0, 25, "W"); V(41, 0, 25, "W"); V(21, 0, 25, "W"); H(2, 41, 12, "w");
  for (let y = 25; y < 28; y++) H(0, 43, y, y === 25 ? "U" : "S");
  H(4, 39, 28, "T"); H(6, 9, 29, "T"); H(34, 37, 29, "T");
  return [out(g)];
})();
const CAT_PAL = { ...PAL, g: "#8f8b93", G: "#6a6672", e: "#e4d45a", i: "#e89aa0" };
const CAT = [
  ["..................", "...........g...g..", "...........ggggg..", "...........gegeg..", "...gggggg..ggigg..", ".gggGgGggggggggg..", "ggggGgGgGggggg....", "gGGgggggggggggg...", ".gggGGGggggg......"],
  ["..................", "..g...g...........", "..ggggg...........", "..gegeg...........", "..ggiggggggg......", "...gggGgGgggggg...", "....gggGgGggggggg.", "...gggggggggggGGg.", "......gggggGGGggg."],
];
// a bank of fog: round lumps that thin out to nothing at every edge
const FOG = (() => {
  const g = grid(118, 46), lumps = [[29, 27, 26, 15], [57, 20, 33, 18], [88, 26, 27, 16], [57, 30, 48, 14]], T4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  for (let y = 0; y < 46; y++) for (let x = 0; x < 118; x++) {
    const d = Math.max(...lumps.map(([a, b, w, h]) => 1 - ((x - a) / w) ** 2 - ((y - b) / h) ** 2));
    if (d * 0.9 > (T4[(y % 4) * 4 + (x % 4)] + 0.5) / 16) px(g, x, y, "n");
  }
  return [out(g)];
})();
const PUFF = [["..nnnn.", ".nnnnnn", "nnnnnn.", ".nnn..."]];
const DRIP = [[".v.", ".v.", "vnv", "vvv"]];
const OVERARM = [[".tttt.", "ttttss", ".tttss"]];

const jcArt = (frames, pal = JC_PAL, o = {}) => ({ frames, pal, ...o });
const VARIANT = ["", "w", "c"];
const ART = {
  ...Object.fromEntries(Object.entries(JC_POSES).flatMap(([who, list]) => VARIANT.map((v) => [who + v, jcArt(Object.values(list).map((p) => jcFigure(who, p, v)), { ...PAL, ...JC_SKIN, ...JC_WHO[who].pal })]))),
  muleL: jcArt([MULE_L]), muleM: jcArt([MULE_M]), muleS: jcArt([MULE_S]), half: jcArt(HALF), halfS: jcArt(HALF_S), strands: jcArt(STRANDS), down: jcArt([MULE_DOWN]),
  coin: jcArt(COIN), husk: jcArt(HUSK), basket: jcArt(BASKET), tray: jcArt(TRAY, { ...JC_PAL, R: "#8c2f3c" }, { ring: false }),
  stall: jcArt(stallFrames(false)), stallN: jcArt(stallFrames(true)), back: jcArt([jcBack(false)]), backN: jcArt([jcBack(true)]),
  sheet: jcArt(jcSheet(STALL.wide), JC_PAL, { ring: false }), sheetN: jcArt(jcSheet(STALL.narrow), JC_PAL, { ring: false }),
  step: jcArt(DOORSTEP), window: jcArt(WINDOW), cat: jcArt(CAT, CAT_PAL), hat: jcArt([["..QQQQ..", "..qqqq..", "QQQQQQQQ"]], { ...PAL, ...JC_WHO.gp.pal }),
  fog: jcArt(FOG, { ...PAL, n: "#dfe6ee" }, { ring: false }), puff: jcArt(PUFF, { ...PAL, n: "#f6f9ff", o: "#8ea2c0" }), drip: jcArt(DRIP, { ...PAL, v: "#7fb2e8", n: "#dcefff", o: "#3f6fa8" }),
  overarm: jcArt(OVERARM, { ...PAL, ...JC_SKIN, ...JC_WHO.man.pal }), overarmC: jcArt(OVERARM, { ...PAL, ...JC_SKIN, ...JC_WHO.man.pal, t: JC_WHO.man.pal.c }),
};
const sprites = lazyArt(ART);
const muleSprite = (size) => sprites()["mule" + size];

// ---- the story's choices (pure; the unit tests check it)
const JC_TURNS = { small: ["shelf-night"], dawn: ["set-up"], morning: ["stall", "plait"], afternoon: ["gift", "stall", "plait", "lapel"], dusk: ["pack"], night: ["shelf-night"] };
const cellName = (ctx) => (smallHours(ctx) ? "small" : JC_TURNS[ctx.phase] ? ctx.phase : "afternoon");
const sceneOf = (ctx) => JC_TURNS[cellName(ctx)];
// the n-th sequence of a part of the day: the afternoon opens with the gift and then turns through the rest
const nthScene = (ctx, n) => {
  const list = sceneOf(ctx), cell = cellName(ctx);
  return cell === "afternoon" ? (n === 0 ? list[0] : list[1 + ((n - 1) % 3)]) : list[n % list.length];
};
function planOf(ctx) {
  const t = Number.isFinite(ctx.temperature) ? ctx.temperature : 20;
  const rain = ctx.family === "rain", storm = ctx.family === "storm", snow = ctx.family === "snow";
  const cold = snow || ctx.band === "freezing" || t < 8;
  return {
    cell: cellName(ctx), rain, storm, snow, cold, hot: t >= 28, fog: ctx.family === "fog",
    wind: !storm && windOf(ctx) >= 2, wet: rain || storm,
    wear: rain || storm ? "w" : cold ? "c" : "",
    roof: snow || (cold && ctx.family === "snow") ? 3 : rain || storm ? 1 : windOf(ctx) >= 2 ? 2 : cold ? 3 : 0,
  };
}
// the shelves: which places are empty (on the wide stall never more than four, so never fewer than five mules;
// on the narrow one at least two stay; the smallest size is always there)
const takeable = (gone, narrow, size) => {
  const slots = SLOTS[narrow ? "narrow" : "wide"], empty = gone.filter((k) => slots[k]).length;
  const of = Object.keys(slots).map(Number).filter((k) => slots[k][2] === size && !gone.includes(k)).sort((a, b) => b - a);
  if (!of.length || empty >= (narrow ? 2 : 4) || (size === "S" && of.length < 2)) return null;
  return of[0];
};
// what a grown-up buys: the size asked for, else another that stands there; null: nothing may go, and nothing is sold
const sizeFor = (gone, narrow, want) => [want, ..."LM".replace(want, "")].find((s) => takeable(gone, narrow, s) != null) ?? null;
// the empty place for a plaited mule of that size (any size: none given)
const plaitSlot = (gone, narrow, want) => {
  const slots = SLOTS[narrow ? "narrow" : "wide"];
  return (want ? [want] : [..."SML"]).map((s) => gone.find((k) => slots[k] && slots[k][2] === s)).find((k) => k != null) ?? null;
};
const AFTERNOON_GONE = [6, 3];

// ---- the stall on its card. She sits BEHIND it: the decoration draws the wall, her, then the stall; while a
// scene plays she is an actor and the stall is drawn once more over her (the front), under whoever stands before it.
// Between two scenes she stays: the decoration draws her in the pose the scene left her in.
const STALL_SPEC = { id: "jc-stall" }, HOLDER = { name: "stallholder" }, STEP_ID = "jc-step", SILL_ID = "jc-sill";
const artTop = (box, v, h) => box.h - 2 * v - h;
const atX = (sx) => 2 * (sx + 3);
const layoutOf = (narrow) => STALL[narrow ? "narrow" : "wide"];
const slotsOf = (narrow) => SLOTS[narrow ? "narrow" : "wide"];
// where a picture held at (u, v) lies on a figure: its bottom centre from the figure's middle and feet
const heldAt = (sp, u, v) => [Math.round(2 * (PC + u + 1) - sp.w / 2), Math.round(2 * (PH - v) - sp.h + 4)];
// the plaiting: the half-made mule between her hands and the loose strands at its growing end
const WORK = { u: 9, v: 11, strands: { half: [[14, 12], [15, 15], [14, 21], [15, 21]], halfS: [[14, 12], [14, 14], [13, 18], [14, 18]] } };
const halfOf = (size) => (size === "S" ? "halfS" : "half");
const STEPS = ["plaitA", "plaitB"], GLOVES = ["gloveA", "gloveB"];
// the mules of the two raised shelves (behind her) or of the table (before her)
function mulesHtml(d, box, raised) {
  const S = sprites(), at = atX;
  let html = "";
  for (const [k, [sx, v, size]] of Object.entries(slotsOf(d.narrow))) {
    if (!d.have.includes(+k) || v > 10 !== raised) continue;
    const sp = muleSprite(size), dx = d.shift === +k ? -d.by : 0, turned = d.wrong === +k;
    const attrs = `data-mule="${k}" data-size="${size}"`;
    if (d.fallen === +k) html += imgHtml(S.down, at(sx) - S.down.w / 2, artTop(box, v - 2, S.down.h), { attrs: `${attrs} data-fallen="1"` });
    else html += imgHtml(sp, at(sx) - sp.w / 2 + dx, artTop(box, v, sp.h), { attrs, style: `${turned ? "" : "transform:scaleX(-1)"}${dimmed(d, k) ? ";filter:brightness(.86)" : ""}` });
  }
  return html;
}
const dimmed = (d, k) => !!d.wet && +k % 2 === 1; // husk that drops have landed on
function stallHtml(d, box, live) {
  const S = sprites(), L = layoutOf(d.narrow), at = atX;
  let html = mulesHtml(d, box, false);
  if (d.work != null) html += frameHtml(S[halfOf(d.size)], d.work, at(L.home - 3) - S[halfOf(d.size)].w / 2, artTop(box, d.work === 3 ? 10 : d.size === "S" ? 9 : 8, S[halfOf(d.size)].h), { attrs: 'data-jc="work"' });
  if (d.counter) { const sp = muleSprite(d.counter.size); html += imgHtml(sp, at(L.counter) - sp.w / 2, artTop(box, 10, sp.h), { attrs: 'data-jc="counter"', style: `transform:scaleX(-1)${d.counter.dim ? ";filter:brightness(.86)" : ""}` }); }
  if (d.coin) html += imgHtml(S.coin, at(L.coin) - S.coin.w / 2, artTop(box, 10, S.coin.h), { attrs: 'data-jc="coin"' });
  if (d.basket) html += frameHtml(S.basket, d.basket - 1, at(L.bask) - S.basket.w / 2, box.h - S.basket.h, { attrs: `data-jc="basket" data-full="${d.basket - 1}"` });
  if (d.sheet != null) {
    const sp = S[d.narrow ? "sheetN" : "sheet"];
    if (live === !!d.live) html += `<div style="position:absolute;left:${at(-1)}px;top:${box.h - 2 * L.roof}px;width:${sp.w}px;height:${Math.round(sp.h * [0.15, 0.5, 1, 1][d.sheet])}px;background:#cfe3ff;opacity:.2${d.sheet === 3 ? `;clip-path:polygon(0 0,100% 0,100% ${sp.h - 44}px,${sp.w - 66}px 100%,0 100%)` : ""}"></div>`;
    html += frameHtml(sp, d.sheet, at(-1), box.h - 2 * L.roof, { attrs: `data-jc="sheet" data-f="${d.sheet}"` });
  }
  return html;
}
function seatHtml(d, box) {
  const S = sprites(), q = d.seat, sp = S["holder" + q.wear], left = atX(layoutOf(d.narrow).home) - sp.w / 2, top = box.h - sp.h;
  const held = (p, f, u, v) => { const [x, y] = heldAt(p, u, v); return frameHtml(p, f, left + x, top + y); };
  return frameHtml(sp, JCF.holder[q.pose], left, top, { attrs: 'data-jc="seated"' })
    + (q.half == null ? "" : held(S[halfOf(q.size)], q.half, WORK.u, WORK.v) + held(S.strands, 0, ...WORK.strands[halfOf(q.size)][q.half]));
}
function drawStall(box) {
  const S = sprites(), d = box.data, L = layoutOf(d.narrow), sheet = S[d.narrow ? "stallN" : "stall"], back = S[d.narrow ? "backN" : "back"];
  let html = imgHtml(back, 0, box.h - back.h) + mulesHtml(d, box, true);
  if (d.ledge) html += imgHtml(S.muleS, atX(L.ledge) - S.muleS.w / 2, artTop(box, 19, S.muleS.h), { attrs: 'data-jc="ledge"', style: "transform:scaleX(-1)" });
  if (d.seat) html += seatHtml(d, box);
  html += frameHtml(sheet, d.roof * 3 + d.cloth, 0, box.h - sheet.h, { attrs: `data-jc="stall" data-roof="${ROOFS[d.roof]}" data-cloth="${d.cloth}"` });
  box.el.innerHTML = html + stallHtml(d, box, false);
}
const stallSpot = (d) => {
  const b = firstBox(d);
  return b && { x: (sx) => b.x + atX(sx), ground: b.y + b.h - 2 };
};
// the cards with room, the free ones first; the ones under a room's heading only where there is no other
function roomy(run, w) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= w && c.room >= 40);
  const pool = blankFirst(upperCards(cards, w, 0.92), { w: Math.min(220, w), up: 96 });
  const rank = (c) => (c.room >= 142 ? 0 : c.room >= 96 ? 1 : 2);
  return [0, 1, 2].flatMap((k) => pool.filter((c) => rank(c) === k));
}
function stallFor(run, data) {
  const st = run.jc, narrow = data.narrow, L = layoutOf(narrow);
  if (st.stall && !st.stall.dead) {
    Object.assign(st.stall.data, data);
    DECOR.redraw(st.stall);
    return st.stall;
  }
  st.fresh = true;
  st.stall = run.decorate({
    // where the card is long enough, ground is left beside the stall for those who come and go
    id: STALL_SPEC.id, zone: "top-right", w: 2 * L.box, h: 2 * (L.roof + 6) + 12, inset: Math.max(3, Math.min(74, Math.floor(data.width / 2 - L.box) - 2)), sink: 2, data,
    pick: (cards) => cards.filter((c) => c.el === st.el),
    draw: drawStall, grow: (box) => fadeIn(box, data.fog ? 3500 : 500), leave: fadeOut,
  });
  return st.stall;
}
function setStall(X, o) {
  if (!X.d || X.d.dead) return;
  Object.assign(X.d.data, o);
  DECOR.redraw(X.d);
  drawFront(X);
}
function drawFront(X) {
  if (!X.front || !X.front.el.isConnected) return;
  const d = X.d.data, box = { h: 2 * (X.L0.roof + 6) + 12 };
  X.C.pose(X.front, d.roof * 3 + d.cloth, 1);
  if (!X.more) {
    X.more = document.createElement("div");
    X.more.style.cssText = `position:absolute;left:0;top:${X.front.h - box.h}px;width:${2 * X.L0.box}px;height:${box.h}px`;
    X.front.el.fl.appendChild(X.more);
  }
  X.more.innerHTML = stallHtml(d, box, true);
}

// ---- people and what they hold
function person(X, who, name, o = {}) {
  const { C, S, run, P } = X, wear = o.wear ?? P.wear;
  const a = C.actor(S[who + wear], name, { speed: o.speed || 45, cycle: 520 });
  a.F = JCF[who];
  a.who = who;
  a.held = {};
  a.still = a.F.stand;
  a.el.dataset.wear = wear || "plain";
  let was = null;
  if (P.cold) follow(run, a.el, (at) => {
    const go = was == null ? 0 : ((at.x - was) / 0.7) * 1.1; // who walks breathes ahead of the walk
    was = at.x;
    if (!shown(a.el) || Math.random() < 0.35 || at.x < 10) return;
    if (C.actors.some((b) => b !== a && b.who && shown(b.el) && (b.x - at.x) * at.d > 0 && Math.abs(b.x - at.x) < 62)) return; // never on to the face of somebody close
    const sit = /^(sit|plait|glove|smile|nod|hat|lean|face|down|fan|lift)/.test(a.el.dataset.pose || "");
    const mouth = who === "girl" ? 14 : who === "gp" ? (sit ? 16 : 19) : sit ? 18 : 19;
    rise(run, run.stage, S.puff, at.x + at.d * 20, at.y - 2 * mouth + 5, { dx: Math.max(-60, Math.min(60, go)) + at.d * 10, up: 4, ms: 1100, cls: "jc-breath" });
  }, 700);
  return a;
}
const pose = (X, a, k, d) => { a.el.dataset.pose = k; X.C.pose(a, a.F[k], d ?? a.d); };
// a picture in a hand: its bottom centre at (u, v) from the figure's middle and feet (f: its frame; o.flip: it looks the
// other way than the figure, o.dim: darkened by the rain; both stay as they were unless given). The mules and whatever
// else goes from hand to hand or from the stall into a hand are there at once, with no fade: they are one thing that moves.
const SOFT = /^(coin|husk|fan|caught|strands)$/;
function hold(X, a, key, sp, u, v, f = 0, o = {}) {
  return holdPx(a, key, sp, heldAt(sp, u, v), f, o);
}
function holdPx(a, key, sp, [left, top], f = 0, o = {}) {
  let h = a.held[key];
  const look = { flip: !!(h && h.look.flip), dim: !!(h && h.look.dim), ...o };
  if (h && h.sp === sp) { Object.assign(h.el.style, { left: `${left}px`, top: `${top}px` }); setFrame(h.el, sp, f); } else {
    if (h) h.el.remove();
    let el;
    if (SOFT.test(key)) el = wearFrame(a.el, sp, left, top, key, f);
    else { el = frameEl(sp, f, left, top, { attrs: `data-look="${key}"` }); a.el.fl.appendChild(el); }
    h = a.held[key] = { el, sp };
  }
  Object.assign(h, { look, left, top });
  h.el.style.transform = look.flip ? "scaleX(-1)" : "";
  h.el.style.filter = look.dim ? "brightness(.86)" : "";
  return h.el;
}
// from one pair of hands into another: to: b's key; the very same picture, in the same place and looking the same way
function passOn(a, b, key, to = key) {
  const h = a.held[key], mid = PW + 2, x = a.x + a.d * (h.left + h.sp.w / 2 - mid);
  holdPx(b, to, h.sp, [Math.round(mid - h.sp.w / 2 + (x - b.x) * b.d), h.top], 0, { dim: h.look.dim, flip: h.look.flip !== (a.d !== b.d) });
  letGo(a, key);
}
// where a figure stands that looks to d and has the thing at place sx of the stall at u before it
const standAt = (X, sx, u, d) => X.spot.x(sx) - d * (2 * u - 2);
const letGo = (a, key) => { if (a.held[key]) { a.held[key].el.remove(); delete a.held[key]; } };
const fade = (X, a, from, to, ms) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
// in from the card's end: faded in while walking
async function walkIn(X, a, from, to, o = {}) {
  const dist = Math.abs(to - from), speed = Math.max(o.speed || 45, dist / 5);
  X.C.place(a, from, X.y, Math.sign(to - from) || -1);
  a.el.style.opacity = "0";
  const ms = Math.min(600, (dist / speed) * 800);
  fade(X, a, 0, 1, ms);
  if (o.frames) framesWalk(X, a, o.frames, dist / speed);
  await $(o.frames ? X.C.move(a.el, [X.C.at(a, from, X.y), X.C.at(a, to, X.y)], (dist / speed) * 1000) : X.C.walk(a, X.L, to, speed));
  a.x = to;
  a.el.style.opacity = "1";
}
// a walk in a pose of its own (hands joined): the frames step while the figure moves; frames may be a function of
// the seconds gone
function framesWalk(X, a, frames, secs) {
  const n = Math.max(1, Math.round(secs / 0.26)), d = a.d, of = typeof frames === "function" ? frames : () => frames;
  for (let i = 0; i < n; i++) X.run.later(i * 260, () => { if (a.el.isConnected && !X.C.halted) pose(X, a, of(i * 0.26)[i % 2], d); });
  X.run.later(n * 260, () => { if (a.el.isConnected && !X.C.halted) pose(X, a, of(secs)[2], d); });
}
async function walkTo(X, a, x, speed = a.speed) {
  await $(X.C.walk(a, X.L, x, speed));
  a.x = x;
}
// off at the card's end, fading while walking
async function walkOut(X, a, to, o = {}) {
  const dist = Math.abs(to - a.x), speed = Math.max(o.speed || 40, dist / 6), ms = (dist / speed) * 1000, d = Math.sign(to - a.x) || 1;
  X.run.later(Math.max(0, ms - 600), () => { if (a.el.isConnected && !X.C.halted) fade(X, a, 1, 0, 600); });
  if (o.carry) { a.carry = a.F[o.carry]; a.still = null; }
  if (o.frames) { a.d = d; framesWalk(X, a, o.frames, dist / speed); await $(X.C.move(a.el, [X.C.at(a, a.x, X.y), X.C.at(a, to, X.y)], ms)); a.x = to; } else { a.still = null; await walkTo(X, a, to, speed); }
  a.el.remove();
}
const wait = async (X, ms) => $(X.C.wait(ms));
// behind the stall, or before it (only ever changed beyond the table's end, where nothing hides her)
const behind = (X, h) => X.front.el.before(h.el);
const before = (X, h) => X.front.el.after(h.el);

// ---- the stallholder at her stall
// one step of the plaiting: her hands change places, the strands swing
function plaitStep(X, h, k) {
  const { S } = X, half = X.st.half, key = halfOf(X.st.size);
  pose(X, h, (X.P.cold ? GLOVES : STEPS)[k % 2], 1);
  if (half == null) return;
  hold(X, h, "half", S[key], WORK.u, WORK.v, half).dataset.stage = half;
  hold(X, h, "strands", S.strands, ...WORK.strands[key][half], k % 2);
}
async function plaitA(X, h, ms) {
  if (X.st.half == null) { pose(X, h, "sit", 1); await wait(X, ms); return; }
  for (let t = 0; t < ms; t += 420) { plaitStep(X, h, Math.round(t / 420)); await wait(X, 420); }
}
// on her seat, the work in her hands again
function seat(X, h) {
  X.C.place(h, X.spot.x(X.L0.home), X.y, 1);
  if (X.d.data.work != null) setStall(X, { work: null });
  if (X.st.half == null) pose(X, h, "sit", 1); else plaitStep(X, h, 0);
}
// the work laid on the table before her
function layDown(X, h) {
  if (!h.held.half) return;
  setStall(X, { work: X.st.half, size: X.st.size });
  letGo(h, "half");
  letGo(h, "strands");
}
// from which side she reaches a place (1: from its left, looking to the right), so that no large mule hides her, and how far off
const sideOf = (sx) => (sx >= 28 ? 1 : -1), REACH = 12;
// to where her hand reaches slot k, up from her seat, between the table and the raised shelves
async function toSlot(X, h, k) {
  const [sx] = slotsOf(X.narrow)[k], d = sideOf(sx);
  layDown(X, h);
  if (!h.carry) pose(X, h, "stand", -1);
  await walkTo(X, h, standAt(X, sx, REACH, d) - (X.d.data.shift === k ? X.d.data.by : 0), 62);
  if (h.d !== d) { if (h.held.mule) await turn(X, h, d); h.d = d; }
}
const home = (X, h, speed = 58) => walkTo(X, h, X.spot.x(X.L0.home), speed);
const reach = (X, h, k) => pose(X, h, reachPose(slotsOf(X.narrow)[k][1]), sideOf(slotsOf(X.narrow)[k][0]));
const reachPose = (v) => (v > 20 ? "reachHi" : v > 12 ? "reachMid" : "reachLo");
// how she carries each size behind the table: in sight above it, and never before her face; near: close to her as she turns
const CARRY = { L: { at: [12, 12], near: [10, 12], f: "loadL" }, M: { at: [12, 20], near: [8, 12], f: "loadM" }, S: { at: [9, 26], near: [5, 12], f: "high" } };
// round with a mule in her hands: it comes close to her and goes on looking the same way
async function turn(X, h, d) {
  const m = h.held.mule, size = [..."LMS"].find((s) => muleSprite(s) === m.sp), c = CARRY[size];
  hold(X, h, "mule", m.sp, ...c.near);
  await wait(X, 160);
  pose(X, h, `${c.f}1`, d);
  hold(X, h, "mule", m.sp, ...c.near, 0, { flip: !m.look.flip });
  await wait(X, 160);
  hold(X, h, "mule", m.sp, ...c.at);
}
// a mule off the shelf into her hand, and with it to x
async function fetchMule(X, h, k, x) {
  const [, sv, size] = slotsOf(X.narrow)[k], sp = muleSprite(size), c = CARRY[size], d = sideOf(slotsOf(X.narrow)[k][0]);
  await toSlot(X, h, k);
  reach(X, h, k);
  await wait(X, 500);
  hold(X, h, "mule", sp, REACH, sv, 0, { flip: d === 1, dim: dimmed(X.d.data, k) }); // the shelf's mules look to the left
  setStall(X, { have: X.d.data.have.filter((i) => i !== k), shift: X.d.data.shift === k ? null : X.d.data.shift });
  diaryMark(X.D, "gone", [...X.D.st.gone, k]);
  await wait(X, 300);
  pose(X, h, `${c.f}1`, d);
  hold(X, h, "mule", sp, ...c.at);
  await wait(X, 250);
  if (d === -1) await turn(X, h, 1);
  h.carry = h.F[`${c.f}1`];
  h.still = null;
  await walkTo(X, h, x, 50);
  h.carry = null;
  h.still = h.F.stand;
}
// heat: she fans herself with a husk
async function fan(X, h) {
  layDown(X, h);
  for (let i = 0; i < 6; i++) {
    const up = i % 2;
    pose(X, h, up ? "fan2" : "fan1", 1);
    hold(X, h, "fan", X.S.husk, 9, up ? 18 : 14);
    await wait(X, 300);
  }
  letGo(h, "fan");
  seat(X, h);
}
// rain: the end mule is moved a hand inward, her hand on it all the way
async function shelter(X, h) {
  const end = [1, 2].find((k) => X.d.data.have.includes(k) && slotsOf(X.narrow)[k][1] === 10);
  if (end == null || X.d.data.shift === end) return;
  await toSlot(X, h, end);
  reach(X, h, end);
  await wait(X, 300);
  const from = h.x;
  for (let by = 0; by <= 6; by += 2) {
    setStall(X, { shift: end, by });
    X.C.place(h, from - by, X.y, h.d);
    h.x = from - by;
    await wait(X, 260);
  }
  X.st.shift = end;
  await wait(X, 300);
  await home(X, h);
  seat(X, h);
}
// wind: a small mule falls over and is stood up again; husk blows from the basket and is caught
async function gust(X, h) {
  const { S, C } = X, slots = slotsOf(X.narrow);
  const k = [5, 8, 6, 7].find((i) => slots[i] && X.d.data.have.includes(i));
  if (k != null) {
    setStall(X, { fallen: k });
    await wait(X, 1400);
    await toSlot(X, h, k);
    reach(X, h, k);
    await wait(X, 600);
    setStall(X, { fallen: null });
    await wait(X, 500);
    await home(X, h);
    pose(X, h, "stand", 1);
  } else layDown(X, h);
  const from = { x: X.spot.x(X.L0.bask + 4), y: X.y - 18 }, to = { x: X.spot.x(X.L0.home) + 14, y: X.y - 42 };
  X.C.place(h, X.spot.x(X.L0.home), X.y, 1);
  pose(X, h, "catch", 1);
  C.toss(S.husk, 0, from, { x: from.x + 70, y: from.y - 40 }, 20, 900, { spin: 200 });
  await $(C.toss(S.husk, 0, from, to, 30, 800, { spin: -160 }));
  hold(X, h, "caught", S.husk, 7, 22);
  await wait(X, 900);
  letGo(h, "caught");
  seat(X, h);
}
// storm: the sheet of plastic over the front of the stall, pulled down, its corner lifted, rolled up
async function sheetTo(X, h, frames, ms = 500) {
  for (const f of frames) { setStall(X, { sheet: f }); X.st.sheet = f; await wait(X, ms); }
}
// the smallest mule into her jacket: close to her, then in at the collar; and out again
async function tuck(X, g, d) {
  pose(X, g, "close", d);
  hold(X, g, "mule", X.S.muleS, 6, 7);
  await wait(X, 350);
  letGo(g, "mule");
  pose(X, g, "inside", d);
}
async function untuck(X, g, d) {
  pose(X, g, "close", d);
  hold(X, g, "mule", X.S.muleS, 6, 7);
  await wait(X, 350);
  pose(X, g, "cup", d);
  hold(X, g, "mule", X.S.muleS, 8, 11);
}

// the girl buys the smallest
async function girlBuys(X, h) {
  const { S, P } = X, end = X.card.r - 12;
  const g = person(X, "girl", "girl", { speed: P.storm ? 100 : 48 });
  await walkIn(X, g, end, X.spot.x(X.L0.buyer), { speed: g.speed });
  for (const k of ["behindDown", "behindUp"]) { pose(X, g, k, -1); await wait(X, P.storm ? 600 : 1300); }
  pose(X, g, "point", -1);
  await wait(X, 1100);
  pose(X, g, "stand", -1);
  const slots = slotsOf(X.narrow), k = takeable(X.D.st.gone, X.narrow, "S") ?? [8, 7, 6, 5].find((i) => slots[i] && !X.D.st.gone.includes(i));
  await fetchMule(X, h, k, X.spot.x(X.L0.home));
  pose(X, h, "midway", 1);
  hold(X, h, "mule", S.muleS, 9, 19);
  await wait(X, 200);
  pose(X, h, "offer", 1);
  hold(X, h, "mule", S.muleS, 8, 13);
  if (P.storm) { pose(X, h, "liftS", 1); await sheetTo(X, h, [3]); }
  await wait(X, 600);
  pose(X, g, "fist", -1);
  await wait(X, 600);
  pose(X, g, "palm", -1);
  // the coin into her other hand, the mule still on the first
  hold(X, g, "coin", S.coin, 7, 9);
  await wait(X, 900);
  letGo(g, "coin");
  hold(X, h, "coin", S.coin, 5, 11);
  await wait(X, 600);
  pose(X, g, "cup", -1);
  await wait(X, 400);
  passOn(h, g, "mule");
  await wait(X, 400);
  hold(X, g, "mule", S.muleS, 8, 11);
  pose(X, h, "offerPocket", 1);
  hold(X, h, "coin", S.coin, 2, 11);
  await wait(X, 450);
  letGo(h, "coin");
  if (P.storm) { pose(X, h, "liftS", 1); await sheetTo(X, h, [2]); }
  pose(X, g, "eyes", -1);
  hold(X, g, "mule", S.muleS, 10, 12);
  pose(X, h, "stand", 1);
  await wait(X, 900);
  seat(X, h);
  pose(X, h, "smile", 1);
  await wait(X, P.storm ? 900 : 1800);
  const plaiting = plaitA(X, h, P.wet ? 4200 : 2900);
  if (P.wet) {
    await tuck(X, g, -1);
    await wait(X, 1500);
  } else hold(X, g, "mule", S.muleS, 8, 11);
  await Promise.all([walkOut(X, g, end, { speed: P.storm ? 100 : 30, carry: P.storm ? "clutch1" : P.wet ? "hug1" : "carry1" }), plaiting]);
}
// the young man buys a large one, the woman a middle one (or another size that stands there); what is bought stood
// on the stall before, and where nothing may go, they only look
async function buyer(X, h, who, want) {
  const { P } = X, end = X.card.r - 12, man = who === "man";
  const b = person(X, who, man ? "young-man" : "woman", { speed: P.storm ? 90 : 55 });
  await walkIn(X, b, end, X.spot.x(X.L0.tall), { speed: b.speed });
  pose(X, b, man ? "point" : "look", -1);
  await wait(X, man ? 900 : 1200);
  if (!man) for (let i = 0; i < 4; i++) { pose(X, b, i % 2 ? "laugh2" : "laugh", -1); await wait(X, 260); }
  const size = sizeFor(X.D.st.gone, X.narrow, want);
  if (!size) {
    pose(X, h, "smile", 1);
    await wait(X, 900);
    await Promise.all([walkOut(X, b, end), plaitA(X, h, 1700)]);
    return;
  }
  pose(X, b, "point", -1);
  await wait(X, 800);
  const k = takeable(X.D.st.gone, X.narrow, size), sp = muleSprite(size), dim = dimmed(X.d.data, k);
  await fetchMule(X, h, k, standAt(X, X.L0.counter, 12, 1));
  // stood on the table between them
  hold(X, h, "mule", sp, 12, size === "L" ? 11 : 15);
  await wait(X, 180);
  hold(X, h, "mule", sp, 12, 10);
  await wait(X, 120);
  setStall(X, { counter: { size, dim } });
  letGo(h, "mule");
  pose(X, h, "stand", 1);
  if (P.storm) { pose(X, h, "liftS", 1); await sheetTo(X, h, [3]); }
  await wait(X, 500);
  // the coin beside it on the cloth, then the mule off the table
  const cu = Math.round((b.x - X.spot.x(X.L0.coin)) / 2) + 1;
  pose(X, b, "coin", -1);
  hold(X, b, "coin", X.S.coin, 9, 10);
  await wait(X, 700);
  pose(X, b, "lay", -1);
  hold(X, b, "coin", X.S.coin, cu, 10);
  await wait(X, 400);
  setStall(X, { coin: true });
  letGo(b, "coin");
  await wait(X, 300);
  pose(X, b, man ? "take" : "holdS", -1);
  await wait(X, 300);
  setStall(X, { counter: null });
  hold(X, b, "mule", sp, Math.round((b.x - X.spot.x(X.L0.counter)) / 2) + 1, 10, 0, { dim });
  await wait(X, 300);
  hold(X, b, "mule", sp, 11, 12);
  if (!P.storm) pose(X, h, "stand", 1);
  if (man) {
    await wait(X, 300);
    hold(X, b, "mule", sp, 4, 5);
    await wait(X, 250);
    pose(X, b, "armS", -1);
    hold(X, b, "mule", sp, -3, 3);
    hold(X, b, "arm", X.S[b.el.dataset.wear === "plain" ? "overarm" : "overarmC"], 0, 10);
  }
  // off with it; she takes up the coin once nobody stands before her
  await Promise.all([wait(X, 500).then(() => walkOut(X, b, end, { carry: man ? "arm1" : "hold1" })), (async () => {
    await wait(X, 1100);
    await walkTo(X, h, standAt(X, X.L0.coin, 12, 1), 40);
    pose(X, h, "fetchCoin", 1);
    await wait(X, 250);
    hold(X, h, "coin", X.S.coin, 12, 10);
    setStall(X, { coin: false });
    await wait(X, 350);
    pose(X, h, "offerPocket", 1);
    hold(X, h, "coin", X.S.coin, 2, 11);
    await wait(X, 400);
    letGo(h, "coin");
    if (P.storm) { pose(X, h, "liftS", 1); await sheetTo(X, h, [2], 300); }
    await home(X, h);
    seat(X, h);
    await plaitA(X, h, 1700);
  })()]);
}

// ---- the scenes
async function stallScene(X, h, first) {
  const { P } = X;
  await plaitA(X, h, 1700);
  if (P.storm && X.d.data.sheet == null) await sheetTo(X, h, [0, 1, 2]);
  if (P.rain) await shelter(X, h);
  if (P.wind) await gust(X, h);
  if (P.hot) await fan(X, h);
  if (first) await girlBuys(X, h);
  else {
    await buyer(X, h, "man", "L");
    await buyer(X, h, "woman", "M");
  }
  await plaitA(X, h, 1200);
}
// the size she begins next: that of an empty place; with every place taken, the smallest in the day's first hour (a girl is
// about to buy one), a middle one later (the grown-ups buy those)
const nextSize = (gone, narrow, first) => (plaitSlot(gone, narrow, "S") != null ? "S" : plaitSlot(gone, narrow, "M") != null ? "M" : first ? "S" : "M");
async function plaitScene(X, h) {
  const { S, st } = X;
  if (X.P.wind) await gust(X, h);
  if (X.P.hot) await fan(X, h);
  for (; st.half < 4; st.half++) await plaitA(X, h, 1700);
  letGo(h, "half");
  letGo(h, "strands");
  const size = st.size, k = plaitSlot(X.D.st.gone, X.narrow, size), slots = slotsOf(X.narrow), sp = muleSprite(size), u = size === "M" ? 11 : 9;
  pose(X, h, "sitUp", 1);
  hold(X, h, "mule", sp, u, 13);
  await wait(X, 900);
  pose(X, h, "sitBend", 1);
  await wait(X, 900);
  pose(X, h, "sitUp", 1);
  await wait(X, 400);
  hold(X, h, "mule", sp, ...CARRY[size].at);
  h.carry = h.F[`${CARRY[size].f}1`];
  h.still = null;
  if (k == null) { // no empty place: into the basket at the table's foot, for later
    await walkTo(X, h, X.spot.x(X.L0.bask + 6), 50);
    h.carry = null;
    h.still = h.F.stand;
    pose(X, h, "low", -1);
    hold(X, h, "mule", sp, 8, 2);
    await wait(X, 500);
    letGo(h, "mule");
  } else {
    const sv = slots[k][1];
    await toSlot(X, h, k);
    h.carry = null;
    h.still = h.F.stand;
    reach(X, h, k);
    hold(X, h, "mule", sp, REACH, sv);
    await wait(X, 500);
    setStall(X, { have: [...X.d.data.have, k] });
    diaryMark(X.D, "gone", X.D.st.gone.filter((i) => i !== k));
    letGo(h, "mule");
    await wait(X, 600);
  }
  await home(X, h);
  // husk for the next one
  pose(X, h, "sit", 1);
  hold(X, h, "husk", S.husk, 8, 13);
  await wait(X, 800);
  st.half = 0;
  st.size = nextSize(X.D.st.gone, X.narrow, false);
  letGo(h, "husk");
  await plaitA(X, h, 1700);
}
// her basket, before the stall: set on the ground at the table's foot, and taken to her hip again
const WITH_MULES = 2, WITH_HUSK = 1;
async function setDown(X, h, full) {
  h.carry = null;
  h.still = h.F.stand;
  pose(X, h, "low", -1);
  setStall(X, { basket: full });
  await wait(X, 500);
}
async function pickUp(X, h) {
  await walkTo(X, h, X.spot.x(X.L0.bask + 6), 60);
  pose(X, h, "low", -1);
  await wait(X, 400);
  setStall(X, { basket: 0 });
  pose(X, h, "baskS", -1);
  h.carry = h.F.bask1;
  h.still = null;
  await wait(X, 300);
}
// round the table's end to her seat behind it
async function roundTo(X, h) {
  await walkTo(X, h, X.spot.x(X.L0.round), 70);
  behind(X, h);
  await home(X, h, 60);
}
const baskPose = (v) => (v > 20 ? "baskHi" : v > 12 ? "baskMid" : "baskLo");
// dawn: she comes with the big basket, spreads the cloth and stands the mules out of it, before the stall: the
// large below, the small on top; then round the end to her seat
async function setUp(X, h) {
  const { S, run } = X, L0 = X.L0, slots = slotsOf(X.narrow), y = X.spot;
  h.carry = h.F.bask1;
  h.still = null;
  await walkIn(X, h, X.card.r - 12, y.x(L0.bask + 6), { speed: 60 });
  pose(X, h, "baskS", -1);
  await setDown(X, h, WITH_MULES);
  for (const [sx, cloth] of [[L0.table - 20, 1], [Math.round(L0.table * 0.4), 2]]) {
    await walkTo(X, h, y.x(sx), 70);
    pose(X, h, "cloth", -1);
    await wait(X, 350);
    setStall(X, { cloth });
    await wait(X, 400);
  }
  await pickUp(X, h);
  const order = X.narrow ? [2, 6, 5, 0] : [1, 4, 3, 2, 0, 5, 6, 7, 8], wrong = X.narrow ? 6 : 3;
  for (const k of order) {
    const [sx, sv, size] = slots[k], sp = muleSprite(size);
    await walkTo(X, h, standAt(X, sx, 12, -1), 80);
    h.d = -1;
    pose(X, h, "baskIn", -1);
    await wait(X, 200);
    pose(X, h, "baskOut", -1);
    hold(X, h, "mule", sp, 10, 14);
    await wait(X, 260);
    pose(X, h, baskPose(sv), -1);
    hold(X, h, "mule", sp, 12, sv);
    await wait(X, 320);
    setStall(X, { have: [...X.d.data.have, k], wrong: k === wrong ? k : X.d.data.wrong });
    letGo(h, "mule");
    await wait(X, 160);
  }
  await walkTo(X, h, y.x(L0.bask + 6), 90);
  await setDown(X, h, WITH_HUSK);
  // one faces the wrong way: she turns it
  const [wx, wv] = slots[wrong];
  await walkTo(X, h, standAt(X, wx, 11, -1), 70);
  h.d = -1;
  pose(X, h, reachPose(wv), -1);
  await wait(X, 800);
  setStall(X, { wrong: null });
  await wait(X, 700);
  await roundTo(X, h);
  X.st.half = 0;
  X.st.ready = true;
  seat(X, h);
  if (X.P.storm) await sheetTo(X, h, [0, 1, 2]);
  await plaitA(X, h, 2500);
}
// later at dawn: everything stands; she puts one straight and plaits on
async function setRight(X, h) {
  await plaitA(X, h, 3000);
  const k = X.narrow ? 6 : 4;
  await toSlot(X, h, k);
  reach(X, h, k);
  await wait(X, 900);
  await home(X, h);
  seat(X, h);
  await plaitA(X, h, 5000);
}
// dusk: before the stall again, the mules go back into the basket, right to left; the smallest left over stays on
// the ledge of the wall behind her
async function packUp(X, h) {
  const { S, st } = X, L0 = X.L0, slots = slotsOf(X.narrow), x = X.spot.x;
  await wait(X, 900);
  if (X.d.data.sheet != null) { pose(X, h, "liftS", 1); await sheetTo(X, h, [1, 0, null], 350); }
  for (const k of ["half", "strands"]) letGo(h, k);
  st.half = null;
  pose(X, h, "stand", 1);
  await walkTo(X, h, x(L0.round), 60);
  before(X, h);
  await pickUp(X, h);
  const have = X.d.data.have.filter((k) => slots[k]), keep = [8, 7, 6, 5].find((k) => have.includes(k));
  for (const k of have.filter((k) => k !== keep).sort((a, b) => slots[b][0] - slots[a][0])) {
    const [sx, sv, size] = slots[k], sp = muleSprite(size);
    await walkTo(X, h, standAt(X, sx, 12, -1), 85);
    h.d = -1;
    pose(X, h, baskPose(sv), -1);
    await wait(X, 220);
    hold(X, h, "mule", sp, 12, sv, 0, { dim: dimmed(X.d.data, k) });
    setStall(X, { have: X.d.data.have.filter((i) => i !== k) });
    await wait(X, 240);
    pose(X, h, "baskOut", -1);
    hold(X, h, "mule", sp, 10, 14);
    await wait(X, 220);
    pose(X, h, "baskIn", -1);
    hold(X, h, "mule", sp, 8, 9);
    await wait(X, 120);
    letGo(h, "mule");
    await wait(X, 120);
  }
  await walkTo(X, h, x(L0.bask + 6), 85);
  await setDown(X, h, WITH_MULES);
  if (keep != null) {
    const [sx, sv] = slots[keep];
    await walkTo(X, h, standAt(X, sx, 12, -1), 80);
    h.d = -1;
    pose(X, h, reachPose(sv), -1);
    await wait(X, 300);
    hold(X, h, "mule", S.muleS, 12, sv, 0, { dim: dimmed(X.d.data, keep) });
    setStall(X, { have: [] });
    await wait(X, 400);
    hold(X, h, "mule", S.muleS, 9, 12, 0, { dim: false });
    h.carry = h.F.carry1;
    h.still = null;
    await walkTo(X, h, x(L0.round), 70);
    behind(X, h);
    await walkTo(X, h, standAt(X, L0.ledge, 10, -1), 50);
    h.carry = null;
    h.still = h.F.stand;
    pose(X, h, "reachMid", -1);
    hold(X, h, "mule", S.muleS, 10, 19);
    await wait(X, 600);
    setStall(X, { ledge: true });
    letGo(h, "mule");
    await wait(X, 600);
    await home(X, h);
  } else await roundTo(X, h);
  X.st.packed = true;
  seat(X, h);
  await wait(X, 2500);
}
// later at dusk: the stall is empty, the basket full; she rests and looks round at the one on the ledge
async function packed(X, h) {
  await wait(X, 4000);
  pose(X, h, "smile", 1);
  await wait(X, 2000);
  pose(X, h, "nod", 1);
  await wait(X, 1200);
  pose(X, h, "sit", 1);
  await wait(X, 4000);
}
// two hand in hand: back walks from `from` to `to`, lead 26 px ahead of it; o.in: they fade in at the start, o.stay: they
// stand at the end, else they are off at the card's end
async function pair(X, back, lead, from, to, o = {}) {
  const d = Math.sign(to - from), gap = 26 * d, secs = Math.abs(to - from) / (o.speed || 46), two = [[back, 0, ["handF1", "handF2", "handF0"]], [lead, gap, ["handB1", "handB2", "handB0"]]];
  for (const [a, dx, f] of two) {
    X.C.place(a, from + dx, X.y, d);
    framesWalk(X, a, f, secs);
    if (o.in) { a.el.style.opacity = "0"; fade(X, a, 0, 1, 600); }
    if (!o.stay) X.run.later(Math.max(0, secs * 1000 - 600), () => { if (a.el.isConnected && !X.C.halted) fade(X, a, 1, 0, 600); });
  }
  await Promise.all(two.map(([a, dx]) => $(X.C.move(a.el, [X.C.at(a, from + dx, X.y), X.C.at(a, to + dx, X.y)], secs * 1000))));
  for (const [a, dx] of two) { a.x = to + dx; if (o.stay) a.el.style.opacity = "1"; else a.el.remove(); }
}
// afternoon: the two hand in hand along the front of the stall as far as the stallholder, never before her or her basket;
// she nods, he touches his hat, and they turn back
async function lapel(X, h) {
  const from = X.card.l + 12, stop = X.spot.x(X.L0.bask) - 62;
  await plaitA(X, h, 1700);
  const gp = person(X, "gp", "grandfather"), g = person(X, "girl", "girl");
  wearIt(X, gp, true);
  await Promise.all([pair(X, gp, g, from, stop, { in: true, stay: true }), plaitA(X, h, (Math.abs(stop - from) / 46) * 1000)]);
  layDown(X, h); // the work on the table, her hands in her lap
  await greet(X, h, gp, "nod", "smile", -1);
  seat(X, h);
  await Promise.all([pair(X, g, gp, g.x, from + 26), plaitA(X, h, 3000)]);
  await plaitA(X, h, 1200);
}
async function greet(X, h, gp, nods, after, d) {
  pose(X, h, nods, d);
  await wait(X, 500);
  pose(X, gp, "hatF0");
  await wait(X, 1000);
  pose(X, h, after, d);
  await wait(X, 500);
  pose(X, gp, "handF0");
  await wait(X, 900);
}
// the mule on his lapel: high on the side he looks to, half off his chest
const LAPEL_U = 3, LAPEL_V = { sit: 8, stand: 11 };
const wearIt = (X, gp, up) => hold(X, gp, "lapel", X.S.muleS, LAPEL_U, up ? LAPEL_V.stand : LAPEL_V.sit, 0, { flip: true });
// she pins it on him, on tiptoe; then he looks down at it. u, v: the lapel on him
async function pinOn(X, g, gp, up) {
  const d = Math.sign(gp.x - g.x);
  gp.el.after(g.el); // before him, so that the mule is in sight all the time
  pose(X, g, "tip", d);
  hold(X, g, "mule", X.S.muleS, Math.round(((gp.x + (2 * LAPEL_U - 2) * gp.d - g.x) * d) / 2) + 1, up ? LAPEL_V.stand : LAPEL_V.sit);
  await wait(X, 1900);
  passOn(g, gp, "mule", "lapel");
  await wait(X, 700);
  pose(X, g, "stand", d);
}
// the doorstep, on another card than the stall when there is one
async function gift(X) {
  const { S, C, P } = X, gp = person(X, "gp", "grandfather"), end = X.gcard.r - 12;
  const gx = X.step.x, speed = P.storm ? 90 : 38;
  X = { ...X, y: X.step.ground, L: cardLeg(X.gcard, 1, 12) };
  C.place(gp, gx, X.y, 1);
  pose(X, gp, "sit", 1);
  hold(X, gp, "hat", S.hat, 5, 6);
  fade(X, gp, 0, 1, 400);
  if (P.hot) {
    const shade = C.actor(S.step, "shade");
    C.place(shade, gx, X.y, 1);
    shade.el.fl.style.cssText += ";filter:brightness(0);opacity:.22";
  }
  await wait(X, 1600);
  const g = person(X, "girl", "girl", { speed }), stop = Math.min(gx + 42, end - 8);
  if (!P.wet) hold(X, g, "mule", S.muleS, 8, 11);
  g.carry = g.F[P.storm ? "clutch1" : P.wet ? "hug1" : "carry1"];
  g.still = null;
  await walkIn(X, g, end, stop, { speed });
  g.carry = null;
  g.still = g.F.stand;
  pose(X, g, P.wet ? "inside" : "cup", -1);
  await wait(X, 500);
  if (P.wet) {
    await wait(X, 800);
    await untuck(X, g, -1);
    await wait(X, 300);
  }
  pose(X, g, "open", -1);
  hold(X, g, "mule", S.muleS, 9, 8);
  await wait(X, 900);
  pose(X, gp, "lean", 1);
  await wait(X, 1700);
  pose(X, gp, "face", 1);
  await wait(X, 1200);
  pose(X, gp, "sit", 1);
  pose(X, g, "cup", -1);
  hold(X, g, "mule", S.muleS, 8, 11);
  g.still = g.F.cup;
  await walkTo(X, g, gx + 24, 30);
  await pinOn(X, g, gp, false);
  await wait(X, 400);
  pose(X, gp, "down", 1);
  await wait(X, 1200);
  pose(X, gp, "hat1", 1);
  await wait(X, 500);
  pose(X, gp, "hat2", 1);
  hold(X, gp, "hat", S.hat, 8, 17);
  await wait(X, 500);
  pose(X, gp, "hat3", 1);
  letGo(gp, "hat");
  await wait(X, 700);
  pose(X, gp, "sitHat", 1);
  await wait(X, 500);
  pose(X, gp, "tall", 1);
  wearIt(X, gp, true);
  await wait(X, 3000);
  // and off together, hand in hand
  await pair(X, gp, g, gx, end - 26);
}

// ---- the doorstep and the window
function stepFor(run, card) {
  const st = run.jc;
  if (!st.step || st.step.dead) {
    st.step = run.decorate({
      id: STEP_ID, zone: "top-left", w: 56, h: 76, inset: 30, sink: 2, data: {},
      pick: (cards) => cards.filter((c) => c.el === card.el),
      draw: (box) => { const S = sprites(); box.el.innerHTML = imgHtml(S.step, 0, box.h - S.step.h, { attrs: 'data-jc="doorstep"' }); },
      grow: (box) => fadeIn(box, 400), leave: fadeOut,
    });
  }
  const b = firstBox(st.step);
  return b && { x: b.x + 28, ground: b.y + b.h - 2 };
}
async function shelfNight(run, ctx, P) {
  const S = sprites(), st = run.jc, mule = P.cell === "night";
  const cards = roomy(run, 100);
  // the cat is part of the window, so that it stays on its sill from one sequence to the next
  const draw = (box) => {
    const d = box.data;
    box.el.innerHTML = imgHtml(S.window, 0, box.h - S.window.h, { attrs: 'data-jc="window"' })
      + steadyGlowHtml(100, d.w * 0.5, box.h - 26, { opacity: 1, attrs: 'data-jc="glow"' }) // the room's lamp on the panes, the sill, the cat and the mule
      + (d.mule ? imgHtml(S.muleS, 58, box.h - 8 - S.muleS.h, { attrs: 'data-jc="sill-mule"', style: "transform:scaleX(-1)" }) : "")
      + frameHtml(S.cat, d.face, d.cx, box.h - 8 - S.cat.h + d.up, { attrs: `data-jc="cat" data-x="${d.cx}"` });
  };
  const start = { mule, face: 1, cx: 20, up: 0 };
  if (cards.length && (!st.sill || st.sill.dead)) {
    st.sill = run.decorate({
      id: SILL_ID, zone: "top-right", w: S.window.w, h: S.window.h + 4, inset: 20, sink: 2, data: { ...start, w: S.window.w },
      pick: (cs) => cs.filter((c) => c.el === cards[0].el),
      draw, grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
  }
  const d = st.sill;
  if (!d || d.dead) return cards.length ? run.sleep(2000) : streetSill(run, mule);
  const set = (o) => { if (!d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };
  set({ mule });
  if (mule && d.data.cx < 20) { // it has moved over already: it looks from the mule to the room and back
    for (const face of [0, 1, 0]) { set({ face }); if (!(await run.sleep(3000))) return; }
    return;
  }
  if (!(await run.sleep(mule ? 3000 : 5000))) return;
  if (mule) {
    set({ face: 0 }); // it turns its head to the mule
    if (!(await run.sleep(2500))) return;
    for (let i = 1; i <= 6; i++) {
      set({ cx: 20 - 2 * i, up: i % 2 ? -2 : 0 });
      if (!(await run.sleep(240))) return;
    }
    await run.sleep(3000);
  } else {
    set({ face: 0 });
    if (!(await run.sleep(1500))) return;
    set({ face: 1 });
    await run.sleep(3500);
  }
}

// no card for a window: the sill with its cat stands along the bottom of the screen
function streetSill(run, mule) {
  const S = sprites();
  return castPass(run, { legs: null }, async (C) => {
    const x = Math.round(innerWidth / 2), y = innerHeight - 2;
    const win = C.actor(S.window, "sill");
    C.place(win, x, y, 1);
    if (mule) C.place(C.actor(S.muleS, "sill-mule"), x + 22, y - 8, -1);
    const cat = C.actor(S.cat, "cat");
    C.place(cat, x - 12, y - 8, 1);
    C.pose(cat, 1, 1);
    win.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(100, win.w / 2, win.h - 22, { opacity: 1 }));
    const all = C.actors.map((a) => a.el);
    all.forEach((el) => C.move(el, [{ opacity: 0 }, { opacity: 1 }], 500));
    await $(C.wait(4000));
    C.pose(cat, 0, 1);
    await $(C.wait(mule ? 2500 : 1500));
    if (mule) await $(C.move(cat.el, [C.at(cat, x - 12, y - 8), C.at(cat, x - 20, y - 8)], 1200));
    await $(C.wait(2500));
    await Promise.all(all.map((el) => C.move(el, [{ opacity: 1 }, { opacity: 0 }], 500)));
    return true;
  });
}

// ---- no card wide enough: she walks the bottom of the screen with her tray, and off again
async function street(X, scene) {
  const { S, P } = X, w = innerWidth, off = 30;
  const h = person(X, "holder", HOLDER.name, { speed: 42 });
  const frame = (f) => { hold(X, h, "tray", S.tray, 8, 6, f).dataset.sold = f; }, ON_TRAY = [14.5, 8]; // the last place on it
  const at = Math.round(w * (scene === "lapel" ? 0.28 : 0.2)), fast = P.storm ? 100 : 55;
  const walker = (a, carry, still) => { a.carry = a.F[carry]; a.still = null; a.rest = still; };
  const stand = (a, d) => { a.carry = null; a.still = a.F.stand; pose(X, a, a.rest, d); };
  if (scene === "gift") { h.el.remove(); return streetGift(X, w, off, fast); }
  frame(scene === "plait" ? 1 : 0);
  walker(h, "trayW1", "trayS");
  await walkIn(X, h, -off, at, { speed: 60 });
  stand(h, 1);
  if (scene === "stall") {
    const who = X.n === 0 && P.cell === "morning" ? "girl" : Math.floor(X.n / (P.cell === "morning" ? 2 : 3)) % 2 ? "man" : "woman";
    const g = person(X, who, { girl: "girl", man: "young-man", woman: "woman" }[who], { speed: fast }), girl = who === "girl", meet = at + 50;
    await walkIn(X, g, w + off, meet, { speed: fast });
    if (who === "woman") { pose(X, g, "look", -1); await wait(X, 900); for (let i = 0; i < 4; i++) { pose(X, g, i % 2 ? "laugh2" : "laugh", -1); await wait(X, 260); } }
    pose(X, g, "point", -1);
    await wait(X, 900);
    pose(X, g, "stand", -1);
    pose(X, h, "trayPick", 1);
    await wait(X, 400);
    frame(1);
    hold(X, h, "mule", S.muleS, ...ON_TRAY);
    await wait(X, 300);
    pose(X, h, "trayGive", 1);
    hold(X, h, "mule", S.muleS, 17, 12);
    await wait(X, 600);
    pose(X, g, girl ? "palm" : "coin", -1);
    hold(X, g, "coin", S.coin, girl ? 7 : 8, 9);
    await wait(X, 800);
    pose(X, g, girl ? "cup" : "palmS", -1);
    letGo(g, "coin");
    hold(X, h, "coin", S.coin, 18, 10);
    await wait(X, 400);
    passOn(h, g, "mule");
    await wait(X, 300);
    pose(X, h, "trayPick", 1);
    hold(X, h, "coin", S.coin, 14, 10);
    await wait(X, 400);
    letGo(h, "coin");
    pose(X, h, "trayS", 1);
    hold(X, g, "mule", S.muleS, 8, girl ? 11 : 12);
    await wait(X, 800);
    const leaves = () => walkOut(X, h, -off, { speed: 60, carry: "trayW1" });
    hold(X, g, "mule", S.muleS, 8, girl ? 11 : 12, 0, { flip: false }); // as she turns to go on, it looks where she goes
    if (!girl) { pose(X, g, "palmS", 1); await Promise.all([walkOut(X, g, w + off, { speed: 50, carry: "palm1" }), leaves()]); return; }
    if (P.wet) { await tuck(X, g, 1); await wait(X, 500); } else pose(X, g, "cup", 1);
    const gp = person(X, "gp", "grandfather", { speed: 55 }), gx = Math.min(w - 50, meet + 110);
    await walkIn(X, gp, w + off, gx, { speed: 70 });
    pose(X, gp, "stand", -1);
    walker(g, P.storm ? "clutch1" : P.wet ? "hug1" : "carry1", P.wet ? "inside" : "cup");
    // she shows it to him and walks on with it; his lapel stays empty until the afternoon
    await Promise.all([leaves(), (async () => {
      await streetShow(X, g, gp, 1, stand);
      hold(X, g, "mule", S.muleS, 8, 11);
      if (P.wet) { await tuck(X, g, 1); await wait(X, 500); }
      gp.el.after(g.el);
      X.run.later(1900, () => { if (gp.el.isConnected && !X.C.halted) pose(X, gp, "stand", 1); }); // he looks after her
      await walkOut(X, g, w + off, { speed: P.storm ? 100 : 32, carry: P.storm ? "clutch1" : P.wet ? "hug1" : "carry1" });
      await wait(X, 300);
      await walkOut(X, gp, w + off, { speed: 50 });
    })()]);
    return;
  }
  if (scene === "lapel") { // they come up to her tray from the other side; she nods, he touches his hat, and all go on the same way
    const gp = person(X, "gp", "grandfather"), g = person(X, "girl", "girl"), met = at + 92;
    wearIt(X, gp, true);
    await pair(X, gp, g, w + off + 26, met, { in: true, stay: true });
    await greet(X, h, gp, "trayNod", "trayS", 1);
    const on = walkOut(X, h, -off, { speed: 60, carry: "trayW1" });
    await wait(X, 700);
    await Promise.all([on, pair(X, gp, g, met, -off)]);
    return;
  }
  if (scene === "plait") { // the strap holds the tray, so both her hands are free
    for (let stage = 0; stage < 4; stage++) for (let i = 0; i < 4; i++) {
      pose(X, h, i % 2 ? "trayB" : "trayA", 1);
      hold(X, h, "half", S.halfS, 10, 15, stage).dataset.stage = stage;
      hold(X, h, "strands", S.strands, WORK.strands.halfS[stage][0] + 1, WORK.strands.halfS[stage][1] + 4, i % 2);
      await wait(X, 400);
    }
    letGo(h, "strands");
    letGo(h, "half");
    pose(X, h, "trayLook", 1);
    hold(X, h, "mule", S.muleS, 12, 15);
    await wait(X, 1100);
    // on to the empty place on the tray
    pose(X, h, "trayPick", 1);
    hold(X, h, "mule", S.muleS, ...ON_TRAY);
    await wait(X, 500);
    frame(0);
    letGo(h, "mule");
    pose(X, h, "trayS", 1);
  } else for (let i = 0; i < 2; i++) { // dawn and dusk: she lifts the smallest off the tray, looks at it, puts it back straight
    pose(X, h, "trayPick", 1);
    await wait(X, 400);
    frame(1);
    hold(X, h, "mule", S.muleS, ...ON_TRAY);
    await wait(X, 300);
    pose(X, h, "trayLook", 1);
    hold(X, h, "mule", S.muleS, 12, 15);
    await wait(X, 1300);
    pose(X, h, "trayPick", 1);
    hold(X, h, "mule", S.muleS, ...ON_TRAY);
    await wait(X, 400);
    frame(0);
    letGo(h, "mule");
    pose(X, h, "trayS", 1);
    await wait(X, 700);
  }
  await wait(X, 800);
  await walkOut(X, h, w + off, { speed: 60, carry: "trayW1" });
}
// up to him with the mule: he bends and looks at it
async function streetShow(X, g, gp, d, stand) {
  const { S, P } = X;
  await walkTo(X, g, gp.x - 42 * d, 45);
  stand(g, d);
  if (P.wet) { await wait(X, 500); await untuck(X, g, d); await wait(X, 300); }
  pose(X, g, "open", d);
  hold(X, g, "mule", S.muleS, 9, 8);
  await wait(X, 700);
  pose(X, gp, "bend", -d);
  await wait(X, 1300);
  pose(X, gp, "stand", -d);
  pose(X, g, "cup", d);
  hold(X, g, "mule", S.muleS, 8, 11);
  await wait(X, 300);
}
// and on to his lapel: he stands
async function streetPin(X, g, gp, d, stand) {
  await streetShow(X, g, gp, d, stand);
  g.still = g.F.cup;
  await walkTo(X, g, gp.x - 24 * d, 35);
  await pinOn(X, g, gp, true);
  pose(X, gp, "downS", -d);
  await wait(X, 900);
  pose(X, gp, "tall", -d);
  await wait(X, 2200);
}
async function streetGift(X, w, off, fast) {
  const { S, P } = X, gp = person(X, "gp", "grandfather", { speed: 55 }), g = person(X, "girl", "girl", { speed: fast });
  g.el.style.opacity = "0";
  await walkIn(X, gp, w + off, Math.round(w * 0.55), { speed: 70 });
  pose(X, gp, "stand", -1);
  if (!P.wet) hold(X, g, "mule", S.muleS, 8, 11);
  g.carry = g.F[P.storm ? "clutch1" : P.wet ? "hug1" : "carry1"];
  g.still = null;
  await walkIn(X, g, -off, gp.x - 60, { speed: fast });
  await streetPin(X, g, gp, 1, (a, d) => { a.carry = null; a.still = a.F.stand; pose(X, a, P.wet ? "inside" : "cup", d); });
  await pair(X, g, gp, g.x, w + off); // he goes first, she at his hand
}

// ---- the sequence
async function juevesDeCorpus(run, ctx) {
  if (!(await run.settle(800))) return;
  const S = sprites(), st = run.jc || (run.jc = { n: {}, half: 0 }), P = planOf(ctx);
  const D = diaryOf(run, "jcMulas", { n: {} });
  const n = D.n[P.cell] || 0, scene = nthScene(ctx, n);
  D.n[P.cell] = n + 1;
  if (scene === "shelf-night") return shelfNight(run, ctx, P);
  if (!D.st.gone) diaryMark(D, "gone", []);
  if (P.cell === "afternoon" && !D.st.pm) { diaryMark(D, "gone", [...AFTERNOON_GONE]); diaryMark(D, "pm"); }
  if (P.cell === "morning" && n === 0) diaryMark(D, "gone", []);
  const wide = roomy(run, 240), mid = wide.length ? wide : roomy(run, 170);
  if (!mid.length) {
    return castPass(run, { legs: null, speed: 45 }, async (C) => {
      await street({ run, ctx, P, S, C, L: null, D, n, st, y: innerHeight - 2, card: { l: 0, r: innerWidth } }, scene);
      return true;
    });
  }
  if (!st.el || !mid.some((c) => c.el === st.el)) st.el = mid[0].el;
  const card = mid.find((c) => c.el === st.el), narrow = card.width < 240, L0 = layoutOf(narrow);
  const full = Object.keys(slotsOf(narrow)).map(Number).filter((k) => !D.st.gone.includes(k));
  const setting = scene === "set-up" && !st.ready, done = scene === "pack" && st.packed;
  if (scene === "pack" && !(st.stall && !st.stall.dead)) st.half = null; // at dusk nothing more is begun
  else if (scene !== "pack" && st.half == null) st.half = 0;
  if (!st.size) st.size = nextSize(D.st.gone, narrow, n === 0 && P.cell === "morning" || setting);
  const seat0 = setting ? null : { wear: P.wear, pose: st.half == null ? "sit" : P.cold ? "gloveA" : "plaitA", half: st.half, size: st.size };
  const data = {
    narrow, width: card.width, wear: P.wear, have: setting || done ? [] : full, cloth: setting ? 0 : 2, roof: P.roof, wet: P.wet, fog: P.fog,
    basket: setting ? 0 : done ? 2 : 1, ledge: done, shift: st.shift ?? null, by: st.shift != null ? 6 : 0, fallen: null, wrong: null, work: null, size: st.size, counter: null, coin: false,
    sheet: !P.storm || setting || done ? null : st.sheet ?? (scene === "stall" ? null : 2), seat: seat0, live: false,
  };
  const others = mid.filter((c) => c.el !== card.el);
  const gcard = others[0] || card, alone = scene === "gift" && gcard === card;
  if (alone && st.stall && !st.stall.dead) { DECOR.retire(st.stall); st.stall = null; }
  if (scene !== "gift" && st.step && !st.step.dead && gcard === card) { DECOR.retire(st.step); st.step = null; }
  const d = alone ? null : stallFor(run, data);
  const step = scene === "gift" ? stepFor(run, gcard) : null;
  const spot = d ? stallSpot(d) : null;
  if ((d && !spot) || (scene === "gift" && !step)) return run.sleep(1500);
  const y = spot ? spot.ground : step.ground, L = cardLeg(card, -1, 12), fresh = d && st.fresh;
  st.fresh = false;
  const X = { run, ctx, P, S, L, D, d, st, card, gcard, step, spot, narrow, L0, y };
  let h = null;
  // her place in the picture is the decoration's again (at the scene's end, and at once when it is halted)
  const rest = () => {
    if (!d || d.dead || !h) return;
    if (st.half > 3) st.half = 0;
    const q = h.seated ? { wear: P.wear, pose: st.half == null ? "sit" : P.cold ? "gloveA" : "plaitA", half: st.half, size: st.size } : null;
    for (const a of [h, X.front]) if (a && a.el.isConnected) { a.el.sfOut = true; a.el.remove(); }
    Object.assign(d.data, { live: false, work: null, counter: null, coin: false, seat: q });
    DECOR.redraw(d);
  };
  await castPass(run, { legs: [L], speed: 45, cycle: 520, halt: () => safely(rest) }, async (C) => {
    X.C = C;
    let fog = null;
    if (P.fog && d && fresh) { // the stall comes out of it once
      fog = C.actor(S.fog, "fog");
      C.place(fog, spot.x(narrow ? 30 : 48), y, 1);
      fog.el.style.opacity = "0";
      C.move(fog.el, [{ opacity: 0 }, { opacity: 0.85, offset: 0.12 }, { opacity: 0 }], 5200);
    }
    if (d) {
      if (fresh) await wait(X, P.fog ? 3600 : 600); // the stall comes as one picture, she in it
      h = person(X, "holder", HOLDER.name);
      h.seated = !setting;
      X.front = C.actor(S[narrow ? "stallN" : "stall"], "stall-front");
      C.place(X.front, spot.x(-3) + X.front.w / 2, y, 1);
      if (fog) fog.el.before(h.el, X.front.el); // the fog lies over them too
      if (setting) { before(X, h); h.el.style.opacity = "0"; } else seat(X, h);
      setStall(X, { live: true, seat: null });
    }
    if (P.wet && d) for (let i = 0; i < 90; i++) run.later(i * 600, () => { if (!C.halted && !C.done && !d.dead) C.toss(S.drip, 0, { x: spot.x(-3), y: y - 2 * L0.roof + 22 }, { x: spot.x(-3), y }, 0, 500, { attrs: 'data-jc="drip"' }); });
    if (scene === "stall") await stallScene(X, h, P.cell === "morning" && n === 0);
    else if (scene === "plait") await plaitScene(X, h);
    else if (scene === "set-up") await (setting ? setUp : setRight)(X, h);
    else if (scene === "pack") await (done ? packed : packUp)(X, h);
    else if (scene === "lapel") await lapel(X, h);
    else {
      let going = true;
      const plaiting = h && (async () => { while (going) await plaitA(X, h, 840); })();
      await Promise.all([gift(X).finally(() => { going = false; }), plaiting]);
    }
    if (h) h.seated = true;
    rest(); // everybody else has walked off; she and the stall stay
    return true;
  });
}

defineSeason({
  id: "jueves-de-corpus-mx",
  name: "Jueves de Corpus (Día de las Mulas)",
  since: "0.3.7",
  aka: ["Día de las Mulas", "Día de las Mulitas"],
  cultures: ["mexico"],
  date: DATE.westernEaster(60),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: juevesDeCorpus,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the stallholder", select: '[data-sf-actor="stallholder"]' },
    decor: { name: "the stall of mules", id: STALL_SPEC.id, min: 1 },
  },
  internals: { ART, JC_POSES, JCF, SLOTS, STALL, JC_TURNS, sceneOf, nthScene, planOf, takeable, sizeFor, plaitSlot, nextSize, AFTERNOON_GONE, STRANDS, MULE_DOWN, MULE_L, MULE_M, MULE_S, LAPEL_U, LAPEL_V, TRAY_AT, sprites },
});
