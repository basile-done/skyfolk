// Skyfolk 0.3.5, show file "memorial-day-us": built from src/seasons/memorial-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "memorial-day-us";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankFirst, breath, byTop, cardLeg, cast, castPass, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, fadeOut, firstBox, follow, frameHtml, grid, imgHtml, lazyArt, line, out, pen, puff, px, rise, shown, smallHours, steadyGlowHtml, windOf } = K;
{ // the show's own code
// memorial-day-us: Memorial Day, the last Monday in May (a quiet day: the flag raised and lowered to half-staff at dawn, small flags and flowers set at plain white stones, the flag to the top at noon, a still minute in the afternoon, a visit, the flag folded at dusk, an old man on a bench at night)
//
// From the research (memorial-day, a1 a2 a3 a5 a6): the flag at sunrise and at
// noon, the small flags and flowers, the red paper poppy, the afternoon pause.
// The four people, the evening, the bench, the weather and the hours of the
// visits are the show's own. No uniform, salute, weapon, cross or name, and no
// war is named. The flag is always upright and never touches the ground. No
// umbrellas: in rain the show draws dark coats with hoods. The pole, the
// stones and the flags stand on one card (or at the bottom of a screen with no
// wide card); the people are cast on it.

// ---- art: the people
const MD_PAL = {
  ...PAL,
  s: "#f0c29c", 1: "#8a5a3a", 2: "#a8704a", W: "#cbc8c0", H: "#221a18", Y: "#e8c15c",
  3: "#5b606c", 4: "#444955", 5: "#33478a", 6: "#263668", w: "#f6f6f2", 7: "#d3d6dd", 8: "#2b2d36",
  9: "#c6cad1", 0: "#a3a8b3", R: "#3f5049", Q: "#2f3d38", C: "#54433a", D: "#40332c", E: "#4a3a63", F: "#382c4c",
  G: "#7a2f34", k: "#1c1718", n: "#ffffff", m: "#a2524a", M: "#3f160e", p: "#e0261b", q: "#3a0d0a",
  V: "#b22234", B: "#2f3672", A: "#e9e8e2", T: "#bdbcb4", g: "#5f9a47", h: "#3f6f31",
  P: "#f7f7f4", O: "#a9adb5", y: "#e9bd3c", b: "#8b5a2e", l: "#b88250", c: "#c9a063", d: "#8a6a3c", v: "#4f79d6", z: "#8fa3b8", L: "#ffe28a",
};
const MW = 28, MH = 30, MG = MH - 1; // a figure's grid: facing right, its middle at column 13.5, feet on the last row
const MX = 13;
const WHO = {
  man: { legH: 9, torsoH: 9, headH: 7, skin: "s", hair: "W", mouth: "m", coat: ["3", "4"], cold: ["C", "D"], legs: "4", tail: 3 },
  woman: { legH: 9, torsoH: 9, headH: 7, skin: "1", hair: "H", mouth: "M", coat: ["5", "6"], cold: ["E", "F"], legs: "1", tail: 3, skirt: true },
  young: { legH: 9, torsoH: 9, headH: 7, skin: "s", hair: "Y", mouth: "m", coat: ["9", "0"], cold: ["9", "0"], legs: "8", tail: 3, long: true },
  boy: { legH: 7, torsoH: 7, headH: 6, skin: "2", hair: "H", mouth: "M", coat: ["w", "7"], cold: ["C", "D"], legs: "8", tail: 2 },
};
// Where a pose puts the body: hip row, shoulder row, the lean.
const bodyOf = (who, p) => {
  const k = WHO[who], legs = p.legs || "stand";
  const hip = legs === "sit" ? MG - 7 : legs === "kneel" ? MG - 3 : MG - k.legH + 1 + (p.drop || 0);
  const top = hip - k.torsoH;
  return { hip, top, lean: p.lean || 0 };
};
const WALK = { w0: [3, -3], w1: [1, -1], w2: [-3, 3], w3: [-1, 1] };
function legsMd(g, who, p, coat) {
  const k = WHO[who], [P, H] = pen(g), legs = p.legs || "stand", { hip } = bodyOf(who, p), c = k.legs;
  const limb = (x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0 + 1, y0, x1 + 1, y1, ch); };
  const shoe = (x, y) => H(x, x + 2, y, "k");
  if (legs === "kneel") {
    limb(MX - 2, hip, MX - 2, MG, c); limb(MX - 6, MG, MX - 2, MG, c); P(MX - 7, MG, "k"); P(MX - 6, MG, "k");
    limb(MX, hip, MX + 4, hip, c); limb(MX + 4, hip, MX + 4, MG, c); shoe(MX + 4, MG);
    if (k.skirt) for (let y = hip; y <= hip + 1; y++) H(MX - 3, MX + 4, y, coat[0]);
    return;
  }
  if (legs === "sit") {
    limb(MX, hip, MX + 5, hip, c); limb(MX, hip + 1, MX + 4, hip + 1, c); limb(MX + 4, hip, MX + 4, MG, c); limb(MX + 6, hip + 1, MX + 6, MG, c); shoe(MX + 4, MG); shoe(MX + 7, MG);
    if (k.skirt) H(MX - 2, MX + 5, hip, coat[0]);
    return;
  }
  const [a, b] = WALK[legs] || [1, -1];
  limb(MX - 1, hip, MX - 1 + b, MG, c); shoe(MX - 1 + b, MG);
  limb(MX + 1, hip, MX + 1 + a, MG, c); shoe(MX + 1 + a, MG);
  if (k.skirt) for (let y = hip; y <= MG - 3; y++) H(MX - 2 - (y - hip > 2 ? 1 : 0), MX + 2 + (y - hip > 2 ? 1 : 0), y, y === MG - 3 ? coat[1] : coat[0]);
}
// The head, its top-left at (x, y); look: r (to the side), front, up, down.
function headMd(g, who, x, y, look, wear) {
  const k = WHO[who], [P, H] = pen(g), S = k.skin, hh = k.headH, hair = k.hair;
  const eye = look === "up" ? 2 : look === "down" ? 4 : 3, mouth = Math.min(eye + 2, hh - 1);
  for (let r = 1; r < hh; r++) H(x + (r === hh - 1 ? 1 : 0), x + (r === hh - 1 ? 4 : 5), y + r, S);
  H(x + 1, x + 4, y, hair); H(x, x + 5, y + 1, hair);
  if (look === "front") {
    for (let r = 2; r < hh - 2; r++) { P(x, y + r, hair); P(x + 5, y + r, hair); }
    P(x + 1, y + 3, "k"); P(x + 4, y + 3, "k"); H(x + 2, x + 3, y + 5, k.mouth);
    if (S === "1" || S === "2") { P(x + 2, y + 3, "n"); P(x + 3, y + 3, "n"); }
  } else {
    for (let r = 2; r < hh - 2; r++) H(x, x + 1, y + r, hair);
    P(x, y + hh - 2, hair);
    P(x + 4, y + eye, "k");
    if (S === "1" || S === "2") P(x + 3, y + eye, "n");
    P(x + 6, y + eye + 1, S);
    H(x + 4, x + 5, y + mouth, k.mouth);
    if (look === "up") P(x + 2, y + 1, S);
    if (look === "down") { H(x + 1, x + 5, y + 2, hair); P(x + 5, y + 3, hair); }
  }
  if (who === "woman") { H(x - 2, x, y, hair); H(x - 2, x, y + 1, hair); H(x - 1, x, y - 1, hair); }
  if (k.long) for (let r = 2; r <= hh + 1; r++) H(x - 1, x, y + r, hair);
  if (wear === "rain") {
    const hc = "R";
    H(x + 1, x + 4, y - 1, hc); H(x - 1, x + 5, y, hc); H(x - 1, x + 5, y + 1, hc);
    for (let r = 2; r <= hh; r++) H(x - 1, x + 1, y + r, hc);
    if (look === "front") for (let r = 1; r <= hh; r++) { P(x - 1, y + r, hc); P(x + 6, y + r, hc); }
    if (who === "woman") H(x - 2, x - 2, y + 1, hc);
  }
}
// What a hand holds, drawn about the hand (x, y).
const flagCloth = (g, x, y, w, h) => {
  const [P, H] = pen(g);
  for (let r = 0; r < h; r++) H(x, x + w - 1, y + r, r % 2 ? "w" : "V");
  const cw = Math.ceil(w / 2), ch = Math.ceil(h / 2);
  for (let r = 0; r < ch; r++) H(x, x + cw - 1, y + r, "B");
  for (let r = 0; r < ch; r += 2) for (let c = (r / 2) % 2; c < cw; c += 2) P(x + c, y + r, "n");
};
const ITEMS = {
  bundle: (g, x, y) => flagCloth(g, x - 7, y - 4, 9, 6),
  // the folded flag laid over the forearm: a flat band hanging from it, the blue corner at the top, the stripes falling
  drape: (g, x, y) => {
    const [P, H, V] = pen(g);
    for (let c = 0; c < 5; c++) V(x + c, y, y + 8, c % 2 ? "w" : "V");
    for (let r = 0; r < 4; r++) H(x, x + 2, y + r, "B");
    P(x, y + 1, "n"); P(x + 2, y + 1, "n"); P(x + 1, y + 2, "n");
  },
  sflag: (g, x, y) => { const [, , V] = pen(g); V(x, y - 5, y + 3, "b"); flagCloth(g, x + 1, y - 5, 5, 4); },
  bunch: (g, x, y) => {
    const [P, H] = pen(g);
    line(g, x - 3, y + 2, x + 2, y - 1, "g"); line(g, x - 2, y + 2, x + 2, y + 1, "g"); line(g, x - 2, y + 1, x + 1, y - 3, "g");
    H(x + 2, x + 3, y - 2, "w"); P(x + 2, y - 3, "w"); H(x + 3, x + 4, y + 1, "y"); P(x + 3, y, "y"); H(x, x + 1, y - 4, "v"); P(x + 1, y - 3, "v");
  },
  flower: (g, x, y) => { const [P] = pen(g); line(g, x - 1, y + 2, x + 2, y - 2, "g"); P(x + 2, y - 4, "v"); P(x + 1, y - 3, "v"); P(x + 2, y - 3, "y"); P(x + 3, y - 3, "v"); P(x + 2, y - 2, "v"); },
  poppy: (g, x, y) => poppyAt(g, x + 1, y - 1),
};
const poppyAt = (g, x, y) => { const [P, H] = pen(g); H(x, x + 1, y - 1, "p"); P(x - 1, y, "p"); P(x, y, "q"); P(x + 1, y, "p"); H(x - 1, x, y + 1, "p"); };
// One figure. wear: day, rain, cold, hot (the man's jacket off, over his arm); blow: "" or F / B (coat and hair blown to the grid's front or back).
function figure(who, wear, blow, p) {
  const k = WHO[who], g = grid(MW, MH), [P, H] = pen(g), { hip, top, lean } = bodyOf(who, p);
  const coat = wear === "rain" ? ["R", "Q"] : wear === "cold" ? k.cold : wear === "hot" && who === "man" ? ["w", "7"] : k.coat;
  const lx = (y) => Math.round((lean * (hip - 1 - y)) / k.torsoH);
  const shY = top + 1, sx = MX + lx(shY);
  const arm = (hand, col, dx, elbow) => {
    if (!hand) return;
    const [hx, hy] = hand, [ex, ey] = elbow || [Math.round((sx + dx + hx) / 2) - (hy > shY + 3 ? 1 : 0), Math.round((shY + hy) / 2) + 1];
    for (let i = 0; i < 2; i++) { line(g, sx + dx + i, shY, ex + i, ey, col); line(g, ex + i, ey, hx + i, hy, col); }
    const hc = wear === "cold" ? "G" : k.skin;
    H(hx, hx + 1, hy, hc); H(hx, hx + 1, hy + 1, hc);
    if (wear === "hot" && who === "young") line(g, ex, ey, hx, hy, k.skin);
  };
  const hands = p.hands || [[sx - 3, hip - 1], [sx + 3, hip - 1]];
  arm(hands[0], coat[1], -1); // the far arm
  legsMd(g, who, p, coat);
  for (let y = top; y < hip; y++) {
    const d = lx(y);
    H(MX - 2 + d + (y === top ? 1 : 0), MX + 3 + d - (y === top ? 1 : 0), y, coat[0]);
  }
  if (who === "man" && wear !== "hot" && wear !== "rain") { line(g, MX + 2 + lx(top), top, MX + 1 + lx(top + 3), top + 3, "w"); P(MX + 3 + lx(top), top, "w"); }
  if (who === "boy" && wear === "day") H(MX - 2, MX + 3, hip - 1, "8");
  if (wear === "rain" || wear === "cold" || (who === "young" && wear !== "hot")) for (let y = hip; y <= hip + 1 && (p.legs || "stand") !== "sit"; y++) H(MX - 2, MX + 3, y, y === hip + 1 ? coat[1] : coat[0]);
  if (blow) { // the coat's tail and the hair, to one side
    const d = blow === "F" ? 1 : -1, x0 = blow === "F" ? MX + 3 : MX - 2;
    for (let i = 1; i <= k.tail + 1; i++) { const y = hip - 3 + (i >> 1); P(x0 + d * i, y, coat[0]); P(x0 + d * i, y + 1, coat[0]); P(x0 + d * i, y + 2, coat[1]); }
    if (who === "woman" || who === "young") for (let i = 1; i <= 5; i++) { const y = hip + 4 - (i >> 1); P(x0 + d * i, y, coat[0]); P(x0 + d * i, y + 1, coat[0]); if (i < 4) P(x0 + d * i, y + 2, coat[1]); } // the skirt's hem lifts too
  }
  const look = p.head || "r", hx = MX - 2 + lx(top) + (look === "down" ? 2 : look === "up" ? -2 : 0), hy = top - k.headH + (look === "down" ? 2 : 0);
  headMd(g, who, hx, hy, look, wear);
  if (blow && wear !== "rain") { const d = blow === "F" ? 1 : -1, x0 = blow === "F" ? hx + 5 : hx; for (let i = 1; i <= (who === "young" || who === "woman" ? 4 : 2); i++) P(x0 + d * i, hy + 1 + (i >> 1), k.hair); }
  arm(hands[1], coat[1], 1, p.elbow); // the near arm
  if (who === "man") poppyAt(g, MX + 1 + lx(top + 3), top + 3); // always on the lapel (hot: on the shirt), never behind the arm
  if (p.shade) { const [bx, by] = hands[1]; H(bx - 5, bx + 1, by, wear === "cold" ? "G" : k.skin); } // the flat hand across the brow, over the eye
  for (const [n, x, y] of p.items || []) ITEMS[n](g, x, y);
  if ((p.items || []).some(([n]) => n === "sflag" || n === "bunch" || n === "flower")) for (const [n, x, y] of p.items) { H(x, x + 1, y, wear === "cold" ? "G" : k.skin); }
  if (wear === "hot" && who === "man") { // the jacket hangs over his near forearm
    const [ax, ay] = hands[1], ex = Math.round((sx + 1 + ax) / 2), ey = Math.round((shY + ay) / 2) + 2;
    for (let y = 0; y < 6; y++) H(ex - 1 + (y > 4 ? 1 : 0), ex + 3 - (y > 4 ? 1 : 0), ey + y, y === 0 ? "3" : y % 3 === 2 ? "4" : "3");
  }
  return out(g);
}
const mouthOf = (who, p) => {
  const { top, lean } = bodyOf(who, p), k = WHO[who], down = p.head === "down", up = p.head === "up";
  return [MX + 4 + lean + (down ? 2 : up ? -2 : 0), top - k.headH + (down ? 2 : 0) + Math.min((up ? 4 : down ? 6 : 5), k.headH - 1)];
};
// ---- the poses (hands: [far, near], grid cells; the near one is the worker)
const hang = (who, swing = 0, p = {}) => { const { hip, top, lean } = bodyOf(who, p); return [[MX - 3 + lean - swing, hip - 1], [MX + 3 + lean + swing, hip - 1]]; };
const walkPoses = (who, extra) => ["w0", "w1", "w2", "w3"].map((legs, i) => [`w${i}`, { legs, ...extra({ legs }, i) }]);
const swing = [2, 0, -2, 0];
const basePoses = (who) => [
  ...walkPoses(who, (p, i) => ({ hands: hang(who, swing[i], p) })),
  ["stand", {}],
  ["bow", { head: "down", lean: 1 }],
  ["up", { head: "up" }],
];
const S0 = (who) => bodyOf(who, {});
const manPoses = () => {
  const t = S0("man").top, c = (p) => ({ hands: [[19, 17], [21, 18]], items: [["bundle", 22, 18]], ...p });
  const s = { legs: "sit" }, st = bodyOf("man", s);
  return [
    ...basePoses("man"),
    ["c0", c({ legs: "w0" })], ["c1", c({ legs: "w2" })], ["carry", c({})],
    // hand over hand: the near hand high and the far one low, level, and the other way round
    ["ropeA", { hands: [[21, t + 7], [21, t - 7]], head: "up" }],
    ["ropeB", { hands: [[21, t - 2], [21, t + 2]], head: "up" }],
    ["ropeC", { hands: [[21, t - 7], [21, t + 7]], head: "up" }],
    ["tie", { hands: [[21, 18], [21, 21]], lean: 2, head: "down" }],
    ["catch", { hands: [[20, 17], [22, 18]] }],
    ["a0", { legs: "w0", hands: [[11, 20], [22, 18]], elbow: [14, 18], items: [["drape", 17, 17]] }],
    ["a1", { legs: "w2", hands: [[9, 20], [22, 18]], elbow: [14, 18], items: [["drape", 17, 17]] }],
    ["armStand", { hands: [[10, 20], [22, 18]], elbow: [14, 18], items: [["drape", 17, 17]] }],
    ["sit", { ...s, hands: [[17, st.hip - 2], [19, st.hip - 1]] }],
    ["sitDown", { ...s, head: "down", lean: 1, hands: [[17, st.hip - 2], [19, st.hip - 1]] }],
    ["sitUp", { ...s, head: "up", hands: [[17, st.hip - 2], [19, st.hip - 1]] }],
    ["sitFront", { ...s, head: "front", hands: [[17, st.hip - 2], [19, st.hip - 1]] }],
    ["sitLapel", { ...s, head: "down", hands: [[17, st.hip - 2], [16, st.top + 4]] }],
    ["half", { drop: 3, lean: 2, hands: [[16, 22], [18, 22]] }],
    ["lapel", { head: "down", hands: [[10, 20], [16, t + 4]] }],
    ["wave", { hands: [[10, 20], [20, t - 5]], elbow: [19, t + 3] }],
  ];
};
const womanPoses = () => {
  const t = S0("woman").top;
  const bk = (p) => ({ hands: [[19, 19], [11, 20]], ...p });
  return [
    ...basePoses("woman"),
    ...walkPoses("woman", () => bk({})).map(([n, p]) => [`b${n}`, p]),
    ["hold", bk({})],
    ["basket", { drop: 3, lean: 5, head: "down", hands: [[14, 21], [21, 22]] }],
    ["bunch", { hands: [[11, 20], [19, 17]], items: [["bunch", 19, 17]], head: "down" }],
    ["lay", { drop: 5, lean: 5, head: "down", hands: [[14, 23], [22, 23]], items: [["bunch", 22, 23]] }],
    ["laid", { drop: 5, lean: 5, head: "down", hands: [[14, 23], [22, 22]] }],
    ["rest", { lean: 3, head: "down", hands: [[10, 20], [22, 16]] }],
    ["brushA", { lean: 3, head: "down", hands: [[10, 20], [19, 14]] }],
    ["brushB", { lean: 4, head: "down", hands: [[10, 20], [24, 14]] }],
    ["poppy", { hands: [[11, 20], [19, 18]], items: [["poppy", 19, 18]], head: "down" }],
    ["pin", { hands: [[11, 20], [16, t + 4]], head: "down" }],
    ["half", { drop: 3, lean: 2, head: "down", hands: [[14, 22], [18, 22]] }],
  ];
};
const boyPoses = () => {
  const { top } = S0("boy"), k = bodyOf("boy", { legs: "kneel" });
  const kn = (p) => ({ legs: "kneel", lean: 3, head: "down", ...p });
  return [
    ...basePoses("boy"),
    ["take", { lean: 3, head: "down", hands: [[10, 23], [21, 22]] }],
    ["got", { hands: [[10, 23], [19, 19]], items: [["sflag", 19, 19]] }],
    ["f0", { legs: "w0", hands: [[10, 23], [19, 19]], items: [["sflag", 19, 19]] }],
    ["f1", { legs: "w2", hands: [[10, 23], [19, 19]], items: [["sflag", 19, 19]] }],
    ["kHigh", kn({ hands: [[16, 24], [22, k.top + 1]], items: [["sflag", 22, k.top + 1]] })],
    ["kPush", kn({ hands: [[16, 24], [22, 22]], items: [["sflag", 22, 22]] })],
    ["kTurnA", kn({ hands: [[16, 24], [21, 21]] })],
    ["kTurnB", kn({ hands: [[16, 24], [23, 21]] })],
    ["kEmpty", kn({ hands: [[16, 26], [19, 23]] })],
    ["half", { drop: 2, lean: 2, hands: [[14, 24], [18, 24]] }],
    ["shade", { head: "up", hands: [[10, 23], [18, top - 5]], elbow: [20, top + 1], shade: true }],
    ["catch", { hands: [[20, 17], [22, 18]] }],
    ["h0", { legs: "w0", hands: [[20, 17], [22, 18]] }], ["h1", { legs: "w2", hands: [[20, 17], [22, 18]] }],
  ];
};
const youngPoses = () => {
  const t = S0("young").top, st = bodyOf("young", { legs: "sit" });
  const bg = (p) => ({ hands: [[9, 20], [19, 19]], ...p });
  const fl = (p) => ({ hands: [[10, 20], [20, 17]], items: [["flower", 20, 17]], ...p });
  return [
    ...basePoses("young"),
    ...walkPoses("young", () => bg({})).map(([n, p]) => [`b${n}`, p]),
    ["hold", bg({})],
    ["holdBow", bg({ head: "down", lean: 1 })],
    ["set", { drop: 4, lean: 5, head: "down", hands: [[13, 22], [20, 22]] }],
    ...walkPoses("young", () => fl({})).map(([n, p]) => [`f${n}`, p]),
    ["flower", fl({})],
    ["lay", { drop: 5, lean: 5, head: "down", hands: [[14, 23], [22, 25]], items: [["flower", 22, 25]] }],
    ["laid", { drop: 5, lean: 5, head: "down", hands: [[14, 23], [22, 25]] }],
    ["half", { drop: 3, lean: 2, hands: [[14, 22], [18, 22]] }],
    ["sit", { legs: "sit", hands: [[17, st.hip - 2], [19, st.hip - 1]] }],
    ["sitWave", { legs: "sit", hands: [[17, st.hip - 2], [20, st.top - 5]], elbow: [19, st.top + 3] }],
  ];
};
const POSES = { man: manPoses(), woman: womanPoses(), boy: boyPoses(), young: youngPoses() };
const F = Object.fromEntries(Object.entries(POSES).map(([w, l]) => [w, Object.fromEntries(l.map(([n], i) => [n, i]))]));
// Every sheet a figure can wear, each its own lazyArt (only the ones seen are painted).
const WEARS = { man: ["day", "rain", "cold", "hot"], woman: ["day", "rain", "cold"], boy: ["day", "rain", "cold"], young: ["day", "rain", "cold"] };
const sheetName = (who, wear, blow) => `${who}_${wear}${blow}`;
const FIG = {};
const LAZY = {};
for (const who of Object.keys(POSES)) for (const wear of WEARS[who]) for (const blow of ["", "F", "B"]) {
  const n = sheetName(who, wear, blow);
  FIG[n] = { frames: POSES[who].map(([, p]) => figure(who, wear, blow, p)), pal: MD_PAL };
  LAZY[n] = lazyArt({ [n]: FIG[n] });
}
const figSprite = (n) => LAZY[n]()[n];

// ---- overlays on the figures' outlined grids: snow on head and shoulders, the woman's poppy
const overlay = (who, draw) => POSES[who].map(([, p]) => {
  const g = grid(MW + 2, MH + 2), [P, H] = pen(g), b = bodyOf(who, p), k = WHO[who];
  draw({ P, H, g, ...b, k, p, hx: MX - 2 + b.lean + (p.head === "down" ? 2 : p.head === "up" ? -2 : 0) + 1, hy: b.top - k.headH + (p.head === "down" ? 2 : 0) + 1 });
  return out(g);
});
const snowOn = (who) => overlay(who, ({ H, hx, hy, top, lean }) => {
  H(hx + 1, hx + 4, hy - 1, "z"); H(hx, hx + 5, hy, "n"); H(hx + 1, hx + 4, hy + 1, "n"); H(hx, hx, hy + 1, "z"); H(hx + 5, hx + 5, hy + 1, "z");
  H(MX - 1 + lean, MX + lean, top + 1, "n"); H(MX + 3 + lean, MX + 4 + lean, top + 1, "n"); H(MX - 1 + lean, MX + lean, top + 2, "z"); H(MX + 3 + lean, MX + 4 + lean, top + 2, "z");
});
const poppyOn = overlay("woman", ({ g, top, lean }) => poppyAt(g, MX + 2 + lean, top + 4));

// ---- art: the flag, the stones and the small things
const CW = 24, CH = 14;
// The big flag: the hoist at the left, waving by `amp` px in `phase`.
const bigFlag = (amp, phase, w = CW) => {
  const g = grid(CW, 22), [P] = pen(g);
  for (let x = 0; x < w; x++) {
    const dy = Math.round(amp * Math.sin((x / 7) + phase) * Math.min(1, x / 5)) + Math.ceil(amp);
    for (let y = 0; y < CH; y++) {
      const blue = x < 11 && y < 7;
      P(x, y + dy, blue ? (x % 3 === 1 && y % 2 === 1 ? "n" : "B") : Math.floor(y / 2) % 2 ? "w" : "V");
    }
  }
  return out(g);
};
// Hanging limp from the pole: the cloth falls in folds.
const limpFlag = () => {
  const g = grid(CW, 22), [P] = pen(g);
  for (let y = 0; y < 21; y++) {
    const w = y < 3 ? 7 + y * 2 : y < 17 ? 11 : 11 - (y - 16) * 2;
    for (let x = 0; x < w; x++) P(x, y, x < 6 && y < 8 ? (x % 3 === 1 && y % 2 === 1 ? "n" : "B") : (x + 1) % 4 < 2 ? "V" : "w");
  }
  return out(g);
};
const folded = (w, h) => { const g = grid(CW, 22); flagCloth(g, 0, 0, w, h); return out(g); };
const FLAG = { wave0: 0, wave1: 1, straight0: 2, straight1: 3, storm0: 4, storm1: 5, limp: 6, bundle: 7, half: 8, quarter: 9 };
const FLAG_FRAMES = [bigFlag(1, 0), bigFlag(1, 2), bigFlag(0.35, 0), bigFlag(0.35, 3), bigFlag(2, 0), bigFlag(2, 3), limpFlag(), folded(9, 6), folded(12, 14), folded(7, 10)];
// A small flag on its stick (column 0): breeze, straight out, hanging wet.
const smallFlag = (kind) => {
  const g = grid(7, 9), [, , V] = pen(g);
  V(0, 0, 8, "b");
  if (kind === 0) { // one flag, its free half a step lower: the blue corner stays at the stick
    const [P, H] = pen(g);
    for (let r = 0; r < 4; r++) { const c = r % 2 ? "w" : "V"; H(1, 3, r, r < 2 ? "B" : c); H(4, 6, r + 1, c); }
    P(1, 0, "n"); P(3, 0, "n");
  }
  else if (kind === 1) flagCloth(g, 1, 0, 6, 4);
  else flagCloth(g, 1, 0, 3, 6);
  return out(g);
};
const STONE = out((() => {
  const g = grid(8, 10), [P, H] = pen(g);
  H(2, 5, 0, "A"); H(1, 6, 1, "A"); for (let y = 2; y < 10; y++) { H(0, 7, y, "A"); P(7, y, "T"); P(6, y, "T"); }
  P(6, 1, "T"); H(0, 7, 9, "T");
  return g;
})());
const STONE_SNOW = (() => { const g = grid(10, 12), [, H] = pen(g); H(3, 6, 1, "n"); H(2, 7, 2, "n"); H(1, 8, 3, "n"); H(1, 2, 4, "n"); H(7, 8, 4, "n"); H(1, 1, 4, "z"); H(8, 8, 4, "z"); H(3, 6, 4, "z"); return out(g); })();
const FLOWERS = (() => { const g = grid(10, 5), [P, H] = pen(g); line(g, 0, 4, 4, 2, "g"); line(g, 2, 4, 7, 3, "g"); line(g, 3, 3, 6, 1, "g"); H(5, 6, 0, "w"); P(6, 1, "w"); H(8, 9, 2, "y"); P(8, 3, "y"); H(5, 6, 3, "v"); P(6, 4, "v"); return out(g); })();
// The one flower of the visit, lying on its side: a stem, a leaf, the small blue head with its yellow middle.
const ONE = (() => { const g = grid(12, 4), [P, H] = pen(g); H(0, 7, 2, "g"); H(3, 4, 3, "h"); H(9, 10, 1, "v"); P(8, 2, "v"); P(9, 2, "y"); H(10, 11, 2, "v"); H(9, 10, 3, "v"); return out(g); })();
const GRASS = ["...g....g......h....", "g..g.h..g.g...gh.g..", "ghggghgghggghgghgggh", "hhhhhhhhhhhhhhhhhhhh"];
const BENCH = out((() => {
  const g = grid(28, 12), [, H, V] = pen(g);
  H(1, 26, 0, "l"); H(1, 26, 1, "b"); H(1, 26, 3, "l"); V(2, 0, 7, "b"); V(25, 0, 7, "b");
  H(0, 27, 5, "l"); H(0, 27, 6, "b"); V(2, 7, 11, "b"); V(3, 7, 11, "b"); V(24, 7, 11, "b"); V(25, 7, 11, "b");
  return g;
})());
const BASKET = (() => { const g = grid(12, 10), [P, H, V] = pen(g); H(4, 7, 0, "d"); P(3, 1, "d"); P(8, 1, "d"); P(2, 2, "d"); P(9, 2, "d"); P(2, 3, "d"); P(9, 3, "d"); flagCloth(g, 3, 2, 3, 3); V(2, 4, 4, "b"); H(6, 7, 3, "w"); P(7, 4, "y"); H(8, 9, 4, "v"); H(0, 11, 5, "d"); for (let y = 6; y < 9; y++) for (let x = 1; x < 11; x++) P(x, y, (x + y) % 3 === 0 ? "d" : "c"); H(2, 9, 9, "d"); return out(g); })();
const BASKET_EMPTY = (() => { const g = grid(12, 10), [P, H] = pen(g); H(4, 7, 0, "d"); P(3, 1, "d"); P(8, 1, "d"); for (const y of [2, 3, 4]) { P(2, y, "d"); P(9, y, "d"); } H(0, 11, 5, "d"); for (let y = 6; y < 9; y++) for (let x = 1; x < 11; x++) P(x, y, (x + y) % 3 === 0 ? "d" : "c"); H(2, 9, 9, "d"); return out(g); })();
const BAG = (() => { const g = grid(8, 8), [P, H] = pen(g); H(2, 5, 0, "d"); P(2, 1, "d"); P(5, 1, "d"); for (let y = 2; y < 8; y++) H(0, 7, y, y === 2 ? "b" : "l"); P(3, 4, "b"); P(4, 4, "b"); return out(g); })();
const LANTERN = ["..kkk..", ".k...k.", ".kkkkk.", "kLLLLLk", "kLLyLLk", "kLLyLLk", "kLLbLLk", "kkkkkkk"];
const PROPS = {
  flag: { frames: FLAG_FRAMES, pal: MD_PAL, ring: false }, small: { frames: [smallFlag(0), smallFlag(1), smallFlag(2)], pal: MD_PAL },
  stone: { frames: [STONE], pal: MD_PAL }, cap: { frames: [STONE_SNOW], pal: MD_PAL }, flowers: { frames: [FLOWERS], pal: MD_PAL }, one: { frames: [ONE], pal: MD_PAL },
  grass: { frames: [GRASS], pal: MD_PAL, ring: false }, bench: { frames: [BENCH], pal: MD_PAL }, basket: { frames: [BASKET], pal: MD_PAL }, basketEmpty: { frames: [BASKET_EMPTY], pal: MD_PAL },
  bag: { frames: [BAG], pal: MD_PAL }, lantern: { frames: [LANTERN], pal: MD_PAL },
  snowMan: { frames: snowOn("man"), pal: MD_PAL, ring: false }, snowWoman: { frames: snowOn("woman"), pal: MD_PAL, ring: false }, snowBoy: { frames: snowOn("boy"), pal: MD_PAL, ring: false }, snowYoung: { frames: snowOn("young"), pal: MD_PAL, ring: false },
  poppy: { frames: poppyOn, pal: MD_PAL, ring: false },
};
const things = lazyArt(PROPS);
const ART = { ...FIG, ...PROPS };

// ---- the story's choices (pure; the unit tests check it)
// sceneOf(ctx): the scene, or the scenes of this time of day in their order
// (the afternoon opens with the hour after noon, then pause and visit in turn).
function sceneOf(ctx) {
  if (ctx.noon) return "top";
  if (smallHours(ctx) || ctx.phase === "night") return "bench";
  if (ctx.phase === "dawn") return "half";
  if (ctx.phase === "morning") return "stones";
  if (ctx.phase === "dusk") return "lower";
  return ["top", "pause", "visit"];
}
// The scene to play now; st: the record (turn: the afternoon's).
const pickScene = (ctx, st = {}) => { const s = sceneOf(ctx); return Array.isArray(s) ? ((st.turn || 0) % 2 ? "visit" : "pause") : s; };
// What the weather changes.
function weatherMd(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", hot = ctx.band === "hot", cold = ctx.band === "freezing", wind = windOf(ctx);
  return {
    wet, wind, hot, cold,
    wear: wet ? "rain" : cold ? "cold" : hot ? "hot" : "day",
    blow: wind >= 2 && !hot,
    snow: f === "snow", fog: f === "fog",
    flag: wind >= 3 ? "storm" : wet ? "limp" : hot ? "limp" : wind >= 2 ? "straight" : "wave",
    small: wind >= 2 && !hot ? 1 : wet || hot ? 2 : 0,
  };
}
// The wear a figure has in this weather (only the old man takes a coat off in the heat).
const wearOf = (who, W) => (W.wear === "hot" && who !== "man" ? "day" : W.wear);
// The morning's stones, of n: how many have their flag before the first visit.
const preset = (n) => Math.floor(n * 0.4);
// Which small flags and flowers stand at this time of day (count, from the left).
function planted(ctx, st = {}, n = 5) {
  if (smallHours(ctx) || ctx.phase === "dawn") return 0;
  if (ctx.phase === "morning" && !ctx.noon) return st.n != null ? Math.min(n, st.n) : preset(n);
  return n;
}
// The stone the next visit goes to, of n, after `laid` visits: the second first, then one still without.
const visitStone = (n, laid = 0) => (n >= 5 ? [1, 2, 3, 0, 4] : [0, 1, 2].slice(0, n))[laid % Math.min(n, 5)];
// The flag at rest when a sequence starts: "half", "top" or null.
function flagAt(ctx, scene, st = {}) {
  if (scene === "bench" || scene === "half") return null;
  if (scene === "stones") return "half";
  if (scene === "top") return st.raised ? "top" : "half";
  return "top";
}
// The place on a card w px wide (pure; px from its left): wide from 260 px,
// mid from 200 px, else none (the bottom of the screen, 300 px at most). The
// pole stands at the right end, where a card has least to read, the bench at
// the left.
function stageMd(w, kind = w >= 260 ? "wide" : w >= 200 ? "mid" : "none") {
  const pole = w - 72;
  if (kind === "none") return { kind, w, pole, stones: [48, 48 + Math.round((pole - 82) / 2), pole - 34], bench: null };
  if (kind === "mid") return { kind, w, pole, stones: [42, pole - 38], bench: null };
  const bench = 30, first = w < 300 ? 68 : 80, last = Math.min(pole - (w < 300 ? 22 : 38), first + 4 * 70);
  return { kind, w, pole, bench, stones: Array.from({ length: 5 }, (_, i) => Math.round(first + (i * (last - first)) / 4)) };
}
const POLE_FULL = 250, POLE_SMALL = 175, POLE_MIN = 108;
const poleFor = (room, screen) => Math.max(POLE_MIN, Math.min(screen < 700 ? POLE_SMALL : POLE_FULL, room - 10));
// The flag's top above the ground, px, for a pole ph high.
const flagY = (ph) => ({ top: ph - 4, half: Math.min(ph - 30, Math.max(Math.round(ph * 0.55) + 12, 82)), hands: 34, rise: 52, held: 44 });

// ---- the place: the pole, the stones and what stands on them, the bench
// The graves stand BACK px up the grass, behind the line people's feet are on.
const BACK = 8;
const imgAt = (sp, f, cx, bottom, o = {}) => frameHtml(sp, f, Math.round(cx - sp.w / 2), Math.round(bottom - sp.h), o);
function drawPlace(box, run) {
  const T = things(), D = box.data, L = D.L, W = D.W, H = box.h, ground = H, ph = D.ph;
  const off = (box.w - L.w) / 2 > 0 && L.kind === "none" ? (box.w - L.w) / 2 : 0;
  const far = (i) => (W.fog && i >= Math.min(3, L.stones.length - 1) ? 0.18 : 1);
  let html = "";
  // the pole, its rope and knob
  const fade = W.fog ? ";-webkit-mask-image:linear-gradient(rgba(0,0,0,.15),#000 60%);mask-image:linear-gradient(rgba(0,0,0,.15),#000 60%)" : "";
  const px0 = off + L.pole;
  html += `<div data-md="pole" style="position:absolute;left:${px0 - 3}px;top:${ground - ph}px;width:8px;height:${ph}px${fade}">`
    + `<div style="position:absolute;left:1px;top:6px;width:4px;height:${ph - 6}px;background:#f7f7f4;border-left:1px solid #9096a0;border-right:2px solid #9096a0"></div>`
    + `<div style="position:absolute;left:0;top:0;width:8px;height:6px;background:#e9bd3c;border:1px solid #8a6a1c;box-sizing:border-box;border-radius:3px"></div>`
    + `<div style="position:absolute;left:0;top:6px;width:1px;height:${ph - 30}px;background:#6d6358"></div></div>`;
  if (D.flag) {
    const fl = D.flag, sp = T.flag;
    html += `<div data-md="flag" data-f="${fl.f}" data-fy="${fl.fy}" style="position:absolute;left:${px0 + 2}px;top:${ground - fl.fy}px;width:${sp.w}px;height:${sp.h}px;transform-origin:0 0;overflow:hidden${fade && fl.fy > ph - 40 ? ";opacity:.45" : ""}">${imgHtml(sp, 0, 0)}</div>`;
  }
  // grass under the row
  const g0 = off + L.stones[0] - 26, g1 = off + L.stones[L.stones.length - 1] + 26;
  html += `<div data-md="lawn" style="position:absolute;left:${g0}px;top:${ground - BACK}px;width:${g1 - g0}px;height:${BACK}px;background:#5f9a47;border-bottom:2px solid #3f6f31;box-sizing:border-box"></div>`;
  for (let x = g0; x < g1; x += T.grass.w) html += `<div style="position:absolute;left:${x}px;top:${ground - BACK - T.grass.h + 2}px;width:${Math.min(T.grass.w, g1 - x)}px;height:${T.grass.h}px;overflow:hidden">${imgHtml(T.grass, 0, 0)}</div>`;
  L.stones.forEach((sx, i) => {
    const x = off + sx, op = far(i);
    html += `<div data-md="spot" data-i="${i}" style="opacity:${op}">`;
    html += imgAt(T.stone, 0, x, ground - BACK - 2, { attrs: 'data-md="stone"' });
    if (W.snow && !(D.swept || []).includes(i)) html += imgAt(T.cap, 0, x, ground - BACK - 2 - T.stone.h + T.cap.h - 2, { attrs: 'data-md="cap"' });
    if (i < D.n) {
      html += imgAt(T.small, W.small, x - 14 + T.small.w / 2 - 3, ground - BACK, { attrs: `data-md="small" data-i="${i}"` });
      if (D.hideFlowers !== i) html += imgAt(T.flowers, 0, x + 7, ground + 2 - BACK, { attrs: `data-md="flowers" data-i="${i}"` });
    }
    // the visits' flowers lie at the stone's foot like the others, behind the walkers
    (D.ones || []).forEach((k, j) => { if (k === i) html += imgAt(T.one, 0, x - 4 - 5 * (Math.floor(j / L.stones.length) % 3), ground + 2 - BACK, { attrs: 'data-md="one"' }); });
    if (W.wet) html += [0, 1].map((k) => `<div data-md="drop" style="position:absolute;left:${x - 4 + k * 7}px;top:${ground - BACK - T.stone.h + 4 + k * 3}px;width:2px;height:4px;background:#6fa8ee"></div>`).join("");
    html += "</div>";
  });
  if (L.bench != null) html += imgAt(T.bench, 0, off + L.bench, ground + 2, { attrs: 'data-md="bench"' });
  if (D.lantern) {
    const x = off + D.lantern.x, b = ground - D.lantern.up + 2;
    html += steadyGlowHtml(46, x, b - 8) + imgAt(T.lantern, 0, x, b, { attrs: 'data-md="lantern"' });
  }
  box.el.innerHTML = html;
  box.el.querySelectorAll('[data-md="drop"]').forEach((el, i) => run.fx(el, [{ transform: "translateY(0px)", opacity: 1 }, { transform: "translateY(12px)", opacity: 0 }], { duration: 900, delay: i * 170, iterations: Infinity }));
  const flag = box.el.querySelector('[data-md="flag"]');
  if (!flag) return;
  const fl = D.flag, img = flag.firstElementChild, w = T.flag.w;
  const loop = { wave: [FLAG.wave0, 1300], straight: [FLAG.straight0, 500], storm: [FLAG.storm0, 340] }[fl.f];
  if (loop) run.loop(img, w, loop[1], 2, loop[0]);
  else img.style.transform = `translateX(${-FLAG[fl.f] * w}px)`;
  const gone = performance.now() - (fl.t0 || 0);
  if (fl.from != null && gone < fl.ms) run.fx(flag, [{ transform: `translateY(${fl.fy - fl.from}px)` }, { transform: "translateY(0px)" }], { duration: fl.ms, delay: -gone, easing: "ease-in-out", fill: "both" });
}
// The place for this window, made once: on a card, else fixed at the bottom of the screen. → P { d | el, L, card, ph, D }.
function placeFor(run, W, ctx) {
  const st = run.md || (run.md = {});
  const small = innerWidth < 700, want = (small ? POLE_SMALL : POLE_FULL) + 10;
  let cards = DECOR.forPass(run.owner).filter((c) => c.width >= 200 && c.room >= POLE_MIN + 10);
  if (cards.some((c) => c.width >= 260)) cards = cards.filter((c) => c.width >= 260);
  if (st.P && !st.P.dead() && (st.P.card ? cards.some((c) => c.el === st.P.card) : !cards.length)) {
    st.P.sync(cards.find((c) => c.el === st.P.card));
    return st.P;
  }
  if (st.P) st.P.drop();
  const data = (L, ph) => ({ L, ph, W, n: 0, flag: null, lantern: null, ones: [], swept: [] });
  if (cards.length) {
    const tall = cards.filter((c) => c.room >= want), pool = blankFirst(byTop(tall.length ? tall : [...cards].sort((a, b) => b.room - a.room).slice(0, 1)), { w: 120, up: Math.min(want, POLE_SMALL) });
    const c = pool[0], ph = poleFor(c.room, innerWidth), D = data(stageMd(c.width), ph);
    const d = run.decorate({
      id: "md-place", zone: "top", h: ph + 2, inset: 0, sink: 2, data: D,
      pick: (cs) => cs.filter((k) => k.el === c.el), draw: (box) => drawPlace(box, run),
      grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
    st.P = {
      card: c.el, L: D.L, ph, D, d,
      dead: () => d.dead, redraw: () => { if (!d.dead) DECOR.redraw(d); },
      el: () => (firstBox(d) ? firstBox(d).el : null),
      at: (k) => ({ x0: (k || c).l != null ? (k || c).l : c.l, y: (k || c).top - ((k || c).cap ? 2 : 0) }),
      sync: (k) => { if (k) st.P.now = k; },
      drop: () => {}, now: c,
    };
  } else {
    const w = Math.min(300, innerWidth), ph = POLE_SMALL, D = data(stageMd(w, "none"), ph), x = Math.round((innerWidth - w) / 2);
    const el = document.createElement("div");
    el.dataset.md = "bottom";
    el.dataset.sfFixed = "";
    el.style.cssText = `position:absolute;left:${x}px;top:${innerHeight - ph - 4}px;width:${w}px;height:${ph + 2}px`;
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    const draw = () => drawPlace({ el, w, h: ph + 2, data: D }, run);
    run.atEnd(() => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: "forwards" }).finished.catch(() => {}));
    st.P = { card: null, L: D.L, ph, D, dead: () => !el.isConnected, redraw: draw, el: () => el, at: () => ({ x0: x, y: innerHeight - 2 }), sync: () => {}, drop: () => el.remove() };
    draw();
  }
  return st.P;
}

// ---- the people
// A breath in the cold: a soft puff with a blue-grey edge, going out from the mouth.
function mdBreath(run, x, y, d) {
  const el = document.createElement("div");
  el.dataset.md = "breath";
  el.style.cssText = "position:absolute;left:0;top:0;width:10px;height:6px;box-sizing:border-box;border:1px solid #8fa3b8;border-radius:4px;background:#eef4fa";
  run.stage.appendChild(el);
  const at = (dx, k) => `translate(${Math.round(x - 5 + d * dx)}px,${Math.round(y - 3 - dx / 3)}px) scale(${k})`;
  run.fx(el, [{ transform: at(3, 0.5), opacity: 0.95 }, { transform: at(9, 1), opacity: 0.9, offset: 0.5 }, { transform: at(13, 1.1), opacity: 0 }], { duration: 1100, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// One of the four, in this weather; a.pose(name, d) sets the frame (and the sheet for the side the wind takes).
function person(X, who, name = who) {
  const { C, W, run, look } = X, wear = wearOf(who, W);
  const sheet = (d) => figSprite(sheetName(who, wear, W.blow ? (d > 0 ? "F" : "B") : ""));
  const a = C.actor(sheet(1), name, { speed: X.speed, cycle: 640, n: 4, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null });
    if (W.snow) run.wear(el, things()[`snow${who[0].toUpperCase()}${who.slice(1)}`], null, null, "snow");
  } });
  a.who = who;
  a.el.dataset.wear = wear;
  a.sheet = sheet;
  a.el.style.opacity = "0";
  a.frame = "stand";
  a.pose = (n, d = a.d) => {
    a.frame = n;
    a.el.dataset.pose = n;
    const sp = sheet(d);
    if (a.strips[0].src !== sp.url) a.strips[0].src = sp.url;
    C.pose(a, F[who][n], d);
  };
  if (W.cold) {
    let next = performance.now() + Math.random() * 900;
    follow(run, a.el, (pos) => {
      if (performance.now() < next || !shown(a.el)) return;
      next = performance.now() + 1900 + Math.random() * 700;
      const p = POSES[who][F[who][a.frame]][1], [c, r] = mouthOf(who, p);
      mdBreath(run, pos.x + pos.d * (2 * c - 27), pos.top + 2 * (r + 1), pos.d);
    });
  }
  return a;
}
const show = (X, el, ms = 500) => X.C.move(el, [{ opacity: 0 }, { opacity: 1 }], ms);
const hide = (X, el, ms = 500) => X.C.move(el, [{ opacity: 1 }, { opacity: 0 }], ms);
// Walk a figure to px x of the place, its legs from `carry` ("" plain, "b", "f", "c", "a").
async function go(X, a, x, carry = "", speed = X.speed) {
  const to = X.x0 + x, d = Math.sign(to - a.x) || a.d, x0 = a.x, ms = (Math.abs(to - x0) / speed) * 1000;
  if (ms < 40) return true;
  const two = carry === "c" || carry === "a" || carry === "h" || (carry === "f" && a.who === "boy");
  const sp = a.sheet(d);
  if (a.strips[0].src !== sp.url) a.strips[0].src = sp.url;
  a.frame = `${carry}${two ? 0 : "w0"}`;
  a.still = null;
  a.n = 4;
  a.carry = null;
  const from = F[a.who][two ? `${carry}0` : `${carry}w0`];
  a.el.dataset.pose = a.frame;
  X.C.cycle(a, from, two ? 2 : 4, two ? 560 : 640, d);
  a.x = to;
  const ok = await X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, to, a.y)], ms);
  if (ok) X.C.pose(a, F[a.who].stand, d);
  return ok;
}
// Fade in standing at px x facing d, holding `pose`.
async function arrive(X, a, x, d, pose = "stand") {
  X.C.place(a, X.x0 + x, X.y, d);
  a.pose(pose, d);
  await $(show(X, a.el));
  return true;
}
const posed = async (X, a, list) => { for (const [n, ms, d] of list) { a.pose(n, d == null ? a.d : d); await $(X.C.wait(ms)); } return true; };
const after = async (X, ms, fn) => { await $(X.C.wait(ms)); return fn(); };
const leaveAt = async (X, a, x, carry, speed) => { await $(go(X, a, x, carry, speed)); a.pose(carry === "a" ? "armStand" : "stand"); await $(hide(X, a.el)); return true; };
// A thing on the ground or in a hand, its bottom centre at (x of the place, up px above the ground).
function prop(X, sp, name, x, up, op = 1) {
  const a = X.C.actor(sp, name);
  X.C.place(a, X.x0 + x, X.y - up, 1);
  a.el.style.opacity = String(op);
  return a;
}
const movePx = (X, a, x, up, ms, ease = "ease-in-out") => {
  const x1 = X.x0 + x, y1 = X.y - up, kf = [X.C.at(a, a.x, a.y), X.C.at(a, x1, y1)];
  a.x = x1; a.y = y1;
  return X.C.move(a.el, kf, ms, ease);
};
// Where a hand or the thing in it is, px from the figure's middle (towards where it faces).
const DX = (col) => 2 * col - 27;
// ---- the flag
function setFlag(X, f, fy, from, ms) {
  const D = X.P.D;
  D.flag = f == null ? null : { f, fy, ...(from != null ? { from, ms, t0: performance.now() } : {}) };
  X.P.redraw();
}
const flagNow = (X) => (X.P.D.flag ? X.P.D.flag.fy : 0);
async function flagTo(X, a, fy, ms) {
  const from = flagNow(X);
  setFlag(X, X.W.flag, fy, from, ms);
  for (let t = 0, i = 0; t < ms; t += 420, i++) { a.pose(["ropeA", "ropeB", "ropeC", "ropeB"][i % 4], 1); await $(X.C.wait(Math.min(420, ms - t))); }
  return true;
}
// A cross-fade of one of the place's facts (the flag, the flags, the snow).
function fadeData(X, k, v, ms = 600) {
  if (X.P.d) return fadeFrame(X.run, X.P.d, v, ms, k);
  X.P.D[k] = v;
  X.P.redraw();
  return Promise.resolve(true);
}

// ---- the scenes
const gapAt = (L, i) => Math.round((L.stones[i] + L.stones[i + 1]) / 2) + 1; // between stone i and the next
const MAN_AT = (L) => L.pole - 18; // the old man at the pole, his hands on the rope
async function half(X) {
  const { L, Y } = X, man = person(X, "man"), x = MAN_AT(L), far = 16;
  await arrive(X, man, far, 1, "carry");
  await $(go(X, man, x, "c", Math.max(44, (x - far) / 8)));
  man.pose("carry", 1);
  await $(X.C.wait(900));
  // fastened to the rope: the bundle goes from his arms to the pole
  setFlag(X, "bundle", Y.hands);
  man.pose("tie", 1);
  await $(X.C.wait(1800));
  await $(fadeData(X, "flag", { f: X.W.flag, fy: Y.rise }, 900));
  await $(flagTo(X, man, Y.top, 6000));
  man.pose("ropeB", 1); // at the top for a breath, his hands still on the rope
  diaryMark(X.R, "hoisted");
  await $(X.C.wait(2000));
  await $(flagTo(X, man, Y.half, 5000));
  await $(posed(X, man, [["tie", 2200]]));
  man.pose("stand", 1);
  await $(go(X, man, x - 8, "", 30));
  man.pose("stand", 1);
  await $(X.C.wait(4500));
  await $(hide(X, man.el));
}
async function stones(X) {
  const { L, R } = X, n = L.stones.length, i = X.P.D.n, work = i < n, k = work ? i : (R.st.turn2 || 0) % n, sx = L.stones[k];
  const enterX = 14, woman = person(X, "woman", WOMAN.name), boy = person(X, "boy");
  const bk = prop(X, things()[work ? "basket" : "basketEmpty"], "basket", enterX + DX(19), 3, 0);
  if (R.st.pinned) woman.poppy = wearPoppy(X, woman);
  // the woman leads with the basket, the boy a body width behind
  const boyX = sx - 31, womanX = sx + 26, stopW = work ? boyX + 32 : womanX;
  const basketBy = (x, d) => [x + d * DX(19), 3];
  const walkW = async (to) => {
    const d = Math.sign(X.x0 + to - woman.x) || 1, ms = (Math.abs(X.x0 + to - woman.x) / X.speed) * 1000;
    X.C.place(bk, woman.x + d * DX(19), X.y - 3, 1);
    await Promise.all([go(X, woman, to, "b"), movePx(X, bk, ...basketBy(to, d), Math.max(1, ms), "linear")]);
    woman.pose("hold", d);
  };
  X.C.place(bk, X.x0 + enterX + DX(19), X.y - 3, 1);
  await Promise.all([arrive(X, woman, enterX, 1, "hold"), show(X, bk.el)]);
  await Promise.all([walkW(stopW), after(X, (34 / X.speed) * 1000, async () => { await arrive(X, boy, enterX, 1); return go(X, boy, boyX); })]);
  if (!work) {
    boy.pose("half", 1); await $(X.C.wait(300));
    await $(posed(X, boy, [["kEmpty", 500], ["kTurnA", 700], ["kTurnB", 700], ["kTurnA", 500]]));
    const el = X.P.el() && X.P.el().querySelector(`[data-md="small"][data-i="${k}"]`);
    if (el) X.run.fx(el, [0, -9, 7, -4, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 1400 });
    await $(posed(X, boy, [["kTurnB", 700], ["kEmpty", 500], ["half", 350], ["stand", 800]]));
    R.st.turn2 = k + 1;
  } else {
    // he takes a small flag out of the basket in her hand, and she goes on to the stone's other side
    woman.pose("hold", -1);
    await $(movePx(X, bk, stopW - DX(19), 3, 300));
    await $(posed(X, boy, [["take", 700, 1], ["got", 700]]));
    const walkOn = async () => { await walkW(womanX); woman.pose("hold", -1); await $(movePx(X, bk, womanX - DX(19), 3, 300)); };
    await Promise.all([walkOn(), (async () => {
      await $(posed(X, boy, [["kHigh", 900, 1]]));
      await $(posed(X, boy, [["kPush", 1100]]));
      diaryMark(R, "n", i + 1);
      const D = X.P.D; D.hideFlowers = i; D.n = i + 1; X.P.redraw();
      boy.pose("kTurnA", 1);
      const el = X.P.el() && X.P.el().querySelector(`[data-md="small"][data-i="${i}"]`);
      if (el) X.run.fx(el, [14, -10, 7, -3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 1800 });
      await $(posed(X, boy, [["kTurnB", 600], ["kTurnA", 600], ["kTurnB", 600], ["kEmpty", 700]]));
      return posed(X, boy, [["half", 350], ["stand", 0]]);
    })()]);
    // she puts the basket down and takes three flowers out of it
    woman.pose("basket", -1);
    await $(movePx(X, bk, womanX + 20, 0, 500));
    woman.pose("stand", -1);
    await $(X.C.wait(400));
    if (X.W.snow) {
      woman.pose("brushA", -1); await $(X.C.wait(450));
      for (let t = 0; t < 4; t++) { woman.pose(t % 2 ? "brushA" : "brushB", -1); puff(X.run, X.x0 + sx + (t % 2 ? 4 : -4), X.y - 30, { n: 5, spread: 9, colour: "#dbe7f2" }); await $(X.C.wait(420)); }
      await $(fadeData(X, "swept", [...X.P.D.swept, i], 500));
      woman.pose("stand", -1); await $(X.C.wait(500));
    }
    woman.pose("basket", 1); await $(movePx(X, bk, womanX + DX(21), 0, 200)); await $(X.C.wait(700));
    woman.pose("bunch", -1);
    await $(X.C.wait(1100));
    woman.pose("lay", -1);
    await $(X.C.wait(1100));
    X.P.D.hideFlowers = null; X.P.redraw();
    woman.pose("laid", -1);
    await $(X.C.wait(600));
    woman.pose("rest", -1);
    await $(X.C.wait(2200));
    if (!R.st.pinned) {
      woman.pose("basket", 1); await $(X.C.wait(800));
      woman.pose("poppy", -1); await $(X.C.wait(1100));
      woman.pose("pin", -1);
      R.st = { ...R.st, pinned: true };
      woman.poppy = wearPoppy(X, woman);
      await $(X.C.wait(1500));
      woman.pose("stand", -1); await $(X.C.wait(500));
    }
    woman.pose("basket", 1);
    await $(X.C.wait(500));
    woman.pose("hold", 1);
    await $(movePx(X, bk, womanX + DX(19), 3, 500));
  }
  // on at a slow step, to the far end of the card
  const end = L.w - 16, slow = X.speed * 0.85;
  const d = 1, wMs = (Math.abs(X.x0 + end - woman.x) / slow) * 1000;
  X.C.place(bk, woman.x + d * DX(19), X.y - 3, 1);
  await Promise.all([
    Promise.all([go(X, woman, end, "b", slow), movePx(X, bk, end + DX(19), 3, wMs, "linear")]).then(async () => { woman.pose("hold", 1); await Promise.all([hide(X, woman.el), hide(X, bk.el)]); }),
    leaveAt(X, boy, end - (womanX - boyX), "", slow),
  ]);
}
const wearPoppy = (X, a) => X.C.wear(a, things().poppy, "poppy");
async function top(X) {
  const { L, R, Y } = X, man = person(X, "man"), woman = person(X, "woman"), boy = person(X, "boy"), x = MAN_AT(L), end = L.w - 16;
  woman.poppy = wearPoppy(X, woman);
  const two = L.stones.length;
  const wide = two > 3, wx = wide ? gapAt(L, 2) : L.stones[Math.min(2, two - 1)] + 8, bx = wide ? gapAt(L, 1) : wx - 32, from = 14;
  const raised = R.st.raised;
  await arrive(X, man, Math.max(12, x - 14), 1);
  await Promise.all([
    (async () => { await $(go(X, man, x)); man.pose("tie", 1); })(),
    (async () => { await arrive(X, woman, from, 1); await $(go(X, woman, wx)); woman.pose("stand", 1); })(),
    after(X, (34 / X.speed) * 1000, async () => { await arrive(X, boy, from, 1); await $(go(X, boy, bx)); boy.pose("stand", 1); return true; }),
  ]);
  await $(X.C.wait(1200));
  if (!raised) {
    boy.pose("up", 1); woman.pose("up", 1);
    R.st = { ...R.st, raised: true };
    await $(X.C.wait(300));
    boy.pose("shade", 1);
    await $(flagTo(X, man, Y.top, 8000));
  }
  await $(posed(X, man, [["tie", 2600, 1], ["stand", 400]]));
  await $(X.C.wait(2500));
  boy.pose("stand", 1); woman.pose("stand", 1);
  await $(X.C.wait(800));
  await Promise.all([
    leaveAt(X, man, end),
    leaveAt(X, boy, from),
    after(X, 100, () => leaveAt(X, woman, from + (wx - bx))),
  ]);
}
async function pause(X) {
  const { L } = X, woman = person(X, "woman"), boy = person(X, "boy"), young = person(X, "young", "young");
  woman.poppy = wearPoppy(X, woman);
  const n = L.stones.length, wide = L.kind === "wide";
  const wx = wide ? gapAt(L, 1) : 84, bx = wide ? gapAt(L, 0) : wx - 34, yx = wide ? gapAt(L, 3) : L.stones[1] - 18, end = L.w - 16, three = L.kind !== "mid";
  const bk = prop(X, things().basketEmpty, "basket", 14 + DX(19), 3, 0), bag = prop(X, things().bag, "bag", end - DX(19), 7, 0);
  const walkWith = async (a, th, up, to, speed, carry = "b") => {
    const d = Math.sign(X.x0 + to - a.x) || a.d, ms = (Math.abs(X.x0 + to - a.x) / speed) * 1000;
    X.C.place(th, a.x + d * DX(19), X.y - up, 1);
    await Promise.all([go(X, a, to, carry, speed), movePx(X, th, to + d * DX(19), up, Math.max(1, ms), "linear")]);
    a.pose("hold", d);
    return true;
  };
  await Promise.all([
    (async () => { if (!three) return; X.C.place(bk, X.x0 + 14 + DX(19), X.y - 3, 1); await Promise.all([arrive(X, woman, 14, 1, "hold"), show(X, bk.el)]); return walkWith(woman, bk, 3, wx, X.speed); })(),
    after(X, (34 / X.speed) * 1000, async () => { await arrive(X, boy, 14, 1); await $(go(X, boy, bx)); boy.pose("stand", 1); return true; }),
    after(X, 1200, async () => {
      X.C.place(bag, X.x0 + end - DX(19), X.y - 7, 1);
      await Promise.all([arrive(X, young, end, -1, "hold"), show(X, bag.el)]);
      const fast = Math.max(72, (end - yx) / 3);
      await walkWith(young, bag, 7, yx + 24, fast);
      return walkWith(young, bag, 7, yx, X.speed * 0.5);
    }),
  ]);
  // she sets the bag down; all three stand still
  young.pose("set", -1);
  await $(movePx(X, bag, yx - DX(20), 0, 700));
  await $(X.C.wait(300));
  young.pose("bow", -1);
  if (three) woman.pose("bow", 1);
  boy.pose("bow", 1);
  await $(X.C.wait(9000));
  young.pose("set", -1);
  await $(X.C.wait(400));
  young.pose("hold", -1);
  await $(movePx(X, bag, yx - DX(19), 7, 600));
  await $(posed(X, young, [["holdBow", 700], ["hold", 600]]));
  if (three) woman.pose("hold", 1);
  boy.pose("stand", 1);
  // she goes on more slowly; the two go back the way they came
  const back = three ? [(async () => { await $(walkWith(woman, bk, 3, 14, X.speed * 0.9)); await Promise.all([hide(X, woman.el), hide(X, bk.el)]); })(), leaveAt(X, boy, 14, "", X.speed * 0.9)] : [leaveAt(X, boy, 14)];
  await Promise.all([...back, after(X, 500, async () => {
    const slow = Math.max(34, (yx - 14) / 8);
    await $(walkWith(young, bag, 7, 14, slow));
    await Promise.all([hide(X, young.el), hide(X, bag.el)]);
    return true;
  })]);
}
async function visit(X) {
  const { L, C, R } = X, wide = L.bench != null, laid = R.st.laid || [], k = visitStone(L.stones.length, laid.length), sx = L.stones[k], end = L.w - 16;
  const man = person(X, "man"), young = person(X, "young");
  // the bench again, in front of whoever passes behind it
  let front = null;
  if (wide) front = prop(X, things().bench, "benchfront", L.bench, -2, 0);
  young.el.parentNode.appendChild(young.el);
  const yx = sx + 26, door = 14;
  await arrive(X, young, door, 1, "flower");
  await $(go(X, young, yx, "f"));
  young.pose("flower", -1);
  await $(X.C.wait(900));
  young.pose("lay", -1);
  await $(X.C.wait(1600));
  diaryMark(R, "laid", [...laid, k]); // it stays for the rest of the day
  X.P.D.ones = R.st.laid; X.P.redraw();
  young.pose("laid", -1);
  await $(X.C.wait(700));
  await $(posed(X, young, [["half", 350], ["bow", 1500, -1]]));
  if (!wide) { await $(X.C.wait(3000)); return leaveAt(X, young, door); }
  await $(go(X, young, L.bench - 12));
  front.el.style.opacity = "1";
  young.el.parentNode.appendChild(young.el);
  await $(posed(X, young, [["half", 350, 1], ["sit", 2000, 1]]));
  await $((async () => {
    await arrive(X, man, end, -1);
    await $(go(X, man, L.bench + 34, "", Math.max(X.speed * 0.8, (end - L.bench) / 6)));
    man.pose("stand", -1);
    await $(X.C.wait(400));
    man.pose("wave", -1);
    await $(X.C.wait(700));
    young.pose("sitWave", 1);
    await $(X.C.wait(1500));
    man.pose("stand", -1); young.pose("sit", 1);
    await $(X.C.wait(600));
    return leaveAt(X, man, door, "", X.speed * 1.2);
  })());
  await $(posed(X, young, [["half", 350, -1]]));
  await $(leaveAt(X, young, door));
}
async function lower(X) {
  const { L, Y } = X, man = person(X, "man"), boy = person(X, "boy"), x = MAN_AT(L), end = L.w - 16, P = L.pole;
  await arrive(X, man, x - 40, 1);
  await Promise.all([
    (async () => { await $(go(X, man, x)); man.pose("tie", 1); })(),
    (async () => { await arrive(X, boy, L.w - 8, -1); await $(go(X, boy, P + 58, "", 20)); boy.pose("stand", -1); })(),
  ]);
  await $(X.C.wait(800));
  await $(flagTo(X, man, Y.rise, 7000));
  man.pose("catch", 1);
  boy.pose("catch", -1);
  await $(X.C.wait(900));
  const from = flagNow(X);
  setFlag(X, "straight", Y.held, from, 900);
  await $(X.C.wait(2600));
  const flagEl = () => X.P.el() && X.P.el().querySelector('[data-md="flag"]');
  const fold = async (frame, k, bx) => {
    const el = flagEl();
    if (el) X.run.fx(el, [{ transform: "scale(1,1)" }, { transform: `scale(${k},1)` }], { duration: 1500, easing: "ease-in-out", fill: "forwards" });
    await $(go(X, boy, bx, "h", 12));
    boy.pose("catch", -1);
    await $(X.C.wait(300));
    setFlag(X, frame, Y.held);
    return true;
  };
  await $(fold("half", 0.5, P + 40));
  await $(X.C.wait(900));
  await $(fold("quarter", 0.58, P + 33));
  await $(X.C.wait(900));
  // he lays it over his arm
  setFlag(X, null);
  man.pose("armStand", 1);
  await $(posed(X, boy, [["stand", 1200, 1]]));
  // side by side, back along the row: the old man leads, the flag over his arm
  const far = 16, speed = Math.max(36, (x - far) / 8), beside = 17;
  await $(go(X, boy, x + beside, "", 30));
  boy.pose("stand", -1);
  man.pose("armStand", -1);
  await $(X.C.wait(300));
  await Promise.all([leaveAt(X, man, far, "a", speed), leaveAt(X, boy, far + beside, "", speed)]);
}
async function bench(X) {
  const { L } = X, man = person(X, "man"), sat = L.bench != null;
  const at = sat ? L.bench + 2 : L.pole - 30;
  X.P.D.lantern = sat ? { x: L.bench - 18, up: 14 } : { x: at - 20, up: 0 };
  X.P.redraw();
  await arrive(X, man, at, sat ? 1 : -1, sat ? "sit" : "stand");
  const s = (n) => (sat ? { r: "sit", down: "sitDown", up: "sitUp", front: "sitFront", lapel: "sitLapel" } : { r: "stand", down: "bow", up: "up", front: "stand", lapel: "lapel" })[n];
  await $(posed(X, man, [[s("r"), 2000], [s("down"), 2200], [s("r"), 1800], [s("up"), 2200], [s("front"), 1400], [s("lapel"), 700], [s("r"), 250], [s("lapel"), 900], [s("r"), 2600]]));
  await $(hide(X, man.el, 700));
}
const SCENES = { bench, half, stones, top, pause, visit, lower };

// ---- one sequence
// the woman's name, written out for the self-test's conformance check
const WOMAN = { name: "woman" };
function fadeAwayMd(run, C) {
  return Promise.all(C.actors.splice(0).map((a) => {
    a.walk.forEach((w) => w.cancel());
    return run.fx(a.el, [{ opacity: getComputedStyle(a.el).opacity }, { opacity: 0 }], { duration: 350, fill: "forwards" }).finished.catch(() => {}).then(() => a.el.remove());
  }));
}
async function memorialDay(run, ctx) {
  if (!(await run.settle(800))) return;
  const W = weatherMd(ctx), look = LOOKS.of(ctx);
  const P = placeFor(run, W, ctx), L = P.L;
  const R = diaryOf(run, "mdDate", {});
  const scene = pickScene(ctx, R.st);
  if (ctx.phase === "afternoon" && !ctx.noon) R.st = { ...R.st, turn: (R.st.turn || 0) + 1 };
  const Y = flagY(P.ph), fa = flagAt(ctx, scene, R.st), D = P.D;
  Object.assign(D, { W, swept: [], lantern: null, hideFlowers: null });
  D.n = scene === "stones" ? planted({ ...ctx, phase: "morning", noon: false }, R.st, L.stones.length) : scene === "bench" && smallHours(ctx) ? 0 : scene === "half" ? 0 : L.stones.length;
  D.ones = D.n && scene !== "stones" ? R.st.laid || [] : [];
  const flag = fa ? { f: W.flag, fy: Y[fa] } : null;
  if (P.d && JSON.stringify(D.flag && [D.flag.f, D.flag.fy]) !== JSON.stringify(flag && [flag.f, flag.fy])) { D.flag && !flag ? await fadeData({ P, run }, "flag", null, 900) : (D.flag = flag); }
  else D.flag = flag;
  P.redraw();
  if (run.dead || run.halted) return;
  const card = P.card ? DECOR.forPass(run.owner).find((c) => c.el === P.card) : null;
  if (P.card && !card) return run.sleep(1500);
  const x0 = card ? card.l : P.at().x0, y = card ? card.top - (card.cap ? 2 : 0) : P.at().y;
  let gone = null;
  await castPass(run, { legs: card ? [cardLeg(card, 1, 0)] : null, speed: 42, halt: (C) => { gone = fadeAwayMd(run, C); } }, async (C) => {
    const X = { run, ctx, C, P, L, W, look, R, Y, x0, y, speed: 42 };
    await SCENES[scene](X);
  });
  await gone;
  await run.sleep(900);
}

defineSeason({
  id: "memorial-day-us",
  name: "Memorial Day",
  aka: ["Decoration Day"],
  since: "0.3.4",
  version: 2,
  cultures: ["usa"],
  region: "nationwide",
  date: DATE.nthWeekday(5, 1, -1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: memorialDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the woman with the basket", select: '[data-sf-actor="woman"]' },
    decor: { name: "the flagpole and the stones", id: "md-place", min: 1 },
  },
  internals: { ART, MD_PAL, POSES, F, FLAG, sceneOf, pickScene, weatherMd, wearOf, planted, visitStone, flagAt, preset, stageMd, poleFor, flagY, things, figSprite, SCENES: ["bench", "half", "stones", "top", "pause", "visit", "lower"] },
});
} // end of the show's own code
}
