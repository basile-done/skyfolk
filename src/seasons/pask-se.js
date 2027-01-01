// pask-se: Påsk, Easter in Sweden, Maundy Thursday to Easter Monday (children as påskkärringar, Easter witches, go to a door with drawings and are given sweets for their coffee pot; Good Friday is still; feathers are tied on birch twigs, eggs filled with sweets are given, an egg is hidden, a hen leads her chicks)
//
// The witches are three children at play: headscarf, shawl, apron, long
// skirt, two red spots. Never a hag: no hooked nose, black dress, pointed
// hat, cat or broom. No church, cross or passion; no hare; nobody drinks;
// Good Friday is still. The hosts, the hen and her chicks, the hours and
// the weather are the show's own.
//
// sceneOf(ctx) gives the scenes of a part of the day in their order; two of
// them take turns (diaryOf). The feathers are kept for the date.

// ---- art: colours
const PK_PAL = {
  ...PAL,
  m: "#7a2a2a", S: "#a9693f", f: "#f1d27a", i: "#c9ced4", I: "#8c94a3", M: "#3c7f5a", G: "#d8d2c4", C: "#8d8a3c", c: "#c3bf66", p: "#e2708a", z: "#2f6fe0", q: "#c0763a", K: "#8d6a4c", o: "#33201f",
  j: "#f0b070", Q: "#a85a28", x: "#9c3b2e", X: "#4a4f63", t: "#8b9099", D: "#3f6b4a", F: "#f2efe6", h: "#a8483a", L: "#ffd76a", E: "#f08a2e", P: "#e2708a",
};
// ---- art: people. 14 px wide, facing right, the face to the front.
const WALK0 = 0, JUMP = 4, SLIP = 5, STAND = 6, REACH = 7, HIGH = 8, CURTSY = 9, CROUCH = 10, FACE = 11, CLAP = 12, SHADE = 13, TILT = 14,
  NOD = 15, DRAWA = 16, DRAWB = 17, LOW = 18, SCARF = 19, KNOCK = 20, HOLD = 21, UP = 22, EAT = 23, NOSE = 24, NOSEUP = 25, CLAPB = 26,
  SHW = 27, CRW = 29, BOTH = 31, NOSEA = 32, NOSEB = 33, BACK = 99, LIFT = 34; // BACK: the other hand at rest, for a thing moved to it
// who: H rows (height), head kind, body kind, the colours of its letters
const PEOPLE = {
  tallW: { H: 15, head: "scarf", body: "witch", pal: { s: "#a9693f", H: "#d63a33", W: "#3f8a5a", J: "#5a3f6a", A: "#f6f6f2", T: "#3f8a5a" } },
  boyW: { H: 13, head: "scarf", body: "witch", pal: { H: "#2d5ea8", W: "#c4463c", J: "#6a4a2a", A: "#f1e6c8", T: "#c4463c" }, freckles: true },
  smallW: { H: 11, head: "scarf", body: "witch", pal: { H: "#f2c443", W: "#4f7fc4", J: "#8a3f4a", A: "#f6f6f2", T: "#4f7fc4" }, curls: true },
  tallP: { H: 15, head: "long", body: "plain", pal: { s: "#a9693f", h: "#2a2020", T: "#d63a33", J: "#3b4459" } },
  boyP: { H: 13, head: "short", body: "plain", pal: { h: "#8b5a2e", T: "#2d5ea8", J: "#5a4a3a" }, freckles: true },
  smallP: { H: 11, head: "curls", body: "plain", pal: { h: "#f1d27a", T: "#f2c443", J: "#6a7fa8" } },
  oldman: { H: 17, head: "old", body: "vest", pal: { h: "#c9ced4", W: "#6a4a2a", A: "#f6f6f2", T: "#f6f6f2", J: "#4a4f63" } },
  woman: { H: 17, head: "towel", body: "dress", pal: { n: "#e8f2ff", T: "#4f9a9a", J: "#4f9a9a", A: "#f6f6f2" } },
  mother: { H: 17, head: "bun", body: "dress", pal: { h: "#7a4a2a", T: "#8b9099", J: "#8b9099", A: "#8b9099" } },
  gramps: { H: 17, head: "old", body: "plain", pal: { h: "#c9ced4", T: "#7a5433", J: "#4a4f63" } },
};
const HEADS = {
  scarf: ["..HHHH..", ".HHHHHH.", "HHssssHH", "HskssksH", "HrssssrH", ".HsmmsH."],
  long: ["..hhhh..", ".hhhhhh.", "hhsssshh", "hskssksh", "hrssssrh".replace(/r/g, "s"), "h.smms.h"],
  short: ["..hhhh..", ".hhhhhh.", ".hsssss.", ".skssks.", ".ssssss.", "..smms.."],
  curls: ["..h.h.h.", ".hhhhhh.", "hhsssshh", "hskssksh", "hhsssshh", "h.smms.h"],
  old: ["...ss...", "..ssss..", "hssssssh", "hskssksh", ".shhhhs.", "..smms.."],
  towel: ["..nnnn..", ".nnnnnn.", ".nnssnn.", ".skssks.", ".ssssss.", "..smms.."],
  bun: ["...hhh..", ".hhhhhh.", "hhsssshh", "hskssksh", ".ssssss.", "..smms.."],
};
// One frame: who, pose, o { cape, cold, hot, flap (-1 | 1) }.
function figure(who, pose, o = {}) {
  const P = PEOPLE[who], H = P.H, g = grid(14, H), [p, hr] = pen(g), witch = P.body === "witch", hand = o.cold ? "M" : "s";
  const squat = H <= 11 && (pose === CROUCH || pose === CRW || pose === CRW + 1);
  const drop = squat ? 1 : pose === CURTSY ? 2 : pose === CROUCH || pose === CRW || pose === CRW + 1 ? 3 : 0;
  const bt = 6 + drop, n = H - bt, walk = pose < 4 ? pose : pose === SHW || pose === CRW ? 1 : pose === SHW + 1 || pose === CRW + 1 ? 3 : -1;
  // the legs and shoes
  const lx = walk === 1 ? [3, 9] : walk === 3 ? [5, 7] : [4, 8], last = H - 1;
  const skirt = witch || P.body === "dress";
  if (squat) {
    // trunk upright, the thighs level to the knees, both shoes under them
    const top = witch ? "W" : "T", legs = "J", step = pose === CRW ? 1 : pose === CRW + 1 ? -1 : 0;
    hr(3, 7, 7, top); hr(3, 7, 8, top); hr(3, 12, 9, legs); hr(11, 12, 7, legs); hr(11, 12, 8, legs);
    hr(11 + step, 12 + step, 10, "b"); hr(5 - step, 6 - step, 10, "b");
    p(8, 8, o.cape ? "C" : top); p(9, 8, o.hot ? "s" : top); p(10, 8, hand);
    if (witch) { hr(6, 7, 8, "A"); p(5, 9, "A"); hr(5, 6, 7, "H"); }
  } else for (let i = 0; i < n - 1; i++) {
    const y = bt + i;
    if (skirt) {
      const wide = drop ? i >= n - 3 : i === n - 2 && walk === 1;
      if (i < 3) hr(4, 9, y, witch ? "W" : "T");
      else if (!(o.cold && i === n - 2)) { hr(wide ? 2 : 3, wide ? 11 : 10, y, "J"); }
      else for (const x of lx) hr(x, x + 1, y, "G");
    } else if (i < 3 || (H > 13 && i < 5)) hr(4, 9, y, "T");
    else for (const x of lx) hr(x, x + 1, y, o.cold && i === n - 2 ? "G" : "J");
  }
  if (!squat) for (const x of lx) hr(x, x + 1, last, "b");
  if (drop && !skirt && !squat) hr(3, 10, last - 1, "J");
  if (witch && !squat) {
    hr(3, 10, bt + 1, "W"); hr(6, 7, bt, "H");
    for (let y = bt + 2; y < H - 2; y++) hr(5, 8, y, "A");
    hr(6, 7, bt + 2, "W");
  }
  if (P.body === "vest") for (let y = bt; y < bt + 5; y++) { hr(4, 5, y, "W"); hr(8, 9, y, "W"); }
  if (P.body === "plain" && !drop) hr(5, 8, bt, "T");
  if (o.hot && witch) { hr(3, 10, bt, "A"); hr(4, 9, bt + 1, "A"); hr(6, 7, bt, "H"); hr(3, 10, bt + 2, "W"); p(2, bt + 3, "W"); }
  if (o.cape) { for (let i = 0; i < 3; i++) hr(i ? 2 : 3, i ? 11 : 10, bt + i, "C"); p(4, bt + 1, "c"); p(4, bt + 2, "c"); hr(6, 7, bt, witch ? "H" : "C"); }
  // the head
  const hy = pose === NOD ? drop + 1 : drop, hx = squat ? 2 : pose === TILT ? 4 : 3;
  let head = HEADS[P.head].slice();
  if (pose === SCARF && P.head === "scarf") { head[2] = head[3] = "HHHHHHHH"; }
  if (pose === UP) head = [head[0], head[1], head[3], head[4], head[2].replace(/[^.]/g, "s"), head[5]];
  head.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") p(hx + x, hy + y, ch === "s" && P.pal.s ? "s" : ch); }));
  if (P.freckles && pose !== SCARF && pose !== UP) { p(hx + 2, hy + 4, "q"); p(hx + 5, hy + 4, "q"); }
  if (witch && pose !== UP) { p(hx + 1, hy + 4, "r"); p(hx + 6, hy + 4, "r"); }
  if (pose === FACE) { p(hx + 3, hy + 4, "m"); p(hx + 4, hy + 4, "m"); }
  if (pose === NOSE || pose === NOSEUP || pose === NOSEA || pose === NOSEB) { p(hx + 3, hy + 4, "z"); p(hx + 4, hy + 4, "z"); }
  if (pose === DRAWB || pose === NOSEB) { p(hx + 4, hy + 6, "p"); p(hx + 4, hy + 5, "p"); p(hx + 5, hy + 6, "p"); }
  if (o.flap && !squat) {
    const c = witch ? "H" : P.head === "long" || P.head === "curls" ? "h" : "T", a = o.flap < 0 ? (x) => x : (x) => 13 - x;
    p(a(3), hy + 5, c); p(a(2), hy + 5, c); p(a(1), hy + 6, c); p(a(0), hy + 6, c); // from the knot, below the head
    p(a(2), bt + 2, witch ? "W" : "T"); p(a(1), bt + 3, witch ? "W" : "T"); if (witch) p(a(2), bt + 4, "A");
  }
  // the arms: every one is a shoulder, a sleeve and a hand
  const sleeve = o.cape ? "C" : "T", y = bt + 1, len = H >= 15 ? 3 : 2;
  const arm = (side, pts, hands) => {
    const m = side < 0 ? (x) => 13 - x : (x) => x;
    pts.forEach(([x, dy], i) => p(m(x), y + dy, i && o.hot ? "s" : sleeve));
    hands.forEach(([x, dy]) => p(m(x), y + dy, hand));
  };
  const rest = (side) => arm(side, Array.from({ length: len }, (_, i) => [11, i]), [[11, len]]);
  const both = (pts, hands) => { arm(1, pts, hands); arm(-1, pts, hands); };
  const front = (pts, hands) => { rest(-1); arm(1, pts, hands); };
  if (squat) return out(g);
  if (pose === REACH || pose === DRAWB) front([[11, 0], [12, 0]], [[13, 0]]);
  else if (pose === HIGH || pose === DRAWA || pose === NOSEA) front([[11, -1], [12, -2], [12, -3]], [[13, -4]]);
  else if (pose === KNOCK) front([[11, -1], [12, -2]], [[13, -2]]);
  else if (pose === LOW || pose === NOSEB) front([[11, 1], [12, 2]], [[12, 3]]);
  else if (pose === FACE) both([[11, 0], [12, -1], [12, -2]], [[11, -3], [11, -4]]);
  else if (pose === CLAP) both([[11, 0], [12, 0]], [[13, 0], [13, -1]]);
  else if (pose === CLAPB) both([[11, 0]], [[7, 0]]);
  else if (pose === CURTSY) both([[11, 0], [12, 1]], [[13, 2]]);
  else if (pose === SHADE || pose === UP || pose === SHW || pose === SHW + 1) front([[11, -1], [12, -2], [12, -3], [11, -4]], [[10, -5], [9, -5]]);
  else if (pose === HOLD) both([[11, 0], [11, 1]], [[10, 1], [9, 1]]);
  else if (pose === EAT) front([[11, 0], [11, -1]], [[9, -1], [10, -1]]);
  else if (pose === NOSEUP) both([[11, -1], [12, -2], [12, -3], [12, -4]], [[12, -5]]);
  else if (pose === LIFT) both([[11, -1], [12, -2], [12, -3], [12, -4]], [[12, -5]]);
  else if (pose === BOTH) { arm(1, [[11, 0], [12, 0]], [[13, 0]]); arm(1, [[8, 3], [9, 3], [10, 3], [11, 3], [12, 3]], [[13, 3]]); }
  else both(Array.from({ length: len }, (_, i) => [11, i]), [[11, len]]);
  return out(g);
}
const POSES = 35;
const sheetRows = (who, o) => Array.from({ length: POSES }, (_, i) => figure(who, i, o));
// Every sheet by its key "who", "who.cape", "who.coldL", … (L: the wind
// blows out to the sprite's left, R: its right), and its snow strip.
const VARIANTS = ["", "cape", "cold", "capecold", "hot", "capehot"];
const keyOf = (who, v, flap) => { const t = v + (flap < 0 ? "L" : flap > 0 ? "R" : ""); return t ? `${who}.${t}` : who; };
const PK = (frames, pal = PK_PAL, o = {}) => ({ frames, pal, ...o });
const SHEETS = {};
for (const who of Object.keys(PEOPLE)) {
  for (const v of VARIANTS) {
    for (const flap of [0, -1, 1]) {
      const o = { cape: v.includes("cape"), cold: v.includes("cold"), hot: v.includes("hot"), flap };
      const pal = { ...PK_PAL, M: "#c4463c", ...PEOPLE[who].pal };
      let rows = null;
      const frames = () => rows || (rows = sheetRows(who, o));
      const key = keyOf(who, v, flap);
      SHEETS[key] = { who, frames, pal };
    }
  }
}

// ---- art: things
// the copper pot, open at the top and seen a little from above: empty, with
// one or two sweets, and full
const POT_BODY = ["k.kjjjjjkQQ", "k.jQQQQQQ..", "k.jjQQQQ...", ".kjjQQQQ...", "..jQQQQQQ..", "...kkkkk..."];
const POTS = [
  ["...jjjjj...", "..joooooj..", "..joooooj.Q"], ["...jjjjj...", "..joooooj..", "..joruooj.Q"],
  ["...jjjjj...", "..joooooj..", "..jepruej.Q"], ["...ru.ep...", "..jeprueuj.", "..jrueprj.Q"],
].map((m) => [...m, ...POT_BODY]);
const DRAWING = ["iiiiiii", "iyywwwi", "iyywuui", "iwwrrui", "ieeeeei", "iiiiiii"];
const DRAWING_DOWN = DRAWING.slice().reverse();
// small and wrapped: a round middle, a thin twist and a flared end each side
const SWEET = (c) => [`${c}.${c}${c}.${c}`, `${c}${c}w${c}${c}${c}`, `${c}.${c}${c}.${c}`];
const SWEETS = ["r", "u", "e", "E", "p"].map(SWEET);
// a hand laid over a thing that two people, or two hands, hold
const HAND = ["ss", "ss"];
// the cardboard egg with a red rooster (comb, beak, green tail, legs), and its top half (hidden behind an edge)
const EGG = ["..ryryyyyy..", ".yrrryyyyDD.", "yQrkryyyDDyD", "yyyrryyyDDyy", "yyyrrrrrDDyy", ".yyyrrrrryy.", "...ybyybyy.."];
const EGG_TOP = EGG.slice(0, 4);
// the big one, 16 rows standing on its foot: the lid, the sweets, the bottom half with the rooster; 0 shut, 1 a crack, 2 open
const LID = ["...ryryyyy....", "..yrrryyyyDD.."];
const BOTTOM = [".yQrkryyyDDyD.", "yyyyrryyyDDyyy", "yyyyrrrrrDDyyy", ".yyyyrrrrryyy.", "...yybyybyyy.."];
const SWEETROW = ".ruEpruEpruEp.", NONE = ".".repeat(14);
const up = (rows) => [...Array(16 - rows.length).fill(NONE), ...rows];
const BIG = [up([...LID, ...BOTTOM]), up([...LID, SWEETROW, ...BOTTOM]), up([...LID, NONE, NONE, NONE, NONE, NONE, SWEETROW, ...BOTTOM])];
const HALF = [".www.", "wyyyw", ".www."];
// soft dyed plumes: a pointed tip, broadest in the middle, a notch in each
// edge, a pale midrib and a bare quill at the foot, where it is tied; the
// outline is a darker shade of the feather's own colour (O dark, f fill, M pale)
const PLUME = ["..OO..", ".OfMO.", "OffMfO", "OffMO.", ".OfMfO", "OffMfO", ".OfMO.", "...O..", "...O.."];
const DYES = [["#f6cf3c", "#b98a10", "#ffeda6"], ["#ec86a8", "#b0426c", "#ffd0df"], ["#f28f34", "#b05a12", "#ffcc96"], ["#57ad62", "#2b7238", "#bfe8bd"], ["#9563c6", "#5d3791", "#d8c0f2"]];
const dye = (i) => ({ ...PK_PAL, f: DYES[i][0], O: DYES[i][1], M: DYES[i][2] });
// upright, or leaning over with its quill kept in place (-1 left, 1 right)
const lean = (d) => (d ? PLUME.map((r, y) => { const k = y < 3 ? 2 : y < 6 ? 1 : 0, t = ".".repeat(2 - k) + r + ".".repeat(k); return d > 0 ? [...t].reverse().join("") : t; }) : PLUME);
const LEANS = [-1, 1, -1, 0, 0];
// the quill's foot in each lean, px from the picture's left
const quillAt = (d) => 2 * lean(d)[8].indexOf("O") + 1;
const PUFF = [".ii..", "iwwii", "iwwwi", ".iii."];
const ZED = ["uuuuu", "...u.", "..u..", ".u...", "uuuuu"];
const SPARK = ["..y..", ".yyy.", "yywyy", ".yyy.", "..y.."];
const HEN = [
  [".....rr..", ".....wwk.", "w....wwEE", "ww..wwwr.", "wwwwwww..", ".wwwwww..", "..wwww...", "...E.E...", "..EE.EE.."],
  [".....rr..", ".....wwk.", "w....wwEE", "ww..wwwr.", "wwwwwww..", ".wwwwww..", "..wwww...", "..E...E..", ".EE...EE."],
  [".........", "......rr.", "w.....wwk", "ww..wwwwE", "wwwwwww..", ".wwwwww..", "..wwww...", "...E.E...", "..EE.EE.."],
];
const CHICK = [[".yyk.", ".yyEE", "yyyy.", "yyyy.", ".E.E."], [".yyk.", ".yyEE", "yyyy.", "yyyy.", "E...E"]];
const TRACK = ["I..", ".II", "I.."];
// the old man asleep in his chair (or awake), facing right
function sitter(awake) {
  const g = grid(16, 17), [p, hr, v] = pen(g);
  v(1, 3, 16, "b"); v(2, 3, 16, "b"); hr(1, 10, 12, "b"); v(10, 13, 16, "b");
  const head = HEADS.old.map((r) => (awake ? r : r.replace(/k/g, "s")));
  head.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") p(3 + x + (awake ? 0 : 1), y + (awake ? 0 : 1), ch); }));
  if (!awake) { p(5, 4, "a"); p(6, 4, "a"); p(9, 4, "a"); p(10, 4, "a"); }
  for (let y = 6; y < 12; y++) hr(4, 9, y + (awake ? 0 : 0), "T");
  hr(4, 12, 11, "J"); hr(4, 12, 12, "J"); v(11, 13, 15, "J"); v(12, 13, 15, "J"); hr(11, 13, 16, "b");
  p(9, 8, "T"); p(10, 9, "T"); p(11, 10, "s"); p(5, 9, "T"); p(6, 10, "s");
  return out(g);
}
const SITTER = [sitter(false), sitter(true)];
// the house front: the shared one, made taller, with a wall and its window
// beside it (the window is a picture of its own). 0 shut, 1 ajar, 2 open.
const HOUSE_WALL = 20;
function tall(f) { return [...f.slice(0, 9), f[8], f[8], f[8], f[8], ...f.slice(9)]; }
function houseRows(open) {
  let front = houseFront(open === 1 ? 1 : 0, { shade: "H" });
  if (open === 2) front = front.map((r, y) => (y >= 4 && y <= 17 ? r.slice(0, 5) + "DkkkkkkK".replace(/K/g, "k") + r.slice(13) : r));
  const rows = tall(front);
  const g = grid(HOUSE_WALL, rows.length), [p, hr] = pen(g);
  hr(0, HOUSE_WALL - 1, 0, "X");
  for (let x = 0; x < HOUSE_WALL; x++) p(x, 1, x % 2 ? "x" : "X");
  for (let y = 2; y < rows.length; y++) hr(0, HOUSE_WALL - 1, y, y >= rows.length - 3 ? "B" : "h");
  for (let y = 2; y < rows.length; y++) p(0, y, "H");
  const wall = out(g);
  return rows.map((r, y) => wall[y] + r);
}
const HOUSE = [0, 1, 2].map(houseRows);
const HOUSE_PAL = { ...PK_PAL, ...DOOR_PAL.portaVerde, X: "#4a4f63", x: "#6a7088", h: "#a8483a", H: "#7f342b", G: "#f2efe6", B: "#8b9099", t: "#b9bdc4", y: "#ffd23a", v: "#9ad0ff" };
const HOUSE_SNOW = (() => {
  const g = grid(38, 24), [p, hr] = pen(g);
  hr(0, 37, 0, "n"); for (let x = 0; x < 38; x += 3) p(x, 1, "n"); hr(24, 33, 22, "n"); hr(25, 32, 23, "n");
  return out(g);
})();
// the window beside the door: day, lit; bare twigs or with their feathers
function houseWindow(lit, feathers) {
  const g = grid(12, 12), [p, hr, v] = pen(g);
  for (let y = 0; y < 12; y++) hr(0, 11, y, "F");
  for (let y = 1; y < 11; y++) hr(1, 10, y, lit ? "L" : "v");
  for (const [x, y] of [[6, 7], [5, 6], [4, 5], [3, 4], [7, 6], [8, 5], [9, 3], [6, 5], [6, 4], [6, 3], [5, 2], [7, 2]]) p(x, y, "K");
  if (feathers) [[3, 2, "y"], [9, 1, "p"], [5, 0, "E"], [7, 1, "e"], [2, 4, "u"]].forEach(([x, y, c]) => { p(x, y + 1, c); p(x, y + 2, c); });
  hr(4, 8, 8, "u"); hr(4, 8, 9, "u"); hr(5, 7, 10, "u");
  v(0, 0, 11, "F"); hr(0, 11, 11, "F");
  return out(g);
}
const WINDOWS = [houseWindow(false, false), houseWindow(false, true), houseWindow(true, false), houseWindow(true, true)];
// the room's window, the weather in it: 0 day, 1 night, 2 rain, 3 snow, 4 fog, 5 dusk
const ROOM_WINDOWS = ["v", "X", "I", "v", "i", "E"].map((sky, k) => {
  const g = grid(16, 16), [p, hr, v] = pen(g);
  for (let y = 0; y < 16; y++) hr(0, 15, y, "F");
  for (let y = 1; y < 15; y++) hr(1, 14, y, sky);
  if (k === 0) { hr(2, 4, 3, "y"); hr(2, 4, 4, "y"); }
  if (k === 1) { p(3, 3, "w"); p(11, 5, "w"); p(5, 11, "w"); p(12, 12, "y"); }
  if (k === 2) for (let i = 0; i < 14; i++) { const x = 2 + ((i * 5) % 12), y = 2 + ((i * 3) % 11); p(x, y, "g"); p(x, y + 1, "g"); }
  if (k === 3) for (let i = 0; i < 14; i++) p(2 + ((i * 5) % 12), 2 + ((i * 7) % 12), "w");
  v(7, 0, 15, "F"); hr(0, 15, 7, "F"); hr(0, 15, 15, "l");
  return out(g);
});
// the birch twigs in a vase on a little side table; the tips carry feathers
const TIPS = [[2, 8], [7, 2], [13, 4], [19, 1], [24, 9]];
// where the five feathers are tied: on the twigs, within a grown-up's reach
const TIES = [[3, 15], [10, 10], [23, 14], [16, 11], [13, 15]];
function twigs() {
  const g = grid(28, 30), [p, hr, v] = pen(g);
  const ln = (x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let k = 0; k <= n; k++) p(Math.round(x0 + ((x1 - x0) * k) / n), Math.round(y0 + ((y1 - y0) * k) / n), c); };
  for (const [x, y] of TIPS) ln(13, 19, x, y, "K");
  ln(8, 14, 3, 15, "K"); ln(18, 14, 23, 14, "K"); ln(16, 11, 16, 7, "K");
  for (let y = 18; y < 24; y++) { hr(10, 16, y, "u"); p(9, y, "o"); p(17, y, "o"); }
  hr(10, 16, 18, "v"); hr(10, 16, 21, "v");
  hr(7, 19, 24, "l"); hr(7, 19, 25, "b"); v(8, 26, 29, "b"); v(18, 26, 29, "b");
  return out(g);
}
const TWIGS = twigs();
// the table with its cloth, in two widths: 0 bare, 1 laid (halved eggs, a fish on a dish, glasses)
function table(w, laid) {
  const g = grid(w, 8), [p, hr] = pen(g);
  hr(0, w - 1, 3, "w"); hr(0, w - 1, 4, "r"); for (let y = 5; y < 8; y++) hr(1, w - 2, y, "F"); hr(1, w - 2, 6, "r");
  for (let x = 4; x < w - 3; x += 7) { p(x, 5, "i"); p(x, 7, "i"); }
  if (laid) {
    const egg = (x) => { hr(x, x + 2, 1, "w"); hr(x, x + 2, 2, "w"); p(x + 1, 1, "y"); };
    const glass = (x) => { p(x, 0, "g"); p(x + 1, 0, "g"); p(x, 1, "g"); p(x + 1, 1, "g"); p(x, 2, "i"); };
    const c = Math.round(w / 2);
    hr(c - 7, c + 6, 2, "i"); hr(c - 5, c + 2, 1, "I"); p(c + 3, 0, "I"); p(c + 3, 1, "I"); p(c + 3, 2, "I"); p(c - 4, 1, "k");
    egg(2); egg(w - 6); glass(7); if (w > 40) { glass(w - 10); egg(c - 13); egg(c + 8); }
  }
  return out(g);
}
// the table seen a little from above, so that rows of sweets lie on it
function deepTable(w) {
  const g = grid(w, 12), [p, hr] = pen(g);
  hr(0, w - 1, 0, "i"); for (let y = 1; y < 9; y++) hr(0, w - 1, y, "w");
  hr(0, w - 1, 9, "r"); hr(1, w - 2, 10, "F"); hr(1, w - 2, 11, "F");
  for (let x = 4; x < w - 3; x += 7) p(x, 10, "i");
  return out(g);
}
const TABLE_W = 54, TABLE_N = 36;
const TABLES = [table(TABLE_W, false), table(TABLE_W, true)], TABLES_N = [table(TABLE_N, false), table(TABLE_N, true)];
// a child's sheet on the table: blank, some colour, coloured, the big blue shape
const SHEET = [
  ["wwwwwww", "wwwwwww", "wwwwwww"], ["wwwwwww", "wyywwww", "wwwwrww"], ["wwwwwww", "wyywuuw", "wreerww"], ["wuuuuww", "uuuuuuw", "wuuuwww"],
];
const BIG_BLUE = ["wwwwwwwwwww", "wwwuuuuwwww", "wwuuuuuuwww", "wuuuuuuuuww", "wuuuuuuuuuw", "wwuuuuuuuww", "wwwuuuuwwww", "wwwwwwwwwww"];

const THINGS = {
  pot: PK([POTS[0]]), pot1: PK([POTS[1]]), pot2: PK([POTS[2]]), potFull: PK([POTS[3]]),
  hand: PK([HAND], PK_PAL, { ring: false }), handBrown: PK([HAND], { ...PK_PAL, s: PEOPLE.tallW.pal.s }, { ring: false }), mitten: PK([HAND], { ...PK_PAL, s: "#c4463c" }, { ring: false }),
  deep: PK([deepTable(TABLE_W)]), deepN: PK([deepTable(TABLE_N)]), drawing: PK([DRAWING], PK_PAL, { ring: false }), drawingDown: PK([DRAWING_DOWN], PK_PAL, { ring: false }), sheet: PK(SHEET), bigblue: PK([BIG_BLUE]),
  sweet: PK(SWEETS, PK_PAL, { ring: false }), sweetLeft: PK([SWEETS[3]], PK_PAL, { ring: false }), egg: PK([EGG]), eggTop: PK([EGG_TOP]), big0: PK([BIG[0]]), big1: PK([BIG[1]]), big2: PK([BIG[2]]), half: PK([HALF]),
  hairFeather: PK([["pp..", ".wpp"]], PK_PAL, { ring: false }), ...Object.fromEntries(LEANS.flatMap((d, i) => [[`feather${i}`, PK([PLUME], dye(i), { ring: false })], [`tied${i}`, PK([lean(d)], dye(i), { ring: false })]])), puff: PK([PUFF], PK_PAL, { ring: false }), zed: PK([ZED], PK_PAL, { ring: false }), spark: PK([SPARK], PK_PAL, { ring: false }),
  hen: PK(HEN), chick: PK(CHICK), track: PK([TRACK], PK_PAL, { ring: false }), sitter: PK(SITTER, { ...PK_PAL, ...PEOPLE.gramps.pal, s: PAL.s }),
  house: PK(HOUSE, HOUSE_PAL, { ring: false }), houseSnow: PK([HOUSE_SNOW], PK_PAL, { ring: false }), window: PK(WINDOWS, HOUSE_PAL), room: PK(ROOM_WINDOWS),
  twigs: PK([TWIGS], PK_PAL, { ring: false }), table: PK(TABLES), tableN: PK(TABLES_N),
};
const things = lazyArt(THINGS);
// one painter for each sheet, so only what is on screen is painted
const PAINT = {};
for (const key of Object.keys(SHEETS)) {
  const s = SHEETS[key];
  PAINT[key] = lazyArt({ body: { get frames() { return s.frames(); }, pal: s.pal } });
  PAINT[`${key}.snow`] = lazyArt({ body: { get frames() { return snowTop(s.frames(), { rel: true, maxRow: 7 }); }, pal: { ...PK_PAL, n: "#dbe7fb" }, ring: false } });
}
// In fog a child's headscarf is seen first: the same frames with every
// other colour faded into the fog, in three steps (1 the palest).
const FOG_STEPS = [0.82, 0.55, 0.28];
const fogged = (pal, k) => Object.fromEntries(Object.entries({ ...PAL, ...pal }).map(([ch, c]) => {
  if (ch === "H" || !/^#[0-9a-f]{6}$/i.test(c)) return [ch, c];
  return [ch, "#" + [1, 3, 5].map((i, n) => Math.round(parseInt(c.slice(i, i + 2), 16) * (1 - k) + [0xcf, 0xd4, 0xdc][n] * k).toString(16).padStart(2, "0")).join("")];
}));
for (const key of Object.keys(SHEETS)) {
  const s = SHEETS[key];
  if (!s.who.endsWith("W")) continue;
  FOG_STEPS.forEach((k, i) => { PAINT[`${key}.fog${i + 1}`] = lazyArt({ body: { get frames() { return s.frames(); }, pal: fogged(s.pal, k) } }); });
}
const sheetArt = (key) => PAINT[key]().body;
const ART = {
  ...THINGS,
  ...Object.fromEntries(Object.entries(SHEETS).map(([k, s]) => [k.replace(".", "_"), { get frames() { return s.frames(); }, pal: s.pal }])),
};

// ---- the plan (pure; the unit tests pin it down)
const TURNS = {
  thu: { small: ["still"], dawn: ["draw"], morning: ["draw"], afternoon: ["round"], dusk: ["round"], night: ["share"] },
  fri: { small: ["still"], dawn: ["still"], morning: ["still"], afternoon: ["still"], dusk: ["still"], night: ["still"] },
  sat: { small: ["still"], dawn: ["twigs"], morning: ["twigs", "table"], afternoon: ["egg", "round"], dusk: ["egg"], night: ["share"] },
  sun: { small: ["still"], dawn: ["twigs"], morning: ["hunt"], afternoon: ["hunt", "table"], dusk: ["twigs"], night: ["still"] },
  mon: { small: ["still"], dawn: ["twigs"], morning: ["yard"], afternoon: ["yard"], dusk: ["yard"], night: ["still"] },
};
const dayOf = (ctx) => (ctx.part === "lead" ? ((ctx.daysToDay || 1) >= 2 ? "thu" : "fri") : ["sat", "sun", "mon"][Math.min(2, ctx.dayIndex || 0)]);
const slotOf = (ctx) => (smallHours(ctx) ? "small" : ctx.phase);
const sceneOf = (ctx) => TURNS[dayOf(ctx)][slotOf(ctx)].slice();
// The fewest feathers this part of the day shows.
const featherFloor = (day, slot) => (day === "thu" || day === "fri" ? 0 : day !== "sat" ? 5 : slot === "small" || slot === "dawn" ? 0 : slot === "morning" ? 2 : 5);
// st: what the date has seen { feathers, turn: { "sat.morning": n } }.
function planOf(ctx, st = {}) {
  const day = dayOf(ctx), slot = slotOf(ctx), list = sceneOf(ctx), n = (st.turn && st.turn[`${day}.${slot}`]) || 0;
  return { day, slot, scene: list[n % list.length], feathers: Math.min(5, Math.max(featherFloor(day, slot), st.feathers || 0)), house: day === "sun" || day === "mon" ? 5 : 0 };
}

// ---- the weather on a person
function looks(ctx, indoor) {
  const f = ctx.family, t = ctx.temperature;
  if (indoor) return { v: t >= 25 ? "hot" : "", wind: false, snow: false, breath: false };
  const cape = f === "rain" || f === "storm", cold = ctx.band === "freezing", hot = t >= 25 && !cold;
  return { v: (cape ? "cape" : "") + (cold ? "cold" : hot ? "hot" : ""), cape, wind: windOf(ctx) >= 2, storm: f === "storm", snow: f === "snow", breath: cold, fog: f === "fog", hot };
}
const sheetKey = (who, L, d) => keyOf(who, L.v || "", L.wind ? (d > 0 ? -1 : 1) : 0);

// ---- the stage
const NARROW = 260, MIN = 200, ROOM = 60;
const roomy = (run) => byTop(DECOR.forPass(run.owner), (c) => c.width >= MIN && c.room >= ROOM);
const legOf = (c) => ({ c, x0: c.l + 14, x1: c.r - 14, y: c.top - (c.cap ? 2 : 0) });
// The scene's card: a wide one (260) if any; the two with the least drawn
// above the house take turns, each at its emptier end. → { c, side } or null.
const HOUSE_W = 76;
const houseAt = (c, side) => (side > 0 ? c.l + 2 : c.r - 2 - HOUSE_W);
const endOf = (c) => {
  const [a, b] = [1, -1].map((side) => inkCost(c, houseAt(c, side), HOUSE_W, HOUSE_H));
  return { c, side: b < a ? -1 : 1, cost: Math.min(a, b) };
};
function stageCard(run, D) {
  const all = roomy(run), wide = all.filter((c) => c.width >= NARROW), list = (wide.length ? wide : all).map(endOf).sort((m, n) => m.cost - n.cost);
  return list.length ? list[(D.cards || 0) % Math.min(2, list.length)] : null;
}

// ---- the set: a house front, or a room, along one card
const SET_H = 66, HOUSE_H = 48;
const DOOR_AT = 2 + 40 + 18; // the door's middle from the card's end
function setHtml(box) {
  const T = things(), d = box.data, c = box.card, x = Math.round(c.l - box.x), w = Math.round(c.r - c.l), floor = box.h;
  if (d.kind === "house") {
    const hx = d.side > 0 ? x + 2 : x + w - 2 - T.house.w, wx = d.side > 0 ? hx + 8 : hx + T.house.w - 8 - T.window.w;
    let h = frameHtml(T.house, d.open, hx, floor - T.house.h, { flip: d.side < 0, attrs: `data-pk="house" data-open="${d.open}"` });
    h += frameHtml(T.window, (d.lit ? 2 : 0) + (d.feathers ? 1 : 0), wx, floor - 36, { attrs: `data-pk="window" data-lit="${d.lit ? 1 : 0}" data-feathers="${d.feathers}"` });
    if (d.snow) h += frameHtml(T.houseSnow, 0, hx, floor - T.house.h, { flip: d.side < 0, attrs: 'data-pk="snow"' });
    return h;
  }
  if (d.kind !== "room") return "";
  let h = frameHtml(T.twigs, 0, x + 4, floor - T.twigs.h + 2, { attrs: 'data-pk="twigs"' });
  TIES.forEach(([tx, ty], i) => {
    if (i < d.feathers) h += frameHtml(T[`tied${i}`], 0, x + 4 + tx * 2 - quillAt(LEANS[i]), floor - T.twigs.h + 2 + ty * 2 - 17, { attrs: `data-pk="feather" data-k="${i}"` });
  });
  h += frameHtml(T.room, d.wx, x + w - 4 - T.room.w, floor - T.room.h - 14, { attrs: `data-pk="pane" data-wx="${d.wx}"` });
  return h;
}
const wxOf = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? 2 : ctx.family === "snow" ? 3 : ctx.family === "fog" ? 4 : ctx.phase === "night" ? 1 : ctx.phase === "dusk" ? 5 : 0);
function setScene(run, data, quiet) {
  const W = run.pk;
  if (W.set && propLive(W.set)) {
    const d = W.set;
    if (Object.keys(data).every((k) => d.data[k] === data[k])) return d;
    Object.assign(d.data, data);
    DECOR.redraw(d);
    if (d.g && !quiet) run.fx(d.g, [{ opacity: 0.2, offset: 0 }], { duration: 500, easing: "ease-out" });
    return d;
  }
  return (W.set = run.decorate({
    id: "pask", zone: "top", h: SET_H, inset: 0, sink: 2, data: { open: 0, ...data },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { box.el.innerHTML = setHtml(box); },
    grow: (box) => fadeIn(box, 600),
  }));
}
function setDoor(run, open) { const d = run.pk.set; if (propLive(d) && d.data.open !== open) { d.data.open = open; DECOR.redraw(d); } }

// ---- people and things in a scene
// A figure of the cast: who, the looks L; it carries its sheet and wind.
function person(run, C, who, L, name, o = {}) {
  const a = C.actor(sheetArt(sheetKey(who, L, 1)), name || who, {
    speed: o.speed, cycle: o.cycle,
    dress: (el) => {
      if (L.snow) run.wear(el, PAINT[`${sheetKey(who, L, 1)}.snow`]().body, null, null, "snow");
      el.dataset.pkWho = who;
      el.dataset.pkV = L.v || "";
    },
  });
  a.pk = { who, L };
  if (L.breath) {
    const h = PEOPLE[who].H;
    follow(run, a.el, breather(run, [8, (h - 10) * 2 + 16], { every: 1500, fx: (r, x, y) => rise(r, r.stage, things().puff, x + 4, y + 4, { up: 8, ms: 1200, dx: 5 }) }), 150);
  }
  return a;
}
// The sheet for the way it faces (the wind blows one way), then the pose.
function set(C, a, f, d = a.d) {
  if (a.pk && (a.pk.L.wind || a.pk.fog != null)) {
    const key = sheetKey(a.pk.who, a.pk.L, d), url = sheetArt(a.pk.fog ? `${key}.fog${a.pk.fog}` : key).url, img = a.strips[0];
    if (img.src !== url) img.src = url;
  }
  if (f === -1) C.pose(a, -1, d); else C.pose(a, f, d);
}
const walkTo = async (C, a, g, x, speed) => {
  const d = Math.sign(x - a.x) || a.d;
  set(C, a, STAND, d);
  if (!(await C.walk(a, g, x, speed))) return false;
  set(C, a, STAND, d);
  return true;
};
// Out of the fog: the figure's colours come back step by step, the
// headscarf in full colour all along.
function unfog(run, C, a) {
  const show = (k) => {
    a.pk.fog = k;
    const key = sheetKey(a.pk.who, a.pk.L, a.d), img = a.strips[0];
    img.src = sheetArt(k ? `${key}.fog${k}` : key).url;
  };
  show(1);
  [[4200, 2], [5000, 3], [5800, 0]].forEach(([ms, k]) => run.later(ms, () => { if (a.el.isConnected && !C.halted) show(k); }));
}
// Fade in standing on the edge at its end.
async function enter(C, a, x, y, d, ms = 500) {
  C.place(a, x, y, d);
  set(C, a, STAND, d);
  return C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], ms);
}
const fadeOff = (C, a, ms = 600) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
// A thing held or worn at the figure's grid point (px of the body's grid: gx, gy).
const handAt = (who, pose, side = 1) => {
  const P = PEOPLE[who], bt = 6 + (pose === CURTSY ? 2 : pose === CROUCH ? 3 : 0), y = bt + 1, len = P.H >= 15 ? 3 : 2;
  const at = { [REACH]: [13, 0], [DRAWB]: [13, 0], [BOTH]: [13, 0], [HIGH]: [13, -4], [KNOCK]: [13, -2], [LOW]: [12, 3], [EAT]: [9, -1], [HOLD]: [7, 1], [NOSEUP]: [7, -6], [BACK]: [2, len] }[pose] || [11, len];
  return [at[0], y + at[1]];
};
// Pin a thing on a figure's hand in a pose: the thing's (ax, ay) screen px on the hand.
function pin(run, a, sp, pose, name, ax = sp.w / 2, ay = sp.h / 2) {
  const [gx, gy] = handAt(a.pk.who, pose), x = Math.round((gx + 1) * 2 + 1 - ax), y = Math.round((gy + 1) * 2 + 1 - ay);
  let img = a.el.querySelector(`img[data-look="${name}"]:not([data-sf-leaving])`);
  if (img && img.sfWorn && img.sfWorn.sp !== sp) { img.remove(); img = null; }
  if (!img) return run.wear(a.el, sp, x, y, name);
  Object.assign(img.style, { left: `${x}px`, top: `${y}px` });
  return img;
}
// Where a hand is on the screen.
const handPoint = (a, pose) => { const [gx, gy] = handAt(a.pk.who, pose); return onActor(a, [(gx + 1) * 2 + 1, (gy + 1) * 2 + 1]); };
// A prop standing on the stage (a thing of its own): its bottom centre at (x, y).
function stand(C, sp, name, x, y, f = 0) {
  const a = C.actor(sp, name);
  C.place(a, x, y, 1);
  C.pose(a, f, 1);
  C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], 400);
  return a;
}
// Words for a scene's halt: every step throws STOP once stopped.
const go = async (p) => $(p);
const hold = (C, list, ms, every) => $(C.hold(list, ms, every));

// ---- the round at a door
const HOSTS = ["oldman", "woman"];
async function round(run, ctx, p, D) {
  const at = stageCard(run, D), L = looks(ctx, false), S = things();
  if (!at) return bottom(run, ctx, ["tallW", "boyW", "smallW"], L);
  const { c, side } = at, narrow = c.width < NARROW, hostWho = HOSTS[(D.cards || 0) % 2];
  D.cards = (D.cards || 0) + 1;
  setScene(run, { kind: "house", el: c.el, side, open: 0, lit: ctx.phase === "night" || ctx.family === "fog", feathers: p.house, snow: ctx.family === "snow" });
  const leg = legOf(c), door = side > 0 ? c.l + DOOR_AT : c.r - DOOR_AT, s = side;
  const near = L.storm ? [20, 38, 56] : [24, 48, 72];
  await castPass(run, { side: -s, legs: [leg], speed: 60, stand: STAND, cycle: 440 }, async (C) => {
    const whos = narrow ? ["tallW", "smallW"] : ["tallW", "smallW", "boyW"];
    const cast = whos.map((w) => person(run, C, w, L, w.slice(0, -1)));
    const [tallG, small, boy] = cast;
    const far = s > 0 ? leg.x1 : leg.x0, dist = Math.abs(far - door), speed = Math.max(45, Math.min(150, dist / 6));
    const carry = () => {
      if (L.cape) return;
      pin(run, small, S.drawing, STAND, "drawing", S.drawing.w / 2, S.drawing.h - 3);
      if (boy) pin(run, boy, S.drawing, STAND, "drawing", S.drawing.w / 2, S.drawing.h - 3);
    };
    let pot = S.pot;
    // the pot by its handle in the hand towards the door, or in the other one
    const holdPot = (pose, ay = 9) => pin(run, tallG, pot, pose, "pot", pose === BACK ? pot.w - 6 : 3, ay);
    // the tall girl stands in front of everybody, so the pot is never hidden
    const front = () => tallG.el.parentNode.appendChild(tallG.el);
    // a hand over the sheet, so that who holds it is seen
    const grip = (a, pose, name = "grip", dx = 0) => {
      const sp = L.v.includes("cold") ? S.mitten : PEOPLE[a.pk.who].pal.s ? S.handBrown : S.hand;
      return pin(run, a, sp, pose, name, sp.w / 2 - dx, sp.h / 2);
    };
    const sheet = (a, pose) => pin(run, a, S.drawing, pose, "drawing", 2, S.drawing.h / 2);
    holdPot(STAND);
    carry();
    front();
    // 1: the three walk up in file, tall first, one body width apart
    await go(Promise.all(cast.map(async (a, i) => {
      await go(C.wait(i * (30 / speed) * 1000));
      if (L.fog) unfog(run, C, a);
      await go(enter(C, a, far, leg.y, -s, 450));
      await go(walkTo(C, a, leg, door + s * near[i], speed));
    })));
    set(C, small, SCARF, -s);
    if (L.storm) { set(C, small, REACH, -s); if (boy) set(C, boy, REACH, -s); }
    set(C, tallG, STAND, s);
    holdPot(BACK);
    await go(C.wait(700));
    set(C, tallG, REACH, s);
    await go(C.wait(500));
    set(C, small, L.storm ? REACH : STAND, -s);
    await go(C.wait(700));
    set(C, tallG, STAND, s);
    set(C, small, SCARF, -s);
    await go(C.wait(L.storm ? 4000 : 900));
    // 2: the tall girl takes her place beyond the door and knocks
    holdPot(STAND);
    await go(walkTo(C, tallG, leg, door - s * 28, 50));
    set(C, tallG, STAND, s);
    holdPot(BACK);
    for (let i = 0; i < 3; i++) { set(C, tallG, KNOCK, s); await go(C.wait(220)); set(C, tallG, REACH, s); await go(C.wait(160)); }
    set(C, tallG, STAND, s);
    setDoor(run, 1);
    holdPot(STAND);
    // and steps back, the pot in front of her
    set(C, tallG, STAND, s);
    await go(C.move(tallG.el, [C.at(tallG, tallG.x, leg.y), C.at(tallG, door - s * 38, leg.y)], 300));
    tallG.x = door - s * 38;
    C.place(tallG, tallG.x, leg.y, s);
    setDoor(run, 2);
    const host = person(run, C, hostWho, L, "host");
    front();
    await go(enter(C, host, door, leg.y, s, 350));
    set(C, small, STAND, -s);
    if (boy) set(C, boy, STAND, -s);
    if (L.cape) { pin(run, small, S.drawing, STAND, "drawing", S.drawing.w / 2, S.drawing.h - 3); if (boy) pin(run, boy, S.drawing, STAND, "drawing", S.drawing.w / 2, S.drawing.h - 3); }
    set(C, host, FACE, s);
    host.el.dataset.pkAlarm = "1";
    run.move(host.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }], 900);
    await go(C.wait(2400));
    set(C, host, STAND, s);
    delete host.el.dataset.pkAlarm;
    // a child comes up to the door and holds the drawing out
    const offer = async (a) => {
      await go(walkTo(C, a, leg, door + s * 35, 55));
      set(C, a, KNOCK, -s);
      sheet(a, KNOCK);
      grip(a, KNOCK);
      await go(C.wait(600));
      set(C, host, LOW, s);
      grip(host, LOW, "take");
      await go(C.wait(600));
    };
    // from the child's hand to the host's, both on it for a moment
    const give = (a) => {
      propDrop(a, "drawing");
      propDrop(a, "grip");
      sheet(host, LOW);
      propDrop(host, "take");
      grip(host, LOW, "take");
    };
    // the host's sheet slides to the other hand, at the far side: it is kept
    const keep = (name, dy) => {
      const img = host.el.querySelector('img[data-look="drawing"]');
      propDrop(host, "take");
      if (!img) return;
      img.dataset.look = name;
      const [gx, gy] = handAt(hostWho, BACK), x = (gx + 1) * 2 + 1 - S.drawing.w / 2 + 1, y = (gy + 1) * 2 + 1 - 4 + dy;
      run.fx(img, [{ left: img.style.left, top: img.style.top }, { left: `${x}px`, top: `${y}px` }], { duration: 500, fill: "forwards" });
    };
    // 3: the boy's drawing
    if (boy) {
      // the small one makes room: she steps back while the boy is at the door
      await go(walkTo(C, small, leg, door + s * 54, 45));
      set(C, small, STAND, -s);
      await offer(boy);
      give(boy);
      await go(C.wait(500));
      set(C, boy, STAND, -s);
      await go(walkTo(C, boy, leg, door + s * Math.max(near[2], 74), 55));
      set(C, boy, STAND, -s);
      const both = L.wind ? BOTH : REACH;
      // held far off; in the wind in both hands
      const show = () => {
        set(C, host, both, s);
        const img = sheet(host, both);
        grip(host, both, "take");
        if (L.wind) { const [gx, gy] = handAt(hostWho, both), img2 = grip(host, both, "take2"); img2.style.top = `${(gy + 4) * 2 + 1 - 2}px`; img2.style.left = `${(gx + 1) * 2 - 1}px`; }
        return img;
      };
      const held = show();
      await go(C.wait(1400));
      held.dataset.pkTurned = "1";
      run.fx(held, [{ transform: "rotate(0deg)" }, { transform: "rotate(180deg)" }], { duration: 700, fill: "forwards" });
      await go(C.wait(1500));
      for (let i = 0; i < 3; i++) { set(C, host, NOD, s); await go(C.wait(320)); set(C, host, both, s); await go(C.wait(320)); }
      propDrop(host, "take2");
      keep("kept", 0);
      set(C, host, STAND, s);
      await go(C.wait(600));
    }
    // 4: the small girl holds hers out, and does not let go at once
    await offer(small);
    for (let i = 0; i < 3; i++) {
      run.move(host.el.sq, [{ transform: "translateX(0)" }, { transform: `translateX(${s * 3}px)` }, { transform: "translateX(0)" }], 560);
      run.move(small.el.sq, [{ transform: "translateX(0)" }, { transform: `translateX(${s * 3}px)` }, { transform: "translateX(0)" }], 560);
      await go(C.wait(700));
    }
    give(small);
    set(C, small, STAND, -s);
    await go(walkTo(C, small, leg, door + s * near[1], 45));
    set(C, small, STAND, -s);
    await go(C.wait(400));
    keep("kept2", -2);
    // 5: sweets into the pot; she weighs it, content
    set(C, host, REACH, -s);
    await go(C.wait(500));
    const hp = handPoint(tallG, STAND), mouth = { x: hp.x + s * 10, y: hp.y - 1 };
    const fills = [S.pot1, S.pot2, S.potFull];
    for (let i = 0; i < 3; i++) {
      const from = handPoint(host, REACH);
      await go(C.toss(S.sweet, i, { x: from.x, y: from.y + 3 }, mouth, 14, 800, { attrs: 'data-pk="sweet"' }));
      pot = fills[i];
      const img = tallG.el.querySelector('img[data-look="pot"]');
      if (img) { img.src = pot.url; img.sfWorn.sp = pot; img.dataset.pkFill = String(i + 1); }
      await go(C.wait(300));
    }
    set(C, host, STAND, s);
    for (let i = 0; i < 2; i++) {
      set(C, tallG, NOD, s);
      holdPot(STAND, 12);
      await go(C.wait(350));
      set(C, tallG, STAND, s);
      holdPot(STAND, 7);
      await go(C.wait(350));
    }
    holdPot(STAND);
    // they curtsy, each at a different time
    await go(Promise.all(cast.map(async (a, i) => {
      await go(C.wait(i * 650));
      set(C, a, CURTSY, a === tallG ? s : -s);
      await go(C.wait(800));
      set(C, a, STAND, a === tallG ? s : -s);
    })));
    await go(fadeOff(C, host, 400));
    setDoor(run, 1);
    await go(C.wait(400));
    setDoor(run, 0);
    // and walk on, past the house, to the card's other end
    const end = s > 0 ? leg.x0 : leg.x1;
    await go(Promise.all(cast.map(async (a, i) => {
      await go(C.wait(i * 250));
      await go(walkTo(C, a, leg, end, 55));
      await go(fadeOff(C, a, 500));
    })));
  });
}

// ---- along the bottom of the screen (no card with room)
async function bottom(run, ctx, whos, L, o = {}) {
  const S = things();
  await castPass(run, { side: run.pkSide, legs: null, speed: 40, stand: STAND }, async (C) => {
    const cast = whos.map((w) => person(run, C, w, L, o.name || w.replace(/[WP]$/, "")));
    if (o.pot !== false && whos[0] === "tallW") {
      pin(run, cast[0], S.pot, STAND, "pot", 2, 9);
      cast.slice(1).forEach((a) => pin(run, a, S.drawing, STAND, "drawing", S.drawing.w / 2, S.drawing.h - 3));
    }
    if (o.egg) pin(run, cast[0], S.egg, STAND, "egg");
    await go(Promise.all(cast.map(async (a, i) => { await go(C.wait(i * (o.gap || 1400))); await go(C.stroll(a, run.pkSide, o.ms || 14000)); })));
  });
}

// ---- Good Friday and the quiet hours: one man walks past a quiet house
async function still(run, ctx, p, D) {
  const at = stageCard(run, D), L = looks(ctx, false), c = at && at.c;
  if (!c) return bottom(run, ctx, ["gramps"], L, { ms: 16000, name: "grandfather" });
  setScene(run, { kind: "house", el: c.el, side: at.side, open: 0, lit: ctx.phase === "night" || ctx.family === "fog", feathers: p.house, snow: ctx.family === "snow" });
  const leg = legOf(c);
  await castPass(run, { side: -1, legs: [leg], speed: 32, stand: STAND, cycle: 700 }, async (C) => {
    const a = person(run, C, "gramps", L, "grandfather"), w = leg.x1 - leg.x0, speed = Math.max(24, Math.min(70, w / 9));
    await go(enter(C, a, leg.x1, leg.y, -1, 900));
    await go(walkTo(C, a, leg, leg.x0 + w * 0.55, speed));
    set(C, a, UP, -1);
    await go(C.wait(2600));
    set(C, a, STAND, -1);
    await go(C.wait(500));
    await go(walkTo(C, a, leg, leg.x0, speed));
    await go(fadeOff(C, a, 900));
  });
  await run.sleep(1500);
}

// ---- indoors
const tableSpots = (c) => {
  const narrow = c.width < NARROW, mid = Math.round((c.l + c.r) / 2) + (narrow ? 6 : 14);
  return { narrow, mid, at: narrow ? [-18, 18] : [-36, 0, 36] };
};
const PLAIN = { tall: "tallP", boy: "boyP", small: "smallP" };
// Indoors: run the scene with the room set. `body(C, leg, L, S, sp)`.
async function indoors(run, ctx, p, D, body) {
  const at = stageCard(run, D), c = at && at.c;
  if (!c) return false;
  setScene(run, { kind: "room", el: c.el, feathers: p.feathers, wx: wxOf(ctx) });
  if (!(await run.settle(1500))) return true;
  const leg = legOf(c);
  await castPass(run, { side: -1, legs: [leg], speed: 60, stand: STAND }, async (C) => { await body(C, leg, looks(ctx, true), things(), tableSpots(c)); });
  return true;
}
// The children come in from the far end to their places behind the table.
async function arrive(run, C, leg, L, whos, xs, behind, ys = 6, from) {
  const cast = whos.map((w) => person(run, C, w, L, w.replace(/[WP]$/, "")));
  const far = from != null ? from : leg.x1;
  if (behind) behind(); // made after them, so it is drawn over them
  await go(Promise.all(cast.map(async (a, i) => {
    await go(C.wait(i * 650));
    await go(enter(C, a, far, leg.y, -1, 400));
    await go(walkTo(C, a, leg, xs[i], Math.max(60, Math.abs(far - xs[i]) / 3.5)));
    C.place(a, xs[i], leg.y - (PEOPLE[a.pk.who].H < 17 ? ys : 2), -1);
  })));
  return cast;
}
const tableProp = (C, S, t, leg, f) => stand(C, t.narrow ? S.tableN : S.table, "table", t.mid, leg.y, f);
const TOP = 10; // the table top above the edge, px (where things stand on it)
async function draw(run, ctx, p, D) {
  await indoors(run, ctx, p, D, async (C, leg, L, S, t) => {
    const whos = t.narrow ? [PLAIN.small] : [PLAIN.tall, PLAIN.boy, PLAIN.small], xs = t.narrow ? [t.mid] : t.at.map((d) => t.mid + d);
    const cast = await arrive(run, C, leg, L, whos, xs, () => tableProp(C, S, t, leg, 0));
    const sheets = cast.map((a, i) => stand(C, S.sheet, "sheet", xs[i] + (i === cast.length - 1 ? -2 : 4), leg.y - TOP + 6));
    const small = cast[cast.length - 1], others = cast.slice(0, -1);
    await go(C.wait(800));
    for (let k = 0; k < 16; k++) {
      others.forEach((a, i) => set(C, a, (k + i) % 2 ? REACH : LOW, i ? -1 : 1));
      set(C, small, k % 2 ? DRAWA : DRAWB, -1);
      if (k === 3) sheets.forEach((s) => C.pose(s, 1));
      if (k === 8) sheets.forEach((s) => C.pose(s, 2));
      await go(C.wait(620));
    }
    others.forEach((a) => set(C, a, STAND));
    C.pose(sheets[sheets.length - 1], 3);
    set(C, small, NOSE, -1);
    await go(C.wait(1200));
    await go(fadeOff(C, sheets[sheets.length - 1], 300));
    set(C, small, NOSEUP, -1);
    pin(run, small, S.bigblue, NOSEUP, "bigblue", S.bigblue.w / 2, S.bigblue.h - 2);
    small.el.dataset.pkNose = "blue";
    await go(C.wait(3500));
    await go(Promise.all([...cast, ...sheets].map((a) => fadeOff(C, a, 600))));
  });
}
async function share(run, ctx, p, D) {
  await indoors(run, ctx, p, D, async (C, leg, L, S, t) => {
    const whos = t.narrow ? [PLAIN.small] : [PLAIN.tall, PLAIN.boy, PLAIN.small];
    const xs = t.narrow ? [t.mid - 8] : t.at.map((d) => t.mid + d);
    const board = t.narrow ? S.deepN : S.deep, half = Math.round(board.w / 2);
    const gx = t.mid - half - 14;
    const gramps = stand(C, S.sitter, "grandfather", gx, leg.y, 0);
    gramps.el.dataset.pkAsleep = "1";
    let zz = run.later(10, function z() {
      if (!gramps.el.isConnected || C.halted) return;
      rise(run, run.stage, S.zed, gx + 6, leg.y - 34, { up: 16, ms: 1600, dx: 6 });
      zz = run.later(1700, z);
    });
    // the tall girl alone deals; on a narrow card it is she and herself
    const cast = await arrive(run, C, leg, L, whos, xs, () => stand(C, board, "table", t.mid, leg.y), 18);
    const tg = cast[0];
    stand(C, S.potFull, "pot", t.narrow ? t.mid + 18 : t.mid - 18, leg.y - 25);
    set(C, tg, STAND, 1);
    // three rows on the cloth, a column for each
    const owners = t.narrow ? [t.mid + 22, t.mid - 8] : [t.mid - 24, t.mid + 8, t.mid + 38];
    await go(C.wait(700));
    let n = 0;
    for (let k = 0; k < 3; k++) {
      for (let j = 0; j < owners.length; j++, n++) {
        set(C, tg, LOW, 1);
        await go(C.wait(160));
        set(C, tg, REACH, 1);
        const from = handPoint(tg, REACH), to = { x: owners[j], y: leg.y - 21 + k * 7 };
        const el = await go(C.toss(S.sweet, n % 5, { x: from.x, y: from.y + 3 }, to, 8, 340, { keep: true, attrs: 'data-pk="sweet"' }));
        if (el === false) return;
        await go(C.wait(120));
      }
    }
    // one is left over, and everybody looks at it
    set(C, tg, HIGH, 1);
    pin(run, tg, S.sweetLeft, HIGH, "sweet");
    cast.slice(1).forEach((a) => {
      set(C, a, TILT, -1);
      run.fx(a.el.sq, [{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }], { duration: 400, fill: "forwards" });
    });
    await go(C.wait(2200));
    // she takes it along and puts it before the grandfather
    const spot = t.narrow ? t.mid - 24 : t.mid - 44, was = tg.x;
    set(C, tg, REACH, -1);
    pin(run, tg, S.sweetLeft, REACH, "sweet");
    const to = spot + 13, y = leg.y - (PEOPLE[tg.pk.who].H < 17 ? 18 : 2);
    C.cycle(tg, 0, 4, 440, -1);
    await go(C.move(tg.el, [C.at(tg, was, y), C.at(tg, to, y)], Math.max(300, Math.abs(was - to) * 30)));
    tg.x = to;
    C.place(tg, to, y, -1);
    set(C, tg, LOW, -1);
    pin(run, tg, S.sweetLeft, LOW, "sweet");
    await go(C.wait(500));
    const from = handPoint(tg, LOW);
    propDrop(tg, "sweet");
    await go(C.toss(S.sweet, 3, { x: from.x, y: from.y + 3 }, { x: spot, y: leg.y - 14 }, 2, 300, { keep: true, attrs: 'data-pk="left"' }));
    set(C, tg, STAND, 1);
    await go(C.wait(4000));
    await go(Promise.all(C.actors.map((a) => fadeOff(C, a, 600))));
    for (const e of run.stage.querySelectorAll('[data-pk="sweet"], [data-pk="left"]')) run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => e.remove(), () => e.remove());
  });
  for (const e of run.stage.querySelectorAll('[data-pk="sweet"], [data-pk="left"]')) e.remove();
}
// Feathers on the twigs.
async function twigsScene(run, ctx, p, D) {
  await indoors(run, ctx, p, D, async (C, leg, L, S, t) => {
    const x0 = leg.c.l, floor = leg.y, hung = p.feathers;
    const full = hung >= 5 || p.day === "sun" || p.day === "mon";
    const girl = person(run, C, "smallP", L, "small");
    const gp = full ? null : person(run, C, "gramps", L, "grandfather");
    // one stuck in her own curls, on top, clear of her eyes and inside her head's outline
    const hair = () => run.wear(girl.el, S.hairFeather, 10, 2, "hair");
    hair();
    if (gp) {
      await go(enter(C, gp, leg.x1, floor, -1, 400));
      const k = hung;
      // where he stands, his raised hand is at the place on the twig
      const [tx, ty] = TIES[k], tie = { x: x0 + 4 + tx * 2, y: floor - things().twigs.h + 2 + ty * 2 }, gpx = tie.x + 13, girlx = gpx + 27;
      await go(Promise.all([
        walkTo(C, gp, leg, gpx, Math.max(55, (leg.x1 - gpx) / 4)),
        C.wait(900).then(async (ok) => ok && (await enter(C, girl, leg.x1, floor, -1, 400)) && walkTo(C, girl, leg, girlx, Math.max(55, (leg.x1 - girlx) / 3.5))),
      ]));
      set(C, gp, STAND, 1);
      // she chooses a feather from her fist and holds it up
      set(C, girl, REACH, -1);
      pin(run, girl, S[`feather${hung}`], REACH, "fist", quillAt(0), 16);
      for (let i = 0; i < 2; i++) { set(C, girl, NOD, -1); await go(C.wait(450)); set(C, girl, REACH, -1); await go(C.wait(300)); }
      propDrop(girl, "fist");
      set(C, girl, HIGH, -1);
      const ff = things()[`feather${k}`];
      const chosen = (a, pose) => pin(run, a, ff, pose, "chosen", quillAt(0), 16);
      chosen(girl, HIGH);
      await go(C.wait(1100));
      set(C, gp, REACH, 1);
      await go(C.wait(700));
      propDrop(girl, "chosen");
      chosen(gp, REACH);
      set(C, girl, STAND, -1);
      await go(C.wait(500));
      set(C, gp, HIGH, -1);
      chosen(gp, HIGH);
      await go(C.wait(900));
      for (let i = 0; i < 3; i++) { set(C, gp, KNOCK, -1); chosen(gp, KNOCK); await go(C.wait(280)); set(C, gp, HIGH, -1); chosen(gp, HIGH); await go(C.wait(280)); }
      propDrop(gp, "chosen");
      diaryMark(D, "feathers", k + 1);
      setScene(run, { kind: "room", el: leg.c.el, feathers: k + 1, wx: wxOf(ctx) }, true);
      const hung1 = run.pk.set && firstBox(run.pk.set) && firstBox(run.pk.set).el.querySelector(`[data-pk="feather"][data-k="${k}"]`);
      if (hung1) run.fx(hung1, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      set(C, gp, STAND, -1);
      await go(C.wait(700));
      // she steps back and looks, head to one side
      await go(walkTo(C, girl, leg, girlx + 18, 30));
      set(C, girl, TILT, -1);
      await go(C.wait(4500));
      await go(Promise.all([fadeOff(C, gp, 600), fadeOff(C, girl, 600)]));
      return;
    }
    await go(enter(C, girl, leg.x1, floor, -1, 400));
    await go(walkTo(C, girl, leg, x0 + 66, Math.max(55, (leg.x1 - x0 - 66) / 4)));
    await go(C.wait(1200));
    for (let i = 0; i < 2; i++) {
      set(C, girl, NOD, -1);
      const at = onActor(girl, [28, 14]);
      rise(run, run.stage, S.puff, at.x - 6, at.y + 4, { up: 8, ms: 800, dx: -10 });
      await go(C.wait(500));
      set(C, girl, STAND, -1);
      const f = run.pk.set && firstBox(run.pk.set) && firstBox(run.pk.set).el.querySelector('[data-pk="feather"][data-k="2"]');
      if (f) { f.dataset.pkTurned = "1"; run.fx(f, [{ transform: "scaleX(1)" }, { transform: "scaleX(-1)" }, { transform: "scaleX(1)" }, { transform: "scaleX(-1)" }, { transform: "scaleX(1)" }], { duration: 2200 }); }
      set(C, girl, TILT, -1);
      await go(C.wait(2600));
    }
    await go(C.wait(2000));
    await go(fadeOff(C, girl, 600));
  });
}
async function tableScene(run, ctx, p, D) {
  await indoors(run, ctx, p, D, async (C, leg, L, S, t) => {
    const whos = t.narrow ? ["gramps", "boyP"] : ["gramps", "boyP", "mother", "smallP"];
    const xs = t.narrow ? [t.mid - 14, t.mid + 12] : [-40, -16, 12, 40].map((d) => t.mid + d);
    const cast = await arrive(run, C, leg, L, whos, xs, () => tableProp(C, S, t, leg, 1));
    const [gp, boy, mum, small] = cast;
    const half = (a, pose, name) => pin(run, a, S.half, pose, name || "half");
    if (t.narrow) { half(gp, REACH); half(boy, REACH); }
    await go(C.wait(900));
    if (!t.narrow) {
      // mother hands the halves round: two to the boy, who passes one on
      set(C, mum, LOW, -1);
      await go(C.wait(500));
      set(C, mum, REACH, -1);
      half(mum, REACH);
      await go(C.wait(600));
      set(C, boy, REACH, 1);
      await go(C.wait(400));
      propDrop(mum, "half");
      half(boy, REACH);
      set(C, mum, STAND, 1);
      await go(C.wait(500));
      set(C, boy, REACH, -1);
      set(C, gp, REACH, 1);
      half(boy, REACH);
      await go(C.wait(600));
      propDrop(boy, "half");
      half(gp, REACH);
      set(C, mum, REACH, -1);
      half(mum, REACH);
      set(C, boy, REACH, 1);
      await go(C.wait(600));
      propDrop(mum, "half");
      half(boy, REACH);
      set(C, mum, REACH, 1);
      half(mum, REACH);
      set(C, small, REACH, -1);
      await go(C.wait(600));
      propDrop(mum, "half");
      half(small, REACH);
      set(C, mum, STAND, -1);
    }
    // the two tap their halves together like a toast, and eat
    set(C, boy, REACH, -1);
    set(C, gp, REACH, 1);
    half(boy, REACH);
    half(gp, REACH);
    await go(C.wait(500));
    for (let i = 0; i < 2; i++) {
      run.move(gp.el.sq, [{ transform: "translateX(0)" }, { transform: "translateX(3px)" }, { transform: "translateX(0)" }], 400);
      run.move(boy.el.sq, [{ transform: "translateX(0)" }, { transform: "translateX(-3px)" }, { transform: "translateX(0)" }], 400);
      await go(C.wait(200));
      const at = handPoint(boy, REACH);
      rise(run, run.stage, S.spark, at.x, at.y - 4, { up: 8, ms: 600, dx: 0 });
      await go(C.wait(600));
    }
    for (const a of [gp, boy]) { set(C, a, EAT, a === gp ? 1 : -1); half(a, EAT); }
    if (small) { set(C, small, EAT, -1); half(small, EAT); }
    await go(C.wait(1200));
    for (const a of cast) propDrop(a, "half");
    for (let i = 0; i < 4; i++) { cast.forEach((a) => set(C, a, i % 2 ? STAND : NOD)); await go(C.wait(350)); }
    await go(C.wait(2500));
    await go(Promise.all(C.actors.map((a) => fadeOff(C, a, 600))));
  });
}
async function eggScene(run, ctx, p, D) {
  await indoors(run, ctx, p, D, async (C, leg, L, S, t) => {
    const giver = t.narrow ? "gramps" : "mother", gx = t.mid - 16;
    const small = person(run, C, "smallP", L, "small");
    const big = (a, sp, dy = 0) => { let img = a.el.querySelector('img[data-look="big"]:not([data-sf-leaving])'); if (img && img.sfWorn.sp !== sp) { img.remove(); img = null; } const x = Math.round((14 + 2) - sp.w / 2), y = a.h - sp.h + dy; return img || run.wear(a.el, sp, x, y, "big"); };
    await go(enter(C, small, leg.x1, leg.y, -1, 400));
    await go(walkTo(C, small, leg, gx, Math.max(60, (leg.x1 - gx) / 3.5)));
    set(C, small, STAND, 1);
    const g = person(run, C, giver, L, t.narrow ? "grandfather" : "mother");
    big(g, S.big0, -8);
    set(C, g, HOLD, -1);
    await go(enter(C, g, leg.x1, leg.y, -1, 400));
    set(C, g, HOLD, -1);
    g.still = HOLD;
    a_walk: { const d = -1; C.pose(g, HOLD, d); const x0 = g.x, x1 = gx + 30, ms = (Math.abs(x1 - x0) / Math.max(50, Math.abs(x1 - x0) / 4)) * 1000; g.x = x1; await go(C.move(g.el, [C.at(g, x0, g.y), C.at(g, x1, g.y)], ms)); }
    await go(C.wait(500));
    set(C, small, HOLD, 1);
    const from = { x: g.x, y: g.y - 6 }, to = { x: gx, y: leg.y + 5 };
    propDrop(g, "big");
    await go(C.toss(S.big0, 0, from, to, 6, 700, { attrs: 'data-pk="egg-going"' }));
    big(small, S.big0, 3);
    set(C, g, STAND, -1);
    await go(C.wait(2200));
    const open = async (sp, ms) => { big(small, sp, 3); set(C, small, sp === S.big2 ? LIFT : HOLD, 1); await go(C.wait(ms)); };
    await open(S.big2, 2600);
    await open(S.big0, 1800);
    await open(S.big1, 2600);
    await open(S.big2, 3500);
    await go(Promise.all([fadeOff(C, g, 600), fadeOff(C, small, 600)]));
  });
}

// ---- outdoors: the hidden egg, the hen
async function hunt(run, ctx) {
  const all = byTop(DECOR.forPass(run.owner), (c) => c.width >= MIN && c.room >= ROOM), c = all[0], L = looks(ctx, false), S = things();
  if (!c) return bottom(run, ctx, ["boyP", "smallP"], L, { egg: true });
  const leg = legOf(c), w = leg.x1 - leg.x0, ex = Math.round(leg.x0 + w * 0.45);
  if (run.pk.set) setScene(run, { kind: "none", el: c.el });
  await castPass(run, { side: -1, legs: [leg], speed: 45, stand: STAND }, async (C) => {
    const egg = stand(C, S.eggTop, "egg", ex, leg.y);
    const boy = person(run, C, "boyP", L, "boy"), girl = person(run, C, "smallP", L, "small");
    const speed = Math.max(36, Math.min(110, w / 8));
    await go(enter(C, boy, leg.x1, leg.y, -1, 500));
    // he walks past with his hand over his eyes, looking far away
    C.cycle(boy, SHW, 2, 600, -1);
    const stopAt = Math.max(leg.x0 + 12, ex - 44), bx = boy.x;
    boy.x = stopAt;
    const walkBoy = C.move(boy.el, [C.at(boy, bx, leg.y), C.at(boy, stopAt, leg.y)], (Math.abs(bx - stopAt) / speed) * 1000).then((ok) => ok && (set(C, boy, SHADE, -1), true));
    await go(Promise.all([walkBoy, C.wait(1800).then(async (ok) => ok && (await enter(C, girl, leg.x1, leg.y, -1, 500)) && walkTo(C, girl, leg, ex + 24, speed))]));
    await go(C.wait(600));
    set(C, girl, NOD, -1); // she looks at the egg
    await go(C.wait(1500));
    set(C, girl, TILT, -1); // and at him
    await go(C.wait(1500));
    set(C, girl, STAND, -1);
    await go(walkTo(C, boy, leg, ex - 16, 40));
    set(C, boy, NOD, 1);
    await go(C.wait(800));
    set(C, boy, LOW, 1);
    await go(C.wait(400));
    egg.el.remove();
    await go(C.toss(S.egg, 0, { x: ex, y: leg.y }, { x: handPoint(boy, HIGH).x, y: handPoint(boy, HIGH).y }, 10, 600, { attrs: 'data-pk="found"' }));
    set(C, boy, HIGH, 1);
    pin(run, boy, S.egg, HIGH, "egg", S.egg.w / 2, S.egg.h - 4);
    set(C, girl, CLAP, -1);
    for (let i = 0; i < 9; i++) { set(C, girl, i % 2 ? CLAP : CLAPB, -1); await go(C.wait(260)); }
    set(C, girl, STAND, -1);
    pin(run, boy, S.egg, STAND, "egg");
    set(C, boy, STAND, -1);
    await go(Promise.all([
      walkTo(C, boy, leg, leg.x0, speed).then((ok) => ok && fadeOff(C, boy)),
      C.wait(900).then(async (ok) => ok && (await walkTo(C, girl, leg, leg.x0, speed)) && fadeOff(C, girl)),
    ]));
  });
}
async function yard(run, ctx, p, D) {
  const at = stageCard(run, D), c = at && at.c, L = looks(ctx, false), S = things(), storm = ctx.family === "storm", snow = ctx.family === "snow";
  if (c) setScene(run, { kind: "house", el: c.el, side: at.side, open: 0, lit: ctx.phase === "night" || ctx.family === "fog", feathers: p.house, snow });
  const leg = c ? legOf(c) : null;
  await castPass(run, { side: -1, legs: leg ? [leg] : null, speed: 34, stand: 0 }, async (C) => {
    const hen = C.actor(S.hen, "hen", { n: 2, cycle: 320 });
    const chicks = [0, 1, 2].map(() => C.actor(S.chick, "chick", { n: 2, cycle: 220 }));
    const girl = leg ? person(run, C, "smallP", L, "small") : null;
    const all = girl ? [hen, ...chicks, girl] : [hen, ...chicks], gaps = [0, 20, 34, 48, 68];
    if (!leg) {
      await go(Promise.all(all.map(async (a, i) => { await go(C.wait(gaps[i] * 45)); C.pose(a, -1, -1); await go(C.move(a.el, [C.at(a, C.vw + 30, C.vh - 4), C.at(a, -30, C.vh - 4)], 14000)); })));
      return;
    }
    const w = leg.x1 - leg.x0, speed = Math.max(26, Math.min(70, w / 9)), from = leg.x1, mid = Math.round(!storm ? leg.x0 + w * 0.3 : at.side > 0 ? leg.x0 + 20 : leg.x1 - 110);
    const to = (a, x1, d, f) => { const x0 = a.x; a.x = x1; if (a === girl) C.cycle(a, CRW, 2, 420, d); else C.pose(a, -1, d); return C.move(a.el, [C.at(a, x0, leg.y), C.at(a, x1, leg.y)], (Math.abs(x1 - x0) / speed) * 1000).then((ok) => { if (ok) { if (a === girl) set(C, a, CROUCH, d); else C.pose(a, 0, d); } return ok; }); };
    const show = (a) => { C.place(a, from, leg.y, -1); if (a === girl) set(C, a, CROUCH, -1); else C.pose(a, 0, -1); return C.move(a.el, [{ ...C.at(a, from, leg.y), opacity: 0 }, { ...C.at(a, from, leg.y), opacity: 1 }], 400); };
    let trackAt = from;
    const tracks = () => snow && follow(run, hen.el, (pos) => {
      if (C.halted || Math.abs(pos.x - trackAt) < 16 || pos.x > from - 14) return;
      trackAt = pos.x;
      const t = stand(C, S.track, "track", pos.x + 10, leg.y + 1);
      hen.el.before(t.el);
    }, 80);
    await go(Promise.all(all.map(async (a, i) => {
      await go(C.wait((gaps[i] / speed) * 1000));
      await go(show(a));
      if (a === hen) tracks();
      await go(to(a, mid + gaps[i], -1));
    })));
    // she stops, turns and counts them
    C.pose(hen, 0, 1);
    await go(C.wait(600));
    for (let i = 0; i < 3; i++) {
      C.pose(hen, 2, 1);
      run.move(chicks[i].el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0)" }], 400);
      await go(C.wait(450));
      C.pose(hen, 0, 1);
      await go(C.wait(350));
    }
    await go(C.wait(600));
    await go(Promise.all(all.map(async (a, i) => {
      await go(C.wait((gaps[i] / speed) * 1000));
      if (a === hen) tracks();
      await go(to(a, leg.x0, -1));
      await go(fadeOff(C, a, 500));
    })));
    await go(Promise.all(C.actors.filter((a) => a.el.dataset.sfActor === "track").map((a) => fadeOff(C, a, 700))));
  });
}

const SCENES = { round, still, draw, share, twigs: twigsScene, table: tableScene, egg: eggScene, hunt, yard };
// The indoor scenes, without a card for them, pass along the bottom as the day says.
function noCard(run, ctx, p) {
  const L = looks(ctx, false);
  if (p.day === "thu" || p.day === "sat") return bottom(run, ctx, ["tallW", "boyW", "smallW"], L);
  if (p.day === "sun") return bottom(run, ctx, ["boyP", "smallP"], L, { egg: true });
  if (p.day === "mon") return yard(run, ctx, p, {});
  return bottom(run, ctx, ["gramps"], L, { ms: 16000, name: "grandfather" });
}
const INDOOR = ["draw", "share", "twigs", "table", "egg"];
async function pask(run, ctx) {
  run.pk = run.pk || {};
  run.pkSide = -(run.pkSide || -1);
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "pkDate", {}), p = planOf(ctx, D.st), key = `${p.day}.${p.slot}`;
  diaryMark(D, "turn", { ...D.st.turn, [key]: ((D.st.turn || {})[key] || 0) + 1 });
  if (INDOOR.includes(p.scene) && !roomy(run).length) return noCard(run, ctx, p);
  await SCENES[p.scene](run, ctx, p, D);
  await run.sleep(1200);
}

defineSeason({
  id: "pask-se",
  name: "Påsk",
  aka: ["Påskafton", "Skärtorsdag", "Långfredag", "Påskdagen", "Annandag påsk"],
  since: "0.3.7",
  cultures: ["sweden"],
  date: DATE.westernEaster(-1, 3),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play: pask,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "small", select: '[data-sf-actor="small"]' },
    decor: { name: "the room", id: "pask", min: 1 },
  },
  internals: {
    ART, PK_PAL, PEOPLE, SHEETS, VARIANTS, THINGS, TURNS, SCENES, sceneOf, planOf, featherFloor, looks, sheetKey, figure, houseRows, tableSpots, handAt, POTS, FOG_STEPS, fogged, TIES,
    STAND, REACH, HIGH, CURTSY, CROUCH, FACE, NOSE, NOSEUP, SHADE, SCARF, UP, CRW, POSES,
  },
});
