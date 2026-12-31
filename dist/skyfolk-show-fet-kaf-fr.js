// Skyfolk 0.3.6, show file "fet-kaf-fr": built from src/seasons/fet-kaf-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "fet-kaf-fr";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, byTop, castPass, cell, defineSeason, diaryMark, diaryOf, fadeFrame, fadeIn, fadeOut, firstBox, fr, grid, hl, lampsLit, lazyArt, line, out, puff, px, quietX, rise, safe, shown, steadyGlowHtml, sweat, windOf } = K;
{ // the show's own code
// fet-kaf-fr: Fèt Kaf (20 désanm), 20 December on La Réunion: a quiet opening before the day, a parade, moringue or a taste from the pots, the ring gathering at dusk and the kabar at night
//
// Drawn from the written scenario. It is a memorial and a feast at once: nothing
// of the history is drawn, no flag, no rite; the instruments are plain and not
// named, their form is the show's own. No umbrellas: hands play and clap, so
// rain brings a canvas roof and, in the parade, clear capes.

// ---- art
const KAF_PAL = {
  ...PAL, 1: "#a9673c", 2: "#8d5524", 3: "#c68642", 4: "#e0ac80", 5: "#f0c7a0", 6: "#774826",
  K: "#140f16", m: "#c0606a", H: "#2a1d18", h: "#5a3a24", G: "#c4c0ba", O: "#f08224", x: "#c5621a", W: "#f7f5ee", V: "#86c5ea",
  Y: "#f5c532", T: "#1fa392", P: "#e4689c", R: "#d8453c", B: "#2e6cc4", L: "#48577a", D: "#3a2a2e", Q: "#b37c46", q: "#6e4724",
  j: "#b5623a", J: "#864024", C: "#f1e3bb", S: "#e6c466", F: "#cdb05f", c: "#bfe3f7", E: "#8b97a6", z: "#5d6876", f: "#d98a2c", N: "#8a5a22",
};
const KW = 32, KH = 28, KC = 16, KG = KH - 1; // a figure's grid: its centre column and its ground row
// A pose: where the hip, neck and head are (columns from the centre, rows above the ground), the two
// hands (back, front) and the two feet; knees where a leg bends. side: seen from the side, facing right.
const BASE = { hip: [0, 8], neck: [0, 15], head: [0, 19], h: [[-5, 8], [5, 8]], f: [[-2, 0], [2, 0]] };
const P_ = (o) => ({ ...BASE, ...o });
const side = (o) => P_({ side: true, ...o });
const sit = (o) => P_({ hip: [0, 6], neck: [0, 13], head: [0, 17], f: [[-3, 0], [3, 0]], sit: true, ...o });
const sitSide = (o) => side({ hip: [-1, 6], neck: [-1, 13], head: [-1, 17], k: [[3, 6], [4, 6]], f: [[3, 0], [5, 0]], ...o });
const walk = (n, h, o = {}) => side({ f: n ? [[-1, 2], [1, 0]] : [[-4, 0], [4, 0]], h: h || (n ? [[-3, 9], [4, 9]] : [[3, 8], [-3, 8]]), wd: -1, ...o });
const KAF_POSE = {
  stand: P_({}),
  walkA: walk(0), walkB: walk(1),
  clapA: P_({ h: [[-7, 16], [7, 16]] }), clapB: P_({ h: [[0, 15], [1, 15]], e: [[-8, 10], [8, 10]], close: true }),
  sing: P_({ h: [[1, 12], [13, 15]], sing: true, close: true }), sing2: P_({ h: [[1, 12], [12, 18]], sing: true, head: [1, 19], close: true }),
  point: P_({ h: [[-5, 8], [13, 17]] }),
  cheer: P_({ h: [[-7, 24], [7, 24]], sing: true }),
  heart: P_({ h: [[2, 12], [5, 8]] }),
  heartOut: P_({ h: [[2, 12], [10, 13]] }),
  // hand in hand: the girl reaches up, the grandfather a little down to her
  hand: P_({ h: [[-4, 8], [10, 19]] }), led: P_({ h: [[-4, 8], [10, 12]] }),
  walkHeartA: walk(0, [[-10, 13], [2, 12]]), walkHeartB: walk(1, [[-10, 13], [2, 12]]),
  walkHandA: walk(0, [[-4, 8], [10, 19]]), walkHandB: walk(1, [[-4, 8], [10, 19]]),
  walkLedA: walk(0, [[-4, 8], [10, 12]]), walkLedB: walk(1, [[-4, 8], [10, 12]]),
  skirtA: P_({ h: [[-10, 9], [10, 13]], skirt: true, head: [2, 19], neck: [1, 15], flare: 1, f: [[-4, 0], [2, 2]] }),
  skirtB: P_({ h: [[-10, 13], [10, 9]], skirt: true, head: [-2, 19], neck: [-1, 15], flare: 1, f: [[-2, 2], [4, 0]] }),
  stepA: P_({ h: [[-12, 21], [11, 13]], neck: [-3, 15], head: [-5, 18], f: [[-7, 0], [2, 3]] }),
  stepB: P_({ h: [[-11, 13], [12, 21]], neck: [3, 15], head: [5, 18], f: [[-2, 3], [7, 0]] }),
  // seated; in the heat the fan is in the back hand, clear of the one beside him
  sit: sitSide({ h: [[2, 8], [4, 8]] }), sitFan: sitSide({ h: [[-7, 11], [4, 8]] }), sitFan2: sitSide({ h: [[-7, 13], [4, 8]] }),
  sitClapA: sitSide({ h: [[6, 9], [10, 15]], close: true }), sitClapB: sitSide({ h: [[8, 12], [9, 12]], close: true }),
  fanA: P_({ h: [[-7, 15], [5, 8]] }), fanB: P_({ h: [[-9, 12], [5, 8]] }),
  // the jug: in one hand, met by the next one's hand, lifted to drink
  jugWR: P_({ h: [[-5, 8], [8, 10]], jug: 1 }), rchWR: P_({ h: [[-5, 8], [8, 10]] }),
  jugGL: P_({ h: [[-11, 15], [5, 8]], jug: 0 }), rchGL: P_({ h: [[-11, 15], [5, 8]] }),
  jugGR: P_({ h: [[-5, 8], [11, 12]], jug: 1 }), rchGR: P_({ h: [[-5, 8], [11, 12]] }),
  jugYL: P_({ h: [[-8, 11], [5, 8]], jug: 0 }), rchYL: P_({ h: [[-8, 11], [5, 8]] }),
  jugYR: P_({ h: [[-5, 8], [8, 6]], jug: 1 }), rchYR: P_({ h: [[-5, 8], [8, 6]] }),
  drink: P_({ h: [[-5, 8], [6, 15]], e: [[-4, 10], [8, 11]], jug: 1 }),
  jugS: sitSide({ h: [[-7, 11], [8, 14]], jug: 1 }), rchS: sitSide({ h: [[-7, 11], [8, 14]] }), sipS: sitSide({ h: [[-7, 11], [6, 14]], jug: 1 }),
  give: P_({ h: [[-5, 8], [9, 10]] }), take: P_({ h: [[-9, 10], [5, 8]] }),
  // the singer beside the drum, facing it
  bowed: side({ neck: [2, 14], head: [4, 16], h: [[-3, 8], [12, 9]], shut: true }),
  reach1: side({ neck: [2, 14], head: [3, 17], h: [[-3, 8], [10, 10]] }),
  reach2: side({ neck: [1, 14], head: [2, 18], h: [[-3, 8], [8, 11]] }),
  reach3: side({ neck: [1, 15], head: [1, 19], h: [[-3, 8], [6, 12]] }),
  // the drummer seated behind the drum (the drum hides what is below its top; both hands are on the skin
  // at its end, and strike in turn), and with the small one on its strap
  drum: sit({ h: [[3, 4], [7, 3]], e: [[1, 9], [8, 9]], behind: true }), beatA: sit({ h: [[3, 5], [7, 2]], e: [[1, 10], [8, 9]], head: [-1, 17], behind: true }), beatB: sit({ h: [[3, 2], [7, 5]], e: [[1, 8], [8, 10]], head: [1, 17], behind: true }),
  strapA: walk(0, [[5, 10], [10, 11]], { drum: true }), strapB: walk(1, [[5, 11], [10, 10]], { drum: true }),
  // the flat shaken box, in both hands
  boxA: P_({ h: [[-7, 13], [7, 10]], box: true }), boxB: P_({ h: [[-7, 10], [7, 13]], box: true }),
  boxWalkA: walk(0, [[2, 13], [11, 11]], { box: true }), boxWalkB: walk(1, [[2, 11], [11, 13]], { box: true }),
  // the boy's two sticks (sticks: where their tips are): on the block on its stand, with the block on its
  // strap in the parade, or carried to the ring
  stickA: P_({ h: [[-10, 11], [10, 17]], sticks: [[-2, 8], [4, 15]] }), stickB: P_({ h: [[-10, 17], [10, 11]], sticks: [[-4, 15], [2, 8]] }),
  stickWalkA: walk(0, [[-2, 14], [9, 14]], { sticks: [[3, 10], [6, 9]], hung: true }), stickWalkB: walk(1, [[-1, 13], [10, 15]], { sticks: [[4, 9], [7, 11]], hung: true }),
  stickCarryA: walk(0, [[-4, 9], [5, 9]], { sticks: [[-7, 15], [9, 15]] }), stickCarryB: walk(1, [[-4, 10], [5, 10]], { sticks: [[-7, 16], [9, 16]] }),
  // grandfather carrying his chair
  carryA: walk(0, [[6, 12], [8, 12]], { carry: true }), carryB: walk(1, [[6, 12], [8, 12]], { carry: true }),
  // moringue: seen from the side, facing the partner
  ready: side({}), bow: side({ neck: [4, 13], head: [8, 14], h: [[-4, 9], [4, 11]], shut: true, hip: [-1, 8] }),
  low1: side({ hip: [0, 5], neck: [2, 11], head: [3, 15], k: [[-5, 3], [5, 3]], f: [[-5, 0], [6, 0]], h: [[-8, 11], [9, 7]] }),
  low2: side({ hip: [0, 5], neck: [2, 11], head: [3, 15], k: [[-4, 3], [6, 4]], f: [[-7, 0], [4, 0]], h: [[9, 13], [-6, 6]] }),
  // her leg goes up and sweeps over him, high above his head; it comes down only when he is out from under
  kick1: side({ neck: [-2, 15], head: [-3, 19], f: [[-2, 0], [6, 14]], h: [[-8, 13], [4, 14]] }),
  kickA: side({ neck: [-3, 15], head: [-4, 18], f: [[-2, 0], [5, 19]], h: [[-9, 12], [2, 15]] }),
  kick2: side({ hip: [0, 9], neck: [-5, 14], head: [-7, 17], f: [[-2, 0], [9, 21]], h: [[-10, 10], [0, 16]] }),
  kickB: side({ hip: [0, 9], neck: [-5, 14], head: [-7, 17], f: [[-2, 0], [13, 17]], h: [[-10, 11], [0, 15]] }),
  dip: side({ hip: [-2, 4], neck: [3, 5], head: [7, 6], k: [[-7, 4], [4, 4]], f: [[-6, 0], [2, 0]], h: [[1, 1], [10, 3]] }),
  turn: side({ neck: [3, 6], head: [6, 5], hip: [0, 10], f: [[-10, 15], [6, 19]], h: [[10, 9], [4, 0]], upside: true }),
  back: side({ neck: [-6, 13], head: [-9, 16], f: [[-1, 0], [4, 0]], h: [[-11, 9], [1, 15]] }),
  hug: side({ neck: [2, 15], head: [2, 19], h: [[9, 13], [10, 10]], shut: true }),
  // the cook (facing right) and the mother: the ladle and the spoon end in the open top of a pot (their
  // bowls inside it, unseen) and come up full
  scoop: side({ neck: [1, 15], head: [1, 19], h: [[4, 10], [8, 17]], plate: 0, ladle: [12, 13], inPot: true }),
  lift: side({ h: [[4, 10], [7, 19]], plate: 0, ladle: [11, 17] }),
  pour: side({ h: [[7, 10], [6, 16]], plate: 0, ladle: [8, 13] }),
  serve: side({ neck: [1, 15], h: [[7, 10], [10, 10]], plate: 1 }),
  dipSpoon: side({ neck: [2, 15], head: [2, 19], h: [[-3, 8], [7, 17]], spoon: [12, 13], inPot: true }),
  spoonUp: side({ h: [[-3, 8], [7, 15]], spoon: [12, 18] }),
  spoonWalkA: walk(0, [[-3, 9], [6, 12]], { spoon: [13, 13] }), spoonWalkB: walk(1, [[-3, 9], [6, 12]], { spoon: [13, 13] }),
  spoon: side({ neck: [1, 15], head: [2, 19], h: [[-3, 8], [6, 12]], spoon: [13, 13] }),
  mom: P_({ h: [[-9, 8], [5, 8]], kid: "rest" }), momTake: P_({ h: [[-9, 8], [-8, 10]], kid: "rest" }),
  momFanA: P_({ h: [[-9, 8], [8, 15]], kid: "rest" }), momFanB: P_({ h: [[-9, 8], [10, 12]], kid: "rest" }),
  momClap: P_({ h: [[-9, 8], [10, 17]], kid: "rest" }), momClap2: P_({ h: [[-9, 8], [6, 11]], kid: "clap", close: true }),
  momPlate: P_({ h: [[-9, 8], [10, 10]], kid: "rest", plate: 1 }), momPlatePoint: P_({ h: [[-9, 8], [10, 10]], kid: "point", plate: 1 }),
  momPlateRound: P_({ h: [[-9, 8], [10, 10]], kid: "round", plate: 1 }), momWalkA: walk(0, [[-7, 8], [6, 10]], { kid: "rest" }), momWalkB: walk(1, [[-7, 8], [6, 10]], { kid: "rest" }),
};
const WALKS = ["walkA", "walkB"];
const RING_P = ["stand", ...WALKS, "clapA", "clapB", "fanA", "fanB", "cheer", "sing", "sing2"];
const FIG_POSES = {
  singer: ["stand", ...WALKS, "sing", "sing2", "point", "clapA", "clapB", "cheer", "bowed", "reach1", "reach2", "reach3"],
  drummer: ["stand", ...WALKS, "drum", "beatA", "beatB", "strapA", "strapB"],
  shaker: ["stand", ...WALKS, "boxA", "boxB", "boxWalkA", "boxWalkB"],
  boy: ["stand", ...WALKS, "stickA", "stickB", "stickWalkA", "stickWalkB", "stickCarryA", "stickCarryB"],
  grandpa: ["stand", ...WALKS, "sit", "sitFan", "sitFan2", "sitClapA", "sitClapB", "heart", "heartOut", "walkHeartA", "walkHeartB", "stepA", "stepB", "led", "walkLedA", "walkLedB", "clapA", "clapB", "carryA", "carryB", "jugS", "rchS", "sipS"],
  mother: ["mom", "momTake", "momFanA", "momFanB", "momClap", "momClap2", "momPlate", "momPlatePoint", "momPlateRound", "momWalkA", "momWalkB"],
  youthm: [...RING_P, "jugYL", "jugYR", "rchYL", "rchYR", "drink"], youthw: [...RING_P, "jugWR", "rchWR", "drink"],
  girl: [...RING_P, "skirtA", "skirtB", "hand", "walkHandA", "walkHandB", "jugGL", "jugGR", "rchGL", "rchGR", "drink"],
  dancerw: ["ready", "bow", ...WALKS, "low1", "low2", "kick1", "kickA", "kick2", "kickB", "dip", "turn", "back", "hug"],
  dancerm: ["ready", "bow", ...WALKS, "low1", "low2", "kick1", "kickA", "kick2", "kickB", "dip", "turn", "back", "hug"],
  cook: ["stand", ...WALKS, "scoop", "lift", "pour", "serve", "dipSpoon", "spoonUp", "spoonWalkA", "spoonWalkB", "spoon"],
};
// Who is who. skin, hair, style; top and low (trousers or a skirt); shawl or jacket colour in the cold.
const FOLK = {
  singer: { woman: true, long: true, skin: "2", hair: "H", grey: true, style: "short", top: "O", low: "O", warm: "O" },
  drummer: { skin: "6", hair: "H", style: "short", top: "W", low: "L", warm: "T" },
  shaker: { woman: true, skin: "3", hair: "h", style: "tail", top: "W", low: "V", warm: "P" },
  boy: { kid: true, skin: "1", hair: "H", style: "curly", top: "Y", low: "W", warm: "B" },
  grandpa: { fanAt: 0, skin: "1", hair: "G", style: "short", top: "V", low: "L", warm: "q" },
  mother: { woman: true, skin: "3", hair: "H", style: "bun", top: "T", low: "Y", warm: "R", baby: { skin: "3", hair: "H", top: "P" } },
  youthm: { skin: "4", hair: "h", style: "curly", top: "T", low: "W", warm: "R" },
  youthw: { fanAt: 0, woman: true, skin: "2", hair: "H", style: "long", top: "W", low: "P", warm: "B" },
  girl: { woman: true, kid: true, skin: "1", hair: "H", style: "puffs", top: "R", low: "W", warm: "Y" },
  dancerw: { skin: "3", hair: "H", style: "bun", top: "R", low: "W", bare: true, warm: "R" },
  dancerm: { skin: "6", hair: "H", style: "short", top: "B", low: "W", bare: true, warm: "B" },
  cook: { skin: "2", hair: "H", style: "short", top: "W", low: "L", apron: "B", warm: "R" },
};
// A thick stroke from a to b, r cells round each point.
function kStroke(g, [x0, y0], [x1, y1], ch, w = 2) {
  const n = Math.max(1, Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2;
  for (let i = 0; i <= n; i++) {
    const x = Math.floor(x0 + ((x1 - x0) * i) / n - (w - 1) / 2), y = Math.floor(y0 + ((y1 - y0) * i) / n - (w - 1) / 2);
    for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) px(g, x + a, y + b, ch);
  }
}
const kRect = (g, x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
// One figure in one pose. o: a FOLK entry and the weather (cold, snow, cape, wind, hat).
function kafFigure(o, p) {
  const g = grid(KW, KH), k = o.kid ? 0.72 : 1;
  const at = ([x, up]) => [KC + Math.round(x * k), KG - Math.round(up * k)];
  const hip = at(p.hip), neck = at(p.neck), head = at(p.head), wd = o.wind ? p.wd || 1 : 0;
  const top = o.cold ? o.warm : o.top, hs = o.kid ? 2 : 3;
  const sh = [[neck[0] - (p.side ? 1 : o.kid ? 2 : 3), neck[1] + 1], [neck[0] + (p.side ? 1 : o.kid ? 2 : 3), neck[1] + 1]];
  const hands = p.h.map(at), elbows = (p.e || []).map(at);
  const arm = (i) => {
    const s = sh[i], to = hands[i], e = elbows[i] || [Math.round((s[0] + to[0]) / 2), Math.round((s[1] + to[1]) / 2) + 1];
    kStroke(g, s, e, o.cold || o.top === o.skin ? top : o.top);
    kStroke(g, e, to, o.cold ? top : o.skin);
    kRect(g, to[0] - 1, to[0], to[1] - 1, to[1], o.skin);
  };
  if (p.side) arm(0);
  // legs
  const feet = p.f.map(at), knees = p.k ? p.k.map(at) : null;
  const skirt = o.woman && !o.bare && !p.kickLegs;
  const legCol = skirt ? o.skin : o.low;
  if (!(p.sit && !p.side)) for (const i of [0, 1]) {
    const from = [hip[0] + (i ? 1 : -1), hip[1]], foot = [feet[i][0], feet[i][1] - 1];
    if (knees) { kStroke(g, from, knees[i], legCol); kStroke(g, knees[i], foot, legCol); } else kStroke(g, from, foot, legCol);
    if (o.bare) kRect(g, feet[i][0] - 1, feet[i][0] + 1, feet[i][1], feet[i][1], o.skin);
    else kRect(g, feet[i][0] - 1, feet[i][0] + 1, feet[i][1], feet[i][1], "D");
  }
  // body
  const w = o.kid ? 4 : p.side ? 5 : 6;
  kStroke(g, [neck[0], neck[1] + 2], [hip[0], hip[1] - 1], top, w);
  if (o.woman) { // a skirt or a long dress, flaring; the wind carries its hem
    const y0 = hip[1] - 1, y1 = o.long ? KG - 2 : Math.min(KG - 3, hip[1] + Math.round((p.sit ? 3 : 4) * k));
    for (let y = y0; y <= y1; y++) {
      const t = (y - y0) / Math.max(1, y1 - y0), half = Math.round((o.kid ? 2 : 3) + t * (p.flare ? (o.kid ? 3 : 6) : o.long ? 2 : 3)), lean = Math.round(wd * t * 4);
      hl(g, hip[0] - half + lean, hip[0] + half - (p.side ? 1 : 0) + lean, y, o.long ? (t > 0.9 ? "x" : top) : o.low);
    }
  } else if (p.sit && !p.side) kRect(g, hip[0] - 5, hip[0] + 4, hip[1], Math.min(KG - 1, hip[1] + 3), o.low);
  if (p.skirt) for (const i of [0, 1]) { kStroke(g, [hip[0] + (i ? 1 : -1), hip[1] - 1], [hands[i][0], hands[i][1] + 1], o.low, 2); }
  if (o.cold && !o.woman) { kStroke(g, [neck[0], neck[1] + 1], [hip[0], hip[1]], "C", 1); }
  if (o.apron) { const x = neck[0] - 1; kRect(g, x, x + 4, neck[1] + 3, hip[1] - 2, o.apron); kRect(g, x - 1, x + 4, hip[1] - 1, hip[1] + 4, o.apron); px(g, x, neck[1] + 1, o.apron); px(g, x, neck[1] + 2, o.apron); }
  // head
  const [hx, hy] = head, r = hs, body = g;
  { const g = grid(KW, KH); // the head by itself: upside down it is turned over, face and all
  kRect(g, hx - r, hx + r, hy - r + 1, hy + r - 1, o.skin); hl(g, hx - r + 1, hx + r - 1, hy + r, o.skin);
  hl(g, hx - r + 1, hx + r - 1, hy - r, o.hair); if (!o.kid) hl(g, hx - r, hx + r, hy - r + 1, o.hair); else px(g, hx - r, hy - r + 1, o.hair), px(g, hx + r, hy - r + 1, o.hair);
  if (p.side) { for (let y = hy - r + 2; y <= hy + r - 2; y++) { px(g, hx - r, y, o.hair); px(g, hx - r + 1, y, o.hair); } px(g, hx + r + 1, hy + 1, o.skin); }
  else { px(g, hx - r, hy - r + 2, o.hair); px(g, hx + r, hy - r + 2, o.hair); }
  if (o.style === "long") for (let y = hy - 1; y <= hy + r + 2; y++) { px(g, hx - r - 1, y, o.hair); px(g, hx - r, y, o.hair); if (!p.side) { px(g, hx + r, y, o.hair); px(g, hx + r + 1, y, o.hair); } }
  if (o.style === "bun") kRect(g, p.side ? hx - r - 2 : hx - 1, p.side ? hx - r - 1 : hx + 1, hy - r - (p.side ? -1 : 2), hy - r + (p.side ? 2 : -1), o.hair);
  if (o.style === "tail") { kStroke(g, [hx - r, hy - 1], [hx - r - 2 + (wd > 0 ? 6 : 0), hy + 3], o.hair); }
  if (o.style === "curly") for (let x = hx - r; x <= hx + r; x += 2) px(g, x, hy - r - 1, o.hair);
  if (o.style === "puffs") for (const d of p.side ? [-1] : [-1, 1]) kRect(g, hx + d * (r + 1) - 1, hx + d * (r + 1) + 1, hy - r - 1, hy - r + 1, o.hair);
  if (o.grey) for (const [dx, dy] of [[-2, -r], [1, -r + 1], [-r, -r + 1], [2, -r], [r, -r + 2]]) px(g, hx + dx, hy + dy, "G");
  if (wd) { hl(g, wd > 0 ? hx + r + 1 : hx - r - 3, wd > 0 ? hx + r + 3 : hx - r - 1, hy - r + 1, o.hair); hl(g, wd > 0 ? hx + r + 1 : hx - r - 2, wd > 0 ? hx + r + 2 : hx - r - 1, hy - r + 2, o.hair); }
  const eyes = p.side ? [hx + 1] : [hx - (o.kid ? 1 : 2), hx + (o.kid ? 1 : 2)];
  for (const x of eyes) {
    if (p.shut) hl(g, x - (p.side ? 0 : x < hx ? 1 : 0), x + (p.side ? 1 : x < hx ? 0 : 1), hy, "K");
    else { px(g, x, hy - 1, "K"); px(g, x, hy, "K"); }
  }
  const mx = p.side ? hx + r - 1 : hx;
  if (p.sing) kRect(g, mx - (p.side ? 0 : 1), mx + 1, hy + 2, hy + 3, "K"), px(g, mx, hy + 3, "m");
  else hl(g, mx - (p.side ? 0 : o.kid ? 0 : 1), mx + (p.side || !o.kid ? 1 : 0), hy + 2, "m");
  if (o.hat) { hl(g, hx - r - 3, hx + r + 3, hy - r, "S"); kRect(g, hx - r + 1, hx + r - 1, hy - r - 2, hy - r - 1, "S"); hl(g, hx - r + 1, hx + r - 1, hy - r - 1, "N"); }
  if (o.snow) { const y = hy - r - (o.hat ? 3 : 0) - (o.style === "curly" ? 1 : 0); for (const [dx, dy] of [[-r + 1, 0], [-2, -1], [-1, 0], [0, -1], [1, -1], [r - 1, 0], [-r - 1, 5]]) px(g, hx + dx, y + dy, "n"); }
  for (let y = 0; y < KH; y++) for (let x = 0; x < KW; x++) if (g[y][x] !== ".") px(body, x, p.upside ? 2 * hy - y : y, g[y][x]);
  }
  if (p.behind) for (let y = KG - 6; y < KH; y++) g[y].fill("."); // behind the drum
  // what is held
  if (p.drum) { // the small drum across the hips, its skin up under the hands
    const y = hip[1] - 2; kRect(g, hip[0] + 2, hip[0] + 11, y + 1, y + 5, "Q"); hl(g, hip[0] + 2, hip[0] + 11, y, "C"); hl(g, hip[0] + 2, hip[0] + 11, y + 1, "C"); hl(g, hip[0] + 2, hip[0] + 11, y + 2, "q"); hl(g, hip[0] + 2, hip[0] + 11, y + 5, "q"); kRect(g, hip[0] + 6, hip[0] + 6, y + 3, y + 5, "q"); }
  if (p.hung) { // the boy's block on its strap
    const y = hip[1] - 2; kRect(g, hip[0] + 2, hip[0] + 7, y, y + 2, "Q"); hl(g, hip[0] + 2, hip[0] + 7, y, "S"); hl(g, hip[0] + 3, hip[0] + 6, y + 1, "q"); }
  if (!p.side) arm(0);
  arm(1);
  if (p.drum || p.hung) kStroke(g, [neck[0] - 3, neck[1]], [hip[0] + 3, hip[1] - 2], "R", p.drum ? 2 : 1); // the strap, over the shoulder
  if (p.box) { // a flat box from hand to hand: its lid, its side, its dark foot
    const [a, b] = hands;
    for (const [dy, ch] of [[-2, "q"], [-1, "S"], [0, "S"], [1, "Q"], [2, "q"]]) kStroke(g, [a[0] + 1, a[1] + dy], [b[0] - 1, b[1] + dy], ch, 1);
    for (const [x, y] of [a, b]) kStroke(g, [x, y - 2], [x, y + 2], "q", 1);
    for (const h of hands) kRect(g, h[0] - 1, h[0], h[1] - 1, h[1] + 1, o.skin);
  }
  if (p.sticks) for (const [i, h] of hands.entries()) { kStroke(g, h, at(p.sticks[i]), "n", 1); kRect(g, h[0] - 1, h[0], h[1] - 1, h[1], o.skin); }
  if (o.fan && (p.jug == null || p.jug !== (o.fanAt ?? 1))) { // a palm fan on its short handle; turned down while the hands meet before the face
    const at1 = o.fanAt ?? 1, [x, y] = hands[at1], d = p.close || p.carry ? -1 : 1;
    kStroke(g, [x, y - d], [x, y - 3 * d], "N", 1);
    for (const [dy, w] of [[4, 1], [5, 2], [6, 3], [7, 3], [8, 2]]) { hl(g, x - w, x + w, y - d * dy, "F"); px(g, x - w, y - d * dy, "N"); px(g, x + w, y - d * dy, "N"); }
    for (let dy = 4; dy <= 8; dy++) px(g, x, y - d * dy, "N");
  }
  if (p.jug != null) { // a clay jug, held at its side
    const [x, y] = hands[p.jug];
    kRect(g, x - 2, x + 2, y - 5, y - 1, "j"); hl(g, x - 1, x + 1, y, "J"); kRect(g, x - 1, x, y - 7, y - 6, "j"); hl(g, x - 2, x + 1, y - 8, "J"); kRect(g, x + 2, x + 2, y - 5, y - 1, "J"); px(g, x + 1, y - 7, "J");
    kRect(g, x - 1, x, y, y + 1, o.skin);
  }
  if (p.ladle) { // grey, its bowl full; in the pot only the handle shows
    const to = at(p.ladle); kStroke(g, hands[1], to, "z", 1);
    if (!p.inPot) { kRect(g, to[0] - 1, to[0] + 2, to[1], to[1] + 1, "z"); hl(g, to[0] - 1, to[0] + 2, to[1], "f"); }
  }
  if (p.spoon) { // wood: a thin handle and a small oval bowl
    const to = at(p.spoon); kStroke(g, hands[1], to, "Q", 1);
    if (!p.inPot) { const [x, y] = to; hl(g, x, x + 1, y - 1, "Q"); hl(g, x - 1, x + 2, y, "Q"); hl(g, x, x + 1, y, "f"); hl(g, x, x + 1, y + 1, "Q"); }
  }
  if (p.plate != null) {
    const h = hands[p.plate ? 1 : 0], x = h[0], y = h[1] - 2;
    hl(g, x - 3, x + 4, y + 1, "n"); hl(g, x - 2, x + 3, y + 2, "E"); if (p.plate) hl(g, x - 1, x + 2, y, "f"), hl(g, x, x + 1, y - 1, "f");
  }
  if (o.cold && o.woman) {
    const half = o.kid ? 4 : 6;
    for (let i = 0; i < 6; i++) { const w = i < 2 ? half : half - (i - 1) * (o.kid ? 1 : 1.5); hl(g, Math.round(neck[0] - w), Math.round(neck[0] + w), neck[1] + 1 + i, "N"); px(g, Math.round(neck[0] - w), neck[1] + 1 + i, "F"); px(g, Math.round(neck[0] + w), neck[1] + 1 + i, "F"); }
  }
  if (p.kid) kafBaby(g, o, p.kid, wd);
  if (o.cape) { // a clear cape: its edges, a hood and a few glints, the clothes seen through
    const y0 = neck[1] + 1, y1 = Math.min(KG - 2, hip[1] + Math.round(3 * k));
    kStroke(g, [neck[0] - 3, y0], [hip[0] - 7, y1], "c", 1); kStroke(g, [neck[0] + 3, y0], [hip[0] + 7, y1], "c", 1); hl(g, hip[0] - 7, hip[0] + 7, y1, "c");
    for (let y = y0 + 2; y < y1; y += 3) for (let x = hip[0] - 4 + (y % 2); x <= hip[0] + 4; x += 4) px(g, x, y, "c");
    hl(g, hx - r, hx + r, hy - r - 1, "c"); for (let y = hy - r; y <= hy + r; y++) { px(g, hx - r - 1, y, "c"); if (!p.side) px(g, hx + r + 1, y, "c"); }
  }
  return out(g);
}
// The child on its mother's hip (the side of her that faces the pots): her arm round it.
function kafBaby(g, o, what, wd) {
  const b = o.baby, x = KC - 7, y = KG - 14, top = o.cold ? "V" : b.top;
  kRect(g, x - 2, x + 2, y + 3, y + 7, top); kStroke(g, [x + 1, y + 8], [x + 4, y + 10], b.skin); kStroke(g, [x - 1, y + 8], [x - 2, y + 11], b.skin);
  kRect(g, x - 2, x + 2, y - 2, y + 2, b.skin); hl(g, x - 2, x + 2, y - 3, b.hair); hl(g, x - 3, x + 3, y - 2, b.hair); px(g, x + 3, y - 1, b.hair);
  if (what === "round") { for (const [e, i] of [[x - 2, 1], [x + 1, 0]]) { kRect(g, e, e + 1, y - 1, y, "n"); px(g, e + i, y, "K"); } kRect(g, x - 1, x, y + 1, y + 2, "K"); }
  else { px(g, x - 1, y, "K"); px(g, x + 1, y, "K"); hl(g, x - 1, x, y + 2, "m"); }
  if (o.snow) { px(g, x, y + 1, "n"); hl(g, x - 2, x + 2, y - 4, "n"); }
  if (o.cape) { hl(g, x - 2, x + 2, y - 4, "c"); for (let dy = -3; dy <= 8; dy++) px(g, x - 3, y + dy, "c"); for (let dy = -3; dy <= 2; dy++) px(g, x + 3, y + dy, "c"); hl(g, x - 3, x + 2, y + 9, "c"); px(g, x - 1, y + 5, "c"); px(g, x + 1, y + 7, "c"); }
  if (wd) hl(g, x + 3, x + 5, y - 3, b.hair);
  if (what === "point") { kStroke(g, [x - 2, y + 4], [x - 8, y - 2], top, 1); kStroke(g, [x - 6, y], [x - 9, y - 3], b.skin, 2); }
  else if (what === "clap") kRect(g, x - 1, x + 1, y + 3, y + 5, b.skin);
  else kStroke(g, [x - 2, y + 4], [x - 3, y + 6], b.skin);
  kStroke(g, [KC - 3, KG - 13], [x - 1, KG - 7], o.cold ? o.warm : o.top, 1); kStroke(g, [x - 1, KG - 7], [x + 1, KG - 7], o.skin);
}
// The weather's sheets: W wind, C cold, S snow, R rain cape, H straw hat, F a hand fan.
const VARIANTS = ["", "W", "C", "CW", "S", "CS", "R", "CR", "RW", "CRW", "H", "HW", "F", "FW", "FH", "FHW"];
const optionsOf = (who, v) => ({ ...FOLK[who], wind: v.includes("W"), cold: v.includes("C"), snow: v.includes("S"), cape: v.includes("R"), hat: v.includes("H"), fan: v.includes("F") });
const KAF_SHEETS = {}, KAF_ART = {};
for (const who of Object.keys(FIG_POSES)) {
  for (const v of VARIANTS) {
    let made = null;
    const def = {
      pal: KAF_PAL,
      get frames() {
        const o = optionsOf(who, v);
        return made || (made = FIG_POSES[who].map((n) => kafFigure(o, KAF_POSE[n])));
      },
    };
    KAF_SHEETS[who + v] = lazyArt({ sheet: def });
    if (!v) KAF_ART[who] = def;
  }
}
const sheetOf = (who, v) => KAF_SHEETS[who + v]().sheet;
// The drum lying on its side on a low stand, its skin at the right end: 0 under a cloth, 1 to 3 the
// cloth drawn back, 4 folded on the left end; 5 bare.
function kafDrum(state, snow) {
  const g = grid(24, 12);
  kRect(g, 2, 19, 3, 9, "Q"); hl(g, 2, 19, 3, "S"); hl(g, 2, 19, 9, "q"); for (const x of [6, 14]) kRect(g, x, x, 3, 9, "q"); kRect(g, 1, 1, 4, 8, "q");
  kRect(g, 16, 22, 3, 9, "C"); hl(g, 17, 21, 2, "C"); hl(g, 17, 21, 10, "C"); kRect(g, 16, 16, 3, 9, "q");
  kStroke(g, [5, 9], [3, 11], "q", 1); kStroke(g, [15, 9], [17, 11], "q", 1); hl(g, 4, 16, 10, "q");
  if (state < 4) {
    const r = [23, 18, 13, 9][state];
    kRect(g, 0, r, 2, 4, "C"); hl(g, 1, r - 1, 1, "W"); for (let x = 0; x <= r; x++) kRect(g, x, x, 4, 5 + (x % 5 < 3 ? 2 + (state ? 0 : 1) : 0), x % 5 === 0 ? "F" : "C");
  } else if (state === 4) { kRect(g, 1, 8, 1, 2, "C"); hl(g, 1, 8, 0, "W"); hl(g, 1, 8, 2, "F"); }
  if (snow) hl(g, state < 4 ? 3 : 10, 17, state < 4 ? 0 : 2, "n");
  return out(g);
}
// The stall: a table with a cloth, a pile of plates and three pots, hip high. The two at the ends are
// open (the big one the ladle goes into, the other the spoon), the middle one keeps its lid.
function kafTable(snow) {
  const g = grid(46, 17);
  kRect(g, 0, 45, 7, 8, "Q"); kRect(g, 1, 44, 9, 14, "W"); for (let x = 1; x <= 44; x += 4) kRect(g, x, x + 1, 9, 14, "V"); hl(g, 1, 44, 14, "W");
  for (const x of [3, 41]) kRect(g, x, x + 1, 15, 16, "q");
  for (let i = 0; i < 3; i++) hl(g, 1, 7, 6 - i * 2, "n"), hl(g, 2, 6, 5 - i * 2, "E");
  for (const [i, x] of [10, 22, 34].entries()) {
    kRect(g, x, x + 9, 2, 6, "E"); kRect(g, x + 8, x + 9, 2, 6, "z"); hl(g, x - 1, x + 10, 4, "z");
    if (i === 1) { hl(g, x, x + 9, 2, "z"); hl(g, x + 1, x + 8, 1, "E"); hl(g, x + 4, x + 5, 0, "K"); if (snow) hl(g, x + 1, x + 8, 0, "n"), hl(g, x + 1, x + 8, 1, "n"); }
    else { hl(g, x, x + 9, 1, "z"); hl(g, x + 1, x + 8, 2, "f"); hl(g, x, x + 9, 3, "n"); if (snow) hl(g, x, x + 1, 1, "n"), hl(g, x + 8, x + 9, 1, "n"); }
  }
  return out(g);
}
// The boy's wooden block on its small stand.
function kafBlock(snow) {
  const g = grid(12, 8);
  kRect(g, 1, 10, 0, 2, "Q"); hl(g, 1, 10, 0, "S"); hl(g, 3, 8, 1, "q");
  kStroke(g, [3, 3], [1, 7], "q", 1); kStroke(g, [8, 3], [10, 7], "q", 1); hl(g, 3, 8, 5, "q");
  if (snow) hl(g, 2, 9, 0, "n");
  return out(g);
}
function kafChair() {
  const g = grid(9, 16);
  kRect(g, 7, 8, 0, 15, "Q"); hl(g, 6, 8, 1, "Q"); hl(g, 6, 8, 4, "q"); kRect(g, 0, 8, 9, 10, "Q"); hl(g, 0, 8, 10, "q"); kRect(g, 0, 1, 11, 15, "q");
  return out(g);
}
const NOTE = ["...YY", "...Y.Y", "...Y..", ".YYY..", "YYYY..", ".YY..."].map((r) => r.padEnd(6, "."));
const kart = (frames) => ({ frames, pal: KAF_PAL });
const THINGS = {
  drum: kart([0, 1, 2, 3, 4, 5].map((s) => kafDrum(s, false))), drumSnow: kart([0, 1, 2, 3, 4, 5].map((s) => kafDrum(s, true))),
  table: kart([kafTable(false), kafTable(true)]), block: kart([kafBlock(false), kafBlock(true)]), chair: kart([kafChair()]), note: kart([out(NOTE.map((r) => [...r]))]),
};
const kafThings = lazyArt(THINGS);
Object.assign(KAF_ART, THINGS);

// ---- the story's choices (pure; the unit tests check it)
// The scenes of each part of the day: 0 the small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 night.
const KAF_TABLE = [["hush"], ["hush"], ["parade"], ["moringue", "taste"], ["gather", "kabar"], ["kabar"]];
const SCENES = ["hush", "parade", "moringue", "taste", "gather", "kabar"];
const sceneOf = (ctx) => KAF_TABLE[cell(ctx)].filter((s) => s !== "moringue" || ctx.family !== "storm");
// cellPlan(ctx, st) → this sequence's scene and the weather's choices.
function cellPlan(ctx, st = {}) {
  const c = cell(ctx), list = sceneOf(ctx);
  const scene = c === 4 ? (st.gathered ? "kabar" : "gather") : c === 3 ? list[(st.n3 || 0) % list.length] : list[0];
  const wet = ctx.family === "rain" || ctx.family === "storm", hot = ctx.band === "hot";
  return {
    cell: c, scene, wet, storm: ctx.family === "storm", windy: windOf(ctx) >= 2, snow: ctx.family === "snow", cold: ctx.band === "freezing",
    fog: ctx.family === "fog", hot, hats: hot && c >= 1 && c <= 3, lit: lampsLit(ctx) && scene !== "hush", second: scene === "kabar" && (st.kabar || 0) % 2 === 1,
  };
}
// The variant of a figure's sheet (cape: only in the parade; fan: one of those who fan themselves).
function variantOf(P, cape, fan) {
  const v = (fan ? "F" : "") + (P.cold ? "C" : "") + (P.snow ? "S" : cape && P.wet ? "R" : P.hats && !(cape && P.wet) ? "H" : "") + (P.windy ? "W" : "");
  return VARIANTS.includes(v) ? v : v.replace("W", "");
}
// Who stands where on a card w px wide: { who: [px from the middle, px above the card's edge] }; the
// near side open, the far side higher. From 260 px all of them; from 200 six; under it null.
const RING_FULL = { drummer: [-136, 6], boy: [-108, 14], shaker: [-76, 24], mother: [-42, 26], singer: [0, 2], youthw: [42, 26], girl: [74, 24], youthm: [106, 20], grandpa: [138, 4] };
const RING_SMALL = { drummer: [-70, 6], shaker: [-46, 24], singer: [-6, 2], girl: [30, 24], mother: [62, 20], grandpa: [72, 0] };
function ringPlaces(w, close) {
  if (w < 200) return null;
  const small = w < 260, list = small ? RING_SMALL : RING_FULL;
  const f = (small ? Math.min(1, (w - 40) / 180) : Math.min(1.04, (w - 44) / 300)) * (close ? 0.88 : 1);
  return Object.fromEntries(Object.entries(list).map(([k, [x, lift]]) => [k, [Math.round(x * f), lift]]));
}

// ---- what stands on the card: the open ground, the two posts with their string of bulbs, the canvas
const PLACE_H = 112;
const kafBar = (x, y, w, h, c, k = "") => `<div${k ? ` data-kaf="${k}"` : ""} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(w)}px;height:${h}px;background:${c}"></div>`;
function drawPlace(run, box) {
  const s = box.data.s, w = box.w, base = box.h - 2, lean = s.windy ? 12 : 0;
  let h = `<div data-kaf="ground" style="position:absolute;left:8px;top:${base - 31}px;width:${w - 16}px;height:31px;background:rgba(206,166,108,.62);border-radius:44px 44px 0 0/31px 31px 0 0"></div>`;
  for (const x of [1, w - 6]) h += kafBar(x, base - 100, 5, 100, "#6e4724", "post") + (s.snow ? kafBar(x - 1, base - 104, 7, 5, "#eef4fa", "snow") : "");
  const N = 16, at = (i) => { const t = i / N, sag = Math.sin(Math.PI * t); return [6 + (w - 12) * t + lean * sag, base - 96 + 12 * sag]; };
  for (let i = 0; i < N; i++) {
    const [x0, y0] = at(i), [x1, y1] = at(i + 1);
    h += `<div style="position:absolute;left:${x0}px;top:${y0}px;width:${Math.hypot(x1 - x0, y1 - y0) + 1}px;height:1px;background:#3a3a44;transform-origin:0 0;transform:rotate(${Math.atan2(y1 - y0, x1 - x0)}rad)"></div>`;
  }
  for (let i = 1; i < N; i += 2) {
    const [x, y] = at(i);
    if (s.lit) h += steadyGlowHtml(s.fog ? 36 : 20, Math.round(x + lean / 3), Math.round(y + 6), { opacity: 0.9, bg: s.fog ? "radial-gradient(closest-side,rgba(255,214,130,.85),rgba(255,214,130,.45) 60%,rgba(255,214,130,0))" : null });
    h += `<div style="position:absolute;left:${Math.round(x - 3)}px;top:${Math.round(y)}px;width:6px;height:10px;transform-origin:50% 0;transform:rotate(${-lean * 2.6}deg)">`
      + kafBar(1, 0, 4, 2, "#2b2b33") + `<div data-kaf="${s.lit ? "lamp-lit" : "lamp"}" style="position:absolute;left:0;top:2px;width:6px;height:7px;border-radius:3px;background:${s.lit ? "#ffd973" : "#c3c7ce"};border:1px solid #6b5430;box-sizing:border-box;${s.fog ? "filter:blur(1px);" : ""}"></div></div>`;
  }
  if (s.canvas) {
    h += kafBar(0, base - 111, w, 9, "#d9c49a", "canvas") + kafBar(0, base - 102, w, 2, "#a98f62");
    for (let x = 0; x < w - 8; x += 14) h += `<div style="position:absolute;left:${x}px;top:${base - 100}px;width:14px;height:5px;background:#d9c49a;border-radius:0 0 7px 7px"></div>`;
    for (let x = 10; s.drops && x < w - 6; x += 37) h += `<div data-kaf="drop" style="position:absolute;left:${x}px;top:${base - 94}px;width:2px;height:6px;border-radius:1px;background:#6fb0e6;opacity:0"></div>`;
    if (s.snow) h += kafBar(0, base - 112, w, 4, "#f2f7fc", "snow");
  }
  box.el.innerHTML = h;
  box.el.querySelectorAll('[data-kaf="drop"]').forEach((el, i) => run.fx(el, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(44px)", opacity: 0.2 }], { duration: 800, delay: (i * 310) % 800, iterations: Infinity }));
}
// The card for the scene: the widest with room, of those the one with the emptiest band above it.
function kafCard(run) {
  const st = run.kaf || (run.kaf = {});
  const ok = DECOR.forPass(run.owner).filter((c) => c.width >= 200 && c.room >= 100 && c.top < innerHeight - 20);
  const big = ok.filter((c) => c.width >= 260), list = big.length ? big : ok;
  const kept = list.find((c) => c.el === st.el);
  if (kept) return kept;
  const cost = (c) => { const w = Math.min(340, c.width - 4); return quietX(c, c.l + (c.width - w) / 2, w, PLACE_H, c.l + 2, c.l + c.width - 2 - w).cost; };
  return byTop(list).map((c) => ({ c, n: cost(c) })).reduce((b, x) => (!b || x.n < b.n - 0.5 ? x : b), null)?.c || null;
}
function kafPlace(run, P, card) {
  const st = run.kaf;
  const s = { lit: P.lit, fog: P.fog, snow: P.snow, windy: P.windy, canvas: P.wet || P.snow, drops: P.wet };
  let d = st.d;
  if (d && (d.dead || d.leaving || !card || st.el !== card.el)) { if (!d.dead) DECOR.retire(d); d = st.d = null; }
  if (!card) return null;
  st.el = card.el;
  if (!d) {
    d = st.d = run.decorate({
      id: "kaf-place", zone: "centre-top", at: 0.5, w: Math.round(Math.min(340, card.width - 4)), h: PLACE_H + 2, inset: 2, sink: 2,
      data: { el: card.el, s }, reach: { t: 4, r: 4 },
      pick: (cs, me) => cs.filter((x) => x.el === me.data.el), draw: (box) => drawPlace(run, box), grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
  } else if (JSON.stringify(d.data.s) !== JSON.stringify(s)) fadeFrame(run, d, s, 800, "s");
  return d;
}

// ---- figures
const FANNERS = ["youthw", "mother", "grandpa"];
const fans = (P, who) => P.hot && FANNERS.includes(who) && ["kabar", "gather", "moringue"].includes(P.scene);
function person(X, who, o = {}) {
  const { C, P, run } = X, v = variantOf(P, o.cape, fans(P, who));
  const a = C.actor(sheetOf(who, v), who, { dress: (el) => LOOKS.dress(run, el, X.look, { umbrella: null, sweat: false }) });
  a.who = who;
  a.el.dataset.v = v;
  if (P.fog && o.far) a.el.sq.style.opacity = "0.62";
  return a;
}
function pose(X, a, name, dir = a.d) {
  a.el.dataset.pose = name;
  X.C.pose(a, FIG_POSES[a.who].indexOf(name), dir);
}
// Put a figure at its place (dx from the middle, lift above the edge) and fade it in.
function put(X, a, dx, lift, name, dir = 1, fade = 500) {
  X.C.place(a, X.mid + dx, X.base - lift, dir);
  pose(X, a, name, dir);
  if (fade) fadeIn(a, fade);
  return a;
}
// Walk to (dx, lift) with the two frames of a gait, then take `end`.
async function move(X, a, dx, lift, o = {}) {
  const { C } = X, x = X.mid + dx, y = X.base - lift, gait = o.gait || WALKS;
  const dir = o.dir || (x < a.x ? -1 : 1), ms = o.ms || (Math.hypot(x - a.x, y - a.y) / (o.speed || 60)) * 1000;
  let on = true;
  const stepping = safe(async () => { for (let i = 0; on; i++) { pose(X, a, gait[i % 2], dir); if (!(await C.wait(230))) return; } });
  const ok = await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, x, y)], Math.max(1, ms));
  on = false;
  if (!ok) throw STOP;
  C.place(a, x, y, dir);
  pose(X, a, o.end || "stand", o.face || (o.end ? dir : 1));
  await stepping;
}
const pause = async (X, ms) => { await $(X.C.wait(ms)); };
const vanish = (X, list, ms = 600) => all(list.map((a) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms)));
const all = async (list) => { if ((await Promise.all(list)).some((v) => v === false)) throw STOP; };
// Come in at an end of the card (side -1 the left, 1 the right): fade in standing there.
function enter(X, a, side, name, lift = 0) {
  X.C.place(a, X.mid + side * X.end, X.base - lift, -side);
  pose(X, a, name, -side);
  a.el.style.opacity = "";
  fadeIn(a, 450);
}
// A thing on the stage (drum, table, chair, jug), standing on the ground at (dx, lift).
function thing(X, key, dx, lift, f = 0, fade = 500) {
  const sp = X.T[key], a = X.C.actor(sp, key);
  X.C.place(a, X.mid + dx, X.base - lift, 1);
  X.C.pose(a, f, 1);
  if (fade) fadeIn(a, fade);
  return a;
}
function note(X, a, i = 0) {
  rise(X.run, X.run.stage, X.T.note, a.x + (i % 2 ? 8 : -6), a.y - a.h + 8, { up: 24, dx: (i % 2 ? 1 : -1) * 7, ms: 1400, clear: true });
}
// Breath in the cold: a puff of 10 × 6 px with a blue-grey edge at the mouth.
function puffOut(X, a) {
  if (!X.P.cold || !shown(a.el)) return;
  const p = document.createElement("div"), x = a.w / 2 + 4, y = a.h - (FOLK[a.who].kid ? 30 : a.who === "drummer" ? 30 : 36);
  p.dataset.kafBreath = "";
  p.style.cssText = "position:absolute;left:0;top:0;width:11px;height:7px;border-radius:50%;background:radial-gradient(closest-side,#fff 30%,rgba(160,182,204,.95) 70%,rgba(130,154,180,0));opacity:0";
  a.el.fl.appendChild(p);
  X.run.fx(p, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.7 }, { transform: `translate(${x + 9}px,${y - 4}px)`, opacity: 0 }], { duration: 1100, fill: "both" })
    .finished.then(() => p.remove(), () => p.remove());
}
// What each of the ring does at a beat i: resting (the line is sung to them) or answering. The players
// answer by playing, the others clap, the grandfather on his chair; a fan stays in its hand.
function ringBeat(X, R, i, answer) {
  for (const [who, a] of Object.entries(R)) {
    if (a.busy || a.jug) continue;
    const fan = fans(X.P, who), two = i % 2;
    if (who === "drummer") pose(X, a, two ? "beatA" : "beatB", 1);
    else if (who === "shaker") pose(X, a, two ? "boxA" : "boxB", 1);
    else if (who === "boy") pose(X, a, two ? "stickA" : "stickB", 1);
    else if (who === "singer") { if (answer) pose(X, a, two ? "clapA" : "clapB", 1); }
    else if (who === "grandpa") pose(X, a, answer ? (two ? "sitClapA" : "sitClapB") : fan ? (two ? "sitFan" : "sitFan2") : "sit", -1);
    else if (who === "mother") pose(X, a, answer ? (two ? "momClap" : "momClap2") : fan ? (two ? "momFanA" : "momFanB") : "mom", 1);
    else pose(X, a, answer ? (two ? "clapA" : "clapB") : fan ? (two ? "fanA" : "fanB") : "stand", 1);
    if (answer && i % 4 === 0) puffOut(X, a);
  }
}
// ms of beats, one every `every`; tick(i) may add to it.
async function beats(X, R, ms, every, answer, tick) {
  for (let t = 0, i = 0; t < ms; t += every, i++) {
    ringBeat(X, R, i, answer);
    if (tick) tick(i);
    await pause(X, every);
  }
}
const answerNotes = (X, R) => { const list = Object.values(R); return (i) => { for (let j = i % 3; j < list.length; j += 3) note(X, list[j], i + j); }; };
// How each of the ring is when nothing happens: what is theirs is in their hands.
const restPose = (who) => ({ grandpa: "sit", mother: "mom", drummer: "drum", shaker: "boxA", boy: "stickA" })[who] || "stand";
// The boy's block on its stand, before him.
const block = (X, fade) => (X.places.boy ? thing(X, "block", X.places.boy[0], X.places.boy[1] - 1, X.P.snow ? 1 : 0, fade) : null);
// The ring as it stands: the chair, each at their place, the drum before the drummer (his hands over it).
function standRing(X, fade = 600) {
  const R = {}, at = X.places;
  if (at.grandpa) X.chair = thing(X, "chair", at.grandpa[0] + 6, at.grandpa[1], 0, fade);
  const order = Object.keys(at).sort((a, b) => at[b][1] - at[a][1]);
  for (const who of order) {
    const a = (R[who] = person(X, who, { far: at[who][1] > 10 }));
    put(X, a, at[who][0], at[who][1], restPose(who), who === "grandpa" ? -1 : 1, fade);
  }
  X.block = block(X, fade);
  X.drum = thing(X, X.P.snow ? "drumSnow" : "drum", at.drummer[0] - 6, 2, 5, fade);
  R.drummer.el.parentNode.appendChild(R.drummer.el);
  return R;
}
// A clay jug goes round in the heat: from one hand to the next (the two hands meet), and each drinks.
const ROUND = [["youthw", "jugWR", "girl", "rchGL", "jugGL"], ["girl", "jugGR", "youthm", "rchYL", "jugYL"], ["youthm", "jugYR", "grandpa", "rchS", "jugS"],
  ["grandpa", "jugS", "youthm", "rchYR", "jugYR"]];
const jugRing = (X, R) => X.P.hot && ROUND.every(([who]) => R[who]);
async function jugRound(X, R) {
  if (!jugRing(X, R)) return;
  const face = (who) => (who === "grandpa" ? -1 : 1);
  R.youthw.jug = true;
  await pause(X, 600);
  for (const [fw, give, tw, reach, take] of ROUND) {
    const from = R[fw], to = R[tw];
    to.jug = true;
    pose(X, from, give, face(fw));
    pose(X, to, reach, face(tw));
    await pause(X, 600);
    pose(X, from, restPose(fw), face(fw));
    pose(X, to, take, face(tw));
    from.jug = false;
    await pause(X, 300);
    pose(X, to, tw === "grandpa" ? "sipS" : "drink", face(tw));
    await pause(X, 700);
    pose(X, to, take, face(tw));
    await pause(X, 200);
  }
}

// ---- hush: before the day, the singer alone, a hand on the covered drum
async function hush(X) {
  const snow = X.P.snow ? "drumSnow" : "drum", drum = thing(X, snow, 14, 0, 0);
  const s = person(X, "singer");
  await pause(X, 700);
  enter(X, s, -1, "stand");
  const spot = -24;
  await move(X, s, spot, 0, { speed: Math.max(45, (X.end + spot) / 3.5), end: "stand", dir: 1 });
  await pause(X, 600);
  pose(X, s, "bowed", 1);
  await pause(X, 5000);
  for (const [f, name] of [[1, "reach1"], [2, "reach2"], [3, "reach3"], [4, "reach3"]]) {
    pose(X, s, name, 1);
    X.C.pose(drum, f, 1);
    await pause(X, 600);
  }
  pose(X, s, "stand", 1);
  await pause(X, 2200);
  await vanish(X, [s, drum]);
}
// ---- gather: the bulbs come on, the drummer strikes twice, the ring closes round
async function gather(X) {
  const { P } = X, at = X.places;
  const drum = thing(X, P.snow ? "drumSnow" : "drum", at.drummer[0] - 6, 2, 5), stand = block(X, 500);
  await pause(X, 1500);
  if (X.d) fadeFrame(X.run, X.d, { ...X.d.data.s, lit: true }, 2500, "s");
  await pause(X, 800);
  const d = person(X, "drummer");
  enter(X, d, -1, "stand");
  d.el.parentNode.insertBefore(d.el, drum.el); // he comes round behind the drum
  await move(X, d, at.drummer[0], at.drummer[1], { speed: 50, end: "drum", dir: 1 });
  d.el.parentNode.appendChild(d.el);
  for (const n of ["beatA", "beatB"]) { await pause(X, 700); pose(X, d, n, 1); note(X, d, 1); await pause(X, 500); pose(X, d, "drum", 1); }
  const R = { drummer: d };
  const speed = Math.max(36, X.end / 4.5);
  const wave = async (side) => {
    const list = Object.keys(at).filter((w) => w !== "drummer" && (side < 0 ? at[w][0] <= 0 : at[w][0] > 0))
      .sort((a, b) => side * (at[a][0] - at[b][0])); // bound farthest first
    const walking = [];
    for (const who of list) {
      const a = (R[who] = person(X, who, { far: at[who][1] > 10 }));
      const [dx, lift] = at[who];
      if (who === "grandpa") {
        const chair = thing(X, "chair", side * X.end - 14, 0, 0, 450);
        enter(X, a, side, "carryA");
        a.el.parentNode.appendChild(a.el);
        const to = dx + 6, ms = (Math.hypot(X.end - dx, lift) / speed) * 1000 * 1.25;
        walking.push(safe(async () => {
          await all([X.C.move(chair.el, [X.C.at(chair, chair.x, chair.y - 14), X.C.at(chair, X.mid + dx - side * 14, X.base - lift - 14)], ms),
            move(X, a, dx, lift, { ms, gait: ["carryA", "carryB"], end: "carryA" })]);
          X.C.place(chair, X.mid + dx - side * 14, X.base - lift - 14, 1);
          chair.el.parentNode.insertBefore(chair.el, a.el);
          await all([X.C.move(chair.el, [X.C.at(chair, chair.x, chair.y), X.C.at(chair, X.mid + to, X.base - lift)], 500)]);
          X.C.place(chair, X.mid + to, X.base - lift, 1);
          pose(X, a, "sit", -1);
          X.chair = chair;
          return true;
        }));
      } else {
        const g = who === "mother" ? ["momWalkA", "momWalkB"] : who === "shaker" ? ["boxWalkA", "boxWalkB"] : who === "boy" ? ["stickCarryA", "stickCarryB"] : WALKS;
        // from the left they go along the far side, behind the drum, and only then down to their place
        const high = side < 0 ? 30 : 0;
        enter(X, a, side, g[0], high);
        if (high) a.el.parentNode.insertBefore(a.el, drum.el);
        walking.push(safe(async () => {
          if (high) await move(X, a, Math.min(dx, at.drummer[0] + 40), high, { speed, gait: g, end: g[0], dir: 1 });
          await move(X, a, dx, lift, { speed, gait: g, end: restPose(who) });
          return true;
        }));
      }
      await pause(X, (34 / speed) * 1000);
    }
    await all(walking);
  };
  await all([safe(() => wave(-1).then(() => true)), safe(() => wave(1).then(() => true))]);
  if (stand) stand.el.parentNode.appendChild(stand.el);
  drum.el.parentNode.appendChild(drum.el);
  d.el.parentNode.appendChild(d.el);
  await beats(X, R, 4200, 650, false);
  await vanish(X, [...Object.values(R), drum, ...(stand ? [stand] : []), ...(X.chair ? [X.chair] : [])]);
}
// ---- kabar: a line, its answer, the girl and the grandfather; the second time a line from the ring
async function kabar(X) {
  const { P } = X, R = standRing(X), S = R.singer, notes = answerNotes(X, R);
  if (jugRing(X, R)) pose(X, R.youthw, "jugWR", 1);
  const jug = safe(() => jugRound(X, R));
  await pause(X, 900);
  const line = (who, ms) => beats(X, R, ms, 650, false, (i) => { pose(X, who, i % 4 < 2 ? "sing" : "sing2", 1); note(X, who, i); });
  await line(S, 5200);
  await beats(X, R, 4800, 420, true, notes);
  await line(S, 2600);
  await beats(X, R, 3400, 260, true, notes);
  pose(X, S, "stand", 1);
  // the girl comes into the middle
  const g = R.girl, gp = R.grandpa, home = X.places;
  if (g && gp) {
    g.busy = true;
    g.el.parentNode.appendChild(g.el); // nearer to us than all of them: in front
    const small = !home.youthw, spot = small ? 24 : 44, lead = small ? 44 : 82;
    const haze = g.el.sq.style.opacity;
    g.el.sq.style.opacity = ""; // in front of everybody, so clear in a fog too
    await all([safe(() => move(X, g, spot, 0, { ms: 1100, end: "skirtA", face: 1 }).then(() => true)),
      ...(small ? [safe(() => move(X, S, -30, home.singer[1], { ms: 1100, end: "stand", face: 1 }).then(() => true))] : [])]);
    await beats(X, R, 3000, 430, true, (i) => pose(X, g, i % 2 ? "skirtA" : "skirtB", 1));
    // she goes to him, takes his hand and draws him in
    const [gx, gl] = home.grandpa;
    await move(X, g, gx - 34, gl, { ms: 800, end: "hand", face: 1 });
    gp.busy = true;
    pose(X, gp, "led", -1);
    await pause(X, 700);
    gp.el.parentNode.appendChild(gp.el);
    g.el.parentNode.appendChild(g.el);
    await all([safe(() => move(X, gp, lead, 0, { ms: 1400, gait: ["walkLedA", "walkLedB"], end: "led", dir: -1 }).then(() => true)),
      safe(() => move(X, g, lead - 34, 0, { ms: 1400, gait: ["walkHandA", "walkHandB"], end: "hand", dir: 1 }).then(() => true))]);
    await pause(X, 250);
    for (const n of ["stepA", "stepB", "stepA"]) {
      pose(X, gp, n, 1);
      await beats(X, R, 750, 375, true, (i) => pose(X, g, i % 2 ? "clapA" : "clapB", 1));
    }
    pose(X, gp, "stand", -1);
    for (const a of Object.values(R)) { a.busy = true; if (!a.jug && !["drummer", "shaker", "boy", "mother", "grandpa"].includes(a.who)) pose(X, a, "cheer", 1); else if (a.who === "mother") pose(X, a, "momClap", 1); puffOut(X, a); }
    notes(0);
    await pause(X, 1500);
    for (const a of Object.values(R)) a.busy = false;
    g.busy = gp.busy = true;
    await all([safe(() => move(X, gp, gx, gl, { ms: 1200, end: "sit", face: -1 }).then(() => true)),
      safe(() => move(X, g, home.girl[0], home.girl[1], { ms: 1200, end: "stand", face: 1 }).then(() => true)),
      ...(small ? [safe(() => move(X, S, home.singer[0], home.singer[1], { ms: 1200, end: "stand", face: 1 }).then(() => true))] : [])]);
    g.el.sq.style.opacity = haze;
    g.busy = gp.busy = false;
  }
  if (P.second) {
    const one = R.youthw || R.shaker; // the one beside her, at the end of her arm
    pose(X, S, "point", one.x < S.x ? -1 : 1);
    await beats(X, R, 1400, 450, false);
    one.busy = true;
    await beats(X, R, 3200, 500, false, (i) => { pose(X, one, i % 4 < 2 ? "sing" : "sing2", 1); note(X, one, i); });
    pose(X, one, "stand", 1);
    one.busy = false;
    await beats(X, R, 3000, 380, true, notes);
  } else {
    await line(S, 2600);
    await beats(X, R, 3200, 300, true, notes);
  }
  await jug;
  await vanish(X, [...Object.values(R), X.drum, ...(X.block ? [X.block] : []), ...(X.chair ? [X.chair] : [])]);
}
// ---- moringue: two dancers circle each other and never touch; a half ring claps
async function moringue(X) {
  const R = standRing(X);
  if (R.singer) pose(X, R.singer, "clapB", 1);
  // the singer steps back to the far side: the middle is the dancers'
  if (R.singer) { X.C.place(R.singer, X.mid - 22, X.base - 28, 1); }
  const near = Math.min(28, X.end / 4);
  const w = person(X, "dancerw"), m = person(X, "dancerm");
  put(X, w, -near - 4, 0, "ready", 1);
  put(X, m, near + 4, 0, "ready", -1);
  const clap = { on: true };
  const ring = safe(async () => { for (let i = 0; clap.on; i++) { ringBeat(X, R, i, true); if (!(await X.C.wait(460))) return; } });
  const both = (a, b) => { pose(X, w, a, w.d); pose(X, m, b, m.d); };
  await pause(X, 900);
  both("bow", "bow");
  await pause(X, 1800);
  both("ready", "ready");
  await pause(X, 400);
  // round each other, low: one passes behind, one before
  for (let turn = 0; turn < 2; turn++) {
    const from = turn ? [near + 4, -near - 4] : [-near - 4, near + 4];
    const leg = async (a, x0, x1, lift) => {
      const C = X.C, mid = C.at(a, X.mid + (x0 + x1) / 2, X.base - lift);
      let on = true;
      const step = safe(async () => { for (let i = 0; on; i++) { pose(X, a, i % 2 ? "low1" : "low2", a.d); if (!(await C.wait(380))) return; } });
      const ok = await C.move(a.el, [C.at(a, X.mid + x0, X.base), mid, C.at(a, X.mid + x1, X.base)], 3200);
      on = false;
      if (!ok) throw STOP;
      C.place(a, X.mid + x1, X.base, a.d);
      await step;
      return true;
    };
    (turn ? w : m).el.parentNode.appendChild((turn ? w : m).el); // the nearer one in front
    await all([safe(() => leg(w, from[0], from[1], turn ? 0 : 14)), safe(() => leg(m, from[1], from[0], turn ? 14 : 0))]);
    pose(X, w, "low1", turn ? 1 : -1);
    pose(X, m, "low1", turn ? -1 : 1);
  }
  // her leg goes up; he dips and goes in under it, lower and further from us; it sweeps over him; he turns
  // on one hand out from under, and only then her foot comes down
  const slide = (a, dx, lift, dir, ms) => safe(() => X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, X.mid + dx, X.base - lift)], ms).then((ok) => ok && (X.C.place(a, X.mid + dx, X.base - lift, dir), true)));
  for (let i = 0; i < 2; i++) {
    both("low1", "low2");
    w.el.parentNode.appendChild(w.el);
    await all([slide(w, -18, 0, 1, 450), slide(m, 36, 4, -1, 450)]);
    both("kick1", "low1");
    await pause(X, 350);
    both("kickA", "dip");
    await all([slide(m, 20, 4, -1, 700)]);
    await pause(X, 300);
    both("kick2", "dip");
    await pause(X, 900);
    both("kickB", "dip");
    await pause(X, 900);
    // out from under first, then on to his hand; on a small card the grandfather sits close, so he turns only
    // when her foot is down, and need not go as far
    const roomy = !!X.places.youthw;
    await all([slide(m, roomy ? 40 : 24, 4, -1, 600)]);
    if (roomy) both("kickB", "turn");
    await pause(X, 700);
    both("back", "turn");
    await pause(X, 1100);
    both("low2", "low1");
    await all([slide(w, -near - 4, 0, 1, 600), slide(m, near + 4, 0, -1, 600)]);
  }
  both("ready", "ready");
  await pause(X, 700);
  both("bow", "bow");
  await pause(X, 1600);
  both("ready", "ready");
  await pause(X, 300);
  await all([safe(() => move(X, w, -9, 0, { ms: 700, end: "hug", dir: 1 }).then(() => true)), safe(() => move(X, m, 9, 0, { ms: 700, end: "hug", dir: -1 }).then(() => true))]);
  await pause(X, 2300);
  clap.on = false;
  await ring;
  await vanish(X, [...Object.values(R), w, m, X.drum, ...(X.block ? [X.block] : []), ...(X.chair ? [X.chair] : [])]);
}
// ---- taste: the pots, a plate for the mother, a spoon for her child
async function taste(X) {
  const { P } = X;
  const T = -40, table = thing(X, "table", T, 0, P.snow ? 1 : 0);
  const m = person(X, "mother"), c = person(X, "cook"); // the cook in front: of the table, and his spoon of the child
  put(X, c, T + 56, 0, "scoop", -1);
  await pause(X, 500);
  enter(X, m, 1, "momWalkA");
  await move(X, m, T + 100, 0, { speed: Math.max(40, (X.end - T - 100) / 2.5), gait: ["momWalkA", "momWalkB"], end: "mom", face: 1 });
  // the big pot, the one nearest him: in, up full, onto the plate
  for (let i = 0; i < 2; i++) { pose(X, c, "scoop", -1); await pause(X, 900); pose(X, c, "lift", -1); await pause(X, 600); pose(X, c, "pour", -1); await pause(X, 700); }
  pose(X, c, "serve", 1);
  await pause(X, 700);
  pose(X, m, "momTake", 1);
  await pause(X, 900);
  pose(X, c, "stand", 1);
  pose(X, m, "momPlate", 1);
  await move(X, c, T + 40, 0, { ms: 700, end: "stand", face: 1 });
  await pause(X, 500);
  pose(X, m, "momPlatePoint", 1);
  await pause(X, 2000);
  // to the other pot, at the far end of the table, and back with the spoon
  await move(X, c, T + 8, 0, { ms: 900, end: "stand", face: -1 });
  pose(X, c, "dipSpoon", -1);
  await pause(X, 1100);
  pose(X, c, "spoonUp", -1);
  await pause(X, 700);
  pose(X, m, "momPlate", 1);
  await move(X, c, T + 60, 0, { ms: 1200, gait: ["spoonWalkA", "spoonWalkB"], end: "spoon", face: 1 });
  await pause(X, 1500);
  pose(X, m, "momPlateRound", 1);
  await pause(X, 2000);
  await move(X, c, T + 40, 0, { ms: 600, end: "stand", face: 1 });
  await pause(X, 500);
  pose(X, m, "momPlatePoint", 1);
  puffOut(X, m);
  await pause(X, 2400);
  await vanish(X, [c, m, table]);
}
// ---- parade: along the card, past the grandfather at the roadside
function paradeOrder(w) {
  return w >= 200 ? ["drummer", "shaker", "youthm", "youthw", "singer", "mother", "boy", "girl"] : [];
}
const GAIT = { drummer: ["strapA", "strapB"], shaker: ["boxWalkA", "boxWalkB"], boy: ["stickWalkA", "stickWalkB"], mother: ["momWalkA", "momWalkB"] };
async function parade(X) {
  const { C } = X, end = X.end, L = end * 2;
  const speed = Math.max(28, L / 12), gx = -end + Math.min(54, L * 0.22);
  const chair = thing(X, "chair", gx + 6, 0);
  const gp = person(X, "grandpa");
  put(X, gp, gx, 0, "sit", -1);
  await pause(X, 800);
  // drummer, the box, then two by two: the second of a pair a step behind and higher up the road
  const spots = { drummer: [12, 0], shaker: [12, 1], youthm: [8, 2], youthw: [30, 2.6], singer: [8, 3.6], mother: [30, 4.2], boy: [10, 5.7] };
  const walking = [], M = {};
  let at = 0, up = false;
  for (const who of paradeOrder(2 * end + 32).filter((w) => w !== "girl")) {
    const [lift, slot] = spots[who];
    const due = (slot * 36) / speed * 1000;
    if (due > at) { await pause(X, due - at); at = due; }
    const a = (M[who] = person(X, who, { cape: true }));
    X.C.place(a, X.mid + end, X.base, -1);
    fadeIn(a, 450);
    if (lift > 20) a.el.parentNode.insertBefore(a.el, chair.el);
    else gp.el.parentNode.insertBefore(a.el, chair.el);
    walking.push(safe(async () => {
      // up from the edge to its place in the road, along it, and down to the edge again at the far end
      const g = GAIT[who] || WALKS, o = { speed, gait: g, end: g[0], dir: -1 };
      await move(X, a, end - 34, lift, o);
      await move(X, a, -end + 34, lift, o);
      await move(X, a, -end, 0, o);
      await vanish(X, [a], 450);
      return true;
    }));
    if (who === "drummer") walking.push(safe(async () => { for (let i = 0; i < 16; i++) { if (!(await C.wait(700))) return false; if (shown(a.el)) note(X, a, i); } return true; }));
    if (who === "shaker") walking.push(safe(async () => {
      // he stands, very straight, a hand on his heart, as the first of them reach him
      if (!(await C.wait(Math.max(0, ((X.end - gx - 70) / speed) * 1000)))) return false;
      pose(X, gp, "heart", 1);
      return true;
    }));
    if (up) puffOut(X, a);
    up = true;
  }
  const g = person(X, "girl", { cape: true });
  await pause(X, Math.max(0, ((6.8 * 36) / speed) * 1000 - at));
  enter(X, g, 1, "walkA");
  await move(X, g, gx + 40, 12, { speed, end: "walkA", dir: -1 });
  await move(X, g, gx + 34, 0, { ms: 600, end: "hand", dir: -1 });
  pose(X, gp, "heartOut", 1);
  await pause(X, 1700);
  await all([
    safe(() => move(X, gp, -end, 0, { speed, gait: ["walkHeartA", "walkHeartB"], end: "walkHeartA", dir: -1 }).then(() => true)),
    safe(() => move(X, g, -end + 34, 0, { speed, gait: ["walkHandA", "walkHandB"], end: "walkHandA", dir: -1 }).then(() => true)),
  ]);
  await vanish(X, [gp, g, chair]);
  await all(walking);
}
// ---- no card wide enough: two players and the girl go along the bottom of the screen
async function along(X) {
  const { C } = X, W = innerWidth, list = [["drummer", 0, ["strapA", "strapB"]], ["shaker", 46, ["boxWalkA", "boxWalkB"]], ["girl", 92, ["skirtA", "skirtB"]]];
  X.mid = W / 2;
  X.base = innerHeight - 4;
  const ms = Math.min(26000, Math.max(12000, (W + 160) * 40));
  await all(list.map(([who, back, gait], i) => safe(async () => {
    const a = person(X, who, { cape: true }), x0 = -30 - back, x1 = W + 130 - back;
    C.place(a, x0, X.base, 1);
    let on = true;
    const step = safe(async () => { for (let n = 0; on; n++) { pose(X, a, gait[n % 2], 1); if (n % 4 === i) { note(X, a, n); puffOut(X, a); } if (!(await C.wait(280))) return; } });
    const ok = await C.move(a.el, [C.at(a, x0, X.base), C.at(a, x1, X.base)], ms);
    on = false;
    await step;
    return ok;
  })));
}

const STORY = { hush, parade, moringue, taste, gather, kabar };
async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "kafDate"), P = cellPlan(ctx, D.st), card = kafCard(run);
  const d = kafPlace(run, P.scene === "gather" ? { ...P, lit: false } : P, card);
  const box = d && firstBox(d);
  if (P.scene === "gather") diaryMark(D, "gathered");
  if (P.cell === 3) diaryMark(D, "n3", (D.st.n3 || 0) + 1);
  if (P.scene === "kabar") diaryMark(D, "kabar", (D.st.kabar || 0) + 1);
  const legs = box ? [{ c: card, x0: card.l + 26, x1: card.r - 26, y: box.y + box.h - 2 }] : null;
  await castPass(run, { legs }, async (C) => {
    const X = { run, ctx, C, P, look: LOOKS.of(ctx), T: kafThings(), d };
    if (!box) return along(X);
    X.mid = box.x + box.w / 2;
    X.base = box.y + box.h - 2;
    X.end = box.w / 2 - 18;
    X.places = ringPlaces(box.w >= 256 ? Math.max(260, box.w) : box.w, P.storm);
    await STORY[P.scene](X);
  });
}

defineSeason({
  id: "fet-kaf-fr",
  name: "Fèt Kaf",
  aka: ["20 désanm", "Fête réunionnaise de la liberté"],
  since: "0.3.4",
  version: 3,
  cultures: ["france"],
  region: "La Réunion",
  date: DATE.fixed(12, 20),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: KAF_ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the string of bulbs", id: "kaf-place", min: 1 },
  },
  internals: { ART: KAF_ART, KAF_PAL, POSE: KAF_POSE, FIG_POSES, FOLK, VARIANTS, SCENES, sceneOf, cellPlan, variantOf, ringPlaces, paradeOrder, sheetFrames: (who, v) => FIG_POSES[who].map((n) => kafFigure(optionsOf(who, v), KAF_POSE[n])) },
});
} // end of the show's own code
}
