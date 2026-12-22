// Skyfolk 0.3.2, show file "leonhardifahrt-de": built from src/seasons/leonhardifahrt-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "leonhardifahrt-de";
export const helpers = ["church","diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, actorAt, blank, boxesOf, breath, breather, cardLeg, castPass, cell, churchRows, defineSeason, diaryMark, diaryOf, dots, evening, fadeIn, firstBox, follow, frameEl, frameHtml, grid, hl, keepChoice, lampsLit, lazyArt, legDir, legOnCard, nod, out, propDrop, propLive, propSet, px, rise, roofSnow, route, routeToCard, routeVia, shadesAt, shadesOn, shown, snowTop, stamp, steadyGlowHtml, wearFrame, windOf } = K;
{ // the show's own code
// leonhardifahrt-de: Leonhardifahrt, St Leonard's ride in Upper Bavaria (6 November, no lead-up or afterglow; in the small hours a farmer plaits a horse's mane by lantern light, at dawn he hangs the bells on its collar; in the morning four horses draw a painted box wagon or the flat wagon with the carved figure of St Leonard over the cards and up the hill, once round the chapel with the chain slung round it, the hand on the footboard jumping down to brake on the way down; in the afternoon men crack long whips in rhythm; at dusk the horse gets its hay and the bells come off; at night a blanket)
//
// One day, the pilgrimage to St Leonard's chapel on the hill. The chapel
// stands on the cards all day: a small tower with the plain cross, a chain
// slung round its walls. Its cell of the day:
//   small hours  a farmer comes with a lantern to the horse at its place and
//                plaits its mane, two plaits a sequence, four in all; then he
//                looks them over.
//   dawn         the plaits done, he hangs the strap of bells on its collar
//                (they ring as it nods); a woman knots its tail.
//   morning      the ride: two pairs of horses, one behind the other, draw
//                the painted box wagon (pale blue or green, roses, a little
//                view, fir along the top, passengers in dark coats and hats)
//                or the flat wagon dressed with fir that carries the carved
//                saint, an abbot with his crook and his chain, standing still
//                on his plinth. They come over the cards to the chapel's
//                card, climb the hill, pass once round behind the chapel and
//                go down, the hand jumping off the footboard to walk beside
//                the rear wheel and brake. The wheels turn as far as they roll.
//   afternoon    men crack long whips in rhythm, high above them and to the
//                side, on a card away from the horse at its place.
//   dusk         the unhitched wagon stands with its lamp lit; the farmer
//                brings hay and lifts the bells off the collar.
//   night        he brings a blanket and lays it over the horse; it dozes.
// Weather: blankets on the horses in rain, a storm, snow and exceptional
// weather; a slower climb on a white hill; lanterns lit and the bells heard
// before the wagon in fog; breath from the horses in the cold (the pairs and
// the horse at its place); walkers under
// the shared umbrella, the whip men without one and with fewer rounds in
// rain and storms. Nothing stops the ride.

// ---- art
const LF_PAL = {
  ...PAL,
  c: "#8a4b2a", j: "#6b3820", // bay, the far horse's bay
  h: "#a5602f", i: "#7d4521", // chestnut, the far horse's
  m: "#2e2520", // mane and tail
  W: "#f1e6c8", // plaits and the tail knot
  G: "#d9a520", // bells
  B: "#a9c8e0", P: "#a8cf98", E: "#56697a", // the box's pale blue, pale green, its edge
  F: "#2f5a34", // fir and box branches
  K: "#2e3038", // dark coats; the chapel's openings
  z: "#9a9a9a", // grey hair, the whip's crack mark
  D: "#5b3a4a", A: "#8a8478", // headscarf, apron
  M: "#4a3628", T: "#b9ae9c", Z: "#8f949b", // the carved saint's habit, his plinth, the chain
  U: "#efe6d2", V: "#9a4a32", C: "#4f5a62", // chapel walls, roof, the cross
  q: "#5f8a4a", // the hill's grass
  O: "#d9c27a", // hay
  N: "#3d5a48", // a wool blanket
  Y: "#fff2b0", // lantern light
};
const A = (frames, o = {}) => ({ frames, pal: LF_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const g2 = (rows) => rows.map((r) => [...r]);

// The horse (18 × 15, facing right): X its coat, m mane and tail, k the eye
// and hooves, a the muzzle.
const HORSE_BODY = [
  "..............XX..",
  ".............mXXX.",
  "............mXXXkX",
  "...........mXXXXXX",
  "..........mXXX..Xa",
  "..mXXXXXXXXXXX....",
  ".mmXXXXXXXXXXX....",
  ".m.XXXXXXXXXXX....",
  ".m.XXXXXXXXXXX....",
  ".m.XXXXXXXXXXX....",
  "...XXXX....XXX....",
];
const HORSE_LEGS = {
  s: ["...XX......XX.....", "...XX......XX.....", "...XX......XX.....", "...kk......kk....."],
  a: ["...XX......XX.....", "..X..X....X..X....", "..X..X....X..X....", ".k....k..k....k..."],
  b: ["...XX......XX.....", "...XX......XX.....", "..X.X.....X.X.....", "..k.k.....k.k....."],
};
const PLAIT_AT = [[13, 1], [12, 2], [11, 3], [10, 4]];
const KNOT_AT = [2, 6];
const COLLAR = [[12, 4, "k"], [13, 4, "k"], [13, 5, "k"], [14, 5, "G"], [14, 6, "G"]];
// The head (columns 11–17, rows 0–4) moved down dy rows: at the hay, dozing.
function headDown(rows, dy) {
  const g = g2(rows), src = g2(rows);
  for (let y = 0; y <= 4; y++) for (let x = 11; x < 18; x++) g[y][x] = ".";
  for (let y = 0; y <= 4; y++) for (let x = 11; x < 18; x++) if (src[y][x] !== "." && g[y + dy]) g[y + dy][x] = src[y][x];
  return out(g);
}
// One horse: o.legs (s, a, b), plaits (0–4), bells, blanket, knot, pose (0
// standing, 1 head down at the hay, 2 dozing, the eye shut, 3 a nod: the
// head one row down), coat.
function horseRows(o) {
  const g = g2([...HORSE_BODY, ...HORSE_LEGS[o.legs || "s"]]);
  for (let k = 0; k < (o.plaits || 0); k++) px(g, PLAIT_AT[k][0], PLAIT_AT[k][1], "W");
  if (o.knot) px(g, KNOT_AT[0], KNOT_AT[1], "W");
  if (o.bells) for (const [x, y, ch] of COLLAR) px(g, x, y, ch);
  if (o.blanket) { for (let y = 5; y <= 8; y++) hl(g, 4, 10, y, "N"); hl(g, 4, 10, 9, "E"); }
  if (o.pose === 2) px(g, 16, 2, "m");
  let rows = out(g);
  if (o.pose === 1) rows = headDown(rows, 8);
  if (o.pose === 2) rows = headDown(rows, 2);
  if (o.pose === 3) rows = headDown(rows, 1);
  return rows.map((r) => r.replace(/X/g, o.coat || "c"));
}
// The horse at its place (a decoration): every pose × plaits × bells ×
// blanket × knot, one frame each.
const hFrame = (pose, plaits, bells, blanket, knot) => (((pose * 5 + plaits) * 2 + (bells ? 1 : 0)) * 2 + (blanket ? 1 : 0)) * 2 + (knot ? 1 : 0);
const HORSE_AT = [];
for (let pose = 0; pose < 4; pose++) for (let p = 0; p < 5; p++) for (const bells of [0, 1]) for (const blanket of [0, 1]) for (const knot of [0, 1]) HORSE_AT[hFrame(pose, p, bells, blanket, knot)] = horseRows({ pose, plaits: p, bells, blanket, knot, coat: "c" });
const HAY = [[".O.O..", "OOOOO.", "OOOOOO"]];

// A pair of horses side by side (28 × 17, facing right): the far horse a
// shade darker, 4 px ahead and 2 up, its head clear of the near one's; the
// traces run back from them (columns 0–6, row 10) across the gap to what
// they draw: the wheel pair's reach the wagon's pole, the lead pair's the
// wheel pair. Frames 0–3 walk, 4 stand.
const PAIR_LEGS = ["a", "s", "b", "s", "s"];
const FAR = { c: "j", h: "i" };
function pairRows(coat, legs, blanket) {
  const far = horseRows({ legs: legs === "a" ? "b" : legs === "b" ? "a" : "s", plaits: 4, bells: true, knot: true, blanket, coat: FAR[coat] });
  const near = horseRows({ legs, plaits: 4, bells: true, knot: true, blanket, coat });
  let rows = stamp(blank(28, 17), far, 10, 0);
  rows = stamp(rows, near, 6, 2);
  return dots(rows, [0, 1, 2, 3, 4, 5, 6].map((x) => [x, 10, "k"]).concat([[0, 11, "k"]]));
}
const COAT_IDS = ["c", "h"];
const PAIRS = {};
for (const coat of COAT_IDS) for (const bl of [0, 1]) PAIRS[`pair_${coat}${bl}`] = PAIR_LEGS.map((l) => pairRows(coat, l, !!bl));

// A man in a dark coat and hat (12 × 18, facing right): 0–3 walk, 4 jump,
// 5 slip, 6 stand, 7 hands forward, 8 hands up, 9–10 a laden walk (hands
// forward), 11 laden standing.
const MAN_HEAD = ["....kkkk....", "...kkkkkk...", "..kkkkkkkk..", "....sssks...", "....sssss...", ".....sss...."];
const MAN_BODY = ["...KKKKKK...", "..KKKKKKKK..", "..KKKKKKKK..", "..KKKKKKKK..", "..sKKKKKKs..", "...KKKKKK...", "...KKKKKK..."];
const LEGS_A = ["...aa..aa...", "..aa....aa..", "..aa....aa..", ".aa......aa.", ".kk......kk."];
const LEGS_B = ["...aa..aa...", "...aa..aa...", "...aa..aa...", "...aa..aa...", "..kkk..kkk.."];
const LEGS_T = ["...aa..aa...", "..aa....aa..", "..kk....kk..", "............", "............"];
const LEGS_S = ["...aa..aa...", "..aa....aa..", ".aa......aa.", "aa........aa", "kk........kk"];
const ARMS = {
  fwd: { 9: "..KKKKKKKKss", 10: "...KKKKKK..." },
  up: { 6: "...KKKKKK.ss", 7: "..KKKKKKKKs.", 10: "...KKKKKK..." },
  jump: { 6: "s..KKKKKK..s", 7: ".sKKKKKKKKs.", 10: "...KKKKKK..." },
  out: { 9: "sKKKKKKKKKKs", 10: "...KKKKKK..." },
};
const bodyWith = (arms) => MAN_BODY.map((r, i) => (arms && arms[i + 6]) || r);
function manRows(head, body) {
  const H = (legs, arms) => [...head, ...bodyWith(arms ? ARMS[arms] : null).map((r, i) => body[i] && !arms ? body[i] : r), ...legs];
  return [H(LEGS_A), H(LEGS_B), H(LEGS_A), H(LEGS_B), H(LEGS_T, "jump"), H(LEGS_S, "out"), H(LEGS_B), H(LEGS_B, "fwd"), H(LEGS_B, "up"), H(LEGS_A, "fwd"), H(LEGS_B, "fwd"), H(LEGS_B, "fwd")];
}
const MAN = manRows(MAN_HEAD, []);
// The woman: a headscarf, an apron over the dark coat.
const WOMAN_HEAD = ["....DDDD....", "...DDDDDD...", "...DDDDDD...", "...DsssksD..", "....sssss...", ".....sss...."];
const WOMAN = manRows(WOMAN_HEAD, [null, null, null, "..KKAAAAKK..", "..sKAAAAKs..", "...KAAAAK...", "...KKKKKK..."]);
const FR = { jump: 4, slip: 5, stand: 6, fwd: 7, up: 8, carry: 9, held: 11 };

// A whip man (32 × 28, facing right): the man in the middle, the whip in
// his right hand. 0–3 walk (the whip coiled), 4 jump, 5 slip, 6 stand; with
// his hands up: 7 the lash swung up behind, 8 circling over his head, 9
// cracked out to the side at head height. The lash never comes down towards
// the ground.
function crackerRows() {
  return MAN.slice(0, 7).concat([MAN[FR.up], MAN[FR.up], MAN[FR.up]]).map((f, i) => {
    const g = grid(32, 28);
    f.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x + 10, y + 10, ch)));
    const hand = [21, 16]; // the hands up (row 6 of the man, columns 10–11)
    if (i < 7) { // the whip coiled at his side
      for (const [x, y] of [[21, 20], [22, 21], [22, 22], [21, 23], [20, 22]]) px(g, x, y, "l");
    } else {
      px(g, hand[0], hand[1], "l"); px(g, hand[0] + 1, hand[1] - 1, "l");
      const lash = i === 7 ? [[22, 14], [21, 12], [19, 10], [16, 9], [13, 9], [10, 10], [8, 12], [7, 14], [6, 15]]
        : i === 8 ? [[22, 14], [23, 11], [22, 8], [19, 6], [15, 5], [11, 6], [8, 8], [7, 10]]
          : [[22, 14], [24, 12], [26, 11], [28, 10], [30, 9], [31, 8]];
      for (const [x, y] of lash) px(g, x, y, "k");
    }
    return out(g);
  });
}
const CRACKER = crackerRows();

// The wagons (38 × 24, facing right): the footboard behind (columns 0–4),
// the body, the pole forward (columns 32–37). The wheels are pictures of
// their own on top (they turn). Seated people: a hat (or grey hair), a face,
// dark shoulders.
const WHEEL_AT = { rear: { x: 5, y: 14, d: 10 }, front: { x: 22, y: 16, d: 8 } };
function seated(g, x, y, bare) {
  if (bare) { hl(g, x, x + 3, y + 1, "z"); hl(g, x, x + 3, y + 2, "z"); px(g, x + 3, y + 2, "s"); }
  else { hl(g, x + 1, x + 3, y, "k"); hl(g, x, x + 4, y + 1, "k"); hl(g, x, x + 3, y + 2, "s"); px(g, x + 3, y + 2, "k"); }
  hl(g, x, x + 3, y + 3, "s");
  for (let k = 4; k < 7; k++) hl(g, x - 1, x + 4, y + k, "K");
}
// kind: "blue" or "green" (the box wagon; green carries a bare grey head),
// "flat" (the carved saint), "parked" (empty, unhitched, its wheels drawn in,
// the pole down).
function wagonRows(kind) {
  const g = grid(38, 24);
  const fl = kind === "flat";
  hl(g, 0, 4, 18, "a"); px(g, 4, 17, "a"); // footboard
  if (!fl) {
    const grd = kind === "blue" ? "B" : "P";
    if (kind !== "parked") {
      seated(g, 9, 4, false); seated(g, 15, 4, false); // the far row, a row higher
      seated(g, 7, 5, false); seated(g, 13, 5, kind === "green"); seated(g, 19, 5, false);
      seated(g, 26, 3, false); // the driver
      for (const [x, y] of [[31, 9], [32, 9], [33, 10], [34, 10], [35, 10], [36, 11], [37, 11]]) px(g, x, y, "k"); // the reins
    }
    for (let x = 4; x <= 31; x++) { px(g, x, 11, "F"); if (x % 2) px(g, x, 10, "F"); if (x % 5 === 2) px(g, x, 10, "n"); }
    hl(g, 4, 31, 12, "E");
    for (let y = 13; y <= 16; y++) hl(g, 4, 31, y, grd);
    hl(g, 4, 31, 17, "E");
    for (const x of [8, 26]) { px(g, x, 14, "r"); px(g, x + 1, 14, "r"); px(g, x, 15, "r"); px(g, x - 1, 15, "e"); px(g, x + 2, 15, "e"); }
    px(g, 13, 14, "r"); px(g, 12, 15, "e"); px(g, 14, 15, "e");
    for (let x = 17; x <= 22; x++) { px(g, x, 13, "v"); px(g, x, 14, "v"); px(g, x, 15, x > 18 && x < 21 ? "e" : "v"); px(g, x, 16, "e"); }
    px(g, 16, 13, "E"); px(g, 16, 16, "E"); px(g, 23, 13, "E"); px(g, 23, 16, "E");
  } else {
    // the flat wagon: its bed edged with fir; the carved saint on his plinth
    for (let x = 4; x <= 31; x++) { px(g, x, 14, "F"); if (x % 2) px(g, x, 13, "F"); }
    hl(g, 4, 31, 15, "b"); hl(g, 4, 31, 16, "b"); hl(g, 4, 31, 17, "E");
    const SAINT = [
      "......ll..", ".....l..l.", "....M...l.", "...MMM..l.", "...WWW..l.", "...WkW..l.",
      "..MMMMM.l.", ".MMMMMMsl.", ".MMMMMZ.l.", ".MMMMMZ.l.", ".MMMMMM.l.", ".MMMMMZ.l.",
    ];
    SAINT.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, 13 + x, y, ch)));
    hl(g, 13, 20, 12, "T"); hl(g, 12, 21, 13, "T");
    seated(g, 6, 8, false); seated(g, 25, 7, false); // a passenger, the driver
    for (const [x, y] of [[30, 12], [31, 12], [32, 12], [33, 13], [34, 13], [35, 13], [36, 13], [37, 13]]) px(g, x, y, "k");
  }
  // the lantern on the front corner
  px(g, 32, 9, "k"); px(g, 32, 10, "Y"); px(g, 32, 11, "k");
  if (kind === "parked") {
    for (const [x, y] of [[32, 17], [33, 18], [34, 19], [35, 20], [36, 21], [37, 22]]) px(g, x, y, "a");
    for (const at of Object.values(WHEEL_AT)) wheelRows(at.d).forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, at.x + x, at.y + y, ch)));
  } else { hl(g, 32, 37, 16, "a"); hl(g, 32, 37, 17, "a"); }
  return out(g);
}
// The lamp's steady glow, centred on its light (art column 32, row 10, one
// more for the outline: px 66–67, 22–23).
const lampGlow = () => steadyGlowHtml(34, 67, 23, { opacity: 0.6, attrs: "data-lamp" });
// A spoked wheel d × d: the iron rim, eight wooden spokes, the hub.
function wheelRows(d) {
  const g = grid(d, d), c = (d - 1) / 2, r = d / 2;
  for (let y = 0; y < d; y++) for (let x = 0; x < d; x++) {
    const dx = x - c, dy = y - c, q = Math.hypot(dx, dy);
    if (q > r) continue;
    if (q >= r - 1.1) px(g, x, y, "k");
    else if (q < 1.1) px(g, x, y, "a");
    else if (Math.abs(dx) < 0.6 || Math.abs(dy) < 0.6 || Math.abs(Math.abs(dx) - Math.abs(dy)) < 0.6) px(g, x, y, "b");
  }
  return out(g);
}

// The chapel on its hill (106 × 37): a round mound (36 up, 34 across the
// top, 36 down, 9 high), the chapel in the middle of the top with its
// tower, the plain cross and a chain slung round its walls. Frame 1: under
// snow, the mound white.
const HILL = { w: 106, h: 37, up: 36, top: 34, high: 9, chapel: [41, 24] };
const hillHeight = (x) => (x < 0 || x > HILL.w ? 0 : x < HILL.up ? (HILL.high * x) / HILL.up : x <= HILL.up + HILL.top ? HILL.high : (HILL.high * (HILL.w - x)) / HILL.up);
function hillRows(snow) {
  const g = grid(HILL.w, HILL.h), [cx0, cw] = HILL.chapel, ch = HILL.h - HILL.high;
  let ch0 = churchRows(cw, ch, { nave: 9 });
  if (snow) ch0 = roofSnow(ch0, "V", 3);
  ch0.forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, cx0 + x, y, c)));
  // the chain: slung in two sags along the walls
  for (let x = cx0 + 1; x < cx0 + cw - 1; x++) {
    const y = ch - 5 + (Math.sin(((x - cx0) / (cw - 2)) * Math.PI * 2) > 0.3 ? 1 : 0);
    if (g[y][x] === "U") px(g, x, y, "Z");
  }
  for (let x = 0; x < HILL.w; x++) {
    const top = HILL.h - Math.max(1, Math.round(hillHeight(x + 0.5)));
    // under snow the mound lies white, a little grass showing low down
    for (let y = top; y < HILL.h; y++) px(g, x, y, y === top ? (snow ? "n" : "e") : !snow || (y > top + 2 && (x * 3 + y * 5) % 11 === 0) ? "q" : "n");
  }
  return out(g);
}
// The chapel alone, as the hill draws it (its columns, the rows above the
// mound), with the outline the painter gives the hill round it but none
// along its foot: drawn over the rig on the stage while it passes behind.
// Paint it with ring: false; it lies on the hill's picture pixel for pixel
// from the hill's box at (chapel column × 2, 0).
function chapelRows(snow) {
  const rows = hillRows(snow), [x0, cw] = HILL.chapel, ch = HILL.h - HILL.high, g = grid(cw + 2, ch + 1);
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) if (rows[y][x0 + x] !== ".") px(g, x + 1, y + 1, rows[y][x0 + x]);
  const src = g2(out(g)), drawn = (x, y) => !!src[y] && src[y][x] != null && src[y][x] !== ".";
  for (let y = 0; y <= ch; y++) for (let x = 0; x < cw + 2; x++) if (src[y][x] === "." && (drawn(x - 1, y) || drawn(x + 1, y) || drawn(x, y - 1) || drawn(x, y + 1))) px(g, x, y, "o");
  return out(g);
}

// Small things: the lantern, the bell strap, an armful of hay, a folded
// blanket; marks that rise: a bell's ring, a whip's crack.
const LANTERN = [[".k.", "kkk", "kYk", "kYk", "kkk"]];
const STRAP = [["kGkGk", "k...k"]];
const ARMFUL = [[".O.O", "OOOO", "OOOO"]];
const FOLDED = [["NNNNN", "EEEEE", "NNNNN"]];
const BELL_MARK = [[".G.", "GGG", ".G."]];
const CRACK_MARK = [["z.z", ".z.", "z.z"]];

const ART = {
  man: A(MAN), woman: A(WOMAN), cracker: A(CRACKER),
  manSnow: strip(snowTop(MAN, { rel: true })), womanSnow: strip(snowTop(WOMAN, { rel: true })), crackerSnow: strip(snowTop(CRACKER, { rel: true, maxRow: 12 })),
  manShades: strip(shadesOn(MAN, shadesAt())), womanShades: strip(shadesOn(WOMAN, shadesAt())),
  crackerShades: strip(shadesOn(CRACKER, shadesAt())),
  ...Object.fromEntries(Object.entries(PAIRS).map(([k, f]) => [k, A(f)])),
  pairSnow: strip(snowTop(PAIRS.pair_c0, { maxRow: 16 })),
  box_blue: A([wagonRows("blue")]), box_green: A([wagonRows("green")]), flat: A([wagonRows("flat")]), parked: A([wagonRows("parked")]),
  box_blueSnow: strip(snowTop([wagonRows("blue")], { maxRow: 24 })), box_greenSnow: strip(snowTop([wagonRows("green")], { maxRow: 24 })), flatSnow: strip(snowTop([wagonRows("flat")], { maxRow: 24 })),
  wheelRear: A([wheelRows(WHEEL_AT.rear.d)]), wheelFront: A([wheelRows(WHEEL_AT.front.d)]),
  horse: A(HORSE_AT), hay: A(HAY), hill: A([hillRows(false), hillRows(true)]), chapel: A([chapelRows(false), chapelRows(true)], { ring: false }),
  lantern: A(LANTERN), strap: A(STRAP), armful: A(ARMFUL), folded: A(FOLDED),
  bell: A(BELL_MARK, { ring: false }), crack: A(CRACK_MARK, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
// The scene of each cell (the small hours, dawn, morning, afternoon, dusk,
// the evening).
const SCENES = Object.freeze(["plait", "bells", "ride", "whips", "feed", "rest"]);
const WET = (ctx) => ["rain", "storm", "snow", "exceptional"].includes(ctx.family);
// Which wagon drives: the box wagons and the flat wagon with the saint in
// turn (blue, flat, green, flat, …); the green one carries a bare grey head.
const wagonOf = (step) => (step % 2 ? "flat" : step % 4 ? "box_green" : "box_blue");
// One sequence's plan from the cell and what the date has seen (st: plaits
// 0–4, belled, knot, fed, unbelled, rested) → the horse as it stands when the
// scene starts, and the scene's touches.
function plan(ctx, st, step = 0) {
  st = st && typeof st === "object" ? st : {};
  const c = cell(ctx), scene = SCENES[c], fam = ctx.family, band = ctx.band;
  const plaits = c === 0 ? Math.max(0, Math.min(4, st.plaits | 0)) : 4;
  const bells = c === 1 ? !!st.belled : c === 2 || c === 3 ? true : c === 4 ? !st.unbelled : false;
  const knot = c === 0 ? false : c === 1 ? !!st.knot : true;
  const rested = c === 5 && !!st.rested;
  return {
    cell: c, scene, plaits, bells, knot, rested,
    pose: c === 5 && rested ? 2 : c === 4 && st.fed ? 1 : 0,
    hay: c === 4 ? !!st.fed : c === 5,
    blanket: WET(ctx) || rested,
    wagon: wagonOf(step | 0),
    horseAt: c !== 2, parked: c >= 3,
    speed: 50 * (band === "hot" ? 0.85 : 1), climb: fam === "snow" || fam === "exceptional" ? 0.5 : 0.7,
    breath: band === "freezing" || band === "cold",
    rounds: fam === "storm" || fam === "exceptional" ? 1 : fam === "rain" ? 2 : 3,
    lamp: lampsLit(ctx), lantern: ctx.phase === "night" || fam === "fog",
    early: fam === "fog" ? 1000 : 0, snow: fam === "snow",
  };
}
const sceneOf = (ctx, st) => plan(ctx, st).scene;
// How far a wheel of d px turns rolling dist px: degrees, clockwise.
const wheelDeg = (dist, d) => (dist / (Math.PI * d)) * 360;
// The pieces of a rig, from the wagon's centre forward (px at scale 2): the
// wagon, the wheel pair, the lead pair (the centres of their pictures, the
// traces included); the hand on the footboard behind (board: its height
// over the wagon's foot), or walking at the rear wheel (handDown), a hop of
// 5 px as he gets down or up; lag: the wagon is gone at a card's end at
// most 20 px after its wheel pair.
const RIG = { wheel: 58, lead: 106, hand: -34, handDown: -18, board: 12, hop: 5, lag: 20 };
// The hill leg, in px of the anchor's way from the hill's near foot (its
// picture, art column 0): the hand gets down once he is past the chapel's
// far wall (6 px past it), in 12 px, walks at the rear wheel down the ramp
// and gets up again in 12 px, 20 px past the far foot; meanwhile the rig
// goes at pace × its speed. The climb is the near ramp.
const BRAKE = (() => {
  const wall = (HILL.chapel[0] + HILL.chapel[1]) * 2 + 2, off0 = wall - RIG.hand + 6, on1 = HILL.w * 2 + 20;
  return { off0, off1: off0 + 12, on0: on1 - 12, on1, pace: 0.4, up: HILL.up * 2 };
})();
// How many whip men a stretch of len px holds (70 px each), at most 3, 2 on
// a phone, at least 1.
const crackers = (len, vw) => Math.max(1, Math.min(vw < 600 ? 2 : 3, Math.floor(len / 70)));
// Where n whip men stand on the stretch st ([a, b]), in the order they come
// in from its left end (side 1) or its right end (-1): evenly spaced, the
// first in the deepest, so that nobody walks through a man who stands.
function whipSpots(st, n, side) {
  const w = (st[1] - st[0]) / n, spots = Array.from({ length: n }, (_, i) => st[0] + w * (i + 0.5));
  return side > 0 ? spots.reverse() : spots;
}
// The free stretches of a card [l, r] between the boxes on it (each [x0, x1]),
// gap px clear of each. → [[a, b], …], longest first.
function freeStretches(l, r, boxes, gap = 4) {
  const bs = boxes.map(([a, b]) => [a - gap, b + gap]).sort((p, q) => p[0] - q[0]), outL = [];
  let x = l;
  for (const [a, b] of bs) { if (a > x) outL.push([x, Math.min(a, r)]); x = Math.max(x, b); }
  if (x < r) outL.push([x, r]);
  return outL.filter(([a, b]) => b - a > 0).sort((p, q) => q[1] - q[0] - (p[1] - p[0]));
}
// Where the figures at the horse stand: the head faces the side of its card
// with more room (other boxes count as walls); the farmer 4 px out from the
// head end, the woman 4 px out from the tail end when there is room for her.
// box: { x, w }; l, r: the card's ends; walls: [[x0, x1], …]; fw: a figure's
// width. → { right (the head faces right), farmer, woman (or null), inF, inW
// (where they come in from) }
function horseSpots(box, l, r, walls, fw) {
  let L = l, R = r;
  for (const [a, b] of walls) { if (b <= box.x && b > L) L = b; if (a >= box.x + box.w && a < R) R = a; }
  const roomL = box.x - L, roomR = R - (box.x + box.w), right = roomR >= roomL;
  const farmer = right ? box.x + box.w + 4 + fw / 2 : box.x - 4 - fw / 2;
  const tail = right ? roomL : roomR, woman = tail >= fw + 10 ? (right ? box.x - 4 - fw / 2 : box.x + box.w + 4 + fw / 2) : null;
  return { right, farmer, woman, inF: right ? R - 6 : L + 6, inW: right ? L + 6 : R - 6 };
}

// ---- decorations
const boxSpan = (d) => { const b = d && propLive(d) && firstBox(d); return b ? { x: b.x, y: b.y, w: b.w, h: b.h, card: b.card } : null; };
// The hill keeps HILL_PAD px from its card's ends, so that the rig is on
// the card, solid, as it starts up and comes down; on a card too narrow for
// that (none wider), 8 px.
const HILL_PAD = 30;
function hillDecor(run, X) {
  const sp = X.S.hill;
  return run.decorate({
    id: "lf-hill", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, sink: 2,
    get inset() { return this.data && this.data.tight ? 8 : HILL_PAD; },
    data: { cards: new Set(), f: X.P.snow ? 1 : 0, tight: false },
    pick: (cards, d) => {
      let r = keepChoice(cards, d.data.cards, 1, (c) => c.width >= sp.w + 2 * HILL_PAD);
      if (!r.length) r = keepChoice(cards, d.data.cards, 1, (c) => c.width >= sp.w + 24);
      d.data.tight = !!r[0] && r[0].width < sp.w + 2 * HILL_PAD;
      return r;
    },
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: "data-hill" }); },
    grow: fadeIn,
  });
}
function horseDecor(run, X) {
  const sp = X.S.horse, hill = () => { const b = boxSpan(X.W.hill); return b && b.card.el; };
  return run.decorate({
    id: "lf-horse", zone: "centre-top", at: 0.3, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: { cards: new Set(), pose: 0, plaits: 0, bells: false, blanket: false, knot: false, hay: false },
    pick: (cards, d) => {
      const r = keepChoice(cards, d.data.cards, 1, (c) => c.el !== hill() && c.width >= 120);
      return r.length ? r : keepChoice(cards, d.data.cards, 1, (c) => c.width >= 160);
    },
    draw: (box) => {
      const D = box.data, s = horseSpots({ x: box.x, w: box.w }, box.card.l, box.card.r, wallsOn(X, box.card.el, "horse"), 28);
      const hay = X.S.hay, hx = s.right ? box.w - hay.w - 2 : 2;
      box.el.innerHTML = (D.hay ? frameHtml(hay, 0, hx, box.h - hay.h, { attrs: "data-hay" }) : "")
        + frameHtml(sp, hFrame(D.pose, D.plaits, D.bells, D.blanket, D.knot), 0, 0, { attrs: "data-horse", flip: !s.right });
    },
    grow: fadeIn,
  });
}
function parkedDecor(run, X) {
  const sp = X.S.parked, taken = () => [X.W.hill, X.W.horse].map((d) => { const b = boxSpan(d); return b && b.card.el; });
  return run.decorate({
    id: "lf-wagon", zone: "centre-top", at: 0.6, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: { cards: new Set(), lamp: X.P.lamp },
    pick: (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => !taken().includes(c.el) && c.width >= sp.w + 60),
    draw: (box) => {
      box.el.innerHTML = frameHtml(sp, 0, 0, 0, { attrs: "data-wagon" })
        + (box.data.lamp ? lampGlow() : "");
    },
    grow: fadeIn,
  });
}
// The boxes of the show's decorations on card el ([x0, x1]), but the one named.
function wallsOn(X, el, but) {
  return ["hill", "horse", "wagon"].filter((k) => k !== but && X.W[k] && propLive(X.W[k]))
    .flatMap((k) => boxesOf(X.W[k])).filter((b) => b.card.el === el).map((b) => [b.x, b.x + b.w]);
}

// A mark that rises from (x, y) (its bottom centre) and fades, placed on
// the stage by its transform alone, as the core's safety net reads what a
// show puts on its stage: rise() on the stage sets an inline top that the
// net does not count, so it pushed every mark about 115 px down on the
// demo. o: up (20), ms (1500), dx, fixed (from something fixed to the
// screen).
function markAt(run, sp, x, y, o = {}) {
  const up = o.up || 20, dx = o.dx || 0, x0 = x - sp.w / 2, y0 = y - sp.h, el = frameEl(sp, 0, 0, 0);
  if (o.fixed) el.dataset.sfFixed = "";
  run.stage.appendChild(el);
  const at = (ex, ey, k) => `translate(${Math.round(x0 + ex)}px,${Math.round(y0 + ey)}px) scale(${k})`;
  run.fx(el, [{ transform: at(0, 0, 0.6), opacity: 0 }, { transform: at(dx * 0.3, -Math.min(8, up), 1), opacity: 1, offset: 0.25 }, { transform: at(dx, -up, 1), opacity: 0 }],
    { duration: o.ms || 1500, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// A mark from a point of actor el, [dx, dy] px from its centre (towards the
// way it faces) and from its top.
const markFrom = (run, sp, el, m, o = {}) => { const p = actorAt(el); if (p) markAt(run, sp, p.x + p.d * m[0], p.top + m[1], { ...o, dx: p.d * (o.dx || 0), fixed: "sfFixed" in el.dataset }); };

// ---- people
function dressPerson(X, el, kind, o = {}) {
  const { run, S } = X, look = o.look || X.look;
  LOOKS.dress(run, el, look, {
    umbrella: o.noUmbrella ? null : [-11, -14],
    strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] },
    mouth: kind === "cracker" ? [4, 30] : [4, 10],
    brow: kind === "cracker" ? [4, 26] : undefined,
  });
  if (o.lantern) {
    run.wear(el, S.lantern, 18, 20, "lantern");
    el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(44, 23, 27, { opacity: 0.42, attrs: "data-lantern-glow" }));
  }
}
// What a figure carries in both hands (a laden walk): pinned at the hands.
function carry(X, C, a, what) {
  const sp = X.S[what];
  X.run.wear(a.el, sp, 22 - sp.w / 2 + 4, 20 - sp.h + 2, "prop");
  a.carry = FR.carry;
}
const unload = (a) => { propDrop(a); a.carry = null; };

// One figure on its card: in from the end at xIn (dropped there), along to
// x, facing the way it walks; then stands, facing face. → true, false once
// halted (it throws STOP through $).
async function walkTo(C, a, L, xIn, x, face) {
  const d = Math.sign(x - xIn) || face;
  await $(C.drop(a, L, xIn, d));
  if (Math.abs(x - xIn) > 2) await $(C.walk(a, L, x));
  C.pose(a, a.carry ? FR.held : FR.stand, face);
  return true;
}
async function walkOut(C, a, L, xOut) {
  if (Math.abs(xOut - a.x) > 2) await $(C.walk(a, L, xOut));
  return await $(C.exit(a, Math.sign(xOut - a.x) || a.d));
}
// Without cards: a figure along the bottom edge.
async function edgeWalk(X, kind, o = {}) {
  const { run, S, side } = X;
  return castPass(run, { side, legs: null }, async (C) => {
    const a = C.actor(S[kind], "farmer", { dress: (el) => dressPerson(X, el, kind, o) });
    if (o.carry) carry(X, C, a, o.carry);
    const marks = o.mark ? (async () => { while (!C.done && !C.halted) { markFrom(run, S[o.mark], a.el, [9, 20], { up: 18, ms: 1400 }); if (!(await C.wait(1600))) return; } })() : null;
    await C.stroll(a, side, Math.max(5000, (innerWidth / 60) * 1000));
    C.done = true;
    await marks;
  });
}

// ---- the horse's scenes
function horseScene(X, beat) {
  const { run, S, W } = X, b = boxSpan(W.horse);
  if (!b) return edgeWalk(X, "man", { lantern: X.P.lantern, carry: beat.carry, mark: beat.mark });
  const c = DECOR.forPass(run.owner).find((k) => k.el === b.card.el);
  if (!c) return edgeWalk(X, "man", { lantern: X.P.lantern, carry: beat.carry, mark: beat.mark });
  const s = horseSpots(b, c.l, c.r, wallsOn(X, c.el, "horse"), S.man.w);
  const L = cardLeg(c, 1, 6), face = s.right ? -1 : 1;
  return castPass(run, { side: X.side, legs: [L], stand: FR.stand }, async (C) => {
    const f = C.actor(S.man, "farmer", { dress: (el) => dressPerson(X, el, "man", { lantern: X.P.lantern }) });
    if (beat.carry) carry(X, C, f, beat.carry);
    const w = beat.woman && s.woman != null ? C.actor(S.woman, "woman", { dress: (el) => dressPerson(X, el, "woman") }) : null;
    const inF = s.right ? Math.max(s.inF, s.farmer) : Math.min(s.inF, s.farmer), inW = s.right ? Math.min(s.inW, s.woman) : Math.max(s.inW, s.woman);
    const her = w ? walkTo(C, w, L, inW, s.woman, -face) : null;
    if (her) her.catch(() => {}); // awaited below; a halt may stop the farmer first
    await walkTo(C, f, L, inF, s.farmer, face);
    if (her) await her;
    // the collar (art columns 12–14, rows 4–6 of the horse, one more for
    // its outline): where the bells ring
    const neck = () => { const n = boxSpan(W.horse) || b; return { x: n.x + (s.right ? 28 : n.w - 28), y: n.y + 13 }; };
    await beat.act(C, f, w, neck);
    if (w) { C.pose(w, FR.stand, -face); }
    const outs = [walkOut(C, f, L, inF)];
    if (w) outs.push(C.wait(500).then((go) => go && walkOut(C, w, L, inW)));
    await Promise.all(outs);
  });
}
const setHorse = (X, v) => { if (propLive(X.W.horse)) propSet(X.run, X.W.horse, v, false); };
function plaitScene(X) {
  const { D, P } = X;
  return horseScene(X, {
    act: async (C, f) => {
      let n = D.st.plaits | 0;
      if (n >= 4) return await $(C.hold([[f, FR.up]], 2200));
      for (let k = 0; k < 2 && n < 4; k++) {
        await $(C.hold([[f, [FR.fwd, FR.up]]], 1600, 400));
        n++;
        setHorse(X, { plaits: n });
        diaryMark(D, "plaits", n);
      }
      return await $(C.hold([[f, FR.stand]], 700));
    },
  });
}
function bellsScene(X) {
  const { run, S, D } = X, fresh = !D.st.belled;
  return horseScene(X, {
    carry: fresh ? "strap" : null, woman: true, mark: "bell",
    act: async (C, f, w, neck) => {
      if (w && !D.st.knot) { C.pose(w, FR.fwd); }
      if (fresh) {
        await $(C.hold([[f, FR.up]], 900));
        unload(f);
        setHorse(X, { bells: true });
        diaryMark(D, "belled");
      }
      C.pose(f, FR.fwd);
      // the horse nods and the bells ring
      for (let k = 0; k < (fresh ? 2 : 1); k++) {
        setHorse(X, { pose: 3 });
        const p = neck();
        markAt(run, S.bell, p.x, p.y, { up: 20, ms: 1500 });
        await $(C.wait(380));
        setHorse(X, { pose: 0 });
        await $(C.wait(520));
      }
      if (w && !D.st.knot) { await $(C.hold([[w, [FR.fwd, FR.stand]]], 1200, 400)); setHorse(X, { knot: true }); diaryMark(D, "knot"); }
      return await $(C.hold([[f, FR.stand]], 900));
    },
  });
}
function feedScene(X) {
  const { run, S, D } = X;
  return horseScene(X, {
    carry: "armful",
    act: async (C, f, w, neck) => {
      await $(C.hold([[f, FR.held]], 500));
      unload(f);
      setHorse(X, { hay: true, pose: 1 });
      diaryMark(D, "fed");
      await $(C.hold([[f, FR.stand]], 900));
      if (!D.st.unbelled) {
        await $(C.hold([[f, FR.up]], 900));
        const p = neck();
        markAt(run, S.bell, p.x, p.y, { up: 18, ms: 1400 });
        setHorse(X, { bells: false });
        diaryMark(D, "unbelled");
        carry(X, C, f, "strap");
        await $(C.hold([[f, FR.held]], 800));
      }
      return true;
    },
  });
}
function restScene(X) {
  const { D } = X, fresh = !D.st.rested;
  return horseScene(X, {
    carry: fresh ? "folded" : null,
    act: async (C, f) => {
      if (fresh) {
        await $(C.hold([[f, FR.up]], 900));
        unload(f);
        setHorse(X, { blanket: true, pose: 2 });
        diaryMark(D, "rested");
      }
      return await $(C.hold([[f, [FR.fwd, FR.stand]]], 1800, 600));
    },
  });
}

// ---- the ride
// The pairs of horses are the actor the self-test looks for.
const HORSES = { name: "horses" };
// Keyframes for every piece of a rig rolling its anchor (the wagon's centre)
// from X0 to X1: each piece's place and opacity from its own at(x) (x the
// anchor; → { x, y: its feet, o }), the time along it from the speed at each
// point; the wheels turned as far as the wagon rolls on G.ground.
function rollRig(C, pieces, wheels, X0, X1, G) {
  const n = Math.max(2, Math.ceil(Math.abs(X1 - X0) / 3) + 1), xs = [], ts = [0];
  for (let i = 0; i < n; i++) xs.push(X0 + ((X1 - X0) * i) / (n - 1));
  for (let i = 1; i < n; i++) ts.push(ts[i - 1] + Math.abs(xs[i] - xs[i - 1]) / G.speed(xs[i]));
  const T = ts[n - 1] * 1000, off = (i) => ts[i] / ts[n - 1];
  const moves = pieces.map((p) => {
    const kf = xs.map((x, i) => { const q = p.at(x); return { ...C.at(p.a, q.x, q.y), opacity: Math.round(q.o * 100) / 100, offset: off(i) }; });
    p.a.x = p.at(xs[n - 1]).x;
    return C.move(p.a.el, kf, T);
  });
  // the wheels: the wagon's own path
  let s = 0;
  const arc = [0];
  for (let i = 1; i < n; i++) { s += Math.hypot(xs[i] - xs[i - 1], G.ground(xs[i]) - G.ground(xs[i - 1])); arc.push(s); }
  for (const w of wheels) {
    const kf = arc.map((q, i) => ({ transform: `rotate(${(w.deg + wheelDeg(q, w.d)).toFixed(1)}deg)`, offset: off(i) }));
    w.deg += wheelDeg(s, w.d);
    moves.push(C.move(w.el, kf, T));
  }
  // the time fraction at which the anchor passes x (the speed varies)
  const frac = (x) => { const u = Math.max(0, Math.min(n - 1, ((x - X0) / (X1 - X0 || 1)) * (n - 1))), i = Math.min(n - 2, Math.floor(u)); return off(i) + (off(i + 1) - off(i)) * (u - i); };
  return { T, frac, done: Promise.all(moves).then((r) => r.every(Boolean)) };
}
// A piece's opacity at a card's ends: by its centre x and half-width hw,
// solid from 0.4 × hw + 14 px in, gone at 0.4 × hw.
const endVis = (c, x, hw) => Math.max(0, Math.min(1, (Math.min(x - c.l, c.r - x) - hw * 0.4) / 14));
// Where a leg starts and ends for the anchor, going d: the lead pair just
// coming into sight at the near end; at the far end everything gone (the
// wagon goes with its wheel pair, the hand with his wagon: 50 px in).
const legEnds = (c, d) => (d > 0 ? [c.l + 10 - RIG.lead, c.r - 46] : [c.r - 10 + RIG.lead, c.l + 46]);
// How long a leg takes, s: at speed, the hill's leg slower on its near ramp
// (climb) and while the hand brakes (BRAKE.pace).
function legSecs(L, P, hill) {
  const len = L.c.r - L.c.l + RIG.lead - 56;
  return (len + (hill ? BRAKE.up * (1 / P.climb - 1) + (BRAKE.on1 - BRAKE.off0) * (1 / BRAKE.pace - 1) : 0)) / P.speed;
}
// The ride's route: over one or two other cards first, then the hill's
// card hc (its last leg), which it crosses going want (1, -1; 0: either way):
// towards the end with more room past the hill, so that the rig is still on
// the card as it comes down. Routes that start on another wide card and
// reach the hill on their second or third leg are tried first, from side,
// then from the other side (the hill may stand at that end of the
// dashboard); without one, the hill's card alone. → legs or null.
const RIDE_W = 160;
function rideRoute(run, hc, side, P, want) {
  const cards = DECOR.forPass(run.owner), wide = (c) => c.r - c.l >= RIDE_W;
  const keep = (legs) => legs.filter((L) => L.c && (wide(L.c) || L.c.el === hc.el));
  const cut = (legs) => { const k = legOnCard(legs, hc.el); return k > 0 && (!want || legDir(legs[k]) === want) ? keep(legs.slice(0, k + 1)) : null; };
  const score = (legs) => { const l = cut(legs || []); return l && l.length > 1 ? 10 - Math.abs(l.length - 2) : 0; };
  let legs = null;
  for (const sd of [side, -side]) {
    const best = routeVia(run, { cards, side: sd, room: 60, max: 3, start: (c) => c.el !== hc.el && wide(c), score, tries: 12, startTries: 12, enough: 10 });
    legs = best && cut(best);
    if (legs && legs.length > 1) break;
  }
  if (!legs || legs.length < 2) {
    legs = null;
    for (const sd of [side, -side]) {
      const r = routeToCard(run, hc.el, sd, { room: 60 }), l = r && r.k >= 0 ? keep(r.legs.slice(0, r.k + 1)) : null;
      if (l && l.length && l[l.length - 1].c.el === hc.el && (!want || legDir(l[l.length - 1]) === want)) { legs = l; break; }
    }
  }
  if (!legs || !legs.length) legs = [cardLeg(hc, want || side, 6)];
  // the time: the hill's card always, the cards before it while the ride stays under 30 s
  while (legs.length > 1 && legs.reduce((t, L) => t + legSecs(L, P, L.c.el === hc.el) + 0.4, 0) > 30) legs.shift();
  return legs;
}
// The chapel drawn over the rig on the stage, on the hill's own picture
// (box b), so that the rig passes behind it; it fades in (the hill may
// still be fading in) while the rig is still far off. → the element.
function chapelOver(X, b) {
  const sp = X.S.chapel, el = frameEl(sp, X.W.hill.data.f ? 1 : 0, 0, 0, { attrs: "data-lf-chapel" });
  const transform = `translate(${Math.round(b.x + HILL.chapel[0] * 2)}px,${Math.round(b.y)}px)`;
  el.style.transform = transform;
  X.run.stage.appendChild(el);
  X.run.fx(el, [{ transform, opacity: 0 }, { transform, opacity: 1 }], { duration: 600, fill: "both" });
  return el;
}
async function ridePass(X) {
  const { run, S, P, W } = X;
  const hb = boxSpan(W.hill), cards = DECOR.forPass(run.owner), hc = hb && cards.find((c) => c.el === hb.card.el);
  // the hill's card is crossed towards its end with more room past the hill
  const mL = hb ? hb.x + 2 - hc.l : 0, mR = hb ? hc.r - (hb.x + 2 + HILL.w * 2) : 0, want = Math.abs(mR - mL) < 12 ? 0 : mR > mL ? 1 : -1;
  const legs = hc ? rideRoute(run, hc, X.side, P, want) : null;
  const kind = P.wagon, blanket = P.blanket ? 1 : 0, coats = [COAT_IDS[Math.floor(Math.random() * 2)], COAT_IDS[Math.floor(Math.random() * 2)]];
  const cover = { el: null };
  const uncover = () => { if (cover.el) cover.el.remove(); cover.el = null; };
  return castPass(run, { side: X.side, legs, halt: uncover }, async (C) => {
    const look = X.look, snow = look.acc === "snow";
    const wagon = C.actor(S[kind], "wagon", {
      dress: (el) => {
        if (snow) run.wear(el, S[`${kind}Snow`], null, null, "snow");
        if (P.lamp) el.fl.insertAdjacentHTML("afterbegin", lampGlow());
      },
    });
    wagon.still = 0;
    const wheels = Object.entries(WHEEL_AT).map(([k, at]) => {
      const sp = k === "rear" ? S.wheelRear : S.wheelFront, el = wearFrame(wagon.el, sp, at.x * 2, at.y * 2, `wheel-${k}`);
      el.style.transformOrigin = "50% 50%";
      return { el, d: at.d * 2, deg: 0 };
    });
    const pair = (coat) => C.actor(S[`pair_${coat}${blanket}`], HORSES.name, {
      n: 4, cycle: 560,
      dress: (el) => {
        if (snow) run.wear(el, S.pairSnow, null, null, "snow");
        if (P.breath) follow(run, el, breather(run, [24, 14], { every: 1900 }), 200);
      },
    });
    const wheel = pair(coats[0]), lead = pair(coats[1]);
    const hand = C.actor(S.man, "hand", { dress: (el) => dressPerson(X, el, "man", { noUmbrella: true }) });
    const all = [wagon, wheel, lead, hand];
    all.forEach((a) => { a.el.style.opacity = "0"; });
    // the bells ring from the lead pair as they go (in fog before they come)
    // (the lead pair's collar: art columns 19–21, rows 7–9 with the outline)
    const ring = async () => {
      if (P.early) { const x = legs ? (legDir(legs[0]) > 0 ? legs[0].c.l + 30 : legs[0].c.r - 30) : X.side > 0 ? 40 : innerWidth - 40; markAt(run, S.bell, x, (legs ? legs[0].y : innerHeight) - 24, { up: 20, ms: 1500, fixed: !legs }); if (!(await C.wait(P.early))) return; }
      let next = 0;
      while (!C.done && !C.halted) {
        if (performance.now() >= next && +getComputedStyle(lead.el).opacity > 0.6) { markFrom(run, S.bell, lead.el, [10, 19], { up: 18, ms: 1400 }); next = performance.now() + 2600; }
        if (!(await C.wait(200))) return;
      }
    };
    const bells = ring();
    if (P.early) await $(C.wait(P.early));
    // The rig going d on ground(x) (feet), its pieces faded by vis(x, hw) at
    // the card's ends: the wagon also with its wheel pair (RIG.lag), the
    // hand on the footboard with the wagon, its height the wagon's; down(x)
    // (0 on the board, 1 at the rear wheel, between: getting down or up)
    // where he brakes.
    const pieces = (d, ground, vis, down) => {
      const wO = (x) => Math.min(vis(x, wagon.w / 2), vis(x + d * (RIG.wheel - RIG.lag), wheel.w / 2));
      const team = (a, o) => ({ a, at: (x) => { const cx = x + d * o; return { x: cx, y: ground(cx), o: vis(cx, a.w / 2) }; } });
      return [
        { a: wagon, at: (x) => ({ x, y: ground(x), o: wO(x) }) },
        team(wheel, RIG.wheel), team(lead, RIG.lead),
        { a: hand, at: (x) => {
          const k = down ? down(x) : 0, cx = x + d * (RIG.hand + (RIG.handDown - RIG.hand) * k), yb = ground(x) - RIG.board;
          return { x: cx, y: yb + (ground(cx) - yb) * k - RIG.hop * Math.sin(Math.PI * k), o: k > 0 ? Math.min(vis(cx, hand.w / 2), wO(x)) : wO(x) };
        } },
      ];
    };
    const go = (X0, X1, d, G, list) => {
      all.forEach((a) => C.pose(a, a === wagon ? 0 : a === hand ? FR.stand : -1, d));
      return rollRig(C, list, wheels, X0, X1, G);
    };
    if (!legs) {
      // no cards: along the bottom of the screen
      const d = X.side, y = innerHeight - 2, X0 = d > 0 ? -RIG.lead - 30 : innerWidth + RIG.lead + 30, X1 = d > 0 ? innerWidth + 90 : -90;
      const G = { ground: () => y, speed: () => P.speed };
      await $(go(X0, X1, d, G, pieces(d, G.ground, () => 1, null)).done);
    } else {
      for (const L of legs) {
        const c = L.c, d = legDir(L), isHill = c.el === hc.el, b = (isHill && boxSpan(W.hill)) || hb;
        const hx = b.x + 2, u = (x) => (d > 0 ? x - hx : hx + HILL.w * 2 - x); // px from the hill's near foot
        const ground = (x) => c.top - (isHill ? Math.round(hillHeight((x - hx) / 2) * 2) : 0);
        const vis = (x, hw) => endVis(c, x, hw);
        // the hand gets down past the chapel, walks at the rear wheel down
        // the far ramp, braking, and gets up again past its foot
        const down = isHill ? (x) => { const k = u(x); return k < BRAKE.off0 || k > BRAKE.on1 ? 0 : k < BRAKE.off1 ? (k - BRAKE.off0) / (BRAKE.off1 - BRAKE.off0) : k > BRAKE.on0 ? (BRAKE.on1 - k) / (BRAKE.on1 - BRAKE.on0) : 1; } : null;
        const speed = (x) => { const k = isHill ? u(x) : -1; return P.speed * (k >= 0 && k <= BRAKE.up ? P.climb : k >= BRAKE.off0 && k <= BRAKE.on1 ? BRAKE.pace : 1); };
        const [X0, X1] = legEnds(c, d), G = { ground, speed };
        if (isHill) cover.el = chapelOver(X, b);
        const m = go(X0, X1, d, G, pieces(d, ground, vis, down));
        if (isHill) {
          // his frames: the jump as he gets down and up, the laden walk (hands
          // on the wagon) between, at the times the anchor gets there
          const at = (k) => (d > 0 ? hx + k : hx + HILL.w * 2 - k), poses = [[BRAKE.off0, () => C.pose(hand, FR.jump, d)], [BRAKE.off1, () => C.cycle(hand, FR.carry, 2, 280, d)], [BRAKE.on0, () => C.pose(hand, FR.jump, d)], [BRAKE.on1, () => C.pose(hand, FR.stand, d)]];
          for (const [k, f] of poses) if ((at(k) - X0) * d > 0 && (X1 - at(k)) * d > 0) C.wait(m.T * m.frac(at(k))).then((ok) => ok && f());
        }
        const ok = await m.done;
        if (isHill) uncover();
        if (!ok) return;
        [wheel, lead].forEach((a) => C.pose(a, 4, d));
        if (L !== legs[legs.length - 1] && !(await C.wait(400))) return;
      }
    }
    C.done = true;
    await bells;
  });
}

// ---- the whips
async function whipScene(X) {
  const { run, S, W } = X, cards = DECOR.forPass(run.owner).filter((c) => c.room >= 64 && c.r - c.l >= 80);
  // a card away from the horse and the hill, else the hill's, else the horse's
  const on = (k) => { const b = boxSpan(W[k]); return b && b.card.el; }, hillEl = on("hill"), horseEl = on("horse");
  const other = cards.filter((c) => c.el !== hillEl && c.el !== horseEl).sort((p, q) => q.r - q.l - (p.r - p.l));
  const c = other[0] || cards.find((k) => k.el === hillEl) || cards.find((k) => k.el === horseEl) || null;
  if (!c) return castPass(run, { side: X.side, legs: null }, async (C) => {
    // without cards: along the bottom of the screen, faded in and out
    const n = crackers(innerWidth, innerWidth), M = [];
    for (let i = 0; i < n; i++) M.push(C.actor(S.cracker, "whip", { dress: (el) => dressPerson(X, el, "cracker", { noUmbrella: true }) }));
    const y = innerHeight - 2, x0 = innerWidth / 2 - ((n - 1) * 70) / 2, fade = (a, o0, o1) => C.move(a.el, [{ ...C.at(a, a.x, y), opacity: o0 }, { ...C.at(a, a.x, y), opacity: o1 }], 700);
    M.forEach((a, i) => { C.place(a, x0 + i * 70, y, X.side); C.pose(a, FR.stand); a.el.style.opacity = "0"; });
    if (!(await Promise.all(M.map((a, i) => C.wait(i * 300).then((go) => go && fade(a, 0, 1))))).every(Boolean)) return;
    await crackRounds(X, C, M);
    await Promise.all(M.map((a) => fade(a, 1, 0)));
  });
  const st = freeStretches(c.l + 6, c.r - 6, wallsOn(X, c.el, ""))[0] || [c.l + 6, c.r - 6];
  const side = st[0] - c.l <= c.r - st[1] ? 1 : -1, spots = whipSpots(st, crackers(st[1] - st[0], innerWidth), side);
  const L = cardLeg(c, 1, 6), xin = side > 0 ? st[0] + S.cracker.w / 4 : st[1] - S.cracker.w / 4;
  return castPass(run, { side, legs: [L], stand: FR.stand }, async (C) => {
    const M = spots.map(() => C.actor(S.cracker, "whip", { dress: (el) => dressPerson(X, el, "cracker", { noUmbrella: true }) }));
    await Promise.all(M.map((a, i) => C.wait(i * 1300).then((go) => go && walkTo(C, a, L, xin, spots[i], side))));
    await crackRounds(X, C, M);
    // out the way they came, the nearest (the last in) first
    await Promise.all(M.slice().reverse().map((a, i) => C.wait(i * 700).then((go) => go && walkOut(C, a, L, side > 0 ? c.l + 6 : c.r - 6))));
  });
}
async function crackRounds(X, C, M) {
  const { run, S, P } = X;
  await $(C.wait(600));
  for (let k = 0; k < P.rounds; k++) {
    await $(C.hold(M.map((a) => [a, 7]), 360));
    await $(C.hold(M.map((a) => [a, 8]), 360));
    M.forEach((a) => C.pose(a, 9));
    // the crack at the lash's tip (art column 31, row 8, one more for the outline)
    for (const a of M) markFrom(run, S.crack, a.el, [31, 22], { up: 14, ms: 900, dx: X.wind >= 2 ? 6 : 2 });
    await $(C.wait(380));
  }
  return await $(C.hold(M.map((a) => [a, FR.stand]), 700));
}

// ---- one sequence
const SCENE_FN = { plait: plaitScene, bells: bellsScene, ride: ridePass, whips: whipScene, feed: feedScene, rest: restScene };
// The horse at its place breathes in the cold, from its muzzle (art column
// 17, row 4, one more for the outline; the head lower at the hay or dozing),
// while the sequence lasts and the decorations are shown.
async function horseBreath(X, until) {
  const { run, W } = X;
  while (!until.done && !run.dead) {
    const b = boxSpan(W.horse);
    if (b && DECOR.state === "shown") {
      const right = horseSpots({ x: b.x, w: b.w }, b.card.l, b.card.r, wallsOn(X, b.card.el, "horse"), 28).right, pose = W.horse.data.pose;
      breath(run, b.x + (right ? 37 : b.w - 37), b.y + 11 + (pose === 1 ? 16 : pose === 2 ? 4 : pose === 3 ? 2 : 0), { dx: right ? 2 : -2 });
    }
    if (!(await run.sleep(1900 + Math.random() * 700))) return;
  }
}
async function play(run, ctx) {
  // the turn of the wagons and the side go on through the date's windows
  const S = sprites(), W = run.lf || (run.lf = {}), D = diaryOf(run, "lfDate", { step: 0 });
  const step = D.step++, side = step % 2 ? -1 : 1, P = plan(ctx, D.st, step);
  const X = { run, S, P, D, W, side, look: LOOKS.of(ctx), wind: windOf(ctx) };
  if (!propLive(W.hill)) W.hill = hillDecor(run, X);
  else propSet(run, W.hill, { f: P.snow ? 1 : 0 }, false);
  if (P.horseAt && !propLive(W.horse)) W.horse = horseDecor(run, X);
  if (propLive(W.horse)) propSet(run, W.horse, { pose: P.pose, plaits: Math.max(P.plaits, W.horse.data.plaits | 0), bells: P.bells, blanket: P.blanket, knot: P.knot, hay: P.hay }, false);
  if (P.parked && !propLive(W.wagon)) W.wagon = parkedDecor(run, X);
  if (propLive(W.wagon)) propSet(run, W.wagon, { lamp: P.lamp }, false);
  if (!(await run.settle(1500))) return;
  const until = { done: false };
  if (P.breath && P.horseAt) horseBreath(X, until);
  await SCENE_FN[P.scene](X);
  until.done = true;
  // the ride comes round again at once: the next team is close behind
  if (P.scene !== "ride") await run.sleep(1200 + Math.random() * 600);
}

defineSeason({
  id: "leonhardifahrt-de",
  name: "Leonhardifahrt",
  aka: ["Leonhardiritt", "Leonhardi"],
  since: "0.3.3",
  cultures: ["germany"],
  region: ["Bavaria"],
  date: DATE.fixed(11, 6), // St Leonard's day, kept on the 6th every year
  // The wagons are dressed for weeks before and the day ends with it: no
  // lead-up and no afterglow.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the horses", select: '[data-sf-actor="horses"]' },
    decor: { name: "the chapel on its hill", id: "lf-hill", min: 1 },
  },
  internals: {
    LF_PAL, ART, sprites, SCENES, HILL, RIG, WHEEL_AT, FR, COAT_IDS, PLAIT_AT,
    BRAKE, plan, sceneOf, wagonOf, wheelDeg, hillHeight, crackers, whipSpots, freeStretches, horseSpots, hFrame, horseRows, pairRows, wagonRows,
  },
});
} // end of the show's own code
}
