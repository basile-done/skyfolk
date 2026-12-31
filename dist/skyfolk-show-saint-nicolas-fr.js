// Skyfolk 0.3.6, show file "saint-nicolas-fr": built from src/seasons/saint-nicolas-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "saint-nicolas-fr";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankFirst, breath, byTop, cardLeg, castPass, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, fadeOut, firstBox, follow, fr, frameEl, frameHtml, grid, hl, imgHtml, lampsLit, lazyArt, line, nod, out, pen, puff, px, rise, setFrame, shown, smallHours, snowTop, steadyGlowHtml, sweat, wearFrame, windOf } = K;
{ // the show's own code
// saint-nicolas-fr: La Saint-Nicolas, 5 and 6 December (shoes, a carrot, oats and milk on a doorstep, the saint and his donkey by night, gingerbread and an orange in the morning, his round by day)
//
// The saint is drawn with dignity and is never the joke: a bishop's mitre with
// a plain gold band, a red cape, a crook, white gloves. Nobody with sticks goes
// with him. The hill, the baker's window, the doorstep, the verse, the mouse
// and the weather are the show's own. No umbrellas. Everything stands on one
// card; with none 200 px wide the two walk along the bottom of the screen.

const SN_PAL = {
  ...PAL,
  W: "#fbfbf8", i: "#d9dce6", G: "#9aa0b4", R: "#c62f2c", q: "#8f1f1f", Y: "#e8b93a", O: "#ee8a1e", z: "#3a3d4c",
  M: "#8b8d96", m: "#6b6d78", J: "#d9cfbd", j: "#b3a790", B: "#a4652c", h: "#e9b552", f: "#c58a2e", H: "#2f5878",
  S: "#5f7490", x: "#6c86b0", I: "#cfe6f6", L: "#ffd873", T: "#d8952b", E: "#3f7d52", U: "#3c6fb4", P: "#4a3a58",
  D: "#2f62a8", F: "#2f7d4f", Q: "#a8342c", c: "#e8dcc0", N: "#27314e", n: "#ffffff", V: "#7a4a2c", X: "#e8968a", u: "#c98e68",
};

// ---- drawing: sleeves, hands, legs
const limb = (g, col, x0, y0, x1, y1) => { for (const [dx, dy] of [[0, 0], [1, 0], [0, 1]]) line(g, x0 + dx, y0 + dy, x1 + dx, y1 + dy, col); };
const handOn = (g, x, y, c = "s") => { for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(g, x + dx, y + dy, c); };
const STRIDE = [[-2, 2], [0, 0], [2, -2], [0, 0]];

// ---- people: 30 x 34, the middle at column 15, feet on the bottom row, facing right
const PW = 30, PH = 34, PC = 15;
const BUILD = { girl: { torso: 7, legs: 5 }, boy: { torso: 5, legs: 4 }, mother: { torso: 10, legs: 7 }, baker: { torso: 10, legs: 7 } };
// name: [near hand, far hand, legs, drop, lean, face]
const PPOSE = {
  stand: ["down", "rest"], w0: ["down", "rest", 0], w1: ["down", "rest", 1], w2: ["down", "rest", 2], w3: ["down", "rest", 3],
  c0: ["chest", "chest2", 0], c1: ["chest", "chest2", 1], c2: ["chest", "chest2", 2], c3: ["chest", "chest2", 3], chest: ["chest", "chest2"],
  h0: ["fwd", "rest", 0], h1: ["fwd", "rest", 1], h2: ["fwd", "rest", 2], h3: ["fwd", "rest", 3], fwd: ["fwd", "rest"],
  low: ["low", "rest", -1, 4, 3], low2: ["low", "chest2", -1, 4, 3], lowc: ["low", "low2", -1, 4, 2],
  mouth: ["mouth", "rest", -1, 0, 0, "wow"], nose: ["mouth", "chest2"], look: ["face", "rest"], sip: ["mouth", "rest", -1, 0, -2, "sip"],
  wipe: ["wipeA", "rest", -1, 0, 0, "shut"], wipe2: ["wipeB", "rest", -1, 0, 0, "shut"],
  peer: ["fwd", "chest2", -1, 1, 3], wave: ["wave", "rest"], wave2: ["wave2", "rest"], up: ["up", "rest"], hip: ["hip", "rest"], palm: ["palm", "rest", -1, 0, 1],
  behind: ["back", "back2"], say: ["back", "back2", -1, 0, 0, "say"], smile: ["down", "rest", -1, 0, 2, "smile"], out: ["out", "rest"],
  bite: ["nibble", "rest", -1, 0, 0, "say"], serve: ["fwd", "chest2"], keep: ["down", "chest2"],
  pick: ["fwd", "low2", -1, 4, 2], sniff: ["fwd", "mouth"],
};
const PNAMES = Object.keys(PPOSE);
function handOf(kind, name, drop = 0, lean = 0) {
  const d = BUILD[kind], legTop = PH - d.legs, top = legTop - d.torso, sy = top + 1 + drop, head = top - 7 + drop;
  return {
    down: [PC + 3, sy + d.torso - 1], rest: [PC - 5, sy + d.torso - 1], chest: [PC + 6, sy + 3], chest2: [PC + 4, sy + 3], fwd: [PC + 8, sy + 3],
    low: [PC + 9, PH - 4], low2: [PC + 6, PH - 4], mouth: [PC + 5 + lean, sy - 3], face: [PC + 9, sy - 2], wipeA: [PC + 4, sy - 3], wipeB: [PC + 8, sy - 3], nibble: [PC + 7, sy - 5],
    wave: [PC + 8, head - 2], wave2: [PC + 11, head], up: [PC + 7, head - 5], hip: [PC + 1, sy + d.torso - 1], palm: [PC + 11, sy + 3],
    out: [PC + 10, sy + 1], back: [PC - 6, sy + d.torso - 3], back2: [PC - 6, sy + d.torso - 2],
  }[name];
}
// A baker is one man, in the window and at the door: round face, red cheek,
// a big brown moustache and the white cap. (x0, y0): the head's top left.
function bakerHead(g, x0, y0) {
  const [P, H] = pen(g);
  H(x0 + 1, x0 + 6, y0, "s"); for (let y = y0 + 1; y < y0 + 6; y++) H(x0, x0 + 7, y, "s"); H(x0 + 1, x0 + 6, y0 + 6, "s");
  H(x0, x0 + 1, y0 + 1, "a"); P(x0, y0 + 2, "a"); P(x0, y0 + 3, "a");
  P(x0 + 4, y0 + 2, "k"); P(x0 + 6, y0 + 2, "k"); H(x0 + 2, x0 + 3, y0 + 3, "X");
  H(x0 + 3, x0 + 7, y0 + 4, "V"); P(x0 + 2, y0 + 5, "V"); P(x0 + 3, y0 + 5, "V"); P(x0 + 7, y0 + 5, "V"); P(x0 + 8, y0 + 5, "V"); P(x0 + 5, y0 + 5, "d");
  H(x0 - 1, x0 + 8, y0 - 3, "W"); H(x0 - 1, x0 + 8, y0 - 2, "W"); H(x0 + 1, x0 + 6, y0 - 4, "W"); H(x0, x0 + 7, y0 - 1, "W"); H(x0, x0 + 7, y0, "i");
}
// The baker's belly: how far each row of his front stands out.
const BELLY = [0, 1, 2, 3, 4, 4, 4, 3, 2, 1];
// o: kind, coat (torso), skirt (colour under it), hem (rows of coat below the hips), hair, plait, cap, apron, short, hood, scarf, stache
function person(o, name) {
  const [near, far, leg = -1, drop = 0, lean = 0, face = ""] = PPOSE[name];
  const d = BUILD[o.kind], g = grid(PW, PH), [P, H, V] = pen(g), legTop = PH - d.legs, top = legTop - d.torso + drop, head = top - 7;
  const [a, b] = STRIDE[leg] || [0, 0], hip = legTop + drop, sy = top + 1, cx = PC + lean;
  [[PC - 3, a], [PC + 1, b]].forEach(([x, s], k) => {
    const n = PH - hip;
    for (let i = 0; i < n; i++) {
      const xx = x + Math.round((s * i) / Math.max(1, n - 1)), ch = i >= n - 1 ? "k" : i >= n - 2 && o.kind !== "baker" ? "s" : k ? o.skirt : "z";
      hl(g, xx, xx + 1 + (i === n - 1 ? 1 : 0), hip + i, ch);
    }
  });
  const arm = (hand, col, shoulder) => {
    const [hx, hy] = handOf(o.kind, hand, drop, lean);
    if (o.short) { const mx = Math.round((shoulder + hx) / 2), my = Math.round((sy + hy) / 2); limb(g, col, shoulder, sy, mx, my); limb(g, "s", mx, my, hx, hy); } else limb(g, col, shoulder, sy, hx, hy);
    handOn(g, hx, hy);
  };
  if (far !== "rest" && far !== "back2") arm(far, o.shade, cx + 2);
  else if (far === "rest") arm(far, o.shade, cx - 3);
  const wide = o.kind === "baker" ? 2 : 0;
  for (let y = top; y < hip + (o.hem || 0) && y < PH - 1; y++) {
    const flare = y >= hip ? 1 : 0, x = y < hip ? Math.round((lean * (hip - y)) / d.torso) : 0;
    const belly = o.kind === "baker" ? BELLY[Math.min(BELLY.length - 1, y - top)] : 0;
    H(PC - 4 - flare - wide + x, PC + 3 + flare + wide + x + belly, y, o.coat);
    P(PC - 4 - flare - wide + x, y, o.shade);
  }
  if (o.stripe) for (let y = top + 2; y < hip + (o.hem || 0) && y < PH - 1; y += 3) H(PC - 3 + Math.round(lean / 2), PC + 2 + Math.round(lean / 2), y, o.stripe);
  if (o.apron) { for (let y = top + 3; y < hip + 4; y++) H(PC - 2, PC + 5 + Math.max(0, BELLY[Math.min(BELLY.length - 1, y - top)] - 1), y, "W"); V(PC - 2, top + 3, hip + 3, "i"); line(g, PC - 1, top + 3, PC, top, "i"); }
  // the head: a round face with two eyes, a nose and a mouth
  const x0 = PC - 4 + lean + (face === "smile" ? 1 : 0), y0 = head + (face === "smile" ? 1 : 0);
  H(x0 + 1, x0 + 6, y0, "s"); for (let y = y0 + 1; y < y0 + 6; y++) H(x0, x0 + 7, y, "s"); H(x0 + 1, x0 + 6, y0 + 6, "s"); P(x0 + 8, y0 + 4, "s");
  H(x0 + 1, x0 + 6, y0, o.hair); H(x0, x0 + 5, y0 + 1, o.hair); V(x0, y0 + 1, y0 + 4, o.hair); V(x0 + 1, y0 + 1, y0 + 3, o.hair); P(x0 + 7, y0 + 1, o.hair);
  if (o.plait) for (let y = y0 + 3; y < top + 7; y++) { const s = y % 2; H(x0 - 2 + s, x0 - 1 + s, y, y === top + 5 ? "R" : o.hair); P(x0 - 2 + (1 - s), y, "a"); }
  if (o.bun) { H(x0 - 2, x0 - 1, y0 + 2, o.hair); H(x0 - 2, x0, y0 + 3, o.hair); }
  if (o.kind === "baker") { bakerHead(g, x0, y0); arm(near, o.shade, cx + 1); return out(g); }
  if (face === "shut" || face === "sip") { H(x0 + 3, x0 + 4, y0 + 3, "a"); H(x0 + 6, x0 + 7, y0 + 3, "a"); } else { P(x0 + 4, y0 + 3, "k"); P(x0 + 6, y0 + 3, "k"); }
  if (face === "say") { H(x0 + 4, x0 + 5, y0 + 5, "d"); H(x0 + 4, x0 + 5, y0 + 6, "d"); }
  else if (face === "wow") { P(x0 + 5, y0 + 5, "d"); P(x0 + 4, y0 + 2, "a"); P(x0 + 6, y0 + 2, "a"); }
  else if (face === "smile") { P(x0 + 2, y0 + 4, "k"); H(x0 + 3, x0 + 5, y0 + 5, "k"); P(x0 + 6, y0 + 4, "k"); }
  else H(x0 + 4, x0 + 5, y0 + 5, "a");
  if (o.stache) { H(x0 + 2, x0 + 7, y0 + 4, "n"); P(x0 + 2, y0 + 5, "n"); P(x0 + 7, y0 + 5, "n"); P(x0 + 1, y0 + 4, "G"); P(x0 + 8, y0 + 4, "G"); }
  if (o.cap) { H(x0, x0 + 7, y0, "W"); H(x0 - 1, x0 + 7, y0 - 1, "W"); H(x0 - 1, x0 + 8, y0 - 3, "W"); H(x0 - 1, x0 + 8, y0 - 2, "W"); H(x0 + 1, x0 + 6, y0 - 4, "W"); H(x0, x0 + 7, y0, "i"); }
  if (o.hood) { H(x0, x0 + 6, y0 - 1, o.coat); H(x0 - 1, x0 + 7, y0, o.coat); for (let y = y0 + 1; y < top + 1; y++) H(x0 - 1, x0 + 1, y, o.coat); H(x0 + 2, x0 + 6, y0 + 7, o.coat); }
  if (o.scarf) { H(x0 + 1, x0 + 7, y0 + 7, "R"); H(x0 + 2, x0 + 6, y0 + 8, "R"); V(x0 + 1, y0 + 8, y0 + 11, "R"); V(x0 + 2, y0 + 8, y0 + 11, "q"); }
  if (far === "back2") arm(far, o.shade, cx - 3);
  arm(near, o.shade, cx + 1);
  return out(g);
}
const KIN = {
  girl: { kind: "girl", hair: "b", plait: true, night: { coat: "I", shade: "x", skirt: "I", hem: 3, stripe: "x" }, day: { coat: "E", shade: "z", skirt: "q", hem: 1, stripe: "c" } },
  boy: { kind: "boy", hair: "T", night: { coat: "c", shade: "j", skirt: "c", hem: 2, stripe: "j" }, day: { coat: "U", shade: "H", skirt: "V", hem: 0, stripe: "c" } },
  mother: { kind: "mother", hair: "a", bun: true, day: { coat: "E", shade: "F", skirt: "E", hem: 4 } },
  baker: { kind: "baker", hair: "a", cap: true, apron: true, day: { coat: "W", shade: "i", skirt: "z", hem: 0 } },
};
// A person's sheet: who, night shirt or day clothes, then h hood, s short (heat), f scarf, m moustache.
const sheetName = (who, night, flags = "") => `${who}${night ? "Night" : ""}${flags ? `_${flags}` : ""}`;
function sheetOpts(who, night, flags) {
  const k = KIN[who], clothes = k[night && k.night ? "night" : "day"];
  return { ...k, ...clothes, hem: flags.includes("s") ? 0 : clothes.hem, short: flags.includes("s"), hood: flags.includes("h"), scarf: flags.includes("f"), stache: flags.includes("m") };
}
const PEOPLE = {};
for (const who of Object.keys(KIN)) for (const night of who === "girl" || who === "boy" ? [true, false] : [false]) for (const flags of ["", "h", "s", "f", "hf"].concat(who === "boy" ? ["m", "hm", "sm", "fm", "hfm"] : [])) {
  const o = sheetOpts(who, night, flags);
  PEOPLE[sheetName(who, night, flags)] = PNAMES.map((n) => person(o, n));
}

// ---- the saint: 46 x 40, the middle at column 22, facing right
const SW = 46, SC = 22;
// name: { a: the near hand, legs, drop, lean, crook: "walk"|"none"|"knockA"|"knockB", shut }
const SPOSE = {
  stand: {}, w0: { legs: 0 }, w1: { legs: 1 }, w2: { legs: 2 }, w3: { legs: 3 },
  n0: { legs: 0, a: "neck" }, n1: { legs: 1, a: "neck" }, n2: { legs: 2, a: "neck" }, n3: { legs: 3, a: "neck" }, neck: { a: "neck" },
  knockA: { crook: "knockA" }, knockB: { crook: "knockB" }, bow: { drop: 5, lean: 7, shut: true }, nod: { drop: 7, lean: 9, shut: true }, bend: { drop: 5, lean: 6 },
  reach: { a: "fwd" }, chest: { a: "chest", crook: "none" }, hold: { a: "fwd", crook: "none" }, take: { a: "bag2", crook: "none" },
  stoop: { a: "low", drop: 8, lean: 6, crook: "none" }, offer: { a: "offer", drop: 6, lean: 4 }, lift: { a: "fwd", drop: 3, lean: 3, crook: "none" },
  drink: { a: "face", lean: -1, shut: true, crook: "none" }, tap: { a: "tapLow", drop: 8, lean: 6, crook: "none", finger: true, back: true }, tapUp: { a: "tapUp", drop: 8, lean: 6, crook: "none", finger: true, back: true },
  give: { a: "out" },
  m0: { legs: 0, a: "chest", crook: "none" }, m1: { legs: 1, a: "chest", crook: "none" }, m2: { legs: 2, a: "chest", crook: "none" }, m3: { legs: 3, a: "chest", crook: "none" },
};
const SNAMES = Object.keys(SPOSE);
function saintHand(name, drop = 0, lean = 0) {
  return { down: [SC + 3, 29], neck: [SC + 19, 25], bag: [SC - 8, 26], bag2: [SC + 7, 26], chest: [SC + 7, 24], fwd: [SC + 11, 24], low: [SC + 13, 34], face: [SC + 6 + lean, 17 + drop], out: [SC + 12, 25], mitre: [SC + 5 + lean, 7 + drop], offer: [SC + 12, 32], tapUp: [SC + 15, 22], tapLow: [SC + 15, 27] }[name];
}
// cloak: dry, wind (blown behind him), windF (blown before him), wet (a hood),
// storm (before him, over the donkey's neck), stormB (behind); scarf; fog (a
// lantern on the crook); holds: "" the crook, "B" the bag, "E" nothing.
function saint(cloak, scarf, name, fog, holds = "") {
  const P0 = SPOSE[name], { a = "down", legs = -1, drop = 0, lean = 0, shut, finger } = P0, crook = holds ? "none" : P0.crook || "walk";
  const g = grid(SW, 40), [P, H, V] = pen(g), sh = 19 + drop, cx = SC + lean;
  const windy = cloak.startsWith("wind"), storm = cloak.startsWith("storm"), fore = cloak === "windF" || cloak === "storm", blown = windy || storm, hooded = cloak === "wet" || storm;
  const step = legs === 0 ? 1 : legs === 2 ? -1 : 0, lx = (y) => Math.round((lean * Math.max(0, 33 - y)) / 14);
  // the cape, from his shoulders: hanging behind him, or blown to one side
  for (let y = sh - 1; y <= (blown ? 33 : 37); y++) {
    const k = Math.max(0, (y - sh) / (37 - sh)), far = (blown ? Math.round(6 + 11 * k) : Math.round(6 + 3 * k)) + (blown && y % 4 < 2 ? 1 : 0);
    if (fore) { H(SC + lx(y), SC + far + lx(y), y, "R"); P(SC + far + lx(y), y, "Y"); P(SC + far - 1 + lx(y), y, "q"); H(SC - 6 + lx(y), SC + lx(y), y, "R"); }
    else { H(SC - far + lx(y), SC + lx(y), y, "R"); P(SC - far + lx(y), y, "Y"); P(SC - far + 1 + lx(y), y, "q"); }
  }
  // shoes, then the white robe
  H(SC - 3 + step, SC - 1 + step, 39, "V"); H(SC + 2 - step, SC + 4 - step, 39, "V");
  for (let y = sh; y <= 38; y++) {
    const w = y > 33 ? 1 : 0, x = lx(y);
    H(SC - 4 - w + x, SC + 4 + w + x, y, "W"); P(SC - 4 - w + x, y, "i"); P(SC - 1 + x, y, y > sh + 6 ? "i" : "W");
  }
  H(SC - 5, SC + 5, 38, "i");
  // the cape's front edges over the shoulders, edged with gold
  for (let y = sh; y <= 35; y++) { const x = lx(y); H(SC - 5 + x, SC - 3 + x, y, "R"); P(SC - 2 + x, y, "Y"); if (y < sh + 8) { P(SC + 4 + x, y, "R"); P(SC + 3 + x, y, "Y"); } }
  H(SC - 4 + lx(sh), SC + 4 + lx(sh), sh - 1, "R");
  // head, mitre, beard
  const hx = cx - 3, hy = 11 + drop;
  if (hooded) { for (let y = hy - 5; y <= sh; y++) { const l = hx - 4 + (y < hy - 2 ? 2 : y < hy ? 1 : 0); H(l, hx + 1, y, "R"); P(l, y, "q"); P(l + 1, y, "q"); } H(hx + 1, hx + 8, hy - 1, "R"); }
  for (let y = hy; y <= hy + 6; y++) H(hx, hx + 7, y, "s");
  P(hx + 8, hy + 3, "s"); P(hx + 8, hy + 4, "s");
  H(hx, hx + 1, hy + 1, "W"); V(hx - 1, hy + 1, hy + 7, "W"); V(hx, hy + 2, hy + 7, "W");
  H(hx + 3, hx + 4, hy + 1, "W"); H(hx + 6, hx + 7, hy + 1, "W");
  if (shut) { H(hx + 3, hx + 4, hy + 2, "a"); H(hx + 6, hx + 7, hy + 2, "a"); } else { P(hx + 4, hy + 2, "k"); P(hx + 6, hy + 2, "k"); }
  H(hx + 2, hx + 8, hy + 5, "W"); H(hx + 4, hx + 5, hy + 6, "d");
  [[1, 3], [0, 8], [0, 8], [0, 8], [1, 8], [1, 7], [2, 7], [3, 6], [4, 5]].forEach(([l, r], i) => {
    const y = hy + 4 + i, s = blown ? Math.round(i * 1.4) * (fore ? 1 : -1) : 0;
    if (i < 2) { H(hx + l, hx + 2, y, "W"); if (i === 1) H(hx + 3, hx + 8, y + 1, "W"); return; }
    H(hx + l + s, hx + r + s, y, "W"); P(hx + l + s, y, "i"); P(hx + 3 + s, y, "i");
  });
  for (const [dy, l, r] of [[-7, 3, 4], [-6, 2, 5], [-5, 1, 6], [-4, 0, 7], [-3, 0, 7], [-2, 0, 7]]) { H(hx + l, hx + r, hy + dy, "W"); P(hx + l, hy + dy, "i"); }
  H(hx, hx + 7, hy - 1, "Y");
  if (hooded) V(hx - 1, hy - 5, hy - 1, "R");
  if (scarf) { H(hx - 2, hx + 2, sh - 1, "E"); H(hx - 2, hx + 2, sh, "E"); H(hx - 3, hx - 1, sh + 1, "E"); for (let y = sh + 2; y <= sh + 9; y++) H(hx - 3, hx - 2, y, y % 3 ? "E" : "F"); H(hx - 3, hx - 2, sh + 10, "W"); }
  // the crook, in the far hand
  if (crook !== "none") {
    const knock = crook !== "walk", sx = knock ? 0 : SC + 13 + (legs === 0 ? 2 : legs === 2 ? -1 : 0), lift = legs === 1 || legs === 3 ? 2 : 0;
    const hand = knock ? [SC + 9, 24] : [sx - 1, a === "neck" ? 19 : 24];
    limb(g, "q", cx + 2, sh + 1, hand[0], hand[1]);
    if (knock) {
      const tip = crook === "knockB" ? [SC + 22, 16] : [SC + 15, 9];
      line(g, SC + 4, 32, tip[0], tip[1], "Y");
      [[1, -1], [2, 0], [2, 1], [1, 2]].forEach(([dx, dy]) => P(tip[0] + dx, tip[1] + dy - 1, "Y"));
      if (crook === "knockB") for (const [dx, dy] of [[3, -5], [4, -5], [4, -1], [5, -1], [3, 4], [4, 5]]) P(Math.min(SW - 2, tip[0] + dx - 3), tip[1] + dy, "y");
    } else {
      V(sx, 5 - lift + Math.min(drop, 3), 39 - lift, "Y");
      for (const [dx, dy] of [[1, -1], [2, -1], [3, 0], [3, 1], [3, 2], [2, 3], [1, 2]]) P(sx + dx, 5 - lift + Math.min(drop, 3) + dy, "Y");
      if (fog) { const ly = 11 - lift + Math.min(drop, 3); V(sx + 3, ly - 3, ly - 2, "k"); H(sx + 2, sx + 4, ly - 1, "k"); for (let y = ly; y <= ly + 2; y++) H(sx + 2, sx + 4, y, "L"); H(sx + 2, sx + 4, ly + 3, "k"); }
    }
    handOn(g, hand[0] - 1, hand[1], "n"); P(hand[0] - 2, hand[1] + 1, "G");
  }
  // the bag, held by its handle in the far hand
  if (holds === "B") {
    // (behind him when he reaches for the glass, so it does not hide it)
    const bx = P0.back ? SC - 11 + lean : SC + 8 + lean, by = 22 + drop;
    limb(g, "q", cx + 2, sh + 1, bx, by);
    H(bx - 2, bx + 2, by + 1, "a"); P(bx - 3, by + 2, "a"); P(bx + 3, by + 2, "a");
    for (let y = by + 3; y <= Math.min(39, by + 10); y++) for (let x = bx - 4; x <= bx + 4; x++) P(x, y, y === by + 3 ? "a" : (x + (y >> 1)) % 3 === 0 ? "V" : y % 2 ? "f" : "h");
    handOn(g, bx, by, "n"); P(bx, by + 2, "G");
  }
  // the near arm and its white glove
  const hand = windy && a === "down" ? "mitre" : a;
  const [gx, gy] = saintHand(hand, drop, lean);
  const elbow = hand === "mitre" ? [cx + 11, sh - 2] : null;
  if (elbow) for (let y = gy - 1; y <= gy + 2; y++) H(gx - 1, gx + 2, y, "z");
  if (elbow) { limb(g, "q", cx - 2, sh + 2, elbow[0], elbow[1]); limb(g, "R", elbow[0], elbow[1], gx, gy + 1); }
  else { limb(g, "q", cx - 2, sh + 1, gx, gy); limb(g, "R", cx - 2, sh + 2, gx - 1, gy + 1); }
  handOn(g, gx, gy, "n"); P(gx, gy + 2, "G"); P(gx + 1, gy + 2, "G");
  if (finger) { V(gx + 1, gy + 2, gy + 4, "n"); V(gx + 2, gy + 2, gy + 4, "G"); }
  return out(g);
}
const SAINT = {}, sheetSaint = (cloak, scarf, fog, holds = "") => `saint_${cloak}_${scarf ? "F" : ""}${fog ? "G" : ""}${holds}`;
const CLOAKS = ["dry", "wind", "windF", "wet", "storm", "stormB"];
for (const c of CLOAKS) for (const f of [false, true]) for (const h of ["", "B", "E"]) SAINT[sheetSaint(c, f, false, h)] = SNAMES.map((n) => saint(c, f, n, false, h));
for (const f of [false, true]) for (const h of ["", "B", "E"]) SAINT[sheetSaint("dry", f, true, h)] = SNAMES.map((n) => saint("dry", f, n, true, h));
// Fog: the mitre alone comes out of the grey first.
SAINT.saintMitre = SNAMES.map((n) => saint("dry", false, n).map((r, y) => (y <= 11 ? r : r.replace(/./g, "."))));
// Which way his cape blows on the screen stays the same through a scene: a
// wind to the right, a storm to the left. d: the way he faces.
const cloakOf = (P, d) => (P.fog ? "dry" : P.storm ? (d < 0 ? "storm" : "stormB") : P.cloak === "wind" ? (d < 0 ? "wind" : "windF") : P.cloak);

// ---- the donkey: 50 x 34, the middle at column 24, facing right
const DW = 50, DC = 24;
const HEADS = { up: [36, 10, 44, 16], mid: [39, 16, 46, 22], down: [39, 22, 44, 30] };
// name: [head, legs, ears]
const DPOSE = { stand: ["up"], w0: ["up", 0], w1: ["up", 1], w2: ["up", 2], w3: ["up", 3], mid: ["mid"], down: ["down"], chew: ["mid", -1, 1], chew2: ["down"], ears: ["up", -1, 1], ears2: ["up", -1, 2] };
const DNAMES = Object.keys(DPOSE);
function donkey(name, { bags = true, cloth = false } = {}) {
  const [headAt, leg = -1, ears = 0] = DPOSE[name];
  const g = grid(DW, 34), [P, H, V] = pen(g);
  const [a, b] = STRIDE[leg] || [0, 0];
  if (bags) { for (let y = 11; y <= 15; y++) H(16, 25, y, (y % 2) ? "f" : "V"); H(15, 26, 11, "a"); }
  V(8, 17, 22, "M"); V(7, 20, 26, "m"); H(6, 8, 27, "z"); H(6, 7, 28, "z");
  [[14, b, "m"], [30, a, "m"], [11, a, "M"], [33, b, "M"]].forEach(([x, s, c]) => {
    for (let y = 24; y <= 33; y++) { const xx = x + Math.round((s * (y - 24)) / 9); H(xx, xx + 2, y, y >= 32 ? "k" : c); }
  });
  H(12, 33, 15, "M"); for (let y = 16; y <= 24; y++) H(9, 36, y, "M"); H(11, 34, 25, "M"); H(15, 30, 26, "i");
  const [px0, py0, mx, my] = HEADS[headAt];
  const n = 12;
  for (let i = 0; i <= n; i++) { const k = i / n, x = Math.round(31 + (px0 - 31) * k), y = Math.round(19 + (py0 + 2 - 19) * k), w = Math.round(9 - 3 * k); for (let j = 0; j < 2; j++) H(x - (w >> 1), x - (w >> 1) + w - 1, y + j, "M"); P(x - (w >> 1), y, "z"); }
  for (let i = 0; i <= 10; i++) { const k = i / 10, x = Math.round(px0 + (mx - px0) * k), y = Math.round(py0 + (my - py0) * k), c = k > 0.62 ? "J" : "M"; for (let j = 0; j < 4; j++) H(x - 2, x + 2, y + j - 1, c); }
  H(mx - 1, mx, my + 1, "m");
  P(px0 + 2, py0 + 1, "k"); P(px0 + 2, py0, "J");
  line(g, px0, py0 + 1, mx - 2, my + 1, "q"); line(g, mx - 2, my - 1, mx - 2, my + 2, "q");
  const ear = (x, dx, dy, c) => { for (const off of [0, 1]) line(g, x + off, py0 - 1, x + off + dx, py0 - 1 + dy, c); P(x + dx, py0 - 1 + dy, "z"); };
  const E = ears === 1 ? [[-7, -3], [3, -8]] : ears === 2 ? [[-2, -9], [7, -4]] : [[-3, -8], [1, -9]];
  ear(px0 - 1, E[0][0], E[0][1], "m"); ear(px0 + 2, E[1][0], E[1][1], "M");
  if (bags) {
    line(g, 16, 16, 27, 16, "a");
    for (let y = 17; y <= 27; y++) { const s = y > 25 ? 1 : 0; for (let x = 15 + s; x <= 27 - s; x++) P(x, y, (x + (y >> 1)) % 3 === 0 ? "V" : y % 2 ? "f" : "h"); }
    H(15, 27, 17, "a"); H(15, 27, 19, "a");
  }
  if (cloth) {
    // a waxed cloth thrown over both bags: rounded on top, hanging in folds
    [[18, 24], [16, 26], [15, 27], [14, 28], [14, 28], [13, 29], [13, 29], [13, 29], [13, 29], [12, 30], [12, 30], [12, 30], [12, 30], [12, 30], [12, 30], [12, 30], [12, 30]].forEach(([l, r], i) => { H(l, r, 11 + i, "S"); P(l, 11 + i, "N"); P(r, 11 + i, "N"); if (i < 3) H(l + 1, r - 1, 11 + i, "x"); });
    for (const x of [17, 23]) V(x, 16, 28, "H");
    for (let x = 13; x < 30; x += 4) H(x, x + 1, 28, "S");
  }
  return out(g);
}
const donkeyName = (bags, cloth) => `donkey${bags ? "" : "Bare"}${cloth ? "Wet" : ""}`;
const DONKEY = {};
for (const bags of [true, false]) for (const cloth of [false, true]) DONKEY[donkeyName(bags, cloth)] = DNAMES.map((n) => donkey(n, { bags, cloth }));
DONKEY.donkeyEars = DNAMES.map((n) => donkey(n).map((r, y) => (y <= 9 ? r : r.replace(/./g, "."))));

// ---- things
const rowsOf = (w, h, draw) => { const g = grid(w, h); draw(g, ...pen(g)); return out(g); };
const BIG_SHOES = [".aaa.....aaa....", ".aba.....aba....", ".abbaaa..abbaaa.", "abbbbbba.abbbbba", "kkkkkkkk.kkkkkkk"];
const SMALL_SHOES = ["qq...qq...", "qRq..qRq..", "qRRqqqRRqq", "kkkkkkkkkk"];
// A carrot a hand long, its leaves up or down; chewed it gets shorter.
const carrotRows = (len, down) => [down ? "" : "e", "e" + (down ? "e" : ".") + "O".repeat(len - 1), "ee" + "O".repeat(len), (down ? "e." : ".e") + "O".repeat(Math.max(0, len - 2))].map((r) => r.padEnd(7, "."));
const CARROT = [5, 4, 3].flatMap((len) => [carrotRows(len, false), carrotRows(len, true)]);
const STUMP = [carrotRows(2, false)];
const CAPPED = CARROT.map((f) => f.map((r, y) => (y === 1 ? r.replace(/O/g, "n") : r)));
const OATS = [["...TT....", "..TYYT...", ".YTYYTYT.", "UUUUUUUUU", ".UUUUUUU.", "..HHHHH.."], [".........", ".........", "..TYTY...", "UUUUUUUUU", ".UUUUUUU.", "..HHHHH.."]];
const GLASS = [
  ["I...I", "GnnnG", "GnnnG", "GnnnG", "GnnnG", "GnnnG", "GGGGG"], // milk
  ["I...I", "G...G", "G...G", "GnnnG", "GnnnG", "GnnnG", "GGGGG"], // a sip gone
  ["GGGGG", "GIIIG", "GI.IG", "G...G", "G...G", "G...G", "I...I"], // empty, upside down
  ["I...I", "GxxxG", "GIIIG", "GnnnG", "GnnnG", "GnnnG", "GGGGG"], // a skin of ice
];
// The gingerbread bishop: mitre, eyes, the smile in white icing on the bare
// brown face, a short beard under it, a crook.
const ginger = (smile) => rowsOf(9, 12, (g, P, H, V) => {
  P(4, 0, "B"); P(3, 0, "B"); P(5, 0, "B"); P(4, 0, "n"); H(2, 6, 1, "B"); P(4, 1, "n"); H(2, 6, 2, "n"); // mitre
  for (let y = 3; y <= 6; y++) H(1, 7, y, "B");
  P(3, 3, "k"); P(5, 3, "k");
  if (smile) { P(2, 4, "n"); H(3, 5, 5, "n"); P(6, 4, "n"); }
  H(3, 5, 7, "n"); H(1, 7, 8, "B"); P(4, 8, "n"); // the short beard
  H(2, 6, 9, "B"); for (const y of [10, 11]) { H(2, 3, y, "B"); H(5, 6, y, "B"); }
  V(8, 3, 10, "n"); P(7, 2, "n");
});
const ORANGE = [[".ee..", "OOOO.", "OOnOO", "OOOOO", ".OOO."]].map((r) => r)[0];
// A brioche man a hand high, raisin eyes; the bitten one lacks a foot.
const BRIOCHE = [
  [".hhh.", "hkhkh", ".hhh.", "hhhhh", ".hhh.", ".h.h.", ".f.f."],
  [".hhh.", "hkhkh", ".hhh.", "hhhhh", ".hhh.", "...h.", "...f."],
];
// The tray with three, two or one of them left.
const TRAY = [3, 2, 1].map((n) => rowsOf(26, 10, (g, P) => {
  for (const x of [2, 11, 19].slice(0, n)) BRIOCHE[0].forEach((row, r) => [...row].forEach((c, k) => { if (c !== ".") P(x + k, r + 1, c); }));
  for (let x = 0; x < 26; x++) { P(x, 8, "J"); P(x, 9, "V"); }
}));
const PEEL = [["..OOOO...", ".OccccO..", "Oc....cO.", "Oc..OO.Oc", ".O...OOc.", "..OOOO..."]];
const CRUMB = [["BB", "Bn"]];
const MOUSE = [
  ["...........", "...........", "........MM.", ".......MMMM", "...MMMMMkMM", "q.MMMMMMMM.", ".qqM..M.M.."],
  ["....MM.....", "...MMMM....", "...MkMMM...", "....MMM....", "...MJJMs...", "..MMJJM....", "qqMM.MM...."],
];
const PRINT = [[".VV.", "V..V"]], DOT = [[".zzz.", "z...z", ".zzz."]];
const LEANCROOK = [rowsOf(9, 35, (g, P) => { line(g, 1, 34, 4, 2, "Y"); for (const [x, y] of [[5, 1], [6, 1], [7, 2], [7, 3], [7, 4], [6, 5], [5, 4]]) P(x, y, "Y"); })];
const PUFF = [[".xxx.", "xnnnx", ".xxx."]];
const CONE = [["ii....", "WWWi..", "WWWWWn", "WWWi..", "ii...."]];
const NOSEFOG = [["..II..", "IInnII", ".IIII."]];
const LANTERN = [["kkk", "kLk", "kLk", "kkk"]];
const BUCKET = [["x.......x", "IIIIIIIII", "SSSSSSSSS", "VVVVVVVVV", ".SSSSSSS.", ".SSSSSSS.", ".zzzzzzz."]];
const CLOTHCAP = [["nnnnn", ".nnn."]];
// A child at the small window: head, neck and shoulders behind the pane, the
// chin on two hands on the sill; frame 1 yawns, eyes shut.
const windowHead = (hair, plait, shirt, yawn) => rowsOf(10, 11, (g, P, H, V) => {
  H(3, 6, 0, hair); H(2, 7, 1, hair);
  for (let y = 2; y <= 7; y++) H(y === 7 ? 3 : 2, y === 7 ? 6 : 7, y, "s");
  H(2, 4, 2, hair); V(2, 3, 4, hair); if (plait) { V(1, 2, 6, hair); }
  if (yawn) { H(3, 4, 4, "a"); H(6, 7, 4, "a"); H(4, 5, 5, "d"); H(4, 5, 6, "d"); }
  else { P(4, 4, "k"); P(6, 4, "k"); H(4, 5, 6, "a"); }
  // shoulders behind him, the neck between two hands on the sill
  for (let y = 7; y <= 10; y++) { const w = y === 7 ? 1 : 2; H(2 - w, 2, y, shirt); H(7, 7 + w, y, shirt); }
  H(3, 6, 8, "u"); H(4, 5, 9, "u"); H(4, 5, 10, shirt);
  for (const x of [1, 6]) { H(x, x + 2, 9, "s"); H(x, x + 2, 10, "s"); P(x + 1, 10, "u"); }
  if (yawn) { handOn(g, 6, 6); P(7, 8, "s"); }
});
// The bars of the small window, drawn over the two of them.
const BARS = [rowsOf(22, 17, (g, P, H, V) => { V(10, 0, 16, "V"); V(11, 0, 16, "V"); H(0, 21, 3, "V"); })];
// The baker behind his pane, waist up: 30 x 24. 0 idle, 1 a bishop at his chest, 2 reaching down to the shelf, 3 icing one held up.
const BHAND = [[21, 20], [20, 14], [22, 17], [23, 19]];
const bakerHalf = (f, scarf) => rowsOf(30, 24, (g, P, H, V) => {
  for (let y = 12; y <= 23; y++) H(6, 17 + BELLY[Math.min(9, y - 12)] + (y > 21 ? 1 : 0), y, "W");
  V(13, 13, 23, "i");
  bakerHead(g, 9, 5);
  if (scarf) H(9, 17, 12, "R");
  const [hx, hy] = BHAND[f];
  limb(g, "i", 17, 14, hx, hy); handOn(g, hx, hy);
  if (f === 3) { limb(g, "i", 8, 15, 13, 13); handOn(g, 13, 12); } else { limb(g, "i", 7, 14, 7, 21); handOn(g, 7, 21); }
});

// ---- the road: the saint with his lantern and the donkey, no bigger than a hand
const TINY = [0, 1].map((f) => rowsOf(20, 11, (g, P, H, V) => {
  // the donkey, behind (left), the saint ahead with a lantern
  H(1, 6, 6, "M"); H(1, 6, 7, "M"); H(5, 7, 4, "M"); H(6, 8, 5, "M"); P(5, 2, "M"); P(5, 3, "M"); P(7, 2, "M"); P(7, 3, "M"); H(2, 4, 5, "h");
  V(1 + f, 8, 10, "m"); V(3 - f, 8, 10, "m"); V(5 + f, 8, 10, "m"); V(6 - f, 8, 10, "m");
  P(13, 0, "W"); H(12, 14, 1, "W"); H(12, 14, 2, "Y"); H(12, 14, 3, "s"); H(12, 14, 4, "W");
  for (let y = 5; y <= 10; y++) H(11, 14, y, y < 6 ? "W" : "R"); V(13, 5, 10, "W");
  V(16, 3, 10, "Y"); P(17, 3, "Y"); P(17, 6, "k"); H(16 + 1, 18, 7, "L"); H(17, 18, 8, "L");
}));
const HILL_W = 100;
const hillY = (x) => Math.round(30 - 20 * Math.sin(Math.PI * Math.min(1, Math.max(0, x / (HILL_W - 1)))));
const HILL = [rowsOf(HILL_W, 32, (g, P, H, V) => { for (let x = 0; x < HILL_W; x++) { const y = hillY(x); V(x, y, 31, "N"); P(x, y, "H"); } for (let x = 9; x < HILL_W - 8; x += 13) V(x, Math.min(29, hillY(x) + 7 + (x % 3)), 31, "z"); })];
const STARS = [rowsOf(HILL_W, 24, (g, P) => { for (const [x, y, big] of [[8, 14, 0], [19, 5, 1], [31, 11, 0], [47, 3, 0], [58, 8, 1], [71, 2, 0], [83, 12, 1], [93, 6, 0]]) { P(x, y, "L"); if (big) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) P(x + dx, y + dy, "L"); } })];

// ---- the house: door, window, a roof edge; 60 x 50, the door's middle at column 40
const HW = 60, HH = 50, DOORX = 40, DOORS = ["D", "F", "Q"];
const houseFrame = (colour, open, porch, snow) => rowsOf(HW, HH, (g, P, H, V) => {
  for (let y = 8; y < HH; y++) H(2, HW - 3, y, "J");
  for (let y = 14; y < HH; y += 6) for (let x = 4 + (y % 12 ? 5 : 0); x < HW - 6; x += 12) H(x, x + 1, y, "j");
  for (let y = 0; y < 9; y++) H(Math.max(0, 6 - y), Math.min(HW - 1, HW - 7 + y), y, y % 3 === 2 ? "q" : "R");
  if (snow) { H(6, HW - 7, 0, "n"); H(5, HW - 6, 1, "n"); H(0, HW - 1, 8, "n"); }
  // the window
  for (let y = 20; y <= 40; y++) H(2, 28, y, "V");
  for (let y = 22; y <= 38; y++) H(4, 26, y, "L");
  H(1, 29, 39, snow ? "n" : "j"); H(1, 29, 40, "j");
  // the door
  for (let y = 18; y < HH; y++) H(DOORX - 10, DOORX + 9, y, "V");
  for (let y = 20; y < HH; y++) H(DOORX - 8, DOORX + 7, y, open ? "L" : DOORS[colour]);
  if (open) { V(DOORX - 8, 20, HH - 1, DOORS[colour]); V(DOORX - 7, 20, HH - 1, DOORS[colour]); }
  else { for (const x of [DOORX - 4, DOORX + 3]) V(x, 23, HH - 6, "k"); V(DOORX, 20, HH - 1, "z"); H(DOORX + 4, DOORX + 5, 35, "y"); }
  if (porch) { H(DOORX - 17, HW - 1, 15, "a"); H(DOORX - 18, HW - 1, 16, "V"); H(DOORX - 18, HW - 1, 17, "a"); V(DOORX - 16, 18, HH - 1, "a"); V(HW - 2, 18, HH - 1, "a"); if (snow) H(DOORX - 17, HW - 1, 14, "n"); }
});
const houseAt = (colour, open, porch, snow) => colour * 8 + open * 4 + porch * 2 + snow;
// The step; in snow a white bed with a shaded edge lies on it.
const STEP = [false, true].map((snow) => rowsOf(52, 5, (g, P, H) => {
  if (snow) { for (let x = 0; x < 52; x++) { const lump = x % 9 < 5; P(x, 0, lump ? "G" : "."); P(x, 1, lump ? "n" : "G"); } H(0, 51, 2, "n"); H(0, 51, 3, "I"); H(1, 50, 4, "S"); }
  else { H(4, 47, 2, "c"); H(4, 47, 3, "j"); H(5, 46, 4, "m"); }
}));
const LAMP = [["..k..", "..k..", ".kkk.", "kLLLk", "kLnLk", "kLLLk", ".kkk."]];
// The bakery: a lit window with a shelf, a door; 82 x 50.
const bakeryFrame = (open, snow) => rowsOf(82, 50, (g, P, H, V) => {
  for (let y = 8; y < 50; y++) H(1, 80, y, "c");
  for (let y = 12; y < 50; y += 5) for (let x = (y % 10 ? 3 : 8); x < 78; x += 11) H(x, x + 2, y, "j");
  for (let y = 2; y < 9; y++) H(0, 81, y, y % 3 === 1 ? "q" : "R");
  if (snow) { H(0, 81, 1, "n"); H(0, 81, 2, "n"); }
  for (let y = 11; y <= 47; y++) H(2, 56, y, "V");
  for (let y = 13; y <= 45; y++) H(4, 54, y, "L");
  H(4, 54, 36, "a"); H(4, 54, 37, "V"); H(1, 57, 48, snow ? "n" : "j");
  for (let y = 17; y < 50; y++) H(61, 77, y, "V");
  for (let y = 19; y < 50; y++) H(63, 75, y, open ? "L" : "a");
  if (!open) { H(66, 72, 23, "L"); H(66, 72, 24, "L"); H(72, 73, 35, "y"); } else V(63, 19, 49, "a");
});

const flatArt = (frames, o) => ({ frames, pal: SN_PAL, ...o });
const bare = (frames, o) => flatArt(frames, { ring: false, ...o });
const overSnow = (frames, o) => bare(snowTop(frames, o));
const ART = {
  ...Object.fromEntries(Object.entries({ ...PEOPLE, ...SAINT, ...DONKEY }).map(([n, f]) => [n, flatArt(f)])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([n, f]) => [`${n}Snow`, overSnow(f, { rel: true, maxRow: 8 })])),
  ...Object.fromEntries(Object.entries(SAINT).filter(([n]) => !/[BE]$/.test(n)).map(([n, f]) => [`${n}Snow`, overSnow(f, { rel: true, maxRow: 8, skip: "Y" })])),
  ...Object.fromEntries(Object.entries(DONKEY).map(([n, f]) => [`${n}Snow`, overSnow(f, { maxRow: 17, skip: "kqz" })])),
  bigShoes: flatArt([BIG_SHOES]), smallShoes: flatArt([SMALL_SHOES]), carrot: flatArt(CARROT), stump: flatArt(STUMP), cappedCarrot: flatArt(CAPPED), windowBars: bare(BARS),
  oats: flatArt(OATS), glass: flatArt(GLASS), ginger: flatArt([ginger(true)]), gingerPlain: flatArt([ginger(false)]), orange: flatArt([ORANGE]),
  brioche: flatArt(BRIOCHE), tray: flatArt(TRAY), peel: flatArt(PEEL), crumb: flatArt(CRUMB), mouse: flatArt(MOUSE), print: bare(PRINT), dot: bare(DOT),
  crook: flatArt(LEANCROOK), puff: bare(PUFF), cone: flatArt(CONE), nosefog: bare(NOSEFOG), lantern: flatArt(LANTERN),
  bucket: flatArt(BUCKET), snowCap: flatArt(CLOTHCAP),
  headGirl: flatArt([windowHead("b", true, "I", false), windowHead("b", true, "I", true)]), headBoy: flatArt([windowHead("T", false, "c", false), windowHead("T", false, "c", true)]),
  baker: flatArt([0, 1, 2, 3].map((f) => bakerHalf(f, false))), bakerScarf: flatArt([0, 1, 2, 3].map((f) => bakerHalf(f, true))),
  tiny: flatArt(TINY), hill: flatArt(HILL), stars: bare(STARS),
  house: bare([0, 1, 2].flatMap((c) => [0, 1].flatMap((o) => [0, 1].flatMap((p) => [0, 1].map((s) => houseFrame(c, o, p, s)))))),
  step: bare(STEP), lamp: flatArt(LAMP), bakery: bare([0, 1].flatMap((o) => [0, 1].map((s) => bakeryFrame(o, s)))),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const TABLE = {
  lead: { small: ["road"], dawn: ["bakery"], morning: ["bakery"], afternoon: ["bakery"], dusk: ["shoes"], night: ["wait", "visit"] },
  day: { small: ["visit"], dawn: ["find"], morning: ["find", "little"], afternoon: ["round"], dusk: ["round"], night: ["rest"] },
};
const cellOf = (ctx) => (smallHours(ctx) ? "small" : ctx.phase || "afternoon");
const sceneOf = (ctx) => TABLE[ctx.part === "lead" ? "lead" : "day"][cellOf(ctx)];
// The next scene from what the date has seen: → { scene, mark: [key, value] }.
function nextScene(ctx, st = {}) {
  const list = sceneOf(ctx);
  if (list.length < 2) return { scene: list[0], mark: null };
  if (list[0] === "wait") return st.waited ? { scene: "visit", mark: null } : { scene: "wait", mark: ["waited", true] };
  const n = st.turn || 0;
  return { scene: list[n % list.length], mark: ["turn", n + 1] };
}
function lookOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", storm = f === "storm", windy = !wet && windOf(ctx) >= 2, snow = f === "snow", fog = f === "fog";
  return {
    wet, storm, windy, snow, fog,
    hot: !wet && !snow && (Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot"),
    freezing: ctx.band === "freezing",
    cloak: storm ? "storm" : wet ? "wet" : windy ? "wind" : "dry",
    night: ["dusk", "night"].includes(cellOf(ctx)) || cellOf(ctx) === "small",
    lamps: lampsLit(ctx),
  };
}
// A crossing's speed, tied to its length: never over about nine seconds.
const paceFor = (dist, base = 30) => Math.max(base, dist / 9);
// The places on the step, px from the door's middle: the things' middles.
const AT = { crook: -22, glass: -39, small: -14, big: 14, oats: 40, bucket: 60 };
const kindOfSheet = (who) => KIN[who].kind;

// ---- the stage
const BOX_H = 106;
function cardFor(run) {
  const st = run.saintNicolas || (run.saintNicolas = {});
  const all = DECOR.forPass(run.owner);
  const kept = all.find((c) => c.el === st.el);
  if (kept && kept.width >= 200) return kept;
  const fit = all.filter((c) => c.width >= 200 && c.top < innerHeight * 0.9 && c.room >= 70);
  const roomy = fit.filter((c) => c.room >= BOX_H);
  const list = blankFirst(byTop(roomy.length ? roomy : fit), { w: 200, up: BOX_H - 8 });
  if (!list.length) return null;
  st.el = list[0].el;
  return list[0];
}
function retireSet(run, keep) {
  const st = run.saintNicolas;
  if (st && st.d && st.d.id !== keep) { if (!st.d.dead) DECOR.retire(st.d); st.d = null; }
}
// A scene's set on the card, made once a window; set back to its first state by a cross-fade.
function setOn(X, id, data, draw, h = BOX_H) {
  const { run, card } = X, st = run.saintNicolas;
  retireSet(run, id);
  if (st.d && !st.d.dead) {
    Object.assign(st.d.data, data);
    fadeFrame(run, st.d, (st.rev = (st.rev || 0) + 1), 600, "rev");
    return st.d;
  }
  const el = card.el;
  st.d = run.decorate({ id, zone: "top", h, inset: 0, sink: 0, data: { ...data }, pick: (cs) => cs.filter((c) => c.el === el), draw, grow: (box) => fadeIn(box, 600), leave: fadeOut });
  return st.d;
}
const put = (d, patch) => { if (d && !d.dead) { Object.assign(d.data, patch); DECOR.redraw(d); } };
const fadePut = (X, d, patch, ms = 700) => {
  if (!d || d.dead) return Promise.resolve(true);
  Object.assign(d.data, patch);
  return fadeFrame(X.run, d, (X.run.saintNicolas.rev = (X.run.saintNicolas.rev || 0) + 1), ms, "rev");
};
// The doorstep: the house, the lamp, the step and what lies on it.
function houseDraw(box) {
  const S = sprites(), d = box.data, P = d.P, H = box.h, x = d.door, s = P.snow ? 1 : 0;
  const house = S.house, f = houseAt(d.colour, d.open, P.wet ? 1 : 0, s);
  let html = frameHtml(house, f, x - DOORX * 2 - 2, H - house.h + 2, { attrs: `data-front="house" data-open="${d.open}" data-colour="${d.colour}"` });
  // the door on its way: the leaf shuts from the hinge
  if (d.open && d.leaf > 0) html += `<div data-leaf style="position:absolute;left:${x - 16}px;top:${H - 60}px;width:${Math.round(32 * d.leaf)}px;height:60px;overflow:hidden">${frameHtml(house, houseAt(d.colour, 0, P.wet ? 1 : 0, s), 16 - DOORX * 2 - 2, 60 - house.h + 2)}</div>`;
  // the small window: two children behind the pane, chins on the sill, the bars over them
  if (d.faces) {
    const win = { x: x - 72, y: H - 56, w: 46, h: 34 };
    const face = (sp, at, f2, sink, k) => (sink >= win.h ? "" : frameHtml(sp, f2, at, win.h - sp.h + 2 + sink, { attrs: `data-face="${k}" data-yawn="${f2}" data-sink="${sink}"` }));
    html += `<div style="position:absolute;left:${win.x}px;top:${win.y}px;width:${win.w}px;height:${win.h}px;overflow:hidden">${face(S.headGirl, -1, d.faces[0], d.faces[1], "girl")}${face(S.headBoy, 23, d.faces[2], d.faces[3], "boy")}</div>`;
  }
  html += frameHtml(S.windowBars, 0, x - 73, H - 58, { attrs: "data-bars" });
  const lx = x - S.lamp.w / 2, ly = H - 98;
  const glow = P.fog ? 64 : 30;
  html += `<div data-lampbox style="position:absolute;left:${Math.round(lx)}px;top:${Math.round(ly)}px;width:${S.lamp.w}px;height:${S.lamp.h}px;transform-origin:50% 0">${P.lamps || P.fog ? steadyGlowHtml(glow, S.lamp.w / 2, 9, { opacity: P.fog ? 0.85 : 0.6, attrs: "data-lampglow" }) : ""}${imgHtml(S.lamp, 0, 0, { attrs: "data-lamp" })}</div>`;
  const step = S.step;
  html += frameHtml(step, s, x - 48, H - 10, { attrs: "data-step" });
  const at = (name, dx, f2 = 0, attrs = "", up = 0) => { const sp = S[name]; return frameHtml(sp, f2, x + dx - sp.w / 2, H - 6 - sp.h + 4 - up, { attrs: `data-on="${name}" ${attrs}` }); };
  if (d.small) html += at("smallShoes", AT.small);
  if (d.big) html += at("bigShoes", AT.big);
  if (d.gs) html += at("ginger", AT.small - 5, 0, "", 3);
  if (d.os) html += at("orange", AT.small + 7, 0, "", 4);
  if (d.gb) html += at("ginger", AT.big - 7, 0, "", 4);
  if (d.ob) html += at("orange", AT.big + 9, 0, "", 5);
  if (d.carrot) html += at(d.carrot === "stump" ? "stump" : P.snow ? "cappedCarrot" : "carrot", AT.big + 4, 0, `data-carrot="${d.carrot}"`, 6);
  if (d.oats) html += at("oats", AT.oats, d.oats - 1, `data-level="${d.oats}"`);
  if (d.glass) html += at("glass", AT.glass, d.glass - 1, `data-level="${d.glass}"`);
  if (d.bucket) html += at("bucket", AT.bucket);
  if (d.peel) html += at("peel", AT.big + 8);
  if (d.crumb) html += at("crumb", AT.small + 4, 0, "", 6);
  if (d.leaning) html += at("crook", AT.crook, 0, "data-leaning", 0);
  if (d.prints) for (let i = 0, px0 = x + 62; px0 < box.w - 12 && i < 14; i++, px0 += 17) {
    html += imgHtml(S.print, px0, H - 5, { attrs: "data-print" });
    if (P.snow && i % 2) html += imgHtml(S.dot, px0 + 9, H - 5, { attrs: "data-crookmark" });
  }
  box.el.innerHTML = html;
  const lamp = box.el.querySelector("[data-lampbox]");
  if ((P.windy || P.storm) && lamp) lamp.animate([{ transform: "rotate(-14deg)" }, { transform: "rotate(14deg)" }], { duration: 1600, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
}
const HOUSE_EMPTY = { open: 0, leaf: 0, faces: null, small: false, big: false, carrot: "", oats: 0, glass: 0, gs: false, os: false, gb: false, ob: false, bucket: false, peel: false, crumb: false, leaning: false, prints: false };
// The door a third along the card; the house keeps its window on the card.
const doorIn = (card) => Math.round(Math.max(82, Math.min(card.width / 3, card.width - 150)));
function house(X, more) {
  const data = { ...HOUSE_EMPTY, P: X.P, colour: 0, door: doorIn(X.card), ...more };
  const d = setOn(X, HOUSE.id, data, houseDraw);
  return { d, door: X.card.l + data.door, data };
}
function bakeryDraw(box) {
  const S = sprites(), d = box.data, P = d.P, H = box.h, x = d.left, sp = S.bakery, gp = S.ginger;
  let html = frameHtml(sp, d.open * 2 + (P.snow ? 1 : 0), x - 2, H - sp.h + 2, { attrs: `data-front="bakery" data-open="${d.open}"` });
  if (P.lamps || P.fog) html += steadyGlowHtml(P.fog ? 90 : 60, x + 58, H - 50, { opacity: 0.35, attrs: "data-lampglow" });
  if (d.open && d.leaf > 0) html += `<div data-leaf style="position:absolute;left:${x + 126}px;top:${H - 62}px;width:${Math.round(26 * d.leaf)}px;height:62px;overflow:hidden">${frameHtml(sp, P.snow ? 1 : 0, -128, 62 - sp.h + 2)}</div>`;
  box.el.innerHTML = html;
}
// The bishops on the shelf stand over the baker, so they are their own decoration-like actors.
function bakery(X) {
  const left = Math.max(2, Math.min(X.card.width - 168, Math.round(X.card.width / 3 - 58)));
  const d = setOn(X, "sn-bakery", { open: 0, leaf: 0, P: X.P, left }, bakeryDraw);
  return { d, left: X.card.l + left };
}

// ---- figures
const flagsOf = (X, who, extra = "") => {
  const P = X.P;
  let f = P.wet ? "h" : P.hot ? "s" : "";
  if (P.freezing) f = P.wet ? "hf" : "f";
  if (who === "boy") f += extra;
  return f;
};
// Breath in the cold: small soft puffs that leave the mouth, rise and thin
// out; the donkey blows them three at a time.
function frost(X, a, mouth, long) {
  let next = 0, k = 0;
  follow(X.run, a.el, (pos) => {
    const now = performance.now();
    if (now < next || !shown(a.el)) return;
    const sp = X.S.puff, [dx, dy] = mouth();
    next = now + (long ? (++k % 3 ? 260 : 1900) : 1100 + Math.random() * 500);
    const p = frameEl(sp, 0, pos.w / 2 + dx - sp.w / 2, dy - sp.h / 2, { attrs: "data-sf-breath" });
    a.el.fl.appendChild(p);
    const f = X.run.fx(p, [{ transform: "translate(0px,0px) scale(.8)", opacity: 1 }, { transform: "translate(7px,-7px) scale(1.1)", opacity: 0.85, offset: 0.55 }, { transform: "translate(11px,-16px) scale(1.4)", opacity: 0 }], { duration: 1400, fill: "forwards" });
    f.finished.then(() => p.remove(), () => p.remove());
  }, 100);
}
function actorOf(X, sheet, name, mouth, long) {
  const { C, S, P, run } = X;
  const a = C.actor(S[sheet], name, { dress: (el) => {
    el.dataset.sheet = sheet;
    LOOKS.dress(run, el, X.look, { umbrella: null, sweat: false, mouth: null });
    if (P.snow && S[`${sheet}Snow`]) run.wear(el, S[`${sheet}Snow`], null, null, "snowcap");
  } });
  a.el.style.opacity = "0";
  if (P.freezing && mouth) frost(X, a, mouth, long);
  return a;
}
const MOUTHS = { girl: [14, 32], boy: [14, 40], mother: [14, 26], baker: [14, 26] };
const kid = (X, who, night, extra = "", name = who) => {
  const sheet = sheetName(who, night && !!KIN[who].night, flagsOf(X, who, extra));
  const a = actorOf(X, sheet, name, () => MOUTHS[who]);
  a.who = who; a.kind = who; a.night = night; a.pose_ = "stand";
  return a;
};
// Things in a figure's hands: each rides at the hand of the pose it is in
// (far: the far hand; at: a spot of the figure's box instead), its bottom in
// the hand, and goes with every change of pose.
function seat(a, it) {
  const [hx, hy] = it.o.at || handPx(a, it.o.pose || a.pose_, it.o.far);
  it.el.style.left = `${Math.round(hx - it.sp.w / 2 + (it.o.ox || 0))}px`;
  it.el.style.top = `${Math.round(hy - it.sp.h + 4 + (it.o.oy || 0))}px`;
}
function hold(X, a, thing, o = {}) {
  const sp = X.S[thing], el = frameEl(sp, o.f || 0, 0, 0, { attrs: `data-look="${o.look || thing}" data-thing="${thing}"` });
  const it = { sp, o, el, a };
  a.el.fl.appendChild(el);
  (a.items || (a.items = [])).push(it);
  seat(a, it);
  return it;
}
function letGo(...its) { for (const it of its) { it.el.remove(); it.a.items = it.a.items.filter((x) => x !== it); } }
// Hand a thing from the hand it is in to another (→ the new holding).
function move(X, it, a, thing, o) { letGo(it); return hold(X, a, thing, o); }
// The saint's sheet for the way he faces and what is in his far hand.
function suit(X, a, d) {
  if (a.names !== SNAMES || a.veiled) return;
  const name = sheetSaint(cloakOf(X.P, d), X.P.freezing, X.P.fog, a.holds);
  if (a.el.dataset.sheet === name) return;
  a.strips[0].src = X.S[name].url;
  a.el.dataset.sheet = name;
}
const carries = (X, a, holds) => { a.holds = holds; suit(X, a, a.d); };
// Set a person, the saint or the donkey to a named pose.
function set(X, a, name, dir = a.d) {
  a.pose_ = name;
  suit(X, a, dir);
  X.C.pose(a, a.names.indexOf(name), dir);
  for (const it of a.items || []) seat(a, it);
}
function person_(X, who, night, extra, name) { const a = kid(X, who, night, extra, name); a.names = PNAMES; return a; }
const SAINT_ACTOR = { name: "saint" }, HOUSE = { id: "sn-house" };
const saintOf = (X) => {
  const P = X.P, sheet = sheetSaint(cloakOf(P, -1), P.freezing, P.fog);
  const a = actorOf(X, sheet, SAINT_ACTOR.name, () => [22, 42]);
  a.names = SNAMES; a.pose_ = "stand"; a.holds = "";
  return a;
};
const donkeyOf = (X) => {
  const sheet = donkeyName(true, X.P.wet);
  let a = null;
  a = actorOf(X, sheet, "donkey", () => (a.pose_ === "down" || a.pose_ === "chew2" ? [44, 60] : a.pose_ === "mid" || a.pose_ === "chew" ? [46, 44] : [44, 32]), true);
  a.names = DNAMES; a.pose_ = "stand";
  return a;
};
const fadeTo = (X, a, o, ms = 450) => X.C.move(a.el, [{ opacity: +(a.el.style.opacity || 1) }, { opacity: o }], ms);
const comeIn = (X, a, x, y, d, pose = "stand", ms = 500) => { X.C.place(a, x, y, d); set(X, a, pose, d); return fadeTo(X, a, 1, ms); };
// Walk to x, the four frames from `walk0` on, standing in `end` after.
async function go(X, a, x, speed, walk0 = "w0", end = "stand", facing) {
  const d = facing || Math.sign(x - a.x) || a.d, x0 = a.x, ms = (Math.abs(x - x0) / speed) * 1000;
  if (ms < 40) { set(X, a, end, d); return !X.C.halted; }
  a.pose_ = walk0;
  suit(X, a, d);
  for (const it of a.items || []) seat(a, it);
  X.C.cycle(a, a.names.indexOf(walk0), 4, Math.max(420, Math.min(900, 20000 / speed)), d);
  a.x = x;
  const ok = await X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms);
  if (ok) set(X, a, end, d);
  return ok;
}
// Where a hand of the pose is, px in the actor's own box (facing right).
function handPx(a, pose, far) {
  if (a.names === SNAMES) {
    const p = SPOSE[pose], [c, r] = saintHand(p.a || "down", p.drop, p.lean);
    return [c * 2 + 2, r * 2 + 2];
  }
  const p = PPOSE[pose], [c, r] = handOf(kindOfSheet(a.who), p[far ? 1 : 0], p[3], p[4]);
  return [c * 2 + 2, r * 2 + 2];
}
// Where a figure stands (its x) for the thing in its hand to be at screen x.
const standFor = (a, pose, target, d, ox = 0) => target - d * (handPx(a, pose)[0] + ox - a.w / 2);
const hopUp = (X, a, px = 10, ms = 650) => { a.el.dataset.sfReach = String(px); return X.C.move(a.el.sq, [{ transform: "translateY(0px)" }, { transform: `translateY(${-px}px)`, offset: 0.5 }, { transform: "translateY(0px)" }], ms); };

// A door opens or shuts over the people in its doorway: the leaf moves from
// its hinge and hides what of them is behind it. door: { x0 (screen x of the
// hinge), w }. Shut, they are inside.
async function swing(X, d, door, people, opening) {
  const at = (k) => {
    put(d, { open: 1, leaf: k });
    for (const a of people) a.el.style.clipPath = k > 0 ? `inset(-60px -60px -20px ${Math.round(door.x0 + (door.w + 8) * k - (a.x - a.w / 2))}px)` : "";
  };
  at(opening ? 1 : 0);
  if (opening) for (const a of people) a.el.style.opacity = "1";
  for (let i = 1; i <= 7; i++) { await $(X.C.wait(70)); at(opening ? 1 - i / 7 : i / 7); }
  if (!opening) {
    put(d, { open: 0, leaf: 0 });
    for (const a of people) { a.el.style.opacity = "0"; a.el.style.clipPath = ""; }
  }
  return true;
}
const doorway = (X, door) => ({ x0: door - 16, w: 32 });
// The saint walks beside the donkey's neck, his hand on it, until both are out
// of the picture.
async function leaveTogether(X, donkey, saint) {
  const { P } = X, rough = P.storm || P.windy, beside = donkey.x + (P.storm ? 20 : 26);
  saint.el.parentNode.appendChild(saint.el);
  await $(go(X, saint, beside, 46, "w0", "stand", -1));
  set(X, saint, rough ? "stand" : "neck", -1);
  await $(X.C.wait(1000));
  const away = -110, off = donkey.x - away, speed = paceFor(off, 34), his = away + (beside - donkey.x);
  await $(Promise.all([go(X, donkey, away, speed, "w0", "stand", -1), go(X, saint, his, speed, rough ? "w0" : "n0", rough ? "stand" : "neck", -1)]));
  return true;
}

// ---- road: far away on a dark hill, a small light moves along
async function road(X) {
  const { C, P, card, run, S } = X;
  const w = S.hill.w, left = Math.round(Math.max(2, Math.min(card.width - w - 2, card.width * 0.5 - w / 2)));
  const d = setOn(X, "sn-road", { left, P, go: 0 }, (box) => {
    const x = box.data.left, H = box.h, hill = S.hill, stars = S.stars, tiny = S.tiny;
    box.el.innerHTML = imgHtml(stars, x, H - 106, { attrs: "data-stars" })
      + `<div data-walkers style="position:absolute;left:${x}px;top:${H - 62}px;width:${tiny.w}px;height:${tiny.h}px;opacity:0">${frameHtml(tiny, 0, 0, 0, { attrs: "data-tiny" })}${steadyGlowHtml(P.fog ? 34 : 20, 36, 16, { opacity: 1, attrs: "data-light", bg: "radial-gradient(circle, rgba(255,240,170,1) 0%, rgba(255,214,90,.75) 28%, rgba(255,214,90,0) 70%)" })}</div>`
      + frameHtml(hill, 0, x, H - hill.h + 2, { attrs: "data-hill" });
  });
  await $(C.wait(700));
  const box = firstBox(d);
  if (!box) return false;
  const el = box.el.querySelector("[data-walkers]"), H = S.tiny.h;
  // along the hill's back, over its top and down behind it
  const at = (k) => {
    const x = k < 0.75 ? 4 + (k / 0.75) * (w / 2 - 14) : w / 2 - 10 + (k - 0.75) * 80;
    const down = k > 0.75 ? (k - 0.75) * 104 : 0;
    return `translate(${Math.round(x)}px,${Math.round(hillY(Math.min(HILL_W - 1, (x + 20) / 2)) * 2 - H + 2 + down)}px)`;
  };
  const kf = [];
  for (let i = 0; i <= 20; i++) kf.push({ transform: at(i / 20), opacity: i === 0 ? 0 : i === 20 ? 0 : 1 });
  run.loop(el.querySelector("[data-tiny] img"), S.tiny.w, 800, 2);
  await $(C.move(el, kf, 11000));
  await $(C.wait(1500));
  return true;
}
// ---- bakery: gingerbread bishops in a row, two noses at the pane
async function bakeryScene(X) {
  const { C, P, run, S } = X, y = X.y, { left } = bakery(X);
  const sill = y - 26, slots = [left + 26, left + 50, left + 80];
  const baker = actorOf(X, P.freezing ? "bakerScarf" : "baker", "baker", () => [10, 20]);
  const place = (a, x) => C.place(a, x, sill + 0, 1);
  place(baker, slots[0]);
  C.pose(baker, 0, 1);
  const bishops = [];
  const onShelf = (i, sp) => {
    const a = C.actor(S[sp], "bishop");
    a.el.style.opacity = "1";
    C.place(a, slots[i], sill + 2, 1);
    bishops[i] = a;
    return a;
  };
  await $(fadeTo(X, baker, 1));
  const girl = person_(X, "girl", false), boy = person_(X, "boy", false);
  const gx = left + 4, bx = left + 110;
  await $(Promise.all([comeIn(X, girl, left - 18, y, 1), comeIn(X, boy, left + 134, y, -1)]));
  await $(Promise.all([go(X, girl, gx, 26), go(X, boy, bx, 26)]));
  set(X, girl, "smile", 1); set(X, boy, "stand", -1);
  // noses to the glass, a little mist under each
  set(X, girl, "peer", 1); set(X, boy, "peer", -1);
  const fogs = [[girl, 1], [boy, -1]].map(([a, d]) => {
    const n = C.actor(S.nosefog, "nose-mark");
    n.el.style.opacity = "0";
    C.place(n, a.x + d * 24, y - (a === girl ? 24 : 18), 1);
    return n;
  });
  await $(Promise.all(fogs.map((n) => fadeTo(X, n, 0.9))));
  const shift = (x, ms) => { const from = baker.x; baker.x = x; return C.move(baker.el, [C.at(baker, from, baker.y), C.at(baker, x, baker.y)], ms, "ease-in-out"); };
  // a bishop held by its foot in the hand of frame f
  const inHis = (sp, f) => hold(X, baker, sp, { at: [BHAND[f][0] * 2 + 2, BHAND[f][1] * 2 + 2], look: "bishop" });
  for (let i = 0; i < 2; i++) {
    await $(shift(Math.max(left + 28, slots[i] - 12), 500));
    C.pose(baker, 1, 1);
    let held = inHis("ginger", 1);
    await $(C.wait(550));
    C.pose(baker, 2, 1);
    held = move(X, held, baker, "ginger", { at: [BHAND[2][0] * 2 + 2, BHAND[2][1] * 2 + 2], look: "bishop" });
    await $(C.wait(550));
    letGo(held);
    onShelf(i, "ginger");
    C.pose(baker, 0, 1);
    await $(C.wait(300));
  }
  // the last one gets its smile from a paper cone, held up before it is set down
  await $(shift(slots[2] - 16, 400));
  C.pose(baker, 1, 1);
  let last = inHis("gingerPlain", 1);
  await $(C.wait(600));
  C.pose(baker, 3, 1);
  const bishopAt = [BHAND[3][0] * 2 + 2, BHAND[3][1] * 2 + 2];
  last = move(X, last, baker, "gingerPlain", { at: bishopAt, look: "bishop" });
  // the cone's tip at the left end of the smile
  const g0 = S.gingerPlain, cone = hold(X, baker, "cone", { at: [bishopAt[0] - g0.w / 2 + 2, bishopAt[1] - g0.h + 4 + 14 + S.cone.h - 10] });
  await $(C.wait(1200));
  last = move(X, last, baker, "ginger", { at: bishopAt, look: "bishop-smile" });
  letGo(cone);
  hold(X, baker, "cone", cone.o);
  await $(C.wait(2200));
  letGo(baker.items[baker.items.length - 1]);
  C.pose(baker, 2, 1);
  last = move(X, last, baker, "ginger", { at: [BHAND[2][0] * 2 + 2, BHAND[2][1] * 2 + 2], look: "bishop" });
  await $(C.wait(450));
  letGo(last);
  const iced = onShelf(2, "ginger");
  iced.el.dataset.sfActor = "bishop-smile";
  C.pose(baker, 0, 1);
  await $(shift(left + 65, 500));
  set(X, boy, "smile", -1);
  await $(C.wait(1200));
  set(X, boy, "peer", -1);
  await $(C.wait(500));
  set(X, boy, "smile", -1);
  await $(C.wait(1800));
  await $(Promise.all([...fogs, ...bishops, baker, girl, boy].map((a) => fadeTo(X, a, 0, 600))));
  return true;
}
// ---- shoes: set out in the evening
async function shoes(X) {
  const { C, P, S } = X, y = X.y, { d, door } = house(X, { colour: 0 });
  await $(C.wait(900));
  const girl = person_(X, "girl", true), boy = person_(X, "boy", true), mum = person_(X, "mother", true);
  const carrot = P.snow ? "cappedCarrot" : "carrot", full = P.freezing ? 3 : 0;
  // the mother opens from inside and stands in the doorway, the carrot and the milk in her hands
  C.place(mum, door - 4, y, 1);
  set(X, mum, "serve", 1);
  let hers = hold(X, mum, carrot, { ox: 6 }), milk = hold(X, mum, "glass", { far: true, f: full });
  C.place(girl, door + 8, y, 1);
  set(X, girl, "chest", 1);
  let small = hold(X, girl, "smallShoes", { far: true, ox: -4 }), big = hold(X, girl, "bigShoes", { ox: 8 });
  girl.el.parentNode.appendChild(girl.el);
  await $(swing(X, d, doorway(X, door), [mum, girl], true));
  await $(C.wait(300));
  // 1: two pairs of shoes, toes in line
  await $(go(X, girl, standFor(girl, "low", door + AT.small, 1), 24, "c0", "chest", 1));
  set(X, girl, "low", 1);
  letGo(small, big);
  small = hold(X, girl, "smallShoes"); big = hold(X, girl, "bigShoes", { pose: "chest", far: true });
  await $(C.wait(900));
  put(d, { small: true });
  letGo(small, big);
  set(X, girl, "chest", 1);
  big = hold(X, girl, "bigShoes", { ox: 4 });
  await $(C.wait(300));
  await $(go(X, girl, standFor(girl, "low", door + AT.big, -1), 24, "c0", "chest", -1));
  set(X, girl, "low", -1);
  big = move(X, big, girl, "bigShoes");
  await $(C.wait(900));
  put(d, { big: true });
  letGo(big);
  set(X, girl, "stand", -1);
  // 2: the carrot, from her mother's hand, laid across the big ones
  await $(go(X, girl, door + 30, 24, "w0", "fwd", -1));
  await $(C.wait(600));
  letGo(hers);
  let mine = hold(X, girl, carrot, { ox: 2 });
  set(X, mum, "keep", 1);
  await $(C.wait(700));
  await $(go(X, girl, standFor(girl, "low", door + AT.big + 4, -1), 22, "h0", "fwd", -1));
  set(X, girl, "low", -1);
  await $(C.wait(800));
  put(d, { carrot: "whole" });
  letGo(mine);
  set(X, girl, "stand", -1);
  await $(go(X, girl, door + 74, 30, "w0", "stand", 1));
  set(X, girl, "stand", -1);
  // the little brother comes out from behind his mother with the oats in both hands, very slowly
  C.place(boy, door - 2, y, 1);
  set(X, boy, "chest", 1);
  let bowl = hold(X, boy, "oats", { ox: -2, oy: 2 });
  boy.el.parentNode.insertBefore(boy.el, mum.el);
  boy.el.style.opacity = "1";
  await $(go(X, boy, door + 12, 30, "c0", "chest", 1));
  boy.el.parentNode.appendChild(boy.el);
  await $(go(X, boy, standFor(boy, "low", door + AT.oats, 1, -2), 14, "c0", "chest", 1));
  set(X, boy, "low", 1);
  bowl = move(X, bowl, boy, "oats");
  await $(C.wait(800));
  put(d, { oats: 1 });
  letGo(bowl);
  // 3: the glass of milk: a look, one small sip, down, and a wipe
  set(X, boy, "stand", -1);
  await $(go(X, boy, door + 30, 20, "w0", "fwd", -1));
  letGo(milk);
  set(X, mum, "fwd", 1);
  milk = hold(X, mum, "glass", { ox: 2, f: full });
  await $(C.wait(800));
  letGo(milk);
  let glass = hold(X, boy, "glass", { ox: 2, f: full });
  set(X, mum, "stand", 1);
  await $(C.wait(600));
  set(X, boy, "look", -1);
  await $(C.wait(1300));
  set(X, boy, "sip", -1);
  await $(C.wait(1200));
  set(X, boy, "fwd", -1);
  glass = move(X, glass, boy, "glass", { f: 1 });
  await $(C.wait(300));
  await $(go(X, boy, standFor(boy, "low", door + AT.glass, -1), 20, "h0", "fwd", -1));
  set(X, boy, "low", -1);
  await $(C.wait(700));
  put(d, { glass: 2 });
  letGo(glass);
  set(X, boy, "stand", -1);
  await $(go(X, boy, door + 26, 20, "w0", "stand", 1));
  // the wipe leaves a white moustache
  await $(C.hold([[boy, [PNAMES.indexOf("wipe"), PNAMES.indexOf("wipe2")], 1]], 1300, 320));
  set(X, boy, "stand", 1);
  C.swap(boy, S[sheetName("boy", true, flagsOf(X, "boy", "m"))]);
  boy.el.dataset.stache = "1";
  await $(C.wait(2000));
  // 4: a wave down the empty road, then in
  await $(C.hold([[girl, [PNAMES.indexOf("wave"), PNAMES.indexOf("wave2")], 1], [boy, [PNAMES.indexOf("wave2"), PNAMES.indexOf("wave")], 1]], 2400, 380));
  set(X, girl, "stand", -1);
  mum.el.parentNode.appendChild(mum.el);
  await $(Promise.all([go(X, girl, door + 11, 40, "w0", "stand", -1), go(X, boy, door - 11, 30, "w0", "stand", -1), go(X, mum, door, 12, "w0", "stand", 1)]));
  await $(swing(X, d, doorway(X, door), [girl, boy, mum], false));
  await $(C.wait(1200));
  return true;
}
const STEP_FULL = { small: true, big: true, carrot: "whole", oats: 1, glass: 1 };
const STEP_GIVEN = { small: true, big: true, carrot: "stump", oats: 2, glass: 3, gs: true, os: true, gb: true, ob: true };
// ---- wait: two faces in the small window
async function waiting(X) {
  const { C, P } = X, { d } = house(X, { ...STEP_FULL, glass: P.freezing ? 4 : 1 });
  await $(C.wait(1200));
  // faces: [girl frame, girl sink, boy frame, boy sink]
  await $(fadePut(X, d, { faces: [0, 0, 0, 0] }, 900));
  await $(C.wait(3600));
  put(d, { faces: [0, 0, 1, 0] });
  await $(C.wait(1800));
  for (const s of [8, 16, 26, 34]) { put(d, { faces: [0, 0, 1, s] }); await $(C.wait(420)); }
  await $(C.wait(1800));
  put(d, { faces: [1, 0, 1, 34] });
  await $(C.wait(1700));
  for (const s of [8, 16, 26, 34]) { put(d, { faces: [1, s, 1, 34] }); await $(C.wait(420)); }
  await $(C.wait(1500));
  return true;
}
// Stopping places, px from the door: the donkey's middle when its muzzle is at the carrot and at the oats.
const AT_CARROT = AT.big + 4 + 40, AT_OATS = AT.oats + 40;
// ---- visit: the donkey and the saint come by night
async function visit(X) {
  const { C, P, S, run } = X, y = X.y, st = X.D.st, n = st.house || 0;
  diaryMark(X.D, "house", n + 1);
  const { d, door } = house(X, { ...STEP_FULL, glass: P.freezing ? 4 : 1, colour: n % 3, bucket: P.hot });
  const right = X.card.r;
  await $(C.wait(700));
  // fog: first the lamp's soft disc, then the ears, then the mitre
  const donkey = donkeyOf(X), saint = saintOf(X);
  // in the heat the bucket stands further out, and the donkey drinks there
  const storm = P.storm, atOats = P.hot ? AT.bucket + 40 : AT_OATS;
  const dx0 = door + Math.max(AT_CARROT + 30, right - door - (storm ? 40 : 92));
  const gap = storm ? 20 : 60;
  if (!storm) saint.el.parentNode.insertBefore(saint.el, donkey.el);
  else saint.el.parentNode.appendChild(saint.el);
  if (P.fog) {
    await $(C.wait(1200));
    C.swap(donkey, S.donkeyEars);
    const full = S[donkey.el.dataset.sheet];
    await $(comeIn(X, donkey, dx0, y, -1, "stand", 900));
    await $(C.wait(1000));
    C.swap(donkey, full);
    const whole = S[saint.el.dataset.sheet];
    saint.veiled = true;
    C.swap(saint, S.saintMitre);
    await $(comeIn(X, saint, dx0 + gap, y, -1, "stand", 900));
    await $(C.wait(1000));
    C.swap(saint, whole);
    saint.veiled = false;
    await $(C.wait(500));
  } else await $(Promise.all([comeIn(X, donkey, dx0, y, -1), comeIn(X, saint, dx0 + gap, y, -1)]));
  // 1: a slow walk, the crook touching the ground at each step
  const dist = dx0 - (door + AT_CARROT), v = paceFor(dist, 24);
  await $(Promise.all([go(X, donkey, door + AT_CARROT, v), go(X, saint, door + AT_CARROT + gap, v)]));
  if (P.snow) fadePut(X, d, { prints: true }, 900);
  if (P.wet) await $(C.hold([[donkey, [DNAMES.indexOf("ears"), DNAMES.indexOf("ears2")], -1]], 1400, 180));
  await $(C.wait(P.wet ? 100 : 700));
  // 2: the carrot, the green leaves going up and down, shorter with every bite
  const kind = P.snow ? "cappedCarrot" : "carrot";
  set(X, donkey, "mid", -1);
  await $(C.wait(350));
  set(X, donkey, "down", -1);
  await $(C.wait(800));
  const atMuzzle = (head, f) => { const h = HEADS[head]; return { at: [h[2] * 2 + 2, h[3] * 2 + 6], f, look: "carrot" }; };
  put(d, { carrot: "" });
  let bite = hold(X, donkey, kind, atMuzzle("down", 0));
  await $(C.wait(400));
  set(X, donkey, "mid", -1);
  bite = move(X, bite, donkey, kind, atMuzzle("mid", 0));
  for (let i = 0; i < 12; i++) { setFrame(bite.el, S[kind], Math.floor(i / 4) * 2 + (i % 2)); await $(C.wait(320)); }
  // the stump goes back onto the step
  set(X, donkey, "down", -1);
  bite = move(X, bite, donkey, "stump", atMuzzle("down", 0));
  await $(C.wait(450));
  put(d, { carrot: "stump" });
  letGo(bite);
  await $(C.wait(300));
  set(X, donkey, "stand", -1);
  // it steps back to the oats
  const step = go(X, donkey, door + atOats, 30, "w0", "stand", -1);
  // 3: the saint leans his crook on the wall, takes the bag from the donkey and bows
  if (storm) { await $(step); saint.el.parentNode.insertBefore(saint.el, donkey.el); }
  const leanAt = door + AT.crook, byCrook = (d_) => leanAt - d_ * ((SC + 13) * 2 + 2 - saint.w / 2);
  await $(go(X, saint, byCrook(-1), 50, "w0", "stand", -1));
  put(d, { leaning: true });
  carries(X, saint, "E");
  await $(step);
  const flank = door + atOats - 24;
  await $(go(X, saint, flank, 46, "w0", "stand", 1));
  saint.el.parentNode.appendChild(saint.el);
  set(X, saint, "reach", 1);
  await $(C.wait(500));
  // off the donkey and into his hand in one
  set(X, saint, "chest", 1);
  C.swap(donkey, S[donkeyName(false, P.wet)]);
  carries(X, saint, "B");
  saint.el.dataset.bag = "1";
  await $(C.wait(500));
  await $(go(X, saint, door - 34, 50, "m0", "chest", -1));
  set(X, donkey, "down", -1);
  set(X, saint, "bow", -1);
  await $(C.wait(1400));
  set(X, saint, "chest", 1);
  await $(C.wait(300));
  const give = async (thing, target, patch) => {
    const sx = standFor(saint, "stoop", door + target, 1, thing === "ginger" ? 2 : 0);
    if (Math.abs(sx - saint.x) > 2) await $(go(X, saint, sx, 36, "m0", "chest", 1));
    set(X, saint, "take", 1);
    let held = hold(X, saint, thing, { oy: 4 });
    await $(C.wait(450));
    set(X, saint, "lift", 1);
    held = move(X, held, saint, thing, { ox: 2 });
    await $(C.wait(450));
    set(X, saint, "stoop", 1);
    held = move(X, held, saint, thing, { ox: thing === "ginger" ? 2 : 0 });
    await $(C.wait(900));
    put(d, patch);
    letGo(held);
    await $(C.wait(250));
    set(X, saint, "chest", 1);
    return true;
  };
  await $(give("ginger", AT.small - 5, { gs: true }));
  await $(give("orange", AT.small + 7, { os: true }));
  await $(give("ginger", AT.big - 7, { gb: true }));
  await $(give("orange", AT.big + 9, { ob: true }));
  // 4: the milk
  if (P.freezing) {
    // one finger through the skin of ice
    await $(go(X, saint, standFor(saint, "tap", door + AT.glass, 1, 3), 30, "m0", "chest", 1));
    for (let i = 0; i < 4; i++) { set(X, saint, "tapUp", 1); await $(C.wait(550)); set(X, saint, "tap", 1); await $(C.wait(450)); }
    put(d, { glass: 1 });
    await $(C.wait(900));
    set(X, saint, "chest", 1);
  }
  await $(go(X, saint, standFor(saint, "stoop", door + AT.glass, 1), 30, "m0", "chest", 1));
  set(X, saint, "stoop", 1);
  await $(C.wait(300));
  put(d, { glass: 0 });
  let glass = hold(X, saint, "glass");
  await $(C.wait(500));
  set(X, saint, "lift", 1);
  await $(C.wait(350));
  set(X, saint, "drink", 1);
  glass = move(X, glass, saint, "glass", { ox: 2 });
  await $(C.wait(1400));
  set(X, saint, "lift", 1);
  glass = move(X, glass, saint, "glass", { f: 2 });
  await $(C.wait(350));
  set(X, saint, "stoop", 1);
  await $(C.wait(700));
  put(d, { glass: 3 });
  letGo(glass);
  set(X, donkey, "chew2", -1);
  if (!P.hot) put(d, { oats: 2 });
  // the bag back on the donkey, the crook back in his hand
  set(X, saint, "chest", 1);
  await $(go(X, saint, donkey.x - 24, 60, "m0", "chest", 1));
  set(X, saint, "reach", 1);
  await $(C.wait(500));
  set(X, donkey, "stand", -1);
  C.swap(donkey, S[donkeyName(true, P.wet)]);
  carries(X, saint, "E");
  set(X, saint, "stand", 1);
  await $(C.wait(400));
  await $(go(X, saint, byCrook(1), 60, "w0", "stand", 1));
  put(d, { leaning: false });
  carries(X, saint, "");
  await $(C.wait(500));
  // and on into the dark, side by side
  if (P.snow) put(d, { prints: true });
  await $(leaveTogether(X, donkey, saint));
  await $(C.wait(600));
  return true;
}
// ---- find: the morning
async function find(X) {
  const { C } = X, y = X.y, night = false, { d, door } = house(X, { ...STEP_GIVEN, bucket: false });
  await $(C.wait(1500));
  const girl = person_(X, "girl", night), boy = person_(X, "boy", night);
  C.place(girl, door, y, 1);
  set(X, girl, "stand", 1);
  await $(swing(X, d, doorway(X, door), [girl], true));
  await $(go(X, girl, door - 30, 24));
  set(X, girl, "mouth", 1);
  await $(C.wait(1400));
  C.place(boy, door, y, 1);
  set(X, boy, "stand", 1);
  await $(fadeTo(X, boy, 1, 250));
  // over the step
  const hop = hopUp(X, boy, 14, 900);
  await $(go(X, boy, door + 56, 70));
  await $(hop);
  set(X, girl, "stand", 1);
  // each stands with a hand at its own shoes
  await $(Promise.all([go(X, girl, standFor(girl, "low", door + AT.small - 5, 1), 20, "w0", "stand", 1), go(X, boy, standFor(boy, "low", door + AT.big - 4, -1), 20, "w0", "stand", -1)]));
  const both = [[girl, "gs", "os"], [boy, "gb", "ob"]];
  const all = (pose) => { for (const [a] of both) set(X, a, pose, a.d); };
  const beside = { ox: 6, oy: -2 }, inFar = { far: true, ox: 2 };
  all("low");
  await $(C.wait(700));
  put(d, { gs: false, gb: false });
  let gs = both.map(([a]) => hold(X, a, "ginger"));
  await $(C.wait(600));
  // held up beside the face, as big as the face
  all("fwd");
  gs = gs.map((it, i) => move(X, it, both[i][0], "ginger", beside));
  await $(C.wait(2400));
  // the other hand takes the orange and holds it to the nose
  all("pick");
  await $(C.wait(600));
  put(d, { os: false, ob: false });
  let os = both.map(([a]) => hold(X, a, "orange", inFar));
  await $(C.wait(600));
  all("sniff");
  os = os.map((it, i) => move(X, it, both[i][0], "orange", inFar));
  await $(C.wait(2600));
  // the boy sets his presents back into the shoes and finds the stump
  set(X, boy, "pick", -1);
  await $(C.wait(500));
  put(d, { ob: true });
  letGo(os[1]);
  set(X, boy, "low", -1);
  gs[1] = move(X, gs[1], boy, "ginger", {});
  await $(C.wait(600));
  put(d, { gb: true });
  letGo(gs[1]);
  set(X, boy, "stand", -1);
  await $(go(X, boy, standFor(boy, "low", door + AT.big + 4, -1), 20, "w0", "low", -1));
  await $(C.wait(300));
  put(d, { carrot: "" });
  let stump = hold(X, boy, "stump");
  await $(C.wait(700));
  set(X, boy, "stand", -1);
  await $(go(X, boy, door + 46, 20, "w0", "up", -1));
  await $(C.wait(2200));
  set(X, boy, "hip", -1);
  await $(C.wait(600));
  letGo(stump);
  boy.el.dataset.pocket = "1";
  await $(C.wait(700));
  // he takes his presents up again, and both carry them in
  set(X, boy, "stand", -1);
  await $(go(X, boy, standFor(boy, "low", door + AT.big - 4, -1), 20, "w0", "low", -1));
  put(d, { gb: false });
  let g2 = hold(X, boy, "ginger");
  await $(C.wait(500));
  set(X, boy, "pick", -1);
  g2 = move(X, g2, boy, "ginger", beside);
  await $(C.wait(300));
  put(d, { ob: false });
  hold(X, boy, "orange", inFar);
  await $(C.wait(500));
  await $(Promise.all([go(X, girl, door - 12, 30, "h0", "fwd", 1), go(X, boy, door + 12, 26, "h0", "fwd", -1)]));
  await $(C.wait(300));
  await $(swing(X, d, doorway(X, door), [girl, boy], false));
  await $(C.wait(800));
  return true;
}
// ---- little: the baker's brioche men
async function little(X) {
  const { C, S } = X, y = X.y, { d, left } = bakery(X);
  await $(C.wait(700));
  const girl = person_(X, "girl", false), boy = person_(X, "boy", false), baker = person_(X, "baker", false);
  const door = left + 138, gx = left + 80, bx = left + 24, way = { x0: left + 126, w: 26 };
  await $(Promise.all([comeIn(X, girl, gx - 16, y, 1), comeIn(X, boy, bx - 16, y, 1)]));
  await $(Promise.all([go(X, girl, gx, 24), go(X, boy, bx, 24)]));
  C.place(baker, door, y, -1);
  set(X, baker, "chest", -1);
  const tray = hold(X, baker, "tray", { at: [PC * 2 + 16, 60], look: "tray" });
  await $(swing(X, d, way, [baker], true));
  const near = gx + 40;
  await $(go(X, baker, near, 24, "c0", "chest", -1));
  await $(C.wait(1200));
  // one for her brother, both touching it
  set(X, girl, "out", 1);
  await $(C.wait(600));
  let m1 = hold(X, girl, "brioche");
  setFrame(tray.el, S.tray, 1);
  await $(C.wait(700));
  set(X, girl, "fwd", -1);
  set(X, boy, "fwd", 1);
  await $(go(X, girl, boy.x + 36, 18, "h0", "fwd", -1));
  await $(C.wait(700));
  letGo(m1);
  let mine = hold(X, boy, "brioche");
  await $(C.wait(600));
  // and one for herself
  set(X, girl, "stand", 1);
  await $(go(X, girl, gx, 22, "w0", "out", 1));
  await $(C.wait(400));
  let hers = hold(X, girl, "brioche");
  setFrame(tray.el, S.tray, 2);
  await $(C.wait(700));
  set(X, girl, "fwd", 1);
  // he looks it in the raisin eyes
  set(X, boy, "look", 1);
  await $(C.wait(2200));
  // and takes a foot first: the foot at his mouth, his hand beside it
  set(X, boy, "bite", 1);
  const [mx, my] = [(PC + 4) * 2 + 2, (PH - BUILD.boy.legs - BUILD.boy.torso - 2) * 2 + 2];
  mine = move(X, mine, boy, "brioche", { at: [mx - 4 + S.brioche.w / 2, my - 14 + S.brioche.h - 4] });
  await $(C.wait(900));
  setFrame(mine.el, S.brioche, 1);
  mine.el.dataset.bitten = "1";
  await $(C.wait(500));
  set(X, boy, "look", 1);
  mine = move(X, mine, boy, "brioche", { f: 1, oy: -4 });
  mine.el.dataset.bitten = "1";
  await $(C.wait(2600));
  await $(go(X, baker, door, 30, "c0", "chest", -1));
  await $(swing(X, d, way, [baker], false));
  const off = girl.x + 40;
  await $(Promise.all([girl, boy].map((a) => go(X, a, a.x - off, paceFor(off, 30), "w0", "stand", -1))));
  return true;
}
// ---- round: by daylight, from door to door
async function round(X) {
  const { C } = X, y = X.y, { d, door } = house(X, {});
  await $(C.wait(600));
  const saint = saintOf(X), donkey = donkeyOf(X);
  const stop = door + 58, far = Math.min(door + 138, X.card.r - 30), start = Math.max(X.card.r - 90, stop + 14);
  const v = paceFor(start - stop, 26);
  // the orange for the little one is already in his glove
  let orange = hold(X, saint, "orange");
  await $(Promise.all([comeIn(X, saint, start, y, -1), comeIn(X, donkey, start + 68, y, -1)]));
  await $(Promise.all([go(X, saint, stop, v), go(X, donkey, far, paceFor(start + 68 - far, 26))]));
  // 1: three knocks with the crook
  set(X, saint, "knockA", -1);
  for (let i = 0; i < 3; i++) {
    await $(C.wait(380));
    set(X, saint, "knockB", -1);
    saint.el.dataset.knock = String(i + 1);
    await $(C.wait(300));
    set(X, saint, "knockA", -1);
  }
  await $(C.wait(300));
  set(X, saint, "stand", -1);
  // 2: the mother opens and stands in the doorway, the children behind her skirt
  const girl = person_(X, "girl", false), boy = person_(X, "boy", false), mum = person_(X, "mother", false);
  C.place(girl, door + 12, y - 3, 1); C.place(boy, door - 12, y - 3, 1); C.place(mum, door, y, 1);
  set(X, girl, "stand", 1); set(X, boy, "stand", 1); set(X, mum, "stand", 1);
  mum.el.parentNode.appendChild(mum.el);
  await $(swing(X, d, doorway(X, door), [mum, girl, boy], true));
  await $(C.wait(900));
  set(X, saint, "bend", -1);
  await $(C.wait(1700));
  // 3: the girl's verse, hands behind her back
  girl.el.parentNode.appendChild(girl.el);
  C.place(girl, girl.x, y, 1);
  await $(go(X, girl, door + 18, 14, "w0", "behind", 1));
  for (let i = 0; i < 8; i++) {
    set(X, girl, i % 2 ? "behind" : "say", 1);
    set(X, saint, "bow", -1);
    await $(C.wait(420));
  }
  set(X, girl, "behind", 1);
  for (let i = 0; i < 2; i++) { set(X, saint, "nod", -1); await $(C.wait(450)); set(X, saint, "bend", -1); await $(C.wait(450)); }
  set(X, saint, "stand", -1);
  // 4: the brother's carrot stump, out of his pocket and on a flat palm
  boy.el.parentNode.appendChild(boy.el);
  C.place(boy, boy.x, y, 1);
  set(X, boy, "hip", 1);
  let stump = hold(X, boy, "stump");
  await $(C.wait(600));
  const muzzle = far - 40;
  await $(go(X, boy, muzzle - 22, 55, "h0", "palm", 1));
  // his sister steps back to their mother, where he stood
  await $(go(X, girl, door - 12, 30, "w0", "stand", 1));
  stump = move(X, stump, boy, "stump", { ox: 2 });
  await $(C.wait(1500));
  set(X, donkey, "down", -1);
  await $(C.wait(800));
  letGo(stump);
  const h = HEADS.down, eaten = hold(X, donkey, "stump", { at: [h[2] * 2 + 2, h[3] * 2 + 6] });
  await $(C.wait(300));
  set(X, donkey, "mid", -1);
  seat(donkey, Object.assign(eaten, { o: { at: [HEADS.mid[2] * 2 + 2, HEADS.mid[3] * 2 + 6] } }));
  await $(C.hold([[donkey, [DNAMES.indexOf("mid"), DNAMES.indexOf("chew")], -1]], 1500, 300));
  letGo(eaten);
  set(X, donkey, "stand", -1);
  // and an orange from the saint
  set(X, boy, "stand", -1);
  await $(go(X, boy, saint.x - 46, 30, "w0", "out", 1));
  set(X, saint, "offer", -1);
  await $(C.wait(900));
  letGo(orange);
  orange = hold(X, boy, "orange");
  await $(C.wait(500));
  set(X, saint, "stand", -1);
  set(X, boy, "nose", 1);
  orange = move(X, orange, boy, "orange", { ox: 2 });
  await $(C.wait(1600));
  // back in through the door, and the two walk on together
  set(X, boy, "chest", -1);
  orange = move(X, orange, boy, "orange", {});
  mum.el.parentNode.appendChild(mum.el);
  await $(Promise.all([go(X, girl, door + 12, 24, "w0", "stand", -1), go(X, boy, door - 12, 30, "c0", "chest", -1)]));
  set(X, girl, "stand", 1); set(X, boy, "chest", 1);
  await $(C.wait(300));
  await $(swing(X, d, doorway(X, door), [mum, girl, boy], false));
  await $(leaveTogether(X, donkey, saint));
  return true;
}
// ---- rest: the step under the lamp, and a mouse
async function rest(X) {
  const { C, P, S, card } = X, y = X.y, { d, door } = house(X, { small: true, peel: true, crumb: true, prints: true });
  await $(C.wait(1800));
  const mouse = C.actor(S.mouse, "mouse");
  mouse.el.style.opacity = "0";
  const crumbX = door + AT.small + 4, from = Math.min(card.r - 20, crumbX + 110);
  C.place(mouse, from, y - 3, -1);
  C.pose(mouse, 0, -1);
  await $(fadeTo(X, mouse, 1, 500));
  const to = crumbX + 14;
  mouse.x = to;
  await $(C.move(mouse.el, [C.at(mouse, from, mouse.y), C.at(mouse, to, mouse.y)], Math.max(1800, (from - to) * 22)));
  await $(C.wait(700));
  put(d, { crumb: false });
  C.pose(mouse, 1, -1);
  const crumb = wearFrame(mouse.el, S.crumb, 16, 6, "crumb");
  for (let i = 0; i < 9; i++) {
    await $(C.move(mouse.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0px)" }], 340));
  }
  crumb.remove();
  await $(C.wait(1200));
  // and back the way it came, gone at the far end
  C.pose(mouse, 0, 1);
  const back = Math.min(card.r - 6, from + 40);
  mouse.x = back;
  const run_ = C.move(mouse.el, [C.at(mouse, to, mouse.y), C.at(mouse, back, mouse.y)], (back - to) * 16);
  await $(C.wait(Math.max(0, (back - to) * 16 - 500)));
  await $(Promise.all([run_, fadeTo(X, mouse, 0, 500)]));
  return true;
}
// ---- no card wide enough: along the bottom of the screen
async function stroll(X) {
  retireSet(X.run);
  const { C, P, run } = X, y = innerHeight - 2, W = innerWidth, night = X.P.night;
  let list, gap;
  if (night) {
    const donkey = donkeyOf(X), saint = saintOf(X);
    list = [[donkey, 0, "w0", "stand"], [saint, P.storm ? -20 : -28, P.storm || P.windy ? "w0" : "n0", "stand"]];
  } else {
    const girl = person_(X, "girl", false), boy = person_(X, "boy", false);
    list = [[girl, 0, "h0", "fwd"], [boy, -40, "h0", "fwd"]];
  }
  // right to left for the pair (they come from the longer side), left to right for the children
  const d = night ? -1 : 1, x0 = night ? W + 40 : -40, x1 = night ? -90 : W + 90, speed = paceFor(Math.abs(x1 - x0), 40);
  for (const [a, off, walk] of list) { C.place(a, x0 + d * off, y, d); set(X, a, walk, d); }
  if (!night) for (const [a] of list) hold(X, a, "ginger", { pose: "fwd" });
  await $(Promise.all(list.map(async ([a, off, walk, end]) => {
    fadeTo(X, a, 1, 700).then(() => {}, () => {});
    await $(go(X, a, x1 + d * off, speed, walk, end, d));
    return true;
  })));
  return true;
}

const SCENES = { road, bakery: bakeryScene, shoes, wait: waiting, visit, find, little, round, rest };

async function saintNicolas(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "saintNicolas"), P = lookOf(ctx), { scene, mark } = nextScene(ctx, D.st), S = sprites();
  const card = cardFor(run);
  if (!card) retireSet(run);
  if (mark) diaryMark(D, mark[0], mark[1]);
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  return castPass(run, { legs: card ? [cardLeg(card, 1, 14)] : null, speed: 40, cycle: 560 }, async (C) => {
    const X = { run, ctx, P, S, C, D, card, y, look: LOOKS.of(ctx) };
    run.stage.dataset.snScene = card ? scene : "stroll";
    if (!(await C.wait(250))) return false;
    return card ? SCENES[scene](X) : stroll(X);
  });
}

defineSeason({
  id: "saint-nicolas-fr",
  name: "Saint-Nicolas",
  since: "0.3.4",
  version: 2,
  aka: ["La Saint-Nicolas", "Nikloos"],
  cultures: ["france"],
  region: ["Grand Est", "Hauts-de-France"],
  date: DATE.fixed(12, 6),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: saintNicolas,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "afternoon" },
    actor: { name: "Saint Nicholas in his red cape", select: '[data-sf-actor="saint"]' },
    decor: { name: "the doorstep", id: "sn-house", min: 1 },
  },
  internals: { ART, SN_PAL, TABLE, AT, KIN, PPOSE, SPOSE, DPOSE, BRIOCHE, CARROT, GLASS, cloakOf, sheetName, sheetSaint, donkeyName, sceneOf, nextScene, lookOf, paceFor, doorIn, sprites },
});
} // end of the show's own code
}
