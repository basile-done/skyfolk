// lasata-secului-ro: Lăsata Secului, the last Sunday before the Easter fast (two fires on two cards answer each other: at dusk a lad lights one with a twig, a second glows on a far card; then lads and girls shout wordless verses from fire to fire, dance a round dance and share a cheese pie, and watch the embers; by day stalks are carried to the piles, forgiveness is asked at a door and a last table is set)
//
// The folk custom only: no church, no drink, no tyres, nothing moving with
// fire, nobody near the flames once they burn, and verses that only tease:
// they are marks flying between the fires and laughter. Dress is plain late
// winter country clothes (nothing describes it). The hills before the day,
// the owl and the watched embers are the show's own.

// ---- art
const LS_PAL = {
  ...PAL, E: "#ff9a3c", F: "#ffd98a", c: "#dcc88c", C: "#b0935a", x: "#6b4a2c", z: "#2e2420", M: "#8f8a84",
  1: "#8a3f33", 2: "#66291f", 3: "#3f6a4a", 4: "#2d4d36", 5: "#3f5a8c", 6: "#2c4064", 7: "#6b4a73", 8: "#4d3354",
  9: "#6f7040", q: "#50522c", Q: "#4a4c59", R: "#33343e", S: "#34415e", T: "#222b40", U: "#5b4030", V: "#3f2b20",
  m: "#a7a9b0", h: "#4a3220", H: "#d8d2c4", N: "#e9e4d4", P: "#c9553f", Y: "#e8b93c", B: "#5d80b4", G: "#c9d6e4", K: "#3b3a42",
  I: "#e8dcc0", j: "#f3ead2", J: "#d8c49a", W: "#f7f3e8", A: "#c4b28a", Z: "#b9793a", L: "#a9652b", i: "#f6d27a", X: "#8ea2b8",
};
const PW = 20, PH = 24; // a person's grid, facing right (mirrored to face left)
// Who is who: coat, its shade, hat colour, legs, kind of head, skirt, child.
const WHO = {
  lad: { c: "1", d: "2", hat: "K", leg: "R" },
  girl: { c: "3", d: "4", hat: "P", leg: "R", scarf: true, skirt: true },
  child: { c: "5", d: "6", hat: "Y", leg: "R", child: true },
  fargirl: { c: "7", d: "8", hat: "B", leg: "R", scarf: true, skirt: true },
  farlad: { c: "9", d: "q", hat: "h", leg: "R" },
  oldman: { c: "Q", d: "R", hat: "h", leg: "K", hair: "H" },
  oldwoman: { c: "S", d: "T", hat: "4", leg: "K", scarf: true, skirt: true, hair: "H" },
  fiddler: { c: "U", d: "V", hat: "K", leg: "R" },
};
// Frames of a person, in this order.
const F = { walk: 0, stand: 4, cup: 5, laugh: 6, laugh2: 7, raise: 8, point: 9, ear: 10, carry: 11, dance: 12, cap: 14, reach: 15, nod: 16, sit: 17, bend: 18, out: 19, eat: 20, fiddle: 21, stamp: 23, touch: 24, reach2: 25, capReach: 26, knife: 27, capReach2: 28, carryWalk: 29, outWalk: 31, lay: 33, up: 34, holdOut: 35, eatHold: 36, capWalk: 37 };
function person(o, outfit, f, snow) {
  const g = grid(PW, PH), [P, H] = pen(g);
  const y0 = o.child ? 7 : 3, legN = o.child ? 4 : 6, torso = o.child ? 5 : 7;
  const walkF = f < 4 ? f : f === F.carryWalk || f === F.outWalk || f === F.capWalk ? 0 : f === F.carryWalk + 1 || f === F.outWalk + 1 || f === F.capWalk + 1 ? 2 : -1;
  const sit = f === F.sit, bend = f === F.bend, nodf = f === F.nod;
  const drop = sit ? (o.child ? 2 : 4) : 0, lean = bend ? 3 : 0, ydn = bend ? 2 : 0;
  const up = f === F.laugh2 ? -1 : 0;
  const ty = y0 + 8 + drop + ydn + up, hipY = y0 + 8 + torso + drop;
  const shirt = outfit === "i", coat = o.c, shade = shirt ? "N" : o.d;
  // legs
  if (sit) {
    for (const [x, ch] of [[9, o.leg], [11, o.leg]]) { H(x, x + 5, hipY, ch); for (let y = hipY + 1; y < PH - 1; y++) H(x + 4, x + 5, y, ch); H(x + 4, x + 6, PH - 1, "z"); }
  } else {
    const sw = [[-2, 2], [0, 0], [2, -2], [0, 0]][walkF] || (f === F.dance ? [-2, 1] : f === F.dance + 1 ? [-1, 2] : [0, 0]);
    const lift = f === F.stamp ? 3 : 0;
    [[8, sw[0], 0], [11, sw[1], lift]].forEach(([x, dx, l]) => {
      for (let y = hipY; y < PH - l; y++) { const k = (y - hipY) / (PH - 1 - hipY || 1); const xx = x + Math.round(dx * k); H(xx, xx + 1, y, y === PH - 1 - l ? "z" : o.leg); }
      H(x + dx, x + dx + 2, PH - 1 - l, "z");
    });
  }
  // torso
  for (let y = ty; y < hipY + ydn; y++) {
    const s = bend ? Math.round(((hipY + ydn - y) * 3) / torso) : 0;
    H(8 + s, 12 + s, y, coat);
    P(8 + s, y, shade);
    if (outfit === "o") { P(11 + s, y, "N"); P(12 + s, y, shade); }
    if (shirt) { P(10 + s, y, "N"); P(12 + s, y, "I"); }
  }
  if (o.skirt) { const sc = o.d; for (let i = 0; i < (o.child ? 2 : 3); i++) H(8 - i + (sit ? 2 : 0), 12 + i + (sit ? 2 : 0), hipY + i, sc); }
  // head
  let hx = lean + (nodf ? 2 : 0), hy = y0 + drop + ydn + up + (nodf ? 2 : 0);
  if (f === F.laugh || f === F.laugh2) { hx -= 1; }
  if (sit) hx += 1;
  const laugh = f === F.laugh || f === F.laugh2, shout = f === F.cup;
  H(9 + hx, 12 + hx, hy + 7, "s");
  for (let y = 3; y <= 6; y++) H(8 + hx, 13 + hx, hy + y, "s");
  P(10 + hx, hy + 4, "k"); P(12 + hx, hy + 4, "k");
  if (laugh) { H(10 + hx, 12 + hx, hy + 6, "d"); P(11 + hx, hy + 7, "d"); }
  else if (shout) { H(11 + hx, 12 + hx, hy + 5, "d"); H(11 + hx, 12 + hx, hy + 6, "d"); }
  else H(11 + hx, 12 + hx, hy + 6, "d");
  const hair = o.hair || "h", noHat = f === F.cap || f === F.capReach || f === F.capReach2;
  if (outfit === "h") {
    // a hood (a shawl on a woman) up: hair shows at its edge
    const hc = o.scarf ? o.hat : o.c;
    H(8 + hx, 12 + hx, hy, hc); H(7 + hx, 13 + hx, hy + 1, hc); H(6 + hx, 14 + hx, hy + 2, hc);
    for (let y = 3; y <= 7; y++) { P(6 + hx, hy + y, hc); P(7 + hx, hy + y, hc); }
    H(8 + hx, 13 + hx, hy + 2, hair); P(8 + hx, hy + 3, hair); P(14 + hx, hy + 3, hc);
  } else if (o.scarf) {
    H(9 + hx, 12 + hx, hy, o.hat); H(8 + hx, 13 + hx, hy + 1, o.hat); H(7 + hx, 14 + hx, hy + 2, o.hat);
    for (let y = 3; y <= 6; y++) { P(7 + hx, hy + y, o.hat); P(8 + hx, hy + y, o.hat); }
    H(10 + hx, 13 + hx, hy + 2, hair); P(9 + hx, hy + 7, o.hat); P(8 + hx, hy + 8, o.hat);
  } else {
    for (let y = 3; y <= 5; y++) { P(7 + hx, hy + y, hair); P(8 + hx, hy + y, hair); }
    if (noHat) { H(9 + hx, 12 + hx, hy + 1, hair); H(8 + hx, 13 + hx, hy + 2, hair); }
    else { H(9 + hx, 12 + hx, hy, o.hat); H(8 + hx, 13 + hx, hy + 1, o.hat); H(8 + hx, 15 + hx, hy + 2, o.hat); }
  }
  // arms: from the shoulder over the elbow to a hand of two or three skin pixels
  const hand = (x, y) => { H(x, x + 1, y, "s"); P(x, y + 1, "s"); };
  const arm = (pts) => {
    for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]]; line(g, a[0], a[1], b[0], b[1], shade); line(g, a[0], a[1] + 1, b[0], b[1] + 1, shade); }
    const e = pts[pts.length - 1];
    hand(e[0], e[1]);
  };
  const A = [12 + lean, ty], Bk = [8 + lean, ty], my = hy + 5;
  const down = (sh, x) => arm([sh, [x, ty + 3], [x, ty + (o.child ? 4 : 5)]]);
  if (f === F.cup) { arm([Bk, [10, ty + 3], [15, my + 3]]); arm([A, [17, ty + 2], [15, my - 2]]); H(15, 16, my + 2, "s"); H(16, 17, my - 3, "s"); }
  else if (laugh) { arm([Bk, [6, ty + 3], [9, ty + 4]]); arm([A, [15, ty + 3], [11, ty + 4]]); }
  else if (f === F.raise) { arm([Bk, [4, ty - 3], [3, y0 - 2 + drop]]); arm([A, [16, ty - 3], [17, y0 - 2 + drop]]); }
  else if (f === F.point) { down(Bk, 6); arm([A, [15, ty - 1], [18, ty - 4]]); }
  else if (f === F.ear) { arm([Bk, [3, ty + 1], [5, hy + 4]]); down(A, 14); }
  else if (f === F.carry || f === F.carryWalk || f === F.carryWalk + 1) { arm([Bk, [9, ty + 4], [14, ty + 4]]); arm([A, [13, ty + 2], [16, ty + 3]]); }
  else if (f === F.dance || f === F.dance + 1) { const d = f - F.dance; arm([Bk, [4, ty + 2 - d], [0, ty + 3 - 2 * d]]); arm([A, [15, ty + 2 - d], [18, ty + 3 - 2 * d]]); }
  else if (f === F.cap || f === F.capWalk || f === F.capWalk + 1) { arm([Bk, [7, ty + 3], [9, ty + 3]]); arm([A, [15, ty + 3], [14, ty + 3]]); H(10, 13, ty + 2, o.hat); H(9, 14, ty + 3, o.hat); H(10, 11, ty + 4, "s"); P(14, ty + 4, "s"); }
  else if (f === F.capReach || f === F.capReach2) { const d = f === F.capReach2 ? -2 : 0; arm([Bk, [7, ty + 4], [9, ty + 4]]); H(9, 12, ty + 3, o.hat); H(9, 13, ty + 4, o.hat); H(10, 11, ty + 5, "s"); arm([A, [15, ty + 2], [18, ty + 2 + d]]); }
  else if (f === F.reach || f === F.reach2) { const d = f === F.reach2 ? -2 : 0; down(Bk, 6); arm([A, [15, ty + 2], [18, ty + 2 + d]]); }
  else if (f === F.lay) { arm([Bk, [13, ty + 3], [16, ty + 3]]); arm([A, [16, ty + 2], [18, ty + 3]]); }
  // a child's hand up to a grown person's
  else if (f === F.up) { down(Bk, 6); arm([A, [15, ty], [18, o.child ? ty - 2 : ty + 2]]); }
  // the pie held low in one hand, the other reaching out or at the mouth
  else if (f === F.holdOut || f === F.eatHold) { arm([Bk, [8, ty + 5], [12, ty + 7]]); arm(f === F.holdOut ? [A, [15, ty + 2], [18, ty + 2]] : [A, [16, ty + 2], [14, my + 1]]); }
  else if (f === F.sit) { down(Bk, 7); arm([A, [16, ty + 5], [13 + hx, hy + 8]]); }
  else if (bend) { arm([Bk, [13, ty + 4], [15, ty + 7]]); arm([A, [17, ty + 4], [18, ty + 7]]); }
  else if (f === F.out || f === F.outWalk || f === F.outWalk + 1) { down(Bk, 6); arm([A, [15, ty + 2], [18, ty + 2]]); }
  else if (f === F.eat) { down(Bk, 6); arm([A, [16, ty + 2], [14, my + 1]]); }
  else if (f === F.fiddle || f === F.fiddle + 1) {
    const d = f - F.fiddle;
    H(12, 15, ty, "Z"); H(11, 15, ty + 1, "Z"); H(12, 14, ty + 2, "L"); line(g, 15, ty, 19, ty - 2, "x");
    arm([Bk, [13, ty + 4], [17, ty]]);
    line(g, 9 + d * 3, ty + 4, 16 + d * 3, ty - 3, "H"); arm([A, [15, ty + 4], [10 + d * 3, ty + 3 - d * 2]]);
  }
  else if (f === F.touch) { down(Bk, 6); arm([A, [16, ty], [15, hy + 2]]); }
  else if (f === F.knife) { down(Bk, 6); arm([A, [15, ty + 3], [17, ty + 4]]); H(18, 19, ty + 5, "M"); P(19, ty + 6, "M"); }
  else { const s = walkF === 0 ? 1 : walkF === 2 ? -1 : 0; down(Bk, 7 - s); down(A, 13 + s); }
  if (!snow) return out(g);
  // the snow's own strip (one pixel larger all round, as the ringed picture is)
  const c = grid(PW + 2, PH + 2), [W, WH] = pen(c), sx = bend ? 3 : 0;
  for (let x = 7 + hx; x <= 15 + hx; x++) {
    let y = Math.max(0, hy - 1);
    while (y <= hy + 2 && (!g[y][x] || g[y][x] === ".")) y++;
    if (y <= hy + 2) W(x + 1, y + 1, "W");
  }
  WH(8 + sx, 9 + sx, ty + 1, "W"); WH(13 + sx, 14 + sx, ty + 1, "W");
  return out(c);
}
const FRAMES = 39;
const sheet = (who, outfit) => Array.from({ length: FRAMES }, (_, f) => person(WHO[who], outfit, f));

// The piles and the fires, 26 x 28: levels 0 one bundle, 1 a third, 2, 3 two thirds, 4, 5, 6 full.
const PILE_H = [9, 5, 7, 9, 10, 11, 13], PILE_W = [8, 16, 17, 18, 19, 19, 20];
const FH = 28, FW = 26, BASE = FH - 1;
function heap(g, level, hill, snow) {
  const [P, H] = pen(g), base = hill ? BASE - 5 : BASE, h = PILE_H[level], w = PILE_W[level];
  if (hill) [4, 7, 9, 11, 12, 13].forEach((half, i) => H(13 - half, 12 + half, BASE - 5 + i, snow && i < 2 ? "W" : i < 1 ? "9" : i < 3 ? "3" : "4"));
  if (level === 0) {
    ["c..J..c.", ".c.c.c.c", ".cCcCcC.", "..cCCc..", "..xxxx..", "..cCCc..", ".cCccCc.", ".cCccCc.", "cCc.ccCc", "cC.c.cCc"].forEach((row, i) => [...row].forEach((ch, x) => { if (ch !== ".") P(9 + x, base - 9 + i, ch); }));
  } else {
    for (let i = 0; i < h; i++) {
      const y = base - i, half = Math.max(2, Math.round((w / 2) * (1 - (i / h) * 0.75)));
      for (let x = 13 - half; x < 13 + half; x++) P(x, y, (x * 2 + y) % 5 === 0 ? "x" : (x + y * 2) % 3 ? "c" : "C");
    }
    for (const x of [8, 12, 15, 18]) if (x > 13 - w / 2 + 2 && x < 13 + w / 2 - 2) line(g, x, base - Math.round(h * 0.6), x + (x < 13 ? -2 : 2), base - h - 1, "c");
    line(g, 13 - (w >> 1), base - 1, 13 + (w >> 1) - 1, base - Math.round(h / 3), "x");
  }
  if (snow && !hill) for (let x = 0; x < FW; x++) for (let y = 0; y < FH; y++) if (g[y][x] !== ".") { P(x, y, "W"); break; }
  return base;
}
// a tongue of flame: foot (cx, by), h high, w wide, leaning `lean` at its tip
function tongueOf(g, cx, by, h, w, lean, ch) {
  const [, H] = pen(g);
  for (let i = 0; i < h; i++) {
    const t = i / h, half = Math.max(0, (w / 2) * (1 - t * t)), x = cx + lean * t * t;
    H(Math.round(x - half), Math.round(x + half), by - i, ch);
  }
}
const FLICK = [[0, 1, -1], [1, -1, 0], [-1, 0, 1]];
function fireFrame(kind, k, snow) {
  const g = grid(FW, FH), [P, H] = pen(g);
  if (snow) { H(0, FW - 1, BASE, "z"); H(1, FW - 2, BASE - 1, "x"); }
  if (kind === "embers") {
    for (let i = 0; i < 5; i++) { const half = 9 - i * 2; H(13 - half, 12 + half, BASE - i, i % 2 ? "z" : "x"); }
    for (const [x, y] of k ? [[8, 0], [11, 1], [15, 0], [13, 2], [17, 1]] : [[9, 1], [12, 0], [14, 1], [16, 0], [11, 3]]) { P(x, BASE - y, "E"); P(x + 1, BASE - y, "F"); }
    H(10, 15, BASE - 4, "E");
    return out(g);
  }
  heap(g, 6, false, false);
  if (snow) H(0, FW - 1, BASE, "z");
  // char the foot where it burns
  if (kind !== "catch") for (let x = 5; x < 21; x += 2) { P(x, BASE - 2, "z"); P(x + 1, BASE - 4, "x"); }
  const f = FLICK[k % 3], storm = kind === "storm";
  const sets = {
    catch: [[7, BASE, 7, 5, 0]],
    grow: [[9, BASE - 2, 12, 7, -1], [16, BASE - 2, 9, 6, 1], [13, BASE - 4, 11, 6, 0]],
    burn: [[8, BASE - 9, 11 + f[0], 7, f[1]], [18, BASE - 9, 10 + f[1], 7, f[2]], [13, BASE - 10, 17 + f[2], 9, f[0]]],
    low: [[9, BASE - 8, 6 + f[0], 6, f[1]], [17, BASE - 8, 5 + f[1], 6, 0], [13, BASE - 9, 8 + f[2], 8, f[0]]],
    storm: [[8, BASE - 4, 7 + f[0], 7, 6], [14, BASE - 6, 8 + f[1], 9, 8], [17, BASE - 3, 5 + f[2], 6, 6]],
  }[kind];
  for (const [x, y, h, w, l] of sets) tongueOf(g, x, y, h, w, l, "E");
  for (const [x, y, h, w, l] of sets) tongueOf(g, x, y, Math.round(h * 0.6), Math.max(1, w - 4), storm ? l - 2 : l, "F");
  // the outer stalks stand dark in front of the flames
  if (kind !== "catch") { line(g, 4, BASE - 1, 10, BASE - 11, "x"); line(g, 22, BASE - 1, 16, BASE - 11, "x"); line(g, 11, BASE - 2, 14, BASE - 9, "C"); }
  return out(g);
}
// The frames and their names; "S" a name's twin with snow.
const FIRE_STATES = {}, FIRE_FRAMES = [];
for (const snow of [false, true]) {
  const s = snow ? "S" : "";
  const add = (name, list) => { FIRE_STATES[name + s] = list.length > 1 ? [FIRE_FRAMES.length, list.length] : FIRE_FRAMES.length; FIRE_FRAMES.push(...list); };
  for (let level = 0; level < 7; level++) { const g = grid(FW, FH); heap(g, level, false, snow); add(`p${level}`, [out(g)]); }
  const hg = grid(FW, FH); heap(hg, 0, true, snow); add("hill", [out(hg)]);
  add("catch", [fireFrame("catch", 0, snow)]);
  add("grow", [fireFrame("grow", 0, snow)]);
  for (const kind of ["burn", "low", "storm"]) add(kind, [0, 1, 2].map((k) => fireFrame(kind, k, snow)));
  add("embers", [0, 1].map((k) => fireFrame("embers", k, snow)));
}

// Things in hands and on the ground.
const BUNDLE = ["c...J..x..J...c.", ".cc..cJ.x.Jc..cc", "..cccccCxCccccc.", "CCCCCCCCxCCCCCCC", "..cccccCxCccccc.", ".cc..cC.x.Cc..cc", "c...C..x..C...c."];
const TWIG = ["........FF", ".......EFE", "......xEE.", "...xxx....", "xxx......."];
const PIE_SHUT = ["....WW.WW....", ".....WWW.....", "...WWWGWWW...", ".WWWGWWWGWWW.", "WWWWWWWWWWWWW", ".GWWWWWWWWWG."];
const PIE_OPEN = [".............", "....YYYYY....", "..YYiiYiiYY..", ".YiiYiiiYiiY.", "WZZZZZZZZZZZW", "WWWWWWWWWWWWW", ".GWWWWWWWWWG."];
const PIE_CUT = [".............", "....YY.......", "..YYiiY...YY.", ".YiiYiiZ.ZiY.", "WZZZZZZZZZZZW", "WWWWWWWWWWWWW", ".GWWWWWWWWWG."];
const WEDGE = ["..YYY", "YYiiY", ".YiZZ", "..ZZ."];
const CLOTH = ["WWWW.", "WGWWW", ".WWGW", ".WGWW", "..WW."];
const LOG = ["..xxxxxxxxxxx..", ".xAAxxxxxxxxxx.", "xAxxAxzxxxzxxxx", "xAxxAxxxxxxxxxx", ".xAAxxxzxxxxzx."];
const MARK = ["iiiiiiii", "YYYYYYYY"];
const TALK = ["iii", "YYY"];
const NOTE = ["..YY", "..Y.", "..Y.", "YYY.", "YYY."];
const SPARK = ["EE", "EE"], BREATH = [".XXX.", "XWWWX", "XWWWX", ".XXX."];
const OWL = [
  ["..x...x..", "..xxxxx..", ".xWWxWWx.", ".xWkxkWx.", ".xxxYxxx.", ".xJxJxJx.", ".xxJxJxx.", "..xxxxx..", "...Y.Y..."],
  ["..x...x..", "..xxxxx..", ".xxxWWxW.", ".xxxWkxk.", ".xxxxxYY.", ".xJxJxxx.", ".xxJxJxx.", "..xxxxx..", "...Y.Y..."],
];
const OWL_FLY = [
  ["x..........x", "xx...xx...xx", ".xxxWkWkxxx.", "..xxxxYxxx..", "....xJJx....", ".....YY....."],
  ["............", ".....xx.....", "....WkWk....", "..xxxxYxxx..", "xxxxxJJxxxxx", "x....YY....x"],
];
// The table: cloth over a table, hip high, with white eggs in a blue bowl and a pale cheese (the pie is its own picture).
const TABLE = (() => {
  const g = grid(40, 13), [P, H] = pen(g);
  H(1, 38, 6, "j"); H(0, 39, 7, "W");
  for (let y = 8; y < 11; y++) { H(1, 38, y, y === 9 ? "P" : "W"); P(1, y, "G"); P(38, y, "G"); }
  for (const x of [3, 35]) for (let y = 11; y < 13; y++) H(x, x + 1, y, "x");
  // three eggs standing up out of the bowl
  for (const x of [2, 6, 10]) { P(x + 1, 1, "W"); for (let y = 2; y < 4; y++) H(x, x + 2, y, "W"); }
  H(1, 13, 4, "B"); H(2, 12, 5, "6");
  // a cut wedge of pale cheese with its holes, high side by the pie, thin under the child's chin
  H(29, 32, 3, "I"); H(29, 35, 4, "I"); H(29, 37, 5, "J"); P(30, 4, "C"); P(33, 4, "C"); P(31, 3, "C");
  return out(g);
})();
// Indoors: a plain whitewashed wall with a window (its sky by the time of day), tinted, never solid.
const roomHtml = (w, h, sky) => `<div style="position:absolute;left:0;bottom:0;width:${w}px;height:${h}px;background:rgba(196,166,122,.4);border-radius:4px 4px 0 0"></div>`
  + `<div data-window style="position:absolute;left:${Math.round(w / 2 - 17)}px;bottom:${h - 30}px;width:30px;height:24px;border:3px solid #8a6440;background:${sky}"><div style="position:absolute;left:14px;top:0;width:2px;height:24px;background:#8a6440"></div></div>`;
// A house door in a bit of wall.
const DOOR = (() => {
  const g = grid(22, 30), [P, H, V] = pen(g);
  for (let y = 0; y < 6; y++) H(5 - y > 0 ? 5 - y : 0, 16 + y < 22 ? 16 + y : 21, y, y % 2 ? "2" : "1");
  for (let y = 6; y < 30; y++) H(1, 20, y, "I");
  H(1, 20, 29, "A");
  for (let y = 8; y < 30; y++) H(5, 16, y, "x");
  for (const x of [8, 11, 14]) V(x, 9, 28, "V");
  V(4, 8, 29, "h"); V(17, 8, 29, "h"); H(4, 17, 7, "h");
  P(14, 19, "Y");
  return out(g);
})();

const art = (frames, o) => ({ frames, pal: LS_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(WHO).flatMap((w) => ["c", "o", "h", "i"].map((o) => [`${w}_${o}`, art(sheet(w, o))]))),
  fire: art(FIRE_FRAMES, { ring: false }),
  bundle: art([BUNDLE]), twig: art([TWIG]), twigDown: art([mirror(TWIG)]), pieShut: art([PIE_SHUT]), pieOpen: art([PIE_OPEN]), pieCut: art([PIE_CUT]), wedge: art([WEDGE]), cloth: art([CLOTH]),
  log: art([LOG]), mark: art([MARK]), talk: art([TALK]), note: art([NOTE]), spark: art([SPARK], { ring: false }), breath: art([BREATH], { ring: false }),
  owl: art(OWL), owlFly: art(OWL_FLY), table: art([TABLE]), door: art([DOOR]),
  ...Object.fromEntries(Object.keys(WHO).map((w) => [`${w}Snow`, art(Array.from({ length: FRAMES }, (_, f) => person(WHO[w], "c", f, true)), { ring: false })])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
// The scenes of each time of day (cell: small hours, dawn, morning, afternoon, dusk, night).
const SCENES = [["hills"], ["gather"], ["gather", "forgive"], ["table", "gather"], ["light", "shout"], ["shout", "dance", "pie", "shout", "dance", "pie", "embers"]];
const sceneOf = (ctx) => SCENES[cell(ctx)];
// The n-th sequence (from 0) of a time of day: dawn to afternoon in turn, dusk and night "then" the last.
function planOf(ctx, n = 0, st = {}) {
  const c = cell(ctx), list = SCENES[c];
  let scene = c >= 4 ? list[Math.min(n, list.length - 1)] : list[n % list.length];
  if (c >= 4 && st.embers) scene = "embers";
  const f = ctx.family, t = Number.isFinite(ctx.temperature) ? ctx.temperature : ["mild", "warm", "hot"].includes(ctx.band) ? 12 : 5;
  const storm = f === "storm" || f === "exceptional", wet = storm || f === "rain";
  const hot = t >= 25, wind = windOf(ctx) >= 2;
  return {
    scene, cell: c, wet, storm, wind, snow: f === "snow", fog: f === "fog", frost: ctx.band === "freezing", hot,
    outfit: wet ? "h" : hot ? "i" : t >= 10 ? "o" : "c",
    // the fires: burning, a step lower in the second round, low in rain, flat in a storm
    fire: storm ? "storm" : wet || (c === 5 && n >= 3) ? "low" : "burn",
    // the pile's level at the start of a time of day; gather lays one more on it
    level: [0, 1, 3, 5, 6, 6][c],
  };
}
// Where things go on the dashboard (pure; cards as DECOR.forPass gives them, ordered best first).
const FIRE_IN = 36, FIRE_W = 52; // the fire's box from its card's outer end
function stageOn(cards) {
  const ok = cards.filter((c) => c.room == null || c.room >= 56), wide = ok.filter((c) => c.width >= 240);
  const mid = (c) => ({ x: (c.l + c.r) / 2, y: c.top });
  if (wide.length >= 2) {
    const pool = wide.slice(0, 5), spot = (c, s) => (s > 0 ? c.l + FIRE_IN + FIRE_W / 2 : c.r - FIRE_IN - FIRE_W / 2);
    let best = null;
    for (const a of pool) for (const b of pool) {
      if (a === b || mid(a).x > mid(b).x + 1 || (Math.abs(mid(a).x - mid(b).x) <= 1 && a.top < b.top)) continue;
      const d = Math.hypot(spot(b, -1) - spot(a, 1), b.top - a.top) - 40 * (pool.indexOf(a) + pool.indexOf(b));
      if (!best || d > best.d) best = { near: a, far: b, d };
    }
    if (best) {
      const { near, far } = best, lo = Math.min(near.top, far.top), hi = Math.max(near.top, far.top);
      const between = ok.filter((c) => c !== near && c !== far && c.width >= 240 && ((c.top > lo && c.top < hi) || (c.l >= near.r && c.r <= far.l)))
        .reduce((w, c) => (!w || c.width > w.width ? c : w), null);
      return { mode: "two", near, far, dance: between || (near.width >= 360 ? near : null), inside: ok.find((c) => c !== near && c !== far && c.width >= 200) || near };
    }
  }
  if (wide.length) return { mode: "one", near: wide[0], far: null, dance: wide[0].width >= 360 ? wide[0] : null, inside: ok.find((c) => c !== wide[0] && c.width >= 200) || wide[0] };
  const small = ok.filter((c) => c.width >= 170);
  if (small.length) return { mode: "narrow", near: small[0], far: null, dance: null, inside: small.find((c) => c.width >= 200) || small[0] };
  return { mode: "walk", near: null, far: null, dance: null, inside: null };
}
// What a stage can play of a scene: the scene itself, the shouter alone, or the walk along the bottom edge.
function formOf(scene, stage) {
  if (stage.mode === "two" || stage.mode === "one") return scene;
  if (stage.mode === "narrow") {
    if (["light", "shout", "dance", "pie", "embers"].includes(scene)) return "shouter";
    if (scene === "forgive") return "forgive";
    if (scene === "table" && stage.inside.width >= 200) return "table";
  }
  return "walk";
}

// ---- on the cards
const BODY = 22, STEP = 12;
const yOf = (c) => c.top - (c.cap ? 2 : 0);
// The fire cards' geometry: s = +1 the fire at the card's left end (the near one), -1 at the right.
function place(card, s) {
  if (!card) return null;
  return {
    card, s, y: yOf(card),
    fire: s > 0 ? card.l + FIRE_IN + FIRE_W / 2 : card.r - FIRE_IN - FIRE_W / 2,
    // u px from the inner end
    at: (u) => (s > 0 ? card.r - u : card.l + u),
  };
}
const legOf = (p) => ({ c: p.card, y: p.y });
// Only cards whose top edge can carry them (DECOR.forPass): one row of cards
// right under the weather strip has none, and the show takes its walk.
function cardsNow(run) {
  return blankFirst(upperCards(DECOR.forPass(run.owner), 90, 0.96), { w: FIRE_W + 8, up: 62 });
}
// The same choice for the whole window, while its cards are still there.
function stageFor(run, D) {
  const all = DECOR.forPass(run.owner), had = D.stage;
  if (had) {
    const re = (c) => c && all.find((k) => k.el === c.el);
    const s = { mode: had.mode, near: re(had.near), far: re(had.far), dance: re(had.dance), inside: re(had.inside) };
    if (["near", "far", "dance", "inside"].every((k) => !had[k] || (s[k] && s[k].width === had[k].width))) return s;
  }
  return (D.stage = stageOn(cardsNow(run)));
}

// ---- the fires
const steady = (p) => (box) => {
  const g = box.el.querySelector(".ember-g .glow"), w = box.el.querySelector(".ember-w");
  if (g) { g.style.animation = "none"; g.style.opacity = "0.8"; }
  // in fog the far fire is a soft glow with no shape
  if (w && p.blur) w.style.filter = "blur(7px)";
};
function fireOn(run, X, P, key, state) {
  const d0 = X.W[key], name = state + (X.p.snow ? "S" : "");
  X.W.blur[key] = X.p.fog && key === "far";
  if (propLive(d0) && X.W.on[key] === P.card.el) { emberSet(run, d0, name, 1500); return d0; }
  if (propLive(d0)) DECOR.retire(d0);
  const sp = X.S.fire, blur = { get blur() { return X.W.blur[key]; } };
  X.W.on[key] = P.card.el;
  const d = X.W[key] = emberFire(run, P.card, {
    id: `ls-fire-${key}`, sprite: sp, frames: FIRE_STATES, lit: FIRE_FRAMES, state: name, zone: P.s > 0 ? "top-left" : "top-right",
    w: FIRE_W, inset: FIRE_IN, sink: 2, step: 700, glow: 64, glowMax: 64, glowAt: [sp.w / 2, sp.h - 26], smokeAt: [sp.w / 2, 14],
    leave: fadeOut, drawn: steady(blur),
  });
  // each fire stands where it was asked for, at its card's outer end
  d.slide = false;
  DECOR.redraw(d);
  run.fx(d.g, [{ opacity: 0 }, { opacity: 1 }], { duration: 900 });
  sparks(run, X, d);
  return d;
}
// A column of sparks above a burning fire, drifting with the wind; in rain more smoke.
function sparks(run, X, d) {
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    const b = firstBox(d), name = Object.keys(FIRE_STATES).find((k) => { const v = FIRE_STATES[k]; return (Array.isArray(v) ? v[0] : v) === d.data.f; }) || "";
    if (b && /^(grow|burn|low|storm|embers)/.test(name)) {
      const x = b.x + b.w / 2 + Math.random() * 14 - 7, y = b.y + b.h - (name.startsWith("embers") ? 10 : name.startsWith("burn") ? 46 : 28);
      const lean = X.p.storm ? 22 : X.p.wind ? 16 : 3;
      if (!(name.startsWith("embers") && Math.random() < 0.7)) rise(run, d.g, X.S.spark, x, y, { up: name.startsWith("burn") ? 30 : 18, dx: lean + Math.random() * 6 - 3, ms: 1700 });
      if (X.p.wet && !name.startsWith("embers")) puff(run, x, y, { n: 6, spread: 18, colour: "#a5a29c", dy: -14, dx: lean, ms: 1500, parent: d.g });
    }
    run.later(420, tick);
  };
  run.later(600, tick);
}
function fires(run, X, state, farState = state) {
  const out = {};
  if (X.near && X.st.mode !== "narrow") out.near = fireOn(run, X, X.near, "near", state);
  if (X.far) out.far = fireOn(run, X, X.far, "far", farState);
  return out;
}

// ---- people
function breathing(X, a, m) {
  const run = X.run;
  if (!X.p.frost) return;
  let next = performance.now() + Math.random() * 700;
  follow(run, a.el, (pos) => {
    if (performance.now() < next || !shown(a.el) || a.indoor) return;
    const big = m.shouting;
    next = performance.now() + (big ? 700 : 1500);
    for (let i = 0; i < (big ? 2 : 1); i++) rise(run, run.stage, X.S.breath, pos.x + pos.d * (10 + i * 7), pos.top + (WHO[m.who].child ? 35 : 26) + 4, { up: 5 + i * 3, dx: pos.d * 10, ms: 900 });
  }, 120).catch(() => {});
}
// An actor of a figure, dressed for the day (indoors: without coat or weather).
function fig(X, who, o = {}) {
  const S = X.S, outfit = o.indoor ? "i" : X.p.outfit;
  const m = { who, shouting: false };
  const a = X.C.actor(S[`${who}_${outfit}`], o.name || (who.startsWith("far") ? who : who), {
    dress: (el) => { if (!o.indoor) LOOKS.dress(X.run, el, X.look, { umbrella: null, strips: { snow: S[`${who}Snow`] }, glow: 64, sweat: false }); },
  });
  a.el.dataset.who = who;
  a.indoor = !!o.indoor;
  a.el.style.opacity = "0";
  m.a = a;
  breathing(X, a, m);
  return m;
}
const fade = (X, el, from, to, ms = 400) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms);
// Fade in standing on the card's edge at x0 and walk to x1, ending in pose f facing d.
async function enter(X, m, x0, x1, y, d, f = F.stand, delay = 0) {
  const { C } = X, a = m.a;
  if (delay) await $(C.wait(delay));
  C.place(a, x0, y, Math.sign(x1 - x0) || d);
  C.pose(a, a.carry != null ? a.carry : F.stand, a.d);
  const seen = fade(X, a.el, 0, 1);
  if (Math.abs(x1 - x0) > 2) await $(C.walk(a, X.leg, x1));
  await $(seen);
  C.pose(a, f, d);
  return true;
}
// Walk to x1 (the card's end) and fade out there.
async function goOff(X, m, x1, delay = 0) {
  const { C } = X, a = m.a;
  if (delay) await $(C.wait(delay));
  if (Math.abs(x1 - a.x) > 2) await $(C.walk(a, X.leg, x1));
  C.pose(a, F.stand, a.d);
  return $(fade(X, a.el, 1, 0));
}
const poses = (X, list, f, d) => list.forEach((m) => X.C.pose(m.a, f, d != null ? d : m.a.d));
const mouth = (m, f) => ({ x: m.a.x + m.a.d * 16, y: m.a.y - m.a.h + 2 + (WHO[m.who].child ? 28 : 20) });
const carry = (m, f = F.carryWalk) => { m.a.carry = f; return m; };
// Laughing: shoulders shake, the child hops.
async function laughing(X, list, ms = 2200) {
  const { C, run } = X;
  list.forEach((m) => {
    if (m.who === "child") { run.fx(m.a.el.sq, [0, -9, 0, -9, 0].map((v) => ({ transform: `translateY(${v}px)` })), { duration: 1100, iterations: 2 }); }
    else bob(run, m.a, [0, -3, 0, -3, 0, -3, 0], ms);
  });
  return $(C.hold(list.map((m) => [m.a, [F.laugh, F.laugh2]]), ms, 260));
}
// Three short lines in an arc from one mouth towards another; bent by the wind, lost in fog for a while.
function marks(X, from, to) {
  const { run, p } = X, against = p.wind && to.x < from.x, ms = against ? 2300 : p.wind ? 1200 : 1500;
  const near = X.near ? X.near.card : null, ky = near && near.room != null ? near.top - near.room : (typeof KEEP !== "undefined" ? KEEP.y : 0);
  const top = Math.max(Math.min(ky, from.y - 20) + 14, Math.min(from.y, to.y) - 46), lift = Math.max(18, (from.y + to.y) / 2 - top);
  const bend = p.wind ? 40 : 0;
  [-9, 0, 9].forEach((off, i) => {
    const el = frameEl(X.S.mark, 0, 0, 0, { attrs: 'data-ls="mark"' });
    el.dataset.sfTied = "";
    run.stage.appendChild(el);
    const kf = Array.from({ length: 17 }, (_, k) => {
      const t = k / 16, s = Math.sin(Math.PI * t), h = 4 * t * (1 - t);
      const x = from.x + (to.x - from.x) * t + bend * s, y = from.y + (to.y - from.y) * t - lift * h + off * (0.3 + s);
      const t2 = Math.min(1, t + 0.04), x2 = from.x + (to.x - from.x) * t2 + bend * Math.sin(Math.PI * t2), y2 = from.y + (to.y - from.y) * t2 - lift * 4 * t2 * (1 - t2) + off * (0.3 + Math.sin(Math.PI * t2));
      const deg = (Math.atan2(y2 - y, x2 - x || 1) * 180) / Math.PI;
      const op = k === 0 || k === 16 ? 0 : p.fog && t > 0.3 && t < 0.7 ? 0.08 : 1;
      return { transform: `translate(${Math.round(x - X.S.mark.w / 2)}px,${Math.round(y - X.S.mark.h / 2)}px) rotate(${Math.round(t >= 1 ? 0 : deg)}deg)`, opacity: op };
    });
    run.fx(el, kf, { duration: ms, delay: i * 70, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  });
  return X.C.wait(ms + 200);
}
// Words said close by: three little strokes fanning from a mouth.
function talk(X, m) {
  const { run } = X, at = { x: m.a.x + m.a.d * 4, y: m.a.y - m.a.h + (WHO[m.who].child ? 29 : 21) };
  [-28, 0, 28].forEach((deg) => {
    const el = frameEl(X.S.talk, 0, 0, 0, { attrs: 'data-ls="talk"' });
    el.dataset.sfTied = "";
    run.stage.appendChild(el);
    const r = (deg * Math.PI) / 180, tf = (k) => `translate(${Math.round(at.x + m.a.d * (k + 4) * Math.cos(r) - X.S.talk.w / 2)}px,${Math.round(at.y + k * Math.sin(r) * 1.6 - X.S.talk.h / 2)}px) rotate(${m.a.d * deg}deg)`;
    run.fx(el, [{ transform: tf(4), opacity: 0 }, { transform: tf(8), opacity: 1, offset: 0.2 }, { transform: tf(10), opacity: 1, offset: 0.8 }, { transform: tf(12), opacity: 0 }], { duration: 1300, fill: "both" })
      .finished.then(() => el.remove(), () => el.remove());
  });
  return X.C.wait(1500);
}
// A thing in a hand: a fixed picture on the figure at its own facing-right place.
const held = (X, m, sp, x, y, name) => X.run.wear(m.a.el, sp, x, y, name);
const handAt = (m, col, row) => ({ x: m.a.x + m.a.d * (col * 2 + 3 - m.a.w / 2), y: m.a.y - m.a.h + 2 + row * 2 + 2 });

// ---- the scenes
// facing the other group at the other card's inner end; with one usable card,
// the screen's far edge, where the answer comes from
const towards = (P, to) => (!to ? P.s : Math.abs(to.at(16) - P.at(16)) > 8 ? Math.sign(to.at(16) - P.at(16)) : -P.s);
// The two groups that shout: near (child, girl, lad at the inner end) and far (girl at the inner end, a lad).
async function shout(X) {
  const { C, near, far, p } = X, f = fires(X.run, X, p.fire);
  const d = towards(near, far), L = legOf(near);
  X.leg = L;
  const lad = fig(X, "lad"), girl = fig(X, "girl"), child = fig(X, "child");
  const end = near.at(14);
  const gang = [child, girl, lad], spots = [near.at(96 - X.back), near.at(56 - X.back), near.at(16 - X.back / 2)];
  const fg = far ? fig(X, "fargirl") : null, fl = far ? fig(X, "farlad") : null;
  const fd = far ? towards(far, near) : -near.s;
  const all = [
    ...gang.map((m, i) => enter(X, m, end, spots[i], near.y, d, F.stand, i * 800)),
  ];
  if (far) {
    all.push(enterOn(X, fl, far, far.at(14), far.at(62), fd, 0), enterOn(X, fg, far, far.at(14), far.at(18), fd, 900));
  }
  await Promise.all(all);
  const farM = far ? [fg, fl] : [], answerAt = () => (far ? mouth(fg) : { x: near.s > 0 ? innerWidth + 16 : -16, y: near.y - 26 });
  const farAim = () => (far ? mouth(fg) : { x: near.s > 0 ? innerWidth + 16 : -16, y: near.y - 26 });
  const wait = async (list, ms) => {
    const frames = p.wind ? F.ear : p.frost ? [F.stand, F.stamp] : F.stand;
    return $(C.hold(list.map((m) => [m.a, frames]), ms, 300));
  };
  // 1-2: the lad cups his hands and shouts
  C.pose(lad.a, F.cup, d); lad.shouting = true;
  await $(C.wait(1500));
  await $(marks(X, mouth(lad), farAim()));
  C.pose(lad.a, F.stand, d); lad.shouting = false;
  // 3: a pause, the far girl answers
  await wait(gang, p.wind ? 1800 : 1200);
  if (fg) { C.pose(fg.a, F.cup, fd); fg.shouting = true; }
  await $(C.wait(800));
  if (p.wind) poses(X, gang, F.ear, d);
  await $(marks(X, answerAt(), mouth(lad)));
  if (fg) { C.pose(fg.a, F.stand, fd); fg.shouting = false; }
  // 4: the near fire laughs
  await laughing(X, [...gang, ...farM]);
  poses(X, gang, F.stand, d); poses(X, farM, F.stand, fd);
  await $(C.wait(700));
  // 5: the girl shouts next, the far lad answers
  C.pose(girl.a, F.cup, d); girl.shouting = true;
  await $(C.wait(900));
  await $(marks(X, mouth(girl), far ? mouth(fl) : farAim()));
  C.pose(girl.a, F.stand, d); girl.shouting = false;
  await wait(gang, p.wind ? 1400 : 700);
  if (fl) { C.pose(fl.a, F.cup, fd); fl.shouting = true; await $(C.wait(700)); }
  await $(marks(X, far ? mouth(fl) : answerAt(), mouth(girl)));
  if (fl) { C.pose(fl.a, F.stand, fd); fl.shouting = false; }
  await laughing(X, [...gang, ...farM], 1500);
  // 6: all lift their arms towards the other fire
  poses(X, gang, F.raise, d); poses(X, farM, F.raise, fd);
  await $(C.wait(2200));
  const out = [goOff(X, lad, end), goOff(X, girl, end, 700), goOff(X, child, end, 1500)];
  if (far) out.push(leaveOn(X, fg, far, far.at(14), 0), leaveOn(X, fl, far, far.at(14), 800));
  await Promise.all(out);
  return f;
}
// enter and leave on another card than the scene's own.
const enterOn = (X, m, P, x0, x1, d, delay) => enter({ ...X, leg: legOf(P) }, m, x0, x1, P.y, d, F.stand, delay);
const leaveOn = (X, m, P, x1, delay) => goOff({ ...X, leg: legOf(P) }, m, x1, delay);
// The narrow card: the shouter only; the marks leave over the screen's edge and come back.
async function shouter(X) {
  const { C, near, p } = X, d = near.s, edge = () => ({ x: d > 0 ? innerWidth + 16 : -16, y: near.y - 26 });
  X.leg = legOf(near);
  const lad = fig(X, "lad");
  await enter(X, lad, near.at(14), near.at(60 - X.back), near.y, d);
  C.pose(lad.a, F.cup, d); lad.shouting = true;
  await $(C.wait(1500));
  await $(marks(X, mouth(lad), edge()));
  lad.shouting = false;
  C.pose(lad.a, p.wind ? F.ear : F.stand, d);
  await $(C.wait(1400));
  await $(marks(X, edge(), mouth(lad)));
  await laughing(X, [lad]);
  C.pose(lad.a, F.raise, d);
  await $(C.wait(1800));
  await goOff(X, lad, near.at(14));
}
async function light(X) {
  const { run, C, near, far, p } = X, s = near.s;
  const f = fires(run, X, `p6`);
  X.leg = legOf(near);
  const lad = carry(fig(X, "lad"), F.outWalk), girl = fig(X, "girl"), child = fig(X, "child");
  const reachX = near.fire + s * 44, backX = near.fire + s * (FIRE_W / 2 + 2 * BODY + 14 + X.back);
  const twig = held(X, lad, X.S.twig, 31, lad.a.h - 33, "twig");
  await Promise.all([
    enter(X, lad, near.at(16), reachX, near.y, -s, F.out),
    enter(X, girl, near.at(16), near.at(16), near.y, -s, F.stand, 2200),
  ]);
  await $(C.wait(300));
  // 2: the twig to the pile's foot, left there, and back at once
  C.pose(lad.a, F.bend, -s);
  await $(C.wait(700));
  const from = handAt(lad, 18, 20);
  const foot = { x: near.fire + s * 14, y: near.y };
  twig.remove();
  const left = await $(C.toss(s < 0 ? X.S.twig : X.S.twigDown, 0, from, foot, 4, 300, { keep: true, attrs: 'data-ls="twig"' }));
  left.dataset.sfTied = "";
  X.loose.push(left);
  emberSet(run, f.near, p.snow ? "catchS" : "catch", 1500);
  lad.a.carry = null;
  C.pose(lad.a, -1, -s);
  await $(C.move(lad.a.el, [C.at(lad.a, reachX, near.y), C.at(lad.a, backX, near.y)], 1100));
  C.place(lad.a, backX, near.y, -s);
  C.pose(lad.a, F.stand, -s);
  // 3: the glow climbs, sparks rise
  await $(enter(X, child, near.at(16), near.at(56), near.y, -s));
  await $(C.wait(600));
  await $(emberSet(run, f.near, p.snow ? "growS" : "grow", 2500));
  run.fx(left, [{ opacity: 1 }, { opacity: 0 }], { duration: 1200, fill: "forwards" }).finished.then(() => left.remove(), () => left.remove());
  await $(emberSet(run, f.near, p.fire + (p.snow ? "S" : ""), 2500));
  // 4: a second glow on the far card; the child points at it
  if (f.far) await $(emberSet(run, f.far, p.fire + (p.snow ? "S" : ""), 2200));
  const d = towards(near, far);
  C.pose(child.a, F.point, d);
  C.pose(girl.a, F.stand, d);
  C.pose(lad.a, F.stand, d);
  await $(C.wait(2600));
  // the lad (nearest the fire) leaves last: the others clear the way first
  await Promise.all([goOff(X, girl, near.at(14)), goOff(X, child, near.at(14), 700), goOff(X, lad, near.at(14), 1500)]);
}
async function gather(X) {
  const { run, C, near, far, p } = X, s = near.s;
  const s2 = p.snow ? "S" : "";
  const f = fires(run, X, `p${p.level}`);
  X.leg = legOf(near);
  const lad = carry(fig(X, "lad")), child = carry(fig(X, "child"));
  const B = X.S.bundle;
  const bl = held(X, lad, B, 25, lad.a.h - 29, "bundle"), bc = held(X, child, B, 25, child.a.h - 24, "bundle");
  // both come from the inner end with their armfuls, the child first
  const childX = near.fire + s * 30, ladX = near.fire + s * 76, ladAt = near.fire + s * 30;
  const end = near.at(14), far0 = (x) => (Math.abs(end - x) > 150 ? x + s * 150 : end);
  await Promise.all([
    enter(X, child, far0(childX), childX, near.y, -s, F.carry),
    enter(X, lad, far0(ladX), ladX, near.y, -s, F.carry, 900),
  ]);
  await $(C.wait(300));
  const down = [];
  // the top of the pile as it stands
  const topY = near.y + 2 - 2 * PILE_H[p.level];
  const lay = async (m, pic, high) => {
    // arms out over the pile, the armful on the hands
    const x0 = parseFloat(pic.style.left), y0 = parseFloat(pic.style.top);
    const y1 = y0 - (m.who === "child" ? 2 : 0);
    C.pose(m.a, F.lay, m.a.d);
    m.a.carry = null;
    pic.style.left = `${x0 + 5}px`; pic.style.top = `${y1}px`;
    run.fx(pic, [{ transform: `translate(-5px,${y0 - y1}px)` }, { transform: "translate(0px,0px)" }], { duration: 350 });
    await $(C.wait(600));
    const at = { x: m.a.x + m.a.d * (x0 + 5 + B.w / 2 - m.a.w / 2), y: m.a.y - m.a.h + y1 };
    const to = { x: near.fire + m.a.d * 2, y: topY - B.h + 6 - high };
    const loose = frameEl(B, 0, to.x - B.w / 2, to.y, { attrs: 'data-ls="bundle"' });
    loose.dataset.sfTied = "";
    X.loose.push(loose);
    run.stage.appendChild(loose);
    const dx = Math.round(at.x - to.x), dy = Math.round(at.y - to.y);
    pic.remove();
    await $(run.fx(loose, [{ transform: `translate(${dx}px,${dy}px)` }, { transform: "translate(0px,0px)" }], { duration: 700, easing: "ease-in-out" }).finished);
    down.push(loose);
    await $(C.wait(300));
    C.pose(m.a, F.stand, m.a.d);
  };
  await lay(child, bc, 0);
  // the child makes room, the lad steps up to the pile
  const away = goOff(X, child, far0(childX));
  await $(C.wait(700));
  lad.a.carry = F.carryWalk;
  await $(C.walk(lad.a, X.leg, ladAt));
  C.pose(lad.a, F.carry, -s);
  await lay(lad, bl, 5);
  await $(C.wait(700));
  down.forEach((el) => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 1200, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()));
  emberSet(run, f.near, `p${Math.min(6, p.level + 1)}${s2}`, 1200);
  if (f.far) emberSet(run, f.far, `p${Math.min(6, p.level + 1)}${s2}`, 1200);
  await $(C.wait(1600));
  await Promise.all([away, goOff(X, lad, end)]);
  void far;
}
// A house door or a room on a card (at its right end, in from it by inset).
function scenery(run, X, key, card, w, h, inset, html) {
  if (propLive(X.W[key]) && X.W.on[key] === card.el) return X.W[key];
  if (propLive(X.W[key])) DECOR.retire(X.W[key]);
  X.W.on[key] = card.el;
  return (X.W[key] = run.decorate({
    id: `ls-${key}`, zone: "top-right", w, h, inset, sink: 2, pick: onCardEl(card.el),
    slide: false, draw: (box) => { box.el.innerHTML = html(); }, grow: (b) => fadeIn(b, 700), leave: fadeOut,
  }));
}
const clearScenery = (X, keep) => ["room", "door"].forEach((k) => {
  const d = X.W[k];
  if (k !== keep && propLive(d)) { X.W[k] = null; DECOR.retire(d); }
});
async function forgive(X) {
  const { run, C, st } = X, card = st.inside, P = place(card, 1);
  X.leg = legOf(P);
  if (X.near && st.mode !== "narrow") fires(run, X, `p${X.p.level}`);
  const inset = card.width >= 300 ? 70 : 20;
  scenery(run, X, "door", card, X.S.door.w, X.S.door.h, inset, () => imgHtml(X.S.door, 0, 0, { attrs: 'data-ls="door"' }));
  const doorX = card.r - inset - X.S.door.w / 2, wx = doorX - 6, mx = wx - 40;
  const her = fig(X, "oldwoman"), him = fig(X, "oldman");
  const ax = mx - 16, start = Math.max(card === (X.near && X.near.card) ? X.near.fire + 40 : card.l + 14, mx - 120);
  await enter(X, her, wx, wx, P.y, -1);
  await enter(X, him, Math.min(start, ax), ax, P.y, 1);
  // off with his cap, held at his chest; he speaks, she nods and answers
  C.pose(him.a, F.touch, 1);
  await $(C.wait(600));
  C.pose(him.a, F.cap, 1);
  await $(C.wait(800));
  await $(talk(X, him));
  await $(C.hold([[her.a, [F.nod, F.stand]]], 1400, 350));
  C.pose(her.a, F.stand, -1);
  await $(talk(X, her));
  // he steps up with his cap at his chest
  him.a.carry = F.capWalk;
  await $(C.walk(him.a, X.leg, mx));
  him.a.carry = null;
  // the handshake, his cap in the other hand
  C.pose(her.a, F.reach, -1);
  C.pose(him.a, F.capReach, 1);
  await $(C.wait(500));
  await $(C.hold([[her.a, [F.reach2, F.reach]], [him.a, [F.capReach2, F.capReach]]], 1800, 300));
  C.pose(her.a, F.stand, -1);
  C.pose(him.a, F.cap, 1);
  await $(C.wait(500));
  C.pose(him.a, F.touch, 1);
  await $(C.wait(600));
  C.pose(him.a, F.stand, 1);
  // she goes in as he walks on, behind the place she stood
  await $(fade(X, her.a.el, 1, 0, 600));
  await goOff(X, him, card.r - 14);
}
const SKY = ["#1d2a45", "#e9b9a0", "#bfe0f5", "#a9d3f0", "#c98a86", "#1d2a45"];
async function table(X) {
  const { run, C, st, p } = X, card = st.inside, P = place(card, 1);
  X.leg = legOf(P);
  if (X.near && st.mode !== "narrow") fires(run, X, `p${p.level}`);
  const rw = 150, inset = 8, x0 = card.r - inset - rw, tx = x0 + rw / 2 + 4;
  scenery(run, X, "room", card, rw, 72, inset, () => roomHtml(rw, 68, SKY[p.cell]));
  const lad = fig(X, "lad", { indoor: true }), child = fig(X, "child", { indoor: true }), girl = carry(fig(X, "girl", { indoor: true }));
  // the girl stands near the middle, the lad and the child on either side of her, behind the table
  const lx = tx - 42, cx = tx + 38, gx = tx - 14;
  const pie = held(X, girl, X.S.pieShut, 20, girl.a.h - 30, "pie");
  const T = C.actor(X.S.table, "table");
  C.place(T, tx, P.y, 1);
  T.el.style.opacity = "0";
  // the girl walks in with the pie; then the other two are there beside her
  await Promise.all([fade(X, T.el, 0, 1, 500), enter(X, girl, x0 + 14, gx, P.y, 1, F.carry)]);
  await Promise.all([enter(X, lad, lx, lx, P.y, 1), enter(X, child, cx, cx, P.y, -1)]);
  // the pie goes down on the table in her hands, unwrapped there
  await $(C.wait(600));
  // from now on it is drawn before the table, so that the cloth never cuts
  // it: taken over where it is, and set with its foot on the cloth
  const box = pie.getBoundingClientRect(), on = run.stage.getBoundingClientRect();
  const was = { x: box.left - on.left, y: box.top - on.top }, to = { x: was.x + 2, y: P.y - 13 - X.S.pieShut.h };
  const set = frameEl(X.S.pieShut, 0, to.x, to.y, { attrs: 'data-ls="pie"' });
  set.dataset.sfTied = "";
  X.loose.push(set);
  run.stage.appendChild(set);
  pie.remove();
  C.pose(girl.a, F.lay, 1);
  await $(run.fx(set, [{ transform: `translate(${was.x - to.x}px,${was.y - to.y}px)` }, { transform: "translate(0px,0px)" }], { duration: 600, easing: "ease-in-out", fill: "backwards" }).finished);
  // it rests where her hands set it, and then they let go
  await $(C.wait(600));
  const onTable = { x: to.x + X.S.pieShut.w / 2, y: to.y + X.S.pieShut.h };
  girl.a.carry = null;
  C.pose(girl.a, F.stand, 1);
  await $(C.wait(900));
  C.pose(girl.a, F.knife, 1);
  const open = frameEl(X.S.pieOpen, 0, onTable.x - X.S.pieOpen.w / 2, onTable.y - X.S.pieOpen.h, { attrs: 'data-ls="pie"' });
  open.dataset.sfTied = "";
  X.loose.push(open);
  run.stage.appendChild(open);
  run.fx(open, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "both" });
  run.fx(set, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }).finished.then(() => set.remove(), () => set.remove());
  await $(C.wait(2000));
  // a wedge for the child, both hands on it
  const cut = frameEl(X.S.pieCut, 0, onTable.x - X.S.pieCut.w / 2, onTable.y - X.S.pieCut.h, { attrs: 'data-ls="pie"' });
  cut.dataset.sfTied = "";
  X.loose.push(cut);
  run.stage.appendChild(cut);
  open.remove();
  // she steps along the table, towards the child
  await $(C.walk(girl.a, X.leg, tx));
  C.pose(girl.a, F.out, 1);
  const w = held(X, girl, X.S.wedge, 33, girl.a.h - 30, "wedge");
  await $(C.wait(800));
  C.pose(child.a, F.up, -1);
  await $(C.wait(700));
  const w2 = held(X, child, X.S.wedge, 33, child.a.h - 30, "wedge");
  await $(C.wait(500));
  w.remove();
  C.pose(girl.a, F.stand, 1);
  await $(C.wait(1000));
  C.pose(child.a, F.eat, -1);
  w2.style.left = "24px";
  w2.style.top = `${child.a.h - 28}px`;
  poses(X, [lad], F.stand, 1);
  await $(C.wait(2400));
  w2.remove();
  C.pose(child.a, F.stand, -1);
  run.fx(cut, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(() => cut.remove(), () => cut.remove());
  // the room goes with them and the table
  clearScenery(X, null);
  await Promise.all([fade(X, lad.a.el, 1, 0), fade(X, girl.a.el, 1, 0), fade(X, child.a.el, 1, 0), fade(X, T.el, 1, 0)]);
}
// Five hand in hand in a half ring (three in a short row where there is no room), and the fiddler.
async function dance(X) {
  const { run, C, st, near, far, p } = X;
  fires(run, X, p.fire);
  const card = st.dance, full = !!card;
  const P = !full || card === near.card ? near : place(card, 1);
  X.leg = legOf(P);
  const who = full ? ["oldwoman", "child", "girl", "lad", "oldman"] : ["child", "girl", "lad"];
  const gap = p.storm ? 30 : 32, n = who.length, span = gap * (n - 1), travel = p.storm ? 12 : 24;
  const fiddle = full && card.width >= 320;
  // the ring's place: between the fires the middle of the card, else in from the inner end
  const room = fiddle ? 52 : 0;
  const lo = P === near ? near.fire + (FIRE_W / 2 + 2 * BODY + 14) * near.s : null;
  const mid = P.card === near.card ? near.at(16 - X.back / 2 + travel / 2 + room + span / 2) : p.storm ? P.card.r - 30 - room - span / 2 : (P.card.l + P.card.r - room) / 2;
  const left = lo != null && near.s > 0 ? Math.max(lo, mid - span / 2) : mid - span / 2;
  const xs = who.map((_, i) => Math.round(left + i * gap));
  const lift = (i) => (full ? [0, 2, 3, 2, 0][i] : 0);
  const gang = who.map((w) => fig(X, w));
  const fid = fiddle ? fig(X, "fiddler") : null;
  const end = P.card.r - 14;
  const fidX = xs[n - 1] + travel / 2 + 46;
  // those who stand furthest from the end come in first
  const come = gang.map((m, i) => enter(X, m, end, xs[i], P.y, 1, F.stand, i * 650));
  if (fid) come.push((async () => { fid.a.carry = F.fiddle; await enter(X, fid, end, Math.min(end, fidX), P.y, -1, F.fiddle, n * 650); })());
  await Promise.all(come);
  let playing = true;
  const notes = () => {
    if (!playing || !fid || run.dead || C.halted) return;
    rise(run, run.stage, X.S.note, fid.a.x - 8, P.y - 38, { up: 26, ms: 1500 });
    run.later(700, notes);
  };
  if (fid) {
    fid.a.walk.forEach((w) => w.cancel());
    C.cycle(fid.a, F.fiddle, 2, 700, -1);
    notes();
  }
  const step = async (dir) => {
    const count = p.storm ? 2 : 4;
    for (let k = 1; k <= count; k++) {
      await Promise.all(gang.map(({ a }, i) => {
        C.pose(a, F.dance + (k % 2), 1);
        const x = a.x + dir * (travel / count), y = P.y - lift(i);
        const from = C.at(a, a.x, a.y);
        a.x = x; a.y = y;
        return $(C.move(a.el, [from, C.at(a, x, y)], 450));
      }));
      await $(C.wait(150));
    }
  };
  for (let i = 0; i < n; i++) { const a = gang[i].a; C.pose(a, F.dance, 1); const from = C.at(a, a.x, a.y); a.y = P.y - lift(i); await $(C.move(a.el, [from, C.at(a, a.x, a.y)], 120)); }
  await $(C.wait(600));
  for (let r = 0; r < 2; r++) { await step(-1); await step(1); }
  playing = false;
  for (const { a } of gang) { const from = C.at(a, a.x, a.y); a.y = P.y; C.pose(a, F.stand, 1); C.move(a.el, [from, C.at(a, a.x, a.y)], 150); }
  await $(C.wait(300));
  const out = [];
  if (fid) out.push(goOff(X, fid, end));
  for (let i = n - 1, k = 1; i >= 0; i--, k++) out.push(goOff(X, gang[i], end, k * 500));
  await Promise.all(out);
}
async function pie(X) {
  const { run, C, near, p } = X, s = near.s;
  fires(run, X, p.fire);
  X.leg = legOf(near);
  const child = fig(X, "child"), girl = carry(fig(X, "girl")), lad = fig(X, "lad");
  const end = near.at(14), cx = near.at(94 - X.back * 0.75), gx = near.at(56 - X.back * 0.75), lx = near.at(20 - X.back * 0.75);
  const S = X.S;
  const wrapped = held(X, girl, S.pieShut, 24, girl.a.h - 28, "pie");
  await enter(X, child, end, cx, near.y, s);
  await enter(X, girl, end, gx, near.y, s, F.carry);
  await enter(X, lad, lx, lx, near.y, -s, F.carry);
  // both hands on it: the lad takes the pie to hold
  C.pose(girl.a, F.carry, s);
  await $(C.wait(500));
  const from = handAt(girl, 16, 15), to = () => handAt(lad, 16, 19);
  wrapped.remove();
  const passing = await $(C.toss(S.pieShut, 0, from, to(), 2, 600, { keep: true }));
  passing.remove();
  girl.a.carry = null;
  let pic = held(X, lad, S.pieShut, 22, lad.a.h - 28, "pie");
  // she unties the knot
  C.pose(girl.a, F.reach, s);
  await $(C.wait(900));
  C.pose(girl.a, F.reach2, s);
  await $(C.wait(500));
  const open = held(X, lad, S.pieOpen, 22, lad.a.h - 30, "pie");
  pic.remove();
  pic = open;
  await $(C.wait(900));
  if (p.hot) {
    const cl = held(X, girl, S.cloth, 34, girl.a.h - 36, "cloth");
    await $(C.hold([[girl.a, [F.out, F.reach2]]], 1600, 220));
    cl.remove();
  }
  // a wedge for the child
  C.pose(girl.a, F.reach, s);
  await $(C.wait(500));
  const cut = held(X, lad, S.pieCut, 22, lad.a.h - 30, "pie");
  pic.remove();
  pic = cut;
  let w = held(X, girl, S.wedge, 33, girl.a.h - 30, "wedge");
  await $(C.wait(600));
  // she turns to the child: both hands on the wedge, then hers lets go
  C.pose(girl.a, F.out, -s);
  C.pose(child.a, F.up, s);
  await $(C.wait(900));
  const wc = held(X, child, S.wedge, 33, child.a.h - 30, "wedge");
  await $(C.wait(300));
  w.remove();
  await $(C.wait(400));
  C.pose(girl.a, F.stand, -s);
  C.pose(child.a, F.eat, s);
  wc.style.left = "24px"; wc.style.top = `${child.a.h - 28}px`;
  // the lad takes the pie into one arm and holds out the other for his
  C.pose(lad.a, F.holdOut, -s);
  pic.style.left = "8px"; pic.style.top = `${lad.a.h - 26}px`;
  C.pose(girl.a, F.reach, s);
  await $(C.wait(300));
  w = held(X, girl, S.wedge, 33, girl.a.h - 30, "wedge");
  await $(C.wait(700));
  const wl = held(X, lad, S.wedge, 33, lad.a.h - 30, "wedge");
  await $(C.wait(300));
  w.remove();
  await $(C.wait(400));
  C.pose(lad.a, F.eatHold, -s);
  wl.style.left = "24px"; wl.style.top = `${lad.a.h - 36}px`;
  // and one for herself, off the pie in his arm
  C.pose(girl.a, F.reach, s);
  await $(C.wait(500));
  w = held(X, girl, S.wedge, 33, girl.a.h - 30, "wedge");
  await $(C.wait(500));
  // they eat, turned towards the fire
  C.pose(child.a, F.eat, -s);
  C.pose(girl.a, F.eat, -s);
  w.style.left = "24px"; w.style.top = `${girl.a.h - 36}px`;
  await $(C.wait(3200));
  w.remove(); wc.remove(); wl.remove();
  poses(X, [child, girl], F.stand, -s);
  await $(C.wait(300));
  // he carries the rest off in the cloth
  C.pose(lad.a, F.carry, -s);
  pic.style.left = "22px"; pic.style.top = `${lad.a.h - 28}px`;
  lad.a.carry = F.carryWalk;
  await $(C.wait(300));
  await Promise.all([goOff(X, lad, end), goOff(X, girl, end, 700), goOff(X, child, end, 1500)]);
}
async function embers(X) {
  const { run, C, near, far } = X, s = near.s;
  fires(run, X, "embers");
  diaryMark(X.D, "embers");
  X.leg = legOf(near);
  const lad = fig(X, "lad"), x = near.at(34 - X.back);
  const log = C.actor(X.S.log, "log");
  C.place(log, x - s * 4, near.y, 1);
  log.el.style.opacity = "0";
  await $(fade(X, log.el, 0, 1, 600));
  await enter(X, lad, near.at(14), x, near.y, -s, F.stand);
  await $(C.wait(300));
  // he sits down on the log, chin on his fist
  const d = -s;
  C.pose(lad.a, F.bend, d);
  await $(C.wait(350));
  C.pose(lad.a, F.sit, d);
  await $(C.wait(7500));
  C.pose(lad.a, F.stand, d);
  await $(C.wait(400));
  await goOff(X, lad, near.at(14));
  await $(fade(X, log.el, 1, 0, 500));
}
async function hills(X) {
  const { run, C, near, far, p } = X;
  fires(run, X, "hill");
  const owl = C.actor(X.S.owl, "owl"), y = near.y - 7, x = near.fire + near.s * 16;
  owl.el.style.opacity = "0";
  C.place(owl, x, y, near.s);
  const d = towards(near, far);
  C.pose(owl, 0, d);
  await $(fade(X, owl.el, 0, 1, 900));
  await $(C.wait(1800));
  C.pose(owl, 1, d);
  await $(C.wait(1500));
  bob(run, owl, [0, -3, 0], 500);
  const to = far ? { x: far.fire, y: far.y - 26 } : { x: near.s > 0 ? innerWidth + 16 : -16, y: y - 30 };
  const el = frameEl(X.S.mark, 0, 0, 0, { attrs: 'data-ls="mark"' });
  el.dataset.sfTied = "";
  run.stage.appendChild(el);
  const from = { x: x + d * 12, y: y - 16 }, lift = Math.max(20, (from.y + to.y) / 2 - (Math.min(from.y, to.y) - 40));
  run.fx(el, arcFrames(from, to, lift, (ax, ay) => ({ transform: `translate(${Math.round(ax - 7)}px,${Math.round(ay - 3)}px)`, opacity: p.fog && Math.abs(ax - (from.x + to.x) / 2) < 40 ? 0.1 : 1 }), 16), { duration: 1900, fill: "both" })
    .finished.then(() => el.remove(), () => el.remove());
  await $(C.wait(3600));
  C.pose(owl, 0, d);
  await $(C.wait(1200));
  await $(fade(X, owl.el, 1, 0, 700));
}
// No card wide enough: along the bottom of the screen.
async function walk(X) {
  const { run, C, p } = X, vw = innerWidth, y = innerHeight - 2;
  X.leg = null;
  if (p.cell === 0) {
    await flyby(run, { sprite: X.S.owlFly, name: "owl", frames: 2, frameMs: 320, ms: Math.min(14000, 3000 + vw * 6), path: (t) => ({ u: t, yv: 76 - 8 * Math.sin(Math.PI * t) }) });
    return;
  }
  if (p.cell >= 1 && p.cell <= 3) {
    const lad = carry(fig(X, "lad")), child = carry(fig(X, "child"));
    held(X, lad, X.S.bundle, 25, lad.a.h - 29, "bundle");
    held(X, child, X.S.bundle, 25, child.a.h - 24, "bundle");
    const speed = Math.max(55, (vw + 90) / 12);
    await Promise.all([lad, child].map(async (m, i) => {
      await $(C.wait(i * 1100));
      C.place(m.a, -40, y, 1);
      m.a.el.style.opacity = "1";
      await $(C.walk(m.a, null, vw + 50, speed));
    }));
    return;
  }
  const lad = fig(X, "lad"), girl = fig(X, "girl");
  await Promise.all([enter(X, lad, -20, 22, y, 1), enter(X, girl, vw + 20, vw - 22, y, -1)]);
  C.pose(lad.a, F.cup, 1); C.pose(girl.a, F.cup, -1);
  lad.shouting = girl.shouting = true;
  await $(C.wait(1200));
  await Promise.all([$(marks(X, mouth(lad), mouth(girl))), $(marks(X, mouth(girl), mouth(lad)))]);
  lad.shouting = girl.shouting = false;
  await laughing(X, [lad, girl]);
  await Promise.all([goOff(X, lad, -20), goOff(X, girl, vw + 20)]);
}

const ACTS = { hills, gather, forgive, table, light, shout, shouter, dance, pie, embers, walk };

async function play(run, ctx) {
  const D = diaryOf(run, "lsDiary", { n: {} });
  const c = cell(ctx), n = D.n[c] || 0;
  D.n[c] = n + 1;
  if (!(await run.settle(1500))) return;
  const S = sprites(), p = planOf(ctx, n, D.st), W = run.ls || (run.ls = { on: {}, blur: {} });
  const st = stageFor(run, D), form = formOf(p.scene, st);
  const X = { back: p.storm ? STEP : 0, loose: [], run, ctx, p, S, D, W, st, look: LOOKS.of(ctx), near: place(st.near, 1), far: place(st.far, -1) };
  clearScenery(X, form === "forgive" ? "door" : form === "table" ? "room" : null);
  if (p.scene === "embers") diaryMark(D, "embers");
  await castPass(run, { legs: form === "walk" ? null : [], stand: F.stand, speed: p.storm ? 70 : 52, cycle: p.storm ? 420 : 540 }, async (C) => {
    X.C = C;
    await ACTS[form](X);
  });
  X.loose.forEach((el) => el.remove());
}

defineSeason({
  id: "lasata-secului-ro",
  name: "Lăsata Secului",
  aka: ["Lăsatul Secului", "Hodăițele", "Alimori", "Prepeleag", "Urlalia"],
  since: "0.3.7",
  cultures: ["romania"],
  region: "nationwide",
  date: DATE.orthodoxEaster(-49),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: { part: "day", weather: { condition: "clear-night", phase: "night" }, actor: { name: "lad", select: '[data-sf-actor="lad"]' } },
  internals: { ART, SCENES, sceneOf, planOf, stageOn, formOf, FIRE_STATES, F, WHO, PILE_H },
});
