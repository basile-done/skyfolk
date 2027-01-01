// lilanje-rs: Lilanje (western Serbia, 11 July, the eve of St Peter's Day: torches of cherry bark on hazel sticks, made and bought in the days before, lit and run with at dusk past the cattle pens, fires at the crossroads with song, dance and jokes; the next day burnt sticks, and a dog that has been waiting for one)
//
// One family on one card: a boy who cannot wait, a little sister who wants one
// just as long, and the dog, which sees sticks. Every flame stays at the end of
// its stick, above and in front of the carrier, quiet, with no sparks. The dog
// never has a lit stick. The church's reading of the fires is told in the about
// text only; no saint is drawn. The clothes, the family, the dog and the hours
// of the days around are the show's own.

// ---- art
const LL_PAL = {
  ...PAL,
  G: "#4c9a4a", P: "#55647a", R: "#c8372f", B: "#8fc2ee", T: "#33384a", W: "#e8e4d8", V: "#7a5132", C: "#5a564e",
  N: "#2f3f74", Y: "#e2b83c", M: "#d8d4cc", m: "#8a3b3b", h: "#7a4a26", i: "#3a2a20", x: "#b9b4ad", j: "#26211e",
  S: "#d9a47a", H: "#8b5a2b", Q: "#6e2a18", q: "#b0522c", F: "#e8641a", f: "#ffa630", E: "#ffd75a", z: "#a9a39a",
  c: "#cfd8e6", D: "#8a5a34", J: "#5f3d22", K: "#2a1d14", O: "#b57a4a", L: "#7b7f86", I: "#b9bfc7", U: "#d9c8a0",
  1: "#c98f4b", 2: "#e5b878", 3: "#8a8078", 4: "#6d8a4a", 5: "#d46a6a", 6: "#3f6fb0", 7: "#c8a13a", 8: "#f2efe6",
};
const FW = 30, CX = 14; // a figure's grid, and the column of its middle

// The people: h rows tall, al the arm, coat their everyday top, rc the rain
// coat, wc the coat against the cold; dress: a dress to the shin.
const FOLK = {
  boy: { h: 20, al: 7, top: "G", legs: "P", short: true, hair: "h", cut: "tuft", rc: "6", wc: "R" },
  little: { name: "little", h: 16, al: 6, top: "R", dress: 2, hair: "i", cut: "fringe", sandal: true, rc: "R", wc: "Y" },
  sis: { h: 23, al: 8, top: "B", legs: "T", hair: "h", cut: "tail", rc: "G", wc: "m" },
  grandpa: { h: 25, al: 9, top: "W", vest: "V", legs: "T", hair: "n", cut: "old", cap: true, tash: true, rc: "6", wc: "V", thin: true },
  grandma: { h: 23, al: 8, top: "Y", skirt: "N", dress: 1, hair: "x", cut: "bun", rc: "Y", wc: "R", under: "6", broad: true },
  man: { h: 27, al: 10, top: "M", legs: "T", hair: "j", cut: "short", beard: true, stripes: "m", rc: "R", wc: "1", broad: true },
};
// The poses: n and f are the near and far hand from the shoulder, in arms (x
// ahead, y down); legs; lean (px forward at the shoulders); more flags.
const pose = (n, f, legs = "stand", o = {}) => ({ n, f, legs, ...o });
const POSE_LIST = {
  w0: pose([0.5, 0.85], [-0.5, 0.85], "w0"), w1: pose([0.3, 0.95], [-0.3, 0.95], "w1"),
  w2: pose([-0.2, 1], [0.35, 0.85], "w2"), w3: pose([0.3, 0.95], [-0.3, 0.95], "w3"),
  stand: pose([0.4, 0.95], [-0.55, 0.9]), look: pose([0.4, 0.95], [-0.55, 0.9], "stand", { back: true }),
  up0: pose([0.55, -0.85], [-0.5, 0.9], "w0", { mouth: true }), up1: pose([0.55, -0.85], [-0.5, 0.9], "w2", { mouth: true }),
  fw0: pose([0.85, 0.05], [-0.5, 0.9], "w0", { mouth: true }), fw1: pose([0.85, 0.05], [-0.5, 0.9], "w2", { mouth: true }),
  lv0: pose([0.4, 0.1], [-0.5, 0.9], "w0"), lv1: pose([0.4, 0.1], [-0.5, 0.9], "w2"),
  bk0: pose([0.9, 0.3], [0.7, 0.55], "w0"), bk1: pose([0.9, 0.3], [0.7, 0.55], "w2"),
  mc0: pose([0.35, -0.12], [-0.45, 0.9], "w0", { hush: true }), mc1: pose([0.35, -0.12], [-0.45, 0.9], "w2", { hush: true }),
  carry: pose([0.85, 0.05], [-0.5, 0.9], "stand"), high: pose([0.55, -0.85], [-0.5, 0.9]),
  higher: pose([0.25, -1.1], [-0.45, 0.9]), chant: pose([0.55, -0.85], [-0.5, 0.9], "stand", { mouth: true }),
  over: pose([-0.35, -1.05], [-0.7, 0.75], "stand", { mouth: true }), lvl: pose([0.4, 0.1], [-0.5, 0.9]),
  both: pose([0.95, 0.3], [0.75, 0.55]), bothUp: pose([0.95, -0.2], [0.75, 0.05]), bothHi: pose([0.9, -0.55], [0.7, -0.3], "stand", { mouth: true }),
  reach: pose([0.7, -0.85], [0.35, -1], "stand", { mouth: true }), flat: pose([0.85, -0.7], [-0.5, 0.9], "stand", { flat: true }),
  give: pose([1.05, 0.15], [-0.5, 0.9]), point: pose([1.15, -0.35], [-0.5, 0.9]), pointBack: pose([-1.2, -0.35], [0.5, 0.9], "stand", { back: true }),
  belly: pose([0.45, 0.4], [0.35, 0.5], "wide", { lean: -3, mouth: true, shut: true, palms: true }),
  belly2: pose([0.45, 0.4], [0.35, 0.5], "wide", { lean: -4, mouth: true, shut: true, dip: -1, jig: true, palms: true }),
  wide: pose([1.15, -0.4], [-1.15, -0.4], "wide", { mouth: true }), bend: pose([0.4, 0.55], [0, 0.7], "wide", { lean: 5, dip: 3, mouth: true, shut: true }),
  dance0: pose([1, 0.35], [-1, 0.35], "stand", { mouth: true }), dance1: pose([1, 0.35], [-1, 0.35], "w0", { mouth: true }),
  // dancing on, the arm on the side of the one who left hanging
  free0: pose([0.4, 0.95], [-1, 0.35], "stand", { mouth: true }), free1: pose([0.4, 0.95], [-1, 0.35], "w0", { mouth: true }),
  capDown: pose([0.9, 0.35], [-0.5, 0.9], "stand", { capDown: true, mouth: true }), capUp: pose([0.35, -0.75], [-0.5, 0.9]),
  low: pose([0.9, 0.6], [0.65, 0.8], "wide", { lean: 3, dip: 2 }), laugh: pose([0.35, -0.45], [-0.95, -0.15], "stand", { lean: -3, mouth: true, shut: true }),
  liftUp: pose([0.4, -1.15], [-0.5, 0.9]), hush: pose([0.35, -0.12], [-0.45, 0.9], "stand", { hush: true }),
  sit: pose([0.7, 0.55], [0.4, 0.65], "sit"), sitHold: pose([1.15, 0.05], [0.4, 0.65], "sit"),
  sitLook: pose([0.7, 0.55], [0.4, 0.65], "sit", { nod: true }),
  sitOut: pose([1.15, 0.1], [0.5, 0.65], "sit"), sitBreak: pose([0.85, 0.25], [0.35, 0.3], "sit"),
  drag0: pose([0.9, 0.75], [0.7, 0.85], "w0", { lean: 3, dip: 1 }), drag1: pose([0.9, 0.75], [0.7, 0.85], "w2", { lean: 3, dip: 1 }),
  push: pose([1.15, 0], [0.8, 0.2], "stand", { lean: 2 }), pointUp: pose([1.1, -0.2], [-0.5, 0.9], "stand", { mouth: true }),
  up: pose([0.75, -0.65], [-0.75, -0.65], "stand", { mouth: true }), astride: pose([0.65, 0.15], [-0.65, 0.75], "wide"),
  lookUp: pose([0.55, -0.85], [-0.5, 0.9], "stand", { back: true }), pointUpBack: pose([0.55, -0.85], [-1.2, -0.35], "stand", { back: true }),
  shld: pose([0.5, -0.25], [-0.5, 0.9]), sh0: pose([0.5, -0.25], [-0.5, 0.9], "w0"), sh1: pose([0.5, -0.25], [-0.5, 0.9], "w2"),
  // from behind the smallest, both hands out to her stick
  reachOn: pose([2.3, 0.6], [2.1, 0.8]), rh0: pose([2.3, 0.6], [2.1, 0.8], "w0"), rh1: pose([2.3, 0.6], [2.1, 0.8], "w2"),
  reachBack: pose([0.85, 0.05], [-1.2, 0.3]),
  blow: pose([1.15, 0], [-0.5, 0.9], "stand", { lean: 4, dip: 1, blow: true }),
  held: pose([0.9, 0.1], [0.2, 0.5], "held"), hold: pose([0.75, 0.45], [0.45, 0.6]),
  guide: pose([1.2, -0.05], [0.75, 0.55], "stand"), gd0: pose([1.2, -0.05], [0.75, 0.55], "w0"), gd1: pose([1.2, -0.05], [0.75, 0.55], "w2"),
  whirl: pose([0.75, -0.9], [-0.7, 0.75], "stand", { mouth: true }),
  rub0: pose([0.45, 0.02], [0.45, 0.3], "stand", { palms: true }), rub1: pose([0.45, 0.3], [0.45, 0.02], "stand", { palms: true }),
  side: pose([0.05, 1], [-0.05, 1], "stand"), side0: pose([0.05, 1], [-0.05, 1], "w0"), side1: pose([0.05, 1], [-0.05, 1], "w2"),
  tug: pose([0.4, 0.1], [0.9, 0.2], "wide", { lean: 3 }),
};
const POSE_KEYS = Object.keys(POSE_LIST);
const F = Object.fromEntries(POSE_KEYS.map((k, i) => [k, i]));

// One figure in one pose and one dress. kind: "", "hot", "coat", "rain",
// "snow"; wind: 0, -1 (cloth and hair to -x) or 1. → { rows, n, f (the hands) }
function figure(who, name, kind = "", wind = 0) {
  const o = FOLK[who], q = POSE_LIST[name], H = o.h + 10, g = grid(FW, H), [P, Hz] = pen(g);
  const coat = kind === "coat" || kind === "snow" ? o.wc : kind === "rain" ? o.rc : null;
  const dip = q.dip || 0, lean = q.lean || 0, base = H - 1, sit = q.legs === "sit", held = q.legs === "held";
  const torso = Math.round((o.h - 7) * 0.5), leg = o.h - 7 - torso, seat = 5;
  const hip = sit ? base - seat : held ? base - leg : base - leg + dip;
  const top = hip - torso - 7 + (q.jig ? 1 : 0), sh = top + 8, sx = CX + lean;
  const al = o.al, sleeve = coat || (o.vest ? o.top : o.top);
  const hand = (v, dx) => [Math.round(sx + dx + v[0] * al), Math.round(sh + v[1] * al)];
  const hn = hand(q.n, 1), hf = hand(q.f, -1);
  const skinArm = !coat && (kind === "hot" || who === "boy" || who === "little");
  const arm = ([x, y], dx, edge, palm) => {
    const x0 = sx + dx, n = Math.max(Math.abs(x - x0), Math.abs(y - sh)) || 1, flatish = Math.abs(x - x0) > Math.abs(y - sh);
    for (let k = 0; k <= n; k++) {
      const a = Math.round(x0 + ((x - x0) * k) / n), b = Math.round(sh + ((y - sh) * k) / n), ch = skinArm && k > n * 0.5 ? "s" : sleeve;
      P(a, b, ch); P(a + (flatish ? 0 : 1), b + (flatish ? 1 : 0), ch);
      if (edge && k > 1) P(a - (flatish ? 0 : 1), b - (flatish ? 1 : 0), "o");
    }
    if (palm) { for (let j = -3; j <= 1; j++) { P(x + 1, y + j, "s"); P(x + 2, y + j, "s"); } P(x, y + 1, "s"); }
    else { Hz(x, x + 1, y, "s"); Hz(x, x + 1, y + 1, "s"); }
  };
  // the far arm, behind the body
  arm(hf, -1, false);
  // legs
  const foot = (x, y) => {
    if (kind === "hot" || (o.sandal && !coat)) { Hz(x, x + 2, y, "s"); if (o.sandal && kind !== "hot") Hz(x, x + 1, y, "J"); }
    else Hz(x, x + 2, y, "K");
  };
  const legCol = o.legs || "s";
  const limb = (x0, y0, x1, y1, short) => {
    const n = Math.max(1, y1 - y0);
    for (let k = 0; k <= n; k++) {
      const x = Math.round(x0 + ((x1 - x0) * k) / n), ch = short && k > n * 0.45 ? "s" : legCol;
      P(x, y0 + k, ch); P(x + 1, y0 + k, ch);
    }
  };
  if (sit) {
    for (const dx of [-1, 1]) {
      Hz(CX - 1 + dx, CX + 4 + dx, hip - 1 + (dx > 0 ? 1 : 0), o.legs || o.top);
      limb(CX + 3 + dx * 2, hip, CX + 3 + dx * 2, base - 1, o.short && !coat);
      foot(CX + 3 + dx * 2, base);
    }
  } else if (held) {
    for (const dx of [-2, 1]) { limb(CX + dx, hip, CX + dx + 2, base - 1, (o.short && !coat) || !o.legs); foot(CX + dx + 2, base); }
  } else {
    const step = { stand: [-2, 1], wide: [-5, 4], w0: [-4, 3], w1: [-2, 1], w2: [2, -3], w3: [-2, 1] }[q.legs];
    step.forEach((dx, k) => {
      const lift = (q.legs === "w1" && k === 0) || (q.legs === "w3" && k === 1) ? 2 : 0;
      limb(CX + (k ? 1 : -2), hip, CX + dx, base - 1 - lift, (o.short && !coat) || !o.legs);
      foot(CX + dx, base - lift);
    });
  }
  // the body, and a dress or skirt
  const half = o.broad ? 4 : o.h < 21 || o.thin ? 2 : 3;
  const shift = (y) => Math.round((lean * (hip - y)) / torso);
  for (let y = top + 7; y <= hip; y++) {
    const d = shift(y), ch = coat || (o.skirt && y > top + 7 + torso * 0.7 ? o.skirt : o.top);
    Hz(CX - half + d, CX + half - 1 + d, y, ch);
    if (o.stripes && !coat) for (let x = CX - half + d; x <= CX + half - 1 + d; x += 2) P(x, y, o.stripes);
    if (o.vest && !coat) { Hz(CX - half + d, CX - 1 + d, y, o.vest); P(CX + half - 1 + d, y, o.vest); }
    if (o.skirt && !coat && y <= top + 7 + torso * 0.7) { Hz(CX - half + d, CX - 2 + d, y, o.top); P(CX + d, y, o.skirt); P(CX + 1 + d, y, o.skirt); }
  }
  // a coat ends above the knee: the skirt or the trousers show below it
  const skirt = o.dress;
  if (skirt && !sit && !held) {
    const len = o.dress === 1 ? leg - 2 : Math.max(2, leg - 1), ch = (coat && o.under) || o.skirt || o.top;
    for (let k = 1; k <= len; k++) {
      const w = half + Math.round((k * 2) / len), s = Math.round((wind * k * 2) / len);
      Hz(CX - w + s, CX + w - 1 + s, hip + k, ch);
    }
  } else if (skirt) Hz(CX - half, CX + 4, hip, coat || o.skirt || o.top);
  if (coat) {
    const hem = sit || held ? 0 : o.broad ? 2 : 1;
    for (let k = 1; k <= hem; k++) Hz(CX - half - (k > 1 ? 1 : 0), CX + half - 1 + (k > 1 ? 1 : 0), hip + k, coat);
    for (let y = top + 9; y <= hip + hem; y += 2) P(CX + 1 + (y <= hip ? shift(y) : 0), y, coat === "Y" || coat === "1" ? "K" : "Y");
  }
  // the head: back (hair) left, the face right; turned: mirrored
  const hx = CX + lean + (q.nod ? 1 : 0), hy = top + (q.nod ? 1 : 0), back = !!q.back;
  const X = (dx) => (back ? hx - dx : hx + dx);
  const R = (a, b, y, ch) => Hz(Math.min(X(a), X(b)), Math.max(X(a), X(b)), hy + y, ch);
  const D = (dx, y, ch) => P(X(dx), hy + y, ch);
  R(-2, 2, 0, o.hair); R(-3, 3, 1, o.hair);
  for (let y = 2; y <= 5; y++) { R(-3, -2, y, o.hair); R(-1, 3, y, "s"); }
  R(-1, 2, 6, "s"); D(-3, 5, o.hair);
  if (o.cut === "tuft") { D(0, -1, o.hair); D(1, -2, o.hair); D(-2, -1, o.hair); }
  if (o.cut === "fringe") { D(-1, 2, o.hair); D(3, 2, o.hair); for (let y = 3; y <= 6; y++) D(-3, y, o.hair); }
  if (o.cut === "tail") for (let k = 0; k <= 9; k++) { const s = back ? 0 : Math.round((wind * k) / 2); P(X(-4 - (k > 2 ? 1 : 0)) + s, hy + 2 + k, o.hair); P(X(-3 - (k > 2 ? 1 : 0)) + s, hy + 2 + k, o.hair); }
  if (o.cut === "bun") { R(-5, -4, 2, o.hair); R(-6, -3, 3, o.hair); R(-5, -4, 4, o.hair); }
  if (o.cut === "old") { D(-2, 1, "s"); D(-2, 0, o.hair); }
  if (wind && o.cut !== "bun" && o.cut !== "old") for (let k = 0; k < 3; k++) P((wind < 0 ? hx - 4 : hx + 4) + wind * (k > 1 ? 1 : 0), hy + 1 + k, o.hair);
  // eyes and mouth: two eyes, a mouth
  if (q.shut) { D(0, 3, "a"); D(2, 3, "a"); }
  else { D(0, 3, "k"); D(2, 3, "k"); }
  if (o.beard) {
    R(-2, 3, 5, "h"); R(-1, 2, 6, "h");
    if (q.mouth) { D(1, 5, "Q"); D(2, 5, "Q"); D(1, 6, "Q"); D(2, 6, "Q"); } else { D(1, 5, "Q"); D(2, 5, "Q"); }
  } else if (q.mouth) { D(1, 5, "Q"); D(2, 5, "Q"); D(1, 6, "Q"); D(2, 6, "Q"); }
  else if (q.blow) D(3, 5, "Q");
  else { D(1, 5, "d"); D(2, 5, "d"); }
  if (o.tash) { R(0, 3, 4, "n"); D(0, 5, "n"); D(3, 5, "n"); }
  // what is on the head; the man puts a cap on with his coat
  const cap = o.cap || (who === "man" && !!coat);
  if (cap) {
    const c = q.capDown ? 2 : q.jig ? -2 : 0;
    R(-3, 2, -1 + c, "C"); R(-4, 3, 0 + c, "C"); R(-3, 3, 1 + c, "C"); R(2, 5, 1 + c, "C");
    if (q.capDown) { R(-2, 3, 2, "C"); R(-1, 5, 3, "C"); }
  } else if (kind === "rain") {
    // a brimmed rain hat; the hair shows under it
    R(-2, 2, -2, coat); R(-3, 3, -1, coat); R(-3, 3, 0, coat); R(-5, 5, 1, coat);
    D(-5, 2, coat); D(5, 2, coat);
  } else if (kind === "snow") {
    const w = o.wc === "Y" || o.wc === "1" ? "R" : "5";
    R(-2, 2, -2, "n"); R(-3, 3, -1, w); R(-3, 3, 0, w); R(-3, 3, 1, "n");
    D(0, -3, "n"); D(1, -3, "n");
  }
  if (kind === "snow" && cap) R(-3, 2, -1, "c");
  if (kind === "snow") { Hz(CX - half + lean, CX - half + 1 + lean, top + 7, "n"); }
  // the near arm, over the body (behind the head when it is raised behind)
  const behind = q.n[0] < -0.2 && q.n[1] < 0;
  if (behind) {
    const keep = g.map((r) => r.slice());
    arm(hn, 1, false);
    for (let y = hy - 3; y <= hy + 7; y++) for (let x = hx - 3; x <= hx + 3; x++) if (keep[y] && keep[y][x] !== ".") g[y][x] = keep[y][x];
  } else if (q.hush) {
    // the hand over her mouth, dark-edged, the forearm going up to it
    const bar = (x0, y0, x1, y1) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
      for (let k = 0; k <= n; k++) {
        const a = Math.round(x0 + ((x1 - x0) * k) / n), b = Math.round(y0 + ((y1 - y0) * k) / n);
        P(a - 1, b, "o"); P(a, b, sleeve); P(a + 1, b, sleeve); P(a + 2, b, "o");
      }
    };
    // straight up from her chest, inside the outline of her body
    bar(hx + 1, sh + 5, hx + 1, hy + 7);
    D(0, 5, "o"); D(0, 6, "o"); R(1, 3, 5, "s"); R(1, 3, 6, "s"); D(4, 5, "o"); D(4, 6, "o"); R(1, 3, 4, "S");
  } else arm(hn, 1, true, q.flat);
  // both hands on the belly: the far one lies over the body too
  if (q.palms) for (const [x, y] of [hf, hn]) { Hz(x - 1, x + 2, y, "s"); Hz(x - 1, x + 2, y + 1, "s"); Hz(x - 1, x + 2, y + 2, "o"); }
  return { rows: out(g), n: q.hush ? [hx + 2, hy + 6] : hn, f: hf, mouth: [hx + 2, hy + 5] };
}

// The dog, 26 x 18, facing right: shaggy brown, one ear up, a red collar.
const DW = 26, DH = 18;
const DOG_KEYS = ["w0", "w1", "w2", "w3", "stand", "sit", "sitUp", "lie", "lieUp", "sleep", "sweep", "rear", "pant", "shake0", "shake1", "front", "front0"];
const DF = Object.fromEntries(DOG_KEYS.map((k, i) => [k, i]));
function dogRows(key, wet) {
  const g = grid(DW, DH), [P, H, V] = pen(g), c = wet ? "J" : "D", sh = wet ? "K" : "J", B = 17;
  const blob = (x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) H(x0 + (y === y0 || y === y1 ? 1 : 0), x1 - (y === y0 || y === y1 ? 1 : 0), y, c); };
  // a head at (x, y): its top left; muzzle right
  const head = (x, y, up = 0, tongue = false) => {
    blob(x, x + 6, y, y + 5);
    H(x + 6, x + 9, y + 3 - up, "O"); H(x + 6, x + 9, y + 4 - up, "O"); P(x + 9, y + 2 - up, "k"); P(x + 9, y + 3 - up, "k"); H(x + 6, x + 8, y + 5 - up, sh);
    P(x + 4, y + 2 - up, "k"); P(x + 4, y + 1 - up, "O");
    V(x + 1, y - 3, y - 1, sh); V(x + 2, y - 2, y, sh); P(x + 1, y - 3, c);
    V(x - 1, y + 1, y + 4, sh); V(x, y + 2, y + 4, sh);
    if (tongue) { V(x + 7, y + 5, y + 7, "5"); V(x + 8, y + 5, y + 6, "5"); }
  };
  const collar = (x, y0, y1) => { V(x, y0, y1, "r"); V(x + 1, y0, y1, "r"); P(x + 2, y1, "y"); };
  const legs = (xs, y0) => xs.forEach(([x, dx, lift]) => { for (let y = y0; y <= B - lift; y++) { const s = Math.round((dx * (y - y0)) / Math.max(1, B - y0)); P(x + s, y, c); P(x + s + 1, y, c); } H(x + dx, x + dx + 2, B - lift, "O"); });
  if (key === "front" || key === "front0") {
    const d = key === "front0" ? 1 : 0;
    blob(8, 17, 8 + d, 15);
    for (const x of [8, 15]) { for (let y = 13; y <= B - (d && x === 8 ? 1 : 0); y++) H(x, x + 2, y, c); H(x, x + 2, B - (d && x === 8 ? 1 : 0), "O"); }
    blob(9, 16, 2 + d, 9 + d);
    V(9, 0 + d, 2 + d, sh); V(10, 0 + d, 3 + d, sh); P(9, d, c); V(7, 4 + d, 7 + d, sh); H(15, 18, 3 + d, sh); V(17, 4 + d, 8 + d, sh); V(18, 5 + d, 8 + d, sh);
    H(11, 14, 6 + d, "O"); H(11, 14, 7 + d, "O"); H(11, 14, 8 + d, "O"); H(12, 13, 6 + d, "k"); V(12, 7 + d, 8 + d, "k"); H(12, 13, 9 + d, "5");
    P(11, 4 + d, "k"); P(14, 4 + d, "k");
    H(10, 15, 10 + d, "r"); P(12, 11 + d, "y"); P(13, 11 + d, "y");
    return out(g);
  }
  if (key === "lie" || key === "lieUp" || key === "sleep") {
    blob(3, 17, 11, 16); H(13, 22, 16, c); H(20, 23, 16, "O"); H(13, 22, 17, sh);
    H(0, 4, 16, c); V(1, 13, 15, c); H(3, 8, 17, sh);
    if (key === "sleep") { head(15, 11, 0); P(19, 13, "K"); H(18, 20, 13, sh); } else if (key === "lie") head(16, 8, 0); else head(15, 5, 1);
    collar(15, key === "lieUp" ? 10 : 11, 14);
    return out(g);
  }
  if (key === "sit" || key === "sitUp" || key === "sweep" || key === "pant") {
    blob(6, 13, 10, 16); blob(9, 15, 7, 14); H(6, 12, 17, "O");
    legs([[13, 0, 0]], 12); legs([[15, 0, 0]], 12);
    if (key === "sweep") { H(0, 6, 17, c); H(0, 5, 16, sh); } else { H(3, 6, 16, c); H(2, 4, 15, c); V(2, 12, 14, c); }
    head(12, key === "sitUp" ? 2 : 3, key === "sitUp" ? 2 : 0, key === "pant");
    collar(12, 8, 10);
    return out(g);
  }
  if (key === "rear") {
    legs([[7, -1, 0], [10, 0, 0]], 13);
    for (let y = 6; y <= 13; y++) H(7 + Math.round((13 - y) * 0.6), 12 + Math.round((13 - y) * 0.6), y, c);
    V(2, 9, 13, c); H(2, 7, 13, c);
    H(16, 19, 9, c); H(19, 20, 8, "O"); H(15, 18, 11, c); H(18, 19, 10, "O");
    head(12, 2, 2); collar(12, 7, 9);
    return out(g);
  }
  const j = key === "shake0" ? 1 : key === "shake1" ? -1 : 0;
  blob(4, 16, 7 + (j ? 1 : 0), 13);
  const st = { w0: [3, -2, -3, 3], w1: [0, 0, 0, 0], w2: [-3, 3, 3, -2], w3: [0, 0, 0, 0] }[key] || [0, 0, 0, 0];
  legs([[4, st[0], key === "w1" ? 1 : 0], [7, st[1], key === "w3" ? 1 : 0], [12, st[2], key === "w3" ? 1 : 0], [15, st[3], key === "w1" ? 1 : 0]], 13);
  V(3, 4 + j, 8 + j, c); V(2, 3 + j, 6 + j, c); P(3, 3 + j, "O");
  head(15, 3 + j);
  collar(15, 7, 10);
  if (j) for (const [x, y] of j > 0 ? [[2, 1], [7, 3], [12, 2], [22, 0]] : [[0, 7], [9, 1], [14, 4], [24, 9]]) { P(x, y, "v"); P(x, y + 1, "u"); }
  return out(g);
}
const dogSheet = (wet) => DOG_KEYS.map((k) => dogRows(k, wet));
// where the dog holds a stick: its mouth on each frame
const MOUTH = { w0: [23, 7], w1: [23, 7], w2: [23, 7], w3: [23, 7], stand: [23, 7], sit: [20, 7], sitUp: [20, 4], lie: [24, 12], lieUp: [23, 8], sleep: [23, 15], rear: [20, 4], pant: [20, 7], shake0: [23, 8], shake1: [23, 6], front: [13, 8], front0: [13, 9], sweep: [20, 7] };

// A cow seen over the rail, 30 x 24: the head turned left, ahead, right, and
// down (turned right); a flower wreath round the neck.
function cow(mode, snow) {
  const g = grid(30, 24), [P, H, V] = pen(g);
  const down = mode === 3, dx = mode === 0 ? -6 : mode === 2 || down ? 6 : 0, dy = down ? 5 : 0;
  for (let y = 10; y <= 23; y++) H(4 + (y < 12 ? 2 : 0), 25 - (y < 12 ? 2 : 0), y, "V");
  H(7, 10, 13, "U"); H(8, 12, 14, "U"); H(19, 23, 12, "U"); H(20, 22, 13, "U");
  for (let y = 2 + dy; y <= 12 + dy; y++) H(11 + dx, 19 + dx, y, "V");
  H(9 + dx, 10 + dx, 3 + dy, "V"); H(20 + dx, 21 + dx, 3 + dy, "V");
  V(11 + dx, 0 + dy, 2 + dy, "8"); P(12 + dx, dy, "8"); V(19 + dx, 0 + dy, 2 + dy, "8"); P(18 + dx, dy, "8");
  H(14 + dx, 16 + dx, 3 + dy, "8"); H(15 + dx, 15 + dx, 4 + dy, "8");
  P(13 + dx, 6 + dy, "k"); P(17 + dx, 6 + dy, "k");
  const m = mode === 0 ? -1 : mode === 2 || down ? 1 : 0;
  for (let y = 9 + dy; y <= 12 + dy; y++) H(12 + dx + m, 18 + dx + m, y, "2");
  P(13 + dx + m, 10 + dy, "Q"); P(17 + dx + m, 10 + dy, "Q"); H(14 + dx + m, 16 + dx + m, 12 + dy, "Q");
  // the wreath: leaves and flowers in a loop round the neck
  const ring = [[9, 13], [10, 15], [12, 17], [14, 18], [16, 18], [18, 17], [20, 15], [21, 13]];
  ring.forEach(([x, y], i) => { const a = x + (dx >> 1); H(a - 1, a + 1, y, "e"); H(a - 1, a + 1, y + 1, "e"); P(a, y, ["r", "n", "y", "u"][i % 4]); P(a + 1, y, ["r", "n", "y", "u"][i % 4]); });
  if (snow) { H(6, 9, 10, "n"); H(21, 24, 10, "n"); H(12 + dx, 18 + dx, 2 + dy, "n"); }
  return out(g);
}

// ---- things
// The lila: a hazel stick from the hand (the grid's grip) to a tip, and on the
// tip a head of bark strips bent into rings like a small windmill. tail: the
// stick's length behind the hand.
const IW = 66, IH = 70, GX = 33, GY = 54;
const TIPS = {
  up: [0, -14], f30: [6, -12, 12], f50: [10, -10], lev: [12, -2, 14], upl: [0, -19, 7], c0: [12, -10], c1: [8, -14], c2: [0, -16], c3: [-8, -14], c4: [-11, -10], c5: [-8, -8], c6: [0, -8], c7: [9, -8],
  sw0: [-4, -13], sw1: [4, -13], shoulder: [14, 1, 14], hang: [0, 9], fire: [14, 2],
  lean: [-5, -14, 0], dn: [3, 11], sag: [11, 1], blow: [10, -4], pull: [0, -9],
};
// a lila held high: every length and slant a hand may need
const LENGTHS = [14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40], SWAYS = [-7, -3, 0, 1, 3, 5, 7, 10, 13, 17];
for (const len of LENGTHS) for (const sway of SWAYS) TIPS[`hi${len}_${sway}`] = [sway, -len];
const TIP_KEYS = Object.keys(TIPS);
const T = Object.fromEntries(TIP_KEYS.map((k, i) => [k, i]));
const HEAD = [
  "..qqq....",
  "..q.q.qq.",
  "..qqqq..q",
  "qqq.Qqqq.",
  "q.qQQQq.q",
  ".qqqQ.qqq",
  "q..qqqq..",
  ".qq.q.q..",
  "....qqq..",
];
const RING1 = [".qqq.", "q...q", "q...q", ".qqq."];
const RING2 = ["..qqq..", ".q.q.q.", "q..q..q", ".qq.qq."];
// the quiet flame round a lila's head: half widths, top to bottom
const FLAME = [0, 1, 1, 2, 3, 3, 4, 5, 6, 6, 7, 6, 6, 5, 3];
const SMALL = [0, 1, 2, 3, 4, 4, 4, 3, 2];
function lila(tipKey, state) {
  const [tx, ty, tail = 0] = TIPS[tipKey], g = grid(IW, IH), [P, H] = pen(g);
  const cx = GX + tx, cy = GY + ty;
  const lit = /^(lit|low|wet)/.test(state), small = /^(low|wet)/.test(state);
  if (lit) {
    const rows = small ? SMALL : FLAME, lean = state.endsWith("W") ? -1 : state.endsWith("M") ? 1 : 0;
    const from = small ? cy - 9 : cy + 4 - rows.length;
    rows.forEach((w, i) => {
      const y = from + i, s = Math.round((lean * (rows.length - i)) / 2);
      H(cx - w + s, cx + w + s, y, "F");
      if (w > 1) H(cx - w + 2 + s, cx + w - 2 + s, y, "f");
      if (w > 3) H(cx - w + 4 + s, cx + w - 4 + s, y, "E");
    });
  }
  // the stick: two px thick
  const n = Math.max(Math.abs(tx), Math.abs(ty)) || 1, steep = Math.abs(ty) >= Math.abs(tx);
  const at = (k, ch) => { const x = Math.round(GX + (tx * k) / n), y = Math.round(GY + (ty * k) / n); P(x, y, ch); P(x + (steep ? 1 : 0), y + (steep ? 0 : 1), ch); };
  for (let k = -tail; k <= n; k++) at(k, "H");
  if (state === "burnt") { for (let k = n - 4; k <= n; k++) at(k, "j"); return out(g); }
  if (state === "broke") { for (let k = n - 4; k <= n; k++) at(k, "."); return out(g); }
  if (state === "bare") return out(g);
  const head = state === "r1" ? RING1 : state === "r2" ? RING2 : HEAD, black = state === "out";
  head.forEach((r, j) => [...r].forEach((ch, i) => {
    if (ch !== ".") P(cx - (head[0].length >> 1) + i, cy - (head.length >> 1) + j, black ? (ch === "q" ? "j" : "K") : lit ? (ch === "q" ? "Q" : "K") : ch);
  }));
  return out(g);
}
const STATES = ["bare", "r1", "r2", "unlit", "lit", "litW", "litM", "low", "lowW", "lowM", "wet", "wetW", "wetM", "out", "burnt", "broke"];
const things = Object.fromEntries(STATES.map((s) => [s, TIP_KEYS.map((t) => lila(t, s))]));

// Sticks standing on the ground: the long one and the short one.
const stickUp = (len) => Array.from({ length: 15 }, (_, y) => (y >= 15 - len ? ".HH." : "....")).map((r) => r);
const STICK_LONG = stickUp(14), STICK_SHORT = stickUp(8);
// A burnt stick across, as a dog holds it, and slanting before its muzzle.
const across = () => { const g = grid(34, 5), [, H] = pen(g); H(0, 33, 2, "H"); H(0, 33, 3, "J"); return out(g); };
const slant = () => { const g = grid(20, 12), [P] = pen(g); for (let x = 0; x < 20; x++) { const y = 10 - Math.round(x * 0.45); P(x, y, "H"); P(x, y + 1, "J"); } return out(g); };
const end = () => ["jjjj", "jjjj"];
// the dog's own stick on the ground, under its chin or its paws
const LAID = ["HHHHHHHHHHHHHHHH", "JJJJJJJJJJJJJJJJ"];
const STRIP = [
  ["........qq", "......qqq.", "....qqq...", "..qqq.....", ".qq.......", "qq........", "q.........", "q........."],
  ["..qqqq....", ".qq..qq...", "qq....qq..", "q......q..", "qq....qq..", ".qq..qq...", "..qqqq....", ".........."],
];
const HEAP = [".....qqq......", "..qqqQqqqq....", ".qQqqqqqQqqqq.", "qqqqQqqqqqQqqq"];
const LOG_DRAG = [".JJJJJJJJJJ.", "2HHHHHHHHHHJ", "2HHHHHHHHHHJ", "2HHHHHHHHHHJ", ".JJJJJJJJJJ."];
const LOG_SEAT = Array.from({ length: 6 }, (_, y) => (y === 0 || y === 5 ? ".JJJJJJJJJJJJJJJJJJJJJJJJJJJJJJ." : "2HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHJ"));
const BUCKET = ["L......L", ".L....L.", "IIIIIIII", "LJJJJJJL", "LIIIIIIL", ".LIIIIL.", ".LLLLLL."];
const tub = (full, snow, taken = false) => {
  const g = grid(15, 15), [P, H, V] = pen(g);
  if (full) for (const [x, y] of taken ? [[3, 3], [7, 1]] : [[3, 3], [7, 1], [11, 3]]) {
    V(x, y + 2, 10, "H");
    HEAD.forEach((r, j) => { if (j % 2 === 0) [...r].forEach((ch, i) => { if (ch !== "." && i > 1 && i < 7) P(x - 4 + i, y - 2 + (j >> 1) + 1, ch); }); });
    H(x - 2, x + 2, y, "q"); H(x - 2, x + 2, y + 2, "q"); P(x, y + 1, "Q"); P(x - 2, y + 1, "q"); P(x + 2, y + 1, "q");
  }
  for (let y = 9; y <= 14; y++) H(1 + (y > 12 ? 1 : 0), 13 - (y > 12 ? 1 : 0), y, y === 10 || y === 13 ? "L" : "1");
  if (snow) { H(1, 13, 9, "n"); H(2, 12, 8, "n"); }
  return out(g);
};
const table = (snow) => {
  const g = grid(52, 11), [, H, V] = pen(g);
  H(0, 51, 0, "2"); H(0, 51, 1, "1"); H(0, 51, 2, "V");
  for (const x of [3, 25, 47]) { V(x, 3, 10, "V"); V(x + 1, 3, 10, "V"); }
  H(4, 47, 6, "V");
  if (snow) H(0, 51, 0, "n");
  return out(g);
};
const post = (snow) => { const g = grid(5, 24), [, H] = pen(g); for (let y = 0; y < 24; y++) H(1, 3, y, y % 6 === 2 ? "J" : "V"); if (snow) H(1, 3, 0, "n"); return out(g); };
const rail = (snow) => {
  const g = grid(96, 14), [, H, V] = pen(g);
  for (const y of [2, 8]) { H(0, 95, y, "2"); H(0, 95, y + 1, "V"); if (snow) H(0, 95, y - 1, "n"); }
  for (let x = 1; x < 96; x += 23) { V(x, 0, 13, "V"); V(x + 1, 0, 13, "1"); V(x + 2, 0, 13, "V"); }
  return out(g);
};
// Fires: the small one in its ring of stones, the big pile of logs.
const smallFire = (low, wind = 0) => {
  const g = grid(18, 14), [P, H] = pen(g);
  const w = low ? [0, 1, 2, 3] : [0, 1, 1, 2, 3, 4, 5, 5, 4];
  w.forEach((n, i) => { const y = 12 - w.length + i, c = 9 - Math.round((wind * (w.length - i)) / 2); H(c - n, c + n, y, "F"); if (n > 1) H(c + 1 - n, c - 1 + n, y, "f"); if (n > 3) H(c - 2, c + 2, y, "E"); });
  H(3, 14, 11, "J"); H(5, 12, 10, "H");
  for (const x of [0, 4, 8, 12, 15]) { H(x, x + 2, 12, "3"); H(x, x + 2, 13, "L"); P(x + 1, 11, "I"); }
  return out(g);
};
const bigFire = (low, wind = 0) => {
  const g = grid(30, 28), [P, H] = pen(g);
  const w = low ? [0, 1, 3, 4, 6, 8, 9] : [0, 1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 11, 9];
  w.forEach((n, i) => { const y = 23 - w.length + i, c = 15 - Math.round((wind * (w.length - i)) / 3); H(c - n, c + n, y, "F"); if (n > 2) H(c + 2 - n, c - 2 + n, y, "f"); if (n > 5) H(c + 4 - n, c - 4 + n, y, "E"); });
  for (const [x0, x1, y] of [[3, 26, 25], [1, 28, 22], [5, 24, 19]]) {
    if (low && y < 22) continue;
    H(x0, x1, y, "H"); H(x0, x1, y + 1, "V"); H(x0, x1, y + 2, "J"); P(x0, y + 1, "2"); P(x1, y + 1, "2");
  }
  return out(g);
};
const NOTE = ["..EE.", "..E.E", "..E..", "EEE..", "EEE.."];
const puffRows = [".zz.", "zzzz", "zzzz", ".zz."];
const BREATH = [".ccc.", "c888c", ".ccc."];

// The yard's house: roof, deep eaves, door, bench. The wall is drawn apart,
// so that the card above stays readable through it.
const HW = 74, HH = 46;
function houseWall() {
  const g = grid(HW, HH), [, H] = pen(g);
  for (let y = 11; y < HH; y++) H(3, HW - 4, y, "U");
  return out(g);
}
function house(snow) {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  for (let y = 0; y < 7; y++) H(Math.max(0, 8 - y * 2), Math.min(HW - 1, HW - 9 + y * 2), y, y % 2 ? "Q" : "m");
  H(0, HW - 1, 7, "Q"); H(0, HW - 1, 8, "J"); H(1, HW - 2, 9, "V"); H(2, HW - 3, 10, "J");
  V(3, 11, HH - 1, "V"); V(HW - 4, 11, HH - 1, "V");
  for (let y = 18; y < HH; y++) H(52, 63, y, "V");
  V(51, 17, HH - 1, "J"); V(64, 17, HH - 1, "J"); H(51, 64, 17, "J"); V(57, 19, HH - 1, "J"); P(61, 32, "y");
  // the bench
  H(4, 27, HH - 8, "2"); H(4, 27, HH - 7, "1"); for (const x of [6, 24]) { V(x, HH - 6, HH - 1, "V"); V(x + 1, HH - 6, HH - 1, "V"); }
  if (snow) { for (let y = 0; y < 2; y++) H(6 + y * 2, HW - 7 - y * 2, y, "n"); H(1, HW - 2, 7, "n"); H(4, 27, HH - 8, "n"); }
  return out(g);
}
const awning = (lean, snow) => {
  const g = grid(72, 44), [, H, V] = pen(g);
  V(4, 8, 43, "V"); V(5, 8, 43, "1"); V(66, 8, 43, "V"); V(67, 8, 43, "1");
  for (let y = 0; y < 8; y++) for (let x = 0; x < 70; x++) px(g, x + 1 + (y > 5 ? lean : 0), y, y > 5 && x % 6 > 3 ? "." : Math.floor(x / 7) % 2 ? "8" : "5");
  if (snow) H(1, 70, 0, "n");
  return out(g);
};
// the shelter over the fire in the wet: a low pitched roof of boards on one
// post on the far side of the fire, under the held flames and clear of the
// dipped ones
const SHED_DX = -50, SHED_H = 66; // its left edge from the fire, its height
const shed = (snow) => {
  const g = grid(24, 33), [P, H, V] = pen(g);
  V(13, 4, 32, "V"); V(14, 4, 32, "1");
  for (let k = 0; k < 3; k++) { P(10 + k, 4 + k, "J"); P(17 - k, 4 + k, "J"); } // the braces
  H(8, 17, 0, "J"); H(4, 20, 1, "V"); H(1, 22, 2, "2"); H(1, 22, 3, "J");
  if (snow) { H(8, 17, 0, "n"); H(4, 7, 1, "n"); H(18, 20, 1, "n"); }
  return out(g);
};

const art = (frames, o = {}) => ({ frames, pal: LL_PAL, ...o });
// one sheet of every person for each dress; painted when first worn
const dressSheets = (kind, wind = 0) => Object.fromEntries(Object.keys(FOLK).map((w) => [w, art(POSE_KEYS.map((k) => figure(w, k, kind, wind).rows))]));
const DRY = dressSheets(""), HOT = dressSheets("hot"), COAT = dressSheets("coat"), RAIN = dressSheets("rain"), SNOW = dressSheets("snow"),
  WINDB = dressSheets("", -1), WINDF = dressSheets("", 1);
const ART = {
  ...DRY,
  ...Object.fromEntries(STATES.map((s) => [`t_${s}`, art(things[s])])),
  dog: art(dogSheet(false)), dogWet: art(dogSheet(true)),
  cow: art([0, 1, 2, 3].map((m) => cow(m, false))), cowSnow: art([0, 1, 2, 3].map((m) => cow(m, true))),
  hisHand: art([["ss", "ss"]]), stickLong: art([STICK_LONG]), stickShort: art([STICK_SHORT]), across: art([across()]), slant: art([slant()]), end: art([end()]),
  strip: art(STRIP), laid: art([LAID]), heap: art([HEAP]), logDrag: art([LOG_DRAG]), logSeat: art([LOG_SEAT]), bucket: art([BUCKET]),
  tubFull: art([tub(true, false), tub(true, false, true)]), tubFullSnow: art([tub(true, true), tub(true, true, true)]),
  table: art([table(false)]), tableSnow: art([table(true)]), post: art([post(false)]), postSnow: art([post(true)]),
  rail: art([rail(false)]), railSnow: art([rail(true)]),
  small: art([smallFire(false), smallFire(true), smallFire(false, 1), smallFire(true, 1)]), big: art([bigFire(false), bigFire(true), bigFire(false, 1), bigFire(true, 1)]),
  note: art([NOTE]), smoke: art([puffRows]), breath: art([BREATH], { ring: false }),
  house: art([house(false)]), houseSnow: art([house(true)]), wall: art([houseWall()], { ring: false }),
  awning: art([awning(0, false), awning(-2, false)]), awningSnow: art([awning(0, true), awning(-2, true)]),
  shed: art([shed(false)]), shedSnow: art([shed(true)]),
};
const props = lazyArt(ART);
const SHEETS = { "": lazyArt(DRY), hot: lazyArt(HOT), coat: lazyArt(COAT), rain: lazyArt(RAIN), snow: lazyArt(SNOW), windB: lazyArt(WINDB), windF: lazyArt(WINDF) };

// ---- the story's choices (pure)
const LEAD = [
  [["drying"], ["drying"], ["measure"], ["bend"], ["practise", "drying"], ["drying"]],
  [["drying"], ["drying"], ["buy"], ["home", "practise"], ["practise", "drying"], ["drying"]],
];
// the scenes of this part of the day, in order
function sceneOf(ctx) {
  const c = cell(ctx), noNight = ctx.lastPhase === "dusk";
  if (ctx.part === "lead") return LEAD[ctx.dayIndex ? 1 : 0][c];
  if (ctx.part === "day") {
    if (c === 0) return ["drying"];
    if (c === 4) return noNight ? ["light", "run", "crossroads", "last"] : ["light", "run"];
    return c === 5 ? ["crossroads", "last", "run"] : [];
  }
  if (c === 4) return ctx.phase === ctx.lastPhase ? ["again", "sticks"] : ["again"];
  return [["sticks"], ["sticks"], ["fetch"], ["gate"], null, ["sticks"]][c];
}
const keyOf = (ctx) => `${ctx.part}${ctx.dayIndex}-${cell(ctx)}`;
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx), c = cell(ctx), n = (st || {})[keyOf(ctx)] || 0;
  let scene = null;
  if (list.length) {
    if (ctx.part === "day" && c === 5) scene = n === 0 ? "crossroads" : ["last", "run"][(n - 1) % 2];
    else if (ctx.part === "day" && c === 4 && ctx.lastPhase === "dusk") scene = n < 4 ? list[n] : ["run", "crossroads"][(n - 4) % 2];
    else scene = list[Math.min(n, list.length - 1)];
  }
  const wet = ctx.family === "rain" || ctx.family === "storm" || ctx.family === "exceptional";
  const storm = ctx.family === "storm" || ctx.family === "exceptional";
  const snow = ctx.family === "snow", windy = windOf(ctx) >= 2, cold = ctx.band === "freezing" || ctx.band === "cold";
  const warm = Number(ctx.temperature) >= 25;
  const dress = wet ? "rain" : snow ? "snow" : cold || ctx.band === "freezing" ? "coat" : warm ? "hot" : windy ? "wind" : "";
  // what the date's parts say of the yard (never whether a scene was played)
  const evening12 = ctx.part === "after" && (c === 4 || (c === 5 && !(ctx.rising === true)));
  const eaves = ctx.part === "lead" ? (ctx.dayIndex === 0 && c <= 3 ? 2 : 3) : ctx.part === "day" ? 3 : evening12 ? 0 : 1;
  const leaning = (ctx.part === "lead" && ctx.dayIndex === 1 && c >= 4) || (ctx.part === "day" && c === 0);
  const burnt = ctx.part !== "after" ? 0 : c <= 1 && ctx.rising !== false ? 3 : c === 2 ? 3 : evening12 ? (scene === "sticks" ? 3 : 2) : 2;
  return {
    scene, dress, wet, storm, snow, windy, cold, warm, frost: ctx.band === "freezing", fog: ctx.family === "fog",
    shakes: wet, eaves, leaning, burnt,
    dogChin: ctx.part === "after" && ((c === 5 && ctx.rising !== true) || (c === 4 && ctx.phase === ctx.lastPhase)),
  };
}

// ---- the stage
const BODY = 30; // px from one person to the next
const NOPE = () => {};
const begun = (p) => { p.catch(NOPE); return p; };
const wait = async (X, ms) => $(X.C.wait(ms));
const fade = (X, el, from, to, ms = 500) => $(X.C.move(el, [{ opacity: from }, { opacity: to }], ms));
const move = async (X, a, x, y, ms) => {
  const kf = [X.C.at(a, a.x, a.y), X.C.at(a, x, y)];
  a.x = x; a.y = y;
  return $(X.C.move(a.el, kf, ms));
};
// a thing standing on the stage
function thing(X, key, x, y = X.y, o = {}) {
  const S = props(), a = X.C.actor(S[key], o.name || key.replace(/Snow$/, ""), { n: 1 });
  X.C.place(a, x, y, o.d || 1);
  X.C.pose(a, o.f || 0, o.d || 1);
  if (o.fade !== false) { a.el.style.opacity = "0"; X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500); }
  X.all.push(a);
  return a;
}
const snowy = (X, k) => (X.p.snow ? `${k}Snow` : k);
const sheetOf = (X, who, d) => SHEETS[X.p.dress === "wind" ? (X.wind * d < 0 ? "windB" : "windF") : X.p.dress]()[who];
// the wind blows the way the lit lilas are held: hair, fires and smoke with it
function turnWind(X, w) {
  if (!X.p.windy || X.wind === w) return;
  X.wind = w;
  if (X.p.dress === "wind") for (const m of X.folk) X.C.swap(m.a, sheetOf(X, m.who, m.d));
  for (const f of X.fires) X.C.pose(f, f.frame, w < 0 ? 1 : -1);
}
// A person. Things it holds are pinned at its hands and go where they go.
function person(X, who) {
  const a = X.C.actor(sheetOf(X, who, 1), who, { speed: X.speed, cycle: 440, dress: (el) => { el.style.opacity = "0"; } });
  const m = { a, who, pose: "stand", d: 1, items: new Map() };
  a.el.dataset.sfReach = "36";
  breathe(X, a, 12, 36);
  X.all.push(a);
  X.folk.push(m);
  return m;
}
const HANDS = new Map();
const hands = (who, name) => { const k = who + name; if (!HANDS.has(k)) HANDS.set(k, figure(who, name)); return HANDS.get(k); };
// the stage px of a hand of m in a pose, were it at x (its middle), y (feet)
function handPoint(m, name = m.pose, h = "n", x = m.a.x, y = m.a.y, d = m.d) {
  const [c, r] = hands(m.who, name)[h];
  return { x: x + d * (c + 2 - (FW + 2) / 2) * 2, y: y - m.a.h + 2 + (r + 2) * 2 };
}
// A burning lila: the hand, the stick and the flame placed together. The stick
// is as long as it takes for the lit head to stay above every head on the
// stage, whatever the pose. sway: how far it slants ahead; rise: a lift.
const FLAME_FLOOR = 66; // px above the ground: the lowest a lit head comes
function torch(who, name, sway = 3, rise = 0) {
  const [c, r] = hands(who, name).n, h = (FOLK[who].h + 10 + 2) * 2;
  const hand = { x: (c + 2 - (FW + 2) / 2) * 2, up: h - 2 - (r + 2) * 2 };
  const need = Math.ceil((FLAME_FLOOR - hand.up) / 2) + 5 + rise;
  const len = LENGTHS.find((l) => l >= need) || LENGTHS[LENGTHS.length - 1];
  const x = hand.x + sway * 2;
  return { hand, tip: `hi${len}_${sway}`, box: { x0: x - 16, x1: x + 16, y0: hand.up + 2 * (len - 4) - 2, y1: hand.up + 2 * (len + 11) + 2 } };
}
const burning = (s) => s === "lit" || s === "low" || s === "wet";
const alight = (m) => [...m.items.values()].some((it) => burning(it.state));
const UNSAFE = new Set(["stand", "look", "w0", "w1", "w2", "w3", "side", "rub0", "rub1"]);
const FIXED = new Set(["fire", "lev", "shoulder", "blow", "pull", "dn", "sag", "hang", "lean"]);
// the tip a held thing shows: a lila held high takes the one its hand needs
function tipOf(m, it) {
  if (!it.high || FIXED.has(it.tip)) return it.tip;
  const sway = it.windy ? Math.max(5, it.sway) : it.sway;
  return torch(m.who, m.pose, sway, it.rise).tip;
}
// an item's place in the figure's box
function seat(m, it) {
  const [c, r] = hands(m.who, m.pose)[it.h];
  it.el.style.left = `${(c + 1.5) * 2 - (it.gx + 1) * 2 + (it.dx || 0)}px`;
  it.el.style.top = `${(r + 1.5) * 2 - (it.gy + 1) * 2 + (it.dy || 0)}px`;
  const tip = it.tip != null ? tipOf(m, it) : null;
  // in a wind every flame leans the same way, however its carrier turns
  if (it.state) it.sp = props()[`t_${stateFor(it.X, it.state, m.d)}`];
  const img = it.el.querySelector("img");
  if (img && img.getAttribute("src") !== it.sp.url) img.setAttribute("src", it.sp.url);
  setFrame(it.el, it.sp, tip != null ? T[tip] : it.f);
  let off = 0;
  if (tip != null) {
    // (or the keep-clear rule would push its holder down for empty rows)
    const [tx, ty, tail = 0] = TIPS[tip], low = Math.min(0, ty, -(tail * ty) / (Math.max(Math.abs(tx), Math.abs(ty)) || 1));
    off = Math.max(0, Math.floor(GY + low - 12) * 2);
    it.el.style.top = `${parseFloat(it.el.style.top) + off}px`;
    it.el.style.height = `${it.sp.h - off}px`;
    if (img) Object.assign(img.style, { height: `${it.sp.h - off}px`, objectFit: "cover", objectPosition: "0 100%" }); // the picture itself ends there
  }
  const h = it.el.querySelector('[data-k="halo"]');
  if (h) { const [tx, ty] = TIPS[tip]; h.style.left = `${(GX + 1 + tx) * 2 - 30}px`; h.style.top = `${(GY + 1 + ty) * 2 - 34 - off}px`; }
}
const stateFor = (X, s, d) => {
  if (!burning(s)) return s;
  const base = s === "lit" && X.p.wet ? "wet" : s;
  if (X.p.windy) return `${base}M`;
  return base;
};
// hold(m, key, { state, tip }) a lila or a stick; or { sp, gx, gy } any thing
function hold(X, m, key, o = {}) {
  unhold(m, key);
  const S = props(), it = { X, h: o.h || "n", tip: o.tip, f: o.f || 0, dx: o.dx, dy: o.dy, state: o.state, sway: o.sway ?? 3, rise: o.rise || 0 };
  it.high = o.high ?? burning(o.state);
  it.windy = X.p.windy;
  it.sp = o.sp ? S[o.sp] : S[`t_${stateFor(X, o.state, m.d)}`];
  it.gx = o.sp ? o.gx : GX; it.gy = o.sp ? o.gy : GY;
  it.el = wearFrame(m.a.el, it.sp, 0, 0, key, 0);
  it.el.dataset.llState = o.state || "";
  m.items.set(key, it);
  if (burning(o.state) && UNSAFE.has(m.pose)) set(X, m, "carry");
  else seat(m, it);
  if (o.state === "lit") halo(X, it, tipOf(m, it));
  if (o.state === "lit" && (X.p.wet || X.p.warm)) smoke(X, () => {
    if (m.items.get(key) !== it) return null;
    const p = headOf(m, it);
    return p && { x: p.x, y: p.y - 12 };
  }, { every: 1100, up: 16 });
  return it;
}
// where the bark head of a held lila is on the stage
function headOf(m, it) {
  const q = actorAt(m.a.el);
  if (!q) return null;
  const h = handPoint(m, m.pose, it.h, q.x, q.y, q.d), [tx, ty] = TIPS[tipOf(m, it)];
  return { x: h.x + q.d * tx * 2, y: h.y + ty * 2 };
}
// in fog a round soft halo about each flame
function halo(X, it, tip) {
  if (!X.p.fog || tip == null) return;
  const [tx, ty] = TIPS[tip];
  it.el.insertAdjacentHTML("afterbegin", `<div data-k="halo" style="position:absolute;left:${(GX + 1 + tx) * 2 - 30}px;top:${(GY + 1 + ty) * 2 - 34}px;width:60px;height:60px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,200,110,.85),rgba(255,180,90,.4) 60%,rgba(255,170,80,0))"></div>`);
}
const unhold = (m, key) => { const it = m.items.get(key); if (it) { it.el.remove(); m.items.delete(key); } };
// x for a helper in a pose, so that his near hand lies on the holder's stick,
// were the holder at hx in her pose, both turned d
function gripX(X, m, key, helper, name, hx = m.a.x, mp = m.pose, d = m.d) {
  const it = m.items.get(key), was = m.pose, wd = m.d;
  m.pose = mp; m.d = d;
  const tip = tipOf(m, it);
  m.pose = was; m.d = wd;
  return hx + d * reach(m.who, mp, helper.who, name, tip, it.h);
}
// how far (px, both turned right) the helper stands from the holder
function reach(who, mp, helper, name, tip, h = "n") {
  const at = (w, pose, k) => { const [c, r] = hands(w, pose)[k]; return { x: (c + 2 - (FW + 2) / 2) * 2, y: (r + 2) * 2 - (FOLK[w].h + 12) * 2 }; };
  const a = at(who, mp, h), b = at(helper, name, "n"), [tx, ty] = TIPS[tip];
  // a stick held nearly level has no height to climb: the hand lies by hers
  return a.x + (-ty > 6 ? (tx * Math.max(0, a.y - b.y)) / -ty : 0) - b.x;
}
// change a held lila: its tip, its state, its slant or its lift
function turnLila(X, m, key, o) {
  const it = m.items.get(key);
  if (!it) return;
  if (o.tip) it.tip = o.tip;
  if (o.sway != null) it.sway = o.sway;
  if (o.rise != null) it.rise = o.rise;
  if (o.high != null) it.high = o.high;
  if (o.state && o.state !== it.state) { hold(X, m, key, { h: it.h, tip: it.tip, state: o.state, dx: it.dx, dy: it.dy, sway: it.sway, rise: it.rise, high: it.high || burning(o.state) }); return; }
  seat(m, it);
}
// the pose of a person, its things with it
function set(X, m, name, d = m.d) {
  if (name === "stand" && X.p.frost && !m.items.size && !m.busy) name = "rub0";
  if (UNSAFE.has(name) && alight(m)) name = "carry";
  m.pose = name; m.d = d;
  m.a.carry = null;
  if (alight(m)) turnWind(X, d);
  if (X.p.dress === "wind") X.C.swap(m.a, sheetOf(X, m.who, d));
  X.C.pose(m.a, F[name], d);
  for (const it of m.items.values()) seat(m, it);
}
const put = (X, m, x, d = m.d, name = m.pose) => { X.C.place(m.a, x, X.y, d); set(X, m, name, d); };
// walk to x with the two frames of a carry (or the plain walk)
async function walk(X, m, x, carry = null, speed = X.speed, after = null) {
  const d = Math.sign(x - m.a.x) || m.d, face = m.back ? -d : d;
  m.d = face;
  if (alight(m)) turnWind(X, face);
  if (X.p.dress === "wind") X.C.swap(m.a, sheetOf(X, m.who, face));
  if (!carry && alight(m)) carry = "fw";
  m.a.carry = carry ? F[`${carry}0`] : null;
  m.pose = carry ? `${carry}0` : "w1";
  for (const it of m.items.values()) seat(m, it);
  const kf = [X.C.at(m.a, m.a.x, m.a.y), X.C.at(m.a, x, X.y)];
  const ms = Math.max(1, (Math.abs(x - m.a.x) / speed) * 1000);
  X.C.pose(m.a, -1, face);
  m.a.x = x; m.a.y = X.y;
  await $(X.C.move(m.a.el, kf, ms));
  set(X, m, after || (carry ? { up: "chant", fw: "carry", lv: "lvl", bk: "both", mc: "hush", gd: "guide", drag: "low", side: "side", sh: "shld", rh: "reachOn" }[carry] : "stand"), face);
  return true;
}
// come in standing on the card at x0, fading, and walk to x
async function enter(X, m, x0, x, carry = null, speed = X.speed, after = null) {
  put(X, m, x0, Math.sign(x - x0) || 1, carry ? `${carry}0` : "stand");
  X.C.move(m.a.el, [{ opacity: 0 }, { opacity: 1 }], 450);
  return walk(X, m, x, carry, speed, after);
}
// walk to the card's end and fade out there
async function goOff(X, m, x, carry = null, speed = X.speed) {
  const ms = Math.max(1, (Math.abs(x - m.a.x) / speed) * 1000);
  X.run.later(Math.max(0, ms - 400), () => X.run.fx(m.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
  await walk(X, m, x, carry, speed);
  m.a.el.style.opacity = "0";
  return true;
}
const front = (a) => a.el.parentNode.appendChild(a.el);
function note(X, m) {
  const p = actorAt(m.a.el);
  if (p) rise(X.run, X.run.stage, props().note, p.x + p.d * 14, p.top + 12, { up: 26, ms: 1500, clear: true });
}
function notes(X, list, n, every = 450) {
  for (let i = 0; i < n; i++) X.run.later(i * every, () => { if (!X.C.halted) note(X, list[i % list.length]); });
}
const puffs = (X, x, y, n = 2, colour = "#e9e6e0") => puff(X.run, x, y, { n, spread: 6, colour, dy: -14, ms: 1300 });
// smoke or steam rising from (x, y) for as long as the scene plays
function smoke(X, fn, o = {}) {
  const tick = () => {
    if (X.C.halted || X.run.dead || X.over) return;
    const p = fn();
    if (p) rise(X.run, X.run.stage, props().smoke, p.x, p.y, { up: o.up || 24, dx: X.p.warm ? 0 : X.p.windy ? 22 * X.wind : (Math.random() - 0.5) * 8, ms: 1700, op: 0.7, clear: true });
    X.run.later(o.every || 900, tick);
  };
  tick();
}
// breath for the beasts in the frost
function breathe(X, a, dx, dy, every = 1400) {
  if (!X.p.frost) return;
  let next = 0;
  follow(X.run, a.el, (pos) => {
    if (performance.now() < next || !shown(a.el)) return;
    next = performance.now() + every + Math.random() * 400;
    rise(X.run, X.run.stage, props().breath, pos.x + pos.d * dx, pos.top + dy, { up: 7, dx: pos.d * 9, ms: 1100, hold: 0.7, clear: true });
  }, 150);
}

// the dog
function dog(X, x, d = 1, f = "sit", o = {}) {
  const S = props(), a = X.C.actor(S[X.p.wet ? "dogWet" : "dog"], "dog", { n: 4, cycle: 360, speed: o.speed || X.speed });
  if (X.p.warm && f === "sit") f = "pant";
  const m = { a, d, f, stick: null };
  X.C.place(a, x, X.y, d);
  X.C.pose(a, DF[f], d);
  a.el.style.opacity = "0";
  if (o.fade !== false) X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500);
  breathe(X, a, 27, 22, 1700);
  if (X.p.warm) { m.pants = true; }
  X.all.push(a);
  X.dogs.push(m);
  return m;
}
const dpose = (X, m, f, d = m.d) => {
  if (f === "sit" && m.pants && !m.stick) f = "pant";
  m.f = f; m.d = d; X.C.pose(m.a, DF[f], d);
  if (m.stick) seatStick(m);
};
function seatStick(m) {
  const s = m.stick, [c, r] = MOUTH[m.f];
  s.el.style.left = `${(c + 1.5) * 2 - (s.gx + 1) * 2}px`;
  s.el.style.top = `${(r + 1.5) * 2 - (s.gy + 1) * 2}px`;
}
// a stick in the mouth: "slant" (seen from the side) or "across" (from the front)
function bite(m, sp = "slant") {
  drop2(m);
  const S = props()[sp], gx = sp === "slant" ? 9 : 17, gy = sp === "slant" ? 6 : 2;
  m.stick = { el: wearFrame(m.a.el, S, 0, 0, "stick"), gx, gy, sp };
  seatStick(m);
}
const drop2 = (m) => { if (m.stick) { m.stick.el.remove(); m.stick = null; } };
async function dwalk(X, m, x, speed = m.a.speed, carry = false) {
  const d = Math.sign(x - m.a.x) || m.d;
  m.d = d; m.f = "w1";
  if (m.stick) seatStick(m);
  X.C.pose(m.a, -1, d);
  await move(X, m.a, x, X.y, Math.max(1, (Math.abs(x - m.a.x) / speed) * 1000));
  dpose(X, m, "stand", d);
  return true;
}
async function shake(X, m) {
  if (!X.p.shakes) return true;
  const was = m.f;
  for (let i = 0; i < 6; i++) { dpose(X, m, i % 2 ? "shake1" : "shake0"); await wait(X, 160); }
  dpose(X, m, was);
  return true;
}
// the dog comes along the ground from the card's nearer end
async function dogIn(X, x, d = 1, f = "sit", o = {}) {
  const left = o.from != null ? o.from < x : x - X.L < X.R - x, m = dog(X, o.from ?? (left ? X.L + 12 : X.R - 16), left ? 1 : -1, "stand", o);
  if (o.stick) bite(m, o.stick);
  await dwalk(X, m, x, o.pace || 80);
  dpose(X, m, f, d);
  return m;
}
const dleave = async (X, m, x) => {
  const ms = Math.max(1, (Math.abs(x - m.a.x) / m.a.speed) * 1000);
  X.run.later(Math.max(0, ms - 400), () => X.run.fx(m.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
  await dwalk(X, m, x);
  m.a.el.style.opacity = "0";
};

// ---- the backdrop: one decoration along the card
function drawSet(box) {
  const d = box.data, S = props(), cw = box.card.width, base = box.h - 2;
  let html = "";
  const at = (v) => Math.round(v);
  const pic = (sp, x, y, f = 0, o = {}) => frameHtml(S[sp], f, at(x), at(y), o);
  const onFloor = (sp, x, f = 0, o = {}) => pic(sp, x, base - S[sp].h + 2, f, o);
  const snow = (k) => (d.snow ? `${k}Snow` : k);
  if (d.house != null) {
    const x = d.house, top = base - S.house.h + 4;
    html += pic("wall", x, top, 0, { attrs: 'data-k="wall"', style: "opacity:.42;" });
    html += pic(snow("house"), x, top, 0, { attrs: 'data-k="house"' });
    // the lilas under the eaves, heads down
    const hang = (x0, y0, state, tip, extra) => pic(`t_${state}`, x0 - (GX + 1) * 2, y0 - (GY + 1) * 2, T[tip], { attrs: extra });
    for (let i = 0; i < d.eaves; i++) html += hang(x + 18 + i * 22, top + 20, "unlit", "hang", `data-eave="${i}"`);
    if (d.leaning) html += hang(x + 140, base - 2, "unlit", "lean", 'data-k="leaning"');
    for (let i = 0; i < d.burnt; i++) html += hang(x + 96 + i * 12, base - 2, "burnt", "lean", `data-burnt="${i}"`);
  }
  if (d.stall != null) html += onFloor(snow("awning"), d.stall, d.windy ? 1 : 0, { attrs: 'data-k="awning"' });
  if (d.shed != null) html += onFloor(snow("shed"), d.shed, 0, { attrs: 'data-k="shed"' });
  for (const x of d.rings || []) html += `<div data-k="ring" style="position:absolute;left:${at(x - 34)}px;top:${base - 5}px;width:68px;height:7px;border-radius:50%;background:#453322;opacity:.75"></div>`;
  box.el.innerHTML = html;
  box.data.el = box.el;
  box.el.dataset.llWidth = cw;
}
function stage(X, data) {
  const run = X.run;
  let d = run.llSet && !run.llSet.dead ? run.llSet : null;
  const full = { house: null, stall: null, shed: null, rings: [], eaves: 0, leaning: false, burnt: 0, snow: X.p.snow, windy: X.p.windy, ...data };
  if (!d) {
    d = run.llSet = run.decorate({
      id: "ll-set", zone: "top", h: 100, inset: 0, sink: 2, data: { ...full, card: X.card.el },
      pick: (cs, dd) => cs.filter((c) => c.el === dd.data.card),
      draw: drawSet, grow: (b) => fadeIn(b, 500), leave: fadeOut,
    });
  } else { Object.assign(d.data, full, { card: X.card.el }); DECOR.redraw(d); }
  return d;
}
const setData = (X, k, v) => { if (X.set && !X.set.dead) { X.set.data[k] = v; DECOR.redraw(X.set); } };

// ---- the scenes
// X.x(v): v px from the card's left on a wide stage of 340 px (centred), or
// on a narrow one of 220 px.
const narrowOf = (w) => w < 300;

async function drying(X) {
  const h = X.x(X.narrow ? 40 : 80);
  X.set = stage(X, { house: h - X.left, eaves: X.p.eaves, leaning: X.p.leaning });
  const m = await dogIn(X, h + 44, 1, "sitUp", { pace: 60 });
  await wait(X, 2600);
  for (let i = 0; i < 2; i++) { dpose(X, m, "sweep"); await wait(X, 500); dpose(X, m, "sitUp"); await wait(X, 400); }
  await wait(X, 2000);
  dpose(X, m, "lieUp");
  await wait(X, 4600);
}
async function sticks(X) {
  const h = X.x(X.narrow ? 36 : 70);
  X.set = stage(X, { house: h - X.left, eaves: X.p.eaves, burnt: X.p.burnt });
  const chin = X.p.dogChin, x = h + (chin ? 30 : 52);
  const own = chin ? thing(X, "laid", x + 22, X.y, { name: "own" }) : null;
  const m = await dogIn(X, x, 1, chin ? "sleep" : "lie", { pace: 60 });
  if (own) { m.own = own; front(own); }
  await wait(X, 9000);
}
async function measure(X) {
  const n = X.narrow, y = X.y;
  const gx = X.x(n ? 112 : 178), bx = gx + 74;
  // the bench stands just behind him, where his other hand reaches
  const benchX = gx - 26, h = benchX - 31;
  X.set = stage(X, { house: h - X.left, eaves: X.p.eaves });
  const gp = person(X, "grandpa"), little = person(X, "little"), boy = n ? null : person(X, "boy");
  const shortOnBench = thing(X, "stickShort", handPoint(gp, "reachBack", "f", gx, y, 1).x, y - 14);
  const log = thing(X, "logDrag", gx - (n ? 58 : 68), y);
  const m = dog(X, X.L + 12, 1, "stand");
  begun(dwalk(X, m, n ? X.x(14) : X.x(66), 60)).then(() => dpose(X, m, "sit", 1), NOPE);
  // the long stick stands on the ground before him, the grip where his hand is
  const holdLong = (mm, pose) => { const dy = y - handPoint(mm, pose, "n", 0, y, 1).y; hold(X, mm, "long", { sp: "stickLong", gx: 1, gy: 14, dy: Math.round(dy) }); };
  set(X, gp, "carry", 1);
  holdLong(gp, "carry");
  const first = begun(enter(X, gp, X.R - 14, gx, "fw", X.speed, "carry"));
  if (boy) { await wait(X, 500); const b = begun(enter(X, boy, X.R - 14, gx + 36)); await Promise.all([first, b]); set(X, boy, "stand", -1); }
  else await first;
  set(X, gp, "carry", 1);
  await wait(X, 2200);
  // the little sister pushes in between: he steps back for her
  if (boy) begun(walk(X, boy, gx + 66, null, X.speed, "stand")).then(() => set(X, boy, "stand", -1), NOPE);
  await enter(X, little, X.R - 14, gx + 34);
  set(X, little, "stand", -1);
  await wait(X, 2000);
  // a short one from the bench, in his other hand
  set(X, gp, "reachBack", 1);
  await wait(X, 600);
  shortOnBench.el.remove();
  hold(X, gp, "short", { sp: "stickShort", gx: 1, gy: 7, h: "f" });
  await wait(X, 600);
  set(X, gp, "carry", 1);
  await wait(X, 900);
  // she pushes it away and drags up the log, her hands at its end
  set(X, little, "push", -1);
  await wait(X, 1200);
  await walk(X, little, log.x + 20, null, X.speed * 1.4);
  set(X, little, "low", -1);
  await wait(X, 500);
  little.back = true;
  const to = gx + 54, by = to - little.a.x, ms = (Math.abs(by) / 50) * 1000;
  await Promise.all([walk(X, little, to, "drag", 50), move(X, log, log.x + by, y, ms)]);
  little.back = false;
  set(X, little, "stand", -1);
  await wait(X, 500);
  // climbs on it, and points at the long one
  X.C.pose(little.a, F.w1, -1);
  await move(X, little.a, log.x, y - 18, 300);
  await move(X, little.a, log.x, y - 11, 250);
  set(X, little, "pointUp", -1);
  await wait(X, 2600);
  // he leans back and laughs, a stick in each hand
  set(X, gp, "laugh", 1);
  await wait(X, 2200);
  // the dog stretches up for the short one; he lifts it out of reach, looking at her
  await dwalk(X, m, gx - (n ? 36 : 34), 60);
  dpose(X, m, "rear", 1);
  await wait(X, 900);
  set(X, gp, "up", 1);
  await wait(X, 2600);
  dpose(X, m, "sit", 1);
  await wait(X, 900);
}
async function bend(X) {
  const n = X.narrow, h = X.x(n ? 20 : 8);
  const eaveX = h + 18 + 2 * 22;
  X.set = stage(X, { house: h - X.left, eaves: 2 });
  const bx = X.x(n ? 112 : 150), gx = bx + 50;
  const gp = person(X, "grandpa"), boy = person(X, "boy");
  const heap = thing(X, "heap", h + 30, X.y - 14);
  set(X, boy, "both", -1);
  hold(X, boy, "lila", { state: "bare", tip: "up" });
  await Promise.all([enter(X, boy, X.R - 14, bx, "bk", X.speed, "both"), wait(X, 900).then(() => enter(X, gp, X.R - 14, gx)).then(NOPE, NOPE)]);
  set(X, boy, "both", 1);
  set(X, gp, "stand", -1);
  await wait(X, 1200);
  // a long strip from the heap
  await walk(X, gp, heap.x + 26, null, X.speed);
  set(X, gp, "low", -1);
  await wait(X, 300);
  const strip = () => hold(X, gp, "strip", { sp: "strip", gx: 1, gy: 5 });
  strip();
  await wait(X, 900);
  await walk(X, gp, gx, null, X.speed);
  set(X, gp, "bothUp", -1);
  await wait(X, 900);
  unhold(gp, "strip");
  turnLila(X, boy, "lila", { state: "r1" });
  await wait(X, 2000);
  // he lets go to look; it springs open and knocks his cap over his eyes
  set(X, gp, "laugh", -1);
  await wait(X, 900);
  turnLila(X, boy, "lila", { state: "bare" });
  const sp = thing(X, "strip", boy.a.x + 14, X.y - 30, { name: "sprung", fade: false });
  await move(X, sp, gp.a.x - 12, X.y - 42, 300);
  // it knocks the cap down and falls at his feet
  set(X, gp, "capDown", -1);
  await wait(X, 350);
  await move(X, sp, gp.a.x - 24, X.y, 500);
  await wait(X, 1900);
  set(X, gp, "capUp", -1);
  await wait(X, 1100);
  set(X, gp, "low", -1);
  await wait(X, 400);
  sp.el.remove();
  strip();
  await wait(X, 500);
  // and again, ring beside ring, until it holds
  for (const s of ["r1", "r2", "unlit"]) {
    set(X, gp, "bothUp", -1); strip();
    await wait(X, 900);
    unhold(gp, "strip");
    turnLila(X, boy, "lila", { state: s });
    set(X, gp, "hold", -1);
    await wait(X, 900);
  }
  await wait(X, 900);
  // he takes it from the boy, both hands on it, and hangs it under the eaves
  set(X, gp, "both", -1);
  await wait(X, 600);
  unhold(boy, "lila");
  hold(X, gp, "lila", { state: "unlit", tip: "up" });
  set(X, boy, "stand", 1);
  await wait(X, 300);
  const hangAt = eaveX + 14;
  await walk(X, gp, hangAt + 6, "fw", X.speed);
  set(X, gp, "higher", -1);
  turnLila(X, gp, "lila", { tip: "dn" });
  await wait(X, 900);
  unhold(gp, "lila");
  setData(X, "eaves", 3);
  await wait(X, 500);
  set(X, gp, "stand", 1);
  await walk(X, boy, gp.a.x + 42, null, X.speed);
  set(X, boy, "reach", -1);
  set(X, gp, "flat", 1);
  set(X, boy, "reach", -1);
  await wait(X, 2800);
}
async function buy(X) {
  const n = X.narrow, x0 = X.x(n ? 14 : 30), y = X.y;
  X.set = stage(X, { stall: x0 - X.left - 6 });
  const man = person(X, "man"), gm = person(X, "grandma"), little = person(X, "little");
  put(X, man, x0 + 92, -1, "stand");
  fade(X, man.a.el, 0, 1).catch(NOPE);
  man.busy = true;
  thing(X, snowy(X, "table"), x0 + 62, y, { name: "table" });
  const tubs = [0, 1, 2].map((i) => thing(X, snowy(X, "tubFull"), x0 + 8 + i * 46, y, { name: "tub" }));
  // a hand over the right-hand bundle of a tub, facing d
  const atTub = (p, i, d) => tubs[i].x + 8 - handPoint(p, "low", "n", 0, y, d).x;
  front(little.a);
  const pullOut = (p, key, i) => { X.C.pose(tubs[i], 1, 1); hold(X, p, key, { state: "unlit", tip: "pull" }); front(tubs[i]); };
  front(little.a);
  await wait(X, 300);
  await Promise.all([enter(X, little, X.R - 14, x0 + 118, null, X.speed * 1.2), wait(X, 600).then(() => enter(X, gm, X.R - 14, x0 + (n ? 150 : 168))).then(NOPE, NOPE)]);
  set(X, gm, "stand", -1);
  // along the three tubs, back, and along again
  await walk(X, little, x0 + 30, null, 55);
  await walk(X, little, x0 + 122, null, 55);
  await walk(X, little, x0 + 74, null, 55);
  set(X, little, "stand", 1);
  // the seller leans over and holds out one from the nearest
  set(X, man, "low", -1);
  await walk(X, man, atTub(man, 2, -1), null, 30, "low");
  set(X, man, "low", -1);
  pullOut(man, "offer", 2);
  await wait(X, 500);
  set(X, man, "give", -1);
  turnLila(X, man, "offer", { tip: "up" });
  front(man.a);
  await wait(X, 1600);
  set(X, little, "stand", -1);
  await wait(X, 1600);
  // to the last tub: one that looks exactly the same
  await walk(X, little, atTub(little, 0, -1), null, 55);
  set(X, little, "low", -1);
  await wait(X, 600);
  pullOut(little, "lila", 0);
  await wait(X, 700);
  set(X, little, "both", -1);
  await wait(X, 500);
  set(X, little, "bothUp", -1);
  await wait(X, 500);
  front(little.a);
  turnLila(X, little, "lila", { tip: "up" });
  set(X, little, "high", 1);
  await wait(X, 600);
  // he puts his back into its tub
  set(X, man, "low", -1);
  turnLila(X, man, "offer", { tip: "pull" });
  front(tubs[2]);
  await wait(X, 600);
  unhold(man, "offer");
  X.C.pose(tubs[2], 0, 1);
  set(X, man, "stand", -1);
  await wait(X, 900);
  // grandmother lays a coin in his open hand
  set(X, little, "bothUp", 1);
  await walk(X, gm, man.a.x + 44, null, 40);
  set(X, man, "give", 1);
  set(X, gm, "give", -1);
  const c1 = handPoint(gm, "give"), c2 = handPoint(man, "give");
  await walk(X, gm, gm.a.x - (c1.x - c2.x), null, 30, "give");
  set(X, gm, "give", -1);
  const disc = document.createElement("div");
  const p = handPoint(gm, "give");
  disc.dataset.sfActor = "coin";
  disc.style.cssText = `position:absolute;left:${p.x - 4}px;top:${p.y - 8}px;width:7px;height:7px;border-radius:50%;background:#f2c230;border:1px solid #7a5a10`;
  X.run.stage.appendChild(disc);
  X.run.atEnd(() => disc.remove());
  X.extra.push(disc);
  await wait(X, 1800);
  disc.remove();
  set(X, gm, "stand", -1);
  set(X, man, "stand", 1);
  set(X, little, "bothUp", 1);
  await wait(X, 3200);
}
async function home(X) {
  const n = X.narrow, y = X.y;
  X.set = stage(X, {});
  const little = person(X, "little"), gm = n ? null : person(X, "grandma");
  const m = dog(X, X.L + 4, 1, "stand", { fade: false });
  const sp = X.speed * 0.55;
  const start = X.L + 66;
  put(X, little, start, 1, "shld");
  hold(X, little, "lila", { state: "unlit", tip: "shoulder" });
  fade(X, little.a.el, 0, 1).catch(NOPE);
  if (gm) { put(X, gm, X.L + 22, 1, "stand"); fade(X, gm.a.el, 0, 1).catch(NOPE); }
  await walk(X, little, start + 50, "sh", sp);
  // the dog comes up and takes the bare end
  const tail = () => handPoint(little, "shld").x - 28;
  fade(X, m.a.el, 0, 1).catch(NOPE);
  m.a.x = X.L + 20;
  X.C.place(m.a, m.a.x, y, 1);
  await shake(X, m);
  await dwalk(X, m, tail() - 20, X.speed);
  dpose(X, m, "stand", 1);
  front(little.a);
  await wait(X, 700);
  // she pulls; it does not let go
  for (let i = 0; i < 3; i++) {
    set(X, little, "tug", 1);
    await Promise.all([move(X, little.a, little.a.x + 5, y, 250), move(X, m.a, m.a.x + 2, y, 250)]);
    await Promise.all([move(X, little.a, little.a.x - 4, y, 250), move(X, m.a, m.a.x - 1, y, 250)]);
    await wait(X, 350);
  }
  // on she walks, and on it walks: a ladder
  const far = Math.min(X.R - 30, little.a.x + (n ? 90 : 130)), by = far - little.a.x, ms = (by / (sp * 0.7)) * 1000;
  if (gm) set(X, gm, "hush", 1);
  const g = gm ? begun(walk(X, gm, gm.a.x + by, "mc", sp * 0.7)) : null;
  set(X, little, "shld", 1);
  X.C.pose(m.a, -1, 1);
  await Promise.all([walk(X, little, far, "sh", sp * 0.7), move(X, m.a, m.a.x + by, y, ms), g]);
  dpose(X, m, "stand", 1);
  await wait(X, 1600);
  const out = X.R - 10 - little.a.x, oms = Math.max(1, (out / sp) * 1000);
  X.run.later(Math.max(0, oms - 400), () => X.run.fx(m.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
  X.C.pose(m.a, -1, 1);
  await Promise.all([goOff(X, little, X.R - 10, "sh", sp), move(X, m.a, m.a.x + out, y, oms)]);
  m.gone = true;
  m.a.el.style.opacity = "0";
}
async function practise(X) {
  const n = X.narrow, h = X.x(n ? -30 : -12), y = X.y;
  const bx = X.x(n ? 132 : 200);
  const boy = person(X, "boy"), little = X.ctx.part === "lead" && X.ctx.dayIndex === 1 ? person(X, "little") : null;
  X.set = stage(X, { house: h - X.left, eaves: X.p.eaves, leaning: X.p.leaning && !little });
  if (little) { set(X, little, "carry", -1); hold(X, little, "lila", { state: "unlit", tip: "up" }); await enter(X, little, X.R - 14, bx - 62, "fw", X.speed, "carry"); set(X, little, "carry", 1); }
  set(X, boy, "carry", -1);
  hold(X, boy, "stick", { state: "bare", tip: "up" });
  await enter(X, boy, X.R - 14, bx, "fw", X.speed, "carry");
  set(X, boy, "whirl", 1);
  const m = await dogIn(X, bx - 40, 1, "stand", { speed: 80, from: X.R - 8 });
  await shake(X, m);
  // wide circles over his head; the dog half a turn behind
  const R = 40;
  for (let i = 0; i < 40; i++) {
    turnLila(X, boy, "stick", { tip: X.p.storm ? (i % 4 < 2 ? "sw0" : "sw1") : `c${i % 8}` });
    const a = ((i - 3) / 12) * Math.PI * 2, to = bx + Math.cos(a) * R, dir = Math.sign(to - m.a.x) || m.d;
    m.d = dir;
    X.C.pose(m.a, -1, dir);
    boy.a.el.parentNode.insertBefore(m.a.el, boy.a.el);
    await move(X, m.a, to, y - (Math.sin(a) < 0 ? 5 : 0), 220);
    if (little && i === 16) set(X, little, "carry", -1);
    if (little && i === 20) { little.a.el.style.transform = X.C.at(little.a, little.a.x, y).transform; set(X, little, "look", -1); }
    if (little && i === 24) set(X, little, "carry", 1);
  }
  // stops and sways, the stick hanging
  set(X, boy, "astride", 1);
  turnLila(X, boy, "stick", { tip: "sag" });
  front(m.a);
  boy.a.el.sq.style.transformOrigin = "50% 100%";
  X.run.fx(boy.a.el.sq, [0, 8, -8, 6, 0].map((d) => ({ transform: `skewX(${d}deg)` })), { duration: 2200 });
  // the end of the stick in its mouth
  const grip = handPoint(boy, "astride"), [sx] = TIPS.sag, endX = grip.x + sx * 2;
  await dwalk(X, m, endX + 14, 90);
  dpose(X, m, "sit", -1);
  front(boy.a);
  await wait(X, 4200);
  // neither lets go: he walks, and it goes backwards before him
  const by = X.left + X.w + 16 - boy.a.x, ms = Math.max(1, (by / 40) * 1000);
  if (little) { set(X, little, "carry", -1); await goOff(X, little, X.L + 14, "fw", 120); }
  set(X, boy, "astride", 1);
  turnLila(X, boy, "stick", { tip: "sag" });
  X.run.later(Math.max(0, ms - 400), () => [boy.a, m.a].forEach((a) => X.run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" })));
  X.C.pose(m.a, -1, -1);
  X.C.pose(boy.a, -1, 1);
  await Promise.all([move(X, boy.a, boy.a.x + by, y, ms), move(X, m.a, m.a.x + by, y, ms)]);
  boy.a.el.style.opacity = "0"; m.a.el.style.opacity = "0"; m.gone = true;
}

// the crossing's small fire, and what stands about it
function fireAt(X, x) {
  const f = thing(X, "small", x, X.y + 2, { name: "fire", f: (X.p.wet ? 1 : 0) + (X.p.windy ? 2 : 0) });
  f.el.dataset.sfReach = "30";
  X.fire = x;
  f.frame = (X.p.wet ? 1 : 0) + (X.p.windy ? 2 : 0);
  X.fires.push(f);
  X.run.glow(f.el, X.p.fog ? 70 : 34, f.w / 2, f.h / 2);
  smoke(X, () => ({ x: x + (X.p.wet ? 2 : 0), y: X.y - 20 }));
  return f;
}
// the grandmother's lead: from her hand to the dog's collar, wherever they are
function leadLine(X, gm, m) {
  const el = document.createElement("div");
  el.dataset.sfActor = "lead";
  el.style.cssText = "position:absolute;left:0;top:0;height:3px;background:#c8372f;box-shadow:0 0 0 1px #6e2a18;transform-origin:0 50%;opacity:0";
  X.run.stage.appendChild(el);
  X.run.atEnd(() => el.remove());
  X.extra.push(el);
  follow(X.run, m.a.el, (pos) => {
    const q = actorAt(gm.a.el);
    if (!q) return;
    const a = handPoint(gm, gm.pose, "n", q.x, q.y, q.d), x = pos.x, y = X.y - 19;
    el.style.left = `${a.x}px`; el.style.top = `${a.y - 1}px`;
    el.style.width = `${Math.hypot(x - a.x, y - a.y)}px`;
    el.style.transform = `rotate(${Math.atan2(y - a.y, x - a.x)}rad)`;
    el.style.opacity = getComputedStyle(m.a.el).opacity;
  }, 40);
}
// the helper's hand onto the stick of whoever holds it
function handOn(X, gp, m, name = "guide") {
  set(X, gp, name, m.d);
  X.C.place(gp.a, gripX(X, m, "lila", gp, name), X.y, m.d);
}
async function light(X) {
  const n = X.narrow, y = X.y, s = X.p.warm ? 12 : 0;
  const fx = X.x(n ? 34 : 96);
  X.set = stage(X, { shed: X.p.wet && !(X.card && X.card.room < SHED_H) ? fx - X.left + SHED_DX : null, rings: X.p.snow ? [fx - X.left] : [] });
  const sis = n ? null : person(X, "sis"), boy = person(X, "boy"), little = person(X, "little"), gp = person(X, "grandpa"),
    gm = n ? null : person(X, "grandma");
  fireAt(X, fx);
  const come = [];
  if (gm) {
    const e = X.x(4), m = dog(X, X.L + 38, 1, "stand");
    put(X, gm, X.L + 4, 1, "hold");
    fade(X, gm.a.el, 0, 1).catch(NOPE);
    leadLine(X, gm, m);
    gm.with = [m];
    come.push(walk(X, gm, e, null, 30, "hold"), dwalk(X, m, e + 38, 30).then(() => dpose(X, m, "sit", 1)));
  }
  const unlit = (p, pose = "carry") => { set(X, p, pose, -1); hold(X, p, "lila", { state: "unlit", tip: "up", high: true }); };
  const lit = (p) => turnLila(X, p, "lila", { state: "lit" });
  const dip = (p) => turnLila(X, p, "lila", { tip: "fire" });
  const raise = (p, o = {}) => turnLila(X, p, "lila", { tip: "up", sway: 3, ...o });
  const bx = fx + (n ? 64 : 106) + s, lx = bx + (n ? 56 : 66), gx = Math.min(X.R - 14, lx + 30);
  const up = X.p.windy ? -1 : 1, sx = fx + 40 + s + (X.p.windy ? 22 : 0);
  if (sis) { unlit(sis); come.push(enter(X, sis, X.R - 14, sx, "fw", X.speed, "carry")); }
  unlit(boy); unlit(little, "both");
  come.push(wait(X, 700).then(() => enter(X, boy, X.R - 14, bx, "fw", X.speed, "carry")));
  come.push(wait(X, 1700).then(() => enter(X, little, X.R - 14, lx, "bk", X.speed, "both")));
  come.push(wait(X, 2500).then(() => enter(X, gp, X.R - 14, gx, null, X.speed)));
  await Promise.all(come);
  set(X, gp, "stand", -1);
  set(X, little, "both", -1);
  // whoever lights first holds the head into the fire, at the stick's length
  const first = sis || boy;
  set(X, first, "give", -1);
  dip(first);
  await walk(X, first, fx + 28 - handPoint(first, "give", "n", 0, y, -1).x, "fw", 25, "give");
  set(X, first, "give", -1);
  if (sis) {
    await wait(X, 2200);
    lit(sis);
    await wait(X, 1600);
    set(X, sis, "high", -1); raise(sis);
    await walk(X, sis, sx, "up", 30);
    set(X, sis, "chant", up); raise(sis);
    await wait(X, 800);
    // the boy reaches his lila's head up to hers: nothing
    set(X, boy, "high", -1); raise(boy, { sway: 10 });
    await walk(X, boy, sis.a.x + 62, "up", 30);
    set(X, boy, "high", -1);
  }
  await wait(X, 2600);
  // he looks round at the grandfather: wait
  if (sis) set(X, boy, "lookUp", -1);
  set(X, gp, "flat", -1);
  await wait(X, 3000);
  set(X, gp, "stand", -1);
  if (sis) set(X, boy, "high", -1);
  await wait(X, 800);
  lit(boy);
  await wait(X, 1600);
  set(X, boy, "higher", -1); raise(boy);
  await wait(X, 1600);
  if (n) { await walk(X, boy, bx, "up", 30); }
  // the little sister's turn: his hand above her two on the stick
  front(little.a);
  set(X, little, "bothUp", -1); raise(little);
  await walk(X, gp, gripX(X, little, "lila", gp, "guide"), "gd", 25, "guide");
  handOn(X, gp, little);
  set(X, boy, "high", up); raise(boy, { sway: 10 });
  raise(little, { sway: 10 }); handOn(X, gp, little);
  await wait(X, 1000);
  lit(little); handOn(X, gp, little);
  await wait(X, 900);
  set(X, boy, "chant", up); raise(boy);
  raise(little); handOn(X, gp, little);
  little.with = [gp];
  notes(X, [sis || boy, boy, little], 6);
  await wait(X, 4500);
}
// the pen: two cows with wreaths behind the rail; → turn(k) their heads
function pen2(X, cx) {
  const n = X.p.storm ? 3 : 2;
  const cows = [-40, 40].map((d) => thing(X, snowy(X, "cow"), cx + d, X.y - 13, { name: "cow", f: X.p.storm ? 3 : 0 }));
  const r = thing(X, snowy(X, "rail"), cx, X.y - 2, { name: "rail" });
  if (X.p.fog) for (const c of [...cows, r]) c.el.fl.style.filter = "grayscale(1) opacity(.5)";
  for (const c of cows) breathe(X, c, 4, 30, 1800);
  return (f) => { if (!X.p.storm) cows.forEach((c) => X.C.pose(c, f, 1)); };
}
// the whirl: slow flat circles above the head [slant, lift]
const WHIRL_STEPS = [[17, 4], [13, 7], [5, 8], [-3, 7], [-7, 4], [-3, 1], [5, 0], [13, 1]];
// carriers in the chant: the grandfather behind the smallest, his hand above
// hers; the flames high and ahead
async function run2(X) {
  const n = X.narrow, y = X.y;
  X.set = stage(X, {});
  const turn = n ? null : pen2(X, X.x(210));
  const sis = n ? null : person(X, "sis"), boy = person(X, "boy"), little = person(X, "little"), gp = person(X, "grandpa");
  const carry = X.p.storm ? "fw" : "up", pose2 = X.p.storm ? "carry" : "chant";
  const lit = (p) => { set(X, p, pose2, 1); hold(X, p, "lila", { state: "lit", tip: "up" }); };
  if (sis) lit(sis); lit(boy); lit(little);
  const gap = n ? 56 : 58, sp = (X.p.storm ? 36 : Math.max(48, X.w / 7));
  // in file: the big sister, the boy, the little sister with him behind her
  const lx = X.x(n ? 94 : 104), beside = (x, d) => gripX(X, little, "lila", gp, "guide", x, pose2, d);
  const spot = n ? [null, X.x(178), lx, beside(lx, 1)] : [X.x(244), X.x(180), lx, beside(lx, 1)];
  front(little.a);
  const g0 = X.L + 10;
  const cue = (p, i) => wait(X, i * (gap / sp) * 1000).then(() => enter(X, p, p === gp ? g0 + spot[3] - spot[2] : g0, spot[[sis, boy, little, gp].indexOf(p)], p === gp ? "gd" : carry, sp, p === gp ? "guide" : pose2));
  const order = [sis, boy, little].filter(Boolean);
  const jobs = order.map((p, i) => begun(cue(p, i)));
  jobs.push(begun(cue(gp, order.length - 1)));
  notes(X, order, 10, 500);
  if (turn) turn(0);
  X.run.later(2600, () => turn && turn(1));
  await Promise.all(jobs);
  // stop, well apart, and whirl
  for (const p of order) set(X, p, pose2, 1);
  handOn(X, gp, little);
  if (turn) turn(1);
  for (let i = 0; i < 24; i++) {
    order.forEach((p, k) => {
      const [sway, rise] = X.p.storm ? [(i + k * 2) % 8 < 4 ? 1 : 7, 0] : WHIRL_STEPS[(i + k * 2) % 8];
      turnLila(X, p, "lila", { sway, rise });
    });
    handOn(X, gp, little);
    await wait(X, 260);
  }
  for (const p of order) turnLila(X, p, "lila", { sway: 3, rise: 0 });
  handOn(X, gp, little);
  // past the pen: the two ahead run on, the smallest falls far behind
  if (turn) turn(1);
  const ahead = [sis, boy].filter(Boolean);
  const far = n ? [null, X.x(196)] : [X.x(316), X.x(262)];
  const back = X.x(n ? 100 : 122);
  notes(X, ahead, 6, 400);
  X.run.later(700, () => turn && turn(2));
  await Promise.all([
    ...ahead.map((p) => walk(X, p, far[p === sis ? 0 : 1], carry, sp, pose2)),
    walk(X, little, back, carry, 14, pose2),
    walk(X, gp, beside(back, 1), "gd", 14, "guide"),
  ]);
  await wait(X, 1200);
  // they look round; she points back
  for (const p of ahead) set(X, p, "lookUp", 1);
  await wait(X, 1600);
  const lead = sis || boy;
  set(X, lead, "pointUpBack", 1);
  await wait(X, 2000);
  // all turn about, the grandfather stepping round behind the smallest
  for (const p of ahead) set(X, p, pose2, -1);
  little.a.el.parentNode.insertBefore(gp.a.el, little.a.el);
  const round = beside(little.a.x, -1);
  X.run.later((Math.abs(round - gp.a.x) / 40) * 500, () => { if (!X.C.halted) set(X, little, pose2, -1); });
  await walk(X, gp, round, null, 40, "guide");
  set(X, little, pose2, -1);
  set(X, gp, "guide", -1);
  // now she leads, very slowly, past the cows at her pace
  if (turn) turn(2);
  const out = X.L + 14, slow = 22, dist = little.a.x - out;
  X.run.later(2200, () => turn && turn(1));
  X.run.later(5200, () => turn && turn(0));
  notes(X, [little], 8, 900);
  const T2 = (dist / slow) * 1000;
  const go = [walk(X, little, out, carry, slow, pose2), walk(X, gp, gp.a.x - dist, "gd", slow, "guide")];
  ahead.forEach((p) => go.push(walk(X, p, p.a.x - dist, carry, slow, pose2)));
  X.run.later(Math.max(0, T2 - 500), () => [little, gp].forEach((p) => X.run.fx(p.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" })));
  await Promise.all(go);
  little.a.el.style.opacity = "0"; gp.a.el.style.opacity = "0";
  await Promise.all(ahead.map((p) => goOff(X, p, out, carry, sp)));
}
// the fire at the crossing, hip high, with its smoke
function bigAt(X, x, low) {
  const f = thing(X, "big", x, X.y + 2, { name: "bigfire", f: (low || X.p.wet ? 1 : 0) + (X.p.windy ? 2 : 0) });
  f.el.dataset.sfReach = "40";
  f.frame = (low || X.p.wet ? 1 : 0) + (X.p.windy ? 2 : 0);
  X.fires.push(f);
  X.run.glow(f.el, X.p.fog ? 100 : 56, f.w / 2, f.h * 0.6);
  smoke(X, () => ({ x, y: X.y - (low ? 24 : 44) }), { up: 30 });
  return f;
}
async function crossroads(X) {
  const n = X.narrow, y = X.y, back = X.p.warm ? 10 : 0;
  const fx = X.x(n ? 20 : 12);
  X.set = stage(X, { rings: X.p.snow ? [fx - X.left] : [] });
  bigAt(X, fx, false);
  const who = n ? ["grandma", "man"] : ["grandma", "man", "sis", "grandpa"];
  const D = who.map((w) => person(X, w)), gp = n ? person(X, "grandpa") : D[3];
  const kids = n ? [] : [person(X, "boy"), person(X, "little")];
  const at = (i) => fx + (n ? 72 : 78) + back + i * (n ? 34 : 32);
  if (kids.length) thing(X, "logSeat", X.x(298 + back / 2), y, { name: "log" });
  const jobs = D.map((p, i) => wait(X, i * 250).then(() => enter(X, p, X.R - 14, at(i), null, Math.max(110, X.speed * 2))));
  const kx = [X.x(322 + back / 2), X.x(280 + back / 2)]; // the boy, the little sister
  kids.forEach((p, i) => { set(X, p, "carry", -1); hold(X, p, "lila", { state: "low", tip: "up" }); jobs.push(wait(X, i * 500).then(() => enter(X, p, X.R - 14, kx[i], "fw", Math.max(110, X.speed * 2), "carry"))); });
  await Promise.all(jobs);
  for (const p of kids) { set(X, p, "sitHold", -1); X.C.place(p.a, p.a.x, y - 2, -1); }
  // (free: the one whose neighbour has let go)
  const dance = async (list, steps, free = null) => {
    for (let i = 0; i < steps; i++) {
      const d = i % 2 ? -8 : 8;
      list.forEach((p) => set(X, p, (p === free ? "free" : "dance") + (i % 2), 1));
      await Promise.all(list.map((p) => move(X, p.a, p.a.x + d, y, 550)));
    }
  };
  notes(X, D, 10, 700);
  await dance(D, 10);
  // they let go; the man tells a joke
  D.forEach((p) => set(X, p, "stand", 1));
  const man = D[1];
  set(X, man, "wide", 1);
  if (!n) { set(X, D[0], "stand", 1); set(X, D[2], "stand", -1); set(X, gp, "stand", -1); }
  await wait(X, 1600);
  set(X, D[0], "bend", 1);
  if (!n) set(X, D[2], "bend", -1);
  for (let i = 0; i < 5; i++) {
    if (!n) set(X, gp, "stand", i % 2 ? 1 : -1);
    set(X, man, i % 2 ? "laugh" : "wide", 1);
    await wait(X, 800);
  }
  // they take hands and dance on; after four steps he lets go and laughs alone
  if (n) await enter(X, gp, X.R - 14, at(2), null, 120);
  const line = n ? [D[0], D[1], gp] : D;
  notes(X, line, 10, 700);
  await dance(line, 4);
  set(X, gp, "belly", -1);
  const rest = line.filter((p) => p !== gp), next = line[line.indexOf(gp) - 1];
  await move(X, gp.a, gp.a.x + 16, y, 400);
  const dancing = begun(dance(rest, 10, next));
  for (let i = 0; i < 18; i++) { set(X, gp, i % 2 ? "belly2" : "belly", -1); await wait(X, 300); }
  await dancing;
  await Promise.all([...kids.map((p, i) => wait(X, i * 200).then(() => { set(X, p, "carry", 1); X.C.place(p.a, p.a.x, y, 1); return goOff(X, p, X.R - 12, "fw", 100); })), ...line.map((p, i) => wait(X, 700 + (line.length - i) * 250).then(() => goOff(X, p, X.R - 12, null, 100)))]);
}
async function last(X) {
  const n = X.narrow, y = X.y;
  const fx = X.x(n ? 22 : 30);
  X.set = stage(X, { rings: X.p.snow ? [fx - X.left] : [] });
  bigAt(X, fx, true);
  const boy = n ? null : person(X, "boy"), sis = n ? null : person(X, "sis"), little = person(X, "little"), gp = person(X, "grandpa");
  const lx = X.x(n ? 132 : 240), gx = lx + 40;
  const jobs = [];
  if (boy) { set(X, boy, "carry", -1); hold(X, boy, "lila", { state: "out", tip: "up", high: true }); jobs.push(enter(X, boy, X.R - 14, X.x(110), "fw", 120, "carry")); }
  if (sis) jobs.push(wait(X, 300).then(() => enter(X, sis, X.R - 14, X.x(164), null, 120)));
  set(X, little, "carry", -1);
  hold(X, little, "lila", { state: "low", tip: "up" });
  jobs.push(wait(X, 700).then(() => enter(X, little, X.R - 14, lx, "fw", 110, "carry")));
  jobs.push(wait(X, 1100).then(() => enter(X, gp, X.R - 14, gx, null, 110)));
  await Promise.all(jobs);
  if (boy) { set(X, boy, "carry", 1); smoke(X, () => { const p = headOf(boy, boy.items.get("lila")); return p && { x: p.x, y: p.y - 10 }; }, { every: 700, up: 22 }); set(X, sis, "stand", 1); }
  set(X, little, "carry", -1);
  set(X, gp, "stand", -1);
  await wait(X, 4500);
  // it goes out quietly
  turnLila(X, little, "lila", { state: "out", high: true });
  const was = headOf(little, little.items.get("lila"));
  if (was) puffs(X, was.x, was.y - 8, 3, "#c9c6c0");
  await wait(X, 1800);
  // she leans forward and blows at it, the black end at arm's length
  set(X, little, "blow", -1);
  turnLila(X, little, "lila", { tip: "blow" });
  for (let i = 0; i < 3; i++) { const p = handPoint(little, "blow"); puffs(X, p.x - 8, p.y - 8, 3, "#dfe8f4"); await wait(X, 600); }
  set(X, little, "carry", -1); turnLila(X, little, "lila", { tip: "up" });
  await wait(X, 900);
  // the grandfather takes her on his arm
  set(X, gp, "low", -1);
  await walk(X, gp, lx + 22, null, 25, "low");
  set(X, gp, "low", -1);
  await wait(X, 600);
  boy && front(gp.a);
  front(little.a);
  set(X, little, "held", -1);
  set(X, gp, "hold", -1);
  const h = handPoint(gp, "hold");
  turnLila(X, little, "lila", { tip: "up" });
  await move(X, little.a, h.x + 6, h.y + 10, 900);
  await wait(X, 3800);
  const way = X.R - 14, by = way - gp.a.x, ms = Math.max(800, (by / 50) * 1000);
  set(X, gp, "hold", 1);
  set(X, little, "held", 1);
  X.C.place(little.a, handPoint(gp, "hold").x - 6, little.a.y, 1);
  X.run.later(Math.max(0, ms - 500), () => [little, gp].forEach((p) => X.run.fx(p.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" })));
  X.C.pose(gp.a, -1, 1);
  await Promise.all([move(X, little.a, little.a.x + by, little.a.y, ms), move(X, gp.a, way, y, ms)]);
  gp.a.el.style.opacity = "0"; little.a.el.style.opacity = "0";
}
async function fetchStick(X) {
  const n = X.narrow, h = X.x(n ? 4 : 30), y = X.y;
  X.set = stage(X, { house: h - X.left, eaves: X.p.eaves, burnt: 3 });
  const gp = person(X, "grandpa");
  const bx = h + 40;
  const bucket = thing(X, "bucket", bx - 24, y, { name: "bucket" });
  const m = await dogIn(X, X.x(n ? 168 : 250), -1, "stand");
  await enter(X, gp, X.R - 14, bx);
  set(X, gp, "sit", 1);
  await shake(X, m);
  await dwalk(X, m, bx + 52, X.speed);
  dpose(X, m, "sit", -1);
  // one burnt stick from the three
  await wait(X, 600);
  set(X, gp, "sitOut", 1);
  await wait(X, 500);
  setData(X, "burnt", 2);
  hold(X, gp, "stick", { state: "burnt", tip: "f30" });
  await wait(X, 900);
  // the black end off, into the bucket
  set(X, gp, "sitBreak", 1);
  turnLila(X, gp, "stick", { tip: "lev" });
  await wait(X, 900);
  const p = handPoint(gp, "sitBreak");
  turnLila(X, gp, "stick", { state: "broke" });
  const e = thing(X, "end", p.x + 22, p.y + 4, { name: "black", fade: false });
  await move(X, e, p.x + 10, p.y - 6, 300);
  await move(X, e, bucket.x, y - 22, 500);
  await move(X, e, bucket.x, y - 8, 300);
  e.el.remove();
  await wait(X, 700);
  // he looks at the stick, at the dog, at the stick
  set(X, gp, "sit", 1); turnLila(X, gp, "stick", { tip: "upl" });
  dpose(X, m, "sit", -1);
  for (const pose3 of ["sitLook", "sit", "sitLook"]) { set(X, gp, pose3, 1); await wait(X, 1100); }
  set(X, gp, "sitOut", 1);
  turnLila(X, gp, "stick", { tip: "f30" });
  await wait(X, 600);
  set(X, gp, "sitOut", 1); turnLila(X, gp, "stick", { tip: "lev" });
  const hp = handPoint(gp, "sitOut");
  const mouth = 2 * (MOUTH.sit[0] + 2 - (DW + 2) / 2);
  await move(X, m.a, hp.x + 22 + mouth, y, 500);
  await wait(X, 600);
  unhold(gp, "stick");
  bite(m);
  set(X, gp, "sit", 1);
  await wait(X, 3200);
  // three times round the bench
  const mid = h + 36, rx = n ? 46 : 60;
  for (let i = 0; i < 24; i++) {
    const a = ((i + 1) / 8) * Math.PI * 2, to = mid + Math.cos(a) * rx, d = Math.sign(to - m.a.x) || m.d;
    m.d = d; m.f = "w1"; seatStick(m);
    X.C.pose(m.a, -1, d);
    if (Math.sin(a) < 0) gp.a.el.parentNode.insertBefore(m.a.el, gp.a.el); else front(m.a);
    await move(X, m.a, to, y + (Math.sin(a) > 0 ? 2 : -2), 220);
  }
  dpose(X, m, "stand", 1);
  await wait(X, 900);
}
async function gate(X) {
  const n = X.narrow, y = X.y;
  X.set = stage(X, {});
  const cx = X.x(n ? 84 : 150);
  const posts = [-22, 22].map((d) => thing(X, snowy(X, "post"), cx + d, y, { name: "post" }));
  const m = await dogIn(X, cx, 1, "stand", { speed: 40, stick: "slant" });
  front(m.a); posts.forEach((p) => p.el.parentNode.insertBefore(p.el, m.a.el));
  dpose(X, m, "front", 1);
  bite(m, "across");
  const little = person(X, "little");
  await shake(X, m);
  m.f = "front"; dpose(X, m, "front");
  await enter(X, little, X.R - 14, cx + 52);
  set(X, little, "stand", -1);
  await wait(X, 600);
  const jolt = async () => {
    X.C.pose(m.a, DF.front0, 1);
    await move(X, m.a, cx, y + 5, 450);
    for (const dx of [-5, 4, -2, 0]) await move(X, m.a, cx + dx, y + 5, 80);
    dpose(X, m, "front");
    await wait(X, 900);
    await move(X, m.a, cx, y, 500);
  };
  await jolt();
  await wait(X, 600);
  await jolt();
  await wait(X, 900);
  // she takes its head and turns it: now the stick points through
  posts.forEach((p) => front(p));
  front(little.a);
  await walk(X, little, cx + 22, null, 30, "both");
  set(X, little, "both", -1);
  await wait(X, 900);
  dpose(X, m, "stand", -1);
  bite(m, "slant");
  set(X, little, "give", -1);
  await wait(X, 1800);
  // through, side on, and she after it, arms pressed to her body
  set(X, little, "side", -1);
  front(m.a);
  await move(X, m.a, cx, y + 3, 400);
  m.a.speed = 30;
  await dwalk(X, m, cx - 56, 30);
  set(X, little, "side", -1);
  await walk(X, little, cx, "side", 26);
  front(little.a);
  await wait(X, 900);
  await Promise.all([dleave(X, m, X.L + 14), goOff(X, little, X.L + 14, "side", 24)]);
  m.gone = true;
}
const HOUSE_FROM = 340, HOUSE_DX = -16; // `again`: the house on cards this wide, moved this far left
const frameOf = (left, w) => {
  const narrow = narrowOf(w), base = narrow ? 220 : 340, off = Math.max(0, (w - base) / 2), k = Math.min(1, w / base);
  return { narrow, x: (v) => left + off + v * k, L: left + 14, R: left + w - 8 };
};
function againPlan(left, w, warm) {
  const { narrow, x, R } = frameOf(left, w), s = warm ? 10 : 0, fx = x(narrow ? 80 : 184);
  // her hand a stick's length from the fire
  const hand = -handPoint({ who: "little", a: { h: 56 } }, "both", "n", 0, 0, -1).x;
  const at = fx + 28 + hand + s, lx = at + 2, near = lx + Math.min(30, R - 40 - lx);
  // turned away from the fire, the grandfather is on its side of the children
  const turn = at + 46, right = Math.max(turn + 24, Math.min(R - 30, turn + 70));
  return { fx, from: R - 40, near, at, stops: [[-1, turn], [1, right], [-1, turn], [1, right]] };
}
async function again(X) {
  const n = X.narrow, y = X.y, h = X.x(n ? -10 : 10), s = X.p.warm ? 10 : 0;
  // no house where it would stand under the flame
  X.set = stage(X, X.w < HOUSE_FROM ? { eaves: 0 } : { house: h - X.left + HOUSE_DX, eaves: 0, burnt: 2 });
  const plan = againPlan(X.left, X.w, X.p.warm), { fx } = plan;
  const boy = person(X, "boy"), little = person(X, "little"), gp = person(X, "grandpa");
  fireAt(X, fx);
  if (!n) {
    const own = thing(X, "laid", X.x(30) + 22, y, { name: "own" });
    const m = await dogIn(X, X.x(30), 1, "lie");
    m.own = own; front(own);
  }
  // the two of them on one stick, both facing the fire, he close behind
  set(X, little, "both", -1);
  hold(X, little, "lila", { state: "unlit", tip: "up", high: true });
  // the boy's hands on her stick; the grandfather right behind him
  const beside = (p, x, mp, d) => gripX(X, little, "lila", boy, "reachOn", x, mp, d) - (p === gp ? d * 16 : 0);
  const go = (to, mp, speed) => [walk(X, little, to, "bk", speed, mp), walk(X, boy, beside(boy, to, mp, -1), "rh", speed, "reachOn"), walk(X, gp, beside(gp, to, mp, -1), null, speed, "stand")];
  const { from } = plan;
  put(X, little, from, -1, "both"); put(X, boy, beside(boy, from, "both", -1), -1, "reachOn"); put(X, gp, beside(gp, from, "both", -1), -1, "stand");
  front(boy.a); front(little.a);
  // his own hand, drawn on the stick just above hers
  const hisHand = () => {
    const it = little.items.get("hisHand") || hold(X, little, "hisHand", { sp: "hisHand", gx: 0.5, gy: 0.5 });
    const [tx, ty] = TIPS[tipOf(little, little.items.get("lila"))], k = 7 / Math.max(Math.abs(tx), Math.abs(ty));
    it.dx = Math.round(tx * k); it.dy = Math.round(ty * k);
    it.el.parentNode.appendChild(it.el);
    seat(little, it);
  };
  hisHand();
  for (const p of [little, boy, gp]) fade(X, p.a.el, 0, 1).catch(NOPE);
  await Promise.all(go(plan.near, "both", 55));
  await wait(X, 600);
  const group = () => {
    const d = little.d;
    hisHand();
    set(X, boy, "reachOn", d); X.C.place(boy.a, beside(boy, little.a.x, little.pose, d), y, d);
    set(X, gp, "stand", d); X.C.place(gp.a, beside(gp, little.a.x, little.pose, d), y, d);
  };
  // the head into the fire
  set(X, little, "both", -1); turnLila(X, little, "lila", { tip: "fire" }); group();
  await Promise.all(go(plan.at, "both", 25));
  set(X, little, "both", -1); group();
  await wait(X, 1800);
  turnLila(X, little, "lila", { state: "lit" }); group();
  await wait(X, 1600);
  turnLila(X, little, "lila", { tip: "up" }); group();
  await wait(X, 2500);
  // they walk, not run, away from the dog and back, and chant; then on to the end
  notes(X, [boy, little], 14, 600);
  const turnTo = async (d, x) => {
    set(X, little, "both", d); group();
    // all three arrive together, so that no hand is out before the stick is there
    const bx = beside(boy, x, "both", d), px = beside(gp, x, "both", d), secs = Math.max(0.6, Math.abs(x - little.a.x) / 34);
    const pace = (p, to) => Math.max(1, Math.abs(to - p.a.x) / secs);
    await Promise.all([walk(X, little, x, "bk", pace(little, x), "both"), walk(X, boy, bx, "rh", pace(boy, bx), "reachOn"), walk(X, gp, px, null, pace(gp, px), "stand")]);
    set(X, little, "both", d); group();
    await wait(X, 500);
  };
  // first back from the fire, still facing it; only there do they turn
  const [[, clear], ...turns] = plan.stops;
  for (const p of [little, boy, gp]) p.back = true;
  await Promise.all(go(clear, "both", 34));
  for (const p of [little, boy, gp]) p.back = false;
  for (const [d, x] of turns) await turnTo(d, x);
  // the three go off together past the card's end, their hands on the stick
  const out = Math.max(0, X.left + X.w + 16 - boy.a.x), ms = Math.max(600, (out / 34) * 1000);
  X.run.later(Math.max(0, ms - 500), () => [little, boy, gp].forEach((p) => X.run.fx(p.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" })));
  await Promise.all([[little, "bk", "both"], [boy, "rh", "reachOn"], [gp, null, "stand"]].map(([p, carry, after]) => walk(X, p, p.a.x + out, carry, 34, after)));
  for (const p of [little, boy, gp]) p.a.el.style.opacity = "0";
}
const SCENES = { drying, sticks, measure, bend, buy, home, practise, light, run: run2, crossroads, last, fetch: fetchStick, gate, again };

// Whoever is still on the card walks to an end of it and fades there, the one
// nearest that end first; who stands left of a fire takes the left end. Who
// holds on to somebody (a hand on the stick, an arm, a lead) goes with them.
const visible = (a) => a.el.isConnected && +getComputedStyle(a.el).opacity > 0.5;
const vanish = (X, a, ms) => X.run.later(Math.max(0, ms - 400), () => X.run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
async function walkOff(X) {
  const tied = new Set(X.folk.flatMap((m) => m.with || []));
  const here = X.folk.filter((m) => !tied.has(m) && visible(m.a));
  const left = (m) => X.fire != null && m.a.x < X.fire, speed = Math.max(X.speed, 90);
  const order = [...here.filter(left).sort((a, b) => a.a.x - b.a.x), ...here.filter((m) => !left(m)).sort((a, b) => b.a.x - a.a.x)];
  // a dog on its own goes first, to the end with nobody in the way
  const dogs = X.dogs.filter((d) => !d.gone && !tied.has(d) && visible(d.a)).map(async (d) => {
    const end = here.some((m) => m.a.x < d.a.x - 10) ? X.left + X.w + 24 : X.left - 24;
    if (d.own) { d.own.el.remove(); bite(d); }
    const ms = Math.max(1, (Math.abs(end - d.a.x) / speed) * 1000);
    vanish(X, d.a, ms);
    await dwalk(X, d, end, speed);
    d.a.el.style.opacity = "0";
  });
  if (dogs.length) await wait(X, 700);
  await Promise.all([...dogs, ...order.map(async (m, i) => {
    await wait(X, i * 350);
    const pal = (m.with || []).some((p) => p.stick !== undefined);
    const end = left(m) ? X.left - (pal ? 66 : 10) : X.left + X.w + (pal ? 66 : 10), laden = m.items.size > 0, d = Math.sign(end - m.a.x) || m.d;
    const pals = m.with || [];
    // turned to the way out: the hand on her stick steps round behind her first
    if (pals.some((p) => p.items)) {
      set(X, m, "carry", d);
      await Promise.all(pals.map((p) => walk(X, p, gripX(X, m, "lila", p, "guide", m.a.x, "fw0", d), "gd", 60, "guide")));
    }
    const ms = Math.max(1, (Math.abs(end - m.a.x) / speed) * 1000), dx = end - m.a.x;
    const along = pals.map((p) => {
      vanish(X, p.a, ms);
      X.C.pose(p.a, -1, p.stick !== undefined && d !== p.d ? d : p.d || d);
      return move(X, p.a, p.a.x + dx, p.a.y, ms).then(() => { p.a.el.style.opacity = "0"; });
    });
    await Promise.all([...along, goOff(X, m, end, laden ? "fw" : null, speed)]);
  })]);
}

// No card for it: along the bottom of the screen.
async function bottom(X) {
  const c = cell(X.ctx), part = X.ctx.part, second = X.ctx.dayIndex === 1;
  const dusk = c === 4 || (c === 5 && X.ctx.rising !== true);
  let folk = [], withDog = null, mode;
  if (c <= 1) mode = "dog";
  else if (part === "lead") mode = dusk ? "boydog" : second ? "littlegm" : "boydog";
  else if (part === "day") mode = dusk ? "two" : null;
  else mode = c === 4 ? "again" : c === 5 ? "dogstick" : "proud";
  if (!mode) return X.run.sleep(4000);
  const S = X.side, y = X.y, x0 = S > 0 ? -20 : innerWidth + 20, x1 = S > 0 ? innerWidth + 60 : -60;
  const sp = 45, d = S, go = async (m, lag, back, carry) => {
    await wait(X, lag);
    put(X, m, x0 - d * back, d, carry ? `${carry}0` : "w1");
    m.a.el.style.opacity = "1";
    await walk(X, m, x1 - d * back, carry, sp);
  };
  const dgo = async (lag, back, stick, f = "slant") => {
    await wait(X, lag);
    const m = dog(X, x0 - d * back, d, "stand", { fade: false });
    m.a.el.style.opacity = "1";
    if (stick) bite(m, f);
    X.C.pose(m.a, -1, d);
    m.f = "w1"; if (m.stick) seatStick(m);
    await move(X, m.a, x1 - d * back, y, (Math.abs(x1 - x0) / sp) * 1000);
  };
  const jobs = [];
  if (mode === "dog") jobs.push(dgo(0, 0, false));
  else if (mode === "boydog") {
    const b = person(X, "boy");
    hold(X, b, "stick", { state: "bare", tip: "up" });
    jobs.push(go(b, 0, 0, "fw"), dgo(0, 44, false));
  } else if (mode === "littlegm") {
    const l = person(X, "little"), g = person(X, "grandma");
    hold(X, l, "lila", { state: "unlit", tip: "up" });
    jobs.push(go(l, 0, 0, "fw"), go(g, 0, 36, null));
  } else if (mode === "two" || mode === "again") {
    const l = person(X, "little"), g = person(X, "grandpa"), b = person(X, "boy");
    set(X, l, "chant", d); hold(X, l, "lila", { state: "lit", tip: "up" });
    front(l.a);
    // how far behind her a hand on her stick walks
    const behind = (p) => -d * gripX(X, l, "lila", p, "guide", 0, "chant", d);
    if (mode === "two") { set(X, b, "chant", d); hold(X, b, "lila", { state: "lit", tip: "up" }); jobs.push(go(b, 0, -54, "up"), go(l, 0, 0, "up"), go(g, 0, behind(g), "gd")); }
    // the two children on the one stick, the grandfather beside them
    else jobs.push(go(g, 0, behind(g) + 22, null), go(b, 0, behind(b), "gd"), go(l, 0, 0, "up"));
  } else jobs.push(dgo(0, 0, true, "slant"));
  await Promise.all(jobs);
}

async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "llDate"), p = planOf(ctx, D.st);
  if (!p.scene) return run.sleep(5000);
  const cards = DECOR.forPass(run.owner);
  let card = cards.find((c) => c.el === run.llCard && c.width >= 180);
  if (!card) {
    const own = ownCard(run);
    card = pickCard(upperCards(cards, 300, 0.95), 300, { room: 120, own }) || pickCard(upperCards(cards, 300, 0.95), 300, { own })
      || pickCard(upperCards(cards, 180, 0.95), 180, { room: 120, own }) || pickCard(upperCards(cards, 180, 0.95), 180, { own }) || null;
  }
  run.llCard = card && card.el;
  run.llSide = -(run.llSide || -1);
  const y = card ? card.top - (card.cap ? 2 : 0) : edgeLeg(1, 30).y;
  const X = { run, ctx, p, card, y, side: run.llSide, all: [], extra: [], folk: [], dogs: [], fires: [], wind: -1, w: card ? card.width : innerWidth };
  if (card) {
    const f = frameOf(card.left, card.width);
    Object.assign(X, { left: card.left, narrow: f.narrow, x: f.x, L: f.L, R: f.R });
    X.speed = Math.max(60, card.width / 6);
  } else { X.narrow = true; X.speed = 45; X.x = (v) => v; X.L = 0; X.R = innerWidth; }
  diaryMark(D, keyOf(ctx), ((D.st || {})[keyOf(ctx)] || 0) + 1);
  return castPass(run, { side: run.llSide, legs: card ? [{ c: card.el, x0: X.L, x1: X.R, y }] : null, speed: X.speed, cycle: 440, halt: () => { X.over = true; X.extra.forEach((e) => e.remove()); } }, async (C) => {
    X.C = C;
    // who has nothing to hold rubs both hands in the frost
    const rub = (k) => {
      if (X.over || C.halted || X.run.dead) return;
      for (const m of X.folk) if (m.pose === "rub0" || m.pose === "rub1") set(X, m, k % 2 ? "rub1" : "rub0");
      X.run.later(260, () => rub(k + 1));
    };
    if (p.frost) rub(0);
    if (!card) await bottom(X);
    else {
      await SCENES[p.scene](X);
      // in `again` the three go off on their own, on one stick
      await walkOff(X);
    }
    X.over = true;
    // the awning goes with the stall
    const awn = X.set && !X.set.dead && X.set.data.el && X.set.data.el.querySelector('[data-k="awning"]');
    if (awn) X.run.fx(awn, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
    await Promise.all(X.all.filter((a) => a.el.isConnected && +getComputedStyle(a.el).opacity > 0.05).map((a) => fade(X, a.el, +getComputedStyle(a.el).opacity, 0, 500)));
    return true;
  });
}

defineSeason({
  id: "lilanje-rs",
  name: "Lilanje",
  aka: ["Лилање", "Petrovdanske lile"],
  since: "0.3.4",
  version: 2,
  cultures: ["serbia"],
  region: ["Western Serbia"],
  date: DATE.fixed(7, 11),
  parts: { lead: { days: 2 }, day: { phases: ["dusk", "night"] }, after: { days: 1 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "the little sister with her lila", select: '[data-sf-actor="little"]' },
    decor: { name: "the crossing", id: "ll-set", min: 1 },
  },
  internals: { ART, FOLK, POSE_LIST, F, T, TIPS, STATES, DF, SHEETS, FLAME_FLOOR, SHED_DX, SHED_H, HOUSE_FROM, HOUSE_DX, figure, torch, reach, againPlan, cow, planOf, sceneOf },
});
