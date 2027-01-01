// christmas-gb: Christmas in the United Kingdom, 24 to 26 December (stockings hung and filled by an old man in a green gown, crackers, paper crowns, the flaming pudding with its coin, a game of football and a walk)
//
// The indoor scenes are painted on one card: the fireplace at one end, the
// tree beside it (a window from 440 px on), the table, the door at the other
// end. On a card of 200 to 371 px only what the scene needs. Football and the
// walk play along the last card. With no card one small group goes along the
// bottom of the screen. The family is the one of Stir-up Sunday; the family,
// the game, the walk, the hours and the weather are the show's own. Nobody
// drinks, nothing flashes and there are no umbrellas.

// ---- art
const XM_PAL = {
  ...PAL, S: "#a96f4b", q: "#6b4029", m: "#a4544c", M: "#5a2620", G: "#b9bdc8", h: "#3a2418", K: "#221a1f",
  D: "#8a2433", A: "#f3ead6", f: "#d2455a", F: "#4a78c0", R: "#2f6b45", r: "#1f4a30", V: "#9a6a3a", v: "#6e4724", i: "#d3e3ef",
  T: "#3f6fc4", Q: "#2b4f91", c: "#e9dfc4", C: "#8f949f", d: "#656a76", P: "#e79a9a", L: "#3d4256",
  W: "#ffffff", x: "#3f2015", z: "#7a4526", O: "#ee8a24", p: "#e8cc92", J: "#c8832c", E: "#cf372d", I: "#f2b928",
  N: "#e6c46c", n: "#fbf2d2", U: "#ee86b0", t: "#6e451d", l: "#c9985a", Z: "#d7dee9", X: "#8793a8",
  Y: "#4c9a4a", 1: "#74addc", 2: "#41719f", 3: "#36b160", 4: "#1f5c3b", 5: "#123d27", 6: "#4f9a3c",
  7: "#8d7048", 8: "#3f8cf0", 9: "#a9d6ff", H: "#4d5260", j: "#a5503a", a: "#ffdc7a", g: "#9fb2c8",
};
const XM_H = 62, XM_FLOOR = 61, XM_TOP = 50; // the stage's height; the row the feet stand on; the table's top row
const XM_OUT_H = 46; // the strip out of doors
const XM_W = { big: 220, wide: 186, mid: 100, walk: 74 };
const XM_CROWN = { grandmother: "I", mother: "U", father: "3", daughter: "O", son: "E", stranger: "8" };

// ---- the five people and the cat (drawn as in Stir-up Sunday, in this day's
// clothes). Each stands with its middle at x and its feet on row `feet`,
// facing the viewer or turned (face -1 left, 1 right). p: face, eyes ("o"
// open, "s" shut, "t" shut tight, "u" looking up), mouth ("n", "o", "flat",
// "smile", "laugh"), lean, dip, tip, legs ("st", "w1", "w2", "none", "kick",
// "apart", "bare"), crown, coat, hood, pyjamas. Arms are drawn by xmArm.
function xmFace(g, cx, top, p, dark) {
  const [P, H] = pen(g), f = p.face || 0, skin = dark ? "S" : "s", ink = dark ? "K" : "q", red = dark ? "M" : "m";
  H(cx - 3, cx + 2, top + 1, skin);
  for (let y = 2; y <= 5; y++) H(cx - 4, cx + 3, top + y, skin);
  H(cx - 3, cx + 2, top + 6, skin); H(cx - 2, cx + 1, top + 7, skin);
  const a = cx - 2 + f, b = cx + 1 + f;
  if (p.eyes === "s") { H(a - 1, a, top + 4, ink); H(b, b + 1, top + 4, ink); }
  else if (p.eyes === "t") {
    P(a - 1, top + 2, ink); P(a, top + 3, ink); P(a - 1, top + 4, ink);
    P(b + 1, top + 2, ink); P(b, top + 3, ink); P(b + 1, top + 4, ink);
  } else { const e = p.eyes === "u" ? 2 : 3; P(a, top + e, "K"); P(a, top + e + 1, "K"); P(b, top + e, "K"); P(b, top + e + 1, "K"); }
  const mx = cx - 1 + f;
  if (p.mouth === "o") { H(mx, mx + 1, top + 5, red); H(mx, mx + 1, top + 6, red); }
  else if (p.mouth === "laugh") { H(mx - 1, mx + 2, top + 5, "M"); H(mx - 1, mx + 2, top + 6, "M"); H(mx, mx + 1, top + 7, "f"); }
  else if (p.mouth === "flat") H(mx - 1, mx + 2, top + 6, ink);
  else if (p.mouth === "smile") { P(mx - 1, top + 5, red); H(mx, mx + 1, top + 6, red); P(mx + 2, top + 5, red); }
  else H(mx, mx + 1, top + 6, red);
}
// Legs from row y0 down to the feet; o: ch (leg colour), skin, shoe, socks.
function xmLegs(g, cx, y0, feet, p, o) {
  const [, H] = pen(g), pose = p.legs || "st";
  if (pose === "none") return;
  const up = p.tip || 0, n = feet - y0;
  [-1, 1].forEach((side) => {
    let base = side < 0 ? cx - 3 : cx + 1, end = feet;
    if (pose === "apart") base += side * 3;
    for (let k = 0; k <= n - up; k++) {
      const y = y0 + k, d = pose === "w1" ? Math.round((side * 2 * k) / n) : pose === "apart" ? Math.round((side * -3 * (n - k)) / n) : 0;
      let x = base + d;
      if (pose === "kick" && side > 0) { x = base + Math.round(k * 0.9); if (k > n - 3) break; }
      if (pose === "bare" && side > 0) { x = base + Math.round(k * 0.8); if (k > n - 4) break; }
      H(x, x + 1, y, o.ch);
      end = y;
      if (k >= n - up - 1) H(x - (side < 0 ? 1 : 0), x + 1 + (side > 0 ? 1 : 0), y, o.socks ? o.socks[side < 0 ? 0 : 1] : o.shoe || "K");
    }
    if (up) for (let y = end + 1; y <= feet; y++) H(base, base + 1, y, o.shoe || "K");
    if (pose === "kick" && side > 0) { const x = base + Math.round((n - 3) * 0.9); H(x, x + 3, y0 + n - 2, o.shoe || "K"); H(x + 1, x + 3, y0 + n - 3, o.shoe || "K"); }
    if (pose === "bare" && side > 0) { const x = base + Math.round((n - 4) * 0.8); H(x, x + 4, y0 + n - 3, o.skin); H(x + 1, x + 4, y0 + n - 4, o.skin); H(x + 4, x + 4, y0 + n - 5, o.skin); }
  });
}
// A coat over the clothes; wind blows its hem to the left.
function xmCoat(g, x, y0, y1, ch, p) {
  const [P, H, V] = pen(g);
  for (let y = y0; y <= y1; y++) { const flare = p.wind && y > y1 - 5 ? y - (y1 - 5) : 0; H(x - (y < y0 + 2 ? 4 : 6) - flare, x + (y < y0 + 2 ? 3 : 5), y, ch); }
  V(x, y0, y1, "K"); P(x - 2, y0 + 3, "a"); P(x - 2, y0 + 7, "a");
}
// A paper crown on a head whose top row is `top`: kind "on", "tiny" (too
// small, perched like a bird) or "low" (slid to the nose); dy slides it.
function xmCrown(g, hx, top, ch, kind = "on", dy = 0) {
  const [P, H] = pen(g);
  if (kind === "tiny") { H(hx - 2, hx + 1, top - 3, ch); H(hx - 2, hx + 1, top - 2, ch); P(hx - 2, top - 4, ch); P(hx + 1, top - 4, ch); P(hx, top - 5, ch); P(hx, top - 4, ch); return; }
  const y = kind === "low" ? top + 3 : top + dy;
  H(hx - 5, hx + 4, y, ch); H(hx - 5, hx + 4, y + 1, ch);
  if (kind === "low") H(hx - 5, hx + 4, y + 2, ch);
  for (const k of [-5, -2, 1, 4]) { P(hx + k, y - 1, ch); P(hx + k, y - 2, ch); P(hx + k + (k < 4 ? 1 : -1), y - 1, ch); }
  H(hx - 3, hx - 2, y + 1, "n");
}
function xmHat(g, who, hx, top, p) {
  const [, H, V] = pen(g);
  if (p.hood) { // the coat's hood round the face
    const ch = p.coat;
    H(hx - 4, hx + 3, top - 2, ch); H(hx - 5, hx + 4, top - 1, ch); H(hx - 6, hx + 5, top, ch); H(hx - 6, hx + 5, top + 1, ch);
    V(hx - 6, top + 2, top + 8, ch); V(hx - 5, top + 2, top + 8, ch); V(hx + 4, top + 2, top + 8, ch); V(hx + 5, top + 2, top + 8, ch);
  }
  if (p.crown) xmCrown(g, hx, top - (p.hood ? 2 : 0), XM_CROWN[who], p.crown, p.crownDy || 0);
}
function xmBody(x, feet, p, tall, o) { // the head end of a grown figure
  const top = feet - tall + (p.dip || 0) - (p.tip || 0), lean = p.lean || 0, mid = x + Math.round(lean / 2);
  return { top, lean, hx: x + lean, sl: [mid - o, top + 10], sr: [mid + o - 1, top + 10] };
}
function xmGran(g, x, feet, p = {}) {
  const [P, H] = pen(g), { top, lean, hx, sl, sr } = xmBody(x, feet, p, 26, 5);
  xmLegs(g, x, feet - 6, feet, p, { ch: "s", skin: "s" });
  for (let y = top + 8; y <= feet - 5; y++) {
    const d = Math.round((lean * (feet - 5 - y)) / 13), w = y < top + 10 ? 4 : y < top + 19 ? 6 : 5;
    H(x + d - w, x + d + w - 1, y, "D");
    if (y >= top + 12) { H(x + d - 4, x + d + 3, y, "A"); for (let k = x + d - 4; k <= x + d + 3; k++) if ((k + y * 2) % 4 === 0) P(k, y, y % 2 ? "f" : "F"); }
    else if (y >= top + 8) { P(x + d - 2, y, "A"); P(x + d + 1, y, "A"); }
  }
  if (p.coat) xmCoat(g, x, top + 9, feet - 4, p.coat, p);
  H(hx - 3, hx + 2, top - 2, "G"); H(hx - 3, hx + 2, top - 1, "G");
  H(hx - 4, hx + 3, top, "G"); H(hx - 5, hx + 4, top + 1, "G");
  xmFace(g, hx, top, p, false);
  H(hx - 4, hx + 3, top + 1, "G"); P(hx - 5, top + 2, "G"); P(hx + 4, top + 2, "G"); P(hx - 5, top + 3, "G"); P(hx + 4, top + 3, "G");
  xmHat(g, "grandmother", hx, top, p);
  return { hx, top, sl, sr, len: 13, sleeve: p.coat || "D", skin: "s", short: !!p.hot };
}
function xmMum(g, x, feet, p = {}) {
  const [P, H, V] = pen(g), { top, lean, hx, sl, sr } = xmBody(x, feet, p, 28, 4);
  xmLegs(g, x, feet - 10, feet, p, { ch: "s", skin: "s" });
  for (let y = top + 8; y <= feet - 6; y++) { const d = Math.round((lean * (feet - 6 - y)) / 14), w = y < top + 10 ? 3 : y < top + 18 ? 4 : 5; H(x + d - w, x + d + w - 1, y, y === feet - 6 ? "r" : "R"); }
  H(hx - 1, hx, top + 8, "s");
  if (p.coat) xmCoat(g, x, top + 9, feet - 6, p.coat, p);
  H(hx - 3, hx + 2, top - 1, "h"); H(hx - 4, hx + 3, top, "h");
  xmFace(g, hx, top, p, false);
  H(hx - 4, hx + 3, top + 1, "h"); H(hx - 1 + (p.face || 0), hx + 3, top + 2, "h"); V(hx - 5, top + 1, top + 5, "h"); V(hx + 4, top + 1, top + 5, "h"); P(hx - 4, top + 2, "h");
  xmHat(g, "mother", hx, top, p);
  return { hx, top, sl, sr, len: 13, sleeve: p.coat || "R", skin: "s", short: !!p.hot };
}
function xmDad(g, x, feet, p = {}) {
  const [P, H, V] = pen(g), { top, lean, hx, sl, sr } = xmBody(x, feet, p, 29, 5), f = p.face || 0;
  xmLegs(g, x, feet - 11, feet, p, { ch: "L", skin: "S", socks: p.socks });
  for (let y = top + 8; y <= feet - 11; y++) {
    const d = Math.round((lean * (feet - 11 - y)) / 10), w = y < top + 10 ? 4 : 5;
    H(x + d - w, x + d + w - 1, y, "W");
    if (p.hot) P(x + d, y, "i");
    else if (y >= top + 10) { // the knitted waistcoat
      H(x + d - w, x + d - 2, y, "V"); H(x + d + 1, x + d + w - 1, y, "V");
      for (let k = x + d - w; k < x + d + w; k++) if (Math.abs(k - x - d + 0.5) > 1 && (k + y * 2) % 3 === 0) P(k, y, "v");
    } else P(x + d, y, "i");
  }
  if (p.coat) xmCoat(g, x, top + 9, feet - 8, p.coat, p);
  H(hx - 4, hx + 3, top, "K"); H(hx - 3, hx + 2, top - 1, "K");
  xmFace(g, hx, top, p, true);
  H(hx - 4, hx + 3, top + 1, "K"); P(hx - 5, top + 2, "K"); P(hx + 4, top + 2, "K");
  V(hx - 5, top + 4, top + 5, "h"); V(hx + 4, top + 4, top + 5, "h");
  H(hx - 4, hx - 3, top + 6, "h"); H(hx + 2, hx + 3, top + 6, "h"); H(hx - 4, hx + 3, top + 7, "h"); H(hx - 3, hx + 2, top + 8, "h");
  if (p.mouth === "o" || p.mouth === "laugh") { H(hx - 1 + f, hx + f, top + 6, "m"); H(hx - 1 + f, hx + f, top + 7, "m"); } else H(hx - 1 + f, hx + f, top + 6, "m");
  // glasses: two clear lenses in thin silver rims, the eyes seen through them
  for (const [x0, eye, out1] of [[hx - 3 + f, 1, -1], [hx + 1 + f, 0, 2]]) {
    H(x0, x0 + 1, top + 2, "X"); H(x0, x0 + 1, top + 5, "X"); P(x0 + out1, top + 3, "X"); P(x0 + out1, top + 4, "X");
    for (let y = 3; y <= 4; y++) {
      H(x0, x0 + 1, top + y, "i");
      if (p.eyes !== "s" || y === 4) { P(x0 + eye, top + y, "K"); if (p.eyes === "s" || p.eyes === "t") P(x0 + 1 - eye, top + y, "K"); }
    }
  }
  H(hx - 1 + f, hx + f, top + 3, "X");
  xmHat(g, "father", hx, top, p);
  return { hx, top, sl, sr, len: 14, sleeve: p.coat || "W", skin: "S", short: !!p.hot };
}
function xmGirl(g, x, feet, p = {}) {
  const [P, H, V] = pen(g), { top, lean, hx, sl, sr } = xmBody(x, feet, p, 24, 4), f = p.face || 0, pj = !!p.pyjamas;
  xmLegs(g, x, feet - 7, feet, p, { ch: pj ? "U" : "S", skin: "S", shoe: pj ? "S" : "K" });
  for (let y = top + 8; y <= feet - (pj ? 6 : 5); y++) {
    const d = Math.round((lean * (feet - 6 - y)) / 10), w = y < top + 13 ? 3 : pj ? 4 : y < feet - 9 ? 4 : 5;
    H(x + d - w, x + d + w - 1, y, pj ? "U" : "T");
    if (pj ? y % 3 === 0 : y === feet - 5) H(x + d - w, x + d + w - 1, y, pj ? "n" : "Q");
  }
  H(hx - 2, hx + 1, top + 8, "n");
  if (p.coat) xmCoat(g, x, top + 9, feet - 5, p.coat, p);
  H(hx - 4, hx + 3, top, "h"); H(hx - 3, hx + 2, top - 1, "h");
  xmFace(g, hx, top, p, true);
  H(hx - 4, hx + 3, top + 1, "h"); V(hx - 5, top + 1, top + 5, "h"); V(hx + 4, top + 1, top + 5, "h");
  // one long plait over the shoulder away from the way she looks: three wide, pinched at every third row, tied in red
  const side = f > 0 || p.wind ? -1 : 1, px = hx + (side > 0 ? 4 : -5), braid = (y, a0, a1, c) => H(px + Math.min(a0 * side, a1 * side), px + Math.max(a0 * side, a1 * side), y, c);
  for (let k = 0; k < 11; k++) {
    const y = top + 6 + k;
    if (k % 3 === 2) braid(y, 1, 1, "h");
    else { braid(y, 0, 2, "h"); P(px + side * (k % 3 === 0 ? 0 : 1) + side * (k % 6 < 3 ? 0 : 1), y, "z"); }
  }
  braid(top + 17, 0, 2, "f"); braid(top + 18, 1, 1, "h");
  xmHat(g, "daughter", hx, top, p);
  return { hx, top, sl, sr, len: 12, sleeve: p.coat || (pj ? "U" : "T"), skin: "S", short: !!p.hot };
}
function xmBoy(g, x, feet, p = {}) {
  const [P, H, V] = pen(g), { top, lean, hx, sl, sr } = xmBody(x, feet, p, 19, 4), pj = !!p.pyjamas;
  xmLegs(g, x, feet - 6, feet, p, { ch: pj ? "1" : "E", skin: "S", shoe: pj ? "S" : "K" });
  for (let y = top + 8; y <= feet - 6; y++) {
    const d = Math.round((lean * (feet - 6 - y)) / 8);
    for (let k = x + d - 4; k <= x + d + 3; k++) { // a checked shirt under red dungarees
      let ch = pj ? (y % 3 === 0 ? "2" : "1") : y % 2 === 0 ? "Y" : k % 2 === 0 ? "Y" : "c";
      if (!pj && (y >= top + 12 || (y >= top + 10 && k >= x + d - 2 && k <= x + d + 1))) ch = "E";
      if (!pj && y < top + 12 && (k === x + d - 3 || k === x + d + 2)) ch = "E";
      P(k, y, ch);
    }
  }
  if (!pj) { P(x - 2, top + 11, "a"); P(x + 1, top + 11, "a"); }
  if (p.coat) xmCoat(g, x, top + 9, feet - 4, p.coat, p);
  H(hx - 3, hx + 2, top, "K");
  xmFace(g, hx, top, p, true);
  H(hx - 4, hx + 3, top, "K"); H(hx - 5, hx + 4, top + 1, "K");
  for (const k of [-4, -2, 0, 2]) { P(hx + k, top - 1, "K"); P(hx + k + 1, top - 1, "K"); if (k !== 0) P(hx + k, top - 2, "K"); }
  V(hx - 5, top + 2, top + 3, "K"); V(hx + 4, top + 2, top + 3, "K"); P(hx - 4, top + 2, "K");
  xmHat(g, "son", hx, top, p);
  return { hx, top, sl, sr, len: 12, sleeve: p.coat || (pj ? "1" : "Y"), skin: "S", short: !!p.hot };
}
// Father Christmas: tall and old, a hooded gown of dark green to the ankle
// trimmed with white fur, holly on his head, a long white beard, heavy lids.
function xmFather(g, x, feet, p = {}) {
  const [P, H, V] = pen(g), { top, lean, hx, sl, sr } = xmBody(x, feet, p, 33, 6), f = p.face || 0;
  if (p.legs === "w1") { H(x - 7, x - 4, feet, "t"); H(x + 3, x + 6, feet, "t"); } else { H(x - 4, x - 1, feet, "t"); H(x + 1, x + 4, feet, "t"); }
  for (let y = top + 9; y <= feet - 1; y++) {
    const d = Math.round((lean * (feet - y)) / 24), w = y < top + 11 ? 5 : y < top + 20 ? 6 : y < top + 27 ? 7 : 8;
    H(x + d - w, x + d + w - 1, y, "4");
    P(x + d - w + 2, y, "5"); P(x + d + w - 3, y, "5");
    H(x + d - 1, x + d, y, "n"); // the fur down the front
    if (y >= feet - 3) { H(x + d - w, x + d + w - 1, y, "n"); for (let k = x + d - w + ((y + 1) % 3); k < x + d + w; k += 3) P(k, y, "Z"); }
  }
  if (p.hoodUp) { H(hx - 4, hx + 3, top - 5, "4"); H(hx - 7, hx + 6, top - 4, "4"); for (let y = top - 3; y <= top + 9; y++) { H(hx - 8, hx - 6, y, "4"); H(hx + 5, hx + 7, y, "4"); P(hx - 6, y, "n"); P(hx + 5, y, "n"); } }
  else { H(hx - 8, hx + 7, top + 9, "4"); H(hx - 7, hx + 6, top + 8, "4"); H(hx - 8, hx + 7, top + 10, "n"); }
  for (let y = top + 1; y <= top + 9; y++) { H(hx - 5, hx - 4, y, "Z"); H(hx + 3, hx + 4, y, "Z"); }
  xmFace(g, hx, top, { ...p, mouth: "n" }, false);
  H(hx - 4, hx + 3, top, "Z");
  H(hx - 3 + f, hx - 1 + f, top + 2, "W"); H(hx + f, hx + 2 + f, top + 2, "W");
  if (p.eyes !== "s") { H(hx - 3 + f, hx - 2 + f, top + 3, "q"); H(hx + 1 + f, hx + 2 + f, top + 3, "q"); }
  [[5, 4], [6, 5], [7, 5], [8, 5], [9, 4], [10, 4], [11, 4], [12, 3], [13, 3], [14, 2], [15, 1]].forEach(([k, w]) => { H(hx - w, hx + w - 1, top + k, "W"); if (w > 2 && k > 7) { P(hx - 2, top + k, "Z"); P(hx + 1, top + k, "Z"); } });
  H(hx - 3 + f, hx + 2 + f, top + 6, "Z"); H(hx - 1 + f, hx + f, top + 7, "m");
  // the holly: leaves with points, and red berries
  H(hx - 5, hx + 4, top - 1, "6"); H(hx - 5, hx + 4, top, "6");
  for (const k of [-6, -3, 0, 3, 5]) { P(hx + k, top - 2, "6"); P(hx + k, top - 3, "6"); P(hx + k + 1, top - 2, "6"); }
  for (const k of [-4, -1, 3]) { P(hx + k, top - 1, "E"); P(hx + k + 1, top - 1, "E"); }
  P(hx - 6, top, "6"); P(hx + 5, top, "6");
  return { hx, top, sl, sr, len: 15, sleeve: "4", skin: "s", cuff: "n" };
}
// Somebody met on the walk: a coat, short red hair.
function xmStranger(g, x, feet, p = {}) {
  const [, H, V] = pen(g), { top, hx, sl, sr } = xmBody(x, feet, p, 28, 4);
  xmLegs(g, x, feet - 9, feet, p, { ch: "d", skin: "s" });
  xmCoat(g, x, top + 8, feet - 8, "2", p);
  H(hx - 3, hx + 2, top - 1, "j"); H(hx - 4, hx + 3, top, "j");
  xmFace(g, hx, top, p, false);
  H(hx - 4, hx + 3, top + 1, "j"); V(hx - 5, top + 1, top + 3, "j"); V(hx + 4, top + 1, top + 3, "j");
  H(hx - 4, hx + 3, top + 8, "E");
  xmHat(g, "stranger", hx, top, p);
  return { hx, top, sl, sr, len: 13, sleeve: "2", skin: "s" };
}
const xmPlace = (g, rows, x0, y0, flip) => {
  const w = rows[0].length;
  rows.forEach((row, y) => { for (let i = 0; i < w; i++) { const ch = row[flip ? w - 1 - i : i]; if (ch !== "." && g[y0 + y] && x0 + i >= 0 && x0 + i < g[0].length) g[y0 + y][x0 + i] = ch; } });
};
const XM_CAT = {
  sleep: ["................", "..C...C.........", "..CC.CC.CCCCC...", "..CCCCCCCCCCCCC.", "..CkkCkkCCdCCdC.", "..CCPCCCCCCCCCCC", "..CCCCCCCCCCCCCd", "...CCCddddddddd."],
  sit: [".C....C.....", ".CC..CC.....", ".CCCCCC.....", ".CkCCkC.....", ".CCPPCC.....", "..CCCC......", "..CCCCCC....", ".CCCdCCCC...", ".CCCCCCCCd..", ".CC.CC.CCCdd"],
};
const XM_DOG = ["..bb........", ".bbbb.......", "bkbbba......", "KbbbbaaE....", "...bbbbbbbb.", "...bbbbbbbba", "...bbbbbbbb.", "...ba...ba..", "...ba...ba.."];
const XM_HORSE = ["ll....", "lkl...", ".lll..", "..llll", "..llll", "..t..t", "tttttt"];
function xmCat(g, x, feet, pose = "sit", flip = false) {
  const rows = XM_CAT[pose] || XM_CAT.sit;
  xmPlace(g, rows, x - (rows[0].length >> 1), feet - rows.length + 1, flip);
}
const XM_FIGS = { grandmother: xmGran, mother: xmMum, father: xmDad, daughter: xmGirl, son: xmBoy, fc: xmFather, stranger: xmStranger };

// An arm of one length from the shoulder to the hand, the elbow bent outward
// and down (a hanging arm is straight); two px thick, the hand 2 × 2.
function xmArm(g, s, h, a, o = {}) {
  const [, H] = pen(g), len = a.len, dx = h[0] - s[0], dy = h[1] - s[1], d = Math.min(len, Math.hypot(dx, dy)) || 1;
  const side = o.side || 1, hanging = dy > 0 && Math.abs(dx) <= 3;
  const mx = s[0] + dx / 2, my = s[1] + dy / 2, bend = hanging ? 0 : Math.sqrt(Math.max(0, (len / 2) ** 2 - (d / 2) ** 2)), n = Math.hypot(dx, dy) || 1;
  let ex = -dy / n, ey = dx / n;
  if (dy < 0 ? ex * side < 0 : ey + ex * side * 0.6 < 0) { ex = -ex; ey = -ey; }
  const el = [Math.round(mx + ex * bend * 0.6), Math.round(my + ey * bend * 0.6)];
  const fore = a.short ? a.skin : a.sleeve;
  for (const [k, l] of [[0, 0], [1, 0], [0, 1]]) { line(g, s[0] + k, s[1] + l, el[0] + k, el[1] + l, a.sleeve); line(g, el[0] + k, el[1] + l, h[0] + k, h[1] + l, fore); }
  if (a.cuff) { const cx = Math.round(h[0] + (el[0] - h[0]) * 0.25), cy = Math.round(h[1] + (el[1] - h[1]) * 0.25); H(cx - 1, cx + 2, cy, a.cuff); H(cx - 1, cx + 2, cy + 1, a.cuff); }
  if (o.fist === false) return;
  H(h[0], h[0] + 1, h[1], a.skin); H(h[0], h[0] + 1, h[1] + 1, a.skin);
}

// ---- things. Each is drawn about the point it is held by.
function xmCracker(g, x, y, ch, half = 0, flat = false) { // half -1: the left half, 1: the right; flat: lying on the table
  const [P, H, V] = pen(g);
  const body = (a, b) => { for (let k = -1; k <= 1; k++) H(a, b, y + k, ch); };
  const end = (d) => { P(x + 3 * d, y, ch); V(x + 4 * d, y - 1, y + 1, ch); V(x + 5 * d, y - (flat ? 1 : 2), y + (flat ? 1 : 2), ch); P(x + 5 * d, y, "a"); };
  if (half <= 0) { body(x - 2, half ? x - 1 : x + 2); end(-1); if (half) { P(x, y - 1, ch); P(x, y + 1, ch); } }
  if (half >= 0) { body(half ? x + 1 : x - 2, x + 2); end(1); if (half) { P(x, y - 1, ch); P(x, y + 1, ch); } }
  if (!half) V(x, y - 1, y + 1, "a");
}
// The pudding about its middle (x, y): a dark round ball with raisins, holly
// on top, low blue flames round its foot (flame 0 to 1). cut: a slice gone.
function xmPudding(g, x, y, flame = 0, t = 0, cut = false) {
  const [P, H, V] = pen(g);
  [2, 4, 5, 5, 5, 5, 4, 3].forEach((w, i) => H(x - w, x + w - 1, y - 4 + i, "x"));
  for (const [a, b] of [[-3, -1], [1, -2], [-1, 1], [3, 0], [-4, 2], [2, 2]]) P(x + a, y + b, "z");
  if (cut) for (let k = 0; k <= 5; k++) { const w = (5 - k) >> 1; H(x - w, x + w, y - 4 + k, "."); P(x - w - 1, y - 4 + k, "z"); P(x + w + 1, y - 4 + k, "z"); } // a wedge gone
  if (!cut) { H(x - 4, x - 2, y - 5, "6"); P(x - 5, y - 6, "6"); P(x - 3, y - 6, "6"); H(x + 1, x + 3, y - 5, "6"); P(x + 2, y - 6, "6"); P(x + 4, y - 6, "6"); H(x - 1, x, y - 6, "E"); H(x - 1, x, y - 5, "E"); }
  if (flame > 0) {
    const k = Math.floor(t * 4);
    for (let i = -7; i <= 5; i += 3) { // small tongues with the dark ball between them
      const h = Math.max(1, Math.round([1, 3, 2][(i + k + 30) % 3] * flame));
      V(x + i, y + 3 - h, y + 3, "8"); V(x + i + 1, y + 4 - h, y + 3, "9"); P(x + i + 2, y + 3, "8");
    }
  }
}
const xmDish = (g, x, y, w) => { const [, H] = pen(g); H(x - w, x + w - 1, y, "W"); H(x - w + 2, x + w - 3, y + 1, "Z"); };
const xmPie = (g, x, y) => { const [P, H] = pen(g); H(x - 2, x + 1, y - 2, "n"); H(x - 3, x + 2, y - 1, "p"); H(x - 2, x + 1, y, "J"); P(x, y - 3, "p"); };
// The roast turkey on its dish (the dish's top row at y): a round breast, a leg
// with its white frill standing out on each side, and at the ends of the dish,
// clear of the bird, potatoes, a sprout and a sausage in bacon.
function xmTurkey(g, x, y) {
  const [P, H, V] = pen(g);
  [3, 4, 5, 6, 6, 6, 5].forEach((w, i) => H(x - w, x + w - 1, y - 7 + i, "J"));
  H(x - 2, x + 1, y - 7, "n"); H(x - 3, x - 2, y - 6, "l"); P(x - 4, y - 5, "l"); H(x - 3, x + 2, y - 1, "j");
  for (const d of [-1, 1]) { // a leg: the thick end low on the breast, the bone up and out, dark along its inner side
    const at2 = (k) => (d < 0 ? x - 1 - k : x + k);
    for (const [k, row, len] of [[4, 2, 3], [5, 3, 3], [6, 4, 2], [7, 5, 2]]) { for (let i = 0; i < len; i++) P(at2(k + i), y - row, "J"); P(at2(k - 1), y - row, "x"); }
    for (const [k, row] of [[8, 6], [9, 6], [8, 7], [9, 7], [10, 7], [9, 8]]) P(at2(k), y - row, "W");
  }
  xmDish(g, x, y, 13);
  for (const k of [-13, 9]) { H(x + k + 1, x + k + 2, y - 3, "t"); H(x + k, x + k + 3, y - 2, "t"); H(x + k, x + k + 3, y - 1, "t"); P(x + k + 2, y - 2, "a"); } // potatoes
  H(x - 12, x - 11, y - 5, "6"); H(x - 12, x - 11, y - 4, "3"); // a sprout
  H(x + 9, x + 12, y - 5, "j"); H(x + 9, x + 12, y - 4, "x"); P(x + 10, y - 5, "n"); P(x + 10, y - 4, "n");
}
const xmBall = (g, x, y, ch, r = 2) => { const [P, H] = pen(g); for (let k = -r; k <= r; k++) { const w = Math.round(Math.sqrt(r * r + r - k * k)); H(x - w, x + w, y + k, ch); } P(x - 1, y - 1, "n"); };
function xmFootball(g, x, y, r, turn) {
  const [P] = pen(g);
  xmBall(g, x, y, "b", r);
  for (let k = 1 - r; k < r; k++) P(x + [0, k, -k][turn % 3], y + k, "h");
  P(x - 1, y - 2, "l");
}
// the silver coin: a small flat bright disc with one bright pixel
const xmCoin = (g, x, y) => { const [P, H] = pen(g); H(x - 1, x + 1, y, "Z"); H(x - 1, x + 1, y + 1, "X"); P(x - 1, y, "W"); };

// A stocking hung from (x, y): leg w wide down to the heel, the foot turned
// right, heel and toe in their own colour, the same carried, hung or lying.
// Longer than the floor allows, it lies along the floor. fill 0 flat to 2 full.
const xmBand = (striped, i) => (striped ? (Math.floor(i / 3) % 2 ? "n" : "E") : Math.floor(i / 9) % 3 === 2 ? "I" : "3");
function xmStocking(g, x, y, len, w, striped, fill = 0) {
  const [P, H] = pen(g), col = (i) => xmBand(striped, i), tip = striped ? "E" : "I";
  const bottom = Math.min(XM_FLOOR, y + len), left = x - (w >> 1), right = x + (w >> 1) - 1;
  for (let k = y; k <= bottom; k++) {
    const i = k - y, inner = fill && i > 3 && k < bottom - 4;
    H(left - (inner && i % 7 < 3 ? fill : inner ? fill - 1 : 0), right + (inner && i % 7 > 3 ? fill : 0), k, i < 2 ? "W" : col(i));
    if (i === 1) for (let a = left + 1; a <= right; a += 2) P(a, k, "Z"); // the ribbed cuff
  }
  const end = right + 5 + Math.max(0, y + len - XM_FLOOR);
  for (let k = bottom - 4; k <= bottom; k++) {
    H(left + (k === bottom ? 1 : 0), end - (k === bottom - 4 || k === bottom ? 1 : 0), k, striped ? (k % 2 ? "n" : "E") : "3");
    H(left + (k === bottom ? 1 : 0), left + 3 - (k === bottom - 4 ? 2 : 0), k, tip); // heel
    H(end - 3, end - (k === bottom - 4 || k === bottom ? 1 : 0), k, tip); // toe
  }
  if (fill > 1) { H(x - 2, x, y - 2, "O"); H(x - 2, x, y - 1, "O"); H(x + 1, x + 2, y - 1, "6"); }
}
const XM_PUFF = ["..XX...", ".XWWX..", "XWWWWXX", "XWWWWWX", ".XXWWX.", "...XX.."];
const xmPaper = (g, x, y) => { const [, H] = pen(g); for (let k = 0; k < 5; k++) H(x - 3, x + 3, y + k, k % 4 ? "n" : "p"); };

// Sheets made while the file loads, painted on first use.
const XM_ART = Object.fromEntries(Object.entries(XM_FIGS).map(([name, fig]) => [name, {
  pal: XM_PAL,
  frames: ["st", "w1", "st", "w2"].map((legs) => { const g = grid(24, 42); fig(g, 12, 40, { legs }); return out(g); }),
}]));
XM_ART.cat = { pal: XM_PAL, frames: [XM_CAT.sit] };
XM_ART.dog = { pal: XM_PAL, frames: [XM_DOG] };
XM_ART.horse = { pal: XM_PAL, frames: [XM_HORSE] };
lazyArt(XM_ART);

// ---- the story (pure; the unit tests pin it down)
const xmWeather = (ctx) => {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow", fog = f === "fog";
  const hot = ctx.temperature >= 25, cold = ctx.band === "freezing";
  return { rain, storm, snow, fog, wind: windOf(ctx) >= 2 && !storm, hot, cold, chilly: cold || ctx.band === "cold", phase: ctx.phase };
};
// The scenes of a part of the day, in their order (the first opens).
function sceneOf(ctx) {
  const d = ctx.dayIndex || 0, ph = ctx.phase, small = ph === "night" && ctx.rising === true;
  if (d === 0) {
    if (small || ph === "dawn") return ["tree"];
    if (ph === "morning") return ["pies"];
    if (ph === "afternoon") return ["pies", "tree"];
    return ["hang", "listen"];
  }
  if (d === 1) {
    if (small) return ["visit"];
    if (ph === "dawn") return ["stockings"];
    if (ph === "morning") return ["stockings", "tree"];
    if (ph === "afternoon") return ["crackers", "joke"];
    if (ph === "dusk") return ctx.lastPhase === "dusk" ? ["pudding", "coin", "crowns"] : ["pudding"];
    return ["coin", "crowns"];
  }
  if (small || ph === "dawn") return ["tree"];
  if (ph === "morning") return ["football"];
  if (ph === "afternoon") return ["football", "walk"];
  if (ph === "dusk") return ["walk"];
  return ["crowns"];
}
// The k-th sequence (from 0) of this part of the day. marks: what the date has
// seen: once the stockings are hung, the eve's night only listens.
function planOf(ctx, k = 0, marks = {}) {
  const list = sceneOf(ctx);
  if (list[0] === "hang" && ctx.phase === "night" && marks.hung) return "listen";
  return list[Math.min(k, list.length - 1)];
}
// Who goes along the bottom of the screen where no card will do.
function walkerOf(ctx) {
  const d = ctx.dayIndex || 0, small = ctx.phase === "night" && ctx.rising === true;
  if (d === 0) return ctx.phase === "night" && !small ? "gown" : "children";
  if (d === 1) return small ? "gown" : ctx.phase === "dusk" || ctx.phase === "night" ? "pudding" : "cracker";
  return "ball";
}
const XM_SECONDS = { tree: 14, pies: 22, hang: 26, listen: 18, visit: 34, stockings: 26, crackers: 36, joke: 20, pudding: 32, coin: 24, crowns: 14, football: 28, walk: 20 };
const XM_OUT = ["football", "walk"];

// A value along [time, value] points: numbers and arrays of numbers slide.
function at(t, ...pts) {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [t1, v1] = pts[i], [t0, v0] = pts[i - 1];
    if (t > t1) continue;
    const k = t1 === t0 ? 1 : (t - t0) / (t1 - t0);
    return Array.isArray(v0) ? v0.map((v, j) => Math.round(v + (v1[j] - v) * k)) : typeof v0 === "number" ? Math.round(v0 + (v1 - v0) * k) : k < 1 ? v0 : v1;
  }
  return pts[pts.length - 1][1];
}
const between = (t, a, b) => t >= a && t < b;
const xmStep = (t) => (Math.floor(t * 5) % 2 ? "w1" : "w2");
const xmTurn = (from, to) => (to > from + 3 ? 1 : to < from - 3 ? -1 : 0);

// ---- the room's places, in art px
const XM_PLACE = {
  big: { W: 220, tree: 69, win: [95, 111], table: [112, 196], door: 209, seats: { father: 119, mother: 135, son: 151, daughter: 167, grandmother: 183 }, feast: { father: 118, mother: 131, son: 151, daughter: 171, grandmother: 184 }, chair: 66 },
  wide: { W: 186, tree: 67, table: [86, 165], door: 175, seats: { father: 93, mother: 109, son: 125, daughter: 141, grandmother: 157 }, feast: { father: 92, mother: 105, son: 125, daughter: 145, grandmother: 158 }, chair: 66 },
  mid: { W: 100, tree: 46, table: [6, 80], door: 90, seats: { father: 19, son: 42, grandmother: 66 }, feast: { father: 19, son: 42, grandmother: 66 }, chair: 46 },
};
const XM_HOOK = { striped: 22, large: 40 };
const XM_SIT = { grandmother: [58, 0], mother: [58, 2], father: [58, 3], daughter: [57, -1], son: [53, 0] }; // [feet row, head dip] behind the table
const xmPerson = (x, o = {}) => ({ x, feet: XM_FLOOR, face: 0, eyes: "o", mouth: "n", legs: "st", lean: 0, dip: 0, tip: 0, l: null, r: null, ...o });
const xmSeat = (who, x, o = {}) => xmPerson(x, { legs: "none", feet: XM_SIT[who][0], dip: XM_SIT[who][1], behind: true, ...o });
// A walker from x0 to x1 between t0 and t1.
const xmWalk = (t, t0, t1, x0, x1, o = {}) => {
  const moving = t > t0 && t < t1;
  return xmPerson(at(t, [t0, x0], [t1, x1]), { face: moving ? Math.sign(x1 - x0) : 0, legs: moving ? xmStep(t) : "st", ...o });
};
// What a figure's shoulders and head are, for a pose.
const xmAnchor = (who, p) => XM_FIGS[who](grid(8, 8), p.x, p.feet, p);
const xmRest = (a, p) => ({ l: p.behind ? [a.sl[0] - 1, XM_TOP - 1] : [a.sl[0] - 1, a.sl[1] + a.len - 2], r: p.behind ? [a.sr[0] + 1, XM_TOP - 1] : [a.sr[0] + 1, a.sr[1] + a.len - 2] });

// ---- the scenes: each gives the whole picture at time t (s).
function xmStage(mode) {
  return { mode, people: {}, things: [], table: true, chairs: [], fire: false, stock: null, cat: null, door: true, dim: 0, tree: true, fireplace: true, armchair: null, lamp: null, glow: null, steam: null, says: {} };
}
const thing = (s, z, draw, o) => s.things.push({ z, draw, o });
const xmAll = (mode) => (mode === "mid" ? ["father", "son", "grandmother"] : ["father", "mother", "son", "daughter", "grandmother"]);
// The dinner table's top as one row of places. The turkey's dish stands at the
// back in front of the child in the middle; in the front row lies a cracker at
// every place. The four that are pulled belong to the others, the red spare one
// lies before the dish, so no hand goes to the food.
const XM_LIE = XM_TOP + 4, XM_PULL = 40, XM_DISH = XM_TOP + 1;
const xmGold = (k, n) => (n === 3 || k === 1 || k === 2 ? "I" : "E"); // the cracker pulled between places k and k + 1
const xmOwner = (k, mid) => (k < mid ? k : k + 1); // whose place it lies at first
function xmHalves(s, xs) {
  const n = xs.length, mid = n >> 1;
  for (let i = 0; i < n - 1; i++) for (const [side, j] of [[-1, i], [1, i + 1]]) thing(s, "top", (g) => xmCracker(g, xmHalfAt(xs, j, side, mid), XM_LIE, xmGold(i, n), side, true));
  thing(s, "top", (g) => xmCracker(g, xs[mid], XM_LIE, "E", 0, true));
}
// Where a half is laid: both at their holder's place, the middle child's two to either side of the spare cracker.
const xmHalfAt = (xs, j, side, mid) => (j === mid ? xs[j] + 6 * side : xs[j] - 5 * side);
const XM_SCENES = {
  tree(t, m, wx, mem) {
    const s = xmStage(m), L = XM_PLACE[m], bx = L.tree - 13, swing = between(t, 5.5, 9) ? Math.round(Math.sin((t - 5.5) * 6) * 3 * (1 - (t - 5.5) / 3.5)) : 0;
    s.stock = mem.stock || null;
    s.fire = !!mem.fire; // lit at dawn on Christmas Day, burning low from then on
    s.cat = { x: bx - 12, pose: "sit", flip: !(t > 7.5) };
    thing(s, "front", (g, P, H, V) => { V(bx + swing, XM_FLOOR - 17, XM_FLOOR - 13, "k"); xmBall(g, bx + swing, XM_FLOOR - 9, "E", 3); });
    if (between(t, 4.6, 6)) thing(s, "front", (g, P, H) => { const x = at(t, [4.6, bx - 9], [5.4, bx - 4], [6, bx - 9]); line(g, bx - 9, XM_FLOOR - 5, x, XM_FLOOR - 8, "C"); line(g, bx - 9, XM_FLOOR - 4, x, XM_FLOOR - 7, "C"); H(x, x + 1, XM_FLOOR - 8, "C"); });
    s.says = { ball: swing, paw: between(t, 4.6, 6) ? 1 : 0 };
    return s;
  },
  pies(t, m) {
    const s = xmStage(m), L = XM_PLACE[m], plate = m === "mid" ? 40 : L.table[0] + 34, D = L.door, lintel = D + 7;
    let pies = [-7, -2, 3, 8].map((k) => plate + k), shown = t > 3;
    const come = (who, t0, takes) => { // in at the fireplace end, a pie, out at the door
      const dur = m === "mid" ? 4 : 7, tm = t0 + dur * 0.5, stand = plate - (m === "mid" ? 9 : 12);
      if (t < t0 || t > tm + 1.2 + dur * 0.6) return;
      // the daughter, last, goes back the way she came: her grandmother is coming in at the door
      const back = who === "daughter", out = tm + 1.2 + dur * 0.6;
      const p = t < tm ? xmWalk(t, t0, tm, -6, stand) : xmWalk(t, tm + 1.2, out, stand, back ? -12 : D + 14);
      p.fade = Math.max(0, Math.min(1, (t - t0) / 0.6, back ? (out - t) / 0.8 : 1)); p.clip = lintel;
      const a = xmAnchor(who, p), top = [plate - 6, XM_TOP + 1];
      if (takes > 1) { if (t > tm) { p.l = t < tm + 0.8 ? top : [p.x - 8, XM_FLOOR - 13]; p.r = t < tm + 0.8 ? [plate - 2, XM_TOP + 1] : [p.x + 7, XM_FLOOR - 13]; } }
      else if (t > tm) p.r = t < tm + 0.8 ? top : [a.sr[0] + 5, a.sr[1] + 4];
      s.people[who] = p;
      if (t > tm + 0.4) for (const hand of takes > 1 ? [p.l, p.r] : [p.r]) if (hand && hand[0] < lintel) thing(s, "held", (g) => xmPie(g, hand[0] + 1, hand[1]));
    };
    const took = (who, t0, takes) => { if (t > t0 + (m === "mid" ? 2 : 3.5) + 0.4) pies = pies.slice(takes); };
    const plan = m === "mid" ? [["father", 3.4, 2], ["daughter", 6.8, 2]] : [["father", 3.4, 1], ["mother", 6.4, 1], ["daughter", 9.4, 2]];
    for (const [who, t0, takes] of plan) { come(who, t0, takes); took(who, t0, takes); }
    // the grandmother: brings the plate, and comes back to it
    let held = null, flip = false;
    const later = m === "mid" ? 0 : 1.8; // her grandchildren's mother is out of the door first
    if (t < 5) {
      const p = t < 3 ? xmWalk(t, 0, 2.6, D + 14, plate + 10) : xmWalk(t, 3.2, 5, plate + 10, D + 14);
      p.clip = lintel;
      if (t < 3.2) { const h = at(t, [2.4, [p.x - 9, XM_FLOOR - 15]], [3, [plate - 4, XM_TOP + 3]]); p.face = -1; p.l = h; p.r = [h[0] + 8, h[1] + 1]; if (t < 3) { held = [h[0] + 4, h[1]]; shown = false; } else shown = true; }
      s.people.grandmother = p;
    } else if (t > 13.5 + later) {
      const p = xmWalk(t, 13.5 + later, 15.5 + later, D + 14, plate + 11);
      p.clip = lintel;
      if (t >= 15.5 + later) {
        const g = t - later;
        p.face = -1; p.mouth = g > 16.5 ? "o" : "n";
        // turned over, then lifted level above her head, a hand at each side of her face, and she looks up into it
        const u = at(g, [16.6, 0], [18.4, 1]);
        const y = Math.round(XM_TOP + 3 - u * 16), lx = Math.round(plate + 2 + u * (p.x - 9 - plate - 2)), rx = Math.round(plate + 10 + u * (p.x + 8 - plate - 10));
        if (g > 16) { p.l = [lx, y]; p.r = [rx, y]; held = [Math.round((lx + rx) / 2) + 1, y]; shown = false; flip = g > 17; }
        if (g > 18.6) { p.eyes = "u"; p.dip = 4; }
      }
      s.people.grandmother = p;
    }
    const dish = (g, x, y) => { if (flip) { const [, H] = pen(g); H(x - 9, x + 8, y, "Z"); H(x - 6, x + 5, y - 1, "W"); H(x - 3, x + 2, y - 2, "Z"); } else xmDish(g, x, y - 1, 11); };
    const loaded = !!held && t < 3; // carried in with the pies on it
    if (held) thing(s, "held", (g) => { dish(g, held[0], held[1]); if (loaded) for (const x of pies) xmPie(g, x - plate + held[0], held[1] - 2); });
    else if (shown) thing(s, "top", (g) => { xmDish(g, plate, XM_TOP + 3, 11); for (const x of pies) xmPie(g, x, XM_TOP + 2); });
    s.says = { pies: shown || loaded ? pies.length : 0, plate: held ? (flip ? "under" : "held") : shown ? "table" : "" };
    return s;
  },
  hang(t, m) {
    const s = xmStage(m), L = XM_PLACE[m], D = L.door;
    s.stock = { striped: null, large: null };
    const d = xmWalk(t, 0, 5, D, 9, { clip: D + 7 });
    if (t >= 5) {
      d.face = 1;
      if (between(t, 5, 7)) d.r = at(t, [5, [d.x - 3, 38]], [6.2, [XM_HOOK.striped - 2, 35]]);
      if (t > 15) d.mouth = "flat";
      if (between(t, 14.6, 15.6)) d.dip = 3;
    } else { d.face = -1; d.r = [d.x - 11, 38]; }
    s.people.daughter = d;
    const grip = (h, clip) => thing(s, "face", (g, P, H) => { H(h[0], h[0] + 1, h[1], "S"); H(h[0], h[0] + 1, h[1] + 1, "S"); }, { clip }); // the hand on the cuff
    if (t < 6.2) { const h = d.r; thing(s, "held", (g) => xmStocking(g, h[0], h[1], 20, 6, true), { clip: D + 7 }); grip(h, D + 7); }
    else s.stock.striped = 0;
    if (t > 7) {
      const b = xmWalk(t, 7, 13, D, 50, { clip: D + 7 });
      // carried behind him, then swung up over his head to the hook
      const hand = at(t, [16.5, [b.x + 8, 40]], [17.2, [b.x + 2, 39]], [18, [XM_HOOK.large + 3, 37]]);
      if (t < 13) b.face = -1;
      else { b.face = t < 16.5 ? -1 : 0; if (between(t, 16.5, 19)) b.tip = 3; }
      if (t < 17.2) b.r = hand; else if (t < 19) b.l = hand;
      if (t > 19) { b.x = at(t, [19, 50], [20.4, 65]); if (t < 20.4) { b.legs = xmStep(t); b.face = 1; } } // off the toe, so the whole sock is seen
      s.people.son = b;
      // the sock, longer than he is: the rest drags behind
      if (t < 18) { thing(s, "held", (g) => xmStocking(g, hand[0], hand[1], 34, 8, false), { clip: D + 7 }); grip(hand, D + 7); }
      else s.stock.large = 0;
    }
    if (m !== "mid") {
      const x = L.table[0] + 30, look = t > 12;
      s.people.father = xmPerson(x, { legs: "bare", socks: ["E", "E"], face: look ? 1 : -1, lean: look ? 3 : 0, dip: look ? 3 : 0 });
    }
    s.says = { hung: ["striped", "large"].filter((k) => s.stock[k] != null).join(" "), bare: m !== "mid" ? 1 : 0 };
    return s;
  },
  listen(t, m) {
    const s = xmStage(m), L = XM_PLACE[m], D = L.door;
    s.stock = { striped: 0, large: 0 };
    s.dim = 0.45;
    const peek = (who, a, b, c, d, o) => { // all of a child, half hidden behind the post, its head leaning in
      if (t < a || t > d) return;
      s.people[who] = xmPerson(at(t, [a, D + 20], [b, D + 7], [c, D + 7], [d, D + 20]), { clip: D + 7, face: -1, lean: -4, ...o });
    };
    const up = between(t, 7.5, 9.5), where = t < 7.5 ? -1 : 0;
    // the girl's head above the boy's
    peek("daughter", 1, 2.5, 9.5, 11, { face: up ? 0 : where, dip: up || between(t, 5.5, 7.5) ? 2 : 0 });
    peek("son", 1.6, 3, 9.5, 11, { face: up ? 0 : where, eyes: up ? "u" : "o", dip: between(t, 5.5, 7.5) ? 7 : 6 });
    peek("son", 13, 14.5, 16.5, 17.8, { face: -1, lean: -5, mouth: "o" });
    s.says = { heads: Object.keys(s.people).join(" ") };
    return s;
  },
  visit(t, m) {
    const s = xmStage(m), L = XM_PLACE[m], D = L.door;
    const full = (a, b) => (t < a ? 0 : t < b ? 1 : 2);
    s.stock = { striped: full(4.4, 9.2), large: full(18, 22.8) };
    s.dim = 0.25;
    const f = xmPerson(at(t, [10.5, 38], [12.5, 55], [27, 55], [33, D + 20]), { face: -1, clip: D + 7 });
    if (between(t, 10.5, 12.5) || t > 27.5) { f.legs = xmStep(t); if (t > 27.5) f.face = 1; }
    const sack = [f.x + 13, 50], stripedTop = [XM_HOOK.striped + 2, 33], largeTop = [XM_HOOK.large + 3, 33];
    let item = null;
    const carry = (t0, top, kind, dur = 1.6) => { // out of the sack and into the stocking, in his hand
      if (!between(t, t0, t0 + dur)) return;
      if (t < t0 + dur * 0.25) { f.lean = 3; f.dip = 4; }
      f.l = at(t, [t0, [f.x + 7, sack[1]]], [t0 + dur * 0.25, [f.x + 7, sack[1]]], [t0 + dur * 0.8, top], [t0 + dur, top]);
      item = { kind, at: [f.l[0], f.l[1] - 2], in: t > t0 + dur * 0.8 };
    };
    carry(3, stripedTop, "apple", 1.8); carry(5.2, stripedTop, "orange", 1.8); carry(7.6, stripedTop, "horse", 1.8);
    if (between(t, 12.5, 16.5)) { // looks into the large one, into the sack, and into the stocking again
      const inSack = between(t, 14.1, 15.3);
      f.face = inSack ? 1 : -1; f.lean = inSack ? 5 : -5; f.dip = 4;
      if (inSack) f.r = [f.x + 11, 49]; else f.l = [largeTop[0] + 2, 35];
    }
    ["orange", "top", "nut", "apple", "horse", "orange"].forEach((k, i) => carry(16.6 + i * 1.3, largeTop, k, 1.3));
    const hush = between(t, 25, 27);
    if (hush) { f.face = 1; f.r = [f.x + 3, 42]; }
    const staff = (g, x) => { const [, H] = pen(g); line(g, x, 24, x + 1, XM_FLOOR - 1, "t"); line(g, x + 1, 24, x + 2, XM_FLOOR - 1, "l"); H(x - 1, x + 2, 22, "t"); H(x - 1, x + 2, 23, "t"); };
    if (t < 27.2) thing(s, "back", (g) => staff(g, 47));
    else if (t < 33.4) { f.r = [f.x + 13, 42]; thing(s, "held", (g) => staff(g, f.x + 13), { clip: D + 7 }); }
    const bag = (g, P, H, bx, by) => { [2, 4, 5, 6, 6, 6, 6, 5].forEach((w, i) => H(bx - w, bx + w - 1, by + i, "7")); H(bx - 2, bx + 1, by + 1, "t"); H(bx - 4, bx + 3, by - 1, "7"); };
    if (between(t, 10.5, 12.5)) f.r = [sack[0] - 3, 53];
    if (t < 27.5) thing(s, "back", (g, P, H) => bag(g, P, H, sack[0], 54));
    else if (t < 33.4) { f.l = [f.x + 7, 43]; thing(s, "held", (g, P, H) => { bag(g, P, H, f.x + 8, 45); H(f.x + 7, f.x + 8, 43, "s"); H(f.x + 7, f.x + 8, 44, "s"); }, { clip: D + 7 }); }
    if (t < 33.4) s.people.fc = f;
    if (item && !item.in) thing(s, "held", (g) => { const [a, b] = item.at; if (item.kind === "horse") xmPlace(g, XM_HORSE, a - 2, b - 5); else xmBall(g, a + 1, b, item.kind === "apple" ? "E" : item.kind === "orange" ? "O" : item.kind === "top" ? "8" : "t", item.kind === "nut" ? 1 : 2); });
    if (hush) thing(s, "face", (g, P, H, V) => { const hx = f.x; V(hx, 33, 36, "s"); H(hx - 2, hx + 1, 37, "s"); H(hx - 2, hx + 1, 38, "s"); H(hx - 2, hx + 1, 39, "s"); H(hx - 2, hx + 1, 40, "n"); }); // one finger up before his lips
    s.cat = { x: m === "mid" ? 79 : 83, pose: t < 23 ? "sleep" : "sit", flip: false };
    if (between(t, 23.4, 24.6)) thing(s, "front", (g, P, H, V) => { const x = s.cat.x - 2; V(x, XM_FLOOR - 20, XM_FLOOR - 16, "E"); V(x, XM_FLOOR - 14, XM_FLOOR - 13, "E"); });
    s.says = { gown: t < 33.4 ? "green" : "", striped: s.stock.striped, large: s.stock.large, item: item && !item.in ? item.kind : "", hush: hush ? 1 : 0, staff: t < 27.2 ? "wall" : "hand", cat: s.cat.pose };
    return s;
  },
  stockings(t, m) {
    const s = xmStage(m), L = XM_PLACE[m];
    s.stock = { striped: t < 9 ? 2 : 1, large: null };
    s.fire = true;
    const d = xmPerson(8, { pyjamas: true, face: 1 });
    for (const [kind, t0, to] of [["apple", 3, 13], ["horse", 7, 20], ["orange", 11, 27]]) {
      const lay = (x, y) => thing(s, "held", (g) => { if (kind === "horse") xmPlace(g, XM_HORSE, x - 3, y - 6); else xmBall(g, x, y - 2, kind === "apple" ? "E" : "O", 2); });
      const top = [XM_HOOK.striped - 3, 35];
      if (between(t, t0, t0 + 1)) d.r = at(t, [t0, [14, 46]], [t0 + 0.6, top]);
      else if (between(t, t0 + 1, t0 + 3)) { d.lean = at(t, [t0 + 1, 0], [t0 + 2, 5], [t0 + 3, 0]); d.dip = at(t, [t0 + 1, 0], [t0 + 2, 9], [t0 + 3, 0]); d.r = at(t, [t0 + 1, top], [t0 + 2, [to - 1, XM_FLOOR - 3]], [t0 + 3, [14, 46]]); }
      if (between(t, t0 + 0.8, t0 + 2)) lay(d.r[0] + 1, d.r[1] + 2);
      else if (t >= t0 + 2) lay(to, XM_FLOOR);
    }
    s.people.daughter = d;
    // the boy, head first into the large one lying on its side, and out backwards
    const mouth = 63, x = at(t, [1, 84], [4.5, 70], [12, 70], [12.6, 72], [13.2, 70], [15, 70], [18, 84]), inside = t < 18;
    const wriggle = between(t, 5, 15) ? Math.floor(t * 5) % 2 : 0;
    const sock = (g, P, H, V) => { // a knitted sock lying on its side: a long leg, the round heel, the foot turned up, the cuff round him
      const F = XM_FLOOR;
      for (let k = 40; k < mouth - 4; k++) V(k, F - 8, F, (k >= 52 && k < 55) || (k >= 44 && k < 47) ? "I" : "3"); // the leg and its two bands
      [3, 5, 7].forEach((w, n) => H(33 + Math.max(0, 2 - n), 33 + Math.max(0, 2 - n) + w - 1, F - 19 + n, "I")); // the round toe
      for (let y = F - 16; y <= F - 3; y++) H(33, 40, y, "3"); // the foot
      [[33, 40], [34, 40], [36, 40]].forEach(([a, b], n) => H(a, b, F - 2 + n, "3")); // the heel's curve
      [[33, 35], [33, 38], [34, 39], [34, 39], [36, 39]].forEach(([a, b], n) => H(a, b, F - 4 + n, "I")); // the heel patch
      for (let y = F - 14; y < F - 5; y += 3) for (let x = 35; x < 40; x += 3) P(x, y, "R");
      for (let x = 49; x < mouth - 4; x += 3) { P(x, F - 5, "R"); P(x + 1, F - 2, "R"); }
      if (inside && t > 4) { // his head, a round bulge that moves
        H(53 + wriggle, 56 + wriggle, F - 12, "3"); H(51 + wriggle, 58 + wriggle, F - 11, "3"); H(50 + wriggle, 59 + wriggle, F - 10, "3"); H(49 + wriggle, 60 + wriggle, F - 9, "3");
      }
      for (let y = F - 9; y <= F; y++) H(mouth - 4, mouth - (y === F - 9 || y === F ? 1 : 0), y, "W"); // the ribbed cuff
      for (const k of [mouth - 3, mouth - 1]) V(k, F - 8, F - 1, "Z");
      if (between(t, 5, 15) && wriggle) for (const [x0, d] of [[49, -1], [60, 1]]) line(g, x0, F - 13, x0 + d * 2, F - 15, "X");
    };
    // the boy on his knees, head first: each part with its own outline
    const F = XM_FLOOR, kick = between(t, 8, 15) ? Math.floor(t * 4) % 2 : t < 4.5 || between(t, 15, 18) ? Math.floor(t * 6) % 2 : 0;
    const farLeg = (g, P, H) => { const up = kick ? 14 : 10;
      for (const d of [0, 1, 2]) line(g, x + 8, F - 10 + d, x + 14, F - up + d, "2"); // in the air
      for (let y = 0; y < 5; y++) H(x + 15, x + 17 - (y > 3 ? 1 : 0), F - up - 2 + y, "S");
    };
    const head = (g, P, H, V) => { const hx = x - 9;
      xmFace(g, hx, F - 10, { eyes: "o", mouth: "smile" }, true);
      H(hx - 4, hx + 3, F - 10, "K"); H(hx - 5, hx + 4, F - 9, "K"); for (const k of [-4, -2, 0, 2]) P(hx + k, F - 11, "K"); V(hx + 4, F - 8, F - 7, "K"); V(hx - 5, F - 8, F - 7, "K");
    };
    const shirt = (g, P, H, V) => { for (let k = 0; k <= 9; k++) V(x - 6 + k, F - 7 - Math.round(k * 0.6), F - 2 - Math.round(k * 0.5), k % 3 === 2 ? "n" : "1"); };
    const nearLeg = (g, P, H) => {
      [[1, 5], [0, 6], [0, 7], [0, 7], [0, 7], [1, 7], [1, 6]].forEach(([a0, a1], n) => H(x + 3 + a0, x + 3 + a1, F - 15 + n, "2")); // the bottom, up
      H(x + 4, x + 8, F - 14, "1");
      for (let y = F - 8; y <= F; y++) H(x + 5, x + 7, y, "2"); // the thigh, down to the knee
      for (let y = F - 2; y <= F; y++) H(x + 8, x + 13, y, "2"); // the shin along the floor
      for (let y = F - 5; y <= F; y++) H(x + 14 + (y < F - 3 ? 1 : 0), x + 16, y, "S"); // the sole, turned up
    };
    if (inside) { for (const part of [farLeg, head, shirt, nearLeg]) thing(s, "low", part); thing(s, "low", sock); }
    else thing(s, "back", sock);
    const dadAt = m === "mid" ? null : L.table[0] + 20;
    if (t >= 18) {
      const b = xmWalk(t, 19.5, 23, 78, m === "mid" ? 34 : dadAt - 17, { pyjamas: true });
      if (between(t, 19.5, 23)) b.face = m === "mid" || dadAt - 17 < 76 ? -1 : 1; else b.face = m === "mid" ? -1 : 1;
      const given = t > 24.5, hand = [b.x + (m === "mid" ? -8 : 7), 48];
      if (!given) { if (m === "mid") b.l = hand; else b.r = hand; }
      s.people.son = b;
      let taker;
      if (m === "mid") {
        if (between(t, 23, 26)) d.r = at(t, [23, [14, 46]], [23.8, [b.x - 10, 49]], [24.5, [b.x - 10, 49]], [25.5, [13, 46]]);
        d.lean = between(t, 23, 24.5) ? 4 : 0;
        taker = d.r || [14, 46];
      } else {
        const f = xmPerson(dadAt, { socks: ["E", "8"], face: -1 });
        if (t > 23) f.l = at(t, [23, [dadAt - 7, 46]], [23.8, [hand[0] + 1, 48]], [24.5, [hand[0] + 1, 48]], [25.5, [dadAt - 8, 42]]);
        s.people.father = f;
        taker = f.l || [dadAt - 7, 46];
      }
      thing(s, "held", (g) => { const p = given ? taker : hand; xmBall(g, p[0] + 1, p[1] - 1, "O", 2); });
    } else if (dadAt) s.people.father = xmPerson(dadAt, { socks: ["E", "8"], face: -1 });
    s.says = { boy: t < 4.5 ? "crawls" : t < 15 ? "in" : t < 18 ? "backs" : "out", full: s.stock.striped, orange: t >= 24.5 ? (m === "mid" ? "daughter" : "father") : t >= 18 ? "son" : "stocking" };
    return s;
  },
  crackers(t, m) {
    const s = xmStage(m), L = XM_PLACE[m], who = xmAll(m), n = who.length, xs = who.map((w) => L.feast[w]), mid = n >> 1;
    s.fire = true;
    s.chairs = xs;
    const pulled = t >= 17, lean = between(t, 17, 21);
    who.forEach((w, i) => {
      const p = xmSeat(w, xs[i]);
      p.dip += at(t, [3.5, -3], [5, 0]);
      if (between(t, 13, 16)) { p.face = i < n / 2 ? 1 : -1; p.mouth = "smile"; }
      if (lean) { p.lean = (i < (n - 1) / 2 ? -3 : i > (n - 1) / 2 ? 3 : 0); p.dip += 1; p.mouth = "o"; if (w === "son") p.eyes = "t"; }
      if (t > 29) { p.face = i < n / 2 ? 1 : -1; p.mouth = "flat"; }
      s.people[w] = p;
    });
    const gap = (j) => Math.round((xs[j] + xs[j + 1]) / 2);
    // l, the screen-left arm, takes the cracker on the right; r the one on the left. Its owner picks it
    // up from the place, the neighbour takes the other end once it is lifted
    const Y = XM_PULL, place = (k) => [xs[xmOwner(k, mid)], XM_LIE];
    const crackerAt = (k) => at(t, [6.5 + k * 0.3, place(k)], [8, place(k)], [9.5, place(k)], [11, [gap(k), Y]]);
    who.forEach((w, i) => {
      const p = s.people[w], x = p.x, rest = { l: [x - 6, XM_TOP - 1], r: [x + 5, XM_TOP - 1] };
      const hold = (k, dx, dy) => {
        const own = xmOwner(k, mid) === i, grab = own ? [xs[i] + dx, XM_LIE - 1] : rest[dx < 0 ? "l" : "r"];
        return at(t, [6.5 + k * 0.3, rest[dx < 0 ? "l" : "r"]], [8, grab], [9.5, grab], [11, [gap(k) + dx, Y + dy]], [16, [gap(k) + dx, Y + dy]], [17, [gap(k) + dx + Math.sign(dx), Y + dy]]);
      };
      let l = rest.l, r = rest.r;
      if (i < n - 1) l = hold(i, -5, 0);
      if (i > 0) r = hold(i - 1, 4, 1);
      if (lean) { if (i < n - 1) l = [x + 5, Y + 1]; if (i > 0) r = [x - 7, Y + 2]; }
      if (t >= 21) { l = rest.l; r = rest.r; }
      p.l = l; p.r = r;
    });
    // while they hold: the forearms outlined in front of each chest, one over the other, the crackers
    // over them and the hands on the crackers' ends
    const crossed = between(t, 11, 21), held = [];
    if (crossed) for (const w of who) {
      const q = s.people[w], a = xmAnchor(w, q);
      q.own = [];
      for (const [key, sh] of [["l", a.sl], ["r", a.sr]]) {
        const h = q[key];
        if (!(h[1] > Y - 3 && h[1] < XM_TOP - 4)) continue;
        q.own.push(key); held.push(h);
        thing(s, "face", (g) => { for (const d of [0, 1, 2]) line(g, sh[0], sh[1] + d, h[0], h[1] + d - 1, a.sleeve); });
      }
    }
    if (!pulled) for (let k = 0; k < n - 1; k++) thing(s, crossed ? "face" : t > 9.5 ? "held" : "top", (g) => { const [x, y] = crackerAt(k); xmCracker(g, x, y, xmGold(k, n), 0, t < 9.5); });
    else for (let i = 0; i < n - 1; i++) { // two halves from each: held, then laid at the two places
      for (const [side, j, key] of [[-1, i, "l"], [1, i + 1, "r"]]) {
        const p = s.people[who[j]], down = [xmHalfAt(xs, j, side, mid), XM_LIE];
        if (between(t, 21, 22)) p[key] = at(t, [21, [p.x + (side < 0 ? 5 : -7), Y + (side < 0 ? 1 : 2)]], [22, [down[0] + 3 * side, down[1] - 1]]);
        const h = t < 22 ? p[key] : null;
        // the middle child lays his behind the dish
        thing(s, h && !(j === mid && t >= 21) ? "held" : "top", (g) => { const [x, y] = h ? [h[0] - 3 * side, h[1] + (t < 21 ? 0 : 1)] : down; xmCracker(g, x, y, xmGold(i, n), side, !h); });
      }
    }
    for (const h of held) thing(s, "face", (g, P, H) => { H(h[0], h[0] + 1, h[1] + 1, "S"); H(h[0], h[0] + 1, h[1] + 2, "S"); });
    thing(s, "top", (g) => xmCracker(g, xs[mid], XM_LIE, "E", 0, true)); // the spare one
    if (between(t, 17, 19)) for (let i = 0; i < n - 1; i++) thing(s, "face", (g, P, H, V) => { const x = gap(i); V(x, 33, 35, "O"); for (const d of [-1, 1]) line(g, x + d * 2, 37, x + d * 3, 35, "O"); });
    // the crowns: out of the half, unfolded, onto the head
    who.forEach((w, i) => {
      const p = s.people[w], x = p.x, t0 = 22 + i * 0.25;
      if (t < t0) return;
      const kind = w === "father" ? "tiny" : w === "son" ? "low" : "on";
      if (t >= t0 + 5) { p.crown = kind; return; }
      const a = xmAnchor(w, p), wide = t > t0 + 1.8 ? (kind === "tiny" ? 3 : 5) : 2;
      const cy = at(t, [t0 + 3.2, XM_TOP - 9], [t0 + 3.8, a.top - 3], [t0 + 4.4, a.top - 3], [t0 + 5, a.top]);
      const span = t > t0 + 3.2 ? 6 : wide + 2;
      p.l = [x - span - 1, cy + 1]; p.r = [x + span - 1, cy + 1];
      thing(s, "held", (g, P, H) => { const ch = XM_CROWN[w]; H(x - wide, x + wide - 1, cy, ch); H(x - wide, x + wide - 1, cy + 1, ch); if (wide > 2) for (let k = -wide; k < wide; k += 3) { P(x + k, cy - 1, ch); P(x + k, cy - 2, ch); } });
    });
    const tx = xs[mid];
    thing(s, "low", (g) => xmTurkey(g, tx, XM_DISH)); // over the middle child's resting hands
    if (t < 6) s.steam = [[tx, XM_TOP - 4]];
    s.says = { crackers: pulled ? 0 : n - 1, halves: pulled ? (n - 1) * 2 : 0, spare: 1, crowns: who.filter((w) => s.people[w].crown).map((w) => `${w}:${s.people[w].crown}`).join(" "), bang: between(t, 17, 19) ? 1 : 0, crossed: t >= 11 && t < 17 ? n : 0 };
    return s;
  },
  joke(t, m) {
    const s = xmStage(m), L = XM_PLACE[m], who = xmAll(m), xs = who.map((w) => L.feast[w]);
    s.fire = true; s.chairs = xs;
    xmHalves(s, xs);
    const reader = m === "mid" ? "father" : "mother", laugh = t > 10, all = t > 14, gx = L.feast.grandmother, rx = L.feast[reader];
    const keep = reader === "father" ? "l" : "r", py = 44; // the father covers his eyes with his other hand
    who.forEach((w) => {
      const p = xmSeat(w, L.feast[w], { crown: w === "father" ? "tiny" : w === "son" ? "low" : "on" });
      if (w === reader) { // the slip never leaves the hand: both to read, then one
        p[keep] = [p.x + (keep === "l" ? -6 : 4), py + 3];
        if (between(t, 1, 8)) { p.l = [p.x - 6, py + 3]; p.r = [p.x + 4, py + 3]; p.dip += 1; p.mouth = Math.floor(t * 3) % 2 ? "o" : "n"; }
      }
      if (w !== reader && t < 8) p.face = Math.sign(rx - p.x);
      if (w === "grandmother" && laugh) {
        const k = Math.floor(t * 6) % 2;
        if (t < 12) { p.mouth = "smile"; p.eyes = "s"; p.dip += k * 2; }
        else { p.mouth = "laugh"; p.eyes = "t"; p.dip += k * 3; p.lean = Math.floor(t * 3) % 2 ? 3 : -2; p.r = [p.x + 3, 47]; p.l = [p.x - 10, 40 + k * 2]; }
      }
      if (all && w !== "grandmother") { const k = (Math.floor(t * 5) + p.x) % 2; p.face = Math.sign(gx - p.x); p.mouth = "laugh"; p.dip += k * 2; }
      s.people[w] = p;
    });
    thing(s, "held", (g) => xmPaper(g, rx - (keep === "l" && !between(t, 1, 8) ? 2 : 0), py));
    const f = s.people.father;
    if (between(t, 8.5, 12)) { // the father's hand over his eyes: the arm up outside the face, the fingers across
      const a = xmAnchor("father", f), y = a.top + 3;
      f.r = [a.hx + 7, y + 3]; f.eyes = "s"; f.mouth = "flat";
      thing(s, "face", (g, P, H) => { H(a.hx - 3, a.hx + 7, y, "S"); H(a.hx - 3, a.hx + 7, y + 1, "S"); H(a.hx - 3, a.hx + 4, y + 2, "q"); }, { ring: false });
    }
    if (t > 12) thing(s, "face", (g) => { for (const d of [-1, 1]) { line(g, gx + d * (9 + (Math.floor(t * 6) % 2)), 37, gx + d * 12, 34, "k"); line(g, gx + d * 10, 41, gx + d * 13, 40, "k"); } }, { ring: false });
    thing(s, "low", (g) => xmTurkey(g, xs[xs.length >> 1], XM_DISH));
    s.says = { slip: between(t, 1, 8) ? "read" : "held", hand: between(t, 8.5, 12) ? "eyes" : "", laugh: all ? "all" : laugh ? "grandmother" : "", crowns: who.length };
    return s;
  },
  pudding(t, m) {
    const s = xmStage(m), L = XM_PLACE[m], D = L.door, who = xmAll(m).filter((w) => w !== "grandmother"), xs = xmAll(m).map((w) => L.seats[w]);
    s.fire = true; s.chairs = xs;
    const lampX = m === "mid" ? L.table[0] + 3 : L.seats.father + 8, dim = at(t, [1.5, 0], [3.5, 45], [27, 45], [31, 20]) / 100;
    s.dim = dim;
    s.lamp = { x: lampX, on: dim };
    const home = L.seats.grandmother, gx = at(t, [4, D + 13], [18, home]);
    who.forEach((w) => {
      const p = xmSeat(w, L.seats[w], { crown: w === "father" ? "tiny" : "on" });
      p.face = t < 3.6 && w === "father" ? -1 : t < 18 ? 1 : xmTurn(p.x, home - 9);
      if (t > 28) { p.mouth = "o"; p.dip += 1; }
      s.breath = between(t, 28.4, 31);
      if (w === "son") {
        p.crownDy = at(t, [8, 0], [10, 3], [11.6, 3], [12.6, 0]);
        if (between(t, 11, 13)) p.r = [p.x + 7, at(t, [11, 46], [11.6, 42], [12.6, 39])];
      }
      if (w === "father" && between(t, 1, 4)) { // his hand at the stem, beside the lamp
        const key = m === "mid" ? "l" : "r", rest = [p.x + (m === "mid" ? -6 : 5), XM_TOP - 1], on = [lampX + (m === "mid" ? 1 : -3), 45];
        p[key] = at(t, [1, rest], [1.6, on], [3.5, [on[0], on[1] - 1]], [4, rest]);
      }
      s.people[w] = p;
    });
    const flame = t < 24 ? 1 : at(t, [24, 100], [28, 0]) / 100;
    if (t > 4) {
      const g0 = xmSeat("grandmother", gx, { feet: at(gx, [L.table[1] - 4, 57], [L.table[1] + 8, XM_FLOOR]), legs: t < 18 ? xmStep(t) : "st", dip: 0, face: -1, clip: D + 7, crown: "on" });
      const plate = t < 18 ? [gx - 10, 49] : at(t, [18, [home - 10, 49]], [21, [home - 9, 50]]);
      if (t < 22) { g0.l = [plate[0] - 6, plate[1]]; g0.r = [plate[0] + 4, plate[1] + 1]; }
      if (t > 28) g0.mouth = "o";
      if (between(t, 19, 21)) g0.lean = -2;
      s.people.grandmother = g0;
      thing(s, "held", (g) => { xmDish(g, plate[0], plate[1], 8); xmPudding(g, plate[0], plate[1] - 5, flame, t); }, { clip: D + 7 });
      s.glow = flame > 0 && plate[0] < D ? [plate[0], plate[1] - 4, flame] : null;
    }
    s.says = { pudding: t > 4 ? (t < 18 ? "carried" : t < 22 ? "set" : "table") : "", flames: t > 4 ? flame.toFixed(2) : 0, lamp: dim > 0.3 ? "low" : "up" };
    return s;
  },
  coin(t, m) {
    const s = xmStage(m), L = XM_PLACE[m], who = xmAll(m), xs = who.map((w) => L.seats[w]);
    s.fire = true; s.chairs = xs;
    who.forEach((w, i) => {
      const p = xmSeat(w, L.seats[w], { crown: w === "father" ? "tiny" : "on" });
      const sx = p.x + 1, ph = (t * 0.45 + i * 0.37) % 1, eats = w !== "son" || t < 7;
      if (eats) p.r = ph < 0.45 ? [p.x + 5, XM_TOP - 1] : ph < 0.75 ? [p.x + 5, XM_TOP - 6] : [p.x + 5, XM_TOP - 3];
      if (ph >= 0.55 && ph < 0.9 && eats) p.mouth = "o";
      if (t > 14 && w !== "son") { p.face = xmTurn(p.x, L.seats.son); p.mouth = "o"; p.r = null; }
      if (w === "grandmother" && t > 16) { // one hand flat over her heart, the sleeve across to it
        p.l = [p.x - 6, XM_TOP - 1]; p.r = [p.x, 45]; p.own = ["r"]; p.lean = L.seats.son < p.x ? 1 : -1; p.dip -= 1;
        const a = xmAnchor(w, p);
        thing(s, "face", (g, P, H) => { for (const d of [0, 1, 2]) line(g, a.sr[0], a.sr[1] + d, p.x + 2, 45 + d, a.sleeve); });
        thing(s, "face", (g, P, H) => { H(p.x - 4, p.x + 1, 44, "s"); H(p.x - 4, p.x + 1, 45, "s"); H(p.x - 3, p.x + 1, 46, "s"); P(p.x, 43, "s"); });
      }
      s.people[w] = p;
      thing(s, "top", (g, P, H) => { xmDish(g, sx, XM_TOP + 3, 6); [1, 2, 3, 4].forEach((k, j) => H(sx - k, sx + k - 1, XM_TOP - 1 + j, "x")); P(sx - 1, XM_TOP, "z"); P(sx + 1, XM_TOP + 1, "z"); P(sx - 2, XM_TOP + 2, "z"); P(sx + 2, XM_TOP + 2, "z"); });
      if (eats && ph >= 0.45 && ph < 0.95 && t <= 14) { const r = p.r; thing(s, "held", (g, P, H) => { line(g, r[0], r[1], r[0] - 3, r[1] - 3, "X"); H(r[0] - 4, r[0] - 3, r[1] - 4, "x"); }); }
    });
    const b = s.people.son;
    if (t >= 7) {
      b.eyes = t < 9 ? "u" : "o";
      b.mouth = t < 11 ? "flat" : t < 13 ? "o" : "smile";
      if (between(t, 7, 11)) thing(s, "face", (g, P, H) => { const a = xmAnchor("son", b), side = t > 9 && Math.floor(t * 3) % 2 ? -1 : 1, x = a.hx + side * 5; H(x - 1, x + 1, a.top + 4, "S"); H(x - 2, x + 2, a.top + 5, "S"); H(x - 1, x + 1, a.top + 6, "S"); });
    }
    let coin = null;
    if (t >= 11) {
      const a = xmAnchor("son", b);
      const h = at(t, [11, [b.x + 2, a.top + 9]], [12.6, [b.x + 3, a.top + 9]], [14, [b.x + 7, a.top + 5]]);
      b.r = h;
      coin = [h[0], h[1] - 3];
      // finger and thumb on its two sides, the coin clear between them
      thing(s, "face", (g, P) => { P(h[0] - 1, h[1] - 1, "S"); P(h[0] + 2, h[1] - 1, "S"); xmCoin(g, coin[0] + 1, coin[1]); }); // finger and thumb under it
      if (Math.floor(t * 2) % 2 === 0) thing(s, "face", (g, P) => { const [x, y] = [coin[0] + 1, coin[1]]; for (const [a0, b0] of [[-2, -2], [3, -2], [0, -3]]) P(x + a0, y + b0, "W"); P(x, y - 2, "a"); }, { ring: false }); // its glint
    }
    const px = m === "mid" ? 54 : Math.round((xs[2] + xs[3]) / 2);
    thing(s, "top", (g) => { xmDish(g, px, XM_TOP + 5, 9); xmPudding(g, px, XM_TOP + 1, 0, t, true); });
    s.says = { slices: who.length, coin: coin ? coin.join() : "", heart: t > 16 ? 1 : 0, cheek: between(t, 7, 11) ? 1 : 0 };
    return s;
  },
  crowns(t, m) {
    const s = xmStage(m), L = XM_PLACE[m], x = L.chair, breathe = Math.floor(t / 1.5) % 2;
    s.fire = true;
    s.armchair = x;
    s.people.father = xmPerson(x, { dip: 9 + breathe, legs: "none", eyes: "s", mouth: "o", lean: 2, crown: "tiny" });
    s.people.father.l = [x - 9, 50]; s.people.father.r = [x + 8, 50];
    thing(s, "top", (g, P, H) => { for (const d of [-4, 2]) { for (let y = 52; y <= XM_FLOOR; y++) H(x + d, x + d + 2, y, "L"); H(x + d - 1, x + d + 3, XM_FLOOR, "K"); } H(x - 5, x + 4, 51, "L"); H(x - 5, x + 4, 52, "L"); });
    s.catTop = [x - 8, 30];
    s.says = { asleep: 1, cat: "pink" };
    return s;
  },
};

// ---- out of doors: the game and the walk, on a stretch W art px wide
const XM_COATS = { grandmother: "j", mother: "2", father: "t", daughter: "8", son: "O" };
const xmOutStage = (W) => ({ mode: "out", W, people: {}, things: [], says: {} });
const xmOut = (who, x, wx, o = {}) => xmPerson(x, {
  coat: wx.hot || (o.shirt && !wx.rain && !wx.chilly) ? null : XM_COATS[who] || null, hood: wx.rain && !wx.hot, wind: wx.wind || wx.storm, crown: "on", hot: wx.hot, ...o,
});
// The crown held on against a storm.
const xmHold = (p, who, wx, both) => {
  if (!wx.storm) return;
  const a = xmAnchor(who, p), y = a.top - (p.hood ? 2 : 0);
  p.l = [a.hx - 8, y]; if (both) p.r = [a.hx + 6, y];
};
// Out of doors on a row of cards (wider than one card's 200 art px): how far the
// game and the walk have to go along it, and how long that takes.
const XM_PACE = 30; // art px a second
const xmRun = (W) => Math.max(0, W - 200);
const xmWalkTime = (W, meet) => (meet ? Math.max(9, (meet - 18) / XM_PACE, (W - 24 - meet - 14) / XM_PACE) : 9);
const xmSeconds = (scene, W, meet) => XM_SECONDS[scene] + (scene === "football" ? Math.round(xmRun(W) / XM_PACE) : scene === "walk" ? Math.round(xmWalkTime(W, meet) - 9) : 0);
function xmFootballScene(time, W, wx) {
  const s = xmOutStage(W), gx = W - 25, kickX = gx - 38, off = xmRun(W), d = off / XM_PACE;
  const t = time - d; // the clock of the game before the goal; before it the boy brings the ball along
  const dad = off
    ? xmOut("father", at(time, [0, W - 8], [4, gx]), wx, { shirt: true, face: -1, legs: time < 4 ? xmStep(time) : "apart", crown: "tiny" })
    : xmOut("father", at(t, [0, 6], [6, gx]), wx, { shirt: true, face: t < 6 ? 1 : -1, legs: t < 6 ? xmStep(t) : "apart", crown: "tiny" });
  if (time < 6) dad.fade = Math.min(1, time / 0.7);
  if (between(t, 8, 20)) { dad.lean = -1; dad.dip = 2; }
  const bringing = off && t < 2;
  const boy = xmOut("son", bringing ? at(time, [0.6, 8], [d + 2, off + 6]) : at(t, [2, off + 6], [7, kickX - 16], [8, kickX - 16], [9.2, kickX + 4], [10, kickX + 5], [11.4, kickX - 13], [12.6, kickX - 7]), wx, { shirt: true });
  boy.fade = Math.max(0, Math.min(1, (time - (off ? 0.3 : 1.5)) / 0.7));
  boy.face = between(t, 10, 11.4) ? -1 : 1;
  if (bringing || between(t, 2, 7) || between(t, 8, 9) || between(t, 10, 12.6)) boy.legs = xmStep(time);
  if (between(t, 9, 9.8) || between(t, 12.6, 13.6)) { boy.legs = "kick"; boy.lean = -2; }
  if (t > 23.5) { boy.l = [boy.x - 8, 42]; boy.r = [boy.x + 7, 42]; boy.mouth = "laugh"; }
  const slide = wx.rain ? 9 : 0;
  const ball = bringing ? at(time, [0.6, 17], [d + 2, off + 15]) : t < 13 ? at(t, [2, off + 15], [7, kickX - 8], [10.5, kickX]) : at(t, [13, kickX], [20, gx], [22.5, gx + (wx.snow ? 17 : 14)]);
  const r = wx.snow && t > 13 ? at(t, [13, 3], [20, 4], [22.5, 5]) : 3;
  if (wx.storm) { xmHold(boy, "son", wx); if (t < 20) xmHold(dad, "father", wx); }
  s.people.son = boy;
  // the goal: two coats on the grass
  for (const [x, ch] of [[gx - 14, "2"], [gx + 18, "D"]]) thing(s, "back", (g, P, H) => { [3, 5, 6, 6].forEach((w, i) => H(x - w, x + w - 1, XM_FLOOR - 3 + i, ch)); H(x - 2, x + 1, XM_FLOOR - 4, ch); H(x - 1, x, XM_FLOOR - 2, "n"); if (wx.snow) { H(x - 3, x + 2, XM_FLOOR - 4, "i"); H(x - 2, x + 1, XM_FLOOR - 5, "W"); H(x - 5, x + 4, XM_FLOOR - 3, "W"); } });
  if (t < 20.6) s.people.father = dad;
  else s.dive = { x: at(t, [20.6, gx - 4], [21.6, gx - 6 + slide]), p: { ...dad, legs: "st", lean: 0, dip: 0, mouth: "o", face: 0, l: null, r: null, fade: 1 } };
  if (boy.fade > 0) thing(s, "low", (g, P, H) => { xmFootball(g, ball, XM_FLOOR - r, r, between(t, 13, 22.5) || t < 10 ? Math.floor(time * 5) : 0); if (wx.rain && between(t, 13, 22.5)) for (const [dx, dy] of [[-6, 0], [-9, -3], [-5, -5]]) { H(ball + dx, ball + dx + 1, XM_FLOOR - 2 + dy, "1"); H(ball + dx, ball + dx + 1, XM_FLOOR - 1 + dy, "1"); } if (wx.snow) H(ball - 2, ball + 2, XM_FLOOR - r * 2, "W"); }, { a: boy.fade });
  s.says = { ball, between: Math.abs(ball - gx) < 5 ? 1 : 0, dive: t >= 20.6 ? 1 : 0, coats: 2, slide };
  return s;
}
const XM_WALK = ["grandmother", "father", "mother", "daughter", "son"];
function xmWalkScene(t, W, wx, meet) {
  const s = xmOutStage(W), family = W < 150 ? ["grandmother", "father", "son"] : XM_WALK, gap = 16;
  const front = meet ? meet - 14 : Math.round(W * (W < 150 ? 0.53 : 0.6)), T = xmWalkTime(W, meet), k = Math.min(1, t / T);
  const nodAt = t - T - 1, nod = between(nodAt, 0, 4) && Math.floor(nodAt * 1.6) % 2 === 0, going = t < T;
  family.forEach((w, i) => {
    const x = Math.round(front - i * gap - (1 - k) * (front - 4));
    const p = xmOut(w, x, wx, { face: 1, legs: going ? xmStep(t + i * 0.2) : "st", crown: w === "father" ? "tiny" : "on" });
    p.fade = Math.min(1, Math.max(0, (x - 2) / 8));
    if (nod) { p.dip = 3; p.lean = 3; p.eyes = "s"; }
    xmHold(p, w, wx, w === "grandmother");
    s.people[w] = p;
  });
  const sx = meet ? Math.round(meet + 14 + (1 - k) * (W - 24 - meet - 14)) : Math.round(front + 26 + (1 - k) * (W - front - 30));
  const st = xmOut("stranger", sx, wx, { face: -1, legs: going ? xmStep(t) : "st", coat: wx.hot ? null : "2" });
  st.fade = Math.min(1, t / 0.8);
  if (nod) { st.dip = 3; st.lean = -3; st.eyes = "s"; }
  xmHold(st, "stranger", wx);
  if (wx.fog) st.fog = Math.min(1, Math.max(0.15, (t - 4) / 5));
  st.r = [sx + 8, 50];
  s.people.stranger = st;
  const dx = sx + 17;
  thing(s, "low", (g, P, H) => {
    line(g, st.r[0] + 1, st.r[1], dx - 2, XM_FLOOR - 5, "E");
    xmPlace(g, XM_DOG, dx - 5, XM_FLOOR - 8 + (nod ? 1 : 0));
    if (going && Math.floor(t * 5) % 2) { H(dx - 1, dx, XM_FLOOR, "a"); H(dx + 3, dx + 4, XM_FLOOR, "a"); }
    const hy = XM_FLOOR - 9 + (nod ? 2 : 0); H(dx - 5, dx - 1, hy, "I"); P(dx - 5, hy - 1, "I"); P(dx - 3, hy - 1, "I"); P(dx - 1, hy - 1, "I");
    if (wx.wind || wx.storm) { H(dx - 7, dx - 4, XM_FLOOR - 7, "t"); H(dx - 9, dx - 6, XM_FLOOR - 8, "t"); } // an ear blown out to the left
  }, { a: (wx.fog ? Math.min(1, Math.max(0.15, (t - 4) / 5)) : Math.min(1, t / 0.8)) });
  s.says = { family: family.length, stranger: 1, nod: nod ? 1 : 0, coats: Object.values(s.people).filter((p) => p.coat).length, hoods: Object.values(s.people).filter((p) => p.hood).length };
  return s;
}
// Along the bottom of the screen, where no card will do.
function walkFrame(t, who, wx) {
  const s = xmOutStage(XM_W.walk);
  const go = (w, x, o = {}) => (s.people[w] = xmOut(w, x, wx, { face: 1, legs: xmStep(t + x * 0.01), ...o }));
  if (who === "children") {
    const d = go("daughter", 50, { crown: null }), b = go("son", 18, { crown: null });
    d.r = [61, 44]; b.r = [28, 45];
    thing(s, "low", (g) => { xmStocking(g, 62, 44, 14, 6, true); xmStocking(g, 29, 45, 14, 8, false); });
  } else if (who === "gown") {
    const f = xmPerson(34, { face: 1, legs: xmStep(t), hoodUp: wx.rain });
    f.r = [44, 45]; f.l = [28, 43];
    s.people.fc = f;
    // the sack over his shoulder, mostly behind him, its neck in his hand
    thing(s, "back", (g, P, H) => { [2, 4, 6, 7, 7, 7, 7, 6, 5, 3].forEach((w, i) => H(25 - w, 24 + w, 34 + i, "7")); H(25, 29, 43, "t"); });
    thing(s, "low", (g, P, H) => { line(g, 45, 24, 45, XM_FLOOR - 1, "t"); line(g, 46, 24, 46, XM_FLOOR - 1, "l"); H(44, 47, 22, "t"); H(44, 47, 23, "t"); });
  } else if (who === "cracker") {
    const d = go("father", 54, { crown: "tiny", face: -1 }), b = go("son", 18);
    d.l = [42, 49]; b.r = [30, 49];
    thing(s, "low", (g) => xmCracker(g, 36, 49, "E"));
  } else if (who === "pudding") {
    const gm = go("grandmother", 28, { coat: wx.rain ? "j" : null });
    gm.l = [36, 50]; gm.r = [46, 51]; // the pudding held out before her, the way she walks
    thing(s, "held", (g) => { xmDish(g, 43, 50, 9); xmPudding(g, 43, 45, 1, t); });
  } else {
    const b = go("son", 30);
    xmHold(b, "son", wx);
    thing(s, "low", (g) => xmFootball(g, 46 + (Math.floor(t * 2.5) % 2) * 3, XM_FLOOR - 3, 3, Math.floor(t * 5)));
  }
  s.says = { walker: who };
  return s;
}
function frameOf(scene, t, mode = "wide", wx = {}, mem = {}) {
  if (XM_OUT.includes(scene)) return (scene === "football" ? xmFootballScene : xmWalkScene)(t, mem.W || (mode === "mid" ? 110 : 190), wx, mem.meet);
  const s = XM_SCENES[scene](t, mode, wx, mem);
  if (mode === "mid") { // a narrow card holds only what the scene needs
    s.tree = scene === "tree";
    s.fireplace = ["hang", "visit", "stockings", "listen"].includes(scene) || (scene === "tree" && !!s.stock);
    s.door = ["pies", "hang", "listen", "visit", "pudding"].includes(scene);
    s.table = ["pies", "crackers", "joke", "pudding", "coin"].includes(scene);
  }
  for (const p of Object.values(s.people)) if (p.hot == null) p.hot = wx.hot;
  if (wx.hot) s.fire = false;
  return s;
}

// ---- painting. Everything is laid out on a XM_H high stage; dy crops the top
// off for the lower strips.
const XM_SKY = { night: "#1c2744", dawn: "#e9ab8c", morning: "#a5d4f6", afternoon: "#bfe0f6", dusk: "#8a6c9e" };
function xmPut(c, layer, o = {}) {
  const w = layer[0].length, shade = o.shade || 0, dy = o.dy || 0;
  c.globalAlpha = o.a == null ? 1 : o.a;
  const get = (x, y) => (layer[y] && layer[y][x]) || ".";
  let lo = w, hi = -1; // only the columns that hold something (a stage along a row of cards is wide)
  for (const row of layer) for (let x = 0; x < w; x++) if (row[x] && row[x] !== ".") { if (x < lo) lo = x; if (x > hi) hi = x; }
  for (let y = 0; y < layer.length; y++) for (let x = Math.max(0, lo - 1); x <= Math.min(w - 1, hi + 1); x++) {
    let ch = get(x, y);
    if (ch === "." && o.ring !== false && (get(x - 1, y) !== "." || get(x + 1, y) !== "." || get(x, y - 1) !== "." || get(x, y + 1) !== ".")) ch = "o";
    if (ch === "." || (o.clip != null && x > o.clip)) continue;
    let v = SF.hex2rgb(XM_PAL[ch]);
    if (shade) v = v.map((k, i) => Math.round(k * (1 - shade) + [16, 20, 44][i] * shade));
    c.fillStyle = `rgb(${v.join()})`;
    c.fillRect(x, y - dy, 1, 1);
  }
  c.globalAlpha = 1;
}
function xmWindow(c, L, wx, t) {
  const fill = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const [x0, x1] = L.win, w = x1 - x0, y0 = 14, y1 = 40, k = Math.floor(t * 6);
  const sky = wx.fog ? (wx.phase === "night" ? "#565d6e" : "#c3c8ce") : wx.storm ? "#3c4256" : wx.phase === "night" ? XM_SKY.night : wx.rain ? "#7d8a9c" : wx.snow ? "#7f8fac" : XM_SKY[wx.phase] || XM_SKY.afternoon;
  fill(x0 - 2, y0 - 2, w + 4, y1 - y0 + 4, "#3a2a20"); fill(x0 - 1, y0 - 1, w + 2, y1 - y0 + 2, "#f4ecdc");
  fill(x0, y0, w, y1 - y0, sky);
  if (wx.phase === "night" && !wx.fog && !wx.rain && !wx.snow) for (const [a, b] of [[3, 3], [10, 8], [13, 2], [6, 17]]) fill(x0 + a, y0 + b, 1, 1, "#e8ecff");
  if (wx.rain) for (let i = 0; i < 9; i++) { const y = (i * 7 + k * (wx.storm ? 4 : 2)) % (y1 - y0 - 3); fill(x0 + ((i * 5 + 1) % w), y0 + y, 1, 3, "#dcecff"); }
  if (wx.snow) { for (let i = 0; i < 8; i++) { const y = (i * 5 + Math.floor(t * 3)) % (y1 - y0 - 2); fill(x0 + ((i * 7 + 2) % (w - 2)), y0 + y, 2, 2, "#ffffff"); } fill(x0, y1 - 2, w, 2, "#ffffff"); }
  if (wx.fog) for (const b of [5, 13, 21]) fill(x0, y0 + b, w, 3, "rgba(255,255,255,0.45)");
  if (wx.hot) { fill(x0 - 5, y0 - 1, 4, y1 - y0 + 2, "#f4ecdc"); fill(x0 - 4, y0, 2, y1 - y0, "#a5d4f6"); fill(x1 + 1, y0 - 1, 4, y1 - y0 + 2, "#f4ecdc"); fill(x1 + 2, y0, 2, y1 - y0, "#a5d4f6"); }
  else { fill(x0 + (w >> 1), y0, 1, y1 - y0, "#f4ecdc"); fill(x0, y0 + 12, w, 1, "#f4ecdc"); }
  if (wx.cold) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) for (let i = 0; i < 6; i++) for (let j = 0; j < 6 - i; j++) fill(a ? x1 - 1 - i : x0 + i, b ? y1 - 1 - j : y0 + j, 1, 1, "#eaf6ff");
}
// The fir without a star, from the shared family, 2.75 times its art size.
let XM_FIR = null;
function xmFir() {
  if (XM_FIR) return XM_FIR;
  const t = treeFrames({ topper: "none" }), src = t.frames[6], k = 2.75;
  const w = Math.floor(src[0].length * k), h = Math.floor(src.length * k);
  const rows = Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => src[Math.floor(y / k)][Math.floor(x / k)]));
  const top = rows.findIndex((r) => r.some((ch) => ch !== "."));
  return (XM_FIR = { rows: rows.slice(top), pal: t.pal, w });
}
function xmTree(c, cx, shade, fog) {
  const fir = xmFir(), x0 = cx - (fir.w >> 1), y0 = XM_FLOOR + 1 - fir.rows.length;
  const get = (x, y) => (fir.rows[y] && fir.rows[y][x]) || ".";
  for (let y = -1; y <= fir.rows.length; y++) for (let x = -1; x <= fir.w; x++) {
    const ch = get(x, y), lit = ch !== "." && !"eiabj".includes(ch);
    const col = ch !== "." ? fir.pal[ch] : get(x - 1, y) !== "." || get(x + 1, y) !== "." || get(x, y - 1) !== "." || get(x, y + 1) !== "." ? XM_PAL.o : null;
    if (!col) continue;
    let v = SF.hex2rgb(col);
    if (shade && !lit) v = v.map((k, i) => Math.round(k * (1 - shade) + [16, 20, 44][i] * shade));
    c.fillStyle = `rgb(${v.join()})`;
    c.fillRect(x0 + x, y0 + y, 1, 1);
  }
  if (fog) { c.fillStyle = "rgba(255,240,190,0.45)"; for (const [a, b] of [[-6, 22], [5, 30], [-6, 36], [3, 40], [0, 14]]) { const x = cx + a, y = XM_FLOOR + 1 - fir.rows.length + b; c.fillRect(x - 2, y - 1, 5, 3); c.fillRect(x - 1, y - 2, 3, 5); } }
}
function xmFireplace(g, P, H, V, fire, t) {
  for (let y = 36; y <= XM_FLOOR; y++) for (let x = 14; x <= 47; x++) P(x, y, y % 4 === 0 || (x + (Math.floor(y / 4) % 2) * 3) % 7 === 0 ? "d" : "j");
  for (let y = 46; y <= XM_FLOOR; y++) H(22, 39, y, y === 46 ? "L" : "K");
  H(27, 34, XM_FLOOR - 3, "t"); H(25, 36, XM_FLOOR - 2, "t");
  if (fire) { const k = Math.floor(t * 4); for (let i = 26; i <= 35; i += 2) { const h = [4, 6, 5][(i + k) % 3]; V(i, XM_FLOOR - 3 - h, XM_FLOOR - 4, "O"); V(i + 1, XM_FLOOR - 1 - h, XM_FLOOR - 4, "a"); } }
  H(11, 50, 33, "l"); H(11, 50, 34, "t"); H(13, 48, 35, "b");
}
function xmArmchair(g, P, H, V, x) {
  for (let y = 30; y <= 52; y++) H(x - (y < 32 ? 8 : 10), x + (y < 32 ? 7 : 9), y, "D");
  for (const d of [-13, 10]) for (let y = 46; y <= 58; y++) H(x + d, x + d + 3, y, "f");
  for (let y = 51; y <= 58; y++) H(x - 9, x + 8, y, y < 53 ? "f" : "D");
  for (const d of [-11, 9]) V(x + d, 59, XM_FLOOR, "t");
}
function xmDoor(g, P, H, V, x) {
  for (let y = 23; y <= XM_FLOOR; y++) H(x - 9, x + 9, y, y < 26 ? "l" : "K");
  V(x - 9, 23, XM_FLOOR, "l"); V(x - 8, 26, XM_FLOOR, "b"); V(x + 8, 23, XM_FLOOR, "b"); V(x + 9, 23, XM_FLOOR, "l");
}
function xmTable(g, P, H, V, a, b) { // its top, the edge, the cloth hanging
  H(a, b, XM_TOP, "Z");
  for (let y = XM_TOP + 1; y <= XM_TOP + 5; y++) H(a, b, y, "W");
  H(a, b, XM_TOP + 6, "C");
  for (let y = XM_TOP + 7; y <= XM_FLOOR; y++) { H(a + 1, b - 1, y, "Z"); for (let x = a + 6; x < b - 3; x += 11) P(x, y, "X"); }
  H(a + 1, b - 1, XM_FLOOR - 1, "E");
}
// One person, drawn: → what its arms need, or null when it is not seen.
function xmDraw(c, who, p, o, snowy) {
  const body = grid(o.W, XM_H);
  const a = XM_FIGS[who](body, p.x, p.feet, p);
  if (p.head) for (let y = a.top + 14; y < XM_H; y++) body[y].fill(".");
  if (snowy) for (let x = 0; x < o.W; x++) for (let y = 1; y < XM_H; y++) if (body[y][x] !== ".") { if (y < 46) { body[y][x] = "i"; body[y - 1][x] = "W"; } break; }
  const alpha = (p.fade == null ? 1 : p.fade) * (p.fog == null ? 1 : p.fog);
  if (alpha <= 0) return null;
  const put = { a: alpha, shade: o.shade, clip: p.clip, dy: o.dy };
  xmPut(c, body, put);
  if (p.fog != null && p.crown) { const g = grid(o.W, XM_H); xmCrown(g, a.hx, a.top - (p.hood ? 2 : 0), XM_CROWN[who], p.crown); xmPut(c, g, { dy: o.dy }); }
  return { a, p, put };
}
function xmArms(c, ent, W) {
  const { a, p, put } = ent;
  if (p.head) return;
  const rest = xmRest(a, p);
  for (const [side, key, sh] of [[-1, "l", a.sl], [1, "r", a.sr]]) { if (p.own && p.own.includes(key)) continue; const g = grid(W, XM_H); xmArm(g, sh, p[key] || rest[key], a, { side }); xmPut(c, g, put); }
}
// The whole picture onto the canvas.
function xmPaint(c, s, wx, t) {
  const outdoor = s.mode === "out", L = outdoor ? null : XM_PLACE[s.mode], W = outdoor ? s.W : L.W, dy = XM_H - c.canvas.height;
  const shade = s.dim || 0, o = { W, shade, dy };
  c.clearRect(0, 0, c.canvas.width, c.canvas.height);
  const layer = (draw, oo = {}) => { const g = grid(W, XM_H); draw(g, ...pen(g)); xmPut(c, g, { shade, dy, ...oo }); };
  const things = (z) => { for (const q of s.things) if (q.z === z) layer(q.draw, { shade: z === "face" || z === "held" ? 0 : shade, ...(q.o || {}) }); };
  if (!outdoor) {
    if (L.win) xmWindow(c, L, wx, t);
    if (s.door) layer((g, P, H, V) => xmDoor(g, P, H, V, L.door));
    if (s.tree) xmTree(c, L.tree, shade, wx.fog);
    if (s.fireplace) layer((g, P, H, V) => xmFireplace(g, P, H, V, s.fire, t));
    if (s.stock) for (const [key, len, w] of [["striped", 20, 6], ["large", 34, 8]]) if (s.stock[key] != null) layer((g, P, H) => { xmStocking(g, XM_HOOK[key], 35, len, w, key === "striped", s.stock[key]); H(XM_HOOK[key] - 1, XM_HOOK[key], 34, "K"); });
    if (s.armchair != null) layer((g, P, H, V) => xmArmchair(g, P, H, V, s.armchair));
    if (s.catTop) layer((g) => { const [x, y] = s.catTop; xmCat(g, x, y, "sit"); xmCrown(g, x - 2, y - 8, "U"); });
    for (const x of s.chairs || []) layer((g, P, H, V) => { for (let y = 35; y <= XM_TOP; y++) H(x - 7, x + 6, y, y < 37 ? "b" : "v"); for (const d of [-7, -3, 2, 6]) V(x + d, 37, XM_TOP, "t"); });
  }
  things("back");
  const names = Object.keys(s.people);
  const behind = names.filter((n) => s.people[n].behind).map((n) => xmDraw(c, n, s.people[n], o)).filter(Boolean);
  if (!outdoor && s.table) layer((g, P, H, V) => xmTable(g, P, H, V, L.table[0], L.table[1]));
  if (s.lamp) layer((g, P, H) => { const x = s.lamp.x; H(x - 3, x + 2, XM_TOP + 2, "t"); for (let y = XM_TOP - 5; y <= XM_TOP + 1; y++) H(x - 1, x, y, "t"); for (let k = 0; k < 6; k++) H(x - 2 - (k >> 1), x + 1 + (k >> 1), XM_TOP - 11 + k, s.lamp.on > 0.3 ? "O" : "a"); }, { shade: 0 });
  things("top");
  for (const e of behind) xmArms(c, e, W);
  // whoever stands in front of the table, each with its arms
  things("low");
  for (const n of names) if (!s.people[n].behind) { const e = xmDraw(c, n, s.people[n], o, outdoor && wx.snow); if (e) xmArms(c, e, W); }
  if (s.cat) layer((g) => xmCat(g, s.cat.x, XM_FLOOR, s.cat.pose, s.cat.flip));
  things("front");
  if (s.dive) { // the father, stretched out on the grass: drawn standing, then laid down
    const g = grid(44, 44), a = xmDad(g, 22, 40, s.dive.p);
    for (const [side, sh] of [[-1, a.sl], [1, a.sr]]) xmArm(g, sh, [sh[0] + side * 3, sh[1] - 12], a, { side });
    const lie = grid(W, XM_H);
    for (let y = 0; y < 44; y++) for (let x = 0; x < 44; x++) { if (g[y][x] === ".") continue; const nx = s.dive.x - 20 + (43 - y), ny = XM_FLOOR - 30 + x; if (lie[ny] && nx >= 0 && nx < W) lie[ny][nx] = g[y][x]; }
    xmPut(c, lie, { dy });
  }
  things("held");
  if (s.glow) { const [x, y, f] = s.glow; c.globalCompositeOperation = "source-atop"; for (const r of [20, 13]) { c.fillStyle = `rgba(255,190,90,${(0.14 * f).toFixed(3)})`; for (let d = -r; d <= r; d++) { const w = Math.round(Math.sqrt(r * r - d * d)); c.fillRect(x - w, y - dy + d - 4, w * 2 + 1, 1); } } c.globalCompositeOperation = "source-over"; }
  things("face");
  const puffs = [];
  if (s.steam) for (const [x, y] of s.steam) puffs.push([x - 6 + (Math.floor(t * 2) % 2) * 3, y - 5 - (Math.floor(t * 3) % 4)]);
  if (outdoor && wx.cold && Math.floor(t * 2) % 3 !== 2) for (const n of names) { const p = s.people[n]; if (p.fade === 0) continue; const a = xmAnchor(n, p), d = p.face || 1; puffs.push([a.hx + (d > 0 ? 4 : -11), a.top + 4 - (Math.floor(t * 4) % 2)]); }
  if (s.breath) for (const n of names) { const p = s.people[n], a = xmAnchor(n, p), d = p.face || 1, go = Math.min(3, Math.floor((t - 28.4) * 3)); puffs.push([a.hx + (d > 0 ? 3 + go : -10 - go), a.top + 5]); }
  if (puffs.length) layer((g) => { for (const [x, y] of puffs) xmPlace(g, XM_PUFF, x, y); }, { ring: false, shade: 0 });
}

// ---- the stage on a card, or along the bottom of the screen
const xmModeOf = (w) => (w >= 440 ? "big" : w >= 372 ? "wide" : w >= 200 ? "mid" : "walk");
// Cards side by side with their tops level, as one long way for the game and
// the walk: the longest such row with room above all of it (of two as long,
// the one with a blank spot first, then the lower); null when no two cards
// stand like that.
function xmRowOf(cards) {
  const rows = [], list = cards.slice().sort((a, b) => a.left - b.left);
  for (const c of list) {
    const row = rows.find((r) => { const z = r[r.length - 1]; return Math.abs(z.top - c.top) <= 2 && c.left >= z.left + z.width - 1 && c.left - z.left - z.width <= 40; });
    if (row) row.push(c); else rows.push([c]);
  }
  const span = (r) => r[r.length - 1].left + r[r.length - 1].width - r[0].left;
  const long = rows.filter((r) => r.length > 1), most = Math.max(0, ...long.map(span));
  if (!long.length) return null;
  const firsts = long.filter((r) => span(r) >= most - 8).map((r) => r[0]);
  const first = blankFirst(firsts.sort((a, b) => b.top - a.top), { w: 200, up: 2 * XM_OUT_H })[0], best = long.find((r) => r[0] === first);
  const a = best[0], mid = best[best.length >> 1]; // the walkers meet on a card in the middle of it
  return { el: a.el, left: a.left, width: a.width, top: a.top, span: span(best), meet: Math.round((mid.left + mid.width / 2 - a.left) / 2) };
}
function xmPick(run, outdoor) {
  const h = outdoor ? 2 * XM_OUT_H : 2 * XM_H;
  const all = DECOR.forPass(run.owner), cards = all.filter((c) => c.room >= h + 4 && c.width >= 200);
  if (outdoor) {
    const list = upperCards(cards, 200, 0.95);
    if (!list.length) return null;
    return xmRowOf(all.filter((c) => c.room >= h + 4 && c.width >= 150 && c.top < innerHeight * 0.9)) || list[list.length - 1];
  }
  for (const w of [372, 200]) { const list = blankFirst(upperCards(cards, w, 0.9), { w: Math.min(440, w), up: h }); if (list.length) return list[0]; }
  return null;
}
const xmCanvas = (w, h) => {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  cv.style.cssText = `display:block;width:${2 * w}px;height:${2 * h}px;image-rendering:pixelated`;
  return cv;
};
// What the canvas says it shows, for the tests.
function saysOf(s, scene, mode, wx, t) {
  return {
    xm: "show", mode, scene, t: t.toFixed(1),
    who: Object.keys(s.people).filter((n) => s.people[n].fade !== 0).join(" "),
    crowns: Object.entries(s.people).filter(([, p]) => p.crown).map(([n]) => n).join(" "),
    fire: s.fire ? 1 : 0, stock: s.stock ? Object.entries(s.stock).filter(([, v]) => v != null).map(([k, v]) => `${k}:${v}`).join(" ") : "",
    tree: s.tree ? "bare-top" : "", window: mode === "big" ? (wx.hot ? "open" : "shut") : "",
    wx: Object.keys(wx).filter((k) => wx[k] === true).join(" "),
    ...Object.fromEntries(Object.entries(s.says).map(([k, v]) => [`at${k[0].toUpperCase()}${k.slice(1)}`, v])),
  };
}
// Draw the stage as it is now; R.was fades out over it for a moment.
function xmShow(run) {
  const R = run.xm;
  if (!R.scene || !R.d) return;
  for (const { el } of boxesOf(R.d)) {
    let cv = el.querySelector("canvas");
    if (!cv || cv.width !== R.w || cv.height !== R.h) { el.textContent = ""; cv = xmCanvas(R.w, R.h); cv.style.marginLeft = R.row ? "-4px" : "0"; el.appendChild(cv); }
    const c = cv.getContext("2d"), s = frameOf(R.scene, R.t, R.mode, R.wx, R.mem);
    const k = R.was ? Math.min(1, R.t / 0.8) : 1;
    if (k < 1) { // a cross-fade: what both pictures share stays solid
      const next = xmCanvas(R.w, R.h);
      xmPaint(next.getContext("2d"), s, R.wx, R.t);
      c.clearRect(0, 0, cv.width, cv.height);
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 1 - k; c.drawImage(R.was, 0, 0);
      c.globalAlpha = k; c.drawImage(next, 0, 0);
      c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
    } else xmPaint(c, s, R.wx, R.t);
    Object.assign(cv.dataset, saysOf(s, R.scene, R.mode, R.wx, R.t));
    R.last = cv;
  }
}
function xmDecor(run, card) {
  const R = run.xm;
  R.d = run.decorate({
    id: R.outdoor ? "xm-park" : "xm-room", zone: "centre-top", at: 0.5, h: 2 * R.h, sink: 2, data: { el: card.el },
    // along a row of cards: the box stands on the first and the picture reaches over the others
    ...(card.span ? { w: Math.round(card.width) - 8, inset: 4, slide: false, reach: { l: 4, r: Math.max(0, 2 * R.w - Math.round(card.width) + 4) } } : { w: 2 * R.w, inset: 0 }),
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { box.el.textContent = ""; xmShow(run); },
    grow: (box) => fadeIn(box, 700),
  });
}
// No card: a small group goes along the bottom of the screen.
async function xmBottom(run, ctx, wx) {
  const who = walkerOf(ctx), el = document.createElement("div"), cv = xmCanvas(XM_W.walk, XM_OUT_H), w = 2 * XM_W.walk;
  el.dataset.sfActor = "christmas-walk";
  el.dataset.sfFixed = "1";
  el.style.cssText = `position:fixed;left:0;bottom:0;width:${w}px;height:${2 * XM_OUT_H}px;pointer-events:none;transform:translate(${-w}px,0px)`;
  el.appendChild(cv);
  run.stage.appendChild(el);
  const ms = Math.round(Math.min(18000, ((innerWidth + w) / 45) * 1000));
  let done = false;
  run.move(el, [{ transform: `translate(${-w}px, 0px)` }, { transform: `translate(${innerWidth}px, 0px)` }], ms, "linear").then(() => { done = true; }, () => { done = true; });
  for (let t = 0; !done; t += 0.125) {
    const s = walkFrame(t, who, wx);
    xmPaint(cv.getContext("2d"), s, wx, t);
    Object.assign(cv.dataset, saysOf(s, "walk", "walk", wx, t));
    if (!(await run.sleep(125))) return;
  }
  el.remove();
}

// ---- one sequence
async function christmas(run, ctx) {
  if (!(await run.settle(1500))) return;
  const R = run.xm || (run.xm = { d: null, el: null, was: null, last: null });
  const wx = xmWeather(ctx);
  const D = diaryOf(run, "christmas"), key = `n${ctx.dayIndex}-${ctx.phase}-${ctx.rising}`, k = D.st[key] || 0;
  const scene = planOf(ctx, k, D.st), outdoor = XM_OUT.includes(scene);
  const card = xmPick(run, outdoor);
  if (!card) { if (R.d && !R.d.dead) DECOR.retire(R.d); R.d = null; await xmBottom(run, ctx, wx); await run.sleep(800); return; }
  diaryMark(D, key, k + 1);
  if (scene === "hang") diaryMark(D, "hung");
  const mode = outdoor ? (card.span || card.width >= 300 ? "wide" : "mid") : xmModeOf(card.width);
  const w = outdoor ? (card.span ? Math.floor(card.span / 2) : Math.min(200, Math.floor(card.width / 2))) : XM_W[mode], h = outdoor ? XM_OUT_H : XM_H;
  const same = !!(R.d && !R.d.dead && R.el === card.el && R.w === w && R.h === h);
  let was = null;
  if (same && R.last) { was = xmCanvas(w, h); was.getContext("2d").drawImage(R.last, 0, 0); }
  if (!same) { if (R.d && !R.d.dead) DECOR.retire(R.d); R.d = null; R.last = null; }
  const mem = { W: w, meet: card.span ? card.meet : 0, fire: ctx.dayIndex > 0 && !(ctx.dayIndex === 1 && ctx.phase === "night" && ctx.rising), stock: ctx.dayIndex === 1 && (ctx.phase === "dawn" || ctx.phase === "morning") ? { striped: 0, large: 0 } : null };
  Object.assign(R, { scene, mode, outdoor, w, h, t: 0, wx, was, mem, el: card.el, row: !!card.span });
  if (!R.d) xmDecor(run, card);
  if (!R.d || R.d.dead) return;
  const seconds = xmSeconds(scene, w, mem.meet);
  for (let t = 0; t < seconds; t += 0.125) {
    R.t = t;
    xmShow(run);
    if (!(await run.sleep(125))) return;
  }
}

defineSeason({
  id: "christmas-gb",
  name: "Christmas (United Kingdom)",
  since: "0.3.4",
  version: 3,
  cultures: ["uk"],
  date: DATE.fixed(12, 24, 12, 26),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: christmas,
  art: XM_ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the room at Christmas", id: "xm-room", min: 1 },
  },
  internals: {
    XM_ART, XM_PAL, XM_W, XM_H, XM_FLOOR, XM_TOP, XM_PLACE, XM_SECONDS, xmSeconds, xmRowOf, sceneOf, planOf, walkerOf, frameOf, walkFrame, xmWeather, xmModeOf, saysOf,
    xmGran, xmMum, xmDad, xmGirl, xmBoy, xmFather, xmCat,
  },
});
