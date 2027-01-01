// vaffeldagen-se: Våffeldagen (Sweden, 25 March, the day only): a father, a grandmother and a boy make waffles in a kitchen on a card, amazed every time the iron opens, and the roof across the yard shows today's weather
//
// One kitchen on one card: a table with the bowl, the iron and the stack, a
// window behind its far end. Four sequences, picked from the part of the day
// (sceneOf): batter (the father whisks, the boy's chin on the bowl's edge),
// bake (ladle, shut, wait, open: a golden waffle, onto the stack), eat (cream
// and jam, handed over, bitten, the fallen cream wiped up) and sneak (the
// dark kitchen, the boy after the last waffle, the father already chewing).
// The stack and the batter are the date's record on the card. A card 200 to
// 260 px wide has the father and the boy and no window; with no card for it
// the boy walks along the bottom of the screen with a waffle on a plate.
//
// Everything on the card is one decoration drawn from a list of items (key →
// sprite, frame, place), so a redraw after a scroll finds the scene as it was.
// Places are in art px: x from the kitchen's left end, y above the card's edge.

const VA_PAL = {
  ...PAL,
  F: "#a86f48", G: "#b98058", // the father's and the boy's skin
  h: "#2a1e1a", // black hair
  W: "#e9e9ee", X: "#b9bcc8", // the plait
  J: "#3f72b5", j: "#2c548a", // the father's shirt
  A: "#f3efe6", Q: "#4f6f8f", // apron and its stripe
  M: "#3f8a58", m: "#2d6a42", // the green dress
  R: "#cf3b34", T: "#9c2a26", // the red jersey
  V: "#5d77b8", Y: "#ffd84a", // pyjamas and their spots
  z: "#3b3f4a", // trousers
  O: "#f0b843", q: "#b9772a", // the waffle and its grid
  E: "#f7e3a8", // batter
  I: "#23262e", i: "#4a4f5c", // the iron
  Z: "#cfd6e0", // white bowl's shade
  H: "#8a5a33", c: "#a9764a", // the table
  "1": "#a5d8f5", "2": "#f4b7a8", "3": "#e99a62", "4": "#1c2748", "5": "#8d9aac", "6": "#d5dbe2", // skies
  "7": "#a5402f", "8": "#4b4f59", "9": "#2a2e38", "0": "#c9ced6", // wall, roof, wet roof, fog roof
  C: "#f2c230", D: "#d8ecfa", // weathercock, frost and rain
};

// ---- the people: a head and a body with two arms to given hands
const HEAD = { W: 11, H: 11 };
// A head, 11 × 11, the chin on row 9: kind "dad" | "gran" | "boy"; mouth
// "smile" | "open" | "chew" | "bite"; ex: the eyes' glance.
function head(kind, mouth, ex = 0) {
  const g = grid(HEAD.W, HEAD.H), [P, H] = pen(g), s = kind === "dad" ? "F" : kind === "boy" ? "G" : "s";
  H(3, 7, 1, s); H(2, 8, 2, s); H(1, 9, 3, s); H(1, 9, 4, s); H(1, 9, 5, s); H(1, 9, 6, s); H(2, 8, 7, s); H(2, 8, 8, s); H(3, 7, 9, s);
  if (kind === "dad") { H(3, 7, 0, "h"); H(2, 8, 1, "h"); H(1, 9, 2, "h"); P(1, 3, "h"); P(9, 3, "h"); P(1, 4, "h"); P(9, 4, "h"); }
  if (kind === "gran") {
    for (let x = 2; x <= 8; x++) { P(x, 0, x % 2 ? "W" : "X"); P(x, 1, x % 2 ? "X" : "W"); }
    H(1, 9, 2, "W"); P(1, 1, "X"); P(9, 1, "X"); P(0, 2, "W"); P(10, 2, "W");
    for (let y = 3; y <= 5; y++) { P(1, y, "W"); P(9, y, "W"); }
  }
  if (kind === "boy") {
    [1, 3, 5, 7, 9].forEach((x) => P(x, 0, "h")); H(1, 9, 1, "h"); H(0, 10, 2, "h"); H(0, 2, 3, "h"); H(8, 10, 3, "h"); P(4, 3, "h"); P(6, 3, "h"); P(1, 4, "h"); P(9, 4, "h"); P(0, 4, "h"); P(10, 4, "h");
  }
  P(3 + ex, 5, "k"); P(7 + ex, 5, "k");
  if (kind === "dad") { H(3, 7, 7, "h"); P(3, 8, "h"); P(7, 8, "h"); }
  if (mouth === "open") { H(4, 6, 8, "k"); P(4, 9, "k"); P(5, 9, "d"); P(6, 9, "k"); }
  else if (mouth === "chew") { H(5, 6, 8, "k"); P(2, 7, "d"); }
  else if (mouth === "bite") { H(4, 6, 8, "k"); P(5, 9, "k"); }
  else { P(4, 8, "k"); P(5, kind === "dad" ? 8 : 9, "k"); P(6, 8, "k"); if (kind !== "dad") { P(5, 8, s); P(4, 8, "k"); } }
  return out(g);
}
// The boy's head laid on its ear, for an ear on the table: the chin to the
// left, the curls to the right, the eyes one above the other.
const LAID = ["...GGGhhh..", ".GGGGGGhhh.", "GGkGGGGhhhh", "GGGGGGGGhhh", "GkGGGGGhhhh", "GkkGGGGhhh.", "GGkGGGhhhh.", ".GGGGhhhh.."];
// The frame sizes; the body's middle column; the shoulder row when upright.
const SIZE = { dad: [25, 28], gran: [25, 28], boy: [21, 21] };
function person(kind, o, v) {
  const [w, h] = SIZE[kind], mid = (w - 1) / 2, g = grid(w, h), [P, H] = pen(g);
  const boy = kind === "boy", s = kind === "dad" ? "F" : boy ? "G" : "s";
  const pj = v.pj, coat = boy ? (pj ? "V" : "R") : kind === "dad" ? "J" : "M";
  const drop = o.drop || 0, lean = o.lean || 0, neck = 10 + drop;
  const hipX = mid + Math.round(lean / 3), chestX = mid + Math.round((lean * 2) / 3);
  if (boy) {
    for (let y = neck; y <= 15 + Math.min(1, drop); y++) H(chestX - 3, chestX + 3, y, coat);
    const leg = o.step || 0;
    for (const [x0, up] of [[mid - 3, leg === 1], [mid + 1, leg === 2]]) {
      for (let y = 16; y <= (up ? 18 : 19); y++) H(x0, x0 + 2, y, pj ? "V" : "z");
      H(x0, x0 + 2, up ? 19 : 20, v.socks ? "A" : pj ? s : "a");
      if (v.socks) H(x0, x0 + 2, up ? 18 : 19, "A");
    }
    if (pj) [[mid - 2, 11], [mid + 2, 13], [mid, 14], [mid - 2, 17], [mid + 2, 18]].forEach(([x, y]) => P(x, y + (y < 16 ? drop : 0), "Y"));
  } else if (kind === "dad") {
    for (let y = neck; y <= 21; y++) H(chestX - 4, chestX + 4, y, coat);
    for (let y = neck + 2; y <= 22; y++) for (let x = chestX - 3; x <= chestX + 3; x++) P(x, y, (x - chestX + 9) % 2 ? "A" : "Q");
    P(chestX - 3, neck + 1, "Q"); P(chestX + 3, neck + 1, "Q");
    for (const [x0, up] of [[hipX - 4, o.step === 1], [hipX + 2, o.step === 2]]) { for (let y = 23; y <= (up ? 25 : 26); y++) H(x0, x0 + 2, y, "z"); H(x0, x0 + 2, up ? 26 : 27, "k"); }
  } else {
    for (let y = neck; y <= 24; y++) { const half = 4 + Math.floor((y - neck) / 6); H(chestX - half, chestX + half, y, coat); }
    H(chestX - 2, chestX + 2, neck, "A"); H(chestX - 4, chestX + 4, neck + 7, "m");
    for (const [x0, x1, shoe, up] of [[mid - 3, mid - 2, mid - 4, o.step === 1], [mid + 2, mid + 3, mid + 2, o.step === 2]]) {
      for (let y = 25; y <= (up ? 25 : 26); y++) H(x0, x1, y, v.socks ? "A" : "s");
      H(shoe, shoe + 2, up ? 26 : 27, "a");
    }
  }
  // the head: upright, or on its ear
  const hx = mid + lean - 5, hy = neck - 10;
  let hd = head(kind, o.mouth || "smile", o.ex || 0);
  if (o.ear) hd = LAID;
  hd.forEach((row, y) => [...row].forEach((ch, x) => ch !== "." && P(hx + x, hy + y + (o.ear ? 1 : 0), ch)));
  // the arms, in the shirt's shade, from the shoulders to the hands (short sleeves when hot)
  const sleeve = boy ? (pj ? "V" : "T") : kind === "dad" ? "j" : "m";
  armsOf(kind, o).forEach(([x, y], i) => {
    const sx = chestX + (i ? 1 : -1) * (boy ? 3 : 4), sy = neck + 1;
    const mx = Math.round((sx + x) / 2), my = Math.round((sy + y) / 2), low = v.hot ? s : sleeve;
    line(g, sx, sy, mx, my, sleeve); line(g, sx, sy + 1, mx, my + 1, sleeve);
    line(g, mx, my, x, y, low); line(g, mx, my + 1, x, y + 1, low);
    P(x, y, s); P(x + 1, y, s); P(x, y + 1, s); P(x + 1, y + 1, s);
  });
  return out(g);
}
// A pose's two hands (left, right; the top left of each 2 × 2 hand).
function armsOf(kind, o) {
  if (o.arms) return o.arms;
  const boy = kind === "boy", mid = (SIZE[kind][0] - 1) / 2, y = (boy ? 14 : 19) + (o.drop || 0) / 2;
  return [[mid - (boy ? 6 : 7), Math.floor(y)], [mid + (boy ? 5 : 6), Math.floor(y)]];
}
// The poses, hands in the frame's px (dad and gran: middle column 12; boy: 10).
const POSES = {
  dad: {
    rest: {},
    whiskA: { arms: [[3, 9], [18, 19]], ex: -1 },
    whiskB: { arms: [[5, 9], [18, 19]], ex: -1 },
    lift: { arms: [[7, 1], [18, 19]], ex: -1, mouth: "open" },
    ladleBowl: { arms: [[3, 6], [18, 19]], ex: -1 },
    ladleIron: { arms: [[5, 19], [19, 9]], ex: 1 },
    handle: { arms: [[5, 19], [18, 16]], ex: 1 },
    handleUp: { arms: [[5, 19], [18, 9]], ex: 1 },
    wait: { drop: 3, lean: 4, ex: 1, arms: [[9, 19], [18, 17]] },
    amaze: { mouth: "open", ex: 1, arms: [[2, 7], [21, 7]] },
    fork1: { arms: [[5, 19], [19, 13]], ex: 1 },
    fork2: { arms: [[5, 19], [20, 9]], ex: 1 },
    give: { arms: [[5, 19], [20, 13]], ex: 1 },
    spoon: { arms: [[3, 14], [18, 19]], ex: -1 },
    wipe: { drop: 2, lean: 3, ex: 1, arms: [[6, 18], [21, 17]] },
    toMouth: { arms: [[5, 19], [13, 11]], mouth: "open" },
    nodUp: { arms: [[5, 19], [19, 13]], ex: 1, mouth: "chew" },
    nodDown: { drop: 3, arms: [[5, 19], [19, 14]], ex: 1, mouth: "chew" },
    chew: { mouth: "chew", ex: 1 },
    chew2: { ex: 1 },
    grab: { arms: [[5, 19], [20, 14]], ex: 1, mouth: "chew" },
    // the grandmother's part, on a narrow card
    lay: { arms: [[6, 19], [20, 12]], ex: 1 },
    spread: { arms: [[6, 19], [20, 11]], ex: 1 },
    pluck: { arms: [[6, 19], [20, 16]], ex: 1, lean: 2 },
    pull: { arms: [[6, 19], [17, 13]], ex: 1 },
  },
  gran: {
    rest: {},
    lay: { arms: [[6, 19], [20, 12]], ex: 1 },
    spoon: { arms: [[3, 14], [18, 19]], ex: -1 },
    spread: { arms: [[6, 19], [20, 11]], ex: 1 },
    give: { arms: [[6, 19], [20, 11]], ex: 1 },
    wait: { drop: 3, lean: -4, ex: -1, arms: [[6, 17], [15, 19]] },
    amaze: { mouth: "open", ex: -1, arms: [[2, 7], [21, 7]] },
    pluck: { arms: [[6, 19], [20, 16]], ex: 1, lean: 2 },
    pull: { arms: [[6, 19], [17, 13]], ex: 1 },
    wipe: { drop: 2, lean: 3, ex: 1, arms: [[8, 18], [21, 17]] },
    toMouth: { arms: [[6, 19], [13, 11]], mouth: "open" },
    nodUp: { ex: 1, mouth: "chew" },
    nodDown: { drop: 4, ex: 1, mouth: "chew" },
  },
  boy: {
    rest: {},
    chinL: { lean: -1, arms: [[5, 13], [14, 13]], ex: 1 },
    chinC: { drop: 2, lean: 1, arms: [[5, 14], [14, 14]], ex: 1 },
    chinR: { lean: 3, arms: [[5, 13], [14, 13]], ex: 1 },
    chinB: { lean: 1, arms: [[5, 13], [14, 13]], ex: 1 },
    wait: { ex: -1 },
    ear: { ear: true, drop: 2, lean: -1, arms: [[4, 14], [15, 14]] },
    amaze: { mouth: "open", ex: -1, arms: [[1, 7], [18, 7]] },
    finger: { lean: -2, drop: 1, ex: -1, arms: [[2, 11], [14, 14]] },
    finger2: { lean: -2, drop: 1, ex: -1, arms: [[2, 9], [14, 14]] },
    take: { ex: -1, arms: [[2, 5], [14, 14]] },
    offer: { ex: -1, arms: [[3, 9], [14, 14]] },
    look: { drop: 3, lean: -3, ex: -1, arms: [[3, 14], [14, 15]] },
    hold: { ex: -1, arms: [[4, 12], [14, 12]] },
    bite: { mouth: "bite", drop: 1, lean: -2, ex: -1, arms: [[5, 11], [12, 11]] },
    chew: { mouth: "chew", ex: -1, arms: [[4, 12], [13, 12]] },
    down: { drop: 2, lean: -2, ex: -1, mouth: "open", arms: [[4, 12], [13, 12]] },
    point: { ex: -1, arms: [[0, 2], [14, 14]], mouth: "open" },
    deep: { ex: -1, arms: [[2, 4], [2, 14]], mouth: "open" },
    reach: { ex: -1, arms: [[1, 8], [13, 14]] },
    tip1: { step: 1, ex: -1, arms: [[3, 11], [16, 11]] },
    tip2: { step: 2, ex: -1, arms: [[3, 11], [16, 11]] },
    face: { ex: -1, mouth: "open" },
    halves: { ex: -1, arms: [[1, 12], [15, 12]] },
    together: { ex: -1, arms: [[6, 12], [11, 12]] },
  },
};
// The same hands with one foot lifted, for walking to another place.
for (const [kind, list] of [["dad", ["rest", "lay", "spread", "fork2"]], ["gran", ["rest", "lay", "spread"]]]) {
  for (const n of list) for (const step of [1, 2]) POSES[kind][`${n}${step}`] = { ...POSES[kind][n], step };
}
const NAMES = { dad: Object.keys(POSES.dad), gran: Object.keys(POSES.gran), boy: Object.keys(POSES.boy) };
const frameNo = (kind, pose) => Math.max(0, NAMES[kind].indexOf(pose));
const cast = (kind, v = {}) => NAMES[kind].map((n) => person(kind, POSES[kind][n], v));
// Where a pose's hand is in the kitchen (art px), the figure's middle at cx, its feet at y.
function handAt(kind, pose, i, cx, y = 0) {
  const [w, h] = SIZE[kind], [hx, hy] = armsOf(kind, POSES[kind][pose])[i];
  return [cx + hx + 1 - w / 2, y + h - hy - 1];
}

// ---- the boy outdoors (no card for it): a plate with a waffle in both hands
// Frames: 0, 1 walking, 2 the bite (bent to the plate), 3 standing, then 4, 5
// walking with cream on his nose.
function walker(coat, f) {
  const g = grid(17, 22), [P, H] = pen(g), bite = f === 2, step = f === 0 || f === 4 ? 1 : f === 1 || f === 5 ? 2 : 0;
  const c = coat === "wet" ? "Y" : coat === "cold" ? "j" : "R", dn = bite ? 5 : coat === "plain" ? 0 : 1;
  for (let y = 10 + Math.min(dn, 3); y <= 16; y++) H(4, 11, y, c);
  for (const [x0, up] of [[4, step === 1], [9, step === 2]]) { for (let y = 17; y <= (up ? 19 : 20); y++) H(x0, x0 + 2, y, "z"); H(x0, x0 + 3, up ? 20 : 21, "a"); }
  head("boy", bite ? "bite" : "smile", 1).forEach((row, y) => [...row].forEach((ch, x) => ch !== "." && P(x + 3 + (bite ? 1 : 0), y + dn, ch)));
  if (coat === "wet") { H(6, 11, dn, c); H(4, 13, dn + 1, c); H(3, 14, dn + 2, c); for (let y = dn + 3; y <= dn + 8; y++) { P(3, y, c); P(4, y, c); P(14, y, c); } }
  if (coat === "cold") { H(5, 12, dn, "R"); H(4, 13, dn + 1, "R"); H(4, 13, dn + 2, "R"); P(8, dn - 1, "A"); P(9, dn - 1, "A"); H(4, 11, 10 + Math.min(dn, 3), "R"); }
  if (f > 3 || f === 3) { P(10, dn + 6, "n"); P(11, dn + 6, "n"); P(11, dn + 7, "n"); }
  // arms to the plate, held level before him
  line(g, 5, 12 + (bite ? 2 : 0), 8, 14, c === "R" ? "T" : c === "Y" ? "C" : "J"); line(g, 10, 12 + (bite ? 2 : 0), 13, 14, c === "R" ? "T" : c === "Y" ? "C" : "J");
  H(7, 16, 15, "n"); H(8, 15, 16, "Z");
  H(9, 14, 13, "O"); H(9, 14, 14, "q"); P(10, 13, "q"); P(12, 13, "q");
  H(7, 8, 14, "G"); H(15, 16, 14, "G");
  return out(g);
}

// ---- the things
const rowsOf = (w, h, draw) => { const g = grid(w, h); draw(g, ...pen(g)); return out(g); };
// The waffle lifted: a round golden disc with a grid, 9 × 9.
const disc = (g, x0, y0) => {
  const half = [2, 3, 4, 4, 4, 4, 4, 3, 2];
  half.forEach((n, y) => { for (let x = 4 - n; x <= 4 + n; x++) px(g, x0 + x, y0 + y, x === 4 - n || x === 4 + n || y === 0 || y === 8 ? "q" : x % 3 === 1 || y % 3 === 1 ? "q" : "O"); });
};
// The iron, 17 × 17, its foot on the bottom row; the handle points left.
// 0 shut, 1 open and empty, 2 open with batter, 3 open with a golden waffle.
function iron(f) {
  return rowsOf(17, 17, (g, P, H) => {
    H(5, 15, 16, "I"); H(4, 16, 15, "I");
    if (f === 0) {
      H(4, 16, 14, "i"); H(4, 16, 13, "I"); H(5, 15, 12, "I"); H(7, 13, 11, "i"); H(0, 3, 13, "a"); H(0, 3, 14, "a"); P(16, 12, "i");
      return;
    }
    // the lid stands up at the back, on its hinge: a round plate with a grid
    [2, 4, 5, 6, 5, 4, 2].forEach((n, y) => { for (let x = 10 - n; x <= 10 + n; x++) P(x, y, Math.abs(x - 10) === n || y === 0 || y === 6 ? "I" : x % 3 === 0 || y % 3 === 0 ? "I" : "i"); });
    H(8, 12, 7, "I"); H(0, 3, 2, "a"); H(0, 3, 3, "a");
    // the lower plate, round too, seen a little from above: its grid, the batter or a golden waffle
    const low = [2, 4, 5, 6, 6, 6, 5, 4, 2];
    low.forEach((n, y) => {
      for (let x = 10 - n; x <= 10 + n; x++) {
        const rim = Math.abs(x - 10) === n || y === 0 || y === 8, grid_ = x % 3 === 1 || y === 3 || y === 6;
        const edge = !rim && (Math.abs(x - 10) === n - 1 || y === 1 || y === 7);
        P(x, 8 + y, rim ? "I" : f === 1 ? (grid_ ? "I" : "i") : f === 2 ? "E" : edge || grid_ ? "q" : "O");
      }
    });
    H(0, 3, 11, "a"); H(0, 3, 12, "a");
  });
}
// The stack on its plate: n waffles seen from the side, each with its own
// edge; even: lined up, after the boy's finger.
const stack = (n, even) => rowsOf(15, 16, (g, P, H) => {
  H(1, 13, 14, "n"); H(3, 11, 15, "Z");
  for (let k = 0; k < n; k++) {
    const y = 12 - 2 * k, x = 2 + (even ? 0 : k % 2);
    H(x, x + 9, y, "O"); H(x, x + 9, y + 1, "q"); P(x + 2, y, "q"); P(x + 5, y, "q"); P(x + 8, y, "q");
  }
});
// The plate the grandmother lays: 0 empty, 1 a waffle, 2 with cream, 3 with cream and jam.
const plate = (n) => rowsOf(13, 7, (g, P, H) => {
  const lean = n > 3, f = lean ? n - 2 : n;
  H(0, 12, 5, "n"); H(2, 10, 6, "Z");
  if (f) { H(2, 10, 2, "O"); H(1, 11, 3, "O"); H(1, 11, 4, "q"); [3, 6, 9].forEach((x) => { P(x, 2, "q"); P(x, 3, "q"); }); }
  if (f > 1 && !lean) { H(3, 6, 1, "n"); H(3, 6, 2, "n"); H(4, 5, 0, "n"); }
  if (f > 2 && !lean) { H(4, 5, 1, "R"); P(4, 0, "n"); H(4, 5, 2, "d"); }
  // slumped to one side and running over the edge
  if (lean) { H(1, 2, 0, "n"); H(0, 4, 1, "n"); H(0, 3, 2, "n"); H(4, 6, 2, "Z"); H(0, 2, 3, "Z"); H(0, 1, 4, "n"); P(0, 5, "Z"); if (f > 2) { H(3, 4, 1, "R"); H(3, 4, 2, "d"); } }
});
// What is held: 0 the whole waffle on a fork (the fork's end at the bottom),
// 1 folded, 2 folded and bitten, 3 a torn corner, 4 a half, 5 the other half.
const held = (f) => rowsOf(9, 13, (g, P, H, V) => {
  if (f === 0) { disc(g, 0, 0); V(4, 9, 12, "0"); P(3, 9, "0"); P(5, 9, "0"); return; }
  if (f === 1 || f === 2) {
    const end = f === 2 ? 6 : 8;
    H(0, end, 9, "O"); H(0, end, 10, "O"); H(0, end, 11, "q"); H(0, end, 12, "O"); P(2, 9, "q"); P(5, 9, "q"); H(1, 4, 8, "n");
    if (f === 2) P(6, 10, ".");
    return;
  }
  if (f === 3) { H(2, 3, 10, "O"); H(2, 4, 11, "O"); P(3, 11, "q"); H(2, 4, 12, "q"); return; }
  if (f === 6) { H(3, 6, 9, "O"); H(2, 6, 10, "O"); H(3, 6, 11, "q"); H(2, 6, 12, "O"); P(5, 9, "q"); H(3, 4, 8, "n"); P(6, 10, "."); return; }
  // half a round waffle, broken edge ragged
  const whole = grid(9, 9);
  disc(whole, 0, 0);
  for (let y = 0; y < 9; y += 1) for (let x = 0; x < 5; x++) {
    const ch = whole[y][f === 4 ? x : x + 4];
    if (ch !== "." && !(y % 2 && x === (f === 4 ? 4 : 0))) P(x + 2, y + 4, ch);
  }
});
// The bowl: 0 with pale batter, 1 clean.
const bowl = (f) => rowsOf(13, 8, (g, P, H) => {
  H(0, 12, 0, "n"); H(1, 11, 1, f ? "Z" : "E");
  H(0, 12, 2, "u"); H(1, 11, 3, "n"); H(1, 11, 4, "n"); H(2, 10, 5, "n"); H(3, 9, 6, "Z"); H(4, 8, 7, "Z");
});
// The whisk (0) and the ladle full (1) or empty (2): the handle's end at the top right.
const tool = (f) => rowsOf(7, 9, (g, P) => {
  line(g, 6, 0, 2, 4, "0");
  if (f === 0) [[1, 4], [0, 5], [0, 6], [1, 7], [3, 6], [3, 5], [2, 8], [1, 6], [2, 6]].forEach(([x, y]) => P(x, y, "0"));
  else [[0, 5], [1, 5], [2, 5], [3, 5], [0, 6], [1, 6], [2, 6], [3, 6], [1, 7], [2, 7]].forEach(([x, y]) => P(x, y, f === 2 ? "0" : y === 5 ? "E" : "i"));
});
// The batter's ribbon from the whisk, two shapes.
const RIBBON = [["E..", "E..", ".E.", ".E.", "..E", "..E", ".E."], [".E.", ".E.", "E..", "E..", ".E.", "..E", "..E"]];
// Cream bowl with its spoon (0; 1 leaning in the heat) and the jam jar (2).
const toppings = (f) => rowsOf(7, 11, (g, P, H) => {
  if (f === 2) { line(g, 5, 0, 3, 4, "0"); H(1, 5, 4, "A"); H(0, 6, 5, "d"); for (let y = 6; y <= 9; y++) H(0, 6, y, "R"); H(1, 5, 10, "d"); H(1, 2, 7, "2"); return; }
  line(g, 6, 0, 4, 4, "0");
  const t = f === 1 ? 2 : 0;
  H(2 + t, 3 + t, 4, "n"); H(1 + t, 4 + t, 5, "n"); H(1, 5, 6, "n");
  H(0, 6, 7, "u"); H(0, 6, 8, "n"); H(1, 5, 9, "n"); H(2, 4, 10, "Z");
});
// The cream fallen on the table (0; 1 half wiped).
const BLOB = [["...nn....", "..nnnn...", ".nnnnnnn.", "nnnnnnnnn"], [".........", ".........", ".....nn..", "....nnnnn"]];
const FIST = (s) => [s + s, s + s];
const steam = [[".55.....", "55......", ".55...55", "..55.55.", "......55", ".....55."], ["55......", ".55.....", "55...55.", ".....55.", "....55..", ".....55."]];
const STEAM_UP = [["..55..", "..55..", "..55..", "..55..", "..55..", "..55.."], ["..55..", "..55..", "......", "..55..", "..55..", "..55.."]];
// The table, w px wide: the top and two legs, 9 rows.
const table = (w) => rowsOf(w, 9, (g, P, H) => {
  H(0, w - 1, 0, "c"); H(0, w - 1, 1, "H"); H(2, w - 3, 2, "a");
  for (let y = 3; y <= 8; y++) { H(3, 5, y, "H"); H(w - 6, w - 4, y, "H"); }
});
const STOOL = ["lllllllll", ".bbbbbbb.", ".b.....b.", ".b.....b.", ".bbbbbbb.", ".b.....b.", ".b.....b."];
// The window, 30 × 30, and the yard in it. sky: its colour letter; roof:
// "dry" | "wet" | "snow" | "fog".
function pane(sky, roof) {
  return rowsOf(30, 30, (g, P, H, V) => {
    for (let y = 0; y < 30; y++) H(0, 29, y, sky);
    if (sky === "4") [[5, 5], [12, 8], [23, 4], [19, 11]].forEach(([x, y]) => P(x, y, "n"));
    const r = roof === "snow" ? "n" : roof === "wet" ? "9" : roof === "fog" ? "0" : "8";
    // the neighbour's house: a red wall and, over it, the ridge of its roof
    for (let y = 22; y < 30; y++) H(3, 26, y, roof === "fog" ? "6" : "7");
    if (roof !== "fog") { H(8, 10, 24, "Y"); H(8, 10, 25, "Y"); H(19, 21, 24, "n"); H(19, 21, 25, "n"); }
    for (let y = 15; y <= 21; y++) H(9 - (y - 15), 20 + (y - 15), y, r);
    H(9, 20, 15, roof === "snow" ? "n" : roof === "fog" ? "0" : "9"); H(2, 27, 22, roof === "snow" ? "Z" : roof === "fog" ? "0" : "9");
    if (roof === "wet") [[10, 17], [11, 18], [17, 19], [18, 20], [7, 20]].forEach(([x, y]) => P(x, y, "D"));
    // the frame and the glazing bar between the two panes
    H(0, 29, 0, "A"); H(0, 29, 1, "l"); H(0, 29, 28, "l"); H(0, 29, 29, "A"); V(0, 0, 29, "A"); V(29, 0, 29, "A"); V(1, 1, 28, "l"); V(28, 1, 28, "l"); V(14, 1, 28, "A"); V(15, 1, 28, "l");
  });
}
const SKIES = ["1", "2", "3", "4", "5", "6"], ROOFS = ["dry", "wet", "snow", "fog"];
const PANES = SKIES.flatMap((s) => ROOFS.map((r) => pane(s, r)));
// The weathercock on the ridge, three ways round.
const COCK = [["..C...", "R.CC..", ".CCCCC", "..CC..", "...0..", "...0.."], ["..CR..", "..CC..", "..CC..", "..CC..", "...0..", "...0.."], ["...C..", "..CC.R", "CCCCC.", "..CC..", "...0..", "...0.."]];
// Drops on the panes, flakes beyond them, two steps each.
const WET = [0, 1].map((f) => rowsOf(26, 26, (g, P, H, V) => [[2, 2], [8, 9], [5, 18], [11, 3], [17, 14], [22, 5], [20, 20], [9, 22], [24, 13]].forEach(([x, y]) => V(x, (y + f * 4) % 23, (y + f * 4) % 23 + 2, "D"))));
const SNOW = [0, 1].map((f) => rowsOf(26, 26, (g, P) => [[2, 3], [8, 11], [4, 19], [12, 6], [18, 2], [22, 12], [16, 17], [10, 23], [23, 22], [6, 7]].forEach(([x, y]) => { const yy = (y + f * 3) % 24; P(x + f, yy, "n"); P(x + f + 1, yy, "n"); P(x + f, yy + 1, "n"); })));
// A bare branch lashing behind the panes.
const BRANCH = [0, 1].map((f) => rowsOf(26, 16, (g, P, H) => {
  const d = f * 4;
  line(g, 0, 2, 12, 6 + d, "a"); line(g, 0, 3, 12, 7 + d, "a"); line(g, 12, 6 + d, 23, 4 + d * 2, "a"); line(g, 7, 4 + d / 2, 13, 0 + d, "a"); line(g, 14, 6 + d, 19, 11 + d / 2, "a");
}));
// Frost flowers in the corners of the two panes.
const FROST = rowsOf(26, 26, (g, P) => {
  for (const [cx, cy, dx, dy] of [[0, 0, 1, 1], [25, 0, -1, 1], [0, 25, 1, -1], [25, 25, -1, -1]]) {
    for (let i = 0; i < 7; i++) { P(cx + dx * i, cy, "n"); P(cx, cy + dy * i, "n"); P(cx + dx * i, cy + dy * i, "D"); }
    [[3, 1], [1, 3], [4, 2], [2, 4], [5, 1], [1, 5], [2, 1], [1, 2]].forEach(([x, y]) => P(cx + dx * x, cy + dy * y, "D"));
  }
});
// The casement swung open into the room, seen edge on.
const CASEMENT = rowsOf(8, 32, (g, P, H) => {
  for (let x = 0; x < 8; x++) { const t = Math.floor(x / 3); for (let y = 2 - t; y <= 29 + t; y++) P(x, y, x === 0 || x === 7 || y <= 3 - t || y >= 28 + t ? "A" : "D"); }
});

const still = (frames, o) => ({ frames, pal: VA_PAL, ...o });
const ART = {
  dad: still(cast("dad")), dadHot: still(cast("dad", { hot: true })),
  gran: still(cast("gran")), granHot: still(cast("gran", { hot: true })), granCold: still(cast("gran", { socks: true })),
  boy: still(cast("boy")), boyHot: still(cast("boy", { hot: true })), boyCold: still(cast("boy", { socks: true })),
  boyPj: still(cast("boy", { pj: true })), boyPjCold: still(cast("boy", { pj: true, socks: true })),
  walkPlain: still([0, 1, 2, 3, 4, 5].map((f) => walker("plain", f))),
  walkWet: still([0, 1, 2, 3, 4, 5].map((f) => walker("wet", f))),
  walkCold: still([0, 1, 2, 3, 4, 5].map((f) => walker("cold", f))),
  iron: still([0, 1, 2, 3].map(iron)),
  stack: still([0, 1].flatMap((even) => [0, 1, 2, 3, 4, 5, 6].map((n) => stack(n, even)))),
  plate: still([0, 1, 2, 3, 4, 5].map(plate)),
  held: still([0, 1, 2, 3, 4, 5, 6].map(held)),
  bowl: still([0, 1].map(bowl)),
  tool: still([0, 1, 2].map(tool)),
  ribbon: still(RIBBON),
  toppings: still([0, 1, 2].map(toppings)),
  blob: still(BLOB),
  fistF: still([FIST("F")]), fistG: still([FIST("G")]), fistS: still([FIST("s")]),
  steam: still(steam, { ring: false }),
  steamUp: still(STEAM_UP, { ring: false }),
  tableWide: still([table(76)]), tableNarrow: still([table(64)]),
  stool: still([STOOL]),
  pane: still(PANES, { ring: false }),
  cock: still(COCK, { ring: false }),
  wet: still(WET, { ring: false }), snow: still(SNOW, { ring: false }),
  branch: still(BRANCH, { ring: false }), frost: still([FROST], { ring: false }),
  casement: still([CASEMENT]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// Each part of the day's scenes in order: the first opens. In the morning and
// the evening the second is every later one; in the afternoon the two take turns.
const SCENES = { small: ["sneak"], dawn: ["batter"], morning: ["batter", "bake"], afternoon: ["bake", "eat"], dusk: ["eat"], night: ["eat", "sneak"] };
const START = { small: 1, dawn: 0, morning: 0, afternoon: 3, dusk: 5, night: 2 };
const partOf = (ctx) => (ctx.phase === "night" ? (ctx.rising === true ? "small" : "night") : SCENES[ctx.phase] ? ctx.phase : "afternoon");
const sceneOf = (ctx) => SCENES[partOf(ctx)];
// The n-th sequence of this part of the day (0 the first).
function pickScene(ctx, n) {
  const list = sceneOf(ctx);
  return partOf(ctx) === "afternoon" ? list[n % 2] : list[Math.min(n, list.length - 1)];
}
// What the weather does: the window and what a figure wears indoors.
function planOf(ctx) {
  const f = ctx.family, part = partOf(ctx), wet = f === "rain" || f === "storm";
  const freezing = ctx.band === "freezing", hot = !wet && f !== "snow" && ctx.temperature >= 25;
  const night = part === "night" || part === "small";
  const sky = night ? "4" : wet || f === "exceptional" || f === "snow" ? "5" : f === "fog" || f === "cloudy" ? "6" : part === "dawn" ? "2" : part === "dusk" ? "3" : "1";
  return {
    part, sky,
    roof: f === "snow" ? "snow" : wet ? "wet" : f === "fog" ? "fog" : "dry",
    rain: wet, flakes: f === "snow", branch: f === "storm",
    turning: windOf(ctx) >= 2, frost: freezing, socks: freezing, hot, open: hot,
  };
}
// The layouts, art px. wide: a card of 260 px or more; narrow: 200 to 260.
const WIDE = { wide: true, w: 108, tableL: 12, tableW: 76, bowl: 22, dad: 27, iron: 40, gran: 76, cream: 52, jam: 59, stack: 69, serve: 81, boy: 96, boyL: 12, boyB: 54, win: 75 };
const NARROW = { wide: false, w: 90, tableL: 10, tableW: 64, bowl: 20, dad: 26, iron: 38, gran: null, cream: 47, jam: 53, stack: 62, serve: 72, boy: 83, boyL: 10, boyB: 50, win: null };
const TOP = 8; // the table's top, art px above the card's edge
const H = 96; // the box's height, px
const ROOM = 92;

// ---- the kitchen: items by key, drawn into the box and kept there
function placeItem(box, el, it) {
  const sp = sprites()[it.sp], ring = ART[it.sp].ring === false ? 0 : 2;
  el.style.left = `${Math.round(it.x * 2 - sp.w / 2)}px`;
  el.style.top = `${Math.round(box.h - it.y * 2 - sp.h + ring)}px`;
  el.style.zIndex = it.z;
  el.style.transform = it.flip ? "scaleX(-1)" : "";
  el.style.transition = it.slow ? "filter 1.6s linear" : "";
  el.style.filter = it.shade ? `brightness(${it.shade})` : it.dim ? "brightness(.62)" : "";
}
function makeItem(box, key, it) {
  const el = frameEl(sprites()[it.sp], it.f, 0, 0);
  el.dataset.k = key;
  el.dataset.sp = it.sp;
  el.dataset.f = it.f;
  placeItem(box, el, it);
  box.el.appendChild(el);
  return el;
}
const itemEl = (box, key) => box.el.querySelector(`[data-k="${key}"]:not([data-gone])`);
function drawWaffleRoom(box) {
  box.el.innerHTML = "";
  for (const [key, it] of Object.entries(box.data.items)) makeItem(box, key, it);
}
// Set (or change) item `key`; null takes it away. A new one fades in, a gone
// one fades out; a change of place or frame is at once.
function put(run, d, key, it) {
  if (!d || d.dead) return;
  const items = d.data.items;
  const next = it && { f: 0, z: 5, y: 0, flip: false, ...items[key], ...it };
  if (next) items[key] = next; else delete items[key];
  for (const box of boxesOf(d)) {
    let el = itemEl(box, key);
    if (el && (!next || el.dataset.sp !== next.sp)) {
      const old = el;
      old.dataset.gone = "1";
      run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" });
      run.later(260, () => old.remove());
      el = null;
    }
    if (!next) continue;
    if (!el) run.fx(makeItem(box, key, next), [{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    else {
      if (+el.dataset.f !== next.f) { el.dataset.f = next.f; setFrame(el, sprites()[next.sp], next.f); }
      placeItem(box, el, next);
    }
  }
}

// ---- one sequence on the card
const Z = { pane: 0, sky: 1, casement: 2, people: 3, table: 4, thing: 5, front: 6, hand: 8 };
function stage(run, d, L, P, D, ctx) {
  const S = {};
  const set = (key, it) => put(run, d, key, it);
  const sheet = { dad: P.hot ? "dadHot" : "dad", gran: P.hot ? "granHot" : P.socks ? "granCold" : "gran", boy: P.hot ? "boyHot" : P.socks ? "boyCold" : "boy" };
  S.sheet = sheet;
  S.L = L;
  S.P = P;
  S.D = D;
  S.set = set;
  S.wait = (ms) => run.sleep(ms);
  // a figure at cx in a pose
  S.who = (kind, pose, cx, o = {}) => set(kind, { sp: sheet[kind], f: frameNo(kind, pose), x: cx, y: 0, z: o.z ?? Z.people, dim: !!o.dim, shade: null, slow: false, flip: false, ...o });
  // a thing with its foot at (x, y)
  S.thing = (key, sp, f, x, y, z = Z.thing, o = {}) => set(key, { sp, f, x, y, z, dim: false, ...o });
  S.gone = (...keys) => keys.forEach((k) => set(k, null));
  S.stack = (n) => { D.stack = n; S.thing("stack", "stack", n, L.stack, TOP + 1); };
  // a thing held: its own point (dx, dy from its bottom centre) in hand i of the pose, and the fist over it
  S.hold = (key, sp, f, kind, pose, i, cx, dx = 0, dy = 0, y = 0, o = {}) => {
    const [hx, hy] = handAt(kind, pose, i, cx, y);
    S.thing(key, sp, f, hx - dx, hy - dy, Z.front, o);
    S.thing(`${key}-hand`, kind === "dad" ? "fistF" : kind === "boy" ? "fistG" : "fistS", 0, hx, hy - 1, Z.hand, o);
  };
  S.drop = (key) => S.gone(key, `${key}-hand`);
  // Walk, never jump: each mover goes from x0 to x1 in small steps, and
  // `each(x, foot)` draws it (and what it carries) there.
  S.walk = async (movers) => {
    const n = Math.max(1, ...movers.map((m) => Math.ceil(Math.abs(m.x1 - m.x0) / 2.5)));
    for (let i = 1; i <= n; i++) {
      for (const m of movers) m.each(m.x0 + ((m.x1 - m.x0) * i) / n, 1 + (i % 2));
      if (!(await run.sleep(150))) return false;
      if (i % 3 === 0) S.tick();
    }
    return true;
  };
  // the window and the yard in it
  S.window = () => {
    if (L.win == null) return;
    const x = L.win + 15, y = 14;
    S.thing("pane", "pane", SKIES.indexOf(P.sky) * ROOFS.length + ROOFS.indexOf(P.roof), x, y, Z.pane);
    if (P.turning) S.thing("cock", "cock", 0, x - 1, y + 15, Z.sky);
    if (P.branch) S.thing("branch", "branch", 0, x - 1, y + 11, Z.sky);
    if (P.rain) S.thing("wet", "wet", 0, x, y + 2, Z.sky);
    if (P.flakes) S.thing("flakes", "snow", 0, x, y + 2, Z.sky);
    if (P.frost) S.thing("frost", "frost", 0, x, y + 2, Z.casement);
    if (P.open) S.thing("casement", "casement", 0, x + 15, y - 2, Z.casement);
  };
  // the table and what stands on it
  S.kitchen = () => {
    S.window();
    S.thing("table", L.wide ? "tableWide" : "tableNarrow", 0, L.tableL + L.tableW / 2, 0, Z.table);
    S.thing("bowl", "bowl", D.batter ? 0 : 1, L.bowl, TOP + 1);
    S.thing("iron", "iron", 0, L.iron - 2, TOP + 1);
    S.stack(D.stack);
  };
  // the weather moving in the window, and steam while `steaming`
  let tick = 0;
  S.tick = () => {
    tick++;
    const step = (key, n) => d.data.items[key] && set(key, { f: tick % n });
    step("wet", 2); step("flakes", 2); step("cock", 3); step("steam", 2);
    if (tick % 2) step("branch", 2); else if (d.data.items.branch) set("branch", { f: 0 });
  };
  S.steam = (on) => (on ? S.thing("steam", P.branch ? "steamUp" : "steam", 0, L.iron - (P.branch ? 2 : 1), TOP + 8, Z.front) : S.gone("steam"));
  return S;
}
// A wait with the window and the steam alive; false once the window ended.
async function hold(run, S, ms) {
  for (let t = 0; t < ms; t += 400) {
    if (!(await run.sleep(Math.min(400, ms - t)))) return false;
    S.tick();
  }
  return !run.dead;
}

const SEQ = {
  // The father whisks; the boy's chin on the bowl's edge, his head going round.
  async batter(run, S) {
    const { L, D } = S, dad = L.bowl + 10, boy = L.bowl - 7;
    D.batter = true;
    S.kitchen();
    S.thing("stool", "stool", 0, boy, 0, Z.people);
    const round = ["chinL", "chinC", "chinR", "chinB"];
    const whisk = (pose) => { S.who("dad", pose, dad); S.hold("whisk", "tool", 0, "dad", pose, 0, dad, 3, 7); S.set("whisk", { z: Z.table }); };
    const boyAt = (pose) => S.who("boy", pose, boy, { y: 6, z: Z.people });
    boyAt("chinC");
    whisk("whiskA");
    if (L.wide) S.who("gran", "rest", L.gran);
    for (let i = 0; i < 24; i++) {
      whisk(i % 2 ? "whiskB" : "whiskA");
      boyAt(round[i % 4]);
      if (!(await hold(run, S, 440))) return false;
    }
    // lifted: the batter runs off in a ribbon
    S.who("dad", "lift", dad);
    S.hold("whisk", "tool", 0, "dad", "lift", 0, dad, 3, 4);
    const [wx] = handAt("dad", "lift", 0, dad);
    boyAt("chinC");
    for (let i = 0; i < 12; i++) {
      S.thing("ribbon", "ribbon", i % 2, wx - 3, TOP + 9, Z.front);
      if (i % 2 === 0) boyAt(round[(i / 2) % 4]);
      if (!(await hold(run, S, 420))) return false;
    }
    S.gone("ribbon");
    whisk("whiskA");
    for (let i = 0; i < 7; i++) { boyAt(round[i % 4]); if (!(await hold(run, S, 520))) return false; }
    return hold(run, S, 800);
  },

  // Ladle, shut, everybody waits, open: a golden waffle; onto the stack.
  async bake(run, S) {
    const { L, D } = S, dad = L.dad, ix = L.iron - 2, start = Math.min(D.stack, 5);
    D.batter = true;
    S.stack(start);
    S.kitchen();
    const G = (pose, cx = L.gran) => L.wide && S.who("gran", pose, cx);
    const B = (pose, cx = L.boyB) => S.who("boy", pose, cx, { y: pose === "ear" ? 0 : 2 });
    // into the bowl: the ladle's cup goes down behind the rim
    const dip = (f, dy) => { S.who("dad", "ladleBowl", dad); S.hold("ladle", "tool", f, "dad", "ladleBowl", 0, dad, -3, dy, 0, { flip: true }); S.set("ladle", { z: Z.table }); };
    S.who("dad", "rest", dad); G("rest"); B("wait");
    if (!(await hold(run, S, 1200))) return false;
    // ladled into the open iron
    S.who("dad", "handle", dad);
    if (!(await hold(run, S, 500))) return false;
    S.thing("iron", "iron", 1, ix, TOP + 1);
    if (!(await hold(run, S, 800))) return false;
    dip(2, 8);
    if (!(await hold(run, S, 1000))) return false;
    dip(1, 5);
    if (!(await hold(run, S, 800))) return false;
    S.drop("ladle");
    // over the iron, and poured
    S.who("dad", "ladleIron", dad);
    S.hold("ladle", "tool", 1, "dad", "ladleIron", 1, dad, -3, 7, 0, { flip: true });
    if (!(await hold(run, S, 700))) return false;
    S.thing("iron", "iron", 2, ix, TOP + 1);
    if (!(await hold(run, S, 700))) return false;
    S.drop("ladle");
    S.who("dad", "handle", dad);
    if (!(await hold(run, S, 600))) return false;
    S.thing("iron", "iron", 0, ix, TOP + 1);
    S.steam(true);
    if (!(await hold(run, S, 1500))) return false;
    // all bend over it and wait; the boy's ear on the table; nobody breathes
    S.who("dad", "wait", dad); G("wait"); B("ear");
    for (let i = 0; i < 14; i++) if (!(await hold(run, S, 500))) return false;
    // open
    S.steam(false);
    S.who("dad", "handle", dad); B("wait");
    if (!(await hold(run, S, 400))) return false;
    S.thing("iron", "iron", 3, ix, TOP + 1);
    S.who("dad", "amaze", dad); G("amaze"); B("amaze");
    if (!(await hold(run, S, 4600))) return false;
    // out on the fork and onto the stack; the boy steps aside
    G("rest");
    const fork = (pose, cx) => { S.who("dad", pose, cx); S.hold("fork", "held", 0, "dad", pose, 1, cx, 0, 0); };
    S.thing("iron", "iron", 1, ix, TOP + 1);
    fork("fork1", dad);
    B("wait");
    if (!(await hold(run, S, 1300))) return false;
    fork("fork2", dad);
    if (!(await hold(run, S, 500))) return false;
    const over = L.stack - 9, aside = L.stack - 18, by = L.stack - 13;
    const step = (x, foot, flip) => S.who("boy", `tip${foot}`, x, { y: 2, flip });
    if (!(await S.walk([{ x0: dad, x1: over, each: (x, foot) => fork(`fork2${foot}`, x) }, { x0: L.boyB, x1: aside, each: (x, foot) => step(x, foot, false) }]))) return false;
    B("wait", aside);
    fork("fork2", over);
    if (!(await hold(run, S, 500))) return false;
    fork("give", over);
    if (!(await hold(run, S, 600))) return false;
    S.drop("fork");
    S.stack(start + 1);
    S.who("dad", "rest", over);
    if (!(await hold(run, S, 600))) return false;
    // back to the iron, and his hand is on the handle as it shuts
    if (!(await S.walk([{ x0: over, x1: dad, each: (x, foot) => S.who("dad", `rest${foot}`, x) }, { x0: aside, x1: by, each: (x, foot) => step(x, foot, true) }]))) return false;
    B("rest", by);
    S.who("dad", "handle", dad);
    if (!(await hold(run, S, 500))) return false;
    S.thing("iron", "iron", 0, ix, TOP + 1);
    if (!(await hold(run, S, 600))) return false;
    S.who("dad", "rest", dad);
    // the boy makes the edges even with one finger
    const F = (pose) => {
      S.who("boy", pose, by, { flip: true, y: 2 });
      const [hx, hy] = handAt("boy", pose, 0, by, 2);
      S.thing("tip-hand", "fistG", 0, 2 * by - hx, hy - 1, Z.hand);
    };
    F("finger");
    for (let i = 0; i < 8; i++) {
      F(i % 2 ? "finger2" : "finger");
      if (!(await hold(run, S, 420))) return false;
    }
    S.thing("stack", "stack", 7 + start + 1, L.stack, TOP + 1);
    F("rest"); S.gone("tip-hand"); G("nodUp");
    return hold(run, S, 1800);
  },

  // Cream and jam, handed over, bitten; the fallen cream wiped up.
  async eat(run, S, d) {
    const { L, D } = S, kind = L.wide ? "gran" : "dad", start = Math.max(2, D.stack), boy = L.boy, px0 = L.serve;
    D.batter = true;
    S.stack(start);
    S.kitchen();
    S.thing("cream", "toppings", S.P.hot ? 1 : 0, L.cream, TOP + 1);
    S.thing("jam", "toppings", 2, L.jam, TOP + 1);
    const G = (pose, cx) => S.who(kind, pose, cx);
    const B = (pose) => S.who("boy", pose, boy);
    // she walks to the next place, with what is in her hand
    const go = (x, pose = "rest", carry) => {
      const x0 = d.data.items[kind].x;
      if (x0 === x) return true;
      return S.walk([{ x0, x1: x, each: (cx, foot) => { G(`${pose}${foot}`, cx); if (carry) carry(`${pose}${foot}`, cx); } }]);
    };
    // the cream leans in the heat
    const onPlate = (f, x, y, z) => S.thing("plate", "plate", S.P.hot && f > 1 ? f + 2 : f, x, y, z);
    if (L.wide) S.who("dad", "rest", L.dad);
    const home = L.wide ? L.gran : L.dad, atPlate = px0 - 9;
    G("rest", home); B("rest");
    onPlate(0, px0, TOP + 1);
    // (the stack is looked at before the first one goes: five at dusk)
    if (!(await hold(run, S, 3000))) return false;
    // a waffle from the stack onto the plate
    if (!(await go(L.stack - 9))) return false;
    G("lay", L.stack - 9);
    S.stack(start - 1);
    const lift = (pose, cx) => S.hold("lift", "held", 0, kind, pose, 1, cx, 0, 0);
    lift("lay", L.stack - 9);
    if (!(await hold(run, S, 800))) return false;
    if (!(await go(atPlate, "lay", lift))) return false;
    G("lay", atPlate);
    lift("lay", atPlate);
    if (!(await hold(run, S, 500))) return false;
    S.drop("lift");
    onPlate(1, px0, TOP + 1);
    G("rest", atPlate);
    if (!(await hold(run, S, 600))) return false;
    // a white spot of cream, a red spot of jam on it
    const spoon = (pose, cx) => S.hold("spoon", "tool", 2, kind, pose, 1, cx, -3, 7, 0, { flip: true });
    for (const [from, f] of [[L.cream, 2], [L.jam, 3]]) {
      const cx = from + 9;
      if (!(await go(cx))) return false;
      G("spoon", cx);
      if (!(await hold(run, S, 700))) return false;
      G("spread", cx);
      spoon("spread", cx);
      if (!(await go(atPlate, "spread", spoon))) return false;
      G("spread", atPlate);
      spoon("spread", atPlate);
      if (!(await hold(run, S, 700))) return false;
      onPlate(f, px0, TOP + 1);
      S.drop("spoon");
      if (!(await hold(run, S, 700))) return false;
    }
    G("rest", atPlate);
    if (!(await hold(run, S, 1500))) return false;
    // handed over: her hand on the plate's left rim, his on the right one
    const [bx0, by0] = handAt("boy", "take", 0, boy), pc = bx0 - 6.5, gx = pc - 13.5;
    if (!(await go(gx))) return false;
    G("give", gx);
    const [hx0, hy0] = handAt(kind, "give", 1, gx);
    onPlate(3, pc, hy0 - 2, Z.front);
    S.thing("plate-hand", kind === "dad" ? "fistF" : "fistS", 0, hx0, hy0 - 1, Z.hand);
    B("take");
    S.thing("plate-hand2", "fistG", 0, bx0, by0 - 1, Z.hand);
    if (!(await hold(run, S, 1400))) return false;
    // she lets go, he has it
    S.gone("plate-hand");
    G("rest", gx);
    if (!(await hold(run, S, 700))) return false;
    // he looks at it from the side, at the table's height
    S.gone("plate-hand2");
    B("look");
    onPlate(3, px0 + 1, TOP + 1, Z.thing);
    if (!(await go(home))) return false;
    G("rest", home);
    if (!(await hold(run, S, 2400))) return false;
    // folded, bitten: the cream comes out at the far end and lands on the table
    const bite = (pose, f) => {
      B(pose);
      const [hx, hy] = handAt("boy", pose, 0, boy);
      // (held out to her: further from him, in front of the cream)
      S.thing("fold", "held", f, pose === "offer" ? boy - 10 : boy - 4, pose === "bite" ? hy + 1 : hy - 2, Z.front + 1);
      S.thing("fold-hand", "fistG", 0, hx, hy - 1, Z.hand);
    };
    onPlate(0, px0 + 1, TOP + 1);
    bite("hold", 1);
    if (!(await hold(run, S, 1400))) return false;
    bite("bite", 2);
    if (!(await hold(run, S, 600))) return false;
    const fy = handAt("boy", "bite", 0, boy)[1], bx = boy - 10;
    for (const y of [fy, (fy + TOP) / 2]) { S.thing("blob", "blob", 0, bx, y, Z.front); if (!(await hold(run, S, 160))) return false; }
    S.gone("plate");
    S.thing("blob", "blob", 0, bx, TOP + 1, Z.front);
    bite("down", 2);
    if (!(await hold(run, S, 3000))) return false;
    // the snow on the roof, and how deep
    if (S.P.flakes && L.wide) {
      S.drop("fold");
      S.thing("fold", "held", 2, boy - 11, TOP + 1, Z.front);
      B("point");
      if (!(await hold(run, S, 2400))) return false;
      B("deep");
      if (!(await hold(run, S, 2600))) return false;
      S.gone("fold");
    }
    bite("offer", 2);
    if (!(await hold(run, S, 500))) return false;
    // she takes hold of a corner of his waffle, pulls, and it comes off
    const px = boy - 22, wx = bx - 9;
    if (!(await go(px))) return false;
    G("pluck", px);
    const [qx, qy] = handAt(kind, "pluck", 1, px);
    S.thing("corner-hand", kind === "dad" ? "fistF" : "fistS", 0, qx, qy - 1, Z.hand);
    if (!(await hold(run, S, 900))) return false;
    const corner = (pose, cx) => S.hold("corner", "held", 3, kind, pose, 1, cx, -1, -1);
    bite("offer", 6);
    corner("pluck", px);
    if (!(await hold(run, S, 250))) return false;
    G("pull", px);
    corner("pull", px);
    if (!(await hold(run, S, 1100))) return false;
    // the corner wipes the cream up
    G("wipe", wx);
    corner("wipe", wx);
    if (!(await hold(run, S, 700))) return false;
    S.thing("blob", "blob", 1, bx, TOP + 1, Z.front);
    if (!(await hold(run, S, 700))) return false;
    S.gone("blob");
    G("toMouth", wx);
    corner("toMouth", wx);
    bite("hold", 6);
    if (!(await hold(run, S, 1400))) return false;
    S.drop("corner");
    for (let i = 0; i < 4; i++) {
      G("nodDown", wx);
      if (!(await hold(run, S, 450))) return false;
      G("nodUp", wx);
      if (!(await hold(run, S, 450))) return false;
    }
    bite("chew", 6);
    if (!(await hold(run, S, 1500))) return false;
    S.drop("fold");
    B("chew");
    return hold(run, S, 800);
  },

  // The dark kitchen: one cold waffle, the boy after it, the father already there.
  async sneak(run, S) {
    const { L, D } = S, dim = { dim: true };
    S.sheet.boy = S.P.socks ? "boyPjCold" : "boyPj";
    D.batter = false;
    D.stack = 1;
    S.kitchen();
    for (const k of ["table", "bowl", "iron"]) S.set(k, dim);
    const px0 = L.serve - 4, boy = px0 + 13, dad = px0 - 11;
    const waffle = (y) => S.thing("stack", "stack", 1, px0, y, Z.thing, dim);
    waffle(TOP + 1);
    const B = (pose, cx, o) => S.who("boy", pose, cx, { dim: true, ...o });
    // the father stands there all along, a dark outline behind the table
    const DARK = 0.28;
    let shade = DARK;
    const D0 = (pose) => S.who("dad", pose, dad, { dim: true, shade, slow: true });
    D0("rest");
    if (!(await hold(run, S, 1500))) return false;
    const from = L.w - 7, steps = Math.max(1, Math.round((from - boy) / 1.5));
    B("tip1", from);
    if (!(await hold(run, S, 600))) return false;
    for (let i = 1; i <= steps; i++) {
      B(i % 2 ? "tip2" : "tip1", from + ((boy - from) * i) / steps, { y: i % 2 });
      if (!(await run.sleep(420))) return false;
    }
    B("rest", boy, { y: 0 });
    if (!(await hold(run, S, 900))) return false;
    B("reach", boy);
    if (!(await hold(run, S, 900))) return false;
    // the plate is lifted a little by another hand: the father, chewing
    D0("grab");
    const lift = () => {
      const [hx, hy] = handAt("dad", "grab", 1, dad);
      waffle(hy - 2);
      S.thing("dad-fist", "fistF", 0, hx, hy - 1, Z.hand, { ...dim, shade, slow: true });
    };
    if (!(await hold(run, S, 500))) return false;
    lift();
    B("face", boy);
    if (!(await hold(run, S, 500))) return false;
    // the boy sees him: the light comes up on him slowly
    shade = null;
    D0("grab");
    lift();
    for (let i = 0; i < 12; i++) {
      D0(i % 2 ? "nodUp" : "grab");
      if (!(await hold(run, S, 420))) return false;
    }
    S.gone("dad-fist");
    D0("chew");
    waffle(TOP + 1);
    if (!(await hold(run, S, 1200))) return false;
    // he breaks the last waffle in two
    D.stack = 0;
    S.thing("stack", "stack", 0, px0, TOP + 1, Z.thing, dim);
    const two = (pose) => {
      B(pose, boy);
      for (const i of [0, 1]) {
        const [hx, hy] = handAt("boy", pose, i, boy);
        S.thing(`half${i}`, "held", 4 + i, hx + (i ? 1 : -1), hy - 3, Z.front, dim);
        S.thing(`half${i}-hand`, "fistG", 0, hx, hy - 1, Z.hand, dim);
      }
    };
    two("together");
    if (!(await hold(run, S, 1200))) return false;
    two("halves");
    for (let i = 0; i < 6; i++) { D0(i % 2 ? "chew" : "chew2"); if (!(await hold(run, S, 500))) return false; }
    return true;
  },
};
const LENGTH = { batter: 22, bake: 32, eat: 32, sneak: 22 }; // about, s

// The boy along the bottom of the screen with his plate.
async function walk(run, ctx) {
  const S = sprites(), P = planOf(ctx), f = ctx.family, wet = f === "rain" || f === "storm";
  const sp = wet ? S.walkWet : P.socks || ctx.band === "cold" || f === "snow" ? S.walkCold : S.walkPlain;
  const side = run.ch.side = -(run.ch.side || -1);
  const speed = Math.max(34, innerWidth / 24);
  await castPass(run, { side, legs: [edgeLeg(side)] }, async (C, legs) => {
    const a = C.actor(sp, "walker"), L = legs[0], d = legDir(L), mid = (L.x0 + L.x1) / 2;
    const go = async (x, frames) => {
      const ms = (Math.abs(x - a.x) / speed) * 1000, n = Math.max(1, Math.round(ms / 260)), x0 = a.x;
      for (let i = 1; i <= n; i++) {
        C.pose(a, frames[i % 2], d);
        const to = x0 + ((x - x0) * i) / n;
        if (!(await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, to, a.y)], ms / n, "linear"))) return false;
        C.place(a, to, a.y, d);
      }
      return true;
    };
    C.place(a, L.x0, L.y, d);
    if (!(await go(mid, [0, 1]))) return;
    C.pose(a, 3, d);
    if (!(await C.wait(700))) return;
    C.pose(a, 2, d);
    if (!(await C.wait(1400))) return;
    C.pose(a, 3, d);
    if (!(await C.wait(900))) return;
    await go(L.x1, [4, 5]);
  });
}

async function play(run, ctx) {
  if (!run.ch) run.ch = { d: null, side: 0, el: null };
  const R = run.ch, P = planOf(ctx);
  const D = diaryOf(run, "vaffelDate", { part: null, n: 0, stack: 0, batter: false });
  if (D.part !== P.part) Object.assign(D, { part: P.part, n: 0, stack: START[P.part], batter: D.batter || ["afternoon", "dusk", "night"].includes(P.part) });
  if (!(await run.settle(1500))) return;
  if (!R.d || R.d.dead) {
    R.d = run.decorate({
      id: "kitchen", zone: "top-right", inset: 4, w: WIDE.w * 2, h: H, sink: 1, data: { items: {}, narrow: false },
      pick: (cards, d) => {
        let c = cards.find((q) => q.el === R.el && q.width >= 200);
        if (!c) {
          c = pickCard(cards, 260, { room: ROOM }) || pickCard(cards, 260, { room: 56 }) || pickCard(cards, 200, { room: ROOM }) || pickCard(cards, 200, { room: 56 });
          R.el = c ? c.el : null;
        }
        if (c) d.data.narrow = c.width < 260;
        return c ? [c] : [];
      },
      draw: drawWaffleRoom,
    });
  }
  if (!(await run.sleep(300))) return;
  if (!firstBox(R.d)) {
    await walk(run, ctx);
    return;
  }
  const L = R.d.data.narrow ? NARROW : WIDE;
  // a kitchen drawn for another size or weather starts clean
  const scene = pickScene(ctx, D.n);
  D.n++;
  const S = stage(run, R.d, L, P, D, ctx);
  for (const key of Object.keys(R.d.data.items)) S.gone(key);
  if (!(await run.sleep(300))) return;
  if (!(await SEQ[scene](run, S, R.d))) return;
  // the figures leave; the table and the window stay for the next sequence
  S.gone(...Object.keys(R.d.data.items).filter((k) => /^(dad|gran|boy|stool|steam|plate|cream|jam|ladle|fork|fold|corner|blob|half|whisk|ribbon|lift|spoon)/.test(k)));
  await run.sleep(1000);
}

defineSeason({
  id: "vaffeldagen-se",
  name: "Våffeldagen",
  aka: ["Vårfrudagen"],
  since: "0.3.7",
  cultures: ["sweden"],
  date: DATE.fixed(3, 25), // Our Lady's Day, nine months before Christmas
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", temperature: 6, phase: "afternoon" },
    decor: { name: "the kitchen", id: "kitchen", min: 1 },
  },
  internals: {
    sceneOf, pickScene, partOf, planOf, SCENES, START, LENGTH, WIDE, NARROW, POSES, NAMES, SIZE, handAt, armsOf, ART, sprites, VA_PAL, TOP,
  },
});
