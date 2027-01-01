// advent-se: Advent in Sweden, the four Sundays before Christmas (four white candles in a row under a paper star in the window, one more lit each Sunday so that they burn down into a staircase; a child who would like to light the next one and to open the next door of the calendar; gingerbread, the cat, and in the small hours the cat's walk past the candles)
//
// An indoor scene on one card: a window with the star, a table with the
// candlestick, the calendar on the wall. The whole room is one small canvas.
// Every sequence is a pure function of its time (asFrame), so the painter and
// the tests see the same state. Weather shows only through the window. With no
// card of 200 px the father carries the star along the bottom of the screen and
// the child holds up as many fingers as the Sunday's number. The putting out of
// the candles, the cat and the finger that would go on are the show's own.

// ---- art (art px, painted at 2)
const AS_PAL = {
  ...PAL, 1: "#8d5a3b", 2: "#a86f48", 3: "#e9ac88", B: "#1d191c", W: "#e8e8f0", G: "#b4b8c2", m: "#7c2a28",
  J: "#80858f", L: "#3a3c4c", R: "#b8322f", D: "#4a4f74", Y: "#f2c443", j: "#2f6b9a", E: "#3f8a54", S: "#efe6d2",
  t: "#7c4f2b", T: "#b07a45", p: "#fffdf2", q: "#d9d6c6", h: "#9aa68e", c: "#8b9099", C: "#646872", N: "#e9a0a0",
  x: "#c98a45", X: "#96602c", M: "#d9dde3", P: "#2f7c86", Q: "#20585f", z: "#c9973c",
};
// Heads, 9 × 9, facing right: H hair, s skin, k eye, m mouth (g: glasses).
const AS_HEADS = {
  father: ["..HHHHH..", ".HHHHHHH.", "HHHHHHHH.", "HHssssss.", "HHsskssk.", "HHssssss.", ".HHHHmmH.", "..HHHHHH.", "...sss..."],
  gran: ["..HHHHH..", ".HHHHHHH.", "HHHHHHHH.", "HHHsgssgs", "HHggkggkg", "HHssgssg.", ".Hsssmms.", "..sssss..", "...sss..."],
  kid: [".HH.HH.H.", "HHHHHHHHH", "HHHHHHHHH", "HHHssssH.", "HHHskssk.", "HHHsssss.", "HHsssmms.", ".H.ssss..", "...sss..."],
  guest: ["...sssss.", "..sssssss", ".GGsssss.", "GGGsssss.", "GGsskssk.", "GGssssss.", ".GsGGGGs.", "..sssmm..", "...sss..."],
};
// The cat: sitting (facing left), walking (two steps), lying, stretched out.
const AS_CAT = {
  sit: [["c...c....", "cc.cc....", "ccccc....", "cycyc....", "ccNcc....", ".ccccc...", ".cccccc..", ".cccccc.c", ".CcCccccc"]],
  walk: [
    ["c...c........", "cc.cc.......c", "ccccc.......c", "cycyc......c.", "ccNccccccccc.", ".cccccccccc..", "..cccccccc...", "..C.C...C.C..", "..C.....C...."],
    ["c...c........", "cc.cc......c.", "ccccc.......c", "cycyc......c.", "ccNccccccccc.", ".cccccccccc..", "..cccccccc...", "...CC....CC..", "...C......C.."],
  ],
  lie: [["c...c.........", "cc.cc.........", "ccccc.ccccc...", "cCcCccccccccc.", "ccNcccccccccc.", ".ccccccccccccc", "..CC....CCCccc"]],
  stretch: [["c...c...........", "cc.cc...........", "ccccccccccccc...", "cCcCccccccccccc.", "ccNccccccccccccc", "CC.CC.....CCCCCC"]],
};
const AS_THINGS = {
  pot: [["...C...", ".PPPPP.", "PPPPPPQ", "PPPPPPQ", ".PPPPQ."]],
  potPour: [["..PPP..", ".PPPPP.", "PPPPPPC", "PPPPQQ.", "QQQQ..."]],
  cup: [["ppp.", "rrrr", "rrr."]],
  heart: [["x.x", "xxx", ".x."]],
  star: [[".x.", "xxx", "x.x"]],
  snuffer: [[".z.", "zzz", "z.z"]],
};
const AS_ART = {
  ...Object.fromEntries(Object.entries(AS_HEADS).map(([k, rows]) => [k, { frames: [tint([rows], { H: "B" }, "s")[0]], pal: AS_PAL }])),
  ...Object.fromEntries(Object.entries(AS_CAT).map(([k, frames]) => [k, { frames, pal: AS_PAL }])),
  ...Object.fromEntries(Object.entries(AS_THINGS).map(([k, frames]) => [k, { frames, pal: AS_PAL }])),
};
lazyArt(AS_ART);

// ---- the room's measures
const AS_H = 44, AS_TOP = 32, AS_FEET = 42, AS_STOOL = 8;
const AS_HEIGHTS = [[8, 8, 8, 8], [6, 8, 8, 8], [4, 6, 8, 8], [2, 4, 6, 8]]; // by the Sunday, the first candle first
const AS_CAL = { x: 1, y: 8, w: 19, h: 15 };
const AS_PLACES = {
  wide: { W: 130, table: [42, 101], candles: [56, 60, 64, 68], win: [44, 91], father: 35, kid: 76, server: 108, guest: 122, cat: 93, plate: 83, stool: 24 },
  mid: { W: 100, table: [20, 84], candles: [38, 42, 46, 50], win: [26, 73], father: 12, kid: 58, server: 91, guest: null, cat: 75, plate: 65, stool: null },
  narrow: { W: 60 },
};
const AS_DUR = { light: 30000, evening: 24000, fika: 22000, calendar: 24000, snuff: 20000, dark: 16000 };

// ---- the story (pure; the unit tests pin it down)
function asSceneOf(ctx) {
  if (smallHours(ctx)) return ["dark"];
  if (ctx.phase === "dawn" || ctx.phase === "morning") return ["calendar"];
  if (ctx.phase === "afternoon") return ["fika"];
  return ctx.phase === "dusk" ? ["light", "evening"] : ["evening", "snuff"];
}
// The sequence's scene: the k-th of this part of the day (0 first).
function asPick(ctx, k, mode) {
  const list = asSceneOf(ctx);
  let scene = list[0];
  if (ctx.phase === "dusk" && k > 0) scene = "evening";
  else if (list[1] === "snuff" && k % 3 === 2) scene = "snuff";
  return scene === "calendar" && mode !== "wide" ? "fika" : scene;
}
const asSunday = (ctx) => ([1, 2, 3, 4].includes(ctx.which) ? 5 - ctx.which : 2);
function asLooks(ctx) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, fog = f === "fog";
  const phase = ctx.phase, night = phase === "night" || phase === "dusk" || phase === "dawn";
  return { storm, rain, fog, snow: f === "snow", wind: !storm && windOf(ctx) === 2, freezing: ctx.band === "freezing", hot: ctx.temperature >= 25, cold: ctx.band === "freezing" || ctx.band === "cold", glow: night || fog, phase };
}
// → what a sequence knows as it starts
function planOf(ctx, st = {}, mode = "wide", k = 0) {
  const n = asSunday(ctx), date = ctx.date || null, dom = date && date.getMonth() === 11 ? Math.min(24, date.getDate()) : 0;
  const scene = asPick(ctx, k, mode), late = ["afternoon", "dusk", "night"].includes(ctx.phase) && !smallHours(ctx);
  const relight = scene === "evening" && !!st.out;
  return {
    scene, mode, n, dom, wx: asLooks(ctx),
    // on a narrower card the father, after relighting, needs longer for the way round and back
    dur: AS_DUR[scene] + (relight && mode !== "wide" ? 3000 : 0),
    back: scene === "dark" && !!st.lay, // the cat still lies where an earlier sequence left it
    open: !dom ? 0 : late || st.door ? dom : dom - 1,
    door: !!st.door, // today's door was opened in an earlier calendar
    relight,
    lit: scene === "evening" || scene === "snuff" ? !(scene === "evening" && st.out) : scene === "calendar" ? !!st.lit && !st.out : false,
    guest: mode === "wide" && n >= 3,
  };
}

// ---- time
const asK = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const asMix = (a, b, k) => Math.round(a + (b - a) * k);
// keys: [[time, value or [x, y]], …] → the value at t, straight between keys
function asAt(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i], [t0, v0] = keys[i - 1];
    if (t > t1) continue;
    if (v0 == null || v1 == null) return t < t1 ? v0 : v1;
    const k = asK(t, t0, t1);
    return Array.isArray(v0) ? [asMix(v0[0], v1[0], k), asMix(v0[1], v1[1], k)] : asMix(v0, v1, k);
  }
  return keys[keys.length - 1][1];
}

// Walking from one spot to another, seen step by step.
function asStroll(A, t, t0, t1, from, to) {
  if (t < t0) return;
  A.x = asMix(from, to, asK(t, t0, t1));
  if (t < t1) Object.assign(A, { dir: Math.sign(to - from), look: Math.sign(to - from), step: 1 + (Math.floor(t / 250) % 2) });
}
// The cat going from one place to another on its own feet, in a low leap.
function asLeap(C, t, t0, t1, from, to) {
  const k = asK(t, t0, t1);
  Object.assign(C, { x: asMix(from[0], to[0], k), y: asMix(from[1], to[1], k) - Math.round(4 * Math.sin(Math.PI * k)), pose: "walk", step: Math.floor(t / 200) % 2, flip: to[0] > from[0] });
}

// ---- a frame of a sequence: who stands where, what each hand does and holds
const asWho = (x, dir, o = {}) => ({ x, fy: AS_FEET, dir, a: 1, look: dir, hx: 0, hy: 0, front: null, back: null, eyes: "open", mouth: "", ...o });
const asWick = (p, i) => [AS_PLACES[p.mode].candles[i], AS_TOP - 4 - AS_HEIGHTS[p.n - 1][i]];
function asFrame(p, t) {
  const P = AS_PLACES[p.mode], n = p.n, wx = p.wx, wide = p.mode === "wide";
  const F = {
    scene: p.scene, t, lit: [0, 1, 2, 3].map((i) => p.lit && i < n), open: p.open, leaf: 0, things: [], wisps: [], finger: 0, shake: 0,
    who: {}, cat: { pose: "sit", x: P.cat, y: AS_TOP, look: 0, down: 0, wide: 0, a: 1 },
  };
  const who = F.who;
  if (p.scene !== "dark") {
    who.father = asWho(P.father, 1);
    who.kid = asWho(P.kid, -1);
    if (wide) who.gran = asWho(P.server, -1);
    if (p.guest) who.guest = asWho(P.guest, -1);
  }
  const C = F.cat;
  // the cat's own manners: on the sill in the heat, after a flake in snow
  const idle = (p.scene === "fika" || p.scene === "calendar" || p.scene === "snuff");
  const away = idle && wx.hot ? { pose: "stretch", at: [P.win[1] - 3, AS_TOP - 6] } : p.scene === "fika" ? { pose: "sit", at: [P.cat - 4, AS_FEET + 1] } : null; // down by the free end, never across the child
  if (away) {
    const home = [P.cat, AS_TOP], sill = away.pose === "stretch", way = sill ? 1000 : 900, end = p.dur - 200;
    if (t >= 200 && t < 200 + way) asLeap(C, t, 200, 200 + way, home, away.at);
    else if (t >= 200 + way && t < end - way) Object.assign(C, { pose: away.pose, x: away.at[0], y: away.at[1], flip: sill });
    else if (t >= end - way && t < end) asLeap(C, t, end - way, end, away.at, home);
    C.behind = sill && C.pose !== "sit"; // up on the sill, behind the people
  }
  if (wx.snow && C.pose === "sit") { C.look = asAt(t % 2400, [[0, -1], [800, 1], [1600, 0], [2400, -1]]); C.down = asAt(t % 2400, [[0, -1], [1200, 1], [2400, -1]]); }
  const things = F.things, thing = (kind, x, y, o) => things.push({ kind, x, y, ...o });
  // a match in the father's hand going from candle to candle: from t0, `each` ms a candle
  const lighting = (t0, each, then) => {
    const A = who.father, end = t0 + n * each;
    const spot = (i) => { const [x, y] = asWick(p, i); return { tip: [x, y], hand: [x - 6, y], x: Math.max(P.father, x - 17) }; };
    const pocket = { tip: [P.father + 3, 32], hand: [P.father + 2, 33], x: P.father };
    const keys = [[t0 - 900, pocket], [t0, { tip: [P.father + 14, 22], hand: [P.father + 9, 23], x: P.father }]];
    for (let i = 0; i < n; i++) keys.push([t0 + i * each + each * 0.55, spot(i)], [t0 + (i + 1) * each, spot(i)]);
    const pick = (k) => keys.map(([a, v]) => [a, v[k]]);
    for (let i = 0; i < n; i++) if (t >= t0 + i * each + each * 0.75) F.lit[i] = true;
    if (t < t0 - 900 || t >= then.gone) { if (t >= end) A.x = asAt(t, [[end, spot(n - 1).x], [end + 700, P.father]]); return; }
    let hand = asAt(t, pick("hand")), tip = asAt(t, pick("tip"));
    A.x = asAt(t, pick("x"));
    let flame = t >= t0 - 300 ? 2 : 0;
    if (t > end) { // drawn back, held while it is looked at, let go out, pocketed
      const hold = { tip: [P.father + 13, 25], hand: [P.father + 8, 26] };
      A.x = asAt(t, [[end, spot(n - 1).x], [end + 700, P.father]]);
      hand = asAt(t, [[end, spot(n - 1).hand], [end + 700, hold.hand], [then.gone - 800, hold.hand], [then.gone, pocket.hand]]);
      tip = asAt(t, [[end, spot(n - 1).tip], [end + 700, hold.tip], [then.gone - 800, hold.tip], [then.gone, pocket.tip]]);
      flame = t < then.out - 600 ? 2 : t < then.out ? 1 : 0;
      if (t >= then.out && t < then.out + 900) F.wisps.push([tip[0], tip[1] - 2 - Math.round((t - then.out) / 200)]);
    }
    A.front = hand;
    thing("match", hand[0], hand[1], { tip, flame });
  };

  if (p.scene === "light") {
    const each = 2600, t0 = 3000, end = t0 + n * each, K = who.kid;
    lighting(t0, each, { out: end + 3600, gone: end + 5200 });
    // she counts each with a finger, which goes on to the one after
    const tip = (i) => { const [x, y] = asWick(p, Math.min(i, 3)); return i > 3 ? [x + 6, y - 3] : [x + 1, y - 1]; };
    const keys = [[t0 - 200, [P.kid - 3, 36]]];
    for (let i = 0; i < n; i++) keys.push([t0 + i * each + each * 0.2, tip(i)], [t0 + i * each + each * 0.8, tip(i)]);
    keys.push([end + 600, tip(n)], [end + 3400, tip(n)], [end + 6000, [P.kid - 3, 36]]);
    if (t >= t0 - 200 && t < end + 6000) {
      K.front = asAt(t, keys);
      F.finger = t >= end + 600 && t < end + 3400 ? Math.min(n + 1, 4) : t < end ? Math.min(n, 1 + Math.floor((t - t0 + 500) / each)) : 0;
      thing("finger", K.front[0], K.front[1], { skin: "2" });
    }
    // he looks at her and shakes his head
    if (t >= end + 1200 && t < end + 3400) {
      const s = Math.floor((t - end - 1200) / 360);
      F.shake = 1;
      who.father.look = s % 2 ? -1 : 1;
      who.father.hx = s % 2 ? -1 : 2;
    }
    // they all stand back, and the cat looks, eyes wide
    const back = asK(t, end + 6200, end + 7400);
    who.father.x -= Math.round(2 * back);
    if (who.gran) who.gran.x += Math.round(2 * back);
    who.kid.x += Math.round(3 * back);
    if (back > 0) { C.wide = 1; C.look = 0; C.down = -1; }
  }

  if (p.scene === "evening") {
    const by = wide ? "gran" : "father", S = who[by], K = who.kid, dt = !p.relight ? -2000 : wide ? 0 : 1800;
    if (p.relight) lighting(900, 700, { out: 900 + n * 700 + 500, gone: 900 + n * 700 + 1000 });
    const u = t - dt; // the offering starts two seconds sooner with the candles burning
    if (!wide) { // the father walks round behind the table to the child's other side, and home at the end
      asStroll(S, u, 2800, 5200, P.father, P.server - 4);
      if (u >= 5200) Object.assign(S, { dir: -1, look: -1 });
      if (u >= 22400) { Object.assign(S, { dir: 1, look: 1 }); asStroll(S, u, 22400, 24900, P.server - 4, P.father); }
    }
    const rest = [P.plate, AS_TOP - 2], toKid = [P.kid + 11, 21], toGuest = P.guest == null ? toKid : [P.server + 7, 24];
    const plate = asAt(u, [[5400, rest], [6400, toKid], [13600, toKid], [14600, p.guest ? toGuest : toKid], [18200, p.guest ? toGuest : toKid], [19600, rest]]);
    if (u >= 5200 && u < 20000) {
      S.front = [plate[0] + 4 * S.dir * -1, plate[1] + 1];
      if (p.guest && u >= 14000 && u < 18800) { S.look = 1; S.dir = 1; S.front = [plate[0] - 4, plate[1] + 1]; }
    }
    thing("plate", plate[0], plate[1], { hearts: u >= 7600 ? 2 : 3 });
    if (u >= 5200 && u < 20000) thing("grip", S.front[0], S.front[1], { skin: AS_LOOK[by].skin }); // the hand over the plate's edge
    if (wide) S.x = asAt(u, [[4400, P.server], [5200, P.server - 4], [13600, P.server - 4], [14600, P.server], [18600, P.server], [19600, P.server - 4], [21400, P.server - 4], [22200, P.server]]);
    if (u >= 6200 && u < 16200) Object.assign(K, { dir: 1, look: 1 }); // turned to the plate and the cat
    // she takes a heart, looks at it, breaks it in two
    const chest = [P.kid + 3, 30], mouth = [P.kid, 29], nose = [P.cat - 5, AS_TOP - 3];
    const hand = asAt(u, [[6600, [P.kid + 3, 34]], [7600, [toKid[0] - 4, toKid[1]]], [8400, chest], [10400, chest], [11200, [P.kid + 6, 29]]]);
    if (u >= 6600) K.front = hand;
    if (u >= 7600 && u < 10600) { thing("heart", hand[0], hand[1] - 2); K.hy = u >= 8600 ? 1 : 0; }
    if (u >= 10600) {
      const left = asAt(u, [[10600, [P.kid - 1, 30]], [11800, [P.kid - 3, 31]], [12600, mouth], [13400, mouth], [14200, [P.kid - 3, 36]]]);
      const right = asAt(u, [[10600, [P.kid + 4, 30]], [11200, [P.kid + 6, 29]], [12800, [P.kid + 6, 29]], [14200, nose], [15000, nose], [15800, [P.kid + 4, 34]]]);
      if (u < 14200) { K.back = left; if (u < 13100) thing("half", left[0] - 1, left[1] - 1); else K.mouth = "eat"; }
      K.front = u < 15800 ? right : null;
      if (u < 14400) thing("half", right[0] + 1, right[1] - 1);
      else if (u < 21200) thing("half", nose[0] + 1, AS_TOP - 2);
            if (u >= 14600 && u < 19000) { C.look = -1; C.down = 2 + (Math.floor(u / 400) % 2); } // only sniffs at it
    }
    if (p.guest) { // the guest has one too, and makes a small bow
      const G = who.guest, mouth = [P.guest - 3, 23];
      const take = asAt(u, [[15200, [P.guest - 3, 33]], [15900, [toGuest[0] + 3, toGuest[1] - 2]], [16500, [P.guest - 6, 28]], [19200, [P.guest - 6, 28]], [20000, mouth], [20600, mouth], [21100, [P.guest - 5, 27]], [21700, mouth], [22300, mouth], [23200, [P.guest - 2, 32]]]);
      if (u >= 15200 && u < 23200) G.front = take;
      // he eats it in two bites
      if (u >= 15900 && u < 20500) thing("heart", take[0], take[1] - 2);
      else if (u >= 20500 && u < 22100) thing("half", take[0], take[1] - 2);
      if ((u >= 20500 && u < 21600) || (u >= 22100 && u < 23200)) Object.assign(G, { mouth: "eat", hy: Math.floor(u / 300) % 2 });
      if (u >= 17000 && u < 18900) { G.hy = 4; G.hx = -3; G.eyes = "shut"; }
    }
    if (u >= 20200 && u < 22000 && !p.guest) S.look = S.dir;
    if (u >= 20200 && u < 22200) { // the cat's half goes back on the plate
      const h = asAt(u, [[20200, [P.server - 7, 27]], [21200, nose], [22000, [rest[0] + 3, rest[1] - 2]]]);
      S.front = h;
      if (u >= 21200) thing("half", h[0] - 1, h[1]);
    }
  }

  if (p.scene === "fika") {
    const A = who.father, K = who.kid, S = wide ? who.gran : null;
    const potX = P.table[0] + 3, cups = [P.table[0] + 9];
    // he pours, and steam rises
    const pot = asAt(t, [[1000, [potX, AS_TOP - 3]], [2200, [cups[0] - 4, AS_TOP - 8]], [5200, [cups[0] - 4, AS_TOP - 8]], [6400, [potX, AS_TOP - 3]]]);
    const pouring = t >= 2300 && t < 5100;
    if (t >= 600 && t < 6800) A.front = [pot[0] - 3, pot[1]];
    thing(pouring ? "potPour" : "pot", pot[0], pot[1]);
    if (pouring) thing("stream", cups[0] - 1, AS_TOP - 7);
    if (t >= 3000) thing("steam", cups[0], AS_TOP - 5, { step: Math.floor(t / 400) % 3 });
    // she builds a little tower; the grown-up takes the lowest one out
    const tx = P.plate, pile = [P.plate - 4, AS_TOP - 2], N = 5, t0 = 4200, each = 1300;
    let up = 0;
    for (let i = 0; i < N; i++) if (t >= t0 + i * each + 900) up = i + 1;
    const i = Math.floor((t - t0) / each);
    if (i >= 0 && i < N) {
      const f = ((t - t0) % each) / each, top = [tx, AS_TOP - 3 - 2 * i];
      const h = asAt(f, [[0, pile], [0.25, pile], [0.69, top], [1, top]]);
      K.front = [h[0] - 1, h[1]];
      if (f >= 0.25 && f < 0.69) thing("biscuit", h[0] + 1, h[1]);
    }
    const out = S || A, o0 = 11600; // the one who takes it out
    let taken = t >= o0 + 2400;
    if (!wide) { // the father walks round behind the table, and home at the end
      asStroll(out, t, 8600, 11400, P.father, P.server - 5);
      if (t >= 11400) Object.assign(out, { dir: -1, look: -1 });
      if (t >= 19400) { Object.assign(out, { dir: 1, look: 1 }); asStroll(out, t, 19400, 21900, P.server - 5, P.father); }
    }
    const low = [tx + 3, AS_TOP - 3], down = [tx + 7, AS_TOP - 3];
    if (wide && t >= o0 - 1000) out.x = asAt(t, [[o0 - 1000, P.server], [o0, P.server - 5], [18200, P.server - 5], [19200, P.server]]);
    if (t >= o0 && t < 19200) {
      const h = asAt(t, [[o0, [P.server - 7, 28]], [o0 + 2000, low], [o0 + 2800, low], [o0 + 5400, [tx + 9, AS_TOP - 3]], [o0 + 6400, [tx + 9, 27]], [o0 + 7400, down]]);
      out.front = [h[0] + 1, h[1]];
      out.hx = t < o0 + 5400 ? -2 : 0;
      out.hy = t < o0 + 5400 ? 1 : 0;
      if (t >= o0 + 2800) thing("biscuit", h[0] - 1, h[1], { taken: true });
      K.hy = 0;
    } else if (t >= 19200) thing("biscuit", down[0] - 1, down[1], { taken: true });
    const slid = taken && t >= o0 + 4000;
    // the tower, and at the end back onto the plate, one after the other
    let n0 = slid ? up - 1 : up;
    if (t >= 19400) {
      const gone = Math.min(n0, Math.floor((t - 19400) / 400) + 1), f = ((t - 19400) % 400) / 400, j = Math.floor((t - 19400) / 400);
      if (j < n0) { const h = [asMix(tx, pile[0], f), asMix(AS_TOP - 3 - 2 * (n0 - 1 - j), pile[1], f)]; K.front = [h[0] - 1, h[1]]; thing("biscuit", h[0] + 1, h[1]); }
      n0 -= gone;
    }
    F.tower = n0;
    for (let j = 0; j < n0; j++) thing("biscuit", tx + (slid ? 0 : j % 2), AS_TOP - 3 - 2 * j, { tower: true });
    thing("plate", tx, AS_TOP - 2, { hearts: 0, under: true });
  }

  if (p.scene === "calendar") {
    const K = who.kid, x = P.stool, cal = AS_CAL;
    const door = (d) => [cal.x + 2 + ((d - 1) % 6) * 3, cal.y + 2 + Math.floor((d - 1) / 6) * 3];
    // she walks to the calendar and climbs the stool; at the end down and back
    asStroll(who.father, t, 200, 1400, P.father, P.father + 9);
    if (t >= 22400) asStroll(who.father, t, 22400, 23600, P.father + 9, P.father);
    asStroll(K, t, 0, 2200, P.kid, x + 9);
    if (t >= 2200 && t < 21800) Object.assign(K, { x: asAt(t, [[2200, x + 9], [2600, x + 4], [3000, x], [20200, x], [21000, x + 4], [21800, x + 9]]), dir: -1, look: -1, step: 0, fy: AS_FEET - asAt(t, [[2200, 0], [2600, AS_STOOL / 2], [3000, AS_STOOL], [20200, AS_STOOL], [21000, AS_STOOL / 2], [21800, 0]]) });
    if (t >= 21800) asStroll(K, t, 21800, 23900, x + 9, P.kid);
    const rest = [x - 5, AS_FEET - AS_STOOL - 6], behind = [x + 4, AS_FEET - AS_STOOL - 6];
    let hand = null;
    if (!p.dom) { // November: every door counted, a sigh
      if (t >= 3000 && t < 16000) {
        const d = Math.min(24, 1 + Math.floor(asK(t, 3800, 13000) * 24));
        hand = asAt(t, [[3000, rest], [3800, door(d)], [13000, door(d)], [14600, rest]]);
        F.finger = t >= 3800 && t < 13000 ? d : 0;
      }
      if (t >= 14400 && t < 19800) Object.assign(K, { hy: 3, hx: -1, eyes: "shut", mouth: t < 17200 ? "sigh" : "" });
      if (t >= 14800 && t < 17000) F.wisps.push([x - 8 - Math.round((t - 14800) / 500), AS_FEET - AS_STOOL - 10]);
      if (who.gran) who.gran.look = -1;
    } else {
      const today = door(p.dom), next = door(Math.min(24, p.dom + 1)), shut = !p.door && p.open < p.dom;
      F.open = shut && t < 5200 ? p.dom - 1 : p.dom;
      F.leaf = shut && t >= 4600 && t < 5200 ? p.dom : 0;
      if (t >= 3000 && t < 15600) {
        hand = asAt(t, [[3000, rest], [4200, today], [5600, today], [6000, rest], [8200, rest], [9400, next], [12400, next], [13600, rest], [15600, behind]]);
        F.finger = t >= 4200 && t < 5600 ? p.dom : t >= 9400 && t < 12400 ? p.dom + 1 : 0;
      }
      if (t >= 6000 && t < 8200) { // one eye at the door
        const k = asK(t, 6000, 6600) - asK(t, 7600, 8200), fy = K.fy;
        const to = Math.round(Math.max(-5, Math.min(0, today[0] + 3 - x)) * k);
        K.lean = Math.round(to * 0.4); // she leans from the hips, the head a little further
        K.hx = to - K.lean;
        K.hy = Math.round(Math.max(-2, Math.min(2, today[1] - (fy - 16))) * k);
        K.eyes = k > 0.5 ? "wink" : "open";
      }
      if (t >= 10400 && t < 14800) { // over her shoulder: the grandmother is looking
        K.look = 1;
        if (who.gran) Object.assign(who.gran, { look: -1, hx: -3, hy: 1 });
      }
      if (t >= 15600 && t < 20000) { hand = behind; Object.assign(K, { look: 1, mouth: "" }); }
    }
    if (hand && K.dir === -1) {
      K.front = hand;
      if (hand !== behind) K.x -= Math.max(0, Math.min(2, x - 13 - hand[0])); // her feet stay on the stool
      if (t < 13600 || !p.dom) thing("finger", hand[0], hand[1], { skin: "2" });
      else K.tuck = true;
    }
  }

  if (p.scene === "snuff") {
    const A = who.father, K = who.kid, each = 2400, t0 = 2600, kiss = 2800;
    const start = (i) => t0 + i * each + (i === n - 1 ? kiss : 0), end = start(n - 1) + 1800;
    const spot = (i) => { const [x, y] = asWick(p, i); return { cone: [x, y - 6], on: [x, y], x: Math.max(P.father, x - 17) }; };
    const pocket = [P.father + 3, 32];
    const keys = [[900, { cone: pocket, x: P.father }]];
    for (let i = 0; i < n; i++) {
      const s = spot(i), a = start(i);
      keys.push([a, { cone: s.cone, x: s.x }], [a + 600, { cone: s.on, x: s.x }], [a + 1400, { cone: s.on, x: s.x }], [a + 1900, { cone: s.cone, x: s.x }]);
      if (t >= a + 600) F.lit[i] = false;
      if (t >= a + 1700 && t < a + 4000) F.wisps.push([spot(i).on[0], spot(i).on[1] - 3 - Math.round((t - a - 1700) / 260)]);
    }
    keys.push([end + 1400, { cone: pocket, x: P.father }]);
    if (t >= 900 && t < end + 1400) {
      const cone = asAt(t, keys.map(([a, v]) => [a, v.cone]));
      A.x = asAt(t, keys.map(([a, v]) => [a, v.x]));
      A.front = [cone[0] - 6, cone[1] + 5]; // low, the handle rising to the cone: no arm over his face
      thing("snuffer", cone[0], cone[1], { hand: A.front });
    }
    // a kiss to the last one, before the snuffer comes to it
    const k0 = t0 + (n - 1) * each + 200;
    if (t >= k0 && t < k0 + 2400) {
      K.front = asAt(t, [[k0, [P.kid - 3, 36]], [k0 + 600, [P.kid - 4, 27]], [k0 + 1100, [P.kid - 4, 27]], [k0 + 1700, [P.kid - 9, 23]], [k0 + 2400, [P.kid - 9, 23]]]);
      K.mouth = "kiss";
      K.eyes = t < k0 + 1400 ? "shut" : "open";
      if (t >= k0 + 1400) thing("kiss", asMix(P.kid - 8, P.candles[n - 1] + 1, asK(t, k0 + 1400, k0 + 2600)), asMix(20, asWick(p, n - 1)[1] - 8, asK(t, k0 + 1400, k0 + 2600)));
    }
  }

  if (p.scene === "dark") {
    const from = P.cat, to = P.candles[1] + 2, t0 = p.back ? 7000 : 2200;
    const k = asK(t, t0, p.back ? 13000 : 10500), home = p.back ? asK(t, 1500, 5500) : 1;
    const walking = (k > 0 && k < 1) || (home > 0 && home < 1);
    C.x = home < 1 ? asMix(to, from, home) : asMix(from, to, k);
    C.pose = walking ? "walk" : k >= 1 || home <= 0 ? "lie" : "sit";
    C.y = AS_TOP + (C.pose === "sit" ? 0 : 1); // on the table's front edge, the candles standing above its back
    C.flip = home < 1;
    C.step = Math.floor(t / 500) % 2;
  }
  if (!things.some((it) => it.kind === "pot" || it.kind === "potPour")) thing("pot", P.table[0] + 3, AS_TOP - 3);
  for (const x of [P.table[0] + 9, P.kid - 5, P.kid]) thing("cup", x, AS_TOP - 1);
  if (!things.some((it) => it.kind === "plate")) thing("plate", P.plate, AS_TOP - 2, { hearts: 3 });
  return F;
}

// ---- painting
const AS_SKY = { night: "#1b2646", dawn: "#d99a8c", morning: "#9fcdf0", afternoon: "#b9dcf4", dusk: "#6f5c8c" };
const asCells = (w) => grid(w, AS_H);
// A layer: cells of palette letters, painted with the outline round it.
function asPut(g, layer, o = {}) {
  const w = layer[0].length, shade = o.shade || 0;
  g.globalAlpha = o.a == null ? 1 : o.a;
  const at = (x, y) => (layer[y] && layer[y][x]) || ".";
  for (let y = 0; y < layer.length; y++) for (let x = 0; x < w; x++) {
    let ch = at(x, y);
    if (ch === "." && o.ring !== false && (at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1)) !== "....") ch = "o";
    if (ch === ".") continue;
    const c = SF.hex2rgb(AS_PAL[ch]);
    g.fillStyle = `rgb(${c.map((v, i) => Math.round(v * (1 - shade) + [14, 18, 44][i] * shade)).join()})`;
    g.fillRect(x, y, 1, 1);
  }
  g.globalAlpha = 1;
}
function asStamp(layer, rows, x0, y0, flip, map) {
  const w = rows[0].length;
  rows.forEach((row, y) => {
    for (let i = 0; i < w; i++) {
      let ch = row[flip ? w - 1 - i : i];
      if (map && map[ch]) ch = map[ch];
      const x = x0 + i, yy = y0 + y;
      if (ch !== "." && layer[yy] && x >= 0 && x < layer[0].length) layer[yy][x] = ch;
    }
  });
}
function asBox(layer, x0, y0, x1, y1, ch) {
  for (let y = y0; y <= y1; y++) if (layer[y]) for (let x = x0; x <= x1; x++) if (x >= 0 && x < layer[0].length) layer[y][x] = ch;
}
const AS_LOOK = {
  father: { skin: "1", hair: "B", top: "J", leg: "L", tall: true },
  gran: { skin: "s", hair: "W", top: "R", leg: "D", tall: true },
  guest: { skin: "3", hair: "G", top: "E", sleeve: "S", leg: "t", tall: true },
  kid: { skin: "2", hair: "B", top: "Y", sleeve: "j", leg: "Y" },
};
// The body of a person: legs, trunk, head (the arms are painted over the table).
function asBody(layer, name, A, wx, out, step) {
  const L = AS_LOOK[name], x = A.x, fy = A.fy;
  const hip = L.tall ? fy - 9 : fy - 6, sh = L.tall ? fy - 20 : fy - 12;
  const legs = L.tall ? [[x - 3, x - 2], [x + 1, x + 2]] : [[x - 2, x - 1], [x + 1, x + 2]];
  legs.forEach(([a, b], i) => {
    const d = step ? (i ? -1 : 1) * (step === 1 ? 1 : -1) : 0;
    for (let y = hip; y < fy; y++) { const s = y > fy - 4 ? d : 0; asBox(layer, a + s, y, b + s, y, L.leg); }
    asBox(layer, a + d + (A.dir < 0 ? -1 : 0), fy, b + d + (A.dir < 0 ? 0 : 1), fy, "k");
    if (wx.freezing) asBox(layer, a + d, fy - 3, b + d, fy - 1, name === "kid" ? "R" : "S"); // thick socks
  });
  asTrunk(layer, name, A, wx, out, x + (A.lean || 0), hip, sh);
}
function asTrunk(layer, name, A, wx, out, x, hip, sh) {
  const L = AS_LOOK[name];
  if (A.tuck) for (const d of [0, 1]) { line(layer, x + 2, sh + 1 + d, x + 5, sh + 4 + d, L.sleeve); line(layer, x + 5, sh + 4 + d, x + 2, sh + 7 + d, L.sleeve); }
  if (L.tall) asBox(layer, x - 4, sh, x + 3, hip, L.top);
  else asBox(layer, x - 3, sh, x + 2, hip, "j");
  if (name === "kid") { // yellow dungarees over a striped jersey
    for (let y = sh; y < hip; y += 2) asBox(layer, x - 3, y, x + 2, y, "w");
    asBox(layer, x - 2, sh + 3, x + 1, hip, "Y");
    asBox(layer, x - 3, hip - 2, x + 2, hip, "Y");
    for (const bx of [x - 2, x + 1]) asBox(layer, bx, sh, bx, sh + 2, "Y");
  }
  if (name === "guest") { asBox(layer, x - 1, sh, x, sh + 7, "S"); asBox(layer, x - 4, hip - 1, x + 3, hip, "t"); }
  if (name === "gran") { asBox(layer, x - 1, sh, x, hip - 2, "S"); asBox(layer, x - 4, hip, x + 3, hip + 4, "D"); }
  if (out) { // along the bottom of the screen: coats
    const coat = name === "kid" ? "R" : "j";
    asBox(layer, x - (L.tall ? 5 : 4), sh, x + (L.tall ? 4 : 3), hip + (L.tall ? 4 : 1), coat);
    asBox(layer, x, sh + 1, x, hip, "k");
  }
  if (wx.freezing || (out && wx.cold)) { // a shawl round the neck, an end hanging
    const c = name === "kid" ? "E" : name === "gran" ? "G" : "R";
    asBox(layer, x - 4, sh, x + 3, sh + 1, c);
    asBox(layer, x + (A.dir > 0 ? 2 : -3), sh + 2, x + (A.dir > 0 ? 3 : -2), sh + 5, c);
  }
  // the head
  const hx = x - 4 + A.hx * 1, hy = sh - 9 + A.hy, rows = AS_HEADS[name].slice();
  const map = { s: L.skin, H: L.hair, g: "z" };
  if (A.hy < 0) asBox(layer, hx + 3, sh + A.hy, hx + 5, sh - 1, L.skin); // the neck stretched
  asStamp(layer, rows, hx, hy, A.look < 0, map);
  const flip = (i) => hx + (A.look < 0 ? 8 - i : i);
  const set = (i, j, ch) => { if (layer[hy + j] && flip(i) >= 0 && flip(i) < layer[0].length) layer[hy + j][flip(i)] = ch; };
  const eyes = [4, 7];
  if (A.eyes === "shut") for (const e of eyes) { set(e, 4, L.skin); set(e, 4, "o"); set(e - 1, 4, "o"); }
  if (A.eyes === "wink") { set(eyes[0], 4, "o"); set(eyes[0] - 1, 4, "o"); set(eyes[1], 4, "k"); set(eyes[1], 3, "k"); }
  if (A.mouth === "kiss") { set(7, 6, "m"); set(8, 6, "m"); set(7, 7, "m"); set(8, 7, "m"); set(5, 6, L.skin); set(6, 6, L.skin); }
  if (A.mouth === "sigh" || A.mouth === "eat") { set(5, 7, "m"); set(6, 7, "m"); }
  if (out && wx.rain) { // a hood
    const c = name === "kid" ? "R" : "j";
    asStamp(layer, ["..ccccc..", ".ccccccc.", "ccccccccc", "ccc....c.", "cc.......", "cc.......", "cc.......", ".cc......"], hx, hy - 1, A.look < 0, { c });
  }
  if (out && wx.snow) { asBox(layer, hx + 2, hy - 1, hx + 6, hy - 1, "M"); asBox(layer, x - 4, sh, x - 3, sh, "M"); asBox(layer, x + 2, sh, x + 3, sh, "M"); }
}
// An arm from a shoulder to a hand, bent a little at the elbow; a hand of 2 × 2.
function asArm(layer, x0, y0, x1, y1, sleeve, skin, rolled, stripe) {
  const up = y0 - y1 > 7; // a raised hand: the elbow stays by the body
  const mx = up ? x0 - Math.sign(x1 - x0) : Math.round((x0 + x1) / 2), my = Math.round((y0 + y1) / 2) + (!up && Math.abs(x1 - x0) > 3 ? 2 : 0);
  for (const d of [0, 1]) {
    line(layer, x0, y0 + d, mx, my + d, sleeve);
    line(layer, mx, my + d, x1, y1 + d, rolled ? skin : sleeve);
  }
  if (stripe) { // bands across the sleeve, counted along the arm
    const flat = Math.abs(x1 - x0) > Math.abs(y1 - y0);
    for (let y = Math.min(y0, y1, my); y <= Math.max(y0, y1, my) + 1; y++) for (let x = Math.min(x0, x1, mx); x <= Math.max(x0, x1, mx); x++) {
      if (layer[y] && layer[y][x] === sleeve && (flat ? x - x0 : y - y0) & 1) layer[y][x] = stripe;
    }
  }
  asBox(layer, x1, y1, x1 + 1, y1 + 1, skin);
}
function asArms(layer, name, A, wx, out) {
  const L = AS_LOOK[name], sh = (L.tall ? A.fy - 18 : A.fy - 11);
  const sleeve = out ? (name === "kid" ? "R" : "j") : L.sleeve || L.top;
  const sides = [A.dir > 0 ? (L.tall ? 3 : 2) : (L.tall ? -4 : -3), A.dir > 0 ? (L.tall ? -4 : -3) : (L.tall ? 3 : 2)];
  [A.front, A.back].forEach((h, i) => {
    const sx = A.x + (A.lean || 0) + sides[i], out1 = sides[i] > 0 ? 1 : -2;
    const to = h || [sx + out1, sh + (L.tall ? 9 : 6)];
    if (A.tuck && !i) return; // behind her back (asBody)
    asArm(layer, sx, sh, to[0], to[1], sleeve, L.skin, wx.hot, name === "kid" && !out ? "w" : null);
  });
}
function asStar(g, cx, cy, r, lit) {
  const pts = [];
  for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 7, rr = i % 2 ? r * 0.5 : r; pts.push([cx + 0.5 + rr * Math.cos(a), cy + 0.5 + rr * Math.sin(a)]); }
  const inside = (x, y) => {
    let c = false;
    for (let i = 0, j = 13; i < 14; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; }
    return c;
  };
  if (lit) for (const [rr, a] of [[r + 4, 0.14], [r + 2, 0.18]]) {
    g.fillStyle = `rgba(255,214,120,${a})`;
    for (let dy = -rr; dy <= rr; dy++) { const w = Math.round(Math.sqrt(rr * rr - dy * dy)); g.fillRect(cx - Math.round(w), cy + Math.round(dy), Math.round(w) * 2 + 1, 1); }
  }
  for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
    const here = inside(x + 0.5, y + 0.5);
    const edge = !here && (inside(x + 1.5, y + 0.5) || inside(x - 0.5, y + 0.5) || inside(x + 0.5, y + 1.5) || inside(x + 0.5, y - 0.5));
    if (!here && !edge) continue;
    const d = Math.hypot(x - cx, y - cy);
    g.fillStyle = edge ? (lit ? "#c0803a" : "#8d877b") : lit ? (d < r * 0.35 ? "#fffef0" : d < r * 0.6 ? "#fff3c4" : "#ffe09a") : (x === cx || d < 2 ? "#d9d3c2" : "#efeadc");
    g.fillRect(x, y, 1, 1);
  }
}
function asPane(g, P, wx, tick) {
  const [a, b] = P.win, x0 = a + 2, x1 = b - 2, y0 = 1, y1 = AS_TOP - 6, w = x1 - x0, h = y1 - y0;
  const fill = (x, y, cw, ch, c) => { g.fillStyle = c; g.fillRect(x, y, cw, ch); };
  const sky = wx.fog ? (wx.phase === "night" ? "#6b7283" : "#c7ccd2") : wx.storm ? "#3b4157" : wx.phase === "night" ? AS_SKY.night : wx.rain ? "#6f7c90" : wx.snow ? "#7586a8" : AS_SKY[wx.phase] || AS_SKY.afternoon;
  fill(x0, y0, w, h, sky);
  if (wx.phase === "night" && !wx.fog && !wx.rain && !wx.snow) for (const [sx, sy] of [[3, 3], [9, 12], [34, 4], [38, 15], [6, 20]]) fill(x0 + sx, y0 + sy, 1, 1, "#e8ecff");
  if (wx.storm || wx.wind) { // a bare branch behind the panes
    const s = wx.storm ? [-3, 0, 3, 1][tick % 4] : [0, 0, 1, 1, 1, 0, 0, -1, -1, -1][tick % 10];
    const tw = (ax, ay, bx, by, th) => {
      const m = Math.max(Math.abs(bx - ax), Math.abs(by - ay)) || 1;
      for (let i = 0; i <= m; i++) fill(x1 - 1 - Math.round(ax + ((bx - ax) * i) / m), y0 + Math.round(ay + ((by - ay) * i) / m), 1, th, "#241a17");
    };
    tw(0, 13, 8, 8 + s, 3); tw(8, 8 + s, 18, 7 + 2 * s, 2); tw(18, 7 + 2 * s, 28, 10 + 2 * s, 2); tw(8, 8 + s, 11, 1 + 2 * s, 1); tw(17, 7 + 2 * s, 22, 2 + 3 * s, 1); tw(5, 10, 15, 16 + s, 1); tw(27, 10 + 2 * s, 34, 9 + 3 * s, 1);
  }
  if (wx.rain) for (let i = 0; i < 22; i++) { const x = x0 + ((i * 17 + 3) % w), y = y0 + ((i * 7 + tick * (i % 3 ? 1 : 2)) % (h - 3)); fill(x, y, 1, 3, "#cfe6ff"); fill(x, y + 2, 1, 1, "#ffffff"); }
  if (wx.snow) {
    for (let i = 0; i < 26; i++) fill(x0 + ((i * 13 + 2 + (Math.floor((tick + i) / 6) % 2)) % w), y0 + ((i * 5 + Math.floor(tick / 2)) % (h - 2)), 1 + (i % 7 === 0), 1 + (i % 7 === 0), "#ffffff");
  }
}
// What lies on the glass, in front of the star: frost in the corners, the star in the drops.
function asGlass(g, P, wx, tick) {
  const [a, b] = P.win, x0 = a + 2, x1 = b - 2, y0 = 1, y1 = AS_TOP - 6, cx = (P.candles[1] + P.candles[2] + 2) >> 1;
  const fill = (x, y, cw, ch, c) => { g.fillStyle = c; g.fillRect(x, y, cw, ch); };
  if (wx.rain) [[4, 4], [11, 9], [9, 1], [-12, 6], [-9, 14], [13, 2], [-15, 11], [8, 15]].forEach(([dx, dy], i) => {
    const x = cx + dx, y = y0 + ((dy + Math.floor(tick / (6 + (i % 3) * 3))) % (y1 - y0 - 4));
    fill(x + 1, y - 3, 1, 3, "#a9c4e0"); // where it ran
    fill(x + 1, y, 1, 1, "#eef7ff"); fill(x, y + 1, 3, 2, "#cfe6ff"); fill(x + 1, y + 3, 1, 1, "#7d98b8");
    fill(x + 1, y + 2, 1, 1, "#ffb52e");
  });
  if (wx.freezing) for (const [ox, sx] of [[x0, 1], [x1 - 1, -1]]) for (const [oy, sy] of [[y0, 1], [y1 - 1, -1]]) {
    for (let i = 0; i < 9; i++) {
      fill(ox + sx * i, oy + sy * (i >> 2), 1, 1, "#f6fcff"); fill(ox + sx * (i >> 2), oy + sy * i, 1, 1, "#f6fcff"); fill(ox + sx * i, oy + sy * i, 1, 1, "#f6fcff");
      for (let j = 0; j < 5 - i; j++) fill(ox + sx * j, oy + sy * i, 1, 1, (i + j) % 2 ? "#d3eaf8" : "#f6fcff");
    }
    fill(ox + sx * 6, oy + sy * 3, 1, 1, "#f6fcff"); fill(ox + sx * 3, oy + sy * 6, 1, 1, "#f6fcff");
  }
}
// The room. F: a frame (asFrame); o: { open doors, tick }.
function asPaint(cv, p, F, tick) {
  const P = AS_PLACES[p.mode], g = cv.getContext("2d"), W = P.W, wx = p.wx, dark = p.scene === "dark", shade = dark ? 0.55 : 0;
  const [wa, wb] = P.win, sill = AS_TOP - 5, cx = (P.candles[1] + P.candles[2] + 2) >> 1;
  g.clearRect(0, 0, W, AS_H);
  asPane(g, P, wx, tick);
  // the star on its cord (its own light, so never shaded)
  g.fillStyle = "#4a3a30"; g.fillRect(cx, 1, 1, 3);
  asStar(g, cx, 10, 8, wx.glow || dark);
  asGlass(g, P, wx, tick);
  // the frame and the sill
  const win = asCells(W);
  asBox(win, wa, 1, wb - 1, 1, "p"); asBox(win, wa, 1, wa + 1, sill, "p"); asBox(win, wb - 2, 1, wb - 1, sill, "p"); // the top row is left for its outline
  if (!wx.hot) { asBox(win, wa + 11, 1, wa + 11, sill - 1, "p"); asBox(win, wb - 12, 1, wb - 12, sill - 1, "p"); }
  asBox(win, wa - 1, sill, wb + (wx.hot ? 5 : 0), sill + 1, "p"); // in the heat a longer sill, for the cat
  if (wx.snow) { asBox(win, wa, sill - 2, wb - 1, sill - 1, "p"); for (let x = wa + 2; x < wb - 6; x += 9) asBox(win, x, sill - 3, x + 4, sill - 3, "p"); }
  asPut(g, win, { shade });
  if (wx.hot) { // the left leaf swung open into the room
    const leaf = asCells(W);
    for (let i = 0; i < 9; i++) { const x = wa - 1 - i, s = i >> 2; if (i === 0 || i === 8) asBox(leaf, x, s, x, sill - s, "p"); else { leaf[s][x] = "p"; leaf[sill - s][x] = "p"; leaf[(sill >> 1)][x] = "p"; leaf[s + 3] && (leaf[s + 3][x] = i % 3 ? "." : "g"); } }
    asPut(g, leaf, { shade });
  }
  // the calendar and the stool
  if (p.mode === "wide") {
    const cal = asCells(W), c = AS_CAL;
    asBox(cal, c.x, c.y, c.x + c.w - 1, c.y + c.h - 2, dark ? "C" : "S");
    for (let d = 1; d <= 24; d++) {
      const x = c.x + 1 + ((d - 1) % 6) * 3, y = c.y + 1 + Math.floor((d - 1) / 6) * 3;
      if (d <= F.open) { asBox(cal, x, y, x + 1, y + 1, "B"); cal[y][x - 0] = "B"; cal[y + 1][x + 1] = "z"; }
      else asBox(cal, x, y, x + 1, y + 1, (d + Math.floor((d - 1) / 6)) % 2 ? "R" : "E");
      if (d === F.leaf) { asBox(cal, x, y, x, y + 1, "B"); asBox(cal, x + 1, y, x + 1, y + 1, "p"); }
    }
    asPut(g, cal, { shade });
    const stool = asCells(W), x = P.stool, y = AS_FEET - AS_STOOL + 1;
    asBox(stool, x - 4, y, x + 4, y + 1, "T"); asBox(stool, x - 3, y + 2, x - 2, AS_FEET, "t"); asBox(stool, x + 2, y + 2, x + 3, AS_FEET, "t"); asBox(stool, x - 1, y + 4, x + 1, y + 4, "t");
    asPut(g, stool, { shade });
  }
  const C = F.cat, cat = () => {
    const layer = asCells(W), rows = AS_CAT[C.pose][C.pose === "walk" ? C.step : 0], w = rows[0].length, x = C.x - (w >> 1), y = C.y - rows.length;
    const flip = C.pose === "sit" ? C.look > 0 : !!C.flip;
    // the head's rows move with a look up or down
    asStamp(layer, rows.slice(5), x, y + 5, flip);
    if (C.pose === "sit" && C.down < 0) asStamp(layer, rows.slice(4, 5), x + C.look, y + 4, flip, { N: "c" }); // the neck stays joined
    asStamp(layer, rows.slice(0, 5), x + (C.pose === "sit" ? C.look : 0), y + (C.pose === "sit" ? C.down : 0), flip);
    if (C.wide && C.pose === "sit") { const ex = x + (C.look > 0 ? 4 : 0) + C.look; for (const d of [1, 3]) { const yy = y + 3 + C.down; layer[yy][ex + d] = "y"; layer[yy - 1][ex + d] = "y"; } }
    asPut(g, layer, { a: C.a, shade: shade * 0.35 });
  };
  if (C.behind) cat();
  // the people
  for (const name of ["guest", "gran", "father", "kid"]) {
    const A = F.who[name];
    if (!A) continue;
    const layer = asCells(W);
    asBody(layer, name, A, wx, false, A.step || 0);
    asPut(g, layer, { a: A.a });
    if (A.step) { const arms = asCells(W); asArms(arms, name, A, wx, false); asPut(g, arms, { a: A.a }); } // passing, arms and all
  }
  if (p.scene === "dark" && C.pose === "sit") cat();
  // the table
  const table = asCells(W), [t0, t1] = P.table;
  asBox(table, t0, AS_TOP, t1 - 1, AS_TOP, "T"); asBox(table, t0, AS_TOP + 1, t1 - 1, AS_TOP + 1, "t");
  for (const x of [t0 + 3, t1 - 5]) asBox(table, x, AS_TOP + 2, x + 1, AS_FEET, "t");
  asPut(g, table, { shade });
  if (p.scene !== "dark" && !C.behind) cat();
  // the candlestick: four white candles in one row, lichen round their feet
  const stick = asCells(W), c0 = P.candles[0], c3 = P.candles[3];
  asBox(stick, c0 - 3, AS_TOP - 1, c3 + 4, AS_TOP - 1, "t");
  for (let i = 0; i < 4; i++) {
    const x = P.candles[i], [, wy] = asWick(p, i);
    asBox(stick, x, wy + 1, x, AS_TOP - 3, "p"); asBox(stick, x + 1, wy + 1, x + 1, AS_TOP - 3, "q");
  }
  for (let x = c0 - 2; x <= c3 + 3; x++) { stick[AS_TOP - 2][x] = x % 3 ? "h" : "M"; if ((x - c0 + 1) % 4 === 0 || x === c3 + 3) stick[AS_TOP - 3][x] = x % 2 ? "M" : "h"; }
  asPut(g, stick, { shade });
  if (p.scene === "dark" && C.pose !== "sit") cat();
  for (let i = 0; i < 4; i++) {
    const [x, y] = asWick(p, i);
    g.fillStyle = "#2e2a2a"; g.fillRect(x, y, 1, 1);
    if (!F.lit[i]) continue;
    g.fillStyle = "rgba(255,196,90,0.2)";
    for (const r of [4, 2]) for (let dy = -r; dy <= r; dy++) { const w = Math.round(Math.sqrt(r * r - dy * dy)); g.fillRect(x + 1 - w, y - 2 + dy, w * 2, 1); }
    g.fillStyle = "#c8601c"; g.fillRect(x, y - 5, 1, 2); g.fillRect(x - 1, y - 3, 1, 2); g.fillRect(x + 2, y - 3, 1, 2); g.fillRect(x + 1, y - 4, 1, 1);
    g.fillStyle = "#ffcf3a"; g.fillRect(x, y - 3, 2, 3);
    g.fillStyle = "#fff6c8"; g.fillRect(x, y - 1, 1, 1);
  }
  // things that stand on the table, then the arms, then what the hands hold
  const paintThings = (list) => {
    for (const it of list) {
      const layer = asCells(W), { x, y } = it;
      const stampAt = (rows, dx, dy) => asStamp(layer, rows, x + dx, y + dy, false);
      if (it.kind === "plate") {
        asBox(layer, x - 4, y + 1, x + 4, y + 1, "p"); asBox(layer, x - 3, y + 2, x + 3, y + 2, "q");
        stampAt(AS_THINGS.heart[0], -4, -1); if (it.hearts > 2) stampAt(AS_THINGS.star[0], -1, -2); stampAt(AS_THINGS.heart[0], 2, -1);
      } else if (it.kind === "pot" || it.kind === "potPour") stampAt(AS_THINGS[it.kind][0], -3, -2);
      else if (it.kind === "cup") stampAt(AS_THINGS.cup[0], -2, -2);
      else if (it.kind === "heart") stampAt(AS_THINGS.heart[0], 0, -1);
      else if (it.kind === "half") asBox(layer, x, y, x + 1, y + 1, "x");
      else if (it.kind === "biscuit") { asBox(layer, x - 2, y, x + 2, y, "x"); asBox(layer, x - 2, y + 1, x + 2, y + 1, "X"); }
      else if (it.kind === "finger") { asBox(layer, x - 0, y - 2, x + 1, y, it.skin); }
      else if (it.kind === "match") {
        const [tx, ty] = it.tip;
        line(layer, x + 1, y, tx, ty, "T");
        layer[ty] && (layer[ty][tx] = "B");
        asPut(g, layer);
        if (it.flame) { g.fillStyle = "#c8601c"; g.fillRect(tx - 1, ty - 2, 3, it.flame > 1 ? 2 : 1); g.fillStyle = "#ffcf3a"; g.fillRect(tx, ty - (it.flame > 1 ? 3 : 2), 1, it.flame > 1 ? 3 : 2); }
        continue;
      } else if (it.kind === "grip") asBox(layer, x, y, x + 1, y + 1, it.skin);
      else if (it.kind === "snuffer") {
        line(layer, it.hand[0] + 1, it.hand[1], x, y - 2, "z");
        asBox(layer, x, y - 2, x + 1, y - 2, "z"); asBox(layer, x - 1, y - 1, x + 2, y, "z");
      } else if (it.kind === "stream") { g.fillStyle = "#8a2f22"; g.fillRect(x, y, 1, 5); g.fillRect(x + 1, y + 3, 1, 2); continue; }
      else if (it.kind === "steam") {
        for (let i = 0; i < 9; i++) { g.fillStyle = "#8c98ab"; const sx = x + (((i + it.step) >> 1) % 2); g.fillRect(sx - 1, y - i, 3, 1); g.fillStyle = "#ffffff"; g.fillRect(sx, y - i, 1, 1); }
        continue;
      } else if (it.kind === "kiss") { asBox(layer, x, y, x + 1, y + 1, "N"); layer[y - 1][x - 1] = "N"; layer[y - 1][x + 2] = "N"; }
      asPut(g, layer, { shade });
    }
  };
  const held = new Set(["grip", "match", "snuffer", "finger", "heart", "half", "kiss"]);
  const under = F.things.filter((it) => it.under), over = F.things.filter((it) => !it.under && !held.has(it.kind));
  paintThings(under);
  paintThings(over.filter((it) => it.tower || it.kind === "cup" || it.kind === "plate" && p.scene !== "evening"));
  for (const name of ["guest", "gran", "father", "kid"]) {
    const A = F.who[name];
    if (!A || A.step) continue;
    const layer = asCells(W);
    asArms(layer, name, A, wx, false);
    asPut(g, layer, { a: A.a });
  }
  paintThings(over.filter((it) => !it.tower && it.kind !== "cup" && !(it.kind === "plate" && p.scene !== "evening")));
  paintThings(F.things.filter((it) => held.has(it.kind)));
  for (const [x, y] of F.wisps) for (let i = 0; i < 8; i++) { g.fillStyle = i % 3 ? "#aab4c6" : "#eef1f6"; g.fillRect(x + [0, 1, 1, 0, -1, -1, 0, 1][i], y + 3 - i, 1, 1); }
}
// Along the bottom of the screen: the star on its cord, and as many fingers as Sundays.
function asPaintWalk(cv, p, step, tick) {
  const g = cv.getContext("2d"), W = AS_PLACES.narrow.W, wx = p.wx;
  g.clearRect(0, 0, W, AS_H);
  const father = asWho(9, 1, { front: [19, 15] }), kid = asWho(36, 1, { front: [47, 30] });
  const who = [["father", father], ["kid", kid]];
  for (const [name, A] of who) { const layer = asCells(W); asBody(layer, name, A, wx, true, step); asPut(g, layer); }
  g.fillStyle = "#4a3a30"; g.fillRect(21, 15, 1, 5); g.fillRect(20, 15, 2, 1);
  asStar(g, 21, 26, 7, true);
  for (const [name, A] of who) { const layer = asCells(W); asArms(layer, name, A, wx, true); asPut(g, layer); }
  const hand = asCells(W);
  // the fingers fan out from the palm, the sky between them
  asBox(hand, 48, 29, 51, 31, "2");
  for (let i = 0; i < p.n; i++) {
    const side = i - (p.n - 1) / 2, base = Math.round(49 + side * 2), tip = Math.round(49 + side * 5);
    for (const d of [0, 1]) line(hand, base + d, 29, tip + d, 21, "2");
  }
  asPut(g, hand);
  if (wx.cold && tick % 8 < 4) for (const [x, y] of [[15, 18], [39, 25]]) {
    g.fillStyle = "#8c98ab"; g.fillRect(x, y + 1, 5, 2); g.fillRect(x + 1, y, 3, 4);
    g.fillStyle = "#f2f5fa"; g.fillRect(x + 1, y + 1, 3, 2);
  }
}

// ---- the stage on a card, or along the bottom of the screen
function asMode(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 2 * AS_H + 4);
  for (const mode of ["wide", "mid"]) {
    const w = 2 * AS_PLACES[mode].W;
    const list = blankFirst(upperCards(cards, w, 0.9), { w, up: 2 * AS_H });
    if (list.length) return { mode, el: list[0].el };
  }
  return { mode: "narrow", el: null };
}
const asCanvas = (parent, mode) => {
  let cv = parent.querySelector("canvas");
  if (!cv || cv.width !== AS_PLACES[mode].W) {
    parent.innerHTML = `<canvas width="${AS_PLACES[mode].W}" height="${AS_H}" style="display:block;width:${2 * AS_PLACES[mode].W}px;height:${2 * AS_H}px;image-rendering:pixelated"></canvas>`;
    cv = parent.firstChild;
  }
  return cv;
};
// What the canvas says it shows (the tests read it).
function asTell(cv, p, F) {
  const kid = F.who.kid, has = (k) => F.things.some((it) => it.kind === k);
  Object.assign(cv.dataset, {
    as: "room", mode: p.mode, scene: p.scene, t: Math.round(F.t), n: p.n, lit: F.lit.filter(Boolean).length, star: p.wx.glow || p.scene === "dark" ? "lit" : "pale",
    open: F.open, finger: F.finger, shake: F.shake, match: has("match") ? 1 : 0, snuffer: has("snuffer") ? 1 : 0, wisp: F.wisps.length, kiss: has("kiss") ? 1 : 0,
    tower: F.tower || 0, taken: F.things.some((it) => it.taken) ? 1 : 0, heart: has("heart") ? 1 : 0, half: has("half") ? 1 : 0,
    cat: F.cat.pose, catx: F.cat.x, guest: F.who.guest ? 1 : 0, gran: F.who.gran ? 1 : 0, people: Object.keys(F.who).length, stool: kid && kid.fy < AS_FEET ? 1 : 0, sigh: kid && kid.mouth === "sigh" ? 1 : 0,
    wx: Object.keys(p.wx).filter((k) => p.wx[k] === true).join(" "),
  });
}

async function asRoom(run, ctx, D, mode, el) {
  const k = D.st.seq && D.st.seq.phase === ctx.phase && D.st.seq.rising === ctx.rising ? D.st.seq.k : 0;
  const p = planOf(ctx, D.st, mode, k);
  const R = run.asv || (run.asv = { d: null, mode });
  R.p = p;
  R.F = asFrame(p, 0);
  R.tick = R.tick || 0;
  if (!R.d || R.d.dead) {
    R.d = run.decorate({
      id: "as-room", zone: "centre-top", at: 0.5, w: 2 * AS_PLACES[mode].W, h: 2 * AS_H, inset: 0, sink: 2, data: { el },
      pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
      draw(box) {
        const cv = asCanvas(box.el, mode);
        asPaint(cv, R.p, R.F, R.tick);
        asTell(cv, R.p, R.F);
      },
      grow: (box) => fadeIn(box, 700),
    });
  }
  for (let t = 0; t <= p.dur; t += 125) {
    R.F = asFrame(p, t);
    R.tick += 1;
    for (const b of R.d ? boxesOf(R.d) : []) { const cv = asCanvas(b.el, mode); asPaint(cv, p, R.F, R.tick); asTell(cv, p, R.F); }
    if (t >= p.dur * 0.75) diaryMark(D, "seq", { phase: ctx.phase, rising: ctx.rising, k: k + 1 });
    if (p.scene === "light" && R.F.lit[0]) { diaryMark(D, "lit"); diaryMark(D, "out", false); }
    if (p.relight && R.F.lit[p.n - 1]) diaryMark(D, "out", false);
    if (p.scene === "snuff" && !R.F.lit[0]) diaryMark(D, "out");
    if (p.scene === "calendar" && p.dom && R.F.open >= p.dom) diaryMark(D, "door");
    if (p.scene === "dark" && R.F.cat.pose === "lie") diaryMark(D, "lay");
    if (!(await run.sleep(125))) return;
  }
  await run.sleep(600);
}

// No card: the two walk along the bottom of the screen with the star.
async function asWalk(run, ctx) {
  const p = planOf(ctx, {}, "narrow"), w = 2 * AS_PLACES.narrow.W;
  const from = 6, to = Math.max(from + 40, innerWidth - w - 6), speed = Math.max(24, (to - from) / 40);
  const el = document.createElement("div");
  el.dataset.sfActor = "advent-star";
  el.dataset.sfFixed = "1";
  el.style.cssText = `position:fixed;left:0;bottom:0;width:${w}px;height:${2 * AS_H}px;pointer-events:none;opacity:0;transform:translateX(${from}px)`;
  run.stage.appendChild(el);
  const cv = asCanvas(el, "narrow");
  Object.assign(cv.dataset, { as: "walk", mode: "narrow", n: p.n, fingers: p.n, star: "lit", wx: Object.keys(p.wx).filter((k) => p.wx[k] === true).join(" ") });
  const dur = Math.round(((to - from) / speed) * 1000);
  const done = () => el.remove();
  asPaintWalk(cv, p, 0, 0);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: "forwards" }).finished.catch(() => {});
  if (!(await run.sleep(900))) return done();
  run.fx(el, [{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], { duration: dur, fill: "forwards" }).finished.catch(() => {});
  for (let t = 0; t < dur; t += 200) {
    asPaintWalk(cv, p, 1 + (Math.floor(t / 400) % 2), t / 200);
    if (!(await run.sleep(200))) return done();
  }
  asPaintWalk(cv, p, 0, 0);
  if (!(await run.sleep(900))) return done();
  run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }).finished.catch(() => {});
  if (!(await run.sleep(900))) return done();
  done();
}

async function adventSe(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "adventSe");
  const at = run.asv ? { mode: run.asv.mode, el: null } : asMode(run);
  if (at.mode === "narrow") return asWalk(run, ctx);
  await asRoom(run, ctx, D, at.mode, at.el);
}

defineSeason({
  id: "advent-se",
  name: "Advent (Sweden)",
  aka: ["Första advent", "Andra advent", "Tredje advent", "Fjärde advent"],
  since: "0.3.7",
  cultures: ["sweden"],
  date: DATE.weekdaysBefore(12, 25, 0, [4, 3, 2, 1]),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: adventSe,
  art: AS_ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the room with the candlestick", id: "as-room", min: 1 },
  },
  internals: {
    AS_ART, AS_PAL, AS_HEADS, AS_CAT, AS_HEIGHTS, AS_PLACES, AS_DUR, sceneOf: asSceneOf, asPick, asSunday, asLooks, planOf, asFrame, asWick,
  },
});
