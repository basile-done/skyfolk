// st-nicholas-day-us: St. Nick's Day in Wisconsin and Ohio, 6 December with St. Nicholas Eve before it (on the eve two children polish their shoes on the doorstep and, from dusk, set them out with a carrot on the window sill; in the small hours the shoes are full and the carrot is gone, with nobody in view; on the day the children run out to an orange, nuts, candy canes, gold chocolate coins and a ball, eat and play, and take the shoes in at dusk)
//
// One house front on one card: a front door under a small hood, a stone
// step beneath it and a window with a sill. Two children live there, an
// older and a younger one; they come out of the door and go back in, and
// nobody else ever comes. The step stands under the hood, so the shoes stay
// dry and bare of snow in every weather. Every change of the house front
// (the door, the shoes, the carrot, the pane's light) is a cross-fade of one
// layer; the lit pane's glow is steady.
//
// The story, by part and time of day (plan() decides; the unit tests pin it):
//   the eve: the small hours "bare" (a child looks out at the empty step);
//     by day "polish" (the shoes polished on the step, dull to shiny); from
//     dusk "setout" (both pairs set out, the carrot on the sill, a look at
//     the sky), then "wait" (a child peeks at the waiting shoes).
//   the day: the small hours "fill" (a child peeks and goes in; with nobody
//     on screen the shoes cross-fade to full and the carrot fades out), then
//     "peek"; from dawn "find" (the children run out and lift the treats),
//     then "treats" (eaten on the step), in the afternoon "play" (the ball
//     tossed beside the house; under rain, a storm, snow or the exceptional
//     "treats" instead), from dusk "keep" (the shoes taken in).
// The date remembers what was seen (polished, out, filled, found, in), so a
// later window shows the shoes as they are; a window of the 6th with no
// marks finds them full already (the eve may not have played).

// ---- art
const SN_PAL = {
  ...PAL,
  G: "#a9bfa6", h: "#8fa88c", T: "#f1eee4", D: "#2f6b5e", E: "#234f46", K: "#4b4e57", S: "#b9b4a8", Z: "#8f8a80", // siding, its board line, trim, the door and its shade, the hood, the step and its shade
  1: "#6b7a86", 4: "#8e9ca7", 2: "#20243a", 5: "#2e3450", 3: "#f0c069", 6: "#f8dc9a", I: "#a8773d", // panes by day, dark, lit (each with its sheen); the lit doorway
  L: "#5a3520", M: "#7a5a44", B: "#2b2b33", j: "#55555f", // the brown pair and its scuff, the black pair and its scuff
  c: "#f28a1d", C: "#c9650f", Y: "#f4c430", X: "#fff1a8", // an orange and its shade, gold foil and its light
  9: "#5b3a24", 7: "#2f7f86", 8: "#2e3a5c", // the older child: brown hair, teal sweater, navy trousers
  f: "#c9a25a", q: "#d8a93a", x: "#6c7480", // the younger: fair hair, mustard sweater, grey trousers
};

// The children, facing right: A hair, J sweater, P trousers, w socks.
// Frames: walk 0-3, jump 4, slip 5, stand 6, sit 7 (on the step, knees up),
// rub 8 (sitting, a cloth in the hand), reach 9 (bent to the step), up 10
// (one arm high), cheer 11, mouth 12 (a hand at the mouth), sky 13 (head
// back), palm 14 (a hand held out), sitUp 15, sitMouth 16 (both sitting).
const F = { stand: 6, sit: 7, rub: 8, reach: 9, up: 10, cheer: 11, mouth: 12, sky: 13, palm: 14, sitUp: 15, sitMouth: 16 };
// A figure from its top (head to waist, with its arm variants) and its legs.
function figure(T) {
  const top = (k) => fr(T.top, T.arms[k] || {});
  const sit = (k) => [...blank(T.w, T.drop), ...top(k).slice(0, T.h - T.drop - T.sit.length), ...T.sit];
  const stand = (k, legs) => [...top(k), ...legs];
  return [
    stand("base", T.legs[0]), stand("alt", T.legs[1]), stand("base", T.legs[2]), stand("alt", T.legs[3]),
    stand("jump", T.legs[4]), stand("slip", T.legs[5]), stand("base", T.legs[6]),
    sit("knees"), sit("rub"), T.reach, stand("up", T.legs[6]), stand("cheer", T.legs[6]), stand("mouth", T.legs[6]),
    stand("sky", T.legs[6]), stand("palm", T.legs[6]), sit("up"), sit("mouth"),
  ];
}
// The older child, 11 × 16.
const OLDER = figure({
  w: 11, h: 16, drop: 3,
  top: ["...AAAA....", "..AAAAAAA..", "..AAAssss..", "..AAsssks..", "...Assss...", "....ss.....", "...JJJJJ...", "..JJJJJJJ..", "..JJJJJJJ..", "..sJJJJJs..", "...JJJJJ...", "...PPPPP..."],
  arms: {
    alt: { 9: "..JJJJJJs..", 8: "..JJJJJJJ.." }, jump: { 6: ".s.JJJJJ.s.", 7: ".JJJJJJJJJ.", 9: "...JJJJJ..." },
    slip: { 8: "sJJJJJJJJJs", 9: "...JJJJJ..." }, knees: { 9: "..JJJJJJss." }, rub: { 9: "..JJJJJJJnn", 8: "..JJJJJJJ.." },
    up: { 0: "...AAAA..s.", 1: "..AAAAAA.J.", 2: "..AAAssssJ.", 3: "..AAsssks..", 6: "...JJJJJJ..", 9: "..sJJJJJ..." },
    cheer: { 0: "s..AAAA...s", 1: "J.AAAAAAA.J", 2: ".JAAAssssJ.", 3: "..JAssssJ..", 4: "...Assss...", 6: "...JJJJJ...", 9: "...JJJJJ..." },
    mouth: { 4: "...Asssss..", 5: "....ss.Js..", 6: "...JJJJJ...", 9: "..sJJJJJ..." },
    sky: { 0: "..AAAA.....", 1: ".AAAAAss...", 2: ".AAAssks...", 3: ".AAAssss...", 4: "..AAsss...." },
    palm: { 8: "..JJJJJJJss", 9: "..sJJJJJ..." },
  },
  legs: [
    ["..PP...PP..", ".PP.....PP.", ".PP.....PP.", ".ww.....www"], ["....PPP....", "....PP.....", "....PP.....", "....www...."],
    ["...PP..PP..", "...PP...PP.", "..PP....PP.", "..ww....www"], ["....PPP....", ".....PP....", ".....PP....", ".....www..."],
    ["..PP...PP..", "..ww...ww..", "...........", "..........."], [".PP.....PP.", "PP.......PP", "ww.......ww", "..........."],
    ["...PP.PP...", "...PP.PP...", "...PP.PP...", "..www.www.."],
  ],
  sit: ["..PPPPPPPP.", "........PP.", "........www"],
  reach: [
    "...........", "...........", "...........", "...........", ".....AAAA..", "....AAAAAAA", "....AAAssss", "...JAAssssk",
    "..JJJJAssss", "..JJJJJJss.", "..JJJJJJJss", "...JJJJJ...", "...PPPPP...", "..PP...PP..", "..PP...PP..", ".www...www.",
  ],
});
// The younger child, 9 × 13.
const YOUNGER = figure({
  w: 9, h: 13, drop: 2,
  top: ["..AAAA...", ".AAAAAA..", ".AAssss..", ".Asssks..", "..ssss...", "..JJJJ...", ".JJJJJJ..", ".sJJJJs..", "..JJJJ...", "..PPPP..."],
  arms: {
    alt: { 7: ".JJJJJs..", 6: ".JJJJJJ.." }, jump: { 5: "s.JJJJ.s.", 6: ".JJJJJJ..", 7: "..JJJJ..." },
    slip: { 6: "sJJJJJJs.", 7: "..JJJJ..." }, knees: { 7: ".JJJJJss." }, rub: { 7: ".JJJJJJnn", 6: ".JJJJJJ.." },
    up: { 0: "..AAAA.s.", 1: ".AAAAAAJ.", 2: ".AAssssJ.", 5: "..JJJJJ..", 7: ".sJJJJ..." },
    cheer: { 0: "s.AAAA..s", 1: "JAAAAAA.J", 2: ".JAssssJ.", 3: ".Asssks..", 5: "..JJJJ...", 7: "..JJJJ..." },
    mouth: { 3: ".Asssks..", 4: "..ssssJs.", 5: "..JJJJJ..", 7: ".sJJJJ..." },
    sky: { 0: ".AAAA....", 1: "AAAAAss..", 2: "AAAssks..", 3: "AAAssss..", 4: ".ssss...." },
    palm: { 6: ".JJJJJJss", 7: ".sJJJJ..." },
  },
  legs: [
    [".PP..PP..", ".PP...PP.", ".ww...www"], ["...PP....", "...PP....", "...www..."],
    ["..PP.PP..", "..PP..PP.", "..ww..www"], ["...PP....", "....PP...", "....www.."],
    [".PP..PP..", ".ww..ww..", "........."], ["PP....PP.", "ww....ww.", "........."],
    ["..PP.PP..", "..PP.PP..", ".www.www."],
  ],
  sit: [".PPPPPPP.", ".......ww"],
  reach: [
    ".........", ".........", ".........", "....AAAA.", "...AAAAAA", "...AAssss", "..JAsssk.", ".JJJJsss.", ".JJJJJss.", "..JJJJ...", "..PPPP...", ".PP..PP..", ".ww..www.",
  ],
});
const KIDS = { kid: tint(OLDER, { A: "9", J: "7", P: "8" }), tot: tint(YOUNGER, { A: "f", J: "q", P: "x" }) };
// Where the hand is, per kind and pose (art px of the frame): what is held
// shows just above it (up), at the mouth, held out (palm) or in the lap.
const HANDS = {
  kid: { up: [9, 0], sitUp: [9, 3], mouth: [8, 5], sitMouth: [8, 8], palm: [10, 8], lap: [8, 12], carry: [8, 9] },
  tot: { up: [7, 0], sitUp: [7, 2], mouth: [7, 4], sitMouth: [7, 6], palm: [8, 6], lap: [7, 9], carry: [6, 7] },
};

// The house front, 46 × 30 (row 0 kept free for snow on the roof's edge).
// Frames by the pane: 0 day, 1 dark, 2 lit.
const HOUSE_W = 46, HOUSE_H = 30;
const DOOR_AT = [4, 8], SHOES_AT = [16, 18], CARROT_AT = [35, 17], PANE = { x0: 34, x1: 42, y0: 9, y1: 18 };
function house(f) {
  const g = grid(HOUSE_W, HOUSE_H), [P, H, V] = pen(g), [pane, sheen] = [["1", "4"], ["2", "5"], ["3", "6"]][f];
  H(0, 45, 1, "K"); H(0, 45, 2, "K");
  for (let y = 3; y < 28; y++) H(0, 45, y, y % 3 === 2 ? "h" : "G");
  // the hood over the door and the step, on two brackets
  H(1, 31, 4, "K"); H(1, 31, 5, "K"); H(1, 31, 6, "Z"); P(2, 7, "T"); P(30, 7, "T");
  // the door in its trim: panels, a small pane at the top, the knob
  V(3, 8, 27, "T"); V(16, 8, 27, "T"); H(3, 16, 7, "T");
  for (let y = 8; y <= 27; y++) H(4, 15, y, "D");
  for (let y = 10; y <= 12; y++) H(6, 13, y, pane);
  P(7, 10, sheen);
  for (const [y0, y1] of [[15, 19], [22, 26]]) { V(6, y0, y1, "E"); V(13, y0, y1, "E"); H(6, 13, y0, "E"); H(6, 13, y1, "E"); }
  P(13, 18, "y");
  // the window: trim, two by two panes, the sill
  for (let y = 8; y <= 19; y++) H(33, 43, y, "T");
  for (let y = PANE.y0; y <= PANE.y1; y++) for (let x = PANE.x0; x <= PANE.x1; x++) if (x !== 38 && y !== 13) P(x, y, pane);
  [[35, 10], [36, 9], [40, 14]].forEach(([x, y]) => P(x, y, sheen));
  H(32, 44, 20, "T"); H(32, 44, 21, "Z");
  // the step
  H(0, 45, 28, "Z"); H(0, 45, 29, "Z"); H(1, 31, 28, "S");
  return out(g);
}
// The door's leaf as it opens (12 × 20, drawn over the house's own door):
// 0 shut (nothing), 1 ajar (a gap on the hinge side), 2 open (the doorway,
// the leaf edge-on); 3 and 4 the same with a lit room behind.
function door(f) {
  const g = grid(12, 20), [, H] = pen(g), inside = f > 2 ? "I" : "2", k = f > 2 ? f - 2 : f;
  if (k === 1) for (let y = 0; y < 20; y++) H(0, 2, y, inside);
  if (k === 2) for (let y = 0; y < 20; y++) { H(0, 11, y, inside); H(0, 1, y, y % 6 === 3 ? "E" : "D"); }
  return out(g);
}
// Both pairs on the step, 16 × 10, toes right: the big brown pair (x 0-8),
// the small black pair (x 10-15); rows 6-9 the shoes, rows 0-5 what stands
// out of them. 0 dull, 1 shiny, 2 full, 3 what is left once the oranges and
// the ball are taken.
const DULL = 0, SHINY = 1, FULL = 2, REST = 3;
function shoes(f) {
  const g = grid(16, 10), [P, H] = pen(g);
  const big = (x) => { H(x, x + 1, 6, "L"); H(x, x + 3, 7, "L"); H(x, x + 4, 8, "L"); H(x, x + 4, 9, "k"); P(x + 2, 7, "k"); };
  const small = (x) => { H(x, x + 1, 7, "B"); H(x, x + 2, 8, "B"); H(x, x + 2, 9, "k"); };
  if (f >= FULL) { H(5, 6, 5, "Y"); P(13, 6, "Y"); } // in the openings, under the rim
  if (f === FULL) { H(1, 3, 5, "c"); H(11, 12, 6, "c"); }
  big(0); big(4); small(10); small(13);
  if (f === DULL) [[1, 8], [5, 7], [7, 8], [11, 8], [14, 8]].forEach(([x, y]) => P(x, y, y === 8 && x > 9 ? "j" : "M"));
  if (f === SHINY) [[2, 6], [6, 7], [11, 7], [14, 7]].forEach(([x, y]) => P(x, y, "n"));
  if (f >= FULL) {
    if (f === FULL) { H(1, 3, 2, "c"); H(0, 3, 3, "c"); H(0, 3, 4, "c"); P(2, 2, "e"); P(3, 4, "C"); } // the orange
    P(4, 4, "Y"); P(5, 3, "X"); H(5, 6, 4, "Y"); P(6, 3, "Y"); // two coins
    if (f === FULL) { H(6, 7, 1, "u"); H(5, 8, 2, "v"); H(6, 7, 3, "u"); } // the ball
    P(8, 0, "n"); P(9, 0, "r"); P(9, 1, "n"); P(8, 1, "r"); [2, 3, 4, 5].forEach((y) => P(8, y, y % 2 ? "n" : "r")); // a candy cane hooked on the rim
    if (f === FULL) { H(11, 12, 4, "c"); H(10, 12, 5, "c"); P(11, 3, "e"); } // the tangerine
    P(12, 5, "Y"); P(13, 5, "b"); P(14, 5, "l"); // a coin, two nuts
    P(14, 0, "r"); P(15, 0, "n"); P(15, 1, "r"); [2, 3, 4, 5].forEach((y) => P(15, y, y % 2 ? "r" : "n")); // a candy cane
  }
  return out(g);
}
// A pair carried in the hands, 8 × 4: 0 brown dull, 1 brown shiny, 2 black
// dull, 3 black shiny.
const PAIR = [0, 1, 2, 3].map((f) => {
  const g = grid(8, 4), [P, H] = pen(g), c = f < 2 ? "L" : "B", s = f < 2 ? "M" : "j";
  for (const x of [0, 3]) { H(x, x + 1, 1, c); H(x, x + 3, 2, c); H(x, x + 4, 3, "k"); }
  if (f % 2) { P(1, 1, "n"); P(5, 2, "n"); } else { P(2, 2, s); P(6, 2, s); }
  return out(g);
});
// What a hand holds, 5 × 6: 0 an orange, 1 the orange half peeled, 2 a
// segment, 3 a gold coin, 4 a candy cane, 5 the ball, 6 the carrot.
const TREAT = [
  [".....", "..e..", ".ccc.", "ccccc", "cccCc", ".cCC."],
  [".....", ".....", ".XXX.", "XXcXX", "ccccc", ".cCc."],
  [".....", ".....", ".....", "..c..", ".ccc.", ".cc.."],
  [".....", ".....", ".YYY.", "YXYYY", "YYYYY", ".YYY."],
  [".nr..", "r..n.", "...r.", "...n.", "...r.", "...n."],
  [".....", ".uuu.", "uuuuu", "vvvvv", "uuuuu", ".uuu."],
  ["...ee", "..ee.", "..cc.", ".cc..", ".c...", "c...."],
];
// The carrot lying on the sill, 7 × 3.
const CARROT = [["....ee.", "ccccce.", ".ccc..."]];
// Snow on the roof's edge and the hood (rows 0-5 of the house).
const HOOD_SNOW = [(() => { const g = grid(HOUSE_W, 6), [, H] = pen(g); H(0, 45, 0, "n"); H(1, 31, 3, "n"); return out(g); })()];
const ZED = [["ggg", ".g.", "ggg"]];

const art = (frames, o) => ({ frames, pal: SN_PAL, ...o });
const ART = {
  kid: art(KIDS.kid), tot: art(KIDS.tot),
  house: art([0, 1, 2].map(house)), door: art([0, 1, 2, 3, 4].map(door), { ring: false }),
  shoes: art([DULL, SHINY, FULL, REST].map(shoes)), pair: art(PAIR), treat: art(TREAT), carrot: art(CARROT),
  hoodSnow: art(HOOD_SNOW, { ring: false }), zed: art(ZED),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// Weather that keeps the ball game in: the treats under the hood instead.
const KEEPS_IN = new Set(["rain", "storm", "snow", "exceptional"]);
const wallOf = (ctx) => (cell(ctx) === 0 ? 1 : lampsLit(ctx) ? 2 : 0);
// The scene per part and cell: [opener (once, until the date has seen it), scene].
const EVE = [[null, "bare"], [null, "polish"], [null, "polish"], [null, "polish"], ["setout", "wait"], ["setout", "wait"]];
const DAY6 = [["fill", "peek"], ["find", "treats"], ["find", "treats"], ["find", "play"], ["find", "keep"], ["find", "keep"]];
// What marks an opener as seen.
const OPENED = { setout: "out", fill: "filled", find: "found" };
// One sequence's plan; st: what the date has seen (polished, out, filled,
// found, in). → { cell, opener, scene, now (this sequence's scene), wall
// (the pane), shoes (the step as it opens: -1 bare, or a frame of the
// shoes), carrot (on the sill), shiny (the pairs carried out), first (now
// is the first time: the polishing, the picking up) }.
function plan(ctx, st = {}) {
  st = st || {};
  const c = cell(ctx), eve = ctx.part === "lead", [opener, base] = (eve ? EVE : DAY6)[c];
  const scene = base === "play" && KEEPS_IN.has(ctx.family) ? "treats" : base, now = opener && !st[OPENED[opener]] ? opener : scene;
  let shoes = -1, carrot = false;
  if (eve) { if (c >= 4 && st.out) { shoes = SHINY; carrot = true; } }
  else if (c === 0 && !st.found) { shoes = st.filled ? FULL : SHINY; carrot = !st.filled; }
  else shoes = st.in ? -1 : st.found ? REST : FULL;
  return {
    cell: c, opener, scene, now, wall: wallOf(ctx), shoes, carrot, shiny: !eve || !!st.polished || c >= 4,
    first: now === "polish" ? !st.polished : now === "keep" ? !st.in : true,
  };
}
// The mark each scene leaves (set the moment it is seen), for the tests.
const MARKS = { polish: "polished", setout: "out", fill: "filled", find: "found", keep: "in" };
const marked = (st, scene) => (MARKS[scene] ? { ...st, [MARKS[scene]]: true } : st);

// ---- the house front: one decoration, drawn in layers ("slots") so that
// one thing changes without the rest of the picture
const SLOTS = ["wall", "snow", "door", "carrot", "shoes"];
const bx = (x) => (x + 1) * 2; // house art x (or y) → px in the box
function slotHtml(S, key, D) {
  let h = "";
  if (key === "wall") h = frameHtml(S.house, D.wall, 0, 0) + (D.wall === 2 ? steadyGlowHtml(26, bx((PANE.x0 + PANE.x1) / 2), bx((PANE.y0 + PANE.y1) / 2), { opacity: 0.3 }) : "");
  else if (key === "snow") h = D.snow ? frameHtml(S.hoodSnow, 0, bx(0), bx(0)) : "";
  else if (key === "door") h = D.door ? frameHtml(S.door, D.door, bx(DOOR_AT[0]), bx(DOOR_AT[1])) : "";
  else if (key === "carrot") h = D.carrot ? frameHtml(S.carrot, 0, bx(CARROT_AT[0]) - 2, bx(CARROT_AT[1]) - 2) : "";
  else if (key === "shoes") h = D.shoes >= 0 ? frameHtml(S.shoes, D.shoes, bx(SHOES_AT[0]) - 2, bx(SHOES_AT[1]) - 2) : "";
  const v = typeof D[key] === "boolean" ? +D[key] : D[key];
  return `<div data-slot="${key}" data-state="${v}" style="position:absolute;inset:0">${h}</div>`;
}
const stateOf = (P, ctx) => ({ wall: P.wall, snow: ctx.family === "snow", door: 0, carrot: P.carrot, shoes: P.shoes });
// One slot to a new value: the new layer fades in over the old, which fades
// out under it and goes (never a cut, and never the whole picture at once).
async function swap(run, d, key, v, ms = 500) {
  if (!d || d.dead || run.dead) return false;
  if (d.data[key] === v) return true;
  d.data[key] = v;
  const S = sprites(), o = { duration: ms, easing: "ease-in-out", fill: "forwards" }, fades = [];
  for (const b of DECOR.state === "shown" ? boxesOf(d) : []) {
    const old = [...b.el.querySelectorAll(`[data-slot="${key}"]`)].pop();
    if (!old) continue;
    old.insertAdjacentHTML("afterend", slotHtml(S, key, d.data));
    const nu = old.nextElementSibling;
    fades.push(run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], o).finished.catch(() => {}));
    fades.push(run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o).finished.then(() => old.remove(), () => old.remove()));
  }
  if (!fades.length) DECOR.redraw(d);
  await Promise.all(fades);
  return !d.dead && !run.dead;
}
// Text and icons on the view (viewport rects): what a thing standing on a
// card must leave readable on the card above it.
const INK_TAGS = new Set(["svg", "img", "canvas", "video", "input", "ha-icon", "ha-state-icon", "ha-svg-icon", "ha-slider", "ha-control-slider"]);
function inkRects(run, root) {
  const res = [], stack = [root || document.body], r = document.createRange();
  for (let seen = 0; stack.length && seen < 8000; seen++) {
    const n = stack.pop();
    if (n.nodeType === 3) {
      if (!n.data.trim()) continue;
      r.selectNodeContents(n);
      for (const b of r.getClientRects()) if (b.width && b.height) res.push(b);
      continue;
    }
    if (n.nodeType !== 1 && n.nodeType !== 11) continue;
    const tag = n.localName;
    if (n === run.owner || tag === "style" || tag === "script" || tag === "template" || (n.id && [NAMES.decor, NAMES.show, NAMES.layer].includes(n.id))) continue;
    if (INK_TAGS.has(tag)) { const b = n.getBoundingClientRect(); if (b.width && b.height) res.push(b); continue; }
    if (n.shadowRoot) stack.push(n.shadowRoot);
    for (let c = n.lastChild; c; c = c.previousSibling) stack.push(c);
  }
  return res;
}
// The first place, in the order of the cards in list (on each from the
// middle out), where a w × h box standing on a card covers no text or icon;
// else the least covered one. → { el, at (its middle as a share of the
// card's width), cover }, or null.
function clearSpot(run, list, w, h, o = {}) {
  const inset = o.inset || 0, sink = o.sink || 0, pad = 3, ink = list.length ? inkRects(run, DECOR.forDecor(run.owner).root) : [];
  let best = null;
  for (const c of list) {
    const span = c.width - 2 * inset - w, y0 = c.top + sink - h - pad, y1 = c.top + sink;
    if (span < 0) continue;
    const n = Math.max(2, Math.round(span / 8)), ts = [...Array(n + 1).keys()].map((k) => k / n).sort((a, b) => Math.abs(a - 0.5) - Math.abs(b - 0.5));
    for (const t of ts) {
      const x0 = c.left + inset + span * t, x1 = x0 + w;
      let cover = 0;
      for (const b of ink) {
        const dx = Math.min(x1 + pad, b.right) - Math.max(x0 - pad, b.left), dy = Math.min(y1, b.bottom) - Math.max(y0, b.top);
        if (dx > 0 && dy > 0) cover += dx * dy;
      }
      if (!best || cover < best.cover) best = { el: c.el, at: (x0 + w / 2 - c.left) / c.width, cover };
      if (!cover) return best;
    }
  }
  return best;
}
// The house's card, kept for the window: one of the first four wide cards
// by top with room above it (where the card above is empty), at a place
// that leaves the text of the card above readable; else a narrower card.
const NEED = 170, SMALL = 110;
function houseOn(run, S, P, ctx) {
  const H = run.sn;
  if (H.house && !H.house.dead && firstBox(H.house)) return H.house;
  if (H.house && !H.house.dead) DECOR.retire(H.house);
  const cards = DECOR.forDecor(run.owner), own = ownCard(run);
  const fit = (need) => byTop(cards, (c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75);
  const roomy = (c) => (c.room != null ? c.room : c.top - KEEP.y) >= 70, wide = fit(NEED), first = [...wide.filter(roomy), ...wide.filter((c) => !roomy(c))];
  const mix = [...first.slice(0, 4).sort(() => Math.random() - 0.5), ...first.slice(4)], o = { sink: 2 };
  const a = clearSpot(run, mix, S.house.w, S.house.h, { ...o, inset: 30 });
  const b = (!a || a.cover) && clearSpot(run, fit(SMALL).filter((c) => c.width < NEED), S.house.w, S.house.h, { ...o, inset: 4 });
  const at = b && (!a || b.cover < a.cover) ? b : a;
  if (!at) return (H.house = null);
  H.house = run.decorate({
    id: "stoop", zone: "centre-top", at: at.at, inset: 4, sink: 2, w: S.house.w, h: S.house.h, pick: onCardEl(at.el), grow: fadeIn, leave: fadeOut,
    data: { ...stateOf(P, ctx), el: at.el },
    draw: (box) => { box.el.innerHTML = SLOTS.map((k) => slotHtml(S, k, box.data)).join(""); },
  });
  return H.house;
}
// The house to the plan's state (a soft change of what differs).
const prime = (run, d, P, ctx) => Promise.all(Object.entries(stateOf(P, ctx)).map(([k, v]) => swap(run, d, k, v, 900)));

// ---- the children
const WHO = { kid: { name: "kid" }, tot: { name: "tot" }, ball: { name: "ball" } }; // data-sf-actor
const pose = (X, a, f, d) => X.C.pose(a, f, d);
const wait = (X, ms) => $(X.C.wait(ms));
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 420));
function actor(X, kind) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1;
  const dress = (el) => LOOKS.dress(run, el, look, { glow: 60, mouth: kind === "kid" ? [6, 9] : [5, 8] });
  const a = C.actor(S[kind], WHO[kind].name, { speed: 48 * k, cycle: 480 / k, dress });
  a.kind = kind;
  return a;
}
// Something held, pinned at the hand of pose `at` (its bottom on the hand,
// or centred on it with mid). → the box.
function holdThing(a, sp, f, at, mid) {
  const [hx, hy] = HANDS[a.kind][at], x = bx(hx) + 1 - sp.w / 2, y = mid ? bx(hy) + 1 - sp.h / 2 : bx(hy) + 4 - sp.h;
  return wearFrame(a.el, sp, Math.round(x), Math.round(y), "held", f);
}
const letGo = (a) => a.el.querySelectorAll('[data-look="held"]').forEach((e) => e.remove());
const pairOf = (a, shiny) => (a.kind === "kid" ? 0 : 2) + (shiny ? 1 : 0);
// Places on the house's card: x of the door, the shoes and the sill, the
// two seats on the step, and the stretch beside the house.
function spots(X) {
  const b = firstBox(X.house), L = X.L;
  if (!b) throw STOP;
  const at = (px) => onLeg(L, b.x + px);
  return {
    door: at(bx(9.5)), kidShoes: at(bx(14)), totShoes: at(bx(34.5)), sill: at(bx(37)), kidSeat: at(bx(8)), totSeat: at(bx(40)),
    left: b.x, right: b.x + b.w, b,
  };
}
// The door to f (0 shut, 1 ajar, 2 open), lit from inside when the pane is.
const doorTo = (X, f) => swap(X.run, X.house, "door", f && X.house.data.wall === 2 ? f + 2 : f, 350);
// A child steps out of the door (it opens first) and stands facing d.
async function stepOut(X, a, d, f = F.stand) {
  const at = spots(X);
  X.C.place(a, at.door, X.L.y, d);
  X.C.pose(a, f, d);
  return $(throughDoor(X.C, a, at.door, true, { d, step: 0, ms: 450 }));
}
// A child walks back to the door and goes in.
async function goIn(X, a) {
  const at = spots(X);
  return $(throughDoor(X.C, a, at.door, false, { L: X.L, stand: F.stand, step: 4, ms: 450 }));
}
const walkTo = (X, a, x, speed) => $(X.C.walk(a, X.L, onLeg(X.L, x), speed));
// The two children come out in turn and walk to their places (o: kid, tot
// → x; what each carries; speed).
async function bothOut(X, o = {}) {
  const at = spots(X), k = actor(X, "kid"), t = actor(X, "tot");
  await doorTo(X, 2);
  const go = async (a, x, delay) => {
    if (delay && !(await X.C.wait(delay))) throw STOP;
    if (o.carry) holdThing(a, X.S.pair, pairOf(a, o.shiny), "carry", true);
    await stepOut(X, a, Math.sign(x - at.door) || 1);
    return walkTo(X, a, x, o.speed && a.speed * o.speed);
  };
  await Promise.all([go(k, o.kid, 0), go(t, o.tot, 700)]);
  return { k, t, at };
}
// Both back in, the door shut after them.
async function bothIn(X, k, t) {
  await Promise.all([goIn(X, k), X.C.wait(600).then((ok) => ok && goIn(X, t))]);
  await doorTo(X, 0);
}
// The look at the sky: a nod under a clear or grey sky, a palm held out
// from under the hood in rain or snow.
async function lookUp(X, a) {
  if (skyLook(X.ctx) === "palm") return hold(X, a, F.palm, 1500);
  await hold(X, a, F.sky, 1200);
  nod(X.run, a);
  return wait(X, 400);
}
// A yawn: a hand at the mouth and a small Z rising.
async function yawn(X, a) {
  pose(X, a, F.mouth);
  const m = onActor(a, [a.w / 2 + 4, 4]);
  rise(X.run, X.run.stage, X.S.zed, m.x, m.y, { dx: a.d * 8, up: 22, ms: 1600, clear: true });
  await wait(X, 1300);
  pose(X, a, F.stand);
}
// One child at the door: it opens ajar, the child looks out at the step for
// ms, does what(a), and goes back in; the door shuts.
async function peekOut(X, kind, ms, what) {
  const at = spots(X), a = actor(X, kind);
  await doorTo(X, 1);
  await stepOut(X, a, 1);
  await hold(X, a, F.stand, ms);
  if (what) await what(a);
  await $(throughDoor(X.C, a, at.door, false, { stand: F.stand, step: 0, ms: 450 }));
  return doorTo(X, 0);
}
const short = (X, ms) => (X.ctx.family === "storm" ? ms * 0.6 : ms);

// ---- the scenes (X: the run, the house, the leg on its card, the cast)
const SCENES = {
  // the eve's small hours: the step bare; a child looks out at the sky and yawns
  bare: async (X) => {
    await peekOut(X, "kid", 1200, async (a) => { await lookUp(X, a); await yawn(X, a); });
    return wait(X, 2500);
  },
  // the eve by day: both pairs polished on the step, dull to shiny
  polish: async (X) => {
    const { C, S, P } = X, at0 = spots(X);
    const { k, t } = await bothOut(X, { kid: at0.kidSeat, tot: at0.totSeat, carry: true, shiny: P.shiny && !P.first });
    await doorTo(X, 0);
    letGo(k); letGo(t);
    const shiny = !P.first, lap = [holdThing(k, S.pair, pairOf(k, shiny), "lap", true), holdThing(t, S.pair, pairOf(t, shiny), "lap", true)];
    await $(C.hold([[k, F.sit, 1], [t, F.sit, -1]], 500));
    await $(C.hold([[k, [F.rub, F.sit], 1], [t, [F.sit, F.rub], -1]], P.first ? 5000 : 2500, 420));
    if (P.first) {
      diaryMark(X.D, "polished");
      setFrame(lap[0], S.pair, pairOf(k, true)); setFrame(lap[1], S.pair, pairOf(t, true));
      bob(X.run, k, [0, -2, 0], 400); bob(X.run, t, [0, -2, 0], 400);
    }
    // a shoe held up to look at
    lap.forEach((e) => e.remove());
    const up = holdThing(k, S.pair, pairOf(k, true), "sitUp");
    await $(C.hold([[k, F.sitUp, 1], [t, F.sit, -1]], 1400));
    up.remove();
    nod(X.run, t);
    holdThing(k, S.pair, pairOf(k, true), "carry", true); holdThing(t, S.pair, pairOf(t, true), "carry", true);
    await doorTo(X, 2);
    return bothIn(X, k, t);
  },
  // the eve from dusk: both pairs set out on the step, the carrot on the sill; a look at the sky
  setout: async (X) => {
    const { C, S } = X, at0 = spots(X);
    const { k, t } = await bothOut(X, { kid: at0.kidShoes, tot: at0.totShoes, carry: true, shiny: true });
    holdThing(t, S.treat, 6, "palm", true);
    await doorTo(X, 0);
    await $(C.hold([[k, F.reach, 1], [t, F.reach, -1]], 600));
    k.el.querySelectorAll('[data-look="held"]').forEach((e) => e.remove());
    t.el.querySelectorAll('[data-look="held"]').forEach((e, i) => i === 0 && e.remove());
    diaryMark(X.D, "out");
    await swap(X.run, X.house, "shoes", SHINY, 1200);
    await $(C.hold([[k, F.stand, 1], [t, F.stand, -1]], 500));
    await walkTo(X, t, at0.sill);
    letGo(t);
    holdThing(t, S.treat, 6, "up");
    await hold(X, t, F.up, 700, 1);
    letGo(t);
    await Promise.all([swap(X.run, X.house, "carrot", true, 900), hold(X, t, F.up, 900, 1)]);
    pose(X, t, F.stand, -1);
    await Promise.all([lookUp(X, k), X.C.wait(300).then((ok) => ok && lookUp(X, t))]);
    await doorTo(X, 2);
    return bothIn(X, k, t);
  },
  // the eve's evening: the shoes and the carrot wait; a child peeks
  wait: async (X) => {
    await peekOut(X, X.seq % 2 ? "tot" : "kid", short(X, 2200));
    return wait(X, 3000);
  },
  // the small hours of the 6th: a child peeks and goes in; with nobody on
  // screen the shoes cross-fade to full and the carrot fades out
  fill: async (X) => {
    await peekOut(X, "kid", 1200, (a) => yawn(X, a));
    await wait(X, 2500);
    diaryMark(X.D, "filled");
    await Promise.all([swap(X.run, X.house, "shoes", FULL, 2000), swap(X.run, X.house, "carrot", false, 2000)]);
    await wait(X, 3000);
    return peekOut(X, "kid", 900, async (a) => { bob(X.run, a, [0, -5, 0], 450); await wait(X, 800); });
  },
  // the small hours, once full: a child tiptoes out, bends over the shoes, goes in to wait for daylight
  peek: async (X) => {
    const kind = X.seq % 2 ? "tot" : "kid", at = spots(X), a = actor(X, kind), x = kind === "kid" ? at.kidShoes : at.totShoes;
    a.speed *= 0.6;
    await doorTo(X, 2);
    await stepOut(X, a, 1);
    await walkTo(X, a, x);
    await hold(X, a, F.reach, short(X, 1500), kind === "kid" ? 1 : -1);
    await hold(X, a, F.mouth, 900, kind === "kid" ? 1 : -1);
    await goIn(X, a);
    await doorTo(X, 0);
    return wait(X, 2500);
  },
  // the 6th from dawn: the children run out and lift the treats one by one
  find: async (X) => {
    const { C, S } = X, at0 = spots(X);
    const { k, t } = await bothOut(X, { kid: at0.kidShoes, tot: at0.totShoes, speed: 1.5 });
    await $(C.hold([[k, F.cheer, 1], [t, F.cheer, -1]], 900));
    await $(C.hold([[k, F.reach, 1], [t, F.stand, -1]], 600));
    diaryMark(X.D, "found");
    swap(X.run, X.house, "shoes", REST, 700);
    const lift = async (a, f, d) => {
      await hold(X, a, F.reach, 500, d);
      const h = holdThing(a, S.treat, f, "up");
      await hold(X, a, F.up, 1100, d);
      h.remove();
    };
    const h = holdThing(k, S.treat, 0, "up");
    await hold(X, k, F.up, 1200, 1);
    h.remove();
    await lift(t, 3, -1);
    await lift(t, 4, -1);
    await lift(k, 5, 1);
    // the bare sill, where the carrot was
    await hold(X, t, F.palm, 1100, 1);
    nod(X.run, k); nod(X.run, t);
    await Promise.all([$(C.hold([[k, F.stand, 1]], 700)), hold(X, t, F.stand, 700, -1)]);
    await doorTo(X, 2);
    return bothIn(X, k, t);
  },
  // the 6th: the treats eaten on the step, under the hood
  treats: async (X) => {
    const { C, S } = X, at0 = spots(X);
    const { k, t } = await bothOut(X, { kid: at0.kidSeat, tot: at0.totSeat });
    await doorTo(X, 0);
    await $(C.hold([[k, F.sit, 1], [t, F.sit, -1]], 500));
    const ho = holdThing(k, S.treat, 0, "sitUp"), ht = holdThing(t, S.treat, 3, "sitUp");
    await $(C.hold([[k, F.sitUp, 1], [t, F.sitUp, -1]], 1200));
    setFrame(ho, S.treat, 1);
    await wait(X, 900);
    ho.remove(); ht.remove();
    for (let i = 0; i < 3; i++) {
      const seg = holdThing(k, S.treat, 2, "sitMouth", true), nut = i === 1 && holdThing(t, S.treat, 2, "sitMouth", true);
      await $(C.hold([[k, F.sitMouth, 1], [t, i === 1 ? F.sitMouth : F.sit, -1]], 700));
      seg.remove(); if (nut) nut.remove();
      await $(C.hold([[k, F.sit, 1], [t, F.sit, -1]], 600));
    }
    nod(X.run, k); nod(X.run, t);
    await wait(X, 800);
    await doorTo(X, 2);
    return bothIn(X, k, t);
  },
  // the 6th's afternoon: the ball bounced and tossed beside the house
  play: async (X) => {
    const { C, S, L, run, look } = X, at = spots(X), lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
    const side = hi - at.right >= 110 ? 1 : at.left - lo >= 110 ? -1 : 0;
    const k = actor(X, "kid"), t = actor(X, "tot"), ball = C.actor(S.treat, WHO.ball.name);
    const kx = side ? (side > 0 ? at.right + 18 : at.left - 18) : at.kidSeat, tx = side ? kx + side * 84 : at.totShoes;
    await doorTo(X, 2);
    await stepOut(X, k, side || 1);
    if (look.slip && side) {
      await walkTo(X, k, (at.door + kx) / 2);
      pose(X, k, 5, side);
      await $(C.move(k.el, [C.at(k, k.x, k.y), C.at(k, k.x + side * 24, k.y)], 650, "ease-out"));
      k.x += side * 24;
      await wait(X, 250);
    }
    await walkTo(X, k, kx);
    await stepOut(X, t, side || 1);
    await walkTo(X, t, tx);
    await doorTo(X, 0);
    const kd = side || 1, td = side ? -side : -1;
    pose(X, k, F.stand, kd); pose(X, t, F.stand, td);
    const hand = (a, d) => ({ x: a.x + d * 6, y: a.y - a.h + 14 });
    const at1 = (a, d) => { const p = hand(a, d); C.place(ball, p.x, p.y, 1); C.pose(ball, 5, 1); };
    at1(k, kd);
    await $(C.move(ball.el, [{ ...C.at(ball, ball.x, ball.y), opacity: 0 }, { ...C.at(ball, ball.x, ball.y), opacity: 1 }], 300));
    if (!side) { // no room beside the house: thrown straight up and caught, three times
      for (let i = 0; i < 3; i++) {
        pose(X, k, F.up, kd);
        await $(C.lob(ball, ball.x, ball.y, 46, { up: 450, top: () => C.wait(80) }));
        pose(X, k, F.stand, kd);
        await wait(X, 300);
      }
      await hold(X, k, F.cheer, 900, kd);
    } else {
      for (let i = 0; i < 2; i++) { // two bounces
        const p = hand(k, kd);
        await $(C.jump(ball, p.x + kd * 4, L.y, 0, 5, 260));
        await $(C.jump(ball, p.x, p.y, 0, 5, 300));
      }
      const drift = windOf(X.ctx) >= 2 ? 10 : 0;
      for (let i = 0; i < 6; i++) { // three tosses there and back
        const [from, fd, to, toD] = i % 2 ? [t, td, k, kd] : [k, kd, t, td], p = hand(to, toD);
        pose(X, from, F.up, fd);
        if (drift) {
          const mx = (ball.x + p.x) / 2 + drift, my = Math.min(ball.y, p.y) - 22;
          await $(C.jump(ball, mx, my, 10, 5, 420));
          await $(C.jump(ball, p.x, p.y, 6, 5, 420));
        } else await $(C.jump(ball, p.x, p.y, 34, 5, 850));
        pose(X, from, F.stand, fd);
        await hold(X, to, i === 5 ? F.cheer : F.up, i === 5 ? 1000 : 300, toD);
        pose(X, to, F.stand, toD);
      }
    }
    await $(C.move(ball.el, [{ ...C.at(ball, ball.x, ball.y), opacity: 1 }, { ...C.at(ball, ball.x, ball.y), opacity: 0 }], 300));
    holdThing(k, S.treat, 5, "carry", true);
    await doorTo(X, 2);
    await bothIn(X, k, t);
    return run.sleep(300);
  },
  // the 6th from dusk: the shoes picked up and carried in; later, a look at the sky from the bare step
  keep: async (X) => {
    const { C, S, P } = X, at0 = spots(X);
    if (!P.first) {
      const a = actor(X, X.seq % 2 ? "tot" : "kid");
      await doorTo(X, 2);
      await stepOut(X, a, 1);
      await walkTo(X, a, at0.kidShoes);
      await lookUp(X, a);
      await goIn(X, a);
      await doorTo(X, 0);
      return wait(X, 2500);
    }
    const { k, t } = await bothOut(X, { kid: at0.kidShoes, tot: at0.totShoes });
    await $(C.hold([[k, F.reach, 1], [t, F.reach, -1]], 700));
    diaryMark(X.D, "in");
    await swap(X.run, X.house, "shoes", -1, 1000);
    holdThing(k, S.pair, pairOf(k, true), "carry", true); holdThing(t, S.pair, pairOf(t, true), "carry", true);
    await $(C.hold([[k, F.stand, 1], [t, F.stand, -1]], 400));
    await lookUp(X, k);
    return bothIn(X, k, t);
  },
};
// Without a route to the house's card: its change plays by itself on the
// scene's timing while one child walks along the bottom of the screen.
async function houseOnly(X) {
  const { run, house: d, P, D } = X;
  if (!(await run.sleep(4000))) return false;
  if (P.now === "polish" && P.first) { diaryMark(D, "polished"); return true; }
  if (P.now === "setout") { diaryMark(D, "out"); await swap(run, d, "shoes", SHINY, 1200); return swap(run, d, "carrot", true, 900); }
  if (P.now === "fill") { if (!(await run.sleep(2500))) return false; diaryMark(D, "filled"); return Promise.all([swap(run, d, "shoes", FULL, 2000), swap(run, d, "carrot", false, 2000)]); }
  if (P.now === "find") { diaryMark(D, "found"); return swap(run, d, "shoes", REST, 900); }
  if (P.now === "keep" && P.first) { diaryMark(D, "in"); return swap(run, d, "shoes", -1, 1000); }
  return true;
}
function stroll(X0) {
  const { run, side, ctx } = X0, eve = ctx.part === "lead";
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C }, a = actor(X, eve ? "kid" : "tot");
    if (eve) holdThing(a, X.S.pair, pairOf(a, true), "carry", true); else holdThing(a, X.S.treat, 0, "carry");
    return C.stroll(a, side, 11000);
  });
}
// Rain: a few drops fall from the hood's edge now and then.
function drips(run, house) {
  [1500, 5200, 9000, 12800].forEach((t) => run.later(t, () => {
    const b = firstBox(house);
    if (!b || DECOR.state !== "shown") return;
    puff(run, b.x + bx(3 + Math.random() * 26), b.y + bx(7), { n: 1, spread: 2, colour: "#9fb3c8", dy: 14 });
  }));
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), H = run.sn || (run.sn = { seq: 0, house: null }), D = diaryOf(run, "snDate");
  const seq = H.seq++, side = seq % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st), look = LOOKS.of(ctx), house = houseOn(run, S, P, ctx);
  const X0 = { run, S, ctx, P, D, seq, side, house, look };
  if (house) await prime(run, house, P, ctx);
  if (house && (ctx.family === "rain" || ctx.family === "storm")) drips(run, house);
  const el = house && house.data.el, r = el && routeToCard(run, el, side, { room: 48 });
  if (!r) { await Promise.all([stroll(X0), house ? houseOnly(X0) : true]); return run.sleep(1200); }
  await castPass(run, { side, legs: r.legs, stand: F.stand, speed: 48, cycle: 480 }, async (C, legs) => {
    const L = legs[r.k];
    stretchLeg(L, L.x0 - legDir(L) * 220, L.x1 + legDir(L) * 220, 8);
    await SCENES[P.now]({ ...X0, C, legs, k: r.k, L });
  });
  return run.sleep(1500);
}

defineSeason({
  id: "st-nicholas-day-us",
  name: "St. Nick's Day",
  aka: ["St. Nicholas Day"],
  since: "0.3.1",
  cultures: ["usa"],
  region: "Wisconsin and Ohio",
  date: DATE.fixed(12, 6),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the older child", select: '[data-sf-actor="kid"]' },
    decor: { name: "the house front", id: "stoop", min: 1 },
  },
  internals: {
    ART, sprites, KIDS, F, HANDS, SCENES, SLOTS, MARKS, OPENED, KEEPS_IN, DULL, SHINY, FULL, REST, DOOR_AT, SHOES_AT, CARROT_AT, PANE, TREAT, PAIR,
    plan, marked, wallOf, stateOf, house, door, shoes,
  },
});
