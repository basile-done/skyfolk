// Skyfolk 0.3.4, show file "martinisingen-de": built from src/seasons/martinisingen-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "martinisingen-de";
export const helpers = ["diary","route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, KF, LOOKS, NAMES, PAL, WILD, blank, blankCost, breath, cardLeg, cardSpots, castPass, defineSeason, diaryMark, diaryOf, evening, frameEl, frameHtml, grid, keepChoice, lazyArt, line, onActor, out, pen, px, setFrame, smallHours, snowTop, spotFrame, steadyGlowHtml, sway, sweat, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// martinisingen-de: Martinisingen, 10 Nov at dusk and after dark (three children with lanterns, one of them a beet, sing at a lit door and are given sweets, biscuits and apples; the small hours: a dark door, the beet and a sleeping cat)
//
// The lantern evening of East Frisia, Bremen and the Protestant north, on
// Martin Luther's birthday. Luther is sung about and never drawn. A doorway
// stands on a card (a cardSpots decoration: its frame is the door's state),
// with a lit window where the card is wide enough; a tall girl, a boy and a
// small child come in, ring, sing, and each takes one thing from the bowl a
// forearm holds out. The child at the door steps to the back of the row for
// the next one. With no card that fits, the doorway stands on the bottom edge.
// The bags fill by one step at each door of the date. The small hours of the
// 10th play the show's own quiet scene: the unlit beet on the step, the cat.
// Weather: a hand round each lantern in wind; umbrellas and a hood in rain; a
// quick visit in a storm; snow on caps and gable, breath and a slip on the
// step in snow and frost; wider halos in fog; coats open and the door ajar
// from 14 degrees.

// ---- art
const MS_PAL = {
  ...PAL, B: "#f1ebc4", C: "#d8cf9a", h: "#a9573f", H: "#8a4332", R: "#6e3a44", G: "#d9cdb4",
  D: "#3f6b4a", i: "#4a2c22", W: "#ffd98a", Z: "#33405c", q: "#5b3a22", M: "#9a9a9a", m: "#b9b9b9", Q: "#7b5a86", p: "#f0a8b4", t: "#8d8a85",
};
const KW = 24;
// H rows; face rows from 2; scarf row; torso rows; legs below.
// walk: the fist's row and the lantern's drop under it, when the lantern is carried low
const KIDS = {
  girl: { H: 20, face: 5, torso: 6, J: "u", cap: "y", scarf: "w", leg: "a", hair: "b", lamp: "round", walk: [8, 3], umbrella: true, item: ["wrw", "wrw"] },
  boy: { H: 18, face: 5, torso: 5, J: "e", cap: "r", scarf: "y", leg: "k", hair: "a", lamp: "box", walk: [7, 3], umbrella: true, item: ["www", "waw"] },
  small: { H: 16, face: 5, torso: 4, J: "r", cap: "u", scarf: "y", leg: "u", hair: "b", lamp: "beet", walk: [6, 2], item: ["yyy", "ywy"] },
};
// where the bag hangs (px on the figure): at the side, or round at the front for a taking
const bagAt = (kind, front) => ({ x: front ? 24 : 12, y: (Math.min(2 + KIDS[kind].face + 4, KIDS[kind].H - 6) + 1) * 2 });
// the leader's name, written out for the self-test's conformance check
const LEADER = { name: "tall-girl" };
const NAMES = { girl: LEADER.name, boy: "boy", small: "small-child" };
const LAMPS = {
  round: ["..rrr..", ".rrrrr.", "rryyyrr", "ryyyyyr", "rryyyrr", ".rrrrr.", "..rrr.."], // no brown cap: the brown stick must not run into it
  box: ["vvvvvvv", "vyyvyyv", "vyyvyyv", "vvvvvvv", "vyyvyyv", "vyyvyyv", "vvvvvvv"],
  // the beet: pale, taller than wide, two eyes and a smile cut in it
  beet: ["..ee..", ".BBBB.", "BkBBkB", "BBBBBB", "BkBBkB", ".BkkB.", "..CC.."],
};
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 sing, 8 sing with the lantern up, 9 look (silent), 10 nudge,
// 11 reach, 12 the thing out of the bowl, 13 press the bell, 14 look into the bag, 15 catch, 16-17 walk looking
// down, 18 the thing over the open bag, 19 the hand down in the bag, 20 the hand out again, empty.
const KF = { walk: 0, jump: 4, slip: 5, stand: 6, sing: 7, up: 8, look: 9, nudge: 10, reach: 11, bring: 12, press: 13, peek: 14, catch: 15, walkPeek: 16, over: 18, into: 19, empty: 20 };
const FRAMES = 21;
const walkingPeek = (f) => f === KF.walkPeek || f === KF.walkPeek + 1;
// the frames of a taking: the bag is round at the front, open, where the taking hand reaches it
const TAKING = [KF.reach, KF.bring, KF.over, KF.into, KF.empty];
const MODES = ["plain", "wind", "rain"];
// Where the lantern is on a frame: [left col, top row] of its picture, and the holding fist [col, row].
// Walking: the arm out, the lantern hanging low and swinging with the steps. Singing: the fist at eye
// height, the stick rising to the lantern beside the head (raised). Rain: drawn in to the chest, under
// the canopy. While the other hand is busy at the door it moves to the back.
function lampAt(kind, mode, f) {
  const k = KIDS[kind], art = LAMPS[k.lamp], rain = mode === "rain", [row, drop] = k.walk;
  const walking = f < 4 || walkingPeek(f), bent = f === KF.peek || walkingPeek(f);
  const taking = f === KF.slip || TAKING.includes(f) || f === KF.press || f === KF.catch || walkingPeek(f) || f === KF.peek;
  const front = !taking || (rain && bent); // in rain the bag is held in the other hand: the lantern stays in
  const raised = !rain && (f === KF.sing || f === KF.up || f === KF.look || f === KF.nudge);
  const swing = !walking ? 0 : walkingPeek(f) ? [1, -1][f % 2] : [0, 1, 0, -1][f % 4];
  // (the smallest, last in the row, raises it behind him: in front of him stands the boy's elbow)
  if (raised && kind === "small") return { left: 0, top: 2, hand: [5, 3], front: false, raised, back: true };
  if (raised) return { left: 16, top: 2, hand: [14, 3], front, raised };
  // bent over the bag in rain, the smallest holds the beet out past his face
  if (front && bent && kind === "small") return { left: 15 + swing, top: k.H - art.length, hand: [15, 2 + k.face + 1], front, raised };
  if (front) return { left: rain ? 12 + swing : 13 + swing * 2, top: row + (rain ? 2 : drop), hand: [rain ? 13 : 14, row], front, raised };
  // at the back; in rain the umbrella's hand takes the stick as well
  const hr = rain && k.umbrella ? 2 + k.face + 2 : row;
  return { left: 0, top: Math.min(hr + drop, k.H - art.length - 1), hand: [5, hr], front, raised };
}
function kidFrame(kind, mode, f) {
  const k = KIDS[kind], g = grid(KW, k.H), [P, H] = pen(g), sh = 2 + k.face + 1, bottom = sh + k.torso - 1;
  const peek = f === KF.peek || walkingPeek(f), look = f === KF.look, dx = peek ? 2 : look ? 1 : 0, dy = peek ? 2 : 0;
  const sing = f === KF.sing || f === KF.up;
  // legs
  const legs = k.H - bottom - 1, step = f < 4 || walkingPeek(f) ? f % 4 : f === KF.jump ? 4 : f === KF.slip ? 5 : -1;
  for (let i = 0; i < legs; i++) {
    const y = bottom + 1 + i, foot = i === legs - 1;
    const off = step === 0 ? [-Math.min(i, 2), Math.min(i, 2)] : step === 2 ? [-Math.min(i, 1), Math.min(i, 1)] : step === 4 ? [1, 1] : step === 5 ? [i, i] : [0, 0];
    for (const [x, o] of [[8, off[0]], [11, off[1]]]) { P(x + o, y, foot ? "k" : k.leg); if (foot) P(x + o + 1, y, "k"); }
  }
  // the coat and scarf
  for (let y = sh; y <= bottom; y++) H(7, 12, y, k.J);
  H(7, 12, sh - 1, k.scarf); P(7, sh, k.scarf);
  // the head
  for (let y = 2; y < 2 + k.face; y++) H(8 + dx, 12 + dx, y + dy, "s");
  for (let y = 2; y < 1 + k.face; y++) P(7 + dx, y + dy, k.hair);
  H(8 + dx, 11 + dx, dy, k.cap); H(7 + dx, 12 + dx, 1 + dy, k.cap);
  // bent over the bag: the cap down over the brow, the eyes lowered
  if (peek) { H(8 + dx, 12 + dx, 2 + dy, k.cap); H(9 + dx, 12 + dx, 3 + dy, "s"); }
  const ey = (peek ? 4 : 3) + dy, my = k.face + dy; // a row of skin stays between eyes and mouth
  P(9 + dx, ey, "k"); P(11 + dx, ey, "k");
  if (sing) { H(10, 11, my, "k"); H(10, 11, my + 1, "k"); }
  else if (!peek) H(10 + dx, 11 + dx, my, "d");
  // the lantern, its stick or string, the fist that holds it
  const L = lampAt(kind, mode, f), [hx, hy] = L.hand, beet = k.lamp === "beet", rain = mode === "rain", brolly = rain && k.umbrella;
  const line = (c, ...pts) => pts.slice(1).forEach(([x1, y1], i) => {
    const [x0, y0] = pts[i], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let j = 0; j <= n; j++) P(Math.round(x0 + ((x1 - x0) * j) / n), Math.round(y0 + ((y1 - y0) * j) / n), c);
  });
  const arm = (...pts) => line(k.J, ...pts);
  const nudge = f === KF.nudge, elbowAhead = nudge && rain;
  // in wind the free hand comes round behind the lantern to its windward edge
  const wide = LAMPS[k.lamp][0].length, cup = mode === "wind" && (L.front || L.raised) && !nudge && f !== KF.jump, edge = L.back ? L.left : L.left + wide - 1, ch = L.top + 3;
  if (cup) arm([L.back ? 7 : 12, sh + 2], [edge, ch + 2]);
  if (elbowAhead) { arm([12, sh + 2], [18, sh + 2], [18, sh + 1], [16, sh], [hx + 2, hy + 1]); arm([12, sh + 3], [17, sh + 3]); }
  else if (L.back) arm([7, sh], [hx, sh - 2], [hx, hy + 1]);
  else if (L.raised) arm([12, sh], [14, sh - 2], [hx, hy + 1]);
  else if (L.front) arm([12, peek ? sh + 1 : sh], [hx - 1, hy]);
  else if (!brolly) arm([7, sh], [hx + 2, hy]);
  const sx = L.left + (beet ? 2 : 3);
  if (L.raised) { line("a", [L.back ? hx : hx + 1, hy - 1], [sx, 0]); for (let y = 1; y < L.top; y++) P(sx, y, beet ? "G" : "a"); }
  else if (beet) line("G", [hx + (L.front ? 1 : 0), hy + 1], [sx, L.top - 1]);
  else { H(Math.min(sx, hx), Math.max(sx, hx + 1), hy, "a"); for (let y = hy + 1; y < L.top; y++) P(sx, y, "a"); }
  LAMPS[k.lamp].forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(L.left + x, L.top + y, c); }));
  H(hx, hx + 1, hy, "s");
  if (brolly) { arm([7, sh], [7, sh + 1]); H(5, 6, sh + 1, "s"); } // the umbrella's hand, behind
  // the free hand
  const low = k.H - 1 - 7; // the bowl's height over the ground
  const reach = (y, far = 18) => { H(12, far - 2, y, k.J); P(far - 1, y, "s"); P(far, y, "s"); };
  if (cup) { H(edge, edge + 1, ch, "s"); H(edge, edge + 1, ch + 1, "s"); H(edge, edge + 1, ch + 2, k.J); }
  else if (f === KF.reach) reach(low);
  else if (TAKING.includes(f)) {
    // out of the bowl and up; swung down over the open bag; down into it; out again, empty
    const bagY = bagAt(kind).y / 2;
    const fist = (y) => { H(13, 14, y, "s"); H(13, 14, y + 1, "s"); };
    const thing = (x, y) => k.item.forEach((row, j) => [...row].forEach((c, i) => P(x + i, y + j, c)));
    const to = f === KF.bring ? low - 1 : f === KF.over ? bagY - 3 : f === KF.into ? bagY : bagY - 2;
    arm([12, sh], [15, to - 1], [15, to], [14, to + 1]); // the elbow out
    fist(to);
    if (f === KF.bring) thing(13, to - 2);
    if (f === KF.over) thing(13, to + 2);
  } else if (f === KF.press) reach(k.H - 1 - 10, 17);
  else if (peek && rain) { arm([7, sh], [6, sh + 2]); P(6, sh + 3, "s"); }
  else if (peek) { H(12, 14, sh + 2, k.J); P(15, sh + 2, "s"); P(15, sh + 1, "s"); }
  else if (f === KF.catch) { arm([12, sh + 1], [16, sh]); H(17, 18, sh - 1, "s"); H(17, 18, sh, "s"); P(17, sh + 1, "s"); }
  else if (f === KF.slip) reach(sh - 1, 16);
  else if (nudge) {
    // the elbow out into the smallest's side (in rain he stands ahead: the lantern arm's own elbow, above)
    if (!rain) { arm([7, sh + 1], [1, sh + 2], [1, sh + 3], [5, sh + 4]); arm([6, sh + 2], [2, sh + 3]); P(5, sh + 4, "s"); }
  } else if (!brolly) {
    if (L.front) { arm([7, sh + 1], [6, sh + 2]); P(6, sh + 3, "s"); }
    else { P(12, sh + 1, k.J); P(13, sh + 2, k.J); P(13, sh + 3, "s"); }
  }
  return out(g);
}
const KID = Object.fromEntries(Object.keys(KIDS).map((n) => [n, Object.fromEntries(MODES.map((m) => [m, Array.from({ length: FRAMES }, (_, f) => kidFrame(n, m, f))]))]));
// The open coat: the shirt showing down the front.
const openOf = (k) => { const g = grid(KW + 2, k.H + 2), sh = 2 + k.face + 1; for (let y = sh; y < sh + k.torso; y++) { px(g, 11, y + 1, "w"); px(g, 12, y + 1, "w"); } return out(g); };
// The hood over the cap and round the back of the head (on the ringed grid).
const hoodOf = (k) => Array.from({ length: FRAMES }, (_, f) => {
  const peek = f === KF.peek || walkingPeek(f);
  const g = grid(KW + 2, k.H + 2), [P, H] = pen(g), dx = peek ? 2 : f === KF.look ? 1 : 0, dy = peek ? 2 : 0;
  H(8 + dx, 13 + dx, dy, k.J); H(7 + dx, 14 + dx, 1 + dy, k.J); H(7 + dx, 13 + dx, 2 + dy, k.J);
  if (peek) H(9 + dx, 13 + dx, 3 + dy, k.J); // over the cap pulled down on the brow, to the face's edge
  for (let y = 3; y <= 2 + k.face + 1; y++) { P(7 + dx, y + dy, k.J); P(8 + dx, y + dy, k.J); }
  return out(g);
});
// The bag, four levels: flat, then a little fuller each time.
const BAGS = [
  [".aaa.", "..a..", ".lll.", ".lll.", "....."],
  [".aaa.", "..a..", ".lll.", "lllll", ".lll."],
  [".aaa.", ".lrl.", "lllll", "lllll", ".lll."],
  [".rar.", "llrll", "lllll", "lllll", "lllll"],
];
// The same bag swung round to the front, its mouth open.
const BAGS_OPEN = [
  [".....", "l...l", "liiil", ".lll.", "....."],
  [".....", "l...l", "liiil", "lllll", ".lll."],
  [".....", "l...l", "lyril", "lllll", "lllll"],
  [".....", "lw.yl", "lrywl", "lllll", "lllll"],
];
// The children's umbrella: wide enough for the head, the lantern drawn in before the chest and the one
// walking close behind. Its shaft stands behind the head, down to the fist drawn on the child.
const BROLLY = [
  "......uuuuuuuuu......", "...uuuvvvvvvvvvuuu...", ".uuvvvvvvvvvvvvvvvuu.", "uuuuuuuuuuuuuuuuuuuuu", "u....uk...u....u....u",
  ...Array(9).fill("......k.............."),
];
const SCARF = (c) => [`${c}${c}..`, `.${c}${c}${c}`, `..${c}${c}`];

// ---- the doorway: 34 rows; the door's frame in cols 4-17, the step below, the window (wide house) to the right.
// The row of children stands to the left of it (a house with its row on the right is mirrored).
const DOOR = { shut: 0, ajar: 1, open: 2, bowl3: 3, bowl2: 4, bowl1: 5, sleep: 6, ear: 7 };
const HH = 34;
const BEET_DARK = LAMPS.beet.map((r) => r.split("k").join("i").split("B").join("G"));
const CAT = [
  [".t...t......", ".Mt.tM......", ".MMMMM.MMM..", "MkkMkkMtMMM.", "MMmpmMMMtMMM", ".MmmmMMMMMtM", "..ttttttttt."],
  [".t..........", ".Mt..ttM....", ".MMMMM.MMM..", "MkkMkkMtMMM.", "MMmpmMMMtMMM", ".MmmmMMMMMtM", "..ttttttttt."],
];
function house(W, snow) {
  return Array.from({ length: 8 }, (_, f) => {
    const g = grid(W, HH), [P, H] = pen(g), dark = f >= DOOR.sleep, mid = (W - 1) / 2;
    for (let y = 0; y <= 8; y++) { // the gable
      const half = Math.round(((y + 1) / 9) * (W / 2)), x0 = Math.max(0, Math.round(mid - half)), x1 = Math.min(W - 1, Math.round(mid + half));
      H(x0, x1, y, "h"); P(x0, y, "R"); P(x1, y, "R"); P(x0 + 1, y, "R"); P(x1 - 1, y, "R");
      if (snow) { P(x0, y, "n"); P(x1, y, "n"); P(x0 + 1, y, "n"); P(x1 - 1, y, "n"); }
    }
    H(0, W - 1, 9, snow ? "n" : "R");
    for (let y = 10; y < 32; y++) { H(0, W - 1, y, "h"); if (y % 4 === 1) H(0, W - 1, y, "H"); }
    H(4, 17, 10, "G");
    for (let y = 11; y < 32; y++) { P(4, y, "G"); P(17, y, "G"); H(5, 16, y, f === DOOR.shut || dark ? "D" : "W"); }
    if (f === DOOR.shut || dark) { H(8, 13, 13, dark ? "Z" : "W"); H(8, 13, 14, dark ? "Z" : "W"); P(14, 23, "y"); H(7, 14, 18, "a"); H(7, 14, 26, "a"); }
    else if (f === DOOR.ajar) { for (let y = 11; y < 32; y++) H(8, 16, y, "D"); P(14, 23, "y"); }
    else { for (let y = 11; y < 32; y++) { H(14, 16, y, "D"); P(14, y, "q"); } H(5, 13, 31, "q"); }
    H(2, 19, 32, "t"); H(2, 19, 33, "t");
    if (snow) H(2, 19, 32, "n");
    P(1, 22, "G"); P(2, 22, "G"); P(1, 23, "y"); P(2, 23, "y"); P(1, 24, "G"); P(2, 24, "G"); // the bell
    if (W > 24) { // the window
      H(22, 33, 13, "G"); H(22, 33, 24, "G");
      for (let y = 14; y < 24; y++) { P(22, y, "G"); P(33, y, "G"); H(23, 32, y, dark ? "Z" : "W"); P(27, y, "G"); P(28, y, "G"); }
      H(23, 32, 18, "G");
      if (snow) H(22, 33, 12, "n");
    }
    if (f >= DOOR.bowl3 && f <= DOOR.bowl1) { // a forearm from the doorway, the bowl with its sweets, biscuits and apples
      const n = f - DOOR.bowl3;
      H(12, 16, 26, "Q"); H(12, 16, 27, "Q");
      const apple = (x) => { H(x, x + 1, 23, "r"); H(x, x + 1, 24, "r"); P(x + 1, 22, "e"); P(x, 23, "p"); };
      apple(2); if (n < 2) apple(6);
      if (n < 1) { P(4, 23, "v"); P(5, 24, "v"); P(4, 24, "w"); }
      H(1, 8, 25, "l"); P(3, 25, "y"); P(5, 25, "w"); if (n < 1) P(7, 24, "y");
      H(0, 9, 26, "u"); H(1, 8, 27, "u"); H(2, 7, 28, "v");
      H(10, 11, 26, "s"); H(10, 11, 27, "s"); P(10, 25, "s"); P(9, 27, "s"); // the hand under the rim
    }
    if (dark) { // the unlit beet on the step and the cat asleep beside it
      BEET_DARK.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") P(2 + x, 25 + y, c); }));
      CAT[f - DOOR.sleep].forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") P(10 + x, 25 + y, c); }));
    }
    return out(g);
  });
}
const HOUSE_W = { wide: 36, narrow: 22 };
const HOUSE = { house: house(HOUSE_W.wide, false), houseSnow: house(HOUSE_W.wide, true), door: house(HOUSE_W.narrow, false), doorSnow: house(HOUSE_W.narrow, true) };

const NOTE = [["...yy.", "...y.y", "...y..", ".yyy..", "yyyy..", ".yy..."], ["...yyy", "...y.y", "...y.y", ".yyy.y", "yyyyyy", ".yy.y."]];
const CLOUD = [[".gg..", "gnngg", "gnnng", ".ggg."]];
const RING = [["y...y", ".y.y.", ".....", "yy.yy", ".....", ".y.y.", "y...y"]];
const art = (frames, o) => ({ frames, pal: MS_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(KIDS).flatMap((n) => [
    ...MODES.map((m) => [`${n}_${m}`, art(KID[n][m])]),
    ...MODES.map((m) => [`${n}_${m}Snow`, over(snowTop(KID[n][m], { rel: true, maxRow: 2 }))]),
    [`${n}Hood`, over(hoodOf(KIDS[n]))], [`${n}Open`, over([openOf(KIDS[n])])], [`${n}Scarf`, art([SCARF(KIDS[n].scarf)], { ring: false })],
  ])),
  ...Object.fromEntries(Object.entries(HOUSE).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(BAGS.map((b, i) => [`bag${i}`, art([b])])),
  ...Object.fromEntries(BAGS_OPEN.map((b, i) => [`bagOpen${i}`, art([b])])),
  note: art(NOTE), ring: art(RING), cloud: art(CLOUD), brolly: art([BROLLY]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure)
function plan(ctx) {
  const small = smallHours(ctx), f = ctx.family;
  const scene = small ? "sleep" : ctx.phase === "dusk" || ctx.phase === "night" ? "doors" : "none";
  const rain = f === "rain" || f === "storm", wind = windOf(ctx) === 2 && !rain;
  const snow = f === "snow" || ctx.band === "freezing";
  const mild = ctx.temperature != null ? ctx.temperature >= 14 : ["mild", "warm", "hot"].includes(ctx.band);
  return {
    scene, snow,
    mode: rain ? "rain" : wind ? "wind" : "plain",
    umbrellas: rain ? ["girl", "boy"] : [],
    hood: rain || f === "exceptional" ? ["small"] : [],
    // the row, nearest the door first: in rain the smallest stands under the girl's umbrella
    row: rain ? ["girl", "small", "boy"] : ["girl", "boy", "small"],
    quick: WILD(f),
    slip: snow,
    halo: f === "fog" ? 1.8 : 1,
    bright: ctx.phase === "night",
    open: mild,
  };
}
// The bags: how full on arriving (0 flat … 3), after `visits` doors earlier today.
const bagLevel = (visits, night) => Math.min(3, Math.max(visits, night ? 1 : 0));
// The row's places (px from the front child, away from the door): narrow cards keep the third half a step behind.
const rowOffsets = (narrow, rain) => (narrow ? [0, 36, 60] : rain ? [0, 16, 64] : [0, 40, 78]);
// The sequence's times (ms from its start).
const times = (quick) => (quick
  ? { arrive: 2400, ring: 2600, open: 3300, sing: 3600, silent: 0, loud: 0, take: 5400, per: 1500, shut: 10000, peek: 10200, leave: 10800,
    bowl: { reach: 180, out: 80, over: 620, into: 180, empty: 130, full: 80, walk: 230 } }
  : { arrive: 4000, ring: 4600, open: 5800, sing: 6200, silent: 9200, loud: 11200, take: 13000, per: 2500, shut: 20600, peek: 20900, leave: 23000,
    bowl: { reach: 350, out: 220, over: 700, into: 300, empty: 200, full: 320, walk: 400 } });

// a lantern's steady light: stronger after dark and in fog
const lampLight = (a) => `radial-gradient(circle,rgba(255,200,100,${a}) 0%,rgba(255,180,80,${a / 2}) 45%,rgba(255,170,80,0) 72%)`;
// ---- the doorways
const HOUSE_DECOR = { id: "ms-house" };
const nameOfHouse = (narrow, snow) => `${narrow ? "door" : "house"}${snow ? "Snow" : ""}`;
function glows(box, s, sp, P) {
  if (s.frame >= DOOR.sleep) return;
  const X = (col) => s.x0 - box.x + (s.flip ? sp.w - (col + 1) * 2 : (col + 1) * 2), Y = (row) => box.h - sp.h + (row + 1) * 2;
  const size = P.bright ? 40 : 26, o = { bg: lampLight(P.bright ? 0.6 : 0.35) };
  let html = steadyGlowHtml(size, X(10), Y(s.frame === DOOR.shut ? 13 : 20), o);
  if (sp.w > 60) html += steadyGlowHtml(size + 8, X(27), Y(18), o);
  box.el.insertAdjacentHTML("beforeend", html);
}
function fitting(cards) {
  const room = (c) => c.top - KEEP.y >= 72;
  const wide = upperCards(cards, 200, 0.95).filter(room);
  return wide.length ? wide : upperCards(cards, 170, 0.95).filter(room);
}
function doorways(run, P, first) {
  const S = sprites(), st = run.ms || (run.ms = { els: new Set(), turn: 0 }), cards = DECOR.forPass(run.owner);
  st.P = P;
  if (st.d && !st.d.dead) return st.d;
  // two doorways on a wide screen; the second only on a card with a blank spot above it
  const need = { w: S.house.w, up: S.house.h + 4 }, two = innerWidth >= 900;
  const list = keepChoice(fitting(cards), st.els, two ? 2 : 1, undefined, two ? need : null).filter((c, i) => !i || !blankCost(c, need));
  if (!list.length) return null;
  const spot = (c, i) => {
    const narrow = c.width < 200, sp = S[nameOfHouse(narrow, P.snow)], left = i % 2 === 1;
    return { el: c.el, frac: left ? 0.1 : 0.9, frame: first, flip: left, narrow, w: sp.w };
  };
  st.d = cardSpots(run, HOUSE_DECOR.id, list.map(spot), {
    h: S.house.h + 6, sink: 2, sprite: () => S.house,
    drawn: (box, s) => {
      const sp = S[nameOfHouse(s.narrow, st.P.snow)], el = box.el.querySelector("[data-spot]");
      // the row's side is the roomier one: the picture is mirrored so that the window is on the other
      const c = box.card;
      let x0 = s.x0 + (S.house.w - sp.w) * (s.frac > 0.5 ? 1 : 0);
      x0 = Math.min(Math.max(x0, c.l + 2), c.r - sp.w - 2);
      s.flip = x0 - c.l < c.r - (x0 + sp.w);
      el.outerHTML = frameHtml(sp, s.frame, Math.round(x0 - box.x), box.h - sp.h, { foot: true, attrs: "data-spot", flip: s.flip });
      Object.assign(s, { x0: Math.round(x0), cx: x0 + sp.w / 2, w: sp.w });
      glows(box, s, sp, st.P);
      // the light comes up with the house, never before it
      box.el.querySelectorAll(".glow").forEach((g) => run.fx(g, [{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1 }], { duration: 900, delay: box.i * 160, fill: "backwards" }));
    },
  });
  return st.d;
}

// ---- the children
function kidActor(X, kind) {
  const { C, S, run, look, P } = X, k = KIDS[kind], name = `${kind}_${P.mode}`;
  let bag = null, lamp = null;
  const a = C.actor(S[name], NAMES[kind], { dress: (el) => {
    LOOKS.dress(run, el, look, { strips: { snow: S[`${name}Snow`] }, sweat: false, mouth: [6, 2 * (k.face + 1)] });
    if (P.umbrellas.includes(kind)) run.wear(el, S.brolly, 0, -10, "umbrella");
    if (P.snow && look.acc !== "snow" && !P.umbrellas.includes(kind)) run.wear(el, S[`${name}Snow`], null, null, "snow");
    if (P.hood.includes(kind)) run.wear(el, S[`${kind}Hood`], null, null, "hood");
    if (P.open) run.wear(el, S[`${kind}Open`], 0, 0, "open");
    if (P.mode === "wind") el.dataset.sfReach = "2"; // the scarf end turns in the wind, at the neck: nothing above the head
    if (P.mode === "wind") sway(wearFrame(el, S[`${kind}Scarf`], 8, (2 + k.face) * 2, "scarf"), windOf(X.ctx), { origin: "100% 0%", k: 1.6 });
    el.querySelector(".fl").insertAdjacentHTML("afterbegin", steadyGlowHtml(Math.round((P.bright ? 40 : 28) * P.halo), 0, 0, { bg: lampLight(P.bright || P.halo > 1 ? 0.9 : 0.6), attrs: "data-lamp" }));
    lamp = el.querySelector("[data-lamp]");
  } });
  const m = { kind, a };
  // hold frame f (the glow goes with the lantern)
  m.glow = (f) => {
    const L = lampAt(kind, P.mode, f), size = parseFloat(lamp.style.width);
    lamp.style.left = `${Math.round((L.left + LAMPS[k.lamp][0].length / 2 + 1) * 2 - size / 2)}px`;
    lamp.style.top = `${Math.round((L.top + LAMPS[k.lamp].length / 2 + 1) * 2 - size / 2)}px`;
  };
  // the bag hangs at the side, swings round to the front and opens for a taking, or is held up to be looked into
  m.hang = () => {
    if (!bag) return;
    const up = m.f === KF.peek, front = TAKING.includes(m.f), at = bagAt(kind, front);
    bag.src = S[`bag${front ? "Open" : ""}${m.level}`].url;
    bag.style.left = `${up ? (P.mode === "rain" ? 14 : 22) : at.x}px`;
    bag.style.top = `${up ? (k.face + 3) * 2 + 2 : at.y}px`;
  };
  m.pose = (f, d = X.face) => { C.pose(a, f, d); m.glow(f < 0 ? 0 : f); m.f = f; m.hang(); };
  m.bag = (level) => {
    if (m.level === level) return;
    const at = bagAt(kind, TAKING.includes(m.f)), old = bag;
    bag = run.wear(a.el, S[`bag${level}`], at.x, at.y, "bag");
    bag.style.transition = "left .25s"; // it is seen swinging round
    a.el.dataset.sfBag = String(level);
    if (old) old.remove();
    m.level = level;
    m.hang();
  };
  m.glow(a.carry || 0);
  return m;
}
function mark(X, name, x, y, o = {}) {
  const { run, S } = X, sp = S[name], up = o.up != null ? o.up : 18, ms = o.ms || 1100;
  const el = frameEl(sp, o.frame || 0, 0, 0, { cls: `ms-${name}` }), px0 = Math.round(x - sp.w / 2), py = Math.round(Math.max(KEEP.y + up + 2, y - sp.h));
  run.stage.appendChild(el);
  run.fx(el, [
    { transform: `translate(${px0}px,${py}px)`, opacity: 0 },
    { transform: `translate(${px0 + 2}px,${py - up / 2}px)`, opacity: 1, offset: 0.3 },
    { transform: `translate(${px0 + 5}px,${py - up}px)`, opacity: 0 },
  ], { duration: ms, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
const mouthOf = (X, m) => onActor(m.a, [(11 + 1) * 2 + 2, (1 + KIDS[m.kind].face) * 2]);
function note(X, m, i, loud) {
  if (!m.a.el.isConnected) return;
  const p = mouthOf(X, m);
  mark(X, "note", p.x + X.face * 4, p.y - 4, { frame: loud ? 1 : i % 2 });
  if (loud) mark(X, "note", p.x + X.face * 12, p.y - 10, { frame: 1, up: 24 });
  if (X.P.snow) mark(X, "cloud", p.x + X.face * 9, p.y + 6, { up: 5, ms: 800 }); // the breath with the song
}
// Off the card's end on side d: a walk to the end of the leg and a hop down, fading; on the bottom edge, off the screen.
async function goOff(X, m, d, speed) {
  const { C, leg } = X, a = m.a;
  m.glow(a.carry || 0);
  if (!leg.card) return C.walk(a, leg.L, d > 0 ? innerWidth + a.w : -a.w, speed);
  const end = d > 0 ? leg.hi : leg.lo;
  if ((end - a.x) * d > 4 && !(await C.walk(a, leg.L, end, speed))) return false;
  C.pose(a, a.carry ? a.carry : KF.jump, d);
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + d * 30, a.y + 30), opacity: 0 }], 520, "ease-in");
}
// The visit at one doorway.
async function visit(X, set, spot) {
  const { C, run, P, leg, D } = X, T = times(P.quick), face = X.face;
  let t0 = performance.now();
  const at = (ms) => $(C.wait(ms - (performance.now() - t0)));
  const offs = rowOffsets(spot.narrow, P.mode === "rain"), front = X.front, place = (i) => front - face * offs[i];
  const M = P.row.map((kind) => kidActor(X, kind)), by = (kind) => M.find((m) => m.kind === kind);
  const girl = by("girl"), boy = by("boy"), small = by("small");
  const level = bagLevel(D.st.visits || 0, P.bright);
  // (in rain the smallest is drawn over the girl he keeps close to, so his beet stays seen)
  const stack = (list) => list.forEach((m, i) => { m.a.el.style.zIndex = String(P.mode === "rain" && m === small ? 11 : 10 - i); });
  M.forEach((m) => m.bag(level));
  stack(M);
  set(P.open ? DOOR.ajar : DOOR.shut);
  // 1. they walk in along the card one behind another, never through each other: the smallest last
  const far = place(M.length - 1) - face * 70, x0 = leg.card ? Math.min(Math.max(far, leg.lo), leg.hi) : far;
  const pace = Math.max(30, Math.abs(place(0) - x0) / ((T.arrive - 100) / 1000));
  await $(Promise.all(M.map(async (m, i) => {
    // in rain they come as they stand, the smallest under her umbrella
    if (!(await C.wait((P.mode === "rain" ? offs[i] : i * 46) * (1000 / pace)))) return false;
    if (leg.card) { if (!(await C.drop(m.a, leg.L, x0, face))) return false; } else C.place(m.a, x0, leg.L.y, face);
    m.glow(0);
    if (!(await C.walk(m.a, leg.L, place(i), pace))) return false;
    m.pose(KF.stand);
    return true;
  })).then((ok) => ok.every(Boolean)));
  if (P.slip) { // she slips on the step; the boy has her by the upper arm and holds her
    girl.pose(KF.slip);
    const tip = (r, o) => ({ transform: `rotate(${-r * face}deg)`, offset: o });
    run.fx(girl.a.el.sq, [tip(0, 0), tip(14, 0.12), tip(12, 0.85), tip(0, 1)], { duration: 2600 });
    await $(C.wait(150));
    const bx = boy.a.x, near = girl.a.x - face * 24, z = boy.a.el.style.zIndex;
    boy.a.el.style.zIndex = "12";
    boy.pose(KF.catch);
    await $(C.move(boy.a.el, [C.at(boy.a, bx, boy.a.y), C.at(boy.a, near, boy.a.y)], 250));
    boy.a.x = near;
    await $(C.wait(1900));
    girl.pose(KF.stand);
    await $(C.move(boy.a.el, [C.at(boy.a, near, boy.a.y), C.at(boy.a, bx, boy.a.y)], 300));
    boy.a.x = bx;
    boy.a.el.style.zIndex = z;
    boy.pose(KF.stand);
    t0 += 1900; // the bell and all after it come that much later
  }
  // 2. the tall girl presses the bell
  await at(T.ring);
  girl.pose(KF.press);
  const bell = onActor(girl.a, [36, (KIDS.girl.H - 10) * 2]);
  mark(X, "ring", bell.x, bell.y, { up: 8, ms: 900 });
  await $(C.wait(P.quick ? 450 : 800));
  girl.pose(KF.stand);
  // 3. the door opens and they sing, the lanterns held up
  await at(T.open);
  set(DOOR.open);
  await at(T.sing);
  const song = async (from, to, who, o = {}) => {
    for (let k = 0; performance.now() - t0 < to; k++) {
      M.forEach((m, i) => {
        const f = who(m, k);
        m.pose(f);
        if ((f === KF.up || f === KF.sing) && (k + i) % 2 === 0) note(X, m, i, o.loud === m.kind);
      });
      await $(C.wait(Math.min(450, to - (performance.now() - t0))));
    }
  };
  const all = (m, k) => (k % 4 === 3 ? KF.sing : KF.up);
  if (P.quick) await song(T.sing, T.take - 200, all);
  else {
    await song(T.sing, T.silent, all);
    // 4. the smallest forgets to sing and looks into the door; the boy nudges him; he sings the louder for it
    // his elbow reaches the smallest's side, and the smallest gives a little
    const bx = boy.a.x, sx = small.a.x, toward = Math.sign(sx - bx), to = bx + toward * Math.max(0, Math.abs(sx - bx) - 20), z = boy.a.el.style.zIndex;
    const jog = (m, x, y) => [0, 0.2, 0.75, 1].map((offset, i) => ({ ...C.at(m.a, i === 1 || i === 2 ? y : x, m.a.y), offset }));
    await song(T.silent, T.silent + 500, (m) => (m === small ? KF.look : all(m, 0)));
    boy.a.el.style.zIndex = "11";
    C.move(boy.a.el, jog(boy, bx, to), 1500);
    run.later(300, () => { if (!C.halted) C.move(small.a.el, jog(small, sx, sx + toward * 2), 1200); });
    await song(T.silent + 500, T.loud, (m) => (m === small ? KF.look : m === boy ? KF.nudge : all(m, 0)));
    boy.a.el.style.zIndex = z;
    await song(T.loud, T.take - 250, (m, k) => (m === small ? (k % 2 ? KF.sing : KF.up) : KF.sing), { loud: "small" });
  }
  M.forEach((m) => m.pose(KF.stand));
  // 5. the bowl: each takes one thing into the bag; the one served steps to the back of the row
  const next = Math.min(3, level + 1);
  let row = M.slice();
  for (let i = 0; i < 3; i++) {
    await at(T.take + i * T.per);
    set(DOOR.bowl3 + i);
    const m = row[0];
    const B = T.bowl;
    m.pose(KF.reach);
    await $(C.wait(B.reach));
    set(Math.min(DOOR.bowl1, DOOR.bowl3 + i + 1));
    // the thing out of the bowl, over the open bag, the hand down into it and out again; then the bag is fuller
    for (const [f, ms] of [[KF.bring, B.out], [KF.over, B.over], [KF.into, B.into], [KF.empty, B.empty]]) {
      m.pose(f);
      await $(C.wait(ms));
    }
    m.bag(next);
    diaryMark(D, "visits", next);
    await $(C.wait(B.full));
    m.pose(KF.stand);
    row = [...row.slice(1), m];
    m.a.el.style.zIndex = "1";
    await $(Promise.all(row.map(async (n, j) => {
      const x = place(j);
      if (!(await C.walk(n.a, leg.L, x, Math.abs(x - n.a.x) / (B.walk / 1000) || 60))) return false;
      n.pose(KF.stand);
      return true;
    })).then((ok) => ok.every(Boolean)));
    stack(row);
  }
  // 6. the door shuts; they walk on, the smallest looking into his bag
  await at(T.shut);
  set(DOOR.shut);
  await at(T.peek);
  small.pose(KF.peek);
  small.a.carry = KF.walkPeek;
  await at(T.leave);
  const speed = P.quick ? 150 : 55;
  // off in the order they stand, as far apart as they came: nobody passes or covers another
  const lag = (i) => (P.mode === "rain" ? 0 : Math.max(0, i * 46 - offs[i]) * (1000 / speed));
  await $(Promise.all(M.map(async (m, i) => (await C.wait(lag(i))) && goOff(X, m, face, speed))));
  return true;
}
// The small hours: the dark door, the unlit beet, the cat asleep; its ear turns once.
async function doze(run, set) {
  set(DOOR.sleep);
  if (!(await run.sleep(5000))) return;
  set(DOOR.ear);
  if (!(await run.sleep(700))) return;
  set(DOOR.sleep);
  await run.sleep(4300);
}

async function martinisingen(run, ctx) {
  const P = plan(ctx);
  if (P.scene === "none") return run.sleep(2000);
  if (!(await run.settle(1500))) return;
  const S = sprites(), D = diaryOf(run, "msDate"), sleep = P.scene === "sleep";
  const d = doorways(run, P, sleep ? DOOR.sleep : DOOR.shut);
  const st = run.ms;
  const spots = d ? d.data.spots.filter((s) => s.x0 != null) : [], s = spots.length ? spots[st.turn++ % spots.length] : null;
  const card = s && DECOR.forPass(run.owner).find((c) => c.el === s.el);
  const X = { run, ctx, P, S, D, look: LOOKS.of(ctx) };
  if (card) {
    const sp = S[nameOfHouse(s.narrow, P.snow)];
    const set = (f) => {
      if (f === s.frame) return; // the light drawn with the house is still coming up
      spotFrame(d, s, f);
      const box = d && !d.dead && d.boxes.get(s.el);
      if (box) { box.el.querySelectorAll(".glow").forEach((g) => g.remove()); glows(box, s, sp, P); }
    };
    if (sleep) return doze(run, set);
    X.face = s.flip ? -1 : 1;
    const front = s.flip ? s.x0 + s.w + 5 : s.x0 - 5;
    return castPass(run, { legs: [cardLeg(card, X.face, 16)], stand: KF.stand, cycle: 480, halt: () => set(DOOR.shut) }, async (C, legs) => {
      Object.assign(X, { C, front, leg: { card: true, L: legs[0], lo: Math.min(legs[0].x0, legs[0].x1), hi: Math.max(legs[0].x0, legs[0].x1) } });
      try { await visit(X, set, s); } finally { set(DOOR.shut); }
    });
  }
  // no card that fits: the doorway on the bottom edge of the screen
  const narrow = innerWidth < 300, sp = S[nameOfHouse(narrow, P.snow)];
  const x = Math.round(Math.min(innerWidth - sp.w - 8, innerWidth * 0.62)), y = innerHeight - sp.h;
  const el = frameEl(sp, sleep ? DOOR.sleep : DOOR.shut, x, y, { cls: "ms-edge" });
  el.dataset.sfFixed = "";
  run.stage.append(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
  const set = (f) => setFrame(el, sp, f);
  const done = () => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  if (sleep) { await doze(run, set); return done(); }
  X.face = 1;
  await castPass(run, { legs: null, stand: KF.stand, cycle: 480, halt: () => el.remove() }, async (C) => {
    Object.assign(X, { C, front: x - 5, leg: { card: false, L: { c: null, x0: -30, x1: innerWidth + 30, y: innerHeight - 2 } } });
    await visit(X, set, { narrow });
  });
  return done();
}

defineSeason({
  id: "martinisingen-de",
  name: "Martinisingen",
  since: "0.3.3",
  version: 2,
  aka: ["Sünnematten", "Mattenherrn", "Matten Matten Mären"],
  cultures: ["germany"],
  date: DATE.fixed(11, 10),
  region: ["Lower Saxony", "Bremen"],
  parts: { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  snowCaps: true,
  play: martinisingen,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "dusk" },
    actor: { name: "the tall girl with her lantern", select: '[data-sf-actor="tall-girl"]' },
    decor: { name: "the doorway", id: "ms-house", min: 1 },
  },
  internals: { ART, MS_PAL, KIDS, KID, KF, LAMPS, HOUSE, HOUSE_W, DOOR, CAT, BAGS, BAGS_OPEN, TAKING, NAMES, lampAt, plan, bagLevel, rowOffsets, times, fitting, sprites },
});
} // end of the show's own code
}
