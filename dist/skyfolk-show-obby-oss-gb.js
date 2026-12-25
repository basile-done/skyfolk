// Skyfolk 0.3.3, show file "obby-oss-gb": built from src/seasons/obby-oss-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "obby-oss-gb";
export const helpers = ["diary","props","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, UMBRELLA, WILD, blankFirst, boxesOf, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, fr, frameHtml, grid, lazyArt, mirror, out, pen, propLive, propSet, puff, px, rise, shadesOn, snowTop, sway, sweat, windOf } = K;
{ // the show's own code
// obby-oss-gb: 'Obby 'Oss (1 May, 2 May when the 1st is a Sunday; Padstow, Cornwall): townspeople sing in the small hours, a follower carries greenery at dawn, the round black 'Oss dances behind its Teaser with followers in white, red in the morning and blue in the afternoon, sinks and springs up again, and goes home through its stable door at dusk; no lead-up, no afterglow
//
// The 'Oss keeps clear of everyone at all times.

// ---- art
const OSS_PAL = {
  ...PAL, K: "#17181d", S: "#6e7890", F: "#343849", H: "#282a35", W: "#f4f4ee", R: "#d63a33", M: "#8e2320",
  c: "#dfe0dc", p: "#efe2c0", D: "#1c1410", G: "#b4ad9f", J: "#8a8478", E: "#2f7a3a", C: "#7a5a3c", B: "#4a4744",
};
const RED = { R: "#d63a33", M: "#8e2320" }, BLUE = { R: "#2f62c4", M: "#1f3f80" };
const WET = { S: "#c9ccd0", F: "#5a5d66" };

// The 'Oss, 32 × 30, facing right. Frames: 0 side, 1 side with the jaw open,
// 2 front, 3 other side, 4 back, 5 and 6 sinking, 7 flat on the ground.
const OF = { side: 0, front: 2, sink1: 5, sink2: 6, flat: 7 };
function ossFrame(view, drop = 0, jaw = 0, flat = false) {
  const g = grid(32, 30), [P, H, V] = pen(g), rim = flat ? 24 : 13 + drop;
  // the round hoop seen from a little above, its black cloth hanging to the ground
  H(11, 20, rim - 3, "S"); H(7, 24, rim - 2, "K"); H(4, 27, rim - 1, "K"); H(2, 29, rim, "K");
  for (const [a, b] of [[7, 10], [21, 24]]) H(a, b, rim - 2, "S");
  H(4, 6, rim - 1, "S"); H(25, 27, rim - 1, "S"); H(2, 3, rim, "S"); H(28, 29, rim, "S");
  for (let y = rim + 1; y <= 29; y++) { const in_ = y > 28 ? 3 : y > rim + 5 ? 1 : 2; H(in_, 31 - in_, y, "K"); }
  // the rim of the hoop, curving round in front
  P(2, rim + 1, "S"); H(3, 6, rim + 2, "S"); H(7, 24, rim + 3, "S"); H(25, 28, rim + 2, "S"); P(29, rim + 1, "S");
  for (const [x, t] of [[6, 5], [11, 6], [16, 8], [21, 6], [26, 5]]) V(x, rim + t, 28, "F");
  for (let x = 3; x <= 28; x++) if (x % 6 < 3) P(x, 29, "S");
  // the tall pointed mask
  const h = flat ? 7 : 12, top = rim - h;
  for (let i = 0; i < h; i++) {
    const half = Math.round((i * 4) / (h - 1)), y = top + i;
    H(16 - half, 15 + half, y, "W");
    P(16 - half, y, "R"); P(15 + half, y, "R");
    if (i === 0) H(15, 16, y, "R");
    if (i === h - 6) H(16 - half + 1, 15 + half - 1, y, "K");
  }
  P(14, rim - 4, "K"); P(17, rim - 4, "K");
  const hy = flat ? rim + 3 : rim;
  if (view === "side") {
    // the small horse's head on its neck, out in front
    H(24, 27, hy, "H"); H(25, 28, hy - 1, "H"); H(25, 29, hy - 2, "H");
    for (let y = hy - 5; y <= hy - 3; y++) H(26, 29, y, "H");
    H(26, 29, hy - 5, "S"); P(27, hy - 6, "S"); P(27, hy - 7, "H");
    H(29, 31, hy - 3, "H"); P(31, hy - 4, "S"); P(30, hy - 4, "S"); P(28, hy - 4, "W"); V(29, hy - 4, hy - 2, "S");
    if (jaw) { H(29, 31, hy - 2, "J"); H(28, 31, hy - 1, "H"); H(28, 30, hy, "S"); } else { H(29, 31, hy - 2, "S"); H(28, 30, hy - 1, "H"); }
    // the small tail behind
    P(2, rim + 1, "S"); P(1, rim + 2, "S"); V(1, rim + 3, rim + 4, "H"); V(0, rim + 3, rim + 5, "S"); P(2, rim + 2, "H");
  } else if (view === "front") {
    const y = Math.min(rim + 1, 21);
    P(13, y - 2, "S"); P(18, y - 2, "S"); H(13, 18, y - 1, "S");
    for (let k = y; k <= y + 3; k++) { H(13, 18, k, "H"); P(12, k, "S"); P(19, k, "S"); }
    P(14, y + 1, "W"); P(17, y + 1, "W"); H(14, 17, y + 4, "H"); H(14, 17, y + 5, "S"); H(14, 17, y + 6, "J"); H(14, 17, y + 7, "H");
  } else {
    V(15, rim + 2, rim + 10, "S"); V(16, rim + 2, rim + 12, "S"); V(14, rim + 6, rim + 9, "H"); V(17, rim + 6, rim + 9, "H");
  }
  return out(g);
}
const OSS = [ossFrame("side"), ossFrame("side", 0, 1), ossFrame("front"), mirror(ossFrame("side")), ossFrame("back"),
  ossFrame("side", 5), ossFrame("side", 10), ossFrame("side", 10, 0, true)];

// People, 16 × 24, facing right. Walk 0–3, hop 4, standing 5 and 6, and for
// the Teaser two dance steps 7 and 8.
const LEGS = [[[5, 4, 3], [9, 10, 11]], [[6, 6, 6], [8, 8, 8]], [[6, 7, 8], [9, 8, 7]], [[6, 6, 6], [8, 8, 8]]];
const STAND_LEGS = [[6, 6, 6], [9, 9, 9]], HOP_LEGS = [[4, 3, 3], [10, 11, 11]];
function person(o, legs) {
  const g = grid(16, 24), [P, H, V] = pen(g), body = o.body || "w", low = o.low || "c";
  // hair and a plain face
  H(6, 10, 2, "a"); H(5, 11, 3, "a"); V(5, 4, 6, "a"); for (let y = 4; y <= 7; y++) H(6, 11, y, "s");
  P(8, 5, "k"); P(10, 5, "k"); if (o.sing) H(9, 10, 7, "k");
  H(7, 9, 8, "s");
  for (let y = 9; y <= 16; y++) H(5, 11, y, body);
  V(4, 10, 14, body); P(4, 15, "s"); V(12, 10, 13, body); P(12, 14, "s");
  for (const xs of legs) { xs.forEach((x, i) => H(x, x + 1, 17 + i * 2, low)); xs.forEach((x, i) => H(x, x + 1, 18 + i * 2, low)); H(xs[2], xs[2] + 2, 23, "k"); }
  if (o.sash) for (let i = 0; i <= 6; i++) { H(5 + i, 6 + i, 9 + i, "R"); }
  if (o.sash) H(5, 11, 16, "M");
  return { g, P, H, V };
}
const rows = (f) => out(f.g);
// the Teaser: all in white, a short plain stick held up or low
function teaser(legs, club) {
  const f = person({}, legs);
  if (club === "up") { f.V(13, 4, 13, "l"); f.V(14, 4, 8, "b"); f.P(12, 13, "s"); } else { f.V(13, 14, 21, "l"); f.V(14, 17, 21, "b"); }
  return rows(f);
}
const TEASER = [...LEGS.map((l) => teaser(l, "up")), teaser(HOP_LEGS, "up"), teaser(STAND_LEGS, "low"), teaser(STAND_LEGS, "up"), teaser(LEGS[0], "up"), teaser(LEGS[2], "up")];
function held(f, kind, beat) {
  const { P, H, V } = f;
  if (kind === "squeeze") {
    const w = beat ? 3 : 2;
    for (let y = 10; y <= 15; y++) { H(9, 9 + w, y, y % 2 ? "k" : "p"); P(8, y, "k"); P(10 + w, y, "k"); }
    P(8, 12, "s");
  } else if (kind === "drum") {
    for (const [y, a, b] of [[11, 10, 13], [12, 9, 14], [13, 8, 15], [14, 8, 15], [15, 8, 15], [16, 8, 15], [17, 9, 14], [18, 10, 13]]) { H(a, b, y, "p"); P(a, y, "b"); P(b, y, "b"); }
    H(10, 13, 11, "b"); H(10, 13, 18, "b"); if (beat) { P(12, 12, "l"); P(13, 11, "l"); P(14, 10, "l"); } else { V(12, 8, 12, "l"); }
  } else if (kind === "singer" && beat) {
    P(13, 10, "s"); P(4, 9, "s");
  } else if (kind === "bearer") {
    V(12, 8, 14, "a");
    // the bunch over the hand and ahead of the face (columns 6 to 11 from row 4)
    for (const [y, a, b] of [[0, 11, 13], [1, 10, 14], [2, 11, 15], [3, 12, 15], [4, 12, 15], [5, 12, 15], [6, 12, 15], [7, 12, 14]]) H(a, b, y, y % 2 ? "E" : "e");
    P(12, 1, "y"); P(14, 4, "W"); P(13, 6, "y");
  }
}
function crowd(kind, o = {}) {
  const make = (legs, beat) => { const f = person({ ...o, sing: kind === "singer" && beat }, legs); held(f, kind, beat); return rows(f); };
  return [...LEGS.map((l, i) => make(l, i % 2)), make(HOP_LEGS, 0), make(STAND_LEGS, 0), make(STAND_LEGS, 1)];
}
const FOLLOWERS = { squeeze: crowd("squeeze", { sash: true }), singer: crowd("singer", { sash: true }), drum: crowd("drum", { sash: true }), bearer: crowd("bearer", { sash: true }) };
const TOWNS = [{ body: "C", low: "k" }, { body: "B", low: "a" }, { body: "J", low: "k" }].map((o) => crowd("singer", o));

// The stable door, 34 × 30: 0 shut, 1 open. A split door under a green bough.
function door(f) {
  const g = grid(34, 30), [P, H, V] = pen(g);
  for (let y = 4; y <= 29; y++) { H(2, 5, y, y % 4 ? "G" : "J"); H(28, 31, y, (y + 2) % 4 ? "G" : "J"); }
  H(2, 31, 4, "G"); H(2, 31, 5, "J");
  for (let y = 6; y <= 29; y++) H(6, 27, y, f ? "D" : "b");
  if (f) { V(6, 6, 29, "a"); V(7, 6, 29, "b"); V(27, 6, 29, "a"); V(26, 6, 29, "b"); H(8, 25, 29, "a"); }
  else {
    for (const x of [11, 16, 21]) V(x, 6, 29, "a");
    H(6, 27, 17, "k"); H(6, 27, 18, "a");
    for (const y of [10, 23]) { H(7, 10, y, "k"); H(24, 26, y, "k"); }
  }
  for (let x = 3; x <= 30; x++) { P(x, 2 + (x % 3 === 0 ? 1 : 0), "e"); H(x, x, 3, "E"); if (x % 4 === 1) P(x, 1, "e"); if (x % 6 === 2) P(x, 2, "y"); if (x % 6 === 5) P(x, 2, "W"); }
  return out(g);
}
const DOOR = [door(0), door(1)];
// The maypole, 18 × 48: 0 pennants hanging, 1 and 2 fluttering, 3 streaming.
function maypole(f) {
  const g = grid(18, 48), [P, H, V] = pen(g);
  for (let y = 4; y <= 47; y++) H(8, 9, y, Math.floor(y / 3) % 2 ? "W" : "e");
  H(7, 10, 1, "y"); H(8, 9, 0, "y"); H(8, 9, 2, "y");
  for (let x = 4; x <= 13; x++) { P(x, 9, x % 3 ? "e" : "E"); P(x, 10, "E"); if (x % 3 === 1) P(x, 9, x % 2 ? "W" : "y"); }
  // pennants in yellow, white and green, the same in every scene
  const cols = ["y", "W", "e"];
  for (let i = 0; i < 4; i++) {
    for (const side of [-1, 1]) {
      const c = cols[(i + (side > 0 ? 1 : 0)) % 3];
      let x, y;
      if (f === 0) { x = 8.5 + side * (1.5 + i * 0.4); y = 12 + i * 4; } else if (f === 3) { x = 11 + i * 2; y = 9 + i * 2 + (side > 0 ? 3 : 0); } else { x = 8.5 + side * (2 + i * 1.6); y = 11 + i * 3 + ((i + f) % 2); }
      x = Math.round(x);
      H(x, x + 1, y, c); if (f === 3) { H(x + 2, x + 3, y, c); P(x, y + 1, c); } else { H(x, x + 1, y + 1, c); P(x + (side > 0 ? 1 : 0), y + 2, c); }
    }
  }
  return out(g);
}
const MAYPOLE = [0, 1, 2, 3].map(maypole);
// A bunch of greenery on a card edge, 20 × 9.
const BOUGHS = [(() => {
  const g = grid(20, 9), [P, H] = pen(g);
  for (const [y, a, b] of [[1, 6, 9], [2, 4, 14], [3, 2, 16], [4, 1, 18], [5, 2, 17], [6, 0, 19], [7, 2, 16], [8, 5, 14]]) H(a, b, y, y % 2 ? "E" : "e");
  for (const [x, y, c] of [[5, 3, "y"], [10, 2, "W"], [14, 5, "y"], [8, 6, "W"]]) P(x, y, c);
  return out(g);
})()];
// A plain dark umbrella, the shared one's shape with a longer shaft, so the
// canopy stays over the head while the shaft ends in the hand.
const BROLLY = [...UMBRELLA, UMBRELLA[UMBRELLA.length - 1], UMBRELLA[UMBRELLA.length - 1]].map((row) => row.replace(/u/g, "k").replace(/v/g, "J"));
// Where it is pinned on a 36 px figure: the shaft (column 8) down art column
// 13, just ahead of the face (columns 6 to 11), ending at row 13 by the hand
// (12, 14); the canopy's lowest row above the hair (row 2).
const BROLLY_AT = [10, -10];
// Two plain music notes, 5 × 7.
const NOTE = [["..yy.", "..y.y", "..y..", "..y..", ".yy..", "yyy..", ".y..."], ["..yyy", "..y.y", "..y.y", "..y.y", ".yy.y", "yy.yy", "...y."]];

const art = (frames, o) => ({ frames, pal: OSS_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const tinted = (frames, c, more) => art(frames, { pal: { ...OSS_PAL, ...c, ...more } });
const ART = {
  ossRed: tinted(OSS, RED), ossBlue: tinted(OSS, BLUE), ossRedWet: tinted(OSS, RED, WET), ossBlueWet: tinted(OSS, BLUE, WET),
  ossSnow: over(snowTop(OSS, { rel: true, maxRow: 40 })),
  teaser: art(TEASER), teaserSnow: over(snowTop(TEASER, { rel: true, skip: "lb" })),
  ...Object.fromEntries(Object.entries(FOLLOWERS).flatMap(([k, fr]) => [[`${k}Red`, tinted(fr, RED)], [`${k}Blue`, tinted(fr, BLUE)]])),
  town0: art(TOWNS[0]), town1: art(TOWNS[1]), town2: art(TOWNS[2]),
  folkSnow: over(snowTop(FOLLOWERS.singer, { rel: true })),
  folkShades: over(shadesOn(FOLLOWERS.singer, () => [5, 7, 11])),
  door: art(DOOR), maypole: art(MAYPOLE), boughs: art(BOUGHS), note: art(NOTE), brolly: art([BROLLY]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// by cell(): the small hours, dawn, morning, afternoon, dusk, the evening
const HOME = { opens: "home", then: "quiet" };
const SCENES = ["singing", "dressing", "red", "blue", HOME, HOME];
function plan(ctx, st = {}) {
  let scene = SCENES[cell(ctx)], opener = null;
  // the homecoming opens until the date has seen it; then the street is quiet
  if (scene.then) { opener = st.home ? null : scene.opens; scene = scene.then; }
  const wild = WILD(ctx.family);
  return {
    scene,
    opener,
    accent: scene === "red" || scene === "dressing" ? "Red" : "Blue",
    doorOpen: scene === "red" || scene === "blue" || opener === "home",
    pace: wild ? 1.3 : 1,
    travel: wild ? 30 : 60,
    wet: ctx.family === "rain" || ctx.family === "storm",
    wind: windOf(ctx),
    glow: scene !== "singing",
  };
}

// ---- places (pure)
const FOLK_STEP = 40, OSS_GAP = 72, MARGIN = 8;
// The procession's width with n followers: Teaser, 'Oss, followers.
const widthFor = (n) => (n ? 18 + OSS_GAP + OSS_GAP + FOLK_STEP * (n - 1) + 18 : 18 + OSS_GAP + 34);
// How many followers fit a free stretch L px long; -1: not even the 'Oss.
function fitFollowers(L, max) {
  for (let n = max; n >= 0; n--) if (widthFor(n) <= L) return n;
  return -1;
}
// Where everyone stands once the procession has moved `travel` px in d along
// the free stretch a..b. ahead: the Teaser ends at the far end (the door).
function placeGroup(a, b, d, n, travel, ahead) {
  const L = b - a, W = widthFor(n), t = Math.min(travel, Math.max(0, L - W));
  const front = ahead ? L - 18 : (L - W - t) / 2 + W - 18 + t;
  const x = (u) => (d > 0 ? a + u : b - u);
  return { teaser: x(front), oss: x(front - OSS_GAP), followers: Array.from({ length: n }, (_, i) => x(front - 2 * OSS_GAP - FOLK_STEP * i)), travel: t };
}
// The free stretches of card span l..r between boxes [{ x, w }].
function freeSpans(l, r, boxes) {
  const list = [];
  let at = l;
  for (const bx of [...boxes].sort((m, n) => m.x - n.x)) {
    if (bx.x - MARGIN - at > 0) list.push({ a: at, b: bx.x - MARGIN });
    at = Math.max(at, bx.x + bx.w + MARGIN);
  }
  if (r - at > 0) list.push({ a: at, b: r });
  return list;
}
const widest = (list) => list.reduce((best, s) => (!best || s.b - s.a > best.b - best.a ? s : best), null);
// The 'Oss with its mask stands this high above its card, px.
const UP = 60;
// The stretch to play on, of spans [{ a, b, c }] on cards: one `want` px
// long if any, else `need`; among those the longest on a card with UP px free
// above it (no card's names under the figures), else the longest. null: none
// `need` long.
function pickSpan(spans, need, want = need) {
  const roomy = (s) => (s.c.free != null ? s.c.free : s.c.room != null ? s.c.room : Infinity) >= UP;
  for (const L of [want, need]) for (const list of [spans.filter(roomy), spans]) {
    const s = widest(list.filter((x) => x.b - x.a >= L));
    if (s) return s;
  }
  return null;
}

// ---- the decorations and the stage
const ROOM = 72, POLE_ROOM = 106;
// every decoration that reaches into the band where figures stand on card c,
// its own or one standing on the card below
const boxesOn = (st, c) => [st.door, st.pole, st.boughs].flatMap(boxesOf).filter((b) => b.y < c.top && b.y + b.h > c.top - ROOM && b.x < c.r && b.x + b.w > c.l);
// one card for a decoration, kept for the window
function chosen(st, key, cards, ok, spot) {
  let c = cards.find((k) => k.el === st[key]);
  if (!c) {
    c = blankFirst(cards.filter(ok).sort((m, n) => n.width - m.width), spot)[0];
    if (c) st[key] = c.el;
  }
  return c ? [c] : [];
}
function furnish(run, st, S, P) {
  if (!propLive(st.door)) {
    st.door = run.decorate({
      id: "door", zone: "centre-top", at: 0.8, w: S.door.w, h: S.door.h, sink: 2, data: { f: P.doorOpen ? 1 : 0 },
      pick: (cards) => chosen(st, "doorCard", cards, (c) => c.room >= S.door.h && c.width >= S.door.w + 6, { w: S.door.w, up: S.door.h }),
      draw: (box) => { box.el.innerHTML = frameHtml(S.door, box.data.f); },
      grow: fadeIn, leave: fadeOut,
    });
  }
  if (!propLive(st.pole)) {
    st.pole = run.decorate({
      id: "maypole", zone: "centre-top", at: 0.1, w: S.maypole.w, h: S.maypole.h, sink: 2, data: { wind: P.wind },
      pick: (cards) => chosen(st, "poleCard", cards, (c) => c.room >= POLE_ROOM && c.el !== st.doorCard, { w: S.maypole.w, up: S.maypole.h }),
      draw: (box) => {
        const w = box.data.wind;
        box.el.innerHTML = frameHtml(S.maypole, w >= 2 ? 3 : w === 0 ? 0 : 1);
        if (w === 1) run.loop(box.el.querySelector("img"), S.maypole.w, 1400, 2, 1);
      },
      grow: fadeIn, leave: fadeOut,
    });
  }
  // no card tall enough for the pole: the greenery on a card edge instead
  if (!propLive(st.boughs) && !boxesOf(st.pole).length) {
    st.boughs = run.decorate({
      id: "boughs", zone: "top-left", w: S.boughs.w, h: S.boughs.h, sink: 3,
      pick: (cards) => chosen(st, "boughCard", cards, (c) => c.el !== st.doorCard, { w: S.boughs.w, up: S.boughs.h }),
      draw: (box) => { box.el.innerHTML = frameHtml(S.boughs, 0); },
      grow: fadeIn, leave: fadeOut,
    });
  }
  propSet(run, st.door, { f: P.doorOpen ? 1 : 0 }, false);
  propSet(run, st.pole, { wind: P.wind }, false);
}
const onStage = (c) => c.top > 0 && c.top < innerHeight - 4 && c.room >= ROOM;
const bottomStage = () => ({ c: null, a: 8, b: innerWidth - 8, y: innerHeight - 2, door: null });
// The stretch a scene plays on: at the door (the side with more room) or the
// best stretch of any card (pickSpan); the bottom edge when none is `need`
// px long.
function stageFor(run, st, need, atDoor, want = need) {
  const cards = DECOR.forPass(run.owner).filter(onStage);
  const spans = (c) => freeSpans(c.l + 6, c.r - 6, boxesOn(st, c)).map((s) => ({ ...s, c, y: c.top - (c.cap ? 2 : 0), door: null }));
  if (atDoor) {
    const box = boxesOf(st.door)[0], c = box && cards.find((k) => k.el === box.card.el);
    if (c) {
      const beside = spans(c).filter((s) => Math.abs(s.b - (box.x - MARGIN)) < 1 || Math.abs(s.a - (box.x + box.w + MARGIN)) < 1);
      const s = widest(beside);
      if (s && s.b - s.a >= need) return { ...s, door: box.x + box.w / 2 };
    }
  }
  return pickSpan(cards.flatMap(spans), need, want) || bottomStage();
}
// castPass over one stage: its leg on the card, or none along the bottom.
const onLegs = (run, G, script) => castPass(run, { legs: G.c ? [{ c: G.c, x0: G.a, x1: G.b, y: G.y }] : null }, script);

// ---- figures
const ACTOR = { name: "oss" }; // for the self-test

function folk(X, C, kind, sheet, name) {
  const { run, S, look, P } = X;
  return C.actor(S[sheet], name, {
    n: 4, dress: (el, a) => {
      a.kind = kind;
      LOOKS.dress(run, el, look, {
        strips: { snow: S.folkSnow, shades: S.folkShades },
        glow: P.glow ? 60 : 0, mouth: [6, 16],
      });
      // the rain's umbrella, plain and dark like the town's own
      if (look.acc === "umbrella" && kind === "singer") run.wear(el, S.brolly, BROLLY_AT[0], BROLLY_AT[1], "umbrella");
    },
  });
}
// comes into view where it stands: a fade and a short hop down
function comeIntoView(C, a, x, y, d, f) {
  C.place(a, x, y, d); C.pose(a, f, d);
  const at = C.at(a, x, y), up = C.at(a, x, y - 8);
  return C.move(a.el, [{ ...up, opacity: 0 }, { ...at, opacity: 1 }], 450, "ease-out");
}
function fadeAway(C, a) {
  const at = C.at(a, a.x, a.y), up = C.at(a, a.x, a.y - 10);
  return C.move(a.el, [{ ...at, opacity: 1 }, { ...up, opacity: 0 }], 550, "ease-in");
}
// the Teaser goes backwards, facing the 'Oss, in its dance steps
function backStep(C, a, x1, d, ms, pace) {
  const x0 = a.x;
  C.cycle(a, 7, 2, 620 / pace, -d);
  a.x = x1;
  return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms);
}
// notes rising from the players while `on` holds
async function music(X, C, on, from) {
  for (let i = 0; on(); i++) {
    const a = from[i % from.length];
    if (a) rise(X.run, a.el, X.S.note, a.w / 2 + 8, 8, { up: 20, ms: 1200, frame: i % 2 });
    if (X.P.wet && a && a.kind === "drum") puff(X.run, a.x + a.d * 14, a.y - 8, { n: 4, colour: "#9ad0ff", fixed: !X.G.c });
    if (!(await C.wait(520))) return;
  }
}

// ---- the scenes
// The heart: the procession comes in, the 'Oss sways and whirls behind the
// Teaser, sinks, lies still and springs up. home: it then follows the Teaser
// in at its stable door.
async function procession(X, home) {
  const { run, P, S, look, st, D } = X;
  const max = innerWidth < 600 ? 2 : 3;
  const G = (X.G = stageFor(run, st, widthFor(0), home, widthFor(1)));
  const atDoor = home && G.door != null;
  const n = Math.max(0, fitFollowers(G.b - G.a, max));
  const d = atDoor ? (G.door > (G.a + G.b) / 2 ? 1 : -1) : run.pass % 2 ? 1 : -1;
  const at = placeGroup(G.a, G.b, d, n, P.travel, atDoor), x0 = (x) => x - d * at.travel, first = at.travel * 0.6;
  await onLegs(run, G, async (C) => {
    const oss = C.actor(S[`oss${P.accent}${P.wet ? "Wet" : ""}`], ACTOR.name, { n: 5, dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.ossSnow }, sweat: false }) });
    const tea = C.actor(S.teaser, "teaser", { dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.teaserSnow }, mouth: [6, 14] }) });
    const kinds = ["squeeze", "singer", "drum"].slice(0, n);
    const band = kinds.map((k) => folk(X, C, k, `${k}${P.accent}`, "follower"));
    let playing = true;
    const dance = () => { C.cycle(tea, 7, 2, 620 / P.pace, -d); band.forEach((a) => C.cycle(a, 5, 2, (a.kind === "drum" ? 520 : 760) / P.pace, d)); };
    const rock = (ms) => run.fx(oss.el.sq, [-6, 6, -6].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: ms, iterations: Infinity, easing: "ease-in-out" });
    await $(Promise.all([
      comeIntoView(C, tea, x0(at.teaser), G.y, -d, 6), comeIntoView(C, oss, x0(at.oss), G.y, d, OF.side),
      ...band.map((a, i) => comeIntoView(C, a, x0(at.followers[i]), G.y, d, 5)),
    ]));
    music(X, C, () => playing, band.length ? band : [tea]);
    let sway = rock(1500 / P.pace);
    // travelling: the jaw snapping, the Teaser going backwards before it
    const go = (frac, ms, jaws) => {
      C.cycle(oss, 0, jaws ? 2 : 5, jaws ? 520 : 1500 / P.pace, d);
      return Promise.all([
        C.move(oss.el, [C.at(oss, oss.x, oss.y), C.at(oss, (oss.x = x0(at.oss) + d * frac), oss.y)], ms),
        backStep(C, tea, x0(at.teaser) + d * frac, d, ms, P.pace),
        ...band.map((a, i) => C.walk(a, G.c ? { c: G.c } : null, x0(at.followers[i]) + d * frac, Math.max(4, (Math.abs(x0(at.followers[i]) + d * frac - a.x) * 1000) / ms))),
      ]);
    };
    await $(go(first, (home ? 2600 : 3600) / P.pace, true));
    // it whirls on the spot
    dance(); C.cycle(oss, 0, 5, 1300 / P.pace, d);
    await $(C.wait((home ? 1200 : 2600) / P.pace));
    // it sinks slowly, lies still, and springs up again
    playing = false;
    sway.cancel();
    C.pose(tea, 5, -d); band.forEach((a) => C.pose(a, 5, d));
    C.pose(oss, OF.sink1, d); await $(C.wait(700));
    C.pose(oss, OF.sink2, d); await $(C.wait(700));
    C.pose(oss, OF.flat, d); await $(C.wait(2500));
    C.pose(oss, OF.sink1, d); await $(C.wait(450));
    C.pose(oss, OF.side, d);
    const up = C.at(oss, oss.x, oss.y - 6), down = C.at(oss, oss.x, oss.y);
    await $(C.move(oss.el, [down, up, down], 500, "ease-out"));
    playing = true;
    music(X, C, () => playing, band.length ? band : [tea]);
    sway = rock(1100 / P.pace);
    C.cycle(oss, 0, 5, 1100 / P.pace, d); dance();
    await $(C.wait(1800 / P.pace));
    await $(go(at.travel, (home ? 1400 : 2400) / P.pace, false));
    if (atDoor) {
      // the Teaser leads it in at the stable door
      dance(); await $(C.wait(700));
      await $(C.walk(tea, null, G.door, 60));
      await $(fadeAway(C, tea));
      sway.cancel();
      C.cycle(oss, 0, 2, 520, d);
      await $(C.move(oss.el, [C.at(oss, oss.x, oss.y), C.at(oss, G.door, oss.y)], Math.max(600, Math.abs(G.door - oss.x) * 16)));
      oss.x = G.door;
      await $(fadeAway(C, oss));
      playing = false;
      diaryMark(D, "home");
      propSet(run, st.door, { f: 0 }, false);
      band.forEach((a) => C.pose(a, 5, -d));
      await $(C.wait(900));
      await $(Promise.all(band.map(async (a) => { await $(C.walk(a, G.c ? { c: G.c } : null, a.x - d * Math.min(30, Math.max(0, d > 0 ? a.x - 18 - G.a : G.b - a.x - 18)), 30)); return fadeAway(C, a); })));
    } else {
      dance(); C.cycle(oss, 0, 5, 1300 / P.pace, d);
      await $(C.wait(1200));
      playing = false;
      sway.cancel();
      C.pose(oss, OF.side, d);
      await $(Promise.all([tea, oss, ...band].map((a) => fadeAway(C, a))));
      if (home) { diaryMark(D, "home"); propSet(run, st.door, { f: 0 }, false); }
    }
  });
}
// A few people in one row, `step` px apart, in the middle of the stage.
const row = (G, n, step, travel = 0) => Array.from({ length: n }, (_, i) => (G.a + G.b) / 2 - travel / 2 + (i - (n - 1) / 2) * step);
// The small hours: townspeople stand and sing.
async function singing(X) {
  const G = (X.G = stageFor(X.run, X.st, 3 * FOLK_STEP, false));
  await onLegs(X.run, G, async (C) => {
    const band = [0, 1, 2].map((i) => folk(X, C, "singer", `town${i}`, "towner"));
    const xs = row(G, 3, FOLK_STEP);
    await $(Promise.all(band.map((a, i) => comeIntoView(C, a, xs[i], G.y, 1, 5))));
    let on = true;
    band.forEach((a, i) => C.cycle(a, 5, 2, 900 + i * 130, 1));
    music(X, C, () => on, band);
    await $(C.wait(14000));
    on = false;
    await $(Promise.all(band.map((a) => fadeAway(C, a))));
  });
}
// Dawn: greenery carried along the card while a player tries a few notes.
async function dressing(X) {
  const G = (X.G = stageFor(X.run, X.st, 120, false));
  const d = X.run.pass % 2 ? 1 : -1, travel = Math.min(100, G.b - G.a - 120), mid = (G.a + G.b) / 2;
  await onLegs(X.run, G, async (C) => {
    const bear = folk(X, C, "bearer", `bearer${X.P.accent}`, "bearer"), player = folk(X, C, "squeeze", `squeeze${X.P.accent}`, "follower");
    const end = mid + d * 10;
    await $(Promise.all([comeIntoView(C, bear, end - d * (travel + 10), G.y, d, 5), comeIntoView(C, player, end + d * 40, G.y, -d, 5)]));
    await $(C.walk(bear, G.c ? { c: G.c } : null, end - d * 10, Math.max(12, travel / 5)));
    C.pose(bear, 5, d);
    let on = true;
    C.cycle(player, 5, 2, 700, -d);
    music(X, C, () => on, [player]);
    await $(C.wait(5000));
    on = false;
    C.pose(player, 5, -d);
    await $(C.wait(2500));
    await $(Promise.all([fadeAway(C, bear), fadeAway(C, player)]));
  });
}
// After the 'Oss is home: two followers stroll away from the door, playing.
async function quiet(X) {
  const G = (X.G = stageFor(X.run, X.st, 80, true));
  const away = G.door != null ? (G.door > (G.a + G.b) / 2 ? -1 : 1) : X.run.pass % 2 ? 1 : -1;
  const travel = Math.min(60, Math.max(0, G.b - G.a - 80));
  await onLegs(X.run, G, async (C) => {
    const band = ["squeeze", "singer"].map((k) => folk(X, C, k, `${k}${X.P.accent}`, "follower"));
    const xs = row(G, 2, FOLK_STEP, away * travel);
    await $(Promise.all(band.map((a, i) => comeIntoView(C, a, xs[i], G.y, away, 5))));
    let on = true;
    music(X, C, () => on, band);
    await $(Promise.all(band.map((a, i) => C.walk(a, G.c ? { c: G.c } : null, xs[i] + away * travel, Math.max(8, travel / 9)))));
    band.forEach((a) => C.cycle(a, 5, 2, 900, away));
    await $(C.wait(4000));
    on = false;
    await $(Promise.all(band.map((a) => fadeAway(C, a))));
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.oo || (run.oo = {});
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "ossDate"), P = plan(ctx, D.st);
  run.pass = (run.pass || 0) + 1;
  furnish(run, st, S, P);
  const X = { run, ctx, S, st, D, P, look: LOOKS.of(ctx), G: null };
  const what = P.opener || P.scene;
  if (what === "singing") await singing(X);
  else if (what === "dressing") await dressing(X);
  else if (what === "quiet") await quiet(X);
  else await procession(X, what === "home");
  await run.sleep(1000);
}

defineSeason({
  id: "obby-oss-gb",
  name: "'Obby 'Oss",
  since: "0.3.4",
  cultures: ["uk"],
  date: DATE.fixedMoved(5, 1, 0, 1),
  region: "Cornwall",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the 'Oss", select: '[data-sf-actor="oss"]' },
    decor: { name: "the stable door", id: "door", min: 1 },
  },
  internals: { ART, BROLLY, BROLLY_AT, OSS, OF, TEASER, FOLLOWERS, TOWNS, SCENES, plan, widthFor, fitFollowers, placeGroup, freeSpans, pickSpan, sceneOf: (ctx, st) => { const p = plan(ctx, st); return p.opener || p.scene; } },
});
} // end of the show's own code
}
