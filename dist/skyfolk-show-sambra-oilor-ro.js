// Skyfolk 0.3.4, show file "sambra-oilor-ro": built from src/seasons/sambra-oilor-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "sambra-oilor-ro";
export const helpers = ["tiles","trail"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorNamed, blank, blankFirst, boxesOf, breath, breather, cardPass, cycleTiles, defineSeason, dots, fadeIn, fadeOut, firstBox, follow, followTrail, fr, frameEl, frameHtml, glowHtml, grid, imgHtml, keepChoice, lazyArt, mirror, out, paint, pen, puff, px, rise, setFrame, shadesOn, sharedArt, shown, snowTop, stamp, sweat, wearFrame, wetOf } = K;
{ // the show's own code
// sambra-oilor-ro: Sâmbra oilor, the measuring of the milk (Maramureș and Țara Oașului; the first Sunday of May; lead-up two days: the fold goes up and the ewes come in, then on the eve the measuring stick is notched, the dog makes its round and a fire is lit at dusk; the day: the shepherd brings the flock, milks the ewes at the gate into a wooden pail, reads the stick and cuts a notch in the tally, or the meal on a towel with a fiddler and a dance; afterglow: the shepherd, the ram with its bell, the ewes, the lamb and the dog climb away over the cards, then graze on the high pasture; in rain the shepherd pulls his cloak over his hat and never takes an umbrella, while the woman (at the meal, or waving them off) holds the shared blue one)
//
// A small story over five days around the first Sunday of May, the family
// sâmbră at a fold, not the stage festival. No blessing of the flock or the
// milk is shown, and so no priest: the rite is not acted out. The fold's
// milking gate is a plain herders' strungă of posts and rails with a shingle
// lean-to; it is not a carved house gate, so it carries no carving (the
// carved sun and rope are on Tânjaua's gate):
//   lead 0  (Fri)  the fold goes up: the shepherd (baci) brings a rail on his
//                  shoulder, two to four animals behind him and the dog last;
//                  at the fold he sets the rail (the fence fills in) and turns
//                  a washed pail over to dry; two ewes graze.
//   lead 1  (Sat)  the eve: the fence with its milking gap and lean-to, the
//                  fire laid. He notches the measuring stick and checks it
//                  against the light; the dog makes a round of the cards. At
//                  dusk he lights the fire and the sheep lie down; at night it
//                  already burns and he feeds it, then dozes; by day he tries
//                  the gate with one ewe and pets her.
//   day     (Sun)  MEASURE: at dawn he blows the long horn first; he brings
//                  the flock (ram, ewes with one black one, the lamb, the dog)
//                  with a pail; at the fold the ewes come through the gap one
//                  at a time, the pail fills, he dips the stick, reads it and
//                  cuts a notch in the tally. MEAL: a woman lays the towel with
//                  cheese, bread and onions, a fiddler plays on a neighbouring
//                  card, she and the shepherd dance; the dog eyes the cheese
//                  and is told to sit, or the lamb hops to the fiddle. At night
//                  the meal is quiet. The two take turns, the measuring first
//                  at night and in the morning, the meal in the afternoon and
//                  at dusk; dawn is always the measuring.
//   after 0 (Mon)  the climb: the gate open, embers, a full tally; the
//                  biggest flock follows him over the cards and away (the lamb
//                  lags one time in three, the dog behind it); in daylight the
//                  woman waves after them.
//   after 1 (Tue)  on the mountain: grass tufts, grazing ewes and the ram on
//                  the highest cards; the shepherd leans on his staff with the
//                  dog at his feet and a cheese draining beside him: the horn
//                  at dawn and dusk, the cheese dripping by day, a small fire
//                  at night; the dog makes its round.
// Weather: rain is the small pay-off (the cloak pulled up over the hat as a
// hood, never an umbrella for him, while the woman holds the shared blue
// umbrella at the meal and when she waves; wet fleeces, the sheep shake, he
// holds his hat over the pail while he reads the stick, the meal moves under
// the lean-to, the fire under a rail);
// a storm hurries the flock, closes it up and the dog barks; snow on hats and
// backs, the sheep paw before they graze; fog: lantern and glow by day, the
// ram's bell, one ewe trails late; exceptional weather keeps the flock in
// (nobody crosses the cards). Cold: the grey cloak; a frost: breath and the
// shared slip; warm: the dog pants; hot: dark glasses, and in the afternoon
// the flock rests and he dozes, a leafy branch shades the cheese.

// ---- art
const SO_PAL = {
  ...PAL,
  c: "#ead9a6", // straw (the hat)
  f: "#f4efe2", // cream fleece
  i: "#cdc4b3", // fleece in shade
  q: "#3a332f", // dark face and legs
  j: "#4f4640", // black fleece
  t: "#b9ae9c", // grey wool cloak, the dog's patches
  m: "#c9502e", // ember
  x: "#f6b04a", // flame
  p: "#8fc46a", // fresh grass
};
// The black ewe: the same drawing, the fleece swapped to dark.
const DARK_PAL = { ...SO_PAL, f: SO_PAL.j, i: SO_PAL.q };
const CALL_DARK = { ...SO_PAL, k: "#3a332f" }, CALL_PALE = { ...SO_PAL, k: "#f4efe2" };
const B16 = ".".repeat(16);

// The baci (16 × 22), facing right: the small straw hat with a dark band and
// a red and a blue bead, a dark moustache, the white shirt and wide trousers,
// a broad belt, a short sheepskin vest, a checked bag on the hip, a straight
// staff (column 14) taller than he is.
const HEAD = [".....ccc........", "....kkrku.......", "...ccccccc......", "....sssss.......", "....sssks.......", "....sskkk.......", ".....sss........"];
const TORSO = ["...lnnnnnl..ns..", "..llnnnrnlnnn...", "..lfnnrnnfl.....", "..lfnrnnnfl.....", "..aaaaaaaa......", ".rkr.nnnnn......", ".krk.nnnnn......", ".rkr.nnnnnn....."];
const LEGS = {
  pass: ["....nnnnnnn.....", ".....nnnnn......", ".....nnnnn......", ".....ngnng......", ".....nnnnn......", ".....kkkkk......", "....kkkkkkk....."],
  stride: ["....nnnnnnn.....", "...nnn...nnn....", "...nn.....nn....", "..ngn.....ngn...", "..nng.....nng...", "..kkk.....kkk...", ".kkk.......kkkk."],
  stride2: ["....nnnnnnn.....", "...nnn...nnn....", "..nnn.....nn....", "..ngn......ngn..", "..nng......nng..", ".kkk.......kkk..", "kkk.........kkk."],
  stand: ["....nnnnnnn.....", "....nnn.nnn.....", "....nnn.nnn.....", "....ngn.ngn.....", "....nng.nng.....", "....kkk.kkk.....", "...kkkk.kkkk...."],
  jump: ["....nnnnnnn.....", "...nnnnnnnnn....", "...nnn...nnn....", "..kkkk..kkkk....", B16, B16, B16],
  slip: ["...nnnnnnnn.....", "..nnn....nnn....", ".nnn......nnn...", ".ngn.......ngn..", "kkk.........kkk.", B16, B16],
};
const ARM_OUT = fr(TORSO, { 1: "snllnnnrnlnnn..." });
// The head turned back over the free arm: the same head, mirrored in place.
const HEAD_BACK = HEAD.map((r) => [...r.slice(0, 13)].reverse().join("") + r.slice(13));
const ARM_UP = fr(TORSO, { 0: "snnlnnnnnl..ns.." });
const staff = (rows, y0 = 2, y1 = 21) => dots(rows, Array.from({ length: y1 - y0 + 1 }, (_, k) => [14, y0 + k, "b"]));
const man = (legs, torso = TORSO, head = HEAD) => [...head, ...torso, ...legs];
const BACI = [
  staff(man(LEGS.pass)),
  staff(man(LEGS.stride)),
  staff(man(fr(LEGS.pass, { 6: "...kkkkkkk......" }))),
  staff(man(LEGS.stride2)),
  staff(man(LEGS.jump), 2, 18),
  staff(man(LEGS.slip, ARM_OUT)),
  staff(man(LEGS.stand)), // 6 stand, leaning on the staff
  staff([...blank(16, 6), ...HEAD, ...TORSO.slice(0, 5), "..nnnnnnnnn.....", "..nnnnnnnnnnn...", "..nnn.....nngk..", ".kkk.......kkk.."], 8, 21), // 7 kneel
  staff(man(LEGS.stand, fr(TORSO, { 0: "...lnnnnnlsnns.." }), dots(HEAD, [[10, 1, "l"], [10, 2, "a"], [10, 3, "l"], [10, 4, "l"], [10, 5, "a"], [10, 6, "l"]]))), // 8 read the stick
  staff(man(LEGS.stand, TORSO, fr(HEAD, { 5: "....sskkks......", 6: ".....sssn......." }))), // 9 the horn (free hand at the mouth)
  staff(man(LEGS.stride, ARM_OUT)), // 10 dance A
  staff(man(fr(LEGS.stand, { 5: "....kkk.........", 6: "...kkkk..kkk...." }), dots(TORSO, [[2, 0, "n"]]), dots(HEAD, [[2, 3, "s"], [2, 4, "n"], [2, 5, "n"], [2, 6, "n"]]))), // 11 dance B
  staff([...blank(16, 5), ...dots(HEAD, [[7, 4, "s"]]), ...TORSO, "....nnnnnnnnkk..", "...nnnnnnnnnkk.."], 7, 21), // 12 sit and doze
  staff(man(LEGS.stand, ARM_OUT, HEAD_BACK)), // 13 the stick down into the pail
  staff(man(LEGS.stand, ARM_UP, HEAD_BACK)), // 14 the stick held up to read
];
const BF = { stand: 6, kneel: 7, read: 8, horn: 9, danceA: 10, danceB: 11, doze: 12, reach: 13, hold: 14 };
const HEAD_Y = [0, 0, 0, 0, 0, 0, 0, 6, 0, 0, 0, 0, 5, 0, 0];
// Overlays on the outlined grid (ring: false): the grey cloak (the gubă) from
// the shoulders to the knee with a ragged hem; pulled up over the hat as a
// hood with a peak; dark glasses under the brim.
function cloakOf(frames, hood) {
  return frames.map((f, k) => {
    const y0 = HEAD_Y[k], bot = Math.min(f.length - 1, y0 + 15), pts = [];
    for (let y = hood ? y0 : y0 + 7; y <= bot; y++) {
      if (hood && y > y0 + 2 && y < y0 + 7) { pts.push([k === BF.reach || k === BF.hold ? 9 : 3, y, "t"]); continue; }
      for (let x = 0; x < 13; x++) {
        const ch = f[y][x];
        if (ch === "." || ch === "s" || ch === "b") continue;
        pts.push([x, y, y === bot ? (x % 2 ? "i" : ".") : "t"]);
      }
    }
    if (hood) pts.push([6, y0 - 1, "t"], [5, y0 - 1, "t"]);
    return dots(grid(f[0].length + 2, f.length + 2), pts, 1, 1);
  });
}
const shadesOf = (frames) => shadesOn(frames, (f, k) => [HEAD_Y[k] + 4, ...(k === BF.reach || k === BF.hold ? [4, 7] : [5, 8])]);

// The sheep, facing right. The ewe (13 × 10): long fleece in ragged points
// almost to the feet, a dark face with a cream forelock. Frames: 0 stand,
// 1–2 graze (head down, a green bite), 3–6 walk, 7 jump, 8 lie, 9 shake.
const EWE_TOP = ["..........ff.", "...fffff.fqqq", ".fffffffffqqq", "ffffffffffqqq", "fffffffffffq.", ".fffffffffi..", ".iffffffffi..", ".i.i.ii.i.i.."];
const EWE_LEGS = [["..q.q..q.q...", "..q.q..q.q..."], ["..q..q.q..q..", ".q...q..q..q."], ["...qq...qq...", "...qq...qq..."], [".q..q..q..q..", "q...q..q...q."]];
const B13 = ".".repeat(13);
const EWE_GRAZE = [B13, "...fffff.....", ".ffffffffff..", "ffffffffffff."];
const EWE = [
  [...EWE_TOP, ...EWE_LEGS[0]],
  [...EWE_GRAZE, "fffffffffffqq", ".fffffffffqqq", ".iffffffffiqq", ".i.i.ii.i.i..", ...EWE_LEGS[0]],
  [...EWE_GRAZE, "fffffffffffff", ".ffffffffffqq", ".iffffffffiqq", ".i.i.ii.i.iqe", ...EWE_LEGS[0]],
  ...EWE_LEGS.map((l) => [...EWE_TOP, ...l]),
  [...EWE_TOP, "..qq...qq....", B13],
  [B13, B13, B13, ...EWE_TOP.slice(0, 5), "iffffffffffi.", ".iiiiiiiiii.."],
  [...fr(EWE_TOP, { 5: "ffffffffffi..", 6: "iififififiif.", 7: "i.i.i.ii.i.i." }), ...EWE_LEGS[0]],
];
const EF = { stand: 0, graze: 1, walk: 3, jump: 7, lie: 8, shake: 9 };
// The ram (15 × 11): the bellwether, a curled horn by the face and a brass
// bell under the chin. Frames: 0 stand, 1–4 walk, 5 jump, 6 lie.
const RAM_TOP = ["...........ff..", "....fffff.llqqq", "..fffffffflaqqq", ".fffffffffflqqq", "ffffffffffffqq.", "fffffffffffyy..", ".ffffffffffay..", ".iffffffffii...", ".i.i.ii.i.i...."];
const B15 = ".".repeat(15);
const RAM = [
  [...RAM_TOP, ...EWE_LEGS[0].map((r) => `${r}..`)],
  ...EWE_LEGS.map((l) => [...RAM_TOP, ...l.map((r) => `${r}..`)]),
  [...RAM_TOP, "..qq....qq.....", B15],
  [B15, B15, B15, ...RAM_TOP.slice(0, 6), "iffffffffffiyy.", ".iiiiiiiiii...."],
];
// The lamb (8 × 7): short clean fleece, a dark face, long legs. Frames:
// 0 stand, 1–4 walk, 5 jump (legs tucked), 6 lie.
const LAMB_TOP = ["......q.", "..nnn.qq", ".nnnnnqq", "nnnnnnq.", ".nnnnn.."];
const LAMB = [
  [...LAMB_TOP, ".q.q..q.", ".q.q..q."],
  [...LAMB_TOP, ".q.q.q..", "q..q..q."], [...LAMB_TOP, "..qq..q.", "..qq..q."], [...LAMB_TOP, ".q...qq.", ".q..q..q"], [...LAMB_TOP, "..qq..q.", "..qq..q."],
  [...LAMB_TOP, ".qq..qq.", "........"],
  ["........", "........", ...LAMB_TOP],
];
// The dog (14 × 10): a big shaggy white shepherd dog, a grey-brown patch over
// the eye and one on the flank, a plumed tail. Frames: 0–3 walk, 4 jump,
// 5 slip, 6 sit, 7 lie, 8 bark, 9 pant.
const DOG_TOP = ["..........tn..", "..........ntnn", "n.........nnnk", "nn.nnnnnnnnnn.", ".nnnnttnnnnn..", "..nnnttnnnnn..", "..iinnnnnnii.."];
const DOG_SIT = ["..........tn..", "..........ntnn", ".........nnnnk", "........nnnnn.", ".......nnnnn..", "......nnttnn..", "n....nnnttnn..", "nn..nnnnnnnn..", ".nnnnnnnnnnn..", "..iiiiii.ii.i."];
const B14 = ".".repeat(14);
const DOG = [
  [...DOG_TOP, "..nn.....nn...", "..nn.....nn...", "..ii.....ii..."],
  [...DOG_TOP, "..nn......nn..", ".nn.......nn..", ".ii.........ii"],
  [...DOG_TOP, "...nn....nn...", "...nn....nn...", "...ii....ii..."],
  [...DOG_TOP, "..nn.....nn...", "...nn.....nn..", "...ii......ii."],
  [...DOG_TOP, "..nnn...nnn...", "..ii....ii....", B14],
  [...DOG_TOP, ".nn........nn.", "nn..........nn", "i............i"],
  DOG_SIT,
  [B14, B14, B14, ...DOG_TOP],
  [...fr(DOG_TOP, { 0: "...........tn.", 1: "..........ntnk", 2: "n.........nn.k" }), "..nn.....nn...", "..nn.....nn...", "..ii.....ii..."],
  fr(DOG_SIT, { 3: "........nnnnr." }),
];
const DF = { sit: 6, lie: 7, bark: 8, pant: 9 };
// The woman (13 × 21): a white headscarf with red flowers, red and blue
// beads, a white blouse, a wide dark skirt with a flowered apron. Frames:
// 0 stand, 1 bend (laying the towel), 2 dance A, 3 dance B (an arm up: also
// the wave).
const W_HEAD = ["....nnnn.....", "...nrnnrn....", "...nnsssn....", "...nsssks....", "...nnssss....", "....rurur...."];
const W_BODY = ["...nnnnnnn...", "..nnnnnnnnn..", "..s.nnnnn.s..", "....kkkkk....", "....kryek....", "...kkerykk...", "...kkyrekk...", "..kkkreykkk..", "..kkkeyrkkk..", "..kkkkkkkkk..", ".kkkkkkkkkkk.", ".rrrrrrrrrrr.", "....ss.ss....", "....ss.ss....", "...kkk.kkk..."];
const WOMAN0 = [...W_HEAD, ...W_BODY];
const WOMAN = [
  WOMAN0,
  stamp(stamp(blank(13, 21), W_BODY.slice(3), 0, 9), [...W_HEAD, ...W_BODY.slice(0, 3)], 2, 4),
  fr(WOMAN0, { 7: ".nnnnnnnnnnn.", 8: "s...nnnnn...s", 16: "kkkkkkkkkkkk.", 17: "rrrrrrrrrrrr.", 18: "...ss...ss...", 19: "...ss...ss...", 20: "..kkk...kkk.." }),
  fr(WOMAN0, { 2: "...nnsssn..s.", 3: "...nsssks..n.", 4: "...nnssss.n..", 5: "....rururn...", 8: "..s.nnnnn....", 16: ".kkkkkkkkkkkk", 17: ".rrrrrrrrrrrr" }),
];
// The fiddler (13 × 21): the same hat and whites, the fiddle on the shoulder.
// Frames: 0 rest, 1 bow down, 2 bow up.
const C_HEAD = [".....ccc.....", "....kkrku....", "...ccccccc...", "....sssss....", "....sssks....", "....sskkkbb..", ".....sssbbbb."];
const C_LEG = "...nnn.nnn...";
const C_BODY = ["...nnnnnnbb..", "..nnnnnnn....", "..nnnnnnn....", "..aaaaaaa....", "...nnnnnn....", "...nnnnnn....", C_LEG, C_LEG, C_LEG, C_LEG, "...ngn.ngn...", "...nng.nng...", "...kkk.kkk...", "..kkkk.kkkk.."];
const FIDDLER0 = [...C_HEAD, ...C_BODY];
const bow = (x0, y) => Array.from({ length: 8 }, (_, k) => [x0 + k, y, "a"]);
const CETERAS = [
  dots(FIDDLER0, [[1, 9, "s"], [1, 10, "a"], [1, 11, "a"], [1, 12, "a"], [1, 13, "a"]]),
  dots(FIDDLER0, [...bow(2, 7), [2, 8, "s"]]),
  dots(FIDDLER0, [...bow(5, 7), [5, 8, "s"]]),
];

// The fold's milking gate (34 × 12): 0 two posts and one rail, 1 the fence
// (posts and two rails, sky between), 2 the fence with a wide gap and an
// open shingle lean-to over a stool, 3 the same with the gate hurdle open.
function strungaFrame(k) {
  const pts = [], post = (x, y0) => { for (let y = y0; y < 12; y++) pts.push([x, y, "a"], [x + 1, y, "l"]); };
  const rails = (x0, x1, ys = [4, 8]) => { for (const y of ys) for (let x = x0; x <= x1; x++) pts.push([x, y, "b"], [x, y + 1, "a"]); };
  if (k === 0) { rails(1, 32, [6]); post(0, 3); post(31, 3); }
  else if (k === 1) { rails(1, 32); [0, 10, 21, 31].forEach((x) => post(x, 3)); }
  else {
    rails(1, 11); rails(21, 32, [8]);
    [0, 10, 31].forEach((x) => post(x, 3));
    post(20, 1);
    for (let x = 19; x <= 33; x++) pts.push([x, x < 26 ? 0 : 1, x % 2 ? "a" : "l"]);
    for (let x = 23; x <= 26; x++) pts.push([x, 9, "l"]);
    pts.push([23, 10, "a"], [26, 10, "a"], [23, 11, "a"], [26, 11, "a"]);
    if (k === 3) for (let y = 3; y < 12; y++) pts.push([12, y, "b"], [13, y, y % 2 ? "a" : "b"]);
  }
  return dots(blank(34, 12), pts);
}
const STRUNGA = [0, 1, 2, 3].map(strungaFrame);
// A wooden stave pail (7 × 8): 0 empty, 1–3 the milk rising inside the rim,
// 3 brimming, 4 upturned to dry.
const PAIL_UP = ["...l...", ".lllll.", ".laaal.", ".laaal.", ".lllll.", "kbblbbk", "bblblbb", "kkkkkkk"];
const PAIL = [
  PAIL_UP,
  fr(PAIL_UP, { 3: ".lnnnl." }),
  fr(PAIL_UP, { 2: ".lnnnl.", 3: ".lnnnl." }),
  fr(PAIL_UP, { 1: ".lnnnl.", 2: ".lnnnl.", 3: ".lnnnl." }),
  [".......", ".......", "..kkk..", ".bblbb.", "kbblbbk", "bblblbb", "kbbbbbk", ".lllll."],
];
// The measuring stick (3 × 13): notches every 3 px; 1–3 wet (white) from the
// bottom to the first, second and third notch.
const caramb = (wet) => Array.from({ length: 13 }, (_, y) => `${y % 3 === 0 && y > 0 ? "a" : "."}${y >= 13 - wet ? "n" : "l"}.`);
const CARAMB = [0, 4, 7, 10].map(caramb);
// The tally stick (4 × 12) on its loop of string: 0–5 notches.
const raboj = (n) => [".kk.", "k..k", ...Array.from({ length: 10 }, (_, y) => `.l${y % 2 === 1 && (y - 1) / 2 < n ? "k" : "l"}.`)];
const RABOJ = [0, 1, 2, 3, 4, 5].map(raboj);
// The fire (11 × 10): 0 laid logs, 1 embers, 2 a low flame, 3–4 the flame.
const FIRE0 = [...blank(11, 7), "..ab...ba..", ".abbaaabba.", "aab.....baa"];
const FIRE1 = fr(FIRE0, { 6: "....m.m....", 7: "..am...ma..", 8: ".abmmmmmba." });
const FIRE3 = fr(FIRE1, { 0: ".....n.....", 1: "....yx.....", 2: "....xyx.n..", 3: "...xyyx.x..", 4: "...xyyyxx..", 5: "..xxyyyxx..", 6: "..mxyyyxm.." });
const FIRE = [FIRE0, FIRE1, fr(FIRE1, { 4: ".....n.....", 5: "....xyx....", 6: "...xyyyx..." }), FIRE3, mirror(FIRE3)];
// The cauldron on its stand (9 × 9), the steam to the left, to the right.
const POT = ["kkkkkkkkk", ".kkkkkkk.", ".kkkkkkk.", "..kkkkk..", "..a.a.a..", ".a..a..a."];
const CEAUN = [["..n......", "...n.....", "..n......", ...POT], ["......n..", ".....n...", "......n..", ...POT]];
// The towel on the grass (16 × 6): 0 empty, 1 laid (a cheese wheel, a loaf,
// green onions), 2 half eaten.
const TOWEL = ["rnrnnnnnnnnnnrnr", "rnrnnnnnnnnnnrnr"];
const SPREAD = [
  [...blank(16, 4), ...TOWEL],
  ["..............e.", "..www....lll.ee.", ".wwwww..lllll.e.", ".wcccw..bbbbb.n.", ...TOWEL],
  ["................", "..ww.....ll.....", ".www....lll...e.", ".wcc....bbb...n.", ...TOWEL],
];
// Fresh cheese in a knotted cloth (6 × 9), hung to drain: 1 a drop below.
const CAS0 = ["..kk..", "..nn..", ".nnnn.", "nnnnnn", "nnnnnn", ".nnnn.", "..nn..", "......", "......"];
const CAS = [CAS0, fr(CAS0, { 7: "...g.." })];
// Small things: the long horn (trambiță, 22 × 3), a call (5 × 5, "))"), a
// lantern, a grass tuft (whole, nibbled, under snow), a rail, firewood.
const TRAMBITA = [".....................l", "llalllalllalllalllalll", ".....................l"];
const CALL = ["k..k.", ".k..k", ".k..k", ".k..k", "k..k."];
const LANTERN = ["..k..", ".kkk.", "kyxyk", "kxyxk", "kyxyk", ".kkk."];
const TUFT = [["..p.p..", ".pe.ep.", "epepepe", "eeeeeee"], [".......", "..e.p..", "epepepe", "eeeeeee"], [".......", ".p.n.p.", "nnnnnnn", "eneneen"]];
const RAIL = ["bbbbbbbbbbbb", "aaaaaaaaaaaa"];
const FAGGOT = ["a.b.l.", "blbaba", "abkbla", ".b.a.b"];

// Wet fleece: the lowest fleece row darkened into drip points, two drops.
function wetOf(frames) {
  return frames.map((f) => {
    let low = -1;
    f.forEach((r, y) => { if (/[fi]/.test(r)) low = y; });
    const pts = [];
    if (low >= 0) {
      const xs = [...f[low]].map((c, x) => (c === "f" || c === "i" ? x : -1)).filter((x) => x >= 0);
      xs.forEach((x) => pts.push([x, low, "t"]));
      if (xs.length) pts.push([xs[0] + 1, low + 2, "v"], [xs[xs.length - 1] - 1, low + 2, "v"]);
    }
    return dots(grid(f[0].length + 2, f.length + 2), pts, 1, 1);
  });
}
const over = (frames) => ({ frames, ring: false, pal: SO_PAL });
const ART = {
  baci: { frames: BACI, pal: SO_PAL },
  baciCloak: over(cloakOf(BACI, false)),
  baciHood: over(cloakOf(BACI, true)),
  baciSnow: over(snowTop(BACI, { rel: true, maxRow: 8, skip: "b" })),
  baciShades: over(shadesOf(BACI)),
  ewe: { frames: EWE, pal: SO_PAL },
  eweDark: { frames: EWE, pal: DARK_PAL },
  eweSnow: over(snowTop(EWE, { rel: true, maxRow: 2 })),
  eweWet: over(wetOf(EWE)),
  ram: { frames: RAM, pal: SO_PAL },
  ramSnow: over(snowTop(RAM, { rel: true, maxRow: 2 })),
  ramWet: over(wetOf(RAM)),
  lamb: { frames: LAMB, pal: SO_PAL },
  lambSnow: over(snowTop(LAMB, { rel: true, maxRow: 1 })),
  dog: { frames: DOG, pal: SO_PAL },
  dogSnow: over(snowTop(DOG, { rel: true, maxRow: 3 })),
  woman: { frames: WOMAN, pal: SO_PAL },
  womanSnow: over(snowTop(WOMAN, { rel: true, maxRow: 2 })),
  ceteras: { frames: CETERAS, pal: SO_PAL },
  strunga: { frames: STRUNGA, pal: SO_PAL },
  pail: { frames: PAIL, pal: SO_PAL },
  caramb: { frames: CARAMB, pal: SO_PAL },
  raboj: { frames: RABOJ, pal: SO_PAL },
  fire: { frames: FIRE, pal: SO_PAL },
  ceaun: { frames: CEAUN, pal: SO_PAL },
  spread: { frames: SPREAD, pal: SO_PAL },
  cas: { frames: CAS, pal: SO_PAL },
  trambita: { frames: [TRAMBITA], pal: SO_PAL },
  callDark: { frames: [CALL], ring: false, pal: CALL_DARK },
  callPale: { frames: [CALL], ring: false, pal: CALL_PALE },
  lantern: { frames: [LANTERN], pal: SO_PAL },
  tuft: { frames: TUFT, pal: SO_PAL },
  rail: { frames: [RAIL], pal: SO_PAL },
  faggot: { frames: [FAGGOT], pal: SO_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const WET = (ctx) => ctx.family === "rain" || ctx.family === "storm";
// What the baci wears: the cloak pulled up as a hood in rain and storms
// (never an umbrella), the cloak in the cold, in a frost and in snow, dark
// glasses in the heat.
function dressOf(ctx) {
  const wet = WET(ctx), snow = ctx.family === "snow";
  return { hood: wet, cloak: !wet && (snow || ctx.band === "freezing" || ctx.band === "cold"), snow, shades: !wet && !snow && ctx.band === "hot" };
}
// Px between the animals of the flock: closed up in a storm and in fog.
const gapOf = (ctx) => (ctx.family === "storm" || ctx.family === "fog" ? 18 : 26);
// The fire: laid on the eve by day, lit at dusk, burning at night; burning
// all the measuring day; embers when the flock has left; a small camp fire
// on the mountain at night.
function fireOf(ctx) {
  const i = ctx.dayIndex || 0, ph = ctx.phase;
  if (ctx.part === "lead") return i === 0 ? null : ph === "night" ? "burning" : ph === "dusk" ? "lighting" : "laid";
  if (ctx.part === "day") return "burning";
  return i === 0 ? "embers" : ph === "night" ? "burning" : null;
}
// The day's scene by phase: 2 always the measuring, 1 the measuring first
// then the meal, 0 the meal first; they take turns (step).
const MEASURE = { night: 1, dawn: 2, morning: 1, afternoon: 0, dusk: 0 };
// The fold needs a card this wide; without one everything is told by the walk.
const FOLD_W = 280;
const bareOf = (cards) => !cards.some((c) => c.width >= FOLD_W);
// The animals following the baci: ewes (one black one when there are three
// or more sheep), the lamb, the dog always last. ram: with the bellwether;
// late: [which, ms] one that lags.
function flockOf(n, ram, lamb, late) {
  const list = [];
  if (ram) list.push({ k: "ram" });
  const ewes = n - (ram ? 1 : 0) - (lamb ? 1 : 0);
  for (let e = 0; e < ewes; e++) list.push({ k: n >= 3 && e === Math.min(1, ewes - 1) ? "eweDark" : "ewe" });
  if (lamb) list.push({ k: "lamb" });
  list.push({ k: "dog" });
  if (late) { const m = late[0] === "lamb" ? list.find((x) => x.k === "lamb") : [...list].reverse().find((x) => x.k.startsWith("ewe")); if (m) m.late = late[1]; }
  return list;
}
// One sequence: what it shows. s: r, r2, r3 (chances), bare (no card to put
// the fold on: everything is told by the walk), step (the window's sequence) →
// { scene ("build" | "eve" | "measure" | "meal" | "climb" | "pasture"),
//   pass (null, or { who: "baci" | "dog", carry, flock }), flock (the
//   followers' kinds), carry, fence, fire, glow, dress, gap, and per scene:
//   eve ("light" | "feed" | "gate"), dogRound, horn, milk, tally, hat, quiet,
//   dance, fiddle (ms a bow stroke, 0 none), small ("dog" | "lamb"), shelter,
//   woman, branch, wave, beat ("horn" | "cheese" | "camp"), plus the weather's
//   touches: kept, lantern, bell, bark, shake, windy, paw, steam, breath,
//   pant, rest, hops }
function plan(ctx, s = {}) {
  if (!s || typeof s !== "object") s = {};
  const num = (v, d) => (typeof v === "number" && v >= 0 && v < 1 ? v : d);
  const r = num(s.r, 0.3), r2 = num(s.r2, 0.3), r3 = num(s.r3, 0.6), bare = !!s.bare;
  const fam = ctx.family, part = ctx.part, i = ctx.dayIndex || 0, ph = ctx.phase;
  const kept = fam === "exceptional", wet = WET(ctx), night = ph === "night";
  const rest = ctx.band === "hot" && ph === "afternoon" && !wet && fam !== "snow";
  const fire = fireOf(ctx);
  const p = {
    scene: null, pass: null, flock: [], carry: null, fence: null, fire,
    glow: !!fire && fire !== "laid" && (night || ph === "dusk" || fam === "fog"),
    dress: dressOf(ctx), gap: gapOf(ctx), kept, rest,
    lantern: night || fam === "fog", bell: fam === "fog", bark: fam === "storm", shake: fam === "rain",
    windy: ctx.condition === "windy" || ctx.condition === "windy-variant", paw: fam === "snow", steam: ctx.band === "freezing",
    breath: ctx.band === "freezing" ? "all" : ctx.band === "cold" ? "baci" : null, pant: ctx.band === "warm" || ctx.band === "hot",
    hops: fam === "clear" || ctx.band === "mild" ? 3 : 2,
    eve: null, dogRound: false, horn: false, milk: 0, tally: 0, hat: false, quiet: false, dance: false, fiddle: 0, small: null,
    shelter: false, woman: false, branch: false, wave: false, beat: null,
  };
  const late = fam === "fog" ? ["ewe", 1200] : null;
  const walk = (who, carry, flock) => (kept && !bare ? null : { who, carry, flock });
  if (part === "lead" && i === 0) {
    p.scene = "build"; p.carry = "rail"; p.fence = 0;
    p.pass = walk("baci", "rail", flockOf(2 + Math.floor(r2 * 3), false, r3 < 0.5, late));
  } else if (part === "lead") {
    p.scene = "eve"; p.carry = "faggot"; p.fence = 2;
    p.eve = ph === "dusk" ? "light" : night ? "feed" : "gate";
    if (bare || r3 < 1 / 3) p.pass = walk("baci", "faggot", flockOf(2 + Math.floor(r2 * 2), false, true, late));
    p.dogRound = !bare && !kept;
  } else if (part === "day") {
    const m = MEASURE[ph] != null ? MEASURE[ph] : 1, step = s.step | 0;
    const measure = kept || bare || fam === "storm" || m === 2 || (step % 2 === 0) === (m === 1);
    p.fence = 2; p.tally = Math.min(4, Math.floor(r * 5));
    if (measure) {
      p.scene = "measure"; p.carry = "pail";
      p.pass = walk("baci", "pail", flockOf(4 + (r2 < 0.5 ? 1 : 0), true, true, late));
      p.horn = ph === "dawn" && !kept;
      p.milk = kept || fam === "storm" || rest ? 1 : 2 + (r2 < 0.5 ? 1 : 0);
      p.hat = wet;
    } else {
      p.scene = "meal"; p.carry = "pail";
      p.quiet = night; p.woman = !night;
      p.dance = !night && !wet && !rest;
      p.fiddle = night ? (r3 < 0.5 ? 600 : 0) : 320;
      p.small = night ? null : r3 < 0.5 ? "dog" : "lamb";
      p.shelter = wet; p.branch = rest;
    }
  } else if (i === 0) {
    p.scene = "climb"; p.fence = 3; p.tally = 5;
    p.pass = walk("baci", null, flockOf(5 + (r2 < 0.5 ? 1 : 0), true, true, r3 < 1 / 3 ? ["lamb", 1500] : late));
    p.wave = !night && !kept;
  } else {
    p.scene = "pasture";
    p.beat = night ? "camp" : ph === "dawn" || ph === "dusk" ? "horn" : "cheese";
    p.pass = walk("dog", null, bare ? [{ k: "lamb" }] : []);
  }
  if (p.pass) p.flock = p.pass.flock.map((m) => m.k);
  return p;
}

// ---- drawing figures in a decoration box
const PIX = "position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated";
// A figure (body and its overlays on the same frame grid) at (x, y): one
// clipped window, so every picture steps frames together.
function figHtml(sp, f, x, y, cls, o = {}) {
  const imgs = [sp, ...(o.strips || [])].map((s) => `<img alt="" src="${s.url}" width="${s.w * s.n}" height="${s.h}" style="${PIX};transform:translateX(${-f * s.w}px)">`).join("");
  return `<div class="${cls}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%">`
    + `<div style="position:absolute;inset:0;overflow:hidden${o.flip ? ";transform:scaleX(-1)" : ""}">${imgs}</div></div>`;
}
const callOf = (S, ctx) => (ctx && ctx.dark ? S.callPale : S.callDark);
const baciStrips = (S, D) => [D.hood ? S.baciHood : D.cloak ? S.baciCloak : null, D.snow ? S.baciSnow : null, D.shades ? S.baciShades : null].filter(Boolean);
function sheepStrips(S, k, ctx) {
  const snow = ctx.family === "snow", wet = WET(ctx);
  if (k === "ram") return [snow ? S.ramSnow : wet ? S.ramWet : null].filter(Boolean);
  if (k === "lamb") return snow ? [S.lambSnow] : [];
  return [snow ? S.eweSnow : wet ? S.eweWet : null].filter(Boolean);
}
// Where things stand in the fold (px from the box's left). Outside the fence
// (left): the dog, the fire, then the queue of ewes up to the gate, or the
// meal (the towel, the woman, the shepherd by the fence's end); inside (right): the pen and the
// lamb; the pails under the lean-to. Nothing piles up from 268 px on.
function layout(W, S) {
  const fence = Math.max(150, Math.round(W / 2 - S.strunga.w / 2)), fenceR = fence + S.strunga.w, fireC = S.dog.w + 4 + S.fire.w / 2;
  const lamb = Math.min(fenceR + 100, W - S.lamb.w - 2);
  // the milked ewes' step: from the baci's right edge, ending before the lamb
  const step = Math.max(6, Math.min(24, Math.floor((lamb - S.ewe.w - (fence + 58 + S.baci.w)) / 2)));
  return { W, fence, fireC, fenceR, lamb, step, pen: Math.max(10, Math.min(30, Math.round((lamb - fenceR - 28) / 2))), spread: fireC + S.fire.w / 2 + 2 };
}
// A spot by name (a figure's left edge).
function spotX(L, S, at, k = 0) {
  switch (at) {
    case "wait": return Math.max(L.fireC + 15 + (2 - k) * 10, L.fence - 32 - 24 * k);
    case "gap": return L.fence + 12;
    case "pen": return L.fenceR - 4 + L.pen * k;
    case "graze": return Math.round(L.W * 0.26) + 30 * k;
    case "milk": return L.fence + 58;
    case "milked": return Math.min(L.fence + 58 + S.baci.w + L.step * k, L.W - S.ewe.w);
    case "milkPail": return L.fence + 46;
    case "byGate": return L.fence - 32;
    case "rail": return L.fence + 18;
    case "pails": return L.fence + 30 + 16 * k;
    case "fire": return L.fireC + 6;
    case "dog": return 2 + 30 * k;
    case "lamb": return L.lamb;
    case "spread": return L.spread;
    case "shelter": return L.fence + 38;
    case "woman": return L.spread + 36;
    case "dance": return L.spread + 66;
    case "pet": return spotX(L, S, "wait", k) + 24;
    case "gate": return L.fence + 6;
    case "guard": return L.fence + 40;
    default: return at;
  }
}

// ---- the fold (decoration "stana")
// One box along the top of the widest platform card, kept for the window.
// data: fence, tally, fire, glow, rail (over the fire in rain), pot, spread
// ({ f, at }), branch, pails [{ f, at }], sheep [{ k, f, at, i, flip }], baci,
// woman, dog ({ f, at, i, flip }), horn.
const STAGE_H = 56;
function stageDecor(run, st, S, ctx) {
  const paint = (box) => drawStage(box, S, box.ctx || ctx);
  return run.decorate({
    id: "stana", zone: "top", h: STAGE_H, inset: 6, sink: 2, data: { cards: new Set(), sheep: [], pails: [], paint },
    pick: (cards, d) => {
      const kept = cards.filter((c) => d.data.cards.has(c.el));
      if (kept.length) return kept.slice(0, 1);
      const fit = cards.filter((c) => c.width >= FOLD_W && c.top < innerHeight * 0.85);
      const best = blankFirst((fit.length ? fit : cards.filter((c) => c.width >= FOLD_W)).sort((a, b) => b.width - a.width || a.top - b.top), { w: FOLD_W - 12, up: STAGE_H - 2 })[0];
      if (best) d.data.cards.add(best.el);
      return best ? [best] : [];
    },
    draw: paint,
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
function drawStage(box, S, c) {
  const D = box.data, L = layout(box.w, S), H = box.h, x = (at, k) => spotX(L, S, at, k), dress = dressOf(c);
  const bottom = (sp) => H - sp.h;
  let h = "";
  if (D.fire != null) {
    const fy = H - 10;
    h += `<div class="gl" style="position:absolute;left:0;top:0;width:${box.w}px;height:${H}px;transform-origin:${L.fireC}px ${fy}px;opacity:${D.glow ? 1 : 0}">${glowHtml(90, L.fireC, fy)}</div>`;
  }
  if (D.fence != null) h += frameHtml(S.strunga, D.fence, L.fence, bottom(S.strunga), { cls: "fe" });
  if (D.tally != null && D.fence != null) h += frameHtml(S.raboj, D.tally, L.fence + 58, bottom(S.strunga) + 6, { cls: "rb" });
  D.pails.forEach((p, k) => { h += frameHtml(S.pail, p.f, x(p.at, p.i || 0), bottom(S.pail), { cls: `p${k}` }); });
  if (D.fire != null) {
    h += frameHtml(S.fire, D.fire, L.fireC - S.fire.w / 2, bottom(S.fire), { cls: "fi" });
    if (D.pot) h += frameHtml(S.ceaun, 0, L.fireC - S.ceaun.w / 2, bottom(S.fire) - S.ceaun.h + 14, { cls: "ce" });
    if (D.rail) h += imgHtml(S.rail, L.fireC - S.rail.w / 2, bottom(S.fire) - 2);
  }
  if (D.spread) {
    h += frameHtml(S.spread, D.spread.f, x(D.spread.at), bottom(S.spread), { cls: "sd" });
    if (D.branch) h += frameHtml(S.tuft, 0, x(D.spread.at) + S.spread.w - 10, bottom(S.tuft) - 8, { style: "transform:rotate(-90deg)" });
  }
  D.sheep.forEach((s, k) => { const sp = S[s.k]; h += figHtml(sp, s.f, x(s.at, s.i), bottom(sp), `s${k}`, { flip: s.flip, strips: sheepStrips(S, s.k, c) }); });
  if (D.dog) h += figHtml(S.dog, D.dog.f, x(D.dog.at, D.dog.i), bottom(S.dog), "dg", { flip: D.dog.flip, strips: c.family === "snow" ? [S.dogSnow] : [] });
  if (D.woman) {
    const wx = x(D.woman.at, D.woman.i);
    h += figHtml(S.woman, D.woman.f, wx, bottom(S.woman), "wo", { flip: D.woman.flip, strips: c.family === "snow" ? [S.womanSnow] : [] });
    if (WET(c)) h += imgHtml(sharedArt().umbrella, wx - 4, bottom(S.woman) - 10);
  }
  if (D.baci) {
    const bx = x(D.baci.at, D.baci.i);
    h += figHtml(S.baci, D.baci.f, bx, bottom(S.baci), "bc", { flip: D.baci.flip, strips: baciStrips(S, dress) });
    if (D.horn) h += imgHtml(S.trambita, bx + 20, bottom(S.baci) + 7, { cls: "hn" });
  }
  box.el.innerHTML = h;
  const el = (cls) => box.el.querySelector(`.${cls}`);
  if (D.fire >= 3) cycleTiles(el("fi"), S.fire, 3, 2, 1200);
  if (D.pot) cycleTiles(el("ce"), S.ceaun, 0, 2, 1600);
  D.sheep.forEach((s, k) => { if (s.f === EF.graze && s.k.startsWith("ewe")) cycleTiles(el(`s${k}`), S[s.k], EF.graze, 2, D.slow ? 1800 : 1100); });
}
// The element of a figure in the fold, or null (not drawn, or gone).
const partOf = (d, cls) => { const b = firstBox(d); return b ? b.el.querySelector(`.${cls}`) : null; };
// Frame f on every picture of an element (its loops stopped).
function showFrame(el, sp, f) {
  if (!el) return;
  for (const img of el.querySelectorAll("img")) { img.getAnimations().forEach((a) => a.cancel()); img.style.transform = `translateX(${-f * sp.w}px)`; }
}
// Set a part of the fold's data and show it at once where it is drawn.
function setSheep(d, k, f, S) { const s = d.data.sheep[k]; if (!s) return; s.f = f; showFrame(partOf(d, `s${k}`), S[s.k], f); if (f === EF.graze && s.k.startsWith("ewe")) cycleTiles(partOf(d, `s${k}`), S[s.k], EF.graze, 2, d.data.slow ? 1800 : 1100); }
function setBaci(d, S, f) { if (!d.data.baci) return; d.data.baci.f = f; showFrame(partOf(d, "bc"), S.baci, f); }
// A puff in the fold (box px), in the decoration's own group.
function puffIn(run, d, x, y, colour, n = 5, spread = 16) {
  const b = firstBox(d);
  if (b && !d.dead && DECOR.state === "shown") puff(run, b.x + x, b.y + y, { n, spread, colour, parent: d.g });
}
// A call ("))") drifting up from the fold (box px).
function callIn(run, d, S, ctx, x, y, dx = 10) {
  const b = firstBox(d);
  if (b && !d.dead && DECOR.state === "shown") rise(run, d.g, callOf(S, ctx), b.x + x, b.y + y, { dx, up: 22, ms: 1500 });
}
// Slide a figure of the fold by dx px over ms, stepping walk = [sprite,
// first frame, ms a round] (4 frames), then keep it there (in data: the new
// spot) → false once the window ended.
async function slide(run, d, cls, dx, ms, then, walk) {
  const el = partOf(d, cls);
  if (el) {
    const steps = walk ? cycleTiles(el, walk[0], walk[1], 4, walk[2]) : [];
    const a = run.fx(el, [{ transform: "translateX(0)" }, { transform: `translateX(${Math.round(dx)}px)` }], { duration: ms, easing: "ease-in-out", fill: "forwards" });
    await a.finished.catch(() => {});
    steps.forEach((x) => x.cancel());
    if (el.isConnected) { el.style.left = `${parseFloat(el.style.left) + Math.round(dx)}px`; a.cancel(); }
  } else if (!(await run.sleep(ms))) return false;
  if (then) then();
  if (el && !el.isConnected) DECOR.redraw(d); // redrawn meanwhile (a scroll): at the new spot
  return !run.dead;
}
const sheepWalk = (d, S, k) => [S[d.data.sheep[k].k], EF.walk, 520];
// A little hop of a figure (the lamb); a snow puff on landing in snow.
function hop(run, d, cls, ms = 360, lift = 8) {
  const el = partOf(d, cls);
  if (el) run.fx(el, [{ transform: "translateY(0)" }, { transform: `translateY(-${lift}px)`, offset: 0.45 }, { transform: "translateY(0)" }], { duration: ms, easing: "ease-in-out" });
}
// Fade a thing in (it just appeared at its spot), or out (and held there).
const fadeIn = (run, el) => run.fx(el, [{ opacity: 0, offset: 0 }], { duration: 500, easing: "ease-out" });
const fadeOut = (run, el) => run.fx(el, [{ opacity: 0, offset: 1 }], { duration: 500, fill: "forwards" });
// What a part of a drawing shows: its place, the way it faces, its pictures
// and, with frames, the frame they are on.
const looksOf = (el, frames) => [el, ...el.querySelectorAll("*")].map((x) => (frames ? x.style.cssText : x.style.cssText.replace(/transform: translateX\([^)]*\);/, "")) + (x.getAttribute("src") || "")).join("|");
// Show a decoration's changed data without a cut: what leaves or moves
// fades out, then it is redrawn and what is new fades in. A figure that only
// changes its pose where it is (a ewe lying down) is just redrawn so. The
// fence, the pails, the tally, the fire and the grass cross-fade a change.
// The first drawing is the decoration's own (it grows in). → false once the
// window ended.
async function turn(run, d) {
  if (!d.data.staged || DECOR.state !== "shown") { d.data.staged = true; DECOR.redraw(d); return !run.dead; }
  const soft = (el) => /^(fe|rb|fi|gl|[pt]\d)$/.test(el.getAttribute("class") || ""), key = (el) => looksOf(el, soft(el));
  const had = new Map(), under = new Map();
  let leaving = false;
  for (const b of boxesOf(d)) {
    const ghost = document.createElement("div");
    d.data.paint({ ...b, el: ghost });
    const next = new Set([...ghost.children].map(key)), old = [...b.el.children];
    had.set(b.card.el, new Set(old.map(key)));
    const gone = old.filter((el) => !next.has(key(el)));
    under.set(b.card.el, gone.filter(soft));
    for (const el of gone) if (!soft(el)) { fadeOut(run, el); leaving = true; }
  }
  if (leaving && !(await run.sleep(560))) return false;
  DECOR.redraw(d);
  for (const b of boxesOf(d)) {
    const was = had.get(b.card.el);
    if (!was) continue;
    for (const el of b.el.children) if (!was.has(key(el))) fadeIn(run, el);
    for (const el of under.get(b.card.el)) {
      const name = el.getAttribute("class"), now = b.el.querySelector(`.${name}`), ghost = el.cloneNode(true);
      ghost.removeAttribute("class");
      b.el.insertBefore(ghost, now);
      fadeOut(run, ghost).finished.then(() => ghost.remove(), () => ghost.remove());
    }
  }
  return !run.dead;
}
// The baci takes a new place, fading out of the old one first; at the same
// place only his pose changes.
function baciTo(run, d, S, next) {
  const o = d.data.baci;
  if (o && o.at === next.at && (o.i || 0) === (next.i || 0) && !!o.flip === !!next.flip && partOf(d, "bc")) { setBaci(d, S, next.f); return true; }
  d.data.baci = next;
  return turn(run, d);
}
// He turns in place (flip: facing left).
function faceBaci(d, flip) {
  if (!d.data.baci) return;
  d.data.baci.flip = flip;
  const el = partOf(d, "bc");
  if (el) el.firstChild.style.transform = flip ? "scaleX(-1)" : "";
}
const fold = (d) => !!(d && !d.dead && firstBox(d));
// The box position of a spot (its centre x).
function spotIn(d, S, at, k, sp) { const b = firstBox(d); return b ? spotX(layout(b.w, S), S, at, k) + (sp ? sp.w / 2 : 0) : 0; }

// The fold's opening picture for this sequence's scene (the data, then the
// change from the scene before).
function setStage(run, d, S, P, ctx) {
  const D = d.data, wait = (n, dark) => Array.from({ length: n }, (_, k) => ({ k: dark && k === 1 ? "eweDark" : "ewe", f: P.kept ? EF.lie : EF.stand, at: "wait", i: k }));
  Object.assign(D, { fence: P.fence, tally: null, fire: null, glow: false, rail: false, pot: false, spread: null, branch: false, pails: [], sheep: [], baci: null, woman: null, dog: null, horn: false, slow: P.pant });
  const fireF = { laid: 0, lighting: 0, embers: 1, burning: 3 };
  if (P.fire) { D.fire = fireF[P.fire]; D.glow = P.glow && P.fire !== "lighting"; D.rail = WET(ctx) && P.fire !== "laid"; }
  if (P.scene === "build") {
    D.pails = [{ f: 4, at: "pails" }, { f: 0, at: "pails", i: 1 }];
    D.sheep = P.kept ? wait(2, false).map((s) => ({ ...s, f: EF.lie })) : [{ k: "ewe", f: EF.graze, at: "graze" }, { k: "ewe", f: EF.graze, at: "graze", i: 1, flip: true }];
  } else if (P.scene === "eve") {
    D.pails = [{ f: 0, at: "pails" }, { f: 0, at: "pails", i: 1 }];
    const f = P.eve === "feed" || P.kept ? EF.lie : EF.graze;
    // the ram lies in the pen, clear of him at the fire
    D.sheep = [{ k: "ram", f: 6, at: "pen", i: 1 }, { k: "ewe", f, at: "wait", i: 0 }, { k: "eweDark", f, at: "wait", i: 1 }, { k: "ewe", f, at: "pen" }, { k: "lamb", f: f === EF.lie ? 6 : 0, at: "lamb" }];
    D.dog = P.dogRound ? null : { f: DF.sit, at: "dog" };
  } else if (P.scene === "measure") {
    D.tally = P.tally;
    D.pails = [{ f: 0, at: "milkPail" }];
    D.sheep = P.pass ? [] : [...wait(P.milk, P.milk >= 2), { k: "lamb", f: P.kept ? 6 : 0, at: "lamb" }];
    D.wait = [...wait(P.milk, P.milk >= 2), { k: "lamb", f: 0, at: "lamb" }];
    if (P.kept) { D.baci = { f: BF.stand, at: "guard" }; D.dog = { f: DF.sit, at: "dog" }; }
  } else if (P.scene === "meal") {
    D.tally = P.tally; D.pot = true;
    D.pails = [{ f: 3, at: "pails", i: 1 }];
    // (no woman to lay it: it is there laid)
    D.spread = { f: P.woman ? 0 : 1, at: P.shelter ? "shelter" : "spread" };
    D.branch = P.branch;
    const lie = P.quiet || P.rest;
    D.sheep = [{ k: "ewe", f: lie ? EF.lie : EF.graze, at: "pen" }, { k: "eweDark", f: lie ? EF.lie : EF.graze, at: "pen", i: 1 }, { k: "lamb", f: lie ? 6 : 0, at: "pen", i: 2 }];
    D.dog = { f: P.rest ? DF.pant : P.pant ? DF.pant : DF.sit, at: "dog" };
    // never on the towel: under the lean-to he keeps to its other side
    D.baci = P.quiet ? { f: BF.doze, at: P.shelter ? "byGate" : "woman", flip: !P.shelter } : { f: P.rest ? BF.doze : BF.stand, at: P.shelter ? "byGate" : "dance", i: 0 };
    if (P.woman) D.woman = { f: 0, at: P.shelter ? "gate" : "woman" };
  } else if (P.scene === "climb") {
    D.tally = 5;
    D.pails = [{ f: 4, at: "pails" }, { f: 4, at: "pails", i: 1 }];
    if (P.kept) {
      D.sheep = [{ k: "ram", f: 0, at: "gate" }, ...wait(3, true), { k: "lamb", f: 0, at: "lamb" }];
      D.baci = { f: BF.stand, at: "guard" }; D.dog = { f: DF.sit, at: "dog" };
    }
  }
  return turn(run, d);
}

// ---- the mountain pasture (decoration "pasune", the last afterglow day)
// On the two or three highest platform cards: tufts, grazing ewes and the
// ram; on the highest the baci by his staff, the dog at his feet, a cheese
// draining from the staff, and at night a small fire.
function pastureDecor(run, st, S, ctx) {
  const paint = (box) => drawPasture(box, S, box.ctx || ctx);
  return run.decorate({
    id: "pasune", zone: "top", h: STAGE_H, inset: 6, sink: 2,
    data: { paint, lambs: new Map(), cards: new Set(), first: null, tufts: new Map(), baci: BF.stand, dog: DF.sit, horn: false, fire: false, lie: false, cas: 0 },
    pick: (cards, d) => {
      const list = keepChoice(cards, d.data.cards, 3, (c) => c.width >= 140);
      if (!d.data.first || !list.some((c) => c.el === d.data.first)) d.data.first = list[0] ? list[0].el : null;
      return list;
    },
    draw: paint,
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: box.i * 160, easing: "ease-out", fill: "backwards" }),
  });
}
// The grass tufts' places (of the card's width), and the grown sheep and the
// lamb of a card.
const TUFT_AT = [0.3, 0.5, 0.7, 0.9];
const grazers = (i, top) => (top ? [["ewe", 0.62]] : i % 2 ? [["eweDark", 0.2], ["ewe", 0.55], ["lamb", 0.85]] : [["ram", 0.15], ["ewe", 0.45], ["lamb", 0.8]]);
// Where the lamb hops to from x: a tuft no grown sheep stands on, the nearest
// more than 40 px away, else the farthest.
function lambGoal(W, S, sheep, from) {
  const score = (x) => {
    const over = sheep.reduce((n, [k, u]) => {
      if (k === "lamb") return n;
      const l = Math.round(u * (W - S[k].w));
      return n + Math.max(0, Math.min(x + S.lamb.w, l + S[k].w) - Math.max(x, l));
    }, 0), far = Math.abs(x - from);
    return over * 1000 + (far > 40 ? far : 2 * W - far);
  };
  return TUFT_AT.map((u) => Math.round(u * (W - S.tuft.w) + (S.tuft.w - S.lamb.w) / 2)).sort((a, b) => score(a) - score(b))[0];
}
// A stop on the way: never on a grown sheep, but beside it (the next hop
// takes the lamb over).
function lambStop(W, S, sheep, x) {
  for (const [k, u] of sheep) {
    if (k === "lamb") continue;
    const l = Math.round(u * (W - S[k].w)), r = l + S[k].w;
    if (x + S.lamb.w > l && x < r) return x + S.lamb.w / 2 < (l + r) / 2 ? l - S.lamb.w : r;
  }
  return x;
}
function drawPasture(box, S, c) {
  const D = box.data, W = box.w, H = box.h, top = box.card.el === D.first, snow = c.family === "snow";
  if (!D.tufts.has(box.card.el)) D.tufts.set(box.card.el, [0, 0, 0, 0]);
  const tf = D.tufts.get(box.card.el), at = TUFT_AT, moved = D.lambs.get(box.card.el);
  let h = tf.map((f, k) => frameHtml(S.tuft, snow ? 2 : f, Math.round(at[k] * (W - S.tuft.w)), H - S.tuft.h, { cls: `t${k}` })).join("");
  const lie = D.lie, sheep = grazers(box.i, top);
  sheep.forEach(([k, u], j) => {
    const sp = S[k], f = k === "ram" ? 6 : k === "lamb" ? (lie ? 6 : 0) : lie ? EF.lie : EF.graze;
    const hopped = k === "lamb" && moved;
    h += figHtml(sp, f, hopped ? Math.min(moved.x, W - sp.w) : Math.round(u * (W - sp.w)), H - sp.h, `${k === "lamb" ? "lb" : "s"}${j}`, { flip: hopped ? moved.flip : j % 2 === 1, strips: sheepStrips(S, k, c) });
  });
  if (top) {
    const bx = 6;
    if (D.fire) h += glowHtml(80, bx + S.baci.w + 34, H - 10) + frameHtml(S.fire, 3, bx + S.baci.w + 22, H - S.fire.h, { cls: "fi" });
    h += figHtml(S.baci, D.baci, bx, H - S.baci.h, "bc", { strips: baciStrips(S, dressOf(c)) });
    if (D.horn) h += imgHtml(S.trambita, bx + 20, H - S.baci.h + 7, { cls: "hn" });
    // (the horn lies where the cheese hangs: it is put aside for the calls)
    else if (!D.fire) h += frameHtml(S.cas, D.cas, bx + 30, H - S.baci.h + 4, { cls: "cs" });
    if (D.dog != null) h += figHtml(S.dog, D.dog, bx + 24, H - S.dog.h, "dg", { strips: snow ? [S.dogSnow] : [] });
  }
  box.el.innerHTML = h;
  if (D.fire) cycleTiles(box.el.querySelector(".fi"), S.fire, 3, 2, 1200);
  if (!lie) sheep.forEach(([k], j) => { if (k.startsWith("ewe")) cycleTiles(box.el.querySelector(`.s${j}`), S[k], EF.graze, 2, 1100 + j * 250); });
}

// ---- the fiddler (decoration "ceteras", on a neighbouring card)
function fiddlerDecor(run, st, S, ctx) {
  const sp = S.ceteras;
  return run.decorate({
    id: "ceteras", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 8, sink: 2, data: { cards: new Set() },
    pick: (cards, d) => {
      const stage = st.stana ? st.stana.data.cards : new Set();
      return keepChoice(cards, d.data.cards, 1, (c) => c.width >= 80 && !stage.has(c.el));
    },
    draw: (box) => { box.el.innerHTML = frameHtml(sp, 0, 0, 0, { cls: "ct" }); },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}

// ---- the flock on the cards
const FOL = { ewe: { walk: EF.walk, jump: EF.jump }, eweDark: { walk: EF.walk, jump: EF.jump }, ram: { walk: 1, jump: 5 }, lamb: { walk: 1, jump: 5 }, dog: { walk: 0, jump: 4 } };
const ACTOR = { ewe: "ewe", eweDark: "ewe", ram: "ram", lamb: "lamb", dog: "dog" };
// Dress the baci for a walk: the hood or the cloak, what he carries, a
// lantern on the staff at night and in fog, then the shared looks (no
// umbrella: he has his hood).
function dressBaci(run, S, ctx, P, el, carry) {
  const D = P.dress, look = LOOKS.of(ctx);
  if (D.hood) run.wear(el, S.baciHood, null, null, "hood");
  else if (D.cloak) run.wear(el, S.baciCloak, null, null, "cloak");
  if (carry === "rail") run.wear(el, S.rail, 0, 14, "rail");
  else if (carry === "faggot") run.wear(el, S.faggot, -6, 16, "faggot");
  else if (carry === "pail") { wearFrame(el, S.caramb, 28, 6, "stick", 0); wearFrame(el, S.pail, 24, 20, "pail", 3); }
  else if (carry === "horn") run.wear(el, S.trambita, -10, 18, "horn");
  if (P.lantern) { run.wear(el, S.lantern, 23, -4, "lantern"); run.glow(el, 90, 30, 4); }
  if (P.breath === "baci") follow(run, el, breather(run, [6, 12], { every: 1500 }), 150);
  LOOKS.dress(run, el, look, { strips: { snow: S.baciSnow, shades: S.baciShades }, mouth: P.breath ? [6, 12] : null, brow: [5, 10] });
}
// The baci's walk over the cards with his flock on his trail, each animal
// its own walk cycle, the dog last; the ram's bell and the dog's bark drift
// up as small calls. Without cards they stroll along the bottom edge.
async function flockPass(run, S, ctx, P, side) {
  const look = LOOKS.of(ctx), speed = 70 * (look.hurry ? LOOKS.HURRY : 1), carry = P.pass.carry || (P.scene === "climb" ? "horn" : null);
  const pass = cardPass(run, { sprite: S.baci, name: "baci", side, look, dress: (el) => dressBaci(run, S, ctx, P, el, carry) });
  const lead = actorNamed(run, "baci");
  if (!lead || !P.pass.flock.length) return pass;
  let lag = 0, prevW = S.baci.w;
  const list = P.pass.flock.map((m) => {
    const sp = S[m.k], el = run.actor(sp, ACTOR[m.k]);
    lag += (((prevW + sp.w) / 2 - 6 + P.gap) / speed) * 1000 + (m.late || 0);
    prevW = sp.w;
    if (m.k === "dog") { if (ctx.family === "snow") run.wear(el, S.dogSnow, null, null, "snow"); }
    else for (const s of sheepStrips(S, m.k, ctx)) run.wear(el, s, null, null, ctx.family === "snow" ? "snow" : "wet");
    return { el, lag, k: m.k, sp, img: [...el.querySelectorAll("img.st")], loop: null, frame: -2, next: 0 };
  });
  const show = (a, f) => {
    if (a.frame === f) return;
    a.frame = f;
    if (a.loop) { a.loop.forEach((x) => x.cancel()); a.loop = null; }
    const F = FOL[a.k], w = a.sp.w;
    if (f < 0) a.loop = a.img.map((img) => run.fx(img, [{ transform: `translateX(${-F.walk * w}px)` }, { transform: `translateX(${-(F.walk + 4) * w}px)` }], { duration: a.k === "lamb" ? 360 : 520, iterations: Infinity, easing: "steps(4)" }));
    else a.img.forEach((img) => { img.style.transform = `translateX(${-f * w}px)`; });
  };
  const call = callOf(S, ctx), far = P.windy ? 22 : 10, first = list[0];
  const follow = followTrail(run, lead, list, {
    pose: (a, m) => show(a, Math.abs(m.dy) > 1.5 ? FOL[a.k].jump : Math.abs(m.dx) > 0.3 ? -1 : 0),
    tick: (a, q) => {
      const now = performance.now();
      if (now < a.next || !shown(a.el)) return;
      if (a.k === "ram" && P.bell) { a.next = now + 2000; rise(run, run.stage, call, q.x + q.d * 14, q.top + 18, { dx: q.d * far, up: 20, ms: 1500 }); }
      else if (a.k === "dog" && P.bark) { a.next = now + 1600; rise(run, run.stage, call, q.x + q.d * 12, q.top + 6, { dx: q.d * far, up: 20, ms: 1300 }); }
      else if (P.breath === "all" && (a.k === "dog" || a === first)) { a.next = now + 1300 + Math.random() * 500; breath(run, q.x + q.d * 12, q.top + 8); }
    },
  });
  const [d] = await Promise.all([pass, follow]);
  return d;
}
// The dog alone on a round of the cards (with the lamb along, without cards).
async function dogPass(run, S, ctx, P, side) {
  const look = LOOKS.of(ctx);
  const pass = cardPass(run, {
    sprite: S.dog, name: "dog", side, look, speed: 84, cycle: 400,
    dress: (el) => { if (ctx.family === "snow") run.wear(el, S.dogSnow, null, null, "snow"); LOOKS.dress(run, el, look, { sweat: false }); },
  });
  const lamb = P.pass && P.pass.flock.some((m) => m.k === "lamb");
  if (!lamb) return pass;
  const el = run.actor(S.lamb, "lamb");
  if (ctx.family === "snow") run.wear(el, S.lambSnow, null, null, "snow");
  const imgs = [...el.querySelectorAll("img.st")];
  let walking = false;
  const follow = followTrail(run, actorNamed(run, "dog"), [{ el, lag: 900 }], {
    pose: (a, m) => {
      const go = Math.abs(m.dx) > 0.3 || Math.abs(m.dy) > 0.3;
      if (go === walking) return;
      walking = go;
      imgs.forEach((img) => { img.getAnimations().forEach((x) => x.cancel()); img.style.transform = "translateX(0)"; if (go) run.fx(img, [{ transform: `translateX(${-S.lamb.w}px)` }, { transform: `translateX(${-5 * S.lamb.w}px)` }], { duration: 360, iterations: Infinity, easing: "steps(4)" }); });
    },
  });
  const [d] = await Promise.all([pass, follow]);
  return d;
}

// ---- the scenes (one sequence each)
// Lead-up day 1: the rail is set (the fence fills in), the washed pail
// turned over to dry; the grazing ewes look up.
async function buildScene(run, st, S, ctx, P, side, at) {
  const d = st.stana;
  if (P.pass) await flockPass(run, S, ctx, P, side);
  if (run.dead || !fold(d)) return run.sleep(1500);
  const railFirst = Math.random() < 0.5;
  const rail = async () => {
    if (!(await baciTo(run, d, S, { f: BF.kneel, at: "rail" }))) return false;
    if (!(await run.sleep(1400))) return false;
    d.data.fence = 1; showFrame(partOf(d, "fe"), S.strunga, 1);
    puffIn(run, d, spotIn(d, S, "rail", 0) + 16, STAGE_H - 16, "#ead9a6", 6, 26);
    return run.sleep(2200);
  };
  const pail = async () => {
    if (!(await baciTo(run, d, S, { f: BF.kneel, at: "pails", i: -1.6, flip: false }))) return false;
    if (!(await run.sleep(1200))) return false;
    const p = partOf(d, "p1");
    if (p) run.fx(p, [{ transform: "rotate(0)" }, { transform: "rotate(90deg)", offset: 0.5 }, { transform: "rotate(0)" }], { duration: 700 });
    if (!(await run.sleep(350))) return false;
    d.data.pails[1].f = 4; showFrame(p, S.pail, 4);
    const px = spotIn(d, S, "pails", 1, S.pail);
    puffIn(run, d, px, STAGE_H - 4, "#9ad0ff", 2, 6);
    run.later(500, () => puffIn(run, d, px + 3, STAGE_H - 4, "#9ad0ff", 2, 6));
    // the ewes look up, then graze on
    d.data.sheep.forEach((s, k) => { if (s.f === EF.graze) setSheep(d, k, EF.stand, S); });
    if (!(await run.sleep(1300))) return false;
    d.data.sheep.forEach((s, k) => { if (s.f === EF.stand) setSheep(d, k, EF.graze, S); });
    return run.sleep(1500);
  };
  for (const step of railFirst ? [rail, pail] : [pail, rail]) if (!(await step())) return;
  await stageWeather(run, d, S, P);
}
// The sheep in the fold shake once in rain; paw the snow before grazing.
async function stageWeather(run, d, S, P) {
  if (!fold(d)) return;
  if (P.shake) for (const [k, s] of d.data.sheep.entries()) {
    if (!s.k.startsWith("ewe") || s.f === EF.lie) continue;
    const was = s.f;
    setSheep(d, k, EF.shake, S);
    puffIn(run, d, spotIn(d, S, s.at, s.i, S.ewe), STAGE_H - 14, "#9ad0ff", 4, 20);
    if (!(await run.sleep(500))) return;
    setSheep(d, k, was, S);
  }
  if (P.paw) d.data.sheep.forEach((s) => { if (s.f === EF.graze) puffIn(run, d, spotIn(d, S, s.at, s.i, S.ewe) + 8, STAGE_H - 4, null, 4, 12); });
}
// Windy: the fleeces of the fold shake every 2 s.
function windShake(run, d, S, until) {
  const tick = () => {
    if (run.dead || performance.now() > until || !fold(d)) return;
    d.data.sheep.forEach((s, k) => {
      if (!s.k.startsWith("ewe") || s.f === EF.lie) return;
      const el = partOf(d, `s${k}`);
      if (!el) return;
      showFrame(el, S[s.k], EF.shake);
      run.later(350, () => { if (d.data.sheep[k] === s) setSheep(d, k, s.f, S); });
    });
    run.later(2000, tick);
  };
  run.later(1200, tick);
}
// Lead-up day 2, the eve.
async function eveScene(run, st, S, ctx, P, side) {
  const d = st.stana;
  if (P.pass) await flockPass(run, S, ctx, P, side);
  else if (fold(d)) {
    // notching the measuring stick, then holding it up to the light: where the
    // dog will sit, off the card's value (the dog there already: by the pails)
    const at = d.data.dog ? "guard" : 0;
    if (!(await baciTo(run, d, S, { f: BF.kneel, at, i: 0 }))) return;
    for (let k = 0; k < 3; k++) {
      if (!(await run.sleep(800))) return;
      puffIn(run, d, spotIn(d, S, at, 0, S.baci) + 8, STAGE_H - 22, "#c99a63", 3, 8);
    }
    if (!(await run.sleep(600))) return;
    setBaci(d, S, BF.read);
    if (!(await run.sleep(1500))) return;
  }
  if (run.dead) return;
  if (P.dogRound && (await run.settle(1500))) {
    await dogPass(run, S, ctx, P, -side);
    if (run.dead) return;
    if (fold(d)) {
      // he has left the dog's place before it sits down there
      if (d.data.baci && d.data.baci.at === 0) d.data.baci = P.eve === "gate" ? null : { f: BF.kneel, at: "fire", i: 0 };
      d.data.dog = { f: P.pant ? DF.pant : DF.sit, at: "dog" };
      if (!(await turn(run, d))) return;
    }
  }
  if (!fold(d)) return run.sleep(1500);
  if (P.kept) {
    if (!(await baciTo(run, d, S, { f: BF.stand, at: "guard" }))) return;
    return run.sleep(4000);
  }
  if (P.eve === "light") {
    if (!(await baciTo(run, d, S, { f: BF.kneel, at: "fire", i: 0 }))) return;
    for (const f of [1, 2]) {
      if (!(await run.sleep(1000))) return;
      d.data.fire = f; showFrame(partOf(d, "fi"), S.fire, f);
    }
    if (!(await run.sleep(1000))) return;
    d.data.fire = 3; d.data.glow = true;
    const fi = partOf(d, "fi"), gl = partOf(d, "gl");
    // the drawing says what is shown, so that the next change can fade it
    showFrame(fi, S.fire, 3);
    if (fi) cycleTiles(fi, S.fire, 3, 2, 1200);
    if (gl) { gl.style.opacity = "1"; run.fx(gl, [{ opacity: 0 }, { opacity: 1 }], { duration: 3000 }); }
    for (const [k, s] of d.data.sheep.entries()) {
      if (!(await run.sleep(700))) return;
      setSheep(d, k, s.k === "ram" || s.k === "lamb" ? 6 : EF.lie, S);
    }
    setBaci(d, S, BF.doze);
    return run.sleep(2500);
  }
  if (P.eve === "feed") {
    if (!(await baciTo(run, d, S, { f: BF.kneel, at: "fire", i: 0 }))) return;
    if (!(await run.sleep(1200))) return;
    puffIn(run, d, spotIn(d, S, "fire", 0) - 6, STAGE_H - 12, "#f6b04a", 3, 10);
    const gl = partOf(d, "gl");
    if (gl) run.fx(gl, [{ transform: "scale(1)" }, { transform: "scale(1.2)", offset: 0.5 }, { transform: "scale(1)" }], { duration: 2000, easing: "ease-in-out" });
    if (!(await run.sleep(2200))) return;
    setBaci(d, S, BF.doze);
    return run.sleep(3000);
  }
  // by day: one ewe tries the gap and comes back; he pets her
  const k = d.data.sheep.findIndex((s) => s.k.startsWith("ewe") && s.at === "wait" && (s.i === 0 || Math.random() < 0.5));
  const s = d.data.sheep[k >= 0 ? k : 1];
  if (!s) return run.sleep(2000);
  const kk = d.data.sheep.indexOf(s), b = firstBox(d), L = b && layout(b.w, S);
  if (!L) return;
  const dx = spotX(L, S, "gap") - spotX(L, S, s.at, s.i);
  setSheep(d, kk, EF.walk, S);
  if (!(await slide(run, d, `s${kk}`, dx, 1200, null, sheepWalk(d, S, kk)))) return;
  hop(run, d, `s${kk}`, 320, 4);
  if (!(await run.sleep(500))) return;
  Object.assign(s, { at: "gap", flip: true });
  DECOR.redraw(d);
  setSheep(d, kk, EF.walk, S);
  const back = spotX(L, S, "wait", s.i) - spotX(L, S, "gap");
  if (!(await slide(run, d, `s${kk}`, back, 1200, null, sheepWalk(d, S, kk)))) return;
  Object.assign(s, { at: "wait", flip: false, f: EF.stand });
  // she turns back where she stands: the picture too, so that she is not faded
  const ewe = partOf(d, `s${kk}`);
  if (ewe) ewe.firstChild.style.transform = "";
  if (!(await baciTo(run, d, S, { f: BF.kneel, at: "pet", i: s.i, flip: true }))) return;
  if (!(await run.sleep(1600))) return;
  setSheep(d, kk, EF.graze, S);
  setBaci(d, S, BF.stand);
  await run.sleep(1800);
}
// The horn blown in the fold or on the pasture: three calls drift out.
async function hornBeat(run, d, S, ctx, x, y) {
  for (let k = 0; k < 3; k++) {
    callIn(run, d, S, ctx, x, y, 14 + k * 4);
    if (!(await run.sleep(600))) return false;
  }
  return run.sleep(500);
}
// The day: the measuring of the milk.
async function measureScene(run, st, S, ctx, P, side) {
  const d = st.stana;
  if (P.horn && fold(d)) {
    // he and the horn come and go together
    d.data.baci = { f: BF.horn, at: "fire" }; d.data.horn = true;
    if (!(await turn(run, d))) return;
    if (!(await hornBeat(run, d, S, ctx, spotIn(d, S, "fire", 0) + 70, STAGE_H - 40))) return;
    d.data.baci = null; d.data.horn = false;
    if (!(await turn(run, d))) return;
  }
  if (P.pass) {
    if (!(await run.settle(1500))) return;
    await flockPass(run, S, ctx, P, side);
    if (run.dead) return;
  }
  if (!fold(d)) return run.sleep(1500);
  // the waiting sheep, he and the dog arrive together: one drawing
  if (!d.data.sheep.length) d.data.sheep = d.data.wait;
  // he kneels under the lean-to; the ewes come through the gap one at a time
  d.data.baci = { f: BF.kneel, at: "milk", flip: true };
  if (!d.data.dog) d.data.dog = { f: P.pant ? DF.pant : DF.sit, at: "dog" };
  if (!(await turn(run, d))) return;
  const b0 = firstBox(d), L = b0 && layout(b0.w, S);
  if (!L) return;
  const milkX = spotX(L, S, "milkPail") + S.pail.w / 2;
  let filled = 0;
  for (let n = 0; n < P.milk; n++) {
    const k = d.data.sheep.findIndex((s) => s.at === "wait" && s.k.startsWith("ewe") && s.i === n);
    if (k < 0) break;
    const s = d.data.sheep[k];
    if (s.f === EF.lie) { setSheep(d, k, EF.stand, S); if (!(await run.sleep(400))) return; }
    setSheep(d, k, EF.walk, S);
    if (!(await slide(run, d, `s${k}`, spotX(L, S, "gap") - spotX(L, S, "wait", n), 1200, () => { s.at = "gap"; }, sheepWalk(d, S, k)))) return;
    setSheep(d, k, EF.stand, S);
    for (let q = 0; q < 2; q++) { puffIn(run, d, milkX, STAGE_H - 14, "#ffffff", 2, 6); if (!(await run.sleep(450))) return; }
    filled = Math.min(3, filled + (P.milk === 1 ? 2 : P.milk === 2 && n === 1 ? 2 : 1));
    d.data.pails[0].f = filled; showFrame(partOf(d, "p0"), S.pail, filled);
    if (P.steam) puffIn(run, d, milkX, STAGE_H - 22, "#eef3fb", 3, 6);
    if (P.shake) { setSheep(d, k, EF.shake, S); puffIn(run, d, spotX(L, S, "gap") + 14, STAGE_H - 14, "#9ad0ff", 4, 18); if (!(await run.sleep(400))) return; }
    setSheep(d, k, EF.walk, S);
    // the first walks farthest, so that none has to pass through another
    const spot = P.milk - 1 - n;
    if (!(await slide(run, d, `s${k}`, spotX(L, S, "milked", spot) - spotX(L, S, "gap"), 1100, () => { s.at = "milked"; s.i = spot; }, sheepWalk(d, S, k)))) return;
    setSheep(d, k, P.rest ? EF.lie : EF.graze, S);
  }
  if (P.rest) {
    setBaci(d, S, BF.doze);
    d.data.sheep.forEach((s, k) => { if (s.k.startsWith("ewe")) setSheep(d, k, EF.lie, S); });
    return run.sleep(4000);
  }
  // he stands, his free arm out to the pail: one stick is dipped, lifted to
  // read and put away (in rain he then holds his hat over the pail)
  faceBaci(d, false);
  setBaci(d, S, BF.reach);
  const b = firstBox(d);
  if (!b) return;
  const stick = frameEl(S.caramb, 0, spotX(L, S, "milk") - 3, STAGE_H - 44, { cls: "cr" });
  b.el.insertBefore(stick, b.el.querySelector(".p0")); // behind the pail's rim
  fadeIn(run, stick);
  const lift = (from, to) => run.fx(stick, [{ transform: `translateY(${from}px)` }, { transform: `translateY(${to}px)` }], { duration: 450, easing: "ease-in-out", fill: "forwards" });
  if (!(await run.sleep(550))) return;
  lift(0, 12);
  if (!(await run.sleep(1000))) return;
  setFrame(stick, S.caramb, Math.min(3, filled));
  setBaci(d, S, BF.hold);
  lift(12, -6);
  if (!(await run.sleep(P.hat ? 800 : 1800))) return;
  fadeOut(run, stick);
  if (!(await run.sleep(520))) return;
  stick.remove();
  faceBaci(d, true);
  if (P.hat) {
    setBaci(d, S, BF.horn);
    if (!(await run.sleep(1400))) return;
  }
  setBaci(d, S, BF.stand);
  if (d.data.tally != null) {
    st.tally = d.data.tally = Math.min(5, d.data.tally + 1);
    showFrame(partOf(d, "rb"), S.raboj, d.data.tally);
    puffIn(run, d, L.fence + 64, STAGE_H - 18, "#c99a63", 3, 8);
  }
  if (!(await run.sleep(900))) return;
  // the lamb hops
  const lk = d.data.sheep.findIndex((s) => s.k === "lamb");
  for (let h = 0; lk >= 0 && h < P.hops; h++) {
    hop(run, d, `s${lk}`, 380, 10);
    if (P.paw) run.later(380, () => puffIn(run, d, spotX(L, S, "lamb") + 10, STAGE_H - 4, null, 4, 12));
    if (!(await run.sleep(520))) return;
  }
  await stageWeather(run, d, S, { ...P, shake: false });
  await run.sleep(1500);
}
// The day: the meal on the towel, the fiddle and the dance.
async function mealScene(run, st, S, ctx, P) {
  const d = st.stana;
  if (!fold(d)) return run.sleep(2000);
  const b0 = firstBox(d), L = layout(b0.w, S);
  // the woman lays the towel with the food
  if (P.woman) {
    d.data.woman.f = 1; showFrame(partOf(d, "wo"), S.woman, 1);
    if (!(await run.sleep(1500))) return;
    d.data.spread.f = 1; showFrame(partOf(d, "sd"), S.spread, 1);
    puffIn(run, d, spotX(L, S, d.data.spread.at) + S.spread.w / 2, STAGE_H - 8, "#ffffff", 3, 20);
    if (!(await run.sleep(800))) return;
    d.data.woman.f = 0; showFrame(partOf(d, "wo"), S.woman, 0);
  }
  // the fiddle
  const fid = st.cet, ct = fid && firstBox(fid) && firstBox(fid).el.querySelector(".ct");
  let bowing = [];
  if (ct && P.fiddle) bowing = [...ct.querySelectorAll("img")].map((img) => run.fx(img, [{ transform: `translateX(${-S.ceteras.w}px)` }, { transform: `translateX(${-3 * S.ceteras.w}px)` }], { duration: P.fiddle * 2, easing: "steps(2)", iterations: Infinity }));
  const fb = fid && firstBox(fid);
  const notes = (until) => {
    const tick = () => {
      if (run.dead || performance.now() > until || !P.fiddle) return;
      const bb = fid && firstBox(fid);
      if (bb && DECOR.state === "shown") rise(run, fid.g, callOf(S, ctx), bb.x + S.ceteras.w - 4, bb.y + 12, { dx: P.windy ? 22 : 10, up: 22, ms: 1500 });
      run.later(1600, tick);
    };
    if (fb) run.later(400, tick);
  };
  notes(performance.now() + 9000);
  // the dance: they alternate their steps with a stamp, and change places and back
  if (P.dance && d.data.woman) {
    const bc = partOf(d, "bc"), wo = partOf(d, "wo"), anims = [];
    if (bc) anims.push(...cycleTiles(bc, S.baci, BF.danceA, 2, 800));
    if (wo) anims.push(...cycleTiles(wo, S.woman, 2, 2, 800));
    const stamp = [{ transform: "translateY(0)" }, { transform: "translateY(2px)", offset: 0.5 }, { transform: "translateY(0)" }];
    [bc, wo].forEach((el) => { if (el && el.firstChild) anims.push(run.fx(el.firstChild, stamp, { duration: 400, iterations: Infinity })); });
    const gap = spotX(L, S, d.data.woman.at) - spotX(L, S, "dance");
    const there = (el, dx) => el && run.fx(el, [{ transform: "translateX(0)" }, { transform: `translateX(${dx}px)`, offset: 0.4 }, { transform: `translateX(${dx}px)`, offset: 0.6 }, { transform: "translateX(0)" }], { duration: 7000, easing: "ease-in-out" });
    there(bc, gap); there(wo, -gap);
    const ok = await run.sleep(8000);
    anims.forEach((a) => a.cancel());
    if (!ok) return;
    setBaci(d, S, BF.stand);
    d.data.woman.f = 0; showFrame(partOf(d, "wo"), S.woman, 0);
  } else if (!(await run.sleep(P.quiet ? 6000 : 4000))) return;
  // the small scene: the dog eyes the cheese and is told to sit, or the lamb hops to the fiddle
  if (P.small === "dog" && d.data.dog) {
    const dg = partOf(d, "dg");
    showFrame(dg, S.dog, 0);
    if (!(await slide(run, d, "dg", 10, 900, null, [S.dog, 0, 400]))) return;
    setBaci(d, S, BF.read);
    const bc = partOf(d, "bc");
    if (bc) run.fx(bc, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)", offset: 0.3 }, { transform: "translateY(0)" }], { duration: 400 });
    if (!(await run.sleep(600))) return;
    setBaci(d, S, BF.stand);
    if (!(await slide(run, d, "dg", -10, 600, null, [S.dog, 0, 400]))) return;
    showFrame(partOf(d, "dg"), S.dog, DF.sit);
  } else if (P.small === "lamb") {
    const lk = d.data.sheep.findIndex((s) => s.k === "lamb");
    for (let h = 0; lk >= 0 && h < P.hops + 1; h++) { hop(run, d, `s${lk}`, 400, 9); if (!(await run.sleep(P.fiddle * 2 || 640))) return; }
  }
  bowing.forEach((a) => a.cancel());
  // the cauldron steams (its loop); at dusk the cheese is half eaten
  if (ctx.phase === "dusk" && d.data.spread) { d.data.spread.f = 2; showFrame(partOf(d, "sd"), S.spread, 2); }
  await run.sleep(3000);
}
// Afterglow day 1: the climb; the woman waves after them.
async function climbScene(run, st, S, ctx, P, side) {
  const d = st.stana;
  if (P.pass) {
    await flockPass(run, S, ctx, P, side);
    if (run.dead) return;
  } else if (fold(d)) {
    // kept in: the flock ready at the open gate, he watches the sky
    setBaci(d, S, BF.read);
    if (!(await run.sleep(2500))) return;
    setBaci(d, S, BF.stand);
    return run.sleep(3000);
  }
  if (!fold(d)) return run.sleep(1000);
  if (P.wave) {
    d.data.woman = { f: 0, at: "gate" };
    if (!(await turn(run, d))) return;
    for (let k = 0; k < 4; k++) {
      d.data.woman.f = k % 2 ? 0 : 3; showFrame(partOf(d, "wo"), S.woman, d.data.woman.f);
      if (!(await run.sleep(500))) return;
    }
    d.data.woman.f = 0; showFrame(partOf(d, "wo"), S.woman, 0);
  }
  await run.sleep(2500);
}
// Afterglow day 2: on the mountain.
async function pastureScene(run, st, S, ctx, P, side) {
  const d = st.pasune;
  const D = d && d.data;
  if (D) {
    Object.assign(D, { baci: P.beat === "camp" ? BF.doze : BF.stand, dog: P.pant ? DF.pant : DF.sit, horn: false, fire: P.fire === "burning", lie: P.beat === "camp" || P.rest, cas: 0 });
    for (const t of D.tufts.values()) t.fill(0);
    D.lambs.clear();
    if (!(await turn(run, d))) return;
  }
  const box = () => boxesOf(d).find((b) => b.card.el === D.first) || firstBox(d);
  // the ewes graze; the tufts are eaten one by one; the lamb hops from tuft to tuft
  const goals = new Map();
  // his pose changes in place: only the things around him fade
  const him = (f) => { D.baci = f; const b = box(); if (b) showFrame(b.el.querySelector(".bc"), S.baci, f); };
  for (let k = 0; k < 4 && D && !D.lie; k++) {
    if (!(await run.sleep(1500))) return;
    for (const b of boxesOf(d)) {
      const t = D.tufts.get(b.card.el), el = b.el.querySelector(`.t${k}`);
      if (t) t[k] = 1;
      if (el && ctx.family !== "snow") showFrame(el, S.tuft, 1);
      // three hops to another tuft, turned the way it goes
      const lb = b.el.querySelector('[class^="lb"]');
      if (lb && k < 3) {
        const x = parseFloat(lb.style.left);
        if (!goals.has(lb.parentNode)) goals.set(lb.parentNode, lambGoal(b.w, S, grazers(b.i, false), x));
        const goal = goals.get(lb.parentNode), to = k < 2 ? lambStop(b.w, S, grazers(b.i, false), Math.round(x + (goal - x) / (3 - k))) : goal;
        const dx = to - x, flip = goal < x;
        lb.style.left = `${x + dx}px`;
        lb.firstChild.style.transform = flip ? "scaleX(-1)" : "";
        D.lambs.set(b.card.el, { x: x + dx, flip });
        showFrame(lb, S.lamb, 5);
        run.later(480, () => showFrame(lb, S.lamb, 0));
        run.fx(lb, [{ transform: `translate(${-dx}px,0)` }, { transform: `translate(${-dx / 2}px,-9px)`, offset: 0.5 }, { transform: "translate(0,0)" }], { duration: 480, easing: "ease-out" });
        if (P.paw) run.later(480, () => { if (DECOR.state !== "shown" || !lb.isConnected) return; const bx = lb.getBoundingClientRect(); puff(run, bx.left + 10, bx.bottom - 2, { n: 4, spread: 12, parent: d.g }); });
      }
    }
  }
  if (!D || !box()) {
    if (!(await run.sleep(1000))) return;
  } else if (P.beat === "horn" && !P.rest) {
    him(BF.horn); D.horn = true;
    if (!(await turn(run, d))) return;
    const b = box();
    if (b) for (let k = 0; k < 3; k++) { rise(run, d.g, callOf(S, ctx), b.x + 72, b.y + STAGE_H - 40, { dx: 14 + k * 4, up: 22, ms: 1500 }); if (!(await run.sleep(600))) return; }
    if (!(await run.sleep(800))) return;
    him(BF.stand); D.horn = false;
    if (ctx.phase === "dusk") D.lie = true;
    if (!(await turn(run, d))) return;
  } else if (P.beat === "cheese") {
    const drip = () => { const cs = box() && box().el.querySelector(".cs"); if (cs) cycleTiles(cs, S.cas, 0, 2, 1400); };
    D.baci = BF.kneel; DECOR.redraw(d); drip();
    if (!(await run.sleep(1400))) return;
    D.baci = P.rest ? BF.doze : BF.stand; DECOR.redraw(d); drip();
    if (!(await run.sleep(2000))) return;
  } else if (!(await run.sleep(3500))) return;
  // the dog's round of the cards
  if (P.pass && (await run.settle(1500))) {
    if (D) { D.dog = null; if (!(await turn(run, d))) return; }
    await dogPass(run, S, ctx, P, side);
    if (run.dead) return;
    if (D) { D.dog = P.pant ? DF.pant : DF.sit; if (!(await turn(run, d))) return; }
  }
  await run.sleep(2000);
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  const st = run.so || (run.so = { step: 0 });
  const step = st.step++, side = step % 2 ? -1 : 1;
  const bare = bareOf(DECOR.forDecor(run.owner));
  const P = plan(ctx, { r: Math.random(), r2: Math.random(), r3: Math.random(), bare, step });
  if (ctx.part === "day") P.tally = st.tally = st.tally != null ? st.tally : P.tally; // one tally all day
  if (P.fence != null && !st.stana) st.stana = stageDecor(run, st, S, ctx);
  if (st.stana && !(await setStage(run, st.stana, S, P, ctx))) return;
  if (P.scene === "pasture" && !st.pasune) st.pasune = pastureDecor(run, st, S, ctx);
  if (P.scene === "meal" && P.fiddle && !st.cet) st.cet = fiddlerDecor(run, st, S, ctx);
  else if (st.cet && !(P.scene === "meal" && P.fiddle)) { DECOR.retire(st.cet); st.cet = null; }
  if (P.windy && st.stana) windShake(run, st.stana, S, performance.now() + 20000);
  const walks = P.pass && P.scene !== "pasture";
  if (walks && !P.horn && !(await run.settle(1500))) return;
  if (!walks && !(await run.sleep(1200))) return;
  if (P.scene === "build") await buildScene(run, st, S, ctx, P, side);
  else if (P.scene === "eve") await eveScene(run, st, S, ctx, P, side);
  else if (P.scene === "measure") await measureScene(run, st, S, ctx, P, side);
  else if (P.scene === "meal") await mealScene(run, st, S, ctx, P);
  else if (P.scene === "climb") await climbScene(run, st, S, ctx, P, side);
  else await pastureScene(run, st, S, ctx, P, side);
  await run.sleep(1200);
}

defineSeason({
  id: "sambra-oilor-ro",
  name: "Sâmbra oilor",
  since: "0.2.2",
  version: 2,
  cultures: ["romania"],
  // The first Sunday of May, the gathering's usual Sunday at Huta-Certeze;
  // when it is Orthodox Easter Sunday (2027, 2032, 2040, 2043) the gathering
  // moves to the Sunday after, as the real one does.
  date: DATE.nthWeekday(5, 0, 1, 1, 7),
  region: ["Maramureș", "Țara Oașului"],
  // Two days to build the fold and gather the ewes; two after: the climb and
  // the high pasture.
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dawn" }, // dawn: the measuring always plays, with its walk
    caps: true,
    actor: { name: "the shepherd", select: '[data-sf-actor="baci"]' },
    decor: { name: "the sheepfold", id: "stana", min: 1 },
  },
  internals: {
    SO_PAL, DARK_PAL, BACI, BF, HEAD_Y, EWE, EF, RAM, LAMB, DOG, DF, WOMAN, CETERAS, STRUNGA, PAIL, CARAMB, RABOJ, FIRE, CEAUN, SPREAD, CAS, TRAMBITA, CALL, LANTERN, TUFT, RAIL, FAGGOT, ART, sprites,
    dressOf, gapOf, fireOf, flockOf, plan, layout, spotX, bareOf, FOLD_W,
  },
});
} // end of the show's own code
}
