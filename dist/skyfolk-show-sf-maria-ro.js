// Skyfolk 0.3.5, show file "sf-maria-ro": built from src/seasons/sf-maria-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "sf-maria-ro";
export const helpers = ["church","route","sea"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, SEASONS, SF, actorNamed, blank, blankFirst, bob, cardPass, cast, castPass, cruise, defineSeason, evening, flyby, follow, fr, frameHtml, grid, imgHtml, keepChoice, keepClear, lazyArt, line, onLeg, out, plainCross, px, roofSnow, route, routeVia, seaOn, settleIn, sharedArt, shown, smallHours, snowTop, stamp, steadyGlowHtml, stretchLeg, sweat, windOf } = K;
{ // the show's own code
// sf-maria-ro: Sfânta Maria and Ziua Marinei, 13–17 Aug (lead-up 13–14: pilgrims walk over the cards to a small white monastery and go in at its gate, lanterns from dusk, and on the eve they set candles in a sand tray by the gate; signal-flag bunting goes up, a paper boat on a card; the day 15 Aug: a brig dressed in signal flags sails along the bottom of the screen with gulls, sailors wave, climb a card edge and play tug-of-war, a man changes his straw hat for the fur cap at a hat post, flowers and grapes on a card; at dusk the walkers lay flowers, set their candles by the monastery gate and the ship passes far off with lit portholes; afterglow 16–17: the bunting comes down, swallows gather on a wire, the walkers come out of the monastery and go home)
//
// 15 August is two feasts in one: Adormirea Maicii Domnului ("Sfânta Maria
// Mare"), one of the great days of the Romanian year, and Ziua Marinei, Navy
// Day on the Black Sea coast. The sacred side is the pilgrimage as people
// keep it: walkers with bundles, flowers, a basket of grapes and, after
// dark, a lantern, going on foot to a monastery (a small white one with a
// shingle roof stands on the card farthest along their way), and on the eve
// and the evening of the feast each one sets a small steady candle in the
// sand tray by its gate.
// The feast is the Dormition, a death: so there is no image of the Virgin,
// no bier, no clergy and no service; the walkers go in at the gate and what
// happens inside is not shown. The monastery carries the small plain cross
// on its bell tower, as every church in the shows does, and no picture; the
// sources for the walk name the monastery and the candles only, so nothing
// else of the pilgrimage is drawn (no wayside shrine). The signal flags are
// chosen without crosses. The festive side
// belongs to the sailors and the ship.
//
//   lead  (13–14 Aug)  pilgrims set out, always walking the same way (left to
//                      right): one or two on the first day, two or three on the
//                      second. They walk to the monastery's card and go in at
//                      the gate; on the eve (14 Aug) at dusk and night each
//                      first sets a candle in the tray. Signal-flag bunting on
//                      2 cards, then on 4; a paper boat sits on a card.
//   day   (15 Aug)     by day: a brig with white sails and a line of signal
//                      flags glides along a ribbon of waves at the bottom of
//                      the screen, gulls following; on the cards a sailor waves
//                      at it, or climbs a card edge like a mast, or two sailors
//                      play tug-of-war across the gap between two cards.
//                      In between a man walks up to a wooden hat post on a
//                      card, hangs his straw hat on it and puts on the fur cap
//                      that waited there.
//                      Bunting on up to 6 cards; flowers, basil and a basket of
//                      grapes on a card.
//                      At dusk and night, the quiet beat: the walkers cross
//                      slowly with lanterns, the last one lays flowers on a
//                      card, each sets a candle by the monastery gate and goes
//                      in, and the ship passes far off with lit portholes.
//                      In the evening the straw hat hangs on the post and the
//                      man walks in his cap.
//   after (16–17 Aug)  a sailor walks the cards and takes the bunting down card
//                      by card; the paper boat is still there; swallows gather on a wire on a card top
//                      (more of them on the second day, when they also take off
//                      together and settle again), and the walkers come out of
//                      the monastery gate and go home (right to left), the man
//                      in his cap.
// Weather: wind fills the sails (the ship is faster) and makes the flags
// stream; calm heat leaves the sails slack and a rowing boat tows the ship;
// a storm reefs the sails, the ship heels and pitches, the sailor holds on;
// rain puts the sailors in oilskins and the walkers under umbrellas, and the
// candles go into small glass jars; fog hides the ship (only its ripples
// show), dims the monastery, and a lighthouse on a card sweeps a slow, soft
// beam; night lights the portholes, the lanterns and the monastery's small
// windows; cold (in August that is the southern hemisphere) puts the sailors
// in pea coats, and snow gives caps on the cards, snow on the hats and on the
// monastery's roofs. The candles burn steady: a pixel of
// each flame flickers, nothing more.

// ---- art
const SM_PAL = {
  ...PAL,
  c: "#f6f6f2", m: "#f6f6f2", x: "#1d2f5e", N: "#22335f", G: "#1d2f5e", // sailor: cap, light stripe, dark stripe / band, trousers, button (= stripe)
  t: "#e8c870", T: "#b8913e", // straw
  p: "#e8609a", P: "#9a6ad0", V: "#6b3a8c", E: "#2f7a3a", // flowers, lilac, grapes, basil
  C: "#d8ceb0", h: "#7a4a28", H: "#4e2e18", j: "#2e3a4a", L: "#ffd86a", // sail shade, hull, portholes, lamp
  q: "#3d78ad", z: "#8cc4ea", Q: "#2c5f8f", // the sea
  W: "#f4f1e8", S: "#d4cdbd", f: "#8a7562", F: "#5e4d3e", Y: "#dcc48e", I: "#f3ead0", R: "#ff9a3c", M: "#2a211c", O: "#5b4a3d", // monastery walls, shingles, sand, wax, flame; the fur cap and its curls
};
const OILSKIN = { ...SM_PAL, c: "#f2c230", m: "#f2c230", x: "#d39b16", N: "#d39b16", G: "#d39b16" };
const PEACOAT = { ...SM_PAL, m: "#24345e", x: "#24345e", G: "#e0b040" };
const NIGHT = { ...SM_PAL, j: "#ffd86a" }; // lit portholes
const SEA_NIGHT = { ...SM_PAL, q: "#1d3557", z: "#3c5f86", Q: "#142640", n: "#9fb4cc" };
const SEA_FOG = { ...SM_PAL, q: "#8fa6b8", z: "#c3d0da", Q: "#7b93a6", n: "#e4eaef" };
const BLK = (w) => ".".repeat(w);
const B12 = BLK(12), B10 = BLK(10);

// A walker's six frames for cardPass / the cast: four steps (the body bobs a
// pixel on the passing step), a jump (feet tucked) and a slip (feet wide).
const walker = (body, L, blank) => [
  [blank, ...body, ...L.A], [...body, ...L.B, blank], [blank, ...body, ...L.C], [...body, ...L.B, blank],
  [...body, ...L.tuck, blank], [blank, ...body, ...L.wide],
];

// The walkers, in profile facing right (12 × 20; the child 10 × 16).
// The woman: red kerchief, embroidered white blouse, dark skirt; flowers held
// in front (they are laid down at night: WOMAN0 is without them).
const WOMAN_BODY = [
  "....rrrr....", "...rrrrrr...", "...rrssss...", "...rrssks...", "...rrssss...", "....rsss..p.",
  "...nnnnn.pyp", "..nnrnnnn.e.", "..nnnnnnnse.", "..nrnrnrn...", "..kkkkkkk...", "..krkkkrk...",
  "..kkkkkkk...", ".kkkkkkkkk..", ".krkkrkkrk..", ".nnnnnnnnn..",
];
const WOMAN_LEGS = {
  A: ["...s...s....", "..s.....s...", ".aa.....aa.."], B: ["....s.s.....", "....s.s.....", "...aa.aa...."],
  C: ["...s...s....", "...s....s...", "..aa....aa.."], tuck: ["...ss.ss....", "...aa.aa....", B12],
  wide: ["..s.....s...", ".s.......s..", "aa.......aa."],
};
const WOMAN = walker(WOMAN_BODY, WOMAN_LEGS, B12);
const WOMAN0 = walker(fr(WOMAN_BODY, { 5: "....rsss....", 6: "...nnnnn....", 7: "..nnrnnnn...", 8: "..nnnnnnns.." }), WOMAN_LEGS, B12);
// The man: straw hat, white shirt, woven bag (traistă) on his back, a walking
// stick. MAN0: bare-headed, between the hat and the cap; MAN_CAP: in the fur
// cap (from the evening of the feast on).
const MAN_BODY = [
  ".....tttt...", ".....aaaa...", "....tttttt..", ".....sssk...", ".....ssss...", "......ss....",
  "....nnnnn...", "...nnnnnnn..", "..rnnnnnnsb.", ".rrynnnnn.b.", ".ryrnnnnn.b.", ".rrraaaaa.b.",
  "....wwwww.b.", "....wwwww.b.", "....ww.ww.b.", "....ww.ww.b.",
];
const MAN_LEGS = {
  A: ["...w...w..b.", "..w.....w.b.", ".aa.....aab."], B: ["....w.w...b.", "....w.w...b.", "...aa.aa..b."],
  C: ["...w...w..b.", "...w....w.b.", "..aa....aab."], tuck: ["...ww.ww..b.", "...aa.aa..b.", B12],
  wide: ["..w.....w.b.", ".w.......wb.", "aa.......ab."],
};
// A seventh frame, REACH: the free arm up, at the hat post.
const REACH = 6;
const manOf = (head) => [
  ...walker(fr(MAN_BODY, head), MAN_LEGS, B12),
  [...fr(MAN_BODY, { ...head, 2: (head[2] || MAN_BODY[2]).slice(0, 10) + "s.", 3: ".....sssk.n.", 4: ".....ssss.n.", 5: "......ss.nn.", 6: "....nnnnnn.." }), ...MAN_LEGS.B, B12],
];
const MAN = manOf({});
const MAN0 = manOf({ 0: B12, 1: ".....aaa....", 2: "....aaaaa..." });
const MAN_CAP = manOf({ 0: "....MMMMM...", 1: "...MOMMMOM..", 2: "...MMMOMMM.." });
// The child: fair hair, blue shirt, a little basket of grapes on the arm.
const KID_BODY = [
  "...yyyy...", "..yyyyyy..", "..yyssss..", "..ysssks..", "...sssss..", "...uuuu.V.",
  "..uuuuuVVV", "..uuuuusll", "..uuuuu.ll", "..kkkkk...", "..kkkkk...", "...s..s...",
];
const KID_LEGS = {
  A: ["..s...s...", ".s.....s..", "aa.....aa."], B: ["...s.s....", "...s.s....", "..aa.aa..."],
  C: ["..s...s...", "..s....s..", ".aa....aa."], tuck: ["...ss.....", "..aa.aa...", B10],
  wide: [".s.....s..", "s.......s.", "a........a"],
};
const KID = walker(KID_BODY, KID_LEGS, B10);
const LANTERN = [".kk.", "kyyk", "kLLk", "kLLk", ".kk."];

// The sailor (12 × 20): white cap with a dark band and ribbon, striped shirt,
// bell-bottoms. Letters c/m/x/N/G are recoloured by the palette: stripes,
// oilskins (rain) or a pea coat with gold buttons (cold).
// Frames: 0–3 walk, 4 jump, 5 slip, 6–7 wave, 8–9 climb, 10–11 pull, 12 hold on.
const SAILOR_BODY = [
  "....cccc....", "...cccccc...", "..xxxxxxx...", ".x..sssss...", "....sssks...", "....sssss...",
  ".....sss....", "...xxxxxx...", "..mmmmmmmmm.", "..xxxxxxGxx.", "..mmmmmmm.s.", "..xxxxxxG...",
  "..NNNNNNN...", "..NNNNNNN...", "..NNN.NNN...", "..NNN.NNN...",
];
const SAILOR_LEGS = {
  A: ["..NN...NN...", ".NN.....NN..", ".kk.....kk.."], B: ["...NN.NN....", "...NN.NN....", "...kk.kk...."],
  C: ["..NN....NN..", "..NN.....NN.", "..kk.....kk."], tuck: ["..NN..NN....", "..kk..kk....", B12],
  wide: [".NN.....NN..", "NN.......NN.", "kk.......kk."],
};
const STAND = ["...NN.NN....", "...NN.NN....", "..kkk.kkk..."];
const ARM_UP = { 2: "..xxxxxxx.s.", 3: ".x..sssss.s.", 4: "....sssks.s.", 5: "....sssss.m.", 6: ".....sss.mm.", 7: "...xxxxxxm..", 8: "..mmmmmmmm..", 9: "..xxxxxxGx..", 10: "..mmmmmmm..." };
const WAVE_A = fr(SAILOR_BODY, { ...ARM_UP, 0: "....cccc..s.", 1: "...cccccc.s." });
const WAVE_B = fr(SAILOR_BODY, { ...ARM_UP, 0: "....cccc...s", 1: "...cccccc.s.", 2: "..xxxxxxx.s." });
const CLIMB_B = fr(SAILOR_BODY, { 3: ".x..sssss.s.", 4: "....sssks.s.", 5: "....sssss.m.", 6: ".....sss.mm.", 7: "...xxxxxxm..", 8: "..mmmmmmmm..", 9: "..xxxxxxGx..", 10: "..mmmmmmm..." });
const PULL = fr(SAILOR_BODY, { 8: "..mmmmmmmm..", 9: "..xxxxxxGxss", 10: "..mmmmmmm..." });
const SAILOR = [
  ...walker(SAILOR_BODY, SAILOR_LEGS, B12),
  [B12, ...WAVE_A, ...STAND], [B12, ...WAVE_B, ...STAND],
  [B12, ...WAVE_A, "...NNNN.....", ".....NNN....", "......kk...."], [B12, ...CLIMB_B, "...NN.NN....", "...NN..NNN..", "...kk...kk.."],
  [B12, ...PULL, ".NN....NN...", "NN......NN..", "kk.......kk."], [B12, ...PULL, "..NN...NN...", ".NN.....NN..", ".kk......kk."],
  [B12, B12, B12, B12, ...SAILOR_BODY.slice(0, 12), "..NNNNNNN...", ".NNN..NNNs..", "NN.....NNs..", "kk.....kks.."],
];
const SF = { walk: 4, jump: 4, slip: 5, wave: 6, climb: 8, pull: 10, hold: 12 };

// The brig, in profile facing right (46 × 30), built from a few parts: two
// masts with three square sails each, a jib and a spanker, a hull with a row
// of portholes, and the ship "dressed overall": a line of signal flags from
// the bowsprit over both mastheads to the stern. sails: full (wind: bellied),
// normal, slack (calm heat: hanging in folds), reef (storm: top sails furled).
// Frame 1: the flags flutter.
const SHIP_W = 46, SHIP_H = 30, MASTS = [16, 30];
const SHIP_FLAGS = ["r", "y", "u", "n", "r", "y", "k", "n", "u", "y"];
// The points of a line, every `every` steps (the flags along a stay).
function stepsOf(x0, y0, x1, y1, every) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)), out = [];
  for (let i = 0; i <= n; i += every) out.push([Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n)]);
  return out;
}
function brig(sails, f) {
  const g = grid(SHIP_W, SHIP_H);
  for (const m of MASTS) for (let y = 1; y <= 21; y++) px(g, m, y, "b");
  line(g, 38, 21, 45, 17, "b"); // bowsprit
  // the spanker, aft of the main mast (not in a storm)
  if (sails !== "reef") for (let y = 9; y <= 20; y++) {
    const a = 9 - Math.floor((y - 9) / 4) + (sails === "slack" ? Math.floor((y - 9) / 3) : 0);
    for (let x = a; x < MASTS[0]; x++) px(g, x, y, sails === "slack" ? ((x - a) % 3 === 1 ? "C" : "c") : x === a ? "C" : "c");
  }
  // the jib: a triangle from the fore masthead to the bowsprit
  const jib = sails === "reef" ? [[33, 14], [42, 18], [34, 20]] : sails === "slack" ? [[31, 5], [40, 19], [33, 20]] : [[31, 3], [44, 18], [33, 20]];
  const [[ax, ay], [bx, by], [cx, cy]] = jib, side = (px, py, x1, y1, x2, y2) => (px - x2) * (y1 - y2) - (x1 - x2) * (py - y2);
  for (let y = 0; y < 22; y++) for (let x = 30; x < SHIP_W; x++) {
    const d1 = side(x, y, ax, ay, bx, by), d2 = side(x, y, bx, by, cx, cy), d3 = side(x, y, cx, cy, ax, ay);
    if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) px(g, x, y, sails === "slack" && (x + y) % 3 === 0 ? "C" : "c");
  }
  // square sails: [from row, to row, half width] for each mast
  for (const m of MASTS) [[4, 7, 4], [10, 14, 5], [16, 20, 6]].forEach(([y0, y1, hw], k) => {
    for (let x = m - hw - 1; x <= m + hw + 1; x++) px(g, x, y0 - 1, "b"); // the yard
    if (sails === "reef" && k < 2) { for (let x = m - hw; x <= m + hw; x++) px(g, x, y0, "C"); return; } // furled
    const low = sails === "reef" ? y0 + 2 : y1;
    for (let y = y0; y <= low; y++) {
      const t = (y - y0) / Math.max(1, low - y0);
      let a = m - hw, b = m + hw;
      if (sails === "full") b += Math.round(1.6 * Math.sin(t * Math.PI)); // the belly, forward
      if (sails === "slack") { a += Math.round(t * 1.5); b -= Math.round(t * 1.5); }
      for (let x = a; x <= b; x++) px(g, x, y, sails === "slack" ? ((x - a) % 3 === 1 ? "C" : "c") : x === a || y === low ? "C" : "c");
    }
  });
  // the hull: [from, to, colour] per row from the deck down; portholes in the white band
  [[2, 40, "a"], [2, 41, "h"], [3, 41, "n"], [3, 40, "h"], [4, 39, "h"], [5, 37, "H"], [7, 35, "H"], [9, 32, "H"]].forEach(([a, b, ch], i) => {
    for (let x = a; x <= b; x++) px(g, x, 22 + i, ch);
  });
  for (let x = 7; x <= 37; x += 4) px(g, x, 24, "j");
  for (let x = 2; x <= 6; x++) px(g, x, 21, "a"); // the raised stern
  px(g, 2, 20, "j"); // the stern lamp
  // dressed overall: flags along bowsprit → fore masthead → main masthead → stern
  let k = 0;
  for (const [x0, y0, x1, y1] of [[45, 17, 30, 0], [30, 0, 16, 0], [16, 0, 2, 19]]) for (const [x, y] of stepsOf(x0, y0, x1, y1, 2)) {
    const ch = SHIP_FLAGS[k++ % SHIP_FLAGS.length];
    px(g, x, y + 1, ch);
    if (f === 0) px(g, x, y + 2, ch);
    else px(g, x - 1, y + 1, ch);
  }
  return out(g);
}
const SHIP = { full: [brig("full", 0), brig("full", 1)], normal: [brig("normal", 0), brig("normal", 1)], slack: [brig("slack", 0), brig("slack", 0)], reef: [brig("reef", 0), brig("reef", 1)] };

// The rowing boat that tows the ship in calm heat (26 × 9, facing right):
// the tow rope at the back, two rowers in striped shirts; frame 1: the oars back.
function rowboat(f) {
  const g = grid(26, 9);
  line(g, 0, 3, 6, 5, "b");
  line(g, 6, 5, 12, 5, "b");
  for (const x of [16, 21]) {
    px(g, x, 0, "c"); px(g, x + 1, 0, "c"); px(g, x, 1, "s"); px(g, x + 1, 1, "s");
    px(g, x, 2, "m"); px(g, x + 1, 2, "m"); px(g, x, 3, "x"); px(g, x + 1, 3, "x");
  }
  [[12, 25, "h"], [13, 24, "h"], [15, 22, "H"]].forEach(([a, b, ch], i) => { for (let x = a; x <= b; x++) px(g, x, 4 + i, ch); });
  for (const x of [16, 21]) for (const [ox, oy] of f ? [[-1, 3], [-2, 4], [-3, 5], [-4, 6], [-5, 7]] : [[2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]) px(g, x + ox, oy, "b");
  return out(g);
}
const ROWBOAT = [rowboat(0), rowboat(1)];
// Waves: a 16 × 8 tile repeated along the bottom of the screen (no outline).
const WAVES = [
  "......nn........", "....nnzzn.......", "..zzzzqqzz....zz", "zzqqqqqqqqzzzzqq",
  "qqqqqqqqqqqqqqqq", "qqqQqqqqqqqQqqqq", "QqqqqqqQqqqqqqQq", "qQqqqqqqqqQqqqqq",
];
const GULL = [["n.....n", ".n...n.", "..nnny.", "......."], [".......", "..nnny.", ".n...n.", "n.....n"]];
const SWALLOW = ["...xx.", "..xxxr", ".xxxnn", "xx.nn.", "x...k."];
const SWALLOW_FLY = [["x.....x", ".xx.xx.", "..xxxr.", "...n..."], [".......", "..xxxr.", ".xx.xx.", "x.....x"]];

// Small things on the cards.
const PAPER_BOAT = ["....n....", "...ngn...", "..nnggn..", "nnnnnnnnn", ".gnnnnng.", "..ggggg.."];
const BASKET = ["..VVe...", ".VVVVe..", "VVVVVVe.", "llbllbll", "lbllbllb", ".llbllb.", "..llll.."];
const BOUQUET = ["......pnp.", "eeeeeepyp.", "..eeeeppyp", "......pnp."];
const BASIL = [".P.P.", "PEPEP", "EEEEE", ".EEE.", "..e..", "..e..", "..e.."];
// The man's straw hat and fur cap as they sit on his head, and the hat post,
// a crossbar with a peg at each end: [the cap waits, both, the hat hangs].
const HAT = [".tttt.", ".aaaa.", "tttttt"], CAP = [".MMMMM.", "MOMMMOM", "MMMOMMM"];
const HAT_AT = 1, CAP_AT = 9; // their left column on the post
const POST_FRAME = { cap: 0, both: 1, hat: 2 };
const HAT_POST = (() => {
  const bare = [BLK(16), "...b........b...", "...b........b...", ".bbbbbbbbbbbbbb.", ...Array(14).fill(".......ba......."), "....aaaaaaaa...."];
  const cap = stamp(bare, CAP, CAP_AT, 0);
  return [cap, stamp(cap, HAT, HAT_AT, 0), stamp(bare, HAT, HAT_AT, 0)];
})();
const LIGHTHOUSE = [
  "...kk...", "..kLLk..", "..kLLk..", ".kkkkkk.", "..nnnn..", "..rrrr..", "..rrrr..", "..nnnn..", "..nnnn..",
  ".rrrrrr.", ".rrrrrr.", ".nnnnnn.", ".nnnnnn.", ".rrrrrr.", ".rrrrrr.", "nnnnnnnn", "aaaaaaaa",
];
// Signal flags (5 × 4), International Code patterns without crosses: Oscar
// (red/yellow diagonal), Papa (blue, white centre), November (checks), Uniform
// (red/white checks), Yankee (diagonal stripes), Bravo (red swallowtail).
const SIGNALS = {
  O: ["rrrry", "rrryy", "rryyy", "ryyyy"], P: ["uuuuu", "unnnu", "unnnu", "uuuuu"], N: ["uunnu", "uunnu", "nnuun", "nnuun"],
  U: ["rrnnr", "rrnnr", "nnrrn", "nnrrn"], Y: ["rryyr", "ryyrr", "yyrry", "yrryy"], B: ["rrrrr", "rrrr.", "rrrr.", "rrrrr"],
};
const SIGNAL_KEYS = Object.keys(SIGNALS);

// The monastery the pilgrims walk to (35 × 29, seen from the side): a white
// wall with an open gate under a little shingle eave, a shingle roof and a
// small bell tower with a shingle cap and the small plain cross on it (the
// one every church in the shows carries: plainCross, helper family church;
// no picture); on its left, by the gate, a sand tray on legs where the
// candles are set (drawn on it in the decoration: MON_SLOTS). The windows
// (j) are lit at dusk and night (the NIGHT palette); snow: the top shingle
// of every column under the cross turns white (roofSnow).
const MON_W = 35, MON_H = 29, MON_GATE = 15, MON_TRAY = 5; // the gate's and the tray's middle (art px)
const MON_TOP = 3; // the rows of the cross above the tower's cap
function monastery(snow) {
  const g = grid(MON_W, MON_H - MON_TOP), row = (y, a, b, ch) => { for (let x = a; x <= b; x++) px(g, x, y, typeof ch === "function" ? ch(x) : ch); };
  const shingle = (y) => (x) => ((x + 2 * y) % 4 === 0 ? "F" : "f");
  // the roof, narrowing upwards, its eave darker
  [[7, 15, 30], [8, 14, 31], [9, 13, 32], [10, 12, 33], [11, 11, 34]].forEach(([y, a, b]) => row(y, a, b, shingle(y)));
  row(12, 10, 34, "F");
  // the bell tower, its shingle cap and a window
  for (let y = 3; y <= 11; y++) row(y, 27, 32, (x) => (x === 32 ? "S" : "W"));
  row(0, 29, 30, "F"); row(1, 28, 31, shingle(1)); row(2, 26, 33, "F");
  row(5, 29, 30, "j"); row(6, 29, 30, "j");
  // the wall, shaded on the right and at the foot; three windows
  for (let y = 13; y <= 25; y++) row(y, 11, 34, (x) => (x === 34 || y === 25 ? "S" : "W"));
  for (const x of [21, 26, 31]) { row(16, x, x + 1, "j"); row(17, x, x + 1, "j"); }
  // the gate: an eave on two posts, the open gateway dark
  row(15, 12, 18, "F"); row(16, 12, 18, "f");
  row(17, 14, 16, "k");
  for (let y = 18; y <= 25; y++) { row(y, 13, 17, "k"); px(g, 12, y, "b"); px(g, 18, y, "b"); }
  // the sand tray on its legs
  row(20, 1, 9, "Y"); row(21, 0, 10, "a");
  for (let y = 22; y <= 25; y++) { px(g, 1, y, "a"); px(g, 9, y, "a"); }
  g.unshift(...grid(MON_W, MON_TOP));
  plainCross(g, 30, 0, "F");
  const rows = out(g);
  return snow ? roofSnow(rows, "fF", MON_TOP) : rows;
}
const MONASTERY = monastery(false), MONASTERY_SNOW = monastery(true);
// The candles in the tray (no outline): a thin candle with its flame (one
// pixel wide and 3 tall, or a shorter one 2 tall, in its left column) or, in
// rain and storm, a candle in a small glass jar (3 × 3). Where they stand
// (art px of the monastery, the flame's row): open candles in turn, middle
// first; jars side by side.
const CANDLE = ["L.", "I.", "I."], CANDLE_SHORT = ["L.", "I."], CANDLE_JAR = ["gLg", "gIg", "ggg"];
const MON_SLOTS = {
  open: [{ x: 5, y: 20, k: "candle" }, { x: 3, y: 21, k: "candleShort" }, { x: 7, y: 21, k: "candleShort" }, { x: 2, y: 20, k: "candle" }, { x: 8, y: 20, k: "candle" }],
  jar: [{ x: 4, y: 20, k: "candleJar" }, { x: 1, y: 20, k: "candleJar" }, { x: 7, y: 20, k: "candleJar" }],
};
// The flame's pixel that flickers (orange over the yellow, fading in and
// out), in the top-left corner of its 2 × 2 picture.
const FLICKER = ["R.", ".."];

const ART = {
  woman: { frames: WOMAN, pal: SM_PAL }, woman0: { frames: WOMAN0, pal: SM_PAL }, womanSnow: { frames: snowTop(WOMAN, { maxRow: 3, thick: 2 }), ring: false, pal: SM_PAL },
  man: { frames: MAN, pal: SM_PAL }, man0: { frames: MAN0, pal: SM_PAL }, manSnow: { frames: snowTop(MAN, { maxRow: 3, thick: 2 }), ring: false, pal: SM_PAL }, man0Snow: { frames: snowTop(MAN0, { maxRow: 4, thick: 2 }), ring: false, pal: SM_PAL },
  manCap: { frames: MAN_CAP, pal: SM_PAL }, manCapSnow: { frames: snowTop(MAN_CAP, { maxRow: 3, thick: 2 }), ring: false, pal: SM_PAL },
  kid: { frames: KID, pal: SM_PAL }, kidSnow: { frames: snowTop(KID, { maxRow: 3, thick: 2 }), ring: false, pal: SM_PAL },
  lantern: { frames: [LANTERN], pal: SM_PAL },
  sailor: { frames: SAILOR, pal: SM_PAL }, sailorRain: { frames: SAILOR, pal: OILSKIN }, sailorCold: { frames: SAILOR, pal: PEACOAT },
  sailorSnow: { frames: snowTop(SAILOR, { maxRow: 5, thick: 2 }), ring: false, pal: SM_PAL },
  shipFull: { frames: SHIP.full, pal: SM_PAL }, shipNormal: { frames: SHIP.normal, pal: SM_PAL }, shipSlack: { frames: SHIP.slack, pal: SM_PAL }, shipReef: { frames: SHIP.reef, pal: SM_PAL },
  shipFar: { frames: SHIP.normal, pal: NIGHT, scale: 1 },
  rowboat: { frames: ROWBOAT, pal: SM_PAL },
  waves: { frames: [WAVES], ring: false, pal: SM_PAL }, wavesNight: { frames: [WAVES], ring: false, pal: SEA_NIGHT }, wavesFog: { frames: [WAVES], ring: false, pal: SEA_FOG },
  gull: { frames: GULL, pal: SM_PAL }, swallow: { frames: [SWALLOW], pal: SM_PAL }, swallowFly: { frames: SWALLOW_FLY, pal: SM_PAL },
  paperBoat: { frames: [PAPER_BOAT], pal: SM_PAL }, basket: { frames: [BASKET], pal: SM_PAL }, bouquet: { frames: [BOUQUET], pal: SM_PAL }, basil: { frames: [BASIL], pal: SM_PAL },
  hat: { frames: [HAT], pal: SM_PAL }, cap: { frames: [CAP], pal: SM_PAL }, hatPost: { frames: HAT_POST, pal: SM_PAL }, lighthouse: { frames: [LIGHTHOUSE], pal: SM_PAL },
  monastery: { frames: [MONASTERY], pal: SM_PAL }, monasterySnow: { frames: [MONASTERY_SNOW], pal: SM_PAL },
  monasteryNight: { frames: [MONASTERY], pal: NIGHT }, monasterySnowNight: { frames: [MONASTERY_SNOW], pal: NIGHT },
  candle: { frames: [CANDLE], ring: false, pal: SM_PAL }, candleShort: { frames: [CANDLE_SHORT], ring: false, pal: SM_PAL },
  candleJar: { frames: [CANDLE_JAR], ring: false, pal: SM_PAL }, flicker: { frames: [FLICKER], ring: false, pal: SM_PAL },
  ...Object.fromEntries(SIGNAL_KEYS.map((k) => [`flag${k}`, { frames: [SIGNALS[k]], pal: SM_PAL }])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// Wind for the sails and the flags: the toolkit's windOf (0 still in rain,
// 1 a breeze, 2 windy, 3 a storm).
// The ship's sails: reefed in a storm, full in the wind, slack in calm heat
// (then a rowing boat tows it), else normal.
function sailsOf(ctx) {
  const w = windOf(ctx);
  if (w === 3) return "reef";
  if (w === 2) return "full";
  if (ctx.band === "hot" && (ctx.family === "clear" || ctx.family === "partly")) return "slack";
  return "normal";
}
// ms for the ship to cross the screen: faster in the wind, slowest when towed.
const SHIP_MS = { full: 12000, normal: 16000, reef: 14000, slack: 22000, far: 24000 };
const lampOn = (ctx) => ctx.phase === "dusk" || ctx.phase === "night" || ctx.family === "fog";
// The quiet beat of the day: at dusk and night.
const quiet = (ctx) => ctx.part === "day" && (ctx.phase === "dusk" || ctx.phase === "night");
// What the sailors wear: oilskins in rain, pea coats in the cold, else stripes.
function dressOf(ctx) {
  if (ctx.family === "rain" || ctx.family === "storm") return "oilskin";
  if (ctx.band === "cold" || ctx.band === "freezing") return "peacoat";
  return "stripes";
}
// The bunting: on how many cards; after the day, it is taken down.
function flagPlan(ctx) {
  if (ctx.part === "lead") return { max: ctx.dayIndex >= 1 ? 4 : 2, down: false };
  if (ctx.part === "day") return { max: 6, down: false };
  return ctx.dayIndex >= 1 ? { max: 0, down: false } : { max: 4, down: true };
}
// The walkers: always the same way on the way there (left to right), home
// the other way. Who walks: one or two on the first lead-up day, two or three
// on the second, three on the evening of the day, one or two going home. The
// woman (who lays the flowers) walks last. The man has his straw hat until
// the day itself; from its evening on he wears the fur cap.
const walkDir = (ctx) => (ctx.part === "after" ? -1 : 1);
function walkersFor(ctx, pass) {
  const odd = pass % 2 === 1;
  if (ctx.part === "lead") return ctx.dayIndex >= 1 ? (odd ? ["man", "kid", "woman"] : ["man", "woman"]) : odd ? ["woman"] : ["man", "woman"];
  if (ctx.part === "day") return [evening(ctx) ? "manCap" : "man", "kid", "woman"];
  return odd ? ["manCap"] : ["manCap", "woman0"];
}
// The scene on the cards by day: climb a card edge, the man changes his hat,
// a tug-of-war across a gap (not in a storm: then they hold on), or wave at
// the ship.
function dayScene(ctx, pass) {
  const k = pass % 4;
  if (k === 1) return "climb";
  if (k === 2) return "hat";
  if (k === 3 && windOf(ctx) < 3) return "tug";
  return "wave";
}
// The hat post stands on the day only: by day the cap waits on it, in the
// evening the straw hat hangs there; none in the small hours, or on any
// other day.
const postFrame = (ctx) => (ctx.part !== "day" || smallHours(ctx) ? null : evening(ctx) ? POST_FRAME.hat : POST_FRAME.cap);
// The swallows on the wire after the day: how many at the start of the
// window and how many it grows to (one more each sequence); on the second
// day they also take off together now and then.
const swallowsFor = (ctx) => (ctx.part !== "after" ? null : ctx.dayIndex >= 1 ? { start: 5, max: 9, fly: true } : { start: 2, max: 5, fly: false });
// Signal flags along a string of width W: centres and patterns.
function flagsAlong(W, seed = 0) {
  const n = Math.max(2, Math.floor((W - 12) / 14)), out = [];
  for (let i = 0; i < n; i++) out.push({ i, x: 2 + ((i + 0.5) * (W - 4)) / n, k: SIGNAL_KEYS[(i + seed) % SIGNAL_KEYS.length] });
  return out;
}
// How the flags hang on the string (hung by their top edge): a base angle
// (they stream to the left in the wind) and a flutter.
const FLAP = [{ base: 0, deg: 2, ms: 2600 }, { base: 0, deg: 7, ms: 1600 }, { base: 62, deg: 9, ms: 360 }, { base: 72, deg: 12, ms: 240 }];
// Two cards side by side with a gap between them (tug-of-war across it):
// about the same top, gap 6–180 px, both wide enough; the upper-most pair.
function tugPair(cards) {
  let best = null;
  for (const A of cards) for (const B of cards) {
    if (A === B || A.r - A.l < 80 || B.r - B.l < 80) continue;
    const gap = B.l - A.r;
    if (gap < 6 || gap > 180 || Math.abs(A.top - B.top) > 24) continue;
    if (!best || A.top < best.A.top - 4 || (Math.abs(A.top - best.A.top) <= 4 && gap < best.B.l - best.A.r)) best = { A, B };
  }
  return best;
}
// A card whose side edge (left when side = 1) can be climbed: tall enough,
// the edge on screen, not too low; the top-most such card.
function climbable(cards, side, vw, vh) {
  const ok = cards.filter((c) => {
    const edge = side > 0 ? c.left : c.left + c.width;
    return c.height >= 56 && c.width >= 100 && edge >= 22 && edge <= vw - 22 && c.top < vh - 110;
  });
  return ok.sort((a, b) => a.top - b.top || side * (a.left - b.left))[0] || null;
}
// The walkers never turn round: a route is cut at its first leg that goes
// the other way (the walkers then leave from the end of the last good leg).
function sameWay(legs, dir) {
  if (!legs) return null;
  const out = [];
  for (const g of legs) { if (Math.sign(g.x1 - g.x0) !== dir) break; out.push(g); }
  return out.length ? out : null;
}

// The candles: on the eve (the second lead-up day) and on the day, at dusk
// and night; in rain and storm they are set in glass jars.
const candleTime = (ctx) => (ctx.phase === "dusk" || ctx.phase === "night") && ((ctx.part === "lead" && ctx.dayIndex >= 1) || ctx.part === "day");
const candleKind = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? "jar" : "open");
// The monastery's card: the last one along the walkers' way, the right-most
// card of the top row (the row a route starts on), wide enough for it.
function lastCard(cards, need) {
  const ok = cards.filter((c) => c.width >= need);
  if (!ok.length) return null;
  const top = Math.min(...ok.map((c) => c.top));
  return blankFirst(ok.filter((c) => c.top <= top + 24).sort((a, b) => b.left + b.width - (a.left + a.width) || a.top - b.top), DECOR.picking)[0];
}
// A route to the monastery: the walkers' legs (never turning round) up to the
// leg on its card, cut there (they go in at the gate); null if it is not on
// the way.
function toMonastery(legs, dir, el) {
  const way = sameWay(legs, dir), i = way ? way.findIndex((g) => g.c && g.c.el === el) : -1;
  return i < 0 ? null : way.slice(0, i + 1);
}
// Home from the monastery: the route must start on its card.
const fromMonastery = (legs, dir, el) => { const way = sameWay(legs, dir); return way && way[0].c && way[0].c.el === el ? way : null; };

// ---- the cast: several characters on the card tops at once (castPass)
// The actor names (data-sf-actor) the tests and the self-test look for.
const ACT = { sailor: { name: "sailor" }, pilgrim: { name: "pilgrim" }, hatman: { name: "hatman" }, brig: { name: "brig" }, gull: { name: "gull" }, rowboat: { name: "rowboat" } };
const legOf = (c) => ({ c, y: c.top - (c.cap ? 2 : 0) });

// ---- dressing the characters
const LAMP_AT = { woman: [-6, 18], woman0: [-6, 18], man: [22, 18], manCap: [22, 18] }; // lantern positions (px in the sprite)
function dressWalker(run, S, kind, look, ctx) {
  return (el) => {
    if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, kind === "kid" ? -2 : 4, kind === "kid" ? -26 : -20, "umbrella");
    else if (look.acc === "snow") { const sn = S[`${kind}Snow`] || S[`${kind.replace("0", "")}Snow`]; if (sn) run.wear(el, sn, null, null, "snow"); }
    const at = LAMP_AT[kind];
    if (lampOn(ctx) && at) {
      run.glow(el.fl, 96, at[0] + S.lantern.w / 2, at[1] + S.lantern.h / 2);
      run.wear(el, S.lantern, at[0], at[1], "lantern");
    }
    LOOKS.dress(run, el, look, {}); // sweat in a heatwave
  };
}
const sailorSprite = (S, ctx) => S[{ oilskin: "sailorRain", peacoat: "sailorCold", stripes: "sailor" }[dressOf(ctx)]];
function dressSailor(run, S, look) {
  return (el) => {
    if (look.acc === "snow") run.wear(el, S.sailorSnow, null, null, "snow");
    if (look.glow) run.glow(el, 90, 14, 22);
    LOOKS.dress(run, el, look, {}); // sweat in a heatwave
  };
}

// ---- decorations
// Claims: one card per single-card decoration, so they do not pile up.
// fits(card, cards) with the cards the pick is handed.
function claimPick(st, id, max, fits) {
  return (cards, d) => {
    const vis = keepChoice(cards, d.data.cards, max, (c) => fits(c, cards) && (!st.claim.has(c.el) || st.claim.get(c.el) === id));
    for (const c of vis) st.claim.set(c.el, id);
    return vis;
  };
}
// Signal-flag bunting on the card tops: a string between two posts, the
// flags hung from it by their top edge, fluttering (streaming in the wind).
const BUNT_H = 20, POST = 14;
function drawFlags(box, S) {
  const D = box.data, W = box.w, ctx = box.ctx || {}, top = BUNT_H - 2 - POST, sag = 3, snow = ctx.family === "snow";
  const y = (x) => top + 4 * sag * ((x - 2) / (W - 4)) * (1 - (x - 2) / (W - 4));
  const flap = FLAP[windOf(ctx)], down = D.taking.has(box.card.el);
  box.el.innerHTML = `<div style="position:absolute;left:0;top:${top - 2}px;width:2px;height:${BUNT_H - top}px;background:#6a4a2a"></div>`
    + `<div style="position:absolute;left:${W - 2}px;top:${top - 2}px;width:2px;height:${BUNT_H - top}px;background:#6a4a2a"></div>`
    + `<svg width="${W}" height="${BUNT_H}" style="left:0;top:0;filter:none"><path d="M1 ${top}Q${W / 2} ${top + 2 * sag} ${W - 1} ${top}" fill="none" stroke="${snow ? "#ffffff" : "#3a2a20"}" stroke-width="${snow ? 2 : 1}"/></svg>`;
  if (down) return; // a bare string while it is being taken down
  for (const p of flagsAlong(W, Math.round(box.card.left / 7))) {
    const sp = S[`flag${p.k}`], left = Math.round(p.x - sp.w / 2), t = Math.round(y(p.x)) - 2;
    const wrap = document.createElement("div");
    wrap.className = "sm-flag";
    wrap.style.cssText = `position:absolute;left:${left}px;top:${t}px;width:${sp.w}px;height:${sp.h}px`;
    wrap.innerHTML = imgHtml(sp, 0, 0, { style: `transform-origin:50% 0;transform:rotate(${flap.base}deg)` });
    box.el.appendChild(wrap);
    wrap.firstChild.animate([{ transform: `rotate(${flap.base - flap.deg}deg)` }, { transform: `rotate(${flap.base + flap.deg}deg)` }],
      { duration: flap.ms * (0.85 + Math.random() * 0.3), iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -Math.random() * flap.ms });
  }
}
function flagsDecor(run, S, st, plan) {
  return run.decorate({
    id: "flags", zone: "top", inset: 4, sink: 2, h: BUNT_H,
    data: { cards: new Set(), down: new Set(), taking: new Set() },
    pick: (cards, d) => {
      const vis = keepChoice(cards, d.data.cards, plan.max, (c) => c.width >= 100 && !st.claim.has(c.el) && !d.data.down.has(c.el));
      return vis.filter((c) => !d.data.down.has(c.el));
    },
    draw: (box) => drawFlags(box, S),
    grow: (box) => [...box.el.querySelectorAll(".sm-flag")].forEach((f, i) => f.animate([{ opacity: 0, transform: "translateY(-6px) scale(.3)" }, { opacity: 1, transform: "none" }], { duration: 360, delay: 200 + i * 70, easing: "ease-out", fill: "backwards" })),
  });
}
// Take the bunting down on one card: the flags drop one after the other and
// the string goes. Resolves when done.
async function takeDown(run, d, el) {
  const box = d.boxes.get(el);
  if (!box || d.data.taking.has(el) || d.data.down.has(el)) return;
  const flags = [...box.el.querySelectorAll(".sm-flag")];
  d.data.taking.add(el);
  flags.forEach((f, i) => run.fx(f, [{ transform: "none", opacity: 1 }, { transform: `translateY(-4px) rotate(${i % 2 ? 20 : -20}deg)`, opacity: 1, offset: 0.25 }, { transform: `translateY(14px) rotate(${i % 2 ? 60 : -60}deg)`, opacity: 0 }],
    { duration: 520, delay: i * 90, easing: "ease-in", fill: "both" }));
  await run.sleep(flags.length * 90 + 600);
  run.fx(box.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" });
  await run.sleep(420);
  d.data.down.add(el);
  d.data.taking.delete(el);
  DECOR.redraw(d);
}
// One thing standing on one card (the paper boat, the offering, the lighthouse);
// fits(card, cards): the pick's cards, for a choice that weighs the others.
function standOn(run, st, id, w, h, zone, at, fits, draw, o = {}) {
  return run.decorate({
    id, zone, at, w, h, inset: o.inset != null ? o.inset : 12, sink: o.sink != null ? o.sink : 2,
    data: { cards: new Set() },
    pick: claimPick(st, id, 1, (c, cards) => c.width >= w + 40 && fits(c, cards)),
    draw, keep: o.keep,
    grow: (box) => settleIn(run, box, { ms: 450 }),
  });
}
// The paper boat rocks (more in the wind; in the rain as if in a puddle).
function paperBoatDecor(run, S, st) {
  const sp = S.paperBoat;
  return standOn(run, st, "paper-boat", sp.w, sp.h, "centre-top", 0.3, () => true, (box) => {
    const w = windOf(box.ctx), deg = [7, 4, 9, 12][w];
    box.el.innerHTML = imgHtml(sp, 0, 0, { style: "transform-origin:50% 100%" });
    box.el.firstChild.animate([{ transform: `rotate(${-deg}deg)` }, { transform: `rotate(${deg}deg)` }], { duration: [1500, 2400, 900, 600][w], iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
  });
}
// Flowers, basil and a basket of grapes, brought for the feast.
function offeringDecor(run, S, st) {
  const b = S.basket, q = S.bouquet, z = S.basil, w = b.w + q.w + z.w - 4, h = Math.max(b.h, q.h, z.h);
  return standOn(run, st, "offering", w, h, "centre-top", 0.55, () => true, (box) => {
    box.el.innerHTML = imgHtml(z, 0, h - z.h) + imgHtml(b, z.w - 2, h - b.h) + imgHtml(q, z.w + b.w - 4, h - q.h);
  });
}
// Flowers laid on a card at night, where the walker stopped.
function laidFlowers(run, S, cardEl, at) {
  const sp = S.bouquet;
  return run.decorate({
    id: "laid-flowers", zone: "centre-top", at, w: sp.w, h: sp.h, inset: 6, sink: 2, data: { card: cardEl },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.card),
    draw: (box) => { box.el.innerHTML = imgHtml(sp); },
    grow: (box) => settleIn(run, box, { ms: 600 }),
  });
}
// The hat post on a card; st.hung: the frame it shows.
function hatPostDecor(run, S, st) {
  const sp = S.hatPost;
  return standOn(run, st, "hat-post", sp.w, sp.h, "centre-top", 0.5, (c) => c.width >= 150, (box) => { box.el.innerHTML = frameHtml(sp, st.hung); });
}
function hangOn(st, frame) {
  st.hung = frame;
  if (st.post && !st.post.dead) DECOR.redraw(st.post);
}
// The cards a sailor climbs or pulls on: not the one with the hat post.
const offPost = (run, cards) => cards.filter((c) => !(run.sm && run.sm.post && !run.sm.post.dead && run.sm.post.boxes.has(c.el)));
// The monastery on the last card along the walkers' way. data.n candles
// burn in the tray (fresh: the newest, which fades in). Drawn by night with
// lit windows, white roofs in snow, dim in fog.
const MON_INSET = 8;
// Where art column ax of the monastery is on screen, on card c (its centre).
const monX = (c, ax) => c.left + c.width - MON_INSET - (MON_W + 2) * 2 + (ax + 1) * 2 + 1;
function monasteryDecor(run, S, st) {
  const sp = S.monastery;
  return run.decorate({
    id: "monastery", zone: "top-right", w: sp.w, h: sp.h, inset: MON_INSET, sink: 2,
    data: { cards: new Set(), n: 0, fresh: -1 },
    pick: (cards, d) => {
      const mine = (c) => !st.claim.has(c.el) || st.claim.get(c.el) === "monastery";
      const vis = cards.filter((c) => d.data.cards.has(c.el));
      if (vis.length) return vis.slice(0, 1);
      const c = lastCard(cards.filter(mine), sp.w + 2 * MON_INSET + 40);
      if (!c) return [];
      d.data.cards.add(c.el);
      st.claim.set(c.el, "monastery");
      return [c];
    },
    draw: (box) => drawMonastery(box, S),
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" }),
  });
}
function drawMonastery(box, S) {
  const ctx = box.ctx || {}, D = box.data, night = ctx.phase === "dusk" || ctx.phase === "night", snow = ctx.family === "snow";
  const sp = S[`monastery${snow ? "Snow" : ""}${night ? "Night" : ""}`];
  let html = imgHtml(sp, 0, 0, { style: ctx.family === "fog" ? "opacity:.55" : "" });
  const slots = MON_SLOTS[candleKind(ctx)], n = Math.min(D.n, slots.length);
  for (let i = 0; i < n; i++) {
    const p = slots[i], c = S[p.k], fx = (p.x + 1 + (p.k === "candleJar" ? 1 : 0)) * 2, fy = (p.y + 1) * 2; // the flame's pixel
    if (night) html += steadyGlowHtml(14, fx + 1, fy + 1, { attrs: 'data-look="candle-glow"', bg: "radial-gradient(circle,rgba(255,214,110,.45),rgba(255,214,110,0) 70%)" });
    html += imgHtml(c, (p.x + 1) * 2, fy, { cls: "sm-candle", attrs: `data-k="${i}"` });
    html += imgHtml(S.flicker, fx, fy, { cls: "sm-flicker" });
  }
  box.el.innerHTML = html;
  box.el.querySelectorAll(".sm-flicker").forEach((f, i) => f.animate([{ opacity: 0 }, { opacity: 0.8 }],
    { duration: 1300 + i * 170, iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -i * 410 }));
  const nw = D.fresh >= 0 && box.el.querySelector(`.sm-candle[data-k="${D.fresh}"]`);
  if (nw) nw.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" });
}
// One more candle in the tray (the walker who set it stands by it).
function addCandle(mon, ctx) {
  if (!mon || mon.dead) return false;
  const max = MON_SLOTS[candleKind(ctx)].length;
  // full: the new one is set where one has burnt down
  mon.data.fresh = mon.data.n >= max ? (mon.data.turn = ((mon.data.turn || 0) + 1) % max) : mon.data.n++;
  DECOR.redraw(mon);
  mon.data.fresh = -1;
  return true;
}
// The lighthouse in fog: a warm beam sweeping slowly from its lamp, a steady
// glow round the lamp (never flashing; the beam only turns, its light never
// changes, and it lights nothing but its own band). The beam widens from the
// lamp to BEAM.h px and reaches BEAM.l px (less on a narrow screen) towards the
// middle of the screen, BEAM.back of that on the far side of its turn; it stays
// under the keep-clear line: the lighthouse prefers a card with that much room
// above it, and on any other the band is narrowed to fit.
const BEAM = { l: 300, h: 56, lamp: 6, vw: 0.45, ms: 6400, back: 0.4 };
const beamRoom = (top, sp, clear) => 2 * (top - sp.h + 2 + BEAM.lamp - clear - 2); // the band's height that fits over a card at top
function beamHtml(sp, h, l) {
  return `<div class="sm-beam" style="position:absolute;left:${sp.w / 2}px;top:${BEAM.lamp - h / 2}px;width:${l}px;height:${h}px;transform-origin:0 50%;pointer-events:none;`
    + "background:linear-gradient(90deg,rgba(255,206,96,.75),rgba(255,222,140,.45) 40%,rgba(255,236,190,0));clip-path:polygon(0 42%,100% 0,100% 100%,0 58%)\"></div>"
    + (h >= 30 ? steadyGlowHtml(30, sp.w / 2, BEAM.lamp, { opacity: 0.9, attrs: 'data-part="lamp"' }) : "");
}
function lighthouseDecor(run, S, st) {
  const sp = S.lighthouse;
  // From the measurement the pick is handed (no layout read): the card's room
  // under the keep-clear line. Any card will do when no roomy card is free
  // for it (wide enough, and not claimed by another decoration).
  const roomy = (c) => beamRoom(c.room != null ? c.room : c.top - KEEP.y, sp, 0) >= BEAM.h;
  const free = (c) => c.width >= sp.w + 40 && (!st.claim.has(c.el) || st.claim.get(c.el) === "lighthouse");
  const fits = (c, cards) => roomy(c) || !cards.some((k) => roomy(k) && free(k));
  return standOn(run, st, "lighthouse", sp.w, sp.h, "top-left", null, fits, (box) => {
    const h = Math.max(0, Math.min(BEAM.h, Math.floor(2 * (box.y + BEAM.lamp - keepClear(run.owner).y - 2))));
    box.el.innerHTML = (h >= 8 ? beamHtml(sp, h, Math.round(Math.min(BEAM.l, innerWidth * BEAM.vw))) : "") + imgHtml(sp);
    // it turns: full length towards the middle of the screen, foreshortened on the far side
    const beam = box.el.querySelector(".sm-beam"), d = box.x + sp.w / 2 < innerWidth / 2 ? 1 : -1;
    if (beam) beam.animate([{ transform: `scaleX(${d})` }, { transform: `scaleX(${-d * BEAM.back})` }], { duration: BEAM.ms, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
  }, { inset: 8, keep: () => run.ctx().family === "fog" });
}
// Swallows gathering on a wire on a card top, as on a telegraph wire before
// they leave. data.n birds now; fresh: the newest flies in.
const WIRE_H = 26;
function swallowsDecor(run, S, st, plan) {
  const sp = S.swallow;
  return run.decorate({
    id: "swallows", zone: "top", inset: 14, sink: 2, h: WIRE_H, data: { cards: new Set(), n: plan.start, fresh: -1 },
    pick: claimPick(st, "swallows", 1, (c) => c.width >= 150),
    draw: (box) => {
      const W = box.w, D = box.data, wy = WIRE_H - 2 - 16, n = Math.min(D.n, Math.floor((W - 20) / 15));
      box.el.innerHTML = `<div style="position:absolute;left:0;top:${wy - 2}px;width:2px;height:${WIRE_H - wy}px;background:#6a4a2a"></div>`
        + `<div style="position:absolute;left:${W - 2}px;top:${wy - 2}px;width:2px;height:${WIRE_H - wy}px;background:#6a4a2a"></div>`
        + `<div style="position:absolute;left:1px;top:${wy}px;width:${W - 2}px;height:1px;background:#3a2a20"></div>`;
      const slots = Array.from({ length: n }, (_, i) => Math.round(10 + ((i + 0.5) * (W - 20)) / n + ((i * 37) % 7) - 3));
      slots.forEach((x, i) => {
        const b = document.createElement("div");
        b.className = "sm-bird";
        b.style.cssText = `position:absolute;left:${x - sp.w / 2}px;top:${wy - sp.h + 3}px;width:${sp.w}px;height:${sp.h}px`;
        b.innerHTML = imgHtml(sp, 0, 0, { style: i % 3 === 1 ? "transform:scaleX(-1)" : "" });
        box.el.appendChild(b);
        if (i === D.fresh) b.animate([{ transform: "translate(60px,-70px)", opacity: 0 }, { transform: "translate(20px,-24px)", opacity: 1, offset: 0.6 }, { transform: "none", opacity: 1 }], { duration: 1100, easing: "ease-out" });
      });
    },
    grow: (box) => [...box.el.querySelectorAll(".sm-bird")].forEach((b, i) => b.animate([{ transform: "translate(70px,-80px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 1000, delay: 300 + i * 350, easing: "ease-out", fill: "backwards" })),
  });
}
// The swallows all take off, circle and settle again.
function swallowsFly(run, d) {
  for (const box of d.boxes.values()) [...box.el.querySelectorAll(".sm-bird")].forEach((b, i) => {
    const r = 30 + (i % 3) * 12, s = i % 2 ? 1 : -1;
    run.fx(b, [{ transform: "none" }, { transform: `translate(${s * r * 0.6}px,${-r}px)`, offset: 0.25 }, { transform: `translate(${s * r}px,${-r * 1.6}px)`, offset: 0.5 },
      { transform: `translate(${-s * r * 0.4}px,${-r}px)`, offset: 0.75 }, { transform: "none" }], { duration: 2600, delay: i * 60, easing: "ease-in-out" });
  });
}

// ---- the sea (the day): fixed to the bottom of the screen (the sea family: seaOn, cruise)
// The ship's pass: the brig on the waves (faint in fog, with ripples), gulls
// following by day, a rowing boat towing it in calm heat, far off and small
// with lit portholes at night. Resolves when it has crossed.
async function sailShip(run, ctx, dir) {
  const S = sprites(), far = quiet(ctx), fog = ctx.family === "fog", sails = sailsOf(ctx);
  const sp = far ? S.shipFar : S[`ship${sails[0].toUpperCase()}${sails.slice(1)}`], ms = SHIP_MS[far ? "far" : sails];
  const sea = seaOn(run, ctx, S, { ms: windOf(ctx) >= 2 ? 700 : 1600, cls: "sm-sea" }), sink = far ? 6 : 12, lift = sea.H - sink;
  if (!(await run.sleep(500))) return void sea.el.remove();
  const el = run.actor(sp, ACT.brig.name);
  el.dataset.sfFixed = "";
  el.style.zIndex = "1";
  if (dir < 0) el.fl.style.transform = "scaleX(-1)";
  if (fog) el.sq.style.opacity = "0.16";
  else if (far) el.sq.style.opacity = "0.85";
  const flags = run.loop(el.querySelector("img.st"), sp.w, [1000, 700, 360, 240][windOf(ctx)], 2);
  // pitching (heeling over in a storm)
  const heel = sails === "reef" ? 7 : 0, pitch = sails === "reef" ? 4 : sails === "full" ? 2 : 1.2;
  run.fx(el.sq, [{ transform: `rotate(${dir * (heel - pitch)}deg)` }, { transform: `rotate(${dir * (heel + pitch)}deg)` }], { duration: sails === "reef" ? 900 : 1800, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
  if (far) run.glow(el.fl, 46, sp.w * 0.55, sp.h * 0.8);
  const parts = [cruise(run, el, sp.w, sp.h, dir, ms, { lift })];
  const extras = [];
  // in calm heat: the rowing boat ahead, towing
  if (sails === "slack" && !far) {
    const rb = run.actor(S.rowboat, ACT.rowboat.name);
    rb.dataset.sfFixed = "";
    rb.style.zIndex = "1";
    if (dir < 0) rb.fl.style.transform = "scaleX(-1)";
    extras.push(rb, run.loop(rb.querySelector("img.st"), S.rowboat.w, 900, 2));
    // the rope's end (the boat's stern) stays on the ship's bow, whichever way
    parts.push(cruise(run, rb, S.rowboat.w, S.rowboat.h, dir, ms, { lift: sea.H - 8, span: sp.w, dx: dir > 0 ? sp.w - 8 : 8 - S.rowboat.w }));
  }
  // gulls following by day
  if (!far && !fog && sails !== "reef") for (let i = 0; i < 3; i++) {
    const g = run.actor(S.gull, ACT.gull.name);
    g.dataset.sfFixed = "";
    if (dir < 0) g.fl.style.transform = "scaleX(-1)";
    extras.push(g, run.loop(g.querySelector("img.st"), S.gull.w, 380 + i * 60, 2));
    parts.push(cruise(run, g, S.gull.w, S.gull.h, dir, ms, { lift: lift + sp.h + 6 + i * 14, dx: dir * (-30 + i * 34), bob: 6, phase: i * 2 }));
  }
  // in fog only the ripples of its bow wave are seen
  if (fog) ripples(run, sea, sp, dir, ms);
  await Promise.all(parts);
  for (const x of extras) x.cancel ? x.cancel() : x.remove();
  flags.cancel();
  el.remove();
  await sea.remove();
}
async function ripples(run, sea, sp, dir, ms) {
  const t0 = performance.now();
  for (;;) {
    const t = (performance.now() - t0) / ms;
    if (t > 0.95 || run.dead) return;
    const u = dir > 0 ? t : 1 - t, x = u * innerWidth + (u - 1) * sp.w + sp.w * (dir > 0 ? 0.85 : 0.15);
    const r = document.createElement("div");
    r.className = "sm-ripple";
    r.dataset.sfFixed = ""; // on the sea, fixed to the screen like it
    r.style.cssText = `position:absolute;left:0;top:0;width:24px;height:6px;border:1px solid rgba(255,255,255,.75);border-radius:50%;z-index:3`;
    run.stage.appendChild(r);
    const at = `translate(${Math.round(x - 12)}px,${Math.round(innerHeight - sea.H + 2)}px)`;
    run.fx(r, [{ transform: `${at} scale(.3)`, opacity: 0.9 }, { transform: `${at} scale(2.2,1.6)`, opacity: 0 }], { duration: 1800, easing: "ease-out", fill: "forwards" }).finished.then(() => r.remove(), () => r.remove());
    if (!(await run.sleep(650))) return;
  }
}

// ---- scenes on the cards
// The walkers: one after the other along the same route, slowly, to the
// monastery's card, where they go in at the gate (when its card is on a way
// that never turns round; else they walk on and off the cards). With
// candles, each stops at the tray first and sets one. lay: the last walker
// (the woman) stops on the second card (or at the tray) and lays her
// flowers. Going home (dir -1), they come out of the gate.
function pilgrims(run, S, ctx, kinds, dir, lay) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, st = run.sm || {}, mon = st.mon && !st.mon.dead ? st.mon : null;
  const monEl = mon && [...mon.boxes.keys()][0], home = dir < 0, light = candleTime(ctx) && !home;
  const gap = (light ? 2400 : 1150) / k;
  let route;
  if (monEl) {
    const cut = home ? fromMonastery : toMonastery;
    const got = routeVia(run, home ? { side: dir, start: monEl } : { side: dir, score: (L) => { const w = toMonastery(L, dir, monEl); return w ? w.length : 0; }, enough: 3 });
    route = got && cut(got, dir, monEl) ? cut(got, dir, monEl) : undefined;
  }
  const atMon = !!route; // the route ends at (or starts from) the monastery
  let queue = Promise.resolve(); // one walker at the tray at a time
  return castPass(run, { side: dir, legs: route }, async (C, R) => {
    const legs = R && (atMon ? R : sameWay(R, dir) || [{ ...R[0], x1: R[0].x0 }]);
    const as = kinds.map((kind) => C.actor(S[kind], ACT.pilgrim.name, { speed: 36 * k, cycle: 640 / k, dress: dressWalker(run, S, kind, look, ctx) }));
    if (!legs) { await Promise.all(as.map(async (a, i) => (!i || (await C.wait(i * gap))) && C.stroll(a, dir, 16000))); return; }
    const last = legs.length - 1, mc = atMon && (home ? legs[0] : legs[last]).c;
    if (mc && !home) stretchLeg(legs[last], legs[last].x0, monX(mc, MON_GATE)); // a leg is short: on to the gate
    const gateX = mc && onLeg(home ? legs[0] : legs[last], monX(mc, MON_GATE)), trayX = mc && onLeg(legs[last], monX(mc, MON_TRAY) + 4);
    const layLeg = atMon && light && last === 0 ? -1 : Math.min(1, last - (atMon && light ? 1 : 0));
    const bow = (a) => run.fx(a.el.sq, [{ transform: "none" }, { transform: "scale(1.05,.9)", offset: 0.5 }, { transform: "none" }], { duration: 700, easing: "ease-in-out" });
    const layFlowers = async (a, g, x) => {
      bow(a);
      laidFlowers(run, S, g.c.el, Math.min(0.9, Math.max(0.1, (x - g.c.left) / g.c.width)));
      C.swap(a, S.woman0);
      return C.wait(1300);
    };
    await Promise.all(as.map(async (a, i) => {
      if (i && !(await C.wait(i * gap))) return false;
      if (home && atMon) { // out of the gate
        C.place(a, gateX, legs[0].y, dir);
        a.el.style.opacity = "0";
        if (!(await C.move(a.el, [{ ...C.at(a, gateX, legs[0].y), opacity: 0 }, { ...C.at(a, gateX, legs[0].y), opacity: 1 }], 700))) return false;
      } else if (!(await C.drop(a, legs[0], legs[0].x0, dir))) return false;
      for (let j = 0; j < legs.length; j++) {
        const g = legs[j];
        if (lay && kinds[i] === "woman" && j === layLeg) {
          const mid = g.x0 + (g.x1 - g.x0) * 0.5;
          if (!(await C.walk(a, g, mid))) return false;
          C.pose(a, 1);
          if (!(await C.wait(500)) || !(await layFlowers(a, g, mid + a.d * 14))) return false;
        }
        if (atMon && !home && j === last) {
          if (light) { // wait for the tray, set a candle
            const mine = queue;
            let free;
            queue = new Promise((r) => { free = r; });
            try {
              if (!(await C.walk(a, g, onLeg(g, trayX - dir * 22)))) return false;
              await mine;
              if (!(await C.walk(a, g, trayX))) return false;
              C.pose(a, 1);
              if (!(await C.wait(400))) return false;
              bow(a);
              addCandle(mon, ctx);
              if (!(await C.wait(900))) return false;
              if (lay && kinds[i] === "woman" && layLeg < 0 && !(await layFlowers(a, g, trayX - dir * 10))) return false;
            } finally { free(); }
          }
          if (!(await C.walk(a, g, gateX))) return false;
          C.pose(a, 1);
          if (!(await C.wait(500))) return false;
          return C.move(a.el, [{ ...C.at(a, gateX, g.y), opacity: 1 }, { ...C.at(a, gateX, g.y), opacity: 0 }], 800); // in at the gate
        }
        if (!(await C.walk(a, g, g.x1))) return false;
        if (j + 1 < legs.length && !(await C.jump(a, legs[j + 1].x0, legs[j + 1].y, 26 + Math.abs(legs[j + 1].x0 - a.x) * 0.15))) return false;
        if (j + 1 < legs.length) C.land(a, legs[j + 1]);
      }
      return C.exit(a, dir);
    }));
  });
}
// The change of hats: the man comes to the hat post, hangs his straw hat on
// the free peg, takes the fur cap from the other, puts it on and goes back
// the way he came. Once in a window; without a post on a card a sailor waves.
const HAT_REACH = 27; // px from the post's middle to where he stands
function changeHat(run, S, ctx, side) {
  const st = run.sm, box = st.post && !st.post.dead && [...st.post.boxes.values()][0];
  const c = box && !st.changed && DECOR.forPass(run.owner).find((k) => k.el === box.card.el);
  const at = (d) => box.x + box.w / 2 - d * HAT_REACH, fits = (d) => at(d) >= c.l + 16 && at(d) <= c.r - 16;
  const d = c && [side, -side].find(fits);
  if (!d) return sailorWave(run, S, ctx, side);
  const x1 = at(d), x0 = d > 0 ? Math.max(c.l + 16, x1 - 110) : Math.min(c.r - 16, x1 + 110), g = { ...legOf(c), x0, x1 };
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side: d, legs: [g] }, async (C) => {
    const a = C.actor(S.man, ACT.hatman.name, { speed: 36 * k, cycle: 640 / k, dress: dressWalker(run, S, "man", look, ctx) });
    const wear = (kind) => { C.swap(a, S[kind]); const sn = a.el.querySelector('img[data-look="snow"]'); if (sn) sn.src = S[`${kind}Snow`].url; };
    // the bottom middle of a hat on his head and on its peg
    const head = { x: x1 + d, y: g.y + 2 - a.h + 10 }, peg = (col, w) => ({ x: box.x + (col + 1 + w / 2) * 2, y: box.y + 10 });
    if (!(await C.drop(a, g, x0, d)) || !(await C.walk(a, g, x1))) return;
    C.pose(a, 1);
    if (!(await C.wait(500))) return;
    st.changed = true;
    try {
      wear("man0");
      C.pose(a, REACH);
      if (!(await C.toss(S.hat, 0, head, peg(HAT_AT, HAT[0].length), 12, 600))) return;
      hangOn(st, POST_FRAME.both);
      C.pose(a, 1);
      if (!(await C.wait(600))) return;
      C.pose(a, REACH);
      hangOn(st, POST_FRAME.hat);
      if (!(await C.toss(S.cap, 0, peg(CAP_AT, CAP[0].length), head, 12, 600))) return;
      wear("manCap");
      C.pose(a, 1);
    } finally { hangOn(st, POST_FRAME.hat); }
    if (!(await C.wait(1100)) || !(await C.walk(a, g, x0))) return;
    await C.exit(a, -d);
  });
}
// A sailor walks the cards and stops to wave at the ship (in a storm: holds on).
function sailorWave(run, S, ctx, side) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, storm = windOf(ctx) === 3;
  return castPass(run, { side }, async (C, legs) => {
    const a = C.actor(sailorSprite(S, ctx), ACT.sailor.name, { speed: 62 * k, cycle: 480 / k, dress: dressSailor(run, S, look) });
    if (!legs) { await C.stroll(a, side, 9000); return; }
    if (!(await C.drop(a, legs[0], legs[0].x0, Math.sign(legs[0].x1 - legs[0].x0) || side))) return;
    const stop = Math.min(1, legs.length - 1);
    for (let j = 0; j < legs.length; j++) {
      const g = legs[j];
      if (j === stop) {
        if (!(await C.walk(a, g, g.x0 + (g.x1 - g.x0) * 0.5))) return;
        if (storm) {
          C.pose(a, SF.hold);
          run.fx(a.el.sq, [-6, 5, -4, 6, -3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 2200, easing: "ease-in-out" });
        } else C.cycle(a, SF.wave, 2, 520);
        if (!(await C.wait(2400))) return;
      }
      if (!(await C.walk(a, g, g.x1))) return;
      if (j + 1 >= legs.length) break;
      if (!(await C.jump(a, legs[j + 1].x0, legs[j + 1].y, 30 + Math.abs(legs[j + 1].x0 - a.x) * 0.15))) return;
      C.land(a, legs[j + 1]);
    }
    await C.exit(a);
  });
}
// A sailor climbs the side of a card like a mast, hand over hand, swings onto
// the top, waves, and runs off.
function sailorClimb(run, S, ctx, side) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const c0 = climbable(offPost(run, DECOR.forPass(run.owner)), side, innerWidth, innerHeight);
  if (!c0) return sailorWave(run, S, ctx, side);
  return castPass(run, { side }, async (C, legs, cards) => {
    const c = cards.find((x) => x.el === c0.el) || c0;
    const a = C.actor(sailorSprite(S, ctx), ACT.sailor.name, { speed: 62 * k, cycle: 480 / k, dress: dressSailor(run, S, look) });
    if (!legs) { await C.stroll(a, side, 9000); return; }
    const edge = side > 0 ? c.left : c.left + c.width, x = edge - side * (a.w / 2 - 5);
    const y0 = Math.min(c.top + c.height - 4, C.vh - 24, c.top + 150), y1 = c.top + 20, g = legOf(c);
    C.place(a, x, y0, side);
    C.cycle(a, SF.climb, 2, 420 / k);
    if (!(await C.move(a.el, [{ ...C.at(a, x, y0), opacity: 0 }, { ...C.at(a, x, y0), opacity: 1 }], 300))) return;
    if (!(await C.move(a.el, [C.at(a, x, y0), C.at(a, x, y1)], ((y0 - y1) / (42 * k)) * 1000))) return;
    a.y = y1;
    const top = edge + side * 26;
    if (!(await C.jump(a, top, g.y, 20, SF.jump, 520))) return;
    C.land(a, g);
    C.cycle(a, SF.wave, 2, 520, side);
    if (!(await C.wait(1800))) return;
    const end = side > 0 ? Math.min(c.l + c.width - 30, top + 120) : Math.max(c.l + 30, top - 120);
    if (!(await C.walk(a, g, end))) return;
    await C.exit(a);
  });
}
// Tug-of-war across the gap between two cards side by side: they pull, lean
// and give way in turn; the loser is pulled over the gap, then both cheer.
function tugOfWar(run, S, ctx, side) {
  const look = LOOKS.of(ctx);
  const p0 = tugPair(offPost(run, DECOR.forPass(run.owner)));
  if (!p0) return sailorWave(run, S, ctx, side);
  return castPass(run, { side, speed: 60, cycle: 560 }, async (C, legs, cards) => {
    const A = cards.find((x) => x.el === p0.A.el) || p0.A, B = cards.find((x) => x.el === p0.B.el) || p0.B;
    const sp = sailorSprite(S, ctx), s1 = C.actor(sp, ACT.sailor.name, { dress: dressSailor(run, S, look) }), s2 = C.actor(sp, ACT.sailor.name, { dress: dressSailor(run, S, look) });
    if (!legs) { await Promise.all([C.stroll(s1, 1, 9000), C.wait(900).then((ok) => ok && C.stroll(s2, -1, 9000))]); return; }
    const gA = legOf(A), gB = legOf(B), x1 = A.r - 22, x2 = B.l + 22;
    const dropped = await Promise.all([C.drop(s1, gA, x1, 1), C.wait(300).then((ok) => ok && C.drop(s2, gB, x2, -1))]);
    if (!dropped.every(Boolean)) return;
    // the rope from hand to hand (in s1's element: it moves with him), a red rag in the middle
    const hand = 25, len = x2 - x1 - 2 * (hand - s1.w / 2);
    const rope = document.createElement("div");
    rope.style.cssText = `position:absolute;left:${hand}px;top:21px;width:${len}px;height:2px;background:#8b5a2e`;
    rope.innerHTML = `<div style="position:absolute;left:${Math.round(len / 2) - 2}px;top:0;width:4px;height:7px;background:#d63a33"></div>`;
    s1.el.appendChild(rope);
    C.cycle(s1, SF.pull, 2, 640, 1);
    C.cycle(s2, SF.pull, 2, 640, -1);
    s1.el.sq.style.transform = "rotate(-9deg)";
    s2.el.sq.style.transform = "rotate(9deg)";
    const win = Math.random() < 0.5 ? -1 : 1; // -1: the left one wins
    let off = 0;
    const room = Math.max(4, Math.min(x1 - A.l - 18, B.r - x2 - 18, 18));
    for (let i = 0; i < 9; i++) {
      const want = Math.max(-room, Math.min(room, off + (i < 6 ? (Math.random() - 0.5) * 16 : win * 6)));
      const ok = await Promise.all([C.move(s1.el, [C.at(s1, x1 + off, gA.y), C.at(s1, x1 + want, gA.y)], 420, "ease-in-out"), C.move(s2.el, [C.at(s2, x2 + off, gB.y), C.at(s2, x2 + want, gB.y)], 420, "ease-in-out")]);
      if (!ok.every(Boolean)) return;
      off = want;
      s1.x = x1 + off;
      s2.x = x2 + off;
    }
    // the loser comes over the gap, stumbling
    rope.remove();
    s1.el.sq.style.transform = s2.el.sq.style.transform = "";
    const [wnr, lsr, g] = win < 0 ? [s1, s2, gA] : [s2, s1, gB];
    if (!(await C.jump(lsr, wnr.x - win * 22, g.y, 26, SF.slip, 640))) return;
    C.land(lsr, g);
    // both cheer: two hops with a wave
    for (let i = 0; i < 2; i++) {
      C.cycle(wnr, SF.wave, 2, 300);
      const ok = await Promise.all([C.jump(wnr, wnr.x, g.y, 12, SF.wave, 380), C.jump(lsr, lsr.x, g.y, 10, SF.jump, 380)]);
      if (!ok.every(Boolean)) return;
    }
    await Promise.all([C.exit(wnr, win), C.wait(250).then((ok) => ok && C.exit(lsr, win))]);
  });
}
// After the day: a sailor walks the cards and takes the bunting down on each
// card he lands on. He starts on a card that still has bunting, so every
// pass takes some down (a route from the top-most cards could miss them all).
async function sailorTakeDown(run, S, ctx, side, flags) {
  const look = LOOKS.of(ctx);
  const hung = (c) => !!flags && !flags.dead && !!flags.boxes && flags.boxes.has(c.el) && !flags.data.taking.has(c.el) && !flags.data.down.has(c.el);
  const p = cardPass(run, { sprite: sailorSprite(S, ctx), name: "sailor", side, look, speed: 58, dress: dressSailor(run, S, look), start: hung });
  if (flags) await follow(run, actorNamed(run, "sailor"), (pos) => {
    if (flags.dead || DECOR.state !== "shown") return;
    for (const [cel, box] of flags.boxes) if (Math.abs(pos.y + 2 - box.card.top) < 6 && pos.x >= box.card.l && pos.x <= box.card.r) takeDown(run, flags, cel);
  }, 120);
  return p;
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  run.pass = (run.pass || 0) + 1;
  const pass = run.pass, side = pass % 2 ? 1 : -1;
  const st = run.sm || (run.sm = { claim: new Map() });
  if (ctx.family === "fog" && (!st.light || st.light.dead)) st.light = lighthouseDecor(run, S, st);
  if (st.mon && !st.mon.dead) DECOR.redraw(st.mon); // this sequence's daylight and weather
  const hung = postFrame(ctx);
  if (st.post && hung === POST_FRAME.hat && st.hung !== hung) hangOn(st, hung); // evening has come
  if (!st.init) {
    st.init = true;
    const plan = flagPlan(ctx), sw = swallowsFor(ctx);
    st.mon = monasteryDecor(run, S, st); // first: it claims the last card
    if (ctx.part === "day") st.offering = offeringDecor(run, S, st);
    else st.boat = paperBoatDecor(run, S, st);
    if (hung !== null) { st.hung = hung; st.post = hatPostDecor(run, S, st); }
    if (ctx.part === "after") st.swallows = swallowsDecor(run, S, st, sw);
    if (plan.max) st.flags = flagsDecor(run, S, st, plan);
  }
  if (ctx.part === "lead") {
    if (await run.settle(1500)) await pilgrims(run, S, ctx, walkersFor(ctx, pass), walkDir(ctx), false);
    return void (await run.sleep(1000));
  }
  if (ctx.part === "day") {
    const ship = sailShip(run, ctx, quiet(ctx) ? -1 : side);
    if (quiet(ctx)) {
      if (await run.settle(1500)) await pilgrims(run, S, ctx, walkersFor(ctx, pass), walkDir(ctx), true);
    } else if (await run.settle(1500)) {
      const scene = dayScene(ctx, pass);
      await ({ climb: sailorClimb, hat: changeHat, tug: tugOfWar }[scene] || sailorWave)(run, S, ctx, side);
    }
    await ship;
    return void (await run.sleep(600));
  }
  // after
  const sw = swallowsFor(ctx), birds = st.swallows;
  if (birds && !birds.dead && pass > 1 && birds.data.n < sw.max) {
    birds.data.fresh = birds.data.n;
    birds.data.n++;
    DECOR.redraw(birds);
    birds.data.fresh = -1;
  }
  if (sw.fly && birds && pass % 2 === 0) run.later(4000, () => { if (!birds.dead && DECOR.state === "shown") swallowsFly(run, birds); });
  if (await run.settle(1500)) {
    if (ctx.dayIndex === 0) await sailorTakeDown(run, S, ctx, side, st.flags);
    else await pilgrims(run, S, ctx, walkersFor(ctx, pass), walkDir(ctx), false);
  }
  await run.sleep(1200);
}

defineSeason({
  id: "sf-maria-ro",
  name: "Sfânta Maria",
  since: "0.1.0",
  version: 2,
  aka: ["Adormirea Maicii Domnului"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["romania"],
  date: DATE.fixed(8, 15),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true, // snow in August: the southern hemisphere's winter
  play,
  art: ART,
  selftest: {
    part: "day",
    // Snow makes little sense for a Black Sea August, but the live self-test's
    // checks (caps, cleanup) need it; it is the southern-hemisphere winter.
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the sailor", select: '[data-sf-actor="sailor"]' },
    flyby: { name: "the brig", select: '[data-sf-actor="brig"]' },
    decor: { name: "the signal-flag bunting", id: "flags", min: 1 },
  },
  internals: {
    ART, SM_PAL, OILSKIN, PEACOAT, NIGHT, WOMAN, WOMAN0, MAN, MAN0, MAN_CAP, KID, SAILOR, SF, SHIP, SHIP_W, SHIP_H, brig, ROWBOAT, WAVES, GULL, SWALLOW, SIGNALS, SIGNAL_KEYS,
    PAPER_BOAT, BASKET, BOUQUET, BASIL, HAT, CAP, HAT_POST, POST_FRAME, postFrame, LIGHTHOUSE, BEAM, beamRoom, LANTERN, sprites,
    MONASTERY, MONASTERY_SNOW, MON_W, MON_H, MON_GATE, MON_TRAY, MON_SLOTS, CANDLE, CANDLE_SHORT, CANDLE_JAR, MON_TOP,
    candleTime, candleKind, lastCard, toMonastery, fromMonastery,
    sailsOf, SHIP_MS, lampOn, quiet, dressOf, flagPlan, walkDir, walkersFor, dayScene, swallowsFor, flagsAlong, FLAP, tugPair, climbable, sameWay, play,
  },
});
} // end of the show's own code
}
