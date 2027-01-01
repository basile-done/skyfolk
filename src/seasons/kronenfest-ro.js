// kronenfest-ro: Kronenfest, 29 June (the crown feast of the Transylvanian Saxons: a bare trunk with a ring of flowers and oak leaves is raised, couples walk behind a brass band, a lad climbs the trunk and throws sweets down to the children, then they dance round it)
//
// The dress is kept plain (white and dark, bare heads) because no source read
// describes it. The climber is never in danger: his stops are rests, and in a
// storm nobody climbs. Nobody drinks; there is coffee at the table.

// ---- art
const KF_PAL = {
  ...PAL,
  s: "#f0c39a", e: "#3a2418", d: "#a8695a", h: "#6b4424", H: "#a4713b", y: "#d8b56a",
  W: "#f7f5ee", w: "#c9cbd4", K: "#2c2c38", k: "#454556", A: "#e9e7df",
  B: "#3f66a8", b: "#2f4d82", Y: "#f2c13c", G: "#b9862a", M: "#e9dcc0", m: "#8c5a34",
  R: "#d0483c", P: "#e77fa6", V: "#5aa9dd", O: "#ee8a36", T: "#4e9b70", t: "#36734f",
  L: "#e5c68f", l: "#c49a62", D: "#9a7446", q: "#6f5233",
  g: "#3f7d34", j: "#63a544", J: "#2d5a27", u: "#5b86e0", z: "#fdfdfd",
  r: "#b0703a", n: "#dfe8f4", I: "#93a4be", x: "#5a4a3c", c: "#7a5a46", C: "#5b6270",
  F: "#b99b7a", S: "#8f8a84",
};
const PW = 20, PH = 26;
const F = { walk: 0, stand: 4, look: 5, cheer: 6, wave: 7, wave2: 8, sit: 9, reach: 10, bend: 11, high: 12, dance: 13, dance2: 14, fan: 15, fan2: 16, play: 17, play2: 18, carry: 19, link: 23,
  arms: 27, knees: 28, hang: 29, waveL: 30, waveR: 31, intoCrown: 32, fling: 33, empty: 34, wipe: 35, boot: 36, rub: 37, rub2: 38, shake: 39, shake2: 40, trunk: 41, raise: 42, ground: 43, gfan: 44, gfan2: 45,
  stamp: 46, stamp2: 47, hold: 48, pocket: 50, poleW: 51, capHold: 53, capFull: 54, capW: 55, ringW: 57, ringLap: 59, ringChest: 60, ringBrow: 61, ringHead: 62, ringSide: 63,
  apron: 64, give: 65, swing: 66, swingF: 67, flingF: 68, wipe2: 69, sag: 70 };
const NF = 71;
const CLIMB = [F.arms, F.knees, F.hang, F.waveL, F.waveR, F.intoCrown, F.fling, F.empty, F.wipe, F.wipe2, F.swing, F.swingF, F.flingF];
// two walking frames that keep the arms as they are (legs apart either way)
const LADEN = [F.hold, F.poleW, F.capW, F.ringW];
// the small ring of oak leaves and flowers, seen lying flat, centred on (cx, cy)
function ringAt(P, cx, cy) {
  for (let y = -2; y <= 2; y++) for (let x = -6; x <= 6; x++) {
    const r = Math.hypot(x / 6.4, y / 2.4);
    if (r <= 1.05 && r >= 0.45) P(cx + x, cy + y, (x + 8) % 3 === 0 ? "J" : (x + y + 10) % 2 ? "g" : "j");
  }
  for (const [x, y, c] of [[-5, 0, "u"], [-2, 2, "Y"], [2, 2, "z"], [5, 0, "u"], [3, -2, "Y"], [-3, -2, "z"]]) P(cx + x, cy + y, c);
}
const blob = (g, cx, cy, rx, ry, ch) => {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++)
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1.05) px(g, x, y, ch);
};
const WHO = {
  climber: { shirt: "W", leg: "K", roll: true, hair: "h" },
  climberBare: { shirt: "W", leg: "K", roll: true, hair: "h", bare: true },
  lad: { shirt: "W", leg: "K", vest: "k", hair: "h" },
  lad2: { shirt: "W", leg: "K", vest: "k", hair: "x" },
  girl: { shirt: "W", leg: "K", skirt: "K", apron: "W", hair: "h", plait: true },
  girl2: { shirt: "W", leg: "K", skirt: "k", apron: "A", hair: "H", plait: true },
  kid1: { shirt: "R", leg: "B", child: true, hair: "H" },
  kid2: { shirt: "Y", leg: "q", child: true, hair: "h", skirt: "O", plait: true },
  kid3: { shirt: "T", leg: "C", child: true, hair: "x" },
  trumpet: { shirt: "B", leg: "K", hair: "h", horn: "trumpet" },
  tuba: { shirt: "B", leg: "K", hair: "x", horn: "tuba" },
  drum: { shirt: "B", leg: "K", hair: "H", horn: "drum" },
  guest: { shirt: "T", leg: "c", hair: "S", stool: true },
  guestW: { shirt: "P", leg: "K", skirt: "c", hair: "x", stool: true },
};
// outfit: s summer, h waistcoats off, c jackets on, r rain (collars, shawls and hoods up), n snow on them
function person(o, outfit, f) {
  const g = grid(PW, PH), [P, H] = pen(g);
  const kid = !!o.child, climbing = CLIMB.includes(f);
  const low = f >= F.ground && f <= F.gfan2;
  if (low) f = f === F.ground ? F.sit : f === F.gfan ? F.fan : F.fan2;
  const ringSit = f >= F.ringLap && f <= F.ringSide;
  const sit = f === F.sit || f === F.fan || f === F.fan2 || f === F.boot || ringSit, bend = f === F.bend;
  const coat = !o.roll && (outfit === "c" || outfit === "n" || outfit === "r");
  const coatCol = o.horn ? "B" : o.child ? o.shirt : o.skirt ? "c" : "C";
  const top = coat ? coatCol : o.shirt, shade = coat ? (o.horn ? "b" : "k") : o.shirt === "W" ? "w" : o.shirt;
  const y0 = kid ? 9 : 3, torso = kid ? 5 : 7;
  const drop = sit ? (low ? (kid ? 3 : 5) : kid ? 2 : 4) : 0, lean = bend ? 3 : f === F.raise ? 1 : 0;
  const ty = y0 + 7 + drop + (bend ? 2 : 0), hip = y0 + 7 + torso + drop;
  const laden = LADEN.find((k) => f === k || f === k + 1);
  const walkF = f < 4 ? f : f >= F.carry && f < F.carry + 4 ? f - F.carry : f >= F.link && f < F.link + 4 ? f - F.link : laden != null ? (f - laden) * 2 : -1;
  const foot = o.bare ? "s" : "z";
  const shoe = o.bare ? "s" : "x";
  // legs
  if (climbing) {
    const up = f === F.knees ? 3 : 0;
    line(g, 8, hip, 13, hip + 2 - up, o.leg); line(g, 8, hip + 1, 13, hip + 3 - up, o.leg);
    line(g, 13, hip + 2 - up, 11, PH - 2 - up, o.leg); line(g, 14, hip + 2 - up, 12, PH - 2 - up, o.leg);
    H(11, 14, PH - 1 - up, shoe);
  } else if (low) {
    // on the grass, the legs along the ground
    for (let y = hip; y < PH; y++) H(8, 15, y, o.skirt || o.leg);
    H(16, 17, PH - 1, shoe);
  } else if (sit) {
    for (let i = 0; i < 2; i++) H(9, 14, hip + i, o.skirt || o.leg);
    for (let y = hip + 2; y < PH - 1; y++) H(13, 14, y, o.leg);
    H(13, 15, PH - 1, shoe);
    if (o.stool) { H(6, 11, hip + 2, "q"); for (let y = hip + 3; y < PH; y++) { P(6, y, "q"); P(11, y, "q"); } }
  } else {
    const dance = f === F.dance || f === F.stamp ? [-2, 1] : f === F.dance2 || f === F.stamp2 ? [-1, 2] : null;
    const sw = walkF >= 0 ? [[-2, 2], [0, 0], [2, -2], [0, 0]][walkF] : dance || [0, 0];
    const liftA = walkF === 1 ? 1 : f === F.dance2 || f === F.stamp2 ? 2 : 0, liftB = walkF === 3 ? 1 : f === F.dance || f === F.stamp ? 2 : 0;
    [[8, sw[0], liftA], [11, sw[1], liftB]].forEach(([x, dx, l]) => {
      for (let y = hip; y < PH - 1 - l; y++) { const xx = x + Math.round(dx * ((y - hip) / (PH - 1 - hip || 1))); H(xx, xx + 1, y, o.leg); }
      H(x + dx, x + dx + 2, PH - 1 - l, shoe);
    });
  }
  // torso
  for (let y = ty; y < hip + (bend ? 2 : 0); y++) {
    const s = bend ? Math.round(((hip + 2 - y) * 3) / torso) : 0;
    H(8 + s, 12 + s, y, top); P(8 + s, y, shade);
    if (!coat && o.vest && outfit === "s" && y > ty) { P(8 + s, y, o.vest); P(9 + s, y, o.vest); P(12 + s, y, o.vest); }
    if (!coat && o.shirt === "W" && y === ty) H(10 + s, 11 + s, y, "z");
  }
  if (coat && !climbing) { for (let y = ty + 1; y < hip; y++) P(11, y, "k"); }
  if (o.skirt && !sit) {
    const len = kid ? 4 : PH - 2 - hip;
    for (let i = 0; i < len; i++) { const w = Math.min(2, 1 + Math.floor(i / 2)); H(8 - w + 1, 12 + w - 1 + (i > 3 ? 1 : 0), hip + i, o.skirt); }
    if (o.apron && f !== F.apron && f !== F.give) for (let i = 0; i < len - 1; i++) H(10, 12 + (i > 2 ? 1 : 0), hip + i, o.apron);
  } else if (o.apron && sit) H(9, 13, hip, o.apron);
  // head
  const wiping = f === F.wipe || f === F.wipe2;
  let hx = lean, hy = y0 + drop + (bend ? 2 : 0) + (wiping ? 1 : f === F.sag ? 2 : 0);
  if (f === F.shake) hx -= 2;
  if (f === F.shake2) hx += 2;
  const look = f === F.look || f === F.trunk || f === F.shake || f === F.shake2 || f === F.arms || f === F.knees || f === F.hang || f === F.intoCrown;
  if (climbing || f === F.trunk) hx -= 1;
  const skew = (r) => (look ? (r < 3 ? -2 : r < 5 ? -1 : 0) : 0);
  H(9 + hx, 11 + hx, hy + 7, "s");
  for (let r = 0; r <= 6; r++) {
    const s = hx + skew(r), c = r < 2 ? o.hair : "s";
    H(7 + s + (r === 0 ? 1 : 0), 12 + s - (r === 0 || r === 6 ? 1 : 0), hy + r, c);
  }
  for (let r = 2; r <= 4; r++) P(7 + hx + skew(r), hy + r, o.hair);
  const er = look ? 2 : 3;
  if (wiping || f === F.sag) { H(8 + hx, 9 + hx, hy + er + 1, "h"); H(11 + hx, 11 + hx, hy + er + 1, "h"); }
  else { P(9 + hx + skew(er), hy + er, "e"); P(11 + hx + skew(er), hy + er, "e"); }
  H(10 + hx + skew(5), 10 + hx + skew(5) + (f === F.cheer ? 1 : 0), hy + (look ? 4 : 5), "d");
  if (o.plait) for (let r = 3; r < (kid ? 8 : 11); r++) P(6 + hx + (r % 2), hy + r, o.hair);
  if (outfit === "r") {
    if (o.skirt || o.child) { // a shawl or hood up: face and a fringe show
      const hc = o.child ? (o.shirt === "R" ? "B" : o.shirt) : "c"; // never a red hood
      H(8 + hx, 11 + hx, hy - 1, hc); H(7 + hx, 12 + hx, hy, hc); H(6 + hx, 8 + hx, hy + 1, hc);
      for (let r = 2; r <= 7; r++) { P(6 + hx, hy + r, hc); P(7 + hx, hy + r, hc); }
    } else { P(7 + hx, hy + 6, top); P(7 + hx, hy + 5, top); P(12 + hx, hy + 6, top); P(12 + hx, hy + 5, top); H(7 + hx, 8 + hx, hy + 7, top); }
  }
  // arms: from the shoulder to a hand of two or three skin pixels
  const hand = (x, y) => { H(x, x + 1, y, "s"); P(x, y + 1, "s"); };
  const sleeve = coat ? shade : o.shirt === "W" ? "w" : o.shirt === "B" ? "b" : o.shirt;
  const arm = (pts) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [a, b] = [pts[i], pts[i + 1]], c = o.roll && !coat && i === pts.length - 2 && i > 0 ? "s" : sleeve;
      line(g, a[0], a[1], b[0], b[1], c); line(g, a[0], a[1] + 1, b[0], b[1] + 1, c);
    }
    hand(...pts[pts.length - 1]);
  };
  const Fr = [11 + lean, ty], Bk = [8 + lean, ty], kl = kid ? 1 : 0;
  const down = (sh, x) => arm([sh, [x, ty + 2], [x, ty + 4 - kl]]);
  if (o.horn) {
    const carry = f >= F.carry && f < F.carry + 4;
    if (o.horn === "trumpet") {
      if (carry) { down(Bk, 7); H(5, 13, ty + 4, "Y"); H(13, 14, ty + 3, "G"); H(13, 14, ty + 5, "G"); arm([Fr, [13, ty + 2], [10, ty + 4]]); }
      else {
        const up = f === F.play2 ? 2 : 0;
        for (let x = 12; x <= 17; x++) P(x, hy + 5 - Math.round(((x - 12) * up) / 5), "Y");
        H(14, 15, hy + 6 - up, "G"); H(17, 18, hy + 3 - up, "Y"); H(17, 18, hy + 4 - up, "Y"); H(17, 18, hy + 5 - up, "Y"); H(18, 18, hy + 6 - up, "Y");
        arm([Bk, [10, ty + 2], [13, hy + 6]]); arm([Fr, [14, ty + 2], [14, hy + 6 - up]]);
      }
    } else if (o.horn === "tuba") {
      if (carry) { blob(g, 11, ty + 5, 4, 3, "Y"); blob(g, 11, ty + 5, 2, 1, "G"); H(14, 17, ty + 2, "Y"); H(14, 17, ty + 3, "G"); down(Bk, 7); arm([Fr, [15, ty + 3], [13, ty + 6]]); }
      else {
        blob(g, 12, ty + 4, 4, 4, "Y"); blob(g, 12, ty + 4, 2, 2, "G"); blob(g, 12, ty + 4, 1, 1, top);
        for (let y = hy + 2; y < ty + 2; y++) H(15, 16, y, "Y");
        H(13, 18, hy, "Y"); H(14, 17, hy + 1, "G"); H(14, 17, hy + 2, "Y");
        arm([Bk, [7, ty + 4], [10, ty + 5]]); arm([Fr, [15, ty + 3], [15, ty + 5 + (f === F.play2 ? -1 : 0)]]);
      }
    } else {
      line(g, 8, ty, 12, ty + 4, "m");
      for (let y = ty + 3; y <= ty + 8 - kl; y++) H(10, 16, y, "M");
      H(10, 16, ty + 3, "m"); H(10, 16, ty + 8, "m"); P(12, ty + 5, "R"); P(14, ty + 6, "R"); P(10, ty + 5, "R"); P(16, ty + 6, "R");
      const b = f === F.play2 ? 3 : 0;
      if (carry) { down(Bk, 7); arm([Fr, [14, ty + 2], [15, ty + 3]]); }
      else {
        arm([Bk, [8, ty + 3], [11, ty + 1 + (3 - b) / 3]]); arm([Fr, [15, ty + 1], [15, ty - 1 + b]]);
        line(g, 16, ty - 1 + b, 13, ty + 2 + b / 3, "m"); line(g, 12, ty + 1, 13, ty + 3, "m");
      }
    }
  }
  else if (f === F.cheer) { down(Bk, 7); arm([Fr, [13, ty + 3], [15, ty - 1]]); } // one fist up by the shoulder, the elbow bent
  else if (f === F.high || f === F.hold || f === F.hold + 1) { down(Bk, 7); arm([Fr, [12, ty + 3], [15, ty + 1]]); H(15, 18, ty + 2, "s"); } // an open palm at the chest
  else if (f === F.pocket) { down(Bk, 7); arm([Fr, [13, ty + 2], [12, ty + 4]]); }
  else if (f === F.reach) { down(Bk, 7); arm([Fr, [13, ty + 2], [16, ty + 2]]); }
  else if (f === F.bend) { arm([Bk, [13, ty + 3], [15, ty + 6]]); arm([Fr, [16, ty + 3], [17, ty + 6]]); }
  else if (f === F.dance || f === F.dance2) { const u = f === F.dance ? 0 : 1; arm([Bk, [6, ty + 3], [5, ty + 4 - u]]); arm([Fr, [13, ty + 3], [14, ty + 4 - u]]); } // hands joined low
  else if (f === F.fan || f === F.fan2) { const u = f === F.fan ? 0 : 2; down(Bk, 8); arm([Fr, [14, ty + 2], [15, ty - u]]); blob(g, 16, ty - 2 - u, 1.6, 1.6, "z"); P(16, ty - u, "m"); }
  else if (f === F.sit) { down(Bk, 8); arm([Fr, [12, ty + 3], [13, ty + 4]]); }
  else if (f === F.boot) { arm([Bk, [12, ty + 3], [13, ty + 7]]); arm([Fr, [14, ty + 3], [15, ty + 7]]); }
  else if (f === F.rub || f === F.rub2) { const u = f === F.rub ? 0 : 1; arm([Bk, [10, ty + 3], [12, ty + 2 - u]]); arm([Fr, [13, ty + 3], [13, ty + 1 + u]]); }
  else if (f === F.carry || f >= F.link && f < F.link + 4) { arm([Bk, [7, ty + 3], [10, ty + 3]]); arm([Fr, [13, ty + 3], [o.skirt ? 16 : 10, ty + 3]]); }
  else if (f === F.raise || f === F.poleW || f === F.poleW + 1) { arm([Bk, [10, ty + 3], [13, ty + 2]]); arm([Fr, [13, ty + 3], [15, ty + 1]]); } // both hands on one spot of the pole
  else if (f === F.trunk || f === F.shake || f === F.shake2) { down(Bk, 7); arm([Fr, [14, ty + 1], [16, ty]]); }
  else if (f === F.capHold || f === F.capFull || f === F.capW || f === F.capW + 1) {
    // an upturned cap in both hands
    H(10, 18, ty + 2, "x"); H(10, 18, ty + 3, "m"); H(11, 17, ty + 4, "m"); H(12, 16, ty + 5, "m"); P(14, ty + 6, "x"); H(18, 19, ty + 4, "x");
    if (f !== F.capHold) { H(11, 12, ty + 1, "R"); H(13, 14, ty + 1, "Y"); H(15, 17, ty + 1, "V"); H(12, 13, ty, "P"); H(15, 16, ty, "Y"); }
    arm([Bk, [8, ty + 4], [10, ty + 4]]); arm([Fr, [14, ty + 5], [17, ty + 4]]);
  } else if (f === F.ringW || f === F.ringW + 1 || f === F.ringChest) { const ry = ty + 3; ringAt(P, 11, ry); arm([Bk, [6, ty + 3], [4, ry]]); arm([Fr, [15, ty + 3], [17, ry]]); }
  else if (f === F.ringLap) { ringAt(P, 11, hip - 2); arm([Bk, [6, ty + 3], [4, hip - 2]]); arm([Fr, [15, ty + 3], [17, hip - 2]]); }
  else if (f === F.ringBrow) { ringAt(P, 10, hy); arm([Bk, [4, ty + 1], [3, hy]]); arm([Fr, [16, ty + 1], [16, hy]]); }
  else if (f === F.ringHead) { ringAt(P, 10, hy - 1); down(Bk, 8); arm([Fr, [12, ty + 3], [13, ty + 4]]); }
  else if (f === F.ringSide) { ringAt(P, 13, 20); down(Bk, 8); arm([Fr, [16, ty + 1], [17, 20]]); }
  else if (f === F.apron || f === F.give) {
    // her apron held up by its corners, sweets lying in it
    for (let y = hip - 3; y <= hip + 1; y++) { const in2 = Math.max(0, y - hip + 1); H(9 + in2, 15 - in2, y, y >= hip ? "w" : "z"); }
    for (const [x, c] of [[10, "R"], [11, "Y"], [12, "V"], [13, "P"], [14, "R"]]) { P(x, hip - 4, c); if (x % 2) P(x, hip - 5, c === "Y" ? "R" : "Y"); }
    arm([Bk, [7, ty + 4], [8, hip - 3]]);
    if (f === F.apron) arm([Fr, [15, ty + 3], [15, hip - 3]]); else arm([Fr, [13, ty + 4], [15, ty + 6]]);
  } else if (climbing) {
    // the trunk stands in front of him (columns 11 to 15): one arm goes round it
    const hug = (sh, y) => arm([sh, [13, y + 1], [15, y]]);
    // the forearm over the crown's front rim, the hand hidden behind it
    const hook = () => { for (const [a, b] of [[Fr, [14, ty - 1]], [[14, ty - 1], [16, ty + 1]]]) for (const o2 of [0, 1]) line(g, a[0], a[1] + o2, b[0], b[1] + o2, sleeve); };
    if (f === F.arms) { hug(Fr, ty - 2); hug(Bk, ty - 3); }
    else if (f === F.knees || f === F.hang) { hug(Fr, ty + 1); hug(Bk, ty - 1); }
    else if (f === F.waveL) { hook(); arm([Bk, [5, ty + 2], [3, ty - 1]]); }
    else if (f === F.waveR) { hook(); arm([Bk, [4, ty + 3], [1, ty + 1]]); }
    else if (f === F.intoCrown) { hook(); arm([Bk, [4, ty + 3], [3, ty]]); }
    else if (f === F.swing) { hook(); arm([Bk, [6, ty + 4], [6, ty + 7]]); }
    else if (f === F.fling) { hook(); arm([Bk, [5, ty + 4], [1, ty + 3]]); }
    else if (f === F.swingF) { hug(Bk, ty - 1); arm([Fr, [12, ty + 4], [12, ty + 7]]); }
    else if (f === F.flingF) { hug(Bk, ty - 1); arm([Fr, [14, ty + 4], [17, ty + 3]]); }
    else if (f === F.empty) { hook(); arm([Bk, [5, ty + 4], [3, ty + 1]]); H(0, 5, ty + 1, "s"); }
    else if (wiping) { hug(Fr, ty + 1); const y = hy + 1, x = f === F.wipe ? 10 : 12; line(g, 8, ty, 4, y + 1, sleeve); line(g, 7, ty, 3, y + 1, sleeve); H(4, x, y, "z"); H(x + 1, x + 2, y, "s"); }
  }
  else { const s = walkF === 0 ? 1 : walkF === 2 ? -1 : 0; down(Bk, 7 - s); down(Fr, 12 + s); }
  // the rope round his waist and the trunk
  if (o.roll && climbing) { const y = hip - 1; H(7, 17, y, "r"); P(17, y - 1, "r"); P(16, y - 2, "r"); H(12, 15, y - 2, "r"); }
  if (outfit === "n") { H(6 + lean, 8 + lean, ty, "n"); H(12 + lean, 14 + lean, ty, "n"); P(6 + lean, ty + 1, "I"); P(14 + lean, ty + 1, "I"); }
  return out(g);
}
const sheet = (who, outfit) => Array.from({ length: NF }, (_, f) => person(WHO[who], outfit, f));

// ---- the trunk, the crown and the other things
const CROWN = (w, h, lean, snow) => {
  const g = grid(w, h), cx = (w - 1) / 2, cy = (h - 1) / 2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const r = Math.hypot((x - cx) / (w / 2), (y - cy) / (h / 2));
    if (r <= 1.02 && r >= 0.52) px(g, x, y, (x * 3 + y * 5 + lean) % 4 === 0 ? "J" : (x + y * 2 + lean) % 3 ? "g" : "j");
  }
  // flowers all round the ring: blue, white and yellow
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2, x = Math.round(cx + Math.cos(a) * (w / 2 - 2.4)), y = Math.round(cy + Math.sin(a) * (h / 2 - 1.6));
    const c = ["u", "z", "Y"][i % 3];
    px(g, x, y, c); px(g, x + 1, y, c); px(g, x, y - 1, i % 3 === 1 ? "Y" : c);
  }
  for (const [x, y] of [[2, 1], [w - 3, 2], [5, h - 2], [w - 6, h - 2]]) px(g, x + lean, y, "j");
  if (snow) for (let x = 2; x < w - 2; x++) for (let y = 0; y < h; y++) if (g[y][x] !== ".") { px(g, x, y, "n"); if (x % 3) px(g, x, y + 1, "z"); break; }
  return out(g);
};
const HEDGE = (f) => {
  const g = grid(16, 10), [, H] = pen(g), dy = f === 2 ? 1 : 0;
  blob(g, 6, 5, 6, 3.6, "q"); for (let i = 0; i < 9; i++) px(g, 1 + i, 2 + (i % 2), "x"), px(g, 2 + i, 4 + ((i + 1) % 2), "x");
  blob(g, 11, 6 + dy, 2.4, 2, "L"); H(13, 14, 7 + dy, "L"); px(g, 15, 7 + dy, "e"); px(g, 12, 5 + dy, "e");
  for (const x of f === 1 ? [3, 9] : [4, 8]) H(x, x + 1, 9, "c");
  return out(g);
};
const SWEET = ["R", "Y", "V", "P"].map((c) => out((() => { const g = grid(3, 2), [, H] = pen(g); H(0, 2, 0, c); H(0, 2, 1, c); px(g, 1, 0, "z"); return g; })()));
const BOOTS = ["..xx..xx.", "..xx..xx.", "..xx..xx.", "..xxx.xxx"].map((r) => r.padEnd(10, "."));
const NOTE = ["..KK", "..K.", "..K.", "KKK.", "KKK."];
const LEAF = ["..jjg", ".jzgg", "jggJ.", "gJJ..", "q...."];
const POT = ["..zz..", ".zzzz.z", "zzzzzzz", "zBBBBz.", ".zzzz.."].map((r) => r.padEnd(7, "."));
const CUP = ["zzz.", "zzzz", "zz.."];
const SLICE = ["LLLL", "DLLD", "llll"];
const TABLE = (pot) => {
  const g = grid(28, 17), [P, H] = pen(g);
  for (let y = 7; y <= 11; y++) H(1, 26, y, "z");
  H(1, 26, 7, "A"); for (let x = 1; x <= 26; x += 3) P(x, 11, "w");
  for (const x of [3, 23]) for (let y = 12; y <= 16; y++) H(x, x + 1, y, "m");
  // a long plain loaf cake, cut in slices
  for (let y = 4; y <= 6; y++) H(13, 23, y, y === 4 ? "D" : "L");
  for (const x of [16, 19, 22]) for (let y = 4; y <= 6; y++) P(x, y, "l");
  H(3, 4, 6, "z"); H(9, 10, 6, "z"); H(3, 4, 5, "m"); H(9, 10, 5, "m");
  if (pot) POT.forEach((r, j) => [...r].forEach((c, i) => c !== "." && P(5 + i, 2 + j, c === "z" ? "w" : c)));
  return out(g);
};
const BENCH = (ring) => {
  const g = grid(48, 9), [P, H] = pen(g);
  H(0, 47, 4, "D"); H(0, 47, 5, "q");
  for (const x of [3, 23, 43]) for (let y = 6; y <= 8; y++) H(x, x + 1, y, "q");
  if (ring) ringAt(P, 30, 2); // where the child lays it down
  return out(g);
};
const HEAP = (() => {
  const g = grid(16, 8);
  blob(g, 8, 7, 8, 5.5, "g");
  for (let i = 0; i < 26; i++) px(g, 2 + ((i * 7) % 12), 3 + ((i * 3) % 5), i % 7 === 0 ? "u" : i % 9 === 0 ? "z" : i % 5 === 0 ? "Y" : i % 2 ? "j" : "J");
  return out(g);
})();
const art = (frames, o) => ({ frames, pal: KF_PAL, ...o });
const OUTFITS = ["s", "h", "c", "r", "n"];
const ART = {
  crown: art([CROWN(23, 9, 0, false), CROWN(23, 9, 1, false), CROWN(23, 9, 0, true)]),
  small: art([CROWN(17, 7, 0, false), CROWN(17, 7, 1, false), CROWN(17, 7, 0, true)]),
  hedge: art([0, 1, 2].map(HEDGE)), sweet: art(SWEET, { ring: false }), boots: art([BOOTS]), note: art([NOTE], { ring: false }),
  leaf: art([LEAF]), pot: art([POT]), cup: art([CUP]), slice: art([SLICE]), table: art([TABLE(false), TABLE(true)]), bench: art([BENCH(false), BENCH(true)]), heap: art([HEAP]),
};
for (const who of Object.keys(WHO)) for (const o of OUTFITS) ART[`${who}_${o}`] = { pal: KF_PAL, get frames() { return sheet(who, o); } };
const sprites = lazyArt(ART);

// ---- the story
// what each part of the day plays: n is how many sequences of it the date has seen
function sceneOf(ctx) {
  return [["green"], ["raise"], ["bind", "green"], ["march", "climb", "dance"], ["dance", "coffee"], ["green"]][cell(ctx)];
}
function planOf(ctx, n = 0, st = {}) {
  const c = cell(ctx), list = sceneOf(ctx);
  const scene = c === 3 ? (n < 2 ? list[n] : n % 2 ? "climb" : "dance") : list[n % list.length];
  const storm = ctx.family === "storm" || ctx.family === "exceptional";
  const t = ctx.temperature != null ? ctx.temperature : 20;
  const heat = t >= 30 || ctx.band === "hot";
  const cold = ctx.band === "cold" || ctx.band === "freezing" || ctx.family === "snow";
  const outfit = ctx.family === "snow" ? "n" : ctx.family === "rain" || storm ? "r" : cold ? "c" : heat || t >= 25 ? "h" : "s";
  const climbs = (st.climbs || 0);
  return {
    scene, cell: c, storm, heat, warm: heat || t >= 25, cold, frost: ctx.band === "freezing", outfit, climbing: ctx.family === "snow" ? "n" : "s",
    rain: ctx.family === "rain", snow: ctx.family === "snow", fog: ctx.family === "fog", wind: windOf(ctx) >= 2, lamp: c === 0 || c === 5,
    // the climb of the date: the first in full, later ones from the crown, from the fourth with an empty crown
    full: climbs === 0, handfuls: climbs === 0 ? 3 : 1, empty: climbs >= 3,
    grass: c >= 4,
  };
}
// The trunk's height on a card (px): three persons of 46 px, two where the room is short.
const TALL = 138, LOWER = 92, PERSON = 46;
const heightFor = (room) => (room >= TALL + 22 ? TALL : room >= LOWER + 22 ? LOWER : 0);
function stageOn(cards, view) {
  const list = cards.map((c) => ({ c, h: heightFor(c.top - view.y) })).filter((p) => p.h);
  const wide = list.filter((p) => p.c.width >= 240);
  if (wide.length) {
    const tall = wide.filter((p) => p.h === TALL), best = (tall.length ? tall : wide);
    return { mode: "wide", card: best[0].c, h: best[0].h };
  }
  // On a card under 240 px the climber would not fit under the card above: the walk.
  return { mode: "walk", card: null, h: 0 };
}
// What a stage can play of a scene.
const formOf = (scene, stage) => (stage.mode === "wide" ? scene : "walk");

// ---- on the cards
const yOf = (c) => c.top - (c.cap ? 2 : 0);
function stageFor(run, D) {
  const all = DECOR.forPass(run.owner), had = D.stage;
  if (had && had.card) {
    const k = all.find((c) => c.el === had.card.el);
    if (k && k.width === had.card.width) return { ...had, card: k };
  }
  const list = blankFirst(upperCards(all, 150, 0.96).sort((a, b) => b.width - a.width || a.top - b.top), { w: 60, up: TALL + 10 });
  return (D.stage = stageOn(list, { y: KEEP.y, w: innerWidth }));
}
const layDir = (card, x) => (x > (card.l + card.r) / 2 ? -1 : 1);
// The trunk's box: 56 wide, the foot in its middle; lying, it reaches to the right over the card.
const TW = 56;
function drawTrunk(box) {
  const d = box.data, S = sprites(), h = d.h, cr = h === TALL ? S.crown : S.small, cf = d.snow ? 2 : 0;
  const pole = h - 6, wet = d.wet ? ["#a8895c", "#8a6d45", "#c0a171"] : ["#e5c68f", "#b99263", "#f3dcae"];
  const shaft = `<div style="position:absolute;left:${TW / 2 - 5}px;bottom:0;width:10px;height:${pole}px;box-sizing:border-box;border:1px solid #6f5233;border-radius:2px 2px 0 0;background:linear-gradient(90deg,${wet[2]} 0 30%,${wet[0]} 30% 65%,${wet[1]} 65%)"></div>`;
  const top = `<div data-kf="crown" style="position:absolute;left:0;top:0;width:100%;height:0">${frameHtml(cr, cf, Math.round((TW - cr.w) / 2), Math.round(box.h - pole - cr.h / 2 - 2), { attrs: 'data-kf="ring"', style: d.fog ? "opacity:0.06" : "" })}</div>`;
  const glow = d.lamp ? glowHtml(44, TW / 2, box.h - pole - 4) : "";
  // it lies towards the side of the card that has the room
  const dir = layDir(box.card, box.x + TW / 2), lay = (d.ang || 0) * dir;
  // on two trestles in the small hours
  const trestle = (x) => `<div style="position:absolute;left:${TW / 2 + x}px;bottom:0;width:4px;height:12px;background:#6f5233"></div><div style="position:absolute;left:${TW / 2 + x - 5}px;bottom:11px;width:14px;height:3px;background:#6f5233"></div>`;
  box.el.innerHTML = (d.trestles ? trestle(28 * dir - 2) + trestle(Math.round(h * 0.7) * dir - 2) : "")
    + `<div data-kf="trunk" data-h="${h}" data-ang="${lay}" style="position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:${TW / 2}px 100%;transform:translateY(${lay ? -(d.trestles ? 17 : 0) : 0}px) rotate(${lay}deg)">${glow}${shaft}${top}</div>`;
}
function trunkOn(run, X, o) {
  const d0 = X.W.trunk, card = X.card;
  const h = X.st.h;
  const data = { h, wet: X.p.rain || X.p.storm, fog: X.p.fog, snow: X.p.snow, lamp: X.p.lamp, ang: 0, trestles: false, ...o };
  const key = JSON.stringify(data);
  if (propLive(d0) && X.W.trunkOn === card.el && (X.W.trunkLies || !(data.ang || data.trestles))) {
    if (X.W.trunkKey !== key) { Object.assign(d0.data, data); DECOR.redraw(d0); X.W.trunkKey = key; }
    return d0;
  }
  if (propLive(d0)) DECOR.retire(d0);
  X.W.trunkOn = card.el; X.W.trunkKey = key; X.W.trunkLies = !!(data.ang || data.trestles);
  const ch = h + 14, lies = !!(data.ang || data.trestles);
  if (X.p.wind || X.p.storm) run.later(700, () => flutter(run, X));
  return (X.W.trunk = run.decorate({
    id: "kf-trunk", zone: "centre-top", at: 0.5, w: TW, h: ch, inset: 10, sink: 2, data, reach: lies ? { t: 4, l: h, r: h } : { t: 4 },
    pick: onCardEl(card.el), draw: drawTrunk, grow: (b) => fadeIn(b, 600), leave: fadeOut,
  }));
}
// in a wind the crown's leaves flutter
function flutter(run, X) {
  const d = X.W.trunk;
  if (!propLive(d) || run.dead) return;
  const b = firstBox(d), el = b && b.el.querySelector('[data-kf="ring"]');
  const sp = d.data.h === TALL ? X.S.crown : X.S.small;
  if (el) { X.flip = !X.flip; if (!d.data.snow) setFrame(el, sp, X.flip ? 1 : 0); el.style.marginLeft = `${X.flip ? 3 : -3}px`; }
  run.later(260, () => flutter(run, X));
}
// A little thing standing on a card: its own decoration, kept for the window.
function thing(run, X, key, x, sp, f, data = {}) {
  const d0 = X.W[key], card = X.card;
  if (propLive(d0) && X.W[`${key}On`] === card.el) { if (d0.data.f !== f) { d0.data.f = f; DECOR.redraw(d0); } return d0; }
  if (propLive(d0)) DECOR.retire(d0);
  X.W[`${key}On`] = card.el;
  const at = Math.max(0.02, Math.min(0.98, (x - card.l) / (card.r - card.l)));
  const d = (X.W[key] = run.decorate({
    id: `kf-${key}`, zone: "centre-top", at, w: sp.w, h: sp.h, inset: 2, sink: 2, data: { f, ...data }, pick: onCardEl(card.el),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); }, grow: (b) => fadeIn(b, 600), leave: fadeOut,
  }));
  d.slide = false;
  DECOR.redraw(d);
  return d;
}
const clearThings = (X, keep) => ["table", "bench", "heap"].forEach((k) => {
  const d = X.W[k];
  if (!keep.includes(k) && propLive(d)) { X.W[k] = null; DECOR.retire(d); }
});
// where the trunk's foot stands (the core may slide the box along the card)
function footX(X, d) { const b = firstBox(d); return b ? b.x + b.w / 2 : (X.card.l + X.card.r) / 2; }

// ---- people
function fig(X, who, o = {}) {
  const S = X.S, name = o.name || who;
  const m = { who, kid: !!WHO[who].child };
  const outfit = who === "climber" ? X.p.climbing : X.p.outfit;
  const a = X.C.actor(S[`${who}_${outfit}`], name, {
    speed: o.speed,
    dress: (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, glow: 64, mouth: [6, m.kid ? 32 : 20] }),
  });
  a.el.dataset.who = who;
  a.el.style.opacity = "0";
  m.a = a;
  X.people.push(m);
  return m;
}
const fade = (X, el, from, to, ms = 400, delay = 0) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms, "linear", delay);
const pose = (X, m, f, d) => X.C.pose(m.a, f, d != null ? d : m.a.d);
const wait = (X, ms) => $(X.C.wait(ms));
// Fade in at x0 already walking, to x1, ending in pose f facing d.
async function enter(X, m, x0, x1, d, f = F.stand, delay = 0, y = X.y) {
  const { C } = X, a = m.a;
  if (delay) await wait(X, delay);
  C.place(a, x0, y, Math.sign(x1 - x0) || d);
  const seen = fade(X, a.el, 0, 1);
  if (Math.abs(x1 - x0) > 2) await $(C.walk(a, X.leg, x1, a.speed));
  await $(seen);
  C.pose(a, f, d);
  return true;
}
// Walk to x1 and fade out while still walking.
async function goOff(X, m, x1, delay = 0) {
  const { C } = X, a = m.a;
  if (delay) await wait(X, delay);
  const ms = (Math.abs(x1 - a.x) / a.speed) * 1000;
  const gone = fade(X, a.el, 1, 0, 450, Math.max(0, ms - 450));
  await $(C.walk(a, X.leg, x1));
  await $(gone);
  a.el.style.opacity = "0";
  return true;
}
// a point of a figure's grid on the screen
const at = (a, col, row) => ({ x: a.x + a.d * ((col + 1.5) * 2 - a.w / 2), y: a.y - a.h + (row + 1.5) * 2 });
// a little picture on the stage, its bottom centre at (x, y)
function put(X, sp, f, x, y) {
  const el = frameEl(sp, f, Math.round(x - sp.w / 2), Math.round(y - sp.h));
  X.run.stage.appendChild(el);
  X.loose.push(el);
  return el;
}
const slide = (X, el, dx, dy, ms, easing = "ease-in-out") => $(X.C.move(el, [{ transform: el.style.transform || "translate(0px,0px)" }, { transform: `translate(${dx}px,${dy}px)` }], ms, easing).then((ok) => { if (ok) el.style.transform = `translate(${dx}px,${dy}px)`; return ok; }));
const gone = async (X, el, ms = 250) => { await $(fade(X, el, 1, 0, ms)); el.remove(); };
function notes(X, m, n = 3, step = 420) {
  for (let i = 0; i < n; i++) {
    const p = at(m.a, 19, (m.kid ? 10 : 4));
    rise(X.run, X.run.stage, X.S.note, p.x, p.y - 2 - i * 4, { delay: i * step, up: 18, dx: m.a.d * (8 + i * 4), ms: 1300, clear: true });
  }
}
// The band plays on while a scene runs.
function playing(X, band, ms) {
  return Promise.all(band.map((m, i) => X.C.hold([[m.a, i === 2 ? [F.play, F.play2] : [F.play, F.play, F.play2], m.a.d]], ms, i === 2 ? 300 : 520)));
}
// Where the hand of a child's pose holds a thing (column, row of its grid).
const HAND = { [F.high]: [16.5, 17], [F.hold]: [16.5, 17], [F.reach]: [16.5, 17], [F.pocket]: [12.5, 19], [F.bend]: [17.5, 23] };
const unhold = (m) => m.a.el.querySelectorAll('[data-look="sweet"],[data-look="slice"]').forEach((el) => el.remove());
// Pose a child with things in its hand: one place for all that is held, so a
// thing is at the hand of the pose that shows. items: [sprite, frame, look].
function holds(X, m, f, d = m.a.d, items = m.items || []) {
  pose(X, m, f, d);
  unhold(m);
  m.items = items;
  const [col, row] = HAND[f];
  items.forEach(([sp, k, look], i) => wearFrame(m.a.el, sp, Math.round((col + 1.5 - i * 2) * 2 - sp.w / 2), Math.round((row + 1.5) * 2 - sp.h / 2), look, k));
  m.a.carry = f === F.high || f === F.hold ? F.hold : null; // walking on, the palm stays up
}
// the things go into the pocket
async function pocket(X, m) {
  if (!m.items || !m.items.length) return true;
  holds(X, m, F.pocket);
  await wait(X, 300);
  unhold(m);
  m.items = [];
  m.a.carry = null;
  pose(X, m, F.stand);
  return true;
}
const sweetIn = (X, k) => [[X.S.sweet, k, "sweet"]];

// A handful of sweets from (x0, y0) falls to the card and stays there.
function spray(X, x0, y0, spots, floor = X.y) {
  return Promise.all(spots.map(async (s, i) => {
    const el = await $(X.C.toss(X.S.sweet, i % 4, { x: x0, y: y0 }, { x: s.x, y: floor + 1 }, 6 + (i % 3) * 4, 800 + (i % 4) * 90, { keep: true }));
    X.loose.push(el);
    X.lying.push({ el, x: s.x, own: s.own, n: s.n, k: i % 4 });
    return true;
  }));
}
// A child runs to its own sweets, one after the other, stoops, and has each in
// its hand. The sweets lie so that children keep a body's width apart.
async function gather(X, m, delay = 0) {
  const { C } = X, own = X.lying.filter((s) => s.own === m).sort((a, b) => a.n - b.n);
  if (!own.length) return true;
  await wait(X, delay);
  for (let i = 0; i < own.length; i++) {
    const s = own[i];
    // at the card's end the child comes from inside, never past the corner
    const d = s.x > X.card.r - 30 ? 1 : s.x < X.card.l + 30 ? -1 : Math.sign(s.x - m.a.x) || m.a.d;
    await $(C.walk(m.a, X.leg, s.x - d * 14, X.p.wind ? 90 : 60));
    holds(X, m, F.bend, d, sweetIn(X, s.k));
    await wait(X, 120);
    s.el.remove();
    await wait(X, 350);
    if (i < own.length - 1) await pocket(X, m);
  }
  return true;
}

// ---- the scenes
// three sweets nobody found, in the grass at dusk and at night
const lieAbout = (X, tx) => [50, 84, 116].map((dx, i) => put(X, X.S.sweet, [0, 1, 3][i], tx + layDir(X.card, tx) * dx, X.y + 1));
async function green(X) {
  const { run, C, p } = X;
  const small = p.cell === 0;
  const d = trunkOn(run, X, small ? { ang: 88, trestles: true } : {});
  const tx = footX(X, d);
  const sweets = p.grass && !small ? lieAbout(X, tx) : [];
  const h = C.actor(X.S.hedge, "hedgehog", { speed: 28, cycle: 420, n: 2 });
  h.el.dataset.who = "hedgehog";
  h.still = null;
  const x0 = X.card.l + 20, x1 = X.card.r - 20;
  C.place(h, x0, X.y, 1); C.pose(h, 0, 1);
  h.el.style.opacity = "0";
  const walk = async (x) => { await $(C.hold([[h, [0, 1]]], 60, 60)); const ms = (Math.abs(x - h.x) / 28) * 1000, cyc = C.hold([[h, [0, 1]]], ms, 210); await $(C.move(h.el, [{ transform: h.el.style.transform }, { transform: h.el.style.transform.replace(/translate(3d)?\(([-\d.]+)px/, (s, three, px0) => s.replace(px0, String(+px0 + (x - h.x)))) }], ms, "linear")); C.place(h, x, X.y, 1); await $(cyc); };
  fade(X, h.el, 0, 1, 600);
  const sniffAt = sweets.length ? tx + layDir(X.card, tx) * 84 - 16 : tx - 30;
  await walk(Math.max(x0 + 10, Math.min(sniffAt, x1 - 40)));
  await $(C.hold([[h, [2, 0]]], 1800, 320));
  // on to the card's end, fading only there, still trundling
  const end = X.card.r - 6, ms = (Math.abs(end - h.x) / 28) * 1000;
  const away = fade(X, h.el, 1, 0, 600, Math.max(0, ms - 600));
  await walk(end);
  await $(away);
}
// The places along the card, as x on the screen. The side of the trunk with
// more room has the band, the couples and the table at its end; the other side
// the children. Where both sides are wide, the table and two children go right.
const TABLE_W = 100;
// Children stand nearest the trunk, SLOT apart, so that none is ever behind
// anybody; the couples arm in arm and the band follow towards the card's end.
const KID = 64, SLOT = 28;
function placesOn(card, tx, { storm = false, wind = false } = {}) {
  const roomL = tx - card.l, roomR = card.r - tx, two = card.width >= 420;
  const even = Math.min(roomL, roomR) >= 150;
  const s = !even && roomR > roomL ? 1 : -1, t = even ? 1 : s;
  const room = s < 0 ? roomL : roomR, other = s < 0 ? roomR : roomL, end = (side) => (side < 0 ? card.l : card.r);
  const P = { two, side: s, tableSide: t, kidSide: {}, slot: {} };
  const across = other >= 110 ? ["kid2", "kid3"] : other >= 76 ? ["kid2"] : [];
  const own = ["kid1", "kid2", "kid3"].filter((k) => !across.includes(k));
  const kidAt = (k, side, x) => { P.kidSide[k] = side; P.slot[k] = P[k] = tx + side * x; };
  across.forEach((k, i) => kidAt(k, -s, KID + i * SLOT));
  own.forEach((k, i) => kidAt(k, s, KID + i * SLOT));
  let from = KID + (own.length - 1) * SLOT + 24 + (wind && s > 0 ? 20 : 0);
  if (storm) {
    // in a storm nobody walks about: she stands between two of them
    P.girl = tx + s * (KID + SLOT);
    kidAt("kid1", s, KID); kidAt("kid2", s, KID + 2 * SLOT);
    delete P.kidSide.kid3; P.kid3 = null;
    if (across.includes("kid3")) kidAt("kid3", -s, KID);
    from = KID + 2 * SLOT + 24;
  }
  // [who, the room it takes]: a girl and her lad 18 px apart
  const grown = [...(storm ? [] : [["girl", 18]]), ["lad", 22], ...(two ? [["girl2", 18], ["lad2", 22]] : [])];
  const sum = grown.reduce((n, g) => n + g[1], 0) + 3 * 26;
  const table = card.width >= 300 && room - from - sum >= TABLE_W * 0.6;
  const avail = room - from - 4 - (table && t === s ? TABLE_W - 8 : even && t !== s ? 0 : 0);
  const k = Math.max(0.6, Math.min(1.3, avail / sum));
  let d = from;
  for (const [name, w] of grown) { P[name] = tx + s * d; d += name.startsWith("girl") ? 18 : w * Math.max(1, k); }
  P.band = [0, 1, 2].map((i) => tx + s * Math.min(room - 10, d + (i + 0.3) * 26 * k));
  P.table = table || (even && card.width >= 300);
  P.tableX = end(t) - t * 50;
  P.guest = P.tableX - t * 36; // the inner one, facing out
  P.guestW = P.tableX + t * 36;
  P.end = end(s) - s * 6;
  P.start = end(-s) + s * 6;
  return P;
}
function company(X, tx, { guests = true } = {}) {
  const P = placesOn(X.card, tx, { storm: X.p.storm, wind: X.p.wind }), m = {};
  m.band = ["trumpet", "tuba", "drum"].map((w) => fig(X, w));
  m.girl = fig(X, "girl"); m.lad = fig(X, "lad");
  if (P.two) { m.girl2 = fig(X, "girl2"); m.lad2 = fig(X, "lad2"); }
  m.kids = ["kid1", "kid2", "kid3"].map((w) => fig(X, w));
  if (P.table && guests) { m.guest = fig(X, "guest"); m.guestW = fig(X, "guestW"); }
  return { P, m };
}
const tableUp = (X, P, f = 1) => { if (P.table) thing(X.run, X, "table", P.tableX, X.S.table, f); };
// the end of the card a place is nearer to, as seen from the trunk
const endFor = (X, x) => (x < X.tx ? X.card.l + 6 : X.card.r - 4);
// the table with the guests at the card's right end
async function seatGuests(X, P, m) {
  tableUp(X, P);
  if (!m.guest) return true;
  const t = P.tableSide, e = t < 0 ? X.card.l + 6 : X.card.r - 4;
  await Promise.all([enter(X, m.guest, e, P.guest, t, F.sit), enter(X, m.guestW, e, P.guestW, -t, F.sit, 900)]);
  return true;
}
const fanGuests = (X, m, ms) => (X.p.warm && m.guest ? X.C.hold([[m.guestW.a, [F.fan, F.fan2]]], ms, 300) : Promise.resolve(true));
// People come in one behind the other from the end of their side, whoever goes
// furthest first: nobody walks inside or past another.
function fileIn(X, list, gap = 460) {
  const sides = [[], []];
  for (const it of list) if (it.x != null) sides[it.x < X.tx ? 0 : 1].push(it);
  return Promise.all(sides.flatMap((side) => side.sort((a, b) => Math.abs(b.x - endFor(X, b.x)) - Math.abs(a.x - endFor(X, a.x)))
    .map((it, i) => enter(X, it.q, endFor(X, it.x), it.x, it.x < X.tx ? 1 : -1, it.f, i * gap, it.y != null ? it.y : X.y))));
}
async function march(X) {
  const { run, C } = X, d = trunkOn(run, X), tx = footX(X, d);
  X.tx = tx;
  const { P, m } = company(X, tx);
  tableUp(X, P);
  // one file from the far end: the trumpet first, then the couples arm in arm
  // (he leads, she holds on), the children skipping behind
  const e = P.start;
  const line = [
    ...m.band.map((q, i) => ({ m: q, x: P.band[2 - i] })),
    ...[["lad2", "lad2"], ["girl2", "girl2"], ["lad", "lad"], ["girl", "girl"]].filter(([k]) => m[k]).map(([k, n]) => ({ m: m[k], x: P[n], link: true })),
    ...m.kids.map((q, i) => ({ m: q, x: P[`kid${i + 1}`], skip: true })),
  ].filter((it) => it.x != null);
  // whoever goes furthest from the end walks first: nobody passes anybody
  const order = [...line].sort((a, b) => Math.abs(b.x - e) - Math.abs(a.x - e));
  let delay = 0;
  const walks = order.map((it) => {
    const mine = delay += it.m.who.startsWith("girl") ? 320 : 480;
    return (async () => {
      const q = it.m, x1 = it.x, speed = 60;
      await wait(X, mine);
      q.a.speed = speed;
      C.place(q.a, e, X.y, Math.sign(x1 - e));
      if (it.link) q.a.carry = F.link;
      const seen = fade(X, q.a.el, 0, 1);
      if (WHO[q.who].horn) notes(X, q, 2, 900);
      if (it.skip) run.fx(q.a.el.sq, [0, -10, 0].map((v) => ({ transform: `translateY(${v}px)` })), { duration: 520, iterations: Math.ceil(Math.abs(x1 - e) / speed / 0.52) });
      await $(C.walk(q.a, X.leg, x1, speed));
      await $(seen);
      if (!it.link) q.a.carry = null;
      pose(X, q, WHO[q.who].horn ? F.play : it.link ? F.link : F.stand, x1 < tx ? 1 : -1);
      return true;
    })();
  });
  await Promise.all(walks);
  // a half ring: those nearest the trunk step back, on the green
  const xs = line.map((it) => it.x), span = Math.max(...xs.map((x) => Math.abs(x - tx))) || 1;
  const grass = trodden(X, Math.min(...xs) - 16, Math.max(...xs) + 16, 10);
  fade(X, grass, 0, 1, 500);
  await Promise.all(line.map((it) => {
    const dy = Math.round(10 * Math.max(0, 1 - (Math.abs(it.x - tx) - KID) / (span - KID || 1)));
    it.m.a.carry = null;
    return $(C.jump(it.m.a, it.x, X.y - dy, 2, WHO[it.m.who].horn ? F.play : F.stand, 500));
  }));
  line.forEach((it) => pose(X, it.m, WHO[it.m.who].horn ? F.play : F.stand, it.x < tx ? 1 : -1));
  await Promise.all([seatGuests(X, P, m), playing(X, m.band, 3600)]);
  notes(X, m.band[0]);
  await Promise.all([playing(X, m.band, 1800), fanGuests(X, m, 1800)]);
  await Promise.all(line.map((it) => $(C.jump(it.m.a, it.x, X.y, 2, F.stand, 400))));
  await gone(X, grass);
  await homeward(X, P, m);
}
// A patch of trodden green under people who stand a step back.
function trodden(X, x0, x1, deep) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:${x0}px;top:${X.y - deep - 3}px;width:${x1 - x0}px;height:${deep + 5}px;border-radius:50%;background:radial-gradient(closest-side,rgba(90,150,60,.55),rgba(90,150,60,.2));z-index:0`;
  X.run.stage.insertBefore(el, X.run.stage.firstChild);
  X.loose.push(el);
  return el;
}
// Everybody walks off: the left half to the left end, the right half to the right.
async function homeward(X, P, m) {
  const l = X.card.l + 6, r = X.card.r - 4;
  const who = X.people.filter((q) => q.a.el.isConnected && +q.a.el.style.opacity !== 0 && !["climber", "climberBare"].includes(q.who));
  const left = who.filter((q) => q.a.x < X.tx).sort((a, b) => a.a.x - b.a.x);
  const right = who.filter((q) => q.a.x >= X.tx).sort((a, b) => b.a.x - a.a.x);
  who.forEach((q) => { q.a.speed = 70; });
  // sweets go into a pocket before anybody walks off
  await Promise.all(who.map((q) => pocket(X, q)));
  await Promise.all([...left.map((q, i) => goOff(X, q, l, i * 450)), ...right.map((q, i) => goOff(X, q, r, i * 450))]);
  return true;
}
async function climb(X) {
  const { run, C, p, D } = X;
  const d = trunkOn(run, X), tx = footX(X, d), h = d.data.h, y = X.y;
  X.tx = tx;
  const full = p.full, handfuls = p.handfuls, empty = p.empty;
  if (!p.storm) diaryMark(D, "climbs", (D.st.climbs || 0) + 1);
  const { P, m } = company(X, tx);
  const lad = fig(X, "climber");
  const climbX = tx - 7, topY = y - (h - 44);
  // his boots stand on the grass on his free side, a step from the trunk
  const bootsX = tx - 38, byBoots = bootsX + 9;
  const bootsDown = () => { const el = put(X, X.S.boots, 0, bootsX, y + 1); X.run.stage.prepend(el); return el; };
  // everybody stands back in a half ring, out of a body's width of the foot
  const stand = [], here = [];
  const go = (q, x, f) => here.push({ q, x, f });
  tableUp(X, P);
  m.band.forEach((q, i) => go(q, P.band[i], F.play));
  go(m.lad, P.lad, F.stand); go(m.girl, P.girl, F.stand);
  if (P.two) { go(m.lad2, P.lad2, F.stand); go(m.girl2, P.girl2, F.stand); }
  if (m.guest) { go(m.guest, P.guest, F.sit); go(m.guestW, P.guestW, F.sit); }
  m.kids = m.kids.filter((k, i) => P[`kid${i + 1}`] != null);
  m.kids.forEach((k) => go(k, P[`kid${k.who.slice(3)}`], F.stand));
  stand.push(fileIn(X, here));
  // the climber: in full from the ground; later he is up at the crown already
  const lx = X.card.l + 6;
  if (p.storm) stand.push(enter(X, lad, lx, tx - 14, 1, F.trunk, 0));
  else if (full) stand.push(enter(X, lad, lx, byBoots, -1, F.stand, 0));
  else {
    stand.push((async () => {
      await wait(X, 100);
      C.place(lad.a, climbX, topY, 1); pose(X, lad, F.hang, 1);
      C.swap(lad.a, X.S[`climberBare_${p.climbing}`]);
      await $(fade(X, lad.a.el, 0, 1, 600));
    })());
  }
  await Promise.all(stand);
  if (p.fog) {
    // he climbs up into the fog
    const puffs = document.createElement("div");
    puffs.style.cssText = `position:absolute;left:${tx - 52}px;top:${y - h - 22}px;width:104px;height:62px;background:radial-gradient(42px 22px at 36% 40%,rgba(214,219,228,.85),rgba(214,219,228,0)),radial-gradient(46px 26px at 64% 55%,rgba(206,212,222,.82),rgba(206,212,222,0))`;
    run.stage.appendChild(puffs); X.loose.push(puffs);
    fade(X, puffs, 0, 1, 900);
  }
  const heads = () => X.people.filter((q) => q !== lad && !q.cap && !WHO[q.who].horn && !q.who.startsWith("guest"));
  const lookUp = () => heads().forEach((q) => pose(X, q, F.look, q.a.x < tx ? 1 : -1));
  const cheer = (f = F.cheer) => heads().forEach((q) => { if (!q.cap) pose(X, q, f, q.a.x < tx ? 1 : -1); });
  fanGuests(X, m, 4000).catch(() => {});
  let pair = null;
  if (!full && !p.storm) { pair = bootsDown(); fade(X, pair, 0, 1, 600); }
  if (p.storm) {
    // nobody climbs in a storm: he looks up at the crown and shakes his head; sweets from an apron
    lookUp(); pose(X, lad, F.trunk, 1);
    await wait(X, 2600);
    for (let i = 0; i < 3; i++) { pose(X, lad, F.shake, 1); await wait(X, 450); pose(X, lad, F.shake2, 1); await wait(X, 450); }
    pose(X, lad, F.trunk, 1);
    const girl = m.girl;
    if (girl) {
      pose(X, girl, F.apron, girl.a.x < tx ? 1 : -1);
      await wait(X, 900);
      for (const k of m.kids.slice(0, 2)) {
        const side = k.a.x < girl.a.x ? -1 : 1, col = X.n++ % 4;
        pose(X, girl, F.give, side);
        pose(X, k, F.reach, -side);
        await wait(X, 200);
        // from her hand into the child's, the two hands touching
        const from = at(girl.a, 16, 16), to = at(k.a, 16.5, 17);
        const s = put(X, X.S.sweet, col, from.x, from.y + 3);
        await wait(X, 500);
        await slide(X, s, Math.round(to.x - from.x), Math.round(to.y - from.y), 400);
        holds(X, k, F.reach, -side, sweetIn(X, col));
        s.remove();
        await wait(X, 400);
        pose(X, girl, F.apron, side);
        holds(X, k, F.high, -side);
        await wait(X, 900);
      }
    }
    await wait(X, 2500);
  } else {
    if (full) {
      // boots off, hands ready: they stay where his feet were
      pose(X, lad, F.sit, -1); await wait(X, 500);
      pose(X, lad, F.boot, -1); await wait(X, 900);
      C.swap(lad.a, X.S[`climberBare_${p.climbing}`]);
      pair = bootsDown();
      await wait(X, 600);
      pose(X, lad, F.stand, 1); await wait(X, 500);
      for (let i = 0; i < 4; i++) {
        pose(X, lad, i % 2 ? F.rub2 : F.rub, 1);
        if (p.cold) { const q = at(lad.a, 15, 9); breath(run, q.x, q.y); }
        await wait(X, 380);
      }
      await $(C.walk(lad.a, X.leg, climbX));
      pose(X, lad, F.arms, 1);
      // arms, then knees, a body length at a time
      const halts = p.rain ? [0.35, 0.65] : [0.5];
      const steps = 6, slow = p.rain ? 1.4 : 1;
      let done = 0;
      lookUp();
      for (let i = 1; i <= steps; i++) {
        const to = y + ((topY - y) * i) / steps;
        pose(X, lad, F.arms, 1); await wait(X, 260 * slow);
        await $(C.jump(lad.a, climbX, to, 0, F.knees, 520 * slow));
        done = i / steps;
        if (halts.some((k) => done >= k && done - 1 / steps < k)) {
          pose(X, lad, F.hang, 1);
          const roll = m.band[2] ? C.hold([[m.band[2].a, [F.play, F.play2], m.band[2].a.d]], 1900, 110) : C.wait(1900);
          if (p.heat) { await wait(X, 300); for (const f of [F.wipe, F.wipe2, F.wipe, F.wipe2]) { pose(X, lad, f, 1); await wait(X, 300); } pose(X, lad, F.hang, 1); }
          await $(roll);
        }
      }
    }
    // at the crown: an arm over it, cheers, three rising notes
    pose(X, lad, F.waveL, 1);
    cheer();
    if (m.band[0]) { pose(X, m.band[0], F.play2); notes(X, m.band[0], 3, 380); }
    await wait(X, 1500);
    // a small wave beside his shoulder
    for (const f of [F.waveR, F.waveL, F.waveR, F.waveL]) { pose(X, lad, f, 1); await wait(X, 500); }
    // he throws to the side where the children stand and wait
    const kidsOn = (sd) => m.kids.filter((k) => P.kidSide[k.who] === sd);
    const sides = [-1, 1].filter((sd) => kidsOn(sd).length).sort((a, b) => kidsOn(b).length - kidsOn(a).length);
    // the hand lets go: where the sweets start
    const release = (sd) => { pose(X, lad, sd < 0 ? F.fling : F.flingF, 1); return at(lad.a, sd < 0 ? 2 : 17, 13); };
    const windup = (sd) => pose(X, lad, sd < 0 ? F.swing : F.swingF, 1);
    if (empty) {
      // an open palm turned down over the crown: nothing falls
      pose(X, lad, F.intoCrown, 1); await wait(X, 800);
      pose(X, lad, F.empty, 1);
      await wait(X, 700);
      lookUp();
      await wait(X, 1200);
      // a groan, heads down, then they laugh
      heads().forEach((q) => pose(X, q, F.sag, q.a.x < tx ? 1 : -1));
      await wait(X, 1000);
      heads().forEach((q) => { pose(X, q, F.stand, q.a.x < tx ? 1 : -1); bob(run, q.a, [0, -4, 0, -4, 0], 900); });
      await wait(X, 1200);
    } else {
      let cap = null;
      if (p.rain) {
        cap = kidsOn(sides[0]).slice(-1)[0];
        cap.cap = true;
        pose(X, cap, F.capHold, -sides[0]);
        cap.a.el.dataset.kfCap = "";
      }
      const falls = [], served = new Set();
      const inCard = (x) => x > X.card.l + 8 && x < X.card.r - 8;
      for (let k = 0; k < handfuls; k++) {
        const sd = sides[k % sides.length], mine = served.has(sd) ? [] : kidsOn(sd).filter((q) => q !== cap);
        served.add(sd);
        pose(X, lad, F.intoCrown, 1); await wait(X, 550);
        windup(sd); await wait(X, 220);
        const from = release(sd);
        cheer(k % 2 ? F.cheer : F.look);
        // two for each child on that side, downwind in a wind; the rest strewn about
        const spots = mine.flatMap((q) => [0, 1].map((n) => ({ x: Math.min(X.card.r - 14 - (1 - n) * 14, P.slot[q.who] + (p.wind ? 18 + n * 14 : -sd * (24 + n * 12))), own: q, n })));
        for (let i = 0; spots.length < 9 && i < 14; i++) {
          const x = tx + sd * (36 + ((i * 29 + k * 13) % 90)) + (p.wind ? 24 : 0);
          if (inCard(x)) spots.push({ x });
        }
        falls.push(spray(X, from.x, from.y, spots));
        await wait(X, 750);
      }
      await Promise.all(falls);
      if (cap) {
        // two more into the upturned cap
        const sd = P.kidSide[cap.who];
        windup(sd); await wait(X, 220);
        const from = release(sd), q = at(cap.a, 14, 17);
        const drops = await Promise.all([0, 1].map((i) => $(C.toss(X.S.sweet, i + 1, from, { x: q.x - 3 + i * 6, y: q.y + 2 }, 14, 900 + i * 150, { keep: true }))));
        pose(X, cap, F.capFull, -sd);
        cap.a.carry = F.capW;
        drops.forEach((el) => el && el.remove());
        await wait(X, 900);
      }
      // the children run in and pick them up
      pose(X, lad, F.hang, 1);
      const pickers = m.kids.filter((k) => k !== cap);
      await Promise.all(pickers.map((k, i) => gather(X, k, i * 150)));
      // the one nearest the trunk holds one up, nobody before it
      const got = pickers.filter((k) => k.items && k.items.length).sort((a, b) => Math.abs(a.a.x - tx) - Math.abs(b.a.x - tx));
      await Promise.all(got.slice(1).map((k) => pocket(X, k)));
      const show = got[0];
      if (show) {
        show.a.el.style.zIndex = "5";
        holds(X, show, F.high, P.kidSide[show.who] < 0 ? 1 : -1);
        await wait(X, 1600);
        await pocket(X, show);
      }
      // and all step back from the foot
      await Promise.all(pickers.map(async (k) => {
        const x = P.slot[k.who];
        if (Math.abs(k.a.x - x) < 2) return true;
        await $(C.walk(k.a, X.leg, x, 60));
        pose(X, k, F.stand, P.kidSide[k.who] < 0 ? 1 : -1);
        return true;
      }));
    }
    // down in three slow stages
    for (let i = 1; i <= 3; i++) {
      pose(X, lad, F.knees, 1); await wait(X, 280);
      const to = topY + ((y - topY) * i) / 3;
      await $(C.jump(lad.a, climbX, to, 0, F.arms, 700));
      pose(X, lad, F.hang, 1); await wait(X, 350);
    }
    // he steps to his boots, bends down and pulls them on himself
    await $(C.walk(lad.a, X.leg, byBoots));
    pose(X, lad, F.bend, -1); await wait(X, 600);
    pose(X, lad, F.boot, -1); await wait(X, 700);
    C.swap(lad.a, X.S[`climber_${p.climbing}`]);
    if (pair) pair.remove();
    // the girl looks on from her place and cheers him
    if (m.girl) pose(X, m.girl, F.cheer, m.girl.a.x < tx ? 1 : -1);
    await wait(X, 700);
    if (m.girl) pose(X, m.girl, F.stand, m.girl.a.x < tx ? 1 : -1);
    pose(X, lad, F.stand, -1); await wait(X, 400);
  }
  pose(X, lad, F.stand, 1);
  X.lying.forEach((s) => { if (!s.taken) gone(X, s.el, 600).catch(() => {}); });
  lad.a.speed = 70;
  await Promise.all([goOff(X, lad, lx, 0), homeward(X, P, m)]);
}
async function dance(X) {
  const { run, C, p } = X, d = trunkOn(run, X), tx = footX(X, d), y = X.y;
  X.tx = tx;
  const { P, m } = company(X, tx, { guests: false });
  tableUp(X, P);
  m.kids = m.kids.filter((k, i) => P[`kid${i + 1}`] != null);
  const couples = [m.girl, m.lad, ...(P.two ? [m.girl2, m.lad2] : [])].filter(Boolean), dancers = [...couples, ...m.kids];
  if (p.grass) lieAbout(X, tx);
  const players = m.band.map((q, i) => ({ q, x: P.band[i], f: p.heat ? F.ground : F.play }));
  if (p.heat) {
    // nobody dances in the great heat: they sit in the trunk's thin shadow and fan themselves
    const shade = document.createElement("div");
    shade.style.cssText = `position:absolute;left:${P.side < 0 ? tx - 100 : tx - 4}px;top:${y - 6}px;width:104px;height:10px;border-radius:50%;background:radial-gradient(closest-side,rgba(40,40,70,.34),rgba(40,40,70,0))`;
    run.stage.appendChild(shade); X.loose.push(shade);
    const seats = dancers.map((q) => ({ q, x: P[q.who] })).filter((it) => it.x != null);
    await fileIn(X, [...players, ...seats.map((it) => ({ ...it, f: F.ground }))]);
    for (let i = 0; i < 5; i++) {
      couples.forEach((q, k) => pose(X, q, (i + k) % 2 ? F.gfan : F.gfan2));
      notes(X, m.band[0], 1);
      await wait(X, 700);
      couples.forEach((q, k) => pose(X, q, (i + k) % 2 ? F.gfan2 : F.gfan));
      await wait(X, 700);
    }
    await homeward(X, P, m);
    return;
  }
  // a ring round the trunk's foot, four steps one way and four back
  const n = dancers.length, R = p.storm ? 48 : 66, DEPTH = 9;
  // round the foot, and all of it on the card
  const cx = Math.max(X.card.l + R + 12, Math.min(X.card.r - R - 12, tx));
  const ground = document.createElement("div");
  ground.style.cssText = `position:absolute;left:${cx - R - 16}px;top:${y - 2 * DEPTH - 3}px;width:${2 * R + 32}px;height:${2 * DEPTH + 6}px;border-radius:50%;background:radial-gradient(closest-side,rgba(90,150,60,.45),rgba(90,150,60,.15));z-index:0`;
  run.stage.insertBefore(ground, run.stage.firstChild); X.loose.push(ground);
  const foot = document.createElement("div");
  foot.style.cssText = `position:absolute;left:${tx - 5}px;top:${y - 40}px;width:10px;height:40px;box-sizing:border-box;border:1px solid #6f5233;border-top:0;background:linear-gradient(90deg,#f3dcae 0 30%,#e5c68f 30% 65%,#b99263 65%);z-index:2`;
  run.stage.appendChild(foot); X.loose.push(foot);
  if (p.rain || p.storm) foot.style.background = "linear-gradient(90deg,#c0a171 0 30%,#a8895c 30% 65%,#8a6d45 65%)"; // as wet as the trunk above
  const spot = (i, k) => { const th = ((i + k * 0.25) / n) * Math.PI * 2 + 0.25; return { x: cx + R * Math.cos(th), y: y - DEPTH + DEPTH * Math.sin(th), back: Math.sin(th) < 0 }; };
  const depth = (q, s) => { q.a.el.style.zIndex = s.back ? "1" : "3"; };
  await fileIn(X, [...players, ...dancers.map((q, i) => {
    const s = spot(i, 0);
    depth(q, s);
    return { q, x: s.x, f: F.stand };
  })]);
  // they come in along the ground and then step into the ring
  await Promise.all(dancers.map((q, i) => { const s = spot(i, 0); return $(C.jump(q.a, s.x, s.y, 3, F.dance, 400)); }));
  const pace = p.storm ? 300 : 480;
  const tune = playing(X, m.band, 40 * pace);
  let k = 0;
  for (let round = 0; round < (p.storm ? 5 : 3); round++) {
    for (const dir of [1, 1, 1, 1, -1, -1, -1, -1]) {
      k += dir;
      await Promise.all(dancers.map((q, i) => {
        const s = spot(i, k);
        depth(q, s);
        return $(C.jump(q.a, s.x, s.y, 5, k % 2 ? F.dance2 : F.dance, pace));
      }));
      dancers.forEach((q, i) => pose(X, q, k % 2 ? F.dance2 : F.dance, spot(i, k).x < tx ? 1 : -1));
    }
    if (round === 0) notes(X, m.band[0]);
  }
  void tune;
  dancers.forEach((q) => { q.a.el.style.zIndex = ""; });
  // back to the card's edge, and home
  await Promise.all([gone(X, foot), ...dancers.map((q) => {
    const off = q.a.x - tx, x = Math.abs(off) < 22 ? tx + (off < 0 ? -22 : 22) : q.a.x;
    return $(C.jump(q.a, x, y, 4, F.stand, 400));
  })]);
  await gone(X, ground);
  await homeward(X, P, m);
}
async function coffee(X) {
  const { run, C, p } = X, d = trunkOn(run, X), tx = footX(X, d), y = X.y;
  X.tx = tx;
  const P = placesOn(X.card, tx), tableX = P.tableX;
  const t = thing(run, X, "table", tableX, X.S.table, 1), b = firstBox(t), left = b ? b.x : tableX - 30, top = b ? b.y : y - 34;
  const a = fig(X, "guest"), w = fig(X, "guestW"), kid = fig(X, "kid2");
  if (p.grass) lieAbout(X, tx);
  const r = X.card.r - 4;
  await Promise.all([enter(X, a, X.card.l + 6, left - 10, 1, F.sit), enter(X, w, r, left + t.w + 12, -1, F.sit, 200)]);
  const cup = put(X, X.S.cup, 0, left + 18, top + 16);
  await wait(X, 600);
  // the pot is lifted from the table in his hand, tipped over the cup and set down again
  const pot = put(X, X.S.pot, 0, left + 17, top + 16);
  pot.style.transformOrigin = "50% 60%";
  thing(run, X, "table", tableX, X.S.table, 0);
  pose(X, a, F.reach, 1);
  const hand = at(a.a, 17, 12);
  await slide(X, pot, Math.round(hand.x - (left + 17) + 5), Math.round(hand.y - (top + 16) + 5), 600);
  const held = pot.style.transform;
  await $(C.move(pot, [{ transform: held }, { transform: `${held} rotate(35deg)` }], 500));
  pot.style.transform = `${held} rotate(35deg)`;
  const drip = put(X, X.S.leaf, 0, left + 20, top + 10);
  drip.innerHTML = ""; drip.style.cssText += ";width:3px;height:9px;background:#5a3418;border-radius:2px";
  await wait(X, 1200);
  drip.remove();
  await $(C.move(pot, [{ transform: `${held} rotate(35deg)` }, { transform: held }], 400));
  pot.style.transform = held;
  await slide(X, pot, 0, 0, 600);
  thing(run, X, "table", tableX, X.S.table, 1); pot.remove();
  pose(X, a, F.sit, 1);
  pose(X, w, F.fan, -1);
  // a child comes with a fist of sweets and is given a slice of the cake
  const kx = left + t.w + 30 <= r - 20 ? left + t.w + 30 : left - 34;
  const d2 = kx > left ? -1 : 1;
  kid.a.carry = F.hold;
  kid.items = [...sweetIn(X, 0), ...sweetIn(X, 1)];
  holds(X, kid, F.high, d2);
  const giver = kx > left ? w : a;
  await enter(X, kid, kx > left ? r : X.card.l + 6, giver.a.x - d2 * 30, d2, F.high);
  holds(X, kid, F.high, d2);
  await wait(X, 1200);
  await pocket(X, kid);
  const slice = put(X, X.S.slice, 0, left + 42, top + 20);
  pose(X, giver, F.reach, -d2);
  await slide(X, slice, Math.round(at(giver.a, 17, 14).x - (left + 42)), Math.round(at(giver.a, 17, 14).y + 3 - (top + 20)), 500);
  pose(X, kid, F.reach, d2);
  await wait(X, 500);
  const hk = at(kid.a, 16.5, 17);
  await slide(X, slice, Math.round(hk.x - (left + 42)), Math.round(hk.y + 3 - (top + 20)), 500);
  holds(X, kid, F.reach, d2, [[X.S.slice, 0, "slice"]]);
  slice.remove();
  await wait(X, 400);
  holds(X, kid, F.high, d2);
  pose(X, giver, F.sit, -d2);
  await $(C.hold([[w.a, [F.fan, F.fan2], -1]], p.warm ? 2000 : 100, 300));
  await wait(X, 900);
  gone(X, cup, 500).catch(() => {});
  await Promise.all([goOff(X, kid, kx > left ? r : X.card.l + 6), goOff(X, a, X.card.l + 6, 500), goOff(X, w, r, 600)]);
}
async function raise(X) {
  const { run, C } = X;
  const h = X.st.h, d = trunkOn(run, X, { ang: 80, trestles: false }), tx = footX(X, d), y = X.y;
  X.tx = tx;
  const dir = layDir(X.card, tx), mine = dir > 0 ? X.card.r - 4 : X.card.l + 6, other = dir > 0 ? X.card.l + 6 : X.card.r - 4;
  const guest = fig(X, "guest"), men = ["climber", "lad", "lad2"].map((w) => fig(X, w));
  const end = tx + dir * Math.min(Math.abs(mine - tx) - 10, h);
  const xs = [end - dir * 66, end - dir * 38, end - dir * 10];
  // each carries his pole in both hands; its far end is later set to the trunk
  const poles = men.map(() => { const el = document.createElement("div"); el.dataset.kf = "pole"; el.style.cssText = "position:absolute;left:0;top:0;height:4px;background:#9a7446;border:1px solid #5a4020;box-sizing:border-box;transform-origin:0 2px;opacity:0"; run.stage.insertBefore(el, run.stage.firstChild); X.loose.push(el); return el; });
  const shares = [0.45, 0.68, 0.9];
  let lifting = false, from = 0;
  const tick = () => {
    if (run.dead || !poles.some((el) => el.isConnected)) return;
    const inner = firstBox(d) && firstBox(d).el.querySelector('[data-kf="trunk"]'), tr = inner && getComputedStyle(inner).transform;
    const mx = tr && tr !== "none" ? new DOMMatrixReadOnly(tr) : null, ang = mx ? Math.atan2(mx.b, mx.a) : 0;
    const up = lifting ? Math.min(1, (performance.now() - from) / 500) : 0;
    men.forEach((q, i) => {
      const a = actorAt(q.a.el), el = poles[i];
      if (!a) return;
      const hx = a.x - dir * 10, hy = a.y - 30, s = (h - 8) * shares[i];
      const ex = (hx - dir * 46) * (1 - up) + (tx + Math.sin(ang) * s) * up, ey = (hy - 14) * (1 - up) + (y - Math.cos(ang) * s) * up;
      const th = Math.atan2(ey - hy, ex - hx);
      el.style.opacity = getComputedStyle(q.a.el).opacity;
      el.style.width = `${Math.hypot(ex - hx, ey - hy) + 6}px`;
      el.style.transform = `translate(${hx - Math.cos(th) * 6}px,${hy - 2 - Math.sin(th) * 6}px) rotate(${th}rad)`;
    });
    run.later(30, tick);
  };
  men.forEach((q) => { q.a.carry = F.poleW; });
  const inAll = Promise.all([enter(X, guest, other, tx - dir * 20, dir, F.bend), ...men.map((q, i) => enter(X, q, mine, xs[i], -dir, F.raise, i * 450))]);
  tick();
  await inAll;
  lifting = true; from = performance.now();
  await wait(X, 900);
  // up in three stages
  const angles = [56, 30, 0], moves = [[0.86, 30], [0.62, 22], [0.3, 16]];
  let was = 80;
  for (let k = 0; k < 3; k++) {
    const ang = angles[k];
    const now = men.map((q, i) => tx + dir * (k === 2 ? 22 + i * 28 : Math.max(26 + i * 28, Math.abs(q.a.x - tx) - moves[k][1])));
    const el = firstBox(d);
    const inner = el && el.el.querySelector('[data-kf="trunk"]');
    if (inner) { run.fx(inner, [{ transform: `rotate(${was * dir}deg)` }, { transform: `rotate(${ang * dir}deg)` }], { duration: 1200, easing: "ease-in-out", fill: "forwards" }); }
    await Promise.all([
      ...men.map((q, i) => $(C.walk(q.a, X.leg, now[i], 26).then((ok) => { if (ok) C.pose(q.a, F.raise, -dir); return ok; }))),
      wait(X, 1250),
    ]);
    trunkOn(run, X, { ang, trestles: false });
    was = ang;
    await wait(X, k === 2 ? 300 : 900);
  }
  await Promise.all(poles.map((el) => gone(X, el, 400)));
  poles.forEach((el) => el.remove());
  men.forEach((q) => { q.a.carry = null; });
  // they stamp the earth round it
  pose(X, guest, F.stand, dir);
  const all = [guest, ...men];
  men.forEach((q) => pose(X, q, F.stand, -dir));
  for (let i = 0; i < 6; i++) {
    all.forEach((q, k) => { pose(X, q, (i + k) % 2 ? F.stamp2 : F.stamp); if ((i + k) % 2) puff(run, q.a.x, y - 2, { n: 3, spread: 12, colour: "#b39a72", dy: -5, ms: 500 }); });
    await wait(X, 420);
  }
  all.forEach((q) => pose(X, q, F.look, q.a.x < tx ? 1 : -1));
  await wait(X, 1500);
  all.forEach((q) => { q.a.speed = 60; });
  await Promise.all([goOff(X, guest, other), ...men.slice().reverse().map((q, i) => goOff(X, q, mine, i * 420))]);
}
async function bind(X) {
  const { run, C } = X, d = trunkOn(run, X), tx = footX(X, d), y = X.y;
  X.tx = tx;
  const bx = X.card.r - tx >= 140 ? tx + 90 : Math.max(X.card.l + 60, tx - 90);
  const bench = thing(run, X, "bench", bx, X.S.bench, 0), bb = firstBox(bench), left = bb ? bb.x : bx - 50;
  thing(run, X, "heap", left + 30, X.S.heap, 0);
  const g1 = fig(X, "girl"), kid = fig(X, "kid2"), g2 = fig(X, "girl2");
  const from = bx > tx ? X.card.r - 4 : X.card.l + 6, dirIn = bx > tx ? -1 : 1;
  const seat = [left + 8, left + 56, left + 94];
  const order = dirIn < 0 ? [[g1, seat[0], 1], [kid, seat[1], 1], [g2, seat[2], -1]] : [[g2, seat[2], -1], [kid, seat[1], 1], [g1, seat[0], 1]];
  // the child carries the small ring in, in both hands, and holds it on her lap
  kid.a.carry = F.ringW;
  await Promise.all(order.map(([q, x, f], i) => enter(X, q, from, x, f, q === kid ? F.ringLap : F.sit, i * 600)));
  kid.a.carry = null;
  // leaves from the heap onto the ring, in the girls' hands
  for (let i = 0; i < 4; i++) {
    const q = i % 2 ? g2 : g1;
    pose(X, q, F.reach);
    const h0 = at(q.a, 17, 16);
    const leaf = put(X, X.S.leaf, 0, h0.x, h0.y + 3);
    fade(X, leaf, 0, 1, 150);
    const lap = at(kid.a, i % 2 ? 15 : 7, 20);
    await slide(X, leaf, Math.round(lap.x - h0.x), Math.round(lap.y - h0.y - 3), 650);
    await wait(X, 300);
    await gone(X, leaf, 250);
    pose(X, q, F.sit);
  }
  // the child sets the small ring on her head for a moment, then lays it on the bench
  for (const [f, ms] of [[F.ringChest, 600], [F.ringBrow, 600], [F.ringHead, 2000], [F.ringBrow, 600], [F.ringChest, 600], [F.ringLap, 600], [F.ringSide, 900]]) { pose(X, kid, f, 1); await wait(X, ms); }
  thing(run, X, "bench", bx, X.S.bench, 1);
  pose(X, kid, F.sit, 1);
  pose(X, g1, F.reach); pose(X, g2, F.reach);
  await wait(X, 900);
  pose(X, g1, F.sit); pose(X, g2, F.sit);
  await wait(X, 500);
  const out = order.slice().reverse();
  await Promise.all(out.map(([q], i) => goOff(X, q, from, i * 500)));
  await wait(X, 800);
}
// Along the bottom of the screen: no card wide enough for the trunk.
async function walkScene(X) {
  const { run, C, p } = X, y = innerHeight - 4, w = innerWidth;
  const leg = { c: null, y, x0: -60, x1: w + 60 };
  X.leg = leg; X.y = y;
  const across = async (q, x0, x1, delay, speed) => {
    await wait(X, delay);
    q.a.speed = speed;
    C.place(q.a, x0, y, 1);
    q.a.el.style.opacity = "1";
    await $(C.walk(q.a, leg, x1, speed));
  };
  const speed = Math.max(48, (w + 200) / 30);
  if (p.cell === 0 || p.cell === 5) {
    const h = C.actor(X.S.hedge, "hedgehog", { speed: 30, cycle: 420, n: 2 });
    h.el.dataset.who = "hedgehog";
    C.place(h, -20, y, 1);
    const cyc = C.hold([[h, [0, 1]]], ((w + 60) / Math.max(30, speed * 0.7)) * 1000, 210);
    await $(C.walk(h, leg, w + 30, Math.max(30, speed * 0.7)));
    await $(cyc);
    return;
  }
  if (p.cell === 1) {
    const men = ["lad", "lad2"].map((n) => fig(X, n));
    const poles = [];
    await Promise.all(men.map(async (q, i) => {
      await wait(X, i * 2000);
      const el = document.createElement("div");
      el.dataset.look = "pole";
      el.style.cssText = "position:absolute;left:26px;top:24px;width:60px;height:4px;background:#9a7446;border:1px solid #5a4020;box-sizing:border-box;transform-origin:6px 2px;transform:rotate(-14deg)";
      q.a.el.insertBefore(el, q.a.el.firstChild); // under his hands
      poles.push(el);
      q.a.carry = F.poleW;
      await across(q, -40, w + 50, 0, speed);
    }));
    return;
  }
  const band = ["trumpet", "tuba", "drum"].map((n) => fig(X, n));
  const morning = p.cell === 2;
  const list = band.map((q, i) => {
    if (morning) q.a.carry = F.carry;
    return across(q, -40, w + 50, i * (44000 / speed), speed);
  });
  if (!morning) {
    const lad = fig(X, "lad"), girl = fig(X, "girl"), kid = fig(X, "kid1");
    lad.a.carry = F.link; girl.a.carry = F.link;
    const lag = (3 * 44000) / speed;
    list.push(across(lad, -40, w + 50, lag, speed), across(girl, -40, w + 50, lag + 17000 / speed, speed));
    list.push((async () => {
      // the child runs behind, stops for a sweet and holds it up
      await wait(X, lag + 78000 / speed);
      C.place(kid.a, -40, y, 1); kid.a.el.style.opacity = "1";
      const x = Math.min(w * 0.45, 260);
      const sweet = put(X, X.S.sweet, 0, x + 14, y);
      await $(C.walk(kid.a, leg, x, speed));
      holds(X, kid, F.bend, 1, sweetIn(X, 0)); sweet.remove(); await wait(X, 600);
      holds(X, kid, F.high, 1);
      await wait(X, 1600);
      await $(C.walk(kid.a, leg, w + 50, speed));
    })());
    notes(X, band[0], 1);
  }
  await Promise.all(list);
}
const ACTS = { green, raise, bind, march, climb, dance, coffee, walk: walkScene };

// in frost, everybody in sight breathes in turn
async function breathing(X) {
  for (let i = 0; !X.done; i += 3) {
    await wait(X, 300);
    const who = X.people.filter((q) => q.a.el.isConnected && +q.a.el.style.opacity !== 0);
    if (who.length) { const m = at(who[i % who.length].a, 13, 9); breath(X.run, m.x, m.y); }
  }
}
async function play(run, ctx) {
  const D = diaryOf(run, "kfDiary", { n: {} });
  const c = cell(ctx), n = D.n[c] || 0;
  D.n[c] = n + 1;
  if (!(await run.settle(1500))) return;
  const S = sprites(), p = planOf(ctx, n, D.st), W = run.kf || (run.kf = {});
  const st = stageFor(run, D), form = formOf(p.scene, st);
  run.stage.dataset.kfScene = form;
  const card = st.card;
  const X = { run, ctx, p, S, D, W, st, card, look: LOOKS.of(ctx), loose: [], lying: [], people: [], n: 0 };
  if (card) { X.y = yOf(card); X.leg = { c: card, y: X.y }; }
  X.tx = card ? (card.l + card.r) / 2 : 0;
  if (form === "walk" && propLive(W.trunk)) { DECOR.retire(W.trunk); W.trunk = null; }
  clearThings(X, form === "walk" ? [] : form === "bind" ? ["bench", "heap"] : ["march", "climb", "dance", "coffee"].includes(form) ? ["table"] : []);
  await castPass(run, { legs: form === "walk" ? null : [], stand: F.stand, speed: 60, cycle: 520, halt: () => X.loose.forEach((el) => el.remove()) }, async (C) => {
    X.C = C;
    if (p.frost) breathing(X).catch(() => {});
    await ACTS[form](X);
    X.done = true;
  });
  X.loose.forEach((el) => el.remove());
}

defineSeason({
  id: "kronenfest-ro",
  name: "Kronenfest",
  aka: ["Johannisfest", "Peter-und-Pauls-Tag"],
  since: "0.3.7",
  cultures: ["romania"],
  region: "Transilvania",
  date: DATE.fixed(6, 29),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: { part: "day", weather: { condition: "sunny", phase: "afternoon" }, decor: { name: "the trunk", id: "kf-trunk", min: 1 } },
  internals: { ART, sceneOf, planOf, stageOn, formOf, WHO, F, TALL, LOWER },
});
