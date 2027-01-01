// procka-rs: Pročka, the last Sunday before Lent in Sirinićka Župa (a masked wedding party with a banner, a big drum, horses and a carriage; two old neighbours deck the drum, end up hand in hand and light one torch from the other)
//
// The wedding party is the carnival wedding of Prince Marko, played by young
// men only, the bride too. No figure is singled out as him, there is no mock
// priest and no wedding rite. The two neighbours, the hen, the ribbons, the
// scarf and the hours before and after are the show's own. No umbrellas:
// every hand is busy, so rain brings hooded coats drawn by the show. Flames
// are one steady picture; a whirled torch stays beside and above its holder.

// ---- art
const PR_PAL = {
  ...PAL, s: "#e2ab82", k: "#1d1a20", d: "#93392f", y: "#2e2118", Y: "#d8b45a", g: "#b5b3ad",
  A: "#6b4a2f", c: "#e6dcc0", q: "#9a9ea8", F: "#35333a", T: "#55463a", V: "#4e3566", P: "#a7a9ad", n: "#f4f2ec",
  R: "#7a2b2b", G: "#3f6b42", J: "#7c8088", O: "#b9852f", N: "#e4d6b0", U: "#9c5a34", H: "#f0e8d0", B: "#6e4b2c", K: "#34323a",
  m: "#7c4f2e", w: "#ded5c0", h: "#b89d68", z: "#4a3a24", p: "#efe2bd", r: "#5a2f1a", E: "#2f8f4e", Q: "#d09a2a", Z: "#c8902c",
  l: "#9a7048", X: "#d8301f", v: "#6d4a2e", a: "#6a4526", f: "#f2861e", e: "#ffd65a", x: "#53554a", j: "#8a8275", M: "#e2ab82", i: "#8b8f98", b: "#8a5a34",
};
const COLD_PAL = { ...PR_PAL, M: "#6d5a4a" }; // mittens
const PW = 30, PH = 32, PX = 14, FEET = PH - 1;
const TW = 44, TH = 44, TX = 22, TFEET = TH - 1;
const STEPS = [[-2, 3], [0, 0], [3, -2], [0, 0]];
const DRUM = { cy: FEET - 8, r: 6 };

const blit = (g, rows, dx = 0, dy = 0) => rows.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x + dx, y + dy, ch)));
const thick = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0, y0 + 1, x1, y1 + 1, ch); };
// A horned mask, its face 7 wide with its top at row t: g goat (short horns), b buffalo (wide horns).
function maskOn(g, cx, t, kind, o = {}) {
  const [P, H] = pen(g), tl = o.tilt || 0, dy = (dx) => Math.round(dx * tl);
  const at = (dx, y, ch) => P(cx + dx + (o.wind && y > 6 ? o.wind * Math.floor((y - 5) / 2) : 0), t + y + dy(dx), ch);
  if (o.up) { // pushed up: tipped back on top of the head, the eyes and the face free
    for (const s of [-1, 1]) {
      if (kind === "b") { for (let i = 4; i <= 9; i++) at(s * i, -1, "h"); at(s * 8, -2, "h"); at(s * 9, -2, "h"); at(s * 10, -2, "h"); at(s * 10, -3, "z"); }
      else { at(s * 3, -4, "h"); at(s * 4, -5, "h"); at(s * 4, -6, "h"); at(s * 5, -7, "z"); }
    }
    for (let y = -3; y <= 0; y++) for (let x = -4; x <= 4; x++) if (!(y === -3 && Math.abs(x) === 4)) at(x, y, y === 0 ? ((x & 1) ? "w" : "c") : "m");
    for (const x of [-2, 2]) { at(x, -2, "k"); at(x + Math.sign(x), -2, "k"); }
    return;
  }
  if (kind === "b") for (const s of [-1, 1]) {
    for (let i = 4; i <= 9; i++) { at(s * i, 2, "h"); at(s * i, 3, i < 7 ? "h" : "."); }
    at(s * 9, 1, "h"); at(s * 10, 0, "h"); at(s * 10, -1, "z"); at(s * 8, 1, "h");
  } else for (const s of [-1, 1]) { at(s * 3, 0, "h"); at(s * 3, -1, "h"); at(s * 4, -2, "h"); at(s * 4, -3, "h"); at(s * 5, -4, "z"); at(s * 2, 0, "h"); }
  // turned away: the back of the hood, shaggy wool, no face and no beard
  if (o.back) { for (let y = 1; y <= 9; y++) for (let x = -4; x <= 4; x++) if (!(y === 1 && Math.abs(x) === 4)) at(x, y, y < 4 ? "m" : (x + y) % 3 ? "w" : "m"); return; }
  for (let y = 1; y <= 5; y++) for (let x = -4; x <= 4; x++) if (!(y === 1 && Math.abs(x) === 4)) at(x, y, "m");
  for (let x = -3; x <= 3; x += 2) at(x, 0, "w");
  for (const x of [-3, -2, 2, 3]) { at(x, 2, "k"); at(x, 3, "k"); }
  at(0, 3, "v"); at(0, 4, "v");
  for (let y = 5; y <= 10; y++) for (let x = -5; x <= 5; x++) if (Math.abs(x) <= 12 - y && !(y === 5 && Math.abs(x) < 3)) at(x, y, (x + y) % 3 ? "w" : "c");
  H(cx - 1, cx + 1, t + 7, "r");
  if (o.wet) for (let x = -5; x <= 5; x += 2) { at(x, 8, "i"); at(x, 9, "w"); at(x, 10, "i"); }
}
function drumOn(g, cx, cy, r = DRUM.r) {
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = Math.sqrt(x * x + y * y);
    if (d <= r + 0.3) px(g, cx + x, cy + y, d > r - 1.2 ? "r" : "p");
  }
  for (const [x, y] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) px(g, cx + x, cy + y, "v");
}
// A torch in a hand at (x, y): a bundle of bark as long as a forearm, one steady flame. tilt: leaning forward.
function torchOn(g, x, y, lit, tilt = 0, low = 0, wind = 0) {
  const [P, H] = pen(g);
  let top = y - 5, tx = x + 5 * tilt;
  for (let i = -1; i <= 5; i++) { H(x + i * tilt, x + i * tilt + 1, y - i, i % 2 ? "a" : "v"); }
  if (!lit) return;
  const rows = low ? ["..f.", ".fef", "feef", ".ff."] : ["..f.", ".ff.", ".fef", "ffef", "feef", ".ff."];
  rows.forEach((row, i) => [...row].forEach((ch, k) => ch !== "." && P(tx - 1 + k + wind * Math.round((rows.length - 1 - i) / 2), top - rows.length + 1 + i, ch)));
}

// Who wears what. h: height; w: half width at the shoulder; coat; legs; skirt; hair; head: cap, scarf, bare.
const CAST = {
  man: { h: 27, w: 3, coat: "A", sleeve: "c", legs: "T", head: "cap", hair: "g", shirt: "c", vest: true, nose: true },
  woman: { h: 20, w: 4, coat: "V", sleeve: "V", legs: "V", head: "scarf", scarf: "n", skirt: "V", apron: "P", round: true },
  standard: { h: 24, w: 4, coat: "R", sleeve: "R", legs: "T", head: "bare", hair: "y" },
  drummer: { h: 24, w: 5, coat: "G", sleeve: "G", legs: "K", head: "bare", hair: "y" },
  bride: { h: 24, w: 5, coat: "N", sleeve: "N", legs: "N", head: "scarf", scarf: "H", skirt: "N", apron: "U" },
  goat: { h: 24, w: 4, coat: "J", sleeve: "J", legs: "T", head: "bare", hair: "y", mask: "g" },
  buff: { h: 24, w: 4, coat: "O", sleeve: "O", legs: "v", head: "bare", hair: "a", mask: "b" },
  mother: { h: 23, w: 4, coat: "J", sleeve: "J", legs: "J", head: "bare", hair: "a", skirt: "J", bun: true },
  stout: { h: 24, w: 6, coat: "K", sleeve: "K", legs: "T", head: "bare", hair: "g", shirt: "c" },
};

// A pose: legs (a step 0-3, "one", "stamp", "jump", "tip"), face R F L B, near/far hands [dx, height over the feet].
const POSE = (name, c) => {
  const hip = c.h - 16, up = c.h - 9, rest = { near: [5, up - 7], far: [-5, up - 7] };
  const p = { legs: "stand", face: "R", ...rest };
  const set = (o) => Object.assign(p, o);
  const w = /^(walk|rwalk|twalk|uwalk|cwalk|uarm|tip|nwalk|hwalk|rtwalk)(\d)$/.exec(name);
  if (w) {
    const k = w[1] === "walk" || w[1] === "tip" ? +w[2] : +w[2] * 2;
    set({ legs: k, near: [5 + (k === 0 ? 1 : k === 2 ? -1 : 0), up - 7], far: [-5 + (k === 0 ? -1 : k === 2 ? 1 : 0), up - 7] });
    if (w[1] === "rwalk") set({ near: [9, up + 5] });
    if (w[1] === "twalk" || w[1] === "uwalk") set({ near: [12, up - 5], torch: w[1] === "twalk" ? 1 : 0 });
    if (w[1] === "hwalk") set({ near: [11, up + 6], torch: 1 });
    if (w[1] === "rtwalk") set({ far: [-12, up - 5], torch: 1, torchFar: true });
    if (w[1] === "cwalk") set({ near: [8, up - 6], far: [-6, up - 6], maskAt: "chest" });
    if (w[1] === "uarm") set({ near: [6, up - 6], maskAt: "arm" });
    if (w[1] === "tip") set({ face: "R", lift: k % 2 ? 0 : 2, near: [6, up - 6], maskAt: "arm" });
    if (w[1] === "nwalk") set({ maskAt: "none" });
  }
  const more = {
    front: { face: "F" }, lookL: { face: "L" }, lookR: { face: "R" }, back: { face: "B" },
    raise: { near: [8, up + 7] },
    hands0: { face: "F", near: [9, 10], far: [-9, 10] }, hands1: { face: "F", legs: 0, near: [9, 10], far: [-9, 10] },
    handsR: { face: "R", near: [9, 10], far: [-9, 10] }, handsL: { face: "L", near: [9, 10], far: [-9, 10] },
    handsR1: { face: "R", legs: 2, near: [9, 10], far: [-9, 10] }, handsL1: { face: "L", legs: 2, near: [9, 10], far: [-9, 10] },
    ofront: { face: "F", near: [7, up - 5], far: [-7, up - 5] },
    reach: { near: [9, 11] }, reachLook: { near: [9, 11], face: "F" }, pocket: { near: [2, up - 6] }, pocketOut: { near: [6, up - 5], flap: true },
    neck: { near: [3, up + 2] },
    clap0: { face: "F", near: [5, up - 1], far: [-5, up - 1] }, clap1: { face: "F", near: [1, up - 2], far: [-1, up - 2] },
    spread: { face: "F", near: [11, up + 3], far: [-11, up + 3] }, spreadOne: { face: "F", legs: "one", near: [11, up + 3], far: [-11, up + 3] },
    hopA: { face: "F", legs: "one", near: [10, up], far: [-10, up] }, hopB: { face: "F", legs: "oneB", near: [10, up], far: [-10, up] },
    stampA: { face: "F", legs: "stamp", near: [8, up - 2], far: [-8, up + 3], wool: 1 }, stampB: { face: "F", near: [8, up + 3], far: [-8, up - 2], wool: 2 },
    jump: { face: "F", legs: "jump", near: [9, up + 8], far: [-9, up + 8] },
    stop: { face: "F", near: [11, up - 2] }, bow: { lean: 4, near: [8, up - 3] }, bowCap: { lean: 4, near: [8, up - 4], cap: "hand" }, nod: { lean: 2 },
    carry: { near: [9, up - 3], far: [6, up - 3] }, carryOut: { near: [11, up - 1], far: [8, up - 1] }, under: { near: [2, up - 5] },
    push: { lean: 3, near: [11, 7] }, bowEnd: { lean: 3 },
    pullR: { near: [9, 10], legs: 0 },
    bare: {}, lift: { near: [11, 11], far: [3, 11], maskAt: "off" }, hold: { near: [8, up - 6], far: [-6, up - 6], maskAt: "chest" },
    knock: { near: [8, up - 6], far: [-6, up - 6], maskAt: "chest", lean: 2 }, side: { face: "F", near: [3, up - 5], far: [-3, up - 5], maskAt: "edge", thin: true },
    don: { face: "F", near: [6, up + 5], far: [-6, up + 5] }, crook: { face: "F", near: [6, up + 5], far: [-6, up + 5], tilt: 0.28 }, fit: { face: "F" },
    uarm: { near: [6, up - 6], maskAt: "arm" }, finger: { near: [10, up - 4], maskAt: "arm" }, hush: { near: [6, up + 1], maskAt: "arm", face: "F", finger: true },
    fan0: { face: "F", near: [8, up + 1], maskAt: "up" }, fan1: { face: "F", near: [10, up + 5], maskAt: "up" },
    // torches: held out, up over the post, low, lit and not
    tstand: { near: [12, up - 5], torch: 1 }, ustand: { near: [12, up - 5], torch: 0 }, hstand: { near: [11, up + 6], torch: 1 }, tmeet: { near: [10, 13], torch: 1, tilt2: 0.6 }, umeet: { near: [10, 13], torch: 0, tilt2: 0.6 },
    tlow: { near: [12, up - 7], torch: 1, low: 1 }, tpush: { lean: 3, near: [11, 9], torch: 1, down: true },
    upocket: { near: [12, up - 5], torch: 0, far: [-4, up - 7], flap: true }, tnod: { near: [12, up - 5], torch: 1, lean: 2 }, rtstand: { far: [-12, up - 5], torch: 1, torchFar: true }, rtnod: { far: [-12, up - 5], torch: 1, torchFar: true, lean: 2 }, tfront: { face: "F", near: [12, up - 5], torch: 1 },
    toe: { face: "R", legs: "toe", near: [9, 10], far: [-9, 10] }, hopM: { face: "L", legs: "one", near: [9, 10], far: [-9, 10] },
  }[name];
  if (more) set(more);
  if (name === "bow" || name === "push" || name === "tpush") p.hip = hip;
  return p;
};

// One person. L: the weather's clothes { wet, wind (-1 0 1), hot, cold }.
function personFrame(who, name, L = {}, arms = true) {
  const c = CAST[who], p = POSE(name, c), g = grid(PW, PH), [P, H, V] = pen(g);
  const lift = p.lift || 0, feet = FEET - lift, t = feet - c.h + 1, lean = p.lean || 0, up = c.h - 9, sh = feet - up, waist = feet - Math.round(c.h * 0.33);
  const wet = L.wet, coat = wet ? "x" : L.cold && c.jacket ? "j" : (L.cold && (who === "man" || who === "woman") ? "j" : c.coat);
  const sleeve = wet || (L.cold && (who === "man" || who === "woman")) ? coat : c.sleeve;
  const w = p.thin ? 3 : c.w, cx = PX, hx = cx + lean;
  const dxAt = (y) => (y < waist ? Math.round((lean * (waist - y)) / Math.max(1, waist - sh)) : 0);
  const arm = ([ax, ah], far) => {
    const s0 = cx + dxAt(sh) + (far ? -w + 1 : w - 1), x1 = cx + ax + dxAt(sh), y1 = feet - ah;
    const mx = Math.round((s0 + x1) / 2 + (far ? -1 : 1)), my = Math.round((sh + 1 + y1) / 2 + 1);
    thick(g, s0, sh + 1, mx, my, sleeve);
    thick(g, mx, my, x1, y1, L.hot && !c.skirt ? "s" : sleeve);
    H(x1, x1 + 1, y1, "M"); H(x1, x1 + 1, y1 + 1, "M");
  };
  // legs
  if (c.skirt) {
    for (let y = waist; y <= feet - 2; y++) {
      const flare = Math.min(c.round ? 2 : 1, Math.floor((y - waist) / 3)), blow = L.wind && y > feet - 6 ? L.wind : 0;
      H(cx - w - flare + Math.min(0, blow * 2), cx + w + flare + Math.max(0, blow * 2), y, wet ? "x" : c.skirt);
    }
    if (c.apron) for (let y = waist + 1; y <= feet - 3; y++) H(cx - 2, cx + 3, y, c.apron);
    const st = typeof p.legs === "number" ? STEPS[p.legs] : [0, 0];
    H(cx - 3 + st[0], cx - 1 + st[0], feet, "k"); H(cx + 1 + st[1], cx + 3 + st[1], feet, "k");
    if (p.legs === "toe") { thick(g, cx - 5, feet - 4, cx - 11, feet - 2, "v"); H(cx - 13, cx - 10, feet - 1, "k"); H(cx - 13, cx - 10, feet, "k"); }
    V(cx - 2 + st[0], feet - 1, feet - 1, "v"); V(cx + 2 + st[1], feet - 1, feet - 1, "v");
  } else {
    const st = typeof p.legs === "number" ? STEPS[p.legs] : p.legs === "stamp" ? [-4, 4] : p.legs === "jump" ? [-4, 4] : [0, 0];
    const leg = (x0, dx, short, ch) => {
      const n = feet - waist - short;
      for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (dx * i) / Math.max(1, n)); H(x, x + 1, waist + i, i >= n - 1 ? "k" : ch); if (i === n) P(x + 2, waist + i, "k"); }
    };
    const one = p.legs === "one" ? [0, 4] : p.legs === "oneB" ? [4, 0] : p.legs === "jump" ? [3, 3] : [0, 0];
    leg(cx - 3, st[0], one[0], c.legs); leg(cx + 1, st[1], one[1], c.legs);
  }
  if (arms) arm(p.far, true);
  // body
  for (let y = sh - 1; y <= waist + (c.vest ? 3 : 0); y++) {
    const d = dxAt(y), belly = c.round && y > sh + 2 ? 1 : who === "stout" && y > sh + 3 ? 1 : 0, narrow = y === sh - 1 ? 1 : 0;
    H(cx - w + narrow - belly + d, cx + w - narrow + belly + d, y, coat);
  }
  const open = (c.shirt && !wet) || L.hot || (wet && c.shirt) || L.cold && (who === "man" || who === "woman");
  if (c.vest || open) for (let y = sh; y <= waist; y++) H(cx + dxAt(y), cx + 1 + dxAt(y), y, c.shirt || (who === "woman" ? c.coat : "c"));
  if (wet && c.vest) for (let y = sh; y <= waist; y++) H(cx - 1 + dxAt(y), cx + 2 + dxAt(y), y, y < sh + 3 ? "c" : "A");
  if (c.vest) { H(cx - 3, cx - 2, waist - 1, "v"); H(cx + 3, cx + 4, waist - 1, "v"); }
  if (c.apron && !c.skirt) H(cx - 2, cx + 3, waist + 1, c.apron);
  if (c.apron && c.skirt) { H(cx - 3, cx + 4, waist, c.apron); H(cx, cx + 2, waist + 2, "i"); }
  // head
  const face = p.face, fx = cx + lean + (p.thin ? 0 : 0);
  H(fx - 1, fx + 1, t + 7, "s");
  for (let y = 1; y <= 6; y++) H(fx - 3 + (y === 6 ? 1 : 0), fx + 3 - (y === 6 ? 1 : 0), t + y, "s");
  const eyes = face === "R" ? [0, 2] : face === "L" ? [-2, 0] : [-2, 2];
  const mouth = face === "R" ? [1, 2] : face === "L" ? [-2, -1] : [-1, 1];
  if (face !== "B") {
    for (const e of eyes) P(fx + e, t + 3, "k");
    H(fx + mouth[0], fx + mouth[1], t + 5, "d");
    if (c.nose && face !== "F") { const s = face === "R" ? 1 : -1; P(fx + 4 * s, t + 3, "s"); P(fx + 4 * s, t + 4, "s"); P(fx + 5 * s, t + 4, "s"); }
    if (c.nose && face === "F") P(fx, t + 4, "d");
  }
  const back = face === "B";
  if (c.head === "scarf") {
    const col = c.scarf;
    H(fx - 3, fx + 3, t, col); H(fx - 4, fx + 4, t + 1, col);
    for (let y = 2; y <= 6; y++) { P(fx - 4, t + y, col); P(fx + 4, t + y, col); if (face !== "R") P(fx + 3, t + y, y > 4 ? col : "s"); }
    H(fx - 2, fx + 2, t + 7, col);
    if (back) for (let y = 2; y <= 7; y++) H(fx - 4, fx + 4, t + y, col);
    if (L.wind) thick(g, fx + 4 * L.wind, t + 5, fx + 8 * L.wind, t + 7, col);
    if (L.wet) { const sw = who === "bride" ? "i" : "x"; H(fx - 4, fx + 4, t, sw); H(fx - 5, fx + 5, t + 1, sw); for (let y = 2; y <= 9; y++) { P(fx - 5, t + y, sw); P(fx + 5, t + y, sw); } }
  } else {
    const hair = c.hair;
    H(fx - 3, fx + 3, t + 1, hair); H(fx - 2, fx + 2, t, hair);
    const side = face === "L" ? 3 : -3;
    for (let y = 2; y <= 3; y++) P(fx + side, t + y, hair);
    if (back) for (let y = 1; y <= 5; y++) H(fx - 3, fx + 3, t + y, hair);
    if (c.bun) { H(fx - 5, fx - 4, t + 1, hair); H(fx - 5, fx - 4, t + 2, hair); V(fx - 4, t + 3, t + 6, hair); V(fx + 4, t + 2, t + 4, hair); }
    if (c.head === "cap" && p.cap !== "hand") { H(fx - 3, fx + 3, t - 1, "F"); H(fx - 4, fx + 4, t, "F"); H(fx - 4, fx + 4, t + 1, "F"); P(face === "L" ? fx - 5 : fx + 5, t + 1, "F"); }
    if (wet && !c.mask) {
      H(fx - 3, fx + 3, t - 1, "x"); H(fx - 4, fx + 4, t, "x");
      for (let y = 1; y <= 7; y++) { P(fx - 4, t + y, "x"); P(fx + 4, t + y, "x"); if (y > 5) { P(fx - 3, t + y, "x"); P(fx + 3, t + y, "x"); } }
    }
  }
  // the old man's grey scarf is worn on top (an overlay), so it can come off
  if (c.mask) {
    const at = p.maskAt || "on";
    if (name === "bare" || at === "none") { /* bareheaded */ }
    else if (at === "on") maskOn(g, fx + (face === "L" ? -2 : face === "R" ? 2 : 0), t, c.mask, { wet: L.wet, wind: L.wind, tilt: p.tilt, back: face === "B" });
    else if (at === "up") maskOn(g, fx, t, c.mask, { up: true });
    else if (at === "chest") maskOn(g, cx + 1, sh, c.mask, { wet: L.wet });
    else if (at === "off") maskOn(g, cx + 7, feet - 13, c.mask, { wet: L.wet });
    else if (at === "arm") maskOn(g, cx - 4, sh + 3, c.mask, { wet: L.wet, tilt: -0.2 });
    else { for (let y = sh; y <= sh + 7; y++) H(cx + 3, cx + 5, y, "m"); V(cx + 2, sh + 2, sh + 9, "w"); H(cx + 3, cx + 4, sh + 8, "w"); P(cx + 4, sh + 2, "k"); line(g, cx + 4, sh - 1, cx + 7, sh - 5, "h"); line(g, cx + 5, sh - 1, cx + 8, sh - 5, "h"); P(cx + 8, sh - 6, "z"); line(g, cx + 5, sh + 6, cx + 9, sh + 8, "h"); }
    if (p.wool) for (const [x, y] of p.wool === 1 ? [[-8, 8], [8, 6], [-10, 3]] : [[9, 9], [-7, 4], [10, 2]]) { H(cx + x, cx + x + 1, t + y, "w"); P(cx + x, t + y + 1, "c"); }
  }
  if (L.wind && c.head !== "scarf" && !c.mask) P(fx + 4 * L.wind, t + 1, c.hair || "y");
  if (L.wind && !c.skirt) thick(g, cx + w * L.wind, waist - 2, cx + (w + 3) * L.wind, waist, coat);
  if (arms) arm(p.near, false);
  if (p.cap === "hand") { const x = cx + p.near[0] + lean, y = feet - p.near[1]; H(x - 2, x + 3, y + 2, "F"); H(x - 1, x + 2, y + 3, "F"); }
  if (p.flap) { const x = cx - 1, y = waist + 1; H(x - 4, x - 2, y, "c"); H(x - 4, x - 3, y + 1, "c"); P(x - 4, y + 2, "c"); }
  if (p.finger) { V(cx + p.near[0], feet - p.near[1] - 2, feet - p.near[1], "M"); }
  if (p.torch != null && p.down) { for (let i = 0; i < 8; i++) H(cx + p.near[0] + lean + Math.floor(i / 4), cx + p.near[0] + lean + Math.floor(i / 4) + 1, feet - p.near[1] + i, i % 2 ? "a" : "v"); }
  else if (p.torch != null) torchOn(g, cx + (p.torchFar ? p.far : p.near)[0] + lean, feet - (p.torchFar ? p.far : p.near)[1], p.torch, p.tilt2 || 0, p.low || L.wet, L.wind || 0);
  return out(g);
}

// The drummer: the drum before him (front, or forward as he walks), or on his back; one stick.
function drumFrame(name, L = {}) {
  const g = grid(PW, PH), [, H] = pen(g);
  const m = /^(walk|bwalk)(\d)$/.exec(name), k = m ? +m[2] : null;
  const back = /^b(walk|stand)/.test(name), front = !m && !back;
  const body = front ? name === "lookL" || name === "lookR" ? name : "front" : name === "bstand" ? "lookR" : `walk${k}`;
  const dx = front ? PX : back ? PX - 7 : PX + 4, cy = DRUM.cy, coat = L.wet ? "x" : "G";
  if (back) drumOn(g, dx, cy - 4);
  blit(g, personFrame("drummer", body, L, false));
  const hands = (x, y) => { H(x, x + 1, y, "M"); H(x, x + 1, y + 1, "M"); };
  if (back) {
    line(g, PX + 3, FEET - 15, PX - 3, cy - 8, "v");
    thick(g, PX + 4, FEET - 14, PX + 3, FEET - 10, coat); hands(PX + 3, FEET - 10);
    thick(g, PX - 3, FEET - 14, PX - 2, FEET - 10, coat); hands(PX - 2, FEET - 10);
    return out(g);
  }
  line(g, PX - 4, FEET - 16, dx + 3, cy - 5, "v");
  drumOn(g, dx, cy);
  const up = { beat0: [11, 21], beat1: [9, 16], great: [9, 26], soft: [12, 17], softUp: [12, 20], walk0: [11, 22], walk1: [10, 18], walk2: [9, 16], walk3: [10, 18] }[name] || [10, 16];
  const hx = PX + up[0] + (front ? 0 : 1), hy = FEET - up[1];
  thick(g, PX + 4, FEET - 14, PX + 8, FEET - 13, coat);
  thick(g, PX + 8, FEET - 13, hx, hy, coat);
  const tip = name === "great" ? [hx + 1, hy - 6] : name === "beat0" || name === "walk0" ? [hx - 2, hy - 5] : name === "soft" ? [dx + 4, cy - 5] : name === "softUp" ? [dx + 3, cy - 9] : [dx + 4, cy - 2];
  line(g, hx, hy, tip[0], tip[1], "a");
  H(tip[0] - 1, tip[0], tip[1], "c");
  hands(hx, hy);
  thick(g, PX - 4, FEET - 14, dx - 7, cy - 1, coat);
  hands(dx - 7, cy);
  return out(g);
}

// The standard-bearer and the banner: one cloth of plain ochre on a long pole.
const bannerFrame = (pole, name, L = {}, bodyOnly = false) => {
  const H0 = pole + 6, g = grid(PW + 22, H0), [, H] = pen(g);
  const off = H0 - PH, at = 10, low = pole <= 28;
  const k = /^walk(\d)$/.exec(name), dip = name === "dip" || name === "dip1" ? (name === "dip" ? 8 : 4) / (low ? 2 : 1) : 0;
  const lean = L.wet && L.wind ? 4 : 0;
  const body = personFrame("standard", k ? `walk${k[1]}` : "front", L, false);
  blit(g, body, at, off);
  if (bodyOnly) return out(g);
  const bx = at + PX + 10, foot = H0 - 7, top = H0 - 1 - pole + Math.round(dip / 2), tx = bx + dip + lean * -1;
  line(g, bx, foot, tx, top, "a"); line(g, bx + 1, foot, tx + 1, top, "a");
  const wave = L.wind ? 2 : 0, ph = k ? +k[1] : 0, w = L.wet ? 7 : 12;
  for (let x = 1; x <= w; x++) {
    // wet: the cloth droops away from the pole, each column one unbroken fall
    const dy = wave ? Math.round(Math.sin((x + ph * 2) / 2) * 1.4) : Math.floor(x / (L.wet ? 2 : 6));
    const x0 = !low && (L.wind < 0 || !L.wind) ? tx - x : tx + 1 + x;
    for (let i = 0; i < 9; i++) {
      px(g, x0 - Math.round((dip * i) / pole), top + 1 + i + dy, "Z");
      if (wave) px(g, x0 - Math.round((dip * i) / pole), top + 2 + i + dy, "Z");
    }
  }
  // two arms to the pole; in the heat the sleeves are up
  const arm = (x0, y0, x1, y1) => {
    const mx = Math.round((x0 + x1) / 2), my = Math.round((y0 + y1) / 2);
    thick(g, x0, y0, mx, my, L.wet ? "x" : "R"); thick(g, mx, my, x1, y1, L.hot ? "s" : L.wet ? "x" : "R");
    H(x1, x1 + 2, y1, "M"); H(x1, x1 + 2, y1 + 1, "M");
  };
  arm(at + PX + 3, H0 - 17, bx, H0 - 17);
  arm(at + PX - 4, H0 - 14, bx - 1, H0 - 12);
  return out(g);
};

// The turners: eight places of the whirled torch round a flat ring over the head.
const turnPoint = (i, h) => {
  const a = (i * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a), top = TFEET - h + 1;
  return { dx: (c >= -0.01 ? 1 : -1) * Math.max(7, Math.round(Math.abs(c) * 12)), row: top - 3 - Math.round(s * 2), face: i === 6 ? "F" : i === 2 ? "B" : c > 0 ? "R" : "L", top };
};
function turnFrame(who, i, L = {}) {
  const c = CAST[who], q = turnPoint(i, c.h), g = grid(TW, TH), [, H] = pen(g);
  const name = q.face === "F" ? "front" : q.face === "B" ? "back" : q.face === "R" ? "lookR" : "lookL";
  const body = personFrame(who, name, L, false);
  const near = q.dx > 0;
  // the body without its raised arm's side, then the arm out and up to the torch
  blit(g, body, TX - PX, TH - PH);
  const sh = TFEET - (c.h - 9) + 1, sx = TX + (near ? c.w : -c.w), ex = TX + (near ? 1 : -1) * (c.w + 5), hx = TX + q.dx;
  const arm = L.wet ? "x" : L.cold ? "j" : c.sleeve;
  thick(g, sx, sh, ex, q.top + 6, arm); thick(g, ex, q.top + 6, hx, q.row, arm);
  H(hx, hx + 1, q.row, "M"); H(hx, hx + 1, q.row + 1, "M");
  torchOn(g, hx, q.row, 1, 0, L.wet, L.wind || 0);
  const ox = TX + (near ? -c.w : c.w), rest = TFEET - (c.h - 16);
  thick(g, ox, sh, ox + (near ? -2 : 2), rest - 3, arm); H(ox + (near ? -2 : 1), ox + (near ? -1 : 2), rest - 2, "M");
  return out(g);
}

// The horse and the open carriage with its driver.
function cartFrame(k, wave, L = {}) {
  const g = grid(50, 30), [P, H, V] = pen(g), [s0, s1] = [[-1, 2], [0, 0], [2, -1], [0, 0]][k];
  // the horse faces right
  for (let y = 13; y <= 20; y++) H(29, 43, y, "b");
  for (let y = 7; y <= 15; y++) H(40 + Math.floor((15 - y) / 3), 45 + Math.floor((15 - y) / 4), y, "b");
  H(43, 48, 6, "b"); H(43, 49, 7, "b"); H(43, 49, 8, "b"); H(46, 49, 9, "b"); P(45, 5, "b"); P(43, 5, "a"); P(46, 7, "k"); H(48, 49, 9, "a");
  V(41, 8, 14, "a"); V(40, 10, 14, "a"); V(42, 7, 9, "a");
  V(28, 14, 22, "a"); V(27, 17, 24, "a");
  for (const [x, d] of [[30, s0], [33, s1], [39, s1], [42, s0]]) { line(g, x, 20, x + d, 28, "b"); line(g, x + 1, 20, x + d + 1, 28, "b"); H(x + d, x + d + 1, 28, "k"); H(x + d, x + d + 1, 29, "k"); }
  line(g, 40, 12, 40, 19, "k"); line(g, 34, 13, 34, 20, "k");
  line(g, 16, 19, 34, 17, "v"); line(g, 16, 20, 34, 18, "v");
  // carriage
  for (let y = 16; y <= 21; y++) H(2, 22, y, y === 16 || y === 21 ? "v" : "l");
  V(2, 12, 16, "v"); H(2, 6, 12, "v"); V(22, 13, 16, "v");
  for (const cx of [6, 18]) {
    for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.sqrt(x * x + y * y); if (d <= 5.3 && d > 3.9) P(cx + x, 24 + y, "v"); }
    if (k % 2) { line(g, cx - 3, 21, cx + 3, 27, "a"); line(g, cx + 3, 21, cx - 3, 27, "a"); } else { H(cx - 4, cx + 4, 24, "a"); V(cx, 20, 28, "a"); }
    P(cx, 24, "k");
  }
  // the driver on the seat
  const coat = L.wet ? "x" : "B";
  for (let y = 10; y <= 16; y++) H(13, 18, y, coat);
  H(17, 21, 16, "T"); H(20, 21, 17, "T");
  for (let y = 3; y <= 8; y++) H(13, 18, y, "s");
  H(14, 17, 9, "s"); H(13, 18, 2, "Y"); H(14, 17, 1, "Y"); V(13, 3, 5, "Y");
  P(15, 5, "k"); P(17, 5, "k"); H(16, 17, 7, "d");
  if (L.wet) { H(12, 19, 1, "x"); H(12, 19, 2, "x"); V(12, 3, 9, "x"); V(19, 3, 9, "x"); }
  thick(g, 17, 11, 23, 13, coat); H(23, 24, 13, "M"); line(g, 25, 13, 45, 9, "k");
  if (wave) { thick(g, 13, 11, 9, 6, coat); H(8, 9, 4, "M"); H(8, 9, 5, "M"); } else { thick(g, 13, 11, 15, 15, coat); H(15, 16, 15, "M"); }
  return out(g);
}

const HEN = [
  ["....X.X...", "....XXX...", "....nnn...", "....nknyy.", "n...nnX...", "nn.nnnn...", ".nnnnnnn..", "..nnnnnn..", "...y..y..."],
  ["..........", "..........", "..........", "n......X.X", "nn.nnnXXX.", ".nnnnnnn..", "..nnnnnnn.", "...y..nkyy", ".......X.."],
  ["....X.X...", "....XXX...", "....nnn...", "....nknyy.", "n...nnX...", "nn.nnnn...", ".nnnnnnn..", "..nnnnnn..", "..y....y.."],
  ["....X.X...", "....XXX...", "....nnn...", "....nknyy.", "n...nnX...", "nn.nnnn...", ".nnnnnnn..", "..nnnnnn..", "....yy...."],
  ["..........", "..........", "..........", "....X.X...", "n...XXX...", "nn.nnnnn..", "nnnnnnknn.", ".nnnnnnnn.", "..nnnnnn.."],
];
const HENS = { sit: 0, down: 1, walk0: 2, walk1: 3, sleep: 4 };

// The two gates and the post between them, his the outer one (left). f: open (her gate), mask, drum, win (lit windows).
const GW = 54, GH = 26, OFF = 8;
function gatesFrame(o, snow) {
  const g = grid(GW, GH), [P, H, V] = pen(g), base = GH - 1;
  const lit = (x0, on) => window_(x0 + OFF, on);
  const window_ = (x, on) => { for (let y = base - 22; y <= base - 13; y++) H(x, x + 9, y, "v"); for (let y = base - 21; y <= base - 14; y++) H(x + 1, x + 8, y, on ? "e" : "K"); V(x + 4, base - 21, base - 14, "v"); };
  if (o.win != null) { lit(13, o.win > 1); lit(31, o.win > 0); }
  const plank = (a, b) => { const x0 = a + OFF, x1 = b + OFF; for (let x = x0; x <= x1; x++) V(x, base - 11 - ((x - x0) % 3 === 1 ? 1 : 0), base, (x - x0) % 3 === 2 ? "v" : "l"); H(x0, x1, base - 9, "v"); H(x0, x1, base - 3, "v"); };
  // an open gate someone steps through: dark inside, the leaf swung to one side
  const way = (a, b) => { for (let y = base - 11; y <= base; y++) H(a + OFF, b + OFF, y, "K"); };
  if (o.half) { if (o.his) { way(17, 23); plank(14, 16); } else plank(17, 23); if (o.hers) { way(29, 35); plank(36, 38); } else plank(29, 35); }
  else {
    for (let x = 0; x < 20; x += 3) V(x + 1, base - 8, base, "l");
    H(0, 19, base - 6, "v"); H(0, 19, base - 2, "v");
    if (o.his) { way(13, 23); plank(9, 12); } else plank(12, 23);
    if (o.hers) { way(29, 40); plank(41, 45); } else if (o.open) { V(29 + OFF, base - 11, base, "v"); plank(41, 45); } else plank(29, 41);
  }
  for (let y = base - 17; y <= base; y++) H(24 + OFF, 28 + OFF, y, y === base - 17 ? "l" : "v");
  V(25 + OFF, base - 16, base, "a");
  if (o.mask) maskOn(g, 26 + OFF, base - 13, "b");
  if (o.drum) drumOn(g, 15, base - 6);
  if (snow) for (let x = 0; x < GW; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0) px(g, x, y, "n"); }
  return out(g);
}
const GATES = {
  none: null, shut: {}, rest: { mask: true, drum: true }, restOpen: { mask: true, drum: true, open: true }, openBare: { drum: true, open: true },
  win2: { win: 2 }, win1: { win: 1 }, dark: { win: 0 }, half: { half: true },
  openHis: { his: true }, openHers: { hers: true }, openBoth: { his: true, hers: true }, halfHis: { half: true, his: true }, halfHers: { half: true, hers: true }, halfBoth: { half: true, his: true, hers: true },
  winHers: { win: 2, hers: true }, winBoth: { win: 2, his: true, hers: true },
};
const GATE_KEYS = Object.keys(GATES);
const gateRows = (snow) => GATE_KEYS.map((k) => (GATES[k] ? gatesFrame(GATES[k], snow) : out(grid(GW, GH))));

// Small things. Ribbons hang from the drum's rim; the grey scarf lies over its top.
const ribbon = (ch) => [`${ch}${ch}`, `${ch}${ch}`, `.${ch}`, `${ch}${ch}`, `${ch}.`, `${ch}${ch}`, `.${ch}`];
// the same ribbon blown to one side (-1 left, 1 right), four columns wider
const blown = (ch, d) => ribbon(ch).map((row, i) => { const off = Math.round(i * 0.6); return (".".repeat(d > 0 ? off : 4 - off) + row).padEnd(6, "."); });
const SCARF = ["..qqqqqq..", "qqqqqqqqqq", "qq......qq", "qq.......q", "q........."];
const NECK = ["qqqqqq.", ".qqqqqq", "..qq...", "..qq...", "..qq..."];
// the same scarf with its ends blown to one side
const NECK_W = ["....qqqqqq.", ".....qqqqqq", "...qqqq....", ".qqq.......", "qq........."];
const NECK_E = ["qqqqqq.....", ".qqqqqq....", "....qqqq...", ".......qqq.", ".........qq"];
const BUCKET = ["K.........K", "KKKKKKKKKKK", "KcllllllllK", ".KiiiiiiiK.", ".KiqiiiiiK.", ".KiiiiiiiK.", "..KiiiiiK..", "..KKKKKKK.."];
const STUCK = [["av", "va", "av", "va", "av", "va"]];
const NOTE = [["..eee", "..e.e", "..e..", "eee..", "eee.."]];
const WINDOW = [(() => { const g = grid(14, 14), [, H, V] = pen(g); for (let y = 0; y < 14; y++) H(0, 13, y, y < 3 ? "r" : "P"); for (let y = 5; y <= 11; y++) H(3, 10, y, "e"); V(6, 5, 11, "v"); H(3, 10, 8, "v"); return out(g); })()];

const snowOn = (frames) => snowTop(frames, { rel: true, thick: 2, maxRow: 99, skip: "feMsk" });
// The banner hangs over its bearer: snow lies on the cloth, and on his own head and shoulders too.
function snowSheet(who, L) {
  const all = snowOn(SHEET[who](L));
  if (who !== "banner" && who !== "bannerLow") return all;
  const body = snowOn(SPOSES.map((n) => bannerFrame(who === "banner" ? 36 : 28, n, L, true)));
  return all.map((f, i) => f.map((r, y) => [...r].map((c, x) => (body[i][y] && body[i][y][x] === "n" ? "n" : c)).join("")));
}

// Every figure's sheet by the weather's clothes.
const LOOKS_KEYS = ["plain", "wet", "windW", "windE", "stormW", "stormE", "hot"];
const clothes = (k) => ({ wet: k === "wet" || k.startsWith("storm"), wind: /W$/.test(k) ? -1 : /E$/.test(k) ? 1 : 0, hot: k === "hot" });
const WALKS = ["walk0", "walk1", "walk2", "walk3"];
const POSES = {
  man: [...WALKS, "stand", "front", "lookL", "lookR", "pocket", "pocketOut", "neck", "reach", "reachLook", "handsL", "handsL1", "handsR", "handsR1", "ofront", "bow", "bowCap", "nod", "carry", "carryOut", "push", "tpush", "tstand", "ustand", "tmeet", "umeet", "twalk0", "twalk1", "uwalk0", "uwalk1", "tlow", "upocket", "tnod", "tfront", "raise", "back", "hopM", "hwalk0", "hwalk1", "hstand"],
  woman: [...WALKS, "stand", "front", "lookL", "lookR", "pocket", "reach", "reachLook", "handsL", "handsL1", "handsR", "handsR1", "ofront", "nod", "carry", "under", "push", "tpush", "tstand", "tmeet", "twalk0", "twalk1", "tlow", "tnod", "tfront", "back", "stampA", "toe", "rtwalk0", "rtwalk1", "hwalk0", "hwalk1", "hstand", "rtstand", "rtnod"],
  goat: [...WALKS, "stand", "front", "jump", "spread", "spreadOne", "stampA", "stampB", "hands0", "hands1", "handsR", "nod", "bare", "fan0", "fan1", "pullR"],
  buff: [...WALKS, "stand", "front", "jump", "spread", "spreadOne", "hopA", "hopB", "hands0", "hands1", "back", "lookL", "bare", "lift", "hold", "knock", "side", "don", "crook", "fit", "cwalk0", "cwalk1", "nwalk0", "nwalk1", "uarm0", "uarm1", "uarm", "finger", "hush", "tip0", "tip1", "fan0", "fan1"],
  bride: [...WALKS, "stand", "front", "rwalk0", "rwalk1", "clap0", "clap1", "stop", "hands0", "hands1", "handsR", "pullR", "reach"],
  mother: [...WALKS, "stand", "front", "tlow", "tpush", "twalk0", "twalk1", "hwalk0", "hwalk1", "hstand"],
  stout: [...WALKS, "stand", "front", "tlow", "tpush", "twalk0", "twalk1", "hwalk0", "hwalk1", "hstand"],
};
const DPOSES = [...WALKS, "stand", "front", "lookL", "lookR", "beat0", "beat1", "great", "soft", "softUp", "bwalk0", "bwalk1", "bwalk2", "bwalk3", "bstand"];
const SPOSES = [...WALKS, "stand", "dip", "dip1"];
const CPOSES = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1]];
const SHEET = {
  ...Object.fromEntries(Object.entries(POSES).map(([who, list]) => [who, (L) => list.map((n) => personFrame(who, n, L))])),
  drummer: (L) => DPOSES.map((n) => drumFrame(n, L)),
  banner: (L) => SPOSES.map((n) => bannerFrame(36, n, L)),
  bannerLow: (L) => SPOSES.map((n) => bannerFrame(28, n, L)),
  cart: (L) => CPOSES.map(([k, wave]) => cartFrame(k, wave, L)),
  turnMan: (L) => Array.from({ length: 8 }, (_, i) => turnFrame("man", i, L)),
  turnWoman: (L) => Array.from({ length: 8 }, (_, i) => turnFrame("woman", i, L)),
};
const lazyFrames = (make, extra) => { let done = null; return { get frames() { return done || (done = make()); }, ...extra }; };
const art = (frames, o) => ({ frames, pal: PR_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(SHEET).flatMap(([who, make]) => LOOKS_KEYS.flatMap((k) => {
    const sheet = lazyFrames(() => make(clothes(k)), { pal: PR_PAL }), jacket = ["man", "woman", "turnMan", "turnWoman"].includes(who);
    return [[`${who}_${k}`, sheet], [`${who}_${k}_cold`, lazyFrames(() => (jacket ? make({ ...clothes(k), cold: true }) : sheet.frames), { pal: COLD_PAL })]];
  }))),
  ...Object.fromEntries(Object.keys(SHEET).flatMap((who) => LOOKS_KEYS.map((k) => [`${who}_${k}_snow`, lazyFrames(() => snowSheet(who, clothes(k)), { pal: { ...PR_PAL, n: "#dbe6f4", o: "#8fa0b8" }, ring: false })]))),
  hen: art(HEN), gates: lazyFrames(() => gateRows(false), { pal: PR_PAL, ring: false }), gatesSnow: lazyFrames(() => gateRows(true), { pal: PR_PAL, ring: false }),
  neckW: art([NECK_W]), neckE: art([NECK_E]), green: art([ribbon("E")]), ochre: art([ribbon("Q")]), greenW: art([blown("E", -1)]), ochreW: art([blown("Q", -1)]), greenE: art([blown("E", 1)]), ochreE: art([blown("Q", 1)]), grey: art([SCARF]), neck: art([NECK]),
  bucket: art([BUCKET]), stuck: art(STUCK), note: art(NOTE), window: art(WINDOW),
};
const sprites = lazyArt(ART);

// the standard-bearer's name, written out for the self-test's conformance check
const STANDARD = { name: "standard" };

// ---- the story's choices (pure; the unit tests check it)
const SCENES = { small: ["post"], dawn: ["horns"], morning: ["party", "stop"], afternoon: ["gates", "round", "stop"], dusk: ["torches", "middle"], night: ["home", "walk"] };
const cellName = (ctx) => (smallHours(ctx) ? "small" : SCENES[ctx.phase] ? ctx.phase : "afternoon");
const sceneOf = (ctx) => SCENES[cellName(ctx)];
// The n-th sequence (from 0) of this part of the day.
function planOf(ctx, n = 0) {
  const list = sceneOf(ctx), cell = cellName(ctx);
  const scene = cell === "afternoon" ? (n === 0 ? list[0] : list[1 + ((n - 1) % 2)]) : list[n % list.length];
  const wet = ctx.family === "rain" || ctx.family === "storm" || ctx.family === "exceptional";
  const windy = windOf(ctx) >= 2;
  const hot = !wet && !windy && Number.isFinite(ctx.temperature) && ctx.temperature >= 25;
  return {
    scene, cell, wet, windy, hot,
    cold: ctx.band === "freezing", snow: ctx.family === "snow", fog: ctx.family === "fog",
    decked: cell === "afternoon" || cell === "dusk" || cell === "night",
    look: wet && windy ? "storm" : wet ? "wet" : windy ? "wind" : hot ? "hot" : "plain",
  };
}
const sheetName = (P, who, d = 1) => {
  let k = P.look;
  if (k === "wind" || k === "storm") k += d > 0 ? "W" : "E";
  return `${who}_${k}${P.cold ? "_cold" : ""}`;
};

// ---- the cast on a card
function company(X) {
  const { C, S, run, P } = X;
  const name = (who) => (who === "bannerLow" ? "banner" : who);
  const poses = (who) => (who === "drummer" ? DPOSES : who === "banner" || who === "bannerLow" ? SPOSES : POSES[who]);
  const M = {};
  X.mk = (who, x, d = 1, pose = "stand", o = {}) => {
    const a = C.actor(S[sheetName(P, who, d)], o.name || name(who), { speed: o.speed || X.speed, cycle: o.cycle || 560, dress: (el) => {
      if (P.snow) run.wear(el, S[`${who}_${P.look === "wind" || P.look === "storm" ? P.look + (d > 0 ? "W" : "E") : P.look}_snow`], null, null, "snow");
    } });
    a.who = who;
    a.poses = poses(who) || [];
    a.el.dataset.who = who;
    C.place(a, x, X.y, d);
    X.set(a, pose, d);
    a.el.style.opacity = "0";
    if (P.cold) breathe(X, a);
    return a;
  };
  X.set = (a, pose, d = a.d) => {
    if (P.look === "wind" || P.look === "storm") C.swap(a, S[sheetName(P, a.who, d)]);
    const i = a.poses.indexOf(pose);
    a.pose = pose;
    C.pose(a, i < 0 ? 0 : i, d);
    // the old man's scarf ends stream the same way on the screen, whichever way he turns
    if (P.look === "wind" || P.look === "storm") for (const n of a.el.querySelectorAll('[data-look="neck"]')) n.src = S[d > 0 ? "neckW" : "neckE"].url;
  };
  X.show = (a, ms = 600, to = 1) => C.move(a.el, [{ opacity: +a.el.style.opacity || 0 }, { opacity: to }], P.fog ? Math.max(ms, String(a.who).startsWith("banner") ? 700 : 1800) : ms);
  X.hide = (a, ms = 500) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
  // Walk in the given pair of frames (a.carry), or the plain walk.
  X.walk = (a, x, speed = a.speed, carry = null) => {
    const d = Math.sign(x - a.x) || a.d;
    if (P.look === "wind" || P.look === "storm") C.swap(a, S[sheetName(P, a.who, d)]);
    a.carry = carry ? a.poses.indexOf(carry) : null;
    a.pose = "walking";
    return C.walk(a, X.L, x, speed).then((ok) => { if (ok) X.set(a, carry === "twalk0" ? "tstand" : carry === "uwalk0" ? "ustand" : carry === "cwalk0" ? "hold" : carry === "hwalk0" ? "hstand" : carry === "uarm0" ? "uarm" : a.poses === DPOSES && carry === "bwalk0" ? "bstand" : "stand", d); return ok; });
  };
  return M;
}
// Breath beside the mouth, drifting away from the face: 10 by 6 px with a blue-grey edge.
function breathe(X, a) {
  const { run } = X;
  let next = performance.now() + 500 + Math.random() * 900;
  follow(run, a.el, (pos) => {
    if (!pos || performance.now() < next || !shown(a.el)) return;
    next = performance.now() + 1500 + Math.random() * 500;
    const puffAt = (dx, top, d) => cloud(X, pos.x + d * dx, pos.top + top, d, "#eef3fb", "#8fa0b8");
    if (a.who === "cart") { puffAt(52, 21, pos.d); puffAt(-2, 13, pos.d); return; }
    const face = a.lookFace || faceOf(a);
    if (face === "B") return;
    const h = (CAST[a.who] || CAST.standard).h;
    const dx = face === "F" ? 10 : a.who === "banner" ? 10 : 14;
    puffAt(dx, a.h - 2 - 2 * (h - 6) + 4, face === "L" ? -pos.d : pos.d);
  }, 150);
}
function breatheTurner(X, t) {
  let next = performance.now() + 700 + Math.random() * 900;
  follow(X.run, t.el, (pos) => {
    if (performance.now() < next || !shown(t.el) || t.face === "B") return;
    next = performance.now() + 1500 + Math.random() * 500;
    const d = t.face === "L" ? -1 : 1;
    cloud(X, pos.x + d * (t.face === "F" ? 10 : 14), pos.top + (TH - CAST[t.who].h) * 2 + 12, d, "#eef3fb", "#8fa0b8");
  }, 150);
}
// The way a figure's face looks in its pose: R ahead, L behind, F, B.
const faceOf = (a) => (a.pose && CAST[a.who] && a.pose !== "walking" ? POSE(a.pose, CAST[a.who]).face : a.pose === "lookL" ? "L" : "R");
function cloud(X, x, y, d, fill, edge, up = 3) {
  const { run } = X, p = document.createElement("div");
  p.dataset.pr = "breath";
  p.dataset.sfTied = "";
  p.style.cssText = `position:absolute;left:0;top:0;width:10px;height:6px;border-radius:3px;background:${fill};border:1px solid ${edge};box-sizing:border-box;opacity:0`;
  run.stage.appendChild(p);
  const at = (dx, dy) => `translate(${Math.round(x - 5 + dx)}px,${Math.round(y - 3 + dy)}px)`;
  run.fx(p, [{ transform: at(0, 0), opacity: 0.95 }, { transform: at(d * 7, -up), opacity: 0.85, offset: 0.7 }, { transform: at(d * 10, -up - 2), opacity: 0 }], { duration: 850, fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
}
const notes = (X, x, y) => rise(X.run, X.run.stage, X.S.note, x, y, { up: 22, ms: 1400, clear: true });
// Who stands where on the card: u px from the gate end (or from the left end).
const atU = (X, u) => (X.end > 0 ? X.card.l + u : X.card.r - u);

// Out of an open gate: they show in the dark of the way through, a step back, and come forward; in: the same, backwards.
const through = (X, a, out) => {
  const back = [{ transform: "translateY(-7px) scale(0.84)" }, { transform: "translateY(0px) scale(1)" }];
  a.el.sq.style.transformOrigin = "50% 100%";
  X.run.fx(a.el.sq, out ? back : [back[1], back[0]], { duration: 900, fill: out ? "backwards" : "forwards" });
  return out ? X.show(a, 500) : X.C.wait(300).then((go) => go && X.hide(a, 600));
};

// Figures come in one after another at one end and walk to their places: the farthest place first.
async function fileIn(X, list, from) {
  const { C } = X, x0 = from > 0 ? X.card.l + 16 : X.card.r - 16;
  const order = [...list].sort((p, q) => Math.abs(q.x - x0) - Math.abs(p.x - x0));
  const all = [];
  for (const [i, m] of order.entries()) {
    C.place(m.a, x0, X.y - (m.lift || 0), from);
    all.push((async () => {
      if (!(await C.wait((i * 40 * 1000) / m.a.speed))) return false;
      X.show(m.a, 450);
      return X.walk(m.a, m.x, m.a.speed, m.carry);
    })());
  }
  if ((await Promise.all(all)).some((ok) => !ok)) throw STOP;
}
// All off at the end they face, fading out on the card's edge.
async function fileOut(X, list, dir) {
  const { C, run } = X, edge = dir > 0 ? X.card.r - 16 : X.card.l + 16;
  const order = [...list].sort((p, q) => dir * (q.a.x - p.a.x));
  const all = order.map((m, i) => (async () => {
    if (!(await C.wait((i * 14 * 1000) / m.a.speed))) return false;
    const ms = (Math.abs(edge - m.a.x) / m.a.speed) * 1000;
    run.later(Math.max(0, ms - 450), () => X.hide(m.a, 450));
    return X.walk(m.a, edge, m.a.speed, m.carry);
  })());
  if ((await Promise.all(all)).some((ok) => !ok)) throw STOP;
}

// ---- the drum's ribbons (worn on the drummer at the rim)
const RIM = { g1: ["green", 4, -2], g2: ["green", 6, -4], g3: ["green", 3, 1], o1: ["ochre", -6, -2], o2: ["ochre", -8, -4], o3: ["ochre", -5, 1], s: ["grey", -5, -8] };
function deck(X, a, key, dx = 0) {
  const [sp, x, y] = RIM[key];
  const windy = (X.P.look === "wind" || X.P.look === "storm") && sp !== "grey", to = a.d > 0 ? -1 : 1;
  const img = X.run.wear(a.el, X.S[windy ? sp + (to < 0 ? "W" : "E") : sp], (PX + x + dx + 1 + (windy && to < 0 ? -4 : 0)) * 2, (DRUM.cy + y + 1) * 2, `deck-${key}`);
  return img;
}
const deckAll = (X, a, dx = 0) => Object.keys(RIM).forEach((k) => deck(X, a, k, dx));
const unwearDeck = (a) => a.el.querySelectorAll('[data-look^="deck-"]').forEach((n) => n.remove());
// The place of a thing in a figure's hand: dx art px ahead of its middle, h over its feet.
const hand = (a, dx, h) => ({ x: a.x + a.d * (dx * 2 + 1), y: a.y - h * 2 });
const scarfOn = (X, a) => X.run.wear(a.el, X.S.neck, (PX - 3 + 1) * 2, (FEET - CAST.man.h + 1 + 7 + 1) * 2, "neck");
const unwear = (a, look) => a.el.querySelectorAll(`[data-look="${look}"]`).forEach((n) => { if (!("sfLeaving" in n.dataset)) n.remove(); });

// The gates on the card (a decoration that stays while the window does).
function gates(X, key) {
  const { run, card } = X, sp = X.P.snow ? X.S.gatesSnow : X.S.gates, st = run.pr, f = GATE_KEYS.indexOf(key);
  if (!st.d || st.d.dead) {
    if (key === "none") return Promise.resolve(true);
    st.d = run.decorate({
      id: "pr-gates", h: sp.h, inset: 0, sink: 2, data: { f, end: X.end },
      pick: onCardEl(card.el),
      draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, box.data.end > 0 ? 0 : box.w - sp.w, box.h - sp.h, { flip: box.data.end < 0, attrs: `data-spot data-gate="${GATE_KEYS[box.data.f]}"` }); },
      grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
    return Promise.resolve(true);
  }
  st.d.data.end = X.end;
  return fadeFrame(run, st.d, f, 900, "f");
}
const HIS = 52, POST = 69, HERS = 86; // px from the gate end: his gate's middle, the post, hers
const GTOP = 24, PTOP = 36; // px over the card: a gate's top, the post's top
const henAt = (X, u, y, f = "sit") => {
  const h = X.C.actor(X.S.hen, "hen", { speed: 26, cycle: 420 });
  X.C.place(h, atU(X, u), X.y - y, X.end);
  X.C.pose(h, HENS[f], X.end);
  return h;
};
const hop = async (X, h, u, y, ms = 700) => {
  const { C } = X, x1 = atU(X, u), y1 = X.y - y, x0 = h.x, y0 = h.y;
  C.pose(h, HENS.walk0, h.d);
  if (!(await C.move(h.el, [C.at(h, x0, y0), C.at(h, (x0 + x1) / 2, Math.min(y0, y1) - 8), C.at(h, x1, y1)], ms))) throw STOP;
  h.x = x1; h.y = y1;
  C.pose(h, HENS.sit, h.d);
};

// ---- the scenes
const SCRIPT = {
  async post(X) {
    const { C } = X;
    await gates(X, "rest");
    const hen = henAt(X, POST, PTOP - 2, "sleep");
    await $(X.show(hen, 500));
    await $(C.wait(4200));
    C.pose(hen, HENS.sit, X.end);
    await $(C.wait(1200));
    C.pose(hen, HENS.down, X.end);
    await $(C.wait(2600));
    C.pose(hen, HENS.sit, X.end);
    await $(C.wait(800));
    for (const u of [POST - 9, POST - 19]) { await hop(X, hen, u, u > POST - 12 ? PTOP - 6 : GTOP, 600); await $(C.wait(500)); }
    C.pose(hen, HENS.sit, -X.end);
    await $(C.wait(900));
    C.pose(hen, HENS.sleep, X.end);
    await $(C.wait(2200));
    await $(X.hide(hen));
  },

  async horns(X) {
    const { C, run, end } = X;
    await gates(X, "restOpen");
    const hen = henAt(X, HIS, GTOP);
    X.show(hen);
    const lad = X.mk("buff", atU(X, X.W - 20), -end, "bare", { speed: 40 });
    const toPost = -end;
    C.place(lad, atU(X, X.W - 16), X.y, toPost);
    lad.el.style.opacity = "0";
    X.set(lad, "bare", toPost);
    X.show(lad, 500);
    await $(X.walk(lad, atU(X, POST + 14), Math.max(40, (X.W - POST - 30) / 5), "nwalk0"));
    X.set(lad, "bare", toPost);
    await $(C.wait(600));
    X.set(lad, "lift", toPost);
    gates(X, "openBare");
    await $(C.wait(1500));
    X.set(lad, "hold", toPost);
    await $(C.wait(900));
    // at the open gate: the horns knock on both sides, twice
    await $(X.walk(lad, atU(X, HERS), 30, "cwalk0"));
    for (let i = 0; i < 2; i++) {
      X.set(lad, "knock", toPost);
      for (const s of [-1, 1]) puff(run, atU(X, HERS) + s * 20, X.y - 24, { n: 5, spread: 8, colour: "#c9a06a" });
      run.fx(lad.el.sq, [{ transform: "translateX(0px)" }, { transform: `translateX(${-toPost * 6}px)` }, { transform: "translateX(0px)" }], { duration: 500 });
      await $(C.wait(700));
      X.set(lad, "hold", toPost);
      await $(C.move(lad.el, [C.at(lad, lad.x, X.y), C.at(lad, lad.x - toPost * 16, X.y)], 500));
      lad.x -= toPost * 16;
      await $(C.wait(500));
      if (!i) { await $(X.walk(lad, atU(X, HERS), 30, "cwalk0")); }
    }
    await $(C.wait(700));
    // sideways, like a crab
    X.set(lad, "side", 1);
    await $(C.wait(700));
    const crab = async (x) => { const x0 = lad.x; lad.x = x; await $(C.move(lad.el, [C.at(lad, x0, X.y), C.at(lad, (x0 + x) / 2, X.y - 3), C.at(lad, x, X.y)], 600)); };
    await crab(atU(X, HERS + 6));
    await crab(atU(X, HERS));
    await crab(atU(X, HERS - 3));
    // through: the fence is before him now
    const fence = C.actor(X.S.gates, "fence");
    fence.el.style.opacity = "1";
    C.place(fence, atU(X, X.S.gates.w / 2), X.y, end);
    C.pose(fence, GATE_KEYS.indexOf("openBare"), end);
    await $(C.wait(300));
    X.set(lad, "don", 1);
    await $(C.wait(1100));
    X.set(lad, "crook", 1);
    await $(C.wait(1800));
    X.set(lad, "don", 1);
    await $(C.wait(700));
    X.set(lad, "fit", 1);
    await hop(X, hen, HIS - 12, GTOP, 700);
    await $(C.wait(1200));
    run.later(((HERS - 30) / 30) * 1000 - 500, () => X.hide(lad));
    await $(X.walk(lad, atU(X, 30), 30));
    await $(C.wait(1500));
    await Promise.all([X.hide(hen), X.hide(fence, 100)]);
  },

  async party(X) {
    const { C, run, narrow, card } = X, dir = -1;
    await gates(X, "none");
    const x0 = card.r - 16, x1 = card.l + 16, dist = x0 - x1, speed = Math.max(36, (card.width + 360) / 31);
    const kinds = narrow ? ["banner", "bride", "drummer"] : ["banner", "goat", "bride", "buff", "cart", "drummer"];
    const lead = { banner: 0, goat: 46, bride: 90, buff: 134, cart: 228, drummer: 326 };
    const off = narrow ? { banner: 0, bride: 52, drummer: 112 } : lead;
    const M = {};
    const cart = (i) => {
      const look = X.P.look === "wind" ? "windE" : X.P.look === "storm" ? "stormE" : X.P.look;
      const a = C.actor(X.S[`cart_${look}${X.P.cold ? "_cold" : ""}`], "cart", { speed, cycle: 640, dress: (el) => { if (X.P.snow) run.wear(el, X.S[`cart_${look}_snow`], null, null, "snow"); } });
      a.who = "cart";
      a.poses = [];
      if (X.P.cold) breathe(X, a);
      C.place(a, x0, X.y, dir);
      a.el.style.opacity = "0";
      return a;
    };
    for (const k of kinds) M[k] = k === "cart" ? cart() : X.mk(k === "banner" && X.low ? "bannerLow" : k, x0, dir, "stand", { speed, name: k === "banner" ? STANDARD.name : undefined });
    const at = (k) => off[k] / speed * 1000;
    const go = async (k) => {
      const a = M[k];
      if (!(await C.wait(at(k)))) return false;
      C.place(a, x0, X.y, dir);
      X.show(a, 450);
      if (k !== "drummer") run.later((dist / speed) * 1000 - 450, () => X.hide(a, 450));
      if (k === "cart") {
        C.cycle(a, 0, 4, 640, dir);
        const ok = await C.move(a.el, [C.at(a, x0, X.y), C.at(a, x1, X.y)], (dist / speed) * 1000);
        a.x = x1;
        return ok;
      }
      if (k === "bride") {
        const mid = x0 - dist * 0.3;
        if (!(await X.walk(a, mid, speed))) return false;
        const end = x0 - dist * 0.75;
        if (!(await X.walk(a, end, speed, "rwalk0"))) return false;
        return X.walk(a, x1, speed);
      }
      if (k === "drummer") {
        const half = x0 - dist * 0.55;
        const beats = (async () => { while (a.el.isConnected && !C.halted && !a.done) { if (shown(a.el)) notes(X, a.x, X.y - 40); if (!(await C.wait(1400))) return; } })();
        if (!(await X.walk(a, half, speed))) return false;
        const alone = at(narrow ? "bride" : "cart") + (dist / speed) * 1000 - at("drummer") - ((x0 - half) / speed) * 1000;
        X.set(a, "stand", dir);
        if (!(await C.wait(Math.max(400, Math.min(alone, 6000))))) return false;
        X.set(a, "great", dir);
        for (let i = 0; i < 3; i++) notes(X, a.x + (i - 1) * 14, X.y - 40);
        if (!(await C.wait(1100))) return false;
        X.set(a, "beat1", dir);
        if (!(await C.wait(400))) return false;
        a.done = true; // the beating ends by itself; he runs at once
        a.cycle = 320;
        run.later(((half - x1) / (speed * 2)) * 1000 - 450, () => X.hide(a, 450));
        const ok = await X.walk(a, x1, speed * 2);
        await beats;
        return ok;
      }
      return X.walk(a, x1, speed);
    };
    // the driver lifts a hand to the roadside; the lads forget their manners
    if (M.cart) run.later(at("cart") + (dist * 0.45 / speed) * 1000, () => {
      C.cycle(M.cart, 4, 4, 640, dir);
      run.later(2600, () => C.cycle(M.cart, 0, 4, 640, dir));
    });
    if (M.goat) run.later(at("buff") + (dist * 0.42 / speed) * 1000, () => {
      for (const [k, pose] of [["goat", "jump"], ["buff", "spread"]]) {
        const a = M[k], i = a.poses.indexOf(pose);
        a.walk.forEach((w) => w.cancel());
        C.pose(a, i, dir);
        if (k === "goat") run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-14px)" }, { transform: "translateY(0px)" }], { duration: 500, iterations: 2 });
        else ["lookL", "back", "back", "lookL", "front"].forEach((n, j) => run.later(j * 320, () => C.pose(a, a.poses.indexOf(n), j === 3 ? -dir : dir)));
        run.later(1700, () => C.pose(a, -1, dir));
      }
    });
    if ((await Promise.all(kinds.map(go))).some((ok) => !ok)) throw STOP;
    await $(C.wait(700));
  },

  async stop(X) {
    const { C, run, narrow, P, W } = X;
    await gates(X, "none");
    const mid = X.card.l + W / 2, sp = narrow ? Math.min(52, W / 3.4) : Math.min(62, (W - 60) / 4);
    const D = X.mk("drummer", 0, -1, "beat1"), B = X.mk("buff", 0, 1, "front"), R = X.mk("bride", 0, 1, "front");
    const G = narrow ? null : X.mk("goat", 0, 1, "front"), S = narrow ? null : X.mk(X.low ? "bannerLow" : "banner", 0, -1, "stand", { name: "standard" });
    if (P.decked) deckAll(X, D);
    const list = narrow
      ? [{ a: D, x: mid + sp }, { a: B, x: mid - sp * 0.1 }, { a: R, x: mid - sp * 1.1 }]
      : [{ a: S, x: mid - 2 * sp }, { a: G, x: mid - sp }, { a: R, x: mid - 4 }, { a: B, x: mid + sp * 0.8 }, { a: D, x: mid + 2 * sp }];
    await fileIn(X, list, 1);
    X.set(D, "beat1", 1);
    if (S) X.set(S, "stand", 1);
    const step = async (i) => {
      X.set(D, i % 2 ? "beat0" : "beat1", 1);
      if (i % 2) notes(X, D.x + (Math.random() - 0.5) * 20, X.y - 44);
      if (G) { X.set(G, i % 2 ? "stampA" : "stampB", 1); run.fx(G.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0px)" }], { duration: 300 }); }
      X.set(B, i % 4 < 2 ? "hopA" : "hopB", 1);
      run.fx(B.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0px)" }], { duration: 400 });
      X.set(R, i % 2 ? "clap1" : "clap0", 1);
      if (S) X.set(S, ["stand", "dip1", "dip", "dip1"][i % 4], 1);
      await $(C.wait(420));
    };
    for (let i = 0; i < 26; i++) await step(i);
    X.set(D, "great", 1);
    notes(X, D.x, X.y - 50);
    X.set(B, "spreadOne", 1);
    if (G) X.set(G, "spreadOne", 1);
    X.set(R, "front", 1);
    await $(C.wait(1500));
    // the buffalo horns slowly tip over towards the bride, who puts out an arm
    const toB = Math.sign(R.x - B.x) || -1;
    B.el.sq.style.transformOrigin = "50% 100%";
    const tip = run.fx(B.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${toB * 22}deg)` }], { duration: 1600, easing: "ease-in", fill: "forwards" });
    await $(C.wait(800));
    R.d = -toB;
    X.set(R, "stop", -toB);
    await $(C.wait(3400));
    tip.cancel();
    run.fx(B.el.sq, [{ transform: `rotate(${toB * 22}deg)` }, { transform: "rotate(0deg)" }], { duration: 600 });
    X.set(B, "front", 1);
    if (G) X.set(G, "front", 1);
    X.set(R, "front", 1);
    D && X.set(D, "beat1", 1);
    if (P.hot) {
      for (let i = 0; i < 8; i++) {
        if (G) X.set(G, i % 2 ? "fan1" : "fan0", 1);
        X.set(B, i % 2 ? "fan0" : "fan1", 1);
        await $(C.wait(380));
      }
    } else await $(C.wait(900));
    await fileOut(X, list, -1);
  },

  async gates(X) {
    const { C, run, end, narrow, P } = X;
    await gates(X, narrow ? "half" : "shut");
    const D = X.mk("drummer", atU(X, POST + 120), -end, "beat1", { speed: 46 });
    const hen = henAt(X, POST - (narrow ? 14 : 18), GTOP);
    X.show(hen);
    C.place(D, atU(X, X.W - 16), X.y, -end); // from the card's end
    X.show(D, 450);
    await $(X.walk(D, atU(X, POST + 4), Math.max(46, (X.W - 90) / 5)));
    X.set(D, "beat1", end);
    const hisU = narrow ? HIS + 4 : HIS, hersU = narrow ? HERS - 6 : HERS;
    const W = X.mk("woman", atU(X, hersU), end, "front", { speed: 30 }), M = X.mk("man", atU(X, hisU), -end, "front", { speed: 30 });
    scarfOn(X, M);
    await $(gates(X, narrow ? "halfBoth" : "openBoth"));
    await $(C.wait(500));
    through(X, W, true); through(X, M, true);
    await $(C.wait(1000));
    const wu = POST + 36, mu = POST - 44;
    await Promise.all([X.walk(W, atU(X, wu)), X.walk(M, atU(X, narrow ? mu + 8 : mu))]);
    gates(X, narrow ? "half" : "shut");
    // each sees the other, and turns a back half on the other
    X.set(W, "stand", -end);
    X.set(M, "stand", end);
    await $(C.wait(1200));
    X.set(W, "lookR", end);
    X.set(M, "lookR", -end);
    let beat = 0, beating = true;
    const drumming = (async () => { while (beating && !C.halted) { X.set(D, beat % 2 ? "beat0" : "beat1", end); if (beat++ % 3 === 0) notes(X, D.x, X.y - 46); if (!(await C.wait(450))) return; } })();
    await $(C.wait(1400));
    // a ribbon from the pocket to the rim: her hand holds it until the rim has it
    const tie = async (who, key, look) => {
      const toD = who === W ? -end : end;
      X.set(who, "pocket", toD);
      await $(C.wait(450));
      const spot = (dx, h) => ({ left: (PX + dx + 1) * 2 - 2, top: (FEET - h + 1) * 2 });
      const p = spot(3, who === W ? 5 : 11);
      run.wear(who.el, X.S[look], p.left, p.top, "held");
      await $(C.wait(550));
      X.set(who, "reachLook", toD);
      unwear(who, "held");
      run.wear(who.el, X.S[look], spot(9, 11).left, spot(9, 11).top, "held");
      await $(C.wait(700));
      deck(X, D, key);
      unwear(who, "held");
      await $(C.wait(300));
      X.set(who, "lookR", -toD);
    };
    await tie(W, "g1", "green");
    X.set(W, "reachLook", -end);
    X.set(W, "lookR", -end);
    await $(C.wait(900));
    X.set(W, "lookR", end);
    await tie(M, "o1", "ochre");
    deck(X, D, "o2");
    await tie(W, "g2", "green");
    deck(X, D, "g3");
    await tie(M, "o3", "ochre");
    // the pocket is empty: the scarf off his own neck, on the very top
    X.set(M, "pocketOut", end);
    await $(C.wait(1800));
    X.set(M, "neck", end);
    await $(C.wait(800));
    unwear(M, "neck");
    run.wear(M.el, X.S.grey, (PX + 1) * 2, (FEET - CAST.man.h + 8) * 2, "held");
    await $(C.wait(500));
    X.set(M, "reach", end);
    unwear(M, "held");
    run.wear(M.el, X.S.grey, (PX + 5) * 2, (FEET - 18) * 2, "held");
    await $(C.wait(800));
    deck(X, D, "s");
    unwear(M, "held");
    await $(C.wait(400));
    X.set(M, "lookR", -end);
    beating = false;
    await drumming;
    // no place left to beat
    X.set(D, "great", end);
    await $(C.wait(1200));
    for (const [n, d] of [["lookL", end], ["lookR", end]]) { X.set(D, n, d); D.el.sq.style.transformOrigin = "50% 100%"; run.fx(D.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${n === "lookL" ? -10 : 10}deg)`, offset: 0.3 }, { transform: `rotate(${n === "lookL" ? -10 : 10}deg)`, offset: 0.7 }, { transform: "rotate(0deg)" }], { duration: 1200 }); await $(C.wait(1300)); }
    for (let i = 0; i < 3; i++) { // very softly, on the rim
      X.set(D, "softUp", end);
      await $(C.wait(420));
      X.set(D, "soft", end);
      rise(X.run, X.run.stage, X.S.note, D.x + end * 18, X.y - 36, { up: 16, ms: 800, clear: true });
      await $(C.wait(520));
    }
    X.set(M, "nod", end); X.set(W, "nod", -end);
    await $(C.wait(1000));
    X.set(M, "lookR", -end); X.set(W, "lookR", end);
    await $(C.wait(2400));
    // home through their own gates, and the drummer off the card's end
    D.el.parentNode.appendChild(D.el);
    await Promise.all([X.walk(W, atU(X, hersU)), X.walk(M, atU(X, hisU)), gates(X, narrow ? "halfBoth" : "openBoth")]);
    X.set(W, "front", end); X.set(M, "front", -end);
    through(X, W, false); through(X, M, false);
    unwearDeck(D);
    deckAll(X, D, 4);
    const edge = end > 0 ? X.card.r - 16 : X.card.l + 16, pace = Math.max(50, Math.abs(edge - D.x) / 5);
    run.later(Math.max(0, (Math.abs(edge - D.x) / pace) * 1000 - 450), () => X.hide(D, 450));
    run.later(1100, () => gates(X, narrow ? "half" : "shut"));
    await $(X.walk(D, edge, pace));
    await $(X.hide(hen, 500));
  },

  async round(X) {
    const { C, run, narrow, W } = X;
    await gates(X, "none");
    const k = Math.min(1, (W - 40) / 300), L0 = X.card.l + (narrow ? 0 : Math.max(0, (W - 330) / 2));
    const at = (u) => L0 + (narrow ? Math.round((u * W) / 200) : 20 + u * k);
    const D = X.mk("drummer", 0, 1, "beat1", { speed: 60 });
    deckAll(X, D);
    const M = X.mk("man", 0, 1, "lookL"), Wo = X.mk("woman", 0, 1, "lookR"), R = X.mk("bride", 0, 1, "hands0");
    const B = narrow ? null : X.mk("buff", 0, 1, "hands0"), G = narrow ? null : X.mk("goat", 0, 1, "hands0");
    // u: the drummer, the buffalo horns and the bride (hand in hand), the man, the woman, the goat's horns
    const U = narrow ? { d: 24, r: 62, m: 104, w: 168 } : { d: 0, b: 40, r: 74, m: 122, w: 178, g: 228 };
    const list = [{ a: D, x: at(U.d) }, { a: M, x: at(U.m) }, { a: R, x: at(U.r) }, ...(narrow ? [] : [{ a: B, x: at(U.b) }, { a: Wo, x: at(U.w) }, { a: G, x: at(U.g) }])];
    for (const m of list) m.a.speed = 60;
    await fileIn(X, list, -1);
    if (narrow) { Wo.speed = 40; C.place(Wo, X.card.r - 16, X.y, -1); }
    X.set(M, "lookL", 1);
    X.set(Wo, narrow ? "front" : "lookR", 1);
    X.set(D, "beat1", 1);
    let n = 0, on = true;
    const drum = (async () => { while (on && !C.halted) { X.set(D, n % 2 ? "beat0" : "beat1", 1); if (n++ % 2) notes(X, D.x, X.y - 46); if (!(await C.wait(480))) return; } })();
    const sway = async (folk, times, face) => {
      for (let i = 0; i < times; i++) {
        const dx = Math.floor(i / 3) % 2 ? -5 : 5;
        for (const a of folk) { const x = a.x + dx; const pose = face && face.get(a) ? face.get(a)[i % 2] : i % 2 ? "hands1" : "hands0"; X.set(a, pose, a.d); C.move(a.el, [C.at(a, a.x, X.y), C.at(a, x, X.y)], 300); a.x = x; }
        if (!(await C.wait(420))) throw STOP;
      }
    };
    const dancers = [R, ...(narrow ? [] : [B, G])];
    await sway(dancers, 12);
    // each is taken by the hand and pulled, heels first: the hands meet first, then both move as one
    const pull = async (puller, pulled, to) => {
      const side = Math.sign(puller.x - pulled.x) || 1, x1 = pulled.x + side * 35;
      await $(C.move(puller.el, [C.at(puller, puller.x, X.y), C.at(puller, x1, X.y)], 500));
      puller.x = x1;
      X.set(puller, "pullR", -side);
      X.set(pulled, "reach", side);
      await $(C.wait(700));
      // heels first: the feet go ahead, the body leans back a little from the hand
      pulled.el.sq.style.transformOrigin = "50% 100%";
      const lean = (Math.sign(to - pulled.x) || 1) * -7;
      run.fx(pulled.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${lean}deg)`, offset: 0.2 }, { transform: `rotate(${lean}deg)`, offset: 0.85 }, { transform: "rotate(0deg)" }], { duration: 2000 });
      const x0 = pulled.x, dx = to - x0;
      pulled.x = to; puller.x = x1 + dx;
      await Promise.all([C.move(pulled.el, [C.at(pulled, x0, X.y), C.at(pulled, to, X.y)], 1800), C.move(puller.el, [C.at(puller, x1, X.y), C.at(puller, x1 + dx, X.y)], 1800)]);
    };
    if (G) {
      await pull(G, Wo, at(U.w + 18));
      X.set(Wo, "handsR", 1); X.set(G, "hands0", 1);
    }
    await pull(R, M, at(U.r + 36));
    X.set(M, "handsL", 1); X.set(R, "hands0", 1);
    await $(C.wait(1400));
    // the two rows come together: between them two free hands
    const mx = M.x;
    if (narrow) {
      X.show(Wo, 450);
      await $(X.walk(Wo, mx + 46, 40));
    } else {
      await Promise.all([C.move(Wo.el, [C.at(Wo, Wo.x, X.y), C.at(Wo, mx + 46, X.y)], 2000), C.move(G.el, [C.at(G, G.x, X.y), C.at(G, mx + 82, X.y)], 2000)]);
      Wo.x = mx + 46; G.x = mx + 82;
    }
    X.set(M, "handsL", 1); X.set(Wo, "handsR", 1);
    const seen = X.D.st.round;
    diaryMark(X.D, "round");
    if (!seen) {
      // they look at the two hands, then straight ahead
      await $(C.wait(900));
      X.set(M, "handsR", 1); X.set(Wo, "handsL", 1);
      await $(C.wait(1800));
      X.set(M, "ofront", 1); X.set(Wo, "ofront", 1);
      await $(C.wait(1800));
    } else await $(C.wait(600));
    if (G) {
      G.el.sq.style.transformOrigin = "50% 100%";
      run.fx(G.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(-16deg)" }, { transform: "rotate(0deg)" }, { transform: "rotate(-16deg)" }, { transform: "rotate(0deg)" }], { duration: 1400 });
      X.set(G, "nod", 1);
      await $(C.wait(1500));
    }
    const close = mx + 34;
    X.set(M, "handsL", 1); X.set(Wo, "handsR", 1);
    await Promise.all([C.move(Wo.el, [C.at(Wo, Wo.x, X.y), C.at(Wo, close, X.y)], 700), ...(G ? [C.move(G.el, [C.at(G, G.x, X.y), C.at(G, close + 36, X.y)], 700)] : [])]);
    Wo.x = close; if (G) G.x = close + 36;
    await $(C.wait(2200));
    // one row, three steps this way, three that
    const face = new Map([[M, ["handsL", "handsL1"]], [Wo, ["handsR", "handsR1"]]]);
    const row = [...dancers, M, Wo];
    const singing = (async () => { for (let i = 0; i < 10 && !C.halted; i++) { notes(X, row[i % row.length].x, X.y - 56); if (!(await C.wait(700))) return; } })();
    await sway(row, 6, face);
    // she steps on his foot: he hops on the other one and does not let go
    X.set(Wo, "toe", 1);
    await $(C.wait(800));
    X.set(Wo, "handsR", 1);
    face.set(M, ["hopM", "hopM"]);
    run.fx(M.el.sq, [0, -10, 0, -10, 0, -10, 0].map((v) => ({ transform: `translateY(${v}px)` })), { duration: 1700 });
    await sway(row, 4, face);
    face.set(M, ["handsL", "handsL1"]);
    await sway(row, 8, face);
    await singing;
    on = false;
    await drum;
    for (const a of [...dancers, M, Wo, D]) X.set(a, "stand", a.d);
    await fileOut(X, [...list, ...(narrow ? [{ a: Wo }] : [])], 1);
  },

  async torches(X) {
    const { C, S, run, end, P, narrow } = X;
    await gates(X, "shut");
    const again = X.D.st.torches;
    diaryMark(X.D, "torches");
    const hen = henAt(X, HIS + 6, GTOP);
    X.show(hen);
    const W = X.mk("woman", atU(X, HERS), end, "tfront", { speed: 30 });
    halo(X, W);
    await $(gates(X, narrow ? "halfHers" : "openHers"));
    await $(C.wait(500));
    through(X, W, true);
    await $(C.wait(1000));
    gates(X, narrow ? "half" : "shut");
    X.set(W, "tstand", end);
    await $(C.wait(again ? 100 : 700));
    // the hen leaves the top of his gate for its far end, well clear of the whirling
    const henOff = async () => {
      C.pose(hen, HENS.walk0, -end);
      const hx = hen.x, to = atU(X, 10), hy = hen.y, ty = X.y - 18;
      hen.x = to;
      C.cycle(hen, HENS.walk0, 2, 300, -end);
      hen.y = ty;
      await $(C.move(hen.el, [C.at(hen, hx, hy), C.at(hen, to, ty)], 1500));
      C.pose(hen, HENS.sit, end);
    };
    // in a later round both flames are lit from the start: the hen goes and she steps further off
    // before he comes out, and her torch stays on the side away from him
    if (again) {
      await henOff();
      await $(X.walk(W, atU(X, HERS + 20), 30, "twalk0"));
      X.set(W, "rtstand", -end);
    }
    const M = X.mk("man", atU(X, HIS), end, "front", { speed: 30 });
    const mh = halo(X, M, true);
    await $(gates(X, narrow ? "halfHis" : "openHis"));
    await $(C.wait(300));
    through(X, M, true);
    await $(C.wait(900));
    mh.style.display = again ? "" : "none";
    if (!again) await $(X.walk(M, atU(X, HIS - 30), 30, "uwalk0"));
    gates(X, narrow ? "half" : "shut");
    X.set(M, again ? "tstand" : "ustand", end);
    await $(C.wait(700));
    if (again) {
      X.set(W, "rtnod", -end); X.set(M, "tnod", end);
      await $(C.wait(1200));
    } else {
      X.set(M, "upocket", end);
      await $(C.wait(2200));
      X.set(W, "rtstand", -end); // she turns to the hen; the torch stays on the free side
      await $(C.wait(1500));
      // she looks at the hen; it walks to the far end of his gate
      await henOff();
      // to the post, both arms stretched
      await Promise.all([X.walk(W, atU(X, POST + 24), 30, "twalk0"), X.walk(M, atU(X, POST - 24), 30, "uwalk0")]);
      X.set(W, "tmeet", -end); X.set(M, "umeet", end);
      await $(C.wait(2600));
      X.set(M, "tmeet", end);
      mh.style.display = "";
      await $(C.wait(1800));
    }
    // apart: he before his own gate, she on the road beyond hers, three body widths between
    const mu = Math.max(30, POST - 12), wu = Math.min(X.W - 36, mu + (narrow ? 90 : 118));
    await Promise.all([X.walk(M, atU(X, mu), 30, "twalk0"), X.walk(W, atU(X, wu), 30, "twalk0")]);
    for (const a of [M, W]) { a.el.style.opacity = "0"; }
    const turner = (a, who) => {
      const t = C.actor(S[sheetName(P, who, 1)], a.who, { speed: 30 });
      t.who = a.who;
      if (P.snow) run.wear(t.el, S[`${who}_${P.look === "wind" || P.look === "storm" ? `${P.look}W` : P.look}_snow`], null, null, "snow");
      t.strips = t.el.querySelectorAll("img.st");
      if (P.fog) t.el.fl.insertAdjacentHTML("beforeend", `<div data-pr="halo" style="position:absolute;left:0;top:0">${steadyGlowHtml(44, 0, 0, { opacity: 0.8 })}</div>`);
      glowAt(t.el, 0, CAST[a.who].h);
      if (P.snow) t.el.fl.insertAdjacentHTML("beforeend", `<div data-pr="warm" style="position:absolute;left:16px;top:${TH * 2 - 6}px;width:56px;height:12px;border-radius:50%;border:3px solid rgba(255,170,60,.7);box-sizing:border-box"></div>`);
      t.who = a.who; t.h = TH * 2; t.a = a;
      C.place(t, a.x, X.y, 1);
      t.el.style.opacity = "1";
      C.pose(t, 0, 1);
      const ring = document.createElement("div");
      ring.dataset.pr = "ring";
      ring.dataset.sfTied = "";
      const h = CAST[a.who].h;
      ring.style.cssText = `position:absolute;left:${Math.round(a.x - 34)}px;top:${Math.round(X.y - (h + 12) * 2)}px;width:68px;height:22px;border-radius:50%;border:3px solid rgba(242,134,30,.55);box-shadow:0 0 6px rgba(255,190,80,.6);box-sizing:border-box;clip-path:inset(0 100% 0 0)`;
      run.stage.appendChild(ring);
      X.extra.push(ring);
      if (P.cold) breatheTurner(X, t);
      return { t, ring };
    };
    const tm = turner(M, "turnMan"), tw = turner(W, "turnWoman");
    await $(C.wait(100));
    // one ring this way round, one that
    let im = 0, iw = 0, dm = 1, dw = -1;
    const sweep = (r, d) => run.fx(r, [{ clipPath: d > 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" }, { clipPath: "inset(0 0% 0 0%)" }], { duration: 3200, fill: "forwards" });
    sweep(tm.ring, dm); sweep(tw.ring, dw);
    const spin = async (steps, still) => {
      for (let i = 0; i < steps; i++) {
        if (!still) im = (im + dm + 8) % 8;
        iw = (iw + dw + 8) % 8;
        tm.t.face = turnPoint(im, CAST.man.h).face; tw.t.face = turnPoint(iw, CAST.woman.h).face;
        C.pose(tm.t, im, 1); C.pose(tw.t, iw, 1);
        glowAt(tm.t.el, im, CAST.man.h); glowAt(tw.t.el, iw, CAST.woman.h);
        if (!(await C.wait(420))) throw STOP;
      }
    };
    if (again) { dw = 1; }
    await spin(16);
    if (!again) {
      im = end > 0 ? 0 : 4; // he stops facing her, and she goes on turning
      C.pose(tm.t, im, 1); glowAt(tm.t.el, im, CAST.man.h); tm.t.face = turnPoint(im, CAST.man.h).face;
      await spin(5, true);
      dm = dw;
      sweep(tm.ring, dm);
    }
    await spin(12);
    run.fx(tm.ring, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
    run.fx(tw.ring, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
    for (const [a, t] of [[M, tm.t], [W, tw.t]]) { a.el.style.opacity = "1"; X.set(a, "tstand", end); t.el.remove(); }
    X.hide(hen, 800);
    // along the road, she first
    await fileOut(X, [{ a: W, carry: "twalk0" }, { a: M, carry: "twalk0" }], end);
  },

  async middle(X) {
    const { C, S, run, narrow, W: w } = X;
    await gates(X, "none");
    const mid = X.card.l + w / 2, sp = narrow ? 34 : Math.max(40, Math.min(68, w / 2 - 80));
    const bucket = C.actor(S.bucket, "bucket");
    C.place(bucket, mid, X.y, 1);
    X.show(bucket);
    const M = X.mk("man", 0, 1, "tlow"), W = X.mk("woman", 0, 1, "tlow");
    const F = narrow ? null : X.mk("mother", 0, 1, "tlow"), T = narrow ? null : X.mk("stout", 0, 1, "tlow");
    // the tall man stands outermost: a smaller figure behind him would meet his head
    const inner = 56, folk = narrow ? [{ a: W, x: mid - 34, d: -1 }, { a: M, x: mid + 34, d: 1 }] : [{ a: F, x: mid - inner - sp, d: -1, past: mid - inner }, { a: W, x: mid - inner, d: -1 }, { a: T, x: mid + inner, d: 1 }, { a: M, x: mid + inner + sp, d: 1, past: mid + inner }];
    const ground = document.createElement("div");
    ground.dataset.pr = "light"; ground.dataset.sfTied = "";
    ground.style.cssText = `position:absolute;left:${Math.round(mid - 80)}px;top:${Math.round(X.y - 10)}px;width:160px;height:14px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,190,80,.6),rgba(255,190,80,0));`;
    run.stage.appendChild(ground); X.extra.push(ground);
    for (const m of folk) {
      C.place(m.a, m.d < 0 ? X.card.l + 16 : X.card.r - 16, X.y, -m.d);
      halo(X, m.a);
    }
    if ((await Promise.all(folk.map((m, i) => C.wait(F && (i === 0 || i === 3) ? 1500 : 0).then((go) => { if (!go) return false; X.show(m.a); return X.walk(m.a, m.x, 36, "twalk0"); })))).some((ok) => !ok)) throw STOP;
    for (const m of folk) X.set(m.a, "tlow", m.d);
    await $(C.wait(1600));
    const stuck = [];
    // From x to x1; past a neighbour it goes round behind: a little higher, the torch held up.
    const go = async (a, x1, past, carry) => {
      if (past == null) return X.walk(a, x1, 30, carry);
      const x0 = a.x, dx = x1 - x0, at = (x) => Math.min(0.999, Math.max(0.001, (x - x0) / dx)), s = Math.sign(dx);
      const keys = [x0, past - s * 34, past - s * 14, past + s * 14, past + s * 30, x1], deep = [0, 0, 1, 1, 0, 0];
      const ms = (Math.abs(dx) / 30) * 1000;
      a.el.parentNode.insertBefore(a.el, a.el.parentNode.firstChild);
      a.carry = a.poses.indexOf(carry ? "hwalk0" : "walk0");
      a.pose = "walking";
      C.pose(a, -1, s);
      a.x = x1;
      const ok = await C.move(a.el, keys.map((x, k) => ({ ...C.at(a, x, X.y - deep[k] * 6), offset: k === 0 ? 0 : k === 5 ? 1 : at(x) })), ms);
      if (ok) X.set(a, carry ? "tstand" : "stand", s);
      return ok;
    };
    const put = async (m, i) => {
      const home = m.a.x, side = m.a.x < mid ? -1 : 1;
      await $(go(m.a, mid + side * 22, m.past, "twalk0"));
      X.set(m.a, "tpush", -side);
      await $(C.wait(700));
      const t = C.actor(S.stuck, "stuck");
      C.place(t, mid + side * (i % 2 ? 3 : 7), X.y - 12, 1);
      t.el.style.opacity = "1";
      stuck.push(t);
      X.set(m.a, "push", -side);
      for (const h of m.a.el.querySelectorAll("[data-pr]")) h.remove();
      await $(C.wait(300));
      for (let k = 0; k < 4; k++) run.later(k * 220, () => cloud(X, t.x, X.y - 26, k % 2 ? 1 : -1, "#c9ccd4", "#70757f", 12));
      await $(C.wait(500));
      X.set(m.a, "stand", -side);
      await $(C.wait(200));
      await $(go(m.a, home, m.past));
      X.set(m.a, "front", m.d);
    };
    const W0 = folk.find((m) => m.a === W), M0 = folk.find((m) => m.a === M);
    if (F) await put(folk[0], 0);
    // he lets her go first, with a bow, his cap in his hand
    X.set(M, "bowCap", -1);
    await $(C.wait(1500));
    await put(W0, 1);
    X.set(M, "tlow", M0.d);
    await put(M0, 2);
    if (T) await put(folk[2], 3);
    await $(C.wait(2500));
    // off the card's ends, each to the own side, the outer ones first
    await Promise.all(folk.map((m) => (async () => {
      const edge = m.d < 0 ? X.card.l + 16 : X.card.r - 16, ms = (Math.abs(edge - m.a.x) / 40) * 1000;
      run.later(Math.max(0, ms - 450), () => X.hide(m.a, 450));
      return X.walk(m.a, edge, 40);
    })()));
    await Promise.all([X.hide(bucket, 800), ...stuck.map((t) => X.hide(t, 800))]);
  },

  async home(X) {
    const { C, end } = X;
    await gates(X, "win2");
    const hen = henAt(X, HIS, GTOP);
    X.show(hen);
    const M = X.mk("man", atU(X, 16), end, "front", { speed: 24 }), W = X.mk("woman", atU(X, HERS), -end, "front", { speed: 24 });
    await $(gates(X, "winHers"));
    await $(C.wait(400));
    through(X, W, true); X.show(M, 800);
    await $(C.wait(1200));
    await $(Promise.all([X.walk(M, atU(X, HIS - 16), 20), X.walk(W, atU(X, HERS + 10), 20)]).then((r) => r.every(Boolean)));
    gates(X, "win2");
    X.set(W, "front", -end);
    hen.el.parentNode.appendChild(hen.el);
    X.set(M, "carry", end);
    await $(C.wait(700));
    // up in both hands, a look at it
    const H = (a, dx, h) => { const p = hand(a, dx, h); return { x: p.x, y: p.y + 2 }; };
    const move = async (to, ms) => { const x0 = hen.x, y0 = hen.y; hen.x = to.x; hen.y = to.y; await $(C.move(hen.el, [C.at(hen, x0, y0), C.at(hen, to.x, to.y)], ms, "ease-in-out")); };
    await move(H(M, 9, CAST.man.h - 12), 900);
    await $(C.wait(2000));
    X.set(M, "carryOut", end);
    await $(X.walk(W, atU(X, POST + 24), 24));
    X.set(M, "carryOut", end);
    await move(H(M, 11, CAST.man.h - 10), 700);
    await $(C.wait(1000));
    X.set(W, "under", -end);
    await $(C.wait(300));
    hen.el.parentNode.appendChild(hen.el);
    await move(H(W, 3, CAST.woman.h - 14), 1100);
    X.set(M, "stand", end);
    await $(C.wait(1600));
    X.set(M, "bow", end);
    await $(C.wait(1600));
    X.set(M, "stand", end);
    X.set(W, "reach", -end);
    await move({ x: atU(X, POST), y: X.y - PTOP + 2 }, 1100);
    await $(C.wait(700));
    X.set(W, "stand", -end);
    await $(C.wait(1200));
    // each goes in at the own gate, and the windows go dark
    X.set(M, "back", end); X.set(W, "back", -end);
    await Promise.all([X.walk(M, atU(X, HIS), 18), X.walk(W, atU(X, HERS), 18), gates(X, "winBoth")]);
    X.set(M, "back", end); X.set(W, "back", -end);
    await $(Promise.all([through(X, M, false), through(X, W, false)]).then(() => !C.halted));
    await gates(X, "win2");
    await $(C.wait(1200));
    await gates(X, "win1");
    await $(C.wait(1800));
    await gates(X, "dark");
    await $(C.wait(2500));
    await $(X.hide(hen, 800));
    await gates(X, "none");
  },

  async walk(X) {
    const { C, S, W, narrow } = X;
    await gates(X, "none");
    const x0 = X.card.r - 16, x1 = X.card.l + 16, mid = X.card.l + W * 0.45;
    const win = C.actor(S.window, "window");
    C.place(win, Math.min(X.card.r - 20, mid + 96), X.y, 1);
    win.el.style.opacity = "0";
    const D = X.mk("drummer", x0, -1, "bstand", { speed: 34 }), L = X.mk("buff", x0, -1, "uarm", { speed: 34 });
    deckAll(X, D, -7);
    X.show(D);
    const dg = X.walk(D, mid - 24, 34, "bwalk0");
    await $(C.wait(1500));
    X.show(L);
    await Promise.all([dg, X.walk(L, mid + 30, 34, "uarm0")]);
    X.set(D, "bstand", -1);
    X.set(L, "uarm", -1);
    await $(C.wait(1000));
    X.set(L, "finger", -1);
    await $(C.wait(900));
    notes(X, mid - 8, X.y - 42);
    await $(C.wait(700));
    X.show(win, 900);
    await $(C.wait(700));
    X.set(L, "hush", -1);
    X.set(D, "bstand", -1);
    await $(C.wait(2600));
    D.cycle = 900; L.cycle = 900;
    const ms = ((mid - 24 - x1) / 18) * 1000;
    X.run.later(ms - 500, () => X.hide(D));
    X.run.later(((mid + 30 - x1) / 18) * 1000 - 500, () => X.hide(L));
    await Promise.all([X.walk(D, x1, 18, "bwalk0"), X.walk(L, x1, 18, "tip0"), C.wait(ms).then(() => X.hide(win, 900))]);
  },
};

const glowAt = (el, i, h) => {
  const q = turnPoint(i, h), g = el.querySelector('[data-pr="halo"]');
  if (g) g.style.transform = `translate(${(TX + q.dx + 1) * 2}px,${(q.row - 7) * 2}px)`;
};
// A soft round halo at a torch (fog), a warm ring on snow.
function halo(X, a, hidden = false, behind = false) {
  const { P, run } = X;
  const box = document.createElement("div");
  box.dataset.pr = "halo";
  const h = CAST[a.who].h - 9;
  if (P.fog) box.innerHTML = steadyGlowHtml(44, (behind ? PX - 12 : PX + 13) * 2, (PH - h - 4) * 2, { opacity: 0.8 });
  if (P.snow) box.innerHTML += `<div style="position:absolute;left:8px;top:${PH * 2 - 6}px;width:56px;height:12px;border-radius:50%;border:3px solid rgba(255,170,60,.7);box-sizing:border-box"></div>`;
  if (hidden) box.style.display = "none";
  a.el.fl.appendChild(box);
  return box;
}

// No card wide enough: a walk along the bottom of the screen.
async function along(X) {
  const { C, L, P } = X, vw = innerWidth, cell = P.cell;
  const who = cell === "small" ? ["hen"] : cell === "dawn" ? ["hen", "buff"] : cell === "morning" || cell === "afternoon" ? ["banner", "bride", "goat", "drummer"] : cell === "dusk" ? ["man", "woman"] : ["drummer", "buff"];
  let off = 0;
  const all = who.map((k) => {
    let a, carry = null;
    if (k === "hen") { a = C.actor(X.S.hen, "hen", { speed: 40, cycle: 300, n: 2 }); a.who = k; a.poses = []; }
    else a = X.mk(k === "banner" ? "bannerLow" : k, 0, -1, "stand", { speed: 40, name: k === "banner" ? "standard" : undefined });
    if (cell === "dawn" && k === "buff") carry = "uarm0";
    if (cell === "dusk") { // each to the free side: he ahead, she behind
      carry = k === "woman" ? "rtwalk0" : "twalk0"; halo(X, a, false, k === "woman"); }
    if (k === "drummer" && cell === "night") { carry = "bwalk0"; deckAll(X, a, -7); }
    else if (k === "drummer" && P.decked) deckAll(X, a, 4);
    const x0 = vw + 30 + off;
    off += cell === "dusk" ? 90 : 48;
    C.place(a, x0, L.y, -1);
    a.el.style.opacity = "1";
    return { a, x0, carry };
  });
  const dist = vw + 60 + off;
  const go = all.map((m) => {
    if (m.a.who === "hen") { C.cycle(m.a, HENS.walk0, 2, 300, -1); const x0 = m.a.x; return C.move(m.a.el, [C.at(m.a, x0, L.y), C.at(m.a, x0 - dist, L.y)], (dist / 40) * 1000); }
    return X.walk(m.a, m.x0 - dist, 40, m.carry);
  });
  if ((await Promise.all(go)).some((ok) => !ok)) throw STOP;
}

async function procka(run, ctx) {
  if (!(await run.settle(800))) return;
  const S = sprites(), D = diaryOf(run, "prDate");
  const cell = cellName(ctx), n = D.st[cell] || 0;
  const P = planOf(ctx, n);
  const st = run.pr || (run.pr = { el: null, d: null });
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 180);
  let card = cards.find((c) => c.el === st.el);
  if (!card) {
    let pool = upperCards(cards, 300, 0.92).filter((c) => c.room >= 70);
    if (!pool.length) pool = upperCards(cards, 180, 0.95);
    card = blankFirst(pool, { w: 200, up: 62 })[0] || cards[0] || null;
    st.el = card && card.el;
  }
  const L = card ? cardLeg(card, -1, 12) : edgeLeg(-1, 40);
  const extra = [];
  const done = await castPass(run, { legs: card ? [L] : null, speed: 40, cycle: 560, stand: 4, halt: () => extra.forEach((e) => e.remove()) }, async (C) => {
    const X = { run, ctx, P, S, C, L, D, extra, card, y: L.y, speed: 40 };
    if (card) {
      X.W = card.width;
      X.narrow = card.width < 300;
      X.end = inkCost(card, card.left, 100, 52, []) <= inkCost(card, card.left + card.width - 100, 100, 52, []) ? 1 : -1;
      X.low = card.room < 92;
    }
    company(X);
    diaryMark(D, cell, n + 1);
    if (card) await SCRIPT[P.scene](X);
    else await along(X);
    return true;
  });
  extra.forEach((e) => e.remove());
  if (done && card) await run.sleep(500);
}

defineSeason({
  id: "procka-rs",
  name: "Pročka",
  since: "0.3.4",
  version: 2,
  aka: ["Прочка", "Bele poklade"],
  cultures: ["serbia"],
  date: DATE.orthodoxEaster(-49),
  region: "Sirinićka Župa",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: procka,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the standard-bearer with the banner", select: '[data-sf-actor="standard"]' },
  },
  internals: { gatesFrame, turnFrame, ART, PR_PAL, CAST, POSES, DPOSES, SPOSES, HENS, GATE_KEYS, RIM, SCENES, turnPoint, personFrame, planOf, sceneOf, sheetName, sprites },
});
