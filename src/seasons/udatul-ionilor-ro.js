// udatul-ionilor-ro: Udatul Ionilor, Saint John's day, 7 January, at Tălmăcel in Sibiu county (the day only: horses, oxen and a float are dressed in the morning, a procession with flags goes to the stream, two lads set everyone called Ion or Ioana in it with their boots, and a dance follows)
//
// Boots only: the water never rises above an ankle, nobody is ducked or falls,
// every Ion is in on it. No priest, no mayor, no church, no drink, no straw
// couple. The flag is the Romanian one, small, upright, never dipped or
// tinted. The two who lift and the Ion are one picture, so that the hands
// really hold. No umbrellas: hoods, caps and collars. Without a card wide
// enough the walk along the bottom of the screen plays.

// ---- art
const UI_PAL = {
  ...PAL,
  s: "#f1bd94", k: "#2a1f1c", m: "#a4564a", h: "#4a2f20", a: "#7a4a30", // skin, dark, mouth, hair
  W: "#f7f4ec", w: "#d6d0c2", e: "#3a2c40", // white cloth, its shade, embroidery
  S: "#b98a55", f: "#eee2c4", // sheepskin and its fleece
  L: "#2b272b", l: "#514a50", // lambskin
  r: "#c8312c", y: "#f2c230", u: "#1f4fa8", g: "#3f8a4a", // beads, flag
  Y: "#d8a534", x: "#9a6a38", X: "#6b4526", // bells, wood
  z: "#5e4334", Z: "#55403a", q: "#17202c", // boots, wet boots
  I: "#8a5a34", i: "#6a4226", G: "#4d7a50", J: "#375a3a", P: "#7d4a72", Q: "#5c3554", // the Ions' coats
  c: "#b0533c", C: "#3f6f86", T: "#2f8078", // caps
  V: "#33303f", d: "#3e3a4e", D: "#2c2938", R: "#b03a34", // girls' vest, skirt, sash
  B: "#87502c", b: "#62381f", H: "#a7a9ae", j: "#7b7e86", // brown and grey horse
  O: "#d9d6cd", o: PAL.o, E: "#a7a49c", // oxen
  F: "#2f6b3c", v: "#1f4a2b", // fir
  N: "#c4ced8", n: "#8795a6", M: "#f4f9ff", // tinsel, ice and snow edge
  1: "#2f5f86", 2: "#4d86ad", 3: "#a9d3ee", 4: "#ffffff", // water
  t: "#d0662e", p: "#f6ead2", // fox
};
const uiStamp = (g, src, dx, dy) => src.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") px(g, x + dx, y + dy, ch); }));
// an outline round one figure, so that two that meet stay two
const uiRing = (rows) => rows.map((r, y) => [...r].map((ch, x) => {
  if (ch !== ".") return ch;
  const on = (j, i) => rows[j] && rows[j][i] && rows[j][i] !== "." && rows[j][i] !== "o";
  return on(y - 1, x) || on(y + 1, x) || on(y, x - 1) || on(y, x + 1) ? "o" : ".";
}).join(""));
const uiFlip = (rows) => rows.map((r) => [...r].reverse().join(""));

const FW = 26, FH = 32, CX = 13;
const WHO = {
  lad: { lamb: 1, vest: 1, sleeve: "W", leg: "W", bells: 1 },
  girl: { girl: 1, sleeve: "W", leg: "d" },
  boy: { kid: 1, coat: "c", shade: "X", sleeve: "c", leg: "d", cap: "C" },
  lass: { kid: 1, coat: "C", shade: "u", sleeve: "C", leg: "D", cap: "r", hair: 1 },
  stout: { coat: "I", shade: "i", sleeve: "I", leg: "d", cap: "c", tall: 1, wide: 1, ion: 1 },
  young: { coat: "G", shade: "J", sleeve: "G", leg: "V", cap: "C", tall: 1, ion: 1 },
  ioana: { coat: "P", shade: "Q", sleeve: "P", leg: "D", cap: "T", tall: 1, woman: 1, ion: 1 },
};
const IONS = ["stout", "young", "ioana"];

function uiArm(g, sh, hand, sleeve, cuff, elbow) {
  const el = elbow || [Math.round((sh[0] + hand[0]) / 2), Math.round((sh[1] + hand[1]) / 2) + 1];
  const edge = sleeve === "W" ? "w" : sleeve;
  line(g, sh[0], sh[1] + 1, el[0], el[1] + 1, edge);
  line(g, el[0], el[1] + 1, hand[0], hand[1] + 1, edge);
  line(g, sh[0], sh[1], el[0], el[1], sleeve);
  line(g, el[0], el[1], hand[0], hand[1], sleeve);
  if (cuff) { px(g, hand[0], hand[1], "e"); px(g, hand[0], hand[1] + 1, "e"); }
  const dx = hand[0] >= sh[0] ? 1 : -1;
  for (const i of [cuff ? dx : 0, cuff ? dx * 2 : dx]) { px(g, hand[0] + i, hand[1], "s"); px(g, hand[0] + i, hand[1] + 1, "s"); }
}
// One figure facing right, the ground row FH - 1. P: legs, lean (the upper
// body's shift), near / far (the hands), nearE / farE (elbows), eyes, mouth,
// item, bare (no cap), dy. v: rain, snow, hot, wet (boots).
function uiFig(who, P = {}, v = {}) {
  const o = WHO[who], g = grid(FW, FH), [D, H, V] = pen(g), kid = !!o.kid, floor = FH - 1, dy = P.dy || 0, lean = P.lean || 0;
  const top = (kid ? 21 : 14) + dy, hip = (kid ? 26 : 22) + dy, hx = CX + lean, hy = top - 7;
  const boot = v.wet ? "q" : "z", tall = o.tall || o.girl || o.lamb;
  // legs and boots
  const legs = { stand: [[-2, 0, 0], [2, 0, 0]], a: [[-4, 0, 0], [4, 0, 0]], b: [[0, 1, 0], [1, 0, 0]], tuck: [[-1, 4, 2], [4, 3, 2]], brace: [[-5, 0, 0], [-1, 0, 0]], stampL: [[-3, 3, 1], [2, 0, 0]], stampR: [[-2, 0, 0], [4, 3, 1]], tip: [[-2, 1, 0], [2, 1, 0]] }[P.legs || "stand"];
  legs.forEach(([dx, up, knee], i) => {
    const x0 = CX - 2 + i * 3 + Math.round(lean / 2), x1 = CX - 1 + dx + (i ? 0 : -1) + 1, foot = floor - up;
    const ch = o.leg;
    if (knee) { const kx = x0 + 3, ky = hip + 1; for (const s of [0, 1]) { line(g, x0 + s, hip, kx + s, ky, ch); line(g, kx + s, ky, x1 + s, foot - 2, ch); } }
    else for (const s of [0, 1]) line(g, x0 + s, hip, x1 + s, foot - 1, ch);
    const bh = tall ? (kid ? 2 : o.lamb ? 4 : 5) : 2;
    for (let y = foot - bh + 1; y <= foot; y++) H(x1, x1 + 1, y, boot);
    H(x1, x1 + 2, foot, boot);
    if (v.wet) D(x1, foot - 2, "Z");
    if (o.bells) { H(x1 - 1, x1 + 2, foot - 5, "X"); D(x1 - 1, foot - 4, "Y"); D(x1 + 1, foot - 4, "Y"); }
  });
  const wide = o.wide ? 4 : kid ? 2 : 3;
  const xAt = (y) => CX + Math.round(lean * Math.min(1, Math.max(0, (hip - y) / (hip - top))));
  if (o.girl) {
    // a plain dark skirt over a white underskirt
    for (let y = hip; y <= floor - 4; y++) { const w = 3 + Math.floor((y - hip) / 2); H(CX - w, CX + w, y, "d"); D(CX - 1, y, "D"); }
    H(CX - 6, CX + 6, floor - 3, "W");
  }
  if (o.woman) for (let y = hip; y <= hip + 4; y++) H(CX - 4, CX + 4, y, y === hip + 4 ? o.shade : o.coat);
  if (P.hem) { for (let y = hip + 3; y <= hip + 4; y++) H(CX - 4, CX + 6, y, "."); H(CX - 4, CX + 6, hip + 2, o.shade || "d"); line(g, CX - 4, hip, CX - 8, hip + 1, o.coat); line(g, CX - 4, hip + 1, CX - 7, hip + 2, o.coat); }
  // body
  for (let y = top; y <= hip; y++) {
    const x = xAt(y);
    if (o.lamb) {
      H(x - 3, x + 3, y, "W");
      if (y > top) { const open = v.hot ? 3 : 2; H(x - 4, x - open, y, "S"); H(x + open, x + 4, y, "S"); D(x - open, y, "f"); D(x + open, y, "f"); }
    } else if (o.girl) {
      H(x - 3, x + 3, y, "W");
      if (y > top + 1) { H(x - 3, x - 1, y, "V"); H(x + 1, x + 3, y, "V"); }
      if (y === hip) H(x - 3, x + 3, y, "R");
    } else {
      H(x - wide, x + wide, y, o.coat); D(x - wide, y, o.shade);
      if (v.hot && y > top) { D(x + 1, y, "W"); D(x + 2, y, "w"); }
    }
  }
  if (o.lamb) { H(xAt(top) - 2, xAt(top) + 2, top, "e"); H(xAt(top) - 2, xAt(top) + 2, hip, "X"); }
  if (o.girl) {
    H(hx - 2, hx + 2, top, "e");
    // the plain shawl of the cold
    if (!v.hot) { H(hx - 5, hx - 2, top, "c"); H(hx + 2, hx + 5, top, "c"); H(hx - 5, hx - 3, top + 1, "c"); H(hx + 3, hx + 5, top + 1, "c"); D(hx - 4, top + 2, "c"); D(hx + 4, top + 2, "c"); }
  }
  // head: a flat face, two eyes, a small mouth
  const hw = kid ? 2 : 3;
  for (let y = hy; y <= hy + 5; y++) H(hx - hw, hx + hw, y, "s");
  H(hx - hw + 1, hx + hw - 1, hy + 6, "s");
  H(hx - hw, hx + hw, hy, "h"); V(hx - hw, hy, hy + 3, "h"); D(hx - hw + 1, hy + 1, "h");
  const ey = hy + 3 + (P.eyes === "up" ? -1 : P.eyes === "down" ? 1 : 0), ex = P.eyes === "side" ? -1 : P.eyes === "back" ? 1 : 0;
  if (P.eyes === "shut") { H(hx - 1, hx, ey, "a"); H(hx + 2, hx + 2, ey, "a"); }
  else { D(hx + ex, ey, "k"); D(hx + 2 + ex, ey, "k"); }
  // a mouth is two pixels, with the jaw's row clear below it
  if (P.mouth === "o") D(hx + 1, hy + 5, "k");
  else if (P.mouth === "laugh") H(hx, hx + 1, hy + 5, "k");
  else H(hx, hx + 1, hy + 5, "m");
  if (o.girl || o.woman || o.hair) { V(hx - hw, hy + 1, hy + 8, "h"); V(hx - hw - 1, hy + 2, hy + 7, "h"); }
  // head wear
  const hooded = v.rain && (o.ion || o.kid || o.girl);
  if (hooded) {
    // a child's hood is never red
    const c = who === "boy" ? "g" : o.kid || o.girl ? "C" : o.coat;
    const rim = who === "boy" ? "J" : o.kid || o.girl ? "u" : o.shade || "d";
    // pointed, with a dark edge round the face and a buttoned collar: no one takes it for hair
    D(hx - 1, hy - 4, c); H(hx - 2, hx, hy - 3, c); H(hx - hw, hx + hw, hy - 2, c); H(hx - hw - 1, hx + hw + 1, hy - 1, c); H(hx - hw, hx + hw, hy, rim);
    V(hx - hw - 1, hy, hy + 5, c); V(hx + hw + 1, hy, hy + 5, c); V(hx - hw, hy + 1, hy + 5, rim); V(hx + hw, hy + 1, hy + 5, rim);
    H(hx - hw, hx + hw, hy + 7, rim); D(hx, hy + 8, "d");
  } else if (P.bare) { H(hx - 2, hx + 2, hy - 1, "h"); }
  else if (o.lamb) {
    for (let y = hy - 5; y <= hy - 1; y++) H(hx - 3 + (y === hy - 5 ? 1 : 0), hx + 3 - (y === hy - 5 ? 1 : 0), y, "L");
    for (let x = -2; x <= 2; x += 2) { D(hx + x, hy - 4, "l"); D(hx + x + 1, hy - 2, "l"); }
    for (let x = -3; x <= 3; x++) D(hx + x, hy, ["r", "y", "u", "g"][(x + 3) % 4]);
  } else if (o.girl) {
    H(hx - 2, hx + 2, hy - 1, "h"); D(hx - 2, hy, "r"); D(hx - 3, hy, "r");
  } else {
    H(hx - hw + 1, hx + hw - 1, hy - 3, o.cap); H(hx - hw, hx + hw, hy - 2, o.cap); H(hx - hw, hx + hw, hy - 1, o.cap); H(hx - hw, hx + hw + 1, hy, o.cap);
  }
  if (v.rain && o.lamb) { V(hx - 4, top - 2, top, "f"); V(hx + 4, top - 2, top, "f"); }
  if (v.snow) { H(xAt(top) - wide - 1, xAt(top) - wide + 1, top - 1, "M"); H(xAt(top) + wide - 1, xAt(top) + wide + 1, top - 1, "M"); D(xAt(top) - wide - 1, top, "n"); D(xAt(top) + wide + 1, top, "n"); }
  // arms and what they hold
  const ay = top + 1, sx = xAt(ay), cuff = !!(o.lamb || o.girl);
  const near = P.near ? [P.near[0], P.near[1] + dy] : [CX + (kid ? 3 : 5), ay + (kid ? 3 : 6)];
  const far = P.far ? [P.far[0], P.far[1] + dy] : [CX - (kid ? 4 : 6), ay + (kid ? 3 : 6)];
  uiArm(g, [sx - (kid ? 2 : 3), ay], far, o.sleeve, cuff, P.farE);
  const it = P.item, [nx, ny] = near;
  uiArm(g, [sx + (kid ? 1 : 2), ay], near, o.sleeve, cuff, P.nearE);
  const striped = (x, y, w, h) => { for (let j = 0; j < h; j++) H(x, x + w - 1, y + j, ["r", "W", "L"][j % 3]); };
  if (it === "cloth") striped(nx - 1, ny, 9, 8);
  if (it === "towel") { for (let j = 0; j < 7; j++) H(nx, nx + 4, ny - 1 + j, j === 5 ? "u" : "W"); V(nx + 4, ny - 1, ny + 5, "n"); H(nx, nx + 4, ny + 6, "n"); }
  // wiping: the cloth over cheek and mouth, under the cap, one side then lower
  if (it === "brow" || it === "brow2") { const t = it === "brow2" ? 1 : 0, x0 = hx + 1 - t * 2; H(x0, hx + 5 - t * 2, hy + 3, "W"); H(x0, hx + 5 - t * 2, hy + 4, "W"); H(x0, hx + 5 - t * 2, hy + 5, "n"); H(nx, nx + 1, ny, "s"); H(nx, nx + 1, ny + 1, "s"); }
  if (it === "capbrow" || it === "capbrow2") { const t = it === "capbrow2" ? 1 : 0, x0 = hx + 1 - t * 2; for (let j = 3; j <= 5; j++) H(x0, hx + 5 - t * 2, hy + j, o.cap); H(nx, nx + 1, ny, "s"); H(nx, nx + 1, ny + 1, "s"); }
  if (it === "cap") { H(nx, nx + 4, ny - 1, o.cap); H(nx - 1, nx + 5, ny, o.cap); }
  if (it === "sock" || it === "sockTwist") {
    const [fx, fy] = far, t = it === "sockTwist" ? 1 : 0;
    for (let x = fx; x <= nx; x++) { D(x, fy - 1 + ((x + t) % 3 === 0 ? 1 : 0), "W"); D(x, fy, (x + t) % 3 ? "W" : "n"); D(x, fy + 1, (x + t + 1) % 3 ? "n" : "W"); }
    // the leg of the sock hangs from the near hand and bends to the foot
    for (let y = ny + 2; y <= ny + 6; y++) H(nx, nx + 2, y, y < ny + 4 ? "r" : "W");
    H(nx, nx + 5, ny + 7, "W"); H(nx, nx + 5, ny + 8, "W"); H(nx + 4, nx + 5, ny + 7, "r"); H(nx + 4, nx + 5, ny + 8, "r");
    D(CX - 1, fy + 3 + t * 2, "3"); D(CX - 1, fy + 4 + t * 2, "2");
    H(fx, fx + 1, fy, "s"); H(fx, fx + 1, fy + 1, "s"); H(nx, nx + 1, ny, "s"); H(nx, nx + 1, ny + 1, "s");
  }
  if (it === "tinsel" || it === "tinsel2") { for (let i = 0; i < 9; i++) D(nx + 1 + i % 3, ny - (it === "tinsel" ? 1 : 3) + i, i % 2 ? "N" : "M"); line(g, nx, ny + 7, nx + 3, ny + 8, "n"); H(nx, nx + 1, ny, "s"); }
  if (it === "beads") { for (let i = 0; i < 7; i++) D(nx + 1 + (i > 3 ? 1 : 0), ny - 1 + i, ["r", "y", "u", "g"][i % 4]); }
  // the halter's rope, from his hand back to the horse's mouth
  if (it === "rope") { const [fx, fy] = far; line(g, fx - 1, fy, 0, 13, "x"); line(g, fx - 1, fy + 1, 0, 14, "X"); }
  return out(g);
}
// one clear pixel all round and the outline, drawn here so that the water over
// the boots can be laid on top without an outline of its own (a box)
const uiEdge = (rows) => uiRing([".".repeat(rows[0].length + 2), ...rows.map((r) => `.${r}.`), ".".repeat(rows[0].length + 2)]);
// the water over the boots: the ankle and the sole under it, ragged at the ends
const uiWater = (rows, x0, x1, k = 0) => rows.map((r, y) => {
  const j = y - (rows.length - 4);
  if (j < 0) return r;
  return [...r].map((c, x) => (x < x0 + (j ? 0 : 2) || x > x1 - (j ? 0 : 2) ? c : j === 0 ? ((x + k * 2) % 5 < 2 ? "3" : "2") : (x + j + k) % 6 ? "1" : "2")).join("");
});

// ---- the two lads and the Ion, one picture (the hands really hold). The
// picture is never mirrored: she stays on the same side of her lad both ways.
const GW = 96, GH = 38, GX = 48;
const FRAMES = ["hold", "walkA", "walkB", "lean", "mid", "lift", "in", "stampL", "stampR", "set", "hopL", "hopR", "strollA", "strollB", "shake", "wave", "wave2", "pairA", "pairB", "backA", "backB", "edge", "sw1", "sw2", "wadeA", "wadeB", "outA", "outB"];
// the first step into the water and the last out of it: as the walk, her boots under
const WADE = { wadeA: "walkA", wadeB: "walkB", outA: "backA", outB: "backB" };
// where the Ion is from the middle, and the lad on the right (art px)
const SHIFT = { edge: [15, 30], sw1: [10, 25], sw2: [5, 20] };
function uiGroup(ion, name, v = {}) {
  const frame = WADE[name] || name;
  const g = grid(GW, GH), lift = { mid: 3, lift: 6, sw1: 3, sw2: 5 }[frame] || 0;
  const woman = ion === "ioana", back = /^back/.test(frame), pair = back || /^pair/.test(frame);
  const water = ["in", "stampL", "stampR", "wave", "wave2"].includes(frame), wave = { wave: 10, wave2: 12 }[frame];
  const legsL = { walkA: "a", walkB: "b", strollA: "a", strollB: "b", pairA: "a", pairB: "b", backA: "a", backB: "b" }[frame] || "stand";
  const dry = { ...v, wet: 0 }; // only the Ion stands in the stream
  const ionP = {
    hold: { mouth: "laugh" }, walkA: { lean: 2, legs: "brace", mouth: "laugh" }, walkB: { lean: 2, legs: "b", mouth: "laugh" },
    lean: { lean: 4, legs: "brace", mouth: "laugh", eyes: "shut" }, mid: { legs: "tuck", mouth: "o" }, lift: { legs: "tuck", mouth: "laugh" },
    in: { mouth: "o" }, stampL: { legs: "stampL", mouth: "laugh" }, stampR: { legs: "stampR", mouth: "laugh" }, set: { mouth: "laugh" },
    wave: { mouth: "laugh" }, wave2: { mouth: "laugh" }, hopL: { legs: "stampL", mouth: "o" }, hopR: { legs: "stampR", mouth: "o" }, strollA: { legs: "a" }, strollB: { legs: "b" }, shake: { legs: "stampR", mouth: "laugh" },
    pairA: { lean: 2, legs: "brace", mouth: "laugh" }, pairB: { lean: 2, legs: "b", mouth: "laugh" }, backA: { legs: "a", mouth: "laugh" }, backB: { legs: "b", mouth: "laugh" },
    edge: { mouth: "laugh" }, sw1: { legs: "tuck", mouth: "o" }, sw2: { legs: "tuck", mouth: "o" },
  }[frame];
  // she is walked in on one lad's arm, her skirt held up a hand's width
  if (woman) {
    const lifting = water || /^(walk|back)/.test(frame);
    const legs = { walkA: "a", walkB: "b", backA: "a", backB: "b", pairA: "a", pairB: "b", strollA: "a", strollB: "b", stampL: "stampL", stampR: "stampR", hopL: "stampL", hopR: "stampR", shake: "stampR" }[frame];
    const ioanaRows = uiFig("ioana", { legs, mouth: "laugh", hem: lifting, near: [CX + 8, 19], far: lifting ? [CX - 7, 22] : undefined }, { ...v, wet: v.wet || water });
    const arm = back ? { far: [CX - 7, 19], farE: [CX - 5, 21] } : { near: [CX + 7, 19], nearE: [CX + 5, 21] };
    const lad = uiFig("lad", { legs: legsL, mouth: "laugh", ...arm, ...(wave ? { far: [CX - 7, wave], farE: [CX - 7, 18] } : {}) }, dry);
    uiStamp(g, uiRing(back ? ioanaRows : uiFlip(ioanaRows)), GX - CX, GH - FH - (lift ? 2 : 0));
    uiStamp(g, uiRing(back ? lad : uiFlip(lad)), GX + 16 - CX + 1, GH - FH);
    const rows = out(g);
    return water || WADE[name] ? uiWater(uiEdge(rows), GX - 8, GX + 8, frame === "in" ? 0 : 1) : uiEdge(rows);
  }
  const hy = 17 - lift, [at, right] = SHIFT[frame] || [0, 15], swing = !!SHIFT[frame];
  const ionRows = uiFig(ion, { ...ionP, near: [CX + 7, 18], far: [CX - 7, 18] }, { ...v, wet: v.wet || water });
  uiStamp(g, uiRing(back ? ionRows : uiFlip(ionRows)), GX + at - CX, GH - FH - lift);
  const ladAt = (cx, mirrored, ready) => {
    const reach = 12; // from the lad's middle to the Ion's armpit
    const p = ready ? { mouth: "laugh", near: [CX + 8, 18] }
      : mirrored && wave ? { mouth: "laugh", near: [CX + 8, wave], nearE: [CX + 7, 18] }
        : back ? { legs: legsL, mouth: "laugh", far: [CX - 10, 18] }
          : { legs: legsL, mouth: "laugh", near: [CX + reach - 1, hy], nearE: lift ? [CX + 5, hy + 3] : [CX + 4, hy + 2], far: lift ? [CX + reach - 2, hy + 2] : undefined, farE: lift ? [CX, hy + 5] : undefined };
    const rows = uiFig("lad", p, dry);
    uiStamp(g, uiRing(mirrored ? uiFlip(rows) : rows), cx - CX + (mirrored ? 1 : 0), GH - FH);
  };
  if (!pair) ladAt(GX - 15, false, swing);
  ladAt(GX + right, !back, false);
  const rows = out(g);
  return water ? uiWater(uiEdge(rows), GX - 8, GX + 8, frame === "in" ? 0 : 1) : uiEdge(rows);
}

// ---- the poses of the single figures
const POSES = {
  stand: {}, wa: { legs: "a" }, wb: { legs: "b" }, laugh: { mouth: "laugh" }, o: { mouth: "o" }, side: { eyes: "side" },
  swa: { legs: "a", eyes: "side" }, swb: { legs: "b" }, sea: { legs: "a", eyes: "back" }, seb: { legs: "b", eyes: "back" },
  up: { eyes: "up" }, down: { eyes: "down" }, shrug: { near: [22, 14], nearE: [19, 19], far: [3, 14], farE: [7, 19], mouth: "laugh" },
  heel: { legs: "stampR", eyes: "down", lean: 1 },
  throwUp: { far: [3, 14], farE: [7, 19], mouth: "o" }, // the outer hand only: the other would lie on his face
  fold: { near: [10, 19], nearE: [18, 19], far: [16, 20], farE: [7, 20] },
  wave: { near: [22, 12], nearE: [20, 18], mouth: "laugh" }, wave2: { near: [20, 11], nearE: [20, 18], mouth: "laugh" },
  wet: { mouth: "o" }, wetL: { legs: "stampL", mouth: "laugh" }, wetR: { legs: "stampR", mouth: "laugh" },
  shake: { near: [20, 16], nearE: [17, 20], mouth: "laugh" }, shake2: { near: [20, 20], nearE: [17, 22], mouth: "laugh" },
  reach: { near: [19, 19], mouth: "laugh" }, take: { near: [19, 19], item: "towel", mouth: "laugh" },
  brow: { near: [18, 11], nearE: [21, 17], item: "brow", eyes: "shut" }, capbrow: { near: [18, 11], nearE: [21, 17], item: "capbrow", bare: true, eyes: "shut" },
  brow2: { near: [16, 12], nearE: [21, 18], item: "brow2", eyes: "shut" }, capbrow2: { near: [16, 12], nearE: [21, 18], item: "capbrow2", bare: true, eyes: "shut" },
  ready: { near: [21, 18], mouth: "laugh" }, wetA: { legs: "a" }, wetB: { legs: "b" }, capdown: { near: [19, 19], item: "cap", bare: true },
  give: { near: [19, 23], item: "towel", mouth: "laugh" }, kreach: { near: [19, 23] },
  cloth: { near: [17, 17], far: [16, 20], farE: [11, 20], item: "cloth" }, cloth2: { near: [20, 16], far: [18, 19], item: "cloth" },
  smooth: { near: [21, 19], eyes: "down" }, smooth2: { near: [19, 22], eyes: "down", lean: 1 },
  tinsel: { near: [19, 15], item: "tinsel" }, tinsel2: { near: [20, 18], item: "tinsel2" },
  beads: { legs: "tip", near: [19, 13], nearE: [19, 20], item: "beads", eyes: "up", dy: -1 }, beadsLow: { near: [20, 20], item: "beads" }, beadsDone: { near: [20, 19], mouth: "laugh" },
  sock: { near: [19, 19], far: [9, 19], item: "sock", eyes: "down" }, sockTwist: { near: [19, 20], far: [9, 18], item: "sockTwist", mouth: "laugh" },
  danceA: { near: [22, 16], nearE: [19, 19], far: [4, 16], farE: [7, 19], legs: "a", mouth: "laugh" }, danceB: { near: [22, 16], nearE: [19, 19], far: [4, 16], farE: [7, 19], legs: "b", mouth: "laugh" }, dance: { near: [22, 16], nearE: [19, 19], far: [4, 16], farE: [7, 19] },
  leftA: { near: [22, 16], nearE: [19, 19], far: [9, 20], farE: [5, 19], legs: "a", mouth: "laugh" }, leftB: { near: [22, 16], nearE: [19, 19], far: [9, 20], farE: [5, 19], legs: "b", mouth: "laugh" }, left: { near: [22, 16], nearE: [19, 19], far: [9, 20], farE: [5, 19] },
  rightA: { far: [4, 16], farE: [7, 19], near: [17, 20], nearE: [20, 19], legs: "a", mouth: "laugh" }, rightB: { far: [4, 16], farE: [7, 19], near: [17, 20], nearE: [20, 19], legs: "b", mouth: "laugh" }, right: { far: [4, 16], farE: [7, 19], near: [17, 20], nearE: [20, 19] },
  lead: { item: "rope", far: [4, 20], farE: [6, 22] }, leadA: { item: "rope", far: [4, 20], farE: [6, 22], legs: "a" }, leadB: { item: "rope", far: [4, 20], farE: [6, 22], legs: "b" },
};
const NAMES = Object.keys(POSES);
const F = Object.fromEntries(NAMES.map((n, i) => [n, i]));
const G = Object.fromEntries(FRAMES.map((n, i) => [n, i]));
const VIEWS = { plain: {}, rain: { rain: 1 }, snow: { snow: 1 }, hot: { hot: 1 } };
const uiPose = (who, n, v) => {
  const rows = uiFig(who, POSES[n], { ...v, wet: v.wet || /^wet/.test(n) });
  return /^wet/.test(n) ? uiWater(uiEdge(rows), 5, 22, n === "wet" ? 0 : 1) : uiEdge(rows);
};
// one sheet a look, painted on first use: figures, and (…W) with wet boots
const uiSheet = (make, ring = true) => { let f = null; return { get frames() { return f || (f = make()); }, pal: UI_PAL, ring }; };
const SHEETS = {}, GROUPS = {};
for (const [k, v] of Object.entries(VIEWS)) {
  const defs = {}, groups = {};
  for (const who of Object.keys(WHO)) {
    defs[who] = uiSheet(() => NAMES.map((n) => uiPose(who, n, v)), false);
    if (WHO[who].ion) defs[`${who}W`] = uiSheet(() => NAMES.map((n) => uiPose(who, n, { ...v, wet: 1 })), false);
  }
  for (const ion of IONS) { groups[ion] = uiSheet(() => FRAMES.map((n) => uiGroup(ion, n, v)), false); groups[`${ion}W`] = uiSheet(() => FRAMES.map((n) => uiGroup(ion, n, { ...v, wet: 1 })), false); }
  SHEETS[k] = lazyArt(defs);
  GROUPS[k] = lazyArt(groups);
}

// ---- horses, riders, oxen, float, fox
const HW = 36, HH = 46;
// A horse facing right. o: coat, step, cloth (0 bare, 1 one cloth, 2 both),
// tinsel, snow, wet, wind, head (dy).
function uiHorse(o = {}) {
  const g = grid(HW, HH), [D, H, V] = pen(g), X = o.coat === "grey" ? "H" : "B", Xs = o.coat === "grey" ? "j" : "b";
  const blob = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) H(x0 + (y === y0 || y === y1 ? 1 : 0), x1 - (y === y0 || y === y1 ? 1 : 0), y, ch); };
  const legs = o.step ? [[8, -2], [12, 1], [21, -1], [25, 2]] : [[8, 0], [11, 0], [22, 0], [25, 0]];
  legs.forEach(([x, dx], i) => { const ch = i % 2 ? X : Xs; for (const s of [0, 1]) line(g, x + s, 34, x + dx + s, HH - 2, ch); H(x + dx, x + dx + 2, HH - 1, "k"); });
  blob(6, 27, 27, 36, X); H(9, 24, 36, Xs);
  // tail, to the back
  for (let i = 0; i < 12; i++) H(o.wind && o.dir < 0 ? 4 : 4 - (i > 3 ? 1 : 0), 6, 28 + i, "k");
  const hd = o.head || 0;
  for (let i = 0; i < 9; i++) H(23 + Math.round(i * 0.4), 28 + Math.round(i * 0.5), 30 - i + Math.round(hd * i / 8), X);
  blob(26, 18 + hd, 33, 24 + hd, X); blob(30, 22 + hd, 35, 26 + hd, X);
  V(27, 15 + hd, 18 + hd, Xs); V(30, 16 + hd, 18 + hd, X); D(30, 21 + hd, "k"); D(34, 25 + hd, Xs);
  line(g, 23, 27, 27, 18 + hd, "k"); line(g, 24, 27, 28, 19 + hd, "k");
  line(g, 29, 20 + hd, 34, 24 + hd, "X"); // the bridle
  const cloth = (x0, x1) => { for (let y = 27; y <= 37; y++) H(x0, x1, y, ["r", "r", "L", "W"][(y - 27) % 4]); for (let x = x0; x <= x1; x += 2) D(x, 38, o.wet ? "L" : "W"); if (o.wet) for (let y = 30; y <= 37; y += 4) H(x0, x1, y, "w"); };
  const drop = o.wet ? 0 : o.wind ? 1 : 0;
  if (o.cloth > 0) cloth(7 - drop, 13 - drop);
  if (o.cloth > 1) cloth(19, 25);
  // one wind for everybody, to the right, as the flags fly: the cloth's front
  // edge on a horse looking right, its rear edge on one looking left
  const fwd = !(o.dir < 0);
  if (o.wind && !o.wet && o.cloth > (fwd ? 1 : 0)) for (let i = 1; i <= 4; i++) { const y = 31 - i + (o.step && i > 2 ? 1 : 0); const x = fwd ? 25 + i : 6 - drop - i; for (let j = 0; j < 6; j++) D(x, y + j, ["r", "r", "L", "W"][j % 4]); D(x, y + 6, "W"); }
  if (o.tinsel) for (const [x, y] of [[28, 19], [30, 21], [31, 23], [33, 25], [27, 21]]) for (let i = 0; i < (o.wet ? 6 : 5); i++) D(x + (o.wind && !o.wet ? (fwd ? i : -i) : 0), y + hd + 1 + (o.wind && !o.wet ? Math.floor(i / 2) : i), i % 2 ? "N" : "M");
  if (o.snow) { H(8, 13, 26, "M"); D(7, 27, "n"); }
  return out(g);
}
// A rider on a horse, his flag upright. The flag flies to the right of the
// pole whichever way the horse looks: blue, yellow, red, from the pole.
function uiRider(o) {
  const g = grid(HW, HH), [D, H, V] = pen(g), dir = o.dir;
  const body = grid(HW, HH);
  uiStamp(body, uiHorse({ ...o, cloth: 2, tinsel: 1 }), 0, 0);
  const lad = uiFig("lad", { near: [20, o.storm ? 18 : 17], nearE: [17, 20], far: o.storm ? [17, 20] : [18, 21], farE: [11, 20], mouth: o.laugh ? "laugh" : undefined }, { rain: o.wet, snow: o.snow, hot: o.hot });
  uiStamp(body, uiRing(lad.slice(0, 23)), 2, 5);
  // his leg down the near side
  for (const s of [0, 1, 2]) line(body, 14 + s, 27, 18 + s, 36, "W");
  for (let y = 37; y <= 40; y++) for (let x = 18; x <= 21; x++) px(body, x, y, "z");
  px(body, 17, 35, "Y"); px(body, 19, 35, "Y"); px(body, 21, 35, "Y");
  // the reins, from the horse's mouth to his other hand
  const rx = o.storm ? 20 : 21, ry = o.storm ? 25 : 26;
  line(body, rx, ry, 33, 24, "k"); line(body, rx, ry + 1, 33, 25, "x");
  const rows = dir < 0 ? uiFlip(out(body)) : out(body);
  uiStamp(g, rows, 0, 0);
  // the pole in his hand
  const hx = dir > 0 ? 23 : HW - 24, hy = o.storm ? 23 : 22;
  V(hx, 2, hy + 4, "X"); D(hx, 1, "Y");
  const fw = 6;
  for (let i = 0; i < fw; i++) { const c = i < 2 ? "u" : i < 4 ? "y" : "r", wob = o.wind ? ((i + o.step) % 4 < 2 ? 0 : 1) : o.wet ? Math.floor(i / 2) : 0; V(hx + 1 + i, 2 + wob, 7 + wob, c); }
  D(hx, hy, "s"); D(hx + 1, hy, "s"); D(hx, hy + 1, "s"); D(hx - 1, hy + 1, "s");
  return out(g);
}
const OW = 40, OH = 28;
// Two pale oxen yoked, facing right. o: step, low (the near one's head down),
// beads, cloth, wind, snow, wet.
function uiOxen(o = {}) {
  const g = grid(OW, OH), [D, H, V] = pen(g);
  const ox = (x, y, X, Xs, low, near) => {
    const r = grid(OW, OH), [d, h, v] = pen(r);
    const legs = o.step ? [[5, -1], [9, 1], [18, -1], [22, 1]] : [[5, 0], [8, 0], [19, 0], [22, 0]];
    for (const [lx, dx] of legs) { for (const s of [0, 1]) line(r, x + lx + s, y + 19, x + lx + dx + s, y + 23, Xs); h(x + lx + dx, x + lx + dx + 1, y + 24, "k"); }
    for (let j = 9; j <= 19; j++) h(x + 3 + (j === 9 || j === 19 ? 2 : 0), x + 24 - (j === 9 ? 1 : 0), y + j, X);
    v(x + 2, y + 11, y + 20, Xs); d(x + 2, y + 21, "k");
    // a lowered head goes a little down and well forward, on a neck
    const hy = y + (low ? 5 : 0), hx = x + (low ? 4 : 0);
    // while the near one bows, the far one's head is behind it: one head, one pair of horns
    const hidden = !near && !!o.low;
    
    const body = low ? out(r).map((row) => [...row]) : null;
    if (low) { for (const row of r) row.fill("."); for (let i = 0; i < 5; i++) line(r, x + 22, y + 10 + i, x + 28, y + 15 + i, X); }
    if (!hidden) {
    for (let j = 8; j <= 15; j++) h(hx + 23, hx + 31 - (j < 10 ? 1 : 0), hy + j, X);
    if (!low) { h(x + 22, x + 25, y + 11, X); h(x + 22, x + 26, y + 13, X); }
    h(hx + 29, hx + 32, hy + 14, Xs); h(hx + 29, hx + 32, hy + 15, Xs); d(hx + 28, hy + 11, "k"); d(hx + 31, hy + 15, "k"); d(hx + 23, hy + 9, Xs);
    // horns
    line(r, hx + 25, hy + 8, hx + 23, hy + 4, "x"); line(r, hx + 28, hy + 8, hx + 31, hy + 4, "x"); d(hx + 31, hy + 3, "x"); d(hx + 23, hy + 3, "x");
    if (o.beads || (!near && o.cloth !== 0)) for (const [bx, by] of [[24, 6], [23, 5], [30, 6], [31, 5], [29, 7], [25, 8], [32, 7], [22, 7]]) d(hx + bx, hy + by, ["r", "y", "u", "g"][(bx + by) % 4]);
    }
    if (o.cloth !== 0) { for (let j = 8; j <= 18; j++) h(x + 10, x + 17, y + j, ["r", "r", "L", "W"][j % 4]); for (let i = 10; i <= 17; i += 2) d(x + i, y + 19, "W"); if (o.wind && !o.wet) for (let i = 1; i <= 4; i++) { const t = 11 - i + (o.step && i > 2 ? 1 : 0); const q = o.dir < 0 ? x + 10 - i : x + 17 + i; for (let j = 0; j < 6; j++) d(q, y + t + j, ["r", "r", "L", "W"][j % 4]); d(q, y + t + 6, "W"); } }
    if (o.snow) h(x + 5, x + 9, y + 8, "M");
    if (body) { uiStamp(body, uiRing(out(r)), 0, 0); uiStamp(g, uiRing(out(body)), 0, 0); }
    else uiStamp(g, uiRing(out(r)), 0, 0);
  };
  ox(5, 0, "E", "j", false, false); // the far one
  // (a lowered head and its horns lie over the yoke)
  const yoke = () => { H(23, 31, 11 + (o.low ? 1 : 0), "X"); H(23, 31, 12 + (o.low ? 1 : 0), "x"); };
  if (o.low) yoke();
  ox(0, 3, "O", "E", !!o.low, true);
  if (!o.low) yoke();
  return out(g);
}
const CW = 48, CH = 34;
// The float: a farm cart with fir along its sides, two striped cloths, beads,
// two girls and two children singing in it.
function uiFloat(o = {}) {
  const g = grid(CW, CH), [D, H, V] = pen(g), v = { rain: o.wet, snow: o.snow, hot: o.hot };
  const fir = (x, top) => { for (let j = 0; j < 18 - top; j++) { const w = Math.min(3, Math.floor(j / 3) + (j % 3 === 2 ? 1 : 0)); H(x - w, x + w, top + j, j % 3 ? "F" : "v"); } if (o.snow) { H(x - 1, x + 1, top + 3, "M"); D(x, top, "M"); } };
  fir(3, 5); fir(45, 5); fir(16, 9); fir(32, 9);
  [["girl", 8, 2], ["lass", 18, -4], ["girl", 29, 2], ["boy", 40, -4]].forEach(([who, x, dy], i) => {
    const sing = (o.sing + i) % 2;
    uiStamp(g, uiRing(uiFig(who, { mouth: sing ? "o" : "laugh", near: [16, 23 + (who === "girl" ? -4 : 0)], far: [9, 23 + (who === "girl" ? -4 : 0)] }, v).slice(0, who === "girl" ? 21 : 29)), x - CX, who === "girl" ? 1 : -7);
  });
  for (let y = 19; y <= 27; y++) H(1, 46, y, y === 19 || y === 27 ? "X" : y % 3 ? "x" : "X");
  for (let x = 1; x <= 46; x += 9) V(x, 17, 27, "X");
  for (const x0 of [19, 1]) { for (let y = 19; y <= 25; y++) H(x0, x0 + (x0 > 1 ? 10 : 5), y, o.wet && y % 3 === 0 ? "w" : ["r", "r", "L", "W"][(y - 19) % 4]); for (let x = x0; x <= x0 + (x0 > 1 ? 10 : 5); x += 2) D(x, 26, "W"); }
  if (o.wind && !o.wet) for (const x0 of [19, 1]) for (let i = 1; i <= 5; i++) { const x = x0 + (x0 > 1 ? 10 : 5) + i, t = 21 - i + (o.sing && i > 2 ? 1 : 0); for (let j = 0; j < 5; j++) D(x, t + j, ["r", "r", "L", "W"][j % 4]); D(x, t + 5, "W"); }
  for (let x = 2; x <= 45; x += 2) D(x, 17 + (x % 8 === 2 || x % 8 === 0 ? 0 : 1), ["r", "y", "u", "g"][(x / 2) % 4 | 0]);
  for (const cx of [12, 37]) {
    for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const r = x * x + y * y; if (r <= 27 && r >= 14) D(cx + x, 28 + y, "X"); }
    if (o.spin) { line(g, cx - 3, 25, cx + 3, 31, "x"); line(g, cx + 3, 25, cx - 3, 31, "x"); } else { H(cx - 3, cx + 3, 28, "x"); V(cx, 25, 31, "x"); }
    D(cx, 28, "k");
  }
  if (o.snow) H(2, 45, 18, "M");
  return out(g);
}
// The fox: 0–1 trot, 2–3 drinking.
function uiFox(f) {
  const g = grid(24, 14), [D, H, V] = pen(g), low = f > 1;
  for (let y = 5; y <= 9; y++) H(6, 16, y, "t");
  for (let i = 0; i < 6; i++) H(1 + Math.floor(i / 2), 4 + Math.floor(i / 2), 3 + i, i < 2 ? "p" : "t");
  const hy = low ? 7 : 1;
  H(15, 18, hy + 3, "t"); for (let y = 2; y <= 5; y++) H(16, 20, hy + y, "t"); H(20, 22, hy + 4, "t"); H(19, 22, hy + 5, "p"); D(23, hy + 4, "k"); D(19, hy + 3, "k");
  D(16, hy + 1, "t"); D(16, hy, "k"); D(19, hy + 1, "t"); D(19, hy, "k");
  const legs = f === 1 ? [[6, -1], [9, 1], [13, -1], [16, 1]] : [[7, 0], [9, 0], [13, 0], [15, 0]];
  for (const [x, dx] of legs) { line(g, x, 10, x + dx, 12, "t"); D(x + dx, 13, "k"); D(x + dx + 1, 13, "k"); }
  return out(g);
}
// ---- things
const STREAM = [0, 1, 2, 3].map((k) => {
  const g = grid(34, 5), [D, H] = pen(g), ice = k > 1, f = k % 2;
  for (let y = 1; y <= 4; y++) for (let x = 6; x <= 27; x++) D(x, y, y === 1 ? ((x + f * 2) % 5 < 2 ? "3" : "2") : (x + y * 2 + f * 3) % 7 ? "1" : "2");
  // the two low banks, sloping to the water
  H(4, 5, 1, "x"); H(2, 6, 2, "x"); H(1, 6, 3, "X"); H(0, 6, 4, "X"); D(3, 1, "g"); D(1, 2, "g");
  H(28, 29, 1, "x"); H(27, 31, 2, "x"); H(27, 32, 3, "X"); H(27, 33, 4, "X"); D(30, 1, "g"); D(32, 2, "g");
  if (ice) { H(6, 9, 1, "M"); H(6, 7, 2, "M"); D(8, 2, "3"); D(11, 1, "4"); H(24, 27, 1, "M"); H(26, 27, 2, "M"); D(25, 2, "3"); D(22, 1, "4"); }
  return out(g);
});
// wet boot soles, left and right: sole, gap, heel
const PRINT = ["nnn.n.....", ".....nnn.n"];
const SNOWBANK = ["..MMMM..", "MMMMMMMM"];
const DROP = [".33.", "3223", "2112", ".22."];
const BEAD = ["33", "22"];
const MARK = uiRing([".......", ".y...y.", "..y.y..", ".......", ".yy.yy.", "......."]);
const SPARK = [".y.", "yYy", ".y."];
const SHARD = ["MM.", ".33"];
// the cart's pole, up to the yoke
const POLE = (() => { const g = grid(23, 9); line(g, 0, 7, 22, 0, "x"); line(g, 0, 8, 22, 1, "X"); return out(g); })();
const NOTE = ["..uu.", "..u.u", "..u..", "uuu..", "uuu.."];
const PUFF = [".nnnn.", "nMMMMn", ".nnnn."];
const CLOUD = ["..nnnnn..", ".nMMMMMn.", "nMMMMMMMn", ".nMMMMMn.", "..nnnnn.."];
const FOGART = (() => { const g = grid(40, 22); for (let y = 0; y < 22; y++) for (let x = 0; x < 40; x++) { const m = Math.min(((x - 14) / 14) ** 2 + ((y - 13) / 8) ** 2, ((x - 27) / 12) ** 2 + ((y - 11) / 9) ** 2); if (m < 0.55 || (m < 1 && (x * 7 + y * 3) % 5 < 3) || (m < 1.35 && (x * 5 + y * 11) % 13 < 2)) px(g, x, y, "N"); } return out(g); })();
const art = (frames, o) => ({ frames, pal: UI_PAL, ...o });
const ART = {
  stream: art(STREAM, { ring: false }), print: art([PRINT], { ring: false }), bank: art([SNOWBANK], { ring: false }), drop: art([DROP], { ring: false }), mark: art([MARK], { ring: false }), bead: art([BEAD], { ring: false }), pole: art([POLE], { ring: false }), cloud: art([CLOUD], { ring: false }),
  spark: art([SPARK], { ring: false }), shard: art([SHARD]), note: art([NOTE]), puff: art([PUFF], { ring: false }), fog: art([FOGART], { ring: false }), fox: art([0, 1, 2, 3].map(uiFox)),
};
const sprites = lazyArt(ART);
// horses, oxen and the float by the weather, painted on first use
const BEAST = {};
for (const view of ["", "w", "r", "rw", "s", "sw", "h"]) {
  const o = { wind: /w/.test(view), wet: /r/.test(view), snow: /s/.test(view), hot: view === "h" };
  const defs = {
    ox: uiSheet(() => [[0, 0, 1, 1], [1, 0, 1, 1], [0, 1, 1, 1], [0, 1, 0, 1], [0, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1]].map(([step, low, beads, cloth]) => uiOxen({ ...o, step, low, beads, cloth }))),
    oxL: uiSheet(() => [[0, 0, 1, 1], [1, 0, 1, 1], [0, 1, 1, 1], [0, 1, 0, 1], [0, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1]].map(([step, low, beads, cloth]) => uiOxen({ ...o, dir: -1, step, low, beads, cloth }))), // shown mirrored
    float: uiSheet(() => [[0, 0], [1, 1], [1, 0], [0, 1]].map(([sing, spin]) => uiFloat({ ...o, sing, spin }))),
  };
  for (const coat of ["brown", "grey"]) {
    defs[coat] = uiSheet(() => [[0, 0, 0, 0], [1, 0, 0, 0], [0, 1, 0, 0], [0, 2, 0, 0], [0, 2, 1, 0], [1, 2, 1, 0]].map(([step, cloth, tinsel, head]) => uiHorse({ ...o, coat, step, cloth, tinsel, head: head * 3 })));
    for (const dir of [1, -1]) defs[`${coat}${dir > 0 ? "R" : "L"}`] = uiSheet(() => [[0, 0], [1, 0], [0, 1]].map(([step, laugh]) => uiRider({ ...o, coat, step, dir, laugh, storm: o.wet && o.wind })));
  }
  BEAST[view] = lazyArt(defs);
}

// ---- the story's choices (pure; the unit tests check them)
const CELL = { small: 0, dawn: 1, morning: 2, afternoon: 3, dusk: 4, night: 5 };
const uiCell = (ctx) => CELL[ctx.phase === "night" ? (ctx.rising ? "small" : "night") : ctx.phase];
const ROWS = [["stream"], ["dress-up"], ["dress-up", "procession"], ["wetting", "procession"], ["dance"], ["stream"]];
const SCENES = ["stream", "dress-up", "procession", "wetting", "dance"];
// "A then B": B every later one; "in turn" in the afternoon
const sceneAt = (c, n) => (c === 2 ? ROWS[2][Math.min(n, 1)] : ROWS[c][n % ROWS[c].length]);
const sceneOf = (ctx) => [...ROWS[uiCell(ctx)]];
function planOf(ctx, st = {}, turn = 0) {
  const c = uiCell(ctx), f = ctx.family, t = ctx.temperature, num = Number.isFinite(t);
  const storm = f === "storm" || f === "exceptional", rain = storm || f === "rain", snow = f === "snow";
  const frost = ctx.band === "freezing", mild = num ? t >= 8 : ctx.band === "mild" || ctx.band === "warm" || ctx.band === "hot";
  const hot = num ? t >= 25 : ctx.band === "hot", wind = windOf(ctx) >= 2;
  const n = st.ion || 0;
  return {
    cell: c, scene: sceneAt(c, turn), next: turn + 1,
    ion: IONS[n % 3], nextIon: n + 1,
    walk: c === 3 ? "lift" : c === 2 || c === 4 ? "lads" : c === 1 ? "horse" : "fox",
    rain, storm, snow, frost, mild, hot, wind, fog: f === "fog",
    ice: frost && !mild, breaks: frost && !st.broken,
    prints: c >= 4 ? 10 : c === 3 ? 4 : 0,
    view: rain ? "rain" : snow ? "snow" : hot ? "hot" : "plain",
    beast: (rain ? "r" : snow ? "s" : hot ? "h" : "") + (wind && !hot ? "w" : ""),
  };
}
// Where things stand on a card w px wide (pure): "wide" from 300, "mid" from 200.
function stageOn(w) {
  if (w < 200) return null;
  // about the middle, a little left of it: what stands in a card's middle (a
  // player's round button) is not under a lifted man's cap
  const wide = w >= 300, su = Math.round(wide ? w / 2 - 36 : Math.max(44, w / 2 - 40));
  return { wide, su, bank: su + 62, riders: wide ? [32, w - 32] : [] };
}
// ---- on the cards
const STREAM_ID = "ui-stream";
function streamOn(run, P, card, s) {
  const W = run.ui, key = `${P.ice ? 1 : 0}:${P.prints}:${P.snow ? 1 : 0}`;
  if (W.water && !W.water.dead) { if (W.water.data.key !== key) { W.water.data.key = key; setDecor(W.water, "key", key); } return W.water; }
  W.water = run.decorate({
    id: STREAM_ID, zone: "top", h: 10, inset: 0, sink: 4,
    data: { el: card.el, x: s.su - 34, key },
    pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
    draw: (box) => {
      const S = sprites(), [ice, prints, snow] = box.data.key.split(":").map(Number), x = box.data.x, k = ice ? 2 : 0;
      let html = tilesHtml(S.stream, k, S.stream.w, x, 10 - S.stream.h, { attrs: `data-water data-ice="${ice}"` });
      for (let i = 0; i < prints; i++) {
        const right = i % 3 !== 2, px_ = right ? x + 72 + Math.floor(i * 0.67) * 23 : x - 22 - Math.floor(i / 3) * 23;
        if (px_ > 2 && px_ < box.w - 22) html += `<div data-print style="position:absolute;left:0;top:0;opacity:.6">${imgHtml(S.print, px_, 6 - S.print.h)}</div>`;
      }
      if (snow) for (const px_ of [x - 10, x + 62, x + 120, x - 60]) if (px_ > 0 && px_ < box.w - 20) html += imgHtml(S.bank, px_, 10 - S.bank.h + 2);
      box.el.innerHTML = html;
      cycleTiles(box.el.firstChild, S.stream, k, 2, 1400);
    },
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return W.water;
}

// ---- figures and things on the stage
const fade = (X, a, to, ms = 400) => { const from = a.el.style.opacity === "" ? 1 : +a.el.style.opacity; return X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; }); };
const wait = (X, ms) => $(X.C.wait(ms));
// a thing or beast at u px from the card's left end, h px over its edge
function thing(X, sp, name, u, o = {}) {
  const a = X.C.actor(sp, name, { dress: o.dress });
  X.C.place(a, X.l + u, X.y - (o.h || 0), o.d || 1);
  X.C.pose(a, o.f || 0, o.d || 1);
  a.el.style.opacity = "0";
  // the card it stands on, its height, its walk and the faces it carries
  Object.assign(a, { cl: X.l, cw: X.w, gy: X.y - (o.h || 0), gait: o.gait || [0, 2], face: o.face || [], kind: name });
  X.all.push(a);
  if (!o.hidden) fade(X, a, 1);
  return a;
}
const dressed = (X, glow) => (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, sweat: false, glow });
// a person; who: a key of WHO; o.pose, o.d, o.wet, o.hidden
function person(X, who, u, o = {}) {
  const sheet = who + (o.wet ? "W" : "");
  const a = thing(X, X.sheets[sheet], WHO[who].ion ? "ion" : who, u, { ...o, f: F[o.pose || "stand"], gait: [F.wa, 2], face: [0], dress: dressed(X, 56) });
  a.who = who;
  a.el.dataset.who = who;
  a.el.dataset.pose = o.pose || "stand";
  a.el.dataset.wet = o.wet ? "1" : "0";
  if (X.breath) breathes(X, a, [[0, who === "boy" || who === "lass" ? 24 : 38]]);
  return a;
}
// no breath hangs where somebody now turns, comes or goes, and none follows at once
function stillAir(X, ms = 1500) {
  X.calm = performance.now() + ms;
  for (const el of X.air || []) el.style.display = "none";
  X.air = [];
}
function pose(X, a, name, d = a.d) { if (d !== a.d) stillAir(X); X.C.pose(a, F[name], d); a.el.dataset.pose = name; }
const SWUNG = ["edge", "sw1", "sw2", "mid", "lift", "in"]; // his mouth is near theirs, or they stand further off
function groupPose(X, a, name) { if (SWUNG.includes(name)) stillAir(X, 300); X.C.pose(a, G[name], 1); a.el.dataset.pose = name; }
// the three as one picture, where the Ion stands
function group(X, ion, u, o = {}) {
  const a = thing(X, X.groups[ion], "group", u, { ...o, f: G[o.pose || "hold"], face: ion === "ioana" ? [0, 32] : [-30, 0, 30], dress: dressed(X, 70) });
  a.el.dataset.who = ion;
  a.el.dataset.pose = o.pose || "hold";
  a.group = true;
  if (X.breath) breathes(X, a, ion === "ioana" ? [[32, 38]] : [[-30, 38], [30, 38]]);
  return a;
}
// Breath in the cold: from just before the mouth, away from the face, and
// none where another face is near on that side.
function breathes(X, a, mouths) {
  let next = performance.now() + 300 + Math.random() * 900, last = null, i = 0;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, y: pos.y, now };
    if (now < next || now < (X.calm || 0) || (a.group && SWUNG.includes(a.el.dataset.pose)) || !shown(a.el) || (was && Math.abs(pos.y - was.y) > 1)) return;
    next = now + 1500 / mouths.length + Math.random() * 400;
    const pace = was && now > was.now ? Math.max(-50, Math.min(50, ((pos.x - was.x) / (now - was.now)) * 900)) : 0;
    const [dx, h] = mouths[i++ % mouths.length], d = dx ? Math.sign(dx) : pos.d, mx = pos.x + dx + d * 13;
    const near = X.all.some((b) => {
      const q = b.el !== a.el && b.face.length && shown(b.el) && actorAt(b.el);
      return q && Math.abs(q.y - pos.y) < 30 && b.face.some((f) => { const t = (q.x + f - mx) * d; return t > -8 && t < 28; });
    });
    if (near) return;
    rise(X.run, X.run.stage, X.cloud, mx, pos.y - h, { dx: d * 9 + pace, up: 10, ms: 1100, clear: true });
    (X.air = (X.air || []).slice(-5)).push(X.run.stage.lastElementChild);
  }, 200);
}
// walk to u (the figure's walk frames)
async function go(X, a, u, o = {}) {
  const x = X.l + u, frames = o.frames || ["wa", "wb"], d = o.group ? 1 : o.d || Math.sign(x - a.x) || a.d, ms = (Math.abs(x - a.x) / (o.speed || X.speed)) * 1000;
  if (ms < 30) return;
  const names = o.group ? G : F;
  X.C.pose(a, { from: names[frames[0]], n: 2, ms: 440 }, d);
  a.el.dataset.pose = frames[0];
  const from = a.x;
  a.x = x;
  await $(X.C.move(a.el, [X.C.at(a, from, a.gy), X.C.at(a, x, a.gy)], ms));
  if (!o.keep) (o.group ? groupPose : pose)(X, a, o.after || (o.group ? "hold" : "stand"), d);
}
// Walking over a card's end, fading only there and only while moving. moves:
// [{ a, u (where to), walk: [first frame, count], after (a frame), d }]
async function march(X, moves, speed = 70) {
  await $(Promise.all(moves.map(async ({ a, u, walk, after, d }) => {
    const x0 = a.x, x1 = a.cl + u, dist = Math.abs(x1 - x0);
    const dir = d || Math.sign(x1 - x0) || 1, w = walk || a.gait, ms = Math.max(200, (dist / speed) * 1000);
    const op = (x) => Math.max(0, Math.min(1, Math.min(x + (a.lead || 0) - a.cl + 8, a.cw + 8 - (x + (a.lead || 0) - a.cl), a.tight ? x - a.cl - 36 : 99) / 26)); // tight: not over the card beside it
    X.C.pose(a, { from: w[0], n: w[1], ms: 220 * w[1] }, dir);
    a.el.dataset.pose = "walk";
    const an = X.run.fx(a.el, Array.from({ length: 41 }, (_, i) => ({ opacity: op(x0 + ((x1 - x0) * i) / 40) })), { duration: ms, fill: "forwards" });
    a.x = x1;
    const ok = await X.C.move(a.el, [X.C.at(a, x0, a.gy), X.C.at(a, x1, a.gy)], ms);
    a.el.style.opacity = String(op(x1));
    an.cancel();
    if (after != null) { X.C.pose(a, after.f, dir); a.el.dataset.pose = after.name; }
    return ok;
  })).then((r) => r.every(Boolean)));
}
const posed = (name) => ({ f: F[name], name });
// a rider turns his horse; his flag keeps its colours' order
const turned = (X, a, dir) => { X.C.swap(a, X.beast[`${a.coat}${dir > 0 ? "R" : "L"}`]); };
const riderOff = (X, a) => { const dir = a.x - a.cl < a.cw / 2 ? -1 : 1; turned(X, a, dir); return { a, u: dir < 0 ? -44 : a.cw + 44, d: 1 }; };
// everybody still there walks off: by the nearer side of the stream or card
async function leaveAll(X, speed = 70) {
  await march(X, X.all.filter((a) => a.kind !== "fog" && a.el.isConnected && +a.el.style.opacity > 0).map((a) => {
    if (a.kind === "rider") return riderOff(X, a);
    // the cart rolls on, its oxen before it
    const right = a.kind === "float" || a.kind === "oxen" && a.rig || a.kind === "pole" || a.x - a.cl >= (X.split != null && a.cl === X.l ? X.split : a.cw / 2);
    return { a, u: right ? a.cw + 60 : -60, d: a.kind === "group" || a.kind === "pole" ? 1 : 0, ...(a.off ? a.off(right ? 1 : -1) : {}) };
  }), speed);
}
const gone = (X, a) => { stillAir(X); a.el.style.opacity = "0"; };
const back = (X, a) => { a.el.style.opacity = "1"; };
// drops no higher than a boot's top, out to both sides
function splash(X, u, n = 6) {
  const { run } = X;
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1, x = X.l + u + side * (9 + (i % 3) * 2), el = frameEl(X.S.bead, 0, 0, 0, { attrs: "data-drop" });
    run.stage.appendChild(el);
    const kf = arcFrames({ x, y: X.y - 3 }, { x: x + side * (5 + (i % 3) * 3), y: X.y - 1 }, 3 + (i % 3) * 2, (px_, py_) => ({ transform: `translate(${Math.round(px_ - 2)}px,${Math.round(py_ - 2)}px)` }));
    kf.forEach((f, j) => { f.opacity = j < kf.length - 1 ? 1 : 0; });
    run.fx(el, kf, { duration: 550, delay: i * 40, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  }
}
// bits of ice jumping from the rim at the heel, just over the edge
const shard = (X, u) => {
  for (const s of [-2, -1, 1, 2]) {
    const el = frameEl(X.S.shard, 0, 0, 0, { attrs: "data-shard" });
    X.run.stage.appendChild(el);
    const kf = arcFrames({ x: X.l + u, y: X.y - 3 }, { x: X.l + u + s * 8, y: X.y - 2 }, 3, (px_, py_) => ({ transform: `translate(${Math.round(px_ - 3)}px,${Math.round(py_ - 3)}px)` }));
    kf.forEach((f, j) => { f.opacity = j < kf.length - 1 ? 1 : 0; });
    X.run.fx(el, kf, { duration: 700, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  }
};
const puff = (X, x, y, dx) => rise(X.run, X.run.stage, X.cloud, x, y, { dx, up: 24, ms: 1300, clear: true });
const steam = (X, a, h) => follow(X.run, a.el, (pos) => { if (shown(a.el) && Math.random() < 0.18) rise(X.run, X.run.stage, X.S.puff, pos.x + (Math.random() - 0.5) * 30, pos.y - h, { dx: 5, up: 12, ms: 1300, clear: true }); }, 220);
const bells = (X, a) => follow(X.run, a.el, (pos) => { if (shown(a.el) && a.walking && Math.random() < 0.6) rise(X.run, X.run.stage, X.S.spark, pos.x + pos.d * 10, pos.y - 12, { dx: pos.d * 6, up: 8, ms: 500, clear: true }); }, 240);
const horse = (X, name, u, o = {}) => { const a = thing(X, X.beast[name], "horse", u, { ...o, dress: dressed(X, 44) }); a.el.dataset.sheet = name; if (X.P.frost) steam(X, a, 36); return a; };
const rider = (X, coat, dir, u, o = {}) => { const a = thing(X, X.beast[`${coat}${dir > 0 ? "R" : "L"}`], "rider", u, o); a.coat = coat; if (X.look.glow) X.run.glow(a.el, 40, a.w / 2, a.h * 0.68); if (X.P.frost) steam(X, a, 30); return a; };
const fogAt = (X, u) => { if (!X.P.fog) return; const f = thing(X, X.S.fog, "fog", u, { hidden: true }); f.el.style.zIndex = "3"; fade(X, f, 0.8); X.run.later(2000, () => { if (!X.C.halted) fade(X, f, 0, 2200); }); };
// the cart, its pole and the yoked oxen before it
function floatRig(X, uOx, uCart, o = {}) {
  const cart = thing(X, X.beast.float, "float", uCart, o), ox = thing(X, X.beast.ox, "oxen", uOx, o);
  const pole = thing(X, X.S.pole, "pole", uCart + 69, { ...o, h: 22, gait: [0, 1] });
  pole.el.style.zIndex = "2";
  ox.rig = true;
  cart.lead = ox.x - cart.x;
  pole.lead = ox.x - pole.x;
  if (X.P.frost) steam(X, ox, 40);
  return { cart, ox, pole };
}
const singing = (X, cart) => safe(async () => {
  for (let i = 0; !X.C.halted && !X.run.dead && !X.over; i++) {
    const p = shown(cart.el) && actorAt(cart.el);
    if (p && p.x > cart.cl + 20 && p.x < cart.cl + cart.cw - 20) rise(X.run, X.run.stage, X.S.note, p.x - 30 + (i % 3) * 30, p.y - 60, { dx: 8, up: 30, ms: 1100, clear: true });
    await wait(X, 700);
  }
});

// ---- the scenes
async function stream(X) {
  const { C, P } = X, s = X.stage, W = X.w;
  const fox = thing(X, X.S.fox, "fox", W - 22, { d: -1, hidden: true });
  await wait(X, 700);
  const run_ = async (u, d, ms) => { C.pose(fox, { from: 0, n: 2, ms: 300 }, d); const x0 = fox.x, x1 = X.l + u; fox.x = x1; await $(C.move(fox.el, [C.at(fox, x0, X.y), C.at(fox, x1, X.y)], ms)); };
  fade(X, fox, 1, 500);
  const at_ = s.su + 44;
  await run_(at_, -1, Math.max(1500, (Math.abs(W - 22 - at_) / 60) * 1000));
  C.pose(fox, { from: 2, n: 2, ms: 500 }, -1);
  fox.el.dataset.pose = "drink";
  await wait(X, 3200);
  fox.el.dataset.pose = "trot";
  C.pose(fox, 0, 1);
  await wait(X, 300);
  const end = Math.min(W - 16, at_ + 150), ms = Math.max(1400, ((end - at_) / 60) * 1000);
  X.run.later(ms - 500, () => { if (!C.halted) fade(X, fox, 0, 450); });
  await run_(end, 1, ms);
  await wait(X, P.ice ? 900 : 500);
}

async function dressUp(X) {
  const { S, P } = X, W = X.w, wide = X.stage.wide;
  const hu = wide ? 76 : Math.round(W / 2) - 6;
  const h = horse(X, "brown", hu, { hidden: true });
  let ox = null, kid = null;
  const ou = W - 70;
  if (wide) { ox = thing(X, X.beast.oxL, "oxen", ou, { d: -1, f: 4, hidden: true }); if (P.frost) steam(X, ox, 40); }
  const lad = person(X, "lad", hu - 42, { pose: "cloth", hidden: true });
  const girl = person(X, "girl", hu + 52, { d: -1, pose: "tinsel", hidden: true });
  if (wide) kid = person(X, "boy", ou - 52, { pose: "beadsLow", hidden: true });
  const other = wide ? person(X, "lad", W - 18, { d: -1, pose: "cloth", hidden: true }) : null;
  // they all walk on, the horse and the ox led in from the two ends
  const lefts = [h, lad, girl], rights = [ox, kid, other].filter(Boolean);
  const plan = [[lefts, -(hu + 92)], [rights, W + 40 - (ou - 52)]].flatMap(([list, by]) => list.map((a) => {
    const u = a.x - a.cl, stay = a === h ? { f: 0, name: "stand" } : a === ox ? { f: 4, name: "stand" } : { f: F[a.el.dataset.pose], name: a.el.dataset.pose };
    const face = a.d;
    a.x += by;
    X.C.place(a, a.x, a.gy, face);
    return { a, u, face, stay, walk: a === ox ? [4, 2] : a.gait, d: by < 0 ? 1 : -1 };
  }));
  await march(X, plan, 80);
  for (const q of plan) { X.C.pose(q.a, q.stay.f, q.face); q.a.el.dataset.pose = q.stay.name; }
  await wait(X, 600);
  // the cloth goes over the horse's back by two hands
  pose(X, lad, "cloth2");
  if (other) pose(X, other, "cloth2", -1);
  await wait(X, 900);
  if (other) { X.C.pose(ox, 6, -1); ox.el.dataset.cloth = "1"; pose(X, other, "smooth", -1); }
  X.C.pose(h, 2, 1); h.el.dataset.cloth = "1";
  pose(X, lad, "smooth");
  if (kid) pose(X, kid, "beads");
  await wait(X, 900);
  X.C.pose(h, 3, 1); h.el.dataset.cloth = "2";
  for (let i = 0; i < 4; i++) {
    pose(X, lad, i % 2 ? "smooth" : "smooth2");
    pose(X, girl, i % 2 ? "tinsel" : "tinsel2");
    if (other) pose(X, other, i % 2 ? "smooth" : "smooth2", -1);
    if (ox && i === 1) { X.C.pose(ox, 3, -1); ox.el.dataset.head = "low"; pose(X, kid, "beadsLow"); }
    await wait(X, 850);
  }
  X.C.pose(h, 4, 1); h.el.dataset.tinsel = "1";
  pose(X, girl, "reach");
  if (ox) { X.C.pose(ox, 2, -1); ox.el.dataset.beads = "1"; pose(X, kid, "beadsDone"); }
  await wait(X, 2200);
  pose(X, lad, "laugh"); pose(X, girl, "laugh"); if (kid) pose(X, kid, "laugh");
  if (other) pose(X, other, "laugh", -1);
  if (ox) { X.C.pose(ox, 0, -1); ox.el.dataset.head = "up"; }
  await wait(X, 2200);
  h.gait = [4, 2];
  X.split = Math.round(W / 2);
}

// the procession walks over the card: each comes on at one end, goes off at the other
async function procession(X) {
  const { P, C, run, S } = X, W = X.w, y = X.y;
  const list = [];
  const add = (a, off, walk, stand) => { list.push({ a, off, walk, stand }); return a; };
  const r1 = add(rider(X, "brown", 1, 0, { hidden: true }), 0, [0, 2]);
  add(rider(X, "grey", 1, 0, { hidden: true }), -70, [0, 2]);
  const p = (who, off, frames, o = {}) => add(person(X, who, 0, { hidden: true, ...o }), off, [F[frames[0]], 2], frames[0]);
  const l1 = p("lad", -124, ["wa", "wb"]);
  const ox = add(thing(X, X.beast.ox, "oxen", 0, { hidden: true }), -180, [0, 2]);
  const cart = add(thing(X, X.beast.float, "float", 0, { hidden: true }), -266, [0, 4]);
  const pole = add(thing(X, X.S.pole, "pole", 0, { hidden: true, h: 22 }), -197, [0, 1]);
  pole.lead = 17;
  pole.el.style.zIndex = "2";
  const l2 = p("lad", -328, ["wa", "wb"]);
  p("stout", -364, ["swa", "swb"]);
  p("young", -394, ["wa", "wb"]);
  p("ioana", -426, ["sea", "seb"]);
  if (P.frost) steam(X, ox, 40);
  for (const l of [l1, l2]) { l.walking = true; bells(X, l); }
  const from = -10, to = W + 10 + 426, speed = Math.min(P.storm ? 110 : 90, Math.max(34, (to - from) / (P.storm ? 13 : 19))), ms = ((to - from) / speed) * 1000;
  singing(X, cart);
  if (P.fog) fogAt(X, 30);
  const op = (x) => Math.max(0, Math.min(1, Math.min(x + 4, W + 4 - x) / 30));
  await $(Promise.all(list.map(({ a, off, walk }) => {
    const x0 = from + off, x1 = to + off;
    C.pose(a, { from: walk[0], n: walk[1], ms: walk[1] * 220 }, 1);
    a.el.dataset.pose = "walk";
    run.fx(a.el, Array.from({ length: 61 }, (_, i) => ({ opacity: op(x0 + (a.lead || 0) + ((x1 - x0) * i) / 60) })), { duration: ms, fill: "forwards" });
    return C.move(a.el, [C.at(a, X.l + x0, a.gy), C.at(a, X.l + x1, a.gy)], ms);
  })).then((r) => r.every(Boolean)));
  X.over = true;
  for (const a of X.all) { a.el.getAnimations().forEach((an) => an.cancel()); a.el.style.opacity = "0"; }
}

// the heart: the bank, the two lads, the Ion with his boots in the stream
async function wetting(X) {
  const { P, D } = X, s = X.stage, W = X.w, su = s.su, bank = s.bank, ion = P.ion, woman = ion === "ioana", young = ion === "young";
  D.st = { ...D.st, ion: P.nextIon };
  X.run.stage.dataset.uiIon = ion;
  X.split = su;
  const riders = [];
  if (s.wide) {
    for (const [u, coat, d] of [[s.riders[0], "brown", 1], [s.riders[1], "grey", -1]]) riders.push(rider(X, coat, d, u, { hidden: true }));
    if (P.fog) fogAt(X, s.riders[0] + 20);
  }
  let rigIn = null;
  if (X.homeApart) {
    // the cart rolls in on the next card, from its end
    const home = X.homeApart, hw = home.width;
    const keep = { l: X.l, y: X.y, w: X.w };
    X.l = home.l; X.y = home.top - (home.cap ? 2 : 0); X.w = hw;
    const rig = floatRig(X, Math.min(hw - 44, 156), Math.min(hw - 120, 70), { hidden: true });
    X.l = keep.l; X.y = keep.y; X.w = keep.w;
    singing(X, rig.cart);
    // from beyond the left end, oxen before the cart
    const parts = [rig.cart, rig.ox, rig.pole], by = Math.min(hw, 200);
    const moves = parts.map((a) => { const u = a.x - a.cl; a.x -= by; a.tight = !s.wide; X.C.place(a, a.x, a.gy, 1); return { a, u, d: 1, after: posed("stand") }; });
    rigIn = safe(() => march(X, moves, 70));
  }
  for (const a of riders) { const u = a.x - a.cl, out = u < W / 2 ? -44 : W + 44; a.x = a.cl + out; X.C.place(a, a.x, a.gy, 1); }
  if (riders.length) safe(() => march(X, riders.map((a, i) => ({ a, u: s.riders[i], after: { f: 0, name: "stand" }, d: 1 })), 50));
  const who = (u, o) => person(X, ion, u, o);
  // he comes walking from the card's end to the bank; the lads walk up
  const man = who(bank, { d: -1, hidden: true, pose: "stand" });
  const left = person(X, "lad", su - 30, { name: "lad", hidden: true, pose: "stand" });
  const right = person(X, "lad", bank + 30, { d: -1, hidden: true, pose: "stand" });
  const from = (a, u) => { a.x = a.cl + u; X.C.place(a, a.x, a.gy, a.d); };
  from(man, W + 30); from(left, -30); from(right, W + 80);
  const stay = { after: posed("stand") };
  await Promise.all([march(X, [{ a: man, u: bank, ...stay }], 80), march(X, [{ a: left, u: su - 30, ...stay }], 70), march(X, [{ a: right, u: bank + 30, ...stay, d: -1 }], 90)]);
  if (P.breaks) {
    pose(X, left, "stand", 1);
    for (let i = 0; i < 3; i++) { pose(X, left, "heel", 1); await wait(X, 420); shard(X, su - 20); pose(X, left, "stand", 1); await wait(X, 300); }
    D.st = { ...D.st, broken: true };
  }
  pose(X, left, "laugh", 1);
  pose(X, right, "laugh", -1);
  if (P.rain) {
    pose(X, man, "up"); await wait(X, 800);
    pose(X, man, "down"); await wait(X, 800);
    pose(X, man, "shrug"); await wait(X, 900);
  }
  // a hop over the stream, dry shod
  const hop = async (a, u, d) => { await $(X.C.jump(a, X.l + u, X.y, 14, F.stand, 550)); pose(X, a, "ready", d); };
  const inStream = () => {
    splash(X, su);
    const y = X.y - 38;
    if (!P.mild) for (let i = 0; i < (P.frost ? 3 : 2); i++) X.run.later(i * 250, () => { if (!X.C.halted) puff(X, X.l + su - 15, y - 24 - i * 3, -2); });
    rise(X.run, X.run.stage, X.S.mark, X.l + su + 15, y, { dx: 1, up: 20, ms: 1300, clear: true });
  };
  let child = null;
  const childUp = () => {
    if (!s.wide || child) return;
    child = person(X, "lass", bank + 66, { d: -1, hidden: true, pose: "laugh" });
    from(child, W + 30);
    safe(() => march(X, [{ a: child, u: bank + 66, d: -1, after: posed("laugh") }], 90));
  };
  const cheer = (on) => {
    if (child) pose(X, child, on ? "laugh" : "stand", -1);
    for (const a of riders) if (shown(a.el)) X.C.pose(a, on ? 2 : 0, 1);
  };
  // (a mid card has neither riders nor child)
  const ridersGo = () => { safe(() => march(X, riders.map((a) => riderOff(X, a)), 50)); childUp(); };
  let g;
  const swapIn = (name, u) => {
    if (!g) g = group(X, ion, u, { hidden: true, pose: name }); else { g.x = X.l + u; X.C.place(g, g.x, X.y, 1); groupPose(X, g, name); }
    back(X, g);
  };
  const walkG = (u, a = "walkA", b = "walkB", after = "hold", speed = 22) => go(X, g, u, { group: true, frames: [a, b], speed, after });
  const wetG = () => X.C.swap(g, X.groups[`${ion}W`]);
  // up out of the water and back to the right bank, set down there
  const liftOut = async () => {
    wetG();
    g.el.dataset.water = "0";
    for (const [f, ms] of [["mid", 300], ["lift", 500], ["sw2", 220], ["sw1", 220], ["edge", 600]]) { groupPose(X, g, f); await wait(X, ms); }
    back(X, left); pose(X, left, "ready", 1);
    swapIn("pairA", su + 30);
    await walkG(bank, "backA", "backB", "pairA", 30);
  };
  // the left lad comes over to the Ion's side again
  const joined = async () => {
    await hop(left, bank - 30, 1);
    if (!woman) { gone(X, left); groupPose(X, g, "set"); }
  };
  if (young) {
    // he does not wait to be lifted
    pose(X, man, "laugh", -1);
    await wait(X, 900);
    if (P.mild) {
      await go(X, man, su + 26, { speed: 30 });
      await go(X, man, su, { speed: 30, frames: ["wetA", "wetB"], after: "wet", d: -1 });
      pose(X, left, "fold", 1); pose(X, right, "fold", -1);
      splash(X, su, 2);
      await wait(X, 2600);
      await go(X, man, su + 26, { speed: 30, frames: ["wetA", "wetB"], after: "stand", d: 1 });
      X.C.swap(man, X.sheets.youngW); man.el.dataset.wet = "1";
      await go(X, man, bank, { speed: 30 });
      pose(X, man, "laugh", -1);
      pose(X, left, "ready", 1);
      await hop(left, bank - 30, 1);
      gone(X, man); gone(X, left); gone(X, right); swapIn("set", bank); wetG(); await wait(X, 600);
    } else {
      pose(X, man, "o", -1);
      pose(X, left, "ready", 1);
      // he is in before they can take him
      await $(X.C.jump(man, X.l + su, X.y, 14, F.o, 600));
      man.x = X.l + su;
      pose(X, man, "wet", -1);
      await go(X, right, su + 30, { speed: X.speed * 1.4, d: -1 });
      pose(X, left, "throwUp", 1); pose(X, right, "throwUp", -1);
      inStream();
      await wait(X, 2600);
      cheer(true);
      for (let i = 0; i < 2; i++) { pose(X, man, "wetL"); splash(X, su, 4); await wait(X, 420); pose(X, man, "wetR"); splash(X, su, 4); await wait(X, 420); }
      cheer(false);
      ridersGo();
      if (P.hot) { pose(X, man, "wet", -1); await wait(X, 2500); pose(X, right, "wave", -1); await wait(X, 500); pose(X, right, "wave2", -1); await wait(X, 500); }
      // they lift him out
      gone(X, man); gone(X, left); gone(X, right);
      swapIn("in", su);
      await wait(X, 500);
      await liftOut();
      await joined();
    }
  } else if (woman) {
    gone(X, man); gone(X, right);
    pose(X, left, "ready", 1);
    swapIn("hold", bank);
    await wait(X, 1500);
    await walkG(su + 22, "walkA", "walkB", "walkA", 20);
    await walkG(su, "wadeA", "wadeB", "in", 20);
    g.el.dataset.water = "1";
    inStream();
    cheer(true);
    await wait(X, 3200);
    ridersGo();
    if (P.hot) { await wait(X, 2200); for (let i = 0; i < 3; i++) { groupPose(X, g, "wave"); await wait(X, 350); groupPose(X, g, "wave2"); await wait(X, 350); } groupPose(X, g, "in"); }
    await wait(X, 700);
    wetG();
    g.el.dataset.water = "0";
    await walkG(su + 22, "outA", "outB", "backA", 22);
    await walkG(bank, "backA", "backB", "set", 22);
    await joined();
  } else {
    // 1: they take him by the arms
    await hop(left, bank - 30, 1);
    gone(X, man); gone(X, right); gone(X, left);
    swapIn("hold", bank);
    await wait(X, 1500);
    // 2: he plants his feet and leans back; they walk him to the edge
    groupPose(X, g, "lean"); await wait(X, 2200);
    // one lad goes back over the water to take him from the other bank
    back(X, left); pose(X, left, "ready", 1);
    groupPose(X, g, "pairA");
    await hop(left, su - 30, 1);
    await walkG(su + 30, "pairA", "pairB", "pairA", 18);
    swapIn("edge", su);
    gone(X, left);
    await wait(X, 500);
    // 3: his knees come up
    for (const [f, ms] of [["sw1", 240], ["sw2", 240], ["lift", 1600], ["mid", 350]]) { groupPose(X, g, f); await wait(X, ms); }
    // 4: his boots go in, to the ankles
    groupPose(X, g, "in");
    g.el.dataset.water = "1";
    inStream();
    await wait(X, 2600);
    // 5: he stamps twice of his own accord
    cheer(true);
    for (let i = 0; i < 2; i++) { groupPose(X, g, "stampL"); splash(X, su, 5); await wait(X, 450); groupPose(X, g, "stampR"); splash(X, su, 5); await wait(X, 450); }
    groupPose(X, g, "in");
    await wait(X, 700);
    cheer(false);
    ridersGo();
    if (P.hot) { await wait(X, 2200); for (let i = 0; i < 3; i++) { groupPose(X, g, "wave"); await wait(X, 350); groupPose(X, g, "wave2"); await wait(X, 350); } groupPose(X, g, "in"); }
    // 6: out, onto the bank
    await liftOut();
    await joined();
  }
  childUp();
  await rigIn;
  cheer(false);
  await wait(X, 300);
  if (P.frost) for (let i = 0; i < 3; i++) { groupPose(X, g, "hopL"); await wait(X, 300); groupPose(X, g, "hopR"); await wait(X, 300); }
  groupPose(X, g, "set");
  // the lads let go and step back; a child brings the towel
  const wet = who(bank, { d: 1, wet: true, hidden: true, pose: "laugh" });
  pose(X, left, "laugh", 1);
  const rp = person(X, "lad", bank + 30, { hidden: true, d: -1, pose: "laugh" });
  gone(X, g);
  for (const a of [wet, left, rp]) back(X, a);
  const wipe = async (a, b) => { for (let i = 0; i < 6; i++) { pose(X, wet, i % 2 ? b : a, 1); await wait(X, 320); } };
  if (child) {
    const kidAt = bank + 28;
    pose(X, child, "give", -1);
    await Promise.all([go(X, rp, bank + 62, { d: 1 }), go(X, child, kidAt, { d: -1, speed: 40, frames: ["give", "give"], after: "give" })]);
    child.el.style.zIndex = "1";
    pose(X, wet, "reach", 1);
    await wait(X, 600);
    pose(X, wet, "take", 1); pose(X, child, "kreach", -1);
    await wait(X, 700);
    pose(X, child, "laugh", -1);
    await wipe("brow", "brow2");
    pose(X, wet, "take", 1); pose(X, child, "kreach", -1);
    await wait(X, 600);
    pose(X, child, "give", -1); pose(X, wet, "reach", 1);
    await wait(X, 600);
    pose(X, wet, "laugh", 1);
    await Promise.all([go(X, child, bank + 66, { d: 1, speed: 40, frames: ["give", "give"], after: "give" }), go(X, rp, bank + 30, { d: -1 })]);
  } else {
    pose(X, wet, "capdown", 1);
    await wait(X, 700);
    await wipe("capbrow", "capbrow2");
    pose(X, wet, "capdown", 1);
    await wait(X, 600);
    pose(X, wet, "laugh", 1);
  }
  // 7: he shakes both lads' hands
  const shake = async (lad, side) => {
    for (const n of ["shake", "shake2", "shake", "shake2"]) { pose(X, wet, n, side); pose(X, lad, n, -side); await wait(X, 300); }
    pose(X, lad, "laugh", -side);
  };
  await shake(left, -1);
  await shake(rp, 1);
  pose(X, wet, "laugh", -1);
  await wait(X, 900);
}

// the dance, away from the stream: a line, hands on shoulders
async function dance(X) {
  const { S } = X, W = X.w, wide = X.stage.wide;
  const ions = wide ? ["stout", "young", "ioana"] : ["stout"];
  const watch = ions.map((who, i) => person(X, who, 20 + i * 30, { wet: true, hidden: true, pose: who === "stout" ? "sock" : "laugh" }));
  const line_ = wide ? ["girl", "lad", "girl", "lad", "lad", "lad"] : ["girl", "lad", "girl", "lad"];
  const gap = X.P.storm ? 26 : 28, u0 = wide ? Math.min(W - 192, 126) : 66;
  const names = line_.map((_, i) => (i === 0 ? ["left", "leftA", "leftB"] : i === line_.length - 1 ? ["right", "rightA", "rightB"] : ["dance", "danceA", "danceB"]));
  const ring = line_.map((who, i) => person(X, who, u0 + i * gap, { pose: names[i][0], hidden: true }));
  ring.forEach((a, i) => { if (wide && i >= 4) a.el.dataset.rider = "1"; });
  // they dance in from one end, the three wetted come from the other (turned
  // round, the end dancers take each other's pose)
  const turnedRound = (n) => n.replace(/^left|^right/, (t) => (t === "left" ? "right" : "left"));
  const come = (list, by, mv) => march(X, list.map((a, i) => { const u = a.x - a.cl, face = { f: F[a.el.dataset.pose], name: a.el.dataset.pose }; a.x += by; X.C.place(a, a.x, a.gy, 1); return { a, u, after: face, ...mv(a, i, face) }; }), 80);
  await Promise.all([come(watch, -130, () => ({ d: 1 })), come(ring, W + 30 - u0, (a, i) => ({ d: -1, walk: [F[turnedRound(names[i][1])], 2], after: undefined }))]);
  ring.forEach((a, i) => pose(X, a, names[i][0], 1));
  ring.forEach((a, j) => { a.gait = [F[names[j][1]], 2]; });
  ring.filter((a) => a.who === "lad").forEach((a) => { a.walking = true; bells(X, a); });
  await wait(X, 800);
  let i = 0;
  for (const dir of [1, -1, 1, -1]) {
    for (let s = 0; s < 4; s++, i++) {
      const sock = watch[0];
      pose(X, sock, i % 2 ? "sock" : "sockTwist");
      if (i % 2) rise(X.run, X.run.stage, S.drop, sock.x, X.y - 12, { dx: 0, up: -10, ms: 700 });
      if (watch[1]) pose(X, watch[1], i % 4 < 2 ? "laugh" : "side");
      ring.forEach((a, j) => { pose(X, a, names[j][1 + (s % 2)]); const from = a.x; a.x += dir * 5; X.C.move(a.el, [X.C.at(a, from, X.y), X.C.at(a, (from + a.x) / 2, X.y - 3), X.C.at(a, a.x, X.y)], 420); });
      await wait(X, 520);
    }
  }
  ring.forEach((a, j) => pose(X, a, names[j][0]));
  await wait(X, 1200);
  X.split = Math.round(u0 - 20);
}

// ---- nothing wide enough: along the bottom of the screen
async function along(X) {
  const { P } = X, W = X.w, speed = Math.max(46, W / 12);
  // everybody comes on from beyond the left edge and walks off past the right
  const shift = (a, by) => { a.x += by; X.C.place(a, a.x, a.gy, 1); return a; };
  const on = (list, by, ms = speed) => march(X, list.map(([a, walk, after]) => ({ a, u: a.x - a.cl + by, walk, after, d: 1 })), ms);
  if (P.walk === "fox") {
    const fox = shift(thing(X, X.S.fox, "fox", 0, { hidden: true }), -30);
    await on([[fox, [0, 2]]], W + 60);
  } else if (P.walk === "horse") {
    // the lad walks before the horse, the rope from his hand to its mouth
    const h = shift(horse(X, "brown", 34, { hidden: true }), -130), lad = shift(person(X, "lad", 96, { pose: "lead", hidden: true }), -130);
    h.el.dataset.cloth = "0";
    await on([[h, [0, 2]], [lad, [F.leadA, 2]]], W + 150);
  } else if (P.walk === "lads") {
    const r = rider(X, "brown", 1, 100, { hidden: true }), a = person(X, "lad", 58, { hidden: true }), b = person(X, "lad", 22, { hidden: true });
    for (const q of [r, a, b]) shift(q, -140);
    await on([[r, [0, 2]], [a, [F.wa, 2]], [b, [F.wa, 2]]], W + 180);
  } else {
    const ion = "stout", half = Math.round(W / 2);
    const r = rider(X, "brown", 1, half + 50, { hidden: true }), g = group(X, ion, half - 44, { hidden: true, pose: "strollA" });
    for (const q of [r, g]) shift(q, -half - 100);
    await on([[r, [0, 2], { f: 0, name: "stand" }], [g, [G.strollA, 2], { f: G.hold, name: "hold" }]], half + 100);
    await wait(X, 700);
    groupPose(X, g, "mid"); await wait(X, 300);
    groupPose(X, g, "lift"); await wait(X, 1500);
    groupPose(X, g, "mid"); await wait(X, 300);
    groupPose(X, g, "set"); await wait(X, 500);
    for (let i = 0; i < 4; i++) { groupPose(X, g, i % 2 ? "set" : "shake"); if (!(i % 2)) splash(X, g.x - X.l, 3); await wait(X, 350); }
    groupPose(X, g, "set"); await wait(X, 800);
    await on([[r, [0, 2]], [g, [G.strollA, 2]]], half + 150);
  }
}

// ---- the cards of a sequence
const roomy = (run) => DECOR.forPass(run.owner).filter((c) => c.room >= 60);
function cardsFor(run, scene) {
  const all = roomy(run), W = run.ui, spot = { w: 160, up: 90 };
  const pickFrom = (min, not) => blankFirst(upperCards(all, min, 0.9).filter((c) => c.el !== not), spot)[0] || null;
  let river = all.find((c) => c.el === W.river);
  if (!river) {
    const ink = (c) => inkCost(c, c.l, 68, 96) + inkCost(c, c.l + c.width - 68, 68, 96) + inkCost(c, c.l + c.width / 2 - 60, 150, 60);
    river = upperCards(all, 300, 0.9).sort((a, b) => ink(a) - ink(b))[0] || pickFrom(200);
    if (!river) return null;
    W.river = river.el;
  }
  let home = all.find((c) => c.el === W.home);
  // the card under the stream's own: above it is that card, and no control
  if (!home) home = upperCards(all, 300, 0.95).filter((c) => c.el !== river.el && c.top > river.top && Math.abs(c.l - river.l) < 24)[0];
  if (home && W.home !== home.el) W.home = home.el;
  if (!home) { // a card below the stream's is taken first: above it is no heading
    const ink = (c) => inkCost(c, c.l, c.width, 72) * (c.top > river.top ? 0.5 : 1);
    home = upperCards(all, 300, 0.95).filter((c) => c.el !== river.el).sort((p, q) => ink(p) - ink(q))[0] || pickFrom(200, river.el) || river; W.home = home.el; }
  const atRiver = scene === "stream" || scene === "wetting";
  return { home, river, card: atRiver ? river : home };
}
const PLAY = { stream, "dress-up": dressUp, procession, wetting, dance };

async function ionsDay(run, ctx) {
  if (!(await run.settle(800))) return;
  const W = run.ui || (run.ui = {}), D = diaryOf(run, "uiDate", { turn: {} });
  const c = uiCell(ctx), P = planOf(ctx, D.st, D.turn[c] || 0), look = LOOKS.of(ctx);
  const on = cardsFor(run, P.scene);
  D.turn[c] = P.next;
  const stage = on ? stageOn(on.river.width) : null;
  if (on) streamOn(run, P, on.river, stage);
  const y = on ? on.card.top - (on.card.cap ? 2 : 0) : innerHeight - 4;
  const leg = on ? cardLeg(on.card, 1, 8) : { ...edgeLeg(1, 40), y };
  const speed = 44 * (P.storm ? LOOKS.HURRY : 1);
  return castPass(run, { legs: on ? [leg] : null, speed, cycle: 460, stand: F.stand }, async (C) => {
    const X = {
      run, ctx, P, C, D, look, y, all: [], speed, S: sprites(), sheets: SHEETS[P.view](), groups: GROUPS[P.view](), beast: BEAST[P.beast](),
      l: on ? on.card.l : 0, w: on ? on.card.width : innerWidth, breath: !P.mild && (P.frost || P.snow),
    };
    X.stage = on && (on.card === on.river ? stage : stageOn(X.w));
    X.cloud = P.frost && ctx.temperature <= -3 ? X.S.cloud : X.S.puff;
    X.homeApart = on && P.scene === "wetting" && on.home.el !== on.river.el ? on.home : null;
    if (!(await C.wait(200))) return false;
    run.stage.dataset.uiScene = on ? P.scene : `walk-${P.walk}`;
    if (!on) { await along(X); return true; }
    await PLAY[P.scene](X);
    X.over = true;
    // and they walk off
    await leaveAll(X);
    return true;
  });
}

defineSeason({
  id: "udatul-ionilor-ro",
  name: "Udatul Ionilor",
  since: "0.3.7",
  cultures: ["romania"],
  date: DATE.fixed(1, 7),
  region: "Transilvania",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: ionsDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the lads who lift", select: '[data-sf-actor="lad"]' },
    decor: { name: "the stream", id: "ui-stream", min: 1 },
  },
  internals: { ART, UI_PAL, SHEETS, GROUPS, BEAST, WHO, POSES, NAMES, FRAMES, IONS, SCENES, uiFig, uiGroup, uiRider, uiOxen, sceneAt, sceneOf, planOf, stageOn },
});
