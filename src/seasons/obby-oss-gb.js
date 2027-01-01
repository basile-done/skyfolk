// obby-oss-gb: 'Obby 'Oss (Padstow, Cornwall, 1 May; 2 May after a Sunday): the night singing, the greenery, one black 'Oss led out of the stable door by a Teaser in white, dancing and sinking with drum and accordion, home at dusk
//
// Padstow's own day: one 'Oss as the sources describe it and followers in
// plain white without sashes (nobody from the town has been asked). The mask's
// bands, the jaw's beat, the flowers, the maypole, the stable door, the dawn,
// the walk home and all weather are the show's own.

// ---- art: the people
const OB_PAL = {
  ...PAL, W: "#fbfaf6", G: "#cdd2da", g: "#98a0ad", s: "#eab893", k: "#23202a", q: "#6b251f", d: "#a2463c",
  A: "#3a2a22", V: "#858c98", X: "#b4bac4", F: "#c4582a", L: "#8a5a2b",
  C: "#e1ecef", c: "#6f8a96", J: "#6e7046", j: "#55573a", T: "#4a4a52", t: "#34343c", P: "#5a4a3a",
  B: "#8a5a32", b: "#5d3b22", E: "#8ccf4f", e: "#4f8f32", y: "#f4d13d", U: "#5484d6",
  M: "#2f5a44", m: "#efe6cf", N: "#c9d0d8", Q: "#f3dc9c",
  I: "#f4eedc", h: "#c9ba94", Z: "#bd9238", z: "#7d5f22",
};
// who: hair, a coat for the night, where the head starts, how wide
const WHO = {
  teaser: { hair: "A", top: 6, coat: ["#6e7046", "#55573a"] },
  accordion: { hair: "V", top: 6, stout: 1, curls: 1, coat: ["#6a4a33", "#513826"] },
  drummer: { hair: "F", top: 5, long: 1, coat: ["#5c626d", "#474c55"] },
  elder: { hair: "X", top: 6, beard: 1, coat: ["#3f5c48", "#2f4636"] },
  girl: { hair: "L", top: 11, small: 1, long: 1, coat: ["#a5865a", "#86693f"] },
};
const ART_W = 22, ART_H = 28;
// an arm: shoulder, elbow, hand (offsets from the shoulder)
const REST = [[1, 3], [1, 6]], BACK = [[-2, 3], [-2, 6]];
// hands well above the head, out to both sides of it
const UP = [[5, -3], [6, -10]], UP_B = [[-4, -3], [-6, -10]];
const UP2 = [[5, -3], [8, -10]], UP2_B = [[-5, -3], [-8, -10]];
// the stick carried down by the side, and the drummer's two hands
const SIDE = { a1: [[2, 3], [3, 5]], item: "stick", dir: [1, 5] };
// one hand at each side of the skin: the back stick lies flat on it, the front
// one is held up and out and falls flat on the beat; never meeting above it
const D_UP = { a1: [[4, -1], [9, 0]], a2: [[0, 1], [0, 2]], item: "drum", up: 1 }, D_HIT = { a1: [[4, 0], [9, 2]], a2: [[0, 1], [0, 2]], item: "drum" };
const LEGS = { stand: [-1, 1], a: [-3, 3], b: [-1, 0], c: [3, -3], d: [0, 1] };
const walk = (o) => ["a", "b", "c", "d"].map((l, i) => ({ ...o, legs: l, dy: i % 2 ? -1 : 0 }));
const named = (name, list) => Object.fromEntries(list.map((p, i) => [name + i, p]));
// Every person's poses, in the order of its sheet (the walk first).
const POSES = {
  teaser: {
    ...named("w", walk({ a1: [[3, 2], [6, 3]], item: "stick", dir: [4, 3] })),
    stand: { a1: [[3, 2], [6, 3]], item: "stick", dir: [4, 3] },
    c0: { a1: [[2, -2], [4, -6]], item: "stick", dir: [1, -5] },
    c1: { a1: [[3, 0], [7, -1]], item: "stick", dir: [3, 0] },
    c2: { a1: [[3, 3], [6, 4]], item: "stick", dir: [3, 4] },
    c3: { a1: [[4, -1], [6, -4]], item: "stick", dir: [2, -4] },
    lean: { a1: [[-1, 3], [-2, 6]], a2: [[-3, 2], [-4, 5]], item: "stick", dir: [-3, 4], lean: 1 },
    laugh0: { a1: [[3, 1], [5, -1]], item: "stick", dir: [2, -4], back: 1, mouth: "open", eyes: "shut" },
    laugh1: { a1: [[3, 1], [5, -2]], item: "stick", dir: [2, -4], back: 1, mouth: "open", eyes: "shut", dy: -1 },
    ...named("v", walk(SIDE)),
    side: SIDE,
    lay: { kneel: 1, a1: [[-3, 3], [-5, 6]], ground: "hand" },
    stroke0: { kneel: 1, a1: [[4, 1], [7, 5]], ground: "stick" },
    stroke1: { kneel: 1, a1: [[5, 1], [8, 4]], ground: "stick" },
    stroke2: { kneel: 1, a1: [[5, 2], [10, 5]], ground: "stick" },
    jump: { legs: "a", a1: [[3, -1], [5, -5]], a2: UP_B, item: "stick", dir: [2, -4], mouth: "smile" },
    sing0: {}, sing1: { mouth: "open", dy: -1 },
  },
  drummer: {
    ...named("w", walk(D_UP).map((p, i) => (i % 2 ? { ...p, ...D_HIT } : p))),
    stand: D_UP,
    hit: { ...D_HIT, dy: 1 },
    still: D_UP,
    sing0: {}, sing1: { mouth: "open", dy: -1 },
    jump: { legs: "a", a1: [[4, -1], [6, -6]], a2: [[-4, -1], [-6, -6]], item: "drum", mouth: "smile" },
  },
  accordion: {
    ...named("w", walk({ item: "acc", open: 1 }).map((p, i) => ({ ...p, open: i % 2 ? 2 : 0 }))),
    stand: { item: "acc", open: 1 },
    open: { item: "acc", open: 3, mouth: "open" },
    shut: { item: "acc", open: 0 },
    shake0: { item: "acc", open: 3, lift: -3 },
    shake1: { item: "acc", open: 3, lift: 2, dy: 1 },
    ...named("s", walk({ item: "acc", open: 0, strap: 1 })),
    sing0: {}, sing1: { mouth: "open", dy: -1 },
    jump: { legs: "a", item: "acc", open: 3, mouth: "smile" },
  },
  elder: {
    ...named("w", walk({})),
    stand: {},
    up0: { legs: "a", a1: UP, a2: UP_B, mouth: "smile" },
    up1: { legs: "b", a1: UP2, a2: UP2_B, mouth: "smile", dy: -1 },
    ...named("b", walk({ a1: [[3, 2], [6, 0]], item: "bough" })),
    hold: { a1: [[3, 2], [6, 0]], item: "bough" },
    climb0: { legs: "a", a1: [[3, -1], [6, -2]], item: "bough" },
    climb1: { legs: "c", a1: [[3, -1], [6, -3]], item: "bough" },
    climbE0: { legs: "a", a1: [[3, 0], [5, 0]], a2: [[2, -2], [4, -3]] },
    climbE1: { legs: "c", a1: [[3, -2], [5, -3]], a2: [[2, 0], [4, 0]] },
    tie0: { a1: [[6, -1], [6, -9]], item: "bough" },
    tie1: { a1: [[6, -1], [7, -10]], item: "bough" },
    tied: { a1: [[6, -1], [6, -9]], a2: [[2, -3], [2, -8]] },
    take: { a1: [[4, 2], [7, 3]], down: 1 },
    took: { a1: [[4, 1], [7, 2]], item: "flower", down: 1 },
    place: { a1: [[6, -1], [7, -9]], item: "flower" },
    sing0: { a1: [[4, 2], [9, 2]], a2: BACK }, sing1: { a1: [[4, 1], [9, 1]], a2: BACK, mouth: "open" },
    jump: { legs: "a", a1: UP, a2: UP_B, mouth: "smile" },
  },
  girl: {
    ...named("w", walk({})),
    stand: {},
    up0: { legs: "a", a1: UP, a2: UP_B, mouth: "smile" },
    up1: { legs: "b", a1: UP2, a2: UP2_B, mouth: "smile", dy: -1 },
    ...named("f", walk({ a1: [[2, 2], [4, 1]], item: "bunch" })),
    bunch: { a1: [[2, 2], [4, 1]], item: "bunch" },
    give: { a1: [[4, -1], [7, -4]], a2: [[0, 3], [3, 2]], item: "flower", other: "bunch" },
    gave: { a1: [[4, -1], [7, -4]], a2: [[0, 3], [3, 2]], other: "bunch" },
    sing0: { mouth: "small" }, sing1: { mouth: "open" },
    shut0: { eyes: "shut" }, shut1: { eyes: "shut", mouth: "open", dy: -1 },
    breath: { a1: [[3, 2], [3, -1]], a2: [[1, 3], [2, 0]], eyes: "wide" },
    pick: { a1: [[4, 3], [6, 6]], item: "twig", bend: 1 },
    fan0: { a1: [[4, 0], [6, -4]], item: "twig" },
    fan1: { a1: [[4, 1], [8, 0]], item: "twig" },
    // her arms held in a wide round, as round the frame, tipping side to side
    ...named("q", walk({ hoop: 1 })
      .map((p, i) => ({ ...p, tip: [-2, 0, 2, 0][i], sway: [-1, 0, 1, 0][i], eyes: "shut", mouth: "small" }))),
    wave0: { a1: [[4, -2], [5, -7]] }, wave1: { a1: [[4, -2], [9, -5]] },
    jump: { legs: "a", a1: UP, a2: UP_B, mouth: "smile" },
  },
};
const IDX = Object.fromEntries(Object.entries(POSES).map(([w, p]) => [w, Object.fromEntries(Object.keys(p).map((k, i) => [k, i]))]));
// Variants: w white, r rain capes, c jumper and scarf, h sleeves rolled, n coats.
const thick = (g, a, b, ch) => { line(g, a[0], a[1], b[0], b[1], ch); line(g, a[0] + 1, a[1], b[0] + 1, b[1], ch); };
function personRows(who, pose, v = "w", blow = 0) {
  // at night, in coats, nobody carries anything
  const o = WHO[who], p = v === "n" ? { ...pose, item: null, ground: null } : pose, g = grid(ART_W, ART_H), [P, H, V] = pen(g), coat = v === "n";
  const small = !!o.small, down = p.kneel ? 6 : p.bend ? 3 : 0;
  const sw = p.sway || 0, dy = (p.dy || 0) + (p.down ? 1 : 0), top = o.top + down + dy;
  const cx = 10 + sw, wide = o.stout ? 1 : 0;
  const neck = top + (small ? 6 : 7), hip = small ? 22 + down + dy : 20 + down + dy;
  const sx = cx, sy = neck + 1;
  const knit = v === "c";
  const sleeve = coat ? "j" : knit ? "I" : "G", cloth = coat ? "J" : knit ? "I" : "W", shade = coat ? "j" : knit ? "h" : "G";
  const at = ([x, y]) => [sx + x, Math.min(ART_H - 1, sy + (small ? Math.round(y * 0.8) : y))];
  const arm = (pts, front) => {
    const sh = [sx + (front ? 1 : -2), sy], el = at(pts[0]), ha = at(pts[1]);
    thick(g, sh, el, front ? sleeve : coat ? "j" : "g");
    thick(g, el, ha, v === "h" ? "s" : front ? sleeve : coat ? "j" : "g");
    if (v === "h") thick(g, el, el, "g");
    if (knit) thick(g, [ha[0], ha[1] + (el[1] > ha[1] ? 2 : -1)], [ha[0], ha[1] + (el[1] > ha[1] ? 2 : -1)], "h");
    H(ha[0], ha[0] + 1, ha[1], "s"); H(ha[0], ha[0] + 1, ha[1] + 1, "s");
    return ha;
  };
  // an arm curved in a wide round before her, the hands not quite meeting
  const round = (d) => {
    const pts = [[d > 0 ? 1 : -2, 0], [d * 6, -2], [d * 8, 0], [d * 8, 3]].map(([x, y], i) => (i ? at([x, y]) : [sx + x, sy + y]));
    for (let i = 1; i < 4; i++) thick(g, pts[i - 1], pts[i], coat ? "j" : "g");
    const [x, y] = pts[3];
    H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s");
    return pts[3];
  };
  const back = p.hoop ? null : arm(p.a2 || (p.item === "acc" ? [[-1, 3], [0, 3]] : BACK), false);
  // legs
  const leg = coat ? ["T", "t"] : ["W", "G"], shoe = coat ? "k" : "g";
  if (p.kneel) {
    for (let i = 0; i < 2; i++) { thick(g, [cx, hip], [cx + 3, 25], leg[0]); H(cx - 2, cx + 4, 26 - i, leg[i]); }
    H(cx - 3, cx - 1, 26, shoe); H(cx - 3, cx - 1, 27, shoe);
  } else {
    const [bf, ff] = LEGS[p.legs || "stand"], lift = p.legs === "b" ? [1, 0] : p.legs === "d" ? [0, 1] : [0, 0];
    [[bf, leg[1], cx - 1, lift[0]], [ff, leg[0], cx + 1, lift[1]]].forEach(([d, ch, x, up]) => {
      thick(g, [x, hip], [x + d - sw, 25 - up], ch);
      thick(g, [x + d - sw, 25 - up], [x + d - sw, 26 - up], ch);
      H(x + d - sw, x + d - sw + 2, 27 - up, shoe);
    });
  }
  // torso
  for (let y = neck; y <= hip; y++) {
    const low = y > neck + 1 && y < hip ? wide : 0;
    H(cx - 2 - low, cx + 3 + low + wide, y, cloth);
    P(cx - 2 - low, y, shade);
  }
  H(cx - 2 - wide, cx + 3 + wide, hip, shade);
  if (coat) { V(cx + 1, neck + 1, hip, "j"); for (let y = hip; y <= hip + 2 && !p.kneel; y++) H(cx - 2 - wide, cx + 3 + wide, y, y === hip + 2 ? "j" : "J"); }
  if (blow && !p.kneel) { P(blow > 0 ? cx + 4 + wide : cx - 3 - wide, hip, cloth); P(blow > 0 ? cx + 5 + wide : cx - 4 - wide, hip - 1, shade); }
  // the knitted jumper: ribbed all the way, a broad hem
  if (knit) {
    for (let y = neck + 2; y < hip - 1; y += 2) for (let x = cx - 1 - wide; x <= cx + 2 + wide; x += 2) P(x, y, "h");
    for (let x = cx - 2 - wide; x <= cx + 3 + wide; x++) { P(x, hip, x % 2 ? "h" : "I"); P(x, hip - 1, x % 2 ? "h" : "I"); }
  }
  if (v === "r") {
    for (let y = neck; y <= neck + (small ? 3 : 4); y++) {
      const k = Math.min(3, y - neck + 1), s = y > neck + 2 ? blow : 0;
      H(cx - 2 - k + s, cx + 3 + k + s, y, "C"); P(cx - 2 - k + s, y, "c"); P(cx + 3 + k + s, y, "c"); P(cx - 1 + s, y, "W");
    }
    H(cx - 4 + blow, cx + 5 + blow, neck + (small ? 4 : 5), "c");
  }
  // head: two eyes and a mouth in every pose
  const hx = cx - 2 + (p.back ? -1 : p.lean ? 3 : 0), hy = top + (p.lean ? 2 : p.bend ? 1 : p.down ? 1 : 0);
  const hw = small ? 5 : 6, hh = small ? 5 : 6;
  for (let y = 1; y <= hh; y++) H(hx + (y === hh ? 1 : 0), hx + hw - (y === hh ? 1 : 0), hy + y, "s");
  const hair = o.hair;
  H(hx + 1, hx + hw - 1, hy, hair); H(hx, hx + hw, hy + 1, hair);
  V(hx, hy + 1, hy + (o.long ? hh + 3 : 3), hair); V(hx + 1, hy + 1, hy + (o.long ? hh : 2), hair);
  if (o.curls) { for (const [x, y] of [[0, -1], [2, -1], [4, -1], [-1, 1], [-1, 3], [6, 0]]) P(hx + x, hy + y, hair); }
  if (blow) for (let i = 1; i <= 3; i++) { const x = blow > 0 ? hx + hw + i - (i > 1 ? 0 : 0) : hx - i; P(x, hy + (i > 2 ? 2 : 1), hair); if (i < 3) P(x, hy, hair); }
  const ey = hy + 3, e1 = hx + hw - 3, e2 = hx + hw - 1;
  if (p.eyes === "shut") { H(e1 - 1, e1, ey, "b"); H(e2, e2 + 1, ey, "b"); }
  else { P(e1, ey, "k"); P(e2, ey, "k"); if (p.eyes === "wide") { P(e1, ey - 1, "k"); P(e2, ey - 1, "k"); } }
  const my = hy + (small ? 4 : 5);
  if (p.mouth === "smile") { P(e1 - 1, my, "q"); P(e2 + 1, my, "q"); H(e1, e2, my + 1, "q"); }
  else if (p.mouth === "open") { H(e1, e1 + 1, my, "q"); H(e1, e1 + 1, my + 1, "q"); }
  else if (p.mouth === "small") P(e1 + 1, my, "d");
  else H(e1, e1 + 1, my, "d");
  if (o.beard) { V(hx + 1, my - 2, my, hair); H(hx + 1, e1 - 1, my, hair); H(hx + 2, hx + hw - 1, my + 1, hair); if (p.mouth !== "open") H(e1, e2, my - 1, hair); }
  if (coat) { H(hx, hx + hw, hy, "P"); H(hx, hx + hw + 1, hy + 1, "P"); H(hx + 1, hx + hw - 1, hy - 1, "P"); }
  // the scarf, wound at the neck, one long fringed end
  if (knit) {
    H(hx - 1, hx + hw + 1, neck, "Z"); H(hx, hx + hw, neck + 1, "Z");
    for (let x = hx; x <= hx + hw; x += 3) P(x, neck, "z");
    const tx = blow < 0 ? hx - 4 : blow > 0 ? hx + hw : hx;
    if (blow) { H(tx, tx + 4, neck + 1, "Z"); H(tx, tx + 4, neck + 2, "Z"); V(tx + (blow > 0 ? 4 : 0), neck + 1, neck + 2, "z"); }
    else { for (let y = neck + 2; y <= neck + (small ? 5 : 7); y++) P(tx + 1, y, y % 3 ? "Z" : "z"); P(tx, neck + (small ? 6 : 8), "z"); P(tx + 1, neck + (small ? 7 : 9), "z"); }
  }
  // what is carried, and the front arm over it
  // a side drum at her hip: the skin, two hoops, the laced shell
  if (p.item === "drum") {
    line(g, cx - 2, neck, cx + 1, hip - 3, "b");
    // pale skin on top, a light hoop above and below, zigzag cords between
    [".bbbbbbb.", "bmmmmmmmb", "bmmmmmmmb", "QQQQQQQQQ", "bmBBmBBmb", "bBmmBmmBb", "QQQQQQQQQ", ".bbbbbbb."]
      .forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") P(cx + 1 + i, hip - 5 + j, ch); }));
  }
  if (p.item === "acc") {
    const w = 5 + (p.open || 0) * 2, y0 = neck + 2 + (p.lift || 0), x0 = cx - 4 - (p.open >> 1);
    for (let y = y0; y <= y0 + 6; y++) {
      H(x0, x0 + 1, y, "M"); P(x0 + 1, y, y % 2 ? "N" : "M");
      for (let x = 0; x < w; x++) P(x0 + 2 + x, y, x % 2 ? "g" : "m");
      H(x0 + 2 + w, x0 + 3 + w, y, "M"); P(x0 + 2 + w, y, y % 2 ? "N" : "M");
    }
    if (p.strap) { V(x0 + 3, y0 - 1, y0 + 7, "b"); P(x0 + 3, y0 + 3, "y"); }
    H(x0 - 1, x0, y0 + 3, "s"); H(x0 - 1, x0, y0 + 4, "s");
    H(x0 + w + 3, x0 + w + 4, y0 + 3, "s"); H(x0 + w + 3, x0 + w + 4, y0 + 4, "s");
    thick(g, [sx + 1, sy], [x0 + w + 2, y0 + 3], sleeve);
  }
  const hand = p.item === "acc" ? [sx + 6, sy + 4] : p.hoop ? round(1) : arm(p.a1 || REST, true);
  if (p.hoop) round(-1);
  const stick = (x0, y0, x1, y1, ch = "B") => line(g, x0, y0, x1, y1, ch);
  if (p.item === "stick") stick(hand[0] + 1, hand[1], hand[0] + 1 + p.dir[0], hand[1] + p.dir[1]);
  // two thin drumsticks: flat along the skin, or away from it, outwards
  if (p.item === "drum") {
    const [[fx, fy], [bx, by]] = [hand, back];
    if (p.legs === "a") { stick(fx + 1, fy - 1, fx + 2, fy - 4, "B"); stick(bx, by - 1, bx - 1, by - 4, "B"); }
    else {
      H(bx, bx + 1, by, "s"); H(bx, bx + 1, by + 1, "s");
      stick(bx + 2, by + 1, bx + 4, by + 1, "B");
      if (p.up) stick(fx + 1, fy - 1, fx + 2, fy - 4, "B");
      else stick(fx - 3, fy + 1, fx - 1, fy + 1, "B");
    }
  }
  if (p.ground === "hand") stick(hand[0], hand[1] + 1, hand[0] - 4, 27);
  if (p.ground === "stick") stick(0, 27, cx - 4, 27);
  if (p.item === "bough") {
    const [x, y] = hand;
    line(g, x - 3, y + 1, x + 5, y - 1, "b");
    for (const [a, b] of [[-3, -1], [-1, 2], [0, -2], [2, 0], [3, -3], [5, -2], [1, 1], [4, 1]]) { H(x + a, x + a + 1, y + b, "E"); P(x + a, y + b + 1, "e"); }
  }
  const flower = (x, y, ch) => { P(x, y - 1, ch); H(x - 1, x + 1, y, ch); P(x, y, "y"); P(x, y + 1, ch); };
  const bunch = (x, y) => { V(x, y - 1, y + 1, "e"); V(x + 1, y - 1, y + 1, "e"); flower(x - 1, y - 3, "U"); flower(x + 2, y - 3, "y"); flower(x + 1, y - 5, "U"); };
  if (p.item === "flower") { V(hand[0] + 1, hand[1] - 2, hand[1], "e"); flower(hand[0] + 1, hand[1] - 3, "U"); }
  if (p.item === "bunch") bunch(hand[0], hand[1]);
  if (p.other === "bunch") bunch(back[0], back[1]);
  if (p.item === "twig") {
    const [x, y] = hand, up = p.bend ? 0 : 1;
    if (up) { line(g, x + 1, y, x + 3, y - 5, "b"); for (const [a, b] of [[1, -5], [4, -6], [2, -7], [4, -3], [1, -2], [5, -4]]) { H(x + a, x + a + 1, y + b, "E"); P(x + a, y + b + 1, "e"); } }
    else { line(g, x, y + 1, x + 5, 26, "b"); for (const [a, b] of [[2, 0], [4, 1], [3, -1], [5, 0]]) { H(x + a, x + a + 1, Math.min(26, y + b + 1), "E"); } }
  }
  // tipping from the feet up, more the higher
  if (p.tip) for (let y = 0; y < 24; y++) {
    const s2 = Math.round(p.tip * Math.min(1, (24 - y) / 13)), row = g[y].slice();
    g[y] = row.map((_, x) => row[x - s2] || ".");
  }
  return out(g);
}
const sheet = (who, v, blow) => Object.values(POSES[who]).map((p) => personRows(who, p, v, blow));

// ---- art: the 'Oss (48 × 42, facing right; the ground is the last row)
const OW = 48, OH = 42, GY = OH - 1, OX = 23;
const OSS_PAL = { ...PAL, K: "#17161d", F: "#2e2e3a", h: "#474b5a", G: "#8d94a8", S: "#c6d4e6", Z: "#ffffff", z: "#a9bdd8", H: "#6e4527", i: "#9c6a40", M: "#dccaa0", N: "#1b1210", R: "#d0342c", w: "#f4efe4", s: "#eab893", T: "#1f1d26", a: "#0e0d12" };
const inlay = (g, x, y, rows) => { const [P] = pen(g); rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch); })); };
// the carved horse's head, its nose to the right: pricked ears, a pale mane
// down an arched neck, a long face and muzzle; (x, y): the neck's foot
const HEAD = [
  "...N..N.......",
  "..NHN.HN......",
  "..HiM.iH......",
  ".MMMHHHHH.....",
  "MMMHHHHHHH....",
  "MM.HHHwNHHH...",
  "MMHHHHHHHHHH..",
  "MMHHHHHHHHHHH.",
  "MHHHHH..HHHHHH",
];
const JAW_SHUT = ["MHHHH....HHiNi", "MHHHH.....RRii", "HHHHH......ii.", "HHHHHH........"];
const JAW_OPEN = ["MHHHH...RHHiNi", "MHHHH....RRRR.", "HHHHH...iRRR..", "HHHHHH..iiii.."];
const horseHead = (g, x, y, open) => inlay(g, x, y - 12, [...HEAD, ...(open ? JAW_OPEN : JAW_SHUT)]);
// the head seen from in front (turned to the viewer) and from behind
const HEAD_FRONT = [
  "..N.....N..",
  ".NHN...NHN.",
  ".HiH.M.HiH.",
  ".HHHMMMHHH.",
  "MHHHMMMHHHM",
  "MHwNHMHNwHM",
  "MHHHHiHHHHM",
  "M.HHHiHHH.M",
  "M.HHHiHHH.M",
  "...HHiHH...",
  "...iiiii...",
  "..iNiiiNi..",
  "..iiRRRii..",
  "...iiiii...",
];
const HEAD_BACK = ["..N.....N..", ".NHN...NHN.", ".HHH.M.HHH.", ".HHHMMMHHH.", "..HHMMMHH..", "..HHMMMHH..", "..HHHMHHH..", "...HHMHH..."];
// the painted mask: a face in black, white and red bands (brows, lowered eyes,
// nose, mouth and tongue) under a tall pointed cap; (cx, base): its chin
const MASK = [
  "......R......",
  "......R......",
  ".....RRR.....",
  ".....www.....",
  "....wwwww....",
  "....KKKKK....",
  "...KKKKKKK...",
  "...RRRRRRR...",
  "..wwwwwwwww..",
  ".KKKKKKKKKKK.",
  "KRRRRRRRRRRRK",
  "KwwwwwwwwwwwK",
  "KKKKKwwwKKKKK",
  "KwwwwKwKwwwwK",
  "KwKKKKwKKKKwK",
  "KwwKKwwwKKwwK",
  "KRRwwwwwwwRRK",
  "KwwwwKKKwwwwK",
  "KwwKKKKKKKwwK",
  "KwwwRRRRRwwwK",
  ".KKwwRRRwwKK.",
  "..KKKRRRKKK..",
  "....KKRKK....",
];
const mask = (g, cx, base) => inlay(g, cx - 6, base - MASK.length + 1, MASK);
// o: open (jaw), tilt (rows per column), low (sunk), flare, ang (0 front-right,
// 1 to us, 2 left, 3 away), legs, flat, part (0 all, 1 head only, 2 half),
// skew (skirt blown), wet, snow, narrow (edgeways, as through the door)
function ossRows(o = {}) {
  const up = grid(OW, OH), [P, H, V] = pen(up), low = o.low || 0, rx = o.narrow ? 11 : 17, ry = 4, cy = GY - 15 + low;
  const edge = (x, r = rx) => ry * Math.sqrt(Math.max(0, 1 - ((x - OX) / (r + 0.5)) ** 2));
  const ang = o.ang || 0;
  if (ang === 3) inlay(up, OX - 19, cy - 9, HEAD_BACK);
  if (o.flat) {
    const fy = GY - 4;
    for (let x = OX - 20; x <= OX + 20; x++) { const e = Math.round(edge(x, 20)); V(x, fy - e, fy + e, "K"); P(x, fy + e, "G"); P(x, fy - e, "h"); }
    for (let x = OX - 14; x <= OX + 14; x += 7) V(x, fy, fy + 2, "F");
    H(OX + 6, OX + 17, fy + 1, "F");
    mask(up, OX - 7, fy);
    // the head rests further back, so the front corner of the cloth lies bare
    horseHead(up, OX + 1, fy - 2, false);
  } else {
    const hem = Math.min(GY, GY - 5 + low), r = o.flare ? 22 : rx, skew = o.skew || 0;
    if (o.flare) {
      for (let x = OX - r; x <= OX + r; x++) {
        const k = Math.abs(x - OX) / r, y1 = Math.round(cy + 6 - k * k * 6 + ((x + ang) % 4 < 2 ? 1 : 0));
        const y0 = Math.round(cy - 1 + k * k);
        V(x, Math.min(y0, y1), y1, (x + ang * 2) % 7 < 2 ? "F" : "K"); P(x, y1, "G");
      }
    } else {
      for (let y = cy; y <= hem; y++) {
        const s = Math.round(((y - cy) / Math.max(1, hem - cy)) * skew);
        for (let x = OX - rx; x <= OX + rx; x++) {
          const fold = (x - OX + 30 + ang * 3) % 7 === 0;
          const wave = y === hem && (x + ang) % 6 < 2;
          if (!wave) P(x + s, y, y === hem - 1 ? "h" : fold ? "F" : "K");
        }
        P(OX - rx + s, y, "G"); P(OX + rx + s, y, "G");
        if (o.wet && y > cy + 4 && y < hem - 1) P(OX - 9 + s, y, "S");
      }
      for (let x = OX - rx; x <= OX + rx; x++) if ((x + ang) % 6 >= 2) P(x + skew, hem, "G");
    }
    for (let x = OX - rx; x <= OX + rx; x++) {
      const e = Math.round(edge(x));
      V(x, cy - e, cy + e, "K"); P(x, cy - e, "h"); P(x, cy + e, "G");
    }
    H(OX - 13, OX - 7, cy - 1, o.wet ? "S" : "h"); H(OX - 11, OX - 5, cy - 2, o.wet ? "S" : "h"); H(OX + 7, OX + 11, cy + 1, o.wet ? "S" : "F");
    if (o.snow) for (let x = OX - 16; x <= OX + 16; x++) { const e = Math.round(edge(x)); V(x, cy - e - 1, cy - e + (x % 5 ? 1 : 2), "Z"); P(x, cy - e - 2, "z"); P(x, cy - e + (x % 5 ? 2 : 3), "z"); }
    mask(up, OX, cy - 1);
    if (o.snow) { H(OX - 1, OX + 1, cy - 19, "Z"); H(OX - 2, OX + 2, cy - 18, "z"); H(OX - 4, OX + 4, cy - 13, "Z"); H(OX - 4, OX + 4, cy - 12, "z"); }
    const hx = o.narrow ? OX + 6 : OX + rx - 7;
    if (ang === 0) horseHead(up, hx, cy + 1, o.open);
    if (ang === 1) inlay(up, OX - 5, cy - 1, HEAD_FRONT);
    if (ang === 2) { const t = grid(OW, OH); horseHead(t, hx, cy + 1, o.open); const m = mirror(out(t)); m.forEach((row, y) => { for (let x = 0; x < OW; x++) if (row[x] !== ".") P(x - 1, y, row[x]); }); }
  }
  // the dancer's own legs and feet, and nothing else of anybody
  const g = grid(OW, OH), [Q, HL, VL] = pen(g);
  if (!o.flat && !o.part) {
    const [a, b] = LEGS[o.legs || "stand"], from = o.flare ? cy : GY - 7 + Math.min(low, 6);
    for (const [x, d] of [[OX - 5, a], [OX + 4, b]]) {
      for (let y = from; y < GY; y++) { const s = y > GY - 4 ? Math.sign(d) * Math.min(Math.abs(d), y - GY + 4) : 0; HL(x + s, x + s + 2, y, "T"); Q(x + s, y, "h"); }
      HL(x + Math.sign(d) * Math.min(Math.abs(d), 3), x + Math.sign(d) * Math.min(Math.abs(d), 3) + 4, GY, "a");
    }
  }
  const t = o.tilt || 0, rows = out(up);
  // part 1: only the head is out of the dark yet, its cloth thinning away
  // behind it; part 3: only the head is out of the fog yet, where it will stand
  if (o.part === 1) for (let x = 14; x < OX + 12; x++) for (let y = cy - 3; y <= cy + 4; y++) if ((x * 7 + y * 13) % (OX + 13 - x) < 4) Q(x - 6, y, y === cy + 4 ? "G" : "K");
  for (let y = 0; y < OH; y++) for (let x = 0; x < OW; x++) {
    const ch = rows[y][x];
    if (ch === ".") continue;
    if (o.part && !(x >= OX + 10 && y <= cy + 2)) continue;
    const yy = y + Math.round((x - OX) * t) - (o.part === 1 ? 1 : 0);
    Q(o.part === 1 ? x - 12 : x, Math.min(GY, yy), ch);
  }
  return out(g);
}
// The sheet's frames: 0–3 the swaying walk, 4 standing, 5 the jaw open,
// 6–9 the whirl, 10–12 through the door, 13–15 sinking, 16 flat, 17 the leap.
const OSS = { stand: 4, snap: 5, whirl: 6, head: 10, half: 11, tilted: 12, sinkA: 13, sinkB: 14, sinkC: 15, flat: 16, leap: 17, peek: 18 };
function ossSheet(v = {}) {
  const t = v.lean || 0;
  const r = (o) => ossRows({ ...v, ...o, tilt: (o.tilt || 0) + (o.part || o.flat ? 0 : t) });
  return [
    r({ legs: "a" }), r({ legs: "b", open: 1, tilt: -0.14 }), r({ legs: "c" }), r({ legs: "d", open: 1, tilt: 0.14 }),
    r({}), r({ open: 1 }),
    r({ flare: 1, ang: 0, legs: "a" }), r({ flare: 1, ang: 1, legs: "b" }), r({ flare: 1, ang: 2, legs: "c" }), r({ flare: 1, ang: 3, legs: "d" }),
    r({ part: 1 }), r({ narrow: 1, tilt: 0.24, legs: "b" }), r({ tilt: 0.24, legs: "a" }),
    r({ low: 3, tilt: -0.26 }), r({ low: 5, tilt: 0.24 }), r({ low: 9 }), r({ flat: 1 }),
    r({ flare: 1, ang: 0, legs: "a", open: 1 }), r({ part: 3 }),
  ];
}
// The blown skirt goes to one side of the screen whichever way it faces.
const OSS_SHEETS = {
  oss: {}, ossWet: { wet: 1 }, ossSnow: { snow: 1 },
  ossWindP: { skew: 5 }, ossWindM: { skew: -5 },
  ossStormP: { skew: 6, wet: 1, lean: -0.1 }, ossStormM: { skew: -6, wet: 1, lean: 0.1 },
};

// ---- art: the street
// The stable door in its white wall, 52 × 42: 0 shut, 1 ajar, 2 both wings open.
function doorRows(f) {
  const g = grid(52, 42), [P, H, V] = pen(g);
  for (let y = 2; y < 42; y++) H(0, 51, y, "w");
  H(0, 51, 1, "g"); H(2, 49, 0, "g"); V(0, 2, 41, "G"); V(51, 2, 41, "G"); H(0, 51, 41, "g");
  for (let y = 6; y < 41; y++) H(5, 46, y, "b");
  H(5, 46, 5, "h"); H(4, 47, 4, "h");
  if (f === 2) {
    for (let y = 7; y < 41; y++) H(10, 41, y, "D");
    for (const [a, b] of [[5, 9], [42, 46]]) { for (let y = 7; y < 41; y++) H(a, b, y, "B"); V(a + 2, 7, 40, "b"); H(a, b, 12, "k"); H(a, b, 34, "k"); }
  } else {
    for (let y = 7; y < 41; y++) H(6, 45, y, "B");
    for (let x = 10; x < 45; x += 5) V(x, 7, 40, "b");
    for (const [a, b] of [[6, 25], [27, 45]]) { H(a, b, 10, "l"); H(a, b, 36, "l"); line(g, a, 35, b, 11, "l"); }
    V(25, 7, 40, "k"); V(26, 7, 40, "k");
    for (const y of [12, 33]) { H(6, 13, y, "k"); H(38, 45, y, "k"); }
    P(23, 24, "n"); P(28, 24, "n");
    if (f === 1) for (let y = 7; y < 41; y++) H(22, 29, y, "D");
  }
  return out(g);
}
const STREET_PAL = { ...PAL, w: "#f3f1ea", G: "#c9c6bc", g: "#8f8c84", B: "#8a5a32", b: "#5d3b22", l: "#a9744a", D: "#2b2230", h: "#9a9488", k: "#2a2a30", n: "#c9d0d8" };
// The door's edge alone, for a narrow card.
const EDGE = doorRows(0).map((r) => r.slice(0, 14));
// A leafy bough (0 fresh, 1 limp, 2 tugged by the wind) with its flowers.
function boughRows(f) {
  const g = grid(16, 11), [P, H] = pen(g), limp = f === 1, tug = f === 2 ? 1 : 0;
  const droop = (x) => (limp ? Math.round(Math.abs(x - 8) / 2.5) : 0);
  line(g, 1, 4 + droop(1), 14, 4 + droop(14), "b");
  for (const [x, y] of [[0, 3], [2, 1], [3, 5], [5, 2], [6, 6], [8, 1], [9, 5], [11, 2], [12, 6], [13, 3], [4, 3], [10, 3], [7, 4]]) {
    const yy = y + droop(x) + (tug && x % 2 ? 1 : 0), xx = x + tug;
    H(xx, xx + 2, yy, "E"); H(xx + 1, xx + 2, yy + 1, "e");
  }
  return out(g);
}
const FLOWER = [".U.", "UyU", ".U."], FLOWER_Y = [".y.", "ywy", ".y."];
const LEAF_PAL = { ...PAL, E: "#8ccf4f", e: "#4f8f32", b: "#5d3b22", U: "#5484d6", y: "#f4d13d", w: "#fff6c4" };
// the short ladder, 10 × 16
const LADDER = (() => {
  const g = grid(10, 16), [, H, V] = pen(g);
  V(1, 0, 15, "B"); V(8, 0, 15, "B");
  for (let y = 3; y < 16; y += 4) H(2, 7, y, "l");
  return out(g);
})();
// the window with its light, in a bit of dark wall
const WINDOW = (() => {
  const g = grid(16, 18), [, H, V] = pen(g);
  for (let y = 0; y < 18; y++) H(0, 15, y, "D");
  H(0, 15, 0, "h");
  for (let y = 4; y <= 13; y++) H(3, 12, y, "y");
  V(7, 4, 13, "b"); V(8, 4, 13, "b"); H(3, 12, 8, "b"); H(2, 13, 3, "w"); H(2, 13, 14, "w"); V(2, 3, 14, "w"); V(13, 3, 14, "w");
  return out(g);
})();
// a lamp on its post
const LAMP = (() => {
  const g = grid(9, 30), [P, H, V] = pen(g);
  V(4, 9, 29, "k"); H(2, 6, 29, "k"); H(2, 6, 0, "k"); H(1, 7, 1, "k");
  for (let y = 2; y <= 7; y++) { H(2, 6, y, "y"); P(1, y, "k"); P(7, y, "k"); }
  H(2, 6, 8, "k");
  return out(g);
})();
// the maypole, 18 × 88: wound with green, a ring of flowers at the top
const POLE = (() => {
  const g = grid(18, 104), [P, H, V] = pen(g);
  for (let y = 6; y < 104; y++) { H(7, 10, y, "w"); P(7, y, "G"); for (let x = 7; x <= 10; x++) if ((y + x) % 9 < 4) P(x, y, (y + x) % 9 < 2 ? "E" : "e"); }
  H(5, 12, 103, "e"); H(6, 11, 4, "E"); H(7, 10, 2, "E"); H(8, 9, 1, "y");
  for (let a = 0; a < 16; a++) {
    const x = Math.round(8.5 + 7 * Math.cos((a * Math.PI) / 8)), y = Math.round(9 + 3 * Math.sin((a * Math.PI) / 8));
    H(x - 1, x + 1, y, a % 2 ? "E" : "e"); P(x, y - 1, a % 3 === 0 ? "U" : a % 3 === 1 ? "y" : "E"); P(x, y, a % 2 ? "y" : "U");
  }
  return out(g);
})();
// a note, a breath, a drop, a flake, the drum's thump
const TUNE = ["...kk..", "...kyk.", "...kyyk", "...ky.k", "...ky..", ".kkky..", "kyyyy..", "kyyyk..", ".kkk..."];
const PUFF_ART = ["..ZZ..", ".ZZZZZ", "ZZZZZZ", ".ZZZ.."];
const DROP_ART = ["..v.", ".vv.", "vvvv", "vnvv", ".vv."];
const FLAKE_ART = [".nn.", "nnnn", "nnnn", ".nn."];
const THUMP = ["y......y......y", "yy.....y.....yy", ".yy....y....yy.", "..y.........y..", "...............", "yyyy.......yyyy"];

const ART = {};
// the pole is two pictures, one over the other: four times a person's height
const POLE_PAL = { ...LEAF_PAL, w: "#e9e2cf", G: "#b7ae98" };
const VARIANTS = ["w", "r", "c", "h"], BLOWS = { "": 0, P: 1, M: -1 };
for (const who of Object.keys(WHO)) {
  const pal = { ...OB_PAL, J: WHO[who].coat[0], j: WHO[who].coat[1] };
  for (const v of VARIANTS) for (const [k, b] of Object.entries(BLOWS)) ART[`${who}_${v}${k}`] = { frames: sheet(who, v, b), pal };
  ART[`${who}_n`] = { frames: sheet(who, "n", 0), pal };
  ART[`${who}Snow`] = { frames: snowTop(sheet(who, "c", 0), { rel: true }), ring: false };
}
for (const [k, v] of Object.entries(OSS_SHEETS)) ART[k] = { frames: ossSheet(v), pal: OSS_PAL };
Object.assign(ART, {
  door: { frames: [0, 1, 2].map(doorRows), pal: STREET_PAL },
  edge: { frames: [EDGE], pal: STREET_PAL },
  bough: { frames: [0, 1, 2].map(boughRows), pal: LEAF_PAL },
  flower: { frames: [FLOWER, FLOWER_Y], pal: LEAF_PAL },
  ladder: { frames: [LADDER], pal: STREET_PAL },
  window: { frames: [WINDOW], pal: { ...STREET_PAL, y: "#ffd86b" } },
  lamp: { frames: [LAMP], pal: { ...PAL, y: "#ffd86b" } },
  lantern: { frames: [LAMP.slice(0, 9)], pal: { ...PAL, y: "#ffd86b" } },
  maypole: { frames: [POLE.slice(0, 72)], pal: POLE_PAL },
  maypoleFoot: { frames: [POLE.slice(72)], pal: POLE_PAL },
  tune: { frames: [TUNE], pal: { ...PAL, y: "#ffd84a", k: "#2a2a30" }, ring: false },
  puffB: { frames: [PUFF_ART], pal: { ...PAL, Z: "#f6f9ff", o: "#7f95b5" } },
  wetdrop: { frames: [DROP_ART], pal: { ...PAL, v: "#a9d8f5", n: "#ffffff", o: "#3f6f96" } },
  flake: { frames: [FLAKE_ART], pal: { ...PAL, n: "#ffffff", o: "#7f95b5" } },
  thump: { frames: [THUMP], pal: { ...PAL, y: "#ffd84a" } },
});
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = { small: ["singing"], dawn: ["dressing"], morning: ["out", "dance", "sink"], afternoon: ["dance", "sink"], dusk: ["home", "quiet"], night: ["home", "quiet"] };
const partOfDay = (ctx) => (ctx.phase === "night" ? (ctx.rising === true ? "small" : "night") : ctx.phase || "afternoon");
const sceneOf = (ctx) => SCENES[partOfDay(ctx)];
// n: how many sequences this part of the day has had; st: the date's marks.
function planOf(ctx, st = {}, n = 0) {
  const part = partOfDay(ctx), list = SCENES[part];
  if (part === "small" || part === "dawn") return list[0];
  if (part === "dusk" || part === "night") return st.home ? "quiet" : "home";
  if (st.home) return "quiet";
  if (part === "morning") return n === 0 ? "out" : n % 2 ? "dance" : "sink";
  return n % 2 ? "sink" : "dance";
}
// How much of a scene a card w px wide holds: "door" (the whole street), "all"
// (all five and the 'Oss, no door), "three", or "bottom" (the screen's foot).
const roomFor = (w) => (w >= 360 ? "door" : w >= 300 ? "all" : w >= 180 ? "three" : "bottom");
// The scene as it plays in that room.
const playedAs = (scene, room) => (scene === "out" && room !== "door" ? "dance" : scene);
const lookKey = (ctx) => {
  const f = ctx.family, t = ctx.temperature;
  return f === "rain" || f === "storm" || f === "exceptional" ? "r" : f === "snow" || ctx.band === "freezing" ? "c" : t >= 25 ? "h" : "w";
};
const WIND_X = -1; // the one wind of every scene: to the left of the screen
// Which 'Oss sheet, facing d.
function ossKey(ctx, d) {
  const w = windOf(ctx), side = WIND_X * d > 0 ? "P" : "M";
  if (w === 3 || ctx.family === "exceptional") return `ossStorm${side}`;
  if (w === 2) return `ossWind${side}`;
  return ctx.family === "rain" ? "ossWet" : ctx.family === "snow" ? "ossSnow" : "oss";
}
const personKey = (who, v, windy, d) => (v === "n" ? `${who}_n` : `${who}_${v}${windy ? (WIND_X * d > 0 ? "P" : "M") : ""}`);
// how much of the 'Oss shows in the fog before it is out of it
const FAINT = 0.35;
// Half the width each takes in a row, px.
const HALF = { teaser: 14, oss: 46, drummer: 16, accordion: 18, elder: 13, girl: 12 };
const NEED = { door: 84, all: 80, three: 80 };

// ---- the cards and what stands on them
function stageCard(run) {
  const list = DECOR.forPass(run.owner).filter((c) => c.r - c.l >= 180);
  const roomy = list.filter((c) => c.room >= NEED.door);
  const up = upperCards(roomy.length ? roomy : list, 180, 0.98);
  const best = blankFirst(up.sort((a, b) => Math.min(3, Math.floor((b.r - b.l) / 60) - 3) - Math.min(3, Math.floor((a.r - a.l) / 60) - 3)), { w: 180, up: 84 });
  return best[0] || null;
}
const dropDecor = (run, key) => { const d = run.ob[key]; if (d && !d.dead) DECOR.remove(d, true); run.ob[key] = null; };
function doorDecor(run, card, o) {
  const S = sprites(), kind = card.r - card.l >= 300 ? "door" : "edge", had = run.ob.door;
  if (had && !had.dead && run.ob.doorEl === card.el && had.data.kind === kind) { Object.assign(had.data, o); DECOR.redraw(had); return had; }
  dropDecor(run, "door");
  const sp = S[kind];
  run.ob.doorEl = card.el;
  run.ob.door = run.decorate({
    id: "door", zone: "top-left", w: sp.w, h: sp.h, inset: 2, sink: 2, slide: false,
    pick: onCardEl(card.el), data: { kind, f: 0, boughs: 0, flowers: 0, limp: 0, ladder: 0, lamp: 0, ...o },
    draw: (box) => {
      const D = box.data;
      let html = frameHtml(sp, D.kind === "door" ? D.f : 0, 0, 0);
      const spots = D.kind === "door" ? [[8, -2], [38, -2], [68, -2]] : [[0, -2]];
      spots.slice(0, D.boughs).forEach(([x, y], i) => { html += frameHtml(S.bough, D.limp, x, y, { attrs: `data-bough="${i}"` }); });
      const fl = D.kind === "door" ? [[14, 6], [46, 8], [82, 6]] : [[4, 8], [12, 4], [18, 10]];
      fl.slice(0, D.flowers).forEach(([x, y], i) => { html += frameHtml(S.flower, i % 2, x, y + (D.limp === 1 ? 3 : 0), { attrs: "data-flower" }); });
      if (D.ladder) html += frameHtml(S.ladder, 0, D.kind === "door" ? 76 : 6, sp.h - S.ladder.h - 2, { attrs: "data-ladder" });
      if (D.lamp) html += frameHtml(S.lantern, 0, sp.w - 16, 16, { attrs: "data-lamp" }) + steadyGlowHtml(30, sp.w - 7, 26, { opacity: 0.85 });
      box.el.innerHTML = html;
    },
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return run.ob.door;
}
const setDoor = (run, o) => { const d = run.ob.door; if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };
function plainDecor(run, key, card, zone, inset, glow) {
  const had = run.ob[key];
  if (had && !had.dead) return had;
  const sp = sprites()[key], foot = key === "maypole" ? sprites().maypoleFoot : null, h = sp.h + (foot ? foot.h - 2 : 0);
  run.ob[key] = run.decorate({
    id: key, zone, w: sp.w, h, inset, sink: 2,
    pick: card ? onCardEl(card.el) : (cards) => cards.filter((c) => c.room >= h + 4 && c.r - c.l >= 180).slice(0, 1),
    draw: (box) => { box.el.innerHTML = (foot ? frameHtml(foot, 0, 0, sp.h - 2) : "") + frameHtml(sp, 0, 0, 0) + (glow ? steadyGlowHtml(30, sp.w / 2, 10, { opacity: 0.8 }) : ""); },
    grow: (box) => fadeIn(box, 700), leave: fadeOut,
  });
  return run.ob[key];
}

// ---- the scenes
async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx), D = diaryOf(run, "obDate"), part = partOfDay(ctx);
  run.ob = run.ob || {};
  if (!(await run.settle(1200))) return;
  const card = stageCard(run), room = card ? roomFor(card.r - card.l) : "bottom";
  const n = D.st[`n_${part}`] || 0;
  const scene = playedAs(planOf(ctx, D.st, n), room);
  diaryMark(D, `n_${part}`, n + 1);
  const street = ["singing", "dressing", "out", "home", "quiet"].includes(scene) && room !== "bottom" && !(scene === "home" && room !== "door");
  if (!street) { dropDecor(run, "door"); dropDecor(run, "window"); }
  const v = lookKey(ctx), windy = windOf(ctx) >= 2, fog = ctx.family === "fog", rain = v === "r", storm = windOf(ctx) === 3 || ctx.family === "exceptional";
  const lamps = lampsLit(ctx) || scene === "home";
  if (part !== "small") plainDecor(run, "maypole", null, "top-right", 6);
  if (fog && !street && card) plainDecor(run, "lamp", card, "top-left", 4, true); else dropDecor(run, "lamp");

  const g = room === "bottom" ? { c: null, x0: 0, x1: innerWidth, y: innerHeight - 2 } : { c: card, x0: card.l, x1: card.r, y: card.top };
  const width = g.x1 - g.x0, speed = Math.max(34, width / 14) * (look.hurry ? 1.3 : 1);

  await castPass(run, { side: 1, legs: g.c ? [g] : null, speed, cycle: 1200 }, async (C) => {
    const at = (a, x, y = g.y) => C.at(a, x, y);
    // the sheet for the way a figure faces
    const face = (a, d) => {
      const key = a.who === "oss" ? ossKey(ctx, d) : personKey(a.who, a.v, windy, d);
      const sp = S[a.who === "oss" && a.shed && key === "ossSnow" ? "oss" : key];
      if (a.strips[0] && a.strips[0].getAttribute("src") !== sp.url) a.strips[0].src = sp.url;
    };
    const pose = (a, name, d = a.d) => { face(a, d); C.pose(a, a.who === "oss" ? (typeof name === "number" ? name : OSS[name]) : IDX[a.who][name], d); };
    const walking = (a, prefix, d, ms = 1200) => {
      face(a, d);
      C.cycle(a, a.who === "oss" ? 0 : IDX[a.who][`${prefix}0`], 4, prefix === "q" ? 2000 : ms, d);
    };
    const make = (who, coats = false) => {
      const vv = coats ? "n" : v;
      const a = C.actor(who === "oss" ? S[ossKey(ctx, 1)] : S[personKey(who, vv, windy, 1)], who);
      a.who = who;
      a.v = vv;
      a.walkAs = "w";
      a.el.style.opacity = "0";
      C.place(a, -300, g.y);
      if (who !== "oss") {
        LOOKS.dress(run, a.el, look, { strips: { snow: vv === "c" && ctx.family === "snow" ? S[`${who}Snow`] : null }, brow: [8, WHO[who].top * 2 + 4] });
        a.strips = a.el.querySelectorAll("img.st");
        if (look.breath) follow(run, a.el, (p, el) => {
          const now = performance.now();
          if (now < (a.breathAt || 0) || !shown(el)) return;
          a.breathAt = now + 1500 + Math.random() * 500;
          puffAt(p.x + p.d * 8, p.top + WHO[who].top * 2 + 14, p.d);
        }, 150);
      }
      return a;
    };
    const stage = (el) => { if (!C.tied) el.dataset.sfFixed = ""; return el; };
    const float = (sp, x, y, o) => { if (!C.halted && !run.dead) rise(run, run.stage, sp, x, y, { clear: C.tied, ...o }); };
    const puffAt = (x, y, d) => float(S.puffB, x, y, { up: 7, dx: d * 8, ms: 1100 });
    const note = (a, o = {}) => float(S.tune, a.x + a.d * 6, g.y - (a.who === "girl" ? 38 : 48), { up: 26, ms: 1800, ...o });
    // little pictures thrown outwards from (x, y): a ring of drops or snow
    const ring = (sp, x, y, rad = 56) => {
      if (C.halted || run.dead) return;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2, el = stage(frameEl(sp, 0, 0, 0, { attrs: `data-ring="${sp === S.wetdrop ? "drop" : "snow"}"` }));
        run.stage.appendChild(el);
        const p = (r, dy) => ({ transform: `translate(${Math.round(x + Math.cos(a) * r - sp.w / 2)}px,${Math.round(y + Math.sin(a) * r * 0.35 + dy)}px)` });
        run.fx(el, [{ ...p(24, 0), opacity: 1 }, { ...p(rad, -6), opacity: 1, offset: 0.6 }, { ...p(rad + 12, 14), opacity: 0 }], { duration: 1100, fill: "both" })
          .finished.then(() => el.remove(), () => el.remove());
      }
    };
    const fade = async (a, x, from, to, ms = 400) => { C.place(a, x, a.y > -200 ? a.y : g.y); await $(C.move(a.el, [{ ...at(a, x), opacity: from }, { ...at(a, x), opacity: to }], ms)); };
    const appear = async (a, x, d, name = "stand") => { C.place(a, x, g.y, d); pose(a, name, d); await fade(a, x, 0, 1); };
    // walk to x, facing d (backwards where d is not the way it goes)
    const go = async (a, x, d, v1 = a.speed, prefix = a.walkAs, after = "stand") => {
      const x0 = a.x, ms = (Math.abs(x - x0) / v1) * 1000;
      if (ms > 30) {
        walking(a, prefix, d);
        a.x = x;
        await $(C.move(a.el, [at(a, x0), at(a, x)], ms));
      }
      if (after) pose(a, after, d);
    };
    const edgeX = (a, d, end) => { const half = Math.min(HALF[a.who], width / 2); return (d > 0) === (end === "start") ? g.x0 + half : g.x1 - half; };
    const vanish = async (a) => { await fade(a, a.x, 1, 0); a.walk.forEach((w) => w.cancel()); a.el.remove(); };
    // off the far end going d: each walks there and fades out
    const leave = async (a, d, v1 = a.speed, prefix = a.walkAs) => { await go(a, edgeX(a, d, "end"), d, v1, prefix, null); await vanish(a); };
    // a row going d, list[0] in front at leadX, each off[i] px behind it: they
    // come in one after another at the start end and walk as one
    const enter = async (list, leadX, d, v1) => {
      const T = Math.abs(leadX - edgeX(list[0].a, d, "start")) / v1;
      await $(Promise.all(list.map(async ({ a, off, back, prefix }) => {
        const to = leadX - d * off, from = edgeX(a, d, "start"), wait = Math.max(0, T - Math.abs(to - from) / v1);
        await $(C.wait(wait * 1000));
        C.place(a, from, g.y, back ? -d : d);
        walking(a, prefix || a.walkAs, back ? -d : d);
        const travel = (Math.abs(to - from) / v1) * 1000;
        a.x = to;
        await $(C.move(a.el, [{ ...at(a, from), opacity: 0 }, { ...at(a, from + (to - from) * Math.min(0.25, 350 / Math.max(1, travel))), opacity: 1, offset: Math.min(0.25, 350 / Math.max(1, travel)) }, { ...at(a, to), opacity: 1 }], Math.max(400, travel)));
        pose(a, "stand", back ? -d : d);
      })));
    };
    // the offsets of a row from the half widths, gap px between
    const offsets = (list, gap = 4) => { let off = 0; return list.map((m, i) => { if (i) off += HALF[list[i - 1].a.who] + HALF[m.a.who] + (m.gap != null ? m.gap : gap); return { ...m, off }; }); };
    const hop = async (a, h, ms = 700) => { await $(C.move(a.el, [at(a, a.x), { ...at(a, a.x, g.y - h), offset: 0.45 }, at(a, a.x)], ms, "ease-in-out")); };
    const hold = (ms) => $(C.wait(ms));
    // one beat: the drummer's stick falls and the thump is seen
    const thumpAt = (x, y) => float(S.thump, x, y, { up: 10, ms: 700, dx: 0 });

    // ---- the foot of the screen
    if (room === "bottom") {
      const bottomDay = !D.st.home && part !== "small" && part !== "dawn";
      if (scene === "home") diaryMark(D, "home");
      const d = 1, v1 = Math.max(40, width / 16);
      let list;
      if (part === "small") list = ["girl", "elder", "teaser", "drummer", "accordion"].map((w) => ({ a: make(w, true), prefix: "w", gap: w === "elder" ? -3 : 3 }));
      else if (part === "dawn") list = [{ a: make("elder"), prefix: "b" }, { a: make("girl"), prefix: "f" }];
      else if (bottomDay || scene === "home") list = [{ a: make("teaser"), back: 1 }, { a: make("oss"), gap: 14 }, { a: make("drummer") }];
      else list = [{ a: make("girl"), prefix: "q" }, { a: make("elder") }];
      for (const m of list) m.a.walkAs = m.prefix || "w";
      const row = offsets(list, 6), len = row[row.length - 1].off;
      await enter(row, Math.min(g.x1 - 30, g.x0 + len + 40), d, v1);
      if (part === "small") {
        await sing(row.map((m) => m.a), 6000);
      }
      await $(Promise.all(row.map(async (m) => { const a = m.a; await go(a, edgeX(a, d, "end"), m.back ? -d : d, v1, a.walkAs, null); await vanish(a); })));
      return;
    }

    // ---- the night's singing: mouths and notes, the girl's eyes fall shut
    async function sing(five, ms) {
      const girl = five.find((a) => a.who === "girl"), t0 = performance.now();
      for (let k = 0; performance.now() - t0 < ms; k++) {
        for (const [i, a] of five.entries()) {
          if (a === girl) pose(a, performance.now() - t0 < ms * 0.3 ? `sing${k % 2}` : `shut${k % 2}`);
          else pose(a, `sing${a.who === "elder" ? k % 2 : (k + i) % 2}`);
        }
        note(five[k % five.length]);
        await hold(600);
      }
    }

    // the street's door, at the left end
    const openDoor = (o) => {
      const d = doorDecor(run, card, o), b = firstBox(d);
      return b ? { x: b.x + b.w / 2, x1: b.x + b.w, w: b.w } : { x: g.x0 + 52, x1: g.x0 + 104, w: 104 };
    };

    if (scene === "singing") {
      const full = room !== "three", door = openDoor({ boughs: 0, lamp: fog ? 1 : 0 });
      plainDecor(run, "window", card, "top-right", 6, true);
      const who = full ? ["accordion", "drummer", "teaser", "elder", "girl"] : ["accordion", "elder", "girl"];
      const five = who.map((w) => make(w, true));
      // close together before the door, the old man just behind the girl
      const step = full ? Math.min(30, (g.x1 - door.x1 - 24) / 4) : 30;
      const x0 = full ? door.x1 + 10 : g.x0 + 46;
      const xs = five.map((a, i) => x0 + i * step + (a.who === "girl" ? 22 - step : 0));
      await $(Promise.all(five.map(async (a, i) => {
        await hold(i * 800);
        C.place(a, g.x1 - HALF[a.who], g.y, -1);
        walking(a, "w", -1);
        await $(C.move(a.el, [{ ...at(a, a.x), opacity: 0 }, { ...at(a, a.x), opacity: 1 }], 300));
        await go(a, xs[i], -1, speed * 1.5, "w", null);
        pose(a, "sing0", 1);
      })));
      await sing(five, 13000);
      await $(Promise.all(five.map(async (a, i) => { await hold((five.length - 1 - i) * 500); await leave(a, 1, speed * 1.5); })));
      return;
    }

    if (scene === "dressing") {
      const door = openDoor({ boughs: card.r - card.l >= 300 ? 2 : 0, flowers: 0, limp: windy ? 2 : 0, ladder: 1, f: 0, lamp: fog ? 1 : 0 });
      const narrow = door.w < 60, ladderX = narrow ? g.x0 + 18 : door.x + 36;
      const boughs = run.ob.door && run.ob.door.data.boughs != null ? (narrow ? 0 : 2) : 0;
      const elder = make("elder"), girl = make("girl"), acc = make("accordion");
      const girlX = ladderX + 30, accX = Math.min(g.x1 - 22, girlX + (narrow ? 62 : 90));
      const come = async (a, x, prefix, after, delay) => {
        await hold(delay);
        C.place(a, g.x1 - HALF[a.who], g.y, -1);
        walking(a, prefix, -1);
        await $(C.move(a.el, [{ ...at(a, a.x), opacity: 0 }, { ...at(a, a.x), opacity: 1 }], 300));
        await go(a, x, -1, speed * 1.4, prefix, after);
      };
      await $(Promise.all([
        come(elder, ladderX, "b", "hold", 0),
        come(girl, girlX, "f", "bunch", 900),
        come(acc, accX, "w", "stand", 2100),
      ]));
      // up the short ladder with the bough
      const climb = async (from, to, names) => {
        for (let i = 1; i <= 3; i++) {
          pose(elder, names[i % 2], -1);
          const y0 = g.y - from - ((to - from) * (i - 1)) / 3, y1 = g.y - from - ((to - from) * i) / 3;
          await $(C.move(elder.el, [at(elder, ladderX, y0), at(elder, ladderX, y1)], 350));
        }
        elder.y = g.y - to;
      };
      await climb(0, 22, ["climb0", "climb1"]);
      for (let i = 0; i < 4; i++) { pose(elder, `tie${i % 2}`, narrow ? -1 : 1); await hold(450); }
      setDoor(run, { boughs: boughs + 1 });
      pose(elder, "tied", narrow ? -1 : 1);
      await hold(500);
      // the girl hands up the flowers one by one
      const tune = safe(async () => {
        await hold(400);
        for (let i = 0; i < 4; i++) { pose(acc, "open", 1); note(acc); await hold(550); pose(acc, "shut", 1); await hold(350); }
        for (let i = 0; i < 6; i++) {
          pose(acc, `shake${i % 2}`, 1);
          if (i % 2) for (const k of [-1, 1]) float(S.wetdrop, acc.x + k * 14, g.y - 4, { up: -2, dx: k * 10, ms: 700 });
          await hold(220);
        }
        pose(acc, "stand", 1);
      });
      for (let i = 1; i <= 3; i++) {
        pose(girl, "give", -1);
        pose(elder, "take", 1);
        await hold(900);
        pose(elder, "took", 1);
        pose(girl, "gave", -1);
        await hold(400);
        pose(girl, "bunch", -1);
        pose(elder, "place", narrow ? -1 : 1);
        await hold(700);
        setDoor(run, { flowers: i });
        pose(elder, "tied", narrow ? -1 : 1);
        await hold(400);
      }
      await tune;
      // each at its own work, turned away, until the drum behind the door
      pose(girl, "bunch", 1);
      pose(acc, "shut", 1);
      pose(elder, "tied", 1);
      await hold(900);
      thumpAt(door.x, g.y - 36);
      await hold(350);
      pose(girl, "bunch", -1);
      pose(acc, "stand", -1);
      pose(elder, "stand", -1);
      await hold(2200);
      await climb(22, 0, ["climbE0", "climbE1"]);
      await $(Promise.all([leave(acc, 1, speed * 1.4), safe(async () => { await hold(500); await leave(girl, 1, speed * 1.4, "f"); }), safe(async () => { await hold(1300); await leave(elder, 1, speed * 1.4); })]));
      return;
    }

    if (scene === "quiet") {
      const door = openDoor({ boughs: card.r - card.l >= 300 ? 3 : 1, flowers: 3, limp: windy ? 2 : 1, ladder: 0, f: 0, lamp: lamps ? 1 : 0 });
      const who = room === "three" ? ["elder", "girl", "accordion"] : ["elder", "drummer", "accordion", "teaser", "girl"];
      const list = who.map((w) => ({ a: make(w), prefix: w === "girl" ? "q" : w === "accordion" ? "s" : w === "teaser" ? "v" : "w" }));
      const v1 = Math.max(24, width / 15);
      await $(Promise.all(list.map(async (m, i) => {
        const a = m.a;
        a.walkAs = m.prefix;
        await hold(i * (1500));
        const from = Math.min(door.x, g.x0 + 60);
        C.place(a, from, g.y, 1);
        walking(a, m.prefix, 1);
        await $(C.move(a.el, [{ ...at(a, from), opacity: 0 }, { ...at(a, from), opacity: 1 }], 500));
        await go(a, edgeX(a, 1, "end"), 1, v1, m.prefix, null);
        await vanish(a);
      })));
      return;
    }

    // ---- the 'Oss
    const oss = make("oss"), teaser = make("teaser"), drummer = make("drummer");
    const all = room !== "three", acc = all ? make("accordion") : null, elder = all ? make("elder") : null, girl = all ? make("girl") : null;
    const rest = [drummer, acc, elder, girl].filter(Boolean);
    const whirlFrames = storm ? [0, 1, 2, 1] : [0, 1, 2, 3];
    const whirl = async (ms, step = 340) => {
      const t0 = performance.now();
      for (let k = 0; performance.now() - t0 < ms; k++) {
        const ang = whirlFrames[k % 4];
        pose(oss, OSS.whirl + ang, oss.d);
        if (k % 3 === 0) {
          if (rain) ring(S.wetdrop, oss.x, g.y - 24);
          if (ctx.family === "snow" && !oss.shed) { oss.shed = true; ring(S.flake, oss.x, g.y - 36); }
        }
        pose(teaser, `c${k % 4}`, teaser.d);
        await hold(step);
      }
      pose(oss, "stand");
      pose(teaser, "stand");
    };

    if (scene === "out") {
      const door = openDoor({ boughs: 3, flowers: 3, limp: windy ? 2 : 0, ladder: 0, f: 0, lamp: fog ? 1 : 0 });
      const ox = door.x, v1 = speed;
      const tx = Math.min(g.x1 - 30, ox + 76);
      C.place(teaser, g.x1 - HALF.teaser, g.y, -1);
      walking(teaser, "w", -1);
      await $(C.move(teaser.el, [{ ...at(teaser, teaser.x), opacity: 0 }, { ...at(teaser, teaser.x), opacity: 1 }], 350));
      await go(teaser, tx, -1, v1 * 1.3, "w", "c1");
      await hold(900);
      for (let i = 0; i < 3; i++) { thumpAt(ox, g.y - 36); await hold(600); }
      setDoor(run, { f: 1 });
      await hold(600);
      setDoor(run, { f: 2 });
      await hold(1000);
      C.place(oss, ox, g.y, 1);
      pose(oss, "head", 1);
      await $(C.move(oss.el, [{ ...at(oss, ox), opacity: 0 }, { ...at(oss, ox), opacity: 1 }], 700));
      await hold(900);
      pose(oss, "half", 1);
      await hold(900);
      pose(oss, "tilted", 1);
      await hold(1500);
      pose(oss, "stand", 1);
      await hold(700);
      // she steps back, it follows
      const far = g.x1 - HALF.teaser;
      const lead = Math.max(tx, Math.min(far, ox + 150));
      await $(Promise.all([go(teaser, lead, -1, v1 * 0.8, "w"), go(oss, Math.min(lead - 74, ox + 78), 1, v1 * 0.8)]));
      await appear(drummer, ox - 16, 1, "stand");
      await hold(700);
      await $(Promise.all([
        leave(teaser, 1, v1 * 0.8).then(() => true),
        safe(async () => { await hold(300); await go(oss, g.x1 - HALF.oss - 34, 1, v1 * 0.8); await leave(oss, 1, v1 * 0.8); }),
        // the door shuts only when the last of them is well clear of it
        safe(async () => { await hold(1200); await go(drummer, door.x1 + 20, 1, v1 * 0.8); setDoor(run, { f: 0 }); await leave(drummer, 1, v1 * 0.8); }),
      ]));
      return;
    }

    // the row, the Teaser walking backwards in front; in sink the girl is
    // next behind the 'Oss
    const order = scene === "sink" || scene === "home" ? [girl, drummer, acc, elder] : [drummer, acc, elder, girl];
    const d = scene === "home" ? -1 : 1;
    const row = offsets([{ a: teaser, back: 1 }, { a: oss, gap: 12 }, ...order.filter(Boolean).map((a, i) => ({ a, gap: i ? 0 : 8 }))]);
    const len = row[row.length - 1].off + HALF[row[row.length - 1].a.who] + HALF.teaser;
    const slack = Math.max(0, width - len);
    let leadX = d > 0 ? g.x0 + Math.min(width - HALF.teaser, len - HALF.teaser + slack * 0.4) : g.x1 - Math.min(width - HALF.teaser, len - HALF.teaser + slack * 0.3);
    const followers = [elder, girl].filter(Boolean);
    const playing = (dd) => { walking(drummer, "w", dd); if (acc) walking(acc, "w", dd); };
    const still = (dd) => { pose(drummer, "still", dd); if (acc) pose(acc, "shut", dd); for (const a of followers) pose(a, "stand", dd); };
    const notes = (ms, gap = 700, o = {}) => safe(async () => {
      const t0 = performance.now();
      for (let k = 0; performance.now() - t0 < ms; k++) { note(rest[k % rest.length], o); await hold(gap); }
    });
    // the drum at her hip, its beat seen with the raised arms
    const dancing = (ms) => safe(async () => {
      const t0 = performance.now();
      for (let k = 0; performance.now() - t0 < ms; k++) {
        pose(drummer, k % 2 ? "hit" : "stand", d);
        if (acc) pose(acc, k % 2 ? "open" : "shut", d);
        for (const a of followers) { pose(a, `up${k % 2}`, d); hop(a, 7, 420).catch(() => {}); }
        await hold(450);
      }
    });
    const shift = (list, dx, v1, prefix) => Promise.all(list.map((a) => go(a, a.x + d * dx, a === teaser ? -d : d, v1, prefix || a.walkAs)));
    // as far as there is room to the far end
    const free = () => Math.max(0, d > 0 ? g.x1 - HALF.teaser - teaser.x : teaser.x - g.x0 - HALF.teaser);
    const offEnd = () => $(Promise.all(row.map(async ({ a, back }) => { await go(a, edgeX(a, d, "end"), back ? -d : d, speed * 1.2, a.walkAs, null); await vanish(a); })));

    if (scene === "home") {
      diaryMark(D, "home");
      if (room !== "door") {
        await enter(row, leadX, d, speed);
        await whirl(2400);
        const bit = Math.min(30, free());
        await $(shift([teaser, oss, ...rest], bit, 20));
        await offEnd();
        return;
      }
      const door = openDoor({ boughs: 3, flowers: 3, limp: windy ? 2 : 0, ladder: 0, f: 0, lamp: 1 });
      // the Teaser reaches the door, everybody behind her
      leadX = door.x + 4;
      await enter(row, leadX + 40, d, speed * 0.9);
      setDoor(run, { f: 2 });
      await hold(700);
      // she goes in first, and the 'Oss comes on to the door
      await $(Promise.all([
        safe(async () => { await go(teaser, door.x, -1, speed * 0.8); await vanish(teaser); }),
        shift([oss, ...rest], Math.max(0, oss.x - (door.x + 34)), speed * 0.6),
      ]));
      // at the door it turns once more all the way round, to everyone
      for (const k of [0, 1, 2, 3, 0]) {
        pose(oss, OSS.whirl + k, 1);
        if (rain && k === 1) ring(S.wetdrop, oss.x, g.y - 24);
        if (ctx.family === "snow" && !oss.shed) { oss.shed = true; ring(S.flake, oss.x, g.y - 36); }
        await hold(800);
      }
      pose(oss, "stand", 1);
      await hold(1000);
      // and backs in, the little head last
      walking(oss, "w", 1);
      const x0 = oss.x;
      oss.x = door.x;
      await $(C.move(oss.el, [at(oss, x0), at(oss, door.x)], Math.max(600, (Math.abs(x0 - door.x) / 30) * 1000)));
      for (const f of ["tilted", "half", "head"]) { pose(oss, f, 1); await hold(800); }
      await vanish(oss);
      setDoor(run, { f: 1 });
      await hold(500);
      setDoor(run, { f: 0 });
      await hold(700);
      await go(girl, Math.min(girl.x, door.x + 40), -1, speed * 0.8);
      for (let i = 0; i < 8; i++) { pose(girl, `wave${i % 2}`, -1); await hold(350); }
      pose(girl, "stand", -1);
      await $(Promise.all(rest.map(async (a, i) => { await hold((rest.length - 1 - i) * 250); await leave(a, 1, speed * 1.3); })));
      return;
    }

    // fog: it comes out of the grey head first
    // (in sink she needs room to step back from the little head)
    if (scene === "sink") leadX = Math.min(leadX, g.x1 - HALF.teaser - 8);
    if (!fog) await enter(row, leadX, d, speed);
    else {
      await enter(row.filter((m) => m.a !== oss), leadX, d, speed);
      const x = leadX - d * row[1].off, rest2 = make("oss");
      // the head clear, and from the same moment all of it pale behind
      C.place(oss, x, g.y, d);
      pose(oss, "peek", d);
      C.place(rest2, x, g.y, d);
      pose(rest2, "stand", d);
      await Promise.all([fade(oss, x, 0, 1, 900), fade(rest2, x, 0, FAINT, 900)]);
      await hold(900);
      await fade(rest2, x, FAINT, 1, 1800);
      pose(oss, "stand", d);
      oss.el.style.opacity = "1";
      rest2.el.remove();
    }

    if (scene === "dance") {
      // 1: she leads, half turned, the stick low; it sways after
      playing(d);
      const n1 = notes(5000);
      await $(shift([teaser, oss, ...rest], Math.min(free() * 0.5, 40), 9));
      walking(oss, "w", d);
      await hold(2600);
      pose(oss, "stand", d);
      await n1;
      // 2: she draws a circle in the air, it whirls
      await whirl(6000);
      // 3: drum and accordion, the followers' arms raised
      await $(Promise.all([dancing(5600), notes(5600, 500), safe(async () => { for (let i = 0; i < 4; i++) { walking(oss, "w", d); await hold(1400); } pose(oss, "stand", d); })]));
      still(d);
      pose(drummer, "stand", d);
      // 4: it stops short, nose to nose with her
      await go(oss, teaser.x - d * 68, d, speed * 1.8);
      pose(teaser, "lean", -d);
      await hold(1200);
      for (let i = 0; i < 2; i++) { pose(oss, "snap", d); await hold(450); pose(oss, "stand", d); await hold(450); }
      await hold(900);
      for (let i = 0; i < 6; i++) { pose(teaser, `laugh${i % 2}`, -d); await hold(300); }
      pose(teaser, "stand", -d);
      playing(d);
      await offEnd();
      return;
    }

    // ---- sink
    // 1: the song slows, the notes come low and far apart
    const slow = notes(6500, 2000, { up: 12, ms: 2600 });
    pose(drummer, "still", d);
    pose(teaser, "side", -d);
    for (const a of followers) pose(a, "stand", d);
    for (const [f, ms] of [[OSS.whirl, 900], [OSS.stand, 1100], ["sinkA", 1500], ["sinkB", 1500], ["sinkC", 1300]]) {
      pose(oss, f, d);
      await hold(ms);
    }
    await slow;
    pose(oss, "flat", d);
    // 2: she kneels by it, lays the stick down and strokes the black cloth
    await go(teaser, oss.x + d * 52, -d, speed * 0.7, "v", "side");
    still(d);
    if (girl) pose(girl, "breath", d);
    pose(teaser, "lay", -d);
    await hold(900);
    for (let i = 0; i < 12; i++) { pose(teaser, `stroke${[0, 1, 2, 1][i % 4]}`, -d); await hold(450); }
    pose(teaser, "lay", -d);
    await hold(600);
    // up again, and back out of the little head's way
    pose(teaser, "side", -d);
    await go(teaser, oss.x + d * 78, -d, speed * 0.8, "v", "side");
    // 3: one beat of the drum, then all at once
    pose(drummer, "hit", d);
    thumpAt(drummer.x + d * 8, g.y - 44);
    await hold(550);
    pose(teaser, "jump", -d);
    pose(oss, "leap", d);
    pose(drummer, "jump", d);
    if (acc) pose(acc, "jump", d);
    for (const a of followers) pose(a, "jump", d);
    for (const a of rest) note(a, { up: 44, ms: 1500 });
    note(teaser, { up: 44 });
    if (rain) ring(S.wetdrop, oss.x, g.y - 40);
    if (ctx.family === "snow") { oss.shed = true; ring(S.flake, oss.x, g.y - 50); }
    await $(Promise.all([hop(oss, 34, 1500), hop(teaser, 14, 900)]));
    // 4: everybody jumps with it
    for (let i = 0; i < 3; i++) {
      pose(oss, i % 2 ? "stand" : "leap", d);
      pose(teaser, "jump", -d);
      pose(drummer, i % 2 ? "hit" : "jump", d);
      for (const a of followers) pose(a, i % 2 ? "up0" : "jump", d);
      for (const a of rest) note(a);
      await $(Promise.all([teaser, oss, ...rest].map((a) => hop(a, a === oss ? 20 : 12, 650))));
    }
    pose(oss, "stand", d);
    // she steps back from the little head
    await go(teaser, Math.min(g.x1 - HALF.teaser, Math.max(g.x0 + HALF.teaser, oss.x + d * 78)), -d, speed * 0.7, "w");
    still(d);
    pose(drummer, "stand", d);
    if (girl && ctx.temperature >= 25) {
      pose(girl, "pick", d);
      await hold(800);
      for (let i = 0; i < 12; i++) { pose(girl, `fan${i % 2}`, d); await hold(300); }
      pose(girl, "pick", d);
      await hold(600);
      pose(girl, "stand", d);
    } else await hold(900);
    playing(d);
    await offEnd();
  });
}

defineSeason({
  id: "obby-oss-gb",
  name: "'Obby 'Oss",
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.fixedMoved(5, 1, 0, 1),
  region: "Cornwall",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { phase: "afternoon", rising: false },
    actor: { name: "teaser", select: '[data-sf-actor="teaser"]' },
  },
  internals: { ART, sprites, OB_PAL, OSS_PAL, OSS, POSES, IDX, WHO, HALF, SCENES, sceneOf, planOf, partOfDay, roomFor, playedAs, lookKey, ossKey, personKey, personRows, ossRows, ossSheet },
});
