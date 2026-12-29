// Skyfolk 0.3.4, show file "ouwe-sunderklaas-nl": built from src/seasons/ouwe-sunderklaas-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "ouwe-sunderklaas-nl";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, KF, PAL, blankCost, blankFirst, breath, breather, cardLeg, cast, castPass, cell, defineSeason, fadeIn, fadeOut, follow, fr, frameHtml, grid, imgHtml, lazyArt, onCardEl, out, pen, px, rise, setFrame, snowTop, steadyGlowHtml, sway, upperCards, windOf } = K;
{ // the show's own code
// ouwe-sunderklaas-nl: Ouwe Sunderklaas on Texel, 12 December (disguised players act before a painted cloth, children first, then the masks come off) and the leftovers the day after
//
// A dark village street on a card (a house with one curtained window, a lamp
// post, at night the painted cloth of a boat and a fish bigger than the boat),
// with the players, the children and two neighbours as cast actors in front.
// 12th: sewing behind the curtain (small hours, dawn), a rolled cloth carried
// past a curious neighbour (day), the children (dusk), the play (night).
// 13th: the way home, the cloth folded, then the leftovers at a table indoors.
// No umbrellas: rain brings hoods, an awning and limp rags. Without a card
// wide enough the three walk along the bottom of the screen with the fish (on
// the 13th two walk by with a covered dish). Nobody real is drawn or aimed at.

// ---- art
const OS_PAL = {
  ...PAL, L: "#c9a063", B: "#8f6a3a", c: "#f2e7c0", C: "#cbbd8e", G: "#e9dfc9", F: "#c7b99c", P: "#7d4f6d", Z: "#33486b", Y: "#d8b23c", T: "#4f7d5a",
  h: "#a9573f", H: "#8a4332", D: "#3f5f54", W: "#ffd98a", V: "#f0bd62", q: "#5a3a2a", M: "#8f969c", m: "#c3c9ce", Q: "#e7d7b6", i: "#55699a", p: "#e79a8c", O: "#e8892f", t: "#77736e",
};
const AW = 28, AH = 30;
// poses: legs, the two hands [x, y] (left, right; facing right), head shift, what the face shows, what a hand holds
const DN = [[9, 22], [18, 22]];
const POSE = {
  w0: { lg: 0 }, w1: { lg: 1 }, w2: { lg: 2 }, w3: { lg: 1 }, jump: { lg: 4, a: [[7, 18], [20, 18]] }, stand: {},
  pullL: { a: [[18, 20], [25, 20]] }, pullR: { a: [[1, 20], [8, 20]] }, raise: { a: [[6, 13], [21, 13]] }, lift: { a: [[6, 5], [21, 5]] }, carry: { a: [[17, 20], [24, 20]] }, low: { a: [[17, 23], [24, 23]] }, stoop: { a: [[17, 26], [24, 26]] },
  sit: { lg: "sit", a: [[8, 24], [19, 24]] }, sitL: { lg: "sit", a: [[18, 23], [25, 23]] }, sitR: { lg: "sit", a: [[1, 23], [8, 23]] }, sitHold: { lg: "sit", a: [[6, 19], [21, 19]] },
  hide0: { a: [[10, 12], [16, 12]] }, hide1: { a: [[10, 12], [16, 12]], hd: -2 },
  grab: { a: [[9, 22], [17, 13]] },
  off: { bare: true, mask: true, a: [[9, 22], [19, 19]], mouth: "laugh" }, off2: { bare: true, mask: true, a: [[9, 22], [19, 18]] },
  // the one by whose feet the fish lies holds his mask up, clear of it
  offUp: { bare: true, mask: true, a: [[9, 22], [19, 15]], mouth: "laugh" },
  // fanning: the mask beside the cheek, swung up and down
  ...Object.fromEntries([7, 9, 11, 13, 15, 17].map((y, i) => [`fan${i}`, { bare: true, mask: true, a: [[9, 22], [19, y]], mouth: "laugh" }])),
  pass0: { bare: true, mask: true, a: [[9, 22], [15, 22]], mouth: "laugh" }, pass1: { bare: true, mask: true, a: [[9, 22], [11, 22]], mouth: "laugh" },
  pass2: { bare: true, mask: "l", a: [[15, 22], [18, 22]], mouth: "laugh" },
  shake0: { bare: true, mask: "l", a: [[8, 22], [23, 20]], mouth: "laugh" }, shake1: { bare: true, mask: "l", a: [[8, 22], [23, 19]] },
  home0: { bare: true, mask: true, cap: true, lg: 0, a: [[10, 21], [20, 21]] }, home1: { bare: true, mask: true, cap: true, lg: 2, a: [[10, 21], [20, 21]] },
  homeStand: { bare: true, mask: true, cap: true, a: [[10, 21], [20, 21]] }, hail: { bare: true, mask: true, cap: true, a: [[10, 21], [19, 12]], mouth: "laugh" },
  point: { a: [[9, 22], [25, 16]] }, talk: { a: [[9, 22], [19, 18]], mouth: "open" }, shrug: { a: [[5, 17], [22, 17]] }, up: { a: [[7, 9], [20, 9]], mouth: "open" },
  clap0: { a: [[14, 18], [20, 18]], mouth: "laugh" }, clap1: { a: [[16, 18], [18, 18]], mouth: "laugh" }, laugh: { a: [[13, 21], [19, 20]], mouth: "laugh" },
  reachOut: { a: [[9, 22], [23, 20]] }, reachOut1: { a: [[9, 22], [23, 19]] },
  neck: { hd: 3, a: [[8, 21], [17, 21]] }, no0: { hd: -1, a: [[9, 22], [18, 22]] }, no1: { hd: 1, a: [[9, 22], [18, 22]] },
  fold0: { a: [[18, 19], [22, 19]] }, fold1: { a: [[18, 17], [22, 17]] },
  dish0: { lg: 0, a: [[16, 20], [21, 20]] }, dish1: { lg: 2, a: [[16, 20], [21, 20]] }, dishStand: { a: [[16, 20], [21, 20]] },
  roll0: { lg: 0, roll: "on", a: [[9, 22], [19, 15]] }, roll1: { lg: 2, roll: "on", a: [[9, 22], [19, 15]] }, rollStand: { roll: "on", a: [[9, 22], [19, 15]] },
  rollAway: { roll: "back", a: [[9, 22], [13, 15]], hd: -1 }, rollNo: { roll: "back", a: [[9, 22], [13, 15]], hd: 1 },
  table: { lg: "table", a: [[9, 23], [19, 23]] }, eat: { lg: "table", a: [[9, 23], [17, 15]], mouth: "open" }, wave0: { lg: "table", a: [[9, 23], [22, 9]], mouth: "laugh" }, wave1: { lg: "table", a: [[9, 23], [25, 8]], mouth: "laugh" },
  give: { lg: "table", a: [[9, 23], [25, 17]], mouth: "laugh" }, giveUp: { lg: "table", a: [[9, 23], [26, 11]], mouth: "laugh" }, glad: { lg: "table", a: [[10, 23], [18, 23]], mouth: "laugh" },
  chair: { lg: "chair", a: [[12, 23], [18, 22]] }, chairEat: { lg: "chair", a: [[12, 23], [17, 15]], mouth: "open" }, chairGlad: { lg: "chair", a: [[12, 23], [19, 21]], mouth: "laugh" },
  setDown: { a: [[21, 19], [26, 20]] }, chairTake: { lg: "chair", a: [[12, 23], [19, 9]], mouth: "laugh" }, chairOn: { lg: "chair", a: [[8, 9], [19, 9]], mouth: "laugh" },
};
const POSES = Object.keys(POSE);
const F = Object.fromEntries(POSES.map((n, i) => [n, i]));
// who: the costume, the hair, the coat, the legs
const WHO = {
  box: { kind: "box", hair: "a", coat: "T", leg: "k" }, striped: { kind: "striped", hair: "y", coat: "u", leg: "k" }, old: { kind: "old", hair: "M", coat: "w", leg: "n" },
  woman: { kind: "plain", hair: "b", coat: "P", leg: "q", scarf: "y", long: true, skirt: true }, man: { kind: "plain", hair: "a", coat: "Z", leg: "k", scarf: "r", cap: "t" },
  pa: { kind: "plain", hair: "a", coat: "T", leg: "Z" }, pb: { kind: "plain", hair: "y", coat: "r", leg: "k", long: true }, pc: { kind: "plain", hair: "M", coat: "B", leg: "q" },
};
const HAND_MASK = {
  box: [".www.", "wkwkw", "wwwww", "wrkrw", ".rrr."], striped: ["GGGG.", "GkGk.", "GGGpp", "GGGp.", "GFFG."], old: [".GGG.", "GkGkG", "GGGGG", "GFFFG", ".GGG."],
};
// the same three, as big as they are held
const HELD_MASK = {
  box: [".nnnnn.", "nknnnkn", "nknnnkn", "nnrrrnn", "nrkkkrn", "nnrrrnn", ".nnnnn."],
  striped: [".GGGGG.", "GkkGkkG", "GkkGkkG", "GGGpppG", "GGGpppp", "GGGGGGG", ".GFFFG."],
  old: [".GGGGG.", "GGGGGGG", "GkkGkkG", "GGGFGGG", "GGGFGGG", "GGFFFGG", ".GGGGG."],
};
const lineOn = (P, x0, y0, x1, y1, ch) => {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let j = 0; j <= n; j++) { const x = Math.round(x0 + ((x1 - x0) * j) / n), y = Math.round(y0 + ((y1 - y0) * j) / n); P(x, y, ch); P(x, y + 1, ch); }
};
const stampOn = (P, rows, x, y) => rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") P(x + i, y + j, c); }));
// wx: "dry", "wet" (limp rags, dark spots on the box), "wind" (blown forward), "windB" (blown back: the same wind
// on a figure that faces the other way), "rain" (hooded coats), "hot" (shirts)
function adult(who, wx, pose) {
  const w = WHO[who], q = POSE[pose], g = grid(AW, AH), [P, H] = pen(g);
  const lg = q.lg === undefined ? -1 : q.lg, low = lg === "sit" ? 5 : lg === "chair" ? 2 : 0;
  const kind = w.kind, blow = wx === "wind" ? 1 : wx === "windB" ? -1 : 0, masked = kind !== "plain" && !q.bare;
  const coat = wx === "rain" && kind === "plain" ? (who === "woman" ? "Y" : "T") : wx === "hot" && kind === "plain" ? (who === "woman" ? "n" : "v") : w.coat;
  const hood = wx === "rain" && kind === "plain";
  const Y = (y) => y + low, HL = (x0, x1, y, ch) => H(x0, x1, Y(y), ch), PL = (x, y, ch) => P(x, Y(y), ch);
  // legs
  if (lg === "sit") { for (const y of [27, 28]) H(13, 21, y, kind === "old" ? "n" : kind === "striped" ? "u" : w.leg); H(22, 23, 27, "k"); H(22, 23, 28, "k"); H(22, 23, 29, "k"); }
  else if (lg === "chair") { H(12, 19, 26, w.leg); H(12, 19, 27, w.leg); for (let y = 28; y < 29; y++) H(18, 19, y, w.leg); H(18, 21, 29, "k"); }
  else if (lg !== "table") {
    const off = lg === 0 ? [-1, 1] : lg === 2 ? [1, -1] : lg === 4 ? [-2, 2] : [0, 0];
    for (const [x, o] of [[11, off[0]], [15, off[1]]]) {
      for (let y = 24; y < 29; y++) { const s = Math.round((o * (y - 23)) / 3); H(x + s, x + 1 + s, y, w.leg); }
      H(x + o * 2, x + 2 + o * 2, 29, "k");
    }
  }
  // the body
  if (kind === "box") {
    for (let y = 16; y <= 25; y++) HL(7, 20, y, "L");
    HL(7, 20, 16, "c"); HL(7, 20, 25, "B"); for (let y = 16; y <= 25; y++) { PL(7, y, "B"); PL(20, y, "B"); }
    for (const [x, y, c] of [[9, 18, "r"], [16, 17, "u"], [12, 21, "e"], [17, 22, "r"], [9, 23, "u"], [14, 18, "Y"], [15, 23, "Y"]]) { const k = wx === "wet" ? "q" : c; PL(x, y, k); PL(x + 1, y, k); PL(x, y + 1, k); PL(x + 1, y + 1, k); }
    if (wx === "wet") for (const [x, y] of [[11, 17], [18, 20], [10, 21], [13, 24], [18, 24]]) { PL(x, y, "B"); PL(x + 1, y, "B"); }
    HL(8, 9, 18, "k"); HL(18, 19, 18, "k");
  } else if (kind === "striped") {
    const end = lg === "sit" ? 23 : 28;
    for (let y = 16; y <= end; y++) {
      const half = 4 + Math.min(3, Math.floor((y - 16) / 3)), flare = blow ? Math.floor((y - 16) / 2) + (lg === "sit" && y > 18 ? 2 : 0) : 0;
      for (let x = 13 - half - (blow < 0 ? flare : 0); x <= 14 + half + (blow > 0 ? flare : 0); x++) PL(x, y, ((x + 40 - blow * Math.floor((y - 16) / 3)) >> 1) % 2 ? "i" : "w");
    }
  } else if (kind === "old") {
    for (let y = 16; y <= 22; y++) HL(10, 17, y, "w");
    if (lg !== "sit" && lg !== "table") {
      const off = lg === 0 ? -1 : lg === 2 || lg === 4 ? 1 : 0;
      H(8, 19, 22, "n");
      for (let y = 23; y <= 28; y++) { const o = y > 24 ? off : 0; H(7 + (lg === 4 ? -o : o), 11 + (lg === 4 ? -o : o), y, "n"); H(15 + (lg === 4 ? o : -o), 19 + (lg === 4 ? o : -o), y, "n"); for (let x = 12; x <= 14; x++) if (!o) P(x, y, "."); }
      const o = lg === 4 ? -off : off;
      for (let x = 0; x < AW; x++) P(x, 29, ".");
      H(6 + o, 11 + o, 29, "k"); H(15 - o, 20 - o, 29, "k");
    }
    else for (let y = 22; y <= 24; y++) HL(9, 18, y, "n");
    // the white rags
    for (const [x, y] of [[10, 18], [15, 19], [8, 23], [10, 25], [17, 23], [16, 26], [7, 26]]) {
      for (let j = 0; j < 4; j++) { const dx = blow * (j + 1), dy = blow ? j >> 1 : j; if (y + dy > 28 || (lg === "sit" && y + dy > 24)) break; PL(x + dx, y + dy, j === 3 ? "m" : "g"); if (wx !== "wet" || j < 2) PL(x + 1 + dx, y + dy, "m"); }
    }
  } else {
    for (let y = 16; y <= (w.skirt && low === 0 && lg !== "table" ? 25 : 23); y++) HL(10 - (w.skirt && y > 21 ? 1 : 0), 17 + (w.skirt && y > 21 ? 1 : 0), y, coat);
    if (wx === "hot") { HL(10, 17, 23, "q"); PL(13, 17, "g"); PL(13, 19, "g"); PL(13, 21, "g"); }
    else if (wx !== "rain" && w.scarf) { HL(11, 16, 16, w.scarf); HL(11, 16, 17, w.scarf); PL(11, 18, w.scarf); PL(11, 19, w.scarf); }
  }
  // the head
  const hd = q.hd || 0, X = (x) => x + hd;
  if (masked && kind === "box") {
    for (let y = 8; y <= 15; y++) { const e = y === 8 || y === 15 ? 2 : y === 9 || y === 14 ? 1 : 0; HL(X(9) + e, X(18) - e, y, "n"); }
    for (const x of [12, 16]) { PL(X(x), 10, "k"); PL(X(x), 11, "k"); }
    HL(X(13), X(15), 12, "r"); HL(X(13), X(15), 14, "r"); PL(X(12), 13, "r"); PL(X(16), 13, "r"); HL(X(13), X(15), 13, "k");
  } else {
    for (let y = 10; y <= 15; y++) HL(X(11), X(16), y, "s");
    HL(X(11), X(15), 9, w.hair); HL(X(10), X(12), 10, w.hair); PL(X(10), 11, w.hair); PL(X(10), 12, w.hair);
    if (w.long) for (let y = 11; y <= 17; y++) { PL(X(10), y, w.hair); PL(X(9), y, w.hair); }
    if (masked && kind === "striped") {
      for (let y = 10; y <= 15; y++) HL(X(11), X(16), y, "G");
      PL(X(13), 11, "k"); PL(X(15), 11, "k"); HL(X(16), X(19), 12, "p"); HL(X(16), X(19), 13, "p"); PL(X(20), 13, "p"); HL(X(13), X(15), 14, "F");
    } else if (masked && kind === "old") {
      for (let y = 9; y <= 15; y++) HL(X(11), X(16), y, "G");
      HL(X(12), X(13), 11, "t"); HL(X(15), X(16), 11, "t"); HL(X(13), X(15), 14, "F");
    } else {
      PL(X(13), 11, "k"); PL(X(15), 11, "k"); PL(X(12), 13, "p"); PL(X(16), 13, "p");
      if (q.mouth === "laugh") { HL(X(13), X(15), 13, "d"); PL(X(14), 14, "d"); }
      else if (q.mouth === "open") { PL(X(14), 13, "d"); PL(X(14), 14, "d"); }
      else { HL(X(13), X(15), 14, "d"); PL(X(12), 13, "d"); PL(X(16), 13, "d"); }
    }
    if (kind === "striped") { HL(X(10), X(16), 8, "w"); HL(X(9), X(15), 9, "i"); for (let y = 10; y <= 16; y++) { PL(X(9), y, "w"); PL(X(10), y, "i"); } }
  }
  if (kind === "old" && !q.cap) {
    for (let y = 0; y <= 8; y++) { const e = y < 3 ? 1 : 0; HL(X(11) + e, X(16) - e, y, "c"); PL(X(16) - e, y, "C"); }
    HL(X(10), X(17), 8, "C"); HL(X(11), X(16), 4, "C");
  }
  if (hood) { HL(X(10), X(16), 7, coat); HL(X(9), X(17), 8, coat); HL(X(9), X(17), 9, coat); for (let y = 10; y <= 16; y++) { PL(X(9), y, coat); PL(X(10), y, coat); PL(X(17), y, coat); } }
  else if (w.cap && wx !== "hot") { HL(X(11), X(16), 8, w.cap); HL(X(10), X(18), 9, w.cap); }
  // a rolled cloth on the shoulder: forward as walked, or swung behind
  if (q.roll) {
    const x0 = q.roll === "on" ? 6 : 0, x1 = x0 + 21;
    for (let y = 14; y <= 17; y++) HL(x0, x1, y, y === 14 ? "n" : y === 17 ? "F" : "w");
    for (const x of [x0 + 4, x0 + 15]) for (let y = 14; y <= 17; y++) PL(x, y, "a");
    for (const x of [x0 + 8, x0 + 9, x0 + 10]) { PL(x, 15, "u"); PL(x + 1, 16, "u"); }
    PL(x0, 15, "F"); PL(x1, 15, "u"); PL(x1, 16, "F");
  }
  // arms and hands
  const sh = kind === "box" ? [[8, 18], [19, 18]] : [[10, 17], [17, 17]];
  const hands = (q.a || DN).map((h) => h.slice());
  const capHand = blow && kind === "old" && !q.cap && /^(stand|w\d|jump|pull|sit|off|fan|grab)/.test(pose);
  if (capHand) hands[0] = [10, 5]; // a hand on the paper cap
  const sleeve = kind === "striped" ? "i" : kind === "old" ? "m" : kind === "box" ? "T" : coat;
  hands.forEach(([hx, hy], i) => {
    const [sx, sy] = sh[i], short = wx === "hot" && kind === "plain";
    if (capHand && !i) for (const [o, c] of [[1, "m"], [0, "n"]]) { lineOn((x, y, ch) => PL(x, y, ch), sx + o, sy, 6 + o, 11, c); lineOn((x, y, ch) => PL(x, y, ch), 6 + o, 11, hx - 1 + o, hy + 1, c); }
    else lineOn((x, y, c) => PL(x, y, c), sx, sy, hx, hy, short ? "s" : sleeve);
    if (short) lineOn((x, y, c) => PL(x, y, c), sx, sy, Math.round((sx + hx) / 2), Math.round((sy + hy) / 2), coat);
  });
  if (q.cap && kind === "old") { for (let y = 17; y <= 21; y++) HL(4, 14, y, "c"); HL(4, 14, 21, "C"); for (let y = 17; y <= 21; y++) { PL(12, y, "C"); PL(8, y, "C"); } lineOn((x, y, c) => PL(x, y, c), sh[0][0], sh[0][1], hands[0][0], hands[0][1], sleeve); }
  for (const [hx, hy] of hands) { HL(hx, hx + 1, hy, "s"); HL(hx, hx + 1, hy + 1, "s"); }
  // hands held up before the mask, open, the mask's eyes over them
  if (/^hide/.test(pose)) for (const [hx, hy] of hands) {
    for (let y = hy; y <= hy + 3; y++) { PL(hx - 1, y, "B"); HL(hx, hx + 1, y, "s"); PL(hx + 2, y, "B"); }
    HL(hx, hx + 1, hy - 1, "B"); PL(hx, hy, "p");
  }
  return out(g);
}
// the mask in a hand, on the body's frames: flat pale paper with a thin grey edge, held by that edge
function heldMask(kind) {
  return POSES.map((n) => {
    const q = POSE[n], g = grid(AW + 2, AH + 2), [P, H] = pen(g);
    if (!q.mask) return out(g);
    // x, y: the thin edge's top left corner on the padded grid
    const i = q.mask === "l" ? 0 : 1, [hx, hy] = q.a[i], x = (i ? hx + 1 : hx - 8) + 1, y = hy - 4 + 1;
    for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) stampOn((px0, py0) => P(px0, py0, "M"), HELD_MASK[kind], x + 1 + ox, y + 1 + oy);
    stampOn(P, HELD_MASK[kind], x + 1, y + 1);
    // the tie that held it, hanging loose
    for (const [dx, dy] of i ? [[8, 5], [8, 6], [7, 7], [7, 8]] : [[0, 5], [0, 6], [1, 7], [1, 8]]) P(x + dx, y + dy, "M");
    for (const j of [1, 2]) H(hx + 1, hx + 2, hy + j, "s");
    return out(g);
  });
}
const SHEETS = {
  box: ["dry", "wet"], striped: ["dry", "wind", "windB"], old: ["dry", "wet", "wind", "windB"], woman: ["dry", "rain", "hot"], man: ["dry", "rain", "hot"], pa: ["dry", "rain"], pb: ["dry"], pc: ["dry"],
};
// ---- the children
const KW = 20, KH = 22;
const KPOSE = { w0: 0, w1: 1, w2: 2, w3: 1, jump: 4, stand: -1, flap0: -1, flap1: -1, run0: 0, run1: 2, bow: -1, sit: "sit" };
const KPOSES = Object.keys(KPOSE);
const KF = Object.fromEntries(KPOSES.map((n, i) => [n, i]));
const KIDS = { beak: { coat: "r", leg: "Z" }, pan: { coat: "e", leg: "a" }, pillow: { coat: "u", leg: "k" } };
function child(kind, pose) {
  const k = KIDS[kind], g = grid(KW, KH), [P, H] = pen(g), lg = KPOSE[pose];
  const sit = lg === "sit", bow = pose === "bow", low = sit ? 4 : 0, dx = bow ? 2 : 0, dy = bow ? 3 : 0;
  if (sit) { H(9, 15, 20, k.leg); H(9, 15, 21, k.leg); H(16, 17, 20, "k"); H(16, 17, 21, "k"); }
  else {
    const off = lg === 0 ? [-1, 1] : lg === 2 ? [1, -1] : lg === 4 ? [-2, 2] : [0, 0];
    for (const [x, o] of [[7, off[0]], [11, off[1]]]) { for (let y = 17; y < 21; y++) H(x + Math.round((o * (y - 16)) / 2), x + 1 + Math.round((o * (y - 16)) / 2), y, k.leg); H(x + o * 2, x + 2 + o * 2, 21, "k"); }
  }
  for (let y = 12; y <= 16; y++) H(7 + (bow && y < 14 ? 1 : 0), 12 + (bow && y < 14 ? 2 : 0), y + low, k.coat);
  const Y = (y) => y + low + dy, X = (x) => x + dx;
  for (let y = 6; y <= 11; y++) H(X(7), X(12), Y(y), "s");
  H(X(7), X(11), Y(5), "a"); H(X(6), X(7), Y(6), "a"); P(X(6), Y(7), "a");
  if (kind === "pillow") {
    for (let y = 4; y <= 14; y++) H(X(6), X(13), Y(y), "n");
    H(X(6), X(13), Y(14), "G"); P(X(6), Y(3), "n"); P(X(7), Y(3), "n"); P(X(13), Y(3), "n"); P(X(12), Y(3), "n"); P(X(5), Y(2), "n"); P(X(14), Y(2), "n");
    for (const x of [9, 11]) { P(X(x), Y(8), "k"); P(X(x), Y(7), "k"); }
    H(X(9), X(11), Y(10), "r"); P(X(8), Y(9), "r"); P(X(12), Y(9), "r"); P(X(7), Y(5), "u"); P(X(8), Y(5), "u"); P(X(10), Y(12), "u");
  } else if (kind === "pan") {
    for (let y = 7; y <= 9; y++) H(X(8), X(13), Y(y), "y"); P(X(9), Y(8), "k"); P(X(12), Y(8), "k"); H(X(10), X(11), Y(11), "d");
    for (let y = 2; y <= 6; y++) H(X(6), X(13), Y(y), "M"); H(X(6), X(13), Y(2), "m"); H(X(5), X(14), Y(6), "t"); H(X(1), X(5), Y(3), "t"); P(X(8), Y(4), "m"); P(X(8), Y(5), "m");
  } else {
    for (let y = 7; y <= 8; y++) H(X(9), X(13), Y(y), "w"); P(X(11), Y(7), "k"); P(X(11), Y(8), "k");
    H(X(12), X(17), Y(9), "O"); H(X(12), X(16), Y(10), "O"); H(X(12), X(14), Y(11), "Y"); P(X(8), Y(3), "O"); P(X(9), Y(4), "O"); P(X(10), Y(3), "Y"); P(X(10), Y(4), "Y");
  }
  const hands = pose === "flap0" || pose === "run0" ? [[2, 8], [17, 8]] : pose === "flap1" || pose === "run1" ? [[2, 15], [17, 15]] : bow ? [[5, 17], [16, 18]] : sit ? [[4, 18], [15, 18]] : [[5, 16], [14, 16]];
  hands.forEach(([hx, hy], i) => {
    lineOn((x, y, c) => P(x, y, c), i ? 12 : 7, 12 + low + (bow ? 1 : 0), hx, hy, kind === "pillow" ? "n" : k.coat);
    H(hx, hx + 1, hy, "s"); H(hx, hx + 1, hy + 1, "s");
  });
  return out(g);
}
// ---- things
const rect = (H, x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) H(x0, x1, y, c); };
const draw = (w, h, f) => { const g = grid(w, h), [P, H, V] = pen(g); f(P, H, V, g); return out(g); };
// frame 0: lying by itself; 1: held in front, 2: held up by its ends, 3: in the lap, gripped from its
// sides, 4: being put down (the striped one's two hands and sleeves, over the card)
// [x, y of the hand, the sleeve's rows]
const FISH_GRIP = [[], [[6, 6, 9, 10], [13, 6, 9, 10]], [[1, 6, 9, 10], [16, 6, 9, 10]], [[1, 5, 0, 3], [15, 5, 0, 3]], [[6, 6], [13, 6]]];
const FISH = FISH_GRIP.map((grip) => draw(18, 11, (P, H) => {
  for (let y = 0; y <= 8; y++) { const t = Math.abs(y - 4); H(4 + Math.floor((t * t) / 5), 16 - Math.floor((t * t) / 3), y, "L"); if (t > 1) H(0, t - 1, y, "B"); }
  H(2, 4, 3, "B"); H(2, 4, 4, "B"); H(2, 4, 5, "B"); for (const x of [7, 10]) for (let y = 2; y <= 6; y++) P(x + (y === 4 ? 1 : 0), y, "u");
  P(13, 2, "n"); P(14, 2, "n"); P(13, 3, "n"); P(14, 3, "k"); H(14, 16, 5, "B"); H(6, 12, 8, "B");
  for (const [x, y, from, to] of grip) {
    for (let j = -1; j <= 2; j++) { P(x - 1, y + j, "q"); P(x + 2, y + j, "q"); }
    H(x, x + 1, y - 1, "q"); H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s"); H(x, x + 1, y + 2, "s");
    if (from != null) for (let j = from; j <= to; j++) H(x, x + 1, j, "i");
  }
}));
function cloth(sway) {
  return draw(52, 38, (P, H, V) => {
    const dx = (y) => Math.round((sway * Math.max(0, y - 1)) / 10);
    for (let y = 2; y <= 29; y++) { H(2 + dx(y), 49 + dx(y), y, "w"); P(2 + dx(y), y, "G"); P(49 + dx(y), y, "G"); }
    H(2, 49, 2, "a"); H(2 + dx(29), 49 + dx(29), 29, "G");
    const Q = (x, y, c) => P(x + dx(y), y, c);
    for (let x = 3; x <= 48; x++) { Q(x, 17 + (((x >> 1) % 3 === 0) ? 0 : 1), "u"); Q(x, 19, "u"); Q(x, 20, x % 5 ? "v" : "u"); Q(x, 24 + ((x >> 2) % 2), "u"); }
    // the fish, far bigger than the boat
    for (let y = 4; y <= 16; y++) { const t = Math.abs(y - 10), a = 10 + Math.floor((t * t) / 5), b = 29 - Math.floor((t * t) / 3); for (let x = a; x <= b; x++) Q(x, y, y > 11 ? "v" : "i"); }
    for (let x = 4; x <= 11; x++) { const half = Math.max(1, 5 - Math.floor((x - 4) * 0.7)); for (let y = 10 - half; y <= 10 + half; y++) if (x > 4 || y !== 10) Q(x, y, "i"); }
    for (const [x, y] of [[23, 7], [24, 7], [23, 8]]) Q(x, y, "n"); Q(24, 8, "k"); for (let x = 23; x <= 28; x++) Q(x, 12, "Z"); for (let y = 7; y <= 14; y++) Q(19, y, "Z");
    // the boat
    for (let y = 13; y <= 16; y++) for (let x = 33 + (y - 13); x <= 47 - (y - 13); x++) Q(x, y, "r");
    for (let y = 4; y <= 12; y++) { Q(39, y, "a"); for (let x = 40; x <= 40 + Math.floor((y - 4) * 0.75); x++) Q(x, y, "Y"); }
    V(1, 0, 37, "a"); V(50, 0, 37, "a"); V(0, 0, 37, "B"); V(51, 0, 37, "B");
  });
}
// the house: a door, one window (its curtain and what shows on it are the window's frames)
const HW = 44, HHT = 36, WIN = { x: 17, y: 13, w: 24, h: 19 };
function house(snow) {
  return draw(HW, HHT, (P, H) => {
    for (let y = 0; y <= 9; y++) { const e = 9 - y; H(e, HW - 1 - e, y, y % 3 === 2 ? "H" : "h"); if (snow) { P(e, y, "n"); P(HW - 1 - e, y, "n"); P(e + 1, y, "n"); P(HW - 2 - e, y, "n"); } }
    if (snow) { H(9, HW - 10, 0, "n"); H(9, HW - 10, 1, "n"); H(1, HW - 2, 9, "n"); } else H(0, HW - 1, 9, "H");
    for (let y = 10; y < HHT; y++) { H(1, HW - 2, y, "q"); if (y % 4 === 1) H(1, HW - 2, y, "H"); }
    rect(H, 3, 13, 15, 35, "G"); rect(H, 4, 12, 16, 35, "D"); P(11, 26, "y"); H(5, 11, 20, "q"); H(5, 11, 30, "q");
    rect(H, WIN.x - 1, WIN.x + WIN.w, WIN.y - 1, WIN.y + WIN.h, "G");
    if (snow) H(WIN.x - 1, WIN.x + WIN.w, WIN.y + WIN.h, "n");
  });
}
// the window: 0 dark, 1 lit, 2 the needle up, 3 the needle down, 4 the mask held up, 5 the mask tried on
function windowFrame(n) {
  const { w, h } = WIN;
  return draw(w, h, (P, H) => {
    const lit = n > 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) P(x, y, lit ? (x % 6 === 5 ? "V" : "W") : x % 6 === 5 ? "Z" : "i");
    H(0, w - 1, 0, "a"); H(0, w - 1, h - 1, lit ? "V" : "Z");
    if (n < 2) return;
    const k = "q", disc = (cx, cy, r, c) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + 1) P(cx + x, cy + y, c); };
    const lean = n === 4 ? -2 : 0; // holding the mask up, the sewer leans back to look at it
    disc(7 + lean, 6, 3, k); P(4 + lean, 4, k); P(3 + lean, 5, k); // head with a knot of hair
    rect(H, 4 + lean, 10 + lean, 10, h - 2, k); H(5 + lean, 9 + lean, 9, k);
    rect(H, 10, 22, 14, 15, k); rect(H, 20, 21, 16, h - 2, k); H(12, 19, 13, k); H(14, 17, 12, k); // table and cloth
    const arm = (hx, hy) => { lineOn((x, y, c) => P(x, y, c), 9 + lean, 10, hx, hy, k); disc(hx, hy, 1, k); };
    if (n === 2) { arm(17, 5); P(19, 4, k); P(20, 3, k); P(21, 2, k); }
    if (n === 3) { arm(15, 11); P(17, 11, k); P(18, 12, k); }
    if (n === 4) {
      arm(15, 10);
      [[14, 18], [13, 19], [12, 20], [12, 20], [12, 20], [12, 20], [12, 20], [13, 19], [14, 18]].forEach(([a, b], j) => H(a, b, 1 + j, k)); // round cheeks
      disc(21, 5, 2, k); // the big round nose
      for (const [x, y] of [[13, 4], [14, 3], [15, 4], [17, 4], [18, 3], [19, 4], [13, 6], [14, 7], [15, 7], [16, 7], [17, 7], [18, 7], [19, 6]]) P(x, y, "W"); // laughing eyes, a wide smile
      for (const [x, y] of [[11, 6], [10, 6], [10, 7], [10, 8], [20, 8], [21, 8], [21, 9], [22, 9], [22, 10], [22, 11]]) P(x, y, k); // its strings
    }
    if (n === 5) { arm(12, 7); disc(9, 6, 3, k); P(13, 6, k); P(14, 7, k); P(13, 7, k); P(9, 5, "W"); P(11, 5, "W"); }
  });
}
function lamp(snow) {
  return draw(20, 44, (P, H, V) => {
    V(14, 3, 43, "t"); V(15, 3, 43, "k"); H(12, 17, 42, "k"); H(12, 17, 43, "k"); H(5, 14, 3, "k"); P(13, 5, "k"); P(12, 4, "k");
    V(5, 3, 5, "k"); rect(H, 2, 8, 6, 7, "k"); rect(H, 2, 8, 8, 13, "y"); V(2, 8, 13, "k"); V(8, 8, 13, "k"); H(3, 7, 14, "k"); V(5, 8, 13, "W");
    if (snow) { H(2, 8, 5, "n"); H(3, 7, 4, "n"); H(5, 14, 2, "n"); H(14, 15, 2, "n"); }
  });
}
const AWNING = (snow) => draw(48, 9, (P, H, V) => {
  for (let y = 0; y < 5; y++) H(y ? 0 : 2, y ? 47 : 45, y, "G");
  for (let x = 0; x < 48; x += 4) { P(x + 1, 5, "G"); P(x + 2, 5, "G"); P(x + 2, 6, "F"); }
  H(0, 47, 4, "F"); V(46, 6, 8, "a"); V(1, 6, 8, "a"); if (snow) { H(2, 45, 0, "n"); H(4, 40, 1, "n"); }
});
const EMPTY_BOX = (snow) => draw(15, 13, (P, H, V) => {
  rect(H, 0, 14, 2, 12, "L"); H(0, 14, 2, "c"); H(0, 14, 12, "B"); V(0, 2, 12, "B"); V(14, 2, 12, "B"); H(2, 12, 1, "B"); H(3, 11, 2, "q");
  for (const [x, y, c] of [[3, 5, "r"], [9, 4, "u"], [6, 8, "e"], [11, 9, "r"]]) rect(H, x, x + 1, y, y + 1, c);
  if (snow) { H(0, 3, 1, "n"); H(11, 14, 1, "n"); H(2, 12, 0, "n"); }
});
const DISH = draw(12, 7, (P, H) => {
  H(4, 7, 0, "n"); H(2, 9, 1, "n"); H(1, 10, 2, "n"); H(1, 10, 3, "n"); for (let x = 1; x <= 10; x += 2) { P(x, 2, "r"); P(x + 1, 3, "r"); }
  H(0, 11, 4, "u"); H(1, 10, 5, "u"); H(3, 8, 6, "i");
});
const PAPERCAP = draw(8, 10, (P, H) => { for (let y = 0; y <= 9; y++) { const e = y < 3 ? 1 : 0; H(1 + e, 6 - e, y, "c"); P(6 - e, y, "C"); } H(0, 7, 9, "C"); H(1, 6, 5, "C"); });
// the folding cloth held by two: spread, halved, folded small (the painted side out)
const SHEET = [44, 26, 14].map((w) => draw(44, 12, (P, H) => {
  const x0 = (44 - w) >> 1, x1 = x0 + w - 1;
  for (let y = 0; y < 11; y++) H(x0, x1, y + (y > 7 ? 1 : 0), y > 8 ? "G" : "w");
  H(x0, x1, 0, "a");
  for (let x = x0 + 1; x < x1; x++) { P(x, 8 + ((x >> 1) % 2), "u"); }
  for (let x = x0 + 3; x < x0 + Math.min(w - 2, 14); x++) { P(x, 3, "i"); P(x, 4, "i"); P(x, 5, "i"); }
  if (w > 20) { for (let x = x1 - 10; x < x1 - 3; x++) { P(x, 6, "r"); } for (let y = 2; y < 6; y++) { P(x1 - 7, y, "a"); P(x1 - 6, y, "Y"); } }
}));
// the room of the 13th: wall, a window showing the weather, three masks on nails, a table and a chair
const ROOM_W = 96, ROOM_H = 40, TABLE_Y = 29;
const SKY = { clear: "v", partly: "v", cloudy: "m", rain: "M", storm: "t", snow: "g", fog: "g", exceptional: "M" };
// a bowl, half a pie with its cut face, a loaf
const FOOD = draw(46, 7, (P, H, V) => {
  H(1, 8, 3, "c"); H(0, 9, 4, "u"); H(1, 8, 5, "u"); H(3, 6, 6, "i");
  H(26, 31, 1, "L"); H(24, 33, 2, "L"); H(23, 34, 3, "L"); rect(H, 31, 34, 3, 5, "d"); H(31, 34, 4, "y"); V(35, 2, 6, "k"); H(30, 34, 2, "B"); H(22, 30, 4, "c"); H(23, 33, 5, "M"); H(24, 32, 6, "M");
  H(12, 18, 2, "B"); H(11, 19, 3, "B"); H(10, 20, 4, "b"); H(11, 19, 5, "b"); for (const x of [13, 16]) V(x, 2, 3, "L");
});
// a breath in the frost, edged so that it shows on white cloth and snow
const MIST = [".iii..", "innnii", "innnni", ".iiii."];
function room(sky, night) {
  return draw(ROOM_W, ROOM_H, (P, H, V) => {
    rect(H, 1, 94, 1, 39, "Q"); H(1, 94, 1, "B"); V(1, 1, 39, "B"); V(94, 1, 39, "B"); H(2, 93, 38, "F");
    rect(H, 4, 17, 5, 18, "a"); rect(H, 5, 16, 6, 17, night ? "Z" : SKY[sky]); V(10, 6, 17, "a"); H(5, 16, 11, "a");
    if (sky === "rain" || sky === "storm") for (const [x, y] of [[6, 7], [9, 9], [13, 7], [15, 13], [7, 14], [12, 14]]) { P(x, y, "v"); P(x - 1, y + 1, "v"); }
    if (sky === "snow") { for (const [x, y] of [[6, 7], [9, 9], [13, 7], [15, 13], [7, 14], [12, 15]]) P(x, y, "n"); H(5, 16, 17, "n"); }
    if (sky === "fog") for (const y of [8, 13, 16]) H(5, 16, y, "w");
    [HAND_MASK.box, HAND_MASK.striped, HAND_MASK.old].forEach((m, i) => {
      const x = 27 + i * 17, big = m.flatMap((r) => { const d = [...r].map((ch) => ch + ch).join(""); return [d, d]; });
      for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) stampOn((px0, py0) => P(px0, py0, "a"), big, x + ox, 5 + oy);
      stampOn(P, big, x, 5); P(x + 4, 2, "k"); P(x + 5, 2, "k"); P(x + 4, 3, "a"); P(x + 5, 3, "a");
    });
    // the chair at the right end
    V(92, 18, 39, "a"); V(93, 18, 39, "a"); H(83, 93, 33, "b"); H(83, 93, 34, "a"); V(84, 35, 39, "a");
    // the table
    rect(H, 12, 75, TABLE_Y, TABLE_Y + 1, "l"); H(12, 75, TABLE_Y + 2, "b");
    rect(H, 13, 74, TABLE_Y + 3, 38, "Z"); H(13, 74, 37, "c"); for (let x = 20; x <= 67; x += 9) V(x, TABLE_Y + 3, 36, "i"); H(13, 74, 39, "F");
    stampOn(P, FOOD, 13, TABLE_Y - FOOD.length + 1);
  });
}
const art = (frames, o) => ({ frames, pal: OS_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).flatMap(([who, wxs]) => wxs.flatMap((wx) => {
    const fr = POSES.map((p) => adult(who, wx, p));
    return [[`${who}_${wx}`, art(fr)], [`${who}_${wx}Snow`, art(snowTop(fr, who === "box" ? { rel: true, maxRow: 8, thick: 2 } : { rel: true, maxRow: 2, thick: who === "old" ? 2 : 1 }), { ring: false })]];
  }))),
  ...Object.fromEntries(Object.keys(KIDS).flatMap((k) => { const fr = KPOSES.map((p) => child(k, p)); return [[`kid_${k}`, art(fr)], [`kid_${k}Snow`, art(snowTop(fr, { rel: true, maxRow: 2 }), { ring: false })]]; })),
  ...Object.fromEntries(Object.keys(HAND_MASK).map((k) => [`mask_${k}`, art(heldMask(k), { ring: false })])),
  food: art([FOOD]), mist: art([MIST], { ring: false }), fish: art(FISH), dish: art([DISH]), papercap: art([PAPERCAP]), sheet: art(SHEET),
  cloth: art([cloth(0)]), clothWind: art([cloth(2), cloth(3)]), house: art([house(false)]), houseSnow: art([house(true)]),
  win: art([0, 1, 2, 3, 4, 5].map(windowFrame), { ring: false }), lamp: art([lamp(false)]), lampSnow: art([lamp(true)]),
  awning: art([AWNING(false)]), awningSnow: art([AWNING(true)]), emptyBox: art([EMPTY_BOX(false)]), emptyBoxSnow: art([EMPTY_BOX(true)]),
  room: art([room("clear", false)]),
  ...Object.fromEntries(Object.keys(SKY).flatMap((s) => [[`room_${s}`, art([room(s, false)])], [`room_${s}Night`, art([room(s, true)])]])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure)
const CELLS = { day: ["sewing", "sewing", "bundle", "bundle", "children", "play"], after: ["walkhome", "tidy", "leftovers", "leftovers", "leftovers", "leftovers"] };
const SECONDS = { sewing: 10, bundle: 16, children: 20, play: 32, walkhome: 12, tidy: 12, leftovers: 18 };
function plan(ctx) {
  const scene = (CELLS[ctx.part] || CELLS.day)[cell(ctx)], f = ctx.family;
  const rain = f === "rain" || f === "storm", storm = f === "storm", wind = windOf(ctx) >= 2 && !rain;
  const hot = !rain && ctx.band === "hot", snow = f === "snow";
  return {
    scene, rain, storm, wind, hot, snow,
    freezing: ctx.band === "freezing", fog: f === "fog", sky: SKY[f] ? f : "cloudy",
    cloth: scene === "play" && !storm,
    awning: scene === "children" && rain,
    box: rain ? "wet" : "dry",
    striped: wind ? "wind" : "dry",
    old: rain ? "wet" : wind ? "wind" : "dry",
    folk: rain ? "rain" : hot ? "hot" : "dry",
    night: ctx.phase === "night",
  };
}
// where everything stands in a street W px wide (px from its left)
function layout(W, P) {
  const wide = W >= 250;
  const L = { wide, house: 0, lamp: W - 40, halo: W - 30 };
  L.players = wide ? { old: 58, striped: 98, box: 138 } : { striped: 44, box: 86 };
  L.neighbours = wide ? { woman: 192, man: 226 } : { woman: 160 };
  L.cloth = wide && P.cloth ? 46 : null;
  L.kids = P.awning ? (wide ? [34, 64, 94] : [26, 52, 78]) : wide ? [164, 194, 224] : [108, 136, 164];
  L.watch = P.awning ? (wide ? [172, 206] : [150]) : wide ? [62, 96] : [40];
  return L;
}

// ---- the street and the room on a card
const GROUND = 2; // how far the pictures sink into the card
function fitting(cards, w, h) {
  return upperCards(cards, w, 0.95).filter((c) => c.top - KEEP.y >= h + 2);
}
// the card chosen first is kept; else a wide one before a narrow one, the one
// whose row above holds the least (an empty spot first)
function pickStage(run, st, w, h) {
  const fit = fitting(DECOR.forPass(run.owner), w, h);
  const kept = fit.find((c) => st.els.has(c.el));
  if (kept) return kept;
  const wide = w > 200 || !fit.some((c) => c.width >= 262) ? fit : fit.filter((c) => c.width >= 262);
  const need = { w: w > 200 ? ROOM_W * 2 : wide[0] && wide[0].width >= 262 ? 256 : 196, up: h };
  const card = blankFirst(wide.slice().sort((a, b) => blankCost(a, need) - blankCost(b, need)), need)[0] || null;
  if (card) st.els.add(card.el);
  return card;
}
function lampGlowHtml(x, y, P) {
  const size = P.fog ? 110 : P.night ? 60 : 44;
  return steadyGlowHtml(size, x, y, { attrs: "data-halo", bg: `radial-gradient(circle,rgba(255,214,130,${P.fog ? 0.6 : 0.65}) 0%,rgba(255,190,100,${P.fog ? 0.32 : 0.25}) 45%,rgba(255,180,90,0) 72%)` });
}
const sceneKey = (P, W) => [P.scene, P.snow, P.cloth, P.awning, P.wind, P.fog, P.night, W].join();
function streetDecor(run, st, P, card) {
  const S = sprites(), W = card.width >= 262 ? 256 : 196, H = 76, key = sceneKey(P, W);
  if (st.d && !st.d.dead && st.key === key) return st.d;
  if (st.d && !st.d.dead) DECOR.remove(st.d, true);
  const L = layout(W, P), snow = P.snow ? "Snow" : "";
  st.key = key;
  st.d = run.decorate({
    id: "os-street", zone: "centre-top", w: W, h: H, inset: 2, sink: GROUND,
    pick: onCardEl(card.el),
    data: { win: P.scene === "sewing" ? 2 : P.night || P.scene === "walkhome" || P.scene === "children" ? 1 : 0 },
    grow: (b) => fadeIn(b, 500), leave: fadeOut,
    draw: (box) => {
      const house = S[`house${snow}`];
      let html = imgHtml(house, L.house, H - house.h, { attrs: "data-house" });
      html += frameHtml(S.win, box.data.win, L.house + (WIN.x + 1) * 2, H - house.h + (WIN.y + 1) * 2, { attrs: "data-win" });
      if (L.cloth != null) { const c = P.wind ? S.clothWind : S.cloth; html += frameHtml(c, 0, L.cloth, H - c.h, { attrs: "data-cloth" }); }
      if (P.scene === "tidy") { const b = S[`emptyBox${snow}`]; html += imgHtml(b, L.house + 30, H - b.h, { attrs: "data-emptybox" }); }
      if (P.awning) { const a = S[`awning${snow}`]; html += imgHtml(a, L.house + 14, H - 62, { attrs: "data-awning" }); }
      const lp = S[`lamp${snow}`];
      html += imgHtml(lp, W - lp.w, H - lp.h, { attrs: "data-lamp" });
      const lit = P.scene !== "tidy" && P.scene !== "bundle";
      if (lit) html += lampGlowHtml(W - lp.w + 12, H - lp.h + 22, P);
      if (box.data.win > 0) html += steadyGlowHtml(64, L.house + (WIN.x + 13) * 2, H - house.h + (WIN.y + 11) * 2, { opacity: 0.45 });
      box.el.innerHTML = html;
      if (P.wind && L.cloth != null) { const i = box.el.querySelector("[data-cloth] img"); run.loop(i, S.clothWind.w, 620, 2); }
    },
  });
  return st.d;
}
function roomDecor(run, st, P, card) {
  const S = sprites(), sp = S[`room_${P.sky}${P.night ? "Night" : ""}`], key = sceneKey(P, sp.w) + P.sky;
  if (st.d && !st.d.dead && st.key === key) return st.d;
  if (st.d && !st.d.dead) DECOR.remove(st.d, true);
  st.key = key;
  st.d = run.decorate({
    id: "os-room", zone: "centre-top", w: sp.w, h: sp.h, inset: 2, sink: GROUND,
    pick: onCardEl(card.el), grow: (b) => fadeIn(b, 500), leave: fadeOut,
    draw: (box) => { box.el.innerHTML = imgHtml(sp, 0, 0, { attrs: "data-room" }); },
  });
  return st.d;
}
function setWin(d, n) {
  if (!d || d.dead) return;
  d.data.win = n;
  for (const b of d.boxes.values()) { const w = b.el.querySelector("[data-win]"); if (w) setFrame(w, sprites().win, n); }
}

// ---- the cast
// the fish player's name, written out for the self-test's check
const STRIPED = { name: "striped" };
function actor(X, name, sheet, o = {}) {
  const { C, S, run, P } = X;
  const a = C.actor(S[sheet], name, { speed: o.speed || 48, cycle: 460, dress: (el) => {
    const mask = S[`mask_${sheet.split("_")[0]}`];
    if (mask) run.wear(el, mask, null, null, "mask");
    if (P.snow && S[`${sheet}Snow`]) run.wear(el, S[`${sheet}Snow`], null, null, "snow");
  } });
  a.el.style.zIndex = String(o.z || 5);
  a.el.dataset.sfSheet = sheet;
  if (/_wind$/.test(sheet)) a.blows = sheet.split("_")[0];
  return a;
}
// place a figure and fade it in (from nothing); freezing: its breath, pale in fog
function enter(X, a, x, pose, d = 1, o = {}) {
  const { C, run, P, y } = X;
  C.place(a, x, y + (o.dy || 0), d);
  set(X, a, pose);
  run.fx(a.el.sq, P.fog && o.fog ? [{ opacity: 0 }, { opacity: 0.3, offset: 0.12 }, { opacity: 0.45, offset: 0.55 }, { opacity: 1 }] : [{ opacity: 0 }, { opacity: 1 }], { duration: P.fog && o.fog ? 5000 : 450, fill: "backwards" });
  if (P.freezing && o.mouth !== false) follow(run, a.el, breather(run, o.mouth || [9, 29], { every: 900, fx: (r, mx, my) => rise(r, r.stage, sprites().mist, mx + a.d * 3, my + 3, { cls: "os-mist", dx: a.d * 7, up: 9, ms: 1100, clear: true }) }));
}
const poseIndex = (a, pose) => (a.el.dataset.sfSheet.startsWith("kid") ? KF : F)[pose];
// a figure whose clothes blow: the sheet for the way it faces, so that all blows to the right
function lee(X, a, d) {
  if (X.P.wind && a.blows) X.C.swap(a, X.S[`${a.blows}_${d < 0 ? "windB" : "wind"}`]);
}
function set(X, a, pose, d = a.d) {
  lee(X, a, d);
  X.C.pose(a, poseIndex(a, pose), d);
  a.el.dataset.pose = pose;
}
// walk to x, its own walking pictures if it carries something; then pose
async function go(X, a, x, pose = "stand", o = {}) {
  const d = Math.sign(x - a.x) || a.d;
  a.carry = o.walk ? poseIndex(a, o.walk) : undefined;
  a.el.dataset.pose = o.walk || "walk";
  lee(X, a, d);
  if (!(await X.C.walk(a, X.g, x, o.speed || a.speed))) return false;
  set(X, a, pose, o.face || d);
  return true;
}
const gone = (X, a, ms = 450) => X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms);
const walkAway = async (X, a, x, o) => (await go(X, a, x, o.end || "stand", o)) && gone(X, a);
const all = async (list) => (await Promise.all(list)).every(Boolean);
const rock = (run, a, degs, ms) => run.fx(a.el.sq, degs.map((r) => ({ transform: `rotate(${r}deg)` })), { duration: ms, easing: "ease-in-out" });
const at = async (X, ms) => $(X.C.wait(ms - (performance.now() - X.t0)));

// ---- sewing
async function sewing(X) {
  const { run, d } = X;
  const show = async (n, ms) => { setWin(d, n); return run.sleep(ms); };
  const stitch = async (k) => { for (let i = 0; i < k; i++) { if (!(await show(2, 330)) || !(await show(3, 330))) return false; } return true; };
  if (!(await stitch(4))) return;
  if (!(await show(4, 2000))) return;
  if (!(await show(5, 2200))) return;
  await stitch(4);
}
// ---- the rolled cloth carried past a curious neighbour
async function bundle(X) {
  const { C, W, P } = X;
  const c = actor(X, "carrier", `pa_${P.rain ? "rain" : "dry"}`, { z: 6 }), w = actor(X, "woman", `woman_${P.folk}`, { z: 4 });
  const mid = X.x0 + W / 2;
  enter(X, c, X.x0 + 22, "rollStand", 1);
  enter(X, w, X.x0 + W - 30, "stand", -1);
  await $(all([go(X, c, mid - 30, "rollStand", { walk: "roll0", speed: 26 }), go(X, w, mid + 28, "stand", { speed: 26 })]));
  set(X, w, "neck", -1);
  await $(C.wait(1500));
  set(X, c, "rollAway", 1);
  await $(C.wait(500));
  for (let i = 0; i < 5; i++) { set(X, c, i % 2 ? "rollAway" : "rollNo", 1); await $(C.wait(300)); }
  set(X, w, "laugh", -1);
  await $(C.wait(1200));
  // she goes on, behind him, laughing, and looks back once
  w.el.style.zIndex = "3";
  set(X, c, "rollStand", 1);
  await $(go(X, w, X.x0 + 30, "laugh", { speed: 36, face: -1 }));
  set(X, w, "laugh", 1);
  await $(C.wait(1400));
  await $(all([walkAway(X, w, X.x0 + 4, { speed: 30 }), (async () => (await C.wait(300)) && walkAway(X, c, X.x0 + W - 14, { walk: "roll0", end: "rollStand", speed: 40 }))()]));
}
// ---- the children
async function children(X) {
  const { C, L, P, run, x0, y } = X;
  const kinds = ["pillow", "pan", "beak"];
  const K = kinds.map((k, i) => actor(X, `kid-${k}`, `kid_${k}`, { z: 6, speed: 60 }));
  const N = L.watch.map((x, i) => actor(X, L.watch.length > 1 && i === 0 ? "man" : "woman", `${L.watch.length > 1 && i === 0 ? "man" : "woman"}_${P.folk}`));
  const face = P.awning ? -1 : 1;
  K.forEach((a, i) => enter(X, a, x0 + L.kids[i], "stand", -face, { mouth: [6, 22], fog: true }));
  N.forEach((a, i) => enter(X, a, x0 + L.watch[i], "stand", face));
  const [pillow, pan, beak] = K;
  await at(X, 2200);
  for (let i = 0; i < 6; i++) { set(X, beak, i % 2 ? "flap1" : "flap0"); await $(C.wait(260)); }
  // round the others, behind them, flapping
  const home = x0 + L.kids[2], far = x0 + L.kids[0] - 22;
  beak.el.style.zIndex = "4";
  const flap = (x, ms) => go(X, beak, x, "flap0", { walk: "run0", speed: Math.abs(x - beak.x) / ms });
  C.move(beak.el, [C.at(beak, beak.x, beak.y), C.at(beak, beak.x, y - 8)], 200);
  beak.y = y - 8;
  await $(flap(far, 1.9));
  beak.y = y;
  beak.el.style.zIndex = "7";
  await $(C.move(beak.el, [C.at(beak, beak.x, y - 8), C.at(beak, beak.x, y)], 200));
  const back = flap(home, 2.2);
  await $(C.wait(Math.max(0, ((x0 + L.kids[1] - far) / (home - far)) * 2200 - 200)));
  set(X, pan, "sit");
  await $(back);
  set(X, beak, "stand", -face);
  await $(C.wait(1500));
  set(X, pan, "stand");
  await $(C.wait(600));
  for (let i = 0; i < 2; i++) { set(X, pillow, "bow"); await $(C.wait(800)); set(X, pillow, "stand"); await $(C.wait(300)); }
  await at(X, 13000);
  for (let i = 0; i < 8; i++) { N.forEach((n) => set(X, n, i % 2 ? "clap1" : "clap0")); await $(C.wait(260)); }
  K.forEach((a) => set(X, a, "bow"));
  await $(C.wait(1200));
  N.forEach((n) => set(X, n, "laugh"));
  const end = P.awning ? 8 : X.W - 6, lag = (i) => (P.awning ? i : 2 - i) * 260;
  await $(all(K.map(async (a, i) => (await C.wait(lag(i))) && walkAway(X, a, x0 + end + i * 2, { walk: "run0", speed: 110 }))));
  await $(C.wait(1200));
  await $(all(N.map((n) => gone(X, n))));
}
// ---- the play before the painted cloth
async function play(X) {
  const { C, L, P, run, x0, y, S } = X;
  const who = L.wide ? ["old", "striped", "box"] : ["striped", "box"];
  const A = Object.fromEntries(who.map((k) => [k, actor(X, k, `${k}_${P[k]}`, { z: k !== "striped" ? 6 : P.wind ? 7 : 5 })]));
  const names = L.wide ? ["woman", "man"] : ["woman"];
  const N = Object.fromEntries(names.map((k) => [k, actor(X, k, `${k}_${P.folk}`, { z: 7 })]));
  const fish = C.actor(S.fish, "fish");
  fish.el.style.zIndex = "8";
  const F0 = x0 + L.players.striped, fishY = y - 10;
  who.forEach((k) => enter(X, A[k], x0 + L.players[k], k === "striped" ? "carry" : "stand", k === "box" ? -1 : 1, { fog: true, mouth: k === "box" ? [8, 27] : [9, 29] }));
  C.place(fish, F0 + 12, fishY, 1);
  C.pose(fish, 1, 1);
  // it rocks about the feet of the one who holds it
  fish.el.sq.style.transformOrigin = "8px 36px";
  run.fx(fish.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: P.fog ? 2500 : 450, fill: "backwards" });
  // the neighbours come up from beyond the lamp
  const from = (k) => x0 + L.neighbours[k] + 68;
  names.forEach((k) => enter(X, N[k], from(k), "stand", -1));
  await $(all(names.map((k) => go(X, N[k], x0 + L.neighbours[k], "stand", { speed: 30, face: -1 }))));
  const fishTo = (x, yy, ms) => { const from = C.at(fish, fish.x, fish.y); fish.x = x; fish.y = yy; return C.move(fish.el, [from, C.at(fish, x, yy)], ms); };
  // 2: the fish lifted, pulled at, all rock, all sit down
  await at(X, 3200);
  // the fish and the pose that holds it change in the same frame, so there is never a second pair of hands
  const fishAt = (x, yy) => C.place(fish, x, yy, 1);
  const hoist = async () => {
    set(X, A.striped, "raise", 1);
    C.pose(fish, 2, 1);
    fishAt(F0, y - 24);
    if (!(await C.wait(200))) return false;
    set(X, A.striped, "lift", 1);
    fishAt(F0, y - 40);
    return C.wait(200);
  };
  const lower = async () => {
    set(X, A.striped, "raise", 1);
    fishAt(F0, y - 24);
    if (!(await C.wait(180))) return false;
    set(X, A.striped, "carry", 1);
    C.pose(fish, 1, 1);
    fishAt(F0 + 12, fishY);
    return C.wait(180);
  };
  await $(hoist());
  await $(C.wait(900));
  await $(lower());
  // the two come to the fish's ends
  const boxHome = x0 + L.players.box, boxAt = F0 + 46, oldAt = F0 - 24;
  set(X, A.box, "pullR", 1);
  C.pose(A.box, F.pullL, -1);
  A.box.el.dataset.pose = "pull";
  if (A.old) set(X, A.old, "pullL", 1);
  await $(all([
    C.move(A.box.el, [C.at(A.box, A.box.x, y), C.at(A.box, boxAt, y)], 350),
    A.old ? C.move(A.old.el, [C.at(A.old, A.old.x, y), C.at(A.old, oldAt, y)], 350) : C.wait(350),
  ]));
  A.box.x = boxAt;
  if (A.old) A.old.x = oldAt;
  const crew = [...who.map((k) => A[k]), fish];
  for (let i = 0; i < 3; i++) {
    crew.forEach((a) => rock(run, a, [0, -9, 0, 9, 0], 1100));
    await $(C.wait(1100));
  }
  set(X, A.striped, "sitHold", 1);
  set(X, A.box, "sitL", -1);
  if (A.old) set(X, A.old, "sitL", 1);
  C.pose(fish, 3, 1);
  fishAt(F0, y + 4);
  who.forEach((k) => run.fx(A[k].el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.15,.82)" }, { transform: "scale(1,1)" }], { duration: 300 }));
  await $(C.wait(1800));
  // 3: she points at the box, says something to him, he shrugs; the box hides its mask and shakes its head
  await at(X, 11500);
  set(X, N.woman, "point", -1);
  await $(C.wait(1500));
  if (N.man) { set(X, N.woman, "talk", 1); await $(C.wait(1400)); set(X, N.man, "shrug", -1); }
  set(X, N.woman, "point", -1);
  for (let i = 0; i < 9; i++) { set(X, A.box, i % 2 ? "hide1" : "hide0", 1); await $(C.wait(340)); }
  set(X, N.woman, "stand", -1);
  if (N.man) set(X, N.man, "stand", -1);
  // 4: up, and the masks come off one after another
  await at(X, 18000);
  set(X, A.striped, "carry", 1);
  if (A.old) set(X, A.old, "stand", 1);
  set(X, A.box, "stand", 1);
  C.pose(fish, 1, 1);
  fishAt(F0 + 12, fishY);
  const oldHome = A.old ? x0 + L.players.old : 0;
  await $(all([
    C.wait(300),
    C.move(A.box.el, [C.at(A.box, A.box.x, y), C.at(A.box, boxHome, y)], 400),
    A.old ? C.move(A.old.el, [C.at(A.old, A.old.x, y), C.at(A.old, oldHome, y)], 400) : C.wait(400),
  ]));
  A.box.x = boxHome;
  if (A.old) A.old.x = oldHome;
  // he stoops and puts the fish down before him, then lets go of it
  C.pose(fish, 4, 1);
  set(X, A.striped, "low", 1);
  fishAt(F0 + 12, y - 4);
  await $(C.wait(250));
  set(X, A.striped, "stoop", 1);
  fishAt(F0 + 12, y + 2);
  await $(C.wait(250));
  await $(C.wait(350));
  C.pose(fish, 0, 1);
  set(X, A.striped, "stand", 1);
  await $(C.wait(300));
  const order = [A.old, A.striped, A.box].filter(Boolean), off = (a) => (a === A.striped ? "offUp" : "off");
  for (const a of order) {
    set(X, a, "grab", 1);
    await $(C.wait(550));
    set(X, a, off(a), 1);
    await $(C.wait(850));
  }
  names.forEach((k) => set(X, N[k], "up", -1));
  await $(C.wait(1500));
  if (P.hot) {
    names.forEach((k) => set(X, N[k], "laugh", -1));
    // three slow swings, to and fro in steps; the one with the fish a little higher
    const swing = [3, 4, 5, 4, 3, 2, 1, 2];
    for (let i = 0; i < 24; i++) { order.forEach((a) => set(X, a, `fan${swing[i % 8] - (a === A.striped ? 1 : 0)}`)); await $(C.wait(170)); }
    order.forEach((a) => set(X, a, off(a)));
  }
  // 5: the box and the woman shake hands and look each other in the eye
  if (N.man) set(X, N.man, "laugh", -1);
  set(X, N.woman, "stand", -1);
  await at(X, 25500);
  const meet = N.woman.x - 40;
  const across = async (poses) => {
    for (const p of poses) { set(X, A.box, p, 1); if (!(await C.wait(120))) return false; }
    return true;
  };
  set(X, A.box, "off", 1);
  await $(across(["pass0", "pass1", "pass2"]));
  if (meet > A.box.x) await $(go(X, A.box, meet, "off2", { walk: "shake0", speed: 40, face: 1 }));
  for (let i = 0; i < 9; i++) {
    set(X, A.box, i % 2 ? "shake1" : "shake0", 1);
    set(X, N.woman, i % 2 ? "reachOut1" : "reachOut", -1);
    await $(C.wait(i ? 320 : 700));
  }
  // hands apart: she steps back, still facing him, so that his mask is nowhere near her hand
  set(X, N.woman, "laugh", -1);
  C.pose(N.woman, -1, -1);
  const was = C.at(N.woman, N.woman.x, y);
  N.woman.x += 10;
  await $(C.move(N.woman.el, [was, C.at(N.woman, N.woman.x, y)], 500));
  set(X, N.woman, "laugh", -1);
  await $(across(["pass2", "pass1", "pass0"]));
  set(X, A.box, "off", 1);
  await $(C.wait(700));
  await at(X, 31000);
  await $(all([...crew, ...names.map((k) => N[k])].map((a) => gone(X, a))));
}
// ---- the way home
async function walkhome(X) {
  const { C, x0, W, P } = X;
  const old = actor(X, "old", `old_${P.old}`, { z: 6 }), str = actor(X, "striped", `striped_${P.striped}`, { z: 5 });
  enter(X, old, x0 + 56, "homeStand", 1);
  enter(X, str, x0 + 8, "homeStand", 1);
  const end = x0 + W - 68;
  await $(all([go(X, old, end + 30, "homeStand", { walk: "home0", speed: 30, face: -1 }), go(X, str, end - 30, "homeStand", { walk: "home0", speed: 26.5, face: 1 })]));
  await $(C.wait(300));
  set(X, old, "hail", -1);
  set(X, str, "hail", 1);
  await $(C.wait(1800));
  set(X, old, "homeStand", -1);
  set(X, str, "homeStand", 1);
  await $(C.wait(300));
  await $(all([walkAway(X, old, x0 + W - 6, { walk: "home0", end: "homeStand", speed: 26 }), walkAway(X, str, x0 + 12, { walk: "home0", end: "homeStand", speed: 45 })]));
}
// ---- the cloth folded in first light
async function tidy(X) {
  const { C, S, x0, W, y, P, run } = X;
  const man = actor(X, "man", `man_${P.folk}`, { z: 5 }), pa = actor(X, "box-player", `pa_${P.rain ? "rain" : "dry"}`, { z: 5 });
  const mid = x0 + Math.max(122, W / 2 + 14);
  const sheet = C.actor(S.sheet, "cloth-held");
  sheet.el.style.zIndex = "4";
  C.place(sheet, mid, y - 8, 1);
  C.pose(sheet, 0, 1);
  run.fx(sheet.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: "backwards" });
  enter(X, man, mid - 58, "fold0", 1);
  enter(X, pa, mid + 58, "fold0", -1);
  for (let i = 0; i < 4; i++) { set(X, man, i % 2 ? "fold1" : "fold0"); set(X, pa, i % 2 ? "fold1" : "fold0"); await $(C.wait(500)); }
  const near = async (k, dx, ms) => {
    await $(all([go(X, man, mid - dx, "fold0", { walk: "dish0", speed: 30 }), go(X, pa, mid + dx, "fold0", { walk: "dish0", speed: 30, face: -1 })]));
    C.pose(sheet, k, 1);
    return C.wait(ms);
  };
  await $(near(1, 40, 2000));
  await $(near(2, 28, 1600));
  // he takes the folded cloth; the player lets go
  const from = C.at(sheet, sheet.x, sheet.y);
  set(X, pa, "stand", -1);
  sheet.x = mid - 14;
  await $(C.move(sheet.el, [from, C.at(sheet, sheet.x, sheet.y)], 500));
  await $(C.wait(900));
  set(X, pa, "laugh", -1);
  await $(C.wait(600));
  // he turns for home, the bundle with him
  set(X, man, "fold0", -1);
  C.place(sheet, man.x - 14, sheet.y);
  await $(C.wait(1000));
  const dist = man.x - (x0 + 12);
  await $(all([
    walkAway(X, man, x0 + 12, { walk: "dish0", end: "fold0", speed: 40 }),
    (async () => { const a = C.at(sheet, sheet.x, sheet.y); sheet.x -= dist; return (await C.move(sheet.el, [a, C.at(sheet, sheet.x, sheet.y)], (dist / 40) * 1000)) && gone(X, sheet); })(),
    walkAway(X, pa, x0 + W - 14, { speed: 30 }),
  ]));
}
// ---- the leftovers at the table
async function leftovers(X) {
  const { C, S, x0, y, run } = X;
  const col = (c) => x0 + c * 2, top = y + GROUND - ROOM_H * 2 + TABLE_Y * 2;
  const T = ["pa", "pb", "pc"].map((k, i) => { const a = actor(X, ["box-player", "striped-player", "old-player"][i], `${k}_dry`, { z: 5 }); C.place(a, col([26, 42, 64][i]), top + 12, 1); set(X, a, "table"); return a; });
  T.forEach((a) => run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: "backwards" }));
  const cap = C.actor(S.papercap, "cap");
  cap.el.style.zIndex = "4";
  C.place(cap, col(54), top, 1);
  C.pose(cap, 0, 1);
  run.fx(cap.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: "backwards" });
  const eat = async (ms, list, seat) => {
    for (let k = 0, t = performance.now(); performance.now() - t < ms; k++) {
      list.forEach((a, i) => set(X, a, (k + i) % 3 === 0 ? "eat" : "table"));
      if (seat) set(X, seat, k % 4 === 1 ? "chairEat" : "chair");
      await $(C.wait(420));
    }
  };
  const food = C.actor(S.food, "food");
  food.el.style.zIndex = "7";
  C.place(food, col(13) + FOOD[0].length, y + GROUND - ROOM_H * 2 + (TABLE_Y + 1) * 2 + 2, 1);
  C.pose(food, 0, 1);
  run.fx(food.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: "backwards" });
  await eat(3500, T);
  const woman = actor(X, "woman", "woman_dry", { z: 7 }), dish = C.actor(S.dish, "dish");
  // her hands are before the dish
  dish.el.style.zIndex = "8";
  woman.el.style.zIndex = "9";
  const seatX = col(88), startX = col(94) + 10, held = () => [woman.x - 16, y - 14];
  C.place(woman, startX, y, -1);
  enter(X, woman, startX, "dishStand", -1, { mouth: false });
  C.place(dish, ...held(), 1);
  C.pose(dish, 0, 1);
  run.fx(dish.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: "backwards" });
  const dishFrom = C.at(dish, dish.x, dish.y);
  dish.x = seatX - 16;
  await $(all([go(X, woman, seatX, "dishStand", { walk: "dish0", speed: 16, face: -1 }), C.move(dish.el, [dishFrom, C.at(dish, dish.x, dish.y)], ((startX - seatX) / 16) * 1000)]));
  // waved to a chair
  for (let i = 0; i < 6; i++) { set(X, T[2], i % 2 ? "wave1" : "wave0"); set(X, T[1], "glad"); await $(C.wait(300)); }
  set(X, T[2], "table");
  // she sets the dish at the table's end with her own hands, and sits
  const slide = (x, yy, ms) => { const from = C.at(dish, dish.x, dish.y); dish.x = x; dish.y = yy; return C.move(dish.el, [from, C.at(dish, x, yy)], ms); };
  set(X, woman, "reachOut", -1);
  await $(slide(seatX - 26, top - 4, 350));
  set(X, woman, "setDown", -1);
  await $(slide(col(70), top + 2, 450));
  await $(C.wait(600));
  set(X, woman, "chair", -1);
  await eat(2200, [T[0], T[1]], woman);
  // the paper cap, from hand to hand and onto her head
  T.forEach((a) => set(X, a, "table"));
  const lift = (x, yy, ms) => { const from = C.at(cap, cap.x, cap.y); cap.x = x; cap.y = yy; return C.move(cap.el, [from, C.at(cap, x, yy)], ms); };
  set(X, T[2], "give", -1);
  await $(C.wait(700));
  set(X, T[2], "giveUp", -1);
  C.place(cap, col(53), y - 34);
  await $(C.wait(450));
  set(X, T[2], "giveUp", 1);
  C.place(cap, col(79), y - 34);
  await $(C.wait(500));
  set(X, woman, "chairTake", -1);
  await $(C.wait(600));
  set(X, T[2], "table", 1);
  set(X, woman, "chairOn", -1);
  await $(lift(seatX - 2, y - 37, 600));
  await $(C.wait(500));
  cap.el.style.zIndex = "10";
  set(X, T[2], "glad");
  set(X, woman, "chairGlad", -1);
  T.slice(0, 2).forEach((a) => set(X, a, "glad"));
  await $(C.wait(1800));
  await eat(2500, T, woman);
  await $(all([...T, woman, cap, dish, food].map((a) => gone(X, a))));
}
const SCENES = { sewing, bundle, children, play, walkhome, tidy, leftovers };

// ---- no card wide enough: along the bottom of the screen
async function alongBottom(X) {
  const { C, S, P, run } = X, y = innerHeight - 1;
  X.y = y; X.g = { c: null };
  const W = innerWidth, speed = Math.max(40, W / 7);
  if (X.part === "after") {
    const a = actor(X, "woman", `woman_${P.folk}`), b = actor(X, "man", `man_${P.folk}`), dish = C.actor(S.dish, "dish");
    dish.el.style.zIndex = "4"; // her hands before it
    enter(X, a, -20, "dishStand", 1); enter(X, b, -56, "stand", 1);
    C.place(dish, -6, y - 14, 1); C.pose(dish, 0, 1);
    const ms = ((W + 80) / speed) * 1000, d0 = C.at(dish, -6, y - 14);
    await $(all([go(X, a, W + 60, "dishStand", { walk: "dish0", speed }), go(X, b, W + 24, "stand", { speed }), C.move(dish.el, [d0, C.at(dish, W + 74, y - 14)], ms)]));
    return;
  }
  const names = ["old", "striped", "box"], home = { old: W / 2 - 44, striped: W / 2 - 4, box: W / 2 + 42 };
  const A = Object.fromEntries(names.map((k) => [k, actor(X, k, `${k}_${P[k]}`, { z: k === "striped" ? 5 : 6 })]));
  const fish = C.actor(S.fish, "fish");
  fish.el.style.zIndex = "8";
  const start = { old: -96, striped: -56, box: -16 };
  names.forEach((k) => enter(X, A[k], start[k], k === "striped" ? "carry" : "stand", 1));
  C.place(fish, start.striped + 12, y - 10, 1); C.pose(fish, 1, 1);
  fish.el.sq.style.transformOrigin = "8px 36px";
  const fishTo = (x, yy, ms) => { const from = C.at(fish, fish.x, fish.y); fish.x = x; fish.y = yy; return C.move(fish.el, [from, C.at(fish, x, yy)], ms); };
  const dist = home.striped - start.striped;
  await $(all([...names.map((k) => go(X, A[k], home[k], k === "striped" ? "carry" : "stand", { speed })), fishTo(home.striped + 12, y - 10, (dist / speed) * 1000)]));
  const held = async (pose, x, yy, ms) => {
    set(X, A.striped, pose, 1);
    C.place(fish, x, yy, 1);
    return C.wait(ms);
  };
  C.pose(fish, 2, 1);
  await $(held("raise", home.striped, y - 24, 200));
  await $(held("lift", home.striped, y - 40, 900));
  await $(held("raise", home.striped, y - 24, 180));
  C.pose(fish, 1, 1);
  await $(held("carry", home.striped + 12, y - 10, 180));
  set(X, A.old, "pullL", 1); set(X, A.box, "pullL", -1);
  for (let i = 0; i < 3; i++) { [...names.map((k) => A[k]), fish].forEach((a) => rock(run, a, [0, -9, 0, 9, 0], 1000)); await $(C.wait(1000)); }
  set(X, A.striped, "sitHold", 1); set(X, A.old, "sitL", 1); set(X, A.box, "sitL", -1);
  C.pose(fish, 3, 1);
  C.place(fish, home.striped, y + 4, 1);
  await $(C.wait(1500));
  set(X, A.striped, "carry", 1); set(X, A.old, "stand", 1); set(X, A.box, "stand", 1);
  C.pose(fish, 1, 1);
  C.place(fish, home.striped + 12, y - 10, 1);
  await $(C.wait(300));
  const out = W - home.old + 40;
  await $(all([...names.map((k) => go(X, A[k], home[k] + out + 40, k === "striped" ? "carry" : "stand", { speed })), fishTo(home.striped + 12 + out + 40, y - 10, ((out + 40) / speed) * 1000)]));
}

// ---- one sequence
async function ouweSunderklaas(run, ctx) {
  const P = plan(ctx);
  if (!(await run.settle(1500))) return;
  const S = sprites(), st = run.os || (run.os = { els: new Set() });
  const indoors = P.scene === "leftovers";
  const need = indoors ? [ROOM_W * 2 + 8, ROOM_H * 2] : [200, 76];
  const card = pickStage(run, st, need[0], need[1]);
  const X = { run, ctx, P, S, part: ctx.part };
  if (!card) return castPass(run, { legs: null }, async (C) => { X.C = C; X.t0 = performance.now(); await alongBottom(X); });
  const d = indoors ? roomDecor(run, st, P, card) : streetDecor(run, st, P, card);
  const box = d && !d.dead && d.boxes.get(card.el);
  if (!box) return run.sleep(2000);
  if (P.scene === "sewing") return sewing({ ...X, d });
  setWin(d, P.night || P.scene === "walkhome" || P.scene === "children" ? 1 : 0);
  const L = indoors ? null : layout(box.w, P);
  return castPass(run, { legs: [cardLeg(card, 1, 2)] }, async (C, legs) => {
    Object.assign(X, { C, L, d, W: box.w, x0: box.x, y: box.y + box.h - GROUND, g: legs[0], t0: performance.now() });
    await SCENES[P.scene](X);
  });
}

defineSeason({
  id: "ouwe-sunderklaas-nl",
  name: "Ouwe Sunderklaas",
  since: "0.3.4",
  version: 2,
  aka: ["Ouwe Sunder"],
  cultures: ["netherlands"],
  date: DATE.fixed(12, 12),
  region: "Noord-Holland",
  parts: { lead: { days: 0 }, after: { days: 1 } },
  play: ouweSunderklaas,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "night" },
    actor: { name: "the fish player", select: '[data-sf-actor="striped"]' },
    decor: { name: "the street", id: "os-street", min: 1 },
  },
  internals: { ART, OS_PAL, POSE, F, KF, WHO, KIDS, CELLS, SECONDS, WIN, plan, layout, fitting, sprites },
});
} // end of the show's own code
}
