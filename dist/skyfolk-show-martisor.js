// Skyfolk 0.1.2-beta.1, show file "martisor": built from src/seasons/martisor.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "martisor";
export default function (K) {
"use strict";
const { DATE, DECOR, LOOKS, PAL, cardPass, defineSeason, flyby, fr, headroom, lazyArt, puff, sharedArt, zoneBox } = K;
{ // the show's own code
// martisor: Mărțișor and the days of Baba Dochia, 1–9 Mar (lead-up the two days before 1 Mar: snowdrops push up through the cards while a child twists the red-and-white cord; 1 Mar: a swallow brings a long cord across the screen and the child pins mărțișoare on the cards; 1–9 Mar: Baba Dochia walks the cards with her sheep and sheds one of her nine sheepskin coats a day, reacting to the real weather, the shed coats left hanging on card corners, in her blouse on the 9th she sits down content with a plate of mucenici; afterglow 10–11 Mar: bows thinning out, crocuses and violets, a stork builds on a card corner, the sheep graze)
//
// Mărțișor (1 March) is the Romanian welcome of spring: people give each
// other a small charm tied with a twisted red-and-white cord (the șnur) and
// wear it on the chest; snowdrops are its flower and the swallows and storks
// come back. 1–9 March are also "zilele Babelor": Baba Dochia, a stubborn
// old woman of the folk tales, drove her sheep up the mountain wearing nine
// sheepskin coats (cojoace) and took one off each day as the weather turned
// mild, until the frost caught her; the weather of these nine days is
// proverbially capricious. This season is built on that: Baba Dochia, an
// affectionate, stubborn grandmother (headscarf, grey fringe, rosy cheeks,
// a crooked staff), comments on the REAL weather of each day while she
// sheds the day's coat. 8 March belongs to another season (Women's Day, its
// only main day, so Mărțișor yields it); the story counts days by the date,
// so a skipped day only means one coat was hung while she was away.
//
// The child, the cord, the snowdrops, the charms, the coats, the scene of
// the day, the stork's nest and the grazing sheep are card decorations
// (run.decorate); the child pinning charms and Baba Dochia with her sheep
// walk the cards (cardPass, the sheep follow her trail); the swallows and
// the stork are fixed to the screen (flyby).

// ---- art
const MA_PAL = {
  ...PAL,
  c: "#e9cf9c", // sheepskin leather (cojoc)
  f: "#fff6e2", // fleece trim
  h: "#3c3552", // headscarf (basma)
  j: "#cfc9c4", // grey fringe
  m: "#f2a0a8", // rosy cheeks
  q: "#6b5d55", // sheep face and legs
  i: "#ddd6cb", // fleece in shade
  t: "#28356b", // swallow back
  x: "#93d466", // fresh green
  p: "#8a5fd0", // crocus, violet
  z: "#c8acf2", // crocus, light
};
const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
const mirror = (rows) => rows.map((r) => [...r].reverse().join(""));
// A mutable pixel grid: g.set(x, y, ch), g.row(x0, x1, y, ch), g.line(...), g.rows().
function grid(w, h) {
  const g = Array.from({ length: h }, () => Array(w).fill("."));
  return {
    w, h,
    set(x, y, ch) { if (x >= 0 && y >= 0 && x < w && y < h) g[y][x] = ch; },
    get: (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? g[y][x] : "."),
    row(x0, x1, y, ch) { for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) this.set(x, y, ch); },
    line(x0, y0, x1, y1, ch) {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
      for (let i = 0; i <= n; i++) this.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch);
    },
    rows: () => g.map((r) => r.join("")),
  };
}
// An overlay on another sprite's outlined grid (ring: false): its own dark
// outline drawn in, so it reads on top of the body.
function outlined(rows) {
  const H = rows.length, W = rows[0].length, at = (x, y) => (rows[y] && rows[y][x]) || ".";
  return rows.map((r, y) => [...r].map((ch, x) => (ch !== "." ? ch : at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1) !== "...." ? "o" : ".")).join(""));
}
// Snow on the top pixel of every column (rows ≤ maxRow), on the outlined grid.
function snowTop(rows, maxRow) {
  const W = rows[0].length + 2, g = grid(W, rows.length + 2);
  for (let x = 0; x < rows[0].length; x++) for (let y = 0; y <= maxRow; y++) if (rows[y][x] !== ".") { g.set(x + 1, y, "n"); g.set(x + 1, y + 1, "n"); break; }
  return g.rows();
}

// Baba Dochia, 26 × 24 (4 rows of headroom for the coat held overhead and
// the lantern), facing right, frontal like the other characters: basma with
// red dots, grey fringe, rosy cheeks, a crooked staff in her front hand. Her
// silhouette grows with the coats she wears (0 = the embroidered blouse and
// a dark fotă; 9 = very round). Frames: walk 0–3, jump, slip (cardPass),
// then the scene: stand, fan (2), hug (shivering), reach, sit.
const BW = 26, TOP = 4, BH = TOP + 20, CX = 12;
const F = { stand: 6, fan: 7, fan2: 8, hug: 9, reach: 10, sit: 11 };
const T_BASE = [4, 5, 5, 5, 5, 5, 5, 5, 5], T_GROW = [0.2, 0.4, 0.55, 0.62, 0.62, 0.6, 0.52, 0.42, 0.3];
const torsoHw = (coats, i) => T_BASE[i] + Math.round(coats * T_GROW[i]);
const widest = (coats) => Math.max(...T_BASE.map((_, i) => torsoHw(coats, i)));
const staffX = (coats) => CX + widest(coats) + 2;
const LEGS = {
  w0: ["...kk.kk...", "..kk...kk..", ".bbb...bbb."], w1: ["....kkk....", "....kkk....", "....bbbb..."],
  w2: ["...kk.kk...", "...kk..kk..", "..bbb..bbb."], w3: ["....kkk....", "....kk.k...", "....bbbb..."],
  jump: ["..kk...kk..", ".kk.....kk.", ".bb.....bb."], slip: ["..kk...kk..", ".kk.....kk.", "bb.......bb"],
  stand: ["...kk.kk...", "...kk.kk...", "..bbb.bbb.."],
};
const POSES = ["w0", "w1", "w2", "w3", "jump", "slip", "stand", "fan", "fan2", "hug", "reach", "sit"];
function babaFrame(coats, pose) {
  const g = grid(BW, BH), sit = pose === "sit", dy = sit ? 2 : 0, Y = (r) => TOP + r + dy;
  const blouse = coats === 0, cloth = blouse ? "w" : "c", sx = staffX(coats);
  // head: basma, fringe, face
  g.row(CX - 2, CX + 2, Y(0), "h"); g.row(CX - 3, CX + 3, Y(1), "h"); g.set(CX - 1, Y(1), "r"); g.set(CX + 2, Y(1), "r");
  for (let r = 2; r <= 4; r++) { g.set(CX - 4, Y(r), "h"); g.set(CX + 4, Y(r), "h"); g.row(CX - 3, CX + 3, Y(r), "s"); }
  g.row(CX - 3, CX + 3, Y(2), "j");
  g.row(CX - 3, CX + 3, Y(5), "h"); g.row(CX - 2, CX + 2, Y(5), "s");
  const shut = pose === "hug" || sit;
  if (shut) { g.row(CX - 2, CX - 1, Y(3), "k"); g.row(CX + 1, CX + 2, Y(3), "k"); } else { g.set(CX - 1, Y(3), "k"); g.set(CX + 2, Y(3), "k"); }
  g.set(CX - 2, Y(4), "m"); g.set(CX + 3, Y(4), "m");
  if (pose === "hug") { g.set(CX - 1, Y(5), "k"); g.set(CX, Y(5), "d"); g.set(CX + 1, Y(5), "k"); }
  else if (pose === "reach") g.row(CX, CX + 1, Y(4), "d");
  else g.row(CX, CX + 1, Y(5), "d");
  // torso: rows 6–14
  for (let i = 0; i < 9; i++) {
    const hw = torsoHw(coats, i), y = Y(6 + i);
    if (blouse && i >= 6) { g.row(CX - hw - (i - 5), CX + hw + (i - 5), y, "k"); continue; } // the fotă flares
    g.row(CX - hw, CX + hw, y, cloth);
  }
  if (blouse) {
    // ie: red embroidery on shoulders, chest and sleeve bands; dark fotă with a red stripe
    for (const s of [-1, 1]) { g.set(CX + s * 3, Y(7), "r"); g.set(CX + s * 4, Y(7), "r"); g.set(CX + s * torsoHw(0, 3), Y(9), "r"); g.set(CX + s * (torsoHw(0, 3) - 1), Y(9), "r"); }
    g.set(CX, Y(8), "r"); g.set(CX, Y(10), "r"); g.set(CX - 1, Y(9), "r"); g.set(CX + 1, Y(9), "r");
    g.row(CX - 6, CX + 6, Y(12), "r");
    for (let x = CX - 7; x <= CX + 7; x += 2) g.set(x, Y(14), "r");
    g.row(CX - 7, CX + 7, Y(15), "k"); g.row(CX - 7, CX + 7, Y(16), "k");
  } else {
    // cojoc: fleece collar, front edge and hem, red flowers embroidered
    for (let x = CX - torsoHw(coats, 0); x <= CX + torsoHw(coats, 0); x++) g.set(x, Y(6), "f");
    for (let r = 7; r <= 13; r++) g.set(CX, Y(r), "f");
    g.row(CX - torsoHw(coats, 8), CX + torsoHw(coats, 8), Y(14), "f");
    for (const s of [-1, 1]) {
      g.set(CX + s * 2, Y(8), "r"); g.set(CX + s * 2, Y(11), "r"); g.set(CX + s * 3, Y(11), "d");
      if (coats >= 3) { const e = torsoHw(coats, 5) - 2; g.set(CX + s * e, Y(10), "r"); g.set(CX + s * e, Y(12), "r"); g.set(CX + s * (e + 1), Y(11), "r"); g.set(CX + s * (e - 1), Y(11), "r"); }
    }
    // inner coats peep out under the hem, then the skirt
    const inner = Math.min(coats - 1, 2);
    for (let r = 0; r < 2; r++) g.row(CX - 6 + r, CX + 6 - r, Y(15 + r), r < inner ? (r ? "f" : "l") : "k");
  }
  // arms and hands (row 10); the front hand holds the staff
  const hy = Y(10), hwA = torsoHw(coats, 4);
  if (pose === "hug") {
    g.row(CX - hwA + 1, CX + hwA - 1, Y(9), blouse ? "w" : "l");
    g.set(CX - 3, Y(10), "s"); g.set(CX + 3, Y(10), "s");
  } else {
    g.set(CX - hwA - 1, hy, "s");
    if (!sit) { g.row(CX + hwA + 1, sx - 2, hy, cloth); g.set(sx - 1, hy, "s"); }
    else g.set(CX + hwA + 1, hy, "s");
  }
  if (pose === "fan" || pose === "fan2") {
    // the back hand up by her face, waving a white kerchief
    const sh = torsoHw(coats, 1);
    g.set(CX - hwA - 1, hy, cloth);
    g.line(CX - sh, Y(7), CX - 6, Y(4), cloth); g.set(CX - 6, Y(3), "s");
    if (pose === "fan") { g.row(CX - 8, CX - 7, Y(1), "n"); g.row(CX - 8, CX - 7, Y(2), "n"); }
    else { g.row(CX - 9, CX - 8, Y(3), "n"); g.row(CX - 9, CX - 8, Y(4), "n"); }
  }
  if (pose === "reach") {
    const sh = torsoHw(coats, 1);
    g.row(CX + sh + 1, BW - 2, Y(7), cloth); g.set(BW - 1, Y(7), "s");
  }
  // the staff (not while sitting: laid down beside her)
  if (!sit) {
    for (let y = TOP; y <= TOP + 19; y++) g.set(sx, y, "b");
    g.set(sx - 1, TOP - 1, "b"); g.set(sx - 2, TOP, "b"); g.set(sx - 2, TOP + 1, "b"); // the crook
  }
  // legs
  if (sit) {
    g.row(CX - 6, CX + 9, Y(15), "k"); g.row(CX + 7, CX + 9, Y(16), "k"); g.row(CX + 9, CX + 11, Y(17), "b");
    g.row(CX - 9, CX + 1, Y(17), "b");
  } else {
    const L = LEGS[{ w0: "w0", w1: "w1", w2: "w2", w3: "w3", jump: "jump", slip: "slip" }[pose] || "stand"];
    L.forEach((row, r) => [...row].forEach((ch, k) => { if (ch !== ".") g.set(CX - 5 + k, TOP + 17 + r, ch); }));
  }
  return g.rows();
}
const babaFrames = (coats) => POSES.map((p) => babaFrame(coats, p));
const BABA = Array.from({ length: 10 }, (_, n) => babaFrames(n));
// The coat of the day held over her head in the rain (an overlay on her
// outlined grid, with the two arms up to it), per coat count.
function roofFrame(coats) {
  const g = grid(BW + 2, BH + 2), sh = torsoHw(coats, 1), x0 = CX - sh - 1, x1 = CX + sh + 1, o = 1;
  g.row(x0 + 3 + o, x1 - 3 + o, 0, "c"); g.row(x0 + o, x1 + o, 1, "c"); g.row(x0 - 1 + o, x1 + 1 + o, 2, "c");
  g.set(x0 + 3 + o, 1, "r"); g.set(x1 - 3 + o, 1, "r"); g.set(CX + o, 1, "f"); g.set(CX + o, 2, "f");
  // its sleeves dangle at both ends, fleece cuffs
  for (const x of [x0 - 2, x1 + 2]) { g.set(x + o, 2, "c"); g.set(x + o, 3, "c"); g.set(x + o, 4, "c"); g.set(x + o, 5, "f"); }
  // her arms up to it
  for (let y = 3; y <= TOP + 7; y++) { g.set(x0 + o, y + o, "c"); g.set(x1 + o, y + o, "c"); }
  g.set(x0 + o, 2 + o, "s"); g.set(x1 + o, 2 + o, "s");
  return outlined(g.rows());
}
const ROOF = Array.from({ length: 10 }, (_, n) => [roofFrame(n)]);
const SNOW_ON = Array.from({ length: 10 }, (_, n) => [snowTop(BABA[n][F.stand], TOP + 7)]);
const LANTERN = ["..a..", ".kkk.", "kyyyk", "kynyk", "kyyyk", ".kkk."];
// Where the lantern hangs (px, on her outlined grid): from the staff's crook.
const lanternAt = (coats) => [(staffX(coats) - 4) * 2, (TOP + 2) * 2];

// The sheep, 12 × 9, facing right (white fleece, grey-brown face): stand,
// graze (2), walk 0–3, jump, lying down asleep.
const SHEEP_TOP = ["..nnn.nn....", ".nnnnnnnn...", "nnnnnnnnnqq.", "nnnnnnnnqkqq", "innnnnnnnqq.", ".innnnnnni..", "..iiiiiiii.."];
const SHEEP_GRAZE = ["..nnn.nn....", ".nnnnnnnn...", "nnnnnnnnnn..", "nnnnnnnnnnn.", "innnnnnnnnq.", ".innnnnnnqqq", "..iiiiiiiqkq"];
const S_LEGS = {
  stand: ["..q.q..q.q..", "..q.q..q.q.."], w0: ["..q.q..q.q..", ".q...q.q..q."], w1: ["...qq...qq..", "...qq...qq.."],
  w2: ["..q.q..q.q..", "...q.q..q.q."], jump: ["..qq....qq..", "............"],
};
const SHEEP = [
  [...SHEEP_TOP, ...S_LEGS.stand],
  [...SHEEP_GRAZE, "..q.q..q.qq.", "..q.q..q.q.."],
  [...SHEEP_GRAZE.slice(0, 6), "..iiiiiiiqke", "..q.q..q.q..", "..q.q..q.q.."],
  [...SHEEP_TOP, ...S_LEGS.w0], [...SHEEP_TOP, ...S_LEGS.w1], [...SHEEP_TOP, ...S_LEGS.w2], [...SHEEP_TOP, ...S_LEGS.w1],
  [...SHEEP_TOP, ...S_LEGS.jump],
  ["............", "............", "..nnn.nn....", ".nnnnnnnn...", "nnnnnnnnnnqq", "nnnnnnnnnqqq", "innnnnnnnnq.", ".iiiiiiiiii.", "............"],
];
const SH = { stand: 0, graze: 1, graze2: 2, walk: 3, jump: 7, lie: 8 };
const SHEEP_SNOW = SHEEP.map((f) => snowTop(f, 4));

// The child, 11 × 16, facing right: a red-and-white striped knitted cap with
// a pom-pom, a green coat with a mărțișor on the chest. Walk 0–3, jump, slip.
const CHILD_UP = [
  ".....r.....", "....nrn....", "...rnrnr...", "..rnrnrnr..", "..assssss..", "..assssks..", "..assmsss..", "...sssss...",
  "..eeeeeee..", ".eernneee..", ".eeeeeeeee.", ".seeeeeees.", "..eeeeeee..",
];
const C_LEGS = [
  ["...uu.uu...", "..uu...uu..", "..bb...bb.."], ["....uuu....", "....uuu....", "....bbb...."],
  ["...uu.uu...", "...uu..uu..", "...bb..bb.."], ["....uuu....", "....uu.u...", "....bbbb..."],
  ["..uu...uu..", ".uu.....uu.", ".bb.....bb."], ["..uu...uu..", ".uu.....uu.", "bb.......bb"],
];
const CHILD = C_LEGS.map((legs, f) => [...(f === 4 ? fr(CHILD_UP, { 10: "seeeeeeeees", 11: "..eeeeeee.." }) : f === 5 ? fr(CHILD_UP, { 11: "seeeeeeeees" }) : CHILD_UP), ...legs]);
// Sitting on a card twisting the cord (2 frames), then holding up the
// finished mărțișor (13 × 13).
const SIT_HEAD = CHILD_UP.slice(0, 8).map((r) => r + "..");
const CHILD_SIT = [
  [...SIT_HEAD, "..eeeeeee....", ".eernneeee...", ".eeeeeeeess..", ".eeeeeeeuuubb", "..eeeeeeuuu.."],
  [...SIT_HEAD, "..eeeeeee....", ".eernneeess..", ".eeeeeeeee...", ".eeeeeeeuuubb", "..eeeeeeuuu.."],
  [...fr(SIT_HEAD, { 2: "...rnrnr..s..", 3: "..rnrnrnr.e..", 4: "..assssss.e..", 5: "..assssks.e..", 6: "..assmsss.e..", 7: "...sssss.e..." }),
    "..eeeeeeee...", ".eernneee....", ".eeeeeeeee...", ".eeeeeeeuuubb", "..eeeeeeuuu.."],
];
// The twisted cord, 2 strands (a long strip clipped to the length reached).
const CORD = [[0, 1].map((r) => Array.from({ length: 96 }, (_, x) => (((x >> 1) + r) % 2 ? "r" : "n")).join(""))];

// A mărțișor charm, 7 × 9: a pin, the red-white bow and a small charm.
const BOW = ["...k...", "nr...rn", ".rnrnr.", "..n.r.."];
const CHARMS = [
  [...BOW, ".rr.rr.", "rmrrrrr", ".rrrrr.", "..rrr..", "...r..."], // heart
  [...BOW, ".ee.ee.", ".exexe.", ".ee.ee.", "...e...", "....e.."], // four-leaf clover
  [...BOW, "..kkk..", ".rrkrr.", ".krkkr.", ".rrkrk.", "..r.r.."], // ladybird
  [...BOW, ".y...y.", ".y...y.", ".y...y.", "..yyy..", "......."], // horseshoe
  [...BOW, "...x...", "..nnn..", ".nnnnn.", "..n.n..", "......."], // snowdrop
].map((f) => [f]);

// Snowdrops, crocuses and violets: a cluster of 9 × 9. Frames: shoots (0),
// leaves (1), a bud (2), one open (3), two open (4), with a crocus (5), with
// a violet (6), crocus and violet (7). Snowy: a mound of snow round the stems.
const SHOOT = [".....", ".....", ".....", ".....", ".....", ".....", "..x..", ".xx..", ".ex.."];
const LEAF = [".....", ".....", ".....", "..x..", "..x..", ".xx..", ".xex.", "..x..", ".exe."];
const BUD = ["..xx.", ".x..x", ".n..x", ".n..x", "....x", "...xx", "..eex", "....x", "...ex"];
const DROP = ["..xx.", ".x..x", "nnn.x", "nnn.x", "n.n.x", "....x", "...ex", "..e.x", "...ex"];
const CROCUS = [".....", ".....", ".p.p.", "pzpzp", "pzyzp", ".ppp.", "..x..", ".exe.", "..x.."];
const VIOLET = [".....", ".....", ".....", "pp.pp", ".pyp.", "pp.pp", "..e..", ".eee.", "..e.."];
const cluster = (a, b) => stamp(stamp(blank(9, 9), a, 0, 0), b, 4, 0);
const FLOWERS = [
  cluster(SHOOT, SHOOT), cluster(LEAF, SHOOT), cluster(BUD, LEAF), cluster(DROP, mirror(BUD)), cluster(DROP, mirror(DROP)),
  cluster(DROP, CROCUS), cluster(mirror(DROP), VIOLET), cluster(CROCUS, VIOLET),
];
const FLOWERS_SNOW = FLOWERS.map((f) => fr(f, { 7: f[7].replace(/^(.)(.*)(.)$/, (m, a, mid, b) => a + mid.replace(/\./g, "n") + b), 8: f[8].replace(/\./g, "n") }));
const OPEN = 3; // from this frame on a cluster is in bloom

// A shed coat hanging from a peg on a card corner, 11 × 10, its sleeves
// dangling; three embroideries.
const COAT = [".....a.....", "....a.a....", "...fc.cf...", ".ccccfcccc.", "cccxcfcxccc", "cc.ccfcc.cc", "cc.cxfxc.cc", "ff.ccfcc.ff", "...ccfcc...", "...fffff..."];
const COATS = ["r", "u", "e"].map((x) => [COAT.map((r) => r.replace(/x/g, x))]);
// The coat of the day flying off (folded), 9 × 6.
const COAT_FLY = [["..f...f..", ".fccfccf.", "fcrcfcrcf", "ccccfcccc", ".ccccccc.", "..fffff.."]];

// The swallow, 13 × 8, facing right: forked tail, dark blue back, red
// throat, white belly; wings up and down.
const SWALLOW = [
  ["......t......", ".....tt......", "....ttt......", "tt.ttttttrrk.", ".ttttnnnnnr..", "t...nnnnn....", ".............", "............."],
  [".............", ".............", ".............", "tt.ttttttrrk.", ".ttttnnnnnr..", "t...tttnn....", ".....ttt.....", "......t......"],
];
// The swallow of 1 March trailing a long twisted cord with a bow, 47 × 13.
function cordSwallow(f) {
  const g = grid(47, 13), sw = SWALLOW[f];
  for (let x = 0; x <= 34; x++) {
    const y = 6 + Math.round(2.2 * Math.sin((x / 34) * Math.PI * 1.6 + f * 0.9) * (1 - x / 60));
    const a = (x >> 1) % 2 ? "r" : "n";
    g.set(x, y, a); g.set(x, y + 1, a === "r" ? "n" : "r");
  }
  const y0 = 6 + Math.round(2.2 * Math.sin(f * 0.9));
  ["rn.nr", ".rnr.", "n.r.n"].forEach((r, k) => [...r].forEach((ch, i) => { if (ch !== ".") g.set(i, y0 - 1 + k, ch); }));
  sw.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") g.set(34 + x, y + 2, ch); }));
  return g.rows();
}
const CORD_SWALLOW = [cordSwallow(0), cordSwallow(1)];
// Swallows back from the south: three of them, 34 × 14.
const SWALLOWS = [0, 1].map((f) => [[0, 5, f], [12, 0, 1 - f], [21, 6, f]].reduce((g, [x, y, k]) => stamp(g, SWALLOW[k], x, y), blank(34, 14)));

// The stork, 14 × 12 standing in its nest (legs hidden): stand, beak
// clattering (head thrown back), asleep (head tucked). White, black flight
// feathers, a long red beak.
const STORK_BODY = [".nnnnnnnnn....", "kknnnnnnnn....", "kkkkknnnnn....", ".kkkkkknnn....", "...kkkkkk....."];
const STORK = [
  [".......nn.....", "......nnkn....", "......nnnrrrrr", "......nn......", "......nn......", ".....nnn......", "..nnnnnnn.....", ...STORK_BODY],
  ["........r.....", "........r.....", ".......rr.....", "......nnk.....", "......nn......", ".....nnn......", "..nnnnnnn.....", ...STORK_BODY],
  ["..............", "..............", "..............", "..............", "......nnn.....", ".....nnknrrr..", "..nnnnnnn.....", ...STORK_BODY],
];
// The nest on a card corner, 18 × 5, in three stages.
const NEST_FULL = [".b..a.b..a..b.a.b.", "bbabbabbbabbabbab.", ".babbabbabbabbab..", "..aabbaabbaabba...", "....aaaaaaaa......"];
const NEST = [2, 3, 5].map((k) => NEST_FULL.map((r, y) => (y < 5 - k ? ".".repeat(18) : r)));
// The stork flying in with a twig, 28 × 9, wings up and down.
const STORK_FLY = [
  ["..........kkk...............", "........kknnkk..............", ".......knnnnnk..............", "......knnnnnn...............", "....nnnnnnnnnnnnn...........", "rr.nnnnnnnnnnnnnnnnnnnnnrrr.", "...kkknnnnnnnnnnn....bbbbb..", "............................", "............................"],
  ["............................", "............................", "............................", "............................", "....nnnnnnnnnnnnn...........", "rr.nnnnnnnnnnnnnnnnnnnnnrrr.", "...kkknnnnnnnnnnn....bbbbb..", "......knnnnnk...............", ".......kknnkk..............."],
];

// A plate of mucenici (figure-eight pastries with honey and walnuts), 13 × 7.
const PASTRY = [".ll.", "lyyl", ".ll.", "lyyl", ".ll."];
const MUCENICI = stamp(stamp(stamp([...blank(16, 5), "nnnnnnnnnnnnnnnn", ".wwwwwwwwwwwwww."], PASTRY, 1, 0), PASTRY, 6, 0), PASTRY, 11, 0);
// Small things: a sparkle (5 × 5), a grumble cloud (8 × 6), a raindrop (2 × 2).
const SPARK = ["..y..", ".yny.", "ynnny", ".yny.", "..y.."];
const GRUMBLE = ["..nnnn..", ".nnnnnn.", "nnknknnn", "nknknknn", ".nnnnnn.", "..n....."];
const DRIP = ["v.", "u."];

const ART = {
  ...Object.fromEntries(BABA.map((frames, n) => [`baba${n}`, { frames, pal: MA_PAL }])),
  ...Object.fromEntries(ROOF.map((frames, n) => [`roof${n}`, { frames, ring: false, pal: MA_PAL }])),
  ...Object.fromEntries(SNOW_ON.map((frames, n) => [`babaSnow${n}`, { frames, ring: false, pal: MA_PAL }])),
  lantern: { frames: [LANTERN], pal: MA_PAL },
  sheep: { frames: SHEEP, pal: MA_PAL }, sheepSnow: { frames: SHEEP_SNOW, ring: false, pal: MA_PAL },
  child: { frames: CHILD, pal: MA_PAL }, childSnow: { frames: CHILD.map((f) => snowTop(f, 4)), ring: false, pal: MA_PAL },
  childSit: { frames: CHILD_SIT, pal: MA_PAL }, cord: { frames: CORD, pal: MA_PAL },
  ...Object.fromEntries(CHARMS.map((frames, n) => [`charm${n}`, { frames, pal: MA_PAL }])),
  flowers: { frames: FLOWERS, pal: MA_PAL }, flowersSnow: { frames: FLOWERS_SNOW, pal: MA_PAL },
  ...Object.fromEntries(COATS.map((frames, n) => [`coat${n}`, { frames, pal: MA_PAL }])),
  coatFly: { frames: COAT_FLY, pal: MA_PAL },
  swallow: { frames: SWALLOW, pal: MA_PAL }, cordSwallow: { frames: CORD_SWALLOW, pal: MA_PAL }, swallows: { frames: SWALLOWS, pal: MA_PAL },
  stork: { frames: STORK, pal: MA_PAL }, nest: { frames: NEST, pal: MA_PAL }, storkFly: { frames: STORK_FLY, pal: MA_PAL },
  mucenici: { frames: [MUCENICI], pal: MA_PAL },
  spark: { frames: [SPARK], pal: MA_PAL }, grumble: { frames: [GRUMBLE], pal: MA_PAL }, drip: { frames: [DRIP], ring: false, pal: MA_PAL },
};
const sprites = lazyArt(ART);

// ---- the story, as pure choices (the unit tests check them)
const WINDY = new Set(["windy", "windy-variant"]);
// Baba Dochia's reaction to the real weather of the day.
//   rain: the coat over her head; cold (snow, or frost): she shivers,
//   grumbles and reaches for the coat (it still comes off); wind: the coat
//   blows off; lantern (fog, or night): she peers about with a lantern on
//   her staff; sun: she fans herself and sheds it happily; plain: a shrug.
function mood(ctx) {
  const f = ctx.family;
  if (f === "rain" || f === "storm") return "rain";
  if (f === "snow") return "cold";
  if (WINDY.has(ctx.condition)) return "wind";
  if (f === "fog") return "lantern";
  if (ctx.band === "freezing") return "cold";
  if (ctx.phase === "night") return "lantern";
  if (f === "clear" || f === "partly") return "sun";
  return "plain";
}
// Coats she wears when the day starts, and once the coat of the day is off.
const coatsAtStart = (dayIndex) => Math.max(1, 9 - dayIndex);
const coatsAfter = (dayIndex) => coatsAtStart(dayIndex) - 1;
// How far the cord is twisted in the lead-up: [from, to] of its full length.
const cordSpan = (dayIndex) => (dayIndex <= 0 ? [0, 0.5] : [0.5, 1]);
// Flowers at the start of a window (one cluster per card).
function flowerPlan(part, dayIndex) {
  if (part === "lead") return dayIndex === 0 ? [0, 1, 0] : [1, 2, 3, 0, 2];
  if (part === "day") return dayIndex === 0 ? [4, 3, 4] : [4, 3];
  return dayIndex === 0 ? [4, 5, 3, 4] : [5, 6, 7, 4, 6];
}
// Charms already on the cards when a window starts.
function charmsAtStart(part, dayIndex) {
  if (part === "day") return dayIndex === 0 ? 2 : 3;
  if (part === "after") return dayIndex === 0 ? 3 : 1;
  return 0;
}
const fine = (ctx) => (ctx.family === "clear" || ctx.family === "partly") && ctx.phase !== "night" && ctx.band !== "freezing";
function plan(ctx) {
  const part = ctx.part, di = ctx.dayIndex || 0, m = mood(ctx);
  const base = { part, mood: m, flowers: flowerPlan(part, di), charms: charmsAtStart(part, di), lantern: ctx.phase === "night" || ctx.family === "fog", cold: ctx.band === "freezing" };
  if (part === "lead") { const [from, to] = cordSpan(di); return { ...base, cordFrom: from, cordTo: to, tie: di >= 1 }; }
  if (part === "day") {
    return {
      ...base, martisor: di === 0, coatsStart: coatsAtStart(di), coatsEnd: coatsAfter(di), hung: di, sit: coatsAfter(di) === 0, mucenici: di === 8,
      swallows: fine(ctx),
    };
  }
  return { ...base, nest: di === 0 ? 1 : 2, storkFlies: di === 0, sleep: ctx.phase === "night", swallows: fine(ctx) };
}
// The order of the day's sequences: 1 Mar opens with the swallow and the
// child, then the coat of the day; other days start with the coat.
function dayStep(p, seq) {
  if (p.martisor) return seq === 1 ? "martisor" : seq === 2 ? "shed" : seq % 2 ? "martisor" : "walk";
  if (seq === 1) return "shed";
  return p.sit ? "rest" : "walk";
}

// ---- helpers
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.85).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
// A card for a tall scene: preferably in a row below the top one (on the top
// row it would cover what is above the cards), in the upper part of the
// screen, the widest of the first few; else the widest top card.
function stageCard(cards, minW, avoid = []) {
  const U = upperCards(cards, minW).filter((c) => !avoid.includes(c.el));
  if (!U.length) return null;
  const low = U.filter((c) => c.top >= U[0].top + 60 && c.top < innerHeight * 0.62);
  const pool = (low.length ? low : U).slice(0, 4);
  return pool.slice().sort((a, b) => b.width - a.width)[0];
}
const firstBox = (d) => (d && !d.dead ? [...d.boxes.values()][0] || null : null);
function frameHtml(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px"><div style="position:absolute;inset:0;overflow:hidden;${flip ? "transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const imgHtml = (sp, x, y, cls = "") => `<img alt="" class="${cls}" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="left:${Math.round(x)}px;top:${Math.round(y)}px">`;
const setFrame = (el, sp, f) => { const img = el && el.querySelector("img"); if (img) img.style.transform = `translateX(${-f * sp.w}px)`; };
function pix(sp, x, y) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}">`;
  return el;
}
// A small thing rising and fading from (x, y) in parent (a sparkle, a grumble).
function rise(run, parent, sp, x, y, o = {}) {
  const el = pix(sp, x - sp.w / 2, y - sp.h);
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,-8px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `translate(${dx}px,-${o.up || 30}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// Drops falling from (x, y) in parent (rain off the coat).
function drips(run, parent, x0, x1, y, n = 4) {
  const sp = sprites().drip;
  for (let i = 0; i < n; i++) {
    const el = pix(sp, x0 + Math.random() * (x1 - x0), y);
    parent.appendChild(el);
    run.fx(el, [{ transform: "translateY(0)", opacity: 0.9 }, { transform: "translateY(26px)", opacity: 0 }], { duration: 700, delay: i * 260 + Math.random() * 200, easing: "ease-in", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  }
}
// Where an actor stands now (feet), read from its running transform.
function actorAt(el) {
  const t = getComputedStyle(el).transform, mx = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: mx.m41 + w / 2, y: mx.m42 + h - 2, top: mx.m42, d: el.fl && el.fl.style.transform ? -1 : 1 };
}
// Breath clouds in the frost.
function breath(run, x, y) { puff(run, x, y, { n: 3, spread: 7, colour: "#eef3fb", ms: 650 }); }
const actorOf = (run, name) => [...run.stage.querySelectorAll(`[data-sf-actor="${name}"]`)].pop();

// ---- the snowdrops: one cluster per chosen card (a decoration)
const FRACS = [0.62, 0.38, 0.7, 0.3, 0.55, 0.45];
function flowersFor(run, frames, avoid = []) {
  const st = run.ma;
  if (st.flowers && !st.flowers.dead) return st.flowers;
  const cards = upperCards(DECOR.forPass(run.owner)).filter((c) => !avoid.includes(c.el));
  if (!cards.length) return null;
  const S = sprites(), sp = S.flowers;
  const spots = cards.slice(0, frames.length).map((c, i) => ({ el: c.el, frac: FRACS[i % FRACS.length], frame: frames[i] }));
  return (st.flowers = run.decorate({
    id: "ghiocei", zone: "top", h: sp.h, inset: 6, sink: 3, data: { spots },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const k = box.ctx && box.ctx.family === "snow" ? S.flowersSnow : sp;
      box.el.style.overflow = "hidden";
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
        box.el.insertAdjacentHTML("beforeend", frameHtml(k, s.frame, left, 0, "fl"));
        s.node = box.el.lastChild;
        s.k = k;
      }
    },
    // Sprouting: each cluster pushes up out of the card (through the snow cap).
    grow: (box) => [...box.el.children].forEach((el, i) => {
      run.fx(el, [{ transform: `translateY(${sp.h}px)` }, { transform: "translateY(0)" }], { duration: 1500, delay: 300 + box.i * 280 + i * 120, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" });
      if (box.ctx && box.ctx.family === "snow") run.later(600 + box.i * 280, () => puff(run, box.x + parseFloat(el.style.left) + sp.w / 2, box.y + box.h - 3, { parent: box.el.parentNode, n: 5, spread: 18 }));
    }),
  }));
}
// Some clusters come on by a stage (shoot → leaves → bud → open), with a pop.
function blossom(run, d, n, max = 4) {
  if (!d || d.dead) return;
  for (const s of d.data.spots.filter((s) => s.frame < max).sort(() => Math.random() - 0.5).slice(0, n)) {
    s.frame++;
    if (s.node && s.node.isConnected) {
      setFrame(s.node, s.k, s.frame);
      run.fx(s.node, [{ transform: "scale(1,.8)" }, { transform: "scale(1,1.08)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 520, easing: "ease-out" });
    }
  }
}

// ---- the mărțișoare pinned on the cards (hanging from their top edge)
const CHARM_SINK = 20;
function charmsFor(run, n, avoid = []) {
  const st = run.ma;
  if (st.charms && !st.charms.dead) return st.charms;
  const sp = sprites().charm0, cards = upperCards(DECOR.forPass(run.owner)).filter((c) => !avoid.includes(c.el));
  const spots = cards.filter((_, i) => i % 2 === 0).concat(cards.filter((_, i) => i % 2)).slice(0, n)
    .map((c, i) => ({ el: c.el, frac: [0.22, 0.5, 0.3, 0.42][i % 4], kind: i % CHARMS.length }));
  return (st.charms = run.decorate({
    id: "martisoare", zone: "top", h: sp.h, inset: 8, sink: CHARM_SINK, data: { spots },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const S = sprites();
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        const k = S[`charm${s.kind}`], left = Math.round(s.frac * Math.max(0, box.w - k.w));
        box.el.insertAdjacentHTML("beforeend", imgHtml(k, left, 0, "charm"));
        s.node = box.el.lastChild;
        s.x = box.x + left;
      }
      // a gentle sway from the pin
      for (const img of box.el.children) { img.style.transformOrigin = "50% 0"; run.fx(img, [{ transform: "rotate(-5deg)" }, { transform: "rotate(5deg)" }], { duration: 1700 + Math.random() * 500, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }); }
    },
    grow: (box) => [...box.el.children].forEach((el, i) => run.fx(el, [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1.3)", opacity: 1, offset: 0.6 }, { transform: "scale(1)" }], { duration: 600, delay: 400 + box.i * 300 + i * 150, easing: "ease-out", fill: "backwards" })),
  }));
}
// Pin a new charm on card c at viewport x (with a pop and a sparkle).
function pinCharm(run, d, c, x) {
  if (!d || d.dead) return false;
  const k = sprites().charm0, z = zoneBox(d, c);
  if (!z || d.data.spots.some((s) => s.el === c.el && Math.abs(s.x + k.w / 2 - x) < 36)) return false;
  const frac = Math.max(0, Math.min(1, (x - k.w / 2 - z.x) / Math.max(1, z.w - k.w)));
  const s = { el: c.el, frac, kind: (d.data.spots.length * 2 + 1) % CHARMS.length };
  d.data.spots.push(s);
  DECOR.redraw(d);
  if (s.node && s.node.isConnected) {
    run.fx(s.node, [{ transform: "scale(0)" }, { transform: "scale(1.4)", offset: 0.6 }, { transform: "scale(1)" }], { duration: 500, easing: "ease-out" });
    rise(run, s.node.parentNode, sprites().spark, parseFloat(s.node.style.left) + k.w / 2, 4, { up: 22, ms: 1200 });
  }
  return true;
}

// ---- the coats hanging on card corners
const COAT_SINK = 16;
function coatsSpec(sp) { return { zone: "top", h: sp.h, inset: 2, sink: COAT_SINK }; }
// Corner slots: right corners of the upper cards, then their left corners.
function coatSlots(cards, sceneEl) {
  const U = upperCards(cards, 80), first = U.filter((c) => c.el === sceneEl);
  const rest = U.filter((c) => c.el !== sceneEl);
  return [...first.map((c) => ({ el: c.el, side: 1 })), ...rest.map((c) => ({ el: c.el, side: 1 })), ...U.map((c) => ({ el: c.el, side: -1 }))];
}
function coatsFor(run, p, sceneEl) {
  const st = run.ma;
  if (st.coats && !st.coats.dead) return st.coats;
  const sp = sprites().coat0, slots = coatSlots(DECOR.forPass(run.owner), sceneEl);
  // the previous days' coats; the scene card's right corner is kept for today's
  const hung = slots.slice(sceneEl ? 1 : 0, (sceneEl ? 1 : 0) + p.hung).map((s, i) => ({ ...s, kind: i % 3 }));
  return (st.coats = run.decorate({
    id: "cojoace", ...coatsSpec(sp), data: { hung, today: slots[0] && sceneEl ? slots[0] : null, todayOn: false },
    pick: (cards, d) => cards.filter((c) => d.data.hung.some((s) => s.el === c.el) || (d.data.today && d.data.todayOn && d.data.today.el === c.el)),
    draw(box) {
      const S = sprites(), list = [...box.data.hung, ...(box.data.todayOn ? [{ ...box.data.today, kind: p.hung % 3, today: true }] : [])];
      for (const s of list) {
        if (s.el !== box.card.el) continue;
        const k = S[`coat${s.kind}`], x = s.side > 0 ? box.w - k.w : 0;
        box.el.insertAdjacentHTML("beforeend", imgHtml(k, x, 0, s.today ? "coat today" : "coat"));
        const img = box.el.lastChild;
        img.style.transformOrigin = "50% 2px";
        run.fx(img, [{ transform: "rotate(-3deg)" }, { transform: "rotate(3deg)" }], { duration: 2200 + Math.random() * 600, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
      }
    },
    grow: (box) => [...box.el.children].forEach((el, i) => run.fx(el, [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 600, delay: 300 + box.i * 200 + i * 120, easing: "ease-out", fill: "backwards" })),
  }));
}
// Where today's coat lands, in viewport px (the top-left of its picture).
function todaySlotAt(d) {
  const t = d && !d.dead && d.data.today, c = t && DECOR.cards.find((k) => k.el === t.el);
  if (!c) return null;
  const sp = sprites().coat0, z = zoneBox({ ...coatsSpec(sp), w: sp.w }, c);
  return z ? { x: t.side > 0 ? z.x + z.w - sp.w : z.x, y: z.y } : null;
}

// ---- the scene of the day: Baba Dochia and her sheep on a card
function sceneFor(run, p) {
  const st = run.ma;
  if (st.scene && !st.scene.dead) return st.scene;
  const c = stageCard(DECOR.forPass(run.owner), 150);
  if (!c) return null;
  const S = sprites();
  return (st.scene = run.decorate({
    id: "dochia", zone: "top", h: S.baba0.h, inset: 6, sink: 2,
    data: { el: c.el, coats: p.coatsStart, frame: F.stand, flip: false, roof: false, lantern: p.lantern, plate: false, sheep: SH.graze, gone: false, x: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawScene(run, box); },
    grow: (box) => [...box.el.children].forEach((el) => run.fx(el, [{ transform: "translateY(-50px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 650, easing: "cubic-bezier(.5,0,1,1)", fill: "backwards" })),
  }));
}
// Positions in the scene box (px): Baba and her two sheep behind her.
function sceneSpots(box) {
  const S = sprites(), b = S.baba0, sh = S.sheep;
  const bx = Math.round(Math.max(2 * sh.w + 12, Math.min(box.w - b.w - 4, box.w * 0.56 - b.w / 2)));
  return { bx, s1: [bx - sh.w + 4, b.h - sh.h], s2: [bx - 2 * sh.w + 2, b.h - sh.h - 1] };
}
// A sheep (frame f) with its snow strip on the same frame grid in snow.
function sheepHtml(f, x, y, snow, cls = "sheep") {
  const S = sprites(), k = S.sheep;
  let h = frameHtml(k, f, x, y, cls);
  if (snow) h = h.replace("</div></div>", `<img alt="" src="${S.sheepSnow.url}" width="${k.w * k.n}" height="${k.h}" style="position:absolute;left:0;top:0;transform:translateX(${-f * k.w}px)"></div></div>`);
  return h;
}
// Every strip inside el nibbles (frames graze, graze2).
function nibble(run, el, ms) {
  const w = sprites().sheep.w;
  el.querySelectorAll("img").forEach((img) => run.fx(img, [{ transform: `translateX(${-SH.graze * w}px)` }, { transform: `translateX(${-(SH.graze + 2) * w}px)` }], { duration: ms, iterations: Infinity, easing: "steps(2)" }));
}
function drawScene(run, box) {
  const S = sprites(), D = box.data, P = sceneSpots(box), snow = !!(box.ctx && box.ctx.family === "snow");
  if (D.gone) { box.el.innerHTML = ""; return; }
  const b = S[`baba${D.coats}`], sh = S.sheep;
  let html = sheepHtml(D.sheep, P.s2[0], P.s2[1], snow, "sheep s2") + sheepHtml(D.sheep === SH.lie ? SH.lie : SH.graze2, P.s1[0], P.s1[1], snow, "sheep s1");
  html += frameHtml(b, D.frame, P.bx + D.x, 0, "baba", D.flip);
  if (D.plate) html += imgHtml(S.mucenici, P.bx + D.x + b.w - 4, b.h - S.mucenici.h, "plate");
  box.el.innerHTML = html;
  const bel = box.el.querySelector(".baba"), inner = bel.firstChild;
  if (snow && !D.roof) inner.insertAdjacentHTML("beforeend", imgHtml(S[`babaSnow${D.coats}`], 0, 0, "snow"));
  if (D.roof) inner.insertAdjacentHTML("beforeend", imgHtml(S[`roof${D.coats}`], 0, 0, "roof"));
  if (D.lantern && D.frame !== F.sit) {
    const [lx, ly] = lanternAt(D.coats);
    inner.insertAdjacentHTML("beforeend", imgHtml(S.lantern, lx, ly, "lantern"));
    run.glow(bel, 96, b.w / 2 + (D.flip ? -1 : 1) * (lx + S.lantern.w / 2 - b.w / 2), ly + 8);
  }
  for (const img of box.el.querySelectorAll("img")) img.style.position = "absolute";
  // the sheep graze, nibbling
  if (D.sheep !== SH.lie) box.el.querySelectorAll(".sheep").forEach((el, i) => nibble(run, el, 900 + i * 260));
}
const babaEl = (d) => { const box = firstBox(d); return box && box.el.querySelector(".baba"); };
function setScene(d, o) { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } }
// Alternate two frames n times (fanning).
async function flicker(run, d, a, b, n, ms) {
  for (let i = 0; i < n; i++) { setScene(d, { frame: i % 2 ? b : a }); if (!(await run.sleep(ms))) return false; }
  return true;
}
// A shiver: quick little shakes of her picture.
function shiver(run, d, ms = 1600) {
  const el = babaEl(d);
  if (el) run.fx(el, [0, -1.5, 1.5, -1.5, 1.5, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 260, iterations: Math.round(ms / 260) });
}
// The coat of the day comes off (she is visibly slimmer at once, a puff of
// fleece) and flies to its peg on the card's corner (an arc; in wind, blown
// off with a tumble and an overshoot).
async function shed(run, d, coats, windy, already = false) {
  const S = sprites(), box = firstBox(d);
  if (!already) setScene(d, { coats: d.data.coats - 1, frame: F.stand });
  const el = babaEl(d);
  if (!box || !el) return run.sleep(900);
  const P = sceneSpots(box), b = S[`baba${d.data.coats}`], cx = box.x + P.bx + d.data.x + b.w / 2, cy = box.y + (already ? 10 : b.h * 0.55);
  if (!already) {
    run.fx(el.firstChild, [{ transform: "scale(1.12,.9)" }, { transform: "scale(.94,1.06)", offset: 0.5 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" });
    puff(run, cx, cy, { parent: d.g, n: 8, spread: 40, colour: "#fff6e2", ms: 560 });
  }
  const to = todaySlotAt(coats), k = S.coatFly;
  if (!to) return run.sleep(900);
  const fly = pix(k, cx - k.w / 2, cy - k.h / 2);
  d.g.appendChild(fly);
  const dx = to.x - (cx - k.w / 2), dy = to.y + 4 - (cy - k.h / 2), lift = windy ? 90 : 46, spin = windy ? 540 : 20;
  const kf = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10, over = windy ? Math.sin(t * Math.PI) * 30 : 0;
    return { transform: `translate(${dx * t + over}px,${dy * t - lift * 4 * t * (1 - t)}px) rotate(${spin * t}deg)` };
  });
  run.fx(fly, kf, { duration: windy ? 1300 : 900, easing: "ease-in-out", fill: "forwards" }).finished.then(() => fly.remove(), () => fly.remove());
  if (!(await run.sleep(windy ? 1300 : 900))) return false;
  fly.remove();
  if (!coats.dead) {
    coats.data.todayOn = true;
    DECOR.redraw(coats);
    const t = firstBox(coats) && [...coats.boxes.values()].map((bx) => bx.el.querySelector(".today")).find(Boolean);
    if (t) run.fx(t, [{ transform: "rotate(-16deg)" }, { transform: "rotate(9deg)", offset: 0.4 }, { transform: "rotate(-4deg)", offset: 0.75 }, { transform: "rotate(0)" }], { duration: 900, easing: "ease-out" });
  }
  return true;
}
// Baba Dochia's moment on the card: the reaction to the weather, the coat of
// the day, then she leaves with her sheep (or, on the 9th, sits down).
async function sceneDay(run, ctx, p) {
  const st = run.ma, d = sceneFor(run, p);
  if (!d) return true;
  const coats = coatsFor(run, p, d.data.el), S = sprites();
  if (!(await run.sleep(1400))) return false;
  const box = () => firstBox(d), mouth = () => { const b = box(), P = b && sceneSpots(b); return b ? [b.x + P.bx + d.data.x + (d.data.flip ? 12 : S.baba0.w - 12), b.y + 2 * (TOP + 5) + 2] : null; };
  const m = p.mood;
  if (m === "sun") {
    if (!(await flicker(run, d, F.fan, F.fan2, 8, 260))) return false;
    const b = box();
    if (b) for (let i = 0; i < 3; i++) rise(run, b.el, S.spark, sceneSpots(b).bx + 8 + i * 14, 6, { delay: i * 260, up: 26 });
    if (!(await shed(run, d, coats, false))) return false;
    if (!(await flicker(run, d, F.fan, F.fan2, 4, 260))) return false;
    setScene(d, { frame: F.stand });
  } else if (m === "cold") {
    setScene(d, { frame: F.hug });
    shiver(run, d, 2400);
    const b = box();
    if (b) rise(run, b.el, S.grumble, sceneSpots(b).bx + S.baba0.w - 8, 4, { dx: 10, up: 22, ms: 2200 });
    for (let i = 0; i < 3; i++) { const q = mouth(); if (q && (p.cold || ctx.family === "snow")) breath(run, q[0], q[1]); if (!(await run.sleep(700))) return false; }
    if (!(await shed(run, d, coats, false))) return false;
    // she reaches for it to put it back on … but the day's count still goes down
    setScene(d, { frame: F.reach });
    if (!(await run.sleep(1400))) return false;
    setScene(d, { frame: F.hug });
    shiver(run, d, 1800);
    if (!(await run.sleep(1800))) return false;
  } else if (m === "rain") {
    // off it comes, straight over her head; then she hangs it up to drip
    // (and takes the next one over her head for the walk)
    if (!(await run.sleep(500))) return false;
    setScene(d, { coats: d.data.coats - 1, roof: true });
    const e0 = babaEl(d);
    if (e0) run.fx(e0.firstChild, [{ transform: "scale(1.1,.92)" }, { transform: "scale(1,1)" }], { duration: 380, easing: "ease-out" });
    for (let i = 0; i < 3; i++) {
      const b = box();
      if (b) { const P = sceneSpots(b), w = S.baba0.w; drips(run, b.el, P.bx + 4, P.bx + w - 4, 10, 3); }
      if (!(await run.sleep(1000))) return false;
    }
    setScene(d, { roof: false });
    if (!(await shed(run, d, coats, false, true))) return false;
  } else if (m === "wind") {
    if (!(await run.sleep(600))) return false;
    if (!(await shed(run, d, coats, true))) return false;
    setScene(d, { frame: F.reach });
    const b = box();
    if (b) b.el.querySelectorAll(".sheep").forEach((el, i) => run.fx(el, [{ transform: "translateY(0)" }, { transform: "translateY(-8px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, delay: i * 140 }));
    if (!(await run.sleep(1500))) return false;
    setScene(d, { frame: F.stand });
  } else if (m === "lantern") {
    for (const flip of [true, false, true, false]) { setScene(d, { flip }); if (!(await run.sleep(900))) return false; }
    if (!(await shed(run, d, coats, false))) return false;
  } else {
    const el = babaEl(d);
    if (el) run.fx(el.firstChild, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)", offset: 0.3 }, { transform: "translateY(0)" }], { duration: 500, iterations: 2 });
    if (!(await run.sleep(1400)) || !(await shed(run, d, coats, false))) return false;
  }
  if (!(await run.sleep(900))) return false;
  if (p.sit) {
    // 9 March: in her blouse at last, she sits down content, mucenici by her side
    setScene(d, { frame: F.sit, flip: false, plate: !!p.mucenici, sheep: SH.lie });
    const b = box();
    if (b) for (let i = 0; i < 3; i++) rise(run, b.el, S.spark, sceneSpots(b).bx + 10 + i * 12, 8, { delay: 300 + i * 300, up: 24 });
    st.sitting = true;
    return run.sleep(2500);
  }
  // off along the card and down from its end
  const b = box();
  if (b) {
    const P = sceneSpots(b), dist = Math.max(30, b.w - P.bx - S.baba0.w / 2);
    for (const el of b.el.children) {
      run.fx(el, [{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${dist}px,0)`, opacity: 1, offset: 0.8 }, { transform: `translate(${dist + 30}px,16px)`, opacity: 0 }], { duration: (dist / 50) * 1000 + 600, fill: "forwards" });
    }
    const img = b.el.querySelector(".baba img");
    if (img) run.fx(img, [{ transform: "translateX(0)" }, { transform: `translateX(${-4 * S.baba0.w}px)` }], { duration: 560, iterations: Infinity, easing: "steps(4)" });
    b.el.querySelectorAll(".sheep img").forEach((im) => run.fx(im, [{ transform: `translateX(${-SH.walk * S.sheep.w}px)` }, { transform: `translateX(${-(SH.walk + 4) * S.sheep.w}px)` }], { duration: 520, iterations: Infinity, easing: "steps(4)" }));
    if (!(await run.sleep((dist / 50) * 1000 + 600))) return false;
  }
  setScene(d, { gone: true });
  DECOR.retire(d);
  return true;
}

// ---- characters on the cards
// Baba Dochia's pass with her sheep following her trail (two actors that
// replay her positions a moment later; card-tied like her).
async function dochiaPass(run, ctx, p, side) {
  const S = sprites(), look = LOOKS.of(ctx), n = p.coatsEnd, b = S[`baba${n}`];
  const pass = cardPass(run, {
    sprite: b, name: "dochia", side, look, speed: 46, cycle: 620,
    dress: (el) => {
      if (look.acc === "umbrella") run.wear(el, S[`roof${n}`], 0, 0, "roof");
      else if (look.acc === "snow") run.wear(el, S[`babaSnow${n}`], 0, 0, "snow");
      if (p.lantern) { const [lx, ly] = lanternAt(n); run.wear(el, S.lantern, lx, ly, "lantern"); run.glow(el, 100, lx + S.lantern.w / 2, ly + 8); }
    },
  });
  const el = actorOf(run, "dochia");
  if (el) herd(run, el, ctx);
  return pass;
}
// The sheep follow her trail, each a little later (fx only: run.move would
// become the pass's current animation, which a scroll cancels).
async function herd(run, lead, ctx) {
  const S = sprites(), sp = S.sheep, snow = ctx.family === "snow", cold = ctx.band === "freezing";
  const sheep = [700, 1300].map((delay) => {
    const el = run.actor(sp, "sheep");
    el.dataset.sfTied = "";
    el.style.opacity = "0";
    if (snow) run.wear(el, S.sheepSnow, null, null, "snow");
    return { el, delay, img: [...el.querySelectorAll("img.st")], at: null, a: null, loop: null, pose: -2 };
  });
  const trail = [], t0 = performance.now();
  let lastBreath = 0;
  const pose = (s, f) => {
    if (s.pose === f) return;
    s.pose = f;
    if (s.loop) { s.loop.forEach((a) => a.cancel()); s.loop = null; }
    if (f < 0) s.loop = s.img.map((img) => run.fx(img, [{ transform: `translateX(${-SH.walk * sp.w}px)` }, { transform: `translateX(${-(SH.walk + 4) * sp.w}px)` }], { duration: 520, iterations: Infinity, easing: "steps(4)" }));
    else s.img.forEach((img) => { img.style.transform = `translateX(${-f * sp.w}px)`; });
  };
  const place = (s, q) => {
    const to = `translate(${Math.round(q.x - sp.w / 2)}px,${Math.round(q.y - sp.h + 2)}px)`;
    if (s.a) s.a.cancel();
    s.a = run.fx(s.el, [{ transform: s.at || to }, { transform: to }], { duration: 110, fill: "forwards" });
    s.at = to;
  };
  try {
    while (!run.dead) {
      const alive = lead.isConnected && !run.halted;
      if (alive) {
        const q = actorAt(lead), now = performance.now() - t0;
        if (q.x > -500) trail.push({ t: now, ...q });
      }
      if (run.halted) break;
      const now = performance.now() - t0;
      let moving = false;
      for (const s of sheep) {
        const tt = now - s.delay;
        let i = trail.length - 1;
        while (i > 0 && trail[i].t > tt) i--;
        const q = trail[i];
        if (!q || trail[0].t > tt) continue;
        moving = true;
        if (s.el.style.opacity === "0") s.el.style.opacity = "1";
        const prev = trail[Math.max(0, i - 2)], dx = q.x - prev.x, dy = q.y - prev.y;
        if (Math.abs(dx) > 0.5) s.el.fl.style.transform = dx < 0 ? "scaleX(-1)" : "";
        pose(s, Math.abs(dy) > 1.5 ? SH.jump : Math.abs(dx) > 0.3 ? -1 : SH.stand);
        place(s, q);
        if (cold && performance.now() - lastBreath > 1400 && Math.abs(dy) < 1) { lastBreath = performance.now(); puff(run, q.x + (dx < 0 ? -12 : 12), q.y - 14, { n: 2, spread: 6, colour: "#eef3fb", ms: 600 }); }
      }
      // done: she has left and the last sheep has reached the end of her trail
      if (!alive && (!trail.length || now - sheep[1].delay > trail[trail.length - 1].t + 150)) break;
      if (!alive && !moving && now > 4000) break;
      if (!(await run.sleep(100))) break;
    }
  } finally {
    for (const s of sheep) {
      if (s.loop) s.loop.forEach((a) => a.cancel());
      const fade = run.fx(s.el, [{ opacity: +s.el.style.opacity || 0 }, { opacity: 0 }], { duration: 150, fill: "forwards" });
      fade.finished.then(() => s.el.remove(), () => s.el.remove());
      if (run.dead) s.el.remove();
    }
  }
}
// The child on 1 March: walks the cards and pins a mărțișor wherever she
// stops on a card that has none near.
function childPass(run, ctx, side) {
  const S = sprites(), look = LOOKS.of(ctx), d = run.ma.charms;
  const p = cardPass(run, {
    sprite: S.child, name: "child", side, look,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [2, -14], strips: { snow: S.childSnow }, glow: 90 }),
  });
  const el = actorOf(run, "child");
  let pinned = 0, lastX = null, wait = 0, lastBreath = 0;
  (async () => {
    while (el && el.isConnected && !run.dead && !run.halted) {
      const q = actorAt(el);
      if (ctx.band === "freezing" && performance.now() - lastBreath > 1300) { lastBreath = performance.now(); breath(run, q.x + q.d * 8, q.top + 14); }
      const c = DECOR.cards.find((k) => Math.abs(q.y - (k.top - (k.cap ? 2 : 0))) < 3 && q.x > k.l + 20 && q.x < k.r - 20);
      if (c && pinned < 3 && (lastX === null || Math.abs(q.x - lastX) > 60) && --wait <= 0 && pinCharm(run, d, c, q.x)) {
        pinned++;
        lastX = q.x;
        wait = 6;
        run.fx(el.fr, [{ transform: "translateY(0)" }, { transform: "translateY(4px) scale(1,.9)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
      }
      if (!(await run.sleep(100))) return;
    }
  })();
  return p;
}

// ---- the lead-up: the child twisting the cord on a card
const CORD_MAX = 60; // art px of cord when it is done
function cordFor(run, p) {
  const st = run.ma;
  if (st.cord && !st.cord.dead) return st.cord;
  const S = sprites(), c = stageCard(DECOR.forPass(run.owner), 160) || stageCard(DECOR.cards, 120);
  if (!c) return null;
  return (st.cord = run.decorate({
    id: "snur", zone: "top", h: S.childSit.h + 14, inset: 8, sink: 2,
    data: { el: c.el, len: Math.round(p.cordFrom * CORD_MAX), frame: 0, done: false, wet: false, lantern: p.lantern },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawCord(run, box); },
    grow: (box) => [...box.el.children].forEach((el) => run.fx(el, [{ opacity: 0, transform: "translateY(-12px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" })),
  }));
}
function drawCord(run, box) {
  const S = sprites(), D = box.data, k = S.childSit, cs = S.cord, top = 14, x = 10;
  const wet = !!(box.ctx && (box.ctx.family === "rain" || box.ctx.family === "storm"));
  const L = Math.min(cs.w - 4, Math.max(0, D.len * 2)), cx = x + k.w - 6, cy = top + k.h - 8;
  let html = "";
  // in rain an umbrella in her hand, its shaft behind her (column 8 at her hands)
  if (wet) { const u = sharedArt().umbrella; html += imgHtml(u, x + 2 * 10 + 1 - 17, top - u.h + 20, "umbrella"); }
  html += frameHtml(k, D.done ? 2 : D.frame, x, top, "kid");
  html += `<div class="cord" style="position:absolute;left:${cx}px;top:${cy}px;width:${L + 2}px;height:${cs.h}px;overflow:hidden"><img alt="" src="${cs.url}" width="${cs.w}" height="${cs.h}" style="position:absolute;left:0;top:0"></div>`;
  if (D.done) html += imgHtml(S.charm0, x + k.w - 10, top - 4, "made");
  if (D.lantern) html += imgHtml(S.lantern, x - S.lantern.w + 2, top + k.h - S.lantern.h, "lantern");
  box.el.innerHTML = html;
  for (const img of box.el.querySelectorAll(":scope > img")) img.style.position = "absolute";
  if (D.lantern) run.glow(box.el, 110, x + 6, top + k.h - 10);
  if (D.done) { const m = box.el.querySelector(".made"); m.style.transformOrigin = "50% 0"; run.fx(m, [{ transform: "rotate(-8deg)" }, { transform: "rotate(8deg)" }], { duration: 900, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }); }
  if (box.ctx && WINDY.has(box.ctx.condition)) { const c = box.el.querySelector(".cord"); c.style.transformOrigin = "0 50%"; run.fx(c, [{ transform: "rotate(0)" }, { transform: "rotate(-6deg)" }], { duration: 700, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }); }
}
// Twist the cord for a while: it grows a little at every turn.
async function twist(run, d, p, steps) {
  const goal = Math.round(p.cordTo * CORD_MAX);
  for (let i = 0; i < steps; i++) {
    if (!d || d.dead) return true;
    d.data.frame = i % 2;
    if (i % 2 === 0 && d.data.len < goal) d.data.len = Math.min(goal, d.data.len + 2);
    DECOR.redraw(d);
    const box = firstBox(d);
    if (box && p.cold && i % 4 === 0) breath(run, box.x + 10 + 18, box.y + 14 + 12);
    if (!(await run.sleep(520))) return false;
  }
  return true;
}

// ---- the afterglow: the stork's nest on a card corner and the sheep grazing
function nestFor(run, p) {
  const st = run.ma;
  if (st.nest && !st.nest.dead) return st.nest;
  const S = sprites(), U = upperCards(DECOR.forPass(run.owner), 120);
  const low = U.filter((c) => c.top >= U[0].top + 60 && c.top < innerHeight * 0.7);
  const c = low[0] || U[1] || U[0];
  if (!c) return null;
  return (st.nest = run.decorate({
    id: "barza", zone: "top-right", w: S.nest.w + 4, h: S.stork.h + S.nest.h - 6, inset: 4, sink: 3,
    data: { el: c.el, stage: p.storkFlies ? 0 : 2, stork: !p.storkFlies, frame: p.sleep ? 2 : 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, k = S.stork, n = S.nest, sy = box.h - n.h;
      let html = "";
      if (D.stork) html += frameHtml(k, D.frame, Math.round((box.w - k.w) / 2) + 2, 0, "stork");
      html += frameHtml(n, D.stage, 2, sy, "nst");
      box.el.innerHTML = html;
    },
    grow: (box) => run.fx(box.el, [{ transform: "scale(.5)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 700, easing: "cubic-bezier(.3,1.4,.6,1)", fill: "backwards" }),
  }));
}
async function clatter(run, d) {
  if (!d || d.dead || !d.data.stork || d.data.frame === 2) return run.sleep(1200);
  for (let i = 0; i < 6; i++) { d.data.frame = i % 2; DECOR.redraw(d); if (!(await run.sleep(220))) return false; }
  d.data.frame = 0;
  DECOR.redraw(d);
  return run.sleep(600);
}
function grazeFor(run, p, avoid) {
  const st = run.ma;
  if (st.graze && !st.graze.dead) return st.graze;
  const S = sprites(), c = stageCard(DECOR.forPass(run.owner), 150, avoid);
  if (!c) return null;
  return (st.graze = run.decorate({
    id: "oi", zone: "top", h: S.sheep.h, inset: 6, sink: 2, data: { el: c.el, off: 0, sleep: p.sleep },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, k = S.sheep, room = Math.max(0, box.w - 2 * k.w - 20), x0 = Math.min(room, D.off);
      const snow = box.ctx && box.ctx.family === "snow";
      box.el.innerHTML = sheepHtml(D.sleep ? SH.lie : SH.graze, x0 + 4, 0, snow) + sheepHtml(D.sleep ? SH.lie : SH.graze2, x0 + k.w + 14, 0, snow);
      box.el.querySelectorAll(".sheep").forEach((el, i) => {
        el.querySelectorAll("img").forEach((img) => { img.style.position = "absolute"; });
        if (!D.sleep) nibble(run, el, 800 + i * 300);
      });
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, fill: "backwards" }),
  }));
}
// The sheep nibble their way along the card, a step at a time.
async function graze(run, d, steps) {
  for (let i = 0; i < steps; i++) {
    if (!d || d.dead) return true;
    if (!d.data.sleep) {
      d.data.off += 8;
      DECOR.redraw(d);
      const b2 = firstBox(d);
      if (b2) b2.el.querySelectorAll(".sheep").forEach((el) => run.fx(el, [{ transform: "translateX(-8px)" }, { transform: "translateX(0)" }], { duration: 500, easing: "ease-out" }));
    }
    if (!(await run.sleep(1500))) return false;
  }
  return true;
}

// ---- fixed to the screen
function cordSwallowPass(run, d) {
  return flyby(run, {
    sprite: sprites().cordSwallow, name: "swallow", dir: d, ms: 6500, frames: 2, frameMs: 220,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 22 + 6 * Math.sin(t * Math.PI * 2) - 6 * t }),
  });
}
function swallowsPass(run, d) {
  return flyby(run, {
    sprite: sprites().swallows, name: "swallows", dir: d, ms: 5000, frames: 2, frameMs: 200,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 14 + 5 * Math.sin(t * Math.PI * 1.5) }),
  });
}
function storkPass(run, d) {
  return flyby(run, {
    sprite: sprites().storkFly, name: "stork", dir: d, ms: 6000, frames: 2, frameMs: 420,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 12 + 10 * t * t }),
  });
}

// ---- one sequence
async function martisor(run, ctx) {
  const st = run.ma || (run.ma = { seq: 0 }), p = plan(ctx);
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  if (p.part === "lead") {
    // Snowdrops push up through the cards; a child twists the red-and-white
    // cord (it grows turn by turn; on the second day she ties the bow and
    // holds up the finished mărțișor).
    const cd = cordFor(run, p);
    const fl = flowersFor(run, p.flowers, cd ? [cd.data.el] : []);
    if (st.seq > 1) blossom(run, fl, 1 + (st.seq % 2), p.tie ? 4 : 2);
    if (!(await twist(run, cd, p, 16))) return;
    if (cd && !cd.dead && p.tie && cd.data.len >= CORD_MAX && !cd.data.done) {
      cd.data.done = true;
      DECOR.redraw(cd);
      const b = firstBox(cd);
      if (b) for (let i = 0; i < 3; i++) rise(run, b.el, sprites().spark, 34 + i * 10, 12, { delay: i * 250, up: 24 });
      if (!(await run.sleep(3500))) return;
    }
    if (cd && cd.data.done) { blossom(run, fl, 1, 4); if (!(await run.sleep(3000))) return; }
    await run.sleep(1000);
    return;
  }
  if (p.part === "day") {
    const step = dayStep(p, st.seq);
    const sc = step === "shed" || st.sitting ? sceneFor(run, p) : null;
    if (sc || st.scene || p.hung) coatsFor(run, p, sc ? sc.data.el : st.scene ? st.scene.data.el : null);
    charmsFor(run, p.charms, sc ? [sc.data.el] : []);
    flowersFor(run, p.flowers, sc ? [sc.data.el] : []);
    if (step === "martisor") {
      // 1 March: the swallow brings the cord across the sky; the child pins
      // mărțișoare on the cards
      if (!(await cordSwallowPass(run, side))) return;
      if (await run.settle(1500)) await childPass(run, ctx, -side);
    } else if (step === "shed") {
      if (!(await sceneDay(run, ctx, p))) return;
      if (!p.sit && (await run.settle(1500))) await dochiaPass(run, ctx, p, side);
    } else if (step === "rest") {
      // 9 March, later on: she rests content with her sheep; swallows fly over
      const d = st.scene, el = babaEl(d);
      if (el) run.fx(el.firstChild, [{ transform: "translateY(0)" }, { transform: "translateY(-2px)", offset: 0.5 }, { transform: "translateY(0)" }], { duration: 900, iterations: 3 });
      if (p.swallows) { if (!(await swallowsPass(run, side))) return; } else if (!(await run.sleep(4000))) return;
      await run.sleep(3000);
      return;
    } else {
      if (await run.settle(1500)) await dochiaPass(run, ctx, p, side);
      if (p.swallows && st.seq % 2 === 0 && (await run.sleep(1500))) await swallowsPass(run, -side);
    }
    await run.sleep(1200);
    return;
  }
  // The afterglow: the charms thin out, crocuses and violets join the
  // snowdrops, a stork builds on a card corner, the sheep graze.
  const nest = nestFor(run, p);
  const gz = grazeFor(run, p, nest ? [nest.data.el] : []);
  charmsFor(run, p.charms, [gz && gz.data.el].filter(Boolean));
  flowersFor(run, p.flowers, [nest && nest.data.el, gz && gz.data.el].filter(Boolean));
  if (nest && !nest.data.stork && !p.sleep) {
    const fly = storkPass(run, side);
    const arrive = run.sleep(3600).then((ok) => { if (ok && !nest.dead) { nest.data.stork = true; nest.data.stage = p.nest; DECOR.redraw(nest); } return ok; });
    if (!(await graze(run, gz, 3))) return;
    await Promise.all([fly, arrive]);
  } else if (!(await graze(run, gz, 2))) return;
  if (!(await clatter(run, nest))) return;
  if (p.swallows && st.seq % 2 === 0 && !(await swallowsPass(run, side))) return;
  if (!(await graze(run, gz, 3))) return;
  await run.sleep(1000);
}

defineSeason({
  id: "martisor",
  name: "Mărțișor",
  date: DATE.fixed(3, 1, 3, 9),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play: martisor,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" }, // 1 March in a late snow: caps, the swallow still brings the cord
    caps: true,
    flyby: { name: "the swallow with the cord", select: '[data-sf-actor="swallow"]' },
    decor: { name: "the mărțișoare", id: "martisoare", min: 1 },
  },
  internals: {
    ART, MA_PAL, BABA, F, BW, BH, TOP, CX, ROOF, SNOW_ON, SHEEP, SH, CHILD, CHILD_SIT, CORD, CHARMS, FLOWERS, FLOWERS_SNOW, OPEN, COATS, COAT_FLY,
    SWALLOW, CORD_SWALLOW, SWALLOWS, STORK, NEST, STORK_FLY, MUCENICI, CORD_MAX,
    torsoHw, widest, staffX, babaFrame, mood, coatsAtStart, coatsAfter, cordSpan, flowerPlan, charmsAtStart, plan, dayStep, coatSlots, upperCards, sprites,
  },
});
} // end of the show's own code
}
