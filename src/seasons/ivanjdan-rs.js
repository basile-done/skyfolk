// ivanjdan-rs: Ivanjdan, St John's Day by the old calendar (Serbia, 7 July; lead-up 6 July, the eve: by day a girl sows wheat in a pot on the window sill, at dusk and night a fire glows on a hilltop and people dance and sing at the foot of the hill; the day: at dawn flowers and herbs are picked and plaited, in the morning a new wreath with red thread and a clove of garlic goes up over the house door and last year's dry one comes down, then the household lives under it; 8 and 9 July: the wreath stays, a little drier each day, and the wheat shows its first green)
//
// Every custom drawn is in the show's research entry. The midsummer flower's
// colour and name are in no source, so the wreath is mixed meadow flowers
// and green herbs. The saint is not drawn. The hill fire is a still flame
// with a steady glow and slow smoke: no figure on the hill. Nothing flashes;
// on a clear dawn the sun's rim moves up and down three times, gently.
//
// The show's own (no source): the quiet small hours, the pot on the window
// sill, the two after days' visits, and all the weather does (a shawl for the
// picking in rain, the wreath dripping, its thread blowing in wind, a drier
// wreath in heat, a low fire in rain).
//
// plan(ctx, st) picks the scene from the part and the time of day; st.hung
// (what the date has seen) keeps the new wreath up once it has gone up.

// ---- palette
const IV_PAL = {
  ...PAL, ...EMBER,
  G: "#8cc152", j: "#35703a", V: "#9a6ad0", q: "#e58fb0", Q: "#b59cc4",
  P: "#3e7a55", N: "#46598c", T: "#5f86a8", D: "#6a5545", h: "#e9d9b0", M: "#b4586a", c: "#c9803a",
  K: "#8e2320", X: "#b4583a", x: "#8f4330", W: "#efe7d6", H: "#d3c8b2", C: "#c2703f", z: "#5a3c26",
};
const GIRL2_PAL = { ...IV_PAL, P: "#46598c" };

// ---- the figures, 12 × 18, facing right. 0–3 walk, 4 jump, 5 slip,
// 6 crouch, 7–8 sit weaving, 9 an arm raised, 10 a hand held out.
const GIRL_HEAD = ["....aaaa....", "...aaaaaa...", "..aaaassss..", "..aaasssks..", "..aa.sssss..", "..a...sss..."];
const WOMAN_HEAD = ["....hhhh....", "...hhhhhh...", "..hhhassss..", "..hhhsssks..", "..hh.sssss..", "......sss..."];
const MAN_HEAD = ["....kkkk....", "...kkkkkk...", "...kkssss...", "...ksssks...", "....sssss...", ".....sss...."];
const SKIRT = ["....wwww....", "...wwwwww...", "...wwwwww...", "...swwwws...", "....KKKK....", "....PPPP....", "...PPPPPP...", "...PPPPPP...", "..PPPPPPPP.."];
const TROUSERS = ["....TTTT....", "...TTTTTT...", "...TTTTTT...", "...sTTTTs...", "....KKKK....", "....DDDD....", "....D..D....", "....D..D....", "....D..D...."];
function figure(head, body, top, low, leg) {
  const stand = [...head, ...body, `....${leg}..${leg}....`, `....${leg}..${leg}....`, "...aa..aa..."];
  const walk = [...head, ...body, `...${leg}....${leg}...`, `..${leg}......${leg}..`, ".aa......aa."];
  const blankTop = (n) => Array(n).fill("............");
  const t = (row) => row.replace(/w/g, top), l = (row) => row.replace(/P/g, low);
  const crouch = [...blankTop(4), ...head, t("....wwww...."), t("...wwwwwwss."), t("...wwwww..s."), "....KKKK....", l("..PPPPPPPP.."), l(".PPPPPPPPPP."), l(".PPPPPPPPPP."), "..aa....aa.."];
  const sit = [...blankTop(6), ...head, t("....wwww...."), t("...wwwwww..."), t("...wwwwwss.."), "....KKKK....", l("..PPPPPPPP.."), l(".PPPPPPPPPss")];
  return [
    stand, walk, stand, walk,
    fr(stand, { 7: t(".s.wwwwww.s."), 8: t("..swwwwwws.."), 15: `...${leg}....${leg}...`, 16: "..aa....aa..", 17: "............" }),
    fr(walk, { 8: t("s.wwwwwwww.s") }),
    crouch, sit, fr(sit, { 14: t("...wwwwwwss."), 13: t("...wwwwwss..") }),
    dots(stand, [[11, 0, "s"], [11, 1, "s"], [11, 2, top], [11, 3, top], [10, 4, top], [10, 5, top], [9, 6, top], [9, 9, "."]]),
    fr(stand, { 7: t("...wwwwwwsss"), 9: t("...swwww....") }),
  ];
}
const GIRL = figure(GIRL_HEAD, SKIRT, "w", "P", "s");
const WOMAN = figure(WOMAN_HEAD, SKIRT.map((r) => r.replace(/P/g, "N")), "w", "N", "s");
const MAN = figure(MAN_HEAD, TROUSERS, "T", "D", "D");
// the child, 9 × 13, the same frame numbers
const KID_STAND = ["...aaa...", "..aaaaa..", "..aassss.", "..a.ssks.", "....sss..", "...ccc...", "..ccccc..", "..sccccs.", "...KKK...", "...DDD...", "...s.s...", "...s.s...", "..aa.aa.."];
const KID_WALK = fr(KID_STAND, { 10: "..s...s..", 11: ".s.....s.", 12: "aa.....aa" });
const KID_UP = dots(KID_STAND, [[8, 0, "s"], [8, 1, "s"], [8, 2, "c"], [8, 3, "c"], [7, 4, "c"], [7, 5, "c"], [6, 6, "c"]]);
const KID = [KID_STAND, KID_WALK, KID_STAND, KID_WALK,
  fr(KID_STAND, { 6: ".sccccc.s", 10: "..s...s..", 11: ".aa...aa.", 12: "........." }), KID_WALK, KID_STAND, KID_STAND, KID_STAND, KID_UP, fr(KID_STAND, { 6: "..cccccss" })];
const F = { JUMP: 4, CROUCH: 6, SIT: 7, SIT2: 8, UP: 9, OUT: 10 };
// in the rain the picking is done under a shawl: hair and blouse covered
// (an overlay on the outlined grid: one pixel more each side, painted bare)
const shawl = (frames) => frames.map((f) => {
  const top = f.findIndex((r) => /[^.]/.test(r)), none = ".".repeat(f[0].length + 2);
  return [none, ...f.map((r, y) => `.${[...r].map((ch) => (y - top < 9 && (ch === "a" || ch === "w") ? "M" : ".")).join("")}.`), none];
});

// ---- the wreath, 15 × 19: a ring of green herbs and mixed meadow flowers,
// red thread wound round it with two loose ends, a clove of garlic tucked in
// at the foot. Frame 0 the ends hanging, 1–2 blown sideways.
const GARLIC = ["...a...", "..ana..", ".annna.", "annQnna", "anQnQna", ".annna.", "..aaa.."];
function wreathRows(k) {
  const g = grid(15, 19), [P] = pen(g);
  for (let y = 0; y < 15; y++) for (let x = 0; x < 15; x++) {
    const d = Math.hypot(x - 7, y - 7);
    if (d >= 4 && d <= 7.3) P(x, y, "GeGjeGGj"[(x * 3 + y * 5) % 8]);
  }
  ["n", "y", "V", "q", "n", "y", "V", "q"].forEach((c, i) => {
    const t = (i * Math.PI) / 4 - 1.95, x = Math.round(7 + 5.5 * Math.cos(t)), y = Math.round(7 + 5.5 * Math.sin(t));
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) P(x + dx, y + dy, c);
    P(x, y, c === "y" ? "c" : "y");
  });
  for (const a of [-1.55, 0.02, 3.12]) line(g, Math.round(7 + 4 * Math.cos(a)), Math.round(7 + 4 * Math.sin(a)), Math.round(7 + 7 * Math.cos(a)), Math.round(7 + 7 * Math.sin(a)), "r");
  for (const x of [3, 11]) {
    P(x, 12, "r"); P(x, 13, "r");
    line(g, x, 13, x + [x < 7 ? -1 : 1, 3, 4][k], [17, 17, 15][k], "r");
  }
  return stamp(out(g), GARLIC, 4, 9);
}
const WREATH = [0, 1, 2].map(wreathRows);
// drier and browner: 0 fresh … 3 last year's
const DRY = [
  IV_PAL,
  { ...IV_PAL, G: "#9aae55", j: "#566e3d", e: "#76934a", n: "#eee8d8", y: "#d9b650", V: "#8f76a8", q: "#c9909a" },
  { ...IV_PAL, G: "#a79a55", j: "#6f643a", e: "#8a7d46", n: "#dfd5b8", y: "#bf9d4a", V: "#877284", q: "#ae8780", r: "#b8372f" },
  { ...IV_PAL, G: "#9c7f4c", j: "#634a2c", e: "#82673e", n: "#c9b896", y: "#a5864a", c: "#8a6a3a", V: "#7b6056", q: "#98765e", r: "#9a3b32" },
];

// ---- the house front, 34 × 38: a tiled roof, whitewash, a wooden door
// (the wreath hangs above it) and a window with a sill for the pot.
function houseRows() {
  const g = grid(34, 38), [P, H, V] = pen(g);
  for (let y = 0; y < 6; y++) for (let x = 5 - y; x <= 28 + y; x++) P(x, y, (x + y * 2) % 4 ? "X" : "x");
  for (let y = 6; y < 38; y++) { H(2, 30, y, "W"); P(31, y, "H"); }
  H(0, 33, 6, "a"); H(2, 31, 36, "H"); H(2, 31, 37, "H");
  for (let y = 19; y < 38; y++) { H(4, 18, y, y === 19 ? "a" : "l"); P(4, y, "a"); P(18, y, "a"); }
  for (const x of [8, 11, 14]) V(x, 20, 37, "b");
  P(16, 29, "y"); P(16, 30, "y");
  H(21, 30, 21, "a"); for (let y = 22; y < 31; y++) { H(22, 29, y, "k"); P(21, y, "a"); P(30, y, "a"); }
  H(20, 31, 31, "l"); H(20, 31, 32, "a");
  return out(g);
}
const HOUSE = [houseRows()];
// the pot of wheat, 7 × 9: 0 earth, 1 grains on it, 2 the first green, 3 a little taller
const POT_BODY = ["CCCCCCC", ".CCCCC.", ".CCCCC.", "..CCC.."];
const POT = [
  [".......", ".......", ".......", ".......", ".zzzzz.", ...POT_BODY],
  [".......", ".......", ".......", ".......", ".zlzlz.", ...POT_BODY],
  [".......", ".......", "..G.G..", ".G.G.G.", ".zGzGz.", ...POT_BODY],
  ["..G..G.", ".G.GG..", ".G.G.G.", "..GGGG.", ".zGzGz.", ...POT_BODY],
];

// ---- the hill, 60 × 30, with a still fire on its top: 0 burning, 1 low (rain)
function hillRows(low) {
  const g = grid(60, 30), [P, H] = pen(g);
  for (let y = 13; y < 30; y++) {
    const half = Math.round(29 * Math.sqrt(1 - ((29 - y) / 17) ** 2));
    for (let x = 30 - half; x < 30 + half; x++) P(x, y, (x * 5 + y * 3) % 11 ? "j" : "e");
  }
  H(25, 34, 12, "a"); H(27, 32, 13, "b");
  const top = low ? 7 : 2;
  for (let y = top; y < 12; y++) {
    const t = (y - top) / (11 - top), w = Math.round((low ? 3 : 4) * Math.sqrt(t));
    H(30 - w, 29 + w, y, "E");
    if (t > 0.45) H(30 - w + 2, 29 + w - 2, y, "F");
  }
  if (!low) { P(26, 5, "E"); P(26, 6, "E"); P(33, 4, "E"); P(33, 5, "E"); }
  return out(g);
}
const HILL = [hillRows(false), hillRows(true)];

// ---- the meadow: four clumps (chamomile, yarrow, mint, St John's wort) and a stub
const HERBS = [
  [".n...n...", "nyn.nyn..", ".n...n.n.", ".e.n.enyn", ".e.nyn.n.", "..e.n.e..", "..ee.ee..", "...eee..."],
  [".nnn.nnn.", "nnnnnnnnn", ".e.nnn.e.", "..e.e.e..", "..e.e.e..", "...eee...", "...eee...", "...eee..."],
  ["...G.....", "..GeG.G..", "...e.GeG.", ".G.e..e..", "GeGe.Ge..", ".G.eGeG..", "....eG...", "...eee..."],
  [".y...y...", "yyy.yyy..", ".y.y.y...", ".eyyye.y.", ".e.y.eyyy", "..e.e.ey.", "..eeeee..", "...eee..."],
  [".........", ".........", ".........", ".........", ".........", "..G...G..", "..e.G.e..", "...eee..."],
];
const POSY = [".n.y.", "nynqn", ".nVn.", ".GeG.", "..r..", "..e..", "..e.."];
const POUCH = [".aa.", "bbbb", "bybb", ".bb."];
const NOTE = ["..nn.", "..n.n", "..n..", "nnn..", "nnn.."];
// the rising sun, a half disc with short rays
const SUN = [["........y........", "..y.....y.....y..", "...y.........y...", ".....yyyyyyy.....", "....yyFFFFFyy....", "yy.yyFFFFFFFyy.yy", "...yFFFFFFFFFy...", "..yyFFFFFFFFFyy.."]];

const snowOf = (f) => snowTop(f, { rel: true, maxRow: 2 });
const shadesOf = (f) => shadesOn(f, shadesAt([], true));
const PEOPLE = { girl: [GIRL, IV_PAL], girl2: [GIRL, GIRL2_PAL], woman: [WOMAN, IV_PAL], man: [MAN, IV_PAL], kid: [KID, IV_PAL] };
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, [frames, pal]]) => [k, { frames, pal }])),
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([k, [f]]) => [[`${k}Snow`, { frames: snowOf(f), ring: false }], [`${k}Shades`, { frames: shadesOf(f), ring: false }]])),
  shawl: { frames: shawl(GIRL), pal: IV_PAL, ring: false },
  ...Object.fromEntries(DRY.map((pal, i) => [`wreath${i}`, { frames: WREATH, pal }])),
  house: { frames: HOUSE, pal: IV_PAL }, houseSnow: { frames: snowTop(HOUSE, { maxRow: 7 }), ring: false },
  pot: { frames: POT, pal: IV_PAL }, hill: { frames: HILL, pal: IV_PAL }, herbs: { frames: HERBS, pal: IV_PAL },
  posy: { frames: [POSY], pal: IV_PAL }, pouch: { frames: [POUCH], pal: IV_PAL }, note: { frames: [NOTE], pal: IV_PAL },
  sun: { frames: SUN, pal: IV_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan of one sequence (pure)
const SCENES = ["wait", "sow", "fire", "pick", "hang", "home", "sprout", "rest"];
// by cell: small hours, dawn, morning, afternoon, dusk, evening
const BY_CELL = {
  lead: ["wait", "sow", "sow", "sow", "fire", "fire"],
  day: ["wait", "pick", "hang", "home", "home", "home"],
  after: ["rest", "sprout", "sprout", "sprout", "rest", "rest"],
};
const wetOfFamily = (c) => c.family === "rain" || c.family === "storm";
function plan(ctx, st) {
  const c = ctx || {}, part = BY_CELL[c.part] ? c.part : "day", k = cell(c);
  let scene = BY_CELL[part][k];
  if (scene === "hang" && st && st.hung) scene = "home";
  // the wreath over the door: last year's until the new one goes up, then a
  // little drier on each after day, and drier still in the heat
  let level = 0;
  if (part === "lead" || scene === "wait" || scene === "hang") level = 3;
  else if (part === "after") level = Math.min(3, 1 + Math.min(1, c.dayIndex || 0) + (c.band === "hot" ? 1 : 0));
  // the pot: -1 none yet, 0 earth, 1 sown, 2 and 3 the first green
  let pot = 1;
  if (part === "lead") pot = scene === "sow" ? 0 : scene === "wait" ? -1 : 1;
  else if (part === "after") pot = 2 + Math.min(1, c.dayIndex || 0);
  return {
    scene, level, pot,
    wind: windOf(c),
    flutter: windOf(c) >= 2,
    drip: wetOfFamily(c) || c.condition === "hail",
    snow: c.family === "snow",
    shawl: scene === "pick" && wetOfFamily(c),
    sun: scene === "pick" && c.family === "clear",
    lowFire: wetOfFamily(c),
  };
}

// ---- the stage
const ID = { door: "ivanjdan-door", meadow: "ivanjdan-meadow", hill: "ivanjdan-hill", sun: "ivanjdan-sun" };
const HOUSE_W = 72, HOUSE_H = 80, HILL_W = 124, HILL_H = 64, SUN_W = 38, SUN_H = 20;
const SMALL_K = 0.7, SMALL = `scale(${SMALL_K})`, CARRIED = [24, 10]; // a wreath in the hand, drawn smaller than on the door
const DOOR_X = 24, WREATH_AT = [8, 10], POT_AT = [46, 44];
function stageOf(run) {
  const W = run.iv || (run.iv = { d: {}, side: Math.random() < 0.5 ? 1 : -1 });
  const cards = DECOR.forPass(run.owner);
  if (!W.el || !cards.some((k) => k.el === W.el)) {
    const own = ownCard(run);
    const c = pickCard(cards, 270, { own, room: 84 }) || pickCard(cards, 260, { own }) || pickCard(cards, 150, { own });
    W.el = c ? c.el : null;
  }
  return W;
}
// The one decoration `key` on the stage card, made once; others' scenes retire it.
function deco(run, key, o) {
  const W = run.iv;
  if (propLive(W.d[key], true)) return W.d[key];
  if (!W.el) return null;
  return (W.d[key] = run.decorate({
    id: ID[key], zone: o.zone || "centre-top", at: o.at, w: o.w, h: o.h, inset: 6, sink: 2,
    data: o.data, pick: onCardEl(W.el), draw: o.draw, grow: (b) => fadeIn(b, 700), leave: fadeOut, keep: o.keep,
  }));
}
const scenesKeep = (run, ...names) => () => names.includes(plan(run.ctx(), diaryOf(run, "ivDay").st).scene);
function refresh(run, d, want) {
  const ch = Object.keys(want).filter((k) => d.data[k] !== want[k]);
  if (!ch.length) return;
  const k = ch.pop();
  for (const j of ch) d.data[j] = want[j];
  fadeFrame(run, d, want[k], 700, k);
}

function houseOn(run, P) {
  const want = { level: P.level, pot: P.pot, snow: P.snow, flutter: P.flutter, drip: P.drip };
  const d0 = propLive(run.iv.d.door, true);
  if (d0) { refresh(run, d0, want); return d0; }
  const d = deco(run, "door", {
    at: 0.5, w: HOUSE_W, h: HOUSE_H, data: want, keep: scenesKeep(run, "wait", "sow", "hang", "home", "sprout", "rest"),
    draw: (box) => {
      const S = sprites(), dt = box.data;
      box.el.innerHTML = frameHtml(S.house, 0, 0, 0) + (dt.snow ? frameHtml(S.houseSnow, 0, 0, 0) : "")
        + (dt.level >= 0 ? frameHtml(S[`wreath${dt.level}`], 0, WREATH_AT[0], WREATH_AT[1], { attrs: `data-wreath="${dt.level}"` }) : "")
        + (dt.pot >= 0 ? frameHtml(S.pot, dt.pot, POT_AT[0], POT_AT[1], { attrs: `data-pot="${dt.pot}"` }) : "");
      // in wind the thread's loose ends blow; the wreath itself holds still
      const img = box.el.querySelector("[data-wreath] img");
      if (img && dt.flutter) run.loop(img, S.wreath0.w, 900, 2, 1);
    },
  });
  if (d) drip(run, d);
  return d;
}
function drip(run, d) {
  if (!propLive(d, true) || run.dead) return;
  const b = d.data.drip && d.data.level >= 0 && firstBox(d);
  if (b) puff(run, b.x + WREATH_AT[0] + 4 + Math.random() * 26, b.y + WREATH_AT[1] + 32, { parent: d.g, n: 1, spread: 2, colour: "#9ad0ff", dy: 14, ms: 800 });
  run.later(450, () => drip(run, d));
}
const herbAt = (n, i, w) => (w * (2 * i + 1)) / (2 * n);
function meadowOn(run, P) {
  const d0 = propLive(run.iv.d.meadow, true);
  if (d0) { refresh(run, d0, { picked: "", wind: P.wind }); return d0; }
  const c = DECOR.forDecor(run.owner).find((k) => k.el === run.iv.el);
  if (!c) return null;
  const n = c.width >= 260 ? 4 : 3;
  return deco(run, "meadow", {
    at: 0.5, w: Math.round(Math.min(c.width - 40, c.width * 0.7)), h: 22, data: { picked: "", wind: P.wind }, keep: scenesKeep(run, "pick"),
    draw: (box) => {
      const S = sprites(), dt = box.data;
      box.el.innerHTML = Array.from({ length: n }, (_, i) => `<div data-herb="${i}" style="position:absolute;left:${Math.round(herbAt(n, i, box.w) - 11)}px;top:2px;width:22px;height:20px">${frameHtml(S.herbs, dt.picked.includes(i) ? 4 : i, 0, 0)}</div>`).join("");
      box.el.querySelectorAll("[data-herb]").forEach((e) => sway(e, dt.wind, { k: 0.6, origin: "50% 100%" }));
      box.el.dataset.n = n;
    },
  });
}
function hillOn(run, P) {
  const d0 = propLive(run.iv.d.hill, true);
  if (d0) { refresh(run, d0, { f: P.lowFire ? 1 : 0 }); return d0; }
  const d = deco(run, "hill", {
    at: 0.5, w: HILL_W, h: HILL_H, data: { f: P.lowFire ? 1 : 0 }, keep: scenesKeep(run, "fire"),
    draw: (box) => {
      const S = sprites();
      box.el.innerHTML = steadyGlowHtml(box.data.f ? 44 : 64, HILL_W / 2, 20, { attrs: "data-glow" }) + frameHtml(S.hill, box.data.f, 0, 0, { attrs: `data-hill="${box.data.f}"` });
    },
  });
  if (d) smoke(run, d);
  return d;
}
function smoke(run, d) {
  if (!propLive(d, true) || run.dead) return;
  const b = firstBox(d), c = run.ctx();
  if (b) puff(run, b.x + HILL_W / 2, b.y + (d.data.f ? 14 : 8), { parent: d.g, n: 2, spread: 8, colour: EMBER.H, dy: -12, dx: EMBER_LEAN[windOf(c)], ms: 2200 });
  run.later(2400, () => smoke(run, d));
}
function sunOn(run, P) {
  if (!P.sun) { if (propLive(run.iv.d.sun, true)) { DECOR.retire(run.iv.d.sun); run.iv.d.sun = null; } return null; }
  if (propLive(run.iv.d.sun, true)) return run.iv.d.sun;
  return deco(run, "sun", {
    zone: run.iv.side > 0 ? "top-right" : "top-left", w: SUN_W, h: SUN_H, data: {}, keep: () => plan(run.ctx()).sun,
    draw: (box) => { box.el.innerHTML = frameHtml(sprites().sun, 0, 0, 0, { attrs: "data-sun" }); },
  });
}
// "The sun is said to stop or dance three times": three small, slow rises of its rim.
function tremble(run) {
  const b = propLive(run.iv.d.sun, true) && firstBox(run.iv.d.sun), el = b && b.el.querySelector("[data-sun]");
  if (!el) return;
  const kf = [0, -3, 0, -3, 0, -3, 0].map((y) => ({ transform: `translateY(${y}px)` }));
  run.fx(el, kf, { duration: 4200, easing: "ease-in-out" });
}

// ---- the people
const WHO = {
  girl: { name: "girl", umbrella: [4, -16], mouth: [5, 9], glow: 76, hand: [20, 18], up: [27, -12] },
  girl2: { name: "friend", umbrella: [4, -16], mouth: [5, 9], glow: 76, hand: [20, 18] },
  woman: { name: "woman", umbrella: [4, -16], mouth: [5, 9], glow: 76, hand: [20, 18], up: [27, -12] },
  man: { name: "man", umbrella: [4, -16], mouth: [5, 9], glow: 76, hand: [20, 18] },
  kid: { name: "child", umbrella: [0, -18], mouth: [4, 8], glow: 64, hand: [16, 14] },
};
function actor(run, C, look, who, extra) {
  const S = sprites(), w = WHO[who];
  return C.actor(S[who], w.name, {
    dress: (el, a) => {
      LOOKS.dress(run, el, look, { umbrella: w.umbrella, strips: { snow: S[`${who}Snow`], shades: S[`${who}Shades`] }, glow: w.glow, mouth: w.mouth });
      if (extra) extra(el, a);
    },
  });
}
// a picture pinned on an actor, its top at (x, y) px, centred on x
const inHand = (a, key, f, [x, y], look = key.replace(/\d$/, "")) => { const sp = sprites()[key]; return wearFrame(a.el, sp, x - sp.w / 2, y, look, f); };
const moveTo = (el, [x, y]) => { el.style.left = `${Math.round(x - parseFloat(el.style.width) / 2)}px`; el.style.top = `${Math.round(y)}px`; };
const clampX = (L, x) => Math.max(L.x0, Math.min(L.x1, x));
const nearX = (L, s) => (s > 0 ? L.x0 : L.x1);
const dropIn = async (C, a, L, s) => { a.el.style.opacity = ""; return C.drop(a, L, nearX(L, s), s); };
const onward = async (C, a, L, s) => (await $(C.walk(a, L, s > 0 ? L.x1 : L.x0))) && C.exit(a, s);
const later = (C, ms, fn) => C.wait(ms).then((ok) => ok && fn());

// A scene on the stage card: the figures `who`, then go(C, A, L, s); without
// the card, a stroll along the bottom edge with what they carry.
async function scene(run, ctx, who, props, go, o = {}) {
  if (!(await run.settle(1500))) return false;
  const W = run.iv, base = LOOKS.of(ctx), look = o.look ? o.look(base) : base;
  const c = W.el && DECOR.forPass(run.owner).find((k) => k.el === W.el);
  const L = c ? { c, x0: c.l + 14, x1: c.r - 14, y: c.top - (c.cap ? 2 : 0) } : null, s = W.side, k = base.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side: s, legs: L ? [L] : null, speed: 56 * k, cycle: 480 / k, stand: 0 }, async (C, legs) => {
    const A = who.map((w, i) => actor(run, C, look, w, props[i]));
    if (!legs) {
      await Promise.all(A.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, s, Math.max(7000, innerWidth * 16)))));
      return;
    }
    A.forEach((a) => (a.el.style.opacity = "0"));
    await go(C, A, L, s);
  });
}
const doorX = (d, L) => { const b = propLive(d, true) && firstBox(d); return b ? b.x + DOOR_X : (L.x0 + L.x1) / 2; };

// ---- the scenes
// Small hours (the show's own): someone of the house comes to the door and
// looks up at the wreath. At night after the day, the same quiet visit.
async function visit(run, ctx, P) {
  const d = houseOn(run, P);
  await scene(run, ctx, ["woman"], [], async (C, [a], L, s) => {
    await $(dropIn(C, a, L, s));
    await $(C.walk(a, L, clampX(L, doorX(d, L) - s * 26)));
    C.pose(a, 0, s);
    await $(C.wait(3200));
    await onward(C, a, L, s);
  });
}
// The eve by day: a few grains of wheat sown in the pot on the sill.
async function sow(run, ctx, P) {
  const d = houseOn(run, P);
  let pouch = null;
  await scene(run, ctx, ["girl"], [(el, a) => { pouch = inHand(a, "pouch", 0, WHO.girl.hand); }], async (C, [a], L, s) => {
    await $(dropIn(C, a, L, s));
    const b = propLive(d, true) && firstBox(d), px = b ? b.x + POT_AT[0] + 9 : (L.x0 + L.x1) / 2;
    await $(C.walk(a, L, clampX(L, px - s * 16)));
    C.pose(a, F.OUT, s);
    moveTo(pouch, [26, 12]);
    await $(C.wait(600));
    for (let i = 0; i < 3; i++) {
      puff(run, px, L.y - 34, { n: 2, spread: 4, colour: IV_PAL.y, dy: 8, ms: 600 });
      await $(C.wait(700));
    }
    if (propLive(d, true)) { d.data.pot = 1; DECOR.redraw(d); }
    await $(C.wait(900));
    C.pose(a, 0, s);
    moveTo(pouch, WHO.girl.hand);
    await onward(C, a, L, s);
  });
}
// The eve at dusk and night: the fire on the hilltop; people dance and sing
// at the foot of the hill, well away from it.
async function fire(run, ctx, P) {
  const d = hillOn(run, P);
  await scene(run, ctx, ["girl", "man", "woman", "girl2"], [], async (C, A, L, s) => {
    const b = propLive(d, true) && firstBox(d), lo = b ? b.x : (L.x0 + L.x1) / 2 - HILL_W / 2, hi = lo + HILL_W;
    // two a side; where a side has no room, further out on the other
    const spots = [16, 50, 84, 118].flatMap((g) => [lo - g, hi + g]).filter((x) => x >= L.x0 && x <= L.x1).slice(0, A.length);
    await Promise.all(A.map((a, i) => later(C, i * 500, async () => {
      const x = spots[i], face = x < lo ? 1 : -1;
      if (x === undefined) return; // no room beside the hill: this one stays away
      a.el.style.opacity = "";
      if (!(await C.drop(a, L, x, face))) return;
      const sing = (async () => {
        for (let k = 0; k < 4 && (await C.wait(600 + i * 250)); k++) { rise(run, run.stage, sprites().note, a.x + face * 8, a.y - 40, { up: 18, ms: 1400 }); if (!(await C.wait(1200))) return; }
      })();
      for (let k = 0; k < 8; k++) {
        C.pose(a, k % 2 ? 0 : F.UP, face);
        bob(run, a, [0, -5, 0], 700);
        if (!(await C.wait(850))) return;
      }
      await sing;
      C.pose(a, 0, -face);
      await C.exit(a, -face);
    })));
  });
}
// Dawn: flowers and herbs picked in the meadow, then plaited into a wreath,
// singing; on a clear dawn the sun comes up and its rim moves three times.
async function pick(run, ctx, P) {
  const meadow = meadowOn(run, P);
  sunOn(run, P);
  const S = sprites(), held = [];
  const props = [0, 1].map((i) => (el, a) => {
    if (P.shawl) run.wear(el, S.shawl, null, null, "shawl");
    held[i] = inHand(a, "posy", 0, WHO.girl.hand);
  });
  const look = P.shawl ? (l) => ({ ...l, acc: null }) : null; // under the shawl, no umbrella
  await scene(run, ctx, ["girl", "girl2"], props, async (C, A, L, s) => {
    const b = propLive(meadow, true) && firstBox(meadow), n = b ? +b.el.dataset.n : 0;
    const gather = async (a, i) => {
      await $(dropIn(C, a, L, s));
      for (let j = i; j < n; j += 2) {
        const h = s > 0 ? n - 1 - j : j, x = clampX(L, b.x + herbAt(n, h, b.w) - s * 14);
        await $(C.walk(a, L, x));
        C.pose(a, F.CROUCH, s);
        await $(C.wait(700));
        if (propLive(meadow, true)) { meadow.data.picked += h; DECOR.redraw(meadow); }
        C.pose(a, 0, s);
        await $(C.wait(250));
      }
    };
    await Promise.all([gather(A[0], 0), later(C, 900, () => gather(A[1], 1))]);
    tremble(run);
    const sit = async (a, i) => {
      await $(C.walk(a, L, clampX(L, L.x0 + (L.x1 - L.x0) * (s > 0 ? [0.62, 0.4] : [0.38, 0.6])[i])));
      held[i].remove();
      C.pose(a, F.SIT, s);
      const w = inHand(a, "wreath0", 0, [28, 16]);
      w.style.transform = "scale(.4)";
      for (const k of [0.5, 0.6, SMALL_K]) {
        await $(C.hold([[a, [F.SIT, F.SIT2], s]], 1300, 420));
        w.style.transform = `scale(${k})`;
        rise(run, run.stage, S.note, a.x + s * 6, a.y - 34, { up: 18, ms: 1400 });
      }
      await $(C.hold([[a, [F.SIT, F.SIT2], s]], 900, 420));
      C.pose(a, 0, s);
      moveTo(w, CARRIED);
      await onward(C, a, L, s);
    };
    await Promise.all([sit(A[0], 0), later(C, 500, () => sit(A[1], 1))]);
  }, { look });
}
// The morning of the day: last year's dry wreath comes down, the new one goes up.
async function hang(run, ctx, P) {
  const d = houseOn(run, P), D = diaryOf(run, "ivDay");
  let held = null;
  await scene(run, ctx, ["woman", "kid"], [(el, a) => { held = inHand(a, "wreath0", 0, CARRIED); held.style.transform = SMALL; }], async (C, [w, k], L, s) => {
    const dx = doorX(d, L);
    await $(dropIn(C, w, L, s));
    const child = later(C, 800, () => dropIn(C, k, L, s).then((ok) => ok && C.walk(k, L, clampX(L, dx - s * 44))));
    await $(C.walk(w, L, clampX(L, dx - s * 14)));
    await $(child);
    await $(C.wait(600));
    // down with the old one, into the child's hands
    C.pose(w, F.UP, s);
    moveTo(held, [20, 0]);
    held.style.transform = "";
    await $(C.wait(700));
    if (propLive(d, true)) { d.data.level = -1; DECOR.redraw(d); }
    inHand(k, "wreath3", 0, [16, 4]).style.transform = SMALL;
    await $(C.wait(800));
    moveTo(held, WHO.woman.up);
    await $(C.wait(800));
    held.remove();
    if (propLive(d, true)) { d.data.level = 0; DECOR.redraw(d); }
    diaryMark(D, "hung");
    C.pose(w, 0, s);
    await $(C.wait(1600));
    await Promise.all([onward(C, k, L, s), later(C, 600, () => onward(C, w, L, s))]);
  });
}
// Under the wreath: the household comes and goes by the door.
async function home(run, ctx, P) {
  const d = houseOn(run, P);
  await scene(run, ctx, ["woman", "kid"], [], async (C, [w, k], L, s) => {
    const dx = doorX(d, L);
    await $(dropIn(C, w, L, s));
    const child = later(C, 700, async () => {
      await $(dropIn(C, k, L, s));
      await $(C.walk(k, L, clampX(L, dx - s * 6)));
      C.pose(k, F.UP, s);
      await $(C.wait(1800));
      C.pose(k, 0, s);
    });
    await $(C.walk(w, L, clampX(L, dx - s * 36)));
    await $(child);
    await $(C.wait(1200));
    await Promise.all([onward(C, k, L, s), later(C, 500, () => onward(C, w, L, s))]);
  });
}
// The days after, by day: a look at the pot; the first green.
async function sprout(run, ctx, P) {
  const d = houseOn(run, P);
  await scene(run, ctx, ["girl"], [], async (C, [a], L, s) => {
    await $(dropIn(C, a, L, s));
    const b = propLive(d, true) && firstBox(d), px = b ? b.x + POT_AT[0] + 9 : (L.x0 + L.x1) / 2;
    await $(C.walk(a, L, clampX(L, px - s * 16)));
    C.pose(a, F.OUT, s);
    await $(C.wait(2600));
    C.pose(a, 0, s);
    await $(C.wait(500));
    await onward(C, a, L, s);
  });
}
const PLAY = { wait: visit, sow, fire, pick, hang, home, sprout, rest: visit };

async function play(run, ctx) {
  const D = diaryOf(run, "ivDay"), P = plan(ctx, D.st);
  stageOf(run);
  if (P.scene !== "pick") sunOn(run, P);
  await PLAY[P.scene](run, ctx, P);
  await run.sleep(1200);
}

defineSeason({
  id: "ivanjdan-rs",
  name: "Ivanjdan",
  since: "0.3.4", // the release this show first ships in (dev/SEASONS.md, "since")
  aka: ["Ивањдан"],
  cultures: ["serbia"],
  date: DATE.fixed(7, 7),
  region: "nationwide",
  // The eve has its own customs (the fires, the sown wheat); the wreath
  // stays over the door, so two quiet days follow.
  parts: { lead: { days: 1 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the woman of the house", select: '[data-sf-actor="woman"]' },
    decor: { name: "the house door", id: "ivanjdan-door", min: 1 },
  },
  internals: { IV_PAL, DRY, GIRL, WOMAN, MAN, KID, WREATH, GARLIC, HOUSE, POT, HILL, HERBS, SUN, ART, ID, SCENES, plan, sprites },
});
