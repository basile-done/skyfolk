// korindjanje-rs: Korinđanje, 6 January, Christmas Eve (Serbia, Vojvodina; a family goes from gate to gate and sings for walnuts, and at home shares them out)
//
// The scenes: in the small hours "dog" (he howls before the shut gate); in
// the afternoon "setout" (the empty bag) then "street" (not yet: the song
// first); at dusk "gate" (the smallest sings at last), then "flats" (two
// doors on a stair) and "gate" in turn; in the evening "lastgate" (the full
// bag, the empty bowl, a coin) then "home" (the sharing). Where the date has
// no night, dusk plays gate, flats, lastgate and then home.
//
// Every figure is drawn facing right and mirrored by the card. What a person
// carries of his own (the bowl) is part of his frames; what changes hands or
// is put down is a picture of its own, pinned with wearFrame or thrown with
// C.toss. No umbrellas: hoods and hats are drawn by the show.

const KR_PAL = {
  ...PAL, S: "#d99a74", m: "#6e1f24", q: "#e8737a", // skin's shade, a mouth, a tongue
  R: "#c43b36", T: "#8f2624", B: "#3f6fc4", C: "#2b4e8f", // the red coat, the blue hat
  G: "#3f8a4a", H: "#2a5f33", O: "#e8862a", P: "#b35f14", // the green jacket, the orange hat
  Y: "#f4c928", Z: "#c2971a", U: "#4a7ae0", // the yellow suit, the blue mittens
  F: "#7b808c", E: "#585d68", N: "#7a4f2c", I: "#553519", // the grey coat, the brown hat
  V: "#8a57a8", W: "#66397f", A: "#f4f2ea", c: "#d5d2c6", // the purple cardigan, the white apron and shirt
  K: "#8a5a34", J: "#63401f", M: "#a9aeb8", Q: "#e86fa0", D: "#bf4a7c", X: "#4d86c9", x: "#335f96", // brown waistcoat, grey hair, pink and blue jumpers
  L: "#3c4152", h: "#c9a26b", i: "#a37c48", j: "#e6c795", // trousers; the planks
  z: "#f6c65a", f: "#33405f", p: "#e9e2cc", t: "#c8bd9b", // a lit and a dark pane; the bag's cloth
  1: "#b9793c", 2: "#8a5422", 3: "#3b1f3a", 4: "#d8d5c8", 5: "#9fb0c8", 6: "#eef4fc", 7: "#c9bfae", // walnuts, plums, the dog's shade; breath; the wall
};

// ---- the people. Art px on a grid GW wide, the figure's middle in column CX,
// its feet on the last row. A hand is [x from the middle, rows above the floor].
const GW = 30, CX = 14, KH = 38;
const PEOPLE = {
  girl: { h: 24, leg: 6, hw: 4, coat: "R", shade: "T", legs: "L", hair: "a", hat: "knit", hc: "B", hs: "C", hood: "R", plait: true },
  boy: { h: 22, leg: 5, hw: 4, coat: "G", shade: "H", legs: "L", hair: "O", hairC: "#c65a22", hat: "bobble", hc: "O", hs: "P", hood: "G", glasses: true },
  small: { h: 18, leg: 2, hw: 6, coat: "Y", shade: "Z", legs: "Y", hair: "a", hat: "hood", hc: "Y", hs: "Z", hood: "Y", mitt: "U", suit: true },
  father: { h: 32, leg: 9, hw: 5, coat: "F", shade: "E", legs: "L", hair: "k", hat: "brim", hc: "N", hs: "I", hood: "F", beard: true, long: true },
  woman: { h: 26, leg: 5, hw: 6, coat: "V", shade: "W", legs: "L", hair: "M", bun: true, apron: true, skirt: true },
  man: { h: 28, leg: 7, hw: 5, coat: "K", shade: "J", legs: "L", hair: "M", bald: true, tache: true, shirt: true },
  young: { h: 27, leg: 7, hw: 4, coat: "Q", shade: "D", legs: "L", hair: "k", bob: true },
  tall: { h: 31, leg: 9, hw: 4, coat: "X", shade: "x", legs: "L", hair: "a", crop: true },
};

function krArm(g, sx, sy, hx, hy, p, o) {
  const ex = Math.round((sx + hx) / 2) + (hx >= sx ? -1 : 1) * (Math.abs(hx - sx) < 4 ? 1 : 0), ey = Math.round((sy + hy) / 2) + 1;
  for (const [dx, dy, c] of [[0, 0, p.coat], [1, 0, p.coat], [0, 1, p.shade]]) {
    line(g, sx + dx, sy + dy, ex + dx, ey + dy, c);
    if (o.rolled) { line(g, ex + dx, ey + dy, hx + dx, hy + dy, "s"); } else line(g, ex + dx, ey + dy, hx + dx, hy + dy, c);
  }
  const c = p.mitt || "s", n = p.mitt ? 3 : 2;
  for (let dx = 0; dx < n; dx++) for (let dy = 0; dy < n; dy++) px(g, hx + dx, hy + dy, c);
  if (p.mitt) px(g, hx + (hx > sx ? 3 : -1), hy + 1, c); // the mitten's thumb
}
// A flat hand held up, its thumb toward the body: "not yet".
function krPalm(g, [x, y]) {
  const [P, L] = pen(g);
  for (let row = y - 2; row <= y + 1; row++) L(x, x + 3, row, "s");
  for (let row = y - 5; row <= y - 3; row++) { P(x, row, "s"); P(x + 1, row, "S"); P(x + 2, row, "s"); P(x + 3, row, "S"); } // fingers
  P(x - 2, y - 2, "s"); P(x - 1, y - 1, "s"); P(x - 1, y, "s"); // the thumb
}
// A hand against a face, rimmed so that it is seen on the skin.
function krCheek(g, [x, y]) {
  const [P, L] = pen(g);
  L(x, x + 2, y - 2, "s"); P(x + 2, y - 3, "s");
  for (let row = y - 1; row <= y + 2; row++) { L(x, x + 2, row, "s"); P(x + 3, row, "S"); }
  L(x, x + 2, y + 3, "S"); L(x + 1, x + 2, y, "S");
}

// The head: 9 × 9 round, its left edge at x0, its top at y0, facing right.
function krHead(g, p, q, x0, y0, o) {
  const [P, L, V] = pen(g), c = x0 + 4;
  [5, 7, 9, 9, 9, 9, 9, 7, 5].forEach((w, i) => L(c - (w >> 1), c + (w >> 1), y0 + i, "s"));
  V(x0, y0 + 3, y0 + 6, "S");
  const hood = o.hoodUp, hat = !hood && !o.bare && p.hat && p.hat !== "hood";
  // hair
  if (p.bald) { V(x0, y0 + 3, y0 + 5, p.hair); V(x0 + 1, y0 + 4, y0 + 6, p.hair); P(c + 1, y0 + 1, "j"); }
  else { L(c - 2, c + 2, y0, p.hair); L(c - 3, c + 3, y0 + 1, p.hair); L(c - 4, c + 1, y0 + 2, p.hair); V(x0, y0 + 2, y0 + (p.bob ? 8 : 4), p.hair); V(x0 + 1, y0 + 2, y0 + (p.bob ? 7 : 3), p.hair); if (p.bob) V(x0 - 1, y0 + 3, y0 + 8, p.hair); }
  if (p === PEOPLE.boy) for (const [x, y] of [[c - 2, y0], [c, y0 - 1], [c + 2, y0]]) P(x, y, p.hair);
  if (p.bun) { L(c - 3, c, y0 - 1, p.hair); L(c - 4, c - 1, y0 - 2, p.hair); L(c - 3, c - 2, y0 - 3, p.hair); }
  // eyes and mouth
  const ey = y0 + 4 - (q.up ? 1 : 0), ex = [c - 1, c + 3];
  for (const x of ex) {
    if (q.mouth === 3) L(x - 1, x, ey - 1, "k"); // shut with laughing, apart
    else if (q.eyes) L(x - (x > c ? 0 : 1), x + (x > c ? 1 : 0), ey + 1, "k");
    else { P(x, ey, "k"); P(x, ey + 1, "k"); }
  }
  if (p.glasses) { for (const x of ex) { P(x - 1, ey, "M"); P(x - 1, ey + 1, "M"); P(x, ey - 1, "M"); P(x, ey + 2, "M"); P(x + 1, ey, "M"); P(x + 1, ey + 1, "M"); } P(c + 1, ey, "M"); }
  if (p.beard) {
    for (let y = y0 + 6; y <= y0 + 11; y++) { const s = y > y0 + 9 ? y - y0 - 9 : 0, w = o.wind * (y > y0 + 8 ? 2 : 0); L(x0 + s + w, x0 + 8 - s + w, y, "k"); }
    V(x0, y0 + 4, y0 + 6, "k");
    L(c, c + 2, y0 + 7, "m");
    if (q.mouth) L(c, c + 2, y0 + 8, "m");
  } else {
    const my = y0 + 6;
    if (p.tache) { L(c - 2, c + 4, my, "M"); P(c - 3, my + 1, "M"); }
    const m = my + (p.tache ? 1 : 0);
    if (!q.mouth) L(c + 1, c + 2, m + (p.tache ? 0 : 1), "m");
    else if (q.mouth === 1) { L(c + 1, c + 2, m, "m"); L(c + 1, c + 2, m + 1, "m"); }
    else if (q.mouth === 3) { L(c, c + 3, m, "m"); L(c + 1, c + 2, m + 1, "q"); } // laughing
    else { L(c, c + 2, m - 1, "m"); L(c - 1, c + 3, m, "m"); L(c - 1, c + 3, m + 1, "m"); L(c, c + 2, m + 2, "q"); }
  }
  // what is worn on it
  if (hat && p.hat === "brim") { L(c - 3, c + 3, y0 - 3, p.hc); L(c - 4, c + 4, y0 - 2, p.hc); L(c - 4, c + 4, y0 - 1, p.hc); L(c - 4, c + 4, y0, p.hs); L(c - 6, c + 6, y0 + 1, p.hc); }
  else if (hat) {
    L(c - 2, c + 2, y0 - 2, p.hc); L(c - 4, c + 3, y0 - 1, p.hc); L(c - 5, c + 4, y0, p.hc); L(c - 5, c + 4, y0 + 1, p.hc); L(c - 5, c + 5, y0 + 2, p.hs);
    for (let x = c - 4; x <= c + 4; x += 2) P(x, y0 + 2, p.hc);
    V(x0 - 1, y0 + 2, y0 + 3, p.hs);
    if (p.hat === "bobble") { L(c - 2, c, y0 - 5, "A"); L(c - 2, c, y0 - 4, "A"); L(c - 2, c, y0 - 3, "A"); }
    else P(c - 1, y0 - 3, p.hc);
  }
  if (hood || (p.hat === "hood" && !o.bare)) {
    L(c - 3, c + 2, y0 - 2, p.hood); L(c - 5, c + 4, y0 - 1, p.hood); L(c - 6, c + 5, y0, p.hood); L(c - 5, c + 5, y0 + 1, p.hood);
    V(x0 - 2, y0 + 1, y0 + 7, p.hood); V(x0 - 1, y0 + 1, y0 + 9, p.hood); V(x0, y0 + 2, y0 + 6, p.hood); V(x0 + 9, y0 + 2, y0 + 3, p.hood);
    L(c - 4, c + 1, y0 + 9, p.shade);
  }
  // snow heaped on the smallest one's hood
  if (o.heap && p === PEOPLE.small) { L(c - 4, c + 3, y0 - 2, "5"); L(c - 3, c + 2, y0 - 3, "6"); L(c - 2, c + 1, y0 - 4, "6"); L(c - 1, c, y0 - 5, "6"); }
  if (p.plait) {
    // braided: the strands cross, row by row, to a yellow tie and a tuft
    const at = (i) => x0 - (hood ? 1 : 0) - 1 + o.wind * Math.round(i / 3);
    for (let i = 0; i < 9; i++) { const x = at(i) - (i % 3 === 1 ? 1 : 0); L(x - 1, x, y0 + 6 + i, i % 3 === 2 ? "I" : "a"); }
    L(at(9) - 1, at(9), y0 + 15, "y"); P(at(10) - 1, y0 + 16, "a");
  }
}

// One person's frame. q: step (0, 1, 2), lean (the upper body, px forward),
// drop (the upper body lower), f, b (the front and back hand), eyes (shut),
// mouth, up (looking up), bf (the back arm in front). o: the variant.
function krPerson(kind, q, o) {
  const p = PEOPLE[kind], g = grid(GW, KH), [P, L, V] = pen(g);
  const lean = q.lean || 0, drop = q.drop || 0, floor = KH - 1, top = KH - p.h + drop, neck = top + 8;
  const hipY = floor - p.leg - 1 + Math.min(drop, p.leg - 2), sy = neck + 2, cx = CX + lean;
  const hand = (h) => [CX + h[0] + (h[0] > 0 ? 0 : -1), floor - h[1]];
  const wide = p.suit ? 7 : p.hw - 1;
  const dflt = p.suit ? [[9, 7], [-8, 7]] : [[p.hw + 1, p.h - 18], [-p.hw - 1, p.h - 18]];
  const f = hand(q.f || [dflt[0][0] + lean, dflt[0][1] - drop]), b = hand(q.b || [dflt[1][0] + lean, dflt[1][1] - drop]);
  const arm = (x, h) => krArm(g, x, sy, h[0], h[1], p, o);
  // legs and boots: a step parts them
  const spread = [2, 4, 1][q.step || 0];
  for (const d of [-1, 1]) {
    const foot = CX + d * spread + (d > 0 ? 1 : -1);
    for (let y = hipY; y <= floor - 2; y++) { const t = (y - hipY) / Math.max(1, floor - 2 - hipY), x = Math.round(CX + d * 2 + (foot - CX - d * 2) * t); L(x - 1, x + 1, y, p.legs); }
    L(foot - 1, foot + 2, floor - 1, p.suit ? "I" : "k"); L(foot - 1, foot + 2, floor, p.suit ? "I" : "k");
  }
  if (!q.bf) arm(cx - (p.suit ? 4 : 2), b);
  // the body: the coat leans from the hips to the shoulders
  const hem = p.long ? floor - 5 : p.skirt ? floor - 3 : hipY + 1;
  for (let y = neck + 1; y <= hem; y++) {
    const t = Math.min(1, Math.max(0, (y - neck) / Math.max(1, hipY - neck))), x = Math.round(cx + (CX - cx) * t);
    let w = y === neck + 1 ? wide - 1 : wide;
    if (p.suit) w = y < neck + 3 || y > hem - 1 ? 5 : 7;
    if (p.skirt && y > hipY - 2) w = wide + 1;
    const blow = y > hem - 4 && o.wind ? o.wind * 2 : 0;
    L(x - w + Math.min(0, blow), x + w + Math.max(0, blow), y, p.coat);
    L(x - w + Math.min(0, blow), x - w + 1 + Math.min(0, blow), y, p.shade);
    if (p.shirt) { L(x + 1, x + 2, y, "A"); if (y < neck + 4) L(x - 1, x + 3, y, "A"); }
    else if (o.open && !p.shirt && (p.hat || p.suit) && (!p.suit || y < hipY - 1)) { L(x + 2, x + 3, y, "A"); }
    else if (p.hat) { P(x + 2, y, p.shade); if (y % 3 === 0 && !p.suit) P(x + 3, y, "A"); }
    if (p.apron && y > neck + 5) L(x - 1, x + 4, y, "A");
  }
  if (p.apron) { V(cx - 1, neck + 2, neck + 5, "c"); V(cx + 4, neck + 2, neck + 5, "c"); }
  if (o.shoulder) { const c = o.shoulder === "snow" ? "6" : "x"; L(cx - wide + 1, cx + wide - 1, neck + 1, c); P(cx - wide + 1, neck + 3, c); P(cx + wide - 2, neck + 4, c); P(cx - 2, neck + 3, c); }
  if (p.suit && o.bare) L(cx - 5, cx + 2, neck + 1, "Z"); // the hood lies on his shoulders
  krHead(g, p, q, cx - 4 + (q.hx || 0), top + (q.hy || 0), o);
  if (q.bf) arm(cx - (p.suit ? 3 : 2), b);
  arm(cx + (p.suit ? 4 : 2), f);
  if (q.palm) krPalm(g, f);
  if (q.cheek) krCheek(g, b);
  if (o.shoulder === "snow") for (const x of [cx - wide - 1, cx + wide - 1]) { L(x, x + 2, neck + 2, "6"); L(x, x + 2, neck + 3, "5"); }
  return out(g);
}

// ---- the poses, by name, for each person. The first four are the walk, the
// next two the walk with something carried.
const walkOf = (q = {}) => [{ ...q, step: 1 }, { ...q }, { ...q, step: 2 }, { ...q }];
const BAG_F = [12, 10], BAG_B = [4, 10]; // the hands on the bag's two handles
const HELD = { f: BAG_F, b: BAG_B, bf: true };
function posesOf(kind) {
  const p = PEOPLE[kind], walk = walkOf();
  const set = { w0: walk[0], w1: walk[1], w2: walk[2], w3: walk[3] };
  const add = (o) => Object.assign(set, o);
  add({ c0: { step: 1 }, c1: { step: 2 }, stand: {}, sing: { mouth: 1 }, loud: { mouth: 2, lean: 3, hy: -1 } });
  if (kind === "girl") add({
    c0: { ...HELD, step: 1 }, c1: { ...HELD, step: 2 }, hold: HELD, holdSing: { ...HELD, mouth: 1 }, holdLoud: { ...HELD, mouth: 2, lean: 3, hy: -1 },
    hoist: { f: [9, 18], lean: 2 }, aw0: { f: [12, 16], b: [4, 16], bf: true, lean: -1, step: 1 }, aw1: { f: [12, 16], b: [4, 16], bf: true, lean: -1, step: 2 },
    shake1: { f: [17, 15], b: [7, 15], bf: true }, shake2: { f: [17, 12], b: [7, 12], bf: true },
    flatHang: { f: [8, 10] }, conduct: { f: [8, 10], b: [-9, 26], mouth: 1 }, conduct2: { f: [8, 10], b: [-8, 22], mouth: 1 },
    notyet: { f: [12, 14], b: [4, 9], bf: true, palm: true }, notyetSing: { f: [12, 14], b: [4, 9], bf: true, palm: true, mouth: 1 },
    floor: { f: [12, 8], b: [4, 8], bf: true, drop: 2 }, beside: { f: [17, 8], b: [9, 8], bf: true, drop: 2, lean: 2 },
    sling: { b: [-9, 14], lean: 2 }, slingSing: { b: [-9, 14], lean: 2, mouth: 1 }, sw0: { b: [-9, 14], lean: 2, step: 1 }, sw1: { b: [-9, 14], lean: 2, step: 2 },
    tail: { f: [9, 14], lean: -2 }, tw0: { f: [9, 14], lean: -2, step: 1 }, tw1: { f: [9, 14], lean: -2, step: 2 },
    arms: { f: [12, 16], b: [4, 16], bf: true, lean: -1 }, armsSing: { f: [12, 16], b: [4, 16], bf: true, lean: -1, mouth: 1 },
    reach: { f: [9, 11], lean: 2 }, put: { f: [11, 11], lean: 3 }, side: { b: [-9, 11], bf: true }, look: { eyes: 0, mouth: 0, hy: 0, lean: 1 },
  });
  if (kind === "boy") add({
    conduct: { f: [8, 24], mouth: 1 }, conduct2: { f: [9, 20], mouth: 1 },
    bend: { lean: 4, drop: 3, f: [11, 9] }, notyet: { f: [12, 14], palm: true }, notyetSing: { f: [12, 14], palm: true, mouth: 1 },
    sling: { f: [9, 14], lean: -2 }, slingSing: { f: [9, 14], lean: -2, mouth: 1 }, sw0: { f: [9, 14], lean: -2, step: 1 }, sw1: { f: [9, 14], lean: -2, step: 2 },
    lead: { b: [-9, 14], lean: 2 }, lw0: { b: [-9, 14], lean: 2, step: 1 }, lw1: { b: [-9, 14], lean: 2, step: 2 },
    reach: { f: [9, 11], lean: 2 }, put: { f: [11, 11], lean: 3 }, side: { b: [-9, 11], bf: true }, look: { lean: 1 },
  });
  if (kind === "small") add({
    chin: { hy: 3, eyes: 1 }, no1: { hy: 2, hx: -2, eyes: 1 }, no2: { hy: 2, hx: 2, eyes: 1 },
    up: { up: 1, hy: -1, hx: 1 }, shout: { f: [11, 16], b: [-11, 16], bf: true, eyes: 1, mouth: 2, hy: -1 },
    step: { step: 1 }, take: { f: [10, 9] }, shut: { f: [8, 9] },
    beat: { f: [11, 12] }, beat2: { f: [11, 8] }, open: { f: [9, 11] }, peer: { f: [9, 11], hy: 2, hx: 2 },
    dive: { drop: 0, lean: 0 }, look: { up: 1 },
  });
  if (kind === "father") add({ reach: { f: [12, 14], lean: 3 }, lift: { f: [10, 9], b: [4, 9], bf: true, lean: 4, drop: 3 }, open: { f: [10, 11], lean: 3, drop: 2 }, hoist: { f: [12, 18], lean: 2 }, look: { lean: 1 } });
  if (p.apron || p.tache) {
    const BOWL = { f: [6, 11] };
    add({
      bowl: BOWL, deaf: { ...BOWL, b: [-5, p.h - 7], bf: true, hx: 1 }, cheek: { ...BOWL, b: [-7, p.h - 9], bf: true, lean: -2, eyes: 1, mouth: 3, cheek: true },
      dip: { f: [6, 11], b: [1, 14], bf: true }, tip: { f: [6, 11], b: [11, 20], bf: true, lean: 2 },
      give: { f: [6, 11], b: [11, 9], bf: true, lean: 3 }, shutGate: { f: [8, 12], lean: 2 },
      rock1: { ...BOWL, lean: -2 }, rock2: { ...BOWL, lean: 2 },
      tilt: { f: [9, 12] }, over: { f: [11, 13] }, under: { f: [4, 10], b: [-6, 11], bf: true }, feel: { b: [1, 11], bf: true, f: [-1, 12] },
      offer: { f: [-1, 12], b: [10, p.h + 1], bf: true, lean: 1 }, offerLow: { f: [-1, 12], b: [12, 10], bf: true, lean: 5, drop: 4 },
    });
  }
  if (kind === "young" || kind === "tall") add({ show: { f: [8, p.h - 13] }, throw: { f: [11, p.h - 7], lean: 2 } });
  return set;
}
const POSES = Object.fromEntries(Object.keys(PEOPLE).map((k) => [k, posesOf(k)]));
const NAMES = Object.fromEntries(Object.entries(POSES).map(([k, v]) => [k, Object.keys(v)]));
const F = (kind, name) => NAMES[kind].indexOf(name);

// The householders' bowl is part of their frames: full or empty, held, tipped
// up to show it is empty, or under the arm.
function bowlOn(rows, kind, q, name, empty) {
  const g = rows.map((r) => [...r]), [P, L] = pen(g), floor = KH - 1, lean = q.lean || 0, drop = q.drop || 0;
  const at = (x, up) => [CX + x + lean, floor - up + drop];
  if (name === "stand" || name === "shutGate" || /^w|^c\d/.test(name)) return rows;
  if (name === "over" || name === "tilt") {
    // turned over: a dome on its wide rim, held out below the chin
    const [x, y] = at(6, name === "over" ? 13 : 12);
    if (name === "over") { L(x - 1, x + 3, y - 7, "i"); L(x - 3, x + 5, y - 6, "h"); L(x - 4, x + 6, y - 5, "h"); L(x - 5, x + 7, y - 4, "h"); L(x - 5, x + 7, y - 3, "h"); L(x - 6, x + 8, y - 2, "j"); P(x - 2, y - 5, "j"); P(x - 3, y - 4, "j"); P(x + 7, y - 2, "s"); P(x + 7, y - 1, "s"); }
    else { [[3, 5], [1, 6], [-1, 6], [-3, 6], [-3, 5], [-3, 3], [-3, 1], [-3, -1]].forEach(([l, r], i) => L(x + l, x + r, y - 7 + i, i === 7 ? "i" : "h")); for (let i = 0; i < 7; i++) P(x - 3 + i * 1, y - i, "j"); P(x + 5, y - 5, "s"); P(x + 5, y - 4, "s"); }
    return out(g);
  }
  const under = name === "under" || name === "feel" || name === "offer" || name === "offerLow";
  if (under) { // on its side under his arm, its hollow to the front
    const [x, y] = at(-4, 10);
    [3, 5, 6, 7, 7, 6, 5, 3].forEach((w, i) => { L(x - w + 2, x + 1, y - 4 + i, "h"); P(x + 2, y - 4 + i, "j"); if (i > 1 && i < 6) P(x + 1, y - 4 + i, "J"); });
    return out(g);
  }
  const [x, y] = at(5, 11);
  if (!empty) { L(x - 2, x + 3, y - 5, "1"); L(x - 4, x + 5, y - 4, "1"); P(x - 2, y - 4, "3"); P(x + 2, y - 4, "3"); P(x + 4, y - 4, "2"); P(x, y - 5, "2"); }
  L(x - 6, x + 7, y - 3, "j"); L(x - 4, x + 5, y - 3, empty ? "J" : "j"); L(x - 6, x + 7, y - 2, "h"); L(x - 5, x + 6, y - 1, "h"); L(x - 4, x + 5, y, "h"); L(x - 3, x + 4, y + 1, "h"); L(x - 1, x + 2, y + 2, "i");
  if (empty) L(x - 4, x + 5, y - 2, "J");
  // the arm crooked round it
  P(x + 6, y, "s"); P(x + 7, y - 1, "s"); P(x + 6, y - 1, "s");
  return out(g);
}
const framesOf = (kind, o) => NAMES[kind].map((n) => {
  const rows = krPerson(kind, POSES[kind][n], o);
  return (kind === "woman" || kind === "man") ? bowlOn(rows, kind, POSES[kind][n], n, o.empty) : rows;
});

// The father with the smallest on his shoulders, one actor: his hands round
// the boy's boots, the boy's mitten beating on his hat.
const KTOP = 50, RIDE = ["w0", "w1", "w2", "w3", "beat1", "beat2", "hold", "open", "peer"];
function rideFrame(name, o) {
  const step = name === "w0" ? 1 : name === "w2" ? 2 : 0;
  const fa = krPerson("father", { step, f: [6, 22], b: [-6, 22], bf: true }, o);
  const kq = name === "beat1" || name === "w0" || name === "w2" ? { f: [4, 6], b: [-9, 9] } : name === "beat2" ? { f: [9, 11], b: [-9, 9] }
    : name === "open" ? { f: [11, 5], b: [-9, 7] } : name === "peer" ? { f: [8, 10], b: [-9, 7], hy: 2, hx: 1 } : { b: [-9, 9] };
  const kid = krPerson("small", kq, o.kid).slice(KH - 22, KH - 4); // without his legs, drawn over his father's below
  let g = stamp(blank(GW, KTOP), fa, 0, KTOP - KH);
  g = stamp(g, kid, 0, 0).map((r) => [...r]);
  const [P, L] = pen(g), sh = KTOP - 22;
  for (const x of [CX - 7, CX + 5]) { for (let y = 17; y < sh - 1; y++) L(x, x + 2, y, "Y"); L(x, x + 2, sh - 1, "Y"); L(x, x + 2, sh, "Y"); L(x, x + 2, sh + 1, "I"); L(x, x + 2, sh + 2, "I"); L(x, x + 1, sh + 3, "s"); L(x, x + 1, sh + 4, "s"); } // boots in his hands
  return out(g);
}
const rideFrames = (o) => RIDE.map((n) => rideFrame(n, o));

// ---- the variants of dress: each painted when first worn.
const VARIANTS = {
  plain: { wind: 0 }, windF: { wind: 1 }, windB: { wind: -1 },
  hood: { wind: 0, hoodUp: true }, hoodF: { wind: 1, hoodUp: true }, hoodB: { wind: -1, hoodUp: true },
  hot: { wind: 0, bare: true, open: true, rolled: true }, hotF: { wind: 1, bare: true, open: true, rolled: true }, hotB: { wind: -1, bare: true, open: true, rolled: true },
  hotwet: { wind: 0, hoodUp: true, open: true }, wet: { wind: 0, shoulder: "wet" }, snowsh: { wind: 0, shoulder: "snow" },
  snow: { wind: 0, shoulder: "snow", heap: true }, snowF: { wind: 1, shoulder: "snow", heap: true }, snowB: { wind: -1, shoulder: "snow", heap: true },
};
// what the hot variant does to whom: only the householders roll their sleeves up
const dressOf = (kind, v) => {
  const o = { ...VARIANTS[v] };
  if (kind === "woman" || kind === "man") { o.hoodUp = false; o.shoulder = null; }
  else o.rolled = false;
  if (kind === "young" || kind === "tall") return { wind: 0 };
  return o;
};
// Frames are built when a sheet is first asked for, not as the file loads.
const made = (make, o) => { let f = null; return { get frames() { return f || (f = make()); }, pal: KR_PAL, ...o }; };
const personArt = (kind, v) => made(() => framesOf(kind, dressOf(kind, v)));
// Snow with a blue-grey underside, so that it is seen on white too.
const edged = (rows) => rows.map((row, y) => [...row].map((c, x) => (c === "n" ? "6" : rows[y - 1] && rows[y - 1][x] === "n" ? "5" : c)).join(""));
const snowArt = (frames, maxRow = 4) => made(() => snowTop(frames(), { maxRow, rel: true }).map(edged), { ring: false });

// ---- the dog, facing right: white, shaggy, one brown ear.
const DW = 24, DH = 17;
function krDog(mode) {
  const g = grid(DW, DH), [P, L, V] = pen(g), floor = DH - 1;
  const head = (x, y, o = {}) => { // x, y: the head's top left
    L(x + 1, x + 5, y, "w"); L(x, x + 6, y + 1, "w"); L(x, x + 6, y + 2, "w"); L(x, x + 6, y + 3, "w"); L(x + 1, x + 5, y + 4, "w");
    L(x + 6, x + 8, y + 2, "w"); L(x + 6, x + 8, y + 3, "4"); P(x + 9, y + 2, "k"); P(x + 8, y + 2, "k");
    if (o.shut) L(x + 4, x + 5, y + 2, "k"); else P(x + 4, y + 1, "k");
    V(x + 1, y, y + 4, "b"); V(x + 2, y, y + 3, "b"); P(x, y + 2, "b"); P(x, y + 3, "b");
  };
  const howlHead = (x, y) => { // the nose to the sky
    for (const [a, b, r] of [[1, 5, 5], [0, 5, 6], [0, 6, 7], [1, 6, 8]]) L(x + a, x + b, y + r, "w");
    L(x + 2, x + 5, y + 4, "w"); L(x + 3, x + 6, y + 3, "w"); L(x + 4, x + 6, y + 2, "w"); L(x + 5, x + 6, y + 1, "w"); P(x + 6, y, "k"); P(x + 5, y, "k");
    L(x + 6, x + 7, y + 3, "m"); L(x + 7, x + 7, y + 2, "4"); L(x + 3, x + 4, y + 5, "k");
    V(x, y + 6, y + 10, "b"); V(x + 1, y + 5, y + 9, "b");
  };
  const tail = (x, y) => { P(x, y, "w"); P(x, y - 1, "w"); P(x + 1, y + 1, "w"); P(x - 1, y - 2, "w"); };
  const lying = mode === "sleep" || mode === "head" || mode === "howl" || mode === "flat" || mode === "push" || mode === "gaze";
  if (lying) {
    L(3, 13, floor - 5, "w"); for (let y = floor - 4; y <= floor - 1; y++) L(2, 15, y, "w"); L(3, 15, floor, "4");
    L(4, 7, floor - 2, "4"); tail(1, floor - 3); L(13, 22, floor, "w"); L(19, 22, floor - 1, "w"); P(22, floor, "4");
    if (mode === "sleep") head(13, floor - 5, { shut: true });
    else if (mode === "head") head(12, floor - 9);
    else if (mode === "howl") howlHead(11, floor - 13);
    else if (mode === "flat") head(12, floor - 5);
    else { head(mode === "push" ? 13 : 11, floor - (mode === "push" ? 5 : 7)); const wx = mode === "push" ? 21 : 19; L(wx, wx + 2, floor - 1, "1"); L(wx, wx + 2, floor, "2"); P(wx + 1, floor - 2, "1"); }
  } else {
    const s = mode === "walk1" ? 1 : mode === "walk2" ? -1 : 0, j = mode === "shake1" ? -1 : mode === "shake2" ? 1 : 0;
    for (const [x, d] of [[4, s], [7, -s], [13, s], [16, -s]]) { V(x + d, floor - 4, floor, "w"); V(x + 1 + d, floor - 4, floor, x % 2 ? "4" : "w"); P(x + 2 + d, floor, "w"); }
    for (let y = floor - 9; y <= floor - 4; y++) L(3 + (y % 2) + j, 16 + j, y, "w");
    L(5 + j, 14 + j, floor - 4, "4"); tail(2 - j, floor - 9);
    head(13 - j * 2, floor - 13 + (j ? 1 : 0), { shut: !!j });
    if (j) for (const [x, y] of [[1, floor - 11], [6, floor - 12], [11, floor - 13], [2, floor - 6], [21, floor - 12], [20, floor - 6]]) { P(x + j, y, "5"); P(x + j, y - 1, "g"); }
  }
  return out(g);
}
const DOGS = ["walk1", "stand", "walk2", "stand", "sleep", "head", "howl", "flat", "shake1", "shake2", "push", "gaze"];
const dogF = (n) => DOGS.indexOf(n);
const DOG = DOGS.map(krDog);

// ---- things
// The bag, two hands on its handles. Frames by how full it is (0 flat … 4),
// then the same with the neck shut (5 … 9), then upside down (10). Its
// handles' tops are in columns 5 and 13.
function bagFrame(full, shut, upside, bare) {
  const g = grid(19, 14), [P, L, V] = pen(g);
  const hands = (xs, y) => xs.forEach((x) => { L(x, x + 1, y, "s"); L(x, x + 1, y + 1, "s"); });
  if (upside) { // held by its bottom, mouth down, handles hanging
    for (let y = 1; y <= 8; y++) L(5 - (y > 6 ? 1 : 0), 13 + (y > 6 ? 1 : 0), y, "p");
    V(12, 2, 7, "t"); L(4, 14, 9, "t"); V(6, 9, 12, "t"); V(12, 9, 12, "t"); L(7, 7, 13, "t"); L(11, 11, 13, "t");
    hands([3, 14], 1);
    return out(g);
  }
  const half = [2, 4, 5, 7, 8][full], mouth = Math.max(4, half - 1), top = 5 - (full === 4 ? 1 : 0), c = 9;
  for (let y = top; y <= 13; y++) {
    const t = (y - top) / (13 - top), w = shut && y < top + 2 ? 2 : Math.round((shut ? 3 : mouth) + (half - mouth) * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.75) + (shut && full < 2 ? -1 : 0));
    const ww = Math.max(2, y === 13 ? w - 1 : w);
    L(c - ww, c + ww, y, "p"); P(c + ww, y, "t");
    if (full === 0) L(c - ww, c + ww, y, y % 3 ? "p" : "t");
  }
  if (shut) { L(c - 2, c + 2, top + 1, "i"); P(c, top - 1, "p"); }
  else { L(c - mouth, c + mouth, top, "t"); if (full > 1) for (let x = c - mouth + 1; x < c + mouth; x++) { P(x, top - 1, x % 3 ? "1" : "3"); if (full > 3 && x % 2) P(x, top - 2, "1"); } }
  L(c - half + 2, c + half - 2, 12, "t");
  const hx = shut ? [7, 10] : [5, 13];
  for (const [a, b] of [[c - (shut ? 2 : mouth), hx[0]], [c + (shut ? 2 : mouth), hx[1] + 1]]) { line(g, a, top, b, 2, "i"); line(g, a + (b < c ? 1 : -1), top, b + (b < c ? 1 : -1), 2, "i"); }
  if (!bare) hands(hx, 1);
  return out(g);
}
const BAG = [...[0, 1, 2, 3, 4].map((k) => bagFrame(k)), ...[0, 1, 2, 3, 4].map((k) => bagFrame(k, true)), bagFrame(0, false, true), bagFrame(2, false, false, true), bagFrame(3, false, false, true)];
// The full bag between two children: a handle at each end, for their hands.
const SLING = [0].map(() => {
  const g = grid(18, 14), [P, L] = pen(g);
  for (let y = 4; y <= 13; y++) { const w = y === 13 || y < 6 ? 4 : 6; L(9 - w, 8 + w, y, "p"); P(8 + w, y, "t"); }
  for (let x = 6; x <= 11; x++) { P(x, 3, x % 3 ? "1" : "3"); if (x % 2) P(x, 2, "1"); }
  L(4, 13, 4, "t"); L(5, 12, 12, "t");
  for (const [x, y, to] of [[4, 4, 0], [13, 4, 17]]) line(g, x, y, to, 0, "i");
  for (const [x, y, to] of [[5, 4, 1], [12, 4, 16]]) line(g, x, y, to, 0, "i");
  return out(g);
});
const WALNUT = [[".11.", "1121", ".22."]];
const HANDFUL = [["..11....", ".1121.33", ".12211.3", "33.22.11", "3..1121.", "....22.."]];
const APPLE = [["..a..", ".rrr.", "rnrrr", "rrrrr", ".rrr."]];
const SWEETS = [["Q.QQQ.Q", "QQQnQQQ", "Q.QQQ.Q", ".g.ggg.", ".ggnggg", ".g.ggg."]];
const COIN = [[".yy.", "yyny", "yyyy", ".yy."]];
const NOTE = [["...uu.", "...u.u", "...u..", "...u..", ".uuu..", "uuuu..", ".uu..."]];
const BIGNOTE = [["......uu....", "......uuu...", "......uuuu..", "......uu.uu.", "......uu..uu", "......uu..uu", "......uu..u.", "......uu....", "......uu....", "......uu....", "..uuuuuu....", ".uuuuuuu....", "uuuvuuuu....", "uuuuuuuu....", ".uuuuuu.....", "..uuuu......"]];
const PUFF = [[".555...", "5666555", "5666665", ".55655.", "...55.."]];
// The shout's breath: one big cloud, its lumps packed into one shape.
const CLOUD = [[
  "........555...5.......", "......55666555655.....", ".....5666666666665....", "....566666666666665...", "..556666666666666665..",
  "..5666666666666666665.", ".566666666666666666665", ".566666666666666666665", ".566666666666666666665", "..5666666666666666665.", "..555555555555555555..",
]];
// Walnuts on the table: a big heap, a middling one, a small one.
const HEAPS = [
  ["......11.......", "....1122113....", "..11221133221..", ".1221133112211.", "112211221122113"],
  ["...............", "...............", "......11.......", "....112211.....", "..3122113221..."],
  ["...............", "...............", "...............", ".......11......", ".....112213...."],
];

// The gate and, on a wide card, the wall of the house with its window on the
// side of the card's end (drawn for the gate at the left end). Frames: shut,
// half open, open, open and swung a little by the wind. o: narrow, lit, snow,
// frost, fog.
const GH = 40, WALL = 18, OPEN = 20;
function gateFrame(k, o) {
  const x0 = o.narrow ? 0 : WALL, w = x0 + OPEN + 6, g = grid(w, GH), [P, L, V] = pen(g);
  if (!o.narrow) {
    for (let y = 9; y < GH; y++) for (let x = 0; x < WALL; x++) if (!o.fog || x > 8 || (x + y * 2) % 4 > 2 - Math.floor(x / 3)) P(x, y, y === GH - 1 || y === GH - 2 ? "i" : "7");
    for (let y = 3; y < 10; y++) L(Math.max(0, 9 - y), WALL - 1, y, y % 2 ? "T" : "R");
    L(3, 13, 15, "J");
    for (let y = 16; y < 27; y++) { P(3, y, "J"); P(13, y, "J"); L(4, 12, y, o.lit ? "z" : "f"); }
    V(8, 16, 26, "J"); L(4, 12, 21, "J"); L(2, 14, 27, "J");
    if (!o.lit) { P(5, 17, "5"); P(6, 18, "5"); }
  }
  // the narrow plank roof and the two posts
  L(x0 + 1, x0 + OPEN + 4, 0, "J"); L(x0, x0 + OPEN + 5, 1, "i"); L(x0, x0 + OPEN + 5, 2, "h"); L(x0, x0 + OPEN + 5, 3, "J");
  for (let x = x0 + 2; x < x0 + OPEN + 5; x += 4) P(x, 2, "i");
  for (const x of [x0, x0 + OPEN + 3]) for (let y = 4; y < GH; y++) { P(x, y, "i"); P(x + 1, y, "K"); P(x + 2, y, "J"); }
  const leaf = (from, to) => {
    for (let y = 8; y < GH - 1; y++) for (let x = from; x <= to; x++) P(x, y, (x - from) % 4 === 3 ? "i" : "h");
    L(from, to, 11, "K"); L(from, to, GH - 6, "K"); L(from, to, 7, "j");
    if (to - from > 8) { line(g, from, GH - 7, to, 12, "K"); P(to - 2, 24, "k"); }
    if (o.frost) for (let y = 9; y < GH - 2; y += 3) for (let x = from + (y % 4); x <= to; x += 4) P(x, y, "6");
  };
  if (k === 0) leaf(x0 + 3, x0 + OPEN + 2);
  else {
    for (let y = 4; y < GH; y++) L(x0 + 3, x0 + OPEN + 2, y, y >= GH - 2 ? "I" : o.lit ? "2" : "f");
    leaf(x0 + 3, x0 + (k === 1 ? 12 : k === 2 ? 5 : 6));
  }
  if (o.snow) { L(x0 + 1, x0 + OPEN + 4, 0, "6"); L(x0, x0 + OPEN + 5, 1, "6"); for (let x = x0 + 2; x < x0 + OPEN + 5; x += 5) P(x, 2, "6"); if (!o.narrow) { L(6, WALL - 1, 3, "6"); L(2, 14, 27, "6"); } if (!k) L(x0 + 3, x0 + OPEN + 2, 7, "6"); }
  return out(g);
}
const GATE_KEYS = [];
for (const narrow of [0, 1]) for (const lit of [0, 1]) for (const wx of ["", "snow", "frost", "fog"]) GATE_KEYS.push(`gate${narrow}${lit}${wx}`);
const gateArt = (key) => {
  const o = { narrow: key[4] === "1", lit: key[5] === "1", snow: key.endsWith("snow"), frost: key.endsWith("frost") || key.endsWith("snow"), fog: key.endsWith("fog") };
  return { frames: [0, 1, 2, 3].map((k) => gateFrame(k, o)), pal: KR_PAL };
};
// A flat's door in its frame: shut, open.
const DOOR = [0, 1].map((k) => {
  const g = grid(20, 38), [P, L, V] = pen(g);
  for (let y = 0; y < 38; y++) { L(0, 19, y, "J"); if (y > 1) L(2, 17, y, k ? "z" : "N"); }
  if (k) for (let y = 2; y < 38; y++) { L(2, 4, y, "N"); P(4, y, "I"); }
  else { for (let y = 5; y < 17; y++) L(5, 14, y, "I"); for (let y = 20; y < 34; y++) L(5, 14, y, "I"); for (let y = 6; y < 16; y++) L(6, 13, y, "N"); for (let y = 21; y < 33; y++) L(6, 13, y, "N"); P(15, 19, "y"); P(15, 20, "y"); }
  return out(g);
});
const MAT = [["hihihihihihihihihihihi", "ihihihihihihihihihihih"]];
const TABLE = [[...Array(9).fill(".".repeat(52)), "h".repeat(52), "K".repeat(52), ...Array(8).fill("..KJ" + ".".repeat(44) + "KJ..")]];
const CHAIR = [["..........JK", "..........JK", "..........JK", "......JKKKJK", "..........JK", "..........JK", "......JKKKJK", "..........JK", "..........JK", "..........JK", "KKKKKKKKKKKK", "JJJJJJJJJJJJ", "KJ........JK", "KJ........JK", "KJ........JK", "KJ........JK", "KJ........JK"]];
const LAMP = [["......k......", "......k......", "......k......", "......k......", "....JJJJJ....", "..JJKKKKKJJ..", ".JKKKKKKKKKJ.", "JJJJJJJJJJJJJ", ".....zzz....."]];
// The smallest on the chair, at the right end of the table, his face to it:
// awake, his head sinking, asleep with his cheek on the table (row 27), and
// the hanging mitten open on a walnut. The chair's seat is row 31.
function sitFrame(n) {
  const g = grid(GW, KH), [P, L, V] = pen(g);
  // thighs forward along the seat, shins hanging, the boots off the floor
  const legs = () => {
    for (let y = 30; y <= 32; y++) L(11, 20, y, "Y");
    L(11, 20, 32, "Z");
    for (const [x, c] of [[15, "Z"], [10, "Y"]]) { for (let y = 32; y <= 34; y++) L(x, x + 2, y, c); L(x - 1, x + 2, 35, "I"); }
  };
  if (n < 2) {
    // upright: the standing figure down to his hem, turned to the table and set on the seat
    const q = n ? { f: [8, 7], eyes: 1, hx: 2, hy: 3 } : { f: [9, 9] };
    const std = krPerson("small", q, { wind: 0 }).slice(0, KH - 3).map((r) => [...r].reverse().join(""));
    legs();
    return stamp(out(g), std, -1, -3);
  }
  legs();
  // the back bowed over from the hips down to the table
  [[13, 17], [12, 19], [12, 20], [12, 21], [12, 21], [13, 21], [13, 21], [14, 21], [14, 21]].forEach(([a, b], i) => L(a, b, 22 + i, "Y"));
  V(19, 25, 30, "Z"); V(20, 26, 30, "Z");
  // the head on its cheek: tipped toward the table, the hood round it
  [[6, 10], [4, 12], [3, 13], [2, 13], [2, 13], [2, 13], [3, 13], [3, 12], [4, 11]].forEach(([a, b], i) => L(a, b, 19 + i, "Y"));
  [[5, 9], [4, 10], [3, 10], [3, 11], [3, 11], [4, 10], [4, 9]].forEach(([a, b], i) => L(a, b, 21 + i, "s"));
  L(6, 9, 21, "a"); P(10, 22, "a");
  L(4, 5, 25, "k"); L(7, 8, 23, "k"); // two shut eyes, the head tipped
  P(8, 26, "m"); P(9, 25, "m");
  V(13, 21, 26, "Z");
  // one arm hangs by the chair, its mitten shut or open on a walnut
  for (let y = 24; y <= 27; y++) L(19 + Math.min(3, y - 24), 21 + Math.min(3, y - 24), y, "Y");
  V(19, 25, 27, "Z");
  for (let y = 28; y <= 30; y++) L(22, 25, y, "U");
  if (n === 3) { // open: the thumb down, the walnut lying on the palm, edged
    L(21, 27, 30, "U"); P(27, 29, "U"); P(27, 28, "U");
    for (const [a, b, y] of [[23, 24, 24], [22, 25, 25], [22, 25, 26], [22, 25, 27], [23, 24, 28]]) L(a, b, y, "1");
    L(23, 24, 23, "k"); V(21, 25, 27, "k"); V(26, 25, 27, "k"); L(23, 24, 29, "k"); P(22, 24, "k"); P(25, 24, "k"); P(22, 28, "k"); P(25, 28, "k");
    L(24, 24, 25, "2"); P(23, 26, "2"); P(24, 27, "2");
  } else P(21, 29, "U");
  return out(g);
}
const SIT = [0, 1, 2, 3].map(sitFrame);
// His legs waving over the rim of the bag: two, well apart, the boots up.
const LEGS = [0, 1].map((k) => {
  const g = grid(18, 11), [P, L] = pen(g);
  for (const [side, kick] of [[-1, k ? 2 : 0], [1, k ? 0 : 2]]) {
    for (let y = 2; y <= 10; y++) {
      const out_ = Math.round(((10 - y) / 8) * (1 + kick)), x = side < 0 ? 5 - out_ : 10 + out_;
      L(x, x + 2, y, "Y"); P(side < 0 ? x + 2 : x, y, "Z");
    }
    const x = side < 0 ? 5 - (1 + kick) : 10 + (1 + kick);
    L(x + (side < 0 ? -1 : 0), x + (side < 0 ? 2 : 3), 0, "I"); L(x, x + 2, 1, "I");
  }
  return out(g);
});

const LYING = [["....pppppp.......", "..ppppppppppt....", ".pppppppppppptiii", "tppppppppppppt..i", "tpppppppppppp1..i", "tppppppppppp1121i", ".tttttttttt1.33.."]];
const art = (frames, o) => ({ frames, pal: KR_PAL, ...o });
const PROPS = {
  dog: art(DOG), dogSnow: snowArt(() => DOG, 6), bag: art(BAG), lying: art(LYING), sling: art(SLING), walnut: art(WALNUT), handful: art(HANDFUL), apple: art(APPLE), sweets: art(SWEETS), coin: art(COIN),
  note: art(NOTE), bignote: art(BIGNOTE), puff: art(PUFF, { ring: false }), cloud: art(CLOUD, { ring: false, pal: { ...KR_PAL, 5: "#7589ab" } }), door: art(DOOR), mat: art(MAT), table: art(TABLE), chair: art(CHAIR), lamp: art(LAMP), sit: art(SIT), legs: art(LEGS),
  heap0: art([HEAPS[0]]), heap1: art([HEAPS[1]]), heap2: art([HEAPS[2]]),
};
const propArt = lazyArt(PROPS);
const GATES = Object.fromEntries(GATE_KEYS.map((k) => [k, gateArt(k)]));
const gateSets = Object.fromEntries(GATE_KEYS.map((k) => [k, lazyArt({ [k]: GATES[k] })]));
// One lazy set for each dress: the figures, and the snow that rests on them.
const DRESSED = Object.fromEntries(Object.keys(VARIANTS).map((v) => [v, Object.fromEntries(Object.keys(PEOPLE).map((k) => [k, personArt(k, v)]))]));
const RIDES = Object.fromEntries(Object.keys(VARIANTS).map((v) => [v, made(() => rideFrames({ ...dressOf("father", v), kid: dressOf("small", v) }))]));
const sheetSets = {};
for (const v of Object.keys(VARIANTS)) for (const k of [...Object.keys(PEOPLE), "ride"]) sheetSets[`${k}-${v}`] = lazyArt({ s: k === "ride" ? RIDES[v] : DRESSED[v][k] });
const snowSets = {};
for (const v of ["snow", "snowF", "snowB"]) for (const k of [...Object.keys(PEOPLE), "ride"]) snowSets[`${k}-${v}`] = lazyArt({ s: snowArt(() => (k === "ride" ? RIDES[v] : DRESSED[v][k]).frames, k === "small" ? 4 : 3) });
const sheet = (kind, v) => sheetSets[`${kind}-${v}`]().s;
const ART = { ...PROPS, ...GATES, ...DRESSED.plain, ride: RIDES.plain };

// ---- the story's choices (pure; unit-tested)
const smallOf = (ctx) => ctx.phase === "night" && ctx.rising === true;
function sceneOf(ctx) {
  if (smallOf(ctx)) return ["dog"];
  if (ctx.phase === "afternoon") return ["setout", "street"];
  if (ctx.phase === "dusk") return ctx.lastPhase === "dusk" ? ["gate", "flats", "lastgate", "home"] : ["gate", "flats"];
  if (ctx.phase === "night") return ["lastgate", "home"];
  return null;
}
const cellOf = (ctx) => (smallOf(ctx) ? "small" : ctx.phase);
// The sequence's scene: the first opens; then at dusk gate and flats take
// turns; else the second stays; where dusk is the last light, the four in order.
function stepOf(list, n) {
  if (list.length === 2 && list[0] === "gate") return list[n % 2];
  return list[Math.min(n, list.length - 1)];
}
// st: the date's record: seq (sequences so far, by part of the day), gates, flats.
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx);
  if (!list) return { scene: null };
  const n = (st.seq || {})[cellOf(ctx)] || 0, scene = stepOf(list, n);
  const f = ctx.family, storm = f === "storm" || f === "exceptional", wet = storm || f === "rain", snow = f === "snow";
  const hot = ctx.temperature != null && ctx.temperature >= 25;
  const wind = storm || ctx.condition === "windy" || ctx.condition === "windy-variant";
  const indoor = scene === "flats" || scene === "home";
  const later = (scene === "gate" && st.gates > 0) || (scene === "flats" && st.flats > 0);
  const bag = scene === "setout" || scene === "street" ? 0 : scene === "lastgate" || scene === "home" ? 4 : later ? 3 : scene === "gate" ? 1 : 2;
  return {
    scene, n, bag, bagEnd: scene === "gate" && !later ? 2 : bag, wet, storm, snow, hot, wind, indoor,
    cold: ctx.band === "freezing" && !indoor, fog: f === "fog", flat: scene === "gate" && st.gates > 0,
    lit: scene === "gate" || scene === "lastgate" || (f === "fog" && scene === "street"),
    gap: storm ? 0.9 : 1,
  };
}
// The variant of dress for a figure facing d in plan P. The wind blows to the
// screen's right.
function variantOf(P, d, scene = P.scene) {
  if (scene === "home") return "hot";
  if (P.indoor) return P.hot && !P.wet && !P.snow ? "hot" : P.wet ? "wet" : P.snow ? "snowsh" : "plain";
  if (P.hot && P.wet) return "hotwet";
  const base = P.hot && !P.snow ? "hot" : P.wet ? "hood" : "plain";
  const dress = base === "plain" && P.snow ? "snow" : base;
  if (!P.wind) return dress;
  return (dress === "plain" ? "wind" : dress) + (d > 0 ? "F" : "B");
}

// ---- the places
const GATE_ID = "korindjanje-gate", ROOM_ID = "korindjanje-room";
const WIDE_W = 300, NARROW_W = 180;
// The card for a scene: a wide one with room above it, else a narrow one.
function pickPlat(run, st, up) {
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= NARROW_W && c.top < innerHeight * 0.92 && (c.room == null || c.room >= up));
  if (!all.length) return null;
  const wide = all.filter((c) => c.width >= WIDE_W), list = blankFirst(byTop(wide.length ? wide : all), { w: wide.length ? WIDE_W : NARROW_W, up });
  const kept = list.find((c) => c.el === st.card);
  const c = kept || list[0];
  st.card = c.el;
  return c;
}
// A decoration on one card that draws what data says.
function sceneDecor(run, id, plat, h, data, draw) {
  return run.decorate({
    id, zone: "top", h, inset: 0, sink: 2, data: { ...data },
    pick: onCardEl(plat.el),
    draw: (box) => { box.el.innerHTML = draw(box, box.data); },
    grow: (box) => fadeIn(box, 500),
  });
}
const gateX = (plat, d, narrow) => (d < 0 ? plat.l + 4 + ((narrow ? 13 : WALL + 13) + 1) * 2 : plat.r - 4 - ((narrow ? 13 : WALL + 13) + 1) * 2);
function gateScene(run, X) {
  const { plat, d, narrow, P } = X, key = `gate${narrow ? 1 : 0}${P.lit ? 1 : 0}${P.snow ? "snow" : P.cold ? "frost" : P.fog ? "fog" : ""}`;
  const sp = gateSets[key]()[key];
  return sceneDecor(run, GATE_ID, plat, sp.h, { frame: 0 }, (box, data) => {
    const left = d < 0 ? 4 : box.w - 4 - sp.w, flip = d > 0;
    // in fog the house's wall, at the card's end, fades out
    const fade = P.fog && !narrow ? `-webkit-mask-image:linear-gradient(to ${flip ? "left" : "right"},transparent 0,#000 38%);mask-image:linear-gradient(to ${flip ? "left" : "right"},transparent 0,#000 38%);` : "";
    let html = frameHtml(sp, data.frame, left, box.h - sp.h, { flip, attrs: "data-gate", style: fade });
    if (P.lit && !narrow) {
      const wx = d < 0 ? left + 18 : left + sp.w - 18;
      html += steadyGlowHtml(P.fog ? 56 : 36, wx, box.h - sp.h + 44, { opacity: P.fog ? 0.8 : 0.55, attrs: "data-window" })
        + `<div data-light style="position:absolute;left:${wx - 18}px;top:${box.h - 4}px;width:36px;height:3px;border-radius:50%;background:rgba(246,198,90,.6)"></div>`;
    }
    return html;
  });
}
const gateSet = (gate, k) => { if (gate && !gate.dead) { gate.data.frame = k; gate.boxes.forEach((b) => setFrame(b.el.querySelector("[data-gate]"), { w: parseFloat(b.el.querySelector("[data-gate]").style.width) }, k)); } };
function roomScene(run, X, kind) {
  const { plat, narrow } = X, S = propArt(), H = 84;
  return sceneDecor(run, ROOM_ID, plat, H, { a: 0, b: 0 }, (box, data) => {
    let html = `<div data-wall style="position:absolute;inset:0;background:rgba(214,196,160,.38);border-top:2px solid rgba(120,96,60,.45)"></div><div style="position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(120,96,60,.6)"></div>`;
    if (kind === "flats") {
      const door = (k, x) => frameHtml(S.door, data[k], x, box.h - S.door.h - 1, { attrs: `data-door="${k}"` }) + frameHtml(S.mat, 0, x - 2, box.h - 7, { attrs: "data-mat" });
      // a: the young woman's, at the free end; b: the tall man's, the one they face
      html += door("a", X.doorA - box.x - S.door.w / 2);
      if (!narrow) html += door("b", X.doorB - box.x - S.door.w / 2);
    } else {
      const x = X.mid - box.x;
      html += frameHtml(S.lamp, 0, x - 14 - S.lamp.w / 2, 0, { attrs: "data-lamp" }) + steadyGlowHtml(74, x - 14, 22, { opacity: 0.55 });
    }
    return html;
  });
}
const openDoor = (room, k, v) => { if (room && !room.dead) { room.data[k] = v; room.boxes.forEach((b) => { const el = b.el.querySelector(`[data-door="${k}"]`); if (el) setFrame(el, { w: parseFloat(el.style.width) }, v); }); } };

// ---- the figures
const SMALLEST = { name: "korindjanje-small" }; // data-sf-actor, the live self-test's
const actorName = (k) => (k === "small" ? SMALLEST.name : `korindjanje-${k}`);
// A mouth's place on an actor: [ahead of the middle, down from the top].
const mouthOf = (kind) => (kind === "dog" ? [22, 12] : kind === "ride" ? [14, (KTOP - 32 + 7) * 2] : [13, (KH - PEOPLE[kind].h + 7) * 2]);
function breathe(X, el, mouths) {
  if (!X.P.cold) return;
  const list = typeof mouths[0] === "number" ? [mouths] : mouths, S = propArt();
  let next = 0, i = 0;
  follow(X.run, el, (pos) => {
    const now = performance.now();
    if (now < next || !shown(el)) return;
    next = now + 700 + Math.random() * 500;
    const m = list[i++ % list.length];
    rise(X.run, X.run.stage, S.puff, pos.x + pos.d * (m[0] + 4), pos.top + m[1] + 6, { dx: pos.d * 8, up: 7, ms: 900, cls: "sf-breath" });
  });
}
function person(X, kind, d = X.d, v) {
  const { C, P, run } = X, vv = v || variantOf(P, d), sp = sheet(kind, vv);
  const snowy = P.snow && !P.indoor && kind !== "woman" && snowSets[`${kind}-${vv}`];
  const a = C.actor(sp, actorName(kind), { dress: (el) => LOOKS.dress(run, el, X.look, snowy ? { strips: { snow: snowy().s } } : {}) });
  a.kind = kind;
  a.v = vv;
  a.carry = F(kind === "ride" ? "father" : kind, "c0") >= 0 && kind !== "ride" ? F(kind, "c0") : null;
  if (kind === "ride") { a.carry = null; breathe(X, a.el, [mouthOf("father"), [10, (KTOP - 32 - 12) * 2 + 20]]); }
  else breathe(X, a.el, mouthOf(kind));
  return a;
}
function dog(X) {
  const { C, P, run } = X, S = propArt();
  const a = C.actor(S.dog, actorName("dog"), { dress: (el) => LOOKS.dress(run, el, X.look, P.snow ? { strips: { snow: S.dogSnow } } : {}) });
  a.kind = "dog";
  breathe(X, a.el, mouthOf("dog"));
  return a;
}
const pose = (X, a, name, d = a.d) => X.C.pose(a, a.kind === "dog" ? dogF(name) : a.kind === "ride" ? RIDE.indexOf(name) : F(a.kind, name), d);
const wait = (X, ms) => $(X.C.wait(ms));
// Turned to face d: the wind's side of the hair and hems goes with it.
function turn(X, a, d, name = "stand") {
  if (a.kind !== "dog" && X.P.wind && !X.P.indoor) { const v = variantOf(X.P, d); if (v !== a.v) { X.C.swap(a, sheet(a.kind, v)); a.v = v; } }
  pose(X, a, name, d);
}

// ---- in and out
// Each fades in standing at the free end and walks to its place, the one with
// the furthest to go first, a body width behind one another.
async function arrive(X, spots) {
  const { C, L } = X, far = Math.max(...spots.map(([, x]) => Math.abs(x - X.start))), speed = Math.max(50, far / 5);
  const order = [...spots].sort((a, b) => Math.abs(b[1] - X.start) - Math.abs(a[1] - X.start));
  const all = order.map(([a, x, name = "stand"], i) => safe(async () => {
    await $(C.wait((i * 40 * 1000) / speed));
    const d = Math.sign(x - X.start) || X.d;
    C.place(a, X.start, L.y, d);
    pose(X, a, "stand", d);
    a.el.style.opacity = "0";
    X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 350 }).finished.then(() => { a.el.style.opacity = ""; }, () => {});
    a.el.style.opacity = "";
    if (Math.abs(x - X.start) > 2) await $(C.walk(a, L, x, speed));
    pose(X, a, name, X.d);
    return true;
  }));
  if (!(await Promise.all(all)).every(Boolean)) throw STOP;
}
// They go out at the end they came in at, the nearest to it first.
async function depart(X, list) {
  const { C, L } = X, far = Math.max(...list.map((a) => Math.abs(a.x - X.start))), speed = Math.max(55, far / 4.5);
  const order = [...list].sort((a, b) => Math.abs(a.x - X.start) - Math.abs(b.x - X.start));
  const all = order.map((a, i) => safe(async () => {
    await $(C.wait((i * 40 * 1000) / speed));
    const d = Math.sign(X.start - a.x) || -X.d;
    if (a.kind !== "dog") turn(X, a, d);
    await $(C.walk(a, L, X.start, speed));
    await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 350));
    return true;
  }));
  if (!(await Promise.all(all)).every(Boolean)) throw STOP;
}
// Someone at an open door or gate fades in, or goes in again.
async function atDoor(X, a, x, d) {
  X.C.place(a, x, X.L.y, d);
  pose(X, a, a.kind === "woman" || a.kind === "man" ? "bowl" : "show", d);
  a.el.style.opacity = "0";
  await $(X.C.move(a.el, [{ ...X.C.at(a, x, X.L.y), opacity: 0 }, { ...X.C.at(a, x, X.L.y), opacity: 1 }], 450));
}
const vanish = (X, a) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], 450));
async function swing(X, open) {
  const steps = open ? [1, 2] : [1, 0];
  for (const k of steps) { gateSet(X.gate, k); await wait(X, 220); }
}
// The open gate swings a little on its hinge in the wind.
function sway_(X) {
  if (!X.P.wind) return () => {};
  let on = true;
  safe(async () => { for (let k = 0; on && !X.gate.dead; k++) { await wait(X, 420); if (on) gateSet(X.gate, k % 2 ? 2 : 3); } });
  return () => { on = false; };
}
async function host(X, kind) {
  const h = person(X, kind, -X.d, variantOf(X.P, -X.d));
  await swing(X, true);
  await atDoor(X, h, X.X0, -X.d);
  X.unsway = sway_(X);
  return h;
}
async function hostGoes(X, h) {
  X.unsway();
  gateSet(X.gate, 2);
  pose(X, h, "shutGate");
  await wait(X, 600);
  await vanish(X, h);
  await swing(X, false);
}

// ---- things in hands
// The bag on the girl: frame k (0 … 4 full), shut: the neck closed, up: upside down.
const BAG_AT = [(CX + 8 - 9.5) * 2, 0];
const bagY = (low) => (KH - 1 - PEOPLE.girl.h + 24 - 11) * 2 + (low || 0);
function giveBag(X, a, k) {
  const sp = propArt().bag;
  a.bag = wearFrame(a.el, sp, Math.round(BAG_AT[0]) + 1, (KH - 1 - 11) * 2 - 2, "bag", k);
  a.bagK = k;
  return a.bag;
}
const bagSet = (a, f, dx = 0, dy = 0) => {
  if (!a.bag) return;
  setFrame(a.bag, propArt().bag, f);
  a.bag.style.left = `${Math.round(BAG_AT[0]) + 1 + dx}px`;
  a.bag.style.top = `${(KH - 1 - 11) * 2 - 2 + dy}px`;
};
// Where things are on the screen: a point on actor a, col art columns ahead of
// its middle, up art rows above the floor.
const spot = (a, col, up) => ({ x: a.x + a.d * col * 2, y: a.y - up * 2 });
// A small picture held in a hand of a, at that point.
const held = (a, sp, col, up, look) => wearFrame(a.el, sp, Math.round((CX + col + 1) * 2 - sp.w / 2) , Math.round((a.h / 2 - 1 - up) * 2 - sp.h / 2), look);
const toss = (X, sp, from, to, lift, ms = 700, name) => $(X.C.toss(sp, 0, from, to, lift, ms, { mid: true, attrs: `data-look="${name}"` }));

// ---- the songs
function note(X, a, big) {
  const S = propArt(), sp = big ? S.bignote : S.note, kind = a.kind === "dog" ? "dog" : a.kind;
  // the big one stands over his head, the small ones start before the mouth
  const m = mouthOf(kind), x = a.x + a.d * (big ? 4 : m[0] + 4), y = big ? a.y - PEOPLE.small.h * 2 - 6 : a.y - a.h + m[1] - 4;
  const dx = X.P.wind ? 26 : a.d * (big ? 2 : 8);
  return rise(X.run, X.run.stage, sp, x, y, big ? { dx, up: 12, ms: 3600, hold: 0.8, cls: "sf-note sf-bignote" } : { dx, up: 18, ms: 1500, cls: "sf-note" });
}
// The singers open their mouths in turn for ms; poses: [shut, open].
async function sing(X, singers, ms, loud) {
  const n = Math.max(2, Math.round(ms / 420));
  for (let k = 0; k < n; k++) {
    singers.forEach(([a, shut, open], i) => pose(X, a, (k + i) % 3 === 2 ? shut : open));
    const [a] = singers[k % singers.length];
    if (loud) rise(X.run, X.run.stage, propArt().note, a.x + a.d * 20, a.y - 36, { dx: X.P.wind ? 26 : a.d * 12, up: 22, ms: 1500, cls: "sf-note sf-loud" });
    if (loud || k % 2 === 0) note(X, a);
    if (loud) note(X, singers[(k + 1) % singers.length][0]);
    await wait(X, 420);
  }
  singers.forEach(([a, shut]) => pose(X, a, shut));
}

// ---- the family's places before a gate: from the householder's middle, away
// from the gate (px).
const ROW = { small: 48, girl: 88, boy: 134, father: 172, dog: 214 };
const rowX = (X, k, row = ROW) => X.X0 - X.d * row[k] * (X.narrow || k === "small" ? 1 : X.P.gap);
// In the street the boy stands further back, so that his flat hand is clear.
const STREET_ROW = { small: 48, girl: 80, boy: 152, father: 188, dog: 228 };
function family(X, kinds) {
  const list = {};
  for (const k of kinds) list[k] = k === "dog" ? dog(X) : person(X, k);
  return list;
}

// ---- the scenes
// The small hours: the dog before the shut gate.
async function dogScene(X) {
  const a = dog(X), x = X.X0 - X.d * 30;
  X.C.place(a, x, X.L.y, -X.d);
  pose(X, a, "sleep", -X.d);
  a.el.style.opacity = "0";
  await $(X.C.move(a.el, [{ ...X.C.at(a, x, X.L.y), opacity: 0 }, { ...X.C.at(a, x, X.L.y), opacity: 1 }], 600));
  await wait(X, 2200);
  pose(X, a, "head");
  await wait(X, 900);
  pose(X, a, "howl");
  await wait(X, 300);
  note(X, a);
  await wait(X, 1800);
  pose(X, a, "head"); // he listens
  await wait(X, 1300);
  turn(X, a, a.d, "head");
  await wait(X, 600);
  if (X.P.wet) await shake(X, a);
  pose(X, a, "stand");
  await wait(X, 450);
  pose(X, a, "walk1", -a.d);
  await wait(X, 450);
  pose(X, a, "walk2", a.d);
  await wait(X, 450);
  pose(X, a, "walk1", -a.d);
  await wait(X, 450);
  pose(X, a, "sleep", -X.d);
  await wait(X, 2600);
  await vanish(X, a);
}
async function shake(X, a) {
  for (let k = 0; k < 8; k++) { pose(X, a, k % 2 ? "shake1" : "shake2"); await wait(X, 130); }
}
// The afternoon: the empty bag, and the smallest will not sing.
async function setOut(X) {
  const { narrow, d } = X;
  const fam = family(X, narrow ? ["small", "girl"] : ["dog", "small", "boy", "girl", "father"]), { girl, small } = fam, boy = fam.boy || girl;
  const off = narrow ? { small: 26, girl: -26 } : { dog: 100, small: 52, boy: 10, girl: -36, father: -92 };
  const at = (k) => X.mid + d * off[k];
  giveBag(X, girl, 0);
  await arrive(X, Object.entries(fam).map(([k, a]) => [a, at(k), k === "girl" ? "hold" : "stand"]));
  await wait(X, 700);
  // upside down, and a shake
  bagSet(girl, 10, 12, -14);
  for (let k = 0; k < 8; k++) { pose(X, girl, k % 2 ? "shake1" : "shake2"); girl.bag.style.top = `${(KH - 1 - 11) * 2 - 16 + (k % 2 ? 0 : 6)}px`; await wait(X, 260); }
  await wait(X, 500);
  bagSet(girl, 0);
  pose(X, small, "chin");
  if (narrow) { bagSet(girl, 0, -8, 0); pose(X, girl, "flatHang"); } else pose(X, girl, "hold");
  for (let k = 0; k < 9; k++) {
    if (boy !== girl) { pose(X, boy, k % 2 ? "conduct" : "conduct2"); pose(X, girl, k % 3 === 2 ? "hold" : "holdSing"); }
    else pose(X, girl, k % 2 ? "conduct" : "conduct2");
    if (k % 2 === 0) note(X, k % 4 ? girl : boy);
    await wait(X, 450);
  }
  if (boy !== girl) pose(X, girl, "hold"); else pose(X, girl, "flatHang");
  // down to him: a shake of the head
  if (boy !== girl) pose(X, boy, "bend"); else pose(X, girl, "flatHang");
  await wait(X, 800);
  for (let k = 0; k < 6; k++) { pose(X, small, k % 2 ? "no1" : "no2"); await wait(X, 300); }
  pose(X, small, "chin");
  await wait(X, 500);
  if (boy !== girl) pose(X, boy, "stand");
  if (narrow) { bagSet(girl, 0); pose(X, girl, "hold"); }
  await wait(X, 300);
  // off in file, the dog in front, the father behind
  const list = Object.values(fam), far = X.end - d * 4;
  const speed = Math.max(55, Math.abs(far - at(narrow ? "girl" : "father")) / 6);
  const all = list.map((a) => safe(async () => {
    if (a === girl) a.carry = F("girl", "c0");
    await $(X.C.walk(a, X.L, far, speed));
    await $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], 350));
    return true;
  }));
  if (!(await Promise.all(all)).every(Boolean)) throw STOP;
}
// A handful from the householder's bowl over the smallest into the bag.
async function handful(X, h, girl) {
  pose(X, h, "dip");
  await wait(X, 450);
  pose(X, h, "tip");
  const from = spot(h, 11, 21), to = spot(girl, 8, 9);
  await toss(X, propArt().handful, from, to, 44, 800, "nuts");
  pose(X, h, "bowl");
}
const setBag = (X, girl, k, shut) => { girl.bagK = k; bagSet(girl, k + (shut ? 5 : 0)); };
// The afternoon at the gate: not yet; the song first.
async function street(X) {
  const { narrow } = X;
  const fam = family(X, narrow ? ["small", "girl"] : ["small", "girl", "boy", "father", "dog"]), { girl, small } = fam, boy = fam.boy || girl;
  giveBag(X, girl, 0);
  await arrive(X, Object.entries(fam).map(([k, a]) => [a, rowX(X, k, narrow ? ROW : STREET_ROW), k === "girl" ? "hold" : "stand"]));
  await wait(X, 500);
  const man = await host(X, "man");
  await wait(X, 300);
  if (narrow) bagSet(girl, 0, -16, 0);
  pose(X, boy, "notyet");
  await wait(X, 900);
  for (let k = 0; k < 11; k++) {
    pose(X, man, k % 2 ? "rock1" : "rock2");
    if (boy !== girl) { pose(X, boy, k % 3 === 2 ? "notyet" : "notyetSing"); pose(X, girl, k % 3 === 1 ? "hold" : "holdSing"); }
    else pose(X, girl, k % 3 === 2 ? "notyet" : "notyetSing");
    if (k % 2 === 0) note(X, k % 4 ? boy : girl);
    await wait(X, 560);
  }
  pose(X, man, "bowl");
  if (boy !== girl) pose(X, boy, "stand");
  if (narrow) bagSet(girl, 0);
  pose(X, girl, "hold");
  await wait(X, 800);
  await handful(X, man, girl);
  setBag(X, girl, 1);
  await wait(X, 1200);
  girl.carry = F("girl", "c0");
  await both(depart(X, Object.values(fam)), async () => { await wait(X, 2200); await hostGoes(X, man); });
}
async function both(a, f) {
  const ok = await Promise.all([safe(async () => { await a; return true; }), safe(async () => { await f(); return true; })]);
  if (!ok.every(Boolean)) throw STOP;
}
// Dusk at the gate: the heart.
async function gateSong(X) {
  const { narrow, P, C, L, d } = X;
  const fam = family(X, narrow ? ["small", "girl"] : ["small", "girl", "boy", "father", "dog"]), { girl, small, dog: hound } = fam, boy = fam.boy;
  const singers = boy ? [[girl, "hold", "holdSing"], [boy, "stand", "sing"]] : [[girl, "hold", "holdSing"]];
  giveBag(X, girl, P.bag);
  await arrive(X, Object.entries(fam).map(([k, a]) => [a, rowX(X, k), k === "girl" ? "hold" : "stand"]));
  if (hound) pose(X, hound, P.flat ? "flat" : "stand", X.d);
  turn(X, small, -d, "up"); // his face up to the singers
  await sing(X, singers, 3200);
  turn(X, small, d, "stand");
  const woman = await host(X, "woman");
  pose(X, woman, "deaf");
  await wait(X, 2600);
  // louder
  const loud = boy ? [[girl, "holdSing", "holdLoud"], [boy, "sing", "loud"]] : [[girl, "holdSing", "holdLoud"]];
  if (hound && !P.flat) {
    pose(X, hound, "howl");
    await wait(X, 200);
  }
  await sing(X, loud, 3800, true);
  pose(X, girl, "hold");
  if (boy) pose(X, boy, "stand");
  if (hound) pose(X, hound, "flat");
  await wait(X, 500);
  // the smallest
  await $(C.walk(small, L, X.X0 - d * 36, 24));
  pose(X, small, "shout", d);
  const big = () => note(X, small, true);
  big();
  // it hangs over him beside the note, and goes as the note goes
  if (P.cold) rise(X.run, X.run.stage, propArt().cloud, small.x - d * 24, small.y - 42, { dx: -d * 4, up: 12, ms: 3600, hold: 0.8, cls: "sf-breath sf-cloud" });
  await wait(X, 1100);
  pose(X, woman, "cheek");
  for (let k = 0; k < 6; k++) { await wait(X, 320); if (!woman.el.isConnected) break; X.run.fx(woman.el.sq, [{ transform: "translateX(0)" }, { transform: "translateX(2px)" }, { transform: "translateX(0)" }], { duration: 300 }); }
  await wait(X, 800);
  // the walnuts
  pose(X, small, "stand", d);
  pose(X, woman, "bowl");
  const steps = 4;
  for (let i = 0; i < steps; i++) {
    if (P.wet) setBag(X, girl, girl.bagK, false);
    await handful(X, woman, girl);
    setBag(X, girl, i < steps / 2 ? P.bag : P.bagEnd, P.wet && i < steps - 1);
    await wait(X, 500);
  }
  setBag(X, girl, P.bagEnd);
  // the last one into his own mitten
  pose(X, small, "take", d);
  pose(X, woman, "give");
  const sp = propArt().walnut;
  const nut = held(woman, sp, 12, 9, "walnut");
  await wait(X, 900);
  const mine = held(small, sp, 10, 11, "walnut"); // on the mitten, its thumb and lower half seen
  nut.remove();
  await wait(X, 500);
  pose(X, woman, "bowl");
  await wait(X, 900);
  pose(X, small, "shut", d);
  mine.style.left = `${(CX + 8) * 2}px`;
  await wait(X, 900);
  mine.remove();
  pose(X, small, "stand", d);
  await wait(X, 300);
  girl.carry = F("girl", "c0");
  if (hound) pose(X, hound, "stand");
  await both(depart(X, Object.values(fam)), async () => { await wait(X, 2200); await hostGoes(X, woman); });
}
// The smallest goes head first into the bag, only his legs to be seen; the
// father (on a narrow card the girl) takes him by the suit, lifts him out and
// sets him upright.
const front = (a) => a.el.parentNode && a.el.parentNode.appendChild(a.el);
async function dive(X, { girl, small, father }, gd) {
  const { narrow, P, C, L, d } = X, S = propArt();
  // the puller comes from the smallest's side of the bag
  const puller = father || girl, face = -d, reach = father ? 24 : 18;
  const bx = girl.x + gd * (narrow ? 16 : 26);
  await $(C.walk(small, L, bx + d * 14, 30));
  pose(X, small, "stand", -d);
  // on a narrow card she leaves the bag standing, to have her hands free
  let left = null;
  if (narrow) {
    left = C.actor(S.bag, actorName("bag"));
    left.kind = "bag";
    C.pose(left, P.bag > 2 ? 12 : 11, 1);
    C.place(left, bx, L.y + 2, 1);
    girl.bag.remove();
    pose(X, girl, "stand", -d);
  }
  await wait(X, 300);
  const legs = C.actor(S.legs, actorName("legs"));
  legs.kind = "legs";
  C.place(legs, bx, L.y - 14, d);
  legs.el.style.opacity = "0";
  // over the rim he goes: he climbs to it, then turns about his middle over
  // the bag's mouth and sinks; whatever of him is below the rim is hidden
  const el = small.el, rim = L.y - 14;
  const sunk = (x, y) => ({ ...C.at(small, x, y), opacity: 1, clipPath: `inset(-200px -200px ${Math.max(0, y + 2 - rim)}px -200px)` });
  await $(C.move(el, [{ ...C.at(small, small.x, L.y), opacity: 1 }, { ...C.at(small, bx, rim), opacity: 1 }], 250));
  const origin = el.sq.style.transformOrigin;
  el.sq.style.transformOrigin = `50% ${parseFloat(el.style.height) - 2 - PEOPLE.small.h}px`;
  const tip = X.run.fx(el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${-d * 180}deg)` }], { duration: 550, fill: "forwards" });
  await $(C.move(el, [sunk(bx, rim), sunk(bx, L.y + 2)], 550));
  await both(
    $(C.move(el, [sunk(bx, L.y + 2), { ...sunk(bx, L.y + 2), opacity: 0 }], 150)),
    async () => { await $(C.move(legs.el, [{ ...C.at(legs, bx, L.y - 14), opacity: 0 }, { ...C.at(legs, bx, L.y - 14), opacity: 1 }], 150)); },
  );
  tip.cancel();
  el.sq.style.transformOrigin = origin;
  el.style.clipPath = "";
  for (let k = 0; k < 8; k++) { C.pose(legs, k % 2, d); await wait(X, 300); }
  // a hand to the suit
  await $(C.walk(puller, L, bx - face * reach, 30));
  front(puller);
  pose(X, puller, "reach", face);
  await wait(X, 800);
  // up and out
  pose(X, puller, "hoist", face);
  await $(C.move(legs.el, [{ ...C.at(legs, bx, L.y - 14), opacity: 1 }, { ...C.at(legs, bx, L.y - 28), opacity: 1 }], 350));
  pose(X, small, "stand", -face);
  front(small);
  front(puller);
  await both(
    $(C.move(legs.el, [{ ...C.at(legs, bx, L.y - 28), opacity: 1 }, { ...C.at(legs, bx, L.y - 28), opacity: 0 }], 250)),
    async () => { await $(C.move(small.el, [{ ...C.at(small, bx, L.y - 22), opacity: 0 }, { ...C.at(small, bx, L.y - 22), opacity: 1 }], 250)); },
  );
  legs.el.remove();
  await wait(X, 700);
  // and down on his feet, the hand on him all the way
  const to = bx - face * (narrow ? 52 : 22);
  const down = $(C.move(small.el, [{ ...C.at(small, bx, L.y - 22), opacity: 1 }, { ...C.at(small, to, L.y - 14), opacity: 1 }, { ...C.at(small, to, L.y), opacity: 1 }], 900));
  await both(down, async () => { await $(C.walk(puller, L, to - face * (reach + 6), 26)); pose(X, puller, "reach", face); });
  C.place(small, to, L.y);
  await wait(X, 900);
  pose(X, puller, "stand", face);
  if (father) { // back to his place, facing the doors
    await $(C.walk(father, L, X.mid - d * 40, 40));
    pose(X, father, "stand", d);
  }
  if (narrow) {
    await $(C.walk(girl, L, bx - gd * 16, 30));
    pose(X, girl, "floor", gd);
    front(girl);
    girl.bag = wearFrame(girl.el, S.bag, Math.round(BAG_AT[0]) + 1, (KH - 1 - 11) * 2, "bag", P.bag);
    left.el.remove();
    await wait(X, 300);
  }
}
// Inside a block of flats: two doors on a stair.
async function flats(X) {
  const { narrow, P, C, L, d } = X;
  const fam = family(X, narrow ? ["small", "girl"] : ["small", "girl", "boy", "father"]), { girl, small, boy, father } = fam;
  const off = narrow ? { small: 12, girl: -20 } : { small: 56, girl: 12, father: -30, boy: -66 };
  giveBag(X, girl, P.bag);
  // they face door b (narrow: the bare wall); door a is behind them
  await arrive(X, Object.entries(fam).map(([k, a]) => [a, X.mid + d * off[k], k === "girl" ? "hold" : "stand"]));
  const singers = boy ? [[girl, "hold", "holdSing"], [boy, "stand", "sing"]] : [[girl, "hold", "holdSing"]];
  await sing(X, singers, 3200);
  const young = person(X, "young", 1);
  openDoor(X.room, "a", 1);
  const apple = held(young, propArt().apple, 9, PEOPLE.young.h - 13, "apple");
  pose(X, young, "show", d);
  await atDoor(X, young, X.doorA, d);
  pose(X, young, "show", d);
  await wait(X, 1800);
  // they turn round
  const list = Object.values(fam);
  list.forEach((a) => pose(X, a, a === girl ? "hold" : "stand", -d));
  if (narrow) { bagSet(girl, P.bag); }
  await wait(X, 1100);
  let tall = null, sweet = null;
  if (!narrow) {
    tall = person(X, "tall", -1);
    openDoor(X.room, "b", 1);
    sweet = held(tall, propArt().sweets, 9, PEOPLE.tall.h - 13, "sweets");
    await atDoor(X, tall, X.doorB, -d);
    pose(X, tall, "show", -d);
    await wait(X, 500);
    list.forEach((a) => pose(X, a, a === girl ? "hold" : "stand", d));
    await wait(X, 900);
    // the girl in the middle, the smallest on one side, father and boy on the other
    const to = { girl: X.mid, small: X.mid + d * 44, father: X.mid - d * 40, boy: X.mid - d * 80 };
    const moves = Object.entries(fam).map(([k, a]) => safe(async () => {
      if (k === "girl") a.carry = F("girl", "c0");
      await $(C.walk(a, L, to[k], 40));
      pose(X, a, k === "girl" ? "hold" : "stand", a === small ? -d : d);
      return true;
    }));
    if (!(await Promise.all(moves)).every(Boolean)) throw STOP;
  }
  // the bag on the floor, held open
  // she sets it before her, a hand on each handle
  // beside her, clear of her face: on a wide card toward the smallest
  const gd = narrow ? -d : d, low = narrow ? 0 : 10;
  pose(X, girl, narrow ? "floor" : "beside", gd);
  bagSet(girl, P.bag, low, 2);
  await wait(X, 900);
  young.d = d;
  pose(X, young, "show", d);
  if (tall) pose(X, tall, "show", -d);
  await wait(X, 1100);
  const mouth = () => spot(girl, narrow ? 8 : 13, 9);
  pose(X, young, "throw", d);
  apple.remove();
  await toss(X, propArt().apple, spot(young, 11, PEOPLE.young.h - 8), mouth(), 46, 1100, "apple");
  pose(X, young, "stand", d);
  if (tall) {
    pose(X, tall, "throw", -d);
    sweet.remove();
    await toss(X, propArt().sweets, spot(tall, 11, PEOPLE.tall.h - 8), mouth(), 46, 1100, "sweets");
    pose(X, tall, "stand", -d);
  }
  await wait(X, 800);
  await dive(X, fam, gd);
  await wait(X, 600);
  pose(X, girl, "hold", gd);
  bagSet(girl, P.bag);
  openDoor(X.room, "a", 1);
  await both(vanish(X, young), async () => { if (tall) await vanish(X, tall); });
  openDoor(X.room, "a", 0);
  openDoor(X.room, "b", 0);
  girl.carry = F("girl", "c0");
  await depart(X, list);
}
// Night: the last gate, with the full bag and the empty bowl.
async function lastGate(X) {
  const { narrow, d, C, L } = X, S = propArt();
  let girl, boy, small, ride, hound;
  const spots = [];
  if (narrow) {
    small = person(X, "small");
    girl = person(X, "girl");
    giveBag(X, girl, 4);
    girl.carry = F("girl", "aw0");
    spots.push([small, X.X0 - d * 46], [girl, X.X0 - d * 84, "arms"]);
    bagSet(girl, 4, 6, -10);
  } else {
    ride = person(X, "ride");
    girl = person(X, "girl");
    boy = person(X, "boy");
    hound = dog(X);
    girl.carry = F("girl", "sw0");
    boy.carry = F("boy", "sw0");
    girl.bag = wearFrame(girl.el, S.sling, SLING_X, SLING_Y, "bag");
    spots.push([ride, X.X0 - d * 50, "hold"], [girl, X.X0 - d * 96, "sling"], [boy, X.X0 - d * (96 + SLING_GAP), "sling"], [hound, X.X0 - d * 214]);
  }
  await arrive(X, spots);
  const singers = boy ? [[girl, "sling", "slingSing"], [boy, "sling", "slingSing"]] : [[girl, "arms", "armsSing"]];
  const beat = (k) => { if (ride) pose(X, ride, k % 2 ? "beat1" : "beat2"); else pose(X, small, k % 2 ? "beat" : "beat2", d); };
  for (let k = 0; k < 8; k++) {
    beat(k);
    singers.forEach(([a, shut, open], i) => pose(X, a, (k + i) % 3 === 2 ? shut : open));
    if (k % 3 === 0) note(X, singers[(k / 3) % singers.length][0]);
    await wait(X, 600);
  }
  const man = person(X, "man", -d, variantOf(X.P, -d));
  X.C.swap(man, emptyArt(man.v));
  await swing(X, true);
  await atDoor(X, man, X.X0, -d);
  X.unsway = sway_(X);
  for (let k = 0; k < 4; k++) { beat(k); await wait(X, 450); }
  if (ride) pose(X, ride, "hold"); else pose(X, small, "stand", d);
  singers.forEach(([a, shut]) => pose(X, a, shut));
  pose(X, man, "tilt");
  await wait(X, 500);
  pose(X, man, "over");
  await wait(X, 2200);
  pose(X, man, "tilt");
  await wait(X, 300);
  pose(X, man, "under");
  await wait(X, 900);
  pose(X, man, "feel");
  await wait(X, 1100);
  // the coin, up into the open mitten
  if (ride) pose(X, ride, "open"); else pose(X, small, "take", d);
  const up = ride ? 30 : 10;
  const PM = PEOPLE.man.h;
  const offer = ride ? "offer" : "offerLow";
  pose(X, man, offer);
  const hx = ride ? 11 : 13, hy = ride ? PM + 1 : 10;
  const coin = held(man, S.coin, hx, hy, "coin");
  await wait(X, 300);
  // he steps up until his hand is at the mitten
  const taker = ride || small, mitt = spot(taker, ride ? 12 : 11, up), want = mitt.x - man.d * hx * 2;
  await $(C.walk(man, L, want, 26));
  pose(X, man, offer, -d);
  await wait(X, 600);
  const got = wearFrame(taker.el, S.coin, (CX + (ride ? 12 : 11) + 1) * 2 - 6, (taker.h / 2 - 2 - up) * 2 - 6, "coin");
  coin.remove();
  await wait(X, 800);
  await $(C.walk(man, L, X.X0, 26));
  pose(X, man, "under", -d);
  // he holds the mitten before his face and looks into it
  if (ride) { pose(X, ride, "peer"); got.style.left = `${(CX + 9) * 2}px`; got.style.top = `${(taker.h / 2 - 1 - 36) * 2 - 4}px`; }
  else { pose(X, small, "peer", d); got.style.left = `${(CX + 9) * 2 - 4}px`; got.style.top = `${(small.h / 2 - 2 - 12) * 2 - 6}px`; }
  await wait(X, 3200);
  got.remove();
  if (ride) pose(X, ride, "hold"); else pose(X, small, "stand", d);
  await wait(X, 300);
  X.unsway();
  gateSet(X.gate, 2);
  await vanish(X, man);
  await swing(X, false);
  if (narrow) { await depart(X, [small, girl]); return; }
  // the bag goes out between the two, both turned: the girl now behind it
  await departSling(X, [ride, girl, boy, hound]);
}
// The two with the bag turn on the spot: the boy now leads and the girl
// follows, and the bag, which stays where it is between them, is at his back.
async function departSling(X, [ride, girl, boy, hound]) {
  const { C, L, d } = X, speed = Math.max(48, Math.abs(ride.x - X.start) / 6.5);
  for (const a of [girl, boy]) { const v = variantOf(X.P, -d); if (v !== a.v) { C.swap(a, sheet(a.kind, v)); a.v = v; } }
  pose(X, girl, "tail", -d);
  pose(X, boy, "lead", -d);
  girl.bag.remove();
  boy.bag = wearFrame(boy.el, propArt().sling, SLING_X, SLING_Y, "bag");
  girl.carry = F("girl", "tw0");
  boy.carry = F("boy", "lw0");
  await wait(X, 500);
  const gap = girl.x - boy.x; // she keeps her place behind him
  const out = (a, delay) => safe(async () => {
    await $(C.wait(delay));
    if (a === ride) { const v = variantOf(X.P, -d); if (v !== a.v) { C.swap(a, sheet("ride", v)); a.v = v; } }
    await $(C.walk(a, L, X.start + (a === girl ? gap : 0), speed));
    await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 350));
    return true;
  });
  const all = [out(hound, 0), out(boy, 400), out(girl, 400), out(ride, 1400)];
  if (!(await Promise.all(all)).every(Boolean)) throw STOP;
}
// The bag between two, at the back of the one who leads.
// Their hands are SLING_GAP px apart from middle to middle of the two.
const SLING_GAP = 72, SLING_X = -13 * 2 - 2, SLING_Y = (KH - 1 - 14) * 2 - 2;
const EMPTY = Object.fromEntries(Object.keys(VARIANTS).map((v) => [v, lazyArt({ s: made(() => framesOf("man", { ...dressOf("man", v), empty: true })) })]));
const emptyArt = (v) => EMPTY[v]().s;
// The evening at home: the sharing, and the smallest asleep.
async function home(X) {
  const { narrow, C, L, d, P } = X, S = propArt(), mid = X.mid;
  const piece = (sp, name, x, y = L.y) => { const a = C.actor(sp, actorName(name)); a.kind = name; C.place(a, x, y, 1); a.el.style.opacity = "0"; return a; };
  const show = (a) => $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 0 }, { ...C.at(a, a.x, a.y), opacity: 1 }], 500));
  const father = narrow ? null : person(X, "father", -1);
  const chair = piece(S.chair, "chair", mid + 40);
  const girl = person(X, "girl", 1), boy = narrow ? null : person(X, "boy", -1);
  const small = piece(S.sit, "small", mid + 36, L.y - 2);
  const table = piece(S.table, "table", mid - 14); // over his knees: he sits up to it
  if (father) front(father);
  const hound = narrow ? null : dog(X);
  // on the table: cols from its left
  const onTable = (sp, x, look) => wearFrame(table.el, sp, Math.round(x + table.w / 2 - sp.w / 2), 20 - sp.h, look);
  onTable(S.lying, -22, "lying"); // between the two faces
  onTable(S.heap0, -19, "pile");
  onTable(S.coin, 23, "coin");
  C.place(girl, mid - 62, L.y, 1);
  pose(X, girl, "stand", 1);
  if (boy) { C.place(boy, mid - 10, L.y, -1); pose(X, boy, "stand", -1); }
  if (father) { C.place(father, mid + 70, L.y, -1); pose(X, father, "stand", -1); }
  if (hound) { C.place(hound, mid - 24, L.y, 1); pose(X, hound, "gaze", 1); }
  const all = [father, chair, girl, boy, table, small, hound].filter(Boolean);
  all.forEach((a) => { a.el.style.opacity = "0"; });
  const shown_ = all.map((a) => safe(async () => { await show(a); return true; }));
  if (!(await Promise.all(shown_)).every(Boolean)) throw STOP;
  await wait(X, 1500);
  // the sharing: one to her side, one to his, every third to the smallest's
  const sides = narrow ? [-46, 12] : [-46, 5, 13];
  const heaps = {};
  const grow = (i) => {
    const had = heaps[i];
    heaps[i] = { n: had ? had.n + 1 : 1 };
    const sp = S[heaps[i].n > 1 ? "heap1" : "heap2"];
    heaps[i].box = onTable(sp, sides[i], `heap-${i}`);
    if (had) had.box.remove();
  };
  async function deal(a, i) {
    pose(X, a, "reach");
    await wait(X, 420);
    const from = { x: table.x - 8, y: L.y - 22 }, to = { x: table.x + sides[i], y: L.y - 20 };
    pose(X, a, "put");
    await toss(X, S.walnut, from, to, 14, 520, "walnut");
    grow(i);
    pose(X, a, "stand");
    await wait(X, 260);
  }
  if (narrow) { for (let k = 0; k < 4; k++) await deal(girl, k % 2); }
  else {
    for (let k = 0; k < 2; k++) { await deal(girl, 0); await deal(boy, 1); await deal(girl, 2); C.pose(small, k, 1); }
    // one twice to his own side
    await deal(boy, 1);
    await deal(boy, 1);
    pose(X, girl, "look", 1);
    for (let k = 0; k < 4; k++) { X.run.fx(girl.el.sq, [{ transform: "translateX(0)" }, { transform: "translateX(6px)" }], { duration: 300, fill: "forwards" }); await wait(X, 400); }
    pose(X, boy, "reach");
    await wait(X, 500);
    heaps[1].box.remove();
    heaps[1].box = onTable(S.heap2, sides[1], "heap-1");
    pose(X, boy, "put");
    await toss(X, S.walnut, { x: table.x + sides[1], y: L.y - 20 }, { x: table.x + sides[2], y: L.y - 20 }, 16, 700, "walnut");
    grow(2);
    X.run.fx(girl.el.sq, [{ transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 300, fill: "forwards" });
    pose(X, boy, "stand");
    pose(X, girl, "stand", 1);
  }
  await wait(X, 600);
  C.pose(small, 1, 1);
  await wait(X, 1400);
  C.pose(small, 2, 1);
  await wait(X, 1800);
  // the mitten is tried, and shuts again
  const trier = father || girl;
  await $(C.walk(trier, L, mid + (father ? 76 : 72), 30));
  pose(X, trier, father ? "open" : "reach", -1);
  await wait(X, 800);
  C.pose(small, 3, 1);
  pose(X, trier, "stand", -1); // his hand off it, the walnut seen
  await wait(X, 2000);
  C.pose(small, 2, 1);
  pose(X, trier, "stand", -1);
  await wait(X, 800);
  if (hound) for (let k = 0; k < 5; k++) { pose(X, hound, k % 2 ? "gaze" : "push"); await wait(X, 800); }
  await wait(X, 1200);
  const gone = all.map((a) => safe(async () => { await vanish(X, a); return true; }));
  if (!(await Promise.all(gone)).every(Boolean)) throw STOP;
}
const PLAYS = { dog: dogScene, setout: setOut, street, gate: gateSong, flats, lastgate: lastGate, home };

// ---- without a card: along the bottom of the screen
async function edge(X) {
  const { C, P, d, L } = X, scene = X.scene;
  const kinds = scene === "dog" ? ["dog"] : scene === "setout" || scene === "street" ? ["girl", "small"] : scene === "gate" || scene === "flats" ? ["girl", "boy", "small"] : ["girl", "boy"];
  const fam = family(X, kinds), night = scene === "lastgate" || scene === "home";
  const lead = L.x0, mid = innerWidth / 2;
  if (fam.girl) {
    if (night) {
      fam.girl.carry = F("girl", "sw0");
      fam.boy.carry = F("boy", "sw0");
      fam.girl.bag = wearFrame(fam.girl.el, propArt().sling, SLING_X, SLING_Y, "bag");
    } else { giveBag(X, fam.girl, scene === "gate" || scene === "flats" ? 2 : 0); fam.girl.carry = F("girl", "c0"); }
  }
  const list = Object.values(fam);
  const place = (i) => mid - d * i * (night ? SLING_GAP : 48);
  const all = list.map((a, i) => safe(async () => {
    // the two with the bag come and go together, the bag between them
    await $(C.wait(night ? 0 : i * 700));
    C.place(a, lead + (night ? d * (list.length - 1 - i) * SLING_GAP : 0), L.y, d);
    a.el.style.opacity = "0";
    X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 350 });
    a.el.style.opacity = "";
    await $(C.walk(a, L, place(i), Math.max(60, innerWidth / 9)));
    pose(X, a, a.kind === "dog" ? "stand" : night ? "sling" : a.kind === "girl" ? "hold" : "stand", d);
    return true;
  }));
  if (!(await Promise.all(all)).every(Boolean)) throw STOP;
  if (scene === "dog") { pose(X, fam.dog, "howl"); note(X, fam.dog); await wait(X, 2200); }
  else if (fam.small && kinds.length === 3) { pose(X, fam.small, "shout", d); note(X, fam.small, true); await wait(X, 3800); pose(X, fam.small, "stand"); }
  else await wait(X, 1800);
  const far = L.x1;
  const gone = list.map((a, i) => safe(async () => {
    await $(C.walk(a, L, far - (night ? d * i * SLING_GAP : 0), Math.max(60, innerWidth / 9)));
    await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 350));
    return true;
  }));
  if (!(await Promise.all(gone)).every(Boolean)) throw STOP;
}

// ---- one sequence
async function play(run, ctx) {
  if (!sceneOf(ctx)) return;
  const st = run.kr || (run.kr = {});
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "krDate", {}), P = planOf(ctx, D.st), look = LOOKS.of(ctx), scene = P.scene;
  const cell = cellOf(ctx);
  diaryMark(D, "seq", { ...(D.st.seq || {}), [cell]: P.n + 1 });
  if (scene === "gate") diaryMark(D, "gates", (D.st.gates || 0) + 1);
  if (scene === "flats") diaryMark(D, "flats", (D.st.flats || 0) + 1);
  const indoor = scene === "flats" || scene === "home";
  const plat = pickPlat(run, st, scene === "lastgate" ? 100 : 84);
  const narrow = plat ? plat.width < WIDE_W : false;
  // the side of the gate changes from one sequence to the next
  st.side = -(st.side || 1);
  let d = st.side, deco = null;
  // without a card even the home scenes are walked out of doors
  const out_ = indoor && !plat ? { ...P, scene: scene === "home" ? "lastgate" : "gate", indoor: false, cold: ctx.band === "freezing" } : P;
  const X = { run, P: out_, look, scene, narrow, plat, unsway: () => {} };
  if (plat) {
    X.d = d;
    X.L = { x0: plat.l, x1: plat.r, y: plat.top, c: plat };
    X.X0 = gateX(plat, d, narrow);
    X.start = d < 0 ? plat.r - 18 : plat.l + 18;
    X.end = d < 0 ? plat.l + 18 : plat.r - 18;
    X.mid = (plat.l + plat.r) / 2;
    X.doorA = d < 0 ? plat.r - 24 : plat.l + 24;
    X.doorB = d < 0 ? plat.l + 24 : plat.r - 24;
    if (scene === "setout") deco = null;
    else if (indoor) { deco = roomScene(run, X, scene); X.room = deco; }
    else { deco = gateScene(run, X); X.gate = deco; }
  } else {
    // along the bottom of the screen always from left to right
    d = 1;
    X.d = d;
    X.L = edgeLeg(d);
  }
  const drop = () => { if (deco) DECOR.remove(deco, true); };
  let done = false;
  try {
    done = await castPass(run, { legs: [X.L], speed: 55, cycle: 480, stand: null, jump: 0 }, async (C) => {
      run.onHalt.add(drop);
      X.C = C;
      await (plat ? PLAYS[scene](X) : edge(X));
    });
  } finally {
    run.onHalt.delete(drop);
    X.unsway();
    if (deco) { if (done) DECOR.retire(deco); else drop(); }
  }
  await run.sleep(done ? 2500 : 1500);
}

defineSeason({
  id: "korindjanje-rs",
  name: "Korinđanje",
  aka: ["korinđaši"],
  since: "0.3.4",
  version: 2,
  cultures: ["serbia"],
  date: DATE.fixed(1, 6),
  region: "Vojvodina",
  parts: { lead: { days: 0 }, day: { phases: ["afternoon", "dusk", "night"] }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the smallest", select: '[data-sf-actor="korindjanje-small"]' },
    decor: { name: "the gate", id: "korindjanje-gate", min: 1 },
  },
  internals: { ART, PEOPLE, POSES, NAMES, RIDE, DOGS, sceneOf, planOf, stepOf, variantOf, smallOf, ROW, STREET_ROW, SLING_GAP, BAG, SIT, LEGS, WIDE_W, NARROW_W },
});
