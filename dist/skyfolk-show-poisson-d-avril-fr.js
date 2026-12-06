// Skyfolk 0.2.8, show file "poisson-d-avril-fr": built from src/seasons/poisson-d-avril-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "poisson-d-avril-fr";
export const helpers = ["route","spots"];
export default function (K) {
"use strict";
const { $, CSS, DATE, DECOR, LOOKS, NAMES, PAL, blank, breath, byTop, cardSpots, cast, castPass, defineSeason, dots, edgeLeg, evening, firstBox, flyby, follow, fr, frameEl, frameHtml, grid, groupPass, hl, lazyArt, legDir, line, mirror, onLeg, out, puff, px, rise, route, routeVia, shadesOn, snowTop, spotFrame, stamp, stretchLeg, sweat, walkOff, wearFrame, windOf } = K;
{ // the show's own code
// poisson-d-avril-fr: Poisson d'avril (1 April, France, nationwide; one day, no lead-up or afterglow): a child cuts paper fish at dawn and spends the day sticking them, unseen, on the backs of a newspaper reader and a postie and on the faces of the cards; each fish is found with a laugh and given back; at dusk the fish come down, and in the evening the last one is kept on a card
//
// One part, the day, a scene per phase (plan(ctx), chosen at the start of
// each sequence; nothing waits for a phase):
//   small hours  setting the traps: a fish on the back of a reader asleep
//                on a card, a fish taped on a card face
//   dawn         cutting the fish: the child cross-legged beside a pile of
//                paper, scraps puffing, the first card fish of the day
//   morning      the reader stops to read an unbelievable headline, glances
//                back (the child freezes), and gets a fish on the back
//   afternoon    in turn: the postie posts a fish postcard at a letterbox
//                and gets a fish on the satchel; or the reader meets the
//                postie, who points: the fish is found, both laugh, the fish
//                goes back to the child
//   dusk         over by evening: the child peels the card fish off; the
//                reader's fish is found and goes into the child's bundle
//   evening      the keepsake: the last fish is found and taped on a card
// Weather: in rain the paper goes soggy and swims, the fish goes on top of
// the umbrella and a little shoal of paper fish swims across the sky; storm
// and exceptional weather hurry (the press on the move); fog hides the
// child (no glance); snow: the glance falls on the footprints; frost gives
// the child away by its breath; heat: shades, a newspaper and a cap as fans;
// wind: the card fish flutter and one blows away. No words: the cry is a
// bubble with a fish and "!".

// ---- art
const PDA_PAL = {
  ...PAL,
  m: "#2c3e78", // navy stripes, shorts
  c: "#6f8a5a", // the reader's coat
  C: "#4e6640", // its shade
  t: "#f3efe0", // tape
  L: "#9aa3ad", // print lines
  F: "#ff9f43", // paper fish (orange)
  f: "#c8661c", // its line
  B: "#62a8ff", // a blue paper fish (the bundle, the shoal)
  P: "#ff8fbf", // a pink one
  h: "#c9c6c0", // grey hair
};
const FISH_COLOURS = [["#ff9f43", "#c8661c"], ["#62a8ff", "#2f6cc0"], ["#ff8fbf", "#c4507f"], ["#74d68f", "#2f8f4c"], ["#ffd84a", "#b8900e"]];
const FISH_PALS = FISH_COLOURS.map(([F, f]) => ({ ...PDA_PAL, F, f }));

// Named frames.
const K = { stand: 1, jump: 4, slip: 5, tip: 6, tip2: 7, freeze: 8, press: 9, gig: 10, gig2: 11, cut: 12, cut2: 13, cheer: 14, lean: 15, bundle: 16 };
const A = { stand: 1, jump: 4, slip: 5, look: 6, reach: 7, hold: 8, laugh: 9, laugh2: 10, sleep: 11, point: 12, read: 13, post: 13, fan: 14 };
const FRAME = { kid: K, adult: A };
const EYES = { kid: [], reader: [], postie: [] }; // per frame [y, x0, x1] for the shades, or null

// A head 6 × 6 at (hx, hy), facing right (back: facing left); hair colour h.
function head(P, hx, hy, h, back = false, cap = false) {
  const X = (x) => (back ? hx + 5 - x : hx + x);
  const row = (a, b, y, c) => { for (let x = a; x <= b; x++) P(X(x), hy + y, c); };
  row(1, 4, 0, cap ? "u" : h); row(0, 5, 1, cap ? "u" : h);
  row(0, 1, 2, h); row(2, 5, 2, "s");
  row(0, 0, 3, h); row(1, 5, 3, "s");
  row(1, 5, 4, "s"); row(2, 4, 5, "s");
  if (cap) { P(X(5), hy + 2, "k"); P(X(6), hy + 2, "k"); }
  return [hy + 3, Math.min(X(3), X(5)), Math.max(X(3), X(5))];
}

// The child, 12 × 16, facing right.
function kid(p) {
  const g = grid(12, 16), P = (x, y, c) => px(g, x, y, c), H = (a, b, y, c) => hl(g, a, b, y, c);
  const sit = p === K.cut || p === K.cut2, lean = p === K.lean, fwd = p === K.tip || p === K.tip2 || p === K.press;
  const bx = fwd ? 4 : 3, jy = sit ? 10 : 6, jn = sit ? 4 : 5;
  // the jumper: white with navy stripes; navy shorts
  if (lean) [[3, 6], [3, 8], [4, 9], [4, 9], [3, 8]].forEach(([a, b], i) => H(a, b, 6 + i, i % 2 ? "m" : "n"));
  else for (let i = 0; i < jn; i++) H(bx, bx + 5, jy + i, i % 2 ? "m" : "n");
  if (!sit) { H(bx, bx + 5, 11, "m"); H(bx, bx + 5, 12, "m"); }
  const hx = lean ? 6 : fwd ? 4 : 3, hy = sit ? 4 : lean ? 4 : p === K.gig2 ? 1 : 0;
  EYES.kid[p] = head(P, hx, hy, "b");
  P(hx + 2, hy - 1, "b"); // a tuft
  P(hx + 4, p === K.freeze ? hy + 2 : hy + 3, "k");
  if (p === K.freeze) P(hx + 5, hy + 4, "k");
  if (p === K.cheer) P(hx + 5, hy + 4, "d");
  const legs = (pts) => pts.forEach(([x, y, c]) => P(x, y, c));
  const stand = [[4, 13, "s"], [7, 13, "s"], [4, 14, "n"], [7, 14, "n"], [4, 15, "k"], [5, 15, "k"], [7, 15, "k"], [8, 15, "k"]];
  const stride = [[4, 13, "s"], [7, 13, "s"], [3, 14, "n"], [8, 14, "n"], [2, 15, "k"], [3, 15, "k"], [8, 15, "k"], [9, 15, "k"]];
  const arm = (pts) => pts.forEach(([x, y, c]) => P(x, y, c || "n"));
  switch (p) {
    case 0: legs(stride); arm([[9, 7], [10, 8], [10, 9, "s"]]); break;
    case 2: legs(stride); arm([[2, 7], [2, 8], [2, 9, "s"]]); break;
    case 1: case 3: legs(stand); arm([[9, 7], [9, 8], [9, 9, "s"]]); break;
    case K.jump: legs([[4, 13, "k"], [5, 13, "k"], [7, 13, "k"], [8, 13, "k"]]); arm([[9, 6], [9, 5], [9, 4, "s"], [2, 6], [2, 5], [2, 4, "s"]]); break;
    case K.slip: legs([[3, 13, "s"], [8, 13, "s"], [2, 14, "n"], [9, 14, "n"], [1, 15, "k"], [2, 15, "k"], [9, 15, "k"], [10, 15, "k"]]); arm([[9, 7], [10, 7], [11, 7, "s"], [2, 7], [1, 7], [0, 7, "s"]]); break;
    case K.tip: case K.tip2:
      legs(p === K.tip ? [[5, 13, "s"], [5, 14, "n"], [5, 15, "k"], [8, 13, "s"], [9, 13, "s"], [10, 13, "n"], [10, 14, "k"]] : [[3, 13, "s"], [2, 13, "n"], [1, 13, "k"], [8, 13, "s"], [8, 14, "n"], [8, 15, "k"]]);
      arm([[3, 8], [3, 9, "s"], [0, 9, "f"], [1, 9, "F"], [2, 9, "F"], [1, 10, "F"], [2, 10, "f"]]); break;
    case K.freeze: legs(stand); arm([[2, 10, "s"]]); break;
    case K.press: legs([[4, 13, "s"], [8, 13, "s"], [3, 14, "n"], [9, 14, "n"], [3, 15, "k"], [4, 15, "k"], [9, 15, "k"], [10, 15, "k"]]); arm([[10, 7], [11, 7, "s"]]); break;
    case K.gig: case K.gig2: legs(stand); arm([[9, 8], [9, 7], [9, 6, "s"], [9, 5, "s"]]); break;
    case K.cut: case K.cut2:
      H(2, 9, 14, "m"); H(2, 3, 15, "k"); H(4, 7, 15, "n"); H(8, 9, 15, "k");
      arm([[9, 11], [9, 12, "s"], [10, 12, "k"], ...(p === K.cut ? [[11, 11], [11, 13]] : [[11, 12], [10, 11, "k"]])]); break;
    case K.cheer: legs(stand); arm([[9, 6], [9, 5], [9, 4, "s"], [2, 6], [2, 5], [2, 4, "s"]]); break;
    case K.lean: legs(stand); arm([[10, 10], [10, 11], [10, 12], [10, 13], [10, 14, "s"]]); break;
    case K.bundle: legs(stand); arm([[9, 8, "F"], [10, 8, "B"], [11, 8, "P"], [9, 9, "F"], [10, 9, "B"], [11, 9, "P"], [9, 10, "f"], [10, 10, "f"], [8, 10, "s"]]); break;
  }
  return out(g);
}
const KID = Array.from({ length: 17 }, (_, p) => kid(p));
// The same sheet with the tiptoe as its walk (frames 0–3): swapped in while sneaking.
const KID_TIP = [KID[K.tip], KID[K.tip2], KID[K.tip], KID[K.tip2], ...KID.slice(4)];

// A grown-up, 14 × 20, facing right: the reader (grey hair, round glasses,
// a sage coat to the knee, a newspaper) or the postie (blue cap and jacket,
// a satchel on a strap).
function adult(kind, p) {
  const g = grid(14, 20), P = (x, y, c) => px(g, x, y, c), H = (a, b, y, c) => hl(g, a, b, y, c);
  const rd = kind === "reader", co = rd ? "c" : "u", sh = rd ? "C" : "v", low = rd ? 14 : 12;
  if (rd && p === A.sleep) { // asleep sitting on the card, chin on chest, the paper over the knees
    head(P, 3, 7, "h");
    P(6, 10, "k"); P(7, 10, "k");
    for (let y = 13; y <= 18; y++) { H(2, 7, y, co); P(2, y, sh); }
    H(6, 11, 18, "k"); H(6, 11, 19, "k"); P(12, 17, "a"); H(12, 13, 18, "a"); H(12, 13, 19, "a");
    H(7, 11, 17, "w"); P(8, 17, "L"); P(10, 17, "L"); P(7, 16, "s");
    EYES[kind][p] = null;
    return out(g);
  }
  if (!rd && p === A.sleep) return adult(kind, 0);
  for (let y = 6; y <= low; y++) { H(3, 9, y, co); P(3, y, sh); }
  if (rd) H(3, 9, 14, sh);
  for (let y = low + 1; y <= 17; y++) H(4, 8, y, "k");
  if (!rd) { [[8, 6], [7, 7], [6, 8], [5, 9], [4, 10]].forEach(([x, y]) => P(x, y, "a")); H(1, 3, 11, "a"); H(1, 3, 12, "a"); H(1, 3, 13, "b"); }
  else if (p <= 3) { H(2, 3, 9, "w"); H(2, 3, 10, "L"); H(2, 3, 11, "w"); } // the paper folded under the far arm
  const hx = p === A.laugh || p === A.laugh2 ? 3 : 4, bare = !rd && p === A.fan;
  const eyes = head(P, hx, 0, rd ? "h" : "a", p === A.look, !rd && !bare);
  EYES[kind][p] = p === A.read && rd ? null : eyes;
  if (bare) { H(hx + 1, hx + 4, 0, "a"); H(hx, hx + 5, 1, "a"); }
  if (p === A.read && rd) {} // the face behind the paper
  else if (p !== A.look) { if (rd) { P(hx + 4, 3, "k"); P(hx + 5, 3, "k"); } else P(hx + 4, 3, "k"); }
  else P(hx + 1, 3, "k");
  if (p === A.laugh2) P(hx + 5, 4, "k");
  const legs = (pts) => pts.forEach(([x, y, c]) => P(x, y, c));
  const stand = [[5, 18, "k"], [8, 18, "k"], [5, 19, "a"], [6, 19, "a"], [8, 19, "a"], [9, 19, "a"]];
  const stride = [[4, 18, "k"], [9, 18, "k"], [3, 19, "a"], [4, 19, "a"], [9, 19, "a"], [10, 19, "a"]];
  const arm = (pts) => pts.forEach(([x, y, c]) => P(x, y, c || sh));
  const down = [[7, 7], [7, 8], [7, 9], [7, 10], [7, 11], [7, 12], [7, 13, "s"]];
  switch (p) {
    case 0: legs(stride); arm([[7, 7], [7, 8], [8, 9], [8, 10], [8, 11], [8, 12], [8, 13, "s"]]); break;
    case 2: legs(stride); arm([[7, 7], [6, 8], [6, 9], [6, 10], [6, 11], [6, 12], [6, 13, "s"]]); break;
    case A.jump: legs([[5, 18, "a"], [6, 18, "a"], [8, 18, "a"], [9, 18, "a"]]); arm([[10, 6], [10, 5], [10, 4, "s"], [2, 6], [2, 5], [2, 4, "s"]]); break;
    case A.slip: legs([[3, 18, "k"], [10, 18, "k"], [2, 19, "a"], [3, 19, "a"], [10, 19, "a"], [11, 19, "a"]]); arm([[10, 8], [11, 8], [12, 8, "s"], [2, 8], [1, 8], [0, 8, "s"]]); break;
    case A.reach: legs(stand); arm([[7, 8], [6, 9], [3, 10], [2, 10], [1, 10, "s"]]); break;
    case A.hold: legs(stand); arm([[8, 7], [9, 6], [10, 5], [11, 4, "s"]]); break;
    case A.laugh: case A.laugh2: legs(stand); arm([[7, 7], [7, 8], [8, 9], [9, 10, "s"]]); break;
    case A.point: legs(stand); arm([[8, 7], [9, 7], [10, 7], [11, 7], [12, 7, "s"]]); break;
    case 13:
      legs(stand);
      // the paper open before the face: only the top two rows of hair show
      if (rd) { arm([[7, 8], [8, 8]]); for (let y = 2; y <= 9; y++) H(5, 12, y, "w"); for (let y = 2; y <= 9; y++) P(9, y, "k"); for (const y of [4, 6, 8]) { H(6, 7, y, "L"); H(10, 11, y, "L"); } P(5, 10, "s"); P(12, 10, "s"); }
      else arm([[8, 8], [9, 9], [10, 10], [11, 11, "s"]]);
      break;
    case A.fan:
      legs(stand);
      if (rd) [[11, 1], [12, 1], [10, 2], [11, 2], [12, 2], [10, 3], [11, 3], [12, 3], [10, 4], [11, 4]].forEach(([x, y]) => P(x, y, "w"));
      else { H(10, 12, 3, "u"); H(10, 12, 4, "u"); P(13, 4, "k"); }
      arm([[8, 7], [9, 6], [10, 5, "s"]]); break;
    default: legs(stand); arm(down);
  }
  return out(g);
}
const READER = Array.from({ length: 15 }, (_, p) => adult("reader", p));
const POSTIE = Array.from({ length: 15 }, (_, p) => adult("postie", p));

// Pinned on a back, 7 × 4 (facing away from the wearer): 0 taped flat, 1
// flutter, 2 soggy, 3 snowy.
const BACK_FISH = [
  ["..tt...", ".FFFF.f", "FkFFfff", ".FFFF.f"],
  ["..tt.ff", ".FFFFf.", "FkFFff.", ".FFFF.."],
  ["..tt...", ".ffff..", "FkFFFf.", ".FFFFff"],
  [".nnnn..", ".FFFF.f", "FkFFfff", ".FFFF.f"],
];
// On a card face, 10 × 6: 0 flat, 1 flutter, 2 soggy, 3 soggy with the tail
// up (it swims), 4 snowy.
const FISH_BODY = ["...ttt....", "..FtttF...", ".FnkFfFF..", "FFFFFfFF..", ".FFFfFFF..", "..FFFF...."];
const tail = (rows, up) => dots(rows, (up ? [[9, 0], [8, 1], [9, 1], [8, 2], [8, 3], [9, 3]] : [[9, 1], [8, 2], [9, 2], [8, 3], [8, 4], [9, 4], [9, 5]]).map(([x, y]) => [x, y, "f"]));
const sag = (rows) => rows.map((r, y) => [...r].map((ch, x) => ((x < 2 || x > 7) && y > 0 ? rows[y - 1][x] : ch)).join(""));
const soggy = (rows) => rows.map((r, y) => (y === 5 ? r.replace(/F/g, "f") : r)); // the wet belly darkens
const CARD_FISH = [
  tail(FISH_BODY, false),
  tail(dots(FISH_BODY, [[6, 0, "F"]]), true),
  soggy(dots(tail(sag(FISH_BODY), false), [[5, 0, "."], [6, 0, "t"]])),
  soggy(dots(tail(sag(FISH_BODY), true), [[5, 0, "."], [6, 0, "t"]])),
  dots(tail(FISH_BODY, false), [[1, 0, "n"], [2, 0, "n"], [6, 0, "n"], [7, 0, "n"], [2, 1, "n"], [6, 1, "n"], [1, 2, "n"]]),
];
// The work on the "table", 10 × 6: a sheet and scissors, then one, two,
// three finished fish.
// The sheet is off-white (t) with a grey edge, so it shows on a white card;
// each finished fish is 4 × 2 with a dark tail.
const PILE_BASE = ["..........", "..........", ".......n.n", "ttttttt.k.", "tttttttk.k", "LLLLLLL..."];
const PILE = [0, 1, 2, 3].map((n) => dots(PILE_BASE, [[0, 2, "F", 1], [3, 1, "B", 2], [1, 0, "P", 3]].filter((q) => q[3] <= n).flatMap(([x, y, c]) => [[x, y, "k"], [x + 1, y, c], [x + 2, y, c], [x + 3, y, "f"], [x, y + 1, c], [x + 1, y + 1, c], [x + 2, y + 1, c], [x + 3, y + 1, "f"]])));
const LETTERBOX = [0, 1].map((up) => [
  ".llllll" + (up ? "r" : "."), "llllllb" + (up ? "r" : "."), "lkkkkkbb", "llllllbb", "llllllb" + (up ? "." : "r"), "bbbbbbb" + (up ? "." : "r"),
  ...Array(6).fill("...bb..."),
]);
const PAPER = ["wwwwwwkwwwww", "wLLLLwkwFFFw", "wwwwwwkFFFFF", "wLLLLwkFkFFF", "wwwwwwkwFFFw", "wLLLLwkwwwww", "wwwwwwkwwkww", "wLLLwwkwkkkw", "wwwwwwkwwwww"];
const POSTCARD = ["nnnnnrr", "nfFFnrr", "FFkFFnn", "nfFFnnn", "nnnnnnn"];
const CRY = [
  "...nnnnnnn...", ".nnnnnnnnnnn.", "nnnnnnnnnkknn", "nnFFFn.nnkknn", "nFkFFFFnnkknn", "nnFFFn.nnkknn",
  "nnnnnnnnnnnnn", "nnnnnnnnnkknn", ".nnnnnnnnnnn.", ".nn.nnnnnnn..", "nn...........",
];
const GIGGLE = ["..y..", "..y..", "yynyy", "..y..", "..y.."];
const ZED = ["LLLLL", "...L.", "..L..", ".L...", "LLLLL"];
// One fish of the shoal, 8 × 4, facing right (as flyby wants; it mirrors for dir -1).
const SHOAL_L = (c) => [`..${c}${c}${c}...`, `.${c}k${c}${c}${c}.f`, `${c}${c}${c}${c}${c}${c}ff`, `.${c}${c}${c}${c}${c}..`];
const SHOAL_ONE = (c, flick) => mirror(flick ? dots(SHOAL_L(c), [[7, 1, "."], [7, 0, "f"]]) : SHOAL_L(c));
// The orange fish leads; the blue and the yellow follow in a V, the lower one
// 3 px further back and 3 rows apart, so the two never touch.
function shoal(flip) {
  let rows = blank(28, 11);
  [[20, 4, "F"], [8, 0, "B"], [5, 7, "y"]].forEach(([x, y, c], i) => { rows = stamp(rows, SHOAL_ONE(c, (i % 2) !== flip), x, y); });
  return rows;
}

const snowOf = (frames) => snowTop(frames, { rel: true });
const shadesOf = (kind, frames) => shadesOn(frames, (f, i) => EYES[kind][i] || null);
const ART = {
  kid: { frames: KID, pal: PDA_PAL },
  kidTip: { frames: KID_TIP, pal: PDA_PAL },
  kidSnow: { frames: snowOf(KID), ring: false, pal: PDA_PAL },
  kidShades: { frames: shadesOf("kid", KID), ring: false, pal: PDA_PAL },
  reader: { frames: READER, pal: PDA_PAL },
  readerSnow: { frames: snowOf(READER), ring: false, pal: PDA_PAL },
  readerShades: { frames: shadesOf("reader", READER), ring: false, pal: PDA_PAL },
  postie: { frames: POSTIE, pal: PDA_PAL },
  postieSnow: { frames: snowOf(POSTIE), ring: false, pal: PDA_PAL },
  postieShades: { frames: shadesOf("postie", POSTIE), ring: false, pal: PDA_PAL },
  ...Object.fromEntries(FISH_PALS.flatMap((pal, i) => [[`backFish${i}`, { frames: BACK_FISH, pal }], [`cardFish${i}`, { frames: CARD_FISH, pal }]])),
  pile: { frames: PILE, pal: PDA_PAL },
  letterbox: { frames: LETTERBOX, pal: PDA_PAL },
  paper: { frames: [PAPER], pal: PDA_PAL },
  postcard: { frames: [POSTCARD], pal: PDA_PAL },
  cry: { frames: [CRY], pal: PDA_PAL },
  giggle: { frames: [GIGGLE], pal: PDA_PAL },
  zed: { frames: [ZED], ring: false, pal: PDA_PAL },
  zedLight: { frames: [ZED.map((r) => r.replace(/L/g, "n"))], ring: false, pal: PDA_PAL },
  shoal: { frames: [shoal(0), shoal(1)], pal: PDA_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene of each phase; the afternoon takes two in turn.
function sceneOf(phase, rising, turn = 0) {
  if (phase === "night") return rising === true ? "traps" : "keepsake";
  return { dawn: "cutting", morning: "reader", afternoon: turn % 2 ? "found" : "postie", dusk: "over" }[phase] || "reader";
}
// Fish on the cards at a window's start, by phase.
const fishAt = (phase, rising) => (phase === "night" ? 0 : { dawn: 0, morning: 1, afternoon: 3, dusk: 4 }[phase] || 0);
const capOf = (width) => (width < 600 ? 3 : 6);
// One sequence's plan. turn: the window's sequence count (the afternoon's
// turn, the shoal every other sequence); rnd: chance.
function plan(ctx, turn = 0, rnd = Math.random) {
  if (typeof rnd !== "function") rnd = Math.random;
  turn = Number(turn) || 0;
  const f = ctx.family, b = ctx.band, wet = f === "rain" || f === "storm", rush = f === "storm" || f === "exceptional";
  const windy = ctx.condition === "windy" || ctx.condition === "windy-variant", r = [rnd(), rnd(), rnd(), rnd()];
  return {
    scene: sceneOf(ctx.phase, ctx.rising, turn),
    stick: wet ? "umbrella" : "back",
    fishFrame: wet ? 2 : f === "snow" ? 4 : windy ? 1 : 0,
    backFrame: wet ? 2 : f === "snow" ? 3 : windy ? 1 : 0,
    swim: f === "rain",
    glance: !(f === "fog" || rush),
    stops: !rush,
    short: rush,
    shoal: f === "rain" && turn % 2 === 0,
    wind: windOf(ctx),
    tumble: windy && !wet,
    fan: b === "hot" || (b === "warm" && r[0] < 1 / 3),
    hot: b === "hot",
    frost: b === "freezing",
    snow: f === "snow",
    stir: r[1] < 1 / 3,
    crosser: r[2] < 0.5,
    midGlance: r[3] < 0.25,
    double: r[3] < 1 / 3,
  };
}

// ---- where things are pinned (CSS px on the actor; art px × 2 + the ring)
const BACK = { reader: [2, 14], postie: [2, 16], kid: [0, 12], sleeper: [0, 26] };
const HAND = { reader: [20, -2], postie: [20, -2] }; // clear of the face
const UMB = { kid: [2, -18], reader: [6, -20], postie: [6, -20] }; // the shaft in the front hand
const MOUTH = { kid: [8, 10], reader: [10, 10], postie: [10, 10] };
const GLOW = { kid: 64, reader: 84, postie: 84 };
const NAMES = { kid: { name: "kid" }, reader: { name: "reader" }, postie: { name: "postie" }, shoal: { name: "shoal" } };
const DECORS = { fish: { id: "fish" }, pile: { id: "pile" }, letterbox: { id: "letterbox" } };

// ---- the card fish (one decoration per window, run.pda.fish)
const fishSprite = (S, s) => S[`cardFish${(s && s.colour) || 0}`];
// Card fish hang on the right half of a card face only (frac of the room
// along it), never over the icon or the title on its left.
const FRAC = [0.55, 0.9];
const fracOf = (x, c, w) => Math.min(FRAC[1], Math.max(FRAC[0], (x - c.left - 6 - w / 2) / Math.max(1, c.width - 12 - w)));
// n of the first cards (by top), picked at random among the first eight, so
// no card is covered window after window.
function someCards(cards, n) {
  const pool = cards.slice(0, Math.max(n, 8));
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool.slice(0, n);
}
function ensureFish(run, S, st, P, ctx) {
  st.P = P;
  if (st.fish && !st.fish.dead) {
    const spots = st.fish.data.spots;
    if (spots.some((s) => s.frame !== P.fishFrame)) { for (const s of spots) s.frame = P.fishFrame; DECOR.redraw(st.fish); }
    return st.fish;
  }
  const cards = byTop(DECOR.forDecor(run.owner), (c) => c.width >= 90), n = Math.min(fishAt(ctx.phase, ctx.rising), capOf(innerWidth));
  st.colour = 0;
  const spots = someCards(cards, n).map((c) => ({ el: c.el, frac: FRAC[0] + Math.random() * (FRAC[1] - FRAC[0]), frame: P.fishFrame, colour: st.colour++ % 5 }));
  st.fish = cardSpots(run, DECORS.fish.id, spots, {
    h: S.cardFish0.h, sink: S.cardFish0.h + 6,
    sprite: (box) => fishSprite(S, box.data.spots.find((k) => k.el === box.card.el)),
    drawn: (box, s) => {
      const el = box.el.querySelector("[data-spot]"), win = el && el.firstChild, P2 = st.P;
      if (!win) return;
      el.style.transformOrigin = "50% 0";
      if (s.loop) { s.loop.cancel(); s.loop = null; } // the old picture's
      if (P2.swim) s.loop = run.loop(win.firstChild, S.cardFish0.w, 1800, 2, 2);
      if (s.fresh) { s.fresh = false; run.fx(el, [{ transform: "scale(1.15)" }, { transform: "scale(1)" }], { duration: 220, easing: "ease-out" }); }
    },
  });
  return st.fish;
}
const fishOn = (st, el) => !!(st.fish && !st.fish.dead && st.fish.data.spots.some((s) => s.el === el));
const fishCount = (st) => (st.fish && !st.fish.dead ? st.fish.data.spots.length : 0);
// A fish taped on card c near viewport x (on the card's right half). The cap
// holds for all but the evening's keepsakes (keep). → true if added
function addFish(run, S, st, c, x, keep = false) {
  const d = st.fish;
  if (!d || d.dead || !c || fishOn(st, c.el) || (!keep && fishCount(st) >= capOf(innerWidth))) return false;
  d.data.spots.push({ el: c.el, frac: fracOf(x, c, S.cardFish0.w), frame: st.P.fishFrame, colour: st.colour++ % 5, fresh: true });
  DECOR.redraw(d);
  return true;
}
// Remove the spot on card el from a cardSpots decoration and redraw. → the
// removed spot (with its last x0, y0), or null. (Promote: spots family.)
function spotOff(d, el) {
  if (!d || d.dead) return null;
  const list = d.data.spots, i = list.findIndex((s) => s.el === el);
  if (i < 0) return null;
  const [s] = list.splice(i, 1);
  DECOR.redraw(d);
  return s;
}
// A copy of a removed card fish on the stage: lifted off (peel) or blown away (wind).
function flyOff(run, S, s, blow) {
  if (!s || s.x0 == null) return;
  const sp = fishSprite(S, s), el = frameEl(sp, s.frame || 0, 0, 0);
  run.stage.appendChild(el);
  const g = { el };
  run.gifts.add(g); // a scroll fades it at once
  const at = (x, y, r = 0) => ({ transform: `translate(${Math.round(s.x0 + x)}px,${Math.round(s.y0 + y)}px) rotate(${r}deg)` });
  const kf = blow ? [{ ...at(0, 0), opacity: 1 }, { ...at(30 * blow, -14, 140 * blow), opacity: 0.8 }, { ...at(60 * blow, 6, 270 * blow), opacity: 0 }] : [{ ...at(0, 0), opacity: 1 }, { ...at(0, -10), opacity: 0 }];
  run.fx(el, kf, { duration: blow ? 1600 : 400, easing: "ease-out", fill: "forwards" }).finished.then(() => { run.gifts.delete(g); el.remove(); }, () => { run.gifts.delete(g); el.remove(); });
}

// ---- the cast
function person(C, run, S, P, look, kind, o = {}) {
  const a = C.actor(S[kind], NAMES[kind].name, {
    speed: o.speed, cycle: o.cycle,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: UMB[kind], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: GLOW[kind], sweat: kind === "kid" ? undefined : !P.fan, mouth: MOUTH[kind] }),
  });
  a.kind = kind;
  return a;
}
// The fish pinned on a's back (or on its umbrella's top).
function pinFish(S, P, a, colour, at) {
  const sp = S[`backFish${colour}`], u = UMB[a.kind];
  const [x, y] = P.stick === "umbrella" && u ? [u[0] + 10, u[1] - 8] : at || BACK[a.kind];
  if (a.fish) a.fish.remove();
  a.fish = wearFrame(a.el, sp, x, y, "fish", P.backFrame);
  a.colour = colour;
  return a.fish;
}
function unpin(a) { if (a.fish) { a.fish.remove(); a.fish = null; } }
const squash = (run, a) => run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.08,.92)", offset: 0.4 }, { transform: "scale(1,1)" }], { duration: 260, easing: "ease-out" });
const giggle = (run, S, a) => rise(run, a.el, S.giggle, a.w / 2 + a.d * 8, 6, { up: 14, ms: 1000 });
const zed = (run, S, ctx, a) => rise(run, a.el, ctx.dark ? S.zedLight : S.zed, a.w / 2 + a.d * 6, 4, { up: 18, ms: 1600, dx: 6 });
const cry = (run, S, a) => rise(run, a.el, S.cry, a.w / 2, 2, { up: 26, ms: 2000, dx: 0 });

// The child tiptoes to x on leg L (the tiptoe sheet as its walk).
async function tiptoe(C, S, k, L, x, speed = 35) {
  C.swap(k, S.kidTip);
  const ok = await C.walk(k, L, x, speed);
  C.swap(k, S.kid);
  C.pose(k, K.stand);
  return ok;
}

// ---- the shared beats (X: { run, S, ctx, P, st, C, legs })
// The mark glances back; the child freezes (in frost its breath nearly gives
// it away; in snow the mark looks at the footprints and shrugs).
async function glance(X, mark, kid) {
  const { C, run, P } = X, d = mark.d;
  C.pose(mark, A.look, d);
  C.pose(kid, K.freeze, d);
  if (P.frost) breath(run, kid.x + d * 8, kid.y - kid.h + 12, C.tied ? undefined : { fixed: true });
  if (!(await C.wait(900 + (P.frost ? 400 : 0)))) return false;
  if (P.snow || P.frost) squash(run, mark);
  C.pose(mark, A.stand, d);
  if (!(await C.wait(400))) return false;
  C.pose(kid, K.stand, d);
  return true;
}
// The child sneaks up (tiptoe), presses a fish on, hops back and giggles.
async function press(X, mark, kid, L, o = {}) {
  const { C, run, S, P } = X, d = mark.d, umb = P.stick === "umbrella";
  const to = mark.x - d * (umb ? 6 : 12);
  if (o.midGlance) {
    if (!(await tiptoe(C, S, kid, L, (kid.x + to) / 2))) return false;
    C.pose(kid, K.tip2, d);
    C.pose(mark, A.look, d);
    if (!(await C.wait(900))) return false;
    C.pose(mark, A.stand, d);
    if (!(await C.wait(300))) return false;
  }
  if (Math.abs(kid.x - to) > 2 && !(await tiptoe(C, S, kid, L, to, o.speed))) return false;
  if (umb && !(await C.jump(kid, kid.x, kid.y, 14, K.jump, 380))) return false;
  C.pose(kid, K.press, d);
  pinFish(S, P, mark, o.colour || 0, o.at);
  squash(run, kid);
  if (!(await C.wait(300))) return false;
  if (o.silent) { C.pose(kid, K.gig, d); return C.wait(900); }
  if (!(await C.jump(kid, kid.x - d * 16, kid.y, 8, K.jump, 320))) return false;
  C.land(kid);
  giggle(run, S, kid);
  return C.hold([[kid, [K.gig, K.gig2], d]], 1320, 220);
}
// The mark finds the fish: reaches back, holds it up, the cry rises, a
// laugh; the child, if there, cheers.
async function found(X, mark, kid, o = {}) {
  const { C, run, S, P } = X, d = mark.d;
  C.pose(mark, A.reach, d);
  if (!(await C.wait(P.short ? 250 : 500))) return false;
  const colour = mark.colour || 0;
  unpin(mark);
  mark.fish = wearFrame(mark.el, S[`backFish${colour}`], HAND[mark.kind][0], HAND[mark.kind][1], "fish", P.backFrame);
  C.pose(mark, A.hold, d);
  cry(run, S, mark);
  if (kid) C.pose(kid, K.cheer, kid.d);
  if (P.short) return C.wait(1500);
  if (!(await C.wait(600))) return false;
  const every = o.slow ? 320 : 240;
  const list = [[mark, [A.laugh, A.laugh2], d], ...(o.with || []).map((b) => [b, [A.laugh, A.laugh2], b.d])];
  if (kid) list.push([kid, [K.gig, K.gig2], kid.d]);
  return C.hold(list, every * 4, every);
}
// The fish goes back to the child (into its bundle).
async function give(X, mark, kid) {
  const { C } = X, d = Math.sign(kid.x - mark.x) || mark.d;
  C.pose(mark, A.hold, d);
  C.pose(kid, K.stand, -d);
  if (!(await C.wait(400))) return false;
  unpin(mark);
  C.pose(kid, K.bundle, -d);
  C.pose(mark, A.stand, d);
  return C.wait(500);
}
// At a leg's end: the child leans over the card edge and tapes a fish on its face.
async function tape(X, kid, L) {
  const { C, run, S, st, P } = X;
  if (!P.stops || !L || !L.c || fishOn(st, L.c.el) || fishCount(st) >= capOf(innerWidth)) return true;
  C.pose(kid, K.lean, kid.d);
  if (!(await C.wait(600))) return false;
  addFish(run, S, st, L.c, kid.x + kid.d * 6);
  C.pose(kid, K.stand, kid.d);
  return C.wait(150);
}
// At a leg's end at dusk: the child peels the card's fish off.
async function peel(X, kid, L) {
  const { C, run, S, st } = X;
  if (!L || !L.c || !fishOn(st, L.c.el) || (X.peeled || 0) >= 3) return true;
  X.peeled = (X.peeled || 0) + 1;
  C.pose(kid, K.lean, kid.d);
  if (!(await C.wait(500))) return false;
  flyOff(run, S, spotOff(st.fish, L.c.el), 0);
  C.pose(kid, K.bundle, kid.d);
  return C.wait(300);
}
// Windy: once per sequence one card fish comes unstuck and tumbles away.
function blowOne(X) {
  const { run, S, st, P } = X;
  if (!P.tumble || !fishCount(st)) return;
  run.later(3000 + Math.random() * 4000, () => {
    if (run.halted || !fishCount(st) || !run.calm()) return;
    const s = st.fish.data.spots[Math.floor(Math.random() * fishCount(st))];
    flyOff(run, S, spotOff(st.fish, s.el), Math.random() < 0.5 ? -1 : 1);
  });
}

// ---- scenes
// A stop at fraction u of leg k (kept far enough in for the child to stand
// a gap behind on the same leg).
function stopAt(legs, k, u, gap, extra) {
  const L = legs[k], d = legDir(L), len = Math.abs(L.x1 - L.x0);
  const x = onLeg(L, L.x0 + d * Math.max(len * u, Math.min(len - 4, gap + 30)));
  return { leg: k, x, ...extra };
}
// A group pass: cast (the leader first), the stops (s.action(m) plays the
// beat), Tape or Peel at the child's leg ends.
async function troupe(X, C, legs, side, M, o = {}) {
  const { P, ctx } = X, look = LOOKS.of(ctx), gap = o.gap || (P.stops ? 46 : 26), kid = M.find((m) => m.a.kind === "kid");
  const slipLeg = look.slip && legs ? legs.findIndex((L) => Math.abs(L.x1 - L.x0) >= 140) : -1;
  return groupPass(C, legs, M, {
    side, gap, stops: o.stops || [], stand: (m) => (m.a.kind === "kid" ? (o.kidStand != null ? o.kidStand : K.stand) : A.stand),
    spot: (s, m, i) => { const L = (legs || [edgeLeg(side)])[s.leg]; return { leg: s.leg, x: onLeg(L, s.x - legDir(L) * gap * i) }; },
    legStart: o.legStart,
    legEnd: async (m, g, L) => (m === kid && o.legEnd ? o.legEnd(m, g, L) : true),
    slip: slipLeg >= 0 && kid && { leg: slipLeg, frame: K.slip, who: (m) => m === kid },
  });
}
// A route; room: px the cards need under the keep-clear line for what rises
// from a head there (the cry is risen on the actor, so the core does not
// count it): a scene with a Found takes CRY_ROOM, the sleeper's zed ZED_ROOM.
const CRY_ROOM = 96, ZED_ROOM = 76;
const routeOf = (run, side, max, room) => routeVia(run, { side, max, room });
const legsOr = (legs, side) => legs || [edgeLeg(side)];
// Places an actor on a leg (a drop on the cards, a fade-in on the bottom edge).
async function enter(C, a, L, x, d) {
  if (C.tied) return C.drop(a, L, x, d);
  C.place(a, x, L.y, d);
  C.pose(a, A.stand, d);
  const at = C.at(a, x, L.y);
  return C.move(a.el, [{ ...at, opacity: 0 }, { ...at, opacity: 1 }], 400);
}
// Walks off the far end of leg L together (the first leads).
async function walkOff(C, list, L) {
  const d = legDir(L);
  const go = list.map((a, i) => C.wait(i * 300).then((ok) => ok && C.walk(a, L, onLeg(L, L.x1 - d * i * 44))).then((ok) => ok && (C.tied ? C.exit(a, d) : C.walk(a, null, L.x1 + d * (a.w + 30)))));
  return (await Promise.all(go)).every(Boolean);
}

// Small hours: the reader asleep on a card gets a fish; the child tiptoes all the way.
async function traps(X, side) {
  const { run, S, ctx, P, st } = X, legs = routeOf(run, side, 3, ZED_ROOM), look = LOOKS.of(ctx);
  return castPass(run, { side, legs }, async (C) => {
    Object.assign(X, { C, legs });
    const R = legsOr(legs, side), k = R.length > 1 ? 1 : 0, L = R[k], d = legDir(L);
    const sl = person(C, run, S, P, look, "reader");
    const sx = onLeg(L, L.x0 + d * Math.max(80, Math.abs(L.x1 - L.x0) * 0.6));
    C.place(sl, sx, L.y, d);
    C.pose(sl, A.sleep, d);
    const at = C.at(sl, sx, L.y);
    C.move(sl.el, [{ ...at, opacity: 0 }, { ...at, opacity: 1 }], 600);
    (async () => { while (sl.el.isConnected && !C.halted) { zed(run, S, ctx, sl); if (!(await C.wait(2200))) return; } })();
    const kid = person(C, run, S, P, look, "kid", { speed: 45 });
    C.swap(kid, S.kidTip);
    if (!(await C.wait(1000))) return;
    const act = async () => {
      if (!P.stops) { pinFish(S, P, sl, st.colour++ % 5, BACK.sleeper); C.pose(kid, K.press, d); return C.wait(250); }
      C.swap(kid, S.kid);
      if (P.stir) { C.pose(sl, A.look, d); C.pose(kid, K.freeze, d); if (!(await C.wait(400))) return false; C.pose(sl, A.sleep, d); if (!(await C.wait(500))) return false; }
      const ok = await press(X, sl, kid, L, { silent: true, at: BACK.sleeper, colour: st.colour++ % 5 });
      C.swap(kid, S.kidTip);
      return ok;
    };
    const stop = { leg: k, x: onLeg(L, sx - d * 14), action: act };
    const ok = await troupe(X, C, legs, side, [{ a: kid }], { stops: [stop], legEnd: (m, g, L2) => tape(X, kid, L2) });
    if (ok && sl.el.isConnected) { const t = sl.el.style.transform; await C.move(sl.el, [{ transform: t, opacity: 1 }, { transform: t, opacity: 0 }], 600); }
  });
}
// Dawn: cutting the fish beside a pile of paper; a reader crossing now and
// then (the child hides the bundle); the first card fish of the day.
async function cutting(X, side) {
  const { run, S, ctx, P, st } = X, legs = routeOf(run, side, 3), look = LOOKS.of(ctx);
  let pile = null;
  if (legs) pile = cardSpots(run, DECORS.pile.id, [{ el: legs[0].c.el, frac: side > 0 ? 0.45 : 0.55, frame: 0 }], { h: S.pile.h, sprite: () => S.pile });
  const ok = await castPass(run, { side, legs }, async (C) => {
    Object.assign(X, { C, legs });
    const R = legsOr(legs, side), L = R[0], d = legDir(L), kid = person(C, run, S, P, look, "kid");
    const ps = pile && pile.data.spots[0];
    const x = ps && ps.cx != null ? onLeg(L, ps.cx - d * (S.pile.w / 2 + 10)) : onLeg(L, L.x0 + d * (innerWidth * (side > 0 ? 0.3 : 0.3)));
    const cut = async () => {
      for (let i = 0; i < 4; i++) {
        if (!(await C.hold([[kid, [K.cut, K.cut2], d]], 1200, 300))) return false;
        puff(run, kid.x + d * 14, kid.y - 8, { n: 3, spread: 10, colour: ["#ff9f43", "#62a8ff", "#ff8fbf", "#ffd84a"][i], ...(C.tied ? {} : { fixed: true }) });
        if (ps) spotFrame(pile, ps, Math.min(3, i + 1));
      }
      if (ps) spotFrame(pile, ps, 0);
      C.pose(kid, K.bundle, d);
      if (!(await C.wait(500))) return false;
      if (P.crosser && legs && legs.length > 1) {
        const far = R[R.length - 1], fd = -legDir(far), rd = person(C, run, S, P, look, "reader", { speed: 50 });
        C.pose(kid, K.freeze, d);
        const a = { x0: far.x1, x1: far.x0 };
        if (!(await C.drop(rd, far, a.x0, fd))) return false;
        if (!(await C.walk(rd, far, (a.x0 + a.x1) / 2))) return false;
        C.pose(rd, P.fan ? A.fan : A.read, fd);
        if (!(await C.wait(1600)) || !(await C.walk(rd, far, a.x1)) || !(await C.exit(rd, fd))) return false;
      }
      C.pose(kid, K.stand, d);
      return true;
    };
    let taped = false; // one fish a sequence, under the cap: the first card fish of the day
    await troupe(X, C, legs, side, [{ a: kid }], {
      stops: [{ leg: 0, x, action: cut }], legEnd: async (m, g, L2) => { if (taped || g === 0) return true; const n = fishCount(st), ok = await tape(X, kid, L2); taped = fishCount(st) > n; return ok; },
    });
  });
  if (pile) DECOR.retire(pile);
  return ok;
}
// Morning: the reader reads, glances back, and gets a fish on the back.
async function reader(X, side) {
  const { run, S, ctx, P, st } = X, legs = routeOf(run, side, 3), look = LOOKS.of(ctx);
  return castPass(run, { side, legs }, async (C) => {
    Object.assign(X, { C, legs });
    const R = legsOr(legs, side), n = R.length, rd = person(C, run, S, P, look, "reader", { speed: 60 }), kid = person(C, run, S, P, look, "kid", { speed: 60 });
    const read = async () => {
      C.pose(rd, A.read, rd.d);
      const pp = wearFrame(rd.el, S.paper, 16, 2, "paper");
      const ok = await C.wait(1600);
      pp.remove();
      if (ok && P.fan) { C.pose(rd, A.fan, rd.d); return C.wait(1200); }
      return ok;
    };
    const mid = P.midGlance && P.glance && P.stops;
    const doPress = () => press(X, rd, kid, R[pk], { midGlance: mid, colour: st.colour++ % 5 });
    const pk = n > 2 ? 2 : n - 1, gk = n > 2 ? 1 : 0;
    const stops = !legs ? [{ leg: 0, x: innerWidth * (side > 0 ? 0.25 : 0.75), action: read }] : [stopAt(R, 0, 0.5, 46, { action: read })];
    if (P.glance && P.stops && !mid) stops.push(legs ? stopAt(R, gk, n > 2 ? 0.5 : 0.75, 46, { action: () => glance(X, rd, kid) }) : { leg: 0, x: innerWidth * 0.5, action: () => glance(X, rd, kid) });
    if (P.stops) stops.push(legs ? stopAt(R, pk, n > 2 ? 0.55 : 0.9, 46, { action: doPress }) : { leg: 0, x: innerWidth * (side > 0 ? 0.7 : 0.3), action: doPress });
    else stops.length = 0;
    await troupe(X, C, legs, side, [{ a: rd }, { a: kid }], {
      stops, legEnd: (m, g, L) => tape(X, kid, L),
      legStart: (m, g) => { if (!P.stops && m.a === kid && g === Math.min(1, n - 1)) onTheMove(X, rd, kid); },
    });
  });
}
// Storm and exceptional weather: the press on the move.
function onTheMove(X, mark, kid) {
  const { C, run, S, P, st } = X;
  run.later(500, () => {
    if (C.halted || run.dead || mark.fish) return;
    pinFish(S, P, mark, st.colour++ % 5);
    C.pose(kid, K.press, kid.d);
    run.later(250, () => { if (!C.halted && !run.dead) C.pose(kid, -1, kid.d); });
  });
}
// Afternoon A: the postie posts a fish postcard; the child presses a fish on the satchel.
async function postie(X, side) {
  const { run, S, ctx, P, st } = X, legs = routeOf(run, side, 3), look = LOOKS.of(ctx);
  const k = legs ? (legs.length > 2 ? 1 : 0) : 0;
  let box = null, lb = null;
  if (legs) {
    const el = legs[k].c.el;
    lb = run.decorate({ id: DECORS.letterbox.id, zone: "centre-top", at: legDir(legs[k]) > 0 ? 0.6 : 0.4, w: S.letterbox.w, h: S.letterbox.h, sink: 2, data: { up: 0 },
      pick: (cards) => cards.filter((c) => c.el === el), draw: (b) => { b.el.innerHTML = frameHtml(S.letterbox, b.data.up, 0, 0); } });
    box = firstBox(lb);
  }
  const ok = await castPass(run, { side, legs }, async (C) => {
    Object.assign(X, { C, legs });
    const R = legsOr(legs, side), L = R[k], d = legDir(L), po = person(C, run, S, P, look, "postie", { speed: 60 }), kid = person(C, run, S, P, look, "kid", { speed: 60 });
    const post = async () => {
      C.pose(po, A.post, d);
      const pc = wearFrame(po.el, S.postcard, 22, 20, "postcard");
      if (!(await C.wait(1300))) return false;
      pc.remove();
      if (lb && !lb.dead) { lb.data.up = 1; DECOR.redraw(lb); }
      C.pose(po, A.stand, d);
      if (P.hot) { C.pose(po, A.fan, d); if (!(await C.wait(1200))) return false; C.pose(po, A.stand, d); }
      return C.wait(500);
    };
    const both = async () => (await Promise.all([post(), C.wait(300).then((go) => go && press(X, po, kid, L, { colour: st.colour++ % 5, at: BACK.postie }))])).every(Boolean);
    const x = box ? onLeg(L, box.x + box.w / 2 - d * (po.w / 2 + 2)) : legs ? stopAt(R, k, 0.6, 46).x : innerWidth * (side > 0 ? 0.55 : 0.45);
    await troupe(X, C, legs, side, [{ a: po }, { a: kid }], {
      stops: P.stops ? [{ leg: k, x, action: both }] : [], legEnd: (m, g, L2) => tape(X, kid, L2),
      legStart: (m, g) => { if (!P.stops && m.a === kid && g === Math.min(1, R.length - 1)) onTheMove(X, po, kid); },
    });
  });
  if (lb) DECOR.retire(lb);
  return ok;
}
// The widest leg of a route (or the bottom edge).
function wideLeg(legs, side) {
  if (!legs) return edgeLeg(side);
  return legs.slice(1).reduce((b, L) => (Math.abs(L.x1 - L.x0) > Math.abs(b.x1 - b.x0) ? L : b), legs[legs.length > 1 ? 1 : 0]);
}
// Afternoon B: the reader meets the postie, who points; found; both laugh;
// the fish goes back to the child; the three walk off.
// The three need about 130 px: a route with such a leg is preferred, and the
// leg is stretched towards it within its card; every spot stays on the leg.
const MEET_LEN = 130;
async function meet(X, side) {
  const { run, S, ctx, P, st } = X, look = LOOKS.of(ctx);
  const legs = routeVia(run, { side, max: 3, room: CRY_ROOM, score: (ls) => (ls.slice(1).some((L) => Math.abs(L.x1 - L.x0) >= MEET_LEN) ? 1 : 0), enough: 1 });
  return castPass(run, { side, legs }, async (C) => {
    Object.assign(X, { C, legs });
    const W = wideLeg(legs, side), m0 = (W.x0 + W.x1) / 2, L = W.c ? stretchLeg({ ...W }, m0 - legDir(W) * MEET_LEN / 2, m0 + legDir(W) * MEET_LEN / 2) : W;
    const d = legDir(L), mid = (L.x0 + L.x1) / 2, at = (x) => onLeg(L, x);
    const rd = person(C, run, S, P, look, "reader", { speed: 60 }), po = person(C, run, S, P, look, "postie", { speed: 60 }), kid = person(C, run, S, P, look, "kid");
    rd.d = d; pinFish(S, P, rd, st.colour++ % 5);
    if (P.double) { po.d = -d; pinFish(S, P, po, st.colour++ % 5, BACK.postie); }
    const go = await Promise.all([enter(C, rd, L, L.x0, d).then((ok) => ok && C.walk(rd, L, at(mid - d * 22))), C.wait(400).then((ok) => ok && enter(C, po, L, L.x1, -d)).then((ok) => ok && C.walk(po, L, at(mid + d * 22)))]);
    if (!go.every(Boolean)) return;
    C.pose(rd, A.stand, d); C.pose(po, A.stand, -d);
    if (P.stops) { C.pose(po, A.point, -d); if (!(await C.wait(800))) return; }
    const both = [found(X, rd, null, { with: P.double ? [] : [po] })];
    if (P.double) both.push(C.wait(300).then((ok) => ok && found(X, po, null, { with: [rd] })));
    if (!(await Promise.all(both)).every(Boolean)) return;
    if (!(await enter(C, kid, L, at(L.x0 + d * 20), d))) return;
    if (!(await C.walk(kid, L, at(mid - d * 62)))) return;
    C.pose(kid, K.cheer, d);
    if (!(await C.wait(400)) || !(await give(X, rd, kid))) return;
    if (P.double && !(await give(X, po, kid))) return;
    C.pose(po, A.stand, d);
    await walkOff(C, [po, kid, rd], L);
  });
}
// Dusk: the child peels the card fish off; the reader comes the other way,
// the fish is found and goes into the child's bundle; off together.
async function over(X, side) {
  const { run, S, ctx, P, st } = X, want = new Set(st.fish && !st.fish.dead ? st.fish.data.spots.map((s) => s.el) : []);
  const legs = routeVia(run, { side, max: 3, want, room: CRY_ROOM }), look = LOOKS.of(ctx);
  return castPass(run, { side, legs }, async (C) => {
    Object.assign(X, { C, legs, peeled: 0 });
    const R = legsOr(legs, side), last = R.length - 1, L = R[last], d = legDir(L);
    const kid = person(C, run, S, P, look, "kid");
    // the walk ends on the last leg (no leg end there): its fish is peeled at the stop
    const end = legs ? stopAt(R, last, 0.35, 0, { end: true, action: () => peel(X, kid, L) }) : { leg: 0, x: innerWidth * (side > 0 ? 0.4 : 0.6), end: true, action: () => true };
    if (!(await troupe(X, C, legs, side, [{ a: kid }], { stops: [end], legEnd: (m, g, L2) => peel(X, kid, L2) }))) return;
    C.pose(kid, K.stand, d);
    const rd = person(C, run, S, P, look, "reader", { speed: 60 });
    rd.d = -d; pinFish(S, P, rd, st.colour++ % 5);
    if (!(await enter(C, rd, L, L.x1, -d)) || !(await C.walk(rd, L, kid.x + d * 40))) return;
    C.pose(rd, A.stand, -d);
    if (!(await found(X, rd, kid)) || !(await give(X, rd, kid))) return;
    C.pose(rd, A.stand, d);
    if (!(await C.wait(300))) return;
    await walkOff(C, [rd, kid], { ...L, x0: kid.x });
  });
}
// Evening: the last fish is found and kept on a card; once two hang there,
// a goodnight walk past them.
async function keepsake(X, side) {
  const { run, S, ctx, P, st } = X, legs = routeOf(run, side, 3, CRY_ROOM), look = LOOKS.of(ctx);
  const done = (st.keeps || 0) >= 2;
  return castPass(run, { side, legs }, async (C) => {
    Object.assign(X, { C, legs });
    const R = legsOr(legs, side), rd = person(C, run, S, P, look, "reader", { speed: 55 }), kid = person(C, run, S, P, look, "kid", { speed: 55 });
    if (done) {
      const k = R.findIndex((L) => L.c && fishOn(st, L.c.el)), stops = [];
      if (k >= 0) stops.push(stopAt(R, k, 0.6, 46, { action: async () => (await C.hold([[kid, K.cheer, kid.d]], 600)) && C.hold([[rd, [A.laugh, A.laugh2], rd.d]], 640, 320) }));
      return troupe(X, C, legs, side, [{ a: rd }, { a: kid }], { stops, legStart: (m, g) => { if (m.a === kid && g === R.length - 1) run.later(400, () => !C.halted && zed(run, S, ctx, kid)); } });
    }
    const k = R.length > 1 ? 1 : 0, L = R[k], d = legDir(L);
    pinFish(S, P, rd, st.colour++ % 5);
    if (!(await troupe(X, C, legs, side, [{ a: rd }], { stops: [stopAt(R, k, 0.4, 0, { end: true, action: () => true })] }))) return;
    C.pose(rd, A.stand, d);
    if (!(await found(X, rd, null, { slow: true }))) return;
    if (!(await enter(C, kid, L, L.x1, -d)) || !(await C.walk(kid, L, rd.x + d * 34))) return;
    C.pose(kid, K.cheer, -d);
    if (!(await C.wait(500)) || !(await give(X, rd, kid))) return;
    if (P.stops && L.c && !fishOn(st, L.c.el)) {
      C.pose(kid, K.lean, -d);
      if (!(await C.wait(600))) return;
      if (addFish(run, S, st, L.c, kid.x - d * 6, true)) st.keeps = (st.keeps || 0) + 1;
      C.pose(kid, K.cheer, -d);
      if (!(await C.wait(500))) return;
    }
    C.pose(rd, A.stand, d);
    await walkOff(C, [rd, kid], { ...L, x0: rd.x });
  });
}
const SCENES = { traps, cutting, reader, postie, found: meet, over, keepsake };

// ---- one sequence
// The side a sequence enters from: by turn, and in the afternoon (two scenes
// in turn) by pairs of turns, so each scene comes from both sides.
const sideOf = (scene, turn) => ((scene === "postie" || scene === "found" ? Math.floor(turn / 2) : turn) % 2 ? -1 : 1);
// Over by evening: when a window moves on to the night's scenes, the fish
// still up come down (lifted off one by one) before the scene starts.
async function takeDown(X) {
  const { run, S, st } = X;
  while (fishCount(st)) {
    flyOff(run, S, spotOff(st.fish, st.fish.data.spots[0].el), 0);
    if (!(await run.sleep(250))) return false;
  }
  return run.sleep(400);
}
async function play(run, ctx) {
  const S = sprites(), st = run.pda || (run.pda = { turn: 0, keeps: 0, colour: 0, shoals: 0 });
  const P = plan(ctx, st.turn), side = sideOf(P.scene, st.turn);
  st.turn++;
  if (!(await run.settle(1500))) return;
  ensureFish(run, S, st, P, ctx);
  const X = { run, S, ctx, P, st }, was = st.scene;
  st.scene = P.scene;
  if ((P.scene === "keepsake" || P.scene === "traps") && was && was !== P.scene && !(await takeDown(X))) return;
  blowOne(X);
  await SCENES[P.scene](X, side);
  if (P.shoal && !run.dead) {
    const dir = st.shoals++ % 2 ? -1 : 1; // the first shoal swims left to right, the next back
    await flyby(run, { sprite: S.shoal, name: NAMES.shoal.name, dir, ms: 9000, frames: 2, frameMs: 450, path: (t) => ({ u: dir > 0 ? t : 1 - t, yv: 70 + 4 * Math.sin(t * 6.28) }) });
  }
  await run.sleep(1200 + Math.random() * 800);
}

defineSeason({
  id: "poisson-d-avril-fr",
  name: "Poisson d'avril",
  since: "0.2.6",
  about: "On 1 April French children stick paper fish on people's backs without being noticed. When the fish is found, everyone shouts \"Poisson d'avril!\"",
  cultures: ["france"],
  date: DATE.fixed(4, 1),
  region: "nationwide",
  // One day: the sources record no preparation and nothing afterwards; the
  // fish are cut on the morning of the day itself.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true, // the fish hang on the card faces, not the tops
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child with a paper fish", select: '[data-sf-actor="kid"]' },
    decor: { name: "the paper fish on the cards", id: "fish", min: 1 },
  },
  internals: { PDA_PAL, FISH_PALS, FISH_COLOURS, KID, KID_TIP, READER, POSTIE, BACK_FISH, CARD_FISH, FRAME, ART, sprites, plan, sceneOf, fishAt, capOf, sideOf, fracOf, FRAC, spotOff },
});
} // end of the show's own code
}
