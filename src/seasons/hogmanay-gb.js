// hogmanay-gb: Hogmanay in Scotland, 29 December to 2 January (torches and a march to a castle on the 29th, a quiet dusty house on the 30th, the cleaning, the new fire and the bells on the 31st, the first foot on the step on the 1st, visits and the steak pie)
//
// From the research: cleaning and carrying out the ash before the bells, the
// ring with arms crossed for the last verse, the dark-haired first-footer with
// coal, shortbread, black bun and a shut bottle, the torchlight procession with
// Vikings, pipes and drums. The family, the hours of the cleaning, 30 December,
// 2 January, the visitors' coats and the weather are the show's own. Nobody
// drinks, every flame is steady, nothing is thrown.

// ---- art
const HG_PAL = {
  ...PAL,
  A: "#3f6fb5", G: "#8b8f98", W: "#e8e6dd", E: "#3f8f58", Y: "#f2c443", R: "#c0392b", B: "#8b5a2e", N: "#6a4a2a", P: "#7e4a94", V: "#4a5064",
  D: "#2f5a41", K: "#17151a", H: "#bfc3c8", h: "#eef0f4", C: "#c23b33", J: "#2b3242", Q: "#414a5e", L: "#35303a", Z: "#3a2a1f", M: "#b34f2a", F: "#e6e23a",
  T: "#7b5537", t: "#3b3542", O: "#402d20", q: "#b98a52", p: "#d9b77e", c: "#e8c887", i: "#4b4f58", I: "#7b808a", j: "#a3a8b2", S: "#c99a63",
  z: "#ffb02e", y: "#ffd84a", f: "#fff3b0", m: "#8c2f2a", U: "#8f9aa8", X: "#5c6572", x: "#56585c", v: "#5a8fd6",
  1: "#d8c9a8", 2: "#c4b08a", 3: "#2a3552", 4: "#a8cbe8", 5: "#9aa0aa", 6: "#6f7480", 7: "#c8cdd6", 8: "#7a5a3c", 9: "#d88a2a",
};
const hgArt = (frames, o) => ({ frames, pal: HG_PAL, ...o });

// Two pixels of arm from a shoulder to a hand, the hand two by two.
function hgArm(g, sx, sy, hx, hy, col) {
  line(g, sx, sy, hx, hy, col); line(g, sx + 1, sy, hx + 1, hy, col);
  for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) px(g, hx + x, hy + y, "s");
}
const HG_W = 24, HG_H = 32, HG_CX = 11;
// The poses: legs "stand" | 0..3 (walking) | "sit" | "floor" | "kneel" | "lift" | "over"; near, far: the hand,
// from that shoulder; lean (the shoulders ahead), head [dx, dy], mouth, eyes shut, back (seen from behind).
const HG_POSES = {
  stand: {},
  w0: { legs: 0, near: [2, 6], far: [-2, 5] }, w1: { legs: 1 }, w2: { legs: 2, near: [-2, 5], far: [2, 6] }, w3: { legs: 3 },
  c0: { legs: 0, near: [5, 5], far: [-1, 6] }, c1: { legs: 2, near: [5, 5], far: [-1, 6] }, c: { near: [5, 5], far: [-1, 6] },
  b0: { legs: 0, near: [4, 4], far: [8, 4] }, b1: { legs: 2, near: [4, 4], far: [8, 4] }, b: { near: [4, 4], far: [8, 4] },
  lb0: { legs: 0, near: [4, 6], far: [9, 6], lean: -3 }, lb1: { legs: 2, near: [4, 6], far: [9, 6], lean: -3 }, lb: { near: [4, 6], far: [9, 6], lean: -3 },
  br0: { legs: 1, near: [5, 1], far: [8, 3], lean: 1 }, br1: { legs: 3, near: [6, 2], far: [10, 3], lean: 2 },
  out: { near: [7, 2], far: [10, 3] }, outLow: { near: [7, 5], far: [10, 5] },
  open: { near: [6, 3], far: [-6, 3] }, join: { near: [3, 5], far: [-3, 5] }, joinS: { near: [3, 4], far: [-3, 4], mouth: "open" },
  cross: { near: [-9, 4], far: [9, 4], cross: true }, crossS: { near: [-9, 4], far: [9, 4], cross: true, mouth: "open" },
  back: { near: [-9, 4], far: [9, 4], back: true }, turnTo: { near: [8, 2], far: [-1, 6] },
  up: { near: [3, -9], far: [-3, -9], mouth: "open" }, upW: { legs: 1, near: [3, -9], far: [-3, -9], mouth: "open" },
  down: { head: [1, 3] }, peek: { head: [1, 1] }, lookup: { head: [1, -2], up: true }, turn: { head: [-2, 0], back: false, flipHead: true },
  lift: { legs: "lift", near: [3, 4], far: [-1, 5] }, over: { legs: "over", near: [5, 4], far: [-1, 5] },
  overOffer: { legs: "over", near: [8, 2], far: [1, 6] }, overDown: { legs: "over", near: [6, 4], far: [0, 6] },
  sit: { legs: "sit", near: [5, 5], far: [7, 5] }, nod1: { legs: "sit", near: [5, 5], far: [7, 5], head: [2, 3], shut: true, lean: 1 },
  sitUp: { legs: "sit", near: [5, 5], far: [7, 5], head: [1, -1], up: true },
  floor: { legs: "floor", near: [5, 5], far: [7, 5] }, floorB: { legs: "floor", near: [4, 6], far: [5, 6], head: [-1, 1], lean: -2 },
  kneel: { legs: "kneel", near: [5, 4], far: [1, 6] }, draw0: { legs: "kneel", near: [8, 2], far: [1, 6], head: [1, 1] }, draw1: { legs: "kneel", near: [9, 3], far: [1, 6], head: [1, 1] },
  bend: { legs: "stand", near: [6, 9], far: [9, 9], lean: 4, head: [1, 1] }, bendB: { legs: "stand", near: [7, 8], far: [10, 8], lean: 4, head: [1, 1] },
  reach: { near: [8, 2], far: [-1, 6] }, reachLow: { near: [8, 6], far: [-1, 6], lean: 2 },
  hold: { near: [6, 2], far: [-1, 6] }, hold0: { legs: 0, near: [6, 2], far: [-1, 6] }, hold1: { legs: 2, near: [6, 2], far: [-1, 6] },
  straight: { near: [10, 1], far: [-1, 6] }, breathe: { near: [10, 1], far: [-1, 6], mouth: "open" },
  // hands on the table top, on the door handle, on the grate, over the pie, behind the chair, and in the ring
  tab: { near: [8, 4], far: [-1, 6] }, tabG: { near: [8, 2], far: [-1, 6] }, tabF: { near: [8, 9], far: [-1, 6], lean: 2 }, t0: { legs: 0, near: [8, 4], far: [-1, 6] }, t1: { legs: 2, near: [8, 4], far: [-1, 6] },
  knob: { near: [8, -3], far: [-1, 6] }, knobG: { near: [8, -5], far: [-1, 6] }, knob2: { near: [8, -5], far: [12, -2] },
  lay: { legs: "kneel", near: [9, 0], far: [1, 6], head: [1, 1] }, layC: { legs: "kneel", near: [9, 3], far: [1, 6], head: [1, 1] },
  cutU: { near: [8, -5], far: [8, 3], head: [1, 1], lean: 1 }, sitBack: { legs: "sit", near: [5, 5], far: [-7, 4] },
  ring: { near: [6, 2], far: [-6, 2] }, ringS: { near: [6, 2], far: [-6, 2], mouth: "open" },
  // (the one at the back of a ring of three holds his hands low, so that no arm crosses a face)
  ringLow: { near: [6, 10], far: [-6, 10] }, ringLowS: { near: [6, 10], far: [-6, 10], mouth: "open" },
  crossLow: { near: [-9, 8], far: [9, 8], cross: true }, crossLowS: { near: [-9, 8], far: [9, 8], cross: true, mouth: "open" },
  sight: { near: [8, -3], far: [4, -1], head: [0, 0] }, both: { near: [5, 1], far: [8, 2] },
  sbend: { legs: "kneel", near: [8, 8], far: [11, 8], lean: 3, head: [1, 1] },
  warm: { near: [7, 3], far: [10, 4], lean: 1 }, cut0: { near: [5, 4], far: [8, 5], head: [1, 1], lean: 1 }, cut1: { near: [8, 5], far: [8, 5], head: [1, 2], lean: 1 },
  feel: { near: [9, 3], far: [10, 6], shut: true, head: [0, -1], lean: 1 }, leanB: { near: [3, 2], far: [-2, 3], lean: -3, head: [-1, 0] },
  sitBent: { legs: "sit", near: [8, 4], far: [10, 4], lean: 3, head: [1, 1] },
};
const HG_P = Object.fromEntries(Object.keys(HG_POSES).map((k, i) => [k, i]));
// One person on a 24 × 32 grid, facing right, standing on its bottom row.
function hgFig(L, p) {
  const g = grid(HG_W, HG_H), [P, H, V] = pen(g), cx = HG_CX, lean = p.lean || 0;
  const mode = p.legs == null ? "stand" : p.legs;
  const hip = mode === "sit" ? HG_H - 8 : mode === "floor" ? HG_H - 3 : mode === "kneel" ? HG_H - 6 : HG_H - L.ll;
  const sy = hip - L.tl, top = sy - 8, half = L.half, lx = Math.round(lean / 2);
  const near = p.near || [1, 7], far = p.far || [-1, 7];
  const ns = [cx + half - 2 + lx, sy + 1], fs = [cx - half + lx, sy + 1];
  const nh = [ns[0] + near[0], ns[1] + near[1]], fh = [fs[0] + far[0], fs[1] + far[1]];
  const hx = cx + lean + (p.head ? p.head[0] : 0), hy = top + (p.head ? p.head[1] : 0);
  if (!p.back && L.plait) { V(hx - 4, hy + 3, hy + 9, "M"); V(hx - 5, hy + 5, hy + 11, "M"); P(hx - 5, hy + 12, "R"); P(hx - 4, hy + 10, "R"); }
  if (!p.cross) hgArm(g, fs[0], fs[1], fh[0], fh[1], L.sleeve);
  // legs
  const leg = (x, foot, from, to) => { for (let y = from; y <= to; y++) { const f = (y - from) / (to - from || 1), xx = Math.round(x + (foot - x) * f); P(xx, y, y >= to - 1 ? L.boot : L.pants); P(xx + 1, y, y >= to - 1 ? L.boot : L.pants); if (y === to) P(xx + 2, y, L.boot); } };
  const skirt = (from, to, spread) => { for (let y = from; y <= to; y++) { const w = half + Math.round(((y - from) * spread) / Math.max(1, to - from)); H(cx - w, cx + w - 1, y, L.skirt); } };
  if (mode === "sit") { H(cx - 3, cx + 6, hip, L.skirt || L.pants); H(cx - 3, cx + 6, hip + 1, L.skirt || L.pants); if (L.skirt) for (let y = hip + 2; y < HG_H - 2; y++) H(cx + 1, cx + 6, y, L.skirt); else V(cx + 5, hip + 2, HG_H - 2, L.pants), V(cx + 6, hip + 2, HG_H - 2, L.pants); H(cx + 4, cx + 8, HG_H - 1, L.boot); if (!L.skirt) H(cx + 5, cx + 7, HG_H - 2, L.boot); }
  else if (mode === "floor") { H(cx - 3, cx + 7, hip, L.skirt || L.pants); H(cx - 3, cx + 8, hip + 1, L.skirt || L.pants); H(cx + 7, cx + 9, hip + 2, L.boot); H(cx + 8, cx + 9, hip + 1, L.boot); }
  else if (mode === "kneel") { H(cx - 3, cx + 3, hip, L.skirt || L.pants); H(cx - 4, cx + 3, hip + 1, L.skirt || L.pants); V(cx + 3, hip + 1, HG_H - 1, L.skirt || L.pants); V(cx + 4, hip + 1, HG_H - 1, L.pants); H(cx - 6, cx + 2, HG_H - 2, L.skirt || L.pants); H(cx - 6, cx + 2, HG_H - 1, L.skirt || L.pants); H(cx - 8, cx - 6, HG_H - 1, L.boot); }
  else {
    if (mode === "lift") { leg(cx - 3, cx - 3, hip, HG_H - 1); H(cx, cx + 6, hip, L.pants); H(cx, cx + 7, hip + 1, L.pants); V(cx + 6, hip + 2, hip + 5, L.pants); V(cx + 7, hip + 2, hip + 5, L.pants); H(cx + 6, cx + 9, hip + 6, L.boot); H(cx + 6, cx + 9, hip + 7, L.boot); }
    else if (mode === "over") { leg(cx - 3, cx - 5, hip, HG_H - 1); leg(cx, cx + 6, hip, HG_H - 1); }
    else {
      const set = typeof mode === "number" ? [[[-2, -5], [1, 4]], [[-2, -2], [0, 1]], [[-1, 3], [1, -4]], [[-2, -1], [1, 1]]][mode] : [[-3, -3], [1, 2]];
      for (const [a, b] of set) leg(cx + a, cx + b, hip, HG_H - 1);
    }
    if (L.skirt) skirt(hip, HG_H - 4, 2);
  }
  // torso
  for (let y = sy; y <= hip; y++) { const s = Math.round((lean * (hip - y)) / (hip - sy || 1) / 1.4); H(cx - half + s, cx + half - 1 + s, y, L.body); }
  if (L.coat && mode !== "sit" && mode !== "kneel" && mode !== "floor") for (let y = hip; y <= Math.min(HG_H - 5, hip + L.coat); y++) { H(cx - half - 1, cx + half, y, L.body); P(cx + 1, y, L.shade || "o"); }
  if (L.kilt) { for (let y = hip - 1; y <= hip + 4; y++) H(cx - half - (y > hip + 1 ? 1 : 0), cx + half - 1 + (y > hip + 1 ? 1 : 0), y, "Q"); H(cx - half, cx + half - 1, hip - 1, "L"); }
  if (L.coat) V(cx + 1 + lx, sy + 1, hip, L.shade || "o");
  if (L.waist) { for (let y = sy + 1; y <= hip; y++) H(cx - half + lx, cx + half - 1 + lx, y, "V"); V(cx + 1 + lx, sy, sy + 3, "W"); V(cx + 2 + lx, sy, sy + 2, "W"); }
  if (L.cardigan) V(cx + 1 + lx, sy + 1, hip, "h");
  if (L.vest) { for (let y = sy + 1; y <= hip; y++) H(cx - half + lx, cx + half - 1 + lx, y, "F"); V(cx + 1 + lx, sy + 1, hip, L.body); }
  if (L.apron) { for (let y = sy + 4; y <= Math.min(HG_H - 5, hip + 5); y++) H(cx - 1 + lx, cx + half + lx, y, "W"); H(cx - half + lx, cx + half + lx, sy + 4, "h"); }
  if (L.dress) { H(cx - half + lx, cx + half - 1 + lx, hip - 2, "h"); }
  // head
  if (L.hood) for (let y = hy - 1; y <= hy + 8; y++) H(hx - 5, hx + 4, y, L.hood);
  if (p.back) {
    for (let y = hy + 1; y <= hy + 7; y++) H(hx - 3, hx + 3, y, L.hood || L.hair || "s");
    H(hx - 2, hx + 2, hy, L.hood || L.hair || "s");
    if (L.plait) { V(hx, hy + 6, hy + 14, "M"); V(hx - 1, hy + 7, hy + 13, "M"); P(hx, hy + 15, "R"); P(hx - 1, hy + 14, "R"); }
  } else {
    const d = p.flipHead ? -1 : 1, F = (x) => hx + d * x;
    const FH = (a, b, y, ch) => H(Math.min(F(a), F(b)), Math.max(F(a), F(b)), y, ch);
    for (let y = hy + 1; y <= hy + 6; y++) FH(-3, 3, y, "s");
    FH(-2, 2, hy + 7, "s");
    const ey = hy + (p.up ? 3 : 4);
    if (p.shut) { FH(0, 0, ey, "a"); FH(2, 2, ey, "a"); }
    else { P(F(0), ey, "k"); P(F(2), ey, "k"); }
    P(F(4), hy + 5 - (p.up ? 1 : 0), "s");
    if (L.wet) { P(F(-3), hy + 3, "K"); P(F(-3), hy + 4, "K"); P(F(-2), hy + 3, "K"); }
    const hair = L.hair;
    if (hair) {
      FH(-3, 2, hy, hair); FH(-4, 3, hy + 1, hair); FH(-4, -2, hy + 2, hair); FH(-4, -3, hy + 3, hair); FH(-4, -4, hy + 4, hair);
      if (L.style === "bun") { FH(-6, -4, hy - 1, hair); FH(-6, -3, hy, hair); FH(-5, -4, hy + 1, hair); }
      if (L.style === "black") { FH(-2, 3, hy - 1, hair); FH(-3, 3, hy, hair); FH(1, 3, hy + 2, hair); FH(-4, -3, hy + 5, hair); }
      if (L.style === "plait") { FH(-1, 3, hy + 2, hair); }
    } else { FH(-2, 2, hy, "s"); FH(-3, 3, hy + 1, "s"); P(F(0), hy + 1, "h"); FH(-4, -3, hy + 3, "H"); FH(-4, -3, hy + 4, "H"); FH(-4, -3, hy + 5, "H"); }
    if (L.wet) for (const [x, y] of [[-2, -1], [1, 0], [-4, 2], [3, 1], [-4, 6]]) P(F(x), hy + y, "4");
    // thin round rims, the corners left out: skin and the eye inside each
    if (L.glasses) { for (const a of [-1, 2]) { FH(a, a + 1, ey - 1, "I"); FH(a, a + 1, ey + 1, "I"); } for (const x of [-2, 1, 4]) P(F(x), ey, "I"); }
    if (L.beard) { const b = L.beard; for (let y = hy + 5; y <= hy + 8; y++) FH(-3, -2, y, b); FH(3, 3, hy + 6, b); FH(3, 3, hy + 7, b); FH(-3, 3, hy + 7, b); FH(-2, 2, hy + 8, b); FH(-1, 1, hy + 9, b); }
    if (p.mouth === "open") { FH(1, 2, hy + 6, "o"); FH(1, 2, hy + 7, "o"); }
    else FH(1, 2, hy + 6, "m");
  }
  if (L.bobble) { H(hx - 3, hx + 3, hy - 1, "R"); H(hx - 4, hx + 3, hy, "R"); H(hx - 4, hx + 4, hy + 1, "W"); H(hx - 1, hx, hy - 3, "W"); H(hx - 2, hx + 1, hy - 2, "W"); }
  if (L.cap) { H(hx - 3, hx + 3, hy - 1, L.cap); H(hx - 4, hx + 3, hy, L.cap); H(hx - 4, hx + 4, hy + 1, L.cap); }
  if (L.helm) { H(hx - 1, hx + 1, hy - 2, "j"); H(hx - 3, hx + 3, hy - 1, "j"); H(hx - 3, hx + 3, hy, "j"); H(hx - 4, hx + 4, hy + 1, "x"); }
  if (L.hood) { H(hx - 4, hx + 3, hy - 2, L.hood); H(hx - 4, hx + 4, hy - 1, L.hood); V(hx + 4, hy, hy + 2, L.hood); }
  // the collar turned up stands past both cheeks, lighter than the coat; wet hair shines and drips
  if (L.collar) for (const x of [-5, -4, 4, 5]) V(hx + x, hy + (x === -4 || x === 4 ? 5 : 3), sy, x === -4 || x === 4 ? "E" : "K");
  if (L.scarf) { H(hx - 3, hx + 3, sy - 1, L.scarf); H(hx - 3, hx + 3, sy, L.scarf); if (L.wind) { H(L.wind < 0 ? hx - 9 : hx + 3, L.wind < 0 ? hx - 3 : hx + 9, sy, L.scarf); H(L.wind < 0 ? hx - 11 : hx + 6, L.wind < 0 ? hx - 6 : hx + 11, sy + 1, L.scarf); } else V(hx + 2, sy + 1, sy + 5, L.scarf), V(hx + 3, sy + 1, sy + 4, L.scarf); }
  // arms crossed over the chest: an X with a dark edge, each hand out on the other side
  if (p.cross) for (const s of [-1, 1]) {
    const x0 = cx - s * (half - 1) + lx, x1 = cx + s * (half + 3) + lx;
    line(g, x0, sy + 3, x1, sy + 8, "K"); line(g, x0, sy + 1, x1, sy + 6, "h"); line(g, x0, sy + 2, x1, sy + 7, L.sleeve);
    for (let y = sy + 6; y <= sy + 7; y++) H(Math.min(x1, x1 + s), Math.max(x1, x1 + s), y, "s");
  }
  else hgArm(g, ns[0], ns[1], nh[0], nh[1], L.sleeve);
  return { rows: out(g), near: [nh[0], nh[1]], far: [fh[0], fh[1]], head: [hx, hy], shoulder: [cx + lx, sy, half] };
}
const HG_BASE = { boot: "Z", pants: "J", ll: 9, tl: 10, half: 4, sleeve: "A", body: "A" };
const hgLook = (o) => ({ ...HG_BASE, sleeve: o.body, ...o });
const HG_GRAN = { body: "A", skirt: "G", hair: "h", style: "bun", glasses: true, ll: 8, tl: 8, cardigan: true };
const HG_GIRL = { body: "E", pants: "V", hair: "M", style: "plait", plait: true, ll: 7, tl: 7, half: 3 };
const HG_UNCLE = { body: "B", hair: "M", beard: "M", half: 5, ll: 9, tl: 10 };
const HG_CAT_PAL = { ...PAL, K: "#201d24", W: "#f4f4f0", g: "#9ad06a", p: "#e79aa6" };
// Every look: who, and how it is dressed.
const HG_LOOKS = {
  gran: HG_GRAN, granApron: { ...HG_GRAN, apron: true },
  girl: HG_GIRL,
  girlOut: { ...HG_GIRL, body: "Y", coat: 3, shade: "9", bobble: true },
  girlHood: { ...HG_GIRL, body: "Y", coat: 3, shade: "9", hood: "Y" },
  girlHot: { ...HG_GIRL, bobble: false },
  uncle: HG_UNCLE,
  uncleOut: { ...HG_UNCLE, body: "N", coat: 4, shade: "Z", cap: "J" },
  uncleHood: { ...HG_UNCLE, body: "N", coat: 4, shade: "Z", hood: "N" },
  nbW: { body: "P", skirt: "P", hair: "H", ll: 9, tl: 9, dress: true },
  nbM: { body: "W", waist: true, ll: 10, tl: 10, pants: "t" },
  nbWout: { body: "V", skirt: "P", hair: "H", ll: 9, tl: 9, coat: 5, shade: "J", scarf: "P" },
  nbMout: { body: "t", ll: 10, tl: 10, coat: 5, shade: "K", scarf: "U" },
  ff: { body: "D", hair: "K", style: "black", scarf: "C", coat: 5, shade: "o", ll: 11, tl: 10 },
  ffWet: { body: "D", hair: "K", style: "black", scarf: "C", coat: 5, shade: "o", ll: 11, tl: 10, wet: true, collar: true },
  ffHot: { body: "W", hair: "K", style: "black", scarf: "C", ll: 11, tl: 10, pants: "t" },
  steward: { body: "V", vest: true, hair: "b", coat: 3, shade: "J", ll: 9, tl: 9 },
  stewardHood: { body: "V", vest: true, hair: "b", coat: 3, shade: "J", ll: 9, tl: 9, hood: "V" },
  bear1: { body: "R", coat: 3, shade: "m", cap: "J", hair: "a", scarf: "v", ll: 9, tl: 9 },
  bear1Hood: { body: "R", coat: 3, shade: "m", hood: "R", scarf: "v", hair: "a", ll: 9, tl: 9 },
  bear2: { body: "A", coat: 3, shade: "u", cap: "R", hair: "k", scarf: "Y", ll: 9, tl: 10 },
  bear2Hood: { body: "A", coat: 3, shade: "u", hood: "A", scarf: "Y", hair: "k", ll: 9, tl: 10 },
};
// In the wind a scarf flies to one side: "Wl" behind who faces right, "Wf" behind who faces left.
for (const n of Object.keys(HG_LOOKS)) if (HG_LOOKS[n].scarf) Object.assign(HG_LOOKS, { [n + "Wl"]: { ...HG_LOOKS[n], wind: -1 }, [n + "Wf"]: { ...HG_LOOKS[n], wind: 1 } });
const hgMade = (name) => {
  const L = hgLook(HG_LOOKS[name]), list = Object.values(HG_POSES).map((p) => hgFig(L, p));
  return { rows: list.map((f) => f.rows), hands: list.map((f) => [f.near, f.far]), head: list.map((f) => f.head), shoulder: list.map((f) => f.shoulder) };
};
const HG_MADE = Object.fromEntries(Object.keys(HG_LOOKS).map((n) => [n, hgMade(n)]));
const hgSheets = lazyArt(Object.fromEntries(Object.entries(HG_MADE).map(([n, m]) => [n, hgArt(m.rows)])));
// Snow lying on whoever is outdoors.
// (on the head, and on both shoulders beside it)
const hgSnowOn = (m) => snowTop(m.rows, { rel: true, maxRow: 9 }).map((rows, i) => {
  const g = rows.map((r) => [...r]), [cx, sy, half] = m.shoulder[i];
  for (let k = 0; k < 3; k++) { px(g, cx - half + k, sy + 1, "n"); px(g, cx + half + 1 - k, sy + 1, "n"); }
  return out(g);
});
const hgCaps = lazyArt(Object.fromEntries(Object.entries(HG_MADE).map(([n, m]) => [n, hgArt(hgSnowOn(m), { ring: false })])));

// The two Vikings (the dress of this repository's Up Helly Aa squad, without weapon): plain round helmets.
const HGV_KINDS = { red: { cloak: "R", dark: "m", tunic: "t", beard: "H", hair: "H" }, blue: { cloak: "v", dark: "u", tunic: "T", beard: "N", hair: "N" } };
function hgvHelmet(g, cx, top) {
  const [P, H] = pen(g);
  H(cx - 1, cx + 1, top, "j"); H(cx - 3, cx + 3, top + 1, "j"); H(cx - 3, cx + 3, top + 2, "j"); H(cx - 4, cx + 4, top + 3, "x");
  P(cx - 1, top + 1, "h"); P(cx - 2, top + 2, "h"); P(cx + 1, top + 3, "j"); P(cx + 1, top + 4, "j");
}
function hgvViking(kind, legs, o = {}) {
  const k = HGV_KINDS[kind], g = grid(18, 28), [P, H, V] = pen(g), cx = 8, top = 1, sy = 11, dy = 0;
  for (let y = sy; y <= 23; y++) {
    const s = Math.floor((y - sy) / 4) + (o.stream ? Math.floor((y - sy) / 2) : 0);
    H(cx - 5 - s, cx - 2, y, k.cloak); P(cx - 5 - s, y, k.dark);
  }
  const L = typeof legs === "number" ? [[[-2, -6], [1, 6]], [[-2, -2], [1, 1]], [[-1, 4], [1, -5]], [[-2, -1], [1, 1]]][legs] : legs === "s0" ? [[-2, -3], [1, 2]] : legs === "s1" ? [[-2, -1], [1, 0]] : [[-3, -3], [1, 2]];
  for (const [a, b] of L) for (let y = 19 + dy; y <= 27; y++) { const x = Math.round(cx + a + (b - a) * ((y - 19) / 8)); P(x, y, y >= 25 ? "O" : "t"); P(x + 1, y, y >= 25 ? "O" : "t"); if (y === 27) P(x + 2, y, "O"); }
  for (let y = sy; y <= 20; y++) H(cx - 3, cx + 3, y, k.tunic);
  H(cx - 3, cx + 3, 16, "L"); P(cx + 1, 16, "y");
  H(cx - 2, cx + 2, sy - 1, k.cloak); V(cx - 3, sy, sy + 4, k.cloak);
  hgArm(g, cx - 3, sy + 1, cx - 5, 18, k.tunic);
  const hx = cx, hy = top;
  const d = o.back ? -1 : 1;
  for (let y = hy + 2; y <= hy + 8; y++) H(hx - 3, hx + 3, y, "s");
  P(hx + d * 0, hy + 5, "k"); P(hx + d * 2, hy + 5, "k"); P(hx + d * 4, hy + 6, "s");
  V(hx - d * 4, hy + 4, hy + 7, k.hair);
  V(hx - 3, hy + 6, hy + 9, k.beard); V(hx + 3, hy + 7, hy + 9, k.beard); H(hx - 3, hx + 3, hy + 9, k.beard); H(hx - 2, hx + 2, hy + 10, k.beard); H(hx + d - 1, hx + d, hy + 7, "m");
  if (o.hood) for (let y = hy + 3; y <= hy + 9; y++) { H(hx - 6, hx - 4, y, k.cloak); }
  hgvHelmet(g, hx, hy);
  const near = o.near || [12, 18];
  hgArm(g, cx + 2, sy + 1, near[0], near[1], k.tunic);
  return out(g);
}
const HGV_POSES = [[0], [1], [2], [3], ["stand"], ["stand", { back: true }], ["s0"], ["s1"]];
const hgvSheet = (kind, o) => HGV_POSES.map(([l, more]) => hgvViking(kind, l, { ...o, ...more }));
const hgViks = lazyArt({
  red: hgArt(hgvSheet("red", {})), blue: hgArt(hgvSheet("blue", {})), redWet: hgArt(hgvSheet("red", { hood: true })), blueWet: hgArt(hgvSheet("blue", { hood: true })),
  redWind: hgArt(hgvSheet("red", { stream: true })), blueWind: hgArt(hgvSheet("blue", { stream: true })),
  redWetWind: hgArt(hgvSheet("red", { hood: true, stream: true })), blueWetWind: hgArt(hgvSheet("blue", { hood: true, stream: true })),
});

// The piper and the drummer: dark jackets, plain dark kilts; 0-3 walking, 4 standing.
function hgBand(kind, f, o = {}) {
  const L = hgLook({ body: "J", kilt: true, hair: kind === "piper" ? "a" : "b", cap: o.hood ? null : "J", hood: o.hood ? "J" : null, pants: "h", boot: "K", ll: 9, tl: 10 });
  const p = kind === "piper" ? { legs: f < 4 ? f : "stand", near: [6, 4], far: [8, 6], mouth: "open" } : { legs: f < 4 ? f : "stand", near: [6, f % 2 ? 1 : 4], far: [9, f % 2 ? 4 : 1] };
  const fig = hgFig(L, p), g = fig.rows.map((r) => [...r]), [P, H, V] = pen(g);
  if (kind === "piper") {
    line(g, 8, 13, 3, 3, "Z"); line(g, 10, 13, 8, 2, "Z"); line(g, 6, 13, 1, 7, "Z"); P(3, 2, "H"); P(8, 1, "H"); P(1, 6, "H");
    for (let y = 14; y <= 19; y++) H(6, 12 - (y > 17 ? 1 : 0), y, "Q");
    H(7, 10, 15, "u"); line(g, 17, 13, 19, 22, "K"); line(g, 13, 14, 17, 13, "K"); P(fig.near[0], fig.near[1], "s"); P(fig.far[0], fig.far[1], "s");
  } else {
    for (let y = 17; y <= 24; y++) H(14, 21, y, y === 17 || y === 24 ? "R" : "W");
    line(g, 14, 18, 17, 23, "R"); line(g, 17, 23, 21, 18, "R");
    line(g, fig.near[0] + 1, fig.near[1], fig.near[0] + 4, 16, "p"); line(g, fig.far[0] + 1, fig.far[1], fig.far[0] + 3, 16, "p");
  }
  return out(g);
}
const HG_FIVE = [0, 1, 2, 3, 4];
const hgBandArt = lazyArt({
  piper: hgArt(HG_FIVE.map((f) => hgBand("piper", f))), drummer: hgArt(HG_FIVE.map((f) => hgBand("drummer", f))),
  piperHood: hgArt(HG_FIVE.map((f) => hgBand("piper", f, { hood: true }))), drummerHood: hgArt(HG_FIVE.map((f) => hgBand("drummer", f, { hood: true }))),
});

// ---- things
const hgDraw = (w, h, fn) => { const g = grid(w, h); fn(g, ...pen(g)); return out(g); };
const hgDisc = (g, cx, cy, rx, ry, ch) => { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x * x) / (rx * rx + 0.4) + (y * y) / (ry * ry + 0.4) <= 1) px(g, cx + x, cy + y, ch); };
// A small angular lump, glinting: lighter than the coats and the cat, nothing on top.
const HG_COAL = hgDraw(5, 4, (g, P, H) => { H(3, 3, 0, "h"); H(1, 3, 1, "6"); P(4, 1, "x"); H(0, 4, 2, "x"); P(1, 2, "h"); P(3, 2, "6"); H(0, 2, 3, "x"); });
// What is laid in the grate, as she holds it: crumpled paper, a few thin sticks, the last twig.
const HG_PAPER = hgDraw(5, 4, (g, P, H) => { H(1, 3, 0, "h"); H(0, 4, 1, "W"); H(0, 4, 2, "h"); P(2, 1, "7"); H(1, 3, 3, "W"); });
const HG_STICKS = hgDraw(9, 4, (g) => { line(g, 0, 0, 8, 2, "q"); line(g, 0, 2, 8, 1, "8"); line(g, 0, 3, 8, 3, "q"); });
const HG_SHORT = hgDraw(12, 7, (g) => { hgDisc(g, 5, 3, 5, 3, "c"); line(g, 5, 3, 0, 3, "8"); line(g, 5, 3, 11, 3, "8"); line(g, 5, 3, 2, 0, "8"); line(g, 5, 3, 8, 0, "8"); line(g, 5, 3, 2, 6, "8"); line(g, 5, 3, 8, 6, "8"); });
const HG_PIECE = hgDraw(4, 4, (g, P, H) => { H(0, 0, 0, "c"); H(0, 1, 1, "c"); H(0, 2, 2, "c"); P(1, 1, "8"); H(0, 3, 3, "p"); });
const HG_SMALLEST = hgDraw(3, 3, (g, P, H) => { H(0, 2, 0, "c"); H(0, 2, 1, "c"); H(1, 1, 2, "p"); });
const HG_BUN = hgDraw(9, 7, (g, P, H) => { H(1, 7, 0, "8"); H(0, 8, 1, "Z"); for (let y = 2; y < 6; y++) H(0, 8, y, "Z"); H(1, 7, 6, "O"); [[2, 3], [5, 2], [6, 4], [3, 5]].forEach(([x, y]) => P(x, y, "m")); });
const HG_BOTTLE = hgDraw(6, 13, (g, P, H) => { H(2, 3, 0, "p"); H(2, 3, 1, "p"); H(2, 3, 2, "9"); H(2, 3, 3, "9"); H(1, 4, 4, "9"); for (let y = 5; y < 13; y++) H(0, 5, y, "9"); for (let y = 7; y < 11; y++) H(0, 5, y, "W"); P(1, 5, "y"); P(1, 6, "y"); });
const HG_BASKET = hgDraw(13, 11, (g, P, H, V) => { H(4, 8, 0, "8"); P(3, 1, "8"); P(9, 1, "8"); V(2, 2, 4, "8"); V(10, 2, 4, "8"); for (let y = 5; y < 11; y++) H(y > 8 ? 1 : 0, y > 8 ? 11 : 12, y, y % 2 ? "S" : "q"); H(0, 12, 5, "8"); P(5, 4, "c"); P(6, 4, "c"); P(7, 4, "Z"); P(8, 3, "9"); });
const HG_BROOM = hgDraw(8, 15, (g, P, H, V) => { line(g, 1, 0, 4, 9, "q"); line(g, 2, 0, 5, 9, "8"); H(3, 6, 10, "R"); for (let y = 11; y < 15; y++) H(3 - Math.min(2, y - 10), 7, y, y % 2 ? "p" : "q"); });
const HG_SHOVEL = hgDraw(12, 8, (g, P, H) => { line(g, 0, 0, 6, 4, "Z"); line(g, 1, 0, 7, 4, "Z"); H(6, 11, 5, "I"); H(6, 11, 6, "i"); H(7, 11, 4, "5"); H(9, 11, 3, "5"); });
const HG_BUCKETS = [0, 1].map((full) => hgDraw(10, 10, (g, P, H, V) => { H(2, 7, 0, "i"); V(1, 1, 3, "i"); V(8, 1, 3, "i"); for (let y = 4; y < 10; y++) H(y > 7 ? 2 : 1, y > 7 ? 7 : 8, y, "I"); H(1, 8, 4, "j"); if (full) { H(3, 6, 2, "5"); H(2, 7, 3, "7"); } }));
// The pie whole, with one cut, with a wedge cut out.
const HG_PIE = [0, 1, 2].map((cut) => hgDraw(15, 7, (g, P, H, V) => { H(4, 10, 0, "p"); H(2, 12, 1, "c"); H(1, 13, 2, "9"); H(0, 14, 3, "v"); H(0, 14, 4, "u"); H(1, 13, 5, "u"); H(2, 12, 6, "u"); P(6, 1, "8"); P(9, 1, "8"); if (cut) V(6, 0, 2, "Z"); if (cut > 1) { V(9, 0, 2, "Z"); H(7, 8, 0, "m"); H(7, 8, 1, "m"); H(7, 8, 2, "Z"); } }));
const HG_BLADE = hgDraw(7, 7, (g, P) => { line(g, 0, 0, 1, 1, "Z"); line(g, 1, 0, 2, 1, "Z"); line(g, 2, 2, 6, 6, "h"); line(g, 3, 2, 6, 5, "j"); });
const HG_FINGER = hgDraw(2, 2, (g, P, H) => { H(0, 1, 0, "s"); H(0, 1, 1, "s"); });
const HG_PLATE = hgDraw(16, 4, (g, P, H) => { H(3, 12, 0, "c"); H(2, 13, 1, "c"); H(0, 15, 2, "W"); H(1, 14, 3, "U"); P(6, 0, "8"); P(9, 1, "8"); });
const HG_BREATH = hgDraw(10, 6, (g, P, H) => { H(3, 6, 0, "h"); H(1, 8, 1, "h"); H(0, 9, 2, "h"); H(0, 9, 3, "h"); H(1, 8, 4, "h"); H(3, 6, 5, "h"); });
const HG_STICK = hgDraw(8, 2, (g, P, H) => { H(0, 7, 0, "q"); H(0, 3, 1, "8"); });
const HG_TONGS = hgDraw(14, 5, (g) => { line(g, 13, 0, 0, 2, "I"); line(g, 13, 1, 0, 4, "j"); });
const HG_TIN = hgDraw(9, 9, (g, P, H) => { H(1, 7, 0, "7"); H(0, 8, 1, "j"); H(0, 8, 2, "R"); H(0, 8, 3, "Y"); for (let y = 4; y < 8; y++) H(0, 8, y, "R"); H(0, 8, 8, "j"); });
const HG_MATCH = hgDraw(9, 9, (g, P, H) => { line(g, 0, 8, 5, 4, "p"); H(5, 6, 0, "y"); H(4, 7, 1, "z"); H(4, 7, 2, "y"); H(5, 6, 3, "z"); P(5, 2, "f"); P(6, 2, "f"); });
// The torch: a thick white candle with a round paper guard above the hand; flames apart (0 upright, 1 leaning back).
const HG_TORCH = hgDraw(7, 13, (g, P, H, V) => { for (let y = 0; y < 13; y++) H(2, 4, y, y > 10 ? "q" : "h"); V(4, 1, 10, "7"); P(3, 0, "K"); H(1, 5, 7, "p"); H(0, 6, 8, "p"); H(1, 5, 9, "2"); });
const HG_TORCH_LONG = hgDraw(14, 7, (g, P, H, V) => { for (let y = 2; y <= 4; y++) H(0, 13, y, "h"); for (let y = 2; y <= 4; y++) H(0, 2, y, "q"); V(4, 0, 6, "p"); V(5, 1, 5, "c"); H(3, 13, 4, "7"); P(13, 3, "K"); });
const HG_FLAMES = [0, 1].map((lean) => hgDraw(9, 9, (g, P, H) => { const s = lean ? [-3, -3, -2, -2, -1, -1, 0, 0, 0] : [0, 0, 0, 0, 0, 0, 0, 0, 0]; const rows = [[5, 5, "y"], [4, 5, "y"], [4, 6, "z"], [3, 6, "y"], [3, 7, "y"], [3, 7, "z"], [3, 7, "z"], [4, 6, "9"], [4, 6, "9"]]; rows.forEach(([a, b, c], y) => H(a + s[y], b + s[y], y, c)); if (!lean) { H(4, 5, 5, "f"); H(4, 5, 6, "f"); } else { H(2, 3, 3, "f"); H(3, 4, 4, "f"); H(3, 4, 5, "f"); } }));
const HG_BOXES = [5, 4, 3].map((n) => hgDraw(24, 20, (g, P, H, V) => { for (let i = 0; i < n; i++) { const x = 2 + i * 4; for (let y = 2 + (i % 2); y < 12; y++) H(x, x + 2, y, "h"); H(x - 1, x + 3, 8, "p"); P(x + 1, 1 + (i % 2), "K"); } for (let y = 10; y < 20; y++) H(0, 23, y, y % 4 === 2 ? "8" : "q"); H(0, 23, 10, "8"); H(0, 23, 19, "O"); }));
const HG_TUB = hgDraw(20, 12, (g, P, H) => { H(1, 18, 0, "p"); H(2, 17, 1, "c"); H(0, 19, 2, "I"); for (let y = 3; y < 12; y++) H(y > 9 ? 2 : 1, y > 9 ? 17 : 18, y, y === 6 ? "i" : "8"); P(5, 1, "8"); P(12, 1, "8"); });
const HG_SPENT = hgDraw(5, 9, (g, P, H) => { for (let y = 1; y < 9; y++) H(1, 3, y, "h"); H(0, 4, 6, "p"); P(2, 0, "K"); });
const HG_NOTE = hgDraw(6, 9, (g, P, H, V) => { V(4, 0, 6, "u"); H(4, 5, 0, "u"); P(5, 1, "u"); H(1, 4, 6, "u"); H(1, 4, 7, "u"); H(2, 3, 8, "u"); });
const HG_RING = hgDraw(8, 8, (g) => { line(g, 1, 1, 0, 4, "y"); line(g, 0, 4, 1, 7, "y"); line(g, 5, 0, 3, 4, "y"); line(g, 3, 4, 5, 7, "y"); });
const HG_KNOCK = hgDraw(12, 13, (g) => { for (const d of [0, 1]) { line(g, 0, d, 5, 3 + d, "R"); line(g, 0, 6 + d, 6, 6 + d, "R"); line(g, 0, 11 + d, 5, 8 + d, "R"); } });
const HG_PAW = hgDraw(5, 4, (g, P, H) => { P(0, 0, "6"); P(2, 0, "6"); P(4, 0, "6"); H(1, 3, 2, "6"); H(1, 3, 3, "i"); });
const HG_HEAPS = [1, 2, 3].map((n) => hgDraw(14, 6, (g, P, H) => { for (let y = 0; y < n * 2; y++) H(7 - y - n, 6 + y + n - 1, 6 - n * 2 + y, "5"); P(6, 5, "6"); P(8, 4, "7"); }));
const HG_DOTS = hgDraw(3, 3, (g, P, H) => { H(0, 2, 0, "K"); H(0, 2, 1, "K"); });
const HG_CHAIR = hgDraw(14, 24, (g, P, H, V) => { V(0, 0, 23, "8"); V(1, 0, 23, "q"); H(0, 3, 0, "8"); H(1, 12, 15, "q"); H(1, 12, 16, "8"); V(11, 17, 23, "8"); V(12, 17, 23, "q"); H(2, 3, 4, "8"); H(2, 3, 9, "8"); });
// The cat, black with white paws, facing right: 0 curled asleep, 1 a leg stretched, 2 sitting, 3 4 walking, 5 lying along.
const hgCat = (f) => hgDraw(17, 13, (g, P, H, V) => {
  if (f < 2) { hgDisc(g, 7, 9, 6, 3, "K"); hgDisc(g, 11, 9, 3, 2, "K"); P(10, 6, "K"); P(13, 6, "K"); H(10, 11, 9, "W"); H(2, 9, 12, "K"); if (f === 1) { H(12, 16, 12, "K"); H(15, 16, 12, "W"); P(16, 11, "W"); } return; }
  if (f === 2) { hgDisc(g, 6, 8, 3, 4, "K"); hgDisc(g, 8, 3, 3, 2, "K"); P(6, 0, "K"); P(10, 0, "K"); P(6, 1, "K"); P(10, 1, "K"); P(9, 3, "g"); P(7, 3, "g"); V(8, 8, 12, "K"); H(8, 9, 12, "W"); H(5, 6, 12, "W"); H(1, 4, 12, "K"); P(1, 11, "K"); return; }
  if (f === 5) { hgDisc(g, 7, 9, 6, 2, "K"); hgDisc(g, 13, 7, 3, 2, "K"); P(11, 4, "K"); P(15, 4, "K"); P(14, 7, "g"); H(12, 15, 12, "W"); H(1, 2, 8, "K"); P(0, 7, "K"); return; }
  hgDisc(g, 7, 7, 5, 2, "K"); hgDisc(g, 13, 5, 2, 2, "K"); P(11, 2, "K"); P(15, 2, "K"); P(14, 5, "g"); V(1, 2, 7, "K");
  const at = f === 3 ? [[3, 1], [6, 0], [9, 1], [11, 0]] : [[4, 0], [5, 1], [10, 0], [12, 1]];
  for (const [x, l] of at) { V(x, 9, 12 - l, "K"); P(x, 12 - l, "W"); P(x + 1, 12 - l, "W"); }
});
const HG_CATS = [0, 1, 2, 3, 4, 5].map(hgCat);
const HG_MIST = hgDraw(5, 3, (g, P, H) => { for (let y = 0; y < 3; y++) { H(0, 1, y, "h"); H(3, 4, y, "h"); } });

// ---- the castle on its rock (f: 0 clear, 1 snow, 2 the grey shape in fog)
const hgCastle = (f) => hgDraw(56, 70, (g, P, H, V) => {
  const fog = f === 2, stone = fog ? "5" : "6", dark = fog ? "5" : "i", rock = fog ? "j" : "X", lit = fog ? "j" : "y";
  for (let y = 46; y < 70; y++) { const s = Math.round((y - 46) / 2.2); H(Math.max(0, 9 - s), Math.min(55, 46 + s), y, rock); if (y % 5 === 0) H(8, 20 + (y % 11), y, dark); }
  for (let y = 24; y < 46; y++) H(8, 47, y, stone);
  for (let x = 8; x < 47; x += 6) H(x, x + 2, 23, stone), H(x, x + 2, 22, stone);
  for (const [a, b, top] of [[4, 14, 14], [22, 34, 6], [43, 52, 17]]) { for (let y = top; y < 46; y++) H(a, b, y, stone); V(b, top, 45, dark); for (let x = a; x <= b - 1; x += 4) H(x, x + 1, top - 1, stone), H(x, x + 1, top - 2, stone); }
  for (const [x, y] of [[9, 20], [27, 12], [31, 20], [47, 24], [17, 31], [28, 34], [39, 31], [10, 36]]) { V(x, y, y + 3, lit); V(x + 1, y, y + 3, lit); }
  for (let y = 38; y < 46; y++) H(25, 30, y, dark);
  if (f === 1) { for (const [a, b, top] of [[4, 14, 12], [22, 34, 4], [43, 52, 15]]) for (let x = a; x <= b - 1; x += 4) H(x, x + 1, top, "h"); for (let x = 8; x < 47; x += 6) H(x, x + 2, 22, "h"); H(8, 47, 46, "h"); H(2, 9, 54, "h"); H(46, 53, 56, "h"); }
});
// (every seventh row twice: 80 rows, about three times a person)
const HG_CASTLE = [0, 1, 2].map((f) => hgCastle(f).flatMap((r, i) => (i % 7 === 3 ? [r, r] : [r])));

// ---- the house, cut open: hearth left, door with its stone step right. N: narrow. Sizes in grid px.
const HG_SIZE = { wide: { w: 150, table: [60, 46], win: 98, door: 118, chair: 33 }, narrow: { w: 97, table: [35, 24], win: 52, door: 67, chair: 24 } };
const HG_TALL = 52;
function hgHouse(kind, look) {
  const S = HG_SIZE[kind], W = S.w, H0 = HG_TALL, dx = S.door;
  return hgDraw(W, H0, (g, P, H, V) => {
    const inW = dx + 22; // the room's end wall
    for (let y = 7; y < 50; y++) H(1, inW, y, "1");
    for (let y = 12; y < 50; y += 9) H(3, inW - 2, y, "2");
    H(0, inW + 1, 6, "8"); H(0, inW + 1, 5, "O"); V(0, 7, 51, "8"); V(1, 7, 51, "O");
    // the roof edge and the chimney with its smoke (leaning in wind)
    H(0, inW + 1, 4, "R"); H(1, inW, 3, "m");
    for (let y = 0; y < 3; y++) H(10, 15, y + 1, "R"); H(9, 16, 0, "m");
    (look.wind ? [[5, 2], [2, 1], [0, 0]] : [[18, 2], [21, 1], [24, 0]]).forEach(([x, y]) => { H(x, x + 2, y, "7"); H(x, x + 3, y + 1, "7"); });
    for (let y = 50; y < 52; y++) H(0, W - 1, y, y === 50 ? "q" : "8");
    // the window
    const wx = S.win, sky = look.dark ? "3" : "4";
    for (let y = 16; y < 30; y++) H(wx, wx + 13, y, sky);
    for (let y = 15; y < 31; y += 15) H(wx - 1, wx + 14, y, "8"); V(wx - 1, 15, 30, "8"); V(wx + 14, 15, 30, "8"); V(wx + 6, 16, 29, "8"); H(wx, wx + 13, 22, "8");
    if (look.snow) { H(wx, wx + 13, 29, "h"); H(wx, wx + 4, 28, "h"); [[2, 18], [9, 17], [11, 25], [4, 25]].forEach(([x, y]) => P(wx + x, y, "h")); }
    if (look.frost) { for (let i = 0; i < 6; i++) { H(wx, wx + 5 - i, 16 + i, "h"); H(wx + 8 + i, wx + 13, 29 - i, "h"); } }
    if (look.rain) for (const [x, y] of [[2, 17], [4, 23], [9, 18], [11, 25], [8, 26], [1, 26]]) { V(wx + x, y, y + 2, "v"); }
    // the doorway at the end, the frame and the stone step
    for (let y = 12; y < 50; y++) H(dx + 2, dx + 21, y, look.dark ? "3" : "4");
    V(dx, 11, 49, "8"); V(dx + 1, 11, 49, "q"); V(dx + 22, 11, 49, "q"); V(dx + 23, 11, 49, "8"); H(dx, dx + 23, 10, "8"); H(dx, dx + 23, 11, "q");
    if (look.snow) [[5, 15], [15, 20], [9, 27], [18, 33], [6, 38]].forEach(([x, y]) => P(dx + x, y, "h"));
    if (look.rain) for (const [x, y] of [[5, 15], [12, 20], [8, 29], [18, 25], [16, 40], [5, 42]]) V(dx + x, y, y + 2, "v");
    H(dx - 2, dx + 1, 49, "I"); // the threshold
    for (let y = 48; y < 52; y++) H(dx + 2, Math.min(W - 1, dx + 28), y, y === 48 ? "j" : "I");
    if (look.snow) { H(dx + 3, Math.min(W - 1, dx + 28), 47, "h"); H(dx + 8, dx + 20, 46, "h"); }
    // the hearth: chest high, a mantel, a dark opening, a low iron grate
    for (let y = 30; y < 50; y++) H(2, 25, y, (y % 5 === 0) ? "i" : "5");
    H(1, 27, 28, "6"); H(1, 27, 29, "j");
    for (let y = 34; y < 50; y++) H(6, 21, y, "K");
    H(8, 19, 33, "K");
    for (let y = 9; y < 28; y++) H(5, 16, y, y % 6 === 0 ? "i" : "5");
    H(7, 20, 46, "i"); V(7, 44, 49, "i"); V(20, 44, 49, "i"); V(11, 46, 49, "i"); V(16, 46, 49, "i");
  });
}
const HG_LOOKS_H = ["day", "dayDark", "snow", "snowDark", "snowFrost", "snowFrostDark", "rain", "rainDark", "frost", "frostDark", "wind", "windDark", "rainWind", "rainWindDark"];
const hgLookH = (n) => ({ dark: /[dD]ark/.test(n), snow: n.startsWith("snow"), rain: n.startsWith("rain"), frost: /[fF]rost/.test(n), wind: /[wW]ind/.test(n) });
// The door leaf in the doorway: shut, or swung in and seen edge-on.
const HG_LEAF = [0, 1].map((open) => hgDraw(20, 38, (g, P, H, V) => {
  if (!open) { for (let y = 0; y < 38; y++) H(0, 19, y, "D"); V(5, 2, 35, "o"); V(10, 2, 35, "o"); V(15, 2, 35, "o"); H(1, 18, 8, "8"); H(1, 18, 28, "8"); H(2, 3, 20, "Y"); H(2, 3, 21, "y"); }
  else { for (let y = 0; y < 38; y++) H(0, 5, y, "D"); V(5, 0, 37, "o"); V(2, 2, 35, "o"); H(2, 3, 20, "Y"); H(2, 3, 21, "y"); }
}));
// The hearth's inside, on the grate (14 × 12).
const HG_HEARTHS = ["ash", "old", "laid1", "laid2", "laid3", "laid4", "small", "fire", "deep", "low", "more"];
function hgGrate(k) {
  return hgDraw(14, 14, (g, P, H) => {
    const ash = (h) => { for (let y = 0; y < h; y++) H(1 + y, 12 - y, 13 - y, y % 2 ? "7" : "5"); };
    const flame = (cx, top, w, col = ["9", "z", "y"]) => { for (let y = top; y <= 10; y++) { const r = Math.round(w * Math.sin((((y - top) + 1) / (11 - top + 1)) * 2.4)); H(cx - r, cx + r, y, col[0]); if (r > 1) H(cx - r + 1, cx + r - 1, y, col[1]); if (r > 2 && y > top + 2) H(cx - r + 2, cx + r - 2, y, col[2]); } };
    const paper = () => { H(3, 10, 11, "h"); H(4, 9, 10, "W"); P(5, 9, "h"); P(8, 9, "h"); };
    const sticks = () => { line(g, 2, 11, 11, 7, "q"); line(g, 2, 7, 11, 11, "8"); };
    const lump = (x, y) => { H(x + 1, x + 2, y, "6"); H(x, x + 3, y + 1, "x"); P(x + 1, y, "h"); H(x, x + 1, y + 2, "x"); };
    const coals = () => { lump(2, 7); lump(8, 7); lump(5, 5); };
    if (k === "ash") ash(2);
    else if (k === "old" || k === "low" || k === "more") { ash(k === "low" ? 2 : 4); hgDisc(g, 7, 9, 4, 1, "K"); flame(5, 6, 1); flame(9, 7, 1); H(5, 9, 10, "9"); if (k === "more") lump(5, 7); }
    else if (k.startsWith("laid")) { const n = +k[4]; ash(1); paper(); if (n > 1) sticks(); if (n > 2) coals(); if (n > 3) line(g, 4, 3, 10, 6, "p"), line(g, 4, 4, 10, 7, "q"); }
    else if (k === "small") { paper(); sticks(); coals(); flame(6, 5, 2); }
    else { sticks(); coals(); flame(3, 4, 2); flame(10, 3, 2); flame(7, 0, 4); H(2, 11, 11, "9"); H(3, 10, 12, "m"); if (k === "deep") { H(1, 12, 11, "z"); H(2, 11, 12, "R"); flame(7, 0, 5, ["m", "9", "y"]); } }
  });
}
const HG_GRATES = HG_HEARTHS.map(hgGrate);

// ---- the table: its cloth-less wood, the dust on it, what is drawn in it, what stands on it
// (its top 20 px above the floor: a child's chest stands clear of it)
const HG_TH = 10;
const hgTable = (w) => hgDraw(w, HG_TH, (g, P, H, V) => { H(0, w - 1, 0, "p"); H(0, w - 1, 1, "q"); H(0, w - 1, 2, "8"); H(2, w - 3, 3, "8"); for (const x of [2, w - 4]) V(x, 3, HG_TH - 1, "8"), V(x + 1, 3, HG_TH - 1, "q"); });
const hgDust = (w, n) => hgDraw(w, 3, (g, P, H) => { if (!n) return; for (let x = 1; x < w - 1; x++) { if (n === 2 || x % 3 !== 0) P(x, 1, "7"); if (n === 2 && x % 2 === 0) P(x, 0, "7"); if (n === 2) P(x, 2, x % 3 ? "7" : "j"); } });
// The girl's drawing in the dust: the table top tipped a little to be seen, a face wiped into the dust.
const HG_DRAWING = [1, 2, 3, 4, 5].map((n) => hgDraw(20, 7, (g, P, H) => {
  for (let y = 0; y < 7; y++) H(Math.max(0, 3 - y), 19 - Math.max(0, y - 3), y, "7");
  if (n > 0) { H(7, 11, 0, "8"); line(g, 4, 2, 6, 1, "8"); }
  if (n > 1) { line(g, 12, 1, 15, 2, "8"); line(g, 4, 3, 6, 5, "8"); H(7, 11, 6, "8"); line(g, 12, 5, 15, 3, "8"); }
  if (n > 2) { H(8, 10, 4, "8"); P(7, 3, "8"); P(11, 3, "8"); }
  // the two eyes the grandmother adds, inside the face
  if (n > 3) { H(6, 7, 2, "K"); }
  if (n > 4) { H(11, 12, 2, "K"); }
}));
const HG_TABLES = { wide: hgTable(HG_SIZE.wide.table[1]), narrow: hgTable(HG_SIZE.narrow.table[1]) };
const HG_DUSTS = { wide: [0, 1, 2].map((n) => hgDust(HG_SIZE.wide.table[1], n)), narrow: [0, 1, 2].map((n) => hgDust(HG_SIZE.narrow.table[1], n)) };

const hgThings = lazyArt({
  coal: hgArt([HG_COAL]), paper: hgArt([HG_PAPER]), sticks: hgArt([HG_STICKS]), blade: hgArt([HG_BLADE]), finger: hgArt([HG_FINGER], { ring: false }), short: hgArt([HG_SHORT]), piece: hgArt([HG_PIECE]), smallest: hgArt([HG_SMALLEST]), bun: hgArt([HG_BUN]), bottle: hgArt([HG_BOTTLE]), basket: hgArt([HG_BASKET]),
  broom: hgArt([HG_BROOM]), shovel: hgArt([HG_SHOVEL]), bucket: hgArt(HG_BUCKETS), pie: hgArt(HG_PIE), plate: hgArt([HG_PLATE]), tongs: hgArt([HG_TONGS]), stick: hgArt([HG_STICK]), breath: { frames: [HG_BREATH], pal: { ...HG_PAL, o: "#7f93b0" } }, tin: hgArt([HG_TIN]), match: hgArt([HG_MATCH]),
  torch: hgArt([HG_TORCH]), torchLong: hgArt([HG_TORCH_LONG]), flame: hgArt(HG_FLAMES), boxes: hgArt(HG_BOXES), tub: hgArt([HG_TUB]), spent: hgArt([HG_SPENT]), note: hgArt([HG_NOTE], { ring: false }), ring: hgArt([HG_RING]), knock: hgArt([HG_KNOCK]),
  paw: hgArt([HG_PAW], { ring: false }), heap: hgArt(HG_HEAPS), dots: hgArt([HG_DOTS], { ring: false }), chair: hgArt([HG_CHAIR]), cat: { frames: HG_CATS, pal: HG_CAT_PAL }, mist: hgArt([HG_MIST], { ring: false }),
  castle: hgArt(HG_CASTLE), leaf: hgArt(HG_LEAF), grate: hgArt(HG_GRATES, { ring: false }), drawing: hgArt(HG_DRAWING, { ring: false }),
  tableW: hgArt([HG_TABLES.wide]), tableN: hgArt([HG_TABLES.narrow]), dustW: hgArt(HG_DUSTS.wide, { ring: false }), dustN: hgArt(HG_DUSTS.narrow, { ring: false }),
});
const hgHouses = lazyArt(Object.fromEntries(["wide", "narrow"].flatMap((k) => HG_LOOKS_H.map((n) => [`${k}-${n}`, hgArt([hgHouse(k, hgLookH(n))])]))));
const sprites = hgSheets;

// ---- the story's choices (pure; the unit tests check them)
const CELLS = ["small", "dawn", "morning", "afternoon", "dusk", "night"];
const cellOf = (ctx) => CELLS[cell(ctx)];
// Which of the five days: 29, 30, 31 December, 1, 2 January.
const dayOf = (ctx) => (ctx.part === "lead" ? (ctx.dayIndex ? 30 : 29) : ctx.dayIndex === 0 ? 31 : ctx.dayIndex === 1 ? 1 : 2);
const TABLE = {
  29: ["asleep", "home", "home", "collect", "light", "march"],
  30: ["asleep", "home", "home", "home", "evening", "evening"],
  31: ["asleep", "home", "sweep", "ashes", "newfire", "ready"],
  1: ["foot", "foot", "foot", "foot", "pie", "pie"],
  2: ["asleep", "home", "visit", "visit", "evening", "evening"],
};
// The part of the day's scenes, the one that opens first: "A then B" (A once, B after).
function sceneOf(ctx) {
  const day = dayOf(ctx), c = cell(ctx), own = TABLE[day][c];
  const last = !!ctx.lastPhase && ctx.lastPhase !== "night" && ctx.phase === ctx.lastPhase;
  if (last && day === 29) return ["light", "march"];
  if (last && day === 31) return [own, "ready", "bells"];
  if (day === 31 && c === 5) return ["ready", "bells"];
  if (day === 1 && c <= 3) return ["foot", "visit"];
  if (day === 1 && c === 5) return ["pie", "evening"];
  return [own];
}
// The scene of one sequence, from the date's marks: how often this part of the day has played, and whether the first foot came.
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx), n = (st.n && st.n[cellOf(ctx)]) || 0, day = dayOf(ctx);
  if (list[0] === "foot") return st.foot ? "visit" : "foot";
  if (day === 29 && list.length === 2) return list[n % 2]; // in turn
  return list[Math.min(n, list.length - 1)];
}
// What the date remembers of the house: the hearth at the start of a scene, the dust, the food on the table.
function hearthOf(ctx, scene) {
  const day = dayOf(ctx), c = cell(ctx);
  if (scene === "ashes") return "ash";
  if (scene === "newfire") return "laid4";
  if (day === 29 || day === 30 || (day === 31 && c <= 1 && scene !== "ready" && scene !== "bells")) return "old";
  if (day === 31 && c === 2 && scene !== "ready" && scene !== "bells") return "ash";
  return "fire";
}
const dustOf = (ctx, scene) => { const d = dayOf(ctx); return scene === "sweep" ? 2 : d === 29 ? 1 : d === 30 ? 2 : d === 31 && cell(ctx) <= 2 ? 2 : 0; };
function foodOf(ctx, st = {}) {
  const d = dayOf(ctx), c = cell(ctx);
  return d === 2 || (d === 1 && (c >= 4 || st.foot)) ? ["short", "bun", "bottle"] : [];
}
// The weather's share.
function hgWeather(ctx) {
  const f = ctx.family, wind = windOf(ctx);
  return {
    rain: f === "rain" || f === "storm" || f === "exceptional", storm: f === "storm" || f === "exceptional", wind: wind >= 2, snow: f === "snow",
    freezing: ctx.band === "freezing", fog: f === "fog", hot: (ctx.temperature ?? 0) >= 25,
  };
}
const houseLook = (W, dark) => (W.snow ? (W.freezing ? "snowFrost" : "snow") : W.rain ? (W.wind ? "rainWind" : "rain") : W.freezing ? "frost" : W.wind ? "wind" : "day") + (dark ? "Dark" : "");
const dressOf = (who, W) => {
  if (who === "girl") return W.hot ? "girlHot" : W.rain ? "girlHood" : "girlOut";
  if (who === "uncle") return W.rain ? "uncleHood" : W.hot ? "uncle" : "uncleOut";
  if (who === "steward") return W.rain ? "stewardHood" : "steward";
  if (who === "bear1" || who === "bear2") return W.rain ? who + "Hood" : who;
  if (who === "ff") return W.hot ? "ffHot" : W.rain ? "ffWet" : "ff";
  if (who === "nbW" || who === "nbM") return W.hot ? who : who + "out";
  return who;
};

// ---- the house on its card
const houseLeft = (cw, W) => Math.max(0, Math.round((cw - W * 2) / 2) - (cw - W * 2 >= 40 ? 14 : 0));
function drawHouse(box) {
  const d = box.data, T = hgThings(), c = box.card, kind = c.width >= 300 ? "wide" : "narrow", S = HG_SIZE[kind];
  const art = hgHouses()[`${kind}-${d.look}`], x = Math.round(c.left + houseLeft(c.width, S.w) - box.x), y = box.h - HG_TALL * 2;
  // (for the ring the table is pushed out of the way)
  let html = `<div data-house="${kind}">` + frameHtml(art, 0, x - 2, y - 2, { attrs: "data-shell" });
  const [tx, tw] = S.table, T2 = y + (HG_TALL - HG_TH) * 2 - 2;
  html += frameHtml(T.leaf, d.door === "open" ? 1 : 0, x + (S.door + 2) * 2 - 2, y + 12 * 2 - 2, { attrs: `data-door="${d.door}"` });
  if (d.hearth !== "ash" && !d.hearth.startsWith("laid")) html += steadyGlowHtml(d.hearth === "deep" ? 76 : d.hearth === "low" ? 30 : 56, x + 28, y + 86, { opacity: d.hearth === "old" ? 0.5 : d.hearth === "deep" ? 1 : 0.8 });
  html += frameHtml(T.grate, HG_HEARTHS.indexOf(d.hearth), x + 14, y + (49 - 13) * 2, { attrs: `data-hearth="${d.hearth}"` });
  if (!d.noTable) html += frameHtml(kind === "wide" ? T.tableW : T.tableN, 0, x + tx * 2 - 2, T2, { attrs: "data-table" });
  if (d.dust && !d.noTable) html += frameHtml(kind === "wide" ? T.dustW : T.dustN, d.dust, x + tx * 2, T2, { attrs: `data-dust="${d.dust}"` });
  if (!d.noTable) for (const k of d.food) html += hgFoodHtml(T, k, x + tx * 2 - 2, T2 + 2, tw);
  // the broom leans by the door, except while it is in her hands
  if (d.broom) html += frameHtml(T.broom, 0, x + (S.door - 10) * 2, y + HG_TALL * 2 - 4 - T.broom.h, { attrs: "data-broom" });
  if (d.dark) html += `<div data-dim style="position:absolute;left:${x + 2}px;top:${y + 12}px;width:${(S.door + 22) * 2}px;height:${HG_TALL * 2 - 16}px;background:rgba(18,22,48,.42)"></div>`;
  box.el.innerHTML = html + "</div>";
  d.x = c.left + houseLeft(c.width, S.w);
  d.kind = kind;
}
// Where a thing stands on the table: px from the table's left, by its name.
const hgFoodAt = (k, tw) => (tw > 30 ? { short: 24, bun: 56, bottle: 76, broken: 24, plate: 26 } : { short: 0, bun: 18, bottle: 32, broken: -2, plate: 26 })[k];
function hgFoodHtml(T, k, x, y, tw) {
  if (k === "broken") return [0, 1, 2].map((i) => frameHtml(T.piece, 0, x + hgFoodAt(k, tw) + i * 10, y - 10, { attrs: `data-food="piece"` })).join("");
  const sp = T[k];
  return frameHtml(sp, 0, x + hgFoodAt(k, tw), y - sp.h + 2, { attrs: `data-food="${k}"` });
}
// The house: one decoration, on the widest upper card (300 px, else 200) with room, kept from window to window.
function hgHouseOn(run, state) {
  const st = run.hgHouse || (run.hgHouse = { els: new Set() });
  if (!st.d || st.d.dead) {
    const cards = DECOR.forDecor(run.owner), spot = { w: 190, up: 100 };
    let pool = blankFirst(upperCards(cards, 300, 0.95), spot);
    if (!pool.length) pool = blankFirst(upperCards(cards, 200, 0.95), spot);
    const low = pool.filter((c) => c.room >= 100), from = low.length ? low : pool;
    const list = keepChoice(from, st.els, 1, (c) => from.some((k) => k.el === c.el), spot);
    if (!list.length) return null;
    st.el = list[0].el;
    st.d = run.decorate({
      id: "hg-house", zone: "top", h: HG_TALL * 2, inset: 0, sink: 2, data: { ...state },
      pick: (cs) => cs.filter((c) => c.el === st.el),
      draw: drawHouse, grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
  }
  const d = st.d;
  if (d.dead) return null;
  const changed = Object.keys(state).filter((k) => JSON.stringify(d.data[k]) !== JSON.stringify(state[k]));
  if (changed.length) { Object.assign(d.data, state); DECOR.redraw(d); }
  return d;
}
const setHouse = (run, d, k, v, ms = 400) => (d && !d.dead ? fadeFrame(run, d, v, ms, k) : Promise.resolve(true));

// ---- the people
// Layers, back to front: 1 what stands behind people (chair, tub, box), 2 people behind the table, 4 the table,
// 5 and 6 what lies and stands on it, 8 on the floor and in front, 10 hands, 11 clouds and notes.
const PACE = 48;
const poseIndex = (n) => HG_P[n];
const hgZ = (el, z) => { el.style.zIndex = String(z); return el; };
// A person of the sheet `look`, feet at (x, y), facing d; o: pose, z, out (weather's breath and snow).
function person(X, look, x, d, o = {}) {
  const { C, run } = X, name = o.name || look.replace(/Out|Hood|Wet|Hot|out$/g, "");
  if (o.out && X.W.wind && HG_LOOKS[look + "Wl"]) look += d > 0 ? "Wl" : "Wf";
  const sp = hgSheets()[look];
  const a = C.actor(sp, name, { dress: (el) => {
    el.dataset.look = look;
    const L = o.out ? X.look : X.indoors;
    LOOKS.dress(run, el, L, { umbrella: null, brow: [4, 20], mouth: null });
    if (o.out && X.W.snow) run.wear(el, hgCaps()[look], null, null, "snow");
  } });
  hgZ(a.el, o.z || 2);
  a.look = look;
  a.held = {};
  a.speed = PACE;
  a.pose = o.pose || "stand";
  C.place(a, x, o.y != null ? o.y : X.floor, d);
  C.pose(a, poseIndex(a.pose), d);
  if (o.shown !== false) a.in = C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], o.fade || 400);
  else a.el.style.opacity = "0";
  return a;
}
// Where a hand of a person is, px in its own box.
function handPx(a, pose, which) {
  const h = HG_MADE[a.look].hands[poseIndex(pose)][which === "far" ? 1 : 0];
  return [(h[0] + 2) * 2, (h[1] + 2) * 2];
}
// The same on the screen.
function handAt(a, which = "near", pose = a.pose) {
  const [x, y] = handPx(a, pose, which);
  return { x: a.x + a.d * (x - 26), y: a.y - 66 + y };
}
const setPose = (X, a, name, d = a.d) => {
  a.pose = name;
  X.C.pose(a, poseIndex(name), d);
  for (const k in a.held) placeHeld(a, a.held[k]);
};
function placeHeld(a, h) {
  // (on the head: the mist on the glasses goes where the head goes)
  const [x, y] = h.which === "head" ? HG_MADE[a.look].head[poseIndex(a.pose)].map((v) => v * 2) : handPx(a, a.pose, h.which);
  Object.assign(h.img.style, { left: `${Math.round(x + h.dx)}px`, top: `${Math.round(y + h.dy)}px` });
}
// Take a thing into a hand: its picture (frame o.f) with (ax, ay) of it at the hand.
function hold(X, a, key, sp, ax, ay, o = {}) {
  const which = o.which || "near", [x, y] = handPx(a, a.pose, which), at = [Math.round(x - ax), Math.round(y - ay)];
  const img = sp.n > 1 ? wearFrame(a.el, sp, at[0], at[1], key, o.f || 0) : X.run.wear(a.el, sp, at[0], at[1], key);
  return (a.held[key] = { img, which, dx: -ax, dy: -ay });
}
// The same, fading into the hand.
function holdIn(X, a, key, sp, ax, ay, o) {
  const h = hold(X, a, key, sp, ax, ay, o);
  if (h.img) X.run.fx(h.img, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
  return h;
}
function hgDrop(a, key) {
  const h = a.held[key];
  if (!h) return;
  delete a.held[key];
  h.img.remove();
}
const holdCoal = (X, a, o) => hold(X, a, "coal", hgThings().coal, 4, 9, o);
const holdBasket = (X, a) => hold(X, a, "basket", hgThings().basket, 13, 4, { which: "far" });
// A torch in the hand; lit: its flame above the wick.
function holdTorch(X, a, lit) {
  hold(X, a, "torch", hgThings().torch, 8, 22);
  if (lit) flameOn(X, a);
}
function flameOn(X, a) {
  const T = hgThings();
  const h = hold(X, a, "flame", T.flame, 11, 40, { f: X.W.storm || X.W.wind ? 1 : 0 });
  if (h) h.img.dataset.flame = X.W.storm || X.W.wind ? "lean" : "up";
  if (X.W.fog) {
    const [x, y] = handPx(a, a.pose, "near");
    a.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(64, x, y - 30, { attrs: 'data-look="disc"', bg: "radial-gradient(circle, rgba(255,205,110,.75) 0 40%, rgba(255,205,110,.35) 62%, transparent 70%)" }));
  }
}
// Walk to x with the walk the pose calls for: "" plain, "c" carrying, "b" both hands, "lb" leaning back, "br" sweeping, "t" at table height.
async function go(X, a, x, carry = "", speed = a.speed, end) {
  const d = Math.sign(x - a.x) || a.d, first = carry ? carry + "0" : "w0";
  a.pose = first;
  for (const k in a.held) placeHeld(a, a.held[k]);
  a.carry = poseIndex(first);
  a.cycle = 520;
  if (!carry) a.carry = null;
  a.n = 4;
  a.still = null;
  // the walk cycle is the four frames w0 to w3 (a carrying walk: two)
  X.C.cycle(a, poseIndex(first), carry ? 2 : 4, carry ? 360 : 520, d);
  const x0 = a.x, ms = (Math.abs(x - x0) / speed) * 1000;
  a.x = x;
  const ok = await X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms);
  if (ok) setPose(X, a, end || (carry ? carry === "br" ? "br0" : carry : "stand"), d);
  return ok;
}
const vanish = (X, a, ms = 400) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
// A thing of its own on the stage, its bottom centre at (x, y).
function thing(X, sp, x, y, o = {}) {
  const a = X.C.actor(sp, o.name || "thing", {});
  hgZ(a.el, o.z != null ? o.z : 8);
  X.C.place(a, x, y, o.d || 1);
  X.C.pose(a, o.f || 0, o.d || 1);
  if (o.shown === false) a.el.style.opacity = "0";
  else if (o.fade !== 0) X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], o.fade || 300);
  return a;
}
const shift = (X, a, x, y, ms) => { const from = X.C.at(a, a.x, a.y); a.x = x; a.y = y; return X.C.move(a.el, [from, X.C.at(a, x, y)], ms); };
// The two fingers of a hand that lies on something in front of its owner.
const finger = (X, p) => thing(X, hgThings().finger, p.x, p.y, { name: "finger", z: 10, fade: 0 });
// The table in front of whoever stands behind it, with what is on it (the same places as the house draws).
function tableLayer(X) {
  const T = hgThings(), d = X.d, [tx, tw] = HG_SIZE[X.kind].table, tl = X.ox + tx * 2;
  for (const a of X.tb || []) a.el.remove();
  X.tb = [];
  // (in the dark room the house draws the table, under the dark)
  if (!d || d.dead || d.data.noTable || d.data.dark) return;
  const put = (sp, x, y, z, name, f) => X.tb.push(thing(X, sp, x, y, { name, z, f, fade: 0 }));
  put(X.narrow ? T.tableN : T.tableW, tl + tw, X.floor, 4, "table");
  if (d.data.dust) put(X.narrow ? T.dustN : T.dustW, tl + tw, X.floor - 18, 5, "dust", d.data.dust);
  for (const k of d.data.food) {
    if (k === "broken") for (let i = 0; i < 3; i++) put(T.piece, tl - 2 + hgFoodAt(k, tw) + i * 10 + T.piece.w / 2, X.floor - 20, 6, "food");
    else put(T[k], tl - 2 + hgFoodAt(k, tw) + T[k].w / 2, X.floor - 20, 6, "food");
  }
}
// Clouds and notes rise in front of everything.
const up = (X, sp, x, y, o) => { rise(X.run, X.run.stage, sp, x, y, o); const e = X.run.stage.lastElementChild; if (e) hgZ(e, 11); };
const note = (X, x, y) => up(X, hgThings().note, x, y, { up: 30, ms: 1700, cls: "sf-note" });
// Steam and breath: small clouds with an edge, so that they read against the wall and a white card.
const steam = (X, x, y) => up(X, hgThings().breath, x - 8, y - 6, { dx: 3, up: 16, ms: 1200, cls: "sf-steam" });
// (x, y) is the mouth: the cloud starts beside it, clear of the face, and drifts on.
const puffBreath = (X, x, y, d, walk = 0) => up(X, hgThings().breath, x + d * 11, y + 6, { dx: d * 7 + walk, up: 5, ms: 1200, cls: "sf-breath" });
// On a freezing day whoever is out of doors breathes clouds from the mouth, every second or so.
function breathing(X, a, kind) {
  if (!X.W.freezing) return;
  (async () => {
    for (let i = 0; !X.done && !a.indoors && a.el.isConnected && i < 60; i++) {
      // (a walker's cloud goes along, or it would end up on the face)
      const before = actorAt(a.el);
      if (!(await X.C.wait(100))) return;
      const p = actorAt(a.el);
      if (p && before && +getComputedStyle(a.el).opacity > 0.5) {
        const [hx, hy] = kind ? [0, 0] : HG_MADE[a.look].head[poseIndex(a.pose)];
        const dx = kind === "vik" ? 5 : kind === "band" ? 7 : (hx + 6) * 2 - 26, dy = kind === "vik" ? 37 : kind === "band" ? 39 : 47 - 2 * hy;
        puffBreath(X, p.x + p.d * dx, p.y - dy, p.d, (p.x - before.x) * 12);
      }
      if (!(await X.C.wait(1000 + (i % 3) * 90))) return;
    }
  })().catch(() => {});
}
// Misted glasses: white over both lenses, on the head wherever the pose has it.
function mist(X, a) {
  const h = (a.held.mist = { img: X.run.wear(a.el, hgThings().mist, 0, 0, "mist"), which: "head", dx: 0, dy: 8 });
  placeHeld(a, h);
}

// ---- the scenes in the house
// Where things stand: px from the house's left, by the house's kind. knob: the door's handle.
const SPOTS = {
  wide: { fire: 66, seat: 78, table: 176, step: 266, door: 236, beside: 108, mid: 160, knob: 246 },
  narrow: { fire: 62, seat: 62, table: 100, step: 164, door: 134, beside: 90, mid: 100, knob: 144 },
};
// Open or shut the door.
// (on a hot day the door stands open and is not shut)
const door = (X, v, ms = 350) => setHouse(X.run, X.d, "door", X.W.hot ? "open" : v, ms);
const hearth = (X, v, ms = 700) => setHouse(X.run, X.d, "hearth", v, ms);
const table = (X, k, v, ms = 250) => { const p = setHouse(X.run, X.d, k, v, ms); tableLayer(X); return p; };
const fireAt = (X) => X.W.hot ? "low" : "fire";

// The dark room: a cat asleep before the hearth.
async function asleep(X) {
  const T = hgThings();
  const cat = thing(X, T.cat, X.ox + X.S.fire + 4, X.floor, { name: "cat" });
  await $(X.C.wait(3500));
  X.C.pose(cat, 1);
  await $(X.C.wait(2200));
  X.C.pose(cat, 0);
  await $(X.C.wait(4000));
  await $(vanish(X, cat));
}
// The quiet house: the girl draws in the dust; the grandmother adds two eyes. 2 January: shortbread in a row.
async function home(X) {
  const { C, S, ox, ctx, narrow } = X, T = hgThings(), [tx, tw] = HG_SIZE[X.kind].table, two = dayOf(ctx) === 2;
  const tl = ox + tx * 2, tr = tl + tw * 2;
  const gran = person(X, "gran", ox + (two ? S.door - 2 : S.fire), two ? -1 : 1);
  if (two) {
    const girl = person(X, "girl", tl - 15, 1);
    await $(C.wait(700));
    const row = [];
    for (let i = 0; i < 4; i++) {
      if (i) await $(shift(X, girl, girl.x + 7, X.floor, 250));
      setPose(X, girl, "tabG", 1);
      const h = handAt(girl), f = finger(X, h);
      await $(C.wait(350));
      row.push(thing(X, i === 3 ? T.smallest : T.piece, h.x + 2, X.floor - 17, { name: "piece", z: 7 }));
      await $(C.wait(450));
      f.el.remove();
      setPose(X, girl, "stand", 1);
      await $(C.wait(250));
    }
    await $(go(X, gran, tl + (narrow ? 62 : 50)));
    setPose(X, gran, "down", -1);
    await $(C.wait(900));
    setPose(X, girl, "tabG", 1);
    await $(C.wait(500));
    row[3].el.remove();
    hold(X, girl, "piece", T.smallest, 4, 6);
    await $(C.wait(600));
    setPose(X, girl, "hold", 1);
    await $(C.wait(2400));
    await $(Promise.all([vanish(X, girl), vanish(X, gran), ...row.slice(0, 3).map((p) => vanish(X, p))]));
    return;
  }
  const girl = person(X, "girl", narrow ? tr + 2 : tr + 8, -1, { pose: "kneel" });
  await $(C.wait(700));
  const dx = tr - 22, top = X.floor - 26, dot = (c, r) => ({ x: dx - 20 + 2 * c + 1, y: top + 2 * r + 1 });
  const art = thing(X, T.drawing, dx, X.floor - 14, { f: 0, shown: false, name: "drawing", z: 6 });
  let tip = null;
  const trace = async (pts) => { for (const [c, r] of pts) { if (tip) tip.el.remove(); tip = finger(X, dot(c, r)); await $(C.wait(220)); } return true; };
  const strokes = [[[12, 0], [9, 0], [6, 1]], [[14, 2], [14, 4], [9, 6]], [[10, 4], [9, 4], [8, 4]]];
  for (let n = 0; n < 3; n++) {
    setPose(X, girl, n % 2 ? "draw1" : "draw0", -1);
    if (n === 0) C.move(art.el, [{ opacity: 0 }, { opacity: 1 }], 500);
    await $(trace(strokes[n]));
    C.pose(art, n);
    await $(C.wait(400));
  }
  tip.el.remove();
  tip = null;
  setPose(X, girl, "kneel", -1);
  const eye = [dot(6, 2), dot(11, 2)];
  await $(go(X, gran, eye[0].x - 20));
  setPose(X, gran, "down", 1);
  await $(C.wait(1200));
  for (let i = 0; i < 2; i++) {
    if (i) await $(go(X, gran, eye[1].x - 20, "t", 30));
    setPose(X, gran, "tab", 1);
    const f = finger(X, eye[i]);
    await $(C.wait(700));
    C.pose(art, 3 + i);
    await $(C.wait(600));
    f.el.remove();
  }
  setPose(X, gran, "stand", 1);
  await $(C.wait(2600));
  await $(Promise.all([vanish(X, girl), vanish(X, gran), vanish(X, art)]));
}
// 31 December, morning: the grandmother sweeps, the girl holds the door, the cat walks in over the clean floor.
async function sweep(X) {
  const { C, S, ox, narrow } = X, T = hgThings();
  await $(door(X, "shut"));
  const gran = person(X, "granApron", ox + S.fire + 2, 1, { pose: "br0", z: 8 });
  hold(X, gran, "broom", T.broom, 5, 10, { which: "near" });
  const girl = person(X, "girl", ox + S.door + 42, -1, { z: 8 });
  await $(C.wait(600));
  // the heap lies before the broom and only moves as the broom moves
  const end = ox + S.door - (narrow ? 26 : 24), ahead = 40;
  const heap = thing(X, T.heap, gran.x + ahead, X.floor, { name: "heap", f: 0, z: 9 });
  const from = gran.x;
  for (let i = 0; i < 3; i++) {
    const x = Math.round(from + ((end - from) * (i + 1)) / 3);
    if (i === 2) { setPose(X, girl, "knobG", -1); await $(C.wait(300)); await $(door(X, "open")); setPose(X, girl, "stand", -1); }
    C.pose(heap, i);
    await $(Promise.all([go(X, gran, x, "br", 34), shift(X, heap, x + ahead, X.floor, (Math.abs(x - gran.x) / 34) * 1000)]));
    setPose(X, gran, "br1", 1);
    await $(C.wait(300));
    setPose(X, gran, "br0", 1);
    await $(C.wait(200));
  }
  // over the step
  setPose(X, gran, "br1", 1);
  await $(Promise.all([shift(X, heap, heap.x + 10, X.floor + 3, 600), vanish(X, heap, 900)]));
  setPose(X, gran, "br0", 1);
  // the cat comes in from outside and leaves four grey paw prints
  const cat = thing(X, T.cat, ox + S.step - 2, X.floor, { name: "cat", f: 3, d: -1 });
  const to = ox + S.fire + 8, x0 = cat.x, ms = 4600, prints = [];
  C.cycle(cat, 3, 2, 420, -1);
  const walk = shift(X, cat, to, X.floor, ms);
  const at = (narrow ? [146, 122, 100, 78] : [232, 196, 160, 124]).map((v) => ox + v);
  let t = 0;
  for (const [i, x] of at.entries()) {
    const when = Math.max(0, ((x0 - x + 12) / (x0 - to)) * ms);
    await $(C.wait(Math.max(0, when - t)));
    t = when;
    prints.push(thing(X, T.paw, x, X.floor + 2 + (i % 2) * 2, { name: "paw", z: 7 }));
  }
  await $(walk);
  C.pose(cat, 2, 1);
  setPose(X, gran, "down", 1);
  setPose(X, girl, "down", -1);
  await $(C.wait(2000));
  // she sweeps once more, back over the prints
  await $(go(X, gran, ox + S.door + (narrow ? 16 : 14), "br", 60));
  setPose(X, gran, "br0", -1);
  const back = ox + (narrow ? 100 : 162), gone = new Set();
  const sweeping = go(X, gran, back, "br", 30);
  for (let k = 0; k < 60 && gone.size < prints.length; k++) {
    const p = actorAt(gran.el);
    if (p) for (const q of prints) if (!gone.has(q) && p.x - 24 <= q.x) { gone.add(q); vanish(X, q, 600); }
    if (p && Math.abs(p.x - back) < 2) break;
    await $(C.wait(120));
  }
  await $(sweeping);
  setPose(X, gran, "br1", -1);
  await $(C.wait(500));
  setPose(X, gran, "br0", -1);
  await $(C.wait(1200));
  await $(Promise.all([gran, girl, cat, ...prints.filter((q) => !gone.has(q))].map((a) => vanish(X, a))));
}
// 31 December, afternoon: the cold ash into the bucket, out with it, and a new fire laid thing by thing.
async function ashes(X) {
  const { C, S, ox, narrow } = X, T = hgThings();
  await $(hearth(X, "ash"));
  await $(door(X, "shut"));
  const gran = person(X, "granApron", ox + S.fire, -1, { z: 8 });
  const bucket = thing(X, T.bucket, ox + S.fire + 30, X.floor, { name: "bucket", f: 0 });
  const girl = person(X, "girl", ox + S.fire + (narrow ? 66 : 92), -1, { z: 8 });
  hold(X, gran, "shovel", T.shovel, 3, 3);
  await $(C.wait(800));
  for (let i = 0; i < 3; i++) {
    setPose(X, gran, "bend", -1);
    await $(C.wait(700));
    setPose(X, gran, "reachLow", 1);
    puff(X.run, bucket.x, X.floor - 16, { n: 5, colour: "#b9bcc4" });
    if (i === 1) C.pose(bucket, 1);
    await $(C.wait(700));
    setPose(X, gran, "bend", -1);
  }
  hgDrop(gran, "shovel");
  setPose(X, gran, "stand", 1);
  // the girl takes it with both hands, leaning back, and carries it out
  await $(go(X, girl, bucket.x + 22, ""));
  setPose(X, girl, "lb", -1);
  await $(C.wait(300));
  setPose(X, girl, "lb", 1);
  holdBucket(X, girl);
  bucket.el.remove();
  door(X, "open", 350);
  await $(go(X, girl, ox + S.step + 4, "lb", 30));
  await $(vanish(X, girl, 500));
  hgDrop(girl, "bucket");
  // paper, sticks and coal, each in her hand and laid on the last
  await $(go(X, gran, ox + S.fire - 2, ""));
  for (const [k, sp, pose, ax, ay] of [["laid1", T.paper, "sbend", 6, 8], ["laid2", T.sticks, "layC", 6, 6], ["laid3", T.coal, "layC", 6, 8]]) {
    setPose(X, gran, "hold", -1);
    holdIn(X, gran, "lay", sp, ax, ay);
    await $(C.wait(800));
    setPose(X, gran, pose, -1);
    await $(C.wait(900));
    await $(hearth(X, k, 350));
    hgDrop(gran, "lay");
    await $(C.wait(300));
    setPose(X, gran, "stand", -1);
    await $(C.wait(350));
  }
  await $(go(X, gran, ox + S.fire + 46, ""));
  setPose(X, gran, "stand", -1);
  C.place(girl, ox + S.step, X.floor, -1);
  setPose(X, girl, "stand", -1);
  C.move(girl.el, [{ opacity: 0 }, { opacity: 1 }], 400);
  await $(go(X, girl, ox + S.fire + 2, "", 80));
  await $(door(X, "shut"));
  holdIn(X, girl, "stick", T.stick, 3, 3);
  setPose(X, girl, "hold", -1);
  await $(C.wait(800));
  setPose(X, girl, "lay", -1);
  await $(C.wait(1500));
  await $(hearth(X, "laid4", 300));
  hgDrop(girl, "stick");
  await $(C.wait(1800));
  await $(Promise.all([vanish(X, girl), vanish(X, gran)]));
}
const holdBucket = (X, a) => hold(X, a, "bucket", hgThings().bucket, 8, 10, { f: 1 });
// 31 December, dusk: a match to the paper, a steady fire, and the girl and the cat equally straight before it.
async function newfire(X) {
  const { C, S, ox, narrow } = X, T = hgThings();
  await $(hearth(X, "laid4"));
  const gran = person(X, "gran", ox + S.fire + 4, -1, { z: 8 });
  const girl = person(X, "girl", ox + S.fire + 80, -1, { z: 8 });
  const cat = thing(X, T.cat, ox + S.fire + 114, X.floor, { name: "cat", f: 3, d: -1 });
  await $(C.wait(900));
  holdIn(X, gran, "match", T.match, 2, 14);
  setPose(X, gran, "reachLow", -1);
  await $(C.wait(1100));
  setPose(X, gran, "sbend", -1);
  await $(C.wait(1200));
  await $(hearth(X, "small", 900));
  await $(C.wait(1200));
  hgDrop(gran, "match");
  setPose(X, gran, "stand", -1);
  await $(hearth(X, fireAt(X), 2000));
  await $(go(X, gran, ox + S.fire + (narrow ? 82 : 130), ""));
  setPose(X, gran, "stand", -1);
  await $(go(X, girl, ox + S.fire - 2, ""));
  setPose(X, girl, "floor", -1);
  const cx = girl.x + 30;
  C.cycle(cat, 3, 2, 420, -1);
  await $(shift(X, cat, cx, X.floor, 900));
  C.pose(cat, 2, -1);
  await $(C.wait(5200));
  await $(Promise.all([girl, gran, cat].map((a) => vanish(X, a))));
}
// The clock near twelve.
function clockFor(X) {
  const { run } = X, card = X.card, W = HG_SIZE[X.kind].w;
  if (!card) return null;
  const free = card.width - houseLeft(card.width, W) - W * 2;
  const other = free >= 30 ? null : upperCards(DECOR.forDecor(run.owner), 100, 0.9).find((c) => c.el !== card.el);
  const c = clockOn(run, { id: "hg-clock", card: other ? other.el : card.el, frame: "almost" });
  if (c) clockHands(run, c, "almost");
  return c;
}
// The clock stands almost at twelve and the girl, waiting on the chair, nods off and wakes.
async function ready(X) {
  const { C, S, ox, narrow } = X, T = hgThings();
  await $(hearth(X, fireAt(X)));
  const clock = clockFor(X);
  const chair = thing(X, T.chair, ox + S.seat - 6, X.floor, { name: "chair", z: 1 });
  const girl = person(X, "girl", ox + S.seat, 1, { pose: "sit" });
  const others = narrow ? [person(X, "gran", ox + 98, -1), person(X, "uncle", ox + 134, -1)]
    : [person(X, "gran", ox + 118, -1), person(X, "uncle", ox + 156, -1), person(X, "nbW", ox + 192, -1), person(X, "nbM", ox + 228, -1)];
  await $(C.wait(1200));
  for (let i = 0; i < 4; i++) {
    setPose(X, girl, "sit", 1);
    await $(C.wait(1000));
    setPose(X, girl, "nod1", 1);
    await $(C.wait(1900));
    setPose(X, girl, "sitUp", 1);
    await $(C.wait(1400));
  }
  await $(Promise.all([girl, chair, ...others].map((a) => vanish(X, a))));
  void clock;
}
// The ring seen from the front, in its order round: who, and where from the middle (x, and feet against the floor).
const HG_RING_AT = {
  wide: [["nbM", 0, -12, 2], ["uncle", 54, -4, 3], ["girl", 24, 4, 8], ["gran", -24, 4, 8], ["nbW", -54, -4, 3]],
  narrow: [["uncle", 0, -9, 2], ["girl", 25, 4, 8], ["gran", -25, 4, 8]],
};
const HG_RUG = [150, 104].map((w) => hgDraw(w / 2, 11, (g) => { hgDisc(g, Math.floor(w / 4), 5, Math.floor(w / 4) - 1, 5, "m"); hgDisc(g, Math.floor(w / 4), 5, Math.floor(w / 4) - 5, 3, "9"); hgDisc(g, Math.floor(w / 4), 5, Math.floor(w / 4) - 9, 2, "m"); }));
const hgRugs = lazyArt({ wide: hgArt([HG_RUG[0]], { ring: false }), narrow: hgArt([HG_RUG[1]], { ring: false }) });
// Which hand each one gives to which neighbour: the choice with the shortest arms.
function ringPairs(people) {
  const n = people.length, hands = people.map((a) => [handAt(a, "near"), handAt(a, "far")]);
  let best = null;
  for (let m = 0; m < 1 << n; m++) {
    const pairs = people.map((a, i) => { const j = (i + 1) % n; return [hands[i][(m >> i) & 1], hands[j][1 - ((m >> j) & 1)], i, j]; });
    const sum = pairs.reduce((s, [p, q]) => s + Math.hypot(p.x - q.x, p.y - q.y), 0);
    if (!best || sum < best.sum) best = { sum, pairs };
  }
  return best.pairs;
}
// The joined hands: an arm from each to a clasp halfway.
function joinHands(X, people) {
  return ringPairs(people).map(([p, q, i, j]) => {
    const n = Math.max(2, Math.ceil(Math.hypot(p.x - q.x, p.y - q.y) / 3)), cols = [i, j].map((k) => HG_PAL[HG_LOOKS[people[k].look].sleeve || HG_LOOKS[people[k].look].body]);
    let html = "";
    const dot = (x, y, w, h, c) => { html += `<i style="position:absolute;left:${Math.round(x - w / 2)}px;top:${Math.round(y - h / 2)}px;width:${w}px;height:${h}px;background:${c}"></i>`; };
    const at = (k) => [p.x + ((q.x - p.x) * k) / n, p.y + ((q.y - p.y) * k) / n];
    for (let k = 0; k <= n; k++) dot(...at(k), 6, 6, "#241c1c");
    for (let k = 0; k <= n; k++) dot(...at(k), 4, 4, cols[k * 2 < n ? 0 : 1]);
    dot(...at(n / 2), 8, 6, "#241c1c");
    dot(...at(n / 2), 6, 4, HG_PAL.s);
    X.run.stage.insertAdjacentHTML("beforeend", `<div data-hands style="position:absolute;left:0;top:0">${html}</div>`);
    return hgZ(X.run.stage.lastElementChild, Math.max(+people[i].el.style.zIndex, +people[j].el.style.zIndex));
  });
}
// Midnight: the strike, everyone up, the ring, arms crossed for the last verse, all into the middle and back.
async function bells(X) {
  const { C, S, ox, run, narrow } = X, T = hgThings();
  await $(hearth(X, fireAt(X)));
  await $(table(X, "noTable", true, 500));
  const clock = clockFor(X);
  const ring = HG_RING_AT[X.kind], centre = ox + (narrow ? 96 : 146);
  const rug = thing(X, hgRugs()[X.kind], centre, X.floor + 5, { name: "rug", z: 1 });
  const people = ring.map(([k, x, y, z]) => person(X, k, centre + x, x > 0 ? -1 : 1, { y: X.floor + y, z, pose: k === "girl" ? "sit" : "stand" }));
  const by = (n) => people[ring.findIndex((r) => r[0] === n)];
  const low = (a, pose) => (narrow && a === by("uncle") ? pose + "Low" : pose);
  const girl = by("girl"), uncle = by("uncle"), gran = by("gran");
  const chair = thing(X, T.chair, girl.x + 6, girl.y, { name: "chair", d: -1, z: 7 });
  let links = [];
  const apart = () => { links.forEach((e) => e.remove()); links = []; };
  const joined = (list = people) => { apart(); links = joinHands(X, list); };
  try {
    await $(C.wait(1200));
    run.later(300, () => { for (let i = 0; i < 3; i++) run.later(i * 650, () => { if (clock && firstBox(clock)) { const b = firstBox(clock); up(X, T.ring, b.x - 4, b.y + 22, { dx: -14, up: 16, ms: 900, cls: "sf-strike" }); } }); });
    await $(clockStrike(run, clock, { sparks: false }));
    setPose(X, girl, "stand");
    setPose(X, gran, "open");
    await $(vanish(X, chair, 500));
    await $(C.wait(700));
    // the ring, singing and swaying
    const sing = async (pose, ms) => {
      for (let k = 0, t = 0; t < ms; k++, t += 600) {
        people.forEach((a) => { if (!a.wrong) setPose(X, a, low(a, pose) + (k % 2 ? "" : "S")); });
        const sway = k % 2 ? [2, -2] : [-2, 2];
        people.forEach((a) => bob(run, a, sway, { duration: 600, fill: "forwards" }, "X"));
        links.forEach((e) => bob(run, e, sway, { duration: 600, fill: "forwards" }, "X"));
        if (k % 2 === 0) note(X, centre - 40 + ((k * 29) % 80), X.floor - 74);
        await $(C.wait(600));
      }
      return true;
    };
    people.forEach((a) => setPose(X, a, low(a, "ring")));
    joined();
    await $(sing("ring", 7200));
    // the last verse: let go, cross arms, take hands again; the girl ends up back to front
    apart();
    people.forEach((a) => setPose(X, a, "stand"));
    await $(C.wait(700));
    people.forEach((a) => setPose(X, a, low(a, "cross")));
    setPose(X, girl, "back");
    girl.wrong = true;
    await $(C.wait(600));
    joined();
    await $(sing("cross", 3600));
    apart();
    const was = uncle.d;
    setPose(X, uncle, "turnTo", Math.sign(girl.x - uncle.x));
    await $(C.wait(1000));
    girl.wrong = false;
    setPose(X, girl, "cross");
    setPose(X, uncle, low(uncle, "cross"), was);
    joined();
    await $(sing("cross", 4200));
    // all rush to the middle with their hands up, and back
    apart();
    const home = people.map((a) => [a.x, a.y]), mid = X.floor - 3;
    for (let r = 0; r < 2; r++) {
      await $(Promise.all(people.map((a, i) => { setPose(X, a, "up"); const [x, y] = home[i]; return shift(X, a, Math.round(centre + (x - centre) * 0.72), Math.round(mid + (y - mid) * 0.72), 700); })));
      await $(C.wait(300));
      await $(Promise.all(people.map((a, i) => shift(X, a, home[i][0], home[i][1], 700))));
      await $(C.wait(300));
    }
    people.forEach((a) => setPose(X, a, low(a, "ring")));
    joined();
    await $(C.wait(1500));
    apart();
    await $(Promise.all([rug, ...people].map((a) => vanish(X, a))));
  } finally {
    apart();
  }
  await $(table(X, "noTable", false, 500));
}
// The first foot: two knocks, the dark-haired man on the step, over the threshold with his foot, coal to the fire.
// Where each one stands (px from the house's left): gran, girl by the fire; back: the girl as he steps in;
// meet: gran at the door; aside: the girl behind the table; out: gran out of his way; warm; give.
const HG_FOOT = {
  wide: { girl: 104, back: 198, meet: 194, aside: 126, out: 100, warm: 72, give: 126 },
  narrow: { girl: 100, back: 104, meet: 98, aside: 72, out: 150, warm: 72, give: 106 },
};
async function foot(X) {
  const { C, S, ox, W, run, narrow } = X, T = hgThings(), P = HG_FOOT[X.kind];
  diaryMark(X.D, "foot");
  await $(hearth(X, fireAt(X)));
  await $(door(X, "shut"));
  const gran = person(X, "gran", ox + S.fire, 1, { z: 8 });
  // (the girl stands on the near side of the table all through, seen from head to foot)
  const girl = person(X, "girl", ox + P.girl, -1, { z: 8 });
  await $(C.wait(1500));
  for (let i = 0; i < 2; i++) {
    const k = thing(X, T.knock, ox + S.door - 6, X.floor - 40, { name: "knock" });
    await $(C.wait(450));
    await $(vanish(X, k, 150));
    k.el.remove();
    await $(C.wait(250));
  }
  setPose(X, gran, "stand", 1);
  setPose(X, girl, "stand", -1);
  await $(C.wait(900));
  // her hand on the handle (in a storm both, and she holds on)
  await $(go(X, girl, ox + S.knob - 18, "", 90));
  const grip = W.storm ? "knob2" : "knobG";
  setPose(X, girl, grip, 1);
  await $(C.wait(W.storm ? 1200 : 500));
  const ff = person(X, dressOf("ff", W), ox + S.step - 4, -1, { name: "ff", out: true, pose: "c", shown: false });
  holdCoal(X, ff);
  holdBasket(X, ff);
  C.move(ff.el, [{ opacity: 0 }, { opacity: 1 }], 450);
  breathing(X, ff);
  await $(door(X, "open"));
  await $(C.wait(800));
  if (!W.storm) setPose(X, girl, "lookup", 1);
  await $(C.wait(1700));
  for (let i = 0; i < 2; i++) { setPose(X, girl, W.storm ? grip : "down", W.storm ? 1 : -1); await $(C.wait(380)); setPose(X, girl, W.storm ? grip : "stand", W.storm ? 1 : -1); await $(C.wait(280)); }
  setPose(X, girl, W.storm ? grip : "stand", 1);
  if (W.snow) for (let i = 0; i < 2; i++) { setPose(X, ff, "lift", -1); await $(C.wait(300)); setPose(X, ff, "c", -1); puff(run, ff.x, X.floor, { n: 6, colour: "#eef4fa" }); await $(C.wait(400)); }
  setPose(X, ff, "lift", -1);
  await $(C.wait(700));
  await $(go(X, girl, ox + P.back, "", 60));
  setPose(X, girl, "stand", 1);
  await $(C.wait(300));
  const inX = ox + S.door - (narrow ? 2 : 0);
  ff.indoors = true;
  shift(X, ff, inX, X.floor, 700);
  setPose(X, ff, "over", -1);
  setPose(X, girl, "down", 1);
  LOOKS.inside(ff.el);
  await $(C.wait(1600));
  // the girl goes behind the table; the grandmother comes from the fire, both hands held out; he holds out the coal
  setPose(X, girl, "stand", -1);
  go(X, girl, ox + P.aside, "", 80).then(() => setPose(X, girl, "stand", 1));
  await $(C.wait(500));
  await $(go(X, gran, ox + P.meet, "", 80));
  setPose(X, gran, "out", 1);
  setPose(X, ff, "overOffer", -1);
  await $(C.wait(1600));
  hgDrop(ff, "coal");
  holdCoal(X, gran);
  setPose(X, ff, "overDown", -1);
  await $(C.wait(1200));
  // (on a narrow card the girl steps back out of the way, so that the fire is seen)
  if (narrow) go(X, girl, ox + P.back, "", 80).then(() => setPose(X, girl, "stand", -1));
  await $(go(X, gran, ox + S.fire + 2, "b", 70));
  setPose(X, gran, "sbend", -1);
  await $(C.wait(900));
  await $(hearth(X, W.hot ? "low" : "deep", 2600));
  hgDrop(gran, "coal");
  await $(C.wait(600));
  setPose(X, gran, "stand", 1);
  // from the basket onto the table: shortbread, black bun, the shut bottle
  const [tx, tw] = HG_SIZE[X.kind].table, tl = ox + tx * 2;
  door(X, "shut", 700);
  await $(go(X, gran, ox + P.out, "", 70));
  setPose(X, gran, "stand", narrow ? -1 : 1);
  const food = [];
  for (const k of ["short", "bun", "bottle"]) {
    const sp = T[k];
    await $(go(X, ff, Math.round(tl - 2 + hgFoodAt(k, tw) + sp.w / 2 + 22), "c", 60));
    setPose(X, ff, "c", -1);
    holdIn(X, ff, k, sp, sp.w / 2, sp.h - 2);
    await $(C.wait(600));
    setPose(X, ff, "tabF", -1);
    await $(C.wait(600));
    food.push(k);
    await $(table(X, "food", [...food]));
    hgDrop(ff, k);
    await $(C.wait(200));
    setPose(X, ff, "c", -1);
    await $(C.wait(300));
  }
  // he warms his hands at the fire
  await $(go(X, ff, ox + P.warm, "c", 70));
  // the basket goes to the floor behind him, both hands to the fire
  const bx = handAt(ff, "far"), basket = thing(X, T.basket, ff.x + 22, bx.y + 18, { name: "basket", fade: 0, z: 3 });
  hgDrop(ff, "basket");
  await $(shift(X, basket, ff.x + 22, X.floor, 350));
  setPose(X, ff, "warm", -1);
  await $(C.wait(1000));
  // the girl breaks the shortbread in three
  const gx = ox + P.give, gd = narrow ? -1 : 1;
  await $(go(X, girl, gx, "", 50));
  setPose(X, girl, "tabG", gd);
  const h = finger(X, handAt(girl));
  await $(C.wait(1200));
  await $(table(X, "food", ["broken", "bun", "bottle"]));
  await $(C.wait(700));
  h.el.remove();
  setPose(X, girl, "outLow", gd);
  await $(C.wait(2200));
  await $(Promise.all([gran, girl, ff, basket].map((a) => vanish(X, a))));
}
// A visit: a knock, a neighbour on the step with something in the hand, the plate pushed over.
const HG_VISIT = {
  wide: { gran: 178, girl: 140, opener: 224, put: 98, plate: [26, 0] },
  narrow: { gran: 130, girl: 52, opener: 130, put: 98, plate: [26, 14] },
};
async function visit(X) {
  const { C, S, ox, W, narrow, ctx } = X, T = hgThings(), day = dayOf(ctx), P = HG_VISIT[X.kind];
  const n = (X.D.st.v || 0);
  diaryMark(X.D, "v", n + 1);
  await $(hearth(X, fireAt(X)));
  await $(door(X, "shut"));
  const gran = person(X, "gran", ox + P.gran, narrow ? 1 : -1);
  const girl = person(X, "girl", ox + P.girl, 1);
  const opener = narrow ? gran : person(X, "uncle", ox + P.opener, 1);
  await $(C.wait(1200));
  for (let i = 0; i < 2; i++) { const k = thing(X, T.knock, ox + S.door - 6, X.floor - 40, { name: "knock" }); await $(C.wait(400)); await $(vanish(X, k, 150)); k.el.remove(); await $(C.wait(200)); }
  await $(go(X, opener, ox + S.knob - (narrow ? 14 : 22), "", 80));
  setPose(X, opener, "knob", 1);
  await $(C.wait(500));
  const who = n % 2 ? "nbM" : "nbW";
  const nb = person(X, dressOf(who, W), ox + S.step - 4, -1, { name: "neighbour", out: true, pose: "c", shown: false });
  const gift = day === 2 ? T.tin : T.coal;
  if (day === 2) hold(X, nb, "tin", T.tin, 9, 12); else holdCoal(X, nb);
  C.move(nb.el, [{ opacity: 0 }, { opacity: 1 }], 450);
  breathing(X, nb);
  await $(door(X, "open"));
  if (!W.storm) setPose(X, opener, "stand", 1);
  await $(C.wait(1600));
  setPose(X, opener, "stand", 1);
  nb.indoors = true;
  LOOKS.inside(nb.el);
  await $(go(X, nb, ox + P.put, "c", 56));
  door(X, "shut", 700);
  await $(C.wait(300));
  setPose(X, nb, "bend", -1);
  await $(C.wait(700));
  const at = handAt(nb);
  hgDrop(nb, day === 2 ? "tin" : "coal");
  const put = thing(X, gift, at.x, at.y + 4, { name: "gift", fade: 0 });
  await $(shift(X, put, at.x, X.floor, 350));
  await $(C.wait(300));
  setPose(X, nb, "stand", 1);
  // the grandmother takes the plate of shortbread by its edge and pushes it over the table
  const [tx, tw] = HG_SIZE[X.kind].table, tl = ox + tx * 2;
  const edge = (v) => tl + v + T.plate.w - 4 + 18;
  await $(go(X, gran, edge(P.plate[0]), "", 60));
  setPose(X, gran, "tab", -1);
  await $(C.wait(300));
  const hand = finger(X, handAt(gran));
  await $(C.wait(600));
  const plate = X.tb.filter((a) => a.sp === T.plate)[0];
  const by = P.plate[1] - P.plate[0];
  if (plate) {
    const go1 = go(X, gran, gran.x + by, "t", Math.abs(by) / 1.4);
    await $(Promise.all([shift(X, plate, plate.x + by, plate.y, 1400), shift(X, hand, hand.x + by, hand.y, 1400), go1]));
  }
  setPose(X, gran, "tab", -1);
  await $(C.wait(500));
  hand.el.remove();
  setPose(X, gran, "stand", -1);
  // the girl looks at the neighbour's hair, then politely at the plate
  const toNb = nb.x > girl.x ? 1 : -1;
  setPose(X, girl, "lookup", toNb);
  await $(C.wait(2200));
  setPose(X, girl, "peek", narrow ? 1 : -1);
  await $(C.wait(2400));
  await $(Promise.all(X.C.actors.filter((a) => a.el.isConnected).map((a) => vanish(X, a))));
}
// The steak pie: five at the table, everyone leans back, the grandmother cuts, her glasses mist.
const HG_PIE_AT = {
  wide: { pie: 134, cut: 104, gran: 98, girl: 171, ff: 224, nb: 252, uncle: 40, sit: 66 },
  narrow: { pie: 86, cut: 56, gran: 54, girl: 144, ff: 170 },
};
async function pie(X) {
  const { C, ox, narrow } = X, T = hgThings(), P = HG_PIE_AT[X.kind];
  await $(hearth(X, fireAt(X)));
  const gran = person(X, "granApron", ox + P.gran, 1, narrow ? { pose: "b" } : {});
  const girl = person(X, "girl", ox + P.girl, -1);
  const ff = person(X, dressOf("ff", { hot: X.W.hot }), ox + P.ff, -1, { name: "ff" });
  const others = narrow ? [] : [person(X, "nbW", ox + P.nb, -1, { name: "neighbour" })];
  const uncle = narrow ? null : person(X, "uncle", ox + P.uncle, 1, { pose: "b" });
  const carrier = uncle || gran;
  hold(X, carrier, "pie", T.pie, 17, 14);
  await $(C.wait(700));
  await $(go(X, carrier, ox + P.pie - 10, "b", 44));
  [girl, ff, ...others].forEach((a) => setPose(X, a, "leanB", -1));
  await $(C.wait(900));
  const from = handAt(carrier).y;
  const pieT = thing(X, T.pie, ox + P.pie, from, { name: "pie", z: 6, fade: 0 });
  hgDrop(carrier, "pie");
  await $(shift(X, pieT, ox + P.pie, X.floor - 20, 250));
  setPose(X, carrier, "reach", 1);
  await $(C.wait(600));
  setPose(X, carrier, "stand", 1);
  if (uncle) { await $(go(X, uncle, ox + P.sit, "", 50)); setPose(X, uncle, "stand", 1); }
  await $(go(X, gran, ox + P.cut, "", 40));
  [girl, ff, ...others].forEach((a) => setPose(X, a, "stand", -1));
  setPose(X, gran, "cutU", 1);
  // the knife in her hand, over the pie
  const h = handAt(gran), blade = thing(X, T.blade, h.x + 5, h.y + 8, { name: "knife", z: 9 }), grip = finger(X, h);
  const stroke = async (down) => { await $(Promise.all([shift(X, blade, blade.x, h.y + (down ? 14 : 6), 320), shift(X, grip, grip.x, h.y + (down ? 6 : -2), 320)])); return true; };
  await $(C.wait(500));
  for (let i = 0; i < 4; i++) { await $(stroke(i % 2 === 0)); if (i === 2) C.pose(pieT, 1); await $(C.wait(180)); }
  for (let i = 0; i < 3; i++) { steam(X, ox + P.pie, X.floor - 40); await $(C.wait(380)); }
  mist(X, gran);
  await $(C.wait(1000));
  // on by feel
  for (let i = 0; i < 8; i++) {
    await $(stroke(i % 2 === 0));
    if (i === 3) C.pose(pieT, 2);
    steam(X, ox + P.pie + (i % 2 ? 6 : -4), X.floor - 40);
    await $(C.wait(420));
  }
  await $(Promise.all(X.C.actors.filter((a) => a.el.isConnected).map((a) => vanish(X, a))));
}
// The fire's side: the grandmother in her chair, the girl against her knees, the cat on both, one more coal.
async function evening(X) {
  const { C, ox, ctx } = X, T = hgThings();
  // (before the 31st the fire is an old low one, and one coal does not make it tall)
  const old = hearthOf(ctx, "evening") === "old";
  await $(hearth(X, old ? "old" : fireAt(X)));
  const chair = thing(X, T.chair, ox + 76, X.floor, { name: "chair", z: 1 });
  const gran = person(X, "gran", ox + 82, 1, { pose: "sit" });
  const girl = person(X, "girl", ox + 108, 1, { pose: "floorB", z: 8 });
  const cat = thing(X, T.cat, ox + 96, X.floor - 1, { name: "cat", f: 5, z: 9 });
  await $(C.wait(3200));
  setPose(X, gran, "sitBack", 1);
  holdIn(X, gran, "tongs", T.tongs, 28, 5, { which: "far" });
  holdIn(X, gran, "coal", T.coal, 36, 7, { which: "far" });
  await $(C.wait(1800));
  await $(hearth(X, old ? "more" : X.W.hot ? "low" : "deep", 900));
  hgDrop(gran, "coal");
  await $(C.wait(800));
  hgDrop(gran, "tongs");
  setPose(X, gran, "sit", 1);
  C.pose(cat, 0, 1);
  await $(C.wait(4500));
  await $(Promise.all([chair, gran, girl, cat].map((a) => vanish(X, a))));
}

// ---- out of doors
const dressed = (X, who, x, d, o = {}) => { const a = person(X, dressOf(who, X.W), x, d, { name: who, out: true, ...o }); breathing(X, a); return a; };
// The steward beside a box of torches; the uncle takes one, the girl sights along hers.
async function collect(X) {
  const { C, ox } = X, T = hgThings();
  const x = ox;
  const box = thing(X, T.boxes, x + 92, X.floor, { name: "box", f: 0, z: 1 });
  const st = dressed(X, "steward", x + 128, -1);
  const uncle = dressed(X, "uncle", x + 40, 1);
  const girl = dressed(X, "girl", x + 10, 1);
  await $(C.wait(1200));
  setPose(X, st, "reach", -1);
  await $(go(X, uncle, x + 60, "", 40));
  setPose(X, uncle, "reachLow", 1);
  await $(C.wait(700));
  C.pose(box, 1);
  holdTorch(X, uncle, false);
  setPose(X, uncle, "hold", 1);
  await $(C.wait(900));
  setPose(X, st, "stand", -1);
  await $(go(X, uncle, x + 176, "hold", 70));
  setPose(X, uncle, "hold", -1);
  await $(go(X, girl, x + 62, "", 50));
  setPose(X, girl, "reachLow", 1);
  await $(C.wait(800));
  C.pose(box, 2);
  hold(X, girl, "torch", T.torch, 8, 22);
  setPose(X, girl, "both", 1);
  await $(C.wait(2000));
  await $(go(X, girl, x + 40, "hold", 40));
  hgDrop(girl, "torch");
  setPose(X, girl, "sight", 1);
  hold(X, girl, "torch", T.torchLong, 8, 8);
  await $(C.wait(4200));
  hgDrop(girl, "torch");
  setPose(X, girl, "both", 1);
  hold(X, girl, "torch", T.torch, 8, 22);
  await $(C.wait(2000));
  await $(Promise.all(X.C.actors.filter((a) => a.el.isConnected).map((a) => vanish(X, a))));
}
// Four in a row, torches held out; the steward lights each wick in turn.
async function light(X) {
  const { C, ox, W } = X;
  const whos = ["bear2", "bear1", "uncle", "girl"], x = ox + 26, gap = Math.min(62, Math.floor((X.span - 76) / 3));
  const four = whos.map((w, i) => { const a = dressed(X, w, x + i * gap, 1, { pose: "hold" }); holdTorch(X, a, false); return a; });
  const girl = four[3];
  const st = dressed(X, "steward", x + 38, -1, { pose: "hold" });
  holdTorch(X, st, true);
  await $(C.wait(1500));
  for (let i = 0; i < 4; i++) {
    const a = four[i];
    await $(go(X, st, a.x + 38, "hold", 46, "hold"));
    setPose(X, st, "straight", -1);
    if (a === girl) setPose(X, girl, "straight", 1);
    await $(C.wait(900));
    flameOn(X, a);
    await $(C.wait(700));
    setPose(X, st, "hold", -1);
  }
  await $(C.wait(3000));
  setPose(X, girl, "breathe", 1);
  for (let i = 0; i < 3; i++) { puffBreath(X, girl.x + 6, girl.y - 40, 1); await $(C.wait(700)); }
  await $(C.wait(1800));
  setPose(X, girl, "hold", 1);
  await $(C.wait(1500));
  await $(Promise.all([st, ...four].map((a) => vanish(X, a))));
  void W;
}

// ---- the march
const MARCH_NAMES = ["piper", "drummer", "vik1", "vik2", "girl", "uncle", "bear1", "bear2"];
// The march's cards: the castle's is the last (the least covering of those with the height for it, else the widest),
// before it the card that stands over it.
const HG_CASTLE_UP = 160;
// Is the band above the card empty where the castle would rise? (blankFirst keeps the order of two that are.)
const hgEmptyAbove = (c) => c.width >= 160 && c.room >= HG_CASTLE_UP && blankFirst([c, { ...c, ink: [], free: Infinity, room: Infinity }], { w: 112, up: HG_CASTLE_UP })[0] === c;
function legsOf(cards) {
  const wide = cards.filter((c) => c.width >= 160 && c.room >= 50);
  if (!wide.length) return null;
  const last = wide.filter(hgEmptyAbove)[0] || wide.reduce((a, b) => (b.width > a.width ? b : a));
  const above = wide.filter((c) => c !== last && (c.top < last.top - 20 || (Math.abs(c.top - last.top) <= 20 && c.left < last.left)));
  const list = [...above.sort((a, b) => b.top - a.top || a.left - b.left).slice(0, 1), last];
  return list.map((c) => ({ c, x0: c.left + 22, x1: c.left + c.width - 22, y: c.top - (c.cap ? 2 : 0) }));
}
function castleOn(X, leg) {
  const { run, W } = X, c = leg.c;
  if (!hgEmptyAbove(c)) return null;
  if (run.hgCastle && !run.hgCastle.dead) return run.hgCastle;
  const sp = hgThings().castle, f = W.fog ? 2 : W.snow ? 1 : 0;
  return (run.hgCastle = run.decorate({
    id: "hg-castle", zone: "top-right", w: sp.w, h: sp.h, inset: 0, sink: 2, data: { el: c.el, f },
    pick: (cs, d) => cs.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { foot: true, attrs: `data-castle="${box.data.f}"` }); },
    grow: (box) => fadeIn(box, 800), leave: fadeOut,
  }));
}
// One marcher walks the legs from the first card's end to `end` on the last, at speed; jumps the gaps.
async function walkLegs(X, m, legs, end) {
  const { C } = X, a = m.a;
  for (let i = 0; i < legs.length; i++) {
    const g = legs[i], x1 = i === legs.length - 1 ? end : g.x1;
    if (i) { if (!(await C.jump(a, g.x0, g.y, 26, m.stand, 520))) return false; }
    if (m.bearer) C.cycle(a, poseIndex("hold0"), 2, 360, 1);
    else C.cycle(a, 0, 4, m.cycle, 1);
    const x0 = a.x, ms = (Math.abs(x1 - x0) / X.pace) * 1000;
    a.x = x1;
    if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms))) return false;
  }
  C.pose(a, m.stand, 1);
  return true;
}
function marcher(X, name, x, y) {
  const { C, W, run } = X;
  let a, stand = 4, cycle = 520;
  if (name === "piper" || name === "drummer") {
    a = C.actor(hgBandArt()[name + (W.rain ? "Hood" : "")], name, { dress: (el) => { LOOKS.dress(run, el, X.look, { umbrella: null, mouth: [8, 20] }); if (W.snow) run.wear(el, hgBandCaps()[name + (W.rain ? "Hood" : "")], null, null, "snow"); } });
  } else if (name === "vik1" || name === "vik2") {
    const k = (name === "vik1" ? "red" : "blue") + (W.rain ? "Wet" : "") + (W.wind ? "Wind" : "");
    a = C.actor(hgViks()[k], name, { dress: (el) => { LOOKS.dress(run, el, X.look, { umbrella: null, mouth: [10, 14] }); if (W.snow) run.wear(el, hgVikCaps()[k], null, null, "snow"); } });
    stand = 4;
  } else {
    a = person(X, dressOf(name, W), x, 1, { name, out: true, pose: "hold0", shown: false });
    stand = poseIndex("hold");
    a.el.style.opacity = "0";
  }
  if (!a.held) a.held = {};
  hgZ(a.el, 2);
  C.place(a, x, y, 1);
  a.el.style.opacity = "0";
  return { a, name, stand, cycle, bearer: !!HG_LOOKS[a.look] };
}
const hgBandCaps = lazyArt(Object.fromEntries(["piper", "drummer", "piperHood", "drummerHood"].map((k) => [k, hgArt(snowTop(HG_FIVE.map((f) => hgBand(k.replace("Hood", ""), f, { hood: k.endsWith("Hood") })), { rel: true, maxRow: 9 }), { ring: false })])));
const hgVikCaps = lazyArt(Object.fromEntries(["red", "blue", "redWet", "blueWet", "redWind", "blueWind", "redWetWind", "blueWetWind"].map((k) => [k, hgArt(snowTop(hgvSheet(k.replace(/Wet|Wind/g, ""), { hood: k.includes("Wet"), stream: k.endsWith("Wind") }), { rel: true, maxRow: 9 }), { ring: false })])));
// The file of torches: pipers, Vikings, then the bearers; the girl hops in a Viking's steps; torches out under the castle.
async function march(X, legs) {
  const { C, run, W } = X, T = hgThings(), last = legs[legs.length - 1];
  const castle = castleOn(X, last);
  const castleW = castle ? T.castle.w : 0, gap = W.storm ? 40 : 46;
  // (far enough in for the three who wait before it)
  const tubX = Math.max(last.x0 + 40, Math.min(last.x1 - 46, Math.max(last.x0 + 112, last.c.left + last.c.width - castleW - 22)));
  const tub = thing(X, T.tub, tubX, last.y, { name: "tub", z: 8 });
  const total = legs.reduce((s, g) => s + (g.x1 - g.x0), 0) + legs.length * 30;
  X.pace = Math.max(44, total / 16);
  const names = legs[0].c.width < 300 && X.narrow ? ["piper", "vik2", "girl"] : MARCH_NAMES;
  const file = names.map((n) => marcher(X, n, legs[0].x0, legs[0].y));
  const vik = file.find((m) => m.name === "vik2"), girl = file.find((m) => m.name === "girl");
  file.filter((m) => m.bearer).forEach((m) => holdTorch(X, m.a, true));
  file.forEach((m) => breathing(X, m.a, m.bearer ? "" : m.name.startsWith("vik") ? "vik" : "band"));
  // where each ends: the pipers and Vikings walk on past the tub to the card's end, the girl waits beyond it
  const bearers = file.filter((m) => m.bearer);
  const waits = tubX + 34, flow = [];
  const note_ = async () => { for (let k = 0; !C.halted && !run.dead && !X.done; k++) { for (const m of [file[0], file[1]]) { const p = actorAt(m.a.el); if (p && +m.a.el.style.opacity !== 0) note(X, p.x + 6, p.top + 6 - (k % 2) * 8); } if (!(await C.wait(700))) return; } };
  note_().catch(() => {});
  const run1 = async (m, i) => {
    if (!(await C.wait((i * gap * 1000) / X.pace))) return false;
    C.move(m.a.el, [{ opacity: 0 }, { opacity: 1 }], 350);
    const isB = m.bearer && m !== girl;
    // the grown ones wait in a row before the tub, a body apart
    const end = m === girl ? waits : isB ? tubX - 24 - bearers.filter((b) => b !== girl).indexOf(m) * 28 : last.x1;
    if (!(await walkLegs(X, m, legs, end))) return false;
    if (!m.bearer) return C.move(m.a.el, [{ opacity: 1 }, { opacity: 0 }], 500);
    return true;
  };
  // the girl hops from one of the Viking's steps to the next; he looks back and takes smaller ones
  const hops = async () => {
    // once she is on the last card, clear of the jump onto it
    await $(C.wait(((names.indexOf("girl") * gap) / X.pace) * 1000 + 600));
    for (;;) { const p = actorAt(girl.a.el); if (p && Math.abs(p.y - last.y) < 8 && p.x > last.x0 + 24) break; if (X.done) return true; await $(C.wait(150)); }
    for (let i = 0; i < 4; i++) { bob(run, girl.a, [0, -13, 0], 520); await $(C.wait(540)); }
    if (vik) {
      vik.hold = true;
      const p = vik.a;
      p.strips.forEach((im) => { p.walk.forEach((w) => w.pause()); void im; });
      C.pose(p, 4, -1); // turned round to her
      for (let i = 0; i < 3; i++) { bob(run, girl.a, [0, -9, 0], 420); await $(C.wait(420)); }
      C.cycle(p, 6, 2, 420, 1);
    }
    return true;
  };
  const turnLater = safe(hops);
  turnLater.catch(() => {});
  const walks = await Promise.all(file.map(run1));
  if (walks.some((w) => !w)) throw STOP;
  // at the tub: the uncle and the others put theirs out first, the girl last
  const out1 = async (m) => {
    setPose(X, m.a, "bend", 1);
    if (!(await C.wait(500))) return false;
    hgDrop(m.a, "flame");
    for (const e of m.a.el.querySelectorAll('[data-look="disc"]')) e.remove();
    puff(run, tubX, last.y - 24, { n: 6, colour: "#c8ccd4" });
    hgDrop(m.a, "torch");
    thing(X, T.spent, tubX - 8 + (bearers.indexOf(m) % 4) * 5, last.y - 18, { name: "spent", z: 8 });
    if (!(await C.wait(500))) return false;
    setPose(X, m.a, "stand", 1);
    return true;
  };
  for (const m of bearers.filter((b) => b !== girl)) {
    const f = m.a.x;
    m.a.x = tubX - 20;
    C.cycle(m.a, poseIndex("hold0"), 2, 420, 1);
    if (!(await C.move(m.a.el, [C.at(m.a, f, m.a.y), C.at(m.a, tubX - 20, m.a.y)], 450))) throw STOP;
    setPose(X, m.a, "hold", 1);
    await $(out1(m));
    await $(C.move(m.a.el, [{ opacity: 1 }, { opacity: 0 }], 350));
    m.gone = true;
  }
  if (girl) {
    const a = girl.a;
    setPose(X, a, "hold", -1);
    const f = a.x;
    a.x = tubX + 22;
    C.cycle(a, poseIndex("hold0"), 2, 420, -1);
    await $(C.move(a.el, [C.at(a, f, a.y), C.at(a, a.x, a.y)], 500));
    setPose(X, a, "hold", -1);
    await $(C.wait(300));
    setPose(X, a, "bend", -1);
    await $(C.wait(700));
    hgDrop(a, "flame");
    for (const e of a.el.querySelectorAll('[data-look="disc"]')) e.remove();
    puff(run, tubX, last.y - 24, { n: 6, colour: "#c8ccd4" });
    hgDrop(a, "torch");
    thing(X, T.spent, tubX + 8, last.y - 18, { name: "spent", z: 8 });
    setPose(X, a, "stand", -1);
    await $(C.wait(3000));
  }
  X.done = true;
  await $(Promise.all(X.C.actors.filter((a) => a.el.isConnected && +a.el.style.opacity !== 0).map((a) => vanish(X, a, 600))));
  return true;
}

// ---- without a card: a walk along the bottom of the screen
function standIn(X) {
  const { ctx } = X, day = dayOf(ctx), c = cell(ctx), st = X.D.st;
  if (day === 29 && c >= 3) return ["piper", "vik2", "girl"];
  if (day === 1 && c <= 3 && !st.foot) return ["ff", "gran"];
  if ((day === 1 && c <= 3) || day === 2) return ["neighbour"];
  if (day === 31) return ["granBroom", "girlBucket"];
  return ["granHand", "girlHand"];
}
async function strollBy(X) {
  const { C, W, run, ctx } = X, T = hgThings(), cast1 = standIn(X);
  const y = innerHeight - 2;
  X.floor = y;
  const all = [];
  const walk = (a, x0, x1, ms) => { a.x = x1; return C.move(a.el, [C.at(a, x0, y), C.at(a, x1, y)], ms); };
  const start = -40, cross = innerWidth + 90, ms = Math.min(20000, ((cross + 40) / 70) * 1000);
  let meet = null;
  if (cast1[0] === "piper") {
    const p = marcher(X, "piper", start, y), v = marcher(X, "vik2", start, y), g = marcher(X, "girl", start, y);
    const lit = cell(ctx) > 3;
    holdTorch(X, g.a, lit);
    all.push([p.a, 0, p], [v.a, 46, v], [g.a, 90, g]);
    for (const [a] of all) { a.el.style.opacity = "1"; C.cycle(a, 0, 4, 520, 1); }
    C.cycle(g.a, poseIndex("hold0"), 2, 420, 1);
    await $(Promise.all(all.map(([a, back]) => walk(a, start - back + 90, cross + 90 - back, ms))));
    return;
  }
  if (cast1[0] === "ff") {
    diaryMark(X.D, "foot");
    const ff = dressed(X, "ff", start, 1, { pose: "c" });
    holdCoal(X, ff);
    holdBasket(X, ff);
    const gran = person(X, "gran", innerWidth * 0.7, -1, { pose: "out" });
    breathing(X, ff);
    const stopX = gran.x - 44;
    C.cycle(ff, poseIndex("c0"), 2, 360, 1);
    await $(walk(ff, start, stopX, ((stopX - start) / 75) * 1000));
    setPose(X, ff, "c", 1);
    setPose(X, gran, "out", -1);
    await $(C.wait(1500));
    hgDrop(ff, "coal");
    holdCoal(X, gran);
    await $(C.wait(2500));
    await $(Promise.all([vanish(X, ff), vanish(X, gran)]));
    return;
  }
  diaryMark(X.D, "v", (X.D.st.v || 0) + 1);
  if (cast1[0] === "neighbour") {
    const nb = dressed(X, "nbW", start, 1, { pose: "c" });
    hold(X, nb, "tin", T.tin, 9, 12);
    C.cycle(nb, poseIndex("c0"), 2, 360, 1);
    await $(walk(nb, start, cross, ms));
    return;
  }
  const bucket = cast1[0] === "granBroom";
  const gran = dressed(X, "gran", start + 44, 1, { pose: bucket ? "br0" : "c" }), girl = dressed(X, "girl", start, 1, { pose: bucket ? "lb" : "out" });
  if (bucket) { hold(X, gran, "broom", T.broom, 5, 10); holdBucket(X, girl); }
  C.cycle(gran, poseIndex(bucket ? "br0" : "c0"), 2, 420, 1);
  C.cycle(girl, poseIndex(bucket ? "lb0" : "b0"), 2, 420, 1);
  const near = bucket ? 56 : 30;
  gran.x = start + near;
  await $(Promise.all([walk(girl, start, cross, ms), walk(gran, start + near, cross + near, ms)]));
  void W; void run;
}

// ---- the sequence
const SCENE_FN = { asleep, home, sweep, ashes, newfire, ready, bells, foot, visit, pie, evening };
async function play(run, ctx) {
  if (!(await run.settle(1500))) return; // no new pass on the cards while a dialog is open
  const D = diaryOf(run, "hgDiary", { st: { n: {} } });
  const scene = planOf(ctx, D.st);
  const key = cellOf(ctx);
  diaryMark(D, "n", { ...D.st.n, [key]: ((D.st.n && D.st.n[key]) || 0) + 1 });
  const W = hgWeather(ctx);
  const cards = DECOR.forPass(run.owner);
  const out = scene === "collect" || scene === "light";
  const base = { run, ctx, W, D, look: LOOKS.of(ctx), indoors: LOOKS.of(ctx, { indoor: true }) };
  const stroll = () => castPass(run, { legs: null }, (C) => strollBy({ ...base, C, floor: innerHeight - 2 }));
  if (scene === "march") {
    const legs = legsOf(cards);
    if (!legs) return stroll();
    const c = legs[0].c;
    return castPass(run, { cards, legs }, (C) => march({ ...base, C, floor: c.top, narrow: c.width < 300 }, legs));
  }
  if (out) {
    const list = blankFirst(upperCards(cards, 200, 0.95), { w: 190, up: 60 });
    const c = list.find((k) => k.width >= 200 && k.room >= 50);
    if (!c) return stroll();
    const span = Math.min(c.width, 300), ox = c.left + Math.max(0, (c.width - span) / 2);
    return castPass(run, { cards, legs: [] }, (C) => (scene === "collect" ? collect : light)({ ...base, C, floor: c.top - (c.cap ? 2 : 0), ox, span }));
  }
  // in the house: the card as it is, else along the bottom of the screen
  const hearthNow = hearthOf(ctx, scene), low = W.hot && (hearthNow === "fire" || hearthNow === "old") ? "low" : hearthNow;
  // (on a visit the shortbread lies on a plate, to be pushed over)
  const food = foodOf(ctx, D.st).map((k) => (scene === "visit" && k === "short" ? "plate" : k));
  food.sort((a, b) => (a === "plate") - (b === "plate")); // the plate lies over the others
  const state = { look: houseLook(W, ctx.phase === "night" || ctx.phase === "dusk"), hearth: low, door: W.hot ? "open" : "shut", dust: dustOf(ctx, scene), food, noTable: false, dark: scene === "asleep", broom: scene !== "sweep" };
  const d = hgHouseOn(run, state);
  const card = d && cards.find((c) => c.el === run.hgHouse.el) || (d && DECOR.forDecor(run.owner).find((c) => c.el === run.hgHouse.el));
  if (!card) return stroll();
  const kind = card.width >= 300 ? "wide" : "narrow";
  const ox = card.left + houseLeft(card.width, HG_SIZE[kind].w);
  const X0 = { ...base, d, card, kind, narrow: kind === "narrow", S: SPOTS[kind], ox, floor: card.top - 2 };
  return castPass(run, { cards, legs: [] }, (C) => { const X = { ...X0, C }; if (scene !== "bells") tableLayer(X); return SCENE_FN[scene](X); });
}

defineSeason({
  id: "hogmanay-gb",
  name: "Hogmanay",
  since: "0.3.4",
  version: 3,
  cultures: ["uk"],
  date: DATE.fixed(12, 31, 1, 2),
  region: "Scotland",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play,
  art: {
    ...Object.fromEntries(["gran", "girl", "ff", "girlOut", "uncleOut", "steward"].map((n) => [n, hgArt(HG_MADE[n].rows)])),
    coal: hgArt([HG_COAL]), shortbread: hgArt([HG_SHORT]), bun: hgArt([HG_BUN]), bottle: hgArt([HG_BOTTLE]), torch: hgArt([HG_TORCH]), flame: hgArt(HG_FLAMES),
    castle: hgArt(HG_CASTLE), house: hgArt([hgHouse("narrow", hgLookH("dayDark"))]), cat: { frames: HG_CATS, pal: HG_CAT_PAL },
  },
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the house", id: "hg-house", min: 1 },
  },
  internals: { HG_POSES, HG_LOOKS, HG_MADE, HG_HEARTHS, HG_SIZE, sprites, sceneOf, planOf, hearthOf, dustOf, foodOf, dayOf, cellOf, hgWeather, houseLook, dressOf, TABLE },
});
