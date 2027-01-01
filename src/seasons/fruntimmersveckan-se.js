// fruntimmersveckan-se: Fruntimmersveckan, 19 to 24 July (each day the woman of that name steps into her garden with her brown hen, tears a leaf off the almanac and tries the week's rain saying: rain she knew, dry she waters the flowers herself; at night she looks out of the window)
//
// The six are ordinary women of today with the names of the days, not saints.
// The joke is on the saying, never on them: nobody cries. The garden, the
// women, the hen and all they do are the show's own. Rain is the one weather
// with an umbrella; in storm and snow she wears a coat with a hood. With no
// card of 200 px she walks along the bottom of the screen, the hen behind her.

// ---- art
const FV_PAL = {
  ...PAL, X: "#a33b2e", x: "#7f2b22", W: "#f4f1e8", q: "#cfd3dd", d: "#63401f", D: "#8a5a2c", Z: "#56617a", z: "#ffd76a",
  Y: "#f2c230", V: "#c99a1c", U: "#3f6fb5", u: "#2c4f86", G: "#3f8a52", g: "#2e6b3f", R: "#c9342c", Q: "#992a24", O: "#e8801f",
  o: "#b85f12", P: "#8a55b0", p: "#673b86", H: "#e8e8ee", h: "#c4c6d2", r: "#c4561f", e: "#3a2418", F: "#e9cd6e", J: "#9a9ea8",
  B: "#8fb8e0", n: "#ffffff", i: "#8593ad", M: "#9a6440", m: "#9a5c26", C: "#2d6d78", c: "#1f515a", K: "#8d7560", I: "#6c5846",
  t: "#e7a0a0", T: "#c8823a", w: "#5d4a3c", v: "#3d3029", l: "#e0b45a", E: "#b9bec9", f: "#3f7a32", j: "#5f88b8",
};
const GW = 35, GH = 40, CX = 17;
// The six, in the order of the days. legs, torso: rows (the head is 8).
const WOMEN = [
  { name: "Sara", legs: 9, torso: 9, hair: "short", hc: "e", skin: "s", top: "Y", low: "Y", shade: "V", cut: "dress", spot: "Y" },
  { name: "Margareta", legs: 8, torso: 8, hair: "bun", hc: "H", skin: "s", top: "U", low: "u", shade: "u", cut: "skirt", spot: "U" },
  { name: "Johanna", legs: 12, torso: 10, hair: "tail", hc: "r", skin: "s", top: "G", low: "G", shade: "g", cut: "bib", spot: "G" },
  { name: "Magdalena", legs: 10, torso: 9, hair: "plait", hc: "k", skin: "M", top: "W", low: "R", shade: "q", cut: "skirt", spot: "R" },
  { name: "Emma", legs: 7, torso: 6, hair: "pigtails", hc: "F", skin: "s", top: "O", low: "o", shade: "o", cut: "shorts", spot: "O" },
  { name: "Kristina", legs: 9, torso: 9, hair: "bob", hc: "J", skin: "s", top: "P", low: "p", shade: "p", cut: "trousers", spot: "P", glasses: true },
];
const headTop = (who) => GH - WOMEN[who].legs - WOMEN[who].torso - 8;

// A head 8 wide, its left column x, its top row y. face: side (to the right), up, front, upfront, down, back.
function headAt(P, H, V, c, x, y, face, o = {}) {
  const s = c.skin, hc = c.hc, wind = o.wind || 0;
  const p = (dx, dy, ch) => P(x + dx, y + dy, ch), h = (a, b, dy, ch) => H(x + a, x + b, y + dy, ch);
  h(1, 6, 1, s); for (let r = 2; r <= 6; r++) h(0, 7, r, s); h(1, 6, 7, s);
  const front = face === "front" || face === "upfront" || face === "tongue";
  if (face === "back") { for (let r = 0; r <= 6; r++) h(r ? 0 : 1, r ? 7 : 6, r, hc); }
  else if (front) {
    h(1, 6, 0, hc); h(0, 7, 1, hc); p(0, 2, hc); p(7, 2, hc); p(0, 3, hc); p(7, 3, hc);
    const ey = face === "front" ? 4 : 3;
    p(2, ey, "k"); p(5, ey, "k");
    if (face === "tongue") { h(3, 4, 5, "k"); h(3, 4, 6, "t"); h(3, 4, 7, "t"); }
    else h(3, 4, 6, "a");
    if (o.smile) { p(2, 5, "a"); p(5, 5, "a"); }
  } else {
    h(1, 6, 0, hc); h(0, 6, 1, hc); for (let r = 2; r <= 4; r++) h(0, 2, r, hc);
    if (face === "up") { p(5, 2, "k"); p(8, 2, s); p(8, 1, s); p(6, 5, "a"); h(3, 5, 1, hc); }
    else if (face === "down") { p(5, 5, "k"); p(8, 5, s); p(6, 6, "a"); }
    else { p(5, 3, "k"); p(8, 4, s); p(6, 6, "a"); if (o.smile) p(5, 5, "a"); }
  }
  if (c.glasses && face !== "back") {
    const ey = face === "front" ? 4 : face === "down" ? 5 : face === "up" ? 2 : 3;
    if (front) { for (const ex of [2, 5]) { p(ex - 1, ey, "E"); p(ex + 1, ey, "E"); p(ex, ey + 1, "E"); } p(0, ey, "Z"); p(7, ey, "Z"); }
    else { p(4, ey, "E"); p(6, ey, "E"); h(4, 6, ey + 1, "Z"); h(2, 3, ey, "Z"); }
  }
  const b = face === "back";
  if (c.hair === "short") { for (let r = 2; r <= 5; r++) p(-1 - (wind && r > 3 ? wind : 0), r, hc); if (front) { p(8, 3, hc); p(8, 4, hc); p(-1, 4, hc); } if (b) for (let r = 4; r <= 6; r++) h(0, 7, r, hc); }
  else if (c.hair === "bun") {
    if (o.hood) { /* under the hood */ }
    else if (front || b) { h(2, 5, -4, hc); h(1, 6, -3, hc); h(1, 6, -2, hc); h(2, 5, -1, "J"); h(3, 4, -3, "h"); }
    else { h(-2, 0, -3, hc); h(-3, 1, -2, hc); h(-3, 1, -1, hc); h(-2, 0, 0, hc); h(-1, 0, -2, "h"); p(0, 0, "J"); p(1, 0, "J"); p(1, -1, "J"); }
  } else if (c.hair === "tail") {
    const ax = front ? 8 : -1, d = front ? 1 : -1;
    for (let k = 0; k < 8; k++) { const dx = ax + d * Math.min(2, k) - wind * Math.ceil(k / 2); h(dx - 1, dx, 2 + (wind ? Math.ceil(k / 2) : k), hc); }
    if (b) for (let r = 7; r <= 12; r++) h(2, 5, r, hc);
  } else if (c.hair === "plait") {
    const ax = front ? 7 : 0;
    for (let k = 0; k < 12; k++) {
      const dx = (b ? 3 : ax) - (front || b ? 0 : 1) - wind * Math.ceil(k / 2), dy = 4 + (wind ? Math.ceil(k * 0.6) : k);
      h(dx, dx + (k % 3 === 2 ? 0 : 1), dy, hc);
      if (k === 11) h(dx, dx + 1, dy + 1, "R");
    }
  } else if (c.hair === "pigtails") {
    for (const [ax, d] of front || b ? [[-1, -1], [8, 1]] : [[-1, -1]]) {
      const w = wind ? -wind : d;
      for (let k = 0; k < 5; k++) { const dx = ax + (wind ? w * k : d * Math.min(1, k)); h(dx - (d < 0 ? 1 : 0), dx + (d > 0 ? 1 : 0), 3 + (wind ? Math.floor(k / 2) : k), hc); }
      p(ax, 3, "R");
    }
  } else if (c.hair === "bob") { for (let r = 2; r <= 6; r++) { p(-1 - (wind && r > 4 ? wind : 0), r, hc); if (!front && !b) h(0, 1, r, hc); if (front) p(8, r, hc); if (b) h(0, 7, r, hc); } }
  if (o.hood) {
    const k = o.hood;
    h(0, 7, -1, k); h(-1, 8, 0, k); for (let r = 1; r <= 7; r++) { p(-1, r, k); p(-2, r + 1, k); if (front) { p(8, r, k); p(0, r, k); p(7, r, k); } else h(0, 0, r, k); }
    h(-1, 7, 8, k);
    if (b) for (let r = 0; r <= 7; r++) h(-1, 8, r, k);
    if (!front && !b) h(2, 7, 0, k);
    if (o.snow) { h(0, 7, -2, "n"); h(-1, 8, -1, "n"); }
  }
  if (o.hat) { h(1, 6, -3, "l"); h(1, 6, -2, "l"); h(1, 6, -1, "d"); h(-3, 10, 0, "l"); h(-2, 9, 1, "l"); }
}
// The can, from the hand on its top handle (x, y). how: up (7 rows below the hand), tip (spout down), dip (cut off at the barrel's rim).
function canAt(P, H, V, L, x, y, how = "up") {
  if (how === "small") { // held in one hand, the short spout down
    H(x - 1, x + 1, y - 1, "J"); P(x - 2, y, "J");
    for (let r = 1; r <= 4; r++) H(x - 2 + (r >> 1), x + 2 + (r >> 1), y + r, r === 4 ? "j" : "E");
    L(x + 4, y + 2, x + 6, y + 4, "E"); L(x + 4, y + 3, x + 6, y + 5, "j"); V(x + 7, y + 3, y + 5, "j");
    return;
  }
  if (how === "tip") {
    H(x - 1, x + 1, y - 1, "J"); P(x - 2, y, "J"); P(x + 2, y + 1, "J");
    [[-3, 1], [-3, 2], [-2, 3], [-2, 4], [-1, 5]].forEach(([a, r], i) => H(x + a, x + a + 5, y + r, i === 4 ? "j" : "E"));
    L(x + 4, y + 3, x + 9, y + 6, "E"); L(x + 4, y + 4, x + 9, y + 7, "j"); V(x + 10, y + 5, y + 8, "j");
    return;
  }
  if (how === "dip") { // only what is above the water: handle, shoulder, spout; rings where it went in
    H(x - 2, x + 1, y, "J"); P(x - 2, y + 1, "J"); P(x + 1, y + 1, "J");
    H(x - 3, x + 2, y + 2, "j"); H(x - 3, x + 2, y + 3, "E"); L(x + 3, y + 2, x + 6, y - 1, "E"); P(x + 7, y - 2, "j");
    H(x - 5, x + 4, y + 4, "B"); P(x - 6, y + 3, "B"); P(x + 5, y + 3, "B"); P(x - 4, y + 4, "n"); P(x + 3, y + 4, "n"); P(x, y + 4, "n");
    return;
  }
  H(x - 2, x + 1, y, "J"); P(x - 2, y + 1, "J"); P(x + 1, y + 1, "J"); P(x - 4, y + 3, "J"); P(x - 4, y + 4, "J");
  for (let r = 2; r <= 7; r++) H(x - 3, x + 2, y + r, r === 2 || r === 6 ? "j" : "E");
  L(x + 3, y + 6, x + 7, y + 2, "E"); L(x + 3, y + 5, x + 7, y + 1, "j"); V(x + 8, y, y + 3, "j");
}
const LEGSET = [[-4, 1], [-5, 2], [-3, 0], [-2, -1]]; // the two legs' left columns, from CX
// One pose of woman `who`. s: legs, face, lean, bend, near/far [hand dx, dy from the shoulder, elbow dx, dy], hips, prop.
// o: coat (a colour), snow, hat, wind (+1 blown to grid-left, -1 to the right), umb (the far hand holds the umbrella).
function womanFrame(who, s, o) {
  const c = WOMEN[who], g = grid(GW, GH), [P, H, V] = pen(g);
  const L = (x0, y0, x1, y1, ch) => line(g, x0, y0, x1, y1, ch);
  const lean = s.lean || 0, bend = s.bend || 0, wind = o.wind || 0, umb = o.umb && !s.noUmb;
  const hip = GH - c.legs, sh = hip - c.torso + bend, top = sh - 8;
  const shift = (y) => Math.round((lean * (hip - y)) / Math.max(1, hip - sh));
  const S = [CX + lean, sh + 1];
  const sleeve = o.coat || (c.cut === "bib" ? "W" : c.top);
  const hand = (x, y, kind) => {
    const k = c.skin;
    if (kind === "palm") { H(x - 1, x + 2, y, k); H(x - 1, x + 2, y + 1, k); }
    else if (kind === "point") { H(x, x + 1, y, k); H(x, x + 1, y + 1, k); H(x + 2, x + 3, y, k); }
    else { H(x, x + 1, y, k); H(x, x + 1, y + 1, k); }
  };
  const arm = (a, from, ch, kind) => {
    const hx = from[0] + a[0], hy = from[1] + a[1];
    const ex = from[0] + (a[2] != null ? a[2] : Math.round(a[0] * 0.4)), ey = from[1] + (a[3] != null ? a[3] : Math.round(a[1] * 0.6) + 1);
    for (const d of [0, 1]) { L(from[0] + d, from[1], ex + d, ey, ch); L(ex + d, ey, hx + d, hy, ch); }
    hand(hx, hy, kind);
    return [hx, hy];
  };
  const [ux, uy] = s.umbOff || [0, 0], hx = 22 + ux - S[0], hy = headTop(who) + 9 + uy - S[1];
  const umbHand = () => [hx, hy, Math.round(hx * 0.5), Math.max(hy + 4, 3)];
  const far = umb ? null : s.far || [-4, 7, -4, 4];
  if (far && !s.farFront) arm(far, [S[0] - 3, S[1]], o.coat ? (o.coat === "C" ? "c" : "I") : c.shade, s.farKind);
  // legs
  const boots = o.coat || (c.name === "Johanna" && o.umb);
  const legs = s.legs === "wide" ? [-5, 2] : s.legs === "hop" ? [-4, 1] : s.legs === "straddle" ? [-10, 7] : LEGSET[s.legs || 0];
  const lift = s.legs === "hop" ? 2 : 0;
  legs.forEach((x, i) => {
    const down = (s.legs === 1 && i === 0) || (s.legs === 3 && i === 1) ? 1 : 0;
    const bare = c.cut === "dress" || c.cut === "skirt" || c.cut === "shorts";
    const ch = bare ? c.skin : c.low;
    // astride (the hen looks out between her boots) the legs slant down from the hips
    const from = s.legs === "straddle" ? [-3, 1][i] : x + 1, low = GH - 2 - lift - down;
    for (let y = hip; y <= low; y++) { const k = CX + Math.round(from + ((x + 1 - from) * (y - hip)) / Math.max(1, low - hip)); H(k, k + 1, y, ch); }
    const sy = GH - 1 - lift - down;
    if (boots) { for (let y = sy - 4; y <= sy; y++) H(CX + x, CX + x + 2, y, "d"); P(CX + x + 3, sy, "d"); }
    else { H(CX + x + 1, CX + x + 3, sy, c.cut === "bib" || c.cut === "trousers" ? "d" : "k"); }
  });
  // trunk
  const coatTop = o.coat || null;
  for (let y = sh; !s.ear && y < hip; y++) {
    const d = shift(y), ch = coatTop || (c.cut === "bib" ? (y < sh + 3 ? "W" : c.top) : c.top);
    H(CX - 4 + d, CX + 3 + d, y, ch);
  }
  if (!coatTop && c.cut === "bib") { for (let y = sh; y < sh + 3; y++) { P(CX - 2 + shift(y), y, c.top); P(CX + 1 + shift(y), y, c.top); } H(CX - 2 + shift(sh + 3), CX + 1 + shift(sh + 3), sh + 3, c.shade); }
  if (!coatTop && c.name === "Margareta") { V(CX + 1 + shift(sh + 3), sh + 1, hip - 1, "u"); for (let y = sh + 2; y < hip; y += 3) P(CX + 2 + shift(y), y, "n"); }
  if (!coatTop && c.name === "Magdalena") H(CX - 4, CX + 3, hip - 1, "k");
  const hemLen = coatTop ? Math.round(c.legs * 0.6) : c.cut === "dress" ? Math.round(c.legs * 0.55) : c.cut === "skirt" ? Math.round(c.legs * 0.65) : c.cut === "shorts" ? 3 : 0;
  for (let i = 0; i < hemLen; i++) {
    const w = c.cut === "shorts" && !coatTop ? 0 : Math.min(3, Math.floor((i + 1) / 2)), blow = wind * Math.round(((i + 1) * 4) / hemLen);
    const ch = coatTop || c.low;
    H(CX - 4 - w - Math.max(0, blow), CX + 3 + w - Math.min(0, blow), hip + i, ch);
  }
  if (c.cut === "shorts" && !coatTop) V(CX, hip + 1, hip + 2, "k");
  if (coatTop) { V(CX + 1 + shift(sh + 4), sh + 1, hip + hemLen - 1, coatTop === "C" ? "c" : "I"); for (let y = sh + 2; y < hip; y += 3) P(CX + 2 + shift(y), y, "l"); if (o.snow) { H(CX - 4 + lean, CX - 2 + lean, sh, "n"); H(CX + 2 + lean, CX + 3 + lean, sh, "n"); } }
  // head
  const down = s.face === "down" ? 1 : 0;
  if (s.ear) {
    for (let k = 0; k < 6; k++) L(CX - 4 + k, hip - 1, CX + 4 + k, sh - 2, coatTop || c.top);
    // her head laid on its side, an ear down on the lid, the face to the viewer
    const t = grid(16, 16), [p, h, v] = pen(t);
    headAt(p, h, v, c, 4, 4, "front", { hood: coatTop, hat: o.hat, smile: true });
    for (let ry = 0; ry < 16; ry++) for (let rx = 0; rx < 16; rx++) { const ch = t[15 - rx][ry]; if (ch !== ".") P(CX + 5 + rx, GH - 14 - 12 + ry, ch); }
  } else headAt(P, H, V, c, CX - 4 + lean + down, top + down + (s.duck || 0), s.face || "side", { wind, hood: coatTop, snow: o.snow, hat: o.hat, smile: s.smile });
  // the arms in front
  if (umb) arm(umbHand(), S, sleeve);
  if (far && s.farFront) arm(far, [S[0] - (s.farFrom ?? 3), S[1]], sleeve, s.farKind);
  if (s.hips) for (const [sx, d] of umb ? [[-3, -1]] : [[-3, -1], [2, 1]]) {
    const x = CX + sx, ex = x + d * 6, ey = sh + 5, hx = x + d * 2, hy = hip - 1;
    for (const k of [0, 1]) { L(x, sh + 1 + k, ex, ey + k, sleeve); L(ex, ey + k, hx, hy + k, sleeve); }
    hand(hx - (d > 0 ? 1 : 0), hy - 1);
  }
  let at = null;
  if (!s.hips) at = arm(s.near || [1, 8, 0, 4], S, sleeve, s.kind);
  // what the hand holds
  const pr = s.prop;
  if (pr && at) {
    const [x, y] = at;
    if (pr === "can" || pr === "canTip" || pr === "canDip" || pr === "canSmall") canAt(P, H, V, L, x, y, pr === "canTip" ? "tip" : pr === "canDip" ? "dip" : pr === "canSmall" ? "small" : "up");
    else if (pr === "sock") { for (let r = 1; r <= 6; r++) H(x, x + 2, y + r, r % 2 ? "R" : "W"); H(x + 3, x + 4, y + 5, "R"); H(x + 3, x + 4, y + 6, "R"); }
    else if (pr === "leaf") { for (let r = -1; r <= 5; r++) H(x + 1, x + 5, y + r, "W"); H(x + 1, x + 5, y - 2, "J"); if (who) { const k = WOMEN[who - 1].spot; for (let r = 1; r <= 3; r++) H(x + 2, x + 4, y + r, k); } }
    else if (pr === "tuck") { H(x + 1, x + 4, y, "W"); H(x + 1, x + 4, y - 1, "W"); H(x + 1, x + 4, y - 2, "J"); }
    else if (pr === "chalk") { H(x + 2, x + 3, y, "n"); H(x + 2, x + 3, y + 1, "n"); }
    else if (pr === "cup") { for (let r = -1; r <= 2; r++) H(x + 1, x + 4, y + r, "n"); H(x + 1, x + 4, y - 2, "d"); H(x + 5, x + 6, y - 1, "n"); P(x + 6, y, "n"); H(x + 5, x + 6, y + 1, "n"); P(x + 2, y - 4, "q"); P(x + 3, y - 5, "q"); }
  }
  return out(g);
}
// The poses. A hand's place is from the shoulder: ahead, down.
const POSES = (() => {
  const p = {}, swing = [[4, 6], [2, 7], [-1, 7], [2, 7]];
  for (let i = 0; i < 4; i++) p[`walk${i}`] = { legs: i, near: swing[i], far: [-4 - (i === 2 ? -3 : 0), 7] };
  for (let i = 0; i < 4; i++) p[`canWalk${i}`] = { legs: i, near: [5, 6, 2, 4], prop: "can" };
  Object.assign(p, {
    stand: {}, standFront: { face: "front", near: [4, 8, 4, 4], far: [-3, 8, -3, 4] }, smile: { face: "front", smile: true, near: [4, 8, 4, 4] },
    up: { face: "up" }, upFront: { face: "upfront", near: [4, 8, 4, 4] }, down: { face: "down" }, back: { face: "back", near: [5, 6] },
    // the flat palm held out, and looked at
    palm: { near: [11, 1, 5, 4], kind: "palm" }, palmUp: { face: "up", near: [11, 1, 5, 4], kind: "palm" }, palmLook: { face: "down", near: [10, 0, 5, 4], kind: "palm" },
    showSky: { face: "up", near: [10, -8, 6, -2], kind: "palm", lean: 1 },
    tongue: { face: "tongue", near: [5, 7] },
    nodDown: { face: "down", lean: 1, bend: 3, smile: true }, nodUp: { face: "up", smile: true },
    smug: { face: "upfront", smile: true, near: [-1, 7, 6, 4] },
    hips: { face: "front", hips: true }, hipsUp: { face: "upfront", hips: true }, hipsSide: { face: "side", hips: true },
    hopA: { legs: "hop", face: "upfront", smile: true, near: [9, -7, 6, -1], far: [-8, -7, -5, -1], farFront: true },
    hopB: { legs: "wide", face: "upfront", smile: true, near: [9, 2, 5, 3], far: [-9, -7, -5, -1], farFront: true },
    bow: { face: "down", lean: 4, bend: 2, near: [-6, 2, -3, 3], far: [-6, 3], umbOff: [6, 2] },
    turn: { face: "front", smile: true, near: [9, 2, 5, 3], far: [-9, 2, -5, 3], farFront: true },
    turnBack: { face: "back", near: [9, 2, 5, 3], far: [-9, 2, -5, 3], farFront: true },
    turnSide: { face: "side", smile: true, near: [9, 2, 5, 3] },
    knock1: { near: [7, 4, 3, 6], lean: 1 }, knock2: { near: [10, 4, 4, 6], lean: 2 },
    ear: { ear: true, lean: 9, bend: 7, near: [4, -2, 4, 4], kind: "palm", far: [-5, 5] },
    wipe1: { near: [10, -4, 5, 1], kind: "palm" }, wipe2: { near: [6, 1, 3, 4], kind: "palm" },
    // the almanac
    reachLeaf: { face: "up", near: [8, -3, 5, 2] }, tear: { near: [9, 0, 5, 4], prop: "leaf" }, pointLeaf: { face: "side", near: [8, -4, 4, 0], kind: "point", far: [-2, 6] },
    self: { face: "front", smile: true, near: [-3, 3, 3, 5] }, leafHold: { near: [6, 3, 2, 5], prop: "leaf" }, pocket: { face: "down", near: [1, 8, -2, 4], prop: "tuck" }, pocketed: { face: "down", near: [0, 8, -3, 4] },
    // the sock
    reachSock: { face: "up", near: [8, -8, 7, -2] }, sock: { near: [8, -3, 5, 2], prop: "sock" }, sockDown: { near: [3, 6, 0, 4], prop: "sock" }, sockPocket: { face: "down", near: [0, 6, -3, 3], prop: "sock" },
    // the can
    canReach: { face: "down", lean: 3, bend: 4, near: [4, 0], prop: null }, canGrab: { face: "down", lean: 3, bend: 4, near: [4, 0], prop: "can", grab: true },
    canHold: { near: [5, 6, 2, 4], prop: "can" }, canHigh: { near: [9, 0, 4, 4], prop: "can" }, canDip: { face: "down", lean: 3, near: [8, 0, 4, 3], prop: "canDip" },
    pour: { face: "down", lean: 2, near: [7, 3, 2, 5], prop: "canTip" },
    wrists: { face: "down", near: [8, -1, 3, 3], prop: "canSmall", far: [13, 9, 5, 8], farFrom: 0, farFront: true, farKind: "palm" },
    // the chalk
    chalk: { near: [8, 2, 4, 4], prop: "chalk" }, draw1: { near: [9, -1, 4, 3], prop: "chalk" }, draw2: { near: [9, 3, 4, 5], prop: "chalk" },
    // the storm's doorway: one hand back on the door, the other out
    door: { legs: "straddle", face: "side", near: [10, 3, 5, 5], kind: "palm", far: [-10, -3, -5, 1], farFront: true }, doorUp: { legs: "straddle", face: "up", near: [10, 3, 5, 5], kind: "palm", far: [-10, -3, -5, 1], farFront: true },
    doorNod: { legs: "straddle", face: "down", lean: 3, bend: 3, near: [10, 3, 5, 5], kind: "palm", far: [-13, -6, -7, 0], farFront: true },
    cup: { face: "up", near: [4, 3, 1, 5], prop: "cup" }, tapDoor: { face: "side", near: [-9, 0, -5, 3], prop: null, far: [8, 4], farFront: true },
  });
  return p;
})();
// Where the can's handle is, from the body's middle column, when it is taken up from the ground.
const CAN_REACH = (who) => ({ col: CX + 3 + 4, row: GH - WOMEN[who].torso - WOMEN[who].legs + 4 + 1 });
const NAMES = Object.keys(POSES);
const F = Object.fromEntries(NAMES.map((n, i) => [n, i]));
function sheet(who, o) {
  return NAMES.map((n) => {
    let s = POSES[n];
    // the hand at the can is where the can stands, whatever her height
    if (n === "canReach" || n === "canGrab") s = { ...s, near: [CAN_REACH(who).col - (CX + 3), GH - 8 - CAN_REACH(who).row, 3, Math.round((GH - 8 - CAN_REACH(who).row) * 0.5)] };
    // the can goes in at the barrel's top: its water line is on the barrel's own
    if (n === "canDip") { const dy = GH - 16 - (GH - WOMEN[who].legs - WOMEN[who].torso + 1); s = { ...s, near: [s.near[0], dy, s.near[2], Math.round(dy * 0.5) + 3] }; }
    return womanFrame(who, s, o);
  });
}
const VARIANTS = { p: {}, w: { wind: 1 }, wf: { wind: -1 }, h: { hat: true }, hw: { hat: true, wind: 1 }, hwf: { hat: true, wind: -1 }, u: { umb: true }, c: { coat: "C" }, cs: { coat: "K", snow: true } };

// ---- the hen
function henFrame(k, snow) {
  const g = grid(14, 12), [P, H, V] = pen(g);
  const sit = k === "sleep";
  const by = sit ? 2 : 0;
  // tail, body
  H(0, 1, 2 + by, "m"); H(0, 2, 3 + by, "T"); H(1, 3, 4 + by, "T");
  for (const [a, b, y] of [[2, 9, 5], [1, 10, 6], [1, 10, 7], [2, 9, 8]]) H(a, b, y + by, "T");
  H(3, 7, 6 + by, "m"); H(4, 7, 7 + by, "m");
  if (k === "shake1") { H(1, 9, 4, "T"); P(0, 6, "T"); P(11, 7, "T"); P(3, 3, "m"); P(6, 3, "m"); P(0, 9, "m"); }
  if (k === "shake2") { H(3, 10, 4, "T"); P(0, 5, "m"); P(12, 6, "m"); P(2, 9, "T"); P(5, 3, "T"); }
  if (!sit) {
    if (k === "lift") { V(4, 9, 11, "O"); P(5, 11, "O"); V(8, 9, 9, "O"); P(9, 9, "O"); }
    else { const [a, b] = k === "walk1" ? [3, 8] : k === "walk2" ? [5, 6] : [4, 7]; V(a, 9, 11, "O"); P(a + 1, 11, "O"); V(b, 9, 11, "O"); P(b + 1, 11, "O"); }
  }
  const head = (x, y, back) => {
    H(x, x + 2, y, "T"); H(x, x + 3, y + 1, "T"); H(x, x + 3, y + 2, "T"); P(x + 1, y - 1, "R"); P(x + 2, y - 1, "R");
    P(back ? x + 1 : x + 2, y + 1, "k"); if (back) { P(x - 1, y + 1, "Y"); P(x - 2, y + 1, "Y"); } else { P(x + 4, y + 1, "Y"); P(x + 4, y + 2, "Y"); }
    P(x + 2, y + 3, "R");
  };
  // asleep: a round hen sitting, the tail up, her head half under the raised wing: comb and shut eye above its edge
  if (sit) {
    g.forEach((row) => row.fill("."));
    P(3, 2, "m"); H(3, 4, 3, "m"); H(3, 5, 4, "m"); H(3, 5, 5, "T");
    H(8, 9, 3, "R"); H(7, 9, 4, "R"); H(7, 10, 5, "T");
    H(3, 5, 6, "T"); H(6, 11, 6, "T"); H(8, 9, 6, "k");
    for (const y of [7, 8, 9]) H(3, 11, y, "T");
    H(4, 10, 10, "T"); H(5, 9, 11, "m");
    H(6, 9, 7, "d"); H(5, 8, 8, "m"); P(9, 8, "d"); H(3, 7, 9, "m"); P(8, 9, "d"); H(4, 6, 10, "d"); // the wing, tapering to the tail
  }
  else if (k === "up") { V(8, 3, 4, "T"); V(9, 3, 4, "T"); head(8, 1); }
  else if (k === "upB") { V(8, 3, 4, "T"); V(9, 3, 4, "T"); head(7, 1, true); }
  else { V(9, 4, 5, "T"); head(8, 2); }
  if (snow) { H(3, 7, 4 + by, "n"); }
  return out(g);
}
const HEN_NAMES = ["stand", "walk1", "walk2", "up", "upB", "shake1", "shake2", "lift", "sleep"];
const HF = Object.fromEntries(HEN_NAMES.map((n, i) => [n, i]));

// ---- the garden
const rows = (w, h, draw, ring = true) => { const g = grid(w, h), p = pen(g); draw(p[0], p[1], p[2], g); return ring ? out(g) : g.map((r) => r.join("")); };
// The house wall: red boards, a white corner, a roof's edge with its gutter. w: 68 with the window, 50 without.
const wallFrame = (w, snow) => rows(w, 36, (P, H, V) => {
  for (let y = 3; y < 36; y++) H(1, w - 2, y, "X");
  for (let x = 5; x < w - 2; x += 5) V(x, 4, 35, "x");
  V(1, 3, 35, "W"); V(w - 2, 3, 35, "W");
  H(0, w - 1, 0, "Z"); H(0, w - 1, 1, "Z"); H(0, w - 1, 2, "J");
  if (snow) H(0, w - 1, 0, "n");
});
const WALL = [wallFrame(68, false), wallFrame(68, true), wallFrame(50, false), wallFrame(50, true)];
const WALL_WIDE = WALL.slice(0, 2), WALL_NARROW = WALL.slice(2);
const doorFrame = (k) => rows(15, 31, (P, H, V) => {
  for (let y = 0; y < 31; y++) H(0, 14, y, "W");
  for (let y = 1; y < 31; y++) H(1, 13, y, k === 3 ? "z" : "Z");
  const w = k === 0 ? 13 : k === 1 ? 7 : 2;
  for (let y = 1; y < 31; y++) H(1, w, y, "D");
  for (let x = 4; x < w; x += 4) V(x, 2, 29, "d");
  if (k === 0) P(11, 16, "y");
});
const DOOR = [0, 1, 2, 3].map(doorFrame); // shut, ajar, open, open and lit
// The window: 0 by day, 1 lit and empty, then each woman lit: looking out, tapping.
function winFrame(k) {
  return rows(19, 17, (P, H, V, g) => {
    for (let y = 0; y < 17; y++) H(0, 18, y, "W");
    for (let y = 1; y < 15; y++) H(1, 17, y, k ? "z" : "Z");
    if (k >= 2) {
      const who = (k - 2) >> 1, tap = (k - 2) % 2, c = WOMEN[who], top = who === 4 ? 4 : 3;
      headAt(P, H, V, c, 0, top, "upfront", {});
      for (let y = top + 8; y < 15; y++) { const w = y === top + 8 ? 1 : 0; H(w, 9 - w, y, c.cut === "bib" && y < 13 ? "W" : c.top); }
      if (tap) { line(g, 6, 12, 8, 6, c.top); line(g, 7, 12, 9, 6, c.top); H(8, 9, 4, c.skin); H(8, 9, 5, c.skin); H(8, 10, 3, c.skin); }
      else { // a cup: dark rim, a handle with its hole, a hand under it
        H(2, 5, 11, "d"); for (let y = 12; y <= 14; y++) H(2, 5, y, "n"); V(6, 11, 14, "k"); H(7, 8, 11, "n"); P(8, 12, "n"); H(7, 8, 13, "n"); H(1, 1, 13, c.skin); H(1, 1, 14, c.skin); }
    } else if (!k) { V(9, 1, 14, "W"); H(1, 17, 7, "W"); P(3, 3, "B"); P(4, 2, "B"); }
    H(0, 18, 15, "q"); H(0, 18, 16, "q");
  });
}
const WIN = Array.from({ length: 14 }, (_, k) => winFrame(k));
// The almanac: a block of leaves, one spot. 0 no spot, then each woman's colour.
const ALM = [null, ...WOMEN.map((c) => c.spot)].map((k) => rows(7, 9, (P, H) => {
  H(0, 6, 0, "k"); H(0, 6, 1, "d"); P(3, 0, "J");
  for (let y = 2; y < 9; y++) H(0, 6, y, y > 7 ? "q" : "W");
  if (k) for (let y = 3; y <= 6; y++) H(y === 3 || y === 6 ? 2 : 1, y === 3 || y === 6 ? 4 : 5, y, k);
}));
// Kristina's strokes: none, five, five and the sixth on the right (begun, done), on the left (begun, done).
const STROKES = [[0], [5], [5, "r", 3], [5, "r", 7], [5, "l", 3], [5, "l", 7]].map(([n, side, len]) => rows(18, 8, (P, H, V) => {
  for (let i = 0; i < n; i++) V(5 + i * 2, 0, 7, "n");
  if (side) V(side === "r" ? 16 : 2, 0, len, "n");
}, false));
// The barrel: levels 1 (a quarter) to 4 (the rim), then the same with a plate of ice, then with the ice broken.
const barrelFrame = (lv, ice) => rows(13, 14, (P, H, V) => {
  H(1, 11, 0, "d"); H(2, 10, 1, "j"); H(3, 9, 1, "B");
  if (ice === 1) { H(2, 10, 0, "n"); H(2, 10, 1, "B"); P(5, 0, "n"); }
  if (ice === 2) { P(3, 0, "n"); P(9, 0, "n"); P(4, -1 + 1, "n"); P(6, 1, "n"); }
  for (let y = 2; y < 14; y++) { const e = y < 3 || y > 12 ? 1 : 0; H(e, 12 - e, y, "w"); }
  V(3, 2, 13, "v"); V(9, 2, 13, "v"); H(0, 12, 3, "k"); H(0, 12, 11, "k");
  // the glass tube down its front shows the water
  for (let y = 4; y <= 10; y++) H(5, 7, y, "q");
  const h = [2, 3, 5, 7][lv - 1];
  for (let y = 11 - h; y <= 10; y++) H(5, 7, y, "U");
});
const BARREL = [0, 1, 2].flatMap((ice) => [1, 2, 3, 4].map((lv) => barrelFrame(lv, ice)));
const PIPE = [rows(4, 22, (P, H, V) => { V(1, 0, 19, "J"); V(2, 0, 19, "E"); H(1, 3, 20, "J"); H(2, 3, 21, "J"); })];
// Five summer flowers: each hanging, standing, and both blown to one side.
const BLOOM = ["R", "y", "U", "n", "P"];
function flowerFrame(i, hang, wind) {
  return rows(9, 10, (P, H, V, g) => {
    const c = BLOOM[i], mid = i === 3 ? "y" : "l";
    let x, y;
    if (hang) { const d = wind ? -1 : 1; V(4, 5, 9, "f"); line(g, 4, 5, 4 + d * 2, 4, "f"); x = 4 + d * 3; y = 6; }
    else { x = wind ? 2 : 4; y = 2; line(g, 4, 9, x, 3, "f"); }
    H(x - 1, x + 1, y - 1, c); H(x - 2, x + 2, y, c); H(x - 1, x + 1, y + 1, c); P(x, y, mid);
    H(2, 3, 7, "F" === c ? "f" : "G"); H(5, 6, 8, "G");
  });
}
const BED = Array.from({ length: 20 }, (_, k) => flowerFrame(k >> 2, !(k & 2), !!(k & 1))); // flower * 4 + stands * 2 + wind
const CAN = [rows(14, 8, (P, H, V, g) => { const t = grid(14, 8), [p, h, v] = pen(t); canAt(p, h, v, (a, b, c, d, ch) => line(t, a, b, c, d, ch), 4, 0, "up"); for (let y = 0; y < 8; y++) for (let x = 0; x < 14; x++) if (t[y][x] !== ".") P(13 - x, y, t[y][x]); })];
const SOCK = [rows(5, 7, (P, H) => { for (let r = 0; r < 7; r++) H(2, 4, r, r % 2 ? "R" : "W"); H(0, 1, 5, "R"); H(0, 1, 6, "R"); H(2, 4, 0, "k"); })];
const LINE = [rows(56, 3, (P, H, V) => { H(0, 55, 0, "d"); }, false)];
const POST = [rows(3, 31, (P, H, V) => { V(1, 0, 30, "D"); V(2, 0, 30, "d"); H(0, 2, 0, "d"); })];
const PUDDLE = [rows(20, 3, (P, H) => { H(3, 16, 0, "B"); H(0, 19, 1, "U"); H(4, 9, 1, "B"); H(2, 17, 2, "u"); }, false)];
const DROP = [[".U.", ".U.", "UBU", ".U."]];
const FLAKE = [["...U...", ".U.U.U.", "..UUU..", "UUUnUUU", "..UUU..", ".U.U.U.", "...U..."]];
const CLOUD = [[".ii..", "innii", "innni", ".iii."]];
const TAP = [["y...y", ".y.y.", "....."]];

const art = (frames, o) => ({ frames, pal: FV_PAL, ...o });
const lazyFrames = (make, o) => { let f; return { pal: FV_PAL, ...o, get frames() { return f || (f = make()); } }; };
const ART = {
  ...Object.fromEntries(WOMEN.flatMap((c, who) => Object.entries(VARIANTS).map(([v, o]) => [`w${who}${v}`, lazyFrames(() => sheet(who, o))]))),
  hen: art(HEN_NAMES.map((k) => henFrame(k, false))), henSnow: art(HEN_NAMES.map((k) => henFrame(k, true))),
  wall: art(WALL_WIDE), wallN: art(WALL_NARROW), door: art(DOOR, { ring: false }), win: lazyFrames(() => WIN, {}), alm: art(ALM),
  strokes: art(STROKES, { ring: false }), barrel: art(BARREL), pipe: art(PIPE), bed: art(BED), can: art(CAN), sock: art(SOCK),
  line: art(LINE, { ring: false }), post: art(POST), puddle: art(PUDDLE, { ring: false }),
  drop: art(DROP, { ring: false }), flake: art(FLAKE, { ring: false }), cloud: art(CLOUD, { ring: false }), tap: art(TAP, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const dayOf = (ctx) => Math.max(0, Math.min(5, ctx.dayIndex || 0));
const smallHoursOf = (ctx) => ctx.phase === "night" && !!ctx.rising;
// The scenes of a part of the day: the first one opens it, every later one is the last.
function sceneOf(ctx) {
  if (ctx.phase === "night") return ["window"];
  if (ctx.phase === "dawn") return ["leaf"];
  if (ctx.phase === "morning") return ["leaf", "sky"];
  return ["sky"];
}
function weatherOf(ctx) {
  const f = ctx.family;
  const how = f === "storm" ? "storm" : f === "rain" ? "rain" : windOf(ctx) >= 2 ? "wind" : f === "snow" ? "snow" : f === "fog" ? "fog" : "dry";
  const wet = how === "rain" || how === "storm" || how === "snow" || f === "snow";
  const hot = ctx.temperature != null && ctx.temperature >= 25;
  return { how, wet, hot, cold: ctx.band === "freezing", wind: windOf(ctx) >= 2, snow: f === "snow" };
}
// The woman's sheet for the weather and the way she faces.
function variantOf(w, dir = 1) {
  if (!w.hot && (w.how === "storm" || w.snow)) return w.snow ? "cs" : "c";
  if (w.how === "rain") return "u";
  const hat = w.hot ? "h" : "";
  if (w.wind) return `${hat}w${dir < 0 ? "f" : ""}`;
  return hat || "p";
}
// The leaf on the block: 0 no spot, else the day's woman's number + 1.
function almanacAt(ctx, st = {}, scene = "sky") {
  const d = dayOf(ctx);
  const own = scene !== "leaf" && !smallHoursOf(ctx) && (scene === "sky" || st.sky || ["afternoon", "dusk", "night"].includes(ctx.phase));
  return own ? d + 1 : d;
}
const clampLevel = (v) => Math.max(1, Math.min(4, v));
// Do the flowers stand as a scene begins?
const standingAt = (ctx, st = {}, scene = "sky") => { const w = weatherOf(ctx); return w.wet || (scene !== "sky" && !!st.watered); };
// Kristina's strokes: the frame of the wall's marks.
const strokesAt = (ctx, st = {}) => (dayOf(ctx) < 5 ? 0 : st.sixth === "l" ? 5 : st.sixth === "r" ? 3 : 1);

// ---- the stage
// Art columns from the wall's left edge (with the window; without it everything right of the window is 18 columns nearer).
const AT = { window: 1, door: 22, almanac: 38, strokes: 37, pipe: 61, barrel: 55, can: 69, sock: 67, post: 90 };
const NARROW = 18;
function layout(width) {
  const wide = width >= 260, off = wide ? 0 : NARROW;
  const x = (k) => 2 * (AT[k] - off);
  const n = wide ? 5 : 3, from = 2 * (95 - off), step = wide ? Math.max(14, Math.min(28, Math.floor((width - from - 16) / 5))) : 18;
  return { wide, off, x, bed: Array.from({ length: n }, (_, i) => from + i * step), spot: 2 * (86 - off), door: x("door") + 15 };
}
const HOUSE_ID = "fv-garden";
function paintGarden(box, s) {
  const S = sprites(), q = (k) => box.el.querySelector(`[data-k="${k}"]`);
  const set = (k, sp, f) => { const el = q(k); if (el) setFrame(el, sp, f); };
  set("door", S.door, s.door);
  set("window", S.win, s.win);
  set("alm", S.alm, s.alm);
  set("strokes", S.strokes, s.strokes);
  set("barrel", S.barrel, s.ice * 4 + s.level - 1);
  s.flowers.forEach((f, i) => { set(`flower${i}`, S.bed, i * 4 + f * 2 + (s.wind ? 1 : 0)); const el = q(`flower${i}`); if (el) el.style.opacity = s.fog && i >= s.flowers.length - 2 ? "0.4" : ""; });
  for (const [k, on] of [["can", s.can], ["sock", s.sock], ["puddle", s.puddle]]) { const el = q(k); if (el) el.style.display = on ? "" : "none"; }
}
function drawGarden(box) {
  const S = sprites(), s = box.data.s, c = box.card, lay = layout(box.w);
  const x0 = Math.round(box.x + 2), left = x0 - box.x;
  const at = (k, sp, px, up = 0) => frameHtml(sp, 0, left + px - (sp === S.door || sp === S.strokes || sp === S.line || sp === S.puddle ? 0 : 2), box.h - sp.h - up, { attrs: `data-k="${k}"` });
  const above = S.wall.h - (box.y + box.h - c.top);
  if (above > 0) box.held = [{ l: x0, r: x0 + (lay.wide ? S.wall.w : S.wallN.w), t: c.top - above, b: c.top, k: HELD_K }];
  let h = frameHtml(lay.wide ? S.wall : S.wallN, s.snow ? 1 : 0, left - 2, box.h - S.wall.h, { attrs: `data-k="wall"` });
  h += at("door", S.door, lay.x("door"), 2) + at("alm", S.alm, lay.x("almanac"), 40) + at("strokes", S.strokes, lay.x("strokes"), 22);
  if (lay.wide) h += at("window", S.win, lay.x("window"), 18);
  h += at("pipe", S.pipe, lay.x("pipe"), 28) + at("barrel", S.barrel, lay.x("barrel"));
  h += lay.bed.map((px, i) => at(`flower${i}`, S.bed, px - 10)).join("");
  if (s.line && lay.wide) h += at("post", S.post, lay.x("post")) + at("line", S.line, lay.x("post") - 2 * 56 + 4, 58) + at("sock", S.sock, lay.x("sock"), 46);
  h += at("can", S.can, lay.x("can") - 10) + at("puddle", S.puddle, lay.spot + 14, 0);
  box.el.innerHTML = h;
  paintGarden(box, s);
  Object.assign(s, { x0, top: c.top });
}
const setGarden = (d, o) => {
  Object.assign(d.data.s, o);
  if (!d.dead) for (const b of boxesOf(d)) paintGarden(b, d.data.s);
};
const gardenCards = (run) => upperCards(DECOR.forPass(run.owner).filter((c) => c.room >= 80), 200, 0.95);
function gardenFor(run, state) {
  const st = run.fv || (run.fv = { els: new Set() });
  if (!st.d || st.d.dead) {
    const spot = { w: 200, up: 76 };
    const pool = gardenCards(run), wide = pool.filter((c) => c.width >= 260);
    const from = wide.length ? wide : pool;
    const list = keepChoice(from, st.els, 1, (c) => from.some((k) => k.el === c.el), spot);
    if (!list.length) return null;
    st.d = run.decorate({
      id: HOUSE_ID, zone: "top", h: 80, inset: 0, sink: 2,
      data: { el: list[0].el, s: { ...state } },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: drawGarden,
      grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
    return st.d;
  }
  st.d.data.s = { ...st.d.data.s, ...state };
  DECOR.redraw(st.d);
  return st.d;
}

// ---- the figures
const fade = (X, el, from, to, ms = 450) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms);
const puffCloud = (X) => (run, x, y) => rise(run, run.stage, X.S.cloud, x, y + 4, { up: 8, ms: 1200, dx: 6 });
// The woman's name, written out for the self-test's conformance check.
const WOMAN = { name: "woman" };
function woman(X) {
  const { C, run, who, w } = X, key = variantOf(w, 1);
  const a = C.actor(X.S[`w${who}${key}`], WOMAN.name, { dress: (el) => {
    const top = headTop(who);
    LOOKS.dress(run, el, { acc: key === "u" ? "umbrella" : null }, { umbrella: [28, Math.max(0, 2 * (top - 7))] });
    if (w.cold) follow(run, el, breather(run, [14, 2 * (top + 7)], { every: 1100, fx: puffCloud(X) }), 150);
  } });
  a.el.dataset.who = WOMEN[who].name;
  a.el.style.opacity = "0";
  return a;
}
function hen(X) {
  const a = X.C.actor(X.w.snow ? X.S.henSnow : X.S.hen, "hen");
  a.el.style.opacity = "0";
  return a;
}
// A pose, the wind's sheet going the same way on the screen whichever way she looks.
function pose(X, a, name, dir = a.d) {
  const sp = X.S[`w${X.who}${variantOf(X.w, dir)}`];
  if (X.w.wind) X.C.swap(a, sp);
  X.C.pose(a, F[name], dir);
}
const hold = (X, a, name, ms, dir) => { pose(X, a, name, dir); return $(X.C.wait(ms)); };
async function alternate(X, a, names, ms, times, dir) {
  for (let i = 0; i < times; i++) await hold(X, a, names[i % names.length], ms, dir);
}
async function go(X, a, x1, y = a.y, speed = 44, set = "walk") {
  const x0 = a.x, dir = x1 < x0 ? -1 : 1, ms = (Math.abs(x1 - x0) / speed) * 1000;
  if (ms < 60) return;
  if (X.w.wind) X.C.swap(a, X.S[`w${X.who}${variantOf(X.w, dir)}`]);
  X.C.cycle(a, F[`${set}0`], 4, 520, dir);
  const y0 = a.y;
  await $(X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x1, y)], ms));
  a.x = x1; a.y = y;
}
async function henGo(X, h, x1, speed = 44, y = h.y) {
  const x0 = h.x, dir = x1 < x0 ? -1 : 1, ms = (Math.abs(x1 - x0) / speed) * 1000;
  if (ms < 60) return;
  X.C.cycle(h, HF.walk1, 2, 300, dir);
  const y0 = h.y;
  await $(X.C.move(h.el, [X.C.at(h, x0, y0), X.C.at(h, x1, y)], ms));
  h.x = x1; h.y = y;
  X.C.pose(h, HF.stand, dir);
}
const henPose = (X, h, name, dir = h.d) => X.C.pose(h, HF[name], dir);
const henShow = (X, h, x, y, dir, name = "stand") => { X.C.place(h, x, y, dir); henPose(X, h, name, dir); return fade(X, h.el, 0, 1); };
// A thing that falls or flies on the stage, from (x, y) by (dx, dy), then gone.
function fling(X, sp, x, y, dx, dy, ms, delay = 0, hold_ = 0, what = "drop") {
  if (X.run.dead) return;
  const el = frameEl(sp, 0, Math.round(x - sp.w / 2), Math.round(y - sp.h / 2), { attrs: `data-fall="${what}"` });
  el.dataset.sfTied = "";
  X.run.stage.appendChild(el);
  X.falling.push(el);
  const end = `translate(${dx}px,${dy}px)`;
  X.run.fx(el, [{ transform: "translate(0px,0px)", opacity: 0 }, { transform: `translate(${Math.round(dx * 0.15)}px,${Math.round(dy * 0.15)}px)`, opacity: 1, offset: 0.15 }, { transform: end, opacity: 1, offset: 1 - hold_ }, { transform: end, opacity: hold_ ? 1 : 0 }], { duration: ms, delay, easing: "ease-in", fill: "both" })
    .finished.then(() => el.remove(), () => el.remove());
}
// A point of her grid (col, row) on the screen.
const onHer = (a, col, row) => ({ x: a.x + a.d * (2 * col - 35), y: a.y - 2 * (GH - row) });
const shoulder = (X) => GH - WOMEN[X.who].legs - WOMEN[X.who].torso + 1;
// Rain or a flake comes down onto the palm held out.
function onPalm(X, a, ms = 2600) {
  if (!X.w.wet) return;
  const h = onHer(a, CX + 12, shoulder(X) + 1);
  if (X.w.snow) fling(X, X.S.flake, h.x, h.y - 36, 0, 33, ms, 0, 0.6, "flake");
  else for (let i = 0; i < 4; i++) fling(X, X.S.drop, h.x + (i % 3 - 1) * 5, h.y - 30, 0, 28, 520, i * 420);
}

// Water from the spout while it rains; over the rim in a storm.
function spout(X, ms) {
  const { w, lay } = X;
  if (w.how !== "rain" && w.how !== "storm") return;
  const x = X.x + lay.x("pipe") + 6, y = X.y - 2 * 28;
  for (let i = 0; i * 260 < ms; i++) {
    fling(X, X.S.drop, x, y, 0, 28, 420, i * 260);
    if (w.how === "storm") { fling(X, X.S.drop, X.x + lay.x("barrel") + 2, X.y - 26, -8, 24, 500, i * 260 + 90); fling(X, X.S.drop, X.x + lay.x("barrel") + 24, X.y - 26, 8, 24, 500, i * 260 + 180); }
  }
}

// ---- the scenes before the house
async function comeOut(X, a, x = X.x + X.lay.door) {
  setGarden(X.d, { door: 1 });
  await $(X.C.wait(250));
  setGarden(X.d, { door: 2 });
  X.C.place(a, x, X.y - 2, 1);
  pose(X, a, "stand", 1);
  await $(fade(X, a.el, 0, 1));
}
async function goIn(X, a) {
  setGarden(X.d, { door: 2 });
  await go(X, a, X.x + X.lay.door, X.y - 2);
  await $(fade(X, a.el, 1, 0));
}
async function shutDoor(X) {
  setGarden(X.d, { door: 1 });
  await $(X.C.wait(200));
  setGarden(X.d, { door: 0 });
}
async function leaf(X) {
  const { w, y, lay } = X, a = woman(X), h = hen(X), who = X.who;
  const at = X.x + lay.x("almanac") + 23, storm = w.how === "storm";
  await $(X.C.wait(500));
  await comeOut(X, a);
  await $(X.C.wait(700));
  await go(X, a, at, y);
  await $(henShow(X, h, X.x + lay.door, y - 2, 1));
  await henGo(X, h, at - 36); // before the open door, clear of the barrel
  henPose(X, h, "stand", 1);
  await hold(X, a, "reachLeaf", 1100, -1);
  setGarden(X.d, { alm: who + 1 });
  await hold(X, a, "tear", 1600, -1);
  henPose(X, h, "up", 1);
  await hold(X, a, "leafHold", 500, -1);
  await hold(X, a, "pointLeaf", 1900, -1);
  await hold(X, a, "self", 1900, 1);
  henPose(X, h, "upB", 1);
  await hold(X, a, "leafHold", 600, 1);
  await hold(X, a, "pocket", 1100, 1);
  await hold(X, a, "pocketed", 600, 1);
  henPose(X, h, "up", 1);
  await hold(X, a, "up", 1400, 1);
  if (w.wet) onPalm(X, a, 1600);
  await hold(X, a, "upFront", 1300, 1);
  spout(X, 2000);
  await Promise.all([goIn(X, a), X.C.wait(700).then((ok) => (ok && !storm ? henGo(X, h, X.x + lay.door + 16) : null))]);
  await henGo(X, h, X.x + lay.door, 44, y - 2);
  await $(fade(X, h.el, 1, 0));
  await shutDoor(X);
}
// The can: taken up by hand from beside the barrel.
async function takeCan(X, a) {
  await go(X, a, X.x + X.lay.x("can") - 2 + canOffset(X), X.y);
  await hold(X, a, "canReach", 450, -1);
  setGarden(X.d, { can: false });
  pose(X, a, "canGrab", -1);
  await $(X.C.wait(450));
  await hold(X, a, "canHold", 300, -1);
}
async function putCan(X, a) {
  await go(X, a, X.x + X.lay.x("can") - 2 + canOffset(X), X.y, 44, "canWalk");
  await hold(X, a, "canHold", 250, -1);
  await hold(X, a, "canGrab", 450, -1);
  setGarden(X.d, { can: true });
  pose(X, a, "canReach", -1);
  await $(X.C.wait(350));
  await hold(X, a, "stand", 200, -1);
}
// How far right of the standing can's handle she stands, so that it does not move as she takes it.
const canOffset = (X) => 2 * CAN_REACH(X.who).col - 35;
// Water in the barrel, the can dipped (through the ice), the bed watered one flower after another.
async function water(X, a) {
  const { w, lay, y, D } = X;
  await takeCan(X, a);
  await go(X, a, X.x + lay.x("barrel") + 33, y, 30, "canWalk");
  await hold(X, a, "canHigh", 500, -1);
  if (w.cold) {
    setGarden(X.d, { ice: 1 });
    await alternate(X, a, ["canDip", "canHigh"], 350, 3, -1);
    setGarden(X.d, { ice: 2 });
  }
  await hold(X, a, "canDip", 1100, -1);
  const key = X.ctx.phase;
  D.level[key] = clampLevel((D.level[key] || 2) - 1);
  setGarden(X.d, { level: D.level[key] });
  await hold(X, a, "canHigh", 500, -1);
  if (w.hot) {
    pose(X, a, "wrists", 1);
    const p = onHer(a, CX + 14, shoulder(X) + 6); // from the spout onto the other wrist
    for (let i = 0; i < 8; i++) fling(X, X.S.drop, p.x + (i % 3) - 1, p.y - 2, 0, 9, 380, i * 220);
    await $(X.C.wait(2400));
  }
  const flowers = X.d.data.s.flowers.slice();
  for (let i = 0; i < flowers.length; i++) {
    await go(X, a, X.x + lay.bed[i] - 34, y, 40, "canWalk");
    pose(X, a, "pour", 1);
    const p = onHer(a, CX + 20, shoulder(X) + 9);
    for (let k = 0; k < 4; k++) fling(X, X.S.drop, p.x, p.y, 1, Math.max(6, X.y - 14 - p.y), 300, k * 130);
    await $(X.C.wait(450));
    flowers[i] = 1;
    setGarden(X.d, { flowers: flowers.slice() });
    await $(X.C.wait(350));
  }
  diaryMark(D, "watered");
  await putCan(X, a);
}
// Her own way, when it is dry.
const DRY = [
  async (X, a) => { await hold(X, a, "showSky", 2600, 1); await hold(X, a, "palmLook", 700, 1); await hold(X, a, "showSky", 1200, 1); },
  async (X, a) => { // the sock off the line
    if (!X.d || !X.lay.wide) return nods(X, a);
    await go(X, a, X.x + X.lay.x("sock") + 23, X.y);
    await hold(X, a, "reachSock", 900, -1);
    setGarden(X.d, { sock: false });
    await hold(X, a, "sock", 900, -1);
    await hold(X, a, "sockDown", 800, -1);
    await hold(X, a, "sockPocket", 900, -1);
    await hold(X, a, "pocketed", 400, -1);
  },
  async (X, a) => { // she knocks on the barrel and listens
    if (!X.d) return nods(X, a);
    await go(X, a, X.x + X.lay.x("barrel") + 40, X.y);
    for (let i = 0; i < 3; i++) {
      await hold(X, a, "knock1", 280, -1);
      pose(X, a, "knock2", -1);
      const p = onHer(a, CX + 13, shoulder(X) + 4);
      fling(X, X.S.tap, p.x - 3, p.y - 4, -4, -8, 450, 0, 0, "tap");
      await $(X.C.wait(300));
    }
    await hold(X, a, "stand", 250, -1);
    await go(X, a, X.x + X.lay.x("barrel") + 35, X.y, 20);
    await hold(X, a, "ear", 3000, -1);
    await hold(X, a, "stand", 500, -1);
  },
  async (X, a) => { await hold(X, a, "hips", 2000, 1); await hold(X, a, "hipsSide", 500, 1); await hold(X, a, "hipsUp", 1400, 1); await hold(X, a, "hips", 1800, 1); },
  async (X, a) => { // four hops
    const x = a.x, y = a.y;
    for (let i = 0; i < 4; i++) {
      pose(X, a, "hopA", i % 2 ? -1 : 1);
      await $(X.C.move(a.el, [X.C.at(a, x, y), X.C.at(a, x, y - 10)], 280, "ease-out"));
      await $(X.C.move(a.el, [X.C.at(a, x, y - 10), X.C.at(a, x, y)], 260, "ease-in"));
      await hold(X, a, "hopB", 220, i % 2 ? -1 : 1);
    }
    await hold(X, a, "upFront", 500, 1);
  },
  async (X, a) => { // the sixth stroke
    if (!X.d) return nods(X, a);
    await chalk(X, a, "r");
  },
];
async function nods(X, a) { await alternate(X, a, ["nodDown", "nodUp"], 600, 4, 1); }
async function chalk(X, a, side) {
  const { D, y, lay } = X, fresh = !D.st.sixth, s = fresh ? side : D.st.sixth;
  const col = s === "r" ? 16 : 2, x = X.x + lay.x("strokes") + 2 * col + 2 + 21;
  await go(X, a, x, y);
  await hold(X, a, "chalk", 500, -1);
  await hold(X, a, "draw1", 600, -1);
  if (fresh) setGarden(X.d, { strokes: s === "r" ? 2 : 4 });
  await hold(X, a, "draw2", 700, -1);
  setGarden(X.d, { strokes: s === "r" ? 3 : 5 });
  diaryMark(D, "sixth", s);
  await hold(X, a, "draw1", 400, -1);
  await hold(X, a, "draw2", 500, -1);
  await hold(X, a, "stand", 600, -1);
}
// Her own way, when it rains; the umbrella is in her other hand.
const RAIN = [
  async (X, a) => {
    for (let i = 0; i < 2; i++) {
      pose(X, a, "tongue", 1);
      const p = onHer(a, CX, headTop(X.who) + 7);
      fling(X, X.S.drop, p.x + 14, p.y - 12, -13, 12, 900, 400, 0.4);
      await $(X.C.wait(1700));
      await hold(X, a, "smile", 500, 1);
    }
  },
  async (X, a) => { await alternate(X, a, ["nodUp", "nodDown", "nodUp", "nodDown", "nodUp"], 800, 5, 1); },
  async (X, a) => { // into the first puddle
    const x = a.x, pud = X.d ? X.x + X.lay.spot + 34 : x + 34;
    if (X.d) setGarden(X.d, { puddle: true });
    await $(X.C.wait(300));
    await go(X, a, pud, a.y, 24);
    for (let i = 0; i < 5; i++) {
      pose(X, a, i % 2 ? "walk1" : "walk3", 1);
      for (const k of [-1, 1]) fling(X, X.S.drop, pud + k * 8, a.y - 4, k * 12, -10, 380, 0, 0, "splash");
      await $(X.C.wait(450));
    }
    await hold(X, a, "down", 900, 1);
    await hold(X, a, "smile", 900, 1);
  },
  async (X, a) => { // once round on the spot
    for (const [f, d] of [["turn", 1], ["turnSide", 1], ["turnBack", 1], ["turnSide", -1], ["turn", 1]]) await hold(X, a, f, 550, d);
    await hold(X, a, "smile", 700, 1);
  },
  async (X, a) => { // two bows, the umbrella going forward with her hand
    const u = a.el.querySelector('[data-look="umbrella"]');
    const tip = (on) => { if (u && !X.run.dead) X.run.fx(u, [{ transform: `translate(${on ? "0px,0px" : "12px,4px"})` }, { transform: `translate(${on ? "12px,4px" : "0px,0px"})` }], { duration: 180, fill: "forwards" }); };
    for (const ms of [1700, 1300]) {
      await hold(X, a, "up", 600, 1);
      tip(true);
      await hold(X, a, "bow", ms, 1);
      tip(false);
    }
    await hold(X, a, "up", 500, 1);
  },
  async (X, a) => { if (!X.d) return nods(X, a); await chalk(X, a, "l"); },
];
// The doorway in a storm: she goes no further.
async function storm(X, a, h) {
  const x = X.x + X.lay.door + 14; // her hand is on the edge of the door
  setGarden(X.d, { door: 1 });
  await go(X, a, x, X.y - 2);
  X.C.place(h, x + 2, X.y - 2, 1);
  henPose(X, h, "stand", 1);
  await $(fade(X, h.el, 0, 1));
  spout(X, 14000);
  await hold(X, a, "doorUp", 2500, 1);
  henPose(X, h, "up");
  await hold(X, a, "door", 1500, 1);
  onPalm(X, a);
  await hold(X, a, "door", 1700, 1);
  henPose(X, h, "upB");
  await alternate(X, a, ["doorNod", "doorUp"], 650, 6, 1);
  await hold(X, a, "door", 1200, 1);
  henPose(X, h, "stand");
  await $(Promise.all([fade(X, a.el, 1, 0), fade(X, h.el, 1, 0)]).then(([p, q]) => p && q));
  await shutDoor(X);
}
async function sky(X) {
  const { w, y, lay, D } = X, a = woman(X), h = hen(X), x = X.x + lay.spot, door = X.x + lay.door;
  diaryMark(D, "sky");
  await $(X.C.wait(400));
  await comeOut(X, a);
  if (w.how === "storm") return storm(X, a, h);
  spout(X, 22000);
  // the hen follows her out; in the heat only as far as the barrel's shade, beside it (on Kristina's day
  // she waits before the door until the stroke is made, as she would sit before the strokes)
  const shade = X.x + lay.x("barrel") - 16, henX = X.who === 5 && !w.wet ? door : w.hot ? shade : x - 30;
  await Promise.all([go(X, a, x, y), X.C.wait(900).then((ok) => ok && henShow(X, h, door, y - 2, 1)).then((ok) => (ok ? henGo(X, h, henX, 40, y) : null))]);
  henPose(X, h, "stand", 1);
  await hold(X, a, "up", 900, 1);
  henPose(X, h, "up", 1);
  if (w.how === "fog") await alternate(X, a, ["wipe1", "wipe2"], 350, 6, 1);
  await hold(X, a, "palmUp", 800, 1);
  henPose(X, h, "upB", 1);
  onPalm(X, a, w.snow ? 1900 : 1600);
  await hold(X, a, "palmUp", 900, 1);
  henPose(X, h, "up", 1);
  await hold(X, a, "palm", 800, 1);
  if (w.snow) {
    X.C.cycle(h, HF.stand, 1, 600, 1);
    const lifting = async () => { for (let i = 0; i < 10; i++) { henPose(X, h, i % 2 ? "stand" : "lift", i % 4 < 2 ? 1 : -1); if (!(await X.C.wait(450))) return false; } return true; };
    await $(Promise.all([lifting(), (async () => {
      await hold(X, a, "palmLook", 1300, 1);
      await hold(X, a, "stand", 1400, -1); // at the almanac
      pose(X, a, "palmLook", 1); onPalm(X, a, 1700);
      await $(X.C.wait(1900));
    })()]).then(([p]) => p));
  } else if (w.how === "rain") {
    const key = X.ctx.phase;
    D.level[key] = clampLevel((D.level[key] || 2) + 1);
    await RAIN[X.who](X, a);
    setGarden(X.d, { level: D.level[key] });
    await go(X, a, x, y);
    await hold(X, a, "smug", 2400, 1);
  } else {
    // out of her way and clear of the barrel, before she does her own thing
    if (X.who !== 5 && !w.hot) { await henGo(X, h, X.x + lay.x("barrel") - 24, 90); henPose(X, h, "stand", 1); }
    await DRY[X.who](X, a);
    if (X.who === 5 && w.hot) { await henGo(X, h, shade, 60); henPose(X, h, "up", 1); }
    await water(X, a);
  }
  setGarden(X.d, { puddle: false });
  await Promise.all([goIn(X, a), X.C.wait(1200).then((ok) => { if (ok) henPose(X, h, "up", 1); return ok; })]);
  await $(X.C.wait(500));
  henPose(X, h, "upB");
  await $(X.C.wait(500));
  for (let i = 0; i < 6; i++) { henPose(X, h, i % 2 ? "shake2" : "shake1"); await $(X.C.wait(140)); }
  henPose(X, h, "stand", -1);
  await henGo(X, h, door + 14, 50);
  await henGo(X, h, door, 50, y - 2);
  await $(fade(X, h.el, 1, 0));
  await shutDoor(X);
}
// The night: she in the lit window with her cup, the hen asleep on the sill; without a window, at the lit door.
async function windowScene(X) {
  const { y, lay, who } = X, h = hen(X);
  const win = (tap) => 2 + who * 2 + tap;
  const tick = (x, yy) => fling(X, X.S.tap, x, yy, 3, -7, 420, 0, 0, "tap");
  if (lay.wide) {
    setGarden(X.d, { win: 1 });
    X.C.place(h, X.x + lay.x("window") + 30, y - 22, -1); // on the sill, beside her
    henPose(X, h, "sleep", -1);
    await $(X.C.wait(300));
    await $(fade(X, h.el, 0, 1));
    await $(X.C.wait(900));
    setGarden(X.d, { win: win(0) });
    await $(X.C.wait(6000));
    for (let i = 0; i < 3; i++) {
      setGarden(X.d, { win: win(1) });
      tick(X.x + lay.x("window") + 20, y - 46);
      await $(X.C.wait(550));
      setGarden(X.d, { win: i < 2 ? win(0) : win(1) });
      await $(X.C.wait(350));
    }
    await $(X.C.wait(1400));
    setGarden(X.d, { win: win(0) });
    await $(X.C.wait(4000));
    setGarden(X.d, { win: 1 });
    await $(fade(X, h.el, 1, 0));
    setGarden(X.d, { win: 0 });
    return;
  }
  const a = woman(X), x = X.x + lay.door;
  setGarden(X.d, { door: 3 });
  X.C.place(h, x + 20, y, -1);
  henPose(X, h, "sleep", -1);
  X.C.place(a, x - 3, y - 2, 1);
  pose(X, a, "cup", 1);
  await $(Promise.all([fade(X, a.el, 0, 1), fade(X, h.el, 0, 1)]).then(([p, q]) => p && q));
  await $(X.C.wait(6000));
  for (let i = 0; i < 3; i++) {
    pose(X, a, "tapDoor", 1);
    tick(x - 14, y - 40);
    await $(X.C.wait(700));
  }
  await hold(X, a, "cup", 5000, 1);
  await $(Promise.all([fade(X, a.el, 1, 0), fade(X, h.el, 1, 0)]).then(([p, q]) => p && q));
  setGarden(X.d, { door: 0 });
}
// No card wide enough: along the bottom she walks, stops, looks up, does her own thing and walks on; the hen follows.
async function stroll(X) {
  const { w, L } = X, y = L.y, a = woman(X), h = hen(X), end = innerWidth - 24;
  const speed = Math.max(44, innerWidth / 8), mid = Math.round(innerWidth * 0.5);
  X.C.place(a, 52, y, 1);
  pose(X, a, "stand", 1);
  X.C.place(h, 20, y, 1);
  henPose(X, h, "stand", 1);
  await $(Promise.all([fade(X, a.el, 0, 1), fade(X, h.el, 0, 1)]).then(([p, q]) => p && q));
  await Promise.all([go(X, a, mid, y, speed), henGo(X, h, mid - 32, speed)]);
  await hold(X, a, "up", 1200, 1);
  henPose(X, h, "up", 1);
  onPalm(X, a, 1800);
  if (!w.wet) await hold(X, a, "palmUp", 500, 1);
  await hold(X, a, "palm", 2000, 1);
  if (w.how === "rain") await RAIN[X.who](X, a);
  else if (w.how === "storm" || w.snow) await nods(X, a);
  else await DRY[X.who](X, a);
  await Promise.all([go(X, a, end, y, speed), X.C.wait(500).then((ok) => ok && henGo(X, h, end - 34, speed))]);
  await $(Promise.all([fade(X, a.el, 1, 0), fade(X, h.el, 1, 0)]).then(([p, q]) => p && q));
}

const SCENES = { leaf, sky, window: windowScene };
// The garden's state as a scene begins.
function stateOf(ctx, D, name, cardW) {
  const w = weatherOf(ctx), day = dayOf(ctx), lv = D.level[ctx.phase] || 2;
  const n = cardW >= 260 ? 5 : 3, stands = standingAt(ctx, D.st, name) ? 1 : 0;
  return {
    door: 0, win: 0, snow: w.snow, wind: w.wind, fog: w.how === "fog", ice: w.cold ? 1 : 0, level: lv,
    alm: almanacAt(ctx, D.st, name), strokes: strokesAt(ctx, D.st), flowers: Array(n).fill(stands), can: true,
    line: day === 1, sock: day === 1, puddle: false,
  };
}
async function fruntimmer(run, ctx) {
  if (!(await run.settle(600))) return;
  const D = diaryOf(run, "fvDate", { turns: {}, level: {} });
  const list = sceneOf(ctx), turn = D.turns[ctx.phase] || 0, name = list[Math.min(turn, list.length - 1)], w = weatherOf(ctx);
  D.turns[ctx.phase] = turn + 1;
  const cards = gardenCards(run);
  const d = cards.length ? gardenFor(run, stateOf(ctx, D, name, Math.max(...cards.map((c) => c.width)))) : null;
  const card = d && DECOR.forPass(run.owner).find((c) => c.el === d.data.el);
  const L = card ? cardLeg(card, 1, 14) : edgeLeg(1, 40);
  return castPass(run, { legs: card ? [L] : null, speed: 44, cycle: 520 }, async (C) => {
    const X = { run, ctx, D, C, L, w, d: card ? d : null, card, S: sprites(), who: dayOf(ctx), falling: [], lay: null };
    try {
      if (!card) { await stroll(X); return true; }
      if (!(await C.wait(500)) || d.data.s.x0 == null) return false;
      X.x = d.data.s.x0;
      X.y = card.top - (card.cap ? 2 : 0);
      X.lay = layout(card.width);
      await SCENES[name](X);
    } finally {
      X.falling.splice(0).forEach((el) => el.remove());
      if (d && !d.dead) setGarden(d, { door: 0, win: 0, puddle: false });
    }
    return true;
  });
}

defineSeason({
  id: "fruntimmersveckan-se",
  name: "Fruntimmersveckan",
  since: "0.3.7",
  cultures: ["sweden"],
  date: DATE.fixed(7, 19, 7, 24),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: fruntimmer,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the day's woman", select: '[data-sf-actor="woman"]' },
    decor: { name: "the garden", id: "fv-garden", min: 1 },
  },
  internals: { WOMEN, ART, F, NAMES, HF, AT, VARIANTS, layout, sceneOf, weatherOf, variantOf, almanacAt, standingAt, strokesAt, clampLevel, dayOf, sprites },
});
