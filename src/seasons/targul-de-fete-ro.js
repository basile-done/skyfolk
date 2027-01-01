// targul-de-fete-ro: Târgul de fete on Mount Găina: women sound long wooden horns on the mountain top, then a fair and dancing
const TF_PAL = {
  ...PAL, K: "#23202a", J: "#48414f", W: "#f4f1ea", Q: "#d8d4ca", V: "#2b2630", A: "#1f1c24", R: "#c4342c", E: "#b8862f",
  h: "#dcb980", T: "#8199b8", H: "#93703f", j: "#5a3a22", i: "#a8a49c", m: "#a3604f", S: "#f3c39c", t: "#c9935f",
  B: "#8a5a34", D: "#5e3a20", M: "#b98a58", C: "#6d7f9a", c: "#516079", G: "#6e8b4a", f: "#d98a2b", P: "#7a5a8c",
  z: "#39465c", Z: "#55647d", N: "#f7fbff", I: "#b9c8da", q: "#c9a96a", L: "#ffe07a", x: "#8f96a3", X: "#6f7683",
  Y: "#f0c23a", O: "#b5821c", U: "#d9c7a0", F: "#b9a47a",
};
const solid = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px(g, x, y, ch); };
// An arm two px thick from (x0, y0) to (x1, y1), its lower edge in a shade, and the hand on it.
const limb = (g, x0, y0, x1, y1, ch, edge, hand = true) => {
  line(g, x0, y0 + 1, x1, y1 + 1, edge);
  line(g, x0, y0, x1, y1, ch);
  if (hand) solid(g, x1, y1, x1 + 1, y1 + 1, "s");
};
const FLAGS = ["", "w", "r", "rw", "c", "cw", "s", "sw"];

// ---- the horn players ------------------------------------------------------
const PW = 68, PH = 34, PCX = 33, HORN = 30;
// The tulnic: pale wood, straight, slowly wider towards the far end, narrow dark rings round it.
function horn(g, x0, y0, dx, dy, len = HORN) {
  const n = Math.hypot(dx, dy), ux = dx / n, uy = dy / n, nx = -uy, ny = ux;
  for (let i = 0; i <= len * 3; i++) {
    const d = i / 3, w = d < len * 0.35 ? 1 : d < len * 0.75 ? 2 : 3, ring = d > 3 && Math.floor(d) % 6 === 0;
    for (let k = 0; k < w; k++) {
      const o = k - (w - 1) / 2;
      px(g, Math.round(x0 + ux * d + nx * o), Math.round(y0 + uy * d + ny * o), ring ? "a" : k === w - 1 && w > 1 ? "H" : "h");
    }
  }
}
// mouthpiece (from PCX, from the head's top) and direction of each way of holding it
const HOLD = { up: null, raised: [5, 5, 1, -0.7], low: [5, 7, 1, -0.56], swing: [5, 8, 1, -0.9] };
const PPOSE = ["walk0", "walk1", "walk2", "walk3", "stand", "up", "low", "rest", "raised", "swing", "nod"];
const PI_ = Object.fromEntries(PPOSE.map((n, i) => [n, i]));
const tipOf = (pose) => { const h = HOLD[pose], n = Math.hypot(h[2], h[3]); return [Math.round(PCX + h[0] + (h[2] / n) * HORN), Math.round(PH - 20 + h[1] + (h[3] / n) * HORN)]; };
function player(old, flag, pose) {
  const g = grid(PW, PH), walk = pose.startsWith("walk") ? +pose[4] : -1;
  const rain = flag.includes("r"), snow = flag.includes("s"), cold = snow || flag.includes("c"), wind = flag.includes("w");
  const cx = PCX, t = PH - 20, lean = wind ? 2 : 0, cl = cx + (wind ? 1 : 0), hx = cx + lean, ht = t + (pose === "nod" ? 2 : 0);
  // feet
  const st = walk === 0 ? [-2, 2] : walk === 2 ? [2, -2] : [0, 0];
  solid(g, cx - 3 + st[0], PH - 2, cx - 2 + st[0], PH - 1 - (walk === 1 ? 1 : 0), "A"); solid(g, cx - 3 + st[0], PH - 1 - (walk === 1 ? 1 : 0), cx - 1 + st[0], PH - 1 - (walk === 1 ? 1 : 0), "A");
  solid(g, cx + 1 + st[1], PH - 2, cx + 2 + st[1], PH - 1 - (walk === 3 ? 1 : 0), "A"); solid(g, cx + 1 + st[1], PH - 1 - (walk === 3 ? 1 : 0), cx + 3 + st[1], PH - 1 - (walk === 3 ? 1 : 0), "A");
  // white skirt, black apron with red stripes
  for (let y = t + 13; y < PH - 2; y++) {
    const s = y >= t + 16 ? 1 : 0, b = wind ? Math.round((y - t - 12) / 2) : 0;
    hl(g, cl - 4 - s - b, cl + 4 + s - Math.round(b / 2), y, "W"); px(g, cl - 2 - b, y, "Q");
  }
  for (let y = t + 13; y < PH - 2; y++) { const b = wind ? Math.round((y - t - 12) / 2) : 0; hl(g, cl - b, cl + 4 - Math.round(b / 2), y, (y - t - 13) % 2 ? "R" : "A"); }
  // blouse and vest
  solid(g, cl - 4, t + 7, cl + 4, t + 12, "W"); solid(g, cl - 3, t + 7, cl + 2, t + 12, "V");
  px(g, cl + 1, t + 8, "R"); px(g, cl + 1, t + 10, "E"); px(g, cl + 2, t + 9, "e"); px(g, cl + 2, t + 11, "R"); px(g, cl - 2, t + 12, "E");
  px(g, cl - 4, t + 8, "R"); px(g, cl + 4, t + 8, "K");
  if (cold && !rain) { line(g, cl - 4, t + 7, cl + 3, t + 12, "P"); line(g, cl - 4, t + 8, cl + 3, t + 13, "P"); line(g, cl + 4, t + 7, cl - 3, t + 12, "P"); }
  if (rain) { for (let y = t + 7; y <= t + 15; y++) hl(g, cl - 5 - Math.round((y - t - 7) / 4), cl + (y < t + 10 ? 1 : -2), y, y % 3 ? "z" : "Z"); }
  // head: black headscarf tied under the chin
  const sc = rain ? "z" : "K", hi = rain ? "Z" : "J";
  solid(g, hx - 2, ht, hx + 2, ht, sc); solid(g, hx - 3, ht + 1, hx + 3, ht + 1, sc); solid(g, hx - 3, ht + 2, hx - 2, ht + 6, sc);
  solid(g, hx - 1, ht + 2, hx + 3, ht + 6, "s"); px(g, hx - 1, ht + 6, sc); px(g, hx - 1, ht + 2, old ? "i" : "j"); px(g, hx, ht + 2, old ? "i" : "j");
  px(g, hx, ht + 3, "k"); px(g, hx + 2, ht + 3, "k"); px(g, hx + 2, ht + 5, "m"); if (old) px(g, hx + 1, ht + 4, "t");
  hl(g, hx - 1, hx + 1, ht + 1, hi); solid(g, hx + 3, ht + 2, hx + 3, ht + 2, sc); hl(g, hx - 1, hx + 3, ht + 7, sc); px(g, hx + 2, ht + 8, sc); px(g, hx + 3, ht + 9, sc); px(g, hx + 1, ht + 8, sc); px(g, hx - 4, ht + 7, sc);
  if (wind) { solid(g, hx - 7, ht + 3, hx - 4, ht + 4, sc); solid(g, hx - 9, ht + 5, hx - 7, ht + 6, sc); px(g, hx - 10, ht + 6, sc); }
  if (snow) { hl(g, cl - 6, cl - 3, t + 7, "N"); hl(g, cl - 5, cl - 4, t + 6, "N"); hl(g, cl - 6, cl - 3, t + 8, "I"); hl(g, cl + 3, cl + 5, t + 7, "N"); hl(g, cl + 3, cl + 5, t + 8, "I"); }
  // the horn and the hands on it
  const h = HOLD[pose === "stand" || pose === "nod" || pose === "rest" || walk >= 0 ? "up" : pose], sx = cl + 1, sy = t + 8;
  if (pose === "rest") { // the storm: stood upright beside her, the mouthpiece up, one hand round the tube
    const x = cl + 8;
    horn(g, x, PH - 1 - HORN, 0, 1);
    limb(g, sx, sy, x - 1, t + 9, "W", "Q"); solid(g, x - 1, t + 9, x + 1, t + 10, "s");
  } else if (!h) {
    const x = cl + 8, b = PH - 3 - (walk % 2 === 1 ? 1 : 0);
    horn(g, x, b, 0, -1);
    limb(g, sx, sy, x - 1, t + 9, "W", "Q"); solid(g, x - 1, t + 13, x, t + 14, "s");
  } else {
    const mx = cx + h[0] + lean, my = t + h[1], n = Math.hypot(h[2], h[3]);
    horn(g, mx, my, h[2], h[3]);
    const at = (d) => [Math.round(mx + (h[2] / n) * d), Math.round(my + (h[3] / n) * d)];
    const [ax, ay] = at(4), [bx, by] = at(8);
    solid(g, ax - 1, ay + 1, ax, ay + 2, "s"); limb(g, sx, t + 10, bx - 1, by + 2, "W", "Q"); px(g, bx - 2, by + 3, "K"); px(g, sx, t + 10, "K");
  }
  return out(g);
}

// ---- everybody else -----------------------------------------------------------
const FW = 26, FH = 26, FCX = 12;
const WHO = {
  man: { shirt: "C", legs: "z", hat: "a", hair: "j", pack: true },
  woman: { shirt: "G", skirt: "a", hat: "q", hair: "a", long: true },
  girl: { kid: true, shirt: "v", skirt: "u", hat: "q", hair: "j", long: true },
  boy: { kid: true, shirt: "f", legs: "a", hat: "G", hair: "a" },
  cooper: { shirt: "U", legs: "a", apron: "D", hat: "D", hair: "i" },
  weaver: { shirt: "P", skirt: "z", apron: "U", scarf: "f", hair: "j", long: true },
  dman: { shirt: "W", vest: "V", legs: "c", hair: "a" },
  dwoman: { shirt: "W", vest: "V", skirt: "D", hair: "j", long: true },
  fiddler: { shirt: "W", vest: "K", legs: "z", hair: "a" },
};
const FPOSE = {
  man: ["walk0", "walk1", "walk2", "walk3", "stand", "fwd", "up", "hat", "fan0", "fan1", "sit", "wave", "lant0", "lant1", "lant2", "lant3", "dark0", "dark1", "dark2", "dark3", "lant", "bend", "nod"],
  woman: ["walk0", "walk1", "walk2", "walk3", "stand", "fwd", "up", "hat", "fan0", "fan1", "sit", "bend", "spoon", "spoon2", "stir0", "stir1", "nod", "pay"],
  girl: ["walk0", "walk1", "walk2", "walk3", "stand", "fwd", "up", "hat", "fan0", "fan1", "sit", "sleep", "ears"],
  boy: ["walk0", "walk1", "walk2", "walk3", "stand", "fwd", "up", "hat", "fan0", "fan1", "sit", "ears"],
  cooper: ["walk0", "walk1", "walk2", "walk3", "stand", "fwd", "lead0", "lead1", "lead2", "lead3", "carrytub0", "carrytub1", "carrytub", "bendtub", "carrypail0", "carrypail1", "carrypail", "bendpail", "carrycloth0", "carrycloth1", "bendcloth", "bendspoons", "bend", "nod", "hold"],
  weaver: ["walk0", "walk1", "walk2", "walk3", "stand", "fwd", "carryrug0", "carryrug1", "bendrug", "bend"],
  dman: ["walk0", "walk1", "walk2", "walk3", "stand", "up", "fan0", "fan1"],
  dwoman: ["walk0", "walk1", "walk2", "walk3", "stand", "up", "upback", "fan0", "fan1"],
  fiddler: ["walk0", "walk1", "walk2", "walk3", "stand", "sit", "play"],
};
const PAIL_ON = ["boy"];
function folk(who, flag, pose, pail) {
  const o = WHO[who], g = grid(FW, FH), kid = !!o.kid, cx = FCX;
  const rain = flag.includes("r"), snow = flag.includes("s"), cold = (snow || flag.includes("c")) && who !== "dman" && who !== "dwoman", wind = flag.includes("w");
  const m = /^(walk|lead|lant|dark|carry[a-z]+)([0-3])$/.exec(pose), base = m ? m[1] : pose, step = m ? +m[2] : -1;
  const bend = base.startsWith("bend"), sit = base === "sit" || base === "play" || base === "sleep";
  const tall = kid ? 15 : 20, trunk = kid ? 4 : 6, legLen = tall - 6 - trunk - (kid ? 0 : 1);
  const drop = bend ? 4 : sit && who !== "fiddler" ? legLen - 2 : 0;
  const t = FH - tall + drop, lean = wind ? 1 : 0;
  const ty = t + (kid ? 6 : 7), ly = ty + trunk;
  const shirt = rain || cold ? (who === "woman" ? "G" : who === "girl" ? "u" : who === "boy" ? "y" : who === "weaver" ? "P" : "X") : o.shirt;
  const edge = shirt === "W" ? "Q" : "a";
  // legs
  const st = base === "walk" || base === "lead" || base === "lant" || base === "dark" || base.startsWith("carry") ? (step === 0 ? [-2, 2] : step === 2 ? [2, -2] : [0, 0]) : [0, 0];
  if (sit && who === "fiddler") { // up on his upturned tub: thighs forward, shins down
    solid(g, cx - 2, ly, cx + 7, ly + 1, o.legs); solid(g, cx + 6, ly + 2, cx + 7, FH - 2, o.legs); solid(g, cx + 6, FH - 1, cx + 9, FH - 1, "A");
  } else if (sit) {
    solid(g, cx - 1, FH - 3, cx + 5, FH - 2, o.skirt || o.legs); solid(g, cx + 5, FH - 2, cx + 7, FH - 1, "A");
    if (o.skirt) solid(g, cx - 4, FH - 2, cx + 4, FH - 1, o.skirt);
  } else if (o.skirt) {
    for (let y = ly; y < FH - 1; y++) { const s = y > ly + 1 ? 1 : 0, b = wind ? Math.round((y - ly) / 3) : 0; hl(g, cx - 3 - s - b, cx + 3 + s, y, o.skirt); }
    solid(g, cx - 2 + st[0], FH - 1, cx - 1 + st[0], FH - 1, "A"); solid(g, cx + 1 + st[1], FH - 1, cx + 2 + st[1], FH - 1, "A");
    if (o.apron) solid(g, cx, ly, cx + 3, FH - 3, o.apron);
  } else {
    for (const [i, x] of [cx - 2, cx + 1].entries()) {
      const up = step === (i ? 3 : 1) ? 1 : 0, kn = bend ? 2 : 0;
      line(g, x, ly, x + st[i] + kn, FH - 2 - up, o.legs); line(g, x + 1, ly, x + 1 + st[i] + kn, FH - 2 - up, o.legs);
      solid(g, x + st[i] + kn, FH - 1 - up, x + 2 + st[i] + kn, FH - 1 - up, "A");
    }
  }
  const bx = cx + lean + (bend ? 3 : 0);
  // trunk
  const half = kid ? 2 : 3;
  solid(g, bx - half, ty, bx + half, ly - 1 + (sit ? 0 : 0), shirt);
  if (o.vest && !rain) solid(g, bx - 1, ty, bx + 1, ly - 1, o.vest);
  if (o.apron) solid(g, bx, ty + 2, bx + half, Math.min(FH - 3, ly + 2), o.apron);
  if (cold) { solid(g, bx - half, ty, bx + half, ty + 1, who === "man" ? "d" : "P"); if (!sit) solid(g, bx - half - 1, ly, bx + half, ly + 1, shirt); }
  if (o.pack && !sit) { solid(g, bx - 7, ty, bx - 4, ty + 5, "B"); solid(g, bx - 7, ty + 2, bx - 4, ty + 2, "D"); px(g, bx - 3, ty + 1, "D"); }
  if (snow) { hl(g, bx - half - 2, bx - half + 1, ty, "N"); hl(g, bx - half - 2, bx - half + 1, ty + 1, "I"); hl(g, bx + half - 1, bx + half + 1, ty, "N"); hl(g, bx + half - 1, bx + half + 1, ty + 1, "I"); }
  // head: a flat face edge, two eyes, a small muted mouth
  const hx = bx + (pose === "nod" || base === "sleep" ? 1 : 0), ht = t + (pose === "nod" ? 2 : base === "sleep" ? 1 : 0);
  const skin = who === "cooper" ? "t" : "s";
  solid(g, hx - 2, ht + 1, hx + 3, ht + (kid ? 5 : 6), skin);
  solid(g, hx - 2, ht, hx + 2, ht, o.hair); solid(g, hx - 3, ht, hx - 3, ht + 4, o.hair); solid(g, hx - 2, ht + 1, hx - 2, ht + (kid ? 2 : 3), o.hair);
  if (o.long) solid(g, hx - 3, ht + 4, hx - 2, ht + (kid ? 7 : 8), o.hair);
  if (wind && o.long) solid(g, hx - 7, ht + 4, hx - 4, ht + 5, o.hair);
  const ey = ht + 3;
  if (base === "sleep") { hl(g, hx - 1, hx, ey, "H"); hl(g, hx + 2, hx + 3, ey, "H"); } // shut: two short soft lines
  else { px(g, hx, ey, "k"); px(g, hx + 2, ey, "k"); }
  px(g, hx + 2, ht + (kid ? 4 : 5), "m"); if (base === "ears") px(g, hx + 1, ht + 4, "m");
  const wearHat = o.hat && base !== "hat" && !rain && !pail;
  if (o.scarf && !rain) { solid(g, hx - 2, ht - 1, hx + 2, ht - 1, o.scarf); solid(g, hx - 3, ht, hx + 3, ht, o.scarf); solid(g, hx - 3, ht + 1, hx - 2, ht + 5, o.scarf); }
  if (wearHat) {
    const brim = o.hat === "q" || o.hat === "a" ? 4 : 3;
    solid(g, hx - 2, ht - 2, hx + 2, ht - 1, o.hat); solid(g, hx - brim, ht, hx + brim, ht, o.hat); if (o.hat === "q") hl(g, hx - 2, hx + 2, ht - 1, "R");
  }
  if (rain && who !== "dman" && who !== "dwoman") { solid(g, hx - 3, ht - 1, hx + 2, ht - 1, shirt); solid(g, hx - 4, ht, hx + 3, ht, shirt); solid(g, hx - 4, ht + 1, hx - 3, ht + 6, shirt); }
  if (pail) { // a small wooden pail upside down: brown, two hoops, the dark rim of its opening, the handle behind
    hl(g, hx - 2, hx + 2, ht - 5, "M"); solid(g, hx - 2, ht - 4, hx + 2, ht - 3, "B"); solid(g, hx - 3, ht - 2, hx + 3, ht, "B");
    hl(g, hx - 2, hx + 2, ht - 3, "D"); hl(g, hx - 3, hx + 3, ht - 1, "D"); hl(g, hx - 3, hx + 3, ht + 1, "K");
    line(g, hx - 4, ht + 1, hx - 5, ht + 3, "K"); px(g, hx - 4, ht + 4, "K");
  }
  // arms and what is in the hand
  const sx = bx, sy = ty + 1, k = kid ? -1 : 0;
  const arm = (x, y, e = true) => limb(g, sx, sy, x, y, shirt, edge, e);
  if (who === "fiddler" && (base === "walk" || base === "stand")) { // the fiddle and bow are in his hands on the way too
    solid(g, sx + 3, sy + 2, sx + 6, sy + 4, "B"); hl(g, sx + 4, sx + 5, sy + 3, "D"); line(g, sx + 7, sy + 2, sx + 9, sy, "D"); line(g, sx + 2, sy + 6, sx + 9, sy + 3, "k"); arm(sx + 7, sy + 1);
  } else if (base === "walk" || base === "stand") { const d = base === "walk" ? [2, 0, -1, 0][step] : 0; arm(sx + d, sy + 5 + k); }
  else if (base === "fwd" || base === "pay") {
    arm(sx + 7 + k, sy + 2);
    if (base === "pay") { // the coin in one hand, the spoon still in the other
      solid(g, sx + 8, sy + 1, sx + 9, sy + 2, "y"); limb(g, sx - 2, sy, sx - 6, sy + 4, shirt, edge); line(g, sx - 5, sy + 6, sx - 5, sy + 9, "h"); solid(g, sx - 6, sy + 9, sx - 4, sy + 10, "h");
    }
  }
  else if (base === "up") arm(sx + 7, sy + 3); // hands held at chest height
  else if (base === "upback") arm(sx - 7, sy + 3);
  else if (base === "wave") { limb(g, sx, sy, sx + 5, sy + 3, shirt, edge, false); limb(g, sx + 5, sy + 3, sx + 6, sy - 1, shirt, edge); } // a bent elbow, the hand by the shoulder
  else if (base === "ears") { // elbows out, a hand over each ear
    for (const [from, elbow, x] of [[sx - 2, hx - 7, hx - 4], [sx + 2, hx + 7, hx + 4]]) { line(g, from, sy + 1, elbow, sy, shirt); line(g, from, sy + 2, elbow, sy + 1, edge); line(g, elbow, sy, x, ht + 4, shirt); solid(g, x - (x < hx ? 1 : 0), ht + 2, x + (x < hx ? 0 : 1), ht + 4, "s"); }
    hl(g, hx + 1, hx + 2, ht + 4, "m");
  }
  else if (base === "hat") { // off the head, held by the brim before the chest
    solid(g, sx - 1, sy + 1, sx + 2, sy + 4, "o"); solid(g, sx, sy + 2, sx + 1, sy + 3, o.hat); hl(g, sx - 2, sx + 3, sy + 4, o.hat); hl(g, sx - 2, sx + 3, sy + 5, "o");
    solid(g, sx - 3, sy + 3, sx - 2, sy + 4, "s"); solid(g, sx + 3, sy + 3, sx + 4, sy + 4, "s");
  }
  else if (base.startsWith("fan")) { // a broad leaf held upright by its stem before the chest, under the chin, swinging to and fro
    const u = base === "fan1" || step === 1 ? 1 : 0;
    const x = sx + 5 + 3 * u;
    line(g, sx + 5, sy + 5, x + 1, sy + 4, "h"); arm(sx + 4, sy + 5);
    hl(g, x + 1, x + 2, sy - 1, "e"); solid(g, x, sy, x + 3, sy + 3, "e"); hl(g, x + 1, x + 2, sy + 4, "e"); solid(g, x + 1, sy, x + 1, sy + 3, "h");
  }
  else if (base === "sit" && who !== "fiddler") arm(sx + 4, sy + 4 + k);
  else if (base === "sleep") arm(sx + 3, sy + 4);
  else if (base === "sit" || base === "play") {
    // the fiddle at the shoulder and chest, the bow across it
    solid(g, sx + 3, sy, sx + 7, sy + 2, "B"); solid(g, sx + 4, sy + 1, sx + 5, sy + 1, "D"); line(g, sx + 7, sy, sx + 10, sy - 2, "D");
    arm(sx + 9, sy - 1); const d = base === "play" ? 3 : 0; line(g, sx + 2 + d, sy + 5, sx + 8 + d, sy - 2, "k"); limb(g, sx - 1, sy + 1, sx + 2 + d, sy + 5, shirt, edge);
  } else if (base === "lant" || base === "dark") {
    const hxx = sx + 7, hyy = sy + 2;
    line(g, hxx + 1, hyy + 1, hxx + 1, hyy + 3, "K"); solid(g, hxx - 1, hyy + 4, hxx + 3, hyy + 4, "K"); solid(g, hxx, hyy + 5, hxx + 2, hyy + 7, base === "lant" ? "L" : "x"); solid(g, hxx - 1, hyy + 8, hxx + 3, hyy + 8, "K"); arm(hxx, hyy);
  } else if (base === "lead" || base === "hold") { // the rope from the halter behind to his hand
    line(g, 0, sy - 3, sx - 6, sy + 5, "E"); line(g, 0, sy - 2, sx - 6, sy + 6, "E"); arm(sx - 5, sy + 4);
  } else if (base === "carrytub" || base === "bendtub" || base === "carrypail" || base === "bendpail" || base === "carrycloth" || base === "bendcloth" || base === "carryrug" || base === "bendrug" || base === "bendspoons") {
    const y = bend ? FH - 6 : sy + 2, x = sx + 4;
    if (base.endsWith("tub")) { solid(g, x, y, x + 5, y + 4, "M"); hl(g, x, x + 5, y + 1, "D"); hl(g, x, x + 5, y + 3, "D"); }
    else if (base.endsWith("pail")) { solid(g, x + 1, y, x + 4, y + 4, "B"); hl(g, x + 1, x + 4, y, "K"); hl(g, x + 1, x + 4, y + 2, "D"); hl(g, x, x + 5, y - 2, "K"); px(g, x, y - 1, "K"); px(g, x + 5, y - 1, "K"); }
    else if (base.endsWith("cloth")) { solid(g, x, y + 1, x + 6, y + 3, "U"); hl(g, x, x + 6, y + 2, "R"); }
    else if (base.endsWith("rug")) { solid(g, x, y - 1, x + 6, y + 3, "D"); hl(g, x, x + 6, y, "U"); hl(g, x, x + 6, y + 2, "z"); }
    else { line(g, x + 1, y + 3, x + 6, y + 3, "h"); line(g, x + 2, y + 1, x + 6, y + 2, "M"); }
    arm(x - 1, y + 2); limb(g, sx - 2, sy, x + 5, y + 3, shirt, edge);
  } else if (bend) arm(sx + 5, FH - 5);
  else if (base === "spoon" || base === "spoon2") { // the spoon stays under the chin
    arm(sx + 6, sy + 4);
    if (base === "spoon") { line(g, sx + 8, sy + 1, sx + 8, sy + 4, "h"); solid(g, sx + 7, sy, sx + 9, sy + 1, "h"); } else { line(g, sx + 8, sy + 4, sx + 11, sy + 4, "h"); solid(g, sx + 11, sy + 3, sx + 13, sy + 5, "h"); }
  } else if (base.startsWith("stir")) {
    const d = base === "stir1" ? 3 : 0; line(g, sx + 7 + d, sy + 5, sx + 10, sy + 8, "h"); solid(g, sx + 9, sy + 8, sx + 11, sy + 9, "h"); arm(sx + 6 + d, sy + 3);
  } else if (base === "nod") {
    arm(sx + 6, sy + 4);
    if (who === "woman") { line(g, sx + 8, sy + 1, sx + 8, sy + 4, "h"); solid(g, sx + 7, sy, sx + 9, sy + 1, "h"); }
  }
  return out(g);
}

// ---- animals and things ------------------------------------------------------
const HW = 34, HH = 24;
function horse(load, pose) {
  const g = grid(HW, HH), step = pose.startsWith("walk") ? +pose[4] : -1, st = step === 0 ? [-2, 2, 2, -2] : step === 2 ? [2, -2, -2, 2] : [0, 0, 0, 0];
  [6, 9, 19, 22].forEach((x, i) => { const up = (step === 1 && i % 3 === 0) || (step === 3 && (i === 1 || i === 2)) ? 2 : 0; line(g, x, 15, x + st[i], HH - 2 - up, i % 2 ? "B" : "D"); line(g, x + 1, 15, x + 1 + st[i], HH - 2 - up, i % 2 ? "B" : "D"); solid(g, x + st[i], HH - 1 - up, x + 2 + st[i], HH - 1 - up, "K"); });
  solid(g, 5, 9, 23, 16, "B"); solid(g, 7, 8, 21, 8, "B"); solid(g, 7, 17, 21, 17, "D");
  line(g, 4, 10, 2, 13, "K"); solid(g, 1, 13, 3, 19, "K");
  if (pose === "graze" || pose === "hob") { for (let i = 0; i < 5; i++) line(g, 20 + i, 10, 25 + i, 17, "B"); solid(g, 26, 17, 31, 20, "B"); solid(g, 29, 20, 32, 22, "M"); px(g, 28, 18, "K"); px(g, 26, 15, "D"); line(g, 22, 9, 28, 16, "K"); if (pose === "hob") line(g, 19, 21, 24, 21, "E"); }
  else { for (let i = 0; i < 5; i++) line(g, 19 + i, 12, 24 + i, 5, "B"); solid(g, 24, 3, 30, 8, "B"); solid(g, 29, 6, 32, 9, "M"); px(g, 27, 5, "K"); px(g, 24, 1, "D"); px(g, 25, 2, "D"); px(g, 26, 1, "D"); line(g, 21, 10, 24, 3, "K"); }
  // the two plain panniers and their load
  solid(g, 6, 5, 9, 8, "F"); solid(g, 6, 10, 14, 16, "q"); hl(g, 6, 14, 10, "D"); for (let x = 7; x < 14; x += 2) { px(g, x, 12, "D"); px(g, x + 1, 14, "D"); } line(g, 8, 8, 10, 10, "D");
  if (load === "t" || load === "p") { solid(g, 6, 5, 9, 9, "M"); hl(g, 6, 9, 6, "D"); solid(g, 11, 6, 14, 9, "M"); hl(g, 11, 14, 7, "D"); }
  if (load === "h") { solid(g, 8, 6, 12, 9, "M"); hl(g, 8, 12, 7, "D"); }
  if (load === "p") { solid(g, 14, 13, 17, 17, "M"); hl(g, 14, 17, 15, "D"); line(g, 14, 11, 15, 12, "K"); line(g, 17, 11, 16, 12, "K"); }
  return out(g);
}
const HPOSE = ["walk0", "walk1", "walk2", "walk3", "stand", "graze", "hob"];
const HI_ = Object.fromEntries(HPOSE.map((n, i) => [n, i]));
const HEN = [
  ["..........rr..", ".........OYYO.", ".........YYkYf", "..O.....OYYYY.", ".OYO....OYYY..", ".OYYOOOOYYYY..", ".OYYYOYYYYYY..", "..OYYYOOYYYY..", "..OOYYYYYYOO..", "....OOOOOO....", "..............", ".............."],
  ["..........rr..", ".........OYYO.", "..O......YYkYf", ".OYO.....YYY..", ".OYYOOOOOYYY..", ".OYYYOYYYYYY..", "..OYYYOOYYYY..", "..OOYYYYYYOO..", "....OOOOOO....", "......f..f....", "......f..f....", ".....ff.ff...."],
  ["..............", "..............", "..O...........", ".OYO..........", ".OYYOOOO......", ".OYYYOYYYOOrr.", "..OYYYOOYYYYO.", "..OOYYYYYYYkY.", "....OOOOOOOYY.", "......f..f...f", "......f..f....", ".....ff.ff...."],
  ["..........rr..", ".........OYYO.", "..O......YYkYf", ".OYO.....YYY..", ".OYYOOOOOYYY..", ".OYYYOYYYYYY..", "..OYYYOOYYYY..", "..OOYYYYYYOO..", "....OOOOOO....", "......f..f....", ".....f....f...", "....ff....ff.."],
];
const NEST = [0, 1].map((k) => {
  const g = grid(20, 8), eggs = k ? [5, 9, 12] : [4, 8, 12];
  for (const x of eggs) { solid(g, x + 1, 1, x + 2, 1, "Y"); solid(g, x, 2, x + 3, 4, "Y"); px(g, x + 1, 2, "N"); px(g, x + 3, 4, "O"); }
  for (let x = 1; x < 19; x++) { px(g, x, 5, x % 2 ? "G" : "e"); px(g, x, 6, "G"); px(g, x, 7, "e"); if (x % 3 === 0) px(g, x, 4, "e"); }
  px(g, 0, 4, "G"); px(g, 1, 3, "G"); px(g, 18, 3, "G"); px(g, 19, 4, "G");
  return out(g);
});
const thing = (w, h, fn) => { const g = grid(w, h); fn(g); return out(g); };
const tub = (water) => thing(10, 8, (g) => {
  hl(g, 2, 7, 0, "h"); hl(g, 0, 9, 1, "h"); hl(g, 2, 7, 1, water ? "v" : "K"); hl(g, 1, 8, 2, water ? "u" : "D"); px(g, 0, 2, "h"); px(g, 9, 2, "h");
  for (let y = 3; y < 8; y++) for (let x = y === 7 ? 1 : 0; x < (y === 7 ? 9 : 10); x++) px(g, x, y, y === 4 || y === 6 ? "a" : x % 3 ? "l" : "M");
});
const TUB = tub(false), TUBWET = tub(true);
const PAIL = thing(7, 10, (g) => { hl(g, 2, 4, 0, "K"); px(g, 1, 1, "K"); px(g, 5, 1, "K"); px(g, 0, 2, "K"); px(g, 0, 3, "K"); px(g, 6, 2, "K"); px(g, 6, 3, "K"); solid(g, 1, 4, 5, 9, "B"); hl(g, 0, 6, 4, "M"); hl(g, 1, 5, 4, "K"); hl(g, 1, 5, 7, "D"); hl(g, 1, 5, 9, "D"); });
const CHURN = thing(7, 12, (g) => { solid(g, 3, 0, 3, 3, "h"); hl(g, 1, 5, 3, "D"); solid(g, 2, 4, 4, 5, "M"); solid(g, 1, 6, 5, 11, "M"); hl(g, 1, 5, 7, "D"); hl(g, 1, 5, 10, "D"); });
// wooden spoons lying flat, one under the other
const SPOONS = [3, 2].map((n) => thing(12, 9, (g) => { for (let i = 0; i < n; i++) { const y = 6 - i * 3, x = i % 2; solid(g, x, y, x + 2, y + 1, "h"); px(g, x + 1, y, "M"); hl(g, x + 3, x + 9, y + 1, "M"); } }));
const CLOTH = [20, 52].map((w) => thing(w, 3, (g) => { solid(g, 0, 0, w - 1, 2, "U"); hl(g, 0, w - 1, 1, "F"); px(g, 2, 2, "R"); px(g, w - 3, 2, "R"); }));
const RUGS = thing(16, 11, (g) => { for (const [y, a, b] of [[8, "D", "D"], [5, "z", "q"], [2, "G", "U"]]) { solid(g, 0, y, 15, y + 2, a); hl(g, 0, 15, y + 1, b); } });
const BAG = thing(8, 9, (g) => { hl(g, 2, 5, 0, "K"); px(g, 1, 1, "K"); px(g, 6, 1, "K"); solid(g, 0, 2, 7, 8, "f"); hl(g, 0, 7, 4, "R"); hl(g, 0, 7, 6, "z"); });
// a sheet hung in soft folds: its top line from topOf, a wavy hem, curving fold lines
const drape = (w, h, topOf) => thing(w, h, (g) => {
  for (let x = 0; x < w; x++) {
    const top = topOf(x), bottom = h - 1 - (x % 8 < 2 ? 1 : 0);
    for (let y = top; y <= bottom; y++) px(g, x, y, (x + Math.round(Math.sin(y / 2)) + 80) % 8 === 4 ? "F" : "U");
    px(g, x, top, "F"); px(g, x, bottom, "F");
  }
});
// over the woven things in the rain, and from the horse's pack down to the ground in a storm
const SHEET = drape(26, 10, (x) => Math.round(8 - 7 * Math.sin((Math.PI * (x + 0.5)) / 26) ** 0.6));
const TARP = drape(36, 18, (x) => Math.round(13 - 12 * (x / 35) ** 1.7 + (x % 12 > 7 ? 1 : 0)));
const LAMP = (ch) => thing(7, 10, (g) => { hl(g, 2, 4, 0, "K"); px(g, 1, 1, "K"); px(g, 5, 1, "K"); solid(g, 1, 2, 5, 3, "K"); solid(g, 2, 4, 4, 7, ch); px(g, 1, 4, "K"); px(g, 5, 4, "K"); px(g, 1, 7, "K"); px(g, 5, 7, "K"); solid(g, 1, 8, 5, 9, "K"); });
const LAMPS = [LAMP("L"), LAMP("x")];
const PACK = thing(12, 8, (g) => { solid(g, 1, 1, 10, 7, "B"); hl(g, 2, 9, 0, "B"); hl(g, 1, 10, 3, "D"); px(g, 5, 4, "E"); px(g, 6, 4, "E"); });
const STOOL = thing(9, 6, (g) => { solid(g, 0, 0, 8, 5, "M"); hl(g, 0, 8, 1, "D"); hl(g, 0, 8, 4, "D"); });
const MARK = thing(12, 11, (g) => { for (const [x, h] of [[0, 2], [4, 4], [8, 5]]) for (let y = -h; y <= h; y++) { const cx = x + (Math.abs(y) < h ? (Math.abs(y) < h / 2 ? 2 : 1) : 0); px(g, cx, 5 + y, "u"); px(g, cx + 1, 5 + y, "N"); } });
const MARKS = thing(8, 9, (g) => { for (const [x, h] of [[0, 2], [4, 4]]) for (let y = -h; y <= h; y++) { const cx = x + (Math.abs(y) < h ? 1 : 0); px(g, cx, 4 + y, "u"); px(g, cx + 1, 4 + y, "N"); } });
const BREATH = thing(6, 4, (g) => { hl(g, 1, 4, 0, "T"); hl(g, 0, 5, 1, "N"); hl(g, 0, 5, 2, "N"); px(g, 0, 1, "T"); px(g, 0, 2, "T"); px(g, 5, 1, "T"); px(g, 5, 2, "T"); hl(g, 1, 4, 3, "T"); });

// the man with the boy asleep on his shoulders
function manBoy(flag, step) {
  const W = FW, H = 36, g = grid(W, H), m = folk("man", flag, `walk${step}`);
  m.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") px(g, x, y + H - FH, ch); }));
  const t = H - 20, cx = FCX;
  // the boy: legs down the man's chest, his head dropped forward onto the man's hat, eyes shut, an arm folded under his chin
  const hy = t - 10;
  solid(g, cx - 3, t - 5, cx + 1, t - 1, "f"); solid(g, cx, hy, cx + 5, hy + 5, "s"); solid(g, cx - 1, hy, cx + 4, hy, "a"); solid(g, cx - 1, hy + 1, cx - 1, hy + 4, "a");
  hl(g, cx + 1, cx + 2, hy + 3, "H"); hl(g, cx + 4, cx + 5, hy + 3, "H"); px(g, cx + 4, hy + 5, "m");
  line(g, cx - 1, t - 4, cx + 2, t - 3, "f"); solid(g, cx + 3, t - 4, cx + 4, t - 3, "s");
  solid(g, cx + 2, t - 1, cx + 4, t, "a"); line(g, cx + 4, t, cx + 5, t + 8, "a"); solid(g, cx + 4, t + 9, cx + 6, t + 9, "A");
  return out(g);
}

// ---- the sheets --------------------------------------------------------------
const art = (frames, o) => ({ frames, pal: TF_PAL, ...o });
const ART = { nest: art(NEST), hen: art(HEN), tub: art([TUB, TUBWET]), pail: art([PAIL]), churn: art([CHURN]), spoons: art(SPOONS), cloth: art([CLOTH[0]]), cloth2: art([CLOTH[1]]), rugs: art([RUGS]), bag: art([BAG]), sheet: art([SHEET]), tarp: art([TARP]), lamp: art(LAMPS), pack: art([PACK]), stool: art([STOOL]), mark: art([MARK], { ring: false }), marks: art([MARKS], { ring: false }), breath: art([BREATH], { ring: false }) };
for (const f of FLAGS) {
  ART[`old${f}`] = art(PPOSE.map((p) => player(true, f, p)));
  ART[`young${f}`] = art(PPOSE.map((p) => player(false, f, p)));
  for (const who of Object.keys(WHO)) {
    ART[who + f] = art(FPOSE[who].map((p) => folk(who, f, p)));
    if (PAIL_ON.includes(who)) ART[`${who}Pail${f}`] = art(FPOSE[who].map((p) => folk(who, f, p, true)));
  }
}
for (const load of ["e", "t", "p", "h"]) ART[`horse${load}`] = art(HPOSE.map((p) => horse(load, p)));
for (const f of FLAGS) ART[`manBoy${f}`] = art([0, 1, 2, 3].map((s) => manBoy(f, s)));
const sprites = lazyArt(ART);

// ---- the story ----------------------------------------------------------------
// one list per part and time of day: the first opens; then: the others follow or take turns
const TABLE = {
  lead: [{ list: ["hen"] }, { list: ["pack"] }, { list: ["pack"] }, { first: "village", list: ["set-off"] }, { list: ["camp"] }, { first: "camp", list: ["hen"] }],
  day: [{ list: ["climb"] }, { first: "climb", list: ["horns"] }, { first: "horns", list: ["fair"] }, { list: ["fair", "dance", "horns"] }, { list: ["down"] }, { list: ["hen"] }],
};
const rowOf = (ctx) => (TABLE[ctx.part] || TABLE.day)[cell(ctx)];
const sceneOf = (ctx) => { const r = rowOf(ctx); return [...(r.first ? [r.first] : []), ...r.list]; };
// what walks along the bottom edge where there is no card for the scene
const WALKS = { lead: ["hen", "cooper", "cooper", "players", "climbers", "climbers"], day: ["climbers", "players", "players", "players", "players", "hen"] };
function weatherOf(ctx) {
  const f = ctx.family, t = ctx.temperature, num = Number.isFinite(t);
  const storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  const cold = snow || (num ? t < 8 : ctx.band === "cold" || ctx.band === "freezing");
  const wind = windOf(ctx) >= 2, fog = f === "fog", hot = num ? t >= 25 : ctx.band === "hot";
  const flag = (rain ? "r" : snow ? "s" : cold ? "c" : "") + (wind ? "w" : "");
  return { storm, rain, snow, cold, wind, fog, hot: hot && !rain && !snow, flag };
}
function planOf(ctx, st = {}, turn = 0) {
  const r = rowOf(ctx), c = cell(ctx);
  const scene = r.first ? (turn === 0 ? r.first : r.list[(turn - 1) % r.list.length]) : r.list[turn % r.list.length];
  const part = ctx.part === "lead" ? "lead" : "day";
  // the cloths are laid out by the morning's first fair; all afternoon they lie there
  const laid = part === "day" && (c === 3 || (c === 2 && !!st.laid));
  return { scene, walk: WALKS[part][c], laid, less: part === "day" && c === 3, dark: c === 0 || c === 5 || c === 4, small: c === 0, ...weatherOf(ctx) };
}

// ---- the stage ------------------------------------------------------------------
const NEEDS = { hen: 180, pack: 220, village: 220, "set-off": 220, camp: 220, climb: 220, horns: 180, fair: 180, dance: 220, down: 220 };
const ROOM = 70;
function cardsFor(run, scene) {
  const all = DECOR.forPass(run.owner).filter((c) => c.room >= ROOM);
  const spot = { w: 150, up: 60 };
  const wide = blankFirst(byTop(all, (c) => c.width >= 300 && c.top < innerHeight * 0.95), spot);
  const other = blankFirst(byTop(all, (c) => c.width >= NEEDS[scene] && c.top < innerHeight * 0.95), spot);
  const card = wide[0] || other[0] || null;
  if (!card) return null;
  const second = other.find((c) => c.el !== card.el) || null;
  return { card, second };
}
const edgeOf = (c) => c.top - (c.cap ? 2 : 0);

// The scenery of one scene: one decoration on its card. data.items: [{ id, sp, f, x (screen), up }], data.back.
const ridge = (w, base, amp, step, seed) => {
  let d = `M0 ${base}`;
  for (let x = 0; x <= w; x += step) { const y = base - Math.round((amp * (0.55 + 0.45 * Math.sin(x / 37 + seed) * Math.cos(x / 83 + seed * 2))) / 2) * 2; d += ` V${y} H${Math.min(w, x + step)}`; }
  return `${d} V${base} Z`;
};
function drawSet(box) {
  const D = box.data, S = sprites(), w = box.w, e = box.h - D.sink, dim = D.dark;
  let svg = "";
  const shape = (d, fill, op, stroke) => `<path d="${d}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-opacity=".8" stroke-width="1"/>`;
  if (D.back === "meadow") {
    if (!D.fog) svg += `<g data-ridges>${shape(ridge(w, e, 46, 6, 1), dim ? "#4a5c86" : "#8fb0d8", 0.3, dim ? "#7f93bd" : "#5f82ae")}${shape(ridge(w, e, 28, 6, 4), dim ? "#33486b" : "#5d80ab", 0.34, dim ? "#61779d" : "#3f5f88")}</g>`;
    const turf = D.snow ? "#eef4fb" : dim ? "#2f5138" : "#6fa64e", rim = D.snow ? "#a9bcd3" : dim ? "#1e3626" : "#477a33";
    svg += `<path data-grass d="M0 ${e + 7} Q2 ${e - 2} 26 ${e - 2} Q${w / 2} ${e - 7} ${w - 26} ${e - 2} Q${w - 2} ${e - 2} ${w} ${e + 7} Z" fill="${turf}" stroke="${rim}"/>`;
    for (let x = 14; x < w - 12; x += 23) svg += `<path d="M${x} ${e + 1}l2 -5 2 5z" fill="${rim}"/>`;
  }
  if (D.back === "rock") {
    let d = `M4 ${e}`;
    const hs = [22, 36, 30, 42, 34, 44, 32, 38, 26];
    hs.forEach((h, i) => { const x = 4 + ((w * 0.86) / hs.length) * i; d += ` L${Math.round(x + 6)} ${e - h} L${Math.round(x + (w * 0.86) / hs.length)} ${e - h + 6}`; });
    let cr = "";
    for (let x = 18; x < w * 0.86; x += 39) cr += `M${x} ${e - 30} l6 9 l-3 7 l5 8 M${x + 17} ${e - 16} l9 3 `;
    svg += `<g data-rock>${shape(`${d} L${Math.round(w * 0.92)} ${e} Z`, dim ? "#474c58" : "#7d756a", 0.5, dim ? "#99a0ad" : "#453f38")}<path d="${cr}" fill="none" stroke="${dim ? "#99a0ad" : "#453f38"}" stroke-opacity=".8" stroke-width="2"/></g><rect x="0" y="${e - 2}" width="${w}" height="6" rx="3" fill="${D.snow ? "#eef4fb" : "#8a7355"}"/>`;
  }
  if (D.back === "track") {
    const a = e - D.y0, b = e - D.y1;
    svg += `<path data-track d="M0 ${a} L${w} ${b} L${w} ${e + 5} L0 ${e + 5} Z" fill="${dim ? "#4d4231" : "#a8875a"}" fill-opacity=".5"/><path d="M0 ${a} L${w} ${b}" stroke="${D.snow ? "#f2f7ff" : dim ? "#8d7a55" : "#7a5c35"}" stroke-width="3"/>`;
    for (let x = 12; x < w; x += 31) svg += `<rect x="${x}" y="${Math.round(a + ((b - a) * x) / w) + 3}" width="5" height="3" fill="#8f8a80"/>`;
    // the first grey behind the ridges
    if (D.grey) svg = `${shape(ridge(w, e, 40, 6, 2), "#b9c2d4", 0.22, "#c7d0e0")}${shape(ridge(w, e, 26, 6, 5), "#2f3f5c", 0.42, "#6a7a99")}${svg}`;
  }
  if (D.back === "street" || D.back === "yard") {
    for (let x = 6; x < w - 8; x += 12) svg += `<rect x="${x}" y="${e - 13}" width="4" height="13" fill="${dim ? "#5a4630" : "#b98a58"}" fill-opacity=".55" stroke="#6a4a2a" stroke-opacity=".7"/>`;
    svg += `<rect x="2" y="${e - 10}" width="${w - 4}" height="2" fill="#6a4a2a" fill-opacity=".6"/><rect x="0" y="${e - 1}" width="${w}" height="4" rx="2" fill="${D.snow ? "#eef4fb" : D.back === "street" ? "#a09a90" : "#a8875a"}"/>`;
  }
  let html = `<svg width="${w}" height="${box.h + 8}" viewBox="0 0 ${w} ${box.h + 8}" style="position:absolute;left:0;top:0" shape-rendering="crispEdges">${svg}</svg>`;
  for (const it of D.items) {
    if (it.hide) continue;
    const sp = S[it.sp], x = Math.round(it.x - box.x - sp.w / 2), y = Math.round(e - (it.up || 0) - sp.h + 2);
    if (it.sp === "lamp" && !it.f && D.dark) html += steadyGlowHtml(74, x + sp.w / 2, y + sp.h / 2);
    html += frameHtml(sp, it.f || 0, x, y, { attrs: `data-item="${it.id}" data-f="${it.f || 0}"` });
  }
  box.el.innerHTML = html;
}
function setOn(X, card, back, extra = {}) {
  const d = X.run.decorate({
    id: "tg-set", zone: "top", h: 60, inset: 2, sink: 8,
    data: { el: card.el, back, sink: 8, items: [], dark: X.P.dark, snow: X.P.snow, fog: X.P.fog, y0: 0, y1: 0, ...extra },
    pick: (cs, dd) => cs.filter((c) => c.el === dd.data.el),
    draw: drawSet, grow: (box) => fadeIn(box, 700), leave: (g) => fadeOut(g, 700),
  });
  X.sets.push(d);
  return d;
}
const redraw = (d) => { if (d && !d.dead) DECOR.redraw(d); };
const put = (d, ...items) => { d.data.items.push(...items); redraw(d); };
const change = (d, id, o) => { const it = d.data.items.find((i) => i.id === id); if (it) { Object.assign(it, o); redraw(d); } };

// ---- people -------------------------------------------------------------------------
const yAt = (X, x) => (X.slope ? X.y - X.slope.y0 - ((X.slope.y1 - X.slope.y0) * (x - X.slope.l)) / X.slope.w : X.y);
const NAMES = { man: "man", woman: "woman", girl: "girl", boy: "boy", cooper: "cooper", weaver: "weaver", dman: "dancer-man", dwoman: "dancer-woman", fiddler: "fiddler" };
const LOOK = (X, el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, glow: 70, sweat: false });
// who is breathed for and who sweats: a puff beside the mouth, ahead of the walker
function lives(X, p) {
  const { run, P, S } = X;
  let was = null, next = 0;
  if (P.cold && p.mouth) follow(run, p.a.el, (pos, el) => {
    const now = performance.now(), pace = was ? Math.min(60, (Math.abs(pos.x - was.x) / Math.max(1, now - was.t)) * 900) : 0;
    was = { x: pos.x, t: now };
    if (now < next || !shown(el)) return;
    next = now + 1300 + Math.random() * 500;
    rise(run, run.stage, S.breath, pos.x + pos.d * (p.mouth[0] + 8), pos.top + p.mouth[1] + 5, { dx: pos.d * (3 + pace), up: 14, ms: 900, clear: true });
  }, 120);
  if (P.hot && p.sweats) follow(run, p.a.el, breather(run, [[6, p.mouth[1] - 10]], { every: 1500, fx: sweat }), 150);
}
function person(X, who, o = {}) {
  const sp = X.S[who + (o.pail ? "Pail" : "") + X.P.flag];
  const a = X.C.actor(sp, o.name || NAMES[who], { cycle: o.cycle || 520, dress: (el) => LOOK(X, el) });
  const kid = !!WHO[who].kid;
  const p = { a, who, i: Object.fromEntries(FPOSE[who].map((n, i) => [n, i])), walk: "walk", mouth: [2 * (FCX + 2) + 1 - FW, 2 * (FH - (kid ? 15 : 20) + (kid ? 4 : 5) + 1) + 1], sweats: ["man", "woman", "girl", "boy"].includes(who) };
  a.el.style.opacity = "0";
  lives(X, p);
  return p;
}
const HERO = { name: "player" }; // written out for the self-test's conformance check
function player_(X, k) {
  const old = k < 2, a = X.C.actor(X.S[(old ? "old" : "young") + X.P.flag], HERO.name, { cycle: 560, dress: (el) => LOOK(X, el) });
  const p = { a, k, i: PI_, walk: "walk", mouth: [2 * (PCX + 2 + (X.P.wind ? 2 : 0)) + 1 - PW, 2 * (PH - 20 + 5 + 1) + 1] };
  a.el.style.opacity = "0";
  a.el.dataset.tgPlayer = k;
  lives(X, p);
  return p;
}
function beast(X, load, name = "horse") {
  const a = X.C.actor(X.S[`horse${load}`], name, { cycle: 640, dress: (el) => LOOK(X, el) });
  const p = { a, i: HI_, walk: "walk" };
  a.el.style.opacity = "0";
  if (X.P.hot) { // the only shade on the top is its own
    const s = a.el.appendChild(document.createElement("div"));
    s.className = "tg-shade";
    Object.assign(s.style, { position: "absolute", left: "8%", width: "72%", bottom: "-2px", height: "7px", borderRadius: "50%", background: "rgba(25,20,30,.4)", pointerEvents: "none" });
  }
  return p;
}
function pose(X, p, name, d = p.a.d) {
  p.a.el.dataset.tgPose = name;
  if (name === "walk") X.C.cycle(p.a, p.i[`${p.walk}0`], 4, p.a.cycle, d);
  else if (name === "carry") X.C.cycle(p.a, p.i[`${p.walk}0`], 2, p.a.cycle / 2, d);
  else X.C.pose(p.a, p.i[name], d);
}
const fade = (X, p, to, ms = 500, delay = 0) => X.C.move(p.a.el, [{ opacity: 1 - to }, { opacity: to }], ms, "linear", delay).then((ok) => { if (ok) p.a.el.style.opacity = String(to); return ok; });
const place = (X, p, x, d = 1, y) => X.C.place(p.a, x, y != null ? y : yAt(X, x), d);
// walk to x (up or down the track where there is one), then stand in `end`
async function go(X, p, x, speed = X.speed, end = "stand") {
  const a = p.a, x0 = a.x, y0 = a.y, y = yAt(X, x), ms = (Math.abs(x - x0) / speed) * 1000, d = Math.sign(x - x0) || a.d;
  if (ms > 30) {
    pose(X, p, p.walk.startsWith("carry") ? "carry" : "walk", d);
    a.x = x; a.y = y;
    if (!(await X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x, y)], ms))) return false;
  }
  if (end) pose(X, p, end, d);
  return true;
}
// in: faded in on the edge at the card's end, walking
async function enter(X, p, to, o = {}) {
  const d = o.d || 1, from = o.from != null ? o.from : d > 0 ? X.l + 14 : X.r - 14;
  place(X, p, from, d);
  pose(X, p, "walk", d);
  const [ok] = await Promise.all([go(X, p, to, o.speed, o.end === undefined ? "stand" : o.end), fade(X, p, 1, 450)]);
  return ok;
}
// out: walks to the card's end and fades while still moving
async function walkOff(X, p, d = 1, speed = X.speed, x) {
  const to = x != null ? x : d > 0 ? X.r - 12 : X.l + 12;
  const ms = (Math.abs(to - p.a.x) / speed) * 1000;
  const [ok] = await Promise.all([go(X, p, to, speed, null), fade(X, p, 0, Math.min(500, ms), Math.max(0, ms - 500))]);
  return ok;
}
// the whole picture goes at once
async function endAll(X, ms = 900) {
  await $(Promise.all([
    ...X.C.actors.filter((a) => +getComputedStyle(a.el).opacity > 0.05).map((a) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms).then((ok) => { if (ok) a.el.style.opacity = "0"; return ok; })),
    ...X.sets.map((d) => DECOR.retire(d).then(() => true)),
  ]).then((r) => r.every(Boolean)));
}
const after = async (X, ms, f) => { await $(X.C.wait(ms)); return f(); };
const all = async (list) => (await Promise.all(list.map((q) => safe(() => q)))).every((r) => r !== false);

// ---- the horns ------------------------------------------------------------------------
// the sound leaves the far end of a horn: it runs on past the card's end, or bends with the wind, or is lost in the fog
function sound(X, p, o = {}) {
  const { run, P, S } = X, tip = tipOf("raised");
  const sp = o.short ? S.marks : S.mark;
  const x = Math.min(innerWidth - 18, p.a.x + p.a.d * (2 * tip[0] + 3 - (PW + 2) + 6)), y = p.a.y - 2 * (PH - tip[1]);
  const m = { dx: P.fog ? 14 : P.wind ? -26 : Math.max(0, Math.min(46, innerWidth - 26 - x)), up: P.wind ? 16 : 20 + (o.waver || 0), ms: P.fog ? 1000 : 1500 };
  rise(run, run.stage, sp, x, y + sp.h / 2, { ...m, hold: 0.6, cls: "tg-mark", clear: true });
  if (P.cold) rise(run, run.stage, S.breath, x - 4, y + 10, { dx: P.wind ? -12 : 14, up: 8, ms: 900, clear: true });
}
async function blowOne(X, p, hold, o = {}) {
  pose(X, p, "raised");
  await $(X.C.wait(250));
  const end = performance.now() + hold;
  for (let i = 0; performance.now() < end; i++) {
    sound(X, p, { short: o.short, waver: o.waver && i < 4 ? (i % 2 ? 14 : -12) : 0 });
    await $(X.C.wait(o.waver && i < 4 ? 260 : 550));
  }
  return true;
}
// swung down from the staff's upright and taken in both hands
async function swingDown(X, list) {
  for (const p of list) pose(X, p, "swing");
  await $(X.C.wait(450));
  for (const p of list) pose(X, p, "low");
  return true;
}
async function standUp(X, list) {
  for (const p of list) pose(X, p, "low");
  await $(X.C.wait(500));
  for (const p of list) pose(X, p, "swing");
  await $(X.C.wait(350));
  for (const p of list) pose(X, p, "stand");
  return true;
}
async function call(X, list) { // one after another, each answering the last
  const rest = (p) => pose(X, p, "low");
  await $(blowOne(X, list[0], 2000));
  rest(list[0]);
  await $(X.C.wait(250));
  for (let i = 1; i < list.length; i++) {
    await $(blowOne(X, list[i], i === 3 ? 2200 : 1300, { short: i < 3, waver: i === 3 }));
    rest(list[i]);
    await $(X.C.wait(250));
  }
  return true;
}
const gapOf = (X) => (!X.wide ? 60 : X.w >= 340 ? 54 : 48);
// the storm: no horn is blown or held out; they are stood upright, mouthpiece up, and the players wait
async function wait_(X, list, ms) {
  for (const p of list) pose(X, p, "swing");
  await $(X.C.wait(400));
  for (const p of list) pose(X, p, "rest");
  await $(X.C.wait(ms));
  return true;
}
async function shoulder(X, list) {
  for (const p of list) pose(X, p, "swing");
  await $(X.C.wait(400));
  for (const p of list) pose(X, p, "stand");
  return true;
}
// the horse walks in, and the sheet runs from its pack down over the wares
async function packHorse(X, x0) {
  const h = beast(X, "h");
  await $(enter(X, h, x0 + 66, { speed: 80, from: X.l + 8 }));
  return true;
}
async function horns(X) {
  const { C, P } = X, set = setOn(X, X.card, P.storm ? "rock" : "meadow");
  const laid = P.laid && X.wide, x0 = X.l + 50;
  if (laid) put(set, ...wares(X, x0), ...woven(X, X.l + 4));
  const n = X.wide ? 4 : 2, gap = laid ? 46 : gapOf(X), front = X.r - (P.fog ? 84 : laid ? 68 : 76);
  const L = Array.from({ length: n }, (_, k) => player_(X, n === 2 && k ? 3 : k));
  const speed = Math.max(54, X.w / 7);
  // with the wares laid out at the left, they come from the right end and never cross them
  if (laid) {
    const coming = all(L.map((p, k) => after(X, ((n - 1 - k) * gap * 1000) / speed, () => enter(X, p, front - k * gap, { speed, d: -1, from: X.r - 14 }))));
    if (P.storm) await $(packHorse(X, x0));
    await $(coming);
    for (const p of L) pose(X, p, "stand", 1);
  } else await $(all(L.map((p, k) => after(X, (k * (gap - 2) * 1000) / speed, () => enter(X, p, front - k * gap, { speed })))));
  await $(C.wait(700));
  if (!P.storm) await $(swingDown(X, L));
  await $(C.wait(600));
  if (X.fogbank) X.fogbank();
  // the family has followed them up: it comes to stand behind the row, out of the way of the horns
  const back = front - (n - 1) * gap - 24, room = back - (X.l + 16);
  const folkList = X.wide && !laid && !P.storm && room >= 40 ? ["girl", "boy", "woman", "man"].slice(0, Math.min(4, Math.floor(room / 24))) : [];
  const F = folkList.map((w) => person(X, w));
  const came = all(F.map((p, i) => after(X, 2200 + i * 500, () => enter(X, p, back - i * 24, { speed: Math.max(34, X.w / 11) }))));
  set.data.beat = 3;
  X.run.stage.dataset.tgBeat = "3";
  if (P.storm) {
    await $(wait_(X, L, 9000));
    await $(came);
    await $(shoulder(X, L));
  } else {
    await $(call(X, L));
    X.run.stage.dataset.tgBeat = "5";
    for (const p of L) pose(X, p, "raised");
    await $(C.wait(300));
    for (let i = 0; i < 5; i++) { for (const p of L) sound(X, p, { short: true }); await $(C.wait(560)); }
    await $(C.wait(300));
    await $(came);
    await $(standUp(X, L));
  }
  X.run.stage.dataset.tgBeat = "6";
  for (const p of F) pose(X, p, "hat");
  await $(C.wait(500));
  pose(X, L[0], "nod", -1); // the oldest nods back to the youngest
  await $(C.wait(700));
  pose(X, L[0], "stand", -1);
  await $(C.wait(300));
  pose(X, L[0], "nod", -1);
  await $(C.wait(700));
  pose(X, L[0], "stand", 1);
  await $(C.wait(500));
  for (const p of F) pose(X, p, "stand");
  await $(all([
    ...L.map((p, k) => after(X, k * 250, () => walkOff(X, p, 1, speed))),
    ...F.map((p, i) => after(X, 900 + i * 300, () => walkOff(X, p, 1, speed))),
  ]));
  await $(endAll(X, 500));
  return true;
}

// ---- the fair and the dancing -----------------------------------------------------------
// the wares where they lie, from x0 (their left end); less: two tubs fewer
function wares(X, x0, o = {}) {
  const { P } = X;
  if (P.storm) return [{ id: "sheet", sp: "tarp", x: x0 + 20 }];
  const list = [
    { id: "cloth", sp: "cloth2", x: x0 + 52 }, { id: "churn", sp: "churn", x: x0 + 8, up: 3 },
    { id: "tub1", sp: "tub", f: P.rain ? 1 : 0, x: x0 + 27, up: 3 }, { id: "pail", sp: "pail", x: x0 + 69, up: 3 }, { id: "spoons", sp: "spoons", x: x0 + 91, up: 3 },
  ];
  if (!P.less) list.push({ id: "tub2", sp: "tub", f: P.rain ? 1 : 0, x: x0 + 48, up: 3 }, { id: "tub3", sp: "tub", f: P.rain ? 1 : 0, x: x0 + 37, up: 15 });
  return list;
}
const woven = (X, x0) => (X.P.storm ? [] : X.P.rain ? [{ id: "woven", sp: "sheet", x: x0 + 28 }] : [
  { id: "cloth-w", sp: "cloth", x: x0 + 20 }, { id: "rugs", sp: "rugs", x: x0 + 13, up: 2 }, { id: "bag", sp: "bag", x: x0 + 34, up: 2 }]);
// the cooper walks to a place with a thing in his arms, stoops, and it stays where his hands leave it
async function lay(X, p, x, kind, items, set, d = 1) {
  p.walk = kind ? `carry${kind}` : "walk";
  await $(go(X, p, x, 70, `bend${kind}`));
  pose(X, p, `bend${kind}`, d);
  await $(X.C.wait(500));
  put(set, ...items);
  pose(X, p, "bend", d);
  await $(X.C.wait(350));
  p.walk = "walk";
  pose(X, p, "stand", d);
  return true;
}
async function fair(X) {
  const { C, P, run } = X, set = setOn(X, X.card, P.storm ? "rock" : "meadow");
  const wide = X.wide, x0 = wide ? X.l + 50 : X.l + 12, by = P.storm ? 16 : 0, cx = x0 + 140 + by, wx = X.l + 4; // by: clear of the horse in a storm
  const first = !P.laid && !P.storm && !P.rain;
  if (P.storm) { put(set, ...wares(X, x0)); await $(packHorse(X, x0)); }
  const cooper = person(X, "cooper"), weaver = wide ? person(X, "weaver") : null;
  if (first) {
    diaryMark(X.D, "laid");
    // the cooper: the cloth first, then tubs, a pail and the churn, the spoons
    const W = wares(X, x0), by = (id) => W.filter((i) => i.id === id);
    cooper.walk = "carrycloth";
    place(X, cooper, X.l + 14, 1); pose(X, cooper, "carry");
    await $(all([fade(X, cooper, 1), go(X, cooper, x0 + 2, 70, "bendcloth")]));
    await $(C.wait(500));
    put(set, ...by("cloth"));
    pose(X, cooper, "stand");
    await $(C.wait(200));
    await $(lay(X, cooper, x0 + 16, "tub", [...by("churn"), ...by("tub1")], set));
    await $(lay(X, cooper, x0 + 36, "tub", by("tub2"), set));
    await $(lay(X, cooper, x0 + 26, "tub", by("tub3"), set));
    await $(lay(X, cooper, x0 + 58, "pail", by("pail"), set));
    await $(go(X, cooper, x0 + 78, 70, "bendspoons"));
    await $(C.wait(600)); put(set, ...by("spoons"));
    pose(X, cooper, "stand");
    if (weaver) {
      weaver.walk = "carryrug";
      place(X, weaver, X.l + 14, 1); pose(X, weaver, "carry");
      await $(all([fade(X, weaver, 1), go(X, weaver, wx + 6, 40, "bendrug")]));
      await $(C.wait(700));
      put(set, ...woven(X, wx));
      pose(X, weaver, "bend"); await $(C.wait(400));
      weaver.walk = "walk";
      await $(go(X, weaver, X.r - 22, 110)); // out of the way: no one stands over the wares
      pose(X, weaver, "stand", -1);
    }
  } else {
    if (!P.storm) put(set, ...wares(X, x0), ...(wide ? woven(X, wx) : []));
    place(X, cooper, cx, -1); pose(X, cooper, "stand", -1);
    const in_ = [enter(X, cooper, cx, { d: -1, from: X.r - 14, speed: 70 })];
    if (weaver) in_.push(enter(X, weaver, X.r - 22, { d: -1, from: X.r - 12, speed: 30 }));
    await $(all(in_));
  }
  await $(go(X, cooper, cx, 60));
  pose(X, cooper, "stand", -1);
  // the family comes by; the mother at the cooper's cloth, beside the spoons
  const names = wide ? ["woman", "boy", "man", "girl"] : ["woman"];
  const F = names.map((w) => person(X, w, w === "boy" ? { pail: true } : {}));
  const mom = F[0], mx = x0 + 110 + by, spots = [mx, cx + 28, cx + 50, cx + 70].map((x) => Math.min(x, X.r - 16));
  await $(all(F.map((p, i) => after(X, i * 550, () => enter(X, p, spots[i], { d: -1, speed: 85 })))));
  await $(C.wait(300));
  if (P.storm) { // the wares are under the sheet: they wait by it
    await $(C.wait(7000));
    await $(endAll(X));
    return true;
  }
  pose(X, mom, "bend", -1);
  await $(C.wait(600));
  change(set, "spoons", { f: 1 }); // she takes one of them: gone from the cloth as it is in her hand
  for (let i = 0; i < 2; i++) { pose(X, mom, "spoon", -1); await $(C.wait(700)); pose(X, mom, "spoon2", -1); await $(C.wait(700)); }
  for (let i = 0; i < 4; i++) { pose(X, mom, i % 2 ? "stir1" : "stir0", 1); await $(C.wait(380)); }
  for (let i = 0; i < 2; i++) { pose(X, mom, "nod", 1); await $(C.wait(450)); pose(X, mom, "spoon", 1); await $(C.wait(300)); }
  // she pays: the two hands meet
  pose(X, mom, "pay", 1);
  pose(X, cooper, "fwd", -1);
  run.stage.dataset.tgBeat = "pay";
  await $(C.wait(1500));
  pose(X, mom, "spoon", 1);
  await $(C.wait(700));
  pose(X, cooper, "stand", -1);
  await $(C.wait(1200));
  await $(endAll(X));
  return true;
}
// two dancers under their joined hands: a man and a woman, each its own figure, their raised hands at one point
async function dance(X) {
  const { C, P, run } = X, set = setOn(X, X.card, P.storm ? "rock" : "meadow");
  const wide = X.w >= 330, fx = X.l + 52;
  put(set, { id: "stool", sp: "stool", x: fx });
  const fiddler = person(X, "fiddler");
  await $(enter(X, fiddler, fx, { speed: 45, from: X.l + 6, end: "stand" }));
  pose(X, fiddler, "sit", 1);
  const centres = wide ? [fx + 82, fx + 174] : [fx + 66, fx + 136];
  const couples = centres.map((c, i) => ({ c: Math.min(c, X.r - 30 - (1 - i) * 66), m: person(X, "dman"), w: person(X, "dwoman") }));
  const girl = X.w >= 340 ? person(X, "girl", { name: "girl" }) : null;
  const gx = Math.min(X.r - 20, centres[1] + 58);
  // the hands meet at c: the man faces right 12 px to its left, the woman left 12 px to its right
  const step = (k, n) => {
    const { c, m, w } = k, s = n % 4 < 2 ? 1 : -1;
    const turned = n % 2 === 1;
    place(X, m, c - s * 14, s); pose(X, m, "up", s);
    if (turned) { place(X, w, c + s * 14, s); pose(X, w, "upback", s); }
    else { place(X, w, c + s * 14, -s); pose(X, w, "up", -s); }
  };
  await $(all([
    // in from the right end: the couple that goes farthest first, so nobody walks through a pair already standing
    ...couples.flatMap((k, i) => [
      after(X, i * 900, () => enter(X, k.m, k.c - 14, { d: -1, speed: 100, from: X.r - 10 })),
      after(X, i * 900 + 450, () => enter(X, k.w, k.c + 14, { d: -1, speed: 100, from: X.r - 10 })),
    ]),
    ...(girl ? [after(X, 2200, () => enter(X, girl, gx, { d: -1, speed: 60, from: X.r - 6 }))] : []),
  ]));
  const play = async (ms) => { for (let t = 0; t < ms; t += 400) { pose(X, fiddler, (t / 400) % 2 ? "play" : "sit", 1); if (t % 1200 === 0) rise(run, run.stage, X.S.marks, fx + 20, X.y - 40, { dx: 10, up: 22, ms: 1200, clear: true }); await $(C.wait(400)); } return true; };
  const turns = async (n) => {
    for (let i = 0; i < n; i++) {
      for (const k of couples) step(k, i);
      if (girl) pose(X, girl, i % 2 ? "stand" : "up", i % 4 < 2 ? 1 : -1);
      run.stage.dataset.tgBeat = "turn";
      await $(C.wait(850));
    }
    return true;
  };
  if (P.hot) {
    await $(all([turns(4), play(3400)]));
    run.stage.dataset.tgBeat = "fan";
    for (let i = 0; i < 9; i++) {
      for (const k of couples) { place(X, k.m, k.c - 29, 1); pose(X, k.m, i % 2 ? "fan1" : "fan0", 1); place(X, k.w, k.c + 29, -1); pose(X, k.w, i % 2 ? "fan1" : "fan0", -1); }
      await $(C.wait(450));
    }
  } else await $(all([turns(11), play(9400)]));
  // the fiddler goes the way he came; his tub stays until he has left
  pose(X, fiddler, "stand", -1);
  await $(walkOff(X, fiddler, -1, 45, X.l + 6));
  await $(endAll(X));
  return true;
}

// ---- the lead-up and the ways up and down ---------------------------------------------------
async function hen(X) {
  const { C, P, run } = X, set = setOn(X, X.card, P.storm ? "rock" : "meadow", P.storm ? {} : { fog: P.fog });
  const nx = X.r - 40;
  put(set, { id: "nest", sp: "nest", x: nx });
  const a = C.actor(X.S.hen, "hen", { dress: (el) => LOOK(X, el) });
  const at = (f, dy = 0) => { C.place(a, nx - 2, X.y - 8 - dy, 1); C.pose(a, f, 1); a.el.dataset.tgPose = ["sit", "stand", "peck", "walk"][f]; };
  at(0);
  await $(C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 700));
  await $(C.wait(2200));
  if (!P.storm) {
    at(1, 4); await $(C.wait(1100));
    for (let i = 0; i < 3; i++) {
      at(2, 4); await $(C.wait(450));
      change(set, "nest", { f: (i + 1) % 2 }); await $(C.wait(350));
      at(1, 4); await $(C.wait(500));
    }
    await $(C.wait(700));
    at(0);
  } else for (let i = 0; i < 3; i++) { await $(C.wait(900)); run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(2px)" }, { transform: "translateY(0px)" }], { duration: 500 }); }
  await $(C.wait(2400));
  await $(endAll(X));
  return true;
}
async function pack(X) {
  const { C, P } = X, set = setOn(X, X.card, "yard");
  const pile = X.l + 40, hx = Math.min(X.r - 40, pile + 112);
  put(set, { id: "pile1", sp: "tub", x: pile - 5 }, { id: "pile2", sp: "tub", x: pile + 11 }, { id: "pile3", sp: "tub", x: pile + 3, up: 12 }, { id: "pilepail", sp: "pail", x: pile + 26 });
  const h = beast(X, "e"), c = person(X, "cooper");
  await $(enter(X, h, hx, { speed: 70, d: -1, from: X.r - 12 }));
  pose(X, h, "stand", 1);
  await $(enter(X, c, pile - 18, { speed: 60 }));
  const bring = async (kind, ids, load) => {
    await $(go(X, c, pile - 12, 80, "bend"));
    pose(X, c, "bend", 1);
    await $(C.wait(450));
    for (const id of ids) change(set, id, { hide: true });
    c.walk = `carry${kind}`;
    pose(X, c, `carry${kind}`, 1);
    await $(C.wait(300));
    await $(go(X, c, hx - 40, 80, `carry${kind}`));
    await $(C.wait(450));
    C.swap(h.a, X.S[`horse${load}`]);
    c.walk = "walk";
    pose(X, c, "fwd", 1);
    await $(C.wait(450));
    return true;
  };
  await $(bring("tub", ["pile3", "pile2"], "t"));
  pose(X, h, "graze", 1); // a mouthful while he fetches the pail: its head stays clear of the load
  await $(C.wait(1600));
  pose(X, h, "stand", 1);
  await $(bring("pail", ["pilepail"], "p"));
  pose(X, c, "stand", 1);
  await $(C.wait(1500));
  await $(endAll(X));
  return true;
}
// the cooper ahead with the rope in his hand, the horse behind him
async function lead(X, c, h, from, to, speed, d = 1) {
  c.walk = "lead";
  place(X, c, from, d); place(X, h, from - d * 48, d);
  await $(all([go(X, c, to, speed, null), go(X, h, to - d * 48, speed, null), fade(X, c, 1), fade(X, h, 1)]));
  return true;
}
async function village(X) {
  const { C } = X;
  setOn(X, X.card, "street");
  const n = X.wide ? 4 : 2, front = X.r - (X.wide ? 118 : 100);
  const L = Array.from({ length: n }, (_, k) => player_(X, n === 2 && k ? 3 : k));
  const kids = [person(X, "girl"), person(X, "boy")];
  const speed = Math.max(48, X.w / 7.5), gap = gapOf(X);
  await $(all([
    ...L.map((p, k) => after(X, (k * (gap - 2) * 1000) / speed, () => enter(X, p, front - k * gap, { speed }))),
    ...kids.map((p, i) => after(X, 800 + i * 500, () => enter(X, p, X.r - (X.wide ? 40 : 36) + i * 22, { d: -1, from: X.r - 10, speed: 60 }))),
  ]));
  for (const p of kids) pose(X, p, "stand", -1);
  if (X.P.storm) {
    await $(wait_(X, L, 7000));
    await $(shoulder(X, L));
  } else {
    await $(swingDown(X, L));
    await $(C.wait(300));
    await $(all([call(X, L), after(X, 500, () => { for (const p of kids) pose(X, p, "ears", -1); return true; })]));
    await $(C.wait(600));
    for (const p of kids) pose(X, p, "stand", -1);
    await $(standUp(X, L));
  }
  await $(C.wait(300));
  await $(endAll(X));
  return true;
}
// the track: a slope along the card, as high as the room above allows
function track(X, up, extra = {}) {
  const rise_ = Math.max(6, Math.min(20, X.card.room - ROOM));
  X.slope = { l: X.card.l, w: X.w, y0: up ? 0 : rise_, y1: up ? rise_ : 0 };
  const set = setOn(X, X.card, "track", extra);
  set.data.y0 = X.slope.y0; set.data.y1 = X.slope.y1;
  redraw(set);
  return set;
}
const lanternGlow = (X, p) => { if (X.P.dark || X.P.fog) X.run.glow(p.a.el, 90, p.a.w / 2 + 18, p.a.h - 18); };
// one behind another up or down the track, from end to end
async function file(X, list, speed, o = {}) {
  const gap = o.gap || 26;
  return all(list.map((p, i) => after(X, ((i * gap + (p.extra || 0)) * 1000) / speed, async () => {
    if (p.c) { // the cooper and his horse, as one
      await $(lead(X, p.c, p.h, X.l + 70, X.r - 12, speed));
      await $(all([fade(X, p.c, 0, 300), fade(X, p.h, 0, 300)]));
      return true;
    }
    place(X, p, X.l + 12, 1);
    pose(X, p, "walk", 1);
    const out_ = (X.r - 12 - p.a.x) / speed;
    await $(all([go(X, p, X.r - 12, speed, null), fade(X, p, 1), after(X, out_ * 1000 - 500, () => X.C.move(p.a.el, [{ opacity: 1 }, { opacity: 0 }], 500).then((ok) => { if (ok) p.a.el.style.opacity = "0"; return ok; }))]));
    return true;
  })));
}
async function setOff(X) {
  const { C } = X;
  track(X, true);
  const speed = Math.max(34, (X.w - 24) / 8);
  const boy = person(X, "boy"), man = person(X, "man"), woman = person(X, "woman"), girl = person(X, "girl"), c = person(X, "cooper"), h = beast(X, "p");
  const walk = async (p, at, upTo) => after(X, at, async () => { await $(enter(X, p, upTo, { speed, from: X.l + 12, end: null })); return true; });
  const mid = X.l + X.w * 0.5;
  // the boy runs ahead and is called back
  await $(all([
    walk(boy, 0, X.l + X.w * 0.78).then(async (ok) => { pose(X, boy, "stand", 1); return ok; }),
    walk(man, 500, mid), walk(woman, 1200, mid - 26), walk(girl, 1900, mid - 50),
    after(X, 1900 + (64 / speed) * 1000, async () => { c.walk = "lead"; await $(lead(X, c, h, X.l + 70, Math.max(X.l + 72, mid - 78), speed)); pose(X, c, "hold", 1); pose(X, h, "stand", 1); return true; }),
  ]));
  pose(X, man, "wave", 1);
  for (const p of [woman, girl]) pose(X, p, "stand", 1);
  X.run.stage.dataset.tgBeat = "call";
  await $(C.wait(600));
  pose(X, boy, "stand", -1);
  await $(C.wait(600));
  await $(go(X, boy, mid + 26, 90));
  pose(X, man, "stand", 1);
  await $(C.wait(700));
  c.walk = "lead";
  await $(all([
    walkOff(X, boy, 1, speed * 1.4), walkOff(X, man, 1, speed * 1.4), walkOff(X, woman, 1, speed * 1.4), walkOff(X, girl, 1, speed * 1.4),
    after(X, 500, () => walkOff(X, c, 1, speed * 1.4)), after(X, 500, () => walkOff(X, h, 1, speed * 1.4, X.r - 60)),
  ]));
  await $(endAll(X, 600));
  return true;
}
async function camp(X) {
  const { C, P } = X, set = setOn(X, X.card, "yard", { back: "none" });
  const x0 = X.l + Math.max(0, Math.min(20, (X.w - 260) / 2));
  const narrow = X.w < 300, k = narrow ? 0.8 : 1;
  const at = (u) => x0 + u * k;
  const h = beast(X, "t"), man = person(X, "man"), woman = person(X, "woman"), girl = person(X, "girl"), boy = person(X, "boy");
  const speed = 55;
  await $(all([
    enter(X, boy, at(218), { speed: speed * 1.4, from: X.l + 14 }),
    after(X, 300, () => enter(X, girl, at(182), { speed: speed * 1.4, from: X.l + 14 })),
    after(X, 800, () => enter(X, woman, at(161), { speed: speed * 1.4, from: X.l + 14 })),
    after(X, 1300, () => enter(X, man, at(100), { speed, from: X.l + 14 })),
    after(X, 1900, () => enter(X, h, at(38), { speed: 40, from: X.l + 20 })),
  ]));
  pose(X, h, "hob", 1);
  // down they sit: the man on his pack, the lantern among them
  put(set, { id: "pack", sp: "pack", x: man.a.x - 2 });
  man.a.y = X.y - 10; place(X, man, man.a.x, 1, X.y - 10); pose(X, man, "sit", 1);
  pose(X, woman, "sit", 1); pose(X, boy, "sit", -1); pose(X, girl, "sit", 1);
  put(set, { id: "lamp", sp: "lamp", x: at(131) });
  await $(C.wait(1200));
  pose(X, girl, "sleep", -1);
  place(X, girl, woman.a.x + 13, -1);
  pose(X, girl, "sleep", -1);
  X.run.stage.dataset.tgBeat = "rest";
  for (let i = 0; i < 4; i++) { await $(C.wait(1200)); pose(X, h, i % 2 ? "hob" : "stand", 1); }
  pose(X, h, "hob", 1);
  await $(C.wait(1200));
  await $(endAll(X, 1200));
  return true;
}
async function climb(X) {
  const { P } = X;
  track(X, true, { grey: true, fog: false });
  const speed = Math.max(34, (X.w - 24) / 8.5);
  const L = ["man", "woman", "girl", "boy"].map((w) => person(X, w));
  L[0].walk = "lant";
  lanternGlow(X, L[0]);
  await $(all([
    file(X, L, speed, { gap: 30 }),
    // the lantern is put out as they come to the top
    after(X, ((X.w - 24) / speed) * 1000 - 2800, () => { L[0].walk = "dark"; pose(X, L[0], "walk", 1); for (const gl of L[0].a.el.querySelectorAll(".glow")) gl.remove(); X.run.stage.dataset.tgBeat = "out"; return true; }),
  ]));
  await $(endAll(X, 600));
  return true;
}
async function down(X) {
  const { C, P } = X;
  track(X, false);
  const speed = Math.max(34, (X.w - 24) / 8);
  const c = person(X, "cooper"), h = beast(X, "h");
  const woman = person(X, "woman"), girl = person(X, "girl");
  const man = X.C.actor(X.S[`manBoy${P.flag}`], "man-with-boy", { cycle: 520, dress: (el) => LOOK(X, el) });
  const mb = { a: man, i: { walk0: 0, walk1: 1, walk2: 2, walk3: 3, stand: 1 }, walk: "walk" };
  man.el.style.opacity = "0";
  const n = X.wide ? 3 : 2, L = Array.from({ length: n }, (_, k) => player_(X, k));
  const list = [{ c, h }, woman, mb, girl, ...L];
  woman.extra = 44; mb.extra = 44; girl.extra = 44; L.forEach((p, k) => { p.extra = 50 + k * 10; });
  await $(file(X, list, speed, { gap: 28 }));
  await $(endAll(X, 600));
  return true;
}
// ---- along the bottom of the screen ---------------------------------------------------------
async function along(X) {
  const { C, P } = X, kind = P.walk, w = innerWidth;
  X.l = -46; X.r = w + 46; X.w = w;
  const speed = Math.max(52, w / 9);
  if (kind === "players") {
    const n = 3, L = [0, 1, 2].map((k) => player_(X, k === 2 ? 3 : k)), front = Math.round(w / 2 + 74);
    await $(all(L.map((p, k) => after(X, (k * 96 * 1000) / speed, () => enter(X, p, front - k * 96, { speed, from: -30 })))));
    await $(C.wait(400));
    if (P.storm) {
      X.run.stage.dataset.tgBeat = "3";
      await $(wait_(X, L, 4000));
      await $(shoulder(X, L));
    } else {
      await $(swingDown(X, L));
      await $(C.wait(400));
      X.run.stage.dataset.tgBeat = "3";
      for (let i = 0; i < n; i++) { await $(blowOne(X, L[i], 1300, { short: i > 0 })); await $(C.wait(350)); }
      await $(standUp(X, L));
    }
    await $(all(L.map((p) => walkOff(X, p, 1, speed, w + 44))));
  } else if (kind === "cooper") {
    const c = person(X, "cooper"), h = beast(X, "p");
    await $(lead(X, c, h, -10, w + 100, speed));
  } else if (kind === "climbers") {
    const L = ["man", "woman", "girl", "boy"].map((m) => person(X, m));
    L[0].walk = "lant";
    lanternGlow(X, L[0]);
    await $(all(L.map((p, i) => after(X, (i * 28 * 1000) / speed, () => enter(X, p, w + 30, { speed, from: -20, end: null })))));
  } else {
    const a = C.actor(X.S.hen, "hen", { cycle: 420, dress: (el) => LOOK(X, el) });
    C.cycle(a, 1, 1, 400, 1);
    C.place(a, -20, X.y, 1);
    const step = (x, ms) => C.move(a.el, [C.at(a, a.x, X.y), C.at(a, x, X.y)], ms).then((ok) => { a.x = x; return ok; });
    for (let x = -20, i = 0; x < w + 40; i++) {
      x += 36;
      C.cycle(a, i % 2 ? 1 : 3, 1, 300, 1);
      await $(step(x, 500));
      if (i % 4 === 3) { C.cycle(a, 2, 1, 300, 1); await $(C.wait(700)); }
    }
  }
  return true;
}

// ---- one sequence -----------------------------------------------------------------------------
const PLAY = { horns, fair, dance, hen, pack, village, "set-off": setOff, camp, climb, down };
async function fairDay(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "tgDate", { turn: {} });
  const key = `${ctx.part}:${cell(ctx)}`, P = planOf(ctx, D.st, D.turn[key] || 0);
  const S = sprites(), on = cardsFor(run, P.scene);
  D.turn[key] = (D.turn[key] || 0) + 1;
  let L, X = { run, ctx, P, S, D, look: LOOKS.of(ctx), sets: [] };
  if (on) {
    // the dancing has a card of its own
    const card = P.scene === "dance" && on.second ? on.second : on.card;
    const w = card.width, room = w >= 300;
    X = { ...X, card, l: card.l, r: card.l + w, w, y: edgeOf(card), wide: room, speed: Math.max(34, w / 11) };
    L = cardLeg(card, 1, 12);
  } else { L = { ...edgeLeg(1, 30), y: innerHeight - 2 }; Object.assign(X, { y: L.y, speed: Math.max(52, innerWidth / 9) }); }
  let fog = null;
  if (P.fog && on && (P.scene === "horns" || P.scene === "village")) X.fogbank = () => {
    if (fog) return;
    fog = document.createElement("div");
    fog.dataset.tg = "fog";
    // one bank over the horns' far ends, where every mark is lost; one at the left end, out of which the climbers come
    for (const [x, up, w, h] of [[X.r - 262, 112, 300, 72], [X.l - 44, 60, 150, 66]]) {
      const b = fog.appendChild(document.createElement("div"));
      Object.assign(b.style, { position: "absolute", left: "0", top: "0", zIndex: "2", pointerEvents: "none", width: `${w}px`, height: `${h}px`, background: "radial-gradient(closest-side, rgba(226,232,240,.72), rgba(226,232,240,.55) 60%, rgba(226,232,240,0))", transform: `translate(${Math.round(x)}px,${Math.round(X.y - up)}px)` });
      run.fx(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 800 });
    }
    run.stage.appendChild(fog);
  };
  try {
    return await castPass(run, { legs: on ? [L] : null, speed: X.speed, cycle: 520 }, async (C) => {
      X.C = C;
      run.stage.dataset.tgScene = on ? P.scene : `walk-${P.walk}`;
      delete run.stage.dataset.tgBeat;
      if (!(await C.wait(200))) return false;
      if (!on) { X.y = innerHeight - 2; return along(X); }
      await PLAY[P.scene](X);
      return true;
    });
  } finally {
    if (fog) fog.remove();
    for (const d of X.sets) if (!d.dead) await DECOR.retire(d);
  }
}

defineSeason({
  id: "targul-de-fete-ro",
  name: "Târgul de fete",
  since: "0.3.7",
  aka: ["Târgul de la Găina"],
  cultures: ["romania"],
  date: DATE.weekdayOnOrAfter(7, 17, 0, 1),
  region: "Transilvania",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: fairDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a horn player", select: '[data-sf-actor="player"]' },
    decor: { name: "the meadow", id: "tg-set", min: 1 },
  },
  internals: { ART, TF_PAL, PPOSE, FPOSE, HPOSE, WHO, FLAGS, TABLE, HOLD, HORN, PH, sceneOf, planOf, weatherOf, tipOf, player, folk, sprites },
});
