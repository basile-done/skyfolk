// Skyfolk 0.3.5, show file "juneteenth-us": built from src/seasons/juneteenth-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "juneteenth-us";
export const helpers = ["diary","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, NAMES, PAL, blank, blankFirst, boxesOf, breath, castPass, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, frameHtml, grid, inHand, lampsLit, lazyArt, line, mirror, nod, onCardEl, out, ownCard, pen, puff, px, rise, shown, stamp, steadyGlowHtml, sway, upperCards, windOf } = K;
{ // the show's own code
// juneteenth-us: Juneteenth, 19 June (a family lays a long table under a tree, visits two old stones, eats red food with a neighbour, plays ball, hears a reading and dances under lamps)
//
// The celebration only: nothing of 1865, no flag, no letters, no watermelon,
// good summer clothes. The family, the laying of the table, the dance, the
// hours and the weather are the show's own. No umbrellas: who comes in rain
// wears a rain coat with a hood, and a cloth roof is stretched from the tree.
// Positions are in art pixels (2 screen pixels): x from the card's left edge,
// y up from its top edge. Without a card the mother and the boy walk along
// the bottom of the screen; on a narrow card a short table and two people.

// ---- art
const JT_PAL = {
  ...PAL,
  1: "#7b4a2b", 2: "#9b633a", 3: "#bc8558", 0: "#120904", m: "#4e211c",
  H: "#1d1512", W: "#f4f2ec", S: "#b9bcc4", J: "#8d8f99", A: "#8c3f22", F: "#c0673a",
  Y: "#f0c23c", Z: "#c99a1e", O: "#ee7f2d", Q: "#bd5d18", G: "#3f8a55", E: "#2b6540", B: "#3f6fb5", D: "#2a4e86",
  T: "#ded0a8", U: "#b9a87c", C: "#d9d4c4", N: "#3b3f52", M: "#5b4a3a", R: "#c3262c", P: "#8e1420", K: "#f6a7a0",
  h: "#6b7f99", i: "#4d607a", j: "#7d7648", k: "#2e2a2a", q: "#8a5f8f", t: "#6d8f8a", x: "#8a6236", z: "#5d4022",
  c: "#dfe6ee", f: "#e8a83a", I: "#eef4fb", V: "#9fb3c8", L: "#5fae4f", X: "#3d7d38",
};
const FW = 28, FH = 40, CX = 14; // a person's grid; facing right
// who: skin, leg, torso and head height, shoulder half width; clothes (main, shade)
const WHO = {
  gran: { sk: "1", leg: 10, torso: 10, head: 9, half: 4, top: "Y", sh: "Z", skirt: 6, hair: "white", beads: true, coat: ["q", "N"], rain: ["t", "i"] },
  grandpa: { sk: "2", leg: 10, torso: 10, head: 9, half: 4, top: "T", sh: "U", pant: "T", hair: "grey", beard: true, glasses: true, coat: ["M", "z"], rain: ["j", "M"] },
  mum: { sk: "1", leg: 10, torso: 10, head: 9, half: 4, top: "O", sh: "Q", skirt: 6, bare: true, hair: "braids", coat: ["D", "N"], rain: ["h", "i"] },
  dad: { sk: "2", leg: 10, torso: 10, head: 9, half: 5, top: "B", sh: "D", pant: "N", apron: true, hair: "short", coat: ["M", "z"], rain: ["j", "M"] },
  girl: { sk: "1", leg: 8, torso: 8, head: 8, half: 3, top: "W", sh: "S", skirt: 5, hair: "puffs", coat: ["A", "z"], rain: ["Y", "Z"] },
  boy: { sk: "2", leg: 6, torso: 7, head: 8, half: 3, top: "W", sh: "S", pant: "D", stripes: "R", hair: "short", coat: ["G", "E"], rain: ["Y", "Z"] },
  nb: { sk: "3", leg: 10, torso: 10, head: 9, half: 4, top: "G", sh: "E", skirt: 6, hair: "curls", coat: ["N", "k"], rain: ["t", "i"] },
};

// ---- things, in art pixels (their last row stands)
const PLATTER = ["..AAzAAzAA..", ".AzAAAzAAzA.", "WWWWWWWWWWWW", ".SSSSSSSSSS."];
const POT = ["....kk....", "...JJJJ...", ".JJSSSSJJ.", "JJJJJJJJJJ", ".JqqqqqqJ.", "kJqqqqqqJk", ".JqqqqqqJ.", "..JJJJJJ.."];
const JUG = [".VVVVV..", ".RRRRRVV", ".RRIRRRV", "VRRRRR.V", ".RRRRRVV", ".PRRRP..", ".PPPPP..", ".VVVVV.."];
const JUG_ICE = [JUG[0], ".RIRRIVV", ".IIRIIRV", "VRRIIR.V", JUG[4], JUG[5], JUG[6], JUG[7]];
const CUP = ["VVV", "RRR", "RRR", "VVV"];
const FLOWER = [".RR.", "RRYR", ".RR.", "..E.", ".EE.", ".E.."];
const CAKE = ["...WWWWW...", ".WWWWWPWWW.", "WWWWPPPPWWW", "RWWPPPPPPWR", "RRRRWWWWRRR", "RRRRRRRRRRR", "SSSSSSSSSSS"];
const CAKE_HALF = [".....WW....", "....PWWWW..", "...PPWWWWW.", "..PPPWWWWWR", "..WWWRRRRRR", "..PPPRRRRRR", "SSSSSSSSSSS"];
const BERRIES = ["..E...E..", ".RRERRRE.", ".RKRRRKR.", "WWWWWWWWW", ".CCCCCCC.", "..CCCCC.."];
const BERRIES_FEW = [".........", "....E....", "..RRKR...", "WWWWWWWWW", ".CCCCCCC.", "..CCCCC.."];
const SALAD = ["..LXL.L..", ".LLXLLXL.", "BBBBBBBBB", ".BBBBBBB.", "..BBBBB.."];
const CORN = ["..ffff..", ".fYYfYf.", ".ffffff.", "xxxxxxxx"];
const PIE = ["..fxfxf..", ".xfxfxfx.", "fffffffff", ".SSSSSSS."];
const PLATE = [".......", ".......", "WWWWWWW", ".SSSSS."];
const PLATE_FULL = ["..xAx..", ".AffLA.", "WWWWWWW", ".SSSSS."];
const SHEET = ["WWWWWWW", "WSSSSSW", "WWWWWWW", "WSSSSSW", "WWWWWWW", "WSSSWWW", "WWWWWWW"];
const BERRY = [".EE.", "RRRR", "RKRR", ".RR."];
const CUP_EMPTY = ["VVV", "III", "III", "VVV"];
const FAN = ["..TxT..", "TTTxTTT", "xTTxTTx", "TxTxTxT", ".TxxxT.", "..xxx..", "...z..."];
const SPOON = ["S.......", ".S...AfA", "..S.AfAf", "...SSSSS", "....SSS."];
const LAMP = [".z.", "YYY", "YIY", "YfY"];
const BALL = ["WWW", "WRW", "WWW"];
const NOTE = ["..ff", "..f.", "..f.", "fff.", "fff."];
const BREATH = [".VVV.", "VIIIV", ".VVV."];
const STEAM = [".V.", "V..", ".V.", "..V", ".V."];

// ---- a person
// o: legs "stand" | 0..3 | "sit" | "crouch"; front, back: a hand's [x, y] (x the way it faces, y up);
// lean (px forward), low (head down), eyes "open" | "shut", mouth "small" | "open", cheeks, hold(put, front, back),
// v: the clothes ("" | "Rain" | "Coat" | "Snow" | "Wind" | "WindM" | "Hot"), jacket: false, slippers.
function person(id, o = {}) {
  const q = WHO[id], g = grid(FW, FH), sk = q.sk, v = o.v || "";
  const P = (x, y, ch) => px(g, CX + x, FH - 1 - y, ch);
  const H = (a, b, y, ch) => { for (let x = a; x <= b; x++) P(x, y, ch); };
  const R = (a, b, y0, y1, ch) => { for (let y = y0; y <= y1; y++) H(a, b, y, ch); };
  const over = v === "Rain" ? q.rain : v === "Coat" || v === "Snow" ? q.coat : null;
  const [top, shade] = over || (o.jacket === false ? ["W", "S"] : [q.top, q.sh]);
  const legs = o.legs != null ? o.legs : "stand", wind = v === "Wind" ? -1 : v === "WindM" ? 1 : 0;
  const sit = legs === "sit", crouch = legs === "crouch";
  const leg = sit ? 7 : crouch ? 3 : q.leg, hip = leg, neck = hip + q.torso - (crouch ? 1 : 0), half = q.half, lean = o.lean || 0;
  const pant = q.pant || sk, shoe = o.slippers ? "A" : "k";
  const arm = (hand, side, ch) => { // shoulder to hand, two px thick
    const sx = side * (half - 1) + lean, sy = neck - 2;
    const [hx, hy] = hand || [side * (half + 1) + (side < 0 ? 0 : 0), hip];
    const bent = !hand ? 0 : Math.max(0, 8 - Math.hypot(hx - sx, hy - sy) / 1.4);
    const ex = Math.round((sx + hx) / 2 + (side * bent) / 3), ey = Math.round((sy + hy) / 2 - bent / 2);
    const bare = q.bare && !over;
    const seg = (x0, y0, x1, y1, c) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1, flat = Math.abs(x1 - x0) > Math.abs(y1 - y0);
      for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); P(x, y, c); P(flat ? x : x + side, flat ? y - 1 : y, c); }
    };
    seg(sx, sy, ex, ey, bare ? sk : ch);
    seg(ex, ey, hx, hy, bare ? sk : ch);
    R(hx - (side < 0 ? 1 : 0), hx + (side > 0 ? 1 : 0), hy - 1, hy, sk);
  };
  const fan = v === "Hot" && id === "gran";
  const fans = fan && !o.back && !o.noFan, wave = o.fan || 0;
  if (!fans) arm(o.back || null, -1, shade);
  // legs and feet
  const foot = (x, y) => R(x - 1, x + 1, y, y, shoe);
  if (sit) {
    for (const x of [-2, 3]) { R(x - 1, x + 4, hip - 1, hip, pant); R(x + 3, x + 4, 1, hip - 1, pant); foot(x + 4, 0); }
    H(0, 6, hip - 2, "0");
  } else if (crouch) {
    const s = typeof o.step === "number" ? o.step : 0;
    R(-4, 3, 2, 3, pant); foot(-3 + s, 0); foot(3 - s, 0); R(-3 + s, -2 + s, 1, 1, pant); R(2 - s, 3 - s, 1, 1, pant);
  } else {
    const [a, b] = Array.isArray(legs) ? legs : typeof legs === "number" ? [[-3, 3], [-1, 1], [3, -3], [1, -1]][legs] : [0, 0];
    [[-2, a], [1, b]].forEach(([x, d]) => {
      for (let y = 1; y < leg; y++) { const dx = Math.round(d * (1 - y / leg)); H(x + dx, x + 1 + dx, y, pant); }
      foot(x + d + 1, 0);
    });
  }
  // body
  for (let y = hip; y < neck; y++) {
    const k = (neck - y) / q.torso, d = Math.round(lean * (1 - k * 0.8)), w = y >= neck - 3 ? half : half - 1;
    H(-w + d, w + d, y, top); P(-w + d, y, shade);
    if (q.stripes && !over && y % 2) H(-w + 1 + d, w + d, y, q.stripes);
    if (q.apron && !over && y < neck - 3) H(-2 + d, 3 + d, y, "C");
    if (id === "grandpa" && !over && o.jacket !== false && y >= neck - 6) P(1 + d, y, "W");
    if (over) P(1 + d, y, shade);
  }
  const hem = sit ? 0 : q.skirt && !over ? q.skirt : over ? (q.leg > 7 ? 5 : 3) : 0;
  if (hem && !crouch) for (let i = 1; i <= hem; i++) {
    const w = half - 1 + Math.ceil(i / 3), d = Math.round((wind * i * 3) / hem);
    H(-w + d, w + d, hip - i, top); P(-w + d, hip - i, shade);
  }
  if (sit && (q.skirt || over)) R(-half + 1, 5, hip - 1, hip + 1, top);
  if (q.apron && !over && !sit) R(-2, 3, hip - 5, hip - 1, "C");
  H(-half + 1 + lean, half - 1 + lean, neck - 1, top);
  if (q.beads && !over) { for (const [x, y] of [[-2, 1], [-1, 2], [0, 3], [1, 3], [2, 2], [3, 1]]) P(x + lean, neck - y, "W"); }
  // head: 7 wide, skin from the chin up, then hair
  const hx = lean + (o.tip || 0), hb = neck - (o.low || 0), hh = q.head, hi = hb + hh - 1; // chin row .. top row
  R(hx - 3, hx + 3, hb, hi - 1, sk); H(hx - 2, hx + 2, hi, sk);
  if (o.cheeks) { R(hx - 4, hx - 4, hb + 1, hb + 3, sk); R(hx + 4, hx + 4, hb + 1, hb + 3, sk); P(hx - 3, hb + 2, "R"); P(hx + 4, hb + 2, "R"); }
  const ey = hb + 4, open = o.eyes !== "shut", up = o.eyes === "up" ? 1 : 0;
  for (const x of [-1, 2]) { if (open) { P(hx + x, ey + up, "0"); P(hx + x, ey - 1 + up, "0"); } else H(hx + x - (x < 0 ? 1 : 0), hx + x + (x > 0 ? 1 : 0), ey - 1, "0"); }
  if (o.mouth === "open") R(hx, hx + 1, hb + 1, hb + 2, "m"); else H(hx, hx + 1, hb + 1, "m");
  const hair = { white: "W", grey: "J", braids: "H", short: "H", puffs: "H", curls: "A" }[q.hair];
  if (q.hair === "white") { R(hx - 3, hx + 3, hi - 1, hi, hair); H(hx - 2, hx + 2, hi + 1, hair); R(hx - 4, hx - 3, hb + 4, hi - 1, hair); P(hx + 3, hi - 2, hair); }
  if (q.hair === "grey") { H(hx - 2, hx + 2, hi, hair); R(hx - 4, hx - 3, hb + 4, hi - 1, hair); P(hx + 3, hi - 2, hair); }
  if (q.hair === "short") { R(hx - 3, hx + 3, hi - 1, hi, hair); H(hx - 2, hx + 2, hi + 1, hair); R(hx - 3, hx - 3, hb + 4, hi - 1, hair); }
  if (q.hair === "braids") {
    R(hx - 3, hx + 3, hi - 1, hi, hair); H(hx - 2, hx + 2, hi + 1, hair); R(hx - 4, hx - 3, hb + 3, hi - 1, hair);
    for (let i = 0; i < 9; i++) { const d = Math.round(wind * i / 3); P(hx - 5 + d, hb + 4 - i, i % 2 ? "z" : hair); P(hx - 4 + d, hb + 4 - i, i % 2 ? hair : "z"); }
    P(hx - 5, hb + 5, "O"); P(hx - 4, hb + 5, "O");
  }
  if (q.hair === "puffs") {
    R(hx - 3, hx + 3, hi - 1, hi, hair);
    for (const c of [-4, 4]) { R(hx + c - 2 + wind, hx + c + 1 + wind, hi, hi + 3, hair); H(hx + c - 1 + wind, hx + c + wind, hi + 4, hair); H(hx + c - 1, hx + c, hi - 1, "R"); }
  }
  if (q.hair === "curls") {
    R(hx - 4, hx + 4, hi - 1, hi + 1, hair); H(hx - 3, hx + 3, hi + 2, hair);
    R(hx - 6 + wind, hx - 4, hb + 1, hi, hair); R(hx + 4, hx + 4, hb + 3, hi, hair);
    for (const [x, y] of [[-5, hb + 2], [-4, hi - 2], [-2, hi + 1], [1, hi], [3, hi + 1], [-6, hi - 3]]) P(hx + x, y, "F");
  }
  if (q.beard) { R(hx - 3, hx - 2, hb, hb + 2, "J"); R(hx + 3, hx + 3, hb, hb + 2, "J"); H(hx - 3, hx + 3, hb - 1, "J"); H(hx - 1, hx + 2, hb, "J"); H(hx, hx + 1, hb + 1, "m"); }
  if (q.glasses) { for (const x of [-1, 2]) { P(hx + x - 1, ey, "V"); P(hx + x + 1, ey, "V"); H(hx + x - 1, hx + x + 1, ey - 2, "S"); } P(hx - 3, ey, "S"); }
  if (v === "Rain") { R(hx - 4, hx + 4, hi, hi + 1, top); H(hx - 3, hx + 3, hi + 2, top); R(hx - 5, hx - 4, hb - 1, hi, top); R(hx + 4, hx + 4, hb, hi, top); H(hx - 3, hx + 3, hb - 1, top); }
  if (v === "Snow") {
    const t = q.hair === "curls" ? hi + 3 : q.hair === "puffs" ? hi + 2 : hi + 2;
    H(hx - 3, hx + 2, t, "I"); H(hx - 2, hx + 1, t + 1, "V"); H(-half - 1 + lean, -half + 1 + lean, neck, "I"); H(half - 1 + lean, half + 1 + lean, neck, "I");
  }
  const front = o.front || null;
  arm(front, 1, shade);
  if (fans) { arm([-half - 4, neck - 4 + wave], -1, shade); stampAt(P, FAN, -half - 4, neck - 4 + wave); }
  if (o.hold) o.hold((rows, x, y) => stampAt(P, rows, x, y), P, R);
  return g.map((r) => r.join(""));
}
// a picture with the middle of its foot at (x, y)
function stampAt(P, rows, x, y) {
  const w = rows[0].length;
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x - (w >> 1) + i, y + rows.length - 1 - j, ch); }));
}

// an empty tumbler in the girl's hand
const GLASS = { front: [7, 12], lean: 1, hold: (s) => s(CUP_EMPTY, 8, 11) };
// ---- each person's poses: name → person() options
const walks = (more = {}) => ({ walk0: { legs: 0, ...more }, walk1: { legs: 1, ...more }, walk2: { legs: 2, ...more }, walk3: { legs: 3, ...more } });
const carried = (thing, y, more = {}) => ({ front: [8, y], back: [-1, y], hold: (s) => s(thing, 4, y - 1), ...more });
const sitting = (more = {}) => ({ legs: "sit", front: [6, 9], back: [1, 9], ...more });
const cheer = (h) => ({ front: [7, h], back: [-7, h], mouth: "open" });
const toast = (id, x, y) => ({ front: [x, y], hold: (s) => s(CUP, x + 1, y), noFan: true });
// under the cloth roof the tumblers are not raised as high
const low = (x, y) => ({ front: [x, y - 9], hold: (s) => s(CUP, x + 1, y - 9), noFan: true });
const POSES = {
  gran: {
    ...walks(), stand: {}, push: { front: [9, 12], lean: 2 }, toast: toast("gran", 7, 27), toastLow: low(8, 27), drink: toast("gran", 5, 17), palm: { front: [8, 20] },
    berry: { front: [8, 20], hold: (s) => s(BERRY, 10, 21) }, flat: { front: [10, 9], lean: 3, low: 1 }, talk: { front: [10, 9], lean: 3, low: 1, mouth: "open" },
    height: { front: [-10, 23], back: null, noFan: true, hold: (s, P) => { for (let x = -13; x <= -8; x++) P(x, 23, "1"); } },
    sheet: { front: [8, 17], back: [2, 17], hold: (s, P, R) => { s(SHEET, 5, 15); hands(R, "1", [1, 16], [8, 16]); }, low: 1, noFan: true },
    read: { front: [8, 17], back: [2, 17], hold: (s, P, R) => { s(SHEET, 5, 15); hands(R, "1", [1, 16], [8, 16]); }, mouth: "open", noFan: true },
    give: { front: [12, 15], back: [6, 15], hold: (s, P, R) => { s(SHEET, 9, 8); hands(R, "1", [5, 14], [12, 14]); }, noFan: true }, lips: { mouth: "open", noFan: true }, quiet: { noFan: true }, offer: { front: [9, 15] }, cheer: cheer(31),
  },
  grandpa: {
    ...walks(), stand: {}, push: { front: [9, 12], lean: 2 }, toast: toast("grandpa", 7, 33), toastLow: low(8, 33), drink: toast("grandpa", 5, 17), nod: { low: 2, tip: 1, eyes: "shut" },
    lid: { front: [10, 17], lean: 1 }, lidUp: { front: [10, 21], lean: 1 }, smell: { front: [10, 21], lean: 4, low: 2, eyes: "shut" },
    sit: sitting(), bump: sitting({ front: [10, 14], hold: (s, P, R) => R(10, 11, 13, 15, "2") }), reach: sitting({ eyes: "shut", tip: -2, low: 1, front: [7, 26] }), sleep: sitting({ eyes: "shut", tip: -2, low: 1 }),
    catch: sitting({ eyes: "shut", tip: -2, low: 1, front: [7, 26], hold: (s) => s(BALL, 8, 26) }), offer: { front: [9, 15] },
  },
  mum: {
    ...walks(), stand: {}, push: { front: [9, 12], lean: 2 }, toast: toast("mum", 7, 33), toastLow: low(8, 33), drink: toast("mum", 5, 17),
    corner: { front: [8, 31], back: [4, 27] }, pour: { front: [8, 26], back: [9, 16], hold: (s, P, R) => { s(["..VVVV", ".RRRRV", "VRRRRV", "VRRRR.", ".VRR..", "..VV.."], 9, 23); for (let y = 20; y <= 23; y++) P(12, y, "R"); s(CUP, 12, 16); hands(R, "1", [9, 15]); } },
    cloth: { front: [9, 15], back: [3, 15] }, up: { front: [8, 30], back: [2, 30] }, cheer: cheer(31),
    ...Object.fromEntries([0, 1].map((i) => [`cake${i}`, carried(CAKE, 12, { legs: i * 2 })])), hands: { front: [9, 15] },
  },
  dad: {
    ...walks(), stand: {}, ...Object.fromEntries([0, 1].map((i) => [`load${i}`, carried(PLATTER, 14, { legs: i * 2 })])), load: carried(PLATTER, 14),
    set: { front: [10, 13], back: [3, 13], lean: 2, hold: (s) => s(PLATTER, 7, 11) }, toast: toast("dad", 8, 33), toastLow: low(9, 33), drink: toast("dad", 5, 17),
    wipe: { front: [4, 27], low: 1, eyes: "shut" }, sit: sitting(), bump: sitting({ front: [10, 14], hold: (s, P, R) => R(10, 11, 13, 15, "2") }),
    throw: { front: [8, 13], back: [-5, 17], hold: (s) => s(BALL, 9, 12) }, thrown: { front: [10, 19] }, cheer: cheer(31),
    corner: { front: [8, 31], back: [5, 27] }, stoop: { front: [9, 6], lean: 3, low: 2 },
  },
  girl: {
    ...walks(), stand: {}, push: { front: [7, 12], lean: 2 }, toast: toast("girl", 6, 27), toastLow: low(7, 27), drink: toast("girl", 4, 14), cloth: { front: [8, 13], back: [3, 13] },
    up: { front: [7, 24], back: [2, 24] }, cup: { ...GLASS }, reach: { front: [7, 12], lean: 1 },
    ask: { mouth: "open", eyes: "up", tip: 1 }, slouch: { low: 2, lean: 2 }, proud: { eyes: "up", front: [2, 8], back: [-2, 8] }, look: { eyes: "up" },
    pick: { front: [8, 3], lean: 4, low: 3 }, ball: { front: [3, 9], hold: (s) => s(BALL, 4, 9) }, cheer: cheer(27),
    take: { front: [11, 9], back: [6, 9], hold: (s, P, R) => { s(SHEET, 9, 8); hands(R, "1", [5, 8], [12, 8]); } },
    readOn: { front: [9, 15], back: [3, 14], mouth: "open", low: 1, hold: (s, P, R) => { s(SHEET, 6, 12); hands(R, "1", [2, 13], [8, 15]); P(7, 16, "1"); } },
    readOn2: { front: [8, 13], back: [3, 14], low: 1, hold: (s, P, R) => { s(SHEET, 6, 12); hands(R, "1", [2, 13], [7, 13]); P(6, 14, "1"); } },
  },
  boy: {
    ...walks(), stand: {}, push: { front: [7, 12], lean: 2 }, toast: toast("boy", 6, 23), toastLow: low(7, 23), drink: toast("boy", 4, 12), look: { eyes: "up" },
    cheeks: { cheeks: true }, dip: { front: [8, 14], lean: 2, cheeks: true }, take: { front: [7, 16], cheeks: true, hold: (s) => s(BERRY, 9, 16) }, give: { front: [9, 15], cheeks: true, hold: (s) => s(BERRY, 11, 15) },
    crawl0: { legs: "crouch", step: 1, front: [5, 3], lean: 2 }, crawl1: { legs: "crouch", step: -1, front: [6, 4], lean: 2 }, crouch: { legs: "crouch", front: [5, 3], lean: 2 },
    reach: { front: [8, 11], lean: 2 }, ready: { front: [8, 10], back: [6, 10], hold: (s, P) => bat(P, 8, 10, 11, 22) },
    swing: { front: [8, 10], back: [6, 10], hold: (s, P) => bat(P, 8, 10, 13, 8) }, turned: { front: [-8, 11], back: [-6, 11], eyes: "shut", hold: (s, P) => bat(P, -8, 11, -13, 9) },
    away: { front: [6, 11], back: [-6, 11], mouth: "open", hold: (s, P) => bat(P, 7, 11, 12, 16) }, cheer: { ...cheer(23), hold: (s, P) => bat(P, 8, 23, 10, 31) },
    ...Object.fromEntries([0, 1].map((i) => [`bowl${i}`, carried(BERRIES, 10, { legs: i * 2 })])),
  },
  nb: {
    ...walks(), stand: {}, load: carried(POT, 14), ...Object.fromEntries([0, 1].map((i) => [`load${i}`, carried(POT, 14, { legs: i * 2 })])),
    set: { front: [10, 13], back: [3, 13], lean: 2, hold: (s) => s(POT, 7, 11) }, toast: toast("nb", 7, 33), toastLow: low(8, 33), drink: toast("nb", 5, 17),
    spoon: { front: [8, 17], hold: (s) => s(SPOON, 10, 17) }, serve: { front: [11, 14], lean: 2, hold: (s) => s(SPOON, 12, 11) },
    cheer: cheer(31),
  },
};
// hands over a thing held: two pixels square, the thing's side of them
function hands(R, sk, ...at) { for (const [x, y] of at) R(x, x + 1, y, y + 1, sk); }
function bat(P, x0, y0, x1, y1) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let i = -1; i <= n; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n);
    P(x, y, "x"); if (i > n * 0.4) { P(x, y + 1, "l"); P(x + 1, y, "l"); P(x + 1, y + 1, "l"); }
  }
}
const NAMES = Object.fromEntries(Object.entries(POSES).map(([id, p]) => [id, Object.keys(p)]));
const CLOTHES = ["", "Rain", "Coat", "Snow", "Wind", "WindM"];
const clothesOf = (id) => (id === "gran" ? [...CLOTHES, "Hot"] : id === "grandpa" ? [...CLOTHES, "Shirt", "Night"] : CLOTHES);
const lookOpt = (v) => (v === "Shirt" ? { jacket: false } : v === "Night" ? { slippers: true } : { v });
const ringed = (rows) => { // an outline round one figure, so that two of them stay apart in one picture
  const w = rows[0].length, at = (x, y) => (x >= 0 && x < w && y >= 0 && y < rows.length ? rows[y][x] : ".");
  return Array.from({ length: rows.length + 2 }, (_, j) => Array.from({ length: w + 2 }, (_, i) => {
    const x = i - 1, y = j - 1, c = at(x, y);
    return c !== "." ? c : [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].some((k) => k !== ".") ? "o" : ".";
  }).join(""));
};
// Several figures in one picture: [[x of its middle, rows]] on a grid w wide, the later in front.
function group(w, list, extra) {
  let g = blank(w, FH + 2);
  for (const [x, rows] of list) g = stamp(g, ringed(rows), (w >> 1) + x - CX - 1, 0);
  if (!extra) return g;
  const cells = g.map((r) => [...r]);
  extra((x, y, ch) => px(cells, (w >> 1) + x, FH - y, ch), (x, y) => (cells[FH - y] || [])[(w >> 1) + x]);
  return cells.map((r) => r.join(""));
}
// The walk to the stones: the girl behind, the grandmother, the boy ahead, hand in hand.
const trio = (v) => [0, 1, 2, 3].map((i) => group(48, [
  [-14, person("girl", { v: v === "Hot" ? "" : v, legs: i, front: [7, 12] })],
  [0, person("gran", { v, legs: i, front: [7, 10], back: [-7, 12], noFan: true })],
  [14, person("boy", { v: v === "Hot" ? "" : v, legs: (i + 2) % 4, back: [-7, 10] })],
]));
// The girl behind the boy, her arms round his, her hands over his on the bat: 0 ready, 1 the swing through.
const batters = (v) => [[[9, 9], [13, 23], [1, 3]], [[10, 9], [21, 12], [3, 1]]].map(([h, tip, [ux, uy]]) => group(44, [
  [-7, person("girl", { v, front: [6, 11], back: [3, 13], lean: 1 })],
  [3, person("boy", { v, front: [h[0] - 3, h[1]], back: [h[0] - 5, h[1]] })],
], (P, at_) => {
  const [hx, hy] = h, cloth = v === "Rain" ? "Y" : v === "Coat" || v === "Snow" ? "A" : "W";
  const block = (x, y, ch) => { for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(x + i, y + j, ch); };
  const arm = (x0, y0, x1, y1) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)), at = (i) => [Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n)];
    for (let i = 0; i <= n; i++) { const [x, y] = at(i); P(x, y + 2, "o"); P(x, y - 1, "o"); }
    for (let i = 0; i <= n; i++) { const [x, y] = at(i), c = i < n * 0.6 ? cloth : "1"; P(x, y, c); P(x, y + 1, c); }
  };
  bat(P, hx, hy, tip[0], tip[1]);
  // the two places on the handle, the boy's hand below, the girl's over it
  const low = [hx - 1, hy - 1], high = [hx + ux - 1, hy + uy - 1];
  for (const [x, y] of [low, high]) block(x, y, "2");
  arm(-6, 14, high[0], high[1] + 1); // her far arm, over his shoulder
  arm(-8, 11, low[0], low[1] + 1); // her near arm, round his side
  for (const [x, y] of [low, high]) { block(x, y + 1, "1"); P(x, y, "2"); P(x + 1, y, "2"); }
  const wood = [];
  bat((x, y) => wood.push([x, y]), hx, hy, tip[0], tip[1]);
  for (const [x, y] of wood) for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (at_(x + i, y + j) === ".") P(x + i, y + j, "o");
}));
// The dancers face each other: the one on the right of each pair is turned about.
const turned = (rows) => mirror(rows);
// The grandparents close together, two steps of a slow dance.
const couple = (v) => [0, 1].map((i) => group(40, [
  [-6, person("grandpa", { v: v || "", jacket: false, legs: i ? 1 : "stand", front: [6, 21], back: [10, 13], tip: i })],
  [6, turned(person("gran", { v: v === "Shirt" ? "" : v, legs: i ? "stand" : 1, front: [6, 21], back: [9, 18], eyes: i ? "shut" : "open", noFan: true }))],
], (P) => { for (const [x, y] of [[-1, 22], [0, 22], [-1, 21], [0, 21]]) P(x, y, x < 0 ? "2" : "1"); }));
const women = (v) => [0, 1].map((i) => group(40, [
  [-7, person("mum", { v, legs: i ? 1 : "stand", front: [7, 17], back: [6, 14], tip: i })],
  [7, turned(person("nb", { v, legs: i ? "stand" : 1, front: [7, 17], back: [6, 14], tip: i }))],
]));
// The girl stands on her father's shoes, in front of him, both hands in his, and they turn as one.
const onFeet = (v) => [0, 1].map((i) => {
  const step = i ? [6, 7] : [7, 7];
  const dad = person("dad", { v, legs: step, front: [13, 15], back: [3, 12] });
  const girl = turned(person("girl", { v, front: [7, 12], back: [-5, 15], slippers: true }));
  const up = [...girl.slice(1), ".".repeat(FW)];
  return group(36, [[-6, dad], [4, up]], (P) => {
    for (let x = 0; x <= 8; x++) P(x, 0, "k"); // his shoes, under hers
    for (const [x, y] of [[9, 14], [-3, 12]]) for (const [dx, dy, ch] of [[0, 0, "2"], [1, 0, "2"], [0, 1, "1"], [1, 1, "1"]]) P(x + dx, y + dy, ch);
  });
});
// The boy leans against the neighbour.
const leaning = (v) => [group(36, [[5, person("nb", { v, back: [-7, 13] })], [-4, person("boy", { v, lean: 3, tip: 2, eyes: "open" })]])];
const trioBack = (v) => [0, 1, 2, 3].map((i) => group(48, [
  [-14, person("boy", { v: v === "Hot" ? "" : v, legs: (i + 2) % 4, front: [7, 10] })],
  [0, person("gran", { v, legs: i, front: [7, 12], back: [-7, 10], noFan: true })],
  [14, person("girl", { v: v === "Hot" ? "" : v, legs: i, back: [-7, 12] })],
]));
const GROUPS = { trio, trioBack, batters, couple, women, onFeet, leaning };
// The boy asleep on two chairs under his grandfather's jacket.
const SLEEPER = (() => {
  const g = grid(34, 20), [P, H, V] = pen(g);
  for (const x of [1, 20]) { V(x, 1, 19, "z"); H(x, x + 1, 1, "z"); H(x, x + 12, 12, "x"); H(x, x + 12, 13, "z"); V(x + 11, 14, 19, "z"); V(x + 2, 14, 19, "z"); }
  for (let y = 5; y <= 11; y++) H(3, 9, y, "2");
  H(3, 9, 4, "H"); H(2, 6, 5, "H"); V(2, 5, 11, "H"); H(6, 7, 8, "0"); H(9, 9, 10, "m");
  for (let y = 7; y <= 11; y++) H(11, 28, y, "T");
  H(13, 25, 6, "T"); H(15, 22, 5, "T"); H(11, 28, 11, "U"); V(16, 6, 11, "U"); V(17, 6, 8, "W"); H(24, 27, 9, "U");
  H(29, 31, 10, "D"); H(29, 31, 11, "D"); V(31, 9, 11, "k"); V(32, 9, 11, "k");
  return out(g);
})();

// ---- the garden
function tree(snow, low = 0) {
  const g = grid(44, 50 - low), [P, H, V] = pen(g), top = 49 - low;
  for (let y = 20; y <= top; y++) H(20, 24, y, "z");
  V(21, 20, top, "x"); H(17, 19, top, "z"); H(25, 27, top, "z");
  line(g, 21, 26, 12, 18, "z"); line(g, 23, 25, 33, 16, "z"); line(g, 22, 26, 12, 19, "x");
  const blobs = [[11, 14, 11, 8], [24, 9, 14, 9], [34, 15, 10, 8], [21, 17, 13, 7], [10, 9, 8, 7], [35, 9, 7, 6]];
  for (let y = 0; y <= top; y++) for (let x = 0; x < 44; x++) for (const [cx, cy, rx, ry] of blobs) {
    const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
    if (d <= 1) { g[y][x] = (x * 7 + y * 5) % 11 < 3 ? "X" : (x * 3 + y * 11) % 17 < 2 ? "e" : "L"; if (d > 0.7 && y > cy) g[y][x] = "X"; }
  }
  if (snow) for (let x = 0; x < 44; x++) for (let y = 0; y <= top; y++) if (g[y][x] !== ".") { if (g[y][x] === "L" || g[y][x] === "X" || g[y][x] === "e") { H(x, x, y, "I"); P(x, y + 1, "I"); P(x, y + 2, "V"); } break; }
  return out(g);
}
const STONES = [[[".JJJJJ.", "JSSSSJJ", "JSSJSSJ", "JSSSSSJ", "JSJSSSJ", "JSSSSSJ", "JSSSSJJ", "JSSSSSJ", "eJJJJJe"], "a"], [["..JJJJ.", ".JSSSSJ", ".JSSSSJ", "JSSJSSJ", "JSSSSJ.", "JSSSSJ.", "JSSSJJ.", "eeJJJee"], "b"]];
const GRASS = ["..e...L...e..L..e....L..e...L.e..", ".eLe.eLe.eLe.eLeLe.eLe.eLe.eLeLee"];
const GRILL = (lid) => {
  const g = grid(17, 22), [P, H, V] = pen(g), up = lid ? 3 : 0, top = 4 - up;
  H(7, 9, top, "x"); P(8, top + 1, "J");
  [[5, 11], [3, 13], [2, 14], [1, 15], [1, 15]].forEach(([a, b], i) => H(a, b, top + 2 + i, "k"));
  H(3, 6, top + 3, "J");
  if (lid) { for (let y = 7; y <= 9; y++) for (let x = y === 7 ? 4 : 2; x <= (y === 7 ? 12 : 14); x++) H(x, x, y, "kRkOPkRfkP"[(x * 3 + y * 7) % 10]); }
  [[1, 15], [1, 15], [2, 14], [3, 13], [5, 11]].forEach(([a, b], i) => H(a, b, 10 + i, i ? "k" : "J"));
  for (const x of [3, 8, 13]) V(x, 15, 21, "J");
  P(3, 21, "k"); P(13, 21, "k"); H(4, 12, 18, "J");
  return out(g);
};
const STOOL = ["xxxxxxxxxxxx", ".z........z.", ".z........z.", ".z........z.", ".z........z.", ".z........z.", ".z........z.", ".z........z.", ".z........z.", ".z........z.", ".z........z."];
const CHAIR = ["x..........", "x..........", "x..........", "x..........", "xxxxxxxxx..", "zzzzzzzzz..", ".z.....z...", "..z...z....", "...z.z.....", "....z......", "...z.z.....", "..z...z...."].map((r) => r.padEnd(11, "."));

const still = (rows, o) => ({ frames: [rows], pal: JT_PAL, ...o });
const ART = {};
for (const id of Object.keys(POSES)) for (const v of clothesOf(id)) ART[`${id}${v}`] = { frames: NAMES[id].map((n) => person(id, { ...POSES[id][n], ...lookOpt(v) })), pal: JT_PAL };
// the girl walking with a tumbler: her own sheet, the glass in hand on the way and standing
for (const v of CLOTHES) ART[`girlGlass${v}`] = { frames: NAMES.girl.map((n) => person("girl", { ...POSES.girl[n], ...(/^(walk|stand)/.test(n) ? GLASS : {}), v })), pal: JT_PAL };
for (const [name, make] of Object.entries(GROUPS)) for (const v of [...CLOTHES, ...(name === "trio" || name === "trioBack" || name === "couple" ? ["Hot"] : [])]) ART[`${name}${v}`] = { frames: make(v), pal: JT_PAL, ring: false };
Object.assign(ART, {
  sleeper: still(SLEEPER), tree: still(tree(false)), treeSnow: still(tree(true)), treeLow: still(tree(false, 10)), treeLowSnow: still(tree(true, 10)), grill: { frames: [GRILL(0), GRILL(1)], pal: JT_PAL },
  platter: still(PLATTER), pot: still(POT), jug: still(JUG), jugIce: still(JUG_ICE), cup: still(CUP), flower: still(FLOWER), cake: { frames: [CAKE, CAKE_HALF], pal: JT_PAL },
  berries: { frames: [BERRIES, BERRIES_FEW], pal: JT_PAL }, cupEmpty: still(CUP_EMPTY), salad: still(SALAD), corn: still(CORN), pie: still(PIE), plate: { frames: [PLATE, PLATE_FULL], pal: JT_PAL },
  stool: still(STOOL), chair: still(CHAIR), stone0: still(STONES[0][0]), stone1: still(STONES[1][0]), grass: still(GRASS, { ring: false }), lamp: still(LAMP),
  ball: still(BALL), note: still(NOTE), breath: still(BREATH, { ring: false }), steam: still(STEAM, { ring: false }), leaves: still(["L.X..L", ".XL.LX", "..e..."]),
  blank: still(["..", ".."], { ring: false }),
});
const sprites = lazyArt(ART);
const F = (id, name) => NAMES[id].indexOf(name);

// ---- the plan of one sequence (pure; the unit tests check it)
function planOf(ctx, turn = 0) {
  const c = ctx || {}, fam = c.family, storm = fam === "storm" || fam === "exceptional", rain = fam === "rain" || storm;
  const snow = fam === "snow", frost = c.band === "freezing", cold = snow || frost, wind = !rain && !cold && windOf(c) >= 2;
  const hot = !rain && !cold && (c.band === "hot" || (Number.isFinite(c.temperature) && c.temperature >= 25));
  let scene = "game";
  if (c.phase === "night") scene = c.rising === true ? "embers" : storm ? "reading" : "dance";
  else if (c.phase === "dawn") scene = "lay";
  else if (c.phase === "morning") scene = "stones";
  else if (c.phase === "dusk") scene = "reading";
  else scene = rain || cold || turn % 2 === 0 ? "table" : "game";
  const v = rain ? "Rain" : snow ? "Snow" : frost ? "Coat" : wind ? "Wind" : "";
  return {
    scene, rain, storm, snow, frost, cold, wind, hot, v,
    lit: lampsLit(c), roof: rain || cold,
    table: c.phase === "night" && c.rising === true ? "bare" : c.phase === "dawn" ? "bare" : c.phase === "dusk" || c.phase === "night" ? "half" : c.phase === "morning" ? "away" : "full",
  };
}
// the scenes of one time of day in their order (two take turns in the afternoon)
const sceneOf = (ctx) => [...new Set([planOf(ctx, 0).scene, planOf(ctx, 1).scene])];
const SCENES = ["embers", "lay", "stones", "table", "game", "reading", "dance"];

// ---- the stage (pure): where things stand on a card w px wide, in art px
function stageOn(w) {
  if (w < 200) return null;
  const W = Math.floor(w / 2);
  if (w < 260) return { W, small: true, T0: 8, tw: W - 16 };
  const T0 = 34, tw = Math.min(80, W - T0 - 26);
  return { W, small: false, T0, tw, T1: T0 + tw };
}
// The game stands clear of the table's end: → the grandfather's place gx, the table's width tw, short (the table is drawn shorter)
const GAME_ROOM = 66;
function gameOn(L) {
  if (L.W - L.T1 >= GAME_ROOM) return { gx: Math.max(L.W - 70, L.T1 + 7), tw: L.tw, short: false };
  return { gx: L.W - 62, tw: Math.max(36, L.W - GAME_ROOM - L.T0), short: true };
}
// each dish on the table: x of its left end from the table's, packed; then moved up to make room for the pot
const DISHES = { platter: [1, 14 - 13], salad: [14, 12], corn: [24, 20], jug: [33, 28], flower: [41, 36], berries: [45, 40], cake: [55, 50], pie: [68, 61], pot: [70, 70] };
const TOP = 11; // the table's top, art px above the card
const dishX = (L, name, moved) => L.T0 + Math.round((DISHES[name][moved ? 1 : 0] * L.tw) / 80);

const H_BOX = 104; // the stage's height, less where the card has less room
let HB = H_BOX; // the box being drawn
// d: { L, mode: "table" | "stones", cloth, dishes: { name: moved }, cups: [x], plate, few, lid, roof, flap, snow, hot, lit, covers, chairs: [x], wind }
const pic = (name, x, y, o = {}) => { const s = sprites()[name]; return frameHtml(s, o.f || 0, x * 2 - (o.left ? 0 : s.w / 2), HB - 2 - y * 2 - s.h + 2, { attrs: `data-jt="${name}" ${o.attrs || ""}`, flip: o.flip }); };
const rect = (x, y, w, h, bg, more = "") => `<div style="position:absolute;left:${x * 2}px;top:${HB - 2 - (y + h) * 2}px;width:${w * 2}px;height:${h * 2}px;background:${bg};${more}"></div>`;
const INK = "#33201f";
function backHtml(d) {
  const L = d.L, low = (HB = d.H) < H_BOX, up = low ? 8 : 0;
  if (d.mode === "stones") {
    const s1 = L.stones;
    return [0, 1].map((i) => pic("grass", s1 + i * 20, 0) + pic(`stone${i}`, s1 + i * 20, 0, { attrs: "data-stone" })).join("");
  }
  let h = "";
  if (!L.small) {
    h += pic(`tree${low ? "Low" : ""}${d.snow ? "Snow" : ""}`, L.T0 - 4, 0);
    const post = L.W - 4, from = L.T0 + 2;
    h += rect(post, 0, 2, 46 - up, "#8a6236", `outline:1px solid ${INK}`);
    const n = Math.max(3, Math.floor((post - from) / 13)), yAt = (k) => Math.round(44 - up - 14 * k * (1 - k));
    const wire = Array.from({ length: 25 }, (_, i) => `${((from + ((post - from) * i) / 24) * 2).toFixed(1)},${HB - 2 - (44 - up - (14 * i * (24 - i)) / 576) * 2}`).join(" ");
    h += `<svg width="${(post + 2) * 2}" height="${HB}" style="position:absolute;left:0;top:0;overflow:visible"><polyline points="${wire}" fill="none" stroke="#4a3929" stroke-width="1.5"/></svg>`;
    for (let i = 0; i < n; i++) {
      const k = (i + 0.7) / (n + 0.4), x = Math.round(from + (post - from) * k), y = yAt(k) - 4;
      if (d.lit) h += steadyGlowHtml(30, x * 2, HB - 2 - (y + 2) * 2, { opacity: 0.95, attrs: "data-glow" });
      h += pic("lamp", x, y, { attrs: `data-lamp data-lit="${d.lit ? 1 : 0}"` });
      if (!d.lit) h += rect(x - 1, y, 3, 3, "rgba(120,100,70,.55)");
    }
    if (d.roof) {
      // the cloth roof: from the tree to the post, above the heads, sagging a little, its hem in scallops
      const w = (post - from) * 2, f = d.flap ? (d.flap === 1 ? 7 : -7) : 0, n = Math.round(w / 24), hem = [];
      for (let i = n; i > 0; i--) hem.push(`Q ${(w * (i - 0.5)) / n} ${24 + f * Math.sin((i - 0.5) * 1.3) + (i % 2 ? 0 : 2)} ${(w * (i - 1)) / n} ${16 + f * Math.sin((i - 1) * 1.3)}`);
      const edge = `M0 6 Q ${w / 2} ${-2 - f} ${w} 6 L ${w} 16 ${hem.join(" ")} Z`;
      h += `<svg data-roof data-flap="${d.flap}" width="${w}" height="34" style="position:absolute;left:${from * 2}px;top:${HB - 2 - (low ? 37 : 41) * 2}px;overflow:visible"><path d="${edge}" fill="#d9b978" stroke="#33201f" stroke-width="2"/><path d="M${w * 0.2} 4 L ${w * 0.18} 16 M ${w * 0.4} 3 L ${w * 0.39} 17 M ${w * 0.6} 3 L ${w * 0.61} 17 M ${w * 0.8} 4 L ${w * 0.82} 16" stroke="#b8955a" stroke-width="6"/>${d.snow ? `<path d="M0 5 Q ${w / 2} ${-4 - f} ${w} 5" fill="none" stroke="#9fb3c8" stroke-width="8"/><path d="M0 4 Q ${w / 2} ${-5 - f} ${w} 4" fill="none" stroke="#eef4fb" stroke-width="5"/>` : ""}</svg>`;
      for (const x of [from, post]) h += rect(x, 29 - (low ? 3 : 0), 1, 5, "#8a6236");
    }
  }
  if (!L.small && d.grill) {
    h += pic("grill", d.grill, 0, { f: d.lid ? 1 : 0, attrs: `data-lid="${d.lid ? 1 : 0}"` });
    if (d.grill === 10) h += pic("stool", 24, 0);
    if (d.spare) h += pic("platter", 24, 12, { attrs: "data-spare" });
  }
  return h;
}
function frontHtml(d) {
  const L = d.L;
  HB = d.H;
  if (d.mode === "stones") return "";
  const x0 = L.T0, w = L.tw, cloth = d.cloth === "laid";
  let h = "";
  const sway = d.wind && cloth ? -3 : 0;
  for (const x of [x0 + 2, x0 + w - 4]) h += rect(x, 0, 2, TOP - 1, "#6d4c2a", `outline:1px solid ${INK}`);
  if (cloth) {
    h += `<div data-cloth style="position:absolute;left:${x0 * 2}px;top:${HB - 2 - (TOP - 3) * 2}px;width:${w * 2}px;height:10px;background:repeating-linear-gradient(90deg,#f4f2ec 0 16px,#dcd8cc 16px 20px);border:1px solid ${INK};transform-origin:0 0;transform:skewX(${sway * 8}deg)"></div>`;
    h += rect(x0, TOP - 3, w, 3, "#fbfaf6", `border:1px solid ${INK};border-bottom-color:#c9c4b6;box-sizing:border-box`);
  } else h += rect(x0, TOP - 3, w, 3, "#a9773f", `border:1px solid ${INK};box-sizing:border-box`);
  for (const [name, moved] of Object.entries(d.dishes || {})) {
    const x = dishX(L, name, moved), s = name === "jug" && d.hot ? "jugIce" : name;
    h += pic(s, x, TOP, { left: true, f: d.few && (name === "cake" || name === "berries") ? 1 : 0, attrs: `data-dish="${name}"` });
    if (d.covers && name !== "flower" && name !== "pot") {
      const sp = sprites()[s], cw = sp.w / 2 + 1;
      h += rect(x - 0.5, TOP, cw, sp.h / 2 + 1, "rgba(190,225,255,.28)", "border:2px solid rgba(110,150,190,.9);border-bottom:0;border-radius:9px 9px 0 0;box-sizing:border-box") + rect(x + cw / 2 - 1, TOP + sp.h / 2 + 1, 2, 1, "#6e96be");
    }
  }
  if (d.plate) h += pic("plate", d.plate.x, TOP - 2, { f: d.plate.f, attrs: "data-plate" });
  for (const x of d.cups || []) h += pic(d.empty ? "cupEmpty" : "cup", x, TOP - 2, { attrs: "data-cup" });
  if (d.bump != null) h += `<svg data-bump="${d.bump}" width="28" height="16" style="position:absolute;left:${d.bump * 2 - 14}px;top:${HB - 2 - TOP * 2 - 12}px;overflow:visible"><path d="M0 16 C 3 -3, 25 -3, 28 16" fill="#f4f2ec" stroke="${INK}" stroke-width="2"/><path d="M8 13 Q 13 4 20 12" fill="none" stroke="#dcd8cc" stroke-width="3"/></svg>`;
  for (const x of d.chairs || []) h += pic("chair", Math.abs(x), 0, { attrs: "data-chair", flip: x < 0 });
  return h;
}
function drawStage(box) {
  box.el.innerHTML = backHtml(box.data) + frontHtml(box.data);
}

// ---- the stage on a card: → the decoration, its card, or null
function stageFor(run, st) {
  if (st.d && !st.d.dead && boxesOf(st.d).length) return st.d;
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 200 && c.room >= 72 && c.el !== ownCard(run));
  if (!cards.length) return null;
  const spot = { w: 260, up: 90 };
  let pool = blankFirst(upperCards(cards, 260, 0.95), spot);
  if (!pool.length) pool = blankFirst(upperCards(cards, 200, 0.95), spot);
  if (!pool.length) return null;
  const roomy = pool.filter((c) => c.room >= H_BOX - 2);
  const card = (roomy.length ? roomy : pool)[0];
  const L = stageOn(card.width);
  L.stones = L.W - 36;
  const H = Math.min(H_BOX, card.room + 2);
  st.d = run.decorate({
    id: "jt-stage", zone: "top", h: H, inset: 0, sink: 2,
    data: { el: card.el, L, H, mode: "none" },
    pick: onCardEl(card.el),
    draw: (b) => (b.data.mode === "none" ? (b.el.innerHTML = "") : drawStage(b)),
    grow: (b) => fadeIn(b, 700), leave: fadeOut,
  });
  return st.d;
}

// ---- the scenes
// X: the scene's handle. A person at art x (from the card's left), facing d.
function actorsOf(X) {
  const { C, S, run, P, card } = X;
  X.y = card.top - (card.cap ? 2 : 0);
  X.sx = (x) => card.l + x * 2;
  const sheet = (X.sheet = (id, v, d) => S[`${id}${v === "Wind" && d < 0 ? "WindM" : v}`] || S[id]);
  X.add = (id, x, d, o = {}) => {
    const v = o.v != null ? o.v : P.v || (id === "gran" && P.hot ? "Hot" : "");
    const a = C.actor(sheet(id, v, d), o.name || id, { speed: o.speed || 34, cycle: 640 });
    Object.assign(a, { id, v });
    C.place(a, X.sx(x), X.y - (o.up || 0) * 2, d);
    X.pose(a, o.pose || "stand");
    X.all.push(a);
    if (o.fade !== false) { a.el.style.opacity = "0"; C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], o.ms || 600); }
    return a;
  };
  X.pose = (a, name, d = a.d) => {
    if (d !== a.d && a.v === "Wind") C.swap(a, sheet(a.look || a.id, a.v, d));
    C.pose(a, F(a.id, name), d);
    a.el.dataset.pose = name;
  };
  X.group = (name, x, d, o = {}) => {
    const v = o.v != null ? o.v : P.v || (P.hot && (name === "trio" || name === "trioBack" || name === "couple") ? "Hot" : "");
    const a = C.actor(sheet(name, v, d), name, { speed: 30, cycle: 760 });
    C.place(a, X.sx(x), X.y, d);
    C.pose(a, 0, d);
    X.all.push(a);
    if (o.fade !== false) { a.el.style.opacity = "0"; C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], o.ms || 600); }
    return a;
  };
  // the longer the way, the quicker the step: no walk takes more than 8 s on a wide card
  X.walk = (a, x) => C.walk(a, null, X.sx(x), Math.max(a.speed, Math.abs(X.sx(x) - a.x) / 8));
  // carrying: two walk frames with the load
  X.bring = async (a, x, load) => {
    const d = Math.sign(X.sx(x) - a.x) || a.d, from = F(a.id, `${load}0`);
    a.carry = from;
    const p = C.walk(a, null, X.sx(x));
    await $(p);
    a.carry = 0;
    return true;
  };
  X.gone = (a, ms = 500) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms).then((ok) => { if (ok) { a.el.remove(); X.all.splice(X.all.indexOf(a), 1); } return ok; });
  X.wait = async (s) => $(C.wait(s * 1000));
}
// The table as a layer in front of those who stand behind it; X.set changes it and the card's own.
function layer(X) {
  const { C, S, d } = X, a = C.actor(S.blank, "jt-table");
  C.place(a, X.card.l + 1, X.y, 1);
  const box = document.createElement("div");
  box.style.cssText = `position:absolute;left:-1px;top:${-d.data.H + 1}px;width:${X.card.width}px;height:${d.data.H}px;image-rendering:pixelated`;
  a.el.fl.appendChild(box);
  X.front = () => { box.innerHTML = frontHtml(d.data); };
  X.front();
  X.set = (patch) => { if (d.dead) return; Object.assign(d.data, patch); DECOR.redraw(d); X.front(); };
}
const fullTable = (plan_, moved) => ({
  platter: moved, salad: moved, corn: moved, jug: moved, flower: moved, berries: moved, cake: moved, pie: moved,
});
const cupsAt = (L) => [0, 1, 2, 3, 4].map((i) => L.T0 + 10 + Math.round((i * (L.tw - 18)) / 4));
// those behind the table, from its left end
const BEHIND = ["girl", "mum", "boy", "gran", "grandpa"];
const UP = { boy: 5, girl: 2 }; // the children stand a step up behind the table, hidden by the cloth
const behindX = (L, i) => L.T0 + 6 + Math.round((i * (L.tw - 14)) / 4);
// what the stage holds when a scene opens
function dressStage(P, D, L, scene) {
  const base = { mode: scene === "stones" ? "stones" : "table", roof: P.roof, snow: P.snow, hot: P.hot, lit: P.lit, wind: P.wind, covers: P.rain, flap: 0, lid: 0, chairs: [], grill: 10, spare: false, plate: null, empty: false, bump: null, few: false, cups: [], dishes: {}, cloth: "laid" };
  if (scene === "embers") return { ...base, cloth: "bare", chairs: [33, -59], grill: 18 };
  if (scene === "lay") return { ...base, cloth: "bare", empty: true };
  if (scene === "table") return { ...base, spare: true, dishes: { salad: false, corn: false, jug: false, flower: false, berries: false, cake: false, pie: false, ...(D.st.pot ? { platter: false, pot: false } : {}) }, cups: cupsAt(L), ...(D.st.pot ? { spare: false, dishes: { ...fullTable(P, true), pot: true } } : {}) };
  if (scene === "game") {
    const g = gameOn(L), dishes = g.short ? { jug: true, cake: true } : { ...fullTable(P, !!D.st.pot), ...(D.st.pot ? { pot: true } : {}) };
    return { ...base, dishes, cups: g.short ? [] : cupsAt(L), chairs: [g.gx] };
  }
  const half = { ...fullTable(P, true), pot: true }; // by the evening the neighbour has been
  if (scene === "reading") return { ...base, dishes: half, few: true, cups: cupsAt(L).slice(1, 4), chairs: [] };
  if (scene === "dance") return { ...base, dishes: half, few: true, cups: cupsAt(L).slice(1, 3) };
  return base;
}

// breath in the cold at every mouth, steam over the pot and the tea
function weather(X) {
  const { run, S, P, C } = X;
  if (!P.frost) return;
  let k = 0;
  const tick = () => {
    if (C.halted || C.done || run.dead) return;
    k++;
    X.all.forEach((a, i) => {
      if ((i + k) % 2 || !shown(a.el)) return;
      const q = WHO[a.id], mouth = q ? (q.leg + q.torso + 1) * 2 : 40;
      rise(run, run.stage, S.breath, a.x + a.d * 12, a.y - mouth + 3, { dx: a.d * 8, up: 7, ms: 1300 });
    });
    if (X.d.data.mode === "table" && X.d.data.dishes) for (const n of ["pot", "jug"]) if (n in X.d.data.dishes) rise(run, run.stage, S.steam, X.sx(dishX(X.d.data.L, n, X.d.data.dishes[n]) + 4), X.y - (TOP + 9) * 2, { up: 14, ms: 1400, dx: 3 });
    run.later(900, tick);
  };
  run.later(500, tick);
}
function smoke(X) {
  const { run, C, P } = X;
  const tick = () => {
    if (C.halted || C.done || run.dead) return;
    puff(run, X.sx(X.d.data.grill) + (P.wind ? -6 : 0), X.y - 42 - (X.d.data.lid ? 6 : 0), { n: 5, spread: 6, colour: "#9298a3", dy: P.wind ? -6 : -18, dx: P.wind ? -26 : 0, ms: 1400 });
    run.later(700, tick);
  };
  run.later(200, tick);
}
// the storm's roof flaps while two hold its corners
function flap(X) {
  const { run, C } = X;
  let k = 1;
  const tick = () => { if (C.halted || C.done || run.dead) return; X.set({ flap: (k = 3 - k) }); run.later(450, tick); };
  tick();
}
const SCENE = {
  async embers(X) {
    const { P } = X;
    const dad = X.add("dad", 58, -1, { pose: "sit" });
    smoke(X);
    await X.wait(1.2);
    const gp = X.add("grandpa", 1, 1, { pose: "walk0", v: P.v || "Night", speed: 14 });
    await X.wait(0.6);
    await $(X.walk(gp, 7));
    X.pose(gp, "lid");
    await X.wait(0.8);
    X.pose(gp, "lidUp");
    X.set({ lid: 1 });
    await X.wait(1);
    X.pose(gp, "smell");
    await X.wait(1.4);
    X.pose(gp, "lid");
    X.set({ lid: 0 });
    await X.wait(0.5);
    for (let i = 0; i < 2; i++) { X.pose(gp, "nod"); await X.wait(0.45); X.pose(gp, "stand"); await X.wait(0.35); }
    await $(X.walk(gp, 34));
    X.pose(gp, "stand", 1);
    await X.wait(0.3);
    X.pose(gp, "sit", 1);
    await X.wait(1.6);
    X.pose(dad, "bump");
    await X.wait(0.3);
    X.pose(gp, "bump");
    await X.wait(1.4);
    X.pose(dad, "sit");
    X.pose(gp, "sit");
    await X.wait(3.5);
  },
  async lay(X) {
    const { P, S, C, d, sheet } = X, L = d.data.L;
    const mum = X.add("mum", L.T0 - 7, 1, { pose: "cloth" }), girl = X.add("girl", L.T1 + 5, -1, { pose: "cloth" });
    const boy = X.add("boy", 8, 1);
    // the cloth between their hands, then up, full of air, and down
    const cloth = document.createElement("div");
    const w = L.tw * 2;
    cloth.dataset.jt = "sheet";
    cloth.style.cssText = `position:absolute;left:${X.sx(L.T0)}px;top:${X.y - 34}px;width:${w}px;height:34px`;
    const shape = (top, belly) => `<svg width="${w}" height="90" viewBox="0 0 ${w} 90" style="position:absolute;left:0;top:-56px;overflow:visible"><path d="M0 60 Q ${w / 2} ${top} ${w} 64 L ${w - 6} 78 Q ${w / 2} ${belly} 6 76 Z" fill="#f4f2ec" stroke="#33201f" stroke-width="2"/></svg>`;
    cloth.innerHTML = shape(94, 108);
    const coming = X.walk(boy, L.T0 - 2);
    await X.wait(0.7); // the two are there before the cloth is in their hands
    X.run.stage.appendChild(cloth);
    X.air.push(cloth);
    inHand(X.run, cloth, null);
    await $(coming);
    await X.wait(0.3);
    X.pose(mum, "up");
    X.pose(girl, "up");
    for (const [t, b, ms] of [[30, 76, 250], [-36, 46, 320], [-44, 20, 500]]) { cloth.innerHTML = shape(t, b); await $(C.wait(ms)); }
    const crawl = async (x, ms) => {
      C.pose(boy, { from: F("boy", "crawl0"), n: 2, ms: 420 }, 1);
      const x0 = boy.x;
      boy.x = X.sx(x);
      await $(C.move(boy.el, [C.at(boy, x0, boy.y), C.at(boy, boy.x, boy.y)], ms));
    };
    // under it goes the boy, while it is full of air
    boy.el.parentNode.insertBefore(boy.el, X.tableEl);
    X.pose(boy, "crouch");
    await crawl(L.T0 + 18, 1500);
    X.pose(boy, "crouch");
    await X.wait(0.6);
    X.pose(mum, "cloth");
    X.pose(girl, "cloth");
    for (const [t, b, ms] of [[-10, 40, 350], [30, 66, 350], [52, 80, 300]]) { cloth.innerHTML = shape(t, b); await $(C.wait(ms)); }
    // it sinks over him: from here nothing of him is seen but the hump that moves
    await $(C.move(boy.el, [{ opacity: 1 }, { opacity: 0 }], 200));
    boy.el.style.opacity = "0";
    X.set({ cloth: "laid", bump: L.T0 + 18 });
    cloth.remove();
    X.pose(mum, "stand");
    X.pose(girl, "stand");
    // the mother goes round behind the table, the girl clear of its end
    mum.el.parentNode.insertBefore(mum.el, X.tableEl);
    const clear = Promise.all([$(X.walk(mum, L.T0 + 7)), $(X.walk(girl, L.T1 + 16))]);
    for (let x = L.T0 + 18, k = 0; x <= L.T1 - 7; x += 2, k++) { X.set({ bump: x + (k % 2) }); await X.wait(0.13); }
    await clear;
    X.pose(mum, "stand", 1);
    // out at the other side, with leaves in his hair
    boy.x = X.sx(L.T1 + 5);
    C.place(boy, boy.x, boy.y, 1);
    X.pose(boy, "crouch");
    const leaves = X.run.wear(boy.el, S.leaves, 14, boy.h - 32, "leaves");
    boy.el.style.opacity = "1";
    await $(C.move(boy.el, [{ opacity: 0 }, { opacity: 1 }], 250));
    X.set({ bump: null });
    await X.wait(1);
    // the girl goes behind the table before he stands up
    girl.el.parentNode.insertBefore(girl.el, X.tableEl);
    const at = [0, 1, 2, 3].map((i) => L.T0 + 18 + i * Math.round((L.tw - 32) / 3)), cups = [];
    // she takes a tumbler into her hand (the sheet with it fades over), or has set it down
    const glass = (on, to = girl.d) => { girl.look = on ? "girlGlass" : null; C.swap(girl, sheet(girl.look || girl.id, girl.v, to)); };
    glass(true, -1);
    const away = X.walk(girl, at[0] + 8);
    X.pose(boy, "stand");
    leaves.style.top = `${boy.h - 48}px`;
    boy.el.parentNode.appendChild(boy.el);
    await $(X.walk(boy, L.T1 + 12));
    X.pose(boy, "stand", -1);
    await $(away);
    // she sets down the tumblers in a row
    for (let i = 0; i < 4; i++) {
      if (i) glass(true, 1);
      await $(X.walk(girl, at[i] + 8));
      X.pose(girl, "cup", -1);
      await X.wait(0.7);
      cups.push(at[i]);
      X.set({ cups: [...cups] });
      glass(false, -1);
      X.pose(girl, "stand", -1);
      await X.wait(0.3);
    }
    await $(X.walk(girl, L.T0 + 24));
    X.pose(girl, "stand", 1);
    await $(X.walk(boy, at[3] + 9));
    X.pose(boy, "reach", -1);
    await X.wait(0.8);
    cups[3] -= 2;
    X.set({ cups: [...cups] });
    await X.wait(0.8);
    X.pose(boy, "stand", -1);
    await X.wait(1.5);
  },
  async stones(X) {
    const { P, d, C } = X, L = d.data.L, s = L.stones, stop = s - 11;
    const t = X.group("trio", 24, 1, { ms: 700 });
    await X.wait(0.8);
    C.pose(t, -1, 1);
    await $(X.walk(t, stop));
    C.pose(t, 1, 1);
    await X.wait(1.2);
    const girl = X.add("girl", stop - 14, 1, { fade: false }), gran = X.add("gran", stop, 1, { fade: false }), boy = X.add("boy", stop + 14, 1, { fade: false });
    t.el.remove();
    X.all.splice(X.all.indexOf(t), 1);
    await X.wait(0.4);
    await $(X.walk(boy, s + 10)); // round to the other side of the stone
    X.pose(boy, "stand", -1);
    await $(X.walk(girl, stop - 19)); // a step aside, clear of the fan
    X.pose(girl, "stand", 1);
    X.pose(gran, "flat");
    await X.wait(1.2);
    X.pose(boy, "look");
    X.pose(girl, "look");
    for (let i = 0; i < 6; i++) { X.pose(gran, i % 2 ? "flat" : "talk"); await X.wait(0.5); }
    X.pose(gran, "flat");
    await X.wait(0.6);
    await $(X.walk(girl, stop - 24));
    X.pose(girl, "ask", 1);
    await X.wait(1.6);
    X.pose(girl, "slouch");
    X.pose(gran, "height");
    await X.wait(2.6);
    X.pose(girl, "proud");
    await X.wait(1.8);
    X.pose(gran, "stand");
    X.pose(girl, "stand");
    X.pose(boy, "stand");
    await X.wait(3);
    X.pose(boy, "stand", 1);
    await Promise.all([$(X.walk(boy, stop + 14)), $(X.walk(girl, stop - 14))]);
    X.pose(boy, "stand", -1);
    X.pose(gran, "stand", -1);
    X.pose(girl, "stand", -1);
    // hand in hand again, everybody turned about where they stand
    const back = X.group("trioBack", stop, -1, { fade: false });
    for (const a of [girl, gran, boy]) X.gone(a, 350);
    await X.wait(0.5);
    C.pose(back, -1, -1);
    await $(X.walk(back, 24));
    await $(X.gone(back, 700));
    await X.wait(0.6);
  },
  async table(X) {
    const { P, d, C, D, S, run } = X, L = d.data.L, first = !D.st.pot;
    const who = BEHIND.map((id, i) => X.add(id, behindX(L, i), i > 2 ? -1 : 1, { v: P.rain ? "" : undefined, name: id, up: UP[id] }));
    for (const a of who) a.el.parentNode.insertBefore(a.el, X.tableEl);
    const [girl, mum, boy, gran, gp] = who;
    const dad = X.add("dad", 16, 1);
    let nb = first ? null : X.add("nb", L.T1 + 10, -1);
    smoke(X);
    if (P.storm) { flap(X); }
    await X.wait(1.2);
    // beat 1: the father brings the platter from the grill, the mother pours red tea
    if (first) {
      X.pose(dad, "load");
      X.set({ spare: false });
      await X.wait(0.5);
      await $(X.bring(dad, L.T0 - 6, "load"));
      X.pose(dad, "set", 1);
      await X.wait(0.7);
      X.set({ dishes: { ...d.data.dishes, platter: false } });
      X.pose(dad, "stand");
    } else await X.wait(1.2);
    const jugless = { ...d.data.dishes };
    delete jugless.jug;
    const full = d.data.dishes;
    // she takes the first tumbler up and fills it above the dishes
    const standing = d.data.cups;
    X.set({ dishes: jugless, cups: standing.slice(1) });
    X.pose(mum, "pour", -1);
    await X.wait(1.8);
    X.pose(mum, "stand", 1);
    X.set({ dishes: full, cups: standing });
    if (P.hot) { X.pose(dad, "wipe"); await X.wait(1.2); X.pose(dad, "stand"); }
    await X.wait(0.6);
    // beat 2
    if (first) {
      nb = X.add("nb", L.W - 7, -1, { pose: "load", speed: 22 });
      await X.wait(0.7);
      await $(X.bring(nb, L.T1 + 11, "load"));
      X.pose(nb, "load");
      await X.wait(0.8);
      const moves = [["platter"], ["salad", "corn"], ["jug", "flower", "berries"], ["cake"], ["pie"]];
      const dishes = { ...d.data.dishes };
      for (let i = 0; i < 5; i++) {
        X.pose(who[i], "push", -1);
        await X.wait(0.45);
        for (const n of moves[i]) dishes[n] = true;
        X.set({ dishes: { ...dishes } });
        await X.wait(0.4);
        X.pose(who[i], "stand", i > 2 ? -1 : 1);
      }
      await X.wait(0.3);
      X.pose(nb, "set", -1);
      await X.wait(0.8);
      diaryMark(D, "pot");
      X.set({ dishes: { ...dishes, pot: true } });
      X.pose(nb, "stand");
    } else {
      // a second helping for the grandfather, and he does not say no
      const plate = { x: behindX(L, 4) - 1, f: 0 };
      X.set({ plate, cups: cupsAt(L).slice(0, 4) });
      X.pose(nb, "spoon", -1);
      await X.wait(1.6);
      X.pose(nb, "serve", -1);
      await X.wait(1);
      X.set({ plate: { ...plate, f: 1 } });
      X.pose(nb, "stand");
      X.pose(gp, "nod");
      await X.wait(0.6);
      X.pose(gp, "stand");
      await X.wait(0.5);
      X.pose(gp, "nod");
      await X.wait(0.6);
      X.pose(gp, "stand");
    }
    await X.wait(1);
    // beat 3: the raised tumblers
    const raise = P.roof ? "toastLow" : "toast";
    X.pose(gp, raise, -1);
    await X.wait(0.9);
    const all = [...who, dad, nb];
    all.forEach((a) => X.pose(a, raise));
    X.set({ cups: [] });
    await X.wait(3.2);
    all.forEach((a) => X.pose(a, "drink"));
    await X.wait(1.6);
    all.forEach((a) => X.pose(a, "stand"));
    X.set({ cups: cupsAt(L) });
    await X.wait(0.8);
    // beat 4: a strawberry in each cheek, and one for the grandmother
    X.pose(boy, "cheeks", 1);
    X.pose(gran, "stand", -1);
    await X.wait(1.6);
    X.pose(gran, "palm", -1);
    await X.wait(1);
    await $(X.walk(boy, behindX(L, 3) - 18));
    // out of the bowl, up above the dishes, into her hand, where it stays
    X.pose(boy, "dip", 1);
    await X.wait(0.8);
    X.pose(boy, "take", 1);
    await X.wait(1);
    X.pose(boy, "give", 1);
    await X.wait(1);
    X.pose(gran, "berry", -1);
    X.pose(boy, "cheeks", 1);
    await X.wait(2.5);
  },
  async game(X) {
    const { P, d, C, S, run } = X, L = d.data.L;
    for (const [id, i] of [["mum", 1], ["gran", 3]]) { const a = X.add(id, behindX(L, i), 1); a.el.parentNode.insertBefore(a.el, X.tableEl); X.fans = [...(X.fans || []), a]; }
    // too little room beside the table: the next card in sight, if there is one
    let W = L.W, gx = d.data.chairs[0];
    if (X.field) {
      const c = X.field;
      W = Math.floor(c.width / 2);
      gx = Math.max(W - 70, 6);
      X.sx = (x) => c.l + x * 2;
      X.y = c.top - (c.cap ? 2 : 0);
      const seat = C.actor(S.chair, "seat");
      C.place(seat, X.sx(gx), X.y, 1);
      C.move(seat.el, [{ opacity: 0 }, { opacity: 1 }], 600);
    }
    const bx = W - 16, fx = Math.min(W - 40, Math.max(W - 46, gx + 20));
    // one ball only: it is gone the moment it arrives, before a hand holds it
    const throwBall = async (from, to, lift, ms) => { const el = await $(C.toss(S.ball, 0, from, to, lift, ms, { keep: true })); el.sfOut = true; el.remove(); };
    const gp = X.add("grandpa", gx, 1, { pose: "sleep" });
    const dad = X.add("dad", fx, 1, { pose: "throw" });
    const boy = X.add("boy", bx, -1, { pose: "ready" });
    const girl = X.add("girl", W - 4, -1);
    const ground = X.y - 2;
    await X.wait(2);
    // beat 1: a soft throw, a miss, and once round himself
    const hand = { x: X.sx(fx + 10), y: X.y - 22 };
    X.pose(dad, "thrown");
    await throwBall(hand, { x: X.sx(bx - 6), y: X.y - 22 }, 30, 900);
    X.pose(boy, "swing", -1);
    const roll = C.toss(S.ball, 0, { x: X.sx(bx - 6), y: X.y - 22 }, { x: X.sx(W - 7), y: ground }, 4, 600, { keep: true });
    await X.wait(0.3);
    for (const [pose, dir, t] of [["turned", -1, 0.3], ["away", 1, 0.3], ["turned", 1, 0.3], ["swing", -1, 0.3], ["away", -1, 0.3]]) { X.pose(boy, pose, dir); await X.wait(t); }
    const lying = await $(roll);
    X.air.push(lying);
    X.pose(boy, "ready", -1);
    await X.wait(0.8);
    // the girl picks it up and throws it back, then comes to help
    await $(X.walk(girl, W - 8));
    X.pose(girl, "pick", 1);
    await X.wait(0.6);
    lying.sfOut = true;
    lying.remove();
    X.pose(girl, "ball", -1);
    await X.wait(0.8);
    X.pose(girl, "stand", -1);
    X.pose(dad, "thrown");
    await throwBall({ x: X.sx(W - 12), y: X.y - 20 }, { x: X.sx(fx + 9), y: X.y - 26 }, 40, 900);
    X.pose(dad, "throw");
    // beat 2: two pairs of hands on one bat
    X.pose(boy, "ready", -1);
    await $(X.walk(girl, bx + 8));
    const two = X.group("batters", bx + 3, -1, { fade: false });
    for (const a of [girl, boy]) { a.el.remove(); X.all.splice(X.all.indexOf(a), 1); }
    await X.wait(2.6);
    X.pose(dad, "thrown");
    await throwBall(hand, { x: X.sx(bx - 9), y: X.y - 28 }, 24, 900);
    C.pose(two, 1, -1);
    const lift = P.wind ? 96 : 72;
    const bow = throwBall({ x: X.sx(bx - 12), y: X.y - 28 }, { x: X.sx(gx + 8), y: X.y - 52 }, lift, P.wind ? 2600 : 2200);
    X.pose(dad, "stand", -1);
    await X.wait(P.wind ? 1.6 : 1.3);
    // beat 3: caught without opening his eyes
    X.pose(gp, "reach"); // the hand goes up empty
    await bow;
    X.pose(gp, "catch");
    await X.wait(0.6);
    X.pose(dad, "cheer");
    for (const a of X.fans) X.pose(a, "cheer");
    const g2 = X.add("girl", bx + 8, -1, { fade: false, pose: "cheer" }), b2 = X.add("boy", bx - 3, -1, { fade: false, pose: "cheer" });
    two.el.remove();
    X.all.splice(X.all.indexOf(two), 1);
    await X.wait(3.5);
  },
  async reading(X) {
    const { P, d, C, D } = X, L = d.data.L, W = L.W, r = P.storm ? W - 52 : W - 42;
    const under = (a) => { a.el.parentNode.insertBefore(a.el, X.tableEl); return a; };
    if (P.storm) {
      // two hold the roof's corners, at the tree and at the post
      flap(X);
      X.add("dad", L.T0 - 6, 1, { pose: "corner", name: "holder" });
      X.add("mum", W - 11, 1, { pose: "corner", name: "holder" });
      under(X.add("grandpa", behindX(L, 1), 1));
    } else {
      under(X.add("dad", behindX(L, 0), 1));
      under(X.add("mum", behindX(L, 1), 1));
      under(X.add("grandpa", behindX(L, 3), 1));
    }
    const gran = X.add("gran", r, -1, { pose: "sheet", name: "gran" });
    const girl = X.add("girl", r - 18, 1);
    X.group("leaning", r + 24, -1);
    await X.wait(1.2);
    for (let i = 0; i < 16; i++) { X.pose(gran, i % 3 === 2 ? "sheet" : "read"); await X.wait(0.55); }
    X.pose(gran, "sheet");
    await X.wait(0.8);
    X.pose(gran, "give", -1);
    await X.wait(0.2);
    X.pose(girl, "take");
    await X.wait(2);
    X.pose(gran, "quiet", -1); // no fan: her hands have just let the sheet go
    X.pose(girl, "readOn2");
    await X.wait(0.6);
    for (let i = 0; i < 12; i++) {
      X.pose(girl, i % 4 < 2 ? "readOn" : "readOn2");
      X.pose(gran, i % 2 ? "quiet" : "lips");
      await X.wait(0.6);
    }
  },
  async dance(X) {
    const { P, d, C, S, run } = X, L = d.data.L, W = L.W, at = W - 20;
    const bed = C.actor(S.sleeper, "sleeper");
    C.place(bed, X.sx(W - 114), X.y, 1);
    C.move(bed.el, [{ opacity: 0 }, { opacity: 1 }], 600);
    const gp = X.add("grandpa", at - 10, 1, { v: P.v || "Shirt" }), gran = X.add("gran", at + 10, -1, { v: P.v });
    const mw = X.group("women", W - 52, 1), fg = X.group("onFeet", W - 84, 1);
    let k = 0;
    const music = () => {
      if (C.halted || C.done || run.dead) return;
      rise(run, run.stage, S.note, X.sx(W - 4) - (k % 3) * 9, X.y - 50 - (k % 2) * 12, { dx: -14, up: 34, ms: 2200 });
      k++;
      run.later(700, music);
    };
    music();
    await X.wait(1.5);
    X.pose(gp, "offer");
    await X.wait(1.4);
    X.pose(gran, "offer");
    await $(X.walk(gran, at + 3));
    X.pose(gran, "offer", -1);
    await X.wait(1);
    const two = X.group("couple", at - 4, 1, { fade: false });
    X.gone(gp, 250);
    X.gone(gran, 250);
    for (let i = 0; i < 17; i++) {
      C.pose(two, (i >> 1) % 2, 1);
      C.pose(mw, i % 2, 1);
      C.pose(fg, (i + 1) % 2, !P.wind && (i >> 2) % 2 ? -1 : 1);
      const sway = Math.round(Math.sin(i / 2) * 5);
      for (const a of [two, mw, fg]) { const x0 = a.x; a.x = a.home != null ? a.home + sway : (a.home = a.x) + sway; C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 850); }
      await X.wait(0.9);
    }
  },
  // a card of 200 to 260 px: a short table with the cake and the jug, two people
  async short(X) {
    const { d, C } = X, L = d.data.L;
    const mum = X.add("mum", L.T0 + Math.round(L.tw * 0.18), 1), boy = X.add("boy", L.T0 + Math.round(L.tw * 0.86), -1, { up: UP.boy });
    for (const a of [mum, boy]) a.el.parentNode.insertBefore(a.el, X.tableEl);
    const cups = [L.T0 + Math.round(L.tw * 0.18) - 9, L.T0 + Math.round(L.tw * 0.86) - 7];
    X.set({ cups });
    await X.wait(1.5);
    const full = d.data.dishes;
    X.set({ dishes: { cake: false }, cups: cups.slice(1) });
    X.pose(mum, "pour", -1);
    await X.wait(2);
    X.pose(mum, "stand", 1);
    X.set({ dishes: full, cups });
    await X.wait(0.6);
    X.set({ cups: [] }); // they are in their hands
    X.pose(mum, "toast");
    X.pose(boy, "toast");
    await X.wait(2.5);
    X.pose(mum, "drink");
    X.pose(boy, "drink");
    await X.wait(1.5);
    X.pose(mum, "stand");
    X.set({ cups });
    X.pose(boy, "cheeks");
    await X.wait(5);
  },
};
// no card for it: the mother with the cake and the boy with the bowl of strawberries along the bottom of the screen
async function bottom(run, P) {
  const S = sprites();
  await castPass(run, { legs: null, speed: 40 }, async (C) => {
    const mum = C.actor(S[`mum${P.v === "Wind" ? "Wind" : P.v}`], "mum", { cycle: 640 }), boy = C.actor(S[`boy${P.v}`], "boy", { cycle: 560 });
    const w = innerWidth, y = innerHeight - 4;
    const go = (a, id, load, x) => {
      C.place(a, x, y, 1);
      C.cycle(a, F(id, `${load}0`), 2, 560, 1);
      return C.move(a.el, [C.at(a, x, y), C.at(a, x + w + 90, y)], Math.min(30000, ((w + 90) / 42) * 1000));
    };
    await Promise.all([go(mum, "mum", "cake", -30), go(boy, "boy", "bowl", -76)]);
  });
}

async function juneteenth(run, ctx) {
  const D = diaryOf(run, "jt", { n: 0 }), P = planOf(ctx, D.n);
  if (!(await run.settle(1500))) return;
  const S = sprites(), st = run.jt || (run.jt = {});
  const d = stageFor(run, st);
  const card = d && DECOR.forPass(run.owner).find((c) => c.el === d.data.el);
  if (!card) return bottom(run, P);
  const L = (st.L = st.L || d.data.L), scene = L.small ? "short" : P.scene;
  if (!L.small && (scene === "table" || scene === "game")) D.n++;
  const state = L.small ? { ...dressStage(P, D, L, "reading"), chairs: [], grill: 0, few: false, cups: [L.T0 + 14, L.T0 + L.tw - 14], dishes: { jug: false, cake: false } } : dressStage(P, D, L, scene);
  // for the game: the next card in sight, or else the table drawn shorter
  let field = null, Ls = L;
  if (scene === "game" && gameOn(L).short) {
    field = DECOR.forPass(run.owner).find((c) => c.el !== card.el && c.el !== ownCard(run) && c.width >= 200 && c.room >= 72) || null;
    if (!field) { const g = gameOn(L); Ls = { ...L, tw: g.tw, T1: L.T0 + g.tw }; }
  }
  Object.assign(d.data, state, { L: Ls }, field ? { chairs: [], cups: cupsAt(L), dishes: { ...fullTable(P, !!D.st.pot), ...(D.st.pot ? { pot: true } : {}) } } : {});
  DECOR.redraw(d);
  await castPass(run, { legs: [card, ...(field ? [field] : [])].map((c) => ({ c, x0: c.l, x1: c.r, y: c.top })) }, async (C) => {
    const X = { run, ctx, P, S, C, D, d, card, field, all: [], air: [] };
    actorsOf(X);
    layer(X);
    X.tableEl = C.actors.find((a) => a.el.dataset.sfActor === "jt-table").el;
    weather(X);
    try {
      await SCENE[scene](X);
      // the people go, the table stays
      await Promise.all(C.actors.filter((a) => a.el.isConnected && a.el.dataset.sfActor !== "jt-table").map((a) => C.move(a.el, [{ opacity: getComputedStyle(a.el).opacity }, { opacity: 0 }], 600)));
    } finally {
      for (const el of X.air) el.remove();
    }
    return true;
  });
}

defineSeason({
  id: "juneteenth-us",
  name: "Juneteenth",
  since: "0.3.4",
  version: 2,
  aka: ["Juneteenth National Independence Day", "Jubilee Day", "Emancipation Day"],
  cultures: ["usa"],
  date: DATE.fixed(6, 19),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: juneteenth,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the grandmother", select: '[data-sf-actor="gran"]' },
    decor: { name: "the table under the tree", id: "jt-stage", min: 1 },
  },
  internals: { planOf, sceneOf, SCENES, stageOn, gameOn, dishX, DISHES, WHO, POSES, NAMES, ART, JT_PAL, person, sprites },
});
} // end of the show's own code
}
