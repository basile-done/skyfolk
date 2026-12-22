// palmsonntag-de: Palmsonntag (Western Easter − 7, one day: children carry tall bundles of willow catkins and box, bright with ribbons, along the cards to the church where the priest waits at the door, go in and come out again; in the afternoon a green twig is tucked behind the small wall cross at home and a child takes a decorated stick to a grandparent; at dawn the bundle leans by the door, at dusk and at night the twig stands behind the cross in the lamp light)
//
// The blessing happens inside the church and is not shown: the children go
// in at the door and come out as they went in, and the priest only stands
// there. The wooden donkey with its figure of Christ is left out. The
// bundle is a blessed object: it is carried upright, it leans by the door,
// a twig is taken from it, and nothing else happens to it.
//
// Card-tied: the church with the priest, the house (both run.decorate) and
// every figure (castPass). The scene comes from the phase of the day
// (plan(ctx)). Weather: rain (the children walk under an adult's umbrella,
// the ribbons hang), snow (the bundles held higher, snow on heads and
// roofs), wind (the ribbons stream, the bundles sway), a storm (the walkers
// hurry), freezing (breath), hot (sweat), night and fog (a lantern glow).

// ---- art
// Extra colours: t willow twig, C catkin (shade), Q box leaf, q light leaf,
// h dyed wood shaving, f paper flower, x pole, p the priest's robe, W
// plaster, V the room's wall, R roof tiles, B wood, K a dark opening, I a
// lit window.
const PS_PAL = {
  ...PAL,
  t: "#8a3f2a", m: "#b4b4bc", C: "#c3ccd6", Q: "#2f6b3a", q: "#6fae4e", h: "#f0a330", f: "#f08cb4", x: "#b98a52",
  p: "#4a4458", W: "#efe5cf", V: "#d8c39c", R: "#a2523a", B: "#8a5a32", K: "#3a2f2c", I: "#ffd98a",
};
const CH_PAL = { ...PAL, U: "#f1ece0", V: "#9b4a32", K: "#3b3030", L: "#ffd98a", C: "#6b5a48" };

// The palm bundle, 13 × 32: willow twigs with silver catkins over a bunch
// of box, paper flowers and curled shavings, tied to a long pole with
// ribbons. wind: "calm" the ribbons hang, "wind" they stream back, "rain"
// they cling to the pole.
function bundle(wind = "calm") {
  const g = grid(13, 32), [P, H, V] = pen(g);
  V(6, 14, 31, "x");
  for (const [x, y] of [[1, 3], [4, 0], [8, 0], [11, 2], [0, 7], [12, 7], [6, 1]]) line(g, 6, 13, x, y, "t");
  // box: a dense green bunch over the tie
  [[4, 8], [3, 9], [2, 10], [2, 10], [3, 9], [4, 8]].forEach(([a, b], i) => H(a, b, 8 + i, "Q"));
  for (const [x, y] of [[4, 8], [7, 8], [3, 10], [6, 9], [9, 10], [5, 11], [8, 12], [3, 12], [1, 11], [11, 11], [1, 9], [11, 9]]) { P(x, y, "q"); P(x, y - 1, "Q"); }
  // catkins: silver tufts along the twigs
  for (const [x, y] of [[1, 3], [4, 0], [8, 0], [11, 2], [0, 7], [12, 7], [3, 5], [9, 4], [6, 2], [6, 6]]) { P(x, y, "n"); P(x, y + 1, "C"); }
  for (const [x, y] of [[2, 4], [5, 1], [7, 1], [10, 3], [1, 8], [11, 8], [4, 5], [8, 5]]) P(x, y, "n");
  // paper flowers and shavings
  for (const [x, y, c] of [[3, 9, "f"], [9, 8, "r"]]) { P(x, y - 1, c); P(x - 1, y, c); P(x + 1, y, c); P(x, y + 1, c); P(x, y, "y"); }
  for (const [x, y] of [[6, 11], [7, 12], [2, 12], [10, 12], [5, 7]]) P(x, y, "h");
  H(4, 8, 14, "r");
  if (wind === "wind") {
    line(g, 4, 14, 0, 13, "r"); line(g, 5, 15, 0, 16, "u"); line(g, 5, 16, 1, 18, "y"); line(g, 4, 15, 1, 15, "h");
  } else if (wind === "rain") {
    V(5, 15, 21, "r"); V(7, 15, 23, "u"); V(8, 15, 19, "y");
  } else {
    line(g, 5, 15, 3, 19, "h"); line(g, 8, 15, 10, 21, "r"); line(g, 7, 15, 8, 24, "u"); line(g, 8, 14, 12, 18, "y");
  }
  return out(g);
}
// The bundle leaning on the wall, 18 × 32: its top tipped towards the wall.
const tilted = (rows) => rows.map((r, y) => { const k = Math.floor((31 - y) / 6); return ".".repeat(k) + r + ".".repeat(5 - k); });
const LEAN = ["calm", "wind", "rain"].map((w) => tilted(bundle(w)));
const leanSnow = (rows) => rows.map((r, y) => (y > 2 ? r : [...r].map((c) => (c !== "." && c !== "t" ? "n" : c)).join("")));
LEAN.push(leanSnow(LEAN[0]));

// A child, 10 × 15, facing right, in everyday spring clothes. Roles: H
// hair, J jacket, P trousers or skirt, S socks. o: legs, arm (hold: the
// front hand at (8, 8), high: at (8, 5), swing, out), up (face up).
function child(kind, o = {}) {
  const g = grid(10, 15), [P, H] = pen(g), eye = o.up ? 1 : 2, girl = kind === "girl";
  H(3, 6, 0, "H"); H(2, 7, 1, "H"); H(2, 3, 2, "H"); H(4, 7, 2, "s"); P(2, 3, "H"); H(3, 7, 3, "s"); H(4, 6, 4, "s"); P(6, eye, "k");
  if (girl) { P(1, 2, "H"); P(1, 3, "H"); P(1, 4, "H"); P(2, 4, "H"); }
  H(3, 6, 5, "J"); for (let y = 6; y <= 9; y++) H(3, 6, y, "J");
  if (girl) { H(3, 6, 10, "P"); H(2, 7, 11, "P"); } else { H(3, 6, 10, "P"); H(3, 6, 11, "P"); }
  const [a, b] = o.legs || [0, 0];
  for (let y = 12; y <= 13; y++) { const t = y - 12; P(3 + a * t, y, girl ? "S" : "P"); P(6 + b * t, y, girl ? "S" : "P"); }
  H(3 + a - 1, 3 + a, 14, "a"); H(6 + b, 6 + b + 1, 14, "a");
  P(2, 6, "J"); P(2, 7, "J"); P(2, 8, "s");
  if (o.arm === "hold") { P(7, 6, "J"); P(7, 7, "J"); P(8, 8, "s"); }
  else if (o.arm === "high") { P(7, 6, "J"); P(8, 5, "J"); P(8, 4, "s"); }
  else if (o.arm === "out") { P(7, 6, "J"); P(8, 7, "J"); P(9, 7, "s"); }
  else { const sw = o.sw || 0; P(7, 6, "J"); P(7 + sw, 7, "J"); P(7 + sw, 8, "s"); }
  return out(g);
}
const CLOTHES = {
  boy: { H: "b", J: "u", P: "k", S: "k" },
  girl: { H: "a", J: "r", P: "b", S: "w" },
  lad: { H: "y", J: "e", P: "a", S: "a" },
};
const WALK = [{ legs: [-1, 1], sw: 1 }, {}, { legs: [1, -1], sw: -1 }, {}];
// The child's own frames (no bundle): 0–3 walk, 4 jump, 5 stand, 6 hand
// out, 7 looking up.
const PLAIN_O = [...WALK, { legs: [-1, 1], arm: "out" }, {}, { arm: "out" }, { up: true }];
const plainSheet = (kind) => tint(PLAIN_O.map((o) => child(kind, o)), CLOTHES[kind]);

// An adult, 12 × 21, facing right. Roles: H hair, J coat, P skirt or
// trousers. o: legs, arm (reach: up to the wall, out: a hand forward,
// hold: the umbrella's shaft), up.
function adult(o = {}) {
  const g = grid(12, 21), [P, H] = pen(g), eye = o.up ? 2 : 3;
  H(4, 8, 0, "H"); H(3, 9, 1, "H"); H(3, 4, 2, "H"); H(5, 9, 2, "s"); H(3, 4, 3, "H"); H(5, 9, 3, "s"); P(3, 4, "H"); H(4, 8, 4, "s"); H(5, 7, 5, "s"); P(8, eye, "k");
  for (let y = 6; y <= 12; y++) H(3, 8, y, "J");
  for (let y = 13; y <= 17; y++) H(3, o.skirt ? 9 : 8, y, "P");
  const [a, b] = o.legs || [0, 0];
  for (let y = 18; y <= 19; y++) { const t = y - 18; P(4 + a * t, y, o.skirt ? "s" : "P"); P(7 + b * t, y, o.skirt ? "s" : "P"); }
  H(4 + a - 1, 4 + a, 20, "a"); H(7 + b, 7 + b + 1, 20, "a");
  for (let y = 7; y <= 11; y++) P(2, y, "J");
  P(2, 12, "s");
  if (o.arm === "reach") { P(9, 7, "J"); P(10, 6, "J"); P(10, 5, "J"); P(11, 4, "s"); P(11, 3, "s"); }
  else if (o.arm === "out") { P(9, 7, "J"); P(9, 8, "J"); P(10, 9, "J"); P(11, 9, "s"); }
  else if (o.arm === "hold") { P(9, 9, "J"); P(9, 10, "J"); P(10, 9, "s"); }
  else { const sw = o.sw || 0; P(9, 7, "J"); for (let y = 8; y <= 11; y++) P(9 + (y > 9 ? sw : 0), y, "J"); P(9 + sw, 12, "s"); }
  return out(g);
}
// Frames: 0–3 walk, 4 stand, 5 reach, 6 hand out, 7 looking up.
const GROWN_O = [...WALK, {}, { arm: "reach", up: true }, { arm: "out" }, { up: true }];
const grownSheet = (map, skirt) => tint(GROWN_O.map((o) => adult({ ...o, skirt })), map);
const MOTHER = grownSheet({ H: "a", J: "e", P: "b" }, true);
const GRAND = grownSheet({ H: "m", J: "d", P: "k" }, true);

// The big umbrella over child and bundle, 25 × 7 (the canopy only).
const CANOPY = (() => {
  const g = grid(25, 7), [P, H] = pen(g);
  P(12, 0, "k");
  [[9, 15], [6, 18], [3, 21], [1, 23], [0, 24]].forEach(([a, b], i) => H(a, b, i + 1, "u"));
  for (let x = 0; x < 25; x += 4) { P(x, 6, "u"); P(x + 1, 6, "u"); }
  for (const x of [8, 16]) for (let y = 2; y <= 5; y++) P(x, y, "v");
  return out(g);
})();

// A walker with the bundle, one picture: the child in front of the pole's
// hand. mode: calm, wind, snow (the bundle held higher, snow on it and on
// the hair), rain (an adult beside, the big umbrella over both). Frames:
// 0–3 walk, 4 jump, 5 stand, 6 stand (the bundle swaying).
const BEAR_O = [...WALK, { legs: [-1, 1] }, {}, {}];
const LEANS = [0, -1, 0, 1, -1, 0, -1];
const BEAR_W = 18, BEAR_H = 37, WET_W = 28, WET_H = 41;
function bear(kind, mode, f) {
  const o = BEAR_O[f], snow = mode === "snow", wet = mode === "rain";
  const kid = tint([child(kind, { ...o, arm: snow ? "high" : "hold" })], CLOTHES[kind])[0];
  let pole = bundle(mode === "wind" ? "wind" : wet ? "rain" : "calm");
  if (mode === "wind" && LEANS[f]) pole = pole.map((r, y) => (y < 10 ? (LEANS[f] < 0 ? `${r.slice(1)}.` : `.${r.slice(0, -1)}`) : r));
  if (snow) pole = leanSnow(pole);
  const at = wet ? { kx: 12, ky: 26, by: 7 } : { kx: 3, ky: 22, by: snow ? 1 : 4 };
  let g = blank(wet ? WET_W : BEAR_W, wet ? WET_H : BEAR_H);
  if (wet) {
    const tall = tint([adult({ ...o, arm: "hold", skirt: true })], { H: "a", J: "e", P: "b" })[0];
    g = stamp(g, Array.from({ length: 29 }, (_, y) => (y ? "k" : ".")), 10, 6);
    g = stamp(stamp(g, tall, 0, 20), CANOPY, 3, 0);
  }
  g = stamp(g, kid, at.kx, at.ky);
  // in the wind two long ribbons stream out behind, fluttering
  if (mode === "wind") {
    const grid2 = g.map((r) => [...r]), flap = f % 2;
    line(grid2, 10, at.by + 14, 5, at.by + 13 + flap, "r"); line(grid2, 5, at.by + 13 + flap, 0, at.by + 15 - flap, "r");
    line(grid2, 10, at.by + 16, 6, at.by + 18 - flap, "u"); line(grid2, 6, at.by + 18 - flap, 1, at.by + 17 + flap, "u");
    g = out(grid2);
  }
  g = stamp(g, pole, at.kx + 2, at.by);
  // the hand closes round the pole
  g = stamp(g, ["s"], at.kx + 8, at.ky + (snow ? 4 : 8));
  if (snow) g = stamp(g, [".nnnn.", "nn..nn"], at.kx + 2, at.ky - 1);
  return g;
}
const bearSheet = (kind, mode) => BEAR_O.map((_, f) => bear(kind, mode, f));
const MODES = ["calm", "wind", "snow", "rain"];
const KINDS = ["boy", "girl", "lad"];

// The priest, 9 × 20, facing right: a long plain robe, no face detail.
const PRIEST = [(() => {
  const g = grid(9, 20), [P, H] = pen(g);
  H(3, 6, 0, "a"); H(2, 6, 1, "a"); H(2, 3, 2, "a"); H(4, 6, 2, "s"); P(2, 3, "a"); H(3, 6, 3, "s"); H(4, 5, 4, "s");
  for (let y = 5; y <= 19; y++) H(y < 12 ? 2 : 1, y < 12 ? 6 : 7, y, "p");
  H(3, 5, 5, "w"); P(7, 10, "s"); P(6, 10, "s");
  return out(g);
})()];

// The church (churchRows, helper family church: the plain cross on the
// tower) with a door a child with a tall bundle goes in at. 0 plain, 1 snow.
const CHURCH_W = 32, CHURCH_H = 46;
const church0 = (() => {
  const g = churchRows(CHURCH_W, CHURCH_H, { nave: 18 }).map((r) => [...r]);
  for (let y = CHURCH_H - 14; y < CHURCH_H; y++) for (let x = 3; x <= 5; x++) if (y > CHURCH_H - 14 || x === 4) g[y][x] = "K";
  return out(g);
})();
const CHURCH = [church0, roofSnow(church0, "V", 3)];
const DOOR_PX = 11; // the door's centre in the painted picture (px, unflipped)

// The house, 48 × 36, cut open: the front wall with its door on the left,
// the room on the right with the small plain cross on its wall and a lamp
// on a bracket. 0 by day, 1 lamp lit; 2, 3 the same with snow on the roof.
const CROSS_AT = [37, 14]; // the cross's top left (art px)
const CROSS = ["..a..", "..a..", "aaaaa", "..a..", "..a..", "..a..", "..a.."];
function house(lit) {
  const g = grid(48, 36), [P, H] = pen(g);
  for (let y = 0; y <= 5; y++) H(6 - y, 41 + y, y, "R");
  for (let y = 6; y <= 35; y++) { H(1, 21, y, "W"); H(22, 46, y, "V"); P(22, y, "W"); P(47, y, "W"); }
  H(3, 10, 14, "B"); for (let y = 15; y <= 35; y++) { P(2, y, "B"); P(11, y, "B"); H(3, 10, y, "K"); }
    H(43, 46, 22, "B"); P(45, 21, "B");
  P(45, 18, "y"); H(44, 46, 19, lit ? "I" : "y"); H(44, 46, 20, "k");
  H(12, 46, 35, "a");
  return out(g);
}
const HOUSE = [house(false), house(true)];
HOUSE.push(roofSnow(HOUSE[0], "R"), roofSnow(HOUSE[1], "R"));
// A green twig with catkins at its ends, 11 × 8, to go behind the cross.
const TWIG = (() => {
  const g = grid(11, 8), [P] = pen(g);
  line(g, 0, 7, 10, 1, "Q");
  for (const [x, y] of [[0, 5], [1, 5], [2, 7], [8, 0], [9, 0], [10, 3], [9, 3], [7, 1]]) P(x, y, "q");
  for (const [x, y] of [[1, 4], [10, 0]]) { P(x, y, "n"); P(x, y + 1, "C"); }
  return out(g);
})();
// The decorated stick a child carries to a grandparent, 7 × 15.
const STICK = (() => {
  const g = grid(7, 15), [P, , V] = pen(g);
  V(3, 4, 14, "x");
  for (const [x, y] of [[1, 1], [3, 0], [5, 1]]) { line(g, 3, 5, x, y, "t"); P(x, y, "n"); P(x, y + 1, "C"); }
  for (const [x, y] of [[1, 3], [2, 4], [2, 3], [4, 4], [5, 3], [4, 3], [0, 4], [6, 4]]) P(x, y, "q");
  for (const [x, y] of [[2, 5], [3, 4], [4, 5]]) P(x, y, "Q");
  line(g, 2, 6, 0, 10, "r"); line(g, 4, 6, 6, 9, "y"); P(2, 7, "u"); P(4, 8, "h");
  return out(g);
})();
// Sweets in a hand, 6 × 4.
const SWEETS = [".r..y.", "rnryny", ".r.f..", "..ffnf"];

const art = (frames, o) => ({ frames, pal: PS_PAL, ...o });
const ART = {
  ...Object.fromEntries(KINDS.flatMap((k) => MODES.map((m) => [`${k}_${m}`, art(bearSheet(k, m))]))),
  ...Object.fromEntries(KINDS.map((k) => [`${k}_plain`, art(plainSheet(k))])),
  mother: art(MOTHER), grand: art(GRAND), priest: art(PRIEST),
  church: { frames: CHURCH, pal: CH_PAL }, house: art(HOUSE), lean: art(LEAN), cross: art([CROSS]), twig: art([TWIG]), stick: art([STICK]), sweets: art([SWEETS]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; unit-tested)
// The scene per cell (cell(ctx): 0 the small hours, 1 dawn, 2 morning,
// 3 afternoon, 4 dusk, 5 the evening).
const SCENE = ["waiting", "waiting", "church", "home", "lamp", "lamp"];
const modeOf = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? "rain" : ctx.family === "snow" ? "snow" : windOf(ctx) >= 2 ? "wind" : "calm");
const LEAN_OF = { calm: 0, wind: 1, rain: 2, snow: 3 };
function plan(ctx) {
  const c = cell(ctx), scene = SCENE[c], mode = modeOf(ctx);
  return {
    scene, cell: c, mode,
    // at home the small hours show a grown-up at the door, the dawn a child
    who: scene === "waiting" ? (c === 0 ? "mother" : "girl") : null,
    lit: lampsLit(ctx), snow: ctx.family === "snow", sway: windOf(ctx),
    speed: Math.round(54 * (LOOKS.of(ctx).hurry ? LOOKS.HURRY : 1)),
  };
}
// Which way the church's door and the house's door face their callers: the
// walkers come from the left unless the card has no room there.
const flipFor = (box, l, r, need) => box.x - l < need && r - (box.x + box.w) > box.x - l;

// ---- the decorations
const HOUSE_W = 100, HOUSE_H = 76;
// px from the house box's left to art column ax (the picture mirrored when flipped)
const colX = (flip, ax) => (flip ? HOUSE_W - (ax + 1.5) * 2 : (ax + 1.5) * 2);
function layHouse(run, S, st, el, P) {
  st.house = run.decorate({
    id: "ps-house", zone: "centre-top", at: 0.6, w: HOUSE_W, h: HOUSE_H, inset: 8, sink: 2, pick: onCardEl(el), grow: (b) => fadeIn(b, 800),
    data: { twig: false, lit: P.lit, snow: P.snow, mode: P.mode, sway: P.sway },
    draw: (box) => {
      const d = box.data, c = box.card;
      box.flip = flipFor(box, c.l, c.r, 60);
      const flip = box.flip, put = (sp, f, ax, ay, k) => frameHtml(sp, f, flip ? HOUSE_W - ax * 2 - sp.w : ax * 2, ay * 2, { flip, attrs: `data-k="${k}"` });
      let h = frameHtml(S.house, (d.snow ? 2 : 0) + (d.lit ? 1 : 0), 0, 0, { flip, attrs: 'data-k="house"' });
      // the twig first, the small cross over it
      if (d.twig) h += put(S.twig, 0, CROSS_AT[0] - 3, CROSS_AT[1], "twig");
      h += put(S.cross, 0, CROSS_AT[0], CROSS_AT[1], "cross");
      h += put(S.lean, LEAN_OF[d.mode], 11, 4, "lean");
      if (d.lit) h += steadyGlowHtml(34, colX(flip, 45), 42, { opacity: 0.75 });
      box.el.innerHTML = h;
      const b = box.el.querySelector('[data-k="lean"]');
      if (b && d.sway >= 2) run.fx(b, [{ transform: "rotate(-2.5deg)" }, { transform: "rotate(2.5deg)" }], { duration: d.sway > 2 ? 800 : 1500, direction: "alternate", iterations: Infinity, easing: "ease-in-out" }), (b.style.transformOrigin = "50% 100%");
    },
  });
}
const CH_W = (CHURCH_W + 2) * 2, CH_PX = (CHURCH_H + 2) * 2;
function layChurch(run, S, st, el, P) {
  st.church = run.decorate({
    id: "ps-church", zone: "centre-top", at: 0.8, w: CH_W, h: CH_PX, inset: 8, sink: 2, pick: onCardEl(el), grow: (b) => fadeIn(b, 900),
    data: { snow: P.snow, flip: null },
    draw: (box) => {
      const c = box.card, d = box.data;
      if (d.flip === null) d.flip = flipFor(box, c.l, c.r, 130);
      box.flip = d.flip;
      // the priest waits just beside the door
      const px0 = DOOR_PX + 12;
      box.el.innerHTML = frameHtml(S.church, d.snow ? 1 : 0, 0, 0, { flip: d.flip, attrs: 'data-k="church"' })
        + frameHtml(S.priest, 0, d.flip ? CH_W - px0 - S.priest.w : px0, CH_PX - S.priest.h, { flip: !d.flip, attrs: 'data-k="priest" data-sf-figure="priest"' });
    },
  });
}
const unlay = (st, k) => { if (propLive(st[k], true)) DECOR.retire(st[k]); st[k] = null; };
// The card the church or the house stands on: the first wide enough (not
// the weather card), with blank space above it if there is one; kept.
function homeCard(run, st) {
  const cards = blankFirst(byTop(DECOR.forDecor(run.owner), (c) => c.width >= 180 && c.el !== ownCard(run)), { w: HOUSE_W, up: HOUSE_H });
  if (st.card && cards.some((c) => c.el === st.card)) return st.card;
  unlay(st, "house");
  unlay(st, "church");
  // a wider card rather than the first one, if it is as blank above
  const need = spotNeed({ w: HOUSE_W, up: HOUSE_H }), blank = (c) => !need || !blankCost(c, need);
  const wide = cards.find((c) => c.width >= 300 && blank(c) === blank(cards[0]));
  return (st.card = (wide || cards[0] || {}).el || null);
}
function setup(run, S, st, P) {
  const el = homeCard(run, st), church = P.scene === "church";
  if (!el) return;
  if (church) {
    unlay(st, "house");
    if (!propLive(st.church, true)) layChurch(run, S, st, el, P);
    else propSet(run, st.church, { snow: P.snow }, false);
  } else {
    unlay(st, "church");
    // by dusk the twig is behind the cross; before church there is none
    const twig = P.scene === "lamp" || (P.scene === "home" && !!st.diary.st.twig);
    if (!propLive(st.house, true)) layHouse(run, S, st, el, P);
    propSet(run, st.house, { twig, lit: P.lit, snow: P.snow, mode: P.mode, sway: P.sway }, false);
  }
}
// Where the house or church stands: its box, its card and a leg along it.
function siteOf(d) {
  const box = propLive(d, true) && firstBox(d);
  if (!box) return null;
  const c = box.card;
  return { box, c, flip: box.flip, L: { c, x0: c.l + 4, x1: c.r - 4, y: c.top - (c.cap ? 2 : 0) } };
}

// ---- the cast
const NOROOM = Object.freeze({ noroom: true });
const NAMES = { boy: { name: "boy" }, girl: { name: "girl" }, lad: { name: "lad" } };
// A walker with its bundle.
function bearer(X, kind) {
  const { C, S, run, look, P } = X, wet = P.mode === "rain";
  const sp = S[`${kind}_${P.mode}`];
  return C.actor(sp, NAMES[kind].name, {
    speed: P.speed, cycle: look.hurry ? 340 : 480,
    dress: (el) => LOOKS.dress(run, el, { ...look, acc: null }, { glow: 90, brow: wet ? [2, 56] : [-2, 50], mouth: wet ? [6, 64] : [2, 58] }),
  });
}
// Someone without a bundle: a grown-up, or a child at home.
function person(X, name, sp, o = {}) {
  const { C, S, run } = X, look = o.look || X.look, kid = sp.h < 40;
  return C.actor(sp, name, {
    speed: X.P.speed,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: kid ? [0, -16] : [2, -16], glow: o.glow === false ? 0 : 80, mouth: kid ? [6, 9] : [6, 9] }),
  });
}
const fadeAt = (X, a, x, y, d, f, from, to, ms = 700) => {
  X.C.place(a, x, y, d);
  X.C.pose(a, f, d);
  return $(X.C.move(a.el, [{ ...X.C.at(a, x, y), opacity: from }, { ...X.C.at(a, x, y), opacity: to }], ms));
};
const comeIn = (X, a, x, d, f) => fadeAt(X, a, x, X.L.y, d, f, 0, 1);
const goAway = (X, a, d = a.d, f = 5) => fadeAt(X, a, a.x, a.y, d, f, 1, 0);
const holdAt = async (X, a, f, ms, d) => { X.C.pose(a, f, d); return $(X.C.wait(ms)); };
// A picture from one hand to another.
// The thing is left where it lands (in X.air, taken away with the scene).
async function pass(X, sp, from, to) {
  const el = await X.C.toss(sp, 0, from, to, 14, 650, { keep: true });
  if (!el) throw STOP;
  X.air.push(el);
  return el;
}
// The way to the door over the cards: a route ending on the church's card
// from side s (+1: walking rightwards), at most two legs, the last one
// reaching the door.
function wayTo(run, site, s, door) {
  const cards = DECOR.forPass(run.owner), r = routeToCard(run, site.c.el, s, { cards, room: 80 });
  if (!r) return null;
  const legs = r.legs.slice(Math.max(0, r.k - 1), r.k + 1).map((L) => ({ ...L }));
  const last = legs[legs.length - 1];
  // the last leg starts at its card's far side and ends at the door
  last.x0 = s > 0 ? last.c.l + 20 : last.c.r - 20;
  last.x1 = door;
  return legs;
}
// Children with their bundles along the cards to the church, in at the door
// one by one, out again one by one, and back the way they came.
async function toChurch(X) {
  const { C, P, st, run } = X, site = siteOf(st.church);
  if (!site) throw NOROOM;
  const flip = site.flip, s = flip ? -1 : 1, door = site.box.x + (flip ? CH_W - DOOR_PX : DOOR_PX);
  const legs = wayTo(run, site, s, door);
  if (!legs) throw NOROOM;
  const n = innerWidth < 600 ? 2 : 3, kids = KINDS.slice(0, n).map((k) => bearer(X, k));
  const k = legs.length - 1, gap = P.mode === "rain" ? 72 : 52, lag = (i) => i * Math.round((gap / P.speed) * 1000);
  const back = legs.slice().reverse().map((L) => ({ ...L, x0: L.x1, x1: L.x0 }));
  await Promise.all(kids.map((a, i) => C.wait(lag(i)).then((w) => w && safe(async () => {
    await $(walkRoute(C, legs, { a, g: null }, k, door, {}));
    C.pose(a, 5, s);
    await $(C.wait(250));
    await goAway(X, a, s);
  }))));
  if (kids.some((a) => Math.abs(a.x - door) > 3)) throw STOP;
  // inside; the priest waits at the door
  await $(C.wait(2600));
  await Promise.all(kids.map((a, i) => C.wait(lag(i)).then((w) => w && safe(async () => {
    await fadeAt(X, a, door, legs[k].y, -s, 5, 0, 1, 600);
    await $(walkOff(C, back, { a, g: 0 }, {}));
  }))));
  return true;
}
// At home, the dawn and the small hours: someone comes to the door, looks
// up at the waiting bundle and goes in again.
async function waiting(X) {
  const { P, S, st } = X, site = siteOf(st.house);
  if (!site) throw NOROOM;
  X.L = site.L;
  const flip = site.flip, d = flip ? -1 : 1, x = site.box.x + colX(flip, 6), kid = P.who === "girl";
  const a = person(X, P.who, kid ? S.girl_plain : S.mother, { look: X.indoor });
  await comeIn(X, a, x, d, kid ? 5 : 4);
  await holdAt(X, a, kid ? 5 : 4, 900);
  await holdAt(X, a, 7, 2800);
  await holdAt(X, a, kid ? 5 : 4, 900);
  return goAway(X, a, d, kid ? 5 : 4);
}
// The afternoon: a twig from the bundle goes behind the cross; then a child
// takes a decorated stick to a grandparent at the door and gets sweets.
async function home(X) {
  const { C, S, st, run } = X, site = siteOf(st.house);
  if (!site) throw NOROOM;
  X.L = site.L;
  const flip = site.flip, d = flip ? -1 : 1, at = (ax) => site.box.x + colX(flip, ax);
  const mum = person(X, "mother", S.mother, { look: X.indoor });
  if (!st.diary.st.twig) {
    await comeIn(X, mum, at(7), d, 4);
    await $(C.walk(mum, X.L, at(12)));
    await holdAt(X, mum, 6, 900, d);
    const sprig = wearFrame(mum.el, S.twig, mum.w / 2 + 2, 18, "twig");
    await holdAt(X, mum, 6, 500, d);
    await $(C.walk(mum, X.L, at(31)));
    C.pose(mum, 5, d);
    sprig.style.left = `${mum.w / 2 + 4}px`;
    sprig.style.top = "0px";
    await $(C.wait(800));
    sprig.remove();
    propSet(run, st.house, { twig: true }, false);
    diaryMark(st.diary, "twig");
    await $(C.walk(mum, X.L, at(27)));
    await holdAt(X, mum, 7, 1800, d);
  } else {
    await comeIn(X, mum, at(27), d, 4);
    await holdAt(X, mum, 7, 2200, d);
  }
  await goAway(X, mum, d, 4);
  // the visit: the child along the card to the door
  const gran = person(X, "grandparent", S.grand, { look: X.indoor });
  await comeIn(X, gran, at(7), -d, 4);
  const kid = person(X, "child", S.boy_plain, { look: X.outdoor, glow: false });
  const stick = wearFrame(kid.el, S.stick, kid.w / 2 + 2, 0, "stick");
  const door = at(7) - d * 30, start = d > 0 ? Math.max(site.c.l + 16, door - 120) : Math.min(site.c.r - 16, door + 120);
  C.place(kid, start, X.L.y, d);
  await comeIn(X, kid, start, d, 5);
  await $(C.walk(kid, X.L, door));
  await holdAt(X, kid, 6, 600, d);
  stick.remove();
  const hand = (a, dir, dy) => ({ x: a.x + dir * 12, y: a.y - dy });
  const held = await pass(X, S.stick, hand(kid, d, 8), hand(gran, -d, 14));
  await holdAt(X, gran, 6, 1100, -d);
  const sweets = await pass(X, S.sweets, hand(gran, -d, 24), hand(kid, d, 12));
  await holdAt(X, kid, 7, 1500, d);
  sweets.remove();
  const got = wearFrame(kid.el, S.sweets, kid.w / 2 + 2, 14, "sweets");
  C.pose(kid, -1, -d);
  await $(C.walk(kid, X.L, start));
  await goAway(X, kid, -d);
  held.remove();
  return goAway(X, gran, -d, 4);
}
// Dusk and evening: the twig behind the cross in the lamp light.
async function lamp(X) {
  const { S, st } = X, site = siteOf(st.house);
  if (!site) throw NOROOM;
  X.L = site.L;
  const flip = site.flip, d = flip ? -1 : 1;
  const mum = person(X, "mother", S.mother, { look: X.indoor, glow: false });
  await comeIn(X, mum, site.box.x + colX(flip, 27), d, 4);
  await holdAt(X, mum, 7, 6000);
  await holdAt(X, mum, 4, 4000);
  return goAway(X, mum, d, 4);
}
const SCENES = { church: toChurch, waiting, home, lamp };
// No cards (or none that will do): along the bottom edge, the children with
// their bundles in the morning, one child otherwise.
function stroll(X0) {
  const { run, P, side } = X0, n = P.scene === "church" ? (innerWidth < 600 ? 2 : 3) : 1;
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C, look: X0.outdoor };
    const list = KINDS.slice(0, n).map((k) => bearer(X, k));
    await Promise.all(list.map((a, i) => C.wait(i * 1500).then((ok) => ok && C.stroll(a, side, 11000))));
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.ps || (run.ps = { side: -1 });
  st.diary = diaryOf(run, "psDate", {});
  const side = (st.side = -st.side);
  if (!(await run.settle(1500))) return;
  const P = plan(ctx);
  setup(run, S, st, P);
  const outdoor = LOOKS.of(ctx), indoor = LOOKS.of(ctx, { indoor: true });
  const X0 = { run, S, P, st, side, outdoor, indoor, look: outdoor, air: [] };
  const site = P.scene === "church" ? st.church : st.house;
  if (!propLive(site, true) || !DECOR.forPass(run.owner).length) await stroll(X0);
  else {
    // calm again just before the pass: a dialog opened in the pause holds it
    if (!(await run.sleep(700)) || !(await run.settle(1500))) return;
    let noroom = false;
    try {
      await castPass(run, { side, legs: [], stand: 5, jump: 4 }, async (C) => {
        try { await SCENES[P.scene]({ ...X0, C }); } catch (e) { if (e === NOROOM) noroom = true; else throw e; }
      });
    } finally {
      X0.air.forEach((el) => el.remove());
    }
    if (noroom) await stroll(X0);
  }
  await run.sleep(1500);
}

defineSeason({
  id: "palmsonntag-de",
  name: "Palmsonntag",
  since: "0.3.4",
  aka: ["Palmbuschen", "Palmbesen"],
  cultures: ["germany"],
  date: DATE.westernEaster(-7),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child carrying the palm bundle", select: '[data-sf-actor="boy"]' },
    decor: { name: "the church", id: "ps-church", min: 1 },
  },
  internals: { ART, PS_PAL, CHURCH, PRIEST, CROSS, TWIG, STICK, LEAN, BEAR_W, BEAR_H, WET_W, WET_H, SCENE, MODES, KINDS, bundle, bear, child, plan, modeOf, flipFor },
});
