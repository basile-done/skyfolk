// Skyfolk 0.3.5, show file "omelette-de-bessieres-fr": built from src/seasons/omelette-de-bessieres-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "omelette-de-bessieres-fr";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blankFirst, breath, breather, castPass, defineSeason, diaryMark, diaryOf, fadeFrame, fadeIn, fadeOut, follow, fr, grid, hl, imgHtml, lazyArt, line, mirror, out, pen, px, rise, smallHours, steadyGlowHtml, sweat, upperCards, westernEaster, windOf } = K;
{ // the show's own code
// omelette-de-bessieres-fr: L'omelette géante de Bessières, Easter Monday (volunteers crack eggs at a long table, two cooks in tall white hats stir a huge pan over a steady fire with long poles, plates are shared free; the pan is polished in the small hours and a cat sleeps in it at night)
//
// From the research: the cooks, the pan, the poles, the free plates; the
// cracking and the hill of shells (one source). The small hours, the lighting
// of the fire, the sweeping and the night are the show's own, as are the
// faces, the cat and the weather. No badge or name of the brotherhood, no
// bottle; the fire is a cooking fire and burns steadily. Nobody has an
// umbrella. Figures stand on the card's edge. The pan and the table are
// decorations under the figures, so whoever goes behind one is clipped below
// its top: nobody's legs are ever over the fire.

// ---- art
const OM_PAL = {
  ...PAL,
  W: "#f7f5ee", V: "#cfd2da", Y: "#f6c324", J: "#d79b0c", T: "#4b4b58", B: "#8a5a33", H: "#4a3020", G: "#b9b9c2",
  M: "#3a3a46", m: "#5c5c6c", E: "#f8d23a", F: "#e79a12", O: "#f07d1f", R: "#c8412e", C: "#3f7a55", U: "#3d6fb0",
  P: "#e9c49c", c: "#b57a45", q: "#d9b98a", S: "#e8e2d2", z: "#6c7f96", N: "#1f1f27",
  1: "#b57a45", 2: "#8a5a33", 3: "#b9b9c2", // pole and spoon: they stay seen where they reach down into the pan
  4: "#a8877a", // skin as the polished iron gives it back
};
const FW = 56, FH = 40, CX = 27, GY = FH - 1; // one figure's grid: feet on the last row, its centre column
const thick = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0 + 1, y0, x1 + 1, y1, ch); };
const block = (g, x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };

// Who is who. tall: rows added to the legs; half: half the body's width.
const ROLES = {
  stout: { coat: "W", shade: "V", legs: "T", half: 6, leg: 7, body: 9, cook: true, hair: "H", stache: true },
  chef: { coat: "W", shade: "V", legs: "T", half: 4, leg: 9, body: 9, cook: true, hair: "a", long: true },
  lad: { coat: "Y", shade: "J", legs: "T", half: 4, leg: 8, body: 9, apron: true, hair: "b" },
  dame: { coat: "Y", shade: "J", legs: "m", half: 4, leg: 7, body: 9, apron: true, hair: "G", bun: true },
  grandpa: { coat: "B", shade: "a", legs: "m", half: 4, leg: 7, body: 8, hair: "G", stache: true },
  mother: { coat: "C", shade: "e", legs: "C", half: 4, leg: 7, body: 9, hair: "a", long: true, skirt: true },
  girl: { coat: "R", shade: "d", legs: "s", half: 3, leg: 5, body: 6, hair: "H", long: true, skirt: true, child: true },
  boy: { coat: "U", shade: "z", legs: "T", half: 3, leg: 5, body: 6, hair: "b", child: true },
};
const GUESTS = ["girl", "boy", "mother", "grandpa"];
// One figure into grid g, centred on column cx. q: the pose; w: what the weather adds. Heights are rows above the feet.
function figure(g, cx, role, q, w) {
  const r = ROLES[role], [P, H] = pen(g), rows = (h) => GY - h;
  const cape = w.cape, coat = cape ? "Y" : w.shirt && role === "grandpa" ? "S" : r.coat, shade = cape ? "J" : w.shirt && role === "grandpa" ? "V" : r.shade; // in the heat the jacket is off
  const kneel = q.kneel ? 4 : 0, leg = r.leg - kneel, top = leg + r.body; // top: the shoulders' height
  const lean = q.lean || 0, at = (h) => cx + Math.round(Math.max(0, h - leg) / r.body * lean);
  // legs
  if (kneel) {
    block(g, cx - 5, cx - 1, rows(2), rows(0), r.legs); block(g, cx - 1, cx + 3, rows(leg), rows(2), r.legs);
    block(g, cx + 3, cx + 5, rows(leg), rows(0), r.legs); H(cx + 3, cx + 7, rows(0), "k");
  } else {
    const s = q.step || 0, a = s === 1 ? 2 : s === 3 ? -2 : 0;
    for (let h = 0; h < leg; h++) {
      const d = Math.round(a * (1 - h / leg)), bare = r.legs === "s";
      H(cx - 3 - d, cx - 2 - d, rows(h), h < 1 ? "k" : bare ? "s" : r.legs); H(cx + 1 + d, cx + 2 + d, rows(h), h < 1 ? "k" : bare ? "s" : r.legs);
    }
    H(cx - 4 - a / 2, cx - 2 - a / 2, rows(0), "k"); H(cx + 1 + a / 2, cx + 3 + a / 2, rows(0), "k");
  }
  // body
  for (let h = leg; h < top; h++) {
    const flare = (r.skirt || cape) && h < leg + 3 ? 1 : 0, c = at(h), half = r.half + flare;
    H(c - half + 1, c + half - 1, rows(h), coat); P(c - half + 1, rows(h), shade); P(c - half + 2, rows(h), shade);
  }
  if (cape) for (let h = leg - 3; h < leg; h++) H(cx - r.half, cx + r.half, rows(h), h === leg - 3 ? "J" : "Y");
  if (r.skirt && !cape) for (let h = leg - 3; h < leg; h++) H(cx - r.half, cx + r.half - 1, rows(h), coat);
  if (r.apron && !cape) for (let h = leg - 2; h < top - 3; h++) H(at(h) - 1, at(h) + r.half - 1, rows(h), "W");
  if (r.cook && !cape) for (let h = leg + 1; h < top - 2; h += 2) P(at(h) + 1, rows(h), "M");
  // head
  const hx = at(top) + (q.tilt || 0), hy = top + (q.dip ? -q.dip : 0), head = r.child ? 5 : 6;
  for (let h = 0; h < head; h++) H(hx - 3, hx + 3, rows(hy + h), "s");
  const ey = hy + head - 3;
  if (q.front) { // full face
    P(hx - 2, rows(ey), "k"); P(hx + 1, rows(ey), "k"); H(hx - 1, hx, rows(hy + 1), "d");
    if (r.stache) H(hx - 2, hx + 1, rows(hy + 1), r.hair === "G" ? "G" : "H");
    H(hx - 3, hx + 3, rows(hy + head - 1), r.hair);
    for (let h = r.long ? -3 : 2; h < head - 1; h++) for (const x of r.long ? [hx - 4, hx - 3, hx + 3, hx + 4] : [hx - 3, hx + 3]) P(x, rows(hy + h), r.hair);
  } else {
  if (q.shut) { H(hx, hx + 1, rows(ey), "a"); } else { P(hx + 1, rows(ey), "k"); }
  if (q.mouth) block(g, hx + 1, hx + 2, rows(hy + 1), rows(hy), "d"); else P(hx + 2, rows(hy + 1), "d");
  if (r.stache) H(hx, hx + 4, rows(hy + 1), r.hair === "G" ? "G" : "H");
  H(hx - 3, hx + 2, rows(hy + head - 1), r.hair); for (let h = 1; h < head - 1; h++) P(hx - 3, rows(hy + h), r.hair);
  if (r.long) for (let h = -3; h < head - 1; h++) { P(hx - 3, rows(hy + h), r.hair); P(hx - 4, rows(hy + h), r.hair); }
  if (q.brow) { H(hx - 2, hx + 3, rows(hy + head - 1), "s"); H(hx - 3, hx + 3, rows(hy + head), r.hair); H(hx, hx + 3, rows(hy + head - 1), "k"); } // one brow lifted high, on bare skin
  }
  if (r.bun) block(g, hx - 5, hx - 4, rows(hy + head - 1), rows(hy + head - 3), r.hair);
  if (cape && !r.cook) { // the hood
    H(hx - 4, hx + 3, rows(hy + head), "Y"); H(hx - 3, hx + 1, rows(hy + head + 1), "Y");
    for (let h = -1; h < head; h++) { P(hx - 4, rows(hy + h), "Y"); P(hx - 3, rows(hy + h), "J"); }
  }
  // the tall white hat (limp and bent in rain)
  if (r.cook && !q.bare) {
    const b = hy + head, lift = q.hatDy || 0, x = hx + (q.hatDx || 0), limp = w.limp;
    H(x - 3, x + 3, rows(b + lift), "V");
    for (let h = 1; h < (limp ? 5 : 7); h++) H(x - 3, x + 3, rows(b + h + lift), "W");
    if (limp) { block(g, x - 7, x - 1, rows(b + 7 + lift), rows(b + 4 + lift), "W"); block(g, x - 8, x - 6, rows(b + 6 + lift), rows(b + 2 + lift), "V"); }
    else { H(x - 4, x + 4, rows(b + 6 + lift), "W"); H(x - 5, x + 5, rows(b + 7 + lift), "W"); H(x - 4, x + 4, rows(b + 8 + lift), "W"); H(x - 2, x + 2, rows(b + 9 + lift), "W"); P(x - 1, rows(b + 4 + lift), "V"); P(x + 2, rows(b + 3 + lift), "V"); }
    if (w.snow) { const t = b + (limp ? 8 : 10) + lift, x0 = limp ? x - 7 : x - 4; H(x0, x0 + 8, rows(t), "g"); H(x0 + 1, x0 + 7, rows(t + 1), "n"); H(x0 + 2, x0 + 5, rows(t + 2), "g"); }
  }
  if (w.snow && !r.cook) { const t = hy + head + (cape ? 2 : 0); H(hx - 4, hx + 3, rows(t), "g"); H(hx - 3, hx + 2, rows(t + 1), "n"); }
  if (w.snow) { H(at(top) - r.half + 1, at(top) - 3, rows(top - 1), "n"); }
  // the cook's yellow neckerchief (streaming in the wind), a scarf in the frost
  const nc = at(top - 1);
  if (r.cook) {
    H(nc - 3, nc + 3, rows(top - 1), "Y"); H(nc, nc + 3, rows(top - 2), "Y"); P(nc + 2, rows(top - 3), "J");
    if (w.wind) { const side = (a, b) => (w.blow < 0 ? [nc - b, nc - a] : [nc + a, nc + b]); H(...side(4, 10), rows(top), "Y"); H(...side(5, 9), rows(top - 1), "J"); } // every one of them streams the same way on screen
  }
  if (w.scarf) { H(nc - 4, nc + 4, rows(top - 1), r.child ? "U" : "R"); H(nc - 3, nc + 3, rows(top), r.child ? "U" : "R"); block(g, nc + 2, nc + 3, rows(top - 2), rows(top - 5), r.child ? "U" : "R"); }
  // arms: hands are [dx, height]; the near arm last, so it lies over the body
  const sleeve = cape ? "J" : r.cook ? "V" : shade, arm = (from, to, el) => {
    if (!to) return;
    const sx = at(top - 2) + from, x = cx + to[0], y = rows(to[1]), sy = rows(top - 2);
    const mx = el ? cx + el[0] : Math.round((sx + x) / 2), my = el ? rows(el[1]) : Math.round((sy + y) / 2);
    thick(g, sx, sy, mx, my, sleeve); thick(g, mx, my, x, y, w.rolled && !cape ? "s" : sleeve);
    block(g, x, x + 1, y - 1, y, "s");
  };
  const rest = [[-r.half - 1, leg + 1], [r.half, leg + 1]];
  const hands = q.hands ? q.hands(top, leg) : rest;
  if (w.hold && r.cook && (!q.busy || q.idle)) hands[0] = [-6, top + 8];
  if (q.under) q.under(g, cx, top, leg);
  // a cook whose hands are at something else leaves his pole lying in the pan, before him (1) or behind (-1)
  if (q.rest && r.cook) pole(g, cx + q.rest * 3, 11, cx + q.rest * 24, 7);
  arm(-r.half + 2, hands[0], q.elbows && q.elbows[0]);
  arm(r.half - 2, hands[1], q.elbows && q.elbows[1]);
  if (q.over) q.over(g, cx, top, leg);
}
// ---- things in hands (heights are rows above the feet)
const plateAt = (g, x, h, full = true) => {
  const y = GY - h;
  hl(g, x - 4, x + 4, y, "n"); hl(g, x - 3, x + 3, y + 1, "z"); // a grey-blue foot, so an empty plate shows on a white card
  if (full === "bitten") { hl(g, x - 2, x, y - 1, "E"); px(g, x - 1, y - 2, "F"); }
  else if (full) { hl(g, x - 2, x + 2, y - 1, "E"); hl(g, x - 1, x + 2, y - 2, "E"); hl(g, x + 1, x + 2, y - 3, "F"); }
};
const wedge = (g, x, h) => { hl(g, x, x + 3, GY - h, "E"); hl(g, x + 1, x + 3, GY - h - 1, "F"); };
const eggAt = (g, x, h) => { const y = GY - h; block(g, x, x + 2, y - 3, y, "n"); hl(g, x, x + 2, y, "q"); px(g, x + 1, y - 4, "n"); };
const halfShell = (g, x, h, up) => { const y = GY - h; hl(g, x, x + 3, y, "n"); hl(g, x + 1, x + 2, y + (up ? -1 : 1), "q"); };
// A stirring pole from its butt to its flat end.
const pole = (g, x0, h0, x1, h1) => {
  thick(g, x0, GY - h0, x1, GY - h1, "1"); line(g, x0, GY - h0 + 1, x1, GY - h1 + 1, "2");
  const x = x1 < x0 ? x1 - 2 : x1;
  block(g, x, x + 3, GY - h1 - 1, GY - h1 + 1, "2"); hl(g, x, x + 3, GY - h1 - 1, "1");
};
const spoon = (g, x0, h0, x1, h1) => { thick(g, x0, GY - h0, x1, GY - h1, "3"); block(g, x1, x1 + 2, GY - h1 - 1, GY - h1 + 1, "3"); };
// The round lid, its handle on top where the hand is, reaching out over the pan.
const lid = (g) => {
  const y = GY - 16;
  hl(g, CX + 3, CX + 27, y, "M"); hl(g, CX + 4, CX + 26, y - 1, "m"); hl(g, CX + 7, CX + 23, y - 2, "m"); hl(g, CX + 11, CX + 19, y - 3, "G");
  block(g, CX + 9, CX + 12, y - 6, y - 4, "B");
};
const hold = (a, b, more = {}) => ({ busy: true, hands: () => [a, b], ...more });
const POSES = {
  walk0: { step: 1 }, walk1: {}, walk2: { step: 3 }, walk3: {}, stand: {},
  // cooks: the pole slants from two hands at the belly down into the pan, clear of the face
  poleA: hold([-3, 15], [6, 11], { lean: 1, under: (g) => pole(g, CX - 10, 18, CX + 17, 6) }),
  poleB: hold([2, 14], [10, 11], { lean: 4, dip: 1, under: (g) => pole(g, CX - 5, 17, CX + 22, 6) }),
  poleC: hold([-6, 15], [3, 11], { lean: -2, under: (g) => pole(g, CX - 13, 18, CX + 14, 6) }),
  poleW0: hold([-3, 15], [6, 13], { step: 1, under: (g) => pole(g, CX - 10, 17, CX + 16, 11) }),
  poleW1: hold([-3, 15], [6, 13], { step: 3, under: (g) => pole(g, CX - 10, 17, CX + 16, 11) }),
  // a plate held in one hand, the wedge cut out with the pole in the other and slid on to it
  cut1: hold([-4, 12], [10, 11], { lean: 1, under: (g) => pole(g, CX + 2, 14, CX - 18, 7), over: (g) => plateAt(g, CX + 12, 12, false) }),
  cut2: hold([-4, 12], [10, 11], { under: (g) => pole(g, CX - 12, 11, CX + 2, 13), over: (g) => { plateAt(g, CX + 12, 12, false); wedge(g, CX + 1, 15); } }),
  cut3: hold([-4, 12], [10, 11], { under: (g) => pole(g, CX - 11, 13, CX + 5, 12), over: (g) => plateAt(g, CX + 12, 12) }),
  give: hold([8, 11], [15, 11], { rest: -1, over: (g) => plateAt(g, CX + 12, 12) }),
  takeEmpty: hold([8, 11], [15, 11], { rest: -1, over: (g) => plateAt(g, CX + 12, 12, false) }),
  offer: hold([8, 11], [15, 11], { rest: -1 }),
  wait: { rest: -1 }, // standing by, the pole laid in the pan behind him
  holdHat: { busy: true, rest: 1, hands: (top) => [[-6, top + 8], [6, 11]] },
  laugh: hold([-7, 12], [6, 11], { rest: -1, mouth: true, shut: true, tilt: -2, lean: -1 }),
  peer: hold([-7, 10], [10, 11], { lean: 3, dip: 2 }),
  rubA: hold([-7, 10], [9, 10], { lean: 4, dip: 2 }),
  rubB: hold([-7, 10], [16, 10], { lean: 5, dip: 2 }),
  hat: hold([-5, 24], [6, 24], { elbows: [[-10, 17], [11, 17]] }),
  nodUp: { tilt: -1 }, nodDown: { dip: 3, tilt: 3, shut: true },
  dipSpoon: hold([-6, 11], [11, 12], { idle: true, lean: 3, under: (g) => pole(g, CX + 3, 10, CX + 26, 7), over: (g) => spoon(g, CX + 11, 12, CX + 16, 7) }),
  taste: hold([-6, 11], [8, 15], { idle: true, rest: 1, shut: true, tilt: 1, elbows: [null, [11, 10]], over: (g) => spoon(g, CX + 8, 15, CX + 5, 17) }),
  thumb: hold([-6, 11], [9, 14], { idle: true, rest: 1, shut: true, mouth: true, elbows: [null, [9, 10]], over: (g) => { block(g, CX + 8, CX + 11, GY - 16, GY - 13, "s"); hl(g, CX + 8, CX + 11, GY - 12, "a"); block(g, CX + 9, CX + 10, GY - 20, GY - 17, "s"); px(g, CX + 9, GY - 20, "n"); } }),
  scrape: hold([-6, 10], [14, 10], { lean: 4, dip: 1, over: (g) => spoon(g, CX + 13, 11, CX + 19, 11) }),
  crust: hold([-6, 10], [5, 17], { mouth: true, elbows: [null, [10, 11]], over: (g) => block(g, CX + 5, CX + 7, GY - 19, GY - 17, "F") }),
  peek: hold([-7, 10], [6, 10], { tilt: -4 }),
  match: { kneel: true, busy: true, lean: 2, hands: () => [[3, 8], [9, 7]], over: (g) => { line(g, CX + 9, GY - 7, CX + 25, GY - 2, "c"); block(g, CX + 25, CX + 26, GY - 4, GY - 2, "O"); px(g, CX + 26, GY - 5, "y"); } },
  brow: hold([-7, 9], [3, 21], { rest: 1, dip: 1, shut: true, elbows: [null, [11, 17]] }),
  lid: hold([-7, 9], [10, 22], { rest: 1, elbows: [null, [9, 15]], over: (g) => { lid(g); thick(g, CX + 2, GY - 16, CX + 9, GY - 23, "J"); line(g, CX + 2, GY - 15, CX + 10, GY - 23, "y"); block(g, CX + 9, CX + 12, GY - 24, GY - 22, "s"); } }),
  // volunteers
  egg: hold([-5, 11], [8, 16], { over: (g) => eggAt(g, CX + 7, 17) }),
  crack: hold([-5, 11], [9, 12], { dip: 1, over: (g) => { halfShell(g, CX + 6, 13); halfShell(g, CX + 11, 13); block(g, CX + 9, CX + 10, GY - 12, GY - 10, "E"); } }),
  throwBack: hold([-10, 21], [6, 11], { lean: -1, elbows: [[-9, 14], null], over: (g) => { halfShell(g, CX - 12, 23, true); halfShell(g, CX - 9, 24); } }),
  eggs2: hold([-7, 17], [8, 17], { elbows: [[-9, 12], null], over: (g) => { eggAt(g, CX - 8, 18); eggAt(g, CX + 7, 18); } }),
  crack2: hold([-3, 12], [9, 12], { dip: 2, mouth: true, over: (g) => { halfShell(g, CX - 5, 13); halfShell(g, CX + 8, 13); block(g, CX + 2, CX + 3, GY - 11, GY - 9, "E"); } }),
  oops: hold([-9, 17], [9, 17], { mouth: true, tilt: -2 }),
  brows: hold([-6, 11], [5, 10], { brow: true }),
  sponge: hold([-6, 11], [12, 13], { brow: true, over: (g) => { block(g, CX + 11, CX + 15, GY - 16, GY - 14, "y"); hl(g, CX + 11, CX + 15, GY - 13, "C"); } }),
  take: hold([4, 12], [12, 13]),
  wipe: hold([-5, 11], [9, 10], { lean: 4, dip: 2, over: (g) => { block(g, CX + 8, CX + 13, GY - 11, GY - 9, "y"); hl(g, CX + 8, CX + 13, GY - 8, "C"); } }),
  crate0: hold([3, 11], [10, 11], { step: 1, over: (g) => crateOn(g, CX + 2, 9) }),
  crate1: hold([3, 11], [10, 11], { step: 3, over: (g) => crateOn(g, CX + 2, 9) }),
  crateDown: hold([5, 9], [16, 9], { lean: 3, dip: 2, over: (g) => crateOn(g, CX + 5, 6) }),
  scoop: hold([4, 11], [9, 9], { lean: 4, dip: 1, over: (g) => shovel(g, CX + 4, 12, CX + 13, 3) }),
  tip: hold([3, 11], [9, 12], { lean: 1, over: (g) => shovel(g, CX + 1, 10, CX + 13, 13) }),
  spade: hold([3, 12], [9, 11], { over: (g) => shovel(g, CX + 1, 13, CX + 13, 6) }),
  spadeW0: hold([3, 12], [9, 11], { step: 1, over: (g) => shovel(g, CX + 1, 13, CX + 13, 6) }),
  spadeW1: hold([3, 12], [9, 11], { step: 3, over: (g) => shovel(g, CX + 1, 13, CX + 13, 6) }),
  sackE0: hold([6, 13], [15, 13], { step: 1, over: (g) => sack(g, CX + 5, 0) }),
  sackE1: hold([6, 13], [15, 13], { step: 3, over: (g) => sack(g, CX + 5, 0) }),
  sackHold: hold([6, 13], [15, 13], { over: (g) => sack(g, CX + 5, 0) }),
  sackFull: hold([6, 13], [15, 13], { over: (g) => sack(g, CX + 5, 1) }),
  sackW0: hold([6, 13], [15, 13], { step: 1, over: (g) => sack(g, CX + 5, 1) }),
  sackW1: hold([6, 13], [15, 13], { step: 3, over: (g) => sack(g, CX + 5, 1) }),
  // guests, and whoever hands a plate on: the plate stays at one place from hand to hand
  reach: hold([4, 11], [11, 11]),
  plate: hold([4, 11], [11, 11], { over: (g) => plateAt(g, CX + 8, 12) }),
  mid: hold([-4, 11], [4, 11], { over: (g) => plateAt(g, CX, 12) }),
  plateW0: hold([4, 11], [11, 11], { step: 1, over: (g) => plateAt(g, CX + 8, 12) }),
  plateW1: hold([4, 11], [11, 11], { step: 3, over: (g) => plateAt(g, CX + 8, 12) }),
  eat: { busy: true, dip: 1, shut: true, mouth: true, hands: (top) => [[9, 10], [5, top - 1]], elbows: [null, [9, 8]], over: (g, cx, top) => { plateAt(g, cx + 9, 11); block(g, cx + 5, cx + 6, GY - top - 1, GY - top, "E"); } },
  bite: { busy: true, dip: 1, shut: true, mouth: true, hands: (top) => [[9, 10], [5, top - 1]], elbows: [null, [9, 8]], over: (g, cx, top) => { plateAt(g, cx + 9, 11, "bitten"); block(g, cx + 5, cx + 6, GY - top - 1, GY - top, "E"); } },
  less: hold([4, 11], [11, 11], { over: (g) => plateAt(g, CX + 8, 12, "bitten") }),
  lessW0: hold([4, 11], [11, 11], { step: 1, over: (g) => plateAt(g, CX + 8, 12, "bitten") }),
  lessW1: hold([4, 11], [11, 11], { step: 3, over: (g) => plateAt(g, CX + 8, 12, "bitten") }),
  empty: hold([4, 11], [11, 11], { over: (g) => plateAt(g, CX + 8, 12, false) }),
  emptyW0: hold([4, 11], [11, 11], { step: 1, over: (g) => plateAt(g, CX + 8, 12, false) }),
  emptyW1: hold([4, 11], [11, 11], { step: 3, over: (g) => plateAt(g, CX + 8, 12, false) }),
  warm: { busy: true, front: true, hands: (top) => (top < 13 ? [[-6, 10], [5, 10]] : [[-3, 10], [2, 10]]), elbows: [[-6, 11], [5, 11]] },
};
function crateOn(g, x, h) {
  const y = GY - h;
  block(g, x, x + 11, y - 4, y, "c"); hl(g, x, x + 11, y - 2, "B"); hl(g, x, x + 11, y, "B");
  for (let i = 1; i < 11; i += 3) { hl(g, x + i, x + i + 1, y - 5, "n"); hl(g, x + i, x + i + 1, y - 6, "n"); }
}
function shovel(g, x0, h0, x1, h1) {
  thick(g, x0, GY - h0, x1, GY - h1, "c");
  block(g, x1 - 1, x1 + 5, GY - h1, GY - h1 + 1, "M");
  for (const [dx, dy] of [[0, -1], [1, -2], [3, -1], [4, -2], [2, -1]]) px(g, x1 + dx, GY - h1 + dy, dx % 2 ? "q" : "n");
}
function sack(g, x, full) {
  const y = GY - 13;
  hl(g, x, x + 11, y, "B"); block(g, x + 1, x + 10, y + 1, y + 3, "q");
  block(g, x + (full ? -1 : 2), x + (full ? 12 : 9), y + 4, GY, "q"); hl(g, x + (full ? -1 : 2), x + (full ? 12 : 9), GY, "c");
  if (full) { for (let i = 1; i < 11; i += 2) px(g, x + i, y - 1, i % 4 === 1 ? "n" : "q"); }
}
const COOK = ["walk0", "walk1", "walk2", "walk3", "stand", "poleA", "poleB", "poleC", "poleW0", "poleW1", "cut1", "cut2", "cut3", "give", "takeEmpty", "offer", "holdHat", "wait", "laugh", "brow"];
const PEOPLE = {
  stout: [...COOK, "peer", "rubA", "rubB", "hat", "nodUp", "nodDown", "dipSpoon", "taste", "thumb", "scrape", "crust", "peek", "lid"],
  chef: [...COOK, "match"],
  lad: ["walk0", "walk1", "walk2", "walk3", "stand", "egg", "crack", "throwBack", "eggs2", "crack2", "oops", "take", "wipe", "crate0", "crate1", "crateDown", "brow", "scoop", "tip", "spade", "spadeW0", "spadeW1"],
  dame: ["walk0", "walk1", "walk2", "walk3", "stand", "egg", "crack", "throwBack", "brows", "sponge", "reach", "plate", "mid", "sackE0", "sackE1", "sackHold", "sackFull", "sackW0", "sackW1"],
  guest: ["walk0", "walk1", "walk2", "walk3", "stand", "reach", "plate", "plateW0", "plateW1", "eat", "bite", "less", "lessW0", "lessW1", "empty", "emptyW0", "emptyW1", "warm"],
};
const posesOf = (role) => PEOPLE[GUESTS.includes(role) ? "guest" : role];
// A figure's frames; cut: the rows above the ground hidden by what it stands behind.
const sheet = (role, w, cut = 0) => posesOf(role).map((p) => {
  const g = grid(FW, FH);
  figure(g, CX, role, POSES[p], w);
  const rows = out(g);
  return cut ? rows.map((row, y) => (y > GY - cut ? row.replace(/[^123]/g, ".") : row)) : rows; // what reaches into the pan stays
});
// The two volunteers and the big bowl between them, four hands on it.
// frames: 0 1 walking, 2 held level, 3 4 tipped; 5 6 walking and 7 level, emptied.
const DW = 64, BOWL = 21;
const rimAt = (tipped, i) => (tipped ? Math.round(22 - i * 0.3) : 17);
const duoFrame = (f, w) => {
  const g = grid(DW, FH), tipped = f === 3 || f === 4, full = f < 5, B = BOWL;
  // where the hands lie on the bowl: two at each end
  const ends = [[0, 3], [4, 6], [21, 2], [17, 5]].map(([i, d]) => [B + i, Math.max(10, rimAt(tipped, i) - d)]);
  const q = (hands, step) => ({ busy: true, step, hands: () => hands, mouth: false });
  const s0 = f === 0 || f === 5 ? 1 : f === 1 || f === 6 ? 3 : 0;
  figure(g, 14, "lad", q([0, 1].map((k) => [ends[k][0] - 14, ends[k][1]]), s0), w);
  const right = grid(DW, FH);
  figure(right, 14, "dame", q([3, 2].map((k) => [50 - ends[k][0], ends[k][1]]), s0 ? 4 - s0 : 0), w);
  right.forEach((row, y) => mirror([row.join("")])[0].split("").forEach((c, x) => { const nx = x + 1; if (c !== "." && nx < DW) g[y][nx] = c; }));
  for (let i = 0; i < 22; i++) { // the bowl
    const x = B + i, rim = rimAt(tipped, i);
    for (let k = 0; k < 7; k++) if (i >= k / 2 && i <= 21 - k / 2) px(g, x, GY - rim + k, k === 0 ? (full ? "E" : "n") : k === 1 ? "n" : "U");
    if (full && !tipped && i > 3 && i < 18) px(g, x, GY - rim - 1, "E");
    if (f === 3 && i > 9) px(g, x, GY - rim - 1, "E");
  }
  for (const [x, h] of ends) block(g, x - (x > B + 10 ? 1 : 0), x + (x > B + 10 ? 0 : 1), GY - h - 1, GY - h, "s");
  return out(g);
};
const duoSheet = (w) => [0, 1, 2, 3, 4, 5, 6, 7].map((f) => duoFrame(f, w));
// The egg falling from the bowl's low lip into the pan.
const STREAM = [
  ["EEF..", "EyF..", ".EEF.", ".EEF.", ".EyF.", ".EEF.", ".EEF.", ".EyF.", "yEEEy"],
  ["EEF..", "EEF..", ".EyF.", ".EEF.", ".EEF.", ".EyF.", ".EEF.", ".EEF.", "EyEyE"],
];
// No card: two cooks walk with a long pole on their shoulders, a crate of eggs hung from it.
const porterSheet = (w) => [0, 1, 2, 3].map((f) => {
  const g = grid(70, FH), q = (h) => ({ step: f % 2 ? 0 : f ? 3 : 1, busy: true, hands: (top) => [[-6, top - 8], [h, top + 1]] });
  figure(g, 14, "stout", q(6), w); figure(g, 54, "chef", q(-7), w);
  thick(g, 6, GY - 16, 63, GY - 18, "c"); line(g, 6, GY - 15, 63, GY - 17, "B");
  line(g, 30, GY - 16, 29, GY - 11, "a"); line(g, 38, GY - 16, 40, GY - 11, "a");
  crateOn(g, 29, 5);
  return out(g);
});

// ---- the pan, seen a little from above: w art px wide. s: fill, fire (0 laid, 1-3 flames, 4 night), hat, cat, face.
const HANDLE = 14, PH = 26, PG = PH - 1;
function panArt(w, s, snow) {
  const g = grid(w + HANDLE, PH), mid = w >> 1, row = (h) => PG - h;
  // the legs
  for (const x of [5, w - 7]) block(g, x, x + 1, row(2), row(0), "N");
  // the wood and the fire, under the middle only
  const f = mid - 10;
  hl(g, f, f + 20, row(0), "B"); hl(g, f + 2, f + 18, row(1), "a");
  for (let i = 1; i < 20; i += 4) px(g, f + i, row(0), "c");
  if (s.fire >= 1 && s.fire <= 3) {
    const n = [0, 1, 3, 5][s.fire];
    for (let i = 0; i < n; i++) {
      const x = mid - (n - 1) * 2 + i * 4, tall = i % 2 ? 2 : 3;
      for (let h = 1; h <= tall; h++) hl(g, x - (h < tall ? 2 : 0), x + (h < tall ? 1 : 0), row(h), h === 1 ? "O" : h < tall ? "F" : "y");
    }
    hl(g, mid - n * 2 - 1, mid + n * 2, row(0), "R");
  }
  if (s.fire === 4) { block(g, f, f + 20, row(1), row(0), "m"); for (const x of [mid - 6, mid - 1, mid + 5]) px(g, x, row(1), "R"); }
  // the pan: bottom, front rim at knee height, the round inside, the back rim
  const span = (h, inset, ch) => hl(g, inset, w - 1 - inset, row(h), ch);
  span(3, 6, "N"); span(4, 2, "M"); span(5, 0, "m");
  const fill = { clean: "M", warm: "M", liquid: "E", folds: "E", gold: "F", empty: "M" }[s.fill];
  span(6, 0, "m"); span(7, 1, "m"); span(8, 3, "m"); span(9, 10, "G");
  span(6, 3, fill); span(7, 4, fill); span(8, 7, fill);
  if (s.fill === "clean") { hl(g, 10, 20, row(8), "G"); hl(g, 8, 12, row(7), "G"); }
  if (s.fill === "warm") for (let x = 9; x < w - 9; x += 7) hl(g, x, x + 2, row(6 + (x % 3)), "G");
  if (s.fill === "liquid") for (let x = 8; x < w - 8; x += 9) hl(g, x, x + 2, row(6 + (x % 3)), "y");
  if (s.fill === "folds") for (let x = 6, i = 0; x < w - 10; x += 8, i++) { const h = 6 + (i % 2); hl(g, x + 1, x + 4, row(h + 1), "y"); px(g, x, row(h), "F"); px(g, x + 5, row(h), "F"); hl(g, x + 2, x + 6, row(h), "F"); }
  if (s.fill === "gold") for (let x = 7, i = 0; x < w - 10; x += 7, i++) { const h = 6 + (i % 2); hl(g, x, x + 3, row(h), "E"); hl(g, x + 1, x + 2, row(h + 1), "y"); px(g, x + 3, row(h), "c"); }
  for (let i = 0; i < (s.gap || 0); i++) { const x = 5 + i * 5; block(g, x, x + 3, row(8), row(7), "M"); hl(g, x + 1, x + 2, row(6), "M"); } // where wedges were cut out
  if (s.fill === "empty") { span(6, 3, "B"); hl(g, 4, 7, row(7), "B"); hl(g, w - 8, w - 5, row(7), "B"); hl(g, 8, 10, row(8), "B"); hl(g, w - 11, w - 9, row(8), "B"); span(9, 10, "B"); for (let x = 12; x < w - 10; x += 11) px(g, x, row(7), "c"); }
  // the long handle
  block(g, w - 1, w + HANDLE - 1, row(6), row(5), "M"); block(g, w + HANDLE - 4, w + HANDLE - 1, row(6), row(5), "B");
  if (s.hat) { // a tall pleated cook's hat, set down over the handle
    const x = w + 3;
    block(g, x + 1, x + 7, row(13), row(6), "W"); hl(g, x + 1, x + 7, row(7), "V"); hl(g, x + 1, x + 7, row(6), "V");
    block(g, x - 1, x + 9, row(17), row(14), "W"); hl(g, x + 1, x + 7, row(18), "W");
    for (const i of [2, 5]) for (let h = 9; h <= 16; h++) px(g, x + i + 1, row(h), "V");
    if (snow) hl(g, x + 1, x + 7, row(18), "n");
  }
  if (s.face) { // his own face, dim in the polished iron: hat, eyes and moustache
    hl(g, 22, 26, row(10), "3"); hl(g, 21, 27, row(9), "3");
    for (let h = 5; h <= 8; h++) hl(g, h === 5 ? 23 : 22, h === 5 ? 25 : 26, row(h), "4");
    px(g, 23, row(7), "N"); px(g, 25, row(7), "N"); hl(g, 22, 26, row(6), "H");
  }
  if (s.cat) CAT_CURL.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") px(g, mid - 8 + x, row(13) + y, c); }));
  return out(g);
}
const CAT_WALK = [
  ["..........O.O.", "..........OOOO", "O.........OkOk", "O.........OOOO", ".OOOOOOOOOOOn.", "..OFOOOFOOOO..", "..OOOOOOOOOO..", "..O.O....O.O..", "..n.n....n.n.."],
  ["..........O.O.", ".O........OOOO", "O.........OkOk", "O.........OOOO", ".OOOOOOOOOOOn.", "..OFOOOFOOOO..", "..OOOOOOOOOO..", "...OO.....OO..", "...nn.....nn.."],
  ["..............", "..............", "O.............", "O.............", ".OOOOOOOO.....", "..OFOOOFOOO...", "..OOOOOOOOOOOO", "..O.O...O.OkOk", "..n.n...n.OOOn"],
];
const CAT_CURL = ["..........O...O.", "..........OOOOO.", "....OOOOOOOOOOOO", "..OOOFOOOFOOkOkO", ".OOOOOOOOOOOOnOO", ".OFOOOFOOOOOOOO.", "..nnOOOOOOOOOO..", "....nnnnnnn....."];
// The table with its cloth and six bowls, a crate on the ground beside it; folded against the wall at night.
const TW = 46, TH = 34, TG = TH - 1;
function tableArt(s) {
  const g = grid(76, TH), row = (h) => TG - h, T = 14;
  if (s.folded) { // the table tipped up on its long edge, its legs folded flat on it, the cloth folded over the top
    for (let h = 1; h <= 17; h++) { const d = Math.round(h / 4); hl(g, T + d, T + TW - 1 + d, row(h), h % 6 === 0 ? "B" : "c"); }
    for (const x of [T + 6, T + TW - 18]) { line(g, x, row(4), x + 12, row(12), "a"); line(g, x, row(5), x + 12, row(13), "a"); }
    block(g, T + 6, T + 16, row(19), row(12), "W"); hl(g, T + 6, T + 16, row(15), "V"); hl(g, T + 6, T + 16, row(12), "V");
    hl(g, T - 2, T + TW + 6, row(0), "M");
    return out(g);
  }
  const lean = s.wind ? 4 : 0;
  for (const x of [T + 2, T + TW - 4]) block(g, x, x + 1, row(2), row(0), "B");
  for (let h = 2; h <= 8; h++) { const d = Math.round(((8 - h) / 6) * lean); hl(g, T + d, T + TW - 1 + d, row(h), h === 2 ? "V" : "W"); for (let x = T + 6; x < T + TW; x += 11) px(g, x + d, row(h), h < 7 ? "V" : "W"); }
  hl(g, T, T + TW - 1, row(9), "n"); hl(g, T, T + TW - 1, row(8), "V");
  for (let i = 0; i < 6; i++) { const x = T + 2 + i * 7; hl(g, x, x + 5, row(12), i < s.full ? "E" : "v"); hl(g, x, x + 5, row(11), "U"); hl(g, x + 1, x + 4, row(10), "U"); }
  if (s.yolk) { hl(g, T + 33, T + 38, row(8), "y"); block(g, T + 34, T + 36, row(8), row(6), "y"); px(g, T + 35, row(5), "y"); }
  for (const [h, on] of [[0, true], [6, s.crate]]) if (on) {
    block(g, 0, 11, row(h + 4), row(h), "c"); hl(g, 0, 11, row(h + 2), "B"); hl(g, 0, 11, row(h), "B");
    for (let i = 1; i < 11; i += 3) { hl(g, i, i + 1, row(h + 5), "n"); hl(g, i, i + 1, row(h + 6), s.snow ? "n" : "q"); }
  }
  if (s.snow) { const t = s.crate ? 13 : 7; hl(g, 0, 11, row(t), "g"); hl(g, 1, 10, row(t + 1), "n"); }
  if (s.poles) for (const x of [28, 34]) { line(g, x, row(31), x + 10, row(1), "c"); block(g, x + 8, x + 11, row(2), row(0), "B"); }
  return out(g);
}
// The heap of half shells, h rows high.
function heapArt(h, snow) {
  const g = grid(26, 14);
  for (let y = 0; y < h; y++) {
    const half = Math.max(2, Math.round(12 * (1 - y / (h + 2))));
    for (let x = 13 - half; x < 13 + half; x++) {
      const k = (x * 7 + y * 5) % 11;
      px(g, x, 13 - y, snow && y >= h - 2 ? (y === h - 1 ? "n" : "g") : k < 4 ? "n" : k < 7 ? "q" : k < 9 ? "c" : k < 10 ? "W" : "B");
    }
    if (y === h - 1) for (let x = 13 - half; x < 13 + half; x += 3) px(g, x, 12 - y, snow ? "n" : "W");
  }
  return out(g);
}
const SHELL = [["nn...", "nqqqn", ".qqq."], ["...nn", "nqqqn", ".qqq."]];
const BREATH = [[".zzz.", "znnnz", ".zzz."]];
const STEAM = [["...zz....", ".zznnz...", "znnnnnzz.", "znnnnnnnz", ".zznnnzz.", "...zzz..."]];
const LANTERN_ART = [["..MMM..", ".M...M.", ".MMMMM.", ".MyyyM.", ".MyOyM.", ".MyyyM.", "MMMMMMM"]];
const art = (frames) => ({ frames, pal: OM_PAL });
const ART = {
  ...Object.fromEntries(Object.keys(ROLES).map((r) => [r, art(sheet(r, {}))])),
  duo: art(duoSheet({})), porters: art(porterSheet({})), cat: art(CAT_WALK),
  pan: art([panArt(58, { fill: "gold", fire: 3 }, false)]), table: art([tableArt({ crate: true })]), heap: art([heapArt(9, false)]),
  shell: art(SHELL), stream: art(STREAM), breath: art(BREATH), steam: art(STEAM), lantern: art(LANTERN_ART),
};
const sprites = lazyArt(ART);
const made = new Map();
// A sheet for this weather (or a pan in this state), painted once.
const paintOnce = (key, frames) => { if (!made.has(key)) made.set(key, lazyArt({ a: art(frames()) })); return made.get(key)().a; };

// ---- the story (pure)
// The scene of this part of the day; in the morning the opener (cracking) and the scene (stirring) take turns.
function plan(ctx) {
  const small = smallHours(ctx), phase = ctx.phase;
  if (!small && phase === "morning") return { opener: "crack", scene: "stir" };
  return { scene: small ? "pan" : phase === "dawn" ? "fire" : phase === "dusk" ? "sweep" : phase === "night" ? "embers" : "share" };
}
function weatherOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", cold = ctx.band === "freezing", hot = ctx.band === "hot";
  const snow = f === "snow", wind = windOf(ctx) >= 2 && !wet, fog = f === "fog";
  return {
    wet, storm: f === "storm", snow, wind, fog, cold, hot,
    look: { cape: wet, limp: wet, snow, scarf: cold, wind: windOf(ctx) >= 2, rolled: hot && !wet, shirt: hot && !wet, hold: windOf(ctx) >= 2 && !wet },
    quick: f === "storm" ? 1.6 : 1, steam: wet ? 4 : 2,
  };
}
// The pan's state when a scene begins.
const PAN_AT = {
  pan: { fill: "clean", fire: 0 }, fire: { fill: "clean", fire: 0 }, crack: { fill: "warm", fire: 3 }, stir: { fill: "warm", fire: 3 },
  share: { fill: "gold", fire: 3 }, sweep: { fill: "empty", fire: 2 }, embers: { fill: "empty", fire: 4, hat: true },
};
// How high the heap stands, in art rows: by the part of the day, and in the morning by the eggs cracked.
const heapRows = (scene, eggs) => (scene === "crack" || scene === "stir" ? Math.min(7, 3 + Math.floor(eggs / 3)) : scene === "share" || scene === "sweep" ? 9 : 0);
// The stage on a card w px wide: the pan (its art width, its left edge), how many cooks, whether the table fits beside it.
function stageOn(w) {
  if (w < 200) return null;
  const narrow = w < 300, panW = narrow ? Math.max(33, Math.min(66, Math.floor((w - 100) / 2))) : 58, px2 = panW * 2, side = w >= 460;
  const panL = narrow ? w - px2 - 34 : Math.min(130, w - px2 - 60);
  return { narrow, panW, panL, panR: panL + px2, cooks: narrow ? 1 : 2, side, tableL: side ? Math.min(w - 156, panL + px2 + 40) : null };
}
const tableOn = (w) => Math.max(0, Math.round((w - 152) / 2)); // the crate's left on a card of its own

// ---- the decorations
const BOX_H = 70;
const FOG_GLOW = "radial-gradient(circle, rgba(255,140,30,.85) 0%, rgba(255,160,50,.5) 40%, rgba(255,180,90,0) 70%)";
function drawPan(box) {
  const d = box.data, s = d.s, c = box.card, at = stageOn(c.width);
  if (!at) { box.el.innerHTML = ""; return; }
  const sp = paintOnce(`pan:${at.panW}:${JSON.stringify(s)}:${d.snow}`, () => [panArt(at.panW, s, d.snow)]);
  const left = at.panL - 2, mid = at.panL + at.panW;
  let html = "";
  if (s.fire >= 1) html += steadyGlowHtml(d.fog ? 110 : s.fire === 4 ? 24 : 46, mid, box.h - 8, { opacity: s.fire === 4 ? 0.4 : d.fog ? 1 : 0.8, attrs: 'data-glow="fire"', ...(d.fog ? { bg: FOG_GLOW } : {}) });
  html += imgHtml(sp, left, box.h - sp.h, { attrs: `data-pan data-fill="${s.fill}" data-fire="${s.fire}" data-hat="${s.hat ? 1 : 0}" data-cat="${s.cat ? 1 : 0}"` });
  if (s.lantern) {
    const l = sprites().lantern, x = Math.max(2, at.panL - 26);
    html += steadyGlowHtml(34, x + l.w / 2, box.h - 8, { opacity: 0.9 }) + imgHtml(l, x, box.h - l.h, { attrs: "data-lantern" });
  }
  box.el.innerHTML = html;
  if (at.side) box.el.insertAdjacentHTML("beforeend", tableHtml(box, d, at.tableL));
}
function tableHtml(box, d, x) {
  const t = d.t, sp = paintOnce(`table:${JSON.stringify(t)}`, () => [tableArt(t)]);
  let html = imgHtml(sp, x, box.h - sp.h, { attrs: `data-table data-poles="${t.poles ? 1 : 0}" data-folded="${t.folded ? 1 : 0}"` });
  if (d.heap) {
    const h = paintOnce(`heap:${d.heap}:${d.snow}`, () => [heapArt(d.heap, d.snow)]);
    html += imgHtml(h, x + 112, box.h - h.h, { attrs: `data-heap="${d.heap}"` });
  }
  return html;
}
const drawTable = (box) => { box.el.innerHTML = tableHtml(box, box.data, tableOn(box.card.width)); };
const onStage = (run, k) => (cards) => cards.filter((c) => c.el === run.of[k]);
// The cards for this window (kept by element): the pan's, and the table's where the pan's has no room for both.
function cardsFor(run) {
  const st = run.of || (run.of = { pan: null, table: null });
  const all = DECOR.forPass(run.owner).filter((c) => c.room >= 72);
  let pan = all.find((c) => c.el === st.pan && c.width >= 200);
  if (!pan) {
    const spot = { w: 260, up: 56 };
    pan = blankFirst(upperCards(all, 300, 0.95), spot)[0] || blankFirst(upperCards(all, 200, 0.95), spot)[0] || null;
    st.pan = pan && pan.el;
  }
  if (!pan) return { pan: null, table: null };
  let table = null;
  if (pan.width < 460) {
    table = all.find((c) => c.el === st.table && c.el !== pan.el) || blankFirst(upperCards(all.filter((c) => c.el !== pan.el), 200, 0.95), { w: 160, up: 40 })[0] || null;
  }
  st.table = table && table.el;
  return { pan, table };
}
function setStage(run, K, data) {
  const st = run.of, o = { zone: "top", inset: 0, sink: 2, h: BOX_H, grow: fadeIn, leave: fadeOut };
  const make = (k, id, draw) => {
    if (!st[k] || st[k].dead) st[k] = run.decorate({ ...o, id, data: { ...data }, pick: onStage(run, k === "panD" ? "pan" : "table"), draw });
    else { Object.assign(st[k].data, data); DECOR.redraw(st[k]); }
  };
  make("panD", "of-pan", drawPan);
  if (K.table) make("tableD", "of-table", drawTable);
}
// Change what stands, by a cross-fade.
const panTo = (X, more, ms = 900) => fadeFrame(X.run, X.run.of.panD, { ...X.run.of.panD.data.s, ...more }, ms, "s");
const tableData = (X) => (X.K.table ? X.run.of.tableD : X.run.of.panD);
function setTable(X, more, ms = 500) {
  const d = tableData(X);
  if (!d || d.dead) return;
  return fadeFrame(X.run, d, { ...d.data.t, ...more }, ms, "t");
}
function setHeap(X, rows) { const d = tableData(X); if (d && !d.dead && d.data.heap !== rows) { d.data.heap = rows; DECOR.redraw(d); } }

// ---- the figures
const WALK = 62;
const idx = (role, pose) => posesOf(role).indexOf(pose);
// In the wind the neckerchiefs stream one way on screen, so a cook has a sheet for each way he faces.
const sheetFor = (X, role, cut, dir = 1) => {
  const look = ROLES[role].cook && X.W.look.wind ? { ...X.W.look, blow: dir < 0 ? -1 : 1 } : X.W.look;
  return paintOnce(`${role}:${JSON.stringify(look)}:${cut}`, () => sheet(role, look, cut));
};
function wearFor(X, a, dir) {
  if (!a.role) return;
  const sp = sheetFor(X, a.role, a.cut || 0, dir);
  if (a.sheet !== sp) { X.C.swap(a, sp); a.sheet = sp; }
}
// Whoever is where the pan stands (or, a.zone, the table) is behind it: clipped below its top.
function hideBehind(X, a) {
  follow(X.run, a.el, (pos, el) => {
    const z = a.zone || X.zone;
    let clip = "";
    if (z && !a.free && Math.abs(pos.y - z.y) < 6) {
      const x0 = Math.round(z.x0 - pos.left), x1 = Math.round(z.x1 - pos.left), top = Math.round(pos.h - z.rows * 2);
      if (x1 > -60 && x0 < pos.w + 60) clip = `polygon(-90px -90px, ${pos.w + 90}px -90px, ${pos.w + 90}px ${pos.h + 30}px, ${x1}px ${pos.h + 30}px, ${x1}px ${top}px, ${x0}px ${top}px, ${x0}px ${pos.h + 30}px, -90px ${pos.h + 30}px)`;
    }
    if (el.style.clipPath !== clip) el.style.clipPath = clip;
  }, 30);
}
function person(X, role, name = role) {
  const sp = sheetFor(X, role, 0);
  const a = X.C.actor(sp, name, { speed: WALK, cycle: 520, dress: (el) => LOOKS.dress(X.run, el, X.clothes, { umbrella: null, sweat: false }) });
  a.role = role;
  a.sheet = sp;
  a.el.style.opacity = "0";
  a.el.style.zIndex = ROLES[role].cook ? "3" : GUESTS.includes(role) ? "1" : "2";
  hideBehind(X, a);
  if (X.W.cold) breathes(X, a);
  return a;
}
function breathes(X, a) {
  const up = ROLES[a.role].child ? 22 : ROLES[a.role].cook ? 34 : 32; // the mouth above the feet, px
  follow(X.run, a.el, breather(X.run, [9, a.h - up], { every: 1100, fx: (run, x, y) => { rise(run, run.stage, sprites().breath, x + (a.d > 0 ? 4 : -4), y + 4, { dx: a.d > 0 ? 6 : -6, up: 8, ms: 1000, clear: true }); } }));
}
const pose = (X, a, p, dir = a.d) => { wearFor(X, a, dir); X.C.pose(a, idx(a.role, p), dir); };
const wait = async (X, ms) => $(X.C.wait(ms));
const fade = (X, a, from, to, ms = 350) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
// The walk with something in the hands: two frames, step and step.
const carry = async (X, a, x, a0, stop) => {
  const d = Math.sign(x - a.x) || a.d, i = idx(a.role, a0);
  wearFor(X, a, d);
  X.C.cycle(a, i, 2, 420, d);
  const x0 = a.x, ms = (Math.abs(x - x0) / a.speed) * 1000;
  a.x = x;
  await $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms));
  pose(X, a, stop, d);
};
const walk = async (X, a, x, d) => {
  wearFor(X, a, Math.sign(x - a.x) || a.d);
  await $(X.C.walk(a, null, x));
  pose(X, a, "stand", d || a.d);
};
// Fade in standing on the card at x0, then walk (holding `gait` if given) to x.
async function enter(X, a, x0, x, y, o = {}) {
  const d = Math.sign(x - x0) || 1;
  X.C.place(a, x0, y, d);
  pose(X, a, o.still || "stand", d);
  if (X.W.fog) mistOff(X, a);
  await $(fade(X, a, 0, 1));
  if (o.gait) await carry(X, a, x, o.gait, o.stop || "stand");
  else await walk(X, a, x);
}
// In fog the top of a figure, the tall hat first, clears before the rest.
function mistOff(X, a) {
  const st = a.el.sq.style, at = (y) => ({ maskPosition: `0px ${y}px` });
  Object.assign(st, { maskImage: "linear-gradient(#000 100px, transparent 140px)", maskSize: "100% 260px", maskRepeat: "no-repeat", maskPosition: "0px -118px" });
  X.run.later(200, () => X.run.fx(a.el.sq, [at(-118), at(-100), at(0)], { duration: 2600, fill: "forwards" }).finished.then(() => { st.maskImage = ""; }, () => {}));
}
async function goOff(X, a, x, gait) {
  if (gait) await carry(X, a, x, gait, gait);
  else await walk(X, a, x);
  await $(fade(X, a, 1, 0));
}
// Standing behind the pan with something reaching into it (or out again): a
// sheet without the rows the pan hides, but for the pole or spoon. Both
// ways only where the whole figure is within the pan. The clip stays on while
// one sheet fades into the other, so no legs show.
const behind = (X, a, rows) => {
  a.cut = rows;
  if (!rows) a.free = false;
  wearFor(X, a, a.d);
  if (rows) X.run.later(900, () => { if (a.cut) { a.free = true; a.el.style.clipPath = ""; } });
};
const CUT = 10, TCUT = 9; // rows hidden behind the pan's far rim, and behind the table

// Clouds of steam rising off the pan, leaning in the wind.
function steam(X, x, y) {
  const lean = X.W.wind || X.W.storm;
  for (let i = 0; i < X.W.steam; i++) {
    rise(X.run, X.run.stage, sprites().steam, x + (i - X.W.steam / 2) * 22 + Math.random() * 10, y - (i % 2) * 6, { dx: lean ? 46 : (i % 2 ? 5 : -5), up: lean ? 24 : 34, ms: 1500, delay: i * 120, op: 0.9, clear: true });
  }
}
const porters = (X) => paintOnce(`porters:${JSON.stringify(X.W.look)}`, () => porterSheet(X.W.look));
async function passing(X) {
  const a = X.C.actor(porters(X), "porters", { speed: 40, cycle: 640 });
  if (X.W.cold) follow(X.run, a.el, breather(X.run, [[30, a.h - 40], [-30, a.h - 40]], { every: 700, fx: (run, x, y) => { rise(run, run.stage, sprites().breath, x, y + 4, { up: 8, clear: true }); } }));
  await $(X.C.stroll(a, 1, Math.min(16000, ((innerWidth + a.w) / 46) * 1000)));
}

// ---- the scenes
// Small hours: the stout cook polishes the clean cold pan.
async function panScene(X) {
  const c = person(X, "stout"), L = X.l + 14, at = X.at;
  const home = X.px + at.panL + 20;
  await enter(X, c, L, X.px + at.panL - 10, X.y);
  await walk(X, c, X.px + at.panR + 30); // behind the pan and out at the other end
  await wait(X, 500);
  await walk(X, c, home, 1);
  behind(X, c, CUT);
  await wait(X, 500);
  pose(X, c, "rubA", 1);
  for (let i = 0; i < 3; i++) { rise(X.run, X.run.stage, sprites().breath, c.x + 26, X.y - 20, { dx: 8, up: 8, ms: 900, clear: true }); await wait(X, 450); }
  for (let i = 0; i < 8; i++) { pose(X, c, i % 2 ? "rubB" : "rubA", 1); await wait(X, 300); }
  panTo(X, { face: true }, 500);
  pose(X, c, "peer", 1);
  await wait(X, 2000);
  pose(X, c, "hat", 1);
  await wait(X, 1300);
  for (let i = 0; i < 2; i++) { pose(X, c, "nodDown", 1); await wait(X, 450); pose(X, c, "nodUp", 1); await wait(X, 450); }
  panTo(X, { face: false }, 500);
  behind(X, c, 0);
  await goOff(X, c, L);
}
// Dawn: the fire is lit under the pan; a crate of eggs comes in.
async function fireScene(X) {
  const cook = person(X, "chef"), mid = X.px + X.at.panL + X.at.panW;
  cook.free = true; // he kneels at the pan's end and reaches the match in under it
  await enter(X, cook, X.l + 14, mid - 66, X.y);
  pose(X, cook, "match", 1);
  await wait(X, 1400);
  for (const f of [1, 2, 3]) { await $(panTo(X, { fire: f }, 700)); await wait(X, 700); }
  pose(X, cook, "stand", 1);
  cook.free = false;
  await wait(X, 700);
  await goOff(X, cook, X.l + 14);
  const lad = person(X, "lad"), onTable = !!X.tx, y = onTable ? X.ty : X.y;
  const l = onTable ? X.tl : X.l, crateX = onTable ? X.tx + 12 : X.px + Math.max(14, X.at.panL - 26);
  // he sets it on the crate that stands by the table already: at just that place
  const stand = crateX - (onTable || X.at.side ? 22 : 18);
  await enter(X, lad, l + 14, stand, y, { gait: "crate0", stop: "crate0", still: "crate0" });
  pose(X, lad, "crate0", 1);
  await wait(X, 300);
  pose(X, lad, "crateDown", 1);
  await wait(X, 600);
  if (onTable || X.at.side) await $(setTable(X, { crate: true }, 300));
  pose(X, lad, onTable || X.at.side ? "stand" : "crateDown", 1);
  await wait(X, 500);
  pose(X, lad, "brow", 1);
  await wait(X, 1600);
  pose(X, lad, "stand", 1);
  await wait(X, 300);
  if (onTable || X.at.side) await goOff(X, lad, l + 14);
  else await goOff(X, lad, l + 14, "crate0");
}
// Morning, the first: two crack eggs side by side.
async function crackScene(X) {
  if (X.tx == null) return stirScene(X);
  const y = X.ty, lx = X.tx + 46, rx = X.tx + 96, end = X.tl + 14;
  const man = person(X, "lad"), dame = person(X, "dame");
  const zone = { x0: X.tx + 28, x1: X.tx + 120, y, rows: TCUT };
  man.zone = dame.zone = zone;
  await Promise.all([
    enter(X, man, end, rx, y),
    wait(X, 900).then(() => enter(X, dame, end, lx, y)),
  ]);
  const bowls = () => setTable(X, { full: Math.min(6, Math.ceil((X.D.st.eggs || 0) / 2)) }, 200);
  const toss = (a) => {
    const S = sprites(), from = { x: a.x - 20, y: y - 44 }, to = { x: X.tx + 140 + Math.random() * 12, y: y - 6 };
    X.C.toss(S.shell, Math.random() < 0.5 ? 0 : 1, from, to, 18, 700, { spin: 200 }).then((ok) => {
      if (!ok) return;
      diaryMark(X.D, "eggs", (X.D.st.eggs || 0) + 1);
      setHeap(X, heapRows("crack", X.D.st.eggs));
      bowls();
    }, () => {});
  };
  const egg = async (a, ms) => {
    pose(X, a, "egg", 1); await wait(X, ms);
    pose(X, a, "crack", 1); await wait(X, ms);
    pose(X, a, "throwBack", 1); await wait(X, ms * 0.6); toss(a); await wait(X, ms * 0.4);
  };
  // beat 1: one egg each
  await Promise.all([egg(man, 800), egg(dame, 800)]);
  // beat 2: a look, then faster and faster
  pose(X, man, "stand", -1); pose(X, dame, "stand", 1);
  await wait(X, 800);
  for (const ms of [650, 520, 420, 340, 300]) await Promise.all([egg(man, ms), egg(dame, ms)]);
  // beat 3: two at once, a yolk on the cloth, an eyebrow and a sponge
  pose(X, dame, "stand", 1);
  pose(X, man, "eggs2", 1); await wait(X, 1000);
  pose(X, man, "crack2", 1); await wait(X, 500);
  await $(setTable(X, { yolk: true }, 200));
  pose(X, man, "oops", 1); await wait(X, 800);
  pose(X, dame, "brows", 1); await wait(X, 1300);
  await $(X.C.move(dame.el, [X.C.at(dame, dame.x, y), X.C.at(dame, rx - 30, y)], 400));
  X.C.place(dame, rx - 30, y, 1);
  pose(X, dame, "sponge", 1); pose(X, man, "take", -1); await wait(X, 1000);
  pose(X, dame, "reach", 1); await wait(X, 150);
  pose(X, dame, "stand", 1); pose(X, man, "wipe", 1); await wait(X, 900);
  await $(setTable(X, { yolk: false }, 500));
  await wait(X, 600);
  pose(X, man, "stand", -1);
  await Promise.all([goOff(X, dame, end), wait(X, 700).then(() => goOff(X, man, end))]);
}
// Morning, the second: the big bowl into the pan, the cooks stir, the stout one tastes.
async function stirScene(X) {
  const at = X.at, y = X.y, end = X.l + 14, far = X.r - 14, mid = X.px + at.panL + at.panW, q = X.W.quick;
  await $(panTo(X, { fill: "warm" }, 300));
  const sheetD = paintOnce(`duo:${JSON.stringify(X.W.look)}`, () => duoSheet(X.W.look));
  const duo = X.C.actor(sheetD, "bowl", { speed: 70, cycle: 520, n: 2 });
  duo.el.style.opacity = "0";
  duo.el.style.zIndex = "2";
  hideBehind(X, duo);
  X.C.place(duo, X.l + 36, y, 1);
  X.C.pose(duo, 2, 1);
  await $(fade(X, duo, 0, 1));
  // both ways facing as they stand, so that they never change places
  const bring = async (x, frame, still) => {
    const x0 = duo.x;
    X.C.cycle(duo, frame, 2, 520, 1);
    duo.x = x;
    await $(X.C.move(duo.el, [X.C.at(duo, x0, y), X.C.at(duo, x, y)], (Math.abs(x - x0) / 70) * 1000));
    X.C.pose(duo, still, 1);
  };
  await bring(mid, 0, 2);
  await wait(X, 600);
  X.C.cycle(duo, 3, 2, 260, 1);
  const stream = X.C.actor(sprites().stream, "stream", { speed: 1, cycle: 260, n: 2 });
  stream.el.style.opacity = "0";
  stream.el.style.zIndex = "2";
  X.C.place(stream, mid + 24, y - 14, 1);
  X.C.cycle(stream, 0, 2, 260, 1);
  await $(fade(X, stream, 0, 1, 200));
  for (let i = 0; i < 6; i++) {
    steam(X, mid, y - 20);
    if (i === 1) await $(panTo(X, { fill: "liquid" }, 1200));
    await wait(X, 600);
  }
  await $(fade(X, stream, 1, 0, 200));
  X.C.pose(duo, 7, 1);
  await wait(X, 300);
  await bring(X.l + 36, 5, 7);
  await $(fade(X, duo, 1, 0));
  // the cooks, each at one end with a pole
  const lx = X.px + at.panL + 14, rx = X.px + at.panR - 14;
  const cooks = [person(X, "stout"), ...(at.cooks > 1 ? [person(X, "chef")] : [])];
  setTable(X, { poles: false });
  await Promise.all(cooks.map((c, i) => enter(X, c, i ? far : end, i ? rx : lx, y, { gait: "poleW0", stop: "poleA", still: "poleW0" })));
  cooks.forEach((c, i) => { pose(X, c, "poleA", i ? -1 : 1); behind(X, c, CUT); });
  const slide = (c, x, ms) => {
    const x0 = c.x;
    c.x = x;
    return X.C.move(c.el, [X.C.at(c, x0, y), X.C.at(c, x, y)], ms, "ease-in-out");
  };
  // long strokes, turn and turn about: one pushes across to the other's half and back
  const reach = Math.max(16, Math.min(40, rx - lx - 40));
  const stroke = async (k) => {
    const ms = 850 / q, side = k % cooks.length, c = cooks[side], d = side ? -1 : 1, home = side ? rx : lx;
    cooks.forEach((o, i) => pose(X, o, i === side ? "poleA" : "poleC", i ? -1 : 1));
    steam(X, mid, y - 20);
    pose(X, c, "poleB", d);
    await $(slide(c, home + d * reach, ms));
    pose(X, c, "poleA", d);
    await $(slide(c, home, ms));
  };
  for (let k = 0; k < 4; k++) await stroke(k);
  await $(panTo(X, { fill: "folds" }, 1200));
  for (let k = 0; k < 4; k++) await stroke(k);
  await $(panTo(X, { fill: "gold" }, 1500));
  for (let k = 0; k < 2; k++) await stroke(k);
  const stout = cooks[0];
  if (X.W.hot) { cooks.forEach((c, i) => pose(X, c, "brow", i ? -1 : 1)); await wait(X, 1400); }
  // who does not stir holds his hat in the wind
  cooks.forEach((c, i) => pose(X, c, X.W.look.hold && i ? "holdHat" : "poleA", i ? -1 : 1));
  await wait(X, 300);
  pose(X, stout, "dipSpoon", 1); await wait(X, 1000);
  pose(X, stout, "taste", 1); await wait(X, 1800);
  pose(X, stout, "thumb", 1); await wait(X, 2000);
  cooks.forEach((c, i) => { pose(X, c, "poleW0", i ? -1 : 1); behind(X, c, 0); });
  await Promise.all(cooks.map((c, i) => goOff(X, c, i ? far : end, "poleW0")));
  setTable(X, { poles: true });
}
// Afternoon: plates for everybody, the children first; the grandfather's second.
async function shareScene(X) {
  const at = X.at, y = X.y, far = X.r - 14, two = at.cooks > 1, mid = X.px + at.panL + at.panW;
  const end = at.narrow ? Math.max(12, X.l - 60) : X.l + 12;
  await $(panTo(X, { fill: "gold", gap: 0 }, 300));
  setTable(X, { poles: false });
  const dame = person(X, "dame");
  const chef = two ? person(X, "chef") : person(X, "stout"), stout = two ? person(X, "stout") : null;
  const chefX = X.px + at.panL + 14, rightX = X.px + at.panR - 14;
  const dameX = chefX - 40; // the plate passes from the cook's hands to hers where the two meet
  const slot0 = dameX - 32, gap = Math.max(16, Math.min(23, (slot0 - end) / 3));
  const slot = (k) => Math.max(12, slot0 - k * gap);
  // steam over the pan all the while, more of it in the rain
  let done = false;
  const steaming = (async () => { while (!done) { steam(X, mid, y - 20); await wait(X, X.W.wet ? 1300 : 2200); } })().catch((e) => { if (e !== STOP) throw e; });
  // the line at one end, the children first
  const line4 = GUESTS.map((r) => person(X, r));
  const queue = () => Promise.all(line4.map((g, k) => wait(X, k * 650).then(() => enter(X, g, end, slot(k), y))));
  // in the frost they first warm their hands over the pan, before the cooks come to it
  if (X.W.cold) {
    await Promise.all(line4.map((g, k) => wait(X, k * 450).then(() => enter(X, g, end, X.px + at.panL + 8 + ((at.panW * 2 - 16) * (3 - k)) / 3, y))));
    line4.forEach((g) => pose(X, g, "warm", 1));
    await wait(X, 4200);
  }
  // the cook first, then the volunteer, then the line
  await Promise.all([
    enter(X, chef, end, chefX, y, { gait: "poleW0", stop: "poleA", still: "poleW0" }).then(() => { pose(X, chef, "poleA", 1); behind(X, chef, CUT); }),
    wait(X, 900).then(() => enter(X, dame, end, dameX, y)),
    X.W.cold ? Promise.all(line4.map((g, k) => wait(X, k * 250).then(() => walk(X, g, slot(k), 1)))) : wait(X, 1700).then(() => queue()),
    stout && wait(X, 900).then(() => enter(X, stout, far, rightX, y, { gait: "poleW0", stop: "poleA", still: "poleW0" })).then(() => { pose(X, stout, "poleA", -1); behind(X, stout, CUT); }),
  ]);
  if (X.W.storm && stout) pose(X, stout, "lid", -1);
  else if (X.W.look.hold && stout) pose(X, stout, "holdHat", -1);
  if (X.W.hot) {
    pose(X, chef, "brow", 1); if (stout) pose(X, stout, "brow", -1);
    await wait(X, 1400);
    pose(X, chef, "poleA", 1); if (stout) pose(X, stout, "poleA", -1);
  }
  await wait(X, 500);
  // where they stand and eat, past the pan, the first child farthest
  const spots = line4.map((_, k) => Math.min(X.r - 14, X.px + at.panR + 118) - k * 23);
  const eating = [];
  const eat = (g, ms) => (async () => {
    for (let i = 0; i < ms / 900; i++) { const some = i > 1; pose(X, g, some ? "bite" : "eat", -1); await wait(X, 450); pose(X, g, some || i > 0 ? "less" : "plate", -1); await wait(X, 450); }
  })().catch((e) => { if (e !== STOP) throw e; });
  // a wedge: the empty plate in the cook's hand, cut out of the pan with the pole, slid on
  let cut = 0;
  const serve = async (cook, face) => {
    pose(X, cook, "cut1", face); await wait(X, 650);
    pose(X, cook, "cut2", face); cut++; panTo(X, { gap: Math.min(5, cut) }, 150); await wait(X, 550);
    pose(X, cook, "cut3", face); await wait(X, 550);
    pose(X, cook, "give", face);
  };
  for (let k = 0; k < line4.length; k++) {
    const g = line4[k];
    await serve(chef, -1);
    pose(X, dame, "reach", 1); await wait(X, 450);
    pose(X, dame, "plate", 1); pose(X, chef, "offer", -1); await wait(X, 450);
    pose(X, chef, "poleA", 1);
    pose(X, dame, "mid", 1); await wait(X, 250);
    pose(X, dame, "plate", -1); pose(X, g, "reach", 1); await wait(X, 550);
    pose(X, g, "plate", 1); pose(X, dame, "reach", -1); await wait(X, k ? 500 : 1500);
    pose(X, dame, "stand", -1);
    eating.push(carry(X, g, spots[k], "plateW0", "plate").then(() => eat(g, 11000 - k * 2200)));
    // the line moves up
    await Promise.all(line4.slice(k + 1).map((n, j) => walk(X, n, slot(j), 1)));
  }
  await Promise.all(eating);
  // the grandfather brings his empty plate back and holds it out once more
  const old = line4[3], atRight = stout && !X.W.storm, cook = atRight ? stout : chef;
  const side = atRight ? 1 : -1, hx = (atRight ? rightX : chefX) + side * 40;
  if (!atRight) { await goOff(X, dame, end); }
  pose(X, old, "empty", -1);
  await wait(X, 800);
  await carry(X, old, hx, "emptyW0", "empty");
  pose(X, old, "empty", -side); pose(X, cook, "wait", side); await wait(X, 800);
  pose(X, cook, "laugh", side); await wait(X, 1500);
  pose(X, cook, "takeEmpty", side); pose(X, old, "reach", -side); await wait(X, 500);
  await serve(cook, side); await wait(X, 400);
  pose(X, old, "plate", -side); pose(X, cook, "offer", side); await wait(X, 600);
  pose(X, cook, "poleA", -side);
  await eat(old, 1800);
  // everybody goes
  done = true;
  await steaming;
  if (stout) pose(X, stout, "poleW0", -1);
  pose(X, chef, "poleW0", 1);
  behind(X, chef, 0); if (stout) behind(X, stout, 0);
  await Promise.all([
    atRight && goOff(X, dame, end),
    wait(X, 700).then(() => goOff(X, chef, end, "poleW0")),
    stout && goOff(X, stout, far, "poleW0"),
    ...line4.map((g) => goOff(X, g, g.x > X.px + at.panL ? far : end, "lessW0")),
  ]);
  setTable(X, { poles: true });
}
// Dusk: the shells go into a sack; the stout cook eats the last crust.
async function sweepScene(X) {
  const at = X.at, onTable = X.tx != null;
  const y = onTable ? X.ty : X.y, l = onTable ? X.tl : X.l, r = onTable ? X.tr : X.r;
  const heapX = onTable ? X.tx + 138 : X.px + at.panR + 60;
  const manX = Math.min(r - 34, heapX - 26), dameX = manX - 34;
  const tableBeats = onTable || at.side;
  const dame = person(X, "dame"), man = person(X, "lad"), cook = person(X, "stout");
  const nearEnd = l + 14;
  await Promise.all([
    // he first, to the farther place, so that nobody is walked through
    tableBeats && enter(X, man, nearEnd, Math.max(nearEnd, manX), y, { gait: "spadeW0", stop: "spade", still: "spadeW0" }),
    tableBeats && wait(X, 900).then(() => enter(X, dame, nearEnd, dameX, y, { gait: "sackE0", stop: "sackHold", still: "sackE0" })),
    enter(X, cook, X.r - 14, X.px + at.panR - 14, X.y).then(() => { pose(X, cook, "stand", -1); behind(X, cook, CUT); }),
  ]);
  const work = (async () => {
    if (!tableBeats) return;
    for (let i = 0; i < 6; i++) {
      pose(X, man, "scoop", 1); await wait(X, 650);
      pose(X, man, "tip", -1); await wait(X, 650);
      if (i === 2) pose(X, dame, "sackFull", 1);
      if (onTable || at.side) setHeap(X, Math.max(0, 9 - (i + 1) * 2));
    }
    pose(X, man, "spade", -1);
  })();
  const crust = (async () => {
    for (let i = 0; i < 6; i++) { pose(X, cook, i % 2 ? "scrape" : "stand", -1); await wait(X, 500); }
    pose(X, cook, "scrape", -1); await wait(X, 700);
    pose(X, cook, "crust", -1); await wait(X, 1400);
    pose(X, cook, "peek", -1); await wait(X, 900);
    pose(X, cook, "peek", 1); await wait(X, 900);
    pose(X, cook, "stand", -1);
  })();
  await Promise.all([work, crust]);
  behind(X, cook, 0);
  await Promise.all([tableBeats && goOff(X, dame, nearEnd, "sackW0"), tableBeats && wait(X, 800).then(() => goOff(X, man, nearEnd, "spadeW0")), goOff(X, cook, X.r - 14)]);
}
// Night: the pan cools; a cat comes, sniffs and curls up in it.
async function embersScene(X) {
  const mid = X.px + X.at.panL + X.at.panW, S = sprites();
  const zzz = () => { rise(X.run, X.run.stage, S.breath, mid + 10, X.y - 40, { dx: 12, up: 18, ms: 1800, clear: true }); };
  if (!X.D.st.cat) {
    const cat = X.C.actor(S.cat, "cat", { speed: 34, cycle: 420, n: 2 });
    cat.el.style.opacity = "0";
    X.C.place(cat, X.l + 16, X.y, 1);
    await $(fade(X, cat, 0, 1));
    await $(X.C.walk(cat, null, X.px + X.at.panL - 12));
    for (let i = 0; i < 3; i++) { X.C.pose(cat, 2, 1); await wait(X, 600); X.C.pose(cat, 0, 1); await wait(X, 400); }
    await $(X.C.jump(cat, mid, X.y - 10, 30, 1, 700));
    X.C.pose(cat, 2, 1);
    await wait(X, 500);
    diaryMark(X.D, "cat");
    await Promise.all([panTo(X, { cat: true }, 700), fade(X, cat, 1, 0, 700)]);
  }
  for (let i = 0; i < 4; i++) { await wait(X, 1700); zzz(); }
}
const SCENES = { pan: panScene, fire: fireScene, crack: crackScene, stir: stirScene, share: shareScene, sweep: sweepScene, embers: embersScene };

async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "ofDate"), W = weatherOf(ctx), K = cardsFor(run);
  const p = plan(ctx);
  let scene = p.opener && !((D.st.turn || 0) % 2) ? p.opener : p.scene;
  if (scene === "crack" && K.pan && !K.table && stageOn(K.pan.width).tableL == null) scene = "stir";
  const look = LOOKS.of(ctx);
  if (K.pan) {
    const s = { ...PAN_AT[scene] };
    if (scene === "pan") s.lantern = true;
    if (scene === "embers" && D.st.cat) s.cat = true;
    const t = { poles: true, folded: scene === "embers", crate: scene !== "fire" && scene !== "pan", full: scene === "crack" || scene === "stir" ? Math.min(6, Math.ceil((D.st.eggs || 0) / 2)) : 0, wind: W.wind || W.storm, snow: W.snow };
    setStage(run, K, { s, t, heap: heapRows(scene, D.st.eggs || 0), snow: W.snow, fog: W.fog });
  }
  const pan = K.pan, table = K.table, at = pan && stageOn(pan.width);
  const y = pan ? pan.top - (pan.cap ? 2 : 0) : innerHeight - 4;
  const legs = pan ? [{ c: pan, x0: pan.l + 14, x1: pan.r - 14, y }] : null;
  const ok = await castPass(run, { legs, cards: pan ? [pan] : [], speed: WALK }, async (C) => {
    const X = { run, C, W, D, K, at, y, clothes: { ...look, acc: null } };
    if (!pan) return passing(X);
    Object.assign(X, { l: pan.l, r: pan.r, px: pan.l });
    X.zone = { x0: X.px + at.panL, x1: X.px + at.panR, y, rows: CUT };
    if (table) Object.assign(X, { tx: table.l + tableOn(table.width), ty: table.top - (table.cap ? 2 : 0), tl: table.l, tr: table.r });
    else if (at.tableL != null) Object.assign(X, { tx: pan.l + at.tableL, ty: y, tl: pan.l + at.tableL - 20, tr: pan.r });
    return SCENES[scene](X);
  });
  if (ok && (scene === "crack" || scene === "stir")) diaryMark(D, "turn", (D.st.turn || 0) + 1);
  await run.sleep(600);
}

defineSeason({
  id: "omelette-de-bessieres-fr",
  name: "L'omelette géante de Bessières",
  aka: ["The giant Easter omelette of Bessières"],
  since: "0.3.4",
  version: 3,
  cultures: ["france"],
  region: "Occitanie",
  date: DATE.westernEaster(1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: { part: "day", weather: { condition: "sunny" }, decor: { name: "the giant pan", id: "of-pan", min: 1 } },
  internals: { plan, weatherOf, stageOn, heapRows, PAN_AT, POSES, PEOPLE },
});
} // end of the show's own code
}
