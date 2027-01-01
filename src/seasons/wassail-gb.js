// wassail-gb: Wassailing (Somerset and Devon, 17 January, Old Twelfth Night: villagers gather round the biggest apple tree, sing to it and bang saucepans and lids, a girl hangs a slice of cider-soaked toast on a limb and an old man pours cider on the roots; at dusk they arrive, at night they sing, hang the toast and walk round the tree; in the small hours only a robin)
//
// The tree and the people are one decoration that stays for the window: the
// sequences move the people inside it from a small state (place, pose, what is
// in the hands), so a scroll redraws them where they are. No light, no fire,
// no umbrella: in rain they wear hoods. Without a card that holds the tree the
// five walk along the bottom of the screen.

// ---- art
const WA_PAL = {
  ...PAL, m: "#7a2a2a", 1: "#94603a", 2: "#6b4426", 3: "#dc453c", 4: "#a82a28", 5: "#4466a8", 6: "#2f4676",
  7: "#55a558", 8: "#3a7a42", 9: "#f4c83e", 0: "#c7921c", c: "#8d867a", C: "#635d54", h: "#b95a32", H: "#8c3f22",
  q: "#d27c3a", W: "#f1f1ec", G: "#b9bab4", x: "#35292a", y: "#eccb6a", Y: "#b99238", O: "#f08c2a", L: "#645e6c",
  o: "#40302a", a: "#cdd2d9", A: "#868e99", j: "#b0713f", J: "#7c4a28", p: "#f6da70", T: "#70401d", t: "#d69c50",
  S: "#efe6cc", V: "#efe3c6", M: "#a99178", N: "#7c6752", z: "#baa890", i: "#a9b8d4", e: "#c9d6ea",
  R: "#86664a", f: "#e2602f", u: "#c9cfa8", U: "#9aa57a",
};
// The grid a person is drawn on: CX the body's middle column, feet on the
// last row; a person faces right.
const GW = 30, GH = 24, CX = 11;
const FOLK = {
  old: { coat: "1", dark: "2", hair: "W", beard: "W", hat: "cap", long: true, stiff: true, items: ["jug"] },
  girl: { coat: "3", dark: "4", hair: "x", curls: true, hat: "flaps", child: true, items: ["spoon", "toast"] },
  father: { coat: "5", dark: "6", hair: "x", beard: "x", hat: "knit", items: ["pan", "spoon"] },
  woman: { coat: "7", dark: "8", hair: "y", plait: true, scarf: "O", broad: true, items: ["lids"] },
  boy: { coat: "9", dark: "0", hair: "h", hat: "pull", child: true, big: true, items: ["pan", "spoon"] },
};
// pose frames
const F = { STAND: 4, HANG: 5, SING: 6, UP: 7, HIT: 8, FINGER: 9, REACH: 10, LIFT: 11, LOOK: 12, LAUGH: 13, SHUTUP: 14, SHUTHIT: 15, ONE: 16, PUSH: 17, FLAT: 18, POUR: 19, DRUMA: 20, DRUMB: 21, WALKUP: 22, WALKHIT: 23, HIGH: 24, TAP: 25 };
// per frame: legs, the near and the far hand from the shoulder, the head
const POSES = [
  { legs: "a", n: [2, 5], f: [3, 5], carry: true, low: true },
  { legs: "b", n: [1, 6], f: [3, 5], carry: true, low: true },
  { legs: "c", n: [0, 5], f: [3, 5], carry: true, low: true },
  { legs: "b", n: [1, 6], f: [3, 5], carry: true, low: true },
  { n: [4, 4], f: [6, 3], low: true },
  { n: [0, 6], f: [3, 5], carry: true, low: true },
  { n: [4, 3], f: [6, 2], head: "up", mouth: "open" },
  { n: [4, -5], f: [6, 3], mouth: "open" },
  { n: [6, 2], f: [6, 3], mouth: "open" },
  { n: [10, -2], f: [2, 5], finger: true },
  { n: [8, -1], f: [1, 5] },
  { n: [8, -4], f: [7, -2] },
  { n: [0, 6], f: [3, 5], head: "up", carry: true },
  { n: [1, 4], f: [6, 3], head: "up", mouth: "open", eyes: "shut" },
  { n: [4, -5], f: [6, 3], mouth: "open", eyes: "shut" },
  { n: [6, 2], f: [6, 3], mouth: "open", eyes: "shut" },
  { n: [6, 2], f: [6, 3], eyes: "one" },
  { n: [5, -6], f: [3, 5], head: "up", carry: true, pushed: true },
  { n: [9, 4], f: [4, 4], flat: true },
  { n: [6, 3], f: [8, 1], pour: true },
  { n: [6, 1], f: [5, 3] },
  { n: [5, -1], f: [5, 3] },
  { legs: "a", n: [4, -5], f: [6, 3], mouth: "open" },
  { legs: "c", n: [6, 2], f: [6, 3], mouth: "open" },
  { n: [7, -6], f: [5, -3], head: "up" },
  { n: [6, 3], f: [8, 1], pour: true, shake: true },
];
const LEGS_AT = { stand: [[-2, 0], [1, 0]], a: [[-4, 0], [3, 0]], b: [[-1, 0], [0, 0]], c: [[-3, 0], [2, 0]] };

// One frame of one person: { body, items: { name: rows }, snow }. look: hood
// (rain), hot (coat open, hat off), wind (0, 1: the cloth blows back, -1:
// forward, for a figure that is mirrored).
function drawPerson(name, i, look = {}) {
  const who = FOLK[name], pose = POSES[i], kid = !!who.child;
  const g = grid(GW, GH), [P, H, V] = pen(g);
  const hy = kid ? 10 : 6, by = hy + 7, hem = who.long ? GH - 4 : kid ? GH - 4 : GH - 6, wind = look.wind || 0;
  const half = who.broad ? 4 : kid ? 2 : 3, sx = CX, sy = by + 1;
  const hand = ([dx, dy]) => [sx + (kid ? Math.round(dx * 0.75) : dx), sy + (kid ? Math.round(dy * 0.65) : dy)];
  const near = hand(pose.n);
  // the girl has no pan of her own: walking, both her hands are on the spoon
  // the woman holds a lid in each hand: the far one out behind her while they hang, apart from the near one when they clash
  const lidFar = name !== "woman" ? null : pose.carry || pose.low ? [-4, 3] : i === F.HIT || i === F.WALKHIT || i === F.SHUTHIT ? [9, 4] : null;
  const far = name === "girl" && (i === F.WALKUP || i === F.WALKHIT) ? [near[0] - 1, near[1] + 1] : hand(lidFar || pose.f);
  const thick = (x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0, y0 + 1, x1, y1 + 1, ch); };
  const fist = (q, [x, y]) => { for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(q, x + a, y + b, "s"); };
  // the far arm, behind the body
  thick(sx - 1, sy, far[0], far[1], who.dark);
  fist(g, far);
  // legs and boots
  const stiff = who.stiff ? 0.5 : 1;
  LEGS_AT[pose.legs || "stand"].forEach(([off], n) => {
    const base = sx + (n ? 1 : -2), foot = sx + Math.round(off * stiff);
    for (let y = hem - 1; y <= GH - 2; y++) { const u = (y - hem + 1) / Math.max(1, GH - 1 - hem); const x = Math.round(base + (foot - base) * u); H(x, x + 1, y, "L"); }
    H(foot, foot + 2, GH - 1, "o");
  });
  // the coat
  for (let y = by; y <= hem; y++) {
    const u = (y - by) / (hem - by), flare = y > hem - 3 ? 1 : 0, blow = Math.round(wind * u * u * 2.6);
    H(sx - half - (y === by ? -1 : flare) - blow, sx + half - 1 + (y === by ? -1 : flare) - blow, y, who.coat);
    P(sx - half - (y === by ? -1 : flare) - blow, y, who.dark);
    if (look.hot && y > by) { H(sx - 1, sx + 1, y, "V"); P(sx + 2, y, who.dark); P(sx - 2, y, who.dark); }
  }
  if (!look.hot) for (let y = by + 2; y <= hem; y += 2) P(sx + half - 2, y, who.dark);
  if (who.scarf) {
    H(sx - 2, sx + 2, by - 1, who.scarf); H(sx - 2, sx + 2, by, who.scarf);
    if (wind > 0) { H(sx - 8, sx - 3, by, who.scarf); H(sx - 9, sx - 6, by + 1, who.scarf); }
    else if (wind < 0) { H(sx + 3, sx + 8, by, who.scarf); H(sx + 6, sx + 9, by + 1, who.scarf); }
    else V(sx + 1, by + 1, by + 4, who.scarf);
  }
  // the head
  const up = pose.head === "up", lean = (r) => (up ? (r < 2 ? -2 : r < 4 ? -1 : 0) : 0);
  for (let r = 0; r <= 6; r++) H(sx - 1 + lean(r) - (r > 0 && r < 6 ? 1 : 0), sx + 3 + lean(r) - (r === 6 ? 1 : 0), hy + r, "s");
  P(sx + 4 + lean(3), hy + (up ? 2 : 3), "s");
  for (let r = 0; r <= 4; r++) H(sx - 3 + lean(r), sx - 2 + lean(r), hy + r, who.hair);
  H(sx - 2 + lean(0), sx + 2 + lean(0), hy, who.hair);
  const ey = hy + (up ? 1 : 2), e1 = sx + lean(1), e2 = e1 + 3;
  const eye = (x, shut) => { if (shut) { H(x - 1, x, ey + 1, "k"); } else { P(x, ey, "k"); P(x, ey + 1, "k"); } };
  eye(e1, pose.eyes === "shut");
  eye(e2, pose.eyes === "shut" || pose.eyes === "one");
  if (who.beard) {
    for (let r = 4; r <= 7; r++) H(sx - 2 + (r > 5 ? 1 : 0), sx + 3 - (r > 6 ? 1 : 0), hy + r, who.beard);
    P(sx - 2, hy + 3, who.beard);
    if (who.beard === "W") { P(sx, hy + 6, "G"); P(sx + 2, hy + 7, "G"); P(sx - 1, hy + 5, "G"); }
  }
  if (pose.mouth === "open") { H(sx + 1, sx + 2, hy + 4, "m"); H(sx + 1, sx + 2, hy + 5, "m"); }
  else H(sx + 1, sx + 2, hy + 4 + (who.beard ? 0 : 1), "m");
  if (who.curls) for (const [x, y] of [[-4, 2], [-3, 3], [-4, 4], [-3, 5], [-2, 5], [-4, 6], [-3, 7], [-2, 6], [3, 0], [2, -1]]) P(sx + x - (y > 3 ? Math.round(wind) : 0), hy + y, "x");
  if (who.plait) {
    for (let r = 0; r <= 9; r++) { const x = sx - 3 - Math.round((wind * r) / 3) - (r > 3 ? 1 : 0); P(x, hy + r, r % 2 ? "Y" : "y"); P(x + 1, hy + r, r % 2 ? "y" : "Y"); }
    H(sx - 2, sx + 2, hy - 1, "y");
  }
  // hats and hoods
  const hat = look.hot && who.hat !== "pull" ? null : who.hat;
  if (look.hood && who.hat !== "cap") {
    H(sx - 2, sx + 2, hy - 2, who.coat); H(sx - 3, sx + 3, hy - 1, who.coat); H(sx - 4, sx - 1, hy, who.coat); H(sx + 3, sx + 4, hy, who.dark);
    for (let r = 1; r <= 6; r++) H(sx - 4, sx - 2, hy + r, who.coat);
    P(sx + 4, hy + 1, who.dark);
  } else if (hat === "cap") {
    const low = look.hood ? 1 : 0;
    H(sx - 2 + lean(0), sx + 2 + lean(0), hy - 2 + low, "c"); H(sx - 3 + lean(0), sx + 3 + lean(0), hy - 1 + low, "c"); H(sx - 3 + lean(0), sx + 5 + lean(0), hy + low, "C");
  } else if (hat === "flaps") {
    H(sx - 1 + lean(0), sx + 1 + lean(0), hy - 3, "W"); H(sx - 3 + lean(0), sx + 3 + lean(0), hy - 2, "W"); H(sx - 3 + lean(0), sx + 3 + lean(0), hy - 1, "W"); H(sx - 3 + lean(0), sx + 3 + lean(0), hy, "G");
    V(sx - 3, hy + 1, hy + 4, "W"); V(sx - 2, hy + 1, hy + 3, "W"); P(sx - 3, hy + 5, "G");
  } else if (hat === "knit") {
    P(sx + lean(0), hy - 4, "H"); H(sx - 1 + lean(0), sx + 1 + lean(0), hy - 3, "h"); H(sx - 3 + lean(0), sx + 3 + lean(0), hy - 2, "h"); H(sx - 3 + lean(0), sx + 3 + lean(0), hy - 1, "h"); H(sx - 3 + lean(0), sx + 4 + lean(0), hy, "H");
  } else if (hat === "pull") {
    // pushed up, sitting on his brow, or down over his eyes
    const at = pose.pushed ? hy - 2 : pose.low ? hy + 3 : hy;
    H(sx - 1, sx + 2, at - 3, "q"); H(sx - 3, sx + 4, at - 2, "q"); H(sx - 3, sx + 4, at - 1, "q"); H(sx - 4, sx + 5, at, "2");
  }
  // the near arm, in front
  thick(sx - 1, sy, Math.round((sx + near[0]) / 2) - 1, Math.round((sy + near[1]) / 2) + 1, who.dark);
  thick(Math.round((sx + near[0]) / 2) - 1, Math.round((sy + near[1]) / 2) + 1, near[0], near[1], who.dark);
  fist(g, near);
  if (pose.finger) { V(near[0] + 1, near[1] - 4, near[1] - 1, "s"); }
  // what the hands hold, each on a strip of its own
  const items = {};
  const item = (id, draw) => { const q = grid(GW, GH); draw(q, ...pen(q)); items[id] = out(q); };
  for (const id of who.items) {
    if (id === "pan") item(id, (q, Pq, Hq, Vq) => {
      const w = who.big ? 9 : 6, h = who.big ? 6 : 4, [x, y] = far;
      if (pose.carry) { Vq(x, y + 2, y + 4, "A"); const top = Math.min(y + 5, GH - 1 - h), x0 = x - (w >> 1); for (let r = 0; r < h; r++) Hq(x0 + (r === h - 1 ? 1 : 0), x0 + w - 1 - (r === h - 1 ? 1 : 0), top + r, r === 0 ? "A" : "a"); Vq(x0 + 1, top + 1, top + h - 2, "w"); }
      else { Hq(x, x + 2, y, "A"); const x0 = Math.min(GW - w, x + 3); for (let r = -1; r < h - 1; r++) Hq(x0 + (r === h - 2 ? 1 : 0), x0 + w - 1 - (r === h - 2 ? 1 : 0), y + r, r === -1 ? "A" : "a"); Vq(x0 + 1, y, y + h - 3, "w"); }
      fist(q, far);
    });
    if (id === "spoon") item(id, (q, Pq) => {
      const [x, y] = (name === "girl" && (pose.carry || pose.flat || pose.n[0] === 7)) || "pushed" in pose ? far : near;
      const [dx, dy] = y < sy - 1 ? [1, -1] : pose.carry || pose.pushed ? [0, 1] : [1, 0];
      for (let k = 1; k <= 4; k++) Pq(x + 1 + dx * k, y + dy * k, "l");
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) Pq(x + 1 + dx * 5 + a, y + dy * 5 + b - (dy < 0 ? 1 : 0), "l");
      fist(q, [x, y]);
    });
    if (id === "lids") item(id, (q, Pq) => {
      // two round lids seen from the front, each with a knob, unequal and dented
      const low = pose.carry || pose.low;
      const lid = ([cx, cy], rows, dent) => {
        const r = rows.length >> 1, x = Math.max(r, Math.min(GW - 1 - r, cx)), y = Math.max(r, Math.min(GH - 1 - r, cy));
        rows.forEach((w, n) => {
          const half = w >> 1, edge = n === 0 || n === rows.length - 1;
          for (let k = -half; k <= half; k++) Pq(x + k, y - r + n, edge || Math.abs(k) === half ? "A" : "a");
        });
        for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) Pq(x - 1 + a, y - 1 + b, "o");
        Pq(x - 1, y - 1, "w");
        Pq(x - r + 2, y - r + 2, "w");
        Pq(x + dent, y + r - 1, "A");
      };
      lid(low ? [far[0] - 3, far[1]] : [far[0] + 4, far[1] + 2], [3, 5, 7, 7, 7, 5, 3], -1);
      fist(q, far);
      lid(low ? [near[0] + 5, near[1]] : [near[0] + 5, near[1]], [3, 7, 7, 9, 9, 9, 7, 7, 3], 1);
      fist(q, near);
    });
    if (id === "jug") item(id, (q, Pq, Hq) => {
      const pour = pose.pour, [x, y] = far;
      if (pour) { // tipped, the lip forward and down
        Hq(x, x + 2, y - 3, "j"); Hq(x - 1, x + 4, y - 2, "j"); Hq(x - 1, x + 5, y - 1, "j"); Hq(x, x + 5, y, "j"); Hq(x + 3, x + 6, y + 1, "J"); Pq(x + 6, y + 2, "J");
        Pq(x - 1, y - 3, "J"); Pq(x - 2, y - 2, "J");
      } else {
        const top = pose.carry ? y : y - 4;
        // a narrow neck under a flared lip, a round belly, a looped handle
        Hq(x, x + 3, top, "J"); Hq(x + 1, x + 2, top + 1, "j"); Hq(x + 1, x + 2, top + 2, "j");
        for (let r = 3; r <= 7; r++) { const o = r === 3 || r === 7 ? 1 : 2; Hq(x + 1 - o, x + 2 + o, top + r, r === 7 ? "J" : "j"); }
        Pq(x - 1, top, "J"); Pq(x - 2, top + 1, "J"); Pq(x - 2, top + 2, "J"); Pq(x - 2, top + 3, "J"); Pq(x, top + 4, "l"); Pq(x, top + 5, "l");
      }
      fist(q, far);
    });
    if (id === "toast") item(id, (q) => { toastInto(q, Math.min(GW - TOAST[0].length, near[0]), near[1] - TOAST.length); });
  }
  return { body: out(g), items };
}
// A slice of toasted bread: a domed top and a narrower foot, a brown crust
// round a pale inside browned in patches; hung by a plain loop of string.
const TOAST = [
  "..111111..",
  ".1yyVyyy1.",
  "1yyyytttt1",
  "1Vyyyytq11",
  ".1yyyyyt1.",
  ".1ytyyyy1.",
  ".1qttyyV1.",
  ".1yyyyyy1.",
  ".22222222.",
];
function toastInto(g, x, y) {
  TOAST.forEach((row, b) => [...row].forEach((c, a) => { if (c !== ".") px(g, x + a, y + b, c); }));
}
const HANGING = ["....22....", "...2..2...", "..2....2..", ...TOAST];

// Snow on a figure: on the crown of the hat, hood or hair only, inside the
// figure's own outline, so that the head keeps its shape.
function snowOn(rows, name) {
  const g = grid(GW + 2, GH + 2), hy = FOLK[name].child ? 10 : 6;
  for (let x = CX - 4; x <= CX + 3; x++) {
    const y = rows.findIndex((r) => r[x] !== ".");
    if (y < 0 || y > hy + 1) continue;
    px(g, x + 1, y + 1, "n"); if (rows[y + 1][x] !== ".") px(g, x + 1, y + 2, "i");
  }
  return out(g);
}

// looks: the plain, the hood, the hot, each also in the wind both ways
const LOOK_KEYS = ["plain", "hood", "hot"];
const WINDS = ["", "B", "F"]; // still, blown back, blown forward
const sheetName = (who, look, wind) => `${who}_${look}${wind}`;
const personArt = {};
for (const who of Object.keys(FOLK)) {
  for (const look of LOOK_KEYS) for (const wind of WINDS) {
    const set = POSES.map((_, i) => drawPerson(who, i, { hood: look === "hood", hot: look === "hot", wind: wind === "B" ? 1 : wind === "F" ? -1 : 0 }));
    const name = sheetName(who, look, wind);
    personArt[name] = { frames: set.map((d) => d.body), pal: WA_PAL };
    if (!wind) personArt[`${name}_snow`] = { frames: set.map((d) => snowOn(d.body, who)), pal: WA_PAL, ring: false };
  }
  const set = POSES.map((_, i) => drawPerson(who, i));
  for (const id of FOLK[who].items) personArt[`${who}_${id}`] = { frames: set.map((d) => d.items[id]), pal: WA_PAL };
}

// ---- the apple tree: 86 x 58, the trunk on column TC, the foot on the last row
const TW = 86, TH = 58, TC = 43, LIMB_ROW = 31;
const seeded = (s) => () => ((s = (s * 48271) % 2147483647) / 2147483647);
function branch(g, pts, w0, w1, ch, shade) {
  const n = pts.length - 1;
  pts.slice(1).forEach(([x1, y1], k) => {
    const [x0, y0] = pts[k], steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
    for (let i = 0; i <= steps; i++) {
      const u = (k + i / steps) / n, w = Math.max(1, Math.round(w0 + (w1 - w0) * u)), x = x0 + ((x1 - x0) * i) / steps, y = y0 + ((y1 - y0) * i) / steps;
      for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) px(g, Math.round(x - (w - 1) / 2 + a), Math.round(y - (w - 1) / 2 + b), a === w - 1 && w > 2 ? shade : ch);
    }
  });
}
function treeRows({ snow = false, frost = false, bend = 0 } = {}) {
  const g = grid(TW, TH), rnd = seeded(77), twig = frost ? "e" : "z";
  const limbs = [
    [[41, 34], [33, 27], [23, 22], [10, 21]], [[40, 34], [36, 24], [28, 14], [20, 8]], [[43, 34], [44, 22], [39, 13], [40, 4]],
    [[45, 34], [50, 24], [58, 17], [62, 7]], [[45, 30], [55, 25], [66, 22], [77, 18]], [[39, 37], [28, 34], [16, 34], [7, 30]],
  ];
  // fine twigs first, the limbs over them
  limbs.forEach((pts, n) => {
    for (let k = 1; k < pts.length; k++) for (let j = 0; j < 7; j++) {
      const u = rnd(), x = pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * u, y = pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * u;
      const side = rnd() < 0.5 ? -1 : 1, len = 4 + rnd() * 6, mx = x + side * len * 0.7 + bend * 2, my = y - len * 0.55 + rnd() * 2;
      const tx = mx + side * (1 + rnd() * 3) + bend * 3, ty = my - 1 - rnd() * 4;
      const low = n === 4 ? LIMB_ROW - 6 : TH;
      line(g, Math.round(x), Math.round(y), Math.round(mx), Math.round(Math.min(low, my)), twig);
      line(g, Math.round(mx), Math.round(Math.min(low, my)), Math.round(tx), Math.round(Math.max(1, ty)), twig);
      line(g, Math.round(mx), Math.round(Math.min(low, my)), Math.round(mx + side * 3 + bend * 2), Math.round(Math.min(low, my + 1)), twig);
    }
  });
  limbs.forEach((pts, n) => branch(g, pts, n === 5 ? 3 : 4, 1, "M", "N"));
  // the trunk, broad and knobbly, its roots spread
  for (let y = 30; y < TH; y++) {
    const u = (y - 30) / (TH - 31), half = y > TH - 4 ? 6 + (y - (TH - 4)) * 2 : 4 + Math.round(u) + (y % 7 === 3 ? 1 : 0), mid = TC + Math.round(Math.sin(y / 6));
    for (let x = mid - half; x <= mid + half; x++) px(g, x, y, x > mid + half - 3 ? "N" : x === mid - half + 2 && y % 3 ? "z" : "M");
  }
  for (const [x, y] of [[40, 40], [41, 40], [45, 47], [45, 48], [42, 52]]) px(g, x, y, "N");
  // the low limb, out to the right, level
  branch(g, [[46, LIMB_ROW + 2], [52, LIMB_ROW], [62, LIMB_ROW + 1], [70, LIMB_ROW], [76, LIMB_ROW]], 4, 3, "M", "N");
  for (const [x, y] of [[53, LIMB_ROW - 2], [66, LIMB_ROW - 1], [34, 26], [27, 14], [56, 19]]) { px(g, x, y, "M"); px(g, x + 1, y, "M"); }
  line(g, 72, LIMB_ROW - 2, 76, LIMB_ROW - 6, twig); line(g, 74, LIMB_ROW - 1, 80, LIMB_ROW - 3, twig);
  if (snow) for (let x = 0; x < TW; x++) for (let y = 1; y < TH - 6; y++) {
    if ((g[y][x] === "M" || g[y][x] === "N") && g[y - 1][x] === ".") { g[y - 1][x] = "n"; if (y > 1) g[y - 2][x] = x % 3 ? "n" : "i"; g[y][x] = "i"; y += 3; }
  }
  return out(g);
}
const TREES = Array.from({ length: 8 }, (_, i) => treeRows({ snow: !!(i & 1), frost: !!(i & 2), bend: i & 4 ? -1 : 0 }));
const treeFrame = (w) => (w.snow ? 1 : 0) + (w.freezing ? 2 : 0) + (w.wind ? 4 : 0);
function youngRows(seed) {
  const g = grid(18, 19), rnd = seeded(seed);
  for (let i = 0; i < 9; i++) {
    const y = 6 + Math.floor(rnd() * 6), side = i % 2 ? 1 : -1, x = 9 + side * (3 + Math.floor(rnd() * 5));
    line(g, 9, y + 2, x, y - 2, "z"); line(g, x, y - 2, x + side, y - 5, "z");
  }
  branch(g, [[9, 18], [9, 11], [8, 5], [9, 1]], 2, 1, "M", "N");
  return out(g);
}
// the robin, a ball with a beak: sitting, its head down to look, wings up
const ROBIN = [
  ["...RRR...", "..RRRkR..", ".RRRffyy.", "RRRfffR..", "RRRfffR..", ".RRffRR..", "...o.o..."],
  [".........", "..RRRR...", ".RRRRRR..", "RRRfffkR.", "RRRffffyy", ".RRffRR..", "...o.o..."],
  ["..R......", "..RRRRk..", ".RRRffyy.", "RRRfffR..", "RRRfffR..", ".RRffRR..", "..o...o.."],
];
const MARKS = [["O...O...O", ".O..O..O.", "..O.O.O..", "........."], [".........", "O...O...O", ".O..O..O.", "..O.O.O.."]];
const NOTE = ["..yy.", "..y.y", "..y..", "yyy..", "yyy.."];
const ART = {
  ...personArt,
  tree: { frames: TREES, pal: WA_PAL, ring: false },
  young: { frames: [youngRows(9), youngRows(23)], pal: WA_PAL, ring: false },
  toast: { frames: [HANGING], pal: WA_PAL, ring: false },
  jug: { frames: [["..JJJ...", "...j.JJ.", "...j...J", "..jjj..J", ".jljjjJ.", "jjljjjj.", "jjjjjjj.", ".JJJJJ.."]], pal: WA_PAL },
  pan: { frames: [["AAAAAA.....", "awaaaaAAAAA", "awaaaa.....", ".aaaa......"]], pal: WA_PAL },
  robin: { frames: ROBIN, pal: WA_PAL },
  mark: { frames: MARKS, pal: WA_PAL, ring: false, scale: 3 },
  note: { frames: [NOTE], pal: WA_PAL },
};
const sprites = lazyArt(ART);

// ---- pure story choices
const WA_PARTS = { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } };
// what a part of the day plays, in order
function sceneOf(ctx) {
  if (smallHours(ctx)) return ["robin"];
  if (ctx.phase === "night") return ["sing", "toast", "noise"];
  if (ctx.phase === "dusk") return ctx.lastPhase === "dusk" ? ["arrive", "sing", "toast", "noise"] : ["arrive"];
  return [];
}
// the sequence due now: st.key the part of the day counted, st.k how many it has had
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx), key = smallHours(ctx) ? "small" : ctx.phase, k = st && st.key === key ? st.k || 0 : 0;
  let scene = list[0] || null;
  if (ctx.phase === "night" && list.length > 1) scene = k === 0 ? "sing" : k % 2 ? "toast" : "noise"; // the first, then two in turn
  else if (list.length > 1) scene = k === 0 ? "arrive" : list[1 + ((k - 1) % 3)];
  return { scene, key, k };
}
function weatherOf(ctx) {
  const wind = windOf(ctx), storm = ctx.family === "storm" || ctx.family === "exceptional";
  const rain = ctx.family === "rain" || storm, hot = typeof ctx.temperature === "number" && ctx.temperature >= 25;
  return {
    storm, rain, wind: wind >= 2, snow: ctx.family === "snow", fog: ctx.family === "fog", freezing: ctx.band === "freezing",
    hot: hot && !rain, look: rain ? "hood" : hot ? "hot" : "plain",
  };
}
// How many slices hang: none in the small hours and in arrive, else what the
// date's record holds, three at most.
const toastsShown = (scene, hung) => (scene === "robin" || scene === "arrive" ? 0 : Math.min(3, hung || 0));
// Where everything stands, in px from the box's left: full (a card of 260 or
// more) or cut (180 to 260: the tree cut off at the edge, three people).
function layoutOf(width) {
  if (width >= 260) {
    const tx = 96;
    return {
      cut: false, w: 236, tx, names: ["woman", "old", "girl", "father", "boy"],
      spots: { woman: [tx - 74, 1], old: [tx - 30, 1], girl: [tx + 34, 1], father: [tx + 76, -1], boy: [tx + 114, -1] },
      jug: tx - 50, palm: tx - 22, pour: tx - 36, pourDir: 1, roots: tx - 11, limbEnd: tx + 64,
    };
  }
  if (width >= 180) {
    const tx = 16;
    return {
      cut: true, w: 172, tx, names: ["old", "girl", "father"],
      spots: { girl: [tx + 52, 1], father: [tx + 88, -1], old: [tx + 126, -1] },
      jug: tx + 108, palm: tx + 30, pour: tx + 28, pourDir: -1, roots: tx + 5, limbEnd: tx + 64,
    };
  }
  return null;
}
const slotX = (L, i) => L.tx + 18 + i * 21; // where the i-th slice hangs

// ---- the stage: the decoration and the people in it
const BOX_H = 118, GROUND = BOX_H - 2, SW = (GW + 2) * 2, SH = (GH + 2) * 2, FOOT = (GH + 1) * 2, AX = (CX + 1) * 2 + 1;
const LIMB_Y = GROUND - 50; // the underside of the low limb
function cardFor(run, keep) {
  const all = DECOR.forDecor(run.owner).filter((c) => c.width >= 180 && c.room >= 86), kept = all.find((c) => c.el === keep);
  if (kept) return kept;
  const wide = all.filter((c) => c.width >= 260), list = wide.length ? wide : all;
  if (!list.length) return null;
  const up = upperCards(list, 180);
  return blankFirst((up.length ? up : list).slice().sort((a, b) => (b.free || 0) - (a.free || 0)), { w: wide.length ? 236 : 172, up: BOX_H })[0] || null;
}
const imgOf = (sp, key) => `<div data-k="${key}" style="position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px;overflow:hidden;transition:opacity .35s"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIXEL_IMG};left:0;top:0"></div>`;
// a small flat cap of snow with a blue-grey edge, lying on the father's hat
const clumps = (cls, x, y) => `<div data-k="${cls}" style="position:absolute;z-index:8;left:${Math.round(x - 7)}px;top:${Math.round(y)}px;width:14px;height:5px;border-radius:50% 50% 30% 30%/80% 80% 30% 30%;background:#fff;box-shadow:0 0 0 1px #7f93bb"></div>`;
const hatLoad = () => clumps("lump", AX, 9); // it stays on his hat, wherever he goes, until it slides off
const bit = (cls, x, y, w, h, css) => `<div data-k="${cls}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${w}px;height:${h}px;${css}"></div>`;

function stageOf(run) {
  return run.wa || (run.wa = { card: null, deco: null, L: null, P: {}, toasts: 0, jug: false, pan: null, robin: null, sway: false, lump: false, scene: null });
}
const boxOf = (W) => (W.deco ? firstBox(W.deco) : null);
// (set as the box is drawn: the first draw is made before run.decorate returns)
const inner = (W) => (W.root && W.root.isConnected ? W.root : null);
const find = (W, key) => { const el = inner(W); return el && el.querySelector(`[data-k="${key}"]`); };
// put one person on screen as its state says
function show(run, W, name) {
  const s = W.P[name], el = find(W, name);
  if (!s || !el) return;
  const S = sprites(), w = weatherOf(run.ctx()), dir = s.dir, left = s.x - (dir > 0 ? AX : SW - AX);
  el.style.transform = `translate(${Math.round(left)}px,${Math.round(GROUND - FOOT - s.lift)}px)`;
  el.style.opacity = String(s.op);
  el.style.zIndex = String(s.z);
  el.firstChild.style.transform = dir < 0 ? "scaleX(-1)" : "";
  el.dataset.f = s.f;
  el.dataset.items = [...s.items].join(" ");
  const sheet = S[sheetName(name, w.look, w.wind ? (dir > 0 ? "B" : "F") : "")];
  const set = (key, sp) => {
    const q = el.querySelector(`[data-k="${key}"] img`);
    if (!q) return;
    if (q.getAttribute("src") !== sp.url) q.src = sp.url;
    q.style.transform = `translateX(${-s.f * SW}px)`;
  };
  set("body", sheet);
  for (const id of FOLK[name].items) {
    set(id, S[`${name}_${id}`]);
    const q = el.querySelector(`[data-k="${id}"]`);
    if (q) q.style.opacity = s.items.has(id) ? "1" : "0";
  }
  if (w.snow) set("snow", S[`${sheetName(name, w.look, "")}_snow`]);
}
const showAll = (run, W) => Object.keys(W.P).forEach((n) => show(run, W, n));
// the slices on the limb, the jug and the pan in the grass
function showThings(W) {
  for (let i = 0; i < 3; i++) { const el = find(W, `toast${i}`); if (el) el.style.opacity = i < W.toasts ? "1" : "0"; }
  const jug = find(W, "jug");
  if (jug) jug.style.opacity = W.jug ? "1" : "0";
  const pan = find(W, "pan");
  if (pan) { pan.style.opacity = W.pan != null ? "1" : "0"; if (W.pan != null) pan.style.left = `${Math.round(W.pan - 13)}px`; }
}
function drawStage(run, box) {
  const W = run.wa, L = W.L, S = sprites(), ctx = run.ctx(), w = weatherOf(ctx), tx = L.tx;
  const k = Math.max(0.72, Math.min(1, ((box.card.room || BOX_H) - 2) / BOX_H));
  const cut = L.cut ? TC * 2 - tx : 0, edge = L.cut ? Math.round(box.card.left - box.x) : 0, tree = S.tree, tf = treeFrame(w);
  const fog = w.fog ? "-webkit-mask-image:linear-gradient(transparent 0 34%,#000 66%);mask-image:linear-gradient(transparent 0 34%,#000 66%);" : "";
  let html = bit("grass", L.cut ? 0 : 6, GROUND - 3, L.w - 12, 4, `z-index:3;border-radius:2px;background:repeating-linear-gradient(90deg,${w.snow ? "#eef3fb 0 9px,#c9d6ea 9px 12px" : "#d3d8b4 0 5px,#a9b385 5px 7px,#e2e5c8 7px 11px,#9aa57a 11px 13px"})`);
  for (let x = 8; x < L.w - 20; x += 23) html += bit("tuft", x + (x % 3) * 3, GROUND - 7, 2, 5, `z-index:3;background:${w.snow ? "#dbe4f2" : "#c4cb9e"};transform:skewX(${w.wind ? 25 : x % 2 ? 12 : -12}deg)`);
  // the tree
  html += `<div data-k="tree" style="position:absolute;z-index:1;left:${tx - TC * 2 + cut}px;top:${GROUND - tree.h}px;width:${tree.w - cut}px;height:${tree.h}px;overflow:hidden;transform-origin:${TC * 2 - cut}px 100%;${fog}"><img alt="" src="${tree.url}" width="${tree.w * tree.n}" height="${tree.h}" style="${PIXEL_IMG};left:${-tf * tree.w - cut}px;top:0"></div>`;
  // slices on the low limb
  for (let i = 0; i < 3; i++) html += `<div data-k="toast${i}" style="position:absolute;z-index:2;left:${slotX(L, i) - S.toast.w / 2}px;top:${LIMB_Y - 3}px;width:${S.toast.w}px;height:${S.toast.h}px;transform-origin:50% 0;transition:opacity .3s">${imgHtml(S.toast)}</div>`;
  html += `<div data-k="jug" style="position:absolute;z-index:4;left:${L.jug - 8}px;top:${GROUND - S.jug.h + 1}px;transition:opacity .35s;width:${S.jug.w}px;height:${S.jug.h}px">${imgHtml(S.jug)}</div>`;
  html += `<div data-k="pan" style="position:absolute;z-index:6;left:0;top:${GROUND - S.pan.h + 1}px;transition:opacity .35s;width:${S.pan.w}px;height:${S.pan.h}px">${imgHtml(S.pan)}</div>`;
  for (const name of L.names) {
    const items = FOLK[name].items.map((id) => imgOf(S[`${name}_${id}`], id)).join("");
    const snow = w.snow ? imgOf(S[`${sheetName(name, w.look, "")}_snow`], "snow") : "";
    html += `<div data-k="${name}" data-p="${name}" style="position:absolute;left:0;top:0;width:${SW}px;height:${SH}px;opacity:0;transition:opacity .45s"><div style="position:absolute;inset:0;transform-origin:50% 100%">${imgOf(S[sheetName(name, w.look, "")], "body")}${items}${snow}${W.lump && name === "father" ? hatLoad() : ""}</div></div>`;
  }
  if (W.robin) html += `<div data-k="robin" data-f="${W.robin.f}" style="position:absolute;z-index:7;left:0;top:0;width:${S.robin.w}px;height:${S.robin.h}px;transform:${robinAt(W.robin)};transition:opacity .4s">${frameHtml(S.robin, W.robin.f, 0, 0, { flip: W.robin.dir < 0 })}</div>`;
  // two young trees on the card's edge, clear of the scene
  if (box.card.width >= 420) {
    const lo = box.card.left - box.x, hi = lo + box.card.width, sp = S.young;
    const free = [lo + 10, lo + 56, hi - 50, hi - 96].filter((x) => x + sp.w * k < -4 || x > L.w * k + 4);
    const two = free.length > 2 ? [free[0], free[free.length - 1]] : free.slice(0, 2);
    two.forEach((x, i) => { html += `<div data-k="young" style="position:absolute;left:${Math.round(x / k)}px;top:${GROUND - sp.h + 1}px;width:${sp.w}px;height:${sp.h}px;${w.fog ? "filter:grayscale(1) brightness(1.15);opacity:.55;" : ""}">${frameHtml(sp, i)}</div>`; });
  }
  box.el.innerHTML = `<div data-k="in" data-cut="${L.cut ? 1 : 0}" style="position:absolute;left:${edge}px;bottom:0;width:${L.w}px;height:${BOX_H}px;transform-origin:0 100%;transform:scale(${k})">${html}</div>`;
  W.root = box.el.firstChild;
  showAll(run, W);
  showThings(W);
  const el = find(W, "tree");
  if (w.storm) run.fx(el, [{ transform: "rotate(-2.8deg)" }, { transform: "rotate(-.2deg)" }], { duration: 1100, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
  // (a turn to the right of the clock takes the foot of a slice to the left)
  if (w.wind) for (let i = 0; i < 3; i++) run.fx(find(W, `toast${i}`), [{ transform: `rotate(${w.storm ? -4 : 4}deg)` }, { transform: `rotate(${w.storm ? 40 : 18}deg)` }], { duration: 560 + i * 70, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
}
const robinAt = (r) => `translate(${Math.round(r.x - 10)}px,${Math.round(r.y - 17)}px)`;
function makeStage(run, W) {
  if (W.deco && boxOf(W)) return true;
  const card = cardFor(run, W.card);
  if (!card) return false;
  W.card = card.el;
  W.L = layoutOf(card.width);
  const k = Math.max(0.72, Math.min(1, ((card.room || BOX_H) - 2) / BOX_H));
  W.deco = run.decorate({
    id: "wassail", zone: "centre-top", at: W.L.cut ? 0 : 0.5, inset: W.L.cut ? 0 : 3, w: Math.ceil(W.L.w * k), h: Math.ceil(BOX_H * k), sink: 2, reach: { t: 0, l: 8, r: 8 },
    pick: (cards) => { const c = cards.find((x) => x.el === W.card) || cardFor(run, W.card); if (!c || c.width < (W.L.cut ? 180 : 260)) return []; W.card = c.el; return [c]; },
    draw: (box) => drawStage(run, box),
    grow: (box) => fadeIn(box, 900),
    leave: (group) => fadeOut(group, 2000),
  });
  return !!boxOf(W);
}
const person = (W, name, o) => (W.P[name] = { x: 0, lift: 0, f: F.STAND, dir: 1, z: 5, op: 1, items: new Set(), ...o });

// ---- moves
// fn(u) from 0 to 1 over ms; throws STOP once the window has ended
async function tween(run, ms, fn) {
  const t0 = performance.now();
  for (;;) {
    const u = Math.min(1, (performance.now() - t0) / Math.max(1, ms));
    fn(u);
    if (u >= 1) return true;
    await $(run.sleep(45));
  }
}
const wait = (run, ms) => $(run.sleep(ms));
function set(run, W, name, o) {
  const s = W.P[name];
  if (!s) return;
  Object.assign(s, o);
  show(run, W, name);
}
const setAll = (run, W, f, names = W.L.names) => names.forEach((n) => set(run, W, n, { f }));
// walk one to x (steps: the frames of a round; ms: how long)
async function walk(run, W, name, x, o = {}) {
  const s = W.P[name];
  if (!s) return;
  const x0 = s.x, dist = Math.abs(x - x0), ms = o.ms || (dist / (o.speed || 42)) * 1000, steps = o.steps || [0, 1, 2, 3];
  if (dist < 1) return;
  s.dir = x > x0 ? 1 : -1;
  await tween(run, ms, (u) => { s.x = x0 + (x - x0) * u; s.f = steps[Math.floor((dist * u) / 7) % steps.length]; show(run, W, name); });
}
// the things a person holds in a scene that stands
const holds = (name, scene) => new Set(name === "old" ? (scene === "noise" ? ["jug"] : []) : FOLK[name].items.filter((i) => i !== "toast"));
const home = (W, name, f) => ({ x: W.L.spots[name][0], dir: W.L.spots[name][1], f: f != null ? f : F.STAND, lift: 0, z: 5, op: 1 });
// everybody at their places, as the date left them
function atHome(run, W, scene) {
  for (const name of W.L.names) person(W, name, { ...home(W, name), items: holds(name, scene) });
  W.jug = scene !== "noise";
  W.pan = null;
  showAll(run, W);
  showThings(W);
}
// In file from the card's left end: fade in standing on it, one behind the
// other, and walk to their places; who goes past the trunk passes behind it.
async function comeIn(run, W) {
  const box = boxOf(W), L = W.L;
  if (!box) return;
  const k = box.el.firstChild.getBoundingClientRect().width / L.w || 1;
  const end = L.cut ? 20 : (box.card.left - box.x) / k + 20; // cut: the box starts at the edge
  const order = L.cut ? ["father", "girl", "old"] : ["boy", "father", "girl", "old", "woman"];
  W.jug = false;
  W.pan = null;
  showThings(W);
  for (const name of order) person(W, name, { ...home(W, name, F.HANG), x: end, dir: 1, op: 0, z: 0, items: new Set(name === "old" ? ["jug"] : FOLK[name].items.filter((i) => i !== "toast")) });
  showAll(run, W);
  const far = Math.max(...order.map((n, i) => Math.abs(L.spots[n][0] - end) + i * 32));
  const speed = Math.max(40, far / 9);
  await Promise.all(order.map(async (name, i) => {
    await wait(run, (i * 32 * 1000) / speed);
    set(run, W, name, { op: 1 });
    await wait(run, 250);
    await walk(run, W, name, name === "old" ? L.palm : L.spots[name][0], { speed });
    set(run, W, name, { dir: name === "old" ? (L.cut ? -1 : 1) : L.spots[name][1], f: F.HANG, z: 5 });
  }));
}

// ---- noise and its marks
function fx(run, W, html, kf, ms, o = {}) {
  const host = inner(W);
  if (!host) return;
  host.insertAdjacentHTML("beforeend", html);
  const el = host.lastElementChild;
  run.fx(el, kf, { duration: ms, fill: "both", ...o }).finished.then(() => el.remove(), () => el.remove());
}
// a sound mark over a person's pan, rain jumping off it
function clang(run, W, name, i) {
  const s = W.P[name], host = inner(W);
  if (!s || !host) return;
  const w = weatherOf(run.ctx()), x = s.x + s.dir * 20, y = GROUND - (FOLK[name].child ? 30 : 36) - s.lift;
  rise(run, host, sprites().mark, x + ((i % 3) - 1) * 9, y - (i % 2) * 10, { frame: i % 2, up: 22, ms: 1100, dx: w.wind ? -46 : ((i % 3) - 1) * 8, cls: "wa-mark" });
  if (w.rain && name in DRIP) {
    // one drop off the metal, forward of the face and under the chin; it falls and fades
    const out = DRIP[name], dx = s.x + s.dir * (out.x + (i % 3) * 3), dy = GROUND - out.y - (i % 2) * 3 - s.lift, to = w.wind ? -10 : s.dir * 4;
    fx(run, W, bit("drop", dx - 3, dy - 5, 6, 9, "z-index:8;border-radius:50%/65% 65% 35% 35%;background:#bfe0ff;box-shadow:0 0 0 1px #3f6fb8"),
      [{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${to * 0.4}px,-3px)`, opacity: 1, offset: 0.2 }, { transform: `translate(${to}px,${GROUND - dy - 4 - s.lift}px)`, opacity: 0 }], 620, { delay: (i % 3) * 60, easing: "ease-in" });
  }
}
const DRIP = { woman: { x: 19, y: 11 }, father: { x: 17, y: 9 }, boy: { x: 20, y: 10 } }; // who holds metal: where the drop leaves it
function breathe(run, W, names) {
  if (!weatherOf(run.ctx()).freezing) return;
  for (const name of names) {
    const s = W.P[name];
    if (!s || s.op < 1) continue;
    const x = s.x + s.dir * 14, y = GROUND - (FOLK[name].child ? 19 : 27) - s.lift;
    fx(run, W, bit("breath", x - 5, y - 3, 10, 6, "z-index:8;border-radius:50%;background:#f4f8ff;box-shadow:0 0 0 1.5px #8fa2c2"), [{ transform: "translate(0,0) scale(.5)", opacity: 0.95 }, { transform: `translate(${weatherOf(run.ctx()).wind ? -16 : s.dir * 10}px,-9px) scale(1.15)`, opacity: 0 }], 1100);
  }
}
// hands down and up, out of step, for ms; o.late(name) → ms before it starts
async function bang(run, W, names, ms, o = {}) {
  const t0 = performance.now();
  let n = 0;
  for (;;) {
    const t = performance.now() - t0;
    if (t >= ms) return;
    names.forEach((name, i) => {
      if (o.late && t < o.late(name)) return;
      const up = (n + i) % 2 === 0, shut = name === "boy" || (W.L.cut && name === "girl" && o.shut);
      if (name === "old") set(run, W, name, { f: W.L.cut ? (up ? F.DRUMA : F.DRUMB) : F.LAUGH });
      else set(run, W, name, { f: up ? (shut ? F.SHUTUP : F.UP) : shut ? F.SHUTHIT : F.HIT });
      if (!up && name !== "old") clang(run, W, name, n + i);
    });
    if (n % 5 === 0) breathe(run, W, names);
    n += 1;
    await wait(run, 240);
  }
}

// ---- the scenes
// the old man sets the jug down where it lies, or takes it up there
async function jugDown(run, W) {
  if (!W.P.old.items.has("jug")) return;
  await walk(run, W, "old", W.L.jug, { speed: 40 });
  set(run, W, "old", { items: new Set() });
  W.jug = true;
  showThings(W);
  await wait(run, 500);
}
async function jugUp(run, W) {
  if (W.P.old.items.has("jug")) return;
  await walk(run, W, "old", W.L.jug, { speed: 40 });
  set(run, W, "old", { items: new Set(["jug"]), f: F.STAND });
  W.jug = false;
  showThings(W);
  await wait(run, 400);
}
async function arrive(run, W) {
  const L = W.L, others = L.names.filter((n) => n !== "old");
  if (!W.P.old || W.P.old.op < 1) await comeIn(run, W);
  else atHome(run, W, "arrive");
  // the jug goes down in the grass, and the empty hand lies on the trunk
  await jugDown(run, W);
  await walk(run, W, "old", L.palm, { speed: 30 });
  set(run, W, "old", { dir: L.cut ? -1 : 1, f: F.REACH });
  for (const n of others) set(run, W, n, { dir: L.spots[n][1], f: F.HANG });
  for (let i = 0; i < 2; i += 1) {
    await wait(run, 2200);
    set(run, W, "boy", { f: F.PUSH });
    if (W.L.cut) set(run, W, "girl", { f: F.LOOK });
    breathe(run, W, L.names);
    await wait(run, 2400);
    set(run, W, "boy", { f: F.HANG }); // and down it falls again
  }
  await wait(run, 1500);
  await walk(run, W, "old", L.spots.old[0], { speed: 24 });
  set(run, W, "old", home(W, "old", F.HANG));
  await wait(run, 1500);
}
async function ready(run, W, scene) {
  if (!Object.keys(W.P).length) {
    if (W.here) atHome(run, W, scene);
    else {
      await comeIn(run, W);
      await jugDown(run, W);
      await walk(run, W, "old", W.L.spots.old[0], { speed: 40 });
      for (const n of W.L.names) set(run, W, n, { ...home(W, n), items: holds(n, scene) });
    }
  } else {
    // whoever still holds the jug sets it down before the song
    if (scene === "sing") { await jugDown(run, W); await walk(run, W, "old", W.L.spots.old[0], { speed: 40 }); }
    for (const n of W.L.names) set(run, W, n, { ...home(W, n), items: holds(n, scene) });
  }
  W.jug = !W.P.old.items.has("jug");
  W.pan = null;
  showThings(W);
}
function slideOff(run, W) {
  const el = find(W, "lump");
  if (!el) { W.lump = false; return; }
  run.fx(el, [{ transform: "translate(0,0)", opacity: 1 }, { transform: "translate(-9px,3px)", opacity: 1, offset: 0.35 }, { transform: "translate(-13px,22px)", opacity: 0 }], { duration: 1200, easing: "ease-in", fill: "forwards" })
    .finished.then(() => { W.lump = false; el.remove(); }, () => {});
}
async function sing(run, W) {
  const L = W.L, all = L.names, band = all.filter((n) => n !== "old"), w = weatherOf(run.ctx());
  const near = (k) => all.forEach((n) => set(run, W, n, { x: L.tx + (L.spots[n][0] - L.tx) * k }));
  if (w.storm) near(0.88);
  await wait(run, 1200);
  // 1. the finger: quiet
  set(run, W, "old", { f: F.FINGER });
  setAll(run, W, F.LOOK, band);
  breathe(run, W, all);
  await wait(run, 3600);
  // 2. all sing up into the branches
  setAll(run, W, F.SING, band);
  for (let i = 0; i < 9; i += 1) {
    all.forEach((n, j) => {
      const s = W.P[n], host = inner(W);
      if (host && (i + j) % 2 === 0) rise(run, host, sprites().note, s.x + s.dir * 12, GROUND - (FOLK[n].child ? 28 : 38), { up: 56, ms: 2200, dx: w.wind ? -40 : (j % 2 ? -10 : 10), cls: "wa-note" });
    });
    if (i % 2 === 0) breathe(run, W, all);
    if (i % 3 === 2) set(run, W, "old", { f: F.SING });
    else set(run, W, "old", { f: F.FINGER });
    await wait(run, 800);
  }
  // 3. the hand comes down: all at once
  set(run, W, "old", { f: F.REACH });
  if (w.snow && W.P.father && !W.lump) {
    // the first bang shakes a little load down on the father's hat
    const x = W.P.father.x;
    fx(run, W, clumps("load", x, GROUND - 90), [{ transform: "translateY(0)" }, { transform: "translateY(49px)" }], 900, { easing: "ease-in" });
    run.later(890, () => { W.lump = true; const el = find(W, "father"); if (el) el.firstChild.insertAdjacentHTML("beforeend", hatLoad()); });
    run.later(10000, () => slideOff(run, W));
  }
  await bang(run, W, all, 6000, { shut: true });
  // 4. the hand goes up: all stop, but one goes on
  const last = L.cut ? "girl" : "boy";
  set(run, W, "old", { f: F.FINGER });
  setAll(run, W, F.STAND, band.filter((n) => n !== last));
  await bang(run, W, [last], 3400, { shut: true });
  set(run, W, last, { f: F.ONE });
  await wait(run, 1600);
  set(run, W, last, { f: F.HANG });
  await wait(run, 700);
  // 5. they laugh, then once more, with him leading
  for (let i = 0; i < 7; i += 1) {
    all.forEach((n, j) => set(run, W, n, { f: F.LAUGH, lift: (i + j) % 2 ? 2 : 0 }));
    await wait(run, 340);
  }
  all.forEach((n) => set(run, W, n, { lift: 0 }));
  await bang(run, W, all, 3200, { late: (n) => (n === last ? 0 : 900), shut: true });
  setAll(run, W, F.STAND);
  await wait(run, 700);
}
async function robinFlies(run, W, x, y) {
  const S = sprites(), host = inner(W);
  if (!host) return;
  W.robin = { x: x + 40, y: y - 24, f: 2, dir: -1 };
  host.insertAdjacentHTML("beforeend", `<div data-k="robin" data-f="2" style="position:absolute;z-index:7;left:0;top:0;width:${S.robin.w}px;height:${S.robin.h}px;transform:${robinAt(W.robin)};opacity:0;transition:opacity .4s">${frameHtml(S.robin, 2, 0, 0, { flip: true })}</div>`);
  await wait(run, 30);
  if (find(W, "robin")) find(W, "robin").style.opacity = "1";
  await tween(run, 1100, (u) => moveRobin(W, { x: x + 40 * (1 - u), y: y - 24 * (1 - u) * (1 - u), f: Math.floor(u * 8) % 2 ? 0 : 2 }));
  moveRobin(W, { x, y, f: 0 });
}
function moveRobin(W, o) {
  if (!W.robin) return;
  Object.assign(W.robin, o);
  const el = find(W, "robin");
  if (!el) return;
  el.style.transform = robinAt(W.robin);
  el.dataset.f = W.robin.f;
  setFrame(el, sprites().robin, W.robin.f);
  el.firstChild.firstChild.style.transform = W.robin.dir < 0 ? "scaleX(-1)" : "";
}
async function toast(run, W, D) {
  const L = W.L, w = weatherOf(run.ctx()), hung = D.st.toasts || 0, slot = Math.min(2, hung), has = hung < 3;
  W.toasts = Math.min(3, hung);
  showThings(W);
  const tx = slotX(L, slot), fx0 = tx + 37, gx = tx + 20;
  if (has) set(run, W, "girl", { items: new Set(["spoon", "toast"]), f: F.FLAT });
  // 1. she comes with the toast on her flat hand, and the father puts his pan down
  const gather = walk(run, W, "father", fx0, { speed: 34 }).then(() => {
    set(run, W, "father", { dir: -1, items: new Set() });
    W.pan = fx0 + (L.cut ? 16 : 18);
    showThings(W);
  });
  gather.catch(() => {}); // awaited below; a window ending during her walk leaves no error behind
  await walk(run, W, "girl", gx, { speed: 22, steps: has ? [F.FLAT] : [0, 1, 2, 3] });
  set(run, W, "girl", { dir: -1, f: has ? F.FLAT : F.LOOK, z: 6 });
  await gather;
  if (has) {
    fx(run, W, bit("drip", gx - 24, GROUND - 10, 3, 5, "z-index:8;border-radius:50%;background:#f6da70;box-shadow:0 0 0 1px #9a7420"), [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(6px)", opacity: 1, offset: 0.85 }, { transform: "translateY(7px)", opacity: 0 }], 900, { easing: "ease-in" });
    await wait(run, 1300);
  } else await wait(run, 600);
  set(run, W, "father", { f: F.LIFT });
  await wait(run, 500);
  await tween(run, 1300, (u) => { set(run, W, "girl", { lift: 17 * u }); set(run, W, "father", { f: F.LIFT }); });
  set(run, W, "girl", { f: has ? F.HIGH : F.HIGH });
  await wait(run, 1000);
  // 2. on the limb by its string; she lets go very slowly
  if (has) {
    W.toasts = slot + 1;
    diaryMark(D, "toasts", hung + 1);
    set(run, W, "girl", { items: new Set(["spoon"]) });
    showThings(W);
  }
  await wait(run, 1800);
  set(run, W, "girl", { f: F.REACH });
  await wait(run, 1200);
  set(run, W, "girl", { f: F.STAND });
  const t = find(W, `toast${has ? slot : 2}`);
  if (t && !w.wind) run.fx(t, has ? [{ transform: "scaleX(1)" }, { transform: "scaleX(.15)" }, { transform: "scaleX(-1)" }, { transform: "scaleX(-.15)" }, { transform: "scaleX(1)" }] : [{ transform: "rotate(16deg)" }, { transform: "rotate(-8deg)" }, { transform: "rotate(0deg)" }], { duration: 1700, easing: "ease-in-out" });
  await wait(run, 1600);
  await tween(run, 900, (u) => set(run, W, "girl", { lift: 17 * (1 - u) }));
  set(run, W, "father", { f: F.STAND, items: holds("father") });
  W.pan = null;
  showThings(W);
  // where the tree is cut off they make room for the old man first
  if (L.cut) await Promise.all([walk(run, W, "father", L.spots.father[0], { speed: 40 }), walk(run, W, "girl", L.spots.girl[0], { speed: 30 })]);
  // 3. cider on the roots, and the last drop
  await jugUp(run, W);
  await walk(run, W, "old", L.pour, { speed: 26 });
  set(run, W, "old", { dir: L.pourDir, f: F.POUR });
  const lip = L.pour + L.pourDir * 25, from = GROUND - 19;
  const stream = () => {
    for (let i = 0; i < 4; i += 1) {
      const dx = L.roots - lip;
      fx(run, W, bit("cider", lip - 2, from - 2, 4, 6, "z-index:8;border-radius:40%;background:#f6da70;box-shadow:0 0 0 1px #b98d22"),
        [{ transform: "translate(0,0)" }, { transform: `translate(${dx * 0.55}px,6px)`, offset: 0.4 }, { transform: `translate(${dx}px,${GROUND - from - 2}px)` }], 520, { delay: i * 130 });
    }
  };
  await wait(run, 500);
  fx(run, W, bit("pool", L.roots - 9, GROUND - 3, 18, 3, "z-index:4;border-radius:50%;background:#f0cf62"), [{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], 6000);
  for (let i = 0; i < 8; i += 1) { stream(); await wait(run, 500); }
  await wait(run, 500);
  for (let i = 0; i < 4; i += 1) { set(run, W, "old", { f: i % 2 ? F.POUR : F.TAP }); await wait(run, 280); }
  fx(run, W, bit("lastdrop", lip - 2, from - 2, 4, 6, "z-index:8;border-radius:40%;background:#f6da70;box-shadow:0 0 0 1px #b98d22"), [{ transform: "translate(0,0)" }, { transform: `translate(${L.roots - lip}px,${GROUND - from - 2}px)` }], 620, { easing: "ease-in" });
  await wait(run, 900);
  set(run, W, "old", { f: F.STAND });
  // 4. all look up; the robin comes to the far end of the limb
  const all = L.names;
  await walk(run, W, "old", L.spots.old[0], { speed: 32 });
  set(run, W, "old", { dir: L.spots.old[1] });
  await Promise.all([walk(run, W, "father", L.spots.father[0], { speed: 40 }), walk(run, W, "girl", L.spots.girl[0], { speed: 30 })]);
  for (const n of all) set(run, W, n, { dir: n === "girl" ? -1 : L.spots[n][1], f: F.LOOK, z: 5 });
  await robinFlies(run, W, L.limbEnd, LIMB_Y - 4);
  moveRobin(W, { dir: -1 });
  await wait(run, 4200);
}
// once round the tree: along the front to the right, back behind the trunk
async function noise(run, W) {
  const L = W.L;
  if (W.robin) W.robin = null;
  if (find(W, "robin")) find(W, "robin").remove();
  W.jug = false;
  showThings(W);
  set(run, W, "old", { items: new Set(["jug"]), f: F.DRUMA });
  if (L.cut) {
    await bang(run, W, L.names, 14000);
    setAll(run, W, F.STAND);
    return;
  }
  const order = ["woman", "boy", "girl", "father", "old"], gap = 44;
  const lx = L.spots.woman[0], rx = L.spots.boy[0], len = rx - lx, round = 2 * len;
  const at = (u) => { const v = ((u % round) + round) % round; return v < len ? { x: lx + v, dir: 1, z: 6 } : { x: rx - (v - len), dir: -1, z: 0 }; };
  const u0 = order.map((_, i) => (order.length - 1 - i) * gap);
  await Promise.all(order.map((n, i) => walk(run, W, n, at(u0[i]).x, { ms: 2000 }).then(() => set(run, W, n, { dir: 1, z: 6 }))));
  let beat = -1;
  await tween(run, (round / 30) * 1000, (u) => {
    const d = u * round, b = Math.floor(d / 8);
    order.forEach((n, i) => {
      const p = at(u0[i] + d), up = (b + i) % 2 === 0;
      set(run, W, n, { x: p.x, dir: p.dir, z: p.z, lift: p.z ? 0 : 3, f: n === "old" ? (b % 2 ? F.DRUMB : F.DRUMA) : up ? F.WALKUP : F.WALKHIT });
      if (b !== beat && !up && n !== "old") clang(run, W, n, b + i);
    });
    if (b !== beat && b % 6 === 0) breathe(run, W, order);
    beat = b;
  });
  await Promise.all(order.map((n) => walk(run, W, n, L.spots[n][0], { speed: 50 }).then(() => set(run, W, n, { ...home(W, n), f: F.STAND }))));
  await bang(run, W, order.filter((n) => n !== "old"), 1500);
  setAll(run, W, F.STAND);
}
async function robinAlone(run, W) {
  const L = W.L, x = L.cut ? L.limbEnd - 8 : L.limbEnd - 12, near = weatherOf(run.ctx()).rain;
  const px0 = near ? L.tx + 16 : x;
  if (!W.robin) await robinFlies(run, W, px0, LIMB_Y - 4);
  else moveRobin(W, { x: px0, y: LIMB_Y - 4, f: 0 });
  moveRobin(W, { dir: 1 });
  await wait(run, 2600);
  // one step to the left
  moveRobin(W, { dir: -1, f: 2 });
  await tween(run, 500, (u) => moveRobin(W, { x: px0 - 11 * u, y: LIMB_Y - 4 - Math.sin(u * Math.PI) * 7 }));
  moveRobin(W, { f: 0 });
  await wait(run, 1600);
  moveRobin(W, { f: 1 }); // it looks at where the toast will hang
  await wait(run, 3600);
  moveRobin(W, { f: 0 });
  await wait(run, 1800);
}

// ---- without a card for the tree
async function strollBy(run, scene) {
  const S = sprites(), ctx = run.ctx(), w = weatherOf(ctx), robin = scene === "robin";
  const ms = Math.max(9000, Math.min(20000, ((innerWidth + 260) / 46) * 1000));
  await castPass(run, { side: 1, legs: null }, async (C) => {
    if (robin) {
      const a = C.actor(S.robin, "robin", { n: 1 });
      a.el.fr.style.overflow = "hidden";
      const hop = run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-7px)" }, { transform: "translateY(0px)" }], { duration: 560, iterations: Infinity });
      await $(C.stroll(a, 1, ms));
      hop.cancel();
      return;
    }
    const order = ["girl", "old", "woman", "father", "boy"], gap = 46;
    const speed = (innerWidth + 64) / ms;
    await Promise.all(order.map(async (name, i) => {
      await $(C.wait((i * gap) / speed));
      const a = C.actor(S[sheetName(name, w.look, w.wind ? "B" : "")], name);
      const items = name === "old" ? ["jug"] : name === "girl" ? ["toast", "spoon"] : FOLK[name].items;
      for (const id of items) C.wear(a, S[`${name}_${id}`], id);
      if (w.snow) C.wear(a, S[`${sheetName(name, w.look, "")}_snow`], "snow");
      // the girl with the toast flat before her, the others banging as they go
      a.carry = 0;
      a.still = null;
      const frames = name === "girl" ? { from: F.FLAT, n: 1, ms: 900 } : name === "old" ? { from: 0, n: 4, ms: 700 } : { from: F.WALKUP, n: 2, ms: 520 };
      const walking = C.stroll(a, 1, ms);
      C.pose(a, frames.n > 1 ? frames : frames.from, 1);
      if (name === "girl") run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0px)" }], { duration: 500, iterations: Infinity });
      await $(walking);
    }));
  });
}

async function play(run, ctx) {
  const D = diaryOf(run, "waDate", {}), p = planOf(ctx, D.st), W = stageOf(run);
  if (!p.scene) return;
  if (!(await run.settle(1500))) return;
  D.st = { ...D.st, key: p.key, k: p.k + 1 };
  const here = !!D.st.here;
  if (p.scene !== "robin") D.st = { ...D.st, here: true };
  W.here = here;
  if (W.scene && (W.scene === "robin") !== (p.scene === "robin")) { W.P = {}; W.robin = null; if (W.deco && boxOf(W)) { W.toasts = 0; DECOR.redraw(W.deco); } }
  W.scene = p.scene;
  if (!makeStage(run, W)) return strollBy(run, p.scene);
  W.toasts = toastsShown(p.scene, D.st.toasts);
  if (p.scene !== "toast" && W.robin && p.scene !== "robin") { W.robin = null; if (find(W, "robin")) find(W, "robin").remove(); }
  showThings(W);
  await safe(async () => {
    if (p.scene === "robin") return robinAlone(run, W);
    if (p.scene === "arrive") return arrive(run, W);
    await ready(run, W, p.scene);
    if (p.scene === "sing") return sing(run, W);
    if (p.scene === "toast") return toast(run, W, D);
    return noise(run, W);
  });
}

defineSeason({
  id: "wassail-gb",
  name: "Wassailing",
  aka: ["Old Twelfth Night", "Orchard wassail"],
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  region: ["Somerset", "Devon"],
  date: DATE.fixed(1, 17),
  parts: WA_PARTS,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the old apple tree", id: "wassail", min: 1 },
  },
  internals: { ART, FOLK, F, POSES, TREES, HANGING, WA_PARTS, sceneOf, planOf, weatherOf, toastsShown, layoutOf, drawPerson, snowOn, TOAST },
});
