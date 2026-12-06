// Skyfolk 0.2.6, show file "tanjaua": built from src/seasons/tanjaua.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "tanjaua";
export const helpers = ["route","tiles","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorAt, blank, boxesOf, breath, breather, byTop, castPass, cycleTiles, defineSeason, dots, edgeStrip, evening, firstBox, flyby, follow, fr, frameEl, frameHtml, glowHtml, grid, groupPass, hopOut, imgHtml, keepChoice, lazyArt, legDir, legOnCard, line, out, puff, px, rise, route, routeVia, setFrame, shadesOn, shown, snowTop, stamp, stretchLeg, sway, sweat, trailSpot, wearFrame, windOf } = K;
{ // the show's own code
// tanjaua: Tânjaua de pe Mara, the ploughman's day (Maramureș, the Mara valley; the second Sunday of May; lead-up Friday: the plough team cuts the first furrow and the ploughman walks his cards; Saturday: the young men dress the yoke poles with birch, ribbons, a towel and a bell by a carved gate; Sunday: pairs of lads pull the ploughman on the plough's little cart to the stream, a pail splashes him for a rich year, a fiddler plays and the village dances; afterglow Monday: the poles carried home, green shoots in the furrow; in real rain the sky does the splashing)
//
// A small story over four days. The ploughman is a role, not a person. The
// gate carries the carving of the old Maramureș gates, the sun rosette on
// the lintel and the twisted rope down the posts (no cross: the sources for
// these gates name the sun, the rope and the tree of life). What stays out:
// any blessing of the ploughman or the field, and so any officiant, because
// the rite is not acted out; the splash is a laughing lad's pail.
//   lead 0 (Fri)  the plough team (two oxen, the yoke pole, the plough, the
//                 ploughman behind) crosses low along the bottom of the
//                 screen; a furrow grows along card tops; he walks his cards
//                 and stops to wipe his brow and look at the sky.
//   lead 1 (Sat)  a carved gate (the sun and the rope) on one card, bare
//                 yoke poles on others. A lad with a birch branch dresses
//                 each pole he passes (birch, then ribbons); a girl adds the
//                 towel and the bell.
//   day (Sun)     the gate, a table with pies, the fiddler; the stream along
//                 another card. The pogonici leads with his ribboned switch,
//                 two to four pairs of lads at their dressed yoke poles, the
//                 ploughman on the cart last. At the stream he steps down and
//                 a lad's pail splashes him; a towel. Sometimes he runs off
//                 first and is caught. Then pairs dance by the gate.
//   after (Mon)   the poles undressed and carried home one by one; shoots in
//                 the furrow; the empty cart parked by the gate.
// Weather: rain is the punchline (the pail stays empty: the sky does it); a
// storm brings the host's axe by the gate, a short procession and a huddle;
// freezing ices the stream (a dab from a hole); heat splashes the whole line;
// snow caps the poles and the furrow, shoots stand through it on Monday;
// fog and night: lanterns; wind: ribbons and towels fly level.

// ---- art
const TJ_PAL = {
  ...PAL,
  c: "#e6cf7a", // straw hat
  C: "#b89a45", // straw shadow, pail wood, cart wood
  E: "#7ccc52", // birch leaves, shoots
  G: "#2f7d3a", // leaf shadow
  p: "#e86aa0", // pink ribbon, scarf flowers
  m: "#5aa9e6", // stream water
  L: "#fff2b0", // lantern light
  h: "#cfcac0", // ox hide
  i: "#8f8a82", // ox shade, iron
  q: "#8a8f96", // stone, axe blade
  I: "#dff1ff", // ice
  W: "#d9d6cc", // a shirt in shade (the far lad of a pair)
  Q: "#d63a33", // a lad's red belt (the ploughman's is brown: PLO_PAL)
  X: "#d63a33", Y: "#f2c443", Z: "#2d5ea8", // ribbons (one colourway; the others swap these)
};
const PLO_PAL = { ...TJ_PAL, Q: "#8b5a2e" };
// The three ribbon colourways of the dressed poles.
const RIBBONS = [{ X: "#d63a33", Y: "#f2c443", Z: "#2d5ea8" }, { X: "#e86aa0", Y: "#ffffff", Z: "#3f9a4a" }, { X: "#d63a33", Y: "#ffffff", Z: "#9ad0ff" }];
const palOf = (k) => ({ ...TJ_PAL, ...RIBBONS[k] });
const W14 = ".".repeat(14);
const lean = (rows, n) => rows.map((r, y) => (y < n ? `.${r.slice(0, -1)}` : r));

// A man of the village (14 × 20), facing right: a small round straw hat, a
// white shirt with wide sleeves, a short black vest, a wide belt (Q: brown
// for the ploughman, red for the lads), wide white trousers, black wool
// socks and opinci. The ploughman alone has a moustache and a red flower with
// a green sprig on his hat band.
const HAT = { lad: ["......cccc....", "......rrrr....", "....cccccccc.."], plough: ["......ccccr...", "......cEcrr...", "....cccccccc.."] };
const HEAD = { lad: [".....kssss....", ".....ksskss...", ".....ksssss...", "......sss....."], plough: [".....kssss....", ".....ksskss...", ".....ksssss...", "......skkk...."] };
const NECK = ".....wwww.....";
const BODY = ["....wkkkkw....", "...wwkkkkww...", "...wwkkkkww...", "...s.kkkk.s..."];
const BODY_B = ["....wkkkkw....", "....wkkkkw....", "....wkkkkw....", "....skkkks...."];
const BELT = [".....QQQQ.....", ".....QQQQ.....", "....wwwwww...."];
const LEGS = {
  stand: ["....ww..ww....", "....ww..ww....", "....kk..kk....", "....kk..kk....", "....bbb.bbb..."],
  mid: ["....ww..ww....", "...ww....ww...", "...kk....kk...", "...kk....kk...", "...bbb...bbb.."],
  stride: ["...ww....ww...", "..ww......ww..", "..kk......kk..", ".kk........kk.", ".bbb.......bbb"],
  tuck: ["...ww....ww...", "..kk......kk..", "..bbb.....bbb.", W14, W14],
  kneeA: ["....ww.wwww...", "....ww...kk...", "....kk...bbb..", "....kk........", "....bbb......."],
  kneeB: ["...wwww.ww....", "...kk....ww...", "..bbb....kk...", ".........kk...", ".........bbb.."],
};
function man(kind) {
  const top = [...HAT[kind], ...HEAD[kind], NECK];
  const f = (body, legs) => [...top, ...body, ...BELT, ...legs];
  const up = fr(top, { 3: "...s.kssss..s.", 4: "...w.ksskssw..", 5: "...w.ksssssw..", 6: "...ww.sss.ww..", 7: "....wwwwwww..." });
  const spread = fr(top, { 7: "..s..wwww..s.." });
  return {
    walk: [f(BODY, LEGS.mid), f(BODY_B, LEGS.stride), f(BODY, LEGS.mid), f(BODY_B, LEGS.stand)],
    jump: [...up, "....kkkkkk....", ".....kkkk.....", ".....kkkk.....", ".....kkkk.....", ...BELT, ...LEGS.tuck],
    slip: [...top, "....wkkkkw....", ".swwkkkkkwws..", ".....kkkk.....", ".....kkkk.....", ...BELT, ...LEGS.stride],
    spread: [...spread, "...wwkkkkww...", ".....kkkk.....", ".....kkkk.....", ".....kkkk.....", ...BELT, ...LEGS.stand],
    f,
    top,
  };
}
const M_LAD = man("lad"), M_PLO = man("plough");
// The ploughman: 0–3 walk, 4 jump, 5 slip, 6 arms spread with eyes shut (the
// splash), 7 the towel to his face, 8 wiping his brow, looking up, 9 a palm
// held out (is it raining?).
const PLUGAR = [
  ...M_PLO.walk, M_PLO.jump, M_PLO.slip,
  fr(M_PLO.spread, { 4: ".....ksaass..." }),
  fr(M_PLO.f(BODY_B, LEGS.stand), { 3: ".....kssnnnr..", 4: ".....ksnnnnr..", 5: ".....ksnnnnr..", 6: "......snnnr...", 7: ".....wwwssw...", 8: "....wkkkkww..." }),
  fr(M_PLO.f(BODY_B, LEGS.stand), { 2: "....cccccccc..", 3: ".....kssssss..", 4: ".....ksskss.w.", 5: ".....ksssss.w.", 6: "......skkk..w.", 7: ".....wwwwww..." }),
  fr(M_PLO.f(BODY_B, LEGS.stand), { 8: "....wkkkkw.ss.", 9: "....wkkkkwww..", 10: "....wkkkkw...." }),
];
// A lad: 0–3 walk, 4 jump, 5 slip, 6 one arm raised, 7 and 8 the dance steps
// (an arm on the partner's shoulder, a knee up).
const LAD_UP = fr(M_LAD.f(BODY_B, LEGS.stand), { 1: "......rrrr.s..", 2: "....cccccccw..", 3: ".....kssss.w..", 4: ".....ksskssw..", 5: ".....ksssssw..", 6: "......sss..w..", 7: ".....wwwwww..." });
const FECIOR = [
  ...M_LAD.walk, M_LAD.jump, M_LAD.slip, LAD_UP,
  M_LAD.f(["....wkkkkwwws.", "...wwkkkkw....", "...wwkkkkw....", "...s.kkkk....."], LEGS.kneeA),
  M_LAD.f(["....wkkkkwwws.", "....wkkkkw....", "....wkkkkw....", "....skkkk....."], LEGS.kneeB),
];
const FR = { jump: 4, slip: 5, spread: 6, up: 6, towel: 7, brow: 8, palm: 9, danceA: 7, danceB: 8, stand: 3 };
// A girl (13 × 20): a white headscarf with pink dots, a braid, a white
// blouse under a short black vest, a white skirt to the knee under the
// red-and-black striped apron (the strongest block on her), white socks.
// 0–3 walk, 4 jump, 5 slip, 6 arms up (splashed), 7 and 8 dance (8 flared).
const G_TOP = ["....nnnnn....", "...nnpnnpn...", "...npsssss...", "...nkssksn...", "...nksssss...", "...kk.sss....", "...k.wwwww...", "...kwkkkkkw..", "...k.wkkkw.s."];
const G_SKIRT = ["....wkkkkk...", "...wwrrrrrw..", "...wwkkkkkw..", "..wwwrrrrrww.", "..wwwkkkkkww."];
const G_LEGS = {
  stand: [".....nn.nn...", ".....nn.nn...", ".....nn.nn...", ".....nn.nn...", ".....nn.nn...", "....bbb.bbb.."],
  a: [".....nn..nn..", "....nn...nn..", "....nn....nn.", "...nn.....nn.", "...nn.....nn.", "..bbb.....bbb"],
  tuck: ["....nn...nn..", "...nn....nn..", "...bbb...bbb.", ".............", ".............", "............."],
};
const g13 = (top, skirt, legs) => [...top, ...(skirt || G_SKIRT), ...legs];
const G_UP = fr(G_TOP, { 0: "..s.nnnnn.s..", 1: "..wnnpnnpnw..", 2: "..wnpsssssw..", 3: "..wnkssksnw..", 4: "...nksssss...", 6: "...k.wwwww...", 7: "...kwkkkkkw..", 8: "...k.wkkkw..." });
const G_FLARE = ["....wkkkkk...", "..wwwrrrrrww.", "..wwwkkkkkww.", ".wwwwrrrrrwww", ".wwwwkkkkkwww"];
const FATA = [
  g13(G_TOP, null, G_LEGS.stand), g13(fr(G_TOP, { 8: "...k.wkkkws.." }), null, G_LEGS.a), g13(G_TOP, null, G_LEGS.stand), g13(fr(G_TOP, { 8: "...k.wkkkws.." }), null, G_LEGS.a),
  g13(G_UP, null, G_LEGS.tuck),
  g13(fr(G_TOP, { 7: "s.kwkkkkkwws." }), null, G_LEGS.a),
  g13(G_UP, null, G_LEGS.stand),
  g13(fr(G_TOP, { 7: "...kwkkkkkwws", 8: "...k.wkkkw..." }), null, G_LEGS.stand),
  g13(fr(G_TOP, { 7: "...kwkkkkkwws", 8: "...k.wkkkw..." }), G_FLARE, G_LEGS.a),
];
// Two lads at one yoke (18 × 22), seen from the side: the near lad in full,
// the far one 3 px ahead (his hat, face and a leg), both leaning in, hands on
// the yoke at the chest; their legs alternate, so the pair reads as four legs.
const yokeOf = (near, far) => {
  const hands = dots(lean(near, 12), [[10, 9, "w"], [11, 9, "w"], [12, 9, "s"]]);
  const back = lean(far, 12).map((r) => r.replace(/s/g, "l").replace(/w/g, "W"));
  return stamp(stamp(blank(18, 22), back, 4, 2), hands, 0, 2);
};
const YOKE = [0, 1, 2, 3].map((i) => yokeOf(M_LAD.walk[i], M_LAD.walk[(i + 2) % 4])).concat([yokeOf(M_LAD.jump, M_LAD.jump), yokeOf(M_LAD.slip, M_LAD.walk[1])]);
// The dressed yoke pole (tânjală) on the yoke pair's outlined grid (20 × 24,
// ring: false): the yoke bar across the chests, the pole back to the left
// edge at hip height, the birch plume standing up from the yoke above the
// hats, three ribbons (X Y Z), a white towel with red ends, a yellow bell.
// Looks: hang, stream (wind), wet (rain: dark and limp), snow.
function tanja(look) {
  let g = blank(20, 24);
  const plume = look === "wet"
    ? ["..G..", ".GEG.", "GGEGG", ".GaG.", "..a..", "..a.."]
    : look === "snow" ? [".nnn.", "nnEnn", "EGEGE", "GEGEG", ".GaG.", "..a.."] : [".EEE.", "EEGEE", "EGEGE", "GEGEG", ".GaG.", "..a.."];
  g = stamp(g, plume, 14, 1);
  g = dots(g, [...Array.from({ length: 10 }, (_, i) => [9 + i, 12, "b"]), ...Array.from({ length: 5 }, (_, i) => [16, 7 + i, "a"]), [14, 13, "a"], [13, 14, "a"], ...Array.from({ length: 13 }, (_, i) => [i, 15, "a"])]);
  const rib = {
    hang: [[14, 7, "X"], [14, 8, "X"], [14, 9, "X"], [18, 7, "Y"], [18, 8, "Y"], [18, 9, "Y"], [18, 10, "Y"], [15, 7, "Z"], [15, 8, "Z"]],
    snow: [[14, 7, "X"], [14, 8, "X"], [14, 9, "X"], [18, 7, "Y"], [18, 8, "Y"], [18, 9, "Y"], [15, 7, "Z"], [15, 8, "Z"]],
    stream: [[13, 3, "X"], [12, 3, "X"], [11, 2, "X"], [13, 4, "Y"], [12, 5, "Y"], [11, 5, "Y"], [10, 5, "Y"], [13, 6, "Z"], [12, 6, "Z"]],
    wet: [[14, 7, "d"], [14, 8, "d"], [18, 7, "u"], [18, 8, "u"], [15, 7, "k"]],
  }[look];
  g = dots(g, rib);
  const towel = look === "stream" ? [[0, 14, "r"], [1, 14, "n"], [2, 14, "n"], [3, 14, "n"], [4, 14, "n"], [1, 13, "n"], [2, 13, "n"], [3, 13, "r"]]
    : look === "wet" ? [[3, 16, "n"], [3, 17, "n"], [3, 18, "n"], [3, 19, "r"]] : [[2, 16, "n"], [3, 16, "n"], [2, 17, "n"], [3, 17, "n"], [2, 18, "n"], [3, 18, "n"], [2, 19, "r"], [3, 19, "r"]];
  return dots(g, [...towel, [8, 16, "y"], [8, 17, "y"], [7, 17, "y"], [9, 17, "y"]]);
}
const TANJA_LOOKS = ["hang", "stream", "wet", "snow"];
const TANJA = Object.fromEntries(TANJA_LOOKS.map((l) => [l, Array(6).fill(tanja(l))]));

// The plough's little cart (teleguță) with the ploughman seated, 20 × 22:
// one spoked wheel, a short beam, a striped pillow, him facing right with his
// knees up, the pole stub forward, a birch sprig at the back. 0–3 roll (two
// spoke states, a 1 px bounce), 4 jump (his hat a pixel off his head), 5 slip
// (tipped back, his arms up). The empty cart has the same grid (a swap).
const WHEEL = [
  ["..bbbb..", ".bC..Cb.", "b..CC..b", "b.CaaC.b", "b.CaaC.b", "b..CC..b", ".bC..Cb.", "..bbbb.."],
  ["..bbbb..", ".b.CC.b.", "b...C..b", "bCCaaCCb", "bCCaaCCb", "b..C...b", ".b.CC.b.", "..bbbb.."],
];
const SPRIG = ["E.", "EG", "GE", "Ea", ".a", ".a", ".a"];
const SEATED = ["......ccccr.", "......cEcrr.", "....cccccccc", ".....kssss..", ".....ksskss.", ".....ksssss.", "......skkk..", ".....wkkwww.", ".....kkkwwws", ".....kkkk.ww", "rkrkrkrk..bb"];
const CART_BASE = (rider, w, up) => {
  let g = blank(20, 22);
  g = stamp(g, SPRIG, 0, 6 - up);
  g = stamp(g, rider ? SEATED : [...Array(10).fill("............"), "rkrkrkrk...."], 1, 2 - up);
  g = dots(g, [...Array.from({ length: 16 }, (_, i) => [i, 13 - up, "b"]), ...Array.from({ length: 4 }, (_, i) => [16 + i, 13 - up, "a"])]);
  return stamp(g, WHEEL[w], 3, 14);
};
const cartFrames = (rider) => {
  const f = [CART_BASE(rider, 0, 0), CART_BASE(rider, 1, 1), CART_BASE(rider, 0, 1), CART_BASE(rider, 1, 0)];
  const jump = rider ? stamp(stamp(CART_BASE(false, 0, 0), SEATED.slice(3), 1, 5), SEATED.slice(0, 3), 1, 1) : CART_BASE(false, 0, 0);
  let slip = stamp(blank(20, 22), CART_BASE(rider, 1, 0).slice(0, 14).map((r) => `.${r.slice(0, -1)}`), 0, -2);
  slip = stamp(slip, CART_BASE(rider, 1, 0).slice(14), 0, 14);
  if (rider) slip = dots(slip, [[5, 3, "s"], [13, 3, "s"], [5, 4, "w"], [13, 4, "w"]]);
  return [...f, jump, slip];
};
const CART = cartFrames(true), CART_EMPTY = cartFrames(false);

// The plough team for the lead-up (50 × 18): two pale oxen yoked (the far one
// darker, a step ahead), the yoke pole back to a wooden plough with its iron
// share, and the ploughman behind with both hands on the handles. 0–1 walk.
const OX = ["...............kk.", "..............k..k", "...hhhhhhhhhhhhhh.", "hhhhhhhhhhhhhhhkhh", "hhhhhhhhhhhhhhhhhs", "hhhhhhhhhhhhhhhh..", ".hhhhhhhhhhhhh....", ".hh..hh...hh..hh..", ".hh..hh...hh..hh..", ".kk..kk...kk..kk.."];
const OX_B = fr(OX, { 7: ".hh...hh.hh...hh..", 8: "hh....hh.hh....hh.", 9: "kk....kk.kk....kk." });
const MINI = ["..cccc...", ".cccccc..", "..kssss..", "..ksskss.", "...sss...", "..wkkkww.", "..wkkkk.s", "..wkkkk..", "...QQQ...", "...www...", "...ww.ww.", "...ww.ww.", "...kk.kk.", "..bbb.bbb"];
function team(k) {
  let g = blank(50, 18);
  const ox = k ? OX_B : OX, far = ox.map((r) => r.replace(/h/g, "i"));
  g = stamp(g, far, 32, 5);
  g = stamp(g, ox, 29, 7);
  g = dots(g, [...Array.from({ length: 16 }, (_, i) => [14 + i, 11, "a"]), [44, 8, "b"], [44, 9, "b"], [45, 8, "b"]]);
  g = stamp(g, ["....bb.", "...bb..", "..bbbbb", ".bb..b.", "bb...qq", "....qqq"], 9, 11);
  const legs = k ? ["...w.ww..", "...ww.w..", "...k..k..", "..bb..bb."] : MINI.slice(10);
  return stamp(g, [...fr(MINI.slice(0, 10), { 6: "..wkkkkss", 5: "..wkkkkw." }), ...legs], 3, 4);
}
const TEAM = [team(0), team(1)];

// The carved Maramureș gate from the front (26 × 24): two thick posts, a
// shingled little roof wider than the posts, an open doorway, and the
// carving the old gates carry: the sun on the lintel (a small rosette, a
// round middle with a ring of rays) and the twisted rope down both posts
// (diagonal strands, mirrored on the right post). No cross: the sources for
// these gates name the sun, the twisted rope and the tree of life, not a
// cross; nothing on the ridge. 1: a lantern lit under the roof.
const ROPE = ["lab", "bla", "abl"]; // the left post's strands, row by row; the right post mirrors them
const SUN = ["lblbl", "byyyb", "lyyyl", "byyyb", "lblbl"]; // on the lintel's middle, rows 4–8
const GATE0 = [
  ".aaaaaaaaaaaaaaaaaaaaaaaa.",
  "aabaabaabaabaabaabaabaabaa",
  "abaabaabaabaabaabaabaabaab",
  "aaaaaaaaaaaaaaaaaaaaaaaaaa",
  ...Array.from({ length: 5 }, (_, i) => `..bbbbbbbbb${SUN[i]}bbbbbbbb..`),
  ...Array.from({ length: 15 }, () => "..bbb................bbb.."),
].map((r, y) => (y < 6 ? r : `..${ROPE[y % 3]}${r.slice(5, 21)}${[...ROPE[y % 3]].reverse().join("")}..`));
const GATE = [GATE0, dots(GATE0, [[12, 9, "k"], [12, 10, "k"], [11, 11, "k"], [12, 11, "L"], [13, 11, "k"], [11, 12, "k"], [12, 12, "y"], [13, 12, "k"], [12, 13, "k"]])];
// A yoke pole stood on end (9 × 22), leaning a pixel: a plain shaft, no bar
// across it (a bar near the top would read as a cross). 0 bare, 1 the birch
// plume on its tip, 2 plume and ribbons falling from under it, 3 full (the
// towel tied round the shaft, the bell), 4 the day after (the plume gone, one
// ribbon left).
function pole(stage) {
  let g = blank(9, 22);
  g = dots(g, Array.from({ length: 15 }, (_, i) => [i < 7 ? 5 : 4, 7 + i, "a"]));
  if (stage >= 1 && stage <= 3) g = stamp(g, [".EEE.", "EEGEE", "EGEGE", "GEGEG", "EGEGE", ".GaG.", "..a.."], 3, 0);
  if (stage >= 2 && stage <= 3) g = dots(g, [[4, 7, "X"], [3, 8, "X"], [3, 9, "X"], [2, 10, "X"], [6, 7, "Y"], [7, 8, "Y"], [7, 9, "Y"], [7, 10, "Y"], [8, 11, "Y"], [6, 8, "Z"], [6, 9, "Z"]]);
  if (stage === 3) g = dots(g, [[4, 12, "n"], [3, 12, "n"], [3, 13, "n"], [2, 13, "n"], [3, 14, "n"], [2, 14, "n"], [2, 15, "r"], [3, 15, "r"], [6, 13, "y"], [6, 14, "y"], [7, 14, "y"]]);
  if (stage === 4) g = dots(g, [[6, 7, "X"], [6, 8, "X"], [6, 9, "X"]]);
  return g;
}
const POLE = [0, 1, 2, 3, 4].map(pole);
const POLE_AFTER = 4;
// The furrow (12 × 4 tiles): 0 fresh earth, 1 small shoots, 2 taller shoots,
// 3 snow-dusted, 4 shoots standing green through the snow.
const EARTH = ["............", "..b.....b...", ".aab.baaab.a", "aaaaaaaaaaaa"];
const FURROW = [
  fr(EARTH, { 0: "............" }),
  fr(EARTH, { 1: "..b.E...bE..", 0: "............" }),
  fr(EARTH, { 0: "....E....E..", 1: "..bEE...bEE." }),
  fr(EARTH, { 1: ".nnnn.nnnnn.", 2: "nannnnnaannn" }),
  fr(EARTH, { 0: "....E....E..", 1: ".nnEn.nnnEn.", 2: "nannnnnaannn" }),
];
const FUR = { fresh: 0, shoots: 1, tall: 2, snow: 3, snowShoots: 4 };
// The stream (16 × 4 tiles): 0–2 the ripple moving, 3 iced (a dark crack).
const WATER = ["..vn......vn....", "mmmmmmvnmmmmmmmm", "mmmmmmmmmmmmumm.", "uummmmmuuummmmmu"].map((r) => r.replace(/\.$/, "m"));
const shift = (rows, n) => rows.map((r) => r.slice(-n) + r.slice(0, -n));
const STREAM = [WATER, shift(WATER, 5), shift(WATER, 11), ["IIInIIIIIInIIIII", "gggggkgggggggggg", "gIgggggkkgggIggg", "mmgggggggkgggggm"]];
const ICE = 3;
const STONE = [".qq.", "qqqq", "qiqq"];
// Small things: the axe stuck in the ground, the table with three pies, a
// lantern, a fiddler's note, a bell's glint, a stone.
const AXE = ["..bb...", "...bb..", "....b..", "....b..", "....b..", "..qqbqq", ".qqqqqq", ".qnqqqn", "..n.n.."];
const MASA = ["..yCy..yCy..yCy...", ".yyyyy.yyyy.yyyyy.", "..................", "nnnnnnnnnnnnnnnnnn", "rnrnrnrnrnrnrnrnrn", ".b..............b.", ".b..............b.", ".b..............b.", ".b..............b."];
const LANTERN = ["..a..", ".kkk.", "kLyLk", "kyLyk", "kLyLk", ".kkk.", "..a..", "....."];
const NOTE = [["...kk", "...kk", "...k.", "...k.", ".kkk.", "kkk.."], ["..kkk", "..k.k", "..k.k", "..k.k", "kkk.k", "kkk.."]];
const SPARK = [".y.", "yny", ".y."];
// The fiddler (14 × 20), a lad with the fiddle under his chin: 0–3 bowing.
const FIDDLE = (k) => dots(M_LAD.f(BODY_B, k % 2 ? LEGS.stand : fr(LEGS.stand, { 4: "....bbb.bb...." })), [
  [9, 7, "b"], [10, 7, "b"], [11, 7, "b"], [12, 7, "a"], [9, 8, "b"], [10, 8, "b"], [11, 8, "b"], [8, 9, "s"],
  ...[[[6, 5], [7, 6], [8, 7], [9, 8], [10, 9]], [[8, 6], [9, 7], [10, 8], [11, 9], [12, 10]], [[7, 4], [8, 5], [9, 6], [10, 7], [11, 8]], [[9, 6], [10, 7], [11, 8], [12, 9], [13, 10]]][k].map(([x, y]) => [x, y + 1, "k"]),
]);
const CETERAS = [0, 1, 2, 3].map(FIDDLE);
// What the lads carry (pictures pinned on them): the pogonici's switch with
// a red ribbon, a birch branch on the shoulder, the wooden pail (0 hanging,
// 1 swung up, 2 upside down), a bare pole on the shoulder.
const SWITCH = ["........r", ".......rb", "......b.r", ".....b...", "....b....", "...b.....", "..b......", ".b.......", "b........"];
const BIRCH = ["..EEE..", ".EEGEE.", "EEGEGEE", ".EGEGE.", "..EGE..", "...a...", "...a...", "...a...", "...a...", "...a...", "...a...", "...a..."];
const PAIL = [["......", ".CCCC.", "CkkkkC", "CCCCCC", "CkkkkC", ".CCCC."], ["..mm..", "CmmmmC", "CkkkkC", "CCCCCC", "CkkkkC", ".CCCC."], [".CCCC.", "CkkkkC", "CCCCCC", "CkkkkC", ".CCCC.", "......"]];
const POLE_CARRY = ["b...............", "baaaaaaaaaaaaaaa", "b..............."].concat(["................", "................"]);
// Snow on heads (the shared look) and sunglasses in the heat.
const shades = (frames, row) => shadesOn(frames, (f) => { const x0 = Math.max(0, f[row].indexOf("s")); return [row, x0, x0 + 3]; });

const ART = {
  plugar: { frames: PLUGAR, pal: PLO_PAL },
  fecior: { frames: FECIOR, pal: TJ_PAL },
  fata: { frames: FATA, pal: TJ_PAL },
  yoke: { frames: YOKE, pal: TJ_PAL },
  cart: { frames: CART, pal: TJ_PAL },
  cartEmpty: { frames: CART_EMPTY, pal: TJ_PAL },
  team: { frames: TEAM, pal: PLO_PAL },
  ceteras: { frames: CETERAS, pal: TJ_PAL },
  plugarSnow: { frames: snowTop(PLUGAR, { rel: true, maxRow: 2 }), ring: false, pal: TJ_PAL },
  feciorSnow: { frames: snowTop(FECIOR, { rel: true, maxRow: 2 }), ring: false, pal: TJ_PAL },
  fataSnow: { frames: snowTop(FATA, { rel: true, maxRow: 2 }), ring: false, pal: TJ_PAL },
  yokeSnow: { frames: snowTop(YOKE, { maxRow: 5 }), ring: false, pal: TJ_PAL },
  cartSnow: { frames: snowTop(CART, { maxRow: 5 }), ring: false, pal: TJ_PAL },
  plugarShades: { frames: shades(PLUGAR, 4), ring: false, pal: TJ_PAL },
  feciorShades: { frames: shades(FECIOR, 4), ring: false, pal: TJ_PAL },
  fataShades: { frames: shades(FATA, 3), ring: false, pal: TJ_PAL },
  yokeShades: { frames: YOKE.map((f) => dots(blank(20, 24), [[8, 7, "k"], [9, 7, "k"], [10, 7, "k"], [11, 7, "k"], [12, 7, "k"]])), ring: false, pal: TJ_PAL },
  ...Object.fromEntries(TANJA_LOOKS.flatMap((l) => RIBBONS.map((_, k) => [`tanja_${l}_${k}`, { frames: TANJA[l], ring: false, pal: palOf(k) }]))),
  gate: { frames: GATE, pal: TJ_PAL },
  pole: { frames: POLE, pal: TJ_PAL },
  furrow: { frames: FURROW, ring: false, pal: TJ_PAL },
  stream: { frames: STREAM, ring: false, pal: TJ_PAL },
  stone: { frames: [STONE], pal: TJ_PAL },
  axe: { frames: [AXE], pal: TJ_PAL },
  masa: { frames: [MASA], pal: TJ_PAL },
  lantern: { frames: [LANTERN], pal: TJ_PAL },
  note: { frames: NOTE, pal: TJ_PAL },
  spark: { frames: [SPARK], ring: false, pal: TJ_PAL },
  switch: { frames: [SWITCH], pal: TJ_PAL },
  birch: { frames: [BIRCH], pal: TJ_PAL },
  pail: { frames: PAIL, pal: TJ_PAL },
  poleCarry: { frames: [POLE_CARRY], pal: TJ_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SUNNY = ["clear", "partly"];
// The dressed poles' look: snow on them, flying level in wind and storms,
// dark and limp in rain, else hanging.
function tanjaLook(ctx) {
  if (ctx.family === "snow") return "snow";
  const w = windOf(ctx);
  return w >= 2 ? "stream" : w === 0 ? "wet" : "hang";
}
// The water at the stream: rain (the sky does it: an empty pail), quick (a
// storm: one splash), ice (a dab from a hole), line (heat: every pair gets
// one), else a splash.
function waterOf(ctx) {
  if (ctx.family === "rain") return "rain";
  if (ctx.family === "storm") return "quick";
  if (ctx.family === "exceptional") return "splash";
  if (ctx.band === "freezing") return "ice";
  if (ctx.band === "hot") return "line";
  return "splash";
}
const streamIced = (ctx) => ctx.band === "freezing" && ctx.family !== "rain";
// Yoke pairs in the procession by the screen's width: phones, from 700 px, from 1100 px.
const pairsFor = (vw) => (vw < 700 ? 2 : vw < 1100 ? 3 : 4);
// One sequence: what it shows. s: r, r2, r3 (chances), vw (the screen's
// width), polesLeft (Monday: poles still standing) →
// {
//   look, tanja, steps (Friday, Saturday, Monday: the passes and the plough
//   team in order: { kind: "team", dir } | { kind: "walk", who, carry, stop,
//   follower, act, dir }), furrow { frame, n }, gate { lit, fiddler, table,
//   poles, cart, glow }, poles { n, frame }, peek, stream { iced }, axe,
//   sparks, procession { pairs, legs, escape, gather }, water { kind, girl,
//   second, pogonici, shiver, rub }, dance { pairs, ms, fan, sitter, huddle,
//   tune }, quiet, trail
// }
function plan(ctx, s = {}) {
  if (!s || typeof s !== "object") s = {};
  const r = s.r != null ? s.r : 0.5, r2 = s.r2 != null ? s.r2 : 0.5, r3 = s.r3 != null ? s.r3 : 0.5, vw = s.vw || 1280, phone = vw < 700;
  const fam = ctx.family, band = ctx.band, ph = ctx.phase, part = ctx.part, i = ctx.dayIndex || 0;
  const night = ph === "night", rough = fam === "storm" || fam === "exceptional", lit = night || ph === "dusk" || fam === "fog";
  const P = {
    look: LOOKS.of(ctx), tanja: tanjaLook(ctx), steps: [], furrow: null, gate: null, poles: null, peek: false, stream: null, axe: false,
    sparks: false, procession: null, water: null, dance: null, quiet: false, trail: band === "freezing" ? "#ddd3c6" : "#6b4a2f",
  };
  const walk = (who, o = {}) => ({ kind: "walk", who, carry: null, stop: null, follower: null, act: null, dir: 1, ...o });
  if (part === "lead" && i === 0) {
    // Friday: the first furrow
    P.furrow = { frame: fam === "snow" ? FUR.snow : FUR.fresh, n: phone ? 1 : r3 < 1 / 3 ? 1 : r3 < 2 / 3 ? 2 : 3 };
    const stop = { frame: fam === "cloudy" ? FR.palm : FR.brow, ms: 1200, twice: band === "hot", leg: 1 };
    const plough = walk("plugar", { stop, follower: r < 1 / 3 ? "fata" : null });
    if (night || rough) P.steps = [plough];
    else if (ph === "dawn") P.steps = [{ kind: "team", dir: 1, ms: 7000 }, { kind: "team", dir: -1, ms: 9500 }];
    else if (ph === "dusk") P.steps = [{ ...plough, dir: -1 }, { kind: "team", dir: 1, ms: 7000 }];
    else P.steps = [{ kind: "team", dir: 1, ms: 7000 }, { ...plough, dir: -1 }];
  } else if (part === "lead") {
    // Saturday: dressing the poles by the gate
    P.furrow = { frame: fam === "snow" ? FUR.snow : FUR.fresh, n: phone ? 1 : 2 };
    P.gate = { lit, fiddler: ph === "dusk" || night ? "tune" : null, table: false, poles: false, cart: false, glow: false };
    P.poles = { n: phone ? 3 : 4, frame: null };
    const lad = walk("fecior", { carry: "birch", act: "dress" }), girl = walk("fata", { act: "finish" });
    P.steps = r < 0.5 ? [lad, { ...girl, dir: -1 }] : [girl, { ...lad, dir: -1 }];
    P.peek = r2 < 1 / 3;
  } else if (part === "day") {
    P.quiet = fam === "exceptional";
    P.gate = { lit, fiddler: "play", table: !P.quiet, poles: P.quiet, cart: false, glow: ph === "dusk" };
    P.axe = fam === "storm" || P.quiet || r3 < 1 / 3;
    P.stream = { iced: streamIced(ctx) };
    P.furrow = { frame: fam === "snow" ? FUR.snow : FUR.fresh, n: 1 };
    P.sparks = SUNNY.includes(fam) && !night;
    const kind = waterOf(ctx), splashy = kind === "splash" || kind === "line";
    if (!P.quiet) {
      P.procession = {
        pairs: fam === "storm" ? 2 : pairsFor(vw), legs: fam === "storm" || night || ph === "dusk" ? 2 : 3,
        escape: !rough && r < (ph === "morning" ? 2 / 3 : 1 / 3), gather: ph === "dawn" && !rough,
      };
    }
    P.water = {
      kind, girl: splashy && ["mild", "warm", "hot"].includes(band) && !P.quiet && (ph === "afternoon" || r2 < 0.6),
      second: kind === "splash" && band === "warm", pogonici: kind === "splash" && !P.quiet && r3 >= 0.75,
      shiver: fam === "snow" || band === "freezing", rub: band === "cold" ? 2 : 1,
    };
    if (fam === "storm") P.dance = { huddle: true, ms: 3200 };
    else if (P.quiet) P.dance = { tune: true, ms: 3200 };
    else P.dance = { pairs: phone ? 1 : 2, ms: ph === "dusk" ? 6500 : ph === "dawn" || band === "hot" ? 3000 : night ? 6000 : 4500, fan: band === "warm", sitter: band === "hot" };
  } else {
    // Monday: the poles taken home, shoots in the furrow
    P.furrow = { frame: fam === "rain" ? FUR.tall : fam === "snow" ? FUR.snowShoots : FUR.shoots, n: phone ? 1 : 2 };
    P.gate = { lit, fiddler: null, table: false, poles: false, cart: true, glow: false };
    P.poles = { n: phone ? 1 : 2, frame: POLE_AFTER };
    const plough = walk("plugar", { stop: { frame: FR.stand, ms: 1200, bend: true, at: "furrow" } });
    const carrier = walk("fecior", { carry: "poleCarry", act: "take" });
    if (s.polesLeft === 0) P.steps = r2 < 1 / 3 ? [plough, walk("fata", { dir: -1 })] : [plough];
    else P.steps = r < 0.5 ? [carrier, { ...plough, dir: -1 }] : [plough, { ...carrier, dir: -1 }];
  }
  return P;
}

// ---- decorations (made once a window; st keeps them)
// The ids of the strips along card tops (data-sf-decor; the self-test looks for the stream).
const STRIP = { stream: { id: "stream" }, furrow: { id: "furrow" } };
// The cards the gate and the stream hold (the others keep off them).
const heldBy = (st, own) => new Set([st.gate, st.stream].filter((d) => d && d !== own && !d.dead).flatMap((d) => [...d.data.cards]));
const platform = (c) => !(c.room < 64);
// The gate's card: the widest platform with room, kept for the window.
function gateDecor(run, st, S, P) {
  return run.decorate({
    id: "gate", zone: "top", h: S.gate.h, inset: 6, sink: 2,
    data: { cards: new Set(), ...P.gate },
    pick: (cards, d) => {
      const kept = cards.filter((c) => d.data.cards.has(c.el));
      if (kept.length) return kept.slice(0, 1);
      const best = cards.filter((c) => platform(c) && c.width >= 150 && !heldBy(st, d).has(c.el)).sort((a, b) => b.width - a.width || a.top - b.top)[0];
      if (best) d.data.cards.add(best.el);
      return best ? [best] : [];
    },
    draw: (box) => {
      const t = box.data, h = box.h, gx = box.w - S.gate.w;
      let html = "";
      if (t.lit) html += glowHtml(46, gx + S.gate.w / 2, h - S.gate.h + 24);
      if (t.glow && t.table) html += glowHtml(60, S.masa.w / 2, h - S.masa.h / 2);
      if (t.table) html += imgHtml(S.masa, 0, h - S.masa.h);
      if (t.poles) html += [0, 1].map((k) => frameHtml(S.pole, 3, 2 + k * (S.pole.w + 2), h - S.pole.h, { foot: true, cls: "pl" })).join("");
      if (t.cart) html += frameHtml(S.cartEmpty, 0, Math.max(0, gx - S.cartEmpty.w - 40), h - S.cartEmpty.h);
      if (t.fiddler) html += frameHtml(S.ceteras, 0, Math.max(0, gx - S.ceteras.w + 2), h - S.ceteras.h, { cls: "ct" });
      html += frameHtml(S.gate, t.lit ? 1 : 0, gx, 0, { cls: "gt" });
      box.el.innerHTML = html;
      const ct = box.el.querySelector(".ct");
      if (ct) cycleTiles(ct, S.ceteras, 0, 4, t.fiddler === "tune" ? 1800 : 900);
      if (t.poles) box.el.querySelectorAll(".pl").forEach((el) => sway(el, windOf(box.ctx), { k: 0.4, origin: "50% 100%" }));
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" }),
  });
}
// The gate's card and where things stand on it (viewport px), or null.
function yard(st, S) {
  const b = firstBox(st.gate);
  if (!b) return null;
  const gx = b.x + b.w - S.gate.w;
  return { b, card: b.card, gx, fiddle: { x: gx - S.ceteras.w / 2 + 2, y: b.y + b.h - S.ceteras.h + 16 }, table: b.x + S.masa.w / 2 };
}
// The axe stuck in the ground against the gate's right post (the fiddler
// and the table are on its left, the dance between them).
function axeDecor(run, st, S) {
  return run.decorate({
    id: "axe", zone: "top-right", w: S.axe.w, h: S.axe.h, inset: 8, sink: 6,
    pick: (cards) => cards.filter((c) => st.gate && st.gate.data.cards.has(c.el)),
    draw: (box) => { box.el.innerHTML = imgHtml(S.axe, 0, 0); },
    grow: (box) => box.el.animate([{ transform: "translateY(-10px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 300, easing: "ease-in" }),
  });
}
// The stream along one card (not the top-most one, where processions start,
// but near enough for a route to reach it; never the gate's), stones at both
// ends; iced in a frost.
function streamDecor(run, st, S, ctx) {
  const chosen = new Set();
  return edgeStrip(run, STRIP.stream.id, {
    h: S.stream.h + 2, inset: 10, sink: 4, data: { cards: chosen },
    pick: (cards, d) => {
      const kept = cards.filter((c) => chosen.has(c.el));
      if (kept.length) return kept.slice(0, 1);
      const ok = byTop(cards, (c) => platform(c) && c.width >= 120 && !heldBy(st, d).has(c.el) && c.top < innerHeight * 0.75);
      const near = ok.length > 1 ? ok.slice(1, 4) : ok, best = near[Math.floor(Math.random() * near.length)];
      if (best) chosen.add(best.el);
      return best ? [best] : [];
    },
    sprite: () => S.stream,
    frames: (box) => (streamIced(box.ctx || ctx) ? ICE : [0, 3]),
    ms: 1500,
    drawn: (box) => box.el.insertAdjacentHTML("beforeend", imgHtml(S.stone, -4, box.h - S.stone.h + 2) + imgHtml(S.stone, box.w - S.stone.w + 4, box.h - S.stone.h + 2)),
  });
}
// The furrow along card tops (the frame tells the day: fresh earth, shoots,
// snow); on the Friday it grows from the side the plough team came from.
function furrowDecor(run, st, S, P, from) {
  const chosen = new Set();
  return edgeStrip(run, STRIP.furrow.id, {
    h: S.furrow.h, inset: 14, sink: 3, data: { cards: chosen, frame: P.furrow.frame },
    pick: (cards, d) => keepChoice(cards, chosen, P.furrow.n, (c) => c.width >= 100 && !heldBy(st, d).has(c.el)),
    sprite: () => S.furrow,
    frames: (box) => box.data.frame,
    grow: from ? (box) => { box.el.style.transformOrigin = from > 0 ? "0 50%" : "100% 50%"; return box.el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 2400, delay: box.i * 500, easing: "ease-out", fill: "backwards" }); } : undefined,
  });
}
// Yoke poles stood on end in the middle of a few cards (where a pass crosses): data.stage (card el →
// frame) and data.gone (taken home).
function polesDecor(run, st, S, P) {
  const chosen = new Set();
  return run.decorate({
    id: "pole", zone: "centre-top", at: 0.5, w: S.pole.w, h: S.pole.h, inset: 16, sink: 3,
    data: { cards: chosen, stage: new Map(), gone: new Set(), base: Math.floor(Math.random() * 3) },
    pick: (cards, d) => keepChoice(cards, chosen, P.poles.n, (c) => c.width >= 90 && !heldBy(st, d).has(c.el)).filter((c) => !d.data.gone.has(c.el)),
    draw: (box) => {
      const t = box.data;
      if (!t.stage.has(box.card.el)) t.stage.set(box.card.el, P.poles.frame != null ? P.poles.frame : (t.base + [...chosen].indexOf(box.card.el)) % 3);
      box.el.innerHTML = frameHtml(S.pole, t.stage.get(box.card.el), 0, 0, { foot: true });
      sway(box.el.firstChild, windOf(box.ctx), { k: 0.4 });
    },
    grow: (box) => box.el.animate([{ transform: "translateY(-12px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, delay: box.i * 200, easing: "ease-out", fill: "backwards" }),
  });
}
// A glint (a bell) or a note at viewport px, on the show's overlay.
function glint(run, S, x, y) {
  const el = frameEl(S.spark, 0, 0, 0);
  run.stage.appendChild(el);
  const at = `translate(${Math.round(x - S.spark.w / 2)}px,${Math.round(y - S.spark.h / 2)}px)`;
  run.fx(el, [{ transform: at, opacity: 0 }, { transform: at, opacity: 1, offset: 0.5 }, { transform: at, opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}
// The fiddler's notes rising from the gate's box, for ms.
function tune(run, st, S, ms, every = 700) {
  const end = performance.now() + ms;
  const tick = () => {
    if (run.dead || performance.now() > end) return;
    const y = yard(st, S);
    if (y && st.gate.data.fiddler && DECOR.state === "shown") rise(run, y.b.el, S.note, y.fiddle.x - y.b.x + 10, y.fiddle.y - y.b.y - 6, { up: 10, ms: 1500 });
    run.later(every + Math.random() * 300, tick);
  };
  tick();
}

// ---- the people
// data-sf-actor of the procession's members (the self-test looks for the pairs).
const LINE = { yoke: { name: "yoke" }, cart: { name: "cart" } };
// Dress one of them: what they carry, the shared looks (no umbrella on the
// ploughman, or on hands that are full), breath in the cold.
function dressOf(run, S, ctx, P, who, o = {}) {
  return (el, a) => {
    if (o.carry === "birch") run.wear(el, S.birch, 0, -10, "birch");
    else if (o.carry === "poleCarry") run.wear(el, S.poleCarry, -6, 12, "pole");
    else if (o.carry === "switch") run.wear(el, S.switch, 14, 2, "switch");
    if (o.pail && a) a.pail = wearFrame(el, S.pail, 18, 22, "pail", 0);
    if (o.lantern) { run.wear(el, S.lantern, 22, 18, "lantern"); run.glow(el.fl, 56, 28, 26); }
    const strips = { snow: S[`${who}Snow`], shades: S[`${who}Shades`] };
    LOOKS.dress(run, el, P.look, { umbrella: who === "plugar" || o.busy ? null : [6, -14], strips, glow: 70, mouth: [7, 12], sweat: who !== "yoke" && who !== "cart" });
    if (ctx.band === "cold" && who !== "cart") follow(run, el, breather(run, [7, 12], { every: 1500 }), 150);
  };
}
const hop = (C, a) => (a.el.isConnected ? C.move(a.el, hopOut(a.el), 350, "ease-out") : Promise.resolve(true));
// A stop in the middle of a leg (groupPass walks there): hold a frame (bend:
// a look down at the shoots; twice: the brow wiped again).
async function pause(run, C, a, d, s) {
  C.pose(a, s.frame, d);
  if (s.bend) run.fx(a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(2px) rotate(4deg)", offset: 0.2 }, { transform: "translateY(2px) rotate(4deg)", offset: 0.8 }, { transform: "translateY(0)" }].map((k) => (d < 0 ? { transform: k.transform.replace("4deg", "-4deg"), offset: k.offset } : k)), { duration: s.ms });
  if (!(await C.wait(s.ms))) return false;
  if (!s.twice) return true;
  C.pose(a, 0, d);
  if (!(await C.wait(400))) return false;
  C.pose(a, s.frame, d);
  return C.wait(s.ms);
}
// What a passer does to the poles under its feet (once per pole a pass):
// dress (one more stage, a puff of leaves), finish (the towel and bell, a
// glint), take (carried home: the pole fades for the window).
function toucher(run, st, S, act) {
  const seen = new Set();
  return (pos) => {
    const d = st.poles;
    for (const b of boxesOf(d)) {
      const el = b.card.el, stage = d.data.stage.get(el);
      if (seen.has(el) || Math.abs(pos.x - (b.x + b.w / 2)) > 16 || Math.abs(pos.y - b.card.top) > 12) continue;
      seen.add(el);
      if (act === "dress" && stage < 2) { d.data.stage.set(el, stage + 1); DECOR.redraw(d); puff(run, b.x + b.w / 2, b.y + 10, { n: 3, spread: 14, colour: "#7ccc52", parent: d.g }); }
      else if (act === "finish" && stage < 3) { d.data.stage.set(el, 3); DECOR.redraw(d); glint(run, S, b.x + b.w - 4, b.y + 30); }
      else if (act === "take" && !d.data.gone.has(el)) {
        d.data.gone.add(el);
        run.fx(b.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => DECOR.redraw(d), () => {});
      }
    }
  };
}
// A passer reaches a pole REACH px either side of it; the slip wants a leg of SLIP_MIN px.
const REACH = 24, SLIP_MIN = 50;
// One or two walkers on the card tops (the second a little behind), with a
// stop on one leg and what the leader does to the poles it passes. Without
// cards: along the bottom edge.
function walkPass(run, S, ctx, P, st, w, side) {
  const look = P.look, k = look.hurry ? LOOKS.HURRY : 1, speed = 66 * k, cycle = 480 / k, dir = side * (w.dir || 1);
  const names = [w.who, ...(w.follower ? [w.follower] : [])];
  const need = S.plugar.h + (look.acc === "umbrella" ? 16 : 0) + (w.carry === "birch" ? 20 : 0);
  const want = w.stop && w.stop.at === "furrow" ? (st.furrow && st.furrow.data.cards) : w.act ? (st.poles && st.poles.data.cards) : null;
  // over the most of the cards wanted (two are enough)
  const legs = routeVia(run, { side: dir, room: need, want, tries: 8, enough: want ? Math.min(2, want.size) : 0 });
  // a leg on a pole's card reaches past the pole (a leg is at most 110–160 px
  // from where it starts, and a pole stands in the middle of a wide card)
  if (legs && w.act && st.poles) for (const g of legs) {
    const b = boxesOf(st.poles).find((q) => q.card.el === g.c.el);
    if (b) { const x = b.x + b.w / 2, d = legDir(g); stretchLeg(g, x - d * REACH, x + d * REACH); }
  }
  return castPass(run, { side: dir, legs, speed, cycle, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C, lg) => {
    const A = names.map((name, i) => C.actor(S[name], name, { dress: dressOf(run, S, ctx, P, name, i ? {} : { carry: w.carry }) }));
    const held = w.stop ? w.stop.ms * (w.stop.twice ? 2 : 1) + 400 : 0, lag = (i) => i * (2600 + held);
    if (!lg) {
      await Promise.all(A.map((a, i) => C.wait(lag(i)).then((ok) => ok && C.stroll(a, dir, Math.min(16000, ((C.vw + 80) / speed) * 1000)))));
      return;
    }
    const legs4 = lg.slice(0, 4);
    const stopLeg = !w.stop ? -1 : w.stop.at === "furrow" ? legs4.findIndex((g) => want && want.has(g.c.el)) : Math.min(w.stop.leg || 0, legs4.length - 1);
    const longs = legs4.map((g, j) => (Math.abs(g.x1 - g.x0) >= SLIP_MIN && j !== stopLeg ? j : -1)).filter((j) => j >= 0);
    const slipLeg = look.slip && longs.length ? longs[Math.floor(Math.random() * longs.length)] : -1;
    if (w.act) follow(run, A[0].el, toucher(run, st, S, w.act), 100);
    // the leader alone stops and slips (on a long leg of its own)
    const lead = (m, i) => i === 0, g = legs4[stopLeg];
    const stops = g ? [{ leg: stopLeg, x: (g.x0 + g.x1) / 2, who: lead, action: (m) => pause(run, C, m.a, legDir(g), w.stop) }] : [];
    await groupPass(C, legs4, A.map((a) => ({ a })), { lag, stops, slip: slipLeg >= 0 && { leg: slipLeg, who: (m) => m.a === A[0], min: SLIP_MIN, by: 30, frame: FR.slip } });
  });
}
// The plough team along the bottom of the screen, crumbs of earth behind.
const teamPass = (run, S, P, dir, ms) => flyby(run, { sprite: S.team, name: "team", dir, ms, frames: 2, frameMs: 420, path: (t) => ({ u: dir > 0 ? t : 1 - t, yv: 91 }), trail: { colour: P.trail, rear: 20 } });

// ---- the day: the procession to the stream, the water, the dance
const JUMP_S = 14; // a jump between two legs counts as this many px of the way
const GAPS = { lead: 36, pair: 40 }; // px between the centres of the procession's members
const WET = "#5aa9e6";
const offOf = (i) => (i ? GAPS.lead + (i - 1) * GAPS.pair : 0);
// The point s px along a route's legs: { j (the leg), x }.
function along(legs, s) {
  for (let j = 0; j < legs.length; j++) {
    const g = legs[j], len = Math.abs(g.x1 - g.x0), d = legDir(g);
    if (s <= len || j === legs.length - 1) return { j, x: g.x0 + d * Math.max(0, Math.min(len, s)) };
    s -= len + JUMP_S;
  }
  return { j: 0, x: legs[0].x0 };
}
const wayTo = (legs, j, x) => legs.slice(0, j).reduce((t, g) => t + Math.abs(g.x1 - g.x0) + JUMP_S, 0) + Math.abs(x - legs[j].x0);
// Where each member of the line stops (leader first, the cart last), so that
// the cart stands on the stream's leg (ks; -1: none on the route, then the
// line walks the whole route): the leader's spot that far ahead of the cart's,
// each other one behind it on the route (trailSpot) → [{ j, x }].
function stops(legs, ks, n) {
  const span = offOf(n - 1), total = wayTo(legs, legs.length - 1, legs[legs.length - 1].x1);
  let lead = total;
  if (ks >= 0) {
    const g = legs[ks], len = Math.abs(g.x1 - g.x0), d = legDir(g);
    lead = Math.min(total, wayTo(legs, ks, g.x0 + d * Math.max(Math.min(70, len), len * 0.65)) + span);
  }
  const L = along(legs, lead);
  return Array.from({ length: n }, (_, i) => { const q = trailSpot(legs, L.j, L.x, offOf(i)); return { j: q.leg, x: q.x }; });
}
// The procession's route: through the stream's card, not as its first card
// when it can be, with room ahead of the cart for the line.
function processionRoute(run, cards, side, streamEl, max) {
  const score = (legs) => { const ks = legOnCard(legs, streamEl); return ks < 0 ? 0 : 10 + (ks >= 1 ? 5 : 0) + (ks < legs.length - 1 ? 3 : 0); };
  const legs = routeVia(run, { cards, side, max, start: (c) => c.el !== streamEl, tries: 10, startTries: 6, score, enough: 18 });
  return legs && { legs, ks: legOnCard(legs, streamEl) };
}
// One sequence of the day, on castPass: a scroll, resize or dialog hops
// everyone out.
async function dayScene(run, S, ctx, P, st, side) {
  const look = P.look, k = look.hurry ? LOOKS.HURRY : 1, speed = 62 * k, cycle = 520 / k, Q = P.procession;
  const streamEl = (firstBox(st.stream) || { card: {} }).card.el;
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= S.cart.h + 12);
  const way = Q && cards.length >= 2 ? processionRoute(run, cards, side, streamEl, Q.legs) : null;
  const legsOrNull = Q ? (way ? way.legs : null) : cards.length >= 2 ? [] : null;
  let sparking = false;
  const ok = await castPass(run, { side, legs: legsOrNull, speed, cycle, halt: (C) => C.actors.forEach((a) => { if (a.sp !== S.cart && a.sp !== S.cartEmpty) C.pose(a, FR.jump); }) }, async (C, lg) => {
    const person = (who, o = {}) => C.actor(S[who], who, { dress: dressOf(run, S, ctx, P, who, o) });
    const pairOf = (i, full) => C.actor(S.yoke, LINE.yoke.name, { dress: (el) => { run.wear(el, S[`tanja_${P.tanja}_${i % 3}`], null, null, "tanja"); if (full) LOOKS.dress(run, el, look, { strips: { snow: S.yokeSnow, shades: S.yokeShades }, glow: 70, sweat: false }); } });
    const splash = (a, n, o = {}) => puff(run, a.x, a.y - a.h + 16, { n, spread: 18, colour: WET, dy: 4, ...o });
    let line = [], cart = null;
    if (Q) {
      line = [person("fecior", { carry: "switch", lantern: look.glow })];
      for (let i = 0; i < Q.pairs; i++) line.push(pairOf(i, true));
      cart = C.actor(S.cart, LINE.cart.name, { dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.cartSnow }, glow: 70, sweat: false }) });
      line.push(cart);
    }
    if (!lg) {
      // no cards: the line (or the ploughman and a lad) along the bottom edge
      const list = Q ? line : [person("plugar"), person("fecior")];
      const ms = Math.min(16000, ((C.vw + 120) / speed) * 1000);
      await Promise.all(list.map((a, i) => C.wait((offOf(i) / speed) * 1000).then((go) => go && C.stroll(a, side, ms))));
      return;
    }
    const Y = yard(st, S), gc = Y && DECOR.forPass(run.owner).find((c) => c.el === Y.card.el);
    const yardLeg = gc ? { c: gc, x0: gc.l + 20, x1: gc.r - 20, y: gc.top - (gc.cap ? 2 : 0) } : null;
    const left = Y ? Y.b.x + (P.gate.table || P.gate.poles ? S.masa.w + 18 : 20) : 0, right = Y ? Y.gx - S.ceteras.w - 8 : 0;
    // the dawn gathering: the pairs drop in by the gate one at a time
    if (Q && Q.gather && yardLeg && right - left > 40) {
      const early = Array.from({ length: Q.pairs }, (_, i) => pairOf(i, false));
      for (let i = 0; i < early.length; i++) {
        if (!(await C.drop(early[i], yardLeg, Math.max(left, right - 20 - i * 34), 1))) return;
        if (!(await C.wait(500))) return;
      }
      if (!(await C.wait(900))) return;
      await Promise.all(early.map((a) => hop(C, a)));
    }
    let wet = null;
    if (Q && lg.length) {
      // the procession: each walks the route a little behind the one before, and they stop in line
      const legs = lg, at = stops(legs, way.ks, line.length);
      sparking = P.sparks;
      const spark = () => {
        if (!sparking || run.dead) return;
        const vis = line.slice(1, -1).filter((a) => shown(a.el));
        const a = vis[Math.floor(Math.random() * vis.length)], q = a && actorAt(a.el);
        if (q) glint(run, S, q.d > 0 ? q.left + 18 : q.left + q.w - 18, q.top + 36);
        run.later(1500, spark);
      };
      run.later(1500, spark);
      // each walks to its own spot (at, placed by the way counting each jump), lower jumps than groupPass's
      // on ice the first pair slips (and the cart after it), once each, on the first leg long enough
      const slipLeg = look.slip ? legs.findIndex((g) => Math.abs(g.x1 - g.x0) >= SLIP_MIN) : -1;
      const arrived = await groupPass(C, legs, line.map((a, i) => ({ a, i })), {
        lift: 26, lag: (i) => (offOf(i) / speed) * 1000, wait: Infinity, stand: (m) => (m.i > 0 ? 0 : FR.stand),
        slip: slipLeg >= 0 && { leg: slipLeg, who: (m) => m.i === 1 || m.a === cart, min: 40, by: 24, frame: FR.slip },
        stops: [{ leg: at[0].j, x: at[0].x, spots: at.map((p) => ({ leg: p.j, x: p.x })), end: true, action: () => true }],
      });
      sparking = false;
      if (!arrived) return;
      C.pose(line[0], FR.up);
      if (ctx.band === "cold") line.slice(1, -1).forEach((a) => C.cycle(a, 0, 2, 500));
      if (!(await C.wait(600))) return;
      const cg = legs[at[at.length - 1].j], d = legDir(cg), c = cg.c;
      const clampX = (x) => Math.max(c.l + 16, Math.min(c.r - 16, x));
      const xp = clampX(cart.x - d * 34), xf = clampX(xp - d * 32), xg = clampX(xf - d * 28);
      // he steps down from the cart
      const man = person("plugar");
      C.place(man, cart.x, cg.y, -d);
      C.swap(cart, S.cartEmpty);
      cart.el.querySelectorAll('[data-look="snow"]').forEach((e) => e.remove());
      if (!(await C.jump(man, xp, cg.y, 14))) return;
      C.land(man, cg);
      if (Q.escape) {
        // the escape: he runs off, the last pair runs after him and catches him; he shrugs; back.
        // A pair standing on another card than the cart's jumps across to his and back (never a walk over the gap).
        // He runs (up to 90 px) the way the card has more room, back past the cart or on ahead.
        const e = Math.abs(clampX(xp - d * 90) - xp) >= Math.abs(clampX(xp + d * 90) - xp) ? -d : d;
        const tail = line[line.length - 2], tl = legs[at[at.length - 2].j], home = tail.x, xr = clampX(xp + e * 90), xc = clampX(xr - e * 26);
        const go = (x, L) => (L === tl && tl === cg ? C.walk(tail, cg, x, speed * 1.5) : C.jump(tail, x, L.y, 28).then((ok) => { if (ok) C.land(tail, L); return ok; }));
        await Promise.all([C.walk(man, cg, xr, speed * 1.5), C.wait(300).then((ok) => ok && go(xc, cg))]);
        if (C.halted || run.dead) return;
        C.pose(man, FR.spread, -e);
        C.pose(tail, 0, e);
        if (!(await C.wait(800))) return;
        await Promise.all([C.walk(man, cg, xp), go(home, tl)]);
        if (C.halted || run.dead) return;
        C.pose(tail, 0, d);
      }
      wet = { man, leg: cg, d, xf, xg, pairs: line.slice(1, -1), lead: line[0] };
    } else if (!Q && yardLeg) {
      // the quiet version (exceptional weather): the splash at the gate, a tune
      const man = person("plugar"), xm = Math.max(left + 40, (left + right) / 2);
      if (!(await C.drop(man, yardLeg, xm, -1))) return;
      wet = { man, leg: yardLeg, d: 1, xf: xm - 32, xg: xm - 60, pairs: [], lead: null };
      tune(run, st, S, 9000);
    }
    if (wet) {
      const { man, leg, d } = wet, W = P.water;
      const lad = person("fecior", { pail: true, busy: true });
      if (!(await C.drop(lad, leg, wet.xf, d))) return;
      const girl = W.girl ? person("fata") : null;
      if (girl && !(await C.drop(girl, leg, wet.xg, d))) return;
      C.pose(man, FR.stand, -d);
      const pail = (f, top) => { if (lad.pail) { setFrame(lad.pail, S.pail, f); lad.pail.style.top = `${top}px`; } };
      if (W.kind === "ice") {
        // the stream is iced: two taps of the heel, the pail dipped in the hole
        for (let t = 0; t < 2; t++) {
          if (!(await C.jump(lad, lad.x, lad.y, 6, FR.jump, 260))) return;
          puff(run, lad.x + d * 10, lad.y - 2, { n: 4, spread: 10, colour: "#ffffff" });
        }
        if (lad.pail) run.fx(lad.pail, [{ transform: "translateY(0)" }, { transform: "translateY(4px)" }, { transform: "translateY(0)" }], { duration: 500 });
        if (!(await C.wait(600))) return;
      }
      pail(W.kind === "rain" ? 0 : 1, 4);
      C.pose(lad, FR.up, d);
      if (!(await C.wait(W.kind === "rain" ? 900 : 450))) return;
      pail(2, 4);
      if (W.kind === "rain") {
        // it is raining: the pail is turned over empty; he spreads his arms and takes the rain
        C.pose(lad, 0, d);
        C.pose(man, FR.spread, -d);
        if (!(await C.wait(1600))) return;
      } else {
        splash(man, W.kind === "ice" ? 3 : W.kind === "quick" ? 5 : 8, W.kind === "ice" ? { spread: 8 } : {});
        C.pose(man, FR.spread, -d);
        if (!(await C.wait(W.kind === "quick" || W.kind === "ice" ? 400 : 900))) return;
        if (W.second) {
          // warm: he points at himself; a second pail
          C.pose(man, FR.palm, -d);
          pail(1, 4);
          if (!(await C.wait(700))) return;
          splash(man, 8);
          pail(2, 4);
          C.pose(man, FR.spread, -d);
          if (!(await C.wait(700))) return;
        }
        if (girl) {
          splash(girl, 4, { spread: 10 });
          if (!(await C.jump(girl, girl.x, girl.y, 10, 6, 360))) return;
        }
        if (W.kind === "line") for (const a of wet.pairs) {
          // the heat: every pair down the line gets one too
          splash(a, 6);
          C.pose(a, FR.jump);
          if (!(await C.wait(500))) return;
          C.pose(a, 0);
        }
        if (W.pogonici && wet.lead) { splash(wet.lead, 6); C.pose(wet.lead, FR.jump); }
      }
      if (W.shiver) run.fx(man.el.sq, [0, 1, -1, 1, -1, 1, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 600 });
      C.pose(man, FR.towel, -d);
      if (W.rub > 1) run.fx(man.el.sq, [0, 1, 0, -1, 0, 1, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 1400 });
      if (!(await C.wait(W.kind === "quick" ? 500 : 900 * W.rub + (W.shiver ? 600 : 0)))) return;
      C.pose(man, FR.stand, -d);
      if (!(await C.wait(400))) return;
    }
    // the line dissolves
    await Promise.all(C.actors.filter((a) => a.el.isConnected && a.el.style.opacity !== "0").map((a) => hop(C, a)));
    if (!yardLeg || !Q) return;
    // the dance by the gate (in a storm: everyone close by the gate while the fiddler plays on)
    const D = P.dance, cast2 = [];
    if (st.gate && st.gate.data.fiddler) tune(run, st, S, D.ms + 1000);
    const place = async (who, x, f, dir) => {
      const a = person(who);
      cast2.push(a);
      if (!(await C.drop(a, yardLeg, Math.max(yardLeg.c.l + 16, Math.min(yardLeg.c.r - 16, x)), dir))) return null;
      C.pose(a, f, dir);
      return a;
    };
    if (D.huddle) {
      for (const [who, dx] of [["plugar", 0], ["fecior", -26], ["fata", -50]]) if (!(await place(who, right - 4 + dx, FR.stand, 1))) return;
      if (!(await C.wait(D.ms))) return;
    } else {
      if (!(await place("plugar", left - 8, FR.up, -1))) return;
      if (D.sitter && !(await place("fecior", left - 30, FR.up, 1))) return;
      const n = Math.max(1, Math.min(D.pairs, Math.floor((right - left) / 72))), pairs = [];
      for (let p = 0; p < n; p++) {
        const xm = left + ((p + 0.5) * (right - left)) / n;
        const b = await place("fecior", xm - 15, FR.danceA, 1), g = b && (await place("fata", xm + 15, FR.danceA, -1));
        if (!g) return;
        pairs.push([b, g]);
      }
      const t0 = performance.now();
      for (let beat = 0; performance.now() - t0 < D.ms; beat++) {
        const flip = Math.floor(beat / 2) % 2 ? -1 : 1, fan = D.fan && beat === 6, f = fan ? FR.up : beat % 2 ? FR.danceB : FR.danceA;
        for (const [b, g] of pairs) { C.pose(b, f, flip); C.pose(g, f, -flip); }
        if (!(await C.wait(fan ? 900 : 450))) return;
      }
    }
    await Promise.all(cast2.map((a) => hop(C, a)));
  });
  sparking = false;
  return ok;
}

// ---- one sequence
// A test switch: r, r2, r3 force the sequence's chances (plan's s.r…), so a
// test does not wait on them (r < 2/3 on a morning: the escape).
const FORCE = { r: null, r2: null, r3: null };
const chance = (k, v) => (FORCE[k] != null ? FORCE[k] : v);
async function play(run, ctx) {
  const S = sprites();
  const st = run.tj || (run.tj = { step: 0 });
  const step = st.step++, side = step % 2 ? -1 : 1, vw = innerWidth;
  const polesLeft = st.poles && !st.poles.dead ? boxesOf(st.poles).filter((b) => !st.poles.data.gone.has(b.card.el)).length : null;
  const P = plan(ctx, { r: chance("r", Math.random()), r2: chance("r2", Math.random()), r3: chance("r3", st.r3 != null ? st.r3 : (st.r3 = Math.random())), vw, polesLeft });
  // the window's decorations, made once (the gate and the stream first: the others keep off them)
  if (P.gate && !st.gate) st.gate = gateDecor(run, st, S, P);
  if (P.stream && !st.stream) st.stream = streamDecor(run, st, S, ctx);
  if (P.axe && !st.axe) st.axe = axeDecor(run, st, S);
  if (P.poles && !st.poles) st.poles = polesDecor(run, st, S, P); // never all bare or all dressed at the start
  const team = P.steps.some((w) => w.kind === "team");
  if (P.furrow && !st.furrow && !team) st.furrow = furrowDecor(run, st, S, P, 0);
  if (!(await run.settle(1500))) return;
  if (ctx.part === "day") {
    await dayScene(run, S, ctx, P, st, side);
    await run.sleep(1200 + Math.random() * 600);
    return;
  }
  if (P.peek) run.later(5000, () => peek(run, st, S));
  if (P.gate && P.gate.fiddler === "tune") tune(run, st, S, 16000, 1600);
  for (const w of P.steps) {
    if (run.dead) return;
    if (w.kind === "team") {
      const dir = side * w.dir;
      const flying = teamPass(run, S, P, dir, w.ms);
      if (!st.furrow) run.later(w.ms * 0.45, () => { if (!st.furrow && !run.dead) st.furrow = furrowDecor(run, st, S, P, dir); });
      if (!(await flying)) return;
    } else {
      await walkPass(run, S, ctx, P, st, w, side);
      if (!(await run.settle(1500))) return;
    }
  }
  await run.sleep(1200 + Math.random() * 600);
}
// The ploughman looks out of the gate for a moment (Saturday).
function peek(run, st, S) {
  const b = firstBox(st.gate), gt = b && b.el.querySelector(".gt");
  if (!gt || DECOR.state !== "shown") return;
  const el = frameEl(S.plugar, FR.brow, parseFloat(gt.style.left) + (S.gate.w - S.plugar.w) / 2, b.h - S.plugar.h + 2);
  b.el.insertBefore(el, gt);
  run.fx(el, [{ transform: "translateY(6px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1, offset: 0.25 }, { transform: "translateY(0)", opacity: 1, offset: 0.75 }, { transform: "translateY(6px)", opacity: 0 }], { duration: 2400, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}

defineSeason({
  id: "tanjaua",
  name: "Tânjaua de pe Mara",
  since: "0.2.2",
  about: "Tânjaua de pe Mara, in Maramureș, honours the first farmer to go out ploughing in spring. The village pulls him to the stream on a decorated cart and splashes him for a rich year.",
  cultures: ["romania"],
  // The second Sunday of May, as the organisers at Hoteni state it (the older
  // rules, Easter Monday and Sânjorz, would sit on Paște and on a saint's day).
  date: DATE.nthWeekday(5, 0, 2),
  region: "Maramureș",
  // Two days before: the first furrow, then the poles dressed by the gate (the
  // honour is earned by the first ploughing, and the poles must be dressed).
  // Nothing is recorded after the evening's feast: one quiet day of shoots.
  parts: { lead: { days: 2 }, after: { days: 1 } },
  snowCaps: true, // a furrow under a snow cap, shoots through it, is a look of its own
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the yoke pairs", select: '[data-sf-actor="yoke"]' },
    decor: { name: "the stream", id: "stream", min: 1 },
  },
  internals: {
    TJ_PAL, PLO_PAL, RIBBONS, PLUGAR, FECIOR, FATA, YOKE, TANJA, TANJA_LOOKS, CART, CART_EMPTY, TEAM, GATE, POLE, POLE_AFTER, FURROW, FUR, STREAM, ICE,
    AXE, MASA, CETERAS, PAIL, FR, ART, sprites,
    tanjaLook, waterOf, streamIced, pairsFor, plan, along, stops, FORCE, REACH, SLIP_MIN,
  },
});
} // end of the show's own code
}
