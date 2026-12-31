// jokkmokks-marknad-se: Jokkmokks marknad, the first Thursday of February and two days more (two market stalls in the snow, people round as balls in their layers, breath, and a man in a thin coat who gets one warm thing more each day; a house to get warm in)
//
// The winter market of Jokkmokk. The stalls outdoors, the three days and the
// wrapping up are the research's; going in to get warm is one source's. The
// hours, the opening and packing, the two traders, the goods and the thin man
// are the show's own. Plain winter clothes and plain goods only: no dress,
// drum, tent or animal of any people. No umbrella. All of it is drawn inside
// card decorations, so a trader can stand behind a table.

// ---- art: the people
const JM_PAL = {
  ...PAL,
  s: "#eab58c", S: "#c98f6a", r: "#8e3f3d", R: "#d9605a", k: "#23201f", Z: "#33291f", L: "#4a4552", F: "#eae4d6",
  E: "#8b8d93", e: "#6c6e76", G: "#3f8a4c", J: "#8a5a36", j: "#6b4328", Y: "#e8b83a", B: "#d6bc8c", b: "#b39a6c",
  V: "#7d4f9e", i: "#5f3a7a", "1": "#5b93cf", C: "#f1e7cc", O: "#ee8424", o: "#33201f", c: "#bf6416", T: "#2f8f8a", t: "#22645f",
  D: "#2f5a41", d: "#213f2e", W: "#8a2f38", w: "#661f28", H: "#9a9489", h: "#c9c9c9", N: "#4a2f1d", P: "#a87b46", p: "#c9a06a",
  M: "#cc3b32", m: "#97251f", I: "#3f9a5a", A: "#6d7a3c", a: "#515c2a", y: "#f7d35a",
  "2": "#8c7a5e", "3": "#6c5e47", "4": "#7b7a76", "5": "#5e5d59", "6": "#2b6b3c",
  n: "#ffffff", q: "#9fb6cc", Q: "#b9cbdd", X: "#cfc6b2", x: "#aaa08b", z: "#8d96a0", g: "#cfe6f7", f: "#ffdf8a",
};
const GW = 30, GH = 32, GY = 31, CX = 15; // a person's grid: feet on row GY, facing right
// coat, shade, rain coat, hat, scarf, hair, torso, leg, half width
const JM_WHO = {
  seller: { coat: "E", shade: "e", wet: "4", wshade: "5", hat: "G", scarf: "F", hair: "h", torso: 10, leg: 5, half: 6, cheeks: true, bare: true },
  baker: { coat: "J", shade: "j", wet: "A", wshade: "a", hat: "Y", scarf: "F", hair: "N", torso: 10, leg: 5, half: 6, beard: true, bare: true },
  thin: { coat: "B", shade: "b", wet: "2", wshade: "3", hat: null, scarf: null, hair: "J", torso: 11, leg: 9, half: 3, nose: true, thin: true },
  mother: { coat: "V", shade: "i", wet: "i", wshade: "L", hat: "C", scarf: "T", hair: "Z", torso: 10, leg: 5, half: 5, mitt: "T" },
  child: { coat: "O", shade: "c", wet: "Y", wshade: "c", hat: "O", scarf: "I", hair: "Z", torso: 7, leg: 3, half: 5, child: true, mitt: "I" },
  oldman: { coat: "D", shade: "d", wet: "A", wshade: "a", hat: "H", scarf: "X", hair: "h", torso: 10, leg: 4, half: 5, mustache: true, mitt: "P" },
  oldwoman: { coat: "W", shade: "w", wet: "w", wshade: "r", hat: "L", scarf: "C", hair: "h", torso: 9, leg: 4, half: 5, cheeks: false, mitt: "X" },
};
// Arms: near and far hand [dx, dy] from the shoulder; tuck: the hands are in the armpits.
const ARMS = {
  rest: { n: [6, 6], f: [-7, 6] }, sw1: { n: [8, 5], f: [-5, 7] }, sw3: { n: [4, 7], f: [-8, 5] },
  pits: { n: [-3, 3], f: [3, 2], tuck: true },
  reach: { n: [11, 1], f: [-7, 6] }, hands: { n: [11, 2], f: [9, 4] }, reachhi: { n: [11, -5], f: [-7, 6] },
  clapo: { n: [10, -6], f: [9, 6], ne: [6, -1] }, clapc: { n: [10, 0], f: [9, 0] },
  low: { n: [10, 6], f: [8, 6] }, mid: { n: [11, -1], f: [9, -1] }, high: { n: [10, -9], f: [7, -9], ne: [10, -2] },
  shake1: { n: [11, 6], f: [-7, 6] }, shake2: { n: [11, 10], f: [-7, 6] }, give: { n: [11, -3], f: [-7, 6] },
  show: { n: [9, -5], f: [-9, -5], ne: [9, 2], fe: [-9, 2] }, hold: { n: [8, 3], f: [-7, 6] },
};
// name, legs, arms, extras (hx/hy head, lean, hunch, mouth, up: eyes raised, proud: rosy)
const POSE_LIST = [
  ["stand", "stand", "rest"], ["w1", "w1", "sw1"], ["w2", "w2", "rest"], ["w3", "w3", "sw3"], ["w4", "w4", "rest"],
  ["stamp", "stamp", "rest"], ["cold", "stand", "pits", { hunch: true }],
  ["t1", "t1", "pits", { hunch: true }], ["t2", "t2", "pits", { hunch: true }], ["tstand", "tip", "pits", { hunch: true }],
  ["reach", "stand", "reach"], ["hands", "stand", "hands"], ["duck", "stand", "hands", { hx: 3, hy: 4, lean: 2 }], ["reachhi", "stand", "reachhi"],
  ["clapo", "stand", "clapo"], ["clapc", "stand", "clapc"], ["low", "stand", "low"], ["mid", "stand", "mid"], ["high", "stand", "high"],
  ["easy", "stand", "rest", { mouth: "smile" }], ["smile", "stand", "hands", { mouth: "smile" }],
  ["lookdown", "stand", "rest", { hx: 2, hy: 3 }], ["lookup", "stand", "rest", { hy: -1, up: true }], ["offer", "stand", "give", { hy: -1, up: true }],
  ["shake1", "stand", "shake1", { lean: 2, hx: 2, hy: 2, mouth: "smile" }], ["shake2", "stand", "shake2", { lean: 2, hx: 2, hy: 3, mouth: "smile" }],
  ["show", "stand", "show", { mouth: "smile" }], ["peer", "stand", "pits", { hunch: true, lean: 3, hx: 3 }],
  ["hold", "stand", "hold"], ["h1", "w1", "hold"], ["h2", "w2", "hold"], ["h3", "w3", "hold"], ["h4", "w4", "hold"],
  ["stiff", "stand", "pits", { hunch: true, hy: 1 }], ["s1", "t1", "pits", { hunch: true, hy: 1 }], ["s2", "t2", "pits", { hunch: true, hy: 1 }],
  ["proud", "stand", "rest", { proud: true, hy: -1, mouth: "smile" }], ["p1", "w1", "sw1", { proud: true, hy: -1 }], ["p3", "w3", "sw3", { proud: true, hy: -1 }],
  ["pdoor", "stand", "reach", { proud: true, mouth: "smile" }],
];
const JM_F = Object.fromEntries(POSE_LIST.map((p, i) => [p[0], i]));
function bodyAt(who, pose, bent) {
  const o = JM_WHO[who], [, legs, arms, x = {}] = POSE_LIST[JM_F[pose]], u = ARMS[arms];
  const up = legs === "tip" || legs === "t1" || legs === "t2" ? (o.thin ? 3 : 1) : 0;
  const hip = GY - o.leg - up, top = hip - o.torso + 1, lean = (x.lean || 0) + (bent ? 3 : 0);
  const sh = [CX + lean, top + 2];
  const at = ([dx, dy]) => [sh[0] + Math.round(o.child ? dx * 0.75 : dx), sh[1] + Math.round(o.child ? dy * 0.6 : dy)];
  const head = [CX - 4 + (x.hx || 0) + lean + (bent ? 1 : 0), top - 7 + (x.hy || 0) + (bent ? 1 : 0)];
  return { o, legs, u, x, hip, top, lean, sh, near: at(u.n), far: at(u.f), ne: u.ne && at(u.ne), fe: u.fe && at(u.fe), head };
}
// look: rain (hoods, rain coats), frost, snow, hot, thaw (scarves loose), wind, bent; gear: the thin man's things, or a trader's mittens
function personFrame(who, pose, look = {}, gear = 0) {
  const b = bodyAt(who, pose, look.storm), { o, legs, x, hip, top, lean, head, u } = b;
  const g = grid(GW, GH), [P, H, V] = pen(g);
  const thick = (from, to, ch) => { line(g, from[0], from[1], to[0], to[1], ch); line(g, from[0], from[1] + 1, to[0], to[1] + 1, ch); };
  const coatOff = look.hot && !o.thin;
  const coat = look.rain ? o.wet : coatOff ? "F" : o.coat, shade = look.rain ? o.wshade : coatOff ? "X" : o.shade;
  const trousers = o.child ? coat : o.thin ? "L" : "L";
  const mitt = look.hot ? (o.thin && gear >= 1 ? "M" : null) : o.thin ? (gear >= 1 ? "M" : null) : o.bare ? (gear ? "M" : null) : o.mitt;
  const hand = (at) => {
    const [hx, hy] = at;
    if (!mitt) { H(hx, hx + 1, hy, "s"); H(hx, hx + 1, hy + 1, "s"); return; }
    // a mitten: round, with its thumb, and a cuff
    H(hx - 1, hx + 1, hy - 1, mitt); H(hx - 1, hx + 2, hy, mitt); H(hx - 1, hx + 2, hy + 1, mitt); H(hx, hx + 1, hy + 2, mitt); P(hx + 2, hy - 2, mitt);
  };
  const arm = (to, elbow, from, ch) => {
    const mid = elbow || [Math.round((from[0] + to[0]) / 2), Math.round((from[1] + to[1]) / 2) + 1];
    thick(from, mid, ch); thick(mid, to, ch);
    if (!u.tuck) hand(to);
  };
  if (!u.tuck) arm(b.far, b.fe, [b.sh[0] - o.half + 2, b.sh[1]], shade);
  // legs and boots
  const leg = (at, lift = 0) => {
    const w = o.child ? 3 : 2;
    // the thin man's cold toes: the heel stands clear of the snow, only the toe is down
    const toes = o.thin && (legs === "tip" || legs === "t1" || legs === "t2");
    if (toes) {
      for (let y = hip + 1; y <= GY - 4; y++) { const xx = Math.round(CX - 1 + at * ((y - hip) / (GY - hip))); H(xx, xx + 1, y, trousers); }
      const x0 = CX - 1 + at, f = GY - lift;
      H(x0, x0 + 1, f - 3, "Z"); H(x0, x0 + 2, f - 2, "Z"); H(x0 + 1, x0 + 3, f - 1, "Z"); H(x0 + 2, x0 + 3, f, "Z");
      return;
    }
    for (let y = hip + 1; y <= GY - lift; y++) {
      const k = (y - hip) / Math.max(1, GY - hip), xx = Math.round(CX - 1 + at * k);
      H(xx, xx + w - 1, y, y >= GY - lift - 1 ? "Z" : trousers);
    }
    H(CX - 1 + at, CX + w - 1 + at + (o.thin ? 1 : 0), GY - lift, "Z");
  };
  const [a, c, ua, uc] = { stand: [-3, 2, 0, 0], tip: [-2, 1, 0, 0], t1: [-4, 3, 0, 1], t2: [-1, 1, 1, 0], w1: [-5, 4, 0, 0], w2: [-2, 1, 2, 0], w3: [4, -4, 0, 0], w4: [1, -1, 0, 2], stamp: [-3, 5, 0, 4] }[legs];
  leg(a, ua); leg(c, uc);
  if (legs === "stamp") H(CX + 2, CX + 6, GY - 5, trousers);
  // the body: round with its layers, or thin
  const h = o.half, end = hip + (o.thin ? 2 : o.child ? 0 : 1);
  for (let y = top; y <= end; y++) {
    const i = y - top, j = end - y, inset = o.thin ? (i === 0 ? 1 : 0) : (i === 0 ? 3 : i === 1 ? 1 : 0) + (j === 0 ? 2 : j === 1 ? 1 : 0);
    const d = Math.round(lean * Math.max(0, hip - y) / Math.max(1, hip - top));
    H(CX - h + d + inset, CX + h - 1 + d - inset, y, coat);
    P(CX - h + d + inset, y, shade); P(CX - h + d + inset + 1, y, shade);
  }
  if (o.thin) V(CX + 1 + lean, top + 2, end, shade);
  if (look.rain) V(CX + h - 3 + lean, top + 3, end - 2, "h");
  // shoulders drawn up to the ears
  const [hx, hy] = head;
  if (x.hunch) { H(CX - h + lean, CX - h + 2 + lean, top - 1, coat); H(CX - h + 1 + lean, CX - h + 2 + lean, top - 2, coat); H(CX + h - 2 + lean, CX + h - 1 + lean, top - 1, coat); }
  // the head, facing right
  const F = (c0, c1, y, ch) => H(hx + c0, hx + c1, hy + y, ch);
  F(2, 5, 0, o.hair); F(1, 6, 1, o.hair); F(0, 7, 2, o.hair); F(2, 7, 2, "s"); F(0, 7, 3, "s"); F(0, 7, 4, "s"); F(1, 7, 5, "s"); F(2, 6, 6, "s");
  F(0, 1, 3, o.hair); F(0, 1, 4, o.hair); F(1, 1, 5, o.hair);
  const ey = x.up ? 2 : 3;
  F(4, 4, ey, "k"); F(6, 6, ey, "k");
  if (look.frost) { F(3, 4, ey - 1, "n"); F(6, 7, ey - 1, "n"); }
  if (o.nose) { F(8, 9, 4, "S"); F(8, 8, 3, "s"); }
  if (o.cheeks || x.proud || (look.frost && !o.beard)) { F(3, 3, 4, "R"); F(7, 7, 4, "R"); }
  if (x.mouth === "smile") { F(4, 6, 5, "r"); F(3, 3, 4, "r"); F(7, 7, 4, "r"); } else F(5, 6, 5, "r");
  if (o.mustache) F(4, 7, 4, look.frost ? "n" : "h");
  // cold in his thin coat, he has its collar up
  if (o.thin && x.hunch) { F(0, 0, 4, shade); F(0, 1, 5, coat); F(0, 2, 6, coat); F(1, 3, 7, coat); F(7, 7, 6, coat); F(7, 7, 7, shade); }
  if (o.hair === "Z" && !o.child) { F(-1, 1, 4, o.hair); F(-1, 0, 5, o.hair); }
  // what is on the head: a plain round hat; the thin man's comes on the third day
  const hat = o.thin ? (gear >= 3 ? "M" : null) : o.hat;
  if (o.child) {
    // wrapped up: a hood, and the scarf up to the eyes, round and round
    F(1, 6, -1, coat); F(0, 7, 0, coat); F(-1, 8, 1, coat); F(-1, 2, 2, coat); F(8, 8, 2, coat);
    for (let y = 2; y <= 7; y++) F(-1, 1, y, coat);
    F(2, 7, ey, "s"); F(4, 4, ey, "k"); F(6, 6, ey, "k"); F(2, 7, 1, coat);
    if (look.hot) { F(3, 7, ey + 1, "s"); F(3, 7, ey + 2, "s"); F(5, 6, ey + 2, "r"); }
    else { F(1, 8, ey + 1, o.scarf); F(1, 8, ey + 2, "6"); F(1, 8, ey + 3, o.scarf); F(0, 8, ey + 4, o.scarf); F(1, 7, ey + 5, "6");
      // frost: a few loose white dots, never a band
      if (look.frost) { F(2, 2, ey + 1, "n"); F(7, 7, ey + 3, "n"); F(3, 3, ey + 4, "n"); } }
  } else if (hat) {
    F(2, 5, -2, hat); F(1, 6, -1, hat); F(0, 7, 0, hat); F(0, 8, 1, o.thin ? "m" : hat);
    if (o.thin) { for (let y = 2; y <= 5; y++) F(0, 2, y, hat); }
  }
  if (look.rain && !o.child) {
    F(1, 6, -3, coat); F(0, 7, -2, coat); F(-1, 8, -1, coat); F(-1, 8, 0, coat); F(-1, 2, 1, coat); F(7, 8, 1, coat);
    for (let y = 2; y <= 7; y++) F(-1, 1, y, coat);
    F(0, 2, 8, coat);
  }
  // the scarf: wound at the neck, loose in a thaw, its end flying in a wind
  const scarf = o.thin ? (gear >= 2 ? "I" : null) : o.child ? (look.wind ? o.scarf : null) : look.hot ? null : o.scarf;
  // where the scarf is wound: at the neck, and below the mouth of a head bent low
  const nk = Math.max(top, hy + 7);
  if (scarf && !o.child) {
    const l = CX - Math.min(h, 4) + lean;
    if (look.thaw) { line(g, CX - 1 + lean, nk, CX - 1 + lean, nk + 6, scarf); line(g, CX + 2 + lean, nk, CX + 3 + lean, nk + 7, scarf); line(g, CX + lean, nk, CX + lean, nk + 6, scarf); }
    else {
      H(l, CX + Math.min(h, 4) + lean, nk, scarf); H(l + 1, CX + Math.min(h, 4) - 1 + lean, nk - 1, scarf);
      // wound twice: two turns with a fold between them
      if (o.thin) { H(l, CX + 4 + lean, nk, "6"); H(l, CX + 4 + lean, nk + 1, scarf); H(l + 1, CX + 3 + lean, nk + 2, scarf); }
      if (!look.wind) { V(CX + 2 + lean, nk + 1, nk + 5, scarf); V(CX + 3 + lean, nk + 1, nk + 4, scarf); }
      if (look.frost) { P(l + 1, nk, "n"); P(l + 4, nk - 1, "n"); P(CX + 3 + lean, nk + 3, "n"); }
    }
  }
  if (scarf && look.wind) for (let i = 0; i < (look.storm ? 9 : 7); i++) {
    const sy = nk + (look.storm ? 0 : Math.floor(i / 3)), sx = look.ahead ? CX + 4 + lean + i : CX - 4 + lean - i;
    P(sx, sy, scarf); P(sx, sy + 1, scarf);
  }
  // the beard lies over the scarf
  if (o.beard) {
    const hair = look.frost ? "n" : o.hair;
    F(0, 2, 4, hair); F(1, 3, 5, hair); F(2, 7, 6, hair); F(2, 7, 7, hair); F(3, 6, 8, hair); F(7, 7, 5, hair); F(4, 6, 5, "r");
  }
  // the near arm over the body
  // hands in the armpits: the arms crossed tight over the chest, the elbows just outside the body
  if (u.tuck) {
    const out_ = h + (o.thin ? 1 : 0), [sx, sy] = b.sh;
    thick([sx - h + 1, sy], [sx - out_, sy + 4], shade); thick([sx - out_, sy + 4], [sx + h - 2, sy + 2], shade);
    thick([sx + h - 2, sy], [sx + out_, sy + 4], shade); thick([sx + out_, sy + 4], [sx - h + 1, sy + 2], shade);
    if (o.thin) line(g, sx - h + 1, sy + 4, sx + h - 2, sy + 2, coat);
    // mittens stick out under the arms, each with its thumb
    if (mitt) [[sx - out_ - 1, -1], [sx + out_ - 1, 1]].forEach(([mx, d]) => { H(mx, mx + 2, sy - 1, mitt); H(mx, mx + 2, sy, mitt); H(mx, mx + 2, sy + 1, mitt); P(mx + 1 + d, sy - 2, mitt); });
  }
  else arm(b.near, b.ne, b.sh, shade);
  // in the heat the coat hangs over the near arm
  if (coatOff) {
    const mx = Math.round((b.sh[0] + b.near[0]) / 2), my = Math.min(Math.round((b.sh[1] + b.near[1]) / 2), GY - 9);
    for (let i = 0; i < (o.child ? 7 : 10); i++) H(mx - 2 + (i > 6 ? 1 : 0), mx + 3 - (i === 0 ? 1 : 0), my + i, i < 2 || i === 5 ? o.shade : o.coat);
  }
  // snow on the hat and shoulders, with a pale blue-grey edge
  if (look.snow) {
    const t = (o.child ? -1 : hat ? -2 : 0) + hy;
    H(hx + 2, hx + 5, t - 1, "Q"); H(hx + 1, hx + 6, t, "n");
    // (the child's scarf lies over its shoulders: white there would be a pattern)
    if (!o.child) {
      H(CX - h + 1 + lean, CX - h + 3 + lean, top, "n"); H(CX - h + lean, CX - h + 2 + lean, top + 1, "Q");
      H(CX + h - 3 + lean, CX + h - 2 + lean, top, "n");
    }
  }
  return out(g);
}
const LOOK_KEYS = {
  dry: {}, thaw: { thaw: true }, cold: { frost: true }, wind: { wind: true }, windthaw: { wind: true, thaw: true }, windcold: { wind: true, frost: true },
  windR: { wind: true, ahead: true }, windthawR: { wind: true, thaw: true, ahead: true }, windcoldR: { wind: true, frost: true, ahead: true }, stormR: { rain: true, storm: true, wind: true, ahead: true },
  snow: { snow: true }, snowcold: { snow: true, frost: true }, rain: { rain: true }, storm: { rain: true, storm: true, wind: true }, hot: { hot: true }, hotrain: { rain: true, hot: true },
};
// the sheets: a trader bare-handed and in mittens, the thin man with none to three things
const JM_SHEETS = [["seller", 0], ["seller", 1], ["baker", 0], ["baker", 1], ["thin", 0], ["thin", 1], ["thin", 2], ["thin", 3], ["mother", 0], ["child", 0], ["oldman", 0], ["oldwoman", 0]];
const peopleDefs = (key) => Object.fromEntries(JM_SHEETS.map(([who, gear]) => [`${who}${gear}`, { frames: POSE_LIST.map((p) => personFrame(who, p[0], LOOK_KEYS[key], gear)), pal: JM_PAL }]));
const JM_DEFS = Object.fromEntries(Object.keys(LOOK_KEYS).map((k) => [k, peopleDefs(k)]));
const JM_PEOPLE = Object.fromEntries(Object.keys(LOOK_KEYS).map((k) => [k, lazyArt(JM_DEFS[k])]));

// ---- art: the things
const draw = (w, h, fn) => { const g = grid(w, h), [P, H, V] = pen(g); fn(P, H, V, g); return out(g); };
const SW = 40, SH = 39; // a stall: a flat sloping cloth roof on posts over a wooden table
// the goods, each drawn once: what lies or hangs on a stall is what goes into a hand
const tint1 = (rows, ch) => rows.map((r) => r.replace(/#/g, ch));
const MITT = ["..###", "..###", "#.###", "#####", ".####", ".####", "..##."]; // thumb to the left
const PAIRROWS = MITT.map((r) => `${r}.${[...r].reverse().join("")}`);
const MITTR = MITT.map((r) => [...r].reverse().join(""));
const CAPROWS = ["...###...", "..#####..", ".#######.", "mmmmmmmmm", "###...###", "##.....##"];
const SCARFROWS = [".#########.", "###########", ".mmmmmmm###", ".#######.##", ".........##", ".........##", "........#.#"];
const BAGROWS = [".###.", "..#..", ".###.", "#####", "#####", "#####"];
const LOAFROWS = ["..ppppp..", ".PPpPpPP.", "PPPPPPPPP", "PPPPPPPPP", ".JJJJJJJ."];
const lay = (P, rows, x0, y0) => rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") P(x0 + x, y0 + y, ch); }));
// col and row of each thing on the table, and what colour it is
const TABLE = { hat: [0, 23], scarf: [8, 24], mitts: [[18, 24], [34, 24]], loaves: [[2, 24], [12, 24], [22, 24]] };
const stall = (stripe, mitts, taken, beat = 0) => draw(SW, SH, (P, H, V) => {
  for (let y = 0; y < 8; y++) { const in_ = Math.max(0, 4 - Math.ceil(y / 2)) + (beat && y < 3 ? 1 : 0); for (let x = in_; x < SW - in_; x++) P(x, y + (beat && x % 10 < 5 && y > 4 ? 1 : 0), Math.floor((x + 1) / 5) % 2 ? "F" : stripe); }
  for (let x = 0; x < SW; x++) if (x % 5 !== 4) P(x, 8 + (beat && x % 10 < 5 ? 1 : 0), Math.floor((x + 1) / 5) % 2 ? "F" : stripe);
  [1, SW - 3].forEach((x) => { V(x, 9, SH - 1, "P"); V(x + 1, 9, SH - 1, "N"); });
  V(5, 9, SH - 10, "N"); V(SW - 6, 9, SH - 10, "N");
  H(0, SW - 1, SH - 10, "p"); H(0, SW - 1, SH - 9, "P");
  for (let y = SH - 8; y < SH - 4; y++) H(3, SW - 4, y, y % 2 ? "P" : "N");
  V(5, SH - 4, SH - 1, "N"); V(SW - 6, SH - 4, SH - 1, "N");
  if (mitts) {
    // a plain hat with ear flaps, a folded scarf with its fringe, a pair of mittens
    if (taken < 1) lay(P, tint1(CAPROWS, "M"), ...TABLE.hat);
    if (taken < 2) lay(P, tint1(SCARFROWS, "I").map((r) => r.replace(/m/g, "6")), ...TABLE.scarf);
    // the pair lies apart, one each side of her, so her grey coat shows between
    if (taken < 3) [MITT, MITTR].forEach((rows, i) => lay(P, tint1(rows, "M"), ...TABLE.mitts[i]));
  } else TABLE.loaves.forEach(([x, y], i) => { if (i >= taken) lay(P, LOAFROWS, x, y); });
});
// The goods hanging from the roof's edge: 0 hanging, 1 to one side, 2 straight out.
const HW2 = 24, HH2 = 13, HANG_AT = [0, 12], BAG_AT = [3, 15];
const MITTOUT = [".##.....", "..##....", "#######.", "########", "########", "#######."];
const hangs = (mitts, taken, mode) => draw(HW2, HH2, (P, H, V) => {
  [0, 1].forEach((i) => {
    // (the mittens come down from the right, the bags from the left)
    if (mitts ? i >= 2 - taken : i < taken) return;
    const ch = mitts ? ["M", "T"][i] : "X", x = mitts ? HANG_AT[i] : BAG_AT[i];
    if (mode === 2) {
      // straight out: each on its string, level with the roof's edge
      V(x, 0, mitts ? 10 : 3, "N");
      if (mitts) [0, 7].forEach((y) => { H(x + 1, x + 1, y + 3, "N"); lay(P, tint1(MITTOUT, ch), x + 2, y); });
      else { H(x + 1, x + 2, 3, "N"); for (let y = 1; y < 6; y++) H(x + 3, x + 8, y, ch); V(x + 3, 2, 4, "x"); }
      return;
    }
    const rows = mitts ? tint1(PAIRROWS, ch) : tint1(BAGROWS, "X");
    if (mitts) [2, 8].forEach((dx) => V(x + dx + (mode ? 0 : 0), 0, 2, "N")); else V(x + 2, 0, 2, "N");
    rows.forEach((r, y) => lay(P, [r], x + (mode ? Math.ceil(y / 3) : 0), 3 + y));
  });
});
// The plain cloth before a shut stall: 0 down, 1 and 2 on its way, 3 rolled up, 4 rolled and tied.
const CLOTH = [0, 1, 2, 3, 4].map((f) => draw(SW - 2, 30, (P, H, V) => {
  const bottom = [29, 20, 11, 2, 2][f];
  for (let y = 0; y <= bottom; y++) for (let x = 0; x < SW - 2; x++) P(x, y, x % 9 === 4 ? "x" : "X");
  H(0, SW - 3, bottom, "x");
  if (f > 0) { H(0, SW - 3, bottom - 1, "x"); H(0, SW - 3, Math.max(0, bottom - 2), "X"); }
  if (f === 4) [8, 28].forEach((x) => { V(x, 0, 4, "N"); P(x - 1, 4, "N"); P(x + 1, 4, "N"); });
}));
const ROOFSNOW = [1, 2, 3].map((n) => draw(SW, 8, (P, H) => {
  for (let i = 0; i < n * 2; i++) { const y = 7 - i, in_ = 1 + i * (n < 3 ? 2 : 1); H(in_, SW - 1 - in_, y, i === n * 2 - 1 ? "Q" : "n"); }
  H(3, SW - 4, 7, "Q"); H(4, SW - 5, 6, "n");
}));
// The warm house: a plain low wooden house, a lit window, a door (0 shut, 1 ajar, 2 open).
const HW = 38, HH = 42;
const HOUSE = [0, 1, 2].map((f) => draw(HW, HH, (P, H, V) => {
  for (let y = 0; y < 9; y++) H(Math.max(0, 16 - y * 2), Math.min(HW - 1, HW - 17 + y * 2), y, y < 2 ? "n" : "L");
  H(0, HW - 1, 9, "L");
  for (let y = 10; y < HH; y++) H(2, HW - 3, y, y % 4 === 1 ? "j" : "J");
  H(4, 16, 17, "F"); H(4, 16, 30, "F");
  for (let y = 18; y < 30; y++) H(4, 16, y, "f");
  V(4, 17, 30, "F"); V(10, 18, 29, "F"); V(16, 17, 30, "F"); H(5, 15, 23, "F");
  H(19, 34, HH - 31, "F"); V(19, HH - 31, HH - 1, "F"); V(34, HH - 31, HH - 1, "F");
  for (let y = HH - 30; y < HH; y++) H(20, 33, y, f ? "y" : "N");
  if (f === 0) { V(26, HH - 29, HH - 1, "Z"); P(31, HH - 15, "Y"); P(31, HH - 14, "Y"); }
  if (f === 1) { for (let y = HH - 30; y < HH; y++) H(24, 33, y, "N"); P(31, HH - 15, "Y"); }
  if (f === 2) { for (let y = HH - 30; y < HH; y++) { H(31, 33, y, "N"); H(22, 29, y, "f"); } }
}));
// snow on the card: trodden snow, a small heap; slush and a puddle in a thaw
const SNOWBIT = draw(16, 3, (P, H) => { H(2, 5, 0, "n"); H(9, 11, 0, "n"); H(0, 15, 1, "n"); H(0, 15, 2, "Q"); P(7, 1, "Q"); P(13, 1, "Q"); });
const HEAP = draw(12, 5, (P, H) => { H(4, 7, 0, "n"); H(2, 9, 1, "n"); H(1, 10, 2, "n"); H(0, 11, 3, "n"); H(0, 11, 4, "Q"); P(8, 2, "Q"); });
const SLUSH = draw(16, 2, (P, H) => { H(1, 4, 0, "z"); H(8, 12, 0, "z"); H(0, 15, 1, "z"); P(6, 1, "q"); P(13, 1, "q"); });
const PUDDLE = draw(18, 3, (P, H) => { H(4, 13, 0, "1"); H(0, 17, 1, "1"); H(3, 14, 2, "z"); H(4, 7, 1, "g"); });
// things in hands
const MITT1 = tint1(MITT, "M"), MITT2 = tint1(MITTR, "M");
const PAIR = tint1(PAIRROWS, "M"), PAIR2 = tint1(PAIRROWS, "T");
const SCARF = tint1(SCARFROWS, "I").map((r) => r.replace(/m/g, "6"));
const CAP = tint1(CAPROWS, "M"), HUNGBAG = tint1(BAGROWS, "X");
const BAND = draw(9, 2, (P, H) => { H(0, 8, 0, "I"); H(1, 7, 1, "6"); });
const LOAF = LOAFROWS;
const BAG = [0, 1].map((f) => draw(9, 10, (P, H) => { H(2, 3, 0, "N"); H(5, 6, 0, "N"); P(2, 1, "N"); P(6, 1, "N"); H(1, 7, 2, "x"); for (let y = 3; y < 10; y++) H(f && y > 4 && y < 9 ? 0 : 1, f && y > 4 && y < 9 ? 8 : 7, y, "X"); if (f) H(2, 6, 5, "x"); }));
const BOX = draw(15, 9, (P, H, V) => { H(0, 14, 0, "p"); for (let y = 1; y < 9; y++) H(0, 14, y, "P"); H(0, 14, 1, "N"); V(0, 1, 8, "N"); V(14, 1, 8, "N"); H(0, 14, 8, "N"); });
const BREATHL = draw(8, 5, (P, H) => { H(2, 5, 0, "q"); H(1, 6, 1, "n"); P(0, 1, "q"); P(7, 1, "q"); H(1, 6, 2, "n"); P(0, 2, "q"); P(7, 2, "q"); H(1, 6, 3, "n"); P(0, 3, "q"); P(7, 3, "q"); H(2, 5, 4, "q"); });
const BREATH = draw(5, 3, (P, H) => { H(1, 3, 0, "q"); P(0, 1, "q"); H(1, 3, 1, "n"); P(4, 1, "q"); H(1, 3, 2, "q"); });
const STEAM = draw(9, 6, (P, H) => { H(3, 5, 0, "q"); H(1, 6, 1, "n"); P(0, 1, "q"); P(7, 1, "q"); H(0, 7, 2, "n"); P(8, 2, "q"); H(0, 8, 3, "n"); H(1, 7, 4, "n"); P(0, 4, "q"); P(8, 4, "q"); H(2, 6, 5, "q"); });
const DROP = draw(3, 5, (P, H) => { P(1, 0, "g"); P(1, 1, "g"); H(0, 2, 2, "1"); H(0, 2, 3, "1"); P(1, 4, "z"); });
const one = (rows, o = {}) => ({ frames: [rows], pal: JM_PAL, ...o });
const many = (list, o = {}) => ({ frames: list, pal: JM_PAL, ...o });
const stallSet = (stripe, mitts) => many([0, 1, 2, 3].flatMap((t) => [stall(stripe, mitts, t), stall(stripe, mitts, t, 1)]));
const JM_ART = {
  stallA: stallSet("M", true), stallB: stallSet("I", false),
  hangA: many([0, 1, 2].flatMap((t) => [0, 1, 2].map((m) => hangs(true, t, m)))), hangB: many([0, 1, 2].flatMap((t) => [0, 1, 2].map((m) => hangs(false, t, m)))),
  cloth: many(CLOTH), roofsnow: many(ROOFSNOW), house: many(HOUSE),
  snowbit: one(SNOWBIT, { ring: false }), heap: one(HEAP, { ring: false }), slush: one(SLUSH, { ring: false }), puddle: one(PUDDLE, { ring: false }),
  pair: one(PAIR), pair2: one(PAIR2), mittL: one(MITT1), mittR: one(MITT2), scarf: one(SCARF), cap: one(CAP), loaf: one(LOAF), hungbag: one(HUNGBAG), band: one(BAND), bag: many(BAG), box: one(BOX),
  breath: one(BREATH, { ring: false }), breathBig: one(BREATHL, { ring: false }), steam: one(STEAM, { ring: false }), drop: one(DROP, { ring: false }),
};
const jmArt = lazyArt(JM_ART);

// ---- the plan
// What plays in each cell (small hours, dawn, morning, afternoon, dusk, night).
function scenesFor(cl, day) {
  if (cl === 1) return ["open"];
  if (cl === 2 || cl === 4) return ["market"];
  if (cl === 3) return ["market", "warm"];
  return cl === 5 && day === 2 ? ["pack", "shut"] : ["shut"];
}
function plan(ctx) {
  const cl = cell(ctx), day = Math.min(2, Math.max(0, ctx.dayIndex || 0)), t = typeof ctx.temperature === "number" ? ctx.temperature : -10;
  const rain = ctx.family === "rain" || ctx.family === "storm", storm = ctx.family === "storm", hot = t >= 25;
  const wind = !storm && windOf(ctx) === 2, snow = !hot && ctx.family === "snow", frost = t < -25, thaw = t > 0 && !hot, fog = ctx.family === "fog";
  const look = storm ? "storm" : rain ? (hot ? "hotrain" : "rain") : hot ? "hot" : snow ? (frost ? "snowcold" : "snow")
    : wind ? (frost ? "windcold" : thaw ? "windthaw" : "wind") : frost ? "cold" : thaw ? "thaw" : "dry";
  const lit = cl === 0 || cl === 1 || cl >= 4 || fog;
  return { cl, day, t, rain, storm, wind, snow, frost, thaw, hot, fog, look, lit, breath: t <= 0, drops: rain || thaw, ground: hot ? null : snow || t <= 0 ? "snow" : "slush",
    hang: storm ? 2 : wind ? 1 : 0, scenes: scenesFor(cl, day), key: `${day}:${cl}` };
}
// How many warm things the thin man has on when the sequence begins: one more
// each day, the day's new one already from the afternoon on, or once a market was seen.
const startGear = (P, st) => P.day + (st.market || P.cl >= 3 ? 1 : 0);
// The roof's snow: a step with each sequence in falling snow, up to three.
const roofAfter = (roof, snow) => (snow ? Math.min(3, (roof || 0) + 1) : roof || 0);
// Which cards carry what: one of 320 px or more both stalls, else two of 220
// one each, else one of 200 px the mitten stall alone; the house on another
// card of 160 px or more, or at the end of a card of 440 px or more.
// quiet(card, at, hi): where the house would stand there and what it would
// cover, { x, cost }; without it the first free card, as it comes.
function stageCards(cards, quiet) {
  const wide = cards.find((c) => c.width >= 320);
  const two = cards.filter((c) => c.width >= 220);
  let list;
  if (wide) list = [{ el: wide.el, width: wide.width, parts: ["A", "B"] }];
  else if (two.length >= 2) list = [{ el: two[0].el, width: two[0].width, parts: ["A"] }, { el: two[1].el, width: two[1].width, parts: ["B"] }];
  else { const c = cards.find((x) => x.width >= 200); if (!c) return []; list = [{ el: c.el, width: c.width, parts: ["A"] }]; }
  const free = cards.filter((c) => c.width >= 160 && !list.some((s) => s.el === c.el));
  if (!quiet) {
    if (free.length) list.push({ el: free[0].el, width: free[0].width, parts: ["house"] });
    else if (list[0].width >= 440) list[0].parts.push("house");
    return list;
  }
  // the card where it covers least; words or an icon under it even there: no house
  let best = null;
  for (const c of free) { const q = quiet(c, 4, c.width - HOUSE_W - 4); if (!best || q.cost < best.cost) best = { c, ...q }; }
  if (best && !(best.cost > 0)) list.push({ el: best.c.el, width: best.c.width, parts: ["house"], x: best.x });
  else if (list[0].width >= 440) {
    const c = cards.find((x) => x.el === list[0].el), q = quiet(c, list[0].width - HOUSE_W - 4, list[0].width - HOUSE_W - 4);
    if (!(q.cost > 0)) list[0].parts.push("house");
  }
  return list;
}
// Where things stand on a card of width w: the stalls' left edges and the house's.
const STALL_W = 84, HOUSE_W = 80;
function layout(w, parts) {
  const at = {};
  if (parts.includes("A") && parts.includes("B")) {
    const house = parts.includes("house"), room = house ? w - HOUSE_W - 8 : w;
    const gap = Math.min(150, room - 2 * STALL_W - 16), left = Math.round((room - 2 * STALL_W - gap) / 2);
    at.A = left; at.B = left + STALL_W + gap;
    if (house) at.house = w - HOUSE_W - 4;
  } else if (parts.includes("A")) { at.A = 8; if (parts.includes("house")) at.house = w - HOUSE_W - 4; }
  else if (parts.includes("B")) at.B = 8;
  else at.house = Math.max(4, w - HOUSE_W - 8);
  return at;
}

// ---- the stage
const BH = 90, FLOOR = 88;
function stageFor(run) {
  let st = run.jm;
  if (st && st.d && !st.d.dead) return st;
  const all = DECOR.forDecor(run.owner).filter((c) => c.width >= 160), spot = { w: 200, up: 80 };
  // where no card is blank, the ones with the least drawn above them first
  const words = (c) => (Array.isArray(c.ink) ? quietX({ top: c.top, ink: c.ink.filter((q) => q.k >= 1) }, c.l, spot.w, spot.up, c.l, c.l + c.width - spot.w).cost : 0);
  const pool = blankFirst(upperCards(all, 160, 0.95).sort((a, b) => words(a) - words(b) || blankCost(a, spot) - blankCost(b, spot)), spot);
  // words and icons: what is drawn heavy and more than a line thick
  const quiet = (c, from, hi) => {
    if (!Array.isArray(c.ink)) return { x: from, cost: 0 };
    const q = quietX({ top: c.top, ink: c.ink.filter((m) => m.k >= 1 && m.b - m.t >= 10) }, c.l + hi, HOUSE_W, 90, c.l + Math.min(from, hi), c.l + hi);
    return { x: q.x - c.l, cost: q.cost };
  };
  const list = stageCards(pool, quiet);
  if (!list.length) return null;
  st = run.jm = { list, roots: {}, at: {}, width: {}, things: {} };
  list.forEach((s) => {
    const root = document.createElement("div");
    root.dataset.jmRoot = s.parts.join(" ");
    root.style.cssText = `position:absolute;left:0;top:0;width:${s.width}px;height:${BH}px`;
    const at = layout(s.width, s.parts);
    if (s.parts[0] === "house") at.house = s.x;
    s.parts.forEach((p) => { st.roots[p] = root; st.at[p] = at[p]; st.width[p] = s.width; });
    s.root = root;
  });
  st.d = run.decorate({
    id: "jokkmokk", zone: "top", h: BH, inset: 0, sink: 2,
    pick: (cards) => cards.filter((c) => st.list.some((s) => s.el === c.el)),
    draw: (box) => { const s = st.list.find((x) => x.el === box.card.el); if (s) box.el.appendChild(s.root); },
    grow: (box) => fadeIn(box, 600), leave: fadeOut,
  });
  return st;
}
// A picture in a root: x its middle, y its foot's height above the card.
const spot = (o, x, y) => `translate(${Math.round(x - o.sp.w / 2)}px,${Math.round(FLOOR - o.sp.h + 2 - y)}px)`;
// (a trader behind a table is placed by left and top: a transform would shut its
// reaching arm in behind the posts)
const place = (o) => {
  if (!o.behind) { o.el.style.transform = spot(o, o.x, o.y); return; }
  o.el.style.left = `${Math.round(o.x - o.sp.w / 2)}px`; o.el.style.top = `${Math.round(FLOOR - o.sp.h + 2 - o.y)}px`;
};
function thing(root, name, sp, x, y = 0, z = 3, f = 0) {
  const el = document.createElement("div");
  el.dataset.jm = name;
  el.style.cssText = `position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px;z-index:${z}`;
  const pic = frameEl(sp, f, 0, 0);
  el.appendChild(pic);
  root.appendChild(el);
  const o = { el, pic, sp, x, y, f, name, dir: 1 };
  place(o);
  return o;
}
const setF = (o, f) => { o.f = f; o.el.dataset.f = f; setFrame(o.pic, o.sp, f); if (o.front) setFrame(o.front, o.sp, f); };
function fade(X, o, to, ms = 500) {
  const el = o.el, from = el.style.opacity === "" ? 1 : +el.style.opacity;
  el.style.opacity = String(to);
  return X.run.move(el, [{ opacity: from }, { opacity: to }], ms);
}
function move(X, o, x, y, ms, easing) {
  const from = o.el.style.transform;
  o.x = x; o.y = y;
  place(o);
  return X.run.move(o.el, [{ transform: from }, { transform: o.el.style.transform }], ms, easing || "linear");
}
const gone = (X, o, ms = 450) => { if (!o || !o.el.isConnected) return Promise.resolve(); return fade(X, o, 0, ms).then(() => o.el.remove()); };
const W = (X, ms) => X.$(X.run.sleep(ms));

// ---- people
const FRONT = 2 * (GH + 2 - 10); // below this a trader's reaching arm is behind the table
function person(X, root, who, x, dir = 1, z = 6, gear = 0) {
  const sp = X.people[`${who}${gear}`];
  const o = thing(X.st.roots[root], who, sp, x, 0, z, JM_F.stand);
  Object.assign(o, { who, gear, pose: "stand", items: [], root, plain: X.people, ahead: X.ahead });
  o.el.style.opacity = "0";
  if (z < 3) { // behind a table: what reaches out to the side is drawn again in front of the posts
    o.behind = true; o.el.style.zIndex = ""; o.el.style.transform = ""; place(o);
    o.pic.style.zIndex = z;
    o.front = frameEl(sp, JM_F.stand, 0, 0);
    o.front.dataset.jmFront = who;
    o.front.style.zIndex = 7;
    o.el.appendChild(o.front);
  }
  face(o, dir);
  o.el.dataset.gear = gear;
  X.cast.add(o);
  return o;
}
function face(o, dir) {
  o.dir = dir;
  // in a wind, facing right is another sheet: the scarf flies ahead of the face
  if (o.ahead) {
    const sp = (dir > 0 ? o.ahead : o.plain)[`${o.who}${o.gear}`];
    if (sp !== o.sp) {
      o.sp = sp;
      [o.pic, o.front].forEach((p) => { if (p) { const img = p.querySelector("img"); img.src = sp.url; img.width = sp.w * sp.n; } });
    }
  }
  [o.pic, o.front].forEach((p) => { if (p) p.firstChild.style.transform = dir < 0 ? "scaleX(-1)" : ""; });
  // the side they face is the side that reaches out before the posts
  if (o.front) { const side = (CX + JM_WHO[o.who].half + 2) * 2; o.front.style.clipPath = `inset(0 ${dir < 0 ? side : 0}px ${o.sp.h - FRONT}px ${dir < 0 ? 0 : side}px)`; }
}
// from behind the table to before it
function toFront(o) {
  if (o.front) { o.front.remove(); o.front = null; o.pic.style.zIndex = ""; }
  o.el.style.zIndex = 6;
  o.behind = false; o.el.style.left = o.el.style.top = "0px"; place(o);
}
function handAt(o, which = "near", pose = o.pose) {
  const b = bodyAt(o.who, pose, o.sp.storm), [gx, gy] = b[which], px = (gx + 2) * 2;
  return { x: o.x - o.sp.w / 2 + (o.dir > 0 ? px : o.sp.w - px), y: FLOOR - (FLOOR - o.sp.h + 2 - o.y + (gy + 2) * 2) };
}
function pose(o, name, dir) {
  if (dir && dir !== o.dir) face(o, dir);
  o.pose = name; o.el.dataset.pose = name;
  setF(o, JM_F[name]);
  o.items.forEach((it) => { const h = handAt(o, it.which); it.x = h.x + it.dx * o.dir; it.y = h.y + it.dy; place(it); });
}
// Something in the hand: its foot dy px from the hand.
function hold(X, o, name, sp, dx = 0, dy = -4, which = "near", f = 0) {
  const it = thing(X.st.roots[o.root], name, sp, 0, 0, 8, f);
  Object.assign(it, { which, dx, dy });
  o.items.push(it);
  X.cast.add(it);
  pose(o, o.pose);
  X.run.fx(it.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
  return it;
}
const letGo = (o, it) => { const i = o.items.indexOf(it); if (i >= 0) o.items.splice(i, 1); };
// The hand moves (a pose) and what it holds goes with it, all the way.
async function swing(X, o, name, ms = 350) {
  const from = o.items.map((it) => it.el.style.transform);
  pose(o, name);
  await Promise.all([X.run.sleep(ms), ...o.items.map((it, i) => X.run.move(it.el, [{ transform: from[i] }, { transform: it.el.style.transform }], ms))]).then((r) => { if (r[0] === false) throw STOP; });
}
// The thin man's (or a trader's) things: the new picture fades in over the old.
async function dress(X, o, gear, ms = 600) {
  o.gear = gear; o.el.dataset.gear = gear;
  const sp = (o.ahead && o.dir > 0 ? o.ahead : o.plain)[`${o.who}${gear}`];
  o.sp = sp;
  const swap = (old) => { const n = frameEl(sp, o.f, 0, 0); n.style.cssText = old.style.cssText; if (old.dataset.jmFront) n.dataset.jmFront = o.who; n.firstChild.style.transform = old.firstChild.style.transform; old.after(n); return n; };
  const olds = [o.pic, o.front].filter(Boolean);
  o.pic = swap(o.pic); if (o.front) o.front = swap(o.front);
  X.run.fx(o.pic, [{ opacity: 0 }, { opacity: 1 }], { duration: ms });
  if (o.front) X.run.fx(o.front, [{ opacity: 0 }, { opacity: 1 }], { duration: ms });
  await W(X, ms);
  olds.forEach((p) => p.remove());
}
const STEPS = { w: ["w1", "w2", "w3", "w4"], h: ["h1", "h2", "h3", "h4"], t: ["t1", "t2"], s: ["s1", "s2"], p: ["p1", "proud", "p3", "proud"] };
const REST_OF = { w: "stand", h: "hold", t: "tstand", s: "stiff", p: "proud" };
async function walk(X, o, x, mode = "w", speed = 42) {
  const dist = Math.abs(x - o.x), ms = (dist / Math.max(speed, dist / 6)) * 1000;
  if (ms < 30) return;
  const dir = x < o.x ? -1 : 1, list = STEPS[mode];
  let going = true, k = 0;
  const step = () => { if (!going || !X.on || !o.el.isConnected) return; pose(o, list[k++ % list.length], dir); X.run.later(160, step); };
  step();
  o.walking = true;
  hush(o);
  const from = o.items.map((it) => it.el.style.transform);
  const start = o.x;
  const along = o.items.map((it) => { it.x += x - start; place(it); return it.el.style.transform; });
  const ok = await Promise.all([move(X, o, x, 0, ms), ...o.items.map((it, i) => X.run.move(it.el, [{ transform: from[i] }, { transform: along[i] }], ms))]);
  going = false;
  o.walking = false;
  if (ok[0] === false) throw STOP;
  pose(o, REST_OF[mode], dir);
}
const show = (X, o, ms = 500) => { o.leaving = false; return X.$(fade(X, o, 1, ms)); };
// A walker's last puffs go at once, so no breath hangs where he was.
function hush(o) {
  (o.puffs || []).forEach((el) => el.remove());
  o.puffs = [];
}
// In at a card's end: fading in where it stands, both feet on the card.
async function enter(X, o, to, mode = "w", speed) {
  pose(o, REST_OF[mode]);
  if (X.P.fog) await W(X, 1500);
  await show(X, o);
  await walk(X, o, to, mode, speed);
}
async function goOff(X, o, to, mode = "w", speed) {
  await walk(X, o, to, mode, speed);
  o.leaving = true;
  await Promise.all([fade(X, o, 0, 500), ...o.items.map((it) => fade(X, it, 0, 500))]);
  o.items.forEach((it) => it.el.remove()); o.el.remove(); X.cast.delete(o);
}
const ends = (X, root) => [16, X.st.width[root] - 16];
// Poses in turn, n times.
async function beat(X, o, list, ms, n = 1) {
  for (let i = 0; i < n; i++) for (const q of list) { pose(o, q); await W(X, ms); }
}
function footStamp(X, o) {
  const was = o.pose;
  if (!["stand", "tstand", "stiff", "easy"].includes(was)) return;
  pose(o, "stamp");
  X.run.later(300, () => { if (X.on && o.pose === "stamp") pose(o, was); });
}
// The wind blows to the right, so breath is seen only where it leaves the face.
const breathes = (P, dir) => !((P.wind || P.storm) && dir < 0);
// Breath at every mouth, the stamping, drops from the roofs.
function weather(X) {
  const { run, P, st } = X;
  let n = 0;
  const tick = () => {
    if (!X.on) return;
    n++;
    const people = [...X.cast].filter((o) => o.who && o.el.isConnected && +o.el.style.opacity >= 0.5);
    if (P.breath) people.forEach((o, i) => {
      if ((n + i) % 2 || o.walking || o.leaving || !breathes(P, o.dir)) return;
      const b = bodyAt(o.who, o.pose, o.sp.storm), px = (b.head[0] + (P.frost ? 13 : 12)) * 2, x = o.x - o.sp.w / 2 + (o.dir > 0 ? px : o.sp.w - px), y = FLOOR - o.sp.h + 2 - o.y + (b.head[1] + 9) * 2;
      const s = P.frost ? X.S.breathBig : X.S.breath, root = o.el.parentNode;
      for (let k = 0; k < (P.frost ? 2 : 1); k++) {
        rise(run, root, s, x + k * o.dir * 5, y + 6 - k * 3, { dx: P.wind || P.storm ? 7 + 3 * k : o.dir * (5 + 4 * k), up: o.who === "child" ? 2 : 6, ms: 1200, op: 1, hold: 0.6, delay: k * 150 });
        root.lastElementChild.dataset.jm = "breath"; root.lastElementChild.style.zIndex = 9;
        (o.puffs = (o.puffs || []).filter((el) => el.isConnected)).push(root.lastElementChild);
      }
    });
    const outside = people.filter((o) => +o.el.style.zIndex === 6);
    if (outside.length && !P.hot && !P.thaw && P.breath && (P.frost || n % 3 === 0)) footStamp(X, outside[(P.frost ? n : Math.floor(n / 3)) % outside.length]);
    if (P.drops) ["A", "B"].forEach((r) => {
      if (st.at[r] === undefined) return;
      const x = st.at[r] + 6 + ((n * 23 + (r === "A" ? 0 : 37)) % 72), o = thing(st.roots[r], "drop", X.S.drop, x, 58, 9);
      run.fx(o.el, [{ transform: spot(o, x, 58) }, { transform: spot(o, x + (P.storm ? 14 : 0), 0) }], { duration: 650, easing: "ease-in", fill: "forwards" }).finished.then(() => o.el.remove(), () => o.el.remove());
    });
    run.later(P.drops ? 500 : 700, tick);
  };
  tick();
}

// ---- the set
// from their stall's left edge; in a storm they stand further in, clear of the posts
const traderAt = (storm, r) => (r === "A" ? (storm ? 55 : 58) : storm ? 30 : 26);
function setStage(X) {
  const { P, D, S, st } = X, T = st.things;
  Object.values(st.list).forEach((s) => {
    const root = s.root;
    root.querySelectorAll('[data-jm="ground"],[data-jm="heap"],[data-jm="slush"],[data-jm="puddle"]').forEach((e) => e.remove());
    if (!P.ground) return;
    const bit = P.ground === "snow" ? S.snowbit : S.slush;
    for (let x = 0; x < s.width - 8; x += bit.w - 2) thing(root, P.ground === "snow" ? "ground" : "slush", bit, Math.min(x + bit.w / 2, s.width - bit.w / 2), -2, 0);
    if (P.ground === "snow") [0.02, 0.985].forEach((k) => thing(root, "heap", S.heap, Math.max(13, Math.min(s.width - 13, s.width * k)), -1, 1));
    else [0.3, 0.66].forEach((k) => thing(root, "puddle", S.puddle, s.width * k, -3, 1));
  });
  ["A", "B"].forEach((r) => {
    if (st.at[r] === undefined) return;
    const mid = st.at[r] + STALL_W / 2, root = st.roots[r];
    if (!T[`stall${r}`]) {
      T[`stall${r}`] = thing(root, "stall", S[`stall${r}`], mid, 0, 3);
      T[`hang${r}`] = thing(root, "hang", S[`hang${r}`], st.at[r] + (r === "A" ? 28 : 56), 27, 4);
      T[`cloth${r}`] = thing(root, "cloth", S.cloth, mid, 0, 5);
      T[`cloth${r}`].el.style.opacity = "0";
    }
    setF(T[`stall${r}`], 0);
    T[`hang${r}`].mode = P.hang; setF(T[`hang${r}`], P.hang);
    const old = T[`snow${r}`];
    const level = D.st.roof && !P.hot && !P.thaw ? D.st.roof - 1 : -1;
    if (!old || old.f !== level) {
      delete T[`snow${r}`];
      if (level >= 0) {
        // the thicker snow settles over the thinner, never a cut
        const o = (T[`snow${r}`] = thing(root, "roofsnow", S.roofsnow, mid, 60, 4, level));
        o.f = level; o.el.dataset.f = level;
        X.run.fx(o.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 1500 });
        if (old) X.run.sleep(1500).then(() => old.el.remove(), () => {});
      } else if (old) old.el.remove();
    }
    if (P.storm) {
      let k = 0;
      const beatCloth = () => { if (!X.on) return; const o = T[`stall${r}`]; setF(o, o.f - (o.f % 2) + (++k % 2)); X.run.later(260, beatCloth); };
      beatCloth();
    }
  });
  if (st.at.house !== undefined && !T.house) {
    T.house = thing(st.roots.house, "house", S.house, st.at.house + HOUSE_W / 2, 0, 2);
    T.house.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(46, 22, 48, { opacity: 0.55 }));
  }
}
// Stalls open (the cloth a roll under the roof) or behind their cloths.
function setOpen(X, r, open) {
  const c = X.st.things[`cloth${r}`];
  if (!c) return;
  const was = c.f;
  setF(c, open ? 4 : 0);
  if (c.el.style.opacity === "0" || (was === 4 && !open)) {
    if (X.st.seen) X.run.fx(c.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
  }
  c.el.style.opacity = "1";
  c.el.dataset.open = open ? "1" : "0";
}
const TRADER = { A: "seller", B: "baker" };
function trader(X, r) {
  const T = X.st.things;
  let o = T[TRADER[r]];
  if (!o || !o.el.isConnected) {
    o = T[TRADER[r]] = person(X, r, TRADER[r], X.st.at[r] + traderAt(X.P.storm, r), r === "A" ? 1 : -1, 2);
    if (X.P.fog) X.run.later(2500, () => { if (o.el.isConnected) fade(X, o, 1, 900); });
    else if (X.st.seen) fade(X, o, 1, 600); else o.el.style.opacity = "1";
  } else { X.cast.add(o); pose(o, "stand", r === "A" ? 1 : -1); }
  return o;
}
function dropTraders(X) {
  const T = X.st.things;
  Object.values(TRADER).forEach((n) => { if (T[n]) { gone(X, T[n]); X.cast.delete(T[n]); delete T[n]; } });
}
function door(X, f) { if (X.st.things.house) setF(X.st.things.house, f); }
async function openDoor(X) {
  const h = X.st.things.house;
  door(X, 1); await W(X, 250); door(X, 2);
  const steam = () => {
    if (!X.on || h.f === 0) return;
    const root = X.st.roots.house;
    rise(X.run, root, X.S.steam, X.st.at.house + 46 + Math.random() * 14, FLOOR - 40 + Math.random() * 12, { up: 30, dx: X.P.wind || X.P.storm ? 16 : -12, ms: 1600, op: 0.95, hold: 0.5 });
    root.lastElementChild.dataset.jm = "steam"; root.lastElementChild.style.zIndex = 9;
    X.run.later(280, steam);
  };
  steam();
}
async function shutDoor(X) { door(X, 1); await W(X, 250); door(X, 0); }

// ---- the scenes
// A thing goes from the trader's hand to a buyer's bag: both touch it, then it sinks in.
async function sell(X, t, b, sp, name) {
  const bag = hold(X, b, "bag", X.S.bag, 0, -12);
  const it = hold(X, t, name, sp, 0, -4);
  await swing(X, t, "reach", 500);
  pose(b, "hold");
  await W(X, 500);
  letGo(t, it);
  await X.$(move(X, it, bag.x, bag.y + 16, 450));
  await X.$(move(X, it, bag.x, bag.y + 6, 450));
  await X.$(gone(X, it, 250));
  setF(bag, 1);
  pose(t, "stand");
  await W(X, 500);
}
// Where the hat in the hand sits when it is on his head.
function capAt(o) {
  const b = bodyAt(o.who, o.pose, o.sp.storm), col = b.head[0] + 4.5;
  return { x: o.x - o.sp.w / 2 + (o.dir > 0 ? (col + 2) * 2 : o.sp.w - (col + 2) * 2), y: 68 - 2 * (b.head[1] - 2) - 2 * CAPROWS.length - 2 };
}
// The scarf's end goes twice round his neck, before him and behind, and each
// time round leaves a turn there.
async function wind(X, sel, man, it) {
  const b = bodyAt("thin", man.pose, man.sp.storm), col = 15.5 + b.lean;
  const cx = man.x - man.sp.w / 2 + (man.dir > 0 ? (col + 2) * 2 : man.sp.w - (col + 2) * 2);
  const high = (row) => man.sp.h - 6 - (row + 2) * 2;
  man.turns = [];
  for (let round = 0; round < 2; round++) {
    for (let k = 0; k <= 8; k++) {
      const a = Math.PI - (k / 8) * 2 * Math.PI, behind = Math.sin(a) > 0.1;
      it.el.style.zIndex = behind ? 5 : 9;
      if (k === 2 || k === 6) pose(sel, k === 2 ? "reachhi" : "reach");
      await X.$(move(X, it, cx + Math.cos(a) * 19, high(b.top) - 8 + Math.sin(a) * 7, k ? 150 : 250));
    }
    man.turns.push(thing(X.st.roots[man.root], "turn", X.S.band, cx, high(b.top + (round ? -1 : 1)), 7));
    X.run.fx(man.turns[round].el, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
    await W(X, 350);
  }
  fade(X, it, 0, 500);
}
async function market(X) {
  const { st, D, P, S } = X, T = st.things, both = st.at.B !== undefined;
  const sel = trader(X, "A"), bak = both ? trader(X, "B") : null;
  const right = st.at.A + STALL_W, gear0 = startGear(P, D.st), later = gear0 > P.day, [lo, hi] = ends(X, "A");
  const thinX = right + 16, childX = thinX + (P.storm ? 56 : 38);
  const mother = person(X, "A", "mother", lo, 1), child = person(X, "A", "child", lo, 1);
  const buyers = (async () => {
    await enter(X, child, childX, "w", 48);
    pose(child, "stand", -1);
  })();
  buyers.catch(() => {});
  await W(X, 1300);
  const comes = (async () => { await enter(X, mother, thinX - 2, "w", 48); pose(mother, "stand", -1); })();
  comes.catch(() => {});
  let couple = [];
  const theirs = (async () => {
    if (!both) return;
    const [l2, h2] = ends(X, "B"), own = st.roots.B !== st.roots.A;
    const spotW = own ? st.at.B + STALL_W + 16 : st.at.B - 14, spotM = own ? spotW + 36 : spotW - 36;
    const om = person(X, "B", "oldman", h2, -1), ow = person(X, "B", "oldwoman", h2, -1);
    couple = [ow, om];
    const bk = own ? 1 : -1;
    const in1 = (async () => { await enter(X, ow, own ? spotW : spotM, "w", 48); pose(ow, "stand", own ? -1 : 1); })(); in1.catch(() => {});
    await W(X, 1200);
    await enter(X, om, own ? spotM : spotW, "w", 48);
    await X.$(in1);
    // the loaf goes over the table into her bag
    const buyer = own ? ow : om;
    pose(buyer, "stand", own ? -1 : 1); pose(bak, "stand", bk);
    await sell(X, bak, buyer, S.loaf, "loaf");
  })();
  theirs.catch(() => {});
  await X.$(comes);
  await X.$(buyers);
  // and a pair of mittens for the child's mother
  await sell(X, sel, mother, S.pair, "pair");
  await X.$(theirs);
  const bag = mother.items[0];
  const away = couple.map((o, i) => goOff(X, o, ends(X, "B")[1], o.items.length ? "h" : "w", 46 - i * 2));
  away.forEach((p) => p.catch(() => {}));
  // they step back to make room
  await Promise.all([walk(X, child, childX, "w", 40), walk(X, mother, Math.min(childX + 34, hi), "h", 40)]);
  pose(child, "stand", -1); pose(mother, "hold", -1);
  // the thin man, on his toes, his hands in his armpits
  const man = person(X, "A", "thin", lo, 1, 6, gear0);
  await enter(X, man, thinX, "t", 36);
  pose(man, "tstand", -1);
  await W(X, 1200);
  pose(sel, "stand", 1);
  // she looks him up and down
  await W(X, 500);
  await beat(X, sel, ["lookdown", "lookup"], 800, 1);
  pose(sel, "stand");
  const want = P.day + 1;
  if (!later) {
    const [sp, name] = [[S.pair, "pair"], [S.scarf, "scarf"], [S.cap, "cap"]][P.day];
    pose(sel, "mid");
    const it = hold(X, sel, name, sp, 4, -5);
    await W(X, 700);
    pose(man, P.day === 1 ? "stand" : "hands", -1);
    await swing(X, sel, P.day === 1 ? "reachhi" : "reach", 800);
    await W(X, 900);
    letGo(sel, it);
    if (P.day === 1) await wind(X, sel, man, it);
    else {
      // into his hands, then by his own hands up and onto his head
      const to = handAt(man);
      await X.$(move(X, it, to.x, to.y - 6, 300));
      if (P.day === 2) {
        pose(sel, "stand");
        await W(X, 350);
        man.items.push(it);
        Object.assign(it, { which: "near", dx: 0, dy: -6 });
        await swing(X, man, "high", 500);
        letGo(man, it);
        pose(man, "stand");
        const head = capAt(man);
        await X.$(move(X, it, head.x, head.y, 450));
        await W(X, 250);
      }
    }
    const on = dress(X, man, want, 700);
    if (P.day === 0) fade(X, it, 0, 700);
    await X.$(on);
    it.el.remove();
    (man.turns || []).forEach((t) => t.el.remove());
    await W(X, 400);
    pose(sel, "stand");
  } else {
    // he has it on already and shows it to her
    pose(man, "show", -1);
    await W(X, 1800);
    await beat(X, sel, ["lookdown", "easy"], 450, 2);
  }
  diaryMark(D, "market");
  // he stands still, his shoulders come down, he smiles
  pose(man, "cold", -1);
  await W(X, 1100);
  pose(man, "stand");
  await W(X, 900);
  pose(man, "easy");
  pose(sel, "easy");
  await W(X, 1800);
  // the child looks up and holds out a mitten; he shakes it, very formally
  pose(child, "lookup", -1);
  await W(X, 1000);
  pose(man, "lookdown", 1);
  await W(X, 600);
  pose(child, "offer");
  await W(X, 800);
  await beat(X, man, ["shake1", "shake2"], 420, 4);
  pose(man, "easy"); pose(child, "stand");
  await W(X, 900);
  await Promise.all([
    goOff(X, man, lo, "w", 40),
    W(X, 500).then(() => goOff(X, child, hi, "w", 40)),
    goOff(X, mother, hi, bag ? "h" : "w", 34),
    ...away,
  ]);
}
async function warm(X) {
  const { st } = X, at = st.at.house, [lo] = ends(X, "house");
  const doorX = at + 54, far = st.roots.house === st.roots.A ? Math.max(lo, at - 150) : lo;
  if (st.things.seller) { trader(X, "A"); if (st.at.B !== undefined) trader(X, "B"); }
  const om = person(X, "house", "oldman", far, 1), ow = person(X, "house", "oldwoman", far, 1);
  const a = enter(X, om, doorX - 30, "s", 30); a.catch(() => {});
  await W(X, 1200);
  await enter(X, ow, doorX - 56, "s", 30);
  await X.$(a);
  await openDoor(X);
  await W(X, 600);
  const goIn = async (o, mode) => { await walk(X, o, doorX, mode, 30); o.leaving = true; hush(o); await X.$(fade(X, o, 0, 700)); };
  const b = goIn(om, "s"); b.catch(() => {});
  await W(X, 900);
  await goIn(ow, "s");
  await X.$(b);
  await W(X, 500);
  await shutDoor(X);
  await W(X, 2500);
  // out again, straight and rosy, and they hold the door
  await openDoor(X);
  pose(om, "proud", -1); pose(ow, "proud", -1);
  await show(X, om);
  await walk(X, om, doorX - 56, "p", 34);
  pose(om, "pdoor", 1);
  const man = person(X, "house", "thin", far, 1, 6, X.P.day + (X.D.st.market || X.P.cl >= 3 ? 1 : 0));
  const comes = enter(X, man, doorX - 28, "t", 34); comes.catch(() => {});
  await W(X, 500);
  await show(X, ow);
  await walk(X, ow, doorX + 18, "p", 24);
  pose(ow, "pdoor", -1);
  await X.$(comes);
  pose(man, "tstand", 1);
  await W(X, 700);
  await goIn(man, "t");
  await W(X, 600);
  await shutDoor(X);
  pose(om, "proud"); pose(ow, "proud");
  await W(X, 900);
  await Promise.all([goOff(X, om, lo, "p", 42), goOff(X, ow, lo, "p", 30)]);
}
async function shut(X) {
  const { st, D, P } = X, root = st.at.house !== undefined ? "house" : "A", [lo, hi] = ends(X, root);
  const man = person(X, root, "thin", lo, 1, 6, startGear(P, D.st));
  const from = root === "house" && st.roots.house === st.roots.A ? Math.max(lo, st.at.house - 140) : lo;
  man.x = from; place(man);
  await W(X, 800);
  // at the lit window, or at the covered stall
  await enter(X, man, root === "house" ? st.at.house - 2 : st.at.A + STALL_W + 16, "t", 30);
  pose(man, "tstand", root === "house" ? 1 : -1);
  await W(X, 900);
  pose(man, "peer");
  await W(X, 3500);
  pose(man, "tstand");
  await W(X, 900);
  await goOff(X, man, hi, "t", 30);
}
async function open(X) {
  const { st, D } = X, both = st.at.B !== undefined;
  diaryMark(D, "opened", false);
  dropTraders(X);
  const sides = both ? ["A", "B"] : ["A"];
  sides.forEach((r) => setOpen(X, r, false));
  await W(X, 900);
  const own = both && st.roots.A !== st.roots.B;
  const who = await Promise.all(sides.map(async (r, i) => {
    const [lo, hi] = ends(X, r), o = person(X, r, TRADER[r], r === "A" ? lo : hi, r === "A" ? 1 : -1, 6);
    // at the inner end of the cloth, facing it
    const x = r === "A" ? st.at.A + STALL_W + 8 : own ? st.at.B + STALL_W + 8 : st.at.B - 8;
    await W(X, i * 600);
    await enter(X, o, x, "w", 46);
    const c = st.things[`cloth${r}`], into = r === "A" ? -1 : own ? -1 : 1;
    for (const [p, f] of [["low", 0], ["mid", 1], ["high", 2]]) {
      pose(o, p, into); await W(X, 350);
      setF(c, f + 1); c.el.dataset.f = f + 1; await W(X, 650);
    }
    await beat(X, o, ["high", "mid"], 300, 2);
    pose(o, "high"); await W(X, 300);
    setF(c, 4);
    c.el.dataset.open = "1";
    await W(X, 400);
    pose(o, "stand");
    return { o, r, back: x - into * 6 };
  }));
  diaryMark(D, "opened");
  await W(X, 900);
  // they clap before their stalls, where it shows, turned to each other
  const [s, b] = who.map((w) => w.o);
  face(s, 1);
  if (b) face(b, -1);
  await beat(X, s, ["clapo", "clapc"], 380, 3);
  pose(s, "stand");
  // round the posts, behind the tables
  const behind = () => Promise.all(who.map(async ({ o, r: side, back }) => {
    pose(o, "stand");
    await walk(X, o, back, "w", 30);
    await X.$(fade(X, o, 0, 350));
    o.el.remove(); X.cast.delete(o);
    trader(X, side);
  }));
  if (!b) { await W(X, 500); await beat(X, s, ["clapo", "clapc"], 340, 5); pose(s, "stand"); await W(X, 900); await behind(); return; }
  await beat(X, b, ["clapo", "clapc"], 430, 3);
  pose(b, "stand");
  await W(X, 500);
  // they find that they clap in time, and go on longer than they need to
  for (let i = 0; i < 9; i++) { pose(s, "clapo"); pose(b, "clapo"); await W(X, 340); pose(s, "clapc"); pose(b, "clapc"); await W(X, 340); }
  pose(s, "easy"); pose(b, "easy");
  await W(X, 1200);
  await behind();
}
// A trader steps along behind the table (the counter hides the feet).
async function sidle(X, o, x, items = []) {
  const ms = Math.max(150, Math.abs(x - o.x) * 12);
  const from = o.el.style.left, was = items.map((it) => it.el.style.transform), dx = x - o.x;
  o.walking = true; hush(o);
  o.x = x; place(o);
  items.forEach((it) => { it.x += dx; place(it); });
  const ok = await Promise.all([X.run.move(o.el, [{ left: from }, { left: o.el.style.left }], ms), ...items.map((it, i) => X.run.move(it.el, [{ transform: was[i] }, { transform: it.el.style.transform }], ms))]);
  o.walking = false;
  if (ok[0] === false) throw STOP;
}
// What goes into a trader's box, in order: [picture, x, its foot, the stall's frame, the hanging goods'].
function packList(S, at, r) {
  const hx = at + (r === "A" ? 28 : 56);
  const lies = (sp, rows, [c, row]) => [sp, at + 2 + 2 * c + rows[0].length, 78 - 2 * row - 2 * rows.length];
  const hung = (sp, rows, c, y) => [sp, hx - 24 + 2 * c + rows[0].length, y];
  // what hangs comes down first: then nothing hangs before a face at work
  if (r === "A") return [
    [...hung(S.pair2, PAIRROWS, HANG_AT[1], 33), 0, 1], [...hung(S.pair, PAIRROWS, HANG_AT[0], 33), 0, 2],
    [...lies(S.cap, CAPROWS, TABLE.hat), 1, 2], [...lies(S.scarf, SCARFROWS, TABLE.scarf), 2, 2],
  ];
  return [
    [...hung(S.hungbag, BAGROWS, BAG_AT[0], 35), 0, 1], [...hung(S.hungbag, BAGROWS, BAG_AT[1], 35), 0, 2],
    ...TABLE.loaves.map((p, i) => [...lies(S.loaf, LOAFROWS, p), i + 1, 2]),
  ];
}
// How far from a trader's middle a thing sits when the hands hold its near side.
const grip = (sp) => 18 + Math.round(sp.w / 2);
// Where a trader stands to hold a thing at x, and which way they face: always
// between their stall's posts.
function standAt(at, x, reach) {
  const lo = at + 20, hi = at + 60, off = (v) => Math.max(lo - v, v - hi, 0);
  // the side that needs no step past a post, or the smaller one
  const [v, dir] = [[x + reach, -1], [x - reach, 1]].sort((a, b) => off(a[0]) - off(b[0]))[0];
  return [Math.max(lo, Math.min(hi, v)), dir];
}
// Both hands on it where it lies; from then on it is the thing in the hands.
async function takeUp(X, o, r, [sp, x, y, stallT, hangT]) {
  const T = X.st.things, [to, dir] = standAt(X.st.at[r], x, grip(sp));
  pose(o, "stand", dir);
  await sidle(X, o, to);
  pose(o, "hands");
  await W(X, 250);
  // the drawn one and the one in the hands change places in the same moment
  const it = thing(X.st.roots[r], "goods", sp, x, y, 8);
  setF(T[`stall${r}`], stallT * 2);
  setF(T[`hang${r}`], hangT * 3 + T[`hang${r}`].mode);
  await W(X, 200);
  return it;
}
// The pair on the table lies apart: a hand takes each, and they come together.
async function takePair(X, o) {
  const at = X.st.at.A, T = X.st.things;
  const x = (i) => at + 2 + 2 * TABLE.mitts[i][0] + MITT[0].length, y = 78 - 2 * TABLE.mitts[0][1] - 2 * MITT.length;
  pose(o, "stand", 1);
  await sidle(X, o, at + traderAt(false, "A"));
  pose(o, "hands");
  await W(X, 250);
  const two = [X.S.mittL, X.S.mittR].map((sp, i) => thing(X.st.roots.A, "goods", sp, x(i), y, 8));
  setF(T.stallA, 3 * 2);
  await W(X, 200);
  const h = handAt(o);
  await Promise.all(two.map((it, i) => X.$(move(X, it, h.x + (i ? 6 : -6), h.y - 5, 400))));
  const pair = thing(X.st.roots.A, "lastpair", X.S.pair, h.x, h.y - 5, 8);
  two.forEach((it) => it.el.remove());
  return pair;
}
async function pack(X) {
  const { st, S, D } = X, both = st.at.B !== undefined, own = both && st.roots.A !== st.roots.B;
  const sides = both ? ["A", "B"] : ["A"];
  const who = sides.map((r) => trader(X, r));
  await W(X, 900);
  // the goods into boxes that stand before the stalls
  await Promise.all(sides.map(async (r, i) => {
    const o = who[i], home = o.x;
    const box = thing(st.roots[r], "box", S.box, st.at[r] + (r === "A" ? 24 : 60), 2, 5);
    X.run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    for (const goods of packList(S, st.at[r], r)) {
      const it = await takeUp(X, o, r, goods), [bx, dir] = standAt(st.at[r], box.x, grip(it.sp));
      pose(o, "stand", dir); pose(o, "hands");
      // carried along in both hands to over the box, and down into it
      const h = handAt(o);
      await X.$(move(X, it, o.x + grip(it.sp) * dir, h.y - 10, 220));
      await sidle(X, o, bx, [it]);
      await W(X, 150);
      it.el.style.zIndex = 4;
      await X.$(move(X, it, box.x, 4, 350));
      it.el.remove();
    }
    pose(o, "stand");
    await W(X, 300);
    await X.$(gone(X, box, 400));
    await sidle(X, o, home);
    pose(o, "stand", r === "A" ? 1 : -1);
  }));
  // the last pair is left on the table: she takes it along
  const s = who[0];
  const pairAt = await takePair(X, s);
  Object.assign(pairAt, { which: "near", dx: 0, dy: -5 });
  s.items.push(pairAt);
  pose(s, "hold");
  X.cast.add(pairAt);
  // round the posts, and the cloths come down
  await Promise.all(sides.map(async (r, i) => {
    const o = who[i], c = st.things[`cloth${r}`];
    const x = r === "A" ? st.at.A + STALL_W + 8 : own ? st.at.B + STALL_W + 8 : st.at.B - 8;
    const into = r === "A" ? -1 : own ? -1 : 1;
    o.leaving = true; hush(o);
    await Promise.all([fade(X, o, 0, 350), ...o.items.map((it) => fade(X, it, 0, 350))].map((p) => X.$(p)));
    toFront(o); o.x = x; place(o); pose(o, "stand", into);
    o.items.forEach((it) => fade(X, it, 1, 350));
    await show(X, o, 350);
    for (const [p, f] of [["high", 3], ["high", 2], ["mid", 1], ["low", 0]]) { pose(o, p, into); setF(c, f); c.el.dataset.open = "0"; await W(X, 550); }
    pose(o, "stand", r === "A" ? 1 : -1);
  }));
  const b = who[1];
  if (!b) {
    pose(s, "clapc", 1);
    await W(X, 1500);
    letGo(s, pairAt);
    const on = dress(X, s, 1, 700); fade(X, pairAt, 0, 700); await X.$(on); pairAt.el.remove();
    await beat(X, s, ["clapo", "clapc"], 340, 5);
    pose(s, "easy"); await W(X, 800);
    await goOff(X, s, ends(X, "A")[0], "w", 36);
    delete st.things.seller;
    return;
  }
  let bk = b;
  if (own) {
    // he leaves his card on the side away from the other stall's and comes in there
    const left = (r) => st.roots[r].getBoundingClientRect().left;
    const toLeft = left("B") >= left("A");
    await goOff(X, b, ends(X, "B")[toLeft ? 0 : 1], "w", 60);
    const lo = ends(X, "A")[toLeft ? 1 : 0];
    bk = st.things.baker = person(X, "A", "baker", lo, toLeft ? -1 : 1, 6);
    await enter(X, bk, Math.min(st.at.A + STALL_W + 54, ends(X, "A")[1]), "w", 60);
  } else await walk(X, bk, s.x + 46, "w", 36);
  await walk(X, s, bk.x - 40, "h", 36);
  pose(s, "hold", 1); pose(bk, "hands", -1);
  await W(X, 900);
  await swing(X, s, "reach", 700);
  await W(X, 600);
  letGo(s, pairAt);
  const at = handAt(bk);
  await X.$(move(X, pairAt, at.x, at.y - 6, 300));
  const on = dress(X, bk, 1, 700); fade(X, pairAt, 0, 700); await X.$(on); pairAt.el.remove();
  pose(s, "stand"); pose(bk, "stand");
  await W(X, 700);
  for (let i = 0; i < 4; i++) { pose(s, "clapo"); pose(bk, "clapo"); await W(X, 340); pose(s, "clapc"); pose(bk, "clapc"); await W(X, 340); }
  pose(s, "easy"); pose(bk, "easy");
  await W(X, 700);
  await Promise.all([goOff(X, s, ends(X, "A")[0], "w", 40), goOff(X, bk, ends(X, "A")[1], "w", 40)]);
  delete st.things.seller; delete st.things.baker;
}
const PLAY = { shut, open, market, warm, pack };

// ---- no card for it: the three walk along the bottom of the screen
async function alongBottom(run, ctx, P) {
  const people = JM_PEOPLE[P.look](), L = edgeLeg(-1, 60), speed = Math.max(46, (innerWidth + 160) / 16);
  return castPass(run, { legs: null, speed }, async (C) => {
    const list = [["thin1", "thin"], ["mother0", "mother"], ["child0", "child"]].map(([k, name]) => C.actor(people[k], name, { speed }));
    const y = L.y, mid = innerWidth / 2, gap = 46;
    const go = async (a, x0, x1) => {
      let going = true, k = 0;
      const step = () => { if (!going) return; C.pose(a, JM_F[`w${(k++ % 4) + 1}`], 1); run.later(170, step); };
      step();
      const ok = await C.move(a.el, [C.at(a, x0, y), C.at(a, x1, y)], (Math.abs(x1 - x0) / speed) * 1000);
      going = false;
      if (ok) C.pose(a, JM_F.stand, 1);
      return ok;
    };
    list.forEach((a, i) => { C.place(a, -40 - i * gap, y, 1); C.pose(a, JM_F.stand, 1); });
    if ((await Promise.all(list.map((a, i) => go(a, -40 - i * gap, mid + gap - i * gap)))).some((r) => !r)) return false;
    list.forEach((a) => { a.el.dataset.jmStop = "1"; });
    for (let i = 0; i < 6; i++) {
      list.forEach((a, k) => C.pose(a, JM_F[(i + k) % 2 ? "stamp" : "stand"], 1));
      if (!(await C.wait(380))) return false;
    }
    for (let i = 0; i < 4; i++) {
      list.forEach((a) => C.pose(a, JM_F.clapo, 1)); if (!(await C.wait(320))) return false;
      list.forEach((a) => C.pose(a, JM_F.clapc, 1)); if (!(await C.wait(320))) return false;
    }
    const ok = await Promise.all(list.map((a, i) => go(a, mid + gap - i * gap, innerWidth + 60 + (2 - i) * gap)));
    return ok.every(Boolean);
  });
}

async function jokkmokk(run, ctx) {
  const P = plan(ctx);
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "jokkmokk", { turns: {} });
  D.st = { ...D.st, roof: roofAfter(D.st.roof, P.snow) };
  const st = stageFor(run);
  if (!st) return alongBottom(run, ctx, P);
  const n = D.turns[P.key] || 0;
  D.turns[P.key] = n + 1;
  // "pack" once, then "shut"; morning and the rest in turn
  let scene = P.scenes[P.scenes[0] === "pack" ? Math.min(n, 1) : n % P.scenes.length];
  if (scene === "warm" && st.at.house === undefined) scene = "market";
  const people = JM_PEOPLE[P.look](), ahead = P.wind || P.storm ? JM_PEOPLE[`${P.look}R`]() : null;
  if (P.storm) [people, ahead].forEach((set) => Object.values(set).forEach((sp) => { sp.storm = true; }));
  const X = { run, ctx, P, D, S: jmArt(), st, scene, people, ahead, cast: new Set(), on: true,
    $: async (p) => { const r = await p; if (r === false) throw STOP; return r; } };
  // a change of weather or part of the day builds the set anew
  const key = `${P.key}|${P.look}|${P.hot}|${P.fog}|${P.ground}`;
  if (st.key !== key) {
    Object.values(st.things).forEach((o) => o.el.remove());
    st.things = {}; st.key = key; st.seen = false;
  }
  setStage(X);
  const trading = scene === "pack" || scene === "market" || (scene === "warm") || (scene !== "open" && scene !== "shut" && (P.cl >= 2 && P.cl <= 4));
  if (scene !== "open") {
    ["A", "B"].forEach((r) => { if (st.at[r] !== undefined) setOpen(X, r, trading); });
    if (trading) ["A", "B"].forEach((r) => { if (st.at[r] !== undefined) trader(X, r); });
    else dropTraders(X);
  }
  st.seen = true;
  st.list.forEach((s) => { s.root.dataset.jmScene = scene; });
  weather(X);
  try { await PLAY[scene](X); } catch (e) { if (e !== STOP) throw e; } finally {
    X.on = false;
    X.cast.forEach((o) => { if (!Object.values(st.things).includes(o)) o.el.remove(); });
    // nothing stays half done for the next sequence
    ["seller", "baker"].forEach((nm) => { const o = st.things[nm]; if (o) { o.items.forEach((it) => it.el.remove()); o.items = []; if (!o.front || o.gear) { o.el.remove(); delete st.things[nm]; } } });
  }
  return true;
}

defineSeason({
  id: "jokkmokks-marknad-se",
  name: "Jokkmokks marknad",
  since: "0.3.7",
  cultures: ["sweden"],
  region: "Lappland",
  date: DATE.nthWeekday(2, 4, 1, 3),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: jokkmokk,
  art: { ...JM_ART, ...JM_DEFS.dry },
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning", temperature: -12 },
    decor: { name: "the stalls", id: "jokkmokk", min: 1 },
  },
  internals: { standAt, breathes, capAt, TABLE, planOf: plan, sceneOf: (ctx) => plan(ctx).scenes, startGear, roofAfter, stageCards, layout, JM_ART, JM_PAL, JM_DEFS, JM_WHO, JM_F, POSE_LIST, ARMS, bodyAt, personFrame, LOOK_KEYS },
});
