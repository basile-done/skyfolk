// sao-martinho-pt: São Martinho, the chestnut roast (11 Nov; eve 10 Nov: the fire laid, the chestnuts scored, the cones decorated; the day: embers, the cask tapped, chestnuts raked out and shared in paper cones, a soot smudge, the far rider with his red cloak when the sky is fair, the Seven Stars at night; 12 Nov: the last embers and the empty cones)
//
// A magusto round one brushwood fire laid on a card. The real sky decides
// Saint Martin's summer: fair by day on the 11th, a far rider on a ridge
// rides on with half his red cloak and a sun glow rises behind the crest.

// ---- art
// THE EMBER FIRE: the shared ember colours (EMBER: E ember orange, low
// flame; F ember core, flame tip; A ash, also iron, a helmet; H pale ash,
// smoke) and LIT (a frame is lit when it holds E or F; the glow shows only
// then) are the embers helper family's, as is the fire on its card.
// The fire's states (frames of FIRE; FLAMES steps 3-5 at 600 ms a frame):
const FIRE_AT = { sticks: 0, half: 1, laid: 2, flames: 3, embers: 6, dying: 7, ash: 8, covered: 9 };
const FIRE_STATES = { ...FIRE_AT, flames: [FIRE_AT.flames, 3] };
const isFlame = (f) => !!emberSteps(FIRE_STATES, f);
const litF = (f) => f >= 3 && f <= 7; // = the frames with LIT pixels (unit-tested)
const SM_PAL = {
  ...PAL, ...EMBER,
  c: "#5a3520", C: "#3a2216", // chestnut shell, its dark side (and the soot)
  f: "#f0e4c8", // chestnut flesh, cone paper, sack cloth
  T: "#b8623a", t: "#8a4526", // clay jug
  W: "#7b2d43", // the thread of wine at the tap (cask frame 2 only)
  R: "#7d8fa3", Q: "#a9b8c6", q: "#5f7186", // the far ridge, its top line, far trees
  h: "#8a6a4c", j: "#5c4430", // the bay horse, its mane and shade
  z: "#5b6a8a", // the shade under each star
};
// Grown-ups: P jacket or apron, p its shade, J cap, M sleeves. Children: N
// hair, P jumper, J scarf. No red on anyone: the cloak is the only red.
const ROASTER_PAL = { ...SM_PAL, P: PAL.b, p: PAL.a, J: EMBER.A, M: PAL.b };
const VINTNER_PAL = { ...SM_PAL, P: PAL.u, p: "#2f4a78", J: PAL.l, M: SM_PAL.f };
const KIDA_PAL = { ...SM_PAL, N: PAL.a, P: PAL.e, J: PAL.y };
const KIDB_PAL = { ...SM_PAL, N: PAL.k, P: PAL.u, J: SM_PAL.f };

function line(g, x0, y0, x1, y1, ch) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
  for (let i = 0; i <= n; i++) px(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch);
}
// A grown-up, 14 × 22, facing right. o: legs, low (crouched), lean, up, arm.
function adult(o = {}) {
  const g = grid(14, 22), dy = o.low || 0, x = o.lean || 0, [P, H] = pen(g);
  H(6 + x, 9 + x, 1 + dy, "J"); H(4 + x, 11 + x, 2 + dy, "J");
  for (let y = 3; y <= 6; y++) H(5 + x, 10 + x, y + dy, "s");
  const ey = (o.up ? 3 : 4) + dy;
  P(7 + x, ey, "k"); P(9 + x, ey, "k");
  const bx = x > 0 ? 1 : 0;
  for (let y = 7; y <= 14; y++) { H(4 + bx, 9 + bx, y + dy, "P"); P(4 + bx, y + dy, "p"); }
  if (dy) { H(4, 10, 20, "k"); H(3, 5, 21, "a"); H(9, 11, 21, "a"); }
  else if (o.legs === "tuck") { H(5, 10, 15, "k"); H(5, 6, 16, "k"); H(9, 10, 16, "k"); H(5, 7, 17, "a"); H(9, 11, 17, "a"); }
  else {
    const [a, b] = o.legs || [0, 0];
    for (let y = 15; y <= 20; y++) { const t = (y - 15) / 5; H(5 + Math.round(a * t), 6 + Math.round(a * t), y, "k"); H(8 + Math.round(b * t), 9 + Math.round(b * t), y, "k"); }
    H(5 + a, 7 + a, 21, "a"); H(8 + b, 10 + b, 21, "a");
  }
  const s = 10 + bx;
  switch (o.arm) {
    case "out": H(10, 12, 8, "M"); P(13, 8, "s"); H(1, 3, 8, "M"); P(0, 8, "s"); break;
    case "carry": H(s, s + 2, 9 + dy, "M"); P(13, 9 + dy, "s"); break;
    case "shade": P(10, 7, "M"); P(11, 6, "M"); P(11, 5, "M"); P(11, 4, "M"); H(11, 13, 3, "s"); break;
    case "palm": H(10, 11, 9, "M"); P(12, 8, "s"); P(13, 8, "s"); break;
    case "low": for (let y = 8; y <= 14; y++) P(s + (y > 11 ? 1 : 0), y, "M"); P(s + 1, 15, "s"); break;
    case "rake": P(10, 13, "M"); P(11, 14, "s"); line(g, 12, 15, 13, 21, "a"); break; // the stick into the fire
    case "rakeBack": P(10, 13, "M"); P(10, 14, "s"); line(g, 11, 15, 12, 21, "a"); break;
    case "knee": P(10, 13, "M"); P(11, 14, "s"); break; // crouched, the hand low (the knife pinned there)
    default: for (let y = 8; y <= 12; y++) P(s, y + dy, "M"); P(s, 13 + dy, "s");
  }
  return out(g);
}
// Frames: 0-3 walk, 4 jump, 5 slip, then AD (7/8 the rake in and back, 13 crouched without it).
const ADULT = [
  adult({ legs: [-1, 1] }), adult({}), adult({ legs: [1, -1] }), adult({}), adult({ legs: "tuck" }), adult({ legs: [-2, 2], arm: "out" }), adult({}),
  adult({ low: 5, arm: "rake" }), adult({ low: 5, arm: "rakeBack" }), adult({ arm: "carry" }), adult({ up: 1, arm: "shade" }), adult({ arm: "palm" }), adult({ lean: 1, arm: "low" }),
  adult({ low: 5, arm: "knee" }),
];
const AD = { stand: 6, rake: 7, rakeBack: 8, carry: 9, shade: 10, palm: 11, bend: 12, crouch: 13 };

// A child of about eight, 12 × 17, bare-headed, facing right.
function child(o = {}) {
  const g = grid(12, 17), dy = o.low || 0, [P, H] = pen(g);
  H(4, 7, dy, "N"); H(3, 9, 1 + dy, "N"); P(3, 2 + dy, "N"); P(3, 3 + dy, "N");
  for (let y = 2; y <= 4; y++) H(4, 9, y + dy, "s");
  H(4, 8, 5 + dy, "s");
  const ey = (o.up ? 2 : 3) + dy;
  P(6, ey, "k"); P(8, ey, "k");
  if (o.wide) { P(6, ey - 1, "k"); P(8, ey - 1, "k"); }
  H(3, 8, 6 + dy, "J"); P(2, 7 + dy, "J");
  for (let y = 7; y <= 11; y++) H(3, 8, y + dy, "P");
  if (dy) { H(4, 9, 15, "k"); H(3, 5, 16, "b"); H(8, 10, 16, "b"); }
  else if (o.legs === "tuck") { H(4, 8, 12, "k"); H(4, 5, 13, "k"); H(7, 8, 13, "k"); H(4, 6, 14, "b"); H(7, 9, 14, "b"); }
  else {
    const [a, b] = o.legs || [0, 0];
    for (let y = 12; y <= 15; y++) { const t = (y - 12) / 3; H(4 + Math.round(a * t), 5 + Math.round(a * t), y, "k"); H(7 + Math.round(b * t), 8 + Math.round(b * t), y, "k"); }
    H(4 + a, 6 + a, 16, "b"); H(7 + b, 9 + b, 16, "b");
  }
  switch (o.arm) {
    case "out": H(9, 10, 7, "P"); P(11, 7, "s"); H(1, 2, 7, "P"); P(0, 7, "s"); break;
    case "front": H(9, 10, 9, "P"); P(11, 9, "s"); break;
    case "mouth": P(9, 7, "P"); P(10, 6, "P"); P(9, 5, "s"); break;
    case "reach": H(9, 10, 7, "P"); P(11, 6, "s"); break;
    case "cheek": P(9, 7, "P"); P(10, 6, "P"); P(10, 5, "s"); P(10, 4, "s"); break;
    case "point": P(9, 6, "P"); P(10, 5, "P"); P(10, 4, "P"); P(11, 3, "s"); break;
    default: for (let y = 7; y <= 9; y++) P(9, y + dy, "P"); P(9, 10 + dy, "s");
  }
  return out(g);
}
// Frames: 0-3 walk, 4 jump, 5 slip, then KD (10: hand to the cheek).
const KID = [
  child({ legs: [-1, 1] }), child({}), child({ legs: [1, -1] }), child({}), child({ legs: "tuck" }), child({ legs: [-2, 2], arm: "out" }), child({}),
  child({ arm: "front" }), child({ arm: "mouth" }), child({ arm: "reach" }), child({ arm: "cheek", wide: 1 }), child({ low: 3 }), child({ up: 1, arm: "point" }),
];
const KD = { stand: 6, hold: 7, eat: 8, reach: 9, dabbed: 10, kneel: 11, point: 12 };

// The eyes (the lowest "s k s k" row): [y, first eye x], or null.
function eyesOf(f) {
  for (let y = f.length - 1; y >= 0; y--) { const i = f[y].indexOf("sksk"); if (i >= 0 && f[y][i + 4] === "s") return [y, i + 1]; }
  return null;
}
const shadesAt = (skip) => (f, i) => { if (skip.includes(i)) return null; const e = eyesOf(f); return e && [e[0], e[1] - 1, e[1] + 3]; };
// The soot: 2 px of C side by side on the near cheek (right of the far eye,
// one row down), only where that is skin; an overlay on the outlined grid.
const smudgeOf = (frames) => frames.map((f) => {
  const e = eyesOf(f), d = [];
  if (e) for (const x of [e[1] + 2, e[1] + 3]) if (f[e[0] + 1][x] === "s") d.push([x + 1, e[0] + 2, "C"]);
  return dots(blank(f[0].length + 2, f.length + 2), d);
});

// Props.
const BUNDLE = ["ab......ba", "..ab..ba..", "aabbllaabb", "..ba..ab..", "ba......ab"];
const CHESTNUT = [
  [".c..", "cccC", "cccC", ".ll."], [".c..", "cffC", "cccC", ".ll."], [".c..", "cffC", "cffC", ".cC."], ["....", "....", "cCCc", ".cc."],
];
const CONE_FULL = [".c.c..c.", "cCcCccCc", "ffffffff"];
const CONE = [
  [...CONE_FULL, ".fHHHHf.", ".ffffff.", "..fHHf..", "..ffff..", "...ff..."],
  [...CONE_FULL, ".ffuuyf.", ".fuuyyf.", "..uyyf..", "..yfff..", "...ff..."], // two diagonal bands
  ["........", "........", "......H.", "...fffHH", "ffHHffHH", "...fffHH", "......H.", "........"],
  ["........", "........", "......H.", "...fufHH", "fffyffHH", "...ffeHH", "......H.", "........"],
  ["........", "........", "ffffffff", ".ffffff.", ".ffffff.", "..ffff..", "..ffff..", "...ff..."],
];
const B_BASE = ["llllllllll", "lblblblblb", "blblblblbl", ".lblblblb.", "..bbbbbb.."];
const BASKET = [["..cCcCc...", ".cCcCcCcC.", ...B_BASE], ["..........", "..cCc.cC..", ...B_BASE], ["..........", "..........", ...B_BASE]];
const JUG = ["TTTT..", ".TTt..", "TTTTTT", "TfTTtT", "TfTTtT", "TTTTT.", ".TTt..", ".ttt.."];
const HALF_CLOAK = ["rrrr", "rrdr", ".rr."];
// A closed umbrella leaning on the cask just after the rain, 4 × 13.
const BROLLY = ["..kk", "..k.", "..u.", "..u.", ".uu.", ".uu.", ".uu.", ".uu.", ".uu.", "uu..", "uu..", "u...", "k..."];
const KNIFE = ["A.", ".A"];

// The fire, 24 × 14 (frames: FIRE_AT). Nothing above row 5: the flames stay low.
function tent(y0, cloth) {
  const g = grid(24, 14);
  for (let y = y0; y <= 13; y++) {
    const hw = Math.round(1 + ((y - y0) * 10) / (13 - y0));
    for (let x = 12 - hw; x < 12 + hw; x++) {
      if (cloth) px(g, x, y, (x + 2 * y) % 5 ? "f" : "l");
      else if ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0 || x === 12 - hw || x === 11 + hw || y === 13) px(g, x, y, (x + y) % 4 ? "a" : "b");
    }
  }
  return g;
}
const STICKS = (() => { const g = grid(24, 14); line(g, 5, 13, 15, 11, "b"); line(g, 8, 11, 18, 13, "a"); line(g, 10, 12, 13, 12, "b"); return out(g); })();
const LAID = (() => { const g = tent(5); px(g, 6, 5, "l"); px(g, 7, 6, "l"); px(g, 17, 5, "l"); px(g, 16, 6, "l"); return out(g); })();
function flames(lean) {
  const g = LAID.map((r) => [...r]);
  for (const cx of [8, 12, 16]) {
    [1, 1, 2, 2, 3, 3].forEach((w, i) => {
      const y = 5 + i, x0 = cx - Math.floor(w / 2) + Math.round((lean * (5 - i)) / 3);
      for (let k = 0; k < w; k++) g[y][x0 + k] = i < 2 || (k > 0 && k < w - 1) ? "F" : "E";
    });
  }
  return out(g);
}
const NUTS = [[7, 11], [9, 12], [11, 10], [13, 12], [15, 11], [17, 12]];
function bed(glow) {
  const g = grid(24, 14);
  [[9, 9, 14], [10, 6, 17], [11, 4, 19], [12, 3, 20], [13, 2, 21]].forEach(([y, x0, x1]) => {
    for (let x = x0; x <= x1; x++) px(g, x, y, x === x0 || x === x1 || (x * 3 + y * 5) % 7 === 0 ? "A" : glow ? ((x * 7 + y * 3) % 5 ? "E" : "F") : (x + y) % 3 ? "A" : "H");
  });
  if (!glow) for (const [x, y] of [[5, 12], [8, 11], [12, 12], [14, 10], [16, 13]]) px(g, x, y, "E");
  for (const [x, y] of NUTS) px(g, x, y, "c");
  px(g, 0, 12, "a"); px(g, 1, 12, "a"); px(g, 22, 11, "a"); px(g, 23, 11, "a");
  return out(g);
}
const ASH = (() => {
  let g = grid(24, 14);
  hl(g, 4, 19, 12, "A"); hl(g, 3, 20, 13, "A");
  for (let x = 5; x <= 18; x += 3) px(g, x, 12, "H");
  g = out(g);
  for (const [x, y] of [[5, 10], [11, 11], [16, 10]]) g = stamp(g, CHESTNUT[3].slice(2), x, y);
  return g;
})();
const COVERED = (() => { const g = tent(5, true); hl(g, 0, 1, 13, "A"); hl(g, 22, 23, 13, "A"); px(g, 11, 5, "A"); px(g, 12, 5, "A"); return out(g); })();
const FIRE = [STICKS, out(tent(9)), LAID, flames(-1), flames(0), flames(1), bed(true), bed(false), ASH, COVERED];

// The cask on its trestle, 18 × 17: 0 bunged, 1 the bung out, 2 the tap open.
function cask(f) {
  const g = grid(18, 17), d = (x, y, cx) => Math.hypot(x - cx, y - 8);
  for (let y = 0; y < 17; y++) for (let x = 0; x < 18; x++) {
    if (d(x, y, 7) <= 6.5) px(g, x, y, d(x, y, 7) > 5.6 ? "a" : x % 3 === 1 ? "b" : "l");
    else if (d(x, y, 10) <= 6.5) px(g, x, y, x === 12 || x === 15 ? "A" : d(x, y, 10) > 5.6 ? "a" : "l");
  }
  if (f === 1) { px(g, 13, 2, "k"); px(g, 14, 2, "k"); px(g, 16, 1, "b"); px(g, 17, 1, "b"); }
  else { hl(g, 13, 14, 1, "b"); hl(g, 13, 14, 2, "b"); }
  hl(g, 7, 8, 12, "a"); px(g, 8, 13, "a"); // the tap
  hl(g, 1, 5, 14, "a"); px(g, 2, 15, "a"); px(g, 1, 16, "a"); px(g, 4, 15, "a"); px(g, 5, 16, "a");
  hl(g, 11, 16, 14, "a"); px(g, 12, 15, "a"); px(g, 11, 16, "a"); px(g, 15, 15, "a"); px(g, 16, 16, "a");
  if (f === 2) for (const y of [14, 15, 16]) px(g, 8, y, "W");
  return out(g);
}
const CASK = [cask(0), cask(1), cask(2)];

// The far ridge, 60 × 12, one tone, no outline: RIDGE_TOP (its top row per
// column, the crest at 36-40) is also the rider's path.
const RIDGE_TOP = Array.from({ length: 60 }, (_, x) => (x <= 36 ? Math.round(11 - 10 * Math.sin((x / 36) * (Math.PI / 2))) : x <= 40 ? 1 : Math.round(1 + 9 * ((x - 40) / 19) ** 1.3)));
const CREST = 38;
const TREES = [8, 15, 50];
const RIDGE = (() => {
  let g = Array.from({ length: 12 }, (_, y) => RIDGE_TOP.map((t) => (y < t ? "." : y === t ? "Q" : "R")).join(""));
  for (const x of TREES) g = stamp(g, [".qq.", "qqqq", "qqqq"], x, RIDGE_TOP[x + 1] - 2);
  return g;
})();
// The far rider, 12 × 10, facing right: a bay horse, a grey helmet, a red
// cloak (full, held out, halved). No halo: nothing yellow, white or cream.
function rider(o) {
  const g = grid(12, 10), [P] = pen(g), up = o.up ? 1 : 0;
  hl(g, 1, 8, 5, "h"); hl(g, 1, 8, 6, "h"); hl(g, 2, 8, 7, "h"); P(0, 5, "j"); P(0, 6, "j"); P(8, 4, "j");
  P(9, 4 - up, "h"); P(9, 5, "h"); hl(g, 10, 11, 3 - up, "h"); P(10, 4 - up, "h");
  const L = o.legs === "a" ? [[2, 1], [3, 4], [7, 6], [8, 9]] : o.legs === "b" ? [[2, 3], [3, 2], [7, 8], [8, 7]] : [[2, 2], [3, 3], [7, 7], [8, 8]];
  L.forEach(([x, x2], i) => { const c = i % 2 ? "h" : "j"; P(x, 8, c); P(x2, 9, c); });
  hl(g, 4, 5, 0, "A"); hl(g, 4, 5, 1, "s"); hl(g, 4, 5, 2, "s"); hl(g, 4, 5, 3, "u"); hl(g, 4, 5, 4, "u");
  if (o.cloak === "full") for (let y = 3; y <= 6; y++) for (let x = 0; x <= 3; x++) P(x, y, x === 0 || y === 6 ? "d" : "r");
  if (o.cloak === "out") { for (let y = 0; y <= 3; y++) for (let x = 0; x <= 3; x++) P(x, y, x === 0 ? "d" : "r"); P(3, 2, "s"); }
  if (o.cloak === "half") { hl(g, 2, 3, 3, "r"); hl(g, 2, 3, 4, "r"); P(1, 4, "d"); }
  return out(g);
}
const RIDER = [
  rider({ legs: "a", cloak: "full" }), rider({ legs: "b", cloak: "full" }), rider({ up: 1, cloak: "full" }), rider({ up: 1, cloak: "out" }),
  rider({ up: 1, cloak: "half" }), rider({ up: 1, cloak: "half" }), rider({ legs: "a", cloak: "half" }), rider({ legs: "b", cloak: "half" }),
];
// The Seven Stars, 9 × 7: the three brightest 2 × 2, four single, each
// with a shade below and to the right (reads on a white card too).
const PLEIADES = [".gn...nn.", ".nn...nn.", "...z....z", "n...n.nn.", ".z...znn.", "..n.n...z", "...z.z..."];

const art = (frames, o) => ({ frames, pal: SM_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  roaster: art(ADULT, { pal: ROASTER_PAL }), vintner: art(ADULT, { pal: VINTNER_PAL }),
  kidA: art(KID, { pal: KIDA_PAL }), kidB: art(KID, { pal: KIDB_PAL }),
  roasterSnow: over(snowTop(ADULT, { rel: true })), kidSnow: over(snowTop(KID, { rel: true })),
  roasterShades: over(shadesOn(ADULT, shadesAt([7, 8, 11, 12, 13]))), kidShades: over(shadesOn(KID, shadesAt([11]))),
  roasterSmudge: over(smudgeOf(ADULT)), kidSmudge: over(smudgeOf(KID)),
  bundle: art([BUNDLE]), chestnut: art(CHESTNUT), cone: art(CONE), basket: art(BASKET), jug: art([JUG]),
  halfCloak: art([HALF_CLOAK]), brolly: art([BROLLY]), knife: over([KNIFE]), fire: art(FIRE), cask: art(CASK), ridge: over([RIDGE]), rider: art(RIDER), pleiades: over([PLEIADES]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const FAIR = (f) => f === "clear" || f === "partly";
const WILD = (f) => f === "storm" || f === "exceptional";
const WET = (f) => f === "rain" || f === "storm" || f === "snow"; // the pile goes under its cloth
const smallHours = (ctx) => ctx.phase === "night" && ctx.rising === true;
const PH = ["dawn", "morning", "afternoon", "dusk", "night"];
// The cell of the part × phase table: index 0 the small hours, 1-5 PH.
const cell = (ctx) => (smallHours(ctx) ? 0 : PH.indexOf(ctx.phase) + 1 || 3);
const TABLE = {
  lead: ["watch", "gather", "gather", "score", "decorate", "watch"],
  day: ["watch", "light", "tap", "roast", "share", "embers"],
  after: ["lastWarm", "tidy", "tidy", "tidy", "ash", "ash"],
};
const sceneOf = (ctx) => TABLE[TABLE[ctx.part] ? ctx.part : "day"][cell(ctx)];
// The fire's frame for the phase now: laid on the eve, burning on the day,
// dying the day after.
const laidAt = (ctx) => { const i = cell(ctx); return i <= 1 ? 0 : i === 2 ? 1 : WET(ctx.family) ? FIRE_AT.covered : FIRE_AT.laid; };
function fireAt(ctx) {
  const i = cell(ctx), wild = WILD(ctx.family);
  if (i === 0) return WET(ctx.family) ? FIRE_AT.covered : FIRE_AT.laid;
  if (i === 5) return FIRE_AT.dying;
  if (wild) return i === 1 ? (WET(ctx.family) ? FIRE_AT.covered : FIRE_AT.laid) : FIRE_AT.dying; // embers only, no flames in a storm; nobody lit it yet at dawn
  return i === 1 ? FIRE_AT.laid : i === 2 ? FIRE_AT.flames : FIRE_AT.embers;
}
const afterAt = (ctx) => (cell(ctx) <= 2 ? FIRE_AT.dying : FIRE_AT.ash);
const fireOf = (ctx) => (ctx.part === "lead" ? laidAt(ctx) : ctx.part === "after" ? afterAt(ctx) : fireAt(ctx));
const basketOf = (ctx) => (ctx.part === "lead" ? (cell(ctx) <= 2 ? null : 0) : ctx.part === "day" && cell(ctx) <= 2 ? 0 : 2);
// The sky look: a nod (fair), a shrug (cloud, fog), else a palm held out.
const skyLook = (ctx) => (FAIR(ctx.family) ? "nod" : ctx.family === "cloudy" || ctx.family === "fog" ? "shrug" : "palm");
const riderOk = (ctx) => ctx.part === "day" && ["dawn", "morning", "afternoon", "dusk"].includes(ctx.phase) && FAIR(ctx.family);
// The rider: first in the window, then every third sequence (every second
// just after rain: ctx.wet, the puddles' level, with a fair sky).
const riderDue = (ctx, st = {}) => riderOk(ctx) && (st.sinceRider == null || st.sinceRider >= (ctx.wet > 0 ? 2 : 3));
// The closed umbrella by the cask: the day, a fair sky, the cards still wet.
const brollyOf = (ctx) => ctx.part === "day" && FAIR(ctx.family) && ctx.wet > 0;
const starsDue = (ctx, st = {}) => ctx.phase === "night" && FAIR(ctx.family) && (st.sinceStars == null || st.sinceStars >= 3);
const kidsFor = (width) => (width >= 260 ? 2 : 1);
function plan(ctx, seq = 0) {
  seq = Number.isInteger(seq) && seq >= 0 ? seq : 0;
  const f = ctx.family, wild = WILD(f), hot = ctx.band === "hot", scene = sceneOf(ctx), fireF = fireOf(ctx);
  const dark = ctx.phase === "dusk" || ctx.phase === "night";
  const glow = ctx.part === "after" ? (fireF === FIRE_AT.dying ? 40 : 0) : hot ? 70 : Math.round((dark ? 90 : 70) * (f === "rain" ? 0.8 : f === "fog" ? 1.3 : 1));
  return {
    scene, fireF,
    scale: f === "rain" ? 0.8 : wild || hot ? 0.7 : 1, glow,
    back: hot ? 16 : ctx.band === "warm" ? 10 : 0,
    cover: WET(f) && (ctx.part === "lead" || (ctx.part === "day" && smallHours(ctx))),
    lob: !wild, chase: !wild, tap: !wild, wild,
    rider: riderOk(ctx), look: skyLook(ctx),
    vintner: scene === "share" || scene === "tap" || (scene === "score" && seq % 3 === 2),
    count: 2 + (seq % 3), // chestnuts scored or raked: 2 to 4
    warm: ctx.band === "freezing" || ctx.band === "cold",
    windy: windOf(ctx) === 2,
    slip: LOOKS.of(ctx).slip ? (ctx.part === "lead" ? "roaster" : "kid") : null,
  };
}

// ---- where things are (px in a sprite's box, outline included)
const ADULT_UMB = [4, -12], KID_UMB = [3, -17];
const CARRY = [12, 12], JUG_AT = [20, 14], HAND_LOW = [26, 32], KNIFE_AT = [24, 30];
const KID_CONE = [16, 15], KID_HAND = [24, 14], KID_BASKET = [8, 16];
// A point on an actor from a point in its unmirrored box (viewport px).
const nod = (run, m, ms) => run.fx(m.a.el.sq, [0, 2, 0].map((y) => ({ transform: `translateY(${y}px)` })), { duration: ms });
const onCardEl = (el) => (cards) => cards.filter((c) => c.el === el);

// ---- the ember fire on a card (layFire, setFire: the embers family)
// Round the fire (px from its centre, + towards the children's side; pure):
// the children near it with the basket and the jug beyond the outer one, the
// roaster (and the vintner) across with the eve's cones beyond him, so nobody
// stands on a prop; squeezed into a narrow box (W wide).
const placesAt = (W, kids, back = 0) => {
  const fit = (x, w) => Math.max(28, Math.min(x, W / 2 - w)), kid = (i) => 30 + 24 * i + back, basket = fit(kid(kids - 1) + 18, 24);
  return { kid, roaster: 32 + back, vintner: 56 + back, basket, jug: fit(basket + 26, 16), cone: (i) => fit(50 + back + 14 * i, 20) };
};
// The fire's box: as wide as its people and props need, within its card.
const boxW = (cardW) => Math.min(cardW - 12, kidsFor(cardW) > 1 ? 232 : 196);
const FH = 58;
const kidSide = (d) => (d.flip ? -1 : 1);
// The left edge in the box of a thing w wide, o px from the fire's centre on side s.
const inBox = (W, s, o, w) => (s > 0 ? W / 2 + o : W / 2 - o - w);
function layFire(run, S, st, card, P, ctx, at) {
  const W = boxW(card.width);
  st.fireEl = card.el;
  st.fire = emberFire(run, card, {
    id: "magusto", sprite: S.fire, frames: FIRE_STATES, lit: FIRE, state: P.fireF, scale: P.scale, glow: P.glow,
    at, w: W, h: FH, inset: 6, sink: 3, grow: (b) => fadeIn(b, 800), leave: fadeOut, lean: (c) => EMBER_LEAN[windOf(c)],
    data: { basket: basketOf(ctx), jug: ctx.part === "day" && cell(ctx) >= 3, cones: 0, flip: at < 0.5, W, kids: kidsFor(card.width), back: P.back },
    more: (box) => {
      const d = box.data, p = placesAt(d.W, d.kids, d.back), s = kidSide(d), pic = (sp, f, side, o) => frameHtml(sp, f, inBox(d.W, side, o, sp.w), FH - sp.h);
      let h = "";
      for (let i = 0; i < d.cones; i++) h += pic(S.cone, 1, -s, p.cone(i));
      if (d.basket != null) h += pic(S.basket, d.basket, s, p.basket);
      if (d.jug) h += pic(S.jug, 0, s, p.jug);
      return h;
    },
  });
}
// The fire to frame f: a cross-fade (the glow with it), never a cut.
const setFire = (run, st, f, ms) => emberSet(run, st.fire, f, ms);
// Points on the fire's box (viewport px): the embers, the basket.
const embersPt = (b) => ({ x: b.x + b.data.W / 2, y: b.y + FH - 8 });
const basketPt = (b, S) => { const d = b.data; return { x: b.x + inBox(d.W, kidSide(d), placesAt(d.W, d.kids, d.back).basket, S.basket.w) + S.basket.w / 2, y: b.y + FH - 16 }; };

// The cask on a card (data.f its frame; the jug beside the tap while it fills).
function layCask(run, S, st, card, at, brolly) {
  const sp = S.cask;
  st.caskEl = card.el;
  st.cask = run.decorate({
    id: "cask", zone: "centre-top", at, w: sp.w + 14, h: sp.h, inset: 6, sink: 2, data: { f: 0, jug: false, brolly },
    pick: onCardEl(card.el), grow: (b) => fadeIn(b, 800), leave: fadeOut,
    draw: (box) => {
      const d = box.data;
      box.el.innerHTML = frameHtml(sp, d.f, 0, 0) + (d.jug ? frameHtml(S.jug, 0, sp.w / 2 + 4, sp.h - S.jug.h) : "")
        + (d.brolly ? frameHtml(S.brolly, 0, sp.w + 1, sp.h - S.brolly.h, { attrs: 'data-brolly=""' }) : "");
    },
  });
}
// The day after: empty cones lying on the fire card and up to two more.
function layCones(run, S, st) {
  const cards = DECOR.forDecor(run.owner), fire = cards.find((c) => c.el === st.fireEl);
  const list = [];
  if (fire) list.push({ el: fire.el, frac: st.fire.data.flip ? 0.05 : 0.95, frame: 2 + (Math.random() < 0.5 ? 1 : 0) });
  for (const c of byTop(cards, (q) => q.el !== st.fireEl && q.el !== st.caskEl && q.width >= 100).slice(0, 2)) list.push({ el: c.el, frac: 0.2 + Math.random() * 0.6, frame: 2 + (Math.random() < 0.5 ? 1 : 0) });
  if (list.length) st.cones = cardSpots(run, "cones", list, { h: S.cone.h, sprite: () => S.cone });
}

// The fire and the cask once per window; then the fire's frame for the
// phase now (never back) and its size.
const rank = (f) => (f === FIRE_AT.covered ? FIRE_AT.laid : isFlame(f) ? FIRE_AT.flames : f);
function setup(run, S, ctx, P, st, side) {
  if (!st.fire || st.fire.dead) {
    const all = DECOR.forDecor(run.owner), o = { room: 70, own: ownCard(run) };
    const card = pickCard(all, 200, o) || (all.standIn ? pickCard(all, 120, o) : null); // nobody stands at a fire on a stand-in: a narrow card will do
    if (!card) return;
    layFire(run, S, st, card, P, ctx, side < 0 ? 0.4 : 0.6);
    const brolly = brollyOf(ctx);
    if (card.width >= boxW(card.width) + 72) layCask(run, S, st, card, side < 0 ? 0.88 : 0.12, brolly);
    else {
      // a card a person can walk on, the nearest row (the vintner taps it on the way to the fire), never one stacked with the fire's card
      const pass = DECOR.forPass(run.owner), far = (c) => Math.abs(c.top - card.top) + Math.abs(c.left - card.left) / 4;
      const under = (c) => c.left < card.left + card.width && card.left < c.left + c.width && Math.abs(c.top - card.top) < 64;
      const c2 = (pass.length ? pass : all).filter((c) => c.el !== card.el && c.el !== ownCard(run) && c.width >= 110 && !under(c)).sort((a, b) => far(a) - far(b))[0];
      if (c2) layCask(run, S, st, c2, 0.5, brolly);
    }
  } else {
    const d = st.fire, cur = d.data.f;
    if (d.data.scale !== P.scale || d.data.glow !== P.glow || d.data.back !== P.back) { Object.assign(d.data, { scale: P.scale, glow: P.glow, back: P.back }); if (!d.leaving) DECOR.redraw(d); }
    // on, never back; the cloth may go on here, it comes off in a scene
    if (rank(P.fireF) > rank(cur) || (rank(P.fireF) === rank(cur) && P.fireF === FIRE_AT.covered && cur !== P.fireF)) setFire(run, st, P.fireF);
  }
  if (ctx.part === "after" && !st.conesLaid && st.fire) { st.conesLaid = true; layCones(run, S, st); } // once a window: a cone picked up stays picked up
}

// ---- the far rider (riderBeat) on a ridge on another card
const SUN = "radial-gradient(circle,rgba(255,230,160,.85),rgba(255,230,160,0) 70%)";
const RW = 120, RH = 48, RY = RH - 24;
// A far mover on a drawn skyline (Promote): translate keyframes for a sprite
// whose feet follow top[x] (art px at scale 2) from x0 to x1 in n steps.
const alongProfile = (top, x0, x1, n, sp, base) => Array.from({ length: n + 1 }, (_, i) => {
  const x = Math.round(x0 + ((x1 - x0) * i) / n);
  return { transform: `translate(${x * 2 - sp.w / 2}px,${base + top[x] * 2 - sp.h + 2}px)` };
});
function ridgeCard(run, st) {
  return byTop(DECOR.forDecor(run.owner), (c) => c.el !== st.fireEl && c.el !== st.caskEl && c.el !== ownCard(run) && c.width >= 150 && (c.room == null || c.room >= 64))[0] || null;
}
async function riderBeat(X) {
  const { run, S, st, C, M } = X, card = ridgeCard(run, st), fb = firstBox(st.fire);
  if (!card || !fb) return lookBeat(X);
  const rs = S.rider, flip = card.left + card.width / 2 < fb.x + fb.w / 2; // he rides away from the fire
  st.ridge = run.decorate({
    id: "ridge", zone: "centre-top", at: 0.5, w: RW, h: RH, inset: 6, sink: 0, data: { flip, sun: false },
    pick: onCardEl(card.el), leave: fadeOut, grow: (b) => fadeIn(b, 1500),
    draw: (box) => {
      const d = box.data;
      box.el.innerHTML = `<div style="position:absolute;inset:0${d.flip ? ";transform:scaleX(-1)" : ""}"><div class="sm-sun" style="position:absolute;inset:0;opacity:${d.sun ? 1 : 0}">${glowHtml(70, CREST * 2, 30, SUN)}</div>`
        + frameHtml(S.halfCloak, 0, 0, 0, { cls: "sm-hc", style: "opacity:0" }) + frameHtml(rs, 0, 0, 0, { attrs: 'data-far="rider"', style: "opacity:0" })
        + `${imgHtml(S.ridge, 0, RY)}</div>`;
    },
  });
  const box = firstBox(st.ridge);
  if (!box) { DECOR.retire(st.ridge); st.ridge = null; return lookBeat(X); }
  st.sinceRider = 0; // he rides now: the next in three sequences
  const el = box.el.querySelector("[data-far]"), img = el.querySelector("img"), rx = box.x + RW / 2;
  M.forEach((m) => C.pose(m.a, m.a.kid ? KD.point : AD.shade, Math.sign(rx - m.a.x) || 1));
  await $(C.wait(1500));
  let walk = run.loop(img, rs.w, 600, 2, 0);
  const up = alongProfile(RIDGE_TOP, 7, CREST, 12, rs, RY);
  up.forEach((k, i) => { k.opacity = i ? 1 : 0; });
  await $(C.move(el, up, 3200));
  walk.cancel();
  for (const [f, ms] of [[2, 700], [3, 600]]) { setFrame(el, rs, f); await $(C.wait(ms)); }
  setFrame(el, rs, 4);
  const hc = box.el.querySelector(".sm-hc"), at = up[up.length - 1].transform.match(/-?\d+/g).map(Number);
  const hcAt = (dy) => ({ transform: `translate(${at[0] + 2}px,${at[1] + 4 + dy}px)`, opacity: 1 });
  run.fx(hc, [hcAt(0), hcAt(20)], { duration: 900, easing: "ease-in", fill: "forwards" }); // gone behind the crest
  await $(C.wait(900));
  setFrame(el, rs, 5);
  await $(C.wait(500));
  walk = run.loop(img, rs.w, 600, 2, 6);
  const on = alongProfile(RIDGE_TOP, CREST, 53, 8, rs, RY);
  on.forEach((k, i) => { k.opacity = i < on.length - 1 ? 1 : 0; });
  const sun = box.el.querySelector(".sm-sun");
  run.fx(sun, [{ opacity: 0 }, { opacity: 1 }], { duration: 3000, delay: 1200, fill: "forwards" });
  st.ridge.data.sun = true;
  await $(C.move(el, on, 2600));
  walk.cancel();
  M.forEach((m) => nod(run, m, 500));
  await $(C.wait(1200));
  M.forEach((m) => C.pose(m.a, m.st, m.face));
  return C.wait(400);
}

// ---- the cast at the fire
// data-sf-actor names, written out for the self-test's conformance check
const NAMES = { roaster: { name: "roaster" }, vintner: { name: "vintner" }, kid: { name: "kid" } };
function member(X, spec) {
  const { C, S, run, look } = X, kid = spec.kind === "kid", k = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(kid ? S[spec.pal || "kidA"] : S[spec.kind], NAMES[spec.kind].name, { speed: 62 * k, cycle: 480 / k, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: kid ? KID_UMB : ADULT_UMB, strips: { snow: kid ? S.kidSnow : S.roasterSnow, shades: kid ? S.kidShades : S.roasterShades }, glow: 90, mouth: kid ? [6, 10] : [8, 12] });
    // the smudge: worn from the start, or ("later") pinned hidden and shown when the dab lands
    if (spec.smudge) { const img = run.wear(el, kid ? S.kidSmudge : S.roasterSmudge, null, null, spec.smudge === "later" ? "" : "smudge"); if (spec.smudge === "later") { img.style.visibility = "hidden"; el.smudge = img; } }
  } });
  a.kid = kid;
  a.kind = spec.kind;
  const m = { ...spec, a, X, got: 0, st: spec.st != null ? spec.st : kid && X.P.warm ? KD.hold : 6 };
  if (spec.carry) m.prop = wearFrame(a.el, S[spec.carry[0]], spec.carry[2][0], spec.carry[2][1], spec.carry[0], spec.carry[1]);
  return m;
}
// On along the route to x on leg k (m.pick on each leg; the one slip on ice).
const walkOn = (X, m, k, x) => walkRoute(X.C, X.legs, m, k, x, { leg: m.pick, slip: () => X.P.slip === m.kind && !X.slipped && (X.slipped = true) });
// The fire's route: through the fire card (and the cask's), cut at the fire.
// When the vintner goes by the cask on another card, the cask must come
// first: from the cask towards the fire, else a hop from one to the other.
function fireRoute(run, st, side, viaCask) {
  if (!st.fireEl) return null;
  const pass = DECOR.forPass(run.owner), cardOf = (el) => pass.find((q) => q.el === el), fc = cardOf(st.fireEl);
  const cc = viaCask && st.caskEl !== st.fireEl ? cardOf(st.caskEl) : null;
  if (cc && fc) side = Math.sign(fc.left - cc.left) || side;
  const want = new Set([st.fireEl, ...(cc ? [cc.el] : [])]);
  const upTo = (legs) => { const k = legOnCard(legs, st.fireEl); return k < 0 ? 0 : legs.slice(0, k + 1).filter((g) => want.has(g.c.el)).length; };
  let legs = routeVia(run, { side, want, max: 3, room: 48, score: upTo, start: cc ? cc.el : null, tries: cc ? 12 : 8 }), k = legOnCard(legs, st.fireEl);
  if (k < 0) { legs = routeVia(run, { side, max: 3, room: 48, start: st.fireEl }); k = legOnCard(legs, st.fireEl); }
  if (k < 0) { if (!fc) return null; legs = [cardLeg(fc, side)]; k = 0; }
  if (cc && legOnCard(legs.slice(0, k + 1), cc.el) < 0) { legs = [cardLeg(cc, side), cardLeg(fc, side)]; k = 1; }
  return { legs: legs.slice(0, k + 1), k, side };
}
// A scene at the fire: the cast walks to its places (roaster near, children
// across, vintner behind), act(X, M) plays, they leave. No cards: a stroll.
async function atFire(X0, specs, act) {
  const { run, ctx, P, st } = X0, r = fireRoute(run, st, X0.side, specs.some((s) => s.toCask)), look = LOOKS.of(ctx), k0 = look.hurry ? LOOKS.HURRY : 1, air = new Set();
  if (!r || !firstBox(st.fire)) return stroll(X0, look);
  const side = r.side;
  return castPass(run, { side, legs: r.legs, stand: 6, speed: 62 * k0, cycle: 480 / k0, halt: () => { air.forEach((e) => e.remove()); air.clear(); } }, async (C, legs) => {
    const X = { ...X0, C, legs, k: r.k, air, look, side };
    const L = legs[r.k], d = legDir(L), fd = st.fire.data, fx = firstBox(st.fire).x + fd.W / 2, ks = kidSide(fd), at = placesAt(fd.W, fd.kids, P.back);
    stretchLeg(L, fx - d * (at.vintner + 16), fx + d * (at.vintner + 16));
    let kids = 0;
    const M = X.M = specs.map((s) => {
      const m = member(X, s), kid = s.kind === "kid";
      m.x = onLeg(L, fx + (kid ? ks * at.kid(kids++) : -ks * at[s.kind === "vintner" ? "vintner" : "roaster"]));
      m.face = kid ? -ks : ks;
      m.out = kid ? ks : -ks;
      return m;
    });
    const go = (m, i) => C.wait(m.lag != null ? m.lag : i * 1200).then(async (ok) => {
      if (!ok || !(await C.drop(m.a, legs[0], legs[0].x0, legDir(legs[0])))) return false;
      m.g = 0;
      if (m.toCask) await $(m.toCask(m));
      await $(walkOn(X, m, r.k, m.x));
      if (m.setJug) { m.prop.remove(); m.setJug = false; setDecor(st.fire, "jug", true); } // the first jug set down by the fire
      C.pose(m.a, m.st, m.face);
      return true;
    });
    try {
      if (!(await Promise.all(M.map(go))).every(Boolean) || (await act(X, M)) === false) return;
      await Promise.all(M.map((m, i) => (m.gone ? true : C.wait(i * 250).then((ok) => ok && C.exit(m.a, m.out)))));
    } catch (e) { if (e !== STOP) throw e; }
  });
}
// No cards: a stroll along the bottom with what the part carries.
function stroll(X0, look) {
  const { run, ctx, side } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C, look };
    const specs = ctx.part === "lead" ? [{ kind: "roaster", carry: ["bundle", 0, CARRY] }, { kind: "kid", carry: ["basket", 0, KID_BASKET] }]
      : ctx.part === "day" ? [{ kind: "kid", pal: "kidB", carry: ["cone", 1, KID_CONE] }, { kind: "roaster" }] : [{ kind: "kid", carry: ["cone", 3, KID_CONE] }];
    const M = specs.map((s) => member(X, s));
    await Promise.all(M.map((m, i) => C.wait(i * 900).then((ok) => ok && C.stroll(m.a, side, 9000))));
  });
}

// ---- small acts
const grownUps = (M) => M.filter((m) => !m.a.kid);
const kidsOf = (M) => M.filter((m) => m.a.kid);
// The sky look of the grown-ups (it reads the real sky).
async function lookBeat(X, list = grownUps(X.M)) {
  const { C, P, run } = X;
  if (P.look === "palm") return C.hold(list.map((m) => [m.a, AD.palm]), 1200).then((ok) => ok && C.hold(list.map((m) => [m.a, m.st]), 300));
  await $(C.hold(list.map((m) => [m.a, AD.shade]), 800));
  if (P.look === "nod") list.forEach((m) => nod(run, m, 400));
  return C.hold(list.map((m) => [m.a, P.look === "nod" ? AD.shade : m.st]), 400).then((ok) => ok && C.hold(list.map((m) => [m.a, m.st]), 300));
}
const skyOrRider = (X) => (X.P.rider ? riderBeat(X) : lookBeat(X));
// A chestnut from the embers to a child's cone (the child holds it out).
async function toCone(X, kid, lift = 14) {
  const fb = firstBox(X.st.fire);
  X.C.pose(kid.a, KD.hold, kid.face);
  return !fb || X.C.toss(X.S.chestnut, 2, embersPt(fb), onActor(kid.a, [KID_HAND[0], KID_HAND[1] - 2]), lift, 500);
}
const giveCone = (X, m, f) => { if (!m.cone) m.cone = wearFrame(m.a.el, X.S.cone, m.a.kid ? KID_CONE[0] : JUG_AT[0], m.a.kid ? KID_CONE[1] : JUG_AT[1], "cone", f); };
async function eat(X, kids) {
  for (const m of kids) { await $(X.C.hold([[m.a, KD.eat]], 700)); X.C.pose(m.a, KD.hold); }
  return true;
}
// Storm and exceptional weather: one rake (or a pat), the palm, leave.
async function wildAct(X, M) {
  const { C, st } = X, g = grownUps(M);
  kidsOf(M).forEach((m) => C.pose(m.a, KD.hold, m.face));
  const lit = st.fire && litF(st.fire.data.f);
  await $(C.hold(g.map((m) => [m.a, lit ? [AD.rake, AD.rakeBack] : AD.bend]), 840));
  return lookBeat(X);
}

// ---- the scenes: [the cast at the fire, what they do there]
const twoKids = (X) => !!X.st.fire && X.st.fire.data.kids > 1;
const R = { kind: "roaster" }, K = { kind: "kid" }, KB = { kind: "kid", pal: "kidB" };
const carry = (s, what, f, at) => ({ ...s, carry: [what, f, at] });
const coned = (s, f = 1) => carry(s, "cone", f, KID_CONE);
const rake = (C, r, ms) => $(C.hold([[r.a, [AD.rake, AD.rakeBack]]], ms));
const starsLook = (X, kid, ms) => X.C.hold([[kid.a, X.P.starsNow ? KD.point : kid.st]], X.P.starsNow ? 2500 : ms);
const SCENES = {
  // The eve, dawn and morning: brushwood and the basket; the pile grows.
  gather: [() => [carry(R, "bundle", 0, CARRY), carry(K, "basket", 0, KID_BASKET)], async (X, [r, kid]) => {
    const { C, st, run } = X;
    await $(C.hold([[r.a, AD.bend]], 700));
    r.prop.remove();
    if (st.fire.data.f < FIRE_AT.laid) await setFire(run, st, st.fire.data.f + 1);
    C.pose(kid.a, KD.kneel);
    await $(C.wait(600));
    kid.prop.remove();
    setDecor(st.fire, "basket", 0);
    await $(C.hold([[r.a, 6], [kid.a, 6]], 800));
    return lookBeat(X);
  }],
  // The eve, afternoon: chestnuts scored into the basket; now and then the
  // vintner raps the cask (bunged until tomorrow).
  score: [(X) => [R, K, ...(X.P.vintner && X.st.caskEl ? [caskSpec(X.st, { lag: 600, atCaskAct: rapAt })] : [])], async (X, [r, kid]) => {
    const { C, st, S, P } = X;
    C.pose(kid.a, KD.kneel);
    C.pose(r.a, AD.crouch);
    const knife = wearFrame(r.a.el, S.knife, KNIFE_AT[0], KNIFE_AT[1], "knife");
    for (let i = 0; i < P.count; i++) {
      const fb = firstBox(st.fire);
      if (fb) await $(X.C.toss(S.chestnut, 1, onActor(r.a, HAND_LOW), basketPt(fb, S), 12, 600, { wait: 350, f0: 0 }));
      await $(C.wait(300));
    }
    knife.remove();
    await $(C.hold([[kid.a, KD.point], [r.a, 6]], 600));
    C.pose(kid.a, 6);
    return lookBeat(X);
  }],
  // The eve, dusk: a cone decorated and stood by the fire; the pile finished,
  // or covered with the sack cloth in wet weather.
  decorate: [() => [R, KB], async (X, [r, kid]) => {
    const { C, st, S, run, P } = X;
    C.pose(kid.a, KD.kneel);
    const p = onActor(kid.a, [KID_HAND[0] + 4, kid.a.h - 2]), cone = frameEl(S.cone, 4, p.x - S.cone.w / 2, p.y - S.cone.h);
    run.stage.appendChild(cone);
    X.air.add(cone);
    await $(C.wait(1500));
    setFrame(cone, S.cone, 1);
    run.fx(cone, [{ opacity: 0.4 }, { opacity: 1 }], { duration: 400 });
    await $(C.wait(600));
    cone.remove();
    giveCone(X, kid, 1);
    await $(C.hold([[kid.a, KD.hold]], 800));
    kid.cone.remove();
    setDecor(st.fire, "cones", Math.min(3, st.fire.data.cones + 1));
    C.pose(kid.a, 6);
    C.pose(r.a, AD.bend);
    await (P.cover ? setFire(run, st, FIRE_AT.covered) : $(C.wait(1200)));
    C.pose(r.a, 6);
    return lookBeat(X);
  }],
  // Night: the pile (or the embers) waits; a pat; the stars, or a look up.
  watch: [(X) => (smallHours(X.ctx) ? [R] : [R, K]), async (X, [r, kid]) => {
    await $(X.C.hold([[r.a, AD.bend]], 1000));
    X.C.pose(r.a, 6);
    return kid ? starsLook(X, kid, 1500) : X.C.hold([[r.a, AD.shade]], 1200);
  }],
  // The day, dawn: the fire is lit; hands to it; the rider if fair.
  light: [() => [carry(R, "bundle", 0, CARRY), K], async (X, [r, kid]) => {
    const { C, st, run } = X;
    await $(C.hold([[r.a, AD.bend]], 700));
    r.prop.remove();
    if (st.fire.data.f === FIRE_AT.covered) await setFire(run, st, FIRE_AT.laid, 1200);
    await $(C.hold([[r.a, AD.rake]], 1000));
    if (!litF(st.fire.data.f)) await setFire(run, st, FIRE_AT.flames);
    await $(C.hold([[kid.a, KD.hold], [r.a, 6]], 1500));
    return skyOrRider(X);
  }],
  // The day, morning: the first jug (on the way in); the chestnuts tipped in.
  tap: [(X) => [...(X.P.tap && X.st.caskEl ? [caskSpec(X.st, { lag: 0, atCaskAct: tapAt })] : []), R, K], async (X, M) => {
    const { C, st, S, run } = X, kid = kidsOf(M)[0];
    for (let i = 0; i < 4; i++) {
      const fb = firstBox(st.fire);
      if (!fb) break;
      C.pose(kid.a, KD.reach, kid.face);
      await $(X.C.toss(S.chestnut, 1, basketPt(fb, S), embersPt(fb), 16, 450));
      if (i === 1) setDecor(st.fire, "basket", 1);
      await $(C.wait(350));
    }
    setDecor(st.fire, "basket", 2);
    C.pose(kid.a, KD.hold);
    await setFire(run, st, FIRE_AT.embers);
    return skyOrRider(X);
  }],
  // The day, afternoon, the roast: chestnuts raked into the cones (one hops
  // by itself), eaten; then the soot dab and the chase, or the rider.
  roast: [(X) => [R, coned(K), ...(twoKids(X) ? [{ ...coned(KB), smudge: "later" }] : [])], async (X, M) => {
    const { C, st, S, run, P } = X, r = M[0], kids = kidsOf(M);
    kids.forEach((m) => C.pose(m.a, KD.hold, m.face));
    for (let i = 0; i < P.count * 2; i++) {
      await $(C.hold([[r.a, i % 2 ? AD.rakeBack : AD.rake]], 420));
      if (i === 1) {
        const fb = firstBox(st.fire), k0 = kids[0].a;
        if (fb) { const e = embersPt(fb); puff(run, e.x, e.y - 6, { n: 2, spread: 6, colour: EMBER.H, dy: -6, parent: st.fire.g }); X.C.toss(S.chestnut, 2, e, e, 10, 400); }
        C.move(k0.el, [C.at(k0, k0.x, k0.y), C.at(k0, k0.x - kids[0].face * 6, k0.y), C.at(k0, k0.x, k0.y)], 900, "ease-in-out");
      } else if (i % 2) await $(toCone(X, kids[(i >> 1) % kids.length]));
    }
    C.pose(r.a, 6);
    await $(eat(X, kids));
    if (P.short) return riderBeat(X);
    if (kids.length < 2 || !P.chase) return lookBeat(X);
    const [A, B] = kids;
    await $(C.hold([[A.a, KD.reach, A.face]], 500));
    await $(C.hold([[A.a, KD.reach, -A.face]], 400));
    const sm = B.a.el.smudge;
    if (sm) { sm.dataset.look = "smudge"; sm.style.visibility = ""; }
    await $(C.hold([[B.a, KD.dabbed]], 700));
    const L = X.legs[X.k], off = (m, lag) => C.wait(lag).then(async (ok) => {
      m.gone = true;
      return ok && (await C.walk(m.a, L, m.out === legDir(L) ? L.x1 : L.x0, m.a.speed * 1.6)) && C.exit(m.a, m.out);
    });
    const chase = Promise.all([off(A, 0), off(B, 400)]), ok = await lookBeat(X, [r]);
    await chase;
    return ok;
  }],
  // The day, dusk: cones for everyone from the roaster's hand; one of the
  // four already has the smudge; the jug stands by the fire, nobody lifts it.
  // On a card too narrow for two children: the roaster and one child.
  share: [(X) => {
    const two = twoKids(X), who = Math.floor(Math.random() * (two ? 4 : 2)), list = [{ ...R, smudge: !who }, { ...K, smudge: who === 1 }];
    if (two) list.push({ ...KB, smudge: who === 2 });
    if (two && X.st.caskEl) list.splice(1, 0, { kind: "vintner", smudge: who === 3, lag: 600 });
    return list;
  }, async (X, M) => {
    const { C, S } = X, r = M[0];
    for (const m of M.slice(1)) {
      const kid = m.a.kid;
      C.pose(r.a, AD.bend);
      await $(X.C.toss(S.cone, kid ? 1 : 0, onActor(r.a, HAND_LOW), onActor(m.a, kid ? KID_HAND : [JUG_AT[0] + 8, JUG_AT[1] + 6]), 10, 450));
      giveCone(X, m, kid ? 1 : 0);
      C.pose(m.a, (m.st = kid ? KD.hold : AD.carry), m.face);
      C.pose(r.a, 6);
      await $(C.wait(450));
    }
    await $(eat(X, kidsOf(M)));
    return skyOrRider(X);
  }],
  // The day, evening: one rake, the last chestnut, the stars.
  embers: [() => [R, coned(K)], async (X, [r, kid]) => {
    await rake(X.C, r, 840);
    X.C.pose(r.a, 6);
    await $(toCone(X, kid));
    await $(eat(X, [kid]));
    return starsLook(X, kid, 1000);
  }],
  // The day after, small hours: the last warmth.
  lastWarm: [() => [R], async ({ C }, [r]) => {
    await rake(C, r, 1680);
    await $(C.hold([[r.a, 6]], 1500));
    return C.hold([[r.a, AD.shade]], 1200);
  }],
  // The day after, by day: a child picks up cones on its way (two at most),
  // now and then a last chestnut; in the morning the embers go grey.
  tidy: [() => [{ ...K, lag: 0, pick: pickCones }, { ...R, lag: 1500 }], async (X, [k, r]) => {
    const { C, st, S, run, ctx } = X;
    if (Math.random() < 1 / 3 && k.cone) {
      const p = onActor(k.a, KID_HAND);
      C.pose(k.a, KD.hold);
      await $(X.C.toss(S.chestnut, 2, p, p, 10, 600));
      await $(eat(X, [k]));
    }
    const grey = ctx.phase === "morning" && st.fire.data.f === FIRE_AT.dying ? setFire(run, st, FIRE_AT.ash, 2500) : null;
    await rake(C, r, 2520);
    await grey;
    C.pose(r.a, 6);
    return lookBeat(X);
  }],
  // The day after, dusk and evening: the empty basket and the last cones
  // carried home past the cold fire.
  ash: [() => [R, coned(K, 3)], async (X, [r, kid]) => {
    const { C, st, S } = X;
    await $(C.hold([[r.a, AD.bend]], 600));
    setDecor(st.fire, "basket", null);
    r.prop = wearFrame(r.a.el, S.basket, CARRY[0], CARRY[1] - 2, "basket", 2);
    r.st = AD.carry;
    await $(C.hold([[r.a, AD.carry], [kid.a, 6]], 1000));
    return starsLook(X, kid, 600);
  }],
};
// The vintner: to the cask first (when on the route), then to the fire.
function caskSpec(st, o) {
  return { kind: "vintner", ...o, toCask: async (m) => {
    const X = m.X, kc = legOnCard(X.legs, st.caskEl), cb = firstBox(st.cask);
    if (kc < 0 || kc > X.k || !cb) return true;
    const d = legDir(X.legs[kc]);
    await $(walkOn(X, m, kc, cb.x + cb.w / 2 - d * 30));
    X.C.pose(m.a, 6, d);
    return m.atCaskAct(m);
  } };
}
// At the cask: two raps (the eve), or the first jug drawn and carried off.
async function rapAt(m) {
  const { C, st, run } = m.X, cb = firstBox(st.cask);
  for (let i = 0; i < 2 && cb; i++) {
    C.pose(m.a, AD.bend);
    run.fx(cb.el, [0, 3, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 250 });
    await $(C.wait(400));
  }
  return true;
}
async function tapAt(m) {
  const { C, st, S } = m.X;
  C.pose(m.a, AD.bend);
  setDecor(st.cask, "f", 2); setDecor(st.cask, "jug", true);
  await $(C.wait(1600));
  setDecor(st.cask, "f", 0); setDecor(st.cask, "jug", false);
  m.prop = wearFrame(m.a.el, S.jug, JUG_AT[0], JUG_AT[1], "jug");
  C.pose(m.a, AD.carry);
  return (m.setJug = true);
}
// The day after: cones on leg L ahead of the child, picked up.
async function pickCones(m, L) {
  const { C, st, P, run } = m.X, d = st.cones, dir = legDir(L);
  for (const s of d && !d.dead && L.c ? d.data.spots.filter((q) => q.el === L.c.el && q.cx != null) : []) {
    if (m.got >= 2) break;
    const box = d.boxes.get(s.el), el = box && box.el.querySelector("[data-spot]");
    let cx = s.cx;
    if (P.windy && el && !m.X.slid) {
      m.X.slid = true;
      cx += dir * 30;
      run.fx(el, [{ transform: "translateX(0)" }, { transform: `translateX(${dir * 30}px)` }], { duration: 1200, easing: "ease-out", fill: "forwards" });
    }
    if ((cx - m.a.x) * dir < 0) continue;
    await $(C.walk(m.a, L, onLeg(L, cx - dir * 10)));
    await $(C.hold([[m.a, KD.reach]], 500));
    d.data.spots = d.data.spots.filter((q) => q !== s);
    if (d.data.spots.length) DECOR.redraw(d); else { DECOR.retire(d); st.cones = null; }
    giveCone(m.X, m, s.frame);
    m.got++;
  }
  return true;
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.sm || (run.sm = { seq: 0, sinceRider: null, sinceStars: null });
  const seq = st.seq++, P = plan(ctx, seq), side = Math.random() < 0.5 ? 1 : -1;
  if (st.sinceRider != null) st.sinceRider++;
  if (st.sinceStars != null) st.sinceStars++;
  P.starsNow = starsDue(ctx, st);
  if (!(await run.settle(1500))) return;
  setup(run, S, ctx, P, st, side);
  P.rider = riderDue(ctx, st) && !!st.fire && !!ridgeCard(run, st); // no card for the ridge: the sky look, and the chase plays
  P.short = P.rider && P.scene === "roast";
  let stars = null;
  if (P.starsNow) {
    st.sinceStars = 0;
    stars = flyby(run, { sprite: S.pleiades, name: "pleiades", dir: 1, ms: 22000, path: (t) => ({ u: t, yv: 20 - 8 * Math.sin(Math.PI * t) }), slope: () => 0 });
  }
  const X = { run, S, ctx, P, st, side }, [cast, act] = SCENES[P.scene];
  await atFire(X, cast(X), P.wild ? wildAct : act);
  if (stars) await stars;
  if (st.ridge) { DECOR.retire(st.ridge); st.ridge = null; }
  await run.sleep(1200);
}

defineSeason({
  id: "sao-martinho-pt",
  name: "São Martinho",
  cultures: ["portugal"],
  date: DATE.fixed(11, 11),
  region: "nationwide",
  // roasts are held on the days round the 11th
  parts: { lead: { days: 1 }, after: { days: 1 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the neighbour raking chestnuts", select: '[data-sf-actor="roaster"]' },
    decor: { name: "the chestnut fire", id: "magusto", min: 1 },
  },
  internals: {
    LIT, FIRE_AT, ART, CONE, sprites, ADULT, KID, AD, KD, FIRE, RIDGE, RIDGE_TOP, CREST, TREES, RIDER,
    sceneOf, laidAt, fireAt, afterAt, riderDue, brollyOf, starsDue, kidsFor, placesAt, boxW, plan, litF, isFlame, alongProfile, eyesOf,
  },
});
