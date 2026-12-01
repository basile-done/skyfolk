// lazarelul: Lăzărelul (the Saturday before Florii, Orthodox Easter − 8; Dobrogea, Tulcea) with the girls' chain dance (lead-up Mon–Fri, the rehearsal week in everyday dress: the chain grows by one girl a day, sorts itself by height, holds on at the belts, tries the coil and tangles, and on Friday has its beads and the leader her kerchief, while the festive dress airs on a clothes line; the day: in bright dress and beads the line of girls, the tallest in front with a basket, winds along the card tops to a yard gate, coils in front of the host, sings and leaves with an egg, flour or a coin; they gather and sort themselves at dawn, walk home at dusk and share the gifts out evenly by one lantern at night; no afterglow: Florii is the next day)
//
// A small story over six days (the folk custom of Izvoarele only: no saint,
// no folk hero of the songs, no bride, no church, no candles or willow; the
// songs are plain music notes):
//   lead 0 (Mon)  the first step: the tallest girl and the smallest; one slow
//                 coil, the small one overshoots and steps back.
//   lead 1 (Tue)  three girls arrive out of order and hop past each other
//                 until the heights step down, then walk on.
//   lead 2 (Wed)  four girls, hands on belts, a wave down the line at every
//                 jump; a clothes line with one festive skirt airing on a
//                 card, the smallest waves at it.
//   lead 3 (Thu)  five girls try the coil: one tangles (the last turns the
//                 wrong way, two hop), the leader looks back; the next try
//                 works and a note rises.
//   lead 4 (Fri)  the whole chain in beads, the line full of dress; the coil
//                 is clean, the leader puts on her kerchief, the others hop.
//                 At night the lead-up is a slow practice by one lantern.
//   day    (Sat)  festive dress: the chain winds to a yard gate, coils in
//                 front of the host, sings (notes rise, a bead twinkles) and
//                 the gift goes in a low arc into the leader's basket (a
//                 flowered napkin to the host now and then). Dawn: the girls
//                 gather on the home cloth, sort by height and fetch the first
//                 egg. Morning, afternoon: yards (the basket fuller in the
//                 afternoon). Dusk: the last yard, then home more slowly; the
//                 basket goes down, the first egg to the smallest. Night: by
//                 one lantern, one egg (and one coin) to each girl in turn,
//                 bread and a jug on the cloth, home one at a time.
// Weather: umbrellas for every second girl in rain (wider gaps, a covered
// basket, the host under the gate roof); a storm runs on without a coil or a
// song; snow on the heads and a winding trail through the caps; fog brings
// the lantern by day and bigger notes; exceptional weather keeps the line at
// one gate. Shawls in the cold, breath with each note and the leader slips
// on ice; heat: shades, a slower walk, the stop in the gate's shade, no bob.

// ---- art
const LZ_PAL = {
  ...PAL,
  m: "#c2378f", // magenta skirt
  j: "#e8862e", // orange skirt
  f: "#ff8fb1", // hair flower, napkin flowers
  c: "#c9971a", // coin shade
  z: "#8d8478", // wool shawl
  Z: "#6e665c", // the shawl's crossing
  x: "#6f7f95", // everyday skirt
  i: "#cfc8b8", // everyday apron
};
// Role letters in the girls' frames, mapped per art entry: S skirt, A apron,
// H hem, N necklace, M its middle bead, B belt, F hair flower, Y its centre.
const roles = (s, a, h, n, mid, b, f, y) => ({ ...LZ_PAL, S: LZ_PAL[s], A: LZ_PAL[a], H: LZ_PAL[h], N: LZ_PAL[n], M: LZ_PAL[mid], B: LZ_PAL[b], F: LZ_PAL[f], Y: LZ_PAL[y] });
const SKIRTS = [["r", "y", "n"], ["e", "r", "y"], ["m", "u", "n"], ["u", "y", "r"], ["j", "e", "n"], ["y", "r", "e"]]; // skirt, apron, hem
const FEST_PAL = SKIRTS.map(([s, a, h]) => roles(s, a, h, "y", "r", "y", "f", "y"));
const PLAIN_PAL = roles("x", "i", "x", "s", "s", "b", "a", "a");

// The six girls, 12 px wide, girl0 the tallest (the leader). Rows per girl:
// hair, blouse, skirt (the head is 4, the neck, belt, stockings and shoes 1
// each); the last is a px narrower.
const LAY = [[2, 4, 6, 0], [2, 4, 5, 0], [2, 3, 5, 0], [1, 3, 5, 0], [1, 3, 4, 0], [1, 2, 4, 1]];
function rowsOf(i) {
  const [hr, br, kr, nar] = LAY[i], hy = hr, ny = hy + 4, by = ny + 1, bl = by + br, ky = bl + 1, sy = ky + kr;
  return { hr, br, kr, hy, ny, by, bl, ky, sy, H: sy + 2, x0: 3 + nar };
}
// Frames: 0–3 walk, 4 jump, 5 slip, 6 stand and sing, 7 receive (knees bent,
// the arm forward: the leader's curtsy, a wave for the others).
const POSES = ["w0", "w1", "w2", "w3", "jump", "slip", "sing", "get"];
const FR = { stand: 1, jump: 4, slip: 5, sing: 6, get: 7 };
const FEET = { w0: [[3, 4], [8, 9]], w1: [[5, 6], [7, 8]], w2: [[4, 5], [9, 10]], w3: [[5, 6], [7, 8]], sing: [[5, 6], [7, 8]], slip: [[2, 3], [9, 10]] };
// One frame of girl i in a pose; layer "body" or an overlay drawn on the
// outlined grid (one px more each side): kerchief, beads, shawl, shades.
function girl(i, pose, layer = "body") {
  const R = rowsOf(i), pts = [], dn = pose === "get" ? 1 : 0;
  const P = (x, y, c) => pts.push([x, y + dn, c]), Hl = (a, b, y, c) => { for (let x = a; x <= b; x++) P(x, y, c); };
  const { hr, br, kr, hy, ny, by, bl, ky, sy, x0 } = R;
  if (layer === "body") {
    if (hr === 2) { Hl(4, 7, 0, "a"); Hl(3, 8, 1, "a"); } else Hl(3, 8, 0, "a");
    P(2, hr - 1, "F"); P(3, hr - 1, "Y"); // a flower at the back of the head
    for (let y = hy; y < hy + 4; y++) { Hl(3, 4, y, "a"); Hl(5, 8, y, "s"); }
    P(5, hy, "a"); P(7, hy + 1, "k");
    if (pose === "sing") P(7, hy + 3, "d");
    const end = pose === "jump" ? ny + 1 : ny + 3; // the braid down the back, a ribbon at its end (lifted in a jump)
    for (let y = hy + 1; y < end; y++) P(2, y, "a");
    P(pose === "jump" ? 1 : 2, end, "r");
    P(5, ny, "N"); P(6, ny, "M"); P(7, ny, "N");
    for (let y = by; y < bl; y++) Hl(x0, 8, y, "w");
    if (br >= 2) P(x0 + 1, by + 1, "r"); // a stitch on the sleeve
    if (pose === "sing") { P(9, by, "w"); P(9, by + 1, "w"); P(9, by + 2, "s"); }
    else if (pose === "slip") { Hl(9, 10, by, "w"); P(11, by - 1, "s"); P(x0 - 1, by, "w"); P(x0 - 2, by - 1, "s"); }
    else if (pose === "get") { Hl(9, 10, by, "w"); P(11, by, "s"); }
    else { Hl(9, 10, bl - 1, "w"); P(11, bl - 1, "s"); } // the hand on the belt of the girl in front
    Hl(x0, 8, bl, "B"); P(6, bl, "k");
    for (let r = 0; r < kr; r++) {
      const t = kr > 1 ? r / (kr - 1) : 1, w = Math.round(2 * t) + (pose === "jump" && r === kr - 1 ? 1 : 0);
      const sh = (pose === "w1" || pose === "w3") && r === kr - 1 ? 1 : 0, y = ky + r;
      Hl(x0 - w + sh, 8 + w + sh, y, r === kr - 1 ? "H" : "S");
      if (r < kr - 1) Hl(6, 8, y, r === kr - 3 ? "r" : r === kr - 2 ? "n" : "A"); // the apron with two stripes
    }
    if (pose === "jump" || pose === "get") { Hl(4, 5, sy, "k"); Hl(7, 8, sy, "k"); } // tucked or bent: shoes only
    else for (const [k, [a, b]] of FEET[pose].entries()) { P(k ? a : b, sy, "w"); Hl(a, b, sy + 1, "k"); }
  } else if (layer === "kerchief") {
    if (hr === 2) Hl(4, 7, 0, "n");
    Hl(3, 8, hr - 1, "n"); P(4, hr - 1, "r"); P(7, hr - 1, "r");
    Hl(3, 5, hy, "n"); P(2, hy + 1, "n"); P(1, hy + 2, "n"); // the tail at the nape
  } else if (layer === "beads") {
    P(5, ny, "y"); P(6, ny, "r"); P(7, ny, "y");
  } else if (layer === "shawl") {
    Hl(x0 - 1, 9, by, "z");
    if (br >= 2) { Hl(x0, 8, by + 1, "z"); P(6, by + 1, "Z"); }
    if (br >= 3) { P(6, by + 2, "Z"); P(7, by + 2, "z"); }
  } else if (layer === "shades") {
    P(7, hy + 1, "k"); P(8, hy + 1, "k");
  }
  return layer === "body" ? dots(blank(12, R.H), pts) : dots(blank(14, R.H + 2), pts, 1, 1);
}
const GIRL = [0, 1, 2, 3, 4, 5].map((i) => POSES.map((p) => girl(i, p)));
const overlay = (layer, i) => POSES.map((p) => girl(i, p, layer));

// The host, 13 × 19: a woman at her gate in a kerchief (K), white blouse, a
// skirt (Q) and an apron striped red, dark and white. 0 stand (hands on the
// apron), 1 give (the arm forward), 2 wave.
function host(pose, layer = "body") {
  const pts = [], P = (x, y, c) => pts.push([x, y, c]), Hl = (a, b, y, c) => { for (let x = a; x <= b; x++) P(x, y, c); };
  if (layer === "body") {
    Hl(4, 9, 0, "K"); Hl(3, 10, 1, "K");
    for (let y = 2; y <= 4; y++) { Hl(3, 5, y, "K"); Hl(6, 9, y, "s"); }
    P(8, 2, "k"); P(10, 3, "s"); Hl(6, 8, 5, "s");
    for (let y = 6; y <= 9; y++) Hl(4, 9, y, "w");
    for (let y = 10; y <= 17; y++) { const w = y >= 14 ? 1 : 0; Hl(3 - w, 10 + w, y, "Q"); if (y <= 16) Hl(7, 9, y, ["r", "k", "n"][(y - 10) % 3]); }
    Hl(4, 5, 18, "k"); Hl(8, 9, 18, "k");
    if (pose === 1) { Hl(10, 11, 7, "w"); P(12, 7, "s"); }
    else if (pose === 2) { P(10, 5, "w"); P(11, 4, "w"); P(11, 3, "s"); }
    else { P(10, 6, "w"); P(10, 7, "w"); P(9, 8, "s"); }
    return dots(blank(13, 19), pts);
  }
  Hl(3, 10, 6, "z"); Hl(4, 9, 7, "z"); P(7, 7, "Z"); P(6, 8, "Z"); // a shawl over the shoulders
  return dots(blank(15, 21), pts, 1, 1);
}
const HOST = [0, 1, 2].map((p) => host(p));
const HOST_PAL = { ...LZ_PAL, K: LZ_PAL.d, Q: LZ_PAL.b }, HOST_B_PAL = { ...LZ_PAL, K: LZ_PAL.e, Q: LZ_PAL.u };
// In snow: snow on her kerchief and the shawl over her shoulders.
const HOST_SNOW = snowTop(HOST, { maxRow: 2, thick: 2, rel: true }).map((f, i) => stamp(f, host(i, "shawl")));

// The yard gate, 22 × 20: two posts, a shingled roof, a half-open leaf of
// pale pickets, a stub of fence on each side.
function gate() {
  const pts = [], P = (x, y, c) => pts.push([x, y, c]), Hl = (a, b, y, c) => { for (let x = a; x <= b; x++) P(x, y, c); };
  Hl(3, 18, 0, "a"); Hl(1, 20, 1, "a"); Hl(0, 21, 2, "a"); Hl(0, 21, 3, "b");
  for (let x = 2; x <= 20; x += 4) { P(x, 1, "l"); P(x + 2, 2, "l"); }
  for (let y = 4; y <= 19; y++) { Hl(3, 4, y, "b"); Hl(17, 18, y, "b"); }
  for (const x of [6, 8, 10]) { P(x, 8, "l"); for (let y = 9; y <= 19; y++) P(x, y, "l"); }
  Hl(6, 10, 11, "b"); Hl(6, 10, 17, "b");
  for (const x of [0, 2, 20]) for (let y = 13; y <= 19; y++) P(x, y, "l");
  Hl(0, 2, 15, "b"); Hl(19, 21, 15, "b"); P(21, 13, "l"); P(21, 19, "l");
  return dots(blank(22, 20), pts);
}

// The leader's basket, 7 × 6: 0 empty, 1 an egg, 2 eggs and a flour sack, 3 heaped.
const BASKET_BODY = ["blblblb", "bbbbbbb", "blblblb", ".bbbbb."];
const BASKET = [["..bbb..", ".b...b."], ["..bbb..", ".b.n.b."], ["..bbb..", ".bnwnb."], ["..bnb..", ".bnwyb."]].map((top) => [...top, ...BASKET_BODY]);
const COVER = ["..nnn..", ".nnnnn.", "nnnnnnn"];
const LANTERN = [".kkk.", "k...k", ".kkk.", "kyyyk", "kyyyk", "kyyyk", ".kkk.", "..k.."];
const EGG = [".nnn.", "nnnnn", "nnnnn", "nnnng", "nnngg", ".ngg."];
const FLOUR = ["..b.b..", "...b...", ".nnnnn.", "nnnnnnn", "nnnnnnn", "nnnnngn", "nnnnggn", ".nnggg."];
const COIN = [".yyy.", "yyyyy", "ycccy", "yyyyy", ".yyy."];
const NAPKIN = ["nnnnnn", "nfnnen", "nnnfnn", "nennfn", "nnnnnn"];
const NOTE = ["..yy.", "..y.y", "..y..", "..y..", ".yy..", "yyy..", ".y..."];
const NOTE_BIG = ["...yy.", "...y.y", "...y.y", "...y..", "...y..", ".yyy..", "yyyy..", ".yy..."];
const SPARK = [".n.", "nyn", ".n."];
// The clothes line, 30 × 14: a cord between two poles; 1, 2 or 3 pieces of
// festive dress airing on it (a red skirt, a white blouse, a green skirt).
function clothesLine(n) {
  const pts = [], P = (x, y, c) => pts.push([x, y, c]), Hl = (a, b, y, c) => { for (let x = a; x <= b; x++) P(x, y, c); };
  for (let y = 0; y <= 13; y++) { P(0, y, "b"); P(29, y, "b"); }
  for (let x = 1; x <= 28; x++) P(x, x > 7 && x < 22 ? 2 : 1, "k");
  const skirt = (x, c, hem) => { P(x + 3, 2, "k"); Hl(x + 1, x + 5, 3, c); Hl(x + 1, x + 5, 4, c); for (let y = 5; y <= 8; y++) Hl(x, x + 6, y, c); Hl(x, x + 6, 9, hem); };
  skirt(4, "r", "y");
  if (n >= 1) { P(15, 3, "k"); Hl(12, 18, 3, "n"); for (let y = 4; y <= 8; y++) Hl(13, 17, y, "n"); P(15, 5, "r"); P(12, 4, "n"); P(18, 4, "n"); }
  if (n >= 2) skirt(21, "e", "n");
  return dots(blank(30, 14), pts);
}
// The home cloth on a card, 20 × 8: 0 empty, 1 the basket set down on it, 2 a
// round loaf and a jug.
function homeCloth(n) {
  let rows = dots(blank(20, 8), [...Array.from({ length: 18 }, (_, k) => [k + 1, 6, "n"]), ...Array.from({ length: 20 }, (_, k) => [k, 7, "r"]), [0, 6, "r"], [19, 6, "r"]]);
  if (n === 1) rows = stamp(rows, BASKET[3], 6, 0);
  if (n === 2) rows = stamp(rows, [".....uu.", "....uuuu", "..ll.uvuuu", ".llll.uuuu", "lllllluuuu", "bbbbbbuuuu"].map((r) => r.padEnd(10, ".")), 4, 0);
  return rows;
}

const ART = {
  ...Object.fromEntries(GIRL.flatMap((f, i) => [
    [`girl${i}`, { frames: f, pal: FEST_PAL[i] }],
    [`plain${i}`, { frames: f, pal: PLAIN_PAL }],
    [`snow${i}`, { frames: snowTop(f, { maxRow: 2, thick: 2, rel: true }), ring: false, pal: LZ_PAL }],
    [`shades${i}`, { frames: overlay("shades", i), ring: false, pal: LZ_PAL }],
    [`shawl${i}`, { frames: overlay("shawl", i), ring: false, pal: LZ_PAL }],
    [`beads${i}`, { frames: overlay("beads", i), ring: false, pal: LZ_PAL }],
  ])),
  kerchief: { frames: overlay("kerchief", 0), ring: false, pal: LZ_PAL },
  host: { frames: HOST, pal: HOST_PAL },
  hostB: { frames: HOST, pal: HOST_B_PAL },
  hostSnow: { frames: HOST_SNOW, ring: false, pal: LZ_PAL },
  gate: { frames: [gate()], pal: LZ_PAL },
  basket: { frames: BASKET, pal: LZ_PAL },
  basketCover: { frames: [COVER], pal: LZ_PAL },
  lantern: { frames: [LANTERN], pal: LZ_PAL },
  egg: { frames: [EGG], pal: LZ_PAL },
  flour: { frames: [FLOUR], pal: LZ_PAL },
  coin: { frames: [COIN], pal: LZ_PAL },
  napkin: { frames: [NAPKIN], pal: LZ_PAL },
  note: { frames: [NOTE], pal: LZ_PAL },
  noteBig: { frames: [NOTE_BIG], pal: LZ_PAL },
  spark: { frames: [SPARK], ring: false, pal: LZ_PAL },
  line: { frames: [0, 1, 2].map(clothesLine), pal: LZ_PAL },
  home: { frames: [0, 1, 2].map(homeCloth), pal: LZ_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const LESSONS = ["step", "sort", "belts", "coil-try", "ready"];
const DAY_BEATS = { night: "share", dawn: "gather", morning: "yards", afternoon: "yards", dusk: "home" };
// The chain: 4 girls on a narrow screen, 6 on a wide one, else 5.
const chainSize = (width) => (width < 500 ? 4 : width >= 900 ? 6 : 5);
// Folds of the coil: two in fair weather that is neither cold nor hot, none
// in a storm or exceptional weather, else one.
function foldsOf(ctx) {
  const f = ctx.family, b = ctx.band;
  if (f === "storm" || f === "exceptional") return 0;
  return (f === "clear" || f === "partly") && (b === "cool" || b === "mild" || b === "warm") ? 2 : 1;
}
// An order of arrival that is not by height, sorted again with one or two
// hops past each other (adjacent swaps).
function arrival(girls, rnd = Math.random) {
  const inv = (a) => a.reduce((n, g, i) => n + a.slice(i + 1).filter((h) => h < g).length, 0);
  for (let t = 0; t < 12; t++) {
    const a = girls.slice().sort(() => rnd() - 0.5), k = inv(a);
    if (k >= 1 && k <= 2) return a;
  }
  const a = girls.slice();
  if (a.length > 1) [a[0], a[1]] = [a[1], a[0]];
  return a;
}
// One sequence's plan. rnd: chance; width: the screen's (the chain's size). → {
//   beat (lead: step | sort | belts | coil-try | ready; the day: gather |
//   yards | home | share, stand in exceptional weather), girls (in line
//   order: 0 the tallest), arrive (the order they arrive in), folds, gap,
//   festive, kerchief, beads, basket (its frame at the start), gift, napkin,
//   lantern (the leader's), umbrellas (line positions), notes, sing, twinkle,
//   bigNotes, shawl, breath, slip, speed, bob, underRoof (the host in the
//   gateway), cover (the basket), hostKind, coins (at the share-out), line
//   (the clothes line's frame) and lineCards, tangle, overshoot, oneCard }
function plan(ctx, rnd = Math.random, width = 1280) {
  if (typeof rnd !== "function") rnd = Math.random;
  if (!(width > 0)) width = 1280;
  const lead = ctx.part === "lead", idx = lead ? Math.max(0, Math.min(4, ctx.dayIndex || 0)) : 0;
  const ph = ctx.phase, fam = ctx.family, band = ctx.band, night = ph === "night", n = chainSize(width);
  const storm = fam === "storm", exc = fam === "exceptional", wet = fam === "rain" || storm, hot = band === "hot";
  let beat = lead ? LESSONS[idx] : DAY_BEATS[ph] || "yards";
  if (!lead && exc && !night) beat = "stand";
  let size = Math.min(lead ? [2, 3, 4, 5, n][idx] : n, n);
  if (lead && night) size = Math.min(size, 2);
  const girls = lead && idx === 0 ? [0, 5] : Array.from({ length: size }, (_, i) => i);
  const r = [rnd(), rnd(), rnd(), rnd(), rnd()];
  const warmth = band === "mild" || band === "warm" ? 1 : 0;
  const notes = storm ? 0 : lead ? (night ? 0 : { step: 0, sort: 0, belts: 0, "coil-try": 1, ready: r[3] < 0.5 ? 1 : 2 }[beat] + (ph === "afternoon" ? 1 : 0)) : 3 + warmth;
  return {
    beat, girls, size: girls.length,
    arrive: beat === "sort" || beat === "gather" ? arrival(girls, rnd) : girls.slice(),
    folds: foldsOf(ctx),
    gap: wet ? 26 : 22,
    festive: !lead,
    kerchief: !lead || idx === 4,
    beads: lead && idx === 4,
    basket: lead ? null : { night: 3, dawn: 0, morning: 0, afternoon: 1, dusk: 2 }[ph] ?? 0,
    gift: ph === "dawn" ? "egg" : r[0] < 0.5 ? "egg" : r[0] < 0.75 ? "flour" : "coin",
    napkin: !lead && r[1] < 1 / 3,
    lantern: night || fam === "fog",
    umbrellas: wet ? [0, 2, 4].filter((p) => p < girls.length) : [],
    notes, sing: !storm, twinkle: fam === "clear" && !night && !lead, bigNotes: fam === "fog",
    shawl: band === "freezing" || band === "cold",
    breath: band === "freezing",
    slip: band === "freezing" && fam !== "snow",
    speed: (hot ? 0.85 : band === "warm" ? 0.9 : 1) * (lead && night ? 0.8 : 1),
    bob: !hot,
    underRoof: wet || hot,
    cover: wet,
    hostKind: r[2] < 0.5 ? "host" : "hostB",
    coins: r[3] < 0.5,
    line: lead && idx >= 2 ? idx - 2 : null,
    lineCards: idx === 4 ? 2 : 1,
    tangle: { who: r[4] < 0.5 ? "last" : "second", first: r[1] >= 0.25 },
    overshoot: r[2] < 0.5,
    gates: width >= 900 ? 3 : 2,
    oneCard: exc,
  };
}

// ---- where the girls stand
const GAP_FRONT = 26; // px from the leader to the host she faces
const PAD = 26;
const dirOf = (L) => Math.sign(L.x1 - L.x0) || 1;
const onLeg = (L, x) => Math.min(Math.max(L.x0, L.x1), Math.max(Math.min(L.x0, L.x1), x));
// back px behind x on leg k along the route (onto the legs before it when the
// leg is too short; never before the first leg's start). → { leg, x }
function trailSpot(legs, k, x, back) {
  let g = k, L = legs[g], pos = onLeg(L, x), room = Math.abs(pos - L.x0);
  while (back > room && g > 0) { back -= room; g--; L = legs[g]; pos = L.x1; room = Math.abs(L.x1 - L.x0); }
  return { leg: g, x: pos - dirOf(L) * Math.min(back, room) };
}
// The room a coil needs behind the leader's spot (its 60 px fold and the line).
const coilRoom = (n, gap) => Math.max(72, (n - 1) * gap) + 6;
// A leg made long enough: from `back` (or before) to `ahead`, inside its card.
function stretch(L, back, ahead) {
  if (!L.c) return L;
  const d = dirOf(L), cl = (v) => Math.min(L.c.r - PAD, Math.max(L.c.l + PAD, v));
  const b = cl(back), a = cl(ahead);
  if ((L.x0 - b) * d > 0) L.x0 = b; // only ever longer
  if ((a - L.x1) * d > 0) L.x1 = a;
  return L;
}
// A stop on leg k with the leader's spot at x: the leg stretched to hold the
// line (and the coil), folds kept only when they fit. → the stop.
function stopOn(legs, k, x, n, gap, folds, extra = {}) {
  const L = legs[k], d = dirOf(L);
  stretch(L, x - d * coilRoom(n, gap), x + d * 40);
  x = onLeg(L, x);
  const fits = (x - L.x0) * d >= coilRoom(n, gap);
  return { leg: k, x, folds: fits ? folds : 0, ...extra };
}
// The leader's spot for a lesson on leg L: far enough in to coil behind it.
const lessonX = (L, n, gap) => L.x0 + dirOf(L) * (coilRoom(n, gap) + 12);
// The path of a girl at line position pos into her spot at a stop: the coil
// (to 12 px short of the leader's spot, back 60 px, again for a second fold),
// then her spot; `back` marks a stretch walked against the way of the stop.
function pathOf(s, pos, gap, legs) {
  const sp = trailSpot(legs, s.leg, s.x, pos * gap);
  if (!s.folds || sp.leg !== s.leg) return { leg: sp.leg, path: [{ x: sp.x }] };
  const d = dirOf(legs[s.leg]), F1 = s.x - d * 12, F2 = F1 - d * 60, path = [];
  for (let f = 0; f < s.folds; f++) path.push({ x: F1 }, { x: F2, back: true });
  path.push({ x: sp.x, back: (sp.x - F2) * d < 0 });
  return { leg: sp.leg, path };
}
// The beat of each part in each phase (for the tests of the phases rule).
const beatOf = (ctx) => plan(ctx, () => 0.5).beat;

// ---- the chain on the cards
// data-sf-actor and data-sf-decor names (the self-test looks for the leader and the gates)
const NAMES = { leader: { name: "buianciu" }, girl: { name: "girl" }, host: { name: "host" } };
const DECORS = { gates: { id: "yards" }, home: { id: "home" }, line: { id: "dress-line" } };
const UMB = [-10, -20]; // the umbrella's top-left on a girl (the shaft in her back hand)
const BASKET_AT = [16, 22], LANTERN_AT = [-4, 22];
const line = (M) => M.slice().sort((p, q) => p.pos - q.pos);
const offLeg = (side) => ({ x0: side > 0 ? -24 : innerWidth + 24, x1: side > 0 ? innerWidth + 24 : -24, y: innerHeight - 2, c: null });

function planLegs(run, side, o = {}) {
  const cards = DECOR.forPass(run.owner);
  if (cards.length < 2) return null;
  const legs = route(cards, PAD, innerWidth, innerHeight, side, Math.random, o.start ? (c) => c.el === o.start : null);
  return legs && o.max ? legs.slice(0, Math.max(2, o.max)) : legs;
}
// Leg k alone, from the card's entry edge (exceptional weather: one card).
function oneLeg(L) {
  const d = dirOf(L);
  return { ...L, x0: d > 0 ? L.c.l + PAD : L.c.r - PAD, x1: d > 0 ? L.c.r - PAD : L.c.l + PAD };
}
// The widest leg from index `from` (never the card `avoid`). → its index
function widest(legs, from = 1, avoid = null) {
  let k = -1;
  legs.forEach((L, i) => { if (i >= from && L.c.el !== avoid && (k < 0 || L.c.width > legs[k].c.width)) k = i; });
  return k < 0 ? Math.min(from, legs.length - 1) : k;
}

// The chain: o.girls (girl ids in arrival order; line position = index),
// o.side, o.legs (null: the bottom edge of the screen), o.stops [{ leg, x (the
// leader's spot), folds, host (its x), action(X), end(X, m) }], o.pace, o.lag
// (ms between arrivals; default the gap's), o.lagK (per member), o.basket
// (the basket's frame), o.kerchiefIn (the kerchief fades in later). Each girl
// walks the route a gap behind the one before; at a stop each walks her path
// (the coil) to her spot, the first waits for the others, the stop's action
// plays, and they go on together. → true if it played to the end.
async function chain(run, S, ctx, P, o) {
  const look = LOOKS.of(ctx), k = (o.pace || 1) * P.speed * (look.hurry ? LOOKS.HURRY : 1);
  const speed = 70 * k, cycle = 480 / k, gap = P.gap, lag = o.lag || (gap / speed) * 1000;
  const air = new Set(), stops = o.stops || [];
  const X = { run, S, ctx, P, air, gap, st: o.st };
  return castPass(run, { side: o.side, legs: o.legs || null, speed, cycle, halt: () => { air.forEach((e) => e.remove()); air.clear(); } }, async (C) => {
    const legs = o.legs || [offLeg(o.side)];
    Object.assign(X, { C, legs, fixed: !C.tied });
    const M = o.girls.map((g, i) => {
      const m = { g, i, pos: i, lane: false, bf: o.basket != null ? o.basket : P.basket };
      m.a = C.actor(S[`${P.festive ? "girl" : "plain"}${g}`], (g === 0 ? NAMES.leader : NAMES.girl).name, { dress: (el) => dressGirl(run, S, P, look, el, m, o) });
      m.a.el.style.zIndex = "2";
      return m;
    });
    X.M = M;
    for (const s of stops) {
      s.n = 0; s.done = false; s.d = dirOf(legs[s.leg]);
      if (s.host == null) continue;
      const L = legs[s.leg], h = C.actor(S[P.hostKind], NAMES.host.name, { dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.hostSnow }, sweat: !P.underRoof }) });
      C.place(h, s.host, L.y, -s.d);
      C.pose(h, 0, -s.d);
      const at = C.at(h, s.host, L.y);
      h.el.style.opacity = "0";
      C.move(h.el, [{ ...at, opacity: 0 }, { ...at, opacity: 1 }], 500);
      s.h = h;
    }
    const slipLeg = P.slip && !X.fixed ? legs.findIndex((L) => Math.abs(L.x1 - L.x0) >= 120) : -1;
    const res = await Promise.all(M.map((m) => walkOne(m)));
    const hosts = stops.filter((s) => s.h && s.h.el.isConnected);
    hosts.forEach((s) => C.pose(s.h, 2));
    await Promise.all(hosts.map((s) => { const t = s.h.el.style.transform; return C.move(s.h.el, [{ transform: t, opacity: 1 }, { transform: t, opacity: 0 }], 500); }));
    return res.every(Boolean);

    function lane(m, on) {
      if (m.lane === !!on) return;
      m.lane = !!on;
      m.a.y += on ? -3 : 3; // the returning stretch of the coil: 3 px up and behind
      m.a.el.style.zIndex = on ? "1" : "2";
    }
    async function walkOne(m) {
      const a = m.a, wait = o.lagK ? m.i * lag * (o.lagK[m.i] || 1) : m.i * lag;
      if (wait && !(await C.wait(wait))) return false;
      for (let g = 0; g < legs.length; g++) {
        const L = legs[g], d = dirOf(L);
        if (g === 0) {
          if (X.fixed) C.place(a, L.x0, L.y, d);
          else { if (!(await C.drop(a, L, L.x0, d))) return false; landFx(a); }
        }
        if (g === slipLeg && m.pos === 0 && !stops.some((s) => !s.done && pathOf(s, m.pos, gap, legs).leg === g)) {
          // the leader slips on ice; the line closes up behind her
          if (!(await C.walk(a, L, L.x0 + d * Math.abs(L.x1 - L.x0) * 0.35))) return false;
          C.pose(a, FR.slip, d);
          run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
          const x1 = onLeg(L, a.x + d * 30);
          if (!(await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, x1, a.y)], 650, "cubic-bezier(.2,.7,.3,1)"))) return false;
          a.x = x1;
          if (!(await C.wait(250))) return false;
        }
        for (const s of stops) {
          if (s.done) continue;
          const { leg, path } = pathOf(s, m.pos, gap, legs);
          if (leg !== g) continue;
          for (const w of path) {
            lane(m, w.back);
            if (Math.abs(w.x - a.x) > 1 && !(await C.walk(a, L, w.x))) return false;
          }
          lane(m, false);
          C.pose(a, FR.stand, s.d);
          s.n++;
          if (m === M[0]) {
            const until = performance.now() + 14000;
            while (s.n < M.length && performance.now() < until) if (!(await C.wait(60))) return false;
            M.forEach((q) => { lane(q, false); C.pose(q.a, FR.stand, s.d); });
            const ok = await s.action({ ...X, s });
            s.done = true;
            if (!ok) return false;
          } else while (!s.done) if (!(await C.wait(60))) return false;
          if (s.end) return s.end({ ...X, s }, m);
        }
        if (X.fixed) return C.walk(a, null, L.x1);
        if (!(await C.walk(a, L, L.x1))) return false;
        if (g < legs.length - 1) {
          const n = legs[g + 1];
          if (!(await C.jump(a, n.x0, n.y, 30 + Math.abs(n.x0 - a.x) * 0.15))) return false;
          C.land(a, n);
          landFx(a);
        }
      }
      return C.exit(a);
    }
    function landFx(a) {
      if (ctx.family === "rain" || ctx.family === "storm") puff(run, a.x, a.y, { n: 3, spread: 16, colour: "#a8d4ff" });
    }
  });
}
// A girl's clothes and what she carries: the shawl, the beads, the leader's
// kerchief, basket (covered in the wet) and lantern, then the shared looks
// (an umbrella only for every second girl, snow on the head, shades).
function dressGirl(run, S, P, look, el, m, o) {
  const g = m.g;
  if (P.shawl) run.wear(el, S[`shawl${g}`], null, null, "shawl");
  if (P.beads) run.wear(el, S[`beads${g}`], null, null, "beads");
  if (g === 0 && P.kerchief) {
    m.kerchief = run.wear(el, S.kerchief, null, null, "kerchief");
    if (o.kerchiefIn) m.kerchief.style.opacity = "0";
  }
  LOOKS.dress(run, el, look, { umbrella: P.umbrellas.includes(m.pos) ? UMB : null, strips: { snow: S[`snow${g}`], shades: S[`shades${g}`] } });
  if (g === 0 && m.bf != null) {
    m.basket = wearFrame(el, S.basket, BASKET_AT[0], BASKET_AT[1], "basket", m.bf);
    m.basket.dataset.frame = m.bf;
    if (P.cover) m.cover = wearFrame(el, S.basketCover, BASKET_AT[0], BASKET_AT[1] - 4, "cover");
  }
  if (g === 0 && P.lantern) {
    wearFrame(el, S.lantern, LANTERN_AT[0], LANTERN_AT[1], "lantern");
    run.glow(el, 76, LANTERN_AT[0] + S.lantern.w / 2, LANTERN_AT[1] + S.lantern.h / 2);
  }
}

// ---- small acts at a stop (X: the chain's context, X.s the stop)
const handOf = (m) => ({ x: m.a.x + m.a.d * 12, y: m.a.y - 18 });
const basketOf = (m) => ({ x: m.a.x + m.a.d * (BASKET_AT[0] + 9 - m.a.w / 2), y: m.a.y - m.a.h + 2 + BASKET_AT[1] + 6 });
// A small thing in a low arc from one place to another (viewport px, its
// bottom centre), on the stage; a halt removes it.
function toss(X, sp, from, to, ms = 560) {
  const el = frameEl(sp, 0, 0, 0, { cls: "lz-air", attrs: 'data-lz="gift"' });
  if (X.fixed) el.dataset.sfFixed = "";
  X.run.stage.appendChild(el);
  X.air.add(el);
  const kf = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    return { transform: `translate(${Math.round(from.x + (to.x - from.x) * t - sp.w / 2)}px,${Math.round(from.y + (to.y - from.y) * t - 56 * t * (1 - t) - sp.h)}px)` };
  });
  const an = X.run.fx(el, kf, { duration: ms, easing: "linear", fill: "forwards" });
  return an.finished.then(() => !X.C.halted && !X.run.dead, () => false).finally(() => { el.remove(); X.air.delete(el); });
}
function note(X, m) {
  rise(X.run, m.a.el, X.P.bigNotes ? X.S.noteBig : X.S.note, m.a.w / 2 + m.a.d * 4, 10, { up: 12, ms: 1300 });
  if (X.P.breath) breath(X.run, m.a.x + m.a.d * 8, m.a.y - m.a.h + 14, X.fixed ? { fixed: true } : undefined);
}
function bob(X, m, j = 0) {
  X.run.fx(m.a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-2px)", offset: 0.5 }, { transform: "translateY(0)" }], { duration: 420, delay: j * 70 });
}
// A slow twinkle on one necklace (nothing flashes: opacity 0 → 0.7 → 0).
function twinkle(X, m) {
  const el = frameEl(X.S.spark, 0, 11, rowsOf(m.g).ny * 2 - 1);
  m.a.el.fl.appendChild(el);
  X.run.fx(el, [{ opacity: 0 }, { opacity: 0.7 }, { opacity: 0 }], { duration: 900, easing: "ease-in-out" }).finished.then(() => el.remove(), () => el.remove());
}
// The line sings: everyone faces the stop's way, bobs in time (not in the
// heat), notes rise from a different girl each time, a bead twinkles.
async function sing(X, n) {
  const { C, M, P, s } = X, L = line(M);
  L.forEach((m) => C.pose(m.a, FR.sing, s.d));
  for (let i = 0; i < n; i++) {
    note(X, L[(i * 2 + 1) % L.length]);
    if (P.bob) L.forEach((m, j) => bob(X, m, j));
    if (P.twinkle) twinkle(X, L[i % L.length]);
    if (!(await C.wait(650))) return false;
  }
  L.forEach((m) => C.pose(m.a, FR.stand, s.d));
  return true;
}
function fill(m, S) {
  if (!m.basket) return;
  m.bf = Math.min(3, (m.bf || 0) + 1);
  setFrame(m.basket, S.basket, m.bf);
  m.basket.dataset.frame = m.bf;
}
// At a gate: the song, now and then the leader's flowered napkin to the host,
// then the host's gift in a low arc into the basket and a small curtsy.
async function visitAct(X, kind, notes) {
  const { C, M, P, S, s } = X, lead = line(M)[0], a = lead.a, h = s.h, d = s.d;
  if (P.sing && notes && !(await sing(X, notes))) return false;
  if (!h) return C.wait(300);
  if (P.napkin && P.sing) {
    C.pose(a, FR.get, d);
    if (!(await toss(X, S.napkin, handOf(lead), { x: h.x - d * 8, y: h.y - 16 }, 480))) return false;
    if (!(await C.wait(250))) return false;
  }
  C.pose(h, 1, -d);
  C.pose(a, FR.get, d);
  if (!(await toss(X, S[kind], { x: h.x - d * 14, y: h.y - 20 }, lead.basket ? basketOf(lead) : handOf(lead)))) return false;
  fill(lead, S);
  const ok = await C.wait(450);
  C.pose(h, 2, -d);
  C.pose(a, FR.stand, d);
  return ok;
}
// The share-out: the basket on the cloth, one egg (and one coin) hops to
// each girl in turn down the line, then bread and a jug, a bob together.
async function shareAct(X) {
  const { C, M, P, S, s } = X, L = line(M), lead = L[0];
  if (lead.basket) { lead.basket.remove(); lead.basket = null; }
  if (lead.cover) { lead.cover.remove(); lead.cover = null; }
  const spot = homeSpot(X.st);
  homeFrame(X.st, 1);
  const card = X.legs[s.leg].c, from = spot && spot.cx != null && card && spot.el === card.el ? { x: spot.cx - 2, y: spot.y0 + 6 } : handOf(lead);
  for (const kind of P.coins ? ["egg", "coin"] : ["egg"]) {
    for (const m of L) {
      if (!(await toss(X, S[kind], from, handOf(m), 460))) return false;
      if (kind === "egg") m.a.el.dataset.lzEggs = +(m.a.el.dataset.lzEggs || 0) + 1;
      C.pose(m.a, FR.get, s.d);
      if (!(await C.wait(160))) return false;
      C.pose(m.a, FR.stand, s.d);
    }
  }
  homeFrame(X.st, 2);
  L.forEach((m, j) => bob(X, m, j));
  return C.wait(700);
}
// Home one at a time, the smallest first, each with a little wave; the
// leader last (with the lantern at night).
async function leaveOne(X, m) {
  const { C, M } = X;
  if (!(await C.wait((M.length - 1 - m.pos) * 500))) return false;
  C.pose(m.a, FR.get, m.a.d);
  if (!(await C.wait(300))) return false;
  if (X.fixed) return C.walk(m.a, null, X.legs[0].x1);
  return C.exit(m.a, m.a.d);
}
// The girls sort themselves by height: neighbours hop past each other.
async function sortAct(X) {
  const { C, M, s } = X;
  for (let t = 0; t < 6; t++) {
    const L = line(M), i = L.findIndex((p, j) => j + 1 < L.length && p.g > L[j + 1].g);
    if (i < 0) break;
    const p = L[i], q = L[i + 1], xp = p.a.x, xq = q.a.x, y = p.a.y;
    const r = await Promise.all([C.jump(p.a, xq, y, 18, FR.jump, 560), C.jump(q.a, xp, y, 8, FR.jump, 560)]);
    if (!r.every(Boolean)) return false;
    C.land(p.a); C.land(q.a);
    [p.pos, q.pos] = [q.pos, p.pos];
    C.pose(p.a, FR.stand, s.d); C.pose(q.a, FR.stand, s.d);
    if (!(await C.wait(250))) return false;
  }
  return C.wait(300);
}
// Thursday's tangle: one girl turns the wrong way and bumps into the one in
// front, both hop, the leader looks back.
async function tangleAct(X, who) {
  const { C, M, s, legs } = X, L = line(M), t = L[who === "second" && L.length > 2 ? L.length - 2 : L.length - 1], f = L[L.indexOf(t) - 1];
  if (!f) return C.wait(500);
  const home = t.a.x, leg = legs[s.leg], y = t.a.y;
  C.pose(t.a, FR.stand, -s.d);
  if (!(await C.wait(300))) return false;
  if (!(await C.walk(t.a, leg, f.a.x - s.d * 10))) return false;
  const r = await Promise.all([C.jump(t.a, t.a.x, y, 12, FR.jump, 420), C.jump(f.a, f.a.x, y, 12, FR.jump, 420)]);
  if (!r.every(Boolean)) return false;
  C.land(t.a); C.land(f.a);
  C.pose(f.a, FR.stand, s.d);
  C.pose(L[0].a, FR.stand, -s.d); // the leader looks back
  if (!(await C.walk(t.a, leg, home))) return false;
  C.pose(t.a, FR.stand, s.d);
  if (!(await C.wait(500))) return false;
  C.pose(L[0].a, FR.stand, s.d);
  return C.wait(200);
}
// Friday: the leader's kerchief goes on, the others hop one after another.
async function readyAct(X) {
  const { C, M, P, s, run } = X, L = line(M), lead = L[0];
  if (lead.kerchief) run.fx(lead.kerchief, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: "forwards" });
  if (!(await C.wait(500))) return false;
  for (const m of L.slice(1)) {
    if (!(await C.jump(m.a, m.a.x, m.a.y, 12, FR.jump, 380))) return false;
    C.land(m.a);
    C.pose(m.a, FR.stand, s.d);
  }
  return P.notes ? sing(X, P.notes) : C.wait(300);
}

// ---- decorations
// The gates of the yards (kept for the window, on 2 or 3 cards), the home
// cloth, the clothes line: little pictures standing on chosen cards.
const spotDraw = (box, s) => { box.el.dataset.frame = s.frame || 0; };
function addGate(run, S, st, P, card, d) {
  if (!st.gates || st.gates.dead) st.gates = cardSpots(run, DECORS.gates.id, [], { h: S.gate.h + 2, sprite: () => S.gate, drawn: spotDraw });
  const spots = st.gates.data.spots;
  let s = spots.find((k) => k.el === card.el);
  if (s) return s;
  if (spots.length >= P.gates) spots.shift();
  s = { el: card.el, card, frac: d > 0 ? 0.62 : 0.38, frame: 0 };
  spots.push(s);
  DECOR.redraw(st.gates);
  const box = st.gates.boxes.get(card.el);
  if (box && box.el.firstChild) run.fx(box.el.firstChild, [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 500, easing: "ease-out" });
  return s;
}
const gated = (st) => new Set(st.gates && !st.gates.dead ? st.gates.data.spots.map((s) => s.el) : []);
const homeSpot = (st) => (st && st.home && !st.home.dead ? st.home.data.spots[0] : null);
function homeFrame(st, f) {
  const s = homeSpot(st), el = s && spotFrame(st.home, s, f);
  if (el) el.parentNode.dataset.frame = f;
}
// Where the line stands at the home cloth on leg 0 (its leader's spot), or
// well along the leg when the route could not start on the home card.
function homeX(st, L, n, gap) {
  const hs = homeSpot(st), d = dirOf(L);
  const cx = hs && hs.cx != null && hs.el === L.c.el ? hs.cx : L.x0 + d * 80;
  return cx + (d * ((n - 1) * gap)) / 2;
}
// The home cloth on a lower card (away from the gates). → its card element or null
function ensureHome(run, S, st) {
  const s = homeSpot(st);
  if (s && boxesOf(st.home).length) return s.el;
  if (st.home && !st.home.dead) DECOR.retire(st.home);
  const g = gated(st), cards = DECOR.forPass(run.owner).filter((c) => c.width >= 170 && !g.has(c.el) && c.top > 0 && c.top < innerHeight * 0.85);
  if (!cards.length) return null;
  const c = cards.slice().sort((a, b) => b.top - a.top || a.left - b.left)[0];
  st.home = cardSpots(run, DECORS.home.id, [{ el: c.el, card: c, frac: 0.5, frame: 0 }], { h: S.home.h + 2, sprite: () => S.home, drawn: spotDraw });
  return c.el;
}
function ensureLine(run, S, st, P, legs) {
  if (st.line && !st.line.dead) return;
  const on = legs.map((L) => L.c).filter((c) => c.width >= 150), more = upperCards(DECOR.forPass(run.owner), 150).filter((c) => !on.includes(c));
  const list = [...on, ...more].slice(0, P.lineCards).map((c) => ({ el: c.el, card: c, frac: 0.3, frame: P.line }));
  if (list.length) st.line = cardSpots(run, DECORS.line.id, list, { h: S.line.h + 2, sprite: () => S.line, drawn: spotDraw });
}

// ---- the parts
// A stop at a gate on leg k: the gate added if needed, the host beside it on
// the side the chain comes from (in the gateway in rain and heat).
function gateStop(run, S, st, P, legs, k, folds, extra) {
  const L = legs[k], d = dirOf(L), gs = addGate(run, S, st, P, L.c, d);
  if (gs.cx == null) return null;
  stretch(L, gs.cx - d * (coilRoom(P.size, P.gap) + 80), gs.cx + d * 60);
  const hx = P.underRoof ? gs.cx : gs.cx - d * (S.gate.w / 2 + S.host.w / 2 - 4);
  const s = stopOn(legs, k, hx - d * GAP_FRONT, P.size, P.gap, folds, extra);
  s.host = hx;
  return s;
}
// Without cards: the host stands on the bottom edge at 65 % of the width.
function strollStop(P, side, extra) {
  const L = offLeg(side), hx = innerWidth * (side > 0 ? 0.65 : 0.35);
  return { ...stopOn([L], 0, hx - side * GAP_FRONT, P.size, P.gap, 0, extra), host: hx };
}

// The rehearsal week.
async function lesson(run, S, ctx, P, st, side) {
  let legs = planLegs(run, side, { max: P.beat === "sort" ? 3 : 4 });
  const n = P.size, gap = P.gap, stops = [], dusk = ctx.phase === "dusk";
  const acts = {
    step: async (X) => {
      const L = line(X.M), m = L[L.length - 1];
      if (m === L[0] || !P.overshoot) return X.C.wait(500);
      const x = m.a.x, leg = X.legs[X.s.leg];
      if (!(await X.C.walk(m.a, leg, x + X.s.d * 8))) return false; // a few px too far, then back
      if (!(await X.C.walk(m.a, leg, x))) return false;
      X.C.pose(m.a, FR.stand, X.s.d);
      return X.C.wait(300);
    },
    sort: sortAct,
    belts: async (X) => { const L = line(X.M), m = L[L.length - 1]; X.C.pose(m.a, FR.get, X.s.d); const ok = await X.C.wait(700); X.C.pose(m.a, FR.stand, X.s.d); return ok; },
    ready: readyAct,
  };
  if (legs) {
    if (P.line != null) ensureLine(run, S, st, P, legs);
    if (P.beat === "sort") {
      if (P.oneCard) legs = [oneLeg(legs[0])];
      stops.push(stopOn(legs, 0, legs[0].x0 + dirOf(legs[0]) * ((n - 1) * gap + 24), n, gap, 0, { action: acts.sort }));
    } else if (P.beat === "belts") {
      const lineEls = st.line && !st.line.dead ? st.line.data.spots : [];
      let k = legs.findIndex((L) => lineEls.some((s) => s.el === L.c.el && s.cx != null));
      if (P.oneCard) { legs = [oneLeg(legs[Math.max(0, k)])]; k = lineEls.some((s) => s.el === legs[0].c.el && s.cx != null) ? 0 : -1; }
      if (k >= 0) {
        const s = lineEls.find((q) => q.el === legs[k].c.el), d = dirOf(legs[k]);
        stops.push(stopOn(legs, k, s.cx + d * ((n - 1) * gap), n, gap, 0, { action: acts.belts }));
      }
    } else {
      let k = widest(legs, 1);
      if (P.oneCard) { legs = [oneLeg(legs[k])]; k = 0; }
      const L = legs[k];
      if (P.beat === "coil-try") {
        const t = P.tangle, folds = Math.min(1, P.folds);
        const tryA = (X) => (t.first ? tangleAct(X, t.who) : sing(X, 1));
        const tryB = (X) => (t.first ? sing(X, Math.max(1, P.notes)) : tangleAct(X, t.who));
        stops.push(stopOn(legs, k, lessonX(L, n, gap), n, gap, folds, { action: legs[k + 1] ? tryA : (X) => tangleAct(X, t.who) }));
        if (legs[k + 1]) stops.push(stopOn(legs, k + 1, lessonX(legs[k + 1], n, gap), n, gap, folds, { action: tryB }));
      } else {
        const folds = P.beat === "step" ? Math.min(1, P.folds) : P.folds;
        stops.push(stopOn(legs, k, lessonX(L, n, gap), n, gap, folds, { action: acts[P.beat] }));
      }
    }
    if (dusk && stops.length) stops[stops.length - 1].end = leaveOne; // at dusk the girls go home one at a time
  } else {
    const L = offLeg(side), act = P.beat === "coil-try" ? (X) => tangleAct(X, P.tangle.who) : acts[P.beat];
    stops.push(stopOn([L], 0, innerWidth * (side > 0 ? 0.6 : 0.4), n, gap, P.beat === "step" ? Math.min(1, P.folds) : 0, { action: act }));
  }
  return chain(run, S, ctx, P, {
    st, side, legs, stops, girls: P.beat === "sort" ? P.arrive : P.girls,
    lag: P.beat === "sort" ? 1100 : 0, lagK: P.beat === "step" ? [1, 2] : null, kerchiefIn: P.beat === "ready",
  });
}

// The day: a visit to a yard (and its variants per phase).
async function visit(run, S, ctx, P, st, side, o = {}) {
  let legs = planLegs(run, side);
  const stops = [], act = (X) => visitAct(X, o.gift || P.gift, P.notes);
  if (legs) {
    let k = (() => { const g = gated(st), from = legs.length > 1 ? 1 : 0, j = legs.findIndex((L, i) => i >= from && g.has(L.c.el) && L.c.el !== o.avoid); return j >= 0 ? j : widest(legs, from, o.avoid); })();
    if (P.oneCard) { legs = [oneLeg(legs[k])]; k = 0; }
    const s = gateStop(run, S, st, P, legs, k, o.folds != null ? o.folds : P.folds, { action: act });
    if (s) stops.push(s);
  } else stops.push(strollStop(P, side, { action: act }));
  return chain(run, S, ctx, P, { st, side, legs, stops, girls: P.girls });
}
// Dawn: on the home cloth the girls arrive one by one out of order, sort by
// height, then fetch the first egg at the nearest gate.
async function gather(run, S, ctx, P, st, side) {
  const homeEl = ensureHome(run, S, st);
  const legs = homeEl ? planLegs(run, side, { start: homeEl, max: 3 }) : null;
  const n = P.size, gap = P.gap, stops = [];
  const first = (X) => visitAct(X, "egg", 1);
  if (legs) {
    stops.push(stopOn(legs, 0, homeX(st, legs[0], n, gap), n, gap, 0, { action: sortAct }));
    if (legs.length > 1) {
      const s = gateStop(run, S, st, P, legs, widest(legs, 1, homeEl), Math.min(1, P.folds), { action: first });
      if (s) stops.push(s);
    }
  } else stops.push(strollStop(P, side, { action: async (X) => (await sortAct(X)) && first(X) }));
  return chain(run, S, ctx, P, { st, side, legs, stops, girls: P.arrive, lag: 1100 });
}
// Dusk: the last yard, then home more slowly; the basket goes down on the
// cloth and the first egg goes to the smallest girl.
async function homeward(run, S, ctx, P, st, side) {
  const homeEl = ensureHome(run, S, st);
  if (!(await visit(run, S, ctx, P, st, side, { folds: Math.min(1, P.folds), avoid: homeEl }))) return;
  if (!(await run.settle(1500))) return;
  const legs = homeEl ? planLegs(run, -side, { start: homeEl }) : null;
  const n = P.size, gap = P.gap;
  const setDown = async (X) => {
    const { C, M, S: SS } = X, L = line(M), lead = L[0], last = L[L.length - 1];
    if (lead.basket) { lead.basket.remove(); lead.basket = null; }
    if (lead.cover) { lead.cover.remove(); lead.cover = null; }
    homeFrame(X.st, 1);
    if (!(await C.wait(500))) return false;
    if (last !== lead) {
      C.pose(lead.a, FR.get, X.s.d);
      if (!(await toss(X, SS.egg, handOf(lead), handOf(last), 600))) return false;
      last.a.el.dataset.lzEggs = 1;
      C.pose(last.a, FR.get, X.s.d);
    }
    const ok = await C.wait(600);
    L.forEach((m) => C.pose(m.a, FR.stand, X.s.d));
    return ok;
  };
  let stop;
  if (legs) {
    stop = stopOn(legs, 0, homeX(st, legs[0], n, gap), n, gap, 0, { action: setDown });
  } else stop = stopOn([offLeg(-side)], 0, innerWidth * (side > 0 ? 0.45 : 0.55), n, gap, 0, { action: setDown });
  await chain(run, S, ctx, P, { st, side: -side, legs, stops: [stop], girls: P.girls, pace: 0.85, basket: 3 });
}
// Night: home by one lantern, one coil in the home yard, the share-out, home
// one at a time. The gates stay, with no host.
async function shareOut(run, S, ctx, P, st, side) {
  const homeEl = ensureHome(run, S, st);
  let legs = homeEl ? planLegs(run, side, { start: homeEl }) : null;
  if (legs && P.oneCard) legs = [oneLeg(legs[0])];
  const n = P.size, gap = P.gap;
  let stop;
  if (legs) {
    stop = stopOn(legs, 0, homeX(st, legs[0], n, gap), n, gap, Math.min(1, P.folds), { action: shareAct, end: leaveOne });
  } else stop = stopOn([offLeg(side)], 0, innerWidth * (side > 0 ? 0.6 : 0.4), n, gap, 0, { action: shareAct, end: leaveOne });
  return chain(run, S, ctx, P, { st, side, legs, stops: [stop], girls: P.girls });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.lz || (run.lz = { step: 0 });
  const P = plan(ctx, Math.random, innerWidth);
  if (!(await run.settle(1500))) return;
  const side = st.step % 2 ? -1 : 1;
  st.step++;
  if (ctx.part === "lead") await lesson(run, S, ctx, P, st, side);
  else if (P.beat === "gather") await gather(run, S, ctx, P, st, side);
  else if (P.beat === "home") await homeward(run, S, ctx, P, st, side);
  else if (P.beat === "share") await shareOut(run, S, ctx, P, st, side);
  else await visit(run, S, ctx, P, st, side);
  await run.sleep(1200 + Math.random() * 800);
}

defineSeason({
  id: "lazarelul",
  name: "Lăzărelul",
  date: DATE.orthodoxEaster(-8), // the Saturday before Florii
  region: "Dobrogea",
  // Lead-up: the rehearsal week, Monday to Friday (one girl more each day).
  // No afterglow: the share-out and the meal are the same evening, and Florii
  // is the next day. Florii's lead-up (Easter −9 and −8) falls on this show's
  // nearer Friday and its day, so with both on Florii starts on its Sunday;
  // its lead-up is kept for anyone who switches this show off.
  parts: { lead: { days: 5 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the chain's leader", select: '[data-sf-actor="buianciu"]' },
    decor: { name: "the yard gates", id: "yards", min: 1 },
  },
  internals: {
    LZ_PAL, FEST_PAL, PLAIN_PAL, SKIRTS, LAY, GIRL, HOST, HOST_SNOW, BASKET, FR, ART, sprites, rowsOf, girl, overlay,
    plan, beatOf, foldsOf, chainSize, arrival, trailSpot, pathOf, stopOn, coilRoom, stretch, dirOf,
  },
});
