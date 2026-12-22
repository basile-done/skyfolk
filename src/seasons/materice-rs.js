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
// lamp, the plain winter house clothes, the door, the gifts set out before
// dawn, the tiptoe at dawn, the lunch being carried in and the rest.
// The game must read as a game: feet only, a loose bow with big loops, the
// tied one laughing, the sweets or presents in the tied one's lap or hands
// from the start and held out as soon as the bow is on, never anyone alone
// and tied. No church, no drink, no meat.
//
// The story, by ctx.which (3 Detinjci, 2 Materice, 1 Oci) and phase (plan()
// decides; the unit tests pin it down):
//   small hours: ready (the gifts and the cord are laid on the table).
//   dawn: creep (those who tie tiptoe with the cord to those who sleep).
//   morning: children / mother / father (the game).
//   afternoon: lunch on Materice, else rest.
//   dusk and evening: rest (the cord and the sweets on the table).
// Weather: indoors, so nothing for the weather is worn: sweat in the heat,
// the table lamp at dusk and night. Only the neighbour comes from
// outside: snow on her head and shoulders in snow or frost, an umbrella in
// rain, put away at the door.

// ---- art
const MT_PAL = {
  ...PAL, c: "#e8283c", C: "#8a0f22", m: "#c47d3a", z: "#f4dca4", p: "#ff7eb6", q: "#7a1f22",
  t: "#efe6d2", T: "#cfc3a8", i: "#7d828c", I: "#4a4d55", x: "#f7d774",
}; // c C the cord, m z cake, p wrapper, q an open mouth, t T cloth and socks, i I pot, x lamp shade

const HEAD = {
  n: ["..HHHH..", ".HHHHHH.", ".HHssss.", ".Hsksks.", ".Hsssss.", "..ssqs..", "...ss..."],
  l: ["..HHHH..", ".HHHHHH.", ".HHssss.", ".Hsksks.", ".Hnnnnn.", "..sqqq..", "...ss..."], // laughing
  o: ["..HHHH..", ".HHHHHH.", ".HHsksk.", ".Hsksks.", ".Hssqqs.", "..sqqs..", "...ss..."], // surprised
  a: ["..HHHH..", ".HHHHHH.", ".HHssss.", ".Hsaasa.", ".Hsssss.", "..sssq..", "...ss..."], // asleep
  s: ["..HHHH..", ".HHHHHH.", ".HkksSk.", ".Hsksks.", ".Hsssss.", "..sqqqs.", "...ss..."], // scolding for show
};
const head = (g, x, y, face, style, back) => {
  let rows = HEAD[face];
  if (back) rows = mirror(rows); // looking the other way
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, ch === "S" ? "s" : ch); }));
  if (style === "bun") { hl(g, x, x + 1, y + 1, "H"); hl(g, x, x + 1, y + 2, "H"); }
  if (style === "scarf") { hl(g, x + 1, x + 6, y, "H"); hl(g, x, x + 7, y + 1, "H"); px(g, x + 1, y + 4, "H"); hl(g, x + 1, x + 2, y + 5, "H"); }
};
const rect = (g, x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };

// What a grown-up holds: the mother's plate (cakes, wrapped sweets, an
// apple), the neighbour's cakes, the father's parcel.
const GIFTS = {
  plate: ["..e......", ".rr.zz.p.", "rrrrmmmyv", "nnnnnnnnn", ".nnnnnnn."],
  cakes: ["..zz.zz..", ".zzmmzzm.", "mmmmmmmmm", "nnnnnnnnn", ".nnnnnnn."],
  parcel: ["..y.y..", "...y...", "vvvyvvv", "yyyyyyy", "vvvyvvv", "vvvyvvv"],
};
// The cord round two ankles at x0..x1, rows y0..y1, with a bow above: two
// loose loops and two tails.
function cord(g, x0, x1, y0, y1) {
  rect(g, x0, x1, y0, y1, "c");
  hl(g, x0, x1, y0 + 1, "C");
  const loop = (ax, ay) => { hl(g, ax + 1, ax + 2, ay, "c"); px(g, ax, ay + 1, "c"); px(g, ax + 3, ay + 1, "c"); hl(g, ax + 1, ax + 2, ay + 2, "c"); };
  loop(x0 - 4, y0 - 3);
  loop(x1 + 1, y0 - 3);
  rect(g, x0, x1, y0 - 1, y0 - 1, "C");
  for (const [x, y] of [[x0 - 1, y0 + 1], [x0 - 2, y0 + 2], [x1 + 1, y0 + 1], [x1 + 2, y0 + 2]]) px(g, x, y, "c");
}

// A grown-up on a 26 × 23 grid, facing right. Capitals are what tint changes
// per person: H hair or scarf, J jumper, L near leg, M far leg, F slippers.
// Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 reach (an arm out), 8 kneel
// (tying), 9 sit with the gift in the lap, 10 sit looking away / asleep,
// 11 sit tied, surprised, 12–13 sit tied, laughing, the gift held out,
// 14 sit tied laughing, the gift gone, 15 sit at rest (no gift, no cord),
// 16–17 standing tied, laughing, the gift held out, 18 scolding for show.
function adult(f, o) {
  const g = grid(26, 23), [P, H, V] = pen(g), style = o.style, gift = o.gift ? GIFTS[o.gift] : null;
  const put = (rows, x, y) => rows && rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch); }));
  const arm = (x0, x1, y) => { H(x0, x1, y, "J"); H(x0, x1, y + 1, "J"); H(x1 + 1, x1 + 2, y, "s"); H(x1 + 1, x1 + 2, y + 1, "s"); };
  if (f >= 9 && f !== 16 && f !== 17) {
    // seated, legs stretched out to the right, on a wooden chair
    V(3, 8, 22, "l"); V(4, 8, 22, "a"); H(3, 6, 8, "l"); H(3, 6, 9, "a");
    V(13, 19, 22, "a"); H(3, 13, 18, "l");
    const asleep = o.man && (f === 9 || f === 10);
    head(g, asleep ? 7 : 6, asleep ? 3 : 2, asleep ? "a" : f === 11 ? "o" : f === 12 || f === 14 ? "l" : f === 13 ? "l" : f === 18 ? "s" : "n", style, f === 10 && !o.man);
    rect(g, 7, 12, 9, 17, "J"); H(8, 11, 9, "J");
    // far leg: thigh, shin down, foot
    rect(g, 12, 16, 15, 16, "M");
    for (let i = 0; i < 3; i++) H(16 + i, 17 + i, 17 + i, "M");
    // near leg
    rect(g, 10, 15, 17, 18, "L");
    for (let i = 0; i < 3; i++) H(15 + i, 16 + i, 19 + i, "L");
    H(17, 20, 18, "M"); H(17, 20, 19, "M"); H(21, 21, 18, "t"); H(21, 21, 19, "t"); rect(g, 22, 23, 15, 19, "F"); // the far shin, a sock's edge and a slipper, toes up
    H(16, 20, 21, "L"); H(17, 20, 22, "L"); H(21, 21, 21, "t"); H(21, 21, 22, "t"); rect(g, 22, 24, 19, 22, "F");
    if (f >= 11 && f <= 14 || f === 18) cord(g, 18, 19, 17, 22);
    if (f === 9 || f === 10) { put(gift, 9, 16 - (gift ? gift.length : 0)); arm(9, 11, 14); }
    else if (f === 11) { put(gift, 9, 16 - (gift ? gift.length : 0)); arm(9, 11, 14); V(12, 9, 11, "J"); P(13, 8, "s"); P(12, 8, "s"); } // a hand to the cheek
    else if (f === 12 || f === 13) { const up = f === 13 ? 1 : 0; arm(11, 15, 11 - up); put(gift, 13, 11 - up - (gift ? gift.length : 0)); }
    else if (f === 14) { arm(11, 13, 11); V(6, 9, 12, "J"); P(5, 8, "s"); P(6, 8, "s"); }
    else if (f === 15) arm(9, 12, 14);
    else { arm(9, 11, 14); V(13, 7, 11, "J"); H(12, 13, 11, "J"); H(13, 14, 6, "s"); V(14, 3, 5, "s"); } // a finger up
    return out(g);
  }
  if (f === 8) { // kneeling, the back bent, both hands forward and down
    head(g, 9, 7, "n", style);
    rect(g, 8, 13, 14, 18, "J"); H(9, 12, 14, "J");
    rect(g, 7, 13, 19, 20, "L"); rect(g, 6, 9, 21, 22, "M"); rect(g, 12, 15, 21, 22, "L"); H(4, 6, 22, "F"); H(14, 16, 22, "F");
    for (let i = 0; i < 4; i++) rect(g, 13 + i * 2, 14 + i * 2, 15 + i, 16 + i, "J");
    rect(g, 21, 22, 19, 20, "s");
    return out(g);
  }
  const laugh = f === 16 || f === 17;
  head(g, 7, f === 17 ? 0 : 1, laugh ? "l" : "n", style);
  rect(g, 8, 13, 8, 15, "J");
  if (f === 0 || f === 2) { rect(g, 7, 9, 16, 18, "M"); rect(g, 12, 14, 16, 18, "L"); rect(g, 6, 8, 19, 20, "M"); rect(g, 13, 15, 19, 20, "L"); H(5, 8, 21, "F"); H(13, 16, 21, "F"); }
  else if (f === 4) { rect(g, 7, 9, 16, 18, "M"); rect(g, 12, 14, 16, 18, "L"); H(6, 8, 19, "F"); H(13, 15, 19, "F"); }
  else if (laugh) { rect(g, 8, 10, 16, 20, "M"); rect(g, 11, 13, 16, 20, "L"); H(8, 10, 21, "t"); H(11, 13, 21, "t"); H(7, 10, 22, "F"); H(11, 14, 22, "F"); cord(g, 8, 13, 18, 19); }
  else { rect(g, 8, 10, 16, 20, "M"); rect(g, 11, 13, 16, 20, "L"); H(8, 11, 21, "F"); H(11, 14, 21, "F"); }
  if (f === 7) arm(13, 16, 11);
  else if (laugh) { const up = f === 17 ? 1 : 0; arm(12, 15, 10 - up); put(gift, 14, 10 - up - (gift ? gift.length : 0)); }
  else if (o.carries && gift && f !== 4) { put(gift, 12, 13 - gift.length); arm(11, 12, 12); }
  else if (f === 4 || f === 5) { V(7, 6, 10, "J"); V(14, 6, 10, "J"); H(7, 7, 5, "s"); H(14, 14, 5, "s"); }
  else { V(10, 9, 13, "J"); H(10, 11, 14, "s"); }
  return out(g);
}
const PEOPLE = {
  mother: { style: "bun", gift: "plate", map: { H: "a", J: "P", L: "u", M: "D", F: "a" } },
  father: { man: true, gift: "parcel", map: { H: "k", J: "e", L: "I", M: "k", F: "a" } },
  neighbour: { style: "scarf", gift: "cakes", carries: true, map: { H: "B", J: "i", L: "I", M: "k", F: "a" } },
};
const grownUp = (who) => tint(Array.from({ length: 19 }, (_, f) => adult(f, PEOPLE[who])), PEOPLE[who].map);

// A child on a 23 × 19 grid, facing right. Frames: 0–3 walk, 4 jump, 5 slip,
// 6 stand, 7 both hands out, 8 kneel (tying), 9 sit on the floor, the treat
// in hand, 10 sit tied, the treat in the lap, 11–12 sit tied laughing, the
// treat held out, 13 cheer, 14 sit at rest (no treat), 15 stand holding
// sweets, 16 asleep, sitting.
const TREAT = ["p.y.v.", "ppyyvv", ".nnnn."];
const KID_HEAD = {
  n: ["..HHH..", ".HHHHH.", ".HHsss.", ".Hsksk.", ".Hssss.", "..sqs.."],
  l: ["..HHH..", ".HHHHH.", ".HHsss.", ".Hsksk.", ".Hsnnn.", "..sqq.."],
  a: ["..HHH..", ".HHHHH.", ".HHsss.", ".Hsaas.", ".Hssss.", "..sss.."],
};
function child(f, o) {
  const g = grid(23, 19), [P, H, V] = pen(g);
  const centred = () => out(g).map((r) => `..${r.slice(0, -2)}`); // the standing frames sit a little left of the middle
  const put = (rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch); }));
  const headAt = (x, y, face) => {
    KID_HEAD[face].forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch); }));
    if (o.tails) { P(x - 1, y + 3, "H"); P(x - 1, y + 4, "H"); P(x, y + 4, "H"); P(x - 1, y + 2, "p"); }
  };
  if ((f >= 9 && f <= 12) || f === 14 || f === 16) {
    // on the floor, legs stretched out to the right, toes up
    const asleep = f === 16;
    headAt(asleep ? 3 : 2, asleep ? 7 : f === 12 ? 4 : 5, asleep ? "a" : f === 11 || f === 12 ? "l" : "n");
    rect(g, 2, 6, 11, 16, "J");
    rect(g, 6, 14, 14, 14, "M"); rect(g, 14, 17, 13, 14, "M"); rect(g, 6, 15, 17, 18, "L"); rect(g, 16, 16, 15, 16, "L");
    rect(g, 18, 18, 12, 14, "t"); rect(g, 16, 17, 16, 18, "L"); rect(g, 18, 18, 16, 18, "t"); rect(g, 19, 20, 9, 14, "F"); rect(g, 19, 21, 14, 18, "F");
    if (f >= 10 && f <= 12) cord(g, 16, 17, 12, 18);
    if (f === 9 || f === 10) { H(5, 8, 13, "J"); H(9, 10, 13, "s"); put(TREAT, 6, 10); }
    else if (f === 11 || f === 12) { const up = f === 12 ? 1 : 0; H(5, 9, 11 - up, "J"); H(10, 11, 11 - up, "s"); put(TREAT, 9, 8 - up); }
    else { H(5, 7, 13, "J"); H(8, 9, 14, "s"); }
    return out(g);
  }
  if (f === 8) { // kneeling to tie
    headAt(6, 7, "n");
    rect(g, 5, 9, 13, 15, "J"); rect(g, 4, 10, 16, 17, "L"); H(3, 5, 18, "F"); H(9, 11, 18, "F");
    for (let i = 0; i < 3; i++) rect(g, 10 + i * 2, 11 + i * 2, 13 + i, 14 + i, "J");
    rect(g, 16, 17, 16, 17, "s");
    return centred();
  }
  headAt(5, f === 13 ? 1 : 2, f === 13 ? "l" : "n");
  rect(g, 6, 10, 8, 13, "J");
  if (f === 0 || f === 2) { rect(g, 5, 6, 14, 15, "M"); rect(g, 10, 11, 14, 15, "L"); rect(g, 4, 5, 16, 17, "M"); rect(g, 11, 12, 16, 17, "L"); H(3, 6, 18, "F"); H(11, 14, 18, "F"); }
  else if (f === 4) { rect(g, 5, 6, 14, 16, "M"); rect(g, 10, 11, 14, 16, "L"); H(4, 6, 17, "F"); H(10, 12, 17, "F"); }
  else { rect(g, 6, 7, 14, 17, "M"); rect(g, 9, 10, 14, 17, "L"); H(6, 8, 18, "F"); H(9, 11, 18, "F"); }
  if (f === 7) { H(10, 14, 10, "J"); H(10, 14, 11, "J"); H(15, 16, 10, "s"); H(15, 16, 11, "s"); }
  else if (f === 13 || f === 4 || f === 5) { V(5, 4, 9, "J"); V(11, 4, 9, "J"); P(5, 3, "s"); P(11, 3, "s"); if (f === 13) put(TREAT, 9, 0); }
  else if (f === 15) { H(9, 11, 11, "J"); H(12, 13, 11, "s"); put(TREAT, 11, 8); }
  else { V(8, 9, 12, "J"); P(8, 13, "s"); }
  return centred();
}
const KIDS = {
  girl: { tails: true, map: { H: "a", J: "y", L: "u", M: "D", F: "a" } },
  boy: { map: { H: "k", J: "v", L: "I", M: "k", F: "a" } },
};
const kid = (who) => tint(Array.from({ length: 17 }, (_, f) => child(f, KIDS[who])), KIDS[who].map);

// The table, 30 × 19: a cloth with a red hem. What lies on it is drawn over
// the top by dressTable: the coil of cord, a bowl or plate of sweets, the lamp.
const TABLE_ROWS = (() => {
  const g = grid(30, 19), [P, H, V] = pen(g);
  rect(g, 0, 29, 8, 9, "l"); rect(g, 1, 28, 10, 13, "t"); H(1, 28, 13, "c"); H(1, 28, 12, "T");
  for (const x of [2, 26]) rect(g, x, x + 1, 14, 18, "a");
  return out(g);
})();
const COIL = [".cccccccc.", "cCcCcCcCcc", "cccccccccc", "..c....c..", "..C....c..", ".......C.."]; // the folded scarf, its ends over the edge
// The same scarf or cord in a hand: a loop with two ends.
const HANK = [".ccc..", "c...c.", "c...c.", ".ccc..", "..Cc..", "..c.c.", ".c...c"];
const SWEETS = ["..p.y.v..", ".ppyyvvp.", "nnnnnnnnn", ".nnnnnnn."];
const LAMP = ["..xxxx..", ".xxxxxx.", "xxxxxxxx", "...aa...", "...aa...", ".aaaaaa."];
// What each Sunday's gift looks like on the table.
const ON_TABLE = { 3: SWEETS, 2: GIFTS.plate, 1: GIFTS.parcel };
function dressTable(which, o) {
  let g = TABLE_ROWS;
  if (o.cord) g = stamp(g, COIL, 1, 6);
  if (o.gifts) { const t = ON_TABLE[which]; g = stamp(g, t, 11, 8 - t.length); }
  if (o.lamp) g = stamp(g, LAMP, 21, 2);
  return g;
}
const TABLES = [3, 2, 1].flatMap((which) => [0, 1, 2, 3, 4, 5, 6, 7].map((k) => dressTable(which, { cord: k & 1, gifts: k & 2, lamp: k & 4 })));
const tableFrame = (which, o) => [3, 2, 1].indexOf(which) * 8 + (o.cord ? 1 : 0) + (o.gifts ? 2 : 0) + (o.lamp ? 4 : 0);
// The door of the room, 17 × 30: closed, open.
const DOOR_ROWS = [0, 1].map((open) => {
  const g = grid(17, 30), [P, H, V] = pen(g);
  rect(g, 0, 16, 0, 29, "a");
  rect(g, 2, 14, 2, 29, open ? "k" : "l");
  if (!open) { for (const y of [5, 17]) { rect(g, 4, 12, y, y + 8, "b"); rect(g, 5, 11, y + 1, y + 7, "l"); } P(12, 15, "y"); P(12, 16, "y"); }
  else rect(g, 2, 5, 2, 29, "b");
  return out(g);
});
// The lunch: the family behind the table (father, the two children and the
// mother's chair side), a round loaf, a pot, plain bowls; no meat, no glass.
// Frames 0–1 nodding and laughing, 2 the pot not yet on the table.
function lunchRows(f) {
  const g = grid(52, 28), [P, H, V] = pen(g);
  const bust = (x, y, face, H1, J1, tails) => {
    const rows = HEAD[face];
    rect(g, x + 1, x + 6, y + 7, 19, J1);
    rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch === "H" ? H1 : ch === "S" ? "s" : ch); }));
    if (tails) { P(x - 1, y + 3, H1); P(x - 1, y + 4, H1); P(x, y + 5, H1); }
  };
  bust(2, 4 + (f === 1 ? 1 : 0), f === 1 ? "l" : "n", "k", "e");
  bust(16, 7 + (f === 1 ? 0 : 1), f === 0 ? "l" : "n", "a", "y", true);
  bust(30, 7 + (f === 0 ? 0 : 1), f === 1 ? "l" : "n", "k", "v");
  rect(g, 0, 51, 19, 20, "l"); rect(g, 1, 50, 21, 24, "t"); H(1, 50, 23, "T"); H(1, 50, 24, "c");
  for (const x of [3, 47]) rect(g, x, x + 1, 25, 27, "a");
  // loaf, bowls, pot
  const loaf = ["..mmmmm..", ".mzmmzmm.", "mmmmmmmmm"];
  const bowl = ["nnnnnn", ".nnnn."];
  const pot = ["....II....", ".iiiiiiii.", "IiiiiiiiiI", ".iiiiiiii.", "..iiiiii.."];
  const put = (rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch); }));
  put(loaf, 8, 16);
  for (const x of [1, 20, 29, 41]) put(bowl, x, 17);
  if (f < 2) put(pot, 36, 14);
  return out(g);
}
const LUNCH = [0, 1, 2].map(lunchRows);
const UMBRELLA_AT = [10, -12];

const MT = (frames, o = {}) => ({ frames, pal: MT_PAL_ALL, ...o });
// The tints' own letters: P a plum jumper, D a dark shade, B a teal scarf.
const MT_PAL_ALL = { ...MT_PAL, P: "#8d4a7d", D: "#24345c", B: "#2f8f8a" };
const ART = {
  mother: MT(grownUp("mother")), father: MT(grownUp("father")), neighbour: MT(grownUp("neighbour")),
  girl: MT(kid("girl")), boy: MT(kid("boy")),
  table: MT(TABLES), door: MT(DOOR_ROWS), lunch: MT(LUNCH),
  coil: MT([HANK]), sweets: MT([TREAT]), apple: MT([["..e.", ".rr.", "rrrr", ".rr."]]), cake: MT([[".zz.", "zmmz", "mmmm"]]), parcel: MT([GIFTS.parcel]), pot: MT([["....II....", ".iiiiiiii.", "IiiiiiiiiI", ".iiiiiiii.", "..iiiiii.."]]),
};
ART.neighbourSnow = MT(snowTop(ART.neighbour.frames, { rel: true }), { ring: false });
const sprites = lazyArt(ART);
const F = { walk: 0, jump: 4, slip: 5, stand: 6, reach: 7, kneel: 8, sit: 9, away: 10, surprised: 11, offer: 12, offer2: 13, freeLaugh: 14, rest: 15, door: 16, door2: 17, scold: 18 };
const K = { walk: 0, stand: 6, hands: 7, kneel: 8, sit: 9, tied: 10, offer: 11, offer2: 12, cheer: 13, rest: 14, hold: 15, asleep: 16 };

// ---- the plan (pure; the unit tests pin it down)
// → { scene, which, lamp (the table lamp lit), asleep (the children asleep at
// rest), snow, umbrella (the neighbour from outside) }.
const SCENES = ["ready", "creep", "children", "mother", "father", "lunch", "rest"];
const GAME = { 3: "children", 2: "mother", 1: "father" };
function plan(ctx) {
  const which = [3, 2, 1].includes(ctx.which) ? ctx.which : 2;
  const snow = ctx.family === "snow" || ctx.band === "freezing", umbrella = ctx.family === "rain" || ctx.family === "storm";
  const P = { which, lamp: ctx.phase === "dusk" || ctx.phase === "night", asleep: ctx.phase === "night", snow, umbrella: !snow && umbrella };
  if (smallHours(ctx)) return { ...P, scene: "ready", asleep: false };
  if (ctx.phase === "dawn") return { ...P, scene: "creep" };
  if (ctx.phase === "morning") return { ...P, scene: GAME[which] };
  return { ...P, scene: ctx.phase === "afternoon" && which === 2 ? "lunch" : "rest" };
}
// Where everything stands, px from the room's left end (centres), by scene.
const ROOM = {
  children: { w: 252, table: 218, girl: 26, mom: 68, boy: 118, dad: 160 },
  mother: { w: 252, table: 32, mother: 90, girl: 136, boy: 168, door: 226, neighbour: 222 },
  father: { w: 236, table: 32, father: 90, girl: 136, boy: 168, mom: 206 },
  creep: { w: 236, table: 32, sleeper: 90, girl: 138, boy: 170, mom: 204, dad: 196, sleeper2: 66 },
  creep3: { w: 252, table: 218, mom: 136, dad: 176, sleeper: 30, sleeper2: 80 }, // Detinjci: the parents come to the sleeping children
  ready: { w: 170, table: 68, maker: 128 },
  lunch: { w: 196, lunch: 60, mother: 156 },
  rest: { w: 236, girl: 24, father: 68, table: 122, mother: 178, boy: 214 },
};
const roomOf = (p) => ROOM[p.scene === "creep" && p.which === 3 ? "creep3" : p.scene];

// ---- where things are
const H_MAX = 58; // the tallest thing over a card's top edge, px (the door)
// The home card: the first in the upper part, wide enough, else the widest.
function homeCard(run, w) {
  const cards = DECOR.forDecor(run.owner);
  if (run.mt.home && cards.some((c) => c.el === run.mt.home && c.width >= w)) return run.mt.home;
  const fit = upperCards(cards, w, 0.85);
  const c = blankFirst(fit, { w, up: H_MAX })[0];
  run.mt.home = c ? c.el : null;
  return run.mt.home;
}
const roomOnCard = (run, el, h) => (el && DECOR.forPass(run.owner).find((k) => k.el === el && k.room >= h)) || null;

// The furniture of the room: one decoration, the table (and for Materice's
// morning the door) along the home card's top edge.
const roomHtml = (data) => {
  const S = sprites();
  let html = "";
  if (data.lunch != null) html += frameHtml(S.lunch, data.lunch, data.at.lunch - S.lunch.w / 2, H_MAX + 2 - S.lunch.h, { attrs: `data-lunch="${data.lunch}"` });
  else html += frameHtml(S.table, data.table, data.at.table - S.table.w / 2, H_MAX + 2 - S.table.h, { attrs: `data-table="${data.table}"` });
  if (data.door != null) html += frameHtml(S.door, data.door, data.at.door - S.door.w / 2, H_MAX + 2 - S.door.h, { attrs: `data-door="${data.door}"` });
  if (data.lampOn) html += steadyGlowHtml(70, data.at.table + 16, H_MAX - 24, { opacity: 0.8, attrs: "data-lamp" });
  return html;
};
function dropRoom(run) {
  const d = run.mt && propLive(run.mt.room, true);
  if (d) DECOR.retire(d);
  run.mt.room = null;
}
function roomOn(run, p, data) {
  const W = run.mt, at = roomOf(p), key = `${p.scene} ${p.which}`;
  if (W.room && (W.key !== key || !propLive(W.room, true))) dropRoom(run);
  if (propLive(W.room, true)) { Object.assign(W.room.data, data); DECOR.redraw(W.room); return W.room; }
  const home = homeCard(run, at.w);
  if (!home) return null;
  W.key = key;
  return (W.room = run.decorate({
    id: "room", zone: "centre-top", at: 0.5, w: at.w, h: H_MAX + 2, inset: 4, sink: 2, data: { at, ...data }, pick: onCardEl(home),
    draw: (box) => { box.el.innerHTML = roomHtml(box.data); },
    grow: fadeIn,
  }));
}
function roomSet(run, k, v) {
  const d = propLive(run.mt.room, true);
  if (d) setDecor(d, k, v);
}

// ---- the people
const indoors = (run, el) => LOOKS.dress(run, el, LOOKS.of(run.ctx(), { indoor: true })); // no glow of their own: the lamp is the light
const facing = (from, to) => (to < from ? -1 : 1);
// One sequence's cast on the home card (or fixed along the bottom edge of the
// screen when nothing can be walked on): script(C, T), T.put(name, sprite,
// spot, dir, frame) places a figure that fades in where it belongs.
async function stage(run, p, data, script) {
  const at = roomOf(p), d = roomOn(run, p, data);
  if (!(await run.settle(1500))) return;
  const S = sprites(), b = d && firstBox(d), card = b && roomOnCard(run, b.card.el, 50);
  const leg = card ? cardLeg(card, 1, 4) : null;
  const x0 = b && leg ? b.x : Math.round((innerWidth - at.w) / 2), y = leg ? leg.y : innerHeight - 2;
  await castPass(run, { legs: leg ? [leg] : null, speed: 46, stand: null, side: 1 }, async (C) => {
    const fixed = (sp, f, cx, h) => { const a = C.actor(sp, "furniture"); C.pose(a, f, 1); C.place(a, x0 + cx, y - (h || 0), 1); return a; };
    let room = null;
    if (!leg) { // the furniture too, on the floor of the screen
      if (data.lunch != null) room = { lunch: fixed(S.lunch, data.lunch, at.lunch) };
      else room = { table: fixed(S.table, data.table, at.table) };
      if (data.door != null) room.door = fixed(S.door, data.door, at.door);
    }
    const set = (k, v) => {
      data[k] = v;
      roomSet(run, k, v);
      if (room && room[k]) C.pose(room[k], v, 1);
    };
    const T = {
      x: (k) => x0 + at[k], x0, y, leg, set,
      put: (who, spot, dir, frame, o = {}) => {
        const a = C.actor(S[who], o.name || who, { dress: (el) => (o.dress || ((e) => indoors(run, e)))(el) });
        C.place(a, typeof spot === "string" ? x0 + at[spot] : x0 + spot, y, dir);
        C.pose(a, frame, dir);
        if (!o.hidden) run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
        else a.el.style.opacity = "0";
        return a;
      },
      show: (a) => { a.el.style.opacity = ""; return run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 }); },
    };
    await script(C, T);
  });
  await run.sleep(900);
}
// Walk a to cx (room coordinates from the card) and stand in frame f facing dir.
async function go(C, T, a, cx, f, dir) {
  await $(C.walk(a, T.leg, T.x0 + cx));
  C.pose(a, f, dir);
}
const carry = (run, a, key, dx, dy) => wearFrame(a.el, sprites()[key], dx, dy, "held", 0);
// The laugh: bodies bob and a warm little puff rises, the frames change.
async function laugh(run, C, list, frames, n = 6) {
  for (let i = 0; i < n; i++) {
    list.forEach((a, j) => { const f = frames[j]; C.pose(a, f[i % f.length], a.d); if (i % 2 === 0) bob(run, a, [0, -3, 0], 260); });
    if (!(await C.wait(240))) return false;
  }
  return true;
}
function hearts(run, a, n = 3) {
  for (let i = 0; i < n; i++) puff(run, a.x + (i - 1) * 9, a.y - a.h - 2, { n: 1, spread: 8, colour: "#ff7eb6", ms: 700, dy: -6 });
}

// ---- the scenes
// Detinjci: the children sit with their saved treats; the parents tie them;
// bow on, the children laugh and hold the treats out; the parents take them
// and laugh; the bows come off and the cord goes back on the table.
async function children(run, ctx, p) {
  await stage(run, p, { table: tableFrame(3, {}) }, async (C, T) => {
    const at = ROOM.children;
    const girl = T.put("girl", "girl", 1, K.sit), boy = T.put("boy", "boy", 1, K.sit);
    const mom = T.put("mother", at.mom + 34, -1, F.stand), dad = T.put("father", at.dad + 34, -1, F.stand);
    const coils = [mom, dad].map((a) => carry(run, a, "coil", 30, 30));
    if (!(await C.wait(1100))) return;
    await Promise.all([go(C, T, mom, at.mom, F.kneel, -1), go(C, T, dad, at.dad, F.kneel, -1)]);
    if (!(await C.wait(900))) return;
    coils.forEach((c) => c.remove());
    C.pose(girl, K.tied, 1); C.pose(boy, K.tied, 1);
    if (!(await C.wait(500))) return;
    await $(laugh(run, C, [girl, boy], [[K.offer, K.offer2], [K.offer2, K.offer]], 4));
    C.pose(mom, F.reach, -1); C.pose(dad, F.reach, -1);
    hearts(run, girl); hearts(run, boy);
    await $(laugh(run, C, [girl, boy], [[K.offer, K.offer2], [K.offer2, K.offer]], 8));
    const got = [mom, dad].map((a) => carry(run, a, "sweets", 10, 24));
    C.pose(girl, K.tied, 1); C.pose(boy, K.tied, 1);
    await $(laugh(run, C, [mom, dad], [[F.reach, F.stand], [F.stand, F.reach]], 4));
    got.forEach((c) => c.remove());
    T.set("table", tableFrame(3, { gifts: true }));
    C.pose(mom, F.kneel, -1); C.pose(dad, F.kneel, -1);
    if (!(await C.wait(900))) return;
    C.pose(girl, K.rest, 1); C.pose(boy, K.rest, 1);
    T.set("table", tableFrame(3, { gifts: true, cord: true }));
    C.pose(mom, F.stand, -1); C.pose(dad, F.stand, -1);
    await $(C.wait(1400));
  });
}
// Materice: the mother looks away; the children creep up and tie her feet;
// she is all surprise, they wish her a happy feast, she buys her freedom with
// cakes, sweets and an apple; then a neighbour at the door is tied too.
async function mother(run, ctx, p) {
  await stage(run, p, { table: tableFrame(2, {}), door: 0 }, async (C, T) => {
    const at = ROOM.mother;
    const mom = T.put("mother", "mother", 1, F.away, { name: "mother" });
    const girl = T.put("girl", at.girl + 34, -1, K.stand), boy = T.put("boy", at.boy + 30, -1, K.stand);
    const coil = carry(run, girl, "coil", 24, 24);
    if (!(await C.wait(900))) return;
    girl.speed = boy.speed = 26; // on tiptoe
    await Promise.all([go(C, T, girl, at.girl, K.kneel, -1), go(C, T, boy, at.boy, K.stand, -1)]);
    if (!(await C.wait(900))) return;
    coil.remove();
    C.pose(mom, F.surprised, 1); // tied: she does not know why
    C.pose(girl, K.stand, -1);
    if (!(await C.wait(700))) return;
    C.pose(girl, K.cheer, -1); C.pose(boy, K.cheer, -1);
    hearts(run, boy);
    await $(laugh(run, C, [girl, boy], [[K.cheer, K.stand], [K.stand, K.cheer]], 2));
    C.pose(girl, K.hands, -1); C.pose(boy, K.hands, -1);
    await $(laugh(run, C, [mom], [[F.offer, F.offer2]], 8));
    const held = [carry(run, girl, "cake", 6, 20), carry(run, boy, "apple", 6, 20)];
    C.pose(mom, F.freeLaugh, 1);
    T.set("table", tableFrame(2, { gifts: true }));
    hearts(run, mom);
    await $(laugh(run, C, [girl, boy], [[K.cheer, K.hold], [K.hold, K.cheer]], 5));
    held.forEach((h) => h.remove());
    C.pose(mom, F.rest, 1);
    T.set("table", tableFrame(2, { gifts: true, cord: true }));
    // the neighbour comes in from outside and is tied at the door
    const look = LOOKS.of(ctx);
    T.set("door", 1);
    const nb = T.put("neighbour", "neighbour", -1, F.stand, {
      name: "neighbour",
      dress: (el) => {
        if (p.snow) run.wear(el, sprites().neighbourSnow, null, null, "snow");
        else if (p.umbrella) run.wear(el, sharedArt().umbrella, UMBRELLA_AT[0], UMBRELLA_AT[1], "umbrella");
        LOOKS.dress(run, el, { ...look, acc: null });
      },
    });
    girl.speed = boy.speed = 44;
    await Promise.all([go(C, T, girl, at.neighbour - 40, K.kneel, 1), go(C, T, boy, at.girl - 4, K.stand, 1)]);
    if (p.umbrella) nb.el.querySelectorAll('[data-look="umbrella"]').forEach((u) => run.fx(u, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
    if (!(await C.wait(700))) return;
    C.pose(girl, K.stand, 1); C.pose(boy, K.cheer, 1);
    await $(laugh(run, C, [nb], [[F.door, F.door2]], 8));
    C.pose(girl, K.hands, 1);
    carry(run, girl, "cake", 30, 20);
    hearts(run, nb);
    await $(laugh(run, C, [nb, boy], [[F.door2, F.door], [K.cheer, K.stand]], 6));
  });
}
// Oci: the father dozes with his parcel; the children creep up with their
// mother and tie his feet; he wakes and scolds for show, then laughs, holds
// out his present and gives the children theirs.
async function father(run, ctx, p) {
  await stage(run, p, { table: tableFrame(1, {}) }, async (C, T) => {
    const at = ROOM.father;
    const dad = T.put("father", "father", 1, F.away);
    const girl = T.put("girl", at.girl + 30, -1, K.stand), boy = T.put("boy", at.boy + 30, -1, K.stand);
    const mom = T.put("mother", at.mom + 16, -1, F.stand);
    const coil = carry(run, girl, "coil", 24, 24);
    if (!(await C.wait(900))) return;
    girl.speed = boy.speed = mom.speed = 24;
    await Promise.all([go(C, T, girl, at.girl, K.kneel, -1), go(C, T, boy, at.boy, K.stand, -1), go(C, T, mom, at.mom, F.reach, -1)]);
    if (!(await C.wait(1100))) return;
    coil.remove();
    C.pose(dad, F.scold, 1);
    C.pose(girl, K.stand, -1);
    for (let i = 0; i < 3; i++) { bob(run, dad, [0, -2, 0], 250); if (!(await C.wait(350))) return; }
    C.pose(mom, F.stand, -1);
    C.pose(girl, K.hands, -1); C.pose(boy, K.hands, -1);
    await $(laugh(run, C, [dad], [[F.offer, F.offer2]], 8));
    const held = [carry(run, girl, "parcel", 2, 18), carry(run, boy, "parcel", 2, 18)];
    C.pose(dad, F.freeLaugh, 1);
    hearts(run, dad);
    await $(laugh(run, C, [girl, boy, mom], [[K.cheer, K.hold], [K.hold, K.cheer], [F.stand, F.reach]], 6));
    held.forEach((h) => h.remove());
    C.pose(dad, F.rest, 1);
    T.set("table", tableFrame(1, { gifts: true, cord: true }));
    await $(C.wait(1500));
  });
}
// The small hours: whoever has the gifts to lay out sets them and the cord
// on the table and sits down to wait.
async function ready(run, ctx, p) {
  const who = p.which === 3 ? "girl" : "mother";
  const gifts = p.which !== 1; // the father's presents are his own affair
  await stage(run, p, { table: tableFrame(p.which, { lamp: true }), lampOn: true }, async (C, T) => {
    const at = ROOM.ready;
    const a = T.put(who, at.maker + 30, -1, who === "girl" ? K.stand : F.stand);
    const coil = carry(run, a, "coil", who === "girl" ? 24 : 30, who === "girl" ? 24 : 30);
    if (!(await C.wait(1200))) return;
    await go(C, T, a, at.maker, who === "girl" ? K.hands : F.reach, -1);
    if (!(await C.wait(700))) return;
    T.set("table", tableFrame(p.which, { gifts, lamp: true }));
    if (!(await C.wait(1200))) return;
    coil.remove();
    T.set("table", tableFrame(p.which, { gifts, cord: true, lamp: true }));
    C.pose(a, who === "girl" ? K.stand : F.stand, -1);
    nod(run, a, 700);
    await $(C.wait(3000));
  });
}
// Dawn: those who tie tiptoe with the cord towards those still asleep, stop
// short and hush.
async function creep(run, ctx, p) {
  await stage(run, p, { table: tableFrame(p.which, { gifts: p.which === 3 }) }, async (C, T) => {
    const at = roomOf(p);
    let tiers, sleepers;
    if (p.which === 3) {
      sleepers = [T.put("girl", "sleeper", 1, K.asleep), T.put("boy", "sleeper2", 1, K.asleep)];
      tiers = [T.put("mother", at.mom + 56, -1, F.stand), T.put("father", at.dad + 56, -1, F.stand)];
    } else {
      sleepers = [T.put(p.which === 2 ? "mother" : "father", "sleeper", 1, F.away)];
      tiers = [T.put("girl", at.girl + 40, -1, K.stand), T.put("boy", at.boy + 36, -1, K.stand)];
    }
    const coil = carry(run, tiers[0], "coil", p.which === 3 ? 30 : 24, p.which === 3 ? 30 : 24);
    if (!(await C.wait(1000))) return;
    tiers.forEach((a) => (a.speed = 18));
    const to = p.which === 3 ? [at.mom, at.dad] : [at.girl, at.boy];
    await Promise.all(tiers.map((a, i) => go(C, T, a, to[i], p.which === 3 ? F.stand : K.stand, -1)));
    sleepers.forEach((a) => bob(run, a, [0, -1, 0], 1800));
    for (let k = 0; k < 3; k++) { tiers.forEach((a) => bob(run, a, [0, 2, 0], 700)); if (!(await C.wait(1100))) return; }
  });
}
// Materice's lunch: the mother brings the pot to the family at the table.
async function lunch(run, ctx, p) {
  await stage(run, p, { lunch: 2 }, async (C, T) => {
    const at = ROOM.lunch;
    const mom = T.put("mother", at.mother + 20, -1, F.stand);
    const pot = carry(run, mom, "pot", 2, 26);
    if (!(await C.wait(900))) return;
    await go(C, T, mom, at.lunch + 58, F.reach, -1);
    if (!(await C.wait(600))) return;
    pot.remove();
    T.set("lunch", 0);
    C.pose(mom, F.stand, -1);
    for (let k = 0; k < 8; k++) {
      T.set("lunch", k % 2);
      if (k % 3 === 2) nod(run, mom, 600);
      if (!(await C.wait(1100))) return;
    }
  });
}
// The rest of the day: the cord and the sweets on the table, the family at
// rest; in the evening the lamp is lit and the children doze.
async function rest(run, ctx, p) {
  const table = tableFrame(p.which, { cord: true, gifts: true, lamp: p.lamp });
  await stage(run, p, { table, lampOn: p.lamp }, async (C, T) => {
    const girl = T.put("girl", "girl", 1, p.asleep ? K.asleep : K.rest);
    const dad = T.put("father", "father", 1, F.rest);
    const mom = T.put("mother", "mother", -1, F.rest);
    const boy = T.put("boy", "boy", -1, p.asleep ? K.asleep : K.rest);
    for (let k = 0; k < 5; k++) {
      if (!(await C.wait(1500))) return;
      nod(run, [dad, mom, girl, boy][(k * 3 + 1) % 4], 700);
      if (k === 2 && !p.asleep) { hearts(run, mom, 1); bob(run, girl, [0, -2, 0], 300); }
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
  internals: { ART, F, K, SCENES, ROOM, plan, tableFrame, sprites },
});
