// nyar-se: Nyår, New Year in Sweden, 31 Dec–1 Jan (friends arrive at the street door in party clothes and the host ties a bow tie; they squeeze onto a small balcony with tall glasses, count the last minute, raise them at twelve, look up at single bursts over the roofs while a bell swings in a far tower; on the 1st a neighbour sweeps the paper and a woman in gold shoes carries home a pizza)
//
// Sources say: party clothes, going out to the balcony just before twelve,
// the countdown, the toast, household fireworks, bells; pizza on the first
// (one source). The show's own: the neighbour with the broom, the small
// balcony, the bow tie, the string of paper. Glasses are raised, never drunk
// from; no rocket is in any hand; the reader of the midnight poem is not
// shown; no umbrellas.
//
// The story (planOf decides): 31 Dec by day `street`, at dusk `arrive`, in
// the evening `arrive` then `balcony`; 1 Jan in the small hours `midnight`
// then `after`, dawn and morning `sweep`, afternoon and dusk `pizza`, in the
// evening `street`. Once the clock has struck no countdown is shown again.

// ---- art
const NY_PAL = {
  ...PAL, t: "#a9703f", i: "#c6ccd6", G: "#e3ae22", h: "#b4b8bf", f: "#e6bd52", z: "#a98452", q: "#dff1f8", Q: "#8fb0c2",
  j: "#2f7a44", m: "#8a3b34", F: "#b4432f", R: "#8e3526", W: "#f4efe2", V: "#4a4f5c", K: "#2b2f3a", L: "#ffd98a",
  U: "#9a9690", C: "#3d3a38", M: "#d9a521", I: "#a9bfd2", p: "#f49ac1", x: "#d8b35a", y: "#f2c443", X: "#566070", Y: "#3c6a63", Z: "#7a4f8e",
};

// A person, 18 × 26, standing front on. Feet on row 25, the head's top at
// `top`, the centre between columns 8 and 9.
const NY_W = 18, NY_H = 26;
const NY_WHO = {
  host: { top: 6, skin: "t", hair: "o", body: "d", legs: "K", shoe: "k", coat: "X", rain: "V", wide: 0 },
  bob: { top: 8, skin: "s", hair: "o", body: "i", legs: "s", shoe: "G", coat: "z", rain: "y", wide: 0, skirt: 3 },
  round: { top: 8, skin: "s", hair: "f", body: "W", legs: "X", shoe: "a", coat: "a", rain: "Y", wide: 1 },
  curls: { top: 10, skin: "s", hair: "h", body: "u", legs: "u", shoe: "k", coat: "F", rain: "Z", wide: 0, skirt: 9 },
  old: { top: 8, skin: "s", hair: "h", body: "a", legs: "K", shoe: "k", coat: "a", rain: "a", wide: 0 },
};
// The poses: l, r the two arms; g the hand with the glass; face; dx the head
// leaning; legs 0 standing, 1 and 2 stepping.
const NY_P = (l, r, o = {}) => ({ l, r, g: null, face: "front", dx: 0, legs: 0, ...o });
const NY_POSES = {
  walk0: NY_P("down", "down", { legs: 1 }), walk1: NY_P("down", "down"), walk2: NY_P("down", "down", { legs: 2 }), walk3: NY_P("down", "down"),
  down: NY_P("down", "down"), side: NY_P("down", "down", { face: "right" }), sideL: NY_P("down", "down", { face: "left" }),
  up: NY_P("down", "down", { face: "up" }),
  step1: NY_P("down", "chest", { g: "r", legs: 1 }), step2: NY_P("down", "chest", { g: "r", legs: 2 }),
  hold: NY_P("down", "chest", { g: "r" }), talk: NY_P("down", "chest", { g: "r", face: "talk" }),
  look: NY_P("down", "chest", { g: "r", face: "left" }), lookR: NY_P("down", "chest", { g: "r", face: "right" }),
  tuck: NY_P("in", "high", { g: "r" }), tuckTalk: NY_P("in", "high", { g: "r", face: "talk" }), tuckLook: NY_P("in", "high", { g: "r", face: "left" }),
  count1: NY_P("count1", "high", { g: "r", face: "talk" }), count2: NY_P("count2", "high", { g: "r" }), count3: NY_P("count3", "high", { g: "r", face: "talk" }),
  cover: NY_P("cover", "low", { g: "r" }), coverTalk: NY_P("cover", "low", { g: "r", face: "talk" }),
  railHold: NY_P("rail", "chest", { g: "r" }), railTalk: NY_P("rail", "chest", { g: "r", face: "talk" }),
  raise: NY_P("down", "raise", { g: "r", face: "talk" }), raiseRail: NY_P("rail", "raise", { g: "r", face: "talk" }), raiseUp: NY_P("down", "raise", { g: "r", face: "up" }),
  hugR: NY_P("out", "round", { g: "l", dx: 1, face: "talk" }), hugL: NY_P("round", "out", { g: "r", dx: -1, face: "talk" }), outL: NY_P("out", "down", { g: "l", face: "talk" }), outR: NY_P("down", "out", { g: "r", face: "talk" }),
  skyHold: NY_P("down", "chest", { g: "r", face: "up" }), skyRail: NY_P("rail", "chest", { g: "r", face: "up" }),
  bowStep1: NY_P("down", "bow", { face: "bend", legs: 1 }), bowStep2: NY_P("down", "bow", { face: "bend", legs: 2 }),
  bowLook: NY_P("down", "bow", { face: "sad", dx: 1 }), bowSad: NY_P("out", "bow", { face: "sad", dx: 1 }), give: NY_P("give", "down", { face: "left" }),
  reach: NY_P("down", "fwd", { face: "right" }), tie1: NY_P("tie1", "tie1", { face: "right", tie: true }), tie2: NY_P("tie2", "tie2", { face: "right", tie: true }), tie3: NY_P("tie3", "tie3", { face: "right", tie: true }),
  pat1: NY_P("down", "pat1", { face: "right" }), pat2: NY_P("down", "pat2", { face: "right" }),
  wait: NY_P("down", "down", { undone: true }), lift: NY_P("down", "fwd", { face: "bend", dx: 1, undone: true }), sniff: NY_P("down", "fwd", { face: "sniff", dx: 2, undone: true }),
};
const NY_NAMES = Object.keys(NY_POSES);
const NY_F = Object.fromEntries(NY_NAMES.map((n, i) => [n, i]));

// The embrace: the arm goes behind the other's neck along this row (below both
// chins), and the hand comes into sight on the other's far shoulder, so each
// frame draws the partner's hand. Who hugs whom is fixed by the places.
const NY_HUG = { host: { row: 15, skin: "s" }, bob: { row: 15, skin: "t" }, round: { row: 17, skin: "s" }, curls: { row: 17, skin: "s" } };

// One frame. o: coat "coat" (round the shoulders) | "rain" (hood up) | "none" |
// "big" (the walk home); wind 1 or -1: coat and hair blown to that side.
function nyFigure(who, p, o = {}) {
  const c = NY_WHO[who], g = grid(NY_W, NY_H), [P, H, V] = pen(g), coat = o.coat || "coat", wind = o.wind || 0;
  // the host counts with the hand on his free side: the glass he otherwise
  // holds up or at his chest is in his left
  if (who === "host" && p.g === "r" && (p.r === "chest" || p.r === "high") && p.l !== "rail") p = { ...p, l: p.r, r: p.l, g: "l" };
  const sad = p.face === "sad";
  const top = c.top + (p.face === "bend" || p.face === "sniff" || sad ? 1 : 0), sh = c.top + 7, x0 = 6 - c.wide, x1 = 11 + c.wide, hip = Math.min(21, c.top + 13);
  const rain = coat === "rain" || !!o.hood, big = coat === "big", hot = coat === "none";
  const body = (who === "host" || who === "old") && hot ? "W" : big ? "Y" : rain ? c.rain : c.body;
  // legs, skirt, shoes
  const step = p.legs, lx = step === 1 ? -1 : step === 2 ? 1 : 0;
  for (const [s, x] of [[-1, 7], [1, 10]]) {
    const off = step ? (s < 0 ? -lx : lx) : 0, lift = step && s === (step === 1 ? 1 : -1) ? 1 : 0;
    V(x, hip, 24 - lift, c.legs);
    if (off) V(x + off, 23 - lift, 24 - lift, c.legs);
    H(x + off + (s < 0 ? -1 : 0), x + off + (s < 0 ? 0 : 1), 25 - lift, c.shoe);
    if (who === "bob") H(x + off + (s < 0 ? -1 : 0), x + off + (s < 0 ? 0 : 1), 24 - lift, c.shoe);
  }
  if (c.skirt) {
    const end = Math.min(24, hip + c.skirt - 1);
    for (let y = hip; y <= end; y++) H(x0 - (y > hip + 1 ? 1 : 0), x1 + (y > hip + 1 ? 1 : 0), y, c.body);
  }
  // torso
  if (p.tie) for (let y = sh; y < hip; y++) H(7, 11, y, body);
  else for (let y = sh; y < hip; y++) H(x0, x1, y, body);
  if (who === "round" && !rain) { for (let y = sh + 1; y < hip; y++) { H(x0, x0 + 2, y, "j"); H(x1 - 2, x1, y, "j"); } }
  if (who === "host" && !rain && !p.tie) { V(8, sh, sh + 2, "W"); V(9, sh, sh + 2, "W"); if (!p.undone) { P(7, sh, "k"); P(8, sh + 1, "k"); P(9, sh, "k"); P(10, sh + 1, "k"); P(10, sh - 0, "k"); P(7, sh + 1, "k"); } else { V(7, sh, sh + 2, "k"); V(10, sh, sh + 3, "k"); } }
  if (who === "old") { P(8, sh + 1, "k"); P(8, sh + 3, "k"); }
  // the coat round the shoulders, the rain coat, the big coat
  if (big) { for (let y = sh; y <= 22; y++) H(x0 - 1, x1 + 1, y, "Y"); V(9, sh, 22, "K"); }
  else if (coat === "rain") { for (let y = hip; y <= hip + 2 && y < 24; y++) H(x0 - 1, x1 + 1, y, c.rain); }
  else if (coat === "coat" && who !== "old") {
    const end = Math.min(23, hip + 2);
    H(x0 - 1, x0 + 1, sh, c.coat); H(x1 - 1, x1 + 1, sh, c.coat);
    V(x0 - 1, sh, end, c.coat); V(x0, sh + 1, end, c.coat); V(x1 + 1, sh, end, c.coat); V(x1, sh + 1, end, c.coat);
  }
  if (wind && (coat === "coat" || rain || big || who === "old")) {
    const bx = wind > 0 ? x1 + 1 : x0 - 1, end = Math.min(22, hip + 1);
    for (let y = end - 3; y <= end + 1; y++) H(Math.min(bx + wind, bx + wind * Math.min(4, y - end + 4)), Math.max(bx + wind, bx + wind * Math.min(4, y - end + 4)), y, rain ? c.rain : c.coat);
  }
  // the head
  const hx = p.dx, face = p.face, L = 6 + hx, R = 11 + hx;
  for (let y = top + 1; y <= top + 6; y++) H(L, R, y, c.skin);
  H(L + 1, R - 1, top + 6, c.skin); P(L, top + 6, "."); P(R, top + 6, ".");
  if (p.tie) { P(L, sh - 1, "."); }
  H(L, R, top, c.hair); H(L, R, top + 1, c.hair);
  if (who === "bob") { V(L - 1, top + 1, top + 6, c.hair); V(R + 1, top + 1, top + 6, c.hair); V(L, top + 2, top + 5, c.hair); V(R, top + 2, top + 5, c.hair); H(L, R, top - 1, c.hair); }
  if (who === "curls") { for (const x of [L, L + 2, L + 4]) P(x, top - 1, c.hair); V(L - 1, top, top + 4, c.hair); V(R + 1, top, top + 4, c.hair); P(L, top + 2, c.hair); P(R, top + 2, c.hair); }
  if (who === "round") { V(L, top + 2, top + 3, c.hair); V(R, top + 2, top + 3, c.hair); V(L, top + 4, top + 5, "f"); V(R, top + 4, top + 5, "f"); H(L + 1, R - 1, top + 6, "f"); P(L + 1, top + 5, "f"); P(R - 1, top + 5, "f"); }
  if (who === "old") { H(L, R, top - 1, "X"); H(L - 1, R + 1, top, "X"); H(L - 1, R + 1, top + 1, "X"); V(L - 1, top + 2, top + 5, "X"); V(R + 1, top + 2, top + 5, "X"); }
  if (wind && who !== "old" && !rain) for (const [i, y] of [[1, top], [2, top + 1], [3, top + 1], [2, top + 2]]) P(wind > 0 ? R + i : L - i, y, c.hair);
  const turn = face === "left" ? -1 : face === "right" || face === "sniff" || sad ? 1 : 0, ey = top + (face === "up" ? 1 : sad ? 4 : 3);
  const eyes = [L + 1 + turn, R - 1 + turn].map((x) => Math.max(L, Math.min(R, x)));
  for (const x of eyes) P(x, ey, "k");
  if (who === "host") { for (const x of eyes) { P(x, ey + 1, "i"); } P(eyes[0] - 1, ey, "C"); P(eyes[1] + 1, ey, "C"); H(eyes[0] + 1, eyes[1] - 1, ey, "C"); }
  if (face === "up") {
    // the chin is raised: the hair goes back, the mouth sits high, the neck shows
    H(L + 1, R - 1, top + 1, c.skin); P(L, top + 1, c.hair); P(R, top + 1, c.hair);
    for (const x of eyes) P(x, ey, "k");
    H(L + 2, L + 3, top + 3, "m"); H(L + 2, L + 3, top + 4, "m"); H(L + 1, R - 1, top + 6, who === "round" ? "f" : c.skin);
  } else if (sad) P(L + 3, top + 6, "m");
  else if (face === "talk") { H(L + 2 + turn, L + 3 + turn, top + 4, "m"); H(L + 2 + turn, L + 3 + turn, top + 5, "m"); }
  else H(L + 2 + turn, L + 3 + turn, top + 5, "m");
  if (rain) { H(L, R, top - 1, c.rain); H(L - 1, R + 1, top, c.rain); H(L - 1, R + 1, top + 1, c.rain); V(L - 1, top + 2, top + 6, c.rain); V(R + 1, top + 2, top + 6, c.rain); }
  // the arms and what is in the hands
  const sleeve = (who === "host" || who === "old") && hot ? "W" : big ? "Y" : rain ? c.rain : coat === "coat" ? c.coat : who === "round" ? "W" : who === "host" ? "d" : c.skin;
  const skin = c.skin, hand = (x, y) => { P(x, y, skin); P(x, y + 1, skin); };
  const glass = (x, y) => { P(x, y - 1, "Q"); V(x, y - 4, y - 2, "q"); V(x + 1, y - 4, y - 2, "q"); H(x, x + 1, y - 5, "Q"); };
  const bow = (x, y) => { V(x, y - 1, y + 1, "u"); P(x + 1, y, "k"); V(x + 2, y - 1, y + 1, "u"); };
  for (const s of [-1, 1]) {
    const a = s < 0 ? p.l : p.r, sx = s < 0 ? x0 - 1 : x1 + 1, has = p.g === (s < 0 ? "l" : "r");
    let h = null;
    if (a === "down") { V(sx, sh, sh + 4, sleeve); h = [sx, sh + 5]; }
    else if (a === "in") { V(sx - s, sh, sh + 3, sleeve); H(Math.min(sx - s, sx - 2 * s), Math.max(sx - s, sx - 2 * s), sh + 3, sleeve); h = [sx - 3 * s, sh + 2]; }
    else if (a === "chest") { V(sx, sh, sh + 2, sleeve); P(sx, sh + 3, sleeve); h = [sx, sh + 3]; }
    else if (a === "bow") { V(sx, sh, sh + 3, sleeve); P(sx + s, sh + 3, sleeve); h = [sx + 2 * s, sh + 4]; }
    else if (a === "high") { V(sx, sh, sh + 2, sleeve); V(sx - s, sh - 1, sh + 1, sleeve); h = [sx - (s > 0 ? 0 : s), sh - 3]; V(sx, sh - 2, sh, sleeve); }
    else if (a === "raise") { P(sx, sh, sleeve); P(sx + s, sh - 1, sleeve); V(sx + s, sh - 3, sh - 2, sleeve); V(sx + 2 * s, c.top, sh - 3, sleeve); h = [sx + 2 * s, c.top - 2]; }
    else if (a === "out") { H(Math.min(sx, sx + 2 * s), Math.max(sx, sx + 2 * s), sh + 1, sleeve); P(sx + 3 * s, sh, sleeve); h = [sx + 3 * s, sh - 2]; }
    else if (a === "round") { const y = NY_HUG[who].row; V(sx, sh, y, sleeve); H(Math.min(sx, sx + 2 * s), Math.max(sx, sx + 2 * s), y, sleeve); }
    else if (a === "rail") { P(sx, sh, sleeve); P(sx, sh + 1, sleeve); P(sx + s, sh + 2, sleeve); V(sx + s, sh + 3, 17, sleeve); h = [sx + 2 * s, 18]; }
    else if (a === "cover") { H(sx, x1 - 1, sh + 1, sleeve); H(x1, x1 + 2, sh + 1, skin); }
    else if (a === "low") { V(sx, sh, sh + 5, sleeve); h = [sx, sh + 7]; }
    else if (a.startsWith("count")) {
      // held out on the outer side, clear of the own head
      const n = +a.slice(5), bx = s > 0 ? sx + 1 : sx;
      P(sx, sh, sleeve); V(sx + s, sh - 2, sh, sleeve);
      for (let i = 0; i < n; i++) V(bx + s * 2 * i, sh - 6, sh - 4, skin);
      H(Math.min(bx, bx + 4 * s), Math.max(bx, bx + 4 * s), sh - 3, skin);
    }
    else if (a === "give" || a === "fwd") { H(Math.min(sx, sx + 2 * s), Math.max(sx, sx + 2 * s), sh + 1, sleeve); h = [sx + 3 * s, sh + 1]; }
    else if (a.startsWith("tie")) {
      // turned to the friend: both arms from the near side, at the friend's neck
      const n = +a.slice(3), y = s < 0 ? sh + 2 : sh, end = n === 3 ? (s < 0 ? 15 : 17) : 16, ey2 = n === 2 ? sh + 1 : n === 1 ? y : s < 0 ? sh + 2 : sh;
      H(10, end - 2, y, sleeve); P(end - 1, ey2, sleeve); hand(end, ey2);
      if (s > 0) bow(15, sh + 1);
    } else if (a.startsWith("pat")) { const y = a === "pat1" ? sh : sh + 2; H(sx, sx + 3, y, sleeve); hand(sx + 4, y); }
    if (h) {
      hand(h[0], h[1]);
      if (has) glass(h[0] - (s < 0 ? 1 : 0), h[1]);
      if (a === "give") bow(h[0] - 2, h[1]);
      if (a === "bow") { const [x, y] = [h[0], h[1] - 2]; V(x - 2, y - 1, y + 1, "u"); H(x - 1, x + 1, y, "u"); P(x, y, "k"); V(x + 2, y - 1, y + 1, "u"); }
    }
  }
  // the partner's hand on the far shoulder, come round behind the neck
  if (p.l === "round" || p.r === "round") {
    const at = p.r === "round" ? x0 - 1 : x1, y = NY_HUG[who].row;
    H(at, at + 1, y, NY_HUG[who].skin); H(at, at + 1, y + 1, NY_HUG[who].skin);
  }
  if (p.undone && who === "host") { V(7, sh, sh + 2, "k"); V(10, sh, sh + 3, "k"); }
  return out(g);
}

// The woman walking home: the big plain coat, a flat box held level in both
// hands, her nose over it. Frames: walk 0–3, stand 4, the lid up 5, sniff 6.
// coat "rain": the hood up; "none" (heat): the silver dress, no coat.
function nyBoxArt(coat = "coat", wind = 0) {
  const sleeve = coat === "none" ? "s" : "Y";
  return [1, 0, 2, 0, 0, 0, 0].map((legs, i) => {
  const rows = nyFigure("bob", NY_P("none", "none", { legs, face: i < 5 ? "bend" : "sniff", dx: i === 6 ? 1 : 0 }), { coat: coat === "none" ? "none" : "big", hood: coat === "rain", wind });
  const g = rows.map((r) => [...r]), [P, H, V] = pen(g), sh = NY_WHO.bob.top + 7, y = sh + 2;
  H(4, 13, y, "x"); H(4, 13, y + 1, "x"); H(4, 13, y + 2, "a");
  // the lid up a finger wide at the near side
  if (i >= 5) { H(4, 13, y, "a"); H(5, 13, y - 2, "x"); P(4, y - 1, "x"); H(5, 13, y - 1, "k"); }
  for (const [x, s] of [[3, 1], [14, -1]]) { V(x - s, sh, y, sleeve); P(x, y + 1, "s"); P(x, y + 2, "s"); P(x + s, y + 2, "s"); }
  return out(g);
  });
}
const NY_BOX = nyBoxArt();
const BOX_STAND = 4, BOX_OPEN = 5, BOX_SNIFF = 6;

// The neighbour: walk 0–3, stand 4, sweeping 5–8 (the broom in both hands),
// bent to the streamer 9, it in his hand 10 (looking left, right 11), hung on
// the ear flap 12.
function nyOldArt(coat = "coat", wind = 0) {
  const o = { coat, wind }, sl = coat === "none" ? "W" : "a";
  const walks = ["walk0", "walk1", "walk2", "walk3", "down"].map((n) => nyFigure("old", NY_POSES[n], o));
  const broom = (legs, bx) => {
    const g = nyFigure("old", NY_P("none", "none", { legs, face: "right" }), o).map((r) => [...r]), [P, H] = pen(g), sh = NY_WHO.old.top + 7;
    line(g, 9, sh, bx, 23, "b");
    H(bx - 1, bx + 2, 24, "x"); H(bx - 2, bx + 2, 25, "x");
    H(7, 10, sh + 1, sl); H(11, 11, sh + 2, sl);
    P(11, sh + 1, "s"); P(11, sh + 2, "s"); P(12, sh + 3, "s"); P(12, sh + 4, "s");
    return out(g);
  };
  const act = (kind, face) => {
    const g = nyFigure("old", NY_P("down", "none", { face, dx: face === "left" ? -1 : face === "right" ? 1 : 0 }), o).map((r) => [...r]), [P, H, V] = pen(g), sh = NY_WHO.old.top + 7, top = NY_WHO.old.top;
    // the broom stays in the left hand, upright
    V(3, 8, 23, "b"); H(2, 5, 24, "x"); H(1, 5, 25, "x"); P(4, sh + 4, "s"); P(4, sh + 5, "s");
    const curl = (x, y) => { P(x, y, "G"); P(x + 1, y + 1, "G"); P(x, y + 2, "G"); P(x + 1, y + 3, "G"); P(x, y + 4, "G"); };
    if (kind === "bend") { V(12, sh, sh + 2, sl); H(12, 14, sh + 3, sl); V(14, sh + 4, 22, sl); P(14, 23, "s"); P(15, 23, "s"); curl(14, 21); }
    if (kind === "have") { H(12, 14, sh + 1, sl); P(15, sh, "s"); P(15, sh + 1, "s"); curl(15, sh - 1); }
    if (kind === "rest") { V(12, sh, sh + 4, sl); P(12, sh + 5, "s"); P(12, sh + 6, "s"); }
    if (kind === "hang") { V(12, sh, sh + 1, sl); V(14, top + 3, sh + 1, sl); P(13, top + 2, "s"); P(13, top + 3, "s"); curl(12, top + 1); }
    return out(g);
  };
  return [...walks, broom(1, 14), broom(0, 15), broom(2, 16), broom(0, 15), act("bend", "bend"), act("have", "left"), act("have", "right"), act("hang", "front"), act("rest", "front")];
}
const NY_OLD = nyOldArt();
const OLD_STAND = 4, OLD_SWEEP = 5, OLD_BEND = 9, OLD_HAVE = 10, OLD_HAVE2 = 11, OLD_HANG = 12, OLD_REST = 13;
// The same with the gold streamer hanging from the near ear flap.
function nyGold(frames) { return frames.map((f) => dots(f, [[12, 9, "G"], [13, 10, "G"], [13, 11, "y"], [12, 12, "G"], [13, 13, "G"], [13, 14, "y"], [12, 15, "G"]])); }
const NY_OLD_GOLD = nyGold(NY_OLD);

// ---- the house: the back (roof, falu red wall, white corners), the two doors,
// the rail in front of whoever stands on the balcony, snow on it; the far church.
const HOUSE_H = 48, FLOOR = 28, WIDE_W = 54, SMALL_W = 40, CHURCH_W = 22, CHURCH_H = 40;
const nyDoorX = (w) => Math.floor(w / 2) - 7;
function nyHouse(w) {
  const g = grid(w, HOUSE_H), [P, H, V] = pen(g), mid = Math.floor(w / 2);
  for (let y = 1; y <= 5; y++) H(Math.max(0, 5 - y), Math.min(w - 1, w - 6 + y), y, "V");
  H(0, w - 1, 6, "W"); V(w - 9, 0, 2, "K"); V(w - 8, 0, 2, "K");
  for (let y = 7; y < HOUSE_H; y++) H(1, w - 2, y, y % 4 === 0 ? "R" : "F");
  V(1, 7, HOUSE_H - 1, "W"); V(w - 2, 7, HOUSE_H - 1, "W");
  H(0, w - 1, FLOOR, "W"); H(0, w - 1, FLOOR + 1, "U"); V(3, FLOOR + 2, FLOOR + 3, "U"); V(w - 4, FLOOR + 2, FLOOR + 3, "U");
  // a window by the street door
  const wx = mid - 16;
  for (let y = 34; y <= 41; y++) H(wx, wx + 7, y, y === 34 || y === 41 ? "W" : "K");
  V(wx, 34, 41, "W"); V(wx + 7, 34, 41, "W"); V(wx + 3, 34, 41, "W");
  const gx = nyGlassX(w === WIDE_W);
  H(gx - 1, gx + 14, 7, "R");
  return out(g);
}
// The balcony's glass door, 14 × 20: 0 dark, 1 lit, 2 open (the room's light).
const GLASS = [0, 1, 2].map((f) => {
  const g = grid(14, 20), [P, H, V] = pen(g);
  for (let y = 0; y < 20; y++) H(0, 13, y, "W");
  for (let y = 1; y < 20; y++) H(1, 12, y, f ? "L" : "K");
  if (f < 2) { V(6, 1, 19, "W"); V(7, 1, 19, "W"); H(1, 12, 11, "W"); if (!f) { P(3, 3, "I"); P(2, 4, "I"); P(9, 3, "I"); P(8, 4, "I"); } }
  else { V(1, 2, 19, "I"); V(2, 3, 19, "I"); V(12, 2, 19, "I"); V(11, 3, 19, "I"); }
  return out(g);
});
// The street door, 12 × 18: 0 shut, 1 open.
const STREET_DOOR = [0, 1].map((f) => {
  const g = grid(12, 18), [P, H, V] = pen(g);
  for (let y = 0; y < 18; y++) H(0, 11, y, "W");
  for (let y = 1; y < 18; y++) H(1, 10, y, f ? "L" : "Y");
  if (!f) { P(8, 10, "M"); H(3, 8, 3, "I"); H(3, 8, 4, "I"); } else V(1, 2, 17, "Y");
  return out(g);
});
// The string of paper behind the glass door, 12 × 18: 0 hung, 1 one end down, 2 the hand at it.
const STRING = [0, 1, 2].map((f) => {
  const g = grid(12, 18), [P, H, V] = pen(g), col = ["y", "u", "p", "e", "n", "G"];
  for (let x = 0; x < 12; x++) {
    const y = f === 1 ? (x < 6 ? 2 + (x > 2 ? 1 : 0) : 3 + (x - 5) * 2) : 2 + [0, 0, 1, 1, 2, 2, 2, 2, 1, 1, 0, 0][x];
    P(x, y, col[x % col.length]); P(x, y + 1, col[x % col.length]);
  }
  if (f === 2) { V(11, 6, 12, "u"); V(10, 6, 12, "u"); H(8, 11, 4, "s"); H(8, 11, 5, "s"); }
  return out(g);
});
const nyRail = (w, snow) => {
  const g = grid(w, HOUSE_H), [P, H, V] = pen(g);
  H(0, w - 1, 22, snow ? "n" : "W");
  if (snow) { H(0, w - 1, 21, "n"); H(0, w - 1, 23, "I"); }
  for (let x = 0; x < w; x += 4) V(x, 23, FLOOR - 1, "W");
  V(w - 1, 23, FLOOR - 1, "W");
  return out(g);
};
// The far church: the shared tower with its belfry opened for the bell.
const nyChurch = () => {
  const g = churchRows(CHURCH_W, CHURCH_H, { bell: true, nave: 7 }).map((r) => [...r]), [P, H] = pen(g);
  for (let y = 11; y <= 16; y++) H(2, 6, y, "K");
  H(1, 7, 17, "V");
  return out(g);
};
const BELL = [["..M..", ".MMM.", ".MyM.", "MMMMM", "..a.."]];
// the host's jacket thrown over the rail: the back folded on top, the lapels, two sleeves hanging
const JACKET = [["dddddddddd", "dddddddddd", "dRddddddRd", "ddRddddRdd", "dd.dddd.dd", "dd.dd.d.dd", "dd......dd", "dd......dd"]];
// a paper streamer: across the crown and hanging down one side in an uneven curl
const CURL = [["..uu......", ".u..uu....", "u.....uu..", ".......uu.", "........u.", ".......u..", "........u.", ".........u", "........u.", ".......u..", "........u."]];
const BOWTIE = [["u..u", "uuuu", "u..u"]];
const SOCKS = [["WW.WW", "II.II"]];
const GOLD = [["G.......", ".GG..GG.", "...GG..G"]];
const MARK = [["..i.", "...i", "...i", "..i."]];
// the bell's sound leaving the belfry, to the right and to the left
const WAVE = [["VV..", ".VV.", "..VV", "..VV", "..VV", ".VV.", "VV.."]];
const WAVE_L = [WAVE[0].map((r) => [...r].reverse().join(""))];

// where the tied bow tie sits on the round man (px in his frame)
const NY_TIE = { x: 14, y: NY_WHO.round.top * 2 + 14 };
const NY_COATS = ["coat", "rain", "none"], NY_WINDS = { "": 0, W: 1, M: -1 };
const NY_FRIENDS = ["host", "bob", "round", "curls"];
const NYA = (frames, o = {}) => ({ frames, pal: NY_PAL, ...o });
const nySnow = (frames) => NYA(snowTop(frames, { rel: true, maxRow: 8 }), { ring: false });
const ART = (() => {
  const a = {};
  for (const who of NY_FRIENDS) for (const coat of NY_COATS) for (const [k, wind] of Object.entries(NY_WINDS)) {
    const frames = NY_NAMES.map((n) => nyFigure(who, NY_POSES[n], { coat, wind }));
    a[`${who}-${coat}${k}`] = NYA(frames);
    a[`${who}-${coat}${k}Snow`] = nySnow(frames);
  }
  // the neighbour and the walk home, in every coat and wind
  for (const coat of NY_COATS) for (const [k, wind] of Object.entries(NY_WINDS)) {
    const old = nyOldArt(coat, wind), box = nyBoxArt(coat, wind);
    a[`old-${coat}${k}`] = NYA(old);
    a[`old-${coat}${k}Snow`] = nySnow(old);
    a[`oldGold-${coat}${k}`] = NYA(nyGold(old));
    a[`box-${coat}${k}`] = NYA(box);
    a[`box-${coat}${k}Snow`] = nySnow(box);
  }
  // he stands at his own door without a coat
  a["host-home"] = NYA(NY_NAMES.map((n) => nyFigure("host", NY_POSES[n], { coat: "home" })));
  a["host-homeSnow"] = nySnow(a["host-home"].frames);
  Object.assign(a, {
    houseWide: NYA([nyHouse(WIDE_W)]), houseSmall: NYA([nyHouse(SMALL_W)]), glass: NYA(GLASS, { ring: false }), door: NYA(STREET_DOOR, { ring: false }),
    string: NYA(STRING, { ring: false }), railWide: NYA([nyRail(WIDE_W), nyRail(WIDE_W, true)], { ring: false }), railSmall: NYA([nyRail(SMALL_W), nyRail(SMALL_W, true)], { ring: false }),
    church: NYA([nyChurch()]), bell: NYA(BELL), jacket: NYA(JACKET), curl: NYA(CURL), bowtie: NYA(BOWTIE, { ring: false }), wave: NYA(WAVE), waveL: NYA(WAVE_L), socks: NYA(SOCKS), gold: NYA(GOLD), mark: NYA(MARK, { ring: false }),
  });
  return a;
})();
const sprites = lazyArt(ART);
const NY_PAPER = ["#d63a33", "#f2c443", "#2d5ea8", "#3f9a4a", "#f49ac1", "#a46bd6", "#ee8a2c"];
const NY_SKY = [["#ffc94a", "#f39a3a"], ["#e8423f", "#ffc94a"], ["#6fd38a", "#ffc94a"]];
const NY_LIGHT = ["#ffc94a", "#ff6a5a", "#6fd38a"];

// ---- the plan (pure; the unit tests pin it down)
// The scenes of this part of the day in their order: the first plays in the
// first sequence, the last in every later one.
function sceneOf(ctx) {
  const day = Math.min(1, Math.max(0, ctx.dayIndex || 0)), small = smallHours(ctx), eve = evening(ctx);
  if (day === 0) return ctx.phase === "dusk" ? ["arrive"] : eve && !small ? ["arrive", "balcony"] : ["street"];
  if (small) return ["midnight", "after"];
  if (ctx.phase === "dawn" || ctx.phase === "morning") return ["sweep"];
  return ctx.phase === "night" ? ["street"] : ["pizza"];
}
// st: what this date has seen: n (sequences per part of the day), struck.
// → { day, key, scene, paper (lying), clock (a frame or null), string (being hung up) }
function planOf(ctx, st = {}) {
  const day = Math.min(1, Math.max(0, ctx.dayIndex || 0)), small = smallHours(ctx), key = `${day}:${ctx.phase}:${small ? 1 : 0}`;
  const list = sceneOf(ctx), n = (st.n && st.n[key]) || 0;
  let scene = list[Math.min(n, list.length - 1)];
  if (scene === "midnight" && st.struck) scene = "after";
  const early = ctx.phase === "dawn" || ctx.phase === "morning";
  const paper = day === 1 && (early || (small && !!st.struck));
  const clock = scene === "midnight" ? "almost" : scene === "after" ? "past" : scene === "balcony" ? "almost" : null;
  return { day, key, scene, paper, clock, string: day === 0 && scene === "street" && !small && ctx.phase !== "night" };
}
// Who wears what (pure).
function nyWear(ctx) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm;
  const hot = ctx.temperature != null && ctx.temperature >= 25;
  const coat = hot ? "none" : rain ? "rain" : "coat";
  return { coat, rain, storm, hot, windy: ctx.condition === "windy" || ctx.condition === "windy-variant", snow: f === "snow", cold: ctx.band === "freezing", fog: f === "fog" };
}
// The sheet of a friend: d the way the actor faces (the wind blows to the right of the screen either way).
const nyKey = (who, w, d = 1) => `${who}-${w.coat}${w.windy ? (d > 0 ? "W" : "M") : ""}`;
// The balcony's places (art px, a figure's centre): before the last one comes,
// and with everybody. The glass door is at the right end (the last place), so
// the first out goes furthest and nobody passes anybody: the round man is the
// first out and the last back in.
function nyPlaces(wide) { return wide ? { who: ["round", "curls", "bob", "host"], loose: [9, 23, 37], tight: [9, 21, 33, 45] } : { who: ["round", "curls", "bob"], loose: [8, 22], tight: [7, 19, 31] }; }
function nyGlassX(wide) { return nyPlaces(wide).tight[wide ? 3 : 2] - 7; }

// ---- the house on its card
const nyBoxW = (wide) => (wide ? WIDE_W : SMALL_W) + 2 + CHURCH_W;
// The card for the house: a platform 200 px wide at least with room for it,
// the one with most sky over the roofs first.
function nyCard(run) {
  const list = DECOR.forPass(run.owner).filter((k) => k.width >= 200 && k.room >= HOUSE_H * 2 + 6);
  const sky = list.filter((k) => k.room >= HOUSE_H * 2 + 130);
  const pick = sky.length ? sky : [...list].sort((a, b) => b.room - a.room);
  return blankFirst(pick, { w: nyBoxW(false) * 2, up: HOUSE_H * 2 })[0] || null;
}
function nyStand(run, w) {
  const W = run.ny;
  if (W.house && !W.house.dead) return W.house;
  const card = nyCard(run);
  if (!card) return null;
  const S = sprites(), wide = card.width >= 260, hw = wide ? WIDE_W : SMALL_W;
  const who = nyPlaces(wide).who;
  W.wide = wide;
  const data = { el: card.el, glass: 0, door: 0, string: -1, people: who.map(() => ({ on: false, x: 0, f: NY_F.hold, streamer: false, light: null, z: 0 })) };
  const house = wide ? S.houseWide : S.houseSmall, rail = wide ? S.railWide : S.railSmall;
  return (W.house = run.decorate({
    id: "house", zone: "centre-top", at: 0.62, w: nyBoxW(wide) * 2, h: HOUSE_H * 2, inset: 4, sink: 2, data,
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const w2 = run.ny.wear, cx = (nyBoxW(wide) - CHURCH_W) * 2, fig = (p, i) => {
        const sp = S[nyKey(who[i], w2)];
        return `<div data-ny="who" data-who="${who[i]}" style="position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, 0)}${w2.snow ? frameHtml(S[`${nyKey(who[i], w2)}Snow`], 0, 0, 0, { attrs: 'data-ny="cap"' }) : ""}`
          + `${w2.cold && who[i] === "bob" ? imgHtml(S.socks, 14, 44, { attrs: "data-ny-sock" }) : ""}${who[i] === "round" && !w2.rain ? imgHtml(S.bowtie, NY_TIE.x, NY_TIE.y, { attrs: "data-ny-tie" }) : ""}<img alt="" data-ny="curl" src="${S.curl.url}" width="${S.curl.w}" height="${S.curl.h}" style="${PIXEL_IMG};left:10px;top:${NY_WHO[who[i]].top * 2 - 2}px;display:none"><div data-ny="light" style="position:absolute;left:9px;top:${NY_WHO[who[i]].top * 2 - 1}px;width:22px;height:18px;border-radius:50%;opacity:0"></div></div>`;
      };
      box.el.innerHTML = `<div style="position:absolute;left:${cx}px;bottom:0;${w2.fog ? "filter:brightness(.55) grayscale(1);opacity:.5" : "opacity:.92"}" data-ny="church">${imgHtml(S.church, 0, -S.church.h)}<div data-ny="bell" style="position:absolute;left:5px;top:${-S.church.h + 22}px;width:${S.bell.w}px;height:${S.bell.h}px;transform-origin:50% 0">${imgHtml(S.bell)}</div></div>`
        + imgHtml(house, -2, -2)
        + frameHtml(S.glass, 0, nyGlassX(wide) * 2, (FLOOR - 20) * 2, { attrs: 'data-ny="glass"' })
        + frameHtml(S.string, 0, (nyGlassX(wide) + 1) * 2, (FLOOR - 19) * 2, { attrs: 'data-ny="string"' })
        + frameHtml(S.door, 0, (nyDoorX(hw) + 1) * 2, (HOUSE_H - 18) * 2, { attrs: 'data-ny="door"' })
        + box.data.people.map(fig).join("")
        + frameHtml(rail, w2.snow ? 1 : 0, 0, 0, { attrs: 'data-ny="rail" data-ny-rail' })
        + (w2.hot ? imgHtml(S.jacket, hw * 2 - 24, 42, { attrs: "data-ny-jacket" }) : "");
      nySync(box);
    },
    grow: (box) => fadeIn(box, 700),
  }));
}
// The box as its data say.
function nySync(box) {
  const S = sprites(), d = box.data, q = (s, root = box.el) => root.querySelector(`[data-ny="${s}"]`), w = box.el.closest("#skyfolk-decor") || box.el;
  setFrame(q("glass"), S.glass, d.glass);
  setFrame(q("door"), S.door, d.door);
  const st = q("string");
  st.style.display = d.string < 0 ? "none" : "";
  if (d.string >= 0) setFrame(st, S.string, d.string);
  const els = box.el.querySelectorAll('[data-ny="who"]');
  d.people.forEach((p, i) => {
    const el = els[i];
    if (!el) return;
    el.style.left = `${p.x * 2 - 20}px`;
    el.style.top = `${(FLOOR - NY_H) * 2 - 2}px`;
    el.style.opacity = p.on ? "1" : "0";
    el.style.zIndex = String(1 + p.z);
    el.dataset.pose = NY_NAMES[p.f];
    el.dataset.on = p.on ? "1" : "0";
    for (const f of el.querySelectorAll(":scope > div > div > img")) f.style.transform = `translateX(${-p.f * S["host-coat"].w}px)`;
    q("curl", el).style.display = p.streamer ? "" : "none";
    const l = q("light", el);
    l.style.opacity = p.light ? "0.3" : "0";
    if (p.light) l.style.background = `radial-gradient(circle,${p.light} 0%,${p.light}00 75%)`;
  });
  q("rail").style.zIndex = "8";
  const j = box.el.querySelector("[data-ny-jacket]");
  if (j) j.style.zIndex = "9";
}
const nyShow = (run) => { const d = run.ny.house; if (d && !d.dead) for (const box of d.boxes.values()) nySync(box); };
const nyBoxOf = (run) => { const d = run.ny.house; return d && !d.dead ? firstBox(d) : null; };
// One of the balcony's people changed.
function nySet(run, i, o) {
  const d = run.ny.house;
  if (!d || d.dead) return;
  Object.assign(d.data.people[i], o);
  nyShow(run);
}
const nyHouseSet = (run, o) => { const d = run.ny.house; if (d && !d.dead) { Object.assign(d.data, o); nyShow(run); } };
const nyAll = (run, f) => { const d = run.ny.house; if (!d || d.dead) return; d.data.people.forEach((p, i) => Object.assign(p, f(p, i))); nyShow(run); };
// An element of the house's box.
const nyPart = (run, sel) => { const b = nyBoxOf(run); return b ? b.el.querySelector(sel) : null; };
const nyFade = (run, el, from, to, ms = 450) => { if (el) run.fx(el, [{ opacity: from }, { opacity: to }], { duration: ms, easing: "ease-out" }); };
const nyWho = (run, i) => { const b = nyBoxOf(run); return b ? b.el.querySelectorAll('[data-ny="who"]')[i] : null; };
function nyAppear(run, i, o) { nySet(run, i, { ...o, on: true }); nyFade(run, nyWho(run, i), 0, 1); }
function nyVanish(run, i) { nyFade(run, nyWho(run, i), 1, 0); nySet(run, i, { on: false }); }
// Steps along the balcony: all of `list` ([i, x]) together.
async function nyShuffle(run, C, list, pose, ms = 900) {
  const d = run.ny.house;
  if (!d || d.dead) return C.wait(ms);
  const from = list.map(([i]) => d.data.people[i].x), n = Math.max(2, Math.round(ms / 150));
  for (let k = 1; k <= n; k++) {
    list.forEach(([i, x], j) => { d.data.people[i].x = from[j] + ((x - from[j]) * k) / n; d.data.people[i].f = k === n ? pose : k % 2 ? NY_F.step1 : NY_F.step2; });
    nyShow(run);
    if (!(await C.wait(ms / n))) return false;
  }
  return true;
}
// A puff of breath, 10 × 6, with a blue-grey edge.
function nyPuff(run, x, y, fixed) {
  const p = document.createElement("div");
  p.className = "pt";
  p.dataset.nyBreath = "";
  if (fixed) p.dataset.sfFixed = "";
  p.style.cssText = "width:10px;height:6px;border-radius:50%;background:#eef4fa;box-shadow:0 0 0 1px #8fa6bd";
  run.stage.appendChild(p);
  const at = (dx, dy) => `translate(${Math.round(x + dx)}px,${Math.round(y + dy)}px)`;
  run.fx(p, [{ transform: at(0, 0), opacity: 0 }, { transform: at(4, -3), opacity: 0.9, offset: 0.3 }, { transform: at(9, -9), opacity: 0 }], { duration: 1200, fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
}
// Breath at every mouth and over every glass while the scene goes on.
async function nyBreathe(run, C, on, actors = []) {
  for (let k = 0; on.go && !run.dead; k++) {
    const b = nyBoxOf(run), d = run.ny.house;
    if (b) d.data.people.forEach((p, i) => {
      if (!p.on || (k + i) % d.data.people.length) return;
      const top = b.y + (FLOOR - NY_H + NY_WHO[nyPlaces(run.ny.wide).who[i]].top) * 2;
      nyPuff(run, b.x + p.x * 2 + 4, top + 10);
      if (/g|hold|talk|raise|tuck|count|cover|hug|out/.test(NY_NAMES[p.f])) nyPuff(run, b.x + p.x * 2 + 8, top + 2);
    });
    for (const [i, a] of actors.entries()) { const at = a.el.isConnected && shown(a.el) && actorAt(a.el); if (at && (k + i * 2) % 4 === 0) nyPuff(run, at.x - 5 + at.d * 13, at.y - 24, "sfFixed" in a.el.dataset); }
    if (!(await C.wait(750))) return;
  }
}

// ---- the actors
// A figure on the card or the screen, in what the weather asks for.
function nyActor(run, C, who, d, o = {}) {
  const S = sprites(), w = run.ny.wear, key = o.sp || nyKey(who, w, d);
  const a = C.actor(S[key], who, { n: 4, ...o.actor });
  a.who = who;
  a.key = key;
  a.d = d;
  if (w.snow && S[`${key}Snow`]) C.wear(a, S[`${key}Snow`], "snow");
  if (w.cold && who === "bob") a.sock = run.wear(a.el, S.socks, 14, 44, "socks");
  return a;
}
// It comes in standing on the edge, faded in.
function nyIn(C, a, x, y, d, frame = NY_F.down) {
  C.place(a, x, y, d);
  C.pose(a, frame, d);
  C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500);
}
async function nyOut(C, a) {
  if (!(await C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 450, "ease-in"))) return false;
  a.el.style.opacity = "0";
  return true;
}
// Where the scene plays: the leg along the house's card, or null (no house: the bottom edge).
function nyLeg(run) {
  const d = run.ny.house, box = nyBoxOf(run);
  if (!box) return null;
  const c = DECOR.forPass(run.owner).find((k) => k.el === d.data.el);
  if (!c) return null;
  return { c, x0: c.l + 16, x1: c.r - 16, y: c.top - (c.cap ? 2 : 0) };
}
const nyFloor = () => (KEEP.floor < Infinity ? KEEP.floor : innerHeight) - 2;
// The street door's middle, viewport px.
const nyDoorAt = (run) => { const b = nyBoxOf(run); return b ? b.x + (nyDoorX(run.ny.wide ? WIDE_W : SMALL_W) + 7) * 2 : innerWidth / 2; };
const nySpeed = (len, base, s) => Math.max(base, len / s);
// Run a scene: on the house's card, or fixed along the bottom edge.
function nyScene(run, side, script) {
  const leg = nyLeg(run);
  return castPass(run, { side, legs: leg ? [leg] : null, cards: leg ? undefined : [], stand: NY_F.down }, (C) => script(C, leg));
}
// The friends in a row along the bottom edge (no card is wide enough).
async function nyRow(run, C, scene) {
  const y = nyFloor(), x0 = innerWidth / 2 - 54, list = ["bob", "curls", "round", "host"].map((who) => nyActor(run, C, who, 1));
  list.forEach((a, i) => nyIn(C, a, x0 + i * 36, y, 1, NY_F.hold));
  if (scene !== "arrive" && !run.ny.wear.rain) run.wear(list[2].el, sprites().bowtie, NY_TIE.x, NY_TIE.y, "tied");
  const pose = (f, ms) => C.hold(list.map((a) => [a, f, 1]), ms);
  const on = { go: true };
  if (run.ny.wear.cold) nyBreathe(run, C, on, list).catch(() => {});
  try {
    if (scene === "midnight") {
      for (let i = 0; i < 8; i++) if (!(await pose(i % 2 ? NY_F.hold : NY_F.talk, 500))) return;
      if (!(await pose(NY_F.skyHold, 1500))) return;
      nyStrike(run);
      if (!(await pose(NY_F.raise, 7000))) return;
      if (!(await pose(NY_F.raiseUp, 9000))) return;
      if (!(await pose(NY_F.skyHold, 3000))) return;
    } else {
      if (!(await pose(NY_F.hold, 3000))) return;
      if (!(await pose(NY_F.skyHold, 4000))) return;
      if (!(await pose(NY_F.raise, 3000))) return;
      if (!(await pose(NY_F.hold, 3000))) return;
    }
    for (const a of list) if (!(await nyOut(C, a))) return;
  } finally { on.go = false; }
}
const nyStrike = (run) => {
  diaryMark(run.ny.D, "struck");
  const c = run.ny.clock;
  if (c && !c.dead) clockStrike(run, c, {}).catch(() => {});
};

// ---- the sky and the bell
// One burst from behind the roofs (none in a storm; a soft disc in fog).
function nyBurst(run, ctx, i, dx = 0) {
  const b = nyBoxOf(run), sky = fwSky(ctx, i);
  if (sky === "none") return null;
  const house = (run.ny.wide ? WIDE_W : SMALL_W) * 2;
  const x = b ? b.x + house * [0.45, 0.2, 0.75][i % 3] + dx : innerWidth * [0.4, 0.65, 0.25][i % 3];
  const roof = b ? b.y + 8 : nyFloor() - 90, y = Math.max(keepClear(run.owner).y + FW_EDGE - 20, roof - 70);
  const colours = NY_SKY[i % NY_SKY.length];
  (async () => {
    if (roof - y >= FW_CLIMB_MIN && !(await fwRocket(run, x, roof, y, { colour: colours[0], fizzle: sky === "fizzle", ms: 1200 }))) return;
    if (run.dead) return;
    if (sky === "glow") await fwGlow(run, x, y, { colours, glows: 2 });
    else await fwBurst(run, x, y, { colours, shape: i % 2 ? "double" : "ring", r: 40, sparks: 18 });
  })().catch(() => {});
  return NY_LIGHT[i % 3];
}
// The bell swings for ms, sound marks leaving the belfry.
async function nyRing(run, C, ms) {
  const bell = nyPart(run, '[data-ny="bell"]'), church = nyPart(run, '[data-ny="church"]');
  if (bell) {
    bell.dataset.nyRinging = "";
    run.fx(bell, [{ transform: "rotate(0deg)" }, { transform: "rotate(48deg)" }, { transform: "rotate(0deg)" }, { transform: "rotate(-48deg)" }, { transform: "rotate(0deg)" }], { duration: 900, iterations: Math.round(ms / 900), easing: "ease-in-out" });
  }
  for (let t = 0; t < ms; t += 600) {
    if (church && church.isConnected) rise(run, church, t % 1200 ? sprites().wave : sprites().waveL, t % 1200 ? 22 : 0, -48, { dx: t % 1200 ? 10 : -10, up: 14, ms: 900 });
    if (!(await C.wait(600))) return false;
  }
  return true;
}

// ---- the scenes
// The house front; the neighbour walks past; by day on the 31st the string of paper.
async function street(run, ctx, p, C, leg) {
  if (p.string) nyHouseSet(run, { string: 0 });
  const a = nyActor(run, C, "old", run.ny.side, { sp: nyKey("old", run.ny.wear, run.ny.side), actor: { name: "old" } }), d = run.ny.side;
  const y = leg ? leg.y : nyFloor(), x0 = leg ? (d > 0 ? leg.x0 : leg.x1) : d > 0 ? 24 : innerWidth - 24, x1 = leg ? (d > 0 ? leg.x1 : leg.x0) : d > 0 ? innerWidth - 24 : 24;
  const walk = (async () => {
    if (!(await C.wait(1500))) return;
    nyIn(C, a, x0, y, d, OLD_STAND);
    if (!(await C.wait(500))) return;
    if (await C.walk(a, leg, x1)) await nyOut(C, a);
  })();
  a.speed = nySpeed(Math.abs(x1 - x0), 42, 11);
  if (p.string) {
    if (await C.wait(5000)) {
      nyHouseSet(run, { string: 1 });
      if (await C.wait(3500)) {
        nyHouseSet(run, { string: 2 });
        if (await C.wait(2200)) nyHouseSet(run, { string: 0 });
      }
    }
  }
  await walk;
  await C.wait(1500);
}
// The friends at the street door; the host ties the bow tie.
async function arrive(run, ctx, p, C, leg) {
  if (!leg) return nyRow(run, C, "arrive");
  const S = sprites(), y = leg.y, door = nyDoorAt(run), wide = leg.c.width >= 260;
  nyHouseSet(run, { glass: 0, door: 0, string: -1 });
  const on = { go: true };
  const bob = nyActor(run, C, "bob", 1), curls = nyActor(run, C, "curls", 1), round = nyActor(run, C, "round", -1), host = nyActor(run, C, "host", 1);
  host.el.style.opacity = "0";
  for (const a of [bob, curls, round]) a.el.style.opacity = "0";
  if (run.ny.wear.cold) nyBreathe(run, C, on, [bob, curls, round, host]).catch(() => {});
  try {
    const xCurls = Math.max(leg.x0 + 30, door - 30), xBob = Math.max(leg.x0 + 4, xCurls - 26), xRound = Math.min(leg.x1 - 4, door + 30);
    const come = async (a, from, to, d, wait) => {
      if (!(await C.wait(wait))) return false;
      a.el.style.opacity = "";
      nyIn(C, a, from, y, d);
      a.speed = nySpeed(Math.abs(to - from), 55, 4.5);
      if (!(await C.wait(400))) return false;
      return C.walk(a, leg, to);
    };
    const first = come(curls, leg.x0, xCurls, 1, 300);
    const second = come(bob, leg.x0, xBob, 1, 1700);
    const third = (async () => {
      if (!(await C.wait(3200))) return false;
      // he carries it in his hand
      round.el.style.opacity = "";
      nyIn(C, round, leg.x1, y, -1, NY_F.bowStep1);
      round.carry = NY_F.bowStep1;
      round.speed = nySpeed(Math.abs(leg.x1 - xRound), 55, 4.5);
      if (!(await C.wait(400))) return false;
      if (!(await C.walk(round, leg, xRound))) return false;
      round.carry = null;
      C.pose(round, NY_F.bowLook, -1);
      return true;
    })();
    if (!(await first) || !(await second) || !(await third)) return;
    if (!(await C.hold([[round, NY_F.bowLook, -1], [bob, NY_F.side, 1], [curls, NY_F.side, 1]], 1400))) return;
    if (!(await C.hold([[round, NY_F.bowSad, -1]], 700))) return;
    // the host opens
    nyHouseSet(run, { door: 1 });
    if (!(await C.wait(300))) return;
    host.el.style.opacity = "";
    nyIn(C, host, xRound - 21, y, 1, NY_F.down);
    if (!(await C.hold([[host, NY_F.down, 1]], 900))) return;
    // handed over: both touch it
    C.pose(round, NY_F.give, 1);
    round.d = 1;
    C.place(round, xRound, y, 1);
    C.pose(host, NY_F.reach, 1);
    if (!(await C.wait(900))) return;
    C.pose(round, NY_F.up, 1);
    for (const f of [NY_F.tie1, NY_F.tie2, NY_F.tie3]) if (!(await C.hold([[host, f, 1], [round, NY_F.up, 1]], 900))) return;
    run.wear(round.el, S.bowtie, NY_TIE.x, NY_TIE.y, "tied");
    C.pose(host, NY_F.pat1, 1);
    if (!(await C.hold([[round, NY_F.down, 1]], 250))) return;
    for (let i = 0; i < 4; i++) if (!(await C.hold([[host, i % 2 ? NY_F.pat1 : NY_F.pat2, 1]], 300))) return;
    // in they go, one after another
    for (const [a, i] of [[host, 0], [round, 1], [curls, 2], [bob, 3]]) {
      a.speed = 50;
      if (i && !(await C.walk(a, leg, door))) return;
      if (!(await nyOut(C, a))) return;
    }
    nyHouseSet(run, { door: 0 });
    if (!(await C.wait(700))) return;
    nyHouseSet(run, { glass: 1 });
    await C.wait(1500);
  } finally { on.go = false; }
}
// Out onto the balcony, one by one; the last one still fits.
async function balcony(run, ctx, p, C, leg) {
  if (!leg) return nyRow(run, C, "balcony");
  const w = run.ny.wear, P = nyPlaces(run.ny.wide), last = P.who.length - 1, door = P.tight[last];
  const on = { go: true };
  if (w.cold) nyBreathe(run, C, on).catch(() => {});
  try {
    nyAll(run, () => ({ on: false, streamer: false, light: null }));
    nyHouseSet(run, { glass: 1, door: 0, string: -1 });
    if (!(await C.wait(1500))) return;
    nyHouseSet(run, { glass: 2 });
    for (let i = 0; i < last; i++) {
      // the first goes furthest, so that nobody passes another
      nyAppear(run, i, { x: door, f: NY_F.hold, z: last - i });
      if (!(await C.wait(400))) return;
      if (!(await nyShuffle(run, C, [[i, P.loose[i]]], w.rain && !w.storm ? NY_F.cover : w.storm ? NY_F.railHold : NY_F.hold, 900))) return;
      if (!(await C.wait(500))) return;
    }
    if (!(await C.wait(800))) return;
    // there is no room: the last one comes all the same, and everybody moves up
    nyAppear(run, last, { x: door, f: NY_F.tuck, z: 0 });
    if (!(await C.wait(700))) return;
    const tuck = w.storm ? NY_F.railHold : w.rain ? NY_F.cover : NY_F.tuck;
    if (!(await nyShuffle(run, C, P.tight.map((x, i) => [i, x]), tuck, 1400))) return;
    nyAll(run, () => ({ f: tuck }));
    if (!(await C.wait(2500))) return;
    // they look at the clock
    nyAll(run, () => ({ f: w.storm || w.rain ? NY_F.look : NY_F.tuckLook }));
    if (!(await C.wait(3000))) return;
    const counter = run.ny.wide ? 3 : 0;
    nyAll(run, () => ({ f: tuck }));
    for (let k = 0; k < 9; k++) {
      nySet(run, counter, { f: [NY_F.count1, NY_F.count2, NY_F.count3][k % 3] });
      if (!(await C.wait(800))) return;
    }
    // no new breath, and the last puffs are gone before anybody moves
    on.go = false;
    nyAll(run, () => ({ f: tuck }));
    if (!(await C.wait(1500))) return;
    // in they go, one after another, the last out first
    for (let i = last; i >= 0; i--) {
      if (!(await nyShuffle(run, C, [[i, door]], i ? NY_F.tuck : NY_F.hold, i ? 900 : 1600))) return;
      nyVanish(run, i);
      if (!(await C.wait(600))) return;
    }
    nyHouseSet(run, { glass: 1 });
    await C.wait(1200);
  } finally { on.go = false; }
}
// Everybody is out, glasses in hand.
function nyOutside(run, f) {
  const P = nyPlaces(run.ny.wide);
  nyHouseSet(run, { glass: 2, door: 0, string: -1 });
  nyAll(run, (q, i) => ({ on: true, x: P.tight[i], f, z: i, light: null }));
}
// Midnight: the countdown, the strike, the glasses, the bell, the bursts, the paper.
async function midnight(run, ctx, p, C, leg) {
  if (!leg) return nyRow(run, C, "midnight");
  const w = run.ny.wear, wide = run.ny.wide, n = nyPlaces(wide).who.length, round = 0, counter = wide ? 3 : 0;
  const before = w.storm ? [NY_F.railHold, NY_F.railTalk] : w.rain ? [NY_F.cover, NY_F.coverTalk] : [NY_F.hold, NY_F.talk];
  const on = { go: true };
  nyOutside(run, before[0]);
  if (w.cold) nyBreathe(run, C, on).catch(() => {});
  try {
    // 1: their lips count without a sound
    for (let k = 0; k < 12; k++) {
      nyAll(run, (q, i) => ({ f: i === counter && !w.storm ? [NY_F.count1, NY_F.count2, NY_F.count3][Math.floor(k / 2) % 3] : before[k % 2] }));
      if (!(await C.wait(500))) return;
    }
    // 2: the clock strikes, all raise their glasses together
    nyStrike(run);
    nyAll(run, () => ({ f: w.storm ? NY_F.raiseRail : NY_F.raise }));
    nyHouseSet(run, { struck: true });
    if (!(await C.wait(4500))) return;
    // 3: the bell; round each other's necks
    const ring = nyRing(run, C, 5400);
    const P = nyPlaces(wide);
    if (w.storm) nyAll(run, () => ({ f: NY_F.skyRail }));
    else nyAll(run, (q, i) => (i === n - 1 && n % 2 ? { f: NY_F.outL } : { f: i % 2 ? NY_F.hugL : NY_F.hugR, x: P.tight[i] + (i % 2 ? -1 : 1), z: i % 2 ? i : i + 4 }));
    if (!(await ring)) return;
    nyAll(run, (q, i) => ({ f: w.storm ? NY_F.skyRail : NY_F.skyHold, x: P.tight[i], z: i }));
    // 4: single bursts over the roofs, four faces turned up
    for (let i = 0; i < 3; i++) {
      const light = nyBurst(run, ctx, i);
      if (!(await C.wait(1500))) return;
      if (light) nyAll(run, () => ({ light }));
      if (!(await C.wait(1800))) return;
      nyAll(run, () => ({ light: null }));
    }
    // 5: paper comes down; a streamer on the round man's head
    const b = nyBoxOf(run);
    if (b) confettiFall(run, NY_PAPER, { band: { l: b.x, r: b.x + (wide ? WIDE_W : SMALL_W) * 2, top: b.y - 70, bottom: b.y + b.h }, n: 40, ms: 6000 }).catch(() => {});
    if (!(await C.wait(1000))) return;
    nySet(run, round, { streamer: true });
    nyDrift(run, nyPart(run, `[data-who="round"] [data-ny="curl"]`));
    if (!(await C.wait(2600))) return;
    nyPaper(run, true, 4000);
    if (!(await C.wait(1500))) return;
    nyAll(run, (q, i) => ({ f: w.storm ? (i % 2 ? NY_F.railHold : NY_F.skyRail) : i % 2 ? NY_F.lookR : NY_F.hold }));
    await C.wait(3000);
  } finally { on.go = false; }
}
// A last burst; in they go; the round man lifts his glass to the empty sky.
async function after(run, ctx, p, C, leg) {
  if (!leg) return nyRow(run, C, "after");
  const w = run.ny.wear, wide = run.ny.wide, P = nyPlaces(wide), round = 0, n = P.who.length, door = P.tight[n - 1];
  const on = { go: true };
  nyOutside(run, w.storm ? NY_F.railHold : NY_F.hold);
  nySet(run, round, { streamer: true });
  if (w.cold) nyBreathe(run, C, on).catch(() => {});
  try {
    if (!(await C.wait(1000))) return;
    if (!w.storm) {
      nyAll(run, () => ({ f: NY_F.skyHold }));
      const light = nyBurst(run, ctx, 1);
      if (!(await C.wait(1500))) return;
      if (light) nyAll(run, () => ({ light }));
      if (!(await C.wait(1800))) return;
      nyAll(run, () => ({ light: null, f: NY_F.hold }));
    } else if (!(await C.wait(2500))) return;
    if (!(await C.wait(1000))) return;
    // as difficult as they came out: the glasses high, the others make room
    for (let i = n - 1; i > round; i--) {
      if (!(await nyShuffle(run, C, [[i, door]], NY_F.tuck, 1100))) return;
      if (!(await C.wait(500))) return;
      nyVanish(run, i);
      if (!(await C.wait(600))) return;
    }
    if (!(await nyShuffle(run, C, [[round, door]], NY_F.hold, 1600))) return;
    if (!(await C.wait(900))) return;
    // once more
    nySet(run, round, { f: NY_F.raiseUp });
    if (!(await C.wait(3200))) return;
    nySet(run, round, { f: NY_F.hold });
    if (!(await C.wait(700))) return;
    nyVanish(run, round);
    if (!(await C.wait(700))) return;
    nyHouseSet(run, { glass: 1 });
    await C.wait(1200);
  } finally { on.go = false; }
}
// The neighbour sweeps the paper along the card and finds a gold streamer.
async function sweep(run, ctx, p, C, leg) {
  const S = sprites(), d = run.ny.side, paper = run.ny.paper;
  if (paper && !paper.dead) { paper.data.swept.clear(); DECOR.redraw(paper); }
  const y = leg ? leg.y : nyFloor(), x0 = leg ? (d > 0 ? leg.x0 : leg.x1) : d > 0 ? 24 : innerWidth - 24, x1 = leg ? (d > 0 ? leg.x1 : leg.x0) : d > 0 ? innerWidth - 24 : 24;
  const len = Math.abs(x1 - x0);
  const a = nyActor(run, C, "old", d, { sp: nyKey("old", run.ny.wear, d) });
  a.speed = nySpeed(len, 26, 15);
  const xm = x0 + d * len * 0.55;
  const gold = frameEl(S.gold, 0, Math.round(xm + d * 14 - S.gold.w / 2), Math.round(y - S.gold.h + 2), { attrs: "data-ny-gold" });
  if (!leg) gold.dataset.sfFixed = "";
  run.stage.appendChild(gold);
  nyFade(run, gold, 0, 1);
  const sweepTo = async (to) => {
    const from = a.x, steps = Math.max(1, Math.ceil(Math.abs(to - from) / 12));
    for (let k = 1; k <= steps; k++) {
      const nx = from + ((to - from) * k) / steps;
      a.still = OLD_SWEEP + (k % 4);
      if (!(await C.walk(a, leg, nx))) return false;
      C.pose(a, a.still, d);
      if (paper && leg) confettiSweep(paper, leg.c.el, nx - d * 6, nx + d * 16);
    }
    return true;
  };
  try {
    nyIn(C, a, x0, y, d, OLD_SWEEP);
    if (!(await C.wait(700))) return;
    if (!(await sweepTo(xm))) return;
    if (!(await C.hold([[a, OLD_SWEEP + 1, d]], 500))) return;
    if (!(await C.hold([[a, OLD_BEND, d]], 1000))) return;
    gold.remove();
    if (!(await C.hold([[a, OLD_HAVE, d]], 900))) return;
    if (!(await C.hold([[a, OLD_HAVE2, d]], 900))) return;
    if (!(await C.hold([[a, OLD_HAVE, d]], 700))) return;
    if (!(await C.hold([[a, OLD_HANG, d]], 1100))) return;
    C.swap(a, S[`oldGold-${a.key.slice(4)}`]);
    a.el.dataset.nyGold = "";
    if (!(await C.hold([[a, OLD_REST, d]], 1200))) return;
    if (!(await sweepTo(x1))) return;
    if (!(await nyOut(C, a))) return;
    await C.wait(800);
  } finally { if (gold.isConnected) gold.remove(); }
}
// She carries the pizza home; he waits at the door with his bow tie undone.
async function pizza(run, ctx, p, C, leg) {
  const S = sprites(), y = leg ? leg.y : nyFloor(), door = leg ? nyDoorAt(run) : innerWidth * 0.35;
  const xHost = Math.max(leg ? leg.x0 : 30, door), xEnd = xHost + 26;
  const from = leg ? leg.x1 : innerWidth - 30;
  const on = { go: true };
  const her = nyActor(run, C, "bob", -1, { sp: nyKey("box", run.ny.wear, -1) });
  const him = nyActor(run, C, "host", 1, { sp: run.ny.wear.hot ? "host-none" : "host-home" });
  him.el.style.opacity = "0";
  if (run.ny.wear.cold) nyBreathe(run, C, on, [her, him]).catch(() => {});
  try {
    if (!(await C.wait(1000))) return;
    nyIn(C, her, from, y, -1, BOX_STAND);
    her.speed = nySpeed(Math.abs(from - xEnd), 30, 9);
    const steam = (async () => {
      while (on.go && her.el.isConnected) {
        const at = actorAt(her.el);
        if (at && shown(her.el)) { const s = frameEl(S.mark, 0, 0, 0, { attrs: "data-ny-steam" }); run.stage.appendChild(s); run.fx(s, [{ transform: `translate(${Math.round(at.x - 8)}px,${Math.round(at.y - 24)}px)`, opacity: 0.9 }, { transform: `translate(${Math.round(at.x - 12)}px,${Math.round(at.y - 40)}px)`, opacity: 0 }], { duration: 1000, fill: "forwards" }).finished.then(() => s.remove(), () => s.remove()); }
        if (!(await C.wait(650))) return;
      }
    })();
    steam.catch(() => {});
    nyHouseSet(run, { door: 1 });
    him.el.style.opacity = "";
    nyIn(C, him, xHost, y, 1, NY_F.wait);
    if (!(await C.wait(400))) return;
    if (!(await C.walk(her, leg, xEnd))) return;
    if (!(await C.hold([[her, BOX_STAND, -1], [him, NY_F.wait, 1]], 1000))) return;
    if (!(await C.hold([[her, BOX_STAND, -1], [him, NY_F.lift, 1]], 700))) return;
    if (!(await C.hold([[her, BOX_OPEN, -1], [him, NY_F.lift, 1]], 700))) return;
    if (!(await C.hold([[her, BOX_SNIFF, -1], [him, NY_F.sniff, 1]], 2600))) return;
    if (!(await C.hold([[her, BOX_STAND, -1], [him, NY_F.wait, 1]], 800))) return;
    if (!(await nyOut(C, him))) return;
    if (!(await C.walk(her, leg, xHost))) return;
    if (!(await nyOut(C, her))) return;
    nyHouseSet(run, { door: 0 });
    await C.wait(800);
  } finally { on.go = false; }
}
const SCENES = { street, arrive, balcony, midnight, after, sweep, pizza };

// One streamer comes down, swinging, and settles where it belongs.
function nyDrift(run, el) {
  if (!el) return;
  const at = (x, y, a) => `translate(${x}px,${y}px) rotate(${a}deg)`;
  run.fx(el, [{ transform: at(0, -84, -40), opacity: 0 }, { transform: at(7, -62, 28), opacity: 1, offset: 0.2 }, { transform: at(-7, -34, -22), opacity: 1, offset: 0.55 }, { transform: at(4, -10, 12), opacity: 1, offset: 0.85 }, { transform: at(0, 0, 0), opacity: 1 }], { duration: 2600, easing: "linear" });
}
// The paper on the cards (laid at the strike, and at dawn and in the morning).
// fill: the pieces come one by one over that many ms, as the falling ones land.
function nyPaper(run, on, fill = 0) {
  const W = run.ny;
  if (on) {
    W.paper = confettiOn(run, 1, NY_PAPER, { id: "paper" });
    if (fill && W.paper) for (const box of W.paper.boxes.values()) for (const bit of box.el.querySelectorAll("rect")) run.fx(bit, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: Math.random() * fill, fill: "backwards" });
  }
  else if (W.paper && !W.paper.dead) W.paper = confettiOn(run, 0, NY_PAPER, { id: "paper" });
}
// ---- one sequence
async function nyarSe(run, ctx) {
  const W = run.ny || (run.ny = { side: -1 });
  W.side = -W.side;
  if (!(await run.settle(1500))) return;
  W.D = diaryOf(run, "nyDate");
  const p = planOf(ctx, W.D.st), w = nyWear(ctx), was = JSON.stringify(W.wear);
  W.wear = w;
  const house = nyStand(run, w);
  if (house && was && was !== JSON.stringify(w)) DECOR.redraw(house);
  if (house && p.scene === "street") nyAll(run, () => ({ on: false }));
  nyHouseSet(run, { string: -1, glass: p.scene === "midnight" || p.scene === "after" ? 2 : p.day === 0 && evening(ctx) ? 1 : 0, door: 0 });
  nyPaper(run, p.paper);
  if (p.clock) {
    const box = nyBoxOf(run);
    W.clock = clockOn(run, { card: box && house.data.el, zone: "top-left", frame: p.clock });
    if (W.clock) clockHands(run, W.clock, p.clock);
  }
  const blow = { go: w.windy };
  if (w.windy && W.paper) confettiBlow(run, W.paper, 1, blow).catch(() => {});
  try { await nyScene(run, W.side, (C, leg) => SCENES[p.scene](run, ctx, p, C, leg)); }
  finally { blow.go = false; }
  if (!run.dead) W.D.st = { ...W.D.st, n: { ...W.D.st.n, [p.key]: ((W.D.st.n && W.D.st.n[p.key]) || 0) + 1 } };
}

defineSeason({
  id: "nyar-se",
  name: "Nyår",
  aka: ["Nyårsafton", "Nyårsdagen"],
  since: "0.3.7",
  cultures: ["sweden"],
  date: DATE.fixed(12, 31, 1, 1),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: nyarSe,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the neighbour", select: '[data-sf-actor="old"]' },
    decor: { name: "the house", id: "house", min: 1 },
  },
  internals: { ART, NY_PAL, NY_POSES, NY_NAMES, NY_F, NY_WHO, sceneOf, planOf, nyWear, nyPlaces, nyFigure, NY_BOX, NY_OLD, NY_OLD_GOLD, GLASS, STREET_DOOR, sprites },
});
