// vaval-fr: Le carnaval de Martinique (the four fat days: the giant puppet king Vaval carried in on the Sunday, pyjamas before sunrise and the burlesque wedding on the Monday, everyone in red on the Tuesday, black and white behind the king on Ash Wednesday)
//
// Four main days, nothing before or after. Each sequence plays one street:
// the top edge of one card with room for the scene, else the bottom edge.
//   Sunday     up to the morning: drummers and dancers walk in (no king);
//              afternoon and dusk: the king, a giant puppet on a beam on two
//              bearers' shoulders, between dancers and drummers, onlookers
//              on the cards; evening: the band and the dancers.
//   Monday     before sunrise and at dawn: neighbours in pyjamas dance in
//              and wake one more; morning: a few walk home; from the
//              afternoon: a small wedding, the bride a man and the groom a
//              woman.
//   Tuesday    everyone in red: a few up to the morning, then the crowd, on
//              the street and standing on the cards.
//   Wednesday  dawn and morning: mourners in black and white, no king;
//              afternoon and dusk: the king and behind him the mourners;
//              evening and small hours: the street is empty, paper scraps.
// Nothing here burns or glows: no lantern, no lamp, at any hour.
// Weather: umbrellas in free hands in rain; a hurried street without its
// pause in a storm and in exceptional weather; snow on heads and on the
// king; dark glasses or sweat in the heat; breath when freezing; the king
// sways more in the wind.

// ---- art
const VV_PAL = {
  ...PAL, x: "#c68a5e", z: "#8a5a3c", // the skins (with s)
  // clothes: yellow, green, blue, orange, pink, violet, navy
  1: "#ffc928", 2: "#2fa45a", 3: "#2f7fd6", 4: "#f5802a", 5: "#e85a9b", 6: "#8a5bd0", 7: "#2b3558",
  // red and deep red, white, black
  R: "#d9262e", Q: "#9c1b26", W: "#f8f7f2", K: "#222127",
  // pyjama pastels: blue, pink, mint, lemon; the king's ruff
  U: "#8fbcef", I: "#f29dbb", M: "#8fd6a8", E: "#f4da6a", V: "#e2eeff",
  // the king: paper face, its shade, cheeks, coat, coat shade, gold, gold shade
  F: "#ffcf52", f: "#e8a92e", P: "#f0625a", C: "#3655b8", c: "#263d8a", G: "#ffd23a", h: "#c99316",
};
const SKINS = ["s", "x", "z"];

// An adult, 12 × 18, facing right, drawn with capitals: H hair, J shirt,
// T trousers or skirt, S shoes; s skin.
const UPPER = ["....HHHH....", "...HHHHHH...", "...HsssssH..", "...Hsksks...", "....sssss...", ".....sss....",
  "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ..."];
const LEGS = {
  a: ["...TTTTTT...", "...TT..TT...", "..TT....TT..", "..TT....TT..", ".TT......TT.", ".SS......SSS"],
  b: ["...TTTTTT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "...SS..SSS.."],
  left: ["...TTTTTT...", "...TT..TT...", "..TT...TT...", ".TT....TT...", ".TT.....TT..", ".SS.....SSS."],
  right: ["...TTTTTT...", "...TT..TT...", "...TT...TT..", "...TT....TT.", "..TT.....TT.", ".SS......SSS"],
};
const SKIRT = {
  a: ["...TTTTTT...", "..TTTTTTTT..", "..TTTTTTTT..", ".TTTTTTTTTT.", "..ss....ss..", "..SS....SSS."],
  b: ["...TTTTTT...", "..TTTTTTTT..", "..TTTTTTTT..", ".TTTTTTTTTT.", "...ss..ss...", "...SS..SSS.."],
  left: ["...TTTTTT...", "..TTTTTTTT..", ".TTTTTTTTT..", "TTTTTTTTTT..", "..ss...ss...", "..SS...SSS.."],
  right: ["...TTTTTT...", "..TTTTTTTT..", "..TTTTTTTTT.", "..TTTTTTTTTT", "...ss...ss..", "...SS...SSS."],
};
const ARMS = {
  down: {},
  up: { 1: ".s.HHHHHH.s.", 2: "..JHsssssHJ.", 3: "..JHsksks.J.", 4: "..J.sssss.J.", 5: "..J..sss..J.", 6: "..JJJJJJJJJ.", 7: "...JJJJJJ...", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  danceA: { 3: "s..Hsksks...", 4: ".J..sssss...", 5: "..J..sss....", 6: "..JJJJJJJ...", 7: "sJJJJJJJJ...", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  danceB: { 3: "...Hsksks..s", 4: "....sssss.J.", 5: ".....sss.J..", 6: "...JJJJJJJ..", 7: "...JJJJJJJJs", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  drumA: { 7: "..JJJJJJJJJ.", 8: "..JJJJJJJJJs", 9: "..JJJJJJJ...", 10: "..sJJJJJJ..." },
  drumB: { 7: "..JJJJJJJJ..", 8: "..JJJJJJJJJ.", 9: "..JJJJJJJJJs", 10: "..sJJJJJJ..." },
  sleep: { 3: "...Hsssss...", 4: "....ssass..." },
  bow: { 0: "............", 1: "....HHHH....", 2: "...HHHHHH...", 3: "...HHsssss..", 4: "...Hsskssks.", 5: ".....ssss..." },
};
// Frames: 0–3 walk, 4 stand, 5 arms up, 6–7 dance, 8 asleep on his feet,
// 9–10 walking with a drum, 11–12 walking with the head lowered.
const POSES = [["down", "a"], ["down", "b"], ["down", "a"], ["down", "b"], ["down", "b"], ["up", "b"], ["danceA", "left"], ["danceB", "right"],
  ["sleep", "b"], ["drumA", "a"], ["drumB", "b"], ["bow", "a"], ["bow", "b"]];
const WALK = 0, STAND = 4, UP = 5, DANCE_A = 6, DANCE_B = 7, SLEEP = 8, DRUM_A = 9, DRUM_B = 10, BOW_A = 11, BOW_B = 12;
const body = (legs) => POSES.map(([a, l]) => [...fr(UPPER, ARMS[a]), ...legs[l]]);
const TROUSERS = body(LEGS), SKIRTS = body(SKIRT);
// Pyjama stripes: every other column of shirt and trousers takes P.
const stripes = (frames) => frames.map((f) => f.map((r) => [...r].map((ch, x) => ((ch === "J" || ch === "T") && x % 2 ? "P" : ch)).join("")));
// The bride: a white dress, a veil from the head down the back, short hair
// and a small neat beard (he is a man). The groom: a dark suit with a white
// collar and a long tail of hair (she is a woman). Both of one height, as
// everyone.
const veil = (frames) => frames.map((f, i) => {
  const g = f.map((r) => [...r]), bow = i === BOW_A || i === BOW_B;
  if (!bow) {
    const put = (x, y) => { if (g[y][x] === ".") g[y][x] = "g"; }; // (a small letter: tint leaves it)
    for (let x = 3; x <= 8; x++) g[0][x] = "g";
    for (let x = 2; x <= 4; x++) g[1][x] = "g";
    for (let y = 2; y <= 14; y++) for (let x = y < 6 ? 1 : 0; x <= (y > 11 ? 1 : 2); x++) put(x, y);
    for (const x of [5, 6, 7]) if (g[4][x] === "s" || g[4][x] === "a") g[4][x] = "H";
  }
  return g.map((r) => r.join(""));
});
const tail = (frames) => frames.map((f) => {
  const g = f.map((r) => [...r]);
  for (let y = 2; y <= 8; y++) for (const x of y < 5 ? [2, 3] : [1, 2]) if (g[y][x] === "." || g[y][x] === "H") g[y][x] = "H";
  for (const x of [5, 6]) if (g[6][x] === "J") g[6][x] = "W";
  return g.map((r) => r.join(""));
});
const BRIDE = veil(SKIRTS), GROOM = tail(TROUSERS), PYJAMA = stripes(TROUSERS), PYJAMA_S = stripes(SKIRTS);

// Each set's clothes, one per body and skin (trousers s, x, z, skirt s, x, z).
const SETS = {
  bright: [["1", "7"], ["2", "W"], ["3", "W"], ["5", "6"], ["4", "3"], ["1", "2"]],
  pj: [["U", "W"], ["M", "W"], ["E", "W"], ["I", "W"], ["M", "W"], ["U", "W"]], // [the cloth, the stripe]
  red: [["R", "Q"], ["R", "R"], ["R", "Q"], ["R", "R"], ["Q", "R"], ["R", "Q"]],
  mourn: [["W", "K"], ["K", "K"], ["K", "W"], ["W", "K"], ["K", "W"], ["K", "K"]],
};
const HAIR = ["k", "a", "k", "b", "k", "k"];
const clothes = (set, body_, skin) => {
  const i = body_ * 3 + skin, [a, b] = SETS[set][i];
  if (set === "pj") return { H: HAIR[i], J: a, T: a, P: b, S: i % 2 ? "5" : "3" };
  return { H: HAIR[i], J: a, T: b, S: set === "mourn" ? "K" : set === "red" ? "Q" : "k" };
};
const dressed = (frames, map, skin) => tint(frames, { ...map, s: SKINS[skin] }, "s");

// A drum held at the waist (a pale head, a wooden body laced white), and
// the bride's bouquet.
const DRUM = [".llllll.", "llllllll", "abbbbbba", "awbwbwba", "abwbwbwa", "abbbbbba", ".aaaaaa."];
const BOUQUET = [".5.1.", "51R51", "1R515", ".5R5.", "..e..", ".eWe."];

// The king, 32 × 46: a puppet and plainly one. A crown, a round head of
// painted paper far too big for him, rosy cheeks, a wide coat, stiff arms
// held out on two rods.
function king() {
  const g = grid(32, 46), [P, H, V] = pen(g);
  // the crown: five points on a band, a jewel in it
  for (const [x, top] of [[9, 2], [12, 1], [15, 0], [18, 1], [21, 2]]) { V(x, top, 6, "G"); V(x + 1, top, 6, "G"); if (top < 4) H(x - 1, x + 2, 5, "G"); }
  H(9, 22, 6, "G"); H(9, 22, 7, "h"); P(15, 6, "P"); P(16, 6, "P");
  // the round head
  for (let y = 8; y <= 25; y++) for (let x = 6; x <= 25; x++) {
    const dx = (x - 15.5) / 9.9, dy = (y - 16.5) / 8.9, d = dx * dx + dy * dy;
    if (d <= 1) P(x, y, d > 0.74 && dy > 0.1 ? "f" : "F");
  }
  for (const ex of [10, 18]) { H(ex, ex + 3, 13, "n"); H(ex, ex + 3, 14, "n"); H(ex, ex + 3, 15, "n"); H(ex + 1, ex + 2, 14, "k"); H(ex + 1, ex + 2, 15, "k"); H(ex, ex + 3, 11, "a"); }
  H(8, 10, 18, "P"); H(8, 10, 19, "P"); H(21, 23, 18, "P"); H(21, 23, 19, "P");
  H(15, 16, 17, "f"); H(15, 16, 18, "f");
  P(11, 20, "a"); P(20, 20, "a"); H(12, 19, 21, "a"); H(13, 18, 22, "n");
  // the ruff
  for (let x = 9; x <= 22; x++) { P(x, 25, x % 2 ? "W" : "V"); P(x, 26, "W"); }
  // the arms, held out, and their rods
  for (let k = 0; k <= 7; k++) { const y = 28 + Math.round(k * 0.8); for (const x of [9 - k, 22 + k]) { V(x, y, y + 3, "C"); } }
  for (const x of [1, 28]) { H(x, x + 2, 33, "G"); H(x, x + 2, 34, "F"); H(x, x + 2, 35, "F"); H(x, x + 2, 36, "F"); }
  V(2, 37, 45, "a"); V(29, 37, 45, "a");
  // the wide coat
  for (let y = 27; y <= 45; y++) {
    const half = Math.round(6 + ((y - 27) * 5) / 18), x0 = 16 - half, x1 = 15 + half;
    H(x0, x1, y, "C"); P(x0, y, "G"); P(x1, y, "G"); P(x0 + 1, y, "c"); P(x1 - 1, y, "c");
    if (y >= 43) H(x0, x1, y, y === 43 ? "h" : "G");
  }
  V(15, 27, 42, "G"); V(16, 27, 42, "h");
  for (const y of [30, 34, 38]) { H(13, 14, y, "G"); H(17, 18, y, "G"); }
  return g.map((r) => r.join(""));
}
const KING = [king()];
// Two bearers with the beam on their shoulders, 50 × 18, two steps.
const BEAM_ROW = 6;
function bearers(set, step) {
  const g = grid(50, 18);
  [[0, 1], [38, 2]].forEach(([x, skin], i) => {
    const f = dressed(TROUSERS, clothes(set, 0, skin), skin)[(step + i) % 2];
    f.forEach((r, y) => [...r].forEach((ch, c) => ch !== "." && px(g, x + c, y, ch)));
  });
  hl(g, 3, 46, BEAM_ROW, "b"); hl(g, 3, 46, BEAM_ROW + 1, "a");
  // the hand of each that holds the beam
  for (const [x, skin] of [[9, 1], [39, 2]]) { px(g, x, BEAM_ROW, SKINS[skin]); px(g, x, BEAM_ROW - 1, SKINS[skin]); }
  return g.map((r) => r.join(""));
}
const FLOATS = { bright: [0, 1].map((s) => bearers("bright", s)), mourn: [0, 1].map((s) => bearers("mourn", s)) };
// The king pinned on his bearers' box (screen px, both at scale 2).
const KING_AT = Object.freeze({ x: (50 - 32), y: -(45 - (BEAM_ROW + 1)) * 2 });
// Black and white paper streamers and scraps left lying on a card top.
const SCRAPS = [
  ["....................", "..WWW...............", ".WKKKW.......WW.....", "WK...KW..WW.WKKWW...", "K.....KWWKKWK..KKW..", "..WW...KK..KK..WWKWW"],
  ["....................", "..........WWW.......", "....WW...WKKKW......", "...WKKW.WK...KW..WW.", ".WWK..KWK.....KWWKK.", "WKK.WW.KK..WW..KK..."],
];
const A = (frames, o = {}) => ({ frames, pal: VV_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const ART = {
  king: A(KING), kingSnow: strip(snowTop(KING, { maxRow: 34 })), floatBright: A(FLOATS.bright), floatMourn: A(FLOATS.mourn),
  floatSnow: strip(snowTop(FLOATS.bright, { rel: true })), drum: A([DRUM]), bouquet: A([BOUQUET]), scraps: strip(SCRAPS), umbrella: A([UMBRELLA]),
};
for (const [name, frames] of Object.entries({ adult: TROUSERS, skirt: SKIRTS, bride: BRIDE, groom: GROOM })) {
  ART[`${name}Snow`] = strip(snowTop(frames, { rel: true }));
  ART[`${name}Shades`] = strip(shadesOn(frames, shadesAt([SLEEP])));
}
for (const set of Object.keys(SETS)) for (let b = 0; b < 2; b++) SKINS.forEach((s, i) => {
  const frames = set === "pj" ? (b ? PYJAMA_S : PYJAMA) : b ? SKIRTS : TROUSERS;
  ART[`${set}${b}${i}`] = A(dressed(frames, clothes(set, b, i), i));
});
SKINS.forEach((s, i) => {
  ART[`bride${i}`] = A(dressed(BRIDE, { H: "k", J: "W", T: "W", S: "W" }, i));
  ART[`groom${i}`] = A(dressed(GROOM, { H: i ? "k" : "a", J: "7", T: "7", S: "k", W: "W" }, i));
});
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene per day (Sunday to Ash Wednesday) and cell (the small hours,
// dawn, morning, afternoon, dusk, the evening). Each cell has its own: no
// scene waits for a phase.
const SCENES = Object.freeze([
  Object.freeze(["gather", "gather", "gather", "king", "king", "vide"]),
  Object.freeze(["pyjamas", "pyjamas", "home", "wedding", "wedding", "wedding"]),
  Object.freeze(["early", "early", "early", "red", "red", "red"]),
  Object.freeze(["street", "mourners", "mourners", "farewell", "farewell", "street"]),
]);
const dayOf = (ctx) => Math.max(0, Math.min(3, (ctx && ctx.dayIndex) | 0));
function plan(ctx) {
  const day = dayOf(ctx), c = cell(ctx), scene = SCENES[day][c], f = ctx.family, wild = WILD(f);
  return {
    day, cell: c, scene, set: ["bright", scene === "wedding" ? "bright" : "pj", "red", "mourn"][day],
    king: scene === "king" || scene === "farewell",
    stop: !wild, hurry: wild, wind: windOf(ctx), slow: scene === "home" || scene === "mourners" || (scene === "farewell" && ctx.phase === "dusk"),
  };
}
const sceneOf = (ctx) => plan(ctx).scene;
// Who is in the street, front first, and how many stand on the other cards.
// Kinds: "dancer", "drummer", "vaval", "bride", "groom", "mourner",
// "neighbour"; sleeper: one asleep on his feet, ahead of them.
function castOf(p, phone) {
  const n = (wide, narrow) => (phone ? narrow : wide), some = (k, c) => Array(c).fill(k);
  const table = {
    gather: { street: ["drummer", "drummer", ...some("dancer", n(2, 1))] },
    king: { street: ["dancer", "dancer", "vaval", "drummer", "drummer", ...some("dancer", n(2, 0))], crowd: n(4, 2) },
    vide: { street: ["drummer", "drummer", ...some("dancer", n(4, 3))] },
    pyjamas: { street: [...some("neighbour", 2), "drummer", ...some("neighbour", n(3, 1))], sleeper: true },
    home: { street: some("neighbour", n(3, 2)) },
    wedding: { street: ["drummer", "bride", "groom", ...some("dancer", n(3, 2))] },
    early: { street: ["drummer", ...some("dancer", n(2, 1))], crowd: n(2, 1) },
    red: { street: ["drummer", "dancer", "drummer", ...some("dancer", n(4, 2))], crowd: n(10, 5) },
    mourners: { street: some("mourner", n(3, 2)) },
    farewell: { street: ["vaval", ...some("mourner", n(6, 4))] },
    street: { street: [], scraps: n(6, 4) },
  };
  return { crowd: 0, sleeper: false, scraps: 0, ...table[p.scene] };
}
// Each member's distance behind the front one (px), by its width.
const WIDTH = { vaval: 104, dancer: 28, neighbour: 28, mourner: 26, drummer: 32, bride: 30, groom: 28 };
function spacing(kinds) {
  let back = 0;
  return kinds.map((k, i) => {
    if (!i) return 0;
    // the couple walk close, a little apart from the others
    const prev = kinds[i - 1], couple = (k === "groom") && prev === "bride", near = k === "bride" || prev === "groom";
    return (back += couple ? 22 : Math.round((WIDTH[prev] + WIDTH[k]) / 2) + (near ? 14 : 0));
  });
}
// The members that fit a street `len` px long (the king is never left out).
function fitting(kinds, len) {
  const out = kinds.slice();
  while (out.length > 1 && spacing(out)[out.length - 1] > len - 30) {
    const i = out.map((k) => k !== "vaval" && k !== "bride" && k !== "groom").lastIndexOf(true);
    if (i < 0) break;
    out.splice(i, 1);
  }
  return out;
}
// The most a standing onlooker may cover (quietX's cost: px² of ink).
const QUIET = 260;
// What the street needs above its card (px): the king, or a figure with an umbrella.
const KING_UP = 126, PEOPLE_UP = 58;

// ---- the street
function streetCard(run, p) {
  const up = p.king ? KING_UP : PEOPLE_UP, w = p.king ? 220 : 200;
  const list = DECOR.forPass(run.owner).filter((c) => c.room >= (p.king ? KING_UP : 64) && c.width >= w && c.top > 0 && c.top < innerHeight - 8);
  const cost = (c) => inkCost(c, c.l, c.r - c.l, up) / (c.r - c.l);
  return blankFirst(list.sort((a, b) => cost(a) - cost(b) || b.width - a.width), { w, up })[0] || null;
}

// ---- the people
// The king's float and the two layers of onlookers, as the checks find them.
const KING_ACTOR = { name: "vaval" };
const CROWDS = [{ id: "vv-crowd" }, { id: "vv-crowd-2" }];
// One member: { kind, a }. n: its place (which body and skin it wears).
function member(X, C, kind, n) {
  const { run, S, P, look } = X;
  if (kind === "vaval") {
    const mourn = P.scene === "farewell";
    const a = C.actor(mourn ? S.floatMourn : S.floatBright, KING_ACTOR.name, {
      n: 2, cycle: 700,
      dress: (el) => {
        LOOKS.dress(run, el, look, { strips: { snow: S.floatSnow }, sweat: false });
        const box = wearFrame(el, S.king, KING_AT.x, KING_AT.y, "king");
        if (look.acc === "snow") box.insertAdjacentHTML("beforeend", imgHtml(S.kingSnow, 0, 0));
        // the puppet sways on his beam (turned through the run: its reach declared)
        const w = WIND_SWAY[P.wind], deg = Math.max(1.5, w.deg * 0.5);
        box.style.transformOrigin = "50% 100%";
        run.fx(box, [{ transform: `rotate(${-deg}deg)` }, { transform: `rotate(${deg}deg)` }],
          { duration: Math.max(800, w.ms), iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
      },
    });
    a.el.dataset.dress = mourn ? "mourn" : "bright";
    return { kind, a };
  }
  // (the bride in the middle skin, so that the short beard shows)
  const skin = kind === "bride" ? 1 : (n + X.shift) % 3, b = kind === "drummer" ? 0 : n % 2;
  const set = kind === "neighbour" || kind === "sleeper" ? "pj" : kind === "bride" || kind === "groom" ? kind : P.set;
  const sp = S[set === "bride" || set === "groom" ? `${set}${skin}` : `${set}${b}${skin}`];
  const cut = set === "bride" || set === "groom" ? set : b ? "skirt" : "adult";
  const a = C.actor(sp, kind, {
    dress: (el) => {
      const umbrella = kind === "drummer" || kind === "bride" || kind === "groom" ? null : [2, -14]; // full hands: none
      LOOKS.dress(run, el, look, { umbrella, strips: { snow: S[`${cut}Snow`], shades: S[`${cut}Shades`] }, mouth: [4, 10] });
      if (kind === "drummer") wearFrame(el, S.drum, 12, 18, "drum");
      if (kind === "bride") wearFrame(el, S.bouquet, 16, 16, "bouquet"); // in the front hand
    },
  });
  a.el.dataset.dress = set;
  a.carry = kind === "drummer" ? DRUM_A : kind === "mourner" ? BOW_A : kind === "dancer" || (kind === "neighbour" && P.scene === "pyjamas") ? DANCE_A : null;
  if (a.carry == null) delete a.carry;
  return { kind, a };
}
// At the pause: what each does.
const PAUSE = { drummer: [DRUM_A, DRUM_B], dancer: [DANCE_A, DANCE_B], neighbour: [DANCE_A, DANCE_B], bride: [UP, STAND], groom: [DANCE_A, DANCE_B], mourner: BOW_B, vaval: 0 };

// One street's procession: each enters at one end (fading in), walks to its
// place, waits for the others, pauses with them, walks on and fades out at
// the other end.
async function procession(X, card) {
  const { run, ctx, P, side, phone } = X, K = castOf(P, phone);
  const L = card ? cardLeg(card, side, 8) : edgeLeg(side, 60), d = legDir(L), len = Math.abs(L.x1 - L.x0);
  const kinds = fitting(K.street, card ? len : innerWidth * 0.8), back = spacing(kinds);
  const speed = (card ? (P.slow ? 24 : 34) : P.slow ? 55 : 85) * (P.hurry ? LOOKS.HURRY : 1);
  const span = back[back.length - 1] || 0;
  // where the front one pauses: everyone on the street behind it
  const room = K.sleeper ? 40 : 0;
  let front = L.x0 + d * Math.min(len - 24 - room, card ? Math.max(span + 30, len * 0.75) : len / 2 + span / 2);
  return castPass(run, { side, legs: card ? [L] : null, speed, cycle: 520 }, async (C) => {
    const M = kinds.map((k, i) => ({ ...member(X, C, k, i), back: back[i] }));
    const clamp = (m, x) => (card ? Math.min(card.r - m.a.w / 2 - 2, Math.max(card.l + m.a.w / 2 + 2, x)) : x);
    M.forEach((m) => { m.x0 = clamp(m, L.x0); C.place(m.a, m.x0, L.y, d); C.pose(m.a, m.kind === "vaval" ? 0 : STAND, d); m.a.el.style.opacity = "0"; });
    const fade = (a, o0, o1, ms = 500) => C.move(a.el, [{ opacity: o0 }, { opacity: o1 }], ms);
    let sleeper = null;
    if (K.sleeper) {
      sleeper = member(X, C, "sleeper", 4);
      C.place(sleeper.a, clamp(sleeper, front + d * 36), L.y, -d);
      C.pose(sleeper.a, SLEEP, -d);
      sleeper.a.el.style.opacity = "0";
      if (!(await fade(sleeper.a, 0, 1))) return false;
      sleeper.a.el.style.opacity = "1";
    }
    let arrived = 0, go = !P.stop;
    const march = async (m) => {
      // each sets out when the front one is its distance ahead (a wide float
      // starts further in from the card's end than a person does)
      if (!(await C.wait((Math.max(0, m.back + (m.x0 - M[0].x0) * d) / speed) * 1000))) return false;
      if (!(await fade(m.a, 0, 1))) return false;
      m.a.el.style.opacity = "1";
      if (P.stop) {
        const x = clamp(m, front - d * m.back);
        if ((x - m.a.x) * d > 1 && !(await C.walk(m.a, L, x))) return false;
        const act = PAUSE[m.kind];
        C.pose(m.a, m.kind === "vaval" ? 0 : STAND, d);
        arrived++;
        while (!go) {
          if (m.kind === "drummer") C.pose(m.a, DRUM_A, d);
          if (!(await C.wait(200))) return false;
        }
        if (arrived && Array.isArray(act)) C.cycle(m.a, act[0], 2, 600, d);
        else C.pose(m.a, act, d);
        if (!(await C.wait(P.king || P.scene === "wedding" ? 3600 : 2600))) return false;
      }
      if (!(await C.walk(m.a, L, clamp(m, L.x1)))) return false;
      C.pose(m.a, m.kind === "vaval" ? 0 : STAND, d);
      return fade(m.a, 1, 0, 600);
    };
    const all = Promise.all(M.map(march));
    const lead = (async () => {
      if (!P.stop) return true;
      for (let t = 0; t < 60000 && arrived < M.length; t += 200) if (!(await C.wait(200))) return false;
      if (sleeper) { // the sleeper wakes, stretches and dances along
        C.pose(sleeper.a, UP, -d);
        if (!(await C.wait(1100))) return false;
        sleeper.a.carry = DANCE_A;
        C.cycle(sleeper.a, DANCE_A, 2, 500, -d);
      }
      go = true;
      if (!sleeper) return true;
      if (!(await C.wait(2600))) return false;
      C.pose(sleeper.a, STAND, d);
      if (!(await C.walk(sleeper.a, L, clamp(sleeper, L.x1)))) return false;
      C.pose(sleeper.a, STAND, d);
      return fade(sleeper.a, 1, 0, 600);
    })();
    await Promise.all([all, lead]);
  });
}

// ---- what stands on the cards: onlookers and paper scraps, kept from one
// sequence to the next and faded out when the scene no longer has them
function onlookers(X, street) {
  const { run, P, W, phone } = X, K = castOf(P, phone);
  const key = K.crowd && street ? P.scene : "";
  if (W.crowd && (W.crowd.some((d) => d.dead) || W.crowdKey !== key || W.crowd.some((d) => d.data.spots.some((s) => s.el === street.el)))) {
    for (const d of W.crowd) if (!d.dead) DECOR.retire(d);
    W.crowd = null;
  }
  if (W.crowd || !key) return;
  // the cards with a blank place above them for one figure; where they are too
  // few for a crowd, the least covered ones make it up
  const over = (c) => quietX(c, c.r - 40, 30, 42, c.l + 4, c.r - 34).cost;
  const all = blankFirst(byTop(DECOR.forPass(run.owner), (c) => c.el !== street.el && c.width >= 110 && c.top < innerHeight - 8).sort((a, b) => over(a) - over(b)), { w: 30, up: 42 });
  const quiet = all.filter((c) => over(c) <= QUIET), cards = quiet.length >= 3 ? quiet : all.slice(0, 3);
  // one decoration stands one figure a card: a crowd larger than the cards
  // takes a second one, at the cards' other end
  const lists = [];
  let n = 0;
  for (const frac of [0.82, 0.3]) {
    const list = [];
    for (const c of cards) {
      if (n >= K.crowd || (lists.length && c.width < 180)) continue;
      list.push({ el: c.el, frac, flip: n % 3 === 2, frame: n % 3 === 1 ? UP : STAND, b: n % 2, skin: (n + X.shift) % 3 });
      n++;
    }
    if (list.length) lists.push(list);
  }
  if (!lists.length) return;
  W.crowdKey = key;
  W.crowd = lists.map((list, i) => crowdSpots(X, CROWDS[i].id, list));
}
function crowdSpots(X, id, list) {
  const { run, S, P, look } = X, set = P.set;
  const d = cardSpots(run, id, list, {
    h: 56,
    sprite: (box) => { const s = box.data.spots.find((q) => q.el === box.card.el) || list[0]; return S[`${set}${s.b}${s.skin}`]; },
    drawn: (box, s) => {
      const pic = box.el.querySelector("[data-spot]"), win = pic.firstElementChild, cut = s.b ? "skirt" : "adult";
      const acc = look.acc === "snow" ? S[`${cut}Snow`] : look.acc === "shades" ? S[`${cut}Shades`] : null;
      pic.dataset.dress = set;
      if (acc) win.insertAdjacentHTML("beforeend", imgHtml(acc, 0, 0, { style: `transform:translateX(${-s.frame * acc.w}px)` }));
      if (look.acc === "umbrella") box.el.insertAdjacentHTML("beforeend", frameHtml(S.umbrella, 0, s.x0 - box.x + 2, s.y0 - box.y - 14, { attrs: "data-umbrella" }));
      s.pic = pic;
    },
  });
  const hop = () => { // now and then one of them hops
    if (d.dead || run.dead) return;
    const s = d.data.spots[Math.floor(Math.random() * d.data.spots.length)];
    if (s && s.pic && s.pic.isConnected) run.fx(s.pic, [{ translate: "0 0" }, { translate: "0 -5px" }, { translate: "0 0" }], { duration: 420, iterations: 2 });
    run.later(900, hop);
  };
  run.later(900, hop);
  return d;
}
function scraps(X) {
  const { run, S, W, P, phone } = X, K = castOf(P, phone);
  if (W.paper && (W.paper.dead || !K.scraps)) { if (!W.paper.dead) DECOR.retire(W.paper); W.paper = null; }
  if (W.paper || !K.scraps) return !!W.paper;
  const cards = blankFirst(byTop(DECOR.forDecor(run.owner), (c) => c.width >= 90 && c.top < innerHeight - 8), { w: 44, up: 12 }).slice(0, K.scraps);
  if (!cards.length) return false;
  const list = cards.map((c, i) => ({ el: c.el, frac: 0.2 + ((i * 0.31) % 0.65), frame: i % 2 }));
  W.paper = cardSpots(run, "vv-scraps", list, { h: 16, sprite: () => S.scraps });
  return true;
}
// No card to lay them on: the scraps lie along the bottom of the screen.
function scrapsBelow(X) {
  const { run, S, W } = X;
  if (W.low && W.low.every((e) => e.isConnected)) return;
  W.low = [0.3, 0.64].map((f, i) => {
    const el = frameEl(S.scraps, i, Math.round(innerWidth * f), innerHeight - S.scraps.h - 2, { attrs: 'data-sf-fixed="1" data-scraps' });
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, fill: "both" });
    return el;
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), W = run.vv || (run.vv = { step: 0 });
  const side = W.step++ % 2 ? -1 : 1, P = plan(ctx), phone = innerWidth < 600;
  const X = { run, S, ctx, P, W, side, phone, look: LOOKS.of(ctx), shift: W.step % 3 };
  if (!(await run.settle(1500))) return;
  if (P.scene === "street") { // nobody: only what the walk left behind
    onlookers(X, null);
    if (!scraps(X)) scrapsBelow(X);
    await run.sleep(9000);
    return;
  }
  scraps(X);
  if (W.low) { W.low.forEach((e) => e.remove()); W.low = null; }
  const card = streetCard(run, P);
  onlookers(X, card);
  await procession(X, card);
  await run.sleep(900 + Math.random() * 600);
}

defineSeason({
  id: "vaval-fr",
  name: "Le carnaval de Martinique",
  aka: ["Martinique Carnival"],
  since: "0.3.4",
  cultures: ["france"],
  region: "Martinique",
  date: DATE.westernEaster(-49, 4), // Dimanche gras to Ash Wednesday
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "Vaval", select: '[data-sf-actor="vaval"]' },
    decor: { name: "the onlookers", id: "vv-crowd", min: 1 },
  },
  internals: {
    ART, VV_PAL, SCENES, SETS, SKINS, TROUSERS, SKIRTS, BRIDE, GROOM, PYJAMA, KING, FLOATS, KING_AT, BEAM_ROW, BOUQUET, DRUM, SCRAPS, WIDTH, KING_UP, PEOPLE_UP,
    WALK, STAND, UP, DANCE_A, DANCE_B, SLEEP, DRUM_A, DRUM_B, BOW_A, BOW_B,
    sprites, plan, sceneOf, castOf, spacing, fitting, clothes,
  },
});
