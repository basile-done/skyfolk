// Skyfolk 0.1.2-beta.1, show file "unu-iunie": built from src/seasons/unu-iunie.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "unu-iunie";
export default function (K) {
"use strict";
const { DATE, DECOR, KEEP, LOOKS, PAL, cardPass, defineSeason, fr, hopOut, lazyArt, puff, rule } = K;
{ // the show's own code
// unu-iunie: 1 Iunie, Ziua Copilului (Children's Day): 30–31 May a girl runs the cards with a kite that will not lift (on the 31st it hops up for a moment) while chalk drawings appear on the cards; 1 June the kite flies high on its string, a boy blows soap bubbles (or eats an ice cream in the heat), balloons are tied to card corners and a girl hops a hopscotch; 2–3 June a caught balloon slowly deflates, the kite lies stuck on a card with its tail hanging, the chalk fades, a boy rides a scooter and on the 3rd the girl fetches her kite
//
// Children's Day is a public holiday in Romania: no school, a day of play
// outdoors. Three children (original characters, no names) tell it:
//   - the kite girl (brown pigtails with red bows, pink T-shirt);
//   - the bubble boy (dark hair, green T-shirt), who also rides the scooter;
//   - the hopscotch girl (blonde ponytail, light blue T-shirt).
// The story, by part (plan() decides, the unit tests pin it down):
//   lead 30–31 May: the kite girl runs the card tops dragging a kite that
//     flops and bumps behind her; on the 31st it hops into the air for a
//     moment and falls back. Chalk drawings appear on the cards (a sun and a
//     flower; on the 31st also a hopscotch and a rainbow).
//   day 1 June: the kite flies high above her on its string (it sways with
//     her as she runs); the bubble boy stands on a card and blows soap
//     bubbles that drift up and pop on card edges (in the heat he eats an ice
//     cream in between); balloons are tied to two card corners and bob; the
//     hopscotch girl hops along the hopscotch squares and back; a heart is
//     added to the chalk.
//   after 2–3 June: one balloon caught on a card corner, softer on the 2nd,
//     limp on the 3rd; the kite lies stuck on a card top with its tail
//     hanging over the edge; the chalk fades (a lot more on the 3rd); the boy
//     rides his scooter over the cards; on the 3rd the kite girl comes back,
//     picks up her kite and leaves cheering.
// Weather and daylight (weatherOf()): wind (windy conditions) → the kite
// soars and pulls her along (hurry), the balloons strain sideways, the
// bubbles blow away sideways; hot and still → the kite droops, the ice cream
// melts and drips; rain → raincoats and rubber boots, an umbrella, no
// bubbles: the hopscotch girl jumps from puddle to puddle, the chalk washes
// away at once; storm → the kite is reeled in, she hurries, the children
// shelter under a card's bottom edge; night (and dusk) → the kite glows with
// a lit tail, fireflies over the cards, sparklers instead of bubbles; fog →
// the kite vanishes into the fog and only the string shows; cold (the
// southern-hemisphere winter, or a cold snap) → coats and hats, the bubbles
// freeze into little spheres that fall and roll along the card.
//
// The children walking the cards use the toolkit's cardPass; the hopscotch,
// the puddles and fetching the kite are short visits to one card (visit(),
// the same rules: card-tied, a scroll / resize / dialog ends it with a
// hop-out, no cards → a cardPass stroll along the bottom edge). Everything
// that stays on the cards is a decoration (run.decorate).

// ---- small pixel helpers (local; PROMOTE candidates, christmas has the same)
const blankRows = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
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
// Pixels [[x, y, ch], …] on top of rows.
function dots(rows, list) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch;
  return g.map((r) => r.join(""));
}
const padTo = (rows, w) => rows.map((r) => r + ".".repeat(Math.max(0, w - r.length)));
// Template letters → colours: { H: "k", … } (unknown capitals: clear).
const tint = (frames, map) => frames.map((f) => f.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));
// A straight 1-px line from (x0, y0) to (x1, y1) on a w × h grid, sagging by
// `sag` px in the middle (a string).
function line(w, h, x0, y0, x1, y1, ch, sag = 0) {
  const g = blankRows(w, h).map((r) => [...r]), n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2 + 1;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t + sag * 4 * t * (1 - t));
    if (g[y] && x >= 0 && x < w) g[y][x] = ch;
  }
  return g.map((r) => r.join(""));
}

// ---- art: palette (on top of the shared PAL)
const IJ_PAL = {
  ...PAL,
  p: "#ff7eb6", // pink
  m: "#b98cf0", // lilac
  c: "#ff9a3c", // orange
  f: "#ffd23f", // bright yellow (raincoat, balloon)
  i: "#8fdc63", // light green
  j: "#f7a1c4", // strawberry ice cream
  t: "#fff1b0", // warm light (the lit kite tail, sparks)
  h: "#6fc3f2", // soap bubble
  x: "#7cc4f5", // puddle
  z: "#3f8fd8", // puddle, deep
  q: "#55505e", // kite string
  // chalk on the card tops: strong enough on a white or a dark card
  1: "#ff5fa2", 2: "#f4b400", 3: "#3aa0ff", 4: "#35b85a", 5: "#ff7a2f", 6: "#a46cf5",
};

// ---- the children, 12 × 15, facing right. Template letters: H hair, X bow,
// C top, A arm (skin in a T-shirt, the sleeve in a coat), L shorts / skirt,
// K legs (skin, trousers or rubber boots), B shoes, R hat or hood, Z scarf.
// The front hand is at (10, 8) of the upper body (row 9 of a frame).
const W12 = ".".repeat(12);
const KID_UP = [
  "...HHHHH....",
  "..HHHHHHH...",
  "..HHHsssss..",
  "..HHsssskss.",
  "..HHssssss..",
  "...Hsssss...",
  "....CCCC....",
  "...CCCCCCC..",
  "..ACCCCCCAs.",
  "..sCCCCCC...",
  "...LLLLLL...",
];
const HAIR = {
  pigtails: { 2: ".XHHHsssss..", 3: ".HHHsssskss.", 4: ".HHHssssss..", 5: "X..Hsssss..." },
  short: {},
  ponytail: { 1: ".XHHHHHHH...", 2: "HHHHHsssss..", 3: "H.HHsssskss.", 4: "...Hssssss.." },
};
const HAT = { 0: "...RRRRR....", 1: "..RRRRRRR...", 2: "..RRRRRRRR..", 6: "...ZZZZZ...." };
const HOOD = { 0: "...RRRRR....", 1: "..RRRRRRR...", 2: "..RRRsssss..", 3: "..RRsssskss.", 4: "..RRssssss..", 5: "...Rsssss..." };
const SWING = { 8: "..CCCCCCCAs.", 9: "..sACCCCC..." }; // the arms swung the other way
const ARMS_UP = { 6: ".s..CCCC..s.", 7: ".ACCCCCCCA..", 8: "...CCCCCC...", 9: "...CCCCCC..." };
const ARMS_OUT = { 8: "sACCCCCCCAs.", 9: "...CCCCCC..." };
const KL = {
  a: ["..KK....KK..", ".KK......KK.", ".BB......BBB"],
  b: ["...KK..KK...", "...KK...KK..", "..BB....BBB."],
  pass: ["....KKKK....", "....KKK.....", "....KK......", "....BBB....."],
  stand: ["...KK..KK...", "...KK..KK...", "..BBB..BBB.."],
  jump: ["..KK...KK...", ".BB.....BB..", W12],
  slip: [".KK......KK.", "KK........KK", "BB........BB"],
};
// Frames: walk 1–4, jump (arms up), slip (arms out), stand, cheer (arms up).
function kid(hair, outfit) {
  const head = outfit === "rain" ? HOOD : outfit === "coat" ? HAT : {};
  const up = (rows) => fr(fr(fr(KID_UP, HAIR[hair] || {}), head), rows || {});
  return [
    [W12, ...up(), ...KL.a],
    [...up(), ...KL.pass],
    [W12, ...up(SWING), ...KL.b],
    [...up(SWING), ...KL.pass],
    [W12, ...up(ARMS_UP), ...KL.jump],
    [W12, ...up(ARMS_OUT), ...KL.slip],
    [W12, ...up(), ...KL.stand],
    [W12, ...up(ARMS_UP), ...KL.stand],
  ];
}
const STAND = 6, CHEER = 7, JUMP = 4;
// Colours per child and outfit (summer, coat, rain).
const KIDS = {
  kite: { hair: "pigtails",
    summer: { H: "a", X: "r", C: "p", A: "s", L: "u", K: "s", B: "n" },
    coat: { H: "a", X: "r", C: "c", A: "c", L: "c", K: "u", B: "k", R: "r", Z: "n" },
    rain: { H: "a", C: "f", A: "f", L: "f", K: "r", B: "r", R: "f" } },
  bubble: { hair: "short",
    summer: { H: "k", C: "e", A: "s", L: "l", K: "s", B: "r" },
    coat: { H: "k", C: "u", A: "u", L: "u", K: "a", B: "k", R: "f", Z: "r" },
    rain: { H: "k", C: "v", A: "v", L: "v", K: "f", B: "f", R: "v" } },
  hop: { hair: "ponytail",
    summer: { H: "y", X: "m", C: "g", A: "s", L: "p", K: "s", B: "k" },
    coat: { H: "y", X: "m", C: "p", A: "p", L: "p", K: "k", B: "k", R: "m", Z: "n" },
    rain: { H: "y", C: "p", A: "p", L: "p", K: "e", B: "e", R: "p" } },
};
const OUTFITS = ["summer", "coat", "rain"];
const kidFrames = (who, outfit) => tint(kid(KIDS[who].hair, outfit), KIDS[who][outfit]);

// The boy on his scooter, 17 × 16: four push frames (the free foot pushes
// back), a jump frame and a wobble frame. Deck, two wheels, the handlebar
// post in front of him and his hands on the bar.
function scooter(outfit) {
  const map = KIDS.bubble[outfit], body = tint([fr(fr(KID_UP, outfit === "rain" ? HOOD : outfit === "coat" ? HAT : {}), { 8: "..ACCCCCCAAs", 9: "..sCCCCCC..." })], map)[0];
  const deck = ".....kkkkkkkkkk..", wheels = "....kn.......kn..", post = [[14, 3], [14, 4], [14, 5], [14, 6], [14, 7], [14, 8], [14, 9], [14, 10], [14, 11], [14, 12], [14, 13]];
  const K = map.K, B = map.B;
  const legs = [ // the standing leg on the deck, the pushing leg
    [[6, 12, K], [6, 13, B], [7, 13, B], [4, 12, K], [3, 13, K], [2, 14, B], [3, 14, B]],
    [[6, 12, K], [6, 13, B], [7, 13, B], [5, 12, K], [5, 13, K], [4, 14, B], [5, 14, B]],
    [[6, 12, K], [6, 13, B], [7, 13, B], [7, 12, K], [8, 12, K], [8, 13, B], [9, 13, B]],
    [[6, 12, K], [6, 13, B], [7, 13, B], [5, 12, K], [4, 13, K], [3, 14, B], [4, 14, B]],
  ];
  const frame = (l, dy = 0) => {
    let g = stamp(blankRows(17, 16), body.map((r) => r), 1, 1 + dy);
    g = dots(g, post.map(([x, y]) => [x, y, "k"]).concat([[13, 3, "k"], [15, 3, "k"], [12, 9 + dy, "s"], [13, 9 + dy, "s"]]));
    g = dots(g, l);
    g[14] = deck.split("").map((ch, x) => (ch !== "." ? ch : g[14][x])).join("");
    g[15] = wheels;
    return g;
  };
  return [frame(legs[0]), frame(legs[1]), frame(legs[2]), frame(legs[3]), frame(legs[2], -1), frame(legs[0])];
}

// The bubble boy on his card (a decoration), 17 × 15: holding the wand down,
// blowing (the wand at his mouth), holding an ice cream, licking it, holding
// a sparkler (two spark frames), blowing in the cold (cheeks).
function poser(outfit) {
  const f = kidFrames("bubble", outfit), base = padTo(f[STAND], 17);
  // the front arm raised to the mouth (rows 8–10 of a frame = rows 7–9 of the upper body)
  const up = padTo(tint([fr(kid("short", outfit)[STAND], { 8: "...CCCCCCAs.", 9: "..ACCCCCC...", 10: "..sCCCCCC..." })], KIDS.bubble[outfit])[0], 17);
  const wandDown = dots(base, [[11, 8, "b"], [12, 7, "b"], [12, 5, "h"], [13, 4, "h"], [14, 5, "h"], [13, 6, "h"]]);
  const blow = dots(up, [[11, 7, "b"], [11, 6, "b"], [12, 5, "h"], [13, 4, "h"], [14, 5, "h"], [13, 6, "h"], [9, 5, "k"]]);
  const cone = (g, lick) => dots(g, [[11, 8, "l"], [11, 7, "l"], [12, 7, "l"], [11, 6, "j"], [12, 6, "j"], [11, 5, "j"], [12, 5, "w"], ...(lick ? [[10, 5, "j"]] : [])]);
  const iceHold = cone(base, false), iceLick = cone(up, true);
  const spark = (k) => dots(base, [[11, 8, "a"], [12, 7, "a"], [13, 6, "a"], [14, 5, "y"], ...(k ? [[15, 4, "t"], [13, 4, "t"], [15, 6, "t"]] : [[14, 3, "t"], [16, 5, "t"], [14, 4, "y"]])]);
  return [wandDown, blow, iceHold, iceLick, spark(0), spark(1)];
}
const POSE = { WAND: 0, BLOW: 1, ICE: 2, LICK: 3, SPARK: 4 };

// The children sheltering under a card in a storm, 30 × 12: three crouched
// kids side by side, the reeled-in kite under the first one's arm.
function huddle(outfit) {
  const crouch = (who) => {
    const up = tint([fr(fr(KID_UP, HAIR[KIDS[who].hair] || {}), outfit === "rain" ? HOOD : outfit === "coat" ? HAT : {})], KIDS[who][outfit])[0];
    const m = KIDS[who][outfit];
    return [...up.slice(0, 9), up[9].replace(/s(?=[^s]*$)/, m.A === "s" ? "s" : m.A), `..${m.K}${m.K}${m.K}..${m.K}${m.K}${m.K}..`.replace(/\./g, "."), `.${m.B}${m.B}${m.B}....${m.B}${m.B}${m.B}.`];
  };
  let g = blankRows(32, 12);
  g = stamp(g, crouch("hop"), 20, 1);
  g = stamp(g, crouch("bubble"), 10, 1);
  g = stamp(g, crouch("kite"), 0, 1);
  return [g];
}

// ---- the kite: a diamond with spars (13 × 13), its tail (7 × 12, two
// wiggle frames; a lit one for the night), and the strings (no outline).
const KITE = [
  "......b......",
  ".....rby.....",
  "....rrbyy....",
  "...rrrbyyy...",
  "..rrrrbyyyy..",
  ".rrrrrbyyyyy.",
  "bbbbbbbbbbbbb",
  ".uuuuubnnnnn.",
  "..uuuubnnnn..",
  "...uuubnnn...",
  "....uubnn....",
  ".....ubn.....",
  "......b......",
];
const KITE_BRIDLE = [6, 6]; // where the string is tied
const TAIL = [
  ["...q...", "....q..", "...rqr.", "....q..", "...q...", "..q....", ".fqf...", "..q....", "...q...", "....q..", "...eqe.", "...q..."],
  ["...q...", "..q....", ".rqr...", "..q....", "...q...", "....q..", "...fqf.", "....q..", "...q...", "..q....", ".eqe...", "..q...."],
];
const TAIL_LIT = TAIL.map((f) => f.map((r) => r.replace(/[ref]/g, "t")));
// Lying on the ground behind her (lead): the tail trailing flat, 14 × 3.
const TAIL_FLAT = ["..r.....f...e.", "qqqqqqqqqqqqqq", ".r.....f...e.."];
// Strings, on the outlined grid of the kite rig (see KITE_RIG below).
const RIG = { w: 26, h: 30 }; // the flying string: hand (bottom right) → bridle (top left)
const STRING_FLY = [line(RIG.w, RIG.h, 0, 0, RIG.w - 1, RIG.h - 1, "q", 1)];
const STRING_DRAG = [line(16, 4, 15, 0, 0, 1, "q", 2)];

// ---- balloons: 7 × 9 in five colours, a softer and a limp one (after),
// and their strings (no outline).
const BALLOON = ["..XXX..", ".XXXXX.", "XXnXXXX", "XnXXXXX", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."];
const BALLOON_SOFT = [".......", "..XXX..", ".XXXXX.", "XnXXXXX", "XXXXXXX", ".XXXXXX", "..XXXX.", "...XX..", "...X..."];
const BALLOON_LIMP = [".......", ".......", ".......", "..XX...", ".XXXX..", ".XXXXX.", "..XXXX.", "...XX..", "...X..."];
const BALLOON_COLOURS = ["r", "f", "u", "e", "p"];
const balloonFrames = (shape) => BALLOON_COLOURS.map((c) => shape.map((r) => r.replace(/X/g, c)));
const BSTRING = [Array.from({ length: 16 }, (_, y) => { const x = 4 + Math.round(Math.sin(y / 2.5)); return ".".repeat(x) + "q" + ".".repeat(8 - x); })];

// ---- soap bubbles: 6 × 6 (two shimmer frames), a frozen one, a pop.
const BUBBLE = [
  ["..hh..", ".h..h.", "h.n..h", "h....h", ".h..h.", "..hh.."],
  ["..hh..", ".h..h.", "h..n.h", "h....h", ".h..h.", "..hh.."],
];
const FROZEN = [["..gg..", ".gnng.", "gngggg", "gggggg", ".gggg.", "..gg.."]];

// ---- chalk drawings on the card tops, flat on the ground (seen at a low
// angle: wide and short), drawn without an outline. 6 rows high.
// Digits 1–6 for the hopscotch, 3 × 4.
const DIGITS = [
  [".3.", "33.", ".3.", "333"], ["33.", "..3", ".3.", "333"], ["333", ".33", "..3", "333"],
  ["3.3", "3.3", "333", "..3"], ["333", "33.", "..3", "33."], [".33", "3..", "333", "333"],
];
// The hopscotch: six boxes in a row, 37 × 6; HOP_SQUARES: the boxes' centres (art px).
const HOPSCOTCH = (() => {
  const rows = ["3".repeat(37), ...Array.from({ length: 4 }, () => Array.from({ length: 37 }, (_, x) => (x % 6 === 0 ? "3" : ".")).join("")), "3".repeat(37)];
  let g = rows;
  DIGITS.forEach((dg, k) => { g = stamp(g, dg.map((r) => r.replace(/3/g, "6")), 6 * k + 2, 1); });
  return g;
})();
const HOP_SQUARES = [3, 9, 15, 21, 27, 33];
const CHALK = {
  sun: ["..2...2...2..", "...2222222...", "2.225222522.2", "..222222222..", "...2255522...", "..2...2...2.."],
  flower: ["..66.66....", ".6662666...", "..66.66.44.", "....4..44..", "....4.4....", "....44....."],
  hopscotch: HOPSCOTCH,
  rainbow: ["....1111111....", "..11555555511..", ".1552222222551.", "152244444442251", "152433333334251", "1524.......4251"],
  heart: [".11...11.", "1111.1111", "111111111", ".1111111.", "..11111..", "....1...."],
};
const CHALK_KINDS = ["sun", "flower", "hopscotch", "rainbow", "heart"];
const chalkFrames = (k) => [padTo(CHALK[k], Math.max(...CHALK[k].map((r) => r.length)))];

// A puddle on a card top (rain), 14 × 3, two ripple frames.
const PUDDLE = [["...xxxxxxxx...", ".xxzzxxxxzzxx.", "xxxxxxxxxxxxxx"], ["..xxxxxxxxxx..", ".xzzxxxxxxzzx.", "xxxxxxxxxxxxxx"]];
// A melted ice-cream splat, 6 × 2.
const SPLAT = [[".jjjj.", "jjjjjj"]];

const IJ = (frames, o = {}) => ({ frames, pal: IJ_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(KIDS).flatMap((who) => OUTFITS.map((o) => [`${who}-${o}`, IJ(kidFrames(who, o))]))),
  ...Object.fromEntries(OUTFITS.flatMap((o) => [[`scooter-${o}`, IJ(scooter(o))], [`poser-${o}`, IJ(poser(o))], [`huddle-${o}`, IJ(huddle(o))]])),
  kite: IJ([KITE]), tail: IJ(TAIL), tailLit: IJ(TAIL_LIT), tailFlat: IJ([TAIL_FLAT], { ring: false }),
  stringFly: IJ(STRING_FLY, { ring: false }), stringDrag: IJ(STRING_DRAG, { ring: false }),
  balloon: IJ(balloonFrames(BALLOON)), balloonSoft: IJ(balloonFrames(BALLOON_SOFT)), balloonLimp: IJ(balloonFrames(BALLOON_LIMP)),
  bstring: IJ(BSTRING, { ring: false }),
  bubble: IJ(BUBBLE, { ring: false }), frozen: IJ(FROZEN),
  ...Object.fromEntries(CHALK_KINDS.map((k) => [`chalk-${k}`, IJ(chalkFrames(k), { ring: false })])),
  puddle: IJ(PUDDLE, { ring: false }), splat: IJ(SPLAT, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the plan: which beat on which day, what the weather changes (pure;
// the unit tests pin it down)
const windy = (condition) => condition === "windy" || condition === "windy-variant";
function weatherOf(ctx) {
  const f = ctx.family, wet = f === "rain", storm = f === "storm", fog = f === "fog";
  const cold = ctx.band === "freezing" || ctx.band === "cold" || f === "snow";
  const hot = ctx.band === "hot", warm = hot || ctx.band === "warm";
  const night = ctx.phase === "night", lit = night || ctx.phase === "dusk";
  const wind = windy(ctx.condition) && !wet && !storm;
  return {
    outfit: wet || storm ? "rain" : cold ? "coat" : "summer",
    wet, storm, fog, cold, hot, night, lit, wind,
    droop: hot && !wind, // a hot, still day: the kite hangs low
    kite: storm ? "reeled" : wet ? "none" : "fly", // reeled in for the storm; left at home in the rain
    umbrella: wet,
    boy: storm || wet ? null : night ? "sparkler" : "bubbles", // the bubble boy's card
    ice: warm && !cold && !wet && !storm && !night, // an ice cream in the heat
    melt: hot && !wind,
    freeze: cold, // the bubbles freeze into spheres that roll
    puddles: wet || storm,
    wash: wet || storm, // the chalk washes away at once
    fireflies: night && !wet && !storm && !cold,
    shelter: storm,
  };
}
const LEAD_CHALK = [["sun", "flower"], ["sun", "flower", "hopscotch", "rainbow"]];
const ALL_CHALK = CHALK_KINDS;
function plan(ctx) {
  const w = weatherOf(ctx), part = ctx.part, i = Math.max(0, Math.min(1, ctx.dayIndex || 0));
  const p = { part, i, w, chalk: [], fresh: [], fade: 1, balloons: 0, caught: null, stuck: false, kite: null, show: ["kite"] };
  if (part === "lead") {
    p.chalk = LEAD_CHALK[i];
    p.fresh = i ? ["hopscotch", "rainbow"] : ["sun", "flower"];
    p.kite = w.kite === "fly" ? (i || w.wind ? "hop" : "drag") : w.kite; // it will not lift (31 May: for a moment)
  } else if (part === "day") {
    p.chalk = ALL_CHALK;
    p.fresh = ["heart"];
    p.balloons = 2;
    p.kite = w.kite === "fly" ? (w.wind ? "soar" : w.droop ? "droop" : "fly") : w.kite;
    p.show = ["kite", "hop"];
  } else {
    p.chalk = ALL_CHALK;
    p.fade = i ? 0.3 : 0.6;
    p.caught = i ? "limp" : "soft";
    p.stuck = true;
    p.kite = w.kite === "fly" ? "carry" : w.kite;
    p.show = i ? ["fetch", "scooter"] : ["scooter"];
  }
  if (w.storm) p.show = ["kite", "rest"]; // everyone runs for shelter
  return p;
}

// ---- cards
// Cards in the upper part of the screen, top to bottom, left to right.
function upperCards(cards, minW = 100) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.8).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
// Which card gets what (by card element): the hopscotch on a wide card,
// the boy at the top-left of another, the other drawings spread over the
// rest, balloons on two top-right corners, the caught balloon and the stuck
// kite on two more. Pure on the card list.
function cast(cards) {
  const all = upperCards(cards), tall = all.filter((c) => (c.height || 0) >= 50);
  const U = tall.length >= 2 ? tall : all; // not on a thin strip (a header, the weather strip): it would cover its text
  if (U.length < 2) return null;
  const wide = U.filter((c) => c.width >= 190);
  const hop = wide.find((c) => c !== U[0]) || wide[0] || null;
  const rest = U.filter((c) => c !== hop);
  const boy = rest[0] || U[0];
  const others = rest.length ? rest : U;
  const chalk = [];
  ["sun", "flower", "rainbow", "heart"].forEach((kind, k) => {
    const c = others[k % others.length], n = Math.floor(k / others.length);
    chalk.push({ el: c.el, kind, frac: [0.62, 0.32, 0.8][n % 3] });
  });
  if (hop) chalk.push({ el: hop.el, kind: "hopscotch", frac: 0.5 });
  const balloons = [U[0], U[Math.min(U.length - 1, 2)]].filter((c, k, a) => a.indexOf(c) === k).map((c) => c.el);
  const caught = U[1].el;
  const stuck = (U.slice(0, 4).filter((c) => c.el !== caught && c.width >= 140).sort((a, b) => b.width - a.width)[0] || U[0]).el;
  return { hop: hop && hop.el, boy: boy.el, chalk, balloons, caught, stuck };
}
const cardOf = (run, el) => DECOR.forPass(run.owner).find((c) => c.el === el) || null;

// ---- decorations
// One frame of a strip in a clip window (for decorations).
const frameHtml = (sp, f, cls = "", extra = "") => `<div class="${cls}" style="position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px;overflow:hidden;${extra}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="position:absolute;left:0;top:0;transform:translateX(${-f * sp.w}px)"></div>`;
const showFrame = (box, sel, sp, f) => { const img = box.el.querySelector(`${sel} img`); if (img) img.style.transform = `translateX(${-f * sp.w}px)`; };

// The chalk drawings: flat on the card tops, in the top band of the card
// (inside its padding). data.spots = [{ el, kind, frac }]; data.fade = how
// faint (the afterglow); data.washed once the rain took them.
function chalkFor(run, spots, p) {
  const S = sprites();
  const d = run.decorate({
    id: "chalk", zone: "top", h: 12, inset: 0, sink: 14,
    data: { spots, fade: p.fade, fresh: p.fresh, washed: false },
    pick: (cards, dd) => (dd.data.washed ? [] : cards.filter((c) => dd.data.spots.some((s) => s.el === c.el))),
    draw(box) {
      box.el.innerHTML = box.data.spots.filter((s) => s.el === box.card.el).map((s) => {
        const sp = S[`chalk-${s.kind}`], left = Math.round(Math.max(16, Math.min(box.w - sp.w - 16, s.frac * box.w - sp.w / 2)));
        s.x = box.x + left; // viewport px of its left edge (the hopscotch visit needs it)
        return `<div data-chalk="${s.kind}" style="position:absolute;left:${left}px;top:0;width:${sp.w}px;height:${sp.h}px;opacity:${box.data.fade};transform-origin:0 50%"><img alt="" src="${sp.url}" width="${sp.w}" height="${sp.h}" style="position:absolute;left:0;top:0"></div>`;
      }).join("");
    },
    // today's drawings are drawn stroke by stroke (they grow from the left)
    grow: (box) => box.el.querySelectorAll("[data-chalk]").forEach((el, k) => {
      if (!box.data.fresh.includes(el.dataset.chalk)) return;
      run.fx(el, [{ transform: "scaleX(0)", opacity: 0 }, { transform: "scaleX(.05)", opacity: box.data.fade, offset: 0.05 }, { transform: "scaleX(1)", opacity: box.data.fade }], { duration: 1800, delay: 600 + k * 900, easing: "steps(9, end)", fill: "backwards" });
    }),
  });
  return d;
}
// Rain: the chalk runs and is gone (a few blue-tinted drips, then nothing).
async function washChalk(run, d) {
  if (!d || d.dead || d.data.washed || !(await run.sleep(1600)) || d.dead) return;
  for (const box of d.boxes.values()) box.el.querySelectorAll("[data-chalk]").forEach((el) => {
    run.fx(el, [{ opacity: d.data.fade, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(3px)" }], { duration: 2400, easing: "ease-in", fill: "forwards" });
    const r = el.getBoundingClientRect();
    for (let k = 0; k < 3; k++) run.later(300 + k * 500, () => puff(run, r.left + Math.random() * r.width, r.bottom, { parent: d.g, n: 3, spread: 10, colour: "#9fd3f7", ms: 500 }));
  });
  if (!(await run.sleep(2500)) || d.dead) return;
  d.data.washed = true;
  DECOR.redraw(d);
}

// Balloons tied to a card's top-right corner, three in a fan, bobbing on
// their strings; in the wind they strain sideways.
const BALLOON_BOX = { w: 18, h: 52 };
function balloonHtml(S, shape, colour, k) {
  const b = S[shape];
  return `<div class="bl" data-k="${k}" style="position:absolute;left:0;top:0;width:${BALLOON_BOX.w}px;height:${BALLOON_BOX.h}px;transform-origin:50% 100%">`
    + `<img alt="" src="${S.bstring.url}" width="${S.bstring.w}" height="${S.bstring.h}" style="position:absolute;left:0;top:20px">`
    + frameHtml(b, colour) + `</div>`;
}
function balloonsFor(run, els, w) {
  const S = sprites();
  return run.decorate({
    id: "balloons", zone: "top-right", w: BALLOON_BOX.w, h: BALLOON_BOX.h, inset: 4, sink: 2,
    data: { els },
    pick: (cards, d) => cards.filter((c) => d.data.els.includes(c.el)),
    draw(box) {
      const off = box.i * 2;
      box.el.innerHTML = [0, 1, 2].map((k) => balloonHtml(S, "balloon", (k + off) % BALLOON_COLOURS.length, k)).join("");
      const fan = [-20, 2, 22], lean = w.wind ? 28 : 0;
      box.el.querySelectorAll(".bl").forEach((el, k) => {
        const a = fan[k] + lean, sw = w.wind ? 7 : 4;
        run.fx(el, [{ transform: `rotate(${a - sw}deg)` }, { transform: `rotate(${a + sw}deg)` }, { transform: `rotate(${a - sw}deg)` }], { duration: (w.wind ? 900 : 2600) + k * 340, iterations: Infinity, easing: "ease-in-out" });
      });
    },
    grow: (box) => box.el.querySelectorAll(".bl").forEach((el, k) => run.fx(el.lastElementChild, [{ transform: "translateY(30px) scale(.3)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 700, delay: k * 220, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" })),
  });
}
// The afterglow: one balloon left, caught on a card's corner: softer on the
// 2nd (it leans), limp on the 3rd (it hangs down over the edge).
function caughtFor(run, el, stage, w) {
  const S = sprites(), shape = stage === "limp" ? "balloonLimp" : "balloonSoft";
  return run.decorate({
    id: "caught-balloon", zone: "top-right", w: BALLOON_BOX.w, h: BALLOON_BOX.h, inset: 0, sink: 2,
    data: { el },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
    draw(box) {
      box.el.innerHTML = balloonHtml(S, shape, 0, 0);
      const a = stage === "limp" ? 128 : 34, sw = w.wind ? 9 : 3;
      run.fx(box.el.firstChild, [{ transform: `rotate(${a - sw}deg)` }, { transform: `rotate(${a + sw}deg)` }, { transform: `rotate(${a - sw}deg)` }], { duration: w.wind ? 1100 : 4200, iterations: Infinity, easing: "ease-in-out" });
    },
  });
}
// The kite after the day: stuck on a card top, tilted, its tail hanging over
// the card's right edge (it flutters in the wind). data.taken once fetched.
function stuckFor(run, el, w) {
  const S = sprites(), k = S.kite, t = S.tail;
  return run.decorate({
    id: "stuck-kite", zone: "top-right", w: k.w, h: k.h - 6, inset: 8, sink: 3,
    data: { el, taken: false },
    pick: (cards, d) => (d.data.taken ? [] : cards.filter((c) => c.el === d.data.el)),
    draw(box) {
      box.el.innerHTML = `<div class="tl" style="position:absolute;left:${box.w - 2}px;top:${box.h - 8}px;width:${t.w}px;height:${t.h}px;overflow:hidden;transform-origin:50% 0"><img alt="" src="${t.url}" width="${t.w * t.n}" height="${t.h}" style="position:absolute;left:0;top:0"></div>`
        + `<img class="kt" alt="" src="${k.url}" width="${k.w}" height="${k.h}" style="position:absolute;left:0;top:-2px;transform:rotate(-58deg);transform-origin:50% 60%">`;
      const tl = box.el.querySelector(".tl");
      run.loop(tl.firstChild, t.w, w.wind ? 400 : 1600, 2);
      if (w.wind) run.fx(tl, [{ transform: "rotate(-18deg)" }, { transform: "rotate(-34deg)" }, { transform: "rotate(-18deg)" }], { duration: 700, iterations: Infinity });
    },
  });
}

// The bubble boy on his card (top-left): blows bubbles, eats an ice cream in
// the heat, holds a sparkler at night. data.mode: bubbles | ice | sparkler.
function boyFor(run, el, w, mode) {
  const S = sprites(), sp = S[`poser-${w.outfit}`];
  return run.decorate({
    id: "bubble-boy", zone: "top-left", w: sp.w, h: sp.h, inset: 14, sink: 2,
    data: { el, mode, frame: mode === "sparkler" ? POSE.SPARK : POSE.WAND, melt: 0 },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
    draw(box) {
      const dd = box.data, lit = dd.mode === "sparkler";
      box.el.innerHTML = (lit ? `<div class="glow" style="width:70px;height:70px;left:${sp.w - 44}px;top:-24px"></div>` : "")
        + (dd.melt ? `<img class="sp" alt="" src="${S.splat.url}" width="${S.splat.w}" height="${S.splat.h}" style="left:${sp.w - 20}px;top:${sp.h - 5}px;transform:scaleX(${Math.min(1.6, 0.6 + dd.melt * 0.15).toFixed(2)})">` : "")
        + frameHtml(sp, dd.frame, "kid");
      if (lit) run.fx(box.el.querySelector(".kid img"), [{ transform: `translateX(${-POSE.SPARK * sp.w}px)` }, { transform: `translateX(${-(POSE.SPARK + 2) * sp.w}px)` }], { duration: 260, easing: "steps(2)", iterations: Infinity });
    },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-26px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "cubic-bezier(.4,1.6,.6,1)" }),
  });
}
const boyBox = (d) => (d && !d.dead && DECOR.state === "shown" ? d.boxes.values().next().value || null : null);
function boyPose(d, f) {
  const box = boyBox(d);
  d.data.frame = f;
  if (box) showFrame(box, ".kid", sprites()[`poser-${box.ctx ? weatherOf(box.ctx).outfit : "summer"}`], f);
}
// Cards whose bottom edge a bubble rising from (x, y) to height y1 would
// touch first: it pops there.
function popAt(cards, x, y, y1) {
  let best = y1;
  for (const c of cards) {
    const b = c.top + (c.height || 0);
    if (x >= c.l && x <= c.r && b < y - 8 && b > best) best = b;
  }
  return best;
}
// One soap bubble from the wand: it drifts up (sideways in the wind) with a
// wobble and pops on a card's bottom edge or in the air. In the cold it
// freezes into a little sphere that falls back onto the card and rolls.
function bubble(run, d, w, x, y, cardTop) {
  const S = sprites(), sp = w.freeze ? S.frozen : S.bubble, el = document.createElement("div");
  el.className = "db";
  el.style.cssText = `left:0;top:0;width:${sp.w}px;height:${sp.h}px;overflow:hidden`;
  el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}">`;
  d.g.appendChild(el);
  if (sp.n > 1) run.loop(el.firstChild, sp.w, 700, 2);
  const at = (X, Y, extra = "") => ({ transform: `translate(${Math.round(X - sp.w / 2)}px,${Math.round(Y - sp.h / 2)}px)${extra}` });
  let kf, ms, end;
  if (w.freeze) {
    const up = 26 + Math.random() * 30, dx = 14 + Math.random() * 18, roll = 30 + Math.random() * 50, floor = cardTop - sp.h / 2 + 1;
    kf = [at(x, y), { ...at(x + dx * 0.5, y - up), offset: 0.3 }, { ...at(x + dx, floor), offset: 0.55 }, { ...at(x + dx + roll * 0.8, floor, " rotate(300deg)"), offset: 0.9 }, { ...at(x + dx + roll, floor, " rotate(380deg)"), opacity: 0 }];
    ms = 3600;
  } else {
    const rise = 90 + Math.random() * 150, drift = (w.wind ? 140 + Math.random() * 120 : 20 + Math.random() * 70) * (Math.random() < 0.8 ? 1 : -1);
    const y1 = Math.max(KEEP.y + sp.h / 2, popAt(DECOR.cards, x + drift * 0.6, y, y - rise)); // never up into the weather strip or the header (the keep-clear zone)
    end = { x: x + drift, y: y1 };
    kf = Array.from({ length: 7 }, (_, k) => { const t = k / 6; return at(x + drift * t + Math.sin(t * 9) * 6, y + (y1 - y) * t); });
    ms = (w.wind ? 2000 : 3200) + Math.random() * 1400;
  }
  run.fx(el, kf, { duration: ms, easing: w.freeze ? "linear" : "ease-out", fill: "forwards" }).finished.then(() => {
    if (end && el.isConnected && !d.dead) puff(run, end.x, end.y, { parent: d.g, n: 6, spread: 16, colour: "#dff6ff", ms: 380 });
    el.remove();
  }, () => el.remove());
}
// The boy's loop for the whole window: bubbles (a breath, two or three
// bubbles), or the ice cream (licks; drips and a growing splat when hot and
// still), or the sparkler (sparks).
async function boyLoop(run, d, w) {
  while (!run.dead && !d.dead) {
    const box = boyBox(d), mode = d.data.mode;
    if (box && mode === "bubbles") {
      boyPose(d, POSE.BLOW);
      if (!(await run.sleep(420))) return;
      const b = boyBox(d);
      if (b) for (let k = 0; k < 2 + Math.floor(Math.random() * 2); k++) run.later(k * 160, () => { const bb = boyBox(d); if (bb) bubble(run, d, w, bb.x + 30, bb.y + 12, bb.y + bb.h - 2); });
      if (!(await run.sleep(300))) return;
      boyPose(d, POSE.WAND);
      if (!(await run.sleep(900 + Math.random() * 700))) return;
    } else if (box && mode === "ice") {
      boyPose(d, POSE.LICK);
      if (!(await run.sleep(380))) return;
      boyPose(d, POSE.ICE);
      const b = boyBox(d);
      if (b && w.melt) {
        const x = b.x + 24, y0 = b.y + 18, y1 = b.y + b.h - 3, drip = document.createElement("div");
        drip.className = "pt";
        drip.style.background = IJ_PAL.j;
        d.g.appendChild(drip);
        run.fx(drip, [{ transform: `translate(${x}px,${y0}px)` }, { transform: `translate(${x}px,${y1}px)` }], { duration: 520, easing: "ease-in", fill: "forwards" }).finished.then(() => {
          drip.remove();
          if (d.dead || !boyBox(d)) return;
          d.data.melt++;
          DECOR.redraw(d);
        }, () => drip.remove());
      }
      if (!(await run.sleep(w.melt ? 900 : 1300))) return;
    } else if (box && mode === "sparkler") {
      for (let k = 0; k < 3; k++) puff(run, box.x + 31, box.y + 12, { parent: d.g, n: 4, spread: 22, colour: k % 2 ? "#fff1b0" : "#ffd23f", ms: 360 });
      if (!(await run.sleep(300))) return;
    } else if (!(await run.sleep(400))) return;
  }
}
// Fireflies over a few cards at night: soft green-yellow lights that drift and blink.
function firefliesFor(run, cards) {
  const els = upperCards(cards).slice(0, 3).map((c) => c.el);
  return run.decorate({
    id: "fireflies", zone: "top", h: 46, inset: 10, sink: 0,
    data: { els },
    pick: (list, d) => list.filter((c) => d.data.els.includes(c.el)),
    draw(box) {
      box.el.innerHTML = "";
      for (let k = 0; k < 3; k++) {
        const f = document.createElement("div"), x = 10 + Math.random() * (box.w - 20), y = 6 + Math.random() * 30;
        f.className = "pt";
        f.style.cssText = `background:#efff8a;box-shadow:0 0 5px 2px rgba(220,255,120,.65);transform:translate(${x}px,${y}px)`;
        box.el.appendChild(f);
        const dx = (Math.random() - 0.5) * 40, dy = (Math.random() - 0.5) * 16;
        run.fx(f, [{ transform: `translate(${x}px,${y}px)`, opacity: 0.2 }, { transform: `translate(${x + dx}px,${y + dy}px)`, opacity: 1, offset: 0.5 }, { transform: `translate(${x}px,${y}px)`, opacity: 0.2 }], { duration: 2600 + Math.random() * 2000, iterations: Infinity, easing: "ease-in-out" });
      }
    },
  });
}
// Puddles on a few cards in the rain (they ripple); the hopscotch girl
// jumps into them. data.spots = [{ el, frac }].
function puddlesFor(run, spots) {
  const sp = sprites().puddle;
  return run.decorate({
    id: "puddles", zone: "top", h: sp.h, inset: 0, sink: 3,
    data: { spots },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      box.el.innerHTML = box.data.spots.filter((s) => s.el === box.card.el).map((s) => {
        const left = Math.round(Math.max(14, Math.min(box.w - sp.w - 14, s.frac * box.w - sp.w / 2)));
        s.x = box.x + left + sp.w / 2;
        return frameHtml(sp, 0, "pd", `left:${left}px`);
      }).join("");
      box.el.querySelectorAll(".pd img").forEach((img, k) => run.fx(img, [{ transform: "translateX(0)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: 900 + k * 130, easing: "steps(2)", iterations: Infinity }));
    },
    grow: (box) => box.el.querySelectorAll(".pd").forEach((el) => run.fx(el, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 1200, easing: "ease-out" })),
  });
}
// The storm: the three children shelter under a card's bottom edge, the
// kite rolled up with them; they peek out now and then.
function shelterCard(cards) {
  const U = upperCards(cards);
  let best = null, gap = -1;
  for (const c of U) {
    const b = c.top + (c.height || 0);
    if (b > innerHeight - 30) continue;
    const below = cards.filter((k) => k !== c && k.top >= b - 2 && k.l < c.r - 40 && k.r > c.l + 40).reduce((m, k) => Math.min(m, k.top - b), 1e4);
    if (below > gap) { gap = below; best = c; }
  }
  return best;
}
function shelterFor(run, w) {
  const all = DECOR.forPass(run.owner), c = all.length >= 2 ? shelterCard(all) : null;
  if (!c) return null;
  const sp = sprites()[`huddle-${w.outfit}`];
  return run.decorate({
    id: "shelter", zone: "bottom", h: sp.h, inset: 0, sink: -1,
    data: { el: c.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const left = Math.round(Math.max(8, box.w * 0.3 - sp.w / 2));
      box.el.innerHTML = `<img class="hd" alt="" src="${sp.url}" width="${sp.w}" height="${sp.h}" style="left:${left}px;transform-origin:50% 0">`;
    },
    grow: (box) => run.fx(box.el.firstChild, [{ transform: "translateY(-12px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 450, easing: "ease-out" }),
  });
}

// ---- the kite on the kite girl: a rig in her mirrored layer (it turns with
// her), pivoting at her front hand. Modes: drag (bumping on the ground
// behind her), hop (drag, lifting for a moment now and then), fly / soar /
// droop (high on its string, swaying), reeled / carry (rolled up on her back).
const HAND = [23, 21]; // px in the girl's sprite box (front hand)
function rig(run, el, mode, w) {
  const S = sprites(), k = S.kite, wrap = document.createElement("div");
  wrap.className = "kr";
  wrap.style.cssText = `position:absolute;left:0;top:0;width:${el.style.width};height:${el.style.height};transform-origin:${HAND[0]}px ${HAND[1]}px`;
  el.fl.insertBefore(wrap, el.fr);
  const img = (sp, x, y, extra = "") => `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="left:${x}px;top:${y}px;${extra}">`;
  const tailSp = w.lit ? S.tailLit : S.tail, fade = w.fog ? "opacity:.1;" : "";
  // flying: string from the hand up to the bridle, the kite, its tail
  const sx = HAND[0] - (S.stringFly.w - 1), sy = HAND[1] - (S.stringFly.h - 1), bx = sx + 1, by = sy + 1;
  const kx = bx - 15, ky = by - 15, tx = kx + 15 - 9, ty = ky + 27 - 3;
  const fly = `<div class="kf">${img(S.stringFly, sx, sy)}`
    + (w.lit ? `<div class="glow" style="width:64px;height:64px;left:${bx - 32}px;top:${by - 32}px"></div>` : "")
    + `<div class="tl" style="position:absolute;left:${tx}px;top:${ty}px;width:${tailSp.w}px;height:${tailSp.h}px;overflow:hidden;${fade}">${img(tailSp, 0, 0)}</div>`
    + `<div class="kk" style="position:absolute;left:${kx}px;top:${ky}px;width:${k.w}px;height:${k.h}px;transform-origin:15px 15px;${fade}">${img(k, 0, 0)}</div></div>`;
  if (mode === "fly" || mode === "soar" || mode === "droop") {
    wrap.innerHTML = fly;
    const base = mode === "soar" ? 14 : mode === "droop" ? -34 : 0, sw = mode === "soar" ? 9 : mode === "droop" ? 2 : 5;
    // how high the swinging kite reaches above her frame (the keep-clear rule, core/40-cards.js)
    let top = 0;
    for (const a of [base - sw, base, base + sw]) for (const [x, y] of [[kx, ky], [kx + k.w, ky], [kx, ky + k.h], [kx + k.w, ky + k.h]]) {
      const r = (a * Math.PI) / 180, dx = x - HAND[0], dy = y - HAND[1];
      top = Math.min(top, HAND[1] + dx * Math.sin(r) + dy * Math.cos(r) - 4);
    }
    el.dataset.sfReach = String(Math.ceil(-top));
    run.fx(wrap, [{ transform: `rotate(${base - sw}deg)` }, { transform: `rotate(${base + sw}deg)` }, { transform: `rotate(${base - sw}deg)` }], { duration: mode === "soar" ? 1300 : mode === "droop" ? 3800 : 2400, iterations: Infinity, easing: "ease-in-out" });
    run.fx(wrap.querySelector(".kk"), [{ transform: "rotate(-7deg)" }, { transform: "rotate(7deg)" }, { transform: "rotate(-7deg)" }], { duration: mode === "soar" ? 700 : 1700, iterations: Infinity, easing: "ease-in-out" });
    run.loop(wrap.querySelector(".tl img"), tailSp.w, mode === "soar" ? 300 : 650, 2);
    return wrap;
  }
  if (mode === "drag" || mode === "hop") {
    // dragged: a short sagging string back to the kite tumbling on the ground, its tail flat behind
    const ex = HAND[0] - (S.stringDrag.w - 1), gx = ex + 1, gy = HAND[1] + 2;
    wrap.innerHTML = `<div class="kd">${img(S.stringDrag, ex, HAND[1] - 1)}${img(S.tailFlat, gx - 15 - S.tailFlat.w + 6, 28)}`
      + `<div class="lift" style="position:absolute;left:${gx - 15}px;top:${gy - 15}px;width:${k.w}px;height:${k.h}px"><div class="kk" style="position:absolute;inset:0;transform:rotate(-45deg);transform-origin:15px 15px">${img(k, 0, 0)}</div></div></div>`
      + `<div class="kf" style="opacity:0">${img(S.stringFly, sx, sy)}</div>`;
    const kk = wrap.querySelector(".kk");
    run.fx(kk, [{ transform: "rotate(-45deg) translateY(0)" }, { transform: "rotate(-30deg) translateY(-5px)", offset: 0.35 }, { transform: "rotate(-52deg) translateY(0)", offset: 0.7 }, { transform: "rotate(-45deg) translateY(0)" }], { duration: 430, iterations: Infinity });
    return wrap;
  }
  // reeled in / carried: rolled up on her back
  wrap.innerHTML = `<div class="kk" style="position:absolute;left:-8px;top:-2px;width:${k.w}px;height:${k.h}px;transform:rotate(-24deg)">${img(k, 0, 0)}</div>`;
  return wrap;
}
// The kite hops into the air for a moment and flops back (the second lead-up day).
function liftKite(run, wrap) {
  const lift = wrap && wrap.querySelector(".lift");
  if (!lift || !lift.isConnected) return;
  const ms = 1700, dx = -20, dy = -64;
  run.fx(lift, [{ transform: "translate(0,0)" }, { transform: `translate(${dx * 0.7}px,${dy}px)`, offset: 0.42 }, { transform: `translate(${dx}px,${dy + 6}px)`, offset: 0.6 }, { transform: "translate(0,0)", offset: 0.92 }, { transform: "translate(0,0)" }], { duration: ms, easing: "ease-in-out" });
  run.fx(lift.firstChild, [{ transform: "rotate(-45deg)" }, { transform: "rotate(0deg)", offset: 0.42 }, { transform: "rotate(10deg)", offset: 0.6 }, { transform: "rotate(-80deg)", offset: 0.92 }, { transform: "rotate(-45deg)" }], { duration: ms, easing: "ease-in-out", composite: "replace" });
  const str = wrap.querySelector(".kd > img"), flyStr = wrap.querySelector(".kf");
  run.fx(str, [{ opacity: 1 }, { opacity: 0, offset: 0.2 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }], { duration: ms });
  run.fx(flyStr, [{ opacity: 0 }, { opacity: 0, offset: 0.3 }, { opacity: 1, offset: 0.45 }, { opacity: 1, offset: 0.6 }, { opacity: 0, offset: 0.75 }, { opacity: 0 }], { duration: ms });
}

// ---- a visit to one card (the hopscotch, the puddles, fetching the kite):
// drop onto card c from above at the side the child enters from, run the
// script, then jump off the screen. Same rules as cardPass: card-tied, a
// scroll / resize / dialog ends it with a hop-out (run.halt cancels the
// running move; we look at run.halted after every step). PROMOTE candidate.
async function visit(run, o) {
  const c = o.card, sp = o.sprite, w = sp.w, h = sp.h, el = run.actor(sp, o.name);
  el.dataset.sfTied = "";
  if (o.dress) o.dress(el);
  const strips = el.querySelectorAll("img.st");
  const y = c.top - (c.cap ? 2 : 0);
  let x = o.side > 0 ? c.l + 16 : c.r - 16, d = o.side, walk = [];
  const at = (X, Y) => ({ transform: `translate(${Math.round(X - w / 2)}px,${Math.round(Y - h + 2)}px)` });
  const pose = (frame, dir = d) => {
    walk.forEach((a) => a.cancel());
    walk = [];
    d = dir;
    el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    strips.forEach((img) => { if (frame < 0) walk.push(run.loop(img, w, o.cycle || 480, 4)); else img.style.transform = `translateX(${-frame * w}px)`; });
  };
  const live = () => !run.halted && !run.dead;
  const squash = () => run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
  const V = {
    el, card: c, y,
    get x() { return x; },
    get d() { return d; },
    pose,
    squash,
    walkTo: async (x1, speed = o.speed || 70) => {
      const dir = Math.sign(x1 - x) || d, ms = (Math.abs(x1 - x) / speed) * 1000;
      if (ms < 30) return live();
      pose(-1, dir);
      const ok = await run.move(el, [at(x, y), at(x1, y)], ms);
      x = x1;
      pose(STAND, dir);
      return ok && live();
    },
    hop: async (x1, lift = 14, ms = 420) => {
      pose(JUMP, Math.sign(x1 - x) || d);
      const x0 = x, kf = Array.from({ length: 7 }, (_, i) => { const t = i / 6; return at(x0 + (x1 - x0) * t, y - lift * 4 * t * (1 - t)); });
      const ok = await run.move(el, kf, ms, "linear");
      x = x1;
      if (ok) { squash(); pose(STAND); }
      return ok && live();
    },
    wait: async (ms) => {
      for (let t = 0; t < ms; t += 80) if (!(await run.sleep(Math.min(80, ms - t))) || !live()) return false;
      return true;
    },
  };
  run.halted = false;
  run.tied = true;
  try {
    pose(JUMP, d);
    let ok = await run.move(el, [at(x, -8), at(x, y)], Math.min(1000, 450 + y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok && live()) { squash(); pose(STAND); ok = await o.script(V); }
    if (ok && live()) {
      const vw = innerWidth, kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8, X = x + ((d > 0 ? vw + w : -w) - x) * t; return at(X, y + 100 * t - 90 * 4 * t * (1 - t)); });
      pose(JUMP, d);
      ok = await run.move(el, kf, Math.min(1400, 420 + Math.abs(kf.length) * 90));
    }
    if (run.halted && !run.dead) {
      pose(JUMP, d);
      await run.move(el, hopOut(el), 350, "ease-out");
    }
    return ok;
  } finally {
    walk.forEach((a) => a.cancel());
    run.tied = false;
    el.remove();
  }
}

// ---- the beats
const side = (run) => (run.ijSide = -(run.ijSide || -1));
const kidSprite = (who, w) => sprites()[`${who}-${w.outfit}`];
function lookOf(ctx, w) {
  const look = LOOKS.of(ctx);
  if (w.wind) look.hurry = true; // the kite pulls her along
  if (look.acc === "snow" || look.acc === "shades") look.acc = null; // the children have their own looks
  if (w.storm) look.acc = null; // she holds the kite, the hood is up: no umbrella in the gusts
  return look;
}
// The kite girl along the cards.
async function kitePass(run, ctx, p) {
  const w = p.w, look = lookOf(ctx, w);
  let wrap = null;
  const pass = cardPass(run, {
    sprite: kidSprite("kite", w), name: "kite-girl", side: side(run), look, speed: p.kite === "drag" || p.kite === "hop" ? 84 : 74,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: [6, -14], glow: p.kite === "none" ? 80 : 0 });
      if (p.kite && p.kite !== "none") wrap = rig(run, el, p.kite, w);
    },
  });
  if (p.kite === "hop") {
    // a lift now and then (more often in the wind)
    for (const t of w.wind ? [1800, 4200, 6800] : [2600, 6200]) run.later(t, () => { if (!run.halted && wrap && wrap.isConnected) liftKite(run, wrap); });
  }
  return pass;
}
// The hopscotch girl: hops along the hopscotch squares and back; in the rain
// she jumps from puddle to puddle in her boots, under her umbrella.
async function hopVisit(run, ctx, p) {
  const w = p.w, look = lookOf(ctx, w), sd = side(run);
  const fallback = () => cardPass(run, { sprite: kidSprite("hop", w), name: "hop-girl", side: sd, look, dress: (el) => LOOKS.dress(run, el, look, { umbrella: [6, -14], glow: 80 }) });
  const dress = (el) => LOOKS.dress(run, el, look, { umbrella: [6, -14], glow: 80 });
  if (w.puddles) {
    const pd = run.ijPuddles, spots = pd && !pd.dead ? pd.data.spots : [];
    const el = spots.length && spots[0].el, c = el && cardOf(run, el);
    if (!c || spots[0].x == null) return fallback();
    const xs = spots.filter((s) => s.el === el && s.x != null).map((s) => s.x).sort((a, b) => a - b);
    return visit(run, {
      sprite: kidSprite("hop", w), name: "hop-girl", card: c, side: 1, dress,
      script: async (V) => {
        for (const px of xs) {
          if (!(await V.walkTo(px - 22))) return false;
          if (!(await V.hop(px, 18, 480))) return false;
          puff(run, px, V.y - 2, { n: 12, spread: 46, colour: "#8fd0ff", ms: 520 });
          if (!(await V.wait(380))) return false;
          V.pose(CHEER);
          if (!(await V.wait(300))) return false;
        }
        return V.walkTo(Math.min(c.r - 16, V.x + 30));
      },
    });
  }
  const ch = run.ijChalk, spot = ch && !ch.dead && !ch.data.washed && ch.data.spots.find((s) => s.kind === "hopscotch");
  const c = spot && spot.x != null && cardOf(run, spot.el);
  if (!c) return fallback();
  const xs = HOP_SQUARES.map((a) => spot.x + a * 2);
  return visit(run, {
    sprite: kidSprite("hop", w), name: "hop-girl", card: c, side: 1, dress,
    script: async (V) => {
      if (!(await V.walkTo(xs[0] - 20))) return false;
      if (!(await V.wait(350))) return false;
      const dust = (x) => puff(run, x, V.y - 1, { n: 4, spread: 14, colour: IJ_PAL[3], ms: 360 });
      for (const x of xs) { if (!(await V.hop(x, 12, 360))) return false; dust(x); }
      V.pose(JUMP, -V.d); // turn round on the last square
      if (!(await V.hop(xs[xs.length - 1], 16, 360))) return false;
      for (const x of xs.slice(0, -1).reverse()) { if (!(await V.hop(x, 12, 360))) return false; dust(x); }
      V.pose(CHEER);
      if (!(await V.wait(600))) return false;
      V.pose(STAND, 1);
      return true;
    },
  });
}
// The scooter ride (the afterglow).
function scooterPass(run, ctx, p) {
  const w = p.w, look = lookOf(ctx, w);
  look.acc = null; // both hands on the bar
  return cardPass(run, { sprite: sprites()[`scooter-${w.outfit}`], name: "scooter", side: side(run), look, speed: 118, cycle: 640, dress: (el) => LOOKS.dress(run, el, look, { glow: 90 }) });
}
// The last day: the kite girl comes back for her kite, picks it up, cheers.
async function fetchVisit(run, ctx, p) {
  const st = run.ijStuck, w = p.w, look = lookOf(ctx, w);
  const box = st && !st.dead && !st.data.taken ? st.boxes.values().next().value : null, c = box && cardOf(run, st.data.el);
  if (!c) return kitePass(run, ctx, { ...p, kite: "none" });
  const kx = box.x + box.w / 2;
  const ok = await visit(run, {
    sprite: kidSprite("kite", w), name: "kite-girl", card: c, side: 1, speed: 80,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [6, -14], glow: 80 }),
    script: async (V) => {
      if (!(await V.walkTo(Math.max(c.l + 18, kx - 26)))) return false;
      if (!(await V.wait(500))) return false;
      st.data.taken = true;
      DECOR.redraw(st);
      rig(run, V.el, "carry", w);
      puff(run, kx, V.y - 10, { n: 8, spread: 30, colour: "#fff3b0" });
      V.pose(CHEER);
      if (!(await V.hop(V.x, 14, 380))) return false;
      V.pose(CHEER);
      if (!(await V.hop(V.x, 14, 380))) return false;
      return V.wait(400);
    },
  });
  if (ok) run.ijFetched = true;
  return ok;
}
// A storm sequence without a pass: they peek out from their shelter.
async function rest(run) {
  const d = run.ijShelter;
  for (let k = 0; k < 3; k++) {
    if (d && !d.dead) for (const box of d.boxes.values()) run.fx(box.el.firstChild, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 500, easing: "ease-out" });
    if (!(await run.sleep(2600))) return false;
  }
  return true;
}

// The decorations of the window, made on its first sequence.
function setScene(run, p) {
  if (run.ijScene) return;
  run.ijScene = true;
  const all = DECOR.forPass(run.owner), K = all.length >= 2 ? cast(all) : null, w = p.w;
  if (!K) return;
  const spots = K.chalk.filter((s) => p.chalk.includes(s.kind));
  if (spots.length) {
    run.ijChalk = chalkFor(run, spots, p);
    if (w.wash) washChalk(run, run.ijChalk);
  }
  if (w.puddles) {
    const U = upperCards(all), pc = (K.hop && U.find((c) => c.el === K.hop)) || U[0];
    run.ijPuddles = puddlesFor(run, [{ el: pc.el, frac: 0.3 }, { el: pc.el, frac: 0.72 }, ...U.filter((c) => c !== pc).slice(0, 2).map((c) => ({ el: c.el, frac: 0.55 }))]);
  }
  if (p.balloons) run.ijBalloons = balloonsFor(run, K.balloons, w);
  if (p.part === "day" && w.boy) {
    run.ijBoy = boyFor(run, K.boy, w, w.boy === "sparkler" ? "sparkler" : "bubbles");
    boyLoop(run, run.ijBoy, w);
  }
  if (p.caught) run.ijCaught = caughtFor(run, K.caught, p.caught, w);
  if (p.stuck) run.ijStuck = stuckFor(run, K.stuck, w);
  if (w.fireflies) run.ijFlies = firefliesFor(run, all);
}

// ---- one sequence
async function ziuaCopilului(run, ctx) {
  const p = plan(ctx);
  run.ijPass = (run.ijPass || 0) + 1;
  if (!(await run.settle(1500))) return;
  setScene(run, p);
  // the boy: bubbles, and an ice cream every other sequence in the heat
  const boy = run.ijBoy;
  if (boy && !boy.dead && boy.data.mode !== "sparkler") boy.data.mode = p.w.ice && run.ijPass % 2 === 0 ? "ice" : "bubbles";
  let beat = p.show[(run.ijPass - 1) % p.show.length];
  if (beat === "fetch" && run.ijFetched) beat = "scooter";
  if (beat === "kite") await kitePass(run, ctx, p);
  else if (beat === "hop") await hopVisit(run, ctx, p);
  else if (beat === "scooter") await scooterPass(run, ctx, p);
  else if (beat === "fetch") await fetchVisit(run, ctx, p);
  else await rest(run);
  if (p.w.shelter && !run.ijShelter && !run.dead) run.ijShelter = shelterFor(run, p.w);
  await run.sleep(1500);
}

defineSeason({
  id: "unu-iunie",
  name: "1 Iunie",
  date: DATE.fixed(6, 1),
  // Pentecost Monday (Rusalii, two main days) can fall on 1 June, e.g. in
  // 2026: by the overlap rule this one-day holiday keeps its day, Rusalii its
  // Sunday.
  parts: { lead: { days: 2 }, after: { days: 2 } },
  play: ziuaCopilului,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", temperature: 22, phase: "afternoon" },
    actor: { name: "the kite girl", select: '[data-sf-actor="kite-girl"]' },
    decor: { name: "balloons", id: "balloons", min: 1 },
  },
  internals: {
    ART, sprites, IJ_PAL, KID_UP, kid, KIDS, OUTFITS, kidFrames, scooter, poser, POSE, huddle, KITE, KITE_BRIDLE, TAIL, TAIL_LIT, TAIL_FLAT,
    STRING_FLY, STRING_DRAG, BALLOON, BALLOON_SOFT, BALLOON_LIMP, BALLOON_COLOURS, BUBBLE, FROZEN, CHALK, CHALK_KINDS, HOPSCOTCH, HOP_SQUARES, DIGITS, PUDDLE,
    weatherOf, plan, cast, upperCards, popAt, shelterCard, line, STAND, CHEER, JUMP, LEAD_CHALK,
  },
});
} // end of the show's own code
}
