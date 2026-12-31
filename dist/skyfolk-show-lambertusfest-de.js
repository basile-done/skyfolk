// Skyfolk 0.3.6, show file "lambertusfest-de": built from src/seasons/lambertusfest-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "lambertusfest-de";
export const helpers = ["diary","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, STOP, blank, blankCost, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, follow, fr, frameEl, frameHtml, grid, hl, imgHtml, inHand, lazyArt, line, nod, out, px, quietX, rise, setFrame, smallHours, stamp, steadyGlowHtml, sway, tint, upperCards, windOf } = K;
{ // the show's own code
// lambertusfest-de: Lambertusfest, 17 September at dusk and after (children call each other down, hang their lanterns in a pointed pyramid of green branches and dance round it hand in hand; after dark a farmer with a basket on his back walks inside the ring, takes companions and shares out apples)
//
// The children's lantern evening of Münster and the Münsterland. The saint is
// not drawn. The farmer (de Buer) wears the dress one source describes: blue
// smock, red neckerchief, wooden shoes, cap, a wooden basket on his back. The
// children wear plain clothes of today. The small hours, with the pyramid
// standing ready, and everything the weather changes are the show's own.
// There is no umbrella anywhere: the ring's hands are held, the lanterns are
// hung with both hands and the caller calls with a hand at the mouth.
//
// For the farmer the ring opens to a bow, half on each side of the pyramid, and the ground in front is his:
// he is taller than a child, so nobody stands behind him. Each child steps out to him for its apple.
//
// The pyramid, the ring and the farmer are one group, drawn by the show into
// one decoration, so that it stands from one sequence to the next and the
// children at the back go behind the pyramid. Arms are drawn from shoulder to
// hand as each moment needs them: nothing is carried or held without them.

// ---- art
const LF_PAL = {
  ...PAL,
  G: "#2f6b34", g: "#4b8f3d", f: "#6fae4a", y: "#f4cf3a", n: "#fbfbf2", a: "#6b4a2b", l: "#b98a55",
  c: "#3b3f4a", q: "#2f62a8", m: "#c8372d", z: "#e2bd78", p: "#c56bb8", t: "#3a9a8a", h: "#e08a2e", j: "#8a5a32",
  i: "#f0c95c", x: "#8a8f9a",
};

// a child from the front, 10 × 18, without arms (they are drawn as the moment needs)
const LF_KID = [
  "...HHHH...",
  "..HHHHHH..",
  ".HHHHHHHH.",
  ".HssssssH.",
  ".HskssksH.",
  ".HssssssH.",
  "..ssddss..",
  "....ss....",
  "..JJJJJJ..",
  "..JJJJJJ..",
  "..JJJJJJ..",
  "..JJJJJJ..",
  "..JJJJJJ..",
  "..TTTTTT..",
  "..TT..TT..",
  "..TT..TT..",
  "..TT..TT..",
  ".kkk..kkk.",
];
const LF_SKIRT = fr(LF_KID, { 13: ".TTTTTTTT.", 14: ".TTTTTTTT.", 15: "..ss..ss..", 16: "..ss..ss.." });
// stand, two steps, a stamp
const kidFrames = (f) => [
  f,
  fr(f, { 16: `.${f[16][2].repeat(2)}....${f[16][2].repeat(2)}.`, 17: "kkk....kkk" }),
  fr(f, { 16: "...TT.TT..".replace(/T/g, f[16][2]), 17: "..kkk.kkk." }),
  fr(f, { 15: f[15].slice(0, 5) + "kkk..", 16: f[16].slice(0, 4) + "......", 17: ".kkk......" }),
];
// hair, jacket, trousers or skirt, the shirt under the jacket
const LF_CAST = [
  { H: "a", J: "m", T: "c", S: "i", skirt: false },
  { H: "k", J: "t", T: "u", S: "n", skirt: true },
  { H: "l", J: "h", T: "j", S: "g", skirt: false },
  { H: "j", J: "p", T: "c", S: "v", skirt: true },
  { H: "y", J: "q", T: "k", S: "n", skirt: false },
  { H: "a", J: "g", T: "m", S: "i", skirt: true },
  { H: "k", J: "y", T: "q", S: "n", skirt: false }, // the caller
];
const kidArt = (k, open) => kidFrames(tint([k.skirt ? LF_SKIRT : LF_KID], { H: k.H, J: open ? k.S : k.J, T: k.T }, true)[0]);
const LF_HOOD = [
  "...JJJJ...",
  "..JJJJJJ..",
  ".JJJJJJJJ.",
  "JJ......JJ",
  "JJ......JJ",
  "JJ......JJ",
  ".JJ....JJ.",
  "..JJ..JJ..",
  ...Array(10).fill(".........."),
];
const LF_SCARF = [...Array(7).fill(".........."), "..mmmmmm..", "..mmmmmm..", "......mm..", "......mm..", "......yy..", ...Array(6).fill("..........")];
const LF_HEADSNOW = ["...nnnn...", "..nnnnnn..", ".nn....nn.", ...Array(15).fill("..........")];

// the farmer in three-quarter view, facing right: cap, red neckerchief, blue smock, wooden shoes
const LF_BUER = [
  "....cccccc....",
  "...cccccccc...",
  "...ccccccccccc",
  "...aassssss...",
  "...aassskss...",
  "...aasssssss..",
  "....ssssdds...",
  ".....sssss....",
  "...mmmmmmmm...",
  "...qqmmmmqq...",
  "..qqqqmmqqqq..",
  "..qqqqqqqqqq..",
  "..qqqqqqqqqq..",
  "..qqqqqqqqqq..",
  "..qqqqqqqqqq..",
  "..qqqqqqqqqq..",
  ".qqqqqqqqqqqq.",
  ".qqqqqqqqqqqq.",
  ".qqqqqqqqqqqq.",
  "....cc..cc....",
  "....cc..cc....",
  "....cc..cc....",
  "....cc..cc....",
  "...zzzz.zzzz..",
  "...zzzzzzzzzz.",
];
const BUER_FRAMES = [
  LF_BUER,
  fr(LF_BUER, { 19: "...cc....cc...", 20: "..cc......cc..", 21: "..cc......cc..", 22: ".cc........cc.", 23: "zzzz......zzzz", 24: "zzzz......zzzz" }),
  fr(LF_BUER, { 19: ".....cccc.....", 20: ".....cccc.....", 21: ".....cccc.....", 22: ".....cccc.....", 23: "....zzzzzz....", 24: "....zzzzzzz..." }),
];
const BUER_SNOW = ["....nnnnnn....", "...nnnnnnnn...", "...........nnn", ...Array(22).fill("..............")];
const BUER_SCARF = [...Array(9).fill(".............."), "......yyyy....", "........yy....", "........yy....", "........hh....", ...Array(12).fill("..............")];
const LF_STRAPS = [...Array(9).fill(".............."), "....a.....a...", "....a.....a...", "....a....a....", "....a...a.....", "....aaaa......", ...Array(11).fill("..............")];

// the tall wooden back basket, its apples showing (3 … 0 of them left)
const LF_BASKET_BODY = [
  "aaaaaaaaaa",
  "llllllllll",
  "lalalalala",
  "lalalalala",
  "lalalalala",
  "aaaaaaaaaa",
  ".lalalala.",
  ".lalalala.",
  ".lalalala.",
  ".lalalala.",
  ".aaaaaaaa.",
  "..llllll..",
];
const BASKETS = [
  [".mm....mm.", "mmmmmmmmmm", "mmmdmmdmmm"],
  ["..........", "...mm.....", ".mmmmmm.mm"],
  ["..........", "..........", "..mm......"],
  ["..........", "..........", ".........."],
].map((top) => [...top, ...LF_BASKET_BODY]);
const LF_APPLE = [["..a.", ".mm.", "mmmm", ".mm."]];

// the lantern: a paper globe on its hook
const LF_LANTERN = ["..a..", ".kkk.", "KKiKK", "KKiKK", ".kkk."];
const LANTERN_COLOURS = ["m", "y", "t", "h", "p", "q"];
const lanternArt = (c) => tint([LF_LANTERN], { K: c }, true);
const LF_CAP = [[".......", "aaaaaaa"]];

// the pyramid: a wooden frame, its corner poles crossing at the tip and standing on the ground, covered in green
// branches with a few late flowers; 37 × 36
function pyramidRows(snow) {
  const g = grid(37, 36), cx = 18;
  for (let r = 4; r <= 31; r++) {
    // the branches hang in layers, each a little wider at its foot
    const half = Math.max(1, Math.round((r * 17) / 32) - 1 + (r % 5 === 3 ? 1 : 0) - (r % 5 === 4 ? 1 : 0));
    for (let x = cx - half; x <= cx + half; x++) {
      const d = (x + (x > cx ? r : -r) + 80) % 6;
      px(g, x, r, r % 5 === 4 || d === 0 ? "G" : d === 3 ? "f" : "g");
    }
    if (snow && r % 5 === 3) { hl(g, cx - half, cx - half + 3, r, "n"); hl(g, cx + half - 3, cx + half, r, "n"); }
  }
  line(g, cx - 2, 0, cx, 2, "l"); line(g, cx + 2, 0, cx, 2, "l");
  line(g, cx, 3, 1, 35, "l"); line(g, cx, 3, 35, 35, "l");
  line(g, cx - 1, 6, 2, 35, "a"); line(g, cx + 1, 6, 34, 35, "a");
  hl(g, 3, 33, 32, "l"); hl(g, 3, 33, 33, "a"); line(g, cx, 32, cx, 35, "a");
  [[17, 8], [13, 17], [22, 13], [9, 25], [26, 23], [18, 22], [21, 27]].forEach(([x, y]) => { px(g, x, y, "y"); px(g, x + 1, y, "y"); px(g, x, y - 1, "y"); });
  [[20, 11], [15, 13], [23, 19], [11, 21], [16, 29], [28, 29], [7, 29]].forEach(([x, y]) => { px(g, x, y, "n"); px(g, x + 1, y, "n"); });
  if (snow) { hl(g, cx - 2, cx + 2, 4, "n"); hl(g, cx - 5, cx - 2, 9, "n"); hl(g, cx + 2, cx + 5, 9, "n"); hl(g, 10, 14, 19, "n"); hl(g, 23, 27, 19, "n"); hl(g, 7, 13, 24, "n"); hl(g, 24, 30, 24, "n"); hl(g, 4, 32, 32, "n"); }
  return out(g);
}
const LF_BRANCH = [["......gg.", "...gggfg.", "aaaggfggg", "...gGggg.", "......gG."]];
// a light note with the dark edge, to be read on a dark card as on light ground
const LF_NOTE = [["..ii", "..i.", "..i.", "iii.", "ii.."]];
const LF_SOUND = [["....k..", ".k...k.", "..k..k.", "..k..k.", "..k..k.", ".k...k.", "....k.."]];
const LF_CLOUD = [[".xx...", "xnnxx.", "xnnnnx", ".xnnnx", "..xxx."]];
// a house front: the roof, the wall, two windows (one on the narrow front) and a door
function houseRows(w, windows, snow) {
  const g = grid(w, 40);
  for (let r = 0; r < 8; r++) hl(g, 7 - r, w - 8 + r, r, snow && r < 2 ? "n" : "d");
  for (let r = 8; r < 40; r++) hl(g, 1, w - 2, r, "w");
  hl(g, 1, w - 2, 8, "a");
  windows.forEach((x) => {
    for (let r = 10; r <= 20; r++) hl(g, x, x + 9, r, r === 10 || r === 20 ? "a" : "c");
    for (let r = 11; r <= 19; r++) { px(g, x, r, "a"); px(g, x + 9, r, "a"); }
    hl(g, x - 1, x + 10, 21, "l");
  });
  if (windows.length > 1) for (let r = 26; r < 40; r++) hl(g, Math.round(w / 2) - 3, Math.round(w / 2) + 2, r, "j");
  return out(g);
}
const HOUSE_WIN = { wide: [6, 34], narrow: [6] };

const ART = {
  ...Object.fromEntries(LF_CAST.flatMap((k, i) => [
    [`kid${i}`, { frames: kidArt(k, false), pal: LF_PAL }],
    [`kid${i}Open`, { frames: kidArt(k, true), pal: LF_PAL }],
    [`hood${i}`, { frames: tint([LF_HOOD], { J: k.J }, true), pal: LF_PAL }],
  ])),
  scarf: { frames: [LF_SCARF], pal: LF_PAL, ring: false },
  headSnow: { frames: [LF_HEADSNOW], pal: LF_PAL, ring: false },
  buer: { frames: BUER_FRAMES, pal: LF_PAL },
  buerSnow: { frames: [BUER_SNOW], pal: LF_PAL, ring: false },
  buerScarf: { frames: [BUER_SCARF], pal: LF_PAL, ring: false },
  straps: { frames: [LF_STRAPS], pal: LF_PAL, ring: false },
  basket: { frames: BASKETS, pal: LF_PAL },
  apple: { frames: LF_APPLE, pal: LF_PAL },
  ...Object.fromEntries(LANTERN_COLOURS.map((c, i) => [`lantern${i}`, { frames: lanternArt(c), pal: LF_PAL }])),
  lanternCap: { frames: LF_CAP, pal: LF_PAL, ring: false },
  pyramid: { frames: [pyramidRows(false), pyramidRows(true)], pal: LF_PAL },
  branch: { frames: LF_BRANCH, pal: LF_PAL },
  note: { frames: LF_NOTE, pal: LF_PAL },
  sound: { frames: LF_SOUND, pal: LF_PAL, ring: false },
  cloud: { frames: LF_CLOUD, pal: LF_PAL, ring: false },
  house: { frames: [houseRows(50, HOUSE_WIN.wide, false), houseRows(50, HOUSE_WIN.wide, true)], pal: LF_PAL },
  houseNarrow: { frames: [houseRows(22, HOUSE_WIN.narrow, false), houseRows(22, HOUSE_WIN.narrow, true)], pal: LF_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure)
// st: the date's record { called, hung, farmer }. scene: what the window settles on; opener: what plays first;
// play: what plays now.
function plan(ctx, st = {}) {
  const f = ctx.family, wet = f === "rain" || f === "storm", storm = f === "storm", wind = windOf(ctx);
  let scene = "none", opener = null;
  if (smallHours(ctx)) scene = "ready";
  else if (ctx.phase === "dusk") { scene = "ring"; opener = "call"; }
  else if (ctx.phase === "night") { scene = "ring"; opener = "farmer"; }
  const play = opener === "call" && !st.called ? "call" : opener === "farmer" && !st.farmer ? "farmer" : scene;
  return {
    scene, opener, play,
    // six lanterns and the closed ring from the start: after dark, or once they were seen hung
    full: ctx.phase === "night" || !!st.hung,
    lanterns: scene === "ready" ? 0 : ctx.phase === "night" || st.hung ? 6 : 4,
    buerStands: ctx.phase === "night" && !!st.farmer,
    hoods: wet, lanternCaps: wet, umbrella: null,
    snow: f === "snow", cold: ctx.band === "freezing", fog: f === "fog",
    warm: ctx.temperature != null ? ctx.temperature >= 22 : ctx.band === "warm" || ctx.band === "hot",
    lean: storm || wind === 2, tight: storm, quick: storm,
    sway: wind >= 2 ? wind : 0,
  };
}
// The group's measures for a card: six children from 260 px, four below it. The ring is no wider than lets
// two neighbours' hands meet with arms of an arm's length.
function layout(narrow) {
  const rx = narrow ? 30 : 44, m = narrow
    ? { narrow, n: 4, W: 170, H: 100, rx, ry: 12, skew: 6, base: [20, 110, 200, 290], bringers: [0, 1], holders: [2, 3], spot: 62, stand: 75,
        halves: [[2, 1], [3, 0]], bow: [[73, -7], [-52, -18], [-73, -7], [52, -18]], picks: [1, 2], give: [1, 3, 2, 0], pace: 12, call: -14 }
    : { narrow, n: 6, W: 230, H: 100, rx, ry: 14, skew: 8, base: [10, 70, 130, 190, 250, 310], bringers: [1, 2], holders: [3, 4, 5, 0], spot: rx + 24, stand: rx + 45,
        // the bow the ring opens to: each child's place, the two halves from left to right, whom the farmer
        // beckons, the order of the apples (side after side), how far he paces, where he beckons from
        halves: [[3, 2, 4], [5, 1, 0]], bow: [[103, -5], [81, -13], [-81, -13], [-103, -5], [-59, -20], [59, -20]], picks: [4, 2], give: [4, 5, 2, 1, 3, 0], pace: 20, call: -20 };
  // the way round the oval measured every degree, so that equal steps of the ring are equal steps on the ground
  let last = ovalAt(m, 0);
  m.round = [0];
  for (let d = 1; d <= 360; d++) {
    const p = ovalAt(m, d);
    m.round.push(m.round[d - 1] + Math.hypot(p.x - last.x, p.y - last.y));
    last = p;
  }
  return m;
}
function ovalAt(L, deg) {
  const a = (deg * Math.PI) / 180;
  return { x: Math.cos(a) * L.rx + Math.sin(a) * L.skew, y: -L.ry * (1 - Math.sin(a)) };
}
// A child's place on the flat oval: at is the way round as a share of 360 (about 90: the front).
function ringAt(L, at, tight) {
  const way = ((((at % 360) + 360) % 360) / 360) * L.round[360];
  let d = 1;
  while (d < 360 && L.round[d] < way) d++;
  const p = ovalAt(L, d - 1 + (way - L.round[d - 1]) / (L.round[d] - L.round[d - 1]));
  return { x: Math.round(p.x * (tight ? 0.88 : 1)), y: Math.round(p.y) };
}
// The lanterns' places in the pyramid: x from its middle, y from the floor (their feet). The last two are carried.
const HOOKS = [[0, -73], [-8, -57], [8, -57], [0, -41], [-16, -41], [16, -41]];

// ---- the scene: figures placed from its floor, its middle at x 0
const Z = (y) => Math.round(200 + y * 3);
function stage(run, S, P, L, W = L.W, H = L.H) {
  const root = document.createElement("div");
  root.className = "lf";
  root.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;pointer-events:none`;
  const G = { run, S, P, L, W, H, root, figs: [], cx: Math.round(W / 2), floor: H - 4 };
  G.tick = async (ms) => { if (!(await run.sleep(ms))) throw STOP; };
  G.add = (html) => { root.insertAdjacentHTML("beforeend", html); return root.lastElementChild; };
  // a picture placed by its bottom centre
  G.put = (el, sp, x, y, z) => {
    el.style.left = `${Math.round(G.cx + x - sp.w / 2)}px`;
    el.style.top = `${Math.round(G.floor + y - sp.h)}px`;
    if (z != null) el.style.zIndex = z;
    return el;
  };
  G.thing = (name, x, y, z, f = 0, parent = root) => {
    const sp = S[name], el = frameEl(sp, f, 0, 0, { attrs: `data-lf="${name}"` });
    parent.appendChild(el);
    return G.put(el, sp, x, y, z);
  };
  G.render = () => { if (!run.dead) G.figs.forEach((f) => drawFig(G, f)); };
  // t from 0 to 1 over ms, drawn about every 60 ms
  G.anim = async (ms, fn) => {
    const n = Math.max(1, Math.round(ms / 60));
    for (let i = 1; i <= n; i++) {
      await G.tick(ms / n);
      if (fn) fn(i / n);
      G.render();
    }
  };
  return G;
}
const skin = "#f2c29b";
const cssOf = (c) => LF_PAL[c] || c;
function figure(G, who, sp, o) {
  const el = G.add(`<div data-who="${who}" style="position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px"></div>`);
  const body = frameEl(sp, 0, 0, 0, { foot: true });
  el.appendChild(body);
  const arm = () => [G.add(`<i data-arm="${who}" style="position:absolute;left:0;top:0;height:3px;box-shadow:0 0 0 1px #2b2420;transform-origin:0 1px;background:${o.sleeve}"></i>`), G.add(`<i data-hand="${who}" style="position:absolute;left:0;top:0;width:4px;height:4px;box-shadow:0 0 0 1px #2b2420;background:${skin}"></i>`)];
  const f = { who, sp, el, body, x: 0, y: 0, face: 1, frame: 0, lean: 0, op: 1, hop: 0, hands: [null, null], shoulder: o.shoulder, down: o.down, arms: [arm(), arm()] };
  G.figs.push(f);
  return f;
}
// pin a picture over a figure's body (the same grid)
function pin(f, sp, name) {
  const w = frameEl(sp, 0, 0, 0, { attrs: `data-look="${name}"` });
  f.body.appendChild(w);
  return w;
}
// the screen-side point of a shoulder (i 0: the left one on screen)
const shoulderOf = (G, f, i) => {
  const dx = (i ? 1 : -1) * f.shoulder[0], h = f.shoulder[1], a = (f.lean * Math.PI) / 180;
  return { x: G.cx + f.x + dx + h * Math.sin(a), y: G.floor + f.y - f.hop - h * Math.cos(a) };
};
// a hand: null at the side; [dx, h] from the figure's feet; or a function giving a point of the scene (x from
// its middle, y from the floor)
function handOf(G, f, i) {
  const t = f.hands[i];
  if (typeof t === "function") { const p = t(); return { x: G.cx + p.x, y: G.floor + p.y }; }
  const [dx, h] = t || [(i ? 1 : -1) * f.down[0], f.down[1]];
  return { x: G.cx + f.x + dx, y: G.floor + f.y - f.hop - h };
}
function drawFig(G, f) {
  const z = Z(f.y);
  Object.assign(f.el.style, { transform: `translate(${Math.round(G.cx + f.x - f.sp.w / 2)}px,${Math.round(G.floor + f.y - f.hop - f.sp.h)}px)`, zIndex: z, opacity: f.op });
  f.body.style.transform = `rotate(${f.lean}deg)${f.face < 0 ? " scaleX(-1)" : ""}`;
  setFrame(f.body, f.sp, f.frame);
  f.el.dataset.face = f.face;
  f.arms.forEach(([line, hand], i) => {
    const a = shoulderOf(G, f, i), b = handOf(G, f, i), len = Math.hypot(b.x - a.x, b.y - a.y);
    Object.assign(line.style, { width: `${Math.round(len)}px`, transform: `translate(${Math.round(a.x)}px,${Math.round(a.y - 2)}px) rotate(${Math.atan2(b.y - a.y, b.x - a.x).toFixed(3)}rad)`, zIndex: z + 1, opacity: f.op });
    Object.assign(hand.style, { transform: `translate(${Math.round(b.x - 2)}px,${Math.round(b.y - 2)}px)`, zIndex: z + 1, opacity: f.op });
  });
}
function kid(G, i, who = `kid${i}`) {
  const { S, P } = G, k = LF_CAST[i];
  const sp = S[P.warm ? `kid${i}Open` : `kid${i}`];
  const f = figure(G, who, sp, { sleeve: cssOf(P.warm ? k.S : k.J), shoulder: [5, 19], down: [9, 10] });
  if (P.warm) f.arms.forEach(([line]) => { line.style.background = `linear-gradient(90deg,${cssOf(k.S)} 40%,${skin} 40%)`; });
  if (P.cold) pin(f, S.scarf, "scarf");
  if (P.hoods) pin(f, S[`hood${i}`], "hood");
  if (P.snow) pin(f, S.headSnow, "snow");
  return f;
}
function farmer(G) {
  const { S, P } = G;
  const f = figure(G, "buer", S.buer, { sleeve: LF_PAL.q, shoulder: [5, 30], down: [10, 17] });
  f.straps = pin(f, S.straps, "straps");
  if (P.cold) pin(f, S.buerScarf, "scarf");
  if (P.snow) pin(f, S.buerSnow, "snow");
  return f;
}
// the basket: on a back (worn), or standing at a place of its own
function basket(G) {
  const sp = G.S.basket;
  const b = { sp, el: G.thing("basket", 0, 0, 0), x: 0, y: 0, apples: 6, on: null };
  b.draw = () => {
    if (b.on) { b.x = b.on.x - b.on.face * 14; b.y = b.on.y - 14; }
    G.put(b.el, sp, b.x, b.y, b.on ? Z(b.on.y) - 1 : b.z ?? Z(b.y));
    if (b.on) b.el.style.opacity = b.on.op;
    b.el.dataset.on = b.on ? "back" : "ground";
    b.el.dataset.apples = b.apples;
    setFrame(b.el, sp, b.apples > 4 ? 0 : b.apples > 2 ? 1 : b.apples > 0 ? 2 : 3);
  };
  const render = G.render;
  G.render = () => { render(); if (!G.run.dead) b.draw(); };
  return b;
}
// arm poses
const POSE = {
  side: () => [null, null],
  up: (s) => [[-10 - s, 38], [10 + s, 38]],
  clapOpen: () => [[-11, 24], [11, 24]],
  clapShut: () => [[-1, 23], [1, 23]],
  cup: () => [[-3, 13], [3, 13]],
  pocket: () => [null, [5, 11]],
  mouth: () => [null, [3, 24]],
};
const pose = (f, name, s = 0) => { f.hands = POSE[name](s); };
// Two neighbours take hands, a's hand i and b's hand j meeting low between them. At the oval's ends, where both
// use the hand on the same side, they meet outside the two bodies.
function join(G, a, b, i, j) {
  const mid = () => {
    const p = shoulderOf(G, a, i), q = shoulderOf(G, b, j);
    // (halfway; where the two stand almost one behind the other, a little out to the side of both)
    const x = (p.x + q.x) / 2 + (i !== j ? 0 : (i ? 1 : -1) * Math.max(0, 7 - Math.abs(p.x - q.x) / 2));
    // (never up at the face of the one in front)
    return { x: x - G.cx, y: Math.max((p.y + q.y) / 2 + 3, Math.max(p.y, q.y) - 1) - G.floor };
  };
  a.hands[i] = mid;
  b.hands[j] = mid;
}
// the ring's hands as it stands: members in the order round (leftwards along the front, rightwards at the back, so
// each child has one hand for the one before and one for the one after); closed: the last holds the first; gap: a
// pair left open
function holdRing(G, list, closed = true, gap = null, away = []) {
  list.forEach((f) => pose(f, "side"));
  const n = list.length, front = (f) => f.y > -G.L.ry;
  for (let i = 0; i < n - (closed ? 0 : 1); i++) {
    const a = list[i], b = list[(i + 1) % n];
    if (away.includes(a) || away.includes(b)) continue;
    if (!gap || !gap.includes(a) || !gap.includes(b)) join(G, a, b, front(a) ? 0 : 1, front(b) ? 1 : 0);
  }
}
// the hands in the bow: neighbours of a half, both standing in their places
function holdBow(G, away = []) {
  G.kids.forEach((f) => pose(f, "side"));
  for (const half of G.L.halves) half.slice(1).forEach((i, k) => {
    const a = G.kids[half[k]], b = G.kids[i];
    if (!away.includes(a) && !away.includes(b)) join(G, a, b, 1, 0);
  });
}
// all the children step from where they stand to their places at once, hands let go
async function shift(G, places, ms) {
  const from = G.kids.map((f) => [f.x, f.y]);
  G.kids.forEach((f) => pose(f, "side"));
  await G.anim(ms, (t) => {
    G.kids.forEach((f, i) => {
      const [x, y] = from[i], [u, v] = places[i];
      f.x = x + (u - x) * t;
      f.y = y + (v - y) * t;
      if (Math.abs(u - x) > 4) f.face = u > x ? 1 : -1;
      f.frame = t < 1 ? (Math.floor(t * 7) % 2 ? 2 : 1) : 0;
    });
    lean(G);
  });
  G.kids.forEach((f) => { f.face = 1; });
}
// walk a figure along points; long: the farmer's slow long steps
async function walk(G, f, points, speed, o = {}) {
  for (const [x, y] of points) {
    const x0 = f.x, y0 = f.y, d = Math.hypot(x - x0, y - y0);
    if (d < 1) continue;
    if (!o.keep && Math.abs(x - x0) > 4) f.face = x > x0 ? 1 : -1;
    const ms = (d / speed) * 1000, step = o.step || 200;
    await G.anim(ms, (t) => {
      f.x = x0 + (x - x0) * t;
      f.y = y0 + (y - y0) * t;
      f.frame = Math.floor((t * ms) / step) % 2 ? 2 : 1;
      if (o.each) o.each(t);
    });
  }
  f.frame = 0;
  G.render();
}
const fadeFig = (G, f, from, to, ms = 500) => G.anim(ms, (t) => { f.op = from + (to - from) * t; });

// ---- the group
const lampBg = (a) => `radial-gradient(circle,rgba(255,205,110,${a}) 0%,rgba(255,185,90,${a / 2}) 45%,rgba(255,175,80,0) 72%)`;
function lantern(G, i) {
  const { S, P } = G, el = G.thing(`lantern${i}`, 0, 0, 0);
  el.dataset.lf = "lantern";
  const size = P.fog ? 46 : 22;
  el.insertAdjacentHTML("afterbegin", steadyGlowHtml(size, 7, 8, { opacity: P.fog ? 0.85 : 0.9, bg: lampBg(P.fog ? 0.55 : 0.75) }));
  if (P.lanternCaps) el.insertAdjacentHTML("beforeend", imgHtml(S.lanternCap, Math.round((S[`lantern${i}`].w - S.lanternCap.w) / 2), 0, { attrs: 'data-look="cap"' }));
  return el;
}
const lanternAt = (G, el, x, y, z) => G.put(el, G.S.lantern0, x, y, z);
function hang(G, el, i) {
  G.pyr.appendChild(el);
  lanternAt(G, el, HOOKS[i][0], HOOKS[i][1], Z(-G.L.ry) + 2);
  el.dataset.hung = i;
  if (G.P.sway) sway(el, G.P.sway, { origin: "50% 0%", k: 0.8 });
}
// The group as a sequence finds it. ready: the pyramid alone.
function buildGroup(run, S, P, L) {
  const G = stage(run, S, P, L);
  G.pyr = G.add(`<div data-lf="frame" style="position:absolute;left:0;top:0;width:${G.W}px;height:${G.H}px;z-index:${Z(-L.ry)}"></div>`);
  G.thing("pyramid", 0, -L.ry + 1, 1, P.snow ? 1 : 0, G.pyr);
  if (P.sway) sway(G.pyr, P.sway, { origin: `${G.cx}px ${G.floor - L.ry}px`, k: 0.35 });
  G.kids = [];
  if (P.play === "ready") return G;
  HOOKS.forEach((h, i) => { if (i < P.lanterns) hang(G, lantern(G, i), i); });
  for (let i = 0; i < L.n; i++) G.kids.push(kid(G, i));
  G.kids.forEach((f, i) => Object.assign(f, ringAt(L, L.base[i], P.tight)));
  if (P.full) holdRing(G, G.kids);
  else {
    L.bringers.forEach((i) => { G.kids[i].op = 0; });
    // on a narrow card the two who wait hold hands beside the pyramid
    if (L.narrow) L.holders.forEach((i, k) => Object.assign(G.kids[i], { x: -70 + k * 24, y: -6 - k * 3 }));
    // (the waiting pair stands beside the oval, side by side)
    if (L.narrow) join(G, G.kids[L.holders[0]], G.kids[L.holders[1]], 1, 0);
    else holdRing(G, L.holders.map((i) => G.kids[i]), false);
  }
  lean(G);
  if (P.buerStands) {
    G.buer = farmer(G);
    Object.assign(G.buer, { x: L.stand, y: -5, face: -1 });
    G.buer.straps.remove();
    G.basket = basket(G);
    Object.assign(G.basket, { x: L.spot, y: -3, apples: 0 });
  }
  G.render();
  return G;
}
const lean = (G) => { if (G.P.lean) G.kids.forEach((f) => { f.lean = f.x > 6 ? -9 : f.x < -6 ? 9 : 0; }); };
// something rising in front of the figures
function inFront(G, sp, x, y, o) {
  rise(G.run, G.root, sp, x, y, o);
  G.root.lastElementChild.style.zIndex = 999;
}
function lfBreath(G, f) {
  if (G.P.cold) inFront(G, G.S.cloud, G.cx + f.x + 12, G.floor + f.y - f.hop - 19, { up: 8, dx: 6, ms: 1400, cls: "lf-cloud" });
}
// a note over a singer's head: it rises and stays clear to see until it is nearly gone
function note(G, x, y) {
  const sp = G.S.note, el = frameEl(sp, 0, x - sp.w / 2, y - sp.h, { cls: "lf-note" });
  el.style.zIndex = 999;
  G.root.appendChild(el);
  const at = (up, opacity, offset) => ({ transform: `translate(0px,${-up}px)`, opacity, offset });
  G.run.fx(el, [at(0, 0, 0), at(3, 1, 0.15), at(12, 1, 0.8), at(14, 0, 1)], { duration: 1300, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
function sing(G, list, k) {
  const f = list[k % list.length];
  // over the singer, but above every head of the ring and beside the top lantern
  note(G, G.cx + (f.x < 0 ? -1 : 1) * Math.max(18, Math.abs(f.x)), G.floor - 2 * G.L.ry - 43);
  [0, 2, 3, 5].forEach((d) => lfBreath(G, list[(k + d) % list.length]));
}

// ---- the sequences
const beat = (G, v) => { G.root.dataset.beat = v; };
// eight steps round: from phi by turn degrees, singing
async function dance(G, turn) {
  const { L, P } = G, steps = P.quick ? 16 : 8, ms = P.quick ? 230 : P.warm ? 640 : 500;
  for (let s = 0; s < steps; s++) {
    const from = G.phi || 0, to = from + turn / steps;
    if (s % (P.quick ? 4 : 2) === 0) sing(G, G.kids, s + (turn > 0 ? 0 : 3));
    await G.anim(ms, (t) => {
      G.phi = from + (to - from) * t;
      G.kids.forEach((f, i) => { Object.assign(f, ringAt(L, L.base[i] + G.phi, P.tight)); f.hop = t > 0.2 && t < 0.8 ? 2 : 0; f.frame = t < 1 ? 1 + (s % 2) : 0; });
      lean(G);
      holdRing(G, G.kids);
    });
  }
}
async function claps(G) {
  const who = G.buer ? [...G.kids, G.buer] : G.kids;
  for (let i = 0; i < 2; i++) {
    who.forEach((f) => pose(f, "clapOpen"));
    if (G.buer) G.buer.hands = [[-10, 27], [10, 27]];
    await G.anim(260);
    who.forEach((f) => pose(f, "clapShut"));
    if (G.buer) G.buer.hands = [[-1, 27], [1, 27]];
    G.root.dataset.claps = +(G.root.dataset.claps || 0) + 1;
    await G.anim(300);
  }
  if (G.buer) pose(G.buer, "side");
}
// two come in with their lanterns, hang them with both hands, and join
async function bring(G, D) {
  const { L, P } = G;
  const list = L.bringers.map((i, k) => {
    const f = G.kids[i], side = k ? -1 : 1, hook = HOOKS[4 + (k ? 0 : 1)], n = 4 + (k ? 0 : 1);
    Object.assign(f, { x: side * (L.W / 2 - 14), y: 0, op: 0 });
    const lamp = lantern(G, n), at = { x: f.x, y: -6 };
    lamp.dataset.carried = k;
    const place = () => lanternAt(G, lamp, at.x, at.y, Z(f.y) + 2);
    lamp.style.opacity = "0";
    place();
    f.hands = [() => ({ x: at.x - 10, y: at.y - 3 }), () => ({ x: at.x + 10, y: at.y - 3 })];
    return { f, side, hook, n, lamp, at, place };
  });
  await Promise.all(list.map(async (b) => {
    const { f, at, lamp } = b;
    const carry = () => { at.x = f.x; at.y = f.y - 6; b.place(); };
    await Promise.all([
      G.anim(500, (t) => { f.op = t; lamp.style.opacity = t; }),
      walk(G, f, [[b.side * 16, -1]], P.quick ? 80 : 40, { each: carry }),
    ]);
    carry();
  }));
  beat(G, "hang");
  // up to the branch, held by both hands until it hangs
  // out to the side, up beside the face, and in over the head: the lantern never hides who carries it
  await G.anim(1100, (t) => list.forEach((b) => {
    const out = Math.min(1, t / 0.3), up = Math.min(1, Math.max(0, (t - 0.3) / 0.4)), over = Math.max(0, (t - 0.7) / 0.3);
    b.at.x = b.f.x + b.side * 16 * out * (1 - over) + (b.hook[0] - b.f.x) * over;
    b.at.y = b.f.y - 6 + (b.hook[1] - 3 - b.f.y + 6) * up + 3 * over;
    b.place();
  }));
  await G.anim(1100);
  list.forEach((b) => { delete b.lamp.dataset.carried; hang(G, b.lamp, b.n); });
  diaryMark(D, "hung");
  await G.tick(150);
  beat(G, "empty");
  list.forEach((b) => pose(b.f, "side")); // the hands come away empty
  await G.anim(600);
  // and they take their places; the ring closes
  await Promise.all(L.bringers.map((i) => walk(G, G.kids[i], [Object.values(ringAt(L, L.base[i], P.tight))], 45)).concat(
    L.narrow ? L.holders.map((i) => { return walk(G, G.kids[i], [Object.values(ringAt(L, L.base[i], P.tight))], 45); }) : []));
  lean(G);
  holdRing(G, G.kids);
  G.render();
}
async function ringScene(G, D) {
  const full = G.P.full || G.closed;
  if (!full) {
    beat(G, "wait");
    await G.anim(900);
    await bring(G, D);
    G.closed = true;
  }
  holdRing(G, G.kids);
  beat(G, "closed");
  await G.anim(800);
  for (let r = 0; r < (full ? 2 : 1); r++) {
    beat(G, "round");
    holdRing(G, G.kids);
    await dance(G, 60);
    beat(G, "clap");
    G.kids.forEach((f) => { f.hop = 0; });
    await claps(G);
    beat(G, "back");
    holdRing(G, G.kids);
    await dance(G, -60);
  }
  G.kids.forEach((f) => { f.hop = 0; f.frame = 0; });
  holdRing(G, G.kids);
  beat(G, "stand");
  await G.anim(900);
}
// the crooked finger: the hand held out towards dir, curling in and out
async function beckon(G, f, dir, lift = 0) {
  f.face = dir;
  const finger = G.add(`<i data-lf="finger" style="position:absolute;left:0;top:0;width:3px;background:${skin};box-shadow:0 0 0 1px #2b2420;z-index:999"></i>`);
  for (let i = 0; i < 4; i++) {
    f.hands = [null, null];
    f.hands[dir > 0 ? 1 : 0] = i % 2 ? [dir * 15, 34 + lift] : [dir * 20, 30 + lift];
    G.root.dataset.beckon = i;
    const [hx, h] = f.hands[dir > 0 ? 1 : 0], curled = i % 2;
    Object.assign(finger.style, { height: `${curled ? 3 : 7}px`, transform: `translate(${Math.round(G.cx + f.x + hx + (curled ? -3 * dir : 0))}px,${Math.round(G.floor + f.y - h - (curled ? 4 : 8))}px)` });
    await G.anim(320);
  }
  finger.remove();
}
async function buerScene(G, D) {
  const { L, P, S } = G, kids = G.kids;
  holdRing(G, kids);
  beat(G, "stand");
  await G.anim(900);
  diaryMark(D, "farmer");
  // the ring opens to a bow, and the ground before the pyramid is free
  beat(G, "open");
  await shift(G, L.bow, 1400);
  holdBow(G);
  const b = G.buer = farmer(G), bk = G.basket = basket(G);
  // on foot from the side with more room, past the children of that half
  const box = G.root.getBoundingClientRect(), side = box.left > innerWidth - box.right + 1 ? -1 : 1;
  Object.assign(b, { x: side * (L.W / 2 + 40), y: 3, op: 0, face: -side });
  bk.on = b;
  G.render();
  beat(G, "enter");
  const slow = { step: 480 }, speed = P.quick ? 50 : 30;
  await Promise.all([fadeFig(G, b, 0, 1, 400), walk(G, b, [[side * (L.pace + 30), 3], [side * L.pace, 0]], speed * 2, { step: 260 })]);
  beat(G, "round");
  await walk(G, b, [[-side * L.pace, 0], [L.pace, 0], [L.call, 0]], speed, slow);
  const tail = [];
  const follow = () => tail.forEach((k, i) => {
    const ahead = i ? tail[i - 1] : b;
    k.hands = [null, null];
    k.hands[1] = () => ({ x: ahead.x - (i ? 3 : 9), y: ahead.y - (i ? 14 : 16) }); // holding the smock
  });
  for (let n = 0; n < 2; n++) {
    beat(G, `beckon${n + 1}`);
    await beckon(G, b, -1, n * 18); // the second over the first one's head
    const c = kids[L.picks[n]], last = n ? tail[n - 1] : b;
    tail.push(c);
    // the child lets go and comes to the end of the tail
    holdBow(G, tail);
    follow();
    c.hands = [null, null];
    await walk(G, c, [[last.x - (n ? 20 : 22), 2]], 45);
    b.face = 1;
    c.face = 1;
    follow();
    beat(G, `tail${n + 1}`);
    // three steps, the tail behind him
    const x0 = b.x, xs = tail.map((k) => k.x);
    await G.anim(1200, (t) => {
      b.x = x0 + 10 * t;
      b.frame = Math.floor(t * 5.99) % 2 ? 0 : 1;
      tail.forEach((k, i) => { k.x = xs[i] + 10 * t; k.frame = Math.floor(t * 5.99) % 2 ? 2 : 1; });
    });
    b.frame = 0;
    tail.forEach((k) => { k.frame = 0; });
    await G.anim(600);
  }
  // the last line: they stamp and wave at him; he throws up his hands and hurries into the open middle
  beat(G, "chase");
  const x0 = b.x;
  for (let i = 0; i < 9; i++) {
    kids.forEach((k, j) => { k.frame = (i + j) % 2 ? 3 : 0; pose(k, "up", (i + j) % 2 ? 1 : -2); });
    b.hands = [[-13, 46 - (i % 2) * 2], [13, 46 - (i % 2) * 2]];
    b.face = 1;
    if (i > 2 && i < 7) { b.x = x0 + (i - 2) * 4; b.frame = i % 2 ? 1 : 2; } else b.frame = 0;
    await G.anim(260);
  }
  beat(G, "home");
  kids.forEach((k) => { k.frame = 0; pose(k, "side"); });
  pose(b, "side");
  await Promise.all(L.picks.map((i) => walk(G, kids[i], [L.bow[i]], 70, { step: 150 })));
  kids.forEach((k) => { k.face = 1; });
  lean(G);
  holdBow(G);
  // he laughs, slips the straps off and stands the basket in the middle
  beat(G, "laugh");
  for (let i = 0; i < 4; i++) { b.hop = i % 2 ? 0 : 2; await G.anim(150); }
  await walk(G, b, [[14, 1]], 40);
  b.face = 1;
  b.hands = [[-3, 29], [3, 29]];
  await G.anim(400);
  const from = { x: b.x - 14, y: b.y - 14 }, to = { x: 0, y: -6 };
  bk.on = null;
  b.straps.remove();
  b.hands = [() => ({ x: bk.x - 6, y: bk.y - 16 }), () => ({ x: bk.x + 6, y: bk.y - 16 })];
  await G.anim(800, (t) => { bk.x = from.x + (to.x - from.x) * t; bk.y = from.y + (to.y - from.y) * t; });
  b.hands = [null, null];
  beat(G, "apples");
  // an apple into each child's two hands, side after side; each goes into a pocket. The child steps out of the
  // bow to him, so that he stands beside it and hides nobody.
  const apple = G.thing("apple", bk.x, bk.y - 30, 999);
  apple.style.opacity = "0";
  const rim = () => ({ x: bk.x, y: bk.y - 30 });
  // (in the farmer's hand just under the hand's own layer, so that the hand is seen; on the child's hands above)
  const set = (p, z, op = 1) => { G.put(apple, S.apple, p.x, p.y, z); apple.style.opacity = op; };
  const away = [], back = [];
  for (const i of L.give) {
    const c = kids[i], [sx, sy] = L.bow[i], side = sx > 0 ? 1 : -1, hand = side > 0 ? 1 : 0;
    away.push(c);
    holdBow(G, away);
    // forwards first, then along the front, below the faces of those who stay
    await Promise.all([walk(G, c, [[sx, 3], [side * 36, 3]], 110, { step: 140 }), walk(G, b, [[-side * 14, 1]], 90, { step: 170 })]);
    c.face = 1;
    b.face = side;
    b.hands = [null, null];
    b.hands[hand] = () => rim();
    bk.apples -= 1;
    G.render(); // the hand is there before the apple shows
    set(rim(), Z(b.y));
    await G.anim(250);
    pose(c, "cup");
    const held = () => ({ x: b.x + side * 13, y: b.y - 14 });
    const inHand = (p) => ({ x: p.x + side * 3, y: p.y }); // the apple beyond the hand, clear of the arm
    await walk(G, b, [[side * 4, 1]], 60, { keep: true, step: 170, each: () => { b.hands[hand] = held; set(inHand(held()), Z(b.y)); } });
    b.hands[hand] = held;
    const a0 = held(), a1 = { x: c.x - side * 4, y: c.y - 13 };
    await G.anim(300, (t) => { const p = { x: a0.x + (a1.x - a0.x) * t, y: a0.y + (a1.y - a0.y) * t }; b.hands[hand] = () => p; set(inHand(p), Z(b.y)); });
    set({ x: c.x, y: c.y - 13 }, Z(c.y) + 1);
    G.root.dataset.given = +(G.root.dataset.given || 0) + 1;
    b.hands = [null, null];
    await G.anim(250);
    // into the pocket
    pose(c, "pocket");
    await G.anim(350, (t) => set({ x: c.x + 5 * t, y: c.y - 13 + 6 * t }, Z(c.y) + 1, t < 0.6 ? 1 : (1 - t) / 0.4));
    apple.style.opacity = "0";
    pose(c, "side");
    // back to its place, while the next comes out on the other side
    back.push(walk(G, c, [[side * Math.abs(sx), 3], [sx, sy]], 110, { step: 140 }).then(() => { c.face = 1; away.splice(away.indexOf(c), 1); holdBow(G, away); }));
  }
  await Promise.all(back);
  apple.remove();
  // he takes the empty basket up and walks it to the pyramid's side while the bow closes to the ring again
  beat(G, "aside");
  await walk(G, b, [[bk.x - 14, 1]], 60, { step: 200 });
  b.face = 1;
  b.hands = [() => ({ x: bk.x - 6, y: bk.y - 18 }), () => ({ x: bk.x + 6, y: bk.y - 18 })];
  await G.anim(300, (t) => { bk.y = -6 - 4 * t; });
  // (in front of those he passes on the way, and in his hands)
  const carry = () => { bk.x = b.x + 14; bk.y = b.y - 10; bk.z = Z(b.y); };
  await Promise.all([
    walk(G, b, [[L.spot - 14, 3]], 55, { each: carry }),
    (async () => { await G.tick(300); await shift(G, kids.map((k, i) => Object.values(ringAt(L, L.base[i], P.tight))), 1400); lean(G); holdRing(G, kids); })(),
  ]);
  const y0 = bk.y;
  await G.anim(350, (t) => { bk.x = L.spot; bk.y = y0 + (-3 - y0) * t; });
  delete bk.z;
  b.hands = [null, null];
  await walk(G, b, [[L.spot, 3], [L.stand, -5]], 60);
  b.face = -1;
  holdRing(G, kids);
  G.render();
  beat(G, "done");
  G.closed = true;
  await G.anim(900);
}
// the small hours: the dressed pyramid, the farmer alone walks round it, tucks a loose branch in, and goes
async function readyScene(G) {
  const { L, S } = G, y = -L.ry + 1;
  const br = G.branch || (G.branch = G.thing("branch", 27, -30, Z(-L.ry) + 3, 0, G.root));
  br.style.transformOrigin = "0 60%";
  br.dataset.loose = "1";
  const bend = (deg) => { br.style.transform = `rotate(${deg}deg)`; };
  br.style.left = `${G.cx + 14}px`;
  beat(G, "stand");
  await G.anim(800, (t) => bend(34 * t));
  const draw = G.render;
  const b = farmer(G), bk = basket(G);
  Object.assign(b, { x: L.W / 2 - 6, y: 0, op: 0, face: -1 });
  bk.on = b;
  G.render();
  const slow = { step: 440 };
  await Promise.all([fadeFig(G, b, 0, 1, 600), walk(G, b, [[40, y + 4]], 40, slow)]);
  beat(G, "round");
  await walk(G, b, [[30, y - 6], [0, y - 9], [-32, y - 6], [-44, y], [-30, y + 9], [0, y + 12], [40, y + 8]], 44, slow);
  beat(G, "tuck");
  b.face = -1;
  const tip = () => ({ x: br.offsetLeft - G.cx + 14, y: br.offsetTop - G.floor + 5 + (br.dataset.loose ? 6 : 0) });
  b.hands = [tip, null];
  await G.anim(700);
  await G.anim(900, (t) => { bend(34 * (1 - t)); br.style.left = `${G.cx + 14 - 5 * t}px`; });
  delete br.dataset.loose;
  await G.anim(600);
  b.hands = [null, null];
  beat(G, "go");
  await Promise.all([walk(G, b, [[L.W / 2 + 10, -2]], 34, slow), (async () => { await G.tick(900); await G.anim(700, (t) => { b.op = 1 - t; }); })()]);
  [b.el, bk.el, ...b.arms.flat()].forEach((el) => el.remove());
  G.figs.splice(G.figs.indexOf(b), 1);
  G.render = draw;
}

// ---- the call: a house front, the caller under a window
function houseAt(G, x, narrow) {
  const sp = G.S[narrow ? "houseNarrow" : "house"], wins = HOUSE_WIN[narrow ? "narrow" : "wide"];
  const el = G.thing(narrow ? "houseNarrow" : "house", x, 2, 1, G.P.snow ? 1 : 0);
  const i = wins.length - 1, wx = Math.round(x - sp.w / 2 + 2 * (wins[i] + 5) + 2);
  return { el, sp, wx, windows: wins.length, top: 2 - sp.h + 24 };
}
async function callScene(G, D, h, from, to) {
  const { S, P } = G;
  diaryMark(D, "called");
  const c = kid(G, 6, "caller");
  Object.assign(c, { x: from, y: 2, op: 0, face: h.wx > from ? 1 : -1 });
  const under = h.wx - Math.sign(h.wx - from) * 22; // beside the window, not in front of it
  G.render();
  beat(G, "run");
  const speed = Math.max(70, Math.abs(under - from) / 2.6);
  await Promise.all([fadeFig(G, c, 0, 1, 400), walk(G, c, [[under, 2]], speed, { step: 130 })]);
  c.face = 1;
  pose(c, "mouth");
  beat(G, "call");
  G.render();
  const mark = () => inFront(G, S.sound, G.cx + under + 18, G.floor - 10, { up: 8, dx: 6, ms: 1100, cls: "lf-sound" });
  mark();
  lfBreath(G, c);
  await G.anim(1100);
  mark();
  await G.anim(1000);
  // the window lights; a child's head comes up in it and nods
  const win = G.add(`<div data-lf="window" style="position:absolute;left:${G.cx + h.wx - 8}px;top:${G.floor + h.top}px;width:16px;height:18px;overflow:hidden;background:#ffd873;z-index:2;opacity:0"></div>`);
  win.insertAdjacentHTML("beforeend", `<div data-lf="head" style="position:absolute;left:-4px;top:2px;opacity:0;width:${S.kid1.w}px;height:${S.kid1.h}px">${frameHtml(S.kid1, 0, 0, 0)}</div>`);
  const head = win.firstElementChild;
  await G.anim(500, (t) => { win.style.opacity = t; });
  await G.anim(400, (t) => { head.style.opacity = t; });
  beat(G, "nod");
  for (let i = 0; i < 6; i++) { head.style.top = `${i % 2 ? 2 : 5}px`; await G.anim(260); }
  pose(c, "side");
  beat(G, "on");
  await Promise.all([
    walk(G, c, [[to, 2]], Math.max(80, Math.abs(to - under) / 2.5), { step: 130 }),
    (async () => { await G.tick(Math.max(0, (Math.abs(to - under) / Math.max(80, Math.abs(to - under) / 2.5)) * 1000 - 500)); await G.anim(500, (t) => { c.op = 1 - t; }); })(),
  ]);
  [c.el, ...c.arms.flat()].forEach((el) => el.remove());
  G.figs.splice(G.figs.indexOf(c), 1);
  await G.anim(800, (t) => { head.style.opacity = 1 - t; win.style.opacity = 1 - t; });
  win.remove();
}

// ---- where it stands
const GROUP_DECOR = { id: "lf-group" };
const tall = (L) => L.H - 6;
// the cards with a blank band above them first, then the others by how little is written there
const quietest = (cards, spot) => cards.map((c) => [blankCost(c, spot), c]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
// the card for the group: 260 px or more for six, else 170 for four; never the card under the strip
function groupCard(cards) {
  for (const [w, narrow] of [[260, false], [170, true]]) {
    const L = layout(narrow), spot = { w: L.W, up: tall(L) };
    const list = quietest(upperCards(cards.filter((c) => c.room >= spot.up), w, 0.97), spot);
    if (list.length) return { card: list[0], narrow, width: Math.round(list[0].width) };
  }
  return null;
}
function mount(run, st, P, S) {
  const key = [P.play === "ready", P.hoods, P.snow, P.cold, P.fog, P.warm, P.sway, P.tight].join();
  const state = P.play === "ready" ? "empty" : P.buerStands ? "buer" : P.full ? "full" : "waiting";
  const at = groupCard(DECOR.forPass(run.owner));
  const narrow = at ? at.narrow : innerWidth < 260;
  const old = st.G;
  // the group stands on from one sequence to the next, unless the evening or the weather moved on
  const now = old && (old.closed ? (old.buer ? "buer" : "full") : old.state);
  if (old && old.key === key && now === state && old.L.narrow === narrow && (!at || old.L.W <= Math.max(at.width, old.L.narrow ? 170 : 260)) && !!old.d === !!at && !(old.d && old.d.dead)) { old.P = P; return old; }
  if (old) old.drop();
  const L = layout(narrow), G = buildGroup(run, S, P, L);
  Object.assign(G, { key, state });
  st.G = G;
  if (at) {
    let el = at.card.el;
    G.root.dataset.lf = "group";
    G.d = run.decorate({
      id: GROUP_DECOR.id, zone: "centre-top", w: L.W, h: L.H, sink: 4, inset: 2,
      pick: (cs) => {
        let c = cs.find((k) => k.el === el);
        if (!c) { const n = groupCard(cs); c = n && n.narrow === narrow ? n.card : null; if (c) el = c.el; }
        return c ? [c] : [];
      },
      draw: (box) => { G.root.style.top = `${box.h - G.H}px`; box.el.appendChild(G.root); G.card = box.card.el; },
      grow: (box) => fadeIn(box, 700), leave: fadeOut,
    });
    G.drop = () => { const d = G.d; G.root.remove(); if (d && !d.dead) DECOR.retire(d); };
  } else {
    // nothing wide enough: at the bottom of the screen
    G.root.dataset.lf = "group";
    G.root.dataset.sfFixed = "";
    Object.assign(G.root.style, { position: "fixed", left: `${Math.round((innerWidth - L.W) / 2)}px`, top: `${innerHeight - L.H}px` });
    run.stage.appendChild(G.root);
    run.fx(G.root, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
    run.atEnd(() => run.move(G.root, [{ opacity: 1 }, { opacity: 0 }], 800));
    G.drop = () => G.root.remove();
  }
  return G;
}
// The call along another card, past a house front with two windows; without one, a narrow front beside the pyramid.
function callPlace(run, st, G) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.el !== G.card && c.room >= 86);
  // the house front stands where the least is written, along whichever card that is
  const list = upperCards(cards, 170, 0.97).map((c) => [quietX(c, c.left + c.width - 116, 106, 86, c.left + 6, c.left + c.width - 110), c]).sort((a, b) => a[0].cost - b[0].cost);
  if (G.d && list.length) {
    // (of places about as quiet, the one nearest the yard)
    const near = (x) => Math.abs(x[1].top - G.card.getBoundingClientRect().top);
    const [q, card] = list.filter((x) => x[0].cost <= list[0][0].cost * 1.25).sort((a, b) => near(a) - near(b))[0], W = Math.round(card.width) - 4, H = 92;
    const C = stage(run, G.S, G.P, G.L, W, H);
    C.root.dataset.lf = "street";
    const h = houseAt(C, Math.round(q.x + 53 - card.left - card.width / 2), false);
    const d = run.decorate({
      id: "lf-house", zone: "top", inset: 2, sink: 4, h: H,
      pick: (cs) => cs.filter((c) => c.el === card.el),
      draw: (box) => { C.root.style.top = `${box.h - H}px`; box.el.appendChild(C.root); },
      grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
    return { C, d, h, from: -C.cx + 12, to: C.cx - 12 };
  }
  const L = G.L, side = L.narrow ? 1 : -1, x = side * (L.W / 2 - 23);
  const h = houseAt(G, x, true);
  G.run.fx(h.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
  return { C: G, h, from: -side * (L.W / 2 - 16), to: side * (L.W / 2 + 6), own: true };
}

async function lambertusfest(run, ctx) {
  const st = run.lf || (run.lf = {});
  const first = plan(ctx);
  if (first.scene === "none") return run.sleep(2000);
  if (!(await run.settle(1200))) return;
  const S = sprites(), D = diaryOf(run, "lfDate"), P = plan(ctx, D.st);
  try {
    const G = mount(run, st, P, S);
    G.root.dataset.scene = P.play;
    if (P.play === "ready") {
      await readyScene(G);
      st.G.state = "empty";
    } else if (P.play === "call") {
      await G.tick(700);
      const at = st.call || (st.call = callPlace(run, st, G));
      if (at.own) at.C.root.dataset.scene = "call";
      await callScene(at.C, D, at.h, at.from, at.to);
      if (at.own) { run.fx(at.h.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }); await G.tick(650); at.h.el.remove(); st.call = null; }
    } else if (P.play === "farmer") await buerScene(G, D);
    else await ringScene(G, D);
  } catch (e) {
    if (e !== STOP) throw e;
  }
}

defineSeason({
  id: "lambertusfest-de",
  name: "Lambertusfest",
  since: "0.3.3",
  version: 2,
  aka: ["Lambertussingen", "Käskenspiel"],
  cultures: ["germany"],
  date: DATE.fixed(9, 17),
  region: ["Münster", "Münsterland"],
  parts: { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  snowCaps: true,
  play: lambertusfest,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    decor: { name: "the lantern pyramid and the ring", id: GROUP_DECOR.id, min: 1 },
  },
  internals: { ART, LF_PAL, LF_CAST, HOOKS, plan, layout, ringAt, sprites },
});
} // end of the show's own code
}
