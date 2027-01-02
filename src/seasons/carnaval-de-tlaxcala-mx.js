// carnaval-de-tlaxcala-mx: Carnaval de Tlaxcala, Carnival Sunday to Shrove Tuesday (a troupe of catrines, all in black with top hats, pale carved masks and open black umbrellas, dance the old ballroom sets in two facing lines while a small wind band plays; a cat finds a top hat at night, a child learns to cross on the beat, and on Tuesday the hats come off)
//
// One kind of troupe only, the catrines. The umbrellas are costume, drawn here
// with the hand that holds them, and carried in sun and rain alike: no figure
// has the card's own umbrella. Nothing here is sourced for the hours, the
// weather or the little stories; they are the show's own.

// ---- art
const CT_PAL = {
  ...PAL,
  o: "#74769a", K: "#22222c", C: "#34354a", h: "#5c5e82", T: "#1b1b24", k: "#101016", H: "#2c1c14",
  q: "#a86c46", Q: "#83502f", e: "#3a2418", x: "#8c4a38",
  m: "#edbcaa", M: "#a4604c", n: "#d3957f", E: "#5a3024",
  U: "#1e1e28", A: "#3f8a4a", t: "#7a5434", V: "#50526e", S: "#a7a9b8", G: "#6e7088", W: "#e9e6dc", Z: "#b65a46", I: "#f4f7fb",
};
const DW = 36, DH = 32, FEET = 31, OX = 3; // OX: free columns each side, for a tipped umbrella
const CT_ROS = ["#e0433a", "#3f7fe0", "#f2c233", "#3fa95a", "#ee8a2a", "#9a5ad0", "#ea6aa8", "#2fc0b4"];
// The poses of a dancer, by name; every body sheet has them in this order.
const CT_POSES = [
  "walk0", "walk1", "walk2", "walk3", "stand", "bob", "bow", "linkA", "linkB", "front",
  "flare", "frontFlare", "cane", "caneA", "caneB", "caneBow", "nod", "inside", "lift", "hatBow",
  "hatUp", "rest", "fanA", "fanB", "bareA", "bareB", "homeA", "homeB", "reach", "archA",
  "archB", "offer", "maskUp", "push", "open", "button", "holdMask", "tie", "hatHands", "hatRaise",
  "knock", "slip", "slipBow", "take", "stormTurn", "caneHatUp", "caneHatBow", "caneSlip", "caneSlipBow", "caneReach",
  "homeOpenA", "homeOpenB", "side", "linkLow", "snap", "grab", "jugSide", "jugMid", "hatLift", "caneHatLift",
];
const PO = Object.fromEntries(CT_POSES.map((n, i) => [n, i]));
// what each pose is made of: legs (0 stand, 1..4 walk), lean, um (the umbrella), arm (the other arm), face, front, hat, cape
const SPEC = {
  walk0: { legs: 1 }, walk1: { legs: 2, um: "bob" }, walk2: { legs: 3 }, walk3: { legs: 4, um: "bob" },
  stand: {}, bob: { um: "bob" }, bow: { lean: 3, um: "tip" },
  linkA: { legs: 1, um: "spoke", arm: "link" }, linkB: { legs: 3, um: "spoke", arm: "link" },
  front: { front: 1 }, stormTurn: { front: 1, um: "side", cape: 2 }, flare: { cape: 2, legs: 2 }, frontFlare: { front: 1, cape: 2 },
  cane: { um: "cane" }, caneA: { um: "cane", legs: 1 }, caneB: { um: "cane", legs: 3 }, caneBow: { um: "side", lean: 2 },
  nod: { lean: 1, dip: 3, um: "out" }, inside: { um: "inside" }, lift: { um: "high", legs: 2 },
  hatBow: { lean: 2, um: "out", arm: "hatOff", bare: 1 }, hatUp: { arm: "hatOff", bare: 1 },
  rest: { front: 1, um: "none", face: "maskUp" }, fanA: { front: 1, um: "none", face: "maskUp", arm: "fanA", bare: 1 },
  fanB: { front: 1, um: "none", face: "maskUp", arm: "fanB", bare: 1 },
  bareA: { um: "none", legs: 1 }, bareB: { um: "none", legs: 3 },
  homeA: { um: "cane", legs: 1, face: "plain", arm: "carryMask" }, homeB: { um: "cane", legs: 3, face: "plain", arm: "carryMask" },
  reach: { arm: "reach" }, archA: { front: 1, um: "arch", legs: 1 }, archB: { front: 1, um: "arch", legs: 3 },
  offer: { front: 1, um: "none", face: "maskUp", arm: "offer" }, maskUp: { front: 1, um: "none", face: "maskUp" },
  push: { front: 1, um: "none", face: "mask", arm: "push" },
  open: { front: 1, um: "none", face: "plain", arm: "button", hat: 0, shirt: 1 },
  button: { front: 1, um: "none", face: "plain", arm: "button2", hat: 0, shirt: 1 },
  holdMask: { front: 1, um: "none", face: "plain", arm: "holdMask", hat: 0 },
  tie: { front: 1, um: "none", arm: "tie", hat: 0 }, hatHands: { front: 1, um: "none", arm: "hatLow", hat: 0 },
  hatRaise: { front: 1, um: "none", arm: "hatHigh", hat: 0 }, knock: { um: "knock", knock: 1 },
  slip: { slip: 1 }, slipBow: { slip: 1, lean: 3, um: "tip" }, take: { um: "cane", arm: "reachF" },
  caneHatUp: { um: "cane", arm: "hatOff", bare: 1 }, caneHatBow: { um: "cane", lean: 2, arm: "hatOff", bare: 1 },
  caneSlip: { um: "side", slip: 1 }, caneSlipBow: { um: "side", slip: 1, lean: 2 }, caneReach: { um: "side", arm: "reachUp" },
  homeOpenA: { legs: 1, face: "plain", arm: "carryMask" }, homeOpenB: { legs: 3, face: "plain", arm: "carryMask" },
  side: { um: "side" }, linkLow: { legs: 2, um: "trail", arm: "link" }, snap: { um: "tip" }, grab: { um: "none", arm: "reachF" },
  jugSide: { front: 1, um: "none", face: "maskUp", arm: "jugSide" }, jugMid: { front: 1, um: "none", face: "maskUp", arm: "jugMid" },
  hatLift: { arm: "hatLift", bare: 1 }, caneHatLift: { um: "cane", arm: "hatLift", bare: 1 },
};
// One dancer facing right. o: small (the child), low (the umbrella at the chest, back over the shoulder), cold (a
// scarf), wind (1: the cape streams, 2: the umbrella is turned into the wind too), back (the wind comes from behind:
// the cape streams forward, the umbrella leans back into it). → { g, um: the canopy's cells, hat: [x, y] of the rosette }.
function catrinGrid(pose, o = {}) {
  const s = SPEC[pose], g = grid(DW, DH), um = [];
  const P = (x, y, ch) => px(g, x + OX, y, ch), H = (a, b, y, ch) => hl(g, a + OX, b + OX, y, ch);
  const stroke = (a, b, c, d, ch) => line(g, a + OX, b, c + OX, d, ch);
  const small = !!o.small, legH = small ? 3 : 5, torH = small ? 4 : 7;
  const waist = FEET - legH, sh = waist - torH + 1, hb = sh - 1, ht = hb - 4; // the head's rows ht..hb
  const lean = small ? Math.min(2, s.lean || 0) : s.lean || 0, dip = s.dip || (lean >= 3 ? 2 : lean ? 1 : 0), front = !!s.front;
  const legs = s.legs || 0, cape = s.cape != null ? s.cape : o.wind ? 2 : legs ? 1 : 0;
  const dx = (y) => (lean ? Math.round((lean * Math.min(torH, waist - y)) / torH) : 0);
  // legs and shoes
  const step = [[0, 0], [-2, 2], [0, 0], [2, -2], [0, 0]][legs];
  for (let y = waist + 1; y <= FEET; y++) {
    const k = (y - waist) / legH;
    const a = 12 + Math.round(step[0] * k), b = 16 + Math.round(step[1] * k), ch = y === FEET ? "k" : "T";
    H(a, a + (y === FEET ? 2 : 1), y, ch);
    H(b, b + (y === FEET ? 2 : 1), y, ch);
  }
  // cape behind (side) or round (front)
  if (front) {
    const wl = o.wind ? (o.back ? 0 : 5) : cape >= 2 ? 3 : 1, wr = o.wind ? (o.back ? 5 : 0) : wl;
    for (let y = sh; y <= waist + 1; y++) { const k = (y - sh) / (waist + 1 - sh), a = 10 - Math.round(k * wl), b = 19 + Math.round(k * wr); H(a, b, y, "C"); P(a, y, "h"); P(b, y, "h"); }
  } else if (o.wind && o.back) {
    for (let y = sh; y <= waist + 1; y++) {
      const k = (y - sh) / (waist + 1 - sh), x1 = 18 + Math.round(k * 7) + dx(y), lift = y > waist - 1 ? 2 : 0;
      H(13 + dx(y), x1, y - lift, "C");
      P(x1, y - lift, "h");
      if (k > 0.5) P(x1 - 2, y - lift, "h");
    }
  } else {
    const reach = cape >= 2 ? 7 : cape ? 3 : 2;
    for (let y = sh; y <= waist + 1; y++) {
      const k = (y - sh) / (waist + 1 - sh), x0 = 12 - Math.round(k * reach) + dx(y);
      const lift = cape >= 2 && y > waist - 1 ? 2 : 0;
      H(x0, 14 + dx(y), y - lift, "C");
      P(x0, y - lift, "h");
      if (k > 0.5) P(x0 + 2, y - lift, "h");
    }
  }
  // the frock coat, its tails
  for (let y = sh; y <= waist; y++) {
    const d = dx(y);
    if (front) { H(12, 17, y, "K"); if (y > sh && (y - sh) % 2) P(15, y, "S"); }
    else { H(12 + d, 17 + d, y, "K"); if (y > sh && (y - sh) % 2) P(17 + d, y, "G"); }
  }
  if (front) { H(12, 13, waist + 1, "K"); H(16, 17, waist + 1, "K"); H(12, 12, waist + 2, "K"); H(17, 17, waist + 2, "K"); }
  else { H(11, 13, waist + 1, "K"); H(11, 12, waist + 2, "K"); }
  if (s.shirt) for (let y = sh; y <= waist - 1; y++) H(14, y < sh + 3 ? 16 : 15, y, "W");
  if (o.cold) { const d = front ? 0 : dx(sh); H(13 + d, 17 + d, sh, "Z"); P(16 + d, sh + 1, "Z"); P(16 + d, sh + 2, "Z"); }
  // head
  const hx = front ? 0 : dx(ht) + (lean >= 3 ? 1 : 0), top = ht + dip, face = s.face || "mask";
  const x0 = front ? 12 : 14, w = front ? 6 : 5;
  const skin = (y, a, b) => H(a + hx, b + hx, top + y, "q");
  if (!front) { for (let y = 0; y < 4; y++) H(12 + hx, 13 + hx, top + y, "H"); }
  else { for (let y = 0; y < 3; y++) { P(11, top + y, "H"); P(18, top + y, "H"); } }
  for (let y = 0; y < 5; y++) skin(y, x0 + (y === 4 ? 1 : 0), x0 + w - 1 - (y === 4 ? 1 : 0));
  const e1 = front ? 13 : 15, e2 = front ? 16 : 17, mx = front ? 14 : 16;
  if (face === "mask") {
    for (let y = 0; y < 5; y++) H(x0 + hx + (y === 4 ? 1 : 0), x0 + w - 1 + hx - (y === 4 ? 1 : 0), top + y, y === 4 ? "M" : "m");
    for (let y = 0; y < 4; y++) { P(x0 + hx, top + y, "M"); if (front) P(x0 + w - 1 + hx, top + y, "M"); }
    P(e1 + hx, top + 1, "E"); P(e2 + hx, top + 1, "E");
    P(e1 + hx + 1, top + 2, "n");
    P(mx + hx, top + 3, "x"); P(mx + hx + (front ? 1 : 0), top + 3, "x");
    if (!front) H(12 + hx, 13 + hx, top + 1, "M"); // the strap round the back
  } else {
    P(e1 + hx, top + 1, "e"); P(e2 + hx, top + 1, "e");
    if (face === "maskUp") {
      H(14, 15, top + 3, "x"); P(13, top + 2, "Q"); P(16, top + 2, "Q"); // a small closed smile
      // the mask pushed up on the hair, tipped back: only its blank pale edge shows, no eyes and no mouth
      H(x0, x0 + w - 1, top, "H"); H(x0, x0 + w - 1, top - 1, "M"); H(x0 + 1, x0 + w - 2, top - 2, "m"); P(x0, top - 2, "M"); P(x0 + w - 1, top - 2, "M");
    } else { P(mx + hx, top + 3, "x"); if (front) P(mx + 1 + hx, top + 3, "x"); }
    if (face === "maskUp") { /* the mask is over the hair */ }
    else if (front) H(x0, x0 + w - 1, top - 1, "H");
  }
  // the top hat, its flat crown and brim
  const crownH = small ? 6 : 5, hatAt = (cx, by, ch = "K") => {
    for (let y = by - crownH; y < by; y++) H(cx - (small ? 4 : 3), cx + 2, y, ch);
    H(cx - (small ? 4 : 3), cx + 2, by - crownH, "h"); H(cx - (small ? 4 : 3), cx + 2, by - 2, "G");
    H(cx - 5 - (small ? 1 : 0), cx + 4 + (small ? 1 : 0), by, ch);
  };
  const lift = face === "maskUp" ? 2 : 0;
  let brim = top - 1 - lift + (s.slip ? 2 : 0) - (s.knock ? 2 : 0);
  const hcx = (front ? 15 : 16) + hx + (s.knock ? -1 : 0);
  let rose = null;
  if (s.bare) { H(x0 + hx, x0 + w - 1 + hx, top - 1 - lift, "H"); if (!front) H(x0 - 1 + hx, x0 + 2 + hx, top - 2 - lift, "H"); }
  else if (s.hat !== 0) { hatAt(hcx, brim); rose = [hcx + 1, brim - 3]; }
  // arms
  const hand = (x, y) => { H(x, x + 1, y, "q"); H(x, x + 1, y + 1, "Q"); };
  const arm = (ax, ay, bx, by, ex, ey) => {
    const seg = (a, b, c, d) => { stroke(a, b, c, d, "C"); stroke(a, b + 1, c, d + 1, "C"); stroke(a, b, c, d, "h"); };
    if (ex != null) { seg(ax, ay, ex, ey); seg(ex, ey, bx, by); } else seg(ax, ay, bx, by);
    hand(bx, by);
  };
  const sx = (front ? 17 : 15) + (front ? 0 : dx(sh)), lx = front ? 11 : sx - 2, sy = sh + (lean >= 3 ? 1 : 0);
  // the other arm
  const a = s.arm;
  if (a === "link") arm(sx, sy + 1, 21, waist - 2, 18, waist - 1);
  else if (a === "hatOff") { // the hat held before his own chest, so that it covers nobody else
    const cx = 15 + Math.round(lean / 2), by = waist + (small ? 2 : 1), tall = small ? 4 : 5;
    for (let y = by - tall; y < by; y++) { H(cx - 3, cx + 2, y, "K"); P(cx - 4, y, "h"); P(cx + 3, y, "h"); }
    H(cx - 4, cx + 3, by - tall - 1, "h"); H(cx - 5, cx + 4, by, "o"); H(cx - 3, cx + 2, by - 1, "G");
    hand(cx - 2, by - 1);
    rose = [cx + 1, by - 4];
  } else if (a === "hatLift") { hatAt(hcx, top - 5); rose = [hcx + 1, top - 8]; arm(lx, sy, hcx - 6, top - 5, hcx - 7, sy - 2); }
  else if (a === "fanA" || a === "fanB") { const up = a === "fanB" ? 3 : 0; arm(lx, sy, 6, sy + 1 - up, 8, sy + 4); hatAt(6, sy - up); rose = [7, sy - up - 3]; }
  else if (a === "reach") { arm(lx, sy, 7, sy, 9, sy + 3); P(7, sy - 1, "q"); P(7, sy - 2, "q"); }
  else if (a === "reachF") arm(sx, sy + 1, 21, waist - 1);
  else if (a === "reachUp") { arm(sx, sy + 1, 22, sy + 1); P(24, sy, "q"); P(25, sy, "q"); } // one finger under the hat's brim
  else if (a === "jugSide" || a === "jugMid") {
    const mid = a === "jugMid", jx = mid ? 12 : 18, jy = waist - 6;
    JUG[0].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") P(jx + x, jy + y, ch); }));
    if (mid) { arm(11, sy, 11, waist - 2, 9, sy + 3); arm(18, sy, 17, waist - 2, 20, sy + 3); } else arm(sx, sy + 2, 20, waist - 2, 17, waist - 1);
  }
  else if (a === "offer") arm(sx, sy + 1, 23, waist - 2, 20, waist - 1);
  else if (a === "push") arm(sx, sy + 1, 19, top + 1, 21, sy + 2);
  else if (a === "button" || a === "button2") { const by = sy + (a === "button" ? 1 : 3); arm(11, sy, 12, by, 9, sy + 3); arm(18, sy, 16, by + 1, 20, sy + 3); }
  else if (a === "holdMask") {
    arm(11, sy, 10, waist - 2, 9, sy + 2); arm(18, sy, 18, waist - 2, 20, sy + 2);
    for (let y = waist - 3; y <= waist; y++) H(12, 17, y, y === waist ? "M" : "m");
    P(13, waist - 2, "E"); P(16, waist - 2, "E"); H(14, 15, waist - 1, "x");
  } else if (a === "tie") { arm(11, sy, 9, top + 1, 7, sy + 1); arm(18, sy, 19, top + 1, 21, sy + 1); H(10, 11, top + 1, "M"); H(18, 19, top + 1, "M"); }
  else if (a === "hatLow") { hatAt(15, waist - 1); rose = [16, waist - 4]; arm(11, sy, 9, waist - 2, 8, sy + 2); arm(18, sy, 19, waist - 2, 21, sy + 2); }
  else if (a === "hatHigh") { hatAt(15, top - 3); rose = [16, top - 6]; arm(11, sy, 9, top - 5, 6, sy - 1); arm(18, sy, 19, top - 5, 22, sy - 1); }
  else if (a === "carryMask") {
    // at hip height, its hollow back to the viewer: a small oval with a pale rim, the strap in his hand
    for (let y = -4; y <= 0; y++) { const in1 = y === -4 || y === 0 ? 1 : 0; H(4 + in1, 7 - in1, waist + y, "M"); if (!in1) H(5, 6, waist + y, "n"); }
    P(4, waist - 2, "m"); P(4, waist - 1, "m"); P(4, waist - 3, "m");
    arm(lx, sy, 8, waist - 3, 10, sy + 1);
  } else if (!front && s.um === "side") arm(sx, sy + 1, 17, waist - 1);
  else if (!front) arm(lx + 1, sy + 1, lx, waist - 1);
  else if (s.um !== "arch") arm(11, sy, 10, waist - 1);
  // the umbrella and the hand on it
  let u = s.um || "up";
  const turned = o.wind >= 2;
  if (o.low && !(turned && !o.back) && (u === "up" || u === "bob" || u === "high" || u === "knock")) u = u === "bob" || u === "high" ? "lowBob" : "low";
  const canopy = (ax, ay, deg, inside) => {
    const t = (deg * Math.PI) / 180, c = Math.cos(t), n = Math.sin(t), R = small ? 6 : 7;
    for (let y = 0; y < DH; y++) for (let x = -OX; x < DW - OX; x++) {
      const p = (x - ax) * c + (y - ay) * n, q = -(x - ax) * n + (y - ay) * c;
      let on;
      if (inside) { on = Math.abs(p) <= R + 0.4 && q <= 4 - 7 * (p / R) ** 2 && q >= -3 - (Math.round(Math.abs(p)) % 3 ? 0 : 1); } // an upturned bowl, the ribs over its rim
      else on = q >= -0.5 && q <= 4.6 && (p / (R + 0.4)) ** 2 + ((q - 4.6) / 5.1) ** 2 <= 1 && !(q > 3.6 && Math.round(Math.abs(p)) % 4 === 2);
      if (on) { P(x, y, Math.abs(Math.abs(p) - q * 0.9) < 0.6 || (inside && Math.round(Math.abs(p)) % 3 === 0) ? "V" : "U"); um.push([x + OX, y]); }
    }
    P(Math.round(ax + n), Math.round(ay - c), "S");
  };
  const open = (hx1, hy, ax, ay, deg, inside) => {
    const t = (deg * Math.PI) / 180;
    stroke(hx1, hy + 2, Math.round(ax - Math.sin(t) * 4), Math.round(ay + Math.cos(t) * 4), "S");
    canopy(ax, ay, deg, inside);
    P(hx1, hy + 2, "S"); P(hx1 - 1, hy + 2, "S"); // the crook of the handle
  };
  const grip = (hx1, hy, fromX = sx) => { arm(fromX, sy + 1, hx1 - 1, hy, Math.round((fromX + hx1) / 2), hy + 2); };
  const uy = small ? sh + 1 : sh + 1, apex = small ? ht - crownH - 7 : 2;
  const into = turned ? (o.back ? -16 : 22) : 0, ux = turned ? (o.back ? 16 : 21) : 18;
  if (u === "up" || u === "bob") { const up = u === "bob" ? 1 : 0; grip(21, uy - up); open(21, uy - up, ux, apex - up + (turned ? 1 : 0), into); grip(21, uy - up); }
  else if (u === "out") { grip(24, uy); open(24, uy, turned ? ux + 2 : 21, apex + (turned ? 1 : 0), into); grip(24, uy); } // clear of a head that dips
  else if (u === "high") { grip(21, uy - 3); open(21, uy - 3, turned ? ux : 19, Math.max(1, apex - 2), into); grip(21, uy - 3); }
  else if (u === "knock") { grip(21, uy - 1); open(21, uy - 1, 19, apex + 1, -14); grip(21, uy - 1); }
  else if (u === "low" || u === "lowBob") { const up = u === "lowBob" ? 1 : 0; open(19, waist - 2 - up, 8, sh - 6 - up, -42); grip(19, waist - 2 - up); }
  else if (u === "tip" && small) { grip(22, uy + 1); open(22, uy + 1, 24, sh - 9, 30); grip(22, uy + 1); } // off the ground
  else if (u === "tip") { const ax = o.low ? 24 : 26, ay = o.low ? sh - 1 : sh - 6; grip(24, uy + 3, sx); open(24, uy + 3, ax, ay, o.low ? 55 : 48); grip(24, uy + 3, sx); }
  else if (u === "inside") { grip(21, uy - 3); open(21, uy - 3, 20, 5, o.back ? -8 : 8, true); grip(21, uy - 3); }
  else if (u === "spoke") { open(10, waist - 4, 10, apex + 1, -24); grip(10, waist - 4, 12); } // up and out, behind his own head
  else if (u === "trail") { open(10, waist - 3, 3, sh + 1, -68); grip(10, waist - 3, 12); } // low behind him while he passes before his partner
  else if (u === "arch") { grip(21, uy - 2, 18); open(21, uy - 2, 17, apex, -8); grip(21, uy - 2, 18); }
  else if (u === "side") { // upright beside his own outer leg
    const cx = front ? 20 : 9, cy = waist - 2;
    for (let y = cy; y <= FEET; y++) P(cx, y, "S");
    for (let y = cy + 2; y < FEET - 1; y++) { P(cx, y, "U"); P(cx - 1, y, "U"); if (y < FEET - 3) P(cx + 1, y, "V"); }
    P(cx, cy - 1, "S"); P(cx + 1, cy - 2, "S"); P(cx + 2, cy - 1, "S");
    arm(front ? 18 : 12, sy + 1, cx, cy);
  } else if (u === "cane") {
    const cx = front ? 20 : 22, cy = waist - 2;
    grip(cx, cy);
    stroke(cx, cy, cx + 2, FEET, "S");
    for (let y = cy + 2; y < FEET - 1; y++) { const x = cx + Math.round((2 * (y - cy)) / (FEET - cy)); H(x - (y < cy + 5 ? 1 : 0), x + (y < cy + 5 ? 1 : 0), y, "U"); }
    P(cx - 1, cy - 1, "S"); P(cx - 2, cy, "S");
    hand(cx - 1, cy);
  }
  return { g, um, rose: rose && [rose[0] + OX, rose[1]] };
}
// Every pose of a sheet; in the wind twice over: with the wind from the front, then from behind.
const everyPose = (o, f) => (o.wind ? [false, true] : [false]).flatMap((back) => CT_POSES.map((p) => f(p, { ...o, back })));
const catrinSheet = (o) => everyPose(o, (p, q) => out(catrinGrid(p, q).g));
// A rosette of ribbons on the hat's side (an overlay on the outlined grid).
const rosette = (small, colour) => CT_POSES.map((p) => {
  const g = grid(DW + 2, DH + 2), at = catrinGrid(p, { small }).rose;
  if (at) { const [x, y] = [at[0] + 1, at[1] + 1]; hl(g, x, x + 1, y - 1, "R"); hl(g, x - 1, x + 2, y, "R"); hl(g, x, x + 1, y + 1, "R"); px(g, x, y, "n"); px(g, x + 1, y + 2, "R"); px(g, x + 2, y + 3, "R"); }
  return out(g);
});
// Snow on the umbrella's top, drops off its edge (overlays on the outlined grid).
const onUmbrella = (o, drops) => everyPose(o, (p, q) => {
  const g = grid(DW + 2, DH + 2), { um } = catrinGrid(p, q);
  const col = new Map();
  for (const [x, y] of um) { const c = col.get(x) || [y, y]; col.set(x, [Math.min(c[0], y), Math.max(c[1], y)]); }
  for (const [x, [a, b]] of col) {
    if (!drops) { px(g, x + 1, a + 1, "I"); px(g, x + 1, a, "I"); if (x % 2) px(g, x + 1, a + 2, "g"); }
    else if (x % 4 === 1) { px(g, x + 1, b + 3, "v"); px(g, x + 1, b + 4, "g"); }
  }
  return out(g);
});

// ---- the band, the watchers, the woman on the step
const MW = 24, MH = 27;
// A plain person facing right; gust: in the wind hair, hat brim and hems go to the left (-1, it blows in his face) or
// to the right (1, from behind), he himself stands upright. o: shirt, trousers, hat (a colour letter or none), woman, what: the instrument.
function plainFrame(o, f, gust = 0) {
  const g = grid(MW, MH), [P, H, V] = pen(g), walk = f < 4, feet = MH - 1, waist = feet - 6, sh = waist - 6;
  const step = walk ? [[-2, 2], [0, 0], [2, -2], [0, 0]][f] : [0, 0];
  for (let y = waist + 1; y <= feet; y++) {
    const k = (y - waist) / 6, a = 9 + Math.round(step[0] * k), b = 13 + Math.round(step[1] * k);
    const ch = y === feet ? "k" : o.woman ? "q" : o.t;
    H(a, a + (y === feet ? 2 : 1), y, ch); H(b, b + (y === feet ? 2 : 1), y, ch);
  }
  if (o.woman) for (let y = waist; y <= feet - 2; y++) H(9 - Math.floor((y - waist) / 2), 14 + Math.floor((y - waist) / 2), y, o.t);
  for (let y = sh; y <= waist; y++) H(9, 14, y, o.c);
  const tilt = f === 9 ? -2 : f === 10 ? 2 : 0;
  const hx = tilt;
  H(9 + hx, 13 + hx, sh - 6, "H");
  for (let y = sh - 5; y < sh; y++) { H(9 + hx, 10 + hx, y, "H"); H(11 + hx, 13 + hx, y, "q"); }
  P(11 + hx, sh - 4, "e"); P(13 + hx, sh - 4, "e"); H(12 + hx, 13 + hx, sh - 2, "x");
  if (f === 11) { H(12 + hx, 13 + hx, sh - 2, "E"); P(12 + hx, sh - 1, "E"); }
  if (o.woman) { H(7 + hx, 9 + hx, sh - 3, "H"); H(7 + hx, 9 + hx, sh - 2, "H"); }
  if (o.hat) { H(9 + hx, 13 + hx, sh - 8, o.hat); H(9 + hx, 13 + hx, sh - 7, o.hat); H(7 + hx, 15 + hx, sh - 6, o.hat); H(9 + hx, 13 + hx, sh - 7, "a"); }
  if (gust) {
    const far = f % 2, from = (x, n, y, ch) => (gust > 0 ? H(x, x + n, y, ch) : H(x - n, x, y, ch));
    from(gust > 0 ? 15 : 8, far, waist, o.c); // the shirt's hem
    if (o.woman) { for (let y = waist + 1; y <= feet - 2; y++) from(gust > 0 ? 15 : 8, 1 + Math.floor((y - waist) / 2) + (y % 2 ? far : 0), y, o.t); }
    else { from(gust > 0 ? 15 : 8, 0, waist + 2, o.t); from(gust > 0 ? 16 : 8, 0, waist + 3, o.t); }
    const hy = sh - 4; // the hair, over the forehead's top or out behind
    if (gust > 0) H(12 + hx, 14 + hx + far, hy - 1, "H"); else { H((o.woman ? 5 : 7) + hx - far, 8 + hx, hy, "H"); if (o.woman) H(6 + hx, 8 + hx, hy + 1, "H"); }
    if (o.hat) { from(gust > 0 ? 16 + hx : 6 + hx, 1, sh - 7, o.hat); } // the brim bent up on the lee side
  }
  const arm = (ax, ay, bx, by) => { line(g, ax, ay, bx, by, o.c); line(g, ax, ay + 1, bx, by + 1, o.c); H(bx, bx + 1, by, "q"); };
  const playing = f === 4 || f === 5 ? f - 4 : 0;
  if (o.what === "trumpet") {
    const y = sh - 2 + (walk ? 2 : playing);
    H(14, 20, y, "y"); H(15, 18, y + 1, "y"); V(20, y - 1, y + 1, "y"); V(21, y - 2, y + 2, "y");
    arm(12, sh + 1, 15, y + 2); arm(10, sh + 2, 17, y + 2);
  } else if (o.what === "clarinet") {
    const dx = walk ? 0 : playing;
    line(g, 14, sh - 2, 18 + dx, sh + 6, "k"); line(g, 15, sh - 2, 19 + dx, sh + 6, "k"); H(18 + dx, 20 + dx, sh + 7, "k");
    P(16, sh + 1, "S"); P(17 + dx, sh + 3, "S");
    arm(11, sh + 1, 15, sh + 2); arm(10, sh + 3, 16 + dx, sh + 4);
  } else if (o.what === "drum") {
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (x * x + y * y <= 20) P(17 + x, waist - 2 + y, x * x + y * y > 11 ? "Z" : "W");
    arm(11, sh + 1, 13, waist - 5);
    const up = f === 5 ? -3 : 1;
    arm(10, sh + 2, 13, sh + 3 + up); line(g, 14, sh + 3 + up, 16, waist - 4 + up, "l"); H(15, 17, waist - 5 + up, "W");
  } else if (f === 7 || f === 8) {
    arm(11, sh + 1, f === 8 ? 16 : 18, f === 8 ? sh + 2 : sh - 1); arm(10, sh + 2, f === 8 ? 16 : 17, f === 8 ? sh + 3 : sh + 5); // clapping
  } else if (f === 12) { arm(11, sh + 1, 21, sh + 3); arm(10, sh + 2, 19, sh + 5); } // straightening a cape
  else { arm(11, sh + 1, 11 + (walk ? step[0] / 2 : 0), waist); }
  return out(g);
}
const FOLK_N = 13;
const plainSheet = (o) => Array.from({ length: FOLK_N }, (_, f) => plainFrame(o, f));
const windySheet = (o) => [-1, 1].flatMap((gust) => Array.from({ length: FOLK_N }, (_, f) => plainFrame(o, f, gust)));
// Snow on the shoulders, never on a hat.
const shoulders = (frames, row, a, b) => frames.map(() => {
  const g = grid(frames[0][0].length + 2, frames[0].length + 2);
  hl(g, a, a + 1, row, "I"); hl(g, b, b + 1, row, "I");
  return out(g);
});

// ---- scenery (see-through, so that the words behind stay readable)
const SC_PAL = { ...CT_PAL, w: "#d8c3a2", W: "#8a7258", p: "#b9ab94", P: "#8d806c", r: "#a8553a", R: "#8e4730", i: "#15193a", j: "#e8e2c8", f: "#5f4a3a", d: "#2a1c14" };
// The bandstand: two posts and a low pitched roof, w art px wide, and its floor's edge.
function bandstandGrid(w) {
  const h = 31, g = grid(w, h), [P, H, V] = pen(g);
  for (let y = 0; y < 5; y++) H(Math.max(0, 12 - y * 3), Math.min(w - 1, w - 13 + y * 3), y, y === 4 ? "R" : "r");
  H(0, w - 1, 5, "R");
  V(1, 6, h - 1, "W"); V(w - 2, 6, h - 1, "W"); H(0, w - 1, h - 1, "P");
  return out(g);
}
// Plain arcades: arches side by side under a cornice, h art px high.
function arcadeGrid(w, h) {
  const g = grid(w, h), [P, H] = pen(g), bay = 22;
  H(0, w - 1, 0, "W"); H(0, w - 1, 1, "w"); H(0, w - 1, 2, "W");
  for (let x0 = 0; x0 < w; x0 += bay) {
    for (let y = 3; y < h; y++) {
      for (let x = 0; x < bay; x++) {
        const dx = Math.abs(x - bay / 2 + 0.5), arch = y < 11 ? dx < Math.sqrt(Math.max(0, 81 - (11 - y) ** 2)) : dx < 9;
        if (!arch) P(x0 + x, y, x === 0 || x === bay - 1 ? "W" : "w");
        else if (dx > 7.5) P(x0 + x, y, "W");
      }
    }
  }
  return out(g);
}
// The paved ground, PAVE art px deep, so that whoever stands further back has stones under his feet too.
const PAVE = 13;
const paving = (w) => {
  const g = grid(w, PAVE), [P, H] = pen(g);
  for (let y = 0; y < PAVE; y++) H(0, w - 1, y, "p");
  [[0, 0, 3, 5], [3, 3, 4, 7], [7, 7, 5, 9]].forEach(([row, y0, n, every], i) => { H(0, w - 1, row, "P"); for (let x = i * 3; x < w; x += every) for (let y = y0; y < y0 + n; y++) P(x, y, "P"); });
  H(0, w - 1, PAVE - 1, "P");
  return out(g);
};
// The front of the arcade where the watchers shelter from the rain: a tiled roof edge, a cornice, a thin pillar at each side.
function porchGrid(w, h) {
  const g = grid(w, h), [P, H, V] = pen(g);
  for (let y = 0; y < 4; y++) { H(Math.max(0, 2 - y), Math.min(w - 1, w - 3 + y), y, y === 3 ? "R" : "r"); if (y && y < 3) for (let x = 2 + y; x < w - 2; x += 4) P(x, y, "R"); }
  H(0, w - 1, 4, "W"); H(0, w - 1, 5, "w"); H(0, w - 1, 6, "W");
  for (const [a, b] of [[0, 1], [w - 1, w - 2]]) { V(a, 7, h - 1, "W"); V(b, 7, h - 1, "w"); }
  H(2, 4, 7, "w"); H(w - 5, w - 3, 7, "w"); P(2, 8, "w"); P(w - 3, 8, "w");
  H(0, 2, h - 1, "W"); H(w - 3, w - 1, h - 1, "W");
  return out(g);
}
// The doorway: a see-through house front, the door open on a dim room, the step below.
function houseGrid() {
  const g = grid(36, 32), [P, H, V] = pen(g);
  for (let y = 0; y < 4; y++) H(3 - y, 32 + y, y, y === 3 ? "R" : "r");
  for (let y = 4; y < 32; y++) H(1, 34, y, "w");
  V(1, 4, 31, "W"); V(34, 4, 31, "W");
  for (let y = 5; y < 30; y++) H(8, 25, y, "d");
  V(7, 4, 30, "f"); V(26, 4, 30, "f"); H(7, 26, 4, "f");
  H(6, 28, 30, "p"); H(6, 28, 31, "P");
  return out(g);
}
// A table by a window at night.
function windowGrid() {
  const g = grid(22, 18), [P, H, V] = pen(g);
  for (let y = 0; y < 18; y++) H(0, 21, y, "i");
  for (const y of [0, 9, 17]) H(0, 21, y, "f");
  for (const x of [0, 11, 21]) V(x, 0, 17, "f");
  P(4, 3, "j"); P(16, 5, "j"); P(7, 13, "j"); H(15, 16, 2, "j"); H(14, 15, 3, "j"); H(15, 16, 4, "j");
  return out(g);
}
function tableGrid() {
  const g = grid(40, 13), [P, H, V] = pen(g);
  H(0, 39, 0, "l"); H(0, 39, 1, "t"); H(1, 38, 2, "a");
  for (const x of [3, 35]) { V(x, 3, 12, "t"); V(x + 1, 3, 12, "a"); }
  return out(g);
}
// The top hat upside down, its mouth open upward.
const hatUpGrid = () => {
  const g = grid(13, 11), [P, H] = pen(g);
  H(0, 12, 0, "K"); H(2, 10, 0, "k"); H(0, 12, 1, "C");
  for (let y = 2; y < 11; y++) H(2, 10, y, "K");
  H(2, 10, 3, "G"); H(3, 9, 10, "h");
  H(7, 8, 5, "Z"); H(6, 9, 6, "Z"); H(7, 8, 7, "Z"); P(8, 8, "Z"); P(9, 9, "Z"); P(7, 6, "y");
  return out(g);
};
// The mask lying face up, a little tilted: a thick wooden edge at its lower side, carved slits for eyes, and the pale
// strap in an empty loop beside it, so that it is a thing and no head.
const MASK_FLAT = [["..mmmmm......", ".mmmmmmm.WW..", "MmEEmEEmW..W.", "MmmmnmmmM...W", "MnmmxxmmW..W.", ".MnmmmmnM.WW.", "..MMMMMM....."]];
const furled = () => {
  const g = grid(22, 11), [P] = pen(g);
  line(g, 0, 0, 2, 0, "S"); P(0, 1, "S"); P(0, 2, "S");
  line(g, 2, 0, 21, 10, "S");
  for (let i = 5; i <= 17; i++) { const y = Math.round(((i - 2) * 10) / 19); P(i, y - 1, "U"); P(i, y, "U"); P(i, y + 1, "U"); }
  return out(g);
};
// A ginger cat: 0 1 walking, 2 head down, 3 leaping, 4 in the hat (head and ears over the brim, the tail hanging out).
const catFrame = (f) => {
  const g = grid(17, 12), [P, H, V] = pen(g);
  if (f === 4) {
    H(5, 11, 8, "l"); H(4, 12, 9, "l");
    for (let y = 4; y <= 7; y++) H(6, 11, y, "l");
    P(6, 2, "l"); H(6, 7, 3, "l"); P(11, 2, "l"); H(10, 11, 3, "l");
    P(7, 5, "k"); P(10, 5, "k"); H(8, 9, 6, "Z");
    V(2, 9, 11, "l"); H(2, 4, 9, "l");
    return out(g);
  }
  const head = f === 2 ? 5 : 2, up = f === 3 ? 1 : 0;
  for (let y = 5; y <= 8; y++) H(3, 11, y - up, "l");
  H(4, 10, 6 - up, "b"); H(5, 5, 5, "b"); H(8, 8, 5, "b");
  for (let y = head; y <= head + 4; y++) H(10, 14, y, "l");
  P(10, head - 1, "l"); P(14, head - 1, "l"); P(11, head + 1, "k"); P(13, head + 1, "k"); P(12, head + 3, "Z");
  line(g, 3, 5, 1, 1, "l"); line(g, 2, 5, 0, 1, "b");
  const L = f === 1 ? [4, 6, 8, 11] : f === 3 ? [2, 3, 12, 13] : [3, 5, 9, 11];
  for (const x of L) V(x, 9 - up, 11 - up, "b");
  return out(g);
};
// A dog: 0 1 trotting.
const dogFrame = (f) => {
  const g = grid(16, 11), [P, H, V] = pen(g);
  for (let y = 4; y <= 7; y++) H(2, 10, y, "W");
  H(4, 6, 4, "b"); H(4, 5, 5, "b");
  for (let y = 1; y <= 4; y++) H(10, 13, y, "W");
  H(13, 15, 3, "W"); H(13, 15, 4, "W"); P(15, 3, "k"); P(12, 2, "k"); V(10, 1, 4, "b"); V(9, 2, 3, "b");
  V(1, 2, 4, "W"); P(1, 1, "W");
  for (const x of f ? [3, 5, 8, 10] : [2, 6, 7, 11]) V(x, 8, 10, "b");
  return out(g);
};
const RAIL = (() => { const g = grid(46, 11), [P, H, V] = pen(g); H(0, 45, 0, "t"); H(0, 45, 1, "a"); V(1, 2, 10, "a"); V(44, 2, 10, "a"); return out(g); })();
// A furled umbrella leaning: the crook of the handle at the top, the black cloth bound round, the tip on the ground.
const LEANED = (() => {
  const g = grid(7, 12), [P, H] = pen(g);
  // the crook of wood, the cloth bound at its waist, the ferrule; as long as the one in his hand
  H(4, 5, 0, "t"); P(3, 1, "t"); P(5, 1, "t"); P(3, 2, "S");
  [1, 1, 1, 1, 1, 1, 0].forEach((n, i) => { const y = 3 + i; H(3 - n, 3 + n, y, "U"); if (i === 3) H(2, 4, y, "V"); else if (n) P(4, y, "V"); });
  P(3, 10, "S"); P(3, 11, "S");
  return out(g);
})();
const JUG = [["..WW..", ".WSSW.", ".WWWW.", "WWWWWW", "WSSSSW", ".WWWW."]]; // pale clay, so that a hand on it shows
const NOTE = [["...yy", "...y.", "...y.", ".yyy.", "yyyy.", ".yy.."]];
const MARKS = [["y.....y", ".y...y.", ".......", "yy...yy"]];

const art = (frames, o) => ({ frames, pal: CT_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const late = (make, o) => { let f = null; return { get frames() { return f || (f = make()); }, pal: CT_PAL, ...o }; }; // drawn when first needed
const BODY = {}; // body sheets: c (child), L (low), C (cold), 1 (cape in the wind), 2 (umbrella turned into it too)
for (const c of ["", "c"]) for (const L of ["", "L"]) for (const C of ["", "C"]) for (const W of ["", "1", "2"]) BODY[`d${c}${L}${C}${W}`] = { small: !!c, low: !!L, cold: !!C, wind: +W };
const ART = {};
for (const [n, o] of Object.entries(BODY)) ART[n] = late(() => catrinSheet(o));
for (const c of ["", "c"]) {
  CT_ROS.forEach((col, i) => {
    const o = { pal: { ...CT_PAL, R: col, n: "#fff3c4" }, ring: false }, one = (ART[`rose${c}${i}`] = late(() => rosette(!!c, col), o));
    ART[`rose${c}${i}W`] = late(() => [...one.frames, ...one.frames], o);
  });
  for (const L of ["", "L"]) for (const W of ["", "1", "2"]) {
    const o = { small: !!c, low: !!L, wind: +W };
    ART[`snow${c}${L}${W}`] = late(() => onUmbrella(o, false), { ring: false });
    ART[`drip${c}${L}${W}`] = late(() => onUmbrella(o, true), { ring: false });
  }
}
const FOLK = {
  trumpet: { c: "v", t: "a", hat: "l", what: "trumpet" }, clarinet: { c: "A", t: "T", hat: "b", what: "clarinet" }, drum: { c: "W", t: "u", hat: "l", what: "drum" },
  w0: { c: "d", t: "T", hat: "l" }, w1: { c: "y", t: "u", woman: true }, w2: { c: "v", t: "a" }, w3: { c: "A", t: "r", woman: true },
  wife: { c: "W", t: "Z", woman: true },
};
for (const [n, o] of Object.entries(FOLK)) { ART[n] = art(plainSheet(o)); ART[`${n}W`] = late(() => windySheet(o)); }
// a breath in the cold: 10 by 6 px, white with a blue-grey edge
ART.puff = { frames: [[".eee.", "eWWWe", ".eee."]], pal: { e: "#8ea4c0", W: "#f4f8fc" }, ring: false };
ART.folkSnow = over(shoulders(ART.w0.frames, MH - 12, 9, 13));
ART.folkSnowW = over([...ART.folkSnow.frames, ...ART.folkSnow.frames]);
Object.assign(ART, {
  house: { frames: [houseGrid()], pal: SC_PAL, ring: false }, window: { frames: [windowGrid()], pal: SC_PAL, ring: false },
  table: art([tableGrid()]), hatUp: art([hatUpGrid()]), maskFlat: art(MASK_FLAT), furled: art([furled()]),
  cat: art([0, 1, 2, 3, 4].map(catFrame)), dog: art([0, 1].map(dogFrame)), rail: art([RAIL]), leaned: art([LEANED]), jug: art(JUG), note: art(NOTE), noteFog: { ...art(NOTE), pal: { ...CT_PAL, y: "#a9adb4" } }, laugh: art(MARKS),
});
const sprites = lazyArt(ART);
// Scenery as wide as the stage: made once per width.
const SCENERY = new Map();
function scenery(kind, w, h) {
  const key = `${kind}:${w}:${h || 0}`;
  if (!SCENERY.has(key)) SCENERY.set(key, lazyScene(kind, w, h));
  return SCENERY.get(key);
}
const lazyScene = (kind, w, h) => lazyArt({ s: { frames: [kind === "stand" ? bandstandGrid(w) : kind === "arcade" ? arcadeGrid(w, h) : kind === "porch" ? porchGrid(w, h) : paving(w)], pal: SC_PAL, ring: false } })().s;

// ---- the story's choices (pure; the unit tests check them)
const SCENES = [
  // small hours, dawn, morning, afternoon, dusk, night; per day: Sunday, Monday, Shrove Tuesday
  [["hats-on-table"], ["dressing"], ["entry"], ["quadrille", "lancers"], ["quadrille"], ["home-walk"]],
  [["hats-on-table"], ["dressing"], ["to-square"], ["quadrille", "lancers", "rest"], ["lancers"], ["home-walk"]],
  [["hats-on-table"], ["dressing"], ["little-one"], ["quadrille", "lancers", "rest"], ["last-bow"], ["hats-on-table"]],
];
const sceneOf = (ctx) => SCENES[Math.min(2, Math.max(0, ctx.dayIndex || 0))][cell(ctx)];
// The child crosses a beat late until Shrove Tuesday morning is over.
const smallLate = (ctx) => (ctx.dayIndex || 0) < 2;
function weatherOf(ctx) {
  const f = ctx.family, wind = windOf(ctx) >= 2 && f !== "storm";
  return {
    rain: f === "rain", storm: f === "storm", wind, fog: f === "fog",
    cold: f === "snow" || ctx.band === "freezing" || (Number.isFinite(ctx.temperature) && ctx.temperature < 6),
    snow: f === "snow",
    hot: ctx.band === "hot" || (Number.isFinite(ctx.temperature) && ctx.temperature >= 28),
  };
}
// The stage on a card w px wide (pure; px from the card's left): the band, the watchers and the two lines. A faces
// right, B faces left; each line is one straight slant, every next dancer s px nearer the middle and RISE px further
// back, so that partners face each other across the same depth. The lines stay four strides apart even at the back: on
// a narrow card the band and the watchers give up room first. way: the back of the card is the way in and out, so the
// watchers stand in one row at the front; storm: one watcher at the most, and the line of pairs. span: what the
// watchers take at the right; lane: the way round behind a line. null: too narrow, the four along the bottom.
const RISE = 5, DEEP = 20; // px a step further back is higher; the furthest feet
const PAIR = 38, NEXT = 26; // in a storm: partners apart, so that their heads keep a gap in the bow; the next pair
function stageOn(w, { way = false, storm = false } = {}) {
  if (w < 160) return null;
  const n = w >= 300 ? 8 : w >= (storm ? 226 : 200) ? 6 : 4, half = n / 2; // six side by side in a storm need more
  const BANDS = [[["drum", 14]], [["trumpet", 14], ["drum", 36]], [["trumpet", 16], ["clarinet", 36], ["drum", 57]]];
  const edgeOf = (b) => BANDS[b - 1][b - 1][1] + 18, spanOf = (m) => (!m ? 0 : way ? 10 + 14 * m : 16 + 8 * m);
  const need = storm ? half * PAIR + (half - 1) * NEXT + 28 : 2 * (18 + (half - 1) * 18 + 32);
  const fits = [[3, 4], [3, 3], [3, 2], [3, 1], [2, 1], [1, 1], [1, 0]].filter(([, m]) => m <= (storm ? 1 : way ? 3 : 4));
  const [b, many] = fits.find(([k, m]) => edgeOf(k) + spanOf(m) + need <= w) || [1, 0];
  const band = BANDS[b - 1], span = spanOf(many), left = edgeOf(b), right = w - span;
  const watch = Array.from({ length: many }, (_, i) => (way ? { x: w - 11 - 14 * i, up: 1 } : { x: w - 11 - 8 * i, up: i % 2 ? DEEP : 1 }));
  const c = Math.round((left + right) / 2), all = (right - left) / 2 - 18, least = 18 * (half - 1);
  const lane = Math.max(0, Math.min(12, Math.floor(all - 32 - least))), room = all - lane;
  const gap = Math.floor(Math.min(room - least, Math.max(32, Math.min(40, room * 0.38)))), s = Math.min(24, Math.floor((room - gap) / (half - 1)));
  const A = Array.from({ length: half }, (_, j) => c - gap - (half - 1 - j) * s), B = Array.from({ length: half }, (_, j) => c + gap + j * s);
  const upA = A.map((_, j) => j * RISE), upB = B.map((_, j) => (half - 1 - j) * RISE);
  // the pairs of the storm, from left to right
  const next = Math.min(44, Math.floor((right - left - 28 - half * PAIR) / (half - 1))), long = half * PAIR + (half - 1) * next;
  const pairs = Array.from({ length: n }, (_, i) => Math.round((left + right - long) / 2) + Math.floor(i / 2) * (PAIR + next) + (i % 2) * PAIR);
  return { w, n, c, gap, s, band, watch, span, left, right, lane, way, A, B, upA, upB, pairs, child: n === 8 };
}

// ---- the scenes
const $all = async (list) => { if ((await Promise.all(list)).some((v) => v === false)) throw STOP; };
// The wind blows to the right: who faces right has it from behind, the second half of a windy sheet.
const frameOf = (a, name, d) => (typeof name === "number" ? name : PO[name]) + (a.windy && d > 0 ? CT_POSES.length : 0);
const FURLED = { stand: "side", bob: "side", hatLift: "caneHatLift", bow: "caneBow", hatUp: "caneHatUp", hatBow: "caneHatBow", slip: "caneSlip", slipBow: "caneSlipBow", reach: "caneReach" }; // under the arcade in a storm
const pose = (X, a, name, d = a.d) => X.C.pose(a, frameOf(a, (X.furled && (X.caneFront && name === "stand" ? "cane" : FURLED[name])) || name, d), d);
const stepping = (X, a, from, n, ms, d = a.d) => X.C.cycle(a, frameOf(a, from, d), n, ms, d);
// The nearer ones lie over those further back; sink: behind all the others.
const restack = (list) => list.slice().sort((a, b) => a.y - b.y).forEach(front);
const sink = (a) => { const first = a.el.parentNode.querySelector('[data-sf-actor="catrin"]'); if (first !== a.el) a.el.parentNode.insertBefore(a.el, first); };
const front = (a) => a.el.parentNode.appendChild(a.el);
// On to (x, y) in ms, the legs moving; frames [from, n] or two named poses.
async function go(X, a, x, y, ms, frames = "walk", end = "stand", d) {
  const dir = d || Math.sign(x - a.x) || a.d;
  if (frames === "walk") stepping(X, a, "walk0", 4, 640, dir);
  else if (Array.isArray(frames)) stepping(X, a, frames[0], frames[1], 520, dir);
  else stepping(X, a, frames + "A", 2, 520, dir);
  const x0 = a.x, y0 = a.y;
  a.x = x; a.y = y;
  await $(X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x, y)], ms));
  if (end) pose(X, a, end, dir);
  return true;
}
const walkTime = (a, x, y, speed) => (Math.hypot(x - a.x, y - a.y) / speed) * 1000;
const fadeIn2 = (X, a, ms = 500, delay = 0) => { a.el.style.opacity = "0"; return X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms, "linear", delay).then((ok) => { if (ok) a.el.style.opacity = "1"; return ok; }); };
const fadeAway = (X, a, ms = 500, delay = 0) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms, "linear", delay);
const CATRIN = { name: "catrin" }; // written out for the self-test's conformance check
// In the cold a puff leaves the mouth beside the face now and then and drifts off the way the person looks; a
// walker's travels ahead at his own pace, so that he does not walk into it. A puff that would lie on someone else's
// face is not let out. at: [dx, dy] of the puff's middle from the figure's middle and top, beside the mouth.
function breathes(X, a, at) {
  if (!(X.P.cold || X.P.snow)) return;
  const all = X.breath || (X.breath = []), me = { a, at, pos: null };
  all.push(me);
  let next = performance.now() + Math.random() * 900, last = null;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, now };
    me.pos = pos;
    if (now < next || a.indoor || !shown(a.el)) return;
    const [dx, dy] = at, pace = was && now > was.now ? Math.min(60, (Math.abs(pos.x - was.x) / (now - was.now)) * 900) : 0;
    const cx = pos.x + pos.d * dx, cy = pos.top + dy, ex = cx + pos.d * (6 + pace);
    // another's face: 9 px to each side of the middle, from 9 px above the mouth to 4 below
    const onFace = all.some((o) => o !== me && o.pos && shown(o.a.el) && Math.max(cx, ex) + 5 > o.pos.x - 7 && Math.min(cx, ex) - 5 < o.pos.x + 11
      && cy + 3 > o.pos.top + o.at[1] - 9 && cy - 6 < o.pos.top + o.at[1] + 4);
    if (onFace) return;
    next = now + 1300 + Math.random() * 500;
    const el = frameEl(X.S.puff, 0, cx - X.S.puff.w / 2, cy - X.S.puff.h / 2);
    X.run.stage.appendChild(el);
    X.run.fx(el, [{ transform: "translate(0px,0px)", opacity: 0.95 }, { transform: `translate(${pos.d * (6 + pace)}px,-3px)`, opacity: 0 }], { duration: 900, fill: "forwards" })
      .finished.then(() => el.remove(), () => el.remove());
  }, 150);
}
// A dancer: k its number (0..7, its rosette), the child the eighth.
function dancer(X, k, { child = false } = {}) {
  const { C, S, run, P, look } = X, c = child ? "c" : "", L = X.low ? "L" : "", W = P.wind ? "1" : "";
  const a = C.actor(S[`d${c}${L}${P.cold ? "C" : ""}${W}`], CATRIN.name, { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, sweat: false });
    run.wear(el, S[`rose${c}${k}${W && "W"}`], null, null, "rose");
  } });
  a.el.dataset.n = k;
  if (child) a.el.dataset.child = "";
  a.k = k;
  a.kind = c + L + (P.cold ? "C" : "");
  a.windy = P.wind;
  a.over = c + L; // which overlays fit
  a.gust = W;
  pose(X, a, "stand", 1);
  breathes(X, a, [16, child ? 49 : 39]);
  return a;
}
// What the weather lays on an open umbrella.
function weatherOn(X, a) {
  const { P, S, C } = X;
  if (P.snow && !P.storm) a.snow = C.wear(a, S[`snow${a.over}${a.gust}`], "umsnow");
  if (P.rain) C.wear(a, S[`drip${a.over}${a.gust}`], "drops");
}
function shake(X, list) {
  for (const a of list) if (a.snow) { a.snow.remove(); a.snow = null; a.strips = a.el.querySelectorAll("img.st"); puff(X.run, a.x + a.d * 14, a.y - 44, { n: 5, spread: 10, colour: "#eef4fa" }); }
}
// The capes and umbrellas turn into the wind: the head dancer nods, the others with him.
async function intoWind(X, list) {
  const { C, S } = X;
  for (const name of ["nod", "stand", "nod"]) { pose(X, list[0], name); await $(C.wait(name === "nod" ? 550 : 300)); }
  for (const a of list) {
    pose(X, a, "stand");
    a.gust = "2";
    C.swap(a, S[`d${a.kind}2`]);
    for (const img of a.el.querySelectorAll('[data-look="umsnow"], [data-look="drops"]')) img.remove();
    a.snow = null;
    a.strips = a.el.querySelectorAll("img.st");
    weatherOn(X, a);
  }
  await $(C.wait(600));
  const one = list.find((a) => a.side === "B" && a.j === 0); // at the back end of his line, the free middle beside him
  front(one);
  pose(X, one, "inside");
  await $(C.wait(2200));
  pose(X, one, "snap"); // pushed forward into the wind, it snaps back
  await $(C.wait(700));
  pose(X, one, "stand");
  restack(list);
  return true;
}
// A plain person's frame: in the wind the second half of the sheet when it comes from behind (it blows to the right).
const fpose = (X, a, f, d = a.d) => X.C.pose(a, f + (a.windy && d > 0 ? FOLK_N : 0), d);
const fcycle = (X, a, f, n, ms, d = a.d) => X.C.cycle(a, f + (a.windy && d > 0 ? FOLK_N : 0), n, ms, d);
const GREY = "grayscale(1) contrast(0.7) brightness(1.45)"; // pale but solid, the faces still to be seen
function folk(X, name, x, y, d, dress) {
  const { C, S, run, look, P } = X;
  const W = P.wind ? "W" : "", a = C.actor(S[name + W], ["trumpet", "clarinet", "drum"].includes(name) ? "band" : name === "wife" ? "wife" : "watcher", { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, sweat: name !== "drum", strips: { snow: S[`folkSnow${W}`] } });
    if (P.fog) el.style.filter = GREY; // pale and grey in the fog, so that the rosettes are the colour
  } });
  a.el.dataset.who = name;
  a.windy = P.wind;
  C.place(a, x, y, d);
  fpose(X, a, 6, d);
  breathes(X, a, [17, 27]);
  return a;
}
function prop(X, sp, name, x, y, d = 1, frame = 0) {
  const a = X.C.actor(sp, name);
  X.C.place(a, x, y, d);
  X.C.pose(a, frame, d);
  return a;
}
// The square behind: the paving, the arcades at its far edge and the bandstand's roof over the band.
function ground(X, w, cx) {
  const a = prop(X, scenery("paving", Math.ceil(w / 2)), "paving", cx, X.y + 5);
  a.el.fl.style.opacity = X.P.fog ? "0.45" : "0.75";
  fadeIn2(X, a, 600);
  return a;
}
function square(X, o = {}) {
  const { st, x, y, P } = X, w = st.w;
  const h = X.low ? 14 : P.storm ? 31 : 24, aw = P.storm || P.rain ? Math.floor(w / 2) : Math.floor(w / 2) - 20;
  const tint = (a, v) => { a.el.fl.style.opacity = String(P.fog ? v * 0.7 : v); if (P.fog) a.el.fl.style.filter = "grayscale(1)"; fadeIn2(X, a, 600); };
  tint(prop(X, scenery("arcade", aw, h), "arcade", x(w - aw), y - DEEP), 0.45);
  ground(X, w, x(w / 2));
  const bw = o.wide ? Math.floor((o.wide - 2) / 2) : Math.floor((st.band[st.band.length - 1][1] + 18) / 2);
  tint(prop(X, scenery("stand", bw), "bandstand", x(bw), y), 0.85);
}
// The watchers at the edge; in the rain the arcade's front goes up over them, its pillars beside them.
function watchers(X, d) {
  const { st, x, y, P } = X;
  const list = st.watch.map((p, i) => folk(X, `w${i}`, x(p.x), y - p.up, d));
  list.forEach((a) => fadeIn2(X, a, 600));
  restack(list);
  if (st.way) list.forEach((a) => { a.el.style.zIndex = "1"; }); // the troupe goes by behind them
  if (P.rain && list.length) {
    const a = prop(X, scenery("porch", Math.floor(st.span / 2), 39), "porch", x(st.w - st.span / 2), y);
    fadeIn2(X, a, 600);
  }
  return list;
}
// The band in its places and the watchers.
function people(X) {
  const { st, x, y } = X;
  const band = X.band = st.band.map(([n, bx]) => folk(X, n, x(bx), y - 1, 1));
  band.forEach((a) => fadeIn2(X, a, 600));
  return { band, watch: watchers(X, -1) };
}
// The band plays on until the scene ends: the drum beats, notes rise.
function playOn(X, band, quick) {
  const { C, S, run, P } = X;
  band.forEach((a) => fcycle(X, a, 4, 2, quick && a.el.dataset.who === "clarinet" ? 360 : 900, 1));
  let n = 0;
  const note = async () => {
    const who = quick ? band.find((a) => a.el.dataset.who === "clarinet") || band[0] : band[n % band.length];
    while (!C.halted && !run.dead && X.playing) {
      const a = quick ? who : band[n % band.length];
      rise(run, run.stage, P.fog ? S.noteFog : S.note, a.x + 16, a.y - 40, { dx: 8, up: 16, ms: 1200, clear: true });
      n++;
      if (!(await C.wait(quick ? 450 : 1200))) return;
    }
  };
  X.playing = true;
  note().catch(() => {});
}
const restBand = (X, band) => { X.playing = false; band.forEach((a) => fpose(X, a, 6, 1)); };
const clap = (X, watch) => watch.forEach((a) => fcycle(X, a, 7, 2, 480, -1));
const stillWatch = (X, watch) => watch.forEach((a) => fpose(X, a, 6, -1));
// The dancers at their places, facing. In a storm: one line of pairs along the arcade, the umbrellas furled.
function lineUp(X) {
  const { st, x, y, P } = X, half = st.n / 2;
  const places = [];
  if (P.storm) {
    st.pairs.forEach((v, i) => places.push({ x: x(v), y, d: i % 2 ? -1 : 1, side: i % 2 ? "B" : "A", j: i % 2 ? (i - 1) / 2 : half - 1 - i / 2 }));
  } else {
    st.A.forEach((v, j) => places.push({ x: x(v), y: y - st.upA[j], d: 1, side: "A", j }));
    st.B.forEach((v, j) => places.push({ x: x(v), y: y - st.upB[j], d: -1, side: "B", j }));
  }
  return places;
}
function troupe(X, places) {
  const { C, P, st } = X;
  // back row first, so the near ones lie over them
  const M = places.map((p, i) => ({ p, i })).sort((a, b) => a.p.y - b.p.y).map(({ p, i }) => {
    const child = st.child && p.side === "B" && p.j === st.n / 2 - 1;
    const a = dancer(X, child ? 7 : i < 7 ? i : 3, { child });
    Object.assign(a, { home: p, side: p.side, j: p.j, child });
    C.place(a, p.x, p.y, p.d);
    pose(X, a, "stand", p.d);
    if (!P.storm) weatherOn(X, a);
    return a;
  });
  const of = (side, j) => M.find((a) => a.side === side && a.j === j);
  return { M, A: Array.from({ length: st.n / 2 }, (_, j) => of("A", j)), B: Array.from({ length: st.n / 2 }, (_, j) => of("B", j)), child: M.find((a) => a.child) };
}
const standAll = (X, M, name, d) => M.forEach((a) => pose(X, a, name, d || a.d));
async function bow(X, T, ms = 1500) {
  standAll(X, T.M, "bow");
  shake(X, T.M);
  await $(X.C.wait(ms));
  standAll(X, T.M, "stand");
  return true;
}
// Arrive: the whole picture comes up together (in fog the two lines walk out of it from both ends).
async function arrive(X, T) {
  const { C, P, st } = X;
  if (P.fog && !P.storm) {
    await $all(T.M.map((a) => {
      const from = a.x - a.d * (st.lane + 6); // clear of the band and the watchers
      C.place(a, from, a.y);
      fadeIn2(X, a, 1100);
      return go(X, a, a.home.x, a.y, 1300, "walk", "stand", a.d);
    }));
  } else await $all(T.M.map((a) => fadeIn2(X, a, 600)));
  return true;
}
const slowBeat = async (X, T, beats) => {
  for (let i = 0; i < beats; i++) { standAll(X, T.M, i % 2 ? "stand" : "bob"); await $(X.C.wait(600)); }
  standAll(X, T.M, "stand");
  return true;
};
// In a storm the dance is bows and turns in place along the arcade.
async function turnInPlace(X, T) {
  standAll(X, T.M, "stormTurn");
  await $(X.C.wait(450));
  T.M.forEach((a) => pose(X, a, "stand", -a.d));
  await $(X.C.wait(700));
  standAll(X, T.M, "stormTurn");
  await $(X.C.wait(450));
  T.M.forEach((a) => pose(X, a, "stand", a.home.d));
  await $(X.C.wait(500));
  return true;
}
// The two lines pass through each other, each by the right shoulder: A behind, B in front.
async function cross(X, T, { back = false, late = false } = {}) {
  const { P, C, x, st, y } = X, name = P.rain && !X.low ? [PO.lift, 1] : "walk";
  const target = (a) => (back ? a.home : a.side === "A" ? { x: x(st.B[a.j]), y: y - st.upB[a.j] } : { x: x(st.A[a.j]), y: y - st.upA[a.j] });
  T.B.forEach(front);
  await $all(T.M.map(async (a) => {
    const lag = a.child && late ? 1300 : 0, { x: to, y: ty } = target(a), dir = Math.sign(to - a.x) || a.d;
    if (lag) await $(C.wait(lag));
    if (a.child && late) {
      pose(X, a, "stand", -dir); // he turns the wrong way first
      await $(C.wait(450));
      X.run.fx(a.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(9deg)" }, { transform: "rotate(-9deg)" }, { transform: "rotate(7deg)" }, { transform: "rotate(-5deg)" }, { transform: "rotate(0deg)" }], { duration: 2400 });
    }
    const lane = a.side === "A" ? y - 18 : y; // two straight rows, one behind the other
    const ms = a.child && late ? 2400 : 3000;
    await go(X, a, a.x + (to - a.x) * 0.2, lane, ms * 0.22, name, null, dir);
    await go(X, a, a.x + ((to - a.x) * 0.75), lane, ms * 0.56, name, null, dir);
    await go(X, a, to, ty, ms * 0.22, name, "stand", dir);
    return true;
  }));
  restack(T.M);
  return true;
}
const turnAbout = async (X, T, dirOf) => {
  T.M.forEach((a) => pose(X, a, "frontFlare"));
  await $(X.C.wait(400));
  T.M.forEach((a) => pose(X, a, "flare", dirOf(a)));
  await $(X.C.wait(350));
  T.M.forEach((a) => pose(X, a, "stand", dirOf(a)));
  return true;
};
// Partners step in, link left arms and turn once round each other, the umbrellas held up and out like spokes. They
// pass before each other in a moment; the nearer one then swings his umbrella low behind him, off his partner's face.
async function spokes(X, T) {
  const { C, y, x, st } = X, half = T.A.length, R = 15, D = 9;
  const lo = x(st.left) + 4, per = (x(st.right) - 4 - lo) / half;
  const pairs = T.A.map((a, j) => ({ a, b: T.B[j], cx: lo + per * (j + 0.5), cy: y - 10 }));
  await $all(pairs.flatMap((p) => [go(X, p.a, p.cx - R, p.cy, 1200, "walk", null, 1), go(X, p.b, p.cx + R, p.cy, 1200, "walk", null, -1)]));
  const N = 16;
  for (let i = 0; i <= N; i++) {
    const u = (i / N) * Math.PI * 2, t = u - 0.45 * Math.sin(2 * u), moves = [], pass = i % 8 === 4 || i % 8 === 5;
    for (const p of pairs) for (const [a, s] of [[p.a, -1], [p.b, 1]]) {
      const to = { x: p.cx + s * R * Math.cos(t), y: p.cy + s * D * Math.sin(t) }, near = Math.sin(t) * s > 0.3;
      const d = Math.abs(p.cx - to.x) < 1 ? a.d : p.cx > to.x ? 1 : -1, low = pass && near;
      if (i === 0 || d !== a.d || low !== a.trail) { if (low) pose(X, a, "linkLow", d); else stepping(X, a, "linkA", 2, 520, d); }
      a.trail = low;
      if (near) front(a);
      const x0 = a.x, y0 = a.y;
      a.x = to.x; a.y = to.y;
      moves.push(C.move(a.el, [C.at(a, x0, y0), C.at(a, to.x, to.y)], i ? 250 : 100));
    }
    await $all(moves);
  }
  standAll(X, T.M, "stand");
  return true;
}
async function quadrille(X, T, people_) {
  const { C, P } = X, { watch } = people_;
  await arrive(X, T);
  await $(slowBeat(X, T, 4)); // 1
  if (P.wind) await $(intoWind(X, T.M));
  await $(bow(X, T, 2000)); // 2
  await $(C.wait(900));
  if (P.storm) {
    await $(turnInPlace(X, T));
    await $(bow(X, T, 1600));
    await $(turnInPlace(X, T));
  } else {
    await $(cross(X, T, { late: X.late })); // 3
    await $(turnAbout(X, T, (a) => (a.side === "A" ? -1 : 1))); // 4
    await $(C.wait(800));
    await $(spokes(X, T)); // 5
    await $all(T.M.map((a) => go(X, a, a.home.x, a.home.y, 1500, "walk", "stand"))); // 6
    restack(T.M);
    T.M.forEach((a) => pose(X, a, "stand", a.home.d));
    await $(C.wait(300));
  }
  await $(bow(X, T, 1500));
  clap(X, watch);
  await $(C.wait(2600));
  stillWatch(X, watch);
  return true;
}
// The head pair walk down between the lines with their umbrellas touching overhead, the next pair after them; each
// pair parts at the end and walks back up outside the lines.
async function lancers(X, T, people_) {
  const { C, P, y, st } = X, half = T.A.length, c = X.x(st.c);
  await arrive(X, T);
  await $(slowBeat(X, T, 2));
  if (P.wind) await $(intoWind(X, T.M));
  await $(bow(X, T));
  if (P.storm) {
    await $(turnInPlace(X, T));
    await $(bow(X, T));
    await $(turnInPlace(X, T));
    return bow(X, T);
  }
  // away from the middle before the near ends of the lines, round them, and back up behind the line to his place
  const roundOutside = async (m) => {
    const s = m.side === "A" ? -1 : 1, out1 = X.x(s < 0 ? st.A[0] : st.B[half - 1]) + s * Math.max(st.lane + 3, st.n === 8 ? 13 : 0), at = (x1, y1, v) => go(X, m, x1, y1, walkTime(m, x1, y1, v), "walk", null, Math.sign(x1 - m.x) || s);
    await $(at(out1, y + 3, 66));
    sink(m);
    await $(at(out1 - s, y - 10, 44));
    await $(at(m.home.x, m.home.y - 4, 66));
    await $(go(X, m, m.home.x, m.home.y, 200, "walk", "stand", m.home.d));
    restack(T.M.filter((k) => !k.out));
    return true;
  };
  const pairIn = async (j) => {
    const a = T.A[half - 1 - j], b = T.B[j];
    a.out = b.out = true;
    await $all([go(X, a, c - 11, y - 18, 1000, "walk", "front", 1), go(X, b, c + 11, y - 18, 1000, "walk", "front", -1)]);
    pose(X, a, "archA", -1); pose(X, b, "archA", 1); // each with the umbrella in his outer hand: the rims touch over the middle
    await $(C.wait(400));
    front(a); front(b);
    return $all([go(X, a, c - 11, y + 1, 2400, "arch", null, -1), go(X, b, c + 11, y + 1, 2400, "arch", null, 1)]).then(() => [a, b]);
  };
  const back = async (pair) => { await $all(pair.map(roundOutside)); pair.forEach((m) => { m.out = false; }); return true; };
  // the next pair steps in when the first has parted
  const one = await pairIn(0), two = C.wait(500).then((ok) => (ok ? pairIn(1) : Promise.reject(STOP)));
  await $all([back(one), two.then((pair) => back(pair))]);
  restack(T.M);
  await $(bow(X, T));
  clap(X, people_.watch);
  await $(C.wait(1200));
  stillWatch(X, people_.watch);
  return true;
}
// The child's hat slips over his mask in the bow; his neighbour lifts it with one finger, without turning his head.
async function littleOne(X, T, people_) {
  const { C, P } = X, child = T.child;
  await arrive(X, T);
  await $(slowBeat(X, T, 3));
  const others = T.M.filter((a) => a !== child);
  standAll(X, others, "bow");
  if (child) pose(X, child, "slipBow");
  shake(X, T.M);
  await $(C.wait(1500));
  standAll(X, others, "stand");
  if (child) {
    pose(X, child, "slip");
    await $(C.wait(1300));
    const near = P.storm ? T.A[0] : T.B[child.j - 1], from = near.x; // in a storm it is his partner, who stands before him
    front(near);
    if (P.storm) await $(go(X, near, from + 9, near.y, 400, ["caneA", 2], null, 1));
    pose(X, near, "reach");
    await $(C.wait(700));
    pose(X, child, "stand");
    await $(C.wait(700));
    if (P.storm) await $(go(X, near, from, near.y, 400, ["caneA", 2], null, 1));
    standAll(X, [near], "stand");
  }
  await $(C.wait(900));
  if (P.storm) { await $(turnInPlace(X, T)); await $(bow(X, T)); }
  else {
    await $(cross(X, T, { late: true }));
    await $(turnAbout(X, T, (a) => (a.side === "A" ? -1 : 1)));
    await $(C.wait(500));
    await $(cross(X, T, { back: true, late: true }));
    T.M.forEach((a) => pose(X, a, "stand", a.home.d));
  }
  await $(C.wait(2200));
  return true;
}
// Two by two out to the right, along the back behind the watchers, and gone at the card's edge.
async function playOut(X, T) {
  const { C, P, y } = X, end = X.x(X.st.w - 10), speed = 58, lane = y - DEEP;
  const order = T.M.slice().sort((a, b) => b.x - a.x);
  await $all(order.map(async (a, i) => {
    await $(C.wait(Math.floor(i / 2) * 700 + (i % 2) * 150));
    const via = Math.min(a.x + 30, end - 20), gait = P.storm ? ["caneA", 2] : "walk";
    await $(go(X, a, via, lane, walkTime(a, via, lane, speed), gait, null, 1));
    sink(a);
    const ms = walkTime(a, end, lane, speed);
    fadeAway(X, a, 260, Math.max(0, ms - 260));
    return go(X, a, end, lane, ms, gait, null, 1);
  }));
  return true;
}
async function lastBow(X, T, people_) {
  const { C } = X;
  await arrive(X, T);
  await $(slowBeat(X, T, 2));
  await $(bow(X, T, 1600));
  await $(C.wait(500));
  X.caneFront = true;
  standAll(X, T.M, "stand", 1);
  await $(C.wait(700));
  standAll(X, T.M, "hatLift", 1); // off the head, then before the chest
  await $(C.wait(600));
  standAll(X, T.M, "hatUp", 1);
  await $(C.wait(700));
  T.M.forEach((a) => pose(X, a, "hatBow", 1));
  shake(X, T.M);
  clap(X, people_.watch);
  await $(C.wait(2200));
  standAll(X, T.M, "hatUp", 1);
  await $(C.wait(700));
  standAll(X, T.M, "hatLift", 1);
  await $(C.wait(450));
  standAll(X, T.M, "stand", 1);
  await $(C.wait(500));
  await $(playOut(X, T));
  stillWatch(X, people_.watch);
  return true;
}
// The troupe comes in two by two behind the band, along the back of the square behind the watchers; whoever is
// furthest along steps down to his place first, so nobody walks through anybody. Then all turn once on the spot and
// halt. The watchers look towards the way in, and turn after the troupe as it passes.
async function entry(X) {
  const { C, P, x, y, st } = X, speed = Math.max(80, st.w / 4.5), lane = y - DEEP;
  square(X);
  const watch = watchers(X, 1);
  const T = troupe(X, lineUp(X));
  T.M.forEach((a) => { a.el.style.opacity = "0"; pose(X, a, "stand", -1); });
  const start = x(st.w - 10);
  const band = X.band = st.band.map(([n]) => folk(X, n, start, lane, -1));
  band.forEach((a) => (a.el.style.opacity = "0"));
  const leg = async (a, tx, ty) => {
    const ms = walkTime(a, tx, ty, speed), x0 = a.x, y0 = a.y, d = Math.sign(tx - a.x) || a.d;
    if (a.side) stepping(X, a, P.storm ? "caneA" : "walk0", P.storm ? 2 : 4, 600, d); else fcycle(X, a, 0, 4, 600, d);
    a.x = tx; a.y = ty;
    return $(C.move(a.el, [C.at(a, x0, y0), C.at(a, tx, ty)], ms));
  };
  const wayIn = async (a, tx, ty) => {
    fadeIn2(X, a, 260);
    await leg(a, Math.min(start - 4, tx + 26), lane);
    return leg(a, tx, ty);
  };
  const bandIn = band.map(async (a, i) => {
    await $(C.wait(900 + (i * 30 * 1000) / speed));
    await wayIn(a, x(st.band[i][1]), y - 1);
    fcycle(X, a, 4, 2, 900, 1);
    return true;
  });
  const t0 = 900 + (st.band.length * 30 * 1000) / speed + 300;
  const turn = watch.map(async (a, i) => { await $(C.wait(t0 + 500 + 150 * i)); fpose(X, a, 6, -1); return true; });
  const inLine = T.M.slice().sort((a, b) => a.home.x - b.home.x).map(async (a, i) => {
    await $(C.wait(t0 + ((Math.floor(i / 2) * 66 + (i % 2) * 26) * 1000) / speed)); // pair by pair
    C.place(a, start, lane, -1);
    await wayIn(a, a.home.x, a.home.y);
    pose(X, a, "stand", a.home.d);
    return true;
  });
  await $all([...bandIn, ...inLine, ...turn]);
  restack(T.M);
  playOn(X, band);
  await $(C.wait(500));
  if (P.storm) await $(turnInPlace(X, T));
  else {
    await $(turnAbout(X, T, (a) => -a.home.d));
    await $(C.wait(300));
    await $(turnAbout(X, T, (a) => a.home.d));
  }
  await $(C.wait(1800));
  return true;
}
// The bandstand's shade: the umbrellas furled and leaned in a row, the masks pushed up.
async function rest(X) {
  const { C, S, P, x, y, st } = X, first = st.band[st.band.length - 1][1] + 40, slotW = st.w < 300 ? 9 : st.w < 360 ? 10 : 11;
  const n = Math.min(st.n, Math.floor((st.w - first - 12) / (19 + slotW))); // as many as have room for their own heads
  square(X, { wide: st.w - 2 });
  const band = X.band = st.band.map(([name, bx]) => folk(X, name, x(bx), y - 1, 1));
  band.forEach((a) => fadeIn2(X, a));
  const last = st.w - (n * slotW + 12), per = (last - first) / n;
  fadeIn2(X, prop(X, S.rail, "rail", x(st.w - 49), y - 14));
  const M = Array.from({ length: n }, (_, i) => {
    const a = dancer(X, n === 8 && i === n - 1 ? 7 : i, { child: n === 8 && i === n - 1 });
    C.place(a, x(st.w - 12), y, -1);
    a.el.style.opacity = "0";
    return a;
  });
  const jugY = y - 11, jugX = (i, d) => x(first + per * (i + 0.5)) + d * 12;
  const jug = prop(X, S.jug, "jug", jugX(1, 1), y + 1); // it stands ready on the paving
  fadeIn2(X, jug, 500);
  const row = [], speed = 130;
  await $all(M.map(async (a, i) => {
    await $(C.wait(i * 330));
    const slot = x(st.w - 11 - (n - 1 - i) * slotW), place = x(first + per * (i + 0.5));
    fadeIn2(X, a, 300);
    pose(X, a, "cane", -1);
    await go(X, a, Math.max(place, slot - 24), y, 220, ["caneA", 2], "cane", -1);
    // the umbrella goes from his hand to the rail
    pose(X, a, "take", 1);
    await $(C.wait(260));
    row[i] = prop(X, S.leaned, "leaned", a.x + 15, y);
    front(a);
    pose(X, a, "bareA", 1);
    await $(C.move(row[i].el, [C.at(row[i], row[i].x, y), C.at(row[i], slot, y - 9)], 420));
    row[i].x = slot;
    front(a);
    await go(X, a, place, y, walkTime(a, place, y, speed), "bare", null, -1);
    pose(X, a, "push");
    await $(C.wait(700));
    pose(X, a, "rest");
    return true;
  }));
  await $(C.wait(900));
  // one fans himself with his hat; water goes round
  const fans = [M[0]];
  fans.forEach((a) => stepping(X, a, "fanA", 2, 520, 1));
  const lift = async (a, d, up) => { // the jug up off the paving into his hand, or down again
    const jx = a.x + d * 12;
    pose(X, a, "offer", d);
    await $(C.wait(300));
    C.place(jug, jx, up ? y + 1 : jugY);
    jug.el.style.opacity = "1";
    front(jug); front(a);
    await $(C.move(jug.el, [C.at(jug, jx, up ? y + 1 : jugY), C.at(jug, jx, up ? jugY : y + 1)], 350));
    if (!up) C.place(jug, jx, y + 1);
    return true;
  };
  await $(lift(M[1], 1, true));
  jug.el.style.opacity = "0"; // from here it is in the hands of whoever holds it
  for (let i = 1; i < n; i++) {
    const a = M[i], to = M[i + 1];
    if (i > 1) { pose(X, a, "jugMid", 1); await $(C.wait(520)); }
    if (!to) break;
    front(a);
    pose(X, a, "jugSide", 1);
    await $(C.wait(260));
    pose(X, to, "offer", -1); // both have a hand on it, then one lets go
    await $(C.wait(260));
    front(to);
    pose(X, to, "jugSide", -1);
    pose(X, a, "offer", 1);
    await $(C.wait(240));
    pose(X, a, "rest", 1);
  }
  if (P.hot) { // in the heat all of them fan themselves
    await $(lift(M[n - 1], 1, false));
    M.forEach((a) => stepping(X, a, "fanA", 2, 520, 1));
    await $(C.wait(2400));
  }
  await $(C.wait(1800));
  return true;
}
// Monday: the route two by two, a dog trotting between the pairs; the last dancer steps round it.
async function toSquare(X) {
  const { C, S, P, x, y, st, run } = X, w = st.w, half = st.n / 2, speed = Math.max(52, w / 9);
  const from = x(w - 12), to = x(12), ms = ((from - to) / speed) * 1000, gap = (48 * 1000) / speed;
  ground(X, w, x(w / 2));
  const T = [];
  for (let j = 0; j < half; j++) for (const side of [1, 0]) {
    const child = st.child && j === half - 1 && side === 1;
    const a = dancer(X, child ? 7 : j * 2 + side, { child });
    a.el.style.opacity = "0";
    if (!P.storm) weatherOn(X, a);
    T.push({ a, j, side });
  }
  const dog = prop(X, S.dog, "dog", from, y);
  C.cycle(dog, 0, 2, 300, -1);
  dog.el.style.opacity = "0";
  const walker = async (a, ty, delay) => {
    await $(C.wait(delay));
    C.place(a, from, ty, -1);
    fadeIn2(X, a, 450);
    fadeAway(X, a, 450, ms - 450);
    stepping(X, a, P.storm ? "caneA" : "walk0", P.storm ? 2 : 4, 600, -1);
    return $(C.move(a.el, [C.at(a, from, ty), C.at(a, to, ty)], ms));
  };
  const last = T[T.length - 1].a;
  const dogWalk = (async () => {
    await $(C.wait(gap * (half - 1.5)));
    fadeIn2(X, dog, 450);
    C.place(dog, from, y);
    // it trots between the last two pairs, then dawdles back past the last dancer
    fadeAway(X, dog, 450, ms * 1.25 - 450);
    return $(C.move(dog.el, [C.at(dog, from, y), C.at(dog, to, y)], ms * 1.25));
  })();
  const round = (async () => {
    const t0 = gap * (half - 1);
    await $(C.wait(t0 + ms * 0.42));
    run.fx(last.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-14px)", offset: 0.25 }, { transform: "translateY(-14px)", offset: 0.75 }, { transform: "translateY(0px)" }], { duration: ms * 0.34 });
    return true;
  })();
  await $all([...T.map(({ a, j, side }) => walker(a, y - (side ? 10 : 0), j * gap + (side ? ((j === half - 1 ? 34 : 18) * 1000) / speed : 0))), dogWalk, round]);
  await $(C.wait(300));
  return true;
}
// Night: two walk home, the umbrellas furled as walking sticks (open over their heads in rain and snow), their masks
// in their hands.
const homeGait = (P) => ((P.rain || P.snow) && !P.storm ? "homeOpenA" : "homeA");
async function homeWalk(X) {
  const { C, x, y, st, P } = X, gait = homeGait(P), w = st.w, speed = Math.max(40, w / 12);
  const from = x(w - 14), to = x(14), ms = ((from - to) / speed) * 1000;
  await $all([0, 1].map(async (i) => {
    const a = dancer(X, i ? 3 : 1);
    if (gait === "homeOpenA") weatherOn(X, a);
    a.el.style.opacity = "0";
    await $(C.wait((i * 44 * 1000) / speed));
    C.place(a, from, y, -1);
    fadeIn2(X, a, 500);
    fadeAway(X, a, 500, ms - 500);
    stepping(X, a, gait, 2, 760, -1);
    return $(C.move(a.el, [C.at(a, from, y), C.at(a, to, y)], ms));
  }));
  await $(C.wait(300));
  return true;
}
// First light: a dancer gets ready in his doorway; his wife sets him right on the step.
async function dressing(X) {
  const { C, S, run, P, x, y, st } = X;
  const hx = Math.max(38, Math.round(st.w * 0.38)), door = x(hx), out = door + 44;
  const house = prop(X, S.house, "house", door, y);
  house.el.fl.style.opacity = "0.6";
  fadeIn2(X, house, 500);
  const him = dancer(X, 0);
  him.indoor = true;
  C.place(him, door, y - 4, 1);
  pose(X, him, "open");
  const um = prop(X, S.leaned, "leaned", door + 18, y - 2, -1); // against the door post
  await $all([fadeIn2(X, him), fadeIn2(X, um)]);
  for (let i = 0; i < 5; i++) { pose(X, him, i % 2 ? "button" : "open", 1); await $(C.wait(380)); }
  pose(X, him, "holdMask");
  await $(C.wait(1100));
  pose(X, him, "tie");
  await $(C.wait(1900));
  pose(X, him, "hatHands");
  await $(C.wait(700));
  pose(X, him, "hatRaise");
  await $(C.wait(700));
  pose(X, him, "bareA", 1);
  await $(C.wait(200));
  // he takes the umbrella from the door post, goes out with it furled, and opens it outside with a snap
  pose(X, him, "grab", 1); // his hand on it, then it is his
  await $(C.wait(450));
  um.el.remove();
  pose(X, him, "cane", 1);
  await $(C.wait(300));
  await $(go(X, him, out, y, 1300, ["caneA", 2], "cane", 1));
  him.indoor = false;
  await $(C.wait(500));
  pose(X, him, "knock", 1);
  weatherOn(X, him);
  puff(run, him.x + 6, him.y - 56, { n: 6, spread: 16, colour: "#e8e4d8" });
  await $(C.wait(800));
  const wife = folk(X, "wife", door - 2, y - 4, 1);
  wife.indoor = true; // in her own doorway
  await $(fadeIn2(X, wife, 500));
  await $(go2(X, wife, door + 13, y - 4, 500));
  fpose(X, wife, 6, 1);
  await $(C.wait(300));
  for (let i = 0; i < 6; i++) { fpose(X, wife, i % 2 ? 10 : 9, 1); await $(C.wait(240)); }
  for (let i = 0; i < 4; i++) {
    fpose(X, wife, 11, 1);
    if (i % 2 === 0) rise(run, run.stage, S.laugh, wife.x + 14, wife.y - 40, { dx: 4, up: 10, ms: 700, clear: true });
    await $(C.move(wife.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0px)" }], 280));
  }
  fpose(X, wife, 12, 1);
  front(wife);
  await $(C.wait(500));
  pose(X, him, "stand", 1); // the hat sits right again, the cape straight
  await $(C.wait(1200));
  fpose(X, wife, 6, 1);
  await $(C.wait(300));
  const end = x(st.w - 14), ms = Math.max(1200, walkTime(him, end, y, 60));
  fadeAway(X, him, 500, ms - 500);
  await $(go(X, him, end, y, ms, "walk", null, 1));
  await $(go2(X, wife, door - 2, y - 4, 500, -1));
  await $(fadeAway(X, wife, 400));
  return true;
}
const go2 = async (X, a, x, y, ms, d) => {
  const x0 = a.x, y0 = a.y;
  fcycle(X, a, 0, 4, 500, d || Math.sign(x - x0) || a.d);
  a.x = x; a.y = y;
  return X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x, y)], ms);
};
// The small hours: a hat, a mask and a furled umbrella on a table by the window; a cat gets into the hat.
async function hatsOnTable(X) {
  const { C, S, x, y, st } = X, cx = x(Math.max(64, Math.round(st.w * 0.45))), top = y - 25;
  const all = [
    prop(X, S.window, "window", cx - 8, y - 30),
    prop(X, S.table, "table", cx, y),
  ];
  all[0].el.fl.style.opacity = "0.6";
  const cat = prop(X, S.cat, "cat", cx - 58, y);
  cat.el.style.opacity = "0";
  const hat = prop(X, S.hatUp, "tophat", cx - 25, top), mask = prop(X, S.maskFlat, "maskflat", cx + 5, top), um = prop(X, S.furled, "umbrella-furled", cx + 42, top + 10);
  await $all([...all, hat, mask, um].map((a) => fadeIn2(X, a, 700)));
  await $(C.wait(900));
  fadeIn2(X, cat, 300);
  C.cycle(cat, 0, 2, 320, 1);
  const walk = async (tx, ty, ms, d) => { const x0 = cat.x, y0 = cat.y; C.cycle(cat, 0, 2, 340, d); cat.x = tx; cat.y = ty; await $(C.move(cat.el, [C.at(cat, x0, y0), C.at(cat, tx, ty)], ms)); C.pose(cat, 0, d); };
  await walk(cx - 46, y, 500, 1);
  await $(C.jump(cat, cx - 36, top, 12, 3, 550));
  C.pose(cat, 0, 1);
  // behind the things along the table's back edge, and back again; it touches none of them
  cat.el.parentNode.insertBefore(cat.el, hat.el);
  await walk(cx + 21, top - 8, 2100, 1);
  await $(C.wait(300));
  await walk(cx - 2, top - 8, 1200, -1);
  C.pose(cat, 2, -1);
  await $(C.wait(700));
  await walk(cx - 11, top - 8, 350, -1);
  C.pose(cat, 2, -1); // it looks into the hat
  await $(C.wait(1200));
  front(cat);
  await $(C.jump(cat, hat.x, top - 12, 13, 3, 550));
  C.pose(cat, 4, 1);
  await $(C.wait(2600));
  return true;
}
// No card wide enough: four along the bottom two by two; they stop, face in two pairs, bow, cross, bow, walk on; the
// drum follows.
async function march(X) {
  const { C, P, y, run } = X, w = innerWidth, mid = Math.round(w / 2), speed = Math.max(60, w / 6);
  const T = [0, 1, 2, 3].map((k) => { const a = dancer(X, k); if (!P.storm) weatherOn(X, a); return a; });
  const drum = folk(X, "drum", w + 20, y, -1);
  const fr = P.storm ? "caneA" : "walk0", n = P.storm ? 2 : 4;
  X.furled = P.storm;
  const street = ground(X, w, w / 2);
  front(drum);
  const move = async (a, tx, ty, ms, d) => {
    const x0 = a.x, y0 = a.y;
    if (a === drum) fcycle(X, a, 0, 4, 600, d); else stepping(X, a, fr, n, 600, d);
    a.x = tx; a.y = ty;
    await $(C.move(a.el, [C.at(a, x0, y0), C.at(a, tx, ty)], ms));
    return true;
  };
  // in file, 26 px apart, the second of each pair a step further back; T 0 1 end on the left, 2 3 on the right
  const ys = [y, y - 9, y, y - 9], at = [mid - 60, mid - 34, mid + 28, mid + 54], start = w + 24;
  const shift = start - at[0];
  T.forEach((a, i) => C.place(a, start + at[i] - at[0], ys[i], -1));
  C.place(drum, start + 156, y, -1);
  [T[1], T[3], T[0], T[2]].forEach(front);
  await $all([...T.map((a, i) => move(a, at[i], ys[i], (shift / speed) * 1000, -1)), move(drum, drum.x - shift, y, (shift / speed) * 1000, -1)]);
  fcycle(X, drum, 4, 2, 900, -1);
  const face = (i) => (i < 2 ? 1 : -1);
  const all = (name, dir) => T.forEach((a, i) => pose(X, a, name, dir ? dir(i) : face(i)));
  all("stand");
  await $(C.wait(700));
  all("bow"); shake(X, T);
  await $(C.wait(1400));
  all("stand");
  await $(C.wait(500));
  const to = [at[2], at[3], at[0], at[1]];
  await $all(T.map((a, i) => move(a, to[i], i < 2 ? ys[i] - 11 : ys[i], 900, face(i)).then(() => move(a, to[i], ys[i], 500, face(i)))));
  all("stand", (i) => -face(i));
  await $(C.wait(500));
  all("bow", (i) => -face(i));
  await $(C.wait(1400));
  all("stand", (i) => -face(i));
  await $(C.wait(500));
  const far = to.map((v) => v - (mid + 96));
  await $all([...T.map((a, i) => move(a, far[i], a.y, ((a.x - far[i]) / speed) * 1000, -1)), move(drum, drum.x - (mid + 96), y, ((mid + 96) / speed) * 1000, -1)]);
  await $(fadeAway(X, street, 500));
  return true;
}
const ALONE = { dressing, "hats-on-table": hatsOnTable, "home-walk": homeWalk, "to-square": toSquare, entry, rest };
const DANCES = { quadrille, lancers, "little-one": littleOne, "last-bow": lastBow };
// The widest card with room, the emptiest above first.
function cardFor(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 160);
  if (!cards.length) return null;
  const roomy = cards.filter((c) => c.room >= 80), from = roomy.length ? roomy : cards;
  const wide = Math.max(...from.map((c) => c.width));
  const list = byTop(from.filter((c) => c.width >= Math.min(wide, 520) - 8));
  const low = list.filter((c) => c.room >= 150); // not the row right under the heading, where there is a choice
  return blankFirst(low.length ? low : list, { w: 320, up: 70 })[0];
}
async function tlaxcala(run, ctx) {
  const list = sceneOf(ctx);
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "ctDate"), key = list.join("+"), turn = D.st[key] || 0;
  const scene = list[turn % list.length];
  diaryMark(D, key, turn + 1);
  const S = sprites(), card = cardFor(run), P = weatherOf(ctx);
  const L = card ? cardLeg(card, -1, 14) : edgeLeg(-1, 40);
  return castPass(run, { legs: card ? [L] : null, speed: 60, cycle: 600 }, async (C) => {
    const size = card ? card.width : Math.min(360, innerWidth), own = ["dressing", "hats-on-table", "home-walk", "to-square"].includes(scene);
    const st = card || own ? stageOn(size, { way: scene === "entry" || scene === "last-bow", storm: P.storm }) : null;
    const y = card ? card.top - (card.cap ? 2 : 0) : L.y;
    const left = card ? card.l : Math.max(0, Math.round((innerWidth - 360) / 2));
    const X = { run, ctx, P, S, C, st, y, x: (v) => left + v, low: !!card && card.room < 80, late: smallLate(ctx), look: LOOKS.of(ctx) };
    if (!st) return march(X);
    if (scene === "home-walk") X.low = false; // two alone: open umbrellas are over their heads
    X.furled = P.storm && !own;
    try {
      if (DANCES[scene]) {
        square(X);
        const folks = people(X), T = troupe(X, lineUp(X));
        playOn(X, folks.band, scene === "lancers");
        await $(DANCES[scene](X, T, folks));
      } else await $(ALONE[scene](X));
    } finally { X.playing = false; }
    // the music ends first, its last note gone, then the whole picture fades
    if (X.band) { restBand(X, X.band); await $(C.wait(900)); }
    await $all(C.actors.filter((a) => a.el.isConnected && a.el.style.opacity !== "0").map((a) => fadeAway(X, a, 600)));
    return true;
  });
}

defineSeason({
  id: "carnaval-de-tlaxcala-mx",
  name: "Carnaval de Tlaxcala",
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.westernEaster(-49, 3),
  region: "Tlaxcala",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: tlaxcala,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the catrines with their umbrellas", select: '[data-sf-actor="catrin"]' },
  },
  internals: { ART, CT_PAL, CT_POSES, PO, SPEC, SCENES: [...new Set(SCENES.flat(2))], CT_ROS, sceneOf, smallLate, weatherOf, stageOn, catrinGrid, sprites, RISE, DEEP, PAVE, PAIR, FOLK_N, plainFrame, FOLK, FURLED, homeGait, frameOf },
});
