// saint-jean-fr: Feux de la Saint-Jean, 23–24 Jun (lead-up 22 Jun: villagers carry bundles of sticks to a growing pile on the green; 23 Jun: the last bundle goes on top, at dusk a villager lights the pile, in the evening a ring of dancers hand in hand circles the fire and, once it is low, a couple jumps the embers; 24 Jun: herbs picked in the dew and tied at dawn, cold ashes scattered on the garden in the morning, then the bunch hung at a door beside the grey ring)
//
// One villager carries the whole story: a young woman in a coral dress and a
// straw hat. The green is one decoration on a card: the pile, the fire, the
// ring of dancers, the ash ring, the garden and the door. Everyone who walks
// (bundles, the lighting, the jump, herbs, ashes) is an actor on that card's
// top. The ring is drawn inside the decoration so that dancers pass behind
// and in front of the fire: each dancer and each pair of joined hands has a
// copy behind the fire and one in front, and only the one on its side of the
// ring is shown. No saint, priest or blessing is drawn; nothing is ever on
// the fire, and the jump is over low embers only.

// ---- art
const SJ = {
  ...PAL, ...EMBER,
  C: "#e8735c", R: "#c84b32", S: "#e3c06a", // coral dress, deep red (flames, hat band), straw
  T: "#2f9c8f", V: "#8d6fc0", h: "#cfc9bf", // teal, lavender, grey hair
  t: "#a87c48", q: "#7a5630", c: "#8f9c74", p: "#6d7a58", // stick tones, canvas
  m: "#6fae45", z: "#d9ccb0", Z: "#b7a98c", // leaves, wall stone and its shade
  x: "#8c8880", X: "#b9b4ab", // ash
};
const W0 = 14, H0 = 20;
// One villager, facing right: H hair, J top, L skirt or trousers, Y hat,
// B its band. o: skirt, hat, plait, arm, legs.
function person(o) {
  const g = grid(W0, H0), [P, H] = pen(g), top = o.low || 0;
  // head (rows 2-6, sunk when bent)
  const y = 2 + top;
  H(5, 8, y - 1, "H"); H(4, 9, y, "H");
  for (let k = 1; k <= 3; k++) { P(4, y + k, "H"); H(5, 9, y + k, "s"); }
  P(8, y + 2, "k"); H(6, 8, y + 4, "s");
  if (o.plait) for (let k = 2; k <= 6; k++) P(3, y + k, "H");
  if (o.hat) { H(5, 8, y - 2, "Y"); H(4, 9, y - 1, "B"); H(2, 11, y, "Y"); }
  // body
  const t = 7 + top;
  for (let k = 0; k < 5; k++) H(4, 9, t + k, "J");
  const hem = t + 5;
  if (o.skirt) { H(4, 9, hem, "L"); H(3, 10, hem + 1, "L"); H(3, 10, hem + 2, "L"); if (!top) H(2, 11, hem + 3, "L"); } else { H(4, 9, hem, "L"); H(4, 9, hem + 1, "L"); }
  const ly = o.skirt ? 16 : 14, F = H0 - 1;
  const leg = (a, b, sh) => { for (let k = ly; k < F; k++) { const f = (k - ly + 1) / (F - ly + 1); H(5 + Math.round(a * f), 6 + Math.round(a * f), k, o.skirt ? "s" : "L"); H(8 + Math.round(b * f), 8 + Math.round(b * f), k, o.skirt ? "s" : "L"); } if (sh) { H(5 + a, 7 + a, F, "k"); H(8 + b, 9 + b, F, "k"); } };
  if (o.legs === "tuck") { // a leap: one leg reaching forward, one trailing
    const c = o.skirt ? "s" : "L", y0 = o.skirt ? 16 : 14;
    if (!o.skirt) { H(4, 5, 14, c); H(8, 9, 14, c); P(3, 15, c); P(10, 15, c); }
    P(4, y0, c); P(3, y0 + 1, c); H(1, 2, y0 + 1, "k"); H(9, 11, y0 === 16 ? 16 : 15, c); H(12, 13, y0 === 16 ? 16 : 15, "k");
  }
  else if (o.legs === "crouch") { H(3, 11, 17, "L"); H(3, 11, 18, "L"); H(3, 5, 19, "k"); H(9, 11, 19, "k"); }
  else { const [a, b] = o.legs || [0, 0]; leg(a, b, true); }
  // arms
  const s = t + 1;
  switch (o.arm) {
    case "up": P(10, s, "J"); P(3, s, "J"); for (let k = s - 1; k >= s - 5; k--) { P(11, k, "s"); P(2, k, "s"); } break;
    case "carry": P(10, s + 1, "J"); H(10, 12, s + 2, "s"); break;
    case "fwd": P(10, s, "J"); H(11, 12, s, "s"); P(13, s - 1, "s"); break;
    case "low": P(10, s + 1, "J"); P(11, s + 2, "s"); P(12, s + 3, "s"); P(12, s + 4, "s"); break;
    case "swing": P(10, s, "J"); P(11, s + 1, "s"); P(11, s + 2, "s"); P(3, s, "J"); P(2, s + 2, "s"); break;
    default: P(10, s, "J"); P(10, s + 1, "s"); P(10, s + 2, "s"); P(3, s, "J"); P(3, s + 2, "s");
  }
  return out(g);
}
// Frames: walk 0-3, jump 4, stand 5, arms up 6, carry 7-8, crouch 9, reach 10.
const F = { jump: 4, stand: 5, up: 6, carry: 7, crouch: 9, reach: 10 };
function framesOf(o) {
  const w = [{ legs: [-2, 2], arm: "swing" }, {}, { legs: [2, -2], arm: "swing" }, {}];
  return [...w, { legs: "tuck", arm: "up" }, {}, { arm: "up" }, { legs: [-2, 2], arm: "carry" }, { legs: [2, -2], arm: "carry" }, { low: 4, legs: "crouch", arm: "low" }, { arm: "fwd" }].map((p) => person({ ...o, ...p }));
}
// A ring dancer, 16 × 20, seen from the front (face) or the back (hair),
// arms down and out to the two hands at x 0 and 15; two steps.
function dancer(o, back, step) {
  const g = grid(16, H0), [P, H] = pen(g);
  H(6, 9, 1, "H"); H(5, 10, 2, "H");
  for (let y = 3; y <= 5; y++) { P(5, y, "H"); P(10, y, "H"); H(6, 9, y, back ? "H" : "s"); }
  if (!back) { P(6, 4, "k"); P(9, 4, "k"); H(7, 8, 6, "s"); } else H(7, 8, 6, "H");
  if (o.plait) { if (back) for (let y = 7; y <= 10; y++) P(8, y, "H"); else { P(5, 6, "H"); P(5, 7, "H"); } }
  if (o.hat) { H(6, 9, 0, "Y"); H(5, 10, 1, "B"); H(3, 12, 2, "Y"); }
  for (let y = 7; y <= 11; y++) H(5, 10, y, "J");
  for (const [x, y] of [[4, 8], [3, 9], [2, 10]]) { P(x, y, "J"); P(15 - x, y, "J"); }
  P(1, 11, "s"); P(14, 11, "s"); P(0, 11, "s"); P(15, 11, "s");
  if (o.skirt) { H(5, 10, 12, "L"); H(4, 11, 13, "L"); H(4, 11, 14, "L"); H(3, 12, 15, "L"); } else { for (let y = 12; y <= 14; y++) H(5, 10, y, "L"); }
  const top = o.skirt ? 16 : 15, leg = (x, up) => { for (let y = top; y < H0 - 1 - up; y++) H(x, x + 1, y, o.skirt ? "s" : "L"); H(x, x + 1, H0 - 1 - up, "k"); };
  leg(5, step ? 1 : 0); leg(9, step ? 0 : 1);
  return out(g);
}
// Who is who. The first is the villager of the story, the second her partner.
const CAST = [
  { id: "me", H: "a", J: "C", L: "C", Y: "S", B: "R", skirt: true, hat: true, plait: true },
  { id: "him", H: "k", J: "u", L: "l" },
  { id: "p2", H: "b", J: "y", L: "y", skirt: true },
  { id: "p3", H: "h", J: "w", L: "a" },
  { id: "p4", H: "k", J: "T", L: "u", skirt: true },
  { id: "p5", H: "l", J: "e", L: "k" },
  { id: "p6", H: "a", J: "V", L: "V", skirt: true },
  { id: "p7", H: "b", J: "d", L: "u" },
];
const tinted = (p, frames) => tint(frames, { H: p.H, J: p.J, L: p.L, Y: p.Y, B: p.B });
// Hoods (rain and storm): a canvas hood over the hair, for walkers and dancers.
const HOOD = (frames) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2), top = f.findIndex((r) => /[HYB]/.test(r));
  for (let y = top; y < top + 5 && y < f.length; y++) for (let x = 0; x < f[y].length; x++) if ("HYB".includes(f[y][x]) || (y === top + 1 && f[y][x] === "s")) px(g, x + 1, y + 1, "c");
  return out(g);
});
const WALK = Object.fromEntries(CAST.map((p) => [p.id, tinted(p, framesOf(p))]));
const RAW = Object.fromEntries(CAST.map((p) => [p.id, [dancer(p, false, 0), dancer(p, false, 1), dancer(p, true, 0), dancer(p, true, 1)]]));
const DANCE = Object.fromEntries(CAST.map((p) => [p.id, tinted(p, RAW[p.id])]));
const ALL_WALK = framesOf({ hat: true, skirt: true });

// A fagot: a tied bundle of sticks, 13 × 5.
const BUNDLE = ["..ttqtttqtt..", "tqtttqttttqtt", "qqtqrqqqtrqqq", "tttqrtttqrttq", ".qtt..qtt.qt."];
// The pile, 30 × 32: rows of fagots and long poles leaning to the middle.
// stage 1-3: it grows; 4: the last bundle on top.
const PW = 30, PHG = 32;
function pileArt(stage) {
  const g = grid(PW, PHG), heights = [0, 11, 19, 26, 26], h = heights[stage];
  for (let y = PHG - 1; y >= PHG - h; y--) {
    const half = Math.round(3 + 11 * (y - (PHG - 27)) / 26);
    for (let x = 15 - half; x <= 14 + half; x++) {
      const band = (PHG - 1 - y) % 5;
      px(g, x, y, band === 4 ? "q" : (x + Math.floor((PHG - 1 - y) / 5) * 3) % 7 === 0 ? "r" : (x * 3 + y) % 5 === 0 ? "q" : "t");
    }
  }
  if (stage >= 2) for (const [x0, x1] of [[2, 14], [27, 15], [8, 16]]) line(g, x0, PHG - 1, x1, PHG - h - 2, "a");
  if (stage === 4) {
    const y0 = PHG - h - 5;
    BUNDLE.forEach((r, i) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, 8 + x, y0 + i, ch); }));
  }
  return out(g);
}
const PILE = [pileArt(1), pileArt(2), pileArt(3), pileArt(4)];
// The fire, 22 × 30: two shapes of the same small flames over crossed logs.
// lean -1/0/1: the wind.
const TONGUES = [[[5, 12, 3], [11, 2, 5], [17, 9, 3], [8, 7, 2]], [[4, 9, 3], [11, 3, 5], [16, 13, 3], [14, 7, 2]]];
function flame(k, lean, low) {
  const g = grid(22, 30), base = 27;
  for (const [cx, top0, w] of TONGUES[k]) {
    const top = low ? base - Math.round((base - top0) * 0.45) : top0;
    for (let y = top; y <= base; y++) {
      const t = (y - top) / (base - top || 1), half = Math.max(0, Math.round(w * Math.sin(Math.PI * Math.min(1, t * 0.8 + 0.05))));
      const mid = cx + Math.round(lean * (1 - t) * 4);
      for (let x = mid - half; x <= mid + half; x++) px(g, x, y, t > 0.55 && Math.abs(x - mid) < half - 0.4 ? "F" : t > 0.8 ? "R" : "E");
    }
  }
  line(g, 2, 25, 19, 29, "q"); line(g, 2, 29, 19, 25, "a"); line(g, 1, 28, 20, 28, "q");
  return out(g);
}
const FIRE = [0, 1].flatMap((k) => [flame(k, 0), flame(k, -1), flame(k, 1), flame(k, 0, true)]);
// Low embers, 22 × 7, and the grey ring they leave, 34 × 9.
const EMBERS = (() => {
  const g = grid(22, 7);
  for (let y = 2; y < 7; y++) for (let x = 0; x < 22; x++) {
    if (Math.abs(x - 10.5) > 5 + (y - 2) * 1.6) continue;
    px(g, x, y, (x * 7 + y * 5) % 9 === 0 ? "F" : (x * 3 + y * 7) % 4 === 0 ? "E" : (x + y) % 3 ? "q" : "R");
  }
  return out(g);
})();
const ASH = (() => {
  const g = grid(34, 9);
  for (let y = 0; y < 9; y++) for (let x = 0; x < 34; x++) {
    const d = ((x - 16.5) / 16.5) ** 2 + ((y - 4) / 4.2) ** 2;
    if (d > 1) continue;
    // a dark scorched rim, soft grey ash inside, a few charred ends
    px(g, x, y, d > 0.6 ? "k" : d > 0.4 ? "x" : "X");
  }
  for (const [x, y] of [[9, 3], [10, 3], [11, 4], [19, 5], [20, 5], [21, 4], [15, 6], [23, 3], [14, 2]]) px(g, x, y, "q");
  return out(g);
})();
// A small wooden bowl heaped with ash.
const BOWL = ["..xXXx..", ".XxXXxX.", "tttttttt", ".qqqqqq.", "..qqqq.."];
// Canvas over the pile (dusk, rain) and a canvas roof on two posts (night, rain).
const TARP = (() => {
  const g = grid(34, 33);
  for (let y = 0; y < 33; y++) { const half = Math.round(4 + 13 * Math.sqrt(y / 32)); for (let x = 17 - half; x < 17 + half; x++) px(g, x, y, (x + y * 2) % 9 === 0 || y > 30 ? "p" : "c"); }
  return out(g);
})();
const ROOF = (() => {
  const g = grid(48, 34);
  for (let y = 0; y < 6; y++) for (let x = 6 - y; x < 42 + y; x++) px(g, x, y, y === 5 ? "p" : "c");
  for (const x of [1, 46]) for (let y = 6; y < 34; y++) px(g, x, y, "a");
  return out(g);
})();
// Herbs in the grass (yellow and white flowers), the tied bunch, the garden
// bed (two rows of greens in soil) and a house door in a stone front.
const TUFT = [".y.....n..", "yey...nen.", ".y..y..n..", ".e.yey.e..", "..e.y..e.y", "m.e.e.meye", "mm.eeem.e.", ".mmeeemem.", "..mmmmmm.."];
const BUNCH = [".y.n.y.", "ynyeyny", ".eeyee.", "..eee..", "..rrr..", "..eee..", "..e.e.."];
const BED = (() => {
  const g = grid(30, 11);
  for (let y = 6; y < 11; y++) for (let x = 0; x < 30; x++) px(g, x, y, y % 2 ? "a" : "q");
  for (let k = 0; k < 6; k++) { const x = 2 + k * 5; [".mm.", "mmem", "emme"].forEach((r, i) => [...r].forEach((ch, d) => { if (ch !== ".") px(g, x + d, 4 + i - (k % 2), ch); })); }
  return out(g);
})();
const DOOR = (() => {
  const g = grid(26, 34);
  for (let y = 7; y < 34; y++) for (let x = 2; x < 24; x++) px(g, x, y, (y % 4 === 0 || (x + (y >> 2) * 3) % 7 === 0) ? "Z" : "z");
  for (let y = 0; y < 8; y++) for (let x = 12 - y - 4; x <= 13 + y + 4; x++) px(g, x, y, y === 7 ? "d" : (x + y) % 3 ? "r" : "d");
  for (let y = 14; y < 34; y++) for (let x = 7; x < 19; x++) px(g, x, y, x === 7 || x === 18 || y === 14 ? "q" : (x % 4 === 0 ? "q" : "a"));
  px(g, 16, 25, "y");
  return out(g);
})();
const NOTE = ["..kk.", "..k.k", "..k..", "kkk..", "kkk.."];
const SPILL = ["q.......", ".q......", "..q.....", "...q....", "....q...", ".....R..", ".....EF.", "......F."];

const sj = (frames, o = {}) => ({ frames, pal: SJ, ...o });
const over = (frames) => sj(frames, { ring: false });
const ART = {
  ...Object.fromEntries(CAST.map((p) => [p.id, sj(WALK[p.id])])),
  ...Object.fromEntries(CAST.map((p) => [`${p.id}Ring`, sj(DANCE[p.id])])),
  snow: over(snowTop(ALL_WALK, { rel: true })), shades: over(shadesOn(ALL_WALK, shadesAt([9], true))), hood: over(HOOD(ALL_WALK)),
  ...Object.fromEntries(CAST.map((p) => [`${p.id}Hood`, over(HOOD(RAW[p.id]))])),
  ...Object.fromEntries(CAST.map((p) => [`${p.id}Snow`, over(snowTop(DANCE[p.id], { rel: true }))])),
  bundle: sj([BUNDLE]), pile: sj(PILE), pileSnow: over(snowTop(PILE, { rel: true, maxRow: 12 })), fire: sj(FIRE), embers: sj([EMBERS]), ash: sj([ASH]),
  tarp: sj([TARP]), roof: sj([ROOF]), tuft: sj([TUFT]), bunch: sj([BUNCH]), bowl: sj([BOWL]), bed: sj([BED]), door: sj([DOOR]), note: sj([NOTE], { scale: 2 }), spill: sj([SPILL]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// Which scene plays: 22 June (lead), 23 June (day 0), 24 June (day 1), by the
// phase (cell: 0 small hours, 1 dawn … 5 evening).
function sceneOf(ctx) {
  const c = cell(ctx);
  if (ctx.part === "lead") return c === 0 || c === 5 ? "watch" : "gather";
  if (!ctx.dayIndex) return ["stands", "crown", "crown", "crown", "light", "dance"][c];
  return ["embers", "herbs", "ashes", "door", "door", "door"][c];
}
// The story's choices for one sequence.
function plan(ctx) {
  const scene = sceneOf(ctx), wet = ctx.family === "rain" || ctx.family === "storm", wind = windOf(ctx) >= 2;
  const hot = ctx.band === "hot", fog = ctx.family === "fog";
  return {
    scene, wet, storm: WILD(ctx.family), snow: ctx.family === "snow", hot, cold: ctx.band === "freezing" || ctx.band === "cold", wind, fog,
    // the pile is kept under canvas until the evening; in the night the fire burns low under a canvas roof
    cover: wet && scene === "light", roof: wet && scene === "dance",
    lamps: lampsLit(ctx), glow: fog ? 96 : hot ? 64 : 82, revMs: hot ? 24000 : ctx.family === "storm" ? 11000 : 17000,
    dancers: wind ? 5 : 8, water: ctx.family === "snow" || ctx.band === "freezing" ? "frost" : wet ? "rain" : "dew",
    // the pile as the sequence starts: stage 1-4
    stage: { watch: 2, gather: ctx.phase === "dawn" ? 1 : 2, stands: 4, crown: 3, light: 4 }[scene] || 4,
  };
}

// ---- the ring (pure)
// Where dancer i of n stands at angle turn: around an ellipse rx × ry, the
// front half (y > 0) nearer the viewer. Without wind a closed ring; with wind
// an open curve on the windward side (dir: the way the flames lean), swaying.
function ringSpot(i, n, turn, rx, ry, dir = 0) {
  const a = dir ? (dir > 0 ? Math.PI : 0) + ((i - (n - 1) / 2) * 40 * Math.PI) / 180 + 0.14 * Math.sin(turn) : turn + (2 * Math.PI * i) / n;
  const s = Math.sin(a);
  return { x: rx * Math.cos(a), y: ry * s, front: s >= 0, hop: -2 * Math.abs(Math.sin(4 * turn + i)) };
}
const HANDS = { x: 14, y: -17 }; // a dancer's hands from the feet (px)
// The link between the hands of two neighbours: from a to b → { x, y, len, deg }.
function handLink(a, b) {
  const s = Math.max(-1, Math.min(1, (b.x - a.x) / (2 * HANDS.x)));
  const x0 = a.x + s * HANDS.x, y0 = a.y + HANDS.y + a.hop, x1 = b.x - s * HANDS.x, y1 = b.y + HANDS.y + b.hop;
  return { x: x0, y: y0, len: Math.hypot(x1 - x0, y1 - y0), deg: (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI, front: a.y + b.y >= 0 };
}

// ---- the green: one decoration
const H = 92, SINK = 4, GROUND = H - SINK; // GROUND: the card's top edge in the box
const ringRx = (w) => Math.min(70, (w - 44) / 2);
const RY = 17, CY = 66;
const pos = (x, y, inner, cls = "", style = "") => `<div${cls ? ` class="${cls}"` : ""} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;${style}">${inner}</div>`;
const at = (sp, cx, foot, f = 0, o) => frameHtml(sp, f, cx - sp.w / 2, foot - sp.h, o);
const grass = (w, top, height) => `<div style="position:absolute;left:4px;width:${w - 8}px;top:${top}px;height:${height}px;border-radius:50%;background:radial-gradient(ellipse,rgba(112,168,72,.92) 0%,rgba(96,150,62,.85) 62%,rgba(96,150,62,0) 72%)"></div>`;
// The ring's dancers: two copies each, behind and in front of the fire.
function ringHtml(S, v, p, cx, w, layer) {
  const rx = ringRx(w), n = p.dancers;
  let h = "";
  for (let i = 0; i < n - (p.wind ? 1 : 0); i++) h += `<div data-link="${i}" data-layer="${layer}" style="position:absolute;left:0;top:0;width:100px;height:4px;transform-origin:0 50%;background:linear-gradient(#33201f 0 1px,#f3c39c 1px 3px,#33201f 3px 4px)"></div>`;
  for (let i = 0; i < n; i++) {
    const c = CAST[i], sp = S[`${c.id}Ring`], f = layer === "front" ? 2 : 0;
    let inner = frameHtml(sp, f, 0, 0, { cls: "sj-step" });
    if (p.wet) inner += frameHtml(S[`${c.id}Hood`], f, 0, 0, { cls: "sj-hood" });
    else if (p.snow) inner += frameHtml(S[`${c.id}Snow`], f, 0, 0, { cls: "sj-hood" });
    h += `<div data-dancer="${i}" data-layer="${layer}" data-sf-who="${c.id}" style="position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px">${inner}</div>`;
  }
  return `<div class="sj-ring sj-${layer}" style="position:absolute;left:${Math.round(cx)}px;top:${CY}px;width:0;height:0">${h}</div>`;
}
// Animate the ring: translate and opacity only, one turn per revMs.
function ringMove(run, box, p, w) {
  const rx = ringRx(w), n = p.dancers, K = 48, dir = p.wind ? 1 : 0, ms = p.revMs;
  const steps = Array.from({ length: K + 1 }, (_, k) => Array.from({ length: n }, (_, i) => ringSpot(i, n, (2 * Math.PI * k) / K, rx, RY, dir)));
  const delay = -(performance.now() % ms);
  const go = (el, kf) => run.fx(el, kf, { duration: ms, iterations: Infinity, delay });
  for (const el of box.el.querySelectorAll("[data-dancer]")) {
    const i = +el.dataset.dancer, front = el.dataset.layer === "front", spH = parseFloat(el.style.height), spW = parseFloat(el.style.width);
    go(el, steps.map((s) => ({ transform: `translate(${Math.round(s[i].x - spW / 2)}px,${Math.round(s[i].y + s[i].hop - spH + 2)}px)`, opacity: s[i].front === front ? 1 : 0 })));
    for (const img of el.querySelectorAll("img")) {
      const fw = spW, base = front ? 2 : 0;
      run.fx(img, [{ transform: `translateX(${-base * fw}px)` }, { transform: `translateX(${-(base + 2) * fw}px)` }], { duration: p.hot ? 1100 : 760, easing: "steps(2)", iterations: Infinity, delay: -i * 170 });
    }
  }
  for (const el of box.el.querySelectorAll("[data-link]")) {
    const i = +el.dataset.link, front = el.dataset.layer === "front";
    // unwrap the angle, so a link never spins the long way round between two keys
    let prev = null;
    go(el, steps.map((s) => {
      const l = handLink(s[i], s[(i + 1) % n]);
      let deg = l.deg;
      if (prev != null) while (deg - prev > 180) deg -= 360;
      if (prev != null) while (deg - prev < -180) deg += 360;
      prev = deg;
      return { transform: `translate(${l.x.toFixed(1)}px,${(l.y - 2).toFixed(1)}px) rotate(${deg.toFixed(1)}deg) scaleX(${(l.len / 100).toFixed(3)})`, opacity: l.front === front ? 1 : 0 };
    }));
  }
}
function fireHtml(S, v, p, cx, lean) {
  if (!v.fire) return "";
  const glow = (y, size) => steadyGlowHtml(size, cx, y, { opacity: 0.85 });
  if (v.fire === "embers") return glow(CY - 8, 48) + at(S.embers, cx, CY + 4, 0, { cls: "sj-embers" });
  // frames 0-3 and 4-7: upright, leaning left, leaning right, low
  const k = p.roof ? 3 : lean < 0 ? 1 : lean > 0 ? 2 : 0;
  return glow(CY - 22, p.roof ? 60 : p.glow) + at(S.fire, cx, CY + 5, k, { cls: "sj-fire", attrs: `data-from="${k}"`, style: p.hot ? "transform-origin:50% 100%;transform:scale(.85)" : "" });
}
// What stands on the green in scene data v.
function drawGreen(run, box) {
  const v = box.data.v, p = v.p, S = sprites(), w = box.w, cx = w / 2;
  let h = "";
  const ringing = !!v.ring, lean = p.wind ? 1 : 0;
  h += ringing || v.fire ? grass(w, CY - RY - 8, GROUND - (CY - RY - 8)) : grass(w, GROUND - 17, 20);
  if (p.roof && v.fire) h += at(S.roof, cx, CY + 10);
  if (v.ash) h += at(S.ash, v.ash, GROUND - 1, 0, { cls: "sj-ash" });
  if (ringing) h += ringHtml(S, v, p, cx, w, "back");
  h += fireHtml(S, v, p, cx, lean);
  if (ringing) h += ringHtml(S, v, p, cx, w, "front");
  if (v.stage) {
    h += at(S.pile, cx, GROUND - 3, v.stage - 1, { cls: "sj-pile", attrs: `data-stage="${v.stage}"` });
    if (p.snow) h += at(S.pileSnow, cx, GROUND - 3, v.stage - 1);
  }
  if (v.tarp) h += at(S.tarp, cx, GROUND - 3, 0, { cls: "sj-tarp" });
  for (let i = 0; i < (v.spare || 0); i++) h += at(S.bundle, cx + (i % 2 ? 1 : -1) * (30 + 12 * (i >> 1)), GROUND - 1, 0, { cls: "sj-spare" });
  if (v.bed) h += at(S.bed, v.bed, GROUND, 0, { cls: "sj-bed" });
  if (v.door) {
    h += at(S.door, v.door, GROUND, 0, { cls: "sj-door" });
    if (v.hung) h += at(S.bunch, v.door, GROUND - 32, 0, { cls: "sj-hung" });
    if (p.lamps) h += steadyGlowHtml(30, v.door + 17, GROUND - 34, { opacity: 0.8 }) + pos(v.door + 14, GROUND - 37, "", "", "width:6px;height:6px;border-radius:2px;background:#ffd98a;box-shadow:0 0 0 1px #33201f");
  }
  if (v.tufts) v.tufts.forEach((t) => {
    if (t.picked) return;
    h += at(S.tuft, t.x, GROUND, 0, { cls: "sj-tuft" });
    const c = p.water === "frost" ? "#ffffff" : "#d6efff";
    for (const [dx, dy] of [[-6, -13], [5, -15], [1, -9]]) h += pos(t.x + dx, GROUND + dy, "", "sj-dew", `width:3px;height:3px;border-radius:50%;background:${c};box-shadow:0 0 0 1px rgba(60,110,160,.55)`);
  });
  box.el.innerHTML = h;
  const fire = box.el.querySelector(".sj-fire img");
  if (fire) {
    // two shapes of the same flames take turns (frames k and k + 4): the light holds steady
    const from = +box.el.querySelector(".sj-fire").dataset.from, fw = S.fire.w;
    run.fx(fire, [{ transform: `translateX(${-from * fw}px)`, easing: "steps(1,end)" }, { transform: `translateX(${-(from + 4) * fw}px)`, easing: "steps(1,end)", offset: 0.5 }, { transform: `translateX(${-from * fw}px)` }], { duration: 900, iterations: Infinity });
  }
  if (ringing) ringMove(run, box, p, w);
}
const keyOf = (v) => [v.p.scene, v.stage, v.fire, !!v.ring, !!v.tarp, v.p.wet, v.p.snow, v.p.wind, v.p.hot, v.p.lamps, v.p.fog].join();
// The card for the green: of the cards wide enough, the one where it would
// cover least of what is drawn above (#81), the top-most of equals. The
// narrow green (148) where it covers less than half of what the wide one would.
function greenCard(cards, own) {
  const best = (w) => {
    const need = w + 8, fit = cards.filter((c) => c.width >= need && c.el !== own);
    const cost = (c) => Math.min(...[0, 0.25, 0.5, 0.75, 1].map((k) => inkCost(c, c.left + 4 + k * (c.width - need), w, H - SINK)));
    const costs = new Map(fit.map((c) => [c, cost(c)])), least = Math.min(...costs.values());
    const card = pickCard(fit.filter((c) => costs.get(c) <= least * 1.25 + 1), need, { own, room: H - SINK, rnd: () => 0 });
    return card && { card, w, cost: costs.get(card) };
  };
  const wide = best(188), narrow = best(148);
  return wide && !(narrow && narrow.cost < wide.cost / 2) ? wide : narrow;
}
// The decoration on its card, set to scene data v: made once, then a
// cross-fade when the scene changes (never a cut), a redraw otherwise.
function setGreen(run, st, v) {
  const d = st.green;
  if (d && !d.dead) {
    if (keyOf(d.data.v) !== keyOf(v)) return fadeFrame(run, d, v, 1600, "v");
    d.data.v = v;
    DECOR.redraw(d);
    return Promise.resolve(true);
  }
  const own = ownCard(run), cards = DECOR.forDecor(run.owner).filter((c) => c.room >= H - SINK);
  const spot = greenCard(cards, own);
  if (!spot) return Promise.resolve(true);
  const { card } = spot;
  st.green = run.decorate({
    id: "feu", zone: "centre-top", w: spot.w, h: H, inset: 4, sink: SINK, data: { v, el: card.el },
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, draw: (box) => drawGreen(run, box),
  });
  return Promise.resolve(true);
}
const redraw = (st) => { if (st.green && !st.green.dead) DECOR.redraw(st.green); };
const boxOf = (st) => firstBox(st.green);

// ---- the villagers on the card
const NAMES_OF = { me: { name: "villager" }, other: { name: "neighbour" } };
// Each actor: its own look for the weather (hood, snow, shades), lantern, breath.
function villager(X, id) {
  const { C, S, run, look, p } = X;
  const a = C.actor(S[id], (id === "me" ? NAMES_OF.me : NAMES_OF.other).name, {
    speed: 58 * (p.storm ? 1.5 : p.hot ? 0.8 : 1), cycle: p.storm ? 340 : 480,
    dress: (el) => {
      LOOKS.dress(run, el, { ...look, acc: p.wet ? null : look.acc, slip: false }, { strips: { snow: S.snow, shades: S.shades }, glow: 56, mouth: [6, 10] });
      if (p.wet) run.wear(el, S.hood, null, null, "hood");
    },
  });
  a.id = id;
  return a;
}
const hand = (a, sp, x, y, look = "held") => wearFrame(a.el, sp, x, y, look);
const hold = async (X, a, f, ms, d = a.d) => { X.C.pose(a, f, d); return $(X.C.wait(ms)); };
const walkTo = (X, a, x, speed) => { a.carry = a.load ? F.carry : null; return $(X.C.walk(a, X.L, x, speed || a.speed)); };
const enter = async (X, a, x, d, y = X.L.y) => routeStepIn(X, a, x, d, 500, y, F.stand);
const goOff = (X, a, d) => routeStepOut({ C: X.C, L: X.L }, a, d, 20);
// A bundle in the arms (the carry pose).
function load(a, S) { a.load = hand(a, S.bundle, 10, 17, "bundle"); a.carry = F.carry; }
const unload = (a) => { if (a.load) a.load.remove(); a.load = null; a.carry = null; };
const stale = (X) => X.run.ctx() && key(X.run.ctx()) !== X.key;
const key = (ctx) => [ctx.part, ctx.dayIndex, ctx.phase, ctx.rising, ctx.condition, ctx.band].join();

// ---- the scenes (each: what the green shows, and what the villagers do)
const dataOf = (X, extra) => ({ p: X.p, stage: 0, spare: 0, fire: null, ring: false, ...extra });
const pileData = (X) => dataOf(X, { stage: X.st.stage, spare: X.st.spare });
// The bundles tossed up onto the pile (the last one on the 23rd).
async function toss(X, a) {
  const { C, S, st } = X, topY = X.L.y - 3 - [22, 38, 52, 64][st.stage - 1];
  X.C.pose(a, F.up, a.d);
  const from = { x: a.x + a.d * 8, y: a.y - 36 };
  unload(a);
  await $(C.toss(S.bundle, 0, from, { x: X.cx, y: topY + 8 }, 26, 800));
  if (st.stage < X.cap) st.stage++;
  else st.spare = Math.min(3, st.spare + 1);
  setGreen(X.run, st, pileData(X));
  return hold(X, a, F.stand, 500);
}
const SCENES = {
  // 22 June: neighbours bring their bundles one by one.
  async gather(X) {
    const d = X.side, who = [["me", 0], ["p3", 1], ["p2", 2]];
    const list = who.map(([id]) => villager(X, id));
    await Promise.all(list.map(async (a, i) => {
      await $(X.C.wait(i * 2600));
      if (stale(X)) return;
      load(a, X.S);
      await enter(X, a, onLeg(X.L, X.cx - d * (100 + i * 6)), d);
      await walkTo(X, a, X.cx - d * 40);
      await toss(X, a);
      await walkTo(X, a, X.cx - d * (58 + i * 22));
      X.C.pose(a, F.stand, d);
    }));
    await $(X.C.wait(1500));
    await Promise.all(list.map((a) => goOff(X, a, -d)));
  },
  // Evening and small hours of the 22nd: she looks the growing pile over.
  async watch(X) {
    const d = X.side, a = villager(X, "me");
    await enter(X, a, onLeg(X.L, X.cx - d * 80), d);
    await walkTo(X, a, X.cx - d * 38);
    await hold(X, a, F.reach, 2600, d);
    await walkTo(X, a, X.cx - d * 62);
    await hold(X, a, F.stand, 3500, d);
    await goOff(X, a, -d);
  },
  // The small hours of the 23rd: the finished pile; she goes by with her lantern.
  async stands(X) {
    const d = X.side, a = villager(X, "me");
    await enter(X, a, onLeg(X.L, X.cx - d * 90), d);
    await walkTo(X, a, X.cx - d * 40, 34);
    await hold(X, a, F.stand, 1800, d);
    await hold(X, a, F.up, 1200, d);
    await hold(X, a, F.stand, 1800, d);
    await walkTo(X, a, X.cx + d * 70, 34);
    await goOff(X, a, d);
  },
  // 23 June by day: the last bundle goes on top.
  async crown(X) {
    const d = X.side, a = villager(X, "me"), b = villager(X, "him"), c = villager(X, "p4");
    await Promise.all([enter(X, b, onLeg(X.L, X.cx + d * 52), -d), enter(X, c, onLeg(X.L, X.cx + d * 74), -d)]);
    if (!X.st.crowned) { load(a, X.S); X.st.stage = 3; setGreen(X.run, X.st, pileData(X)); }
    await enter(X, a, onLeg(X.L, X.cx - d * 92), d);
    await walkTo(X, a, X.cx - d * 40);
    if (!X.st.crowned) { await toss(X, a); X.st.crowned = true; }
    await Promise.all([hold(X, a, F.up, 1800, d), hold(X, b, F.up, 1800, -d), hold(X, c, F.up, 1800, -d)]);
    await Promise.all([hold(X, a, F.stand, 2500, d), hold(X, b, F.stand, 2500, -d), hold(X, c, F.stand, 2500, -d)]);
    await Promise.all([goOff(X, a, -d), goOff(X, b, d), goOff(X, c, d)]);
  },
  // 23 June at dusk: she lights the foot of the pile and steps back.
  async light(X) {
    const d = X.side, a = villager(X, "me"), b = villager(X, "him"), c = villager(X, "p6");
    await Promise.all([enter(X, b, onLeg(X.L, X.cx + d * 60), -d), enter(X, c, onLeg(X.L, X.cx + d * 82), -d)]);
    await enter(X, a, onLeg(X.L, X.cx - d * 88), d);
    if (X.p.cover) { // the rain: the pile goes under canvas; it is lit late
      await walkTo(X, a, X.cx - d * 40);
      await hold(X, a, F.reach, 900, d);
      X.st.covered = true;
      await setGreen(X.run, X.st, dataOf(X, { stage: 4, tarp: true }));
      await hold(X, a, F.up, 1200, d);
      await walkTo(X, a, X.cx - d * 58);
      await hold(X, a, F.stand, 6000, d);
    } else if (!X.st.lit) {
      await walkTo(X, a, X.cx - d * 40);
      X.C.pose(a, F.crouch, d);
      const spill = hand(a, X.S.spill, 24, 30, "spill");
      await $(X.C.wait(1400));
      puff(X.run, X.cx - d * 14, X.L.y - 12, { n: 4, spread: 10, colour: EMBER.E });
      spill.remove();
      await walkTo(X, a, X.cx - d * 62);
      X.C.pose(a, F.stand, d);
      X.st.lit = true;
      await $(setGreen(X.run, X.st, dataOf(X, { fire: "tall" })));
      await Promise.all([hold(X, a, F.up, 2200, d), hold(X, b, F.up, 2200, -d), hold(X, c, F.up, 2200, -d)]);
      await Promise.all([hold(X, a, F.stand, 2500, d), hold(X, b, F.stand, 2500, -d), hold(X, c, F.stand, 2500, -d)]);
    } else {
      await walkTo(X, a, X.cx - d * 62);
      await Promise.all([hold(X, a, F.stand, 5000, d), hold(X, b, F.stand, 5000, -d), hold(X, c, F.stand, 5000, -d)]);
    }
    await Promise.all([goOff(X, a, -d), goOff(X, b, d), goOff(X, c, d)]);
  },
  // 23 June in the evening: the ring round the fire, then the jump.
  async dance(X) {
    const { run, st, p, S } = X;
    st.lit = true;
    await $(setGreen(run, st, dataOf(X, { fire: "tall", ring: true })));
    for (let t = 0; t < 30; t++) { // about 15 s of dancing, singing
      if (stale(X)) return;
      await $(run.sleep(500));
      const box = boxOf(st);
      if (!box) continue;
      if (t % 5 === 1 && !p.wet) rise(run, box.el, S.note, box.w / 2 + (t % 2 ? 40 : -40), CY - 40, { up: 14, dx: 10, ms: 1800 });
      if (p.cold && t % 6 === 3) puff(run, box.x + box.w / 2 + (t % 4 ? 50 : -50), box.y + CY - 36, { n: 2, spread: 6, colour: "#eef3fb", parent: st.green.g });
    }
    // the fire burns down, the ring lets go and two of them take a run
    await $(setGreen(run, st, dataOf(X, { fire: "embers" })));
    await jumpPair(X, [["p4", 84, -1], ["p6", 104, -1]]);
  },
  // The small hours of the 24th: what is left of the fire; one more jump.
  async embers(X) {
    X.st.lit = true;
    await $(setGreen(X.run, X.st, dataOf(X, { fire: "embers" })));
    await jumpPair(X, [["p4", 86, -1]]);
  },
  // 24 June at dawn: herbs picked in the dew, tied in a bunch.
  async herbs(X) {
    const d = X.side, half = X.w / 2;
    const tufts = [-0.72, -0.38, -0.04].map((k) => ({ x: half + d * k * (half - 14), picked: false }));
    await $(setGreen(X.run, X.st, dataOf(X, { ash: half + d * (half - 34), tufts })));
    const a = villager(X, "me");
    await enter(X, a, onLeg(X.L, X.cx - d * (half - 4)), d);
    let bunch = null;
    for (const t of tufts) {
      if (stale(X)) return;
      await walkTo(X, a, X.cx - half + t.x - d * 14);
      await hold(X, a, F.crouch, 900, d);
      puff(X.run, X.cx - half + t.x, X.L.y - 10, { n: 3, spread: 10, colour: X.p.water === "frost" ? "#ffffff" : "#cfe6ff" });
      t.picked = true;
      redraw(X.st);
      if (!bunch) bunch = hand(a, X.S.bunch, 18, 16, "bunch");
      await hold(X, a, F.stand, 400, d);
    }
    await hold(X, a, F.reach, 1400, d); // tied
    bunch.style.top = "-6px";
    await hold(X, a, F.up, 1600, d);
    bunch.style.top = "16px";
    await hold(X, a, F.stand, 1200, d);
    await walkTo(X, a, X.cx - d * (half + 6));
    await goOff(X, a, -d);
  },
  // 24 June in the morning: cold ash from the ring, scattered on the garden.
  async ashes(X) {
    const d = X.side, half = X.w / 2, ash = half - d * (half - 36), bed = half + d * (half - 34);
    await $(setGreen(X.run, X.st, dataOf(X, { ash, bed })));
    const a = villager(X, "me"), ax = X.cx - half + ash, bx = X.cx - half + bed;
    await enter(X, a, onLeg(X.L, ax - d * 26), d);
    await walkTo(X, a, ax - d * 8);
    await hold(X, a, F.crouch, 1600, d);
    const cup = hand(a, X.S.bowl, 16, 20, "ash");
    puff(X.run, ax, X.L.y - 6, { n: 4, spread: 12, colour: "#b9b4ab" });
    await walkTo(X, a, bx - d * 26);
    for (let i = 0; i < 3; i++) {
      await hold(X, a, F.stand, 350, d);
      X.C.pose(a, F.reach, d);
      puff(X.run, a.x + d * 18, a.y - 20, { n: 6, spread: 18, colour: i % 2 ? "#8c8880" : "#b9b4ab", ms: 900, dy: 14, dx: d * 8 });
      await $(X.C.wait(900));
    }
    cup.remove();
    await hold(X, a, F.stand, 2000, d);
    await walkTo(X, a, bx - d * 60);
    await goOff(X, a, -d);
  },
  // Later on the 24th: the bunch hung at a door; the grey ring stays.
  async door(X) {
    const d = X.side, half = X.w / 2, door = half + d * (half - 26), ash = half - d * (half - 40);
    const at0 = (hung) => dataOf(X, { door, ash, hung });
    await $(setGreen(X.run, X.st, at0(!!X.st.hung)));
    const a = villager(X, "me"), x = X.cx - half + door;
    const bunch = X.st.hung ? null : hand(a, X.S.bunch, 18, 16, "bunch");
    await enter(X, a, onLeg(X.L, x - d * 100), d);
    await walkTo(X, a, x - d * 14);
    if (bunch) {
      await hold(X, a, F.up, 1100, d);
      bunch.remove();
      X.st.hung = true;
      setGreen(X.run, X.st, at0(true));
    }
    await hold(X, a, F.stand, 800, d);
    await walkTo(X, a, x - d * 40);
    await hold(X, a, F.stand, 5000, d);
    await walkTo(X, a, x - d * 110);
    await goOff(X, a, -d);
  },
};
// She and her partner take a run, hand in hand, and clear the embers well
// above them; the others watch from the side.
async function jumpPair(X, watchers) {
  const { C, p } = X, y = X.L.y - 1, d = X.side;
  const look = watchers.map(([id, dx, face]) => ({ a: villager(X, id), dx: dx * d, face: face * d }));
  await Promise.all(look.map((w) => enter(X, w.a, onLeg(X.L, X.cx + w.dx), w.face)));
  const me = villager(X, "me"), him = villager(X, "him");
  await Promise.all([enter(X, me, onLeg(X.L, X.cx - d * 62), d), enter(X, him, onLeg(X.L, X.cx - d * 84), d)]);
  await $(C.wait(900));
  if (stale(X)) return;
  const takeOff = X.cx - d * 30, land = X.cx + d * 52;
  await Promise.all([walkTo(X, me, takeOff, p.storm ? 140 : 110), walkTo(X, him, takeOff - d * 18, p.storm ? 140 : 110)]);
  await Promise.all([$(C.jump(me, land, y, 44, F.jump, 900)), $(C.jump(him, land - d * 18, y, 44, F.jump, 900))]);
  C.land(me, X.L);
  C.land(him, X.L);
  look.forEach((w) => C.pose(w.a, F.up, w.face));
  await hold(X, me, F.up, 1000, -d);
  look.forEach((w) => C.pose(w.a, F.stand, w.face));
  C.pose(him, F.stand, -d);
  await hold(X, me, F.stand, 3200, -d);
  await Promise.all([goOff(X, me, d), goOff(X, him, d), ...look.map((w) => goOff(X, w.a, Math.sign(w.dx)))]);
}
// Without a card for the green: she strolls along the bottom of the screen
// with what the day calls for.
async function stroll(run, p, side) {
  const S = sprites(), look = LOOKS.of(run.ctx());
  await castPass(run, { side, legs: null }, async (C) => {
    const a = villager({ C, S, run, look, p }, "me");
    if (p.scene === "gather" || p.scene === "crown") { hand(a, S.bundle, 10, 17, "bundle"); a.carry = F.carry; }
    else if (p.scene === "herbs" || p.scene === "door") hand(a, S.bunch, 18, 16, "bunch");
    await $(C.stroll(a, side, Math.min(16000, ((innerWidth + 2 * a.w) / 55) * 1000)));
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.sjf || (run.sjf = { seq: 0, stage: 0, spare: 0, dir: Math.random() < 0.5 ? 1 : -1 });
  const seq = st.seq++, p = plan(ctx), look = LOOKS.of(ctx), side = (seq % 2 ? -1 : 1) * st.dir;
  if (!(await run.settle(1500))) return;
  if (st.scene !== p.scene) Object.assign(st, { scene: p.scene, stage: p.stage, spare: 0, lit: p.scene === "dance" || p.scene === "embers", crowned: false, hung: false, covered: false });
  const data = { p, stage: 0, spare: 0, fire: null, ring: false };
  // the green as this scene starts
  const first = p.scene === "gather" || p.scene === "watch" || p.scene === "stands" || p.scene === "crown" ? { ...data, stage: st.stage, spare: st.spare }
    : p.scene === "light" ? (st.lit ? { ...data, fire: "tall" } : { ...data, stage: 4, tarp: p.cover && st.covered })
      : p.scene === "dance" ? { ...data, fire: "tall", ring: true }
        : p.scene === "embers" ? { ...data, fire: "embers" } : null;
  if (first) await setGreen(run, st, first);
  else if (!st.green || st.green.dead) await setGreen(run, st, { ...data, ash: 60 });
  const box = boxOf(st);
  if (!box) { await stroll(run, p, side); await run.sleep(1000); return; }
  const card = box.card, y = card.top - (card.cap ? 2 : 0);
  const L = { c: card, x0: card.left + 12, x1: card.left + card.width - 12, y };
  const X = { run, S, p, st, side, look, key: key(ctx), cap: p.scene === "gather" ? 3 : 4, w: box.w, cx: box.x + box.w / 2 };
  await castPass(run, { side, legs: [L], stand: F.stand }, async (C, legs) => SCENES[p.scene]({ ...X, C, L: legs[0] }));
  await run.sleep(1200);
}

defineSeason({
  id: "saint-jean-fr",
  name: "Feux de la Saint-Jean",
  since: "0.3.4",
  aka: ["la Saint-Jean", "feu de la Saint-Jean"],
  cultures: ["france"],
  date: DATE.fixed(6, 23, 6, 24),
  region: "nationwide",
  // the wood is brought the day before; nothing after the 24th
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the bonfire and the ring of dancers", id: "feu", min: 1 },
  },
  internals: { ART, CAST, FIRE, PILE, sprites, sceneOf, plan, ringSpot, handLink, HANDS, ringRx, RY, CY, H, GROUND },
});
