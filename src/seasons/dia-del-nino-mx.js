// dia-del-nino-mx: Día del Niño, 30 April (a school yard party: pennants hung at first light, a sack race to a teacher with a whistle, a clown with an endless scarf, ice cream on the bench, a ball and a bag of sweets for every child, and home through the gate)
//
// The school is the show: five primary pupils in plain clothes (two girls,
// three boys), their teacher, the school's caretaker and a hired clown with a
// plain face. The whole yard is one picture drawn on a card; without a card
// wide enough it runs along the bottom of the screen. No piñata, no brand, no
// flag, nobody from an office. Hours, order and weather are the show's own.

// ---- art: every figure is drawn from its pose, so that a hand is always at the end of its arm
const NN_PAL = {
  ...PAL,
  z: "#b97c50", Z: "#9a603c", m: "#7a3d2e", K: "#2b1a14", h: "#2a1c14", H: "#4a2e1c",
  1: "#e0662f", 2: "#2f8f83", 3: "#d9a928", 4: "#7a5aa8", 5: "#4d8ac4", 6: "#5f9e45", 7: "#c94f7c",
  q: "#3d4660", j: "#5a4a3a", C: "#b08350", c: "#8a6238", x: "#d8b47e", W: "#f4f1e8", i: "#9fb3c8", V: "#6f7b8c",
  R: "#d8342c", G: "#8d9299", P: "#c9bda6", p: "#a89c88", T: "#7c5a38", t: "#5d4128", O: "#6b7a34",
};
const NN_H = 40, NN_FEET = NN_H - 3; // the stage's height and the row the feet stand on (art px)
// Who is who: shirt, trousers or skirt, hair, skin, coat (rain or cold), size.
const NN_WHO = {
  leo: { shirt: "1", legs: "q", hair: "h", skin: "z", coat: "2", size: "child" },
  beto: { shirt: "6", legs: "j", hair: "h", skin: "Z", coat: "3", size: "small" },
  ana: { shirt: "3", legs: "4", hair: "h", skin: "z", coat: "4", size: "child", girl: "tails", skirt: true },
  sofi: { shirt: "7", legs: "q", hair: "H", skin: "Z", coat: "5", size: "child", girl: "pony" },
  dani: { shirt: "5", legs: "t", hair: "H", skin: "z", coat: "6", size: "child" },
  maestra: { shirt: "W", legs: "q", hair: "h", skin: "Z", coat: "O", size: "adult", girl: "bun" },
  conserje: { shirt: "V", legs: "j", hair: "h", skin: "z", coat: "t", size: "adult" },
  payaso: { shirt: "4", other: "3", legs: "4", hair: "H", skin: "z", coat: "4", size: "adult", clown: true },
};
const NN_KIDS = ["leo", "beto", "ana", "sofi", "dani"];
const NN_WINNERS = NN_KIDS; // the order the five win in, race after race
const NN_SIZE = { small: { legs: 4, torso: 6, half: 3 }, child: { legs: 5, torso: 7, half: 3 }, adult: { legs: 8, torso: 9, half: 4 } };

// A grid drawn in, ringed with the outline and cut to its picture: { rows, ox, oy } (ox, oy: the anchor in it).
function nnCut(g, ax, ay) {
  const h = g.length, w = g[0].length, at = (x, y) => (g[y] && g[y][x] && g[y][x] !== "." ? g[y][x] : "");
  const all = g.map((r, y) => r.map((c, x) => (c !== "." ? c : at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1) ? "o" : ".")));
  let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (all[y][x] !== ".") { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < x0) return { rows: ["."], ox: 0, oy: 0 };
  return { rows: all.slice(y0, y1 + 1).map((r) => r.slice(x0, x1 + 1).join("")), ox: ax - x0, oy: ay - y0 };
}
const nnLine = (g, x0, y0, x1, y1, ch, thick = 2) => { for (let k = 0; k < thick; k++) line(g, x0 + k, y0, x1 + k, y1, ch); };
const NN_CACHE = new Map();
const nnMemo = (key, make) => { let v = NN_CACHE.get(key); if (!v) { if (NN_CACHE.size > 900) NN_CACHE.clear(); v = make(); NN_CACHE.set(key, v); } return v; };

// The shoulders and hands of a pose, from the feet's middle (x right, y up is negative).
function nnAt(o) {
  const w = NN_WHO[o.who], s = NN_SIZE[w.size], low = { sit: s.legs - (w.size === "adult" ? 4 : 3), ground: s.legs - 1, bend: Math.min(4, s.legs - 3), bow: 3 }[o.pose] || 0;
  const hip = -s.legs + low, top = hip - s.torso;
  return { s, hip, sh: top + 1, top, half: w.clown ? 5 : s.half };
}
// One figure. o: who, pose (stand walk sit ground bend bow fallf back lift), step, look (-1 0 1), mouth (smile open),
// eyes (open shut wink), sack (0…1: how far it is pulled up), wet, coat, hood, snow, hands [[x, y], [x, y]],
// shake (the head's sideways px), nose, hat, flow (hair and scarf blown), up (the face turned up), tongue (out),
// air (the sack off the ground), whistle [x, y] (the teacher's, at the end of its cord; without it on her chest).
function nnBody(o) {
  return nnMemo("b" + JSON.stringify(o), () => {
    const w = NN_WHO[o.who], { s, hip, sh, top, half } = nnAt(o), g = grid(46, 52), X = 23, Y = 48, [P, H] = pen(g);
    const look = o.look || 0, coat = o.coat ? w.coat : null;
    const head = (cx, ty) => { // 9 wide, 7 tall, its top row ty
      const hair = w.hair, sk = w.skin, hx = cx + (o.shake || 0);
      const up = o.up ? 1 : 0; // the face turned up: less hair, the features a row higher
      H(hx - 2, hx + 2, ty, hair); H(hx - 3, hx + 3, ty + 1, hair); if (up) H(hx - 2, hx + 2, ty + 1, sk);
      for (let y = 2; y <= 5; y++) H(hx - 3, hx + 3, ty + y, sk);
      H(hx - 2, hx + 2, ty + 6, sk);
      for (let y = 1; y <= 3; y++) { P(hx - 4, ty + y, hair); P(hx + 4, ty + y, hair); }
      if (w.girl === "tails") for (let y = 4; y <= 8; y++) { P(hx - 4, ty + y, hair); P(hx + 4 + (o.flow && y > 5 ? 1 : 0), ty + y, hair); P(hx - 5, ty + y, y > 5 ? hair : "."); P(hx + 5 + (o.flow ? 1 : 0), ty + y, y > 5 ? hair : "."); }
      if (w.girl === "pony") { for (let y = 2; y <= 7; y++) { P(hx - 5 * (o.flow ? -1 : 1), ty + y, hair); P(hx - 6 * (o.flow ? -1 : 1), ty + y - (o.flow ? 2 : 0), y > 3 ? hair : "."); } }
      if (w.girl === "bun") { H(hx - 1, hx + 1, ty - 1, hair); P(hx - 4, ty + 4, hair); P(hx + 4, ty + 4, hair); }
      const eye = (dx, shut) => { if (shut) H(hx + dx - (dx < 0 ? 1 : 0) + look, hx + dx + (dx < 0 ? 0 : 1) + look, ty + 3 - up, "m"); else P(hx + dx + look, ty + 3 - up, "K"); };
      eye(-2, o.eyes === "shut" || o.eyes === "wink"); eye(2, o.eyes === "shut");
      if (o.mouth === "open") { H(hx - 1 + look, hx + look, ty + 5 - up, "m"); P(hx + look, ty + 6 - up, "m"); }
      else H(hx - 1 + look, hx + look, ty + 5 - up, "m");
      if (o.tongue) H(hx + 1 + look, hx + 2 + look, ty + 5 - up, "R");
      if (w.clown) {
        if (o.nose !== false) { H(hx - 1 + look, hx + look, ty + 3, "R"); H(hx - 1 + look, hx + look, ty + 4, "R"); }
        if (o.hat !== false) { H(hx - 2, hx + 1, ty - 3, "2"); H(hx - 2, hx + 1, ty - 2, "2"); H(hx - 2, hx + 1, ty - 1, "y"); H(hx - 4, hx + 3, ty, "2"); }
      }
      if (o.hood) { const hc = w.coat; H(hx - 3, hx + 3, ty - 1, hc); H(hx - 4, hx + 4, ty, hc); H(hx - 4, hx - 2, ty + 1, hc); H(hx + 2, hx + 4, ty + 1, hc); H(hx - 1, hx + 1, ty + 1, hair); for (let y = 2; y <= 6; y++) { P(hx - 4, ty + y, hc); P(hx + 4, ty + y, hc); } P(hx - 3, ty + 6, hc); P(hx + 3, ty + 6, hc); }
      if (o.snow) { P(hx - 5, ty + 7, "n"); P(hx + 5, ty + 7, "n"); }
    };
    // The sack: limp cloth. Held up at two corners it sags between them, creases run down from the hands, the spare cloth folds at the feet.
    const [cl, cr, li] = o.wet ? ["T", "t", "c"] : ["C", "c", "x"];
    const sackRows = (x, h, e) => {
      const at = (r) => Y - h + r;
      if (h < 5) { for (let i = 0; i < h; i++) { const w2 = e + (i && i === h - 1 ? 1 : 0); H(x - w2, x + w2 - (i % 2), at(i), i === 0 ? li : cl); for (let k = -w2 + 1 + i; k < w2; k += 4) P(x + k, at(i), cr); } return; }
      H(x - e - 1, x - e + 1, at(0), cl); H(x + e - 1, x + e + 1, at(0), cl); // the two corners in the hands
      H(x - e, x + e, at(1), cl); H(x - e + 2, x + e - 2, at(1), cr); // the mouth sags between them
      for (let i = 2; i < h; i++) {
        const tail = h - 1 - i;
        if (o.air && !tail) { H(x - 4, x - 1, at(i), cl); P(x - 4, at(i), cr); P(x + 2, at(i), cl); continue; } // empty at the end it flaps under the feet
        H(x - e + (tail < 2 && !o.air ? 0 : 1), x + e - (tail && tail < 3 ? 0 : 1), at(i), cl);
        if (tail > 1) { P(x - e + 2, at(i), cr); if (i > 2) P(x + e - 3, at(i), cr); } // long creases straight down
        else if (tail) { H(x - 2, x, at(i), li); P(x + 1, at(i), cr); P(x + 4, at(i), cr); } // and folds at the feet
        else { H(x - e - 1, x - e, at(i), cl); P(x - 2, at(i), cr); P(x + 3, at(i), li); }
      }
      P(x, at(3), li);
      if (o.wet) { P(x - 1, at(3), "i"); P(x + 3, at(4), "i"); }
    };
    if (o.pose === "fallf") { // forwards onto his hands
      for (let i = 0; i < 9; i++) { const x = X - 10 + i; for (let y = Y - 7 + Math.round(i / 4) - 2; y <= Y - 1; y++) P(x, y, i === 2 || i === 6 || (i === 4 && y > Y - 4) ? cr : cl); }
      for (let y = Y - 9; y <= Y - 4; y++) H(X - 1, X + 5, y, coat || w.shirt);
      nnLine(g, X + 2, Y - 5, X + 3, Y - 1, coat || w.shirt); nnLine(g, X + 10, Y - 5, X + 11, Y - 1, coat || w.shirt);
      head(X + 8, Y - 12);
      H(X + 3, X + 4, Y - 1, w.skin); H(X + 11, X + 12, Y - 1, w.skin);
      return nnCut(g, X, Y);
    }
    if (o.pose === "back") { // on his back, the sack upright with his feet kicking in it
      const k = o.step ? 1 : 0, sk = cl;
      [[-2, 4], [-3, 4], [-4, 3], [-4, 3], [-4, 3], [-5, 2], [-5, 2], [-5, 2], [-5, 2], [-4, 1]].forEach(([a, z], i) => { const y = Y - 13 + i, d = i < 5 ? -k : 0; H(X + a + d, X + z + d, y, sk); P(X + a + d, y, cr); if (i > 1 && i < 9) P(X + d + Math.round(i / 3) - 1, y, cr); if (i === 3 || i === 7) P(X + 1 + d, y, li); });
      H(X - 2 - k, X - k, Y - 14, sk); H(X + 1 - k, X + 3 - k, Y - 14 + (k ? -1 : 0), sk); // the two feet under the cloth
      H(X - 4, X + 2, Y - 4, li); P(X - 1, Y - 4, cr);
      for (let y = Y - 4; y <= Y - 1; y++) H(X - 1, X + 7, y, coat || w.shirt);
      head(X + 10, Y - 8);
      nnLine(g, X + 5, Y - 4, X + 7, Y - 10, coat || w.shirt); H(X + 7, X + 8, Y - 11, w.skin);
      return nnCut(g, X, Y);
    }
    const cloth = coat || w.shirt, legs = w.legs, foot = "k";
    // legs
    const leg = (x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) H(x0, x1, y, ch); };
    if (o.sack == null || o.sack < 0.95) {
      if (o.pose === "ground") { H(X - 6, X + 6, Y - 2, legs); H(X - 5, X + 5, Y - 1, legs); H(X - 7, X - 5, Y - 1, foot); H(X + 5, X + 7, Y - 1, foot); }
      else if (o.pose === "sit") { // on the bench, turned to the right: the thighs forward, the knees bent, the feet on the ground
        const ad = w.size === "adult", kn = ad ? 8 : 6, skin = w.skirt ? w.skin : legs;
        for (let y = ad ? -6 : -5; y <= -4; y++) { H(X - 2, X + kn, Y + y, legs); if (w.skirt) H(X + 5, X + kn, Y + y, skin); }
        leg(X + kn - 1, X + kn, Y - 3, Y - 2, skin); H(X + kn - 1, X + kn + 2, Y - 1, foot);
      } else if (w.clown) {
        const d = o.pose === "walk" ? (o.step ? 2 : 0) : 0;
        leg(X - 5 - d, X - 2 - d, Y + hip, Y - 3, w.shirt); leg(X + 1 + d, X + 4 + d, Y + hip, o.pose === "lift" ? Y - 5 : Y - 3, w.other);
        const socks = o.socks;
        H(X - 8 - d, X - 2 - d, Y - 2, socks ? "W" : "R"); H(X - (socks ? 5 : 8) - d, X - 2 - d, Y - 1, socks ? "W" : "R");
        if (o.pose === "lift") { nnLine(g, X + 3, Y - 5, X + 8, Y - 5, w.other); H(X + 8, X + 12, Y - 5, "R"); H(X + 8, X + 12, Y - 4, "R"); }
        else { H(X + 1 + d, X + 7 + d, Y - 2, socks ? "W" : "R"); H(X + 1 + d, X + (socks ? 4 : 7) + d, Y - 1, socks ? "W" : "R"); }
      } else if (o.pose === "walk" && o.step) {
        for (let i = 0; i < -hip; i++) { const k = Math.round((i * 2) / (-hip - 1 || 1)); H(X - 2 - k, X - 1 - k, Y + hip + i, legs); H(X + 1 + k, X + 2 + k, Y + hip + i, legs); }
        H(X - 5, X - 3, Y - 1, foot); H(X + 3, X + 5, Y - 1, foot);
      } else {
        const bare = w.skirt ? w.skin : legs, wide = w.size === "adult" ? 3 : 2;
        leg(X - wide, X - 1, Y + hip, Y - 2, bare); leg(X + 1, X + wide, Y + hip, Y - 2, bare);
        H(X - wide - 1, X - 1, Y - 1, foot); H(X + 1, X + wide + 1, Y - 1, foot);
      }
    }
    // body
    for (let y = top; y < hip; y++) {
      const flare = o.coat && y > top + 2 ? 1 : 0, e = half + flare;
      if (w.clown) { const b = y > top + 1 ? 1 : 0; H(X - half - b, X, Y + y, coat || w.shirt); H(X + 1, X + half + b, Y + y, coat || w.other); }
      else H(X - e, X + e, Y + y, cloth);
    }
    if (w.skirt && !o.coat && o.pose !== "ground" && o.pose !== "sit") { H(X - 4, X + 4, Y + hip - 1, legs); H(X - 4, X + 4, Y + hip, legs); }
    else if (!w.clown && !o.coat && o.pose !== "sit") H(X - half, X + half, Y + hip - 1, legs);
    if (w.clown) for (const k of [2, 4, 6]) { P(X, Y + top + k, "y"); P(X + 1, Y + top + k, "y"); }
    if (o.coat) { for (let y = top + 1; y < hip; y += 2) P(X, Y + y, "k"); }
    if (o.scarf) { H(X - 3, X + 3, Y + top, "R"); nnLine(g, X + 2, Y + top, X + (o.flow ? 7 : 2), Y + top + (o.flow ? 2 : 4), "R"); }
    head(X + (o.pose === "bow" ? look * 2 : 0), Y + top - (o.pose === "bow" || o.pose === "bend" ? 5 : 7));
    if (o.snow) for (const d of [-1, 1]) { const a = X + d * (half + 1), b = X + d * (half - 1); H(Math.min(a, b), Math.max(a, b), Y + top, "n"); H(Math.min(a, b), Math.max(a, b), Y + top + 1, "i"); }
    // the sack, from the feet up to the waist
    if (o.sack) { const h = Math.max(2, Math.round((-hip + 2) * o.sack)); sackRows(X, h, half + 2); }
    // arms: from the shoulder to where each hand is
    const hands = o.hands || [[-half - 1, hip + 1], [half + 1, hip + 1]];
    hands.forEach(([hx, hy, ex, elb], i) => {
      if (elb != null) { const sl = w.clown ? (i ? w.other : w.shirt) : cloth; nnLine(g, X + (i ? half - 1 : -half), Y + sh, X + ex, Y + elb, sl); nnLine(g, X + ex, Y + elb, X + hx, Y + hy, sl); return; }
      const sx = X + (i ? half - 1 : -half), sleeve = w.clown ? (i ? w.other : w.shirt) : cloth, ey = Y + hy;
      const outw = (i ? 1 : -1) * half;
      if (Math.abs(hx) < half && hy > top) nnLine(g, sx, Y + sh, X + outw, Y + Math.min(hip - 1, hy + 2), sleeve), nnLine(g, X + outw, Y + Math.min(hip - 1, hy + 2), X + hx, ey, sleeve, 1);
      else nnLine(g, sx, Y + sh, X + hx - (i ? 1 : 0), ey, sleeve);
    });
    if (o.who === "maestra") { // the whistle on its cord round her neck
      const [wx, wy] = o.whistle || [0, top + 6];
      line(g, X - 2, Y + top, X + wx, Y + wy - 1, "R"); line(g, X + 2, Y + top, X + wx, Y + wy - 1, "R");
      if (!o.whistle) { H(X - 1, X + 1, Y + wy, "G"); H(X, X + 1, Y + wy + 1, "G"); }
    }
    return nnCut(g, X, Y);
  });
}
// A hand: two by two skin pixels.
const nnHandPic = (skin) => nnMemo("hand" + skin, () => ({ rows: [skin + skin, skin + skin], ox: 1, oy: 1 }));
// Small things, anchored at their middle bottom (the ball at its centre).
function nnThing(kind, v = "R") {
  return nnMemo("t" + kind + v, () => {
    const g = grid(22, 22), [P, H, V] = pen(g), X = 11, Y = 18;
    if (kind === "ball") { [[-1, 1], [-2, 2], [-3, 3], [-3, 3], [-3, 3], [-2, 2], [-1, 1]].forEach(([a, b], i) => H(X + a, X + b, Y - 6 + i, v)); P(X - 1, Y - 5, "n"); P(X - 2, Y - 4, "n"); return nnCut(g, X, Y - 3); }
    if (kind === "bag") { H(X - 1, X + 1, Y - 5, "x"); P(X, Y - 4, "c"); H(X - 1, X + 1, Y - 3, "x"); H(X - 2, X + 1, Y - 2, "x"); H(X - 2, X + 1, Y - 1, "x"); V(X + 1, Y - 2, Y - 1, "C"); return nnCut(g, X, Y - 4); } // held by its twisted neck
    if (kind === "blown0" || kind === "blown1") { // an empty paper bag on the wind, turning over
      const pic = kind === "blown0" ? ["xWx.....", "xxxCC...", ".xxxxCxx", ".xxxxxCx", "..xxxxxx", "....xxx."] : ["....xWx.", "..xxxxxx", ".xxxxCCx", "xxxCCxx.", "xCCxxxx.", ".xxxx...", "..x....."];
      pic.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(X - 4 + x, Y - 7 + y, c); })); return nnCut(g, X, Y - 4); }
    if (kind === "cone" || kind === "cone2" || kind === "cone3") { // what is eaten is gone: the whole scoop, half of it, the cone alone
      if (kind === "cone") { H(X - 1, X + 1, Y - 7, v); H(X - 2, X + 2, Y - 6, v); } if (kind !== "cone3") H(X - (kind === "cone" ? 2 : 1), X + 2, Y - 5, v); H(X - 2, X + 2, Y - 4, "x"); H(X - 1, X + 1, Y - 3, "C"); H(X - 1, X + 1, Y - 2, "x"); P(X, Y - 1, "C"); P(X, Y, "C"); return nnCut(g, X, Y - 1); }
    if (kind === "cup") { for (let y = Y - 4; y <= Y; y++) H(X - 2, X + 1, y, "W"); H(X - 2, X + 1, Y - 2, "5"); P(X + 2, Y - 3, "W"); P(X + 2, Y - 2, "W"); return nnCut(g, X, Y - 1); }
    if (kind === "whistle") { H(X - 2, X + 1, Y - 1, "G"); H(X - 1, X, Y, "G"); return nnCut(g, X, Y); }
    if (kind === "blowing") { H(X - 1, X + 1, Y, "G"); P(X - 1, Y - 1, "G"); return nnCut(g, X, Y); }
    if (kind === "hat") { H(X - 2, X + 1, Y - 3, "2"); H(X - 2, X + 1, Y - 2, "2"); H(X - 2, X + 1, Y - 1, "y"); H(X - 4, X + 3, Y, "2"); return nnCut(g, X, Y); }
    if (kind === "shoes") { // a pair hung by the laces, heels up
      for (const d of [-4, 1]) { V(X + d + 1, Y - 8, Y - 7, "k"); H(X + d, X + d + 1, Y - 6, "R"); H(X + d, X + d + 1, Y - 5, "R"); H(X + d, X + d + 2, Y - 4, "R"); H(X + d, X + d + 3, Y - 3, "R"); H(X + d, X + d + 3, Y - 2, "R"); H(X + d + 1, X + d + 2, Y - 1, "R"); } H(X - 3, X + 2, Y - 9, "k"); return nnCut(g, X, Y - 9); }
    if (kind === "nose") { H(X - 1, X, Y - 2, "R"); H(X - 2, X + 1, Y - 1, "R"); H(X - 1, X, Y, "R"); return nnCut(g, X, Y); }
    return nnCut(g, X, Y);
  });
}
const NN_BALLS = ["R", "5", "3", "4", "6", "7"]; // in the net, the top one first: the order they are given in
// Whose ball is whose, from the net to the walk home; the green one goes over the wall and lies there at night.
const NN_BALL_OF = { ana: "R", dani: "5", leo: "7", sofi: "3", beto: "4" }, NN_LOST = "6";
// The net bag on the ground: slack rope mesh over the balls in it, its loose neck fallen to one side. The balls keep their places as those on top are
// taken; empty it is a little heap, or hangs limp from a hand (up).
function nnNet(balls, up) {
  return nnMemo("net" + balls.join("") + (up ? "up" : ""), () => {
    const g = grid(26, 22), [P, H] = pen(g), X = 12, Y = 19, n = balls.length, at = [[-5, -3], [1, -3], [6, -3], [-3, -8], [3, -8], [0, -12]];
    const mesh = (x, y) => ((x + y + 40) % 4 === 0 || (x - y + 40) % 4 === 0 ? "c" : "P");
    if (!n && up) { for (let y = -12; y <= 0; y++) { const e = y < -9 ? 0 : y < -6 ? 1 : 2; for (let x = -e; x <= e + 1; x++) P(X + x, Y + y, mesh(x, y)); } return nnCut(g, X, Y); }
    if (!n) { for (let y = -3; y <= 0; y++) for (let x = -7 - y; x <= 7 + y; x++) P(X + x, Y + y, mesh(x, y)); return nnCut(g, X, Y); }
    const put = balls.map((c, i) => [c, ...at[n - 1 - i]]).reverse();
    for (const [c, ax, ay] of put) { const b = nnThing("ball", c); b.rows.forEach((w, y) => [...w].forEach((ch, x) => { if (ch !== ".") P(X + ax - b.ox + x, Y + ay - b.oy + y, ch); })); }
    for (let x = -11; x <= 12; x++) for (let y = -18; y <= 0; y++) if (g[Y + y][X + x] !== "." && ((x + y + 40) % 5 === 0 || (x - y + 40) % 5 === 0)) P(X + x, Y + y, "P");
    const top = Y + put[n - 1][2] - 3, tx = X + put[n - 1][1]; // the neck, gathered by a cord and flopped over
    H(tx - 3, tx + 3, top - 1, "P"); H(tx - 1, tx + 5, top - 2, "P"); H(tx, tx + 1, top - 2, "c"); H(tx + 4, tx + 8, top - 1, "P"); H(tx + 6, tx + 8, top, "P"); P(tx + 7, top - 1, "c");
    H(X - 8, X + (n < 2 ? -2 : n < 3 ? 4 : 9), Y, "P");
    return nnCut(g, X, Y);
  });
}
// The paper bags still to be given, standing in a basket with their twisted necks out of it.
const nnBasket = (n) => nnMemo("basket" + n, () => {
  const g = grid(18, 14), [P, H] = pen(g), X = 8, Y = 11;
  for (const d of [-3, 3, 0, -1, 1].slice(0, n).map((d, i) => (i < 3 ? [d, 0] : [d * 2 - (d < 0 ? 0 : 0), 2]))) { H(X + d[0] - 1, X + d[0] + 1, Y - 8 - d[1], "x"); P(X + d[0], Y - 7 - d[1], "C"); H(X + d[0] - 1, X + d[0] + 1, Y - 6 - d[1], "x"); H(X + d[0] - 1, X + d[0] + 1, Y - 5, "x"); }
  H(X - 5, X + 5, Y - 4, "c"); for (let y = 0; y < 3; y++) for (let x = -4; x <= 4; x++) P(X + x, Y - 3 + y, (x + y + 8) % 2 ? "T" : "c"); H(X - 4, X + 4, Y, "t");
  return nnCut(g, X, Y - 4);
});
// What the clown brings to the snack by its handle: the cool box, in the cold a pot with a lid.
const nnCarried = (pot) => nnMemo("carried" + pot, () => {
  const g = grid(18, 16), [P, H] = pen(g), X = 8, Y = 13;
  H(X - 2, X + 2, Y - 8, "k"); // the handle
  if (pot) { H(X - 3, X + 3, Y - 7, "i"); H(X - 5, X + 5, Y - 6, "V"); for (let y = Y - 5; y < Y; y++) H(X - 4, X + 4, y, "i"); H(X - 3, X + 3, Y, "V"); for (let y = Y - 5; y < Y; y++) P(X + 3, y, "V"); }
  else { H(X - 5, X + 5, Y - 7, "W"); H(X - 5, X + 5, Y - 6, "W"); for (let y = Y - 5; y <= Y; y++) H(X - 5, X + 5, y, "5"); H(X - 2, X + 2, Y - 4, "W"); }
  return nnCut(g, X, Y);
});
// A sack with nobody in it: lying where it was left, and carried by its rim.
const nnSack = (kind, wet) => nnMemo("sack" + kind + wet, () => {
  const pic = { heap: [".CC......CC.", "xCCC....CCCC", "CCcCCxCCCcCC", ".CCCcCCcCCC."], held: ["..xC..", ".xCcC.", ".CCcC.", "CCcCC.", "CCcCCC", "CcCCcC", "CcCCcC", ".CC.C."],
    bench: ["..CCCCCC...", ".CttttttC..", ".CCttttCC..", "..CCcCCCC..", ".CCCcCCcC..", ".CCcCCCcCC.", "CCCcCCCcCCC", "CCCCCcCCCCC"] }[kind];
  const g = grid(18, 12); pic.forEach((r, y) => [...r].forEach((c, x) => px(g, x + 2, y + 2, wet ? { C: "T", c: "t", x: "c" }[c] || c : c)));
  return nnCut(g, kind === "held" ? 5 : 8, kind === "held" ? 2 : kind === "bench" ? 10 : 5);
});
// The scarf taken in again: a bright armful with its end hanging out.
const nnBundle = () => nnMemo("bundle", () => { const g = grid(14, 16), [, H] = pen(g), c = ["7", "3", "5", "6", "1"]; [[3, 8], [2, 10], [1, 10], [2, 9]].forEach(([x0, x1], i) => { for (let x = x0; x <= x1; x++) H(x, x, 2 + i, c[((x + i) >> 1) % 5]); }); for (let y = 6; y < 13; y++) H(3, 5, y, c[(y >> 1) % 5]); return nnCut(g, 6, 3); });
const nnLadder = () => nnMemo("ladder", () => {
  const g = grid(16, 26), [, H, V] = pen(g), X = 8, Y = 24;
  V(X - 4, Y - 19, Y - 1, "C"); V(X + 4, Y - 19, Y - 1, "C");
  for (let y = Y - 3; y >= Y - 18; y -= 5) H(X - 3, X + 3, y, "x");
  return nnCut(g, X, Y);
});
const nnCat = (f) => nnMemo("cat" + f, () => {
  const g = grid(20, 14), [P, H, V] = pen(g), X = 9, Y = 12;
  for (let y = Y - 5; y <= Y - 3; y++) H(X - 4, X + 4, y, "a");
  for (let y = Y - 8; y <= Y - 4; y++) H(X - 7, X - 3, y, "a");
  P(X - 7, Y - 9, "a"); P(X - 3, Y - 9, "a"); P(X - 6, Y - 7, "y"); P(X - 4, Y - 7, "y");
  V(X + 5, Y - 9, Y - 4, "a"); P(X + 6, Y - 9, "a");
  for (const x of f ? [X - 4, X - 1, X + 2, X + 4] : [X - 3, X - 2, X + 1, X + 3]) V(x, Y - 2, Y - 1, "a");
  return nnCut(g, X, Y);
});
// A clap: two short strokes beside the hands (f: on the left).
const nnClap = (f) => nnMemo("clap" + f, () => ({ rows: ["..3", ".3.", "...", "333"].map((w) => (f ? [...w].reverse().join("") : w)), ox: 1, oy: 2 }));
const nnMark = () => nnMemo("mark", () => ({ rows: ["y....", ".y...", "...yy", "yyyyy", "...yy", ".y...", "y...."], ox: 4, oy: 3 }));
// Breath: k 0, 1, 2 as it grows; f: it goes to the left.
const nnPuff = (k, f) => nnMemo("puff" + k + f, () => { const rows = [["VWV", ".VV"], [".VVV.", "VWWWV", ".VWWV", "..VV."], ["..VVV..", ".VWWWV.", "VWWWWWV", ".VVWWV.", "...VV.."]][k].map((r) => (f ? [...r].reverse().join("") : r)); return { rows, ox: f ? rows[0].length - 1 : 0, oy: k + 1 }; });
const nnSteam = (k) => nnMemo("steam" + k, () => ({ rows: k ? [".ii.", "iWi.", "iWi.", ".iWi", ".iWi", "iWi.", "iWi.", ".i.."] : ["..i.", ".iWi", ".iWi", "iWi.", "iWi.", ".iWi", ".iWi", "..i."], ox: 2, oy: 7 }));

const NN_ART = {
  pupils: { frames: ["stand", "walk"].map((pose) => nnFit(nnBody({ who: "leo", pose, step: 1 }))), pal: NN_PAL },
  clown: { frames: [nnFit(nnBody({ who: "payaso", pose: "stand" }))], pal: NN_PAL },
  teacher: { frames: [nnFit(nnBody({ who: "maestra", pose: "stand" }))], pal: NN_PAL },
  ball: { frames: [nnThing("ball").rows], pal: NN_PAL },
  cone: { frames: [nnThing("cone", "7").rows], pal: NN_PAL },
};
// The figures are painted on the canvas from their grids; letting go of the art lets go of those.
const NN_PICTURES = lazyArt(NN_ART), nnRelease = NN_PICTURES.release;
NN_PICTURES.release = () => { NN_CACHE.clear(); nnRelease(); };
// A figure's picture padded into one frame size, for the art's own list.
function nnFit(p) { return stamp(blank(40, 40), p.rows, 20 - p.ox, 39 - p.oy); }

// ---- the plan
function nnWeather(ctx) {
  const t = ctx.temperature, snow = ctx.family === "snow", storm = ctx.family === "storm", rain = ctx.family === "rain" || storm;
  const cold = snow || ctx.band === "freezing" || ctx.band === "cold" || (t != null && t < 8);
  return { rain, storm, snow, cold, fog: ctx.family === "fog", wind: windOf(ctx) >= 2, hot: !rain && !cold && (ctx.band === "hot" || (t != null && t >= 28)), dark: ctx.phase === "night" };
}
// The scenes of this part of the day, the one that opens first.
function nnSceneOf(ctx) {
  if (ctx.phase === "night") return ["empty-yard"];
  if (ctx.phase === "dawn") return ["hang", "empty-yard"];
  if (ctx.phase === "dusk") return ["gifts", "go-home"];
  return ctx.phase === "morning" ? ["race", "clown"] : ["snack", "race", "clown"];
}
// Which of them plays as the n-th sequence of the part: in the afternoon the snack once, then the two in turn; at dawn the hanging once, at dusk the gifts once.
function nnTurn(list, n) {
  if (list.length === 3) return n === 0 ? list[0] : list[1 + ((n - 1) % 2)];
  if (list[0] === "gifts" || list[0] === "hang") return list[Math.min(n, 1)];
  return list[n % list.length];
}
// The n-th race (from 0): who wins, who is second, who bumps, who falls (never the same twice running), who waits at the line.
function nnRaceCast(n, lastFell) {
  const winner = NN_WINNERS[n % 5], second = winner === "ana" ? "sofi" : "ana";
  const rest = NN_KIDS.filter((k) => k !== winner && k !== second);
  let i = n % 3;
  if (rest[i] === lastFell) i = (i + 1) % 3;
  const faller = rest[i], others = rest.filter((k) => k !== faller);
  const third = others[n % 2], waits = others.find((k) => k !== third);
  return { winner, second, third, faller, waits };
}

const NN_PACE = 25; // art px a second, walking off
// Where things are on a yard of width W. From the left: the net of balls in its own place at the wall, the bench beside it, the roof over both as far
// as its post, and the gate at the right end. Nobody stops, sits or hops left of x = 21, so the net stays clear at every width.
function nnPlaces(W, P, bottom) {
  const end0 = Math.round(W * (W < 140 ? 0.86 : 0.8)), roof = bottom ? null : end0, edge = P.storm && !bottom ? roof : W, narrow = edge < 148;
  const fx = edge - 10, tx = narrow ? edge - 12 : fx - 13, line = narrow ? tx - 34 : Math.max(tx - 57, 78);
  const pitch = W < 180 ? 13 : 15, snackers = Math.max(2, Math.min(5, Math.floor((end0 - 52) / pitch)));
  const end = narrow ? { winner: tx - 12, faller: tx - 26 } : { winner: tx - 13, second: tx - 25, third: tx - 37, faller: tx - 49 };
  return { roof, edge, narrow, fx, tx, line, end, snackers, pitch, bench: 24, benchW: 17 + snackers * pitch, net: 11 };
}

// ---- the scenes: sc(t) puts what stands on the yard at time t
const nnLerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
const nnSpan = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
// The list of one picture: things in drawing order.
function nnPicture(V) {
  const list = [], P = V.P, t = V.t;
  const put = (k, pic, x, y = NN_FEET, o = {}) => list.push({ k, pic, x: Math.round(x), y: Math.round(y), ...o });
  // x fade: a figure at the card's very end is pale
  const ends = (x) => Math.max(0, Math.min(1, (Math.min(x, V.W - x) + 1) / 8));
  // A figure at x: its body, then what it holds (things), then its hands.
  const man = (key, who, x, o = {}) => {
    const w = NN_WHO[who], wet = P.rain, x0 = key.length * 11 + key.charCodeAt(key.length - 1) * 7; // (x0: everybody breathes in his own time)
    const opt = { who, pose: o.pose || "stand", coat: (wet || P.cold) || undefined, hood: wet || undefined, snow: P.snow || undefined, scarf: (P.cold && !wet) || undefined, flow: P.wind || undefined, wet: wet || undefined };
    for (const k of ["step", "look", "mouth", "eyes", "sack", "shake", "nose", "hat", "socks", "up", "tongue", "air", "whistle"]) if (o[k] != null) opt[k] = o[k];
    if (P.wind && opt.look == null) opt.look = 0;
    const geo = nnAt(opt), y = o.y != null ? o.y : NN_FEET, a = (o.a != null ? o.a : 1) * ends(x);
    const hands = o.hands || [[-geo.half - 1, geo.hip + 1], [geo.half + 1, geo.hip + 1]];
    if (!["fallf", "back"].includes(opt.pose)) opt.hands = hands;
    put(key, nnBody(opt), x, y, { a, who, pose: opt.pose, sack: opt.sack || 0, coat: !!opt.coat, hood: !!opt.hood, hands: hands.map(([hx, hy]) => [Math.round(x + hx), Math.round(y + hy)]) });
    for (const th of o.things || []) put(th.k, th.pic, x + th.x, y + th.y, { a, by: key, c: th.c });
    if (opt.hands && o.show !== false) hands.forEach(([hx, hy]) => put(key + "-hand", nnHandPic(w.skin), x + hx, y + hy, { a }));
    const q = (t * 1.1 + x0 / 17) % 2;
    if (P.cold && q < 1.4) { // it starts beside the mouth, on the side he looks to, goes with him, drifts off and thins out; never over a face
      const f = opt.look < 0 && !["fallf", "back"].includes(opt.pose), k = q / 1.4, [mx, my] = opt.pose === "back" ? [13, -11] : opt.pose === "fallf" ? [14, -8] : [6, geo.top - 2];
      put(key + "-breath", nnPuff(k < 0.2 ? 0 : k < 0.5 ? 1 : 2, f), x + (f ? -1 : 1) * (mx + k * 4), y + my - k * 7, { a: a * (k > 0.75 ? (1 - k) * 4 : 1), breath: true });
    }
    return geo;
  };
  const walking = (moving) => (moving ? { pose: "walk", step: Math.floor(t * 5) % 2 } : {});
  // Enter together from one end: everybody the same distance, so nobody passes anybody.
  const enter = (dests, dir, secs) => {
    const d = dir > 0 ? Math.max(...dests) + 3 : V.W + 3 - Math.min(...dests);
    return dests.map((to) => { const x = dir > 0 ? Math.min(to, to - d + (d * t) / secs) : Math.max(to, to + d - (d * t) / secs); return { x, moving: t < secs }; });
  };
  // Walk off from x at t0, all at one pace, so that again nobody passes anybody; out of sight beyond the edge.
  const off = (x, t0, dir = 1, now = t) => (now > t0 ? x + dir * (now - t0) * NN_PACE : x);
  return { list, put, man, walking, enter, ends, off };
}

const NN_SCENES = {
  "empty-yard": { secs: () => 10, run(V, S) {
    const x = nnLerp(V.W + 4, -6, V.t / 10);
    S.put("cat", nnCat(Math.floor(V.t * 4) % 2), x, NN_FEET - (V.bottom ? 0 : 12), // on the wall; without one, on the ground
       { a: S.ends(x) });
    if (V.after) {
      S.put("left-sack", nnSack("bench", V.P.rain), V.bench + 20, NN_FEET - 3);
      S.put("ball-by-wall", nnThing("ball", NN_LOST), V.W - 25, NN_FEET - 4);
    }
  } },

  hang: { secs: () => 18, run(V, S) {
    const { t, W, line } = V, lx = W - 26, cx = lx - 13;
    // in from the right end, the ladder carried between them; nobody has to pass anybody afterwards, and out the same way
    const [c, ld, m] = S.enter([cx, lx, lx + 8], -1, 3), T0 = 16.2, out = t > T0;
    const up = nnSpan(t, 3.4, 5.4) - nnSpan(t, 8, 9.6), rise = Math.round(up * 8), onLadder = t >= 3.4 && t < 9.6;
    const mx = t < 3 ? m.x : t < 3.4 ? nnLerp(lx + 8, lx, nnSpan(t, 3, 3.4)) : t < 9.6 ? lx : S.off(nnLerp(lx, lx + 8, nnSpan(t, 9.6, 10)), T0);
    const tie = t >= 5.4 && t < 8, looking = t >= 10 && t < 11.5, climb = Math.floor(t * 4) % 2, lax = t < 3 ? ld.x : S.off(lx, T0);
    S.put("ladder", nnLadder(), lax, NN_FEET - (t < 3 || out ? 1 : 0), { a: S.ends(lax) });
    S.man("teacher", "maestra", mx, { y: NN_FEET - rise, ...(t < 3.4 || out || (t >= 9.6 && t < 10) || (onLadder && !tie) ? S.walking(true) : {}),
      look: out ? 1 : -1, up: looking || undefined, mouth: looking ? "open" : "smile",
      hands: tie ? [[-6, -23 - climb], [6, -24 + climb]] : onLadder ? [[-5, -15 - climb * 3], [5, -18 + climb * 3]] : out ? [[-7, -10], [5, -9]] : null });
    const draw = t >= 11.5, stroke = nnSpan(t, 12.9, 14.3), walkTo = line + 10, done = line + 15;
    const chalk = nnMemo("chalk", () => ({ rows: ["ooo", "oWo", "oWo", "ooo"], ox: 1, oy: 2 }));
    if (!draw) S.man("caretaker", "conserje", t < 3 ? c.x : cx, { ...S.walking(t < 3), look: t < 3 ? -1 : 1, up: looking || undefined, mouth: looking ? "open" : "smile", hands: [[7, -13], [8, -8]] });
    else if (t < 12.8) S.man("caretaker", "conserje", nnLerp(cx, walkTo, nnSpan(t, 11.5, 12.8)), { ...S.walking(true), look: -1, hands: [[-6, -8], [5, -9]], things: [{ k: "chalk", pic: chalk, x: -7, y: -8 }] });
    else if (t < 14.5) {
      const hx = line - 2 + Math.round(stroke * 8), hy = -1 - Math.round(stroke * 5), bx = walkTo + stroke * 5;
      S.man("caretaker", "conserje", bx, { pose: "bend", look: -1, hands: [[Math.round(hx - bx), hy], [6, -8]] });
      S.put("chalk", chalk, hx, NN_FEET + hy);
    } else { // back to the ladder, and out with it
      const back = nnSpan(t, 14.6, T0 - 0.1);
      S.man("caretaker", "conserje", out ? S.off(cx, T0) : nnLerp(done, cx, back), { ...S.walking(t > 14.6), look: 1, hands: back >= 1 ? [[7, -13], [8, -8]] : null });
    }
  }, // the string lies along the wall, tied at the far end; she carries the near end up and pulls it taut
    marks: (t) => ({ lying: true, lift: nnSpan(t, 3.4, 5.4), pennants: nnSpan(t, 5.6, 8), line: nnSpan(t, 12.9, 14.3) }) },

  race: { secs: (P, V) => { const at = nnPlaces(V.W, P, V.bottom), s = 18.3 + (V.W + 8 - (V.bottom ? at.tx - 75 : at.end.faller)) / NN_PACE; return Math.round((P.hot ? 5 + (s - 5) * 1.3 : s) * 10) / 10 + 0.2; }, run(V, S) {
    const { t: real, W, P, cast, at } = V, slow = P.hot ? 1.3 : 1, t = real < 5 ? real : 5 + (real - 5) / slow;
    const { narrow, line: L, tx, fx } = at, bottom = V.bottom;
    const roles = narrow ? ["faller", "winner"] : bottom ? ["faller", "third", "winner"] : ["faller", "third", "second", "winner"];
    const from = narrow ? [28, 45] : bottom ? [46, 60, 76] : [28, 42, 56, 70], start = Object.fromEntries(roles.map((r, i) => [r, from[i]]));
    const end = bottom && !narrow ? { winner: at.end.winner, third: at.end.second, faller: at.end.third } : at.end;
    // the teacher blows the whistle at the chalk line, then makes room for those who arrive
    const t1 = L + 12, f1 = L + 24, room = nnSpan(t, 6.2, 7.8);
    // (along the bottom the child with the scarf's end and the clown come in with them, behind)
    const inn = S.enter([...roles.map((r) => start[r]), ...(bottom ? [24, 8] : [])], 1, 3), adults = S.enter([t1, f1], -1, 3);
    const T0 = 18.3, away = t > T0, sink = nnSpan(t, 17, 17.7), off = (x) => S.off(x, T0, 1, t); // out of the sacks where they stand, and home with them over the arm
    const fell = { faller: [7.4, 11.4] };
    if (P.rain && !narrow && !bottom) fell.third = [8.8, 10.6];
    const hop = (r) => { // → [x, height, pose]
      const a = start[r], b = end[r], per = r === "second" ? 0.36 : r === "winner" ? 0.75 : 0.55, high = r === "winner" ? 7 : r === "second" ? 3 : 4;
      const bounce = (from, to, t0, t1) => { const k = nnSpan(t, t0, t1), n = Math.max(1, Math.round((t1 - t0) / per)), j = (k * n) % 1; return [nnLerp(from, to, k), k > 0 && k < 1 ? Math.round(Math.sin(j * Math.PI) * high) : 0, "stand"]; };
      if (r === "winner") return bounce(a, b, 5.2, 10);
      if (r === "second") return bounce(a, b, 5.2, 10.9);
      const f = fell[r];
      if (r === "third" && !narrow) { // shoulder to shoulder with the one who falls, then clear of him
        const with_ = (u) => nnLerp(start.faller, nnLerp(start.faller, end.faller, 0.22), nnSpan(u, 5.2, 7.4)) + 12;
        if (t < 7.4) { const j = (nnSpan(t, 5.2, 7.4) * 4) % 1; return [nnLerp(a, with_(t), nnSpan(t, 5.2, 6.2)), t > 5.2 ? Math.round(Math.sin(j * Math.PI) * high) : 0, "stand"]; }
        if (t < 7.9) return bounce(with_(7.4), with_(7.4) + 14, 7.4, 7.9);
        if (!f) return bounce(with_(7.4) + 14, b, 7.9, 12.6);
        const at = with_(7.4) + 20;
        if (t < f[0]) return bounce(with_(7.4) + 14, at, 7.9, f[0]);
        if (t < f[0] + 0.6) return [at + 2, 0, "fallf"];
        if (t < f[1]) return [at + 2, 0, "back"];
        return bounce(at + 2, b, f[1] + 0.5, 13.8);
      }
      if (!f) return bounce(a, b, 5.2, 12.6);
      const at = nnLerp(a, b, 0.22);
      if (t < f[0]) return bounce(a, at, 5.2, f[0]);
      if (t < f[0] + 0.6) return [at + 2, 0, "fallf"];
      if (t < f[1]) return [at + 2, 0, "back"];
      return bounce(at + 2, b, f[1] + 0.5, 15.8);
    };
    const claps = Math.floor(real * 6) % 2;
    const lifted = t >= 10.3 && t < 14.5;
    roles.forEach((r, i) => {
      const who = cast[r], [hx, h, pose] = t < 5.2 ? [start[r], 0, "stand"] : hop(r);
      const x = real < 3 ? inn[i].x : off(hx);
      // the sack: carried in, laid down, stepped into and pulled up; at the end let down, stepped out of, picked up
      const sackUp = real < 3.4 ? 0 : t >= 17 ? 1 - sink : nnSpan(real, 3.4, 4);
      const held = real < 3.1 || t >= 18, lying = !held && sackUp <= 0.05;
      const geo = NN_SIZE[NN_WHO[who].size], rim = -geo.legs - 1, bump = (r === "faller" || r === "third") && t > 6.7 && t < 7.4 && !narrow ? (r === "faller" ? 1 : -1) : 0;
      let hands = sackUp > 0.05 ? [[-geo.half - 3, Math.round(rim * sackUp)], [geo.half + 3, Math.round(rim * sackUp)]] : null;
      if (r === "winner" && lifted) hands = [hands && hands[0], [8, -24, 7, -15]];
      if (r === "second" && t >= 11.2 && t < 15) hands = [hands && hands[0], [geo.half + 4, -geo.legs - geo.torso - 7, geo.half + 4, -geo.legs - geo.torso + 1]];
      if (hands && !hands[0]) hands[0] = [-geo.half - 3, rim];
      if (lying) S.put("flat-sack", nnSack("heap", P.rain), x, NN_FEET + 1);
      if (pose === "fallf" || pose === "back") S.man(r, who, x, { pose, step: Math.floor(real * 4) % 2, mouth: pose === "back" ? "open" : "smile", eyes: pose === "back" ? "shut" : "open" });
      else if (sackUp <= 0.05) {
        const hand = held ? [geo.half + 2, -9] : [geo.half, -3];
        S.man(r, who, x, { ...(lying ? { pose: "bend" } : S.walking(real < 3 || away)), look: 1, hands: [lying ? [-geo.half, -3] : [-geo.half - 1, -geo.legs + 1], hand], things: held ? [{ k: "held-sack", pic: nnSack("held", P.rain), x: hand[0], y: hand[1] }] : [] });
      } else S.man(r, who, x, { y: NN_FEET - h, air: h > 1 || undefined, sack: Math.round(sackUp * 4) / 4 || 0.25, hands, look: bump ? -bump : 1, mouth: t > 16 || (P.rain && t > 11) ? "open" : "smile" });
    });
    // the teacher and the whistle
    const blow = t >= 4 && t < 5.4;
    const tmx = real < 3 ? adults[0].x : off(nnLerp(t1, tx, room)), th = lifted ? [[end.winner + 8 - tx, -24], [5, -9]] : blow ? [[-5, -18], [5, -9]] : [[-5, -9], [5, -9]];
    const wh = blow ? [-4, -19] : [th[1][0] - 1, -8];
    S.man("teacher", "maestra", tmx, { mouth: "smile", ...S.walking(real < 3 || (room > 0 && room < 1) || away), look: away ? 1 : -1, hands: th, whistle: wh, things: [{ k: "whistle", pic: nnThing(blow ? "blowing" : "whistle"), x: wh[0], y: wh[1] }] });
    if (!narrow && !bottom) {
      const geo = NN_SIZE[NN_WHO[cast.waits].size], far = (W + 8 - fx) / 40, go = 11, back = go + far + 0.8, home = back + far, chase = P.wind && t >= go && t < home;
      const clap = t >= (P.wind ? home : 12) && t < 17.6, got = P.wind && t >= back;
      // on a windy day a paper bag blows across the yard: the child jumps for it, runs after it and brings it back
      const jump = P.wind && t > 10.2 && t < go ? Math.round(Math.sin(nnSpan(t, 10.2, go) * Math.PI) * 4) : 0;
      const x = real < 3 ? adults[1].x : chase ? (t < back ? Math.min(W + 8, fx + (t - go) * 40) : Math.max(fx, W + 8 - (t - back) * 40)) : off(nnLerp(f1, fx, room));
      const hands = jump ? [[-5, -geo.legs - 14], [5, -geo.legs - 14]] : got && !clap ? [[-geo.half - 2, -geo.legs - 5], [geo.half + 1, -geo.legs + 1]] : clap ? [[-1 - claps * 3, -geo.legs - 4], [1 + claps * 3, -geo.legs - 4]] : chase ? [[-5, -geo.legs - 2], [7, -geo.legs - 7]] : null;
      S.man("fifth", cast.waits, x, { y: NN_FEET - jump, ...S.walking(real < 3 || (room > 0 && room < 1) || chase || away), look: away || (chase && t < back) ? 1 : -1, mouth: clap || jump ? "open" : "smile", hands,
        things: got ? [{ k: "caught-bag", pic: nnThing("blown0"), x: hands ? hands[0][0] - 1 : -geo.half - 1, y: hands ? hands[0][1] : -geo.legs + 2 }] : [] });
      if (clap && claps) for (const d of [-1, 1]) S.put("cheer", nnClap(d < 0), x + d * (geo.half + 6), NN_FEET - geo.legs - 4);
      if (P.wind && t > 5.4 && t < go + far) {
        const bx = nnLerp(-8, fx + 8, nnSpan(t, 5.4, 10.8)) + Math.max(0, t - 10.8) * 44;
        S.put("blown-bag", nnThing("blown" + (Math.floor(real * 5) % 2)), bx, NN_FEET - 18 - Math.abs(Math.sin(t * 1.9)) * 8, { a: S.ends(bx) });
        S.list.unshift(S.list.pop()); // behind everybody, never over a face
      }
    }
    if (bottom) { // the clown walks behind them, pulling the scarf out of his sleeve; a child has its other end
      // behind the last hopper, never past him; the child comes slower, so the scarf grows longer and longer
      const behind = t < 5.2 ? start.faller : hop("faller")[0], top = tx - 75;
      const walked = Math.max(24, Math.min(top, behind - 24)), cx = real < 3 ? inn[3].x : off(walked), kx = real < 3 ? inn[4].x : t > 17.6 ? S.off(Math.max(8, top - 62), 17.6, -1, t) : Math.max(8, walked - 62 + 44 * (1 - nnSpan(t, 5, 13)));
      const step = real < 3 || away || (t > 5.2 && t < 16 && walked > 24), pull = Math.floor(real * 3) % 2, take = nnSpan(t, 17, 18);
      const hand = [cx - 9, NN_FEET - 13], tail = [nnLerp(kx + 6, hand[0] - 3, take), NN_FEET + nnDrag(take, -9)];
      if (take < 1) S.put("scarf", nnScarf([tail, [nnLerp(tail[0], hand[0], 0.35), NN_FEET - 5 + Math.min(1, take * 4) * 3], [nnLerp(tail[0], hand[0], 0.7), NN_FEET - 7 + Math.min(1, take * 4) * 4], hand], W, real, P.wind), 0, 0, { raw: true, from: Math.round(tail[0]), to: hand[0] });
      S.man("end-child", cast.waits, kx, { ...S.walking(step || t > 17.6), look: t > 17.6 ? -1 : 1, hands: take > 0 ? null : [[-4, -6], [5, -9]] });
      S.man("clown", "payaso", cx, { ...S.walking(step), look: take > 0 && !away ? -1 : 1, hands: [[-9, -13], t < 17 ? [pull ? -9 : -3, pull ? -10 : -12] : [9, -12]], things: take > 0.4 ? [{ k: "bundle", pic: nnBundle(), x: -9, y: -12 }] : [] });
    }
    if (t >= 4.3 && t < 5.6) S.put("whistle-mark", nnMark(), t1 - 11, NN_FEET - 20, { over: true });
  }, beat: (t, P) => { const u = t < 5 || !P.hot ? t : 5 + (t - 5) / 1.3; return u < 4 ? 1 : u < 5.2 ? 2 : u < 7.4 ? 3 : u < 10.3 ? 4 : u < 12.6 ? 5 : 6; } },

  clown: { secs: (P, V) => { const g = nnClownPlaces(V.W, P); return Math.round(Math.max(17.9 + (V.W + 8 - g.seats[0]) / NN_PACE, 18.4 + (g.dir < 0 ? g.back + 14 : V.W + 14 - g.back) / NN_PACE) * 10) / 10 + 0.2; }, run(V, S) {
    const { t, W, P } = V, storm = P.storm, { order, seats, right, first, cx0, back, dir } = nnClownPlaces(W, P);
    const kids = S.enter(seats, -1, 3), cl = S.enter([cx0], 1, 3)[0], T0 = 18.4, away = t > T0;
    let cx = t < 3 ? cl.x : cx0;
    if (t >= 10 && t < 10.6) cx = nnLerp(cx0, first - 17, nnSpan(t, 10, 10.6));
    else if (t >= 10.6) cx = S.off(nnLerp(first - 17, back, nnSpan(t, 11.4, 13.6)), T0, dir);
    const moving = t < 3 || (t >= 10 && t < 10.6) || (t >= 11.4 && t < 13.6) || away;
    const claps = Math.floor(t * 6) % 2, runaway = storm && t >= 14.2;
    const runner = order.length - 1;
    // where the scarf's end is; at the end he takes it all in again
    const kidHand = [first - 7, NN_FEET - 9], take = nnSpan(t, 17, 18.2);
    let pts = null;
    const sleeve = [cx + 9, NN_FEET - 15];
    if (t >= 7 && t < 10) { const len = nnSpan(t, 7, 10) * Math.max(16, first - cx0 - 16); pts = [sleeve, [cx + 11, NN_FEET - 1]];
      for (let i = 0; i < Math.floor(len / 5) + 1; i++) pts.push([cx + (i % 2 ? 11 : 11 + Math.min(12, len)), NN_FEET - 1 - (i % 4) * 2]); }
    else if (t >= 10 && t < 11.4) pts = [sleeve, [(sleeve[0] + first) / 2, NN_FEET - 2], t < 10.6 ? [nnLerp(sleeve[0] + 6, kidHand[0], nnSpan(t, 10, 10.6)), kidHand[1]] : kidHand];
    else if (t >= 11.4 && take < 1) { const e = [nnLerp(kidHand[0], cx + 12, take), NN_FEET + nnDrag(take, -9)]; pts = [sleeve, [(sleeve[0] + e[0]) / 2, NN_FEET + nnLerp(P.wind ? -15 : -7, -2, take * 4)], e]; }
    if (runaway && take < 1) {
      const k = nnSpan(t, 14.2, 16), catchX = Math.min(W - 6, right + 28);
      pts = [sleeve, [(first + cx) / 2, NN_FEET - 24], [right - 12, NN_FEET - 26], [nnLerp(kidHand[0], catchX, k), NN_FEET - 9 - Math.sin(k * Math.PI) * 18]];
      if (k >= 1) pts[3] = [catchX - 2, NN_FEET - 9];
      if (take > 0) pts = pts.map(([x, y], i) => (i ? [nnLerp(x, cx + 12, take), NN_FEET + nnDrag(take, y - NN_FEET)] : sleeve));
    }
    if (t >= 15 && take === 0 && pts) { const k = nnSpan(t, 15, 15.5); pts = [[cx + 9 + k * 8, NN_FEET - 15 - k * 8 - (t < 16 ? Math.sin(k * Math.PI) * 4 : 0)], ...pts]; }
    if (pts) S.put("scarf", nnScarf(pts, W, t, P.wind), 0, 0, { raw: true, from: Math.round(pts[0][0]), popped: t >= 15, to: Math.round(pts[pts.length - 1][0]) });
    order.forEach((who, i) => {
      const up = t >= 17.6, sat = t >= 3.2 && !up, go = t > 17.9;
      const geo = NN_SIZE[NN_WHO[who].size], clap = t >= 15.4 && t < 17.4, holds = i === 0 && t >= 10.6 && take === 0 && !runaway;
      if (runaway && i === runner && t >= 14.6) {
        const k = nnSpan(t, 14.6, 16), rx = S.off(nnLerp(seats[i], Math.min(W - 12, right + 22), k), 17.9);
        S.man("runner", who, rx, { ...S.walking(k < 1 || go), look: k < 1 || go ? 1 : -1, mouth: "open", hands: take > 0 ? null : [[-4, -6], [6, -9]] });
        return;
      }
      S.man("seat" + i, who, t < 3 ? kids[i].x : S.off(seats[i], 17.9), { ...(sat ? { pose: "ground" } : S.walking(t < 3 || go)), look: go ? 1 : -1, mouth: clap ? "open" : "smile",
        hands: holds ? [[-7, -9], [4, -3]] : clap ? [[-1 - claps * 3, -6], [1 + claps * 3, -6]] : sat ? [[-4, -2], [4, -2]] : [[-geo.half - 1, -geo.legs + 1], [geo.half + 1, -geo.legs + 1]] });
    });
    // the clown: bows, loses his hat and catches it on his foot; the empty sleeve; hand over hand; the look into it
    const bow = t >= 3.4 && t < 4.4, foot = t >= 4 && t < 5.4, onHead = t < 3.7 || t >= 6;
    let hands = [[-9, -12], [9, -12]], pose = moving ? "walk" : "stand", look = away ? dir : 1, eyes = "open", mouth = "smile", shake = 0;
    if (foot) pose = "lift";
    else if (bow) pose = "bow";
    if (t >= 5.4 && t < 6) hands = [[-9, -12], [nnLerp(13, 4, nnSpan(t, 5.4, 6)), nnLerp(-7, -27, nnSpan(t, 5.4, 6))]];
    if (t >= 6 && t < 7) { hands = [[-9, -12], [11, -17]]; mouth = "open"; }
    if (t >= 7 && t < 10) { const pull = (t * 2.5) % 1; hands = [[Math.round(nnLerp(8, 16, pull)), Math.round(nnLerp(-14, -6, pull))], [9, -15]]; }
    if (t >= 10 && t < 11.4) hands = [[t < 10.6 ? Math.round(nnLerp(8, first - 7 - cx, nnSpan(t, 10, 10.6))) : Math.round(Math.min(10, first - 7 - cx)), -9], [9, -15]];
    if (t >= 11.4) hands = [[-9, -12], [9, -15]];
    if (t >= 13.8 && t < 15) { hands = [[-9, -12], [11, -22]]; eyes = "wink"; shake = 2; look = 1; }
    if (t >= 15.4 && t < 17) mouth = "open";
    const things = t >= 5.4 && t < 6 ? [{ k: "hat", pic: nnThing("hat"), x: hands[1][0], y: hands[1][1] }] : [];
    if (take > 0) hands[1] = [10, -12];
    if (take > 0.35) things.push({ k: "bundle", pic: nnBundle(), x: 10, y: -11 });
    // in the heat he takes his hat off, round the side of his head, and fans himself with it: to and fro before his chest, below the face
    const off = P.hot ? nnSpan(t, 11.5, 12.1) - nnSpan(t, 17, 17.6) : 0;
    if (off > 0) {
      const [hx, hy] = off < 0.5 ? [nnLerp(0, -12, off * 2), nnLerp(-24, -17, off * 2)] : [nnLerp(-12, -4, off * 2 - 1) + (off === 1 ? Math.sin((t - 12.1) * 8.5) * 5 : 0), nnLerp(-17, -10, off * 2 - 1)];
      hands[0] = [Math.round(hx) - 1, Math.round(hy) + 1];
      things.push({ k: "fan-hat", pic: nnThing("hat"), x: Math.round(hx), y: Math.round(hy) });
    }
    S.man("clown", "payaso", cx, { pose, step: Math.floor(t * 5) % 2, look, eyes, mouth, shake, hands, hat: onHead && !off, things });
    if (!onHead && t < 5.4) { const k = nnSpan(t, 3.7, 4.2); S.put("hat", nnThing("hat"), cx + nnLerp(3, 11, k), NN_FEET + nnLerp(-24, -6, k * k)); }
  }, beat: (t) => (t < 6 ? 1 : t < 10 ? 2 : t < 13.8 ? 3 : 4) },

  snack: { secs: (P, V) => { const at = nnPlaces(V.W, P), cx = nnSnackClown(at); return Math.round((8.6 + nnSnackWalk(cx) + (cx + 28) / NN_PACE) * 10) / 10 + 0.2; }, run(V, S) {
    const { W, P, at } = V, n = at.snackers, x0 = at.bench + 5, tx = x0 + n * at.pitch, cx = nnSnackClown(at), walk = nnSnackWalk(cx), t = V.t - walk + 4;
    const kids = NN_KIDS.slice(0, n), all = S.enter([...kids.map((_, i) => x0 + i * at.pitch), tx, cx], 1, walk), T0 = 12.6, away = t > T0, moving = t < 4 || away;
    const down = t >= 4.3 && t < 12.2;
    const treat = (who, key, home, i) => {
      const clown = who === "payaso", geo = nnAt({ who, pose: down ? (clown ? "ground" : "sit") : "stand" }), top = geo.top, mouth = top - 2, x = S.off(home, T0, -1, t);
      const lick = t >= (clown ? 5.3 : 4.3) && t < (clown ? 11.1 : 12.2) && (t + i * 0.7) % 2.4 < 1.1, hot = P.hot && lick;
      const kind = P.cold ? "cup" : t < 7.5 ? "cone" : t < 10 ? "cone2" : "cone3", col = ["7", "y", "W", "7", "y", "W", "7"][i];
      // at rest it is held before the chest; licked it is at the mouth, in the heat from below
      const [cx1, cy] = hot ? [6, mouth + 2] : lick ? [P.cold ? 2 : 4, mouth + (P.cold ? 3 : 5)] : [down ? 7 : geo.half + 2, top + 5];
      let hx = cx1 * (away ? -1 : 1), hands = [[-geo.half + 1, down ? top + 6 : geo.hip + 1], [hx, cy + 1]], noseOff = false;
      if (away) hands.reverse();
      const things = [];
      if (clown) { // he carries the cool box (in the cold the pot) in and out in his right hand; sitting he has his nose in the left
        const over = nnSpan(t, 4.3, 4.7) - nnSpan(t, 11.7, 12.1), put = nnSpan(t, 4, 4.3) - nnSpan(t, 12.2, 12.6), bx = 12 + Math.round(put * 3), by = put >= 1 ? 0 : -1;
        S.put(P.cold ? "pot" : "cool-box", nnCarried(P.cold), x + bx, NN_FEET + by);
        if (P.cold) S.put("steam", nnSteam(Math.floor(t * 2) % 2), x + bx, NN_FEET - 11, { a: 0.95 * (away ? Math.max(0, Math.min(1, (x + bx) / 8)) : 1) });
        if (over < 1) { hx = Math.round(nnLerp(-8, 7, over)); hands = [[over < 0.6 ? hx : -4, top + 6], over > 0.4 ? [7, top + 6] : [bx, by - 8]]; }
        const on = nnSpan(t, 4.8, 5.2) - nnSpan(t, 11.2, 11.6);
        if (on > 0) { noseOff = true; hands[0] = [Math.round(nnLerp(-2, -8, on)), Math.round(nnLerp(mouth - 1, -5, on))]; things.push({ k: "nose", pic: nnThing("nose"), x: hands[0][0], y: hands[0][1] - 1 }); }
      }
      things.push({ k: key + "-" + (P.cold ? "cup" : "cone"), pic: nnThing(kind, col), x: hx, y: cy });
      S.man(key, who, x, { ...(moving ? S.walking(true) : { pose: !down ? "stand" : clown ? "ground" : "sit" }), hands, things, nose: noseOff ? false : undefined, up: hot || undefined, tongue: (lick && !P.cold) || undefined, mouth: lick ? "open" : "smile", look: away ? -1 : down ? 1 : 0 });
      if (P.cold && !away && !lick) S.put("steam", nnSteam(Math.floor(t * 2 + i) % 2), x + hx, NN_FEET + cy - 4, { a: 0.95 });
      else if (P.hot && down) { const k = (t * 0.7 + i * 0.37) % 1; S.put("drip", nnMemo("drip" + col, () => ({ rows: [".o.", "o" + col + "o", "o" + col + "o", ".o."], ox: 1, oy: 0 })), x + hx, NN_FEET + nnLerp(cy + 3, -3, k * k)); } // from under the cone
    };
    kids.forEach((who, i) => treat(who, "kid" + i, all[i].x, i));
    treat("maestra", "teacher", all[n].x, 5);
    treat("payaso", "clown", all[n + 1].x, 6);
  } },

  // The adults come first (lead); the net stands where it stood all day, the caretaker beside it, the teacher with the paper bags to his right. Each child
  // comes in on the left behind him, gets a ball from him and a bag from her, and goes off behind her. Times below count from the end of the lead.
  gifts: { lead: (W) => Math.max(3, (W - 24) / 40), secs: (P, V) => Math.round((18.9 + NN_SCENES.gifts.lead(V.W) + (V.W - 5) / NN_PACE) * 10) / 10 + 0.2, run(V, S) {
    const { W } = V, lead = NN_SCENES.gifts.lead(W), t = V.t - lead, xs = 40, ck = xs - 15, tx = xs + 26, xb = xs + 11, T0 = 18.9, away = t > T0;
    const queue = ["ana", "dani", "sofi", "beto", "leo"], each = 2.4, turn = Math.max(0, Math.min(4, Math.floor(t / each))), colours = ["ana", "dani", "sofi", "beto"].map((k) => NN_BALL_OF[k]).concat(NN_LOST, NN_BALL_OF.leo);
    const off = (x) => S.off(x, T0, 1, t), [c, m] = S.enter([ck, tx], -1, lead), walk = S.walking(t < 0 || away), over = t >= 14.6;
    const cx = t < 0 ? c.x : off(ck), mx = t < 0 ? m.x : off(tx);
    // each child: in (1.2 s), the ball, one step to the teacher, the bag, and on; the fifth stays till the end
    queue.forEach((who, i) => {
      const v = t - i * each, geo = NN_SIZE[NN_WHO[who].size], mine = i === 4;
      if (v < 0) return;
      const back = mine ? nnSpan(t, 15.3, 15.7) : 0, x = v < 1.2 ? nnLerp(-3, xs, v / 1.2) : mine ? off(nnLerp(xs, xb, nnSpan(v, 2.15, 2.55) - back)) : S.off(nnLerp(xs, xb, nnSpan(v, 2.15, 2.55)), 3.3, 1, v);
      if (x > W + 8) return;
      const moving = v < 1.2 || (v > 2.15 && v < 2.55) || (back > 0 && back < 1) || (mine ? away : v > 3.3);
      const hasBall = v >= 1.9, hasBag = v >= 2.95, bounce = mine && t >= 13 && !over, again = mine && t >= 16.3;
      let kh = [hasBall ? [-9, -geo.legs - 2] : [-geo.half - 1, -geo.legs + 1], hasBag ? [geo.half + 2, -geo.legs - 3] : [geo.half + 1, -geo.legs + 1]];
      if ((v >= 1.5 && v < 2.1) || (mine && t >= 15.9 && t < 16.5)) kh[0] = [-8, -10]; // he holds it too before the giver lets go
      if (v >= 2.6 && v < 3.15) kh[1] = [8, -10];
      const things = [];
      let flying = null;
      if (bounce) { const k = Math.abs(Math.sin((t - 13) * Math.PI * 1.25)); flying = [x - 9, NN_FEET - 3 - k * 10]; kh[0] = [-9, -12]; }
      else if (over && mine && t < 15.4) { const k = nnSpan(t, 14.6, 15.4); flying = [x - 9 - k * 3, NN_FEET - 13 - Math.sin(k * Math.PI) * 24 + k * 7]; kh[0] = [-10, -18]; }
      else if (mine && t >= 15.4 && !again && t < 15.9) kh[0] = [-7, -8];
      else if (hasBall && !(mine && over && !again)) things.push({ k: "kid-ball", pic: nnThing("ball", again ? NN_BALL_OF.leo : colours[i]), x: kh[0][0] + 2, y: kh[0][1] - 1 });
      if (hasBag) things.push({ k: "kid-bag", pic: nnThing("bag"), x: kh[1][0], y: kh[1][1] + 1 });
      S.man(i === turn ? "child" : "gone" + i, who, x, { ...S.walking(moving), look: (v >= 1.2 && v < 2.15) || (mine && over && !away) ? -1 : 1, mouth: (v > 1.9 && v < 3.3) || (over && mine) ? "open" : "smile", hands: kh, things });
      if (flying) S.put(over ? "over-ball" : "bounce-ball", nnThing("ball", NN_LOST), flying[0], flying[1], { behind: over && t > 15.05, a: over ? 1 - nnSpan(t, 15.2, 15.4) : 1 });
    });
    // the caretaker takes each ball out of the net beside him and gives it; the emptied net goes home over his hand
    const u = t - turn * each, inNet = colours.slice(t < 0 ? 0 : t >= 15.5 ? 6 : turn + (u >= 1.25 ? 1 : 0)), cthings = [], tthings = [];
    let reach = [6, -9], left = [-6, -9], tr = [-6, -9];
    const giveBall = (k, col, a) => { reach = [Math.round(nnLerp(-10, 7, a)), Math.round(nnLerp(-13, -10, a))]; cthings.push({ k, pic: nnThing("ball", col), x: reach[0], y: reach[1] - 1 }); };
    if (t >= 0 && u >= 1.25 && u < 1.9) giveBall("give-ball", colours[turn], nnSpan(u, 1.25, 1.65));
    else if (t >= 0 && u >= 1.9 && u < 2.05) reach = [7, -10];
    if (t >= 15.5 && t < 16.3) giveBall("last-ball", NN_BALL_OF.leo, nnSpan(t, 15.5, 16));
    else if (t >= 16.3 && t < 16.45) reach = [7, -10];
    const pick = nnSpan(t, 17.2, 18.2), limp = pick >= 0.5;
    if (pick > 0) left = [Math.round(nnLerp(-6, -10, pick)), Math.round(pick < 0.5 ? nnLerp(-9, -4, pick * 2) : nnLerp(-4, -13, pick * 2 - 1))];
    const netX = limp ? cx + left[0] : V.at.net;
    S.put("net", nnNet(inNet, limp), netX, limp ? Math.min(NN_FEET - 1, NN_FEET + left[1] + 11) : NN_FEET, { a: limp ? S.ends(cx) : 1, balls: inNet.length, cols: inNet.join("") });
    const shake = t >= 16.6 && t < 18.8 ? (Math.floor(t * 4) % 2 ? 2 : -2) : 0, turned = t < 0 ? -1 : 1;
    S.man("caretaker", "conserje", cx, { ...walk, look: turned, shake, hands: [left, reach], things: cthings, mouth: "smile" });
    // the teacher: a basket of bags on one arm; the other takes one from it and holds it out
    const given = t < 2 ? 0 : Math.min(5, Math.floor((t - 2) / each) + 1), w = t < 2 ? 9 : t - 2 - (given - 1) * each; // (w: since she took this one)
    if (given && t < 2 + 4 * each + 2 && w < 1.15) { const a = nnSpan(w, 0, 0.5); tr = [Math.round(nnLerp(5, -7, a)), -10]; if (w < 0.95) tthings.push({ k: "bag", pic: nnThing("bag"), x: tr[0], y: tr[1] + 1 }); }
    tthings.unshift({ k: "basket", pic: nnBasket(5 - given), x: 8, y: -9 });
    S.man("teacher", "maestra", mx, { ...walk, look: away ? 1 : -1, hands: [tr, [9, -9]], things: tthings });
  } },

  "go-home": { secs: (P, V) => Math.round(((V.W + 100) / 22) * 10) / 10 + 0.2, run(V, S) { // across the yard and out at the gate
    const { t, W } = V, order = ["leo", "sofi", "beto", "ana", "dani"], v = 22;
    order.forEach((who, i) => {
      const x = t * v - 5 - i * 15, g = NN_SIZE[NN_WHO[who].size];
      if (x < -6 || x > W + 6) return;
      S.man("home" + i, who, x, { ...S.walking(true), look: 1, hands: [[-6, -g.legs - 2], [g.half + 2, -g.legs - 2]],
        things: [{ k: "arm-ball", pic: nnThing("ball", NN_BALL_OF[who]), x: -6, y: -g.legs - 3, c: NN_BALL_OF[who] }, { k: "hand-bag", pic: nnThing("bag"), x: g.half + 2, y: -g.legs - 1 }] });
    });
    const cx = t * v - 5 - 5 * 15 - 12;
    if (cx > -8 && cx < W + 8) S.man("clown", "payaso", cx, { ...S.walking(true), look: 1, socks: true, hands: [[-9, -10], [10, -16]], things: [{ k: "shoes", pic: nnThing("shoes"), x: 10, y: -15 }] });
  } },
};
// Where the clown and his audience are: in rain and storm all of them under the roof.
function nnClownPlaces(W, P) {
  const narrow = W < 140, n = narrow ? 2 : 5, roof = P.rain ? nnPlaces(W, P).roof : null, right = roof ? roof - 6 : W - 8;
  const order = ["beto", "ana", "leo", "sofi", "dani"].slice(0, n); // the smallest sits nearest the clown
  const seats = order.map((_, i) => right - 12 * (n - 1 - i)), first = seats[0];
  const cx0 = Math.max(34, first - 24), back = Math.max(34, Math.min(cx0, first - 84)); // (clear of the net)
  return { order, seats, right, first, cx0, back, dir: back < W / 2 ? -1 : 1 };
}
// The clown's place at the snack, on the ground past the teacher with the box at his other side, and how long all walk in from the left.
const nnSnackClown = (at) => at.bench + 5 + at.snackers * at.pitch + (at.pitch < 15 ? 20 : 22);
const nnSnackWalk = (cx) => Math.max(4, (cx + 3) / 36);
// The height of the scarf's end while he takes it in: let go it drops from y to the ground, drags along, and comes up at his hand.
const nnDrag = (take, y) => (take > 0.85 ? nnLerp(-1, -11, (take - 0.85) / 0.15) : nnLerp(y, -1, take * 4));

// The scarf along a few points, in coloured sections.
function nnScarf(pts, W, t, wind) {
  const g = grid(W, NN_H), cols = ["7", "3", "5", "6", "1"];
  let len = 0;
  for (let s = 0; s + 1 < pts.length; s++) {
    const [x0, y0] = pts[s], [x1, y1] = pts[s + 1], n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let i = 0; i <= n; i++, len++) {
      const x = Math.round(x0 + ((x1 - x0) * i) / n), wave = wind ? Math.round(Math.sin(len / 4 - t * 8) * 1.5) : 0, y = Math.round(y0 + ((y1 - y0) * i) / n) + wave;
      for (let k = 0; k < 3; k++) px(g, x, y + k - 1, cols[Math.floor(len / 6) % 5]);
    }
  }
  return nnCut(g, 0, 0);
}

// ---- the yard and the painting
const NN_RGB = new Map();
const nnRgb = (ch) => { let v = NN_RGB.get(ch); if (!v) { v = SF.hex2rgb(NN_PAL[ch] || PAL[ch] || "#000000"); NN_RGB.set(ch, v); } return v; };
// One picture of width W: the yard's marks m and the items.
function nnPaint(cv, W, m, items) {
  const H = NN_H;
  if (cv.width !== W) { cv.width = W; cv.height = H; }
  const g = cv.getContext("2d"), img = g.createImageData(W, H), d = img.data;
  const dot = (x, y, rgb, a = 1) => {
    if (x < 0 || y < 0 || x >= W || y >= H || a <= 0) return;
    const i = (y * W + x) * 4, was = d[i + 3] / 255, now = a + was * (1 - a);
    for (let k = 0; k < 3; k++) d[i + k] = (rgb[k] * a + d[i + k] * was * (1 - a)) / now;
    d[i + 3] = now * 255;
  };
  const rect = (x0, y0, x1, y1, ch, a) => { const c = nnRgb(ch); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) dot(x, y, c, a); };
  const blit = (it) => {
    const { rows, ox, oy } = it.pic, x0 = it.raw ? 0 - ox : it.x - ox, y0 = it.raw ? 0 - oy : it.y - oy, a = it.a != null ? it.a : 1;
    for (let y = 0; y < rows.length; y++) for (let x = 0; x < rows[y].length; x++) if (rows[y][x] !== ".") dot(x0 + x, y0 + y, nnRgb(rows[y][x]), a);
  };
  items.filter((it) => it.behind).forEach(blit);
  const F = NN_FEET, dim = m.dark ? 0.12 : 0;
  if (m.yard || m.wall) {
    const end = m.yard ? W - 16 : W - 1;
    rect(0, F - 13, end, F - 5, m.dark ? "q" : "P", 0.34); // the low wall
    rect(0, F - 14, end, F - 14, "p", 0.8);
    for (let x = 6; x < end; x += 14) rect(x, F - 13, x, F - 5, "p", 0.25);
  }
  if (m.yard) { // the gate at the right end: its leaf stands open against the wall, at night it is shut
    for (const x of [W - 15, W - 3]) rect(x, F - 20, x + 1, F - 4, "t", 0.95);
    for (const x of m.dark ? [W - 11, W - 8, W - 5] : [W - 22, W - 19]) rect(x, F - (m.dark ? 17 : 13), x, F - 5, "t", 0.8);
    for (const y of [F - (m.dark ? 16 : 12), F - 7]) rect(m.dark ? W - 13 : W - 22, y, m.dark ? W - 4 : W - 16, y, "t", 0.85);
  }
  rect(0, F - 4, W - 1, H - 1, m.snow ? "n" : "G", m.snow ? 0.75 : 0.45); // the paving
  rect(0, F - 4, W - 1, F - 4, m.snow ? "i" : "V", 0.6);
  for (let x = 3; x < W; x += 11) rect(x, F - 3, x, H - 1, "V", 0.35);
  if (m.line) for (let i = 0; i <= Math.round(8 * m.line); i++) { // chalk; in snow on a strip swept bare
    const x = m.lineAt - 2 + i, y = F + 2 - Math.round((i * 6) / 8);
    if (m.snow) { for (let k = -3; k <= 4; k++) dot(x + k, y, nnRgb("V"), 1); } else { dot(x - 1, y, nnRgb("V"), 1); dot(x + 2, y, nnRgb("V"), 1); }
    dot(x, y, nnRgb("n"), 1); dot(x + 1, y, nnRgb("n"), 1);
  }
  if (m.bench != null) { // the bench against the wall: one long plank on three trestles
    const x0 = m.bench, x1 = m.bench + m.benchW;
    for (const x of [x0 + 3, Math.round((x0 + x1) / 2), x1 - 4]) { rect(x - 1, F - 1, x - 1, F, "t", 1); rect(x, F - 1, x, F - 1, "t", 1); rect(x + 1, F - 1, x + 1, F, "t", 1); }
    rect(x0, F - 3, x1, F - 3, m.snow && !m.under ? "n" : "x", 1); rect(x0, F - 2, x1, F - 2, "T", 1);
  }
  const posts = () => { for (const x of [0, m.roof - 1]) { rect(x, F - 29, x, F - 1, "T", 1); rect(x + 1, F - 29, x + 1, F - 1, "t", 1); } };
  if (m.roof != null) { // the narrow roof along the wall: who is under it is behind its posts, who is in the yard before them
    rect(0, F - 34, m.roof + 2, F - 34, m.snow ? "n" : "t", 1); rect(0, F - 33, m.roof + 2, F - 32, "c", 1); rect(0, F - 31, m.roof + 2, F - 31, "t", 1);
    for (let x = 5; x < m.roof; x += 6) rect(x, F - 33, x, F - 32, "T", 1);
    if (!m.under) posts();
  }
  if (m.pennants || m.lying) { // small plain triangles in five colours on a string
    // not yet up (pennants < 1) it lies along the wall, tied at the left end, and rises as it is pulled taut; lift: its near end carried up the ladder
    const low = (1 - m.pennants) * (m.yard ? 17 : 26), top = F - 31, lx = W - 26;
    const sag = (x) => Math.round(Math.sin(((x % 60) / 60) * Math.PI) * 2 + low * Math.min(1, x / 30, m.lift ? 1 - m.lift * Math.max(0, 1 - Math.abs(x - lx) / 30) : 1));
    for (let x = 0; x < W; x++) dot(x, top + sag(x), nnRgb("t"), 0.9);
    const cols = ["R", "y", "5", "6", "4"];
    for (let i = 0, x = 3; x + 5 <= W - 1; i++, x += 8) {
      const y = top + 1 + sag(x + 2), c = cols[i % 5];
      for (let k = 0; k < 5; k++) {
        const slant = m.wind ? k + ((Math.floor(m.t * 7) + i) % 2) * (k > 2 ? 1 : 0) : 0, half = 2 - Math.floor((k + 1) / 2);
        for (let dx = -half; dx <= half; dx++) dot(x + 2 + dx + slant, y + (m.wind ? Math.round(k * 0.6) : k), nnRgb(c), 1);
        dot(x + 2 - half - 1 + slant, y + (m.wind ? Math.round(k * 0.6) : k), nnRgb("o"), 0.6);
        dot(x + 2 + half + 1 + slant, y + (m.wind ? Math.round(k * 0.6) : k), nnRgb("o"), 0.6);
      }
    }
  }
  if (dim) rect(0, F - 4, W - 1, H - 1, "q", dim);
  if (m.rain) { // the rain in the yard, behind everybody so that no drop lies on a face; only past the roof's end when they are under it or nobody plays here
    const from = m.under ? m.roof + 4 : 0, n = Math.round((W - from) / (m.rain > 1 ? 3 : 3.6)), c = nnRgb("i"), dk = nnRgb("V");
    for (let i = 0; i < n; i++) { const y = ((i * 29 + m.t * (46 + (i % 5) * 5)) % (H - 4)) | 0, x = from + ((i * 37 + Math.floor(m.t * 2 + i / 3) * 13) % (W - from)); for (let k = 0; k < 5; k++) dot(x - (m.rain > 1 ? k >> 1 : k >> 2), y + k, i % 3 ? c : dk, 0.75); }
    for (let i = 0; i < n; i += 2) { const x = from + ((i * 53 + Math.floor(m.t * 4) * 31) % (W - from)), y = F - 2 + (i % 5); dot(x - 1, y - 1, c, 0.9); dot(x + 1, y - 1, c, 0.9); dot(x, y, c, 0.9); }
  }
  items.filter((it) => it.breath).forEach(blit);
  items.filter((it) => !it.behind && !it.over && !it.breath).forEach(blit);
  if (m.roof != null && m.under) posts();
  if (m.fog) for (let x = Math.round(W * 0.4); x < W; x++) { // the far end is lost in it
    const k = Math.min(1, (x - W * 0.4) / (W * 0.2));
    for (let y = 0; y < H; y++) { const edge = 0.5 + 0.5 * Math.sin(x / 9 + y / 5 + m.t * 0.5); dot(x, y, [208, 215, 224], m.fog * Math.min(0.98, k * (0.9 + 0.2 * edge)) * (y < 9 ? 0.35 + y * 0.072 : 1)); }
  }
  items.filter((it) => it.over).forEach(blit);
  g.putImageData(img, 0, 0);
}

// Everything one picture holds: the scene (or none) on a yard of width W at time t. → { marks, items }
function nnFrame(o) {
  const { W, P, scene, t, cast, bottom } = o, at = nnPlaces(W, P, bottom);
  const V = { W, P, t, cast, bottom, at, narrow: W < 140, line: at.line, bench: at.bench, after: o.after };
  const S = nnPicture(V), sc = scene && NN_SCENES[scene];
  V.secs = sc ? sc.secs(P, V) : 0;
  if (sc) sc.run(V, S);
  const own = sc && sc.marks ? sc.marks(t) : {};
  const thin = !scene || scene === "race" ? 1 : 1 - 0.75 * Math.min(nnSpan(t, 0, 2), nnSpan(V.secs - t, 0, 2)); // (round the clown and the gifts the fog lifts a little)
  const marks = { yard: !bottom, wall: bottom && scene === "gifts", lying: own.lying || o.lying || false, lift: own.lift || 0, dark: P.dark, snow: P.snow, t, wind: P.wind, fog: P.fog ? thin : 0, rain: P.storm ? 2 : P.rain ? 1 : 0,
    pennants: own.pennants != null ? own.pennants : Number(o.pennants || 0), line: own.line != null ? own.line : scene === "race" ? 1 : Number(o.chalk || 0), lineAt: at.line,
    bench: bottom && scene !== "snack" && scene !== "empty-yard" ? null : at.bench, benchW: at.benchW, roof: at.roof,
    under: !bottom && ((!scene && P.rain) || scene === "snack" || (scene === "clown" && P.rain) || (scene === "race" && P.storm)) };
  // by day the balls wait in their net on the ground beside the bench, where the caretaker finds them in gifts
  const net = o.net ? [{ k: "waiting-net", pic: nnNet(NN_BALLS), x: at.net, y: NN_FEET, balls: NN_BALLS.length }] : [];
  return { marks, items: [...net, ...S.list], secs: V.secs };
}

// ---- the show
const nnCards = (run) => DECOR.forPass(run.owner).filter((c) => c.room >= 90 && c.width >= 180);
function nnYard(run, picks) {
  const st = run.nn || (run.nn = {});
  if (!st.d || st.d.dead) {
    st.d = run.decorate({
      id: "nino-yard", zone: "top", h: NN_H * 2, inset: 0, sink: 4,
      data: { picks, paint: null },
      pick: (cards, d) => cards.filter((c) => d.data.picks.includes(c.el)),
      draw: (box) => {
        const W = Math.floor(box.w / 2);
        const lamp = box.ctx && box.ctx.phase === "night" ? steadyGlowHtml(30, W * 2 - 30, NN_H * 2 - 34) : "";
        box.el.innerHTML = `${lamp}<canvas style="position:absolute;left:0;bottom:0;width:${W * 2}px;height:${NN_H * 2}px;image-rendering:pixelated"></canvas>`;
        const cv = box.el.lastElementChild;
        cv.width = W; cv.height = NN_H;
        if (box.data.paint) box.data.paint(cv, box.card.el);
      },
      grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
  }
  st.d.data.picks = picks;
  return st.d;
}
// Play one scene: paint every tick until its time is up. → true if it ended.
async function nnPlay(run, secs, paint) {
  const t0 = performance.now();
  for (;;) {
    const t = (performance.now() - t0) / 1000;
    paint(Math.min(t, secs));
    if (t >= secs) return true;
    if (!(await run.sleep(90))) return false;
  }
}
const nnTag = (cv, scene, beat, t, f) => {
  cv.dataset.scene = scene || "";
  cv.dataset.beat = String(beat);
  cv.sfFrame = { t, marks: f.marks, items: f.items.map((i) => ({ k: i.k, x: i.x, y: i.y, a: i.a, who: i.who, pose: i.pose, sack: i.sack, coat: i.coat, hood: i.hood, hands: i.hands, balls: i.balls, cols: i.cols, from: i.from, popped: i.popped, to: i.to })) };
};

async function diaDelNino(run, ctx) {
  const P = nnWeather(ctx), list = nnSceneOf(ctx), small = ctx.phase === "night" && ctx.rising;
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "nnDate", { n: {}, race: 0 }), day = ctx.phase === "morning" || ctx.phase === "afternoon";
  const key = ctx.phase + (ctx.rising ? "r" : ""), n = D.n[key] || 0;
  const scene = nnTurn(list, n);
  D.n[key] = n + 1;
  const cast = nnRaceCast(D.race, D.st.fell);
  if (scene === "race") { D.race++; diaryMark(D, "fell", cast.faller); }
  const cards = nnCards(run).slice().sort((a, b) => b.width - a.width);
  const base = { P, cast, after: ctx.phase === "night" && !small, pennants: !small && (scene !== "hang" || !!D.st.hung), chalk: !small && (scene !== "hang" || !!D.st.hung) };
  const secsOf = (W) => NN_SCENES[scene].secs(P, { W });
  if (!cards.length) { // nothing wide enough: along the bottom of the screen
    const what = scene === "clown" ? "race" : scene, W = Math.floor(innerWidth / 2);
    const el = document.createElement("div");
    el.dataset.sfActor = "yard-strip";
    el.dataset.sfFixed = "";
    el.style.cssText = `position:absolute;left:0;top:${innerHeight - NN_H * 2}px;width:${W * 2}px;height:${NN_H * 2}px`;
    el.innerHTML = `<canvas style="width:${W * 2}px;height:${NN_H * 2}px;image-rendering:pixelated"></canvas>`;
    run.stage.appendChild(el);
    const cv = el.firstChild;
    fadeIn({ el }, 400);
    try {
      await nnPlay(run, NN_SCENES[what].secs(P, { W }), (t) => {
        const f = nnFrame({ ...base, W, scene: what, t, bottom: true, net: what === "snack" });
        nnPaint(cv, W, f.marks, f.items);
        nnTag(cv, what, NN_SCENES[what].beat ? NN_SCENES[what].beat(t, P) : 0, t, f);
      });
      await fadeOut(el, 400);
    } finally { el.remove(); }
    return;
  }
  const yard = cards[0], second = cards.find((c) => c !== yard && c.width >= 220);
  const stage = scene === "clown" && second ? second.el : yard.el;
  const d = nnYard(run, second ? [yard.el, second.el] : [yard.el]);
  let now = 0;
  const paint = (cv, el) => {
    const W = cv.width, here = el === stage;
    const going = scene === "hang" && !here && !base.pennants ? NN_SCENES.hang.marks(now) : null; // the string and the line come on both cards together
    const f = nnFrame({ ...base, ...(going && { pennants: going.pennants, chalk: going.line, lying: true }), W, scene: here ? scene : null, t: now, net: day && el === yard.el });
    nnPaint(cv, W, f.marks, f.items);
    nnTag(cv, here ? scene : "", here && NN_SCENES[scene].beat ? NN_SCENES[scene].beat(now, P) : 0, now, f);
  };
  d.data.paint = paint;
  const box = d.boxes.get(stage), W = box ? Math.floor(box.w / 2) : Math.floor((stage === yard.el ? yard.width : second.width) / 2);
  try {
    await nnPlay(run, secsOf(W), (t) => {
      now = t;
      if (scene === "hang" && t >= 14.4) { diaryMark(D, "hung"); base.pennants = base.chalk = true; }
      for (const [el, b] of d.boxes) { const cv = b.el.querySelector("canvas"); if (cv) paint(cv, el); }
    });
  } finally {
    d.data.paint = (cv, el) => { const f = nnFrame({ ...base, W: cv.width, scene: null, t: 0, net: day && el === yard.el }); nnPaint(cv, cv.width, f.marks, f.items); nnTag(cv, "", 0, 0, f); };
  }
}

defineSeason({
  id: "dia-del-nino-mx",
  name: "Día del Niño",
  since: "0.3.7",
  aka: ["Día de la Niña y el Niño"],
  cultures: ["mexico"],
  date: DATE.fixed(4, 30),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: diaDelNino,
  art: NN_ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the school yard", id: "nino-yard", min: 1 },
  },
  internals: { sceneOf: nnSceneOf, turnOf: nnTurn, raceCast: nnRaceCast, weatherOf: nnWeather, frameOf: nnFrame, SCENES: NN_SCENES, KIDS: NN_KIDS, WHO: NN_WHO, PAL: NN_PAL, ART: NN_ART, BALL_OF: NN_BALL_OF, LOST: NN_LOST, placesOf: nnPlaces, body: nnBody, paint: nnPaint },
});
