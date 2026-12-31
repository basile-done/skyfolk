// learner-carpet: everyday show, on a mild to hot, clear, partly cloudy or windy dusk or night with no holiday: a flying carpet practises, lands on its nose, dabs its fringe straight and tries again
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 28 × 14, the front to the right, lying on the bottom row
const WIDE = 28, TALL = 14, LEN = 20;
const slant = (r) => Math.floor(r * 0.6); // the far side sits a little to the right
// What the carpet shows at u along it (−2 … 21, the fringe at both ends) and r across it (0 the near edge … 7).
const weave = (u, r) => {
  if (u < 0 || u >= LEN) return r % 2 ? "w" : ".";
  if (r === 0) return "d";
  if (r === 1 || r === 7 || u === 0 || u === LEN - 1) return "y";
  const mid = Math.abs(u - 9.5) / 5 + Math.abs(r - 4) / 2.5;
  if (mid <= 1.15) return mid <= 0.5 ? "d" : "y";
  return r === 4 && (u === 3 || u === 16) ? "y" : "r";
};
// The carpet bent: lift(x) rows up at the column x, from `from` to `to` along it.
function laid(lift, to = LEN + 1, from = -2) {
  const g = grid(WIDE, TALL);
  for (let r = 0; r < 8; r++) for (let u = from; u <= to; u++) {
    const c = weave(u, r), x = 2 + u + slant(r); // a column rises as one, so no holes open in a wave
    if (c !== ".") px(g, x, TALL - 1 - r - Math.round(lift(x - 4)), c);
  }
  return out(g);
}
const flat = () => 0;
const wave = (k) => laid((u) => 2 + 2 * Math.sin((u / 19 - k / 4) * 2 * Math.PI));
const nose = (h) => laid((u) => h * Math.max(0, (u - 7) / 14) ** 1.3);
const tail = laid((u) => 6 * Math.max(0, (13 - u) / 15) ** 1.2); // down on its front
const crash = (h) => laid((u) => (u > 12 ? 4 * Math.sin(((u - 12) / 9) * Math.PI) : h * ((12 - u) / 14))); // on its nose, the back end h up
// Rolled up: the spiral of the near end, and the roll going back from it.
const COIL = ["..rrr..", ".ryyyr.", "ryrrryr", "ryryryr", "ryryyrr", ".ryrrr.", "..rrr.."];
const SMALL = [".rrr.", "ryyyr", "ryryr", "ryrrr", ".rrr."];
function roll(rows, coil, x) {
  const g = grid(WIDE, TALL), n = coil.length, top = TALL - n;
  for (let t = 6; t > 0; t--) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (coil[j][i] !== ".") px(g, x + i + t, top + j - Math.ceil(t * 0.7), t === 3 ? "y" : t === 6 ? "d" : "r");
  const done = stamp(stamp(rows, out(g), 0, 0), coil, x, top);
  return dots(done, [[-1, 1, "w"], [0, 1, "w"], [-1, 3, "w"], [0, 3, "w"]].map(([dx, dy, c]) => [x + dx, TALL - 1 - dy, c])); // its fringe hangs out
}
const bare = blank(WIDE, TALL);
const rolled = (coil) => roll(bare, coil, 2);
const UNROLL = [rolled(COIL), roll(laid(flat, 5), COIL, 7), roll(laid(flat, 11), SMALL, 14), roll(laid(flat, 16), SMALL, 19)];
// Rolling up from the back end, and along: the loose end goes round.
const UP = [[2, SMALL, 2], [8, COIL, 7], [14, COIL, 12]].map(([u, coil, x]) => roll(laid(flat, LEN + 1, u), coil, x));
const quarter = (f) => f.map((_, y) => f.map((row) => row[y]).reverse().join(""));
const SPIN = Array.from({ length: 8 }, (_, k) => {
  let coil = COIL;
  for (let i = 0; i < k >> 1; i++) coil = quarter(coil);
  const g = grid(WIDE, TALL), a = ((k + 5) * Math.PI) / 4, X = 18 + 3 * Math.cos(a), Y = 10 + 3 * Math.sin(a);
  for (let t = 6; t >= 0; t--) {
    const up = Math.ceil(t * 0.7);
    coil.forEach((row, j) => [...row].forEach((c, i) => { if (c !== ".") px(g, 15 + i + t, 7 + j - up, t ? (t === 6 ? "d" : t === 3 ? "y" : "r") : c); }));
    px(g, Math.round(36 - X) + t, Math.round(20 - Y) - up, "d");
    for (const n of [0, 1]) px(g, Math.round(X + n * Math.cos(a)) + t, Math.round(Y + n * Math.sin(a)) - up, n ? (t % 2 ? "." : "w") : "y");
  }
  return out(g);
});
// Up on its front fringe, the first n strands bent; a corner reaches out and down to x, y.
function upright(n = 0, x, y) {
  const g = grid(WIDE, TALL), [P, H, V] = pen(g);
  for (let r = 2; r <= 10; r++) H(11, 19, r, r === 2 || r === 10 ? "y" : "r");
  V(11, 2, 10, "y");
  V(19, 2, 10, "y");
  [0, 1, 2, 1, 0].forEach((w, r) => { H(15 - w, 15 + w, r + 4, "y"); if (w > 1) H(14, 16, r + 4, "d"); });
  for (let k = 0; k < 5; k++) { V(11 + 2 * k, 0, 1, "w"); for (let r = 0; r < 3; r++) P(11 + 2 * k - (k < n ? r : 0), 11 + r, "w"); }
  if (x) for (const c of ["k", "r"]) for (const [x0, y0, x1, y1] of [[19, 3, 22, 6], [22, 6, 23, 9], [23, 9, x, y]]) for (let k = 0; k <= 24; k++) {
    const X = Math.round(x0 + ((x1 - x0) * k) / 24), Y = Math.round(y0 + ((y1 - y0) * k) / 24);
    if (c === "r") for (const e of [0, 1]) P(X, Y + e, x1 === x && k > 18 ? "y" : c);
    else if (X < 20 && Y > 3) P(X, Y - 1, c);
  }
  return out(g);
}
const ripple = (f, s) => f.map((row, y) => {
  const d = s * [1, 1, 1, 1, 0, -1, -1, -1, 0, 1, 1, 0, 0, 0][y];
  return d >= 0 ? (".".repeat(d) + row).slice(0, WIDE) : row.slice(-d) + ".".repeat(-d);
});
const STAND = upright();
// the corner lifts and dabs, further on each time, and leaves strands straight
const COMB = [upright(5), upright(5, 24, 10), upright(3, 17, 12), upright(3, 24, 10), upright(1, 14, 12), upright(1, 24, 10), upright(0, 11, 12)];
const CARPET = [laid(flat), wave(0), wave(1), wave(2), wave(3), nose(3), nose(6), tail, ...UNROLL, STAND, ripple(STAND, 1), ripple(STAND, -1), ...UP, ...SPIN, ...COMB, crash(5), crash(1)];
const F = { FLAT: 0, WAVE: 1, NOSE: 5, NOSE2: 6, TAIL: 7, ROLL: 8, STAND: 12, SHAKE: 13, UP: 15, SPIN: 18, COMB: 26, CRASH: 33 };
// The doormat: brown and bristly, no fringe; tilted in steps, its ends square.
function doormat(lift) {
  const g = grid(16, 9);
  for (let r = 0; r < 6; r++) for (let u = 0; u < 12; u++) {
    const c = r < 2 || r === 5 || u < 1 || u > 10 ? "a" : (u + r * 2) % 3 === 0 ? "l" : "b";
    px(g, 1 + u + (lift ? r >> 1 : slant(r)), 8 - r - Math.floor((lift * u) / 12), c);
  }
  return out(g);
}
const MAT = [doormat(0), doormat(3)];
const ART = { carpet: { frames: CARPET, pal: PAL }, mat: { frames: MAT, pal: PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night", "sunny", "partlycloudy", "windy", "windy-variant"], band: ["mild", "warm", "hot"], phase: ["dusk", "night"] };

// From where it is to (x, y), in the air or down.
const fly = (S, a, x, y, ms, easing = "ease-in-out") => {
  const x0 = a.x, y0 = a.y;
  a.x = x;
  a.y = y;
  return S.move(a.el, [S.at(a, x0, y0), S.at(a, x, y)], ms, easing);
};
const flap = (S, a) => S.pose(a, { from: F.WAVE, n: 4, ms: 560 });

// The weather went: down, rolled up from the back, and off it rolls.
async function rollAway(S) {
  const a = S.carpet, m = S.mat, d = S.d, end = S.leg.x1 + d * (a.w / 2 + 4);
  if (m && m.seen) { S.pose(m, 0, d); await $(fly(S, m, m.x, S.y, m.y < S.y ? 150 : 1, "ease-in")); } // flat first
  if (S.glide) await $(S.glide); // one move at a time
  if (!a || (a.x - S.leg.x1) * d >= a.w / 2) return;
  if (a.y < S.y) { S.pose(a, F.FLAT, d); await $(fly(S, a, a.x, S.y, 300, "ease-in")); }
  if (a.rolled) S.place(a, a.x - d * 26, S.y, d);
  else for (const f of [0, 1, 2]) { S.pose(a, F.UP + f, d); await $(S.wait(150)); }
  const ms = Math.min(1500, 500 + Math.abs(end - a.x) * 4);
  S.pose(a, { from: F.SPIN, n: 8, ms: 640 }, d);
  const mat = m && m.seen ? S.jump(m, end + d * 70, S.y, 10, 1, ms) : true;
  await $(Promise.all([fly(S, a, end, S.y, ms, "ease-in"), mat]).then((v) => v.every(Boolean)));
}

function play(run) {
  return skit(run, { w: 210, h: 56, leave: rollAway }, async (S) => {
    const a = S.add(sprites().carpet, "carpet"), d = S.d, y = S.y;
    const start = S.leg.x0 + d * 46, end = S.leg.x1 + d * (a.w / 2 + 4);
    const pose = (f) => S.pose(a, f, d);
    S.carpet = a;
    a.el.style.opacity = 0;
    a.rolled = true;
    S.place(a, start, y, d);
    pose(F.ROLL);
    await S.go(S.fade(a, 0, 1, 600));
    await S.go(S.wait(600));
    a.rolled = false;
    for (const f of [1, 2, 3]) { pose(F.ROLL + f); await S.go(S.wait(170)); } // it unrolls
    pose(F.FLAT);
    S.land(a);
    await S.go(S.wait(800));
    // the first try: the front end, then all of it
    pose(F.NOSE);
    await S.go(S.wait(220));
    pose(F.NOSE2);
    await S.go(S.wait(700));
    flap(S, a);
    await S.go(fly(S, a, a.x + d * 4, y - 16, 800));
    await S.go(S.wait(300));
    await S.go(fly(S, a, a.x + d * Math.min(80, S.wide * 0.18), y - 14, 1300, "linear"));
    pose(F.TAIL); // it dips
    await S.go(fly(S, a, a.x + d * 14, y, 420, "ease-in"));
    pose(F.CRASH); // the front end crumples, the back end still in the air
    await S.go(S.wait(500));
    pose(F.CRASH + 1);
    await S.go(S.wait(140));
    pose(F.FLAT); // and flops down after it
    await S.go(S.lob(a, a.x, y, 6, { up: 130, down: 130 }));
    S.land(a);
    await S.go(S.wait(1000));
    // it tidies itself
    pose(F.NOSE2);
    await S.go(S.wait(180));
    for (let f = 0; f < 7; f++) { pose(F.COMB + f); await S.go(S.wait(f ? 330 : 700)); } // its fringe is all bent
    pose(F.STAND);
    await S.go(S.wait(400));
    for (let k = 0; k < 6; k++) { pose(F.SHAKE + (k % 2)); await S.go(S.wait(100)); }
    pose(F.STAND);
    await S.go(S.wait(350));
    pose(F.NOSE2);
    await S.go(S.wait(150));
    pose(F.FLAT);
    S.land(a);
    await S.go(S.wait(600));
    // the second try
    let m = null, stop = 0;
    if (S.rare) {
      m = S.mat = S.add(sprites().mat, "doormat");
      const at = S.leg.x1 - d * Math.max(52, S.wide * 0.16);
      stop = at - d * 56;
      m.el.style.opacity = 0;
      S.place(m, at, y, d);
      S.pose(m, 0, d);
      m.seen = true;
      await S.go(S.fade(m, 0, 1, 500));
    }
    pose(F.NOSE2);
    await S.go(S.wait(500));
    flap(S, a);
    await S.go(fly(S, a, a.x + d * 8, y - 24, 700));
    const hop = async (list, h, on = 0) => {
      for (const b of list) if (b === m) S.pose(b, 1, d); else pose(F.NOSE);
      if (!(await S.go(Promise.all(list.map((b) => fly(S, b, b.x + (d * on) / 2, y - h, 220, "ease-out")))))) return;
      await S.go(Promise.all(list.map((b) => fly(S, b, b.x + (d * on) / 2, y, 220, "ease-in"))));
      for (const b of list) { S.pose(b, 0, d); S.land(b); }
    };
    if (m) {
      S.glide = fly(S, a, stop, y - 24, Math.max(1400, Math.abs(stop - a.x) * 11), "linear");
      for (let k = 0; k < 2; k++) { await hop([m], 9); await S.go(S.wait(380)); }
      await S.go(S.glide);
      await S.go(fly(S, a, a.x, y, 450, "ease-in"));
      pose(F.FLAT);
      S.land(a);
      await S.go(S.wait(700));
      for (let k = 0; k < 2; k++) { await hop([a, m], 9); await S.go(S.wait(300)); }
      await S.go(S.wait(400));
      while ((end - a.x) * d > 0) { await hop([a, m], 16, 48); await S.go(S.wait(120)); } // and off together
      return;
    }
    const far = end - a.x, ms = Math.max(1600, Math.min(3200, Math.abs(far) * 9)), x0 = a.x;
    const path = [[0, 24], [0.25, 34], [0.5, 22], [0.75, 36], [1, 28]].map(([u, h]) => ({ ...S.at(a, x0 + far * u, y - h), offset: u }));
    a.x = end;
    a.y = y - 28;
    await S.go(S.move(a.el, path, ms, "linear"));
  });
}

defineSeason({
  id: "learner-carpet",
  name: "The learner carpet",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "clear-night", phase: "dusk", band: "mild" },
    actor: { name: "the carpet", select: '[data-sf-actor="carpet"]' },
  },
  internals: { WHEN, CARPET, MAT, F, ART, sprites },
});
