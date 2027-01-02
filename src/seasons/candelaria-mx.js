// candelaria-mx: Día de la Candelaria, 2 February (the Niño Dios dressed in a white gown and carried down the street, then the uncle's tamales in the family's room)
//
// The family, the room and the nativity scene of the winter shows. The Niño
// Dios is a figurine: a pale oval without features, a long white gown; in an
// arm, on a lap, in the manger or on the shelf, never a figure of its own.
// The room is one decoration on one card; the street and the doorstep are
// cards of their own.

// ---- art: colours
const CD_PAL = {
  ...PAL, s: "#b57c52", S: "#9a6641", c: "#5a3826", m: "#7a3f34", H: "#3a2a22", G: "#c3beb8",
  A: "#c94f6d", B: "#9e3a54", C: "#3f8f7a", D: "#2f6c5c", E: "#7b5ea7", F: "#5d467f", I: "#4d6a8f", J: "#3a516e",
  M: "#8a6a45", N: "#68502f", P: "#b0503a", Q: "#86392a", R: "#d08a2e", T: "#a2681c", U: "#5f7f3a", V: "#46602a",
  j: "#3f4456", q: "#5a3d33", t: "#6b6257",
  n: "#f7f5ee", v: "#9db8dc", a: "#6a4a2a", b: "#7b4e2c", x: "#a7663f", d: "#6f3f27", l: "#c99a63",
  r: "#d63a33", u: "#3f6fd0", e: "#5f8a3c", f: "#ffd23a", g: "#ff8a1e", h: "#a4a4aa", y: "#f2c443", w: "#d4ac6c",
  1: "#b9ab92", 2: "#e0b84a", 3: "#2f5a34", 4: "#46784a", 6: "#d9d3c2", 7: "#f0dcc0", 8: "#d6b594",
  Y: "#e8d595", W: "#a98c4c", p: "#fbf1c4",
  L: "#d4d3cd", 9: "#eccaa2", i: "#dde2a4", z: "#a7b262", // (a dried husk: pale green-yellow, its shade)
};

// ---- art: one person, facing right
const PW = 32, PTOP = 10, HX = 11;
const BODY = { adult: { h: 23, torso: 8 }, child: { h: 19, torso: 5 }, small: { h: 17, torso: 4 } };
const ARM = {
  down: [[5, 12], [5, 14]], fwd: [[6, 12], [7, 14]], chest: [[7, 12], [9, 11]], carry: [[7, 12], [10, 11]], rest: [[6, 12], [8, 12]],
  pot: [[7, 13], [13, 12]], potUp: [[8, 11], [13, 10]], skirt: [[8, 11], [11, 12]], hem: [[7, 10], [10, 11]], two: [[10, 11], [12, 3]],
  wipe: [[10, 9], [9, 2]], count: [[8, 12], [11, 8]], hold: [[7, 12], [9, 13]], tHold: [[7, 11], [9, 8]], tOut: [[8, 11], [12, 10]],
  candle: [[8, 12], [11, 11]], far: [[9, 13], [14, 11]], open: [[8, 12], [9, 10]], ends: [[9, 11], [13, 9]], bothF: [[9, 12], [13, 10]], bothN: [[6, 12], [8, 10]],
};
const BACK = { down: [[1, 12], [1, 14]], carry: [[4, 13], [7, 12]], skirt: [[3, 11], [6, 11]] };
// the longest arm there is: the height of the body without the head, px
const armMax = (kind) => 2 * (BODY[kind].h - 8);
const REACH = { adult: 1, child: 0.75, small: 0.55 };
const shorten = (path, k) => path.map(([x, y]) => [x, y > 9 ? Math.round(9 + (y - 9) * k) : y]);
const stamp = (g, x, y, rows) => { const [P] = pen(g); rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") P(x + i, y + j, c); })); };
// drawn on a person: with a line round it, as on a thing by itself
function ringed(g, x, y, rows, line_ = "k") {
  const [P] = pen(g);
  rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) P(x + i + dx, y + j + dy, line_); }));
  stamp(g, x, y, rows);
}
// ---- the Niño Dios: a figurine. Sitting or held upright: a small white cap, a
// pale oval without features and nothing beside it, a long plain white gown
// that falls past its feet, with one or two soft grey folds (L).
const NINO = ["..nn..", ".nnnn.", ".9999.", ".9999.", "..99..", ".nnnn.", "nnnnnn", "nnnnnn", "nnLnnn", "nnLnnn", "nnLnLn", "nnLnLn"];
// lying: in its white cloth (the manger, and the lap before it is dressed),
// then the gown drawn down over it step by step, and at the end its cap on
const LAID_CLOTH = [".99..nnnnn...", "9999.nnnnnnn.", "9999nnnnnLnnn", "9999nnnnnLnnn", ".99.nnnnnnnn.", ".....LLLLL..."];
const LAP_W = 17, LAP_EDGE = [5, 8, 11, 14, 17]; // how far the gown reaches, stage by stage
const LAP_BODY = ["..........", "...........", "............", "............", ".........."].map((r) => r.length + 2);
const LAP_GOWN = ["nnnnnnn", "nnnnnnnnnn", "nnnnnnnnnnnn", "nnnnnLnnnnnnn", "nnnnnLLnnnnnn", "LLLL...nnnLnn", ".......nnnLnn"];
function lapArt(stage, cap) {
  const g = grid(LAP_W, 7), [P, Hl] = pen(g), edge = LAP_EDGE[stage];
  LAP_BODY.forEach((w, y) => Hl(y % 4 ? 4 : 5, Math.min(13, w), y, "n"));
  Hl(5, 9, 5, "n");
  LAP_GOWN.forEach((r, y) => [...r].forEach((c, i) => { if (c !== "." && i + 4 < edge && (y || i)) P(i + 4, y, stage && stage < LAP_EDGE.length - 1 && i + 4 === edge - 1 ? "L" : c); })); // (its hem a grey line: the cloth under it is the same white)
  for (const y of [1, 2, 3]) Hl(0, 3, y, "9");
  Hl(1, 2, 0, "9"); Hl(1, 2, 4, "9");
  if (cap) { for (const y of [1, 2, 3]) Hl(0, 1, y, "n"); P(1, 0, "n"); P(1, 4, "n"); }
  return out(g);
}
// ---- a tamal: a parcel of maize husk, drawn together and tied at one end
const PARCEL = [".YYYbY", "YWWYbYY", ".YYYbY"];
// ---- the nativity scene on its low table (the winter shows' own)
const NAT_W = 46, NAT_H = 30, MANGER_X = 18, LAID = 7;
const DONKEY = [".hh......", "..hhj....", "...jhhh..", "..jhhkhh.", ".jhhhhh66", "hhhhh..66", "hhhhh....", "hhhhh....", ".h.hh....", ".j..j...."];
const OX = ["..w..w...", "..wxxw...", ".xxxxxx..", "xkxxxxxx.", "77xxxxxxx", "77.xxxxxx", "...xxxxxx", "...x.x.xx", "...d.d.d."];
const SHEEP = [".nnn.a.", "nnnna77", "nnnn7k7", "6nn6.77", "H..H..."];
const HERDS = [
  [".nnn..", "nnnn.t", "nssk.t", ".sss.t", ".PPPPs", "PPPPPt", "PQPPPt", "PQPPPt", "PQPPPt", "PQPPPt", ".j.j.t"],
  [".HHH.", "HHsss", "Hsskt", ".ssst", ".RRRs", "TRRRt", "TRRRt", "TRRRt", ".j.jt"],
  ["..xxx.", "t.xxxx", "t.kssx", "t.sss.", "sEEEE.", "tEEEEE", "tEEEFE", "tEEEFE", "tEEEFE", "tEEEFE", "t.j.j."],
];
function nativityArt() {
  const g = grid(NAT_W, NAT_H), [P, Hl, V] = pen(g);
  for (let y = 7; y <= 19; y++) { const w = Math.min(12, (y - 5) * 3); Hl(24 - w, 24 + w, y, "H"); }
  for (let k = 0; k <= 4; k++) { Hl(24 - 3 * k - 2, 24 - 3 * k + 1, 6 + k, "b"); Hl(24 + 3 * k - 1, 24 + 3 * k + 2, 6 + k, "b"); }
  Hl(23, 25, 5, "a");
  for (const x of [12, 36]) V(x, 11, 19, "b");
  P(24, 0, "f"); Hl(23, 25, 1, "f"); Hl(21, 27, 2, "f"); Hl(23, 25, 3, "f"); P(22, 4, "f"); P(26, 4, "f"); P(24, 2, "y");
  for (let y = 20; y <= 24; y++) for (let x = 0; x < NAT_W; x++) P(x, y, (x * 3 + y * 5) % 7 < 2 ? "e" : y > 23 ? "3" : "4");
  for (let x = 2; x < NAT_W; x += 5) P(x, 19, "e");
  Hl(0, NAT_W - 1, 25, "l"); Hl(0, NAT_W - 1, 26, "b");
  for (let y = 27; y <= 29; y++) for (let x = 0; x < NAT_W; x++) P(x, y, x % 9 === 5 && y > 27 ? "8" : "7");
  stamp(g, 19, 10, [".uuu.", "uusss", "uusss", "uuuuu", "uuuuu", "uuuuu", "uuuuu", "uuuuu", "uuuuu", "uuuuu"]);
  stamp(g, 26, 9, [".ddd.", "sssdd", "sssdd", "dddMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM"]);
  stamp(g, 9, 10, DONKEY); stamp(g, 32, 11, OX);
  stamp(g, 0, 9, HERDS[0]); stamp(g, 5, 15, HERDS[1]); stamp(g, 40, 9, HERDS[2]);
  stamp(g, 10, 20, SHEEP); stamp(g, 33, 20, SHEEP.map((r) => [...r].reverse().join("")));
  Hl(20, 28, 20, "y"); Hl(18, 30, 21, "2"); Hl(17, 31, 22, "y"); Hl(17, 31, 23, "b"); Hl(18, 30, 24, "a");
  for (const [x, y] of [[17, 21], [31, 21], [22, 19], [27, 19], [19, 20]]) P(x, y, "y");
  for (const x of [20, 24, 28]) P(x, 21, "y"); for (const x of [19, 23, 27, 30]) P(x, 22, "2");
  return out(g);
}

const CAP = [".nn", "nnn", "nnn"]; // the small cap, off the head

function head(g, o, x0, y0, look) {
  const [P, Hl] = pen(g), X = (x) => x0 + x, Y = (y) => y0 + y, h = look.grey ? "G" : "H";
  const row = (a, b, y, c) => Hl(X(a), X(b), Y(y), c);
  row(1, 6, 0, h); row(0, 7, 1, h); row(0, 7, 2, h); row(2, 7, 2, "s"); P(X(2), Y(2), h);
  for (let y = 3; y <= 5; y++) { row(0, 7, y, "s"); row(0, y < 5 ? 1 : 0, y, h); }
  row(0, 6, 6, "s"); P(X(0), Y(6), "S"); row(1, 5, 7, "s");
  if (o.eyes === "shut") { Hl(X(2), X(3), Y(4), "c"); Hl(X(5), X(6), Y(4), "c"); }
  else { P(X(3), Y(4), "k"); P(X(6), Y(4), "k"); }
  if (o.mouth === "blow") { P(X(5), Y(6), "m"); P(X(5), Y(7), "m"); }
  else if (o.mouth === "smile") { P(X(3), Y(5), "m"); P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); }
  else { P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); }
  if (look.moustache) { row(1, 5, 7, "s"); row(3, 6, 5, "s"); row(3, 6, 6, "H"); if (o.mouth) row(4, 5, 7, "m"); }
  if (look.hair === "bun") { P(X(-1), Y(4), h); P(X(-1), Y(5), h); P(X(-2), Y(5), h); P(X(-1), Y(6), h); }
  if (look.hair === "braid") { for (let y = 5; y <= 10; y++) P(X(-1), Y(y), h); P(X(-1), Y(11), "r"); P(X(-2), Y(10), h); P(X(-2), Y(1), "r"); P(X(-1), Y(1), "r"); P(X(-1), Y(2), "r"); P(X(-2), Y(2), "r"); }
}
function arm(g, x0, y0, from, path, sleeve, short, hand = "s") {
  const [P] = pen(g), pts = [from, ...path], last = pts[pts.length - 1];
  for (let k = 1; k < pts.length; k++) {
    const c = short && k > 1 ? "s" : sleeve;
    line(g, x0 + pts[k - 1][0], y0 + pts[k - 1][1], x0 + pts[k][0], y0 + pts[k][1], c);
    line(g, x0 + pts[k - 1][0], y0 + pts[k - 1][1] + 1, x0 + pts[k][0], y0 + pts[k][1] + 1, c);
  }
  for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(x0 + last[0] + dx, y0 + last[1] + dy, hand);
  return [x0 + last[0], y0 + last[1]];
}
// a candle held upright, unlit: two pixels of white wax, a dark bent wick on top, a
// round foot under the fist
function taper(g, x, y) {
  const [P, Hl] = pen(g);
  stamp(g, x - 1, y - 8, [...Array(11).fill(".nL."), "nnnL"]);
  P(x, y - 9, "k"); P(x + 1, y - 10, "k");
  Hl(x - 1, x + 2, y, "s"); Hl(x - 1, x + 2, y + 1, "s");
}
// what a person holds, at (x, y) the front hand's top left
function held(g, x, y, o) {
  const [P, Hl, V] = pen(g), k = o.hold;
   if (k === "candles") { taper(g, x - 5, y); taper(g, x, y); }
  if (k === "candle") taper(g, x, y);
  if (k === "lid") { ringed(g, x - 6, y - 3, o.cloth ? LID_TIED : LID); for (const dx of [-5, 2]) Hl(x + dx, x + dx + 1, y + 1, "s"); }
  if (k === "basket") { ringed(g, x - 7, y - 2, [".yy.HH.77.y.", "yyyHHH7777yy", "xbxbxbxbxbxx", ".bxbxbxbxbx."]); P(x, y + 1, "s"); P(x + 1, y + 1, "s"); P(x - 6, y + 1, "s"); P(x - 6, y, "s"); }
  if (k === "steamer") { ringed(g, x - 7, y - 7, o.cloth ? STEAMER_CLOTH : STEAMER); for (const dx of [-7, 4]) { P(x + dx, y - 3, "s"); P(x + dx + 1, y - 3, "s"); P(x + dx, y - 2, "s"); P(x + dx + 1, y - 2, "s"); } }
  if (k === "plate") { ringed(g, x - 2, y - 2, PLATE); for (const dx of [0, 1, 4, 5]) P(x + dx, y + 1, "s"); }
  if (k === "unwrap") { ringed(g, x - 5, y - 2, ["Y..YYYY..Y", "YYYppppYYY", ".WYYYYYYW."]); P(x - 5, y, "s"); P(x + 4, y, "s"); }
  if (k === "open") { ringed(g, x - 5, y - 3, ["...pppp...", "...pppp...", "WY.pppp.YW", ".WYYYYYYW."]); P(x - 5, y, "s"); P(x + 4, y, "s"); }
  if (k === "blow") { ringed(g, x - 3, y - 2, ["YYYbY", "YWWbY", "YYYbY"]); for (const dx of [-4, 1]) { Hl(x + dx, x + dx + 1, y - 1, "s"); Hl(x + dx, x + dx + 1, y, "s"); } } // (a hand at each end)
  if (k === "bite") { ringed(g, x, y - 1, ["pp", "pp"]); P(x, y + 1, "s"); P(x + 1, y + 1, "s"); }
  if (k === "cup") { ringed(g, x - 1, y - 2, ["pppp", "TTTT", ".TT."]); P(x - 1, y, "s"); }
  if (k === "cup2") { ringed(g, x - 4, y - 2, ["pppp", "TTTT", "TTTT", ".TT."]); for (const dx of [-5, 0]) { P(x + dx, y, "s"); P(x + dx, y - 1, "s"); P(x + dx, y + 1, "s"); } }
  if (k === "fingers") { V(x, y - 4, y - 1, "s"); V(x + 3, y - 4, y - 1, "s"); }
  if (k === "count1") V(x, y - 2, y - 1, "s");
  if (k === "count2") { V(x, y - 2, y - 1, "s"); V(x + 2, y - 2, y - 1, "s"); }
  if (k === "count3") { V(x - 2, y - 2, y - 1, "s"); V(x, y - 2, y - 1, "s"); V(x + 2, y - 2, y - 1, "s"); }
  if (k === "finger") Hl(x + 2, x + 3, y, "s");
}
// the uncle's work on the doorstep, over the bowl on his knees: a husk on one
// hand; the spoon goes down into the dough, and spreads it on the husk
function spreading(g, X, Y, o, sl, short) {
  arm(g, X(0), Y(0), [2, 9], [[8, 11], [12, 12]], sl, short);
  const dip = o.work === "dip";
  ringed(g, X(13), Y(11), [o.work === "dip" ? "YYppYY" : "YppppY", "WYYWYY"], "k");
  const h = arm(g, X(0), Y(0), [5, 9], dip ? [[8, 9], [10, 7]] : [[9, 9], [13, 6]], sl, short);
  ringed(g, h[0], h[1] + 2, dip ? ["h", "h", "h", "h", "p"] : [".h", ".h", "pp"], "k");
}
// the steamer: a tall metal pot, two handles, its lid
const STEAMER = [".....kk.....", "...hhhhhh...", ".hnnhhhhhhh.", "hhkkkkkkkkhh", "..hnhhhhht..", "..hnhhhhht..", "..hnhhhhht..", "..hnhhhhht..", "..hnhhhhht..", "..hhhhhhtt..", "...tttttt..."];
// in a storm a cloth is tied over its lid
const STEAMER_CLOTH = ["....rkkr....", "..rrrrrrrr..", ".rrrrrrrrrr.", "hrrrrrrrrrrh", "..rnhhhhrr..", "..dnhhhhtd..", ...STEAMER.slice(6)];
const PLATE = ["..YYYbY..", ".nYWYbYn.", "..vvvvv.."]; // (a parcel a hand long)
// how far a body is lowered: on a seat behind the table, on a step or a chair
// beside it, halfway down
const sinkOf = (kind, o) => { const n = BODY[kind].h - 8 - BODY[kind].torso; return o.sit ? Math.max(1, n - 4) : o.step ? Math.max(1, n - 5) : o.half ? 1 : 0; };
// o: look, and the pose. o.veil: the shawl over the head. o.wind: cloth to the back.
function person(o) {
  const look = o.look, kind = look.kind, B = BODY[kind], [C, D] = look.c;
  const rows = PTOP + B.h, g = grid(PW, rows), [P, Hl, V] = pen(g);
  const dy = sinkOf(kind, o);
  const x0 = HX + (o.lean || 0), y0 = PTOP + dy;
  const X = (x) => x0 + x, Y = (y) => y0 + y, wide = kind === "adult" ? [1, 6] : [1, 5];
  const bot = 7 + B.torso, footY = rows - 1;
  const coat = o.wear === "rain" || o.wear === "storm" ? "J" : o.wear === "cold" ? "I" : o.wear === "snow" ? "I" : null;
  const sl = coat || D, hot = o.wear === "hot";
  const carried = o.fig;
  if (o.umbrella) {
    ringed(g, X(1), Y(-10), UMBRELLA.slice(0, 6).map((r) => r.replace(/k/g, ".")));
    V(X(9), Y(-4), Y(10), "k");
  }
  if (o.bk !== "none") arm(g, x0, y0, [2, 9], shorten(BACK[o.bk || "down"], REACH[kind]), sl, hot);
  const leg = look.skirt && !/^(cold|snow)$/.test(o.wear) ? "s" : "j", shoe = "k";
  if (o.sit) {
    for (let r = 2; r >= 1; r--) Hl(HX + 2, HX + 10, footY - r, look.skirt ? "q" : "j");
    Hl(HX + 10, HX + 11, footY - 1, shoe); Hl(HX + 9, HX + 11, footY, shoe);
  } else if (o.step) {
    const hip = PTOP + dy + bot;
    for (let r = 1; r <= 2; r++) Hl(HX + 2, HX + 11, hip + r, look.skirt ? "q" : "j");
    for (let y = hip + 3; y < footY; y++) Hl(HX + 9, HX + 11, y, look.skirt ? "q" : "j");
    Hl(HX + 9, HX + 12, footY, shoe);
  } else if (o.half) {
    // on the way down or up: the knees bent, both feet where they were
    [1, 2, 2, 1, 0].forEach((k, i) => { const y = PTOP + dy + bot + 1 + i; if (y < footY) { Hl(HX + 2 + k, HX + 3 + k, y, leg); Hl(HX + 4 + k, HX + 5 + k, y, leg); } });
    Hl(HX + 1, HX + 3, footY, shoe); Hl(HX + 4, HX + 6, footY, shoe);
  } else {
    const [a, b] = o.legs || [0, 0], n = footY - (PTOP + bot + 1);
    for (let i = 0; i < n; i++) { const y = PTOP + bot + 1 + i, t = n > 1 ? i / (n - 1) : 1; Hl(HX + 2 + Math.round(a * t), HX + 3 + Math.round(a * t), y, leg); Hl(HX + 4 + Math.round(b * t), HX + 5 + Math.round(b * t), y, leg); }
    Hl(HX + 1 + a, HX + 3 + a, footY, shoe); Hl(HX + 4 + b, HX + 6 + b, footY, shoe);
  }
  for (let y = 8; y <= bot + (o.sit ? 2 : 0); y++) { Hl(X(wide[0]), X(wide[1]), Y(y), C); P(X(wide[0]), Y(y), D); }
  if (look.skirt && !o.step) for (let y = bot + 1; y <= bot + (kind === "adult" ? 4 : 2) && Y(y) < footY - (o.sit ? 2 : 0); y++) { const s = y - bot > 2 ? 1 : 0; Hl(X(wide[0] - s - (o.wind && y - bot > 1 ? 3 : 0)), X(wide[1] + s), Y(y), "q"); }
  else if (!o.sit && !o.step) Hl(X(wide[0]), X(wide[1]), Y(bot), "t");
  if (!look.shawl && !coat) { P(X(3), Y(8), "n"); P(X(5), Y(8), "n"); P(X(4), Y(9), "n"); }
  if (coat) {
    for (let y = 8; y <= bot + 3 && Y(y) < footY - 1; y++) { Hl(X(wide[0] - 1), X(wide[1] + 1), Y(y), coat); P(X(4), Y(y), "k"); }
  }
  if (o.apron) { for (let y = 11; y <= bot + 4 && Y(y) < footY - 1; y++) Hl(X(3), X(wide[1]), Y(y), "6"); Hl(X(wide[0]), X(wide[1]), Y(11), "t"); }
  if (look.shawl) { Hl(X(0), X(7), Y(8), "1"); Hl(X(0), X(7), Y(9), "1"); Hl(X(1), X(4), Y(10), "1"); Hl(X(0), X(2), Y(11), "1"); P(X(0), Y(12), "1"); P(X(1), Y(12), "6"); P(X(3), Y(11), "6"); }
  head(g, o, x0 + (o.head || 0), y0 + (o.nodHead || 0), look);
  const hx = x0 + (o.head || 0), hy = y0 + (o.nodHead || 0);
  if (o.veil) {
    // the shawl over head and shoulders, the face free
    Hl(hx, hx + 7, hy - 1, "1"); Hl(hx - 1, hx + 8, hy, "1"); Hl(hx - 1, hx + 7, hy + 1, "1");
    for (let y = 2; y <= 9; y++) { Hl(hx - 2, hx + (y > 7 ? 5 : 0), hy + y, "1"); P(hx - 2, hy + y, "8"); }
  }
  if (coat && (o.wear === "rain" || o.wear === "storm") && o.hood !== false && !o.umbrella && !o.veil) {
    const c = coat;
    Hl(hx, hx + 7, hy - 1, c); Hl(hx - 1, hx + 8, hy, c); Hl(hx - 1, hx + 6, hy + 1, c);
    for (let y = 2; y <= 8; y++) Hl(hx - 1, hx, hy + y, c);
  }
  if (o.veil && (o.wear === "rain" || o.wear === "storm") && o.hoodOver) {
    Hl(hx, hx + 8, hy - 2, coat); Hl(hx - 2, hx + 9, hy - 1, coat); Hl(hx - 2, hx + 9, hy, coat);
    for (let y = 1; y <= 8; y++) Hl(hx - 3, hx - 2, hy + y, coat);
  }
  if (o.wind && (o.veil || look.shawl)) { for (let i = 1; i <= 8; i++) for (let d = 0; d < 3; d++) P(X(-1 - i), Y(6 + d + Math.round(i / 2)), d === 2 ? "8" : "1"); }
  if (o.wear === "snow") { Hl(X(-1), X(1), Y(8), "n"); Hl(X(6), X(8), Y(8), "n"); P(X(-1), Y(9), "v"); P(X(7), Y(9), "v"); if (o.veil) { Hl(hx, hx + 6, hy - 2, "n"); P(hx - 1, hy - 1, "n"); P(hx - 2, hy, "n"); P(hx + 7, hy - 1, "n"); Hl(hx - 3, hx - 2, hy + 8, "n"); Hl(hx - 3, hx - 1, hy + 9, "n"); } }
  if (o.lapStage != null) {
    // one hand draws the gown down; the other holds the small cap, and sets it on
    const col = Math.min(11, (o.smooth || LAP_EDGE[o.lapStage]) - 2), lx = X(4), ly = Y(bot - 3);
    ringed(g, lx, ly, lapArt(o.lapStage, o.cap === "on"));
    const reach = (x, y) => { for (const d of [0, 1]) line(g, X(5), Y(9 + d), x, y + d, sl); for (const [dx, dy2] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(x + dx, y + dy2, "s"); };
    // (the cap in her other hand, low at her side; it comes to the small head
    // from the side, never past her own face)
    const other = (x, y) => { line(g, X(2), Y(9), x, y, sl); Hl(x, x + 1, y, "s"); Hl(x, x + 1, y + 1, "s"); };
    if (o.cap === "hand") { ringed(g, X(0), Y(11), CAP); Hl(X(0), X(1), Y(14), "s"); }
    if (o.cap === "near") { ringed(g, X(2), Y(10), CAP); other(X(2), Y(13)); }
    if (o.touch) other(lx - 1, ly + 1);
    reach(lx + col, ly);
    return out(g);
  }
  if (o.bowl) ringed(g, X(4), Y(bot - 2), [".pppppp.", "xxxxxxxx", ".xxxxxx."]);
  if (o.work) { spreading(g, X, Y, o, sl, hot); return out(g); }
  if (o.fold) {
    // both hands close the husk over the dough
    arm(g, x0, y0, [2, 9], [[8, 12], [13, 13]], sl, hot);
    ringed(g, X(11), Y(9), PARCEL);
    arm(g, x0, y0, [5, 9], [[8, 11], [11, 12]], sl, hot);
    return out(g);
  }
  if (o.f === "none") return out(g);
  if (carried) {
    // in the crook of the arm: upright, the gown falling below the arm
    const fx = X(o.umbrella ? 5 : 8), fy = Y(7), wet = o.wear === "rain" || o.wear === "storm";
    if (!wet) {
      ringed(g, fx, fy, NINO);
      if (o.wind) { for (let i = 0; i < 6; i++) { Hl(fx - 2 - i, fx, fy + 10 - (i > 2 ? 1 : 0), "n"); P(fx - 2 - i, fy + 11 - (i > 2 ? 1 : 0), "L"); } }
      if (o.wear === "snow") for (let y = 7; y <= 10; y++) Hl(fx - 1, fx + 6, fy + y, y === 7 ? "8" : "7"); // a plain cream blanket round it
      // her shawl half round it: from her shoulder behind its back to under its arm
      if (o.veil) [0, 1, 2, 3, 4, 3].forEach((w, i) => { Hl(X(2), fx + w - 1, fy + 4 + i, "1"); P(fx + w - 1, fy + 4 + i, "8"); });
    }
    arm(g, x0, y0, [4, 9], [[5, 14], [o.umbrella ? 9 : 12, 15]], sl, hot);
    if (wet) {
      // the shawl wholly over it: a round soft shape with one fold
      const end = (i) => (!o.umbrella ? 11 : i < 4 ? 7 : 10);
      [6, 7, 8, 9, 9, 9, 9, 8, 7, 5].forEach((w, i) => Hl(X(3), X(Math.min(end(i), 2 + w)), Y(8 + i), "1"));
      line(g, X(4), Y(9), X(7), Y(16), "8");
      if (!o.umbrella) { P(X(10), Y(15), "s"); P(X(11), Y(15), "s"); P(X(10), Y(16), "s"); P(X(11), Y(16), "s"); }
    }
    if (o.umbrella) { const h = [X(9), Y(10)]; Hl(h[0] - 1, h[0], h[1], "s"); Hl(h[0] - 1, h[0], h[1] + 1, "s"); }
    return out(g);
  }
  const path = shorten(ARM[o.f || "down"], REACH[kind]), h = arm(g, x0, y0, [5, 9], path, sl, hot);
  held(g, h[0], h[1], o);
  if (o.near) arm(g, x0, y0, [2, 9], shorten(ARM[o.near], REACH[kind]), sl, hot);
  if (o.back) {
    // leaning back against the weight: the higher, the further back
    const hip = PTOP + dy + bot;
    for (let y = 0; y < hip; y++) { const k = Math.round((hip - y) * 0.24); if (k) g[y] = [...g[y].slice(k), ...Array(k).fill(".")]; }
  }
  return out(g);
}
// where the cup in a hand is: [px ahead of the middle, px above the feet]
function cupOf(kind, o) {
  const B = BODY[kind], p = shorten(ARM[o.f], REACH[kind]), ly = p[p.length - 1][1];
  return [o.hold === "cup2" ? 12 : 10, (B.h - 1 - sinkOf(kind, o) - ly - (o.hold === "cup2" ? 1 : 0)) * 2 - 2];
}

// ---- the people
const PEOPLE = {
  girl: { kind: "child", c: ["A", "B"], hair: "braid", skirt: true },
  brother: { kind: "small", c: ["C", "D"] },
  mother: { kind: "adult", c: ["E", "F"], hair: "bun", skirt: true },
  grandma: { kind: "adult", c: ["I", "J"], hair: "bun", skirt: true, grey: true, shawl: true },
  father: { kind: "adult", c: ["M", "N"] },
  uncle: { kind: "adult", c: ["P", "Q"], moustache: true },
  woman: { kind: "adult", c: ["U", "V"], hair: "bun", skirt: true },
  man: { kind: "adult", c: ["R", "T"] },
};
const POSES = {
  stand: {}, smile: { mouth: "smile" }, turn: { head: 2 }, turnBack: { head: -2 }, down: { nodHead: 2, head: 1 }, lookUp: { nodHead: -2, head: -1, mouth: "smile", f: "carry", bk: "carry", hold: "basket" }, half: { half: 1 },
  // the street
  carry: { fig: 1, bk: "none" }, brolly: { fig: 1, bk: "none", umbrella: 1 }, candles: { f: "far", near: "carry", hold: "candles" }, candle: { f: "candle", bk: "carry", hold: "candle", nodHead: 1 },
  tucked: { f: "chest", bk: "carry" }, skirt: { f: "skirt", bk: "skirt" }, basket: { f: "carry", bk: "carry", hold: "basket" },
  // the room
  free: { f: "none" }, hem: { f: "hem", hold: "finger" }, watch: { f: "far", near: "carry", hold: "candles", mouth: "smile" },
  steamer: { f: "pot", bk: "carry", hold: "steamer", back: 1, lean: -1 }, potDown: { f: "potUp", bk: "carry", hold: "steamer" },
  withLid: { f: "carry", bk: "carry", hold: "lid" }, withCup: { f: "hold", hold: "cup" },
  two: { f: "two", hold: "fingers", mouth: "smile" }, wipe: { f: "wipe" }, plate: { f: "carry", bk: "carry", hold: "plate" },
  sit: { sit: 1, f: "rest" }, sitSmile: { sit: 1, f: "rest", mouth: "smile" }, sitOut: { sit: 1, f: "tOut", mouth: "smile" },
  sitUnwrap: { sit: 1, f: "open", near: "open", hold: "unwrap", nodHead: 1 }, sitOpen: { sit: 1, f: "open", near: "open", hold: "open", mouth: "smile" }, sitBite: { sit: 1, f: "tHold", hold: "bite" },
  sitBlow: { sit: 1, f: "ends", near: "bothN", hold: "blow", mouth: "blow" }, sitSip: { sit: 1, f: "tHold", hold: "cup" }, sitSip2: { sit: 1, f: "bothF", near: "bothN", hold: "cup2" },
  sitFree: { sit: 1, f: "none" },
  // her lap
  lap0: { step: 1, lapStage: 0, nodHead: 1, cap: "hand" }, lapA: { step: 1, lapStage: 1, nodHead: 1, cap: "hand" }, lap1: { step: 1, lapStage: 2, nodHead: 1, cap: "hand" }, lapB: { step: 1, lapStage: 3, nodHead: 1, cap: "hand" },
  lap2: { step: 1, lapStage: 4, nodHead: 1, cap: "hand" }, lap2b: { step: 1, lapStage: 4, smooth: 9, nodHead: 1, cap: "hand" },
  lapCap: { step: 1, lapStage: 4, nodHead: 1, cap: "near" }, lapCap2: { step: 1, lapStage: 4, nodHead: 1, cap: "on", touch: 1 }, lap3: { step: 1, lapStage: 4, smooth: 11, mouth: "smile", nodHead: 1, cap: "on" },
  // the doorstep, the bowl always on his knees
  stepRest: { step: 1, f: "hold", bowl: 1 }, spread: { step: 1, work: "dip", bowl: 1, nodHead: 1 }, spread2: { step: 1, work: "husk", bowl: 1, nodHead: 1 },
  fold: { step: 1, fold: 1, bowl: 1, nodHead: 1 }, stepFree: { step: 1, f: "none", bowl: 1 },
  count1: { step: 1, f: "count", hold: "count1", nodHead: 1, bowl: 1 }, count2: { step: 1, f: "count", hold: "count2", nodHead: 1, bowl: 1 }, count3: { step: 1, f: "count", hold: "count3", nodHead: 1, bowl: 1 },
  look: { step: 1, f: "hold", head: -2, bowl: 1 }, sigh: { step: 1, f: "hold", nodHead: 3, head: 1, eyes: "shut", bowl: 1 },
};
const WALKS = ["stand", "carry", "brolly", "candles", "candle", "tucked", "skirt", "basket", "steamer", "plate", "lookUp", "withLid", "withCup"];
const LEGS = [[-1, 1], [0, 0]];
const NAMES = Object.keys(POSES).flatMap((n) => (WALKS.includes(n) ? [n, `${n}.w`, `${n}.w2`] : [n]));
// (the uncle's chair stands at the table's end: he sits on it from the side)
const poseOf = (who, n) => { const { sit, ...o } = POSES[n]; return who === "uncle" && sit ? { ...o, step: 1 } : POSES[n]; };
const frameOpts = (who, name) => { const [n, w] = name.split("."); return w ? { ...poseOf(who, n), legs: LEGS[w === "w" ? 0 : 1] } : poseOf(who, n); };
// what is worn: the weather (indoors only plain or hot), the street's shawl,
// the apron; "+w": the wind has hold of it
const OUTER = ["plain", "hot", "cold", "snow", "rain", "storm"];
const wearsOf = (who) => {
  const base = who === "uncle" ? [...OUTER, "apron", "apron+c"] : OUTER;
  const veiled = who === "grandma" || who === "woman" ? base.map((w) => `${w}+v`) : [];
  return [...base, ...veiled].flatMap((w) => [w, `${w}+w`]);
};
const optsOf = (who, wear) => {
  const [w, ...flags] = wear.split("+"), veil = flags.includes("v");
  return { wear: w, apron: w === "apron", wind: flags.includes("w"), veil, hoodOver: who === "grandma", cloth: flags.includes("c") || w === "storm" };
};
const personDef = (who, wear) => ({ frames: NAMES.map((n) => person({ ...frameOpts(who, n), ...optsOf(who, wear), look: PEOPLE[who] })), pal: CD_PAL });

// ---- the dog: short-haired, brown
function dog(o) {
  const g = grid(20, 13), [P, Hl, V] = pen(g);
  if (o.asleep) {
    // flat on its side, low enough for the table's underside; its flank rises with a breath
    if (o.asleep > 1) Hl(4, 9, 7, "b");
    Hl(3, 10, 8, "b"); Hl(2, 11, 9, "b"); Hl(2, 11, 10, "b"); Hl(2, 11, 11, "b"); Hl(1, 9, 12, "a"); P(1, 11, "a");
    Hl(12, 15, 8, "b"); Hl(12, 17, 9, "b"); Hl(12, 19, 10, "b"); Hl(12, 18, 11, "b"); Hl(11, 18, 12, "a");
    Hl(11, 12, 8, "c"); Hl(11, 12, 9, "c"); P(11, 10, "c"); Hl(14, 15, 10, "k"); P(19, 10, "k");
    return out(g);
  }
  Hl(4, 13, 7, "b"); Hl(3, 13, 8, "b"); Hl(3, 12, 9, "b"); const k = o.step ? 1 : 0; V(4 + k, 10, 12, "b"); V(6 - k, 10, 12, "a"); V(11 + k, 10, 12, "b"); V(13 - k, 10, 12, "a");
  if (o.sniff) {
    // the head lifted and the nose up, on the same neck
    Hl(11, 13, 6, "b"); Hl(12, 15, 5, "b"); Hl(12, 16, 4, "b"); Hl(12, 17, 3, "b"); Hl(13, 18, 2, "b"); Hl(16, 19, 1, "b");
    P(19, 1, "k"); P(15, 3, "k"); V(11, 3, 5, "c"); V(3, 5, 7, "a");
    return out(g);
  }
  for (let y = 0; y < 4; y++) Hl(12, 12 + (y > 1 ? 6 : 4), 3 + y, "b"); V(11, 4, 5, "c"); P(15, 4, "k"); P(18, 5, "k"); Hl(11, 13, 6, "b"); V(3, 5, 7, "a");
  return out(g);
}

// ---- the things
const CHAIR = ["aa.........", "aa.........", "aa.........", "aa.........", "aa.........", "aa.........", "aa.........", "aa.........", "aa.........", "xxxxxxxxxxx", "xxxxxxxxxxx", "aa.......aa", "aa.......aa", "aa.......aa", "aa.......aa"];
// the husks on the doorstep: a tall stack of pointed leaves, one husk less in each frame
const LEAF = [["...iiiiiiii..", "iiiiizzzziii.", "...zzzzzzzz.."], ["..iiiiiiii...", ".iiizzzziiiii", "..zzzzzzzz..."]];
const HUSKS = 6, LEAF_H = 2 * LEAF[0].length, STACK = Array.from({ length: HUSKS }, (_, i) => LEAF[i % 2]).flat();
const stackLess = (n) => [...Array(LEAF[0].length * n).fill("............."), ...STACK.slice(LEAF[0].length * n)];
const HEAP = [["........", "........", "....Y...", ".YWYYYW."], ["........", "...WY...", ".YYWYY..", "YWYYWYYW"]];
// clean plates, one on the other: a picture for none to five
const PLATES = [0, 1, 2, 3, 4, 5].map((n) => Array.from({ length: 6 }, (_, i) => (!n || i < 5 - n ? "........." : i === 5 ? "..vvvvv.." : (5 - i) % 2 ? ".nnnnnnn." : ".nLLLLLn.")));
const POT = STEAMER.slice(3);
// the night's heap, higher
const HEAP_BIG = ["......Y.........", "....WYYW..Y.....", "..Y.YYWYWYY..W..", ".YYWWYYYWYYWYY..", "YWYYYWYWYYYYWYW.", "WYYWWYYYWWYYYWWY"];
const LID = ["....kk....", "..hhhhhh..", "hnnhhhhhhh", "tttttttttt"];
const LID_TIED = [".r..kk..r.", ".rrrrrrrr.", "rrhhhhhhrr", "r.tttttt.r"];
// the lid on the floor, aslant against the chair: the same side view, its knob up
const LID_LEANT = ["tnh.....", "tnnh....", ".tnhh...", ".tnhhkhh", "..thhkhh", "..thhh..", "...thhh.", "...thhh.", "....thh.", "....tt.."];
const JUG_TIP = ["........", "........", "......tT", "....TTTT", "TTTTTTTT", ".TTTfTT.", "..TTTT..", "...TT..."]; // pouring to the left
const THING_ART = {
  steamer: [POT],
  steamerOpen: [["..Y.YY.Y....", ".YWYYWYYW...", ...POT], ["............", "..YYW.YW....", ...POT], ["............", "....Y..W....", ...POT]],
  lid: [LID, LID_TIED],
  lidOff: [LID_LEANT, LID_LEANT.map((r, y) => (y < 7 ? r.replace(/[nh]/g, "r") : r))],
  tongs: [["...h..h.", "...h..h.", "...h..h.", "..h..h..", "..h..h..", "...hh..."].concat([".......", ".......", "......."].map(() => "........")), ["...h..h.", "...h..h.", "..h...h.", ".h....h.", "..YYYbY.", ".YWWYbYY", "..YYYbY.", "........", "........"]],
  plate: [[".........", ".nnnnnnn.", "..vvvvv.."], PLATE, ["...pppp..", ".nnppppn.", "..vvvvv.."]],
  plates: PLATES,
  tamal: [PARCEL],
  husk: [["YYYpYYYY", ".WYYWYW."]],
  leaf: LEAF,
  heap: HEAP,
  heapBig: [HEAP_BIG],
  cup: [["....", "nnnn", "TTTT", ".TT."], ["pppp", "nnnn", "TTTT", ".TT."]],
  jug: [CLAY_JUG.map((r) => `.${r}.`), JUG_TIP, mirror(JUG_TIP)],
  speck: [["nn", "nn"]],
  nino: [NINO],
  candle: [["..f..", ".fgf.", "..g..", "..k..", ".nnn.", ".nLn.", ".nnn.", ".nnn.", ".nLn.", ".nnn.", "xxxxx"], ["..g..", ".fgf.", "..g..", "..k..", ".nnn.", ".nLn.", ".nnn.", ".nnn.", ".nLn.", ".nnn.", "xxxxx"]],
  stack: [0, 1, 2, 3, 4].map(stackLess),
  potGround: [["..Y.YY.Y....", ".YWYYWYYW...", ...POT], [".YYWYYWYY...", "YWYYWYYWY...", ...POT], ["..YWYWYYWY..", ".YYWYYWYYY..", ...POT]],
  chair: [CHAIR, mirror(CHAIR)],
};
const SLEEVES = "BDFJNQ", ARM_W = 40, ARM_H = 8; // a sleeve, px
const things = {
  ...Object.fromEntries(Object.entries(THING_ART).map(([k, f]) => [k, { frames: f.map((r) => out(r.map((x) => [...x.padEnd(Math.max(...f.flat().map((q) => q.length)), ".")]))), pal: CD_PAL }])),
  nativity: { frames: [nativityArt()], pal: CD_PAL },
  laid: { frames: [LAID_CLOTH], pal: CD_PAL },
  // a sleeve, drawn out or in to how far the hand is, and the hand at its end
  ...Object.fromEntries([...SLEEVES, "s"].map((c) => [`arm${c}`, { frames: [[c.repeat(ARM_W / 2 - 2), c.repeat(ARM_W / 2 - 2)]], pal: CD_PAL }])),
  armhand: { frames: [["ss", "ss"]], pal: CD_PAL },
  dog: { frames: [dog({ asleep: 1 }), dog({ asleep: 2 }), dog({}), dog({ step: 1 }), mirror(dog({})), mirror(dog({ step: 1 })), dog({ sniff: 1 })], pal: CD_PAL },
};
const THINGS = lazyArt(things);
const people = {}; // painted on first use, by person and wear
for (const who of Object.keys(PEOPLE)) for (const wear of wearsOf(who)) people[`${who}-${wear}`] = lazyArt({ [who]: personDef(who, wear) });
const ART = { ...things, ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => ["plain", "rain+v", "plain+v"].filter((w) => wearsOf(who).includes(w)).map((w) => [`${who}-${w}`, personDef(who, w)]))) };

// ---- which scene when: small hours, dawn, morning, afternoon, dusk, night
const SLOTS = [["turn", ["shelf"]], ["turn", ["husks"]], ["then", ["gown", "walk"]], ["then", ["walk-back", "tamales"]], ["turn", ["tamales", "table"]], ["turn", ["shelf"]]];
const sceneOf = (ctx) => SLOTS[cell(ctx)][1];
const pickScene = (ctx, n) => { const [kind, list] = SLOTS[cell(ctx)]; return list[kind === "then" ? Math.min(n, list.length - 1) : n % list.length]; };
function planOf(ctx) {
  const f = ctx.family, t = ctx.temperature;
  const storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  const wind = !rain && (windOf(ctx) >= 2 || /windy/.test(ctx.condition || ""));
  const cold = t != null ? t < 4 : ctx.band === "freezing", hot = t != null ? t >= 26 : ctx.band === "hot";
  const street = storm ? "storm" : rain ? "rain" : snow ? "snow" : cold ? "cold" : hot ? "hot" : "plain";
  return { phase: ctx.phase, rain, storm, snow, wind, fog: f === "fog", clear: f === "clear", cold, hot, cloudy: f === "cloud", street, small: cell(ctx) === 0 };
}
// what a walker wears in the street
const streetWear = (P, who) => `${P.street}${who === "grandma" || (who === "woman" && P.storm) ? "+v" : ""}${P.wind ? "+w" : ""}`;
const streetPose = (P, who, back, alone) => {
  if (who === "grandma") return "carry";
  if (who === "woman") return P.rain && !P.storm ? "brolly" : "carry";
  if (who === "man") return "basket";
  if (P.rain && (back || who === "girl")) return "tucked"; // (the candles; the boy has none on the way there)
  if (who === "girl") return back && !alone ? "candle" : "candles"; // (two candles in all)
  return back ? "candle" : "skirt";
};
// who walks, ahead first, and how far ahead of the grandmother (px)
// (on the way back the small one has both hands at his candle, a step behind)
function walkers(W, low, back) {
  const wide = !low && W >= 300, small = !low && W <= 260;
  return [...(wide ? [["woman", 88]] : []), ["girl", 46], ["grandma", 0], ...(small ? [] : [["brother", back ? -40 : -22]]), ...(wide ? [["man", back ? -86 : -72]] : [])];
}

// ---- the stage's places, from its width
const FULL = 340, LEAST = 180, ROOM = 96;
const TOP = 16; // the table's top over the floor
function placesOf(W) {
  const full = W >= FULL, l = full ? 104 : 6, ux = full ? Math.min(Math.max(300, W - 50), 330) : Math.max(134, Math.min(W - 66, 200)), r = ux + 2;
  const first = l + 34, step = (ux - 76 - first) / 4;
  const seats = full
    ? { grandma: first, girl: first + step, brother: first + 2 * step, mother: first + 3 * step, father: ux - 76, uncle: ux }
    : { girl: ux - 102, brother: ux - 74, uncle: ux };
  for (const k of Object.keys(seats)) seats[k] = Math.round(seats[k]);
  const lap = l + 26, stool = Math.min(ux + 44, W - 15);
  return {
    full, x0: 4, l, r, ux, seats, door: Math.min(W - 17, ux + 58), window: full ? ux - 82 : ux - 30, shelf: full ? l + 44 : Math.max(36, ux - 104),
    // on the table: the plates, the pot, the uncle's cup and the speck before him; beside it his chair, the lid against it
    // (serve: where he stands at the pot, its handle before him; offer: where a plate is held out to him; over: where the father sets his cup down)
    plates: ux - 58, serve: ux - 20, offer: ux - 52, over: ux - 48, pot: ux - 38, tongs: [ux - 46, TOP + 2], two: ux - 12, lift: ux - 24, cup: ux - 22, speck: ux - 11, lid: ux + 25, jug: l + 18, pour: l + 7,
    // a narrower card has the jug and his cup on a stool behind him; side: where he stands to pour
    stool: full ? null : stool, sideJug: stool - 6, sideCup: stool + 8, side: Math.max(ux, stool - 21), lap,
    // the table while the grandmother dresses the figure: shorter, and clear of them all; on a narrower card its end
    gownTable: full ? { l: lap + 124, r } : { l: lap + 118, r: Math.min(W - 2, lap + 160) }, gownSpeck: full ? ux - 11 : Math.min(W - 2, lap + 160) - 12,
    // the small hours on a narrower card: the table only where the nativity scene leaves it room
    nightTable: full ? { l, r } : W - 36 - NAT_END >= 56 ? { l: NAT_END + 6, r: W - 34 } : null,
    // the doorstep
    step: W - 70, stepPot: W - 102, stack: W - 42, stepDoor: W - 17,
  };
}
const NAT_END = 100; // where the nativity scene ends, px from the card's left

// ---- the drawing
const SET_H = 96;
const box = (x, y, w, h, style) => `<div style="position:absolute;left:${Math.round(x)}px;bottom:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;box-sizing:border-box;${style}"></div>`;
const pic = (sp, f, cx, y, attrs = "", flip = false) => frameHtml(sp, f, 0, 0, { attrs, flip, style: `left:${Math.round(cx - sp.w / 2)}px;top:auto;bottom:${Math.round(y)}px` });
const SKY = { night: "#1d2a55", dawn: "linear-gradient(#8a86c0,#f4b58a)", morning: "#a8d4f4", afternoon: "#8cc4ee", dusk: "linear-gradient(#57528e,#f09a6a)" };
const skyOf = (D) => (D.fog ? "#eef0f1" : D.rain ? "#68768f" : D.snow ? "#aab6c8" : D.cloudy ? (D.phase === "night" ? "#333d58" : "#b9c2cf") : SKY[D.phase] || SKY.afternoon);
function windowHtml(x, D) {
  const w = 30, l = x - w / 2, y = 52;
  let h = box(l, y, w, 34, `background:${skyOf(D)};border:3px solid #7a4f2c`).replace("></div>", ' data-cd="window"></div>');
  const dot = (dx, dy, s, c) => box(l + dx, y + dy, s, s, `background:${c};border-radius:${s}px`);
  if (D.clear && D.phase === "night") h += dot(7, 23, 3, "#fff") + dot(19, 14, 2, "#fff");
  if (D.clear && D.phase !== "night") h += dot(18, 20, 8, "#ffd23a");
  if (D.rain) for (const [dx, dy] of [[6, 22], [13, 8], [20, 19], [9, 6], [23, 5], [15, 24]]) h += box(l + dx, y + dy, 2, 7, "background:#cfe4ff;transform:skewX(-14deg)");
  if (D.snow) for (const [dx, dy] of [[6, 22], [13, 12], [21, 24], [9, 8], [22, 9]]) h += dot(dx, dy, 3, "#fff");
  h += box(l + w / 2 - 1, y, 2, 34, "background:#7a4f2c");
  if (D.hot) h += box(l - 7, y + 1, 7, 32, "background:rgba(190,225,245,.6);border:2px solid #7a4f2c;transform:skewY(18deg)").replace("></div>", ' data-cd="casement"></div>') + box(l + w, y + 1, 7, 32, "background:rgba(190,225,245,.6);border:2px solid #7a4f2c;transform:skewY(-18deg)");
  h += box(l, y - 4, w, 4, "background:#d9d3c2;border:1px solid #8f887a");
  if (D.snow) h += box(l, y - 1, w, 6, "background:#fff;border:1px solid #8fa4c4;border-radius:4px 4px 1px 1px");
  return h;
}
function doorHtml(x, D) {
  const open = !!D.open;
  let h = box(x - 15, 0, 30, 62, `background:${open ? skyOf(D) : "#3a2616"};border:3px solid #5a3a22;border-bottom:0`);
  if (open && D.rain) for (const [dx, dy] of [[-9, 44], [-2, 32], [4, 47], [-7, 20], [3, 12]]) h += box(x + dx, dy, 2, 8, "background:#cfe4ff;transform:skewX(-14deg)");
  h += box(x - 12, 0, 24, 59, `background:#33617f;border:2px solid #22405a;transform-origin:100% 50%;transform:scaleX(${open ? 0.2 : 1})`).replace("></div>", ` data-cd="panel" data-open="${open ? 1 : 0}"></div>`);
  if (!open) h += box(x - 8, 28, 3, 3, "background:#f2c443");
  return h;
}
const FLOOR = 10;
function floorHtml(D, W) {
  const sink = D.snow ? 3 : 0;
  let h = box(0, -sink, W, FLOOR + sink, "background:#bda583;border-top:2px solid #8f7654;border-radius:0 0 4px 4px").replace("></div>", ' data-cd="floor"></div>');
  for (let x = 20; x < W - 6; x += 26) h += box(x, -sink, 1, FLOOR + sink - 2, "background:#a58c69");
  return h;
}
const chairHtml = (x) => box(x - 8, 0, 16, 34, "border:3px solid #8a5a34;border-top-width:5px;border-bottom:0;border-radius:4px 4px 0 0").replace("></div>", ' data-cd="seat"></div>') + box(x - 5, 21, 10, 3, "background:#8a5a34");
const stoolHtml = (x) => box(x - 11, 0, 4, TOP - 3, "background:#6a4226") + box(x + 7, 0, 4, TOP - 3, "background:#6a4226") + box(x - 14, TOP - 4, 28, 4, "background:#a7663f;border:1px solid #5a3018").replace("></div>", ' data-cd="stool"></div>');
const tableIn = (w) => box(3, 0, 5, TOP - 3, "background:#6a4226") + box(w - 8, 0, 5, TOP - 3, "background:#6a4226") + box(0, TOP - 4, w, 4, "background:#a7663f;border:1px solid #5a3018");
// the shelf on the wall: the figure in its gown, a candle at each side
function shelfHtml(S, x, D) {
  let h = box(x - 30, 54, 60, 5, "background:#8a5a34;border:1px solid #4a2c16").replace("></div>", ' data-cd="shelf"></div>');
  if (D.shelf) for (const dx of [-20, 20]) h += pic(S.candle, 0, x + dx, 59, 'data-cd="candle"');
  if (D.shelf) h += pic(S.nino, 0, x, 59, 'data-cd="shelfnino"');
  return h;
}
// what stands in the room between two scenes, drawn into it
function keptHtml(S, D, Q) {
  const up = D.cap || 0, list = [
    ...(D.people || []).map((p) => [p.z, pic(people[`${p.who}-${p.wear}`]()[p.who], frameOf(p.pose), p.x, p.up + up - 2, `data-cd="still" data-who="${p.who}"`, p.d < 0)]),
    ...(D.table ? [[3, `<div data-cd="walltable" style="position:absolute;left:${D.table.l}px;bottom:${up}px;width:${D.table.r - D.table.l}px;height:${TOP}px">${tableIn(D.table.r - D.table.l)}</div>`]] : []),
    ...(D.things || []).map((t) => [t.z, pic(S[t.n], t.f, t.x, t.up + up, `data-cd="kept" data-pm="${t.n}"`)]),
  ];
  return list.sort((a, b) => a[0] - b[0]).map((i) => i[1]).join("");
}
function roomHtml(S, D, W) {
  const Q = placesOf(W);
  let h = "";
  if (D.kind === "door") {
    // the uncle's own doorway and its stone step
    h += doorHtml(Q.stepDoor, D) + box(Q.step - 14, 0, 34, 8, "background:#b9b2a4;border:1px solid #6f6a60;border-radius:2px").replace("></div>", ' data-cd="step"></div>');
    return h + keptHtml(S, D, Q);
  }
  if (!D.low) {
    h += windowHtml(Q.window, D) + doorHtml(Q.door, D) + floorHtml(D, W);
    for (const [n, x] of Object.entries(Q.seats)) if (n !== "uncle" && (D.chairs || []).includes(n)) h += chairHtml(x);
    if (D.chairs && D.chairs.length) h += pic(S.chair, 1, Q.ux + 6, 0, 'data-cd="hischair"') + (Q.stool ? stoolHtml(Q.stool) : "");
  }
  if (!(D.nat && !Q.full)) h += shelfHtml(S, Q.shelf, D); // (never behind the nativity scene)
  if (D.nat) h += pic(S.nativity, 0, Q.x0 + NAT_W + 2, 0, 'data-cd="nativity"');
  if (D.nat && D.figure) h += pic(S.laid, 0, Q.x0 + 2 + 2 * MANGER_X + LAID_CLOTH[0].length, 2 * LAID, 'data-cd="manger"');
  return h + keptHtml(S, D, Q);
}

// ---- the stage: where a scene plays
const roomOfCard = (c) => (c.room != null ? c.room : c.top - KEEP.y);
function chooseCard(run, o = {}) {
  const own = ownCard(run), need = o.room || ROOM, fit = DECOR.forPass(run.owner).filter((c) => c.el !== own && c.r - c.l >= LEAST && c.top > 0 && c.top < innerHeight * 0.92 && roomOfCard(c) >= need);
  const score = (c) => (c.r - c.l >= FULL ? 1000 : 0) + Math.min(SET_H, roomOfCard(c)) * 3 + (c.el === o.last ? 40 : 0) - (c.el === o.not ? 600 : 0) + Math.min(400, c.r - c.l) / 10 - Math.min(450, inkCost(c, c.l, c.r - c.l, 64) / 20);
  return fit.sort((a, b) => score(b) - score(a))[0] || null;
}
function makeStage(run, card, S, set) {
  const W = card ? Math.round(card.r - card.l) : Math.min(innerWidth, 560), was = run.cdRoom;
  const same = was && was.W === W && was.D.kind === set.kind && (card ? was.card && was.card.el === card.el && was.decor && !was.decor.dead && !was.decor.leaving : !was.card && was.el && was.el.isConnected);
  const at = { card, x0: card ? card.l : 0, y: card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2, fresh: !same || was.halted, halted: false };
  if (same) {
    Object.assign(was.D, set, { cap: card && card.cap ? 2 : 0 });
    Object.assign(was, at);
    was.paint();
    return was;
  }
  if (was) closeStage(run, was);
  const D = { people: [], things: [], table: false, ...set, cap: card && card.cap ? 2 : 0 }, st = (run.cdRoom = { W, D, el: null, decor: null, ...at });
  if (!card) D.low = true;
  if (card) {
    st.decor = run.decorate({
      id: "candelaria", zone: "top", inset: 0, sink: 0, h: SET_H, data: { D },
      pick: (cards) => cards.filter((c) => c.el === card.el),
      grow: (b) => fadeIn(b, 600), leave: (g) => fadeOut(g, 700),
      draw: (b) => { st.el = b.el; b.el.innerHTML = roomHtml(S, b.data.D, b.w); },
    });
    st.paint = () => { if (st.decor && !st.decor.dead) DECOR.redraw(st.decor); };
  } else {
    const el = document.createElement("div");
    el.dataset.sfFixed = "";
    el.dataset.sfDecor = "candelaria";
    el.style.cssText = `position:absolute;left:0;top:${st.y - SET_H}px;width:${W}px;height:${SET_H}px`;
    el.innerHTML = roomHtml(S, D, W);
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    st.el = el;
    st.paint = () => { el.innerHTML = roomHtml(S, D, W); };
    run.atEnd(() => (el.isConnected ? fadeOut(el, 700) : null));
  }
  st.q = (name) => { const b = st.decor ? boxesOf(st.decor)[0] : null; const root = b ? b.el : st.el; return root && root.isConnected ? root.querySelector(`[data-cd="${name}"]`) : null; };
  return st;
}
function closeStage(run, st) {
  if (st.decor) DECOR.retire(st.decor);
  else if (st.el) { const el = st.el; fadeOut(el, 700).then(() => el.remove(), () => el.remove()); }
  if (run.cdRoom === st) run.cdRoom = null;
}

// ---- the people and the things on the stage
const GIRL = { name: "girl" }; // the one the live self-test looks for
const wait = (X, ms) => $(X.C.wait(ms));
const at = (X, sx) => X.st.x0 + sx;
const roomWear = (X, who) => (who === "uncle" && X.scene !== "gown" && X.scene !== "shelf" ? "apron" : X.P.hot ? "hot" : "plain");
function actor(X, who, wear = roomWear(X, who), speed = 55) {
  const a = X.C.actor(people[`${who}-${wear}`]()[who], who, { speed, cycle: 440 });
  a.who = who; a.wear = wear;
  a.el.sq.style.opacity = 0;
  a.el.style.zIndex = 1;
  X.C.place(a, -999, X.st.y, 1);
  return a;
}
const frameOf = (name) => Math.max(0, NAMES.indexOf(name));
const pose = (X, a, name, d = a.d) => { if (!a) return; a.pose = name; a.el.dataset.pose = name; X.C.pose(a, frameOf(name), d); };
const unhide = (X, a, ms = 500) => { a.el.sq.style.opacity = 1; X.run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: ms }); };
async function go(X, a, sx, name = "stand", speed = a.speed) {
  const w = NAMES.indexOf(`${name}.w`);
  a.carry = w > 0 ? w : null;
  a.el.dataset.pose = name;
  await $(X.C.walk(a, X.L, at(X, sx), speed));
  pose(X, a, name);
  return true;
}
function settle(X, a, w) {
  X.C.place(a, at(X, w.x), X.st.y - (w.up || 0), w.d || 1);
  a.el.style.zIndex = w.z || 1;
  pose(X, a, w.pose || "stand", w.d || 1);
}
// a thing on the stage: its middle at sx, its bottom edge `up` px above the edge
function put(X, name, sx, up, f = 0, z = 4) {
  const sp = X.T[name], el = frameEl(sp, f, 0, 0, { attrs: `data-pm="${name}"` });
  if (!X.st.card) el.dataset.sfFixed = "";
  el.dataset.cd = "prop";
  el.sp = sp; el.pm = name; el.f = f;
  el.style.zIndex = z + 1;
  el.style.transform = propAt(X, el, sx, up);
  el.at = [sx, up];
  X.run.stage.appendChild(el);
  X.loose.push(el);
  return el;
}
const face = (el, f) => { el.f = f; setFrame(el, el.sp, f); };
const propAt = (X, el, sx, up) => `translate(${Math.round(at(X, sx) - el.sp.w / 2)}px,${Math.round(X.st.y - up - el.sp.h)}px)`;
function slide(X, el, sx, up, ms) {
  el.at = [sx, up];
  return $(X.C.move(el, [{ transform: el.style.transform }, { transform: propAt(X, el, sx, up) }], ms));
}
// ---- a thing in somebody's hand: one forearm is a thing of its own then (the
// pose leaves that arm out: free, sitFree, stepFree)
const sleeveOf = (a) => (a.wear === "hot" ? "s" : /^(rain|storm)/.test(a.wear) ? "J" : /^(cold|snow)/.test(a.wear) ? "J" : PEOPLE[a.who].c[1]);
// (the hand is at the thing's near edge, whichever side of him it is on)
const sideOf = (X, a, sx, d) => { const dx = sx - (a.x - X.st.x0); return Math.abs(dx) > 5 ? Math.sign(dx) : d; };
const handX = (X, a, el, sx) => sx - sideOf(X, a, sx, a.grip ? a.grip.d : a.d) * Math.max(0, el.sp.w / 2 - 5);
// (from his shoulder to the hand: level where the two are about as high, else aslant)
function armAt(X, a, hx, up) {
  const B = BODY[PEOPLE[a.who].kind], o = poseOf(a.who, String(a.pose).split(".")[0]), sh = X.st.y - a.y + (B.h - 10 - sinkOf(PEOPLE[a.who].kind, o)) * 2;
  const way = hx - (a.x - X.st.x0), e = Math.sign(way) || 1, dx = Math.max(1, Math.abs(way)), rise = up + ARM_H / 2 - sh, tilt = Math.abs(rise) > 5 ? rise : 0, len = Math.hypot(dx, tilt);
  const y = Math.round(X.st.y - up - ARM_H), turn = `rotate(${(-e * Math.asin(tilt / len) * 180 / Math.PI).toFixed(1)}deg)`;
  // (drawn from the hand back to the body: it shrinks and turns over as a hand crosses to the other side)
  return [`translate(${Math.round(at(X, hx))}px,${y}px) ${turn} scaleX(${(-e * Math.max(4, len) / ARM_W).toFixed(3)})`, `translate(${Math.round(at(X, hx) - 4)}px,${y}px) ${turn}`];
}
const armUp = (el, up) => up + Math.round(Math.max(0, el.sp.h - ARM_H) / 2);
async function moveArm(X, a, hx, up, ms) {
  const g = a.grip, to = armAt(X, a, hx, up);
  await Promise.all([g.arm, g.hand].map((el, i) => $(X.C.move(el, [{ transform: el.style.transform }, { transform: to[i] }], ms))));
}
const freeOf = (a) => (/^sit/.test(a.pose) ? "sitFree" : /^(step|spread|fold|count|look|sigh|lap)/.test(a.pose) ? "stepFree" : "free");
// (behind: the arm passes behind his body, so that it never crosses his face)
async function grasp(X, a, el, ms = 200, turn = true, behind = false) {
  const [sx, up] = el.at, d = Math.sign(sx - (a.x - X.st.x0)) || a.d, was = a.pose;
  pose(X, a, freeOf(a), turn ? d : a.d);
  const arm = put(X, `arm${sleeveOf(a)}`, 0, 0, 0, 7), hand = put(X, "armhand", 0, 0, 0, 7), from = armAt(X, a, a.x - X.st.x0 + d * 5, armUp(el, up));
  if (behind) for (const e of [arm, hand]) { e.style.zIndex = a.el.style.zIndex; a.el.before(e); }
  arm.style.transformOrigin = "0% 50%";
  hand.style.transformOrigin = "50% 50%";
  [arm, hand].forEach((e, i) => { e.style.transform = from[i]; e.dataset.sfReach = String(ARM_W); });
  a.grip = { arm, hand, d, el, was: /[Ff]ree/.test(was) ? "stand" : was };
  return moveArm(X, a, handX(X, a, el, sx), armUp(el, up), ms);
}
async function carry(X, a, el, sx, up, ms) {
  await Promise.all([slide(X, el, sx, up, ms), moveArm(X, a, handX(X, a, el, sx), armUp(el, up), ms)]);
}
async function letGo(X, a, name, ms = 180) {
  const g = a.grip;
  if (!g) return;
  await moveArm(X, a, a.x - X.st.x0 + sideOf(X, a, g.el.at[0], g.d) * 5, armUp(g.el, g.el.at[1]), ms);
  ungrip(a);
  pose(X, a, name || g.was);
}
// from a's hand to b's: they meet halfway, both hold it, then a lets go while
// b goes on with it (X.letting: the hands still on their way back)
async function pass(X, a, b, el, up, rest_) {
  const ax = a.x - X.st.x0, bx = b.x - X.st.x0, mid = (ax + bx) / 2;
  const there = carry(X, a, el, mid, up, 150); // (el.at is where they meet from here on)
  await Promise.all([there, grasp(X, b, el, 150)]);
  (X.letting = X.letting || []).push(safe(async () => { await letGo(X, a, rest_, 110); return true; }));
}
const handsBack = async (X) => { for (const l of (X.letting || []).splice(0)) await $(l); };
// a cup from the table to the mouth (in the cold in both hands), and back
const SIP = /^sitSip/;
const cupSpot = (X, a, name) => { const [dx, up] = cupOf(PEOPLE[a.who].kind, poseOf(a.who, name)); return [a.x - X.st.x0 + a.d * dx, X.st.y - a.y + up]; };
const ungrip = (a) => { if (a.grip) { a.grip.arm.remove(); a.grip.hand.remove(); a.grip = null; } };
async function lift(X, a, cup) {
  const name = X.P.cold ? "sitSip2" : "sitSip";
  await grasp(X, a, cup, 180, true, true);
  await carry(X, a, cup, ...cupSpot(X, a, name), 300);
  cup.remove();
  ungrip(a);
  pose(X, a, name);
}
async function setCup(X, a, key, sx) {
  const el = put(X, "cup", ...cupSpot(X, a, a.pose), 1, 5);
  el.key = key;
  await grasp(X, a, el, 1, true, true);
  await carry(X, a, el, sx, TOP, 300);
  await letGo(X, a, "sit");
  return el;
}
// a wisp of steam with a darker edge, so that it is seen on a white card and on the sky
function wisp(X, x, y, w, h, dx = 2, rise = 10, ms = 1500, delay = 0) {
  const el = document.createElement("div");
  el.dataset.pm = "wisp";
  if (!X.st.card) el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${h}px;opacity:0;z-index:6`;
  el.innerHTML = ["#7f92b0;stroke-width:4", "#fff;stroke-width:2"].map((c) => `<svg width="${w}" height="${h}" viewBox="0 0 10 16" style="position:absolute;left:0;top:0;fill:none;stroke-linecap:round;stroke:${c}"><path d="M5 14 C1 10 9 8 5 5 C3 3 5 2 6 2"/></svg>`).join("");
  X.run.stage.appendChild(el);
  X.run.fx(el, [{ transform: `translate(${x - w / 2}px,${y - h}px)`, opacity: 0 }, { opacity: 0.95, offset: 0.3 }, { transform: `translate(${x - w / 2 + dx}px,${y - h - rise}px)`, opacity: 0 }], { duration: ms, delay, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  return el;
}
// every cup with atole in it steams, on the table or in a hand
async function cupsSteam(X) {
  const w = X.P.cold ? 9 : 7, h = X.P.cold ? 15 : 11;
  while (!X.over) {
    for (const el of X.loose) if (el.pm === "cup" && el.f && !el.going && el.isConnected && el.style.opacity !== "0") wisp(X, at(X, el.at[0]), X.st.y - el.at[1] - 11, w, h).style.zIndex = 0;
    for (const a of X.C.actors) if (SIP.test(a.pose) && a.el.isConnected) { const [sx, up] = cupSpot(X, a, a.pose); wisp(X, at(X, sx) + a.d * 3, X.st.y - up - 10, w, h, a.d * 4).style.zIndex = 0; }
    if (!(await X.C.wait(900))) return;
  }
}
// steam over a pot or a cup until the scene ends; big: the cold's larger one
async function steam(X, sx, up, n = 1) {
  while (!X.over && !X.lidOn) {
    if (X.hush) { if (!(await X.C.wait(200))) return; continue; } // (nothing before his fingers)
    wisp(X, at(X, sx) + Math.random() * 6 - 3, X.st.y - up, 10 * n, 16 * n, 2, 12).dataset.pm = "steam";
    if (!(await X.C.wait(550))) return;
  }
}
// the cloud when the lid comes off: many thin wisps out of the pot's mouth, up
// and away from him; a few drift across his face on their way, and none stays
// on his head (x, y: from the mouth's middle, y up; px and ms)
const burst = (big) => Array.from({ length: 16 }, (_, i) => {
  const k = big ? 1.5 : 1, his = i % 4 === 2;
  return his ? { x: 4, y: 0, w: 8 * k, h: 14 * k, dx: 32, rise: 5, ms: 1100, delay: i * 110 }
    : { x: [-9, -2, 0, 4][i % 4], y: 0, w: (i % 3 ? 10 : 12) * k, h: (i % 3 ? 16 : 20) * k, dx: [-14, -5, 0, -9][i % 4], rise: 24 + (i % 3) * 5, ms: 1700, delay: i * 110 };
});
function cloud(X, sx, up, big) {
  for (const b of burst(big)) {
    const el = wisp(X, at(X, sx) + b.x, X.st.y - up - b.y, b.w, b.h, b.dx, b.rise, b.ms, b.delay);
    el.dataset.pm = "cloud";
    el.style.zIndex = 9;
  }
}
function tableEl(X, { l, r }) {
  X.tab = { l, r };
  const el = document.createElement("div");
  el.dataset.cd = "table";
  if (!X.st.card) el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${r - l}px;height:${TOP}px;z-index:3;transform:translate(${Math.round(at(X, l))}px,${Math.round(X.st.y - TOP)}px)`;
  el.innerHTML = tableIn(r - l);
  X.run.stage.appendChild(el);
  X.loose.push(el);
  return el;
}
const comeUp = (X, el, ms = 500) => { X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms }); return el; };
const fadeAway = (X, el, ms = 500) => { el.going = true; X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()); };
// What the last scene left becomes this one's, at the same place; the picture
// of it goes from the room a moment later.
async function takeOver(X) {
  const { st } = X, D = st.D, kept = D.people.length || D.things.length || D.table;
  X.old = {}; X.here = {};
  if (D.table) X.table = tableEl(X, D.table);
  for (const t of D.things) { const el = put(X, t.n, t.x, t.up, t.f); el.style.zIndex = t.z; X.old[`${t.n}@${t.key}`] = el; el.key = t.key; }
  for (const p of D.people) {
    const a = (X.here[p.who] = actor(X, p.who, p.wear));
    X.C.place(a, at(X, p.x), st.y - p.up, p.d);
    a.el.style.zIndex = p.z;
    a.el.sq.style.opacity = 1;
    pose(X, a, p.pose, p.d);
  }
  if (!kept) return;
  await wait(X, 140);
  Object.assign(D, { people: [], things: [], table: false });
  st.paint();
}
// The scene is over: everybody and everything stays, drawn into the room.
async function rest(X) {
  const { st } = X, D = st.D;
  for (const a of X.C.actors) if (a.grip) await letGo(X, a, /^sit/.test(a.pose) ? "sit" : "stand");
  await wait(X, 300);
  if (X.C.halted || X.run.dead) return;
  X.over = true;
  D.people = X.C.actors.filter((a) => !a.gone && +a.el.sq.style.opacity !== 0).map((a) => ({ who: a.who, wear: a.wear, pose: a.pose, d: a.d, x: a.x - st.x0, up: st.y - a.y, z: +a.el.style.zIndex }));
  D.things = X.loose.filter((el) => el.isConnected && el.sp && !el.going && !/^arm/.test(el.pm)).map((el) => ({ n: el.pm, key: el.key || "", f: el.f, x: el.at[0], up: el.at[1], z: +el.style.zIndex }));
  D.table = X.table ? X.tab : false;
  X.rested = true;
  st.paint();
  await wait(X, 160);
}
// a thing the scene needs: kept from the last one, or faded in now
function have(X, key, name, sx, up = TOP, f = 0, z = 4) {
  let el = X.old[`${name}@${key}`];
  if (el) { delete X.old[`${name}@${key}`]; if (f != null) face(el, f); el.style.zIndex = z + 1; el.at = [sx, up]; el.style.transform = propAt(X, el, sx, up); return el; }
  el = comeUp(X, put(X, name, sx, up, f || 0, z));
  el.key = key;
  return el;
}
const clearOld = (X) => { for (const el of Object.values(X.old)) fadeAway(X, el); X.old = {}; };
// how high each sits, so that the mouth is over the table
const RAISE = { grandma: 8, mother: 8, father: 8, uncle: 0, girl: 11, brother: 11 };
const seated = (X, who, d = 1, p = "sit") => {
  const old = X.here[who], a = old || (X.here[who] = actor(X, who));
  if (old && /^sit/.test(old.pose)) return old; // (as the last scene left them)
  settle(X, a, { x: X.Q.seats[who], up: RAISE[who], d, pose: p, z: who === "uncle" || who === "brother" ? 2 : 1 }); // (what the small one holds is before his neighbours)
  if (+a.el.sq.style.opacity === 0) unhide(X, a);
  return a;
};
// down on his chair and up again, in steps, his feet where they are
async function getUp(X, u) { pose(X, u, "half", -1); await wait(X, 260); pose(X, u, "stand", -1); await wait(X, 120); }
async function getDown(X, u, name) { pose(X, u, "half", -1); await wait(X, 260); pose(X, u, name, -1); }
const CUP = -13, DISH = 1, PILE = 14; // at each place: the cup, the plate, the husks
const heapAt = (X, n, f) => have(X, `heap-${n}`, "heap", X.Q.seats[n] + PILE, TOP - 2, f, 5);

// ---- the scenes
// the room by night, the dog asleep under the table, behind its legs
async function shelf(X) {
  const { Q, P } = X, t = P.small ? Q.nightTable : { l: Q.l, r: Q.r };
  for (const a of Object.values(X.here)) { a.gone = true; a.el.sq.style.opacity = 0; }
  if (!X.table && t) X.table = comeUp(X, tableEl(X, t));
  // (under the table, never at the nativity scene)
  const lies = P.small ? Math.min(Math.max(NAT_END + 26, t ? (t.l + t.r) / 2 : 0), X.st.W - 24) : Q.l + 96;
  const doggo = have(X, "dog", "dog", lies, 0, 0, 1);
  const heap = P.small ? null : have(X, "heap-big", "heapBig", Q.l + 62, TOP, 0, 4);
  if (t) have(X, "speck", "speck", P.small && !Q.full ? t.r - 8 : Q.speck, TOP - 2, 0, 4);
  clearOld(X);
  const breathe = async (ms) => { for (let i = 0; i < ms; i += 1100) { face(doggo, doggo.f ? 0 : 1); await wait(X, 1100); } };
  if (P.small) await breathe(9900);
  else {
    await breathe(3300);
    // up, and round to the end of the heap: a sniff up at the husks
    face(doggo, 5);
    await slide(X, doggo, Q.l + 24, 0, 1200);
    for (let i = 0; i < 4; i++) { face(doggo, 6); await wait(X, 550); face(doggo, 2); await wait(X, 250); }
    face(doggo, 3);
    await slide(X, doggo, lies, 0, 1200);
    face(doggo, 0);
    await breathe(2200);
  }
  return rest(X);
}

// dawn on the uncle's doorstep: one more tamal, and a long way to go
async function husks(X) {
  const { Q, P, st } = X, was = X.here.uncle;
  const u = was || (X.here.uncle = actor(X, "uncle", `${P.street === "plain" ? "apron" : P.street}`));
  settle(X, u, { x: Q.step, up: 0, d: -1, pose: "stepRest", z: 2 });
  if (!was) unhide(X, u);
  const pot = have(X, "pot", "potGround", Q.stepPot, 0, null, 0), stack = have(X, "stack", "stack", Q.stack, 0, null, 4);
  await wait(X, 900);
  // one husk off the stack behind him: it is one lower then
  const top = (HUSKS - stack.f) * LEAF_H;
  const husk = put(X, "leaf", Q.stack, top - LEAF_H, stack.f % 2, 5);
  face(stack, Math.min(stack.f + 1, 4));
  await grasp(X, u, husk, 350, false, true);
  await carry(X, u, husk, Q.stack - 2, top + 2, 350);
  husk.style.zIndex = u.el.style.zIndex; u.el.before(husk); // (behind his back to the other hand)
  await carry(X, u, husk, Q.step + 6, 10, 450);
  husk.remove();
  ungrip(u);
  for (let i = 0; i < 8; i++) { pose(X, u, i % 2 ? "spread2" : "spread"); await wait(X, 420); }
  pose(X, u, "fold");
  await wait(X, 1000);
  const parcel = put(X, "tamal", Q.step - 20, 20, 0, 5);
  await grasp(X, u, parcel, 1, true, true);
  await carry(X, u, parcel, Q.stepPot + 6, 28, 450);
  parcel.style.zIndex = 0; // (down behind the rim)
  await carry(X, u, parcel, Q.stepPot, 14, 300);
  parcel.remove();
  face(pot, Math.min(pot.f + 1, 2));
  await letGo(X, u, "stepRest", 250);
  await wait(X, 400);
  for (const n of ["count1", "count2", "count3"]) { pose(X, u, n); await wait(X, 600); }
  pose(X, u, "look");
  await wait(X, 1300);
  pose(X, u, "sigh");
  for (let i = 0; i < 2; i++) { breathOut(X, u, 0); await wait(X, 800); }
  pose(X, u, "stepRest");
  await wait(X, 900);
  return rest(X);
}

// the figure dressed on her lap
async function gown(X) {
  const { Q } = X;
  const gx = Q.lap;
  if (Q.gownTable && !X.table) { X.table = comeUp(X, tableEl(X, Q.gownTable)); have(X, "speck", "speck", Q.gownSpeck, TOP - 2, 0, 4); }
  const g = (X.here.grandma = actor(X, "grandma"));
  have(X, "chair", "chair", gx - 2, 0, 0, 0);
  settle(X, g, { x: gx, d: 1, pose: "lap0", z: 4 });
  const girl = (X.here.girl = actor(X, "girl")), boy = (X.here.brother = actor(X, "brother"));
  settle(X, girl, { x: gx + 98, d: -1, pose: "watch", z: 5 });
  settle(X, boy, { x: gx + 54, d: -1, pose: "stand", z: 5 });
  for (const a of [g, girl, boy]) unhide(X, a);
  await wait(X, 1500);
  // the gown, drawn down over it little by little
  for (const n of ["lapA", "lap1", "lapB", "lap2"]) { pose(X, g, n); await wait(X, 850); }
  for (let i = 0; i < 4; i++) { pose(X, g, i % 2 ? "lap2" : "lap2b"); await wait(X, 450); }
  // her other hand brings the small cap, and sets it on
  pose(X, g, "lapCap");
  await wait(X, 900);
  pose(X, g, "lapCap2");
  await wait(X, 1000);
  pose(X, g, "lap3");
  await wait(X, 900);
  await go(X, boy, gx + 45, "stand", 20);
  pose(X, boy, "hem", -1);
  await wait(X, 2200);
  pose(X, girl, "watch", -1);
  await wait(X, 2200);
  return rest(X);
}

// a breath in the cold: from beside the mouth, travelling ahead of the walker
function breathOut(X, a, speed) {
  const p = actorAt(a.el);
  if (!p) return;
  const kind = PEOPLE[a.who].kind, o = POSES[String(a.pose).split(".")[0]] || {}, up = (BODY[kind].h - 7 - sinkOf(kind, o) - (o.nodHead || 0)) * 2;
  const el = document.createElement("div");
  el.dataset.pm = "breath";
  if (!X.st.card) el.dataset.sfFixed = "";
  el.style.cssText = "position:absolute;left:0;top:0;width:10px;height:6px;box-sizing:border-box;background:#fff;border:1px solid #7f92b0;border-radius:4px;opacity:0;z-index:0";
  X.run.stage.appendChild(el);
  // (over the head of the figure she carries, and ahead at the walker's pace)
  const x = p.x + p.d * ((o.head || 0) * 2 + (speed ? 26 : 15)) - 5, y = p.y - up - (o.fig ? 15 : 5), dx = p.d * (10 + speed * 0.95);
  X.run.fx(el, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: `translate(${x + dx}px,${y - 5}px)`, opacity: 0 }], { duration: 900, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// fog lying on the street where they come out of it and where they go
function fogBank(X, sx) {
  const el = document.createElement("div");
  el.dataset.pm = "fogbank";
  if (!X.st.card) el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${FOG}px;height:66px;z-index:0;transform:translate(${Math.round(at(X, sx) - FOG / 2)}px,${Math.round(X.st.y - 64)}px);background:radial-gradient(closest-side at 50% 62%,rgba(238,241,244,.95),rgba(226,231,237,.7) 55%,rgba(214,221,230,0))`;
  X.run.stage.appendChild(el);
  X.loose.push(el);
  return comeUp(X, el, 700);
}
const FOG = 130;
// each sets off when the one before has really gone so far (px): on a busy
// page a clock alone would bring them into each other
async function follow(X, prev, from, px) {
  if (!prev) return;
  for (;;) {
    const p = prev.off ? actorAt(prev.el) : null;
    if (prev.gone || (p && Math.abs(p.x - from) >= px)) return;
    await wait(X, 40);
  }
}
// the walk to church and back: along one card, in at one end, out at the other
async function walk(X) {
  const { st, Q, P } = X, back = X.scene === "walk-back", low = !st.card, dir = back ? 1 : -1;
  const list = walkers(st.W, low, back), lead = list[0][1], spread = lead - list[list.length - 1][1];
  const from = dir < 0 ? st.W - 14 : 14, to = dir < 0 ? 14 : st.W - 14;
  const speed = Math.max(28, Math.min(200, (st.W - 28 + spread) / (back ? 10.5 : 15.5)));
  X.run.stage.dataset.cdWalk = list.map((m) => m[0]).join(" ");
  const alone = !list.some(([who]) => who === "brother");
  // (all painted before the first one starts)
  const cast_ = list.map(([who, off]) => ({ who, off, a: actor(X, who, streetWear(P, who), speed) }));
  const banks = P.fog ? [from, to].map((x) => fogBank(X, x)) : [];
  const ms = (Math.abs(to - from) / speed) * 1000, fade = Math.min(P.fog ? ((FOG * 0.7) / speed) * 1000 : 500, ms / 3);
  const one = async ({ who, off, a }, i) => {
    await follow(X, i && cast_[i - 1].a, at(X, from), i && cast_[i - 1].off - off);
    const name = streetPose(P, who, back, alone);
    a.el.style.zIndex = who === "brother" ? 4 : who === "grandma" ? 3 : 2; // (his hand lies on her skirt)
    // (at his exact distance behind the one before, however late the page is)
    const p = i && !cast_[i - 1].a.gone && actorAt(cast_[i - 1].a.el);
    X.C.place(a, p ? p.x - dir * (cast_[i - 1].off - off) : at(X, from), st.y, dir);
    a.off = true;
    X.run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1, offset: fade / ms }, { opacity: 1, offset: 1 - fade / ms }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => { a.el.sq.style.opacity = 0; }, () => {});
    if (P.cold || P.snow) safe(async () => { for (await wait(X, 500); !a.gone; ) { breathOut(X, a, speed); await wait(X, 1300); } });
    if (who === "man" && P.rain) {
      // he looks up at the rain and smiles, walking on, his basket in his arms
      const look = async () => { await wait(X, 1800); if (a.carry != null) { a.carry = NAMES.indexOf("lookUp.w"); X.C.pose(a, -1, dir); a.el.dataset.pose = "lookUp"; } };
      safe(look);
    }
    await go(X, a, to, name, speed);
    a.gone = true;
    a.el.sq.style.opacity = 0;
  };
  await Promise.all(cast_.map(one));
  banks.forEach((b) => fadeAway(X, b, 500));
  if (banks.length) await wait(X, 550);
}
// on no wide card the uncle walks the bottom edge with the steamer, the
// children behind him with plates
async function parade(X) {
  const { st, P } = X, dir = -1, k = P.cold ? 1.5 : 1, list = [["uncle", 0, "steamer"], ["girl", -40, "plate"], ["brother", -82, "plate"]];
  const speed = Math.max(28, (st.W + 40) / 14);
  const cast_ = list.map(([who, off, name]) => [off, name, actor(X, who, who === "uncle" && P.street === "plain" ? "apron" : P.street, speed), who]);
  await Promise.all(cast_.map(async ([off, name, a, who], i) => {
    await follow(X, i && cast_[i - 1][2], at(X, st.W - 14), i && cast_[i - 1][0] - off);
    X.C.place(a, at(X, st.W - 14), st.y, dir);
    a.off = true;
    const ms = ((st.W - 28) / speed) * 1000, fade = 500 / ms;
    X.run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1, offset: fade }, { opacity: 1, offset: 1 - fade }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => { a.el.sq.style.opacity = 0; }, () => {});
    // (out of the pot, a little behind it on its way; none once he goes)
    if (who === "uncle") safe(async () => { while (!a.gone && !X.over) { const p = actorAt(a.el); if (p && Math.abs(p.x - at(X, 14)) > speed * 1.3) wisp(X, p.x + dir * 20, p.y - 38, 8 * k, 14 * k, dir * speed * 0.8, 12, 1000).dataset.pm = "steam"; await wait(X, 260); } });
    await go(X, a, 14, name, speed);
    a.gone = true;
    a.el.sq.style.opacity = 0;
  }));
}

// the family at the table, everything where tamales and table both have it
function setting(X) {
  const { Q } = X, names = Object.keys(Q.seats).filter((n) => n !== "uncle"), kept = !!X.table;
  if (!X.table) X.table = comeUp(X, tableEl(X, { l: Q.l, r: Q.r }));
  const M = {}, S = { M, names, kept, plates: {}, cups: {} };
  for (const n of names) M[n] = seated(X, n);
  S.speck = have(X, "speck", "speck", Q.speck, TOP - 2, 0, 6);
  for (const n of names) if (X.old[`plate@${n}`]) S.plates[n] = have(X, n, "plate", Q.seats[n] + DISH, TOP, null);
  for (const key of Object.keys(X.old)) if (/^cup@/.test(key)) { const n = key.slice(4), el = X.old[key]; S.cups[n] = have(X, n, "cup", el.at[0], TOP, null, 5); }
  S.jug = have(X, "jug", "jug", Q.stool ? Q.sideJug : Q.jug, TOP, 0, Q.stool ? 0 : 4); // (on the stool: behind whoever walks past)
  return S;
}
const cupAt = (X, n) => (n === "uncle" ? X.Q.cup : n === "grandma" ? X.Q.pour : X.Q.seats[n] + CUP);
// whoever holds a cup sets it down
const cupsDown = (X, S, list) => Promise.all(list.filter((n) => X.here[n] && SIP.test(X.here[n].pose)).map(async (n) => { S.cups[n] = await setCup(X, X.here[n], n, cupAt(X, n)); pose(X, X.here[n], "sit", n === "uncle" ? -1 : 1); }));
// clean plates go from hand to hand to the pot, one on the other
async function gather(X, S) {
  const { Q } = X, { M, names } = S;
  let pile = null;
  for (const [i, n] of names.entries()) {
    const own = S.plates[n];
    if (!pile) { pile = put(X, "plates", own.at[0], TOP, 1, 5); await grasp(X, M[n], pile, 120); } else { await carry(X, M[n], pile, Q.seats[n] + DISH, TOP, 110); face(pile, i + 1); }
    own.remove();
    const next = M[names[i + 1]];
    if (!next) break;
    await carry(X, M[n], pile, (Q.seats[n] + next.x - X.st.x0) / 2, TOP + 2, 110);
    await grasp(X, next, pile, 90);
    await letGo(X, M[n], "sit", 70);
  }
  const last = M[names[names.length - 1]];
  await carry(X, last, pile, Q.plates, TOP, 200);
  await letGo(X, last, "sit");
  pile.key = "pile";
  S.plates = {};
  return pile;
}
// the closed pot with its lid, as he holds it or has just set it down
function closedPot(X) {
  const { Q, P } = X, pot = put(X, "steamer", Q.pot, TOP, 0, 4), lid = put(X, "lid", Q.pot, TOP + 16, P.storm ? 1 : 0, 5);
  pot.key = "pot"; lid.key = "lid";
  return [pot, lid];
}
// the cup he has taken up goes along in his hand, and to his place on the table
async function bringCup(X, u, cup) {
  const { Q } = X;
  await carry(X, u, cup, ...cupSpot(X, { ...u, d: Math.sign(cup.at[0] - (u.x - X.st.x0)) }, "withCup"), 300);
  ungrip(u);
  pose(X, u, "withCup", u.d);
  cup.style.opacity = 0;
  await go(X, u, Q.ux, "withCup", 50);
  cup.at = cupSpot(X, u, "withCup"); cup.style.transform = propAt(X, cup, ...cup.at);
  cup.style.opacity = 1;
  cup.style.zIndex = 6;
  await grasp(X, u, cup, 1);
  pose(X, u, "free", -1);
  await carry(X, u, cup, Q.cup, TOP, 350);
  await letGo(X, u, "stand");
  pose(X, u, "stand", -1);
}
const LID_HELD = [8, 20]; // the lid in his hands: its middle before him, its bottom over his feet
// the heart: the uncle pays
async function tamales(X) {
  const { Q, P, st } = X;
  if (!st.card) return parade(X);
  const full = Q.full, again = !!X.here.uncle, S = setting(X), { M, names } = S, wearU = P.storm ? "apron+c" : "apron";
  // a cup at each place: some have theirs already, two wait for the jug
  if (!S.kept) for (const n of names) S.cups[n] = have(X, n, "cup", full && n === "girl" ? Q.pour : full && n === "grandma" ? Q.seats.girl + CUP : cupAt(X, n), TOP, full && /^(girl|grandma)$/.test(n) ? 0 : 1, 5);
  if (Q.stool && !again) S.cups.uncle = have(X, "uncle", "cup", Q.sideCup, TOP, 0, 0);
  let pile = null, gathering = null;
  safe(() => cupsSteam(X));
  if (again) {
    // he puts the lid back on the empty pot, takes it out, and comes back with a full one
    let u = X.here.uncle;
    u.el.style.zIndex = 2;
    await cupsDown(X, S, [...names, "uncle"]);
    await getUp(X, u);
    const open = have(X, "pot", "steamerOpen", Q.pot, TOP, null, 4), off = have(X, "lid", "lidOff", Q.lid, 0, null, 0);
    const ton = X.old["tongs@tongs"];
    await grasp(X, u, off, 300);
    await carry(X, u, off, Q.ux + LID_HELD[0], 12, 250);
    ungrip(u); off.remove();
    pose(X, u, "withLid", 1);
    await go(X, u, Q.serve, "withLid", 50);
    const lid = put(X, "lid", Q.serve - LID_HELD[0], LID_HELD[1], P.storm ? 1 : 0, 5);
    await grasp(X, u, lid, 1, true, true);
    await carry(X, u, lid, Q.pot - 4, TOP + 24, 350);
    X.lidOn = true;
    await carry(X, u, lid, Q.pot, TOP + 22, 150);
    if (ton) { fadeAway(X, ton, 150); delete X.old["tongs@tongs"]; } // (under the lid)
    await wait(X, 150);
    const [pot, top] = closedPot(X);
    open.remove();
    top.style.opacity = 0;
    await carry(X, u, lid, Q.pot, TOP + 16, 120);
    await letGo(X, u, "stand", 120);
    lid.remove(); top.style.opacity = 1;
    await go(X, u, Q.lift, "stand", 50);
    pose(X, u, "potDown", -1);
    pot.remove(); top.remove();
    await wait(X, 300);
    gathering = safe(async () => { pile = await gather(X, S); return true; });
    await door(X, true);
    await go(X, u, Q.door, "steamer", 45);
    X.run.fx(u.el.sq, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
    await wait(X, 320);
    u.el.sq.style.opacity = 0;
    u.el.remove();
    X.C.actors.splice(X.C.actors.indexOf(u), 1);
    delete X.here.uncle;
    await $(gathering);
  } else {
    pile = S.kept && Object.keys(S.plates).length ? null : have(X, "pile", "plates", Q.plates, TOP, names.length, 4);
    if (!pile) pile = await gather(X, S);
  }
  await wait(X, 500);
  // 1: the door opens, and he comes in with the pot, leaning back
  await door(X, true);
  const u = (X.here.uncle = actor(X, "uncle", wearU, 30));
  u.el.style.zIndex = 2;
  X.C.place(u, at(X, Q.door - 2), st.y, -1);
  pose(X, u, "steamer", -1);
  unhide(X, u, 220);
  await wait(X, 1100);
  await go(X, u, Q.lift, "steamer", 32);
  pose(X, u, "steamer", -1);
  await door(X, false);
  // 2: on the table, before him; at his place he taps the white speck, and shakes his head
  pose(X, u, "potDown", -1);
  await wait(X, 450);
  const [pot, lid] = closedPot(X);
  pose(X, u, "stand", -1);
  await wait(X, 200);
  await go(X, u, Q.ux, "stand", 50);
  await grasp(X, u, S.speck, 250);
  for (let i = 0; i < 2; i++) { await moveArm(X, u, Q.speck, TOP + 9, 220); await moveArm(X, u, Q.speck, TOP + 1, 220); }
  await wait(X, 300);
  await letGo(X, u, "stand");
  for (let i = 0; i < 2; i++) { pose(X, u, "turn", -1); await wait(X, 260); pose(X, u, "turnBack", -1); await wait(X, 260); }
  await go(X, u, Q.serve, "stand", 50);
  if (P.hot) { pose(X, u, "wipe", -1); await wait(X, 1000); pose(X, u, "stand", -1); }
  // 3: close to the pot he lifts the lid, and a cloud of steam rises out of it;
  // then he takes the lid to his chair and leans it there
  await grasp(X, u, lid, 250, true, true);
  await carry(X, u, lid, Q.pot, TOP + 23, 250);
  const open = put(X, "steamerOpen", Q.pot, TOP, 0, 4), tongs = comeUp(X, put(X, "tongs", ...Q.tongs, 0, 3), 150);
  pot.remove();
  open.key = "pot"; tongs.key = "tongs";
  cloud(X, Q.pot, TOP + 20, P.cold);
  await carry(X, u, lid, Q.pot - 6, TOP + 25, 200);
  X.lidOn = false;
  safe(() => steam(X, Q.pot, TOP + 22, P.cold ? 2 : 1));
  await wait(X, 1500);
  await carry(X, u, lid, u.x - st.x0 - LID_HELD[0], LID_HELD[1], 300);
  ungrip(u);
  lid.remove();
  pose(X, u, "withLid", -1);
  await go(X, u, Q.ux, "withLid", 50);
  const off = put(X, "lidOff", Q.ux + LID_HELD[0], 12, P.storm ? 1 : 0, 5);
  off.key = "lid";
  await grasp(X, u, off, 1);
  await carry(X, u, off, Q.lid, 0, 300);
  off.style.zIndex = 1; // (behind him from now on, where he walks past it)
  await letGo(X, u, "stand");
  await go(X, u, Q.serve, "stand", 50);
  // 4: tamales out with the tongs, a plate for each, hand to hand to the far
  // end; the grandmother pours the atole meanwhile
  const order = full ? ["grandma", "girl", "brother", "mother", "father"] : ["girl", "brother"];
  await grasp(X, u, tongs, 250, true, true);
  const chain = [...order].reverse();
  const along = async (n, plate) => {
    const path = chain.slice(0, chain.indexOf(n) + 1);
    if (n !== path[0]) pose(X, M[n], "sitOut", 1);
    for (let i = 1; i < path.length; i++) await pass(X, M[path[i - 1]], M[path[i]], plate, TOP + 2, "sit");
    await carry(X, M[n], plate, Q.seats[n] + DISH, TOP, 110);
    plate.style.zIndex = 5;
    await letGo(X, M[n], "sit", 90);
    await handsBack(X);
    pose(X, M[n], "sit", 1);
    return true;
  };
  let going = true, pouring = true;
  for (const [k, n] of order.entries()) {
    const left = order.length - 1 - k, high = TOP + 2 * left;
    await dip(X, u, tongs, () => face(open, k > 2 || (!full && k) ? 1 : 0));
    await $(going);
    // the next clean plate is held out to him, before the pot
    const plate = put(X, "plate", Q.plates, high, 0, 6), by = M[chain[0]];
    plate.key = n;
    face(pile, left);
    await grasp(X, by, plate, 110);
    await carry(X, by, plate, Q.offer, TOP + 2, 130);
    await carry(X, u, tongs, Q.offer, TOP, 200);
    face(plate, 1);
    face(tongs, 0);
    S.plates[n] = plate;
    going = safe(() => along(n, plate));
    await carry(X, u, tongs, Q.offer + 6, TOP + 18, 120);
    if (n === "brother" && full) pouring = safe(() => pour(X, S));
  }
  pile.remove();
  // the tongs back into the pot, where they stay
  await intoPot(X, u, tongs);
  await $(going);
  if (!full && S.cups.uncle && !S.cups.uncle.f) await pourOwn(X, S, u);
  await $(pouring);
  // 5: the girl opens hers; the small one holds his by both ends and blows on
  // it (the mother has taken her cup up from beside him). Meanwhile the father
  // sets a cup down before the pot for the uncle, who takes it to his place
  const g = M.girl, b = M.brother, sip = P.cold ? "sitSip2" : "sitSip";
  const handed = safe(async () => {
    if (!full || !S.cups.father || S.cups.uncle) return true;
    const f = M.father, cup = S.cups.father;
    S.cups.father = null;
    await grasp(X, f, cup, 200);
    cup.style.zIndex = 8;
    pose(X, f, "sitFree", 1);
    await carry(X, f, cup, Q.over, TOP, 450);
    await letGo(X, f, "sitSmile");
    pose(X, f, "sitSmile", 1);
    await grasp(X, u, cup, 250);
    await bringCup(X, u, cup);
    cup.key = "uncle";
    S.cups.uncle = cup;
    return true;
  });
  if (full && S.cups.mother) { const cup = S.cups.mother; S.cups.mother = null; await lift(X, M.mother, cup); pose(X, M.mother, sip, 1); }
  face(S.plates.girl, 0);
  pose(X, g, "sitUnwrap", 1);
  face(S.plates.brother, 0);
  pose(X, b, "sitBlow", 1);
  for (let i = 0; i < 5; i++) {
    if (i === 2) pose(X, g, "sitOpen", 1);
    coolIt(X, b);
    await wait(X, 560);
  }
  await layHusk(X, g, S, 0);
  // 6: he is the last to sit, and drinks
  await $(handed);
  if (Math.abs(u.x - at(X, Q.ux)) > 1) await go(X, u, Q.ux, "stand", 50);
  await getDown(X, u, "sitSmile");
  await wait(X, 300);
  await lift(X, u, S.cups.uncle);
  S.cups.uncle = null;
  // in the cold they all hold their cups, in both hands
  const drink = P.cold ? names.filter((n) => n !== "brother" && S.cups[n]) : full ? ["grandma"] : [];
  if (P.cold) { face(S.plates.brother, 1); pose(X, b, "sit", 1); drink.push("brother"); }
  await Promise.all(drink.map((n) => lift(X, M[n], S.cups[n])));
  await wait(X, 2000);
  if (!P.cold) { face(S.plates.brother, 1); pose(X, b, "sitSmile", 1); }
  return rest(X);
}
// he blows on it: short breaths from his mouth down onto the tamal
function coolIt(X, b) {
  for (let i = 0; i < 2; i++) {
    const el = document.createElement("div"), x = at(X, b.x - X.st.x0) + 7, y = b.y - 23 + i * 3; // (beside his mouth, over the tamal)
    el.dataset.pm = "blow";
    if (!X.st.card) el.dataset.sfFixed = "";
    el.style.cssText = "position:absolute;left:0;top:0;width:6px;height:3px;box-sizing:border-box;background:#fff;border:1px solid #7f92b0;border-radius:2px;opacity:0;z-index:7";
    X.run.stage.appendChild(el);
    X.run.fx(el, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: `translate(${x + 9}px,${y + 2}px)`, opacity: 0 }], { duration: 420, delay: i * 90, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  }
}
// an opened husk laid aside by the hand that held it: the pale block stays on
// the plate (f: how high the heap is then)
async function layHusk(X, a, S, f) {
  const sx = a.x - X.st.x0, had = S.heaps && S.heaps[a.who], husk = put(X, "husk", sx + 10, TOP + 6, 0, 6);
  face(S.plates[a.who], 2);
  await grasp(X, a, husk, 1);
  await carry(X, a, husk, sx + PILE, TOP, 300);
  husk.remove();
  if (had) face(had, f); else { const el = put(X, "heap", sx + PILE, TOP - 2, f, 5); el.key = `heap-${a.who}`; S.heaps = { ...S.heaps, [a.who]: el }; }
  await letGo(X, a, "sitSmile", 150);
  pose(X, a, "sitSmile", a.who === "uncle" ? -1 : 1);
}
// atole from the jug into the cup beside it
async function pourInto(X, a, jug, cup, side) {
  const [jx, jup] = jug.at, cx = cup.at[0];
  await grasp(X, a, jug, 220, true, true);
  face(jug, side < 0 ? 1 : 2);
  await carry(X, a, jug, cx - side * 9, TOP + 13, 260);
  const stream = document.createElement("div");
  stream.dataset.pm = "stream";
  if (!X.st.card) stream.dataset.sfFixed = "";
  stream.style.cssText = `position:absolute;left:0;top:0;width:3px;height:12px;background:#fbf1c4;border:1px solid #a98c4c;box-sizing:border-box;z-index:8;transform:translate(${Math.round(at(X, cx - 1))}px,${Math.round(X.st.y - TOP - 21)}px)`;
  X.run.stage.appendChild(stream);
  await wait(X, 600);
  stream.remove();
  face(cup, 1);
  face(jug, 0);
  await carry(X, a, jug, jx, jup, 260);
}
// the grandmother fills the girl's cup and hands it on, then her own
async function pour(X, S) {
  const { Q } = X, g = S.M.grandma, girl = S.M.girl, { jug, cups } = S, first = cups.girl, own = cups.grandma;
  if (!first || first.at[0] !== Q.pour) { await pourInto(X, g, jug, own, -1); await letGo(X, g, "sitSmile"); return true; }
  await pourInto(X, g, jug, first, -1);
  await letGo(X, g, "sit");
  await grasp(X, g, first, 180);
  await carry(X, g, first, g.x - X.st.x0 + 2, TOP + 2, 200);
  ungrip(g);
  pose(X, g, "sitFree", 1);
  await grasp(X, g, first, 1);
  await pass(X, g, girl, first, TOP + 2, "sit");
  await handsBack(X);
  // (the empty one from between them takes its place by the jug)
  await grasp(X, g, own, 180);
  await carry(X, g, own, g.x - X.st.x0 - 2, TOP + 2, 200);
  await carry(X, girl, first, Q.seats.girl + CUP, TOP, 200);
  await letGo(X, girl, "sitSmile");
  pose(X, girl, "sitSmile", 1);
  ungrip(g);
  pose(X, g, "sitFree", -1);
  await grasp(X, g, own, 1);
  await carry(X, g, own, Q.pour, TOP, 250);
  await letGo(X, g, "sit");
  await pourInto(X, g, jug, own, -1);
  await letGo(X, g, "sitSmile");
  return true;
}
// on a narrower card the uncle pours his own, at the stool behind him, and sets it before him
async function pourOwn(X, S, u) {
  const { Q } = X, cup = S.cups.uncle;
  await go(X, u, Q.side, "stand", 50);
  await pourInto(X, u, S.jug, cup, 1);
  await letGo(X, u, "stand");
  await grasp(X, u, cup, 250);
  await bringCup(X, u, cup);
}
// the tongs down into the pot, behind its rim, and up again with a tamal;
// back into it, where they stay
async function dip(X, u, tongs, taken) {
  const { Q } = X;
  tongs.style.zIndex = 7;
  await carry(X, u, tongs, Q.pot, TOP + 18, 130);
  tongs.style.zIndex = 4;
  await carry(X, u, tongs, Q.pot, TOP + 8, 110);
  face(tongs, 1);
  taken();
  await carry(X, u, tongs, Q.pot - 2, TOP + 22, 200);
  tongs.style.zIndex = 7;
}
async function intoPot(X, u, tongs) {
  await carry(X, u, tongs, X.Q.tongs[0], TOP + 20, 170);
  tongs.style.zIndex = 4;
  await carry(X, u, tongs, ...X.Q.tongs, 130);
  await letGo(X, u, "stand", 150);
  pose(X, u, "stand", -1);
}
// the meal goes on, and there is always one more
async function table(X) {
  const { Q, P, st } = X;
  if (!st.card) return parade(X);
  const had = !!X.here.uncle, S = setting(X), { M, names } = S, full = Q.full, u = seated(X, "uncle", -1);
  // the pot, open, and a plate at each place, from the start when none was kept
  const open = have(X, "pot", "steamerOpen", Q.pot, TOP, had ? null : 1, 4), tongs = have(X, "tongs", "tongs", ...Q.tongs, 0, 3);
  have(X, "lid", "lidOff", Q.lid, 0, P.storm ? 1 : 0, 0);
  S.heaps = {};
  for (const n of names) {
    if (!S.plates[n]) S.plates[n] = have(X, n, "plate", Q.seats[n] + DISH, TOP, 1);
    if (!had || X.old[`heap@heap-${n}`]) S.heaps[n] = heapAt(X, n, had ? null : 0);
    if (!S.kept) S.cups[n] = have(X, n, "cup", cupAt(X, n), TOP, 1, 5);
  }
  if (!S.kept) S.cups.uncle = have(X, "uncle", "cup", Q.cup, TOP, 1, 5);
  clearOld(X);
  safe(() => steam(X, Q.pot, TOP + 22, P.cold ? 2 : 1));
  safe(() => cupsSteam(X));
  await wait(X, had ? 400 : 1200);
  await cupsDown(X, S, [...names, "uncle"]);
  // each opens one, lays the husk on the heap, and eats
  const eats = [...names].reverse().map((n, i) => safe(async () => {
    const a = M[n];
    await wait(X, 200 + i * 320);
    if (S.plates[n].f === 1) {
      face(S.plates[n], 0);
      pose(X, a, "sitUnwrap", 1); await wait(X, 700);
      pose(X, a, "sitOpen", 1); await wait(X, 700);
      await layHusk(X, a, S, S.heaps[n] ? 1 : 0);
    }
    for (let k = 0; k < 2; k++) { pose(X, a, "sitBite", 1); await wait(X, 500); pose(X, a, "sit", 1); await wait(X, 350); }
    face(S.plates[n], 0);
    pose(X, a, "sitSmile", 1);
    if (S.cups[n] && (P.cold || i % 2)) await lift(X, a, S.cups[n]);
    return true;
  }));
  // the uncle looks into the pot, and holds up two fingers
  await wait(X, 1600);
  await getUp(X, u);
  await go(X, u, Q.serve, "stand", 50);
  pose(X, u, "down", -1);
  await wait(X, 1400);
  X.hush = true;
  await go(X, u, Q.two, "stand", 50); // (his fingers over the pot, clear of the tongs)
  pose(X, u, "two", -1);
  await wait(X, 2000);
  // and one of them takes one more
  X.hush = false;
  await go(X, u, Q.serve, "stand", 50);
  pose(X, u, "stand", -1);
  const who = full ? "father" : "brother", taker = M[who], plate = S.plates[who];
  await $(eats[0]);
  if (SIP.test(taker.pose)) S.cups[who] = await setCup(X, taker, who, cupAt(X, who));
  await grasp(X, taker, plate, 200);
  await grasp(X, u, tongs, 250, true, true);
  await dip(X, u, tongs, () => face(open, 2));
  plate.style.zIndex = 7;
  await carry(X, taker, plate, Q.offer, TOP + 2, 250);
  await carry(X, u, tongs, Q.offer, TOP + 12, 200);
  await carry(X, u, tongs, Q.offer, TOP, 120);
  face(plate, 1);
  face(tongs, 0);
  await carry(X, u, tongs, Q.offer + 6, TOP + 18, 150);
  await intoPot(X, u, tongs);
  await carry(X, taker, plate, Q.seats[who] + DISH, TOP, 300);
  plate.style.zIndex = 5;
  await letGo(X, taker, "sitSmile");
  await go(X, u, Q.ux, "stand", 50);
  await getDown(X, u, "sitSmile");
  for (const e of eats) await $(e);
  if (S.cups.uncle) await lift(X, u, S.cups.uncle);
  await wait(X, 1300);
  return rest(X);
}
async function door(X, open) {
  const D = X.st.D;
  if (!!D.open === open) return;
  D.open = open;
  X.st.paint();
  const p = X.st.q("panel");
  if (p) X.run.fx(p, [{ transform: `scaleX(${open ? 1 : 0.2})` }, { transform: `scaleX(${open ? 0.2 : 1})` }], { duration: 340, easing: "ease-in-out" });
  await wait(X, 340);
}

const SCENES = { shelf, husks, gown, walk, "walk-back": walk, tamales, table };
const STREET = ["walk", "walk-back"];
// ---- one sequence: one scene
async function show(run, ctx) {
  if (!(await run.settle(1500))) return;
  const P = planOf(ctx), D = diaryOf(run, "candelaria", () => ({ day: "", n: {}, card: null }));
  const key = `${ctx.part}:${ctx.dayIndex}`;
  if (D.st.day !== key) D.st = { day: key, n: {}, card: null };
  const slot = String(cell(ctx)), n = D.st.n[slot] || 0, scene = pickScene(ctx, n);
  diaryMark(D, "n", { ...D.st.n, [slot]: n + 1 });
  const T = THINGS();
  // on no wide card the meal is the walk with the steamer: no room then
  const roomCard = STREET.includes(scene) ? null : chooseCard(run, { last: D.st.card });
  const street = STREET.includes(scene) || (!roomCard && ["tamales", "table"].includes(scene));
  let st;
  if (street) {
    const card = STREET.includes(scene) ? chooseCard(run, { not: D.st.card, room: 72 }) : null;
    if (run.cdRoom) { closeStage(run, run.cdRoom); if (!(await run.sleep(750))) return; }
    st = { W: card ? Math.round(card.r - card.l) : innerWidth, card, x0: card ? card.l : 0, y: card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2, D: {} };
  } else {
    const kind = scene === "husks" ? "door" : "room";
    const card = roomCard;
    if (run.cdRoom && run.cdRoom.D.kind !== kind) { closeStage(run, run.cdRoom); if (!(await run.sleep(750))) return; }
    if (card) diaryMark(D, "card", card.el);
    const full = card ? card.r - card.l >= FULL : Math.min(innerWidth, 560) >= FULL, atTable = ["tamales", "table"].includes(scene);
    const chairs = atTable ? Object.keys(placesOf(full ? FULL : 200).seats) : [];
    st = makeStage(run, card, T, {
      kind, phase: ctx.phase, rain: P.rain, snow: P.snow, fog: P.fog, clear: P.clear, cloudy: P.cloudy, hot: P.hot, open: false,
      shelf: atTable || (scene === "shelf" && !P.small), figure: scene === "shelf" && P.small, nat: full || (scene === "shelf" && P.small), chairs,
    });
  }
  run.stage.dataset.pmScene = scene;
  run.stage.dataset.cdTurn = String((+run.stage.dataset.cdTurn || 0) + 1);
  const L = { c: st.card, x0: st.x0 + 8, x1: st.x0 + st.W - 8, y: st.y };
  const Q = placesOf(st.W), X = { run, ctx, P, T, st, Q, D, scene, L: st.card ? L : null, loose: [], old: {}, here: {}, over: false };
  try {
    await castPass(run, { side: 1, legs: st.card ? [L] : null, stand: 0 }, async (C) => {
      X.C = C;
      if (!street) await takeOver(X);
      return SCENES[scene](X);
    });
  } finally {
    X.over = true;
    if (!street && !X.rested && !run.dead) { st.halted = true; Object.assign(st.D, { people: [], things: [], open: false, table: false }); st.paint(); }
    for (const el of [...X.loose, ...(X.rested ? [] : run.stage.querySelectorAll('[data-pm="steam"], [data-pm="wisp"], [data-pm="blow"], [data-pm="cloud"], [data-pm="stream"], [data-pm="breath"]'))]) el.remove();
  }
  await run.sleep(300);
}

defineSeason({
  id: "candelaria-mx",
  name: "Día de la Candelaria",
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.fixed(2, 2),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
  },
  internals: {
    ART, THINGS, people, defOf: personDef, armMax, ARM, REACH, shorten, burst, TOP, cupSpot, takeOver, PEOPLE, POSES, NAMES, SCENES, SLOTS, sceneOf, pickScene, planOf, walkers, streetPose, streetWear, wearsOf,
    person, poseOf, cupOf, placesOf, RAISE, chooseCard, roomHtml, nativityArt, NINO, lapArt, LAP_EDGE, LAID_CLOTH, THING_ART, STEAMER, NAT_W, NAT_H, PW, HX, PTOP, skyOf, dog,
  },
});
