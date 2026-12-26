// Skyfolk 0.3.4, show file "maios-pt": built from src/seasons/maios-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "maios-pt";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, breath, byTop, cast, castPass, defineSeason, evening, eyesOf, fadeIn, firstBox, frameHtml, glowHtml, grid, groupPass, hl, imgHtml, keepChoice, lazyArt, legDir, legOnCard, onActor, onLeg, out, ownCard, pen, platforms, puff, px, rise, route, routeVia, safe, setFrame, shadesAt, shadesOn, sharedArt, shown, snowTop, stretchLeg, sway, wearFrame, windOf } = K;
{ // the show's own code
// maios-pt: Os Maios, the straw dolls of the Algarve (Portugal, Algarve, 1 May; eve 30 April: a woman and a boy gather straw and old clothes and from dusk stuff them by lamplight into life-size dolls seated on a bench, a crate and a chair; the day: a card of verse at each doll's feet, an old man tips his cap to the straw couple and looks again, passers-by read and laugh, dried figs on the bench at dawn; afterglow 2–3 May: the dolls are visited and sag, and on the last evening they are carried home; rain soaks the straw and she leaves the dolls her umbrella)
//
// Seats stand on the cards (a bench, a fish crate, a chair by a sewing table,
// a chair by a pot of flowers). On the eve the dolls are stuffed and seated
// one by one; on the day each has its card of verse; they are visited, they
// sag, and on 3 May they go home whole. The faces are blank sacks, the same on
// every doll, and the cards carry three grey lines: nobody, and nothing to read.

// ---- art
const dim = (h, k = 0.78) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
const MO_PAL = {
  ...PAL, Y: "#d8b25a", J: "#f1dc93", q: "#a5843f", f: "#d9d4c4", F: "#a9a391", N: "#2e4a6b", x: "#9aa3ad", p: "#9b6fc4", G: "#5f8a5a",
  c: "#5c3a2a", C: "#8a5a3c", H: "#f3f6f8",
};
const MO_WET = { ...MO_PAL, Y: "#a5843f", J: "#d8b25a", f: "#bdb8a8", r: dim(PAL.r), u: dim(PAL.u), N: dim(MO_PAL.N), n: dim(PAL.n, 0.88) };
const MO_ALT = { ...MO_PAL, r: "#3f7a6a", u: "#7a4a6a" };

// The people, facing right: K 0 the maker (a woman of about fifty), 1 the lad
// (a boy of about ten), 2 the walker (an old man in a flat cap).
// o: legs ([a, b] stride, "tuck", "sit", "front"), arm, dy, lean, mouth, cap.
const ARMS = {
  side: [[9, 0], [9, 1], [9, 2], [9, 3], [9, 4]], reach: [[9, 0], [10, -1], [10, -2], [11, -3]], up: [[9, 0], [10, -1], [10, -2], [10, -3], [10, -4]],
  wave: [[9, 0], [10, -1], [11, -2], [11, -3]], carry: [[9, 2], [10, 2], [11, 2]], offer: [[9, 1], [10, 1], [11, 1]], lap: [[9, 0], [9, 1], [9, 2], [10, 3], [10, 4]],
  low: [[9, 0], [9, 1], [10, 2], [10, 3], [10, 4], [10, 5]], cap: [[9, 0], [10, -1], [10, -2], [10, -3], [10, -4], [10, -5]], belly: [[9, 0], [9, 1], [8, 2]],
};
const BACK = { hips: [[2, 1], [1, 2], [2, 3]], both: [[2, 0], [1, 0], [0, -1]], behind: [[3, 1], [2, 2], [2, 3]] };
function person(K, o = {}) {
  const H = K === 1 ? 17 : 19, g = grid(12, H), [P, L] = pen(g), lx = o.lean || 0, sit = o.legs === "sit";
  const hp0 = [12, 10, 13][K], s = sit ? H - 4 - hp0 : 0, d = (o.dy || 0) + s, ft = [2, 2, 3][K] + d, t0 = [7, 6, 8][K] + d, hp = hp0 + s;
  const top = ["u", "n", "a"][K], sl = ["u", "n", "n"][K], low = ["u", "l", "x"][K], shoe = ["k", "a", "k"][K], skin = K === 2 ? "x" : "s";
  if (o.legs === "front") { // the lad sitting stiff, facing the viewer like a doll (3 rows down)
    L(4, 8, 3, "k"); L(3, 9, 4, "k");
    for (let y = 5; y <= 8; y++) L(4, 8, y, "s");
    P(5, 6, "k"); P(7, 6, "k");
    for (let y = 9; y <= 12; y++) { L(3, 8, y, y % 2 ? "n" : "u"); P(2, y, y === 9 ? "n" : "s"); P(9, y, y === 9 ? "n" : "s"); }
    L(2, 9, 13, "l"); L(2, 9, 14, "l"); P(4, 15, "s"); P(7, 15, "s");
    L(3, 4, 16, "a"); L(7, 8, 16, "a");
    return out(g);
  }
  // below the waist
  if (sit) { L(3, 9, hp, low); L(3, 9, hp + 1, low); for (let y = hp + 2; y < H - 1; y++) { P(9, y, skin); if (K === 0 && y < hp + 4) P(10, y, "u"); } L(9, 10, H - 1, shoe); }
  else {
    if (K === 0) for (let y = 12; y <= 15; y++) L(y === 15 ? 2 : 3, y === 15 ? 9 : 8, y, "u");
    if (K === 1) { L(3, 8, 10, "l"); L(3, 8, 11, "l"); }
    const y0 = [16, 12, 13][K];
    if (o.legs === "tuck") { L(4, 8, y0, skin); L(4, 5, y0 + 1, skin); L(7, 8, y0 + 1, skin); L(4, 6, H - 1, shoe); L(7, 9, H - 1, shoe); }
    else {
      const [a, b] = o.legs || [0, 0];
      for (let y = y0; y < H - 1; y++) { const t = (y - y0 + 1) / (H - y0); P(4 + Math.round(a * t), y, skin); P(5 + Math.round(a * t), y, skin); P(7 + Math.round(b * t), y, skin); P(8 + Math.round(b * t), y, skin); }
      L(4 + a, 5 + a, H - 1, shoe); L(7 + b, 9 + b, H - 1, shoe);
    }
  }
  // the body, the head
  for (let y = t0; y < Math.max(hp, t0 + 3); y++) {
    L(3, 8, y, K === 1 ? (y % 2 ? "u" : "n") : top);
    if (K === 0 && y > t0) L(7, 8, y, "v");
    if (K === 2) P(8, y, "n");
  }
  if (K === 0 && !sit) for (let y = 12; y <= 14; y++) L(7, 8, y, "v");
  if (K !== 1) L(5 + lx, 7 + lx, ft + 4, "s");
  for (let y = ft; y <= ft + 3; y++) L(4 + lx, 8 + lx, y, "s");
  P(7 + lx, ft + 1, "k");
  if (K === 0) { L(4 + lx, 8 + lx, ft - 2, "b"); L(3 + lx, 8 + lx, ft - 1, "b"); P(4 + lx, ft, "b"); P(3 + lx, ft, "b"); P(2 + lx, ft - 1, "b"); P(2 + lx, ft, "b"); P(6 + lx, ft - 2, "x"); }
  if (K === 1) { L(4 + lx, 8 + lx, ft - 2, "k"); L(3 + lx, 9 + lx, ft - 1, "k"); P(4 + lx, ft, "k"); }
  if (K === 2) { const c = o.cap ? 1 : 0; L(4 + lx, 8 + lx, ft - 2 - c, "k"); L(3 + lx, 10 + lx, ft - 1 - c, "k"); P(4 + lx, ft, "x"); L(7 + lx, 8 + lx, ft + 2, "n"); }
  if (o.mouth) P(8 + lx, ft + 3, "k");
  const arm = (path, front) => path.forEach(([x, y], i) => P(x, t0 + y, i === path.length - 1 || i >= [1, 1, 9][K] ? "s" : sl));
  if (BACK[o.arm]) arm(BACK[o.arm]);
  arm(ARMS[o.arm === "hips" ? "side" : o.arm === "both" ? "offer" : o.arm === "behind" ? "side" : o.arm || "side"].slice(0, o.arm === "hips" ? 2 : 9));
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
const fig = (K) => (o) => person(K, o);
const MAKER = [...W4.map((legs) => person(0, { legs })), ...[{ legs: "tuck" }, { legs: [-2, 2], arm: "both" }, { arm: "reach" }, { arm: "hips" },
  { legs: [-1, 1], arm: "carry" }, { legs: [1, -1], arm: "carry" }, { legs: "sit", arm: "lap" }, { dy: 2, lean: 1, arm: "low" }, { legs: "sit", arm: "offer" }].map(fig(0))];
const LAD = [...W4.map((legs) => person(1, { legs })), ...[{ legs: "tuck" }, { legs: [-2, 2], arm: "both" }, { arm: "up" }, { dy: 1, lean: 1, arm: "belly", mouth: 1 },
  { legs: [-1, 1], arm: "carry" }, { legs: [1, -1], arm: "carry" }, { legs: "front" }, { dy: 2, lean: 1, arm: "low" }, { arm: "wave" }].map(fig(1))];
const WALKER = [...W4.map((legs) => person(2, { legs })), ...[{ legs: "tuck" }, { legs: [-2, 2], arm: "both" }, { arm: "cap", cap: 1 }, { dy: 1, lean: 1, arm: "behind" },
  { lean: -1, mouth: 1 }, { legs: [-1, 1], arm: "both" }, { legs: "sit", arm: "lap" }].map(fig(2))];
const MF = { stand: 1, reach: 6, hips: 7, carry: 8, sit: 10, stoop: 11, offer: 12 };
const LF = { stand: 1, reach: 6, laugh: 7, carry: 8, sit: 10, stoop: 11, wave: 12 };
const WF = { stand: 1, tip: 6, lean: 7, laugh: 8, start: 9, sit: 10 };
const STAND = { maker: 1, lad: 1, walker: 1 };

// The dolls, 10 × 17, seated, seen from the front: kind × 3 + pose (0 up,
// 1 slump, 2 the body before its head). A blank sack head, two dot eyes and a
// stitched mouth, the same on every doll; straw tufts at cuffs, neck, ankles.
const KINDS = ["man", "woman", "fisher", "rag"];
function doll(kind, pose) {
  const g = grid(10, 17), [P, L] = pen(g), sl = pose === 1 ? 1 : 0, rag = kind === 3, T = rag ? "n" : "Y", T2 = rag ? "w" : "J";
  const top = ["r", "a", "N", "n"][kind], low = ["b", "u", "l", "G"][kind];
  // lap and legs
  if (kind === 1 || rag) { for (let y = 10; y <= 15; y++) L(1, 8, y, low); }
  else { L(2, 7, 10, low); L(2, 7, 11, low); for (let y = 12; y <= 15; y++) { const c = kind === 2 && y > 12 ? "Y" : low; L(2, 3, y, c); L(6, 7, y, c); } }
  if (rag) for (let y = 11; y <= 15; y++) for (let x = 1 + (y % 2); x <= 8; x += 2) P(x, y, "pyn"[(x + y) % 3]);
  L(2, 3, 16, T); P(3, 16, T2); L(6, 7, 16, T); P(6, 16, T2);
  // body and arms
  for (let y = 7; y <= 9; y++) L(2, 7, y, kind === 0 ? "n" : top);
  if (kind === 0) for (let y = 7; y <= 9; y++) for (let x = 2 + (y % 2); x <= 7; x += 2) P(x, y, "r");
  if (sl) P(7, 7, ".");
  for (let y = 7; y <= 9; y++) P(1, y, kind === 0 ? "r" : top);
  L(0, 2, 10, T); P(1, 10, T2);
  if (sl) { for (let y = 8; y <= 11; y++) P(8, y, kind === 0 ? "r" : top); L(8, 9, 12, T); P(9, 13, T2); P(4, 9, T); P(5, 9, T2); P(5, 10, T); }
  else { for (let y = 7; y <= 9; y++) P(8, y, kind === 0 ? "r" : top); L(7, 9, 10, T); P(8, 10, T2); }
  L(4, 5, 6, T);
  if (pose === 2) { L(4, 5, 5, T); return out(g); }
  // the head
  for (let y = 0; y <= 5; y++) L(2 + sl, 7 + sl, y + sl, "f");
  for (let y = 0; y <= 5; y++) P(7 + sl, y + sl, "F");
  P(2 + sl, sl, "."); P(7 + sl, sl, "."); P(2 + sl, 5 + sl, "."); P(7 + sl, 5 + sl, ".");
  for (const y of [0, 1, 3, 5]) P(4 + sl, y + sl, "F");
  if (kind === 1) { L(3 + sl, 6 + sl, sl, "r"); for (let y = 1; y <= 5; y++) { P(2 + sl, y + sl, "r"); P(7 + sl, y + sl, "r"); } L(4 + sl, 5 + sl, 6 + sl, "r"); }
  P(3 + sl, 2 + sl, "k"); P(6 + sl, 2 + sl, "k");
  P(3 + sl, 5 + sl, "a"); P(5 + sl, 5 + sl, "a");
  return out(g);
}
const DOLL = KINDS.flatMap((k, i) => [0, 1, 2].map((p) => doll(i, p)));
const HAT = [
  ["...JYYYJ...", "...aaaaa...", "JYYJYYYJYYJ", "J.qYYYYYq.J"], ["....NNN....", "...NNNNN...", "..NNNNNNN..", "..kkkkkkk.."],
  ["...........", "..p.y.n.p..", ".GnGpGyGnG.", "..........."], ["...JYYYJ...", "...aaaaa...", "q.qqqqqqq.q", ".q.......q."],
];
// The seats, 26 × 12: a bench; a fish crate and a net; a chair and a sewing
// table; a chair and a pot of wildflowers.
function seat(f) {
  const g = grid(26, 12), [P, L] = pen(g);
  const chair = (x0) => { for (let y = 0; y <= 11; y++) { P(x0, y, "b"); P(x0 + 9, y, "b"); } L(x0, x0 + 9, 1, "l"); L(x0, x0 + 9, 3, "l"); L(x0, x0 + 9, 5, "l"); L(x0, x0 + 9, 6, "b"); };
  if (f === 0) {
    for (const y of [1, 3]) L(1, 24, y, "G");
    for (let y = 0; y <= 11; y++) { P(1, y, "k"); P(24, y, "k"); }
    L(0, 25, 5, "G"); L(0, 25, 6, "e"); for (let y = 7; y <= 11; y++) { P(3, y, "k"); P(22, y, "k"); }
  } else if (f === 1) {
    for (let y = 5; y <= 11; y++) L(0, 11, y, y % 3 === 2 ? "b" : "l");
    for (let y = 6; y <= 11; y++) for (let x = 12; x <= 12 + (y - 4) * 2 && x <= 25; x++) if ((x + y) % 3 === 0 || (x - y) % 3 === 0) P(x, y, "x");
    for (const x of [14, 18, 22]) P(x, 11, "l");
  } else if (f === 2) {
    chair(0);
    L(13, 25, 4, "b"); for (let y = 5; y <= 11; y++) { P(14, y, "b"); P(24, y, "b"); }
    L(17, 23, 1, "k"); L(17, 18, 2, "k"); L(17, 23, 3, "k"); P(22, 0, "k"); P(21, 2, "y"); P(23, 2, "k");
    for (let y = 5; y <= 8; y++) P(13, y, "w");
  } else {
    chair(7);
    for (let y = 7; y <= 11; y++) L(20 + (y > 9 ? 1 : 0), 25 - (y > 9 ? 1 : 0), y, y === 7 ? "b" : "l");
    for (const [x, c] of [[20, "p"], [22, "y"], [24, "n"], [21, "n"], [23, "p"], [25, "y"]]) { P(x, x % 2 ? 3 : 2, c); P(x, 5, "G"); P(x, 6, "G"); }
  }
  return out(g);
}
const SEAT = [0, 1, 2, 3].map(seat);
// A card of verse on a stick: three grey lines and nothing more.
const VCARD = [".nnnnnn.", "nxxxxxnn", "nnnnnnnn", "nxxxxnnn", "nnnnnnnn", "nxxxnnnn", "wwwwwwww", "...bb...", "...bb..."];
const VERSE = [
  ["........", ...VCARD.slice(0, 8)],
  ["........", ".nnnnn..", "nxxxxxnw", "nnnnnnnn", "nxxxxnnn", "nnnnnnnn", "nxxxnnnn", "wwwwwwvw", ".v.bb.v."],
  [".nnnnnn.", ...VCARD.slice(0, 8)],
  ["........", "........", "........", "........", "........", "........", "nnnnnnnn", "nxnxnxnw", "bb......"],
];
const SHEAF = [[".JY.YJ.Y..", "YJYYJYYJY.", "YYYYaaYYYY", "YJYYaaYJYY", ".YJYYYYJY.", "..Y.J..Y.."], ["..........", "..JY.YJ...", ".YYYaaYYY.", ".YJYaaYJY.", "..Y.J.Y...", ".........."]];
const CLOTHES = [["........", "........", "rnrnrnr.", "nrnrnrn.", "bbbbbbbb", "bbbbbbbb"], ["..rnrn..", "rnrnrnrn", "n.rnrn.r", "..nrnr..", "..rnrn..", "..nrnr.."]];
const HEAP = [
  ["............", "............", "............", "............", "............", "......rnrnr.", "......nrnrn.", "......bbbbbb"],
  ["............", "............", "............", "............", "..J.Y.......", ".YJYYYrnrnr.", "YJYYJYnrnrn.", "YYYJYYbbbbbb"],
  ["............", "....J.Y.....", "..YJYYJYY...", ".YJYYJYYJY..", "YYJYYYJYYJ..", "YJYYJYYrnrn.", "YYJYYJYnrnr.", "YYYJYYJbbbbb"],
  ["............", "............", "............", "............", "............", "..........J.", ".Y..J...Y...", "J..Y..Y...Y."],
];
// A doll folded over two arms: legs one side, the head the other.
function carried(kind) {
  const g = grid(14, 7), [P, L] = pen(g), top = ["r", "N", "a"][kind], low = ["b", "l", "u"][kind];
  for (let y = 1; y <= 3; y++) L(3, 10, y, kind === 0 ? ((y % 2) ? "n" : "r") : top);
  if (kind === 0) for (let x = 3; x <= 10; x += 2) P(x, 2, "r");
  for (let y = 2; y <= 5; y++) { P(1, y, kind === 1 ? (y > 3 ? "Y" : "l") : low); P(2, y, kind === 1 ? (y > 3 ? "Y" : "l") : low); }
  L(1, 2, 6, "Y"); P(2, 6, "J");
  for (let y = 2; y <= 5; y++) L(11, 13, y, kind === 2 ? (y === 2 || y === 5 ? "r" : "f") : "f");
  P(11, 4, "k"); L(9, 10, 4, "Y");
  return out(g);
}
const CARRIED = [0, 1, 2].map(carried);
// A plate of dried figs and, at its end, a small plain glass (GLASS: false, none).
const GLASS = true;
const PLATE = [[".cC.cC.", "cCccCc."], [".......", "..cCcC."], [".......", "..c..c."]]
  .map(([a, b]) => [".......", a, b].map((r, i) => r + (GLASS ? ["HH", "Hv", "HH"][i] : "..")).concat(["nnnnnnnnn", ".wwwwwww."]));
const FIG = [[".c.", "cCc", ".c."]];
const LAMP = [[".kkk.", "k...k", "kkkkk", "kwywk", "kwywk", "kwwwk", "kkkkk", ".kkk."]];
const HA = [["..k.k", "..k.k", ".....", "...kk", "....."], [".k..k", ".k.k.", ".....", "..kk.", "....."]];
const SACK = [[".ffff.", "fffffF", "fffffF", "fffffF", "fffffF", ".FFFF."], [".ffff.", "fkffkF", "fffffF", "faaafF", "fffffF", ".FFFF."]];

const NOSHADE = { maker: [11], lad: [11], walker: [7] };
const art = (frames, o) => ({ frames, pal: MO_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  maker: art(MAKER), lad: art(LAD), walker: art(WALKER),
  makerSnow: over(snowTop(MAKER, { rel: true })), ladSnow: over(snowTop(LAD, { rel: true })), walkerSnow: over(snowTop(WALKER, { rel: true })),
  makerShades: over(shadesOn(MAKER, shadesAt(NOSHADE.maker, true))), ladShades: over(shadesOn(LAD, shadesAt(NOSHADE.lad, true))), walkerShades: over(shadesOn(WALKER, shadesAt(NOSHADE.walker, true))),
  doll: art(DOLL), dollWet: art(DOLL, { pal: MO_WET }), dollAlt: art(DOLL, { pal: MO_ALT }), dollSnow: over(snowTop(DOLL, { rel: true })),
  hat: art(HAT), hatSnow: over(snowTop(HAT, { rel: true })), seat: art(SEAT), verse: art(VERSE), sheaf: art(SHEAF), clothes: art(CLOTHES), heap: art(HEAP),
  carried: art(CARRIED), plate: art(PLATE), fig: art(FIG), lamp: art(LAMP), ha: over(HA), sack: art(SACK),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const FORCE = { r: null, side: null }; // tests: the sequence's chance, the side the walkers come from
const SMALL = (c) => c.phase === "night" && c.rising === true;
const EVE = (c) => c.phase === "night" && c.rising !== true;
const WET = (f) => f === "rain" || f === "storm";
const obj = (s) => (s && typeof s === "object" ? s : {});
const clampTo = (o, c, top) => { o = Math.max(0, Math.min(top, o)); return [o, Math.max(o, Math.min(top, c))]; };
// [open, cap]: building units (two a scene) when a window opens, and the most its sequences reach.
function unitsAt(part, phase, rising, n) {
  const all = 2 * n, most = 2 * Math.max(1, n - 1), c = { phase, rising };
  if (part !== "lead") return clampTo(part === "day" && SMALL(c) ? most : all, all, all);
  if (SMALL(c) || phase === "dawn" || phase === "morning" || phase === "afternoon") return [0, 0];
  return phase === "dusk" ? clampTo(0, 2, all) : clampTo(2, most, all);
}
// [open, cap]: cards of verse propped.
const cardsAt = (part, phase, rising, n) => (part === "lead" ? [0, 0] : part === "day" && SMALL({ phase, rising }) ? [0, n] : [n, n]);
// [open, floor]: the m dolls that can be taken home, still out.
function outAt(part, dayIndex, phase, rising, m) {
  if (part !== "after" || dayIndex !== 1) return [m, m];
  const h = Math.ceil(m / 2);
  return phase === "dusk" ? [m, h] : EVE({ phase, rising }) ? [h, 0] : [m, m];
}
// The dolls in building order (scene, place): the couple, the fisher, the seamstress; the rag doll stays.
const TAKE = [[0, 0], [0, 1], [1, 0], [2, 0]];
const takeable = (n) => TAKE.filter(([k]) => k < n).length;
const canSit = (ctx) => !(WET(ctx.family) || ctx.family === "snow" || ctx.family === "exceptional" || ctx.band === "freezing");
// The weather's switches (read by sceneOf, the drawing and the wisps).
function flags(ctx) {
  const f = ctx.family, w = windOf(ctx);
  return { brolly: f === "rain" && ctx.part !== "lead", blow: w === 2 && !WET(f), hold: f === "storm", wisps: w >= 2 };
}
// The scene of a sequence: s = { step, n, r, units, cards, out, brolly }.
function sceneOf(ctx, s) {
  s = obj(s);
  const F = flags(ctx);
  const step = s.step | 0, n = s.n == null ? 4 : s.n, r = s.r == null ? 0.5 : s.r, f = ctx.family, ph = ctx.phase, part = ctx.part, sit = canSit(ctx);
  const [u0, cap] = unitsAt(part, ph, ctx.rising, n), u = s.units == null ? u0 : s.units, m = takeable(n);
  const out = s.out == null ? outAt(part, ctx.dayIndex, ph, ctx.rising, m)[0] : s.out, cards = s.cards == null ? cardsAt(part, ph, ctx.rising, n)[0] : s.cards;
  const seated = u > 0, last = part === "after" && ctx.dayIndex === 1, hat = u >= 2 && out >= 1;
  if (f === "exceptional") return "pass";
  if (part === "lead") {
    if (SMALL(ctx) || ph === "dawn" || ph === "morning") return "gather";
    if (ph === "afternoon") return "face";
    if (u < cap) return "stuff";
  }
  if (part === "day" && SMALL(ctx)) { if (u < cap) return "last"; if (cards < n) return "cards"; }
  if (F.hold && seated) return "hold";
  if (F.brolly && step === 0 && seated && !s.brolly && out >= 2) return "cover";
  if (F.blow && step % 2 === 1 && hat) return "blow";
  if (part === "lead") return step % 2 === 0 && sit ? "rest" : "peek";
  if (part === "day") {
    if (SMALL(ctx)) return "peek";
    if (ph === "dawn") return step === 0 ? "greet" : "figs";
    if (ph === "morning") return step === 0 && r < 1 / 3 ? "greet" : step % 2 === 1 && r >= 0.5 && sit ? "sitin" : "visit";
    if (ph === "afternoon") return step % 2 ? "tidy" : "visit";
    return ph === "dusk" ? "stroll" : "night";
  }
  if (SMALL(ctx) || ph === "dawn") return "night";
  if (ph === "morning") return "visit";
  if (ph === "afternoon") return last ? "prop" : "tidy";
  const floor = outAt(part, ctx.dayIndex, ph, ctx.rising, m)[1];
  if (ph === "dusk") return last && out > floor ? "home" : "stroll";
  return !last ? "night" : out > floor ? "home" : sit ? "bench" : "peek";
}
function plan(ctx, s) {
  const f = ctx.family, wild = f === "storm" || f === "exceptional", sag = ctx.part === "after" && ctx.dayIndex === 1;
  return {
    scene: sceneOf(ctx, s), pose: WET(f) || sag ? 1 : 0, pal: WET(f) ? "wet" : "dry", verseF: { rain: 1, storm: 3, snow: 2 }[f] || 0, hatF: WET(f) ? 3 : 0,
    snow: f === "snow", lamps: ctx.phase === "night" || ctx.phase === "dusk" || f === "fog", ...flags(ctx),
    stops: wild ? 0 : f === "rain" || f === "snow" || ctx.band === "hot" || ctx.part === "after" || ctx.phase === "afternoon" ? 1 : 2,
    laugh: !wild, sit: canSit(ctx), sag,
  };
}

// ---- where things are (px; sprites are drawn with a 2 px outline)
const BW = 100, BH = 60, SX = 24, PLANK = BH - 14; // the box; the seat's left; the top of the bench's seat
// the dolls of each scene: [kind, x from the seat's left]
const SCN = [[[0, -2], [1, 15]], [[2, 2]], [[1, 2]], [[3, 16]]];
const HATF = [0, null, 1, 2];
const UMB = { maker: [3, -15], lad: [3, -17], walker: [3, -15] }, MOUTH = { maker: [6, 10], lad: [6, 10], walker: [6, 12] };
const PIN = { arms: [8, 12], hand: [16, 8], head: [1, -3], lap: [6, 18], card: [14, 10], fig: [22, 18] };

// ---- the scenes on the cards: one decoration per scene, the seat with its
// dolls, their hats and the card of verse; the lamp, the heap, the plate and
// the umbrella by the bench (scene 0).
const box = (st, k) => (st.dec && st.dec[k] ? firstBox(st.dec[k]) : null);
const redraw = (st, k) => { const d = st.dec && st.dec[k]; if (d && !d.dead) DECOR.redraw(d); };
const redrawAll = (st) => (st.dec || []).forEach((d, k) => redraw(st, k));
// Where people stop for a scene: outside its box, clear of the lamp at its left.
const stopX = (b, d) => (d > 0 ? b.x - 24 : b.x + BW + 8);
const GAP = 28; // between one who leads and one who follows
const LAMPX = -8; // the lamp, left of the box's edge: room to stand by the straw man
const benchX = (b) => b.x + SX + 46;
const built = (st, k) => Math.max(0, Math.min(2, (st.units | 0) - 2 * k));
const present = (st, k, j) => { const t = TAKE.findIndex(([a, b]) => a === k && b === j); return t < 0 || t < st.out; };
const sceneCards = (run, st, cards) => byTop(keepChoice(cards, st.chosen, st.nMax, (c) => c.width >= 130 && c.top < innerHeight * 0.85 && c.el !== ownCard(run)));
// The dolls drawn in scene k now: [{ kind, j, x, pose, hat }].
function dollsOf(st, k) {
  const b = built(st, k), P = st.P || {}, L = [];
  SCN[k].forEach(([kind, dx], j) => {
    if (!b || !present(st, k, j) || (k === 0 && j === 1 && b < 2)) return;
    const head = k === 0 || b === 2, pose = !head ? 2 : k === 0 && j === 0 && st.manUp ? 0 : P.pose || 0;
    const hat = HATF[kind] != null && head && (k > 0 || b === 2) && !(k === 0 && j === 0 && st.hatOff) && st.noHat !== `${k}:${j}`;
    L.push({ kind, j, x: SX + dx, pose, hat });
  });
  return L;
}
function sceneDecor(run, S, st, k) {
  return run.decorate({
    id: "maios-scenes", zone: "centre-top", at: k % 2 ? 0.66 : 0.3, w: BW, h: BH, inset: 6, sink: 2, data: { k },
    pick: (cards) => { const L = sceneCards(run, st, cards); return L[k] ? [L[k]] : []; },
    grow: (b) => fadeIn(b, 700),
    draw: (b) => {
      const ctx = b.ctx || run.ctx(), P = st.P || plan(ctx, st), w = windOf(ctx), D = dollsOf(st, k), wet = P.pal === "wet";
      let h = "";
      if (k === 0 && st.heap != null) h += frameHtml(S.heap, st.heap, 4, BH - S.heap.h, { cls: "mo-x" });
      if (k === 0 && P.lamps) h += glowHtml(46, LAMPX + 7, BH - 12) + frameHtml(S.lamp, 0, LAMPX, BH - S.lamp.h, { cls: "mo-l" });
      h += frameHtml(S.seat, k, SX, BH - S.seat.h, { cls: "mo-s" });
      for (const d of D) {
        const sp = wet ? S.dollWet : k === 2 ? S.dollAlt : S.doll, f = d.kind * 3 + d.pose, o = d.pose === 1 ? 2 : 0;
        h += `<div class="mo-d" data-kind="${KINDS[d.kind]}" data-j="${d.j}" data-pose="${d.pose}" style="position:absolute;left:${d.x}px;top:${BH - S.doll.h - 8}px;width:${S.doll.w}px;height:${S.doll.h + 8}px;transform-origin:50% 100%">`
          // a body that gets its head stays on the seat while the finished doll fades in over it
          + (st.fresh === `${k}:${d.j}` && k > 0 && d.pose !== 2 ? `<div class="mo-under">${frameHtml(sp, d.kind * 3 + 2, 0, 8)}</div>` : "")
          + '<div class="mo-new" style="position:absolute;left:0;top:0;width:100%;height:100%">' + frameHtml(sp, f, 0, 8) + (P.snow ? frameHtml(S.dollSnow, f, 0, 8) : "")
          + (d.hat ? frameHtml(S.hat, d.kind === 0 ? P.hatF : HATF[d.kind], o - 1, 2 + o, { cls: "mo-h", style: d.pose === 1 ? "transform:rotate(9deg)" : "" }) + (P.snow ? frameHtml(S.hatSnow, d.kind === 0 ? P.hatF : HATF[d.kind], o - 3, o) : "") : "") + "</div></div>";
      }
      if (k === 0 && st.plate != null) h += frameHtml(S.plate, st.plate, SX + 34, PLANK - S.plate.h + 4, { cls: "mo-p" });
      if (k < (st.cards | 0) && D.length && st.noCard !== k) h += frameHtml(S.verse, P.verseF, BW - S.verse.w, BH - S.verse.h, { cls: "mo-v", foot: true, style: P.sag ? "transform:rotate(8deg)" : "" });
      if (k === 0 && st.brolly && D.length) h += imgHtml(sharedArt().umbrella, SX + 16 - sharedArt().umbrella.w / 2, 0, { cls: "mo-u" });
      b.el.innerHTML = h;
      b.el.querySelectorAll(".mo-d").forEach((el) => {
        const j = +el.dataset.j, fresh = st.fresh === `${k}:${j}`;
        if (fresh) {
          const under = el.querySelector(".mo-under"), a = el.querySelector(".mo-new").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
          if (under) a.finished.then(() => under.remove(), () => {});
        }
        if (st.lean === k) el.animate([0, 10, 0, 10, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 2400, easing: "ease-in-out" });
        else sway(el, w, { origin: "50% 100%", k: 0.25 });
        const hat = el.querySelector(".mo-h");
        if (hat && st.hatDrop === k) hat.animate([{ transform: "translateY(-6px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 250, easing: "ease-in" });
        if (hat && st.tilt === `${k}:${j}`) hat.animate([0, 8, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 400 });
      });
      const v = b.el.querySelector(".mo-v");
      if (v) {
        if (st.pop === k) v.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 300, easing: "steps(4)" });
        else sway(v.firstChild, w, { origin: "50% 100%", k: 0.5 });
      }
    },
  });
}
// Change the state, redraw scene k with a one-off effect (fresh, hatDrop, tilt, pop, lean).
function touch(st, k, fx = {}) {
  Object.assign(st, fx);
  redraw(st, k);
  for (const key of Object.keys(fx)) if (!["units", "cards", "out", "heap", "plate", "brolly", "hatOff", "manUp", "noHat", "noCard"].includes(key)) st[key] = null;
}
function setup(run, S, ctx, st) {
  st.nMax = innerWidth < 600 ? 3 : 4;
  const n = sceneCards(run, { chosen: new Set(), nMax: st.nMax }, DECOR.forDecor(run.owner)).length, m = takeable(n);
  st.units = unitsAt(ctx.part, ctx.phase, ctx.rising, n)[0];
  st.cards = cardsAt(ctx.part, ctx.phase, ctx.rising, n)[0];
  st.out = outAt(ctx.part, ctx.dayIndex, ctx.phase, ctx.rising, m)[0];
  st.heap = ctx.part === "lead" ? (SMALL(ctx) || ctx.phase === "dawn" ? null : ctx.phase === "morning" ? 0 : 2) : ctx.part === "after" && ctx.dayIndex === 0 ? 3 : null;
  st.P = plan(ctx, st);
  st.dec = Array.from({ length: st.nMax }, (_, k) => sceneDecor(run, S, st, k));
  // straw specks off a cuff in the wind, three in the air at most
  const wisp = () => {
    if (run.dead) return;
    if (flags(run.ctx()).wisps && DECOR.state === "shown") {
      const ks = st.dec.map((d, k) => k).filter((k) => box(st, k) && dollsOf(st, k).length), k = ks[Math.floor(Math.random() * ks.length)], b = k != null && box(st, k);
      if (b) puff(run, b.x + SX + 14, b.y + BH - 22, { n: 3, spread: 4, colour: MO_PAL.Y, dx: 20, dy: 4, ms: 2000, parent: st.dec[k].g });
    }
    run.later(2500, wisp);
  };
  run.later(1200, wisp);
}

// ---- the cast
const NAME = Object.fromEntries([{ name: "maker" }, { name: "lad" }, { name: "walker" }].map((o) => [o.name, o.name]));
function member(X, C, spec) {
  const { run, S, look } = X, kd = spec.kind, hk = look.hurry || spec.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[kd], NAME[kd], { speed: (spec.speed || 60) * hk, cycle: 480 / hk, dress: (el) => LOOKS.dress(run, el, look, {
    umbrella: UMB[kd], strips: { snow: S[kd + "Snow"], shades: S[kd + "Shades"] }, glow: 90, mouth: MOUTH[kd] }) });
  const m = { ...spec, a };
  if (spec.sheaf != null) { a.carry = 8; m.held = wearFrame(a.el, S.sheaf, PIN.arms[0], PIN.arms[1], "sheaf", spec.sheaf); }
  if (spec.clothes != null) { a.carry = 8; m.held = wearFrame(a.el, S.clothes, PIN.arms[0] + 2, PIN.arms[1] - 2, "clothes", 0); }
  if (spec.plate) { a.carry = 8; m.held = wearFrame(a.el, S.plate, PIN.arms[0] + 2, PIN.arms[1] - 2, "plate", 0); }
  if (spec.hat) m.hat = wearFrame(a.el, S.hat, PIN.head[0], PIN.head[1], "hat", 0);
  return m;
}
// The laden walk (C.pose's a.carry): frames 8-9 a carrier; a.still: a frame of its own (the apron held up).
const unload = (m) => { if (m.held) { m.held.remove(); m.held = null; } m.a.carry = 0; };
const standOf = (m) => (m.a.still != null ? m.a.still : m.a.carry ? 8 : STAND[m.kind]);
// One pass over the route with stops at scenes. stops: [{ b (a box), x(b, d),
// act(geo), who(m), spots(b, d), miss() }]; o: max (stops kept, at random).
async function walk(X, specs, stops, o = {}) {
  const { run, side, look } = X;
  const want = new Set(stops.filter((s) => s.b).map((s) => s.b.card.el));
  const legs = routeVia(run, { side, max: 4, want });
  if (!legs) { stops.forEach((s) => s.miss && s.miss()); return stroll(X); }
  // each leg with a stop reaches from outside the scene's box on one side to outside it on the other
  stops.forEach((s) => {
    const L = s.b && legs[legOnCard(legs, s.b.card.el)];
    if (!L) return;
    const lo = s.b.x - 60, hi = s.b.x + BW + 44;
    stretchLeg(L, legDir(L) > 0 ? lo : hi, legDir(L) > 0 ? hi : lo, 8);
  });
  const halt = () => {
    X.air.forEach((e) => e.remove());
    X.air.clear();
    const st = X.st;
    if (!st.hatOff && !st.manUp && !st.noHat && st.noCard == null) return;
    Object.assign(st, { hatOff: false, manUp: false, noHat: null, noCard: null });
    redrawAll(st);
  };
  return castPass(run, { side, legs, halt }, async (C) => {
    X.C = C;
    X.legs = legs;
    const M = (X.M = specs.map((s) => member(X, C, s)));
    let gs = [];
    for (const s of stops) {
      const g = s.b ? legOnCard(legs, s.b.card.el) : -1;
      if (g < 0) { if (s.miss) s.miss(); continue; }
      const L = legs[g], d = legDir(L), geo = { L, d, g, b: s.b };
      let x = onLeg(L, s.x ? s.x(s.b, d) : stopX(s.b, d));
      // at a card's edge the leader goes further in, so that whoever follows has room
      const room = s.who || s.spots ? 0 : GAP * (M.length - 1);
      if ((x - L.x0) * d < room) x = onLeg(L, L.x0 + d * room);
      gs.push({ geo, leg: g, x, who: s.who, s,
        spots: s.spots && s.spots(s.b, d).map((v) => ({ leg: g, x: onLeg(L, v) })),
        action: (m) => safe(s.act(geo, m)) });
    }
    if (o.max != null && gs.length > o.max) gs.sort(() => Math.random() - 0.5).splice(o.max).forEach((q) => q.s.miss && q.s.miss());
    if (o.each && gs.length > 1) gs.forEach((q, i) => { q.who = (m) => m === M[i % M.length]; q.geo.one = true; });
    const ok = await groupPass(C, legs, M, { stops: gs, gap: GAP, stand: standOf, side, slip: look.slip && { who: (m) => m === M[0], frame: 5 } });
    await Promise.all(X.bg);
    return ok;
  });
}
// No platforms for people: along the bottom edge with what the part carries.
function stroll(X) {
  const { run, ctx, side } = X, lead = ctx.part === "lead";
  return castPass(run, { side, legs: null }, async (C) => {
    X.C = C;
    const specs = lead ? [{ kind: "maker", sheaf: 0 }, { kind: "lad", clothes: 0, hat: true }] : [{ kind: "maker" }, { kind: "lad" }, { kind: "walker" }];
    const M = specs.map((s) => member(X, C, s));
    if (!lead) {
      M[0].a.carry = 8; M[0].held = wearFrame(M[0].a.el, X.S.carried, PIN.arms[0] - 4, PIN.arms[1], "carried", 0);
      wearFrame(M[1].a.el, X.S.verse, PIN.card[0], PIN.card[1], "verse", 0);
      X.bg.push(safe((async () => { await $(C.wait(5200)); await $(C.hold([[M[2].a, WF.tip]], 700)); C.pose(M[2].a, -1); })()));
    }
    await Promise.all(M.map((m, i) => C.wait(i * 900).then((ok) => ok && C.stroll(m.a, side, 11000))));
    await Promise.all(X.bg);
  });
}
const sitMs = (X, ms) => (X.ctx.band === "cold" ? ms / 2 : ms);
const pick = (L) => L[Math.floor(Math.random() * L.length)];
// Scenes with dolls, in order.
const scenesWhere = (st, ok = () => true) => (st.dec || []).map((d, k) => k).filter((k) => box(st, k) && dollsOf(st, k).length && ok(k));
// A laugh: "ha" marks rise; the walker throws his head back, the lad bends.
async function laugh(X, list, n = 2) {
  const { C, run, S, P } = X;
  if (!P.laugh) return true;
  list.forEach((m, i) => { for (let j = 0; j < n; j++) run.later(i * 250 + j * 400, () => { if (m.a.el.isConnected && shown(m.a.el)) rise(run, m.a.el, S.ha, m.a.w / 2 + 6, 4, { up: 16, ms: 1400 }); }); });
  await $(C.hold(list.map((m) => [m.a, m.kind === "walker" ? [WF.laugh, 0] : m.kind === "lad" ? LF.laugh : MF.hips]), n > 1 ? 1400 : 800, 300));
  const w = list.find((m) => m.kind === "walker");
  if (w && X.ctx.band === "hot") await $(C.hold([[w.a, [WF.tip, 0]]], 1260, 210));
  list.forEach((m) => C.pose(m.a, standOf(m)));
  return true;
}
// Read the card of verse at a scene (it stands at the box's right end: coming
// from the left he goes up to it), then laugh (with whoever is with him).
async function read(X, w, others = [], geo = null) {
  if (geo && geo.d > 0) await go(X, w, geo, geo.b.x + BW - 28, geo.b.x + BW);
  await $(X.C.hold([[w.a, WF.lean]], 1200));
  return laugh(X, X.P.laugh && Math.random() < 0.5 ? [...others, w] : [w, ...others], X.ctx.part === "after" && X.ctx.dayIndex === 1 ? 1 : 2);
}
// One unit of stuffing at scene k: the shirt held up, straw from the heap, the
// next state fades in; the second unit of a scene sets its hat.
async function unit(X, mk, ld, k) {
  const { C, S, st, run, ctx } = X, b = box(st, k);
  // she goes to the seat (by the straw couple on the free side of the doll), he to the heap or across from her
  if (b && X.geo) {
    const at = k === 0 && st.units % 2 ? 1 : 0, side = k ? X.geo.d : 1, x = b.x + dollX(k, at);
    await Promise.all([toDoll(X, mk, X.geo, k, at, side), ld && (k ? toDoll(X, ld, X.geo, k, at, -side) : go(X, ld, X.geo, b.x + 18, x))]);
  }
  const shirt = wearFrame(mk.a.el, S.clothes, PIN.hand[0], PIN.hand[1], "clothes", 1);
  C.pose(mk.a, MF.reach);
  for (let i = 0; i < 2; i++) {
    if (ld) await $(C.hold([[ld.a, LF.stoop]], 700));
    else await $(C.wait(700));
    if (k === 0 && st.heap) touch(st, 0, { heap: Math.max(0, st.heap - 1) });
    if (b && st.dec[k]) puff(run, b.x + SX + 18, b.y + BH - 24, { n: 4, spread: 10, colour: MO_PAL.Y, parent: st.dec[k].g });
    if (ld) C.pose(ld.a, LF.stand);
  }
  const u = st.units + 1, second = u % 2 === 0, at = k === 0 && second ? 1 : 0;
  // the shirt goes over to the seat and fades there as the doll takes shape
  let fly = null;
  if (b) {
    const from = wornAt(mk.a, S.clothes, PIN.hand);
    shirt.remove();
    fly = await $(C.toss(S.clothes, 1, from, { x: b.x + SX + SCN[k][at][1] + 12, y: b.y + BH - 18 }, 12, 450, { keep: true, mid: true }));
  } else shirt.remove();
  touch(st, k, { units: u, fresh: `${k}:${at}`, hatDrop: second ? k : null });
  if (fly && fly !== true) {
    fly.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" });
    run.later(350, () => fly.remove());
  }
  if (second) { C.pose(mk.a, MF.reach); if (ld) await $(C.hold([[ld.a, LF.wave]], 500)); }
  if (ctx.band === "cold") { const p = onActor(mk.a, [18, 12]); breath(run, p.x, p.y); await $(C.hold([[mk.a, MF.offer]], 400)); }
  return $(C.hold([[mk.a, MF.hips]], 500));
}
// Up onto the bench's plank to sit (the hips on it, the feet off the ground), and down again.
const LIFT = 6;
function perch(C, a, up) {
  if (up && a.y0 == null) { a.y0 = a.y; C.place(a, a.x, a.y - LIFT); }
  else if (!up && a.y0 != null) { C.place(a, a.x, a.y0); a.y0 = null; }
}
// m walks on the stop's card to x and turns to face fx (nobody crosses from another card).
async function go(X, m, geo, x, fx) {
  const { C } = X, L = geo.L;
  if (Math.abs((m.a.y0 != null ? m.a.y0 : m.a.y) - L.y) > 1) return true;
  await $(C.walk(m.a, L, onLeg(L, x)));
  C.pose(m.a, standOf(m), Math.sign(fx - m.a.x) || geo.d);
  return true;
}
// The middle of doll at of scene k, from the box's left.
const dollX = (k, at) => SX + SCN[k][at][1] + 12;
const dollAt = (st, k, j) => dollsOf(st, k).some((d) => d.j === j);
// m walks up to doll at of scene k, arm's length on one side of it (-1 left, 1 right), and faces it.
function toDoll(X, m, geo, k, at, side) {
  const b = box(X.st, k) || geo.b, x = b.x + dollX(k, at);
  return go(X, m, geo, x + side * 18, x);
}
// Which doll of scene k to touch, and from which side, coming in d: of the straw
// couple, the near one, from outside the pair.
function nearDoll(st, k, d) {
  if (k || !dollAt(st, 0, 0) || !dollAt(st, 0, 1)) return { at: k || dollAt(st, 0, 0) ? 0 : 1, side: -d };
  return d > 0 ? { at: 0, side: -1 } : { at: 1, side: 1 };
}
// The side of doll at to stand on, coming in d: never across the other one of the couple.
const sideOf = (st, k, at, d) => (!k && dollAt(st, 0, 1 - at) ? (at ? 1 : -1) : -d);
// A thing in a hand or a lap fades out, then goes.
async function fadeOff(X, ...els) {
  els.forEach((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" }));
  await $(X.C.wait(300));
  els.forEach((el) => el.remove());
}
// The middle of a picture of sp worn by actor a at pin, on the screen.
const wornAt = (a, sp, pin) => onActor(a, [pin[0] + sp.w / 2, pin[1] + sp.h / 2]);
// Sit at the free end of the bench (or stand there when nobody may sit).
async function sitDown(X, m, b, ms, f) {
  const { C, P } = X, L = X.legs[legOnCard(X.legs, b.card.el)];
  if (!L) return true;
  await go(X, m, { L, d: legDir(L) }, benchX(b), benchX(b) - 1);
  C.pose(m.a, P.sit ? (f != null ? f : m.kind === "lad" ? LF.sit : MF.sit) : STAND[m.kind], -1);
  perch(C, m.a, P.sit);
  return ms ? $(C.wait(sitMs(X, ms))) : true;
}

// ---- the scenes
const SC = {};
// The eve, small hours to morning: straw and old clothes brought to the bench.
SC.gather = (X) => {
  const { st, S, P } = X, b0 = box(st, 0), lh = X.step % 3 === 2;
  return walk(X, [{ kind: "maker", sheaf: 0 }, { kind: "lad", clothes: 0, hat: lh }], b0 ? [{ b: b0, act: async (geo) => {
    const { C } = X, [mk, ld] = X.M, b = box(st, 0) || b0, heapX = b.x + 16;
    await Promise.all([go(X, mk, geo, b.x + 40, heapX), go(X, ld, geo, b.x + 12, heapX + 4)]);
    await $(C.hold([[mk.a, MF.stoop], [ld.a, LF.stoop]], 700));
    unload(mk); unload(ld);
    touch(st, 0, { heap: st.heap == null ? 0 : Math.min(2, st.heap + 1) });
    if (ld.hat) {
      await $(C.hold([[mk.a, MF.reach]], 600));
      const from = wornAt(ld.a, S.hat, PIN.head);
      ld.hat.remove(); ld.hat = null;
      await $(C.toss(S.hat, 0, from, { x: heapX, y: b.y + BH - 14 }, 10, 500, { mid: true }));
    }
    if (P.sit) { await sitDown(X, mk, b0, 900); perch(C, mk.a, false); C.pose(mk.a, MF.stand); }
    return $(C.wait(400));
  } }] : []);
};
// The eve, afternoon: she sews the sack face on the bench; he brings the last sheaf and the hat.
SC.face = (X) => {
  const { st, S, r } = X, b0 = box(st, 0);
  return walk(X, [{ kind: "maker" }, { kind: "lad", sheaf: 1 }], b0 ? [{ b: b0, act: async (geo) => {
    const { C } = X, [mk, ld] = X.M, b = box(st, 0) || b0;
    // the lad comes up between the heap and her; from the right he passes before she sits down
    const come = () => go(X, ld, geo, b.x + 40, b.x + 16);
    if (geo.d < 0) await come();
    await sitDown(X, mk, b0, 0);
    const sk = wearFrame(mk.a.el, S.sack, PIN.lap[0], PIN.lap[1], "sack", 0);
    await $(C.hold([[mk.a, X.P.sit ? [MF.sit, MF.offer] : [MF.hips, MF.reach]]], sitMs(X, 2500), 500));
    setFrame(sk, S.sack, 1);
    C.pose(mk.a, X.P.sit ? MF.sit : MF.hips);
    if (geo.d > 0) await come();
    await $(C.hold([[ld.a, LF.stoop, -1]], 600));
    unload(ld);
    let from = { x: b.x + 16, y: b.y + BH - 20 }; // the hat off the heap, or off his own head
    if (r < 0.5) {
      const hh = wearFrame(ld.a.el, S.hat, PIN.head[0], PIN.head[1], "hat", 0);
      await $(C.wait(700));
      from = wornAt(ld.a, S.hat, PIN.head);
      hh.remove();
    }
    await $(C.hold([[ld.a, LF.reach, 1]], 500));
    const lap = [PIN.lap[0] - 3, PIN.lap[1] - 6];
    await $(C.toss(S.hat, 0, from, wornAt(mk.a, S.hat, lap), 10, 450, { mid: true }));
    const hl = wearFrame(mk.a.el, S.hat, lap[0], lap[1], "hat", 0);
    await laugh(X, [ld], 1);
    await $(C.wait(sitMs(X, 1200)));
    await fadeOff(X, sk, hl);
    perch(C, mk.a, false);
    C.pose(mk.a, MF.stand);
    return true;
  } }] : []);
};
// The eve from dusk, and the day's small hours: one unit at the next scene.
SC.stuff = (X) => {
  const { st } = X, k = Math.floor(st.units / 2), b = box(st, k);
  return walk(X, [{ kind: "maker" }, { kind: "lad" }], [{ b, act: (geo) => { X.geo = geo; return unit(X, X.M[0], X.M[1], k); }, miss: () => touch(st, k, { units: st.units + 1 }) }]);
};
SC.last = SC.stuff;
// The day's small hours: the cards of verse propped, two a sequence.
SC.cards = (X) => {
  const { st } = X, ks = [st.cards, st.cards + 1].filter((k) => k < X.n);
  return walk(X, [{ kind: "lad" }, { kind: "maker" }], ks.map((k) => ({ b: box(st, k), act: async (geo) => {
    const b = box(st, k) || geo.b, cx = b.x + BW - 10;
    await go(X, X.M[0], geo, cx - geo.d * 18, cx);
    await $(X.C.hold([[X.M[0].a, LF.stoop]], 600));
    touch(st, k, { cards: Math.max(st.cards, k + 1), pop: k });
    return $(X.C.hold([[X.M[0].a, LF.stand]], 300));
  }, miss: () => touch(st, k, { cards: Math.max(st.cards, k + 1) }) })));
};
// The eve at the cap: she sits by the straw couple and he sits stiff as a doll.
SC.rest = (X) => {
  const { st } = X, b0 = box(st, 0);
  return walk(X, [{ kind: "maker" }, { kind: "lad" }], b0 ? [{ b: b0, spots: (b, d) => [benchX(b), b.x + BW + 8], act: async () => {
    const { C } = X, [mk, ld] = X.M;
    C.pose(mk.a, MF.sit, -1);
    perch(C, mk.a, true);
    C.pose(ld.a, LF.sit, -1);
    await $(C.hold([[mk.a, MF.offer]], 500));
    C.pose(mk.a, MF.sit);
    await $(C.wait(sitMs(X, 2500)));
    await $(C.hold([[mk.a, MF.offer]], 500));
    await $(C.hold([[mk.a, MF.sit]], sitMs(X, 1500)));
    perch(C, mk.a, false);
    C.pose(mk.a, MF.stand); C.pose(ld.a, LF.stand);
    return true;
  } }] : []);
};
// The lad alone looks along the row and straightens one hat.
SC.peek = (X) => {
  const { st } = X, ks = scenesWhere(st, (k) => built(st, k) === 2), fix = pick(ks);
  return walk(X, [{ kind: "lad" }], ks.map((k) => ({ b: box(st, k), act: async (geo) => {
    await $(X.C.hold([[X.M[0].a, LF.stand]], 600));
    if (k !== fix) return true;
    await toDoll(X, X.M[0], geo, k, 0, sideOf(st, k, 0, geo.d));
    await $(X.C.hold([[X.M[0].a, LF.reach]], 500));
    touch(st, k, { tilt: `${k}:0` });
    return $(X.C.hold([[X.M[0].a, LF.stand]], 300));
  } })), { max: 2 });
};
// The day, dawn: the old man tips his cap to the straw couple, walks on, looks again.
SC.greet = (X) => {
  const { st } = X, b0 = box(st, 0);
  return walk(X, [{ kind: "walker" }], b0 ? [{ b: b0, act: async (geo) => {
    const { C } = X, w = X.M[0].a, L = geo.L, d = geo.d, cx = geo.b.x + SX + 16;
    await $(C.hold([[w, WF.tip]], 700));
    await $(C.walk(w, L, onLeg(L, cx + d * 44)));
    await $(C.wait(500));
    C.pose(w, WF.stand, -d);
    await $(C.wait(400));
    await $(C.walk(w, L, onLeg(L, cx + d * 20)));
    await $(C.hold([[w, WF.lean, -d]], 1000));
    await $(C.jump(w, onLeg(L, w.x + d * 6), w.y, 6, WF.start, 300));
    C.pose(w, WF.start, -d);
    await $(C.wait(300));
    return laugh(X, [X.M[0]]);
  } }] : []);
};
// The day, dawn: the plate of figs on the bench; one held out to the straw man.
SC.figs = (X) => {
  const { st, S, P } = X, b0 = box(st, 0);
  if (!b0 || !present(st, 0, 0)) return SC.visit(X);
  return walk(X, [{ kind: "maker", plate: true }, { kind: "lad" }], [{ b: b0, spots: (b, d) => [b.x + SX + 64, stopX(b, d)], act: async (geo) => {
    const { C } = X, [mk, ld] = X.M, plateAt = () => { const b = box(st, 0); return b && { x: b.x + SX + 46, y: b.y + PLANK - 6 }; };
    unload(mk);
    touch(st, 0, { plate: 0 });
    C.pose(mk.a, MF.stand, -1);
    await $(C.wait(500));
    const p0 = plateAt();
    if (p0) await $(X.C.toss(S.fig, 0, p0, onActor(mk.a, PIN.fig), 8, 500));
    touch(st, 0, { plate: 1 });
    const fig = wearFrame(mk.a.el, S.fig, PIN.fig[0] - 3, PIN.fig[1] - 3, "fig", 0);
    await toDoll(X, mk, geo, 0, 0, -1);
    await $(C.hold([[mk.a, MF.reach]], 900));
    fig.remove();
    await $(C.wait(600));
    await $(C.hold([[mk.a, MF.stand]], 600));
    const p1 = plateAt();
    if (p1) await $(X.C.toss(S.fig, 0, p1, onActor(ld.a, PIN.fig), 10, 600));
    touch(st, 0, { plate: 2 });
    await $(C.hold([[ld.a, LF.wave]], 500));
    C.pose(mk.a, MF.stand); C.pose(ld.a, LF.stand);
    return $(C.wait(300));
  } }]);
};
// Read and laugh: the old man (and the lad) walk the row.
SC.visit = (X) => {
  const { st, P, ctx } = X, alone = ctx.part === "after" && ctx.dayIndex === 0;
  const specs = alone ? [{ kind: "walker" }] : [{ kind: "walker" }, { kind: "lad" }];
  return walk(X, specs, scenesWhere(st, (k) => k < st.cards).map((k) => ({ b: box(st, k), act: (geo) => read(X, X.M[0], X.M.slice(1), geo) })), { max: Math.max(0, P.stops) });
};
// The day, morning: the lad takes the free end of the bench and holds still.
SC.sitin = (X) => {
  const { st } = X, b0 = box(st, 0);
  if (!b0) return SC.visit(X);
  return walk(X, [{ kind: "lad", speed: 90 }, { kind: "walker" }], [{ b: b0, spots: (b, d) => [benchX(b), stopX(b, d)], act: async () => {
    const { C } = X, [ld, w] = X.M;
    C.pose(ld.a, LF.sit, 1);
    perch(C, ld.a, true);
    await $(C.hold([[w.a, WF.lean]], 1200));
    await $(C.hold([[w.a, WF.tip]], 700));
    C.pose(w.a, WF.stand);
    await $(C.hold([[ld.a, LF.wave]], 500));
    C.pose(ld.a, LF.sit);
    await $(C.jump(w.a, w.a.x, w.a.y, 8, WF.start, 400));
    perch(C, ld.a, false);
    C.pose(ld.a, LF.stand);
    return laugh(X, [w, ld]);
  } }]);
};
// She sets a hat straight and tucks a tuft in (on 2 May: the wisps picked up); he reads.
SC.tidy = (X) => {
  const { st, run, P } = X, wisps = st.heap === 3, ks = wisps ? [0] : scenesWhere(st, (k) => built(st, k) === 2 && dollsOf(st, k).some((d) => d.hat)), k = pick(ks);
  return walk(X, [{ kind: "maker" }, { kind: "walker" }], k != null && box(st, k) ? [{ b: box(st, k), act: async (geo) => {
    const { C } = X, [mk, w] = X.M, b = box(st, k);
    if (wisps) await go(X, mk, geo, (b || geo.b).x + 24, (b || geo.b).x + 12);
    else await toDoll(X, mk, geo, k, 0, sideOf(st, k, 0, geo.d));
    if (wisps) { await $(C.hold([[mk.a, MF.stoop]], 900)); touch(st, 0, { heap: null }); }
    else if (P.snow && b) { puff(run, b.x + SX + 12, b.y + 14, { n: 4, spread: 10, parent: st.dec[k].g }); await $(C.hold([[mk.a, MF.reach]], 500)); }
    else { await $(C.hold([[mk.a, MF.reach]], 400)); touch(st, k, { tilt: `${k}:0` }); }
    await $(C.hold([[mk.a, MF.stoop]], 500));
    await $(C.hold([[mk.a, MF.reach]], 400));
    C.pose(mk.a, MF.hips);
    // coming from the left she stands between him and the card: they only laugh
    if (k < st.cards) await (geo.d > 0 ? laugh(X, [w], 1) : read(X, w));
    return $(C.hold([[mk.a, MF.hips]], 400));
  } }] : []);
};
// Dusk: along the row in the last light; he sits a moment beside the fisherman.
SC.stroll = (X) => {
  const { st, P } = X, stops = [];
  if (box(st, 0) && dollsOf(st, 0).length) stops.push({ b: box(st, 0), act: async (geo) => { // he waits behind her
    const n = nearDoll(st, 0, geo.d);
    await toDoll(X, X.M[0], geo, 0, n.at, n.side);
    await $(X.C.hold([[X.M[0].a, MF.reach]], 600));
    return true;
  } });
  if (box(st, 1) && dollsOf(st, 1).length && P.sit) stops.push({ b: box(st, 1), x: (b) => b.x + SX - 4, who: (m) => m.kind === "lad", act: async () => {
    const ld = X.M[1];
    await $(X.C.hold([[ld.a, LF.sit, 1]], sitMs(X, 800)));
    return true;
  } });
  return walk(X, [{ kind: "maker" }, { kind: "lad" }], stops);
};
// The evening: the old man passes with his lantern glow and tips his cap.
SC.night = (X) => {
  const b0 = box(X.st, 0);
  return walk(X, [{ kind: "walker" }], b0 && dollsOf(X.st, 0).length ? [{ b: b0, act: () => $(X.C.hold([[X.M[0].a, WF.tip]], 700)) }] : []);
};
// 3 May, afternoon: she sits the straw man up; he slumps again.
SC.prop = (X) => {
  const { st } = X, b0 = box(st, 0);
  if (!b0 || !present(st, 0, 0) || built(st, 0) < 1) return SC.visit(X);
  return walk(X, [{ kind: "maker" }, { kind: "lad" }], [{ b: b0, act: async (geo) => {
    const { C } = X, [mk, ld] = X.M;
    await toDoll(X, mk, geo, 0, 0, sideOf(st, 0, 0, geo.d));
    await $(C.hold([[mk.a, MF.reach]], 600));
    touch(st, 0, { manUp: true });
    await $(C.hold([[mk.a, MF.hips]], 1500));
    touch(st, 0, { manUp: false, tilt: "0:0" });
    await $(C.hold([[mk.a, MF.hips]], 500));
    return laugh(X, [ld], 2);
  } }]);
};
// 3 May from dusk: one doll a sequence carried home; the lad takes its hat and card.
SC.home = (X) => {
  const { st, S } = X, j = st.out - 1, [k, at] = TAKE[Math.max(0, j)], b = box(st, k);
  const take = () => touch(st, k, { out: j });
  return walk(X, [{ kind: "maker" }, { kind: "lad" }], j >= 0 && b ? [{ b, act: async (geo) => {
    const { C } = X, [mk, ld] = X.M, kind = SCN[k][at][0], hat = HATF[kind] != null, card = k < st.cards && dollsOf(st, k).length === 1;
    const bx = box(st, k) || geo.b, side = sideOf(st, k, at, geo.d);
    await toDoll(X, mk, geo, k, at, side);
    // the card and the hat are taken where they are, before she lifts the doll
    if (card) {
      const cx = bx.x + BW - 10;
      await go(X, ld, geo, cx - geo.d * 18, cx);
      await $(C.hold([[ld.a, LF.stoop]], 400));
      touch(st, k, { noCard: k });
      wearFrame(ld.a.el, S.verse, PIN.card[0], PIN.card[1], "verse", X.P.verseF === 3 ? 0 : X.P.verseF);
      C.pose(ld.a, LF.stand);
    }
    if (hat) {
      await toDoll(X, ld, geo, k, at, -side);
      await $(C.hold([[ld.a, LF.reach]], 400));
      touch(st, k, { noHat: `${k}:${at}` });
      wearFrame(ld.a.el, S.hat, PIN.head[0], PIN.head[1], "hat", HATF[kind]);
      C.pose(ld.a, LF.stand);
    }
    await $(C.hold([[mk.a, MF.stoop]], 700));
    take();
    mk.held = wearFrame(mk.a.el, S.carried, PIN.arms[0] - 4, PIN.arms[1], "carried", [0, 2, 1][kind]);
    mk.a.carry = 8;
    C.pose(mk.a, 8);
    st.noHat = st.noCard = null;
    return true;
  }, miss: take }] : []);
};
// 3 May, the evening: the lad on the empty bench; the old man tips his cap to him.
SC.bench = (X) => {
  const b0 = box(X.st, 0);
  if (!b0) return SC.night(X);
  return walk(X, [{ kind: "lad" }, { kind: "walker" }], [{ b: b0, spots: (b, d) => [b.x + SX + 18, stopX(b, d)], act: async () => {
    const { C } = X, [ld, w] = X.M;
    C.pose(ld.a, LF.sit, 1);
    perch(C, ld.a, true);
    await $(C.wait(sitMs(X, 1200)));
    await $(C.hold([[w.a, WF.tip]], 700));
    await $(C.hold([[ld.a, LF.wave]], 600));
    perch(C, ld.a, false);
    C.pose(ld.a, LF.stand); C.pose(w.a, WF.stand);
    return true;
  } }]);
};
// Rain, a window's first sequence: she leaves her umbrella over the straw couple and runs home.
SC.cover = (X) => {
  const { st } = X, b0 = box(st, 0);
  return walk(X, [{ kind: "maker" }], b0 ? [{ b: b0, act: async (geo) => {
    const { C } = X, mk = X.M[0], n = nearDoll(st, 0, geo.d);
    await toDoll(X, mk, geo, 0, n.at, n.side);
    await $(C.hold([[mk.a, MF.reach]], 700));
    const u = mk.a.el.querySelector('[data-look="umbrella"]');
    if (u) u.remove();
    touch(st, 0, { brolly: true });
    mk.a.still = MF.reach;
    mk.a.speed *= LOOKS.HURRY;
    mk.a.cycle /= LOOKS.HURRY;
    return true;
  }, miss: () => touch(st, 0, { brolly: true }) }] : []);
};
// Storm: the dolls lean in the wind and are held upright by the shoulders.
SC.hold = (X) => {
  const { st } = X;
  return walk(X, [{ kind: "maker" }, { kind: "lad" }], scenesWhere(st).map((k) => ({ b: box(st, k), act: async (geo, m) => {
    // alone at a scene: from the near side; two: the leader takes the far side
    const who = geo.one ? [m] : X.M, couple = !k && dollAt(st, 0, 0) && dollAt(st, 0, 1);
    await Promise.all(who.map((q, i) => {
      if (who.length < 2) { const n = nearDoll(st, k, geo.d); return toDoll(X, q, geo, k, n.at, n.side); }
      const side = i ? -geo.d : geo.d;
      return toDoll(X, q, geo, k, couple ? (side > 0 ? 1 : 0) : k || dollAt(st, 0, 0) ? 0 : 1, side);
    }));
    touch(st, k, { lean: k });
    await $(X.C.hold(who.map((q) => [q.a, MF.reach]), 2500));
    return true;
  } })), { max: 2, each: true });
};
// Wind: the straw man's hat blows off; the lad runs for it and sets it back.
SC.blow = (X) => {
  const { st, S } = X, b0 = box(st, 0);
  if (!b0) return SC.visit(X);
  return walk(X, [{ kind: "lad" }, { kind: "walker" }], [{ b: b0, act: async (geo) => {
    const { C } = X, [ld, w] = X.M, L = geo.L, b = box(st, 0) || b0, from = { x: b.x + SX + 10, y: b.y + BH - S.doll.h };
    touch(st, 0, { hatOff: true });
    const to = { x: onLeg(L, from.x + 44 * geo.d), y: L.y };
    const el = await X.C.toss(S.hat, 0, from, to, 14, 900, { keep: true });
    if (!el) return false;
    ld.a.speed *= 1.5;
    await $(C.walk(ld.a, L, to.x - geo.d * 6));
    await $(C.hold([[ld.a, LF.stoop]], 500));
    el.remove();
    const hh = wearFrame(ld.a.el, S.hat, PIN.hand[0], PIN.hand[1] + 6, "hat", 0);
    await $(C.walk(ld.a, L, onLeg(L, (box(st, 0) || b).x + SX + 8 + geo.d * 14)));
    ld.a.speed /= 1.5;
    await $(C.hold([[ld.a, LF.reach, -geo.d]], 400));
    hh.remove();
    touch(st, 0, { hatOff: false, hatDrop: 0 });
    return laugh(X, [w]);
  } }]);
};
// Exceptional weather: one hurried pass, no stops.
SC.pass = (X) => walk(X, X.ctx.part === "lead" ? [{ kind: "maker" }, { kind: "lad" }] : [{ kind: "walker" }], []);

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.mo || (run.mo = { step: 0, side: 1, chosen: new Set(), units: null, cards: null, out: null, hatOff: false, brolly: false });
  const step = st.step++, side = st.side, r = FORCE.r != null ? FORCE.r : Math.random();
  st.side = -side;
  if (!st.dec) setup(run, S, ctx, st);
  if (!(await run.settle(1500))) return;
  const n = Math.max(1, st.dec.filter((d) => firstBox(d)).length), cap = unitsAt(ctx.part, ctx.phase, ctx.rising, n)[1];
  const P = (st.P = plan(ctx, { step, n, r, units: st.units, cards: st.cards, out: st.out, brolly: st.brolly }));
  redrawAll(st);
  const X = { run, S, ctx, P, st, side: FORCE.side || side, step, r, n, look: LOOKS.of(ctx), air: new Set(), bg: [] };
  if (DECOR.forPass(run.owner).length < 2) {
    // no platforms for people: the scenes still fill (or empty), one step a sequence
    const sc = P.scene, m = takeable(n);
    if ((sc === "stuff" || sc === "last") && st.units < cap) touch(st, Math.floor(st.units / 2), { units: st.units + 1 });
    else if (sc === "cards") touch(st, st.cards, { cards: st.cards + 1 });
    else if (sc === "home" && st.out > 0 && st.out <= m) touch(st, TAKE[st.out - 1][0], { out: st.out - 1 });
    await stroll(X);
  } else await SC[P.scene](X);
  await run.sleep(1200);
}

defineSeason({
  id: "maios-pt",
  name: "Os Maios",
  since: "0.2.8",
  version: 2,
  cultures: ["portugal"],
  date: DATE.fixed(5, 1),
  region: "Algarve",
  // built in the night of 30 April; left out to be visited for two more days
  parts: { lead: { days: 1 }, after: { days: 2 } },
  snowCaps: true, // the seats stand on the card tops and do not cover them
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the old man reading the verses", select: '[data-sf-actor="walker"]' },
    decor: { name: "the straw dolls on their seats", id: "maios-scenes", min: 1 },
  },
  internals: {
    ART, sprites, MO_PAL, MO_WET, MO_ALT, KINDS, MAKER, LAD, WALKER, DOLL, HAT, SEAT, VERSE, PLATE, CARRIED, SACK, MF, LF, WF, GLASS, FORCE, TAKE,
    unitsAt, cardsAt, outAt, takeable, sceneOf, plan, eyesOf: (f) => eyesOf(f, true),
  },
});
} // end of the show's own code
}
