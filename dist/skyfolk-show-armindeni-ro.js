// Skyfolk 0.3.5, show file "armindeni-ro": built from src/seasons/armindeni-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "armindeni-ro";
export const helpers = ["route","tiles","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WIND_SWAY, actorNamed, blank, blankFirst, cardLeg, cardPass, castPass, cycleTiles, defineSeason, dots, firstBox, follow, fr, frameHtml, glowHtml, grid, groupPass, imgHtml, keepChoice, lazyArt, legDir, out, padTo, puff, px, rise, route, shadesOn, shown, snowTop, sway, turnReach, windOf } = K;
{ // the show's own code
// armindeni-ro: Armindeni, the May pole at the gate (1 May, in the villages of Transilvania, Banat, Bucovina and Moldova; lead-up 30 April: a villager and his wife carry a tall green-topped pole home and lay it on a card, at dusk green birch sprigs appear at the card corners; the day: they raise the pole with its wreath and ribbon, then a fiddler plays by it while the pair dance or sit at a cloth with a jug of wormwood wine, cheese and two cups, an ox rests unyoked, dew on the cards at dawn; afterglow 2–3 May: the fiddler goes home, the cloth is folded, the pole stands on, green, beside the young wheat it waits for, and the villager treads the earth firm at its foot)
//
// A small story over four days (the folk custom only: no saint, no
// drinking jokes, nothing of Labour Day):
//   lead  (30 Apr)   young wheat on one card. The villager carries the pole on
//                    his shoulder across the cards, his wife behind him with a
//                    green branch; on the widest card they stop and lay it
//                    down. Later passes walk past it and he pats it. At dusk
//                    and night birch sprigs appear at up to three card
//                    corners with nobody near (the lads set them unseen).
//   day   (1 May)    the sprigs at the corners. The first sequence of a window
//                    at night, dawn or in the morning: the pair walk up and
//                    raise the pole (it turns up about its foot, the wreath
//                    and ribbon on). Afterwards, and from the start of an
//                    afternoon or dusk window: the feast, the fiddler bowing
//                    by the pole with notes rising, the pair dancing, sitting
//                    at the cloth and raising their cups once, or she puts a
//                    wormwood sprig in his hat; an ox lies by, chewing. Dawn:
//                    dew sparkles on the card tops and he washes his face
//                    with it. Night: the fiddler rests, the cloth is covered.
//   after (2–3 May)  2 May: the cloth folded by the standing pole; the fiddler
//                    walks home bowing, then the wife (or the villager) comes
//                    by: she takes the cloth up, he pats the pole. 3 May: the
//                    pole stands as green as before, the young wheat on its
//                    card; the villager alone looks up at the tuft, treads
//                    the earth firm at its foot and crouches at the wheat,
//                    his hand out over it: a long way to go. The pole stays
//                    until the new wheat is milled (it will fire the oven for
//                    the first bread, months later, beyond the show).
// Weather: rain on the day is the punchline (forty more days of it, says the
// saying): the villager, his wife and the fiddler carry the shared blue
// umbrellas (on every day of the show), and at the pole he holds out his palm
// from under his and looks up, the fiddler plays on; the pole droops wet, the
// cloth is covered, the ox is in the stable. Wind sways the pole and sheds
// leaves; a storm turns the feast into holding the pole steady (the pair
// without umbrellas, both hands on the trunk; the fiddler keeps his). Snow:
// caps on the cards, snow on hats, pole and cloth, dancing only. Frost on the
// pole and sprigs in a freeze (nobody sits). Heat: picnic only, shades. Fog: a
// soft glow at the pole's foot. The ice slip is off all day on 1 May, so a
// slip never follows a cup. Exceptional weather: the pole and the sprigs, and
// the villager walking by.

// ---- art
const AR_PAL = {
  ...PAL,
  G: "#2f6b2f", // a dark leaf
  p: "#9db59a", // wormwood, grey-green
  m: "#7a1f3d", // red wine
  h: "#e3c46a", // straw, wheat ears
  c: "#b5653a", // clay
  f: "#dff1f5", // frost
  x: "#a19c92", // the ox's grey
  H: "#efe4c2", // horn
};
const B14 = ".".repeat(14), B16 = ".".repeat(16);
const blanks = (w, n) => Array(n).fill(".".repeat(w));

// The villager (an ordinary householder, 14 × 20): a straw hat with a dark
// band, white shirt with wide sleeves, black vest, red belt, white trousers,
// opinci. Frames: 0–3 walk, 4 jump, 5 slip, 6 push (arms up and forward),
// 7 sit with a cup raised, 8 stoop (hands to the face), 9 look up, palm out,
// 10 crouch, a hand out low in front (over the young wheat).
const V_HAT = ["....hhhhhh....", "....kkkkkk....", ".hhhhhhhhhhhh."];
const V_HEAD = ["....ssssss....", "....skssks....", "....saaaas....", ".....ssss....."];
const V_BODY = ["..nnkknnkknn..", ".nnnkknnkknnn.", ".nn.kknnkk.nn.", ".nn.kkkkkk.nn.", ".ss.rrrrrr.ss.", "....wwwwww...."];
const V_LEGS = {
  stand: ["....ww..ww....", "....ww..ww....", "....ww..ww....", "....ww..ww....", "....ww..ww....", "....aa..aa....", "...aaa..aaa..."],
  stride: ["....wwwwww....", "...ww....ww...", "...ww....ww...", "..ww......ww..", "..ww......ww..", "..aa......aa..", ".aaa......aaa."],
  tuck: ["...ww....ww...", "..ww......ww..", "..aa......aa..", B14, B14, B14, B14],
  splay: ["....wwwwww....", "...ww....ww...", "..ww......ww..", ".ww........ww.", ".ww........ww.", "aa..........aa", "a............a"],
  brace: ["....ww..ww....", "....ww...ww...", "...ww.....ww..", "...ww.....ww..", "..ww.......ww.", "..aa.......aa.", ".aaa.......aaa"],
};
const V_STAND = [...V_HAT, ...V_HEAD, ...V_BODY, ...V_LEGS.stand];
const V_WALK = [...V_HAT, ...V_HEAD, ...V_BODY, ...V_LEGS.stride];
const VILLAGER = [
  V_STAND, V_WALK, V_STAND, V_WALK,
  [...V_HAT, ".s..ssssss..s.", ".n..skssks..n.", ".n..saaaas..n.", ".nn..ssss..nn.", "..nnkknnkknn..", "...nkknnkkn...", "....kknnkk....", "....kkkkkk....", "....rrrrrr....", "....wwwwww....", ...V_LEGS.tuck],
  [...V_HAT, ...V_HEAD, "..nnkknnkknn..", "snnnkknnkknnns", "....kknnkk....", "....kkkkkk....", "....rrrrrr....", "....wwwwww....", ...V_LEGS.splay],
  [...V_HAT, "....ssssss....", "....skssks.ss.", "....saaaasnn..", ".....ssssnn...", "..nnkknnkkn...", "..nnkknnkk....", "....kknnkk....", "....kkkkkk....", "....rrrrrr....", "....wwwwww....", ...V_LEGS.brace],
  [...blanks(14, 8), ...V_HAT, "....ssssss.cc.", "....skssks.ss.", "....saaaas.n..", ".....ssss.nn..", "..nnkknnkkn...", ".ss.kkkkkk....", "....rrrrrr....", "....wwwwwwwww.", "...aawwwwwwwwa"],
  [...blanks(14, 3), ".....hhhhhh...", ".....kkkkkk...", "..hhhhhhhhhhhh", ".....ssssss...", ".....skssks...", "...nsssssssn..", "..nnkknnkkn...", ".nnnkknnkk....", ".n..kkkkkk....", "....rrrrrr....", "....wwwwww....", "....ww..ww....", "....ww..ww....", "....ww..ww....", "....ww..ww....", "....aa..aa....", "...aaa..aaa..."],
  [...V_HAT, "....skssks....", "....ssssss....", "....saaaas....", ".....ssss....s", "..nnkknnkknnnn", ".nnnkknnkknn..", ".nn.kknnkk....", ".nn.kkkkkk....", ".ss.rrrrrr....", "....wwwwww....", ...V_LEGS.stand],
  [...blanks(14, 6), ".....hhhhhh...", ".....kkkkkk...", "...hhhhhhhhhh.", ".....ssssss...", ".....skssks...", ".....saaaas...", "..nnkknssss...", ".nnnkknnnnn...", ".nnnkkkk.nnnss", "..rrrrrr......", "..wwwwwwww....", ".wwwwwwwww....", "..ww....aa....", ".aaa....aaa..."],
];

// The wife (14 × 20): a white headscarf, white blouse with a red stitch at the
// shoulders, a dark skirt with a red and yellow hem (a catrință), brown shoes.
// Frames: 0–3 walk, 4 jump, 5 slip, 6 arms up holding a green branch, 7 sit
// with a cup, 8 spreading (arms out low), 9 hands up (below).
const W_HEAD = ["....nnnnnn....", "...nnnnnnnn...", "...nnssssnn...", "...nskssksn...", "...nssssssn...", "...nnsrrsnn...", "....nnssnn...."];
const W_BODY = ["...nrnnnnrn...", "..nnnnnnnnnn..", "..n.nnnnnn.n..", "..s.kkkkkk.s.."];
const W_SKIRT = ["....kkkkkk....", "...kkkkkkkk...", "...kkkkkkkk...", "..kkkkkkkkkk..", "..kkkkkkkkkk..", "..rrrrrrrrrr..", "..yryryryryr.."];
const W_FEET = { stand: ["....ss..ss....", "...aa...aa...."], step: ["...ss....ss...", "..aa.....aa..."], splay: ["..ss......ss..", ".aa........aa."] };
const W_STAND = [...W_HEAD, ...W_BODY, ...W_SKIRT, ...W_FEET.stand];
const W_STEP = [...W_HEAD, ...W_BODY, ...W_SKIRT, ...W_FEET.step];
const WIFE = [
  W_STAND, W_STEP, W_STAND, W_STEP,
  [...fr(W_HEAD, { 3: ".s.nskssksn.s.", 4: ".n.nssssssn.n.", 5: ".n.nnsrrsnn.n.", 6: ".nn.nnssnn.nn." }), "..nnrnnnnrnn..", "...nnnnnnnn...", "....nnnnnn....", "....kkkkkk....", ...W_SKIRT.slice(1), B14, ...W_FEET.step],
  [...W_HEAD, "...nrnnnnrn...", "snnnnnnnnnnnns", "....nnnnnn....", "....kkkkkk....", ...W_SKIRT, ...W_FEET.splay],
  ["....nnnnnn.eG.", "...nnnnnnnnGeG", "...nnssssnn.b.", "...nskssksn.s.", "...nssssssn.n.", "...nnsrrsnn.n.", "....nnssnn.nn.", "...nrnnnnrnn..", "..nnnnnnnnn...", "..n.nnnnnn....", "..s.kkkkkk....", ...W_SKIRT, ...W_FEET.stand],
  [...blanks(14, 5), "....nnnnnn....", "...nnnnnnnn...", "...nnssssnn.c.", "...nskssksn.s.", "...nssssssn.n.", "...nnsrrsnnn..", "....nnssnn....", "...nrnnnnrn...", "..nnnnnnnnn...", "..s.kkkkkk....", ".kkkkkkkkkkkk.", ".kkkkkkkkkkkk.", ".rrrrrrrrrrrr.", ".yryryryryryr.", "..aa......aa.."],
  [...W_HEAD, "...nrnnnnrn...", "..nnnnnnnnnn..", ".n..nnnnnn..n.", "s...kkkkkk...s", ...W_SKIRT, ...W_FEET.stand],
];
// 9: both hands up and forward, empty (raising or holding the pole).
WIFE.push(fr(WIFE[6], { 0: "....nnnnnn....", 1: "...nnnnnnnn...", 2: "...nnssssnn..." }));
const WIFE_LIFT = 9;

// The fiddler (16 × 20): a round black felt hat with a wormwood sprig, white
// shirt, black vest, dark trousers; the fiddle at his left shoulder, the bow
// in his right hand. Frames: 0–3 walk while bowing, 4 jump, 5 slip, 6–7
// stand and bow (bow in, bow out), 8 rest (the fiddle under his arm).
const F_TOP = ["......kkkk......", ".....kkkkkk.pe..", "...kkkkkkkkkk...", "......ssss......", ".....skssks.....", ".....ssaass.....", "......ssss......"];
const F_BOW = [
  [".lll.knnnnk.....", "lllbbnnnnnns....", ".ll..knnnnk.k...", ".....knnnnk..k..", ".....aaaaaa...k.", ".....kkkkkk....."],
  [".lll.knnnnk.....", "lllbbnnnnnnsk...", ".ll..knnnnk..k..", ".....knnnnk...k.", ".....aaaaaa....k", ".....kkkkkk....."],
];
const F_REST = [".....knnnnk.....", "....snnnnnns....", ".....knnnnklll..", ".....knnnnklllb.", ".....aaaaaa.ll..", ".....kkkkkk....."];
const F_LEGS = {
  stand: [".....kk..kk.....", ".....kk..kk.....", ".....kk..kk.....", ".....kk..kk.....", ".....kk..kk.....", ".....aa..aa.....", "....aaa..aaa...."],
  stride: [".....kkkkkk.....", "....kk....kk....", "....kk....kk....", "...kk......kk...", "...kk......kk...", "...aa......aa...", "..aaa......aaa.."],
  tuck: ["....kk....kk....", "...kk......kk...", "...aa......aa...", B16, B16, B16, B16],
  splay: [".....kkkkkk.....", "....kk....kk....", "...kk......kk...", "..kk........kk..", "..kk........kk..", ".aa..........aa.", ".a............a."],
};
const FIDDLER = [
  [...F_TOP, ...F_BOW[0], ...F_LEGS.stand], [...F_TOP, ...F_BOW[1], ...F_LEGS.stride],
  [...F_TOP, ...F_BOW[0], ...F_LEGS.stand], [...F_TOP, ...F_BOW[1], ...F_LEGS.stride],
  [...F_TOP, ...F_BOW[0], ...F_LEGS.tuck], [...F_TOP, ...F_BOW[1], ...F_LEGS.splay],
  [...F_TOP, ...F_BOW[0], ...F_LEGS.stand], [...F_TOP, ...F_BOW[1], ...F_LEGS.stand],
  [...F_TOP, ...F_REST, ...F_LEGS.stand],
];

// Overlays on a character's outlined grid (ring: false): the wormwood sprig
// on his hat band, dark glasses, snow on the head.
function sprigOf(frames) {
  return frames.map((f) => {
    const y = f.findIndex((r) => r.includes("kkkkkk")), xe = y < 0 ? -1 : f[y].lastIndexOf("k");
    return y < 0 ? blank(f[0].length + 2, f.length + 2) : dots(blank(f[0].length + 2, f.length + 2), [[xe + 1, y, "p"], [xe + 1, y - 1, "p"], [xe + 2, y - 1, "e"], [xe + 2, y - 2, "p"], [xe + 1, y + 1, "p"]], 1, 1);
  });
}
// The green branch in her right hand (the eve), on every frame that does not
// draw one already (6) or has both hands on the pole (9): above her hand, the
// rightmost skin pixel right of her face.
const branchOf = (frames) => frames.map((f, i) => {
  const g = blank(f[0].length + 2, f.length + 2);
  let hx = -1, hy = -1;
  f.forEach((r, y) => { const x = r.lastIndexOf("s"); if (x >= 11 && x > hx) [hx, hy] = [x, y]; });
  if (i === 6 || i === WIFE_LIFT || hx < 0) return g;
  return dots(g, [[hx, hy - 1, "b"], [hx - 1, hy - 2, "G"], [hx, hy - 2, "e"], [hx + 1, hy - 2, "G"], [hx - 1, hy - 3, "e"], [hx, hy - 3, "G"]], 1, 1);
});
const shadesOf = (frames) => shadesOn(frames, (f) => { const y = f.findIndex((r) => /sk(?:ss|s)ks/.test(r)); return y < 0 ? null : [y, f[y].indexOf("k"), f[y].lastIndexOf("k")]; });
const snowOf = (frames) => snowTop(frames, { rel: true, maxRow: 2 });

// The May pole (11 × 28): a round leafy tuft, a little wreath of flowers with
// two wheat ears, a red ribbon, the stripped trunk (brown with a light edge,
// two branch stubs), a mound of earth. Frames: 0 fresh, 1 wind (the tuft and
// the ribbon swept right), 2 wet (the tuft drooping), 3 snow, 4 frost,
// 5 bare and lying (the eve: no wreath, no ribbon, no mound).
const TRUNK = ".....bl....";
const TUFT = ["....eGee...", "..eeGeeGe..", ".eGeeeeeGe.", ".eeeGeeeee.", "eGeeeeGeeGe", ".eeGeeeeee.", ".GeeeGeeGe.", "..eGebleG..", "....eble..."];
const WREATH = ["...yrblry..", "..h.rblr.h.", "..h..bl..h.", ".....blr...", ".....blr...", ".....blr...", ".....blr...", ".....bl.r.."];
const POLE_LOW = [TRUNK, "....bbl....", TRUNK, TRUNK, ".....bll...", TRUNK, TRUNK, TRUNK, TRUNK, TRUNK, "...aaaaa..."];
const POLE0 = [...TUFT, ...WREATH, ...POLE_LOW];
const POLE = [
  POLE0,
  [...TUFT.map((r) => `.${r.slice(0, 10)}`), "...yrblry..", "..h.rblrrr.", "..h..bl..rr", ...Array(5).fill(TRUNK), ...POLE_LOW],
  [".".repeat(11), "...eGeeG...", ".eeGeeeeGe.", "eeeeGeeeeee", "eGeeeeGeeGe", "e.eGeeeee.e", "e.GeeGeeG.e", "..e.eble...", "....eble...", ...WREATH.slice(0, 3), ".....blr...", ".....blr...", ".....blr...", ".....blr...", ".....blr...", ...POLE_LOW],
  fr(POLE0, { 0: "....nnnn...", 1: "..nnGnnGn..", 2: ".nGeeeeeGn.", 25: "....nbln...", 26: "..nnaaann..", 27: "..nnaaann.." }),
  fr(POLE0, { 0: "....fGff...", 1: "..ffGeeGf..", 2: ".fGeeeeeGf.", 4: "fGeeeeGeeGf", 6: ".GeeeGeeGf." }),
  [...TUFT, ...Array(8).fill(TRUNK), ...POLE_LOW.slice(0, 10), "..........."],
];
const POLE_LYING = 5;
// The pole carried on the shoulder (30 × 6), the tuft behind him; a short
// pole held upright for the walk along the bottom of the screen (7 × 24).
const POLE_CARRIED = padTo([".eGe.", "eeGee", `eGeee${"b".repeat(25)}`, `eeeGe${"l".repeat(25)}`, "GeeeG", ".eGe."], 30);
const POLE_HAND = ["..eGe..", ".eeGee.", "eGeeeGe", "eeGeeee", ".eGeGe.", "...bl..", "..ybly.", "...blr.", "...blr.", ...Array(15).fill("...bl..")];
// A birch sprig for a card corner (7 × 10): fresh, snow, frost.
const SPRIG0 = ["..e.e..", ".eGe.e.", "eGe.eGe", ".e.wGe.", "..ew.e.", "...k...", "...w...", "...w...", "...k...", "...w..."];
const SPRIG = [
  SPRIG0,
  fr(SPRIG0, { 0: "..n.n..", 1: ".nGn.n.", 2: "nGe.nGe" }),
  fr(SPRIG0, { 0: "..f.f..", 1: ".fGf.f.", 2: "fGe.fGe" }),
];
// The cloth (20 × 8): a white cloth with red ends; a clay jug with wine at its
// lip, a round white cheese, two cups, a bunch of wormwood. Frames: 0 laid,
// 1 covered (a second cloth over it), 2 laid with snow, 3 folded, the jug beside.
const CLOTH_ENDS = ["rnnnnnnnnnnnnnnnnnnr", "rnrnnnnnnnnnnnnnnrnr"];
const CLOTH0 = ["...cc...............", "..cmmc..............", ".ccccc.........pp...", "..cccc..www....pep..", "..cccc.wwwww..cc.pp.", "...cc..wwwww..cc.cc.", ...CLOTH_ENDS];
const CLOTH = [
  CLOTH0,
  [".".repeat(20), ".".repeat(20), "......nnnnnnnn......", ".....nnnnnnnnnn.....", "....nnnrnnnnrnnn....", "...nnnnnnnnnnnnnn...", ...CLOTH_ENDS],
  fr(CLOTH0, { 0: "...nn...............", 2: ".ccccc.........nn...", 3: "..cccc..nnn....pep..", 6: "rnnnnnnnnnnnnnnnnnnr" }),
  ["...cc...............", "..cmmc..............", "..cccc..............", "..cccc..rnnnnr......", "..cccc..nnnnnn......", "...cc...rnnnnr......", "........nnnnnn......", "........rnnnnr......"],
];
// The ox (20 × 12), a grey-white steppe ox lying with its legs folded, no
// yoke: long pale horns with dark tips, a dark eye and muzzle, grey shading;
// chewing (two frames), snow on its back.
const OX0 = [
  "...........k......k.",
  "...........HH....HH.",
  "............HH..HH..",
  "....xxxxxxxx.wkwwx..",
  "..xwwwwwwwwwwwwwwwx.",
  ".xwwwwwwwwwwwwwwwaa.",
  ".xwwwwwwwwwwwwwxwa..",
  "kxwwwwwwwwwwwwwx....",
  ".xxxwwwwwwwwwwxx....",
  "..wwxxxxxxxxxwww....",
  ".aww.........wwa....",
  ".".repeat(20),
];
const OX = [OX0, fr(OX0, { 5: ".xwwwwwwwwwwwwwwwwa.", 6: ".xwwwwwwwwwwwwwxwaa." }), fr(OX0, { 3: "....nnnnnnnn.wkwwx..", 4: "..nnnnwwwwwwwwwwwwx." })];
// Young wheat (9 × 6): green shoots; under snow.
const WHEAT0 = ["..e......", "..e...e..", ".ee..eG..", ".Ge.eGe.e", "eGeeGeeGe", "GeGeGeGeG"];
const WHEAT = [WHEAT0, fr(WHEAT0, { 0: "..n......", 1: "..n...n..", 2: ".nn..nG..", 3: ".Gn.nGe.n" })];
const NOTE = [".kk.", ".k.k", ".k..", ".k..", "kk..", "kk.."];
const DEW = [".v.", "vnv", ".v."];

const ART = {
  villager: { frames: VILLAGER, pal: AR_PAL },
  villagerSprig: { frames: sprigOf(VILLAGER), ring: false, pal: AR_PAL },
  villagerSnow: { frames: snowOf(VILLAGER), ring: false, pal: AR_PAL },
  villagerShades: { frames: shadesOf(VILLAGER), ring: false, pal: AR_PAL },
  wife: { frames: WIFE, pal: AR_PAL },
  wifeSnow: { frames: snowOf(WIFE), ring: false, pal: AR_PAL },
  wifeShades: { frames: shadesOf(WIFE), ring: false, pal: AR_PAL },
  wifeBranch: { frames: branchOf(WIFE), ring: false, pal: AR_PAL },
  fiddler: { frames: FIDDLER, pal: AR_PAL },
  fiddlerSnow: { frames: snowOf(FIDDLER), ring: false, pal: AR_PAL },
  fiddlerShades: { frames: shadesOf(FIDDLER), ring: false, pal: AR_PAL },
  pole: { frames: POLE, pal: AR_PAL },
  poleCarried: { frames: [POLE_CARRIED], pal: AR_PAL },
  poleHand: { frames: [POLE_HAND], pal: AR_PAL },
  sprig: { frames: SPRIG, pal: AR_PAL },
  cloth: { frames: CLOTH, pal: AR_PAL },
  ox: { frames: OX, pal: AR_PAL },
  wheat: { frames: WHEAT, pal: AR_PAL },
  noteDark: { frames: [NOTE], ring: false, pal: AR_PAL },
  noteLight: { frames: [NOTE.map((r) => r.replace(/k/g, "n"))], ring: false, pal: AR_PAL },
  dew: { frames: [DEW], ring: false, pal: AR_PAL },
};
const sprites = lazyArt(ART);
// Frame numbers of the people.
const FR = { stand: 0, jump: 4, push: 6, sit: 7, stoop: 8, look: 9, crouch: 10, bow: 6, rest: 8 };

// ---- the story's choices (pure; unit-tested)
// The shared looks, but never the ice slip on the day itself.
const lookOf = (ctx) => ({ ...LOOKS.of(ctx), ...(ctx.part === "day" ? { slip: false } : {}) });
// Is the pole standing when a window opens? Lying on the eve; on the day it is
// raised in the first sequence of a night, dawn or morning window, and
// already up from the afternoon; standing after.
const poleUp = (ctx) => ctx.part === "after" || (ctx.part === "day" && (ctx.phase === "afternoon" || ctx.phase === "dusk" || ctx.family === "exceptional"));
// The pole's frame: snow, then a storm, rain, frost (freezing without snow),
// wind, else fresh, on the days after too; lying on the eve and before the raise.
function poleFrame(ctx, up = true) {
  if (ctx.part === "lead" || !up) return POLE_LYING;
  const w = windOf(ctx);
  if (ctx.family === "snow") return 3;
  if (w === 3) return 1;
  if (w === 0) return 2;
  if (ctx.band === "freezing") return 4;
  return w >= 2 ? 1 : 0;
}
// The corner sprigs: snow, frost, fresh.
const sprigFrame = (ctx) => (ctx.family === "snow" ? 1 : ctx.band === "freezing" ? 2 : 0);
// How hard the pole sways: windy ±3°, a storm ±8° (the toolkit's angles times k).
function poleSway(ctx) {
  const w = windOf(ctx);
  return w === 3 ? { wind: 3, k: 8 / WIND_SWAY[3].deg } : w === 2 ? { wind: 2, k: 3 / WIND_SWAY[2].deg } : null;
}
// What the pair do at the feast: dance, picnic (sit at the cloth and raise
// their cups once), sprig (she puts wormwood in his hat), rain (the palm-up
// punchline), hold (a storm: they hold the pole), quiet (night: the fiddler
// rests). r: a chance in [0, 1).
function feastVariant(ctx, r = Math.random()) {
  r = Math.min(0.999, Math.max(0, +r || 0));
  if (ctx.family === "storm") return "hold";
  if (ctx.phase === "night") return "quiet";
  if (ctx.family === "rain") return "rain";
  if (ctx.family === "snow" || ctx.band === "freezing") return "dance";
  if (ctx.band === "hot") return "picnic";
  if (r < 0.2) return "sprig";
  const picnic = ctx.band === "warm" || ctx.phase === "afternoon" ? 2 / 3 : ctx.family === "cloudy" ? 0.45 : 0.5;
  return (r - 0.2) / 0.8 < picnic ? "picnic" : "dance";
}
// One sequence. s: { step (the sequence in the window), laid (the pole is
// down on the eve), up (it stands), r (a chance) } → {
//   scene: carry | pass | raise | feast | home | wait | walk,
//   who: the people in order, variant (the feast), sprig (in his hat),
//   pole: null | "lying" | "up", sprigs (corner sprigs on cards), sprigsGrow,
//   cloth (a frame or null), ox, wheat ("other" | "pole" | null), dew,
//   raiseMs, overshoot, sitMs, notes }
function plan(ctx, s = {}) {
  if (!s || typeof s !== "object") s = {};
  const r = s.r != null ? s.r : 0.5, fam = ctx.family, wild = fam === "exceptional", night = ctx.phase === "night";
  const dusky = night || ctx.phase === "dusk", up = s.up != null ? !!s.up : poleUp(ctx);
  const p = { scene: "walk", who: ["villager"], variant: null, sprig: ctx.part !== "lead", pole: "up", sprigs: 3, sprigsGrow: false, cloth: null, ox: false, wheat: null, dew: false, raiseMs: 3000, overshoot: 4, sitMs: ctx.band === "cold" ? 3000 : 5200, notes: true };
  if (ctx.part === "lead") {
    Object.assign(p, { pole: s.laid || wild ? "lying" : null, sprigs: dusky ? 3 : 0, sprigsGrow: dusky, wheat: "other" });
    if (!wild) Object.assign(p, { scene: s.laid ? "pass" : "carry", who: ["villager", "wife"] });
    return p;
  }
  if (ctx.part === "day") {
    p.dew = ctx.phase === "dawn" && fam !== "rain" && fam !== "storm" && !wild;
    if (wild) return p;
    p.ox = fam !== "rain" && fam !== "storm";
    if (!up) return Object.assign(p, { scene: "raise", who: ["villager", "wife"], pole: "lying", raiseMs: fam === "storm" ? 4500 : 3000, overshoot: fam === "storm" ? 10 : 4 });
    const variant = feastVariant(ctx, r);
    const cloth = fam === "storm" ? null : night || fam === "rain" ? 1 : fam === "snow" ? 2 : ctx.phase === "dusk" && r < 1 / 3 ? 1 : 0;
    return Object.assign(p, { scene: "feast", who: ["villager", "wife", "fiddler"], variant, cloth, ox: p.ox && variant !== "hold", sprig: variant !== "sprig", notes: variant !== "quiet" && variant !== "hold" });
  }
  if (ctx.dayIndex >= 1) return wild ? Object.assign(p, { wheat: "pole" }) : Object.assign(p, { scene: "wait", wheat: "pole" });
  Object.assign(p, { cloth: 3, wheat: "other" });
  if (wild) return Object.assign(p, { cloth: null });
  return Object.assign(p, { scene: "home", who: ["fiddler", r < 0.7 ? "wife" : "villager"] });
}

// ---- decorations
const POLE_MIN = 150, CLOTH_MIN = 220, PAD = 26;
// How far a holder stands from the trunk: px from his centre to his hands
// (art columns 11–12 of 14, raised; the trunk is 1 px right of the pole's centre).
const HAND = 10;
// The widest platform for the pole with a blank spot above it for all its
// sweep (blankFirst), kept for the window.
function pickPole(cards, d) {
  const kept = cards.filter((c) => d.data.cards.has(c.el));
  if (kept.length) return kept.slice(0, 1);
  const best = blankFirst(cards.filter((c) => c.width >= POLE_MIN && c.top < innerHeight * 0.85).sort((a, b) => b.width - a.width || a.top - b.top), d)[0];
  if (!best) return [];
  d.data.cards.add(best.el);
  return [best];
}
// The cards the window's other decorations hold (not `own`).
function taken(st, own) {
  const s = new Set();
  for (const d of [st.pole, st.cloth, st.ox, st.wheat]) if (d && d !== own && !d.dead) for (const el of d.data.cards) s.add(el);
  return s;
}
const poleEl = (st) => (st.pole && !st.pole.dead ? [...st.pole.data.cards][0] : null);
// One thing standing on another card than the others' (or on the pole's).
function onCard(run, st, id, sp, at, o = {}) {
  const d = run.decorate({
    id, zone: "centre-top", at, w: sp.w, h: sp.h, inset: 8, sink: o.sink != null ? o.sink : 2,
    data: { cards: new Set(), f: o.f || 0, ...o.data },
    pick: (cards, dd) => {
      if (o.onPole) { const c = cards.find((k) => k.el === poleEl(st)); return c ? [c] : []; }
      return keepChoice(cards, dd.data.cards, 1, (c) => c.width >= sp.w + 40 && !taken(st, dd).has(c.el));
    },
    draw: (box) => {
      box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0);
      if (o.drawn) o.drawn(box);
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
  if (o.onPole) { const el = poleEl(st); if (el) d.data.cards.add(el); }
  return d;
}
// The pole on its card: lying on the eve (turned down about its foot), the
// raise turns it up; standing, it sways in the wind; a glow at its foot in fog.
// Its declared reach (reach): everything it sweeps, from lying (9 px up) to
// up with the raise's overshoot, so its card and its place along it leave
// room for all of it (#81).
const POLE_TURN = Array.from({ length: 21 }, (_, i) => -90 + i * 5);
const poleReach = (sp) => { const a = turnReach(sp.w, sp.h, POLE_TURN), b = turnReach(sp.w, sp.h, POLE_TURN, { dy: -9 }); return { t: Math.max(a.t, b.t), l: Math.max(a.l, b.l), r: Math.max(a.r, b.r) }; };
function poleDecor(run, st, S, shown, up) {
  const sp = S.pole;
  return run.decorate({
    id: "armindeni-pole", zone: "centre-top", at: 0.42, w: sp.w, h: sp.h, inset: 10, sink: 4, reach: poleReach(sp),
    data: { cards: new Set(), shown, up, lie: 1 }, // lie: lying, its tuft to the left (its foot to the right)
    pick: pickPole,
    draw: (box) => {
      const ctx = box.ctx || {}, dt = box.data;
      if (!dt.shown) { box.el.innerHTML = ""; return; }
      const f = poleFrame(ctx, dt.up), sw = dt.up && poleSway(ctx);
      box.el.innerHTML = `${ctx.family === "fog" && dt.up ? glowHtml(70, sp.w / 2, sp.h - 8) : ""}<div class="rig" style="position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%;transform:${dt.up ? "none" : LYING}">${frameHtml(sp, f, 0, 0)}</div>`;
      if (sw) sway(box.el.querySelector(".rig"), sw.wind, { k: sw.k, origin: "50% 100%" });
    },
    grow: (box) => box.data.shown && box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
const LYING = "translateY(-9px) rotate(-90deg)";
const SPRIG_GROW = 900, SPRIG_STEP = 1200;
// Birch sprigs at the top-right corners of up to three cards (not the pole's).
function sprigDecor(run, st, S, n, grow) {
  const sp = S.sprig;
  return run.decorate({
    id: "armindeni-branches", zone: "top-right", w: sp.w, h: sp.h, inset: 6, sink: 3,
    data: { cards: new Set() },
    pick: (cards, d) => keepChoice(cards, d.data.cards, n, (c) => c.el !== poleEl(st) && c.width >= 90),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, sprigFrame(box.ctx || {}), 0, 0, { foot: true }); },
    grow: (box) => box.el.firstChild.animate([{ transform: "scale(.2)", opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: SPRIG_GROW, delay: grow ? box.i * SPRIG_STEP : box.i * 160, easing: "ease-out", fill: "backwards" }),
  });
}
// Dew on three card tops at dawn: slow sparkles, opacity only.
function dewDecor(run, S) {
  const sp = S.dew;
  return run.decorate({
    id: "armindeni-dew", zone: "top", h: sp.h + 2, inset: 14, sink: 1,
    data: { cards: new Set() },
    pick: (cards, d) => keepChoice(cards, d.data.cards, 3),
    keep: () => run.ctx().phase === "dawn",
    draw: (box) => {
      box.el.innerHTML = [0.2, 0.55, 0.85].map((u) => imgHtml(sp, Math.round(u * (box.w - sp.w)), 0, { style: "opacity:0" })).join("");
      [...box.el.children].forEach((img, i) => img.animate([{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], { duration: 2800, delay: (box.i * 3 + i) * 700, iterations: Infinity, easing: "ease-in-out" }));
    },
  });
}

// ---- the people on the pole's card
const KINDS = {
  villager: { umbrella: [8, -12], mouth: [6, 12], snow: "villagerSnow", shades: "villagerShades" },
  wife: { umbrella: [6, -14], mouth: [6, 12], snow: "wifeSnow", shades: "wifeShades" },
  fiddler: { umbrella: [10, -14], mouth: [4, 12], snow: "fiddlerSnow", shades: "fiddlerShades" },
};
// Dress one of the people: the shared looks, the sprig in his hat (o.sprig:
// true worn, "later" worn hidden), the pole on his shoulder or in his hand.
function dressAs(run, S, kind, look, o = {}) {
  return (el) => {
    const k = KINDS[kind];
    if (kind === "villager" && o.sprig) { const img = run.wear(el, S.villagerSprig, null, null, "sprig"); if (o.sprig === "later") img.style.opacity = "0"; }
    if (o.carry === "shoulder") run.wear(el, S.poleCarried, -38, 8, "pole-carried");
    if (o.carry === "hand") run.wear(el, S.poleHand, 18, -16, "pole-hand");
    if (kind === "wife" && o.branch) run.wear(el, S.wifeBranch, null, null, "branch");
    LOOKS.dress(run, el, look, { umbrella: k.umbrella, strips: { snow: S[k.snow], shades: S[k.shades] }, glow: o.glow === false ? 0 : 80, mouth: k.mouth });
  };
}
// A note rising from the fiddler (light on a dark theme).
const note = (run, S, ctx, a, up) => rise(run, a.el, ctx.dark ? S.noteLight : S.noteDark, a.w / 2 + a.d * 4, 14, { up, ms: 1800 });
// Every people pass: from `side`, over the pole's card (one leg, stops by the
// pole) when it is a platform, else over the usual route without stops,
// else along the bottom of the screen. who: [{ kind, dress, stop(geo) → x,
// stoop }]; beat(C, A, geo) runs once all have reached their stops. A
// scroll, resize or dialog ends it with everyone hopping out.
async function polePass(run, st, ctx, side, who, beat, o = {}) {
  const look = lookOf(ctx), k = look.hurry ? LOOKS.HURRY : 1, speed = (o.speed || 62) * k, cycle = 480 / k;
  const cards = DECOR.forPass(run.owner), box = firstBox(st.pole);
  const c = box && cards.length >= 2 ? cards.find((q) => q.el === box.card.el) : null;
  const legs = c ? [cardLeg(c, side, PAD)] : undefined;
  return castPass(run, { side, legs, speed, cycle, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C, route) => {
    const A = {};
    for (const m of who) A[m.kind] = C.actor(sprites()[m.kind], m.kind, { dress: m.dress });
    const list = who.map((m) => A[m.kind]);
    if (!route) {
      if (o.stroll) o.stroll(C, A);
      await Promise.all(list.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, side, Math.min(16000, ((C.vw + 80) / speed) * 1000)))));
      return;
    }
    // By the pole on its card; without a card wide enough for it (o.mid), the
    // beat plays in the middle of the route's longest leg, with no pole.
    let at = 0, geo = null, lo, hi;
    if (c && box) {
      geo = { c, g: route[0], poleX: box.x + box.w / 2, side, lie: st.pole.data.lie, cloth: firstBox(st.cloth) };
      if (geo.cloth && geo.cloth.card.el !== c.el) geo.cloth = null;
      [lo, hi] = [c.l + 18, c.r - 18];
    } else if (o.mid) {
      at = route.reduce((b, g, i) => (Math.abs(g.x1 - g.x0) > Math.abs(route[b].x1 - route[b].x0) ? i : b), 0);
      const g = route[at];
      geo = { c: g.c, g, poleX: (g.x0 + g.x1) / 2, side: legDir(g), lie: 1, cloth: null, none: true };
      [lo, hi] = [Math.min(g.x0, g.x1) + 8, Math.max(g.x0, g.x1) - 8];
    }
    const g0 = route[at];
    const stops = geo ? who.map((m) => Math.min(hi, Math.max(lo, m.stop(geo)))) : null;
    // farthest stop first, so nobody walks through another; a gap of ~44 px
    const order = list.map((a, i) => i).sort((i, j) => (stops ? Math.abs(stops[j] - g0.x0) - Math.abs(stops[i] - g0.x0) : i - j));
    const M = order.map((i) => ({ a: list[i], i, stoop: who[i].stoop }));
    // one who stoops does it where it lands; at the pole the beat waits for all
    const plan = [{ leg: 0, x: route[0].x0, who: (m) => m.stoop, action: (m) => { C.pose(m.a, FR.stoop); return C.wait(1500); } }];
    if (stops) plan.push({ leg: at, x: stops[order[0]], spots: M.map((m) => ({ leg: at, x: stops[m.i] })), action: () => beat(C, A, geo) });
    await groupPass(C, route, M, { stops: plan, stand: FR.stand, wait: Infinity, lag: (n) => n * (46 / speed) * 1000 + n * 250 });
  });
}

// ---- the scenes
// The eve: he carries the pole, she follows with a green branch; at the
// pole's card they stop and he lays it down (later: they walk past, he pats it).
function carry(run, st, S, ctx, side, P) {
  const look = lookOf(ctx), branch = windOf(ctx) < 2;
  const lay = P.scene === "carry";
  return polePass(run, st, ctx, side, [
    { kind: "villager", dress: dressAs(run, S, "villager", look, { carry: lay ? "shoulder" : null }), stop: (g) => g.poleX - 26 },
    { kind: "wife", dress: dressAs(run, S, "wife", look, { branch }), stop: (g) => g.poleX - 26 - g.side * 44 },
  ], async (C, A) => {
    const v = A.villager, w = A.wife;
    C.pose(v, FR.push);
    if (lay) {
      const pole = v.el.querySelector('[data-look="pole-carried"]');
      if (pole) run.fx(pole, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" });
      showPole(st);
    }
    return C.hold([[v, FR.push], [w, branch ? FR.push : FR.stand]], lay ? 1600 : 1000);
  }, { speed: lay ? 60 : 70, stroll: lay ? () => showPole(st) : null });
}
function showPole(st) {
  const d = st.pole;
  if (!d || d.dead || d.data.shown) return;
  d.data.shown = true;
  st.laid = true;
  DECOR.redraw(d);
  const b = firstBox(d);
  if (b) b.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" });
}
// The pole turns up about its foot (transform only), with a small overshoot.
async function raisePole(run, C, st, P) {
  const b = firstBox(st.pole), rig = b && b.el.querySelector(".rig");
  if (!rig) return false;
  const o = P.overshoot;
  run.fx(rig, [{ transform: LYING }, { transform: `translateY(0px) rotate(${o}deg)`, offset: 0.8 }, { transform: "translateY(0px) rotate(0deg)" }], { duration: P.raiseMs, easing: "ease-out", fill: "forwards" });
  if (!(await C.wait(P.raiseMs))) return false;
  st.pole.data.up = st.up = true;
  DECOR.redraw(st.pole);
  const nb = firstBox(st.pole);
  if (nb) puff(run, nb.x + nb.w / 2, nb.y + 14, { n: 5, spread: 22, colour: "#3f9a4a", parent: st.pole.g });
  return true;
}
// The day, first sequence: they walk up to the pole and raise it, from the
// side its tuft lies on (facing its foot), whichever side they came from.
function raise(run, st, S, ctx, side, P) {
  const look = lookOf(ctx);
  return polePass(run, st, ctx, side, [
    { kind: "villager", dress: dressAs(run, S, "villager", look, { sprig: true }), stop: (g) => g.poleX - g.lie * 16, stoop: ctx.phase === "dawn" },
    { kind: "wife", dress: dressAs(run, S, "wife", look), stop: (g) => g.poleX - g.lie * 44 },
  ], async (C, A, geo) => {
    const v = A.villager, w = A.wife, d = geo.lie;
    C.pose(v, FR.push, d);
    C.pose(w, WIFE_LIFT, d);
    if (!(await raisePole(run, C, st, P))) return false;
    if (P.overshoot > 5 && !(await C.hold([[v, FR.push, d], [w, WIFE_LIFT, d]], 1200))) return false;
    // both step back and jump once, together
    C.pose(v, FR.stand, d);
    C.pose(w, FR.stand, d);
    if (!(await C.wait(500))) return false;
    const hop = (a) => { C.pose(a, FR.jump); return C.move(a.el, [C.at(a, a.x, a.y), C.at(a, a.x, a.y - 14), C.at(a, a.x, a.y)], 460, "ease-in-out"); };
    if (!(await Promise.all([hop(v), hop(w)])).every(Boolean)) return false;
    return C.wait(600);
  }, { stroll: () => { st.pole.data.up = st.up = true; DECOR.redraw(st.pole); } });
}
// The feast by the standing pole: the fiddler plays, the pair dance, picnic,
// put a sprig in his hat, hold out a palm to the rain, hold the pole in a
// storm, or sit quietly at night.
function feast(run, st, S, ctx, side, P) {
  const look = lookOf(ctx), v = P.variant, picnic = v === "picnic" || (v === "quiet" && ctx.family !== "snow" && ctx.band !== "freezing");
  const clothX = (g) => (g.cloth ? g.cloth.x + g.cloth.w / 2 : null);
  // In a storm the pair hold the pole with both hands, one on each side of
  // the trunk (no umbrellas), the fiddler well away under his.
  const holds = v === "hold", held = holds ? { ...look, acc: null } : look;
  const pair = (g, near) => {
    const cx = clothX(g);
    if (picnic && cx != null) return near ? cx - g.cloth.w / 2 - 12 : cx + g.cloth.w / 2 + 12; // beside the cloth, not over it
    return holds && !g.none ? g.poleX + 1 + (near ? -HAND : HAND) : g.poleX + g.side * (near ? 20 : 44);
  };
  return polePass(run, st, ctx, side, [
    { kind: "villager", dress: dressAs(run, S, "villager", held, { sprig: v === "sprig" ? "later" : true }), stop: (g) => pair(g, false), stoop: ctx.phase === "dawn" },
    { kind: "wife", dress: dressAs(run, S, "wife", held), stop: (g) => pair(g, true) },
    { kind: "fiddler", dress: dressAs(run, S, "fiddler", look), stop: (g) => g.poleX - g.side * (holds ? 56 : 26) },
  ], async (C, A, geo) => {
    const vi = A.villager, wi = A.wife, fi = A.fiddler;
    const faceIn = (a, b) => [Math.sign(b.x - a.x) || 1, Math.sign(a.x - b.x) || -1];
    const [dv, dw] = faceIn(vi, wi), df = Math.sign(vi.x - fi.x) || side;
    let playing = P.notes;
    const music = (async () => {
      for (let k = 0; playing; k++) {
        C.pose(fi, k % 2 ? 7 : FR.bow, df);
        if (k % 4 === 0) note(run, S, ctx, fi, ctx.family === "fog" ? 10 : 18);
        if (!(await C.wait(ctx.band === "hot" && k % 6 === 5 ? 1400 : 420))) return false;
        if (ctx.band === "hot" && k % 6 === 5) { C.pose(fi, FR.rest, df); if (!(await C.wait(1600))) return false; }
      }
      return true;
    })();
    if (!playing) C.pose(fi, FR.rest, df);
    let ok = true;
    if (v === "dance") {
      for (let k = 0; ok && k < 6; k++) {
        const s = k % 2 ? -1 : 1;
        C.pose(vi, FR.jump, dv);
        C.pose(wi, FR.jump, dw);
        const hop = (a, dx) => { const x0 = a.x; a.x += dx; return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x0 + dx / 2, a.y - 9), C.at(a, a.x, a.y)], 380, "ease-in-out"); };
        ok = (await Promise.all([hop(vi, 6 * s), hop(wi, -6 * s)])).every(Boolean) && (await C.wait(220));
      }
      C.pose(vi, FR.stand, dv);
      C.pose(wi, FR.stand, dw);
    } else if (picnic) {
      C.pose(vi, FR.sit, dv);
      C.pose(wi, FR.sit, dw);
      ok = await C.wait(1400);
      if (ok && v === "picnic") {
        for (const a of [vi, wi]) run.fx(a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-4px)" }, { transform: "translateY(0)" }], { duration: 1200, easing: "ease-in-out" });
        ok = await C.wait(Math.max(1600, P.sitMs - 1400));
      } else if (ok) ok = await C.wait(3600);
    } else if (v === "sprig") {
      C.pose(wi, FR.push, dw);
      ok = await C.wait(900);
      const sp = vi.el.querySelector('[data-look="sprig"]');
      if (ok && sp) run.fx(sp, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: "forwards" });
      ok = ok && (await C.wait(1600));
      C.pose(wi, FR.stand, dw);
      ok = ok && (await C.wait(2200));
    } else if (v === "rain") {
      ok = await C.hold([[vi, FR.look, dv]], 1500);
      C.pose(vi, FR.stand, dv);
      ok = ok && (await C.wait(3600));
    } else if (v === "hold") {
      const to = (a) => Math.sign(geo.poleX - a.x) || 1;
      ok = await C.hold(geo.none ? [[vi, FR.stand, dv], [wi, FR.stand, dw]] : [[vi, FR.push, to(vi)], [wi, WIFE_LIFT, to(wi)]], 4200);
    } else ok = await C.wait(5000);
    playing = false;
    if (!(await music) || !ok) return false;
    C.pose(fi, FR.rest, df);
    return C.wait(ctx.band === "hot" ? 2000 : 1000);
  }, {
    mid: true,
    stroll: (C, A) => {
      // along the bottom: he holds a short pole upright, the fiddler bows as he walks
      run.wear(A.villager.el, S.poleHand, 18, -16, "pole-hand");
      if (P.notes) (async () => { while ((await C.wait(1400)) && A.fiddler.el.isConnected) note(run, S, ctx, A.fiddler, 18); })();
    },
  });
}
// 2 May, second pass: she comes to take the cloth up (or he pats the pole);
// 3 May: he looks up at the tuft and treads the earth firm at the pole's foot,
// then crouches at the young wheat on its card, his hand out over it (the
// wheat first when he comes to it first).
function visit(run, st, S, ctx, side, who) {
  const look = lookOf(ctx), wait = ctx.dayIndex >= 1;
  const cloth = !wait && who === "wife" && st.cloth && !st.cloth.dead;
  const wheatX = () => { const b = wait && firstBox(st.wheat); return b ? b.x + b.w / 2 - side * 20 : null; };
  const poleStop = (g) => g.poleX - g.side * 16;
  return polePass(run, st, ctx, side, [
    { kind: who, dress: dressAs(run, S, who, look, { sprig: true }), stop: (g) => (cloth && g.cloth ? g.cloth.x + g.cloth.w / 2 - g.side * 22 : wheatX() != null && (poleStop(g) - wheatX()) * side > 0 ? wheatX() : poleStop(g)) },
  ], async (C, A, geo) => {
    const a = A[who];
    if (wait) {
      const wx = wheatX(), px = poleStop(geo), first = wx != null && (px - wx) * side > 0;
      // (under the umbrella he only bends)
      const wheat = async () => (await C.hold([[a, look.acc === "umbrella" ? FR.stoop : FR.crouch, side]], 1800)) && C.hold([[a, FR.stand, side]], 300);
      const tread = async () => {
        if (!(await C.hold([[a, FR.look, side]], 1400))) return false;
        for (let k = 0; k < 3; k++) {
          C.pose(a, FR.stand, side);
          if (!(await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, a.x, a.y - 5), C.at(a, a.x, a.y)], 300, "ease-in-out"))) return false;
          puff(run, a.x + side * 8, a.y, { n: 6, spread: 24, colour: "#a0683a", ms: 480 });
          if (!(await C.wait(180))) return false;
        }
        return C.hold([[a, FR.push, side]], 900); // a hand on the trunk: it stands
      };
      if (first) return (await wheat()) && (await C.walk(a, geo.g, px)) && tread();
      return (await tread()) && (wx == null || ((await C.walk(a, geo.g, wx)) && wheat()));
    }
    if (who === "wife") {
      C.pose(a, 8);
      if (cloth && geo && geo.cloth) await DECOR.retire(st.cloth);
      return C.wait(1200);
    }
    return C.hold([[a, FR.push]], 1000);
  });
}
// The fiddler going home over the cards, bowing as he walks, notes behind him.
async function fiddlerHome(run, S, ctx, side) {
  const look = lookOf(ctx);
  const p = cardPass(run, { sprite: S.fiddler, name: "fiddler", side, look, speed: 55, dress: dressAs(run, S, "fiddler", look) });
  const el = actorNamed(run, "fiddler");
  let next = performance.now() + 1500;
  if (el) follow(run, el, (at) => {
    if (performance.now() < next || !shown(el)) return;
    next = performance.now() + 2600;
    note(run, S, ctx, { el, w: at.w, d: at.d }, 18); // from the fiddle, the way he faces
  }, 200);
  return p;
}
// A plain walk over the cards (the calm minimum in exceptional weather).
const walkBy = (run, S, ctx, side) => cardPass(run, { sprite: S.villager, name: "villager", side, look: lookOf(ctx), dress: dressAs(run, S, "villager", lookOf(ctx), { sprig: ctx.part !== "lead" }) });

// Leaves off the tuft in the wind, now and then (one every 3 s windy, 1 s in a storm).
function shedLeaves(run, st) {
  const tick = () => {
    const d = st.pole, b = firstBox(d);
    if (!d || d.dead || d.leaving || run.dead) return;
    const w = windOf(run.ctx());
    if (w >= 2 && b && d.data.shown && DECOR.state === "shown") {
      const x = d.data.up ? b.x + b.w / 2 : b.x + b.w / 2 - b.h + 12, y = d.data.up ? b.y + 14 : b.y + b.h - 8;
      puff(run, x, y, { n: w === 3 ? 3 : 2, spread: 8, colour: "#3f9a4a", dx: 26, dy: 6, ms: 1100, parent: d.g });
    }
    run.later(w === 3 ? 1000 : 3000, tick);
  };
  run.later(800, tick);
}

// ---- one sequence
// A test switch: r forces the sequence's chance (the feast's variant, who
// visits on 2 May), so a test does not wait on it.
const FORCE = { r: null };
async function play(run, ctx) {
  const S = sprites();
  const st = run.ar || (run.ar = { step: 0, laid: false, up: null });
  const step = st.step++, side = step % 2 ? -1 : 1;
  if (st.up == null) st.up = poleUp(ctx);
  const r = FORCE.r != null ? FORCE.r : Math.random();
  const P = plan(ctx, { step, laid: st.laid, up: st.up, r });
  // the decorations of this beat (made once a window; frames follow the weather on every draw)
  if (!st.pole) {
    st.pole = poleDecor(run, st, S, P.pole != null, st.up && ctx.part !== "lead");
    if (P.pole) st.laid = ctx.part === "lead";
    shedLeaves(run, st);
  }
  if (P.sprigs && !st.sprigs) {
    st.sprigs = sprigDecor(run, st, S, P.sprigs, P.sprigsGrow);
    // the lads set them unseen: nobody comes until the last one has grown
    if (P.sprigsGrow && !(await run.sleep((P.sprigs - 1) * SPRIG_STEP + SPRIG_GROW + 300))) return;
  }
  if (P.wheat && !st.wheat) st.wheat = P.wheat === "pole" ? onCard(run, st, "armindeni-wheat", S.wheat, 0.78, { onPole: true, f: ctx.family === "snow" ? 1 : 0, sink: 1 }) : onCard(run, st, "armindeni-wheat", S.wheat, 0.5, { f: ctx.family === "snow" ? 1 : 0, sink: 1 });
  if (P.cloth != null) {
    const pc = DECOR.forDecor(run.owner).find((c) => c.el === poleEl(st));
    if (!st.cloth || st.cloth.dead) {
      if (!st.clothTaken) st.cloth = pc && pc.width >= CLOTH_MIN ? onCard(run, st, "armindeni-cloth", S.cloth, 0.72, { onPole: true, f: P.cloth }) : onCard(run, st, "armindeni-cloth", S.cloth, 0.5, { f: P.cloth });
    } else if (st.cloth.data.f !== P.cloth) { st.cloth.data.f = P.cloth; DECOR.redraw(st.cloth); }
  }
  if (P.ox && !st.ox) {
    const chew = ctx.band === "warm" || ctx.band === "hot" ? 1300 : 900;
    st.ox = onCard(run, st, "armindeni-ox", S.ox, 0.5, { f: ctx.family === "snow" ? 2 : 0, drawn: (box) => { if (box.data.f === 0) cycleTiles(box.el.firstChild, S.ox, 0, 2, chew * 2); } });
  }
  if (P.dew && !st.dew) st.dew = dewDecor(run, S);
  if (!(await run.settle(1500))) return;
  // no card wide enough for the pole: it was laid down out of sight, and on
  // the day it stands already (the feast plays without it)
  const none = !firstBox(st.pole);
  if (P.scene === "carry" || P.scene === "pass") {
    await carry(run, st, S, ctx, side, P);
    if (none) st.laid = true;
  } else if (P.scene === "raise" && !none) await raise(run, st, S, ctx, side, P);
  else if (P.scene === "raise" || P.scene === "feast") {
    if (none) st.pole.data.up = st.up = true;
    await feast(run, st, S, ctx, side, P.scene === "feast" ? P : plan(ctx, { step, laid: st.laid, up: true, r }));
  }
  else if (P.scene === "home") {
    await fiddlerHome(run, S, ctx, side);
    if (await run.settle(1500)) await visit(run, st, S, ctx, -side, P.who[1]);
    if (st.cloth && st.cloth.dead) st.clothTaken = true;
  } else if (P.scene === "wait") await visit(run, st, S, ctx, side, "villager");
  else await walkBy(run, S, ctx, side);
  await run.sleep(1400);
}

defineSeason({
  id: "armindeni-ro",
  name: "Armindeni",
  since: "0.2.2",
  version: 2,
  cultures: ["romania"],
  date: DATE.fixed(5, 1),
  region: ["Transilvania", "Banat", "Bucovina", "Moldova"],
  // The pole is cut and carried home on the eve only (one lead-up day); it
  // really stands until the new wheat is milled, so two afterglow days show it waiting.
  parts: { lead: { days: 1 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the villager", select: '[data-sf-actor="villager"]' },
    decor: { name: "the May pole", id: "armindeni-pole", min: 1 },
  },
  internals: {
    AR_PAL, VILLAGER, WIFE, FIDDLER, POLE, POLE_CARRIED, POLE_HAND, SPRIG, CLOTH, OX, WHEAT, NOTE, DEW, ART, FR, POLE_LYING, sprites,
    lookOf, poleUp, poleFrame, sprigFrame, poleSway, feastVariant, plan, FORCE, WIFE_LIFT, HAND,
  },
});
} // end of the show's own code
}
