// Skyfolk 0.3.6, show file "vloggeln-nl": built from src/seasons/vloggeln-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "vloggeln-nl";
export const helpers = ["church"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, actorAt, blank, bob, breath, byTop, cast, castPass, cell, defineSeason, dots, evening, fadeIn, fadeOut, grid, lazyArt, line, mirror, nod, out, pen, plainCross, puff, px, quietX, rise, roofSnow, safe, shown, snowTop, steadyGlowHtml, sweat, westernEaster, windOf } = K;
{ // the show's own code
// vloggeln-nl: Vlöggeln, Easter Sunday and Monday in Ootmarsum (eight young men in beige raincoats and hats, the Poaskearls, walk round the church early, then lead a chain of people hand in hand from the unlit fire pile through a house to the square, where small children are lifted three times)
//
// The small hours (the eight gather by the church) and the evening (four walk
// home under a street lamp) are the show's own, as are the townspeople's
// clothes and everything the weather does. The fire is never lit, nobody
// smokes or drinks, no word of a hymn is shown. No umbrellas: every hand in
// the chain holds a hand. With no card for a scene it plays along the bottom
// of the screen.

// ---- art
const VL_PAL = {
  ...PAL, B: "#d3bb8e", b: "#a98f66", Z: "#6b5844", z: "#4c3d2f", H: "#5a4129", C: "#b8433b", c: "#8a302b", L: "#343747",
  U: "#bdb6a8", t: "#98917f", V: "#5d6272", v: "#8fc3ee", M: "#a95d46", m: "#874835", R: "#9b3f33", D: "#40694a",
  W: "#7a5534", q: "#a47a4b", Q: "#5c3f28", I: "#2a2326", i: "#3a3033", F: "#2f3240", f: "#ffdf8a", G: "#d9a441",
};
const PW = 12, PH = 28; // a person's grid, facing right: rows 0..6 are head room for raised arms
const HY = 19; // the row of every adult's joined hands
const GAP = 22; // px between the centres of two in the chain: a hand on a hand
// The frames: 0-3 walk, hands out, singing; 4 stand, hands out; 5 stand, arms down; 6 stand, hands out, singing;
// 7-10 walk, arms down, singing; 11 stand, singing; 12 the rear hand out; 13 the front hand out; 14 the hat lifted;
// 15 a nod; 16 17 18 reaching to a child, holding it, holding it high; 19 a handshake; 20-23 walk, hat in hand;
// 24 stand, hat in hand; 25 looking up; 26-29 walk, arms down, silent; 30-33 walk, the front hand out.
const POSES = [
  ["a", "out", 1], ["p", "out", 1], ["b", "out", 1], ["p", "out", 1], ["p", "out"], ["p", "down"], ["p", "out", 1],
  ["a", "down", 1], ["p", "down", 1], ["b", "down", 1], ["p", "down", 1], ["p", "down", 1], ["p", "rear"], ["p", "front"],
  ["p", "hat"], ["p", "down", 0, 1], ["p", "low"], ["p", "mid"], ["p", "high", 1], ["p", "shake"],
  ["a", "carry"], ["p", "carry"], ["b", "carry"], ["p", "carry"], ["p", "carry"], ["p", "down", 0, -1],
  ["a", "down"], ["p", "down"], ["b", "down"], ["p", "down"],
  ["a", "front"], ["p", "front"], ["b", "front"], ["p", "front"],
];
const hatRows = (P, L, y, dx = 0) => { L(4 + dx, 7 + dx, y, "Z"); L(4 + dx, 7 + dx, y + 1, "z"); L(2 + dx, 9 + dx, y + 2, "Z"); };
function personFrames(o, v) {
  const ct = 14 - (o.tall || 0), coat = o.poas ? "B" : "C", shade = o.poas ? "b" : "c";
  return POSES.map(([legs, arms, open, head]) => {
    const g = grid(PW, PH), [P, L] = pen(g);
    const ln = (x0, y0, x1, y1, ch) => line(g, x0, y0, x1, y1, ch);
    // legs and shoes
    const trou = o.poas ? "k" : "L", [x1, x2] = legs === "a" ? [3, 8] : legs === "b" ? [5, 6] : [4, 7];
    ln(4 + (legs === "b" ? 1 : 0), 23, x1, 26, trou); ln(7 - (legs === "b" ? 1 : 0), 23, x2, 26, trou);
    L(x1, x1 + 1, 27, "k"); L(x2, x2 + 1, 27, "k");
    // the coat: long on a raincoat, flared below on a woman
    const hem = o.poas ? 23 : o.woman ? 23 : 21;
    for (let y = ct; y <= hem; y++) {
      const wide = o.woman && y > ct + 6 ? 1 : 0;
      L(3 - wide, 8 + wide, y, coat); P(3 - wide, y, shade);
    }
    if (!o.poas && !o.woman) for (let y = hem + 1; y <= 23; y++) L(4, 7, y, "L");
    if (o.poas) for (let y = ct + 2; y < hem; y += 3) P(7, y, shade);
    if (v.hot) { // the raincoat open over a white shirt; townspeople's sleeves are short
      if (o.poas) for (let y = ct; y <= ct + 6; y++) L(5, 7, y, "n");
      else L(6, 7, ct, "n");
    }
    if (v.wind) { // the coat's tails and a scarf, blown back
      for (let y = hem - 4; y <= hem; y++) L(3 - Math.min(3, y - hem + 4), 3, y, coat);
      L(0, 1, hem, shade);
      if (!o.poas) { L(3, 7, ct, "y"); L(1, 2, ct, "y"); P(0, ct + 1, "y"); }
    }
    // head
    const hy = ct - 4 + (head === 1 ? 1 : 0);
    for (let y = hy; y < hy + 4; y++) { L(4, 7, y, "s"); P(4, y, o.hair); }
    P(7, hy + 1 - (head === -1 ? 1 : 0), "k");
    if (open) { P(7, hy + 3, "d"); P(6, hy + 3, "d"); }
    if (head === -1) P(8, hy + 1, "s");
    const bare = arms === "hat" || arms === "carry" || arms === "shake" || !o.poas; // the hat is in a hand
    if (bare) { L(4, 7, hy - 1, o.hair); L(4, 5, hy, o.hair); if (o.woman) for (let y = hy; y <= ct + 1; y++) L(3, 4, y, o.hair); }
    else { hatRows(P, L, hy - 3); }
    if (v.wet && !o.poas) { L(3, 7, hy - 1, coat); for (let y = hy; y <= ct; y++) L(3, 4, y, coat); P(8, hy, coat); }
    if (v.wet && o.poas) { L(3, 4, ct - 2, shade); L(2, 5, ct - 1, shade); P(8, ct - 2, shade); L(8, 9, ct - 1, shade); }
    // arms, a sleeve and a hand
    const sy = ct + 1, short = v.hot && !o.poas;
    const arm = (sx, x, y, sleeve = shade) => {
      ln(sx, sy, x, y, sleeve);
      if (short) ln(sx + (x > sx ? 1 : -1), sy + (y > sy ? 1 : -1), x, y, "s");
      P(x, y, "s");
    };
    const hanging = (x, ch) => { ln(x, sy, x, HY - 1, ch); if (short) ln(x, sy + 2, x, HY - 1, "s"); P(x, HY, "s"); };
    const carried = () => { // the hat held by its brim, clear of the coat
      ln(4, sy, 2, HY - 2, shade); L(1, 3, HY, "Z"); L(1, 3, HY + 1, "z"); L(0, 5, HY + 2, "Z"); P(2, HY - 1, "s");
    };
    const outRear = () => { arm(3, 1, HY); P(0, HY, "s"); }, outFront = () => { arm(8, 10, HY); P(11, HY, "s"); };
    if (arms === "out") { outRear(); outFront(); }
    else if (arms === "down") hanging(5, shade);
    else if (arms === "rear") { outRear(); hanging(7, shade); }
    else if (arms === "front") { outFront(); hanging(4, shade); }
    else if (arms === "hat") { hanging(4, shade); arm(8, 11, hy - 4); hatRows(P, L, hy - 7, 2); } // lifted clear of the head
    else if (arms === "low") { arm(7, 11, HY + 2); arm(5, 9, HY + 3, coat); }
    else if (arms === "mid") { arm(7, 11, sy); arm(5, 9, sy + 1, coat); }
    else if (arms === "high") { ln(7, sy, 10, 7, shade); ln(10, 7, 10, 2, short ? "s" : shade); P(10, 2, "s"); P(11, 2, "s"); ln(3, sy, 2, 7, shade); ln(2, 7, 8, 3, short ? "s" : shade); P(8, 3, "s"); }
    else if (arms === "shake") { arm(8, 11, HY - 2); if (o.poas) carried(); else hanging(4, shade); } // the hat stays in the other hand
    else if (arms === "carry") carried();
    return out(g);
  });
}
const KW = 12, KH = 14; // a small child's grid: 0-3 walk, hands out; 4 stand, hands out; 5 stand; 6 arms up, cheering; 7 a hop
const KY = KH - PH + HY; // its hands: at the height of the grown-ups' and, at the grid's two edges, as far apart
function kidFrames(o, v) {
  return ["a", "p", "b", "p", "out", "stand", "up", "hop"].map((f) => {
    const g = grid(KW, KH), [P, L] = pen(g);
    const [x1, x2] = f === "a" ? [3, 8] : f === "b" ? [5, 6] : [4, 7];
    const foot = f === "hop" ? 12 : 13;
    line(g, 5, 11, x1, foot, "L"); line(g, 6, 11, x2, foot, "L");
    for (let y = 6; y <= 10; y++) L(4, 7, y, "C"); L(4, 4, 10, "c");
    for (let y = 2; y <= 5; y++) { L(4, 7, y, "s"); P(4, y, o.hair); }
    L(4, 7, 1, o.hair); L(4, 5, 2, o.hair); P(7, 3, "k");
    if (v.wet) { L(4, 7, 0, "C"); L(3, 8, 1, "C"); for (let y = 2; y <= 6; y++) L(3, 4, y, "C"); P(3, 6, "c"); L(3, 4, 5, "c"); }
    if (f === "up") { P(7, 5, "d"); P(6, 5, "d"); line(g, 4, 7, 2, 3, "C"); line(g, 7, 7, 9, 3, "C"); P(2, 2, "s"); P(9, 2, "s"); }
    else if (f === "stand" || f === "hop") { line(g, 6, 7, 6, 9, "c"); P(6, 10, "s"); }
    else { line(g, 4, 7, 1, KY, "c"); line(g, 7, 7, 10, KY, "c"); P(0, KY, "s"); P(KW - 1, KY, "s"); }
    return out(g);
  });
}
// The cast: eight Poaskearls (hair and height differ), six townspeople, three small children.
const POAS = [["a", 2], ["y", 0], ["k", 1], ["l", 2], ["d", 1], ["k", 2], ["a", 0], ["l", 1]].map(([hair, tall]) => ({ poas: true, hair, tall }));
const TOWN = [
  { woman: true, hair: "a", tall: -1, C: "#b8433b", c: "#8a302b" }, { hair: "k", tall: 1, C: "#3f66a8", c: "#2f4b7c" },
  { woman: true, hair: "y", tall: -1, C: "#4f8a54", c: "#38663d" }, { hair: "l", tall: 0, C: "#c9932f", c: "#976d1f" },
  { woman: true, hair: "H", tall: 0, C: "#7d5298", c: "#5b3a71" }, { hair: "a", tall: -3, C: "#2f8d92", c: "#216669" },
];
const KIDS = [{ hair: "y", C: "#e0493a", c: "#a8342a" }, { hair: "a", C: "#f0b429", c: "#b8871a" }, { hair: "k", C: "#2d9bd8", c: "#1f719f" }];
const VARIANTS = { plain: {}, wet: { wet: true }, hot: { hot: true }, wind: { wind: true }, storm: { wet: true, wind: true } };
const own = (o) => (o.C ? { ...VL_PAL, C: o.C, c: o.c } : VL_PAL);
function castArt(v) {
  const art = {};
  POAS.forEach((o, i) => { art[`p${i}`] = { frames: personFrames(o, v), pal: own(o) }; });
  TOWN.forEach((o, i) => { art[`t${i}`] = { frames: personFrames(o, v), pal: own(o) }; });
  KIDS.forEach((o, i) => { art[`k${i}`] = { frames: kidFrames(o, v), pal: own(o) }; });
  return art;
}
const SETS = Object.fromEntries(Object.entries(VARIANTS).map(([k, v]) => [k, castArt(v)]));
// snow on heads and shoulders, raindrops on brims and coats
const strips = (snow) => {
  const art = {};
  for (const [k, d] of Object.entries(SETS.plain)) {
    if (snow) { // on the head and, for the grown, on both shoulders
      const ct = k[0] === "k" ? 0 : 14 - ((k[0] === "p" ? POAS : TOWN)[+k.slice(1)].tall || 0);
      art[`snow_${k}`] = { frames: snowTop(d.frames, { rel: true, maxRow: 2, skip: "s" }).map((f) => (ct ? dots(f, [[4, ct + 1, "n"], [5, ct + 1, "n"], [8, ct + 1, "n"], [9, ct + 1, "n"]]) : f)), pal: VL_PAL, ring: false };
    }
    else if (k[0] !== "k") {
      const ct = 14 - ((k[0] === "p" ? POAS : TOWN)[+k.slice(1)].tall || 0);
      art[`rain_${k}`] = { frames: d.frames.map(() => dots(blank(PW + 2, PH + 2), [[3, ct - 4, "v"], [10, ct - 4, "v"], [4, ct + 2, "g"], [8, ct + 4, "v"], [5, ct + 7, "g"], [7, ct + 9, "v"]])), pal: VL_PAL, ring: false };
    }
  }
  return art;
};
const SNOW = strips(true), RAIN = strips(false);

// Snow lies two deep: under every whitened top, the roof's next pixel too.
const deep = (rows, roof) => rows.map((r, y) => [...r].map((c, x) => (y && rows[y - 1][x] === "n" && roof.includes(c) ? "n" : c)).join(""));
// The church: a plain stone side, a low tower with the plain cross, one window that is lit at night.
function churchArt(snow, lit) {
  const W = 58, H = 66, g = grid(W, H), [P, L] = pen(g);
  plainCross(g, 9, 0, "Z"); P(9, 3, "Z");
  for (let y = 4; y < 16; y++) { const hw = Math.min(8, Math.ceil((y - 3) * 0.7)); L(9 - hw, 9 + hw, y, "V"); }
  for (let y = 16; y < H; y++) L(2, 16, y, "U");
  for (let y = 21; y <= 27; y++) { L(5, 7, y, "F"); L(11, 13, y, "F"); }
  for (let y = 29; y < 44; y++) { const d = y - 29; L(17 + Math.max(0, 3 - d), Math.min(54, 52 + Math.floor(d / 4)), y, "V"); }
  for (let y = 44; y < H; y++) L(17, 53, y, "U");
  for (let y = 18; y < H; y += 5) for (let x = 3 + (y % 3); x < 53; x += 8) { if (g[y][x] === "U") { P(x, y, "t"); if (g[y][x + 1] === "U") P(x + 1, y, "t"); } }
  [22, 32, 42].forEach((x, i) => {
    const ch = lit && i === 2 ? "f" : "F";
    L(x + 1, x + 3, 48, ch); for (let y = 49; y <= 58; y++) L(x, x + 4, y, ch);
    for (let y = 49; y <= 58; y++) P(x + 2, y, lit && i === 2 ? "G" : "t");
  });
  for (let y = 53; y < H; y++) L(6, 12, y, "Q"); L(7, 11, 52, "Q"); L(2, 53, H - 1, "t");
  const rows = out(g);
  return snow ? deep(roofSnow(rows, "V", 4), "V") : rows;
}
// The fire pile: a heap of branches and split wood, never lit.
function pileArt(snow) {
  const W = 40, H = 44, g = grid(W, H), [P, L] = pen(g);
  const rnd = (i) => { const n = Math.sin(i * 12.9898) * 43758.5453; return n - Math.floor(n); };
  for (let y = 9; y < H; y++) { const hw = Math.round(3 + ((y - 9) / (H - 10)) * 15 + rnd(y) * 2 - 1); L(20 - hw, 20 + hw, y, "Q"); }
  for (let i = 0; i < 90; i++) {
    const y = 8 + Math.floor(rnd(i + 3) * 33), hw = 2 + ((y - 8) / 33) * 15, x = 20 + Math.round((rnd(i + 71) - 0.5) * 2 * hw);
    const dx = (rnd(i + 131) < 0.5 ? -1 : 1) * (3 + Math.floor(rnd(i + 5) * 6));
    line(g, x, y, Math.max(0, Math.min(W - 1, x + dx)), Math.max(0, y - 1 - Math.floor(rnd(i + 9) * 5)), ["W", "q", "W", "Q"][i % 4]);
  }
  for (const [x, y, x2, y2] of [[20, 14, 15, 0], [21, 14, 27, 2], [12, 22, 3, 13], [28, 21, 37, 14]]) line(g, x, y, x2, y2, "W");
  for (const x of [3, 11, 19, 27]) { for (let y = 39; y < 43; y++) L(x, x + 6, y, "W"); L(x, x + 1, 40, "G"); L(x, x + 1, 41, "q"); }
  const rows = out(g);
  return snow ? deep(roofSnow(rows, "WqQG"), "WqQG") : rows;
}
// The old house: two open doors, one at each end, two windows between them. The openings are clear, so
// that who goes behind the wall is seen there and nowhere else; the dark room is a picture behind them.
// Today's house, and a narrower one (less wall by the doors, the windows closer) for the cards of a phone.
const HH = 46, HOUSES = {
  wide: { W: 78, doors: [[3, 16], [61, 74]], windows: [[23, 34], [43, 54]] },
  slim: { W: 70, doors: [[2, 15], [54, 67]], windows: [[21, 32], [37, 48]] },
};
function houseArt(snow, { W, doors, windows }) {
  const g = grid(W, HH), [P, L] = pen(g);
  for (let y = 0; y < 16; y++) L(Math.max(0, 9 - y), Math.min(W - 1, W - 10 + y), y, y % 4 === 3 ? "m" : "R");
  for (let y = 16; y < HH; y++) { L(0, W - 1, y, "M"); if (y % 4 === 0) L(0, W - 1, y, "m"); }
  L(0, W - 1, 16, "Q");
  for (const [a, b] of doors) { L(a - 1, b + 1, 17, "n"); for (let y = 18; y < HH; y++) { P(a - 1, y, "Q"); P(b + 1, y, "Q"); L(a, b, y, "."); } }
  for (const [a, b] of windows) {
    for (let y = 21; y <= 35; y++) { P(a - 1, y, "n"); P(b + 1, y, "n"); L(a, b, y, "."); }
    L(a - 1, b + 1, 20, "n"); L(a - 2, b + 2, 36, "n");
  }
  // the open door leaves, swung against the frame
  const [[near], [, far]] = doors;
  for (let y = 18; y < HH; y++) { L(near, near + 1, y, "D"); L(far - 1, far, y, "D"); }
  P(near + 1, 33, "y"); P(far - 1, 33, "y");
  const rows = out(g);
  return snow ? deep(roofSnow(rows, "Rm"), "Rm") : rows;
}
const roomArt = ({ W, doors, windows }) => {
  const g = grid(W, HH), [, L] = pen(g);
  for (let y = 18; y < HH; y++) for (const [a, b] of doors) L(a, b, y, y > 42 ? "i" : "I");
  for (let y = 21; y <= 35; y++) for (const [a, b] of windows) L(a, b, y, "I");
  return out(g);
};
const lampArt = () => {
  const g = grid(11, 48), [P, L] = pen(g);
  L(3, 7, 0, "F"); L(2, 8, 1, "F");
  for (let y = 2; y <= 8; y++) { L(3, 7, y, "f"); P(2, y, "F"); P(8, y, "F"); }
  L(2, 8, 9, "F"); L(4, 6, 10, "F");
  for (let y = 11; y < 48; y++) L(5, 6, y, "F");
  L(3, 8, 46, "F"); L(2, 9, 47, "F");
  return out(g);
};
const NOTE = ["..nn.", "..n.n", "..n..", "nnn..", "nnn.."];
const CHEER = ["yy....yy....yy", ".yy...yy...yy.", "..yy..yy..yy..", "..............", "yyy........yyy"]; // bright, with the dark rim: on any card
const STEP = ["tttttttttt", "UUUUUUUUUU", "UUUUUUUUUU", "tttttttttt", "UUUUUUUUUU"];
const still = (rows, o) => ({ frames: [rows], pal: VL_PAL, ...o });
const THINGS = {
  church: still(churchArt(false, false)), churchLit: still(churchArt(false, true)), churchSnow: still(churchArt(true, false)), churchSnowLit: still(churchArt(true, true)),
  pile: still(pileArt(false)), pileSnow: still(pileArt(true)), house: still(houseArt(false, HOUSES.wide)), houseSnow: still(houseArt(true, HOUSES.wide)), room: still(roomArt(HOUSES.wide), { ring: false }),
  houseSlim: still(houseArt(false, HOUSES.slim)), houseSlimSnow: still(houseArt(true, HOUSES.slim)), roomSlim: still(roomArt(HOUSES.slim), { ring: false }),
  lamp: still(lampArt()), note: still(NOTE.map((r) => r.padEnd(5, ".")), { scale: 2 }), cheer: still(CHEER), step: still(STEP),
};
const things = lazyArt(THINGS);
const sheets = Object.fromEntries(Object.entries(SETS).map(([k, v]) => [k, lazyArt(v)]));
const snowSheets = lazyArt(SNOW), rainSheets = lazyArt(RAIN);
const ART = {
  ...THINGS, ...SNOW, ...RAIN,
  ...Object.fromEntries(Object.entries(SETS).flatMap(([v, set]) => Object.entries(set).map(([k, d]) => [`${v}_${k}`, d]))),
};

// ---- the story's choices (pure; the unit tests check it)
const CELLS = ["gathering", "round", "streets", "chain", "lift", "homeward"];
// plan(ctx) → { scene, opener (dusk: the lift first, then in turn with the chain) and the weather's choices }
function plan(ctx) {
  const c = cell(ctx), f = ctx.family, storm = f === "storm", wet = f === "rain" || storm;
  const windy = windOf(ctx) >= 2;
  const hot = ctx.band === "hot" || ctx.temperature >= 25;
  const variant = storm ? "storm" : wet ? "wet" : windy ? "wind" : hot ? "hot" : "plain";
  return {
    ...(c === 4 ? { opener: "lift", scene: "chain" } : { scene: CELLS[c] }),
    wet, storm, snow: f === "snow", fog: f === "fog", windy, hot, variant,
    cold: ctx.band === "freezing", lit: c === 0 || c >= 4 || c === 1 || f === "fog", lifts: storm ? 1 : 3,
  };
}
// The sequence of a window: the n-th (from 0).
const sceneAt = (P, n) => (P.opener && n % 2 === 0 ? P.opener : P.scene);
// How the chain stands: a house (on a card of HOUSE_MIN px or more, with the pile on another card of 260 px or
// more when there is one, else the eight stand beside the house), a short chain without house and pile on a card
// of 200 px or more, else along the bottom.
const HOUSE_MIN = 336, HOUSE_WIDE = 370; // a phone's cards get the slim house, from HOUSE_WIDE the wide one
const chainKind = (widths) => (widths.some((w) => w >= HOUSE_MIN) ? "house" : widths.some((w) => w >= 200) ? "short" : "bottom");
// The house on a card of w px, with the pile elsewhere or without: its width, where the eight's last one stands
// (without a pile) and the leftmost and rightmost place of its left side, px from the card's left edge.
function houseStage(w, pile) {
  const slim = w < HOUSE_WIDE, W = HOUSES[slim ? "slim" : "wide"].W * 2 + 4;
  const tail0 = slim ? 10 : 18, s0 = tail0 + 7 * GAP;
  // with a stretch of card on both sides: seen going in, and coming out again
  const lo = pile ? 56 : Math.max(36, s0 + (slim ? 18 : 24)), hi = Math.max(lo, w - W - (pile ? 60 : slim ? 6 : 14));
  return { slim, W, tail0, lo, hi };
}
// The square on a width w: three groups of a man behind, a lifter and a child → their places from the left.
function squarePlaces(w) {
  const S = Math.min(118, Math.max(68, (w - 12) / 3)), base = (w - 3 * S) / 2;
  return [0, 1, 2].map((i) => { const back = base + i * S + 14; return { back, adult: back + 24, child: back + 46 }; });
}

// ---- the stage
const safeCards = (run) => DECOR.forPass(run.owner).filter((c) => c.top < innerHeight - 20);
// The cards at least w px wide with h px above them; of those, the one where a thing fw px wide and h high
// covers least (cost: what is drawn under it).
const fits = (run, w, h, not) => byTop(safeCards(run), (c) => c.el !== not && c.width >= w && c.room >= h);
const costOn = (c, fw, h) => { const wide = Math.min(fw, c.width - 4); return quietX(c, c.l + 2, wide, h, c.l + 2, Math.max(c.l + 2, c.r - wide - 2)).cost; };
const least = (list, cost) => list.reduce((best, x) => (!best || cost(x) < best.n ? { x, n: cost(x) } : best), null)?.x || null;
const cardFor = (run, w, h, fw = w) => least(fits(run, w, h), (c) => costOn(c, fw, h));
// The house's card and, when there is another wide enough, the pile's: the two that cover least. With one
// such card only, the house stands there and no pile.
function pairUp(houses, pilesFor, costB, costA) {
  const pairs = [];
  for (const B of houses) {
    const others = pilesFor(B);
    if (others.length) for (const A of others) pairs.push({ A, B, n: costB(B) + costA(A) });
    else pairs.push({ A: null, B, n: costB(B) });
  }
  const two = pairs.filter((p) => p.A);
  return least(two.length ? two : pairs, (p) => p.n);
}
const chainCards = (run) => pairUp(fits(run, HOUSE_MIN, HOUSE_H), (B) => fits(run, 260, PILE_H, B.el), (c) => costOn(c, houseStage(c.width).W, HOUSE_H), (c) => costOn(c, PILE_W, PILE_H));
const bottomPlace = () => ({ c: null, l: 0, r: innerWidth, w: innerWidth, y: innerHeight - 2 });
const placeOn = (c) => (c ? { c, l: c.l, r: c.r, w: c.width, y: c.top } : bottomPlace());
const fadeInEl = (X, el, ms = 500, delay = 0) => X.C.move(el, [{ opacity: 0 }, { opacity: 1 }], ms, "linear", delay);
const fadeAll = (X, list, ms = 500) => Promise.all(list.map((a) => fadeInElOut(X, a.el, ms)));
const fadeInElOut = (X, el, ms) => X.C.move(el, [{ opacity: +getComputedStyle(el).opacity }, { opacity: 0 }], ms);
// A thing that stands: its foot at (x = its middle, y).
function thing(X, key, name, x, y, fade = 500) {
  const a = X.C.actor(things()[key], name);
  X.C.place(a, x, y + 1, 1);
  X.C.pose(a, 0, 1);
  if (fade) X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: fade });
  return a;
}
function person(X, key, name, extra) {
  const { run, P, look, C } = X, kid = key[0] === "k";
  const a = C.actor(sheets[P.variant]()[key], name, { cycle: 560, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, strips: P.snow ? { snow: snowSheets()[`snow_${key}`] } : {}, sweat: false });
    if (P.wet && !kid) run.wear(el, rainSheets()[`rain_${key}`], null, null, "drops");
  } });
  a.el.dataset.n = key;
  a.el.dataset.v = P.variant;
  if (extra) Object.assign(a, extra);
  C.pose(a, 5, 1);
  return a;
}
const pose = (X, a, f, d = a.d) => { a.el.dataset.f = f; X.C.pose(a, f, d); };
const walk = (X, a, from, d = a.d) => { a.el.dataset.f = from; X.C.cycle(a, from, 4, a.cycle / (X.P.storm ? 1.5 : 1), d); };
const mouth = (a) => { const p = actorAt(a.el); return p && { x: p.x + 8 * p.d, y: p.y - p.h + 28, p }; }; // the lips, 28 px under the frame's top
// The breath in the cold: puffs with a blue-grey edge that start before the mouth and rise straight up, narrow
// enough to stay in the gap to the next one's face. In a line or a row every second one breathes at a time
// (BEAT ms each turn). They are part of the figure (in el.fl: mirrored with it and carried along).
const BEAT = 1200;
const PUFF = [[18, 0, 7, 4], [20, -5, 5, 3]]; // [left in the figure's box, lower than the mouth, width, height]
const breathes = (slot, beat) => slot % 2 === beat % 2;
function breathe(run, a) {
  const at = 2 * (13 - ((a.el.dataset.n[0] === "p" ? POAS : TOWN)[+a.el.dataset.n.slice(1)].tall || 0));
  PUFF.forEach(([x, dy, w, h], i) => {
    const d = document.createElement("div");
    d.className = "vl-breath";
    d.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${h}px;background:#eef3fb;border:1px solid #6f86a3;border-radius:4px`;
    a.el.fl.appendChild(d);
    const to = (up) => `translate(${x}px,${at + dy - up}px)`;
    run.fx(d, [{ transform: to(0), opacity: 0 }, { transform: to(3), opacity: 1, offset: 0.2 }, { transform: to(9), opacity: 0.9, offset: 0.7 }, { transform: to(12), opacity: 0 }],
      { duration: 800, delay: i * 130, easing: "ease-out", fill: "both" }).finished.then(() => d.remove(), () => d.remove());
  });
}
// While a scene goes on: notes over the singers, breath in the cold, splashes in the rain.
function ambient(X, list, singing) {
  const { run, C, P } = X;
  let on = true, i = 0;
  const loop = safe(async () => {
    while (on && !C.halted) {
      const seen = list().filter((a) => shown(a.el) && !X.hidden(a));
      if (seen.length) {
        const a = seen[(i++ * 5) % seen.length], m = mouth(a);
        if (m && singing()) {
          rise(run, run.stage, things().note, m.x + 2, m.p.y - m.p.h + (a.sp.h > 40 ? 14 : 4), { up: 24, ms: 1500, clear: true, cls: "vl-note" });
        }
        if (m && P.wet) puff(run, m.p.x, m.p.y - 1, { n: 2, spread: 8, colour: "#bcd8f2", ms: 420 });
      }
      const beat = Math.floor(performance.now() / BEAT);
      if (P.cold && singing()) for (const a of seen) {
        if (a.sp.h < 40 || !POSES[+a.el.dataset.f]?.[2] || a.beat === beat || !breathes(a.slot || 0, beat)) continue;
        a.beat = beat;
        breathe(run, a);
      }
      await $(C.wait(P.cold ? 260 : 330));
    }
  });
  return async () => { on = false; await loop; };
}
// A line that walks as one: segs [{ x0, x1, y }] one after the other; the head goes from s0 to s1 px along them
// in ms; each member walks `off` px behind it. A member with `join` { t, D } (ms) walks up along the ground from the first card's left end in D ms and
// is in the line from t on. Ends fade. mirror: the walk goes from right to left.
const EDGE = 16;
function lineAt(segs, p) {
  let start = 0;
  for (let i = 0; i < segs.length; i++) {
    const len = segs[i].x1 - segs[i].x0;
    if (p <= start + len || i === segs.length - 1) return { i, x: segs[i].x0 + p - start, y: segs[i].y, in: p - start, len };
    start += len;
  }
  return null;
}
const edgeOpacity = (q, segs) => Math.max(0, Math.min(1, q.in / EDGE, (q.len - q.in) / EDGE));
function march(X, segs, list, s0, s1, ms, mirror) {
  const { C } = X, total = segs.reduce((n, s) => n + s.x1 - s.x0, 0);
  return Promise.all(list.map((m) => {
    const a = m.a, join = m.join || 0, ts = new Set([0, ms]);
    // where the line's end reaches the one walking up
    const pj = join ? s0 + (s1 - s0) * (join.t / ms) - m.off : 0, from = join ? join.t - join.D : 0;
    if (join) for (const t of [from, from + (Math.min(pj, EDGE) / pj) * join.D, join.t]) ts.add(t);
    let start = 0;
    const marks = [];
    for (const s of segs) { const len = s.x1 - s.x0; marks.push([start, 0], [start + EDGE, 0], [start + len - EDGE, 0], [start + len, 1]); start += len; }
    for (const [p, jump] of marks) {
      const t = join && p < pj ? from + (p / pj) * join.D : ((p + m.off - s0) / (s1 - s0)) * ms;
      if (t > 0 && t < ms) { ts.add(t); if (jump && p < total) { ts.add(t - 1); ts.add(t + 1); } }
    }
    let end = null;
    const kf = [...ts].filter((t) => t >= 0 && t <= ms).sort((x, y) => x - y).map((t) => {
      const p = join && t < join.t ? pj * Math.max(0, (t - from) / join.D) : s0 + (s1 - s0) * (t / ms) - m.off, q = lineAt(segs, Math.max(0, Math.min(total, p)));
      const op = p <= 0 || p >= total ? 0 : edgeOpacity(q, segs), x = mirror ? segs[0].x0 + segs[0].x1 - q.x : q.x;
      end = { x, y: q.y };
      return { offset: t / ms, ...C.at(a, x, q.y), opacity: op * (m.dim == null ? 1 : m.dim) };
    });
    const ok = C.move(a.el, kf, ms);
    return ok.then((done) => { if (done) Object.assign(a, end); return done; });
  })).then((all) => all.every(Boolean));
}
// Walk each of `list` straight to (x, y) at speed v, fading in once past `from` when it starts before it.
function stroll(X, a, x, v, o = {}) {
  const { C } = X, x0 = a.x, y0 = a.y, y = o.y != null ? o.y : y0, d = Math.abs(x - x0), ms = Math.max(1, (d / v) * 1000);
  const kf = [{ offset: 0, ...C.at(a, x0, y0), opacity: o.fadeIn ? 0 : 1 }];
  if (o.fadeIn && d > 30) {
    const k0 = Math.max(0, Math.min(0.8, Math.abs(o.from - x0) / d)), k1 = Math.min(0.95, k0 + 16 / d);
    kf.push({ offset: k0, ...C.at(a, x0 + (x - x0) * k0, y0 + (y - y0) * k0), opacity: 0 }, { offset: k1, ...C.at(a, x0 + (x - x0) * k1, y0 + (y - y0) * k1), opacity: 1 });
  }
  if (o.fadeOut && d > 24) { const k = 1 - 22 / d; kf.push({ offset: k, ...C.at(a, x0 + (x - x0) * k, y0 + (y - y0) * k), opacity: 1 }); }
  kf.push({ offset: 1, ...C.at(a, x, y), opacity: o.fadeOut ? 0 : 1 });
  a.x = x; a.y = y;
  return C.move(a.el, kf, ms);
}
const allOk = async (list) => { if ((await Promise.all(list)).some((v) => !v)) throw STOP; };
const halo = (a, x, y, size) => a.el.insertAdjacentHTML("beforeend", `<div class="vl-halo" style="position:absolute;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,226,150,.75),rgba(255,226,150,.35) 55%,rgba(255,226,150,0))"></div>`);

// ---- the church
const CHURCH_W = 120, CHURCH_H = 134;
function church(X, leftWish) {
  const { run, P } = X, c = cardFor(run, 200, CHURCH_H, CHURCH_W);
  if (!c) return { P0: bottomPlace(), a: null };
  const P0 = placeOn(c), lo = c.l + Math.min(leftWish, Math.max(0, c.width - CHURCH_W - 4)), hi = c.l + Math.max(lo - c.l, Math.min(c.width - CHURCH_W - 56, lo - c.l + 40));
  const x = Math.round(quietX(c, lo, CHURCH_W, CHURCH_H, lo, hi).x);
  return { P0, x, right: x + CHURCH_W, make() {
    const key = `church${P.snow ? "Snow" : ""}${P.lit ? "Lit" : ""}`;
    const a = thing(X, key, "church", x + CHURCH_W / 2, P0.y);
    if (P.lit && P.fog) halo(a, 90, 107, 56);
    return a;
  } };
}

// ---- gathering: three wait by the wall, two more come and lift their hats
async function gathering(X) {
  const { C } = X, ch = church(X, 40), P0 = ch.P0, y = P0.y;
  if (ch.make) ch.make();
  const x0 = ch.make ? ch.x + 18 : P0.l + P0.w * 0.18, x1 = ch.make ? Math.min(ch.right + 14, P0.r - 40) : x0 + 104;
  const wait = [0, 1, 2].map((i) => { const a = person(X, `p${i}`, "poaskearl"); C.place(a, x0 + i * 22, y, 1); fadeInEl(X, a.el); return a; });
  X.cast = wait;
  const stop = ambient(X, () => X.cast, () => false);
  await $(C.wait(1800));
  const come = [3, 4].map((i) => person(X, `p${i}`, "poaskearl"));
  const from = P0.r - 2, v = Math.max(34, (from - x1) / 3.5);
  await allOk(come.map((a, i) => { C.place(a, from + i * 24, y, -1); a.el.style.opacity = "0"; walk(X, a, 26, -1); return stroll(X, a, x1 + i * 24, v, { fadeIn: true, from }).then((ok) => { if (ok) pose(X, a, 5, -1); return ok; }); }));
  X.cast = [...wait, ...come];
  await $(C.wait(500));
  come.forEach((a) => pose(X, a, 14, -1));
  await $(C.wait(700));
  for (let k = 0; k < 2; k++) {
    wait.forEach((a) => pose(X, a, 15, 1));
    await $(C.wait(450));
    wait.forEach((a) => pose(X, a, 5, 1));
    await $(C.wait(350));
  }
  come.forEach((a) => pose(X, a, 5, -1));
  await $(C.wait(3200));
  await stop();
}

// Eight two by two: px behind the first.
const PAIRED = [0, 18, 42, 60, 84, 102, 126, 144];
const eight = (X) => PAIRED.map((off, i) => ({ a: person(X, `p${i}`, "poaskearl", { slot: i }), off }));

// ---- round: two by two round the church: past its front from the right, then back behind it; the last two
// look up at the tower
async function round(X) {
  const { C, P } = X, ch = church(X, 36), P0 = ch.P0, segs = [segOf(P0)];
  const M = eight(X), tail = PAIRED[7], len = P0.w - 8;
  const a = ch.make && ch.make();
  const at = (b) => actorAt(b.el);
  const speed = P.storm ? 62 : 44;
  M.forEach((m) => { m.a.el.style.opacity = "0"; });
  X.hidden = (b) => !at(b);
  const stop = ambient(X, () => M.map((m) => m.a), () => true);
  if (a) { // in front of it, from the card's right end to its left
    M.forEach((m) => { a.el.parentNode.appendChild(m.a.el); walk(X, m.a, 7, -1); });
    const s1 = len + tail + 4;
    await $(march(X, segs, M, 0, s1, (s1 / Math.max(speed, s1 / 17)) * 1000, true));
    await $(C.wait(300));
    M.forEach((m) => { m.a.el.style.opacity = "0"; a.el.parentNode.insertBefore(m.a.el, a.el); }); // behind it from here
    X.hidden = (b) => { const p = at(b); return !p || (p.x > ch.x + 4 && p.x < ch.right - 4); };
  }
  const goal = a ? Math.min(len - 14, ch.right - P0.l + 16 + tail) : len * 0.8;
  M.forEach((m) => walk(X, m.a, 7, 1));
  await $(march(X, segs, M, 0, goal, (goal / speed) * 1000));
  M.forEach((m) => pose(X, m.a, 11, 1));
  await $(C.wait(500));
  [M[6], M[7]].forEach((m) => pose(X, m.a, 25, -1));
  await $(C.wait(3200));
  await stop();
  // and on their way, off the card's right end
  M.forEach((m) => walk(X, m.a, 7, 1));
  const off = len + tail + 4;
  await $(march(X, segs, M, goal, off, ((off - goal) / Math.max(70, (off - goal) / 4)) * 1000));
}

// The cards a long walk goes over: up to two of them, else the bottom of the screen.
const segOf = (P0) => ({ x0: P0.l + 4, x1: P0.r - 4, y: P0.y });

// ---- streets: two by two through the old streets; a woman at the side listens until they have passed
async function streets(X) {
  const { C, P } = X;
  const a = cardFor(X.run, 200, 60), b = a && least(fits(X.run, 200, 60, a.el), (c) => costOn(c, c.width, 60));
  const places = byTop([a, b].filter(Boolean)).map(placeOn);
  if (!places.length) places.push(bottomPlace());
  const segs = places.map(segOf), last = places[places.length - 1];
  const wx = last.r - 56;
  const step = thing(X, "step", "step", wx, last.y);
  const w = person(X, "t2", "woman");
  C.place(w, last.r - 6, last.y, -1);
  w.el.style.opacity = "0";
  walk(X, w, 26, -1);
  const come = safe(async () => {
    await $(stroll(X, w, wx + 16, 30, { fadeIn: true, from: last.r - 8 }));
    const up = [C.at(w, wx + 16, last.y), C.at(w, wx + 8, last.y - 13), C.at(w, wx, last.y - 10)];
    w.x = wx; w.y = last.y - 10;
    await $(C.move(w.el, up, 450, "ease-in-out"));
    pose(X, w, 5, -1);
  });
  const M = eight(X), tail = PAIRED[7];
  M.forEach((m) => { walk(X, m.a, 7, 1); m.a.el.style.opacity = "0"; });
  [step, w].forEach((b) => b.el.parentNode.appendChild(b.el)); // she stands nearer than they walk: nobody hides her
  const total = segs.reduce((n, s) => n + s.x1 - s.x0, 0), s1 = total + tail + 4, ms = (s1 / Math.max(P.storm ? 52 : 36, s1 / 17)) * 1000;
  const stop = ambient(X, () => M.map((m) => m.a), () => true);
  const turn = safe(async () => {
    const passed = (ms * (total - 56 + tail + 8)) / s1;
    await $(C.wait(passed));
    pose(X, w, 5, 1);
  });
  await $(march(X, segs, M, 0, s1, ms));
  await turn;
  await come;
  await stop();
  await $(C.wait(600));
}

// ---- chain: hand in hand from the pile, townspeople linking on, through the house
const HOUSE_H = HH * 2 + 4, PILE_W = 84, PILE_H = 90;
async function chain(X) {
  const { C, P, run } = X;
  const widths = safeCards(run).filter((c) => c.room >= HOUSE_H).map((c) => c.width), kind = chainKind(widths);
  const on = kind === "house" ? chainCards(run) : null;
  const B = on ? on.B : kind === "short" ? cardFor(run, 200, 60) : null, A = on && on.A;
  const pb = placeOn(B), pa = A ? placeOn(A) : null, segs = pa ? [segOf(pa), segOf(pb)] : [segOf(pb)];
  const lenA = segs[0].x1 - segs[0].x0, total = segs.reduce((n, s) => n + s.x1 - s.x0, 0);
  const short = kind === "short", nPoas = short ? 4 : 8, nTown = short ? 3 : 6, row = (nPoas - 1) * GAP;
  const stage = kind === "house" ? houseStage(pb.w, !!pa) : null;
  const tail0 = pa || !stage ? Math.max(30, Math.min(104, lenA - row - 14)) : stage.tail0, s0 = tail0 + row;
  const slim = stage && stage.slim ? "Slim" : "";
  let house = null, hx = 0;
  if (pa) thing(X, P.snow ? "pileSnow" : "pile", "pile", pa.l + 6 + PILE_W / 2, pa.y);
  if (kind === "house") {
    const lo = pb.l + stage.lo, hi = pb.l + stage.hi;
    hx = Math.round(quietX(B, Math.min(hi, Math.max(lo, pb.l + (pb.w - stage.W) / 2)), stage.W, HOUSE_H, lo, hi).x);
    thing(X, `room${slim}`, "room", hx + stage.W / 2, pb.y);
  }
  const dim = (i) => (P.fog ? 1 - 0.5 * Math.max(0, i - 5) / 8 : 1);
  const M = Array.from({ length: nPoas }, (_, i) => ({ a: person(X, `p${i}`, "poaskearl", { slot: i }), off: i * GAP, dim: dim(i) }));
  // made last one first: who waits or walks up is drawn behind who is ahead
  const T = Array.from({ length: nTown }, (_, i) => nTown - 1 - i).map((j) => ({ a: person(X, `t${j}`, "townsperson", { slot: nPoas + j }), off: (nPoas + j) * GAP, dim: dim(nPoas + j) })).reverse();
  T.slice().reverse().forEach((m) => M[0].a.el.parentNode.insertBefore(m.a.el, M[0].a.el));
  // the house's front is drawn over them all: behind it they are seen in the openings only
  if (stage) house = thing(X, `house${slim}${P.snow ? "Snow" : ""}`, "house", hx + stage.W / 2, pb.y);
  const all = [...M, ...T];
  X.hidden = (a) => { const p = actorAt(a.el); return !p || (!!house && p.y > pb.y - 30 && p.x > hx && p.x < hx + stage.W); };
  let singing = false;
  const stop = ambient(X, () => all.map((m) => m.a), () => singing);
  // 1. the eight by the pile take hands, one after another
  M.forEach((m) => { const q = lineAt(segs, s0 - m.off); C.place(m.a, q.x, q.y, 1); pose(X, m.a, 5, 1); m.a.el.style.opacity = "0"; C.move(m.a.el, [{ opacity: 0 }, { opacity: m.dim }], 500); });
  T.forEach((m) => { m.a.el.style.opacity = "0"; });
  await $(C.wait(1100));
  for (let k = 0; k < nPoas - 1; k++) {
    pose(X, M[k].a, k ? 4 : 12, 1);
    pose(X, M[k + 1].a, 13, 1);
    await $(C.wait(340));
  }
  pose(X, M[nPoas - 1].a, 4, 1);
  await $(C.wait(700));
  // 2-4. off they go; each townsperson walks up from behind and takes the free hand
  singing = true;
  M.forEach((m) => walk(X, m.a, 0, 1));
  const s1 = total + (all.length - 1) * GAP + 4, speed = Math.max(P.storm ? 52 : 36, (s1 - s0) / (P.storm ? 15 : 22));
  const ms = ((s1 - s0) / speed) * 1000;
  const up = T.map((m, j) => {
    const t = (1800 + j * 1100) * (36 / speed), pj = s0 - m.off + (speed * t) / 1000;
    m.join = { t, D: Math.min(t, (pj / (1.9 * speed)) * 1000) };
    return safe(async () => {
      await $(C.wait(t - m.join.D));
      walk(X, m.a, 26, 1);
      await $(C.wait(m.join.D - 450));
      walk(X, m.a, 30, 1); // reaching for the free hand
      await $(C.wait(450));
      walk(X, m.a, 0, 1);
    });
  });
  await $(march(X, segs, all, s0, s1, ms));
  await Promise.all(up);
  await stop();
}

// ---- lift: the children lifted on the square
async function lift(X) {
  const { C, P, run } = X;
  const c = cardFor(run, 220, 90, 340), P0 = placeOn(c), y = P0.y, places = squarePlaces(P0.w);
  const spot = [];
  places.forEach((g, i) => { spot.push([`p${3 + i}`, LEADER.name, g.back, "back"], [["t0", "t1", "p0"][i], i < 2 ? "townsperson" : "poaskearl", g.adult, "adult"], [`k${i}`, "child", g.child, "child"]); });
  // they come onto the square in one line, hand in hand; the first goes furthest
  const L = spot.map(([key, name, x, role]) => ({ role, x: P0.l + x, a: person(X, key, name) })).reverse();
  const rush = P.storm ? 1.5 : 1, v = Math.max(62, P0.w / 4.6) * rush; // in a storm they hurry on and off
  X.cast = L.map((m) => m.a);
  let cheering = false;
  const stop = ambient(X, () => X.cast, () => false);
  await allOk(L.map((m, k) => {
    C.place(m.a, P0.l - 6 - k * GAP, y, 1);
    m.a.el.style.opacity = "0";
    walk(X, m.a, 0, 1);
    return stroll(X, m.a, m.x, v, { fadeIn: true, from: P0.l + 2 }).then((ok) => { if (ok) pose(X, m.a, 5, 1); return ok; });
  }));
  const kids = L.filter((m) => m.role === "child"), adults = L.filter((m) => m.role === "adult"), back = L.filter((m) => m.role === "back");
  kids.forEach((m) => { pose(X, m.a, 5, -1); m.a.el.parentNode.appendChild(m.a.el); });
  await $(C.wait(600));
  const move = (a, x, yy, ms) => { const from = C.at(a, a.x, a.y); a.x = x; a.y = yy; return C.move(a.el, [from, C.at(a, x, yy)], ms, "ease-in-out"); };
  for (let n = 0; n < P.lifts; n++) {
    adults.forEach((m) => pose(X, m.a, 16, 1));
    await $(C.wait(450));
    adults.forEach((m) => pose(X, m.a, 17, 1));
    await allOk(kids.map((m, i) => move(m.a, adults[i].a.x + 16, y - 12, 250)));
    kids.forEach((m) => pose(X, m.a, 6, -1));
    await allOk(kids.map((m, i) => move(m.a, adults[i].a.x + 13, y - 24, 200)));
    adults.forEach((m) => pose(X, m.a, 18, 1));
    await allOk(kids.map((m, i) => move(m.a, adults[i].a.x + 10, y - 36, 220)));
    cheering = true;
    back.forEach((m) => pose(X, m.a, 11, 1));
    kids.forEach((m) => { // the cheer marks stay bright while they are up there
      rise(run, run.stage, things().cheer, m.a.x, m.a.y - m.a.h + 4, { up: 8, ms: 1300, dx: 0, clear: true, cls: "vl-cheer" });
      run.fx(run.stage.lastElementChild, [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], { duration: 1300, fill: "both" });
    });
    await $(C.wait(1200));
    cheering = false;
    back.forEach((m) => pose(X, m.a, 5, 1));
    kids.forEach((m) => pose(X, m.a, 4, -1));
    await allOk(kids.map((m, i) => move(m.a, adults[i].a.x + 13, y - 24, 200)));
    adults.forEach((m) => pose(X, m.a, 17, 1));
    await allOk(kids.map((m, i) => move(m.a, adults[i].a.x + 16, y - 12, 180)));
    adults.forEach((m) => pose(X, m.a, 16, 1));
    await allOk(kids.map((m, i) => move(m.a, m.x, y, 250)));
    kids.forEach((m) => pose(X, m.a, 5, -1));
    adults.forEach((m) => pose(X, m.a, 5, 1));
    await $(C.wait(400));
  }
  // one hops for more
  const h = kids[1].a;
  for (let n = 0; n < 2; n++) {
    pose(X, h, 7, -1);
    await $(move(h, h.x, y - 9, 180));
    await $(move(h, h.x, y, 180));
    pose(X, h, 5, -1);
    await $(C.wait(200));
  }
  // hands again, and off
  const lead = L[0].a.x;
  L.forEach((m) => walk(X, m.a, 0, 1));
  await allOk(L.map((m, k) => stroll(X, m.a, lead - k * GAP, 70 * rush, { y }).then((ok) => { if (ok) pose(X, m.a, 4, 1); return ok; })));
  L.forEach((m) => walk(X, m.a, 0, 1));
  const vv = Math.max(60, (P0.r - lead + 8 * GAP) / 4) * rush;
  await allOk(L.map((m) => stroll(X, m.a, P0.r - 2, vv, { fadeOut: true })));
  await stop();
}

// ---- homeward: four walk home with their hats in hand, shake hands under the lamp and part
async function homeward(X) {
  const { C, P, run } = X;
  const c = cardFor(run, 200, 100, 120), P0 = placeOn(c), y = P0.y;
  const mid = c ? Math.round(quietX(c, P0.l + P0.w / 2 - 12, 24, 100, P0.l + 66, Math.max(P0.l + 66, P0.r - 90)).x) + 12 : P0.l + P0.w / 2;
  const lamp = thing(X, "lamp", "lamp", mid, y);
  lamp.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.fog ? 90 : 52, 13, 12, { opacity: P.fog ? 1 : 0.9 }));
  if (P.fog) halo(lamp, 13, 12, 70);
  const at = [46, 24, -24, -46], M = at.map((dx, k) => ({ dx, a: person(X, `p${k}`, "poaskearl", { slot: k }) }));
  X.cast = M.map((m) => m.a);
  const stop = ambient(X, () => X.cast, () => false);
  const v = Math.max(40, (mid + 46 - P0.l) / 4.5);
  await allOk(M.map((m, k) => {
    C.place(m.a, P0.l - 6 - k * 26, y, 1);
    m.a.el.style.opacity = "0";
    walk(X, m.a, 20, 1);
    return stroll(X, m.a, mid + m.dx, v, { fadeIn: true, from: P0.l + 2 }).then((ok) => { if (ok) pose(X, m.a, 24, 1); return ok; });
  }));
  await $(C.wait(900));
  M.forEach((m, k) => pose(X, m.a, 24, k % 2 ? 1 : -1)); // each to his neighbour
  await $(C.wait(500));
  M.forEach((m) => pose(X, m.a, 19));
  for (let n = 0; n < 3; n++) { await $(C.wait(300)); M.forEach((m) => bob(run, m.a, [0, 2, 0], 300)); await $(C.wait(300)); }
  M.forEach((m) => pose(X, m.a, 24));
  await $(C.wait(700));
  const far = Math.max(mid - 46 - P0.l, P0.r - mid - 46), away = Math.max(40, far / 3.6);
  await allOk(M.map((m) => {
    const d = m.dx < 0 ? -1 : 1, x = d < 0 ? P0.l + 2 - (m.dx + 46) : P0.r - 2 - (46 - m.dx);
    walk(X, m.a, 20, d);
    return stroll(X, m.a, x, away, { fadeOut: true });
  }));
  await stop();
}

const LEADER = { name: "poaskearl" }; // the live self-test looks for them
const SCENES = { gathering, round, streets, chain, lift, homeward };
async function vloggeln(run, ctx) {
  if (!(await run.settle(1500))) return;
  const P = plan(ctx), scene = sceneAt(P, run.vlN || 0);
  run.vlN = (run.vlN || 0) + 1;
  const look = LOOKS.of(ctx);
  // the scene is tied to the cards unless none takes it
  const need = { gathering: [200, CHURCH_H], round: [200, CHURCH_H], streets: [200, 60], chain: [200, HOUSE_H], lift: [220, 90], homeward: [200, 100] }[scene];
  const tied = !!cardFor(run, ...need) || (scene === "chain" && !!cardFor(run, 200, 60));
  run.vlScene = scene;
  await castPass(run, { legs: tied ? [] : null }, async (C) => {
    const X = { run, ctx, C, P, look, cast: [], hidden: () => false };
    await SCENES[scene](X);
    await $(fadeAll(X, C.actors)); // what still stands (church, pile, house, lamp, people) fades: nothing is cut
  });
}

defineSeason({
  id: "vloggeln-nl",
  name: "Vlöggeln",
  since: "0.3.4",
  version: 2,
  aka: ["Poaskearls"],
  cultures: ["netherlands"],
  date: DATE.westernEaster(0, 2),
  region: "Overijssel",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: vloggeln,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a Poaskearl", select: '[data-sf-actor="poaskearl"]' },
  },
  internals: { ART, VL_PAL, POSES, PW, PH, HY, GAP, POAS, TOWN, KIDS, plan, sceneAt, chainKind, HOUSE_MIN, houseStage, HOUSES, PUFF, breathes, pairUp, squarePlaces, lineAt, KW, KH },
});
} // end of the show's own code
}
