// kurhikuaeri-kuinchekua-mx: Kurhíkuaeri K'uínchekua, the P'urhépecha New Year, 1 February: the walk with its pine sticks by night, and the New Fire steady in the square
//
// The dress is kept to what two photo essays show: white blouses with bright
// hand embroidery, ribboned braids with flowers, capes of palm leaf, large
// straw hats, an elder's plain staff with ribbons. No flag, no carved stone,
// no emblem. The New Fire is never shown being lit and nobody stands within
// two body widths of it. No umbrellas.

// ---- colours
const KK_PAL = {
  ...PAL,
  s: "#a86f4a", q: "#8a5536", m: "#5c2f22", h: "#221a18", g: "#b9b6b4",
  W: "#f6f3ea", w: "#d8d3c6", P: "#d6336c", G: "#2f9e6e", Y: "#f2b51d", B: "#2f6fc4",
  D: "#33324a", S: "#57453f", x: "#6d5a52",
  C: "#ddcc8c", c: "#a8945a", T: "#e9d292", t: "#a98f52",
  J: "#7a4a3a", j: "#5c362c", M: "#3f6b78", N: "#2b2d3a",
  a: "#2c2019", E: "#c9963f", e: "#8a5a2b", f: "#ff9a1f", F: "#ffe27a", r: "#e8541c",
  z: "#6f6a74", v: "#aab6c6", n: "#ffffff", l: "#c8c3bb", L: "#928d86", R: "#e3bd7d",
  y: "#f0c53a", u: "#c79a2b", b: "#6b4526", i: "#3c4a63",
};

// ---- the people: one grid for all, feet on the last row, facing right
const GW = 28, GH = 36;
const POSES = ["w0", "w1", "st", "low", "reach", "give", "none", "bow", "up", "clasp", "sit", "sing", "wrap", "take", "s0", "s1", "play", "lift", "tread", "short", "new", "half", "drop", "turned"];
const POSE = Object.fromEntries(POSES.map((p, i) => [p, i]));
const KINDS = {
  cop: { dress: "woman", hold: "burner" },
  gran: { dress: "woman", old: true },
  // the second is shorter, her shawl crossed before her; the third wears a dark blue one round both shoulders
  gran2: { dress: "woman", old: true, short: 2, shawl: "cross" },
  gran3: { dress: "woman", old: true, shawl: "round" },
  granB: { dress: "woman", old: true, shawl: "round", basket: true },
  granE: { dress: "woman", old: true, shawl: "round", basket: true, empty: true },
  granT: { dress: "woman", old: true, job: "tie" },
  elder: { dress: "cape", hold: "staff", old: true },
  carrier: { dress: "cape", torch: true },
  man: { dress: "cape" },
  father: { dress: "cape", boy: true },
  woman: { dress: "woman", blanket: true },
  torts: { dress: "woman", blanket: true, job: "tort" },
  sweeper: { dress: "woman", job: "sweep" },
  girl: { dress: "woman", blanket: true, size: "girl" },
  boy: { dress: "cape", size: "boy" },
  townW: { dress: "town", coat: "M", woman: true },
  townM: { dress: "town", coat: "J" },
  chopper: { dress: "town", coat: "J", job: "chop" },
  splitter: { dress: "town", coat: "M", job: "split" },
  trumpet: { dress: "band", horn: "trumpet" },
  clarinet: { dress: "band", horn: "clarinet" },
  tuba: { dress: "band", horn: "tuba" },
};
const GRANS = ["gran", "gran2", "gran3"];
const isGran = (who) => who.startsWith("gran");
const hatted = (K) => K.dress === "cape" || (K.dress === "town" && !K.woman);
const HEIGHTS = { adult: 24, girl: 19, boy: 16 };
// un…: the stick not lit; bare…: no stick in the hand; …L, …R: the flame leans that way on the sheet
const VARIANTS = ["dry", "un", "rain", "unrain", "snow", "unsnow", "hot", "windL", "windR", "bare", "barerain", "baresnow", "barehot", "unhot", "snowL", "snowR", "hotL", "hotR"];

// A flame on the stick's tip (x, y): small and steady, a thread of dark smoke.
function flame(P, x, y, lean, big) {
  P(x, y, "r"); P(x + 1, y, "f"); P(x - 1, y - 0, "r");
  P(x, y - 1, "f"); P(x + lean, y - 1, "F"); P(x - 1 + lean, y - 1, "f"); P(x + 1 + lean, y - 1, "f");
  P(x + lean, y - 2, "F"); P(x + lean + (lean || 0), y - 3, "f");
  if (big) { P(x - 2, y, "r"); P(x + 2, y, "r"); P(x - 1 + lean, y - 2, "f"); P(x + 1 + lean, y - 2, "f"); P(x - 2 + lean, y - 1, "f"); P(x + 2 + lean, y - 1, "f"); P(x + 2 * lean, y - 4, "F"); P(x + lean, y - 3, "F"); }
  const sy = y - (big ? 6 : 5);
  P(x + 2 * lean, sy, "z"); P(x + 1 + 3 * lean, sy - 1, "z");
}
// A head at the top row fy of the face, dx px to the side of its usual place.
function head(g, K, o, fy, dx, how) {
  const [P, H, V] = pen(g), kid = K.size === "girl" || K.size === "boy", fh = kid ? 4 : 5;
  const x0 = (kid ? 11 : 11) + dx, x1 = x0 + (kid ? 4 : 5), hair = K.old ? "g" : "h";
  const woman = K.dress === "woman" || K.woman;
  for (let y = fy; y < fy + fh; y++) H(x0, x1, y, "s");
  H(x0, x1, fy - 1, hair); H(x0 - 1, x0 - 1 + (kid ? 2 : 3), fy - 2, hair);
  for (let y = fy; y < fy + fh - 1; y++) H(x0 - 1, x0 + (y < fy + 2 ? 0 : -1), y, hair);
  const eye = how === "up" ? fy : how === "down" ? fy + 2 : fy + 1, ex = how === "up" ? x0 + 1 : x0 + 2;
  P(ex, eye, "k"); P(ex + 2, eye, "k");
  const my = how === "up" ? fy + 2 : fy + fh - 2;
  if (how === "sing") { P(ex + 1, my, "m"); P(ex + 1, my + 1, "m"); } else if (how !== "down" || !kid) P(ex + 1, how === "down" ? my + 1 : my, "m");
  // tipped back: the chin up and its underside shown
  if (how === "up") { H(x0 + 2, x1, fy + fh - 1, "q"); P(x1 + 1, fy + fh - 2, "s"); }
  if (woman) {
    // two braids tied with ribbons, flowers in the hair
    const bx = x0 - 2, len = kid ? 7 : 10;
    for (let i = 0; i < len; i++) { P(bx - (i > 3 ? 1 : 0), fy + 2 + i, i % 3 === 2 ? (i % 2 ? "P" : "Y") : hair); P(bx + 1 - (i > 3 ? 1 : 0), fy + 2 + i, i % 3 === 2 ? (i % 2 ? "P" : "Y") : hair); }
    P(bx + 2, fy + fh, hair); P(bx + 2, fy + fh + 1, "G"); P(bx + 2, fy + fh + 2, hair); P(bx + 2, fy + fh + 3, "P");
    P(x0, fy - 3, "P"); P(x0 + 1, fy - 2, "Y"); P(x0 + 2, fy - 3, "B"); P(x0 - 1, fy - 2, "P"); P(x0 + 3, fy - 2, "P");
    if (o.rain) { for (let x = x0 - 2; x <= x1; x++) P(x, fy - 3, "."); H(x0 - 1, x1, fy - 2, "S"); H(x0 - 2, x0 + 1, fy - 1, "S"); for (let y = fy; y <= fy + fh; y++) H(x0 - 3, x0 - 1, y, "S"); }
  } else if (K.dress === "cape" || K.dress === "town" && !K.woman) {
    // a large straw hat, its brim clear of the eyes
    const brim = how === "up" ? fy - 2 : fy - 1, wide = K.dress === "cape" ? 4 : 2, bx = how === "up" ? -1 : 0;
    H(x0 - wide + bx, x1 + wide - 1 + bx, brim, "T"); H(x0 - wide + 1 + bx, x1 + wide - 2 + bx, brim - 1, "t");
    for (let y = brim - 3; y <= brim - 2; y++) H(x0 + bx, x1 - 1 + bx, y, "T");
    H(x0 + 1 + bx, x1 - 2 + bx, brim - 4, "T");
    if (o.snow) H(x0 + 1 + bx, x1 - 2 + bx, brim - 4, "n"), H(x0 - wide + bx, x0 - wide + 1 + bx, brim - 1, "n"), H(x1 + wide - 2 + bx, x1 + wide - 1 + bx, brim - 1, "n");
  } else if (K.dress === "band") {
    const tip = K.horn === "tuba" ? 1 : 0;
    // a small straw hat with a dark band; the tuba player's is tipped back
    H(x0 - 2 - tip, x1 + 1 - tip * 2, fy - 1 - tip, "T"); H(x0 - tip, x1 - 1 - tip * 2, fy - 2 - tip, "N");
    for (let y = fy - 4; y <= fy - 3; y++) H(x0 - tip, x1 - 1 - tip * 2, y - tip, "t");
  }
}
// One figure in one pose. o: { lit, rain, snow, hot, lean, armless (for the tests: the body without its arms) }
function person(kind, pose, o) {
  const K = KINDS[kind], g = grid(GW, GH), [P, H, V] = pen(g);
  const kid = !!K.size, short = K.short || 0, tall = HEIGHTS[K.size || "adult"] - short;
  const sit = pose === "sit" || (pose === "sing" && !K.horn);
  const drop = sit ? (kid ? 3 : 6) : 0;
  const bow = pose === "bow";
  const fy = GH - tall + 3 + drop, fh = kid ? 4 : 5, neck = fy + fh;
  const bx0 = kid ? 11 : 10, bx1 = kid ? 16 : 17, hem = neck + (kid ? 6 : 8);
  const cape = K.dress === "cape", woman = K.dress === "woman" || K.woman;
  const body = cape ? "W" : woman && K.dress === "woman" ? "W" : K.dress === "band" ? "N" : K.coat;
  const sleeve = cape ? "W" : body;
  const lean = bow ? 2 : 0, nod = !bow ? 0 : hatted(K) || o.rest ? 1 : 2; // under a wide hat the bow is smaller: the brim stays clear of the flame
  // legs
  const legTop = hem + 1;
  if (sit) {
    for (let y = hem - 1; y <= GH - 2; y++) H(bx0, bx1 + 1, y, woman ? "D" : cape ? "w" : "D");
    H(bx1, bx1 + 5, GH - 2, woman ? "D" : cape ? "w" : "D"); H(bx1 + 5, bx1 + 6, GH - 1, "a"); H(bx0, bx1 + 4, GH - 1, woman ? "D" : cape ? "w" : "D");
  } else {
    const step = pose === "w0" ? 2 : pose === "w1" ? -1 : 0;
    const tread = pose === "tread";
    if (woman && K.dress === "woman") {
      for (let y = neck + 7 - (kid ? 2 : 0); y <= GH - 3; y++) { const s = Math.min(2, Math.floor((y - neck - 5) / 4)); H(bx0 - s, bx1 + s, y, y === GH - 5 ? "x" : "D"); }
      H(bx0 + 1 - step, bx0 + 2 - step, GH - 2, "s"); H(bx0 + 1 - step, bx0 + 3 - step, GH - 1, "a");
      if (!tread) { H(bx1 - 2 + step, bx1 - 1 + step, GH - 2, "s"); H(bx1 - 2 + step, bx1 + step, GH - 1, "a"); }
      if (tread) H(bx1 - 1, bx1 + 3, GH - 4, "s"), H(bx1 + 2, bx1 + 5, GH - 3, "s"), H(bx1 + 4, bx1 + 8, GH - 2, "a");
    } else {
      [[bx0 + 1, -step], [bx1 - 2, step]].forEach(([x, s], k) => {
        for (let y = legTop; y < GH - 1; y++) { const f = y > legTop + 2 ? x + s : x; H(f, f + 1, y, cape ? "W" : "D"); }
        H(x + s, x + s + 2, GH - 1, "a");
      });
    }
  }
  // torso
  for (let y = neck; y <= hem; y++) { const dx = y < neck + 3 ? lean : 0; H(bx0 + dx, bx1 + dx, y, y === neck ? "s" : body); }
  H(bx0 + lean, bx0 + 1 + lean, neck, body); H(bx1 - 1 + lean, bx1 + lean, neck, body);
  if (woman && K.dress === "woman") {
    // the huanengo's band of embroidery at the neck
    for (let x = bx0 + 1; x <= bx1; x++) { P(x + lean, neck + 1, ["P", "G", "Y", "B"][x % 4]); P(x + lean, neck + 2, x % 2 ? "P" : "W"); }
    // the dark plain shawl on the back shoulder
    for (let y = neck + 1; y <= hem - 2; y++) H(bx0 - 1 + lean, bx0 + 1 + lean, y, K.shawl === "round" ? "i" : "S");
    if (K.shawl === "cross") for (let k = 0; k < 7; k++) H(bx1 - 1 - k + lean, bx1 + 1 - k + lean, neck + 1 + k, "S");
    if (K.shawl === "round") for (let y = neck + 3; y <= hem - 1; y++) { H(bx0 - 1, bx0 + 2, y, "i"); H(bx1 - (y < neck + 6 ? 1 : 0), bx1 + 1, y, "i"); }
    if (K.blanket && !o.hot) { for (let y = neck + 3; y <= hem + 1; y++) H(bx0 - 1, bx0 + 3, y, y % 3 === 0 ? "Y" : "J"); }
  }
  if (K.dress === "town") { H(bx0, bx1, neck + 1, K.woman ? "P" : "w"); if (!o.hot) for (let y = neck + 3; y <= hem + 1; y++) H(bx0 - 1, bx0 + 4, y, y % 3 === 0 ? "w" : "S"); }
  if (K.dress === "band") V(bx1 - 2, neck + 1, hem - 2, "W");
  if (cape && !o.hot) {
    // a cape of layered palm leaf from shoulder to knee
    for (let y = neck + 1; y <= (sit ? GH - 3 : GH - 6); y++) {
      const s = Math.min(sit ? 3 : 2, Math.floor((y - neck) / (sit ? 2 : 4))), layer = (y - neck) % 4;
      for (let x = bx0 - 1 - s; x <= bx1 - 2 + s; x++) P(x + (y < neck + 3 ? lean : 0), y, layer === 0 ? "c" : layer === 3 && x % 2 ? "c" : "C");
    }
  } else if (cape && !kid) {
    // in the heat: the cape rolled and tied, lying over the back shoulder
    const x0 = K.boy ? bx0 - 1 : bx0 - 6, x1 = bx0 + (K.boy ? 2 : 1), y = neck - 1;
    H(x0, x1, y, "C"); H(x0 - 1, x1 + 1, y + 1, "C"); H(x0 - 1, x1 + 1, y + 2, "c"); H(x0, x1, y + 3, "c");
    V(x0 + 1, y, y + 3, "b"); V(x1 - 1, y, y + 3, "b"); P(x0 - 1, y + 1, "c"); P(x0 - 1, y + 2, "b");
  }
  if (cape && K.boy) {
      // in the heat the cape is rolled, and the boy stands at his father's side in his shirt
      const cloth = (y) => (o.hot ? "w" : y % 4 ? "C" : "c");
      // the boy inside the cape's edge: his hat and his face show, and his feet
      if (pose === "sit") {
        // asleep against his father, the cape's edge drawn over him
        const y = GH - 11;
        H(bx0 - 8, bx0 - 1, y - 1, "T"); H(bx0 - 7, bx0 - 2, y - 2, "J"); H(bx0 - 6, bx0 - 3, y - 3, "T");
        for (let yy = y; yy < y + 4; yy++) H(bx0 - 7, bx0 - 3, yy, "s");
        H(bx0 - 6, bx0 - 5, y + 1, "q"); H(bx0 - 4, bx0 - 3, y + 1, "q"); P(bx0 - 4, y + 3, "m");
        for (let yy = y + 4; yy < GH; yy++) H(bx0 - 9, bx0 - 1, yy, cloth(yy));
      } else if (o.hot) {
        // in the heat he stands at his father's side in his shirt
        person("boy", pose === "w0" || pose === "w1" ? pose : "none", { ...o, lit: false, bare: true }).forEach((r, y) => [...r].forEach((c, x) => { if (c !== "." && x < 18) P(x - 8, y, c); }));
      } else {
        const y = GH - 14;
        for (let yy = y + 1; yy < GH - 5; yy++) H(bx0 - 5, bx0 - 1, yy, cloth(yy));
        H(bx0 - 8, bx0 - 1, y, "T"); H(bx0 - 7, bx0 - 2, y - 1, "J"); H(bx0 - 6, bx0 - 3, y - 2, "T"); H(bx0 - 6, bx0 - 3, y - 3, "T"); H(bx0 - 5, bx0 - 4, y - 4, o.snow ? "n" : "T"); if (o.snow) H(bx0 - 8, bx0 - 7, y - 1, "n");
        // his face looks out under the hat, past the cape's edge
        for (let yy = y + 1; yy <= y + 4; yy++) { H(bx0 - 7, bx0 - 3, yy, "s"); P(bx0 - 7, yy, yy < y + 4 ? "h" : "."); }
        P(bx0 - 5, y + 2, "k"); P(bx0 - 3, y + 2, "k"); P(bx0 - 4, y + 4, "m");
        for (const x of [bx0 - 5, bx0 - 2]) { V(x, GH - 5, GH - 2, "w"); H(x, x + 1, GH - 1, "a"); }
      }
  }
  // sitting out in the night: a blanket round the shoulders and over the lap
  if (sit && !cape && !o.hot) for (let y = neck + 1; y <= GH - 3; y++) H(bx0 - 2, bx1 - 1 + (y > hem - 3 ? 3 : 0), y, y % 3 === 0 ? "Y" : y % 3 === 1 ? "J" : "j");
  if (o.snow) { H(bx0 - 2 + lean, bx0 + lean, neck + 1, "n"); H(bx1 - 2 + lean, bx1 - 1 + lean, neck + 1, "n"); H(bx0 - 2 + lean, bx0 - 1 + lean, neck + 2, "v"); }
  if (pose === "up") { H(12, 13, fy + (kid ? 2 : 3), "s"); H(12, 13, fy + (kid ? 3 : 4), "s"); }
  head(g, K, o, fy + (bow ? 2 : pose === "up" ? -2 : 0), bow ? nod : pose === "up" ? -2 : 0, pose === "bow" ? "down" : pose === "up" ? "up" : pose === "sing" ? "sing" : "");
  // ---- arms and what they hold
  // the girl at the halt: her stick low in the hand on her other side, kept there while she eats
  const aside = K.size === "girl" && (pose === "low" || pose === "s0" || pose === "s1") && !o.bare;
  const sh = [15 + lean, neck + 2];
  const arm = (hx, hy, from = sh) => {
    if (o.armless) return;
    const [sx, sy] = from, mx = Math.round((sx + hx) / 2), my = Math.round((sy + hy) / 2) + 1;
    for (const d of [0, 1]) { line(g, sx, sy + d, mx, my + d, sleeve); line(g, mx, my + d, hx, hy + d, sleeve); }
    if (woman && K.dress === "woman") { P(mx, my, "P"); P(mx, my + 1, "G"); }
    H(hx, hx + 1, hy, "s"); H(hx, hx + 1, hy + 1, "s");
  };
  const lit = o.lit, ln = o.lean || 0;
  const stick = (x0, y0, x1, y1, big) => {
    if (o.bare || o.armless) return;
    // a thin split stick of dark resinous wood; the large torch is three times as thick
    line(g, x0, y0, x1, y1, big ? "E" : "e"); if (big) line(g, x0 + 1, y0, x1 + 1, y1, "E");
    if (big) line(g, x0 - 1, y0, x1 - 1, y1, "e");
    if (big && o.rain) {
      // the torch under a little roof of bark, held up by a splint at its side
      const f = y1 - 1;
      H(x1 - 1, x1 + 1, f, "r"); H(x1 - 1, x1 + 1, f - 1, "f"); P(x1, f - 1, "F"); H(x1 - 1, x1 + 1, f - 2, "f"); P(x1, f - 2, "F"); P(x1, f - 3, "f");
      H(x1 - 1, x1 + 1, f - 8, "J"); H(x1 - 3, x1 + 3, f - 7, "J"); H(x1 - 4, x1 - 2, f - 6, "j"); H(x1 + 2, x1 + 4, f - 6, "j");
      const e = x1 > 23 ? -1 : 1;
      P(x1 + 2 * e, y1 + 3, "j"); V(x1 + 3 * e, f - 5, y1 + 2, "j");
    } else if (lit || big) flame(P, x1, y1 - 1, ln, big);
  };
  if (aside) { arm(5, neck + 7, [bx0 + 1, neck + 2]); stick(5, neck + 9, 1, neck + 3); H(4, 5, neck + 7, "s"); }
  const plain = () => arm(bx1, neck + 8 - (kid ? 2 : 0));
  const torch = !!K.torch;
  // held up at arm's length: the flame stands above every hat and clear of the brim
  const raised = () => {
    if (o.bare && !K.torch) return plain(); // nothing in the hand: it hangs
    const up = (kid ? 5 : 3) + short; // the small ones reach higher: all flames are level
    arm(21, neck - up); stick(22, neck + 2 - up, 23, neck - (torch && o.rain ? 11 : kid ? 16 : 12 + short), torch);
  };
  const REACH = GH - 14;
  const horn = () => {
    const my = fy + fh - 2;
    if (K.horn === "trumpet") { H(17, 23, my, "y"); H(18, 21, my + 1, "u"); V(24, my - 2, my + 2, "y"); V(23, my - 1, my + 1, "y"); arm(19, my + 1); }
    else if (K.horn === "clarinet") { line(g, 16, my, 22, my + 7, "a"); line(g, 16, my + 1, 22, my + 8, "a"); P(23, my + 9, "l"); P(23, my + 8, "l"); arm(19, my + 3); }
    else { for (let y = neck + 2; y <= hem + 1; y++) H(14, 20, y, "y"); for (let y = neck + 4; y <= hem - 1; y++) H(16, 18, y, "u"); V(19, fy - 2, neck + 2, "y"); V(20, fy - 2, neck + 2, "u"); H(16, 24, fy - 3, "y"); H(17, 23, fy - 4, "y"); H(18, 22, fy - 3, "u"); H(17, 19, my, "y"); arm(20, neck + 5); }
  };
  if (K.horn) { if (pose === "play") horn(); else if (pose === "w0" || pose === "w1" || pose === "st") horn(); else if (K.horn === "tuba") horn(); else if (K.horn === "trumpet") { H(9, 18, neck + 5, "y"); H(11, 15, neck + 6, "u"); V(18, neck + 4, neck + 6, "y"); V(19, neck + 3, neck + 7, "y"); arm(15, neck + 6); } // at rest across the chest
    else { line(g, 12, neck + 4, 20, neck + 7, "a"); P(21, neck + 7, "l"); P(21, neck + 8, "l"); arm(18, neck + 7); } }
  else if (K.hold === "burner") {
    // a small clay cup on a foot, held in both hands, a thin thread of pale smoke
    const y = neck + (bow ? 7 : 5);
    arm(18, y, [sh[0] - 2, sh[1]]); arm(21, y);
    H(18, 23, y - 2, "J"); H(19, 22, y - 1, "J"); H(20, 21, y, "j"); H(19, 22, y + 1, "j");
    if (o.rain) { H(17, 24, y - 3, "G"); H(19, 22, y - 4, "G"); }
    else for (let k = 0; k < 14; k++) { const yy = y - 3 - k; P(21 + (k > 3 ? Math.round(Math.sin(k / 2)) + Math.round(ln * k / 4) : 0), yy, "v"); }
  } else if (K.hold === "staff") {
    const up = pose === "lift" ? 3 : 0, top = neck - 9 - up;
    V(23, top, GH - 1 - up, "b"); V(24, top, GH - 1 - up, "e");
    // the ribbons wound round its top, their ends hanging close along it
    [["P", 1], ["Y", 2], ["B", 3]].forEach(([c, i]) => H(23, 24, top + i, c));
    V(22, top + 3, top + 6, "P"); V(25, top + 3, top + 5, "Y"); P(22, top + 7, "B"); P(25, top + 6, "G");
    if (pose === "clasp") { arm(22, neck + 4); arm(25, GH - 13, [sh[0] - 1, sh[1] + 2]); }
    else arm(22, neck + 4 - up);
  } else if (K.job === "sweep" && (pose === "w0" || pose === "w1")) {
    arm(19, neck + 4); line(g, 13, neck - 4, 23, neck + 8, "b"); H(22, 26, neck + 9, "E"); H(23, 27, neck + 10, "E"); H(23, 27, neck + 11, "E");
  } else if (K.job === "sweep" && (pose === "s0" || pose === "s1")) {
    const t = pose === "s1" ? 4 : 0;
    arm(18, neck + 5, [sh[0] - 2, sh[1]]); arm(20, neck + 7);
    line(g, 17, neck + 3, 22 + t, GH - 5, "b"); for (let y = GH - 5; y < GH; y++) H(21 + t - (y - GH + 5 > 2 ? 1 : 0), 24 + t, y, "E");
  } else if (K.job === "chop" && (pose === "s0" || pose === "s1")) {
    if (pose === "s0") { arm(20, neck - 1); line(g, 20, neck - 1, 22, neck - 4, "b"); H(22, 25, neck - 5, "L"); H(22, 25, neck - 4, "l"); }
    else { arm(21, neck + 8); line(g, 22, neck + 8, 25, neck + 8, "b"); V(25, neck + 8, neck + 11, "L"); V(26, neck + 9, neck + 11, "l"); }
  } else if (K.job === "split" && (pose === "s0" || pose === "s1")) {
    arm(21, neck + 5); if (pose === "s0") { V(22, neck + 5, neck + 11, "E"); V(23, neck + 5, neck + 11, "e"); } plain();
  } else if (K.job === "tie" && (pose === "s0" || pose === "s1")) {
    // a bundle of sticks in one hand, a strip of palm drawn round it
    arm(19, neck + 6, [sh[0] - 2, sh[1]]); arm(pose === "s0" ? 23 : 21, neck + 5);
    for (const d of [0, 2, 4]) H(17, 25, neck + 7 + d / 2, d === 2 ? "e" : "E");
    if (pose === "s0") line(g, 21, neck + 6, 24, neck + 5, "C"); else V(21, neck + 6, neck + 10, "C");
  } else if (K.job === "tort" && (pose === "s0" || pose === "s1" || pose === "wrap")) {
    arm(16, neck + 7, [sh[0] - 2, sh[1]]); H(15, 19, neck + 6, "W"); H(14, 20, neck + 7, "W"); H(15, 19, neck + 8, "P"); H(16, 19, neck + 5, "R"); H(17, 18, neck + 4, "R");
    if (pose !== "wrap") { arm(22, GH - 13); if (pose === "s0") { H(23, 26, GH - 16, "R"); H(22, 27, GH - 15, "R"); H(22, 27, GH - 14, "y"); H(23, 26, GH - 13, "R"); } }
  } else if (pose === "s1") { arm(19, neck + 3); H(20, 23, neck + 1, "R"); H(19, 24, neck + 2, "R"); H(19, 24, neck + 3, "y"); }
  else if (pose === "s0") arm(22, GH - 13);
  else if (pose === "give") { arm(20, GH - 13); line(g, 18, GH - 13, 26, GH - 14, "e"); H(20, 21, GH - 13, "s"); }
  else if (pose === "take") arm(22, GH - 13);
  else if (pose === "reach" || pose === "new") {
    arm(20, REACH - 0);
    if (pose === "new") line(g, 21, REACH, 26, REACH - 2, "e");
    else stick(21, REACH, cape && !torch ? 26 : 25, REACH + (torch ? 2 : -2), torch); // the torch is dipped, clear of its carrier's brim
  } else if (pose === "low" && aside) plain();
  else if (pose === "low" || pose === "wrap") {
    arm(20, neck + 6); stick(21, neck + 7, 26, neck + 2, torch);
    if (pose === "wrap") { for (let y = neck + 1; y <= neck + 5; y++) H(bx0 - 1, bx1 + 1, y, y % 2 ? "J" : "Y"); H(bx0 + 1, bx1, neck, "J"); arm(20, neck + 6); }
  } else if (pose === "clasp" || pose === "turned") {
    // a hand to the neighbour; the stick stays up where it was: before those
    // who do not turn, behind those who have turned round ("turned")
    if (pose === "clasp") raised();
    else { arm(5, neck - 3, [bx0 + 1, neck + 2]); stick(4, neck - 1, 3, neck - 12, torch); }
    arm(K.boy || o.far ? 24 : 21, GH - 13, [sh[0] - 1, sh[1] + 2]);
  } else if (pose === "none" || pose === "bow" && (K.basket || o.rest)) plain();
  else if (pose === "half" || pose === "short" || pose === "drop") {
    // the stick burns short, a new one ready in the other hand; the old end is set down on the road
    const n = pose === "half" ? 6 : 2;
    if (pose === "drop") { arm(21, GH - 7); }
    else { arm(21, neck - 3); line(g, 22, neck - 1, 22, neck - 1 - n, "e"); if (lit) flame(P, 22, neck - 2 - n, ln, false); }
    arm(6, neck + 4, [bx0 + 1, neck + 2]); line(g, 6, neck + 7, 5, neck - 3, "e"); H(5, 6, neck + 4, "s");
  } else if (pose === "tread") raised();
  else if (pose === "sit" || pose === "sing") { arm(19, neck + 7); }
  else if (pose === "w0" || pose === "w1" || pose === "st" || pose === "up" || pose === "lift" || pose === "bow") raised();
  else plain();
  if (K.basket) {
    // a basket of sticks on the back arm
    arm(7, neck + 6, [bx0 + 1, neck + 2]);
    for (let y = neck + 9; y <= neck + 13; y++) H(3, 10, y, (y % 2) ? "u" : "t");
    if (K.empty) H(4, 9, neck + 9, "b"); // nothing left in it
    else { V(4, neck + 6, neck + 9, "E"); V(6, neck + 5, neck + 9, "e"); if (pose !== "give") V(8, neck + 6, neck + 9, "E"); }
  }
  return out(g);
}
// Mother and girl as one: the girl half a body before her, on the
// fire's side, with only the mother's hand on her shoulder.
const AHEAD = 13;
function motherGirl(pose, o) {
  const W = GW + AHEAD + 1, g = grid(W, GH), [P, H] = pen(g);
  const put = (rows, dx) => rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") px(g, x + dx, y, c); }));
  const clasp = pose === "clasp";
  // when the ring loosens the mother turns round to her neighbour; the girl goes on looking up
  const m = clasp ? person("woman", "clasp", { ...o, lean: -(o.lean || 0), far: true }).map((r) => [...r].reverse().join("")) : person("woman", pose === "bow" ? "bow" : "none", { ...o, bare: true, rest: true });
  put(m, 0);
  if (!clasp) {
    // her stick, held up on her other side
    const y = GH - 19;
    for (const d of [0, 1]) line(g, 11, GH - 14 + d, 6, y + d, "W");
    H(5, 6, y, "s"); H(5, 6, y + 1, "s");
    line(g, 5, y + 2, 4, y - 9, "e");
    if (o.lit) flame(P, 4, y - 10, o.lean || 0);
  }
  put(person("girl", pose === "up" || clasp ? "up" : pose === "bow" ? "bow" : "st", o), AHEAD);
  if (clasp) return out(g);
  // the mother's arm and hand, laid on the girl's shoulder
  const sy = GH - 19 + 5 + 2;
  line(g, 15, GH - 15, 22, sy - 2, "W"); line(g, 15, GH - 14, 22, sy - 1, "W"); H(23, 25, sy - 1, "s"); H(23, 24, sy, "s");
  return out(g);
}

// ---- things
const BREATH = [[".vvv.", "vnnnv", ".vvv."]];
const NOTE = [["...nn", "...n.", "...n.", ".nnn.", "nnnn.", ".nn.."]];
// The stone stand, its split pine and the New Fire (f: 0 stacked and unlit; 1 burning)
function standRows(burn, lean = 0) {
  const W = 18, H_ = 18, g = grid(W, H_), [P, H, V] = pen(g);
  for (let y = 13; y < H_; y++) H(1, 16, y, y === 13 ? "l" : "L");
  H(0, 17, 13, "l"); V(6, 14, 17, "l"); V(12, 14, 17, "l");
  line(g, 3, 12, 14, 10, "E"); line(g, 3, 10, 14, 12, "e"); H(4, 13, 12, "E"); H(5, 12, 9, "e"); H(3, 14, 11, "b");
  if (burn) {
    const F = [[8, 9], [7, 10], [6, 11], [5, 12], [5, 12], [6, 11], [6, 11], [7, 10]];
    F.forEach(([a, b], i) => H(a, b, 2 + i, i < 2 ? "f" : "r"));
    [[8, 9], [7, 10], [7, 10], [7, 10], [8, 9]].forEach(([a, b], i) => H(a, b, 4 + i, "f"));
    H(8, 9, 6, "F"); H(8, 9, 7, "F"); H(7, 10, 8, "F");
    P(9, 1, "f"); P(9, 0, "r");
    for (let y = 0; y < 9; y++) {
      const d = Math.ceil((9 - y) / 3) * lean;
      if (d) g[y] = g[y].map((_, x) => g[y][x - d] || ".");
    }
  }
  return out(g);
}
const WALL = (() => {
  const g = grid(46, 12), [P, H] = pen(g);
  // rough stones laid dry, rounded, no two the same
  for (const [x, y, w, c] of [[0, 8, 9, "L"], [10, 8, 12, "l"], [23, 8, 8, "L"], [32, 8, 13, "l"], [2, 4, 11, "l"], [14, 4, 9, "L"], [24, 4, 12, "l"], [37, 4, 7, "L"], [5, 1, 8, "L"], [15, 0, 10, "l"], [27, 1, 9, "L"]]) {
    H(x + 1, x + w - 2, y, c); H(x, x + w - 1, y + 1, c); H(x, x + w - 1, y + 2, c); H(x + 1, x + w - 2, y + 3, c);
  }
  return [out(g)];
})();
const basketRows = (n) => {
  const g = grid(14, 12), [P, H, V] = pen(g);
  for (let y = 6; y < 12; y++) H(y > 9 ? 3 : 2, y > 9 ? 10 : 11, y, y % 2 ? "u" : "t"); H(1, 12, 5, "t");
  for (let i = 0; i < n * 3; i++) { const x = 3 + (i % 8); V(x, 1 + (i % 3), 4, i % 2 ? "e" : "E"); }
  return out(g);
};
const BLOCK = [["bbbbbbbb", "bEEEEEEb", "bbbbbbbb", "bbbbbbbb", "bbbbbbbb"]];
// split sticks in tied bundles, lying side by side
const ROW = (() => { const g = grid(32, 6), [P, H, V] = pen(g); for (const x of [0, 11, 22]) { for (let i = 0; i < 3; i++) H(x + (i % 2), x + 8 + (i % 2), 1 + i * 2, i % 2 ? "e" : "E"); V(x + 4, 0, 5, "C"); } return [out(g)]; })();
const STUCK = [0, -1].map((lean) => { const g = grid(5, 11), [P, H, V] = pen(g); V(2, 6, 10, "e"); flame(P, 2, 5, lean, false); return out(g); });
// the old end on the road: still burning, then trodden out
const STUB = [["...r..", "..fF..", ".rff..", "eeee.."], ["......", "......", "......", "aaeee."], [".r....", ".Ff...", ".rff..", "eeee.."]];
const TABLE = (() => { const g = grid(20, 10), [P, H, V] = pen(g); H(0, 19, 0, "E"); H(0, 19, 1, "e"); V(2, 2, 9, "b"); V(3, 2, 9, "b"); V(16, 2, 9, "b"); V(17, 2, 9, "b"); return [out(g)]; })();
// far off down the road: a walker no bigger than a thumbnail, his flame held up
const FAR = [["....f.", "...fFf", "...FFf", "....r.", ".tt.e.", "ttttCe", ".CCCC.", ".CCC..", ".CCC..", ".a.a.."]];
// the same in wind, the flame to the left on the sheet, and to the right
FAR.push(["...f..", "..fFf.", "...FFf", ...FAR[0].slice(3)], [".....f", "....Ff", "...FFf", ...FAR[0].slice(3)]);
const BLANK = [["..", ".."]];
const THINGS = {
  breath: { frames: BREATH, ring: false, pal: { ...KK_PAL, v: "#8ea6c2" } },
  note: { frames: NOTE, pal: KK_PAL },
  stand: { frames: [standRows(false), standRows(true), standRows(true, -1)], pal: KK_PAL },
  wall: { frames: WALL, pal: KK_PAL },
  basket: { frames: [0, 1, 2, 3].map(basketRows), pal: KK_PAL },
  block: { frames: BLOCK, pal: KK_PAL },
  row: { frames: ROW, pal: KK_PAL },
  stuck: { frames: STUCK, pal: KK_PAL },
  stub: { frames: STUB, pal: KK_PAL },
  table: { frames: TABLE, pal: KK_PAL },
  far: { frames: FAR, scale: 1, ring: false, pal: KK_PAL },
  blank: { frames: BLANK, ring: false, pal: KK_PAL },
};
const lookOpts = (v) => ({ lit: !v.startsWith("un") && !v.startsWith("bare"), bare: v.startsWith("bare"), rain: v.endsWith("rain"), snow: /snow[LR]?$/.test(v), hot: /hot[LR]?$/.test(v), lean: v.endsWith("L") ? -1 : v.endsWith("R") ? 1 : 0 });
const figureDefs = (v) => {
  const o = lookOpts(v);
  // drawn on first use: one evening needs two or three of these looks
  const sheet = (draw) => { let f = null; return { get frames() { return f || (f = POSES.map(draw)); }, pal: KK_PAL }; };
  return Object.fromEntries([...Object.keys(KINDS).map((k) => [k, sheet((p) => person(k, p, o))]), ["mgirl", sheet((p) => motherGirl(p, o))]]);
};
const DEFS = Object.fromEntries(VARIANTS.map((v) => [v, figureDefs(v)]));
const LOOK_ART = Object.fromEntries(VARIANTS.map((v) => [v, lazyArt(DEFS[v])]));
const things = lazyArt(THINGS);
const ART = { ...THINGS, ...Object.fromEntries(VARIANTS.flatMap((v) => Object.entries(DEFS[v]).map(([k, d]) => [`${k}_${v}`, d]))) };

// ---- the story's choices (pure; the unit tests pin them down)
const smallSn = (ctx) => ctx.phase === "night" && ctx.rising === true;
function sceneOf(ctx) {
  const p = ctx.phase;
  if (smallSn(ctx)) return ["road"];
  if (p === "dawn") return ["road-dawn"];
  if (p === "morning") return ["waiting", "sticks"];
  if (p === "afternoon") return ["waiting", "sticks", "band"];
  if (p === "dusk") return ctx.lastPhase === "dusk" ? ["arrival", "new-fire"] : ["grandmothers"];
  return ["arrival", "new-fire", "song"];
}
const recordKey = (ctx) => (smallSn(ctx) ? "small" : ctx.phase);
// which of them this sequence is, from the date's record: "A then B" or in turn
function nextScene(ctx, st = {}) {
  const L = sceneOf(ctx), n = st[recordKey(ctx)] || 0;
  if (L[0] !== "arrival") return L[n % L.length];
  return n === 0 ? L[0] : L[1 + ((n - 1) % (L.length - 1))];
}
function planOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", wind = windOf(ctx), t = ctx.temperature;
  const hot = t != null && t >= 24;
  const snow = (f === "snow" || ctx.band === "freezing") && !hot;
  return {
    wet, storm: f === "storm", wind: wind === 2 ? 1 : 0, snow, fog: f === "fog", hot,
    look: wet ? "rain" : snow ? "snow" : hot ? "hot" : "dry",
    breath: !hot,
  };
}
// The sheet a figure facing d wears: its weather look, and (unlit) its stick.
function variantOf(P, d, lit = true) {
  if (lit === "bare") return P.wet ? "barerain" : P.snow ? "baresnow" : P.hot ? "barehot" : "bare";
  if (!lit) return P.wet ? "unrain" : P.snow ? "unsnow" : P.hot ? "unhot" : "un";
  if (P.wet) return "rain";
  const look = P.snow ? "snow" : P.hot ? "hot" : "";
  return P.wind ? `${look || "wind"}${d > 0 ? "L" : "R"}` : look || "dry"; // in wind every flame leans to the left
}
// Where the flames of a figure's sheet are (px in the sprite, its outline
// counted): one for a stick, two for mother and girl, none where nothing burns.
const flamesOf = (who, pose, v) => {
  const spots = [];
  DEFS[v][who].frames[POSE[pose]].forEach((r, y) => [...r].forEach((c, x) => {
    if (c !== "F") return;
    const s = spots.find((p) => Math.abs(p[0][0] - x) < 6);
    if (s) s.push([x, y]); else spots.push([[x, y]]);
  }));
  return spots.map((at) => [0, 1].map((i) => Math.round(2 * (at.reduce((n, p) => n + p[i], 0) / at.length + 1.5))));
};
const layoutOf = (w, vw) => (w >= 300 ? "square" : w >= 226 ? "small" : w >= 200 || (w >= 120 && vw >= 700) ? "pair" : "edge");
// The New Fire's place and the ring's (px from the card's left): nobody within
// two body widths of the stand (GAP: its half, the clear ground and half a body).
const GAP = 70;
// two people whose sticks touch tip to tip, held out at arm's length
const APART = 48;
// the leader's name, written out for the self-test's conformance check
const ELDER = { name: "elder" };
// How far a figure reaches before it and behind it (px from its middle): the
// staff, the stick, the horn; the brim, the braids, the boy at his father's side.
const FRONT = { elder: 22, tuba: 22, trumpet: 18, clarinet: 20, gran: 17, gran2: 17, gran3: 17, granB: 17, cop: 20 };
const BACK = { elder: 16, gran: 13, gran2: 13, gran3: 13, granB: 24, tuba: 12, trumpet: 12, clarinet: 12, townM: 16, man: 18, carrier: 16, father: 24, mgirl: 41, girl: 12 };
const front = (who) => FRONT[who] || 20, back = (who) => BACK[who] || 14;
// The fire's place at night: the middle (a little left of it where that lets
// the trumpet in); in wind where it stood at the arrival, so that the whole
// ring finds room on the windward side.
const fireAt = (w, windy) => (windy ? arrivalOf(w).c : Math.round(w >= 366 ? Math.min(w / 2, w - 195) : w / 2));
function ringOf(w, windy) {
  const c = fireAt(w, windy);
  const L = [], R = [];
  const side = (S, sign, list, x0) => {
    let u = x0, last = null;
    for (const who of list) {
      if (last) u += sign * (back(last) + front(who) + (KINDS[last]?.horn ? 6 : 0)); // the next one's flame clear of the player's hat
      if (sign > 0 ? u + Math.min(back(who), 24) > w + 1 : u < (who === ELDER.name ? 5 : 14)) break;
      S.push({ who, x: who === ELDER.name ? Math.max(10, u) : u }); last = who;
    }
  };
  if (!windy) {
    const room = c - GAP - 47, grans = room >= 54 ? 3 : room >= 30 ? 2 : 1;
    side(L, -1, [...GRANS.slice(0, grans), ELDER.name, "tuba", "townW", "clarinet"], c - GAP);
  }
  // the girl stands before the middle of the pair, and it is she who keeps the distance
  side(R, 1, windy ? ["mgirl", "father", ...GRANS, "elder", "trumpet"] : ["mgirl", "father", "trumpet", "townM", "man", "townW", "woman"], c + GAP + (w < 300 ? 4 : 11) + (windy ? 30 : 0));
  return { c, L, R };
}
// The arrival on a card of width w (px from its left). The stand is at the
// left and the walk comes in from the right, so that no flame ever passes it:
// the grandmothers nearest to it, with nothing burning in their hands, then
// the walk as it first stands. Then the women go along behind the file to its
// far end, the walk moves up (`up`), and there, the whole file away from the
// stand, the flame is passed on: to a townswoman and the basket's keeper.
function arrivalOf(w) {
  const small = w < 300, n = w < 314 ? 1 : w < 340 ? 2 : 3;
  const c = small ? 20 : Math.max(20, Math.min(Math.round(w / 2), w - 354));
  const G = [44, 67, 89].slice(0, n).reverse(), g1 = G[0]; // the first greets, the last keeps the basket
  const walk = [["cop", 36], ...(small ? [] : [["cop", 68]]), ...[["elder", 102], ["carrier", 140], ["woman", 176], ["girl", 208], ["father", 242]].map(([who, x]) => [who, small ? x - 32 : x])].map(([who, x]) => [who, c + g1 + x]);
  const ups = w < 308 ? [["elder", 47], ["carrier", 85], ["woman", 121], ["girl", 154]] : [["elder", 58], ["carrier", 96], ["woman", 132], ["girl", 165], ["father", 199]];
  const fits = (who, x) => x + back(who) <= w + 1;
  const up = ups.filter(([, x]) => fits("granB", c + x + 2 * APART)).map(([who, x]) => [who, c + x]);
  const town = up[up.length - 1][1] + APART, keeper = town + APART;
  // the others stand beyond her where the card has room, else they walk on, off its end
  let x = keeper, last = "granB";
  const stay = ["gran2", "gran", "cop", "cop"].map((who) => { x += back(last) + front(who); last = who; return fits(who, x) ? x : null; });
  return { c, grans: G.map((u, i) => ({ who: i === n - 1 ? "granB" : GRANS[i], x: c + u })), walk: walk.filter(([who]) => who === "cop" || up.some((v) => v[0] === who)).map(([who, x]) => ({ who, x, first: fits(who, x) })), up: Object.fromEntries(up), town, keeper, stay: { gran2: stay[0], gran: stay[1], cops: [stay[2], stay[3]] } };
}

// Sticks stuck in the ground stand in the gaps: between two people, before the
// first of them and beside the last, a hand's breadth (HAND, px) and more from
// everybody, and none where a gap is too narrow. People: [who, u, d]; fire:
// the New Fire's place, if there is one.
const HAND = 8, TIP = 6;
const REACH_F = { elder: 26, trumpet: 18 }, REACH_B = { father: 28, man: 24, carrier: 24 };
function plantedOf(w, people, fire = null) {
  const taken = people.map(([who, u, d]) => { const f = REACH_F[who] || 15, b = REACH_B[who] || 15; return d > 0 ? [u - b, u + f] : [u - f, u + b]; });
  if (fire != null) taken.push([fire - 24, fire + 24]);
  taken.sort((a, b) => a[0] - b[0]);
  const r = HAND + TIP, L = [];
  let from = null;
  for (const [a, b] of [...taken, [w, w]]) {
    const gap = a - (from ?? 0), end = a === w;
    if (from == null) { if (a >= r + 12) L.push(a - r); } // not on the card's round corner
    else if (end) { if (gap >= r + 12) L.push(from + r); }
    else if (gap >= 4 * r) L.push(...(from === (fire ?? NaN) + 24 ? [] : [from + r]), ...(a === (fire ?? NaN) - 24 ? [] : [a - r]));
    else if (gap >= 2 * r) L.push(Math.round((from + a) / 2));
    from = Math.max(from ?? 0, b);
  }
  return L;
}

// ---- the set: the houses with deep eaves on wooden posts, the palm roof, the ground
const EAVE = 70, RISE = 40;
function setHtml(w, o) {
  const div = (x, y, wd, h, css, part = "") => `<div ${part ? `data-part="${part}"` : ""} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(wd)}px;height:${h}px;${css}"></div>`;
  let html = "";
  for (const [a, b] of o.houses || []) {
    const wd = b - a;
    if (wd < 30) continue;
    html += div(a + 4, -EAVE, wd - 8, EAVE, "background:rgba(196,152,110,0.18)", "wall");
    html += div(a, -EAVE - 9, wd, 7, "background:repeating-linear-gradient(90deg,rgba(170,80,52,0.6) 0 5px,rgba(132,58,40,0.65) 5px 7px);border:1px solid #6d2f20", "roof");
    html += div(a + 6, -EAVE - 13, wd - 12, 4, "background:rgba(170,80,52,0.55)");
    for (let x = a + 3; x <= b - 7; x += Math.max(40, (wd - 10) / Math.max(1, Math.round(wd / 90)))) if (o.door == null || Math.abs(x + 2 - o.door) > 42) html += div(x, -EAVE - 2, 4, EAVE + 2, "background:rgba(122,84,50,0.75)", "post");
  }
  if (o.door != null) {
    html += div(o.door - 40, -EAVE + 4, 80, EAVE - 4, "box-sizing:border-box;background:rgba(255,196,96,0.38);border:3px solid #6b4526;border-bottom:0", "door");
  }
  if (o.road) {
    // open country beyond the square: a slope, and the road along its edge
    const [x0, x1] = o.road, W = Math.abs(x1 - x0), L = Math.min(x0, x1);
    html += `<svg data-part="far-road" width="${W}" height="${RISE}" viewBox="0 0 ${W} ${RISE}" style="position:absolute;left:${L}px;top:${-RISE}px"><g${x1 < x0 ? ` transform="translate(${W} 0) scale(-1 1)"` : ""}><path d="M${W * 0.35} ${RISE}Q${W * 0.6} 2 ${W * 0.8} 8T${W} 4V${RISE}Z" fill="#6d6a86"/><path d="M0 ${RISE}L${W} 3V${RISE}Z" fill="#5f6650"/><path d="M0 ${RISE}L${W} 3V5L${W * 0.16} ${RISE}Z" fill="#cdb98e"/></g></svg>`;
  }
  if (o.snow) {
    html += div(0, -3, w, 3, "background:#e8eef8;border-top:1px solid #a9bbd6", "snow");
    if (o.fire != null) html += div(Math.max(0, o.fire - 38), -3, Math.min(76, o.fire + 38), 3, "background:#6d5d4c", "bare");
    for (const [a, b] of o.houses || []) html += div(a, -EAVE - 12, b - a, 3, "background:#f4f8ff;border-top:1px solid #a9bbd6");
  }
  if (o.roof != null) {
    const x = o.roof, hw = Math.min(28, x - 1); // narrower where the stand is near the card's end
    for (const p of hw < 28 ? [3 - hw, 9 - hw, hw - 12, hw - 6] : [-22, -14, 12, 20]) html += div(x + p, -70, 3, 70, "background:rgba(122,84,50,0.9)", "rpost");
    html += div(x - hw, -77, 2 * hw, 6, "background:repeating-linear-gradient(90deg,#ddcc8c 0 4px,#a8945a 4px 6px);border:1px solid #7d6a38", "palmroof");
    html += div(x - hw + 10, -82, 2 * hw - 20, 5, "background:#ddcc8c;border:1px solid #7d6a38");
  }
  return html;
}

// ---- the stage manager of a scene
function stageOf(run, ctx, C, leg, card) {
  const P = planOf(ctx), t = things();
  const X = { run, ctx, C, P, t, leg, card, y: leg.y, all: [] };
  X.x = (u) => (card ? card.l + u : u);
  X.w = card ? card.width : innerWidth;
  X.scene = (name) => { const r = run.stage; r.dataset.scene = name; };
  // a thing: a sheet of its own, its foot at (x, y)
  X.thing = (name, u, f = 0, o = {}) => {
    const a = C.actor(t[o.sp || name], name);
    C.place(a, X.x(u), X.y + (o.dy || 0), o.d || 1);
    C.pose(a, f, o.d || 1);
    a.el.style.opacity = "0";
    X.all.push(a);
    return a;
  };
  X.set = (o) => {
    const a = C.actor(t.blank, "set");
    C.place(a, X.x(0) + t.blank.w / 2, X.y, 1);
    a.el.style.opacity = "0";
    a.el.fl.insertAdjacentHTML("beforeend", `<div style="position:absolute;left:0;top:${t.blank.h}px">${setHtml(X.w, { snow: P.snow, ...o })}</div>`);
    X.all.push(a);
    return a;
  };
  X.plant = (L) => !P.storm && L.forEach((u) => { X.thing("stuck", u, P.wind ? 1 : 0).el.dataset.stuck = "1"; });
  X.fire = (u, lit) => {
    const a = X.thing("stand", u, lit ? (P.wind ? 2 : 1) : 0);
    a.el.dataset.lit = lit ? "1" : "0";
    if (lit) a.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.fog ? 120 : 84, a.w / 2, a.h - 20, { opacity: ctx.phase === "night" || P.fog ? 0.9 : 0.55 }));
    return a;
  };
  // a person of `who` facing d, with or without a lit stick
  X.person = (who, u, d = 1, pose = "st", o = {}) => {
    const lit = o.lit != null ? o.lit : true;
    const v = o.indoor ? "bare" : variantOf(P, d, lit), sheets = LOOK_ART[v]();
    const a = C.actor(sheets[who], who, { speed: o.speed || 40, n: 2, cycle: 520, dress: (el) => LOOKS.dress(run, el, LOOKS.of(ctx), { umbrella: null }) });
    a.who = who; a.lit = lit === true; a.is = lit; a.u = u;
    C.place(a, X.x(u), X.y, d);
    X.pose(a, pose, d);
    a.el.style.opacity = "0";
    X.all.push(a);
    return a;
  };
  X.pose = (a, pose, d) => { C.pose(a, POSE[pose], d || a.d); a.el.dataset.pose = pose; a.at = pose; a.el.dataset.lit = a.is === true ? "1" : "0"; X.halo(a); };
  // in fog a soft light sits on each flame that burns, and nowhere else
  X.halo = (a) => {
    if (!P.fog) return;
    const tips = flamesOf(a.who, a.at, variantOf(P, a.d, a.is));
    if (!a.halos) { a.el.fl.insertAdjacentHTML("afterbegin", [0, 1].map(() => steadyGlowHtml(30, 0, 0, { opacity: 0, attrs: 'data-part="halo"' })).join("")); a.halos = [...a.el.fl.querySelectorAll('[data-part="halo"]')]; }
    a.halos.forEach((h, i) => { const t = tips[i]; h.style.opacity = t ? "0.8" : "0"; if (t) Object.assign(h.style, { left: `${t[0] - 15}px`, top: `${t[1] - 15}px` }); });
  };
  X.light = (a, lit = true) => { a.lit = lit === true; a.is = lit; const s = LOOK_ART[variantOf(P, a.d, lit)](); C.swap(a, s[a.who]); a.el.dataset.lit = lit === true ? "1" : "0"; X.halo(a); };
  X.fade = (a, from, to, ms) => { a.el.style.opacity = String(to); return C.move(a.el, [{ opacity: from }, { opacity: to }], ms); };
  // the whole picture comes and goes at once
  X.show = (ms = 900) => Promise.all(X.all.filter((a) => a.el.style.opacity === "0" && !a.late).map((a) => X.fade(a, 0, 1, ms)));
  X.clear = async (ms = 900) => { X.over = true; await Promise.all(X.all.filter((a) => a.el.style.opacity !== "0").map((a) => X.fade(a, 1, 0, ms))); };
  // walk to u (px from the card's left), fading in on the way from the card's end
  X.walk = (a, u) => { a.u = u; X.pose(a, "w0", X.x(u) > a.x ? 1 : -1); a.el.dataset.pose = "walk"; return C.walk(a, X.leg, X.x(u)); };
  X.enter = async (a, from, u) => {
    C.place(a, X.x(from), X.y, u > from ? 1 : -1);
    X.fade(a, 0, 1, 500);
    return X.walk(a, u);
  };
  // a file walks in in step: each starts as far behind the card's end as it
  // walks behind the first, and is seen from the end on
  X.fileIn = (M, from, to) => Promise.all(M.map((a) => {
    const d = Math.sign(to(a) - from), behind = Math.abs(to(M[0]) - to(a));
    C.place(a, X.x(from) - d * behind, X.y, d);
    run.later((behind / a.speed) * 1000, () => { if (!C.halted && a.el.isConnected) X.fade(a, 0, 1, 500); });
    return X.walk(a, to(a));
  }));
  X.leave = (a, u) => {
    const ms = (Math.abs(X.x(u) - a.x) / a.speed) * 1000;
    run.later(Math.max(0, ms - 500), () => { if (!C.halted && a.el.isConnected) X.fade(a, 1, 0, 500); });
    return X.walk(a, u);
  };
  // breath at the mouth, drifting the way the face looks
  X.breathe = (a, every = 2600, first = 600) => {
    if (!P.breath || !a.who) return;
    const kid = KINDS[a.who]?.size, one = () => {
      if (X.over || C.halted || run.dead || !a.el.isConnected) return;
      if (shown(a.el) && a.el.dataset.pose !== "bow") {
        const at = actorAt(a.el);
        if (at) {
          const d = at.d, x = at.x + d * 11 - (d > 0 ? 0 : 10), y = at.y - (kid ? 22 : 34);
          run.stage.insertAdjacentHTML("beforeend", imgHtml(t.breath, x, y, { attrs: 'data-part="breath"' }));
          const img = run.stage.lastElementChild;
          const walking = a.el.dataset.pose === "walk", go = walking ? d * (a.speed * 1.2) : d * 2, upto = walking ? -6 : -18;
          run.fx(img, [{ transform: "translate(0px,0px)", opacity: 0 }, { transform: `translate(${go * 0.25}px,-2px)`, opacity: 1, offset: 0.2 }, { transform: `translate(${go * 0.7}px,${upto * 0.6}px)`, opacity: 0.85, offset: 0.65 }, { transform: `translate(${go}px,${upto}px)`, opacity: 0 }], { duration: 1100, fill: "forwards" }).finished.then(() => img.remove(), () => img.remove());
        }
      }
      run.later(every, one);
    };
    run.later(first, one);
  };
  X.note = (a, dx = 12, up = 34) => {
    if (X.over || C.halted || run.dead) return;
    const at = actorAt(a.el);
    if (at) rise(run, run.stage, t.note, at.x + at.d * dx, at.y - 46, { up, ms: 2000, dx: at.d * 8, clear: true });
  };
  return X;
}

// ---- the walk on the road
const FILE = [["cop", 0], ["cop", 34], ["elder", 70], ["carrier", 112], ["woman", 152], ["girl", 200], ["father", 232]];
const PAIR = [["carrier", 0], ["woman", 40]];
const fileOf = (len, tight) => (len < 150 ? PAIR : FILE.map(([k, at]) => [k, Math.round(at * Math.max(0.9, Math.min(tight ? 0.95 : 1, (len - 10) / 232)))]).filter(([, at]) => at <= len - 10));
const walkLit = (P, who) => !P.wet || who === "carrier";
async function road(X) {
  const { C, P, run } = X, from = X.w < 300 ? 8 : 14, to = X.w < 300 ? X.w - 2 : X.w - 14, len = to - from;
  const file = fileOf(len, P.storm), speed = Math.max(34, len / 6);
  if (P.storm || P.snow) X.set({ houses: P.storm ? [[0, X.w]] : [] });
  await X.show(600);
  const M = file.map(([who, back]) => {
    const a = X.person(who, from, 1, "st", { lit: walkLit(P, who), speed });
    a.late = true; a.back = back;
    return a;
  });
  const tail = file[file.length - 1][1], head = Math.max(from + tail + 4, to - (X.w < 300 ? 4 : 12));
  M.forEach((a) => { if (a.who !== "cop" && a.who !== "boy") X.breathe(a, 2400, 700 + a.back * 8); else X.breathe(a, 2800, 900); });
  // the capes rustle: small marks at their hems
  const rustle = () => {
    if (X.over || C.halted || run.dead) return;
    for (const a of M) if ((a.who === "father" || a.who === "carrier") && a.el.dataset.pose === "walk") { const at = actorAt(a.el); if (at) puff(run, at.x - at.d * 14, at.y - 10, { n: 3, spread: 7, colour: "#b9a462", ms: 500 }); }
    run.later(900, rustle);
  };
  run.later(1200, rustle);
  if ((await X.fileIn(M, from, (a) => head - a.back)).some((g) => g === false)) return false;
  M.forEach((a) => X.pose(a, "st", 1));
  // the girl's stick burns short; the woman lights a new one for her from her own
  const woman = M.find((a) => a.who === "woman"), girl = M.find((a) => a.who === "girl");
  if (girl && woman && !P.wet) {
    X.pose(girl, "half", 1);
    if (!(await C.wait(800))) return false;
    X.pose(girl, "short", 1);
    if (!(await C.wait(700))) return false;
    // the old end is set down on the road, still burning
    X.pose(girl, "drop", 1);
    const stub = X.thing("stub", girl.u + 21, P.wind ? 2 : 0);
    stub.el.style.opacity = "1";
    if (!(await C.wait(600))) return false;
    X.pose(girl, "new", 1);
    X.pose(woman, "reach", -1);
    if (!(await C.wait(1000))) return false;
    girl.el.dataset.lit = "1";
    X.pose(girl, "reach", 1);
    if (!(await C.wait(1000))) return false;
    X.pose(woman, "st", 1);
    X.pose(girl, "st", 1);
    if (!(await C.wait(400))) return false;
    // and trodden out under her foot
    X.pose(girl, "tread", 1);
    C.pose(stub, 1, 1);
    stub.el.dataset.out = "1";
    if (!(await C.wait(900))) return false;
    X.pose(girl, "st", 1);
    if (!(await C.wait(400))) return false;
    run.later(900, () => { if (!C.halted && !X.over) X.fade(stub, 1, 0, 700); });
  } else if (!(await C.wait(2600))) return false;
  // and the walk goes on, off the card
  const far = to;
  await Promise.all(M.map((a) => C.wait((tail - a.back) * 0).then((ok) => ok && X.leave(a, far))));
  return !C.halted;
}
// ---- first light: a halt at a stone wall
async function dawn(X) {
  const { C, P, run } = X, w = X.w, from = 14;
  const narrow = w < 150;
  const spots = narrow ? [["carrier", w - 24, -1], ["woman", w - 64, 1]]
    : w < 300 ? [["carrier", w - 24, -1], ["girl", w - 76, -1], ["torts", w - 110, 1], ["elder", w - 166, 1]]
      : [["carrier", w - 24, -1], ["girl", w - 76, -1], ["torts", w - 110, 1], ["elder", w - 168, 1], ["woman", w - 228, 1], ["father", w - 292, 1], ["cop", w - 350, 1], ["man", w - 406, 1]];
  const list = spots.filter(([, u]) => u >= 20);
  X.thing("wall", Math.max(52, w - 190));
  if (w >= 300) X.thing("wall", Math.max(52, w - 98));
  await X.show(700);
  const speed = Math.max(50, w / 5);
  const order = [...list].sort((a, b) => b[1] - a[1]);
  const M = order.map(([who, u, d]) => { const a = X.person(who, from, 1, "st", { lit: who === "torts" ? "bare" : walkLit(P, who), speed }); a.late = true; a.to = u; a.face = d; return a; });
  const done = M.map((a, i) => C.wait((i * 44000) / speed).then((ok) => ok && X.enter(a, from, a.to)));
  if ((await Promise.all(done)).some((g) => g === false)) return false;
  M.forEach((a) => { X.pose(a, a.who === "carrier" ? "st" : a.who === "woman" ? "wrap" : a.who === "torts" ? "wrap" : "low", a.face); X.breathe(a); });
  const by = (k) => M.find((a) => a.who === k);
  if (!(await C.wait(1500))) return false;
  const torts = by("torts"), girl = by("girl");
  if (torts && girl) {
    X.pose(torts, "s0", 1); X.pose(girl, "s0", -1);
    if (!(await C.wait(1300))) return false;
    X.pose(torts, "s1", 1); X.pose(girl, "s1", -1);
    if (!(await C.wait(1500))) return false;
    X.pose(torts, "wrap", 1);
  }
  const woman = by("woman");
  if (woman) X.pose(woman, "wrap", woman.face);
  if (!(await C.wait(4000))) return false;
  await X.clear();
  return true;
}
// ---- the host town's square by day
// (at the night's fire in rain the eaves reach further out, over every flame)
const houses = (w, c, wet) => [[0, c - (wet ? 38 : 54)], [c + (wet ? 38 : 54), w]];
function squareBase(X, stand = true) {
  const w = X.w, c = Math.round(w / 2);
  X.set({ houses: houses(w, c), fire: c });
  if (stand) X.fire(c, false);
  return c;
}
async function waiting(X) {
  const { C, run } = X, w = X.w, c = Math.round(w / 2), by = c - 40;
  X.set({ houses: houses(w, c), fire: c });
  // the children are drawn first: they pass behind the grandmother and the stand
  const kids = [X.person("girl", 8, 1, "none", { lit: "bare", speed: 74 }), X.person("boy", 8, 1, "none", { lit: "bare", speed: 74 })];
  X.fire(c, false);
  // she stands before the stand; the children come running, stop at her arm and go round behind
  const gran = X.person("gran", by, -1, "none", { lit: "bare" });
  kids.forEach((a) => { a.late = true; });
  await X.show();
  const ran = kids.map((a, i) => safe(async () => {
    if (!(await C.wait(600 + i * 1050))) return;
    await X.enter(a, 8, Math.max(20, by - 36));
    X.pose(gran, "take", -1); gran.el.dataset.steer = "1";
    if (!(await C.wait(500))) return;
    await X.leave(a, w - 8);
  }));
  await Promise.all(ran);
  X.pose(gran, "none", -1);
  if (C.halted) return false;
  // two women come in sweeping
  const women = [X.person("sweeper", 8, 1, "s0", { lit: "bare", speed: 60 }), X.person("sweeper", w - 8, -1, "s1", { lit: "bare", speed: 60 })];
  women.forEach((a) => { a.late = true; });
  const at = [Math.max(24, c - 112), c + 62];
  if ((await Promise.all([X.enter(women[0], 8, at[0]), X.enter(women[1], w - 8, w >= 340 ? at[1] : w - 30)])).some((g) => g === false)) return false;
  let n = 0;
  const sweep = () => { if (X.over || C.halted || run.dead) return; n++; X.pose(women[0], n % 2 ? "s1" : "s0", 1); X.pose(women[1], n % 2 ? "s0" : "s1", -1); run.later(620, sweep); };
  sweep();
  // a table is carried out from the house, a hand at each end
  if (w >= 340) {
    const end = w - 46;
    const m1 = X.person("townM", w, -1, "take", { lit: "bare", speed: 30 }), m2 = X.person("townW", w + 40, -1, "take", { lit: "bare", speed: 30 });
    const table = X.thing("table", w + 20, 0, { dy: -12 });
    [m1, m2, table].forEach((a) => { a.late = true; });
    const legs = [[m1, w - 6, end - 20], [m2, w + 24, end + 20], [table, w + 9, end]];
    legs.forEach(([a, f]) => { C.place(a, X.x(f), a === table ? X.y - 12 : X.y, -1); X.fade(a, 0, 1, 800); });
    X.pose(m1, "take", 1); X.pose(m2, "take", -1);
    const ms = (Math.max(1, w + 9 - end) / 30) * 1000;
    await Promise.all(legs.map(([a, , e]) => C.move(a.el, [C.at(a, a.x, a.y), C.at(a, X.x(e), a.y)], ms, "linear").then(() => C.place(a, X.x(e), a.y, a.d))));
    if (C.halted) return false;
    await C.move(table.el, [C.at(table, table.x, X.y - 12), C.at(table, table.x, X.y)], 700);
    C.place(table, table.x, X.y, 1);
    X.pose(m1, "low", 1); X.pose(m2, "low", -1);
    if (!(await C.wait(500))) return false;
    X.pose(m1, "none", 1); X.pose(m2, "none", -1);
  }
  if (!(await C.wait(2500))) return false;
  await X.clear();
  return true;
}
async function sticks(X) {
  const { C, run } = X, w = X.w;
  squareBase(X, w >= 340);
  const u0 = w >= 300 ? 26 : 20;
  const chop = X.person("chopper", u0, 1, "s0", { lit: "bare" });
  const block = X.thing("block", u0 + 28);
  const split = X.person("splitter", u0 + 56, -1, "s0", { lit: "bare" });
  const basket = X.thing("basket", u0 + 82, 0);
  const gran = X.person("granT", w - 28, -1, "s0", { lit: "bare" });
  const bundles = X.thing("row", w - 72, 0);
  await X.show();
  for (let n = 1; n <= 3; n++) {
    X.pose(split, "s0", -1);
    X.pose(chop, "s0", 1); X.pose(gran, "s0", -1);
    if (!(await C.wait(800))) return false;
    X.pose(chop, "s1", 1); X.pose(gran, "s1", -1);
    puff(run, X.x(u0 + 30), X.y - 12, { n: 4, spread: 10, colour: "#c9963f" });
    if (!(await C.wait(600))) return false;
    // the split stick goes from his hand into the basket
    X.pose(split, "take", 1);
    if (!(await C.wait(400))) return false;
    C.pose(basket, n, 1);
    basket.el.dataset.n = n;
    X.pose(split, "none", -1);
    if (!(await C.wait(700))) return false;
  }
  if (!(await C.wait(900))) return false;
  await X.clear();
  return true;
}
async function band(X) {
  const { C, run } = X, w = X.w;
  squareBase(X);
  await X.show();
  const list = w >= 300 ? ["trumpet", "clarinet", "tuba"] : ["trumpet", "tuba"];
  const M = list.map((who, i) => { const a = X.person(who, w, -1, "play", { lit: "bare", speed: 40 }); a.late = true; return a; });
  const playing = () => { if (X.over || C.halted || run.dead) return; M.forEach((a, i) => run.later(i * 250, () => X.note(a))); run.later(900, playing); };
  run.later(500, playing);
  const done = M.map((a, i) => C.wait(i * 900).then((ok) => ok && X.enter(a, w - 10, Math.max(20, w - 30 - (M.length - 1 - i) * 36))));
  if ((await Promise.all(done)).some((g) => g === false)) return false;
  M.forEach((a) => X.pose(a, "play", -1));
  if (!(await C.wait(6000))) return false;
  await X.clear();
  return true;
}
// Far down the road, along the slope's edge: small flames that come up one
// after another and draw slowly nearer.
function farWalk(X, x0, x1) {
  const { C } = X, W = x1 - x0, s = Math.sign(W), at = (k) => [x0 + W * k, -(RISE - 3) * k - 1];
  // on a short road three of them: they stay two body widths and more from the stand
  const near = Math.min(26, Math.abs(W) * 0.94 - 22 - 42);
  const M = (Math.abs(W) < 110 ? [0, 1, 2] : [0, 1, 2, 3]).map((i) => { const k = 0.94 - (i * 11) / Math.abs(W), [u, dy] = at(k), a = X.thing("far", u, X.P.wind ? (s < 0 ? 1 : 2) : 0, { d: -s, dy }); a.late = true; a.k = k; return a; }).reverse();
  return async () => {
    M.forEach((a, i) => run_later(X, i * 600, () => X.fade(a, 0, 1, 800)));
    await Promise.all(M.map((a) => { const [u, dy] = at(a.k - near / Math.abs(W)); return C.move(a.el, [C.at(a, a.x, a.y), C.at(a, X.x(u), X.y + dy)], 8000, "linear").then(() => C.place(a, X.x(u), X.y + dy, -s)); }));
    return !C.halted;
  };
}
async function grandmothers(X) {
  const { C } = X, w = X.w, c = Math.round(w / 2), x0 = c + 30;
  X.set({ houses: [[0, c - 54]], fire: c, road: [x0, w] });
  X.fire(c, false);
  const n = 3, at = w < 300 ? 28 : 48, step = w < 300 ? 23 : 26;
  const G = Array.from({ length: n }, (_, i) => X.person(GRANS[i], at + i * step, 1, "none", { lit: "bare" }));
  X.thing("basket", w < 300 ? 8 : 18, 3);
  if (w >= 300) X.thing("basket", 48 + n * 26, 3);
  const far = farWalk(X, x0, w);
  await X.show();
  G.forEach((a) => X.breathe(a, 3400, 900));
  if (!(await C.wait(2000))) return false;
  if (!(await far())) return false;
  if (C.halted) return false;
  await X.clear();
  return true;
}
const run_later = (X, ms, fn) => X.run.later(ms, () => { if (!X.C.halted && !X.over) fn(); });

// ---- night: the walk comes into the square
async function arrival(X) {
  const { C, P } = X, w = X.w, A = arrivalOf(w), c = A.c, hw = P.wet ? 32 : 54;
  // in rain the eaves reach the palm roof, so the lit sticks stay dry
  X.set({ houses: [[0, c - hw], [c + hw, w]], fire: c, roof: P.wet ? c : null });
  const speed = Math.max(54, w / 5.6);
  const G = A.grans.map(({ who, x }) => X.person(who, x, 1, "none", { lit: "bare", speed }));
  const M = A.walk.map(({ who, x, first }) => { const a = X.person(who, w, -1, "st", { lit: walkLit(P, who), speed }); a.late = true; a.to = x; a.first = first; return a; });
  const by = (k) => M.find((a) => a.who === k);
  // the walk comes in from the right; no flame of it ever comes near the unlit stand
  X.fire(c, false);
  await X.show();
  M.forEach((a) => X.breathe(a, 2800));
  const now = M.filter((a) => a.first);
  const ins = X.fileIn(now, w - 10, (a) => a.to);
  const first = ins.then(async () => {
    if (!(await C.wait(300))) return;
    X.pose(M[0], "bow", -1); X.pose(G[0], "bow", 1);
    await C.wait(2400);
    X.pose(M[0], "st", -1); X.pose(G[0], "none", 1);
  });
  if ((await ins).some((g) => g === false)) return false;
  now.forEach((a) => { if (a !== M[0]) X.pose(a, "st", -1); });
  await first;
  const elder = by("elder"), carrier = by("carrier");
  X.pose(elder, "lift", -1); if (!(await C.wait(600))) return false; X.pose(elder, "st", -1);
  if (!(await C.wait(900))) return false;
  // in rain only the large torch burns: under the eaves each lights the next from it
  const pass = async (p, q) => {
    X.pose(p, "st", 1); X.pose(q, "st", -1);
    if (!(await C.wait(700))) return false;
    X.light(q, true);
    if (!(await C.wait(600))) return false;
    X.pose(p, "st", -1); X.pose(q, "st", -1);
    return true;
  };
  const chain = ["carrier", "woman", "girl", "father"].map(by).filter(Boolean);
  const light = async (ready) => { for (let i = 1; i < chain.length; i++) if (!chain[i].lit && ready(chain[i])) { if (!(await pass(chain[i - 1], chain[i]))) return false; } return true; };
  if (!(await light((a) => a.first))) return false;
  // the grandmothers and the copaleras go along behind the file, under the
  // eaves, to its far end: one of them stops there with the basket; the walk moves up
  const keeper = G[G.length - 1], cops = M.filter((a) => a.who === "cop").reverse();
  const go = (a, u) => (u == null ? X.leave(a, w - 4) : X.walk(a, u).then((ok) => { if (ok) X.pose(a, a.who === "cop" ? "st" : "none", -1); return ok; }));
  const along = [go(keeper, A.keeper), ...G.slice(0, -1).map((a) => go(a, A.stay[a.who])), ...cops.map((a, i) => go(a, A.stay.cops[1 - i]))];
  const line = [elder, ...chain];
  const ups = line.map((a, i) => C.wait(a.first ? 900 : 900 + i * 400).then((ok) => ok && (a.first ? X.walk(a, A.up[a.who]) : X.enter(a, w - 10, A.up[a.who]))).then((ok) => { if (ok) X.pose(a, "st", -1); return ok; }));
  // a townswoman comes to her side from the street
  const town = X.person("townW", w - 6, -1, "none", { lit: "bare", speed });
  town.late = true;
  const comes = Promise.all([...along, ...ups]).then(() => X.enter(town, w - 6, A.town + 10));
  if ((await Promise.all([...along, ...ups, comes])).some((g) => g === false)) return false;
  if (!(await light(() => true))) return false;
  // the last sticks out of the basket, and the flame from the walk, tip to
  // tip, from hand to hand along the square
  X.pose(town, "take", 1); X.pose(keeper, "give", -1);
  if (!(await C.wait(1000))) return false;
  // the last stick is her own: the basket is empty
  keeper.who = "granE"; X.light(keeper, false); X.pose(keeper, "st", -1); keeper.el.dataset.empty = "1";
  X.light(town, false);
  if (!(await X.walk(town, A.town))) return false;
  const touch = async (p, q, d) => {
    X.pose(p, "reach", d); X.pose(q, "reach", -d);
    if (!(await C.wait(900))) return false;
    X.light(q, true);
    return C.wait(900);
  };
  const giver = chain[chain.length - 1];
  if (!(await touch(giver, town, 1))) return false;
  X.pose(giver, "st", -1);
  if (!(await touch(town, keeper, 1))) return false;
  X.pose(town, "st", -1); X.pose(keeper, "st", -1);
  if (!(await C.wait(2200))) return false;
  await X.clear();
  return true;
}
// ---- the New Fire
async function newFire(X) {
  const { C, P, run } = X, w = X.w, R = ringOf(w, P.wind);
  X.set({ houses: houses(w, R.c, P.wet).filter(([a, b]) => b - a > 30), fire: R.c, roof: P.wet ? R.c : null });
  X.fire(R.c, true);
  const put = (side, d) => side.map((s) => X.person(s.who, s.x, d, "st", { lit: !KINDS[s.who]?.horn }));
  const left = put(R.L, 1), right = put(R.R, -1), all = [...left, ...right];
  await X.show();
  all.forEach((a, i) => X.breathe(a, 3600, 500 + (i % 4) * 400));
  const elder = all.find((a) => a.who === "elder"), mg = all.find((a) => a.who === "mgirl");
  const grans = all.filter((a) => isGran(a.who)), horns = all.filter((a) => KINDS[a.who]?.horn);
  horns.forEach((a) => X.pose(a, "none"));
  const beat = (n) => { X.run.stage.dataset.beat = n; };
  beat(2);
  if (!(await C.wait(5000))) return false;
  beat(4);
  if (elder) X.pose(elder, "lift");
  if (!(await C.wait(1400))) return false;
  if (elder) X.pose(elder, "st");
  if (!(await C.wait(700))) return false;
  grans.forEach((a) => X.pose(a, "bow"));
  if (!(await C.wait(900))) return false;
  all.forEach((a) => { if (!isGran(a.who) && !KINDS[a.who]?.horn) X.pose(a, "bow"); });
  if (!(await C.wait(2000))) return false;
  beat(5);
  all.forEach((a) => { if (!KINDS[a.who]?.horn) X.pose(a, "st"); });
  if (mg) X.pose(mg, "up");
  if (!(await C.wait(5000))) return false;
  beat(6);
  const play = () => { if (X.over || C.halted || run.dead) return; horns.forEach((a, i) => run.later(i * 300, () => X.note(a))); run.later(1100, play); };
  horns.forEach((a) => X.pose(a, "play"));
  if (horns.length) play(); // no notes where no player stands
  if (!(await C.wait(1500))) return false;
  // the ring loosens: people turn to each other and clasp hands, the sticks
  // kept up where they were, clear of both
  const side = (M) => M.filter((a) => a !== mg && !(a.who === "father" && mg) && !KINDS[a.who]?.horn);
  const father = all.find((a) => a.who === "father");
  if (mg && father) { X.pose(mg, "clasp"); X.pose(father, "clasp"); }
  for (const S of [left, right]) {
    const M = S.filter((a) => !KINDS[a.who]?.horn), rest = side(M);
    for (let i = 0; i + 1 < rest.length; i += 2) {
      const [p, q] = [rest[i], rest[i + 1]]; // p stands nearer the fire and turns round
      if (Math.abs(p.u - q.u) > 38) { i--; continue; }
      X.pose(p, "turned", -p.d); X.light(p); X.pose(q, "clasp");
    }
  }
  if (!(await C.wait(5000))) return false;
  await X.clear();
  return true;
}
// ---- later: the song under the eaves
async function song(X) {
  const { C, P, run } = X, w = X.w, c = fireAt(w, P.wind);
  const storm = P.storm;
  const door = storm ? w - 46 : null;
  X.set({ houses: houses(w, c, P.wet), fire: c, roof: P.wet ? c : null, door });
  X.fire(c, true);
  const spots = P.wind // all on the windward side, as round the fire before
    ? [["woman", c + GAP + 30, -1, "sing"], ["man", c + GAP + 66, -1, "sing"], ["father", c + GAP + 124, -1, "sit"], ["gran", c + GAP + 182, -1, "sit"], ["townW", c + GAP + 240, -1, "sit"], ["townM", c + GAP + 298, -1, "sit"]]
    : w < 300
    ? [["woman", c - GAP, 1, "sing"], ["man", Math.max(14, c - GAP - 30), 1, "sing"], ["father", c + GAP + 4, -1, "sit"], ["gran", c + GAP + 34, -1, "sit"]]
    : w >= 440 ? [["woman", c - GAP - 2, 1, "sing"], ["man", c - GAP - 60, 1, "sing"], ["father", c + GAP + 4, -1, "sit"], ["gran", c + GAP + 75, -1, "sit"], ["townW", c - GAP - 127, 1, "sit"], ["townM", c + GAP + 133, -1, "sit"]]
    : [["woman", c - GAP, 1, "sing"], ["man", c - GAP - 36, 1, "sing"], ["father", c + GAP + 14, -1, "sit"], ["gran", c + GAP + 58, -1, "sit"], ["townW", c - GAP - 74, 1, "sit"], ["townM", c + GAP + 96, -1, "sit"]];
  // in a storm the song is indoors: the two singers in the doorway, one listener under the other eaves
  if (storm) spots.splice(0, spots.length, ["woman", door - 20, 1, "sing"], ["townM", door + 18, -1, "sing"], ["gran", c - GAP - 20, 1, "sit"]);
  const used = [];
  const sits = [];
  for (const [who, u, d, pose] of spots) {
    if (u < 14 || u > w - 12 || used.some((v) => Math.abs(v - u) < 28)) continue;
    used.push(u);
    const a = X.person(who, u, d, pose, { lit: "bare", indoor: storm && pose === "sing" });
    a.indoor = storm && pose === "sing";
    sits.push(a);
  }
  const rest = w >= 420 && !P.wind && Math.min(...used) >= 46 ? X.person("trumpet", 16, 1, "none", { lit: "bare" }) : null;
  X.plant(plantedOf(w, [...sits, ...(rest ? [rest] : [])].map((a) => [a.who, a.u, a.d]), c));
  await X.show();
  sits.forEach((a, i) => { if (!a.indoor) X.breathe(a, 3800, 800 + i * 500); });
  const singers = sits.filter((a) => a.el.dataset.pose === "sing");
  let n = 0;
  const sing = () => { if (X.over || C.halted || run.dead) return; const a = singers[n % singers.length]; if (a) X.note(a, 10, 30 + (n % 2) * 10); n++; run.later(700, sing); };
  run.later(500, sing);
  if (!(await C.wait(11000))) return false;
  await X.clear();
  return true;
}

// ---- where there is no card wide enough: the bottom of the screen, or two walkers on a narrow card
async function edgeScene(X, scene) {
  const { C, P, run } = X, w = X.w;
  if (scene === "road") return road(X);
  if (scene === "road-dawn") return dawn(X);
  if (scene === "arrival") {
    const G = [w - 20, w - 42, w - 64].map((u, i) => X.person(GRANS[2 - i], u, -1, "none", { lit: "bare" }));
    await X.show();
    const who = ["cop", "cop", "elder", "carrier", "woman", "girl", "father"];
    const gaps = [0, 34, 70, 110, 146, 180, 214];
    const speed = Math.max(44, w / 7);
    const M = who.map((k, i) => { const a = X.person(k, 10, 1, "st", { lit: walkLit(P, k), speed }); a.late = true; a.to = w - 104 - gaps[i]; return a; }).filter((a) => a.to >= 16);
    M.forEach((a) => X.breathe(a));
    if ((await X.fileIn(M, 8, (a) => a.to)).some((g) => g === false)) return false;
    M.forEach((a) => X.pose(a, "st", 1));
    X.pose(M[0], "bow", 1); X.pose(G[2], "bow", -1);
    if (!(await C.wait(2600))) return false;
    X.pose(M[0], "st", 1); X.pose(G[2], "none", -1);
    if (!(await C.wait(3000))) return false;
    await X.clear();
    return true;
  }
  if (scene === "new-fire" || scene === "song") {
    // everybody looks to one side, where a warm steady glow comes in
    const a = X.set({});
    a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(150, w + 6, X.t.blank.h - 24, { opacity: 0.9, attrs: 'data-part="glow"' }));
    const who = ["gran", "woman", "man", "girl", "gran2", "townW", "father", "carrier", "elder", "townM"];
    let u = w - 44;
    const sitting = (i) => scene === "song" && i % 2 === 0; // with room for a planted stick before each of them
    const M = who.map((k, i) => { if (i) u -= sitting(i) ? 2 * (HAND + TIP) + (REACH_B[who[i - 1]] || 15) + (REACH_F[k] || 15) : back(who[i - 1]) + front(k); return [k, u, i]; }).filter(([, x]) => x >= 16)
      .map(([k, x, i]) => X.person(k, x, 1, sitting(i) ? (i < 4 ? "sing" : "sit") : "st", { lit: sitting(i) ? "bare" : true }));
    if (scene === "song") X.plant(plantedOf(w, M.map((p) => [p.who, p.u, 1])));
    await X.show();
    M.forEach((p, i) => X.breathe(p, 3600, 500 + (i % 3) * 600));
    let n = 0;
    const sing = () => { if (X.over || C.halted || run.dead) return; const p = M[n % 2 ? 0 : 2]; if (p) X.note(p); n++; run.later(800, sing); };
    if (scene === "song") sing();
    if (!(await C.wait(11000))) return false;
    await X.clear();
    return true;
  }
  if (scene === "grandmothers") X.set({ road: [130, 0] });
  // by day the grandmothers wait, and split sticks lie in a row
  const G = [w - 20, w - 46, w - 72].map((u, i) => X.person(GRANS[2 - i], u, -1, "none", { lit: "bare" }));
  X.thing("basket", w - 104, 3);
  X.thing("row", w - 150, 0);
  X.thing("row", w - 214, 0);
  const far = scene === "grandmothers" ? farWalk(X, 130, 0) : null;
  if (scene === "band") ["trumpet", "tuba"].forEach((k, i) => X.person(k, 30 + i * 38, 1, "play", { lit: "bare" }));
  await X.show();
  if (far && !(await C.wait(1500).then((ok) => ok && far()))) return false;
  if (!(await C.wait(far ? 800 : 9000))) return false;
  await X.clear();
  return true;
}
async function pairScene(X) {
  const { C, ctx } = X, w = X.w, night = ctx.phase === "night" || ctx.phase === "dusk" || ctx.phase === "dawn";
  const lit = night ? true : "bare", pose = night ? "st" : "none"; // no flames in the bright day
  const M = [X.person("woman", Math.max(20, w / 2 - 26), 1, pose, { lit }), X.person("man", Math.min(w - 20, w / 2 + 16), 1, pose, { lit })];
  await X.show();
  M.forEach((a) => X.breathe(a));
  if (!(await C.wait(9000))) return false;
  await X.clear();
  return true;
}

const SCENES = { road, "road-dawn": dawn, waiting, sticks, band, grandmothers, arrival, "new-fire": newFire, song };
// the widest card with room over it for the people and the eaves
function cardFor(run) {
  const st = run.kk || (run.kk = {});
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 78 && c.top < innerHeight * 0.96);
  const had = st.el && cards.find((c) => c.el === st.el);
  if (had) return had;
  const cost = (c) => inkCost(c, c.left, c.width, 70);
  const order = cards.slice().sort((a, b) => (Math.abs(b.width - a.width) > 12 ? b.width - a.width : cost(a) - cost(b)));
  const best = blankFirst(order, { w: 200, up: 70 })[0] || null;
  st.el = best && best.el;
  return best;
}
async function kurhikuaeri(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "kkDate");
  const scene = nextScene(ctx, D.st), key = recordKey(ctx);
  let card = cardFor(run);
  const layout = card ? layoutOf(card.width, innerWidth) : "edge";
  if (layout === "edge") card = null;
  const leg = card ? cardLeg(card, 1, 0) : edgeLeg(1, 0);
  return castPass(run, { legs: card ? [leg] : null, stand: POSE.st }, async (C) => {
    const X = stageOf(run, ctx, C, leg, card);
    run.stage.dataset.scene = scene; run.stage.dataset.layout = layout; delete run.stage.dataset.beat;
    diaryMark(D, key, (D.st[key] || 0) + 1);
    try {
      if (layout === "edge") return await edgeScene(X, scene);
      if (layout === "pair") return await (scene === "road" ? road(X) : pairScene(X));
      return await SCENES[scene](X);
    } finally { X.over = true; }
  });
}

defineSeason({
  id: "kurhikuaeri-kuinchekua-mx",
  name: "Kurhíkuaeri K'uínchekua",
  since: "0.3.7",
  aka: ["Año Nuevo Purépecha", "Fuego Nuevo"],
  cultures: ["mexico"],
  date: DATE.fixed(2, 1),
  region: ["Michoacán", "P'urhépecha communities"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: kurhikuaeri,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "the elder with the staff", select: '[data-sf-actor="elder"]' },
  },
  internals: { ART, THINGS, KINDS, POSES, POSE, KK_PAL, VARIANTS, sceneOf, nextScene, recordKey, planOf, variantOf, layoutOf, ringOf, arrivalOf, fireAt, isGran, front, back, flamesOf, person, motherGirl, setHtml, fileOf, walkLit, stageOf, SCENES, edgeScene, pairScene, lookOpts, GAP, GW, GH },
});
