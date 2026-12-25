// Skyfolk 0.3.3, show file "slaviq-us": built from src/seasons/slaviq-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "slaviq-us";
export const helpers = ["props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, better, blankFirst, bob, breath, byTop, castPass, cell, defineSeason, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, lampsLit, lazyArt, legDir, legHop, line, onCardEl, out, propLive, propSet, px, rise, safe, setFrame, shown, snowTop, steadyGlowHtml, wearFrame, windOf } = K;
{ // the show's own code
// slaviq-us: Slaviq, Orthodox Christmas in Alaska (7–9 January): carollers follow a spinning tinsel star from house to house and are fed
//
// Three main days, played alike. From the afternoon to the evening the
// whole visit is one sequence: the star bearer, a woman, a child and a man
// drop in beside a house, walk on to the room of the next one, sing there
// while the star keeps turning, are offered food by the woman of the house
// and leave again. In the morning the star rests against the porch and the
// woman of the house sweeps (beside the porch where it has a card of its
// own, else in the room) and lays the table. In the small hours and at dawn
// the star rests and she is alone with the covered table.
// The star has eight points in coloured tinsel and a plain cream
// middle; it turns in even steps and never changes brightness.
// Where they stand: the porch and the room on two cards, or both on one
// card that is wide enough, else everything along the bottom of the screen.
// The table is at the far end of the room from where the line comes in.
// Weather: umbrellas outdoors in rain and storm (the bearer's hands are
// full), snow on heads and roof, breath in the freezing band, a hurried
// walk in a storm, the tinsel tails follow the wind out of doors. In the
// room nobody wears anything for the weather, and the tails hang still.

// ---- art
const SQ_PAL = {
  ...PAL,
  R: "#c8372d", G: "#2f8f4e", B: "#2f6fc4", Y: "#e0a52a", // tinsel
  C: "#fff6d0", K: "#2b2140", P: "#8a5a2b", // middle, its ring, the pole
  s: "#f1c7a1", h: "#4a3426", // skin, hair
  t: "#2f7f86", T: "#1f565c", // teal coat
  m: "#7d3f72", M: "#5a2c52", // plum coat
  j: "#c08a2e", J: "#8c611c", // ochre coat
  q: "#4f5d8a", Q: "#38436a", // blue-grey coat
  c: "#f4ead2", k: "#2e2a33", // cream wool, dark trousers
  w: "#e8d3a8", W: "#cdb184", // room wall
  f: "#8a5a2b", F: "#6a421e", // wood
  l: "#ffd977", g: "#9fb8c9", // lit and unlit pane
  e: "#3f8a4d", x: "#b03a2e", d: "#d99a4e", p: "#8d96a0", i: "#e9a0b4",
};
// ---- the star: eight points (four long, four shorter), frame by frame half
// a turn in eight even steps. The colours go round red, green, blue, gold,
// twice; the middle is a plain disc with a dark ring. Every pixel is flat.
const STAR_N = 19, STAR_FRAMES = 8, TINSEL = ["R", "G", "B", "Y"];
function starRows(f, n = STAR_N) {
  const mid = (n - 1) / 2, k = n / 19, turn = (f * Math.PI) / STAR_FRAMES;
  return Array.from({ length: n }, (_, y) => Array.from({ length: n }, (__, x) => {
    const dx = x - mid, dy = y - mid, r = Math.hypot(dx, dy) / k;
    if (r <= 2.6) return "C";
    if (r <= 3.7) return "K";
    const a = (Math.atan2(dy, dx) - turn + 4 * Math.PI) % (2 * Math.PI), i = Math.round(a / (Math.PI / 4)) % 8;
    let off = Math.abs(a - Math.round(a / (Math.PI / 4)) * (Math.PI / 4)) / (Math.PI / 8); // 0 the tip, 1 the valley
    off = Math.min(1, off);
    const tip = i % 2 ? 8 : 9.6, edge = tip + (5 - tip) * Math.pow(off, 0.8) + (Math.round(a * 14) % 2 ? 0.35 : -0.15);
    return r <= edge ? TINSEL[i % 4] : ".";
  }).join(""));
}
const STAR = Array.from({ length: STAR_FRAMES }, (_, f) => starRows(f));
// Tinsel tails hung from the star's lower rim, one strand in each colour
// (12 × 9, the star's middle over column 8): 0 hanging, 1 stirring, 2
// streaming, 3 flat out, blown back the more the wind blows.
const TAILS = [0, 0.3, 0.8, 1.6].map((slope) => {
  const g = Array.from({ length: 9 }, () => Array(12).fill("."));
  [5, 7, 9, 11].forEach((x0, i) => {
    for (let y = 0; y < 9; y++) { const x = x0 - Math.round(slope * y); if (x >= 0) g[y][x] = TINSEL[i]; }
  });
  return g.map((r) => r.join(""));
});

// ---- the figures, facing right. Frames: 0–3 walking, 4 jumping, 5
// standing, 6 singing (mouth open), 7 holding a treat or reaching.
function person({ coat, shade, cap, scarf, skirt }) {
  const HEAD = ["....cccc....", "...cccccc...", "...hhssss...", "...hsskss...", "...hsssss...", "....ssss...."].map((r) => r.replace(/c/g, cap));
  const body = (arm) => {
    const rows = ["...SSSSSS...", "..XXXXXXXX..", "..xXXXXXXX..", "..xXXXXXXX..", "..xXXXXXXX..", "..sXXXXXXX..", "...XXXXXXX..", "...XXXXXXX.."];
    if (arm === "up") Object.assign(rows, { 1: "s.XXXXXXXX.s", 2: ".xXXXXXXXXx.", 5: "...XXXXXXX.." });
    if (arm === "out") Object.assign(rows, { 3: "..XXXxxxxs..", 4: "..XXXXXXXX..", 5: "..XXXXXXXX.." });
    return rows.map((r) => r.replace(/X/g, coat).replace(/x/g, shade).replace(/S/g, scarf));
  };
  const LEGS = {
    stand: ["....kk.kk...", "....kk.kk...", "....kk.kk...", "....kk.kk...", "....kk.kk...", "....ff.ff...", "....fff.fff."],
    a: ["....kkkkk...", "...kk..kk...", "...kk...kk..", "..kk....kk..", "..kk.....kk.", "..ff.....ff.", "..fff....fff"],
    b: [".....kkk....", ".....kkk....", ".....kkk....", ".....kk.....", ".....kk.....", ".....ff.....", ".....fff...."],
  };
  const frame = (arm, legs, mouth) => {
    const head = mouth ? fr(HEAD, { 5: "....sskk...." }) : HEAD;
    let low = LEGS[legs];
    if (skirt) low = fr(low, { 0: "..XXXXXXXXX.".replace(/X/g, skirt), 1: "..XXXXXXXXX.".replace(/X/g, skirt), 2: ".XXXXXXXXXX.".replace(/X/g, skirt) });
    return [...head, ...body(arm), ...low];
  };
  return [frame("down", "a"), frame("down", "stand"), frame("down", "b"), frame("down", "stand"), frame("up", "a"), frame("down", "stand"), frame("down", "stand", true), frame("out", "stand")];
}
// A child: the same build, smaller.
function child({ coat, shade, cap, scarf }) {
  const HEAD = ["..cccc..", ".cccccc.", ".hssss..", ".hskss..", "..ssss.."].map((r) => r.replace(/c/g, cap));
  const body = (arm) => {
    const rows = [".SSSSSS.", "xXXXXXXx", "xXXXXXXx", "sXXXXXXs", ".XXXXXX."];
    if (arm === "up") Object.assign(rows, { 0: "sSSSSSSs", 3: ".XXXXXX." });
    if (arm === "out") Object.assign(rows, { 2: "xXXxxxxs", 3: "XXXXXXX." });
    return rows.map((r) => r.replace(/X/g, coat).replace(/x/g, shade).replace(/S/g, scarf));
  };
  const LEGS = { stand: [".kk.kk..", ".kk.kk..", ".kk.kk..", ".ff.ff..", ".fff.fff"], a: ["..kkkk..", ".kk..kk.", ".kk..kk.", "ff....ff", "fff...ff"], b: ["..kkk...", "..kkk...", "..kk....", "..ff....", "..fff..."] };
  const frame = (arm, legs, mouth) => [...(mouth ? fr(HEAD, { 4: "..sskk.." }) : HEAD), ...body(arm), ...LEGS[legs]];
  return [frame("down", "a"), frame("down", "stand"), frame("down", "b"), frame("down", "stand"), frame("up", "a"), frame("down", "stand"), frame("down", "stand", true), frame("out", "stand")];
}
// The bearer: a figure in the rear half of a 30 × 30 grid, the pole held in
// front; the star is its own strip over the pole's head.
const BEARER = person({ coat: "q", shade: "Q", cap: "x", scarf: "c" }).map((f, i) => {
  const g = Array.from({ length: 30 }, () => Array(30).fill("."));
  f.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") g[y + 9][x + 2] = ch; }));
  for (let y = 17; y < 29; y++) g[y][20] = "P";
  for (let x = 11; x < 20; x++) g[21][x] = x > 17 ? "s" : "Q";
  if (i === 4) g[29][20] = "P";
  return g.map((r) => r.join(""));
});
const WOMAN = person({ coat: "m", shade: "M", cap: "c", scarf: "Y" });
const MAN = person({ coat: "j", shade: "J", cap: "t", scarf: "c" });
const KID = child({ coat: "t", shade: "T", cap: "x", scarf: "c" });
// The woman of the house, indoors bareheaded; 4 offers a plate, 5 stands,
// 6 and 8 sweep, 7 sets a plate down.
const HOST = (() => {
  const P = person({ coat: "e", shade: "T", cap: "h", scarf: "c", skirt: "F" });
  const put = (f, cells) => { const g = f.map((r) => [...r]); for (const [x, y, ch] of cells) g[y][x] = ch; return g.map((r) => r.join("")); };
  const plate = [[8, 8, "n"], [9, 8, "d"], [10, 8, "i"], [11, 8, "n"], [8, 9, "p"], [9, 9, "p"], [10, 9, "p"], [11, 9, "p"]];
  const broom = (x) => [[9, 9, "s"], [9, 10, "P"], [9, 11, "P"], [10, 12, "P"], [10, 13, "P"], [10, 14, "P"], [x, 15, "Y"], [x, 16, "Y"], [x - 1, 17, "Y"], [x, 17, "Y"], [x + 1, 17, "Y"], [x - 1, 18, "Y"], [x + 1, 18, "Y"]];
  return [P[0], P[1], P[2], P[3], put(P[7], plate), P[5], put(P[5], broom(10)), P[7], put(P[5], broom(9))];
})();
const SWEET = ["ii.", "idi", ".p."];

// ---- the porch (32 × 36): a house front with a gabled roof, a door and a
// little tree in the gable window; the star leaning beside the door or not.
function porchRows(star, lamp, snow) {
  const g = Array.from({ length: 36 }, () => Array(32).fill("."));
  const box = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch; };
  for (let y = 0; y < 12; y++) box(Math.max(0, 14 - y * 1.5 | 0), y, Math.min(31, 17 + y * 1.5 | 0), y, "F");
  box(2, 12, 29, 33, "f");
  for (let y = 15; y < 33; y += 4) box(2, y, 29, y, "F");
  box(12, 5, 19, 11, "K"); box(13, 6, 18, 10, lamp ? "l" : "g");
  box(15, 7, 16, 7, "e"); box(14, 8, 17, 8, "e"); box(13, 9, 18, 9, "e"); box(15, 10, 16, 10, "P");
  box(3, 16, 11, 33, "K"); box(4, 17, 10, 33, "P"); g[25][9] = "Y";
  box(0, 34, 31, 35, "p");
  if (star) {
    starRows(0, 17).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") g[y + 13][x + 14] = ch; }));
    box(22, 30, 22, 34, "P");
  } else { box(17, 17, 26, 25, "K"); box(18, 18, 25, 24, lamp ? "l" : "g"); box(21, 18, 21, 24, "K"); }
  if (snow) for (let x = 0; x < 32; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y < 13) { g[y][x] = "n"; g[y + 1][x] = "n"; } }
  return g.map((r) => r.join(""));
}
const porchFrame = (star, lamp, snow) => (star ? 1 : 0) + (lamp ? 2 : 0) + (snow ? 4 : 0);
const PORCH = Array.from({ length: 8 }, (_, f) => porchRows(f & 1, f & 2, f & 4));
// ---- the table (24 × 17): covered with a cloth, being laid, laden.
const TABLE_ROWS = (() => {
  const top = ["........................", "........................", "........................", "........................", "........................", "........................", "........................"];
  const cloth = ["nnnnnnnnnnnnnnnnnnnnnnnn", "nnnnnnnnnnnnnnnnnnnnnnnn", "nxxnnnxxnnnxxnnnxxnnnxxn", ".nnnnnnnnnnnnnnnnnnnnnn.", ".FF..................FF.", ".FF..................FF.", ".FF..................FF.", ".FF..................FF.", ".FF..................FF.", ".FF..................FF."];
  const covered = [...fr(top, { 4: ".......nnnnn....nnn.....", 5: ".....nnnnnnnnn.nnnnn....", 6: "...nnnnnnnnnnnnnnnnnnn.." }), ...cloth];
  const laying = [...fr(top, { 5: "...dddd.................", 6: "..dddddd....pp.....pp..." }), ...cloth];
  const laden = [...fr(top, { 1: "..........w..w..........", 2: ".........w..w...........", 3: "...........pp...........", 4: "..dddd...pppppp...ddd...", 5: ".dddddd..pppppp..dxdxd..", 6: "dddddddd.pppppp.ipdYipeY" }), ...cloth];
  return [covered, laying, laden];
})();
const TABLE_STATES = ["covered", "laying", "laden"];
// ---- the room: a warm wall with a window and a hanging lamp at the table's
// end, a low panelled wall and floor along the rest, where the figures stand.
const SIZES = { full: 240, mid: 220, small: 184 };
function roomRows(w, table, lamp) {
  const W = w / 2, g = Array.from({ length: 33 }, () => Array(W).fill("."));
  const box = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch; };
  const t = W - 25;
  box(0, 26, W - 1, 30, "w"); box(0, 26, W - 1, 26, "F"); box(0, 31, W - 1, 32, "W");
  box(t - 3, 0, W - 1, 30, "w"); box(t - 3, 0, W - 1, 0, "F"); box(t - 3, 0, t - 3, 30, "F");
  box(t + 14, 4, t + 22, 13, "F"); box(t + 15, 5, t + 21, 12, lamp ? "l" : "g"); box(t + 18, 5, t + 18, 12, "F");
  box(t + 6, 1, t + 6, 4, "K"); box(t + 4, 5, t + 8, 5, "x"); box(t + 3, 6, t + 9, 6, "x"); box(t + 5, 7, t + 7, 7, lamp ? "l" : "c");
  TABLE_ROWS[table].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") g[y + 15][t + x] = ch; }));
  return g.map((r) => r.join(""));
}
const roomFrame = (table, lamp) => table * 2 + (lamp ? 1 : 0);
const roomFrames = (w) => Array.from({ length: 6 }, (_, f) => roomRows(w, f >> 1, f & 1));

const figure = (frames) => ({ frames, pal: SQ_PAL });
const snowOf = (frames, maxRow) => ({ frames: snowTop(frames, { rel: true, maxRow }), ring: false });
const NOTE = [["..kk", "..k.", "..k.", "kkk.", "kkk."]];
const ART = {
  bearer: figure(BEARER), woman: figure(WOMAN), man: figure(MAN), kid: figure(KID), host: figure(HOST),
  star: figure(STAR), tails: { frames: TAILS, pal: SQ_PAL, ring: false }, sweet: figure([SWEET]), note: { frames: NOTE, ring: false },
  bearerSnow: snowOf(BEARER, 2), womanSnow: snowOf(WOMAN, 2), manSnow: snowOf(MAN, 2), kidSnow: snowOf(KID, 2), hostSnow: snowOf(HOST, 2),
  porch: { frames: PORCH, pal: SQ_PAL, ring: false },
  roomFull: { frames: roomFrames(SIZES.full), pal: SQ_PAL, ring: false },
  roomMid: { frames: roomFrames(SIZES.mid), pal: SQ_PAL, ring: false },
  roomSmall: { frames: roomFrames(SIZES.small), pal: SQ_PAL, ring: false },
  table: { frames: TABLE_ROWS, pal: SQ_PAL, ring: false },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// rest (small hours, dawn), porch (morning), starring (from the afternoon).
function plan(ctx) {
  const c = cell(ctx);
  return { scene: c <= 1 ? "rest" : c === 2 ? "porch" : "starring" };
}
const tableOf = (scene) => (scene === "rest" ? 0 : scene === "porch" ? 1 : 2);
// Where each stands in a room w px wide, as x of its middle from the end the
// line comes in at (the table at the far end): half widths in HALF. A small
// room has the bearer, the child and the host only.
const HALF = { bearer: 32, woman: 16, man: 16, kid: 12, host: 16 };
const SLOTS = {
  full: { man: 16, kid: 44, woman: 72, bearer: 120, host: 170, table: 190 },
  mid: { kid: 14, woman: 46, bearer: 102, host: 154, table: 170 },
  small: { kid: 14, bearer: 62, host: 114, table: 134 },
};
// The line in the order it comes: the bearer first, who goes farthest in.
const lineOf = (size) => ["bearer", "woman", "kid", "man"].filter((k) => SLOTS[size][k] != null);
// A slot's x in the room's box, coming in from the left (dir 1) or the right.
const slotX = (size, kind, dir) => (dir > 0 ? SLOTS[size][kind] : SIZES[size] - SLOTS[size][kind]);
const sizeFor = (px) => (px >= SIZES.full ? "full" : px >= SIZES.mid ? "mid" : px >= SIZES.small ? "small" : null);
const PORCH_W = 64, PORCH_H = 72, ROOM_H = 66;

// ---- the cards
const fits = (c, w, h) => c.width >= w + 6 && c.room >= h;
const porchRoom = PORCH_W + 2 + HALF.bearer * 2 + 4; // the porch and the bearer beside it
// Where the window's scene stands: two cards, one card for both, or the
// bottom of the screen. dir: the way the line walks.
function choosePlace(run) {
  const walk = DECOR.forPass(run.owner);
  const list = blankFirst(byTop(walk, (c) => c.top < innerHeight && fits(c, SIZES.small, 70)), { w: SIZES.full, up: ROOM_H });
  const flip = (run.sqTurn = (run.sqTurn || 0) + 1) % 2 ? 1 : -1;
  for (const room of list) {
    const others = byTop(walk, (c) => c.el !== room.el && c.top < innerHeight && fits(c, porchRoom, 74));
    const porch = blankFirst(others, { w: PORCH_W, up: PORCH_H })[0];
    if (!porch) continue;
    const dir = Math.abs(porch.left - room.left) < 40 ? flip : porch.left < room.left ? 1 : -1;
    return { mode: "two", room: room.el, porch: porch.el, dir, size: sizeFor(Math.min(SIZES.full, room.width - 6)) };
  }
  const one = list.find((c) => c.width >= PORCH_W + SIZES.small + 14 && c.room >= 74);
  if (one) return { mode: "one", room: one.el, porch: one.el, dir: flip, size: sizeFor(Math.min(SIZES.full, one.width - PORCH_W - 14)) };
  return { mode: "edge", dir: flip, size: sizeFor(innerWidth - PORCH_W - 12) || "small" };
}
// Frame f of sp in holder, a box of frame layers. With from (the frame shown
// before) the new frame fades in over the old one and the old one then fades
// away, so a lamp lit or the star taken from the porch never changes in a
// cut; done() once the old one is gone.
function swapIn(run, holder, sp, f, flip, from, done) {
  const html = (k) => frameHtml(sp, k, 0, 0, { flip });
  if (from == null || from === f) { holder.innerHTML = html(f); return; }
  holder.innerHTML = html(from) + html(f);
  const [old, now] = holder.children;
  run.fx(now, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, easing: "ease-out", fill: "both" });
  run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: 800, fill: "both" }).finished.then(() => { old.remove(); if (done) done(); }, () => {});
}
// The porch and the room as decorations; each made once, then set anew
// (from: the frame it showed, while the change fades in).
function decorate(run, st, id, key, el, o) {
  if (!propLive(st[key])) {
    st[key] = run.decorate({
      id, zone: o.zone, w: o.w, h: o.h, inset: 3, sink: 2, pick: onCardEl(el), data: { f: o.f, flip: o.flip, from: null }, ...(o.follow ? { follow: o.follow } : {}),
      draw: (box) => {
        const D = box.data, from = D.from;
        swapIn(run, box.el, o.sp, D.f, D.flip, box.first ? null : from, () => { if (D.from === from) D.from = null; });
      },
      grow: fadeIn, leave: fadeOut,
    });
  } else {
    const D = st[key].data;
    if (D.f !== o.f || D.flip !== o.flip) propSet(run, st[key], { f: o.f, flip: o.flip, from: D.f !== o.f && D.flip === o.flip ? D.f : null }, false);
  }
  return st[key];
}
// The two boxes stand apart (on one card they may not find room).
const apart = (a, b) => a.x + a.w + 4 <= b.x || b.x + b.w + 4 <= a.x || Math.abs(a.y + a.h - b.y - b.h) > 20;
// Everything the scene needs to know about where things are now, or null
// (then the sequence plays on the bottom edge).
function onCards(run, st, S, P, pf, rf) {
  const roomSp = S[`room${P.size[0].toUpperCase()}${P.size.slice(1)}`];
  // on one card the room leads and the porch keeps beside it, past the
  // table's end (it may take the other side where that fits better)
  const one = P.mode === "one", porch = () => decorate(run, st, "slaviq-porch", "porchD", P.porch, { zone: one === (P.dir > 0) ? "top-right" : "top-left", w: PORCH_W, h: PORCH_H, sp: S.porch, f: pf, flip: false, follow: one ? st.roomD : null });
  if (!one) porch();
  decorate(run, st, "slaviq-room", "roomD", P.room, { zone: one ? (P.dir > 0 ? "top-left" : "top-right") : "centre-top", w: SIZES[P.size], h: ROOM_H, sp: roomSp, f: rf, flip: P.dir < 0 });
  if (one) porch();
  const pb = firstBox(st.porchD), rb = firstBox(st.roomD), cards = DECOR.forPass(run.owner);
  const pc = cards.find((c) => c.el === P.porch), rc = cards.find((c) => c.el === P.room);
  if (!pb || !rb || !pc || !rc || !apart(pb, rb)) return null;
  const yOf = (c) => c.top - (c.cap ? 2 : 0);
  const at = (kind) => ({ c: rc, x: rb.x + slotX(P.size, kind, P.dir), y: yOf(rc) });
  const entry = at(lineOf(P.size)[lineOf(P.size).length - 1]);
  let porchLeg = null, porchSpot = null;
  if (P.mode === "two") {
    // beside the porch on the side with more room, walking away from it
    const left = pb.x - pc.l, right = pc.r - (pb.x + pb.w), side = right >= left ? 1 : -1;
    const x0 = side > 0 ? pb.x + pb.w + HALF.bearer + 2 : pb.x - HALF.bearer - 2;
    const x1 = side > 0 ? Math.max(x0, pc.r - 26) : Math.min(x0, pc.l + 26);
    porchLeg = { c: pc, x0, x1, y: yOf(pc) };
    porchSpot = { c: pc, x: side > 0 ? pb.x + pb.w + HALF.host + 4 : pb.x - HALF.host - 4, y: yOf(pc), toPorch: -side };
    if (Math.max(left, right) < HALF.bearer * 2 + 4) return null;
  } else {
    const side = P.dir > 0 ? 1 : -1; // the porch is past the table's end
    porchSpot = { c: rc, x: side > 0 ? rb.x + rb.w - 2 : rb.x + 2, y: yOf(rc), toPorch: side, none: true };
  }
  return { at, entry, porchLeg, porchSpot, tied: true };
}
// A picture of the bottom edge: a box at (x, y) holding its frame layers,
// fading in as it is made; set anew with a fade (edgeSet), faded away and
// removed (edgeAway).
function edgePiece(run, sp, f, x, y, name) {
  const el = document.createElement("div");
  el.dataset.sq = name; el.dataset.sqF = String(f);
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px`;
  swapIn(run, el, sp, f, false, null);
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out", fill: "both" });
  return el;
}
function edgeSet(run, el, sp, f) {
  const from = +el.dataset.sqF;
  if (from === f) return;
  el.dataset.sqF = String(f);
  swapIn(run, el, sp, f, false, from);
}
const edgeAway = (el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
// The same along the bottom of the screen: the porch beyond the table's end,
// the table standing on the edge, the line in from the other side.
function onEdge(run, st, S, P, pf, table) {
  const W = SIZES[P.size], d = P.dir, y = innerHeight - 2;
  const px = d > 0 ? innerWidth - PORCH_W - 4 : 4, x0 = d > 0 ? Math.max(0, px - W - 4) : px + PORCH_W + 4;
  const key = `${innerWidth},${innerHeight},${d}`;
  if (st.edgeKey !== key) {
    // made faded in; after a resize the old ones fade away as the new come
    st.edge?.forEach(edgeAway);
    const t = SLOTS[P.size].table, tx = d > 0 ? x0 + t : x0 + W - t - S.table.w;
    st.edge = [edgePiece(run, S.porch, pf, px, innerHeight - PORCH_H, "porch"), edgePiece(run, S.table, table, tx, innerHeight - S.table.h, "table")];
    if (!st.edgeEnd) { st.edgeEnd = true; run.atEnd(() => Promise.all((st.edge || []).map(edgeAway))); }
    st.edgeKey = key;
  }
  edgeSet(run, st.edge[0], S.porch, pf);
  edgeSet(run, st.edge[1], S.table, table);
  const at = (kind) => ({ c: null, x: x0 + slotX(P.size, kind, d), y });
  const porchSpot = { c: null, x: at("host").x, y, toPorch: d, none: true }; // she keeps her place by the table
  return { at, entry: { c: null, x: d > 0 ? -40 : innerWidth + 40, y }, porchLeg: null, porchSpot, tied: false };
}

// ---- the figures
const DRESS = {
  bearer: { name: "bearer", sp: "bearer", snow: "bearerSnow", mouth: [-2, 30] },
  woman: { sp: "woman", snow: "womanSnow", umbrella: [6, -22], mouth: [6, 14] },
  man: { sp: "man", snow: "manSnow", umbrella: [6, -22], mouth: [6, 14] },
  kid: { sp: "kid", snow: "kidSnow", umbrella: [2, -22], mouth: [5, 12] },
  host: { sp: "host", snow: "hostSnow", mouth: [6, 14] },
};
function makeFigure(run, C, S, ctx, kind, look, speed) {
  const D = DRESS[kind];
  const a = C.actor(S[D.sp], D.name || kind, { speed, cycle: kind === "kid" ? 400 : 480 });
  LOOKS.dress(run, a.el, look, { umbrella: D.umbrella, strips: { snow: S[D.snow] }, mouth: D.mouth });
  if (kind === "bearer") {
    // behind the star, from its lower rim (the star's middle is at 40, 20;
    // its body reaches 10 px down from there); they hang still indoors
    a.wind = windOf(ctx);
    a.tails = wearFrame(a.el, S.tails, 23, 26, "tails", look.indoor ? 0 : a.wind);
    const star = wearFrame(a.el, S.star, 21, 1, "star", 0);
    run.loop(star.querySelector("img"), S.star.w, 400 * STAR_FRAMES, STAR_FRAMES);
    if (look.glow) a.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(58, 42, 22, { opacity: 0.6, attrs: 'data-look="halo"' }));
  }
  return a;
}
// Place a standing figure and fade it in.
async function fadeUpAt(C, a, at, d, f = 5) {
  C.place(a, at.x, at.y, d);
  C.pose(a, f, d);
  return C.move(a.el, [{ ...C.at(a, at.x, at.y), opacity: 0 }, { ...C.at(a, at.x, at.y), opacity: 1 }], 500);
}
// Into the room (all the weather wear put away, the tails hanging) and out.
function indoors(S, a, inside = true) {
  LOOKS.inside(a.el, inside);
  if (a.tails) setFrame(a.tails, S.tails, inside ? 0 : a.wind);
}
function note(run, S, a) {
  // from the singer's own box, beside the head
  rise(run, a.el, S.note, a.w / 2 + a.d * 10, 16, { up: 14, ms: 1500, cls: "sq-note" });
}

// ---- the visit: the whole story of the afternoon and after, once
async function starring(run, C, S, ctx, P, G) {
  // with no porch card the line drops straight into the room: indoors from
  // the first frame, as the woman of the house always is in the room
  const inside = LOOKS.of(ctx, { indoor: true }), out = G.tied && !G.porchLeg ? inside : LOOKS.of(ctx);
  const d = P.dir, speed = out.hurry ? 70 * LOOKS.HURRY * 1.2 : 84;
  const host = makeFigure(run, C, S, ctx, "host", G.tied ? inside : out, speed);
  await $(fadeUpAt(C, host, G.at("host"), -d));
  if (G.tied) LOOKS.inside(host.el);
  const line = lineOf(P.size).map((kind) => ({ kind, a: makeFigure(run, C, S, ctx, kind, out, speed) }));
  // one after another: in beside the house, over to the next, to their places
  await Promise.all(line.map((m, i) => safe(async () => {
    await $(C.wait((i * 72000) / speed));
    const { a } = m, spot = G.at(m.kind);
    if (G.porchLeg) {
      const L = G.porchLeg;
      await $(C.drop(a, L, L.x0, legDir(L)));
      await $(C.walk(a, L, L.x1));
      await $(legHop(C, a, { c: G.entry.c, x0: G.entry.x, x1: G.entry.x + d, y: G.entry.y }));
      indoors(S, a);
    } else if (G.tied) await $(C.drop(a, { c: G.entry.c, y: G.entry.y }, G.entry.x, d));
    else C.place(a, G.entry.x, G.entry.y, d);
    await $(C.walk(a, G.tied ? { c: spot.c } : null, spot.x));
    C.pose(a, 5, d);
    if (G.tied) indoors(S, a);
  })));
  if (C.halted || run.dead) return;
  // the singing, the star turning all the while
  const singers = line.map((m) => m.a);
  for (let k = 0; k < 14; k++) {
    singers.forEach((a, i) => C.pose(a, (k + i) % 3 ? 6 : 5, d));
    if (k % 2 === 0) note(run, S, singers[(k / 2) % singers.length]);
    await $(C.wait(450));
  }
  singers.forEach((a) => C.pose(a, 5, d));
  // the food
  C.pose(host, 4, -d);
  await $(C.wait(700));
  for (const m of [...line].reverse()) {
    if (m.kind === "bearer") continue; // both hands on the pole
    C.pose(m.a, 7, d);
    wearFrame(m.a.el, S.sweet, m.a.w - (m.kind === "kid" ? 6 : 8), m.kind === "kid" ? 12 : 16, "treat");
    await $(C.wait(450));
    if (m.kind === "kid") bob(run, m.a, [0, -6, 0], 500);
  }
  await $(C.wait(1200));
  C.pose(host, 5, -d);
  // on to the next house: the last in goes first, the sweet put away as
  // each turns to go
  for (const m of [...line].reverse()) {
    const { a } = m, treat = a.el.querySelector('[data-look="treat"]');
    if (treat) run.fx(treat, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
    // out of doors again, unless the scene has no outdoors (one card)
    if (!out.indoor) indoors(S, a, false);
    const gone = G.tied ? C.exit(a, -d) : C.walk(a, null, G.entry.x, speed * 1.4);
    if (m.kind === "bearer") await $(gone);
    else await $(C.wait(G.tied ? 500 : 650));
  }
  // and the woman of the house goes back to her own work, faded out
  await $(C.move(host.el, [{ ...C.at(host, host.x, host.y), opacity: 1 }, { ...C.at(host, host.x, host.y), opacity: 0 }], 600));
}

// ---- the quiet hours
async function rest(run, C, S, ctx, P, G, scene) {
  const d = P.dir, p = G.porchSpot, early = scene === "porch" || (scene === "rest" && ctx.phase === "dawn");
  // outdoors only beside the porch (two cards) or on the bottom edge; where
  // her first place is in the room she is indoors from the first frame
  const outside = early && !p.none, look = G.tied && !outside ? LOOKS.of(ctx, { indoor: true }) : LOOKS.of(ctx);
  const host = makeFigure(run, C, S, ctx, "host", look, 60);
  const home = G.at("host");
  const stepIn = () => { if (G.tied) LOOKS.inside(host.el); };
  if (early) {
    // out beside the porch first (where there is one)
    const spot = p.none ? home : p;
    await $(fadeUpAt(C, host, spot, p.toPorch, 5));
    if (scene === "porch") {
      for (let k = 0; k < 8; k++) { C.pose(host, k % 2 ? 8 : 6, p.toPorch); await $(C.wait(450)); }
    } else {
      C.pose(host, 5, p.toPorch);
      await $(C.wait(1500));
      bob(run, host, [0, -3, 0], 900);
      await $(C.wait(1800));
    }
    if (!p.none) await $(G.tied ? C.jump(host, home.x, home.y, 30, 5) : C.walk(host, null, home.x));
    stepIn();
  } else {
    await $(fadeUpAt(C, host, home, d, 5));
    stepIn();
  }
  // at the table: the cloth straightened, or a plate set down, with a look
  // back across the room between; a long beat, so that she is seldom away
  for (let k = 0; k < 9; k++) {
    if (k % 3 === 2) {
      C.pose(host, 5, -d);
      await $(C.wait(1500));
      C.pose(host, 5, d);
      await $(C.wait(600));
      continue;
    }
    C.pose(host, 7, d);
    await $(C.wait(1100));
    C.pose(host, 5, d);
    await $(C.wait(700));
  }
  await $(C.wait(1200));
  await $(C.move(host.el, [{ ...C.at(host, host.x, host.y), opacity: 1 }, { ...C.at(host, host.x, host.y), opacity: 0 }], 600));
}

async function play(run, ctx) {
  const S = sprites(), { scene } = plan(ctx);
  const st = run.sq || (run.sq = {});
  if (!(await run.settle(1500))) return;
  if (!st.place || (st.place.mode !== "edge" && !DECOR.forPass(run.owner).some((c) => c.el === st.place.room))) st.place = choosePlace(run);
  let P = st.place;
  const lamp = lampsLit(ctx), pf = porchFrame(scene !== "starring", lamp, ctx.family === "snow"), table = tableOf(scene);
  let G = P.mode === "edge" ? null : onCards(run, st, S, P, pf, roomFrame(table, lamp));
  if (!G) {
    for (const k of ["porchD", "roomD"]) { if (propLive(st[k])) DECOR.remove(st[k], true); st[k] = null; }
    if (P.mode !== "edge") P = st.place = { mode: "edge", dir: P.dir, size: sizeFor(innerWidth - PORCH_W - 12) || "small" };
    G = onEdge(run, st, S, P, pf, table);
  }
  await castPass(run, { legs: G.tied ? [] : null }, async (C) => {
    if (scene === "starring") await starring(run, C, S, ctx, P, G);
    else await rest(run, C, S, ctx, P, G, scene);
  });
  await run.sleep(900);
}

defineSeason({
  id: "slaviq-us",
  name: "Slaviq",
  since: "0.3.4",
  cultures: ["usa"],
  region: "Alaska",
  // 7 January is Christmas on the Julian calendar; three main days.
  date: DATE.fixed(1, 7, 1, 9),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the star bearer", select: '[data-sf-actor="bearer"]' },
    decor: { name: "the porch", id: "slaviq-porch", min: 1 },
  },
  internals: { ART, STAR, STAR_FRAMES, STAR_N, starRows, PORCH, TABLE_ROWS, TABLE_STATES, SIZES, SLOTS, HALF, lineOf, slotX, sizeFor, plan, tableOf, porchFrame, roomFrame },
});
} // end of the show's own code
}
