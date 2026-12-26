// Skyfolk 0.3.4, show file "materice-rs": built from src/seasons/materice-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "materice-rs";
export const helpers = ["props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankFirst, bob, cardLeg, cast, castPass, defineSeason, evening, fadeFrame, fadeIn, firstBox, frameHtml, grid, hl, inkCost, lazyArt, mirror, nod, onActor, onCardEl, out, pen, propLive, puff, px, setDecor, sharedArt, smallHours, snowTop, stamp, steadyGlowHtml, sweat, tint, upperCards, wearFrame } = K;
{ // the show's own code
// materice-rs: Materice, the three Sundays of the tied feet (Serbia, the third, second and first Sunday before 7 January): Detinjci, the parents tie the children's feet, who buy themselves free with a saved treat; Materice, the children tie their mother's feet and a neighbour's, who pay with cakes, sweets and an apple, and a meatless lunch follows; Oci, the children and their mother tie the father's feet, who scolds for show and pays with presents
//
// A game in an ordinary home. Only what the sources record (their ids in the
// show's research notes): on Materice the children get up early and tie their
// mother's feet with a cord or a scarf they have ready (a1); she pretends not
// to know why, they wish her a happy feast and she buys her freedom with
// cakes, sweets and an apple she had ready (a2); aunts, grandmothers and
// neighbours are tied the same way (a3); the family sits down to a festive
// lunch without meat (a4); on Detinjci the parents tie the children, who pay
// with a treat they saved (a5); on Oci the children, helped by their mother,
// tie the father, who gives presents (a6); one source: he is caught asleep,
// scolds for show and pays (a7). The show's own: the chairs, the table and
// lamp, the plain winter house clothes, the look of the scarf, the door, the
// scarf thrown back to the table, the things set out before dawn, the tiptoe
// at dawn, the lunch being carried in and the rest.
// The game must read as a game: feet only, a loose bow with big loops, the
// sweets or presents in the tied one's lap or hand in every tied frame, and
// laughter as soon as the mother's surprise or the father's scolding is over
// (every other tied frame laughs), everyone untied before the scene ends,
// never anyone alone and tied. No church, no drink, no meat.
//
// The story, by ctx.which (3 Detinjci, 2 Materice, 1 Oci) and phase (plan()
// decides; the unit tests pin it down):
//   small hours: ready (the gifts, then the scarf, are laid on the table).
//   dawn: creep (those who tie tiptoe with the scarf up behind the others).
//   morning: children / mother / father (the game).
//   afternoon: lunch on Materice, else rest.
//   dusk and evening: rest (the scarf and the gifts on the table).
// Weather: indoors, so nothing for the weather is worn: sweat in the heat,
// the table lamp in the small hours, at dusk and in the evening. Only the
// neighbour comes from outside: an umbrella in rain or storm, put away at the
// door, else snow on her head and shoulders in snow or frost.

// ---- art
const MT_PAL = {
  ...PAL, c: "#17aaa4", C: "#0c6f70", h: "#b9f1ea", m: "#c47d3a", z: "#f4dca4", p: "#ff7eb6", q: "#7a1f22",
  t: "#efe6d2", T: "#cfc3a8", i: "#7d828c", I: "#4a4d55", x: "#f7d774",
  // what tint gives each person
  A: "#8d4a7d", B: "#b0563f", D: "#59688f", E: "#7486b5", G: "#8a7650", N: "#a99362", O: "#d98a52", Q: "#a65873", R: "#c97a93", S: "#7f8a96", U: "#a3adb8", W: "#c86f7e",
}; // c C h the scarf, m z cake, p wrapper, q an open mouth, t T cloth and socks, i I pot, x lamp shade

const HEAD = {
  n: ["..HHHH..", ".HHHHHH.", ".HHssss.", ".Hsksks.", ".Hsssss.", "..ssqs..", "...ss..."],
  l: ["..HHHH..", ".HHHHHH.", ".HHksks.", ".Hsssss.", ".Hsqnqs.", "..ssqs..", "...ss..."], // laughing, the head back
  o: ["..HHHH..", ".HHHHHH.", ".HHsksk.", ".Hsksks.", ".Hsssss.", "..sqqs..", "...ss..."], // surprised
  a: ["..HHHH..", ".HHHHHH.", ".HHssss.", ".Hsssss.", ".Hkkskk.", "..ssqs..", "...ss..."], // asleep
  s: ["..HHHH..", ".HHHHHH.", ".HkssKs.", ".Hsksks.", ".Hsssss.", "..sqqs..", "...ss..."], // scolding for show
};
const putOn = (g, rows, x, y, map = {}) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, map[ch] || ch); }));
const rect = (g, x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
const head = (g, x, y, face, style, back) => {
  putOn(g, back ? mirror(HEAD[face]) : HEAD[face], x, y, { K: "k" });
  if (style === "bun") { hl(g, x, x + 1, y + 1, "H"); hl(g, x, x + 1, y + 2, "H"); }
  if (style === "scarf") { hl(g, x + 1, x + 6, y, "H"); hl(g, x, x + 7, y + 1, "H"); px(g, x + 1, y + 4, "H"); hl(g, x + 1, x + 2, y + 5, "H"); }
};

// What a grown-up holds: the mother's plate (cakes, wrapped sweets, an
// apple), the neighbour's cakes, the father's parcel.
const GIFTS = {
  plate: ["..e......", ".rr.zz.p.", "rrrrmmmyv", "nnnnnnnnn", ".nnnnnnn."],
  cakes: ["..zz.zz..", ".zzmmzzm.", "mmmmmmmmm", "nnnnnnnnn", ".nnnnnnn."],
  parcel: ["..y.y..", "...y...", "vvvyvvv", "yyyyyyy", "vvvyvvv", "vvvyvvv"],
};
const TREAT = ["p.y.v.", "ppyyvv", ".nnnn."]; // a child's saved sweets
// The scarf, one soft striped thing wherever it is: a bow of two big loops
// (the light inside of each loop shows) over ankles or lying on the table,
// and hanging in two lengths from a hand.
const BOW = ["cc.....cc", "chcc.cchc", "chhcCchhc", "chcCCCchc", "cc.C.C.cc"];
const LYING = ["cc.....cc", "chcc.cchc", "chhcCchhc", "chcCCCchc", "cchC.Chcc"];
const DRAPED = [".ccccc.", "ccccccc", "hhh.ccc", "ccc.hhh", "ccc.ccc", "hhh.ccc", "ccc.hhh", "....ccc"];
// Round two ankles: a striped band over columns x0..x1, rows y0..y1, and the bow above it.
function tied(g, x0, x1, y0, y1) {
  for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, (y - y0) % 3 === 2 ? "h" : "c");
  putOn(g, BOW, Math.round((x0 + x1) / 2) - 4, y0 - 5);
}

// A grown-up on a 28 × 23 grid, facing right. Capitals are what tint changes
// per person: H hair or scarf, J jumper, L near leg, M far leg, F slippers (V the far
// one).
// The frames are named in F, below; a tied frame always holds the gift.
const F = {
  walk: 0, jump: 4, slip: 5, stand: 6, reach: 7, kneel: 8, sit: 9, away: 10, surprised: 11, offer: 12, offer2: 13,
  freeLaugh: 14, rest: 15, door: 16, door2: 17, scold: 18, reachLaugh: 19, asleep: 20, free: 21,
};
const TIED = { grownUp: [F.surprised, F.offer, F.offer2, F.door, F.door2, F.scold] };
const SEATED = [F.sit, F.away, F.surprised, F.offer, F.offer2, F.freeLaugh, F.rest, F.scold, F.asleep, F.free];
function adult(f, o) {
  const g = grid(28, 23), style = o.style, gift = o.gift ? GIFTS[o.gift] : null, bound = TIED.grownUp.includes(f);
  if (SEATED.includes(f)) {
    // on a wooden chair, legs stretched out to the right
    const [P, H, V] = pen(g), asleep = f === F.asleep, laugh = [F.offer, F.offer2, F.freeLaugh, F.free].includes(f);
    V(3, 8, 22, "l"); V(4, 8, 22, "a"); H(3, 6, 8, "l"); H(3, 6, 9, "a"); V(13, 19, 22, "a"); H(3, 13, 18, "l");
    head(g, asleep ? 7 : 6, asleep ? 3 : f === F.offer2 ? 1 : 2, asleep ? "a" : laugh ? "l" : f === F.surprised ? "o" : f === F.scold ? "s" : "n", style, f === F.away);
    rect(g, 7, 12, 9, 17, "J"); H(8, 11, 9, "J");
    rect(g, 12, 16, 15, 16, "M"); H(16, 20, 16, "M"); H(17, 20, 17, "M"); P(21, 16, "t"); P(21, 17, "t"); rect(g, 22, 22, 14, 17, "V"); // the far leg, a sock's edge, a slipper toes up
    rect(g, 10, 15, 17, 18, "L"); for (let i = 0; i < 3; i++) H(15 + i, 16 + i, 19 + i, "L");
    H(16, 20, 20, "L"); H(17, 20, 21, "L"); P(21, 20, "t"); P(21, 21, "t"); rect(g, 22, 23, 18, 22, "F"); H(24, 24, 21, "F"); H(24, 24, 22, "F");
    if (bound) tied(g, 18, 19, 16, 21);
    const hold = (x, y) => { if (gift) putOn(g, gift, x, y - gift.length); };
    const arm = (x0, x1, y) => { rect(g, x0, x1, y, y + 1, "J"); rect(g, x1 + 1, x1 + 2, y, y + 1, "s"); };
    if (f === F.offer || f === F.offer2 || f === F.free) { const up = f === F.offer2 ? 1 : 0; hold(14, 9 - up); arm(11, 14, 9 - up); }
    else if (f === F.freeLaugh) { arm(11, 13, 10); V(6, 9, 12, "J"); P(5, 8, "s"); P(6, 8, "s"); }
    else if (f === F.rest) arm(9, 12, 14);
    else {
      arm(bound ? 7 : 9, bound ? 9 : 11, bound ? 13 : 14);
      hold(bound ? 7 : 9, bound ? 14 : 15); // whole, on top of the hand
      if (f === F.surprised) { V(12, 9, 10, "J"); P(13, 8, "s"); P(12, 8, "s"); } // a hand to the cheek
      if (f === F.scold) { V(13, 6, 9, "J"); H(12, 13, 9, "J"); H(13, 14, 5, "s"); V(14, 2, 4, "s"); } // a finger up
    }
    return out(g);
  }
  // standing, walking or kneeling: drawn from column 4, in the middle of the frame
  const X = 2, hd = (x, y, face) => head(g, x + X, y, face, style), R = (x0, x1, y0, y1, ch) => rect(g, x0 + X, x1 + X, y0, y1, ch);
  const arm = (x0, x1, y) => { R(x0, x1, y, y + 1, "J"); R(x1 + 1, x1 + 2, y, y + 1, "s"); };
  if (f === F.kneel) { // the back bent, both hands forward and down
    hd(9, 7, "n");
    R(8, 13, 14, 18, "J");
    R(7, 13, 19, 20, "L"); R(6, 9, 21, 22, "M"); R(12, 15, 21, 22, "L"); R(4, 6, 22, 22, "F"); R(14, 16, 22, 22, "F");
    for (let i = 0; i < 4; i++) R(13 + i * 2, 14 + i * 2, 15 + i, 16 + i, "J");
    R(21, 22, 19, 20, "s");
    return out(g);
  }
  const laugh = bound || f === F.reachLaugh;
  hd(7, f === F.door2 ? 0 : 1, laugh ? "l" : "n");
  R(8, 13, 8, 15, "J");
  if (f === 0 || f === 2) { R(7, 9, 16, 18, "M"); R(12, 14, 16, 18, "L"); R(6, 8, 19, 20, "M"); R(13, 15, 19, 20, "L"); R(5, 8, 21, 21, "F"); R(13, 16, 21, 21, "F"); }
  else if (f === F.jump) { R(7, 9, 16, 18, "M"); R(12, 14, 16, 18, "L"); R(6, 8, 19, 19, "F"); R(13, 15, 19, 19, "F"); }
  else { R(8, 10, 16, 20, "M"); R(11, 13, 16, 20, "L"); R(8, 11, 21, 21, "F"); R(11, 14, 21, 21, "F"); }
  if (bound) { R(8, 13, 19, 20, "c"); putOn(g, BOW.slice(0, 4), 6 + X, 17); }
  if (f === F.reach || f === F.reachLaugh) arm(12, 15, 11);
  else if (bound) { const up = f === F.door2 ? 1 : 0; putOn(g, gift || [], 14 + X, 10 - up - (gift ? gift.length : 0)); arm(12, 15, 10 - up); }
  else if (o.carries && gift && f !== F.jump) { putOn(g, gift, 12 + X, 13 - gift.length); arm(11, 12, 12); }
  else if (f === F.jump || f === F.slip) { R(7, 7, 6, 10, "J"); R(14, 14, 6, 10, "J"); R(7, 7, 5, 5, "s"); R(14, 14, 5, 5, "s"); }
  else { R(10, 10, 9, 13, "J"); R(11, 12, 13, 13, "J"); R(13, 14, 13, 14, "s"); }
  return out(g);
}
const PEOPLE = {
  mother: { style: "bun", gift: "plate", map: { H: "a", J: "A", L: "E", M: "D", F: "W", V: "Q" } },
  father: { gift: "parcel", map: { H: "k", J: "e", L: "N", M: "G", F: "b", V: "a" } },
  neighbour: { style: "scarf", gift: "cakes", carries: true, map: { H: "B", J: "i", L: "N", M: "G", F: "a", V: "a" } },
};
const grownUp = (who) => tint(Array.from({ length: 22 }, (_, f) => adult(f, PEOPLE[who])), PEOPLE[who].map);

// A child on a 27 × 19 grid, facing right, seated upright on a little
// chair; the frames are named in K; a tied frame always holds the treat.
const K = {
  walk: 0, jump: 4, slip: 5, stand: 6, hands: 7, kneel: 8, sit: 9, tied: 10, offer: 11, offer2: 12, cheer: 13,
  rest: 14, hold: 15, asleep: 16, freeOffer: 17, free: 18, holdLaugh: 19,
};
TIED.child = [K.tied, K.offer, K.offer2];
const KID_SEATED = [K.sit, K.rest, K.asleep, K.freeOffer, K.free, ...TIED.child];
const KID_HEAD = {
  n: ["..HHH..", ".HHHHH.", ".HHsss.", ".Hsksk.", ".Hssss.", "..sqs.."],
  l: ["..HHH..", ".HHHHH.", ".HHksk.", ".Hssss.", ".Hsqnq.", "..ssq.."],
  a: ["..HHH..", ".HHHHH.", ".HHsss.", ".Hssss.", ".Hkskk.", "..sss.."],
};
function child(f, o) {
  const bound = TIED.child.includes(f), seated = KID_SEATED.includes(f);
  const headAt = (g, x, y, face) => {
    putOn(g, KID_HEAD[face], x, y);
    if (o.tails) { px(g, x, y + 2, "p"); px(g, x - 1, y + 3, "H"); px(g, x - 1, y + 4, "H"); px(g, x, y + 4, "H"); }
  };
  if (seated) {
    const g = grid(27, 19), [P, H, V] = pen(g), asleep = f === K.asleep, down = asleep || f === K.rest;
    const laugh = bound || f === K.freeOffer || f === K.free, up = f === K.offer2 ? 1 : 0;
    V(0, 7, 18, "l"); V(1, 7, 18, "a"); H(0, 2, 7, "l"); H(1, 9, 14, "l"); V(8, 15, 18, "a"); // the little chair
    headAt(g, asleep ? 3 : 2, (asleep ? 3 : 2) - up, asleep ? "a" : laugh ? "l" : "n");
    rect(g, 3, 7, 8, 13, "J");
    if (down) { // the feet on the floor
      rect(g, 6, 11, 12, 13, "L"); rect(g, 9, 10, 14, 17, "M"); rect(g, 11, 12, 14, 17, "L"); H(9, 11, 18, "F"); H(11, 14, 18, "F");
      if (asleep) { rect(g, 4, 12, 10, 15, "u"); H(4, 12, 11, "g"); H(4, 12, 14, "g"); rect(g, 5, 13, 15, 15, "u"); } // a blanket
      else { rect(g, 5, 8, 10, 11, "J"); H(9, 10, 11, "s"); }
      return out(g);
    }
    rect(g, 6, 11, 12, 12, "M"); H(11, 14, 13, "M"); rect(g, 13, 18, 13, 14, "M"); rect(g, 19, 19, 13, 14, "t"); rect(g, 20, 20, 11, 14, "V");
    rect(g, 6, 11, 13, 14, "L"); H(10, 12, 15, "L"); H(11, 15, 16, "L"); rect(g, 13, 18, 16, 17, "L"); rect(g, 19, 19, 16, 17, "t"); rect(g, 20, 21, 15, 18, "F"); H(22, 22, 17, "F"); H(22, 22, 18, "F");
    if (bound) tied(g, 16, 17, 13, 17);
    if (f === K.free) { V(3, 5, 9, "J"); P(3, 4, "s"); H(7, 9, 9, "J"); V(10, 6, 8, "J"); P(10, 5, "s"); }
    else if (f === K.sit || f === K.tied) { putOn(g, TREAT, 8, 7); H(5, 8, 10, "J"); H(9, 11, 10, "s"); }
    else { putOn(g, TREAT, 10, 5 - up); rect(g, 6, 9, 8 - up, 9 - up, "J"); H(10, 13, 8 - up, "s"); }
    return out(g);
  }
  // standing, walking or kneeling, drawn on 22 columns and put in the middle of the frame
  const g = grid(22, 19), [P, H, V] = pen(g), centred = () => out(g).map((r) => `.....${r}`);
  if (f === K.kneel) {
    headAt(g, 6, 7, "n");
    rect(g, 5, 9, 13, 15, "J"); rect(g, 4, 10, 16, 17, "L"); H(3, 5, 18, "F"); H(9, 11, 18, "F");
    for (let i = 0; i < 3; i++) rect(g, 10 + i * 2, 11 + i * 2, 13 + i, 14 + i, "J");
    rect(g, 16, 17, 16, 17, "s");
    return centred();
  }
  headAt(g, 5, f === K.cheer ? 1 : 2, f === K.cheer || f === K.holdLaugh ? "l" : "n");
  rect(g, 6, 10, 8, 13, "J");
  if (f === 0 || f === 2) { rect(g, 5, 6, 14, 15, "M"); rect(g, 10, 11, 14, 15, "L"); rect(g, 4, 5, 16, 17, "M"); rect(g, 11, 12, 16, 17, "L"); H(3, 6, 18, "F"); H(11, 14, 18, "F"); }
  else if (f === K.jump) { rect(g, 5, 6, 14, 16, "M"); rect(g, 10, 11, 14, 16, "L"); H(4, 6, 17, "F"); H(10, 12, 17, "F"); }
  else { rect(g, 6, 7, 14, 17, "M"); rect(g, 9, 10, 14, 17, "L"); H(6, 8, 18, "F"); H(9, 11, 18, "F"); }
  if (f === K.hands) { rect(g, 10, 14, 10, 11, "J"); rect(g, 15, 16, 10, 11, "s"); }
  else if (f === K.cheer || f === K.jump || f === K.slip) { V(5, 4, 9, "J"); V(12, 4, 8, "J"); H(11, 12, 9, "J"); P(5, 3, "s"); P(12, 3, "s"); }
  else if (f === K.hold || f === K.holdLaugh) { rect(g, 9, 12, 11, 12, "J"); H(13, 15, 11, "s"); H(13, 14, 12, "s"); if (f === K.holdLaugh) { V(5, 5, 9, "J"); P(5, 4, "s"); } }
  else { V(8, 9, 12, "J"); H(9, 10, 12, "J"); H(11, 12, 12, "s"); }
  return centred();
}
const KIDS = {
  girl: { tails: true, map: { H: "a", J: "y", L: "R", M: "Q", F: "O", V: "b" } },
  boy: { map: { H: "k", J: "v", L: "U", M: "S", F: "b", V: "a" } },
};
const kid = (who) => tint(Array.from({ length: 20 }, (_, f) => child(f, KIDS[who])), KIDS[who].map);

// The table, 30 × 19: a cloth with a red hem. What lies on it: the scarf at
// one end (two at once when two children were tied), the gifts in the
// middle, the lamp (or the second scarf) at the other end.
const TABLE_ROWS = (() => {
  const g = grid(30, 19);
  rect(g, 0, 29, 8, 9, "l"); rect(g, 1, 28, 10, 13, "t"); hl(g, 1, 28, 13, "r"); hl(g, 1, 28, 12, "T");
  for (const x of [2, 26]) rect(g, x, x + 1, 14, 18, "a");
  return out(g);
})();
const SWEETS = ["..p.y.v..", ".ppyyvvp.", "nnnnnnnnn", ".nnnnnnn."];
const LAMP = ["..xxxx..", ".xxxxxx.", "xxxxxxxx", "...aa...", "...aa...", ".aaaaaa."];
const ON_TABLE = { 3: SWEETS, 2: GIFTS.plate, 1: GIFTS.parcel }; // each Sunday's gift
const SLOT = { cord: 4, gifts: 15, cord2: 25, lamp: 25, top: 8 }; // the middle of each place on the table, and its top row
const SUNDAYS = [3, 2, 1];
function dressTable(which, o) {
  let g = TABLE_ROWS;
  if (o.cord) g = stamp(g, LYING, 0, SLOT.top - LYING.length);
  if (o.cord > 1) g = stamp(g, LYING, 21, SLOT.top - LYING.length);
  if (o.gifts) { const t = ON_TABLE[which]; g = stamp(g, t, SLOT.gifts - (t[0].length >> 1), SLOT.top - t.length); }
  if (o.lamp) g = stamp(g, LAMP, 21, SLOT.top - LAMP.length);
  return g;
}
const TABLES = SUNDAYS.flatMap((which) => [0, 1, 2].flatMap((cord) => [0, 1, 2, 3].map((k) => dressTable(which, { cord, gifts: k & 1, lamp: k & 2 }))));
const tableFrame = (which, o) => SUNDAYS.indexOf(which) * 12 + (+o.cord || 0) * 4 + (o.gifts ? 1 : 0) + (o.lamp ? 2 : 0);
// The door of the room, 17 × 30: closed, open.
const DOOR_ROWS = [0, 1].map((open) => {
  const g = grid(17, 30), [P] = pen(g);
  rect(g, 0, 16, 0, 29, "a");
  rect(g, 2, 14, 2, 29, open ? "k" : "l");
  if (!open) { for (const y of [5, 17]) { rect(g, 4, 12, y, y + 8, "b"); rect(g, 5, 11, y + 1, y + 7, "l"); } P(12, 15, "y"); P(12, 16, "y"); }
  else rect(g, 2, 5, 2, 29, "b");
  return out(g);
});
// The lunch, 68 × 28: the family behind the table, a round loaf, a pot,
// plain bowls; no meat, no glass (LUNCH_ON lists all that lies on it).
// Frames: 0 the pot not there yet, 1 the pot there; the mother's chair still
// empty in both; 2 and 3 all four seated, laughing in turn.
const LUNCH_ON = [["bowl", 3, 17], ["bowl", 16, 17], ["loaf", 24, 16], ["pot", 34, 14], ["bowl", 46, 17], ["bowl", 59, 17]];
const DISHES = {
  loaf: ["..mmmmm..", ".mzmmzmm.", "mmmmmmmmm"], bowl: ["nnnnnn", ".nnnn."],
  pot: ["....II....", ".iiiiiiii.", "IiiiiiiiiI", ".iiiiiiii.", "..iiiiii.."],
};
function lunchRows(f) {
  const g = grid(68, 28), t = f % 2;
  const bust = (x, y, face, H, J, o = {}) => {
    rect(g, x + 1, x + 6, y + 7, 19, J);
    putOn(g, o.left ? mirror(HEAD[face]) : HEAD[face], x, y, { H });
    if (o.tails) { px(g, x - 1, y + 3, H); px(g, x - 1, y + 4, H); px(g, x, y + 5, H); }
    if (o.bun) { hl(g, x + 6, x + 7, y + 1, H); hl(g, x + 6, x + 7, y + 2, H); }
  };
  bust(2, 4 + t, t ? "l" : "n", "k", "e");
  bust(15, 8 - t, t ? "n" : "l", "a", "y", { tails: true });
  bust(45, 7 + t, t ? "l" : "n", "k", "v", { left: true });
  if (f > 1) bust(58, 5 - t, t ? "n" : "l", "a", "A", { left: true, bun: true });
  else { rect(g, 58, 65, 9, 10, "l"); rect(g, 58, 59, 11, 18, "a"); rect(g, 64, 65, 11, 18, "a"); hl(g, 60, 63, 13, "l"); } // her chair
  rect(g, 0, 67, 19, 20, "l"); rect(g, 1, 66, 21, 24, "t"); hl(g, 1, 66, 23, "T"); hl(g, 1, 66, 24, "r");
  for (const x of [3, 63]) rect(g, x, x + 1, 25, 27, "a");
  for (const [dish, x, y] of LUNCH_ON) if (dish !== "pot" || f) putOn(g, DISHES[dish], x, y);
  return out(g);
}

const MT = (frames, o = {}) => ({ frames, pal: MT_PAL, ...o });
const ART = {
  mother: MT(grownUp("mother")), father: MT(grownUp("father")), neighbour: MT(grownUp("neighbour")),
  girl: MT(kid("girl")), boy: MT(kid("boy")),
  table: MT(TABLES), door: MT(DOOR_ROWS), lunch: MT([0, 1, 2, 3].map(lunchRows)),
  scarf: MT([DRAPED]), sweets: MT([TREAT]), cake: MT([[".zzz.", "zmmzz", "mmmmm", ".nnn."]]), plate: MT([GIFTS.plate]), parcel: MT([GIFTS.parcel]), pot: MT([DISHES.pot]),
};
// Snow on the neighbour: the top of her headscarf and both shoulders.
ART.neighbourSnow = MT(snowTop(ART.neighbour.frames, { rel: true, thick: 2 }).map((s, f) => {
  const g = s.map((r) => [...r]), body = ART.neighbour.frames[f];
  for (const [x, y] of [[10, 8], [11, 8], [12, 8], [10, 9], [11, 9], [10, 10], [14, 8], [15, 8], [15, 9]]) if (!SEATED.includes(f) && f !== F.kneel && body[y][x] === "i") g[y + 1][x + 1] = "n";
  return out(g);
}), { ring: false });
const sprites = lazyArt(ART);
const UMBRELLA_AT = [16, -12];
// Where a thing in the hand sits, by the pose: the middle and the foot of the
// picture, in art pixels of the figure's frame (all before its middle column,
// so a gift is never carried behind the back).
const HAND = {
  reach: [19, 10], stand: [18, 20], kneel: [22, 21], // a grown-up: on the open hand; the scarf hanging; at the feet
  hold: [19, 10], small: [18, 18], tie: [21, 17], // a child: the same three
};

// Where sweat starts, by the pose: px from the frame's middle towards the way
// the figure faces, and from its top (just before the face). A seated head is
// at the back of its frame, a kneeling one low and forward.
const BROW = {
  grownUp: { stand: [10, 10], sit: [4, 12], kneel: [14, 24] },
  child: { stand: [10, 8], sit: [-6, 8], kneel: [12, 20] },
};
const browOf = (who, f) => (PEOPLE[who]
  ? BROW.grownUp[SEATED.includes(f) ? "sit" : f === F.kneel ? "kneel" : "stand"]
  : BROW.child[KID_SEATED.includes(f) ? "sit" : f === K.kneel ? "kneel" : "stand"]);

// ---- the plan (pure; the unit tests pin it down)
// → { scene, which, lamp (the table lamp lit), asleep (the children asleep at
// rest), snow, umbrella (the neighbour from outside; rain wins over frost) }.
const SCENES = ["ready", "creep", "children", "mother", "father", "lunch", "rest"];
const GAME = { 3: "children", 2: "mother", 1: "father" };
function plan(ctx) {
  const which = SUNDAYS.includes(ctx.which) ? ctx.which : 2;
  const umbrella = ctx.family === "rain" || ctx.family === "storm", snow = !umbrella && (ctx.family === "snow" || ctx.band === "freezing");
  const P = { which, lamp: ctx.phase === "dusk" || ctx.phase === "night", asleep: ctx.phase === "night", snow, umbrella };
  if (smallHours(ctx)) return { ...P, scene: "ready", asleep: false };
  if (ctx.phase === "dawn") return { ...P, scene: "creep" };
  if (ctx.phase === "morning") return { ...P, scene: GAME[which] };
  return { ...P, scene: ctx.phase === "afternoon" && which === 2 ? "lunch" : "rest" };
}
// Where everything stands, px from the room's left end (centres), by scene;
// the whole room is turned round when its other end is the emptier place.
const ROOM = {
  children: { w: 264, table: 230, girl: 30, mom: 70, boy: 126, dad: 166 },
  mother: { w: 266, table: 34, mother: 96, boy: 138, girl: 172, door: 244, neighbour: 224 },
  father: { w: 244, table: 34, father: 96, girl: 138, mom: 174, boy: 208 },
  creep: { w: 244, table: 34, seat: 96, first: 146, second: 180, third: 212 },
  creep3: { w: 254, table: 34, seat: 94, seat2: 132, first: 180, second: 212 }, // Detinjci: the parents come up behind the two children
  ready: { w: 176, table: 88, giver: 40, maker: 136 },
  lunch: { w: 204, lunch: 72, mother: 164 },
  rest: { w: 240, table: 34, father: 96, girl: 150, boy: 154, mother: 210 },
};
const roomOf = (p) => ROOM[p.scene === "creep" && p.which === 3 ? "creep3" : p.scene];

// ---- where things are
// The box the furniture stands in, px, its foot SINK px into the card: the
// height of the tallest thing, the door (30 rows and its outline, doubled).
const ROOM_H = 64, SINK = 2;
// What the room covers of the card above when it starts at x, turned round
// (flip) or not: the furniture, and at half its weight each place a figure
// keeps for most of the scene (seated, most of them).
const FURNITURE = { table: [64, 40], door: [38, 64], lunch: [140, 60] }, PLACE = [40, 44];
const pieces = (at) => Object.keys(at).filter((k) => k !== "w").map((k) => { const [w, h] = FURNITURE[k] || PLACE; return { x: at[k] - w / 2, w, h, k: FURNITURE[k] ? 1 : 0.5 }; });
const roomCost = (c, at, x, flip) => pieces(at).reduce((s, q) => s + q.k * inkCost(c, x + (flip ? at.w - q.x - q.w : q.x), q.w, q.h - SINK), 0);
// The best place for the room on card c: { x, flip, cost }.
function roomPlace(c, at) {
  const lo = Math.ceil(c.left + 4), hi = Math.floor(c.left + c.width - 4 - at.w);
  let best = null;
  for (const flip of [false, true]) for (let x = lo; x <= hi; x += Math.max(1, Math.min(4, hi - x || 1))) {
    const cost = roomCost(c, at, x, flip);
    if (!best || cost < best.cost - 0.5) best = { x, flip, cost };
  }
  return best;
}
// The home card: only among those a figure can stand on with the whole room
// (never the stand-in cards of a single row right under the weather strip);
// the one it had, else, in the upper part of the screen, the one where the
// room covers least. None: null.
function homeCard(run, at) {
  const fit = upperCards(DECOR.forPass(run.owner).filter((c) => c.room >= ROOM_H - SINK), at.w + 8, 0.85);
  const cost = new Map(fit.map((c) => [c, roomPlace(c, at).cost]));
  const c = fit.find((k) => k.el === run.mt.home) || blankFirst(fit.sort((a, b) => cost.get(a) - cost.get(b)), { w: at.w, up: ROOM_H - SINK })[0] || null;
  run.mt.home = c && c.el;
  return c;
}
// The furniture as a decoration; data.f: { table, door, lunch: frames, lamp }.
const roomHtml = ({ at, flip, f }) => {
  const S = sprites();
  const piece = (k) => (f[k] == null ? "" : frameHtml(S[k], f[k], (flip ? at.w - at[k] : at[k]) - S[k].w / 2, ROOM_H - S[k].h, { flip, attrs: `data-${k}="${f[k]}"` }));
  return piece("lunch") + piece("table") + piece("door") + (f.lamp ? steadyGlowHtml(70, flip ? at.w - at.table - 20 : at.table + 20, ROOM_H - 26, { opacity: 0.8, attrs: "data-lamp" }) : "");
};
function dropRoom(run) {
  const d = propLive(run.mt.room, true);
  if (d) DECOR.retire(d);
  run.mt.room = null;
}
// The furniture on its home card as the scene opens, cross-faded from how the last one left it.
function roomOn(run, p, card, f) {
  const W = run.mt, at = roomOf(p), key = `${p.scene} ${p.which}`, best = roomPlace(card, at);
  const d = propLive(W.room, true), b = d && firstBox(d);
  if (d && W.key === key && b && b.card.el === card.el && roomCost(card, at, b.x, d.data.flip) <= best.cost + 0.5) { roomTo(run, f); return d; }
  if (d) dropRoom(run);
  W.key = key;
  return (W.room = run.decorate({
    id: "room", zone: "centre-top", at: (best.x + at.w / 2 - card.left) / card.width, w: at.w, h: ROOM_H, inset: 4, sink: SINK, slide: false, // placed by roomPlace
    data: { at, flip: best.flip, f }, pick: onCardEl(card.el),
    draw: (box) => { box.el.innerHTML = roomHtml(box.data); },
    grow: (box) => fadeIn(box, 500),
  }));
}
const sameRoom = (a, b) => ["table", "door", "lunch", "lamp"].every((k) => a[k] === b[k]);
function roomTo(run, f, ms = 350) {
  const d = propLive(run.mt.room, true);
  if (!d || sameRoom(d.data.f, f)) return;
  if (ms) fadeFrame(run, d, f, ms);
  else setDecor(d, "f", f);
}

// ---- the people
const indoors = (run, el, brow) => LOOKS.dress(run, el, LOOKS.of(run.ctx(), { indoor: true }), { brow }); // no glow of their own: the lamp is the light
// One sequence's cast on the home card, or, when there is none, along the
// bottom edge of the screen with its furniture beside it: script(C, T). Every
// place in T is in room px and every facing as in the unturned room (1 right).
async function stage(run, p, f0, script) {
  if (!(await run.settle(1500))) return;
  const at = roomOf(p), card = homeCard(run, at), d = card && roomOn(run, p, card, f0), b = d && firstBox(d);
  if (!b) dropRoom(run); // no card for it: never a second room at the top
  const S = sprites(), leg = b ? cardLeg(card, 1, 4) : null, flip = !!b && d.data.flip;
  const x0 = b ? b.x : Math.round((innerWidth - at.w) / 2), y = leg ? leg.y : innerHeight - 2;
  await castPass(run, { legs: leg ? [leg] : null, speed: 46, stand: null, side: 1 }, async (C) => {
    const X = (k) => { const x = typeof k === "string" ? at[k] : k; return x0 + (flip ? at.w - x : x); }, D = (dir) => (flip ? -dir : dir);
    const fade = (a, from, to, ms) => run.fx(a.el, [{ opacity: from }, { opacity: to }], { duration: ms, fill: to ? "none" : "forwards" });
    let f = f0;
    const fixed = {};
    if (!leg) for (const k of ["lunch", "table", "door"]) if (f0[k] != null) {
      const a = (fixed[k] = C.actor(S[k], "furniture"));
      C.place(a, X(k), y, 1);
      C.pose(a, f0[k], 1);
      if (k === "table" && f0.lamp) a.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(70, a.w / 2 + 20, a.h - 26, { opacity: 0.8, attrs: "data-lamp" }));
      fade(a, 0, 1, 500);
    }
    const T = {
      X,
      // the furniture to other frames, a short cross-fade (soft: false, at once)
      set: (o, soft = true) => {
        f = { ...f, ...o };
        roomTo(run, f, soft ? 350 : 0);
        for (const k of Object.keys(o)) if (fixed[k]) { C.pose(fixed[k], o[k], 1); if (soft) fade(fixed[k], 0.3, 1, 350); }
      },
      put: (who, spot, dir, frame, o = {}) => {
        const brow = [...browOf(who, frame)], a = C.actor(S[who], o.name || who, { dress: (el) => { if (o.dress) o.dress(el); indoors(run, el, brow); } });
        a.who = who;
        a.brow = brow; // the sweat reads it at every drop: pose keeps it at the head
        C.place(a, X(spot), y, D(dir));
        C.pose(a, frame, D(dir));
        fade(a, 0, 1, 450);
        return a;
      },
      pose: (a, frame, dir) => { a.brow.splice(0, 2, ...browOf(a.who, frame)); C.pose(a, frame, dir ? D(dir) : a.d); },
      // walk to spot, then stand in frame facing dir
      go: async (a, spot, frame, dir) => { await $(C.walk(a, leg, X(spot))); T.pose(a, frame, dir); },
      wait: (ms) => $(C.wait(ms)),
      // a thing in a's hand (HAND); → its element
      hold: (a, key, hand) => { const sp = S[key], [hx, hy] = HAND[hand]; return wearFrame(a.el, sp, 2 * hx + 3 - sp.w / 2, 2 * hy + 6 - sp.h, "held"); },
      hand: (a, hand) => onActor(a, [2 * HAND[hand][0] + 3, 2 * HAND[hand][1] + 4]),
      on: (slot) => { const x = at.table + 2 * (SLOT[slot] - 14.5); return { x: X(x), y: y - 2 * (19 - SLOT.top) + 2 }; }, // a place on the table
      toss: (key, from, to, lift = 16, ms = 600) => $(C.toss(S[key], 0, from, to, lift, ms, { attrs: `data-toss="${key}"${leg ? "" : " data-sf-fixed"}` })),
      // laughter: the frames of each change unhurried, the bodies bob
      laugh: async (list, n = 6) => {
        for (let i = 0; i < n; i++) {
          list.forEach(([a, ...fs], j) => { C.pose(a, fs[(i + j) % fs.length], a.d); if ((i + j) % 2 === 0) bob(run, a, [0, -3, 0], 380); });
          await T.wait(400);
        }
      },
      hearts: (a, n = 3) => { for (let i = 0; i < n; i++) puff(run, a.x + (i - 1) * 9, a.y - a.h - 2, { n: 1, spread: 8, colour: "#ff7eb6", ms: 700, dy: -6, fixed: !leg }); },
    };
    await script(C, T);
    C.actors.forEach((a) => fade(a, 1, 0, 450)); // out softly, never a cut
    await C.wait(430);
  });
}

// ---- the scenes
// Detinjci: the children sit with their saved treats in hand; the parents
// tie a bow round their feet; they laugh and hold the treats out; the bows
// come off, the treats are handed over and the scarves fly to the table.
async function children(run, ctx, p) {
  await stage(run, p, { table: tableFrame(3, {}) }, async (C, T) => {
    const at = ROOM.children;
    const girl = T.put("girl", "girl", 1, K.sit), boy = T.put("boy", "boy", 1, K.sit);
    const mom = T.put("mother", at.mom + 16, -1, F.stand), dad = T.put("father", at.dad + 24, -1, F.stand), both = [mom, dad];
    let held = both.map((a) => T.hold(a, "scarf", "stand"));
    const swap = (key, hand) => { held.forEach((h) => h.remove()); held = key ? both.map((a) => T.hold(a, key, hand)) : []; };
    await T.wait(1200);
    await Promise.all([T.go(mom, "mom", F.kneel, -1), T.go(dad, "dad", F.kneel, -1)]);
    swap("scarf", "kneel");
    await T.wait(800);
    swap();
    T.pose(girl, K.tied); T.pose(boy, K.tied);
    await T.wait(700);
    both.forEach((a) => T.pose(a, F.reachLaugh));
    T.hearts(girl); T.hearts(boy);
    await T.laugh([[girl, K.offer, K.offer2], [boy, K.offer, K.offer2], [mom, F.reachLaugh, F.reach], [dad, F.reachLaugh, F.reach]], 8);
    both.forEach((a) => T.pose(a, F.kneel)); // untying
    await T.wait(900);
    T.pose(girl, K.freeOffer); T.pose(boy, K.freeOffer);
    swap("scarf", "kneel");
    await T.wait(600);
    both.forEach((a) => T.pose(a, F.reach));
    swap("scarf", "reach");
    await T.wait(350);
    swap();
    await Promise.all([T.toss("scarf", T.hand(mom, "reach"), T.on("cord"), 22, 850), T.toss("scarf", T.hand(dad, "reach"), T.on("cord2"), 22, 850)]);
    T.set({ table: tableFrame(3, { cord: 2 }) });
    T.pose(girl, K.free); T.pose(boy, K.free);
    await Promise.all([[girl, mom], [boy, dad]].map(([c, a]) => T.toss("sweets", onActor(c, [30, 18]), T.hand(a, "reach"), 8, 450)));
    swap("sweets", "reach");
    T.hearts(mom); T.hearts(dad);
    await T.laugh([[mom, F.reachLaugh], [girl, K.free], [dad, F.reachLaugh], [boy, K.free]], 6);
    T.pose(dad, F.reach, 1); // his sweets to the table
    await T.wait(500);
    held[1].remove();
    T.set({ table: tableFrame(3, { cord: 2, gifts: true }) });
    await T.wait(500);
    T.pose(dad, F.reachLaugh, -1);
    await T.laugh([[girl, K.free], [mom, F.reachLaugh], [boy, K.free]], 5);
  });
}
// Materice: the mother looks away, her plate in her lap; the children creep
// up and tie her feet; she is all surprise, they wish her a happy feast, she
// holds the plate out, a cake is handed over and the bow comes off. Then a
// neighbour at the door is tied, pays and is freed the same way, and the
// scarf flies back to the table.
async function mother(run, ctx, p) {
  await stage(run, p, { table: tableFrame(2, {}), door: 0 }, async (C, T) => {
    const at = ROOM.mother;
    const mom = T.put("mother", "mother", 1, F.away, { name: "mother" });
    const girl = T.put("girl", at.girl + 26, -1, K.stand), boy = T.put("boy", at.boy + 26, -1, K.stand);
    let scarf = T.hold(boy, "scarf", "small");
    const hand = (h) => { scarf.remove(); if (h) scarf = T.hold(boy, "scarf", h); };
    await T.wait(1100);
    girl.speed = boy.speed = 26; // on tiptoe
    await Promise.all([T.go(boy, "boy", K.kneel, -1), T.go(girl, "girl", K.stand, -1)]);
    hand("tie");
    await T.wait(800);
    hand();
    T.pose(mom, F.surprised, 1); // tied: she does not know why
    T.pose(boy, K.stand);
    await T.wait(900);
    T.hearts(boy);
    await T.laugh([[girl, K.cheer, K.stand], [boy, K.cheer, K.stand]], 4); // the happy feast
    T.pose(boy, K.hands); T.pose(girl, K.hands);
    await T.laugh([[mom, F.offer, F.offer2]], 6);
    T.pose(mom, F.offer);
    await T.toss("cake", onActor(mom, [44, 14]), T.hand(girl, "hold"), 22, 650);
    T.hold(girl, "cake", "hold");
    T.hearts(mom);
    await T.laugh([[girl, K.holdLaugh, K.hold], [mom, F.offer2, F.offer]], 3);
    T.pose(boy, K.kneel); // untying
    await T.wait(800);
    T.pose(mom, F.free);
    hand("tie");
    await T.wait(600);
    T.pose(boy, K.stand);
    hand("small");
    // the neighbour comes in from outside
    T.set({ door: 1 });
    const nb = T.put("neighbour", "door", -1, F.stand, { dress: (el) => {
      if (p.snow) run.wear(el, sprites().neighbourSnow, null, null, "snow");
      else if (p.umbrella) run.wear(el, sharedArt().umbrella, UMBRELLA_AT[0], UMBRELLA_AT[1], "umbrella");
    } });
    await T.wait(700);
    nb.el.querySelectorAll('[data-look="umbrella"]').forEach((u) => run.fx(u, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
    boy.speed = 44;
    await Promise.all([T.go(nb, "neighbour", F.stand, -1), T.go(boy, at.neighbour - 38, K.kneel, 1), T.go(girl, at.boy + 4, K.hold, 1)]);
    T.set({ door: 0 });
    hand("tie");
    await T.wait(800);
    hand();
    T.pose(boy, K.cheer);
    await T.laugh([[nb, F.door, F.door2], [boy, K.cheer, K.stand], [girl, K.holdLaugh], [mom, F.free]], 7);
    T.pose(nb, F.door);
    T.pose(boy, K.kneel);
    await T.wait(800);
    T.pose(nb, F.stand);
    hand("tie");
    await T.wait(500);
    T.pose(boy, K.hands, -1);
    hand("hold");
    await T.wait(300);
    hand();
    await T.toss("scarf", T.hand(boy, "hold"), T.on("cord"), 24, 950);
    T.set({ table: tableFrame(2, { cord: 1 }) });
    T.pose(boy, K.hold, 1);
    await T.toss("cake", onActor(nb, [40, 16]), T.hand(boy, "hold"), 10, 450);
    T.hold(boy, "cake", "hold");
    T.hearts(nb);
    await T.laugh([[boy, K.holdLaugh, K.hold], [girl, K.holdLaugh, K.hold], [mom, F.free]], 5);
  });
}
// Oci: the father dozes with a parcel in his lap; the mother hands the girl
// the scarf and kneels to help her tie his feet; he wakes and scolds for
// show, the parcel in his lap, then laughs and holds it out; a parcel for the
// boy, the bow comes off, a parcel for the girl.
async function father(run, ctx, p) {
  await stage(run, p, { table: tableFrame(1, { gifts: true }) }, async (C, T) => {
    const at = ROOM.father;
    const dad = T.put("father", "father", 1, F.asleep);
    const girl = T.put("girl", at.girl + 24, -1, K.stand), mom = T.put("mother", at.mom + 24, -1, F.stand), boy = T.put("boy", at.boy + 20, -1, K.stand);
    let scarf = T.hold(mom, "scarf", "stand");
    const hand = (a, h) => { scarf.remove(); if (a) scarf = T.hold(a, "scarf", h); };
    await T.wait(1000);
    girl.speed = boy.speed = mom.speed = 26;
    await Promise.all([T.go(girl, "girl", K.stand, -1), T.go(boy, "boy", K.stand, -1), T.go(mom, "mom", F.reach, -1)]);
    hand(mom, "reach");
    T.pose(girl, K.hands, 1);
    await T.wait(350);
    hand();
    await T.toss("scarf", T.hand(mom, "reach"), T.hand(girl, "hold"), 4, 300);
    T.pose(girl, K.kneel, -1); T.pose(mom, F.kneel);
    hand(girl, "tie");
    await T.wait(900);
    hand();
    T.pose(dad, F.scold);
    await T.wait(250);
    T.pose(girl, K.cheer); T.pose(mom, F.reachLaugh); T.pose(boy, K.cheer);
    for (let i = 0; i < 3; i++) { bob(run, dad, [0, -2, 0], 300); await T.wait(450); }
    T.pose(girl, K.hands); T.pose(boy, K.hands);
    await T.laugh([[dad, F.offer, F.offer2], [mom, F.reachLaugh]], 6);
    T.pose(dad, F.offer);
    await T.toss("parcel", onActor(dad, [44, 14]), T.hand(boy, "hold"), 26, 800);
    T.hold(boy, "parcel", "hold");
    await T.laugh([[boy, K.holdLaugh, K.hold], [dad, F.offer2, F.offer]], 3);
    T.pose(girl, K.kneel); T.pose(mom, F.kneel); // untying
    await T.wait(900);
    T.pose(dad, F.free);
    hand(girl, "tie");
    await T.wait(500);
    T.pose(girl, K.hands);
    hand(girl, "hold");
    T.pose(mom, F.reachLaugh);
    await T.wait(300);
    hand();
    await T.toss("scarf", T.hand(girl, "hold"), T.on("cord"), 28, 850);
    T.set({ table: tableFrame(1, { gifts: true, cord: 1 }) });
    T.pose(dad, F.freeLaugh);
    await T.toss("parcel", onActor(dad, [44, 14]), T.hand(girl, "hold"), 10, 450);
    T.hold(girl, "parcel", "hold");
    T.hearts(dad);
    await T.laugh([[girl, K.holdLaugh, K.hold], [dad, F.freeLaugh], [boy, K.holdLaugh, K.hold], [mom, F.reachLaugh]], 8);
  });
}
// The small hours: one of those who will be tied lays their gift on the
// table and turns away; then one of those who will tie lays the scarf beside it.
const READY = { 3: ["girl", "mother"], 2: ["mother", "girl"], 1: ["father", "mother"] };
const GIFT_KEY = { 3: "sweets", 2: "plate", 1: "parcel" };
async function ready(run, ctx, p) {
  await stage(run, p, { table: tableFrame(p.which, { lamp: true }), lamp: true }, async (C, T) => {
    const at = ROOM.ready, [who, who2] = READY[p.which], small = (w) => w === "girl", hand = (w) => (small(w) ? "hold" : "reach"), out = (w) => (small(w) ? K.hold : F.reach), still = (w) => (small(w) ? K.stand : F.stand);
    const a = T.put(who, at.giver - 10, 1, out(who)), b = T.put(who2, at.maker + 16, -1, still(who2));
    const gift = T.hold(a, GIFT_KEY[p.which], hand(who));
    let scarf = T.hold(b, "scarf", small(who2) ? "small" : "stand");
    await T.wait(1500);
    a.speed = b.speed = 24;
    await T.go(a, "giver", out(who), 1);
    await T.wait(500);
    gift.remove();
    T.set({ table: tableFrame(p.which, { gifts: true, lamp: true }) });
    await T.wait(600);
    await T.go(a, at.giver - 10, still(who), -1); // back to the table: the scarf is not for these eyes
    await T.go(b, "maker", out(who2), -1);
    scarf.remove();
    scarf = T.hold(b, "scarf", hand(who2));
    await T.wait(500);
    scarf.remove();
    await T.toss("scarf", T.hand(b, hand(who2)), T.on("cord"), 12, 650);
    T.set({ table: tableFrame(p.which, { gifts: true, cord: 1, lamp: true }) });
    await T.wait(500);
    T.pose(b, still(who2));
    nod(run, b, 700);
    await T.wait(4000);
  });
}
// Dawn: those who will be tied sit turned to the table; those who tie tiptoe
// up behind them with the scarf, stop short and hush.
const CREEP = { 3: ["mother", "father"], 2: ["boy", "girl"], 1: ["girl", "mother", "boy"] };
async function creep(run, ctx, p) {
  await stage(run, p, { table: tableFrame(p.which, { gifts: true }) }, async (C, T) => {
    const at = roomOf(p), names = CREEP[p.which], still = (w) => (PEOPLE[w] ? F.stand : K.stand);
    const seated = p.which === 3 ? [T.put("girl", "seat", -1, K.rest), T.put("boy", "seat2", -1, K.rest)] : [T.put(p.which === 2 ? "mother" : "father", "seat", -1, F.rest)];
    const spots = ["first", "second", "third"], tiers = names.map((w, i) => T.put(w, at[spots[i]] + 24, -1, still(w)));
    T.hold(tiers[0], "scarf", PEOPLE[names[0]] ? "stand" : "small");
    await T.wait(1000);
    await Promise.all(tiers.map((a, i) => { a.speed = 14; return T.go(a, spots[i], still(names[i]), -1); }));
    for (let k = 0; k < 7; k++) {
      nod(run, k % 2 ? tiers[(k >> 1) % tiers.length] : seated[(k >> 1) % seated.length], 900);
      await T.wait(1200);
    }
  });
}
// Materice's lunch: the mother brings the pot to the table and sits down
// with the others.
async function lunch(run, ctx, p) {
  await stage(run, p, { lunch: 0 }, async (C, T) => {
    const mom = T.put("mother", ROOM.lunch.mother + 14, -1, F.reach);
    const pot = T.hold(mom, "pot", "reach");
    await T.wait(900);
    await T.go(mom, "mother", F.reach, -1);
    await T.wait(500);
    pot.remove();
    T.set({ lunch: 1 });
    await T.wait(900);
    run.fx(mom.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" }); // to her chair
    mom.el.style.opacity = "0";
    T.set({ lunch: 2 });
    for (let k = 0; k < 11; k++) {
      await T.wait(1100);
      T.set({ lunch: 2 + ((k + 1) % 2) }, false);
    }
  });
}
// The rest of the day: the scarf and the gifts on the table at the end of the
// room, the children between their parents; in the evening they doze.
async function rest(run, ctx, p) {
  await stage(run, p, { table: tableFrame(p.which, { cord: 1, gifts: true, lamp: p.lamp }), lamp: p.lamp }, async (C, T) => {
    const dad = T.put("father", "father", 1, F.rest), mom = T.put("mother", "mother", -1, F.rest);
    const girl = T.put("girl", "girl", 1, p.asleep ? K.asleep : K.rest), boy = T.put("boy", "boy", -1, p.asleep ? K.asleep : K.rest);
    for (let k = 0; k < 10; k++) {
      await T.wait(1500);
      nod(run, [dad, girl, mom, boy][k % 4], 700);
      if (k % 5 === 2 && !p.asleep) { T.hearts(mom, 1); bob(run, girl, [0, -2, 0], 300); }
    }
  });
}
const PLAY = { ready, creep, children, mother, father, lunch, rest };

// ---- one sequence
async function materice(run, ctx) {
  run.mt = run.mt || {};
  const p = plan(ctx);
  await PLAY[p.scene](run, ctx, p);
}

defineSeason({
  id: "materice-rs",
  name: "Materice",
  since: "0.3.4",
  aka: ["Материце", "Detinjci", "Детињци", "Oci", "Оци", "Očevi"],
  cultures: ["serbia"],
  date: DATE.weekdaysBefore(1, 7, 0, [3, 2, 1]),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: materice,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the mother", select: '[data-sf-actor="mother"]' },
    decor: { name: "the table", id: "room", min: 1 },
  },
  internals: { ART, F, K, TIED, HAND, BROW, LUNCH_ON, ROOM_H, SCENES, ROOM, plan, tableFrame, sprites },
});
} // end of the show's own code
}
