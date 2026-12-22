// fet-kaf-fr: Fèt Kaf (La Réunion, 20 December), the feast of freedom: at dusk and at night a kabar, a ring of people round one singer whom everyone answers, the barrel drum, the flat rattle and dancers inside; a parade in the morning, food stalls in the afternoon, one quiet walker before and after sunrise
//
// One main day, nothing before or after.
//   small hours, dawn  one person walks over the cards, stops and walks on
//                      (the show's own; no custom is given for these hours).
//   morning            a parade over the cards: two drummers lead, players
//                      of the flat rattle and a few people follow.
//   afternoon          food stalls with dishes on a card, people tasting.
//   dusk, night        the kabar, on one card: a ring of people (the far
//                      side of it higher, the near side seen from behind),
//                      in it the barrel drum on its side on a low stand with
//                      its seated player, the flat rattle shaken from side
//                      to side and dancers. The singer sings, then the whole
//                      ring answers. A narrow card has fewer people.
// The day is a memorial and a feast: nothing is played for laughs, nothing
// of the history is drawn, only the public gathering of today. No flag, no
// drink, no rite. People are drawn one by one in ordinary summer dress, of
// several skin tones and ages.
// Weather: in rain and storms umbrellas over the ring and the walkers with
// free hands (musicians and dancers stay bare-headed); snow on heads and on
// the drum; dark glasses in the heat; breath in a frost; a steady glow at
// night and in fog; in the wind the stall awnings flutter.

// ---- palette
const KF_PAL = {
  ...PAL,
  x: "#c98d62", z: "#a96e48", m: "#865438", q: "#66402c", // skins (with s)
  R: "#c0503f", T: "#2a8c82", Y: "#e8b23c", C: "#efe3c2", B: "#3f6ea8", G: "#5d8a4a", V: "#9a6aa8", O: "#d9783a", N: "#33415f", K: "#45424a", W: "#f4f4f0", P: "#d77f8f",
  H: "#2e2a2a", h: "#9a958f", // hair: dark, grey
  c: "#e9ce8f", i: "#b8904c", // cane: light and shade
  f: "#e4d3b0", // ox skin
};
const SKINS = ["s", "x", "z", "m", "q"];

// ---- the people: drawn one by one, 11 × 19 (x the skin, H hair, J top, T
// skirt or trousers, L legs, S shoes)
const HEAD = {
  short: ["....HHH....", "...HHHHH...", "...HxxxH...", "...xkxkx...", "...xxxxx...", "....xxx...."],
  long: ["....HHH....", "...HHHHH...", "..HHxxxHH..", "..HxkxkxH..", "..HxxxxxH..", "..H.xxx.H.."],
  bun: ["....HH.....", "...HHHHH...", "...HxxxH...", "...xkxkx...", "...xxxxx...", "....xxx...."],
  hat: ["...lllll...", "...lllll...", ".lllllllll.", "...xkxkx...", "...xxxxx...", "....xxx...."],
};
const BACKHEAD = {
  short: ["....HHH....", "...HHHHH...", "...HHHHH...", "...HHHHH...", "...xHHHx...", "....xxx...."],
  long: ["....HHH....", "...HHHHH...", "..HHHHHHH..", "..HHHHHHH..", "..HHHHHHH..", "..H.HHH.H.."],
  bun: ["....HH.....", "...HHHHH...", "...HHHHH...", "...HHHHH...", "...xxxxx...", "....xxx...."],
  hat: ["...lllll...", "...lllll...", ".lllllllll.", "...HHHHH...", "...xHHHx...", "....xxx...."],
};
// torso rows 6–10 by arms
const ARMS = {
  down: ["..JJJJJJJ..", ".JJJJJJJJJ.", ".J.JJJJJ.J.", ".x.JJJJJ.x.", ".x.JJJJJ.x."],
  clap: ["..JJJJJJJ..", ".JJJJJJJJJ.", ".JJJJxJJJJ.", "..xxxxxxx..", "...JJJJJ..."],
  out: ["..JJJJJJJ..", "JJJJJJJJJJJ", "x..JJJJJ..x", "...JJJJJ...", "...JJJJJ..."],
  swayL: ["xJJJJJJJJ..", ".JJJJJJJJJ.", "...JJJJJ.J.", "...JJJJJ..x", "...JJJJJ..."],
  swayR: ["..JJJJJJJJx", ".JJJJJJJJJ.", ".J.JJJJJ...", "x..JJJJJ...", "...JJJJJ..."],
};
// The answer: both hands lifted beside the head, open (rows 3–10).
// The call: one arm out (rows 0–5, 6–10).
const ANSWER = ["x.........x", "J.........J", ".J.......J.", ".JJJJJJJJJ.", "..JJJJJJJ..", "...JJJJJ...", "...JJJJJ...", "...JJJJJ..."];
const CALLING = ["..........x", ".........xJ", ".........J.", ".........J.", "........JJ.", "........J..", "..JJJJJJJ..", ".JJJJJJJ...", ".J.JJJJJ...", ".x.JJJJJ...", ".x.JJJJJ..."];
const LOWER = {
  trousers: ["...TTTTT...", "...TTTTT...", "...TT.TT...", "...TT.TT...", "...TT.TT...", "...TT.TT...", "...TT.TT...", "..SSS.SSS.."],
  shorts: ["...TTTTT...", "...TTTTT...", "...TT.TT...", "...TT.TT...", "...xx.xx...", "...xx.xx...", "...xx.xx...", "..SSS.SSS.."],
  dress: ["...TTTTT...", "...TTTTT...", "..TTTTTTT..", "..TTTTTTT..", "..TTTTTTT..", "...xx.xx...", "...xx.xx...", "..SS...SS.."],
};
const STEPS = {
  a: ["...TT.TT...", "..TT...TT..", "..LL...LL..", ".LL.....LL.", ".SS.....SS."],
  b: ["...TT.TT...", "...TT.TT...", "...LL.LL...", "...LL.LL...", "..SSS.SSS.."],
  tuck: ["...TT.TT...", "..TT...TT..", "..SS...SS..", "...........", "..........."],
  splay: ["...TT.TT...", "..TT...TT..", ".LL.....LL.", "LL.......LL", "SS.......SS"],
};
const FLARE = { L: ["..TTTTTTT..", ".TTTTTTT...", ".TTTTTTT...", "..xx.xx....", ".xx...xx...", ".SS....SS.."], R: ["..TTTTTTT..", "...TTTTTTT.", "...TTTTTTT.", "....xx.xx..", "...xx...xx.", "..SS....SS."] };
const over = (f, at, rows) => f.map((r, y) => (y < at || y >= at + rows.length ? r : [...r].map((ch, x) => rows[y - at][x]).join("")));
const merge = (f, at, rows) => f.map((r, y) => (y < at || y >= at + rows.length ? r : [...r].map((ch, x) => (rows[y - at][x] !== "." ? rows[y - at][x] : ch)).join("")));
function body(head, lower) { return [...head, ...ARMS.down, ...LOWER[lower]]; }
// The ring: 0 standing, 1 clapping, 2 answering (hands lifted, mouth open), 3 singing (mouth open), 4 the call (one arm out).
function ringFrames(who, back) {
  const head = (back ? BACKHEAD : HEAD)[who.hair], f = body(head, who.lower);
  const mouth = (g) => (back ? g : over(g, 4, [who.hair === "long" ? "..HxxkxxH.." : "...xxkxx..."]));
  const raised = over(merge(f, 3, ANSWER.slice(0, 3)), 6, ANSWER.slice(3));
  const call = over(merge(f, 0, CALLING.slice(0, 6)), 6, CALLING.slice(6));
  return [f, over(f, 6, ARMS.clap), mouth(raised), mouth(f), mouth(call)];
}
// A dancer's four steps: hips and arms to one side, up, to the other, up.
function danceFrames(who) {
  const f = body(HEAD[who.hair], "dress");
  const step = (arms, legs) => over(over(f, 6, ARMS[arms]), 13, legs);
  return [step("swayL", FLARE.L), over(f, 6, ARMS.out), step("swayR", FLARE.R), over(f, 6, ARMS.out)];
}
// Walkers: 0–3 walk, 4 jump, 5 slip, 6 stand, 7–8 clapping on the spot.
function walkFrames(who) {
  const f = body(HEAD[who.hair], "trousers");
  const g = (k) => [...f.slice(0, 13), ...STEPS[k], "..........."].slice(0, 19).map((r) => r.replace(/L/g, who.lower === "trousers" ? "T" : "x"));
  const stand = [...f.slice(0, 11), ...LOWER[who.lower === "shorts" ? "shorts" : "trousers"]];
  return [g("a"), g("b"), g("a"), g("b"), g("tuck"), g("splay"), stand, over(stand, 6, ARMS.clap), stand];
}
// A child is shorter: four rows of the figure left out, the feet on the same line.
const child = (f) => [...blank(11, 4), ...f.filter((r, y) => ![8, 11, 14, 16].includes(y))];
const dress = (frames, p) => tint(frames, { H: p.grey ? "h" : "H", J: p.top, T: p.bottom, L: p.bottom, S: "a" }, "").map((f) => f.map((r) => r.replace(/x/g, p.skin)));

// The people of the day: hair, clothes, skin, age. Each one a different
// person; the skin tones are spread over every role.
const PEOPLE = [
  { hair: "short", lower: "trousers", top: "C", bottom: "N", skin: "m" },
  { hair: "long", lower: "dress", top: "R", bottom: "R", skin: "x" },
  { hair: "hat", lower: "shorts", top: "T", bottom: "K", skin: "q" },
  { hair: "bun", lower: "dress", top: "Y", bottom: "Y", skin: "z", grey: true },
  { hair: "short", lower: "shorts", top: "B", bottom: "C", skin: "s" },
  { hair: "long", lower: "trousers", top: "G", bottom: "N", skin: "q" },
  { hair: "short", lower: "trousers", top: "O", bottom: "K", skin: "x", grey: true },
  { hair: "bun", lower: "dress", top: "V", bottom: "V", skin: "m" },
  { hair: "short", lower: "shorts", top: "Y", bottom: "B", skin: "z", child: true },
  { hair: "long", lower: "dress", top: "T", bottom: "T", skin: "s" },
  { hair: "long", lower: "dress", top: "W", bottom: "P", skin: "m", child: true },
  { hair: "short", lower: "trousers", top: "R", bottom: "K", skin: "z" },
];
const figure = (i, make) => { const p = PEOPLE[i], f = dress(make(p), p); return p.child ? f.map(child) : f; };

// ---- the barrel drum on its side on a low stand, 18 × 13: the skin end on
// the left, nailed round; staves and hoops. Two frames: still, and the skin
// giving under a hand.
function drumFrame(hit) {
  const g = grid(18, 13), [P, H, V] = pen(g);
  for (let y = 0; y <= 9; y++) { const inset = y === 0 || y === 9 ? 2 : y === 1 || y === 8 ? 1 : 0; H(2, 17 - inset, y, y % 3 === 0 ? "l" : "b"); }
  for (const x of [7, 14]) V(x, 0, 9, "k");
  // the skin end: an upright oval, its rim nailed
  for (let y = 0; y <= 9; y++) { const inset = y === 0 || y === 9 ? 2 : y === 1 || y === 8 ? 1 : 0; H(inset, 5 - inset, y, "f"); }
  for (const [x, y] of [[2, 0], [3, 0], [1, 1], [4, 1], [0, 3], [5, 3], [0, 6], [5, 6], [1, 8], [4, 8], [2, 9], [3, 9]]) P(x, y, "a");
  if (hit) { P(2 + (hit > 1), 4, "i"); P(2 + (hit > 1), 5, "i"); }
  // the stand: two low trestles
  for (const x of [4, 13]) { H(x, x + 2, 10, "a"); P(x, 11, "a"); P(x + 2, 11, "a"); P(x - 1, 12, "a"); P(x + 3, 12, "a"); }
  return out(g);
}
const DRUM = [drumFrame(0), drumFrame(1), drumFrame(2)];
// Its player, seated on a low seat facing the skin, 13 × 17: both hands at
// the drum's end. Frames: 0 both hands up, 1 one hand on the skin, 2 the other.
const SEATED = ["....HHH......", "...HHHHH.....", "...HHxxx.....", "...HHxkx.....", "...HHxxx.....", ".....xx......", "....JJJJ.....", "...JJJJJ.....", "...JJJJJ.....", "...JJJJ......", "...JJJJ......", "...TTTTTTT...", "...TTTTTTTT..", "..aaaa..TT...", "..a..a..TT...", "..a..a..TT...", "..a..a..SSS.."];
const HANDS = [
  [["JJJJxx.", 6, 6], ["JJJJxx.", 5, 8]],
  [["JJJ....", 6, 7], ["..JJJJxx", 5, 8]],
  [["JJJJxx.", 6, 6], ["JJJ....", 5, 9]],
];
function drummerFrame(k) {
  let f = SEATED;
  if (k === 0) f = stamp(stamp(f, ["JJJJJxx"], 6, 6), ["JJJJJxx"], 6, 8);
  if (k === 1) f = stamp(stamp(f, ["JJ.....", ".JJJJxx"], 6, 8), ["JJJJJxx"], 6, 6);
  if (k === 2) f = stamp(stamp(f, ["JJ.....", ".JJJJxx"], 6, 6), ["JJJJJxx"], 6, 9);
  return f;
}
const DRUMMER = [0, 1, 2].map(drummerFrame);

// ---- the flat rattle, 16 × 7: cane stems side by side, tied across.
const RATTLE = ["iiiiiiiiiiiiiiii", "iccaccccccccacci", "iiiaiiiiiiiiaiii", "iccaccccccccacci", "iiiaiiiiiiiiaiii", "iccaccccccccacci", "iiiiiiiiiiiiiiii"];
// A player holding it lengthwise in both hands, 20 × 19: frames 0 to the
// left, 1 in the middle, 2 to the right.
const widen = (f) => f.map((r) => "....." + r.slice(0, 11) + "....");
function rattleHold(f, k) {
  const dx = k * 2;
  let g = over(widen(f), 6, ["..JJJJJJJ..", ".JJJJJJJJJ.", "...JJJJJ...", "...JJJJJ...", "...JJJJJ..."].map((r) => "....." + r + "...."));
  g = stamp(g, RATTLE, 2 + dx, 7);
  g = stamp(g, ["x", "x", "x"], 1 + dx, 9); // the hands at its two ends
  g = stamp(g, ["x", "x", "x"], 18 + dx, 9);
  return g;
}
const rattleFrames = (who) => { const f = body(HEAD[who.hair], who.lower); return [-1, 0, 1].map((k) => rattleHold(f, k)); };
// The same, walking: 0–3 walk, 4 jump, 5 slip, 6–8 standing (left, right, middle).
function rattleWalk(who) {
  const w = walkFrames(who), shake = [-1, 0, 1, 0, 0, 0, 0, -1, 1];
  return w.map((f, i) => rattleHold(f, shake[i]));
}
// A drummer of the parade: a plain drum on a strap, struck with both hands.
// Same frames as a walker; the hands take turns.
const STRAP = [".ffffff.", "ffffffff", "kkkkkkkk", "lbllllbl", "bkbbbbkb", "lbllllbl", ".kkkkkk."];
function drumWalk(who) {
  const w = walkFrames(who);
  return w.map((f, i) => {
    let g = over(f, 6, ["..JJJJJJJ..", ".JJJJJJJJJ.", ".J.JJJJJ.J.", ".J.......J.", "..........."]);
    g = stamp(g, STRAP, 2, 10);
    const hand = [1, 0, 2, 0, 1, 2, 0, 1, 2][i];
    g = stamp(g, ["x"], 2, hand === 1 ? 9 : 8);
    g = stamp(g, ["x"], 8, hand === 2 ? 9 : 8);
    g = stamp(g, ["a"], 4, 7); g = stamp(g, ["a"], 6, 7);
    return g;
  });
}

// ---- the stall, 26 × 30: two posts and a striped awning (two frames: still,
// stirred by the wind); its table with three dishes is drawn in front of the
// cook. 26 × 11.
function awning(f) {
  const g = grid(26, 30), [P, H, V] = pen(g);
  for (const x of [1, 24]) V(x, 5, 29, "a");
  for (let x = 0; x < 26; x++) { const ch = (x >> 2) % 2 ? "C" : "T"; V(x, x < 2 || x > 23 ? 2 : 0, 4, ch); if ((x + f * 2) % 4 < 2) P(x, 5, ch); }
  return out(g);
}
const AWNING = [awning(0), awning(1)];
const TABLE = (() => {
  const g = grid(26, 11), [, H, V] = pen(g);
  for (const [x, ch] of [[2, "n"], [10, "R"], [18, "G"]]) { H(x + 1, x + 4, 0, ch); H(x, x + 5, 1, ch); H(x, x + 5, 2, "K"); H(x + 1, x + 4, 3, "K"); }
  H(0, 25, 4, "l"); H(0, 25, 5, "b");
  for (let x = 1; x <= 24; x++) V(x, 6, 8, x % 6 < 3 ? "Y" : "O");
  V(2, 9, 10, "a"); V(23, 9, 10, "a");
  return out(g);
})();
// People who taste: a bowl in one hand. Frames: 0 holding it, 1 a spoonful to the mouth, 2 a nod.
function tasterFrames(who) {
  const f = body(HEAD[who.hair], who.lower);
  const hold = stamp(over(f, 6, ["..JJJJJJJ..", ".JJJJJJJJJ.", ".J.JJJJJ.J.", ".J.JJJJJ.J.", "..xJJJJJx.."]), [".rrr.", "nnnnn", ".nnn."], 3, 9);
  const lift = stamp(over(hold, 6, ["..JJJJJJJ..", ".JJJJJJJJJ.", ".J.JJJJJxJ.", ".J.JJJJJ...", "..xJJJJJ..."]), ["a", "a"], 7, 4);
  return [hold, lift, over(hold, 4, ["...xxxxx..."])];
}
const NOTE = ["..kkk", "..k.k", "..k..", "..k..", "kkk..", "kkk.."];

// ---- the art: one sheet per person and role
const RING_AT = [0, 1, 2, 3, 4, 5, 6, 8]; // who stands in the ring (by PEOPLE)
const FRONT_AT = [7, 11]; // who is seen from behind
const A = (frames, o = {}) => ({ frames, pal: KF_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const shadesFor = (frames) => shadesOn(frames, frames.map((f) => { const y = f.findIndex((r) => /[^.]k|k[^.]/.test(r)); return y < 0 ? null : [3, 7, y]; }));
const ART = {};
const WARDROBE = {}; // sprite name → its frames (for the snow and shades strips)
function add(name, frames, shades) {
  WARDROBE[name] = frames;
  ART[name] = A(frames);
  ART[`${name}Snow`] = strip(snowTop(frames, { rel: true, maxRow: 3 }));
  if (shades) ART[`${name}Shades`] = strip(shades);
}
// Dark glasses on a figure that faces us: a line over its eyes, frame by
// frame (the eye row found by the skin around the two eyes).
const eyes = (p, frames) => {
  const look = `${p.skin}k${p.skin}k${p.skin}`;
  return frames.map((f) => {
    const g = grid(f[0].length + 2, f.length + 2), y = f.findIndex((r) => r.includes(look));
    if (y >= 0) { const x = f[y].indexOf(look); hl(g, x + 1, x + 5, y + 1, "k"); }
    return g.map((r) => r.join(""));
  });
};
for (const i of RING_AT) { const f = figure(i, (p) => ringFrames(p, false)); add(`ring${i}`, f, eyes(PEOPLE[i], f)); }
for (const i of FRONT_AT) add(`rear${i}`, figure(i, (p) => ringFrames(p, true)));
for (const i of [1, 9]) { const f = figure(i, danceFrames); add(`dance${i}`, f, eyes(PEOPLE[i], f)); }
{ const f = dress(rattleFrames(PEOPLE[4]), PEOPLE[4]); add("rattle", f, eyes(PEOPLE[4], f)); }
add("drummer", dress(DRUMMER, PEOPLE[2]));
add("drum", DRUM);
for (const [name, i] of [["walkA", 0], ["walkB", 9], ["walkC", 6], ["walkD", 7]]) { const f = figure(i, walkFrames); add(name, f, eyes(PEOPLE[i], f)); }
for (const [name, i] of [["tamA", 5], ["tamB", 11]]) { const f = dress(drumWalk(PEOPLE[i]), PEOPLE[i]); add(name, f, eyes(PEOPLE[i], f)); }
for (const [name, i] of [["shakeA", 1], ["shakeB", 4]]) { const f = dress(rattleWalk(PEOPLE[i]), PEOPLE[i]); add(name, f, eyes(PEOPLE[i], f)); }
for (const i of [3, 6]) { const f = figure(i, (p) => ringFrames(p, false)); add(`cook${i}`, f, eyes(PEOPLE[i], f)); }
for (const i of [0, 7, 10]) { const f = figure(i, tasterFrames); add(`taste${i}`, f, eyes(PEOPLE[i], f)); }
ART.awning = A(AWNING);
ART.awningSnow = strip(snowTop(AWNING, { maxRow: 3 }));
ART.table = A([TABLE]);
ART.note = { frames: [NOTE], pal: { ...PAL, o: PAL.w } };
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
// The scene per cell (small hours, dawn, morning, afternoon, dusk, night).
const SCENES = Object.freeze(["quiet", "quiet", "parade", "stalls", "kabar", "kabar"]);
function plan(ctx) {
  const c = ctx || {}, f = c.family, wild = WILD(f), wet = f === "rain" || f === "storm";
  return {
    scene: SCENES[cell(c)],
    wind: windOf(c),
    stop: !wild,
    umbrella: wet,
    speed: f === "storm" || f === "exceptional" ? 60 : 38,
  };
}
const sceneOf = (ctx) => plan(ctx).scene;
// The parade's order (the drummers first): [kind, sprite].
const paradeCast = (narrow) => (narrow
  ? [["drummer", "tamA"], ["rattle", "shakeA"], ["walker", "walkB"]]
  : [["drummer", "tamA"], ["drummer", "tamB"], ["rattle", "shakeA"], ["rattle", "shakeB"], ["walker", "walkB"], ["walker", "walkC"]]);
// The kabar's box and who stands where: x the centre (px), d the height of
// the feet above the box's floor (the far side of the ring is higher), drawn
// from the far side to the near.
function kabarLayout(narrow) {
  const at = (role, sp, x, d, o = {}) => ({ role, sp, x, d, ...o });
  const list = narrow ? [
    at("ring", "ring0", 30, 25), at("singer", "ring1", 77, 31), at("ring", "ring5", 134, 27),
    at("ring", "ring3", 14, 14), at("ring", "ring2", 153, 15, { flip: true }),
    at("drummer", "drummer", 37, 7), at("drum", "drum", 63, 7),
    at("dancer", "dance9", 93, 3), at("rattle", "rattle", 123, 11),
    at("front", "rear7", 15, 0), at("front", "rear11", 152, 0),
  ] : [
    at("ring", "ring0", 44, 27), at("ring", "ring4", 76, 31), at("singer", "ring1", 114, 33), at("ring", "ring8", 152, 31), at("ring", "ring5", 186, 27),
    at("ring", "ring3", 16, 15), at("ring", "ring6", 212, 16, { flip: true }),
    at("drummer", "drummer", 52, 8), at("drum", "drum", 80, 8),
    at("dancer", "dance9", 115, 7), at("dancer", "dance1", 142, 2), at("rattle", "rattle", 177, 10),
    at("front", "rear7", 24, 0), at("front", "rear11", 208, 0),
  ];
  return { w: narrow ? 166 : 228, h: narrow ? 78 : 82, list: list.sort((a, b) => b.d - a.d) };
}
// The stalls: the box, the stalls' centres and who tastes where.
function stallLayout(narrow) {
  return narrow
    ? { w: 150, h: 66, stalls: [{ x: 66, cook: "cook3" }], tasters: [{ sp: "taste0", x: 20 }, { sp: "taste7", x: 120, flip: true }] }
    : { w: 214, h: 66, stalls: [{ x: 60, cook: "cook3" }, { x: 154, cook: "cook6" }], tasters: [{ sp: "taste0", x: 17 }, { sp: "taste10", x: 108 }, { sp: "taste7", x: 198, flip: true }] };
}
const isNarrow = (screen, cardWidth) => screen < 600 || cardWidth < 240;

// ---- the decorations: one card, one box, every figure its own picture
// Frame f of a figure: its body and the strips it wears.
function pose(el, f) {
  if (!el) return;
  const w = parseFloat(el.style.width);
  for (const img of el.firstChild.children) img.style.transform = `translateX(${-f * w}px)`;
}
const figEl = (box, k) => box.el.querySelector(`[data-k="${k}"]`);
// One figure in a box: its picture at centre x, feet on floor - d, with what
// the weather puts on it.
function figHtml(S, k, it, sp, look, floor, o = {}) {
  const x = it.x - sp.w / 2, y = floor - it.d - sp.h;
  let h = frameHtml(sp, o.frame || 0, x, y, { attrs: `data-k="${k}" data-role="${it.role}"`, flip: it.flip });
  const extra = look.acc === "snow" ? S[`${it.sp}Snow`] : look.acc === "shades" ? S[`${it.sp}Shades`] : null;
  if (extra) h = h.replace(/<\/div><\/div>$/, `${imgHtml(extra, 0, 0, { attrs: `data-look="${look.acc}"`, style: `transform:translateX(${-(o.frame || 0) * sp.w}px)` })}</div></div>`);
  return h;
}
const umbrellaHtml = (x, y) => imgHtml(sharedArt().umbrella, x, y, { attrs: 'data-look="umbrella"' });
// The frame each figure rests in between sequences.
const REST = { drummer: 1, rattle: 1 };
function drawKabar(box) {
  const S = sprites(), d = box.data, L = d.layout, look = LOOKS.of(box.ctx), floor = box.h, left = Math.round((box.w - L.w) / 2);
  let h = "";
  // the dancing floor: the ground inside the ring
  h += `<div data-floor style="position:absolute;left:${left + 12}px;top:${floor - 30}px;width:${L.w - 24}px;height:28px;border-radius:50%;background:rgba(190,140,80,.34);border:2px solid rgba(120,82,44,.5);box-sizing:border-box"></div>`;
  if (look.glow) h += [0.3, 0.7].map((q) => steadyGlowHtml(64, left + L.w * q, floor - 30, { opacity: 0.75, attrs: "data-glow" })).join("");
  L.list.forEach((it, k) => {
    const sp = S[it.sp], at = { ...it, x: left + it.x };
    h += figHtml(S, k, at, sp, look, floor, { frame: d.frames[k] || 0 });
    if (look.acc === "umbrella" && (it.role === "ring" || it.role === "front")) h += umbrellaHtml(at.x - 17 + (it.flip ? -5 : 5), floor - it.d - sp.h - 13);
  });
  box.el.innerHTML = h;
}
function drawStalls(box) {
  const S = sprites(), d = box.data, L = d.layout, look = LOOKS.of(box.ctx), floor = box.h, left = Math.round((box.w - L.w) / 2);
  let h = "";
  if (look.glow) h += L.stalls.map((s) => steadyGlowHtml(56, left + s.x, floor - 36, { opacity: 0.75, attrs: "data-glow" })).join("");
  L.stalls.forEach((s, i) => {
    const aw = S.awning, x = left + s.x - aw.w / 2;
    h += frameHtml(aw, d.flap, x, floor - aw.h, { attrs: "data-awning" });
    if (look.acc === "snow") h += frameHtml(S.awningSnow, 0, x, floor - aw.h, {});
    h += figHtml(S, `c${i}`, { role: "cook", sp: s.cook, x: left + s.x, d: 4 }, S[s.cook], look.acc === "snow" ? { ...look, acc: null } : look, floor);
    h += frameHtml(S.table, 0, left + s.x - S.table.w / 2, floor - S.table.h, { attrs: "data-table" });
  });
  L.tasters.forEach((t, i) => {
    const sp = S[t.sp], at = { role: "taster", sp: t.sp, x: left + t.x, d: 0, flip: t.flip };
    h += figHtml(S, i, at, sp, look, floor, { frame: d.frames[i] || 0 });
    if (look.acc === "umbrella") h += umbrellaHtml(at.x - 17 + (t.flip ? -7 : 7), floor - sp.h - 13);
  });
  box.el.innerHTML = h;
}
// The card for a scene (layoutOf(narrow): its box): the one where the least
// is drawn over above it (a wide card first when that is equal).
function sceneCard(run, layoutOf) {
  const cards = DECOR.forDecor(run.owner).filter((c) => c.width >= 160 && c.top >= 0 && c.top < innerHeight * 0.8);
  const need = (c) => { const L = layoutOf(isNarrow(innerWidth, c.width)); return { w: Math.min(L.w, c.width - 6), up: L.h - 3 }; };
  const cost = new Map(cards.map((c) => [c, blankCost(c, spotNeed(need(c)))]));
  return blankFirst(cards.sort((p, q) => cost.get(p) - cost.get(q) || q.width - p.width), cards.length ? need(cards[0]) : null)[0] || null;
}
// The decoration of a scene (one a window, made again when the weather's
// look changes) → it, or null without a card.
function sceneDecor(X, name, layoutOf, draw) {
  const { run, ctx, W } = X, key = `${name}:${LOOKS.of(ctx).acc}:${LOOKS.of(ctx).glow}`;
  if (propLive(W.decor) && W.key === key) return W.decor;
  const old = W.decor;
  W.decor = null;
  if (propLive(old)) DECOR.retire(old);
  const card = sceneCard(run, layoutOf);
  if (!card) return null;
  const layout = layoutOf(isNarrow(innerWidth, card.width)), w = Math.min(layout.w, card.width - 6);
  W.key = key;
  return (W.decor = run.decorate({
    id: `kf-${name}`, zone: "centre-top", at: 0.5, w, h: layout.h, inset: 3, sink: 3, reach: 14,
    data: { el: card.el, layout, frames: layout.list ? layout.list.map((it) => REST[it.role] || 0) : [], flap: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw, grow: (box) => fadeIn(box, 800),
  }));
}
// Set figure k of the decoration (kept for redraws).
function setFig(d, k, f) {
  if (!d || d.dead || d.data.frames[k] === f) return;
  d.data.frames[k] = f;
  for (const box of boxesOf(d)) pose(figEl(box, k), f);
}
// A note rising over figure k.
function note(X, d, k) {
  for (const box of boxesOf(d)) {
    const el = figEl(box, k);
    if (el) rise(X.run, box.el, sprites().note, parseFloat(el.style.left) + parseFloat(el.style.width) / 2 + 8, parseFloat(el.style.top) + 4, { up: 14, ms: 1200 });
  }
}
function breaths(X, d, keys) {
  for (const box of boxesOf(d)) for (const k of keys) {
    const el = figEl(box, k);
    if (el) breath(X.run, box.x + parseFloat(el.style.left) + parseFloat(el.style.width) / 2 + 6, box.y + parseFloat(el.style.top) + 12, { parent: d.g });
  }
}

// ---- the kabar: the singer's line, then everyone's answer
const TICK = 420;
async function kabar(X) {
  const { run, ctx, P } = X, d = sceneDecor(X, "kabar", kabarLayout, drawKabar);
  if (!d) return quiet(X);
  const list = d.data.layout.list, keys = (role) => list.map((it, k) => (it.role === role ? k : -1)).filter((k) => k >= 0);
  const singer = keys("singer")[0], ring = [...keys("ring"), ...keys("front")], dancers = keys("dancer"), drummer = keys("drummer")[0], drum = keys("drum")[0], rattle = keys("rattle")[0];
  const look = LOOKS.of(ctx);
  for (let t = 0; t < 40; t++) {
    const phrase = t % 8, call = phrase < 4, slow = P.umbrella || !P.stop;
    setFig(d, drummer, 1 + (t % 2));
    setFig(d, drum, 1 + (t % 2));
    setFig(d, rattle, t % 2 ? 2 : 0);
    dancers.forEach((k, i) => setFig(d, k, (Math.floor(t / (slow ? 2 : 1)) + i * 2) % 4));
    setFig(d, singer, call ? 4 : 0);
    ring.forEach((k, i) => {
      // with an umbrella in hand nobody claps or raises both arms: they sing
      if (look.acc === "umbrella") setFig(d, k, !call && list[k].role === "ring" ? 3 : 0);
      else setFig(d, k, call ? (t + i) % 2 : 2);
    });
    if (phrase === 5) for (const box of boxesOf(d)) for (const k of ring) { const el = figEl(box, k); if (el) run.fx(el, [{ translate: "0 0" }, { translate: "0 -3px" }, { translate: "0 0" }], { duration: 420 }); }
    if (phrase === 1 || phrase === 3) note(X, d, singer);
    if (phrase === 4 || phrase === 6) for (const k of keys("ring").filter((q, i) => (i + (phrase > 4)) % 2 === 0)) note(X, d, k);
    if (look.breath && phrase === 4) breaths(X, d, [singer, ...keys("ring")]);
    if (!(await run.sleep(TICK))) return false;
    if (d.dead) return true;
  }
  return true;
}

// ---- the stalls
async function stalls(X) {
  const { run, P } = X, d = sceneDecor(X, "stalls", stallLayout, drawStalls);
  if (!d) return quiet(X);
  const n = d.data.layout.tasters.length, flutter = P.wind >= 2 ? 1 : 0;
  for (let t = 0; t < 28; t++) {
    for (let i = 0; i < n; i++) setFig(d, i, [0, 1, 1, 0, 2, 0, 0][(t + i * 2) % 7]);
    if (flutter || t % 6 === 0) {
      d.data.flap = flutter ? t % 2 : 0;
      for (const box of boxesOf(d)) box.el.querySelectorAll("[data-awning]").forEach((el) => setFrame(el, sprites().awning, d.data.flap));
    }
    if (LOOKS.of(X.ctx).breath && t % 5 === 2) breaths(X, d, ["c0", "c1", 0, 1, 2]);
    if (!(await run.sleep(550))) return false;
    if (d.dead) return true;
  }
  return true;
}

// ---- the walkers
function walker(X, C, kind, name, umbrella) {
  const { run, S, look } = X;
  return C.actor(S[name], kind, {
    dress: (el) => LOOKS.dress(run, el, look, {
      umbrella: umbrella ? [name.startsWith("shake") ? 12 : 2, -14] : null,
      strips: { snow: S[`${name}Snow`], shades: S[`${name}Shades`] }, glow: 60, mouth: [4, 10],
    }),
  });
}
const speeds = (look, v) => ({ speed: v * (look.hurry ? LOOKS.HURRY : 1), cycle: look.hurry ? 340 : 520 });
async function parade(X) {
  const { run, P, side, phone, look } = X, cast = paradeCast(phone);
  const legs = routeVia(run, { side, room: 56, max: 3 });
  return castPass(run, { side, legs, ...speeds(look, P.speed) }, async (C) => {
    const M = cast.map(([kind, name]) => ({ kind, a: walker(X, C, kind, name, kind === "walker") }));
    const stops = [];
    if (P.stop) {
      const g = legs ? Math.min(1, legs.length - 1) : 0, L = legs && legs[g];
      // they stop, strike and shake on the spot, then move off
      stops.push({ leg: g, x: L ? onLeg(L, L.x0 + legDir(L) * Math.abs(L.x1 - L.x0) * 0.8) : innerWidth * 0.6, action: () => C.hold(M.map((m) => [m.a, m.kind === "walker" ? (look.acc === "umbrella" ? 6 : [7, 8]) : [7, 8]]), 2600, 380) });
    }
    await groupPass(C, legs, M, {
      side, gap: phone ? 44 : 48, stops, stand: 6,
      slip: look.slip && { leg: 0, frame: 5, who: (m) => m.kind === "walker" },
    });
  });
}
// One person, unhurried: across the cards with one pause.
async function quiet(X) {
  const { run, P, side, look } = X;
  const legs = routeVia(run, { side, room: 56, max: 3 });
  return castPass(run, { side, legs, ...speeds(look, P.speed) }, async (C) => {
    const M = [{ a: walker(X, C, "walker", "walkA", true) }];
    const g = legs ? Math.min(1, legs.length - 1) : 0, L = legs && legs[g];
    const stops = P.stop ? [{ leg: g, x: L ? onLeg(L, (L.x0 + L.x1) / 2) : innerWidth / 2, action: () => C.wait(2600) }] : [];
    await groupPass(C, legs, M, { side, stops, stand: 6, slip: look.slip && { leg: 0, frame: 5 } });
  });
}

// ---- one sequence
const PLAY_OF = { quiet, parade, stalls, kabar };
async function play(run, ctx) {
  const S = sprites(), W = run.kf || (run.kf = { step: 0 });
  const side = W.step++ % 2 ? -1 : 1, P = plan(ctx);
  const X = { run, S, ctx, P, W, side, phone: innerWidth < 600, look: LOOKS.of(ctx) };
  if (!(await run.settle(1500))) return;
  // a scene left from another time of day goes
  if (propLive(W.decor) && !W.key.startsWith(`${P.scene}:`)) { DECOR.retire(W.decor); W.decor = null; }
  await PLAY_OF[P.scene](X);
  await run.sleep(P.scene === "kabar" || P.scene === "stalls" ? 200 : 1200 + Math.random() * 800);
}

defineSeason({
  id: "fet-kaf-fr",
  name: "Fèt Kaf",
  aka: ["20 désanm", "Fête réunionnaise de la liberté"],
  since: "0.3.4",
  cultures: ["france"],
  region: "La Réunion",
  date: DATE.fixed(12, 20),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the kabar", id: "kf-kabar", min: 1 },
  },
  internals: { ART, KF_PAL, SKINS, PEOPLE, SCENES, DRUM, DRUMMER, RATTLE, TABLE, AWNING, sprites, plan, sceneOf, paradeCast, kabarLayout, stallLayout, isNarrow },
});
