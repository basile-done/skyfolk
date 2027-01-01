// trifonul-viilor-ro: Trifonul viilor, 1 February (a vine grower cuts four canes from a bare vine, pours wine at its foot and twists a wreath for his fur cap)
//
// The careful version of the research: the cut, the wine poured and the
// wreath; no fire. No priest, no blessing acted, no saint's image, nobody
// drinks: the flat wooden flask only ever pours at the vine's foot. The stake
// is a plain pole, never with a bar. The wreath is thick and rounded and sits
// on a fur cap. planOf(ctx, turn) picks the scene by the part of the day; the
// date's record remembers that the vine was cut. With no card of 170 px the
// man walks along the bottom of the screen.

// ---- art
const TV_PAL = {
  ...PAL,
  H: "#33415c", h: "#222d42", T: "#55483c", F: "#5a3b22", f: "#8a6440", c: "#b0573a", C: "#7d3626", x: "#f7e7b0",
  B: "#4a3226", D: "#332118", S: "#c2a57c", W: "#c08a4c", V: "#7a5026", e: "#3d2430", E: "#644450", u: "#a67aa2", U: "#c8aac6", j: "#9c6040", J: "#5c3526", i: "#7f93b0", R: "#7c1f45", G: "#6b2a5e", Q: "#cdd3db", m: "#a8695a",
  p: "#eef4fa", q: "#aebfd4",
};
const PEOPLE = {
  grower: { H: "#33415c", h: "#222d42", T: "#55483c", F: "#33241a", f: "#6a4a30", cap: "fur" },
  neighbour: { H: "#66753a", h: "#47532a", T: "#3f3a42", F: "#2f3b4a", f: "#52637a", cap: "wool" },
  boy: { H: "#3d7a72", h: "#2a5952", T: "#3e4a5c", F: "#6f7785", f: "#99a2b0", cap: "wool" },
};
const palOf = (who) => { const { cap, ...c } = PEOPLE[who]; return { ...TV_PAL, ...c }; };
const GW = 32, GH = 30; // a figure's grid, facing right; the feet on row 29, the body about column 16

// Where the parts of a pose lie. o: lean (px forward), drop (rows lower).
function metrics(o) {
  const lean = o.lean || 0, drop = o.drop || 0, kid = !!o.kid, nodded = o.nod || 0;
  return { lean, drop, kid, neck: (kid ? 15 : 12) + drop, hip: kid ? 23 : 21, hx: 16 + lean, headTop: (kid ? 8 : 5) + drop + nodded };
}
const strip = (G, pts, ch) => { for (let i = 1; i < pts.length; i++) { line(G, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], ch); line(G, pts[i - 1][0] + 1, pts[i - 1][1], pts[i][0] + 1, pts[i][1], ch); } };
const disc = (P, cx, cy, r, c) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + 1) P(cx + x, cy + y, c); };
// The flat round wooden flask; neck 0 up, 1 tipped down and ahead.
function flask(P, cx, cy, tip) {
  disc(P, cx, cy, 3, "V");
  disc(P, cx, cy, 2, "W");
  P(cx - 1, cy - 1, "V"); P(cx + 1, cy + 1, "V");
  if (tip) { P(cx + 3, cy + 1, "V"); P(cx + 4, cy + 2, "V"); P(cx + 4, cy + 1, "W"); }
  else { P(cx, cy - 4, "V"); P(cx + 1, cy - 4, "V"); P(cx, cy - 5, "V"); }
}
// Cut canes hanging from a hand: red-brown shoots, apart from one another,
// the fourth one short; blown: their ends carried forward by a gale.
function bundle(G, x, y, n, blown) {
  for (let i = 0; i < n; i++) { // together in the hand, fanning out below it
    const ch = i % 2 ? "C" : "c", x0 = x - 1 + (i > 1 ? 1 : 0), x1 = x + [-2, 0, 2, 4][i] + (blown ? 3 : 0);
    line(G, x0, y - 2, x0, y + 1, ch);
    line(G, x0, y + 1, x1, y + (i === 3 ? 4 : 8), ch);
  }
}
// The ring held in the hands, a real hole in it; turn 1 a bow, 4 closed.
const HELD = [
  "..jJjjJjj..",
  "jJ.......Jj",
  "Jj.......jJ",
  "..JjjJjjJ..",
];
function heldRing(P, cx, cy, turn = 4) {
  HELD.forEach((row, dy) => [...row].forEach((ch, i) => {
    if (ch === "." || (turn === 1 && dy > 0) || (turn === 2 && dy > 2) || (turn === 3 && dy === 3 && i > 5)) return;
    P(cx - 5 + i, cy - 2 + dy, ch);
  }));
  if (turn < 4) { P(cx + 6, cy + 1, "c"); P(cx + 6, cy + 2, "c"); }
  else { P(cx - 6, cy - 1, "J"); P(cx - 6, cy - 2, "j"); P(cx + 6, cy, "j"); }
}
// The canes as they are twisted: turn 0 still loose.
function twisting(P, G, cx, cy, turn, blown) {
  if (turn <= 0) bundle(G, cx, cy - 1, 3, blown);
  else heldRing(P, cx, cy, turn);
}
// The wreath on a cap: a ring of shoots twisted like a rope, three pixels
// thick, no wider than the cap and a pixel each side, hanging lower in the
// middle; the cap is seen above it. top:
// its first row; tilt: 2 lopsided, 1 half set right.
function wreathAt(P, cx, top, tilt) {
  const dy = (x) => (x > -4 && x < 3 ? 1 : 0) + (tilt && x >= 2 ? 1 : tilt === 2 && x <= -3 ? -1 : 0);
  const put = (x, y, ch) => P(cx + x, top - 1 + y + dy(x), ch);
  for (let y = 0; y < 3; y++) for (let x = -5; x <= 3; x++) if (y < 2 || (x > -5 && x < 3)) put(x, y, (x + 5 + 2 * y) % 5 < 3 ? "j" : "J");
  // loose ends, low before the cap and one hanging behind: none at a corner,
  // where it would be a horn or an ear
  put(-2, -1, "j"); put(1, -1, "J"); put(-4, 3, "J");
}
// One figure. o: who; kid; legs 0..3 (walk) or "tuck", "boot"; lean, drop;
// near, far: a hand [x, y] (elbow ne, fe); head "side" | "up"; smile;
// hang (the flask at the side); flask [x, y, tipped]; stopper [x, y];
// shears ("open" | "shut", at the near hand); canes [n, x, y, dir];
// twist [turn, x, y]; ring [x, y] (the wreath held); cane (the boy's short one).
function figure(o, style = "coat") {
  const g = grid(GW, GH), [P, H, V] = pen(g), G = g;
  const { lean, kid, neck, hip, hx, headTop } = metrics(o);
  const who = PEOPLE[o.who || "grower"], shirt = style === "shirt", snowed = style === "snow", blown = style === "gale" || style === "galehood";
  const coat = style === "gale" ? "collar" : style === "galehood" ? "hood" : style;
  const J = shirt ? "w" : "H", Js = shirt ? "g" : "h";
  const arm = (to, elbow, c) => {
    const s = [15 + lean, neck + 2];
    strip(G, [s, elbow || [Math.round((s[0] + to[0]) / 2), Math.round((s[1] + to[1]) / 2) + 1], [to[0], to[1]]], c);
  };
  const hand = ([x, y]) => { H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s"); };
  const far = o.far || [18, hip - 1], near = o.near || [13, hip - 1];
  arm(far, o.fe || (o.far ? null : [19 + lean, neck + 5]), Js);
  // legs and boots
  const feet = o.legs === "tuck" ? [13, 17] : [[14, 17], [12, 19], [15, 16], [13, 18]][typeof o.legs === "number" ? o.legs : 0];
  const boot = kid ? 27 : 27, lift = o.legs === "tuck" ? 3 : 0;
  feet.forEach((fx, i) => {
    const bx = o.legs === "boot" && i === 1 ? fx + 4 : fx, up = o.legs === "boot" && i === 1 ? 1 : lift;
    for (let y = hip; y < boot - up; y++) { const k = (y - hip) / Math.max(1, boot - hip - 1), x = Math.round(15 + (bx - 15) * k); H(x, x + (kid ? 1 : 2), y, i ? "T" : "B"); }
    H(bx, bx + 2, boot - up, "k"); H(bx, bx + 3, boot + 1 - up, "k"); H(bx, bx + 3, boot + 2 - up, "k");
  });
  // the coat, leaning from the hips
  const half = kid ? 2 : 3;
  for (let y = neck; y <= hip + (shirt ? -1 : 1); y++) {
    const t = Math.max(0, Math.min(1, (hip - y) / Math.max(1, hip - neck))), x = Math.round(16 + lean * t);
    H(x - half, x + half, y, J); P(x - half, y, Js); P(x - half + 1, y, Js);
    if (shirt) P(x, y, "T");
    if (blown && y >= hip - 3) H(x + half + 1, x + half + 1 + Math.max(0, y - hip + 2), y, J); // the coat flies ahead
  }
  if (shirt) H(16 - half, 16 + half, hip - 1, "B");
  // the head: a flat face edge, one eye, a small muted mouth
  const up = o.head === "up" ? 1 : 0, fw = kid ? 5 : 6, x0 = hx - (kid ? 2 : 3);
  for (let y = headTop; y < neck; y++) H(x0, x0 + fw, y, "s");
  V(x0, headTop, neck - 2, "a"); V(x0 + 1, headTop, headTop + 2, "a");
  P(x0 + fw - 1, headTop + 3 - up, "k");
  P(x0 + fw - 1, neck - 2 - up, "m");
  if (o.smile) P(x0 + fw - 2, neck - 2 - up, "m");
  if (coat === "hood") { // the coat's own hood: a peak, the face open, joined to the shoulders
    H(x0, x0 + fw - 1, headTop - 2, "H"); H(x0 - 1, x0 + fw + 1, headTop - 1, "H"); H(x0 - 1, x0 + fw, headTop, "H"); H(x0 + 2, x0 + fw + 1, headTop, "h");
    V(x0 - 1, headTop, neck, "H"); V(x0, headTop, neck, "H"); V(x0 + 1, headTop + 1, neck - 1, "h"); H(x0 - 1, x0 + 2, neck, "H");
  } else {
    const top = headTop - 4;
    if (who.cap === "fur") {
      H(x0, x0 + fw - 1, top, "F"); for (let y = 1; y < 5; y++) H(x0 - 1, x0 + fw, top + y, "F");
      for (let x = x0; x < x0 + fw; x += 2) { P(x + 1, top + 1, "f"); P(x, top + 4, "f"); }
    } else {
      H(x0 + 1, x0 + fw - 2, top, "F"); H(x0, x0 + fw - 1, top + 1, "F"); H(x0, x0 + fw, top + 2, "F"); H(x0, x0 + fw, top + 3, "F"); H(x0 - 1, x0 + fw, top + 4, "f");
    }
    if (coat === "collar") { V(x0 - 1, headTop + 2, neck + 1, J); V(x0, headTop + 3, neck + 1, J); V(x0 + 1, neck - 2, neck + 1, J); H(x0 + 2, x0 + fw - 1, neck, Js); }
    else H(x0 + 1, x0 + fw - 1, neck, shirt ? "g" : Js);
  }
  // snow on the back shoulder, part of the coat, so that it bends with him
  if (snowed) { const x = 16 + lean - half; H(x, x + 2, neck, "p"); P(x, neck + 1, "p"); P(x + 1, neck + 1, "q"); }
  // what is held, then the near arm and the hands
  if (o.hang) { strip(G, [[17, neck], [11, hip - 2]], "B"); flask(P, 10, hip + 1, 0); }
  if (o.canes) bundle(G, o.canes[1], o.canes[2], o.canes[0], blown);
  if (o.twist) twisting(P, G, o.twist[1], o.twist[2], o.twist[0], blown);
  if (o.ring) (o.ring[2] ? wreathAt : heldRing)(P, o.ring[0], o.ring[1]);
  if (o.flask) flask(P, o.flask[0], o.flask[1], o.flask[2]);
  if (o.cane) { const [x, y] = o.cane; line(G, x, y - 3, x - 1, y, "c"); line(G, x - 1, y, x, y + 3, "C"); P(x + 1, y - 2, "c"); }
  arm(near, o.ne || (o.near ? null : [13 + lean, neck + 5]), J);
  if (o.stopper) { P(o.stopper[0], o.stopper[1], "a"); P(o.stopper[0] + 1, o.stopper[1], "a"); P(o.stopper[0], o.stopper[1] + 1, "a"); }
  if (o.shears) {
    const [x, y] = [near[0] + 2, near[1]];
    P(x, y, "R"); P(x, y + 2, "R");
    if (o.shears === "open") { P(x + 1, y, "Q"); P(x + 2, y - 1, "Q"); P(x + 1, y + 2, "Q"); P(x + 2, y + 3, "Q"); } else { H(x + 1, x + 3, y + 1, "Q"); P(x + 1, y, "Q"); }
  }
  if (!o.hide) { hand(far); hand(near); }
  if (o.point) { P(near[0] + 2, near[1], "s"); P(near[0] + 3, near[1], "s"); }
  return out(g);
}

// ---- the poses of a grown man, by name
const walkOf = (more) => [0, 1, 2, 3].map((k) => ({ legs: k, ...more(k) }));
const HOLD = { near: [20, 18], far: [25, 17] };
const CUT = (n, open) => ({ near: [23, 17], ne: [19, 19], far: [24, 20], canes: n ? [n, 24, 20] : null, shears: open ? "open" : "shut", lean: 1, hang: 1 });
const POSE = [
  ...walkOf(() => ({ hang: 1 })), { legs: "tuck", hang: 1 }, { legs: 1, hang: 1 }, { hang: 1 },
  { near: [14, 21], ne: [11, 17], hang: 1 }, // 7: a hand in the pocket
  ...[0, 1, 2, 3, 4].flatMap((n) => [CUT(n, true), CUT(n, false)]), // 8..17
  { near: [29, 19], ne: [22, 19], far: [27, 20], canes: [4, 27, 19], hang: 1 }, // 18: the canes given, or taken
  { ...HOLD, flask: [23, 20, 0] }, // 19: the flask in his hand
  { near: [20, 18], far: [24, 13], fe: [24, 17], flask: [23, 20, 0], stopper: [25, 12] }, // 20: the stopper out
  { lean: 5, drop: 4, near: [21, 21], ne: [19, 22], far: [27, 16], flask: [23, 22, 0], stopper: [28, 15] }, // 21: bent
  { lean: 5, drop: 4, near: [21, 20], ne: [18, 22], far: [20, 18], flask: [24, 22, 1], stopper: [20, 17] }, // 22: pouring
  { lean: 3, drop: 2, near: [29, 17], ne: [23, 19], hang: 1 }, // 23: a pat, up
  { lean: 3, drop: 2, near: [29, 19], ne: [23, 21], hang: 1 }, // 24: a pat, down
  { lean: 4, drop: 2, near: [25, 21], ne: [21, 21], point: 1, hang: 1 }, // 25: a fingertip at a cut end
  ...[0, 1, 2, 3, 4].map((t) => ({ near: t % 2 ? [19, 17] : [19, 20], ne: [13, 20], far: t % 2 ? [24, 20] : [24, 17], twist: [t, 22, 19], hang: 1 })), // 26..30: twisting
  { near: [20, 16], ne: [14, 20], far: [26, 16], ring: [23, 16], hang: 1 }, // 31: the wreath held up
  { near: [9, 4], ne: [8, 12], far: [22, 3], fe: [24, 12], ring: [16, 1, "cap"], hang: 1 }, // 32: over his cap
  { near: [26, 4], ne: [22, 13], hang: 1 }, // 33: straightening a neighbour's wreath
  { near: [23, 17], ne: [19, 19], hang: 1 }, // 34: a handshake, up
  { near: [23, 19], ne: [19, 20], hang: 1 }, // 35: a handshake, down
  { near: [9, 3], ne: [8, 11], hang: 1 }, // 36: holding the wreath on in the wind
  { near: [21, 10], ne: [19, 16], far: [22, 9], fe: [22, 16], hang: 1 }, // 37: blowing on his fingers
  ...walkOf((k) => ({ near: [20, 18], far: [25, 18], twist: [0, 22, 19], hang: 1 })), // 38..41: walking with the canes
  ...walkOf((k) => ({ near: [20, k % 2 ? 17 : 19], far: [25, k % 2 ? 19 : 17], twist: [2, 22, 19], hang: 1 })), // 42..45: twisting as he goes
  { nod: 1, hang: 1 }, // 46: a nod, the head alone
  { near: [14, 21], ne: [11, 17], shears: "shut", far: [24, 20], canes: [4, 24, 20], hang: 1 }, // 47: the shears into the pocket, the canes kept
  { near: [14, 21], ne: [11, 17], far: [24, 20], canes: [4, 24, 20], hang: 1 }, // 48: the shears away
  { far: [20, 17], fe: [20, 21], hang: 1 }, // 49: the canes to or from under the arm
  { near: [10, 20], ne: [10, 16], hang: 1 }, // 50: a hand on the flask at his side
  { nod: 1, near: [9, 3], ne: [8, 11], hang: 1 }, // 51: a nod, holding the wreath on
  { near: [14, 21], ne: [11, 17], shears: "shut", hang: 1 }, // 52: the shears out of the pocket
  { near: [14, 21], ne: [11, 17], shears: "shut", far: [24, 20], canes: [3, 24, 20], hang: 1 }, // 53: the neighbour's three
  { near: [14, 21], ne: [11, 17], far: [24, 20], canes: [3, 24, 20], hang: 1 }, // 54
  { near: [29, 19], ne: [22, 19], far: [27, 20], canes: [3, 27, 19], hang: 1 }, // 55: three canes taken back
];
const F = {
  jump: 4, slip: 5, stand: 6, pocket: 7, cut: 8, give: 18, hold: 19, stopper: 20, bent: 21, pour: 22, pat: 23, pat2: 24, sap: 25,
  twist: 26, raise: 31, over: 32, fix: 33, shake: 34, shake2: 35, holdOn: 36, blow: 37, walkCanes: 38, walkTwist: 42, nod: 46,
  put: 47, putDone: 48, under: 49, reach: 50, holdNod: 51, takeOut: 52, put3: 53, put3Done: 54, back: 55,
};
const cutF = (n, open) => F.cut + n * 2 + (open ? 0 : 1);
// The boy: 0..5 walk, jump, slip; stand; taking or holding the canes; holding
// the short one; looking up and grinning; pushing the cane in; the boot.
const KID_POSE = [
  ...walkOf(() => ({})), { legs: "tuck" }, { legs: 1 }, {},
  { near: [20, 19], ne: [18, 21], far: [19, 21], canes: [4, 20, 19] }, // 7
  { near: [19, 20], cane: [21, 21] }, // 8: the short cane held
  { head: "up", smile: 1, near: [19, 20], cane: [21, 21] }, // 9
  { lean: 4, drop: 3, near: [24, 22], ne: [21, 23], far: [24, 24], fe: [21, 25], cane: [25, 25] }, // 10: pushing it in
  { legs: "boot" }, // 11
  ...walkOf(() => ({ near: [19, 20], cane: [21, 21] })), // 12..15: walking with the cane
].map((p) => ({ ...p, kid: 1, who: "boy" }));
const K = { stand: 6, canes: 7, cane: 8, grin: 9, push: 10, boot: 11, walkCane: 12 };

const manSheet = (who, style) => POSE.map((p) => figure({ ...p, who }, style));
const kidSheet = (style) => KID_POSE.map((p) => figure(p, style));
// Overlays on the outlined grid (one px more each side): the wreath on the
// cap (tilt: lopsided), the canes tucked under the arm.
const over = (poses, draw) => poses.map((p) => { const g = grid(GW + 2, GH + 2), [P] = pen(g); draw((x, y, c) => P(x + 1, y + 1, c), metrics(p), p, g); return out(g).length === GH + 2 ? out(g) : out(g).slice(0, GH + 2); });
const wreathSheet = (tilt) => over(POSE, (P, m, p) => { if (!p.ring) wreathAt(P, m.hx, m.headTop - 2, tilt); });
// Under the arm: three shoots, seen behind his back only, where they come out
// from under the arm, apart and rising a little; outlined as he is.
const TUCK = over(POSE, (P, m) => {
  const n = m.neck, x = m.lean, g = grid(GW, GH), edge = 12 + Math.round(x * 0.6);
  [[n + 4, 6, n + 1], [n + 5, 3, n + 3], [n + 6, 4, n + 7]].forEach(([y0, x1, y1], i) => line(g, edge, y0, x1 + x, y1, i === 1 ? "C" : "c"));
  const at = (c, y) => g[y] && g[y][c] && g[y][c] !== ".";
  for (let y = 0; y < GH; y++) for (let c = 0; c <= edge; c++) {
    if (at(c, y)) P(c, y, g[y][c]);
    else if (at(c, y - 1) && (at(c, y + 1) || at(c, y + 2)) || at(c, y - 2) && at(c, y + 1)) continue; // air between two shoots
    else if (at(c - 1, y) || at(c + 1, y) || at(c, y - 1) || at(c, y + 1)) P(c, y, "k");
  }
});

// ---- the vine: 28 x 20, the foot on row 19 about column 13. The stake is a
// plain pole right of the stock. cut: canes gone (0..4); sway: 0 | 1.
const CANES = [
  [[12, 9], [9, 6], [6, 5], [3, 6], [1, 9]],
  [[12, 9], [10, 4], [7, 2], [4, 3], [3, 5]],
  [[13, 8], [11, 2], [8, 0], [6, 1]],
  [[13, 9], [9, 9], [6, 10], [4, 12]],
];
// The spur left by each cut cane, from the stock to its pale end.
const SPURS = [[[11, 9], [8, 9]], [[12, 8], [10, 5]], [[14, 7], [14, 4]], [[11, 11], [8, 13]]];
function vine(cut, sway, snow) {
  const g = grid(28, 20), [P, H, V] = pen(g);
  V(19, 3, 19, "S"); V(20, 3, 19, "C"); // the stake, a plain pole
  for (const [x, y] of [[12, 19], [12, 18], [13, 17], [13, 16], [12, 15], [12, 14], [13, 13], [13, 12], [12, 11], [12, 10], [13, 9]]) H(x, x + 2, y, "B");
  H(11, 16, 9, "B"); H(12, 15, 8, "B"); P(11, 10, "D"); P(15, 12, "D"); P(12, 14, "D"); P(14, 17, "D"); H(11, 15, 19, "D");
  P(16, 12, "a"); P(17, 11, "a"); P(18, 10, "a"); // the tie
  const path = (pts, ch) => { for (let i = 1; i < pts.length; i++) line(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], ch); };
  // the cane that stays: bent over and tied down to the stake
  path([[15, 8], [17, 4], [21, 2], [24 + sway, 4], [23 + sway, 8], [21, 11]], "C");
  CANES.forEach((pts, i) => {
    if (i < cut) return;
    const s = pts.map(([x, y], j) => [x + (j > 1 ? sway * 2 : 0), y + (sway && j > 2 ? -1 : 0)]);
    path(s, i % 2 ? "C" : "c");
  });
  SPURS.forEach(([from, to], i) => { if (i >= cut) return; path([from, to], "B"); const [x, y] = to; H(x - 1, x, y, "x"); H(x - 1, x, y - 1, "x"); });
  if (snow) { H(12, 14, 7, "p"); P(11, 8, "p"); H(15, 16, 8, "p"); H(12, 14, 8, "q"); H(19, 20, 2, "p"); P(22, 2, "p"); }
  return out(g);
}
const VINE = [], VINE_SNOW = [];
for (let cut = 0; cut <= 4; cut++) for (let s = 0; s < 2; s++) { VINE.push(vine(cut, s, false)); VINE_SNOW.push(vine(cut, s, true)); }
// A coat hung by its collar over a stake, folded, both halves down.
const COAT = ["...kk.....", "..HHHH....", ".hHnHHHH..", "hh.nHHHhh.", "hh.HHHH.hh", "hh.nHHH.hh", "hh.HHHH.hh", "...nHHHH..", "...HHHHH.."];
// The wine at the foot: a small flat patch, damp in the earth (dry or wet),
// a pale plum tint on snow.
const PATCH = [
  ["..EEeeE...", "EEeeeeeeEE"], ["..UUuuU...", "UUuuuuuuUU"],
];
const ONE_CANE = [["........", "..cccc..", ".c....c.", "c......c"], ["........", "..ccc...", ".c...c..", "........"]];
const PLANTED = ["...c.", "..cC.", "..c..", "..cx.", "..c..", "..C..", "..c..", "..c..", ".BcB."];
const DROP = ["n.", "v."];
const PUFF = [".iii.", "iqppi", "ippqi", ".iii."];
const RAIN = ["..k..", ".kuk.", ".kvk.", "kuvuk", "kuuuk", ".kkk."];
const PRINT = ["qq..", "qqq."];
// The hare: 0 sitting, ears up; 1 and 2 loping.
const HARE = [
  ["........a.a.", "........aba.", "........aba.", "........bbb.", ".......bbbkb", ".......bbbbm", "...bbbbbbl..", "..bbbbbbll..", ".nbbbbbbbl..", ".bbbbbbbbl..", "..aabbbaabb."],
  ["............", "............", ".......aa...", "........aab.", ".........bbb", "....bbbbbbkb", "..bbbbbbbbbm", ".nbbbbbbbbl.", ".bbbbbbbll..", "bb.bb....bb.", "a.........aa"],
  ["............", "............", "............", "......aaaa..", ".........bbb", "...bbbbbbbkb", ".nbbbbbbbbbm", ".bbbbbbbbbl.", "...bbbbbbl..", "...abb.abb..", "....aa..aa.."],
];
const flat = (rows) => ({ frames: Array.isArray(rows[0]) ? rows : [rows], pal: TV_PAL, ring: false });
const ring = (rows) => ({ frames: Array.isArray(rows[0]) ? rows : [rows], pal: TV_PAL });
const ART = {};
for (const who of ["grower", "neighbour"]) for (const coat of ["coat", "collar", "shirt", "snow", "gale"]) ART[`${who}-${coat}`] = { frames: manSheet(who, coat), pal: palOf(who) };
for (const coat of ["coat", "hood", "shirt", "snow", "galehood"]) ART[`boy-${coat}`] = { frames: kidSheet(coat), pal: palOf("boy") };
Object.assign(ART, {
  wreath: flat(wreathSheet(0)), halfway: flat(wreathSheet(1)), lopsided: flat(wreathSheet(2)), tuck: flat(TUCK),
  vine: ring(VINE), vineSnow: ring(VINE_SNOW), coat: { frames: [COAT], pal: palOf("grower") },
  patch: flat(PATCH[0]), patchSnow: flat(PATCH[1]),
  cane: ring(ONE_CANE), planted: ring(PLANTED), drop: ring(DROP), puff: flat(PUFF), rain: flat(RAIN), print: flat(PRINT), hare: ring(HARE),
});
const sprites = lazyArt(ART);

// ---- the story
const SCENES = ["rows", "walk-out", "cut-and-pour", "wreaths", "plant"];
// The scenes of a part of the day, taken in turn.
function sceneOf(ctx) {
  if (ctx.phase === "dawn") return ["walk-out"];
  if (ctx.phase === "morning") return ["cut-and-pour"];
  if (ctx.phase === "afternoon") return ["cut-and-pour", "wreaths"];
  if (ctx.phase === "dusk") return ["plant"];
  return ["rows"];
}
// turn: how many sequences this part of the day has had. record: the date's.
function planOf(ctx, record = {}, turn = 0) {
  const list = sceneOf(ctx), scene = list[turn % list.length], small = smallHours(ctx), f = ctx.family;
  const wild = f === "storm" || f === "exceptional", rain = f === "rain", snow = f === "snow";
  const hot = !wild && !rain && !snow && ctx.temperature >= 25;
  const after = ctx.phase === "afternoon" || ctx.phase === "dusk" || (ctx.phase === "night" && !small);
  return {
    scene, neighbour: scene === "cut-and-pour" && ctx.phase === "afternoon", rain, snow, storm: wild, hot,
    fog: f === "fog", wind: wild || windOf(ctx) >= 2, frost: !hot && ctx.band === "freezing", mild: !hot && !wild && ctx.temperature >= 8,
    traces: !small && (after || !!record.cut), planted: ctx.phase === "night" && !small,
    walk: small || ctx.phase === "night" ? "hare" : ctx.phase === "dawn" ? "flask" : "twist",
  };
}
const coatOf = (P) => (P.hot ? "shirt" : P.storm ? "gale" : P.rain ? "collar" : P.snow ? "snow" : "coat");
// Where things stand on a card w px wide: the work vine, the row's other
// vines, where the man and the boy stand, where the cane is planted.
// storm: the whole row mirrored, so that he works with his back to the wind.
function stageOn(w, storm) {
  if (w < 170) return null;
  const wide = w >= 260, work = wide ? Math.max(112, Math.min(w - 40, Math.round(w * 0.5))) : Math.round(w * 0.64);
  const man = work - 36, boy = wide ? man - 32 : null;
  const others = wide ? [work + 54, work + 108, work + 162, work - 132].filter((x) => x >= 26 && x <= w - 68) : [];
  const at = (x) => (x == null || !storm ? x : w - x);
  return { form: wide ? "wide" : "narrow", work: at(work), man: at(man), boy: at(boy), vines: [work, ...others].map(at), plant: at(wide ? w - 24 : work - 40) };
}

// ---- the vineyard on the cards
function drawRow(box) {
  const S = sprites(), o = box.data, st = stageOn(box.card.width, o.storm), turned = o.storm ? "transform:scaleX(-1);" : "", sp = S[o.snow ? "vineSnow" : "vine"];
  if (!st) return void (box.el.innerHTML = "");
  const H = box.h, y = H - sp.h + 2;
  let html = "";
  st.vines.forEach((x, i) => {
    const work = i === 0, cut = work ? o.cut : 0;
    const inked = inkCost(box.card, box.card.left + x - 26, 52, 36) > 0;
    const op = o.fog && !work ? 0.4 : inked ? (work ? (o.second ? 0.75 : 0.85) : 0.5) : 1;
    html += `<div data-vine="${i}" data-cut="${cut}" style="position:absolute;left:${x - 28}px;top:${y}px;width:${sp.w}px;height:${sp.h}px;overflow:hidden;${turned}opacity:${op}">${imgHtml(sp, o.wind ? 0 : -(cut * 2) * sp.w, 0)}</div>`;
  });
  if (o.hot && st.vines[1] != null) html += frameHtml(S.coat, 0, st.vines[1] + 1, y + 6, { attrs: "data-coat" });
  if (o.patch) {
    const p = S[o.snow ? "patchSnow" : "patch"];
    html += frameHtml(p, 0, st.work - (o.storm ? -1 : 1) * (o.wind ? 2 : 8) - p.w / 2, H - p.h + 1, { attrs: "data-patch", style: `transform:scaleX(${o.patch / 3});` });
  }
  if (o.planted) html += frameHtml(S.planted, 0, st.plant - S.planted.w / 2, H - S.planted.h + 2, { attrs: "data-planted" });
  box.el.innerHTML = html;
  if (o.wind) box.el.querySelectorAll("[data-vine] img").forEach((img, i) => { box.run.loop(img, sp.w, 260 + i * 40, 2, +img.parentElement.dataset.cut * 2); });
}
function rowOn(run, key, card, data) {
  const W = run.tv;
  if (W[key] && !W[key].dead && W[key].data.el !== card.el) { W[key].el && W[key].el.remove(); W[key] = null; }
  if (!W[key] || W[key].dead) {
    W[key] = run.decorate({
      id: key, zone: "top", h: 44, inset: 0, sink: 2, slide: false,
      data: { el: card.el, cut: 0, patch: 0, planted: false, ...data },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: (box) => { box.run = run; drawRow(box); }, grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
  } else setRow(W[key], data);
  return W[key];
}
const setRow = (d, o) => { if (d && !d.dead && Object.entries(o).some(([k, v]) => d.data[k] !== v)) { Object.assign(d.data, o); DECOR.redraw(d); } };

// ---- the figures
const HERO = { name: "grower" }; // written out for the self-test's conformance check
const must = async (p) => { const r = await p; if (!r) throw STOP; return r; };
const wait = (X, ms) => must(X.C.wait(ms));
const pose = (X, a, f, d) => { a.f = f; X.C.pose(a, f, d || a.d); };
// What passes between hand and head, or hand and arm, changes in one frame.
const takeOff = (a, name) => a.el.querySelectorAll(`[data-look="${name}"]`).forEach((e) => { e.sfOut = true; e.remove(); });
const putOn = (X, a, sp, name) => { takeOff(a, name); X.C.wear(a, X.S[sp], name).getAnimations().forEach((f) => f.cancel()); };
const act = (X, a, f, ms, d) => { pose(X, a, f, d); return wait(X, ms); };
const fade = (X, a, from, to, ms = 500) => { a.el.style.opacity = String(from); return X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; }); };
// A point of a figure's grid, on the page.
const at = (a, col, row) => onActor(a, [(col + 1) * 2, (row + 1) * 2]);
// Breath before the mouth, drifting ahead. Nobody breathes on another: a.hush
// while face to face or behind somebody; the boy, who is always behind,
// only as he stands, and upward.
function puffs(X, a) {
  if (!X.P.frost) return;
  let next = 0, last = null;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, now };
    const pace = was && now > was.now ? Math.min(60, (Math.abs(pos.x - was.x) / (now - was.now)) * 1100) : 0;
    if (a.hush || now < next || !shown(a.el) || (a.kid && (pace > 5 || X.P.storm))) return;
    next = now + 1700;
    const m = metrics((a.kid ? KID_POSE : POSE)[a.f] || { kid: a.kid }), col = m.hx + (a.f === F.blow ? 10 : 7);
    const q = onActor(pos, [(col + 1) * 2, (m.neck - 1) * 2]);
    rise(X.run, X.run.stage, X.S.puff, q.x, q.y + 4, { dx: pos.d * (a.kid ? 2 : 10 + pace), up: a.kid ? 16 : 6, ms: 1100, clear: true });
  }, 200);
}
function prints(X, a) {
  if (!X.P.snow) return;
  let last = null;
  follow(X.run, a.el, (pos) => {
    if (!shown(a.el) || (last != null && Math.abs(pos.x - last) < 16)) return;
    last = pos.x;
    const el = frameEl(X.S.print, 0, pos.x - pos.d * 8, pos.y - 2);
    X.run.stage.appendChild(el);
    X.run.fx(el, [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 9000, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  }, 120);
}
function man(X, who) {
  const { C, S, run, look, P } = X;
  const a = C.actor(S[`${who}-${coatOf(P)}`], who === "grower" ? HERO.name : who, { speed: X.speed, cycle: 620, dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, glow: 90, brow: [-14, 16] }) });
  a.el.style.opacity = "0";
  a.el.dataset.coat = coatOf(P);
  puffs(X, a);
  prints(X, a);
  return a;
}
function boy(X) {
  const { C, S, run, look, P } = X, coat = P.hot ? "shirt" : P.storm ? "galehood" : P.rain ? "hood" : P.snow ? "snow" : "coat";
  const a = C.actor(S[`boy-${coat}`], "boy", { speed: X.speed, cycle: 520, dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, glow: 70, brow: [-12, 16] }) });
  a.el.style.opacity = "0";
  a.el.dataset.coat = coat;
  a.kid = true;
  puffs(X, a);
  prints(X, a);
  return a;
}
function crown(X, a, lop) {
  putOn(X, a, lop ? "lopsided" : "wreath", "wreath");
}
// The card's end a figure comes in by (ahead: the one it faces towards).
const endOf = (X, ahead) => ((X.dir > 0) === !!ahead ? X.card.r - 8 : X.card.l + 8);
// In at x0 on the card's edge, fading in as it walks; to x.
async function enter(X, a, x0, x, after = 0) {
  if (after) await wait(X, after);
  const d = x > x0 ? 1 : -1;
  X.C.place(a, x0, X.y, d);
  fade(X, a, 0, 1, 600);
  await must(X.C.walk(a, null, x));
}
// On to x and gone, fading only while it walks.
// quiet: no breath at all on the way (behind somebody); else none until under way.
function goOff(X, a, x, quiet) {
  a.hush = true;
  if (!quiet) X.run.later(500, () => { a.hush = false; });
  const ms = (Math.abs(x - a.x) / a.speed) * 1000;
  X.run.later(Math.max(0, ms - 600), () => { if (!X.C.halted) fade(X, a, 1, 0, 550); });
  return must(X.C.walk(a, null, x));
}
// A cut cane from the vine into the free hand.
const fall = (X, a, i) => must(X.C.toss(X.S.cane, i === 3 ? 1 : 0, at(a, 25, 18), at(a, 24, 22), 6, 450, { keep: false }));
// The thin dark red stream from the flask to the vine's foot.
async function pour(X, a, row) {
  const { run, P } = X, from = at(a, 28, 25), to = { x: from.x + a.d * (P.wind ? 12 : 5), y: X.y - 1 };
  const box = document.createElement("div");
  box.dataset.tv = "stream";
  box.style.cssText = "position:absolute;left:0;top:0";
  const n = 12;
  box.innerHTML = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1), x = from.x + (to.x - from.x) * (P.wind ? t * t : Math.sqrt(t)), y = from.y + (to.y - from.y) * t;
    return `<i style="position:absolute;left:${Math.round(x - 1)}px;top:${Math.round(y - 2)}px;width:3px;height:4px;background:#6f2154"></i>`;
  }).join("");
  box.setAttribute("data-sf-fixed", "");
  run.stage.appendChild(box);
  run.fx(box, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: "backwards" });
  try {
    for (let i = 1; i <= 3; i++) {
      setRow(row, { patch: i });
      for (const [k, el] of [...box.children].entries()) run.fx(el, [{ transform: "translateY(0px)" }, { transform: `translateY(${k % 2 ? 1 : -1}px)` }, { transform: "translateY(0px)" }], { duration: 300, iterations: 2 });
      await wait(X, 750);
    }
    await must(X.C.move(box, [{ opacity: 1 }, { opacity: 0 }], 250));
  } finally { box.remove(); }
}
// The single drop of sap at the cut end.
async function sapDrop(X, a) {
  const p = at(a, 29, 23), el = frameEl(X.S.drop, 0, p.x - X.S.drop.w / 2, p.y - 2);
  el.dataset.tv = "sap";
  X.run.stage.appendChild(el);
  try {
    X.run.fx(el, [{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "scale(1)" }], { duration: 600 });
    await wait(X, 2200);
    await must(X.C.move(el, [{ opacity: 1 }, { opacity: 0 }], 300));
  } finally { el.remove(); }
}
function drips(X, row) {
  const st = stageOn(X.card.width, X.P.storm);
  for (let i = 0; i < 14; i++) {
    const x = X.card.l + st.vines[i % st.vines.length] + 11;
    X.run.later(700 + i * 800, () => { if (!X.C.halted && row && !row.dead) rise(X.run, X.run.stage, X.S.rain, x, X.y - 24, { dx: 1, up: -20, ms: 800, clear: true }); });
  }
}

// The cut and the pouring: the man (or the neighbour) at the work vine.
async function cutAndPour(X) {
  const { C, P, card, st, D, dir: d } = X, who = P.neighbour ? "neighbour" : "grower";
  const row = P.neighbour ? X.row2 : X.row, bx = card.l;
  setRow(row, { cut: 0, patch: 0 });
  const a = man(X, who), kid = st.boy != null && !P.neighbour ? boy(X) : null;
  const mx = bx + st.man, n = P.neighbour ? 3 : 4, kx = mx - d * (P.storm ? 38 : 40);
  if (P.rain) drips(X, row);
  const coming = [enter(X, a, endOf(X), mx)];
  if (kid) coming.push(enter(X, kid, endOf(X), kx, 900));
  await Promise.all(coming);
  pose(X, a, F.stand, d);
  if (kid) pose(X, kid, K.stand, d);
  await wait(X, 500);
  if (P.frost) await act(X, a, F.blow, 2200);
  await act(X, a, F.takeOut, 900);
  let held = 0;
  await act(X, a, cutF(0, true), 900);
  for (let i = 0; i < n; i++) {
    await act(X, a, cutF(held, true), 450);
    await act(X, a, cutF(held, false), 350);
    setRow(row, { cut: i + 1 });
    D.st.cut = true;
    await fall(X, a, i);
    held++;
    if (kid && i === n - 1) a.hush = true; // he turns to the boy next
    await act(X, a, cutF(held, true), 550);
  }
  const tuck = () => putOn(X, a, "tuck", "tuck");
  const untuck = () => takeOff(a, "tuck");
  // the shears into the pocket first, the canes still in the other hand
  await act(X, a, n === 4 ? F.put : F.put3, 700);
  await act(X, a, n === 4 ? F.putDone : F.put3Done, 500);
  if (kid) { // both of them hold the canes for a moment
    await act(X, a, F.give, 400, -d);
    pose(X, kid, K.canes, d);
    await wait(X, 900);
    pose(X, a, F.stand, -d);
    await wait(X, 300);
    pose(X, a, F.stand, d);
    a.hush = false;
  } else {
    pose(X, a, F.under, d);
    tuck();
    await wait(X, 600);
  }
  await act(X, a, F.reach, 500);
  await act(X, a, F.hold, 900);
  a.hush = true; // no puff left where his head is going
  await act(X, a, F.stopper, 900);
  await act(X, a, F.bent, 600);
  a.hush = false;
  pose(X, a, F.pour);
  await wait(X, 400);
  await pour(X, a, row);
  await act(X, a, F.bent, 600);
  await act(X, a, F.stopper, 500);
  await act(X, a, F.hold, 300);
  await act(X, a, F.reach, 400);
  await act(X, a, F.stand, 500);
  for (let i = 0; i < 2; i++) { await act(X, a, F.pat, 300); await act(X, a, F.pat2, 300); }
  if (P.mild) {
    await act(X, a, F.sap, 500);
    await sapDrop(X, a);
  }
  await act(X, a, F.stand, 500);
  if (kid) { // three long ones back; the boy keeps the short one
    a.hush = true;
    await wait(X, 900);
    pose(X, kid, K.canes, d);
    await act(X, a, F.back, 900, -d);
    pose(X, kid, K.cane, d);
    await wait(X, 300);
    pose(X, a, F.twist, d);
    a.hush = false;
  } else {
    await act(X, a, F.under, 500);
    untuck();
  }
  for (let t = 0; t <= 4; t++) {
    await act(X, a, F.twist + t, 450, d);
    X.run.fx(a.el.sq, [{ transform: "translateX(0px)" }, { transform: "translateX(2px)" }, { transform: "translateX(0px)" }], { duration: 300 });
    await wait(X, t ? 350 : 100);
  }
  await act(X, a, F.raise, 600);
  await act(X, a, F.over, 800);
  pose(X, a, F.stand);
  crown(X, a, P.neighbour);
  if (kid) { await wait(X, 300); pose(X, kid, K.grin, d); }
  a.hush = true;
  await wait(X, 1800);
  // off over the card's end, the man first
  const going = [goOff(X, a, endOf(X, true))];
  if (kid) going.push(wait(X, 700).then(() => { kid.carry = K.walkCane; return goOff(X, kid, endOf(X, true)); }));
  await Promise.all(going);
  setRow(row, { patch: 3 });
}

// Out to the vineyard in the early light.
async function walkOut(X) {
  const { P, card, st, dir: d } = X, a = man(X, "grower"), kid = st.boy != null ? boy(X) : null;
  const mx = card.l + st.man;
  const coming = [enter(X, a, endOf(X), mx)];
  if (kid) coming.push(enter(X, kid, endOf(X), mx - d * (P.storm ? 28 : 36), 900));
  await Promise.all(coming);
  pose(X, a, F.stand, d);
  if (kid) pose(X, kid, K.stand, d);
  for (let i = 0; i < 2; i++) { await act(X, a, F.pat, 500); await act(X, a, F.pat2, 1100); }
  await act(X, a, F.stand, 700);
  await act(X, a, F.nod, 500);
  a.hush = true;
  await act(X, a, F.stand, 1400, -d);
  await act(X, a, F.stand, 1400, d);
  a.hush = false;
  const going = [goOff(X, a, endOf(X, true))];
  if (kid) going.push(wait(X, 700).then(() => goOff(X, kid, endOf(X, true))));
  await Promise.all(going);
}

// The two men, each with a wreath; one sits lopsided. In a storm both stand
// with their backs to the wind, the neighbour before him.
async function wreaths(X) {
  const { P, card, st, dir: d } = X, a = man(X, "grower"), b = man(X, "neighbour");
  crown(X, a, false);
  crown(X, b, true);
  const man0 = P.storm ? card.width - st.man : st.man, x0 = Math.max(40, man0 - 20);
  const ax = card.l + (P.storm ? card.width - x0 : x0), bx = ax + d * 34;
  a.hush = b.hush = true; // face to face, then one behind the other: no breath on either
  if (P.storm) await Promise.all([enter(X, b, endOf(X), bx), enter(X, a, endOf(X), ax, 1200)]);
  else await Promise.all([enter(X, a, endOf(X), ax), enter(X, b, endOf(X, true), bx)]);
  pose(X, a, F.stand, d);
  pose(X, b, F.stand, -1);
  await wait(X, 900);
  const wear = (sp) => putOn(X, b, sp, "wreath");
  await act(X, a, F.fix, 600);
  wear("halfway");
  await wait(X, 450);
  wear("wreath");
  await wait(X, 600);
  await act(X, a, F.stand, 600);
  if (P.storm) {
    pose(X, a, F.holdOn);
    pose(X, b, F.holdOn);
    await wait(X, 1200);
    for (let i = 0; i < 2; i++) {
      for (const m of [a, b]) pose(X, m, F.holdNod);
      await wait(X, 450);
      for (const m of [a, b]) pose(X, m, F.holdOn);
      await wait(X, 500);
    }
    pose(X, a, F.stand);
    pose(X, b, F.stand);
  } else {
    for (let i = 0; i < 3; i++) {
      pose(X, b, F.shake); await act(X, a, F.shake, 320);
      pose(X, b, F.shake2); await act(X, a, F.shake2, 320);
    }
    pose(X, b, F.stand);
    pose(X, a, F.stand);
  }
  await wait(X, 500);
  pose(X, b, F.stand, d);
  await wait(X, 2200);
  await Promise.all([goOff(X, b, endOf(X, true)), wait(X, 700).then(() => goOff(X, a, endOf(X, true), true))]);
}

// The boy plants the short cane at the row's end.
async function plant(X) {
  const { C, card, st, row, dir: d } = X;
  setRow(row, { planted: false });
  const px = card.l + st.plant, kx = px - d * 20;
  const a = st.form === "wide" ? man(X, "grower") : null, kid = boy(X);
  if (a) { crown(X, a, false); a.hush = true; } // behind the boy, facing him
  X.C.swap(kid, kid.sp);
  kid.carry = K.walkCane;
  const coming = [enter(X, kid, endOf(X), kx)];
  if (a) coming.push(enter(X, a, endOf(X), kx - d * 40, 900));
  kid.cycle = 520;
  await Promise.all(coming);
  kid.carry = null;
  if (a) pose(X, a, F.stand, d);
  await act(X, kid, K.cane, 600, d);
  await act(X, kid, K.push, 2200);
  setRow(row, { planted: true });
  await act(X, kid, K.stand, 500);
  for (let i = 0; i < 2; i++) { await act(X, kid, K.boot, 400); await act(X, kid, K.stand, 300); }
  await must(C.walk(kid, null, kx - d * 12));
  pose(X, kid, K.stand, d);
  await wait(X, 500);
  if (a) { for (let i = 0; i < 2; i++) { await act(X, a, F.nod, 450); await act(X, a, F.stand, 350); } }
  await wait(X, 900);
  await Promise.all([goOff(X, kid, endOf(X)), ...(a ? [goOff(X, a, endOf(X))] : [])]);
}

// The hare: lopes to x, sits, ears up, and lopes off.
async function hare(X, x0, x, x1, sit) {
  const { C, S, P, run, look } = X;
  const a = C.actor(S.hare, "hare", { speed: Math.max(60, Math.abs(x1 - x0) / 9), cycle: 360, dress: (el) => { if (look.glow) run.glow(el, 60, S.hare.w / 2, S.hare.h / 2); } });
  a.el.style.opacity = "0";
  prints(X, a);
  const lope = async (to) => {
    const d = to > a.x ? 1 : -1, ms = (Math.abs(to - a.x) / a.speed) * 1000, stop = run.loop(a.el.querySelector("img.st"), S.hare.w, 180, 2, 1);
    try { await must(C.move(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(0px)" }], 1)); a.el.sq.getAnimations().forEach((q) => q.cancel()); C.pose(a, 1, d); const hop = run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0px)" }], { duration: 360, iterations: Math.max(1, Math.round(ms / 360)) }); await must(C.move(a.el, [{ transform: `translate(${Math.round(a.x - a.w / 2)}px,${Math.round(a.y - a.h + 2)}px)` }, { transform: `translate(${Math.round(to - a.w / 2)}px,${Math.round(a.y - a.h + 2)}px)` }], ms)); hop.cancel(); }
    finally { if (stop && stop.cancel) stop.cancel(); }
    C.place(a, to, a.y, d);
  };
  C.place(a, x0, X.y, x > x0 ? 1 : -1);
  fade(X, a, 0, 1, 500);
  await lope(x);
  C.pose(a, 0, a.d);
  await wait(X, sit);
  run.later(Math.max(0, (Math.abs(x1 - x) / a.speed) * 1000 - 500), () => { if (!C.halted) fade(X, a, 1, 0, 450); });
  await lope(x1);
}
function rows(X) {
  const { card, st } = X, x = card.l + (st.vines[1] != null ? Math.round((st.vines[0] + st.vines[1]) / 2) : Math.max(24, st.work - 44));
  return hare(X, card.l + 14, x, card.r - 14, 4200);
}

// No card wide enough: along the bottom of the screen.
async function along(X) {
  const { C, P, S } = X, w = innerWidth, mid = Math.round(w / 2);
  if (P.walk === "hare") return hare(X, 10, mid, w - 10, 3000);
  X.speed = Math.max(36, w / 22);
  const a = man(X, "grower"), kid = boy(X), twist = P.walk === "twist", end = w + 44;
  a.el.style.opacity = "1";
  kid.el.style.opacity = "1";
  X.C.place(a, -20, X.y, 1);
  X.C.place(kid, -64, X.y, 1);
  if (twist) kid.carry = K.walkCane;
  if (!twist) { await Promise.all([must(C.walk(a, null, end + 44)), must(C.walk(kid, null, end))]); return; }
  a.carry = F.walkCanes;
  const behind = (async () => { await must(C.walk(kid, null, mid - 44)); pose(X, kid, K.cane, 1); })();
  await must(C.walk(a, null, mid - 50));
  a.carry = F.walkTwist;
  await must(C.walk(a, null, mid));
  await behind;
  for (let t = 3; t <= 4; t++) await act(X, a, F.twist + t, 700, 1);
  await act(X, a, F.raise, 600);
  await act(X, a, F.over, 800);
  a.carry = null;
  pose(X, a, F.stand);
  crown(X, a, false);
  pose(X, kid, K.grin, 1);
  await wait(X, 1400);
  kid.carry = K.walkCane;
  await Promise.all([must(C.walk(a, null, end + 44)), must(C.walk(kid, null, end))]);
}

// ---- a sequence
const roomy = (run) => DECOR.forPass(run.owner).filter((c) => c.room >= 62 && c.width >= 170);
function cardsFor(run, P) {
  const W = run.tv, all = roomy(run);
  const cost = (c) => stageOn(c.width, P.storm).vines.reduce((s, x, i) => s + (i ? 1 : 3) * inkCost(c, c.left + x - 26, 52, 36), 0);
  const least = (list) => list.map((c) => [c, cost(c)]).sort((a, b) => a[1] - b[1]).map((q) => q[0])[0];
  const pickOne = (list) => least(upperCards(list, 260, 0.9)) || least(upperCards(list, 170, 0.9)) || null;
  const home = all.find((c) => c.el === W.el) || pickOne(all);
  if (!home) return null;
  W.el = home.el;
  // the neighbour's row: the nearest other card that is wide enough
  const far = (c) => Math.abs(c.top - home.top) + Math.abs(c.l - home.l);
  const other = all.find((c) => c.el === W.el2 && c.el !== home.el) || upperCards(all, 260, 0.9).filter((c) => c.el !== home.el && far(c) > 30).sort((a, b) => far(a) - far(b))[0] || null;
  W.el2 = other && other.el;
  return { home, other };
}
async function trifon(run, ctx) {
  if (!(await run.settle(800))) return;
  const W = run.tv || (run.tv = { turn: {} }), D = diaryOf(run, "tvDate");
  const key = `${cell(ctx)}`, turn = W.turn[key] || 0, P = planOf(ctx, D.st, turn), S = sprites();
  const on = cardsFor(run, P);
  const base = { storm: P.storm, snow: P.snow, rain: P.rain, fog: P.fog, wind: P.wind, hot: P.hot };
  let row = null, row2 = null, card = null;
  if (on) {
    W.turn[key] = turn + 1;
    const traces = P.traces ? { cut: 4, patch: 3 } : { cut: 0, patch: 0 };
    row = rowOn(run, "tv-row", on.home, { ...base, ...traces, planted: P.planted });
    card = on.home;
    if (on.other && (ctx.phase === "afternoon" || ctx.phase === "dusk")) row2 = rowOn(run, "tv-row2", on.other, { ...base, second: true });
    if (P.neighbour) {
      if (on.other) card = on.other;
      row2 = row2 || row;
    }
  }
  const y = on ? card.top - (card.cap ? 2 : 0) : innerHeight - 6;
  const speed = (P.storm ? LOOKS.HURRY : 1) * 40;
  const L = on ? cardLeg(card, 1, 8) : edgeLeg(1, 40);
  return castPass(run, { legs: on ? [{ ...L, y }] : null, speed, cycle: 620, stand: F.stand }, async (C) => {
    const X = { run, ctx, P, S, C, D, card, row, row2, y, speed, look: LOOKS.of(ctx), dir: on && P.storm ? -1 : 1, st: on && stageOn(card.width, P.storm) };
    run.stage.dataset.tvScene = on ? P.scene : "walk";
    if (!on) return along(X);
    if (!(await C.wait(250))) return false;
    await { rows, "walk-out": walkOut, "cut-and-pour": cutAndPour, wreaths, plant }[P.scene](X);
    return true;
  });
}

defineSeason({
  id: "trifonul-viilor-ro",
  name: "Trifonul viilor",
  since: "0.3.7",
  aka: ["Arezanul viilor", "Gurbanul viilor", "Triful", "Sfântul Trifon"],
  cultures: ["romania"],
  date: DATE.fixed(2, 1),
  region: ["Oltenia", "Muntenia", "Dobrogea"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: trifon,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the vine grower", select: '[data-sf-actor="grower"]' },
    decor: { name: "the vines", id: "tv-row", min: 1 },
  },
  internals: { ART, F, K, POSE, KID_POSE, SCENES, CANES, TV_PAL, sceneOf, planOf, stageOn, coatOf, sprites },
});
