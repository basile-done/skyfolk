// groningens-ontzet-nl: Groningens Ontzet (Groningen, 28 August, on the 27th when the 28th is a Sunday; morning and afternoon only: in the morning the bells of a tall church tower ring over the roofs and children ride a merry-go-round at the funfair; in the afternoon groomed horses are led one by one on a halter before two judges on a crowded square)
//
// The day in two cells (plan()):
//   morning    the tower's bells swing over two roofs, a grown-up and a child
//              stop beside it and look up (bells); then a parent waves to the
//              children on the merry-go-round (fair).
//   afternoon  on the square (cobbles, a rope, a small crowd) a groom leads a
//              horse up to two judges, it stands, one notes it down, it is
//              led back, the next follows (horses); the merry-go-round turns
//              on another card (fair).
// Weather: umbrellas in rain and storms; in a storm or exceptional weather the
// merry-go-round stands with nobody on it; manes and tails stream in the wind;
// snow on the roofs, the canopy and the heads; lamps and windows lit in fog.

// ---- art
const GO_PAL = {
  ...PAL,
  U: "#b9ae97", q: "#948a76", V: "#54606e", R: "#a2503c", r: "#c0392b", K: "#33302c", G: "#d9a520", A: "#59657a",
  X: "#8a4a26", H: "#b9713f", M: "#2b1d16", // bay
  B: "#4f433b", h: "#7d6e62", // black (its mane M)
  C: "#b0602a", c: "#dc8c4c", m: "#7a3a18", // chestnut
  Z: "#a8a8a6", z: "#d6d6d2", i: "#63615f", // grey
  P: "#2f6f8f", Q: "#4d8a4a", O: "#c9752f", W: "#7a4a86", T: "#54493f", D: "#3a4358", E: "#8a8f96",
  f: "#c9a13a", t: "#6b4a2c", x: "#a9a296",
};
const A = (frames, o = {}) => ({ frames, pal: GO_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });

// Legs 2 px wide from the hip (x, y0) to the foot (fx, y1), a hoof or shoe.
function leg(g, x, fx, y0, y1, col, shoe) {
  for (let y = y0; y < y1; y++) { const at = Math.round(x + ((fx - x) * (y - y0)) / (y1 - y0)); hl(g, at, at + 1, y, col); }
  hl(g, fx, fx + 1, y1, shoe);
}

// A figure facing right, h rows of 10 (child: 8). o: hair, coat, legs, hat.
// Frames: walk 0–3, 4 jump, 5 stand, 6 looking up, 7 waving, 8 noting.
function person(o) {
  const w = o.child ? 8 : 10, h = o.child ? 14 : 19, head = 6, waist = o.child ? 9 : 12;
  const draw = (feet, arm, up) => {
    const g = grid(w, h), x0 = o.child ? 1 : 2, mid = x0 + 2;
    const hy = up ? -1 : 0;
    hl(g, x0 + 1, x0 + 4, hy + 1, o.hair); hl(g, x0, x0 + 4, 2 + hy, o.hair); px(g, x0, 3 + hy, o.hair); px(g, x0, 4 + hy, o.hair);
    if (o.long) { px(g, x0, 5, o.hair); px(g, x0, 6, o.hair); }
    hl(g, x0 + 3, x0 + 4, 2 + hy, "s"); hl(g, x0 + 1, x0 + 5, 3 + hy, "s"); hl(g, x0 + 1, x0 + 5, 4 + hy, "s"); hl(g, x0 + 1, x0 + 4, 4, "s"); hl(g, x0 + 1, x0 + 4, 5, "s");
    px(g, x0 + 4, 3 + hy, "k");
    if (o.hat) { hl(g, x0, x0 + 4, hy + 1, o.hat); hl(g, x0 + 1, x0 + 3, Math.max(0, hy), o.hat); hl(g, x0 + 4, x0 + 6, 2 + hy, o.hat); }
    for (let y = head; y < waist; y++) hl(g, x0 + 1, x0 + 4, y, o.coat);
    const hand = o.child ? waist - 1 : waist - 1;
    leg(g, mid - 1, feet[0], waist, h - 1, o.legs, "k");
    leg(g, mid + 1, feet[1], waist, h - 1, o.legs, "k");
    const sh = head + 1;
    if (arm === "down") { for (let y = sh; y < hand; y++) px(g, mid, y, o.sleeve || "T"); px(g, mid, hand, "s"); }
    else if (arm === "wave") { px(g, mid + 1, sh, o.sleeve || "T"); px(g, mid + 2, sh - 1, o.sleeve || "T"); px(g, mid + 3, sh - 2, o.sleeve || "T"); px(g, mid + 4, sh - 3, "s"); px(g, mid + 4, sh - 4, "s"); }
    else if (arm === "umbrella") { px(g, mid + 1, sh + 1, o.sleeve || "T"); px(g, mid + 2, sh + 1, o.sleeve || "T"); px(g, mid + 3, sh + 1, o.sleeve || "T"); px(g, mid + 4, sh + 1, "s"); }
    else { // a blank board held before them, the hand on it
      const by = head + 2, up2 = arm === "note" ? 1 : 0;
      for (let y = by; y < by + 5; y++) hl(g, mid + 3, mid + 5, y, "n");
      hl(g, mid + 3, mid + 5, by, "E");
      px(g, mid, sh, o.sleeve || "T"); px(g, mid + 1, sh + 1, o.sleeve || "T"); px(g, mid + 2, sh + 2, o.sleeve || "T");
      px(g, mid + 3, by + 3 - up2 * 2, "s"); px(g, mid + 4, by + 3 - up2 * 2, "s");
      if (up2) px(g, mid + 5, by + 1, "k");
    }
    return out(g);
  };
  const a = o.child ? 1 : 2, m = o.child ? 3 : 4;
  const st = [m - 1, m + 1], wide = [a - 1, w - 3];
  const hold = o.arm || "down";
  return [draw(wide, hold), draw(st, hold), draw([a, w - 4], hold), draw(st, hold), draw(wide, hold), draw(st, hold),
    draw(st, hold, true), draw(st, o.arm ? hold : "wave", true), draw(st, o.arm === "board" ? "note" : hold)];
}

// A groom leading a horse on a halter, facing right, 41 × 22: the horse
// (columns 0–26), the groom ahead of it (columns 30–39), the lead rope from
// the noseband to his hand. Frames: walk 0–3, 4 jump, 5 standing square,
// 6–8 standing (the same). o: wind (tail and mane streaming), um (his hand
// out to the umbrella).
const HORSE_BODY = [
  ".....................M.M...",
  ".....................XXX...",
  "....................MXXXX..",
  "...................MMXkXXX.",
  "..................MMXXXXXXX",
  ".................MMXXXXXXXa",
  "................MMXXXXX..aa",
  "...............MMXXXXX.....",
  "....HHHHHHXXXXMMXXXXX......",
  "..HHXXXHHHXXXXXXXXXX.......",
  ".MXXXXXXXXXXXXXXXXXX.......",
  "MMXXXXXXXXXXXXXXXXXX.......",
  "MM.XXXXXXXXXXXXXXXX........",
  "MM.XXXXXXXXXXXXXXXX........",
  "MM..XXXXXXXXXXXXXX.........",
];
const STREAM = {
  1: "...................MMXXX...", 2: ".................MMMXXXXX..", 8: "MMMMHHHHHHXXXXMMXXXXX......",
  9: "MMHHXXXHHHXXXXXXXXXX.......", 10: "MMXXXXXXXXXXXXXXXXXX.......", 11: "M.XXXXXXXXXXXXXXXXXX.......",
  12: "...XXXXXXXXXXXXXXXX........", 13: "...XXXXXXXXXXXXXXXX........", 14: "....XXXXXXXXXXXXXX.........",
};
const WIND_BODY = HORSE_BODY.map((r, y) => STREAM[y] || r);
function rigRows(coat, groom, o = {}) {
  const [X, H, M] = coat;
  const body = (o.wind ? WIND_BODY : HORSE_BODY).map((r) => r.replace(/[XHMa]/g, (ch) => ({ X, H, M, a: "K" })[ch]));
  const G = person({ ...groom, arm: null });
  // hips at columns 4, 7, 13, 16; feet per step (the far pair darker)
  const STEPS = [[2, 9, 11, 18], [4, 7, 13, 16], [6, 5, 15, 14], [4, 7, 13, 16], [3, 7, 13, 16], [4, 7, 13, 16]];
  const hips = [4, 7, 13, 16];
  const frame = (k) => {
    const g = grid(41, 22), f = STEPS[k >= 4 ? 5 : k];
    for (const i of [1, 3]) leg(g, hips[i], f[i], 14, 21, M, "k");
    body.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y, ch)));
    for (const i of [0, 2]) leg(g, hips[i], f[i], 14, 21, X, "k");
    for (const x of [f[0], f[0] + 1, f[2], f[2] + 1]) px(g, x, 20, "n"); // white socks
    G[k >= 4 ? 5 : k].forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, 30 + x, 3 + y, ch)));
    // the halter (a noseband and a cheek strap) and the rope to his hand
    for (const [x, y] of [[24, 4], [24, 5], [23, 6], [23, 3], [22, 2]]) px(g, x, y, "r");
    line(g, 25, 7, 30, 13, "r"); line(g, 30, 13, 33, 14, "r");
    px(g, 33, 14, "s"); px(g, 34, 14, "s");
    if (o.um) { for (const x of [35, 36, 37, 38]) px(g, x, 11, groom.sleeve); px(g, 39, 11, "s"); }
    return out(g);
  };
  return [0, 1, 2, 3, 0, 5, 5, 5, 5].map(frame);
}

// The merry-go-round (46 × 42): a striped canopy, the middle pole, four
// wooden horses on theirs going round, two children riding. Frames: the turn
// (12 steps of 30°) + 12 × (riders aboard) + 24 × (lamps lit).
const WOODEN = [".......nn.", "......nnnk", "kknnnnnnn.", ".knnOOnn..", ".nnnnnnn..", ".n.n..n.n."];
const RIDERS = [[".ff.", "fss.", ".sk.", ".PP.", "PPPs", ".DD."], [".tt.", "ttss", "tsk.", ".OO.", "OOOs", ".QQ."]];
function carousel(rot, riders, lit) {
  let g = grid(46, 42);
  px(g, 22, 0, "G"); px(g, 23, 0, "G"); hl(g, 22, 23, 1, "G");
  for (let y = 2; y <= 10; y++) { const half = 3 + Math.round((y - 2) * 2.45); for (let x = 23 - half; x < 23 + half; x++) px(g, x, y, Math.floor((x - 23 + 100 * 5) / 5) % 2 ? "u" : "y"); }
  for (let x = 0; x < 46; x++) { px(g, x, 11, "u"); px(g, x, 12, x % 4 === 1 ? (lit ? "n" : "y") : "u"); if (x % 4 >= 2) px(g, x, 13, "u"); }
  const mounts = [0, 1, 2, 3].map((k) => { const t = ((rot * 30 + k * 90 + 15) * Math.PI) / 180; return { k, x: Math.round(22.5 + 16 * Math.sin(t)), y: 27 + Math.round(2 * Math.cos(t)), front: Math.cos(t) > 0, fwd: Math.cos(t) > 0 }; });
  const draw = (m) => {
    for (let y = 14; y <= 36; y++) px(g, m.x, y, "G");
    const pic = m.fwd ? WOODEN : mirror(WOODEN);
    const hx = m.x - 4 - (m.fwd ? 0 : 1);
    pic.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, hx + x, m.y + y, ch === "n" ? (m.k % 2 ? "x" : "n") : ch === "O" ? "r" : ch)));
    if (riders && m.k % 2 === 0) { const who = m.fwd ? RIDERS[m.k / 2] : mirror(RIDERS[m.k / 2]); who.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, m.x - 2 + x, m.y - 4 + y, ch))); }
  };
  mounts.filter((m) => !m.front).forEach(draw);
  for (let y = 14; y <= 36; y++) { hl(g, 21, 24, y, "R"); px(g, 22, y, "G"); }
  mounts.filter((m) => m.front).forEach(draw);
  hl(g, 1, 44, 37, "t"); hl(g, 0, 45, 38, "b"); hl(g, 0, 45, 39, "b"); hl(g, 2, 43, 40, "a");
  for (let x = 3; x < 44; x += 5) px(g, x, 39, lit ? "y" : "l");
  hl(g, 4, 6, 41, "a"); hl(g, 39, 41, 41, "a");
  return out(g);
}
const CAROUSEL = [0, 1].flatMap((lit) => [0, 1].flatMap((riders) => Array.from({ length: 12 }, (_, r) => carousel(r, riders, lit))));

// The tower (42 × 54): a plain stone church tower with the plain cross, a
// belfry with a bell in it, rising over two roofs. Frames 0–3: the bell
// swinging, its sound drawn as arcs beside it; 4: at rest.
// hung from a beam: at rest, and swung to one side (the other side mirrored),
// the clapper left behind
const BELL = ["aaaaaaaaa", "...GGG...", "..GGGGG..", "..GGGGG..", "..GGGGG..", ".GGGGGGG.", "....l...."];
const BELL_SWUNG = ["aaaaaaaaa", "...GGG...", "..GGGGG..", ".GGGGG...", ".GGGGG...", "GGGGGGG..", ".....l..."];
function tower(f, lit) {
  const g = grid(42, 54), cx = 20;
  plainCross(g, cx, 0);
  for (let y = 3; y <= 13; y++) { const h = 1 + Math.floor((y - 3) * 0.6); hl(g, cx - h, cx + h, y, "V"); }
  hl(g, cx - 8, cx + 8, 14, "q");
  for (let y = 15; y <= 26; y++) hl(g, cx - 7, cx + 7, y, "U");
  for (let y = 16; y <= 25; y++) hl(g, cx - 4 + (y === 16 ? 1 : 0), cx + 4 - (y === 16 ? 1 : 0), y, "K");
  const bell = [BELL_SWUNG, BELL, mirror(BELL_SWUNG), BELL, BELL][f];
  bell.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, cx - 4 + x, 17 + y, ch)));
  hl(g, cx - 9, cx + 9, 27, "q"); hl(g, cx - 8, cx + 8, 28, "U");
  for (let y = 29; y <= 53; y++) { hl(g, cx - 7, cx + 7, y, "U"); px(g, cx - 7, y, "q"); px(g, cx + 7, y, "q"); }
  for (const y0 of [31, 40]) for (let y = y0; y < y0 + 5; y++) hl(g, cx - 1, cx + 1, y, lit ? "y" : "K");
  for (let y = 48; y <= 53; y++) hl(g, cx - 2 + (y === 48 ? 1 : 0), cx + 2 - (y === 48 ? 1 : 0), y, "a");
  // the roofs, one gabled house each side
  for (const [x0, x1, top, col] of [[0, 13, 36, "R"], [27, 41, 40, "R"]]) {
    const mid = Math.floor((x0 + x1) / 2);
    for (let y = top; y <= 53; y++) { const h = y - top; const a = Math.max(x0, mid - h), b = Math.min(x1, mid + 1 + h); if (y <= top + 7) hl(g, a, b, y, col); else { hl(g, x0 + 1, x1 - 1, y, "t"); } }
    for (const wx of [x0 + 3, x1 - 4]) for (let y = 47; y <= 50; y++) hl(g, wx, wx + 1, y, lit ? "y" : "g");
  }
  if (f < 4) {
    const r = f % 2 ? 4 : 1;
    for (const d of [-1, 1]) { const x = cx + d * (10 + r); px(g, x, 17, "A"); px(g, x + d, 18, "A"); px(g, x + d, 19, "A"); px(g, x + d, 20, "A"); px(g, x + d, 21, "A"); px(g, x, 22, "A"); }
  }
  return out(g);
}
const TOWER = [0, 1].flatMap((lit) => [0, 1, 2, 3, 4].map((f) => tower(f, lit)));

// The square (cobbles, a rope on posts, a small crowd behind it): w art px,
// n people. Frames: 0 dry, 1 umbrellas, 2 snow on their heads.
const COATS = ["P", "Q", "O", "W", "D", "T", "u", "e"], HAIRS = ["t", "f", "k", "a", "E"];
const JUDGES_PLACE = 27; // art px at the right end, with nobody behind the judges
function square(w, n, f) {
  const g = grid(w, 22), step = (w - JUDGES_PLACE - 4) / n;
  for (let i = 0; i < n; i++) {
    const x = Math.round(2 + step * i + (step - 7) / 2), small = i % 4 === 2 ? 3 : i % 3 === 0 ? 0 : 1, top = 6 + small;
    const coat = COATS[(i * 3) % COATS.length], hair = HAIRS[(i * 2 + 1) % HAIRS.length], left = i > n / 2;
    hl(g, x + 2, x + 4, top, hair); hl(g, x + 1, x + 5, top + 1, hair);
    hl(g, x + 2, x + 4, top + 2, "s"); hl(g, x + 2, x + 4, top + 3, "s");
    px(g, left ? x + 1 : x + 5, top + 2, hair);
    px(g, left ? x + 2 : x + 4, top + 2, "k");
    hl(g, x + 1, x + 5, top + 4, coat);
    for (let y = top + 5; y <= 17; y++) hl(g, x, x + 6, y, coat);
    if (i % 5 === 1) { hl(g, x + 1, x + 5, top - 1, "D"); hl(g, x + 1, x + 5, top, "D"); hl(g, x, x + 6, top + 1, "D"); }
    if (f === 2) { hl(g, x + 2, x + 4, top - (i % 5 === 1 ? 2 : 0), "n"); px(g, x + 1, top, "n"); px(g, x + 5, top, "n"); }
    if (f === 1 && i % 2 === 0) {
      const col = i % 4 ? "Q" : "u";
      hl(g, x + 2, x + 6, top - 5, col); hl(g, x, x + 8, top - 4, col); hl(g, x - 1, x + 9, top - 3, col);
      for (let y = top - 2; y <= top + 5; y++) px(g, x + 7, y, "k");
    }
  }
  hl(g, 0, w - 1, 15, "f");
  for (let x = 1; x < w; x += 18) for (let y = 14; y <= 19; y++) px(g, x, y, "a");
  for (let y = 19; y <= 21; y++) for (let x = 0; x < w; x++) px(g, x, y, (x + (y % 2) * 2) % 5 === 0 ? "E" : f === 2 ? "n" : "x");
  return out(g);
}
const SQUARE_WIDE = [0, 1, 2].map((f) => square(148, 11, f));
const SQUARE_NARROW = [0, 1, 2].map((f) => square(82, 5, f));

// ---- the cast
const HORSES = [["C", "c", "m"], ["Z", "z", "i"], ["X", "H", "M"], ["B", "h", "M"]];
const GROOMS = [
  { hair: "t", coat: "Q", legs: "D", sleeve: "Q" },
  { hair: "f", coat: "P", legs: "T", sleeve: "P", long: true },
  { hair: "k", coat: "O", legs: "D", sleeve: "O", hat: "D" },
  { hair: "a", coat: "W", legs: "T", sleeve: "W" },
];
const PEOPLE = {
  judgeA: { hair: "E", coat: "D", legs: "K", sleeve: "D", hat: "t", arm: "board" },
  judgeB: { hair: "a", coat: "T", legs: "D", sleeve: "T", long: true, arm: "board" },
  grown: { hair: "a", coat: "e", legs: "D", sleeve: "e", long: true },
  child: { child: true, hair: "f", coat: "r", legs: "D", sleeve: "r" },
  parent: { hair: "t", coat: "P", legs: "K", sleeve: "P" },
};
// dark glasses: two pixels, the eye and one towards the ear (the nose stays skin)
const found = shadesAt([], true);
const eyes = (f) => { const at = found(f, 0); return at && [at[0], at[1], at[1] + 1]; };
const body = (name, frames, um) => ({
  [name]: A(frames), [name + "Snow"]: strip(snowTop(frames, { rel: true })), [name + "Shades"]: strip(shadesOn(frames, eyes)),
  ...(um ? { [name + "Um"]: A(um) } : {}),
});
// the groom's eye on the rig (columns 28–37): for his shades
const rigEye = (f) => { for (let y = 0; y < 12; y++) { const x = f[y].indexOf("sks", 30); if (x >= 0) return [y, x, x + 1]; } return null; };
const RIGS = {};
for (let i = 0; i < 4; i++) for (const w of [0, 1]) {
  const f = rigRows(HORSES[i], GROOMS[i], { wind: w });
  RIGS[`rig${i}${w}`] = A(f);
  RIGS[`rig${i}${w}Um`] = A(rigRows(HORSES[i], GROOMS[i], { wind: w, um: true }));
}
const rig0 = rigRows(HORSES[0], GROOMS[0]);
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([n, o]) => Object.entries(body(n, person(o), o.arm ? null : person({ ...o, arm: "umbrella" }))))),
  ...RIGS,
  rigSnow: strip(snowTop(rig0, { rel: true, maxRow: 5 })), rigShades: strip(shadesOn(rig0, rigEye)),
  carousel: A(CAROUSEL), carouselSnow: strip(snowTop([CAROUSEL[0]], { maxRow: 12 })),
  tower: A(TOWER), towerSnow: strip(snowTop([TOWER[4]], { maxRow: 45, skip: "C" })), // the cross stays bare
  squareWide: A(SQUARE_WIDE), squareNarrow: A(SQUARE_NARROW),
  hand: strip([["sss", "sss"]]), // on the umbrella's shaft, over it
};
const sprites = lazyArt(ART);

// ---- the plan (pure; unit-tested)
const SCENES = Object.freeze(["bells", "horses", "fair"]);
const openerOf = (ctx) => (ctx.phase === "morning" || ctx.phase === "dawn" || (ctx.phase === "night" && ctx.rising === true) ? "bells" : "horses");
function plan(ctx) {
  const f = ctx.family, wild = f === "storm" || f === "exceptional", wet = f === "rain" || f === "storm";
  return {
    opener: openerOf(ctx), scene: "fair",
    turning: !wild, wind: windOf(ctx) >= 2 ? 1 : 0, snow: f === "snow", umbrellas: wet, lit: f === "fog",
    crowd: wet ? 1 : f === "snow" ? 2 : 0,
    cold: ctx.band === "freezing", pace: LOOKS.of(ctx).hurry ? LOOKS.HURRY : 1,
    horses: wild ? 1 : 2,
  };
}

// ---- decorations: each on a card of its own, chosen among those it fits
const OWN = ["square", "tower", "fair"];
const taken = (G, but) => OWN.filter((k) => k !== but && propLive(G[k])).flatMap((k) => boxesOf(G[k])).map((b) => b.card.el);
// Among the cards that fit (wide enough, room above), one nothing else of the
// show stands on; a card that no longer fits after a scroll is left for one
// that does. None fits: any (a card standing in).
function choose(G, key, cards, set, w, h) {
  const wide = cards.filter((c) => c.width >= w), free = wide.filter((c) => !taken(G, key).includes(c.el));
  const tall = free.filter((c) => c.room == null || c.room >= h);
  // with no card to itself, the merry-go-round shares a roomy one
  const rest = key === "square" ? wide : key === "fair" ? wide.filter((c) => c.width >= 2 * w + 180) : [];
  return keepChoice(tall.length ? tall : free.length ? free : rest, set, 1);
}
const fade = (box) => fadeIn(box, 700);
function towerDecor(run, S, G) {
  const sp = S.tower;
  return run.decorate({
    id: "go-tower", zone: "centre-top", at: 0.6, w: sp.w, h: sp.h, inset: 4, sink: 2,
    data: { cards: new Set(), ring: false, lit: 0, snow: false },
    pick: (cards, d) => choose(G, "tower", cards, d.data.cards, sp.w + 56, sp.h - 2),
    draw: (box) => {
      const D = box.data, base = D.lit * 5;
      box.el.innerHTML = frameHtml(sp, base + 4, 0, 0, { attrs: 'data-k="tower"' }) + (D.snow ? frameHtml(S.towerSnow, 0, 0, 0) : "");
      if (D.ring) { box.el.dataset.ring = "1"; run.loop(box.el.querySelector('[data-k="tower"] img'), sp.w, 1400, 4, base); }
      else delete box.el.dataset.ring;
    },
    grow: fade,
  });
}
function fairDecor(run, S, G) {
  const sp = S.carousel;
  return run.decorate({
    id: "go-fair", zone: "centre-top", at: 0.4, w: sp.w, h: sp.h, inset: 4, sink: 2,
    data: { cards: new Set(), turn: true, lit: 0, snow: false },
    pick: (cards, d) => choose(G, "fair", cards, d.data.cards, sp.w + 40, sp.h - 2),
    draw: (box) => {
      const D = box.data, base = D.lit * 24 + (D.turn ? 12 : 0);
      box.el.innerHTML = (D.lit ? glowHtml(70, sp.w / 2, 30) : "") + frameHtml(sp, base, 0, 0, { attrs: 'data-k="round"' }) + (D.snow ? frameHtml(S.carouselSnow, 0, 0, 0) : "");
      box.el.dataset.turn = D.turn ? "1" : "0";
      if (D.turn) run.loop(box.el.querySelector('[data-k="round"] img'), sp.w, 4200, 12, base);
    },
    grow: fade,
  });
}
function squareDecor(run, S, G) {
  const wide = S.squareWide, narrow = S.squareNarrow;
  return run.decorate({
    id: "go-square", zone: "centre-top", at: 0.5, w: narrow.w, h: narrow.h, inset: 2, sink: 2,
    data: { cards: new Set(), f: 0 },
    pick: (cards, d) => {
      const r = choose(G, "square", cards, d.data.cards, narrow.w + 4, 72);
      // the wide square where the card holds it, the narrow one else
      if (r[0]) d.w = r[0].width >= wide.w + 4 ? wide.w : narrow.w;
      return r;
    },
    draw: (box) => { box.el.innerHTML = frameHtml(box.w >= wide.w ? wide : narrow, box.data.f, 0, 0, { attrs: 'data-k="square"' }); },
    grow: fade,
  });
}
// The decorations of this sequence, set for its weather.
function dressCards(run, S, G, P) {
  const bells = P.opener === "bells";
  if (bells && !propLive(G.tower)) G.tower = towerDecor(run, S, G);
  if (!bells && !propLive(G.square)) G.square = squareDecor(run, S, G);
  if (!propLive(G.fair)) G.fair = fairDecor(run, S, G);
  propSet(run, G.tower, { lit: P.lit ? 1 : 0, snow: P.snow }, false);
  propSet(run, G.square, { f: P.crowd }, false);
  propSet(run, G.fair, { turn: P.turning, lit: P.lit ? 1 : 0, snow: P.snow }, false);
}

// ---- people
// The looks, and under an umbrella the hand closed round its shaft.
function dress(run, S, el, look, o) {
  LOOKS.dress(run, el, look, o);
  if (look.acc === "umbrella") run.wear(el, S.hand, o.umbrella[0] + 16, o.hand, "hand");
}
// An actor of one of PEOPLE (or a rig), dressed for the weather. um: where
// the umbrella goes.
function figure(run, S, C, ctx, P, kind, name) {
  const look = LOOKS.of(ctx);
  const sheet = P.umbrellas && S[kind + "Um"] ? S[kind + "Um"] : S[kind];
  const child = kind === "child";
  return C.actor(sheet, name || kind, {
    speed: 44 * P.pace, cycle: 560 / P.pace,
    dress: (el) => dress(run, S, el, look, {
      umbrella: child ? [-1, -16] : [2, -14], hand: 18,
      strips: { snow: S[kind + "Snow"], shades: S[kind + "Shades"] },
      glow: 60, mouth: child ? [6, 8] : [8, 8],
    }),
  });
}
function horse(run, S, C, ctx, P, i) {
  const look = LOOKS.of(ctx), key = `rig${i}${P.wind}`;
  const a = C.actor(S[P.umbrellas ? key + "Um" : key], "horse", {
    speed: 36 * P.pace, cycle: 640 / P.pace,
    dress: (el) => dress(run, S, el, look, { umbrella: [62, -8], hand: 23, strips: { snow: S.rigSnow, shades: S.rigShades }, glow: 60, mouth: [38, 12] }),
  });
  if (P.cold) follow(run, a.el, breather(run, [13, 12], { every: 1700 }), 150);
  return a;
}
// Fade in where it stands, or out again.
async function appear(C, a, x, y, d, f, from = 0, to = 1) {
  C.place(a, x, y, d);
  C.pose(a, f, d);
  return $(C.move(a.el, [{ ...C.at(a, x, y), opacity: from }, { ...C.at(a, x, y), opacity: to }], 600));
}
const vanish = (C, a) => appear(C, a, a.x, a.y, a.d, 5, 1, 0);
const cardOf = (run, d) => { const b = propLive(d) && firstBox(d); const c = b && DECOR.forPass(run.owner).find((k) => k.el === b.card.el); return c ? { b, c } : null; };

// ---- the beats
// Morning: a grown-up and a child come up beside the tower and look up while
// the bells ring.
async function bellsBeat(run, S, G, ctx, P, side) {
  propSet(run, G.tower, { ring: true }, false);
  const at = cardOf(run, G.tower);
  const L = at && cardLeg(at.c, 1, 4);
  const done = await castPass(run, { side, legs: L ? [L] : null, stand: 5 }, async (C) => {
    const g = figure(run, S, C, ctx, P, "grown"), k = figure(run, S, C, ctx, P, "child");
    if (!L) {
      await Promise.all([C.stroll(g, side, 14000 / P.pace), C.wait(900).then((go) => go && C.stroll(k, side, 14000 / P.pace))]);
      return;
    }
    // the side of the tower with more room
    const { b, c } = at, left = b.x - c.l, right = c.r - (b.x + b.w), d = left >= right ? 1 : -1;
    const near = d > 0 ? b.x - 4 : b.x + b.w + 4, kx = near - d * 9, gx = near - d * 30;
    const end = d > 0 ? c.l + 12 : c.r - 12;
    const clamp = (x) => Math.min(c.r - 9, Math.max(c.l + 9, x));
    // too little room for two beside it (a narrow card): the child alone
    const two = Math.max(left, right) >= 42;
    const come = async (a, x, wait) => {
      await $(C.wait(wait));
      await appear(C, a, clamp(end), L.y, d, 5);
      await $(C.walk(a, L, clamp(x)));
      C.pose(a, 5, d);
    };
    if (!two) g.el.remove();
    const both = two ? [g, k] : [k];
    await Promise.all([come(k, kx, 0), two && come(g, gx, 500)]);
    C.pose(k, 6, d);
    await $(C.wait(700));
    if (two) C.pose(g, 6, d);
    await $(C.wait(3600));
    both.forEach((a) => C.pose(a, 5, d));
    await $(C.wait(500));
    await Promise.all(both.map(async (a, i) => {
      await $(C.wait(i * 600));
      await $(C.walk(a, L, clamp(end)));
      await vanish(C, a);
    }));
  });
  propSet(run, G.tower, { ring: false }, false);
  return done;
}
// Afternoon: horses led up to the judges one by one, on the square's card;
// without cards, along the bottom of the screen.
const RIG_HALF = 43;
function ground(run, G, P) {
  const at = cardOf(run, G.square), gap = P.umbrellas ? 34 : 24;
  if (at) {
    const { b, c } = at, j1 = b.x + b.w - 13, j0 = j1 - gap;
    const stop = j0 - 14 - (P.umbrellas ? 10 : 0) - RIG_HALF;
    // the horse fades in left of the judges, the whole rig on the screen
    return { L: cardLeg(c, 1, 4), y: cardLeg(c, 1, 4).y, j: [j0, j1], stop: Math.max(c.l + 22, stop), from: Math.min(stop, Math.max(c.l + 30, RIG_HALF + 4, stop - 190)) };
  }
  const j1 = Math.round(innerWidth * 0.75), stop = j1 - gap - 14 - RIG_HALF;
  return { L: null, y: innerHeight - 2, j: [j1 - gap, j1], stop, from: Math.max(RIG_HALF, stop - 190) };
}
async function horsesBeat(run, S, G, ctx, P, side) {
  const g = ground(run, G, P);
  return castPass(run, { side, legs: g.L ? [g.L] : null, stand: 5 }, async (C) => {
    const judges = ["judgeA", "judgeB"].map((k) => figure(run, S, C, ctx, P, k, "judge"));
    await Promise.all(judges.map((a, i) => appear(C, a, g.j[i], g.y, -1, 5)));
    for (let n = 0; n < P.horses; n++) {
      const i = (G.turn = (G.turn == null ? -1 : G.turn) + 1) % 4, a = horse(run, S, C, ctx, P, i);
      await appear(C, a, g.from, g.y, 1, 5);
      await $(C.walk(a, g.L, g.stop));
      C.pose(a, 5, 1);
      await $(C.wait(700));
      C.pose(judges[1], 6, -1);
      await $(C.wait(600));
      for (let k = 0; k < 3; k++) { C.pose(judges[0], 8, -1); await $(C.wait(300)); C.pose(judges[0], 5, -1); await $(C.wait(220)); }
      C.pose(judges[1], 5, -1);
      await $(C.wait(500));
      // turned about, the groom ahead again, and led back
      await $(C.walk(a, g.L, g.from));
      await vanish(C, a);
      a.el.remove();
      await $(C.wait(300));
    }
    await Promise.all(judges.map((a) => vanish(C, a)));
  });
}
// The fair: in the morning a parent comes to wave to the riders.
async function fairBeat(run, S, G, ctx, P, side) {
  const at = P.opener === "bells" && P.turning && cardOf(run, G.fair);
  if (!at) return run.sleep(1200);
  const { b, c } = at, L = cardLeg(c, 1, 4), left = b.x - c.l, right = c.r - (b.x + b.w), d = left >= right ? 1 : -1;
  if (Math.max(left, right) < 24) return run.sleep(1200);
  const x = d > 0 ? b.x - 10 : b.x + b.w + 10, end = d > 0 ? Math.max(c.l + 10, x - 120) : Math.min(c.r - 10, x + 120);
  return castPass(run, { side, legs: [L], stand: 5 }, async (C) => {
    const a = figure(run, S, C, ctx, P, "parent");
    await appear(C, a, end, L.y, d, 5);
    await $(C.walk(a, L, x));
    for (let k = 0; k < 3; k++) { C.pose(a, P.umbrellas ? 6 : 7, d); await $(C.wait(600)); C.pose(a, 5, d); await $(C.wait(400)); }
    await $(C.wait(600));
    await $(C.walk(a, L, end));
    await vanish(C, a);
  });
}

async function play(run, ctx) {
  const S = sprites(), G = run.go || (run.go = { step: 0 }), P = plan(ctx), side = G.step++ % 2 ? -1 : 1;
  dressCards(run, S, G, P);
  if (!(await run.settle(1500))) return;
  const first = P.opener === "bells" ? bellsBeat : horsesBeat;
  if (!(await first(run, S, G, ctx, P, side))) return;
  await fairBeat(run, S, G, ctx, P, side);
}

defineSeason({
  id: "groningens-ontzet-nl",
  name: "Groningens Ontzet",
  aka: ["Bommen Berend", "Gronings Ontzet"],
  since: "0.3.4",
  date: DATE.fixedMoved(8, 28, 0, -1), // 28 August; the 27th when the 28th is a Sunday
  cultures: ["netherlands"],
  region: "Groningen",
  parts: { lead: { days: 0 }, day: { phases: ["morning", "afternoon"] }, after: { days: 0 } },
  art: ART,
  play,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a judge", select: '[data-sf-actor="judge"]' },
    decor: { name: "the square", id: "go-square", min: 1 },
  },
  internals: { plan, SCENES, ART, sprites, GO_PAL, HORSES },
});
