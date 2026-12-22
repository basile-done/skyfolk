// vloggeln-nl: Vlöggeln in Ootmarsum, Easter Sunday and Monday (small hours and dawn: eight men in beige raincoats and hats sing and walk round the church; morning: three horse wagons bring wood to the pile; afternoon: the eight join hands by the pile and lead a long chain through a house and on; dusk: small children are lifted three times; evening: a quiet walk home, the pile standing)
//
// One play() is one scene, picked by the time of day (plan(); the unit tests
// pin it down). The date keeps only the wagons seen in the morning, so the
// pile never gets lower. The chain is one set of animations made in the same
// step: one speed, one pitch, so hand stays in hand; townsfolk appear only
// behind the last one.

// ---- art
const VL_PAL = {
  ...PAL, C: "#cdb58c", q: "#a8906a", h: "#4a3526", H: "#2b1f18", // coat, its shade, hat, hat band
  B: "#a8553a", c: "#7d3e2c", V: "#4d5564", U: "#b98a6a", L: "#ffd98a", K: "#2b2b33", // brick, roofs, walls, windows
  m: "#6a4a2a", t: "#8b6238", p: "#c99a63", M: "#4a3320", // wood
  z: "#7a4b2b", Z: "#3a2416", G: "#3f7a4a", j: "#c7ccd4", // horse, cart
  f: "#4f8a5b", i: "#7a4a78", x: "#b5623a", // jackets
};

// A grown-up, 12 × 18, facing right. Frames: 0-3 walk hand in hand (arms out
// to both edges), 4 stand hand in hand, 5 stand, arms down, 6 joined hands
// raised, 7 both arms up (lifting), 8-11 walk, arms down, 12 wave.
const LEGS = [
  ["...kk..kk...", "...kk..kk...", "...kk..kk...", "..kkk..kkk.."],
  ["...kkkkkk...", "..kk....kk..", "..kk....kk..", ".kkk....kkk."],
  ["....kkkk....", "....kkk.....", "....kk......", "....kkk....."],
  ["...kkkkkk...", "...kk...kk..", "..kk.....kk.", "..kkk....kkk"],
];
function man(o, arms, leg) {
  const g = grid(12, 18), [P, H] = pen(g), J = o.J, j = o.j;
  if (o.hat) { H(4, 7, 0, "h"); H(3, 8, 1, "h"); H(3, 8, 2, "H"); H(1, 10, 3, "h"); }
  else { H(4, 7, 1, o.hair); H(3, 8, 2, o.hair); H(3, 8, 3, o.hair); if (o.long) for (let y = 4; y < 8; y++) P(3, y, o.hair); }
  for (let y = 4; y <= 6; y++) H(4, 8, y, "s");
  P(3, 4, o.hat ? "a" : o.hair); P(7, 4, "k");
  H(5, 6, 7, "s");
  const hem = o.hat ? 14 : 12;
  for (let y = 8; y <= hem; y++) { H(3, 8, y, J); P(3, y, j); }
  if (o.hat) { for (let y = 9; y <= 14; y += 2) P(6, y, "q"); if (o.blow) { P(2, 13, J); P(2, 14, J); P(1, 14, J); } }
  else if (o.blow) { P(2, 11, J); P(1, 11, J); }
  LEGS[leg].forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== "." && 14 + y > hem) P(x, 14 + y, ch); }));
  const arm = (pts) => pts.forEach(([x, y], i) => P(x, y, i === pts.length - 1 ? "s" : j));
  if (arms === "link") { arm([[2, 9], [1, 10], [0, 10]]); arm([[9, 9], [10, 10], [11, 10]]); }
  else if (arms === "join") { arm([[2, 8], [1, 6], [1, 5], [0, 4]]); arm([[9, 8], [10, 6], [10, 5], [11, 4]]); }
  else if (arms === "lift") { arm([[2, 8], [2, 6], [2, 4], [2, 2]]); arm([[9, 8], [9, 6], [9, 4], [9, 2]]); }
  else { arm([[2, 9], [2, 10], [2, 11], [2, 12]]); arm(arms === "wave" ? [[9, 8], [10, 7], [10, 6], [10, 4]] : [[9, 9], [9, 10], [9, 11], [9, 12]]); }
  return out(g);
}
const sheet = (o) => [
  ...[0, 1, 0, 3].map((l) => man(o, "link", l)), man(o, "link", 0), man(o, "down", 0), man(o, "join", 0), man(o, "lift", 0),
  ...[0, 1, 2, 3].map((l) => man(o, "down", l)), man(o, "wave", 0),
];
const F = { walk: 0, hands: 4, stand: 5, joined: 6, lift: 7, free: 8, wave: 12 };
const FOLK = {
  poaskearl: { hat: true, J: "C", j: "q" },
  a: { J: "u", j: "u", hair: "a" }, b: { J: "f", j: "f", hair: "H", long: true },
  c: { J: "i", j: "i", hair: "y" }, d: { J: "x", j: "x", hair: "b" },
};
const PEOPLE = Object.fromEntries(Object.entries(FOLK).flatMap(([k, o]) => [[k, sheet(o)], [`${k}Blow`, sheet({ ...o, blow: true })]]));
// Snow on the head, and drops of rain on the head and shoulders.
const SNOW = snowTop(PEOPLE.poaskearl, { rel: true }), SNOWF = snowTop(PEOPLE.a, { rel: true });
const DROPS = PEOPLE.poaskearl.map(() => Array.from({ length: 20 }, (_, y) => Array.from({ length: 14 }, (_, x) => ([[5, 2], [9, 3], [3, 9], [10, 10]].some(([a, b]) => a === x && b === y) ? "g" : ".")).join("")));

// A small child, 10 × 12: 0 stands, 1 is held up.
function child(J, up) {
  const g = grid(10, 12), [P, H] = pen(g);
  H(3, 6, 0, "a"); H(2, 7, 1, "a");
  for (let y = 2; y <= 4; y++) H(3, 6, y, "s");
  P(2, 2, "a"); P(6, 2, "k");
  for (let y = 5; y <= 8; y++) H(3, 6, y, J);
  for (let y = 9; y <= 10; y++) { P(3, y, "u"); P(6, y, "u"); }
  H(2, 3, 11, "k"); H(6, 7, 11, "k");
  if (up) { for (const [x, y] of [[2, 5], [1, 4], [7, 5], [8, 4]]) P(x, y, J); P(1, 3, "s"); P(8, 3, "s"); }
  else { for (const y of [6, 7]) { P(2, y, J); P(7, y, J); } P(2, 8, "s"); P(7, 8, "s"); }
  return out(g);
}
const KIDS = { red: [child("r", false), child("r", true)], yellow: [child("y", false), child("y", true)] };

// A farm wagon behind a horse, 44 × 18, facing right: frames 0-3 loaded, 4-7
// empty; the horse's legs step and the spokes turn.
function wagon(f, load) {
  const g = grid(44, 18), [P, H, V] = pen(g);
  if (load) for (let x = 2; x <= 21; x++) for (let y = 3 + ((x * 7) % 3); y < 9; y++) P(x, y, "mtMtpm"[(x * 5 + y * 3) % 6]);
  H(1, 23, 9, "G"); H(1, 23, 10, "G"); H(1, 23, 11, "Z"); V(1, 7, 11, "Z"); V(23, 7, 11, "Z");
  H(23, 29, 11, "Z"); // the shaft
  for (const cx of [6, 18]) {
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const r = x * x + y * y; if (r <= 18 && r >= 9) P(cx + x, 13 + y, "Z"); }
    for (let k = -2; k <= 2; k++) if (f % 2) { P(cx + k, 13 + k, "p"); P(cx + k, 13 - k, "p"); } else { P(cx + k, 13, "p"); P(cx, 13 + k, "p"); }
    P(cx, 13, "k");
  }
  for (let y = 7; y <= 11; y++) H(28, 38, y, "z");
  for (let y = 4; y <= 7; y++) H(36 + (7 - y) % 2, 39, y, "z");
  H(37, 42, 2, "z"); H(37, 43, 3, "z"); H(40, 43, 4, "z"); P(38, 1, "z"); P(40, 3, "k");
  V(35, 4, 7, "Z"); V(36, 3, 5, "Z"); V(27, 7, 13, "Z"); P(26, 12, "Z");
  const step = [[0, 0, 0, 0], [1, -1, 1, -1], [0, 0, 0, 0], [-1, 1, -1, 1]][f % 4];
  [29, 31, 35, 37].forEach((x, i) => { V(x, 12, 13, "z"); V(x + step[i], 14, 16, "z"); P(x + step[i], 17, "k"); });
  return out(g);
}
const WAGON = [0, 1, 2, 3, 4, 5, 6, 7].map((f) => wagon(f % 4, f < 4));
const BUNDLE = [["t..p..m.t.", "tmmttmmttm", "mtmmtmtmtp", "tmmttmmttm", ".t..m..p.."]];

// The wood pile, 34 × 24, three heights; then the same with snow.
function pile(level) {
  const g = grid(34, 24), [P] = pen(g), top = [13, 7, 1][level];
  for (let y = top; y < 24; y++) {
    const half = Math.round(4 + 12 * Math.sqrt((y - top) / (23 - top)));
    for (let x = 17 - half; x < 17 + half; x++) P(x, y, "mtMtpmMt"[(((x + 3) * 31) ^ ((y + 5) * 17) ^ (x * y)) % 8]);
  }
  return out(g);
}
const piles = [0, 1, 2].map(pile);
const PILE = [...piles, ...piles.map((r) => roofSnow(r, "mtMp"))];
// The church, 34 × 36: a tower with a pointed roof and a nave. Frames: unlit,
// lit, then both with snow.
function church(lit) {
  const g = grid(34, 36), [P, H] = pen(g), w = lit ? "L" : "K";
  for (let y = 0; y <= 10; y++) H(7 - Math.round(y / 2), 8 + Math.round(y / 2), y, "V");
  for (let y = 11; y < 36; y++) H(3, 12, y, "U");
  for (const y of [14, 15, 16, 17]) H(6, 9, y, w);
  for (let y = 31; y < 36; y++) H(6, 9, y, "a");
  for (let y = 17; y <= 23; y++) H(13, 31 + Math.min(2, Math.floor((y - 17) / 3)), y, "V");
  for (let y = 24; y < 36; y++) H(13, 32, y, "U");
  for (const x of [15, 21, 27]) for (let y = 26; y <= 31; y++) H(x, x + 2, y, w);
  return out(g);
}
const CHURCH = [church(false), church(true), roofSnow(church(false), "V"), roofSnow(church(true), "V")];
// A gable house with an open door, 22 × 30; frames as the church's.
function house(lit) {
  const g = grid(22, 30), [, H] = pen(g);
  [[9, 12], [7, 14], [5, 16], [3, 18]].forEach(([a, b], i) => { for (let y = i * 3; y < i * 3 + 3; y++) H(a, b, y, "B"); H(a, b, i * 3, "c"); });
  for (let y = 12; y < 30; y++) H(2, 19, y, "B");
  for (const y of [7, 8, 9]) H(9, 12, y, lit ? "L" : "K");
  H(5, 16, 13, "c");
  for (let y = 14; y < 30; y++) H(6, 15, y, "K");
  return out(g);
}
const HOUSE = [house(false), house(true), roofSnow(house(false), "Bc"), roofSnow(house(true), "Bc")];
const SONG = [["..k..", "...k.", "k..k.", "...k.", "..k.."]];

const art = (frames, o = {}) => ({ frames, pal: VL_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, v]) => [k, art(v)])),
  ...Object.fromEntries(Object.entries(KIDS).map(([k, v]) => [k, art(v)])),
  snow: art(SNOW, { ring: false }), snowFolk: art(SNOWF, { ring: false }), drops: art(DROPS, { ring: false }),
  wagon: art(WAGON), bundle: art(BUNDLE), pile: art(PILE), church: art(CHURCH), house: art(HOUSE), song: art(SONG),
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
const SCENES = ["kerkgang", "kerkgang", "houtwagens", "sliert", "optillen", "avond"]; // by cell(ctx)
const PITCH = 24, EIGHT = 8, SPEED = 55;
const levelOf = (wagons) => (wagons >= 3 ? 2 : wagons >= 1 ? 1 : 0);
function plan(ctx, st = {}) {
  const c = cell(ctx), f = ctx.family, scene = SCENES[c], wild = WILD(f);
  return {
    scene, cell: c, wagons: st.wagons || 0,
    pile: c === 2 ? levelOf(st.wagons || 0) : c >= 3 ? 2 : 0,
    pace: wild ? 1.3 : ctx.band === "hot" ? 0.85 : 1,
    blow: wild || windOf(ctx) === 2,
    lit: lampsLit(ctx), snow: f === "snow", wet: f === "rain" || f === "storm", dim: f === "fog",
    children: scene === "optillen" || scene === "avond",
  };
}
// The free stretches of a card [l, r] beside a box { x, w } (null: none), 8 px
// off it: [a, b] left and right of it.
function sides(l, r, box, m = 8) {
  if (!box) return { left: [l, l], right: [l, r] };
  return { left: [l, Math.max(l, box.x - m)], right: [Math.min(r, box.x + box.w + m), r] };
}
// Where n stand, `pitch` apart, beside the box: the wider side first, from
// the box outwards, the rest on the other side; no one where there is no room.
// → [{ x, s }] (s: -1 left of the box, 1 right of it).
function places(l, r, box, n, pitch = PITCH) {
  const z = sides(l, r, box), list = [-1, 1].map((s) => ({ s, iv: s < 0 ? z.left : z.right })).sort((a, b) => b.iv[1] - b.iv[0] - (a.iv[1] - a.iv[0]));
  const res = [];
  for (const { s, iv } of list) for (let k = 0; res.length < n && (k + 1) * pitch <= iv[1] - iv[0]; k++) res.push({ x: s < 0 ? iv[1] - pitch * (k + 0.5) : iv[0] + pitch * (k + 0.5), s });
  return res;
}
// The chain's line: k stand in a row from `start` in direction d (the leader
// furthest), the rest come on behind at `start`, one pitch of walking apart.
// → per member: { x, delay (s of walking, in px) }.
function lineUp(start, d, k, n, pitch = PITCH) {
  return Array.from({ length: n }, (_, i) => (i < k ? { x: start + d * pitch * (k - 1 - i), wait: 0 } : { x: start, wait: pitch * (i - k + 1) }));
}

// ---- on the cards
const phoneOf = () => innerWidth < 600;
const legY = (c) => c.top - (c.cap ? 2 : 0);
function homeCard(run) {
  const W = run.vl, all = DECOR.forDecor(run.owner), kept = W.home && all.find((c) => c.el === W.home);
  if (kept) return kept;
  const up = upperCards(all, 150), own = ownCard(run);
  // a card wide enough for the eight beside a house or the pile, else any
  const wide = up.filter((q) => q.width >= 340 && q.room >= 70 && q.el !== own);
  const c = blankFirst(wide, { w: 300, up: 40 })[0] || pickCard(up, 150, { room: 64, own });
  if (c) W.home = c.el;
  return c;
}
// A decoration of the show by id on card c, kept while the scene wants it.
function decor(X, id, c, sp, frame, o = {}) {
  const { run } = X, W = run.vl, had = W.decor[id];
  W.want.add(id);
  if (propLive(had) && !had.leaving && had.data.card === c.el) {
    if (had.data.f !== frame) { had.data.f = frame; DECOR.redraw(had); }
    return had;
  }
  return (W.decor[id] = run.decorate({
    id, zone: "centre-top", at: o.at, w: sp.w, h: sp.h, sink: 2, inset: 4, pick: onCardEl(c.el),
    data: { f: frame, card: c.el, dim: !!X.p.dim },
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); box.el.style.opacity = box.data.dim ? "0.85" : "1"; },
    grow: fadeIn, leave: fadeOut, keep: () => run.vl.want.has(id),
  }));
}
const houseFrame = (p) => (p.lit ? 1 : 0) + (p.snow ? 2 : 0);
const boxOf = (d) => (propLive(d) ? firstBox(d) : null);

// The actor the live self-test looks for: one of the eight.
const MAN = { name: "poaskearl" };
// An actor of the show, dressed for the weather.
function figure(X, C, who, name, o = {}) {
  const { run, p, S, look } = X, man = who === "poaskearl";
  const a = C.actor(S[p.blow ? `${who}Blow` : who], name || (man ? MAN.name : who), {
    dress: (el) => {
      LOOKS.dress(run, el, look, {
        strips: { snow: man ? S.snow : S.snowFolk }, mouth: [6, 12], brow: [5, 8],
        umbrella: o.brolly ? [-2, -20] : null,
      });
      if (p.wet && !(o.brolly && look.acc === "umbrella")) run.wear(el, S.drops, null, null, "drops");
    },
  });
  a.el.style.opacity = "0";
  return a;
}
function kidActor(C, X, colour) {
  const a = C.actor(X.S[colour], "child");
  a.el.style.opacity = "0";
  return a;
}
const show = (C, a, x, y, f, d, ms = 500) => {
  C.place(a, x, y, d);
  C.pose(a, f, d);
  return C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
};
const vanish = (C, a, ms = 400) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
// Walk to x, hands free or in hand (from: the walk's first frame), then stand.
async function go(C, a, x, speed, from = F.free, stand = F.stand) {
  const d = Math.sign(x - a.x) || a.d, x0 = a.x;
  if (Math.abs(x - x0) < 2) return true;
  C.cycle(a, from, 4, 520, d);
  a.x = x;
  const ok = await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], (Math.abs(x - x0) / speed) * 1000);
  if (ok) C.pose(a, stand, d);
  return ok;
}
const stage = (X, leg, script) => castPass(X.run, { legs: leg ? [leg] : null }, script);
// The card as a leg, or the bottom edge of the screen.
const ground = (c) => (c ? { c, l: c.l + 4, r: c.r - 4, y: legY(c), x0: c.l + 4, x1: c.r - 4 } : { c: null, l: 8, r: innerWidth - 8, y: innerHeight - 2, x0: 8, x1: innerWidth - 8 });
const legOf = (G) => (G.c ? { c: G.c, x0: G.x0, x1: G.x1, y: G.y } : null);
const centred = (G, n, pitch) => { const m = Math.min(n, Math.floor((G.r - G.l) / pitch)), x0 = (G.l + G.r - m * pitch) / 2; return Array.from({ length: m }, (_, i) => ({ x: x0 + pitch * (i + 0.5), s: 1 })); };

// ---- the scenes
// The eight by the church sing, walk round behind it and sing again.
async function kerkgang(X) {
  const { run, p, S } = X, c = homeCard(run), G = ground(c);
  const box = c ? boxOf(decor(X, "kerk", c, S.church, houseFrame(p), { at: 0.1 })) : null;
  const at = box ? places(G.l, G.r, box, EIGHT) : centred(G, EIGHT, PITCH + 2);
  return stage(X, legOf(G), async (C) => {
    const M = at.map((q) => ({ ...q, a: figure(X, C, "poaskearl") }));
    const face = (m) => (box ? -m.s : 1);
    await $(Promise.all(M.map((m) => show(C, m.a, m.x, G.y, F.stand, face(m)))));
    const sing = async () => {
      const notes = M.filter((_, i) => i % 3 === 1).map((m) => {
        const img = run.wear(m.a.el, S.song, m.a.w - 8, -8, "song");
        run.fx(img, [{ opacity: 0 }, { opacity: 1 }, { opacity: 1 }, { opacity: 0 }], { duration: 2600, fill: "both" });
        return img;
      });
      const ok = await C.wait(2700);
      notes.forEach((n) => n.remove());
      return ok;
    };
    await $(sing());
    const speed = 45 * p.pace;
    if (!box) {
      // no church: along the edge of the screen and back
      await $(Promise.all(M.map((m) => go(C, m.a, m.x + 60, speed))));
      await $(sing());
      return Promise.all(M.map((m) => vanish(C, m.a)));
    }
    const flank = (s) => (s < 0 ? box.x + 6 : box.x + box.w - 6);
    // into the church's flank, the nearest first; fading as each gets there
    await $(Promise.all(M.map(async (m) => {
      await $(go(C, m.a, flank(m.s), speed));
      return vanish(C, m.a, 250);
    })));
    await $(C.wait(700));
    const other = places(G.l, G.r, box, 2 * EIGHT);
    const all = [-1, 1].find((s) => s !== M[0].s && other.filter((q) => q.s === s).length >= M.length && M.every((m) => m.s === M[0].s));
    const to = all ? other.filter((q) => q.s === all).slice(0, M.length) : M.map((m) => ({ x: m.x, s: m.s }));
    // out again, the one with the furthest place first
    const order = M.map((m, i) => i).sort((i, j) => Math.abs(to[j].x - flank(to[j].s)) - Math.abs(to[i].x - flank(to[i].s)));
    await $(Promise.all(order.map(async (i, k) => {
      const m = M[i], q = to[i];
      await $(C.wait((k * PITCH * 1000) / speed));
      await $(show(C, m.a, flank(q.s), G.y, F.stand, q.s, 250));
      m.s = q.s;
      await $(go(C, m.a, q.x, speed));
      C.pose(m.a, F.stand, face(m));
      return true;
    })));
    await $(sing());
    return Promise.all(M.map((m) => vanish(C, m.a)));
  });
}

// Three wagons, one after another, each forked onto the pile.
async function houtwagens(X) {
  const { run, p, S, D } = X, c = homeCard(run), G = ground(c);
  const d = c ? decor(X, "stapel", c, S.pile, p.pile + (p.snow ? 3 : 0), { at: 0.1 }) : null, box = boxOf(d);
  const z = sides(G.l, G.r, box), s = box ? (z.right[1] - z.right[0] >= z.left[1] - z.left[0] ? 1 : -1) : 1;
  const edge = box ? (s > 0 ? z.right[0] : z.left[1]) : (G.l + G.r) / 2 - 80, far = s > 0 ? G.r : G.l;
  const clamp = (x) => Math.min(G.r - 30, Math.max(G.l + 30, x));
  return stage(X, legOf(G), async (C) => {
    const man = figure(X, C, "a", "forker");
    await $(show(C, man, edge + s * 12, G.y, F.stand, s));
    const speed = 62 * p.pace;
    for (let i = 0; i < 3; i++) {
      const w = C.actor(S.wagon, "wagon");
      w.el.style.opacity = "0";
      const stop = clamp(edge + s * (28 + 46)), from = clamp(far - s * 46);
      const start = (from - stop) * s > 20 ? from : stop;
      await $(show(C, w, i ? start : stop + (start - stop) * 0.3, G.y, 1, -s, 400));
      C.cycle(w, 0, 4, 520 / p.pace, -s);
      const x0 = w.x;
      w.x = stop;
      await $(C.move(w.el, [C.at(w, x0, G.y), C.at(w, stop, G.y)], Math.max(300, (Math.abs(stop - x0) / speed) * 1000)));
      C.pose(w, 1, -s);
      for (let k = 0; k < 2; k++) {
        C.pose(man, F.lift, s);
        await $(C.wait(350));
        C.pose(man, F.stand, -s);
        const to = { x: box ? box.x + box.w / 2 : edge - s * 34, y: box ? box.y + box.h - 10 - 12 * p.pile : G.y };
        await $(C.toss(S.bundle, 0, { x: stop + s * 22, y: G.y - 24 }, to, 26, 650));
        C.pose(man, F.stand, s);
      }
      C.pose(w, 5, -s);
      if (X.D.st.wagons === undefined || i + 1 > X.D.st.wagons) diaryMark(D, "wagons", i + 1);
      if (d) propSet(run, d, levelOf(D.st.wagons) + (p.snow ? 3 : 0), false);
      await $(C.wait(300));
      C.cycle(w, 4, 4, 520 / p.pace, s);
      w.x = start;
      await $(C.move(w.el, [C.at(w, stop, G.y), C.at(w, start, G.y)], Math.max(300, (Math.abs(start - stop) / speed) * 1000)));
      await $(vanish(C, w, 300));
      w.el.remove();
    }
    return vanish(C, man);
  });
}

// The chain: the eight join hands by the pile and set off; townsfolk link on
// behind; in at one door and, in the same order, out of the next.
async function sliert(X) {
  const { run, p, S } = X, c = homeCard(run), G = ground(c);
  const pileD = c ? decor(X, "stapel", c, S.pile, 2 + (p.snow ? 3 : 0), { at: 0.05 }) : null;
  const doorD = c ? decor(X, "poort-a", c, S.house, houseFrame(p), { at: 0.95 }) : null;
  const pb = boxOf(pileD), db = boxOf(doorD);
  const d = pb && db ? Math.sign(db.x - pb.x) || 1 : pb && c ? (pb.x + pb.w / 2 < (c.l + c.r) / 2 ? 1 : -1) : 1;
  const start = pb ? (d > 0 ? pb.x + pb.w + 14 : pb.x - 14) : c ? (d > 0 ? G.l + 8 : G.r - 8) : 24;
  const end = db ? db.x + db.w / 2 : c ? (d > 0 ? G.r - 8 : G.l + 8) : innerWidth + 30;
  // the second house: the nearest other card below, else any other
  let next = null;
  if (c) {
    const others = DECOR.forDecor(run.owner).filter((q) => q.el !== c.el && q.el !== ownCard(run) && q.width >= 150 && q.top < innerHeight - 20 && q.room >= 56);
    const kept = others.find((q) => q.el === run.vl.next);
    next = kept || blankFirst(others.sort((a, b) => (a.top < c.top) - (b.top < c.top) || Math.abs(a.top - c.top) - Math.abs(b.top - c.top)), { w: S.house.w, up: S.house.h })[0] || null;
    run.vl.next = next && next.el;
  }
  const passB = next ? ground(DECOR.forPass(run.owner).find((q) => q.el === next.el) || next) : null;
  const doorB = next ? boxOf(decor(X, "poort-b", next, S.house, houseFrame(p), { at: d > 0 ? 0.9 : 0.1 })) : null;
  let B = null;
  if (passB && doorB) {
    const x0 = doorB.x + doorB.w / 2, x1 = x0 - passB.l > passB.r - x0 ? passB.l + 10 : passB.r - 10;
    B = { x0, x1, y: passB.y, d: Math.sign(x1 - x0) || 1 };
  }
  const n = EIGHT + (phoneOf() ? 3 : 8), room = Math.max(0, (end - start) * d - 20);
  const k = Math.min(EIGHT, Math.max(1, Math.floor(room / PITCH) + 1)), line = lineUp(start, d, k, n);
  const speed = SPEED * p.pace;
  return stage(X, legOf(G), async (C) => {
    const M = line.map((q, i) => ({ ...q, a: figure(X, C, i < EIGHT ? "poaskearl" : "abcd"[i % 4], i < EIGHT ? "poaskearl" : "townsfolk") }));
    M.forEach((m, i) => { C.place(m.a, m.x, G.y, d); C.pose(m.a, i < k ? F.stand : F.hands, d); });
    // the eight stand by the pile and take hands
    await $(Promise.all(M.slice(0, k).map((m) => C.move(m.a.el, [{ opacity: 0 }, { opacity: 1 }], 500))));
    await $(C.wait(700));
    M.slice(0, k).forEach((m) => C.pose(m.a, F.hands, d));
    await $(C.wait(1400));
    // one step for all: one speed, one pitch
    M.forEach((m) => C.cycle(m.a, F.walk, 4, 560 / p.pace, d));
    await $(Promise.all(M.map((m, i) => walkChain(C, run, m, i < k, { d, y: G.y, end, B, speed }))));
    return true;
  });
}
// One link of the chain: along the first leg to `end`, then (B) from the
// second door on to B.x1; faded in and out at each end.
function walkChain(C, run, m, standing, o) {
  const { d, y, end, B, speed } = o, a = m.a, FADE = 14;
  const legs = [{ x0: m.x, x1: end, y, d, in: !standing }];
  if (B) legs.push({ x0: B.x0, x1: B.x1, y: B.y, d: B.d, in: true });
  const total = legs.reduce((s, g) => s + Math.abs(g.x1 - g.x0), 0) || 1;
  const kf = [], flip = [];
  let run0 = 0;
  for (const g of legs) {
    const len = Math.abs(g.x1 - g.x0), dir = Math.sign(g.x1 - g.x0) || g.d, f = Math.min(FADE, len / 2);
    const at = (px, op) => ({ ...C.at(a, g.x0 + dir * px, g.y), opacity: op, offset: Math.min(1, (run0 + px) / total) });
    kf.push(at(0, g.in ? 0 : 1), at(f, 1), at(len - f, 1), at(len, 0));
    const t = { transform: g.d < 0 ? "scaleX(-1)" : "scaleX(1)" };
    flip.push({ ...t, offset: Math.min(1, run0 / total) }, { ...t, offset: Math.min(1, (run0 + len) / total) });
    run0 += len;
  }
  const ms = (total / speed) * 1000, delay = (m.wait / speed) * 1000;
  run.fx(a.el.fl, flip, { duration: ms, delay, fill: "both" });
  a.x = legs[legs.length - 1].x1;
  return C.move(a.el, kf, ms, "linear", delay);
}

// The square's places beside the house: the eight hand in hand, on the wider
// side from the house outwards (any that do not fit there on the other), and
// up to three families (FAM px each) where room is left, the other side
// first. → { xs, fx } (their middles).
const FAM = 30;
function square(l, r, box) {
  const z = sides(l, r, box), len = (v) => v[1] - v[0];
  const s = len(z.right) >= len(z.left) ? 1 : -1, wide = s > 0 ? z.right : z.left, narrow = box ? (s > 0 ? z.left : z.right) : [l, l];
  const at = (side, iv, from, w) => (side > 0 ? iv[0] + from + w / 2 : iv[1] - from - w / 2);
  const here = Math.min(EIGHT, Math.floor(len(wide) / PITCH)), there = Math.max(0, Math.min(EIGHT - here, Math.floor(len(narrow) / PITCH)));
  const a = Math.min(3, Math.floor((len(narrow) - there * PITCH) / FAM)), b = Math.max(0, Math.min(3 - a, Math.floor((len(wide) - here * PITCH) / FAM)));
  const row = (n, side, iv, from, w) => Array.from({ length: n }, (_, i) => at(side, iv, from + i * w, w));
  return {
    xs: [...row(here, s, wide, 0, PITCH), ...row(there, -s, narrow, 0, PITCH)],
    fx: [...row(a, -s, narrow, there * PITCH, FAM), ...row(b, s, wide, here * PITCH, FAM)],
  };
}

// The square: the eight hand in hand, and small children lifted three times.
async function optillen(X) {
  const { run, p, S } = X;
  // a wide card with room up to the card above for a lifted child, if any
  const roomy = upperCards(DECOR.forDecor(run.owner), 340).find((q) => q.free >= 58 && q.el !== ownCard(run));
  const c = roomy || homeCard(run), G = ground(c);
  const box = c ? boxOf(decor(X, "plein-a", c, S.house, houseFrame(p), { at: 0.95 })) : null;
  const { xs, fx } = square(G.l, G.r, box);
  return stage(X, legOf(G), async (C) => {
    const M = xs.map((x) => ({ a: figure(X, C, "poaskearl"), x }));
    const K = fx.map((x, i) => {
      return { x, up: figure(X, C, "abcd"[i % 4], "parent"), kid: kidActor(C, X, i % 2 ? "yellow" : "red") };
    });
    await $(Promise.all([
      ...M.map((m) => show(C, m.a, m.x, G.y, F.hands, 1)),
      ...K.flatMap((f) => [show(C, f.up, f.x, G.y, F.stand, -1), show(C, f.kid, f.x, G.y, 0, -1)]),
    ]));
    await $(C.wait(1500));
    // under another card close above, only as high as a head over the grown-up's
    const lift = !c || c.free >= 58 ? 34 : 22;
    for (let i = 0; i < 3; i++) {
      K.forEach((f) => { C.pose(f.up, F.lift); C.pose(f.kid, 1); });
      M.forEach((m) => C.pose(m.a, F.joined));
      await $(Promise.all(K.map((f) => C.move(f.kid.el, [C.at(f.kid, f.x, G.y), C.at(f.kid, f.x, G.y - lift)], 1100 / p.pace, "ease-in-out"))));
      await $(C.wait(700));
      await $(Promise.all(K.map((f) => C.move(f.kid.el, [C.at(f.kid, f.x, G.y - lift), C.at(f.kid, f.x, G.y)], 1100 / p.pace, "ease-in-out"))));
      K.forEach((f) => { C.pose(f.up, F.stand); C.pose(f.kid, 0); });
      M.forEach((m) => C.pose(m.a, F.hands));
      await $(C.wait(800));
    }
    return Promise.all([...M.map((m) => m.a), ...K.flatMap((f) => [f.up, f.kid])].map((a) => vanish(C, a)));
  });
}

// The quiet end of the day: two of the eight and two townsfolk by the pile
// talk and walk off; two others stop to look.
async function avond(X) {
  const { run, p, S } = X, c = homeCard(run), G = ground(c);
  const box = c ? boxOf(decor(X, "stapel", c, S.pile, 2 + (p.snow ? 3 : 0), { at: 0.45 })) : null;
  const at = box ? places(G.l, G.r, box, 4, 30) : centred(G, 4, 34);
  return stage(X, legOf(G), async (C) => {
    const M = at.map((q, i) => ({ ...q, a: figure(X, C, ["poaskearl", "poaskearl", "b", "c"][i], i > 1 ? "townsfolk" : null, { brolly: i > 1 }) }));
    const kid = at.length > 3 ? kidActor(C, X, "red") : null;
    const faceIn = (m, i) => (i % 2 ? m.s : -m.s);
    await $(Promise.all(M.map((m, i) => show(C, m.a, m.x, G.y, F.stand, faceIn(m, i)))));
    if (kid) await $(show(C, kid, M[3].x + M[3].s * 22 <= G.r - 10 && M[3].x + M[3].s * 22 >= G.l + 10 ? M[3].x + M[3].s * 22 : M[3].x, G.y, 0, -M[3].s));
    for (let i = 0; i < M.length; i++) {
      C.pose(M[i].a, F.wave);
      await $(C.wait(1300));
      C.pose(M[i].a, F.stand);
      await $(C.wait(500));
    }
    const speed = 40 * p.pace;
    const leave = async (m) => {
      const x = m.s > 0 ? G.r - 8 : G.l + 8;
      await $(go(C, m.a, x, speed));
      return vanish(C, m.a, 300);
    };
    // the outermost first
    const order = M.slice().sort((a, b) => Math.abs(b.x - (box ? box.x : G.l)) - Math.abs(a.x - (box ? box.x : G.l)));
    await $(Promise.all([...order.map(async (m, i) => { await $(C.wait(i * 900)); return leave(m); }), kid ? vanish(C, kid, 1500) : true]));
    const two = at.slice(0, 2).map((q, i) => ({ ...q, a: figure(X, C, "da"[i], "townsfolk", { brolly: true }) }));
    await $(Promise.all(two.map((m) => show(C, m.a, m.x, G.y, F.stand, -m.s))));
    await $(C.wait(2600));
    return Promise.all(two.map((m) => vanish(C, m.a)));
  });
}

const PLAY = { kerkgang, houtwagens, sliert, optillen, avond };
async function play(run, ctx) {
  const W = run.vl || (run.vl = { decor: {}, want: new Set(), home: null, next: null });
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "vlDate", {}), p = plan(ctx, D.st);
  const before = W.want;
  W.want = new Set();
  const X = { run, ctx, p, D, S: sprites(), look: LOOKS.of(ctx) };
  // what the last scene stood on the cards stays until this one has asked for its own
  if (W.scene === p.scene) before.forEach((id) => W.want.add(id));
  W.scene = p.scene;
  await PLAY[p.scene](X);
  await run.sleep(1000);
}

defineSeason({
  id: "vloggeln-nl",
  name: "Vlöggeln",
  since: "0.3.4",
  aka: ["Poaskearls"],
  cultures: ["netherlands"],
  date: DATE.westernEaster(0, 2),
  region: "Overijssel",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a man at the head of the chain", select: '[data-sf-actor="poaskearl"]' },
    decor: { name: "the wood pile", id: "stapel", min: 1 },
  },
  internals: { ART, VL_PAL, F, PEOPLE, KIDS, WAGON, PILE, CHURCH, HOUSE, SCENES, PITCH, plan, sides, places, lineUp, square, levelOf },
});
