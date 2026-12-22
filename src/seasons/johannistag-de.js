// johannistag-de: Johannistag (24 June: a stone well is hung with flowers and ribbons and the last white asparagus is carried past; from dusk people stand round St John's fire on a hill, and late, once it has burned down, a couple jumps hand in hand over the embers; the embers and the well in the small hours and at dawn)
//
// Two decorations: a dressed stone well on one card, and, from the small
// hours to dawn and from dusk on, a grass hill with a plain pile of wood on
// another. The pile is one ember fire (helper family embers): a steady glow,
// states changed by slow cross-fades, nothing on it, nobody beside its
// flames. People stand on the hill's shoulders, well clear of the fire.
//
// The story, by phase (plan() decides; the unit tests pin it down):
//   small hours (still): the embers; a man with a lantern looks from the foot.
//   dawn (frueh): ash and last embers; one woman looks at the dressed well.
//   morning and afternoon (tag): first the well is dressed (flowers, coloured
//     ribbons), then the last white asparagus is carried past, then people
//     stop to look.
//   dusk (abend) and evening (spaet): people gather, a man lays a light to
//     the pile and steps back, the fire catches, they stand round it; it burns
//     down to embers. Only in the evening, once per date and in dry weather, a
//     couple jumps hand in hand over the flat embers (a past custom).
// Weather, all the show's own: rain: hoods, two tries, a low fire, no jump;
// wind: smoke leans right, the ring stands left; storm: the pile covered and
// unlit; fog: a soft glow; snow: the pile is brushed off; cold: hands to the
// fire; heat: the ring stands further back.

// ---- art
// Q flame orange (E and F are the shared ember colours), G M h grass, T t
// wood, P p q stone, V i roof, z Z tarp, m pink, x char, C hood, c dress.
const JT_PAL = {
  ...PAL, ...EMBER,
  Q: "#e4601f", G: "#3c6b34", M: "#57903f", h: "#8cbb55", T: "#4a321f", t: "#7a5530", P: "#c6c9cc", p: "#969ca3", q: "#6b7077",
  V: "#b4573c", i: "#7d3a2a", z: "#48637d", Z: "#6c8aa6", m: "#e06aa0", x: "#2c211b", C: "#3f6a5c", c: "#8a5a86", f: "#e9e3c8", N: "#a57f9a",
};

// People, 12 × 16, facing right. H hair (or hood), J top, L trousers or
// skirt, B boots. Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7, up 8,
// carry 9, 10 (carry in mid-stride).
const SLIP = 5, STAND = 6, REACH = 7, UP = 8, CARRY = 9;
const LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const HEAD = { man: ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss...."], woman: ["....HHHH....", "...HHHHHH...", "..HHsssss...", "..HHsssks...", "..HH.ssss..."] };
const HOOD = ["....HHHH....", "...HHHHHHH..", "..HHHsssHH..", "..HHHsksss..", "..HHHssssH.."];
const ARMS = ["down", "down", "down", "down", "out", "out", "down", "reach", "up", "carry", "carry"];
const legsOf = (i) => (i === 10 ? LEGS[0] : LEGS[i] || LEGS[6]);
// A figure's 16 rows (13 for a child): head, torso, hips (a woman's skirt), legs, arms.
function figure(kind, i, hooded) {
  const kid = kind === "kid", g = grid(12, kid ? 13 : 16);
  const at = (rows, y) => rows.forEach((r, j) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y + j, ch)));
  const hips = kid ? 9 : 11;
  at(hooded ? HOOD : HEAD[kind] || HEAD.man, 0);
  for (let y = 5; y < hips; y++) hl(g, 3, 8, y, "J");
  hl(g, 3, 8, hips, "L");
  const legs = LEGS[i === 10 ? 0 : i < 6 ? i : 6];
  at(kid ? [legs[0], legs[1], legs[3]] : legs, hips + 1);
  if (hooded) hl(g, 2, 9, 5, "H");
  if (kind === "woman") {
    if (!hooded) { hl(g, 2, 3, 5, "H"); px(g, 2, 6, "H"); }
    hl(g, 3, 8, 10, "L"); hl(g, 3, 8, 12, "L"); hl(g, 2, 9, 13, "L");
  }
  const arm = ARMS[i], top = 6, len = kid ? 2 : 3;
  const down = (x) => { for (let y = top; y < top + len; y++) px(g, x, y, "J"); px(g, x, top + len, "s"); };
  if (arm === "down") { down(2); down(9); }
  if (arm === "out") { hl(g, 1, 2, top, "J"); hl(g, 9, 10, top, "J"); px(g, 0, top, "s"); px(g, 11, top, "s"); }
  if (arm === "reach") { down(2); hl(g, 9, 10, top, "J"); px(g, 11, top, "s"); }
  if (arm === "up") { for (let y = 2; y <= top; y++) { px(g, 1, y, "J"); px(g, 10, y, "J"); } px(g, 1, 1, "s"); px(g, 10, 1, "s"); px(g, 2, top, "J"); px(g, 9, top, "J"); }
  if (arm === "carry") { down(2); hl(g, 9, 10, top + 2, "J"); px(g, 11, top + 2, "s"); }
  return out(g);
}
const figures = (kind, hooded) => ARMS.map((_, i) => figure(kind, i, hooded));
// Who wears what: [kind, hair, top, trousers or skirt, hood].
const PEOPLE = {
  mann: ["man", "b", "u", "a", "C"], frau: ["woman", "a", "r", "c", "u"], kind: ["kid", "l", "y", "u", "r"],
  bauer: ["man", "a", "e", "a", "z"], alte: ["woman", "p", "c", "a", "C"],
};
const people = (who, hooded) => { const [kind, H, J, L, hood] = PEOPLE[who]; return tint(figures(kind, hooded), { H: hooded ? hood : H, J, L, B: "k" }); };
// The couple, hand in hand (a man behind, a woman in front), 23 wide; the same frames.
function couple(hooded) {
  const a = people("mann", hooded), b = people("frau", hooded);
  return a.map((_, i) => {
    const g = grid(23, a[i].length);
    a[i].forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y, ch)));
    b[i].forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x + 11, y, ch)));
    // the hands meet between them: at the raised hands, the outstretched arms or the sides
    const y = i === UP ? 1 : i === 4 || i === 5 ? 6 : 9;
    px(g, 10, y, PEOPLE.mann[2]); px(g, 13, y, PEOPLE.frau[2]); hl(g, 11, 12, y, "s");
    return out(g);
  });
}

// ---- the hill and its fire, 104 × 30. Frames: 0 the pile laid, 1 covered,
// 2–4 high flames, 5–6 low flames, 7 a flat bed of embers, 8 ash with the
// last embers. SUMMIT is the hill's top row over the middle.
const HW = 104, HH = 30, HMID = 51.5, SUMMIT = 20;
// The hill's height (art px) at dx art px from its middle.
const hillH = (dx) => { const d = Math.abs(dx); return d <= 18 ? 10 : d >= 51.5 ? 0 : 10 * Math.cos((Math.PI / 2) * ((d - 18) / 33.5)); };
const noise = (x, y) => (((x + 5) * 73856093) ^ ((y + 11) * 19349663)) >>> 0;
function hill(g) {
  for (let x = 0; x < HW; x++) {
    const top = HH - Math.round(hillH(x - HMID));
    for (let y = top; y < HH; y++) {
      const n = noise(x, y) % 9;
      px(g, x, y, y === top ? "h" : y < top + 3 ? (n < 2 ? "h" : "M") : n < 4 ? "G" : n < 5 ? "e" : "M");
    }
  }
}
// A plain pile of logs on the summit, rows 12…19, seen from the front: log
// ends and lengths, a few branches leaning out. No pole, nothing on it.
const PILE = [
  "...t........t.....",
  "....tt....tt......",
  "...llTTTTTTTTll...",
  "...llttttttttll...",
  ".llTTTTTllTTTTTll.",
  ".lltttttllttttlll.",
  "llTTTTTTTTTTTTTTll",
  "llttttttttttttttll",
];
const PILE_X = 43, PILE_Y = 12;
const layPile = (g, from = 0) => PILE.forEach((r, j) => j >= from && [...r].forEach((ch, i) => ch !== "." && px(g, PILE_X + i, PILE_Y + j, ch)));
// The flames' column heights, from x = 43; a frame's heights are the same
// numbers with neighbours traded, so every frame holds about as much flame.
const FLAME = [3, 5, 8, 6, 10, 13, 11, 15, 17, 14, 16, 12, 10, 12, 8, 9, 6, 4];
const trade = (h, from) => { const o = h.slice(); for (let i = from; i + 1 < o.length; i += 2) [o[i], o[i + 1]] = [o[i + 1], o[i]]; return o; };
const FLAMES = [FLAME, trade(FLAME, 0), trade(FLAME, 1)];
function blaze(g, heights, k) {
  heights.forEach((h, i) => {
    const x = PILE_X + i, mid = Math.abs(i - 8.5);
    for (let j = 0; j < h; j++) {
      const y = 18 - j, core = mid <= 4 - k && j < h * 0.45, ember = mid <= 7 && j < h * 0.75;
      px(g, x, y, core ? "F" : ember ? "E" : "Q");
    }
  });
}
function berg(kind, heights) {
  const g = grid(HW, HH);
  hill(g);
  if (kind === "holz") layPile(g);
  if (kind === "zu") {
    layPile(g);
    for (let y = 9; y < SUMMIT; y++) {
      const hw = Math.round(3 + 9 * Math.sqrt((y - 9) / 10));
      hl(g, 52 - hw, 51 + hw, y, "z");
      px(g, 52 - hw + 2, y, "Z"); px(g, 52 - hw + 3, y, "Z"); px(g, 55, y, "Z");
    }
    line(g, 44, 14, 59, 14, "k");
    for (const x of [40, 41, 62, 63]) { px(g, x, 20, "p"); px(g, x, 19, "P"); }
  }
  if (kind === "hoch" || kind === "klein") {
    layPile(g, kind === "klein" ? 2 : 5);
    blaze(g, kind === "klein" ? heights.map((h) => Math.max(2, Math.round(h * 0.45))) : heights, 0);
    PILE.slice(6).forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && i % 5 > 1 && px(g, PILE_X + i, PILE_Y + 6 + j, "T")));
  }
  if (kind === "glut" || kind === "rauch") {
    for (let y = 17; y < SUMMIT; y++) {
      const hw = 6 + (y - 17) * 2;
      for (let x = 52 - hw; x < 52 + hw; x++) {
        const n = noise(x, y) % 10;
        px(g, x, y, kind === "glut" ? (n < 2 ? "F" : n < 6 ? "E" : n < 8 ? "x" : "A") : n === 0 ? "E" : n < 3 ? "x" : n < 7 ? "A" : "p");
      }
    }
  }
  return out(g);
}
const BERG = [berg("holz"), berg("zu"), berg("hoch", FLAMES[0]), berg("hoch", FLAMES[1]), berg("hoch", FLAMES[2]), berg("klein", FLAMES[0]), berg("klein", FLAMES[1]), berg("glut"), berg("rauch")];
const STATES = { holz: 0, zu: 1, hoch: [2, 3], klein: [5, 2], glut: 7, rauch: 8 };
// Snow on the hill (0), and on the hill, the pile and the tarp (1); an overlay.
const BERG_SNOW = [false, true].map((pile) => {
  const g = grid(HW, HH);
  for (let x = 0; x < HW; x++) {
    if (pile && x >= PILE_X && x < PILE_X + PILE[0].length) { const y = PILE.findIndex((r) => r[x - PILE_X] !== "."); px(g, x, PILE_Y + y, "n"); px(g, x, PILE_Y + y + 1, "n"); continue; }
    const top = HH - Math.round(hillH(x - HMID));
    if (top < HH) { px(g, x, top, "n"); if (noise(x, top) % 3) px(g, x, top + 1, "n"); }
  }
  return out(g);
});

// ---- the well, 34 × 30: a gabled roof on two posts, a winch with rope and
// bucket, a round stone basin with water. Frames: 0 bare, 1 hung with
// flowers; 2 and 3 the same under snow.
const WW = 34, WH = 30;
const BLOOMS = [["r", "y"], ["n", "y"], ["m", "n"], ["y", "a"], ["v", "n"]];
function bloom(g, x, y, k) {
  const [petal, heart] = BLOOMS[k % BLOOMS.length];
  for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) px(g, x + dx, y + dy, petal);
  px(g, x, y, heart);
}
function well(dressed, snow) {
  const g = grid(WW, WH);
  // roof: a gable in shingle rows
  for (let y = 0; y < 8; y++) {
    const hw = 3 + y * 2;
    for (let x = 17 - hw; x < 17 + hw; x++) if (x >= 0 && x < WW) px(g, x, y, y === 7 ? "T" : (x + (y % 2) * 2) % 4 === 0 || y % 3 === 2 ? "i" : "V");
    if (snow) { px(g, 17 - hw, y, "n"); px(g, 16 - hw + 2, y, "n"); px(g, 16 + hw, y, "n"); px(g, 15 + hw, y, "n"); }
  }
  if (snow) hl(g, 14, 19, 0, "n");
  // posts, winch, rope and bucket
  for (let y = 8; y < 20; y++) { px(g, 5, y, "t"); px(g, 6, y, "T"); px(g, 27, y, "t"); px(g, 28, y, "T"); }
  hl(g, 7, 26, 10, "l"); hl(g, 7, 26, 11, "a"); px(g, 29, 10, "k"); px(g, 30, 10, "k"); px(g, 30, 11, "k");
  for (let y = 12; y < 15; y++) px(g, 17, y, "f");
  for (let y = 15; y < 19; y++) hl(g, 15, 19, y, y === 16 ? "k" : "l");
  // the basin: a rim with the water, then courses of stone
  hl(g, 3, 30, 19, "P"); px(g, 2, 20, "P"); px(g, 31, 20, "P"); hl(g, 3, 30, 20, "v"); hl(g, 9, 15, 20, "g"); hl(g, 2, 31, 21, snow ? "n" : "P");
  for (let y = 22; y < WH; y++) {
    const inset = y >= WH - 2 ? 4 : 3;
    for (let x = inset; x < WW - inset; x++) {
      const row = Math.floor((y - 22) / 3), joint = (y - 22) % 3 === 2 || (x + row * 4) % 8 === 0;
      px(g, x, y, joint ? "q" : x > 23 ? "p" : "P");
    }
  }
  if (dressed) {
    // a garland under the eaves, a wreath round the rim, sprays on the posts
    for (let x = 3; x <= 30; x++) px(g, x, 8 + (Math.floor(x / 3) % 2), "e");
    [4, 9, 14, 20, 25, 30].forEach((x, k) => bloom(g, x, 8 + (k % 2), k));
    for (let x = 3; x <= 30; x++) px(g, x, 21 + (Math.floor(x / 2) % 2), "e");
    [3, 8, 13, 19, 25, 30].forEach((x, k) => bloom(g, x, 21 + (k % 2), k + 2));
    [[5, 13, 0], [6, 16, 1], [28, 13, 2], [27, 16, 3], [17, 1, 0], [13, 4, 3], [21, 4, 1]].forEach(([x, y, k]) => { px(g, x - 1, y + 1, "e"); px(g, x + 1, y + 1, "e"); bloom(g, x, y, k); });
  }
  return out(g);
}
const WELL = [well(false, false), well(true, false), well(false, true), well(true, true)];
// Ribbons hung from the eaves, 3 × 11, one per colour.
const RIBBON = ["r", "u", "y", "m"].map((c) => [".c.", ".cc", "..c", ".cc", ".c.", "cc.", "c..", "cc.", ".c.", ".cc", "..c"].map((r) => r.replace(/c/g, c)));
// Where they hang (art px from the well's left edge, rows from its top).
const RIBBONS = [[1, 8], [7, 9], [24, 9], [30, 8]];

// ---- carried things. The asparagus, 7 × 7: pale spears with violet tips,
// held upright, tied with a brown band; a lantern on a short stick; a bunch of flowers; a
// loop of ribbons.
const SPARGEL = [".N.N.N.", ".f.f.f.", "Nf.f.fN", "ff.f.ff", "bbbbbbb", "ff.f.ff", "ff.f.ff"];
const LANTERN = ["..k..", ".kkk.", "kFyk.", "kyFk.", ".kkk."];
const FLOWERS = ["rr.nn..", "ryrnyn.", ".rmmnn.", "..mym..", ".e.e.e.", "..eee.."];
const BANDS = ["rruuyy.", "r.u.y..", ".r.u.y.", ".r.u.y.", "r.u.y.."];
const JT = (frames, o = {}) => ({ frames, pal: JT_PAL, ...o });
const over = (frames) => JT(frames, { ring: false });
const WHO = Object.keys(PEOPLE);
const COUPLE = couple(false), COUPLE_HOOD = couple(true);
const ART = {
  ...Object.fromEntries(WHO.map((who) => [who, JT(people(who))])),
  ...Object.fromEntries(WHO.map((who) => [`${who}Hood`, JT(people(who, true))])),
  ...Object.fromEntries(WHO.flatMap((who) => [[`${who}Snow`, over(snowTop(people(who), { rel: true }))], [`${who}Shades`, over(shadesOn(people(who), shadesAt([], true)))]])),
  paar: JT(COUPLE), paarHood: JT(COUPLE_HOOD), paarSnow: over(snowTop(COUPLE, { rel: true })),
  berg: JT(BERG), bergSnow: over(BERG_SNOW), brunnen: JT(WELL), band: over(RIBBON),
  spargel: JT([SPARGEL]), laterne: JT([LANTERN]), blumen: JT([FLOWERS]), baender: JT([BANDS]),
};
const sprites = lazyArt(ART);
// Where each sits on a figure's painted picture (px).
const HOLD = { spargel: [18, 14], laterne: [20, 16], blumen: [16, 10], baender: [18, 14] };

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen: dressed, carried, lit, watched (ring
// sequences), low, sprung. → { scene, beat, hill (its state, null: no
// hill), end (the lit state), dressed, glow, tries, windy, back, look }
const GLOW_MAX = 110;
const dry = (f) => f !== "rain" && f !== "snow" && !WILD(f);
const glowOf = (ctx) => (ctx.family === "fog" ? GLOW_MAX : ctx.family === "rain" || WILD(ctx.family) ? 56 : ctx.band === "hot" ? 72 : ctx.phase === "dusk" ? 80 : 96);
const BACK = { freezing: 0, cold: 0, cool: 0, mild: 0, warm: 10, hot: 18 };
function plan(ctx, st = {}) {
  const f = ctx.family, wild = WILD(f), ph = ctx.phase;
  const w = {
    end: f === "rain" ? "klein" : "hoch", glow: glowOf(ctx), tries: f === "rain" ? 2 : 1, windy: windOf(ctx) >= 2,
    back: BACK[ctx.band] || 0, look: skyLook(ctx, { warm: !!st.lit }), dressed: true,
  };
  if (smallHours(ctx)) return { ...w, scene: "still", beat: "still", hill: wild ? "zu" : "glut" };
  if (ph === "dawn") return { ...w, scene: "frueh", beat: "frueh", hill: wild ? "zu" : "rauch" };
  if (!evening(ctx)) {
    const beat = !st.dressed ? "schmuecken" : !st.carried ? "spargel" : "schauen";
    return { ...w, scene: "tag", beat, hill: null, dressed: !!st.dressed };
  }
  const scene = ph === "dusk" ? "abend" : "spaet";
  if (wild) return { ...w, scene, beat: st.lit ? "glut" : "zugedeckt", hill: st.lit ? "rauch" : "zu" };
  if (!st.lit) return { ...w, scene, beat: "anzuenden", hill: "holz" };
  if (!st.low) return { ...w, scene, beat: "wachen", hill: w.end, slump: (st.watched || 0) >= 1 };
  const jump = ph === "night" && !st.sprung && dry(f);
  return { ...w, scene, beat: jump ? "sprung" : "glut", hill: "glut" };
}
// Where the ring stands, px from the fire's middle: nearest first, both
// sides in turn, or the upwind (left) side only in wind; `back` further out.
const NEAR = 58, STEP = 27;
function ringSpots(n, back = 0, windy = false, from = NEAR) {
  return Array.from({ length: n }, (_, i) => (windy ? -(from + back + i * STEP) : (i % 2 ? 1 : -1) * (from + back + Math.floor(i / 2) * STEP)));
}
const ringN = (phone) => (phone ? 3 : 4);
// The hill's height (screen px, above the card) dx px from the fire.
const riseAt = (dx) => Math.max(0, Math.round(hillH(dx / 2) * 2) - 1);

// ---- the decorations
const BERG_W = 2 * (HW + 2), BERG_H = 2 * (HH + 2), WELL_W_PX = 2 * (WW + 2), WELL_H_PX = 2 * (WH + 2);
const phoneOf = () => innerWidth < 600;
function hillCard(run, W) {
  const all = DECOR.forDecor(run.owner), kept = W.hillEl && all.find((c) => c.el === W.hillEl);
  if (kept) return kept;
  const own = ownCard(run), spot = { w: BERG_W, up: BERG_H };
  const c = pickCard(all, BERG_W + 100, { room: BERG_H + 2, own, spot }) || pickCard(all, BERG_W, { room: BERG_H + 2, own, spot }) || pickCard(all, 120, { own, spot });
  if (c) W.hillEl = c.el;
  return c;
}
// The hill's extras: snow on the hill, and on the pile until it is brushed.
function hillExtras(box) {
  if (!box.data.snow) return "";
  const S = sprites(), pile = box.data.pileSnow && box.data.f < 2;
  return frameHtml(S.bergSnow, pile ? 1 : 0, Math.round((box.w - S.berg.w) / 2), box.h - S.berg.h, { cls: "jt-snow" });
}
const hillOf = (W) => propLive(W.hill);
function layHill(X) {
  const { run, ctx, p, W, S } = X, snow = ctx.family === "snow", fog = ctx.family === "fog";
  if (p.hill == null) return null;
  const d = hillOf(W);
  if (d) {
    if (d.data.glow !== p.glow || d.data.snow !== snow || d.data.fog !== fog) Object.assign(d.data, { glow: p.glow, snow, fog, pileSnow: snow }), DECOR.redraw(d);
    emberSet(run, d, p.hill, 2500);
    return d;
  }
  const card = hillCard(run, W);
  if (!card) return null;
  W.hill = emberFire(run, card, {
    id: "johannisfeuer", sprite: S.berg, frames: STATES, lit: BERG, state: p.hill, glow: p.glow, glowMax: GLOW_MAX,
    glowAt: [S.berg.w / 2, 26], smokeAt: [S.berg.w / 2, 8], w: BERG_W, h: BERG_H, step: 700, grow: fadeIn, leave: fadeOut,
    data: { snow, fog, pileSnow: snow }, more: hillExtras,
    // in fog the flames pale and only the glow stands out: a soft disc
    drawn: (box) => { const g = box.el.querySelector(".ember-w"); if (g && box.data.fog) g.querySelectorAll(".ember-f img").forEach((im) => { im.style.opacity = "0.62"; }); },
  });
  return hillOf(W);
}
function drawWell(run, box) {
  const S = sprites(), b = box.data;
  let h = frameHtml(S.brunnen, b.f + (b.snow ? 2 : 0), 0, box.h - S.brunnen.h, { cls: "jt-well" });
  if (b.f === 1) h += RIBBONS.map(([x, y], i) => frameHtml(S.band, i, 2 * x, box.h - S.brunnen.h + 2 * y, { cls: "jt-band" })).join("");
  box.el.innerHTML = h;
  const wind = windOf(box.ctx || run.ctx());
  box.el.querySelectorAll(".jt-band").forEach((el, i) => sway(el, wind, { origin: "50% 0%", k: 1 + (i % 2) * 0.4 }));
}
const wellOf = (W) => propLive(W.well);
function layWell(X) {
  const { run, ctx, p, W } = X, snow = ctx.family === "snow", wind = windOf(ctx), f = p.dressed ? 1 : 0;
  const d = wellOf(W);
  if (d) {
    if (d.data.snow !== snow || d.data.wind !== wind) Object.assign(d.data, { snow, wind }), DECOR.redraw(d);
    if (p.dressed && d.data.f !== 1) fadeFrame(run, d, 1, 800);
    return d;
  }
  const all = DECOR.forDecor(run.owner), own = ownCard(run), spot = { w: WELL_W_PX, up: WELL_H_PX };
  const avoid = W.hillEl ? [W.hillEl] : [];
  const c = pickCard(all, WELL_W_PX + 150, { room: WELL_H_PX + 2, own, avoid, spot }) || pickCard(all, WELL_W_PX, { own, avoid, spot }) || pickCard(all, WELL_W_PX, { own, spot });
  if (!c) return null;
  W.well = run.decorate({
    id: "brunnen", zone: "centre-top", at: 0.5, w: WELL_W_PX, h: WELL_H_PX, inset: 8, sink: 3, data: { f, snow, wind },
    pick: onCardEl(c.el), draw: (box) => drawWell(run, box), grow: fadeIn, leave: fadeOut,
  });
  return wellOf(W);
}

// ---- the people
const CAST = { mann: { name: "man" }, frau: { name: "woman" }, kind: { name: "child" }, bauer: { name: "farmer" }, alte: { name: "elder" }, paar: { name: "couple" } };
function member(Y, s) {
  const { C, run, look, S, rain } = Y, kid = s.who === "kind", pair = s.who === "paar";
  const lk = { ...look, acc: look.acc === "umbrella" ? null : look.acc };
  const a = C.actor(S[rain ? `${s.who}Hood` : s.who], CAST[s.who].name, { dress: (el) => LOOKS.dress(run, el, lk, {
    strips: pair ? { snow: S.paarSnow } : { snow: S[`${s.who}Snow`], shades: S[`${s.who}Shades`] }, mouth: kid ? [4, 9] : [6, 10],
    glow: (s.carry || []).includes("laterne") ? 80 : 0,
  }) });
  const m = { ...s, a, props: s.carry || [] };
  for (const k of m.props) run.wear(a.el, S[k], HOLD[k][0], HOLD[k][1], k);
  if (m.props.includes("spargel")) a.carry = CARRY;
  return m;
}
const hold = (C, m, f, ms, d = m.a.d) => $(C.hold([[m.a, f, d]], ms));
const toward = (cx, m) => Math.sign(cx - m.a.x) || 1;
const pace = (X) => { const k = X.look.hurry ? LOOKS.HURRY : 1; return { speed: 70 * k, cycle: 480 / k }; };
// One slip on ice on the way, once a pass.
async function slip(Y, m) {
  if (!Y.look.slip || Y.slipped) return;
  Y.slipped = true;
  const { C } = Y, d = m.a.d;
  C.pose(m.a, SLIP, d);
  await $(C.move(m.a.el, [C.at(m.a, m.a.x, m.a.y), C.at(m.a, m.a.x + d * 14, m.a.y)], 420, "ease-out"));
  m.a.x += d * 14;
  C.pose(m.a, STAND, d);
  await $(C.wait(250));
}

// A scene at a decoration: a route to its card, script(Y) on the card's leg
// (Y.cx its middle, Y.L the leg, Y.d the way the route comes). Without the
// decoration or a route to it: quick(X) and the cast strolls past.
async function atDecor(X, d, specs, script, quick) {
  const { run, look } = X, b = d && firstBox(d), r = b && routeToCard(run, b.card.el, X.side, { room: 44 });
  if (!r) { if (quick) await quick(X); return stroll(X, specs); }
  const cx = b.x + b.w / 2;
  return castPass(run, { side: X.side, legs: r.legs, stand: STAND, ...pace(X) }, async (C, legs) => {
    const L = legs[r.k], dir = legDir(L);
    stretchLeg(L, cx - 210, cx + 210);
    stretchLeg(L, cx + 210, cx - 210);
    const Y = { ...X, C, legs, k: r.k, L, d: dir, cx, rain: X.ctx.family === "rain" || X.ctx.family === "storm", look };
    await script(Y);
  });
}
function stroll(X, specs) {
  return castPass(X.run, { side: X.side, legs: null }, async (C) => {
    const Y = { ...X, C, rain: X.ctx.family === "rain" || X.ctx.family === "storm" };
    const M = specs.slice(0, 3).map((s) => member(Y, s));
    await Promise.all(M.map((m, i) => C.wait(i * 900).then((ok) => ok && C.stroll(m.a, X.side, 9000))));
  });
}
// Places beside a thing in the middle of a card (cx): each wish dx that
// falls off the leg x0…x1, or on someone already placed, takes the nearest
// free place of the others (`spots`, px from cx). A card with no room keeps
// the wish (walkers stay on the card).
function fitSpots(wishes, cx, x0, x1, spots, gap = 24) {
  const lo = Math.min(x0, x1), hi = Math.max(x0, x1), used = [];
  return wishes.map((dx) => {
    const free = (d) => cx + d >= lo && cx + d <= hi && used.every((u) => Math.abs(u - d) >= gap);
    const got = free(dx) ? dx : spots.slice().sort((a, b) => Math.abs(a - dx) - Math.abs(b - dx)).find(free);
    used.push(got != null ? got : dx);
    return got != null ? got : dx;
  });
}
const BY_WELL = [-52, 52, -80, 80, -108, 108, -136, 136], BY_FIRE = [-58, 58, -85, 85, -112, 112, -139, 139, -166, 166];
function fit(Y, M, spots, gap) {
  fitSpots(M.map((m) => m.dx), Y.cx, Y.L.x0, Y.L.x1, spots, gap).forEach((dx, i) => (M[i].dx = dx));
}
// A member comes to stand dx px from the fire or the well, on the hill when
// `up`: from the route's side on foot and up the slope; a place past the
// middle is dropped onto.
async function arrive(Y, m, dx, up) {
  const { C, L, cx } = Y, x = onLeg(L, cx + dx), y = L.y - (up ? riseAt(x - cx) : 0);
  if (dx * Y.d > 0) await $(C.drop(m.a, { ...L, y }, x, -Math.sign(dx)));
  else {
    const foot = onLeg(L, cx - Y.d * Math.max(104, Math.abs(dx)));
    await $(walkRoute(C, Y.legs, m, Y.k, foot));
    await slip(Y, m);
    if (up && riseAt(x - cx) > 0) await $(C.jump(m.a, x, y, 8, STAND, 500));
    else if (Math.abs(x - m.a.x) > 3) await $(C.walk(m.a, L, x));
  }
  C.pose(m.a, STAND, toward(cx, m));
  return true;
}
const arriveAll = (Y, M, up, gap = 700) => fit(Y, M, up ? BY_FIRE : BY_WELL) || $(Promise.all(M.map((m, i) => Y.C.wait(i * gap).then((ok) => ok && safe(() => arrive(Y, m, m.dx, up))))).then((r) => r.every(Boolean)));
const leaveAll = (Y, M, gap = 300) => Promise.all(M.map((m, i) => Y.C.wait(i * gap).then((ok) => ok && Y.C.exit(m.a, Math.sign(m.a.x - Y.cx) || -Y.d))));
// How the ring answers the sky and the fire: palms to the fire in the cold,
// a hand out in rain or snow, else a nod.
async function skyBeat(Y, M, ms = 1400) {
  const { C, p, run } = Y;
  if (p.look === "nod") { M.forEach((m) => nod(run, m.a)); return $(C.wait(700)); }
  return $(C.hold(M.map((m) => [m.a, REACH, toward(Y.cx, m)]), ms));
}
const faceFire = (Y, M, ms) => $(Y.C.hold(M.map((m) => [m.a, STAND, toward(Y.cx, m)]), ms));

// The ring round the fire: who, and where.
function ringCast(p, phone, from) {
  const who = ["frau", "kind", "mann", "alte"].slice(0, ringN(phone));
  const spots = ringSpots(who.length, p.back, p.windy, from);
  return who.map((w, i) => ({ who: w, dx: spots[i] }));
}

// ---- the scenes
const SCENES = {
  // the small hours: a man with a lantern looks at the embers from the foot
  still: (X) => atDecor(X, hillOf(X.W), [{ who: "mann", carry: ["laterne"] }], async (Y) => {
    const m = member(Y, { who: "mann", carry: ["laterne"], dx: -Y.d * 74 });
    await arriveAll(Y, [m], true);
    await faceFire(Y, [m], 2600);
    nod(Y.run, m.a);
    emberSmoke(Y.run, hillOf(Y.W), { n: 2, up: 26 });
    await $(Y.C.wait(1600));
    await leaveAll(Y, [m]);
  }),
  // dawn: one woman by the dressed well in the first light
  frueh: (X) => atDecor(X, wellOf(X.W), [{ who: "frau" }], async (Y) => {
    const m = member(Y, { who: "frau", dx: -Y.d * 52 });
    await arriveAll(Y, [m], false);
    await faceFire(Y, [m], 1800);
    await hold(Y.C, m, REACH, 1400, toward(Y.cx, m));
    await faceFire(Y, [m], 1000);
    await leaveAll(Y, [m]);
  }),
  // the well is hung: flowers and ribbons are brought and put up
  schmuecken: (X) => {
    const specs = [{ who: "frau", carry: ["blumen"], dx: -52 }, { who: "kind", carry: ["baender"], dx: 50 }, !phoneOf() && { who: "alte", dx: -80 }].filter(Boolean);
    const dress = (Y) => { diaryMark(Y.D, "dressed"); const d = wellOf(Y.W); return d ? fadeFrame(Y.run, d, 1, 1600) : true; };
    return atDecor(X, wellOf(X.W), specs, async (Y) => {
      const M = specs.map((s) => member(Y, s));
      await arriveAll(Y, M, false);
      await $(Y.C.hold(M.slice(0, 2).map((m) => [m.a, [REACH, STAND], toward(Y.cx, m)]), 2400, 600));
      M.forEach((m) => m.props.forEach((k) => propDrop(m.a, k)));
      await dress(Y);
      await $(Y.C.hold(M.map((m) => [m.a, STAND, toward(Y.cx, m)]), 1600));
      await $(Y.C.hold([[M[1].a, UP, toward(Y.cx, M[1])]], 900));
      nod(Y.run, M[0].a);
      await $(Y.C.wait(600));
      await leaveAll(Y, M);
    }, dress);
  },
  // the last white asparagus is carried past the well
  spargel: (X) => {
    const specs = [{ who: "frau", dx: -52 }, { who: "bauer", carry: ["spargel"] }];
    return atDecor(X, wellOf(X.W), specs, async (Y) => {
      const { C, L, cx, d } = Y, f = member(Y, specs[0]), b = member(Y, specs[1]);
      diaryMark(Y.D, "carried");
      f.dx = d * 52;
      b.dx = -d * 52;
      fit(Y, [b, f], BY_WELL, 48);
      const watcher = safe(() => arrive(Y, f, f.dx, false));
      await $(walkRoute(C, Y.legs, b, Y.k, onLeg(L, cx + b.dx)));
      await watcher;
      await $(C.hold([[b.a, CARRY, d], [f.a, STAND, -d]], 2200));
      nod(Y.run, f.a);
      await hold(C, f, REACH, 900, -d);
      C.pose(f.a, STAND, -d);
      // on past the well, in front of it, and off
      await $(C.walk(b.a, L, onLeg(L, cx + d * 110)));
      await $(C.exit(b.a, d));
      await leaveAll(Y, [f]);
    }, (Z) => diaryMark(Z.D, "carried"));
  },
  // people stop to look at the well
  schauen: (X) => {
    const specs = [{ who: "alte", dx: -50 }, { who: "kind", dx: 48 }, !phoneOf() && { who: "mann", dx: -78 }].filter(Boolean);
    return atDecor(X, wellOf(X.W), specs, async (Y) => {
      const M = specs.map((s) => member(Y, s));
      await arriveAll(Y, M, false);
      await faceFire(Y, M, 1600);
      await hold(Y.C, M[1], REACH, 1200, toward(Y.cx, M[1]));
      await faceFire(Y, M, 1400);
      await leaveAll(Y, M);
    });
  },
  // people gather; a man lays a light to the pile, steps back, and it catches
  anzuenden: (X) => {
    const ring = ringCast(X.p, phoneOf()).slice(0, 3), place = ringSpots(4, X.p.back, X.p.windy)[3];
    const light = (Y) => { diaryMark(Y.D, "lit"); const d = hillOf(Y.W); return d ? emberSet(Y.run, d, Y.p.end, 4000) : true; };
    const specs = [{ who: "bauer", carry: ["laterne"], dx: place }, ...ring];
    return atDecor(X, hillOf(X.W), specs, async (Y) => {
      const { C, run, ctx, cx } = Y, M = specs.map((s) => member(Y, s)), [lighter, ...rest] = M;
      // he comes first, up to the unlit pile; the others take their places
      fit(Y, rest, BY_FIRE);
      const others = arriveAll(Y, rest, true, 900).catch((e) => e !== STOP && Promise.reject(e));
      const side = Y.windy ? -1 : -Y.d;
      await arrive(Y, lighter, side * 34, true);
      const d = hillOf(Y.W);
      if (ctx.family === "snow" && d) {
        await $(C.hold([[lighter.a, [REACH, STAND], toward(cx, lighter)]], 2200, 300));
        d.data.pileSnow = false;
        DECOR.redraw(d);
        await hold(C, lighter, STAND, 600);
      }
      for (let i = 0; i < Y.p.tries; i++) {
        await hold(C, lighter, REACH, 1400, toward(cx, lighter));
        if (i < Y.p.tries - 1) { emberSmoke(run, d, { n: 3, up: 30 }); await hold(C, lighter, STAND, 900); }
      }
      // back to his place, well away, before any flame stands up
      const back = onLeg(Y.L, cx + side * Math.abs(lighter.dx));
      await $(C.jump(lighter.a, back, Y.L.y - riseAt(back - cx), 10, STAND, 700));
      C.pose(lighter.a, STAND, toward(cx, lighter));
      await others;
      await light(Y);
      Y.p = { ...Y.p, look: skyLook(ctx, { warm: true }) };
      await faceFire(Y, M, 1600);
      await skyBeat(Y, rest, 1800);
      await faceFire(Y, M, 2200);
      await leaveAll(Y, M);
    }, light);
  },
  // the ring round the fire; the second time it has burned down
  wachen: (X) => {
    const specs = ringCast(X.p, phoneOf());
    const count = (Y) => diaryMark(Y.D, "watched", (Y.D.st.watched || 0) + 1);
    const slump = (Y) => { diaryMark(Y.D, "low"); const d = hillOf(Y.W); return d ? emberSet(Y.run, d, "glut", 3500) : true; };
    return atDecor(X, hillOf(X.W), specs, async (Y) => {
      const M = specs.map((s) => member(Y, s));
      await arriveAll(Y, M, true);
      count(Y);
      await faceFire(Y, M, 2000);
      await skyBeat(Y, M.slice(0, 2), 1800);
      if (Y.p.slump) { const s = slump(Y); await faceFire(Y, M, 3000); await s; }
      await $(Y.C.hold([[M[1].a, [UP, STAND], toward(Y.cx, M[1])]], 1200, 400));
      await faceFire(Y, M, 1800);
      await leaveAll(Y, M);
    }, (Z) => { count(Z); return Z.p.slump && slump(Z); });
  },
  // late, the fire burned down: a couple jumps hand in hand over the embers
  sprung: (X) => {
    const ring = ringCast(X.p, phoneOf(), 108).slice(0, phoneOf() ? 2 : 3);
    const specs = [{ who: "paar" }, ...ring];
    return atDecor(X, hillOf(X.W), specs, async (Y) => {
      const { C, L, cx, run } = Y, M = specs.map((s) => member(Y, s)), [pair, ...rest] = M, d = Y.windy ? 1 : Y.d;
      await arriveAll(Y, rest, true, 500);
      const from = onLeg(L, cx - d * 62), to = onLeg(L, cx + d * 62);
      if (d === Y.d) await arrive(Y, pair, -d * 62, true);
      else await $(C.drop(pair.a, { ...L, y: L.y - riseAt(from - cx) }, from, d));
      await $(C.hold([[pair.a, STAND, d], ...rest.map((m) => [m.a, STAND, toward(cx, m)])], 1600));
      diaryMark(Y.D, "sprung");
      await $(C.jump(pair.a, to, L.y - riseAt(to - cx), 36, 4, 1000));
      C.pose(pair.a, STAND, d);
      run.fx(pair.a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.12,.86)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 260 });
      await $(C.hold([[pair.a, UP, d], ...rest.map((m) => [m.a, UP, toward(cx, m)])], 1300));
      await $(C.hold([[pair.a, STAND, -d], ...rest.map((m) => [m.a, STAND, toward(cx, m)])], 1800));
      await leaveAll(Y, M);
    }, (Z) => diaryMark(Z.D, "sprung"));
  },
  // by the embers, from a distance
  glut: (X) => {
    const specs = ringCast(X.p, phoneOf()).slice(0, 3);
    return atDecor(X, hillOf(X.W), specs, async (Y) => {
      const M = specs.map((s) => member(Y, s));
      await arriveAll(Y, M, true);
      await faceFire(Y, M, 2000);
      emberSmoke(Y.run, hillOf(Y.W), { n: 2, up: 26 });
      await skyBeat(Y, M.slice(0, 2), 1600);
      await faceFire(Y, M, 1600);
      await leaveAll(Y, M);
    });
  },
  // a storm: the pile is covered and stays unlit
  zugedeckt: (X) => {
    const specs = [{ who: "bauer", carry: ["laterne"], dx: -58 }, { who: "frau", dx: -86 }];
    return atDecor(X, hillOf(X.W), specs, async (Y) => {
      const M = specs.map((s) => member(Y, s));
      await arriveAll(Y, M, true, 500);
      await hold(Y.C, M[0], REACH, 1100, toward(Y.cx, M[0]));
      await faceFire(Y, M, 900);
      await leaveAll(Y, M);
    });
  },
};

// ---- one sequence
async function play(run, ctx) {
  const W = run.jt || (run.jt = { side: -1 });
  W.side = -W.side;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "jtDate"), p = plan(ctx, D.st);
  const X = { run, ctx, p, D, W, S: sprites(), side: W.side, look: LOOKS.of(ctx) };
  layHill(X);
  layWell(X);
  await SCENES[p.beat](X);
  await run.sleep(1200);
}

defineSeason({
  id: "johannistag-de",
  name: "Johannistag",
  aka: ["Johannisfeuer", "Johanni", "Johannisnacht"],
  since: "0.3.4",
  cultures: ["germany"],
  date: DATE.fixed(6, 24),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "a villager", select: '[data-sf-actor="woman"]' },
    decor: { name: "the fire on the hill", id: "johannisfeuer", min: 1 },
  },
  internals: {
    ART, JT_PAL, sprites, PEOPLE, people, BERG, STATES, BERG_SNOW, WELL, RIBBON, FLAMES, PILE, plan, ringSpots, fitSpots, ringCast, riseAt, hillH, glowOf,
    SLIP, STAND, REACH, UP, CARRY, NEAR, GLOW_MAX,
  },
});
