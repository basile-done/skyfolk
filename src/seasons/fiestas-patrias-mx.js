// fiestas-patrias-mx: Fiestas Patrias, 15 and 16 September in Mexico (a square of families in green, white and red under a palace balcony where a bell swings and the flag waves, three shouts, quiet fireworks, pozole at home and a quiet day off)
//
// The balcony is always empty: nobody stands on it, at a window or in the
// doorway; the bell and the flag move by themselves (the cord is drawn into
// the dark doorway). Nothing is written, no name is called, no portrait, no
// soldier, no seller, nobody drinks. Fireworks are slow blossoms of dots with
// no flash, and none are added in a storm. The flag is drawn plainly and only
// on the palace.
//
// Everything is drawn on one canvas per stage (the square, or the room at
// home), in art pixels of 2 px: people are put together from rows, their
// arms are lines from the shoulder to the hand, and whatever is held is drawn
// at the hand, under the fingers.

// ---- colours
const FP_PAL = {
  ...PAL,
  S: "#b5774f", T: "#9a6140", U: "#c58c62", M: "#7a3f34", H: "#231a14", B: "#4a2f1d", J: "#b3b1ac",
  G: "#1f8a4c", R: "#c9302c", W: "#f6f3ea", N: "#33466b", P: "#5b4a6e", Q: "#4d5a4a", C: "#3d3d47", D: "#6a4a32", E: "#8a8a92",
  z: "#6d5540", x: "#d8d5cc", m: "#7f8794", q: "#a7774a", t: "#86bde0", c: "#e8d9a6", f: "#c98b2f", i: "#8fae4d", I: "#b9d97a", p: "#e78a8a",
  // thin things, drawn without the dark ring: an umbrella's shaft, a spoon, what is in it
  "|": "#4a3c38", "#": "#7c2d12", "-": "#7f8794", "=": "#efe3b4",
};
const THIN = "|-=";

// ---- things, as rows
const THINGS = {
  bell: ["....D....", "...yyy...", "..yyyff..", "..yyyff..", "..yyyff..", ".yyyyfff.", "yyyyyffff", "...aa....", "...aa...."],
  // its mouth swung to the left, the clapper behind; the other way is this one mirrored
  bellLean: ["......D...", "....yyyy..", "...yyyyf..", "...yyyff..", "..yyyfff..", "yyyyyfff..", ".yyyyyfff.", "...yyyfff.", "..aa..yyff", "..aa......"],
  bowl: [".cwcRRcwc.", "xxxxxxxxxx", ".xmxxxxmx.", "..mmmmmm.."],
  bowlSmall: ["..cwRRwc..", ".xxxxxxxx.", "..xmxxmx..", "...mmmm..."],
  bowlSmallEmpty: ["..mmmmmm..", ".xxxxxxxx.", "..xmxxmx..", "...mmmm..."],
  bowlEmpty: [".mmmmmmmm.", "xxxxxxxxxx", ".xmxxxxmx.", "..mmmmmm.."],
  pot: [".xxxxxxxxxxx.", "xmmmmmmmmmmmx", ".uuuuuuuuuuu.", "uuvuuuuuuuuuu", "u.vuuuuuuuu.u", "uuvuuuuuuuuuu", ".uvuuuuuuuuu.", ".uuuuuuuuuuu.", "..uuuuuuuuu.."],
  radish: [".WpWpW.", "xxxxxxx"],
  lettuce: [".iIiIi.", "xxxxxxx"],
  lime: [".eIeIe.", "xxxxxxx"],
  tortillas: [".ffffff.", "fccccccf", ".ffffff."],
  pigeon0: ["....EE..", "...EEEf.", "EEEEEE..", ".EExEE..", "..EEE...", "..M.M..."],
  pigeon1: ["........", "....EE..", "EEEEEEEf", ".EExEEE.", "..EEE...", "..M.M..."],
  pigeonFly: ["xx......", ".xxx....", "...xxEE.", "EEEEEEEf", "..EEE...", "........"],
  pin0: ["..GGG..", "...GG..", "W...G.R", "WWWkRRR", "W.G...R", "..GG...", "..GGG.."],
  pin1: ["GG...WW", "GGG.WWW", ".GGkWW.", "...k...", ".RRkGG.", "RRR.GGG", "RR...GG"],
  rosette: [".GGG.", "GGWGG", "GWRWG", "GGWGG", ".G.R."],
  bow: ["GG.W.RR", "GGGWRRR", "GG.W.RR", "..G.R.."],
  trumpet: ["......y", "yyyyyyy", "..y.y.y", "..yyy.y"],
// the bell wide above the shoulder behind, the pipe down the back, the coils round the body, the mouthpipe up to the lips
  tuba: ["yyyyyyyyy......", "fkkkkkkkf......", ".yyyyyyf.......", "..yyyff........", "...yf..........", "...yf..........", "...yf......y...", "...yf.....y....", "...yyyyyyyyyy..", "...yf......yff.", "...yf.yyyy..yf.", "...yf.y..y..yf.", "...yyyyyyyyyyf.", "....fffffffff.."],
  drum: ["WWWWWWW", "xxxxxxx", "RzRRRzR", "RRzRzRR", "RRRzRRR", "xxxxxxx"],
  drumstick: ["..W", ".z.", "z.."],
  note: ["...N..", "...NN.", "...N.N", "...N..", ".NNN..", "NNNN..", ".NN..."],
  knot: ["GG.RR", "GGWRR", "G.W.R"], // the ribbon tied round the dog: two loops, the knot, two ends
};
// The dog, facing right: standing, a step, barking, sitting.
const DOG = [
  ["........qq.", ".......qqqq", "q......qkqk", "qq.....qqqq", ".qqqqqqqq..", ".qqqqqqqq..", ".qqqqqqqq..", ".q.q..q.q..", ".q.q..q.q.."],
  ["........qq.", ".......qqqq", "q......qkqk", "qq.....qqqq", ".qqqqqqqq..", ".qqqqqqqq..", ".qqqqqqqq..", "q..q..q..q.", "q..q..q..q."],
  ["........qq.", ".......qqqk", "q......qkqq", "qq.....qMMq", ".qqqqqqqqk.", ".qqqqqqqq..", ".qqqqqqqq..", ".q.q..q.q..", ".q.q..q.q.."],
  ["........qq.", ".......qqqq", ".......qkqk", ".......qqqq", ".....qqqq..", "....qqqqq..", "...qqqqqq..", "q.qqqqq.q..", ".qqqqqq.q.."],
];
const UMBRELLA_ROWS = ["......kk......", "....XXXXXX....", "..XXXXXXXXXX..", ".XXXXXXXXXXXX.", "XXXXXXXXXXXXXX", "X.X.X.X.X.X.X."];
const LAMP = [".kkk.", "kyyyk", "kyyyk", "kkkkk", ".kkk."];

const art = (frames) => ({ frames, pal: FP_PAL });
const FP_ART = {
  bell: art([THINGS.bell]), bellLean: art([THINGS.bellLean]), pot: art([THINGS.pot]), bowl: art([THINGS.bowl, THINGS.bowlEmpty, THINGS.bowlSmall, THINGS.bowlSmallEmpty]), pigeon: art([THINGS.pigeon0, THINGS.pigeon1, THINGS.pigeonFly]),
  pinwheel: art([THINGS.pin0, THINGS.pin1]), dog: art(DOG), note: art([THINGS.note]), drum: art([THINGS.drum]), tuba: art([THINGS.tuba]),
};
// The show paints its own canvas; its art is known to the core all the same, painted only if it is asked for.
const FP_SPRITES = lazyArt(FP_ART);

// ---- the people (capitals: hair, skin and clothes)
// age: adult, girl (ten), boy (six). Who wears the colours where.
const FOLK = {
  mother: { age: "adult", skin: "S", hair: "H", top: "W", low: "N", skirt: true, long: true },
  father: { age: "adult", skin: "T", hair: "H", top: "G", low: "C" },
  girl: { age: "girl", skin: "S", hair: "H", top: "W", low: "G", skirt: true, ribbon: true },
  boy: { age: "boy", skin: "T", hair: "H", top: "W", low: "E" },
  gran: { age: "adult", skin: "U", hair: "J", top: "P", low: "C", skirt: true, shawl: "R", bun: true, short: 1 },
  c1: { age: "adult", skin: "T", hair: "H", top: "R", low: "C" },
  c2: { age: "adult", skin: "S", hair: "B", top: "G", low: "N", skirt: true, long: true },
  c3: { age: "adult", skin: "U", hair: "H", top: "W", low: "D", sash: "R" },
  c4: { age: "adult", skin: "S", hair: "H", top: "N", low: "C", shawl: "G" },
  c5: { age: "adult", skin: "T", hair: "B", top: "W", low: "C", shawl: "R", skirt: true },
  c6: { age: "adult", skin: "S", hair: "H", top: "G", low: "D" },
  trumpet: { age: "adult", skin: "S", hair: "H", top: "C", low: "C" },
  tuba: { age: "adult", skin: "T", hair: "B", top: "C", low: "C" },
  drummer: { age: "adult", skin: "U", hair: "H", top: "C", low: "C" },
};
const SIZE = { adult: { leg: 7, torso: 7, w: 8, head: 6, hh: 6 }, girl: { leg: 4, torso: 5, w: 6, head: 6, hh: 6 }, boy: { leg: 4, torso: 4, w: 6, head: 6, hh: 5 } };
const COATS = { mother: "N", father: "D", girl: "P", boy: "N", gran: "C", c1: "D", c2: "C", c3: "N", c4: "Q", c5: "P", c6: "D" };
const UMBRELLAS = { mother: "G", gran: "R", girl: "W", c1: "W", c2: "R", c3: "G", c4: "W", c5: "R", c6: "G", trumpet: "G" };
// The hooded coats of a wet day, each with its lighter seam.
const RAINCOATS = { father: "e", boy: "r", trumpet: "N", tuba: "P", drummer: "N" };
// and the fold where the hood meets the shoulders
const FOLDS = { e: "G", r: "d", N: "C", P: "C", Q: "C", R: "d", G: "C" };
const SEAMS = { e: "I", r: "p", N: "m", P: "x", Q: "x", R: "p", G: "I" };
const low0 = (f) => (f.low === "W" ? "x" : f.low);
const heightOf = (who) => { const s = SIZE[FOLK[who].age]; return s.leg + s.torso + s.hh - (FOLK[who].short || 0); };

// ---- a grid that grows where it is drawn on: "x,y" → letter
const put = (g, x, y, ch) => { if (ch !== ".") g.set(`${Math.round(x)},${Math.round(y)}`, ch); };
const rows = (g, r, x, y, map, flip) => r.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[flip ? row.length - 1 - i : i]; if (ch !== ".") put(g, x + i, y + j, (map && map[ch]) || ch); } });
const rect = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(g, x, y, ch); };
const stroke = (g, x0, y0, x1, y1, ch, thick) => {
  const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n, y = y0 + ((y1 - y0) * i) / n;
    put(g, x, y, ch);
    if (thick) { if (Math.abs(x1 - x0) > Math.abs(y1 - y0)) put(g, x, y + 1, ch); else put(g, x + 1, y, ch); }
  }
};
// Draw a grid on the canvas at (ox, oy), with the dark ring round it.
function blit(c, g, ox, oy, ring = true, alpha = 1, ringColour = PAL.o) {
  c.globalAlpha = alpha;
  if (ring) {
    c.fillStyle = ringColour;
    for (const [key, ch] of g) {
      if (THIN.includes(ch)) continue;
      const [x, y] = key.split(",").map(Number);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!g.has(`${x + dx},${y + dy}`)) c.fillRect(ox + x + dx, oy + y + dy, 1, 1);
    }
  }
  for (const [key, ch] of g) { const [x, y] = key.split(",").map(Number); c.fillStyle = FP_PAL[ch] || PAL[ch]; c.fillRect(ox + x, oy + y, 1, 1); }
  c.globalAlpha = 1;
}
const picture = (c, r, x, y, o = {}) => { const g = new Map(); rows(g, r, 0, 0, o.map, o.flip); blit(c, g, Math.round(x), Math.round(y), o.ring !== false, o.alpha == null ? 1 : o.alpha); };

// ---- arms
// Where the hand is from its shoulder (art px, x outward or forward), and how
// far an arm reaches at most: who wants something further away walks there.
const REACH = { adult: 12.5, girl: 10.5, boy: 9 };
const ARM = {
  down: [0, 6], up: [2, -10], high: [2, -11], hold: [4, 1], chest: [-2, 3], eye: [4, -4], carry: [7, 0], hang: [0, 6], out: [5, 1], point: [5, -5], hair: [6, -4], shoulder: [1, -3], umb: [1, -2], umbSide: [4, -2], umbUp: [1, -8], umbSideUp: [7, -8], fan: [3, -1], fanUp: [3, -8], low: [5, 5], lap: [-1, 4], ankle: [1, -6],
};
const armOf = (p, side) => (typeof p[side] === "string" ? ARM[p[side]] : p[side]);

// The head laid back, from behind (a little of the face shows past the hair)
// and from the side; both with the face to the right.
// h hair or hood, j the hood's seam, f its fold at the neck, s skin, k the eye, M the mouth.
const LOOK = {
  back: ["..hss.", ".hjhss", "hhjhss", "hhjhhs", ".hhhh."],
  hood: ["..hss.", ".hhsss", "hjhsss", "hjhhss", ".ffff."],
  side: ["..hss..", ".hjsks.", "hhjssss", "hhjssM.", ".hhsss."],
};

// ---- one person
// p: { who, view (back, front, side), x (art px from the left), y (px up off
// the ground), d (1 right, -1 left), l, r (the arms), hold: { l, r } things,
// step, shut, look (head back, the face to the side of d), point (the arm that
// is held out straight), tilt, alpha }
function composeFigure(p, W) {
  const f = FOLK[p.who], s = SIZE[f.age], g = new Map(), indoor = !!W.indoor;
  const cold = !indoor && W.cold, wet = !indoor && W.wet, hot = !indoor && W.hot;
  const hood = wet && (!!RAINCOATS[p.who] || p.hood);
  const top = hood ? RAINCOATS[p.who] || (f.top === "W" ? "Q" : f.top) : cold ? COATS[p.who] || f.top : f.top;
  const view = p.view || "back", side = view === "side", sits = p.sits;
  const legH = s.leg - (f.short || 0), hipY = -legH, shY = -(legH + s.torso), headY = shY - s.hh + (p.bow || 0);
  const hw0 = s.head / 2 - 1, tw = side ? s.w / 2 + 1 : s.w, tx = -Math.round(tw / 2);
  const skin = f.skin, back = view === "back";
  const arm = (which, far) => {
    let hand = armOf(p, which);
    if (!hand) return;
    if (hand[1] > s.torso && Math.abs(hand[0]) < 2) hand = [hand[0], s.torso]; // a child's arm hangs no lower than its hip
    // from the side a raised arm goes up in front of the face, never over it
    const before = side && hand[1] < -1;
    if (side && hand[1] < -5 && hand[0] < 7) hand = [Math.max(7, hand[0] + 4) - (far ? 1 : 0), hand[1] + 2]; // the two arms beside each other, no gap
    const far2 = Math.hypot(hand[0], hand[1]), most = REACH[f.age];
    if (far2 > most) hand = [(hand[0] * most) / far2, (hand[1] * most) / far2];
    const out = which === "l" ? -1 : 1;
    const sx = side ? (far ? 1 : -1) : out < 0 ? tx : tx + tw - 1, sy = shY + 1 + (p.bow || 0);
    const fx = side ? 1 : out;
    const hx = Math.round(sx + fx * hand[0]), hy = Math.round(sy + hand[1]);
    // the elbow: half way, pushed out or down so that a raised arm is bent
    const straight = p.point === which;
    const ex = straight ? (sx + hx) / 2 : before ? sx + fx * 5 : (sx + hx) / 2 + fx * (hand[1] < -3 ? 2 : Math.abs(hand[0]) > 3 ? 0 : 0.5), ey = straight ? (sy + hy) / 2 : before ? sy + 1 : (sy + hy) / 2 + (hand[1] > -3 && Math.abs(hand[0]) > 2 ? 1 : 0);
    const sleeve = top === "W" ? "x" : top, fore = hot && !hood ? skin : sleeve, cuff = side && far ? (top === "W" ? "x" : "C") : fore;
    stroke(g, sx, sy, ex, ey, sleeve, true);
    // a pointing arm: the sleeve to the elbow (a coat's to the wrist), then the bare arm and the hand
    if (straight) { const k = cold || hood ? 0.8 : 0.5; stroke(g, sx, sy, sx + (hx - sx) * k, sy + (hy - sy) * k, top === "W" ? "W" : top, true); stroke(g, sx + (hx - sx) * k, sy + (hy - sy) * k, hx, hy, skin, true); }
    else stroke(g, ex, ey, hx, hy, far ? cuff : fore, false);
    return [hx, hy];
  };
  const item = (which, at) => {
    const it = p.hold && p.hold[which];
    if (!it || !at) return;
    const [hx, hy] = at, flip = (which === "l" && !side) || (side && p.d < 0);
    if (it === "pinwheel") { stroke(g, hx, hy, hx, hy - 4, "z"); rows(g, W.spin % 2 ? THINGS.pin1 : THINGS.pin0, hx - 3, hy - 10); }
    else if (it === "umbrella") {
      // the cloth is carried by the hand: it goes up when the arm does
      const top2 = hy - 12 - (p.high || 0);
      stroke(g, hx, hy, hx, top2 + 5, "|");
      rows(g, UMBRELLA_ROWS, side ? hx - 10 : hx - 7 + (which === "l" ? 2 : -2), top2, { X: UMBRELLAS[p.who] || "G" });
    } else if (it === "fan") { rows(g, [".fWfWf.", "fWfWfWf", "fWfWfWf", ".fWfWf.", "...z..."], hx - 3, hy - 5 + (W.spin % 2)); }
    else if (it === "corner") { stroke(g, hx - 1, hy, 1, shY + 1, "R", true); if (hy < shY + 2) rect(g, hw0 - 1, headY + 3, hw0, headY + 4, "R"); }
    else if (it === "ladle") {
      // the handle hangs from the hand, the cup at its end; inside the pot it is hidden by the pot's wall
      const cell = (x, y, ch) => { if (!(p.rim && y >= p.rim.y && x >= p.rim.x0 && x <= p.rim.x1)) put(g, x, y, ch); };
      for (let y = hy + 1; y <= hy + 4; y++) cell(hx, y, "m");
      const cup = p.pour ? [".mm..", "mmm..", ".cm.."] : ["mmmm.", "mccm.", ".mm.."];
      cup.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") cell(hx - 1 + i, hy + 5 + j, ch === "c" && !p.soup ? "m" : ch); }));
      if (p.pour) rect(g, hx, hy + 8, hx, hy + 9, "=");
    } else if (it === "spoon") {
      // thin, so that it never darkens the face it feeds: to the side of the other person, or to the own mouth
      const f = p.feed ? 1 : -1, x0 = p.feed ? hx + 2 : hx - 1;
      for (let i = 0; i < 4; i++) put(g, x0 + f * i, hy, i > 1 && p.sip !== false ? "=" : "-");
    }
    else if (it === "ribbon") { rect(g, hx - 2, hy, hx + 2, hy, "W"); rect(g, hx - 2, hy, hx - 1, hy + 1, "G"); rect(g, hx + 1, hy, hx + 2, hy + 1, "R"); }
    else if (it === "rosette") rows(g, THINGS.rosette, hx - 2, hy - 2);
    else if (it === "bow") rows(g, THINGS.bow, hx - 3, hy - 1);
    else if (it === "trumpet") rows(g, THINGS.trumpet, hx - (flip ? 6 : 0), hy - 2, null, flip);
    else if (it === "tuba") rows(g, THINGS.tuba, -9, shY - 10);
    else if (it === "drum") rows(g, THINGS.drum, hx - (flip ? 8 : 1), hy - 2);
    else if (it === "stick") rows(g, THINGS.drumstick, hx, hy - 2, null, flip);
    else if (it === "top") rect(g, hx - 1, hy, hx, hy, p.topping || "i");
    else if (it === "string") put(g, hx, hy, "z");
  };
  const handAt = (at) => { if (at) rect(g, at[0], at[1] - 1, at[0] + 1, at[1], skin); };
  // far arm first for a figure seen from the side
  let far = null;
  if (side) { far = arm("l", true); item("l", far); handAt(far); }
  // only the arms and what they hold: drawn once more over a table
  if (p.armsOnly) { for (const w of ["l", "r"]) { const at = arm(w, false); item(w, at); handAt(at); } return g; }
  // legs
  if (!p.noLegs) {
    const st = p.step == null ? 0 : p.step, low = f.skirt ? skin : f.low === "W" ? "x" : f.low;
    const spread = side ? [[-1, 1], [-3, 2], [-1, 1], [2, -3]][st % 4] : [-3, 1];
    for (let i = 0; i < 2; i++) {
      const lift = !side && p.step != null && st % 2 === i && (st === 1 || st === 2 || st === 3) ? 1 : 0;
      const x0 = side ? -1 : spread[i], x1 = side ? spread[i] : spread[i] + (p.step != null && st % 2 === i ? (i ? 1 : -1) : 0);
      stroke(g, x0, hipY, x1, -1 - lift, low, true);
      rect(g, x1, -1 - lift, x1 + (side && p.d ? 2 : 1), -1 - lift, "k");
    }
  }
  for (const k of g.keys()) if (+k.split(",")[1] >= 0) g.delete(k); // no foot under the ground
  // sitting on somebody's shoulders: his legs hang over them
  if (p.on && p.noLegs && side) { rect(g, 0, hipY - 1, 3, hipY, low0(f)); rect(g, 2, hipY + 1, 3, hipY + 2, low0(f)); rect(g, 2, hipY + 3, 4, hipY + 3, "k"); }
  else if (p.on && p.noLegs) for (const x of [-5, 4]) { rect(g, x, hipY - 1, x + 1, hipY + 2, low0(f)); rect(g, x, hipY + 3, x + 1, hipY + 3, "k"); }
  // torso, and over the legs the hem of a raincoat
  if (hood && !p.noLegs) rect(g, tx, hipY, tx + tw - 1, hipY + 1, top);
  rect(g, tx, shY + (p.bow || 0), tx + tw - 1, hipY - 1, top);
  if (top === "W") { for (let y = shY + 1; y < hipY; y++) put(g, tx, y, "x"); }
  if (f.skirt) { const len = Math.max(2, legH - 3); for (let i = 0; i < len; i++) rect(g, tx - Math.min(1, i), hipY + i, tx + tw - 1 + Math.min(1, i), hipY + i, f.low); }
  if (f.sash && !cold && !hood) rect(g, tx, hipY - 2, tx + tw - 1, hipY - 1, f.sash);
  if (f.shawl && !hood) { rect(g, tx - (side ? 0 : 1), shY, tx + tw - (side ? 1 : 0), shY + 1, f.shawl); if (back) { rect(g, tx + 1, shY + 2, tx + tw - 2, shY + 2, f.shawl); rect(g, -2, shY + 3, 1, shY + 3, f.shawl); } else if (!side) { rect(g, tx, shY + 2, tx + 1, shY + 4, f.shawl); rect(g, tx + tw - 2, shY + 2, tx + tw - 1, shY + 4, f.shawl); } else rect(g, tx, shY + 2, tx + 1, shY + 3, f.shawl); }
  if (cold && !hood) { rect(g, tx + 1, shY, tx + tw - 2, shY, "G"); rect(g, -1, shY, 0, shY, "W"); rect(g, 1, shY, tx + tw - 2, shY, "R"); rect(g, tx + 1, shY + 1, tx + tw - 2, shY + 1, "G"); rect(g, -1, shY + 1, 0, shY + 1, "W"); rect(g, 1, shY + 1, tx + tw - 2, shY + 1, "R"); put(g, back ? -2 : 1, shY + 2, back ? "G" : "R"); put(g, back ? -2 : 1, shY + 3, "W"); }
  if (p.rosette) rows(g, THINGS.rosette, side ? -1 : -3, shY + 1);
  // head
  const hw = s.head, hx = -hw / 2 + (p.tilt || 0), hy = headY, hair = f.hair;
  const line = (j, from, to, ch) => rect(g, hx + from, hy + j, hx + to, hy + j, ch);
  const seam = SEAMS[top] || "x", up = !!p.look && view !== "front";
  if (up) {
    // the head laid back: the crown lower, the face turned up to the side of d
    const pic = back ? LOOK.back : LOOK.side, drop = Math.max(0, s.hh - pic.length), turn = back && p.d < 0;
    const cloth = hood ? top : hair, fold = FOLDS[top] || "C";
    rows(g, hood && back ? LOOK.hood : pic, hx, hy + drop, { h: cloth, s: skin, j: hood ? seam : hair, f: fold, k: p.shut ? "z" : "k" }, turn);
    if (drop) rect(g, -2, shY - 1, 1, shY - 1, hood ? fold : skin);
    if (!hood && f.long) for (let j = s.hh - 1; j <= s.hh + 1; j++) line(j, back && !turn ? 0 : back ? 1 : 0, back ? (turn ? hw - 1 : hw - 2) : 1, hair);
    if (!hood && f.bun) { if (back) rect(g, -2, hy + s.hh - 2, 1, hy + s.hh - 1, hair); else rect(g, hx - 2, hy + 4, hx - 1, hy + 5, hair); }
  } else if (back) {
    if (!hood) {
      line(0, 1, hw - 2, hair); for (let j = 1; j < s.hh - 1; j++) line(j, 0, hw - 1, hair); line(s.hh - 1, 1, hw - 2, skin);
      if (f.long) { for (let j = s.hh - 1; j <= s.hh + 1; j++) line(j, 0, hw - 1, hair); }
      if (f.bun) rect(g, -2, hy + s.hh - 2, 1, hy + s.hh - 1, hair);
    } else { line(0, 1, hw - 2, top); for (let j = 1; j < s.hh - 1; j++) line(j, 0, hw - 1, top); for (let j = 0; j < s.hh - 1; j++) put(g, 0, hy + j, seam); line(s.hh - 1, 1, hw - 2, "C"); }
  } else if (view === "front") {
    for (let j = 2; j < s.hh; j++) line(j, 0, hw - 1, skin);
    line(0, 1, hw - 2, hood ? top : hair); line(1, 0, hw - 1, hood ? top : hair);
    if (!hood) { put(g, hx, hy + 2, hair); put(g, hx + hw - 1, hy + 2, hair); if (f.long || f.ribbon) { rect(g, hx - 1, hy + 2, hx - 1, hy + s.hh + (f.long ? 0 : -2), hair); rect(g, hx + hw, hy + 2, hx + hw, hy + s.hh + (f.long ? 0 : -2), hair); } }
    const ey = hy + 3;
    if (p.shut) { put(g, hx + 1, ey, "z"); put(g, hx + hw - 2, ey, "z"); } else { put(g, hx + 1, ey, "k"); put(g, hx + hw - 2, ey, "k"); }
    line(s.hh - 1, 2, hw - 3, "M");
  } else {
    // from the side, facing right (the whole figure is mirrored for d -1): a flat face edge
    for (let j = 2; j < s.hh; j++) line(j, 2, hw - 1, skin);
    const cloth = hood ? top : hair;
    line(0, 1, hw - 2, cloth); line(1, 0, hw - 1, cloth); rect(g, hx, hy + 2, hx + 1, hy + s.hh - (hood ? 1 : 2), cloth);
    if (hood) { rect(g, hx + 1, hy + 1, hx + 1, hy + s.hh - 2, seam); rect(g, hx, hy + s.hh - 1, hx + 2, hy + s.hh - 1, FOLDS[top] || "C"); }
    else { put(g, hx + 2, hy + 2, hair); if (f.long) rect(g, hx, hy + s.hh - 1, hx + 1, hy + s.hh + 2, hair); if (f.bun) rect(g, hx - 2, hy + 3, hx - 1, hy + 4, hair); }
    const ey = hy + 3;
    put(g, hx + hw - 2, ey, p.shut ? "z" : "k");
    put(g, hx + hw - 2, ey + 2 > hy + s.hh - 1 ? hy + s.hh - 1 : ey + 2, "M");
  }
  if (f.ribbon && p.ribbon !== false && !hood) {
    const rx = back ? -2 : view === "front" ? hx + hw - 1 : hx, ry = back ? hy + 1 : hy;
    rows(g, ["GG.RR", "GGWRR"], rx - 1, ry - 1);
    if (back) { stroke(g, -1, ry + 2, -1, ry + 4, "G"); stroke(g, 1, ry + 2, 1, ry + 4, "R"); }
  }
  if (p.slipped) { stroke(g, hx + hw, hy + 4, hx + hw + 1, shY + 3, "G"); put(g, hx + hw + 1, shY + 4, "W"); put(g, hx + hw + 1, shY + 5, "R"); }
  if (hot && p.who === "boy") { const a = up && p.d < 0 && back ? 2 : 0, b = up ? a + 3 : hw - 1; line(0, a, b, "t"); line(1, a, b, "g"); const e = a ? hx + hw : hx - 1; rect(g, e, hy + 1, e, hy + 3, "t"); }
  if (!indoor && W.snow) { for (const x of [tx - 1, tx, tx + tw - 1, tx + tw]) { put(g, x, shY, "n"); } }
  // the arms in front, each with what it holds under its fingers
  const near = side ? ["r"] : ["l", "r"];
  for (const w of near) { const at = arm(w, false); item(w, at); handAt(at); }
  return g;
}
// The figure on the canvas, its feet at ground row gy.
function drawFigure(c, p, W, gy) {
  let g = composeFigure(p, W);
  if ((p.view === "side") && p.d < 0) g = new Map([...g].map(([k, v]) => { const [x, y] = k.split(",").map(Number); return [`${-x - 1},${y}`, v]; }));
  blit(c, g, Math.round(p.x), Math.round(gy - (p.y || 0) - (p.jump || 0)), true, p.alpha == null ? 1 : p.alpha);
}

// ---- where things stand (art px), by the width of the stage
const BOX_H = 66; // the stage, art px (132 px)
const GY = BOX_H - 2; // the ground row
const FLOOR = 31; // the balcony's floor above the ground
const BALCONY = 36; // half its width: the flag at its left end, the bell in the middle, room for the ring marks between
const SHED = 83; // where the arcade of a storm begins
function spots(w, o = {}) {
  const wide = w >= 150, narrow = w < 150;
  const storm = !!o.storm;
  // in a storm the balcony stands at the left, far enough in for the flag's pole to tip out whole
  const bx = storm ? 46 : Math.round(w / 2);
  return { w, wide, narrow, storm, bx, lamp: storm ? null : w - 7 };
}
// The crowd and the family along the ground: [who, x]; the trio's room at the left of a wide card.
function lineUp(w, storm) {
  if (w < 150) {
    const who = ["father", "girl", "gran", "dog"], wd = { father: 16, girl: 13, gran: 15, dog: 14 };
    // far enough to the right for the boy's pinwheel to stand clear of the flag
    let x = Math.max(2, Math.min(w - 70, Math.round(w / 2) - 21));
    return who.map((k) => { const at = [k, x + Math.round(wd[k] / 2)]; x += wd[k]; return at; });
  }
  const from = storm ? SHED : w >= 165 ? 42 : 4, to = w - (storm ? (w >= 220 ? 48 : 4) : 10);
  const wd = { father: 14, mother: 12, girl: 11, gran: 12, dog: 12, c: storm ? 13 : 12 };
  const fam = ["father", "mother", "girl"], end = ["dog", "gran"];
  const used = [...fam, ...end].reduce((a, k) => a + wd[k], 0);
  const n = Math.max(0, Math.min(6, Math.floor((to - from - used) / wd.c)));
  const crowd = ["c1", "c2", "c3", "c4", "c5", "c6"].slice(0, n), left = !storm && w < 165 ? Math.max(0, n - 1) : Math.ceil(n / 2); // the boy and his pinwheel never under the flag
  const order = [...crowd.slice(0, left), ...fam, ...crowd.slice(left), ...end];
  const total = used + n * wd.c, gap = Math.max(0, (to - from - total) / Math.max(1, order.length - 1));
  let x = from;
  return order.map((k, i) => { const ww = wd[k] || wd.c, at = [k, Math.round(x + ww / 2)]; x += ww + Math.min(gap, i < order.length - 3 ? gap : 6); return at; });
}

// ---- the weather as the stage needs it
function weatherOf(ctx) {
  const f = ctx.family;
  return {
    wet: f === "rain", storm: f === "storm", snow: f === "snow", fog: f === "fog", wind: windOf(ctx) >= 2,
    cold: f === "snow" || ctx.band === "freezing" || ctx.temperature < 8, hot: ctx.band === "hot" || ctx.temperature >= 28,
    phase: ctx.phase, night: ctx.phase === "night", spin: 0,
  };
}

// ---- which sequences a part of the day has (the first opens)
function sceneOf(ctx) {
  const ph = ctx.phase, small = ph === "night" && !!ctx.rising;
  if (!ctx.dayIndex) {
    if (small || ph === "dawn") return ["square-empty"];
    if (ph === "morning") return ["dress-up"];
    if (ph === "afternoon") return ["bunting", "dress-up"];
    if (ph === "dusk") return ctx.lastPhase === "dusk" ? ["gather", "grito"] : ["gather"];
    return ["grito", "fireworks"];
  }
  if (small) return ["pozole", "square-after"];
  if (ph === "dawn" || ph === "night") return ["square-after"];
  if (ph === "morning") return ["day-off"];
  if (ph === "afternoon") return ["day-off", "leftovers"];
  return ["leftovers"];
}
// "Then": the first, then the next for good; otherwise in turn.
const thenRule = (ctx) => (ctx.dayIndex ? ctx.phase === "night" && !!ctx.rising : ctx.phase === "dusk");
const pickScene = (ctx, n) => { const L = sceneOf(ctx); return L[thenRule(ctx) ? Math.min(n, L.length - 1) : n % L.length]; };
const planOf = (ctx) => ({ scene: pickScene(ctx, 0), scenes: sceneOf(ctx) });
const HOME = { "dress-up": 1, pozole: 1, leftovers: 1 };
// The strings of bunting the square has.
const stringsOf = (ctx, seen) => (!ctx.dayIndex && ["night", "dawn", "morning"].includes(ctx.phase) && !(ctx.phase === "night" && !ctx.rising) ? 0 : !ctx.dayIndex && ctx.phase === "afternoon" ? seen || 0 : Math.max(2, seen || 0));

// ---- the stage: the state and its drawing
const person = (who, x, o = {}) => ({ who, x, y: 0, d: 1, view: "back", l: "down", r: "down", hold: {}, alpha: 1, ...o });
const now = () => performance.now();
const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
// Move numbers (or a hand) of an object over ms.
function tween(st, o, key, to, ms) {
  if (key === "l" || key === "r") o[key] = armOf(o, key) || ARM.down;
  const from = o[key] || 0, goal = typeof to === "string" ? ARM[to] : to;
  st.tw = st.tw.filter((t) => !(t.o === o && t.key === key));
  st.tw.push({ o, key, from, to: goal, t0: now(), ms: Math.max(1, ms) });
}
function advance(st, t) {
  st.tw = st.tw.filter((w) => {
    const k = Math.min(1, (t - w.t0) / w.ms), e = ease(k);
    w.o[w.key] = Array.isArray(w.to) ? w.to.map((v, i) => w.from[i] + (v - w.from[i]) * e) : w.from + (w.to - w.from) * e;
    return k < 1;
  });
  if (st.scene === "gather") liven(st, t);
  for (const p of st.people) {
    const m = p.walk;
    if (!m) continue;
    const k = Math.max(0, Math.min(1, (t - m.t0) / m.ms));
    p.x = m.x0 + (m.x1 - m.x0) * k;
    p.step = k > 0 && k < 1 ? Math.floor((t - m.t0) / 190) % 4 : null;
    const age = t - m.t0;
    if (m.fadeIn) p.alpha = Math.max(0, Math.min(1, age / 450));
    if (m.fadeOut) p.alpha = Math.max(0, Math.min(1, (m.ms - age) / 450));
    if (k >= 1) { p.walk = null; p.step = null; p.alpha = m.fadeOut ? 0 : 1; }
  }
}
// Walk p to x at speed art px a second; → the ms it takes.
function walkTo(st, p, x, speed, o = {}) {
  const ms = Math.max(500, (Math.abs(x - p.x) / speed) * 1000), d = Math.sign(x - p.x) || p.d;
  p.d = d;
  p.walk = { x0: p.x, x1: x, t0: now() + (o.delay || 0), ms, fadeIn: o.fadeIn, fadeOut: o.fadeOut };
  if (o.fadeIn) p.alpha = 0;
  return ms + (o.delay || 0);
}
const find = (st, who) => st.people.find((p) => p.who === who);

// ---- drawing
const SKY = { night: "#1d2446", dawn: "#e8a98c", morning: "#a9d4f2", afternoon: "#86c2ee", dusk: "#c9778e" };
const fill = (c, x, y, w, h, colour, alpha = 1) => { c.globalAlpha = alpha; c.fillStyle = colour; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); c.globalAlpha = 1; };
const frame = (c, x, y, w, h, colour, alpha = 1) => { fill(c, x, y, w, 1, colour, alpha); fill(c, x, y + h - 1, w, 1, colour, alpha); fill(c, x, y, 1, h, colour, alpha); fill(c, x + w - 1, y, 1, h, colour, alpha); };

// A colour of the far wall as the hour and the fog leave it: always a solid one.
const mixed = (a, b, k) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
const stoneTone = (W, colour) => (W.fog ? mixed(colour, "#c3c7c9", 0.6) : W.night || W.storm ? mixed(colour, "#3a2c40", 0.08) : colour);
// The bell: at rest, or one of its drawn positions in turn: left, middle, right, middle.
const bellPose = (st, t) => (st.bell ? [1, 0, 2, 0][Math.floor((t - st.bell) / 260) % 4] : 0);
const WING = 47; // the roof of the wings above the ground
const NICHE = [2, 4, 5, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7]; // half its width, row by row: an arch

// The palace front: a solid stone wall with its own shade and foot, closed windows, one balcony with an empty doorway behind it.
function drawPalace(c, st, t) {
  const { W, sp } = st, w = sp.w, bx = sp.bx, floor = GY - FLOOR, T = (c0) => stoneTone(W, c0);
  const stone = T("#dec9a3"), light = T("#efe0c0"), shade = T("#c8ae82"), edge = T("#7d6444");
  const wing = GY - WING, mid = GY - 62, half = BALCONY + 3, L = Math.max(0, bx - half), D = Math.min(w, bx + half);
  fill(c, 0, wing, w, GY - wing, stone);
  fill(c, L, mid, D - L, wing - mid + 2, stone);
  // courses of stone, faint, and the cornices
  for (let y = wing + 12, k = 0; y < GY - 12; y += 7, k++) { fill(c, 0, y, w, 1, shade, 0.45); for (let x = k % 2 ? 9 : 18; x < w; x += 18) fill(c, x, y + 1, 1, 6, shade, 0.3); }
  for (const [x0, x1, y] of [[0, L, wing], [D, w, wing], [Math.max(0, L - 1), Math.min(w, D + 1), mid]]) { fill(c, x0, y, x1 - x0, 1, edge); fill(c, x0, y + 1, x1 - x0, 2, light); fill(c, x0, y + 3, x1 - x0, 1, shade); }
  for (const x of [L, D - 1]) fill(c, x, mid + 1, 1, wing - mid, edge);
  for (const x of [L + 1, D - 3]) fill(c, x, mid + 4, 2, GY - mid - 12, shade);
  // the foot of the wall, and the paving before it
  fill(c, 0, GY - 9, w, 1, edge); fill(c, 0, GY - 8, w, 6, T("#ab8f67")); fill(c, 0, GY - 8, w, 1, T("#c2a87e"));
  for (const x of [0, w - 1]) fill(c, x, wing, 1, GY - wing, edge);
  fill(c, 0, GY - 3, w, BOX_H - GY + 3, T("#8b8580")); fill(c, 0, GY - 3, w, 1, T("#5f5a58"));
  // shuttered windows on the wings
  for (const x of [bx - half - 27, bx - half - 13, bx + half + 4, bx + half + 18]) {
    if (x < 2 || x + 9 > w - 2) continue;
    fill(c, x, floor - 8, 9, 12, T("#8a6546")); frame(c, x, floor - 8, 9, 12, edge); fill(c, x + 4, floor - 8, 1, 12, edge); fill(c, x + 1, floor - 10, 7, 2, edge);
  }
  // the dark doorway, and nothing in it
  fill(c, bx - 6, floor - 14, 12, 14, T("#241b18")); frame(c, bx - 7, floor - 15, 14, 15, edge);
  // the arched niche and the bell in it
  NICHE.forEach((h, i) => { fill(c, bx - h - 1, floor - 30 + i, h * 2 + 2, 1, light); });
  NICHE.forEach((h, i) => { fill(c, bx - h, floor - 29 + i, h * 2, 1, T("#5d4936")); });
  const pose = bellPose(st, t), rows0 = pose ? THINGS.bellLean : THINGS.bell;
  picture(c, rows0, bx - (pose === 1 ? 6 : pose === 2 ? 4 : 5), floor - 27, { flip: pose === 2 });
}
function drawBalcony(c, st) {
  const { W, sp } = st, bx = sp.bx, floor = GY - FLOOR, T = (c0) => stoneTone(W, c0), h = BALCONY;
  // the cord: down in front of the door to the rail, or drawn back into the dark of the doorway
  const k = st.cord || 0, x0 = bx, y0 = floor - 17, x1 = bx + 5 * k, y1 = floor - 6 - 5 * k;
  const g = new Map(); stroke(g, x0, y0, x1, y1, "f"); if (!k) rect(g, x1, y1 - 1, x1, y1, "R");
  blit(c, g, 0, 0, false);
  fill(c, bx - h, floor, h * 2, 3, T("#b89c72")); fill(c, bx - h, floor, h * 2, 1, T("#efe0c0")); fill(c, bx - h, floor + 3, h * 2, 1, T("#6e5a44")); fill(c, bx - h + 1, floor + 4, h * 2 - 2, 1, T("#b0946a"));
  for (const x of [-h + 6, h - 9]) fill(c, bx + x, floor + 4, 3, 3, T("#8f7551"));
  fill(c, bx - h + 1, floor - 6, h * 2 - 2, 1, T("#3c302a"));
  for (let x = bx - h + 2; x <= bx + h - 2; x += 3) fill(c, x, floor - 6, 1, 6, T("#3c302a"));
}
const FLAG_IN = BALCONY - 2; // the pole, from the middle of the balcony
// The flag: three upright bands and the small brown mark at the white band's centre, on a pole at the rail.
function flagAt(st, t) {
  const tipT = st.tip ? t - st.tip : -1, tip = tipT >= 0 && tipT < 4200 ? Math.sin(((tipT % 1050) / 1050) * Math.PI) * -0.42 : 0;
  return { tip, waving: !!tip || (st.W.wind) || st.tip > 0 && tipT < 4200 };
}
function drawFlag(c, st, t) {
  const { W, sp } = st, floor = GY - FLOOR, f = flagAt(st, t), g = new Map();
  const cell = (x, y, w, h, colour) => { const k = W.fog ? mixed(colour, "#c3c7c9", 0.4) : colour; for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) g.set(`${x + i},${y + j}`, k); };
  cell(-1, -21, 3, 21, PAL.o); cell(0, -21, 1, 21, "#c9a24a"); cell(-1, -23, 3, 2, "#c9a24a");
  const level = W.wind, limp = W.wet || W.storm, speed = level ? 110 : f.waving ? (limp ? 260 : 170) : 0;
  for (let x = 0; x < 12; x++) {
    const colour = x < 4 ? FP_PAL.G : x < 8 ? FP_PAL.W : FP_PAL.R;
    const wave = speed ? Math.round(Math.sin(t / speed - x / 2) * (x / 12) * (limp ? 2.6 : 1.8)) : level ? 0 : Math.round((x / 12) * (limp ? 4 : 2));
    const y = -20 + wave;
    cell(1 + x, y - 1, 1, 1, PAL.o); cell(1 + x, y, 1, 8, colour); cell(1 + x, y + 8, 1, 1, PAL.o);
    if (x === 5 || x === 6) cell(1 + x, y + 3, 1, 2, "#7b4a25");
  }
  cell(13, -21 + (speed ? Math.round(Math.sin(t / speed - 5.5) * 1.6) : level ? 0 : limp ? 3 : 2), 1, 10, PAL.o);
  const px = sp.bx - FLAG_IN, py = floor - 5;
  if (!f.tip) { for (const [k, colour] of g) { const [x, y] = k.split(",").map(Number); fill(c, px + x, py + y, 1, 1, colour); } return; }
  // tipped out with its pole: every pixel of the canvas takes the pixel of the flag that lies there, so that nothing blurs
  const cos = Math.cos(f.tip), sin = Math.sin(f.tip);
  for (let y = -26; y <= 6; y++) for (let x = -14; x <= 15; x++) { const colour = g.get(`${Math.round(x * cos + y * sin)},${Math.round(-x * sin + y * cos)}`); if (colour) fill(c, px + x, py + y, 1, 1, colour); }
}
// The strings: across the square from end to end; the newest one may still be slack, or on its way up with the two who carry it (st.drop).
const STRINGS = [24, 31, 38], LOW = [23, 16, 30]; // their height on the card, and along the bottom of the screen
const buntingEnds = (st) => (st.edge ? [Math.round(st.sp.w * 0.2), Math.round(st.sp.w * 0.8)] : [2, st.sp.w - 2]);
function paperSquare(c, x, y, k, blow, lift, tilt = 0, alpha = 1, edge = 0.55) {
  const colour = [FP_PAL.G, FP_PAL.W, FP_PAL.R][k % 3];
  for (let j = 0; j < 5; j++) { const dx = Math.round(((blow + tilt) * j) / 3), dy = lift ? -Math.floor(j / 3) : 0; fill(c, x + dx, y + 1 + j + dy, 4, 1, colour, alpha); }
  frame(c, x + Math.round((blow + tilt) / 2), y + 1, 4, 5 - (lift ? 1 : 0), "#5a4a3c", edge * alpha);
}
function drawBunting(c, st, t) {
  const n = st.strings, { W } = st, [e0, e1] = buntingEnds(st), a = st.edge ? e0 + 9 : e0, b = st.edge ? e1 - 16 : e1;
  (st.edge ? LOW : STRINGS).slice(0, n).forEach((h, i) => {
    const last = i === n - 1, sag = st.sag != null && last ? st.sag : 4, drop = last ? st.drop || 0 : 0, alpha = last && st.stringAlpha != null ? st.stringAlpha : 1, y0 = GY - h - 2 + drop;
    const at = (x) => Math.min(GY - 2, y0 + Math.round(Math.sin((Math.PI * (x - a)) / (b - a)) * sag));
    for (let x = a; x < b; x++) fill(c, x, at(x), 1, 1, "#6d5540", 0.9 * alpha);
    for (let x = a + 3 + i * 3, k = i; x < b - 5; x += 9, k++) paperSquare(c, x, Math.min(at(x), GY - 5), k, W.wind ? 2 + Math.round(Math.sin(t / 140 + k)) : 0, W.wind, 0, alpha, st.edge ? 0.9 : 0.55);
  });
}
const LIE = GY - 9; // high enough for its papers to end above the edge of the screen
// A short string left lying along the ground.
function drawLying(c, st) {
  const mid = Math.round(st.sp.w / 2);
  for (let x = mid - 32; x < mid + 32; x++) fill(c, x, LIE + Math.round(Math.sin(x / 5)), 1, 1, "#6d5540");
  for (let x = mid - 30, k = 0; x < mid + 28; x += 8, k++) paperSquare(c, x, LIE + Math.round(Math.sin(x / 5)), k, 0, false, k % 2 ? 2 : -2, 1, 0.9);
}
function drawLamp(c, st) {
  const x = st.sp.lamp;
  if (x == null) return;
  fill(c, x - 1, GY - 28, 3, 28, PAL.o); fill(c, x, GY - 28, 1, 28, "#55505a"); fill(c, x - 2, GY - 1, 5, 2, "#55505a");
  if (st.W.night || st.W.phase === "dusk" || st.W.fog) fill(c, x - 4, GY - 35, 9, 9, "#ffd36a", 0.22);
  picture(c, LAMP, x - 2, GY - 33);
}
const ARCADE = 52; // its roof above the ground: a boy on shoulders and his pinwheel fit under it
// The arcade along the side, in a storm: its roof and pillars over the people.
function drawArcade(c, st) {
  const { sp, W } = st, x0 = SHED, w = sp.w, top = GY - ARCADE, T = (c0) => stoneTone(W, c0), stone = T("#cdae80"), light = T("#e6cfa4"), edge = T("#6e5a44");
  // the back wall in its own shade, the columns with their foot, round arches, and the roof
  fill(c, x0, top, w - x0, GY - top - 3, T("#a98b64")); fill(c, x0, GY - 10, w - x0, 7, T("#8a6f4e")); fill(c, x0, GY - 3, w - x0, BOX_H - GY + 3, T("#77706c")); fill(c, x0, GY - 3, w - x0, 1, edge);
  const n = Math.max(2, Math.round((w - x0) / 34)), bay = (w - 4 - x0) / n;
  for (let i = 0; i <= n; i++) {
    const x = Math.round(x0 + i * bay);
    for (const [j, d] of [9, 6, 4, 3, 2, 1].entries()) { if (i < n) fill(c, x + 4, top + 6 + j, d, 1, stone); if (i) fill(c, x - d, top + 6 + j, d, 1, stone); }
    fill(c, x, top + 6, 4, GY - top - 5, stone); fill(c, x + 1, top + 6, 1, GY - top - 6, light); fill(c, x, top + 6, 1, GY - top - 5, edge); fill(c, x + 3, top + 6, 1, GY - top - 5, edge);
    fill(c, x - 1, GY - 3, 6, 4, edge); fill(c, x, GY - 2, 4, 2, light);
  }
  fill(c, x0 - 1, top, w - x0 + 1, 6, stone); fill(c, x0 - 1, top + 1, w - x0 + 1, 2, light); fill(c, x0 - 1, top, w - x0 + 1, 1, edge); fill(c, x0 - 1, top + 5, w - x0 + 1, 1, edge);
}
// A blossom: dots that open, hang and fade; no flash and no bright centre.
const LIFE = 3600;
const BLOSSOMS = ["#27a159", "#ffffff", FP_PAL.R], EDGE = "#b3a897"; // the white one has a pale warm grey edge, so that it is white on a pale card too
function drawBlossom(c, b, t, fog) {
  const age = (t - b.t0) * (b.pace || 1);
  if (age < 0 || age > LIFE) return;
  const open = 0.45 + 0.55 * ease(Math.min(1, age / 1200)), a = (age < 700 ? age / 700 : age > 2400 ? 1 - (age - 2400) / 1200 : 1) * (fog ? 0.55 : 1), fall = Math.max(0, age - 1200) / 900;
  const colour = BLOSSOMS[b.colour];
  for (const [r, n] of b.colour === 1 && !fog ? [[8, 8], [3.5, 3]] : [[7, 10], [3.5, 5]]) for (let i = 0; i < n; i++) {
    if (r < 5 && open < 0.85) continue; // the inner dots come when there is room for them: never one lump
    const an = (i / n) * Math.PI * 2 + (r < 5 ? 0.3 : 0), x = Math.round(b.x + Math.cos(an) * r * open), y = Math.round(b.y + Math.sin(an) * r * open + fall);
    if (fog) { fill(c, x - 2, y, 5, 1, colour, a * 0.4); fill(c, x, y - 2, 1, 5, colour, a * 0.4); fill(c, x - 1, y - 1, 2, 3, colour, a * 0.45); fill(c, x + 1, y, 1, 2, colour, a * 0.3); continue; }
    if (b.colour === 1) { fill(c, x - 1, y - 2, 2, 4, EDGE, a); fill(c, x - 2, y - 1, 4, 2, EDGE, a); }
    else { fill(c, x - 1, y, 3, 1, "#33334a", a * 0.3); fill(c, x, y - 1, 1, 3, "#33334a", a * 0.3); }
    fill(c, x - 1, y - 1, 2, 2, colour, a);
  }
}
// The ring marks: thin separate arcs on both sides of the bell; with no bell on the stage they come down from above.
const ARCS = [11, 14, 17];
function ringCells(i, edge) {
  const g = new Map(), r = edge ? [7, 12, 17][i] : ARCS[i], ch = edge ? "y" : "#";
  for (let a = -0.5; a <= 0.5001; a += 0.05) { if (edge) put(g, Math.sin(a * 1.3) * r, Math.cos(a * 1.3) * r, ch); else for (const s of [-1, 1]) put(g, Math.cos(a) * r * s - (s < 0 ? 1 : 0), Math.sin(a) * r, ch); }
  return g;
}
// The notes of the trio, or of a square that sings: on the canvas, pixel by pixel.
const NOTE_MS = 1700;
function drawNotes(c, st, t) {
  st.notes = (st.notes || []).filter((n) => t - n.t0 < NOTE_MS);
  for (const n of st.notes) { const k = (t - n.t0) / NOTE_MS, g = new Map(); rows(g, THINGS.note, 0, 0); blit(c, g, Math.round(n.x + Math.sin(k * 5) * 2), Math.round(n.y - k * 9), true, k > 0.8 ? (1 - k) * 5 : 1, "#ffffff"); }
}
// The shout rises from the middle of the crowd, just above the raised hands, beside the boy when he sits there.
function shoutAt(st) {
  const all = st.people.filter((p) => p.who !== "dog" && p.who !== "boy"), boy = st.people.find((p) => p.who === "boy");
  const xs = all.map((p) => p.x), mid = xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : st.sp.w / 2;
  return { x: boy && Math.abs(boy.x - mid) < 21 ? boy.x + (boy.x > mid ? -21 : 21) : mid, y: GY - (st.W.wet ? 28 : 22) };
}
function drawMarks(c, st, t) {
  const { sp } = st, floor = GY - FLOOR;
  for (let i = 0; i < (st.rings || 0); i++) blit(c, ringCells(i, st.edge), sp.bx + (st.edge ? 24 : 0), st.edge ? 0 : floor - 22, !!st.edge);
  drawNotes(c, st, t);
  if (!st.shout) return;
  const age = t - st.shout.t0, size = st.shout.big ? 1.5 : 1, up = Math.round(Math.min(1, age / 700) * 8);
  if (age > 2100) return;
  const a = age > 1600 ? 1 - (age - 1600) / 500 : 1, g = new Map();
  const m = shoutAt(st);
  for (const [dx, dy] of [[-1, -0.3], [-0.72, -0.78], [0, -1], [0.72, -0.78], [1, -0.3]]) stroke(g, dx * 5, dy * 5, dx * (5 + 5 * size), dy * (5 + 5 * size), "y", true);
  const x = m.x, y = m.y - up;
  blit(c, g, Math.round(x), Math.round(y), true, a);
}
// Breath: now and then, and with the shout; only of somebody whose face is seen, with free air before it.
const BREATH = 1100;
function breathes(st, p) {
  if (p.who === "dog" || p.alpha < 0.9 || p.view === "back" || p.shut || Object.values(p.hold).includes("pinwheel")) return false;
  return !st.people.some((q) => q !== p && q.alpha > 0.1 && q.who !== "dog" && (q.x - p.x) * (p.d || 1) > 0 && Math.abs(q.x - p.x) < 14.5);
}
function drawBreath(c, st, t) {
  if (!st.W.cold || st.W.indoor) return;
  const shouted = st.shout && t - st.shout.t0 < BREATH;
  st.people.forEach((p, i) => {
    if (!breathes(st, p)) return;
    const k = (shouted ? t - st.shout.t0 : (t + i * 1700) % 6100) / BREATH;
    if (k > 1) return;
    // from the mouth, and away from the face
    const d = p.d || 1, x = p.x + d * (6 + k * 2) - 2, y = GY - heightOf(p.who) - (p.y || 0) - (p.jump || 0) + 4 - k * 3;
    picture(c, [".nnn.", "nnnnn", ".nnn."], x, y, { alpha: 1 - k * 0.6, ring: false });
    fill(c, x + 1, y - 1, 3, 1, "#8fa6bd", 1 - k); fill(c, x + 1, y + 3, 3, 1, "#8fa6bd", 1 - k);
  });
}
const pinLying = (c, x) => { fill(c, x - 6, GY - 1, 8, 1, "#6d5540"); picture(c, THINGS.pin0, x, GY - 7); };

function drawSquare(c, st, t) {
  const { sp, W } = st;
  if (!st.edge) {
    drawPalace(c, st, t);
    if (st.strings && !sp.storm) drawBunting(c, st, t);
    drawBalcony(c, st);
    drawFlag(c, st, t);
    if (st.strings && sp.storm) drawBunting(c, st, t);
    for (const b of st.blooms) drawBlossom(c, b, t, W.fog);
    drawLamp(c, st);
    if (sp.storm) drawArcade(c, st);
  } else {
    for (const b of st.blooms) drawBlossom(c, b, t, W.fog);
    if (st.lying) drawLying(c, st);
    if (st.up) drawBunting(c, st, t);
  }
  // the pigeons, the ladders, the pinwheel on the ground
  for (const q of st.birds) picture(c, [THINGS.pigeon0, THINGS.pigeon1, THINGS.pigeonFly][q.f != null ? q.f : Math.floor(t / 700 + q.k) % 2], q.x, q.y, { flip: q.flip });
  for (const L of st.ladders) { for (const s of [-4, 4]) { fill(c, L.x + s - 1, GY - L.h - 3, 3, L.h + 4, PAL.o); fill(c, L.x + s, GY - L.h - 2, 1, L.h + 2, FP_PAL.q); } for (let y = GY - 4; y >= GY - L.h; y -= 5) fill(c, L.x - 4, y, 9, 1, FP_PAL.q); }
  if (st.pin) pinLying(c, st.pin);
}
// At home: a window with the hour and the weather, a table, what is on it. No wall.
function drawWindow(c, st, t) {
  const { W, sp } = st, x = st.edge ? sp.w - 30 : sp.w - 34, y = GY - 44, w = 26, h = 22;
  fill(c, x, y, w, h, W.wet || W.storm ? "#6f7f93" : W.fog ? "#b9bfc4" : W.snow ? "#aebdd0" : SKY[W.phase] || SKY.night);
  if (W.wet || W.storm) for (let i = 0; i < 12; i++) fill(c, x + 1 + ((i * 7) % (w - 3)), y + 1 + ((i * 5 + Math.floor(t / 90) * 2) % (h - 4)), 1, 3, "#dce8f6");
  if (W.snow) for (let i = 0; i < 12; i++) fill(c, x + 1 + ((i * 7) % (w - 3)), y + 1 + ((i * 5 + Math.floor(t / 220)) % (h - 3)), 2, 2, "#ffffff");
  if (W.night && !W.wet && !W.storm && !W.fog && !W.snow) for (const [a, b] of [[4, 4], [20, 3], [9, 15], [18, 11]]) fill(c, x + a, y + b, 1, 1, "#ffffff");
  if (W.storm && Math.floor(t / 4000) % 2) fill(c, x + 5, y + 3, w - 10, 3, "#556074");
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  for (const b of st.blooms) drawBlossom(c, b, t, false);
  c.restore();
  frame(c, x - 1, y - 1, w + 2, h + 2, "#6d5540"); frame(c, x - 2, y - 2, w + 4, h + 4, "#6d5540"); fill(c, x + w / 2 - 1, y, 1, h, "#6d5540"); fill(c, x, y + h / 2, w, 1, "#6d5540"); fill(c, x - 3, y + h + 2, w + 6, 2, "#a7774a");
}
const TABLE = 6; // the table's top above the ground
function drawTable(c, st) {
  const T0 = st.table;
  if (!T0) return;
  const { x0, x1 } = T0;
  for (const x of [x0 + 2, x1 - 4]) { fill(c, x - 1, GY - TABLE + 2, 4, TABLE - 1, PAL.o); fill(c, x, GY - TABLE + 2, 2, TABLE - 1, "#8a5a34"); }
  fill(c, x0 - 1, GY - TABLE - 1, x1 - x0 + 2, 5, PAL.o); fill(c, x0, GY - TABLE, x1 - x0, 3, "#a7774a"); fill(c, x0, GY - TABLE, x1 - x0, 1, "#c99c6a");
  for (const it of st.things) {
    // in the pile under another only the rim of a bowl shows
    const r = it.up > 0 && Number.isInteger(it.up) ? ["xxxxxxxxxx", ".mmmmmmmm."] : THINGS[it.k];
    picture(c, r, it.x - Math.floor(r[0].length / 2), GY - TABLE - r.length + 1 - (it.up || 0));
    if (it.tops) { const y = GY - TABLE - r.length + 1; it.tops.forEach((ch, i) => fill(c, it.x - 3 + i * 2, y - 1, 2, 2, FP_PAL[ch])); }
  }
}
function render(st, t) {
  const cv = st.canvas;
  if (!cv || !cv.isConnected) return;
  const c = cv.getContext("2d");
  c.clearRect(0, 0, cv.width, cv.height);
  st.W.spin = Math.floor(t / (st.W.wind ? 90 : 320));
  const home = st.kind === "home";
  if (cv.style) cv.style.opacity = st.veil;
  if (home) drawWindow(c, st, t); else drawSquare(c, st, t);
  // the people: those further back first; whoever sits on shoulders after the one below
  const order = [...st.people].sort((a, b) => (a.z || 0) - (b.z || 0) || (b.y || 0) * 0 );
  for (const p of order) {
    if (p.who === "dog") { picture(c, DOG[p.bark ? 2 : p.step != null ? p.step % 2 : p.sit ? 3 : 0], p.x - 5, GY - 9 - (p.jump || 0), { flip: p.d < 0, alpha: p.alpha }); if ((st.W.wet || st.W.cold) && !home && !p.sit) { fill(c, p.x - 4, GY - 5 - (p.jump || 0), 8, 2, FP_PAL.P, p.alpha); fill(c, p.x - 4, GY - 3 - (p.jump || 0), 8, 1, FP_PAL.C, p.alpha); } if (p.bow) picture(c, [".G.R.", "GGWRR", ".G.R."], p.x + (p.d > 0 ? 0 : -4), GY - 5, { alpha: p.alpha }); if (p.tied) { const x = p.x + (p.d > 0 ? -4 : -1); picture(c, ["W", "W", "W", "W"], x + 2, GY - 5, { alpha: p.alpha, ring: false }); picture(c, THINGS.knot, x, GY - 8, { alpha: p.alpha }); } }
    else drawFigure(c, p, st.W, GY);
  }
  if (st.stool != null && home) { fill(c, st.stool - 4, GY - 5, 9, 2, "#8a5a34"); for (const dx of [-3, 3]) fill(c, st.stool + dx, GY - 3, 1, 4, "#6d5540"); }
  if (home) drawTable(c, st);
  // what is in a hand over the table is drawn again above it
  if (home) for (const p of order) if (p.over) drawFigure(c, { ...p, armsOnly: true }, st.W, GY);
  if (!home) { drawMarks(c, st, t); }
  for (const b of st.barks) if (t - b.t0 < 900) { const g = new Map(); stroke(g, -4, -1, -5, -3, "y"); stroke(g, -1, -2, -1, -5, "y"); stroke(g, 2, -1, 3, -3, "y"); blit(c, g, b.x, b.y); }
  drawBreath(c, st, t);
  cv.dataset.state = JSON.stringify({
    w: st.sp.w, scene: st.scene, n: st.n || 0, beat: st.beat, strings: st.strings || 0, cord: st.cord || 0, bell: st.bell ? 1 : 0, pose: bellPose(st, t), notes: (st.notes || []).length, sag: st.sag == null ? null : Math.round(st.sag), lying: !!st.lying, rings: st.rings || 0, tip: flagAt(st, t).tip ? 1 : 0, shout: st.shout && t - st.shout.t0 < 2100 ? (st.shout.big ? 2 : 1) : 0,
    blooms: st.blooms.filter((b) => t >= b.t0 && (t - b.t0) * (b.pace || 1) < LIFE).map((b) => [b.colour, Math.round(t - b.t0)]), pin: st.pin ? 1 : 0, ladders: st.ladders.length, birds: st.birds.map((q) => [Math.round(q.x), Math.round(q.y)]), table: st.table ? 1 : 0, veil: st.veil, things: st.things.map((i) => i.k),
    arcade: !!st.sp.storm, edge: !!st.edge,
    people: st.people.filter((p) => p.alpha > 0.5).map((p) => ({ who: p.who, x: Math.round(p.x), y: Math.round((p.y || 0) + (p.jump || 0)), view: p.view, up: [p.l, p.r].filter((a) => a && armOf({ a }, "a")[1] <= -8).length, hold: Object.values(p.hold || {}).filter(Boolean), ribbon: p.ribbon !== false, rosette: !!p.rosette, sit: !!p.sit, bow: !!p.bow, tied: !!p.tied, look: !!p.look, shut: !!p.shut, d: p.d, point: p.point || "", dip: p.dip ? 1 : 0, pour: p.pour ? 1 : 0 })),
  });
}

// ---- the stage on the card or, with none, on the bottom edge of the screen
const H_PX = BOX_H * 2;
function cardsFor(run) {
  return DECOR.forPass(run.owner).filter((c) => c.room >= H_PX && c.width >= 180 && c.top < innerHeight * 0.95);
}
function pickStageCard(run, kind) {
  const F = run.fp, cards = cardsFor(run);
  const kept = F[kind] && F[kind].card && cards.find((c) => c.el === F[kind].card);
  if (kept) return kept;
  const ranked = blankFirst([...cards].sort((a, b) => b.width - a.width || b.room - a.room), { w: 120, up: H_PX });
  if (kind === "home") { const other = ranked.find((c) => c.width >= 220 && !(F.square && F.square.card === c.el)); if (other) return other; }
  return ranked[0] || null;
}
const bareStage = (kind, w) => ({ kind, edge: false, sp: spots(w), W: {}, people: [], blooms: [], barks: [], birds: [], ladders: [], things: [], notes: [], tw: [], strings: 0, veil: 1 });
function newStage(run, kind, card) {
  const st = { ...bareStage(kind, card ? Math.floor(card.width / 2) : Math.min(160, Math.floor(innerWidth / 2))), card: card ? card.el : null, edge: !card, W: weatherOf(run.ctx()) };
  const mount = (host, w) => {
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = BOX_H;
    cv.dataset.fp = kind;
    cv.style.cssText = `position:absolute;left:0;top:0;width:${w * 2}px;height:${H_PX}px;image-rendering:pixelated`;
    host.replaceChildren(cv);
    st.canvas = cv;
    render(st, now());
  };
  if (card) {
    st.d = run.decorate({
      id: `fp-${kind}`, zone: "top", h: H_PX, inset: 0, sink: 2,
      pick: (cards) => cards.filter((c) => c.el === st.card),
      draw: (box) => { const w = Math.floor(box.w / 2); mount(box.el, w); },
      grow: (box) => fadeIn(box, 600), leave: (g) => fadeOut(g, LEAVE),
    });
    st.el = () => st.d.g;
  } else {
    const w = st.sp.w, host = document.createElement("div");
    host.dataset.sfFixed = "";
    host.style.cssText = `position:fixed;left:${Math.round((innerWidth - w * 2) / 2)}px;top:${innerHeight - H_PX}px;width:${w * 2}px;height:${H_PX}px`;
    run.stage.appendChild(host);
    mount(host, w);
    run.fx(host, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    run.atEnd(() => run.fx(host, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.catch(() => {}));
    st.host = host;
    st.el = () => host;
  }
  return st;
}
const LEAVE = 700; // how long a stage takes to fade before another stands in its place
function dropStage(run, st) {
  if (st.d) DECOR.retire(st.d);
  else if (st.host) { const h = st.host; run.fx(h, [{ opacity: 1 }, { opacity: 0 }], { duration: LEAVE, fill: "forwards" }).finished.then(() => h.remove(), () => h.remove()); }
}
function tickLoop(run) {
  const F = run.fp;
  if (F.ticking) return;
  F.ticking = true;
  const step = () => {
    const t = now();
    for (const kind of ["square", "home"]) {
      const st = F[kind];
      if (st) { advance(st, t); render(st, t); }
    }
    run.later(60, step);
  };
  step();
}

// ---- the scenes
const wait = (X, ms) => X.run.sleep(ms);
const beat = (X, k) => { X.st.beat = String(k); X.run.stage.dataset.beat = String(k); };
const moveArm = (X, p, side, to, ms = 350) => tween(X.st, p, side, to, ms);
// Where the blossoms open: over the roofs on both sides, or (o.right) only to the right, where the boy's free hand is.
function bloomSpots(st, right) {
  const { w, bx } = st.sp, mid = Math.round(w / 2);
  if (st.edge) return right ? [mid + 12, mid + 62, mid + 37] : [Math.round(w * 0.2), Math.round(w * 0.8)];
  const hi = w - 11, lo = Math.min(hi, bx + BALCONY + 14);
  return right ? [lo, hi, Math.round((lo + hi) / 2)] : [Math.max(9, bx - BALCONY - 14), lo];
}
const bloom = (X, colour, i, right) => {
  const { st } = X, xs = bloomSpots(st, right), b = { x: xs[i % xs.length], y: st.edge ? 12 : GY - 56 + (i % 3), colour, t0: now(), pace: right && Math.abs(xs[1] - xs[0]) < 16 ? 1.6 : 1 }; // with room for only one, it is gone before the next opens
  st.blooms = st.blooms.filter((q) => now() - q.t0 < LIFE);
  st.blooms.push(b);
  return b;
};

// The people of the square, standing: what each one holds and how it is turned, by the weather.
const UP = 17; // how high the boy sits: his father's whole head shows between his legs
const restOf = (p, side) => {
  if (p.who === "boy") return side === "l" ? (p.view === "side" ? [7, 1] : "hold") : "lap";
  if (side === "r") return "down";
  return p.who === "father" ? (p.view === "side" ? [3, -4] : "ankle") : p.hold.l === "umbrella" ? (p.view === "side" ? "umbSide" : "umb") : p.hold.l === "fan" ? "fan" : "down";
};
const upOf = (p, side, big) => {
  if (p.who === "boy") return side === "l" && big ? [2, -8] : [2, -7];
  if (side === "l" && p.who === "father") return restOf(p, "l");
  if (side === "l" && p.hold.l) return p.hold.l === "fan" ? "fanUp" : p.view === "side" ? "umbSideUp" : "umbUp";
  return "up";
};
function crowdOf(st) {
  const { W, sp } = st, out = [], dry = !W.wet && !W.storm;
  const list = st.edge ? [["father", -24], ["girl", -6], ["mother", 8], ["gran", 22], ["dog", 38]].map(([k, dx]) => [k, Math.round(sp.w / 2) + dx]) : lineUp(sp.w, sp.storm);
  list.forEach(([who, x], i) => {
    if (who === "dog") return out.push({ who, x, d: -1, alpha: 1, bow: true, hold: {} });
    const side = sp.storm || who === "gran" || (who === "c3") || (who === "c5");
    const p = person(who, x, { view: side ? "side" : "back", d: x > sp.bx ? -1 : 1, look: false });
    if (W.wet && who !== "father") { p.hold.l = "umbrella"; p.high = (i % 2) * 2; if (p.view === "side" && who !== "gran") p.view = "back"; p.l = restOf(p, "l"); }
    if (W.hot && dry && /^c[246]$|mother/.test(who)) { p.hold.l = "fan"; p.l = "fan"; }
    out.push(p);
    if (who === "father") {
      const boy = person("boy", x, { y: 12, view: p.view, d: p.d, z: -1, noLegs: false, l: p.view === "side" ? [7, 1] : "hold", hold: { l: "pinwheel" }, r: "lap" });
      p.l = "ankle"; p.holds = boy; boy.on = p;
      out.push(boy);
    }
  });
  // the boy is drawn behind his father's head but above the shoulders
  const boy = out.find((p) => p.who === "boy");
  if (boy) { boy.z = 1; boy.noLegs = true; boy.y = UP; }
  for (const p of out) { p.v0 = p.view; p.d0 = p.d; }
  return out;
}
// Everybody as he stands in the crowd, at once: the end of a chat.
const calm = (st) => {
  st.lively = null;
  for (const p of st.people) { p.sit = false; p.point = ""; p.until = 0; p.d = p.d0 || p.d; p.jump = 0; if (p.who !== "dog") { p.view = p.v0 || p.view; p.look = false; } }
};
// A square that waits is never still: about every second somebody does something small.
// Two turn to each other and one waves, the girl stands on tiptoe, the grandmother points
// at the bell, the boy lifts his pinwheel, the dog sits down and gets up again.
const CHAT = ["greet", "boy", "sit", "girl", "greet", "gran", "greet", "boy", "girl", "dog"];
function liven(st, t) {
  const L = st.lively, set = (p, side, to, ms) => tween(st, p, side, to, ms);
  for (const p of st.people) if (p.until && t >= p.until) {
    p.until = 0; p.point = "";
    if (p.who === "girl") set(p, "jump", 0, 250);
    if (p.who !== "boy" && p.who !== "dog") { p.view = p.v0; p.d = p.d0; p.look = false; }
    if (p.who !== "dog") { set(p, "r", restOf(p, "r"), 300); if (p.who === "boy") set(p, "l", restOf(p, "l"), 300); }
  }
  if (!L || t < L.next) return;
  const free = (p) => p && p.alpha === 1 && !p.walk && !p.until && !p.busy, adults = st.people.filter((p) => !["dog", "boy", "father"].includes(p.who)).sort((a, b) => a.x - b.x);
  for (let n = 0; n < CHAT.length; n++) {
    const what = CHAT[L.k++ % CHAT.length], p = find(st, what === "sit" || what === "dog" ? "dog" : what);
    if (what === "greet") {
      const pairs = adults.slice(1).map((b, i) => [adults[i], b]).filter(([a, b]) => free(a) && free(b) && b.x - a.x < 34);
      if (!pairs.length) continue;
      const [a, b] = pairs[(L.pair = (L.pair || 0) + 1) * 2 % pairs.length], who = L.k % 2 ? a : b;
      for (const [q, d] of [[a, 1], [b, -1]]) { q.d = d; q.until = t + 1900; if (st.W.wet) q.look = true; else q.view = "side"; }
      set(who, "r", who.view === "side" ? [6, -4] : d2(who), 300);
    } else if (!free(p)) continue;
    else if (what === "boy") { p.until = t + 1300; set(p, "l", upOf(p, "l", true), 400); }
    else if (what === "girl") { p.until = t + 1500; p.look = true; set(p, "jump", 2, 250); }
    else if (what === "gran") { p.until = t + 1900; p.look = true; p.point = "r"; p.d = st.sp.bx > p.x ? 1 : -1; set(p, "r", [4, -10], 400); }
    else if (what === "sit") p.sit = true;
    else { p.sit = false; p.d = -p.d; }
    break;
  }
  L.next = t + 950;
}
const d2 = (p) => (p.d > 0 ? [5, -4] : [4, -6]);
const stand = (st) => {
  const key = `crowd ${st.sp.w} ${st.sp.storm} ${st.W.wet} ${st.W.hot}`;
  if (st.castKey !== key) { st.castKey = key; st.people = crowdOf(st); st.tw = []; }
  for (const p of st.people) { p.walk = null; p.alpha = 1; p.point = ""; }
  calm(st);
};
const BAND = ["trumpet", "tuba", "drummer"];
const humans = (st) => st.people.filter((p) => p.who !== "dog" && !BAND.includes(p.who));
// Heads back, each face turned to what is looked at.
const lookAt = (st, x) => { for (const p of humans(st)) { p.look = true; p.d = x >= p.x ? 1 : -1; } };

// Every free arm goes up, and the umbrella with it; the father holds the boy with one hand.
function shout(X, big) {
  for (const p of humans(X.st)) for (const side of ["l", "r"]) moveArm(X, p, side, upOf(p, side, big), 300);
  X.st.shout = { t0: now(), big };
}
function armsDown(X) {
  for (const p of humans(X.st)) { p.point = ""; for (const side of ["l", "r"]) moveArm(X, p, side, restOf(p, side), 350); }
}
// The boy's straight arm towards a blossom.
function pointAt(X, boy, b) {
  const dx = b.x - (boy.x + 2), dy = b.y - (GY - (boy.y || 0) - 7), n = Math.hypot(dx, dy) || 1;
  boy.point = "r";
  moveArm(X, boy, "r", [(dx / n) * 8, (dy / n) * 8], 350);
}

// The two pigeons: on the rail, or beside the string along the bottom of the screen.
const edgePin = (w) => Math.min(w - 10, Math.round(w / 2) + 62);
const pigeons = (st) => {
  const mid = Math.round(st.sp.w / 2), y = st.edge ? GY - 5 : GY - FLOOR - 11;
  return st.edge ? [{ x: mid - 46, y, k: 0 }, { x: mid + 38, y, k: 3, flip: true }] : [{ x: st.sp.bx + 9, y, k: 0 }, { x: st.sp.bx + 24, y, k: 3, flip: true }];
};
// The end of a gathering: every head goes back to the balcony, the grandmother points at the bell, the boy lifts his pinwheel.
async function lookUp(X) {
  const { st } = X, gran = find(st, "gran"), boy = find(st, "boy"), girl = find(st, "girl");
  calm(st); armsDown(X); lookAt(st, st.sp.bx);
  if (gran) { gran.point = "r"; moveArm(X, gran, "r", [4, -10], 500); }
  if (!(await wait(X, 900))) return false;
  if (boy) moveArm(X, boy, "l", upOf(boy, "l", true), 500);
  if (!(await wait(X, 900))) return false;
  if (girl) tween(st, girl, "jump", 2, 250);
  if (!(await wait(X, 1200))) return false;
  if (girl) tween(st, girl, "jump", 0, 250);
  armsDown(X);
  if (!(await wait(X, 500))) return false;
  // and the small talk goes on until the next sequence begins
  st.lively = { k: 2, next: 0 };
  return true;
}
const SCENES = {
  async "square-empty"(X) {
    X.st.birds = pigeons(X.st);
    return wait(X, 10000);
  },
  async "square-after"(X) {
    const { st, ctx } = X, sp = st.sp;
    st.birds = pigeons(st);
    const lies = ctx.phase === "dawn" || (ctx.phase === "night" && !!ctx.rising);
    st.pin = !lies ? 0 : st.edge ? edgePin(sp.w) : (sp.lamp == null ? sp.w - 7 : sp.lamp) - 9;
    if (!lies) return wait(X, 10000);
    const q = st.birds[1], home = { x: q.x, y: q.y };
    if (!(await wait(X, 2000))) return false;
    // down from the rail on its wings, a look at the pinwheel, and back
    q.f = 2; q.flip = false;
    tween(st, q, "x", st.pin - 12, 1600); tween(st, q, "y", GY - 5, 1600);
    if (!(await wait(X, 1600))) return false;
    q.f = null;
    if (!(await wait(X, 3600))) return false;
    q.f = 2; q.flip = true;
    tween(st, q, "x", home.x, 1600); tween(st, q, "y", home.y, 1600);
    if (!(await wait(X, 1600))) return false;
    q.f = null;
    return wait(X, 1400);
  },
  async bunting(X) {
    const { st } = X, [a, b] = buntingEnds(st);
    const n = Math.min(3, (X.D.st.strings || 0) + 1);
    diaryMark(X.D, "strings", n);
    const h = (st.edge ? LOW : STRINGS)[n - 1], ly = Math.max(0, h - 16), hoods = st.W.wet || st.W.storm;
    st.strings = n; st.up = st.edge; st.sag = 20; st.drop = h; st.stringAlpha = 0;
    tween(st, st, "stringAlpha", 1, 700);
    st.ladders = [{ x: a + 7, h: 24 }, { x: b - 15, h: 24 }];
    const climber = (who, x, from) => { const p = person(who, from, { view: "side", hood: hoods, alpha: 0 }); walkTo(st, p, x, 16, { fadeIn: true }); return p; };
    st.castKey = "ladders";
    st.people = [climber("c1", a + 6, a - 10), climber("c6", b - 14, b + 2)];
    if (!(await wait(X, 1300))) return false;
    // each takes an end of the string up a ladder
    for (const p of st.people) { p.hold = { r: "string" }; moveArm(X, p, "r", [3, 1], 300); moveArm(X, p, "l", [2, 2], 300); tween(st, p, "y", ly, 1500); }
    tween(st, st, "drop", 0, 1500);
    if (!(await wait(X, 1800))) return false;
    // they pull it tight, and tie it off
    tween(st, st, "sag", 3, 3000);
    for (const p of st.people) { moveArm(X, p, "r", [5, 0], 3000); }
    if (!(await wait(X, 3300))) return false;
    for (let k = 0; k < 6; k++) {
      for (const p of st.people) moveArm(X, p, "l", k % 2 ? [4, 1] : [5, 0], 300);
      if (!(await wait(X, 380))) return false;
    }
    // down again and off; the ladders stay for the next string
    for (const p of st.people) { p.hold = {}; moveArm(X, p, "l", "down", 500); moveArm(X, p, "r", "down", 500); tween(st, p, "y", 0, 1200); }
    if (!(await wait(X, 1500))) return false;
    walkTo(st, st.people[0], a - 10, 16, { fadeOut: true }); walkTo(st, st.people[1], b + 2, 16, { fadeOut: true });
    if (!(await wait(X, 1200))) return false;
    st.people = [];
    return wait(X, 800);
  },
  async gather(X) {
    const { st } = X, sp = st.sp, w = sp.w, speed = Math.max(16, w / 10);
    if (st.gathered) {
      // the square is full already: everybody stays, looks about, and up at the balcony once more
      stand(st); armsDown(X);
      st.lively = { k: 4, next: 0 };
      if (!(await wait(X, 10000))) return false;
      return lookUp(X);
    }
    st.castKey = ""; stand(st); st.lively = { k: 0, next: 0 };
    const all = st.people, targets = new Map(all.map((p) => [p, p.x]));
    const father = all.find((p) => p.who === "father"), boy = all.find((p) => p.who === "boy");
    // the boy walks at his father's side until he is lifted up
    const on = boy && father;
    if (on) { boy.y = 0; boy.noLegs = false; boy.z = 0; boy.view = "side"; boy.l = "carry"; father.l = "down"; boy.busy = father.busy = true; }
    // from both ends, the furthest first, one body width apart
    const walkers = all.filter((p) => p !== boy);
    const left = walkers.filter((p) => targets.get(p) <= w * 0.55).sort((a, b) => targets.get(b) - targets.get(a));
    const right = walkers.filter((p) => targets.get(p) > w * 0.55).sort((a, b) => targets.get(a) - targets.get(b));
    const view = new Map(all.map((p) => [p, p.view])), step = (14 / speed) * 1000;
    // those to the left of the father wait until the boy is up
    const at = on ? left.indexOf(father) : left.length - 1, first = left.slice(0, at + 1), later = left.slice(at + 1);
    const send = (p, from, d, delay) => { p.x = from; p.d = d; p.alpha = 0; if (p.who !== "dog") p.view = "side"; return walkTo(st, p, targets.get(p), speed, { delay, fadeIn: true }); };
    for (const p of later) p.alpha = 0;
    let longest = 0;
    first.forEach((p, i) => { longest = Math.max(longest, send(p, 8, 1, i * step)); });
    right.forEach((p, i) => { longest = Math.max(longest, send(p, w - 10, -1, i * step)); });
    for (const p of later) p.x = -40;
    if (on) {
      boy.x = 8; boy.d = 1; boy.alpha = 0;
      const i = first.indexOf(father);
      // the boy walks a step behind his father
      walkTo(st, boy, Math.max(8, targets.get(father) - 19), speed, { delay: i * step + (19 / speed) * 1000, fadeIn: true });
    }
    if (!(await wait(X, longest + 100))) return false;
    for (const p of [...first, ...right]) { p.until = 0; if (p.who === "dog") p.d = -1; else { p.view = view.get(p); p.d = p.d0; } }
    if (on) {
      // up he goes, in both his father's hands
      father.view = "back"; boy.view = "back"; boy.l = "hold";
      walkTo(st, boy, father.x - 10, speed);
      moveArm(X, father, "l", [4, 4], 500); moveArm(X, father, "r", [4, 4], 500);
      if (!(await wait(X, 700))) return false;
      boy.view = "back"; boy.z = 1; boy.walk = null; moveArm(X, boy, "l", "hold", 300);
      tween(st, boy, "x", father.x, 1400); tween(st, boy, "y", UP, 1400);
      moveArm(X, father, "l", [2, -7], 1400); moveArm(X, father, "r", [2, -7], 1400);
      if (!(await wait(X, 1400))) return false;
      boy.noLegs = true;
      father.view = father.v0; boy.view = boy.v0; boy.d = boy.d0; boy.busy = false;
      moveArm(X, father, "r", "down", 600); moveArm(X, father, "l", "ankle", 600); moveArm(X, boy, "l", restOf(boy, "l"), 400);
    }
    let rest = 0;
    later.forEach((p, i) => { rest = Math.max(rest, send(p, 8, 1, i * step)); });
    if (later.length && !(await wait(X, rest + 100))) return false;
    for (const p of later) { p.until = 0; p.view = view.get(p); p.d = p.d0; }
    // the place by the lamp post is hers; they greet each other, and then everybody looks up
    st.gathered = true;
    if (!(await wait(X, later.length ? 4500 : 7000))) return false;
    return lookUp(X);
  },
  async grito(X) {
    const { st, W } = { st: X.st, W: X.st.W };
    stand(st);
    st.cord = 0; st.bell = 0; st.rings = 0; st.tip = 0; st.shout = null;
    lookAt(st, st.sp.bx);
    armsDown(X);
    beat(X, 1);
    if (!(await wait(X, 2600))) return false;
    beat(X, 2);
    tween(st, st, "cord", 1, 700);
    if (!(await wait(X, 700))) return false;
    st.bell = now();
    for (let i = 1; i <= 3; i++) { if (!(await wait(X, 800))) return false; st.rings = i; }
    if (!(await wait(X, 900))) return false;
    beat(X, 3);
    st.tip = now(); tween(st, st, "cord", 0, 900);
    if (!(await wait(X, 4400))) return false;
    // the three shouts
    for (let i = 0; i < 3; i++) {
      beat(X, i ? 5 : 4);
      shout(X, i === 2);
      if (!(await wait(X, i === 2 ? 2600 : 1900))) return false;
      armsDown(X);
      if (!(await wait(X, 1000))) return false;
    }
    beat(X, 6);
    st.bell = 0; st.rings = 0;
    const girl = find(st, "girl"), gran = find(st, "gran"), dog = find(st, "dog");
    if (gran) { gran.look = false; gran.shut = true; gran.hold.r = "corner"; moveArm(X, gran, "r", "eye", 600); }
    if (dog) { dog.bark = true; st.barks.push({ x: dog.x - 3, y: GY - 12, t0: now() }); }
    for (let i = 0; i < 4 && girl; i++) {
      tween(st, girl, "jump", 5, 220);
      if (!(await wait(X, 260))) return false;
      tween(st, girl, "jump", 0, 220);
      if (!(await wait(X, 300))) return false;
    }
    if (dog) dog.bark = false;
    if (gran) { gran.shut = false; gran.look = true; moveArm(X, gran, "r", "down", 600); }
    if (!(await wait(X, 600))) return false;
    if (gran) gran.hold.r = null;
    beat(X, 7);
    const many = W.storm ? 0 : W.wet ? 2 : 4;
    for (let i = 0; i < many; i++) { const b = bloom(X, i % 3, i); lookAt(st, b.x); if (!(await wait(X, 1700))) return false; }
    return wait(X, 2600);
  },
  async fireworks(X) {
    const { st } = X, W = st.W, sp = st.sp;
    stand(st);
    st.cord = 0; st.bell = 0; st.rings = 0; st.shout = null;
    lookAt(st, bloomSpots(st, true)[0]);
    armsDown(X);
    const wide = !st.edge && !sp.storm && sp.w >= 165, band = [];
    if (wide || (!st.edge && sp.storm && sp.w >= 220)) {
      // drum, tuba, trumpet, the trumpet outermost and turned away, so that no instrument is before a face
      const from = sp.storm ? sp.w - 7 : 5, out = sp.storm ? 1 : -1;
      (sp.storm ? [["drummer", 34], ["tuba", 23], ["trumpet", 11]] : [["drummer", 33], ["tuba", 22], ["trumpet", 10]]).forEach(([who, x], i) => {
        const p = person(who, from, { view: "side", alpha: 0, hold: who === "drummer" ? { l: "drum", r: "stick" } : { r: who }, r: who === "drummer" ? [4, 1] : who === "tuba" ? [4, 5] : [4, 4], l: who === "drummer" ? [2, 4] : [3, 3] });
        p.face = who === "trumpet" ? out : -out;
        st.people.push(p); band.push(p);
        walkTo(st, p, sp.storm ? sp.w - x : x, 18, { delay: i * 750, fadeIn: true });
      });
    }
    const boy = find(st, "boy");
    let k = 0;
    for (let i = 0; i < 6; i++) {
      if (!W.storm && !(W.wet && i % 2)) { const b = bloom(X, i % 3, i, true); lookAt(st, b.x); if (boy) pointAt(X, boy, b); }
      else if (W.storm) lookAt(st, sp.bx);
      for (let j = 0; j < 6; j++) {
        for (const p of band) if (!p.walk && !p.set) { p.set = true; p.d = p.face; if (p.who === "trumpet") { moveArm(X, p, "r", [4, -1], 300); moveArm(X, p, "l", [5, 0], 300); } }
        const singers = W.storm && !band.length ? humans(st).filter((p) => p.who !== "boy" && p.who !== "father" && !(boy && Math.abs(p.x - boy.x) < 15)) : [];
        const q = band[k % 3] || singers[(k >> 1) % (singers.length || 1)];
        if (q && !q.walk && j % 2 === 0) st.notes.push({ x: q.x - 2 + (q.face || 0) * 3, y: st.edge ? GY - 36 : GY - 32 - (q.y || 0), t0: now() });
        const dr = band[0];
        if (dr && !dr.walk) moveArm(X, dr, "r", j % 2 ? [4, 2] : [4, -1], 200);
        k++;
        if (!(await wait(X, 380))) return false;
      }
      if (boy && W.wet && boy.point) { boy.point = ""; moveArm(X, boy, "r", "lap", 300); }
    }
    if (boy) { boy.point = ""; moveArm(X, boy, "r", "lap", 400); }
    // the trio goes back the way it came, the outermost first
    let gone = 0;
    [...band].reverse().forEach((p, i) => { if (p.who === "trumpet") moveArm(X, p, "r", [4, 4], 300); gone = Math.max(gone, walkTo(st, p, sp.storm ? sp.w - 7 : 5, 18, { delay: i * 750, fadeOut: true })); });
    if (!(await wait(X, Math.max(1400, gone + 100)))) return false;
    st.people = st.people.filter((p) => !band.includes(p));
    return true;
  },
  async "day-off"(X) {
    const { st } = X, sp = st.sp, w = sp.w, speed = Math.max(18, w / 10);
    const found = !!X.D.st.found, lamp = sp.lamp == null ? w - 12 : sp.lamp;
    const who = !st.edge && w < 150 ? ["boy", "girl", "father", "gran", "dog"] : ["boy", "girl", "father", "mother", "gran", "dog"];
    const gap = w < 150 ? 13 : 15;
    const lies = st.edge ? edgePin(w) : lamp - 7; // where the small hours and the dawn left it
    st.pin = !found ? lies : 0;
    st.castKey = "walk";
    const lead = lies - 7;
    st.people = who.map((k, i) => {
      if (k === "dog") return { who: k, x: 6, d: 1, alpha: 0, bow: true, hold: {} };
      const p = person(k, 6, { view: "side", alpha: 0, d: 1 });
      if (st.W.wet && k !== "boy" && k !== "father") { p.hold.l = "umbrella"; p.l = "umbSide"; p.high = (i % 2) * 2; }
      if (k === "boy" && found) { p.hold.r = "pinwheel"; p.r = "carry"; }
      if (k === "girl") p.ribbon = !X.D.st.tied;
      return p;
    });
    let longest = 0;
    st.people.forEach((p, i) => { longest = Math.max(longest, walkTo(st, p, Math.max(6, lead - i * gap), speed, { delay: (i * gap * 1000) / speed, fadeIn: true })); });
    const boy = st.people[0];
    if (!(await wait(X, longest + 200))) return false;
    if (st.pin) {
      // he bends for it, and it comes up in his hand
      boy.bow = 2;
      moveArm(X, boy, "r", [7, 3], 500);
      if (!(await wait(X, 700))) return false;
      st.pin = 0; boy.hold.r = "pinwheel";
      diaryMark(X.D, "found");
      moveArm(X, boy, "r", "carry", 700); boy.bow = 0;
      if (!(await wait(X, 1000))) return false;
    }
    // one more look up at the bell
    for (const p of st.people) { if (p.who === "dog") p.d = -1; else { p.d = st.edge || p.x < sp.bx ? 1 : -1; p.look = true; } }
    if (!st.edge) { boy.view = "back"; boy.r = "hold"; } // his pinwheel to the side away from his sister
    if (!(await wait(X, 2600))) return false;
    boy.view = "side"; boy.r = "carry";
    let out = 0;
    st.people.forEach((p, i) => { p.look = false; p.d = 1; out = Math.max(out, walkTo(st, p, w - 6, speed, { delay: (i * gap * 1000) / speed, fadeOut: true })); });
    return wait(X, out + 400);
  },
  async "dress-up"(X) {
    const { st } = X, w = st.sp.w, mid = Math.round((w - (st.edge || w < 150 ? 28 : 34)) / 2);
    st.W.indoor = true;
    const x = (dx) => Math.max(8, mid + dx), onTable = [{ k: "rosette", x: x(-27) }, { k: "bow", x: x(-16) }];
    st.table = { x0: x(-31), x1: x(-12) };
    if (st.castKey === "dress") {
      // dressed they stay: the picture goes softly, and the next morning's begins
      tween(st, st, "veil", 0, 800);
      if (!(await wait(X, 900))) return false;
      st.castKey = "";
    }
    if (st.castKey !== "dress") {
      st.castKey = "dress";
      st.things = onTable; st.tw = st.tw.filter((q) => q.o === st);
      st.people = [person("boy", x(-38), { view: "front" }), person("father", x(-20), { view: "front", over: true }), person("mother", x(13), { view: "side", d: 1 }), person("girl", x(25), { view: "front", ribbon: false, slipped: true }), { who: "dog", x: x(-3), d: -1, alpha: 1, hold: {} }];
    }
    if (st.veil === 0) tween(st, st, "veil", 1, 800);
    const [boy, father, mother, girl, dog] = ["boy", "father", "mother", "girl", "dog"].map((k) => find(st, k));
    if (!(await wait(X, 1500))) return false;
    // the ribbon: her hand to where it hangs, up to the hair, and tied
    moveArm(X, mother, "r", [6, 2], 600);
    if (!(await wait(X, 700))) return false;
    girl.slipped = false; mother.hold.r = "ribbon";
    moveArm(X, mother, "r", [7, -6], 900);
    if (!(await wait(X, 1100))) return false;
    for (let k = 0; k < 4; k++) { moveArm(X, mother, "r", k % 2 ? [7, -6] : [6, -5], 200); if (!(await wait(X, 250))) return false; }
    mother.hold.r = null; girl.ribbon = true;
    moveArm(X, mother, "r", "down", 500);
    // the rosette from the table to the boy's shirt
    moveArm(X, father, "l", [3, 7], 500);
    if (!(await wait(X, 650))) return false;
    st.things = st.things.filter((i) => i.k !== "rosette"); father.hold.l = "rosette";
    // he goes to the boy with it: an arm is no longer than an arm
    moveArm(X, father, "l", [4, 4], 500);
    if (!(await wait(X, walkTo(st, father, x(-29), 14) + 60))) return false;
    moveArm(X, father, "l", [father.x - 4 - boy.x, 8], 500);
    if (!(await wait(X, 1100))) return false;
    father.hold.l = null; boy.rosette = true;
    moveArm(X, father, "l", "down", 500);
    if (!(await wait(X, 400 + walkTo(st, father, x(-20), 14, { delay: 300 })))) return false;
    // and the bow from the table to the dog's collar
    moveArm(X, father, "r", [1, 7], 500);
    if (!(await wait(X, 650))) return false;
    st.things = []; father.hold.r = "bow";
    moveArm(X, father, "r", [4, 4], 400);
    if (!(await wait(X, walkTo(st, father, x(-13), 14) + 60))) return false;
    father.bow = 2;
    moveArm(X, father, "r", [dog.x - 2 - (father.x + 3), 7], 500);
    if (!(await wait(X, 1000))) return false;
    father.hold.r = null; dog.bow = true;
    moveArm(X, father, "r", "down", 500); father.bow = 0;
    if (!(await wait(X, 500))) return false;
    // twice round to look at it
    for (let k = 0; k < 4; k++) { dog.d = -dog.d; tween(st, dog, "jump", 2, 150); if (!(await wait(X, 220))) return false; tween(st, dog, "jump", 0, 150); if (!(await wait(X, 260))) return false; }
    dog.d = -1;
    // and they look at each other: the mother at the girl, the father at the boy, then all across the table
    for (const [p, d] of [[father, -1], [boy, 1], [girl, -1]]) { p.view = "side"; p.d = d; }
    if (!(await wait(X, 500))) return false;
    tween(st, girl, "jump", 2, 200);
    if (!(await wait(X, 300))) return false;
    tween(st, girl, "jump", 0, 200);
    if (!(await wait(X, 1100))) return false;
    mother.d = -1; father.d = 1;
    if (!(await wait(X, 500))) return false;
    moveArm(X, boy, "r", [5, -4], 400); moveArm(X, mother, "r", [6, 0], 500);
    if (!(await wait(X, 1400))) return false;
    moveArm(X, boy, "r", "down", 400); moveArm(X, mother, "r", "down", 400); dog.d = 1;
    return wait(X, 1600);
  },
  async pozole(X, small) {
    const { st } = X, w = st.sp.w;
    st.W.indoor = true;
    const lap = (p) => (p.who === "girl" || p.who === "boy" ? [2, 3] : "lap"); // a child's hands lie on both sides of the bowl, so that it is seen
    const roomy = w >= 112, gap = w >= 150 ? 17 : 15, seats = roomy ? ["mother", "father", "girl", "boy"] : ["father", "girl", "boy"];
    const last = 20 + gap * (seats.length - 1), long = last + (w >= 105 ? 16 : 7), g0 = 23 + Math.max(0, Math.round((w - 24 - long - (small ? 18 : 2)) / 2));
    const again = st.castKey === (small ? "left" : "pozole"), empty = small ? "bowlSmallEmpty" : "bowlEmpty", full = small ? "bowlSmall" : "bowl";
    const WORK = g0 - 2, POT = g0 - 13, STACK = g0 + 9, served = seats.length - (small ? 2 : 1); // the others have theirs already
    if (!again) {
      st.castKey = small ? "left" : "pozole";
      const gran = person("gran", g0, { view: "front", over: true, hold: { l: "ladle" }, rim: { y: -14, x0: -20, x1: -7 } });
      st.people = [gran, ...seats.map((k, i) => person(k, g0 + 20 + i * gap, { view: "front", over: true, y: k === "girl" ? 2 : k === "boy" ? 5 : 0, shut: k === "boy" && !small, tilt: k === "boy" && !small ? -1 : 0, ribbon: !small }))];
      for (const p of st.people) { p.l = lap(p); p.r = lap(p); }
      gran.l = [g0 - 4 - (POT + 2), -7]; gran.dip = true;
      if (small) { diaryMark(X.D, "tied"); st.people.push({ who: "dog", x: Math.min(w - 7, g0 + long + 9), d: -1, alpha: 1, tied: true, hold: {} }); }
      st.things = [{ k: "pot", x: POT }, ...["radish", "lettuce", "lime"].slice(roomy ? 0 : 1).map((k, i) => ({ k, x: Math.round(g0 + 20 + gap * (i + 0.5)) })), ...(w >= 105 ? [{ k: "tortillas", x: g0 + last + 11 }] : []), ...seats.map((_, i) => (i < served ? { k: empty, x: STACK, up: i * 2 } : { k: full, x: g0 + 20 + i * gap, filled: true, seat: i }))];
    }
    st.table = { x0: g0 - 23, x1: g0 + long };
    const gran = find(st, "gran"), eaters = seats.map((k) => find(st, k)), line = [gran, ...eaters], boy = find(st, "boy"), girl = find(st, "girl");
    st.stool = boy.x;
    const bowls = st.things.filter((i) => /^bowl/.test(i.k)), plate = (k) => st.things.find((i) => i.k === k);
    // a hand at a thing on the table, from its own shoulder
    const at = (p, side, tx, dy = 4) => [Math.max(-4, Math.min(9, side === "r" ? tx - (p.x + 3) : p.x - 4 - tx)), p === girl || p === boy ? 1 : dy];
    const ladle = (x, y, ms) => moveArm(X, gran, "l", [g0 - 4 - x, y], ms), IN = POT + 2, OVER = WORK - 3;
    // the bowl goes from hand to hand along the table, from one seat to another (0 is the grandmother)
    const pass = async (bowl, from, to) => {
      const step = Math.sign(to - from);
      for (let j = from; j !== to; j += step) {
        const a = line[j], b = line[j + step], meet = Math.round(((j ? a.x : WORK) + (j + step ? b.x : WORK)) / 2), [sa, sb] = step > 0 ? ["r", "l"] : ["l", "r"];
        const hand = sa === "l" && a === gran ? "r" : sa;
        tween(st, bowl, "x", meet, 260); moveArm(X, a, hand, at(a, hand, meet), 260); moveArm(X, b, sb, at(b, sb, meet), 260);
        if (!(await wait(X, 270))) return false;
        moveArm(X, a, hand, lap(a), 250);
        tween(st, bowl, "x", j + step ? b.x : WORK, 260); moveArm(X, b, sb, at(b, sb, j + step ? b.x : WORK), 260);
        if (!(await wait(X, 250))) return false;
      }
      moveArm(X, line[to], step > 0 ? "l" : "r", lap(line[to]), 250);
      return true;
    };
    // the ladle: down into the pot, up over its rim, across, and emptied over the bowl
    const ladleOut = async (bowl) => {
      gran.soup = false; gran.dip = true; ladle(IN, -5, 250);
      if (!(await wait(X, 420))) return false;
      gran.soup = true; ladle(IN, -11, 350);
      if (!(await wait(X, 380))) return false;
      gran.dip = false; ladle(OVER, -11, 300);
      if (!(await wait(X, 330))) return false;
      ladle(OVER, -6, 250);
      if (!(await wait(X, 300))) return false;
      gran.pour = true;
      if (!(await wait(X, 350))) return false;
      bowl.k = full; bowl.filled = true;
      if (!(await wait(X, 250))) return false;
      gran.pour = false; gran.soup = false; ladle(OVER, -11, 220);
      if (!(await wait(X, 240))) return false;
      ladle(IN, -11, 260);
      if (!(await wait(X, 280))) return false;
      gran.dip = true; ladle(IN, -7, 220);
      return true;
    };
    if (!(await wait(X, 800))) return false;
    if (!again) {
      // she takes a bowl from the pile, fills it from the pot, and it is passed on to whose it is; the furthest first
      for (let i = served - 1; i >= 0; i--) {
        const bowl = bowls[i];
        moveArm(X, gran, "r", at(gran, "r", STACK, 3), 250);
        if (!(await wait(X, 260))) return false;
        tween(st, bowl, "x", WORK, 300); tween(st, bowl, "up", 0, 300); moveArm(X, gran, "r", at(gran, "r", WORK + 5), 300);
        if (!(await wait(X, 200))) return false;
        bowl.seat = i;
        if (!(await ladleOut(bowl)) || !(await pass(bowl, 0, i + 1))) return false;
      }
      // each takes from a plate with their own hand
      for (const [p, k, ch] of [[find(st, "mother"), "radish", "W"], [find(st, "father"), "lettuce", "I"], [girl, "lime", "e"]]) {
        if (!p) continue;
        const pl = plate(k), side = pl.x < p.x ? "l" : "r";
        moveArm(X, p, side, at(p, side, pl.x), 300);
        if (!(await wait(X, 340))) return false;
        p.hold[side] = "top"; p.topping = ch;
        moveArm(X, p, side, [-2, 2], 350);
        if (!(await wait(X, 380))) return false;
        bowls.find((b) => b.seat === eaters.indexOf(p)).tops = [ch, ch, ch];
        p.hold[side] = null;
        moveArm(X, p, side, lap(p), 250);
      }
    } else {
      // seconds: the two nearest bowls go back to her and are filled again
      for (const i of [0, 1]) {
        const bowl = bowls.find((b) => b.seat === i);
        if (!(await pass(bowl, i + 1, 0)) || !(await ladleOut(bowl)) || !(await pass(bowl, 0, i + 1))) return false;
      }
    }
    const eat = async (p, to) => {
      const bowl = bowls.find((b) => b.seat === eaters.indexOf(p));
      if (!bowl.filled) return true;
      p.hold.r = "spoon"; p.sip = false; moveArm(X, p, "r", [0, p === girl || p === boy ? 1 : 3], 300);
      if (!(await wait(X, 340))) return false;
      p.sip = true; moveArm(X, p, "r", [1, -2], 400);
      if (!(await wait(X, 560))) return false;
      p.sip = false;
      if (to) { bowl.k = empty; bowl.filled = false; bowl.tops = null; } else if (bowl.tops) bowl.tops = bowl.tops.slice(1);
      if (!(await wait(X, 200))) return false;
      moveArm(X, p, "r", lap(p), 350);
      return wait(X, 120);
    };
    if (small) {
      // every other one at a time, twice: then the bowls are empty
      for (let k = 0; k < 4; k++) if ((await Promise.all(eaters.filter((_, i) => i % 2 === k % 2).map((p) => eat(p, k > 1)))).includes(false)) return false;
      return wait(X, 1200);
    }
    // the sleepy boy is given a spoonful by his sister: from his bowl, and up to his mouth
    const near = boy.x - girl.x - 9, high = (p) => p.y + SIZE[FOLK[p.who].age].leg + SIZE[FOLK[p.who].age].torso;
    const mouthY = high(girl) - 1 - (high(boy) + 1);
    girl.hold.r = "spoon"; girl.feed = true; girl.sip = false;
    moveArm(X, girl, "r", [near, 1], 500);
    if (!(await wait(X, 650))) return false;
    girl.sip = true; boy.shut = false; boy.tilt = 0;
    moveArm(X, girl, "r", [near, mouthY], 800);
    if (!(await wait(X, 1500))) return false;
    girl.sip = false;
    if (!(await wait(X, 500))) return false;
    moveArm(X, girl, "r", [near - 3, 0], 400);
    if (!(await wait(X, 450))) return false;
    boy.shut = true; boy.tilt = -1;
    girl.hold.r = null; girl.feed = false; moveArm(X, girl, "r", lap(girl), 400);
    if (!(await wait(X, 400))) return false;
    // one last small firework in the window
    if (!st.W.storm) st.blooms = [{ x: w - 21, y: GY - 34, colour: 0, t0: now() }];
    return wait(X, 3800);
  },
  leftovers(X) { return SCENES.pozole(X, true); },
};

async function fiestasPatrias(run, ctx) {
  if (!(await run.settle(800))) return;
  const F = run.fp || (run.fp = {});
  const D = diaryOf(run, "fpDate", { turns: {} });
  const key = `${ctx.dayIndex}-${ctx.phase}-${ctx.rising ? 1 : 0}`, n = D.turns[key] || 0, scene = pickScene(ctx, n);
  D.turns = { ...D.turns, [key]: n + 1 };
  const kind = HOME[scene] ? "home" : "square";
  const card = pickStageCard(run, kind);
  // the other stage goes first when it stands where this one will; the table at home also when the family is out in the square
  let wait0 = 0;
  for (const k of ["square", "home"]) {
    const s = F[k], here = s && s.card === (card ? card.el : null);
    if (!s || (k === kind ? here && !(s.d && s.d.dead) : !here && k === "square")) continue;
    dropStage(run, s); F[k] = null;
    if (here) wait0 = LEAVE + 50;
  }
  if (wait0 && !(await run.sleep(wait0))) return;
  const st = F[kind] || (F[kind] = newStage(run, kind, card));
  st.W = weatherOf(ctx);
  const w = card ? Math.floor(card.width / 2) : st.sp.w;
  st.sp = spots(w, { storm: st.W.storm && !!card && w >= 150 });
  // a storm is wet too, but for a crowd that stands under the arcade
  if (st.W.storm && !(st.sp.storm && /^(gather|grito|fireworks)$/.test(scene))) st.W.wet = true;
  st.scene = scene;
  st.n = F.n = (F.n || 0) + 1;
  st.beat = "";
  st.tw = [];
  st.veil = 1;
  st.blooms = st.blooms.filter((b) => now() - b.t0 < LIFE);
  if (kind === "square") {
    st.strings = stringsOf(ctx, D.st.strings);
    Object.assign(st, { sag: null, drop: 0, stringAlpha: 1, pin: 0, birds: [], barks: [], shout: null, rings: 0, bell: 0, cord: 0, tip: 0, lying: st.edge && /^square/.test(scene), up: st.edge && !ctx.dayIndex && ctx.phase === "afternoon" });
    if (scene !== "bunting") st.ladders = [];
    if (!/^(gather|grito|fireworks)$/.test(scene)) { st.people = []; st.castKey = ""; st.gathered = false; }
  }
  run.stage.dataset.scene = scene;
  delete run.stage.dataset.beat;
  tickLoop(run);
  await SCENES[scene]({ run, ctx, st, D });
}

defineSeason({
  id: "fiestas-patrias-mx",
  name: "Fiestas Patrias",
  since: "0.3.7",
  aka: ["El Grito", "Grito de Independencia", "Día de la Independencia"],
  cultures: ["mexico"],
  date: DATE.fixed(9, 15, 9, 16),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: fiestasPatrias,
  art: FP_ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the square under the balcony", id: "fp-square", min: 1 },
  },
  internals: { FP_ART, FP_SPRITES, FP_PAL, FOLK, THINGS, SCENES, sceneOf, pickScene, planOf, stringsOf, lineUp, spots, weatherOf, composeFigure, heightOf, person, crowdOf, restOf, upOf, ringCells, bellPose, shoutAt, breathes, calm, liven, flagAt, drawFlag, drawBlossom, FLAG_IN, WING, ARCADE, REACH, EDGE, bloomSpots, buntingEnds, render, bareStage, ARM, GY, FLOOR, BOX_H, BALCONY, LIFE },
});
