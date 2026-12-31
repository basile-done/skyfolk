// Skyfolk 0.3.6, show file "edinburgh-fringe-gb": built from src/seasons/edinburgh-fringe-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "edinburgh-fringe-gb";
export const helpers = ["diary","props","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, arcFrames, blank, blankCost, blankFirst, breath, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, firstBox, frameHtml, glowHtml, grid, hl, lazyArt, line, out, propLive, px, setDecor, setFrame, shadesOn, snowTop, steadyGlowHtml, sway, sweat, wearFrame, windOf } = K;
{ // the show's own code
// edinburgh-fringe-gb: Edinburgh Fringe (Scotland: the first Friday of August to the last Monday, two days before and one after): a young comedian puts her poster up, plays her first try-out to two people and a dog and fills the room night by night, while the street has a juggler on a tall unicycle, a living statue, a chicken with flyers and a sweeper
//
// The street scenes play on the widest card, the room scenes (try-out,
// stand-up, late, take-down) on another. The board and the stage are
// decorations; the people are actors. No letters or numbers anywhere.

// ---- art
const EF_PAL = {
  ...PAL, x: "#c68a5e", z: "#8a5a3c", // the skins (with s)
  M: "#e0a81e", m: "#b98510", T: "#1f9a90", N: "#333a5e", R: "#c8372d", V: "#2e2c38",
  C: "#e8e5da", c: "#cbc7b8", h: "#a7a396", i: "#5b584f", // the statue's stone
  H: "#4a3020", Y: "#f6cb45",
  O: "#f08a2c", P: "#e86aa6", Q: "#3fb8d8", q: "#2b86a3", G: "#97a0ab", F: "#4f9d55", I: "#3a6fc4", E: "#8b1e2d", f: "#6d1522", L: "#ffe39a",
};
const fig = (w, h, f) => { const g = grid(w, h); f(g); return out(g); };
const put = (g, rows, dx, dy) => rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, dx + x, dy + y, ch); }));

// ---- a person facing right: the head from row 2, the torso to row 13, the
// legs to row 19, the feet on row 20 of a 16 × 21 grid (ox, oy move it).
// c: h hair, style, t top, a sleeve, p trousers, f shoes, s skin, e T-shirt.
function head(g, c, ox, oy, face = {}) {
  const P = (x, y, ch) => px(g, ox + x, oy + y, ch), H = (a, b, y, ch) => hl(g, ox + a, ox + b, oy + y, ch), s = c.s;
  H(5, 9, 2, c.h); H(4, 10, 3, c.h);
  H(4, 5, 4, c.h); H(6, 10, 4, s);
  H(4, 5, 5, c.h); H(6, 10, 5, s);
  P(4, 6, c.h); H(6, 10, 6, s);
  H(6, 9, 7, s);
  // the eyes (s k s k s), and the mouth
  const lip = c.lip || "d";
  if (face.up) { P(7, 4, "k"); P(9, 4, "k"); } else if (face.shut) { P(7, 5, c.h); P(9, 5, c.h); } else { P(7, 5, "k"); P(9, 5, "k"); }
  if (face.wide) { P(7, 4, "n"); P(9, 4, "n"); P(8, 7, "k"); P(9, 7, "k"); }
  else if (face.laugh) { H(7, 9, 7, lip); P(8, 7, "n"); }
  else if (face.smile) { P(7, 6, lip); P(8, 7, lip); P(9, 6, lip); }
  else P(9, 7, lip);
  if (c.style === "curly") {
    for (const [x, y] of [[5, 1], [7, 1], [9, 1], [3, 2], [4, 2], [10, 2], [3, 3], [11, 3], [3, 4], [3, 5], [2, 4], [2, 6], [3, 6], [4, 7], [3, 7], [5, 6], [2, 8], [4, 8]]) P(x, y, c.h);
  }
  if (c.style === "bun") { H(3, 4, 2, c.h); H(3, 4, 3, c.h); }
  if (c.style === "long") { for (let y = 5; y <= 10; y++) H(3, 5, y, c.h); }
  if (c.style === "bald") { H(6, 9, 2, s); H(5, 10, 3, s); }
  if (c.style === "moustache") H(7, 10, 6, c.h);
  if (c.cap) { H(5, 9, 1, c.cap); H(4, 10, 2, c.cap); H(4, 12, 3, c.cap); }
}
function torso(g, c, ox, oy, lean = 0) {
  const H = (a, b, y, ch) => hl(g, ox + a + lean, ox + b + lean, oy + y, ch);
  H(6, 8, 8, c.s);
  for (let y = 9; y <= 13; y++) H(5, 10, y, c.t);
  H(6, 9, 8, c.t); H(7, 8, 8, c.e || c.s);
  if (c.e) { H(8, 9, 9, c.e); H(8, 9, 10, c.e); H(8, 9, 11, c.e); H(9, 9, 12, c.e); }
}
// An arm from the shoulder through the elbow to the hand (grid px).
function arm(g, c, pts) {
  for (let i = 1; i < pts.length; i++) line(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], c.a);
  const [x, y] = pts[pts.length - 1];
  px(g, x, y, c.s); px(g, x, y - 1, c.s);
}
const LEGSET = {
  stand: [[[6, 15], [6, 19], 5], [[9, 15], [9, 19], 8]],
  w0: [[[6, 15], [4, 19], 3], [[9, 15], [11, 19], 10]],
  w1: [[[6, 15], [6, 19], 5], [[8, 15], [9, 18], 8]],
  w2: [[[9, 15], [11, 19], 10], [[6, 15], [4, 19], 3]],
  w3: [[[8, 15], [8, 19], 7], [[7, 15], [5, 18], 4]],
  jump: [[[6, 15], [3, 17], 2], [[9, 15], [12, 17], 11]],
  kick: [[[6, 15], [6, 19], 5], [[9, 15], [12, 17], 11]],
};
function legs(g, c, pose, ox, oy) {
  const P = (x, y, ch) => px(g, ox + x, oy + y, ch), H = (a, b, y, ch) => hl(g, ox + a, ox + b, oy + y, ch);
  if (pose === "sit") { // thighs forward along the seat, shins down
    H(5, 12, 14, c.p); H(6, 13, 15, c.p);
    for (let y = 16; y <= 19; y++) H(12, 13, y, c.skirt ? c.s : c.p);
    H(12, 15, 20, c.f);
    return;
  }
  H(5, 10, 14, c.p);
  for (const [[x0, y0], [x1, y1], shoe] of LEGSET[pose]) {
    const col = c.skirt || c.shorts ? c.s : c.p;
    line(g, ox + x0, oy + y0, ox + x1, oy + y1, col);
    line(g, ox + x0 + 1, oy + y0, ox + x1 + 1, oy + y1, col);
    if (c.shorts) H(x0, x0 + 1, 15, c.p);
    H(shoe, shoe + 2, y1 + 1, c.f);
  }
  if (c.skirt) { H(4, 11, 14, c.p); H(4, 11, 15, c.p); H(3, 12, 16, c.p); }
}
// The arms' poses: the front arm, then the back arm ([] : hidden at the side).
const ARMS = {
  down: [[[7, 9], [7, 11], [8, 13]]],
  swingA: [[[7, 9], [9, 11], [11, 12]], [[6, 9], [4, 11], [3, 12]]],
  swingB: [[[7, 9], [5, 11], [4, 13]], [[9, 9], [11, 11], [12, 12]]],
  out: [[[7, 9], [9, 11], [13, 10]]],
  both: [[[7, 9], [9, 12], [13, 11]], [[8, 9], [11, 10], [13, 9]]],
  up: [[[8, 9], [11, 8], [13, 4]], [[6, 9], [3, 8], [1, 4]]],
  wave: [[[8, 9], [11, 9], [13, 5]]],
  wave2: [[[8, 9], [11, 10], [14, 7]]],
  face: [[[7, 9], [10, 11], [12, 7]]],
  chest: [[[7, 9], [6, 12], [9, 11]]],
  hips: [[[7, 9], [4, 11], [6, 13]]],
  clapA: [[[7, 9], [10, 11], [12, 9]], [[8, 9], [12, 10], [14, 8]]],
  clapB: [[[7, 9], [10, 11], [13, 9]], [[8, 9], [11, 10], [13, 9]]],
  lap: [[[7, 9], [7, 12], [10, 13]]],
  knee: [[[7, 9], [10, 11], [12, 13]]],
  point: [[[7, 9], [10, 9], [14, 7]]],
  shrug: [[[8, 9], [11, 11], [13, 9]], [[6, 9], [3, 11], [1, 9]]],
  none: [],
  // one free arm only, behind the body (the other hand has an umbrella)
  backA: [[], [[6, 9], [4, 11], [3, 12]]],
  backB: [[[7, 9], [5, 11], [4, 13]]],
  backUp: [[], [[6, 9], [3, 8], [1, 4]]],
  backWave: [[], [[6, 9], [3, 9], [0, 6]]],
  backOut: [[], [[6, 9], [3, 11], [1, 9]]],
};
// One frame of a person. o: legs, arms, face, hy (head dropped), hx (head
// forward), lean (torso forward), under(g), over(g) (things held, drawn
// behind the figure and on top).
function pose(c, o = {}, w = 16) {
  const ox = o.ox || 0;
  return fig(w, 21, (g) => {
    const [front, back] = ARMS[o.arms || "down"].length > 1 ? ARMS[o.arms] : [ARMS[o.arms || "down"][0], null];
    const at = (pts) => pts.map(([x, y]) => [x + ox, y]);
    if (o.under) o.under(g, ox);
    if (back) arm(g, { ...c, a: c.b || c.a }, at(back));
    legs(g, c, o.legs || "stand", ox, 0);
    torso(g, c, ox, 0, o.lean || 0);
    head(g, c, ox + (o.hx || 0) + (o.lean || 0), o.hy || 0, o.face);
    if (front && front.length) arm(g, c, at(front));
    if (o.over) o.over(g, ox);
  });
}
const WALK = ["w0", "w1", "w2", "w3"], SWING = ["swingA", "down", "swingB", "down"];
const walkFrames = (c, o = {}, w) => WALK.map((l, i) => pose(c, { ...o, legs: l, arms: o.arms || SWING[i] }, w));

// ---- the comedian: dark curly hair, mustard jacket, teal T-shirt, red shoes
const HER = { h: "H", style: "curly", t: "M", a: "m", p: "N", f: "R", s: "x", e: "T" };
const CASE_ROWS = ["..kk..", "..k...", "TTTTTT", "TnTTTT", "TTTTTT", "qqqqqq", "TTTTTT", ".k..k."];
// The roll of posters, held level across her: a straight tube of white paper
// with a dark band round it and the mustard print showing at its ends; its dark edge
// only where it lies on her (elsewhere the outline is there already).
const ROLL = ["ooooooooooooooo", "oMnnnnknnnnnnMo", "oMnnnnknnnnnnMo", "oMcccckccccccMo", "ooooooooooooooo"];
const HELD = ["MMMMMMM", "MkMMMkM", "MMMMMMM", "MMMMMMM", "kMMMMMk", "MkkkkkM", "MMMMMMM", "MMMMMMM"]; // her poster: a big smile
const HALF = ["nnMMMMnn", "cnkMMknc", "cnMMMMnc", "cnMMMMnc", "cnMMMMnc", "cnkkkknc", "cnMMMMnc", "nnMMMMnn"]; // the same, half rolled from both sides
// Walking with the suitcase behind her, with the roll under her arm or not.
const HW = 28, HX = 6;
const rollOn = (g, ox) => { ROLL.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== "o" || (g[9 + y][ox + 1 + x] || ".") !== ".") px(g, ox + 1 + x, 9 + y, ch); })); arm(g, HER, [[ox + 6, 9], [ox + 6, 10], [ox + 8, 12]]); };
const lug = (o) => pose(HER, { ...o, ox: HX, arms: "none", over: (g, ox) => {
  if (o.roll) rollOn(g, ox); else if (!o.wave) arm(g, HER, [[ox + 7, 9], [ox + 7, 11], [ox + 8, 13]]);
  put(g, CASE_ROWS, 0, 13); arm(g, HER, [[ox + 5, 9], [ox + 2, 11], [3, 13]]);
  if (o.wave) arm(g, HER, [[ox + 8, 9], [ox + 12, 8], [ox + 13, 4]]);
} }, HW);
// Free hands: 0–3 walk, 4 stand, 5 the poster unrolled before her, 6 held up,
// 7 smoothing (arm up and forward), 8 head tipped, 9 peeling (both hands up),
// 10 the poster half rolled, 11–12 walking with the roll under her arm, 13
// standing with it, 14 the same with a hand out, 15–16 walking so
const at = (o) => ({ ox: HX, ...o });
const withRoll = (o, hand) => pose(HER, at({ ...o, arms: "none", over: (g, ox) => { rollOn(g, ox); if (hand) arm(g, HER, [[ox + 8, 9], [ox + 11, 9], [ox + 14, 10]]); } }), HW);
const before = (art, x) => (g, ox) => { put(g, art, ox + x, 6); px(g, ox + x, 9, HER.s); px(g, ox + x, 12, HER.s); };
const FREE = [
  ...walkFrames(HER, at(), HW), pose(HER, at(), HW),
  pose(HER, at({ arms: "both", over: before(HELD, 12) }), HW),
  pose(HER, at({ arms: "none", over: (g, ox) => { arm(g, HER, [[ox + 7, 9], [ox + 10, 11], [ox + 12, 9]]); put(g, HELD, ox + 11, 0); px(g, ox + 11, 7, HER.s); arm(g, HER, [[ox + 9, 9], [ox + 13, 8], [ox + 17, 5]]); px(g, ox + 18, 4, HER.s); } }), HW),
  pose(HER, at({ arms: "none", over: (g, ox) => { arm(g, HER, [[ox + 7, 9], [ox + 11, 9], [ox + 15, 6]]); px(g, ox + 16, 6, HER.s); } }), HW),
  pose(HER, at({ hx: -1, hy: 1, arms: "hips" }), HW),
  pose(HER, at({ arms: "none", over: (g, ox) => { arm(g, HER, [[ox + 8, 9], [ox + 12, 8], [ox + 15, 4]]); arm(g, HER, [[ox + 7, 9], [ox + 11, 11], [ox + 15, 10]]); } }), HW),
  pose(HER, at({ arms: "both", over: before(HALF, 12) }), HW),
  withRoll({ legs: "w0" }), withRoll({ legs: "w2" }), withRoll({}), withRoll({}, true), withRoll({ legs: "w0" }, true), withRoll({ legs: "w2" }, true),
];
// Frames: 0–3 walk, 4 stand, 5 looking up, 6 breathing out, 7 smiling, 8
// waving. C.swap changes her between these and the free hands, so the sheets
// have the same number of frames (the rest: standing).
const lugs = (roll) => {
  const list = [...WALK.map((l) => lug({ roll, legs: l })), lug({ roll }), lug({ roll, face: { up: true }, hy: -1 }), lug({ roll, face: { shut: true }, hy: 1 }), lug({ roll, face: { smile: true } }), lug({ roll, wave: true, face: { smile: true } })];
  return [...list, ...Array(FREE.length - list.length).fill(list[4])];
};
const LUG = lugs(true), PULL = lugs(false);
// At the microphone: 0–3 walk, 4 stand, 5 hand to the mic (a tap), 6 one
// hand out, 7 both palms up, 8 pointing, 9 a hand on her chest with a smile,
// 10 a deep bow with a hand on her heart, 11 on the stool with the mic, 12
// the same, the other hand out, 13–14 walking with the mic in her hand, 15
// the mic held out to its stand, 16 standing with it
const bow = fig(HW, 21, (g) => {
  legs(g, HER, "stand", HX, 0);
  for (let i = 0; i < 6; i++) hl(g, HX + 5 + i, HX + 9 + i, 13 - Math.floor(i / 2), HER.t);
  head(g, HER, HX + 6, 6, { shut: true, smile: true });
  arm(g, HER, [[HX + 10, 12], [HX + 8, 15], [HX + 11, 13]]);
});
const HMIC = ["GG", "GG", "kk", ".k"]; // the microphone in her hand
const sit = (extra) => pose(HER, at({ legs: "sit", arms: "none", face: { smile: true }, over: (g, ox) => {
  arm(g, HER, [[ox + 7, 9], [ox + 9, 11], [ox + 11, 8]]); put(g, HMIC, ox + 12, 6);
  if (extra) arm(g, HER, [[ox + 8, 9], [ox + 12, 12], [ox + 15, 11]]); else arm(g, HER, [[ox + 8, 9], [ox + 9, 12], [ox + 11, 13]]);
} }), HW);
const micIn = (o, x, y) => pose(HER, at({ ...o, arms: "none", over: (g, ox) => { put(g, HMIC, ox + x + 1, y - 3); arm(g, HER, [[ox + 7, 9], [ox + 8, 12], [ox + x, y]]); } }), HW);
const MIC = [
  ...walkFrames(HER, at(), HW), pose(HER, at(), HW), pose(HER, at({ arms: "out" }), HW), pose(HER, at({ arms: "wave2", face: { smile: true } }), HW),
  pose(HER, at({ arms: "shrug", face: { laugh: true } }), HW), pose(HER, at({ arms: "point", face: { smile: true } }), HW), pose(HER, at({ arms: "chest", face: { smile: true } }), HW),
  bow, sit(false), sit(true),
  micIn({ legs: "w0" }, 9, 11), micIn({ legs: "w2" }, 9, 11), micIn({}, 13, 9), micIn({}, 9, 11),
];
// In the rain both her hands are full: a long mustard raincoat.
const coat = (frames, col, shade, from = 12, to = 17) => frames.map((f) => f.map((r, y) => (y >= from && y <= to ? r.replace(/[NTR]/g, (ch) => (ch === "N" ? col : ch)) : r)));

// ---- the juggler: black vest, red trousers, a small moustache, bare arms
const JUG = { h: "a", style: "moustache", t: "V", a: "s", p: "R", f: "k", s: "s" };
// A club, white with a red band: up, leaning right, level, leaning left.
const CLUB = {
  up: [".n", "nn", "RR", "nn", ".n", ".G"],
  ur: ["...nn", "..nRn", "..RR.", ".n...", "G...."],
  flat: ["G..nRnn", ".GnnRnn"],
  ul: ["nn...", "nRn..", ".RR..", "...n.", "....G"],
};
// His hat: on his head (the second with snow on it), and the same hat upside
// down for the money (its dark red lining; then with a coin in it).
const HATR = [["..kkkkkk..", "..kkkkkk..", "..kkkkkk..", "..RRRRRR..", "kkkkkkkkkk"], ["..nnnnnn..", "..kknkkk..", "..kkkkkk..", "..RRRRRR..", "nkkkkkkkkn"]];
const POT = ["kffffffffk", "..RRRRRR..", "..kkkkkk..", "..kkkkkk..", "..kkkkkk.."];
const MONEY = [POT, ["kffyyyfffk", ...POT.slice(1)]];
const STONE_POT = MONEY.map((f) => f.map((r) => r.replace(/k/g, "C").replace(/R/g, "h").replace(/f/g, "i"))); // the statue's
// The cascade: six places a club passes (left, top of its picture) and how it lies.
const PATH = [[6, 14, "up"], [2, 7, "ul"], [8, 0, "flat"], [18, 1, "ur"], [22, 9, "up"], [15, 15, "flat"]];
const clubsAt = (g, step, oy) => [0, 2, 4].forEach((k) => { const [x, y, d] = PATH[(step + k) % 6]; put(g, CLUB[d], x, y + oy); });
const BUNCH = (g, x, y) => { put(g, CLUB.ul, x - 3, y - 3); put(g, CLUB.up, x, y - 4); put(g, CLUB.ur, x, y - 3); };
// The unicycle: the wheel's hub, the post (P rows longer than the lowest),
// the pedals on their cranks, the saddle. Grid 30 wide, H(P) high.
const UH = (P) => 42 + P, POSTS = [5, 13, 19]; // low, over the onlookers' heads, tall
function cycle(g, P, f) {
  const H = UH(P), cx = 14, hub = H - 7;
  for (let a = 0; a < 40; a++) { const t = (a / 40) * 2 * Math.PI; px(g, Math.round(cx + 6 * Math.cos(t)), Math.round(hub + 6 * Math.sin(t)), "k"); }
  const spoke = f % 2 ? [[1, 1], [-1, -1], [1, -1], [-1, 1]] : [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (const [x, y] of spoke) for (let i = 1; i <= (f % 2 ? 4 : 5); i++) px(g, cx + x * i, hub + y * i, "G");
  px(g, cx, hub, "n");
  const saddle = hub - P - 10;
  for (let y = saddle + 1; y <= hub; y++) px(g, cx, y, "G");
  const crank = hub - P; // the chain wheel: the hub itself on the low one
  if (P) { line(g, cx - 1, crank, cx - 1, hub, "i"); px(g, cx + 1, crank, "k"); px(g, cx - 1, crank - 1, "k"); }
  px(g, cx, crank, "y");
  hl(g, cx - 3, cx + 3, saddle, "k"); hl(g, cx - 2, cx + 2, saddle + 1, "k"); px(g, cx + 4, saddle - 1, "k");
  return { cx, hub, saddle, crank };
}
function uniFrame(P, f, o = {}) {
  return fig(30, UH(P), (g) => {
    const { cx, saddle, crank } = cycle(g, P, f), sway = o.sway || 0;
    const top = saddle - 13, ox = cx - 8; // the torso's row 13 sits on the saddle
    // the legs to the pedals, one up one down
    const pedals = [[cx + (f % 2 ? -3 : 3), crank + (f % 2 ? -2 : 2)], [cx + (f % 2 ? 3 : -3), crank + (f % 2 ? 2 : -2)]];
    pedals.forEach(([x, y], i) => {
      const knee = [x + 3, saddle + 3 + (y - crank)];
      for (const d of i ? [0, 1] : [1]) { line(g, cx + d, saddle - 1, knee[0] + d, knee[1], i ? "R" : "d"); line(g, knee[0] + d, knee[1], x + d, y - 1, i ? "R" : "d"); }
      hl(g, x - 1, x + 2, y, "k");
    });
    const c = JUG, lean = o.lean || 0, at = (pts) => pts.map(([x, y]) => [x + ox + sway, y + top]);
    const A = o.arms || "balance";
    torso(g, c, ox + sway, top, lean);
    if (o.cape) capeOn(g, ox + sway + lean, top);
    head(g, c, ox + sway + lean, top + (o.hy || 0), o.face);
    if (A === "balance") { arm(g, c, at([[9, 9], [13, 11], [17, 11]])); arm(g, c, at([[6, 9], [2, 10], [0, 8]])); BUNCH(g, ox + sway + 17, top + 11); }
    if (A === "tip") { arm(g, c, at([[9, 9], [13, 12], [17, 13]])); arm(g, c, at([[6, 9], [2, 7], [0, 4]])); BUNCH(g, ox + sway + 17, top + 13); }
    if (A === "juggle") {
      const k = o.step;
      arm(g, c, at([[9, 10], [12, 12], [15, k % 2 ? 11 : 12]])); arm(g, c, at([[6, 10], [3, 12], [1, k % 2 ? 12 : 11]]));
      if (!o.bare) clubsAt(g, k, top - 12);
    }
    if (A === "bow") { arm(g, c, at([[7, 9], [6, 12], [10, 11]])); arm(g, c, at([[9, 9], [13, 12], [17, 14]])); BUNCH(g, ox + sway + 17, top + 14); }
    if (A === "hold") { arm(g, c, at([[9, 9], [12, 12], [14, 11]])); arm(g, c, at([[6, 9], [3, 12], [2, 11]])); put(g, CLUB.up, ox + sway + 13, top + 6); put(g, CLUB.up, ox + sway + 1, top + 6); put(g, CLUB.ur, ox + sway + 14, top + 6); }
  });
}
function capeOn(g, ox, oy) {
  // wide to the thighs, open down the front, its hood back on the shoulders
  for (let y = 8; y <= 17; y++) { const w = Math.floor((y - 7) / 3); hl(g, ox + 5 - w, ox + 10 + w, oy + y, y === 17 ? "Q" : "q"); }
  for (let y = 9; y <= 16; y++) px(g, ox + 9, oy + y, "Q");
  for (let y = 12; y <= 16; y++) { px(g, ox + 5, oy + y, "N"); px(g, ox + 12, oy + y, "N"); }
  hl(g, ox + 2, ox + 4, oy + 6, "Q"); hl(g, ox + 1, ox + 5, oy + 7, "q"); hl(g, ox + 2, ox + 5, oy + 8, "q");
  px(g, ox + 9, oy + 8, "y");
}
// Frames: 0–1 riding, 2 wobbling back, 3 wobbling forward, 4–9 juggling,
// 10 the clubs caught, 11 the bow from the saddle
// (bare: without the clubs in the air, for the snow on his head)
const uniSheet = (P, cape, bare) => [
  uniFrame(P, 0, { cape }), uniFrame(P, 1, { cape }),
  uniFrame(P, 0, { cape, arms: "tip", sway: -2, lean: -1, face: { wide: true } }), uniFrame(P, 1, { cape, arms: "tip", sway: 2, lean: 1, face: { wide: true } }),
  ...[0, 1, 2, 3, 4, 5].map((k) => uniFrame(P, k < 3 ? 0 : 1, { cape, bare, arms: "juggle", step: k, face: { up: true } })),
  uniFrame(P, 0, { cape, arms: "hold", face: { smile: true } }), uniFrame(P, 0, { cape, arms: "bow", lean: 3, hy: 3, face: { shut: true, smile: true } }),
];
// The unicycle alone, held upright while he is down.
const UNI = POSTS.map((P) => fig(30, UH(P), (g) => { cycle(g, P, 0); }));
// On foot, 30 × 30 (the cascade reaches above him; his feet on the last row).
// Frames: 0–3 walk with the clubs under his arm, 4 stand, 5 reaching down,
// 6 a jump for joy, 7–12 juggling, 13 bowing, 14 a hand out, 15 standing
// with both arms up
const under = (g) => { put(g, CLUB.ur, 4, 18); put(g, CLUB.ur, 3, 20); put(g, CLUB.flat, 2, 20); };
function footFrame(o, cape, clubs = true) {
  return fig(30, 30, (g) => {
    if (o.arms === "juggle") {
      legs(g, JUG, "stand", 7, 9); torso(g, JUG, 7, 9); if (cape) capeOn(g, 7, 9); head(g, JUG, 7, 9, { up: true });
      arm(g, JUG, [[16, 19], [19, 21], [22, o.step % 2 ? 20 : 21]]); arm(g, JUG, [[13, 19], [10, 21], [8, o.step % 2 ? 21 : 20]]);
      if (!o.bare) clubsAt(g, o.step, 2);
      return;
    }
    if (clubs) put(g, ["n.......", "nR......", ".nR.....", "..nn....", "...nn...", "....GG.."], 5, 17);
    const c = JUG;
    const [front, back] = ARMS[o.arms || "down"].length > 1 ? ARMS[o.arms] : [ARMS[o.arms || "down"][0], null];
    const at = (pts) => pts.map(([x, y]) => [x + 7, y + 9]);
    if (o.under) o.under(g);
    if (back) arm(g, c, at(back));
    legs(g, c, o.legs || "stand", 7, 9);
    torso(g, c, 7, 9, o.lean || 0); if (cape) capeOn(g, 7 + (o.lean || 0), 9);
    head(g, c, 7 + (o.lean || 0), 9 + (o.hy || 0), o.face);
    if (front) arm(g, c, at(front));
  });
}
const FOOT = (cape, bare) => [
  ...WALK.map((l, i) => footFrame({ legs: l, arms: SWING[i] }, cape)), footFrame({}, cape),
  footFrame({ arms: "knee", lean: 3, hy: 3 }, cape), footFrame({ legs: "jump", arms: "up", face: { laugh: true } }, cape),
  ...[0, 1, 2, 3, 4, 5].map((k) => footFrame({ arms: "juggle", step: k, bare }, cape)),
  footFrame({ arms: "chest", lean: 3, hy: 3, face: { shut: true, smile: true } }, cape), footFrame({ arms: "out" }, cape),
  footFrame({ arms: "up", face: { laugh: true } }, cape),
];
// Taking the stage down, without his clubs. Frames: 0–3 walk, 4 stand, 5 a
// hand out, 6 the folded curtain over his shoulder and a hand out, 7–8
// walking so
const CLOTH = [".EEEE....", "EEfEEEE..", "EfEEfEEE.", "EfEEf.EEE", "EfEEf..EE", "EfEEf....", "EfEEf....", "EfEEf....", "fffff...."];
const load = (l) => footFrame({ legs: l, arms: "out", under: (g) => put(g, CLOTH, 6, 15) }, false, false).map((r, y) => (y < 15 || y > 19 ? r : [...r].map((ch, x) => { const c = (CLOTH[y - 15] || "")[x - 6]; return c && c !== "." && x < 16 ? c : ch; }).join("")));
const PORTER = [...WALK.map((l, i) => footFrame({ legs: l, arms: SWING[i] }, false, false)), footFrame({}, false, false), footFrame({ arms: "out" }, false, false), load("stand"), load("w0"), load("w2")];

// ---- the living statue: a long coat and a tall hat, all pale stone
function statueFrame(o = {}) {
  return fig(20, 27, (g) => {
    const H = (a, b, y, ch) => hl(g, a, b, y, ch), P = (x, y, ch) => px(g, x, y, ch), lean = o.lean || 0, hy = o.hy || 0;
    const legx = o.walk === 1 ? [[6, 7], [11, 12]] : [[7, 8], [10, 11]];
    for (let y = 22; y <= 25; y++) for (const [a, b] of legx) H(a, b, y, "c");
    for (const [a, b] of legx) H(a, b + 1, 26, "h");
    for (let y = 13; y <= 21; y++) { const w = y > 18 ? 1 : 0; H(6 - w + (y < 16 ? lean : 0), 12 + w + (y < 16 ? lean : 0), y, "C"); }
    for (let y = 14; y <= 21; y++) P(10 + (y < 16 ? lean : 0), y, "h");
    H(7 + lean, 11 + lean, 12, "c");
    const hx = lean, ty = 6 + hy;
    H(6 + hx, 12 + hx, ty, "h"); // hair under the hat
    for (let y = ty; y <= ty + 5; y++) H(7 + hx, 11 + hx, y, "C");
    H(6 + hx, 7 + hx, ty + 1, "c"); P(6 + hx, ty + 2, "c"); P(6 + hx, ty + 3, "c");
    if (o.eyes === "open") { P(8 + hx, ty + 2, "i"); P(10 + hx, ty + 2, "i"); }
    else if (o.eyes === "peek") { H(7 + hx, 8 + hx, ty + 2, "h"); P(10 + hx, ty + 1, "i"); P(10 + hx, ty + 2, "i"); P(11 + hx, ty + 2, "n"); }
    else { H(8 + hx, 9 + hx, ty + 2, "h"); P(11 + hx, ty + 2, "h"); }
    H(9 + hx, 10 + hx, ty + 4, "h");
    const hat = (x, y) => { H(x + 1, x + 5, y, "C"); for (let k = 1; k <= 3; k++) H(x + 1, x + 5, y + k, "C"); H(x + 1, x + 5, y + 3, "h"); H(x - 1, x + 7, y + 4, "c"); for (let k = 0; k <= 3; k++) P(x + 5, y + k, "c"); };
    const stone = { s: "C", a: "c" };
    const A = o.arms || "down";
    if (A === "lift") { hat(13, 2); arm(g, stone, [[11, 13], [14, 12], [15, 8]]); arm(g, stone, [[7, 13], [5, 17], [6, 19]]); return; }
    if (A === "tip") { hat(6 + hx, ty - 5); for (let y = ty + 1; y <= 12; y++) P(12, y, "c"); arm(g, stone, [[11, 13], [13, 11], [13, ty]]); arm(g, stone, [[7, 13], [3, 14], [1, 10]]); return; }
    if (A === "brim") { hat(6 + hx, ty - 5); for (let y = ty + 1; y <= 12; y++) P(12, y, "c"); arm(g, stone, [[11, 13], [13, 11], [13, ty]]); arm(g, stone, [[7, 13], [6, 16], [6, 19]]); return; }
    if (A === "raise") { hat(12, 1); arm(g, stone, [[11, 13], [16, 11], [16, 7]]); arm(g, stone, [[7, 13], [6, 16], [6, 19]]); return; }
    if (A === "hold") { hat(1, 13); arm(g, stone, [[9, 13], [7, 18], [3, 18]]); arm(g, stone, [[11, 13], [13, 16], [14, 18]]); return; }
    if (A === "drop") { hat(1, 13); arm(g, stone, [[9, 13], [7, 18], [3, 18]]); arm(g, stone, [[11, 13], [15, 14], [17, 13]]); return; }
    hat(6 + hx, ty - 5);
    arm(g, stone, [[11, 13], [12, 16], [12, 19]]);
  });
}
// Frames: 0 still, 1 one eye open, 2 bowing with the hat lifted, 3 frozen in
// a new pose (a hand to the brim, the other out), 4 awake, its hat in the
// crook of its arm, 5 the same stepping, 6 the same, a card held out, 7 a
// hand at the brim, 8 the hat raised, half way into the bow
const STATUE = [
  statueFrame(), statueFrame({ eyes: "peek" }), statueFrame({ arms: "lift", lean: 2, hy: 3, eyes: "open" }), statueFrame({ arms: "tip" }),
  statueFrame({ arms: "hold", eyes: "open" }), statueFrame({ arms: "hold", walk: 1, eyes: "open" }), statueFrame({ arms: "drop", eyes: "open" }),
  statueFrame({ arms: "brim", eyes: "open" }), statueFrame({ arms: "raise", lean: 1, hy: 1, eyes: "open" }),
];
// Snow on it, with an outline of its own over the snow (pale on a pale card).
const stoneSnow = (frames) => frames.map((f) => {
  const W = f[0].length, g = grid(W + 2, f.length + 2), top = f.findIndex((r) => /[^.]/.test(r));
  const tops = Array.from({ length: W }, (_, x) => { const y = f.findIndex((r) => r[x] !== "."); return y < 0 || y - top > 14 ? -1 : y; });
  tops.forEach((y, x) => { if (y >= 0) for (const [i, j] of [[0, -1], [-1, 0], [1, 0]]) if (!f[y - 1 + j] || (f[y - 1 + j][x + i] || ".") === ".") px(g, x + 1 + i, y + j, "o"); });
  tops.forEach((y, x) => { if (y >= 0) { px(g, x + 1, y, "n"); px(g, x + 1, y + 1, "n"); } });
  return out(g);
});
const BOX = [["GGGGGGGGGGGGGG", "GccccccccccccG", "GcGGGGGGGGGGcG", "GccccccccccccG", "GccccccccccccG", "GGGGGGGGGGGGGG"]];
const COIN = [[".y.", "yLy", ".y."]];

// ---- a performer in a chicken suit, 20 × 23
function chickenFrame(o = {}) {
  return fig(20, 23, (g) => {
    const H = (a, b, y, ch) => hl(g, a, b, y, ch), P = (x, y, ch) => px(g, x, y, ch), tx = o.tilt || 0;
    // legs and yellow feet
    const feet = o.step === 1 ? [[6, 20], [12, 21]] : o.step === 2 ? [[7, 21], [11, 20]] : [[7, 21], [11, 21]];
    for (const [x, y] of feet) { for (let k = 18; k <= y; k++) P(x + 1, k, "O"); H(x, x + 3, y + 1, "y"); }
    // the round white body with a tail
    const W = [[5, 13], [4, 14], [3, 15], [3, 15], [3, 15], [3, 15], [4, 14], [5, 13], [6, 12]];
    W.forEach(([a, b], i) => H(a, b, 10 + i, "n"));
    H(1, 3, 10, "n"); H(1, 3, 11, "n"); H(2, 3, 12, "n"); P(0, 9, "n"); P(1, 9, "n");
    for (const [x, y] of [[5, 15], [6, 16], [8, 16], [9, 17], [12, 16], [13, 15]]) P(x, y, "w");
    // the hood with a red comb, the face in its opening
    const h = 6 + tx;
    H(h + 1, h + 6, 2, "n"); for (let y = 3; y <= 10; y++) H(h, h + 7, y, "n");
    H(h + 2, h + 5, 1, "R"); P(h + 2, 0, "R"); P(h + 4, 0, "R"); P(h + 6, 1, "R"); P(h + 5, 0, "R");
    for (let y = 4; y <= 8; y++) H(h + 2, h + 6, y, "s");
    P(h + 3, 5, "k"); P(h + 5, 5, "k");
    if (o.laugh) H(h + 3, h + 5, 7, "d"); else { P(h + 3, 7, "d"); H(h + 4, h + 5, 7, "d"); }
    H(h + 8, h + 9, 3, "y"); P(h + 8, 4, "O"); P(h + 2, 9, "R"); P(h + 3, 10, "R"); // the beak above the face, the wattle
    const wing = (pts) => { for (let i = 1; i < pts.length; i++) { line(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], "w"); line(g, pts[i - 1][0], pts[i - 1][1] + 1, pts[i][0], pts[i][1] + 1, "w"); } const [x, y] = pts[pts.length - 1]; P(x, y, "s"); P(x, y + 1, "s"); };
    const bundle = (x, y) => put(g, ["QQQ.", "PPPP", "yyyy", "nQQn", "PPPP"], x, y);
    const A = o.arms || "bundle";
    if (A === "bundle") { wing([[11, 12], [13, 15], [15, 14]]); bundle(14, 10); }
    if (A === "offer") { bundle(1, 12); wing([[7, 12], [5, 15], [4, 14]]); wing([[13, 12], [16, 13], [18, 11]]); }
    if (A === "danceA") { wing([[7, 12], [3, 9], [1, 6]]); wing([[13, 12], [16, 13], [17, 14]]); bundle(15, 9); }
    if (A === "danceB") { wing([[7, 12], [4, 14], [2, 15]]); wing([[13, 12], [16, 9], [17, 6]]); bundle(15, 1); }
    if (A === "fanA") { wing([[11, 12], [15, 13], [16, 9]]); put(g, ["Q.P.y", "QQPyy", ".QPy.", "..P.."], 14, 4); }
    if (A === "fanB") { wing([[11, 12], [15, 14], [17, 11]]); put(g, ["...Py", "QQPyy", "QQPy.", "..P.."], 15, 7); }
    if (A === "hat") { put(g, POT, 10, 12); wing([[8, 12], [10, 16], [13, 16]]); }
    if (A === "draw") { put(g, POT, 10, 12); wing([[8, 12], [10, 16], [13, 16]]); wing([[13, 11], [17, 8], [18, 4]]); }
  });
}
// Frames: 0–3 walk, 4 stand, 5–6 the dance, 7 a flyer held out, 8–9 shaking
// off the rain, 10–11 fanning itself, 12 with the hat, 13 drawing a pass,
// 14–15 walking with the hat
const CHICKEN = [
  chickenFrame({ step: 1 }), chickenFrame(), chickenFrame({ step: 2 }), chickenFrame(), chickenFrame(),
  chickenFrame({ arms: "danceA", step: 1, laugh: true }), chickenFrame({ arms: "danceB", step: 2, laugh: true }), chickenFrame({ arms: "offer" }),
  chickenFrame({ tilt: -1 }), chickenFrame({ tilt: 1 }), chickenFrame({ arms: "fanA" }), chickenFrame({ arms: "fanB" }),
  chickenFrame({ arms: "hat" }), chickenFrame({ arms: "draw", laugh: true }),
  chickenFrame({ arms: "hat", step: 1 }), chickenFrame({ arms: "hat", step: 2 }),
];
const FLYER = ["nQQn", "QQQQ", "nnnn", "nPPn", "nnnn"];
const FLYERS = [FLYER, FLYER.map((r) => r.replace(/Q/g, "y").replace(/P/g, "F")), FLYER.map((r) => r.replace(/Q/g, "P").replace(/P/g, "R"))].map((r) => r);
const PASS = [["RRR", "RRR", "RRR", "RRR"], ["III", "III", "III", "III"], ["FFF", "FFF", "FFF", "FFF"]];
const SMILE_FLYER = [["MMMMM", "MkMkM", "MMMMM", "kMMMk", "MkkkM", "MMMMM"]];

// ---- passers-by and the audience
const PEOPLE = {
  nia: { h: "k", style: "bun", t: "F", a: "F", p: "N", f: "a", s: "z", skirt: true },
  tom: { h: "b", style: "short", t: "I", a: "I", p: "l", f: "a", s: "s" },
  ada: { h: "G", style: "long", t: "P", a: "P", p: "I", f: "k", s: "s" },
  raj: { h: "k", style: "short", t: "O", a: "O", p: "V", f: "a", s: "x" },
  gus: { h: "w", style: "bald", t: "E", a: "E", p: "N", f: "a", s: "x" },
  lee: { h: "a", style: "long", t: "Q", a: "Q", p: "V", f: "R", s: "s" },
  sam: { h: "k", style: "curly", t: "n", a: "w", p: "I", f: "k", s: "z" },
  stat: { h: "h", style: "short", t: "C", a: "c", b: "c", p: "c", f: "h", s: "C", lip: "h" }, // the statue's performer, off duty
};
const WHO = ["nia", "tom", "ada", "raj", "gus", "lee", "sam"];
// Frames: 0–3 walk, 4 stand, 5 a hand up (no thanks / a wave), 6 the other
// wave, 7 a hand out (to take, to give), 8 reading what it holds, 9 laughing,
// 10 arms up, 11 leaning in, 12 starting back
const passer = (c) => [
  ...walkFrames(c), pose(c), pose(c, { arms: "wave", face: { smile: true } }), pose(c, { arms: "wave2", face: { smile: true } }),
  pose(c, { arms: "out" }), pose(c, { arms: "face", hy: 1 }), pose(c, { arms: "chest", face: { laugh: true }, hy: -1 }),
  pose(c, { arms: "up", face: { laugh: true } }), pose(c, { lean: 1, face: { smile: true } }), pose(c, { lean: -2, arms: "shrug", face: { wide: true }, legs: "kick" }),
];
// The same with an umbrella in the other hand: one free arm in every frame.
const passerWet = (c) => [
  pose(c, { legs: "w0", arms: "backA" }), pose(c, { legs: "w1" }), pose(c, { legs: "w2", arms: "backB" }), pose(c, { legs: "w3" }), pose(c),
  pose(c, { arms: "backUp", face: { smile: true } }), pose(c, { arms: "backWave", face: { smile: true } }),
  pose(c, { arms: "out" }), pose(c, { arms: "face", hy: 1 }), pose(c, { arms: "chest", face: { laugh: true }, hy: -1 }),
  pose(c, { arms: "backUp", face: { laugh: true } }), pose(c, { lean: 1, face: { smile: true } }), pose(c, { lean: -2, arms: "backOut", face: { wide: true }, legs: "kick" }),
];
// Seated in a chair, facing right: 0 sitting, 1 laughing, 2 slapping a knee,
// 3 asleep, leaning back onto a neighbour, 4 standing clapping, 5 the same,
// 6 with the tall hat on the knees, 7 asleep, the head a little lower
const seated = (c) => [
  pose(c, { legs: "sit", arms: "lap" }), pose(c, { legs: "sit", arms: "chest", face: { laugh: true }, hx: -1 }),
  pose(c, { legs: "sit", arms: "knee", face: { laugh: true }, hx: 1 }), pose(c, { legs: "sit", arms: "lap", face: { shut: true }, hx: -3, hy: 2, lean: -1 }),
  pose(c, { arms: "clapA", face: { laugh: true } }), pose(c, { arms: "clapB", face: { smile: true } }),
  pose(c, { legs: "sit", arms: "none", face: { smile: true }, over: (g) => { put(g, ["..hhh...", "..hhh...", "..hhh...", "..hhh...", "..kkk...", "iiiiiiii"], 8, 8); arm(g, c, [[7, 9], [6, 12], [8, 13]]); } }),
  pose(c, { legs: "sit", arms: "lap", face: { shut: true }, hx: -3, hy: 3, lean: -1 }),
];
// A child, 12 × 16. Frames: 0–3 walk, 4 stand, 5 arm up, 6 both up, 7 a hand
// out with a coin, 8 laughing, 9 leaning in, 10 starting back
function kidFrame(c, o = {}) {
  return fig(12, 16, (g) => {
    const H = (a, b, y, ch) => hl(g, a, b, y, ch), P = (x, y, ch) => px(g, x, y, ch), lean = o.lean || 0;
    H(4 + lean, 7 + lean, 0, c.h); H(3 + lean, 8 + lean, 1, c.h); H(3 + lean, 4 + lean, 2, c.h); H(5 + lean, 8 + lean, 2, c.s);
    P(3 + lean, 3, c.h); H(4 + lean, 8 + lean, 3, c.s); P(5 + lean, 3, "k"); P(7 + lean, 3, "k"); H(4 + lean, 8 + lean, 4, c.s); H(5 + lean, 7 + lean, 5, c.s);
    if (o.laugh) H(5 + lean, 7 + lean, 5, "d"); else P(7 + lean, 5, "d");
    for (let y = 6; y <= 9; y++) H(4, 8, y, c.t);
    H(4, 8, 10, c.p);
    const spread = o.walk === 0 || o.walk === 2 ? [[3, 2], [8, 9]] : [[4, 4], [7, 7]];
    spread.forEach(([x0, x1]) => { line(g, x0, 11, x1, 13, c.leg || c.s); line(g, x0 + 1, 11, x1 + 1, 13, c.leg || c.s); H(x1, x1 + 2, 14, c.f); });
    const a = { down: [[[5, 7], [5, 10]]], up: [[[7, 7], [9, 6], [10, 2]]], both: [[[7, 7], [9, 6], [10, 2]], [[4, 7], [2, 6], [1, 2]]], out: [[[6, 7], [8, 8], [11, 7]]], shrug: [[[7, 7], [10, 8], [11, 6]], [[4, 7], [2, 8], [1, 6]]], backUp: [[[4, 7], [2, 6], [1, 2]]], backOut: [[[4, 7], [2, 8], [1, 6]]] }[o.arms || "down"];
    a.forEach((pts) => arm(g, { a: c.a, s: c.s }, pts));
  });
}
const CHILD = { h: "a", t: "y", a: "y", p: "I", f: "R", s: "x" };
const kidFrames = (c, up, both, back) => [
  ...[0, 1, 2, 3].map((i) => kidFrame(c, { walk: i })), kidFrame(c), kidFrame(c, { arms: up, laugh: true }), kidFrame(c, { arms: both, laugh: true }),
  kidFrame(c, { arms: "out" }), kidFrame(c, { laugh: true }), kidFrame(c, { lean: 1 }), kidFrame(c, { arms: back, lean: -1, laugh: true }),
];
const KID = kidFrames(CHILD, "up", "both", "shrug"), KID_WET = kidFrames({ ...CHILD, leg: "I" }, "backUp", "backUp", "backOut"); // one arm free, long trousers
// A small dog, 14 × 10: 0–1 trotting, 2 standing, 3 sniffing, 4 sitting,
// 5 sitting with its tail (with a white tip) the other way
function dogFrame(o) {
  return fig(14, 10, (g) => {
    const H = (a, b, y, ch) => hl(g, a, b, y, ch), P = (x, y, ch) => px(g, x, y, ch);
    if (o.sit) {
      for (let y = 4; y <= 8; y++) H(3, 7 + (y < 6 ? 1 : 0), y, "l");
      H(5, 9, 9, "w"); H(3, 4, 9, "l");
      for (let y = 1; y <= 4; y++) H(7, 10, y, "l"); H(10, 12, 3, "l"); P(12, 3, "k"); P(9, 2, "k"); P(7, 0, "a"); P(7, 1, "a"); P(6, 2, "a");
      const tail = o.wag ? [[2, 7], [3, 3], [3, 2], [4, 1], [4, 0]] : [[2, 7], [1, 6], [0, 5], [0, 4], [0, 3]];
      tail.forEach(([x, y], i) => P(x, y, i > 2 ? "n" : "l"));
      return;
    }
    for (let y = 4; y <= 6; y++) H(3, 9, y, "l");
    H(5, 7, 6, "w");
    const legx = o.step ? [2, 5, 8, 10] : [3, 4, 8, 9];
    for (const x of legx) { P(x, 7, "l"); P(x, 8, "l"); P(x, 9, "w"); }
    const hy = o.sniff ? 4 : 0;
    for (let y = 1; y <= 4; y++) H(9, 11, y + hy, "l"); H(11, 13, 3 + hy, "l"); P(13, 3 + hy, "k"); P(10, 2 + hy, "k"); P(8, 1 + hy, "a"); P(8, 2 + hy, "a");
    P(2, 3, "a"); P(1, 2, "a"); P(1, 1, "a");
  });
}
const DOG = [dogFrame({ step: 1 }), dogFrame({ step: 0 }), dogFrame({}), dogFrame({ sniff: true }), dogFrame({ sit: true }), dogFrame({ sit: true, wag: true })];

// ---- the sweeper with a broad broom, 26 × 21. Frames: 0–3 pushing, 4 stand,
// 5 stooping, 6 looking at a flyer, 7 tucking it away
const SW = { h: "k", style: "short", t: "O", a: "G", p: "N", f: "k", s: "x", cap: "I" };
const SX = 10;
const broom = (g) => { line(g, SX + 15, 11, SX + 21, 18, "l"); line(g, SX + 16, 11, SX + 22, 18, "b"); hl(g, SX + 19, SX + 25, 19, "a"); for (let x = 19; x <= 25; x++) px(g, SX + x, 20, x % 2 ? "y" : "l"); };
const sweepFrame = (l) => pose(SW, { ox: SX, legs: l, arms: "none", lean: 1, over: (g, ox) => { broom(g); arm(g, SW, [[ox + 7, 9], [ox + 10, 12], [ox + 16, 12]]); arm(g, SW, [[ox + 9, 9], [ox + 12, 10], [ox + 15, 10]]); } }, 36);
// The broom upright behind his back, a hand on it.
const propped = { under: (g) => { line(g, SX + 1, 5, SX + 1, 18, "l"); hl(g, SX - 2, SX + 4, 19, "a"); for (let x = -2; x <= 4; x++) px(g, SX + x, 20, x % 2 ? "y" : "l"); arm(g, SW, [[SX + 6, 9], [SX + 3, 10], [SX + 1, 11]]); } };
const SWEEPER = [
  ...WALK.map(sweepFrame), sweepFrame("stand"),
  pose(SW, { ox: SX, arms: "knee", lean: 3, hy: 3, ...propped }, 36), pose(SW, { ox: SX, arms: "face", hy: 1, face: { smile: true }, ...propped }, 36), pose(SW, { ox: SX, arms: "chest", face: { smile: true }, ...propped }, 36),
];
const SCRAP = [["QQQ", "nQQ"], ["PP.", "PPP"], [".yy", "yyy"], ["FF", "nF"]].map((r) => r.map((x) => x.padEnd(3, ".")));

// ---- what stands on the cards
// The poster board, 34 × 34: 0 two sheets, 1 full, 2 bare; her poster goes on
// its right half at (21, 8). wet: a corner of two sheets droops; flap: a
// corner lifts in the wind.
const SHEETS = [[3, 4, 9, 11, "Q", "o"], [12, 3, 8, 10, "P", "s"], [4, 15, 8, 9, "y", "t"], [13, 13, 7, 12, "F", "o"], [20, 19, 10, 6, "R", "s"], [21, 3, 8, 6, "I", "t"], [8, 9, 6, 8, "O", "s"]];
function sheet(g, [x, y, w, h, col, mark], tweak) {
  for (let j = 0; j < h; j++) hl(g, x, x + w - 1, y + j, col);
  const cx = x + (w >> 1), cy = y + (h >> 1);
  if (mark === "o") { hl(g, cx - 1, cx + 1, cy - 1, "n"); hl(g, cx - 2, cx + 2, cy, "n"); hl(g, cx - 1, cx + 1, cy + 1, "n"); }
  if (mark === "s") { hl(g, x + 1, x + w - 2, cy - 1, "n"); hl(g, x + 1, x + w - 2, cy + 2, "n"); }
  if (mark === "t") for (let k = 0; k < 3; k++) hl(g, cx - k, cx + k, cy - 1 + k, "n");
  if (tweak === 1) { px(g, x + w - 1, y, "l"); px(g, x + w - 2, y, "l"); px(g, x + w - 1, y + 1, "l"); px(g, x + w - 3, y + 1, "w"); px(g, x + w - 2, y + 2, "w"); }
  if (tweak === 2) { px(g, x + w - 1, y + h - 1, "l"); px(g, x + w - 2, y + h - 1, "w"); px(g, x + w, y + h - 3, col); px(g, x + w, y + h - 2, col); }
}
function boardFrame(full, fx = 0) {
  return fig(34, 34, (g) => {
    for (let y = 1; y <= 26; y++) hl(g, 1, 32, y, "l");
    hl(g, 1, 32, 1, "b"); hl(g, 1, 32, 26, "b"); for (let y = 1; y <= 26; y++) { px(g, 1, y, "b"); px(g, 32, y, "b"); }
    for (let y = 27; y <= 33; y++) { hl(g, 4, 5, y, "a"); hl(g, 28, 29, y, "a"); }
    const list = [[SHEETS[0], SHEETS[2]], SHEETS, []][full];
    list.forEach((s, i) => sheet(g, s, fx && (i === 0 || i === 3) ? fx : 0));
  });
}
const BOARD = [0, 1, 2].flatMap((fx) => [0, 1, 2].map((full) => boardFrame(full, fx)));
// Her poster alone, as on the board: 0 crooked, 1 straight.
const POSTER = [["..MMMMMMM", "MMMkMMMkM", "MMMMMMMMM", "MMMMMMMM.", "MkMMMMkM.", "MMkkkkMM.", "MMMMMMMM.", ".MMMMMMM.", ".MMM....."].map((r) => r.padEnd(9, ".")), HELD.map((r) => `.${r}.`).concat(["........."])];
// The stage, 40 × 32: the curtain on its rail (0 hung, 1–3 drawn together,
// 4 gone, 5 the lamp out too), the platform, the lamp. The stool and the microphone on its stand
// are their own sprites.
function stageFrame(curtain) {
  return fig(40, 32, (g) => {
    hl(g, 1, 34, 1, "a"); for (let y = 1; y <= 27; y++) px(g, 1, y, "a");
    const end = [30, 23, 16, 10, 0, 0][curtain], on = curtain < 5;
    for (let x = 2; x <= end; x++) for (let y = 2; y <= 27; y++) px(g, x, y, (x % 6) < 2 ? "f" : "E");
    if (end) hl(g, 2, end, 2, "f");
    hl(g, 33, 35, 2, "k"); hl(g, 32, 36, 3, "k"); hl(g, 31, 37, 4, "k"); hl(g, 32, 36, 5, on ? "L" : "i"); if (on) hl(g, 33, 35, 6, "y");
    hl(g, 0, 39, 28, "l"); hl(g, 0, 39, 29, "b"); hl(g, 0, 39, 30, "a"); hl(g, 0, 39, 31, "a");
    for (const x of [6, 15, 24, 33]) { px(g, x, 30, "k"); px(g, x, 31, "k"); }
  });
}
const STAGE = [0, 1, 2, 3, 4, 5].map(stageFrame);
const POLE = Array(8).fill(".G..").concat(["kkkk"]);
const MICSTAND = [[".kk.", "kGGk", "kGGk", ".kk.", ...POLE], ["....", "....", "....", "kkk.", ...POLE]]; // with the microphone, without it
const STOOL = [["aaaaaaaa", "llllllll", ".a....a.", ".a....a.", ".aaaaaa.", ".a....a.", ".a....a."]];
const CHAIR = [["a.........", "a.........", "a.........", "a.........", "a.........", "a.........", "aaaaaaaaaa", "a.......a.", "a.......a.", "a.......a.", "a.......a.", "a.......a."]];
const DRIP = [[".v.", ".v.", "vnv", "vvv", ".v."]];

const shadesFor = (frames) => shadesOn(frames, (f) => {
  for (let y = 2; y < f.length; y++) { const m = /([sxz])k\1k\1/.exec(f[y]); if (m) return [y, m.index, m.index + 4]; }
  return null;
});
const A = (frames, o = {}) => ({ frames, pal: EF_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const ART = {
  lug: A(LUG), pull: A(PULL), free: A(FREE), mic: A(MIC), lugWet: A(coat(LUG, "M")), pullWet: A(coat(PULL, "M")), freeWet: A(coat(FREE, "M")),
  uni0: A(uniSheet(POSTS[0])), uni1: A(uniSheet(POSTS[1])), uni2: A(uniSheet(POSTS[2])), cape0: A(uniSheet(POSTS[0], true)), cape1: A(uniSheet(POSTS[1], true)), cape2: A(uniSheet(POSTS[2], true)),
  wheel0: A([UNI[0]]), wheel1: A([UNI[1]]), wheel2: A([UNI[2]]),
  foot: A(FOOT(false)), footWet: A(FOOT(true)), porter: A(PORTER), hat: A(HATR),
  case: A([CASE_ROWS]), statue: A(STATUE), box: A(BOX), money: A(MONEY), stonePot: A(STONE_POT), coin: A(COIN), chicken: A(CHICKEN), kid: A(KID), kidWet: A(KID_WET), dog: A(DOG), sweeper: A(SWEEPER),
  sweeperWet: A(coat(SWEEPER, "O")),
  flyer: A(FLYERS), pass: A(PASS), smile: A(SMILE_FLYER), scrap: A(SCRAP),
  board: A(BOARD), poster: A(POSTER), held: A([HELD]), stage: A(STAGE), micstand: A(MICSTAND), stool: A(STOOL), chair: A(CHAIR),
  drip: A(DRIP),
};
for (const [k, c] of Object.entries(PEOPLE)) { ART[k] = A(passer(c)); ART[`${k}Wet`] = A(passerWet(c)); ART[`${k}Sit`] = A(seated(c)); }
// snow on heads and dark glasses, one strip per sheet that goes out of doors
// (in the rain neither is worn); the juggler's snow from the frames without
// his clubs, which would take it off his head
const OUT = ["lug", "pull", "free", "uni0", "uni1", "uni2", "foot", "statue", "chicken", "kid", "sweeper", "dog", ...Object.keys(PEOPLE)];
const BARE = { uni0: uniSheet(POSTS[0], false, true), uni1: uniSheet(POSTS[1], false, true), uni2: uniSheet(POSTS[2], false, true), foot: FOOT(false, true) };
for (const k of OUT) {
  ART[`${k}Snow`] = strip(k === "statue" ? stoneSnow(STATUE) : snowTop(BARE[k] || ART[k].frames, { rel: true }));
  ART[`${k}Shades`] = strip(shadesFor(ART[k].frames));
}
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene per part and time of day (the small hours, dawn, morning,
// afternoon, dusk, the evening). Two names take turns: the first, then the
// second (the morning's draw is once).
const TABLE = Object.freeze({
  lead0: ["arrive", "arrive", "poster", "poster", "try-out", "try-out"],
  lead1: ["sweep", "sweep", "flyers", "flyers", "try-out", "try-out"],
  day: ["late", "sweep", ["draw", "flyers"], ["circle", "statue"], ["flyers", "statue"], "stand-up"],
  after: ["sweep", "sweep", "take-down", "take-down", "leave", "leave"],
});
const ROOMS = Object.freeze(["try-out", "stand-up", "late", "take-down"]);
const rowOf = (ctx) => (ctx.part === "lead" ? TABLE[ctx.dayIndex ? "lead1" : "lead0"] : TABLE[ctx.part] || TABLE.day);
// st: what the date has seen (drawn; aft, dusk: the last of the turns).
function plan(ctx, st = {}) {
  const at = cell(ctx), v = rowOf(ctx)[at];
  if (!Array.isArray(v)) return { scene: v, now: v };
  const [first, second] = v;
  const now = at === 2 ? (st.drawn ? second : first) : (at === 3 ? st.aft : st.dusk) === first ? second : first;
  return { opener: first, scene: second, now };
}
// The people in the seats at the stand-up: three on the first day (two in a
// room of three seats), every seat from day 18 on, never fewer than the day before.
function crowdOf(dayIndex, seats) {
  const first = seats > 3 ? 3 : seats - 1;
  return dayIndex >= 18 ? seats : first + Math.floor(((seats - first) * Math.max(0, dayIndex)) / 18);
}
const CLOSING = 24;
// The seats a room card of width w has room for, on any screen.
const seatsFor = (w) => Math.max(3, Math.min(7, Math.floor((w - 118) / 26)));
// Which chairs are taken by `count` people out of `seats`: a few apart at
// first, and nobody ever moves as the room fills.
const TAKEN = Object.freeze([0, 2, 3, 1, 5, 4, 6]);
const takenOf = (count, seats) => TAKEN.filter((i) => i < seats).slice(0, count);
// The unicycle for a card: 1, over the onlookers' heads (it may reach over
// the card above, as any figure); 2, the tall one, with `free` px empty up to
// that card; 0, the low one, close under the keep-clear line (`room` px).
const postFor = (free, room = free) => (free >= 126 ? 2 : room >= 114 ? 1 : 0);
// With no card to play on: the juggler by day, the comedian after dark.
const passerOf = (ctx) => (cell(ctx) >= 1 && cell(ctx) <= 3 ? "juggler" : "comedian");

// ---- cards
const onScreen = (k) => k.top < innerHeight * 0.92 && k.width >= 170;
const wide = (cards) => cards.filter(onScreen).sort((p, q) => q.width - p.width);
// The widest first; a narrow one with a blank spot never beats one the
// circle show has room on.
const widest = (cards) => { const all = wide(cards), big = all.filter((c) => c.width >= 260); return blankFirst(big.length ? big : all, { w: 72, up: 70 })[0] || null; };
// The card on which the whole room (its real size there) covers least of
// what is drawn above it; as good as each other: the first given.
const quietest = (cards, sizeOf) => cards.reduce((best, c) => { const cost = blankCost(c, sizeOf(c)); return !best || cost < best.cost - 0.5 ? { c, cost } : best; }, null);
// The street's card (the widest) and the room's (200 px or more, another one
// where it is as good), both kept from one sequence to the next.
function cardsOf(run, W, scene) {
  const all = DECOR.forPass(run.owner);
  const street = all.find((c) => c.el === W.streetEl && onScreen(c)) || widest(all);
  W.streetEl = street && street.el;
  let room = all.find((c) => c.el === W.roomEl && onScreen(c));
  if (!room && ROOMS.includes(scene)) {
    const fit = wide(all).filter((c) => c.width >= 200), list = [...fit.filter((c) => c !== street), ...fit.filter((c) => c === street)];
    const best = quietest(list, (c) => { const D = { board: scene === "take-down", seats: Array(seatsFor(c.width)) }; return { w: roomWidth(D), up: ROOM_H(D) - 2 }; });
    room = best && best.c;
  }
  W.roomEl = room ? room.el : null;
  return { street, room: room || null };
}
const legOf = (c) => ({ c, x0: c.l + 4, x1: c.r - 4, y: c.top - (c.cap ? 2 : 0) });

// The side of a card with room beside a box on it: -1 left, 1 right. The core
// slides a decoration to where it covers least, so a scene is placed from
// where it ended up.
const openSide = (b, leg) => (b.x - leg.x0 >= leg.x1 - b.x - b.w ? -1 : 1);
// x held on the card, `pad` px (half a figure) in from its ends.
const hold = (leg, x, pad = 20) => Math.max(leg.x0 + pad, Math.min(leg.x1 - pad, x));

// ---- what stands on the cards
const pickEl = (cards, d) => cards.filter((c) => c.el === d.data.el);
const each = (d, fn) => { if (d && !d.dead) for (const b of d.boxes.values()) fn(b.el, b); };
const lit = (look, w, h, size = 60) => (look.glow ? glowHtml(size, w / 2, h / 2) : "");

// The poster board: full (0 two sheets, 1 every sheet, 2 none), her (-1 none, 0 crooked, 1 straight),
// fx (0 flat, 1 wet corners, 2 lifted by the wind).
const BOARD_AT = { x: 42, y: 16 }; // her poster on it, in its box
const boardFrameOf = (D) => D.full + D.fx * 3;
const boardHtml = (S, D, x, y) => frameHtml(S.board, boardFrameOf(D), x, y, { attrs: "data-board" })
  + (D.her >= 0 ? frameHtml(S.poster, D.her, x + BOARD_AT.x, y + BOARD_AT.y, { attrs: `data-her="${D.her}"` }) : "");
function drawBoard(box) {
  box.el.innerHTML = boardHtml(sprites(), box.data, 0, 0);
}
// The statue on its box with the hat before it, facing the side of the card
// with room: f its frame.
const STATUE_W = 70, STATUE_H = 70;
function drawStatue(box) {
  const S = sprites(), D = box.data, flip = openSide(box, { x0: box.card.l, x1: box.card.r }) < 0;
  const side = (x, w) => (flip ? x : STATUE_W - x - w); // x as it is when it faces left
  const sx = side(STATUE_W - 44, S.statue.w), sy = STATUE_H - 16 - S.statue.h + 4;
  box.el.innerHTML = lit(D.look, STATUE_W, STATUE_H, 70)
    + frameHtml(S.box, 0, side(STATUE_W - 38, S.box.w), STATUE_H - S.box.h)
    + frameHtml(S.statue, D.f, sx, sy, { flip, attrs: "data-statue" })
    + (D.look.acc === "snow" ? frameHtml(S.statueSnow, D.f, sx, sy, { flip, attrs: "data-statue-snow" }) : "")
    + (D.hat ? frameHtml(S.stonePot, D.coin ? 1 : 0, side(0, S.stonePot.w), STATUE_H - S.stonePot.h, { attrs: "data-pot" }) : "")
    + (D.look.acc === "umbrella" ? frameHtml(S.drip, 0, side(STATUE_W - 32, S.drip.w), sy + 8, { attrs: "data-drip" }) : "");
  if (D.look.acc === "umbrella") fx(box, box.el.querySelector("[data-drip]"), [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(0)", opacity: 1, offset: 0.6 }, { transform: "translateY(36px)", opacity: 0 }], { duration: 2600, iterations: Infinity });
}
const fx = (box, el, kf, o) => el && box.data.run.fx(el, kf, o);
function statueSet(d, f) {
  if (!d || d.dead) return;
  d.data.f = f;
  each(d, (el) => ["[data-statue]", "[data-statue-snow]"].forEach((q) => { const e = el.querySelector(q); if (e) setFrame(e, sprites().statue, f); }));
}
// The coin in the statue's hat, seen from then on.
function statueCoin(d) {
  if (!d || d.dead) return;
  d.data.coin = true;
  each(d, (el) => setFrame(el.querySelector("[data-pot]"), sprites().stonePot, 1));
}
// The statue takes its hat, lifts it into a bow, slowly; and comes up again
// into its new pose.
async function statueBow(X, d) {
  for (const [f, ms] of [[7, 320], [8, 320], [2, 0]]) { statueSet(d, f); await wait(X, ms); }
}
async function statueFreeze(X, d) {
  for (const [f, ms] of [[8, 260], [7, 260], [3, 0]]) { statueSet(d, f); await wait(X, ms); }
}
// The room: the stage (curtain 0 hung … 4 gone, 5 the lamp out), the lamp, the stool and the
// microphone (mic 0 none, 1 on its stand, 2 the stand alone), the row of all
// the chairs to its right, empty or with somebody on it facing the stage, or,
// for the take-down, the poster board. seats: one entry per chair, null: empty.
const STAGE_W = 84, STOOL_X = 6, MIC_X = 56, FLOOR = 58 - 68, SEAT = 26, SEAT_X = 92; // FLOOR: the platform's top, from the box's foot
const roomWidth = (D) => (D.board ? STAGE_W + 100 : SEAT_X + D.seats.length * SEAT + 10);
const ROOM_H = (D) => (D.board ? 72 : 68);
function drawRoom(box) {
  const S = sprites(), D = box.data, H = box.h;
  let html = (D.curtain < 5 ? steadyGlowHtml(56, 70, H - 56) : "") + frameHtml(S.stage, D.curtain, 0, H - S.stage.h, { attrs: `data-stage="${D.curtain}"` });
  if (D.stool) html += frameHtml(S.stool, 0, STOOL_X, H + FLOOR - S.stool.h + 2, { attrs: "data-stool" });
  if (D.mic) html += frameHtml(S.micstand, D.mic - 1, MIC_X, H + FLOOR - S.micstand.h + 2, { attrs: `data-mic="${D.mic}"` });
  D.seats.forEach((s, i) => {
    const x = SEAT_X + i * SEAT;
    html += frameHtml(S.chair, 0, x + 6, H - S.chair.h, { flip: true, attrs: "data-chair" });
    if (!s) return;
    if (s.who === "dog") html += frameHtml(S.dog, s.f, x - 8, H - 14 - S.dog.h + 2, { flip: true, attrs: `data-seat="${i}" data-who="dog" data-f="${s.f}"` });
    else html += frameHtml(S[`${s.who}Sit`], s.f, x, H - S.adaSit.h, { flip: true, attrs: `data-seat="${i}" data-who="${s.who}" data-f="${s.f}"` });
  });
  if (D.board) html += boardHtml(S, D.board, box.w - S.board.w - 2, H - S.board.h);
  box.el.innerHTML = html;
}
function seatSet(d, i, f) {
  if (!d || d.dead || !d.data.seats[i]) return;
  d.data.seats[i].f = f;
  each(d, (el) => { const e = el.querySelector(`[data-seat="${i}"]`), s = d.data.seats[i]; if (e) { setFrame(e, sprites()[s.who === "dog" ? "dog" : `${s.who}Sit`], f); e.dataset.f = f; } });
}
const seatShake = (run, d, i, n = 4) => each(d, (el) => { const e = el.querySelector(`[data-seat="${i}"]`); if (e) run.fx(e, [{ transform: "translateY(0)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0)" }], { duration: 240, iterations: n }); });

// The decorations of this sequence: the ones it wants are put up (or set
// again), the others taken away. want: { board: {...}, statue: {...}, room: {...} }.
const SPECS = {
  board: (S, D) => ({ id: "ef-board", zone: D.zone, w: S.board.w, h: S.board.h, inset: 8, sink: 2, draw: drawBoard }),
  statue: (S, D) => ({ id: "ef-statue", zone: "centre-top", at: D.at, w: STATUE_W, h: STATUE_H, inset: 8, sink: 2, draw: drawStatue }),
  room: (S, D) => ({ id: "ef-room", zone: "top-left", w: roomWidth(D), h: ROOM_H(D), inset: 8, sink: 2, draw: drawRoom }),
};
function stand(run, W, want) {
  const S = sprites();
  W.d = W.d || {};
  for (const k of Object.keys(SPECS)) {
    let d = propLive(W.d[k], true);
    const D = want[k];
    // another size, card or place: a new one
    const key = D && `${roomKey(k, D)}`;
    if (d && (!D || d.fringeKey !== key || d.data.el !== D.el)) { DECOR.retire(d); d = W.d[k] = null; }
    if (!D) continue;
    if (!d) {
      d = W.d[k] = run.decorate({ ...SPECS[k](S, D), pick: pickEl, data: { ...D, run }, grow: (b) => fadeIn(b, 500) });
      d.fringeKey = key;
      continue;
    }
    // the same one with another look: the two cross-fade
    const was = lookOf(d.data);
    Object.assign(d.data, D, { run, lookKey: was });
    fadeFrame(run, d, lookOf(d.data), 500, "lookKey");
  }
}
// What is drawn of a decoration's data, to tell whether it changes.
const lookOf = ({ el, run, zone, at, lookKey, ...D }) => JSON.stringify(D);
const roomKey = (k, D) => (k === "room" ? `${roomWidth(D)}x${ROOM_H(D)}` : k === "statue" ? `${D.at}` : D.zone || "");
// The box of a decoration now (viewport px), or a stand-in at the leg's left.
function boxOf(W, k, leg, w, h) {
  const b = W.d[k] && firstBox(W.d[k]);
  return b ? { x: b.x, y: b.y, w: b.w, h: b.h } : { x: leg.x0, y: leg.y - h + 2, w, h };
}

// ---- the people
const WATCHED = { name: "juggler" }; // the actor the self-test looks for
const SHEET_WET = { lug: "lugWet", pull: "pullWet", free: "freeWet", sweeper: "sweeperWet", foot: "footWet", kid: "kidWet", ...Object.fromEntries(Object.keys(PEOPLE).map((k) => [k, `${k}Wet`])) };
// Where the mouth is (for the breath) on a sheet that is not a plain figure.
const MOUTH = { kid: [4, 12], foot: [6, 32], uni0: [6, 42], uni1: [6, 42], uni2: [6, 42], sweeper: [6, 14] };
// An actor dressed for the weather: o.umb (a hand free for an umbrella),
// o.indoor, o.statue (no breath, no dark glasses), o.n (walk frames), o.cycle.
function figure(X, C, sheet, name, o = {}) {
  const { run, S } = X, look = o.indoor ? X.inside : X.look;
  const key = look.acc === "umbrella" && SHEET_WET[sheet] ? SHEET_WET[sheet] : sheet, sp = S[key];
  return C.actor(sp, name, {
    n: o.n || 4, cycle: o.cycle,
    dress: (el) => {
      const small = sheet === "kid", strips = { snow: S[`${key}Snow`], shades: o.statue ? null : S[`${key}Shades`] };
      LOOKS.dress(run, el, look, {
        umbrella: o.umb ? (small ? [0, -18] : [Math.round(sp.w / 2) - 12, -14]) : null, strips, glow: 56,
        mouth: o.statue ? null : MOUTH[sheet] || [6, 14], sweat: o.statue ? false : undefined,
      });
    },
  });
}
const thing = (C, sp, name, x, y, f = 0, d = 1) => { const a = C.actor(sp, name, { n: 1 }); a.still = f; C.place(a, x, y, d); C.pose(a, f, d); return a; };
const opacity = (C, a, from, to, ms = 350) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: from }, { ...C.at(a, a.x, a.y), opacity: to }], ms);
// Fades in at x0 while already walking to x1, and stands there.
async function enter(X, a, x0, x1, speed = 48, frame = 4) {
  const { C, leg } = X, d = Math.sign(x1 - x0) || 1;
  a.el.style.opacity = "0";
  C.place(a, x0, leg.y, d);
  C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 350).then((ok) => { if (ok) a.el.style.opacity = "1"; });
  await $(C.walk(a, leg, x1, speed * X.pace));
  C.pose(a, frame, d);
}
const walk = async (X, a, x1, speed = 48, frame = 4) => { await $(X.C.walk(a, X.leg, x1, speed * X.pace)); X.C.pose(a, frame, a.d); };
// Walks to x1, fading out on the last steps.
async function goOff(X, a, x1, speed = 48) {
  const { C } = X, v = speed * X.pace, ms = (Math.abs(x1 - a.x) / v) * 1000;
  const gone = C.wait(Math.max(0, ms - 400)).then((ok) => ok && C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], Math.min(400, Math.max(ms, 1))));
  await $(C.walk(a, X.leg, x1, v));
  await $(gone);
  a.el.style.opacity = "0";
}
const wait = (X, ms) => $(X.C.wait(ms));
// A part of a scene that plays beside the rest and is waited for later: when
// the scene is broken off before that, its stop is no error.
const beside = (p) => { p.catch(() => {}); return p; };
const act = (X, a, f, d) => X.C.pose(a, f, d == null ? a.d : d);
// Where the point (i, j) of an actor's picture is (viewport px).
const spot = (a, i, j) => ({ x: a.x - a.w / 2 + (a.d < 0 ? a.w - i : i), y: a.y - a.h + 2 + j });
const toss = (X, sp, f, from, to, lift, ms, o) => $(X.C.toss(sp, f, from, to, lift, ms, o));

// ---- the street scenes
// She comes in with her suitcase and poster, looks up and about, breathes
// out, smiles and goes on.
async function arrive(X) {
  const { C, leg } = X, b = boxOf(X.W, "board", leg, 72, 72);
  const her = figure(X, C, "lug", "comedian");
  // clear of the board, on whichever side of the card it stands
  const mid = leg.x0 + (leg.x1 - leg.x0) * 0.4;
  const at = hold(leg, openSide(b, leg) < 0 ? Math.min(mid, b.x - 30) : Math.max(mid, b.x + b.w + 30), 30);
  await enter(X, her, leg.x0 + 12, at, 34);
  await wait(X, 900);
  act(X, her, 5); await wait(X, 2200);
  act(X, her, 5, -1); await wait(X, 1600);
  act(X, her, 5, 1); await wait(X, 1400);
  act(X, her, 6); await wait(X, 1500);
  act(X, her, 7); await wait(X, 1800);
  await goOff(X, her, leg.x1 - 12, 40);
}
// She puts her poster up, straightens it, and somebody with a dog stops.
async function poster(X) {
  const { C, S, leg } = X, d = X.W.d.board;
  const set = (v) => setDecor(d, "her", v);
  const b = boxOf(X.W, "board", leg, 72, 72), slot = { x: b.x + BOARD_AT.x + S.poster.w / 2, y: b.y + BOARD_AT.y + S.poster.h };
  // s: the side of the board she comes from, the one with room
  const s = openSide(b, leg), at = hold(leg, slot.x + s * 24, 30), from = hold(leg, at + s * 120, 30);
  const sheet = (k) => S[X.look.acc === "umbrella" ? SHEET_WET[k] : k];
  // it went up earlier: she comes back to look at it, without the roll
  const her = figure(X, C, X.up ? "pull" : "lug", "comedian");
  await enter(X, her, from, at, 46);
  await wait(X, 500);
  const bag = thing(C, S.case, "suitcase", her.x + s * 22, leg.y);
  if (X.up) C.swap(her, sheet("free"));
  else {
    act(X, her, 10); // the roll comes out from under her arm and opens
    C.swap(her, sheet("free"));
    await wait(X, 600);
    act(X, her, 5); await wait(X, 1300);
    act(X, her, 6); await wait(X, 700);
    const hand = spot(her, 40, 18);
    act(X, her, 7);
    await toss(X, S.held, 0, hand, slot, 6, 500);
    set(0);
    X.posted();
  }
  await wait(X, 900);
  act(X, her, 9); await wait(X, 900); // smoothed flat
  act(X, her, 7); await wait(X, 600);
  await walk(X, her, at + s * 14, 24);
  act(X, her, 4, -s); await wait(X, 300);
  const x = X.wide ? at + s * 70 : null;
  let walker = null, dog = null;
  const stroller = beside(x && hold(leg, x, 30) === x ? (async () => {
    walker = figure(X, C, "ada", "passer", { umb: true });
    dog = figure(X, C, "dog", "dog", { n: 2, cycle: 300 });
    await Promise.all([enter(X, walker, hold(leg, x + s * 70), x + s * 4, 40), enter(X, dog, hold(leg, x + s * 46), x - s * 20, 40, 2)]);
    act(X, dog, 4); act(X, walker, 11);
    await wait(X, 2600);
  })() : Promise.resolve());
  act(X, her, 8); await wait(X, 2000); // the head on one side
  await walk(X, her, at, 24);
  act(X, her, 7); await wait(X, 500);
  set(1); await wait(X, 900);
  await walk(X, her, at + s * 14, 24);
  act(X, her, 4, -s); await wait(X, 1200);
  await stroller;
  const leaving = beside(Promise.all(walker ? [goOff(X, walker, hold(leg, x + s * 80), 44), goOff(X, dog, hold(leg, x + s * 56), 44)] : []));
  await walk(X, her, at, 24);
  const to = hold(leg, at - s * 100, 30);
  act(X, her, 4); await wait(X, 200);
  C.swap(her, sheet("pull"));
  await wait(X, 400); // the case stays until her hand has it
  bag.el.remove();
  act(X, her, 7); await wait(X, 500);
  await Promise.all([goOff(X, her, to, 46), leaving]);
}
// The chicken and its flyers: one passer-by waves it politely by, the next
// takes one, looks and laughs.
async function flyers(X) {
  const { C, S, leg, ctx } = X, b = boxOf(X.W, "board", leg, 72, 72);
  // s: the side of the board with room. The chicken comes from that end and
  // stops half way; at(k): k px from it towards the board, where they come
  // from, never before the board
  const s = openSide(b, leg), edge = s < 0 ? b.x : b.x + b.w, W = s < 0 ? edge - leg.x0 : leg.x1 - edge;
  const spotX = hold(leg, edge + s * Math.max(78, W * 0.5), 24), way = Math.abs(spotX - edge) - 20;
  const at = (k) => hold(leg, spotX - s * Math.min(k, way));
  const first = figure(X, C, "tom", "passer", { umb: true });
  first.el.style.opacity = "0";
  const hen = figure(X, C, "chicken", "chicken");
  await enter(X, hen, at(-120), spotX, 46);
  const dance = async (n) => { for (let k = 0; k < n; k++) { act(X, hen, 5 + (k % 2), -s); await wait(X, 300); } act(X, hen, 4, -s); };
  await dance(5);
  if (X.look.acc === "umbrella") { for (let k = 0; k < 6; k++) { act(X, hen, 8 + (k % 2)); await wait(X, 140); } act(X, hen, 4); }
  if (ctx.band === "hot") { for (let k = 0; k < 7; k++) { act(X, hen, 10 + (k % 2)); await wait(X, 260); } }
  if (X.windy) { // up and out by the nearer side of the screen
    const left = hen.x < innerWidth / 2, far = left ? hen.x : innerWidth - hen.x;
    C.toss(S.flyer, 1, spot(hen, 36, 28), { x: left ? -24 : innerWidth + 24, y: leg.y - 150 }, 30, 1100 + far * 2, { spin: left ? -540 : 540 });
  }
  // the first: a polite wave, and on round it
  await enter(X, first, at(120), at(36), 50);
  act(X, hen, 7, -s);
  const held = wearFrame(hen.el, S.flyer, 33, 16, "flyer", 0);
  await wait(X, 900);
  act(X, first, 5); await wait(X, 800);
  act(X, first, 6); await wait(X, 500);
  held.remove();
  act(X, hen, 4, -s);
  await goOff(X, first, at(-100), 60);
  // the second takes one
  const second = figure(X, C, "nia", "passer", { umb: true });
  await enter(X, second, at(110), at(30), 50);
  act(X, hen, 7, -s);
  const out = wearFrame(hen.el, S.flyer, 33, 16, "flyer", 2);
  await wait(X, 900);
  act(X, second, 7);
  await wait(X, 350);
  out.remove();
  const got = wearFrame(second.el, S.flyer, 26, 16, "flyer", 2);
  act(X, hen, 4, -s);
  await wait(X, 300);
  // a step back to read it, clear of the chicken
  await $(C.move(second.el, [C.at(second, second.x, leg.y), C.at(second, at(54), leg.y)], 500));
  C.place(second, at(54), leg.y, s);
  got.style.left = "24px"; got.style.top = "10px";
  act(X, second, 8); await wait(X, 1500);
  got.style.left = "22px"; got.style.top = "20px";
  act(X, second, 9); await wait(X, 500);
  const jig = beside(dance(6));
  await wait(X, 1100);
  await Promise.all([jig, goOff(X, second, at(120), 50)]);
  await goOff(X, hen, at(-120), 50);
}
// The morning's draw: three passes into the hat the chicken holds, one out.
async function draw(X) {
  const { C, S, leg } = X, mid = (leg.x0 + leg.x1) / 2, gap = Math.min(46, (leg.x1 - leg.x0 - 60) / 2);
  const hen = figure(X, C, "chicken", "chicken");
  const jug = figure(X, C, "foot", "juggler", { umb: false });
  const sta = figure(X, C, "statue", "statue", { statue: true, cycle: 1000 });
  sta.carry = 4; // awake, its hat in the crook of its arm
  hen.carry = 14; // the hat for the passes in its wing
  jug.el.style.opacity = "0"; hen.el.style.opacity = "0"; sta.el.style.opacity = "0";
  await Promise.all([
    enter(X, jug, mid - gap - 60, mid - gap, 46),
    enter(X, hen, mid - 40, mid, 40, 12),
    enter(X, sta, mid + gap + 60, mid + gap, 40),
  ]);
  act(X, hen, 12, 1); act(X, jug, 4, 1); act(X, sta, 4, -1);
  const mouth = spot(hen, 34, 30);
  await wait(X, 700);
  act(X, jug, 14); await wait(X, 500);
  await toss(X, S.pass, 0, spot(jug, 44, 38), mouth, 16, 600);
  act(X, jug, 4);
  act(X, sta, 6); await wait(X, 500);
  await toss(X, S.pass, 1, spot(sta, 40, 28), mouth, 14, 600);
  act(X, sta, 4);
  await wait(X, 300);
  await toss(X, S.pass, 2, spot(hen, 26, 26), mouth, 16, 600);
  await wait(X, 800);
  act(X, hen, 13);
  const card = wearFrame(hen.el, S.pass, 34, 2, "pass", 0); // the red one: the juggler's
  await wait(X, 1300);
  for (let k = 0; k < 2; k++) {
    act(X, jug, 6);
    await $(C.jump(jug, jug.x, leg.y, 16, 6, 520));
    act(X, jug, 4); await wait(X, 150);
  }
  // the statue lifts its hat to him; he hops on, then stands with his arms up
  const hops = beside((async () => { for (let k = 0; k < 2; k++) { act(X, jug, 6); await $(C.jump(jug, jug.x, leg.y, 10, 6, 420)); act(X, jug, 15); await wait(X, 200); } })());
  for (const [f, ms] of [[8, 260], [2, 1100], [8, 260], [4, 500]]) { act(X, sta, f); await wait(X, ms); }
  await hops;
  card.remove();
  act(X, hen, 12); act(X, jug, 4);
  await wait(X, 600);
  await Promise.all([
    goOff(X, sta, Math.min(leg.x1 - 12, mid + gap + 70), 44),
    wait(X, 500).then(() => goOff(X, hen, Math.min(leg.x1 - 12, mid + 70), 44)),
    wait(X, 1000).then(() => goOff(X, jug, Math.min(leg.x1 - 12, mid - gap + 80), 46)),
  ]);
}
// A thing worn that takes the place of the same thing elsewhere: there at
// once, without the fade; and one taken off for such a change.
const solid = (box) => { box.getAnimations().forEach((a) => a.cancel()); return box; };
const taken = (box) => { box.sfOut = true; box.remove(); };
// A hat turned over in the air, from one foot point to another: an actor, so
// a halt takes it along.
async function flip(X, sp, f, from, to, lift, ms) {
  const { C } = X, a = thing(C, sp, "hat", from.x, from.y - 2, f);
  a.el.sq.style.transformOrigin = "50% 50%";
  const turn = C.move(a.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(180deg)" }], ms);
  await $(C.move(a.el, arcFrames(from, to, lift, (x, y) => C.at(a, x, y - 2)), ms));
  await $(turn);
  a.el.remove();
}
// The juggler's hat on his head (or the rider's), with snow on it while it snows.
const hatOn = (X, a, rider) => solid(wearFrame(a.el, X.S.hat, rider ? 16 : 18, rider ? 18 : 12, "hat", X.look.acc === "snow" ? 1 : 0));
// The hat in his hand: out before him (frame 14), or low as he bends (5).
const HAT_OUT = [34, 34], HAT_LOW = [32, 40];
const footOf = (a, [i, j], sp) => spot(a, i + sp.w / 2, j + sp.h); // a worn picture's foot, as C.toss wants it
// The circle show: in on the unicycle, the hat down, up again, a wobble,
// three clubs, the bow, a child's coin, the hat up and away. In a storm the
// unicycle stays away.
async function circle(X) {
  const { C, S, leg, W } = X, foot = X.ctx.family === "storm";
  const sb = W.d.statue ? boxOf(W, "statue", leg, STATUE_W, STATUE_H) : null;
  const right = sb && openSide(sb, leg) > 0; // the statue at the left end: the show to its right
  const x0 = right ? sb.x + sb.w + 4 : leg.x0, x1 = sb && !right ? sb.x - 4 : leg.x1, width = x1 - x0;
  const two = !X.phone && width >= 230 && !foot;
  const cx = Math.round(x0 + width / 2 - 4), hatX = cx + 30, y = leg.y;
  // the crowd: left of him and right of him, never in front
  const spots = two ? [["ada", -58], ["raj", -88], ["kid", 58], ["gus", 84]] : width >= 190 ? [["ada", -56], ["kid", 58]] : [["kid", 56]];
  const crowd = spots.map(([who, dx]) => ({ who, dx, a: figure(X, C, who, who === "kid" ? "child" : "passer", { umb: true }) }));
  for (const m of crowd) m.a.el.style.opacity = "0";
  const { room = 999, free = room } = leg.c || {};
  const t = postFor(Math.min(free, room), room), P = POSTS[t], cape = X.look.acc === "umbrella";
  const uniSheetName = `${cape ? "cape" : "uni"}${t}`;
  const saddleY = y - 2 * (17 + P) + 10; // a man sitting up there, on foot's picture
  const rider = () => figure(X, C, uniSheetName, WATCHED.name, { n: 2, cycle: 360 });
  const flying = { attrs: "data-hat" }, H = X.S.hat, snowy = X.look.acc === "snow" ? 1 : 0;
  const startX = Math.max(x0 + 30, cx - 130);
  let u = null, jug = null, hat = null;
  const gather = () => Promise.all(crowd.map(async (m, i) => {
    await wait(X, i * 250);
    const left = m.dx < 0, to = cx + m.dx, from = left ? Math.max(x0 + 8, to - 34) : Math.min(x1 - 8, to + 34);
    await enter(X, m.a, from, to, 36);
    act(X, m.a, 4, left ? 1 : -1);
  }));
  if (foot) {
    jug = figure(X, C, "foot", "juggler");
    hat = hatOn(X, jug, false);
    await enter(X, jug, startX, cx, 56);
  } else {
    u = rider();
    hat = hatOn(X, u, true);
    u.el.style.opacity = "0";
    C.place(u, startX, y, 1);
    opacity(C, u, 0, 1).then((ok) => { if (ok) u.el.style.opacity = "1"; });
    await $(C.walk(u, leg, cx, 60 * X.pace));
    act(X, u, 0);
  }
  const gathering = beside(gather());
  // down from the saddle (the unicycle stays in his other hand's reach)
  let wheel = null;
  const down = async (first) => {
    wheel = thing(C, S[`wheel${t}`], "unicycle", u.x, y);
    jug = figure(X, C, "foot", "juggler");
    if (first) hat = hatOn(X, jug, false); // later it is on the ground
    C.place(jug, cx + 2, saddleY, 1);
    act(X, jug, 4, 1);
    u.el.remove();
    await $(C.jump(jug, cx + 20, y, 10, 6, 520));
    act(X, jug, 4, 1);
  };
  const mount = async () => {
    await $(C.jump(jug, cx + 2, saddleY, 18, 6, 560));
    u = rider();
    C.place(u, wheel.x, y, 1);
    act(X, u, 0, 1);
    jug.el.remove();
    wheel.el.remove();
  };
  let money = null;
  // off his head into his hand, down as he bends, turned over on the ground
  const hatDown = async () => {
    act(X, jug, 14, 1);
    hat.remove();
    await toss(X, H, snowy, footOf(jug, [18, 12], H), footOf(jug, HAT_OUT, H), 4, 300, flying);
    hat = wearFrame(jug.el, H, ...HAT_OUT, "hat", snowy);
    await wait(X, 350);
    act(X, jug, 5);
    hat.style.left = `${HAT_LOW[0]}px`; hat.style.top = `${HAT_LOW[1]}px`;
    await wait(X, 300);
    taken(hat);
    await flip(X, H, 0, footOf(jug, HAT_LOW, H), { x: hatX, y: y + 2 }, 6, 350);
    money = thing(C, S.money, "money", hatX, y);
    await wait(X, 200);
    act(X, jug, 4);
  };
  // and back: the coin taken out, the hat picked up, turned over, onto his head
  const hatUp = async () => {
    act(X, jug, 5, 1);
    await wait(X, 300);
    act(X, money, 0, 1);
    await toss(X, S.coin, 0, { x: hatX, y: y - 6 }, spot(jug, 40, 46), 8, 350);
    await wait(X, 150);
    money.el.remove();
    await flip(X, S.money, 0, { x: hatX, y: y + 2 }, footOf(jug, HAT_OUT, H), 4, 400);
    act(X, jug, 14);
    hat = solid(wearFrame(jug.el, H, ...HAT_OUT, "hat"));
    await wait(X, 300);
    hat.remove();
    await toss(X, H, 0, footOf(jug, HAT_OUT, H), footOf(jug, [18, 12], H), 4, 300, flying);
    hat = hatOn(X, jug, false);
    act(X, jug, 4);
  };
  if (!foot) await down(true);
  else await walk(X, jug, cx, 40);
  await hatDown();
  if (!foot) await mount();
  await gathering;
  const lean = (d) => crowd.forEach((m) => { if (m.a.el.isConnected && m.who !== "kid") act(X, m.a, 11); C.move(m.a.el, [C.at(m.a, m.a.x, y), C.at(m.a, m.a.x + d * 4, y)], 300); });
  const still = () => crowd.forEach((m) => { act(X, m.a, 4); C.move(m.a.el, [C.at(m.a, m.a.x, y), C.at(m.a, m.a.x, y)], 200); });
  if (!foot) {
    // he wobbles on purpose, and the crowd leans with him
    for (let k = 0; k < 4; k++) {
      const d = k % 2 ? 1 : -1;
      act(X, u, d < 0 ? 2 : 3, 1);
      C.move(u.el, [C.at(u, u.x, y), C.at(u, cx + d * 8, y)], 420);
      lean(d);
      await wait(X, 480);
    }
    await $(C.move(u.el, [C.at(u, cx - 8, y), C.at(u, cx, y)], 260));
    C.place(u, cx, y, 1);
    still();
    C.cycle(u, 4, 6, 660, 1);
  } else C.cycle(jug, 7, 6, 660, 1);
  await wait(X, 3200);
  crowd.forEach((m) => act(X, m.a, m.who === "kid" ? 6 : 10));
  await wait(X, 2400);
  act(X, foot ? jug : u, foot ? 4 : 10, 1);
  await wait(X, 500);
  act(X, foot ? jug : u, foot ? 13 : 11, 1);
  await wait(X, 1400);
  still();
  act(X, foot ? jug : u, foot ? 4 : 10, 1);
  // the child comes forward with a coin
  const kid = crowd.find((m) => m.who === "kid"), kidHome = kid.a.x;
  await walk(X, kid.a, hatX + 18, 34);
  act(X, kid.a, 7, -1);
  await wait(X, 300);
  await toss(X, S.coin, 0, spot(kid.a, 26, 18), { x: hatX, y: y - 6 }, 14, 650);
  act(X, money, 1, 1); // the coin lies in it
  act(X, kid.a, 5);
  await wait(X, 500);
  await walk(X, kid.a, kidHome, 40);
  act(X, kid.a, 4, -1);
  // the hat up, and off
  if (!foot) await down();
  else await walk(X, jug, cx + 16, 40);
  await hatUp();
  // the people on his left step away first, so that he has the way out
  const leave = (m) => goOff(X, m.a, m.dx < 0 ? Math.max(x0 + 8, m.a.x - 40) : Math.min(x1 - 8, m.a.x + 40), 40);
  const lefts = beside(Promise.all(crowd.filter((m) => m.dx < 0).map(leave)));
  await wait(X, 300);
  if (!foot) {
    await mount();
    hat = hatOn(X, u, true);
  }
  await lefts;
  await Promise.all([goOff(X, foot ? jug : u, x0 + 30, foot ? 50 : 70), ...crowd.filter((m) => m.dx > 0).map(async (m) => { await wait(X, 300); await leave(m); })]);
}
// The living statue: still; a dog sniffs, a hand waves: nothing. A coin: it
// lifts its hat to them and freezes anew.
async function statue(X) {
  const { C, S, leg, W } = X, d = W.d.statue, b = boxOf(W, "statue", leg, STATUE_W, STATUE_H), y = leg.y, s = openSide(b, leg);
  statueSet(d, 0);
  // everybody stands before it, on the side of the card with room:
  // at(k), k px out from its box, never past the card's end
  const at = (k) => hold(leg, s < 0 ? b.x - k : b.x + b.w + k);
  const dogs = !X.phone && (s < 0 ? b.x - leg.x0 : leg.x1 - b.x - b.w) >= 130;
  let owner = null, dog = null;
  if (dogs) {
    owner = figure(X, C, "lee", "passer", { umb: true });
    dog = figure(X, C, "dog", "dog", { n: 2, cycle: 300 });
    await Promise.all([enter(X, owner, at(144), at(100), 44), enter(X, dog, at(118), at(70), 44, 2)]);
    await walk(X, dog, at(-12), 50, 3);
    for (let k = 0; k < 4; k++) { act(X, dog, k % 2 ? 2 : 3, -s); await wait(X, 320); }
    await walk(X, dog, at(72), 50, 4);
    act(X, dog, 4, -s);
  }
  const waver = figure(X, C, "raj", "passer", { umb: true });
  await enter(X, waver, at(50), at(2), 46);
  for (let k = 0; k < 4; k++) { act(X, waver, k % 2 ? 5 : 6, -s); await wait(X, 420); }
  act(X, waver, 4); await wait(X, 500);
  await $(C.move(waver.el, [C.at(waver, waver.x, y), C.at(waver, at(46), y)], 700));
  C.place(waver, at(46), y, -s);
  const kid = figure(X, C, "kid", "child", { umb: true });
  await enter(X, kid, at(80), at(16), 44);
  act(X, kid, 7, -s);
  await wait(X, 400);
  await toss(X, S.coin, 0, spot(kid, 26, 18), { x: s < 0 ? b.x + 12 : b.x + b.w - 12, y: y - 4 }, 16, 700);
  statueCoin(d);
  act(X, kid, 4);
  await wait(X, 600);
  await statueBow(X, d);
  await wait(X, 1700);
  await statueFreeze(X, d);
  await wait(X, 300);
  act(X, waver, 12); act(X, kid, 10); if (owner) act(X, owner, 12);
  await wait(X, 900);
  act(X, waver, 9); act(X, kid, 8); if (owner) { act(X, owner, 9); act(X, dog, 5); }
  await wait(X, 1600);
  await Promise.all([
    owner ? goOff(X, owner, at(144), 44) : null, dog ? goOff(X, dog, at(116), 44) : null,
    wait(X, 400).then(() => goOff(X, waver, at(90), 40)),
    wait(X, 900).then(() => goOff(X, kid, at(60), 34)),
  ]);
}
// The sweeper pushes the night's scraps along; one is a flyer with her smile,
// which he looks at and tucks into his waistcoat.
async function sweep(X) {
  const { C, S, leg, ctx } = X, y = leg.y, W = leg.x1 - leg.x0, at = (f) => Math.round(leg.x0 + W * f);
  const keep = !(ctx.part === "lead");
  const flyer = keep ? thing(C, S.smile, "flyer", at(0.34), y) : null;
  const scraps = [0.48, 0.58, 0.68, 0.8].map((f, i) => ({ a: thing(C, S.scrap, "scrap", at(f), y, i), x: at(f), i }));
  for (const s of [...scraps.map((q) => q.a), ...(flyer ? [flyer] : [])]) opacity(C, s, 0, 1, 500);
  const sw = figure(X, C, "sweeper", "sweeper"), v = Math.max(26, Math.min(52, W / 12)), end = leg.x1 - 66;
  const ahead = (k) => 42 + k * 6; // where the k-th scrap lies before the broom: a growing heap
  await wait(X, 400);
  sw.el.style.opacity = "0";
  C.place(sw, leg.x0 + 22, y, 1);
  opacity(C, sw, 0, 1).then((ok) => { if (ok) sw.el.style.opacity = "1"; });
  if (flyer) {
    await $(C.walk(sw, leg, flyer.x - 44, v * X.pace));
    act(X, sw, 5); await wait(X, 600);
    const from = { x: flyer.x, y: y + 2 };
    flyer.el.remove();
    await toss(X, S.smile, 0, from, spot(sw, 57, 26), 6, 500);
    const held = wearFrame(sw.el, S.smile, 50, 10, "flyer");
    act(X, sw, 6); await wait(X, 2400);
    held.style.left = "38px"; held.style.top = "22px";
    act(X, sw, 7); await wait(X, 500);
    held.remove(); await wait(X, 700);
  }
  // each scrap goes on with the broom once it is reached
  const pushed = scraps.map(async (s, k) => {
    const meet = ((s.x - ahead(k) - sw.x) / (v * X.pace)) * 1000;
    await wait(X, Math.max(0, meet));
    await $(C.walk(s.a, null, end + ahead(k), v * X.pace));
  });
  const walking = $(C.walk(sw, leg, end, v * X.pace));
  await Promise.all([walking, ...pushed]);
  await Promise.all([opacity(C, sw, 1, 0, 500), ...scraps.map((s) => opacity(C, s.a, 1, 0, 500))]);
}
// The Tuesday evening: she goes with her suitcase and poster; the statue
// lifts its hat to her.
async function leaving(X) {
  const { C, leg, W } = X, d = W.d.statue, b = boxOf(W, "statue", leg, STATUE_W, STATUE_H);
  statueSet(d, 0);
  const her = figure(X, C, "lug", "comedian"), s = openSide(b, leg);
  // she comes from the side with room and goes on past it
  const stop = hold(leg, s < 0 ? b.x - 22 : b.x + b.w + 22, 30);
  await enter(X, her, hold(leg, stop + s * 150, 30), stop, 36);
  await wait(X, 900);
  await statueBow(X, d);
  await wait(X, 1300);
  act(X, her, 8);
  await wait(X, 1900);
  await statueFreeze(X, d);
  act(X, her, 7);
  await wait(X, 900);
  await goOff(X, her, hold(leg, s < 0 ? b.x + b.w + 60 : b.x - 60, 30), 34);
}

// ---- the room scenes
// She hops up onto the stage from its left side, and back down.
async function onStage(X, sheet, x) {
  const { C, leg } = X, b = X.room, top = b.y + b.h + FLOOR;
  const her = figure(X, C, sheet, "comedian", { indoor: true });
  her.el.style.opacity = "0";
  C.place(her, b.x + 4, leg.y, 1);
  await $(opacity(C, her, 0, 1, 300));
  her.el.style.opacity = "1";
  await $(C.jump(her, b.x + x, top, 14, 0, 500));
  act(X, her, 4, 1);
  return her;
}
async function offStage(X, her) {
  const { C, leg } = X, b = X.room;
  act(X, her, 4, -1);
  await $(C.jump(her, b.x + 4, leg.y, 14, 0, 500));
  await $(opacity(C, her, 1, 0, 300));
  her.el.style.opacity = "0";
}
const people = (d) => d.data.seats.map((s, i) => ({ ...s, i })).filter((s) => s.who && s.who !== "dog");
// A wave of laughter; one slaps a knee.
function laugh(X, d, knee) {
  people(d).forEach((s, k) => { seatSet(d, s.i, k === knee ? 2 : 1); X.run.later((k % 3) * 90, () => seatShake(X.run, d, s.i, 4)); });
}
const hush = (d) => people(d).forEach((s) => seatSet(d, s.i, 0));
async function tryOut(X) {
  const { W, ctx } = X, d = W.d.room, funny = !!ctx.dayIndex;
  const her = await onStage(X, "mic", 40);
  await wait(X, 600);
  for (let k = 0; k < 2; k++) { act(X, her, 5); await wait(X, 260); act(X, her, 4); await wait(X, 340); }
  for (const f of [6, 7, 8, 6]) { act(X, her, f); await wait(X, 850); }
  act(X, her, 7);
  if (funny) {
    for (let k = 0; k < 2; k++) { laugh(X, d, k ? 1 : -1); await wait(X, 1300); hush(d); act(X, her, k ? 9 : 8); await wait(X, 1100); }
  } else {
    await wait(X, 2200); // nobody
    act(X, her, 4);
    await wait(X, 1400);
    const dog = d.data.seats.findIndex((s) => s && s.who === "dog");
    seatShake(X.run, d, dog, 12);
    for (let k = 0; k < 12; k++) { seatSet(d, dog, k % 2 ? 4 : 5); await wait(X, 240); }
  }
  act(X, her, 9);
  await wait(X, 1800);
  await offStage(X, her);
}
async function standUp(X) {
  const { W, ctx } = X, d = W.d.room, closing = ctx.dayIndex >= CLOSING;
  const her = await onStage(X, "mic", 40);
  await wait(X, 600);
  const jokes = [6, 8, 7, 6];
  for (let k = 0; k < (closing ? 2 : 4); k++) {
    act(X, her, jokes[k]); await wait(X, 1300);
    act(X, her, k % 2 ? 9 : 4); laugh(X, d, k % 2 ? 1 : -1); await wait(X, 1500);
    hush(d);
  }
  if (closing) {
    // the closing night: they stand and clap, and she bows deep
    act(X, her, 9);
    for (let k = 0; k < 16; k++) {
      people(d).forEach((s) => seatSet(d, s.i, 4 + ((k + s.i) % 2)));
      if (k === 3) act(X, her, 10);
      if (k === 12) act(X, her, 9);
      await wait(X, 300);
    }
    hush(d);
  } else { act(X, her, 9); await wait(X, 1200); }
  await offStage(X, her);
}
async function late(X) {
  const { W } = X, d = W.d.room;
  const her = await onStage(X, "mic", 40);
  await wait(X, 500);
  act(X, her, 5); await wait(X, 500);
  // the microphone off its stand into her hand; the stand stays
  setDecor(d, "mic", 2);
  act(X, her, 15); await wait(X, 400);
  her.carry = 13;
  await $(X.C.walk(her, null, X.room.x + 17, 24));
  act(X, her, 11, 1);
  for (let k = 0; k < 6; k++) {
    act(X, her, k % 2 ? 12 : 11);
    seatSet(d, 1, k % 2 ? 3 : 7); // the sleeper's slow breath
    if (k === 2 || k === 4) { seatSet(d, 2, 1); seatShake(X.run, d, 2, 3); seatShake(X.run, d, 0, 2); }
    if (k === 3 || k === 5) { seatSet(d, 2, 0); }
    await wait(X, 1700);
  }
  act(X, her, 16, 1); await wait(X, 200);
  await $(X.C.walk(her, null, X.room.x + 40, 24));
  act(X, her, 15, 1); await wait(X, 400);
  setDecor(d, "mic", 1);
  act(X, her, 5);
  await wait(X, 400);
  her.carry = 0;
  await offStage(X, her);
}
// The stage comes down: she peels her poster off the board and rolls it up;
// the two draw the curtain together; he goes off to the left with it over
// his shoulder and the stool in his hand, she to the right with the
// microphone on its stand.
async function takeDown(X) {
  const { C, S, W, leg } = X, d = W.d.room, b = X.room, top = b.y + b.h + FLOOR;
  const set = (o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };
  const bx = b.x + b.w - S.board.w - 2, slot = { x: bx + BOARD_AT.x + S.poster.w / 2, y: b.y + b.h - S.board.h + BOARD_AT.y + S.poster.h };
  const her = figure(X, C, "free", "comedian", { indoor: true });
  await enter(X, her, slot.x - 70, slot.x - 24, 46);
  await wait(X, 400);
  act(X, her, 9, 1); await wait(X, 900);
  set({ board: { ...d.data.board, her: -1 } });
  await toss(X, S.held, 0, slot, spot(her, 46, 32), 4, 450);
  act(X, her, 5); await wait(X, 900);
  act(X, her, 10); await wait(X, 500); // rolled up, and under her arm
  act(X, her, 13); await wait(X, 400);
  const man = figure(X, C, "porter", "juggler", { indoor: true });
  man.el.style.opacity = "0";
  her.carry = 11;
  // he comes up on the stage's left, she on its right
  await Promise.all([
    (async () => { await walk(X, her, b.x + STAGE_W + 16, 50, 13); await $(C.jump(her, b.x + 60, top, 12, 13, 450)); act(X, her, 14, -1); })(),
    (async () => {
      C.place(man, b.x + 4, leg.y, 1);
      await $(opacity(C, man, 0, 1, 300));
      man.el.style.opacity = "1";
      await $(C.jump(man, b.x + 24, top, 12, 4, 450));
      act(X, man, 5, 1);
    })(),
  ]);
  await wait(X, 400);
  // the curtain drawn together towards him
  her.carry = 15;
  const pull = beside($(C.walk(her, null, b.x + 50, 11)));
  for (const k of [1, 2, 3]) { await wait(X, 360); set({ curtain: k }); }
  await pull;
  act(X, her, 14, -1);
  await wait(X, 500);
  set({ curtain: 4 });
  act(X, man, 6, 1);
  await wait(X, 600);
  // the microphone in her hand, and off to the right; the stool in his
  act(X, her, 14, 1);
  await wait(X, 300);
  set({ mic: 0 });
  wearFrame(her.el, S.micstand, 38, 14, "mic");
  await wait(X, 500);
  await Promise.all([
    (async () => {
      await $(C.walk(her, null, b.x + 62, 30));
      await $(C.jump(her, b.x + STAGE_W + 16, leg.y, 10, 14, 450));
      await goOff(X, her, Math.min(leg.x1 - 14, b.x + b.w - 6), 40);
    })(),
    (async () => {
      await wait(X, 700);
      act(X, man, 6, -1);
      await wait(X, 400);
      set({ stool: false });
      wearFrame(man.el, S.stool, 36, 38, "stool");
      await wait(X, 600);
      man.carry = 7;
      await $(C.jump(man, b.x + 16, leg.y, 10, 6, 450));
      fadeFrame(X.run, d, 5, 500, "curtain"); // nobody on it any more: the lamp goes out
      await goOff(X, man, hold(leg, leg.x0, 30), 24);
    })(),
  ]);
  await wait(X, 400);
  DECOR.retire(d);
  W.d.room = null;
}

const SCENE_PLAY = { arrive, poster, "try-out": tryOut, flyers, draw, circle, statue, "stand-up": standUp, late, sweep, "take-down": takeDown, leave: leaving };
// Who is on the room's n chairs in a scene (null: nobody): try-out two
// people and a dog; late, the statue's performer and two more, one asleep on
// the other's shoulder; stand-up, more every few days.
function seatsOf(scene, ctx, n) {
  const row = Array(n).fill(null), sit = (list) => list.forEach(([i, who, f = 0]) => { if (i < n) row[i] = { who, f }; });
  if (scene === "try-out") sit([[0, "ada"], [1, "tom"], [Math.min(3, n - 1), "dog", 4]]);
  if (scene === "stand-up") sit(takenOf(crowdOf(ctx.dayIndex, n), n).map((i) => [i, WHO[i]]));
  if (scene === "late") sit([[0, "stat", 6], [1, "raj", 3], [2, "ada"]]);
  return scene === "take-down" ? [] : row;
}
// What stands on the cards for a scene.
function wants(scene, X, cards) {
  const { ctx, look } = X, fam = ctx.family, out = {};
  const wind = windOf(ctx), bfx = fam === "rain" || fam === "storm" ? 1 : wind >= 2 ? 2 : 0;
  const board = (full, her) => ({ full, her, fx: bfx });
  const st = cards.street, rm = cards.room;
  if (ROOMS.includes(scene)) {
    if (!rm) return out;
    const n = seatsFor(rm.width);
    out.room = {
      el: rm.el, curtain: 0, mic: 1, stool: true,
      seats: seatsOf(scene, ctx, n), board: scene === "take-down" ? board(2, 1) : null,
    };
    return out;
  }
  if (!st) return out;
  if (scene === "arrive") out.board = { el: st.el, zone: "top-right", ...board(0, -1) };
  if (scene === "poster") out.board = { el: st.el, zone: "top-right", ...board(0, X.up ? 1 : -1) };
  if (scene === "flyers") out.board = { el: st.el, zone: "top-left", ...board(1, 1) };
  if (scene === "statue" || scene === "leave" || (scene === "circle" && !X.phone && st.width >= 340)) {
    // one place for the circle and statue turns: it stands there through both,
    // with the coin it was given
    const was = propLive(X.W.d && X.W.d.statue, true);
    out.statue = { el: st.el, at: scene === "leave" ? 0.7 : 1, f: scene === "circle" ? 1 : 0, hat: scene !== "leave", coin: !!was && was.data.el === st.el && was.data.coin, look };
  }
  return out;
}
// No card to play on: the juggler rides across on the low unicycle by day,
// she walks across with her suitcase after dark.
function passBy(run, X) {
  const side = (run.fringe.step % 2 ? -1 : 1);
  return castPass(run, { side, legs: null }, async (C) => {
    const who = passerOf(X.ctx), foot = X.ctx.family === "storm"; // the unicycle stays away in a storm
    const a = who !== "juggler" ? figure(X, C, "lug", who) : foot ? figure(X, C, "foot", who) : figure(X, C, X.look.acc === "umbrella" ? "cape0" : "uni0", who, { n: 2, cycle: 360 });
    await C.stroll(a, side, Math.round((innerWidth / (who === "juggler" && !foot ? 90 : 60)) * 1000));
  });
}
// ---- one sequence
async function play(run, ctx) {
  const W = run.fringe || (run.fringe = { step: 0 }), phone = innerWidth < 600, D = diaryOf(run, "fringeDate");
  const P = plan(ctx, D.st), scene = P.now, look = LOOKS.of(ctx);
  const X = { run, S: sprites(), ctx, W, phone, look, inside: LOOKS.of(ctx, { indoor: true }), windy: windOf(ctx) >= 2, pace: look.hurry ? 1.3 : 1 };
  X.up = !!D.st.posted;
  X.posted = () => diaryMark(D, "posted");
  const cards = cardsOf(run, W, scene), room = ROOMS.includes(scene), card = room ? cards.room : cards.street;
  stand(run, W, card ? wants(scene, X, cards) : {});
  if (!(await run.settle(1500))) return;
  W.step++;
  // the date remembers the draw and whose turn it was, as the scene starts
  const at = cell(ctx);
  if (scene === "draw") diaryMark(D, "drawn");
  if (ctx.part === "day" && at === 3) diaryMark(D, "aft", scene);
  if (ctx.part === "day" && at === 4) diaryMark(D, "dusk", scene);
  if (!card) await passBy(run, X);
  else {
    const leg = legOf(card);
    X.leg = leg;
    X.wide = card.width >= 260;
    if (room) X.room = boxOf(W, "room", leg, 190, 70);
    // broken off by a scroll or a dialog: what stands on the cards goes with
    // the people, so nothing comes back frozen in the middle of the scene
    const halt = () => { for (const k of Object.keys(SPECS)) if (W.d[k]) { const { g } = W.d[k]; DECOR.retire(W.d[k]); g.animate([{ opacity: 0 }], { duration: 150, fill: "forwards" }); W.d[k] = null; } };
    await castPass(run, { side: 1, legs: [leg], cards: [card], halt }, async (C) => {
      X.C = C;
      await SCENE_PLAY[scene](X);
    });
  }
  await run.sleep(900);
}

defineSeason({
  id: "edinburgh-fringe-gb",
  name: "Edinburgh Fringe",
  aka: ["Edinburgh Festival Fringe"],
  since: "0.3.6",
  cultures: ["uk"],
  region: ["Scotland"],
  // the first Friday of August to the last Monday
  date: DATE.weekdayOnOrAfter(8, 1, 5, 25),
  parts: { lead: { days: 2 }, after: { days: 1 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the juggler", select: '[data-sf-actor="juggler"]' },
    decor: { name: "the living statue", id: "ef-statue", min: 1 },
  },
  internals: { ART, EF_PAL, TABLE, ROOMS, plan, crowdOf, seatsFor, takenOf, seatsOf, postFor, passerOf, SPECS, sprites },
});
} // end of the show's own code
}
