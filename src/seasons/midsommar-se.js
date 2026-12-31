// midsommar-se: Midsommar (Sweden, Midsummer Eve and Midsummer Day: a pole wound with birch leaves is hung with two wreaths, raised and danced round with a frog hop; new potatoes and strawberries, seven flowers picked in silence, and a quiet second day under the flag)
//
// Scenes (planOf), one sequence each:
//   twigs    a heap of birch on two legs, and the boy sitting in it
//   dress    the lying pole is bound green from both ends, hung with wreaths
//   raise    everybody takes hold; it goes up in two slanting pictures
//   dance    the ring, three frog hops, the grandfather pulled up, back round
//   table    the laid table and a small hand at the strawberries
//   flowers  seven flowers picked without a word
//   rest     Midsummer Day: the flag, a stroll, two hops all alone
// The pole and the flag are one decoration on a wide card ("meadow"); the
// people are a cast on it. Without a card 200 px wide, three of them go hand
// in hand along the bottom of the screen.

const PARTS = { lead: { days: 0 }, after: { days: 0 } };

const MS_PAL = {
  ...PAL, m: "#a5744c", M: "#7d5233", Y: "#f4c63a", Z: "#c99a1e", B: "#93c4ee", C: "#5f93c4", G: "#3f9c5a", H: "#2b7040",
  R: "#c9502a", F: "#e4bf62", W: "#e9e9ee", D: "#c3ccda", T: "#465676", Q: "#5c5248", P: "#ee6c9e", O: "#f08a30",
  V: "#8d62cf", 1: "#2c6b31", 2: "#4a9639", 3: "#8ccb58", 4: "#c99a62", 5: "#8d6437", 6: "#1565a8", 7: "#fecb14",
  8: "#a9bdb4", 9: "#c6d1d3",
};

// ---- people, seen from the front. 25 x 28 art px, the feet on the bottom row.
const CW = 25, CH = 28, CX = 12;
const PEOPLE = {
  girl: { name: "girl", small: true, skin: "s", hair: "a", plaits: true, top: "Y", trim: "Z", skirt: "Y", wreath: 1, rain: "Y", jacket: "Z" },
  boy: { small: true, skin: "s", hair: "b", top: "n", stripe: "u", shorts: "u", wreath: 2, rain: "u", jacket: "T" },
  mother: { skin: "m", hair: "k", long: true, top: "n", trim: "D", skirt: "n", wreath: 1, rain: "D", jacket: "C" },
  aunt: { skin: "s", hair: "R", short: true, top: "G", trim: "H", skirt: "G", rain: "G", jacket: "H" },
  father: { skin: "s", hair: "l", beard: "F", top: "B", trim: "C", legs: "T", rain: "B", jacket: "C" },
  grandpa: { skin: "s", bald: true, stache: true, top: "n", braces: true, legs: "Q", rain: "5", jacket: "Q" },
};
PEOPLE.grandpaHot = { ...PEOPLE.grandpa, hot: true };
// each arm's hand: [out from the shoulder, down from it], or { face: [dx from the middle, rows below the head's top] }
const POSES = {
  w0: { legs: "a", arms: [[2, 5], [1, 6]] }, w1: {}, w2: { legs: "b", arms: [[1, 6], [2, 5]] }, w3: {},
  ring: { arms: [[7, 3], [7, 3]] }, ringA: { legs: "a", arms: [[7, 2], [7, 3]] }, ringB: { legs: "b", arms: [[7, 3], [7, 2]] },
  laugh: { arms: [[6, 2], [6, 2]], mouth: "open", head: "up" },
  squat: { legs: "squat", arms: [[4, 1], [4, 1]] }, air: { legs: "air", arms: [[5, -3], [5, -3]] },
  squatUp: { legs: "squat", arms: [[4, -3], [4, -3]] }, reachL: { arms: [[6, 2], [1, 6]] }, reachR: { arms: [[1, 6], [6, 2]] },
  stick: { arms: [[1, 6], [4, -3]] }, lookUp: { head: "skyR" }, lookUpL: { head: "skyL" }, leaf: { head: "skyR", arms: [[1, 6], [5, -2]] }, rope: { arms: [{ abs: [5, 14] }, { abs: [7, 19] }] }, armsUp: { arms: [[3, -7], [3, -7]] },
  lift: { arms: [[4, -2], [4, -2]] }, bind: { arms: [[-2, 5], [-2, 5]] }, bindB: { arms: [[1, 4], [-3, 5]] }, carry: { arms: [[-1, 3], [-1, 3]] },
  bend: { bend: true }, hush: { arms: [[1, 6], { face: [1, 6] }] }, cover: { arms: [{ face: [-2, 5] }, { face: [2, 5] }], mouth: "none" },
  pointR: { arms: [[1, 6], [7, 0]], head: "right" }, pointL: { arms: [[7, 0], [1, 6]], head: "left" },
  lookL: { head: "left" }, lookR: { head: "right" }, gasp: { mouth: "open", arms: [[3, 3], [3, 3]] },
  holdL: { arms: [[4, 3], [1, 6]] }, holdR: { arms: [[1, 6], [4, 3]] }, sit: { legs: "squat", arms: [[5, -2], [5, -2]], mouth: "open" },
};
// raising the pole: the two hands of one who stands x px from its foot, on the
// shaft as it lies (0) or slants (30, 60); null: out of reach, a rope is held
function gripHands(x, slant) {
  const cols = x >= 10 ? [5, 7] : x > -10 ? [6, 14] : !slant ? [7, 17] : slant === 60 && x >= -30 ? [18, 20] : [6, 18];
  const hands = cols.map((c) => [c, slant ? Math.round(26 + (slant === 30 ? 0.3125 : 0.94) * Math.min(0, x + 2 * c - 24)) : 17]);
  return hands.every((h) => h[1] >= 3) ? hands : null;
}
const GRIP_X = [-84, -68, -66, -48, -46, -28, -26, -8, 10];
for (const slant of [0, 30, 60]) for (const x of GRIP_X) {
  const hands = gripHands(x, slant);
  if (hands) POSES[`h${slant}_${x}`] = { arms: hands.map((abs) => ({ abs })) };
}
// at the table: the hands above the cloth's edge, where they are seen
const TABLE_HANDS = { mDish: [null, [14, 18]], mGirl: [null, [22, 16]], gMother: [[2, 18], null], mAunt: [[5, 16], null], aMother: [null, [19, 12]], gLay: [[6, 22], null], aLay: [null, [17, 16]], gBowl: [[6, 22], [21, 18]], gEat: [null, [19, 17]], bBowl: [null, [15, 20]], bHold: [null, [17, 19]], gpBowl: [[6, 16], null] };
for (const [n, hands] of Object.entries(TABLE_HANDS)) POSES[n] = { arms: hands.map((abs) => (abs ? { abs } : [1, 6])) };
// laying the birch down: the hands on the load's two sides, a row lower each time
const LAY = [14, 15, 16, 17, 18, 19, 20, 21];
for (const r of LAY) POSES[`lay${r}`] = { legs: r >= 18 ? "squat" : "stand", arms: [{ abs: [2, r] }, { abs: [22, r] }] };
const NAMES = Object.keys(POSES);
const F = Object.fromEntries(NAMES.map((n, i) => [n, i]));
const RING_STEPS = F.ring; // ring, ringA, ringB: the dancing walk

// the rows of a pose: where head, shoulders and feet are
function frameOf(who, pose) {
  const p = PEOPLE[who], o = POSES[pose] || {}, small = !!p.small, legs = o.legs || "stand";
  const full = small ? 4 : 6, legH = legs === "squat" ? 2 : legs === "air" ? (small ? 3 : 4) : full;
  const torso = (small ? 5 : 6) - (legs === "squat" ? 1 : 0), head = small ? 6 : 7;
  const foot = CH - 1, hip = foot - legH, sh = hip - torso + 1, bend = o.bend ? (small ? 3 : 5) : 0;
  return { p, o, small, legs, legH, torso, head, foot, hip, sh: sh + bend, top: sh - head + bend, half: small ? 2 : 3, lean: o.bend ? 4 : 0, bend };
}
// the hand of side 0 (left of the picture) or 1: [col, row]
function handAt(who, pose, side) {
  const f = frameOf(who, pose), d = side ? 1 : -1;
  if (f.bend && side) return [CX + 9, f.foot - 2];
  const a = (f.o.arms || [[1, f.small ? 4 : 6], [1, f.small ? 4 : 6]])[side];
  if (a.abs) return a.abs;
  if (a.face) return [CX + a.face[0], f.top + a.face[1] - (f.small ? 1 : 0)];
  const out = f.small ? Math.min(a[0], 7) : a[0], down = f.small ? Math.round(a[1] * 0.75) : a[1];
  return [CX + f.lean + d * (f.half + out), Math.min(f.foot - 1, f.sh + down)];
}
function figure(who, pose, w, bare) {
  const f = frameOf(who, pose), { p, o, small, legs, foot, hip, sh, top, half, lean, bend } = f;
  const g = grid(CW, CH), [P, Hl, V] = pen(g);
  const rain = w.coat === "r", snow = w.coat === "s", wind = w.wind ? 2 : 0, sk = p.skin;
  const coat = rain ? p.rain : snow ? p.jacket : null, body = coat || p.top, hx = CX + lean;
  // legs
  const lcol = p.legs || null, shin = (x, y, last) => P(x, y, last ? (p.hot ? sk : "k") : lcol || sk);
  if (legs === "squat") {
    for (const d of [-1, 1]) {
      // thighs out to the knees, the shins down again: a frog
      Hl(Math.min(CX + d * 2, CX + d * 6), Math.max(CX + d * 2, CX + d * 6), foot - 2, lcol || sk);
      V(CX + d * 6, foot - 2, foot - 1, lcol || sk);
      P(CX + d * 6, foot, p.hot ? sk : "k"); P(CX + d * 5, foot, p.hot ? sk : "k");
    }
  } else if (legs === "air") {
    for (const d of [-1, 1]) for (let i = 0; i <= foot - hip - 1; i++) { shin(CX + d * (2 + i), hip + 1 + i, i === foot - hip - 1); shin(CX + d * (1 + i), hip + 1 + i, i === foot - hip - 1); }
  } else {
    for (const d of [-1, 1]) {
      const apart = (legs === "a" && d < 0) || (legs === "b" && d > 0) ? 1 : 0;
      for (let y = hip + 1; y <= foot; y++) {
        const x = CX + d * ((small ? 1 : 2) + (y > foot - 3 ? apart : 0));
        shin(x, y, y === foot);
        if (!small) shin(x - d, y, y === foot);
      }
      if (p.hot && !bend) P(CX + d * ((small ? 2 : 3) + apart), foot, sk);
    }
  }
  if (p.shorts) for (let y = hip - 1; y <= hip + (legs === "squat" ? 0 : 2); y++) Hl(CX - half, CX + half, y, p.shorts);
  if (p.shorts && legs !== "squat") V(CX, hip + 1, hip + 2, ".");
  // torso
  const rows = hip - sh + 1;
  for (let y = sh; y <= hip; y++) {
    const x = CX + Math.round(lean * (hip - y) / Math.max(1, rows - 1));
    Hl(x - half, x + half, y, p.stripe && !coat && (y - sh) % 2 ? p.stripe : p.braces && coat ? coat : body);
  }
  if (p.braces && !coat) for (let y = sh; y <= hip; y++) { P(hx - 2, y, "d"); P(hx + 2, y, "d"); }
  if (p.legs && !coat) Hl(CX - half, CX + half, hip, p.legs);
  // skirt (or the long rain coat)
  const hem = legs === "squat" ? hip : legs === "air" ? hip + 1 : Math.min(foot - 1, hip + (small ? 2 : 3));
  if (p.skirt || rain) for (let y = hip; y <= hem; y++) {
    const s = y - hip, w2 = half + Math.min(2, Math.floor((s + 1) / 2)), blow = y > hip + 1 ? wind : 0;
    Hl(CX - w2 + blow, CX + w2 + blow, y, coat && rain ? coat : p.skirt);
  }
  if (p.trim && p.skirt && !coat) Hl(CX - half, CX + half, hip, p.trim);
  if (coat) { for (let y = sh + 1; y < hip; y += 2) P(hx, y, "k"); if (snow) Hl(hx - half, hx + half, sh, "g"); }
  // head
  const sky = o.head === "skyR" ? 1 : o.head === "skyL" ? -1 : 0, up = o.head === "up", turn = o.head === "left" ? -1 : o.head === "right" ? 1 : 0;
  const H = f.head, x0 = hx - 3 + turn, x1 = hx + 3 + turn, t = top - (up ? 1 : 0), mid = hx + turn;
  if (p.long || p.plaits) {
    for (let y = t + 2; y <= t + H + 2; y++) {
      const b = y > t + 3 ? wind : 0;
      if (sky) { const bx = sky > 0 ? x0 : x1; P(bx - sky + b, y, p.hair); P(bx + b, y, p.hair); }
      else if (p.plaits) { const c = y % 2 ? p.hair : "b"; P(x0 - 1 + b, y, p.hair); P(x1 + 1 + b, y, c); P(x0 - 2 + b, y, y % 2 ? "." : p.hair); if (y === t + H + 2) { P(x0 - 1 + b, y, "r"); P(x1 + 1 + b, y, "r"); } }
      else { P(x0 - 1 + b, y, p.hair); P(x0 + b, y, p.hair); P(x1 + b, y, p.hair); P(x1 + 1 + b, y, p.hair); }
    }
  }
  const ey = t + (up ? 2 : H === 7 ? 3 : 2) + (bend ? 1 : 0), ex = mid + turn;
  const my = ey + 2;
  if (!sky) {
    for (let y = t; y < t + H; y++) { const e = y === t || y === t + H - 1 ? 1 : 0; Hl(x0 + e, x1 - e, y, sk); }
    if (p.bald) { P(x0, t + 3, "W"); P(x0, t + 4, "W"); P(x1, t + 3, "W"); P(x1, t + 4, "W"); P(mid - 1, t + 1, "n"); }
    else {
      Hl(x0 + 1, x1 - 1, t, p.hair); Hl(x0, x1, t + 1, up ? sk : p.hair);
      if (!up) { P(x0, t + 2, p.hair); P(x1, t + 2, p.hair); P(x0, t + 3, p.hair); P(x1, t + 3, p.hair); }
      else { Hl(x0, x1, t, "."); Hl(x0 + 1, x1 - 1, t, p.hair); P(x0, t + 4, p.hair); P(x1, t + 4, p.hair); P(x0, t + 5, p.hair); P(x1, t + 5, p.hair); }
      if (p.short) { Hl(x0 + 1, x0 + 3, t + 2, p.hair); P(x0 - 1, t + 2, p.hair); P(x1 + 1, t + 2, p.hair); }
    }
    P(ex - 1, ey, "k"); P(ex + 1, ey, "k");
    if (p.beard) { for (let y = my - 1; y <= my + 2; y++) Hl(x0 + (y > my + 1 ? 2 : y > my ? 1 : 0), x1 - (y > my + 1 ? 2 : y > my ? 1 : 0), y, p.beard); Hl(ex - 1, ex + 1, my - 1, sk); }
    const mouth = pose === "hush" ? "none" : o.mouth || "smile";
    if (mouth === "open") { P(ex, my, "d"); P(ex, my + 1, "d"); }
    else if (mouth !== "none") P(ex, my, "d");
    if (p.stache) { Hl(ex - 2, ex + 2, my - 1, "W"); P(ex - 3, my, "W"); P(ex + 3, my, "W"); }
  } else {
    // the head thrown back, seen from the side: the face to the sky, the chin up
    const col = (k) => (sky > 0 ? x0 + k : x1 - k);
    const rows = [[1, 4], [0, 5], [0, 6], [0, 5], [0, 5], [1, 4], [2, 4]].filter((r, j) => H === 7 || j !== 5);
    rows.forEach(([from, to], j) => { for (let k = from; k <= to; k++) P(col(k), t + j, !p.bald && (k <= 1 || (k === 2 && (j === 0 || j >= 4))) ? p.hair : sk); });
    if (p.bald) { P(col(0), t + 3, "W"); P(col(0), t + 4, "W"); P(col(1), t + 4, "W"); }
    P(col(4), t + 1, "k"); P(col(5), t + 3, "d");
    if (p.beard) for (let k = 3; k <= 6; k++) { P(col(k), t + 4, p.beard); if (k < 6) P(col(k), t + 5, p.beard); }
    if (p.stache) { P(col(5), t + 2, "W"); P(col(6), t + 2, "W"); P(col(3), t + 3, "W"); }
  }
  // hood, hair's snow, kerchief, wreath
  if (rain) {
    Hl(x0, x1, t - 1, coat); Hl(x0 - 1, x1 + 1, t, coat); Hl(x0 - 1, x1 + 1, t + 1, coat);
    for (let y = t + 2; y <= t + H - 1; y++) {
      if (sky <= 0) { P(x1, y, coat); P(x1 + 1, y, coat); }
      if (sky >= 0) { P(x0 - 1, y, coat); P(x0, y, coat); }
    }
  }
  if (p.hot) { Hl(x0, x1, t, "n"); Hl(x0 + 1, x1 - 1, t + 1, "D"); for (const x of [x0 - 1, x1 + 1]) { P(x, t - 1, "n"); P(x, t, "D"); } }
  if (p.wreath) {
    const big = p.wreath === 2, a = x0 - (big ? 2 : 0), b = x1 + (big ? 2 : 0), y = t + (big ? 1 : 0), blow = (w.wind ? 1 : 0) - sky;
    for (let x = a; x <= b; x++) {
      const tilt = big && x > mid + 1 ? 1 : 0;
      P(x + blow, y + tilt, "2e1"[(x + 9) % 3] === "e" ? "e" : "2");
      P(x + blow, y - 1 + tilt, ".n.P.y.n.P.y.n."[x - a] === "." ? "2" : ".n.P.y.n.P.y.n."[x - a]);
    }
    if (big) { P(a, y + 1, "2"); P(b, y + 2, "2"); P(a + 2, y - 2, "P"); P(b - 2, y - 1, "y"); }
  }
  if (snow) { Hl(x0 + 1, x1 - 1, t - 2, "g"); Hl(x0 + 1, x1 - 1, t - 1, "n"); Hl(x0, x1, t, "n"); P(hx - half - 1, sh, "n"); P(hx - half, sh, "n"); P(hx + half, sh, "n"); P(hx + half + 1, sh, "n"); }
  // arms and hands
  const sleeve = coat || (p.braces || p.top === "n" ? "D" : p.top);
  for (const side of [0, 1]) {
    if (bare || ((o.arms || [])[side] && o.arms[side].face)) continue; // drawn below, up to the mouth
    const d = side ? 1 : -1, sx = hx + d * half, sy = sh + 1, [ax, ay] = handAt(who, pose, side);
    const n = Math.max(Math.abs(ax - sx), Math.abs(ay - sy), 1);
    for (let i = 0; i <= n; i++) {
      const x = Math.round(sx + ((ax - sx) * i) / n), y = Math.round(sy + ((ay - sy) * i) / n), c = i < (coat ? n : 3) ? sleeve : sk;
      P(x, y, c);
      if (i < n && Math.abs(ax - sx) < Math.abs(ay - sy)) P(x + d, y, c);
      else if (i < n) P(x, y + 1, c);
    }
    const hand = w.mitts ? "r" : sk;
    P(ax, ay, hand); P(ax - d, ay, hand); P(ax, ay + 1, hand);
    if (w.mitts) P(ax - d, ay + 1, hand);
  }
  // a finger laid on the lips; both hands over the mouth
  const shade = p.skin === "s" ? "4" : "M";
  const limb = (pts, c) => {
    for (let k = 1; k < pts.length; k++) {
      const [x, y] = pts[k - 1], [u, v] = pts[k], n = Math.max(Math.abs(u - x), Math.abs(v - y), 1);
      for (let i = 0; i <= n; i++) { const a = Math.round(x + ((u - x) * i) / n), b = Math.round(y + ((v - y) * i) / n); P(a, b, c); P(a, b + 1, c); }
    }
  };
  if (pose === "hush") {
    // one thin finger upright across the mouth, its edges dark; the small fist under the chin
    limb([[hx + half, sh + 1], [hx + half + 3, sh + 2], [mid + 3, my + 3]], sleeve);
    for (let x = mid - 2; x <= mid + 2; x++) { P(x, my, sk); P(x, my + 1, sk); }
    for (let y = my; y <= my + 1; y++) { P(mid - 1, y, "5"); P(mid + 1, y, "5"); }
    P(mid, my - 1, sk); P(mid, my, sk); P(mid, my + 1, sk);
    // the fist's top edge runs on from the finger's: one hand, one outline
    for (let x = mid - 2; x <= mid + 3; x++) { P(x, my + 2, x === mid ? sk : "5"); P(x, my + 3, x < mid - 1 || x > mid + 2 ? "5" : sk); P(x, my + 4, "5"); }
  }
  if (pose === "cover") {
    // two hands side by side over the mouth, each edged dark
    for (const d of [-1, 1]) {
      limb([[hx + d * half, sh + 1], [hx + d * (half + 3), sh + 2], [mid + d * 3, my + 3]], sleeve);
      for (let i = 1; i <= 2; i++) { P(mid + d * i, my, sk); P(mid + d * i, my + 1, sk); P(mid + d * i, my + 2, shade); }
      P(mid + d * 3, my, shade); P(mid + d * 3, my + 1, sk); P(mid + d * 3, my + 2, shade);
    }
    for (let y = my - 1; y <= my + 2; y++) P(mid, y, shade);
  }
  return out(g);
}

// ---- the pole: a shaft wound with leaves, a crossbar near the top, a wreath
// at each end. L art px long; the foot stands at column poleFoot(L) on the
// bottom row. Poses: lying on two trestles (bare, green from both ends in four
// steps, one wreath, two, the daisy), two slants, upright, swinging.
const POLE_POSES = ["bare", "g1", "g2", "g3", "g4", "w1", "w2", "daisy", "s30", "s60", "up", "swingL", "swingR"];
const PF = Object.fromEntries(POLE_POSES.map((n, i) => [n, i]));
const poleWidth = (L) => L + 40;
const poleFoot = (L) => L + 19;
const TRESTLE = 11; // art px from the ground to a lying pole
function poleRows(L, pose, o = {}) {
  const k = PF[pose], lying = k <= PF.daisy, W = poleWidth(L), H = L + 6, g = grid(W, H), [P, Hl] = pen(g);
  const fx = poleFoot(L), gy = H - 1;
  const deg = lying ? 0 : k === PF.s30 ? 32 : k === PF.s60 ? 62 : 90, rad = (deg * Math.PI) / 180;
  const ux = -Math.cos(rad), uy = -Math.sin(rad), base = lying ? gy - TRESTLE : gy - (deg < 90 ? 2 : 0);
  const at = (t, off) => [Math.round(fx + ux * t - uy * off), Math.round(base + uy * t + ux * off)];
  const green = lying ? Math.min(4, k) : 4;
  if (lying) for (const t of [9, L - 14]) {
    const [x] = at(t, 0);
    Hl(x - 4, x + 4, base + 3, "5");
    for (let y = base + 4; y <= gy; y++) { const s = 2 + Math.round(((y - base - 4) * 3) / TRESTLE); P(x - s, y, "4"); P(x + s, y, "5"); }
  }
  const leafy = (x, y, i) => P(x, y, "1223"[((i % 4) + 4) % 4]);
  for (let t = 0; t <= L; t++) {
    const on = (green >= 4) || t < (green * L) / 8 || t > L - (green * L) / 8;
    for (let off = -2; off <= 2; off += 1) {
      const [x, y] = at(t, off);
      if (on) { if (Math.abs(off) < 2 || (t + off) % 3 === 0) leafy(x, y, t * 3 + off * 5 + (t >> 2)); }
      else if (Math.abs(off) < 2) P(x, y, off > 0 ? "5" : "4");
    }
  }
  // the crossbar
  const hb = lying ? 4 : Math.max(9, Math.round(L * 0.23)), tb = L - (lying ? 7 : 8), barGreen = green >= 1;
  for (let off = -hb; off <= hb; off++) for (let s = -1; s <= 1; s++) {
    const [x, y] = at(tb + s, off);
    if (barGreen) leafy(x, y, off * 3 + s * 2 + (off >> 2));
    else if (s < 1) P(x, y, s ? "5" : "4");
  }
  if (green >= 4) for (const [t, off] of [[L + 1, 0], [L + 2, 0], [L + 1, -1], [L, 2], [L, -2]]) { const [x, y] = at(t, off); P(x, y, "3"); }
  // the wreaths
  const r = lying || L < 40 ? 3 : 4, n = k === PF.w1 ? 1 : k >= PF.w2 ? 2 : 0;
  const swing = k === PF.swingL ? -3 : k === PF.swingR ? 3 : o.wind && !lying ? 3 : 0;
  [-1, 1].slice(0, n).forEach((s) => {
    const [ex, ey] = at(tb, s * hb);
    let cx, cy;
    if (lying) { cx = ex; cy = ey - s * (r + 1); }
    else {
      cx = ex + swing; cy = ey + r + 3;
      for (let i = 1; i <= 3; i++) P(ex + Math.round((swing * i) / 4), ey + i, "1");
    }
    for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) {
      const d = Math.hypot(x, y);
      if (d > r + 0.4 || d < r - 1.6) continue;
      const a = Math.round(((Math.atan2(y, x) + Math.PI) * 8) / Math.PI) % 16;
      P(cx + x, cy + y, d > r - 0.8 && a % 4 === 1 ? "nyP"[(a >> 2) % 3] : "123"[(x + y + 16) % 3]);
    }
    if (o.snow) { Hl(cx - 2, cx + 2, cy - r, "n"); Hl(cx - 1, cx + 1, cy - r - 1, "g"); }
  });
  if (o.snow) for (let off = -hb; off <= hb; off++) {
    const [x, y] = lying ? at(off + L / 2, 0) : at(tb + 1, off);
    P(x, y - (lying ? 2 : 0), "n"); P(x, y - (lying ? 3 : 1), "g");
  }
  if (k >= PF.daisy) {
    const [x, y] = at(8, 0), dx = lying ? -1 : 2, dy = 0;
    for (const [a, b] of [[0, -2], [0, 2], [-2, 0], [2, 0], [-1, -1], [1, 1], [-1, 1], [1, -1], [0, -1], [0, 1], [-1, 0], [1, 0]]) P(x + dx + a, y + dy + b, "n");
    P(x + dx, y + dy, "7"); P(x + dx - 1, y + dy, "7");
  }
  // in the fog the top is pale: grey-green at the crossbar, paler above it
  const rows = o.fog ? out(g).map((row, y) => (y > H * 0.55 ? row : row.replace(/[^.]/g, y < H * 0.3 ? "9" : "8"))) : out(g);
  return rows;
}

// ---- things
function flagRows(L, f) {
  const W = 24, H = L, g = grid(W, H), [P, , V] = pen(g);
  V(1, 1, H - 1, "n"); V(2, 1, H - 1, "D"); P(1, 0, "7"); P(2, 0, "7");
  if (f === 4) { // wet and limp
    for (let y = 2; y < 19; y++) for (let x = 3; x < 9 - (y > 14 ? y - 14 : 0); x++) P(x, y, x === 5 || (y >= 9 && y <= 10) ? "7" : "6");
    return out(g);
  }
  for (let x = 0; x < 18; x++) {
    const w = f < 2 ? Math.round(Math.sin((x + f * 4) / 3) * 1.2) + Math.floor(x / 7) : f === 3 && x > 9 ? 1 : 0;
    for (let y = 0; y < 12; y++) P(3 + x, 2 + y + w, (x >= 5 && x <= 7) || y === 5 || y === 6 ? "7" : "6");
  }
  return out(g);
}
const grassRows = () => {
  const g = grid(40, 4), [P, Hl] = pen(g);
  Hl(0, 39, 3, "1");
  for (let x = 0; x < 40; x++) { P(x, 2, x % 3 ? "2" : "1"); if ((x * 7) % 5 < 2) P(x, 1, "2"); if ((x * 11) % 13 === 1) P(x, 0, "3"); }
  return g.map((r) => r.join(""));
};
// a low rise of meadow behind the pole: the back row of the ring stands on it
const moundRows = () => {
  const W = 92, H = 7, g = grid(W, H), [P] = pen(g);
  for (let x = 0; x < W; x++) {
    const d = Math.abs(x - (W - 1) / 2), h = d <= 35 ? H : Math.max(1, Math.round((H * (W / 2 - d)) / 11));
    for (let y = H - h; y < H; y++) P(x, y, y === H - h ? (x % 4 === 1 ? "3" : "2") : (x * 5 + y * 3) % 13 === 0 ? "1" : "2");
    if (h === H && x % 7 === 3) P(x, 2, "3");
  }
  return g.map((r) => r.join(""));
};
// the table: 46 art px, hip high; with the canopy on four posts for the rain
function tableRows(canopy) {
  const W = 50, H = 40, g = grid(W, H), [P, Hl, V] = pen(g), top = H - 11;
  if (canopy) {
    for (const x of [1, 6, 43, 48]) V(x, 6, H - 1, x === 6 || x === 43 ? "D" : "5");
    for (let y = 1; y < 6; y++) Hl(Math.max(0, 6 - y * 2), Math.min(W - 1, 43 + y * 2), y, y === 5 ? "D" : "n");
    for (let x = 1; x < W; x += 4) Hl(x, x + 1, 6, "n");
  }
  for (const x of [4, 44]) V(x, top + 2, H - 1, "5"), V(x + 1, top + 2, H - 1, "4");
  Hl(2, 47, top, "n");
  for (let y = top + 1; y < top + 9; y++) Hl(2, 47, y, y === top + 8 ? "D" : "n");
  for (let x = 4; x < 47; x += 6) V(x, top + 4, top + 7, "D");
  // the dish of new potatoes, two bowls, small glasses
  Hl(7, 16, top - 1, "u"); for (const x of [8, 11, 14]) { Hl(x, x + 1, top - 2, "F"); P(x, top - 3, "F"); } P(9, top - 3, "3"); P(13, top - 3, "e");
  for (const x of [19, 28]) { Hl(x, x + 3, top - 1, "B"); Hl(x - 1, x + 4, top - 2, "B"); Hl(x, x + 3, top - 3, x === 19 ? "n" : "3"); }
  for (const x of [25, 34, 45]) { V(x, top - 3, top - 1, "g"); V(x + 1, top - 3, top - 1, "v"); }
  return out(g);
}
const BOWL = ["..r.rr.r...", ".rrrrrrrrr.", "nnnnnnnnnnn", ".nnnnnnnnn.", "..DDDDDDD.."];
const HAND = [".s.s.", "sssss", "sssss", ".sss.", ".nnn.", ".uuu.", ".nnn.", ".uuu."];
const BERRY = [".ee.", "rrrr", "rrrr", ".rr."];
const SPUD = [".FF.", "FFFF", ".FF."];
const BLOOMS = ["P", "7", "n", "V", "r", "B", "O"];
const bloom = (c) => [`.${c}.${c}.`, `${c}${c}y${c}${c}`, `.${c}${c}${c}.`, "..2..", "3.2..", ".32.3", "..23.", "..2.."].map((r) => r.replace(/y/g, c === "7" ? "O" : "7"));
// the bunch in her hand: one more head with each flower
const bunch = (n) => {
  const g = grid(11, 11), [P, , V] = pen(g);
  const spots = [[5, 2], [2, 3], [8, 3], [3, 1], [7, 1], [1, 5], [9, 5]];
  for (let i = 0; i < n; i++) { const [x, y] = spots[i]; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1]]) P(x + a, y + b, BLOOMS[i]); }
  V(5, 5, 10, "2"); V(4, 7, 10, "1"); P(6, 6, "2");
  return out(g);
};
// an armful of birch, and the load that leaves a man only his beard and legs
function leaves(w, h, keep) {
  const g = grid(w, h), [P] = pen(g), rx = w / 2 - 2, ry = h / 2 - 2;
  const set = (x, y, c) => { if (!keep || !keep(x, y)) P(x, y, c); };
  // a dark middle, then leaves lying every way over it, and twig ends sticking out
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (((x - (w - 1) / 2) / rx) ** 2 + ((y - (h - 1) / 2) / ry) ** 2 <= 0.85) set(x, y, "1");
  let k = 7;
  const next = (n) => (k = (k * 75 + 74) % 65537) % n;
  for (let i = 0; i < (w * h) / 4; i++) {
    const a = next(628) / 100, d = Math.sqrt(next(100) / 100), x = Math.round((w - 1) / 2 + Math.cos(a) * d * rx), y = Math.round((h - 1) / 2 + Math.sin(a) * d * ry);
    const c = "2323"[next(4)], way = next(2) ? 1 : -1;
    set(x, y, c); set(x + way, y - 1, c); set(x + way, y, c); set(x - way, y + 1, "1");
  }
  for (let i = 0; i < 9; i++) {
    const a = (i * 2 * Math.PI) / 9 + 0.4;
    for (const d of [0.95, 1.1, 1.22]) set(Math.round((w - 1) / 2 + Math.cos(a) * d * rx), Math.round((h - 1) / 2 + Math.sin(a) * d * ry), d > 1.2 ? "3" : "5");
  }
  return out(g);
}
const ARMFUL = leaves(12, 8);
const WREATH = [["..n22P..", ".21..12.", "y2....2y", "12....21", ".21..12.", "..P22n.."]];
const LEAF = [["..33", ".332", "332.", "1..."]];
const NOTE = [["..kk", "..k.", "..k.", "kkk.", "kk.."]];
// a breath in the frost, beside the mouth: white with a blue-grey edge
const BREATH = [[".DDD.", "DnnnD", ".DDD."]];
// the load on the father: from over his head to his hips, open at the beard
const HEAP = () => leaves(25, 24, (x, y) => x >= 8 && x <= 16 && y >= 14 && y <= 18 && !((x === 8 || x === 16) && (y === 14 || y === 18)));
// the same load whole, once his face is down behind it
const LOAD = () => leaves(25, 24);
const PILE = leaves(30, 13);

// ---- the sheets
const sheetOf = (key) => {
  const w = { coat: key[0], mitts: key[1] === "m", wind: key[2] === "w" };
  return Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, { get frames() { return NAMES.map((n) => figure(who, n, w)); }, pal: MS_PAL }]));
};
const LOOK_KEYS = ["d", "r", "s"].flatMap((c) => ["-", "m"].flatMap((m) => ["-", "w"].map((v) => c + m + v)));
const CAST_ART = Object.fromEntries(LOOK_KEYS.map((k) => [k, sheetOf(k)]));
const CAST = Object.fromEntries(LOOK_KEYS.map((k) => [k, lazyArt(CAST_ART[k])]));
// the two arms alone, drawn over the load they carry
const armsOf = (who, w) => LAY.map((r) => {
  const all = figure(who, `lay${r}`, w), none = figure(who, `lay${r}`, w, true);
  return all.map((row, y) => [...row].map((c, x) => (c === none[y][x] ? "." : c)).join(""));
});
const ARMS = lazyArt(Object.fromEntries(LOOK_KEYS.flatMap((k) => ["father", "grandpa"].map((who) => [k + who, { get frames() { return armsOf(who, { coat: k[0], mitts: k[1] === "m", wind: k[2] === "w" }); }, pal: MS_PAL }]))));
const LENGTHS = [57, 50, 42, 32]; // the pole, art px
const poleKey = (L, snow, wind) => `p${L}${snow ? "s" : ""}${wind ? "w" : ""}`;
const POLE_ART = Object.fromEntries(LENGTHS.flatMap((L) => [0, 1, 2, 3].map((v) => [poleKey(L, v & 1, v & 2), { get frames() { return POLE_POSES.map((p) => poleRows(L, p, { snow: !!(v & 1), wind: !!(v & 2) })); }, pal: MS_PAL }])));
const POLES = lazyArt(POLE_ART);
const FOG_ART = Object.fromEntries(LENGTHS.map((L) => [poleKey(L, 0, 0), { get frames() { return POLE_POSES.map((p) => poleRows(L, p, { fog: true })); }, pal: MS_PAL }]));
const FOG_POLES = lazyArt(FOG_ART);
const poleSheet = (d) => (d.fog ? FOG_POLES() : POLES())[d.key];
const one = (rows, extra) => ({ frames: Array.isArray(rows[0]) ? rows : [rows], pal: MS_PAL, ...extra });
const ART = {
  ...CAST_ART["d--"],
  flag: { get frames() { return [0, 1, 2, 3, 4].map((f) => flagRows(42, f)); }, pal: MS_PAL },
  flagShort: { get frames() { return [0, 1, 2, 3, 4].map((f) => flagRows(32, f)); }, pal: MS_PAL },
  grass: one(grassRows(), { ring: false }),
  mound: one(moundRows(), { ring: false }),
  drop: one([".C.", "CBC", "CBC", ".C."], { ring: false }),
  table: { get frames() { return [tableRows(false), tableRows(true)]; }, pal: MS_PAL },
  bowl: one(BOWL),
  hand: one(HAND),
  berry: one(BERRY),
  spud: one(SPUD),
  blooms: one(BLOOMS.map(bloom)),
  fist: { frames: [["sss", "sss", "444"], ["mmm", "mmm", "MMM"], ["rrr", "rrr", "444"]], pal: MS_PAL },
  daisy: one(["..n..", ".nnn.", "nn7nn", ".nnn.", "..n.."], { ring: false }),
  bunch: one([1, 2, 3, 4, 5, 6, 7].map(bunch)),
  armful: one(ARMFUL),
  heap: { get frames() { return [HEAP()]; }, pal: MS_PAL },
  load: { get frames() { return [LOAD()]; }, pal: MS_PAL },
  pile: one(PILE),
  wreath: one(WREATH),
  leaf: one(LEAF),
  note: one(NOTE, { ring: false }),
  breath: one(BREATH, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// the scenes of one part of the day, in their order, and whether they take turns
function sceneOf(ctx) {
  const c = cell(ctx), lastLight = ctx.phase === ctx.lastPhase && ctx.phase !== "night";
  if (ctx.dayIndex) return c === 0 ? ["flowers"] : ["rest"];
  if (c <= 1) return ["twigs"];
  if (c === 2) return ["dress", "raise", "dance"];
  if (c === 3) return lastLight ? ["table", "dance", "flowers"] : ["table", "dance"];
  if (c === 4) return lastLight ? ["dance", "flowers"] : ["dance"];
  return ["flowers"];
}
// which of them the n-th sequence (from 0) of that part of the day plays
const nthScene = (list, n) => (list[0] === "dress" ? list[Math.min(n, 2)] : list[n % list.length]);
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx), slot = `${ctx.dayIndex || 0}-${cell(ctx)}`, n = st[slot] || 0;
  const scene = nthScene(list, n), wind = windOf(ctx), family = ctx.family;
  const rain = family === "rain" || family === "storm", snow = family === "snow", freezing = ctx.band === "freezing";
  const hot = ctx.temperature >= 25, c = cell(ctx), eve = !ctx.dayIndex;
  // the pole as it stands when the scene opens
  const lying = eve && (c <= 1 || (c === 2 && !st.raised));
  const pole = !lying ? "up" : scene === "raise" ? "daisy" : scene === "dance" ? "up" : "bare";
  return {
    scene, slot, n, rain, snow, wind, hot, freezing,
    storm: family === "storm", fog: family === "fog",
    pole, flag: !eve, dark: c === 0 || c === 5,
    look: `${rain ? "r" : snow ? "s" : "d"}${freezing ? "m" : "-"}${wind >= 2 ? "w" : "-"}`,
  };
}
// the card for the meadow: how long a pole it has room for (art px)
const lengthFor = (room, width) => LENGTHS.find((L) => L * 2 + 12 <= room && (width >= 260 || L <= 42)) || LENGTHS[3];
// where the i-th of n dancers is at u (turns of the ring): { x from the pole, y (up is less), back }
function ringAt(u, n, S) {
  const v = ((u % 1) + 1) % 1, half = (n * S) / 2, back = v >= 0.5;
  const x = back ? half / 2 - (v - 0.5) * 2 * half : -half / 2 + v * 2 * half;
  return { x, y: -4.5 * (1 - Math.max(-1, Math.min(1, 3 * Math.sin(2 * Math.PI * v)))), back };
}
const RING6 = ["father", "grandpa", "aunt", "boy", "mother", "girl"], RING4 = ["mother", "grandpa", "girl", "boy"];

// ---- the meadow: the pole, the flag and the grass, on one card
const legOf = (c) => ({ c, x0: c.l + 14, x1: c.r - 14, y: c.top - (c.cap ? 2 : 0) });
function meadowParts(box) {
  const d = box.data, sp = poleSheet(d), S = sprites(), w = box.w, cx = d.cx - box.x;
  let grass = "";
  for (let x = 0; x < w; x += S.grass.w) grass += `<div style="position:absolute;left:${x}px;top:${box.h - S.grass.h + 1}px;width:${Math.min(S.grass.w, w - x)}px;height:${S.grass.h}px;overflow:hidden">${imgHtml(S.grass, 0, 0)}</div>`;
  const at = (sp2, x, y) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${sp2.w}px;height:${sp2.h}px;overflow:hidden">${imgHtml(sp2, 0, 0)}</div>`;
  grass += at(S.mound, cx - S.mound.w / 2, box.h - S.mound.h + 1);
  // rain stands in puddles on the meadow
  if (d.wet) for (const [dx, pw] of [[-88, 26], [-30, 20], [34, 30], [86, 18]]) grass += `<div data-ms="puddle" style="position:absolute;left:${cx + dx}px;top:${box.h - 5}px;width:${pw}px;height:4px;border-radius:50%;background:#8cc4f4;border:1px solid #47739f"></div>`;
  const px = cx - (poleFoot(d.L) + 1) * 2 - 1, py = box.h - sp.h + 2;
  let html = grass + frameHtml(sp, d.f, px, py, { attrs: `data-ms="pole"` });
  if (d.flag) {
    const fl = d.L < 42 ? S.flagShort : S.flag;
    html += frameHtml(fl, d.wind === 0 ? 4 : d.wind >= 2 ? 2 : 0, cx + d.flagAt, box.h - fl.h + 2, { attrs: `data-ms="flag"` });
  }
  return html;
}
function meadowDraw(run, box) {
  box.el.innerHTML = meadowParts(box);
  box.el.style.filter = box.data.dark ? "brightness(.66)" : "";
  const img = box.el.querySelector('[data-ms="flag"] img');
  if (img && box.data.wind) run.loop(img, sprites()[box.data.L < 42 ? "flagShort" : "flag"].w, box.data.wind >= 2 ? 500 : 1600, 2, box.data.wind >= 2 ? 2 : 0);
}
// makes the meadow (or brings the one that stands up to date) → decoration
function meadow(run, card, P) {
  const st = run.ms, width = card.width, L = lengthFor(card.room, width);
  const flagAt = Math.min(110, Math.round(width / 2) - 50);
  const data = { L, key: poleKey(L, P.snow && !P.fog, !P.fog && P.wind >= 2), f: PF[P.pole], flag: P.flag, wind: P.wind, fog: P.fog, dark: P.dark, wet: P.rain, flagAt, cx: Math.round((card.l + card.r) / 2) };
  let d = st.d;
  if (d && (d.dead || st.on !== card.el || !firstBox(d))) { DECOR.retire(d); d = null; }
  if (!d) {
    st.on = card.el;
    d = st.d = run.decorate({
      id: "meadow", zone: "top", h: L * 2 + 12, inset: 0, sink: 2,
      pick: (cards) => cards.filter((c) => c.el === card.el),
      data, draw: (box) => meadowDraw(run, box), grow: fadeIn, leave: fadeOut,
    });
  } else if (Object.keys(data).some((k) => d.data[k] !== data[k])) {
    Object.assign(d.data, data);
    DECOR.redraw(d);
  }
  return d;
}

// ---- the cast
// a layer in front of the dancers, who stand above the stage's own order
const FRONT = new WeakMap();
function front(run) {
  let layer = FRONT.get(run.stage);
  if (!layer || !layer.isConnected) {
    layer = run.stage.appendChild(document.createElement("div"));
    layer.style.cssText = "position:absolute;left:0;top:0;z-index:12;pointer-events:none";
    FRONT.set(run.stage, layer);
  }
  return layer;
}
// drops fly up and out to both sides of two feet that land
function splash(X, x, y) {
  for (const s of [-1, 1]) for (const [dx, up] of [[20, 16], [30, 7]]) {
    const el = frameEl(X.S.drop, 0, x + s * 16 - X.S.drop.w / 2, y - X.S.drop.h, { attrs: `data-ms="drop"` });
    el.style.zIndex = "5";
    X.extra.push(el);
    front(X.run).appendChild(el);
    const to = (u, v, o) => ({ transform: `translate(${Math.round(s * u)}px,${-v}px)`, opacity: o });
    X.C.move(el, [to(0, 2, 1), to(dx / 2, up, 1), to(dx, 0, 0)], 600, "linear").then(() => el.remove());
  }
}
const allOf = async (list) => (await Promise.all(list)).every(Boolean);
function actorOf(X, who, o = {}) {
  const { run, C, look, P } = X, key = who === "grandpa" && P.hot ? "grandpaHot" : who, sheet = CAST[P.look]()[key];
  const a = C.actor(sheet, who, {
    speed: 60, cycle: 520, ...o,
    dress: (el) => {
      el.dataset.msWho = who;
      el.dataset.msLook = P.look;
      if (P.hot && who === "grandpa") el.dataset.msHot = "";
      LOOKS.dress(run, el, look, { umbrella: null, sweat: false, mouth: [2, PEOPLE[who].small ? 40 : 34] });
    },
  });
  a.who = who;
  a.key = key;
  return a;
}
function pose(X, a, name) {
  X.C.pose(a, F[name], 1);
  a.el.dataset.msPose = name;
}
const dancing = (X, a) => { a.el.dataset.msPose = "ring"; X.C.cycle(a, RING_STEPS, 3, 500, 1); };
const hand = (a, name, side) => { const [x, y] = handAt(a.key, name, side); return { x: (x + 1) * 2 + 1, y: (y + 1) * 2 + 1 }; };
const handPoint = (a, name, side) => { const h = hand(a, name, side); return { x: a.x - a.w / 2 + h.x, y: a.y - a.h + 2 + h.y }; };
// a thing held: pinned on the actor, its middle (or o.foot) at the hand of that pose
function hold(X, a, sp, name, side, look, o = {}) {
  const h = hand(a, name, side);
  const el = wearFrame(a.el, sp, h.x - sp.w / 2 + (o.dx || 0), h.y - sp.h / 2 + (o.dy || 0), look, o.f || 0);
  X.run.fx(el, [{}, {}], 1);
  return el;
}
// fades in standing at (x, y)
function fadeUp(X, a, x, y, name = "w1", ms = 450) {
  const { C } = X;
  C.place(a, x, y, 1);
  pose(X, a, name);
  return C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], ms);
}
function go(X, a, x, speed = a.speed, y = a.y) {
  const { C } = X;
  if (y === a.y) return C.walk(a, null, x, speed);
  const x0 = a.x, y0 = a.y, ms = (Math.hypot(x - x0, y - y0) / speed) * 1000;
  C.pose(a, -1, 1);
  a.x = x;
  a.y = y;
  return C.move(a.el, [C.at(a, x0, y0), C.at(a, x, y)], ms);
}
// comes in at the card's end (from: -1 left, 1 right) and walks to x
async function enter(X, a, from, x, o = {}) {
  if (o.wait && !(await X.C.wait(o.wait))) return false;
  if (!(await fadeUp(X, a, from < 0 ? X.leg.x0 : X.leg.x1, X.y, "w1", o.ms || 450))) return false;
  if (!(await go(X, a, x, o.speed || a.speed, o.y != null ? o.y : X.y))) return false;
  pose(X, a, o.pose || "w1");
  return true;
}
// walks to the card's end (to: -1 or 1) and fades there
async function walkOff(X, a, to, o = {}) {
  if (o.wait && !(await X.C.wait(o.wait))) return false;
  if (!(await go(X, a, to < 0 ? X.leg.x0 : X.leg.x1, o.speed || a.speed, X.y))) return false;
  const ok = await X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 400);
  if (ok) a.el.remove();
  return ok;
}
const z = (a, v) => { a.el.style.zIndex = String(v); return a; };
function thing(X, sp, f, x, y, attrs, zi) {
  const el = frameEl(sp, f, x, y, { attrs });
  if (zi != null) el.style.zIndex = String(zi);
  X.extra.push(el);
  X.run.stage.appendChild(el);
  X.C.move(el, [{ opacity: 0 }, { opacity: 1 }], 220);
  return el;
}
const fadeDrop = (X, el, ms = 300) => X.C.move(el, [{ opacity: 1 }, { opacity: 0 }], ms).then((ok) => { el.remove(); return ok; });

// the pole again, over those who stand behind it
function poleOver(X, zi = 2) {
  const box = firstBox(X.d), d = X.d.data, sp = poleSheet(d);
  const x = box.x + d.cx - box.x - (poleFoot(d.L) + 1) * 2 - 1, y = box.y + box.h - sp.h + 2;
  let el = null;
  const make = (f) => {
    const old = el;
    el = frameEl(sp, f, x, y, { attrs: `data-ms="pole-over"` });
    el.style.zIndex = String(zi);
    if (d.dark) el.style.filter = "brightness(.66)";
    X.extra.push(el);
    X.run.stage.appendChild(el);
    if (!old) return void X.C.move(el, [{ opacity: 0 }, { opacity: 1 }], 250);
    X.C.move(el, [{ opacity: 0 }, { opacity: 1 }], 220);
    X.C.move(old, [{ opacity: 1 }, { opacity: 0 }], 220).then(() => old.remove());
  };
  make(d.f);
  return {
    set(name) { if (!X.d || X.d.dead) return Promise.resolve(true); make(PF[name]); return fadeFrame(X.run, X.d, PF[name], 220); },
    off() { if (el) fadeDrop(X, el, 300); },
  };
}

// ---- twigs: a load of birch on two legs
async function twigs(X) {
  const { C, S, run } = X, father = z(actorOf(X, X.narrow ? "grandpa" : "father", { speed: 34 }), 2), spot = X.cx + 34;
  const heap = run.wear(father.el, S.heap, (father.w - S.heap.w) / 2, father.h - 14 - S.heap.h, "heap");
  await $(enter(X, father, 1, spot, { pose: "carry" }));
  await $(C.wait(900));
  const hx = spot, pileY = X.y - S.pile.h + 2;
  const boy = z(actorOf(X, "boy"), 3);
  C.place(boy, hx, X.y);
  boy.el.style.opacity = "0";
  pose(X, boy, "sit");
  // he lays them down: the load is in both his arms all the way to the ground
  const put = (sp, x, y, zi, attrs) => {
    const el = frameEl(sp, 0, x, y, { attrs });
    el.style.zIndex = String(zi);
    X.extra.push(el);
    X.run.stage.appendChild(el);
    return el;
  };
  const top = father.y - 12 - S.load.h, armSheet = ARMS()[X.P.look + father.who];
  const load = put(S.load, spot - S.load.w / 2, top, 4, `data-ms="load"`);
  const arms = put(armSheet, spot - father.w / 2, father.y - father.h + 2, 5, `data-ms="arms"`);
  heap.style.visibility = "hidden";
  for (const [i, r] of LAY.entries()) {
    pose(X, father, `lay${r}`);
    setFrame(arms, armSheet, i);
    load.style.top = `${Math.round(top + 2 * (r - LAY[0]))}px`;
    await $(C.wait(i ? 170 : 500));
  }
  await $(C.wait(300));
  const pile = thing(X, S.pile, 0, hx - S.pile.w / 2, pileY, `data-ms="pile"`, 4);
  fadeDrop(X, load, 300);
  await $(C.wait(300));
  arms.remove();
  pose(X, father, "w1");
  await $(go(X, father, spot + 36, 34));
  pose(X, father, "w1");
  await $(C.wait(300));
  // and there is the boy, sitting among them
  await $(C.move(boy.el, [{ ...C.at(boy, hx, X.y), opacity: 1 }, { ...C.at(boy, hx, X.y - 19), opacity: 1 }], 900, "ease-out"));
  boy.y = X.y - 19;
  await $(C.wait(1000));
  pose(X, father, "gasp");
  await $(C.wait(3500));
  fadeDrop(X, pile, 700);
  return $(allOf([boy, father].map((a) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 700))));
}

// ---- dress: the pole turns green, gets its wreaths and one daisy
async function dress(X) {
  const { C, S, run, d } = X, L = d.data.L, len = L * 2, tip = X.cx - len;
  X.d && setDecor(X.d, "f", PF.bare);
  const pole = poleOver(X);
  const mother = z(actorOf(X, "mother", { speed: 55 }), 1), grandpa = z(actorOf(X, "grandpa", { speed: 55 }), 1);
  const start = [tip + 4, X.cx - 8], meet = [X.cx - len / 2 + 6, X.cx - len / 2 + 36];
  await $(allOf([enter(X, mother, -1, start[0]), enter(X, grandpa, 1, start[1])]));
  const loads = [mother, grandpa].map((a) => hold(X, a, S.armful, "bind", 0, "twigs", { dx: 6, dy: 0 }));
  for (let k = 1; k <= 4; k++) {
    for (let i = 0; i < 6; i++) {
      pose(X, mother, i % 2 ? "bindB" : "bind");
      pose(X, grandpa, i % 2 ? "bind" : "bindB");
      await $(C.wait(320));
    }
    pole.set(`g${k}`);
    if (k < 4) await $(allOf([mother, grandpa].map((a, i) => go(X, a, start[i] + ((meet[i] - start[i]) * k) / 3, 40))));
  }
  loads.forEach((el) => el.remove());
  pose(X, mother, "w1"); pose(X, grandpa, "w1");
  await $(C.wait(500));
  // the wreaths, one on each end of the bar
  const two = X.narrow ? [mother, z(actorOf(X, "girl"), 3)] : [z(actorOf(X, "aunt"), 1), z(actorOf(X, "girl"), 3)];
  const barX = tip + 14, at = [barX - 24, barX + 10];
  const wreaths = [];
  await $(allOf(two.map(async (a, i) => {
    if (X.narrow && a === mother) { wreaths[i] = hold(X, a, S.wreath, "carry", 0, "wreath", { dx: 8 }); await $(go(X, a, at[i])); pose(X, a, "carry"); return true; }
    if (X.narrow) await $(go(X, grandpa, X.cx - 6));
    C.place(a, i && !X.narrow ? X.leg.x0 : X.leg.x0, X.y, 1);
    wreaths[i] = hold(X, a, S.wreath, "carry", 0, "wreath", { dx: 8 });
    return enter(X, a, -1, at[i], { pose: "carry", wait: i ? 0 : 500 });
  })));
  for (const i of [0, 1]) {
    pose(X, two[i], two[i].who === "girl" ? "armsUp" : "bind");
    await $(C.wait(500));
    wreaths[i].remove();
    pole.set(i ? "w2" : "w1");
    await $(C.wait(900));
    pose(X, two[i], "w1");
  }
  // the boy and his daisy, very low down; the grandfather steps aside for him
  await $(go(X, grandpa, X.cx + 16, 40));
  pose(X, grandpa, "lookL");
  const boy = z(actorOf(X, "boy", { speed: 70 }), 3), spot = X.cx - 32;
  const daisy = hold(X, boy, S.daisy, "holdR", 1, "daisy");
  await $(enter(X, boy, 1, spot, { pose: "holdR" }));
  await $(C.wait(500));
  pose(X, boy, "stick");
  moveHeld(X, daisy, boy, S.daisy, "stick", 1);
  await $(C.wait(1100));
  pole.set("daisy");
  await $(C.wait(500));
  daisy.remove();
  await $(C.wait(500));
  pose(X, boy, "w1");
  await $(go(X, boy, X.cx + 4, 30));
  pose(X, boy, "lookL");
  await $(C.wait(2200));
  return $(allOf([mother, grandpa, boy, ...two.filter((a) => a !== mother)].map((a, i) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600, "linear", i * 80))));
}

// ---- raise: everybody takes hold
// a rope from the pole, near its crossbar, to the hand that holds it
function ropeTo(X, from, to, down) {
  const dx = to.x - from.x, dy = to.y - from.y, mk = (x, y, len, deg) => {
    const el = document.createElement("div");
    el.dataset.ms = "rope";
    el.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${Math.round(len)}px;height:2px;background:#d9b36a;border-bottom:1px solid #6b4a26;transform-origin:0 0;transform:rotate(${deg}deg);z-index:0`;
    X.extra.push(el);
    X.run.stage.appendChild(el);
    X.C.move(el, [{ opacity: 0 }, { opacity: 1 }], 350);
    return el;
  };
  return [mk(from.x, from.y, Math.hypot(dx, dy), (Math.atan2(dy, dx) * 180) / Math.PI), mk(to.x + 1, to.y, down, 90)];
}
// the point of the slanting shaft t art px from its foot, on the screen
const shaftAt = (X, slant, t) => ({ x: Math.round(X.cx - Math.cos((slant * Math.PI) / 180) * 2 * t), y: Math.round(X.y - 3 - Math.sin((slant * Math.PI) / 180) * 2 * t) });
async function raise(X) {
  const { C, S, D, P, d, run } = X, L = d.data.L, storm = P.storm && !X.narrow;
  setDecor(X.d, "f", PF.daisy);
  const pole = poleOver(X);
  const make = (who) => z(actorOf(X, who, { speed: 70 }), 3);
  // who takes hold, and where (px from the foot): two at the foot, two along
  const father = X.narrow ? null : make("father"), aunt = X.narrow ? null : make("aunt");
  const grandpa = make("grandpa"), mother = make("mother"), boy = make("boy");
  const girl = X.narrow || P.storm ? make("girl") : null;
  const crew = X.narrow ? [[girl, -8], [grandpa, 10], [mother, -48], [boy, -28]]
    : storm ? [[girl, 10], [grandpa, -8], [father, -26], [boy, -46], [mother, -66], [aunt, -84]]
      : [[father, -8], [grandpa, 10], [boy, -28], [mother, -48], [aunt, -68]];
  // those from the left: whoever goes farthest comes first, so that nobody walks through anybody
  const left = crew.filter(([, x]) => x < 0).sort((p, q) => q[1] - p[1]);
  await $(allOf([
    ...left.map(([a, x], i) => enter(X, a, -1, X.cx + x, { wait: i * 600 })),
    ...crew.filter(([, x]) => x >= 0).map(([a, x]) => enter(X, a, 1, X.cx + x, { wait: 300 })),
  ]));
  let ropes = [], fists = [];
  const loose = () => { for (const el of [...ropes, ...fists]) fadeDrop(X, el, 200); ropes = []; fists = []; };
  const grip = (slant) => {
    loose();
    for (const [a, x] of crew) {
      const name = POSES[`h${slant}_${x}`] ? `h${slant}_${x}` : "rope";
      pose(X, a, name);
      // the pole passes behind a head, in front of a body below the chin
      const row = slant ? 26 + (slant === 30 ? 0.3125 : 0.94) * x : 17, behind = name !== "rope" && row >= 15;
      z(a, behind ? 1 : 3);
      if (name === "rope") ropes.push(...ropeTo(X, shaftAt(X, slant, L - 10), handPoint(a, "rope", 0), 30));
      if (behind) for (const side of [0, 1]) {
        const h = handPoint(a, name, side);
        fists.push(thing(X, S.fist, PEOPLE[a.who].skin === "m" ? 1 : P.freezing ? 2 : 0, h.x - S.fist.w / 2, h.y - S.fist.h / 2, `data-ms="fist"`, 4));
      }
    }
  };
  grip(0);
  await $(C.wait(1800));
  // up, in two slanting pictures
  for (const [slant, f] of [[30, "s30"], [60, "s60"]]) {
    grip(slant);
    await $(pole.set(f));
    await $(C.wait(2600));
  }
  loose();
  crew.forEach(([a]) => { z(a, 3); pose(X, a, a === boy ? "leaf" : "w1"); });
  await $(pole.set("up"));
  pole.off();
  diaryMark(D, "raised");
  const to = new Map(X.narrow ? [[mother, -46], [boy, -16], [girl, 22], [grandpa, 50]]
    : [[aunt, -76], [mother, -48], [boy, -18], [father, 22], [grandpa, 48], [girl, 72]]);
  await $(allOf(crew.map(([a]) => go(X, a, X.cx + to.get(a), 50))));
  // the boy still holds his leaf while the wreaths swing
  pose(X, boy, "leaf");
  const leaf = hold(X, boy, S.leaf, "leaf", 1, "leaf", { dx: 2, dy: -3 });
  for (const f of ["swingL", "swingR", "swingL", "swingR"]) { setDecor(X.d, "f", PF[f]); await $(C.wait(450)); }
  setDecor(X.d, "f", PF.up);
  const all = crew.map(([a]) => a);
  all.forEach((a) => { if (a !== boy) pose(X, a, a.x < X.cx ? "lookUp" : "lookUpL"); });
  await $(C.wait(3200));
  leaf.remove();
  pose(X, boy, "lookUp");
  await $(C.wait(1600));
  return $(allOf(all.map((a, i) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600, "linear", i * 80))));
}

// ---- dance: the ring, the frog hop, the grandfather, the other way round
async function dance(X) {
  const { run, C, P, look } = X, names = X.narrow ? RING4 : RING6, n = names.length;
  const S = P.storm ? 32 : 40, turn = P.storm ? 12000 : 9000, step = 300;
  const pole = poleOver(X);
  const A = names.map((who) => actorOf(X, who, { speed: 75 }));
  const byName = Object.fromEntries(A.map((a) => [a.who, a]));
  let u = 1 / (4 * n);
  const spot = (i, v = u) => { const p = ringAt(v + i / n, n, S); return { x: X.cx + p.x, y: X.y + p.y, back: p.back }; };
  const zed = (a, back) => z(a, back ? 1 : 3);
  // in at the left end, hand in hand: the farthest first
  const order = A.map((a, i) => [a, i]).sort((p, q) => spot(q[1]).x - spot(p[1]).x);
  await $(allOf(order.map(async ([a, i], k) => {
    const p = spot(i);
    zed(a, p.back);
    if (!(await C.wait(k * 420))) return false;
    if (!(await fadeUp(X, a, X.leg.x0, X.y, "ring", P.fog ? 1400 : 400))) return false;
    dancing(X, a);
    const x0 = a.x, ms = (Math.abs(p.x - x0) / 80) * 1000;
    a.x = p.x; a.y = p.y;
    if (!(await C.move(a.el, [C.at(a, x0, X.y), C.at(a, x0 + (p.x - x0) * 0.8, X.y), C.at(a, p.x, p.y)], ms))) return false;
    pose(X, a, "ring");
    return true;
  })));
  const note = (k) => rise(run, run.stage, X.S.note, X.cx + ((k % 3) - 1) * 42, X.y - 64 - (k % 2) * 10, { clear: true, up: 26, ms: 1600 });
  const round = async (ms, way) => {
    A.forEach((a) => dancing(X, a));
    for (let k = 0; k < ms / step; k++) {
      const du = (way * step) / turn;
      if (k % 3 === 0) note(k / 3);
      // freezing: every other one breathes out, turn about
      if (P.freezing) A.forEach((a, i) => { if ((k + i) % 2 === 0) rise(run, front(run), X.S.breath, a.x + 12, a.y - (PEOPLE[a.el.dataset.msWho].small ? 22 : 30), { clear: true, up: 4, ms: 900 }); });
      await $(allOf(A.map((a, i) => {
        const p = spot(i), q = spot(i, u + du), m = spot(i, u + du / 2);
        zed(a, m.back);
        a.x = q.x; a.y = q.y;
        return C.move(a.el, [C.at(a, p.x, p.y), C.at(a, m.x, m.y), C.at(a, q.x, q.y)], step);
      })));
      u += du;
    }
    A.forEach((a) => pose(X, a, "ring"));
    return true;
  };
  await round(turn, 1);
  // back to where they hop, a whole turn further
  await $(C.wait(1200));
  // let go, squat and hop three times; the grandfather one hop behind
  A.forEach((a) => pose(X, a, "squat"));
  await $(C.wait(900));
  const hop = async (a, wait) => {
    if (!(await C.wait(wait))) return false;
    for (let k = 0; k < 3; k++) {
      pose(X, a, "air");
      if (!(await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, a.x, a.y - 16), C.at(a, a.x, a.y)], 620, "ease-in-out"))) return false;
      pose(X, a, "squat");
      if (P.rain) splash(X, a.x, a.y);
      if (!(await C.wait(780))) return false;
    }
    return true;
  };
  const grandpa = byName.grandpa, others = A.filter((a) => a !== grandpa);
  await $(allOf([...others.map((a) => hop(a, 0)), hop(grandpa, 700)]));
  others.forEach((a) => pose(X, a, "w1"));
  await $(C.wait(1100));
  // two hands pull him up
  const [left, right] = X.narrow ? [byName.mother, byName.girl] : [byName.father, byName.aunt];
  const home = [left, right].map((a) => ({ x: a.x, y: a.y }));
  zed(left, false); zed(right, false); z(grandpa, 4);
  const gy = grandpa.y, reach = (a, side) => Math.abs(hand(a, side ? "reachL" : "reachR", side ? 0 : 1).x - a.w / 2) + Math.abs(hand(grandpa, "squatUp", 0).x - grandpa.w / 2) - 2;
  // the others make room, down on the grass, each where it can be seen
  const rest3 = others.filter((a) => a !== left && a !== right).sort((p, q) => p.x - q.x);
  const places = rest3.length > 2 ? [-106, -68, 68] : [68];
  const pulled = rest3.map((a, i) => go(X, a, grandpa.x + places[i], 70, X.y).then((ok) => { if (ok) pose(X, a, "w1"); return ok; }));
  await $(allOf([...pulled, go(X, left, grandpa.x - reach(left, 0), 60, gy), go(X, right, grandpa.x + reach(right, 1), 60, gy)]));
  pose(X, left, "reachR"); pose(X, right, "reachL"); pose(X, grandpa, "squatUp");
  await $(C.wait(1600));
  pose(X, grandpa, "laugh");
  await $(C.move(grandpa.el, [C.at(grandpa, grandpa.x, gy), C.at(grandpa, grandpa.x, gy - 6), C.at(grandpa, grandpa.x, gy)], 500));
  await $(C.wait(1500));
  // hand in hand again, the other way
  await $(allOf(A.map((a, i) => { const p = spot(i); zed(a, p.back); return go(X, a, p.x, 70, p.y); })));
  await round(6300, -1);
  const last = A.slice().sort((p, q) => q.x - p.x);
  const res = await allOf(last.map(async (a, k) => {
    if (!(await C.wait(k * 420))) return false;
    zed(a, false);
    dancing(X, a);
    const x0 = a.x, ms = (Math.abs(X.leg.x1 - x0) / 80) * 1000;
    if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x0 + (X.leg.x1 - x0) * 0.2, X.y), C.at(a, X.leg.x1, X.y)], ms))) return false;
    return C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 350);
  }));
  pole.off();
  return res;
}

// ---- table: new potatoes, strawberries and one small hand
// a thing in a hand goes where that hand goes
function moveHeld(X, el, a, sp, name, side, dy = 0) {
  const h = hand(a, name, side);
  Object.assign(el.style, { left: `${Math.round(h.x - sp.w / 2)}px`, top: `${Math.round(h.y - sp.h / 2 + dy)}px` });
}
async function meal(X) {
  const { C, S, P, tx } = X, y = X.y, top = y - 20;
  const table = thing(X, S.table, P.rain ? 1 : 0, tx - S.table.w / 2, y - S.table.h + 4, `data-ms="table"`, 2);
  const bowlAt = tx + 28;
  const bowl = thing(X, S.bowl, 0, bowlAt, top - S.bowl.h + 1, `data-ms="bowl"`, 3);
  const make = (who) => z(actorOf(X, who, { speed: 70 }), 1);
  const mother = make("mother"), girl = make("girl"), grandpa = make("grandpa"), aunt = make("aunt"), father = make("father"), boy = make("boy");
  await $(C.wait(300));
  // to their places: the one who goes farthest comes first
  const places = [[girl, 8, -1, 12, 0], [mother, -32, -1, 8, 600], [aunt, -60, -1, 0, 1200], [boy, 28, 1, 16, 0], [grandpa, 66, 1, 0, 600], [father, 88, 1, 0, 1200]];
  await $(allOf(places.map(async ([a, dx, from, up, wait]) => {
    if (!(await C.wait(wait))) return false;
    if (!(await fadeUp(X, a, from < 0 ? X.leg.x0 : X.leg.x1, y))) return false;
    if (!(await go(X, a, tx + dx, 80))) return false;
    if (up && !(await C.move(a.el, [C.at(a, a.x, y), C.at(a, a.x, y - up)], 250))) return false;
    a.y = y - up;
    pose(X, a, "w1");
    return true;
  })));
  // potatoes from the dish, hand to hand
  for (const [to, mine, theirs, lay, side] of [[girl, "mGirl", "gMother", "gLay", 0], [aunt, "mAunt", "aMother", "aLay", 1]]) {
    const give = side ? 0 : 1;
    pose(X, mother, "mDish");
    await $(C.wait(500));
    const s = hold(X, mother, S.spud, "mDish", 1, "spud");
    await $(C.wait(600));
    pose(X, mother, mine);
    moveHeld(X, s, mother, S.spud, mine, give);
    await $(C.wait(300));
    pose(X, to, theirs);
    await $(C.wait(700));
    // both hands are on it: now it is the other's
    const t = hold(X, to, S.spud, theirs, side, "spud");
    s.remove();
    await $(C.wait(400));
    pose(X, mother, "w1");
    pose(X, to, lay);
    moveHeld(X, t, to, S.spud, lay, side);
    await $(C.wait(700));
    const p = handPoint(to, lay, side);
    thing(X, S.spud, 0, p.x - S.spud.w / 2, p.y - S.spud.h / 2, `data-ms="laid"`, 3).style.opacity = "1";
    t.remove();
    pose(X, to, "w1");
  }
  // the girl takes a strawberry out of the bowl and holds it up
  pose(X, girl, "gBowl");
  await $(C.wait(700));
  const hers = hold(X, girl, S.berry, "gBowl", 1, "berry", { dy: -4 });
  await $(C.wait(600));
  pose(X, girl, "gEat");
  moveHeld(X, hers, girl, S.berry, "gEat", 1, -4);
  await $(C.wait(1500));
  // then the boy, and down behind the table with it
  pose(X, boy, "bBowl");
  await $(C.wait(700));
  const his = hold(X, boy, S.berry, "bBowl", 1, "berry", { dy: -4 });
  await $(C.wait(500));
  pose(X, boy, "bHold");
  moveHeld(X, his, boy, S.berry, "bHold", 1, -4);
  await $(C.wait(900));
  const by = boy.y;
  await $(C.move(boy.el, [{ ...C.at(boy, boy.x, by), opacity: 1 }, { ...C.at(boy, boy.x, by + 14), opacity: 0 }], 800));
  boy.y = by + 14;
  boy.el.style.opacity = "0";
  his.remove();
  await $(C.wait(600));
  // his hand comes up over the edge all by itself
  const hx = tx + 20, up = top - S.hand.h + 2;
  const reach = async (first) => {
    const clip = document.createElement("div");
    clip.dataset.ms = "hand";
    clip.style.cssText = `position:absolute;left:${Math.round(hx - S.hand.w / 2)}px;top:${Math.round(up - 4)}px;width:${S.hand.w}px;height:${S.hand.h + 4}px;overflow:hidden;z-index:4`;
    clip.innerHTML = `<div style="position:absolute;left:0;top:0;width:${S.hand.w}px;height:${S.hand.h + 4}px">${imgHtml(S.hand, 0, 4)}</div>`;
    X.extra.push(clip);
    X.run.stage.appendChild(clip);
    const arm = clip.firstChild, low = `translateY(${S.hand.h + 8}px)`;
    await $(C.move(arm, [{ transform: low }, { transform: "translateY(0px)" }], 600));
    await $(C.wait(500));
    if (!first) await $(C.move(arm, [{ transform: "translateX(0px)" }, { transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "translateX(0px)" }], 500));
    // where the bowl is under its fingers, it comes down with a berry
    if (parseFloat(bowl.style.left) < hx) {
      const b = frameEl(S.berry, 0, 1, 1, { attrs: `data-ms="got"` });
      arm.appendChild(b);
      C.move(b, [{ opacity: 0 }, { opacity: 1 }], 200);
    }
    await $(C.wait(700));
    await $(C.move(arm, [{ transform: "translateY(0px)" }, { transform: low }], 500));
    clip.remove();
    return true;
  };
  await $(reach(true));
  await $(reach(false));
  // the grandfather takes hold of the bowl and brings it to where the hand is
  await $(C.wait(300));
  pose(X, grandpa, "gpBowl");
  // his fingers round the bowl's edge
  const gh = handPoint(grandpa, "gpBowl", 0), grip = thing(X, S.fist, 0, gh.x - S.fist.w / 2, gh.y - S.fist.h / 2, `data-ms="fist"`, 4);
  await $(C.wait(800));
  const slide = bowlAt - (hx - S.bowl.w / 2), gx = grandpa.x;
  grandpa.x = gx - slide;
  await $(allOf([
    C.move(bowl, [{ transform: "translate(0px,0px)" }, { transform: `translate(${-slide}px,0px)` }], 1400),
    C.move(grandpa.el, [C.at(grandpa, gx, grandpa.y), C.at(grandpa, grandpa.x, grandpa.y)], 1400),
    C.move(grip, [{ transform: "translate(0px,0px)" }, { transform: `translate(${-slide}px,0px)` }], 1400),
  ]));
  Object.assign(bowl.style, { left: `${Math.round(bowlAt - slide)}px`, transform: "" });
  grip.style.transform = `translate(${-slide}px,0px)`;
  await $(C.wait(500));
  grip.remove();
  pose(X, grandpa, "w1");
  await $(reach(true));
  pose(X, grandpa, "laugh");
  pose(X, mother, "laugh");
  await $(C.wait(2500));
  const all = [aunt, mother, girl, grandpa, father];
  const done = allOf(all.map((a, i) => (a.y < y ? C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 500) : walkOff(X, a, a.x < tx ? -1 : 1, { wait: i * 150, speed: 80 }))));
  fadeDrop(X, bowl, 900);
  fadeDrop(X, table, 900);
  for (const el of X.extra) if (el.dataset.ms === "laid") fadeDrop(X, el, 900);
  return $(done);
}

// ---- flowers: seven of them, and not a word
async function flowers(X) {
  const { C, S, y } = X, girl = z(actorOf(X, "girl", { speed: 34 }), 3), boy = z(actorOf(X, "boy", { speed: 34 }), 2);
  const room = X.leg.x1 - X.leg.x0, gap = Math.min(30, Math.floor((room - 60) / 6));
  const x0 = Math.round(Math.max(X.leg.x0 + 44, X.cx - gap * 3));
  const at = [0, 1, 2, 3, 4, 5, 6].map((i) => x0 + i * gap);
  const bed = at.map((x, i) => thing(X, S.blooms, i, x - S.blooms.w / 2, y - S.blooms.h + 3, `data-ms="bloom"`, 4));
  let held = null;
  const reachX = (handAt("girl", "bend", 1)[0] + 1) * 2 - girl.w / 2;
  await $(enter(X, girl, -1, at[0] - reachX));
  C.place(boy, X.leg.x0, y, 1);
  boy.el.style.opacity = "0";
  for (let i = 0; i < 7; i++) {
    if (i) {
      const step = go(X, girl, at[i] - reachX, 34).then((ok) => { if (ok) pose(X, girl, "w1"); return ok; });
      await $(step);
      if (i > 1) {
        await $(go(X, boy, girl.x - 32, 50));
        pose(X, boy, "pointR");
        await $(C.wait(700));
      } else await $(go(X, boy, girl.x - 30, 50));
    }
    pose(X, girl, "bend");
    await $(C.wait(500));
    const from = { x: at[i], y: y + 2 };
    fadeDrop(X, bed[i], 200);
    pose(X, girl, "bend");
    await $(C.wait(250));
    pose(X, girl, "holdL");
    await $(C.toss(S.blooms, i, from, { ...handPoint(girl, "holdL", 0), y: handPoint(girl, "holdL", 0).y + 6 }, 6, 450));
    if (!held) held = hold(X, girl, S.bunch, "holdL", 0, "bunch", { dy: -6 });
    else setFrame(held, S.bunch, i);
    held.dataset.n = String(i + 1);
    if (!i) {
      await $(enter(X, boy, -1, girl.x - 30, { speed: 60 }));
      pose(X, boy, "gasp");
      await $(C.wait(900));
      pose(X, girl, "hush");
      held.style.transform = `translate(0px,0px)`;
      await $(C.wait(800));
      pose(X, boy, "cover");
      await $(C.wait(2200));
      pose(X, girl, "holdL");
      pose(X, boy, "w1");
    }
    await $(C.wait(300));
  }
  await $(C.wait(1800));
  return $(allOf([girl, boy].map((a) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 700))));
}

// ---- rest: Midsummer Day
async function rest(X) {
  const { C, run } = X;
  const mother = z(actorOf(X, "mother", { speed: 36 }), 3), aunt = X.narrow ? null : z(actorOf(X, "aunt", { speed: 36 }), 3), boy = z(actorOf(X, "boy", { speed: 70 }), 4);
  const stroll = async (a, wait) => {
    if (!(await C.wait(wait))) return false;
    if (!(await fadeUp(X, a, X.leg.x0, X.y))) return false;
    return walkOff(X, a, 1);
  };
  const hop = async () => {
    if (!(await C.wait(3200))) return false;
    if (!(await enter(X, boy, -1, X.cx - 16, { speed: 60 }))) return false;
    for (const f of ["lookL", "lookR", "lookL"]) { pose(X, boy, f); if (!(await C.wait(850))) return false; }
    for (let k = 0; k < 2; k++) {
      pose(X, boy, "squat");
      if (!(await C.wait(500))) return false;
      pose(X, boy, "air");
      if (!(await C.move(boy.el, [C.at(boy, boy.x, boy.y), C.at(boy, boy.x, boy.y - 16), C.at(boy, boy.x, boy.y)], 650, "ease-in-out"))) return false;
      pose(X, boy, "squat");
      if (X.P.rain) splash(X, boy.x, boy.y);
      if (!(await C.wait(550))) return false;
    }
    pose(X, boy, "w1");
    if (!(await C.wait(300))) return false;
    return walkOff(X, boy, 1, { speed: 95 });
  };
  return $(allOf([stroll(mother, 0), aunt ? stroll(aunt, 900) : true, hop()]));
}
const SCENES = { twigs, dress, raise, dance, table: meal, flowers, rest };

// ---- no card for it: three go hand in hand along the bottom of the screen
async function alongBottom(run, X) {
  await castPass(run, { legs: null }, async (C) => {
    const Y = { ...X, C }, y = C.vh - 2;
    const A = ["girl", "father", "grandpa"].map((who) => actorOf(Y, who));
    const mid = Math.round(C.vw / 2);
    const xs = (c) => [c + 34, c, c - 34];
    A.forEach((a, i) => { C.place(a, xs(-40)[i], y, 1); dancing(Y, a); });
    const walk = (c) => allOf(A.map((a, i) => { const x0 = a.x, x = xs(c)[i]; a.x = x; return C.move(a.el, [C.at(a, x0, y), C.at(a, x, y)], (Math.abs(x - x0) / 45) * 1000); }));
    await $(walk(mid));
    A.forEach((a) => pose(Y, a, "squat"));
    await $(C.wait(700));
    for (let k = 0; k < 3; k++) {
      A.forEach((a) => pose(Y, a, "air"));
      await $(allOf(A.map((a) => C.move(a.el, [C.at(a, a.x, y), C.at(a, a.x, y - 16), C.at(a, a.x, y)], 620, "ease-in-out"))));
      A.forEach((a) => pose(Y, a, "squat"));
      if (X.P.rain) A.forEach((a) => splash(Y, a.x, y));
      await $(C.wait(600));
    }
    A.forEach((a) => dancing(Y, a));
    return $(walk(C.vw + 80));
  });
}

// ---- one sequence
// where the scene stands: the meadow card, and for the table its place
function pickPlace(run, pass, scene) {
  const own = ownCard(run), st = run.ms;
  const kept = pass.find((c) => c.el === st.on);
  const pick = (w, avoid = []) => pickCard(pass, w, { own, avoid, room: 110 });
  const card = (kept && kept.width >= 200 && kept) || pick(330) || pick(260) || pick(200);
  if (!card) return null;
  const place = { card, scene };
  if (scene === "table") {
    const two = pick(200, [card.el]);
    if (two) Object.assign(place, { at: two, tx: Math.round((two.l + two.r) / 2) - 8 });
    else if (card.width >= 420) Object.assign(place, { at: card, tx: Math.round((card.l + card.r) / 2) + 120 });
    else place.scene = "dance";
  }
  return place;
}
async function show(run, ctx) {
  const S = sprites(), D = diaryOf(run, "msDate");
  if (!run.ms) run.ms = {};
  const P = planOf(ctx, D.st);
  if (!(await run.settle(1500))) return;
  diaryMark(D, P.slot, P.n + 1);
  const pass = DECOR.forPass(run.owner);
  const look = { ...LOOKS.of(ctx), slip: false, acc: null };
  const extra = [], X = { run, S, D, P, look, extra };
  const clear = () => { for (const el of extra) el.remove(); };
  const place = pass.length ? pickPlace(run, pass, P.scene) : null;
  try {
    if (!place) await alongBottom(run, X);
    else {
      const { card } = place, d = meadow(run, card, P);
      const box = firstBox(d);
      if (!box) await alongBottom(run, X);
      else {
        const at = place.at || card, leg = legOf(at);
        Object.assign(X, { d, leg, y: leg.y, cx: d.data.cx, tx: place.tx, narrow: card.width < 260 });
        const legs = [legOf(card)];
        if (at !== card) legs.push(leg);
        await castPass(run, { legs, halt: clear }, (C) => SCENES[place.scene]({ ...X, C }));
      }
    }
  } finally {
    clear();
  }
  await run.sleep(900);
}

defineSeason({
  id: "midsommar-se",
  name: "Midsommar",
  aka: ["Midsommarafton", "Midsommardagen"],
  since: "0.3.7",
  cultures: ["sweden"],
  date: DATE.weekdayOnOrAfter(6, 19, 5, 2),
  region: "nationwide",
  parts: PARTS,
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the midsummer pole", id: "meadow", min: 1 },
  },
  internals: { ART, sprites, PARTS, PEOPLE, POSES, NAMES, figure, handAt, frameOf, POLE_POSES, poleRows, poleFoot, LENGTHS, lengthFor, sceneOf, nthScene, planOf, ringAt, RING6, RING4 },
});
