// saint-nicolas-fr: La Saint-Nicolas, 6 December (the eve, 5 Dec: a baker's window of gingerbread by day; at dusk a child sets shoes, a carrot, oats and a glass of milk by the door; in the night a grey donkey comes and eats the carrot, a bishop waiting behind it; the day: in the morning a gingerbread bishop and an orange lie where the carrot was and a baker sets out little brioche men; in the afternoon St Nicholas goes door to door with his donkey and gives a child a gingerbread; from dusk the shoes are back on their rack, with orange peel and hoof prints by the door)
//
// The donkey is the character of the nights; the bishop is seen by day, and
// at night only from the back. plan() picks the scene per part and phase
// (lead: bakery, set, donkey; day: donkey, found, brioche, visit, home).
// What the research records nothing for (the small hours of the 5th, the
// dawn of the 6th, the window on the 5th, the evening of the 6th) and
// everything the weather does is the show's own: snow (hoof prints to the
// door, a cap on the carrot), rain (the shoes just inside, the donkey
// shakes itself), frost (ice on the milk), wind (he holds his mitre).

// ---- art
const SN_PAL = {
  ...PAL,
  P: "#6a47a0", Q: "#45296e", G: "#dcaa2c", N: "#9b9da6", M: "#63656f", W: "#ece7df", C: "#f57c14", D: "#c4590a",
  T: "#b0662c", E: "#7d4318", I: "#fff2dc", O: "#f7991c", Z: "#cfa264", X: "#8d6a3a", F: "#dccdb2", J: "#b7a284",
  R: "#8a4330", K: "#e6a84c", H: "#ffd97a", V: "#54739c", h: "#a9d8ff", q: "#f0dfa8", p: "#7f97b8",
};
const art = (w, h, draw) => { const g = grid(w, h), [P, H, V] = pen(g); draw(g, P, H, V); return out(g); };

// The donkey, 34 x 25, facing right: long ears, a white muzzle, a dark mane, two wicker baskets.
// Frames: walk 0-3, jump 4, stand 5, head down 6-7 (eating).
const LEGS = [[8, 11, 19, 22], [9, 10, 20, 21], [10, 9, 21, 20], [9, 10, 20, 21]];
function donkeyArt() {
  const mk = (pose) => art(34, 25, (g, P, H, V) => {
    const f = typeof pose === "number" ? pose : 1, down = pose === "eat" || pose === "chew";
    // tail
    V(5, 11, 15, "N"); P(6, 10, "N"); V(4, 16, 18, "M"); V(5, 16, 17, "M");
    // legs
    LEGS[pose === 4 ? 0 : f].forEach((x, i) => { const top = 17, c = i % 2 ? "M" : "N"; V(x, top, pose === 4 ? 21 : 23, c); V(x + 1, top, pose === 4 ? 21 : 23, c); H(x, x + 1, pose === 4 ? 22 : 24, "k"); });
    // body
    H(8, 21, 10, "N"); for (let y = 11; y <= 16; y++) H(6, 23, y, "N"); H(8, 21, 17, "N"); H(10, 19, 17, "W");
    // neck and head
    const head = (x, y) => {
      // ears, long and upright
      P(x - 1, y - 7, "M"); V(x, y - 6, y - 3, "N"); V(x + 1, y - 4, y - 1, "N"); V(x + 2, y - 2, y - 1, "M");
      P(x + 6, y - 7, "M"); V(x + 5, y - 6, y - 1, "N"); V(x + 6, y - 6, y - 4, "M"); V(x + 4, y - 3, y - 1, "N"); V(x + 5, y - 4, y - 2, "s");
      H(x, x + 5, y, "N"); H(x, x + 6, y + 1, "N"); H(x, x + 8, y + 2, "N"); H(x, x + 8, y + 3, "N"); H(x, x + 8, y + 4, "N"); H(x + 1, x + 7, y + 5, "N");
      H(x + 6, x + 8, y + 2, "W"); H(x + 5, x + 9, y + 3, "W"); H(x + 5, x + 9, y + 4, "W"); H(x + 6, x + 8, y + 5, "W");
      P(x + 3, y + 1, "n"); P(x + 4, y + 1, "k"); P(x + 8, y + 3, "k");
    };
    if (down) {
      for (let i = 0; i <= 6; i++) H(19 + Math.floor(i / 2) + (i > 3 ? 1 : 0), 24 + Math.floor(i / 2), 11 + i, "N");
      head(23, 17 - (pose === "chew" ? 1 : 0));
      for (let i = 0; i <= 5; i++) P(21 + i, 10 + i, "M");
    } else {
      for (let i = 0; i <= 5; i++) H(18 + i, 24 + Math.floor(i / 2), 11 - i, "N");
      head(23, 7);
      for (let i = 0; i <= 5; i++) P(18 + i, 10 - i, "M");
    }
    // the blanket and the two baskets
    H(9, 19, 10, "u"); H(10, 18, 9, "u");
    for (const x of [7, 16]) { H(x, x + 6, 10, "X"); for (let y = 11; y <= 15; y++) for (let i = 0; i < 7; i++) P(x + i, y, (i + y) % 2 ? "Z" : "X"); H(x + 1, x + 5, 16, "X"); }
    H(8, 12, 9, "q"); H(17, 21, 9, "q");
  });
  return [0, 1, 2, 3, 4, 5, "eat", "chew"].map((p) => mk(p === 5 ? 1 : p));
}
const DONKEY = { stand: 5, eat: 6, chew: 7 };

// St Nicholas, 22 x 34, facing right: a tall white mitre banded in gold, a long white beard, a violet cope with gold bands over a white alb, a gold crook behind him. Frames: walk 0-3, jump 4, stand 5, give 6 (a gingerbread held out). hand: the near hand on his mitre (wind).
function bishopArt(hand) {
  const mk = (pose) => art(22, 34, (g, P, H, V) => {
    const f = typeof pose === "number" ? pose : 1;
    for (let y = 16; y <= 31; y++) {
      const hw = 5 + Math.floor((y - 16) / 5);
      H(10 - hw, 10 + hw, y, "P"); P(10 - hw, y, "Q"); if (y >= 22) H(9, 13, y, "n"); P(8, y, "G"); P(14, y, "G"); if (y === 31) H(10 - hw, 10 + hw, y, "G");
    }
    H(5, 9, 15, "P"); H(12, 15, 15, "P");
    if (pose !== 4) [[7, 13], [8, 12], [9, 11], [8, 12]][f].forEach((x) => { P(x, 32, "k"); P(x + 1, 32, "k"); P(x, 33, "k"); P(x + 1, 33, "k"); P(x + 2, 33, "k"); });
    // mitre
    P(11, 0, "G"); H(10, 12, 1, "n"); H(9, 13, 2, "n"); H(9, 13, 3, "n"); H(8, 14, 4, "n"); H(8, 14, 5, "n"); H(8, 14, 6, "n"); V(11, 1, 6, "G"); H(8, 14, 7, "G"); V(8, 8, 12, "w"); V(7, 9, 13, "G");
    // face
    H(9, 13, 8, "s"); H(9, 14, 9, "s"); H(9, 14, 10, "s"); P(12, 9, "k"); P(14, 10, "s"); P(9, 8, "n"); V(9, 9, 11, "n"); H(11, 13, 8, "w");
    // the long beard
    H(10, 15, 11, "n"); H(9, 15, 12, "n"); H(9, 15, 13, "n"); H(9, 15, 14, "w"); H(9, 14, 15, "n"); H(10, 14, 16, "n"); H(10, 14, 17, "w"); H(11, 13, 18, "n"); H(11, 13, 19, "n"); P(12, 20, "n"); P(13, 11, "w");
    // the crook in the far hand
    V(2, 6, 33, "G"); V(2, 2, 5, "G"); H(2, 4, 1, "G"); H(3, 4, 0, "G"); P(5, 1, "G"); P(5, 2, "G"); P(5, 3, "G"); P(4, 4, "G");
    H(3, 5, 17, "P"); H(3, 5, 18, "P"); P(2, 19, "s"); P(3, 19, "s");
    // the near arm
    if (pose === "give") { H(14, 17, 17, "P"); H(14, 17, 18, "P"); P(18, 18, "s"); H(17, 19, 13, "T"); P(18, 12, "T"); H(17, 19, 14, "I"); H(17, 19, 15, "T"); H(17, 19, 16, "T"); H(17, 19, 17, "T"); }
    else if (hand) { for (let i = 0; i < 6; i++) { P(16, 16 - i, "P"); P(17, 16 - i, "P"); } H(15, 16, 10, "P"); H(15, 16, 6, "s"); P(15, 7, "s"); P(16, 8, "P"); P(16, 9, "P"); }
    else { V(15, 16, 21, "P"); V(16, 17, 21, "P"); P(15, 22, "s"); P(16, 22, "s"); }
  });
  return [0, 1, 2, 3, 4, 5, "give"].map((p) => mk(p === 5 ? 1 : p));
}
const BISHOP = { stand: 5, give: 6 };
// The same bishop from the back, for the night: the mitre with its two lappets, the cope with a gold band down the middle, the crook. Frames: 0 still; hand: on the mitre (wind).
function backArt(hand) {
  return [art(22, 34, (g, P, H, V) => {
    P(11, 0, "G"); H(10, 12, 1, "n"); H(9, 13, 2, "n"); H(9, 13, 3, "n"); H(8, 14, 4, "n"); H(8, 14, 5, "n"); H(8, 14, 6, "n"); V(11, 1, 6, "G"); H(8, 14, 7, "G");
    H(9, 13, 8, "w"); H(9, 13, 9, "w"); H(9, 13, 10, "w"); P(8, 10, "n"); P(14, 10, "n"); H(7, 15, 11, "G");
    for (let y = 12; y <= 31; y++) { const hw = Math.min(8, 5 + Math.floor((y - 12) / 4)); H(11 - hw, 11 + hw, y, "P"); P(11 - hw, y, "Q"); P(11 + hw, y, "Q"); }
    H(8, 14, 12, "P"); V(11, 12, 31, "G"); H(4, 18, 31, "G"); V(9, 11, 17, "n"); V(13, 11, 17, "n"); P(9, 18, "G"); P(13, 18, "G");
    H(8, 9, 32, "k"); H(13, 14, 32, "k"); H(8, 9, 33, "k"); H(13, 14, 33, "k");
    V(2, 6, 33, "G"); V(2, 2, 5, "G"); H(2, 4, 1, "G"); H(3, 4, 0, "G"); P(5, 1, "G"); P(5, 2, "G"); P(5, 3, "G"); P(4, 4, "G"); P(2, 20, "s"); P(3, 20, "s");
    if (hand) { for (let i = 0; i < 8; i++) { P(17 - Math.floor(i / 3), 14 - i, "P"); P(18 - Math.floor(i / 3), 14 - i, "P"); } H(15, 16, 6, "s"); P(15, 5, "s"); }
  })];
}

// The child, 14 x 19, facing right: a red cap, a green scarf, a blue coat. Frames: walk 0-3, jump 4, stand 5, crouch 6, holding the gingerbread 7.
function kidArt() {
  const mk = (pose) => art(14, 19, (g, P, H, V) => {
    const f = typeof pose === "number" ? pose : 1, dy = pose === "crouch" ? 3 : 0;
    H(5, 8, dy, "r"); H(4, 9, dy + 1, "r"); H(4, 9, dy + 2, "r"); H(9, 10, dy + 2, "d");
    H(5, 9, dy + 3, "s"); H(5, 9, dy + 4, "s"); P(8, dy + 4, "k"); H(5, 9, dy + 5, "s"); V(4, dy + 3, dy + 5, "a"); H(4, 9, dy + 6, "e"); P(4, dy + 7, "e"); P(3, dy + 8, "e");
    for (let y = dy + 7; y <= (pose === "crouch" ? 15 : 13); y++) H(4, 9, y, "u");
    if (pose === "crouch") { H(3, 10, 16, "a"); H(3, 9, 17, "a"); H(8, 10, 18, "k"); H(3, 5, 18, "k"); P(10, 12, "u"); P(11, 13, "u"); P(12, 14, "s"); }
    else {
      const L = [[3, 9], [5, 8], [4, 8], [5, 7]][f];
      for (const x of pose === 4 ? [3, 9] : L) { V(x, 14, pose === 4 ? 15 : 17, "a"); V(x + 1, 14, pose === 4 ? 15 : 17, "a"); H(x, x + 2, pose === 4 ? 16 : 18, "k"); }
      if (pose === "hold") { H(10, 11, 8, "u"); P(12, 8, "s"); H(11, 13, 2, "T"); P(12, 1, "T"); H(11, 13, 3, "s"); H(11, 13, 4, "I"); H(11, 13, 5, "T"); H(11, 13, 6, "T"); H(11, 13, 7, "T"); }
      else { V(9, 8, 11, "v"); P(9, 12, "s"); }
    }
  });
  return [0, 1, 2, 3, 4, 5, "crouch", "hold"].map((p) => mk(p === 5 ? 1 : p));
}
const KID = { stand: 5, crouch: 6, hold: 7 };

// The things by the door. The house front, 22 x 32: frames door shut 0, open and lit 1; + 2 with the lamp lit; + 4 with snow.
function houseArt() {
  const mk = (open, lit, snow) => art(22, 32, (g, P, H, V) => {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 22; x++) P(x, y, snow && y < 2 ? "n" : (x + y * 2) % 4 ? "M" : "k");
    for (let y = 4; y < 30; y++) H(1, 20, y, "F");
    for (let y = 9; y < 30; y += 5) H(19, 20, y, "J");
    for (let y = 7; y < 30; y++) H(1, 17, y, "J");
    for (let y = 9; y < 30; y++) H(2, 16, y, open ? "H" : "R");
    if (open) { V(2, 9, 29, "R"); V(3, 9, 29, "R"); H(4, 16, 29, "X"); }
    else { for (const x of [6, 10, 13]) V(x, 10, 29, "a"); P(14, 20, "G"); P(15, 20, "G"); H(2, 16, 9, "a"); }
    H(17, 20, 11, "k"); V(19, 9, 10, "k"); for (let y = 12; y <= 15; y++) H(18, 20, y, lit ? "y" : "V"); H(18, 20, 16, "k");
    H(0, 21, 30, snow ? "n" : "J"); H(0, 21, 31, "M");
  });
  const list = [];
  for (const snow of [0, 1]) for (const lit of [0, 1]) for (const open of [0, 1]) list.push(mk(open, lit, snow));
  return list;
}
const houseFrame = (open, lit, snow) => (open ? 1 : 0) + (lit ? 2 : 0) + (snow ? 4 : 0);
// A pair of shoes, 17 x 7: two brown ankle shoes, toes to the right.
const SHOES = art(17, 7, (g, P, H, V) => { for (const x of [0, 9]) { H(x, x + 3, 0, "E"); H(x, x + 3, 1, "b"); H(x, x + 3, 2, "b"); P(x + 2, 1, "I"); H(x, x + 5, 3, "b"); H(x, x + 7, 4, "b"); H(x, x + 7, 5, "b"); P(x + 6, 4, "l"); H(x, x + 7, 6, "k"); } });
// The carrot, 15 x 7, its leaves at the right: frames plain, with a cap of snow.
const carrot = (snow) => art(15, 7, (g, P, H) => {
  H(3, 8, 1, "C"); H(1, 10, 2, "C"); H(0, 10, 3, "C"); H(1, 10, 4, "C"); H(4, 9, 5, "D"); P(4, 3, "D"); P(7, 2, "D"); P(8, 4, "D");
  H(11, 13, 3, "e"); P(11, 2, "e"); P(12, 1, "e"); P(13, 0, "e"); P(14, 1, "e"); P(11, 4, "e"); P(12, 5, "e"); P(13, 5, "e"); P(14, 3, "e"); P(13, 2, "e");
  if (snow) { H(3, 8, 0, "n"); H(2, 9, 1, "n"); H(3, 7, 2, "n"); P(2, 2, "g"); }
});
// A blue bowl, 11 x 7: frames heaped with oats, empty.
const bowl = (full) => art(11, 7, (g, P, H) => {
  if (full) { H(3, 7, 0, "q"); H(2, 8, 1, "q"); H(1, 9, 2, "q"); P(3, 1, "l"); P(6, 2, "l"); P(5, 0, "l"); } else H(1, 9, 2, "u");
  H(0, 10, 3, "g"); H(0, 10, 4, "v"); H(1, 9, 5, "v"); H(3, 7, 6, "u");
});
// A glass of milk, 7 x 10: frames plain, with a skin of ice.
const milk = (ice) => art(7, 10, (g, P, H, V) => {
  V(0, 0, 9, "h"); V(6, 0, 9, "h"); H(0, 6, 9, "h"); for (let y = 2; y <= 8; y++) H(1, 5, y, "n"); V(5, 3, 8, "w");
  if (ice) { H(1, 5, 2, "h"); P(2, 1, "h"); P(4, 2, "n"); P(5, 1, "h"); }
});
// The gingerbread bishop, 13 x 20: a mitre with an iced cross band, a face with a smile, an iced beard and crook.
const GINGER = art(13, 20, (g, P, H, V) => {
  P(7, 0, "I"); H(6, 8, 1, "T"); P(6, 1, "I"); P(8, 1, "I"); H(5, 9, 2, "T"); H(4, 10, 3, "T"); P(5, 2, "I"); P(9, 2, "I"); P(4, 3, "I"); P(10, 3, "I"); V(7, 1, 3, "I"); H(4, 10, 4, "I");
  H(5, 9, 5, "T"); H(4, 10, 6, "T"); H(4, 10, 7, "T"); P(6, 6, "k"); P(8, 6, "k"); P(6, 7, "I"); P(8, 7, "I");
  H(5, 9, 8, "I"); H(5, 9, 9, "I"); H(6, 8, 10, "I"); P(7, 11, "I");
  for (let y = 9; y <= 19; y++) { const hw = Math.min(5, 3 + Math.floor((y - 9) / 3)), x0 = 7 - hw, x1 = Math.min(12, 7 + hw); for (let x = x0; x <= x1; x++) if (g[y][x] === ".") P(x, y, "T"); P(x0, y, "E"); P(x1, y, "E"); }
  V(5, 11, 18, "I"); V(9, 11, 18, "I"); H(3, 11, 18, "I"); P(7, 13, "r"); P(7, 15, "r");
  V(1, 3, 17, "I"); P(2, 2, "I"); P(3, 3, "I"); P(3, 4, "I"); P(1, 2, "I"); P(2, 12, "T");
});
const ORANGE = art(9, 10, (g, P, H) => { P(4, 0, "a"); H(5, 6, 0, "e"); P(5, 1, "e"); H(3, 5, 2, "O"); H(1, 7, 3, "O"); H(0, 8, 4, "O"); H(0, 8, 5, "O"); H(0, 8, 6, "O"); H(1, 7, 7, "O"); H(1, 7, 8, "D"); H(3, 5, 9, "D"); P(2, 4, "I"); P(3, 4, "I"); P(2, 5, "I"); });
const PEEL = art(13, 6, (g, P, H) => { H(1, 3, 1, "O"); P(0, 2, "O"); H(0, 1, 3, "O"); H(1, 5, 4, "O"); H(4, 6, 3, "I"); H(8, 11, 2, "O"); P(12, 3, "O"); H(7, 9, 3, "O"); H(8, 12, 4, "O"); H(2, 4, 5, "D"); H(9, 11, 5, "D"); });
// The shoe rack, 19 x 16: two shelves with the shoes put back.
const RACK = art(19, 16, (g, P, H, V) => {
  V(0, 0, 15, "X"); V(18, 0, 15, "X"); H(0, 18, 7, "Z"); H(0, 18, 14, "Z");
  for (const [x, y, c, s] of [[2, 3, "b", "E"], [11, 3, "r", "d"], [2, 10, "r", "d"], [11, 10, "b", "E"]]) { H(x, x + 2, y, s); H(x, x + 2, y + 1, c); H(x, x + 4, y + 2, c); H(x, x + 5, y + 3, c); P(x + 4, y + 2, "l"); }
});
// A hoof print, 5 x 4, a horseshoe open behind; frames on bare ground, in snow.
const hoof = (c) => art(5, 4, (g, P, H) => { H(1, 3, 0, c); H(0, 4, 1, c); H(0, 1, 2, c); H(3, 4, 2, c); P(0, 3, c); P(4, 3, c); });
const HOOF = [hoof("a"), hoof("p")];

// The baker's window, 44 x 36: an awning, a lit shop, the baker behind the counter. Frames are built from (what is set out 0-3, brioche or gingerbread, the baker's arm up, snow).
function shopArt() {
  // a little gingerbread bishop, 7 x 11, and a little brioche man, 7 x 8, outlined
  const GB = ["...I...", "..ITI..", ".TTITT.", ".IIIII.", ".TkTkT.", ".IIIII.", "TTIIITT", "TTTITTT", "TTTITTT", "TTTTTTT", "IIIIIII"];
  const BR = ["..KKK..", "..kKk..", "..KKK..", "KKKKKKK", "..KKK..", "..KKK..", ".KK.KK.", ".KK.KK."];
  const bake = (g, P, rows, x, y, edge = "E") => rows.forEach((r, j) => [...r].forEach((c, i) => {
    if (c === ".") return;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if ((rows[j + dy] || "")[i + dx] === "." || !(rows[j + dy] || "")[i + dx]) P(x + i + dx, y + j + dy, edge);
    P(x + i, y + j, c);
  }));
  const mk = (n, brioche, up, snow) => art(44, 36, (g, P, H, V) => {
    for (let y = 0; y < 36; y++) H(1, 42, y, "R");
    for (let x = 0; x < 44; x++) { const c = Math.floor(x / 4) % 2 ? "n" : "r"; V(x, 1, 5, c); if (x % 4 === 1 || x % 4 === 2) P(x, 6, c); }
    H(0, 43, 0, snow ? "n" : "d"); if (snow) H(0, 43, 1, "n");
    for (let y = 8; y < 29; y++) H(3, 40, y, "H");
    H(3, 40, 20, "X");
    // the shelf: gingerbread (bishops), whatever is on the counter
    for (let i = 0; i < 3; i++) if (!brioche && i < n) bake(g, P, GB, 4 + i * 9, 9);
    // the baker
    H(32, 37, 9, "n"); H(31, 38, 10, "n"); H(31, 38, 11, "n"); H(32, 37, 12, "n"); H(32, 37, 13, "s"); H(32, 37, 14, "s"); P(33, 14, "k"); P(36, 14, "k"); H(32, 37, 15, "s"); H(33, 36, 16, "a");
    for (let y = 17; y < 28; y++) { H(30, 39, y, "v"); H(32, 37, y, "n"); }
    if (up) { V(29, 15, 20, "v"); P(29, 14, "s"); P(29, 13, "s"); V(40, 19, 24, "v"); } else { V(29, 18, 23, "v"); P(29, 24, "s"); V(40, 19, 24, "v"); }
    // the counter
    H(2, 41, 28, "Z"); H(2, 41, 29, "X"); for (let y = 30; y < 35; y++) H(3, 40, y, "b"); for (const x of [12, 21, 30]) V(x, 30, 34, "a"); H(2, 41, 35, "a");
    if (brioche) for (let i = 0; i < Math.min(n, 3); i++) bake(g, P, BR, 4 + i * 9, 20, "D");
    for (const x of [2, 3, 40, 41]) V(x, 8, 28, "a");
  });
  const list = [];
  for (const snow of [0, 1]) for (const up of [0, 1]) for (const brioche of [0, 1]) for (let n = 0; n <= 3; n++) list.push(mk(n, brioche, up, snow));
  return list;
}
const shopFrame = (n, brioche, up, snow) => n + 4 * (brioche ? 1 : 0) + 8 * (up ? 1 : 0) + 16 * (snow ? 1 : 0);

const kidFrames = kidArt();
const ART = {
  donkey: { frames: donkeyArt(), pal: SN_PAL },
  donkeySnow: { frames: snowTop(donkeyArt(), { rel: true, maxRow: 9 }), pal: SN_PAL, ring: false },
  bishop: { frames: bishopArt(false), pal: SN_PAL }, bishopWind: { frames: bishopArt(true), pal: SN_PAL },
  bishopSnow: { frames: snowTop(bishopArt(false), { rel: true, skip: "G" }), pal: SN_PAL, ring: false },
  back: { frames: backArt(false), pal: SN_PAL }, backWind: { frames: backArt(true), pal: SN_PAL },
  backSnow: { frames: snowTop(backArt(false), { rel: true, skip: "G" }), pal: SN_PAL, ring: false },
  kid: { frames: kidFrames, pal: SN_PAL },
  kidSnow: { frames: snowTop(kidFrames, { rel: true }), pal: SN_PAL, ring: false },
  kidShades: { frames: shadesOn(kidFrames, shadesAt([], true)), pal: SN_PAL, ring: false },
  house: { frames: houseArt(), pal: SN_PAL },
  shoes: { frames: [SHOES], pal: SN_PAL },
  carrot: { frames: [carrot(false), carrot(true)], pal: SN_PAL },
  bowl: { frames: [bowl(true), bowl(false)], pal: SN_PAL },
  milk: { frames: [milk(false), milk(true)], pal: SN_PAL },
  ginger: { frames: [GINGER], pal: SN_PAL },
  orange: { frames: [ORANGE], pal: SN_PAL },
  peel: { frames: [PEEL], pal: SN_PAL },
  rack: { frames: [RACK], pal: SN_PAL },
  hoof: { frames: HOOF, pal: SN_PAL, ring: false },
  shop: { frames: shopArt(), pal: SN_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
const SCENES = ["bakery", "set", "donkey", "found", "brioche", "visit", "home"];
// cell: 0 small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 night
const TABLE = {
  lead: ["bakery", "bakery", "bakery", "bakery", "set", "donkey"],
  day: ["donkey", "found", "brioche", "visit", "home", "home"],
};
function plan(ctx) {
  const scene = TABLE[ctx.part === "lead" ? "lead" : "day"][cell(ctx)];
  const w = weatherOf(ctx);
  // in the morning the child's find plays first, the baker's brioche after it
  return { scene, opener: scene === "brioche" ? "found" : null, lit: lampsLit(ctx), ...w };
}
function weatherOf(ctx) {
  const f = ctx.family;
  return { rain: f === "rain" || f === "storm", snow: f === "snow", ice: ctx.band === "freezing", wind: windOf(ctx) >= 2, storm: f === "storm" };
}

// Where things stand in the door's box (art px from its left edge, the door on the left): [x, width]. 146 px on screen: a tile card holds it. "by" is where a child stands, out past the carrot.
const BOX = { w: 73, h: 34 };
const GROUND = 8; // px of the box below the foot line: the hoof prints lie there, in front
const SPOT = { house: [0, 22], rack: [23, 19], milk: [22, 7], shoes: [29, 17], oats: [46, 11], carrot: [58, 15], ginger: [58, 13], orange: [64, 9], peel: [45, 13], inside: [1, 17], by: [66, 6] };
// The prints, [art px along, px below the foot line]: from the far end of the box to the door.
const PRINTS = [[66, 0], [57, 3], [48, 0], [39, 3], [30, 0], [21, 3]];
// What lies by the door in a scene (names of SPOT).
const ITEMS = {
  donkey: ["milk", "shoes", "oats", "carrot"],
  set: [], // laid one by one
  found: ["shoes", "oats", "ginger", "orange"], // the orange in front of the gingerbread, where the carrot was
  brioche: ["shoes", "oats", "ginger", "orange"],
  visit: [],
  home: ["rack", "peel"],
};

// ---- the door (a decoration): data { open, items: [names], full: the oats, trail }
function doorHtml(box) {
  const S = sprites(), d = box.data, ctx = box.ctx, w = weatherOf(ctx), lit = lampsLit(ctx), flip = d.side < 0;
  const X = (x, wd) => (flip ? BOX.w - x - wd : x) * 2;
  const put = (sp, f, x, y, name, o = {}) => frameHtml(sp, f, X(x, sp.w / 2 - 1) - 2, y, { flip, attrs: `data-sn="${name}"`, ...o });
  const floor = BOX.h * 2;
  let html = frameHtml(S.house, houseFrame(d.open || (w.rain && d.items.includes("shoes")), lit, w.snow), X(0, 22) - 2, floor - S.house.h, { flip, attrs: `data-sn="house" data-open="${d.open || (w.rain && d.items.includes("shoes")) ? 1 : 0}"` });
    if (lit) html += steadyGlowHtml(36, X(19, 1) + 1, floor - S.house.h + 28, { opacity: 0.6 });
  for (const name of d.items) {
    if (name === "shoes") {
      const x = w.rain ? SPOT.inside[0] : SPOT.shoes[0];
      html += frameHtml(S.shoes, 0, X(x, 17) - 2, floor - S.shoes.h - (w.rain ? 4 : 0), { flip, attrs: `data-sn="shoes" data-inside="${w.rain ? 1 : 0}"` });
    } else if (name === "rack") {
      const x = w.rain ? 2 : SPOT.rack[0];
      html += put(S.rack, 0, x, floor - S.rack.h - (w.rain ? 4 : 0), "rack");
    } else {
      const sp = S[name === "oats" ? "bowl" : name];
      const f = name === "oats" ? (d.full ? 0 : 1) : name === "carrot" ? (w.snow ? 1 : 0) : name === "milk" ? (w.ice ? 1 : 0) : 0;
      html += put(sp, f, SPOT[name][0], floor - sp.h, name, name === "oats" ? { attrs: `data-sn="oats" data-full="${d.full ? 1 : 0}"` } : {});
    }
  }
  if (d.trail) html += PRINTS.map(([x, y]) => frameHtml(S.hoof, w.snow ? 1 : 0, X(x, 5), floor - 4 + y, { flip, attrs: 'data-sn="print"' })).join("");
  return html;
}
function door(run, data) {
  if (run.snShop && !run.snKeepShop) { DECOR.retire(run.snShop); run.snShop = undefined; }
  if (propLive(run.snDoor)) { Object.assign(run.snDoor.data, data); DECOR.redraw(run.snDoor); return run.snDoor; }
  run.snDoor = run.decorate({
    id: "door", zone: "top-left", w: BOX.w * 2, h: BOX.h * 2 + GROUND - 2, inset: 10, sink: GROUND, data: { open: false, items: [], full: true, trail: false, side: 1, ...data },
    pick: (cards) => {
      let c = cards.find((k) => k.el === run.snCard);
      // a card with room beside the door for the figures, else one that holds the door
      for (const more of [130, 60, 0]) if (!c) c = pickCard(cards, BOX.w * 2 + more, { room: 72, tall: 64, avoid: [run.snShopCard] });
      run.snCard = c ? c.el : null;
      return c ? [c] : [];
    },
    draw: (box) => { box.el.innerHTML = doorHtml(box); },
    grow: (box) => settleIn(run, box),
    leave: fadeOut,
  });
  return run.snDoor;
}
// The door set out for a scene: the box, the leg of its card and the open side. null without a card.
async function atDoor(run, data) {
  const d = door(run, data);
  for (let t = 0; propLive(d) && !firstBox(d) && t < 1500; t += 100) if (!(await run.sleep(100))) return false;
  const on = propLive(d) && firstBox(d) ? propLeg(run, d, 66) : null;
  if (!on || !on.box) return null;
  const box = on.box, c = box.card, side = c.r - (box.x + box.w) >= box.x - c.l ? 1 : -1;
  if (d.data.side !== side) { d.data.side = side; DECOR.redraw(d); }
  // the page x of a spot's centre, and of a distance out from the box's open edge
  const at = (name) => { const [x, wd] = SPOT[name], mid = (x + wd / 2) * 2; return side > 0 ? box.x + mid : box.x + box.w - mid; };
  const inward = (x) => Math.min(c.r - 14, Math.max(c.l + 14, x));
  return { d, box, side, at, leg: { ...on.leg, x0: c.l + 14, x1: c.r - 14 }, inward, far: side > 0 ? c.r - 26 : c.l + 26 };
}
const lay = (run, data) => { const d = propLive(run.snDoor); if (d) { Object.assign(d.data, data); DECOR.redraw(d); } };

// ---- the figures, dressed for the weather
const UMB_AT = [-6, -16];
function dressKid(run, a, look) { LOOKS.dress(run, a.el, look, { umbrella: UMB_AT, strips: { snow: sprites().kidSnow, shades: sprites().kidShades }, glow: 80, mouth: [6, 10], brow: [6, 8] }); }
// The bishop takes no umbrella and no dark glasses: snow on his mitre and shoulders, his breath in the cold.
function dressBishop(run, a, look, sp) { if (look.acc === "snow") run.wear(a.el, sp, null, null, "snow"); if (look.breath) follow(run, a.el, breather(run, [8, 20], { every: 1500 }), 150); }
function dressDonkey(run, a, look) { if (look.acc === "snow") run.wear(a.el, sprites().donkeySnow, null, null, "snow"); if (look.breath) follow(run, a.el, breather(run, [30, 16], { every: 1100 }), 150); }
const speedOf = (look, v) => (look.hurry ? v * LOOKS.HURRY : v);

// Without a card with room: the figures walk the bottom edge.
async function along(run, ctx, who) {
  const S = sprites(), look = LOOKS.of(ctx), side = (run.snSide = -(run.snSide || -1));
  return castPass(run, { side, legs: null }, async (C) => {
    const go = who.map((kind, i) => {
      const sp = S[kind], a = C.actor(sp, kind, { speed: speedOf(look, 60) });
      if (kind === "donkey") dressDonkey(run, a, look); else if (kind === "bishop") dressBishop(run, a, look, S.bishopSnow); else dressKid(run, a, look);
      return C.wait(i * 900).then((ok) => ok && C.stroll(a, side, 9000));
    });
    await Promise.all(go);
  });
}

// The donkey's shake in the rain: a quick shiver and a few drops.
async function shake(run, C, a) {
  const sq = a.el.querySelector(".sq") || a.el;
  puff(run, a.x, a.y - 30, { n: 8, spread: 30, colour: "#9ad0ff" });
  return C.move(sq, [0, -3, 3, -3, 3, -2, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), 700);
}

const SCENE = {};
// The eve's night (and the small hours of the 6th): the donkey comes, eats the carrot and then the oats; the bishop waits a step behind, seen from the back.
SCENE.donkey = async (run, ctx, p) => {
  const G = await atDoor(run, { open: false, items: ITEMS.donkey, full: true, trail: p.snow });
  if (G === false) return;
  if (!G) return along(run, ctx, ["donkey"]);
  const S = sprites(), look = LOOKS.of(ctx), { side, leg } = G, dir = -side;
  await castPass(run, { side, legs: [leg], stand: DONKEY.stand }, async (C) => {
    const donkey = C.actor(S.donkey, "donkey", { speed: speedOf(look, 55), cycle: 560 });
    dressDonkey(run, donkey, look);
    const mouth = 28; // how far ahead of its middle the lowered muzzle is
    const atCarrot = G.inward(G.at("carrot") + side * mouth), atOats = G.inward(G.at("oats") + side * mouth);
    if (!(await C.drop(donkey, leg, G.far, dir)) || !(await C.walk(donkey, leg, atCarrot))) return;
    if (p.rain && !(await shake(run, C, donkey))) return;
    const bishop = C.actor(p.wind ? S.backWind : S.back, "bishop");
    dressBishop(run, bishop, look, S.backSnow);
    await routeStepIn({ C, L: leg }, bishop, G.inward(atCarrot + side * 62), dir, 1200, leg.y, 0);
    if (!(await C.hold([[donkey, [DONKEY.eat, DONKEY.chew], dir]], 2200, 300))) return;
    lay(run, { items: d0(G, "carrot") });
    if (!(await C.hold([[donkey, [DONKEY.eat, DONKEY.chew], dir]], 900, 300))) return;
    if (!(await C.walk(donkey, leg, atOats))) return;
    if (!(await C.hold([[donkey, [DONKEY.eat, DONKEY.chew], dir]], 2000, 300))) return;
    lay(run, { full: false });
    if (!(await C.hold([[donkey, DONKEY.stand, dir]], 1500))) return;
    await routeStepOut({ C, L: leg }, bishop, side, 20);
    if (!(await C.walk(donkey, leg, G.far))) return;
    await C.exit(donkey, side);
  });
};
const d0 = (G, name) => G.d.data.items.filter((n) => n !== name);

// The eve at dusk: the child comes out and sets the shoes, the milk, the oats and the carrot by the door.
SCENE.set = async (run, ctx, p) => {
  const G = await atDoor(run, { open: false, items: [], full: true, trail: false });
  if (G === false) return;
  if (!G) return along(run, ctx, ["kid"]);
  const S = sprites(), look = LOOKS.of(ctx), { side, leg } = G;
  await castPass(run, { side, legs: [leg], stand: KID.stand }, async (C) => {
    const kid = C.actor(S.kid, "kid", { speed: speedOf(look, 45) });
    dressKid(run, kid, look);
    lay(run, { open: true });
    const home = G.inward(G.at("house"));
    await routeStepIn({ C, L: leg }, kid, home, side, 600, leg.y, KID.stand);
    for (const name of ["shoes", "milk", "oats", "carrot"]) {
      if (!(await C.walk(kid, leg, G.inward(G.at(name) - side * 14))) || !(await C.hold([[kid, KID.crouch, side]], 800))) return;
      lay(run, { items: [...G.d.data.items, name] });
      if (!(await C.hold([[kid, KID.crouch, side]], 350))) return;
    }
    if (!(await C.walk(kid, leg, G.inward(G.at("by") + side * 6))) || !(await C.hold([[kid, KID.stand, side]], 1800))) return;
    if (!(await C.walk(kid, leg, home))) return;
    await C.move(kid.el, [{ ...C.at(kid, kid.x, kid.y), opacity: 1 }, { ...C.at(kid, kid.x, kid.y), opacity: 0 }], 500);
    lay(run, { open: false });
    await C.wait(2500);
  });
};

// The 6th, dawn and morning: a gingerbread bishop and an orange where the carrot was, the bowl empty; the child finds them.
SCENE.found = async (run, ctx) => {
  const G = await atDoor(run, { open: false, items: ITEMS.found, full: false, trail: false });
  if (G === false) return;
  if (!G) return along(run, ctx, ["kid"]);
  const S = sprites(), look = LOOKS.of(ctx), { side, leg } = G;
  await castPass(run, { side, legs: [leg], stand: KID.stand }, async (C) => {
    const kid = C.actor(S.kid, "kid", { speed: speedOf(look, 50) });
    dressKid(run, kid, look);
    lay(run, { open: true });
    const home = G.inward(G.at("house")), spot = G.inward(G.at("ginger") - side * 18);
    await routeStepIn({ C, L: leg }, kid, home, side, 600, leg.y, KID.stand);
    if (!(await C.hold([[kid, KID.stand, side]], 1200))) return;
    if (!(await C.walk(kid, leg, spot)) || !(await C.hold([[kid, KID.crouch, side]], 900))) return;
    lay(run, { items: d0(G, "ginger") });
    if (!(await C.hold([[kid, KID.hold, side]], 3200))) return;
    lay(run, { items: ITEMS.found });
    if (!(await C.hold([[kid, KID.crouch, side]], 500)) || !(await C.walk(kid, leg, home))) return;
    await C.move(kid.el, [{ ...C.at(kid, kid.x, kid.y), opacity: 1 }, { ...C.at(kid, kid.x, kid.y), opacity: 0 }], 500);
    lay(run, { open: false });
    await C.wait(1500);
  });
};

// The 6th, afternoon: St Nicholas and his donkey come to the door; he gives the child a gingerbread and walks on.
SCENE.visit = async (run, ctx, p) => {
  const G = await atDoor(run, { open: false, items: [], full: true, trail: false });
  if (G === false) return;
  if (!G) return along(run, ctx, ["bishop", "donkey"]);
  const S = sprites(), look = LOOKS.of(ctx), { side, leg } = G, dir = -side;
  await castPass(run, { side, legs: [leg], stand: BISHOP.stand }, async (C) => {
    const bishop = C.actor(p.wind ? S.bishopWind : S.bishop, "bishop", { speed: speedOf(look, 42), cycle: 640 });
    dressBishop(run, bishop, look, S.bishopSnow);
    const donkey = C.actor(S.donkey, "donkey", { speed: speedOf(look, 42), cycle: 640 });
    dressDonkey(run, donkey, look);
    const kid = C.actor(S.kid, "kid");
    dressKid(run, kid, look);
    lay(run, { open: true });
    const kidX = G.inward(G.at("house") + side * 8), bx = G.inward(kidX + side * 48), dx = G.inward(bx + side * 58);
    await routeStepIn({ C, L: leg }, kid, kidX, side, 700, leg.y, KID.stand);
    const first = C.drop(bishop, leg, G.far, dir).then((ok) => ok && C.walk(bishop, leg, bx));
    if (!(await C.wait(1100))) return;
    if (!(await C.drop(donkey, leg, G.far, dir)) || !(await C.walk(donkey, leg, dx)) || !(await first)) return;
    if (p.rain && !(await shake(run, C, donkey))) return;
    if (!(await C.hold([[bishop, BISHOP.give, dir], [kid, KID.stand, side], [donkey, DONKEY.stand, dir]], 1800))) return;
    if (!(await C.hold([[bishop, BISHOP.stand, dir], [kid, KID.hold, side], [donkey, DONKEY.stand, dir]], 1800))) return;
    const on = C.walk(donkey, leg, G.far).then((ok) => ok && C.exit(donkey, side));
    if (!(await C.wait(500))) return;
    if (!(await C.walk(bishop, leg, G.far))) return;
    await C.exit(bishop, side);
    await on;
    await C.hold([[kid, KID.hold, side]], 900);
    await routeStepOut({ C, L: leg }, kid, dir, 8);
    lay(run, { open: false });
  });
};

// The 6th from dusk: the shoes back on their rack, orange peel, hoof prints by the door; the child looks at the prints.
SCENE.home = async (run, ctx) => {
  const G = await atDoor(run, { open: false, items: ITEMS.home, full: false, trail: true });
  if (G === false) return;
  if (!G) return along(run, ctx, ["kid"]);
  const S = sprites(), look = LOOKS.of(ctx), { side, leg } = G;
  await castPass(run, { side, legs: [leg], stand: KID.stand }, async (C) => {
    const kid = C.actor(S.kid, "kid", { speed: speedOf(look, 40) });
    dressKid(run, kid, look);
    if (!(await C.wait(1500))) return;
    lay(run, { open: true });
    const home = G.inward(G.at("house"));
    await routeStepIn({ C, L: leg }, kid, home, side, 600, leg.y, KID.stand);
    if (!(await C.walk(kid, leg, G.inward(G.at("carrot")))) || !(await C.hold([[kid, KID.crouch, side]], 1800))) return;
    if (!(await C.hold([[kid, KID.stand, side]], 2000)) || !(await C.walk(kid, leg, home))) return;
    await C.move(kid.el, [{ ...C.at(kid, kid.x, kid.y), opacity: 1 }, { ...C.at(kid, kid.x, kid.y), opacity: 0 }], 500);
    lay(run, { open: false });
    await C.wait(3000);
  });
};

// ---- the baker's window (a decoration): data { n: what is set out, brioche, up }
function shop(run, data) {
  if (propLive(run.snShop)) { Object.assign(run.snShop.data, data); DECOR.redraw(run.snShop); return run.snShop; }
  run.snShop = run.decorate({
    id: "shop", zone: "top-right", w: 92, h: 74, inset: 12, sink: 2, data: { n: 0, brioche: false, up: false, ...data },
    pick: (cards) => {
      let c = cards.find((k) => k.el === run.snShopCard);
      if (!c) c = pickCard(cards, 120, { room: 76, tall: 72, avoid: [run.snCard] }) || pickCard(cards, 120, { room: 76, tall: 72 });
      run.snShopCard = c ? c.el : null;
      return c ? [c] : [];
    },
    draw: (box) => {
      const S = sprites(), d = box.data, snow = box.ctx.family === "snow";
      box.el.innerHTML = (lampsLit(box.ctx) ? steadyGlowHtml(150, 46, 40, { opacity: 0.45 }) : "") + frameHtml(S.shop, shopFrame(d.n, d.brioche, d.up, snow), 0, 74 - S.shop.h, { attrs: `data-sn="shop" data-n="${d.n}" data-brioche="${d.brioche ? 1 : 0}"` });
    },
    grow: (box) => settleIn(run, box),
    leave: fadeOut,
  });
  return run.snShop;
}
// The baker reaches and sets out one more, `count` times. → false once the run ended.
async function setOut(run, brioche, count) {
  const d = run.snShop;
  for (let n = 1; n <= count; n++) {
    if (!(await run.sleep(1300))) return false;
    if (propLive(d)) { d.data.up = true; DECOR.redraw(d); }
    if (!(await run.sleep(500))) return false;
    if (propLive(d)) { d.data.up = false; d.data.n = n; DECOR.redraw(d); }
  }
  return run.sleep(3500);
}
// The window on a card, else (no card holds it) the child walks the bottom edge.
async function atShop(run, ctx, brioche) {
  const d = shop(run, { n: 0, brioche, up: false });
  for (let t = 0; propLive(d) && !firstBox(d) && t < 1500; t += 100) if (!(await run.sleep(100))) return false;
  if (!propLive(d) || !firstBox(d)) return along(run, ctx, ["kid"]);
  return setOut(run, brioche, 3);
}
SCENE.bakery = async (run, ctx) => {
  if (run.snDoor) { DECOR.retire(run.snDoor); run.snDoor = undefined; }
  await atShop(run, ctx, false);
};
SCENE.brioche = async (run, ctx) => {
  run.snKeepShop = true;
  await atShop(run, ctx, true);
};

async function play(run, ctx) {
  const p = plan(ctx);
  run.snPass = (run.snPass || 0) + 1;
  if (!(await run.settle(1500))) return;
  run.snKeepShop = p.scene === "brioche";
  // in the morning: the find, then the baker, turn about
  const scene = p.opener && run.snPass % 2 ? p.opener : p.scene;
  await SCENE[scene](run, ctx, p);
  await run.sleep(600);
}

defineSeason({
  id: "saint-nicolas-fr",
  name: "Saint-Nicolas",
  since: "0.3.4",
  aka: ["La Saint-Nicolas", "Nikloos"],
  cultures: ["france"],
  date: DATE.fixed(12, 6),
  region: ["Grand Est", "Hauts-de-France"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: { part: "day", decor: { name: "the door", id: "door", min: 1 } },
  internals: { ART, SCENES, TABLE, BOX, GROUND, SPOT, ITEMS, PRINTS, plan, weatherOf, houseFrame, shopFrame },
});
