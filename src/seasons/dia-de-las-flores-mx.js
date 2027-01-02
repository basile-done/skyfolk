// dia-de-las-flores-mx: Día de las Flores, the Friday before Palm Sunday and the evening before (Guanajuato's flower stalls in a small garden, music on Thursday night, bunches given from hand to hand)
//
// The custom of the city of Guanajuato. The garden with its stalls, the dance
// of the Thursday night, the walk with flowers, the balconies and one small
// altar seen through a door (a table, a plain frame with nothing drawn in it,
// flowers, two candles: nothing is done at it). No flower has a name, nothing
// is written, nobody drinks. Who the people are, the alley's string of paper
// flowers, the last buckets and the empty garden are the show's own.

// ---- art
const DF_PAL = {
  ...PAL,
  S: "#b07650", T: "#96603f", U: "#c08a60", R: "#7a3f34", H: "#2a1c14", J: "#8c8c94", F: "#d9b46a", f: "#b98f45",
  A: "#e9e2cf", C: "#3f6f9a", D: "#315780", E: "#4d8a5a", G: "#356845", I: "#b4533f", K: "#8f3d2d", M: "#c99a3c", N: "#a37a2a",
  O: "#7a5a8e", P: "#5e426f", Q: "#d8d2c4", V: "#b9b2a2", W: "#f4f1e8", X: "#55505a", Y: "#3e3a44", Z: "#6a4a32", L: "#9fc46a",
  1: "#f6f3ea", 2: "#f2c531", 3: "#ee7fae", 4: "#d63a3a", 5: "#9a5cc6", 6: "#f08a2c", 7: "#2f7040", 8: "#5c9c55", 9: "#3c6e3c",
  i: "#33333d", j: "#c8a275", m: "#7f8794", q: "#a7774a", t: "#86bde0", x: "#d8d5cc", z: "#6d5540",
  B: "#8f8a80", h: "#70604f", c: "#74807a", p: "#9c9585", // the blankets (one plain colour each) and the folds of the covers
};
const FW = 20, FH = 26; // a figure's grid, facing right; its feet on the last row
// The poses somebody walks in (one standing picture and four steps each), then those held standing or sitting.
const WALKS = ["down", "carry", "out", "back", "up", "two", "cout", "chest", "chout", "dance", "twirl"];
const POSES = [...WALKS, "smell", "csmell", "chsmell", "both", "bend", "cbend", "hat", "stretch", "sit", "count", "shy", "sleep", "lean", "kiss", "set", "reach", "pin", "blow"];
const SEATED = ["sit", "sleep", "lean", "stretch"];
const LEGS = [[0, 0], [-2, 2], [0, 0], [2, -2], [0, 0]]; // standing, then the walk
// Where the hands of a pose hold things: h the front hand, k the far one (art px; the torso's top row is t).
const HANDS = {
  down: { h: [12, 7] }, carry: { h: [15, 4] }, out: { h: [16, 4] }, back: { h: [4, 6] }, up: { h: [15, -4] }, smell: { h: [15, 1] },
  two: { h: [15, 4], k: [3, 4] }, cout: { h: [16, 4], k: [3, 3] }, csmell: { h: [15, 2], k: [3, 3] }, both: { h: [15, 1] }, bend: { h: [16, 6] },
  hat: { h: [13, -2], k: [4, 7] }, stretch: { h: [16, -3], k: [3, -3] }, sit: { h: [13, 6] }, count: { h: [14, 5] }, shy: { h: [16, 4] }, sleep: { h: [12, 7] }, kiss: { h: [15, 6] },
  chest: { h: [12, 6], k: [8, 6] }, chout: { h: [16, 4], k: [8, 6] }, chsmell: { h: [15, 2], k: [8, 6] },
  dance: { h: [16, 3], k: [4, 6] }, twirl: { h: [16, -3], k: [4, 6] }, cbend: { h: [16, 6], k: [3, 5] }, lean: { h: [14, 6] },
  set: { h: [16, 0], k: [9, 8] }, reach: { h: [15, -4], k: [9, 8] }, pin: { h: [15, -4], k: [14, 3] }, blow: { h: [13, -1] },
};
const TOP = { adult: 4, teen: 8, child: 10 }; // the head's top row by age
const torsoTop = (o) => TOP[o.age || "adult"] + 7;
// How far a pose carries the head forward and down.
const headOf = (pose) => (pose === "kiss" ? [4, 3] : /bend$/.test(pose) ? [3, 3] : pose === "lean" ? [3, 1] : [0, pose === "shy" ? 1 : /smell$/.test(pose) ? 1 : 0]);
// One figure in one pose and one step. o: age, skin, hair, c/d coat, p legs, skirt, hat, apron, shawl, plait, long, grey, scarf,
// hood (a raincoat), bare (short sleeves), blanket (one plain colour round the shoulders, never with a hat), cap, load ("bundle", "yoke", "armful"), half (a householder behind a rail).
const figure = (o, pose, step) => {
  const g = grid(FW, FH), [P, H, V] = pen(g), sit = SEATED.includes(pose);
  const h0 = TOP[o.age || "adult"] + (sit ? 3 : 0), t = h0 + 7;
  const sk = o.skin || "S", hair = o.hair || "H", c = o.hood ? o.hood : o.c, d = o.hood ? "Y" : o.d;
  const bend = /bend$/.test(pose) || pose === "kiss" || pose === "lean", [dx, dy] = headOf(pose), low = bend ? 0 : dy;
  const legTop = t + 8 - (sit ? 1 : 0), [a, b] = LEGS[step];
  // legs
  if (!o.half) {
    if (sit) { H(8, 14, legTop, o.p); H(8, 14, legTop + 1, o.p); for (let y = legTop + 2; y < FH; y++) H(13, 14, y, o.skirt ? sk : o.p); H(13, 15, FH - 1, "k"); }
    else for (let y = legTop; y < FH; y++) {
      const k = (y - legTop) / Math.max(1, FH - 1 - legTop), ch = y === FH - 1 ? "k" : o.skirt ? sk : o.p;
      for (const [x, s, up] of [[8, a, step === 2], [10, b, step === 4]]) {
        const px0 = Math.round(x + s * k);
        if (!(up && y === FH - 1)) H(px0, px0 + (y === FH - 1 ? 2 : 1), y, ch);
      }
    }
    if (o.skirt && !sit) for (let y = legTop - 1; y < FH - 3; y++) { const w = Math.min(2, (y - legTop + 2) >> 1); const sway = /^(dance|twirl)$/.test(pose) ? [0, -1, 0, 1, 0][step] * Math.min(2, (y - legTop + 1) >> 1) : 0; H(7 - w + sway, 12 + w + sway, y, o.p); }
  }
  // the torso
  for (let y = t; y < t + 8; y++) { const l = bend ? Math.round(((t + 8 - y) * dx) / 8) : 0; if (y - (bend ? 1 : 0) >= 0) H(7 + l, 12 + l, y, c); P(7 + l, y, d); }
  if (o.hood) for (let y = t + 7; y < Math.min(FH - 3, t + 11); y++) { H(6, 13, y, c); P(6, y, d); }
  if (o.apron && !o.hood) for (let y = t + 4; y < Math.min(FH - 3, t + 11); y++) H(9, 12, y, "A");
  if (o.shawl && !o.hood) { H(6, 13, t, o.shawl); H(6, 12, t + 1, o.shawl); H(6, 9, t + 2, o.shawl); H(6, 7, t + 3, o.shawl); }
  // over both shoulders, open in front, down the back (to the ground of somebody who sits)
  if (o.blanket) for (let y = t; y < (sit ? FH - 1 : t + 9); y++) { const l = bend && y < t + 8 ? Math.round(((t + 8 - y) * dx) / 8) : 0; if (y < t + 2) H(6 + l, 13 + l, y, o.blanket); else { H(5 + l, 8 + l, y, o.blanket); if (y < t + 4) H(12 + l, 13 + l, y, o.blanket); } }
  if (o.snowed) { H(7 + (bend ? dx : 0), 12 + (bend ? dx : 0), t, "n"); H(7 + (bend ? dx : 0), 8 + (bend ? dx : 0), t + 1, "n"); }
  // the head
  const hx = dx, hy = h0 + dy;
  if (o.hood) { H(7 + hx, 12 + hx, hy - 1, c); for (let y = hy; y <= hy + 6; y++) H(6 + hx, 13 + hx, y, c); }
  H(8 + hx, 12 + hx, hy, hair); H(7 + hx, 12 + hx, hy + 1, hair); H(7 + hx, 8 + hx, hy + 2, hair);
  for (let y = hy + 2; y <= hy + 6; y++) H(9 + hx - (y > hy + 2 ? 1 : 0), 12 + hx, y, sk);
  V(7 + hx, hy + 2, hy + (o.long || o.plait ? 7 : 4), o.hood ? c : hair);
  if (o.long && !o.hood) V(6 + hx, hy + 3, hy + 8, hair);
  if (o.plait) { V(6 + hx, hy + 5, hy + 10, o.hood ? c : hair); P(6 + hx, hy + 11, "4"); }
  if (o.bun && !o.hood) { H(5 + hx, 6 + hx, hy + 3, hair); H(5 + hx, 6 + hx, hy + 4, hair); }
  const ey = hy + 3 + (low ? 1 : 0), shut = pose === "sleep" || pose === "lean" || pose === "stretch" || pose === "kiss" || /smell$/.test(pose);
  P(9 + hx, ey, shut ? "z" : "k"); P(11 + hx, ey, shut ? "z" : "k");
  if (shut) { P(8 + hx, ey, "z"); P(12 + hx, ey, "z"); }
  P(10 + hx, hy + (pose === "shy" ? 6 : 5), "R"); // a bowed head keeps its eyes and mouth, only lower
  if (pose === "stretch") { P(10 + hx, hy + 5, "k"); P(10 + hx, hy + 6, "k"); P(11 + hx, hy + 5, "k"); }
  if (o.blush) for (const x of [8, 12]) { P(x + hx, hy + 4, "4"); P(x + hx, hy + 5, "4"); }
  if (o.scarf && !o.hood) { H(7 + hx, 12 + hx, hy + 7, o.scarf); H(8 + hx, 12 + hx, hy + 8, o.scarf); for (let y = hy + 9; y < hy + 12; y++) H(11 + hx, 12 + hx, y, o.scarf); }
  const lift = pose === "hat" ? 3 : 0;
  if (o.hat && !o.hood) { const y = Math.max(0, hy - lift); H(8 + hx, 11 + hx, y - 1, "F"); H(8 + hx, 11 + hx, y, "f"); H(6 + hx, 13 + hx, y + 1, "F"); }
  if (o.cap && !o.hood) { H(8 + hx, 11 + hx, hy - 1, o.cap); H(7 + hx, 12 + hx, hy, o.cap); H(7 + hx, 12 + hx, hy + 1, o.cap); }
  // the load on the road
  if (o.load === "bundle") {
    for (let y = h0 + 1; y <= t + 7; y++) { const w = y < h0 + 3 || y > t + 5 ? 1 : 0; H(1 + w, 6 - w, y, "x"); P(1 + w, y, "V"); }
    [["3", 1, -1], ["2", 3, -2], ["4", 5, -1], ["1", 2, 0], ["5", 4, 0], ["6", 6, 0]].forEach(([ch, x, y]) => { H(x - 1, x, h0 + y, ch); P(x, h0 + y + 1, "7"); });
    line(g, 5, t - 1, 10, t + 1, "Z");
  }
  // arms: an upper arm to the elbow and a forearm to the hand, the same length in every pose
  const arm = (sx, sy, ex, ey2, x, y, sleeve) => {
    const cloth = o.bare && !o.hood ? sk : sleeve;
    line(g, sx, sy, ex, ey2, cloth);
    line(g, ex, ey2, x, y, cloth);
    if (cloth === sk) { H(sx, sx + 1, sy, sleeve); H(sx, sx + 1, sy + 1, sleeve); } // a short sleeve
    H(x, x + 1, y, sk); H(x, x + 1, y + 1, sk);
  };
  const front = (ex, ey2, x, y) => arm(10 + dx, t + 1 + (bend ? 1 : 0), ex, t + ey2, x, t + y, d), far = (ex, ey2, x, y) => arm(8 + dx, t + 1, ex, t + ey2, x, t + y, d);
  if (o.load === "yoke") {
    H(0, 19, t, "Z"); front(13, 4, 14, 0); far(6, 4, 4, 0);
    for (const x of [0, 15]) { V(x + 2, t + 1, t + 4, "z"); for (let y = t + 6; y <= t + 10; y++) H(x, x + 4, y, y === t + 7 ? "X" : "m"); H(x, x + 1, t + 5, "3"); H(x + 2, x + 2, t + 4, "2"); H(x + 3, x + 4, t + 5, "4"); }
  } else if (o.load === "armful") {
    [["1", 11, -3], ["3", 14, -4], ["2", 17, -3], ["5", 10, -1], ["4", 13, -1], ["6", 16, -1], ["2", 11, 1], ["1", 15, 1], ["3", 13, 2]].forEach(([ch, x, y]) => { H(x, x + 2, t + y, ch); H(x, x + 2, t + y + 1, ch); });
    for (let y = t + 3; y <= t + 6; y++) H(11, 16 - ((y - t) >> 1), y, "7");
    front(12, 6, 16, 4);
  } else if (pose === "down") { if (o.load === "bundle") front(12, 2, 10, 1); else front(11, 4, 11, 6); }
  else if (pose === "carry") front(11, 6, 14, 4);
  else if (pose === "out" || pose === "shy") front(12, 5, 15, 4);
  else if (pose === "back") arm(8, t + 1, 6, t + 4, 4, t + 6, d);
  else if (pose === "up") front(15, 1, 14, -4);
  else if (pose === "smell") front(12, 5, 14, 1);
  else if (pose === "two") { front(12, 6, 14, 4); far(6, 6, 2, 4); }
  else if (pose === "cout") { front(12, 5, 15, 4); far(5, 5, 2, 3); }
  else if (pose === "csmell") { front(12, 5, 14, 2); far(5, 5, 2, 3); }
  else if (pose === "both") { far(10, 4, 13, 1); front(13, 4, 15, 0); }
  else if (pose === "bend") front(13, 5, 15, 6);
  else if (pose === "cbend") { far(5, 4, 2, 5); front(13, 5, 15, 6); }
  else if (pose === "lean") front(12, 5, 13, 6);
  else if (pose === "dance") { far(6, 4, 3, 6); front(13, 3, 15, 3); }
  else if (pose === "twirl") { far(6, 4, 3, 6); front(14, 0, 15, -3); }
  else if (pose === "kiss") front(13, 6, 14, 6);
  else if (pose === "hat") { far(6, 4, 4, 6); arm(10, t + 1, 15, t, 13, Math.max(0, h0 - 2), d); }
  else if (pose === "stretch") { front(15, 2, 16, -3); far(4, 2, 2, -3); }
  else if (pose === "sit" || pose === "sleep") front(12, 5, 12, 6);
  else if (pose === "count") { far(9, 5, 12, 5); front(12, 4, 14, 5); }
  else if (pose === "chest") { far(7, 4, 8, 6); front(13, 4, 11, 6); }
  else if (pose === "chout") { far(7, 4, 8, 6); front(12, 5, 15, 4); }
  else if (pose === "chsmell") { far(7, 4, 8, 6); front(12, 5, 14, 2); }
  else if (pose === "set") { far(7, 5, 8, 7); front(13, 3, 15, 0); }
  else if (pose === "reach") { far(7, 5, 8, 7); front(15, 1, 14, -4); }
  else if (pose === "pin") { far(11, 4, 13, 3); front(15, 1, 14, -4); }
  else if (pose === "blow") { far(12, 3, 14, 0); front(12, 3, 12, 0); }
  return out(o.half ? g.slice(0, t + 6) : g);
};
const sheet = (o) => POSES.flatMap((p) => (WALKS.includes(p) ? LEGS : [0]).map((_, s) => figure(o, p, s)));
const idx = (pose, step = 0) => { const i = WALKS.indexOf(pose); return i < 0 ? WALKS.length * (LEGS.length - 1) + POSES.indexOf(pose) : i * LEGS.length + step; };

// The people: plain clothes, warm brown faces, the same face for everybody.
const PEOPLE = {
  mother: { c: "E", d: "G", p: "Z", skirt: true, hat: true, apron: true, bun: true, skin: "S" },
  father: { c: "Q", d: "V", p: "z", hat: true, apron: true, skin: "T" },
  son: { age: "teen", c: "A", d: "V", p: "z", hat: true, apron: true, skin: "S" },
  man: { c: "W", d: "x", p: "X", skin: "S" },
  woman: { c: "3", d: "I", p: "D", skirt: true, long: true, skin: "U" },
  gran: { c: "O", d: "P", p: "X", skirt: true, bun: true, hair: "J", shawl: "V", skin: "T" },
  girl: { age: "child", c: "M", d: "N", p: "E", skirt: true, plait: true, skin: "S" },
  friend1: { c: "C", d: "D", p: "Y", skirt: true, long: true, skin: "T" },
  friend2: { c: "I", d: "K", p: "G", skirt: true, plait: true, skin: "S" },
  oldman: { c: "z", d: "Z", p: "Y", hat: true, hair: "J", skin: "U" },
  stranger: { c: "D", d: "Y", p: "z", skin: "T" },
  sweeper: { c: "M", d: "N", p: "P", skirt: true, apron: true, bun: true, skin: "S" },
  lass: { age: "teen", c: "5", d: "P", p: "C", skirt: true, long: true, skin: "U" },
  player: { c: "X", d: "Y", p: "k", skin: "S" },
  host1: { c: "I", d: "K", p: "X", skin: "S", half: true, bun: true },
  host2: { c: "C", d: "D", p: "X", skin: "U", half: true },
};
const GROWERS = ["mother", "father", "son"];
const COATS = { mother: "9", father: "z", son: "C", man: "D", woman: "O", gran: "P", girl: "M", friend1: "E", friend2: "N", oldman: "X", stranger: "9", sweeper: "C", lass: "I", player: "z", host1: "9", host2: "z" };
const SCARVES = { mother: "I", father: "I", son: "C", man: "I", woman: "W", gran: "I", girl: "4", friend1: "2", friend2: "W", oldman: "I", stranger: "M", sweeper: "I", lass: "W", player: "I", host1: "W", host2: "I" };
// What the growers put on against the cold: a plain blanket and a knitted cap; the hat is off.
const BLANKETS = { mother: "B", father: "h", son: "c" }, CAPS = { mother: "h", father: "Y", son: "D" };
const wrapped = (who) => ({ blanket: BLANKETS[who], hat: false });
const VARIANTS = {
  dry: () => ({}),
  wet: (who) => ({ hood: COATS[who] }),
  cold: (who) => (GROWERS.includes(who) ? { ...wrapped(who), cap: CAPS[who], scarf: SCARVES[who] } : { scarf: SCARVES[who] }),
  snow: (who) => ({ ...VARIANTS.cold(who), snowed: true }),
  hot: () => ({ bare: true, shawl: null }),
};
// A figure's sheet, drawn when first asked for (its frames too) and released by the core with the rest.
const sheetOf = (o) => {
  let frames = null;
  return lazyArt({ s: { get frames() { return frames || (frames = sheet(o)); }, pal: DF_PAL } });
};
const LOADS = { mother: "bundle", father: "yoke", son: "armful" };
const SHEETS = Object.fromEntries(Object.entries(PEOPLE).flatMap(([who, o]) => [
  ...Object.keys(VARIANTS).map((v) => [`${who}_${v}`, sheetOf({ ...o, ...VARIANTS[v](who) })]),
  ...(LOADS[who] ? Object.keys(VARIANTS).map((v) => [`${who}_${v}_load`, sheetOf({ ...o, ...VARIANTS[v](who), load: LOADS[who] })]) : []),
  ...(GROWERS.includes(who) ? Object.keys(VARIANTS).map((v) => [`${who}_${v}_wrap`, sheetOf({ ...o, ...VARIANTS[v](who), ...wrapped(who) })]) : []),
  ...(who === "son" ? Object.keys(VARIANTS).map((v) => [`${who}_${v}_red`, sheetOf({ ...o, ...VARIANTS[v](who), blush: true })]) : []),
]));

// A bunch: mixed heads in one main colour on green stems, tied with a strip of leaf.
const COLOURS = { white: "1", yellow: "2", pink: "3", red: "4", purple: "5", orange: "6" };
const NAMES = Object.keys(COLOURS);
const bunch = (ch, other) => {
  const g = grid(7, 10), [P, H] = pen(g);
  H(1, 2, 0, ch); H(4, 5, 0, ch); H(0, 6, 1, ch); H(0, 6, 2, ch); H(1, 5, 3, ch);
  P(3, 1, other); P(1, 2, other); P(5, 2, other); P(3, 3, "8");
  H(2, 4, 4, "7"); H(2, 4, 5, "8"); H(1, 5, 6, "L"); P(5, 7, "L"); H(2, 4, 7, "7"); P(2, 8, "7"); P(4, 8, "7"); P(3, 9, "7");
  return out(g);
};
const BUNCHES = Object.fromEntries(NAMES.map((n) => [n, [bunch(COLOURS[n], n === "white" ? "2" : "1")]]));
const BREATH = ["..oo..", ".onno.", "onnnno", ".oooo."];
const HEAD = (() => { const g = grid(3, 3), [P, H] = pen(g); H(0, 2, 1, "3"); P(1, 0, "3"); P(1, 2, "3"); P(1, 1, "2"); return out(g); })();
// The tops of a bunch peeking out of an apron pocket.
const PEEK = [".55.55.", "5515555", "5555155", ".58885.", "AAAAAAA", "AVVVVVA"];
const PETALS_IN = ["1", "2", "3", "4", "5", "6"];
// A big flat paper flower, a head wide.
const paper = (ch) => {
  const g = grid(7, 7), [P, H] = pen(g);
  H(2, 4, 0, ch); H(1, 5, 1, ch); H(0, 6, 2, ch); H(0, 6, 3, ch); H(0, 6, 4, ch); H(1, 5, 5, ch); H(2, 4, 6, ch);
  P(3, 0, "."); P(0, 3, "."); P(6, 3, "."); P(3, 6, "."); H(2, 4, 3, "W"); P(3, 2, "W"); P(3, 4, "W"); P(3, 3, ch === "2" ? "6" : "2");
  return out(g);
};
const PAPER = PETALS_IN.slice(1).map(paper);
// A table of the flower stall with its heaps, and buckets before it: full, thin (a third gone), few, none, covered.
const stall = (stock, k) => {
  const g = grid(30, 20), [P, H, V] = pen(g);
  if (stock === "cover") {
    // a canvas over the three heaps, sagging between them, with a few folds
    for (let i = 0; i < 28; i++) {
      const edge = Math.min(i, 27 - i), y = edge < 1 ? 9 : edge < 2 ? 7 : 5 + Math.round(2 * (1 - Math.abs(Math.sin((3 * Math.PI * (i + 0.5)) / 28))));
      for (let yy = y; yy <= 15; yy++) P(i + 1, yy, yy === y ? "Q" : i % 9 === 4 && yy > y + 3 ? "p" : "V");
    }
    V(3, 16, 19, "Z"); V(26, 16, 19, "Z");
    [6, 13, 21].forEach((x, j) => { const ch = PETALS_IN[(j * 2 + k) % 6]; H(x, x + 2, 16, ch); H(x, x + 2, 17, "8"); H(x - 1, x + 3, 18, "m"); H(x, x + 2, 19, "m"); });
    return out(g);
  }
  // a table folded on the paving, and on its way up
  if (stock === "flat") { H(1, 28, 17, "j"); H(1, 28, 18, "q"); H(3, 12, 19, "Z"); H(17, 26, 19, "Z"); return out(g); }
  if (stock === "half") { H(1, 28, 13, "j"); H(1, 28, 14, "q"); line(g, 4, 15, 8, 19, "Z"); line(g, 25, 15, 21, 19, "Z"); return out(g); }
  H(1, 28, 9, "j"); H(1, 28, 10, "q"); V(2, 11, 19, "Z"); V(27, 11, 19, "Z");
  const heads = stock === "full" ? 9 : stock === "thin" ? 6 : 0;
  for (let i = 0; i < heads; i++) {
    const x = 1 + i * 3 + (heads === 6 ? 4 : 0), ch = PETALS_IN[(i + k) % 6], y = 5 + (i % 2);
    H(x, x + 1, y - 2, ch); H(x - (i ? 0 : 0), x + 2, y - 1, ch); H(x, x + 2, y, ch); P(x + 1, y - 1, ch === "1" ? "2" : "1"); H(x, x + 2, y + 1, "8"); H(x, x + 1, y + 2, "7"); H(x, x + 2, 8, "7");
  }
  const pails = stock === "full" ? [4, 12, 20] : stock === "thin" ? [5, 18] : stock === "none" ? [] : [12];
  pails.forEach((x, j) => {
    const ch = PETALS_IN[(j * 2 + k + 3) % 6];
    H(x + 1, x + 4, 11, ch); H(x, x + 5, 12, ch); P(x + 2, 12, ch === "1" ? "2" : "1"); H(x + 1, x + 4, 13, "8");
    for (let y = 14; y <= 19; y++) H(x + (y > 17 ? 1 : 0), x + 5 - (y > 17 ? 1 : 0), y, y === 14 ? "x" : "m");
  });
  return out(g);
};
const STOCKS = ["full", "thin", "few", "none", "cover", "flat", "half"];
const STALLS = STOCKS.flatMap((s) => [0, 2, 4].map((k) => stall(s, k)));
const stallFrame = (stock, k) => STOCKS.indexOf(stock) * 3 + k;
// A clipped tree: a round trimmed crown on a trunk. Frame 1: snow on it.
const tree = (snow) => {
  const g = grid(20, 32), [P, H] = pen(g);
  for (let y = 0; y < 14; y++) { const w = y === 0 || y === 13 ? 5 : y === 1 || y === 12 ? 7 : y < 3 || y > 10 ? 8 : 9; H(10 - w, 9 + w, y, "9"); for (let x = 10 - w + (y % 3); x < 9 + w; x += 4) P(x, y, "7"); }
  H(5, 8, 2, "8"); H(4, 6, 3, "8");
  for (let y = 14; y < 32; y++) H(9, 10, y, "Z");
  if (snow) { H(5, 14, 0, "W"); H(3, 16, 1, "W"); H(2, 5, 2, "W"); H(14, 17, 2, "W"); P(1, 3, "W"); P(18, 3, "W"); }
  return out(g);
};
// The bandstand roof on its posts (the band stands under it).
const bandstand = (w, low) => {
  const g = grid(w, 36), [P, H, V] = pen(g), mid = w >> 1;
  if (low) { // the wide, flat roof it has in the rain, with posts between
    for (let y = 3; y <= 8; y++) H(Math.max(0, Math.round(w * (0.3 - (y - 3) * 0.06))), Math.min(w - 1, Math.round(w * (0.7 + (y - 3) * 0.06))), y, y % 2 ? "I" : "K");
    H(0, w - 1, 9, "X"); for (let x = 2; x < w - 2; x += 4) P(x, 10, "M");
    for (let i = 0, n = Math.round(w / 38); i <= n; i++) V(1 + Math.round((i * (w - 3)) / n), 10, 35, "X");
    return out(g);
  }
  V(mid, 0, 2, "X");
  for (let y = 2; y <= 8; y++) H(Math.max(0, mid - (y - 1) * Math.ceil(w / 14)), Math.min(w - 1, mid + (y - 1) * Math.ceil(w / 14)), y, y % 2 ? "I" : "K");
  H(0, w - 1, 9, "X"); for (let x = 2; x < w - 2; x += 4) P(x, 10, "M");
  V(1, 10, 35, "X"); V(w - 2, 10, 35, "X");
  return out(g);
};
const FOUNTAIN = (f) => {
  const g = grid(20, 16), [P, H, V] = pen(g);
  H(1, 18, 9, "x"); for (let y = 10; y <= 15; y++) H(2, 17, y, y === 10 ? "t" : "m"); H(1, 18, 15, "x");
  V(9, 3, 9, "x"); V(10, 3, 9, "m"); H(7, 12, 4, "x");
  for (const [x, y] of f ? [[9, 1], [6, 5], [13, 5], [5, 7], [14, 7]] : [[10, 1], [7, 4], [12, 4], [6, 8], [13, 8]]) { P(x, y, "t"); P(x, y + 1, "t"); }
  return out(g);
};
const BENCH = (() => { const g = grid(22, 12), [, H, V] = pen(g); H(0, 21, 1, "q"); H(0, 21, 3, "q"); H(0, 21, 7, "j"); H(0, 21, 8, "Z"); V(1, 1, 11, "X"); V(20, 1, 11, "X"); return out(g); })();
// An iron balcony: a rail and thin bars (the card behind shows through), a stone slab on two brackets, two pots with flowers.
const BALCONY = (() => {
  const g = grid(38, 17), [P, H, V] = pen(g);
  H(0, 37, 2, "X"); H(0, 37, 3, "i"); for (let x = 1; x < 38; x += 5) V(x, 4, 11, "i");
  H(0, 37, 12, "x"); H(0, 37, 13, "m"); for (const x of [4, 31]) { H(x, x + 2, 14, "m"); H(x, x + 1, 15, "m"); P(x, 16, "m"); }
  for (const x of [8, 25]) { H(x, x + 4, 9, "I"); H(x, x + 4, 10, "I"); H(x + 1, x + 3, 11, "K"); P(x, 8, "8"); P(x + 2, 7, "3"); P(x + 1, 8, "2"); P(x + 3, 8, "4"); P(x + 2, 8, "8"); P(x + 4, 7, "1"); P(x + 4, 8, "8"); }
  return out(g);
})();
// The arcade at the garden's edge (a storm): n arches, no wall between the pillars.
const arcade = (n) => {
  const w = n * 20 + 4, g = grid(w, 36), [, H, V] = pen(g);
  H(0, w - 1, 0, "j"); H(0, w - 1, 1, "q"); H(0, w - 1, 2, "j");
  for (let i = 0; i <= n; i++) { const x = i * 20; V(x, 3, 35, "j"); V(x + 1, 3, 35, "q"); V(x + 2, 3, 35, "j"); if (i < n) { H(x + 3, x + 6, 3, "j"); H(x + 3, x + 4, 4, "j"); H(x + 16, x + 19, 3, "j"); H(x + 18, x + 19, 4, "j"); } }
  return out(g);
};
// A rain cloth tied between the trees.
const cloth = (w) => { const g = grid(w, 6), [P, H] = pen(g); for (let x = 0; x < w; x++) { const s = Math.round(2 * Math.sin((Math.PI * x) / (w - 1))); P(x, s, "t"); P(x, s + 1, "C"); P(x, s + 2, "C"); } H(0, 1, 0, "Z"); H(w - 2, w - 1, 0, "Z"); return out(g); };
// A house front with its open door; inside, the small table: white cloth, a plain frame with nothing in it, flowers, two candles.
const door = (k) => { // k: how many yellow bunches the grandmother has added
  const g = grid(34, 38), [P, H, V] = pen(g);
  H(0, 33, 0, "I"); H(0, 33, 1, "K");
  for (let y = 2; y <= 37; y++) { H(0, 4, y, "j"); H(29, 33, y, "j"); }
  H(5, 28, 2, "j"); H(5, 28, 3, "q"); V(5, 3, 37, "Z"); V(28, 3, 37, "Z");
  for (let y = 4; y <= 37; y++) H(6, 27, y, "z");
  // the leaf, opened outwards
  for (let y = 4; y <= 37; y++) H(29, 31, y, "Z"); P(30, 22, "2");
  // the frame on the wall: gold edge, a plain blue-grey ground
  for (let y = 13; y <= 22; y++) H(13, 20, y, y === 13 || y === 22 ? "M" : "m"); V(13, 13, 22, "M"); V(20, 13, 22, "M");
  // the table and its white cloth
  H(8, 25, 25, "W"); H(8, 25, 26, "W"); for (let y = 27; y <= 33; y++) H(9, 24, y, y % 3 ? "W" : "x"); V(10, 34, 37, "Z"); V(23, 34, 37, "Z");
  // two candles, steady
  for (const x of [9, 23]) { V(x, 19, 24, "A"); V(x + 1, 19, 24, "x"); P(x, 17, "2"); P(x + 1, 18, "6"); P(x, 18, "2"); }
  // flowers
  for (const [x, ch] of [[11, "5"], [20, "1"]]) { H(x, x + 2, 22, ch); H(x, x + 2, 23, ch); P(x + 1, 21, ch); P(x + 1, 24, "8"); }
  if (k) { H(15, 18, 23, "2"); H(15, 18, 24, "2"); P(16, 23, "1"); }
  if (k > 1) { H(15, 17, 21, "2"); H(15, 17, 22, "2"); P(16, 21, "1"); }
  return out(g);
};
const DOORWAY = (() => { const g = grid(34, 34), [, H, V] = pen(g); H(0, 33, 0, "j"); H(0, 33, 1, "q"); H(1, 32, 2, "j"); for (const x of [1, 31]) { V(x, 3, 33, "j"); V(x + 1, 3, 33, "q"); } return out(g); })();
const STEP = (() => { const g = grid(24, 4), [, H] = pen(g); H(2, 21, 0, "x"); H(2, 21, 1, "m"); H(0, 23, 2, "x"); H(0, 23, 3, "m"); return out(g); })();
const PAVING = (f) => { const g = grid(40, 3), [P] = pen(g); const at = [[2, 2], [7, 1], [11, 2], [17, 2], [22, 1], [28, 2], [33, 1], [37, 2]]; at.forEach(([x, y], i) => { const ch = i % 3 === 2 ? "L" : PETALS_IN[(i + f) % 6]; P(x, y, ch); P(x + 1, y, ch); }); return out(g); };
// A broom held upright (the sweeper's).
const BROOM = (() => { const g = grid(8, 20), [, H, V] = pen(g); V(3, 0, 13, "q"); H(2, 4, 14, "Z"); for (let y = 15; y <= 19; y++) H(1 - (y > 17 ? 1 : 0), 5 + (y > 17 ? 1 : 0), y, y % 2 ? "M" : "N"); return out(g); })();
// The broom that leans on a tree: its handle hands a paper flower up.
const POLE = (() => { const g = grid(7, 21), [, H, V] = pen(g); V(3, 0, 15, "q"); H(2, 4, 16, "Z"); for (let y = 17; y <= 20; y++) H(y > 18 ? 0 : 1, y > 18 ? 6 : 5, y, y % 2 ? "M" : "N"); return out(g); })();
const PAIL = (() => { const g = grid(8, 8), [, H] = pen(g); H(2, 5, 0, "X"); H(1, 1, 1, "X"); H(6, 6, 1, "X"); for (let y = 2; y <= 7; y++) H(y > 5 ? 2 : 1, y > 5 ? 5 : 6, y, y === 2 ? "t" : "m"); return out(g); })();
// A bucket of bunches in one colour.
const fullPail = (ch) => { const g = grid(8, 13), [P, H] = pen(g); H(1, 2, 0, ch); H(5, 6, 0, ch); H(0, 7, 1, ch); H(0, 7, 2, ch); P(2, 1, ch === "1" ? "2" : "1"); P(5, 2, ch === "1" ? "2" : "1"); H(1, 6, 3, "8"); H(2, 5, 4, "7"); for (let y = 5; y <= 12; y++) H(y > 10 ? 2 : 1, y > 10 ? 5 : 6, y, y === 5 ? "x" : "m"); return out(g); };
const PAILS = [1, 2, 3, 4].map((n) => { const g = grid(8, 20), [, H] = pen(g); for (let i = 0; i < 4; i++) if (i < n) { const b = 19 - i * 4; for (let y = b - 5; y <= b; y++) H(y === b - 5 ? 0 : y > b - 2 ? 2 : 1, y === b - 5 ? 7 : y > b - 2 ? 5 : 6, y, y === b - 5 ? "x" : y === b - 4 ? "X" : "m"); } return out(g); });
const COIN = ["22", "22"];
const COINS = [".22.", "2MM2", "M22M"];
const WATER = ["t.", "tt", ".t"];
const NOTE = ["...kkk.", "...kkkk", "...k..k", "...k...", "...k...", ".kkk...", "kkkk...", ".kk...."];
const GUITAR = (() => { const g = grid(13, 12), [P, H] = pen(g); line(g, 7, 5, 12, 0, "Z"); P(11, 0, "k"); for (let y = 4; y <= 11; y++) H(y === 4 || y === 11 ? 2 : y === 7 ? 2 : 1, y === 4 || y === 11 ? 5 : y === 7 ? 5 : 6, y, "q"); H(3, 4, 7, "k"); H(3, 4, 8, "k"); return out(g); })();
const TRUMPET = ["........yy", "...yyyyyyy", "yyyyyyyyyy", ".y.y..yyyy", ".yyyy...yy"];
const DRUM = (() => { const g = grid(11, 10), [P, H, V] = pen(g); H(1, 9, 0, "W"); H(0, 10, 1, "W"); for (let y = 2; y <= 8; y++) H(0, 10, y, "4"); H(0, 10, 9, "x"); line(g, 1, 2, 4, 8, "W"); line(g, 4, 8, 7, 2, "W"); line(g, 7, 2, 9, 8, "W"); return out(g); })();
// The bundle of flowers in its cloth, laid down: a pillow for the boy, whose hat lies on it beside his head.
const BUNDLE = (() => {
  const g = grid(19, 14), [P, H] = pen(g);
  [["3", 13, 5], ["2", 15, 7], ["4", 13, 8], ["5", 15, 10], ["1", 13, 11]].forEach(([ch, x, y]) => { H(x, x + 2, y, ch); H(x, x + 2, y + 1, ch); P(x + 1, y, ch === "2" ? "6" : "2"); });
  for (let y = 5; y <= 13; y++) { const w = y === 5 || y === 13 ? 2 : y === 6 || y === 12 ? 1 : 0; H(w, 12, y, "x"); P(w, y, "V"); }
  line(g, 3, 7, 11, 11, "V"); H(12, 13, 9, "Z");
  H(8, 11, 2, "F"); H(8, 11, 3, "f"); H(6, 13, 4, "F");
  return out(g);
})();
// Words called across: a small speech bubble.
const SAY = [".WWWWWWW.", "WWWWWWWWW", "WXWWXWWXW", "WWWWWWWWW", ".WWWWWWW.", "..WW.....", "..W......"];
// A barred window in a house front.
const WINDOW = (() => { const g = grid(14, 17), [, H, V] = pen(g); for (let y = 0; y < 15; y++) H(1, 12, y, y && y < 14 ? "Y" : "x"); V(1, 0, 14, "x"); V(12, 0, 14, "x"); for (const x of [4, 7, 10]) V(x, 1, 13, "m"); H(2, 11, 7, "m"); H(0, 13, 15, "x"); H(0, 13, 16, "m"); return out(g); })();
// A cat: 0 1 walking, 2 its nose down, 3 lying.
const cat = (f) => {
  const g = grid(16, 10), [P, H, V] = pen(g);
  if (f === 3) { H(2, 11, 6, "X"); H(1, 12, 7, "X"); H(1, 12, 8, "X"); H(2, 9, 9, "Y"); H(9, 13, 4, "X"); H(9, 13, 5, "X"); H(9, 13, 6, "X"); P(9, 3, "X"); P(13, 3, "X"); H(10, 10, 5, "z"); H(12, 12, 5, "z"); H(3, 8, 9, "X"); return out(g); }
  const hy = f === 2 ? 5 : 2, hx = f === 2 ? 11 : 10;
  H(3, 10, 5, "X"); H(3, 10, 6, "X"); V(2, 1, 5, "X"); P(1, 1, "X");
  H(hx, hx + 3, hy, "X"); H(hx, hx + 3, hy + 1, "X"); H(hx, hx + 3, hy + 2, "X"); P(hx, hy - 1, "X"); P(hx + 3, hy - 1, "X"); P(hx + 1, hy + 1, "2"); P(hx + 3, hy + 1, "2");
  for (const x of f === 1 ? [4, 5, 8, 9] : [3, 6, 7, 10]) V(x, 7, 9, "X");
  return out(g);
};

const art = (frames, o) => ({ frames, pal: DF_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(NAMES.map((n) => [`b_${n}`, art(BUNCHES[n])])),
  ...Object.fromEntries(NAMES.map((n) => [`fp_${n}`, art([fullPail(COLOURS[n])])])),
  head: art([HEAD]), breath: { frames: [BREATH], ring: false, pal: { ...DF_PAL, o: "#8a9bb4", n: "#ffffff" } }, paper: art(PAPER), flower: art([PAPER[0]]), peek: art([PEEK]), stalls: art(STALLS), tree: art([tree(false), tree(true)]),
  band: art([bandstand(48)]), bandSmall: art([bandstand(34)]), bandWet: art([bandstand(116, true)]), bandWetSmall: art([bandstand(74, true)]), fountain: art([FOUNTAIN(0), FOUNTAIN(1)]), bench: art([BENCH]),
  balcony: art([BALCONY]), arcade: art([arcade(3)]), arcadeSmall: art([arcade(2)]), cloth: art([cloth(40)]), door: art([door(0), door(1), door(2)]), step: art([STEP]), doorway: art([DOORWAY]),
  paving: over([PAVING(0), PAVING(3)]), broom: art([BROOM]), pole: art([POLE]), pail: art([PAIL]), pails: art(PAILS),
  coin: art([COIN]), coins: art([COINS]), water: art([WATER]), note: art([NOTE]), guitar: art([GUITAR]), trumpet: art([TRUMPET]), drum: art([DRUM]),
  cat: art([0, 1, 2, 3].map(cat)),
  bundle: art([BUNDLE]), say: art([SAY, SAY.map((l) => [...l].reverse().join(""))]), window: art([WINDOW]),
  coat: art([["..XXXX", ".XXXXY", "XXXXY.", "XXXY..", "XXY...", "XXY...", "XY...."]]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// The scenes of this part of the day, in their order.
function sceneOf(ctx) {
  const small = smallHours(ctx), p = ctx.phase;
  if (ctx.part === "lead") {
    if (small || p === "dawn") return ["garden-bare"];
    if (p === "morning") return ["road-in"];
    if (p === "afternoon") return ["set-up"];
    if (p === "dusk") return ctx.phase === ctx.lastPhase ? ["balconies", "dance"] : ["balconies"];
    return ["dance"];
  }
  if (small) return ["dance", "still-up"];
  if (p === "dawn") return ["first-buyers"];
  if (p === "morning") return ["giving", "chain"];
  if (p === "afternoon") return ["giving", "chain", "altar-door"];
  return p === "dusk" ? ["last-buckets"] : ["garden-after"];
}
// The n-th sequence of this part of the day: "A then B" in the small hours and the last light, else in turn.
const pick = (ctx, n) => { const L = sceneOf(ctx); return L[smallHours(ctx) || ctx.part === "lead" ? Math.min(n, L.length - 1) : n % L.length]; };
function planOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", snow = f === "snow", cold = snow || (Number.isFinite(ctx.temperature) ? ctx.temperature < 6 : ctx.band === "freezing");
  const hot = !wet && !cold && (Number.isFinite(ctx.temperature) ? ctx.temperature >= 28 : ctx.band === "hot");
  return { wet, storm: f === "storm", wind: windOf(ctx) >= 2, cold, snow, hot, fog: f === "fog", variant: wet ? "wet" : snow ? "snow" : cold ? "cold" : hot ? "hot" : "dry" };
}
// The flowers of Thursday: each table's row of five bunches in one colour, and the colours of the buckets before it.
const ROWS = ["pink", "yellow", "purple"], BUCKETS = [["pink", "red", "white"], ["yellow", "orange", "white"], ["purple", "white", "orange"]];
const SLOTS = [-24, -12, 0, 12, 24], SPOTS = [0, -20, 20]; // px from a table's middle: its bunches, its buckets
const list = (n, f) => Array.from({ length: n }, (_, i) => f(i));
// What the garden shows as a scene begins, n tables in it: the stalls and whether the balconies are dressed.
// seen: the date's marks. What hands have changed in an earlier run of the scene stays as they left it.
function gardenOf(ctx, scene, seen = {}, n = 3) {
  const lead = ctx.part === "lead", p = ctx.phase;
  const v = { place: "garden", tables: 3, stock: "full", balc: 2 };
  const kept = (k, first) => Object.assign(v, seen[k] && seen[k].n === n ? seen[k] : { n, ...first });
  if (scene === "road-in") Object.assign(v, { place: "alley", bare: 1 }); // the string is up, its flowers come at dusk
  else if (scene === "chain") Object.assign(v, { place: "alley", step: 1 });
  else if (scene === "altar-door") Object.assign(v, { place: "door", given: seen.given || 0 });
  else if (scene === "dance") Object.assign(v, { stock: "cover", roof: 1 });
  else if (scene === "still-up") { Object.assign(v, { stock: "cover", roof: 1, bench: 1 }); kept("open", { stocks: list(n, () => "cover") }); }
  else if (scene === "garden-bare") Object.assign(v, { tables: 0, bench: 1 });
  else if (scene === "set-up") { v.stock = "rows"; kept("stand", { up: list(n, () => 0), rows: list(n, () => list(5, () => null)), pails: list(n, () => []) }); }
  else if (scene === "balconies") Object.assign(v, { stock: "rows", rows: list(n, () => list(5, () => 0)), pails: BUCKETS.slice(0, n), lean: 1 });
  else if (scene === "last-buckets") { v.stock = "rows"; kept("dusk", { up: list(n, () => 1), rows: list(n, () => []), pails: n > 1 ? [[null, ""], [null, null, ""], [""]] : [["", ""]], last: "white", stack: 0 }); }
  else if (scene === "garden-after") Object.assign(v, { tables: 0, after: 1, cat: seen.cat ? 1 : 0 });
  else if (scene === "giving") Object.assign(v, { stock: p === "afternoon" ? "thin" : "full", sell: 1 });
  if (lead) v.balc = p === "night" || seen.dressed ? 2 : 0;
  return v;
}
// The pose somebody with a bunch is in: in the wind it is held against the chest.
const inWind = (pose) => ({ carry: "chest", back: "chest", two: "chest", cout: "chout", csmell: "chsmell" })[pose] || pose;
// Where things stand on a card w px wide (px from its left edge); null below 180 px.
function layout(w) {
  if (w < 180) return null;
  const wide = w >= 300;
  return wide
    ? { wide, band: 48, stalls: [0.36, 0.55, 0.74].map((u) => Math.round(u * w)), trees: [0.28, 0.455, 0.645, 0.835].map((u) => Math.round(u * w)), fountain: w - 24, benches: [Math.round(w * 0.42), Math.round(w * 0.72)], balcony: [Math.round(w * 0.36), Math.round(w * 0.72)] }
    : { wide, band: 34, stalls: [Math.round(w * 0.56)], trees: [Math.round(w * 0.4), Math.round(w * 0.76)], fountain: w - 22, benches: [Math.round(w * 0.46)], balcony: [Math.round(w * 0.55)] };
}

// The tables' middles: in a storm one table, under the arcade.
const tablesAt = (L, P, w) => (P.storm ? [w - 48] : L.stalls);

// ---- the garden on the card
const H_BOX = 112, SINK = 2, RAIL = 60;
const DOORS = [115, 180]; // the two doorways of a storm, on a card of 358 px
const duskAt = (w, L) => Math.round(w * (L.wide ? 0.47 : 0.65)); // where the mother stands at dusk
const lastAt = (w, L) => duskAt(w, L) + 20; // the bucket with the last bunch, between mother and son
function drawGarden(box) {
  const S = sprites(), v = box.data.v, P = box.data.plan, w = box.w, L = layout(w), T = L && tablesAt(L, P, w);
  if (!L) return;
  const base = box.h - SINK, at = (sp, x, f = 0, o = {}) => frameHtml(sp, f, x - sp.w / 2, base - sp.h - (o.up || 0), o);
  let html = "";
  if (v.place === "alley" || v.place === "door") {
    // a string across the alley, sagging between two posts, and big paper flowers on it
    const y = base - 82, n = Math.max(5, Math.round(w / 44)), x = Math.round(w * 0.66), open = v.place === "door";
    if (open) {
      // the house front the door is in, taller than the string
      const l = Math.max(6, x - 78), r = Math.min(w - 6, x + 92);
      html += `<div data-df="front" style="position:absolute;box-sizing:border-box;left:${l}px;top:${base - 94}px;width:${r - l}px;height:94px;border:2px solid #33201f;background:linear-gradient(#b4533f 0 4px,#8f3d2d 4px 6px,#dcb483 6px 78px,#a7774a 78px)"></div>`;
      if (r - x > 80) html += at(S.window, x + 60, 0, { up: 26 });
      html += at(S.door, x, v.given || 0, { attrs: 'data-df="door"' }) + steadyGlowHtml(26, x - 14, base - 38, { opacity: 0.8 }) + steadyGlowHtml(26, x + 14, base - 38, { opacity: 0.8 });
    }
    for (let i = 0; i < w; i += 6) html += `<i style="position:absolute;left:${i}px;top:${Math.round(y + 10 * Math.sin((Math.PI * i) / w))}px;width:7px;height:2px;background:#6d5540"></i>`;
    for (let i = 0; i < n && !v.bare; i++) { const px = ((i + 0.5) * w) / n; if (!open || Math.abs(px - x) > 42) html += at(S.paper, px, i % 5, { up: base - y - 14 - Math.round(10 * Math.sin((Math.PI * px) / w)) + 2, attrs: 'data-df="paper"' }); }
    if (v.step) html += at(S.step, L.wide ? 44 : 30, 0);
  } else {
    if (P.storm) {
      const sp = L.wide ? S.arcade : S.arcadeSmall;
      html += at(sp, w - 2 - sp.w / 2, 0, { attrs: 'data-df="arcade"' });
      if (L.wide && !v.roof) for (const x of DOORS) html += at(S.doorway, Math.round((w * x) / 358), 0, { attrs: 'data-df="doorway"' });
    }
    const roof = P.wet && v.roof ? (L.wide ? S.bandWet : S.bandWetSmall) : L.wide ? S.band : S.bandSmall;
    if (!(P.wet && v.roof)) html += at(roof, L.band + 2, 0, { attrs: 'data-df="bandstand"' });
    for (const x of L.trees) html += at(S.tree, x, P.snow ? 1 : 0, { attrs: 'data-df="tree"' });
    if (P.wet && v.roof) html += at(roof, 2 + roof.w / 2, 0, { attrs: 'data-df="bandstand" data-wide=""' });
    if (!P.storm) html += at(S.fountain, L.fountain, 0, { attrs: 'data-df="fountain"' });
    T.slice(0, v.tables).forEach((x, i) => {
      const stock = v.up && v.up[i] !== 1 ? (v.up[i] ? "half" : "flat") : v.stocks ? v.stocks[i] : v.stock, name = `data-df="stall" data-stock="${stock}"`;
      if (stock === "rows") {
        (v.rows[i] || []).forEach((off, k) => { if (off != null) html += at(S[`b_${ROWS[i]}`], x + SLOTS[k] + off, 0, { up: 21, attrs: `data-df="bunch" data-row="${i}"` }); });
        html += at(S.stalls, x, stallFrame("none", 0), { attrs: name });
        (v.pails[i] || []).forEach((c, k) => { if (c != null) html += at(c ? S[`fp_${c}`] : S.pail, x + SPOTS[k], 0, { attrs: 'data-df="bucket"' }); });
      } else html += at(S.stalls, x, stallFrame(stock, i % 3), { attrs: name });
      if (P.wet && !P.storm && !/^(cover|flat|half)$/.test(stock)) html += at(S.cloth, x, 0, { up: 58, attrs: 'data-df="cloth"' });
    });
    if (v.lean) html += at(S.pole, L.balcony[L.balcony.length - 1] - 20, 0, { attrs: 'data-df="broom"', style: "transform-origin:50% 100%;transform:rotate(-8deg)" });
    if (v.sell && L.wide && !P.storm) html += at(S.fp_yellow, Math.round((w * 33) / 358), 0, { attrs: 'data-df="bucket"' });
    if (v.set) html += at(S.pail, v.set, 0, { attrs: 'data-df="bucket"' });
    if (v.last != null) html += at(v.last ? S[`fp_${v.last}`] : S.pail, lastAt(w, L), 0, { attrs: 'data-df="bucket"' });
    // benches stand before the stalls, so that whoever sits on one is seen to
    if (v.bench) for (const x of L.benches) html += at(S.bench, x, 0, { attrs: 'data-df="bench"' });
    for (let i = 0; i < L.balcony.length; i++) {
      const x = L.balcony[i];
      html += at(S.balcony, x, 0, { up: RAIL, attrs: `data-df="balcony"` });
      for (let k = 0; k < v.balc * 2; k++) html += at(S.paper, x - 30 + [0, 3, 1, 2][k] * 20, (k + i * 2) % 5, { up: RAIL + (P.storm ? 8 : 25), attrs: 'data-df="paper"', style: P.storm ? "transform:scaleY(.45)" : "" });
    }
    if (v.after) {
      for (let x = 40; x < w; x += 78) html += at(S.paving, x, ((x - 40) / 78) % 2, { up: -2, attrs: 'data-df="petals"' });
      if (v.cat) html += at(S.cat, L.benches[L.benches.length - 1] + 20, 3, { flip: true, attrs: 'data-df="cat"' });
      html += at(S.bench, L.benches[L.benches.length - 1], 0) + at(S.b_pink, L.benches[L.benches.length - 1] - 8, 0, { up: 9, attrs: 'data-df="left"', style: "transform:rotate(78deg)" });
    }
    if (v.stack) html += at(S.pails, Math.round(w * 0.14), v.stack - 1, { attrs: 'data-df="stack"' });
  }
  box.el.innerHTML = html;
  if (P.wind) box.el.querySelectorAll('[data-df="paper"]').forEach((e, i) => { e.firstChild.style.transformOrigin = "50% 50%"; box.run.fx(e.firstChild, [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], { duration: 2400 + (i % 3) * 300, iterations: Infinity }).startTime = 0; }); // in step through every redraw
}
const GARDEN = "ddf-garden";
// The card of the garden: the widest with room above for the balconies, then the lower one.
function gardenCard(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= H_BOX && c.width >= 180);
  const best = blankFirst(cards.filter((c) => c.top < innerHeight * 0.92).sort((a, b) => b.width - a.width || b.room - a.room), { w: 120, up: H_BOX })[0];
  const had = run.df && cards.find((c) => c.el === run.df.el);
  return had || best || null;
}
function gardenOn(run, card, v, plan) {
  let st = run.df;
  // the garden of the scene before turns softly into this one's
  if (st && st.d && !st.d.dead && st.el === card.el) { st.want = v; st.d.data.plan = plan; if (JSON.stringify(st.d.data.v) !== JSON.stringify(v)) fadeFrame(run, st.d, v, 600, "v"); return st.d; }
  st = run.df = { el: card.el, want: v };
  st.d = run.decorate({
    id: GARDEN, zone: "top", h: H_BOX, inset: 0, sink: SINK, data: { el: card.el, v, plan },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
    draw: (box) => drawGarden({ ...box, run, data: box.data }),
    grow: (box) => fadeIn(box, 600), leave: fadeOut,
  });
  return st.d;
}

// ---- the people
const STEP_MS = 520;
// Breath in the cold: from beside the mouth, drifting away from the face, ahead of somebody who walks.
function breathes(X, a) {
  const { run, S } = X, sp = S.breath, t = TOP[PEOPLE[a.who].age || "adult"];
  let next = performance.now() + Math.random() * 1200, last = null;
  follow(run, a.el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, now };
    if (now < next || !shown(a.el)) return;
    next = now + 1500 + Math.random() * 500;
    const [hx, hy] = headOf(a.pose), pace = was ? Math.min(60, (Math.abs(pos.x - was.x) / (now - was.now)) * 900) : 0;
    const x = pos.x + pos.d * (10 + 2 * hx + sp.w / 2), y = Math.max(KEEP.y + 8, pos.top + 2 * (t + (SEATED.includes(a.pose) ? 3 : 0) + hy + 5) + 2);
    const el = frameEl(sp, 0, x - sp.w / 2, y - sp.h / 2);
    el.dataset.df = "breath";
    run.stage.appendChild(el);
    run.fx(el, [{ transform: "translate(0px,0px)", opacity: 0.95 }, { transform: `translate(${Math.round(pos.d * (7 + pace))}px,-7px)`, opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  }, 150);
}
function person(X, who, o = {}) {
  const { C, run, P, look } = X, key = `${who}_${P.variant}${o.load ? "_load" : ""}`;
  const a = C.actor(SHEETS[o.sheet || key]().s, who, { speed: o.speed || 44, dress: (el) => {
    const young = PEOPLE[who].age, half = PEOPLE[who].half;
    if (!half) LOOKS.dress(run, el, look, { umbrella: o.umbrella ? [14, young ? 6 : -10] : null, brow: [6, young ? 22 : 10] });
  } });
  a.who = who;
  a.kind = who;
  a.pose = o.pose || "down";
  a.held = {};
  a.el.dataset.pose = a.pose;
  a.el.style.opacity = "0";
  if (P.cold) breathes(X, a);
  return a;
}
const HOLD = { x: 2, y: 2 }; // the picture's ring
const handAt = (a, key) => {
  const p = HANDS[a.pose], h = p[key] || p.h, t = torsoTop(PEOPLE[a.who]) + (SEATED.includes(a.pose) ? 3 : 0);
  return [h[0] * 2 + HOLD.x, Math.max(0, t + h[1]) * 2 + HOLD.y];
};
// Where a hand is on the screen.
const handXY = (a, key = "h") => { const [x, y] = handAt(a, key); return { x: a.x + a.d * (x - a.w / 2), y: a.y - a.h + 2 + y }; };
function place(a, slot) {
  const it = a.held[slot];
  if (!it) return;
  const [x, y] = handAt(a, it.key);
  // behind somebody's back: the body hides most of it
  const hid = a.pose === "back" && it.name.startsWith("b_") && !("behind" in a.el.dataset);
  it.img.style.zIndex = hid ? "-1" : "";
  it.img.style.left = `${Math.round(x - it.sp.w / 2 + it.dx + (hid ? 6 : 0))}px`;
  const low = /^(fp_|pail)/.test(it.name) ? a.h - 5 - it.sp.h : Infinity; // a bucket never below the ground
  it.img.style.top = `${Math.round(Math.min(low, y - it.sp.h / 2 + it.dy))}px`;
}
// Take a thing in hand (a picture worn at the hand of whatever pose).
function hold(X, a, slot, name, o = {}) {
  const sp = X.S[name], it = { sp, name, key: o.key || "h", dx: o.dx || 0, dy: o.dy != null ? o.dy : name.startsWith("b_") ? -2 : 0 };
  const [hx, hy] = handAt(a, it.key);
  it.img = X.run.wear(a.el, sp, Math.round(hx - sp.w / 2 + it.dx), Math.round(hy - sp.h / 2 + it.dy), slot); // at the hand from the start, so that a thing passed on stays solid
  it.img.dataset.thing = name;
  if (X.P.hot && name.startsWith("b_") && a.kind !== "cat") it.img.style.transform = "rotate(160deg)";
  a.held[slot] = it;
  place(a, slot);
  if (held(X, a, a.pose) !== a.pose) set(X, a, a.pose);
  return it;
}
function letGo(a, slot) { const it = a.held[slot]; if (it) { it.img.remove(); delete a.held[slot]; } }
const held = (X, a, pose) => (X.P.wind && Object.values(a.held).some((it) => it.name.startsWith("b_")) ? inWind(pose) : pose);
function set(X, a, pose, d = a.d) {
  pose = held(X, a, pose);
  a.pose = pose;
  a.el.dataset.pose = pose;
  X.C.pose(a, idx(pose), d);
  Object.keys(a.held).forEach((k) => place(a, k));
}
const u = (X, x) => Math.round(X.left + x);
// Walk to x px from the card's left, legs going, in a pose.
// face: the way to look all the while (a step back or aside).
async function go(X, a, x, pose = a.pose, speed = a.speed, face = 0) {
  pose = held(X, a, WALKS.includes(pose) ? pose : "down");
  const to = u(X, x), d = face || Math.sign(to - a.x) || a.d, ms = (Math.abs(to - a.x) / speed) * 1000;
  if (ms < 40) { set(X, a, pose, d); return true; }
  a.pose = pose;
  a.el.dataset.pose = pose;
  Object.keys(a.held).forEach((k) => place(a, k));
  X.C.pose(a, { from: idx(pose, 1), n: 4, ms: STEP_MS }, d);
  const from = a.x;
  a.x = to;
  await $(X.C.move(a.el, [X.C.at(a, from, a.y), X.C.at(a, to, a.y)], ms));
  set(X, a, pose, d);
  return true;
}
// In from an end of the card (-1 left, 1 right), fading in as it walks; out the same way.
async function come(X, a, end, x, pose = a.pose, delay = 0, speed = a.speed) {
  if (delay) await $(X.C.wait(delay));
  X.C.place(a, u(X, end < 0 ? 12 : X.w - 12), X.y, -end);
  a.el.style.opacity = "1";
  X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  return go(X, a, x, pose, speed);
}
async function off(X, a, end, pose = a.pose, delay = 0, speed = a.speed) {
  if (delay) await $(X.C.wait(delay));
  const to = end < 0 ? -6 : X.w + 6, ms = (Math.abs(u(X, to) - a.x) / speed) * 1000, fade = Math.min(350, ms); // seen to the very edge
  X.run.later(Math.max(0, ms - fade), () => { if (!X.C.halted && a.el.isConnected) X.run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: fade, fill: "forwards" }); });
  await go(X, a, to, pose, speed);
  a.el.style.opacity = "0";
  return true;
}
// A bunch from one hand to another: both hands at it for a moment, then the first lets go.
async function give(X, a, slot, b, to = "b1", o = {}) {
  const it = a.held[slot];
  await $(X.C.wait(o.both || 420));
  const key = o.key || "h";
  letGo(a, slot);
  hold(X, b, to, it.name, { key });
  await $(X.C.wait(260));
  return true;
}
const both = (X, ...list) => $(Promise.all(list).then((r) => r.every(Boolean)));
const wait = (X, ms) => $(X.C.wait(ms));
const hop = (X, a) => X.run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0px)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0px)" }], { duration: 700 });
// The garden changes: softly, or at once (now) where a hand sets down or takes the very thing it holds.
const want = (X, changes) => (X.run.df.want = { ...X.run.df.want, ...changes });
const garden = (X, changes, ms = 500) => (X.d && !X.d.dead ? fadeFrame(X.run, X.d, want(X, changes), ms, "v") : Promise.resolve(false));
async function now(X, changes) {
  const v = want(X, changes), d = X.d;
  while (d && !d.dead && d.fading) await d.fading;
  if (!d || d.dead || X.C.halted) return false;
  if (X.run.df.want === v) { d.data.v = v; DECOR.redraw(d); }
  return true;
}
const put = (rows, i, k, x) => rows.map((r, j) => (j === i ? list(Math.max(r.length, k + 1), (n) => (n === k ? x : r[n] !== undefined ? r[n] : null)) : r));
const mark = (X, k, v) => diaryMark(X.D, k, v);
// A coin from one hand into another.
async function coin(X, a, b) {
  await $(X.C.toss(X.S.coin, 0, handXY(a), handXY(b), 6, 520, { mid: true, wait: 200 }));
  return true;
}
// Drops from wet fingers, falling on the flowers under the hand.
async function sprinkle(X, a) {
  set(X, a, PEOPLE[a.who].age ? "reach" : "up");
  const p = handXY(a), sp = X.S.water;
  for (let i = 0; i < 6; i++) {
    const el = frameEl(sp, 0, p.x + a.d * (i % 3) * 7 - sp.w / 2, p.y + 2);
    el.dataset.df = "drop";
    X.run.stage.appendChild(el);
    X.run.fx(el, [{ transform: "translate(0px,0px)", opacity: 1 }, { transform: "translate(0px,12px)", opacity: 1, offset: 0.8 }, { transform: "translate(0px,14px)", opacity: 0 }], { duration: 520, easing: "ease-in", fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    await wait(X, 170);
  }
}
// Strokes of the broom, before the way it faces: back, then forward along the ground.
async function strokes(X, a, n, f = a.d) {
  const swing = (deg) => { const b = a.held.broom; if (b) Object.assign(b.img.style, { transformOrigin: "50% 12%", transition: "transform .3s", transform: `rotate(${deg}deg)` }); };
  // how far the turning broom may rise above her, for the check of the free zone
  const sp = a.held.broom?.sp;
  if (sp) a.el.dataset.sfReach = String(turnReach(sp.w, sp.h, [12, -26], { origin: [sp.w / 2, sp.h * 0.12] }).t);
  for (let k = 0; k < n; k++) {
    set(X, a, "carry", f);
    swing(12);
    await wait(X, 380);
    set(X, a, "out", f);
    swing(-26);
    puff(X.run, a.x + f * 34, X.y - 3, { n: 3, spread: 10, colour: "#b9a98a" });
    if (!(await wait(X, 420))) return false;
  }
  swing(0);
  set(X, a, "carry", f);
  return true;
}
// ---- the dance, by the beat (pure): dancer i of pair i >> 1 on beat k, px from the middle of the floor.
// A round of 20 beats: side to side hand in hand; once round each other; an arm up and a turn under it; then the
// pairs change places (one pair alone turns half round, so that the two change sides).
// o: pairs, apart (px between two pairs), sway (px of a side step). → { x, d, back, up, spin }
const BEAT = 380;
function danceAt(k, i, o) {
  const c = k % 20, round = Math.floor(k / 20), pair = i >> 1, m = i % 2, two = o.pairs > 1;
  const side = [1, 0, -1, 0, 1, 0, -1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, two ? 0 : -1, 0][c] * o.sway;
  const turn = (c >= 8 && c < 12 ? (c - 7) / 2 : 0) + (two ? 0 : round + (c >= 16 ? Math.min(1, (c - 15) / 2) : 0));
  const home = (n) => (two ? ((pair + n) % 2 ? 1 : -1) * (o.apart / 2) : 0), over = c >= 16 ? (c - 15) / 4 : 0;
  const centre = home(round) + (home(round + 1) - home(round)) * over, cos = Math.cos(Math.PI * turn), was = Math.cos(Math.PI * (turn - 0.25));
  const facing = (Math.abs(cos) > 0.01 ? cos : was) > 0 ? 1 : -1;
  const back = Math.abs(cos) < 0.01 ? (Math.sin(Math.PI * turn) > 0) === (m === 1) : two && over > 0 && over < 1 && pair === 1;
  // half round, one before the other: both are still seen
  const across = Math.abs(cos) > 0.01 ? cos : 0.5 * Math.sign(was);
  return { x: centre + side + (m ? 12 : -12) * across, d: m ? -facing : facing, back, up: (c >= 8 && c < 12) || c === 14 || c === 15 || (!two && (c === 16 || c === 17)), spin: m === 1 && (c === 14 || c === 15) };
}
// The floor between lo and hi px: how many pairs it has room for, and how far they step.
function danceFloor(lo, hi, most = 2) {
  const span = hi - lo, pairs = most > 1 && span >= 94 ? 2 : 1, apart = pairs > 1 ? Math.max(46, Math.min(84, span * 0.42)) : 0;
  return { pairs, apart, mid: (lo + hi) / 2, sway: Math.max(6, Math.min(14, (span - 48 - apart) / 2)) };
}
function danceStep(X, D, k, o) {
  D.forEach((a, i) => {
    const p = danceAt(k, i, o), from = X.C.at(a, a.x, a.y), to = u(X, o.mid + p.x), y = X.y - (p.back ? 2 : 0), frame = idx(p.up ? "twirl" : "dance", k % 2 ? 1 : 3);
    X.C.place(a, to, y, p.d);
    a.pose = p.up ? "twirl" : "dance";
    a.el.dataset.pose = a.pose;
    a.el.style.zIndex = p.back ? "1" : "2";
    X.run.fx(a.el, [from, X.C.at(a, to, y)], { duration: BEAT - 20, easing: "ease-in-out" });
    X.run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0px)" }], { duration: BEAT - 40 });
    X.C.pose(a, frame, p.spin ? -p.d : p.d);
    if (p.spin) X.run.later(BEAT / 2, () => { if (!X.C.halted && a.el.isConnected) X.C.pose(a, frame, p.d); });
  });
}
function water(X, x, y, n = 6) { puff(X.run, x, y, { n, spread: 14, colour: "#6fb4e6", ms: 600, dy: 10 }); }

// the young man's name, written out for the self-test's conformance check
const SUITOR = { name: "man" };
// ---- the scenes on a card
const SCENES = {
  "garden-bare": async (X) => {
    const a = person(X, "sweeper", { speed: 18 });
    hold(X, a, "broom", "broom", { dy: 6 });
    await come(X, a, 1, X.w * 0.66, "carry");
    for (let i = 0; i < 3; i++) {
      await strokes(X, a, 2, -1);
      await go(X, a, X.w * (0.56 - i * 0.1), "carry");
    }
    await off(X, a, -1, "carry");
  },
  "road-in": async (X) => {
    const sp = Math.max(30, Math.round(X.w / 11)), gap = X.L.wide ? 74 : 56;
    const M = person(X, "mother", { load: true, speed: sp }), F = person(X, "father", { load: true, speed: sp }), K = person(X, "son", { load: true, speed: sp });
    const meet = X.L.wide ? X.w * 0.24 : X.w * 0.18;
    // in from the right: the father first, then the mother, the boy behind her
    const lag = (gap / sp) * 1000;
    await both(X, come(X, F, 1, meet, "down"), come(X, M, 1, meet + gap, "down", lag), come(X, K, 1, meet + 2 * gap, "down", 2 * lag));
    await wait(X, 300);
    // one head drops from his armful
    const from = { x: K.x - 14, y: X.y - 22 }, to = { x: K.x - 24, y: X.y };
    const head = await $(X.C.toss(X.S.head, 0, from, to, 4, 500, { keep: true }));
    await wait(X, 300);
    // his mother turns back to it, stoops, and tucks it behind his ear
    set(X, M, "down", 1);
    await go(X, M, K.x - X.left - 42, "down");
    set(X, M, "bend", 1);
    await wait(X, 500);
    head.remove();
    hold(X, M, "flower", "head");
    await wait(X, 500);
    // he turns his ear to her
    set(X, K, "down", 1);
    await go(X, M, K.x - X.left - 22, "up");
    set(X, M, "up", 1);
    await wait(X, 600);
    letGo(M, "flower");
    const ear = X.run.wear(K.el, X.S.head, K.w / 2 - 9, torsoTop(PEOPLE.son) * 2 - 11, "ear");
    ear.dataset.thing = "ear";
    await wait(X, 800);
    await go(X, M, K.x - X.left - gap, "down");
    set(X, K, "down", -1);
    set(X, M, "down", -1);
    await wait(X, 500);
    await both(X, off(X, F, -1, "down"), off(X, M, -1, "down", lag * 0.4), off(X, K, -1, "down", lag * 1.2));
  },
  "set-up": async (X) => {
    const wide = X.L.wide, S = X.stalls, three = S.length === 3, V = () => X.run.df.want;
    const save = (c) => { const v = { ...V(), ...c }; mark(X, "stand", { n: v.n, up: v.up, rows: v.rows, pails: v.pails }); return c; };
    const M = person(X, "mother", { speed: 60 }), K = person(X, "son", { speed: 60 }), F = three ? person(X, "father", { speed: 60 }) : null;
    const reachOf = (a) => (PEOPLE[a.who].age ? 10 : 12), up = (a) => (PEOPLE[a.who].age ? "reach" : "set");
    const beside = (a, i, k, f) => S[i] + SLOTS[k] - f * reachOf(a);
    // one grower at table i, looking f: a bucket of bunches brought (dipped at the fountain), the table put up, the row set out, the bucket set down
    const work = async (a, end, i, f, n, delay, sets) => {
      const full = n > 2, k0 = f > 0 ? 4 : 0, name = full ? "pail" : `fp_${BUCKETS[i][n]}`;
      hold(X, a, "pail", name, { key: "k", dy: 4 });
      if (end > 0 && !X.P.storm) {
        await come(X, a, 1, X.L.fountain - 24, "down", delay);
        set(X, a, "bend", 1);
        water(X, u(X, X.L.fountain) - 6, X.y - 16);
        await wait(X, 600);
        await go(X, a, beside(a, i, k0, f), "down");
      } else await come(X, a, end, beside(a, i, k0, f), "down", delay);
      set(X, a, "bend", f);
      await wait(X, 300);
      if (sets && V().up[i] !== 1) {
        // the folded table: taken hold of, and up on its legs
        const at = (h) => now(X, save({ up: V().up.map((x, j) => (j === i ? h : x)) }));
        await wait(X, 300);
        await $(at(0.5));
        await wait(X, 350);
        await $(at(1));
        set(X, a, "count", f);
        await wait(X, 350);
      }
      // bunch by bunch out of the bucket and onto the table, all of one colour
      let first = true;
      for (let m = 0; sets && m < 5; m++) {
        const k = f > 0 ? 4 - m : m;
        if (V().rows[i][k] != null) continue;
        await go(X, a, beside(a, i, k, f), "down", 50, f);
        set(X, a, "count", f);
        hold(X, a, "b1", `b_${ROWS[i]}`, { dy: -12 });
        await wait(X, first && a === M ? 1100 : 320); // the first is tied with its strip of leaf
        first = false;
        set(X, a, up(a), f);
        a.held.b1.dy = -2;
        place(a, "b1");
        await wait(X, 260);
        await $(now(X, save({ rows: put(V().rows, i, k, a === K ? [3, -3, 2, -2, 3][k] : 0) })));
        letGo(a, "b1");
        await wait(X, 120);
      }
      // the bucket down before the table; where three stand already, its water goes into them
      await go(X, a, S[i] + SPOTS[full ? 0 : n] - f * 20, "down", 50, f);
      set(X, a, "bend", f);
      await wait(X, 350);
      if (full) {
        a.held.pail.key = "h";
        place(a, "pail");
        a.held.pail.img.style.transform = "rotate(60deg)";
        water(X, a.x + f * 20, X.y - 16);
        await wait(X, 600);
        a.held.pail.img.style.transform = "";
        a.held.pail.key = "k";
      } else {
        await $(now(X, save({ pails: put(V().pails, i, n, BUCKETS[i][n]) })));
        letGo(a, "pail");
      }
      set(X, a, "down", f);
      return true;
    };
    const has = (i) => V().pails[i].length, last = S.length - 1, later = V().rows[0][0] != null;
    await both(X, work(M, -1, 0, 1, has(0), 0, true), three ? work(F, 1, 1, -1, has(1), 0, true) : Promise.resolve(true), work(K, 1, last, -1, has(last) + (three ? 0 : 1), 900, three));
    // the boy sets his row, and sets it again
    const sorts = async (moves) => {
      for (const [k, off] of moves) {
        await go(X, K, beside(K, last, k, -1), "down", 50, -1);
        set(X, K, "reach", -1);
        await wait(X, 260);
        await $(now(X, save({ rows: put(V().rows, last, k, off) })));
        await wait(X, 260);
      }
      set(X, K, "down", -1);
      await wait(X, 500);
      return true;
    };
    // his mother takes one of hers from the row and ties it with a strip of leaf
    const ties = async () => {
      if (!later) { if (X.P.hot) await sprinkle(X, M); return true; }
      await go(X, M, beside(M, 0, 1, 1), "down", 50, 1);
      set(X, M, "set", 1);
      await wait(X, 250);
      hold(X, M, "b1", `b_${ROWS[0]}`);
      await $(now(X, save({ rows: put(V().rows, 0, 1, null) })));
      await wait(X, 200);
      set(X, M, "count", 1);
      await wait(X, 1100);
      set(X, M, "set", 1);
      await wait(X, 300);
      await $(now(X, save({ rows: put(V().rows, 0, 1, 0) })));
      letGo(M, "b1");
      await wait(X, 300);
      if (X.P.hot) await sprinkle(X, M);
      return true;
    };
    const again = async () => { await sorts([[0, 4], [1, -3], [3, 4]]); return sorts([[4, 0], [3, 0], [2, 0], [1, 0], [0, 0]]); };
    await both(X, ties(), again());
    await wait(X, 500);
    await both(X, off(X, M, -1, "down"), off(X, K, 1, "down"), ...(F ? [off(X, F, 1, "down", wide ? 900 : 0)] : []));
  },
  balconies: async (X) => {
    const B = X.L.balcony, done = X.seen.dressed;
    const hosts = B.map((x, i) => {
      const h = person(X, i ? "host2" : "host1");
      X.C.place(h, u(X, x - (i ? -6 : 6)), X.y - RAIL - 20, i ? -1 : 1);
      set(X, h, "out");
      h.el.style.opacity = "1";
      X.run.fx(h.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
      return h;
    });
    const M = person(X, "man", { speed: 50 }), last = hosts[hosts.length - 1], lx = B[B.length - 1];
    const call = async (h) => { await $(Promise.resolve(true)); rise(X.run, X.run.stage, X.S.say, h.x + 22 * h.d, h.y - h.h + 2, { dx: 4 * h.d, up: 6, clear: true, frame: h.d < 0 ? 1 : 0 }); return true; };
    hosts.forEach((h, i) => hold(X, h, "paper", "flower", { dy: i }));
    await wait(X, 1200);
    for (let n = done ? 2 : 1; n <= 2; n++) {
      for (const h of hosts) set(X, h, "bend");
      await wait(X, 700);
      await $(garden(X, { balc: n }));
      for (const h of hosts) set(X, h, "out");
      await call(hosts[n % hosts.length]);
      await wait(X, 700);
    }
    X.D.st = { ...X.D.st, dressed: true };
    hosts.forEach((h) => letGo(h, "paper"));
    const hx = lx - 34;
    await come(X, M, -1, hx, "down");
    set(X, last, "out", -1);
    hold(X, last, "paper", "flower");
    await wait(X, 500);
    // it slips from the rail; he catches it
    const from = handXY(last);
    set(X, M, "both", 1);
    letGo(last, "paper");
    await $(X.C.toss(X.S.flower, 0, from, handXY(M), 10, 900, { mid: true, spin: 260 }));
    hold(X, M, "paper", "flower");
    await wait(X, 600);
    // he takes the broom that leans on the tree, sticks the flower on its handle, and up it goes
    M.held.paper.key = "k";
    set(X, M, "two", 1);
    await wait(X, 350);
    hold(X, M, "pole", "pole", { dy: -2 });
    await $(now(X, { lean: 0 }));
    await wait(X, 350);
    M.held.pole.key = "k";
    M.held.pole.dy = 1;
    M.held.paper.key = "h";
    M.held.paper.dy = -6;
    set(X, M, "pin", 1);
    await wait(X, 600);
    M.held.pole.key = "h";
    M.held.pole.dy = -12;
    M.held.paper.dy = -36;
    set(X, M, "up", 1);
    set(X, last, "bend", -1);
    await call(last);
    await wait(X, 1100);
    letGo(M, "paper");
    set(X, last, "out", -1);
    hold(X, last, "paper", "flower");
    await wait(X, 900);
    // the broom goes back against the tree
    M.held.pole.dy = -2;
    set(X, M, "carry", 1);
    await wait(X, 300);
    await $(now(X, { lean: 1 }));
    letGo(M, "pole");
    set(X, M, "down", 1);
    await wait(X, 200);
    await off(X, M, -1, "down");
    letGo(last, "paper");
    await both(X, ...hosts.map((h) => X.C.move(h.el, [{ opacity: 1 }, { opacity: 0 }], 600)));
  },
  dance: async (X) => {
    const wide = X.L.wide, wet = X.P.wet, w = X.w;
    // the band under its roof
    const who = wide ? ["trumpet", "guitar", "drum"] : w >= 200 ? ["guitar", "drum"] : ["guitar"];
    const band = who.map((ins, i) => {
      const a = person(X, "player", { speed: 60 });
      a.el.dataset.plays = ins;
      return a;
    });
    const spots = wide ? [16, 48, 74] : [18, 46];
    // the growers at the other end: the boy at the very edge with the bundle for a pillow, then his father, then his mother
    const sitters = wide ? (w >= 345 ? ["son", "father", "mother"] : ["son", "father"]) : w >= 215 ? ["son", "father"] : ["son"];
    const gx = sitters.map((_, i) => w - [40, 64, 88][i]);
    const yx = wide ? Math.min(gx[gx.length - 1] - 24, wet ? 222 : w) : 0;
    // the floor between them; in the rain all who dance are under the roof, close together
    const floor = danceFloor(wide ? 114 : who.length > 1 ? 66 : 42, wide ? yx - 12 : Math.min(gx[gx.length - 1] - 16, wet ? 146 : w), wide ? 2 : 1);
    const D = (floor.pairs > 1 ? ["stranger", "sweeper", "friend1", "friend2"] : ["friend1", "friend2"]).map((n) => person(X, n));
    const Y = wide ? person(X, "woman") : null, M = wide ? person(X, "man") : null;
    const growers = sitters.map((n) => person(X, n, { sheet: `${n}_${X.P.variant}_wrap` }));
    const bundle = (x) => { const a = X.C.actor(X.S.bundle, "bundle"); a.el.parentNode.insertBefore(a.el, growers[0].el); X.C.place(a, u(X, x), X.y, 1); X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 800 }); all.push(a); };
    // they are there already, as the scene comes up
    const all = [];
    const stand = (a, x, pose, d) => { X.C.place(a, u(X, x), X.y, d); set(X, a, pose, d); a.el.style.opacity = "1"; X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 800 }); all.push(a); };
    band.forEach((a, i) => {
      stand(a, spots[i], who[i] === "drum" ? "count" : who[i] === "trumpet" ? "blow" : "carry", 1);
      if (who[i] === "guitar") hold(X, a, "ins", "guitar", { dx: -8, dy: 4 });
      else if (who[i] === "trumpet") hold(X, a, "ins", "trumpet", { dx: 7, dy: -2 });
      else hold(X, a, "ins", "drum", { dy: 8 });
    });
    D.forEach((a, i) => { const p = danceAt(0, i, floor); stand(a, floor.mid + p.x, "dance", p.d); });
    if (wide) {
      stand(Y, yx, "carry", -1);
      stand(M, 102, "down", 1);
    }
    growers.forEach((a, i) => stand(a, gx[i], i ? "sit" : "lean", i ? -1 : 1));
    bundle(w - 20);
    for (let k = 0; k < 44; k++) {
      danceStep(X, D, k, floor);
      band.forEach((a, i) => { if (who[i] === "drum") set(X, a, k % 2 ? "count" : "out", 1);
        else if (who[i] === "trumpet" && k % 12 === 9) set(X, a, "carry", 1); // a breath between two tunes
        else if (who[i] === "trumpet" && k % 12 === 11) set(X, a, "blow", 1);
        else X.run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(2px)" }, { transform: "translateY(0px)" }], { duration: 360 }); });
      if (k % 3 === 0) { const a = band[(k / 3) % band.length]; if (a.pose !== "carry" || a.el.dataset.plays === "guitar") rise(X.run, X.run.stage, X.S.note, a.x + 14, X.y - 66, { dx: 12, up: 20, clear: true }); }
      if (M && k === 12) set(X, M, "shy", 1);
      if (M && k === 22) set(X, M, "down", 1);
      await wait(X, BEAT);
    }
    D.forEach((a) => set(X, a, "down"));
    await wait(X, 300);
    await both(X, ...all.map((a) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600)));
  },
  "still-up": async (X) => {
    const wide = X.L.wide, S = X.stalls, B = X.L.benches, n = S.length, V = () => X.run.df.want;
    // along the benches, and one on the fountain's edge
    const rim = X.P.storm ? [] : [X.L.fountain - 10];
    const names = wide ? ["man", "stranger", "woman", "friend1", "friend2"] : ["woman", "man", "friend1"];
    const seats = (wide ? [B[0] - 12, B[0] + 12, B[1] - 12, B[1] + 12] : [B[0] - 12, B[0] + 12]).concat(rim);
    const R = seats.map((x, i) => {
      const a = person(X, names[i]);
      X.C.place(a, u(X, x), X.y, x === rim[0] ? -1 : i % 2 ? -1 : 1);
      set(X, a, "sit");
      if (x === rim[0]) a.el.dataset.rim = "";
      a.el.style.opacity = "1";
      X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 800 });
      // a coat over the shoulders
      if (X.P.variant === "dry") { const c = X.run.wear(a.el, X.S.coat, 12, (torsoTop(PEOPLE[names[i]]) + 3) * 2, "coat"); c.dataset.thing = "coat"; }
      return a;
    });
    // the growers behind them, at their stalls: the cloths come off one by one; later on they set the buckets straight
    const M = person(X, "mother"), F = n > 1 ? person(X, "father") : null;
    for (const a of [M, F]) if (a) a.el.parentNode.prepend(a.el);
    const bare = async (a, i, d) => {
      set(X, a, "bend", d);
      await wait(X, 450);
      if (V().stocks[i] === "cover") {
        const stocks = V().stocks.map((s, j) => (j === i ? "full" : s));
        mark(X, "open", { n, stocks });
        await $(garden(X, { stocks }, 800));
      } else await wait(X, 700);
      set(X, a, "out", d);
      await wait(X, 700);
      set(X, a, "down", d);
      return true;
    };
    const growers = async () => {
      if (!F) { await come(X, M, 1, Math.min(X.w - 16, S[0] + 36), "down", 900); await wait(X, 1400); return bare(M, 0, -1); }
      await both(X, come(X, F, -1, S[0] - 36, "down", 600), come(X, M, 1, S[2] + 36, "down", 600));
      await bare(F, 0, 1);
      await wait(X, 800);
      await bare(M, 2, -1);
      await go(X, F, S[1] - 2, "down");
      return bare(F, 1, 1);
    };
    const yawns = async () => {
      for (const a of [...R, R[0]]) {
        set(X, a, "stretch");
        await wait(X, 1300);
        set(X, a, a === R[1] ? "sleep" : "sit");
        await wait(X, 450);
      }
      return true;
    };
    await wait(X, 1000);
    await both(X, growers(), yawns());
    await wait(X, 700);
    await both(X, ...[...R, F, M].filter(Boolean).map((a) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600)));
  },
  "first-buyers": async (X) => {
    const wide = X.L.wide, S = X.stalls;
    const F = person(X, "father"), M = person(X, "man");
    const fx = S[1] ? S[1] + 12 : Math.min(X.w - 20, S[0] + 34), mx = fx - 30;
    const others = wide ? [person(X, "woman"), person(X, "gran")] : [person(X, "woman")], mum = S[2] ? person(X, "mother") : null;
    await both(X, come(X, F, 1, fx, "down"), ...(mum ? [come(X, mum, 1, S[2] + 40, "down")] : []));
    set(X, F, "down", -1);
    const p = [come(X, M, -1, mx, "down", 0)];
    others.forEach((a, i) => p.push(come(X, a, -1, mx - (wide ? 44 : 30) * (i + 1), "down", 900 * (i + 1))));
    await both(X, ...p);
    // a coin for a pink bunch
    set(X, M, "out", 1);
    set(X, F, "out", -1);
    await coin(X, M, F);
    hold(X, F, "b1", "b_pink");
    await give(X, F, "b1", M, "b1", { both: 700 });
    // he counts what is left, and counts it again
    set(X, F, "down", -1);
    for (let n = 0; n < 2; n++) {
      set(X, M, "count", 1);
      M.held.b1.dx = -18;
      M.held.b1.dy = 2;
      place(M, "b1");
      hold(X, M, "coins", "coins", { dy: -3 });
      await wait(X, 700);
      set(X, M, "shy", 1);
      M.held.coins.dy = -3;
      place(M, "coins");
      await wait(X, 600);
      letGo(M, "coins");
      await wait(X, 300);
    }
    // and holds the bunch behind his back
    M.held.b1.dx = 0;
    M.held.b1.dy = -2;
    set(X, M, "back", 1);
    // the next buyer pays too, and takes a yellow one out of the bucket before her
    set(X, others[0], "out", 1);
    set(X, F, "out", -1);
    await coin(X, others[0], F);
    set(X, others[0], "bend", 1);
    await wait(X, 450);
    hold(X, others[0], "b1", "b_yellow");
    await wait(X, 250);
    set(X, others[0], "carry", 1);
    set(X, F, "down", -1);
    hop(X, others[0]);
    await wait(X, 1400);
    const out = [off(X, M, -1, "back", 1100), off(X, F, 1, "down")];
    if (mum) out.push(off(X, mum, 1, "down"));
    others.slice().reverse().forEach((a, i) => out.push(off(X, a, -1, a.held.b1 ? "carry" : "down", i * 500)));
    await both(X, ...out);
  },
  giving: async (X) => {
    const wide = X.L.wide, w = X.w, storm = X.P.storm, S = X.stalls;
    const dad = person(X, "father"), gran = person(X, "gran"), kid = person(X, "girl"), man = person(X, "man"), woman = person(X, "woman");
    const f1 = wide ? person(X, "friend1") : null, f2 = wide ? person(X, "friend2") : null;
    const mum = wide ? person(X, "mother") : null, son = wide ? person(X, "son") : null, lass = wide ? person(X, "lass") : null;
    const k = wide ? w / 358 : 1, x = (n) => Math.round(n * k), lag = 650;
    // in a storm the growers sell at the arcade's end, and the others meet in the doorways; on a small card all comes to the one stall
    const s0 = Math.min(S[0] + 34, w - 18);
    const at = !wide ? { dad: s0, kid: s0 - 29, gran: s0 - 57, woman: s0 - 52, man0: Math.max(24, s0 - 118) }
      : storm ? { dad: x(344), kid: x(317), gran: x(290), mum: x(268), son: x(246), lass: x(214), woman: x(194), f2: x(133), f1: x(97), man0: x(58) }
        : { dad: x(18), kid: x(47), gran: x(75), f1: x(110), f2: x(146), man0: x(178), woman: x(232), mum: x(262), son: x(290), lass: x(342) };
    const A = storm || !wide ? -1 : 1, B = storm ? -1 : 1; // the way the father looks to his buyers; the way from the boy to the girl
    const way = (a) => (Object.keys(a.held).length ? "carry" : "down");
    const leave = (list, end) => list.map((a, i) => a && off(X, a, end, a === woman ? "cout" : way(a), i * lag, 62)).filter(Boolean);
    // the small girl goes beside her grandmother: whoever is nearer the edge waits for the other
    const together = (end, delay) => {
      const far = end * (gran.x - kid.x) < 0 ? gran : kid, near = far === gran ? kid : gran, lead = Math.max(0, ((Math.abs(gran.x - kid.x) - 16) / 62) * 1000);
      return [off(X, far, end, way(far), delay, 62), off(X, near, end, way(near), delay + lead, 62)];
    };
    const enter = (list, end, slow = 1) => list.map(([a, to, pose], i) => come(X, a, end, to, pose, i * lag * slow, 62));
    set(X, woman, "two");
    hold(X, woman, "b1", "b_white");
    hold(X, woman, "b2", "b_red", { key: "k" });
    hold(X, man, "b1", "b_pink");
    // the grower's work in the heat: a bucket from the fountain for the stall, and the flowers sprinkled with the fingers
    const fill = async (a, home, dip) => {
      hold(X, a, "pail", "pail", { dy: 6 });
      if (X.run.df.want.set) await $(now(X, { set: 0 }));
      await go(X, a, X.L.fountain - dip, "down", 50);
      set(X, a, "bend", 1);
      water(X, u(X, X.L.fountain) - 4, X.y - 16);
      await wait(X, 700);
      await go(X, a, home, "down", 40);
      set(X, a, "bend", -1);
      a.held.pail.img.style.transform = "rotate(60deg)";
      water(X, a.x - 18, X.y - 14);
      await wait(X, 800);
      a.held.pail.img.style.transform = "";
      await wait(X, 200);
      await $(now(X, { set: home - 17 }));
      letGo(a, "pail");
      set(X, a, "down", -1);
      return true;
    };
    let chores = null, busy = false;
    if (wide) {
      hold(X, f1, "b1", "b_purple"); hold(X, f2, "b1", "b_orange"); hold(X, lass, "b1", "b_red");
      const first = [[f2, at.f2, "back"], [f1, at.f1, "back"]], buyers = [[gran, at.gran, "down"], [kid, at.kid, "down"], [dad, at.dad, "down"]], stall = [[mum, at.mum, "down"], [son, at.son, "down"]];
      const L = storm ? [...first, [man, at.man0, "back"]] : [[man, at.man0, "back"], ...first, ...buyers];
      const E = storm ? [[woman, at.woman, "two"], [lass, at.lass, "carry"], ...stall.reverse(), ...buyers] : [[woman, at.woman, "two"], ...stall, [lass, at.lass, "carry"]];
      await both(X, ...enter(L, -1), ...enter(E, 1));
      if (storm) { set(X, lass, "carry", 1); set(X, son, "down", -1); set(X, mum, "down", -1); }
      // walkers behind in the rain, on the same paving: an umbrella in one hand, a bunch in the other
      if (X.P.wet && !storm) {
        const passes = async (who, end, name) => {
          const a = person(X, who, { umbrella: true, speed: 44 });
          a.el.parentNode.prepend(a.el);
          a.el.dataset.behind = "";
          hold(X, a, "b1", name);
          const y = X.y;
          X.C.place(a, u(X, end < 0 ? 12 : w - 12), y - 3, -end);
          const Y = { ...X, y: y - 3 };
          await wait(X, 1200);
          await come(Y, a, end, end < 0 ? w - 40 : 40, "back"); // straight past the others, no halt behind anybody
          return off(Y, a, -end, "back");
        };
        chores = (async () => { await passes("stranger", -1, "b_yellow"); return passes("oldman", 1, "b_orange"); })();
      } else if (X.P.hot) {
        busy = true;
        chores = both(X, (async () => { while (busy) { set(X, mum, "down", 1); await sprinkle(X, mum); set(X, mum, "down", 1); await wait(X, 900); } return true; })(),
          (async () => { await fill(son, at.son, 28); await wait(X, 2500); await go(X, son, at.son - 2, "down"); return fill(son, at.son, 28); })());
      }
      if (chores) chores.catch(() => {}); // awaited below; a pass that stops first ends it too
    } else await both(X, come(X, dad, 1, at.dad, "down", 0, 62), ...enter([[gran, at.gran, "down"], [kid, at.kid, "down"]], -1, 1.2));
    // 2: the small girl buys a yellow bunch with the coin in her fist
    X.beat(2);
    set(X, kid, "out", -A);
    set(X, dad, "out", A);
    await coin(X, kid, dad);
    set(X, dad, "bend", A);
    await wait(X, 350);
    hold(X, dad, "b1", "b_yellow");
    await wait(X, 200);
    set(X, dad, "out", A);
    await give(X, dad, "b1", kid);
    set(X, dad, "down", A);
    set(X, kid, "both", A);
    kid.held.b1.dy = -3;
    place(kid, "b1");
    await wait(X, 300);
    set(X, gran, "bend", -A);
    await wait(X, 1300);
    await give(X, kid, "b1", gran, "b1", { both: 600 });
    set(X, kid, "down", A);
    set(X, gran, "carry", -A);
    await wait(X, 200);
    await go(X, gran, at.gran - 8 * A, "carry", 30);
    set(X, gran, "kiss", -A);
    await wait(X, 1100);
    set(X, gran, "carry", -A);
    await go(X, gran, at.gran, "carry", 30);
    set(X, gran, "carry", -A);
    // 3: the friends hold out at the same moment, laugh, and swap
    if (wide) {
      X.beat(3);
      set(X, f1, "back", 1);
      set(X, f2, "back", -1);
      await wait(X, 600);
      set(X, f1, "out", 1);
      set(X, f2, "out", -1);
      f1.held.b1.dy = -8;
      place(f1, "b1");
      await wait(X, 1400);
      hop(X, f1); hop(X, f2);
      await wait(X, 800);
      const a = handXY(f1), b = handXY(f2), high = { x: a.x, y: a.y - 8 };
      const fly = [X.C.toss(X.S.b_purple, 0, high, b, 8, 500, { mid: true, keep: true }), X.C.toss(X.S.b_orange, 0, b, a, 0, 500, { mid: true, keep: true })];
      letGo(f1, "b1"); letGo(f2, "b1");
      const [p1, p2] = await Promise.all(fly);
      await $(Promise.resolve(Boolean(p1 && p2)));
      hold(X, f1, "b1", "b_orange");
      hold(X, f2, "b1", "b_purple");
      p1.remove(); p2.remove();
      hop(X, f1); hop(X, f2);
      await wait(X, 900);
      set(X, f1, "carry", 1);
      set(X, f2, "carry", -1);
    } else {
      // one pair after the other at the one stall: these two walk on, the next two come
      await wait(X, 500);
      await both(X, ...together(-1, 0));
      if (X.P.hot && X.L.fountain > at.dad + 20) { await fill(dad, at.dad, 30); await sprinkle(X, dad); set(X, dad, "down", -1); }
      await come(X, woman, -1, at.woman, "two", 0, 62);
      set(X, woman, "two", -1);
      await come(X, man, -1, at.man0, "back", 0, 62);
    }
    // 4: the young man crosses to her and holds out the pink one, looking at his shoes
    X.beat(4);
    await go(X, man, at.woman - 30, "back", wide ? 34 : 30);
    await wait(X, 500);
    set(X, man, "shy", 1);
    set(X, woman, "two", -1);
    await wait(X, 2200);
    // 5: her two bunches onto one arm, and his into the other hand; she smells it
    X.beat(5);
    woman.held.b1.key = "k";
    woman.held.b1.dx = 6;
    woman.held.b1.dy = 2;
    set(X, woman, "cout", -1);
    await wait(X, 600);
    await give(X, man, "b1", woman, "b3", { both: 700 });
    set(X, man, "down", 1);
    set(X, woman, "csmell", -1);
    await wait(X, 1500);
    set(X, woman, "cout", -1);
    // 6: the boy nudges his mother, takes a small white bunch and carries it to the next stall
    if (wide) {
      busy = false;
      if (chores && X.P.hot) await $(chores);
      X.beat(6);
      set(X, mum, "down", B);
      set(X, son, "out", -B);
      await go(X, son, at.son - 6 * B, "out", 20);
      hop(X, mum);
      await wait(X, 500);
      await go(X, son, at.son, "down", 20, -B);
      set(X, son, "out", -B);
      set(X, mum, "bend", B);
      await wait(X, 300);
      hold(X, mum, "b1", "b_white");
      await wait(X, 200);
      set(X, mum, "out", B);
      await give(X, mum, "b1", son);
      set(X, mum, "up", B);
      await wait(X, 600);
      set(X, mum, "down", B);
      X.C.swap(son, SHEETS[`son_${X.P.variant}_red`]().s);
      son.el.dataset.red = "";
      set(X, son, "out", B);
      await wait(X, 400);
      await go(X, son, at.lass - 30 * B, "out", 20, B);
      set(X, lass, "out", -B);
      lass.held.b1.key = "h";
      lass.held.b1.dx = -20;
      place(lass, "b1");
      await wait(X, 500);
      await give(X, son, "b1", lass, "b2", { both: 800 });
      set(X, son, "down", B);
      set(X, lass, "carry", -B);
    } else await wait(X, 1500);
    await wait(X, 900);
    // off, each the way it came
    const outs = !wide ? [...leave([man, woman], -1), off(X, dad, 1, "down", 900, 62)]
      : storm ? [...leave([f1, f2, man], -1), off(X, dad, 1, "down", 0, 62), ...together(1, lag), ...leave([null, null, null, mum, son, lass, woman], 1)]
        : [off(X, dad, -1, "down", 0, 62), ...together(-1, lag), ...leave([null, null, null, f1, f2], -1), ...leave([lass, son, mum, woman, man], 1)];
    if (chores && !X.P.hot) outs.push(chores);
    await both(X, ...outs);
  },
  chain: async (X) => {
    const wide = X.L.wide, w = X.w, sx = wide ? 44 : 30, mid = w * 0.5;
    const pass = person(X, "friend2", { speed: Math.max(60, w / 5) });
    hold(X, pass, "b1", "b_red");
    await come(X, pass, 1, 30, "carry");
    await off(X, pass, -1, "carry");
    const sw = person(X, "sweeper", { speed: 40 });
    hold(X, sw, "broom", "broom", { dy: 6 });
    await come(X, sw, -1, sx, "carry");
    // she sweeps her step until somebody stops before her
    let busy = true;
    const sweeping = (async () => { while (busy) { if (!(await strokes(X, sw, 1, 1))) return false; await wait(X, 260); } return true; })();
    sweeping.catch(() => {});
    const old = person(X, "oldman", { speed: 40 }), st = person(X, "stranger", { speed: 52 });
    hold(X, st, "b1", "b_purple");
    hold(X, st, "b2", "b_yellow", { dx: -6, dy: 4 });
    hold(X, st, "b3", "b_white", { dx: -14, dy: 2 });
    await both(X, come(X, old, 1, mid, "down"), come(X, st, 1, mid + 36, "carry", 1300));
    set(X, old, "down", 1);
    // one of the three into the old man's hand
    set(X, st, "out", -1);
    set(X, old, "out", 1);
    st.held.b1.dy = -2;
    place(st, "b1");
    await give(X, st, "b1", old, "b1", { both: 700 });
    set(X, st, "carry", -1);
    set(X, old, "carry", 1);
    await wait(X, 300);
    // from his right hand into the left, and up goes the hat
    set(X, old, "count", 1);
    await wait(X, 350);
    old.held.b1.key = "k";
    set(X, old, "hat", 1);
    await wait(X, 1300);
    old.held.b1.key = "h";
    set(X, old, "count", 1);
    await wait(X, 300);
    set(X, old, "carry", 1);
    const near = async () => { await go(X, old, sx + 62, "carry"); busy = false; return go(X, old, sx + 30, "carry"); };
    await both(X, off(X, st, 1, "carry"), near(), sweeping);
    // and on to the woman sweeping
    set(X, sw, "carry", 1);
    set(X, old, "out", -1);
    sw.held.broom.dx = -14;
    set(X, sw, "out", 1);
    await give(X, old, "b1", sw, "b1", { both: 700 });
    set(X, sw, "down", 1);
    // into her apron pocket: only its heads look out
    const b = sw.held.b1;
    b.dx = -8;
    b.dy = 10;
    place(sw, "b1");
    await wait(X, 400);
    letGo(sw, "b1");
    const pk = X.run.wear(sw.el, X.S.peek, sw.w / 2 - 4, (torsoTop(PEOPLE.sweeper) + 4) * 2 + 2, "pocket");
    pk.dataset.thing = "pocket";
    sw.el.dataset.pocket = "";
    await wait(X, 500);
    sw.held.broom.dx = 0;
    // he goes on his way past her, and she goes on sweeping
    await off(X, old, -1, "down");
    await strokes(X, sw, 4, 1);
    await wait(X, 300);
    await off(X, sw, -1, "carry");
  },
  "altar-door": async (X) => {
    const w = X.w, dx = Math.round(w * 0.66), g = person(X, "gran", { speed: 34 });
    hold(X, g, "b1", "b_yellow");
    await come(X, g, -1, dx - 46, "carry", 0, Math.max(34, w / 7));
    await wait(X, 600);
    set(X, g, "out", 1);
    await wait(X, 600);
    await go(X, g, dx - 28, "out", 20);
    const from = handXY(g);
    letGo(g, "b1");
    const laid = await $(X.C.toss(X.S.b_yellow, 0, from, { x: u(X, dx), y: X.y - 24 }, 4, 700, { mid: true, keep: true }));
    mark(X, "given", Math.min(2, (X.seen.given || 0) + 1));
    await $(garden(X, { given: X.D.st.given }, 300));
    laid.remove();
    await go(X, g, dx - 46, "down", 20);
    set(X, g, "down", 1);
    await wait(X, 3200);
    await off(X, g, -1, "down", 0, Math.max(34, w / 7));
  },
  "last-buckets": async (X) => {
    const wide = X.L.wide, w = X.w, S = X.stalls, c = duskAt(w, X.L), n = S.length, V = () => X.run.df.want;
    const save = (ch) => { const v = { ...V(), ...ch }; mark(X, "dusk", { n: v.n, up: v.up, rows: v.rows, pails: v.pails, last: v.last, stack: v.stack }); return ch; };
    const M = person(X, "mother"), F = person(X, "father"), K = person(X, "son"), sp = Math.max(60, w / 4), sx = Math.round(w * 0.14) + 22;
    // one empty bucket: picked up where it stands, tipped out, and onto the stack
    // f: the way he looks as he stoops; a bunch of his own stays in the other hand all the while
    const stacks = async (x, gone, f = -1) => {
      const own = F.held.b1, stoop = own ? "cbend" : "bend";
      await go(X, F, x - f * 18, own ? "two" : "down", sp);
      set(X, F, stoop, f);
      await wait(X, 200);
      hold(X, F, "pail", "pail", { dy: 4 });
      await $(now(X, save(gone())));
      set(X, F, own ? "cout" : "count", -f); // tipped out away from the others
      await wait(X, 200);
      F.held.pail.img.style.transform = "rotate(-110deg)";
      water(X, F.x - f * 24, X.y - 16);
      await wait(X, 450);
      F.held.pail.img.style.transform = "";
      await go(X, F, sx, own ? "two" : "carry", sp);
      set(X, F, stoop, -1);
      await wait(X, 250);
      await $(now(X, save({ stack: V().stack + 1 })));
      letGo(F, "pail");
      return true;
    };
    if (V().last) {
      // three bunches are left: two in her hands, one in the last bucket
      set(X, M, "two", -1);
      hold(X, M, "b1", "b_red");
      hold(X, M, "b2", "b_purple", { key: "k" });
      await both(X, come(X, F, -1, sx, "down"), come(X, M, 1, c, "two"), come(X, K, 1, c + 36, "down", 900));
      for (let i = n - 1; i >= 0; i--) for (let q = V().pails[i].length - 1; q >= 0; q--) if (V().pails[i][q] != null) await stacks(S[i] + SPOTS[q], () => ({ pails: put(V().pails, i, q, null) }), wide ? -1 : 1);
      await go(X, F, c - 30, "down", sp);
      // one each to her husband and her son, and they give the third to her
      set(X, M, "two", -1);
      set(X, F, "out", 1);
      await wait(X, 500);
      await give(X, M, "b1", F);
      set(X, F, "carry", 1);
      M.held.b2.key = "h";
      set(X, M, "out", 1);
      set(X, K, "out", -1);
      await wait(X, 200);
      await give(X, M, "b2", K);
      set(X, K, "carry", -1);
      await wait(X, 500);
      K.held.b1.key = "k";
      set(X, K, "bend", -1);
      await wait(X, 400);
      hold(X, K, "b3", `b_${V().last}`, { dy: 0 });
      await $(now(X, save({ last: "" })));
      await wait(X, 200);
      set(X, K, "cout", -1);
      set(X, M, "out", 1);
      await go(X, F, c - 24, "carry", 20);
      await give(X, K, "b3", M, "b3", { both: 900 });
      K.held.b1.key = "h";
      set(X, K, "carry", -1);
    } else {
      // later on: the last bucket onto the stack, then the tables come down one by one; each of them keeps a bunch
      [[F, "b_red"], [M, "b_white"], [K, "b_purple"]].forEach(([a, b]) => hold(X, a, "b1", b, { key: a === F ? "k" : "h" })); // his in the far hand: the other one works
      // the other two stand clear of the bucket and of the table that is next
      const i = V().up.indexOf(1), first = V().last != null;
      const [mx, kx] = first ? [Math.min(c + 44, w - 44), Math.min(c + 74, w - 14)] : i === 1 ? [S[1] + 50, S[1] + 86] : i === 2 ? [S[2] - 110, S[2] - 76] : [c, c + 36];
      await both(X, come(X, F, -1, sx, "two"), come(X, M, 1, mx, "carry"), come(X, K, 1, kx, "carry", 900));
      if (first) await stacks(lastAt(w, X.L), () => ({ last: null }), 1);
      if (i >= 0) {
        // folded up: down on half its legs, then flat on the paving
        const f = i === 2 ? -1 : 1, at = (h) => now(X, save({ up: V().up.map((x, j) => (j === i ? h : x)) }));
        await go(X, F, S[i] - f * 34, "two", sp);
        set(X, F, "cbend", f);
        await wait(X, 300);
        await $(at(0.5));
        await wait(X, 350);
        await $(at(0));
        await wait(X, 300);
      }
      await go(X, F, mx - 32, "two", sp);
      set(X, F, "two", 1);
      set(X, M, "smell", 1);
      await wait(X, 1200);
    }
    set(X, M, "carry", 1);
    hop(X, M);
    await wait(X, 1600);
    await both(X, off(X, F, -1, F.held.b1.key === "k" ? "two" : "carry"), off(X, M, 1, "carry", 0, 40), off(X, K, 1, "carry", 0, 44));
  },
  "garden-after": async (X) => {
    const bx = X.L.benches[X.L.benches.length - 1], rest = Math.min(X.w - 18, bx + 20);
    const c = X.C.actor(X.S.cat, "cat", { speed: 30 });
    const there = X.run.df.want.cat;
    if (!there) {
      c.el.style.opacity = "0";
      await wait(X, 900);
      X.C.place(c, u(X, X.w - 14), X.y, -1);
      c.el.style.opacity = "1";
      X.run.fx(c.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
      X.C.pose(c, { from: 0, n: 2, ms: 440 }, -1);
      const from = c.x;
      c.x = u(X, rest);
      await $(X.C.move(c.el, [X.C.at(c, from, X.y), X.C.at(c, c.x, X.y)], (Math.abs(c.x - from) / Math.max(30, X.w / 10)) * 1000));
    } else {
      // it lies there still: it lifts its head, smells the flowers again and settles
      X.C.pose(c, 3, -1);
      X.C.place(c, u(X, rest), X.y, -1);
      await $(now(X, { cat: 0 }));
      await wait(X, 2500);
    }
    X.C.pose(c, 2, -1);
    await wait(X, 1500);
    X.C.pose(c, 0, -1);
    await wait(X, 500);
    X.C.pose(c, 2, -1);
    await wait(X, 900);
    X.C.pose(c, 3, -1);
    await wait(X, 2500);
    mark(X, "cat", true);
    await $(now(X, { cat: 1 }));
    c.el.style.opacity = "0";
  },
};
// ---- no card wide enough: along the bottom of the screen
async function edge(X, scene) {
  const { C, S, y } = X, w = innerWidth;
  if (scene === "garden-after") {
    const b = C.actor(S.b_pink, "left"), c = C.actor(S.cat, "cat");
    C.place(b, w * 0.4, y - 7, 1);
    X.run.fx(b.el.fl, [{ transform: "rotate(78deg)" }, { transform: "rotate(78deg)" }], { duration: 1, fill: "forwards" });
    const ms = 5000;
    C.place(c, w + 20, y, -1);
    C.pose(c, { from: 0, n: 2, ms: 440 }, -1);
    await $(C.move(c.el, [C.at(c, w + 20, y), C.at(c, w * 0.4 + 30, y)], ms));
    C.pose(c, 2, -1);
    await wait(X, 1500);
    C.pose(c, 3, -1);
    await wait(X, 2500);
    return both(X, C.move(c.el, [{ opacity: 1 }, { opacity: 0 }], 600), C.move(b.el, [{ opacity: 1 }, { opacity: 0 }], 600));
  }
  if (scene === "road-in") {
    const sp = Math.max(40, w / 10), who = ["mother", "father", "son"].map((n) => person(X, n, { load: true, speed: sp }));
    await both(X, ...who.map((a, i) => come(X, a, 1, 30 + i * 50, "down", i * (50 / sp) * 1000)));
    return both(X, ...who.map((a, i) => off(X, a, -1, "down", i * (50 / sp) * 1000)));
  }
  if (scene === "dance") {
    const band = ["trumpet", "guitar", "drum"].map((ins, i) => {
      const a = person(X, "player");
      C.place(a, 24 + i * 34 + (i ? 6 : 0), y, 1);
      set(X, a, ins === "drum" ? "count" : ins === "trumpet" ? "blow" : "carry", 1);
      hold(X, a, "ins", ins, ins === "guitar" ? { dx: -8, dy: 4 } : ins === "drum" ? { dy: 8 } : { dx: 7, dy: -2 });
      a.el.style.opacity = "1";
      return a;
    });
    const floor = danceFloor(124, w - 16), D = (floor.pairs > 1 ? ["friend1", "friend2", "stranger", "woman"] : ["friend1", "friend2"]).map((n, i) => {
      const a = person(X, n), p = danceAt(0, i, floor);
      C.place(a, floor.mid + p.x, y, p.d); set(X, a, "dance"); a.el.style.opacity = "1"; return a;
    });
    for (let k = 0; k < 30; k++) {
      danceStep(X, D, k, floor);
      if (k % 3 === 0) rise(X.run, X.run.stage, S.note, band[k % 3].x + 14, y - 60, { dx: 12, up: 20, clear: true });
      await wait(X, BEAT);
    }
    return both(X, ...[...band, ...D].map((a) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600)));
  }
  // walkers from both ends; each one who meets the next hands a bunch on, so it travels along the edge
  const dad = person(X, "father", { speed: 60 }), home = 30;
  set(X, dad, "two", 1);
  const tubs = [["fp_pink", "h"], ["fp_yellow", "k"]], lift = () => tubs.forEach(([name, key]) => hold(X, dad, name, name, { key, dy: 6 }));
  lift();
  await come(X, dad, -1, home, "two");
  // his two buckets of flowers down beside him
  const down = tubs.map(([name, key]) => { const b = C.actor(S[name], "bucket"); C.place(b, home + (key === "h" ? 12 : -14), y, 1); return b; });
  tubs.forEach(([name]) => letGo(dad, name));
  set(X, dad, "down", 1);
  const names = w > 340 ? ["gran", "man", "friend1", "oldman"] : ["gran", "man", "friend1"];
  const W = names.map((n) => person(X, n, { speed: 70 }));
  const n = W.length, step = Math.min(72, (w - 100) / n), spot = names.map((_, i) => 70 + i * step + (i >= n / 2 ? 14 : 0));
  const half = Math.ceil(n / 2);
  await both(X, ...W.map((a, i) => {
    if (i >= half) return come(X, a, 1, spot[i], "down", (i - half) * 600);
    X.C.place(a, u(X, 56), y, 1);
    return (async () => { await wait(X, (half - 1 - i) * 600); a.el.style.opacity = "1"; X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 }); return go(X, a, spot[i], "down"); })();
  }));
  // the first bunch out of the grower's bucket, and from hand to hand to the far end
  set(X, W[0], "down", -1);
  set(X, dad, "bend", 1);
  await wait(X, 400);
  hold(X, dad, "b1", "b_pink");
  await wait(X, 300);
  const row = [dad, ...W], at = [home, ...spot];
  for (let i = 0; i < n; i++) {
    const a = row[i], b = row[i + 1];
    set(X, b, "out", -1);
    await go(X, a, b.x - X.left - 28, "carry", 50);
    set(X, a, "out", 1);
    await give(X, a, "b1", b, "b1", { both: 500 });
    set(X, a, "down", 1);
    set(X, b, "carry", 1);
    await go(X, a, at[i], "down", 50, 1);
    await wait(X, 200);
  }
  await wait(X, 800);
  // off the way they came; those on the left are gone before they reach the grower
  const leftOff = async (a, i) => {
    await wait(X, i * 600);
    const pose = a.held.b1 ? "carry" : "down";
    X.run.later(Math.max(0, ((a.x - u(X, 56)) / a.speed) * 1000 - 300), () => { if (!X.C.halted && a.el.isConnected) X.run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }); });
    await go(X, a, 56, pose);
    await wait(X, 200);
    a.el.style.opacity = "0";
    return true;
  };
  await both(X, ...W.map((a, i) => (i >= half ? off(X, a, 1, a.held.b1 ? "carry" : "down", (n - 1 - i) * 600) : leftOff(a, i))));
  lift();
  set(X, dad, "two", 1);
  down.forEach((b) => b.el.remove());
  return off(X, dad, -1, "two");
}

// ---- weather that drifts across the garden
function petals(X) {
  const { run } = X, colours = ["#ee7fae", "#f2c531", "#d63a3a", "#9a5cc6", "#f6f3ea", "#f08a2c"];
  const one = (i) => {
    if (X.C.halted || run.dead || X.done) return;
    const p = document.createElement("div"), y = X.y - 10 - (i * 17) % 64, x0 = X.left + 4;
    p.style.cssText = `position:absolute;left:0;top:0;width:4px;height:3px;border:1px solid #6d5540;background:${colours[i % 6]}`;
    p.dataset.df = "petal";
    run.stage.appendChild(p);
    run.fx(p, [{ transform: `translate(${x0}px,${y}px)`, opacity: 0 }, { transform: `translate(${Math.round(x0 + X.w * 0.15)}px,${y + 2}px)`, opacity: 1, offset: 0.15 }, { transform: `translate(${Math.round(x0 + X.w - 14)}px,${y + 14}px)`, opacity: 0 }], { duration: 2600, fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    run.later(260, () => one(i + 1));
  };
  one(0);
}

async function diaDeLasFlores(run, ctx) {
  if (!(await run.settle(800))) return;
  const S = sprites(), P = planOf(ctx), D = diaryOf(run, "ddfDate", { turns: {} });
  const key = `${ctx.part}-${ctx.phase}-${smallHours(ctx) ? 1 : 0}`, n = D.turns[key] || 0, scene = pick(ctx, n);
  D.turns[key] = n + 1;
  const card = gardenCard(run);
  const L = card ? layout(card.width) : null;
  const seen = { ...D.st };
  const stalls = L ? tablesAt(L, P, card.width) : [], v0 = gardenOf(ctx, scene, seen, stalls.length || 3);
  // in fog the stalls come out table by table, where the garden was not on the card a moment ago
  const before = run.df && run.df.d && !run.df.d.dead ? run.df.want : null;
  const byTable = P.fog && v0.place === "garden" && v0.tables === 3 && !v0.up && !(before && before.place === "garden");
  const d = card ? gardenOn(run, card, byTable ? { ...v0, tables: 0 } : v0, P) : null;
  run.stage.dataset.scene = scene;
  return castPass(run, { legs: card ? [cardLeg(card, -1, 12)] : null, speed: 44, cycle: STEP_MS }, async (C) => {
    const X = {
      run, ctx, P, S, C, D, d, L, seen, stalls, look: { ...LOOKS.of(ctx), acc: P.wet ? "umbrella" : null, glow: false },
      left: card ? card.l : 0, w: card ? card.width : innerWidth, y: card ? card.top - (card.cap ? 2 : 0) : edgeLeg(-1, 40).y,
      beat: (k) => { run.stage.dataset.beat = String(k); },
    };
    X.look.breath = P.cold;
    X.look.sweat = P.hot;
    delete run.stage.dataset.beat;
    if (P.wind && card) petals(X);
    if (byTable && d) (async () => { for (let t = 1; t <= 3; t++) { if (!(await C.wait(900))) return; await garden(X, { tables: t }, 800); } })().catch(() => {});
    try {
      if (card) await SCENES[scene](X);
      else await edge(X, scene);
    } finally { X.done = true; }
    return true;
  });
}

defineSeason({
  id: "dia-de-las-flores-mx",
  name: "Día de las Flores",
  since: "0.3.7",
  aka: ["Viernes de Dolores"],
  cultures: ["mexico"],
  date: DATE.westernEaster(-9),
  region: ["Guanajuato"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: diaDeLasFlores,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the young man with his bunch", select: `[data-sf-actor="${SUITOR.name}"]` },
    decor: { name: "the garden of flower stalls", id: "ddf-garden", min: 1 },
  },
  internals: { ART, DF_PAL, PEOPLE, SHEETS, POSES, HANDS, SCENES, sceneOf, pick, planOf, gardenOf, layout, figure, sheet, idx, inWind, tablesAt, danceAt, danceFloor, BLANKETS, VARIANTS, wrapped, sprites },
});
