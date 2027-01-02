// candelaria-de-tlacotalpan-mx: La Candelaria de Tlacotalpan, 31 January to 2 February, Veracruz (riders, son jarocho players and the fandango, the dawn song, and the Virgin's boat far out on the river)
//
// The image of the Virgin is shown only far off on the river, small, still and
// without a face. No animals are run, no fireworks, no drink, no church inside,
// no dress of a region: everybody is in plain light clothes. In a storm the
// boat stays tied up under the trees of the far bank.

// ---- art: one character per pixel
const TL_PAL = {
  ...PAL,
  s: "#b97a50", S: "#9a6240", k: "#241a14", m: "#6e342c", h: "#2b1b14", H: "#b9b4ac", a: "#5a3522",
  W: "#f6f2e8", w: "#d5cdbb", V: "#cfe0ee", v: "#9fbad4", t: "#d9c59c", T: "#ab9369", r: "#eab9b2", R: "#c4827e", q: "#f3e29a", Q: "#cdb660", p: "#cfe6c2", P: "#99bd8c",
  y: "#e6c66a", Y: "#b08c38", c: "#8d5c77", C: "#6a4059", j: "#7c90a6", J: "#c98a45", i: "#8a5526", x: "#a9713f", X: "#754a27", z: "#4a3424",
  D: "#93a886", d: "#66795c", F: "#d94b74", f: "#f2a53a", n: "#fbfaf6", E: "#4f8a45", e: "#36612f", L: "#3b2c28",
  B: "#8a5a34", b: "#5f3d24", O: "#a4522c", G: "#b9bac0", g: "#86878f", M: "#eef6ff", N: "#8fa3b8", l: "#7fa1c8",
  // water, walls, shade and fog: drawn see-through by the element's opacity
  1: "#8a6337", 2: "#b48a5a", 3: "#d6b98a", 4: "#6aa351", 5: "#8d744c",
  6: "#f08fb0", 7: "#79b4e8", 8: "#f2cc55", 9: "#7fc47f", 0: "#e6dfce", K: "#2a2a3a", I: "#d4dce6", "%": "#2f6fb0",
};

const FW = 24, FH = 28, CX = 11;
// who wears what
const CAST = {
  old: { hair: "H", shirt: "W", sh: "w", low: "T", hat: 1 },
  singer: { hair: "h", shirt: "W", sh: "w", low: "r", skirt: 1, long: 1 },
  young: { hair: "h", shirt: "V", sh: "v", low: "t", hat: 1 },
  girl: { hair: "h", shirt: "q", sh: "Q", low: "q", skirt: 1, long: 1, kid: 1 },
  dancerW: { hair: "h", shirt: "W", sh: "w", low: "p", skirt: 1, long: 1, heel: 1 },
  dancerM: { hair: "h", shirt: "p", sh: "P", low: "t", heel: 1 },
  dancer2W: { hair: "a", shirt: "r", sh: "R", low: "V", skirt: 1, long: 1, heel: 1 },
  dancer2M: { hair: "h", shirt: "W", sh: "w", low: "T", heel: 1 },
  folkA: { hair: "h", shirt: "V", sh: "v", low: "t", hat: 1 },
  folkB: { hair: "a", shirt: "r", sh: "R", low: "w", skirt: 1, long: 1, hat: 1 },
  folkC: { hair: "h", shirt: "p", sh: "P", low: "T", hat: 1 },
  folkD: { hair: "H", shirt: "W", sh: "w", low: "v", skirt: 1, hat: 1 },
  folkE: { hair: "h", shirt: "q", sh: "Q", low: "t" },
  folkF: { hair: "a", shirt: "W", sh: "w", low: "r", skirt: 1, long: 1, hat: 1 },
  child: { hair: "h", shirt: "r", sh: "R", low: "v", kid: 1 },
};

// a straight arm or sleeve from the shoulder through the elbow to the hand
function tlArm(g, sh, el, hand, ch) {
  line(g, sh[0], sh[1], el[0], el[1], ch);
  line(g, el[0], el[1], hand[0], hand[1], ch);
  line(g, sh[0], sh[1] + 1, el[0], el[1] + 1, ch);
}
// rows drawn onto a grid, changed in place
const tlStamp = (g, rows, dx, dy) => rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") px(g, x + dx, y + dy, ch); }));
const tlHand = (g, x, y) => { for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(g, x + i, y + j, "s"); };
// a jarana, small and narrow, body on the chest and the neck up and forward
function tlJarana(g, x, y) {
  const [D, H] = pen(g);
  H(x - 1, x + 1, y - 1, "J"); H(x - 2, x + 2, y, "J"); H(x - 1, x + 1, y + 1, "J"); H(x - 2, x + 2, y + 2, "J"); H(x - 1, x + 1, y + 3, "i");
  D(x, y + 1, "k");
  for (let k = 0; k < 6; k++) { D(x + 2 + k, y - 1 - Math.floor(k * 0.8), "i"); D(x + 2 + k, y - 2 - Math.floor(k * 0.8), "X"); }
  D(x + 8, y - 6, "X"); D(x + 8, y - 7, "X");
}

// the same hanging from its strap, level at the waist, both hands free
function tlHung(g, x, y) {
  const [D, H] = pen(g);
  line(g, x + 5, y - 5, x - 1, y - 1, "z");
  H(x - 1, x + 1, y - 1, "J"); for (const j of [0, 1, 2]) H(x - 3, x + 2, y + j, "J"); H(x - 2, x + 1, y + 3, "i"); D(x, y + 1, "k");
  for (let k = 0; k < 7; k++) { const j = y + 1 - Math.floor(k / 3); D(x + 3 + k, j, "X"); D(x + 3 + k, j + 1, "i"); }
  D(x + 9, y - 2, "X");
}
// a straw hat in the hand: its crown up, its brim 7 wide from x
function tlHat(g, x, y) {
  const [, H] = pen(g);
  H(x + 2, x + 4, y - 3, "y"); H(x + 1, x + 5, y - 2, "y"); H(x + 1, x + 5, y - 1, "Y"); H(x, x + 6, y, "y");
}

// One figure facing right, feet on the bottom row. p: legs, arms, mouth, eyes,
// head [dx, dy], back (seen from behind), jar ("back": slung), hat (false: none),
// coat (cold), cape (rain).
function tlFig(who, p = {}) {
  const o = CAST[who], g = grid(FW, FH), [D, H, V] = pen(g), floor = FH - 1, kid = !!o.kid;
  const legs = p.legs || "stand", sit = legs === "sit", crouch = legs === "crouch", drop = sit ? (kid ? 0 : 3) : crouch ? (kid ? 3 : 6) : 0;
  const top = (kid ? 18 : 13) + drop + (o.skirt && !kid ? 1 : 0) - (p.shrug || 0), hip = (kid ? 22 : 19) + drop, cx = CX;
  const [hdx, hdy] = p.head || [0, 0], hx = cx + hdx, hy = top - 7 + hdy;
  const shoe = o.heel ? "k" : "z";
  // legs
  if (legs === "ride") {
    for (const d of [-1, 1]) { line(g, cx + d, hip, cx + d * 5, hip + 1, o.low); line(g, cx + d, hip + 1, cx + d * 5, hip + 2, o.low); line(g, cx + d * 5, hip + 1, cx + d * 5, hip + 5, o.low); H(cx + d * 5 - (d < 0 ? 1 : 0), cx + d * 5 + (d > 0 ? 1 : 0), hip + 6, shoe); }
  } else if (crouch) {
    // knees up in front, the feet under them
    for (const s of [0, 1]) { line(g, cx - 2, hip + s, cx + 5, hip - 2 + s, o.low); line(g, cx + 4 + s, hip - 2, cx + 2 + s, floor - 1, o.low); }
    H(cx - 4, cx + 1, hip + 1, o.low);
    H(cx + 1, cx + 5, floor, shoe);
  } else if (sit) {
    for (const s of [0, 1]) { line(g, cx - 2, hip + s, cx + 5, hip + s, o.low); line(g, cx + 4 + s, hip, cx + 4 + s, floor - 1, o.low); }
    H(cx + 4, cx + 7, floor, shoe);
  } else {
    const set = { stand: [[-2, -2, 0], [2, 2, 0]], a: [[-2, -4, 0], [2, 4, 0]], b: [[-1, 1, 1], [1, 0, 0]], stampA: [[-2, -3, 3], [2, 2, 0]], stampB: [[-2, -2, 0], [2, 4, 3]] }[legs];
    set.forEach(([from, to, up]) => {
      const foot = floor - up;
      for (const s of [0, 1]) line(g, cx + from + s - 1, hip, cx + to + s - 1, foot - 1, o.skirt ? "s" : o.low);
      H(cx + to - 1, cx + to + 1, foot, shoe);
      if (o.heel) D(cx + to - 1, foot - 1, shoe);
    });
    if (o.skirt) for (let y = hip; y <= floor - 3; y++) { const w = 3 + Math.floor((y - hip) / 2); H(cx - w, cx + w, y, o.low); D(cx - 1, y, o.sh); }
  }
  // body
  for (let y = top; y <= hip; y++) { H(cx - 3, cx + 3, y, o.shirt); D(cx - 3, y, o.sh); }
  H(cx - 3, cx + 3, hip, o.skirt ? o.sh : "a");
  if (p.coat) {
    if (o.skirt) { for (let y = top; y <= top + 4; y++) { H(cx - 4, cx - 2, y, "c"); H(cx + 2, cx + 4, y, "c"); } H(cx - 1, cx + 1, top + 3, "C"); H(cx - 1, cx + 1, top + 4, "C"); }
    else { for (let y = top; y <= hip; y++) { H(cx - 4, cx - 1, y, "j"); H(cx + 1, cx + 4, y, "j"); } }
  }
  // from behind: round shoulders, a short hem, the legs below it
  if (p.cape && p.back) { H(cx - 3, cx + 3, top, "D"); for (let y = top + 1; y <= hip; y++) H(cx - 4, cx + 4, y, "D"); H(cx - 5, cx + 5, hip + 1, "D"); for (const x of [-3, 0, 3]) D(cx + x, hip + 1, "d"); }
  else if (p.cape) { for (let y = top; y <= hip + 3; y++) { const w = 3 + Math.floor((y - top + 2) / 3); H(cx - w, cx + w, y, "D"); D(cx - w, y, "d"); D(cx, y, "d"); } }
  // head
  // a jarana slung on the back: from behind all of it shows; from the front
  // its neck stands up over one shoulder and its foot shows at the other hip
  if (p.jar === "back") {
    if (p.back) tlJarana(g, cx - 5, top + 2);
    else { line(g, cx - 3, top, cx - 7, top - 6, "i"); line(g, cx - 4, top, cx - 8, top - 6, "X"); H(cx - 9, cx - 7, top - 7, "X"); for (let y = hip - 1; y <= hip + 1; y++) H(cx + 4, cx + 6, y, "J"); }
  }
  const hw = kid ? 2 : 3;
  for (let y = hy; y <= hy + 5; y++) H(hx - hw, hx + hw, y, "s");
  H(hx - hw + 1, hx + hw - 1, hy + 6, "s");
  if (p.back) {
    for (let y = hy; y <= hy + 4; y++) H(hx - hw, hx + hw, y, o.hair);
    H(hx - hw + 1, hx + hw - 1, hy + 5, o.hair);
    if (!p.cape) { D(hx - hw - 1, hy + 3, "s"); D(hx + hw + 1, hy + 3, "s"); }
    if (o.long) { for (let y = hy + 4; y <= hy + 9; y++) H(hx - 2, hx + 2, y, o.hair); }
  } else {
    H(hx - hw, hx + hw, hy, o.hair); V(hx - hw, hy, hy + 3, o.hair); D(hx - hw + 1, hy + 1, o.hair);
    if (o.long) { V(hx - hw, hy + 1, hy + 8, o.hair); V(hx - hw - 1, hy + 2, hy + 7, o.hair); }
    const ey = hy + 3 + (p.eyes === "down" ? 1 : p.eyes === "glad" ? -1 : 0);
    if (p.eyes === "shut" || p.eyes === "glad") { H(hx - 1, hx, ey, "a"); H(hx + 2, hx + 2, ey, "a"); }
    else { D(hx, ey, "k"); D(hx + 2, ey, "k"); }
    if (p.mouth === "o") { D(hx + 1, hy + 5, "k"); D(hx + 2, hy + 5, "k"); }
    else if (p.mouth === "laugh") { H(hx, hx + 2, hy + 4, "k"); H(hx, hx + 2, hy + 5, "m"); }
    else if (p.mouth === "grin") { D(hx, hy + 4, "m"); H(hx + 1, hx + 2, hy + 5, "m"); }
    else H(hx + 1, hx + 2, hy + 5, "m");
  }
  // the ribbon, bright in combed hair
  if (who === "girl" && !p.back) { D(hx - hw - 1, hy, "r"); D(hx - hw - 2, hy - 1, "F"); D(hx - hw - 2, hy + 1, "F"); }
  // a round hood; from behind it is all cloth, narrower than the shoulders
  if (p.cape && who !== "child" && p.back) { H(hx - 1, hx + 1, hy - 2, "D"); H(hx - 2, hx + 2, hy - 1, "D"); for (let y = hy; y <= hy + 5; y++) H(hx - 3, hx + 3, y, "D"); H(hx - 2, hx + 2, hy + 6, "d"); D(hx - 3, hy + 5, "d"); D(hx + 3, hy + 5, "d"); }
  else if (p.cape && who !== "child") { H(hx - hw + 1, hx + hw - 1, hy - 2, "D"); H(hx - hw, hx + hw, hy - 1, "D"); V(hx - hw - 1, hy, hy + 5, "D"); V(hx + hw + 1, hy, hy + 5, "D"); H(hx - hw, hx + hw, hy, "d"); }
  else if (o.hat && p.hat !== false) { H(hx - 2, hx + 2, hy - 3, "y"); H(hx - 3, hx + 3, hy - 2, "y"); H(hx - 3, hx + 3, hy - 1, "Y"); H(hx - 5, hx + 5, hy, "y"); H(hx - 5, hx + 5, hy + 1, p.back ? "Y" : "y"); }
  // the hat hung on the back while both hands are busy
  if (p.hatBack && o.hat && !p.cape) { H(cx - 3, cx + 3, top + 2, "y"); for (let y = top + 3; y <= top + 6; y++) H(cx - 4, cx + 4, y, "y"); H(cx - 3, cx + 3, top + 7, "y"); H(cx - 1, cx + 1, top + 4, "Y"); H(cx - 1, cx + 1, top + 5, "Y"); }
  // arms
  const sh = [cx + 2, top + 1], shf = [cx - 3, top + 1], sl = p.coat && !o.skirt ? "j" : p.cape ? "d" : o.shirt === "W" ? "w" : o.sh;
  const arms = p.arms || "down";
  const strum = arms === "strum0" || arms === "strum1", neck = arms === "neck0" || arms === "neck1";
  if (strum || arms === "tune") {
    const jx = cx, jy = top + 3;
    tlArm(g, shf, [cx - 6, top + 4], [jx - 2, jy + (arms === "strum1" ? 3 : 0)], sl);
    tlJarana(g, jx, jy);
    tlArm(g, sh, [cx + 6, top + 4], [jx + 5, jy - 3], sl);
    tlHand(g, jx + 5, jy - 4);
    tlHand(g, jx - 1, jy + (arms === "strum1" ? 2 : arms === "tune" ? 1 : -1));
    if (arms === "strum1") { D(jx - 4, jy + 2, "N"); D(jx - 4, jy + 4, "N"); D(jx - 5, jy + 3, "N"); }
  } else if (neck) {
    // the jarana lifted, its neck pointed up and tipped
    const t = arms === "neck1" ? 2 : 0;
    tlJarana(g, cx - 1 + t, top - 1);
    tlArm(g, shf, [cx - 5, top + 3], [cx - 3 + t, top], sl); tlHand(g, cx - 3 + t, top);
    tlArm(g, sh, [cx + 6, top + 3], [cx + 5 + t, top - 5], sl); tlHand(g, cx + 5 + t, top - 5);
  } else if (arms === "bkst0" || arms === "bkst1") {
    // seen from behind: the neck shows past the shoulder, the elbow strums
    const t = arms === "bkst1" ? 3 : 0;
    for (let k = 0; k < 7; k++) { D(cx + 4 + k, top + 2 - Math.floor(k * 0.8), "i"); D(cx + 4 + k, top + 1 - Math.floor(k * 0.8), "X"); }
    H(cx - 8, cx - 5, top + 4, "J"); H(cx - 8, cx - 4, top + 5, "J"); H(cx - 7, cx - 5, top + 6, "i");
    tlArm(g, sh, [cx + 7, top + 3], [cx + 9, top - 2], sl); tlHand(g, cx + 9, top - 3);
    tlArm(g, shf, [cx - 8, top + 2 + t], [cx - 5, top + 6], sl); tlHand(g, cx - 5, top + 6);
  } else if (arms === "raise") {
    tlArm(g, sh, [cx + 5, top - 7], [cx + 10, top - 9], sl); tlHand(g, cx + 10, top - 11);
    tlArm(g, shf, [cx - 5, top + 3], [cx - 5, top + 5], sl); tlHand(g, cx - 5, top + 5);
  } else if (arms === "hatUp") {
    tlArm(g, sh, [cx + 7, top - 1], [cx + 4, top - 6], sl); tlHand(g, cx + 3, top - 7);
    tlArm(g, shf, [cx - 4, top + 3], [cx - 4, hip - 1], sl); tlHand(g, cx - 4, hip - 1);
  } else if (arms === "hatHeld") {
    // the hat at the side, held by its brim
    tlArm(g, sh, [cx + 4, top + 3], [cx + 4, top + 6], sl);
    tlArm(g, shf, [cx - 4, top + 3], [cx - 4, hip - 1], sl); tlHand(g, cx - 4, hip - 1);
    tlHat(g, cx + 4, top + 9); tlHand(g, cx + 4, top + 7);
  } else if (arms === "umb" || arms === "umbHat") {
    tlArm(g, sh, [cx + 6, top + 3], [cx + 6, top], sl); tlHand(g, cx + 6, top - 1);
    if (arms === "umbHat") {
      tlArm(g, shf, [cx - 5, top + 3], [cx - 5, top + 6], sl); tlHat(g, cx - 10, top + 9); tlHand(g, cx - 5, top + 7);
    } else { tlArm(g, shf, [cx - 4, top + 3], [cx - 4, hip - 1], sl); tlHand(g, cx - 4, hip - 1); }
  } else if (arms === "reach" || arms === "reach2") {
    const up = arms === "reach2" ? 3 : 0;
    tlArm(g, sh, [cx + 6, top + 3], [cx + 9, top + 3 - up], sl); tlHand(g, cx + 9, top + 2 - up);
    tlArm(g, shf, [cx - 1, top + 4], [cx + 5, top + 5 - up], sl); tlHand(g, cx + 5, top + 4 - up);
  } else if (arms === "blow") {
    tlHung(g, cx - 2, top + 5);
    tlArm(g, sh, [cx + 6, top + 4], [cx + 5, top + 1], sl); tlArm(g, shf, [cx - 3, top + 5], [cx + 2, top + 2], sl);
    tlHand(g, cx + 3, top + 1); tlHand(g, cx + 5, top + 1);
  } else if (arms === "fan" || arms === "fan2") {
    const t = arms === "fan2" ? 2 : 0;
    tlArm(g, sh, [cx + 6, top + 4], [cx + 6 + t, top + 1], sl); tlHand(g, cx + 6 + t, top);
    for (let k = 0; k < 4; k++) H(cx + 6 + t - k, cx + 7 + t + k, top - 2 - k, k % 2 ? "F" : "q");
    // the other hand: at the hat, with the hat in it, or down
    if (p.other === "up") { tlArm(g, shf, [cx - 7, top - 1], [cx - 4, top - 6], sl); tlHand(g, cx - 4, top - 7); }
    else if (p.other === "hat") { tlArm(g, shf, [cx - 5, top + 3], [cx - 5, top + 6], sl); tlHat(g, cx - 10, top + 9); tlHand(g, cx - 5, top + 7); }
    else { tlArm(g, shf, [cx - 4, top + 3], [cx - 4, hip - 1], sl); tlHand(g, cx - 4, hip - 1); }
  } else if (arms === "sweep" || arms === "sweep2") {
    const t = arms === "sweep2" ? 3 : 0;
    line(g, cx + 5, top, cx + 8 + t, floor - 3, "x"); for (let k = 0; k < 4; k++) H(cx + 7 + t - k, cx + 9 + t + k, floor - 3 + k, "y");
    tlArm(g, sh, [cx + 6, top + 3], [cx + 5, top + 3], sl); tlArm(g, shf, [cx - 2, top + 6], [cx + 5, top + 6], sl);
    tlHand(g, cx + 5, top + 2); tlHand(g, cx + 5, top + 5);
  } else if (arms === "pot") {
    // the pot upright before the chest, a hand under it and one at its side
    H(cx + 5, cx + 8, top + 1, "i"); H(cx + 5, cx + 8, top + 2, "O"); for (let y = top + 3; y <= top + 6; y++) H(cx + 4, cx + 9, y, "O"); H(cx + 5, cx + 8, top + 7, "O"); V(cx + 4, top + 3, top + 6, "i");
    tlArm(g, sh, [cx + 3, top + 4], [cx + 3, top + 5], sl); tlArm(g, shf, [cx - 2, top + 6], [cx + 4, top + 8], sl);
    tlHand(g, cx + 3, top + 4); tlHand(g, cx + 5, top + 7);
  } else if (arms === "pour") {
    // the pot lifted and tipped right over, its mouth down and forward
    H(cx + 5, cx + 8, top - 3, "O"); H(cx + 4, cx + 9, top - 2, "O"); H(cx + 4, cx + 10, top - 1, "O"); H(cx + 5, cx + 11, top, "O"); H(cx + 6, cx + 10, top + 1, "O"); H(cx + 8, cx + 9, top + 2, "O");
    line(g, cx + 12, top, cx + 9, top + 3, "i"); line(g, cx + 11, top, cx + 9, top + 2, "i"); H(cx + 4, cx + 5, top - 1, "i");
    tlArm(g, sh, [cx + 4, top + 2], [cx + 6, top + 2], sl); tlArm(g, shf, [cx, top + 4], [cx + 4, top + 1], sl);
    tlHand(g, cx + 6, top + 1); tlHand(g, cx + 4, top - 1);
  } else if (arms === "lift") {
    tlArm(g, sh, [cx + 6, top], [cx + 4, top - 4], sl); tlArm(g, shf, [cx - 6, top], [cx - 4, top - 4], sl);
    tlHand(g, cx + 3, top - 5); tlHand(g, cx - 4, top - 5);
  } else if (arms === "hold") {
    // a child's hand in his
    tlArm(g, sh, [cx + 5, top + 3], [cx + 6, hip - 1], sl); tlHand(g, cx + 6, hip - 1);
    tlArm(g, shf, [cx - 5, top + 3], [cx - 5, hip - 1], sl); tlHand(g, cx - 6, hip);
  } else if (arms === "held") {
    tlArm(g, shf, [cx - 4, top + 2], [cx - 5, top + 1], sl); tlHand(g, cx - 6, top);
    tlArm(g, sh, [cx + 4, top + 3], [cx + 4, hip - 1], sl); tlHand(g, cx + 4, hip);
  } else if (arms === "saddle") {
    tlArm(g, sh, [cx + 5, top + 4], [cx + 7, top + 4], sl); tlHand(g, cx + 7, top + 3);
  } else {
    const wide = p.cape && p.back ? 1 : 0;
    tlArm(g, sh, [cx + 4 + wide, top + 3], [cx + 4 + wide, hip - 1], sl); tlHand(g, cx + 4 + wide, hip);
    tlArm(g, shf, [cx - 4 - wide, top + 3], [cx - 4 - wide, hip - 1], sl); tlHand(g, cx - 5 - wide, hip);
  }
  return out(g);
}

const POSES = {
  stand: {}, wa: { legs: "a" }, wb: { legs: "b" },
  st0: { arms: "strum0" }, st1: { arms: "strum1" }, sing0: { arms: "strum0", mouth: "o" }, sing1: { arms: "strum1", mouth: "o" },
  // the laugh: mouth wide open, the shoulders go up and down
  laugh0: { arms: "strum0", mouth: "laugh", eyes: "glad" }, laugh1: { arms: "strum0", mouth: "laugh", eyes: "glad", shrug: 1 }, carry0: { arms: "strum0", legs: "a" }, carry1: { arms: "strum0", legs: "b" },
  neck0: { arms: "neck0", mouth: "grin" }, neck1: { arms: "neck1", mouth: "grin" },
  blow: { arms: "blow", mouth: "o", head: [1, 1] },
  sit: { legs: "sit", arms: "strum0" }, tune: { legs: "sit", arms: "tune", head: [2, 2], eyes: "shut" }, sitNod: { legs: "sit", arms: "strum0", head: [0, 2], eyes: "shut" },
  sitG: { legs: "sit", arms: "strum0", eyes: "down", head: [1, 1] }, sitG1: { legs: "sit", arms: "strum1", eyes: "down", head: [1, 1] },
  back: { jar: "back" }, backA: { jar: "back", legs: "stampA", eyes: "down", head: [1, 1] }, backB: { jar: "back", legs: "stampB", eyes: "down", head: [1, 1] },
  backStand: { jar: "back", eyes: "down", head: [1, 1] }, backUp: { jar: "back", mouth: "grin", head: [0, -1] },
  d0: {}, dA: { legs: "stampA" }, dB: { legs: "stampB" }, dRaise: { arms: "raise" }, dRaiseA: { arms: "raise", legs: "stampA" }, dRaiseB: { arms: "raise", legs: "stampB" },
  turnA: { back: true, legs: "stampA" }, turnB: { back: true, legs: "stampB" },
  reach: { arms: "reach" }, reach2: { arms: "reach2" }, lift: { arms: "lift" }, sweep: { arms: "sweep" }, sweep2: { arms: "sweep2" }, pour: { arms: "pour" }, sweepA: { arms: "sweep", legs: "a" }, sweepB: { arms: "sweep", legs: "b" }, pot: { arms: "pot" }, pourA: { arms: "pot", legs: "a" }, pourB: { arms: "pot", legs: "b" },
  watch: { legs: "crouch", head: [0, 1] }, watchR: { legs: "crouch", head: [2, 1] }, watchL: { legs: "crouch", head: [-2, 1] },
  // seen from behind
  bkHold: { back: true, arms: "hold" }, bkAHold: { back: true, arms: "hold", legs: "a" }, bkBHold: { back: true, arms: "hold", legs: "b" },
  bkHeld: { back: true, arms: "held" }, bkAHeld: { back: true, arms: "held", legs: "a" }, bkBHeld: { back: true, arms: "held", legs: "b" },
  bk: { back: true }, bkA: { back: true, legs: "a" }, bkB: { back: true, legs: "b" },
  ride: { back: true, legs: "ride" }, hatUp: { back: true, arms: "hatUp" }, off: { back: true, arms: "hatHeld", hat: false }, offA: { back: true, arms: "hatHeld", hat: false, legs: "a" }, offB: { back: true, arms: "hatHeld", hat: false, legs: "b" },
  bkLift: { back: true, arms: "lift", hat: false, hatBack: 1 }, umb: { back: true, arms: "umb" }, umbHat: { back: true, arms: "umbHat", hat: false }, fan: { back: true, arms: "fan" }, fan2: { back: true, arms: "fan2" },
  fanUp: { back: true, arms: "fan", other: "up" }, fanHat: { back: true, arms: "fan", other: "hat", hat: false }, fanHat2: { back: true, arms: "fan2", other: "hat", hat: false },
  fanA: { back: true, arms: "fan", legs: "a" }, fanB: { back: true, arms: "fan", legs: "b" }, umbA: { back: true, arms: "umb", legs: "a" }, umbB: { back: true, arms: "umb", legs: "b" },
  still: { jar: "back", back: true }, stillOff: { jar: "back", back: true, hat: false, arms: "hatHeld" }, bst0: { back: true, arms: "bkst0", hat: false, hatBack: 1 }, bst1: { back: true, arms: "bkst1", hat: false, hatBack: 1 },
  backWa: { jar: "back", legs: "a" }, backWb: { jar: "back", legs: "b" },
};
const NAMES = Object.keys(POSES), F = Object.fromEntries(NAMES.map((n, i) => [n, i]));
const LOOK_SETS = { plain: {}, coat: { coat: 1 }, cape: { cape: 1 } };

// ---- horses with their riders
const HW = 38, HH = 34;
function tlHorse(coat, rider, step, o = {}) {
  const g = grid(HW, HH), [D, H, V] = pen(g);
  const C = { brown: ["B", "b", "b"], bay: ["O", "L", "L"], grey: ["G", "g", "g"] }[coat];
  const blob = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) H(x0 + (y === y0 || y === y1 ? 1 : 0), x1 - (y === y0 || y === y1 ? 1 : 0), y, ch); };
  const legs = step ? [[9, -2], [13, 2], [22, -2], [26, 2]] : [[9, 1], [12, -1], [23, 1], [26, -1]];
  legs.forEach(([x, dx], i) => { const ch = coat === "bay" ? "L" : i % 2 ? C[0] : C[1]; for (const s of [0, 1]) line(g, x + s, 25, x + dx + s, HH - 2, ch); H(x + dx, x + dx + 2, HH - 1, "k"); });
  blob(7, 19, 29, 27, C[0]); H(10, 26, 27, C[1]);
  for (let i = 0; i < 9; i++) H(5 - (i > 2 ? 1 : 0), 7, 20 + i, C[2]);
  for (let i = 0; i < 9; i++) H(25 + Math.round(i * 0.5), 30 + Math.round(i * 0.5), 21 - i, C[0]);
  blob(29, 10, 35, 15, C[0]); blob(33, 13, 37, 17, C[0]);
  V(30, 7, 10, C[1]); V(33, 8, 10, C[0]); D(33, 12, "k"); D(36, 16, C[1]);
  line(g, 25, 18, 29, 10, C[2]); line(g, 26, 18, 30, 10, C[2]);
  line(g, 32, 14, 36, 16, "X");
  // plain saddle and its cloth
  H(14, 22, 18, "X"); H(13, 23, 19, "X"); for (let y = 20; y <= 24; y++) H(15, 21, y, y === 24 ? "X" : "t");
  // the riders
  // (in capes they sit a little lower, their hoods clear of the roof's beam)
  const low2 = o.cape ? 2 : 0;
  const put = (who, pose, dx, dy, cut) => { const rows = tlFig(who, pose); tlStamp(g, rows.slice(0, cut - low2), dx, dy + low2); };
  if (rider === "father") {
    put("folkC", { arms: "saddle", cape: o.cape }, 3, 0, 19);
    const kidRows = tlFig("girl", { arms: o.wave ? "raise" : "saddle", mouth: o.wave ? "grin" : undefined, cape: o.cape });
    tlStamp(g, kidRows.slice(0, 23 - low2), 11, low2 - 4);
  } else put(rider === "man" ? "young" : "folkB", { arms: "saddle", cape: o.cape }, 6, 0, 19);
  // the leg down the near side
  const low = rider === "woman" ? "w" : "t";
  for (const s of [0, 1, 2]) line(g, 16 + s, 19, 19 + s, 27, low);
  H(19, 23, 28, "z");
  line(g, 25, 17, 33, 15, "X");
  return out(g);
}

// ---- the dog: asleep, head up, tail up, tail down
function tlDog(f) {
  const g = grid(20, 11), [D, H, V] = pen(g), up = f > 0, tail = f === 2;
  for (let y = 6; y <= 9; y++) H(4, 13, y, "x");
  H(5, 12, 5, "x"); H(5, 14, 10, "X");
  const hy = up ? 1 : 6, hx = up ? 12 : 13;
  for (let y = hy; y <= hy + 4; y++) H(hx, hx + 4, y, "x");
  H(hx + 4, hx + 6, hy + 3, "x"); H(hx + 4, hx + 6, hy + 4, "t"); D(hx + 6, hy + 3, "k"); V(hx, hy, hy + 3, "X"); V(hx + 1, hy, hy + 1, "X");
  if (up) { D(hx + 3, hy + 2, "k"); V(13, 5, 7, "x"); V(14, 5, 7, "x"); } else H(hx + 2, hx + 3, hy + 2, "k");
  if (tail) { line(g, 4, 6, 1, 2, "X"); line(g, 4, 7, 1, 3, "x"); } else { line(g, 4, 9, 0, 9, "X"); line(g, 4, 10, 0, 10, "x"); }
  return out(g);
}

// ---- flowers, boats and the image
const BLOOM = ["F", "f", "n", "r", "q"];
const tlBloom = (g, x, y, i, dark) => { const c = dark ? ["R", "Y", "w"][i % 3] : BLOOM[i % 5]; px(g, x, y, c); px(g, x + 1, y, c); px(g, x, y + 1, c); px(g, x + 1, y + 1, i % 2 ? "E" : c); };
// the Virgin's boat far out: 42 by 24. v: "clear", "rain", "fog"
function tlVirgin(v) {
  const g = grid(42, 25), [D, H, V] = pen(g), rain = v === "rain", fog = v === "fog";
  if (!fog) {
    H(1, 40, 19, "x"); H(2, 39, 20, "x"); H(3, 38, 21, "X"); H(5, 36, 22, "X"); D(0, 18, "x"); D(41, 18, "x");
    H(6, 35, 16, "X"); H(13, 28, 17, "x");
    // four bearers at the litter's corners: plain dark shapes with heads
    for (const x of [7, 15, 26, 34]) { H(x, x + 1, 10, "h"); H(x, x + 1, 11, "s"); H(x - 1, x + 2, 12, "L"); for (let y = 13; y <= 15; y++) H(x, x + 1, y, "L"); }
  }
  for (let x = 2; x <= 38; x += 3) tlBloom(g, x, 17 + (x % 2), Math.floor(x / 3), rain);
  // the arch of flowers
  const arch = [[11, 16], [11, 13], [11, 10], [12, 7], [14, 4], [17, 2], [20, 1], [23, 2], [26, 4], [28, 7], [29, 10], [29, 13], [29, 16]];
  for (let i = 1; i < arch.length; i++) { line(g, arch[i - 1][0], arch[i - 1][1] + 1, arch[i][0], arch[i][1] + 1, "e"); line(g, arch[i - 1][0] + 1, arch[i - 1][1] + 1, arch[i][0] + 1, arch[i][1] + 1, "E"); }
  arch.forEach(([x, y], i) => tlBloom(g, x, y, i, rain));
  // the white figure: a dress, and a line of long chestnut hair
  H(20, 21, 6, "n"); H(20, 22, 7, "n"); H(20, 22, 8, "n"); H(20, 22, 9, "n");
  for (let y = 10; y <= 15; y++) H(20 - Math.floor((y - 9) / 3), 22 + Math.floor((y - 9) / 3), y, "n");
  V(19, 6, 12, "O"); H(19, 21, 5, "O"); D(18, 10, "O");
  // a thin edge, so the small white shape stands out on anything
  for (let y = 6; y <= 15; y++) { const a = y < 10 ? 19 : 20 - Math.floor((y - 9) / 3), b = y < 7 ? 21 : y < 10 ? 22 : 22 + Math.floor((y - 9) / 3); if (y >= 13) D(a - 1, y, "N"); D(b + 1, y, "N"); }
  if (rain) { H(15, 26, 3, "v"); H(14, 27, 4, "l"); V(14, 5, 15, "X"); V(27, 5, 15, "X"); }
  return out(g);
}
// the same boat far across, tied under the trees, with its cloth and lanterns
function tlTied() {
  const g = grid(34, 18), [D, H, V] = pen(g);
  H(1, 32, 13, "x"); H(2, 31, 14, "X"); H(4, 29, 15, "X");
  for (let x = 3; x <= 29; x += 3) tlBloom(g, x, 11, Math.floor(x / 3), true);
  [[10, 11], [10, 8], [11, 5], [13, 3], [16, 2], [19, 3], [21, 5], [22, 8], [22, 11]].forEach(([x, y], i) => tlBloom(g, x, y, i, true));
  H(16, 17, 6, "n"); for (let y = 7; y <= 11; y++) H(16 - (y > 8 ? 1 : 0), 17 + (y > 8 ? 1 : 0), y, "n"); V(15, 6, 9, "O");
  H(12, 21, 4, "l"); H(13, 20, 3, "v");
  for (const x of [2, 31]) { V(x, 8, 12, "X"); H(x - 1, x + 1, 6, "f"); H(x - 1, x + 1, 7, "q"); H(x - 1, x + 1, 5, "X"); }
  return out(g);
}
// a small boat: two plain people and flowers at the bow (the right end)
function tlSmall(f, o = {}) {
  const g = grid(22, 14), [D, H, V] = pen(g);
  if (o.people !== false) for (const [x, c] of [[4, "V"], [11, "r"]]) { H(x, x + 2, 2, "y"); H(x - 1, x + 3, 3, "Y"); H(x, x + 2, 4, "s"); H(x, x + 2, 5, "s"); for (let y = 6; y <= 9; y++) H(x - 1, x + 3, y, c); }
  H(1, 20, 10, "x"); H(2, 19, 11, "X"); H(4, 17, 12, "X"); D(0, 9, "x"); D(21, 9, "x");
  if (o.flowers !== false) { tlBloom(g, 17, 7, f, false); tlBloom(g, 19, 8, f + 1, false); }
  return out(g);
}
// the boat at the bank as it is dressed: 0 bare, 1-3 flowers along the side,
// 4 the arch's two halves raised, 5 the arch tied
function tlDressing(f) {
  const g = grid(58, 28), [D, H, V] = pen(g);
  H(1, 56, 22, "x"); H(2, 55, 23, "x"); H(3, 54, 24, "x"); H(5, 52, 25, "X"); H(8, 49, 26, "X"); D(0, 21, "x"); D(57, 21, "x"); H(1, 56, 22, "X");
  const n = Math.min(3, f) * 9;
  for (let i = 0; i < n; i++) tlBloom(g, 3 + i * 2, 20 + (i % 2), i, false);
  if (f >= 4) {
    const half = [[19, 20], [19, 17], [19, 14], [19, 11], [20, 8], [22, 5], [24, 3]];
    half.forEach(([x, y], i) => { tlBloom(g, x, y, i, false); tlBloom(g, 58 - x - 2, y, i + 2, false); });
  }
  if (f >= 5) for (let x = 26; x <= 30; x += 2) tlBloom(g, x, 2, x, false);
  return out(g);
}
const FLOWER = [["F", "E"], ["f", "E"], ["n", "E"]].map(([c, e]) => [`.${c}${c}.`, `${c}qq${c}`, `${e}${c}${c}${e}`]);

// ---- scenery
const HOUSE_W = 40, HOUSE_H = 29;
// one house front with its round-arched arcade: a see-through wall, solid edges
function tlHouse(i, o = {}) {
  const g = grid(HOUSE_W, HOUSE_H), [D, H, V] = pen(g);
  const [fill, edge] = [["6", "#c4507c"], ["7", "#3f7fb8"], ["8", "#c79a1c"], ["9", "#3f8f4a"]][i];
  const E = ["F", "l", "Y", "E"][i];
  for (let y = 1; y < HOUSE_H; y++) H(0, HOUSE_W - 1, y, fill);
  H(0, HOUSE_W - 1, 0, E); H(0, HOUSE_W - 1, 2, E); V(0, 0, HOUSE_H - 1, E);
  // upper windows
  for (const x of [7, 26]) { for (let y = 4; y <= 10; y++) H(x, x + 6, y, y === 4 ? E : "K"); V(x - 1, 4, 10, E); V(x + 7, 4, 10, E); H(x - 1, x + 7, 11, E); }
  H(0, HOUSE_W - 1, 13, E);
  // the two arches, open
  for (const x0 of [3, 22]) {
    const w = 15;
    for (let y = 15; y < HOUSE_H; y++) for (let x = 0; x < w; x++) {
      const dx = x - 7, r = y < 22 ? Math.sqrt(Math.max(0, 49 - (22 - y) * (22 - y))) : 7;
      if (Math.abs(dx) <= Math.round(r)) D(x0 + x, y, ".");
    }
    for (let y = 15; y < HOUSE_H; y++) { const r = y < 22 ? Math.round(Math.sqrt(Math.max(0, 49 - (22 - y) * (22 - y)))) : 7; D(x0 + 7 - r - 1, y, E); D(x0 + 7 + r + 1, y, E); }
    H(x0 + 4, x0 + 10, 14, E);
  }
  V(20, 16, HOUSE_H - 1, E); V(21, 16, HOUSE_H - 1, E);
  return g.map((r) => r.join(""));
}
// the church's plain pale wall, a shut door and the small plain cross
function tlWall(kind, w) {
  const g = grid(w, 32), [D, H, V] = pen(g), R = w - 2, d = w - 13;
  if (kind === 0) { for (let y = 6; y < 32; y++) H(1, R, y, "0"); return g.map((r) => r.join("")); }
  H(1, R, 6, "T"); V(1, 6, 31, "T"); V(R, 6, 31, "T"); H(1, R, 7, "T");
  plainCross(g, d, 2, "X"); plainCross(g, d, 3, "X");
  for (let y = 12; y < 32; y++) { const h = y < 17 ? 3 + (y - 12) : 7; H(d - h, d + h, y, "X"); }
  for (let y = 16; y < 32; y++) { D(d - 4, y, "x"); D(d + 4, y, "x"); }
  V(d, 13, 31, "k"); D(d - 2, 23, "y"); D(d + 2, 23, "y");
  if (kind === 2) { H(0, w - 1, 8, "X"); H(0, w - 1, 9, "x"); for (let x = 2; x < w - 1; x += 4) D(x, 10, "X"); }
  return g.map((r) => r.join(""));
}
// the square's ground: a strip of earth everybody stands on
const tlGround = () => { const g = grid(40, 2), [D, H] = pen(g); H(0, 39, 0, "a"); H(0, 39, 1, "5"); for (let x = 3; x < 40; x += 9) D(x, 0, "5"); return out(g); };
// paper garlands: two frames, a third and fourth streaming in the wind
function tlGarland(f) {
  const g = grid(40, 9), [D, H, V] = pen(g), wind = f > 1, s = f % 2;
  const sag = (x) => 1 + Math.round(Math.sin((x / 39) * Math.PI) * 3);
  for (let x = 0; x < 40; x++) D(x, sag(x), "N");
  const cols = ["F", "f", "l", "E", "q", "c"];
  for (let i = 0; i < 6; i++) {
    const x = 2 + i * 6 + (i % 2), y = sag(x) + 1, c = cols[i], t = wind ? 2 + s : s && i % 2 ? 1 : 0;
    if (wind) { H(x, x + 3, y, c); H(x + 1 + s, x + 4 + s, y + 1, c); H(x + t + 1, x + t + 3, y + 2, c); }
    else { H(x, x + 2, y, c); H(x + (t ? 1 : 0), x + 2 + (t ? 1 : 0), y + 1, c); D(x + 1 + (t ? 1 : 0), y + 2, c); }
  }
  return g.map((r) => r.join(""));
}
const TAR_W = 32, TAR_H = 4;
// the low wooden platform: new, worn pale in its middle, and with snow on it
function tlTarima(f) {
  const g = grid(TAR_W, TAR_H), [D, H, V] = pen(g);
  H(0, TAR_W - 1, 0, "x"); H(0, TAR_W - 1, 1, "x"); H(0, TAR_W - 1, 2, "X");
  for (let x = 5; x < TAR_W; x += 6) V(x, 0, 2, "X");
  for (const x of [1, TAR_W - 3]) H(x, x + 1, 3, "a");
  if (f === 1) { H(9, 22, 0, "3"); H(11, 20, 1, "3"); H(9, 22, 0, "t"); H(12, 19, 1, "t"); }
  if (f === 2) { H(0, TAR_W - 1, 0, "M"); for (let x = 1; x < TAR_W; x += 3) D(x, 1, "M"); }
  return out(g);
}
// the river: a far bank as a thin green line, brown water, the near bank
function tlRiver(f) {
  const g = grid(32, 50), [D, H, V] = pen(g), rough = f > 1, s = (f % 2) * 4;
  for (let y = 0; y < 50; y++) H(0, 31, y, y < 6 ? "2" : "1");
  for (let y = rough ? 5 : 7; y < 49; y += rough ? 3 : 7) {
    for (let x = (y * 5 + s) % 16; x < 32; x += rough ? 8 : 16) { H(x, x + (rough ? 2 : 4), y, "3"); if (rough) H(x + 1, x + 2, y + 1, "2"); }
  }
  return g.map((r) => r.join(""));
}
// the banks: the far one a thin green line, the near one a strip of earth
function tlBank(far) {
  const g = grid(32, far ? 3 : 5), [D, H] = pen(g);
  if (far) { H(0, 31, 0, "4"); H(0, 31, 1, "4"); H(0, 31, 2, "e"); for (let x = 3; x < 32; x += 9) H(x, x + 2, 0, "E"); }
  else { H(0, 31, 1, "a"); for (let y = 2; y < 5; y++) H(0, 31, y, "5"); for (let x = 2; x < 32; x += 7) { D(x, 0, "E"); D(x + 1, 1, "E"); } }
  return g.map((r) => r.join(""));
}
// a tree: w wide, h high, its crown the upper ch rows
function tlTree(w, h, ch) {
  const g = grid(w, h), [D, H, V] = pen(g), m = w >> 1, thick = h > 30 ? 2 : 1;
  for (let y = ch - 3; y < h; y++) { H(m - thick, m + thick - 1, y, "X"); D(m + thick - 1, y, "x"); }
  H(m - thick - 1, m + thick, h - 1, "X");
  for (let y = 0; y < ch; y++) {
    const u = (y + 0.5 - ch * 0.6) / (ch * (y < ch * 0.6 ? 0.6 : 0.42)), r = Math.round((m - 1) * Math.sqrt(Math.max(0, 1 - u * u))) - (y % 2);
    for (let x = m - r; x <= m + r - 1; x++) D(x, y, (x * 3 + y * 5) % 11 < 3 && y < ch * 0.7 ? "E" : "e");
  }
  return out(g);
}
// where the far bank comes nearer: a green tongue of land, its edge earth
function tlSpit() {
  const g = grid(92, 18), [D, H] = pen(g);
  for (let y = 0; y < 18; y++) { const r = Math.round(46 - (y / 17) ** 3 * 9); H(46 - r, 45 + r, y, y > 16 ? "a" : y > 14 ? "5" : "4"); if (y < 15) for (let x = 46 - r + ((y * 7) % 13); x < 45 + r; x += 13) D(x, y, "E"); }
  return out(g);
}
// the front of an arcade: a tiled roof edge on its beam, and a thin pillar
const ROOF_H = 5;
function tlRoof() {
  const g = grid(40, ROOF_H), [D, H] = pen(g);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 40; x++) D(x, y, y === 3 && x % 4 === 3 ? "a" : x % 4 === 3 ? "i" : y === 0 || x % 4 === 0 ? "J" : "O");
  H(0, 39, 4, "a");
  return g.map((r) => r.join(""));
}
function tlPillar(h) {
  const g = grid(9, h), [D, H, V] = pen(g);
  V(3, 0, h - 1, "T"); V(4, 0, h - 1, "W"); V(5, 0, h - 1, "T");
  H(0, 8, 0, "T"); H(1, 7, 1, "w"); D(1, 1, "T"); D(7, 1, "T"); H(2, 6, 2, "T"); H(2, 6, h - 2, "w"); D(2, h - 2, "T"); D(6, h - 2, "T"); H(2, 6, h - 1, "T");
  return g.map((r) => r.join(""));
}
// water from the pot, and the boards it has wetted
const tlStream = (f) => Array.from({ length: 9 }, (_, y) => (y === 8 ? (f ? "l.VV.l" : ".lVVl.") : (y + f) % 3 ? ".lVVl." : ".lMVl."));
const tlWet = (f) => { const g = grid(24, 2), [D, H] = pen(g), n = [9, 16, 24][f]; H(24 - n, 23, 0, "z"); H(25 - n, 22, 1, "z"); for (let x = 25 - n; x < 23; x += 4) D(x, 0, "l"); return g.map((r) => r.join("")); };
const ROPE = [["t.............", ".tt..........t", "...ttt....ttt.", "......tttt...."]];
// notes (three colours), beat marks at the heels, breath, steam, snow, petals
// (a light edge, so that they show on the brown water, the sky and a card)
const NOTE = (c) => {
  const a = ["...cc", "...c.", "...c.", "...c.", ".ccc.", "cccc.", ".cc.."], g = grid(7, 9);
  for (const edge of [1, 0]) a.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === "c") { if (edge) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) px(g, x + 1 + i, y + 1 + j, "n"); else px(g, x + 1, y + 1, c); } }));
  return out(g);
};
// (two strokes at each side of a pair of heels)
const BEAT = [["kk.............kk", "..kk.........kk..", ".................", "kkk...........kkk"], [".................", "kk.............kk", "..kk.........kk..", "................."]];
const PUFF = [[".NNN.", "NMMMN", ".NNN."]];
// a ragged bank of fog: overlapping lumps, thinning at its edges
const FOG = (() => { const g = grid(56, 22), [D] = pen(g); const lumps = [[12, 13, 10, 6], [24, 9, 11, 8], [37, 12, 13, 7], [46, 15, 8, 5], [20, 16, 14, 5]]; for (let y = 0; y < 22; y++) for (let x = 0; x < 56; x++) { const d = Math.min(...lumps.map(([cx, cy, rx, ry]) => Math.hypot((x - cx) / rx, (y - cy) / ry))); if (d < 0.75 || (d < 1.15 && (x * 7 + y * 5) % (d < 0.95 ? 3 : 2) === 0)) D(x, y, "I"); } return [g.map((r) => r.join(""))]; })();
const SHADE = [[...Array(7).fill("K".repeat(40))]];
const PETAL = [["Fr", ".F"], ["f.", "qf"]];
const CHIP = [["a".repeat(2)]];

// ---- the sheets, each painted on first use
const sheet = (make, o = {}) => { let f = null; return { get frames() { return f || (f = make()); }, pal: TL_PAL, ...o }; };
const FIGS = {};
for (const [k, v] of Object.entries(LOOK_SETS)) {
  const defs = {};
  for (const who of Object.keys(CAST)) defs[who] = sheet(() => NAMES.map((n) => tlFig(who, { ...v, ...POSES[n] })));
  FIGS[k] = lazyArt(defs);
}
const RIDE = {};
for (const cape of [false, true]) {
  RIDE[cape ? "cape" : "plain"] = lazyArt({
    man: sheet(() => [0, 1].map((s) => tlHorse("brown", "man", s, { cape }))),
    woman: sheet(() => [0, 1].map((s) => tlHorse("bay", "woman", s, { cape }))),
    father: sheet(() => [0, 1, 0, 1].map((s, i) => tlHorse("grey", "father", s, { cape, wave: i > 1 }))),
  });
}
const ART = {
  dog: sheet(() => [0, 1, 2].map(tlDog)),
  virgin: sheet(() => ["clear", "rain", "fog"].map(tlVirgin), { ring: false }),
  tied: sheet(() => [tlTied()]),
  small: sheet(() => [tlSmall(0), tlSmall(2), tlSmall(0, { people: false }), tlSmall(0, { people: false, flowers: false })]),
  dressing: sheet(() => [0, 1, 2, 3, 4, 5].map(tlDressing)),
  flower: sheet(() => FLOWER, { ring: false }),
  house: sheet(() => { const all = [0, 1, 2, 3].map((i) => tlHouse(i)); return [...all.map((f) => f.map((r) => r.replace(/[^6789.]/g, "."))), ...all.map((f) => f.map((r) => r.replace(/[6789]/g, ".")))]; }, { ring: false }),
  wall: sheet(() => [0, 1, 2].map((k) => tlWall(k, 120)), { ring: false }),
  wallS: sheet(() => [0, 1, 2].map((k) => tlWall(k, 80)), { ring: false }),
  ground: sheet(() => [tlGround()], { ring: false }),
  garland: sheet(() => [0, 1, 2, 3].map(tlGarland), { ring: false }),
  tarima: sheet(() => [0, 1, 2].map(tlTarima)),
  river: sheet(() => [0, 1, 2, 3].map(tlRiver), { ring: false }),
  farbank: sheet(() => [tlBank(true)], { ring: false }),
  nearbank: sheet(() => [tlBank(false)], { ring: false }),
  tree: sheet(() => [tlTree(18, 17, 11)]),
  treeLow: sheet(() => [tlTree(46, 28, 9)]),
  roof: sheet(() => [tlRoof()], { ring: false }),
  pillar: sheet(() => [tlPillar(29)], { ring: false }),
  pillarTall: sheet(() => [tlPillar(51)], { ring: false }),
  stream: sheet(() => [0, 1].map(tlStream), { ring: false }),
  wet: sheet(() => [0, 1, 2].map(tlWet), { ring: false }),
  rope: sheet(() => ROPE, { ring: false }),
  treeTall: sheet(() => [tlTree(38, 47, 17)]),
  spit: sheet(() => [tlSpit()], { ring: false }),
  lamp: sheet(() => [[".X.", "qqq", "qfq", ".X."]]),
  jarana: sheet(() => { const g = grid(14, 14); tlJarana(g, 3, 8); return [out(g)]; }),
  note: sheet(() => ["F", "%", "E"].map((c) => NOTE(c)), { ring: false }),
  beat: sheet(() => BEAT, { ring: false }),
  puff: sheet(() => PUFF, { ring: false }),
  fog: sheet(() => FOG, { ring: false }),
  shade: sheet(() => SHADE, { ring: false }),
  petal: sheet(() => PETAL, { ring: false }),
  settled: sheet(() => [["nn.....nn", "n.......n"]], { ring: false }),
  umbrella: sheet(() => [UMBRELLA]),
};
const sprites = lazyArt(ART);

// ---- which sequence plays when (pure)
const TABLE = {
  0: { small: ["square-quiet"], dawn: ["tuning"], morning: ["players"], afternoon: ["cabalgata", "players"], dusk: ["players"], night: ["fandango"] },
  1: { small: ["square-quiet"], dawn: ["tuning"], morning: ["players", "children"], afternoon: ["players", "children"], dusk: ["fandango"], night: ["fandango"] },
  2: { small: ["square-quiet"], dawn: ["mananitas"], morning: ["flowers-on-boat"], afternoon: ["river"], dusk: ["bank-after"], night: ["fandango"] },
};
const phaseKey = (ctx) => (ctx.phase === "night" && ctx.rising ? "small" : ctx.phase || "afternoon");
const dayOf = (ctx) => Math.max(0, Math.min(2, ctx.dayIndex || 0));
const sceneOf = (ctx) => TABLE[dayOf(ctx)][phaseKey(ctx)] || TABLE[dayOf(ctx)].afternoon;
// the n-th sequence of this part of the day: "then" (31 January) or "in turn"
const planOf = (ctx, n = 0) => { const L = sceneOf(ctx); return L[dayOf(ctx) === 0 ? Math.min(n, L.length - 1) : n % L.length]; };
const RIVER_SCENES = ["flowers-on-boat", "river", "bank-after"];
const LENGTHS = { "square-quiet": 10, tuning: 14, players: 19, children: 16, cabalgata: 18, fandango: 27, mananitas: 19, "flowers-on-boat": 18, river: 29, "bank-after": 12 };

function weatherOf(ctx) {
  const fam = ctx.family, t = ctx.temperature;
  const storm = fam === "storm", rain = fam === "rain" || storm;
  const cold = (typeof t === "number" && t < 10) || fam === "snow" || ctx.band === "freezing" || ctx.band === "cold";
  return {
    rain, storm, wind: windOf(ctx) >= 2, fog: fam === "fog", snow: fam === "snow", cold,
    hot: !rain && (ctx.band === "hot" || (typeof t === "number" && t >= 28)), breath: ctx.band === "freezing",
    lamps: ctx.phase === "night" || ctx.phase === "dusk" || fam === "fog", dusk: ctx.phase === "dusk" || ctx.phase === "night",
  };
}

// ---- the pictures of one moment (pure: geometry and time give what stands where)
// G: { W, H, n (houses), narrow, day, env, small (the screen's edge) }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const beat = (t, ms) => Math.floor(t / ms) % 2;
const step = (t, ms, n) => Math.floor(t / ms) % n;
// a walk from x0 to x1 beginning at t0: where, and whether moving
function walk(t, t0, x0, x1, speed = 70) {
  const ms = Math.max(1, (Math.abs(x1 - x0) / speed) * 1000), u = clamp((t - t0) / ms, 0, 1);
  return { x: x0 + (x1 - x0) * u, moving: u > 0 && u < 1, done: u >= 1, before: t < t0, end: t0 + ms };
}
// a way through points [time, x]: where, moving or not, and which way
function route(t, pts) {
  if (t < pts[0][0]) return null;
  for (let i = 1; i < pts.length; i++) if (t < pts[i][0]) {
    const [t0, x0] = pts[i - 1], [t1, x1] = pts[i];
    return { x: x0 + ((x1 - x0) * (t - t0)) / (t1 - t0), moving: x1 !== x0, dir: Math.sign(x1 - x0) };
  }
  return { x: pts[pts.length - 1][1], moving: false, dir: 0, done: true };
}
const edgeFade = (x, W, pad = 24) => clamp((Math.min(x, W - x) + 4) / pad, 0, 1);
// a figure that walks in from the nearer end, is there, and walks out again;
// pose(t) gives its pose while it stays, walkPose names its two steps
function visitor(G, t, o) {
  const { W } = G, side = o.side || (o.x < W / 2 ? -1 : 1), edge = side < 0 ? -14 : W + 14;
  const reach = o.reach != null ? o.reach : Math.abs(o.x - edge);
  const from = o.x + side * reach;
  const inW = walk(t, o.at || 0, from, o.x, o.speed || 70);
  if (inW.before) return null;
  let x = inW.x, moving = inW.moving, dir = -side;
  if (o.leave != null && t >= o.leave) {
    const outW = walk(t, o.leave, o.x, from, o.speed || 70);
    x = outW.x; moving = outW.moving; dir = side;
    if (outW.done) return null;
  }
  const walking = moving;
  const pose = walking ? (beat(t, 200) ? o.walk[1] : o.walk[0]) : o.pose(t);
  const face = walking ? dir : o.face || (o.x < W / 2 ? 1 : -1);
  const op = o.solid ? 1 : edgeFade(x, W);
  return { x, moving: walking, flip: face < 0, pose, op };
}
const person = (k, who, x, y, pose, o = {}) => ({ k, sp: who, fig: true, f: F[pose], x, y, flip: !!o.flip, op: o.op == null ? 1 : o.op, z: o.z == null ? 20 - Math.round(y / 4) : o.z });
const thing = (k, sp, x, y, o = {}) => ({ k, sp, f: o.f || 0, x, y, flip: !!o.flip, op: o.op == null ? 1 : o.op, z: o.z == null ? 10 : o.z });
// a visitor as an item
const put = (list, k, who, y, v, o = {}) => { if (v) list.push(person(k, who, v.x, y, v.pose, { flip: v.flip, op: v.op, ...o })); return v; };
// breath at a mouth, now and then: a puff that drifts away from the face
function breaths(list, t, env) {
  if (!env.breath) return;
  const people = list.filter((i) => i.fig && i.op > 0.6);
  people.forEach((p, i) => {
    const u = ((t + i * 530) % 2300) / 900;
    if (u > 1) return;
    const d = p.flip ? -1 : 1, kid = !!CAST[p.sp].kid, pose = NAMES[p.f];
    if (POSES[pose].back) return;
    list.push(thing(`br-${p.k}`, "puff", p.x + d * (13 + u * 10), p.y + (kid ? 16 : 24) + u * 5, { z: 60, op: 0.95 - u * 0.6 }));
  });
}
// snow that has settled on shoulders
function settled(list, env) {
  if (!env.snow) return;
  for (const p of list.filter((i) => i.fig && i.op > 0.9)) list.push(thing(`sn-${p.k}`, "settled", p.x, p.y + (CAST[p.sp].kid ? 20 : 30) - 2, { z: p.z }));
}
const SINGERS = { a: 0, b: 1, c: 2 };
// the notes that rise: [{ t, x, y, c (0 pink, 1 blue, 2 green), dx }]
const note = (t, x, y, c, dx = 6) => ({ t, x, y, c, dx });
const every = (from, to, ms, fn) => { const a = []; for (let t = from, i = 0; t < to; t += ms, i++) a.push(fn(t, i)); return a; };

// a house front: its wall see-through, its edges solid
const house = (k, i, x, y, z) => [thing(`${k}F`, "house", x, y, { f: i, z, op: 0.45 }), thing(k, "house", x, y, { f: i + 4, z })];
// the square's houses, garlands, lamps and platform
function square(G, t, o = {}) {
  const { W, n, env, day } = G, list = [], left = (W - n * 80) / 2;
  const wallW = n >= 4 ? 240 : W, wallAt = o.wall ? W - wallW : W;
  for (let i = 0; i < n; i++) {
    const x = left + i * 80 + 40;
    list.push(thing(`ground${i}`, "ground", x, -4, { z: 0 }));
    if (x + 40 > wallAt) continue;
    list.push(...house(`house${i}`, i % 4, x, 0, 1));
    if (env.hot) list.push(thing(`shade${i}`, "shade", x, 0, { z: 2, op: 0.35 }));
    if (env.lamps) for (const [j, dx] of [[0, -19], [1, 19]]) list.push({ ...thing(`lamp${i}${j}`, "lamp", x + dx, 22, { z: 3 }), glow: true });
  }
  if (o.wall) { const sp = wallW === 240 ? "wall" : "wallS", x = W - wallW / 2; list.push(thing("wallF", sp, x, 0, { f: 0, z: 1, op: 0.6 }), thing("wall", sp, x, 0, { f: env.storm ? 2 : 1, z: 2 })); }
  for (let i = 0; i < n; i++) {
    const x = left + i * 80 + 40;
    if (x + 40 > wallAt) continue;
    list.push(thing(`garland${i}`, "garland", x, 46, { f: env.wind ? 2 + beat(t, 160) : beat(t + i * 300, 900), z: 4 }));
  }
  // beside the church it stands before the house, where there is one
  for (const x of [30, W - 30]) list.push(thing(`ground-${x}`, "ground", x, -4, { z: 0 }));
  const tx = o.wall ? 40 : tarimaX(G);
  // rain and storm: a front piece of arcade, everybody between its pillars
  if (env.rain && !o.wall) list.push(...arcade(W, pillarsAt(G), 0, "pillar", 58, 32));
  if (wallAt >= 80) list.push(thing("tarima", "tarima", tx, 0, { f: o.snowy ? 2 : day === 2 ? 1 : 0, z: 8 }));
  return list;
}
// a tiled roof edge from 0 to w on thin pillars, in front of the people
const arcade = (w, xs, y, sp, h, z) => [
  ...Array.from({ length: Math.ceil(w / 80) }, (_, i) => thing(`arcade${i}`, "roof", i * 80 + 40, y + h, { z })),
  ...xs.map((x, i) => thing(`pillar${i}`, sp, x, y, { z })),
];
// its pillars: one at each end and, where there is room, one where nobody
// stands in any scene of the square
const pillarsAt = (G) => [6, ...(G.n < 3 ? [] : [tarimaX(G) + (G.narrow ? 86 : 64)]), G.W - 6];
// in the rain the platform is pulled in under the first arches
const tarimaX = (G) => (G.env.rain ? Math.max(G.narrow ? 70 : 92, Math.min(G.W / 2, (G.W - G.n * 80) / 2 + 92)) : G.W / 2);
const POUR = [1700, 2800]; // the pot is tipped, ms
const SWEEP = { leave: 2400, speed: 170 }; // the snow is off the boards, ms
const TOP = 8; // the platform's boards, px over the floor
// the square has one ground, y 0: only on the platform (and on the one step up
// to it) does anybody stand higher
const boardY = (x, c) => { const d = Math.abs(x - c); return d <= 28 ? TOP : d >= 38 ? 0 : Math.round((TOP * (38 - d)) / 10); };
// n places from the left end up to `inner`, and from `inner` to the right end
const lefts = (n, inner, gap) => { const s = n > 1 ? Math.min(gap, (inner - 20) / (n - 1)) : 0; return Array.from({ length: n }, (_, i) => Math.round(inner - s * (n - 1 - i))); };
const rights = (G, n, inner, gap) => { const s = n > 1 ? Math.min(gap, (G.W - 20 - inner) / (n - 1)) : 0; return Array.from({ length: n }, (_, i) => Math.round(inner + s * i)); };

const SCENES = {
  "square-quiet"(G, t) {
    const list = square(G, t), c = tarimaX(G);
    // the jarana left leaning on the platform's edge
    list.push(thing("jarana", "jarana", c - 36, 0, { z: 12 }));
    const up = t > 3200 && t < 6800, thump = (t > 3800 && t < 4150) || (t > 4500 && t < 4850);
    list.push(thing("dog", "dog", c + 4, TOP, { f: thump ? 2 : up ? 1 : 0, z: 14 }));
    return { list };
  },
  tuning(G, t) {
    const list = square(G, t), c = tarimaX(G), end = LENGTHS.tuning * 1000 - 2600;
    const old = visitor(G, t, { x: c - 16, leave: end, walk: ["carry0", "carry1"], face: 1, side: -1, reach: c + 2, solid: false, pose: () => (t > 8800 && t < 9800 ? (beat(t, 250) ? "sitNod" : "sit") : beat(t, 1300) ? "tune" : "sit") });
    const girl = visitor(G, t, { x: c + 16, leave: end, walk: ["carry0", "carry1"], face: -1, side: 1, reach: G.W - c + 2, pose: () => (beat(t + 400, 1100) ? "sitG1" : "sitG") });
    if (old) put(list, "old", "old", 0, old);
    if (girl) put(list, "girl", "girl", 0, girl);
    const notes = [note(2600, c - 2, 30, 0), note(4400, c + 12, 24, 1, -6), note(6200, c - 2, 30, 0), note(7800, c + 12, 24, 1, -6), note(9200, c - 2, 30, 2)];
    return { list, notes };
  },
  players(G, t) {
    const list = square(G, t), c = tarimaX(G), len = LENGTHS.players * 1000, end = len - 3000, d = G.narrow ? 0 : 1;
    const strumF = (s, alt) => () => (beat(t + s, 260) ? alt[1] : alt[0]);
    const verse = t < 7600 ? (t > 4000 ? "b" : t > 3000 ? "a" : "") : t > 10400 && t < 14600 ? "c" : "";
    const cold = G.env.cold && ((t > 8000 && t < 9800) || (t > 15000 && t < 16200));
    const gap = G.n >= 4 ? 38 : 28, L = lefts(2, c - 48, gap), R = rights(G, 2, c + 48, gap);
    const roster = G.narrow
      ? [["singer", c - 38, 1], ["old", c + 38, -1]]
      : [["old", L[0], 1], ["singer", L[1], 1], ["young", R[0], -1], ["girl", R[1], -1]];
    for (const [who, x, face] of roster) {
      const singing = (who === "singer" && t > 3000 && t < 5600) || (who === (G.narrow ? "old" : "young") && t > 5800 && t < 8200) || (who === "old" && t > 10400 && t < 14600);
      const laughing = who === "old" && t > 8400 && t < 10200;
      const v = visitor(G, t, { x, leave: end, walk: ["carry0", "carry1"], face, side: x < c ? -1 : 1, reach: (x < c ? c : G.W - c) + 14, speed: 90,
        pose: () => (cold ? "blow" : laughing ? (beat(t - 8400, 300) ? "laugh0" : "laugh1") : strumF(who.length * 90, singing ? ["sing0", "sing1"] : ["st0", "st1"])()) });
      put(list, who, who, 0, v);
    }
    if (d) {
      // people pass under the arcades and stop
      // (in the rain both stop at the right: the players have the first arches)
      const wet = G.env.rain, [ax, bx] = wet ? (G.n >= 4 ? [219, 261] : [G.W - 46, G.W - 20]) : [21, G.W - 21];
      const a = visitor(G, t, { x: ax, at: 2500, leave: end - 1000, walk: ["wa", "wb"], side: wet ? 1 : -1, speed: 60, face: wet ? -1 : 1, pose: () => "stand" });
      const b = visitor(G, t, { x: bx, at: 5000, leave: end - 1000, walk: ["wa", "wb"], side: 1, speed: 60, face: -1, pose: () => "stand" });
      put(list, "passA", "folkB", 0, a, { z: 6 });
      put(list, "passB", "folkA", 0, b, { z: 6 });
    }
    const notes = [
      ...every(3200, 5600, 600, (u, i) => note(u, c - (G.narrow ? 30 : 42), 44, 0, 4 + i * 2)),
      ...every(5900, 8200, 600, (u, i) => note(u, c + (G.narrow ? 30 : 42), 44, 1, -4 - i * 2)),
      ...every(10600, 14400, 650, (u, i) => note(u, G.narrow ? c + 30 : L[0] + 6, 46, 2, i % 2 ? 8 : -2)),
    ];
    return { list, notes, verse };
  },
  children(G, t) {
    const list = square(G, t), c = tarimaX(G), len = LENGTHS.children * 1000, end = len - 3000;
    const L = lefts(2, c - 48, G.n >= 4 ? 38 : 28), wait = c + (G.narrow ? 42 : 54);
    const roster = G.narrow ? [["old", c - 42, 1], ["singer", Math.min(c + 64, G.W - 20), -1]] : [["old", L[0], 1], ["singer", L[1], 1], ["young", c + 86, -1]];
    // she waits by the players, steps up, and dances eight beats
    const B = 620, start = 4200, stop = start + B * 8;
    for (const [who, x, face] of roster) {
      const slow = t >= start && t < stop;
      const v = visitor(G, t, { x, leave: end, walk: ["carry0", "carry1"], face, side: x < c ? -1 : 1, speed: 90, pose: () => (beat(t + who.length * 70, slow ? B / 2 : 280) ? "st1" : "st0") });
      put(list, who, who, 0, v);
    }
    const up = walk(t, 2400, wait, c + 2, 45), dn = walk(t, end - 200, c + 2, G.W + 14, (G.W + 12 - c) / 2.7);
    let girl;
    if (t < 2400) girl = visitor(G, t, { x: wait, leave: null, walk: ["backWa", "backWb"], side: 1, speed: 90, pose: () => "back", face: -1 });
    else if (t < end - 200) {
      const pose = up.moving ? (beat(t, 200) ? "backA" : "backB") : t < start ? "backStand" : t < stop ? (beat(t - start, B) ? "backA" : "backB") : t < stop + 700 ? "backStand" : "backUp";
      girl = { x: up.x, pose, flip: true, op: 1, y: boardY(up.x, c) };
    } else if (!dn.done) girl = { x: dn.x, pose: beat(t, 200) ? "backWa" : "backWb", flip: false, op: edgeFade(dn.x, G.W), y: boardY(dn.x, c) };
    if (girl) list.push(person("girl", "girl", girl.x, girl.y || 0, girl.pose, { flip: girl.flip, op: girl.op, z: 22 }));
    if (t >= start && t < stop) list.push(thing("beat", "beat", c + 2, TOP + 1, { f: beat(t - start, B / 2), z: 24, op: 1 }));
    return { list, notes: every(2600, stop, B * 2, (u, i) => note(u, c - 32, 40, i % 2 ? 1 : 0)) };
  },
  cabalgata(G, t) {
    const list = square(G, t), c = G.W / 2, len = LENGTHS.cabalgata * 1000, gap = 96, end = len - 3000;
    const speed = (G.W + 2 * gap + 100) / (len - 3200) * 1000;
    const rainy = G.env.rain;
    const front = -36 + (t / 1000) * speed;
    const kinds = ["father", "man", "woman"];
    // the horses pass behind the platform, the players stand in front;
    // the girl of ten waves back with her jarana's neck as the small girl passes her
    const girlAt = G.W - 30, near = front > girlAt - 70 && front < girlAt + 10;
    kinds.forEach((kind, i) => {
      const x = front - i * gap;
      if (x < -36 || x > G.W + 36) return;
      const waving = kind === "father" && near;
      const f = beat(t + i * 130, 260) + (waving ? 2 : 0);
      list.push({ ...thing(`horse-${kind}`, kind, x, 0, { f, z: 6 }), ride: true, op: edgeFade(x, G.W, 30) });
    });
    const roster = G.narrow ? [["old", 22, 0, 1], ["girl", girlAt, 0, -1]] : [["old", 20, 0, 1], ["singer", 52, 0, 1], ["girl", girlAt, 0, -1]];
    for (const [who, x, y, face] of roster) {
      const waving = who === "girl" && near;
      const v = visitor(G, t, { x, leave: end, walk: ["carry0", "carry1"], face, side: x < c ? -1 : 1, speed: 90,
        pose: () => (waving ? (beat(t, 420) ? "neck1" : "neck0") : beat(t + who.length * 80, 260) ? "st1" : "st0") });
      put(list, who, who, y, v, { z: 30 });
    }
    return { list, notes: every(2000, end, 1500, (u, i) => note(u, i % 2 ? 44 : 20, 44, i % 2 ? 0 : 1)), capes: rainy };
  },
  fandango(G, t) {
    const len = LENGTHS.fandango * 1000, end = len - 3200, env = G.env;
    const c = tarimaX(G), narrow = G.narrow;
    // the sweeper comes first, alone at his end of the boards; who plays there
    // and the pair come in once he has left
    const swept = env.snow ? SWEEP.leave + ((c - 28) / SWEEP.speed) * 1000 : 0;
    const list = square(G, t, { snowy: env.snow && t < SWEEP.leave - 100 });
    // who stands where: the man of the second pair at the left end, or at the
    // right one when the platform is pulled in under the first arch
    const L = env.rain ? [0, ...lefts(2, c - 46, 30)] : lefts(3, G.n >= 4 ? c - 62 : c - 48, 34), R = rights(G, env.rain ? 3 : 2, c + (G.n >= 4 ? 90 : 80), 34);
    const roster = narrow ? [["old", c - 46, 1], ["singer", c + 46, -1]] : [["old", L[1], 1], ["young", L[2], 1], ["singer", R[0], -1], ["girl", R[1], -1]];
    const late = G.day === 2;
    const second = late ? "girl" : "dancer2W";
    const tIn = env.hot ? 2600 : env.snow ? swept + 250 : 200, t0 = tIn + 3200;
    const oldSings = t > t0 + 13200 && t < t0 + 16200, all = t > t0 + 16200 && t < end;
    for (const [who, x, face] of roster) {
      if (who === "girl" && late) continue;
      // on a narrow square she waits until the pourer has left her place
      const v = visitor(G, t, { x, at: env.hot && narrow && x > c ? POUR[1] + 700 : env.snow && who === (narrow ? "old" : "young") ? swept - 100 : env.snow && who === "old" ? 700 : 0, leave: end + 300, walk: ["carry0", "carry1"], face, side: x < c ? -1 : 1, speed: 90,
        pose: () => {
          if (env.cold && t > t0 - 2000 && t < t0 - 600) return "blow";
          const sing = (who === "old" && oldSings) || all || (who === "singer" && t > t0 + 3000 && t < t0 + 5000);
          return beat(t + who.length * 40, 220) ? (sing ? "sing1" : "st1") : sing ? "sing0" : "st0";
        } });
      put(list, who, who, 0, v);
    }
    // the platform is swept of snow, or wetted down in the heat: someone
    // walks up with the broom or the jar, and walks off again
    if (env.snow) put(list, "sweeper", "folkC", 0, visitor(G, t, { x: c - 42, at: 200, leave: SWEEP.leave, speed: SWEEP.speed, side: -1, face: 1,
      walk: ["sweepA", "sweepB"], pose: () => (beat(t, 280) ? "sweep2" : "sweep") }), { z: 24 });
    if (env.hot) {
      // from the side with no player beside the boards: the pot is tipped, the
      // water falls on the wood, runs over it and steams off
      const px0 = c + 42, pouring = t >= POUR[0] && t < POUR[1];
      put(list, "pourer", "folkC", 0, visitor(G, t, { x: px0, at: 200, leave: POUR[1] + 300, speed: 130, side: 1, face: -1,
        walk: ["pourA", "pourB"], pose: () => (pouring ? "pour" : "pot") }), { z: 24 });
      if (pouring) list.push(thing("stream", "stream", px0 - 21, TOP, { f: beat(t, 120), z: 25 }));
      const u = t - POUR[0] - 200, s = t - POUR[1];
      if (u > 0 && s < 3200) list.push(thing("wet", "wet", c + 4, TOP - 4, { f: Math.min(2, Math.floor(u / 300)), z: 9, op: clamp((3200 - s) / 1400, 0, 1) }));
      if (s > 0 && s < 2200) for (let i = 0; i < 4; i++) { const v = ((s + i * 420) % 1700) / 1700; list.push(thing(`steam${i}`, "puff", c - 14 + i * 12, TOP + 2 + v * 24, { z: 25, op: Math.min(1, 1.7 * Math.sin(Math.PI * v)) * clamp((2200 - s) / 500, 0, 1) })); }
    }
    // the pair: he on the left of the boards, she on the right; the beat
    const B = 420, turning = t > t0 + 4400 && t < t0 + 7200;
    const fast = t > t0 + 4400 && t < t0 + 8000 ? B / 2 : B;
    const dancing = t > t0 && t < end - 600;
    const leg = (s) => (dancing ? (beat(t + s, fast) ? "dA" : "dB") : "d0");
    // both come in from the card's ends and step up on the boards
    const comeIn = (from, to) => { const w = walk(t, tIn, from, to, Math.abs(to - from) / 1.8); return w.before ? null : { x: w.x, y: 0, pose: beat(t, 200) ? "wa" : "wb", flip: to < from, op: edgeFade(w.x, G.W) }; };
    const edgeX = narrow ? c + 44 : c + 40;
    const man = (() => {
      if (t < t0 - 1400) return comeIn(-14, c - (narrow ? 46 : 38));
      const w = walk(t, t0 - 1400, c - (narrow ? 46 : 38), c - 14, 45);
      if (t > end - 600) { const o = walk(t, end - 600, c - 14, -14, 90); return o.done ? null : { x: o.x, pose: beat(t, 200) ? "wa" : "wb", y: boardY(o.x, c), flip: true, op: edgeFade(o.x, G.W) }; }
      const raise = turning;
      return { x: w.x, y: boardY(w.x, c), flip: false, pose: w.moving ? (beat(t, 200) ? "wa" : "wb") : raise ? (beat(t, fast) ? "dRaiseA" : "dRaiseB") : leg(0), op: 1 };
    })();
    const swapAt = t0 + 10200;
    const woman = (() => {
      const w = walk(t, t0 - 1400, edgeX, c + 14, 40);
      if (t < t0 - 1400) return comeIn(G.W + 14, edgeX);
      if (t > swapAt && !narrow) {
        // she steps down behind the boards onto the ground, beside the platform
        const o = walk(t, swapAt, c + 14, c + 52, 34);
        if (t > end - 300) { const q = walk(t, end - 300, c + 52, G.W + 14, 100); return q.done ? null : { x: q.x, pose: beat(t, 200) ? "wa" : "wb", y: 0, flip: false, op: edgeFade(q.x, G.W), z: 7 }; }
        return { x: o.x, y: boardY(o.x, c), flip: true, pose: o.moving ? (beat(t, 220) ? "wa" : "wb") : "stand", op: 1, z: 7 };
      }
      if (t > end - 600) { const o = walk(t, end - 600, c + 14, G.W + 14, 90); return o.done ? null : { x: o.x, pose: beat(t, 200) ? "wa" : "wb", y: boardY(o.x, c), flip: false, op: edgeFade(o.x, G.W) }; }
      const turn = turning ? step(t - t0, 350, 4) : 0;
      return { x: turning ? c + 6 + Math.abs(step(t, 700, 4) - 2) : w.x, y: boardY(w.x, c), flip: turn < 2, pose: w.moving ? (beat(t, 200) ? "wa" : "wb") : turning && (turn === 1 || turn === 2) ? (beat(t, fast) ? "turnA" : "turnB") : leg(B), op: 1 };
    })();
    if (man) list.push(person("man", "dancerM", man.x, man.y, man.pose, { flip: man.flip, op: man.op, z: turning ? 25 : 22 }));
    if (woman) list.push(person("woman", "dancerW", woman.x, woman.y, woman.pose, { flip: woman.flip, op: woman.op, z: woman.z || 23 }));
    if (!narrow) {
      // the second pair waits at the edge; she steps up without the beat breaking
      const arrive = t0 + 7000;
      const wx = walk(t, arrive, G.W + 14, c + 40, 70), up = walk(t, swapAt, c + 40, c + 14, 30);
      if (t >= arrive) {
        let v;
        if (t < swapAt) v = { x: wx.x, y: 0, pose: wx.moving ? (beat(t, 200) ? "wa" : "wb") : "stand", flip: true, op: edgeFade(wx.x, G.W) };
        else if (t < end - 600) v = { x: up.x, y: boardY(up.x, c), pose: up.moving ? (beat(t, 200) ? "wa" : "wb") : leg(B), flip: true, op: 1 };
        else { const o = walk(t, end - 600, c + 14, G.W + 14, 90); v = o.done ? null : { x: o.x, pose: beat(t, 200) ? "wa" : "wb", y: boardY(o.x, c), flip: false, op: edgeFade(o.x, G.W) }; }
        if (v) list.push(person(late ? "girl" : "woman2", second, v.x, v.y, v.pose, { flip: v.flip, op: v.op, z: 24 }));
        const m2 = visitor(G, t, { x: env.rain ? R[2] : L[0], at: arrive, leave: end - 400, walk: ["wa", "wb"], side: env.rain ? 1 : -1, face: env.rain ? -1 : 1, speed: 80, pose: () => "stand" });
        put(list, "man2", "dancer2M", 0, m2);
      }
    }
    if (dancing) {
      if (man && man.y === TOP) list.push(thing("beatM", "beat", man.x, TOP + 1, { f: beat(t, fast / 2), z: 26 }));
      if (woman && woman.y === TOP && woman.z !== 7) list.push(thing("beatW", "beat", woman.x, TOP + 1, { f: beat(t + fast / 2, fast / 2), z: 26 }));
    }
    const notes = [
      ...every(t0, t0 + 13000, 1100, (u, i) => note(u, c + (i % 2 ? 1 : -1) * (narrow ? 46 : 60), 46, i % 2, i % 2 ? -6 : 6)),
      ...every(t0 + 13400, t0 + 16000, 600, (u, i) => note(u, (narrow ? c - 46 : L[1]) + 4, 48, 2, 4 + i * 2)),
      ...every(t0 + 16400, end - 400, 700, (u, i) => note(u, [roster[0][1], narrow ? c - 14 : L[2], R[0], narrow ? c + 14 : late ? R[0] : R[1]][i % 4], 46, i % 3)),
    ];
    return { list, notes };
  },
  mananitas(G, t) {
    const list = square(G, t, { wall: true }), env = G.env, end = LENGTHS.mananitas * 1000 - 3000;
    // all six before the wall, left of its door, and none at the card's fade
    const small = G.n < 3, x0 = G.W - (small ? G.W : 240);
    const roster = small ? [["old", 42], ["young", 64], ["girl", 86], ["singer", 108]] : [["old", 76], ["young", 104], ["singer", 132], ["girl", 160]];
    const folk = small ? [["folkA", 20]] : [["folkD", 20], ["folkA", 46]];
    // they come and go together, in the order they stand in
    const last = x0 + Math.max(...roster.map(([, x]) => x)), way = { reach: last + 14, leave: end, side: -1, face: 1, speed: (last + 14) / 2.7 };
    roster.forEach(([who, dx], i) => {
      const v = visitor(G, t, { ...way, x: x0 + dx, walk: ["carry0", "carry1"],
        pose: () => (env.cold && t > 9000 && t < 10600 ? "blow" : who === "singer" && t > 4000 && t < end - 400 ? (beat(t, 900) ? "sing1" : "sing0") : beat(t + i * 130, 450) ? "st1" : "st0") });
      put(list, who, who, 0, v);
    });
    // two townspeople behind, hats in their hands
    for (const [who, dx] of folk) put(list, who, who, 0, visitor(G, t, { ...way, x: x0 + dx, walk: ["offA", "offB"], pose: () => "off" }), { z: 18 });
    const sx = x0 + roster.find(([who]) => who === "singer")[1] + 8;
    return { list, notes: every(4200, end, 800, (u, i) => note(u, sx + (i % 3) * 6, 46, i % 2 ? 0 : 1, i % 2 ? 4 : -4)) };
  },
};

// ---- the river card: the water, and on it the boats
const HIGH = { small: 58, boat: 56, people: 2 }, SPIT = 70;
function river(G, t) {
  const { W, env, day } = G, list = [];
  const f = (env.wind ? 2 : 0) + beat(t, env.wind ? 500 : 1400);
  for (let i = 0, x = 32; x - 32 < W; i++, x += 64) list.push(thing(`water${i}`, "river", x, 2, { f, z: 1, op: 0.56 }), thing(`far${i}`, "farbank", x, 102, { z: 2 }), thing(`near${i}`, "nearbank", x, -2, { z: 2, op: 0.8 }));
  if (day < 2) for (const [i, x] of [[0, W - 46], [1, W - 96], [2, 40]]) {
    if (x < 20 || x > W - 20 || (G.narrow && i === 1)) continue;
    list.push(thing(`tied${i}`, "small", x, 8 + (i % 2) * 3, { f: 3, z: 3 }));
  }
  return list;
}
const FOLK = ["folkA", "folkB", "folkC", "folkD", "folkE", "folkF"];
// rain on a card: a tree stands at its right side (a storm has the arcades)
const wetTree = (G) => G.env.rain && !G.env.storm && !G.small;
// where the watchers of the bank stand
function bankSpots(G) {
  const { W, narrow, small } = G;
  if (small) return [["folkA", W / 2 - 46], ["folkB", W / 2], ["folkC", W / 2 + 46]];
  // in the rain the players are close together under one tree at the side
  if (wetTree(G)) {
    const P = ["girl", "young", "singer", "old"].map((who, i) => [who, W - 86 + i * 22]);
    if (narrow) return [["folkC", Math.round((W - 76) / 2)], ["young", W - 46], ["singer", W - 22]];
    const gap = Math.min(42, (W - 140) / 5), x0 = Math.max(22, (W - 104 - gap * 5) / 2);
    return [...FOLK.map((who, i) => [who, Math.round(x0 + gap * i)]), ...P];
  }
  if (narrow) return [["young", 30], ["singer", W - 30], ["folkC", W / 2]];
  const m = Math.min(W, 520) / 2, c = W / 2;
  return [["folkA", c - 118], ["old", c - 94], ["folkB", c - 70], ["folkC", c - 46], ["singer", c - 20], ["young", c + 8], ["folkD", c + 34], ["folkE", c + 60], ["girl", c + 84], ["folkF", c + 108]].filter(([, x]) => x > 14 && x < W - 14 && m > 0);
}
const PLAYERS = ["old", "singer", "young", "girl"];
function riverScene(G, t) {
  const { W, env, small } = G, list = river(G, t), len = LENGTHS.river * 1000, end = len - 3400;
  const storm = env.storm, rain = env.rain;
  const notes = [];
  // the boat, far out, crossing the whole width (in a storm it stays tied up)
  const trail = G.narrow ? 150 : 210, travel = W + 100 + trail, ms = 21000;
  const bx = -50 + ((t - 2200) / ms) * travel;
  if (storm) {
    // the far bank comes nearer there: the trees stand on it, the boat lies
    // against its edge
    const bx0 = W * 0.62;
    list.push(thing("spit", "spit", bx0, SPIT, { z: 2 }));
    for (const [i, dx] of [[0, -58], [1, -26], [2, 26], [3, 58]]) list.push(thing(`tree${i}`, "tree", bx0 + dx, SPIT + 6, { z: 3 }));
    list.push(thing("moored", "tied", bx0, SPIT - 7, { z: 4 }), thing("rope", "rope", bx0 + 45, SPIT + 4, { z: 4 }));
  } else if (t > 2200) {
    const op = env.fog ? clamp((Math.min(bx, W - bx) - 24) / 70, 0, 1) : edgeFade(bx, W, 20);
    list.push(thing("boat", "virgin", bx, HIGH.boat, { f: env.fog ? 2 : rain ? 1 : 0, op, z: 5 }));
    for (let i = 0; i < 3; i++) {
      const x = bx - 64 - i * 48;
      if (x > -30 && x < W + 30) list.push(thing(`follow${i}`, "small", x, HIGH.small - i * 2, { f: i % 2, z: 4 + i, op: env.fog ? clamp((Math.min(x, W - x) - 20) / 90, 0, 0.4) : edgeFade(x, W, 20) }));
    }
    if (env.wind) for (let i = 0; i < 6; i++) { const u = ((t / 14 + i * 37) % 110); const x = bx + 20 + u; if (x > 0 && x < W && op > 0.3) list.push(thing(`petal${i}`, "petal", x, HIGH.boat + 22 - u * 0.25 + (i % 3) * 4, { f: i % 2, z: 7, op: 1 - u / 130 })); }
  }
  // flower heads drift behind the boats
  const heads = storm ? 9 : 8;
  for (let i = 0; i < heads; i++) {
    const x = storm ? ((t / 60 + i * (W / heads)) % (W + 20)) - 10 : bx - 200 - i * 26 + (t % 900) / 90;
    if (x > 4 && x < W - 4 && t > 2200) list.push(thing(`head${i}`, "flower", x, storm ? 60 + (i % 3) * 2 : 46 + ((i * 7) % 16), { f: i % 3, z: 3, op: env.fog ? 0.4 : edgeFade(x, W, 20) }));
  }
  if (env.fog) for (const [i, x] of [[0, 20], [1, W - 20], [2, 88], [3, W - 88]]) list.push(thing(`fog${i}`, "fog", x, 56 + (i % 2) * 8, { z: 8, op: 0.65 }));
  // the arcades by the water, where the town waits out a storm
  // (seen from behind: the roof over them, and only water before them)
  const roofW = W < 400 ? W : 360, gapS = Math.min(24, (roofW - 50) / (bankSpots(G).length + 1));
  if (storm) list.push(...arcade(roofW, [6, ...(G.narrow ? [] : [Math.round(30 + gapS * 3.5)]), roofW - 6], 2, "pillarTall", 102, 32));
  if (wetTree(G)) list.push(thing("shelter", "treeLow", W - (G.narrow ? 34 : 53), 4, { z: 10 }));
  const spots = bankSpots(G);
  // three on the bank fan themselves, also while the boat passes
  const fans = env.hot ? (small ? ["folkA", "folkB"] : ["folkB", "folkD", "folkF"]) : [];
  const half = (left) => Math.max(0, ...spots.filter(([, x]) => x < W / 2 === left).map(([, x]) => (left ? x : W - x))) + 14, reachL = half(true), reachR = half(false);
  const back = { hatUp: 7000, off: 7600, on: end - 2600 };
  const carrier = spots.find(([w]) => w === (G.narrow && !small ? "folkC" : "folkE"));
  spots.forEach(([who, x], i) => {
    const player = PLAYERS.includes(who);
    // (the place beside the one with the child is the child's)
    const cx = storm ? 30 + (i + (carrier && i > spots.indexOf(carrier) ? 1 : 0)) * gapS : x, speed = Math.max(90, W / 2.4);
    // in a storm the hats come off as each one gets there
    const there = ((cx < W / 2 ? cx + 14 : W + 14 - cx) / speed) * 1000;
    const d = (i % 5) * 90, fan = fans.includes(who), wetWalk = rain && !storm && !(carrier && who === carrier[0]);
    const v = visitor(G, t, { x: cx, leave: end + d, walk: player ? ["carry0", "carry1"] : fan ? ["fanA", "fanB"] : wetWalk ? ["umbA", "umbB"] : ["bkA", "bkB"], face: 1,
      // each side comes and goes as one group, nobody inside another
      ...(storm ? { speed } : { reach: cx < W / 2 ? reachL : reachR, speed: Math.max(70, (cx < W / 2 ? reachL : reachR) / 2.4) }), pose: () => {
        const hatted = !!CAST[who].hat;
        const lifted = t > back.off + d && t < back.on + d;
        const up = (t > back.hatUp + d && t <= back.off + d) || (t >= back.on + d && t < back.on + d + 600);
        if (player) {
          // their jaranas are on their backs; their hats come off with the rest
          if (t > 13000 + d && !(t > end - 2600)) return beat(t + i * 150, 500) ? "bst1" : "bst0";
          if (storm) return !hatted ? "still" : t < there + 700 ? "hatUp" : t < end - 2600 ? "stillOff" : t < end - 2000 ? "hatUp" : "still";
          if (hatted && up) return "hatUp";
          return lifted && hatted ? "stillOff" : "still";
        }
        if (carrier && who === carrier[0] && !storm && t > 8000 && t < end - 300) return "bkLift";
        if (carrier && who === carrier[0] && hatted && !rain && t >= end - 300) return "hatUp";
        if (storm && hatted) return t < there + 700 || t >= end + d - 600 ? "hatUp" : "off";
        if (rain) return hatted && lifted ? "umbHat" : "umb";
        if (fan) return up ? "fanUp" : lifted ? (beat(t + i * 200, 420) ? "fanHat2" : "fanHat") : beat(t + i * 200, 420) ? "fan2" : "fan";
        if (up) return "hatUp";
        if (lifted) return "off";
        return "bk";
      } });
    if (!v) return;
    let pose = v.pose;
    // the players look out over the water too, their jaranas held still
    const yy = HIGH.people;
    let who2 = who, item;
    if (storm && !v.moving && !player && !CAST[who].hat) pose = "bk";
    const carries = carrier && who === carrier[0];
    item = person(`bank-${who}`, who2, v.x, yy, pose, { flip: v.flip, op: v.op, z: 12 + (i % 2 ? 0 : 1) });
    if (carries && rain && !storm) item.cape = true;
    if (carries && rain) { item.cape = true; item.f = F[v.moving ? pose : !storm && t > 8000 && t < end - 300 ? "bkLift" : "bk"]; }
    if (carries && storm) {
      // in a storm nobody is lifted: the child stands beside him, hand in hand
      const walk2 = v.moving ? pose.slice(0, 3) : "bk";
      item.flip = false; item.f = F[`${walk2}Hold`];
      list.push(person("child", "child", v.x + Math.round(Math.min(22, gapS)), yy, `${walk2}Held`, { op: Math.min(v.op, edgeFade(v.x + 22, W)), z: 13 }));
    }
    list.push(item);
    if (rain && !storm && !player && !carries) list.push(thing(`umb-${who}`, "umbrella", v.x + (v.flip ? -12 : 12), yy + 20, { z: 11, op: v.op }));
  });
  // a child is lifted onto shoulders to see
  if (carrier && !storm) {
    const [who, x] = carrier, up = t > 8000 ? clamp((t - 8000) / 1600, 0, 1) : 0, down = t > end - 1200 ? clamp((t - (end - 1200)) / 900, 0, 1) : 0;
    const u = up - down;
    const me = list.find((i) => i.k === `bank-${who}`);
    if (me) {
      const carried = u > 0.98;
      list.push(person("child", "child", me.x + (1 - u) * 18, HIGH.people + u * 24, u > 0.5 ? "ride" : me.f === F.bkA ? "bkB" : "bk", { op: me.op, z: u > 0.5 ? 18 : 11 }));
    }
  }
  if (storm) notes.push(...every(13800, end - 2800, 900, (u, i) => note(u, 30 + 24 * (i % 3), 46, i % 2, 8)));
  else {
    const s = spots.find(([w]) => w === "singer") || spots[1];
    notes.push(...every(14200, end - 2800, 850, (u, i) => note(u, s[1] + 6 + (i % 3) * 4, 46, i % 2, i % 2 ? 10 : 18)));
    for (const [w, x] of spots) if (PLAYERS.includes(w) && w !== "singer") notes.push(...every(15000 + x % 700, end - 2800, 2200, (u) => note(u, x, 44, 1, 8)));
  }
  return { list, notes };
}
// feet on the bank beside the boat, on its deck inside, and one step between
const bankOrDeck = (dx) => { const d = Math.abs(dx); return d >= 62 ? 2 : d <= 46 ? 16 : Math.round(2 + (14 * (62 - d)) / 16); };
function flowersScene(G, t) {
  const { W, env } = G, list = river(G, t), len = LENGTHS["flowers-on-boat"] * 1000, end = len - 3000;
  const c = clamp(W / 2, G.narrow ? 96 : 130, W - 96);
  // in a storm two trees of the near bank spread over the boat
  if (env.storm) for (const [i, dx] of [[0, -58], [1, 58]]) list.push(thing(`tree${i}`, "treeTall", c + dx, 4, { z: 3 }));
  const f = t < 3600 ? 0 : t < 5200 ? 1 : t < 6800 ? 2 : t < 8400 ? 3 : t < 10200 ? 4 : 5;
  list.push(thing("dressing", "dressing", c, 6, { f, z: 14 }));
  // the small boats get their bunch each, from the hand of the boatman beside
  const small = G.narrow ? [] : [[0, 112, 9800], [1, -130, 10400], [2, 160, 12200]].filter(([, dx]) => c + dx > 24 && c + dx < W - 24);
  for (const [i, dx, at] of small) list.push(thing(`small${i}`, "small", c + dx, 8, { f: t > at ? 2 : 3, flip: dx > 0, z: 4 }));
  const bunches = (k, x, y, dir, work, n, i) => { for (let j = 0; j < n; j++) list.push(thing(`bunch-${k}${j || ""}`, "flower", x + dir * (work ? 20 : 11) - dir * j * 6, y + (work === 2 ? 30 : work ? 24 : 14) - j * 3, { f: (i + j) % 3, z: 17 })); };
  // the women walk along the bank; one stays there, two step up at the boat's
  // ends and tie the arch from beside it: under it nobody ever stands
  const sec = (d) => (d + 14) / Math.max(100, (c + 14) / 2.2) * 1000;
  const women = G.narrow ? [["folkB", -34, 0, 0], ["folkD", 34, 0, 0]] : [["folkB", -34, 0, 300], ["folkD", -62, 350, 0], ["folkF", 34, 0, 0]];
  women.forEach(([who, dx, at, wait], i) => {
    const side = dx > 0 ? 1 : -1, far = side < 0 ? c + dx : W - c - dx, edge = side < 0 ? -14 : W + 14, go = end + 200 + wait;
    const v = route(t, [[at, edge], [at + sec(far), c + dx], [go, c + dx], [go + sec(far), edge]]);
    if (!v || v.done) return;
    const y = bankOrDeck(v.x - c), ashore = Math.abs(dx) > 56, tying = t > 8400 && t < 10600, up = beat(t + i * 270, 600);
    const pose = v.moving ? (beat(t, 200) ? "wb" : "wa") : t < 2800 || t > end - 800 || (ashore && t > 8400) ? "stand" : tying || up ? "reach2" : "reach";
    const dir = v.moving ? v.dir : dx > 0 ? -1 : 1;
    list.push(person(`h-${who}`, who, v.x, y, pose, { flip: dir < 0, op: edgeFade(v.x, W), z: Math.abs(v.x - c) > 56 ? 16 : 12 }));
    if (t < 8400) bunches(who, v.x, y, dir, pose === "reach2" ? 2 : pose === "reach" ? 1 : 0, 1, i);
  });
  // the boatmen stand on the bank with their arms full, then turn to the boats
  const men = G.narrow ? [["folkC", -1, 66]] : [["folkC", -1, small.some(([i]) => i === 1) ? 98 : 90], ["folkA", 1, 80]];
  men.forEach(([who, side, d], i) => {
    const mine = small.filter(([, dx]) => Math.sign(dx) === side), far = (side < 0 ? c : W - c) - d, edge = side < 0 ? -14 : W + 14, x = c + side * d;
    const two = mine.length > 1, x2 = two ? c + side * 127 : x, go = end - 300, out = two ? far - 47 : far;
    const v = route(t, [[650, edge], [650 + sec(far), x], ...(two ? [[10500, x], [11200, x2]] : []), [go, x2], [go + sec(out), edge]]);
    if (!v || v.done) return;
    const left = mine.length ? mine.filter(([, , at]) => t <= at).length : t < 8400 ? 1 : 0, outward = mine.length && t > 9000;
    const work = !v.moving && (outward ? left > 0 : t > 2800 && t < (mine.length ? 8800 : 10600)), up = !outward && beat(t + i * 430, 600);
    const pose = v.moving ? (beat(t, 200) ? "wb" : "wa") : work ? (up ? "reach2" : "reach") : "stand";
    const dir = v.moving ? v.dir : outward ? side : -side;
    list.push(person(`h-${who}`, who, v.x, 2, pose, { flip: dir < 0, op: edgeFade(v.x, W), z: 16 }));
    bunches(who, v.x, 2, dir, pose === "reach2" ? 2 : pose === "reach" ? 1 : 0, left, i);
  });
  return { list };
}
function bankAfter(G, t) {
  const { W, env } = G, list = river(G, t), c = G.narrow ? W / 2 : Math.min(W * 0.4, 220);
  for (let i = 0; i < 7; i++) {
    const x = ((t / 42 + i * 74) % (W + 60)) - 20;
    if (x > 4 && x < W - 4) list.push(thing(`head${i}`, "flower", x, 12 + ((i * 5) % 9), { f: i % 3, z: 4, op: edgeFade(x, W, 24) }));
  }
  // one of them goes by close, and she follows it with her head
  const fx = c - 70 + (t - 3000) / 55;
  if (t > 2400 && fx < c + 120) list.push(thing("near", "flower", fx, 8, { f: 0, z: 6, op: edgeFade(fx, W, 24) }));
  const v = visitor(G, t, { x: c, leave: LENGTHS["bank-after"] * 1000 - 2600, walk: ["wa", "wb"], side: -1, face: 1, speed: 90, reach: c + 14, pose: () => (fx < c - 16 ? "watchL" : fx > c + 30 ? "watchR" : "watch") });
  if (v) list.push(person("girl", "girl", v.x, 2, v.pose, { flip: v.flip, op: v.op, z: 12 }));
  return { list };
}
Object.assign(SCENES, { river: riverScene, "flowers-on-boat": flowersScene, "bank-after": bankAfter });

// the bottom edge of the screen: the players stroll and stop for the girl
function strollScene(G, t) {
  const { W } = G, list = [], ms = 24000, len = W + 130;
  for (let x = 40; x - 40 < W; x += 80) list.push(thing(`ground${x}`, "ground", x, -4, { z: 0 }));
  const halt = 7200, hold = 5200;
  const u = t < halt ? t : t < halt + hold ? halt : t - hold;
  const front = -10 + (u / (ms - hold)) * len;
  const resting = t >= halt && t < halt + hold;
  [["girl", 0], ["young", -30], ["singer", -60], ["old", -90]].forEach(([who, dx], i) => {
    const x = front + dx;
    if (x < -10 || x > W + 10) return;
    const pose = who === "girl"
      ? resting ? (t - halt < 4600 ? (beat(t, 560) ? "backA" : "backB") : "backUp") : beat(t, 210) ? "carry0" : "carry1"
      : resting ? (beat(t + i * 60, 290) ? "st1" : "st0") : beat(t + i * 60, 210) ? "carry0" : "carry1";
    list.push(person(who, who, x, 0, pose, { op: edgeFade(x, W, 26), flip: resting && who === "girl" }));
  });
  if (resting && t - halt < 4600) list.push(thing("beat", "beat", front + 2, 1, { f: beat(t, 280), z: 30 }));
  return { list, notes: every(1200, ms - 2000, 900, (x, i) => { const uu = x < halt ? x : x < halt + hold ? halt : x - hold; return note(x, clamp(-40 + (uu / (ms - hold)) * len, 4, W - 4), 46, i % 2); }), len: ms };
}

// one moment of a scene, its weather added
function frame(name, G, t) {
  const r = (name === "stroll" ? strollScene : SCENES[name])(G, t);
  settled(r.list, G.env);
  breaths(r.list, t, G.env);
  return r;
}

// ---- drawing
const sheetOf = (G, item) => {
  const set = item.fig ? FIGS[item.cape || (G.env.rain && item.ride) ? "cape" : G.env.cold ? "coat" : "plain"]() : null;
  if (item.fig) return set[item.sp];
  if (item.ride) return RIDE[G.env.rain ? "cape" : "plain"]()[item.sp];
  return sprites()[item.sp];
};
function paintInto(root, G, items, H) {
  const seen = new Set();
  for (const it of items) {
    const sp = sheetOf(G, it), key = it.k;
    seen.add(key);
    let el = root.querySelector(`:scope > [data-k="${key}"]`);
    const look = it.fig ? (it.cape ? "cape" : G.env.cold ? "coat" : "plain") : it.ride ? "ride" : "";
    if (el && el.dataset.look !== `${it.sp}${look}`) { el.remove(); el = null; }
    if (!el) {
      el = document.createElement("div");
      el.dataset.k = key; el.dataset.look = `${it.sp}${look}`;
      el.style.cssText = "position:absolute;left:0;top:0;pointer-events:none";
      el.innerHTML = (it.glow ? steadyGlowHtml(34, sp.w / 2, sp.h / 2, { opacity: 0.7 }) : "") + frameHtml(sp, it.f, 0, 0);
      root.appendChild(el);
    }
    const win = el.lastElementChild;
    if (el.dataset.f !== String(it.f)) { setFrame(win, sp, it.f); el.dataset.f = String(it.f); }
    win.style.transform = it.flip ? "scaleX(-1)" : "";
    el.style.transform = `translate(${Math.round(it.x - sp.w / 2)}px,${Math.round(H - it.y - sp.h)}px)`;
    el.style.opacity = String(Math.round(it.op * 100) / 100);
    el.style.zIndex = String(it.z);
    if (it.fig) { el.dataset.who = it.sp; el.dataset.pose = NAMES[it.f]; }
    else if (it.ride) { el.dataset.ride = it.sp; el.dataset.pose = String(it.f); }
    else el.dataset.thing = it.sp;
    el.dataset.x = String(Math.round(it.x)); el.dataset.y = String(Math.round(it.y));
  }
  for (const el of [...root.children]) if (el.dataset.k && !seen.has(el.dataset.k)) el.remove();
}
const SQUARE_H = 66, RIVER_H = 118;

// what the dashboard offers: the square's card and the river's, or neither
function places(run) {
  const cards = DECOR.forDecor(run.owner), list = cards.standIn ? [] : [...cards];
  const fits = list.filter((c) => c.width >= 180 && c.top < innerHeight - 40);
  if (!fits.length) return null;
  const wide = fits.filter((c) => c.width >= 260);
  const pool = wide.length ? wide : fits;
  // the river lies along the lower part of a wide card: a tall one that is
  // wholly on the screen, the lowest such, where the least is to read
  const whole = pool.filter((c) => c.top + c.height <= innerHeight + 2);
  const most = Math.max(...(whole.length ? whole : pool).map((c) => c.width));
  const widest = (whole.length ? whole : pool).filter((c) => c.width >= most - 8);
  const tall = widest.filter((c) => c.height >= 110);
  const low = [...(tall.length ? tall : widest)].sort((a, b) => b.top + b.height - (a.top + a.height));
  const riverC = blankFirst(low, { w: Math.min(320, low[0].width - 6), up: 2 })[0];
  const others = pool.filter((c) => c.el !== riverC.el && c.room >= SQUARE_H - 2);
  const squareC = blankFirst(byTop(others.length ? others : [riverC]), { w: Math.min(320, pool[0].width - 6), up: SQUARE_H - 4 })[0];
  return { square: squareC, river: riverC };
}
const squareSize = (card) => { const n = clamp(Math.floor((card.width - 6) / 80), 2, 4); return { n, w: n * 80 }; };

function surface(run, id, card, o) {
  const d = run.decorate({
    id, zone: o.zone, w: o.w, h: o.h, sink: o.sink, inset: o.zone === "bottom" ? 0 : 3,
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    data: { items: [], G: null },
    draw: (box) => {
      box.el.innerHTML = "";
      // the water ends with its card
      box.el.style.overflow = o.zone === "bottom" ? "hidden" : "visible";
      if (box.data.G) paintInto(box.el, box.data.G(box), box.data.items, o.h - o.floor);
    },
  });
  return d;
}

async function play(run, ctx) {
  const env = weatherOf(ctx), day = dayOf(ctx);
  const D = diaryOf(run, "tlxDate", { n: {} });
  const key = `${day}:${phaseKey(ctx)}`, n = D.n[key] || 0, scene = planOf(ctx, n);
  if (!(await run.settle(1500))) return;
  const P = places(run);
  run.stage.dataset.tlxScene = scene;
  if (!P) {
    // no card wide enough: the screen's bottom edge is the river, or the street
    const name = scene === "river" ? "river" : "stroll";
    const H = name === "river" ? RIVER_H : 60, W = innerWidth;
    const band = document.createElement("div");
    band.dataset.sfFixed = "1"; band.dataset.tlxBand = name;
    band.style.cssText = `position:fixed;left:0;bottom:0;width:${W}px;height:${H}px;pointer-events:none;opacity:0`;
    run.stage.appendChild(band);
    run.fx(band, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: "forwards" });
    const G = { W, H, n: 2, narrow: true, small: true, day, env };
    D.n[key] = n + 1;
    const len = name === "river" ? LENGTHS.river * 1000 : 24000;
    await roll(run, name, [{ G, root: () => band, H: H - (name === "river" ? 2 : 4) }], len);
    band.remove();
    return;
  }
  D.n[key] = n + 1;
  const sq = squareSize(P.square), narrow = P.square.width < 260;
  run.xx = run.xx || {};
  const onRiver = RIVER_SCENES.includes(scene), shared = P.square.el === P.river.el;
  const mk = (id, card, o) => {
    const have = propLive(run.xx[id]);
    if (have) return have;
    return (run.xx[id] = surface(run, id, card, o));
  };
  // a card shared by both keeps only the one the scene is on
  if (shared) for (const id of onRiver ? ["tlx-square"] : ["tlx-river"]) { const d = propLive(run.xx[id]); if (d) { run.xx[id] = null; DECOR.remove(d); } }
  const surfaces = [];
  const addSquare = () => {
    const d = mk("tlx-square", P.square, { zone: "centre-top", w: sq.w, h: SQUARE_H, sink: 4, floor: 4 });
    const G = { W: sq.w, H: SQUARE_H, n: sq.n, narrow, day, env };
    surfaces.push({ G, d, H: SQUARE_H - 4, scene: onRiver ? "idle" : scene });
  };
  const addRiver = () => {
    const d = mk("tlx-river", P.river, { zone: "bottom", h: RIVER_H, sink: RIVER_H - 2, floor: 2 });
    const w = Math.round(P.river.width);
    const G = { W: w, H: RIVER_H, n: 2, narrow: w < 260, day, env };
    surfaces.push({ G, d, H: RIVER_H - 2, scene: onRiver ? scene : "water" });
  };
  if (!shared || !onRiver) addSquare();
  if (!shared || onRiver) addRiver();
  await roll(run, scene, surfaces.map((s) => ({ ...s, root: () => { const b = boxesOf(s.d)[0]; return b ? b.el : null; } })), LENGTHS[scene] * 1000);
}

// the clock of one sequence: every 100 ms each surface is drawn anew
async function roll(run, scene, surfaces, len) {
  const S = sprites();
  const draw = (t) => {
    let notes = null;
    for (const s of surfaces) {
      const name = s.scene || scene;
      const r = name === "idle" ? { list: square(s.G, t) } : name === "water" ? { list: river(s.G, t) } : frame(name, s.G, t);
      if (name === scene || (scene === "stroll" && name === "stroll")) notes = { r, s };
      if (s.d) { s.d.data.items = r.list; s.d.data.G = () => s.G; }
      const root = s.root();
      if (root) paintInto(root, s.G, r.list, s.H);
    }
    return notes;
  };
  let last = -1;
  const t0 = performance.now();
  for (;;) {
    const t = performance.now() - t0;
    const got = draw(Math.min(t, len));
    if (got) {
      const root = got.s.root();
      if (root) for (const m of got.r.notes || []) if (m.t > last && m.t <= t) {
        rise(run, root, S.note, m.x, got.s.H - m.y, { frame: m.c, dx: m.dx, up: 20, ms: 1500, clear: !got.s.d });
        // over the water and the house fronts, not behind them
        root.lastElementChild.style.zIndex = "40";
      }
    }
    last = t;
    if (t >= len) return;
    if (!(await run.sleep(100))) return;
  }
}

defineSeason({
  id: "candelaria-de-tlacotalpan-mx",
  name: "La Candelaria de Tlacotalpan",
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.fixed(1, 31, 2, 2),
  region: "Veracruz",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    decor: { name: "the square", id: "tlx-square", min: 1 },
  },
  internals: { ART, FIGS, RIDE, CAST, POSES, NAMES, TABLE, LENGTHS, sceneOf, planOf, weatherOf, frame, phaseKey, tarimaX, bankOrDeck, pillarsAt },
});
