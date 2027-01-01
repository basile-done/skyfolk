// notting-hill-carnival-gb: Notting Hill Carnival, the Sunday and Monday of the August bank holiday weekend (a family steel band pushes its rack of pans down a street of pale tall houses: tuning at dawn, the children's wings on Sunday, the great parade with two dancers in feather fans on Monday, the grandmother's eight steps at the kerb, home at dusk and the covered rack at night)
//
// A community's own carnival drawn from outside: the steel band carries every
// scene, the costumes are plain and covered, no traditional character, no
// founder, no police, no flag and no letters. The family, the wings, the cut
// of the costumes, the hours and the weather are the show's own.

// ---- art
const NH_PAL = {
  ...PAL,
  // three browns: dark (D, shade d), warm mid (M, shade q), light (L, shade j)
  D: "#72452e", d: "#533020", M: "#a86c43", q: "#86522f", L: "#dba57b", j: "#bb845c",
  X: "#140c0a", m: "#3a1510", h: "#24160f", i: "#4a3022", S: "#d3d6dd", T: "#a7abb6",
  G: "#e8b83a", g: "#b98a22", Y: "#f6cf3a", y: "#d9a820", W: "#f4f2ec", w: "#d4d2ca",
  t: "#1fa9a6", u: "#14807e", E: "#2f9a55", F: "#e2503c", f: "#b83426", P: "#c0339a", p: "#8c2070",
  O: "#f08a22", o: "#33201f", B: "#2f6fd0", b: "#1f4d9a", N: "#2b3350", n: "#ffffff",
  R: "#c2372c", V: "#8a5a36", v: "#65402a", K: "#3c3f4a", A: "#e9ecf2", a: "#b9c0cd", c: "#7c8494", C: "#c8e8fa",
  Q: "#eef8ff", z: "#c5d4e2", 1: "#f4ead2", 2: "#efbfc4", 3: "#b7cfe8", 4: "#7c8fb0", 5: "#8d6a5a", 6: "#dcd3bd", 7: "#d69aa4",
  8: "#93b0d4", 9: "#ffe28a", 0: "#2a2a33", H: "#3f5a9a", I: "#31477c", J: "#ff7a59", U: "#ffc4a8", k: "#2e2a2a",
};
const SHADE = { D: "d", M: "q", L: "j" };
const PW = 24, PH = 30, CX = 11; // a person's grid: feet on the last row, facing right (mirrored by the actor)

// Who is who. top: the row of the head's crown; hw: half the torso.
const WHO = {
  gran: { skin: "D", hair: "silver", top: 7, hw: 4, shirt: "t", dress: "t", cardigan: "W", earring: true, shoe: "k", coat: "t" },
  leader: { skin: "D", hair: "crop", top: 6, hw: 5, shirt: "Y", low: "N", beard: true, glasses: true, shoe: "k", short: true, coat: "E" },
  second: { skin: "M", hair: "braids", top: 6, hw: 4, shirt: "Y", low: "B", shoe: "W", short: true, coat: "P" },
  third: { skin: "D", hair: "high", top: 6, hw: 4, shirt: "Y", low: "K", shoe: "W", short: true, coat: "B" },
  pusher: { skin: "L", hair: "bald", top: 6, hw: 6, shirt: "Y", low: "v", shoe: "k", short: true, coat: "F" },
  man: { skin: "D", hair: "crop", top: 5, hw: 4, shirt: "O", low: "O", shorts: true, collar: true, shoe: "Y", coat: "N" },
  woman: { skin: "L", hair: "bun", top: 7, hw: 6, shirt: "P", low: "P", skirt: true, collar: true, shoe: "Y", coat: "E" },
  youngest: { skin: "M", hair: "puffs", child: true, top: 13, hw: 3, shirt: "W", low: "W", shorts: true, shoe: "R", short: true, coat: "F" },
  boy: { skin: "D", hair: "crop", child: true, top: 13, hw: 3, shirt: "W", low: "B", shorts: true, shoe: "k", short: true, coat: "E", gap: true },
  girl: { skin: "L", hair: "fringe", child: true, top: 13, hw: 3, shirt: "W", low: "F", shorts: true, shoe: "k", short: true, coat: "B" },
  elder: { skin: "L", hair: "white", top: 7, hw: 5, shirt: "E", low: "K", shoe: "k", short: true, coat: "N" },
  auntie: { skin: "M", hair: "bun", top: 7, hw: 4, shirt: "F", dress: "F", shoe: "k", short: true, coat: "B" },
  passer: { skin: "L", hair: "crop", top: 6, hw: 4, shirt: "B", low: "N", shoe: "W", short: true, coat: "F" },
};
const limb = (g, x0, y0, x1, y1, ch) => line(g, Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1), ch);
const thick = (g, x0, y0, x1, y1, ch) => { limb(g, x0, y0, x1, y1, ch); limb(g, x0, y0 + 1, x1, y1 + 1, ch); };

// The head, 7 wide, its crown at (x0, y0). face: 1 ahead of the way it faces, -1 back over the shoulder, 0 to us.
function headOn(g, who, x0, y0, o) {
  const [P, H] = pen(g), s = who.skin, sh = SHADE[s], face = o.face == null ? 1 : o.face, hair = who.hair;
  const col = hair === "silver" || hair === "white" ? "S" : "h";
  for (let r = 1; r < 7; r++) H(x0 + (r === 6 ? 1 : 0), x0 + (r === 6 ? 5 : 6), y0 + r, s);
  H(x0 + 1, x0 + 5, y0, s);
  const back = face > 0 ? x0 : face < 0 ? x0 + 6 : -9;
  if (hair === "bald") { H(x0 + 2, x0 + 3, y0 + 1, "1"); P(x0 + 1, y0 + 4, sh); }
  else {
    H(x0 + 1, x0 + 5, y0, col); H(x0, x0 + 6, y0 + 1, col);
    if (face) { P(back, y0 + 2, col); P(back, y0 + 3, col); P(back + face, y0 + 2, col); }
    else { P(x0, y0 + 2, col); P(x0 + 6, y0 + 2, col); }
  }
  if (hair === "silver") { H(x0 + 2, x0 + 4, y0, "n"); }
  if (hair === "high") { H(x0 + 2, x0 + 4, y0 - 2, col); H(x0 + 1, x0 + 5, y0 - 1, col); H(x0, x0 + 6, y0, col); P(x0 + 2, y0 - 1, "i"); P(x0 + 4, y0, "i"); P(x0 + 1, y0, "i"); }
  if (hair === "braids") {
    const bx = face < 0 ? x0 + 7 : x0 - 1, d = face < 0 ? 1 : -1;
    for (let r = 2; r < 12; r++) { P(bx, y0 + r, r % 2 ? "i" : "h"); P(bx + d, y0 + r + 1, r % 2 ? "h" : "i"); }
    H(x0, x0 + 6, y0, col);
  }
  if (hair === "bun") { const bx = face < 0 ? x0 + 6 : x0 - 2; H(bx, bx + 2, y0, col); H(bx, bx + 2, y0 + 1, col); H(bx, bx + 2, y0 - 1, col); }
  if (hair === "puffs") for (const px0 of [x0 - 3, x0 + 6]) { H(px0 + 1, px0 + 2, y0 - 3, col); H(px0, px0 + 3, y0 - 2, col); H(px0, px0 + 3, y0 - 1, col); H(px0 + 1, px0 + 2, y0, col); }
  if (hair === "fringe") { H(x0, x0 + 6, y0 + 2, "i"); P(x0 + 1, y0 + 3, "i"); for (let r = 2; r < 7; r++) { P(face < 0 ? x0 + 6 : x0, y0 + r, "i"); } H(x0 + 1, x0 + 5, y0, "i"); H(x0, x0 + 6, y0 + 1, "i"); }
  const e = face > 0 ? [x0 + 3, x0 + 5] : face < 0 ? [x0 + 1, x0 + 3] : [x0 + 2, x0 + 4];
  const ey = y0 + 3 + (o.look || 0);
  if (o.shut) e.forEach((x, i) => { P(x, ey, "m"); P(x + (i ? 1 : -1), ey, "m"); });
  else for (const x of e) P(x, ey, "X");
  const mx = face > 0 ? x0 + 3 : face < 0 ? x0 + 2 : x0 + 2;
  if (who.beard) {
    for (let r = 4; r < 7; r++) { P(x0 + 1, y0 + r, "h"); P(x0 + 5, y0 + r, "h"); }
    H(x0 + 2, x0 + 4, y0 + 6, "h"); H(x0 + 1, x0 + 5, y0 + 7, "h");
    H(mx, mx + 1, y0 + 5, "q");
  } else if (o.smile) { P(mx - 1, y0 + 4, "m"); H(mx, mx + 1, y0 + 5, "m"); P(mx + 2, y0 + 4, "m"); }
  else if (who.gap) { P(mx, y0 + 5, "n"); P(mx + 1, y0 + 5, "m"); }
  else H(mx, mx + 1, y0 + 5, "m");
  if (who.glasses) { for (const x of e) { P(x - 1, ey, "T"); P(x + 1, ey, "T"); P(x, ey - 1, "T"); } }
  if (who.earring) { const x = face > 0 ? x0 + 1 : face < 0 ? x0 + 5 : x0; P(x, y0 + 5, "G"); P(x, y0 + 6, "G"); if (!face) { P(x0 + 6, y0 + 5, "G"); P(x0 + 6, y0 + 6, "G"); } }
}

// One person. o: face, look (eyes a row down), shut, smile, hx, hy (the head off its place), lean (the shoulders
// forward), dip (the whole upper body down: bent knees), sit, step (0 stand, 1..4 walk), arms [[x, y, bend], …]
// (the hands, near arm last; y from the shoulder row), cover "" | "r" rain cape | "s" snow jacket, glove, back.
function person(who, o = {}) {
  const g = grid(PW, PH), [P, H] = pen(g);
  const s = who.skin, child = who.child, lean = o.lean || 0;
  const dip = o.dip || 0, top = who.top + dip + (o.sit ? (child ? 2 : 4) : 0);
  const sy = top + (child ? 7 : 8), hip = sy + (child ? 4 : 7), hw = who.hw, x0 = CX - 3 + (o.hx || 0) + lean;
  const cov = o.cover || "", coat = cov === "s" ? who.coat : null;
  const shirt = coat || who.shirt, arm = coat || (who.cardigan ? who.cardigan : who.shirt);
  const legs = o.part !== "up", up = o.part !== "low";
  const step = o.step || 0;
  if (legs) {
    const lw = child ? 0 : 1;
    const bare = who.shorts || who.skirt || who.dress;
    if (o.sit) {
      const seat = hip, knee = CX + (child ? 4 : 6);
      for (let k = 0; k <= lw; k++) {
        limb(g, CX - 1, seat + k, knee, seat + k, who.dress || who.skirt ? who.shirt : who.low);
        limb(g, knee - k, seat + 2, knee - k + (o.dangle || 0), 28, bare ? s : who.low);
      }
      H(knee - 1 + (o.dangle || 0), knee + 1 + (o.dangle || 0), 29, who.shoe);
      H(CX - hw + 1, CX + 2, seat - 1, who.dress || who.skirt ? who.shirt : who.low);
    } else {
      const d = [[-2, 2], [-3, 3], [-1, 1], [1, -1], [-1, 1]][step];
      const lift = [[0, 0], [0, 0], [0, 2], [0, 0], [2, 0]][step];
      [0, 1].forEach((n) => {
        const hx = CX + (n ? 1 : -2), fx = CX + d[n] + (n ? 1 : -1) - (lw ? 0 : 0), fy = 28 - lift[n] - (o.lift && o.lift[n] || 0);
        for (let k = 0; k <= lw; k++) {
          const c = bare ? (who.shorts && !child ? who.low : s) : who.low;
          if (who.shorts) { const mx = (hx + fx) / 2, my = (hip + fy) / 2 + 1; limb(g, hx + k, hip, mx + k + (dip ? 1 : 0), my, who.low); limb(g, mx + k + (dip ? 1 : 0), my, fx + k, fy, s); }
          else if (dip) { limb(g, hx + k, hip, (hx + fx) / 2 + 2 + k, (hip + fy) / 2, c); limb(g, (hx + fx) / 2 + 2 + k, (hip + fy) / 2, fx + k, fy, c); }
          else limb(g, hx + k, hip, fx + k, fy, c);
        }
        H(fx, fx + (child ? 1 : 2), fy + 1, who.shoe);
      });
    }
    if ((who.skirt || who.dress) && !o.sit) {
      const hem = hip + (who.skirt ? 5 : 6);
      for (let y = hip - 1; y <= hem; y++) { const f = Math.floor((y - hip + 2) / 3); H(CX - hw + 1 - f, CX + hw - 1 + f, y, who.skirt ? who.low : shirt === coat && y < hip + 2 ? shirt : who.shirt); }
    } else if (!o.sit) H(CX - hw + 1, CX + hw - 1, hip, who.low);
  }
  const hand = [];
  const arms = o.arms || [[-hw - 1, child ? 4 : 7], [hw + 1, child ? 4 : 7]];
  const drawArm = ([hx, hy, bend = 0], n) => {
    const ax = CX + (n ? hw - 1 : -hw + 1) + lean, ay = sy + 1, tx = CX + hx + lean, ty = sy + hy;
    const ex = (ax + tx) / 2 + (n ? 1 : -1) * bend, ey = (ay + ty) / 2 + (bend ? 1 : 0);
    const fore = who.short && !coat && !who.cardigan ? s : arm;
    thick(g, ax, ay, ex, ey, arm);
    limb(g, ex, ey, tx, ty, fore); limb(g, ex, ey + 1, tx, ty + 1, fore);
    hand.push([Math.round(tx), Math.round(ty), n]);
  };
  if (up) {
    if (o.farBehind !== false) drawArm(arms[0], 0);
    for (let y = sy; y <= hip - (o.sit ? 1 : 0); y++) {
      const l = y < hip - 2 ? lean : Math.round(lean / 2), w = y === sy ? hw - 1 : hw;
      H(CX - w + l, CX + w + l, y, shirt);
    }
    H(CX - 1 + lean, CX + 1 + lean, sy - 1, s); H(CX - 1 + lean, CX + 1 + lean, sy, s);
    if (who.cardigan && !coat) { for (let y = sy; y <= hip - 2; y++) { H(CX - hw + lean, CX - hw + 2 + lean, y, "W"); H(CX + hw - 1 + lean, CX + hw + lean, y, "W"); } H(CX - hw + 1 + lean, CX - 2 + lean, sy, "W"); P(CX - hw + 2 + lean, sy + 2, "w"); }
    if (who.collar) { H(CX - hw + 1 + lean, CX + hw - 1 + lean, sy, "Y"); for (let x = -hw + 1; x < hw; x++) P(CX + x + lean, sy + 1, ["t", "Y", "F"][(x + 9) % 3]); H(CX - 2 + lean, CX + 2 + lean, sy + 2, "Y"); }
    if (cov === "s") { H(CX - 3 + lean, CX + 3 + lean, sy - 1, "R"); H(CX - 3 + lean, CX + 3 + lean, sy, "R"); for (let y = sy; y < sy + (child ? 3 : 5); y++) { P(CX + 2 + lean, y, "R"); P(CX + 3 + lean, y, "f"); } }
    drawArm(arms[1], 1);
    headOn(g, who, x0, top + (o.hy || 0), o);
    for (const [x, y] of hand) { const c = o.glove ? "K" : s; H(x, x + 1, y, c); H(x, x + 1, y + 1, c); if (o.glove) P(x + 1, y, s); }
    if (cov === "r") { // a clear cape with its hood, kept inside the figure's shape: pale edges and glints, everything under it seen
      const bottom = o.part === "up" ? hip - 2 : hip + (child ? 2 : 3);
      const on = (x, y, ch) => { if (g[y] && g[y][x] && g[y][x] !== ".") P(x, y, ch); };
      for (let y = sy; y <= bottom; y++) {
        const w = hw + 1 + Math.floor((y - sy) / 3);
        on(CX - w + lean, y, "C"); on(CX + w + lean, y, "C");
        if ((y - sy) % 3 === 1) { on(CX - w + 2 + lean, y, "Q"); on(CX - w + 3 + lean, y - 1, "Q"); }
      }
      for (let x = CX - hw - 2 + lean; x <= CX + hw + 3 + lean; x++) on(x, bottom, "C");
      // the hood: a pale rim over the crown and down the back of the head; the face is open
      const hy = top + (o.hy || 0) - (who.hair === "puffs" ? 3 : who.hair === "high" ? 2 : 0), f = o.face == null ? 1 : o.face;
      H(x0 + 2, x0 + 4, hy - 1, "Q"); on(x0 + 1, hy, "C"); on(x0 + 5, hy, "C"); H(x0 + 2, x0 + 4, hy, "C");
      for (const bx of f > 0 ? [x0] : f < 0 ? [x0 + 6] : [x0, x0 + 6]) for (let y = hy + 1; y <= top + (o.hy || 0) + 6; y++) on(bx, y, y % 3 ? "C" : "Q");
    }
    if (cov === "s" && !o.dry) { // snow lying on the head and shoulders
      const hy = top + (o.hy || 0) - (who.hair === "puffs" ? 3 : who.hair === "high" ? 2 : 0);
      H(x0 + 1, x0 + 5, hy - 1, "n"); H(x0 + 1, x0 + 4, hy, "z"); H(CX - hw + lean, CX - hw + 2 + lean, sy - 1, "z"); H(CX + hw - 2 + lean, CX + hw + lean, sy - 1, "z");
    }
  }
  return out(g);
}

// ---- the players' pictures (one list of poses for every sheet of a role)
const HANDS = (a, b, c, d) => [[a, b, 1], [c, d, 1]];
const PLAYER = {
  // fast: four phases, one stick up while the other strikes
  p0: { lean: 1, hy: 2, look: 1, arms: HANDS(-7, 0, 6, 4) },
  p1: { lean: 1, hy: 2, look: 1, arms: HANDS(-6, 3, 7, 1) },
  p2: { lean: 1, hy: 3, look: 1, arms: HANDS(-6, 3, 7, -1) },
  p3: { lean: 1, hy: 2, look: 1, arms: HANDS(-7, 2, 6, 3) },
  still: { hy: 0, arms: HANDS(-6, 2, 6, 2) },
  stillBack: { face: -1, arms: HANDS(-6, 2, 6, 2) },
  shut0: { shut: true, lean: 1, hy: 1, hx: -1, arms: HANDS(-7, 0, 6, 4) },
  shut1: { shut: true, lean: -1, hy: 0, hx: 1, arms: HANDS(-6, 3, 7, 0) },
  up: { hy: 0, arms: HANDS(-6, 2, 8, -5) },
  strike: { lean: 1, hy: 2, look: 1, arms: HANDS(-6, 1, 7, 3) },
  ear: { lean: 3, hy: 5, hx: 2, face: 0, arms: HANDS(-6, 3, 7, 3) },
  shakeL: { face: -1, hx: -3, smile: false, arms: HANDS(-6, 3, 7, 3) },
  shakeR: { face: 1, hx: 3, arms: HANDS(-6, 3, 7, 3) },
  nodUp: { hy: -1, arms: HANDS(-6, 2, 6, 2) },
  nodDown: { hy: 4, hx: 1, look: 1, shut: true, arms: HANDS(-6, 2, 6, 2) },
  reachBack: { lean: -4, hy: 3, look: 1, face: -1, arms: HANDS(-11, 3, 3, 4) },
  reachUp: { lean: -4, hy: 1, face: -1, arms: HANDS(-12, -1, 3, 4) },
  smile: { face: 1, smile: true, hx: 1, arms: HANDS(-6, 2, 6, 2) },
  wipe: { hy: 1, arms: [[-6, 3, 1], [3, -9, 6]] },
};
const PLAYER_KEYS = Object.keys(PLAYER);
// A player's upper body, seen behind the pans.
const playerUp = (role, key, cover, glove) => person(WHO[role], { ...PLAYER[key], cover, glove, part: "up", dry: true });
// The two sticks of a pose, short, with a red rubber tip: their own picture, so that a tip can land in the bowl.
function sticks(role, key) {
  const who = WHO[role], o = PLAYER[key], g = grid(PW, PH), sy = who.top + 8, lean = o.lean || 0;
  if (key !== "wipe") o.arms.forEach(([hx, hy], n) => {
    const x = CX + hx + lean + (n ? 1 : 0), y = sy + hy, d = n ? 1 : -1, raised = hy < 1;
    const x1 = x + d * 2, y1 = y + (raised ? -3 : 3);
    limb(g, x, y, x1, y1, "S"); px(g, x1, y1, "R"); px(g, x1 + d, y1, "R"); px(g, x1, y1 + 1, "R");
  });
  return out(g);
}
// A player's feet, under the rack's rail.
function playerFeet(role, step, cover) {
  const who = WHO[role], g = grid(PW, 4), [, H] = pen(g), lift = [[0, 0], [0, 0], [0, 1], [0, 0], [1, 0]][step], d = [[0, 0], [-1, 1], [0, 0], [1, -1], [0, 0]][step];
  [CX - 3, CX + 2].forEach((x, n) => { for (let y = 0; y < 3 - lift[n]; y++) H(x + d[n], x + d[n] + 1, y, who.low); H(x + d[n], x + d[n] + 2, 3 - lift[n], who.shoe); });
  return out(g);
}
const ALL = (role, cover, glove) => PLAYER_KEYS.map((k) => playerUp(role, k, cover, glove));

// Walking and standing people: a list of poses per role.
const walkers = (more = {}) => ({ w1: { step: 1 }, w2: { step: 2 }, w3: { step: 3 }, w4: { step: 4 }, stand: {}, ...more });
const BOTH = (x, y, b = 1) => [[-x, y, b], [x, y, b]];
const POSES = {
  // the bandleader on foot: the cloth in his hand, the heap, the push, the look about
  leader: walkers({
    grab: { lean: 2, hy: 1, arms: [[2, 2, 0], [9, -1, 0]] }, haul: { lean: -2, arms: [[1, 2, 1], [7, 2, 1]] },
    bundle: { arms: [[2, 4, 2], [7, 4, 2]] }, bendB: { lean: 4, hy: 4, dip: 2, look: 1, arms: [[6, 8, 0], [10, 8, 0]] },
    push1: { step: 1, lean: 2, arms: [[5, 3, 0], [8, 3, 0]] }, push2: { step: 2, lean: 2, arms: [[5, 3, 0], [8, 3, 0]] },
    push3: { step: 3, lean: 2, arms: [[5, 3, 0], [8, 3, 0]] }, push4: { step: 4, lean: 2, arms: [[5, 3, 0], [8, 3, 0]] },
  }),
  second: walkers({
    push1: { step: 1, lean: 2, arms: [[5, 3, 0], [8, 3, 0]] }, push2: { step: 2, lean: 2, arms: [[5, 3, 0], [8, 3, 0]] },
    push3: { step: 3, lean: 2, arms: [[5, 3, 0], [8, 3, 0]] }, push4: { step: 4, lean: 2, arms: [[5, 3, 0], [8, 3, 0]] },
  }),
  pusher: walkers({
    push1: { step: 1, lean: 2, arms: [[7, 2, 0], [9, 3, 0]] }, push2: { step: 2, lean: 2, arms: [[7, 2, 0], [9, 3, 0]] },
    push3: { step: 3, lean: 2, arms: [[7, 2, 0], [9, 3, 0]] }, push4: { step: 4, lean: 2, arms: [[7, 2, 0], [9, 3, 0]] },
    hold1: { step: 1, lean: 1, arms: [[7, 3, 0], [9, -9, 1]] }, hold2: { step: 2, lean: 1, arms: [[7, 3, 0], [9, -9, 1]] },
    hold3: { step: 3, lean: 1, arms: [[7, 3, 0], [9, -9, 1]] }, hold4: { step: 4, lean: 1, arms: [[7, 3, 0], [9, -9, 1]] },
  }),
  third: walkers({ sit: { sit: true, arms: [[-4, 6, 1], [6, 7, 1]] }, tap: { sit: true, arms: [[-4, 6, 1], [8, 2, 3]] }, smile: { sit: true, smile: true, face: 1, hy: -1, arms: [[-4, 6, 1], [6, 7, 1]] } }),
  passer: walkers({ tap0: { face: 1, lean: 2, hy: 1, arms: [[-5, 7, 0], [9, 0, 1]] }, tap1: { face: 1, lean: 2, hy: 2, look: 1, arms: [[-5, 7, 0], [9, 5, 1]] } }),
  elder: walkers({ away: { face: 1 }, turn: { face: -1, hx: -2 }, cheer: { face: -1, arms: [[-8, -8, 1], [8, -8, 1]] }, cheer2: { face: -1, hy: -1, arms: [[-6, -9, 2], [6, -9, 2]] } }),
  auntie: walkers({ away: { face: 1 }, turn: { face: -1, hx: -2 }, cheer: { face: -1, arms: [[-8, -8, 1], [8, -8, 1]] }, cheer2: { face: -1, hy: -1, arms: [[-6, -9, 2], [6, -9, 2]] } }),
  boy: walkers({
    b1: { step: 1, sticks: true, arms: [[4, -1, 1], [7, 4, 1]] }, b2: { step: 2, sticks: true, arms: [[4, 4, 1], [7, -1, 1]] },
    b3: { step: 3, sticks: true, arms: [[4, -1, 1], [7, 4, 1]] }, b4: { step: 4, sticks: true, arms: [[4, 4, 1], [7, -1, 1]] },
  }),
  girl: walkers({
    g1: { step: 1, arms: [[-7, -3, 1], [7, 1, 1]] }, g2: { step: 2, arms: [[-7, 1, 1], [7, -3, 1]] },
    g3: { step: 3, arms: [[-7, -3, 1], [7, 1, 1]] }, g4: { step: 4, arms: [[-7, 1, 1], [7, -3, 1]] },
  }),
  youngest: walkers({
    low1: { step: 3, arms: [[6, 2, 0], [9, 3, 0]] }, low2: { step: 4, arms: [[6, 4, 0], [9, 1, 0]] }, high1: { step: 1, arms: [[6, -8, 0], [10, -6, 0]] }, high2: { step: 2, arms: [[4, -9, 0], [9, -8, 0]] },
    back: { back: true }, sleep: { sit: true, shut: true, lean: -3, hy: 3, hx: -3, dangle: 1, arms: [[-3, 4, 0], [3, 5, 1]] },
  }),
  gran: {
    stand: {}, w1: { step: 1 }, w2: { step: 2 }, w3: { step: 3 }, w4: { step: 4 },
    sit: { sit: true, arms: [[2, 6, 0], [4, 6, 0]] }, shL: { sit: true, lean: -1, hx: -1, arms: [[2, 4, 0], [4, 7, 0]] }, shR: { sit: true, lean: 1, hx: 1, arms: [[2, 7, 0], [4, 4, 0]] },
    fan0: { sit: true, arms: [[2, 6, 0], [7, -1, 2]] }, fan1: { sit: true, arms: [[2, 6, 0], [8, 3, 2]] },
    d1: { lean: 1, hx: 1, lift: [3, 0], arms: [[-7, 3, 2], [6, 0, 2]] }, d2: { lean: -1, hx: -1, arms: [[-6, 0, 2], [7, 3, 2]] },
    d3: { lean: 1, hx: 1, lift: [0, 3], arms: [[-7, 3, 2], [6, 0, 2]] }, d4: { lean: -1, hx: -1, dip: 1, arms: [[-6, 0, 2], [7, 3, 2]] },
    k1: { step: 1, arms: [[-9, 7, 0], [4, 7, 0]] }, k2: { step: 2, arms: [[-9, 7, 0], [5, 7, 0]] },
    k3: { step: 3, arms: [[-9, 7, 0], [4, 7, 0]] }, k4: { step: 4, arms: [[-9, 7, 0], [3, 7, 0]] },
    wings: { lean: 2, arms: [[6, 3, 0], [9, 2, 0]] }, turn: { lean: 2, hy: 1, arms: [[7, 2, 0], [10, 4, 0]] },
    reach: { lean: 3, hy: 1, look: 1, arms: [[2, 6, 0], [9, 0, 0]] }, holdOut: { face: 1, arms: [[-4, 7, 0], [8, 1, 2]] },
    lookB: { face: -1, hx: -2, arms: [[-4, 7, 0], [8, 1, 2]] }, lookF: { face: 1, hx: 2, look: 1, arms: [[-4, 7, 0], [8, 1, 2]] },
    toHair: { hy: 1, arms: [[-4, 7, 0], [6, -9, 4]] },
  },
  man: walkers({
    bow1: { lean: 3, hy: 2, hx: 2, look: 1, arms: [[-9, 3, 0], [2, 4, 3]] }, bow2: { lean: 4, hy: 5, hx: 4, look: 1, dip: 2, arms: [[-10, 2, 0], [0, 4, 3]] },
  }),
  woman: walkers({ front: { face: 0, smile: true }, side: {}, rear: {}, side2: { face: -1 } }),
};
const DANCE_ARMS = BOTH(10, 0, 0);
const poseSheet = (role, cover, extra = {}) => Object.values(POSES[role]).map((o) => person(WHO[role], { ...extra, ...o, cover }));
const at = (role, key) => Object.keys(POSES[role]).indexOf(key);

// Feathers. A fan of long feathers about (cx, cy), from angle a0 to a1 (degrees: 90 is straight up), radius r.
const EDGE = { O: "f", R: "d", P: "p", Y: "g" };
function featherFan(g, cx, cy, r, c1, c2, o = {}) {
  const n = o.n || 7, a0 = o.a0 != null ? o.a0 : 24, a1 = o.a1 != null ? o.a1 : 156, sx = o.sx != null ? o.sx : 1;
  for (let i = 0; i < n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / (n - 1) + (o.turn || 0)) * Math.PI) / 180;
    const len = r - (i % 2) * 2;
    for (let t = 5; t <= len; t += 0.4) {
      const u = t / len;
      // a thin quill, then a soft plume, broadest near its rounded tip, its edge ragged
      const wd = u < 0.45 ? 0 : u < 0.62 ? 1 : u < 0.92 ? 2 : 1;
      const x = cx + Math.cos(a) * t * sx + (o.wind || 0) * u * u * 5, y = cy - Math.sin(a) * t + (o.droop || 0) * u * u * 5;
      const c = u > 0.72 ? c2 : c1;
      for (let k = -wd; k <= wd; k++) {
        if (Math.abs(k) === 2 && Math.floor(t * 1.3 + k) % 4 === 0) continue;
        // its edges a shade darker, so one feather ends where the next begins
        px(g, Math.round(x - Math.sin(a) * k * sx), Math.round(y - Math.cos(a) * k), k && Math.abs(k) === wd ? EDGE[c] : c);
      }
      if (u < 0.4) px(g, Math.round(x), Math.round(y), "K");
    }
  }
}
// A masquerader: the fan behind (in front when the back is turned), the figure on it. FW × FH.
const FW = 48, FH = 44;
function dancer(role, o) {
  const who = WHO[role], col = role === "man" ? ["O", "R"] : ["P", "Y"];
  const g = grid(FW, FH), cx = 23, base = FH - PH;
  const fan = { wind: (o.wind || 0) * 1.7, droop: o.wet ? 1.2 : 0, turn: o.sway || 0, sx: o.sx };
  const fy = base + who.top + 9 + (o.dip || 0);
  const bow = o.bow || 0, wheel = o.wheel != null;
  if (wheel) featherWheel(g, cx, fy, col[0], col[1], o.wheel);
  else if (!o.rear) featherFan(g, cx + bow * 2, fy + bow * 4, 23, col[0], col[1], { ...fan, a0: 24 - bow * 26, a1: 156 - bow * 30 });
  const body = person(who, { arms: DANCE_ARMS, ...o, part: undefined });
  // a dark line round the figure, so it stands clear of its own feathers
  body.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") for (const [ex, ey] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const gx = x + cx - CX - 1 + ex, gy = y + base - 1 + ey; if (g[gy] && g[gy][gx] && g[gy][gx] !== ".") px(g, gx, gy, "o"); } }));
  body.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") px(g, x + cx - CX - 1, y + base - 1, o.rear && y - 1 >= who.top && y - 1 < who.top + 7 && "XmqnTG".includes(c) ? (y - 1 < who.top + 5 ? "h" : who.skin) : c); }));
  if (o.rear && !wheel) featherFan(g, cx, fy, 20, col[0], col[1], fan);
  return out(g);
}
// The turning fan: sixteen feathers all round her, their colours in turn, shorter towards the ground.
function featherWheel(g, cx, cy, c1, c2, turn) {
  for (let y = -21; y <= 21; y++) for (let x = -21; x <= 21; x++) {
    const d = Math.hypot(x, y), a = Math.atan2(-y, x);
    const u = ((a / (Math.PI * 2)) * 16 + turn + 32) % 16, n = Math.floor(u), in_ = u - n;
    const R = (y <= 0 ? 21 : 21 - 8 * (y / (d || 1))) - (in_ < 0.2 || in_ > 0.8 ? 2 : 0);
    if (d > R) continue;
    const c = (n % 2 ? c2 : c1), tip = (n % 2 ? c1 : c2);
    px(g, cx + x, cy + y, d > 8 && in_ < 0.13 ? EDGE[c] : d > R - 4 ? tip : c);
  }
}
const DANCER_KEYS = ["w1", "w2", "w3", "w4", "stand", "bow1", "bow2", "side", "rear", "side2", "front"];
function dancerSheet(role, cover, wind, storm) {
  const s = storm ? { dip: 2 } : {};
  return DANCER_KEYS.map((k) => {
    const base = { cover, wind, wet: cover === "r" };
    if (k[0] === "w") { const i = +k[1]; return dancer(role, { ...base, ...s, step: i, sway: [0, 7, 0, -7][i - 1] }); }
    if (k === "stand") return dancer(role, { ...base, ...s });
    if (k === "bow1") return dancer(role, { ...base, ...POSES.man.bow1, bow: 1 });
    if (k === "bow2") return dancer(role, { ...base, ...POSES.man.bow2, bow: 2 });
    if (k === "side") return dancer(role, { ...base, ...s, ...(storm ? { sx: 0.35, sway: 6 } : { wheel: 0 }), arms: BOTH(7, -3, 0) });
    if (k === "rear") return dancer(role, { ...base, ...s, rear: true, face: 0, ...(storm ? {} : { wheel: 0.7 }), arms: DANCE_ARMS });
    if (k === "side2") return dancer(role, { ...base, ...s, face: -1, ...(storm ? { sx: -0.35, sway: -6 } : { wheel: 1.4 }), arms: BOTH(7, -3, 0) });
    return dancer(role, { ...base, ...s, face: 0, smile: true });
  });
}
const dk = (key) => DANCER_KEYS.indexOf(key);

// A child's wing of wired feathers, uneven and ragged, about the shoulder (x, y), dir -1 or 1.
function wing(g, x, y, dir, col, tilt = 0, stick = false) {
  const F = [[68, 9], [38, 11], [8, 10], [-24, 8]];
  F.forEach(([deg, len], i) => {
    const a = ((deg - tilt) * Math.PI) / 180;
    for (let t = 2; t <= len; t++) {
      const xx = Math.round(x + dir * Math.cos(a) * t), yy = Math.round(y - Math.sin(a) * t);
      px(g, xx, yy, col); if (t > len - 4 && t < len) px(g, xx, yy + 1, col); if (t === len) px(g, xx, yy, i % 2 ? "n" : col);
    }
  });
  limb(g, x, y, x + dir * 7, y - 6 + Math.round(tilt / 15), "K");
  if (stick) { limb(g, x + dir * 4, y - 4, x + dir * 5, y - 13, col); limb(g, x + dir * 5, y - 4, x + dir * 6, y - 13, col); px(g, x + dir * 5, y - 14, "n"); }
}
const CW = 34, CH = 30;
// The wings in the grandmother's hands, before they are on.
const carried = () => { const g = grid(26, 20); wing(g, 11, 12, -1, "B"); wing(g, 14, 12, 1, "B"); limb(g, 10, 12, 15, 12, "K"); return out(g); };
// A child with or without wings (on: 0 none, 1 on, 2 one feather out, 3 crooked).
function child(role, o, wings, cover) {
  const col = { youngest: "B", boy: "G", girl: "E" }[role], g = grid(CW, CH), who = WHO[role], dx = 3;
  const lean = o.lean || 0, sy = who.top + 8 + (o.sit ? 2 : 0), cx = CX + dx + lean;
  const draw = () => {
    wing(g, cx - 3, sy, -1, col, wings === 3 ? 58 : 0);
    wing(g, cx + 3, sy, 1, col, wings === 3 ? -20 : 0, wings === 2);
  };
  const body = person(who, { ...o, cover, ...(o.back ? { face: 1 } : {}) });
  const lay = () => body.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === ".") return;
    let ch = c;
    if (o.back && y - 1 >= who.top + 1 && y - 1 <= who.top + 6 && "Xmqn".includes(c)) ch = "h";
    px(g, x - 1 + dx, y - 1, ch);
  }));
  if (o.back) { lay(); if (wings) draw(); } else { if (wings) draw(); lay(); }
  if (o.sticks) for (const [hx, hy] of o.arms) { const x = cx + hx + 1, y = sy + hy; limb(g, x, y, x + 4, y - 3, "S"); px(g, x + 4, y - 3, "R"); px(g, x + 5, y - 3, "R"); px(g, x + 4, y - 4, "R"); }
  return out(g);
}
const childSheet = (role, wings, cover) => Object.values(POSES[role]).map((o) => child(role, o, wings, cover));

// ---- the rack: back (roof, posts), front (pans, rail, wheels), the cloth
const art = (frames, o) => ({ frames, pal: NH_PAL, ...o });
const RW = 76, RH = 40, FLOOR = RH - 32; // FLOOR: how far a person on the ground stands below the rack grid's top
const SLOTS = [27, 45, 63]; // the players' places
const OY = 3; // the players stand behind the pans, seen from the chest up
const PAN_Y = 26, LOW_Y = 34; // the middle of the bowls: back row, front row
function rackBack(o = {}) {
  const g = grid(RW, RH), [P, H, V] = pen(g), x0 = o.x0 || 17, x1 = o.x1 || 74, flap = o.flap, w = o.wind || 0;
  for (const x of [x0 + 1, x1 - 1]) { V(x, 4, 37, "c"); V(x + 1, 4, 37, "a"); }
  for (let x = x0; x <= x1; x++) {
    const wave = flap ? Math.round(Math.sin((x + flap * 3) / 3) * 1.4) : 0;
    const drop = flap && x < x0 + 14 ? Math.round((x0 + 14 - x) * 0.9) : 0;
    const dy = wave + drop;
    P(x + w, 1 + dy, "J"); P(x + w, 2 + dy, "F"); P(x, 3 + dy, "F"); P(x, 4 + dy, "G");
    if (x > x0 + 2 && x < x1 - 2) P(x + 2 * w, 0 + dy, "J");
    if (o.snow) { P(x + 2 * w, 0 + dy, "n"); P(x + w, 1 + dy, "n"); P(x + w, 2 + dy, (x % 7 < 4 ? "n" : "z")); }
  }
  if (w) { const x = w > 0 ? x1 : x0; for (let i = 1; i <= 4; i++) { P(x + w * i, 3 + Math.floor(i / 2), "F"); P(x + w * i, 4 + Math.floor(i / 2), "G"); } }
  return out(g);
}
// A steel pan seen a little from above: a bright round rim, the dented inside dark, a long straight steel skirt.
function panAt(g, cx, cy, rx, skirt) {
  const [P, H] = pen(g), W = [rx - 4, rx - 2, rx - 1, rx, rx - 1, rx - 2, rx - 4], end = cy + 3 + skirt;
  H(cx - rx + 4, cx + rx - 4, cy - 4, "o");
  W.forEach((w, i) => H(cx - w - 1, cx + w + 1, cy - 3 + i, "o"));
  // the skirt: straight sides down from the rim, a rounded foot
  for (let y = cy + 1; y <= end + 1; y++) {
    const w = y > end ? rx - 3 : y === end ? rx - 1 : rx;
    H(cx - w - 1, cx + w + 1, y, "o");
    if (y > end) continue;
    H(cx - w, cx + w, y, "a"); H(cx - w + 1, cx - w + 3, y, "A"); P(cx - w + 2, y, "n"); H(cx + w - 2, cx + w, y, "c");
  }
  if (skirt >= 5) H(cx - rx, cx + rx, cy + 3 + Math.ceil(skirt / 2), "c"); // the drum's rib
  // the rim, a light ellipse, and the bowl sunk inside it
  W.forEach((w, i) => H(cx - w, cx + w, cy - 3 + i, "n"));
  [rx - 4, rx - 2, rx - 1, rx - 2, rx - 4].forEach((w, i) => H(cx - w, cx + w, cy - 2 + i, i ? "c" : "K"));
  H(cx - rx + 3, cx + rx - 3, cy - 1, "4");
  H(cx - rx + 4, cx + rx - 4, cy + 3, "A"); H(cx - rx + 2, cx + rx - 2, cy + 4, "K");
  // the dents that are its notes, set unevenly round the bowl, each a shadow with a lit lip
  const dents = cx % 2 ? [[-5, 0], [-2, -1], [1, 1], [4, 0]] : [[-4, 1], [-1, 0], [2, -1], [4, 1]];
  for (const [x, y] of dents) if (Math.abs(x) <= rx - 3) { P(cx + x, cy + y, "K"); P(cx + x + 1, cy + y, "K"); P(cx + x, cy + y + 1, "a"); }
}
function wheelAt(g, cx, cy, ph) {
  const [P, H] = pen(g);
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const d = x * x + y * y; if (d <= 12) P(cx + x, cy + y, d >= 6 ? "0" : "a"); }
  for (const k of [0, Math.PI / 2]) { const a = k + (ph * Math.PI) / 8; for (let t = -2; t <= 2; t += 0.5) P(Math.round(cx + Math.cos(a) * t), Math.round(cy + Math.sin(a) * t), "0"); }
  P(cx, cy, "n");
}
// The sun on the steel: a small star.
function starAt(g, x, y) {
  const [P] = pen(g);
  for (let k = 1; k <= 3; k++) { const c = k === 1 ? "n" : "9"; P(x - k, y, c); P(x + k, y, c); P(x, y - k, c); P(x, y + k, c); }
  P(x, y, "n"); for (const [a, b] of [[-1, -1], [1, 1], [-1, 1], [1, -1]]) P(x + a, y + b, "9");
}
function rackFront(ph, o = {}) {
  const g = grid(RW, RH), [P, H, V] = pen(g), x0 = o.x0 || 17, x1 = o.x1 || 74, slots = o.slots || SLOTS, rx = o.rx || 8;
  H(x0 + 1, x1 - 1, 37, "K");
  V(x0 + 1, 24, 37, "c"); V(x1, 24, 37, "c");
  for (const x of slots) panAt(g, x, PAN_Y, rx, o.skirt || 6);
  for (const x of o.low || [36, 54]) panAt(g, x, LOW_Y, rx - 1, 2);
  if (o.handle !== false) { H(x0 - (o.shaft || 4), x0 + 1, 27, "V"); H(x0 - (o.shaft || 4), x0 + 1, 28, "v"); }
  wheelAt(g, x0 + 4, 36, ph); wheelAt(g, x1 - 4, 36, ph);
  if (o.glint) starAt(g, slots[o.glint % slots.length] - rx + 3, o.glint % 2 ? PAN_Y - 2 : PAN_Y + 4);
  return out(g);
}
// Each rack's front: four turns of the wheels, then three places of the sun's glint.
const fronts = (o) => art([...[0, 1, 2, 3].map((p) => rackFront(p, o)), ...[1, 2, 3].map((n) => rackFront(0, { ...o, glint: n }))]);
// The night cloth over a rack: k of its width still on (1 all, then gathering towards the left end).
function cloth(k, o = {}) {
  const g = grid(RW, RH), [P, H] = pen(g), x0 = (o.x0 || 17) - 1, x1 = (o.x1 || 74) + 1;
  const end = Math.round(x0 + (x1 - x0) * k);
  for (let x = x0; x <= end; x++) {
    const in_ = Math.min(x - x0, end - x), sag = Math.round(2 * Math.abs(Math.sin(((x - x0) * Math.PI) / 19)));
    const top = 1 + sag + Math.max(0, 8 - 2 * in_), hem = 33 + Math.round(2.4 * Math.abs(Math.sin((x - x0) / 3.3))) + (in_ < 2 ? 1 : 0);
    for (let y = top; y <= hem; y++) {
      const fold = (x - x0 + Math.round(y / 9) + 90) % 15;
      P(x, y, (fold === 0 && y > top + 4) || y === hem ? "I" : fold === 1 && y > top + 8 ? "8" : "H");
    }
    P(x, top, "8");
    if (o.snow) { P(x, top, "n"); P(x, top + 1, "z"); }
  }
  if (k < 1) for (let x = end - 3; x <= end + 1; x++) for (let y = 0; y <= 36; y++) if ((x + Math.floor(y / 3)) % 2) P(x, y, "I");
  return out(g);
}
// The cloth folded into a heap (in the hands, or on the ground).
const HEAP = () => { const g = grid(14, 7), [, H] = pen(g); H(3, 9, 0, "H"); H(1, 11, 1, "H"); H(1, 12, 2, "I"); H(0, 12, 3, "H"); H(0, 13, 4, "H"); H(0, 13, 5, "I"); H(1, 12, 6, "H"); return out(g); };
// Drops jumping on the roof, two frames.
// (only over their own roof, from x0 to x1)
const drops = (f, x1 = 74, x0 = 17) => { const g = grid(RW, 8); for (let x = x0 + 2 + f * 3; x <= x1 - 2; x += 6) { const y = 3 + ((x + f) % 2); px(g, x, y, "B"); px(g, x, y - 1, "B"); px(g, x - 1, y - 3 + f, "v"); px(g, x + 1, y - 3 + f, "v"); } return out(g); };

// ---- the small things
const NOTE = [["...yy.", "...y.y", "...y..", "...y..", ".yyy..", "yyyy..", ".yy..."], ["..BBBBB", "..B...B", "..B...B", "BBB.BBB", "BBB.BBB"].concat()];
const BREATH = [[".4444.", "4znnz4", "4nnzz4", ".4444."]];
const paperFan = (f) => { const g = grid(11, 10); const d = f ? 35 : 0; for (let a = 30 + d; a <= 150 + d; a += 6) { const r = (a * Math.PI) / 180; for (let t = 2; t <= 6; t++) px(g, Math.round(5 + Math.cos(r) * t), Math.round(8 - Math.sin(r) * t), (a / 12) % 2 < 1 ? "1" : "F"); } px(g, 5, 8, "V"); px(g, 5, 9, "V"); return out(g); };
const CHAIR = () => { const g = grid(12, 17), [, H, V] = pen(g); V(1, 0, 16, "V"); V(2, 0, 16, "v"); H(1, 5, 1, "V"); H(1, 5, 4, "V"); H(1, 10, 9, "V"); H(1, 10, 10, "v"); V(9, 10, 16, "V"); V(10, 10, 16, "v"); return out(g); };
// The blue feather, standing up (in a hand or in her hair).
const FEATHER = () => { const g = grid(5, 7), [, H, V] = pen(g); H(1, 2, 0, "n"); H(0, 2, 1, "B"); H(0, 2, 2, "B"); H(1, 3, 3, "B"); H(1, 3, 4, "B"); V(3, 4, 6, "A"); V(2, 1, 3, "A"); return out(g); };
const BUCKET = () => { const g = grid(12, 12), [P, H, V] = pen(g); limb(g, 8, 0, 6, 5, "V"); limb(g, 9, 0, 7, 5, "V"); H(1, 10, 4, "c"); H(2, 9, 5, "g"); H(2, 9, 5, "B"); for (let y = 6; y <= 11; y++) H(2, 9, y, "a"); V(3, 6, 10, "A"); H(2, 9, 8, "c"); return out(g); };

// The street: three tall pale terraced houses (cream, pink, blue) with steps to the doors, a lamp post, railings.
const SW = 76, SH = 46;
function street(o) {
  const g = grid(SW, SH), [P, H, V] = pen(g), wall = [["1", "6", 4], ["2", "7", 0], ["3", "8", 3]];
  wall.forEach(([c, sh, top], i) => {
    const x = i * 24 + 1;
    for (let y = top + 2; y < SH; y++) H(x, x + 23, y, c);
    H(x, x + 23, top + 1, sh); H(x, x + 23, top + 2, "n"); V(x + 23, top + 2, SH - 1, sh);
    H(x + 3, x + 5, top, sh); // a chimney
    for (const wy of [top + 7, top + 18]) for (const wx of [x + 3, x + 14]) {
      H(wx - 1, wx + 6, wy - 1, "n");
      for (let y = wy; y < wy + 8; y++) H(wx, wx + 5, y, o.lit ? "9" : "4");
      H(wx, wx + 5, wy + 4, "n"); V(wx + 3, wy, wy + 7, "n"); H(wx - 1, wx + 6, wy + 8, sh);
    }
    // the door and its steps
    for (let y = SH - 14; y < SH - 4; y++) H(x + 8, x + 14, y, i === 1 ? "N" : "5");
    H(x + 8, x + 14, SH - 15, "n"); P(x + 13, SH - 9, "G");
    H(x + 7, x + 15, SH - 4, "w"); H(x + 6, x + 16, SH - 3, "a"); H(x + 5, x + 17, SH - 2, "w"); H(x + 4, x + 18, SH - 1, "a");
    if (o.snow) { H(x, x + 23, top, "n"); H(x, x + 23, top + 1, "z"); H(x + 7, x + 15, SH - 5, "n"); }
  });
  for (let x = 58; x <= 74; x += 3) V(x, SH - 11, SH - 1, "0");
  H(57, 75, SH - 11, "0"); H(57, 75, SH - 10, "0");
  V(1, SH - 30, SH - 1, "K"); V(2, SH - 30, SH - 1, "K"); H(0, 4, SH - 36, "K"); for (let y = SH - 35; y < SH - 30; y++) H(0, 4, y, o.lamp ? "9" : "A"); H(0, 4, SH - 30, "K"); H(1, 3, SH - 37, "K");
  return out(g);
}

// ---- the sheets
const COVERS = ["", "r", "s"];
const ART = {
  blank: art([out(grid(RW, RH))], { ring: false }), carriedWings: art([carried()]),
  note: art([["....##", "....#.", "....#.", "....#.", ".###..", "####..", ".##..."].map((r) => r.replace(/#/g, "F"))]),
  note2: art([["..#####", "..#...#", "..#...#", "..#...#", "###.###", "###.###"].map((r) => r.replace(/#/g, "B"))]),
  breath: art(BREATH.map((f) => f), { ring: false }),
  heap: art([HEAP()]), chair: art([CHAIR()]), feather: art([FEATHER()]), bucket: art([BUCKET()]), paper: art([paperFan(0), paperFan(1)]),
  drops: art([drops(0), drops(1)], { ring: false }), halfDrops: art([drops(0, 40), drops(1, 40)], { ring: false }),
  stormDrops: art([drops(0, 74, 30), drops(1, 74, 30)], { ring: false }), halfStormDrops: art([drops(0, 40, 29), drops(1, 40, 29)], { ring: false }),
  duoDrops: art([drops(0, 54), drops(1, 54)], { ring: false }), cartDrops: art([drops(0, 54, 24), drops(1, 54, 24)], { ring: false }),
  roof: art([rackBack(), rackBack({ wind: -1 }), rackBack({ flap: 1, wind: -1 }), rackBack({ flap: 2, wind: -1 }), rackBack({ wind: 1 }), rackBack({ flap: 1, wind: 1 }), rackBack({ flap: 2, wind: 1 })]),
  roofSnow: art([rackBack({ snow: true })]),
  halfRoof: art([rackBack({ x1: 40 }), rackBack({ x1: 40, wind: -1 }), rackBack({ x1: 40, flap: 1, wind: -1 }), rackBack({ x1: 40, flap: 2, wind: -1 }), rackBack({ x1: 40, wind: 1 }), rackBack({ x1: 40, flap: 1, wind: 1 }), rackBack({ x1: 40, flap: 2, wind: 1 })]),
  halfRoofSnow: art([rackBack({ x1: 40, snow: true })]),
  front: fronts({}),
  halfFront: fronts({ x1: 40, slots: [27], low: [], skirt: 9, handle: false }),
  duoFront: fronts({ x1: 54, slots: [27, 45], low: [36], handle: false }),
  duoRoof: art([rackBack({ x1: 54 })]),
  cartFront: fronts({ x0: 24, x1: 54, slots: [32, 46], low: [39], rx: 6, shaft: 9 }),
  cartRoof: art([rackBack({ x0: 24, x1: 54 })]), cartRoofSnow: art([rackBack({ x0: 24, x1: 54, snow: true })]), cartCloth: art([cloth(1, { x0: 24, x1: 54 })]), cartClothSnow: art([cloth(1, { x0: 24, x1: 54, snow: true })]),
  cloth: art([cloth(1), cloth(0.6), cloth(0.25)]), clothSnow: art([cloth(1, { snow: true }), cloth(0.6, { snow: true }), cloth(0.25, { snow: true })]),
  duoCloth: art([cloth(1, { x1: 54 })]), duoClothSnow: art([cloth(1, { x1: 54, snow: true })]),
  halfCloth: art([cloth(1, { x1: 40 })]), halfClothSnow: art([cloth(1, { x1: 40, snow: true })]),
  ...Object.fromEntries([0, 1].flatMap((w) => [0, 1].flatMap((l) => [0, 1].map((s) => [`street${w}${l}${s}`, art([street({ lit: !!w, lamp: !!l, snow: !!s })])])))),
  ...Object.fromEntries(["leader", "second", "third"].flatMap((r) => COVERS.flatMap((c) => [0, 1].flatMap((gl) => [[`up_${r}_${c}${gl}`, art(ALL(r, c, !!gl))]])
    ).concat(COVERS.map((c) => [`low_${r}_${c}`, art([0, 1, 2, 3, 4].map((s) => playerFeet(r, s, c)))])))),
  ...Object.fromEntries(["leader", "second", "third"].map((r) => [`sticks_${r}`, art(PLAYER_KEYS.map((k) => sticks(r, k)))])),
  ...Object.fromEntries(Object.keys(POSES).filter((r) => !["man", "woman", "youngest", "boy", "girl"].includes(r)).flatMap((r) => COVERS.map((c) => [`p_${r}_${c}`, art(poseSheet(r, c))]))),
  ...Object.fromEntries(["youngest", "boy", "girl"].flatMap((r) => COVERS.flatMap((c) => [0, 1, 2, 3].map((w) => [`c_${r}_${w}${c}`, art(childSheet(r, w, c))])))),
  ...Object.fromEntries(["man", "woman"].flatMap((r) => COVERS.flatMap((c) => [["", 0, false], ["L", -1, false], ["R", 1, false], ["S", -1, true]].map(([k, w, st]) => [`d_${r}_${c}${k}`, art(dancerSheet(r, c, w, st))])))),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const SCENES = [
  // small, dawn, morning, afternoon, dusk, night
  [["rest"], ["tune"], ["wings", "children"], ["children", "kerb"], ["lastpass"], ["rest"]], // Carnival Sunday
  [["rest"], ["tune"], ["parade"], ["parade", "kerb"], ["lastpass"], ["rest"]], // Carnival Monday
];
const sceneOf = (ctx) => SCENES[ctx.dayIndex ? 1 : 0][cell(ctx)];
// The scene of this sequence: "A then B" (Sunday: A once, then B), or in turn (Monday's afternoon).
function planOf(ctx, st = {}) {
  const c = cell(ctx), monday = !!ctx.dayIndex, list = sceneOf(ctx), n = st[`n${c}`] || 0;
  const scene = list.length < 2 ? list[0] : monday ? list[n % 2] : list[n ? 1 : 0];
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  const cover = rain ? "r" : snow ? "s" : "";
  const windy = storm || windOf(ctx) >= 2;
  return {
    scene, cell: c, monday, cover, rain, storm, snow, windy,
    cold: ctx.band === "freezing", fog: f === "fog",
    hot: Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot",
    lamp: f === "fog" || scene === "rest", lit: c === 0 || c === 5 || c === 4,
    night: c === 0 || c === 5,
    feather: monday || c >= 3 || !!st.feather,
    wings: !monday,
    covered: scene === "rest" || (scene === "tune" && !st.tuned),
    glint: ctx.condition === "sunny",
  };
}
// What a card w px wide gets for a scene: "full", "half" (the rack at the card's edge) or none.
function sizeOn(scene, w) {
  if (scene === "wings" || scene === "kerb") return w >= 160 ? "full" : null;
  return w >= 260 ? "full" : w >= 200 ? "half" : null;
}

// ---- on the cards
const S2 = 2; // the art's scale
// A figure: its sheet, the pose by name, on the leg's edge. keys: the sheet's poses.
function figure(X, sheet, name, keys, o = {}) {
  const { C, run, look } = X;
  const a = C.actor(sprites()[sheet], name, { speed: X.speed, cycle: 640, dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, sweat: false }) });
  a.keys = keys;
  a.el.style.opacity = "0";
  if (o.x != null) { C.place(a, o.x, X.y, o.d || 1); pose(X, a, o.pose || "stand"); }
  return a;
}
const pose = (X, a, k, d) => { a.pose = a.el.dataset.pose = k; X.C.pose(a, a.keys.indexOf(k), d || a.d || 1); };
const roleKeys = (r) => Object.keys(POSES[r]);
const person_ = (X, role, o = {}) => figure(X, `p_${role}_${X.P.cover}`, role, roleKeys(role), o);
const dancerFig = (X, role, d = 1, o = {}) => figure(X, `d_${role}_${X.P.cover}${X.P.storm ? (d > 0 ? "S" : "R") : X.P.windy ? (d > 0 ? "L" : "R") : ""}`, role === "man" ? "tall" : "broad", DANCER_KEYS, o);
const childFig = (X, role, wings, o = {}) => figure(X, `c_${role}_${wings}${X.P.cover}`, role, roleKeys(role), o);
const show = (X, a, ms = 500) => X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
const hide = (X, a, ms = 500) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
// Puffs of breath at a mouth while it is freezing.
function breathe(X, a, dy) {
  const at_ = actorAt(a.el);
  if (!at_ || +getComputedStyle(a.el).opacity < 0.6) return;
  rise(X.run, X.run.stage, sprites().breath, at_.x + at_.d * 12, at_.y - dy, { up: 3, ms: 900, dx: at_.d * 7 });
}
function note(X, x, y, o = {}) {
  const S = sprites(), sp = Math.random() < 0.5 ? S.note : S.note2;
  rise(X.run, X.run.stage, sp, x, y, { up: o.up || 24, ms: o.ms || 1400, dx: o.dx });
}
// One loop beside a scene: fn(t) every 100 ms until the scene is over or halted.
function ticking(X, fn) {
  let on = true;
  const t0 = performance.now();
  const run = (async () => { while (on && (await X.C.wait(90))) fn(performance.now() - t0); })().catch((e) => { if (e !== STOP) throw e; });
  return () => { on = false; return run; };
}

// The rack: one actor; its roof, the players' legs, its front and the players over the pans are its own pictures,
// so they roll as one. kind: "rack" (three places), "half" (one), "duo" (two, standing), "cart" (pushed).
const RACK = { name: "rack" };
function rackOf(X, kind, o = {}) {
  const { C, run, P, look } = X, S = sprites();
  const a = C.actor(S.blank, RACK.name, { speed: X.speed, cycle: 640, dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, sweat: false }) });
  a.el.style.opacity = "0";
  const put = (sp, x, y, name, f = 0) => wearFrame(a.el, sp, x * S2, y * S2, name, f);
  const R = {
    a, kind, roofSp: S[{ rack: "roof", half: "halfRoof", duo: "duoRoof", cart: "cartRoof" }[kind]],
    frontSp: S[{ rack: "front", half: "halfFront", duo: "duoFront", cart: "cartFront" }[kind]], p: {}, mode: {}, slot: {},
  };
  R.back = put(R.roofSp, 0, 0, "roof");
  const slots = kind === "duo" ? [27, 45] : SLOTS;
  const roles = o.roles || (kind === "half" ? ["leader"] : kind === "duo" ? ["leader", "second"] : ["leader", "second", "third"]);
  const lows = {};
  roles.forEach((r) => {
    R.slot[r] = slots[["leader", "second", "third"].indexOf(r)];
    lows[r] = put(S[`low_${r}_${P.cover}`], R.slot[r] - CX - 1, RH - 4, `legs-${r}`);
  });
  // the players behind the pans, the pans, then only the sticks over them
  const ups = {};
  R.front = put(R.frontSp, 0, 0, "pans");
  R.join = (r, mode = "still") => {
    if (!lows[r]) { R.slot[r] = slots[["leader", "second", "third"].indexOf(r)]; lows[r] = put(S[`low_${r}_${P.cover}`], R.slot[r] - CX - 1, RH - 4, `legs-${r}`); R.back.after(lows[r]); }
    const sp = S[`up_${r}_${P.cover}${P.cold ? 1 : 0}`];
    const el = put(sp, R.slot[r] - CX - 1, OY, `player-${r}`, PLAYER_KEYS.indexOf("still"));
    R.front.before(el);
    const stick = put(S[`sticks_${r}`], R.slot[r] - CX - 1, OY, `sticks-${r}`, PLAYER_KEYS.indexOf("still"));
    R.p[r] = { el, sp, low: lows[r], stick };
    R.mode[r] = mode;
    if (o.empty) for (const e of [el, stick, lows[r]]) X.C.move(e, [{ opacity: 0 }, { opacity: 1 }], 500);
  };
  roles.forEach((r) => { if (o.empty) lows[r].style.visibility = "hidden"; else R.join(r); });
  if (o.empty) roles.forEach((r) => { lows[r].remove(); delete lows[r]; });
  R.extra = [];
  if (P.snow) R.extra.push(put(S[{ rack: "roofSnow", half: "halfRoofSnow", duo: "halfRoofSnow", cart: "cartRoofSnow" }[kind]], 0, 0, "roofsnow"));
  if (P.rain) { R.dropSp = S[(P.storm && { rack: "stormDrops", half: "halfStormDrops" }[kind]) || { rack: "drops", half: "halfDrops", duo: "duoDrops", cart: "cartDrops" }[kind]]; R.drops = put(R.dropSp, 0, -2, "drops"); }
  R.f = 0; R.x0 = null; R.dist = 0;
  return R;
}
// Set every picture of the rack from one time: wheels from the way it has rolled, sticks from the clock.
function driveRack(X, R, t) {
  const S = sprites(), { P } = X, d = actorAt(R.a.el);
  if (!d) return;
  if (R.x0 != null) R.dist += Math.abs(d.x - R.x0);
  const rolling = R.x0 != null && Math.abs(d.x - R.x0) > 0.5;
  R.x0 = d.x;
  const wheel = Math.floor(R.dist / 4) % 4;
  // in the sun a glint runs over the steel now and then
  setFrame(R.front, R.frontSp, P.glint && t % 1100 < 380 ? 4 + (Math.floor(t / 1100) % 3) : wheel);
  const roofN = R.roofSp.n;
  if (roofN > 1) {
    const left = d.d < 0; // the wind blows one way on the screen, whichever way the rack is turned
    setFrame(R.back, R.roofSp, P.storm ? (left ? 5 : 2) + (Math.floor(t / 250) % 2) : P.windy ? (left ? 4 : 1) : 0);
  }
  if (R.drops) setFrame(R.drops, R.dropSp, Math.floor(t / 180) % 2);
  Object.entries(R.p).forEach(([r, p], i) => {
    let k = R.mode[r];
    if (k === "play") k = `p${(Math.floor(t / 110) + i) % 4}`;
    else if (k === "loud") k = `p${(Math.floor(t / 80) + i * 2) % 4}`;
    else if (k === "soft") k = Math.floor(t / 600) % 2 ? "strike" : "still";
    else if (k === "solo") k = Math.floor(t / 240) % 2 ? "shut0" : "shut1";
    p.el.dataset.k = k;
    setFrame(p.el, p.sp, PLAYER_KEYS.indexOf(k));
    setFrame(p.stick, S[`sticks_${r}`], PLAYER_KEYS.indexOf(k));
    setFrame(p.low, S[`low_${r}_${P.cover}`], rolling ? 1 + (Math.floor(R.dist / 7) + i) % 4 : 0);
  });
}
// Where a rack's part is on the screen now (art x, y in its grid).
function onRack(R, x, y) {
  const d = actorAt(R.a.el);
  return d ? { x: d.x + d.d * (x * S2 + 1 - d.w / 2), y: d.top + y * S2 } : null;
}
function rackNotes(X, R, t, every = 260) {
  if (t - (R.noteAt || 0) < every) return;
  const playing = Object.entries(R.mode).filter(([r, m]) => R.p[r] && ["play", "loud", "soft", "solo"].includes(m));
  if (!playing.length) return;
  R.noteAt = t;
  const [r] = playing[Math.floor(Math.random() * playing.length)];
  const p = onRack(R, R.slot[r] + (Math.random() * 8 - 4), 9);
  if (p) note(X, p.x, p.y);
}
// A walker's steps by how far it has come (poses k1..k4).
function steps(X, a, k = "w", every = 7) {
  const d = actorAt(a.el);
  if (!d) return;
  if (a.px != null && Math.abs(d.x - a.px) > 0.3) {
    a.dist = (a.dist || 0) + Math.abs(d.x - a.px);
    pose(X, a, `${k}${1 + (Math.floor(a.dist / every) % 4)}`, d.d);
  }
  a.px = d.x;
}

// ---- a procession: everybody at one pace, each fading in at the card's end and out at the other
// M: [{ a, at (px behind the front's centre), k (the walk's poses), rack }]. front: where the front stands.
async function moveAll(X, M, from, to, o = {}) {
  const { C, L } = X, speed = X.speed, dir = o.dir || 1;
  const x_ = (m) => X.card.l + (m.lo != null ? m.lo : m.half);
  // entering: the one furthest ahead comes first; each behind follows when its place reaches the card's end
  const first = Math.min(...M.map((m) => x_(m) + m.at));
  const all = M.map(async (m) => {
    const x0 = from - dir * m.at, x1 = to - dir * m.at, lo = x_(m), hi = X.card.r - (m.hi != null ? m.hi : m.half);
    const start = o.enter ? (dir > 0 ? lo : hi) : x0;
    const wait = o.enter ? ((x_(m) + m.at - first) / speed) * 1000 : 0;
    const end = o.exit ? (dir > 0 ? hi : lo) : x1;
    if (o.enter) { C.place(m.a, start, X.y - (m.lift || 0), dir); if (wait > 0 && !(await C.wait(wait))) return false; }
    const len = dir * (end - (o.enter ? start : x0));
    if (len <= 0) { if (o.exit) return hide(X, m.a, 450); if (o.enter) return show(X, m.a); return true; }
    if (o.enter) show(X, m.a, 450);
    m.moving = true;
    if (o.exit) X.run.later(Math.max(0, (len / speed) * 1000 - 500), () => hide(X, m.a, 500));
    const ok = await C.move(m.a.el, [C.at(m.a, o.enter ? start : x0, X.y - (m.lift || 0)), C.at(m.a, end, X.y - (m.lift || 0))], (len / speed) * 1000);
    m.a.x = end; m.moving = false;
    return ok;
  });
  return (await Promise.all(all)).every(Boolean);
}
const member = (a, at_, o = {}) => ({ a, at: at_, half: a.w / 2, ...o });

// ---- the street behind every scene
function streetOn(X, px0) {
  const { run, P, card } = X;
  if (!card || card.width < 150) return null;
  const S = sprites(), sp = S[`street${P.night || P.cell === 4 ? 1 : 0}${P.lamp || lampsLit(X.ctx) ? 1 : 0}${P.snow ? 1 : 0}`];
  const x = Math.round(Math.max(card.l, Math.min(card.r - sp.w, px0)));
  // one street at a time: it stays while the next scene wants it where it is, else it goes before the new one comes
  const key = [`${P.night || P.cell === 4}${P.snow}`, x, P.hot, P.lamp || lampsLit(X.ctx), P.snow, P.night].join();
  const old = run.nhStreet;
  if (old && !old.d.dead && old.key === key && old.card === card.el) return old;
  if (old && !old.d.dead) DECOR.retire(old.d);
  const d = run.decorate({
    id: "nh-street", zone: "top", h: sp.h, inset: 0, sink: 2,
    pick: onCardEl(card.el),
    draw: (box) => {
      const left = x - box.x, lamp = P.lamp || lampsLit(X.ctx);
      let html = frameHtml(sp, 0, left, box.h - sp.h, { attrs: 'data-street' });
      if (lamp) html += steadyGlowHtml(40, left + 6, box.h - sp.h + 2 * 14, { opacity: 0.9 });
      if (P.hot) html += frameHtml(S.bucket, 0, left + 2 * 40, box.h - S.bucket.h + 0, { attrs: "data-bucket" });
      box.el.innerHTML = html;
    },
    grow: (box) => fadeIn(box, 600), leave: fadeOut,
  });
  return (run.nhStreet = { d, x, w: sp.w, key, card: card.el });
}

// ---- the kerb folk
function kerbFolk(X, x) {
  return ["elder", "auntie"].map((r, i) => person_(X, r, { x: x + i * 30, pose: "away" }));
}

// ---- the scenes
// The procession on a wide card: → its members, the front's centre first.
function bandOf(X) {
  const half = X.size === "half";
  const R = rackOf(X, half ? "half" : "rack");
  Object.keys(R.p).forEach((r) => { R.mode[r] = "play"; });
  return R;
}
// The rack's place in a procession: its actor is 76 art wide, the pushed end at 0..16 (where the pusher walks).
function pusherOn(X, R) {
  // the pusher is one of the rack's pictures: hands on the handle, legs from the same way rolled
  const S = sprites(), sp = S[`p_pusher_${X.P.cover}`];
  const x = -4, el = wearFrame(R.a.el, sp, x * S2, (FLOOR + 1) * S2, "pusher", roleKeys("pusher").indexOf("push1"));
  R.pusher = { el, sp };
  return R;
}
function drivePusher(X, R) {
  if (!R.pusher) return;
  const k = X.P.storm ? "hold" : "push";
  setFrame(R.pusher.el, R.pusher.sp, roleKeys("pusher").indexOf(`${k}${1 + (Math.floor(R.dist / 7) % 4)}`));
}
const drive = (X, R, t) => { driveRack(X, R, t); drivePusher(X, R); };
// children and parade: the rack and those with it roll along the card.
async function procession(X, kind) {
  const { C, P, run, card, y } = X, half = X.size === "half";
  const R = bandOf(X);
  if (!half) pusherOn(X, R);
  const [rl, rr] = half ? [26, 86] : [-4, 152]; // px of the rack drawn, from its actor's left edge
  const rw = rr - rl;
  const others = [];
  let kerb = [];
  const M = [];
  const fix = 78 - (rl + rr) / 2; // the actor's centre lies this far right of the drawn part's
  const two = !half && card.width >= 340, three = card.width >= 300;
  let women = null;
  if (kind === "children") {
    const lead = childFig(X, "youngest", P.wings ? 1 : 0);
    lead.el.dataset.n = "lead";
    others.push(member(lead, -(rw / 2 + 22), { k: "low", back: true, half: 24 }));
    if (!half) {
      const boy = childFig(X, "boy", P.wings ? 1 : 0);
      others.push(member(boy, -(rw / 2 + 68), { k: "b", half: 24 }));
      if (three) others.push(member(childFig(X, "girl", P.wings ? 1 : 0), -(rw / 2 + 114), { k: "g", half: 24 }));
      boy.sticks = true;
    }
  } else {
    women = dancerFig(X, "woman");
    if (half) others.push(member(women, -(rw / 2 + 36), { k: "w", half: 48 }));
    else if (two) others.push(member(dancerFig(X, "man"), rw / 2 + 40, { k: "w", half: 44 }), member(women, rw / 2 + 112, { k: "w", half: 48 }));
    else others.push(member(women, rw / 2 + 44, { k: "w", half: 46 }));
  }
  // `at`: how far each centre stands behind the drawn rack's centre; lo, hi: its room to the card's ends
  M.push(member(R.a, -fix, { half: rw / 2, lo: 78 - rl, hi: rr - 78 }), ...others);
  // front: where the rack's drawn centre stops
  const ahead = Math.max(rw / 2, ...others.map((m) => m.half - m.at));
  const behind = Math.max(rw / 2, ...others.map((m) => m.half + m.at));
  const room = kind === "parade" && card.width >= 380 ? 70 : 8;
  const stop = Math.min(card.r - room - ahead, Math.max(card.l + behind, card.l + (card.width - ahead + behind) / 2));
  if (kind === "parade" && card.width >= 380) kerb = kerbFolk(X, card.r - 46);
  kerb.forEach((a) => show(X, a));
  const stopTick = ticking(X, (t) => {
    drive(X, R, t);
    rackNotes(X, R, t, R.loud ? 160 : 300);
    others.forEach((m) => {
      if (m.k === "low") {
        const hi = R.loud;
        pose(X, m.a, `${hi ? "high" : "low"}${1 + (Math.floor(t / 280) % 2)}`, -1);
      } else if (m.moving) steps(X, m.a, m.k, P.storm ? 4 : 8);
      else if (m.a.sticks) pose(X, m.a, `b${1 + (Math.floor(t / 250) % 4)}`);
    });
    if (P.cold && Math.floor(t / 90) % 14 === 0) [...others.map((m) => m.a), ...kerb].forEach((a) => breathe(X, a, a.h < 70 ? 26 : 40));
    if (P.cold && Math.floor(t / 90) % 14 === 7) Object.keys(R.p).forEach((r) => { const p = onRack(R, R.slot[r] + 5, OY + 13); if (p) rise(run, run.stage, sprites().breath, p.x, p.y, { up: 3, ms: 900, dx: 6 }); });
  });
  try {
    // first only the sound: notes come round the card's end; the people at the kerb turn their heads
    for (let i = 0; i < (P.fog ? 8 : kind === "parade" ? 6 : 2); i++) {
      note(X, card.l + 8 + (i % 3) * 8, y - 18 - (i % 2) * 14, { dx: 14 });
      if (i === 2) kerb.forEach((a) => pose(X, a, "turn"));
      await $(C.wait(420));
    }
    X.speed = Math.max(34, Math.min(90, (stop - card.l) / (half ? 6 : 8)));
    if (P.storm) X.speed = Math.max(28, X.speed * 0.8);
    await $(moveAll(X, M, stop, stop, { enter: true }));
    others.forEach((m) => { if (m.k === "w") pose(X, m.a, "stand"); });
    if (kind === "parade") {
      await $(C.wait(1200));
      // the broad woman turns once round herself; the people at the kerb lift their arms
      kerb.forEach((a) => pose(X, a, "cheer"));
      const turn = P.storm ? ["side", "rear", "side", "front"] : ["side", "rear", "side2", "front"];
      for (let n = 0; n < (P.storm ? 3 : 1); n++) for (const k of turn) { pose(X, women, k); await $(C.wait(P.storm ? 420 : 520)); }
      pose(X, women, "stand");
      for (let i = 0; i < 4; i++) { kerb.forEach((a) => pose(X, a, i % 2 ? "cheer" : "cheer2")); await $(C.wait(380)); }
      kerb.forEach((a) => pose(X, a, "turn"));
      // the rack stands; one plays alone, eyes shut, the others only listen; then all come in together
      const solo = half ? "leader" : "third";
      Object.keys(R.p).forEach((r) => { R.mode[r] = r === solo ? "solo" : "still"; });
      run.stage.dataset.nhSolo = solo;
      await $(C.wait(6000));
      delete run.stage.dataset.nhSolo;
      Object.keys(R.p).forEach((r) => { R.mode[r] = "loud"; });
      R.loud = true;
      kerb.forEach((a) => pose(X, a, "cheer"));
      await $(C.wait(2200));
      R.loud = false;
      Object.keys(R.p).forEach((r) => { R.mode[r] = "play"; });
      kerb.forEach((a) => pose(X, a, "turn"));
    } else {
      // she lifts her arms and all play louder; the bandleader follows her
      for (let i = 0; i < 3; i++) {
        await $(C.wait(1900));
        R.loud = true;
        Object.keys(R.p).forEach((r) => { R.mode[r] = "loud"; });
        await $(C.wait(1900));
        R.loud = false;
        Object.keys(R.p).forEach((r) => { R.mode[r] = "play"; });
      }
    }
    if (P.hot && R.p.leader) { R.mode.leader = "wipe"; await $(C.wait(1400)); R.mode.leader = "play"; }
    // the people at the kerb step back and are gone before the band comes through their place
    await Promise.all(kerb.map((a) => { pose(X, a, "away"); return hide(X, a, 700); }));
    // they roll off to the card's end, everybody walking, and are gone there
    await $(moveAll(X, M, stop, card.r + behind, { exit: true }));
    await $(C.wait(900));
    return true;
  } finally { await stopTick(); }
}

// lastpass: the rack rolls slowly home, leftward; the pusher and the bandleader push, the child sleeps on its edge.
async function lastpass(X) {
  const { C, P, run, card } = X, half = X.size === "half", S = sprites();
  const R = rackOf(X, half ? "half" : "rack", { roles: half ? [] : ["second"] });
  if (R.p.second) R.mode.second = "soft";
  const edge = half ? 40 : 74;
  // the two who push walk at the back end, both with their hands on the long shaft
  const shaft = document.createElement("div");
  shaft.dataset.look = "shaft";
  shaft.style.cssText = `position:absolute;left:${-4 * S2}px;top:${27 * S2}px;width:${23 * S2}px;height:${2 * S2}px;background:${NH_PAL.V};box-shadow:0 0 0 1px ${NH_PAL.o}`;
  R.a.el.fl.appendChild(shaft);
  pusherOn(X, R);
  const lsp = S[`p_leader_${P.cover}`], lkeys = roleKeys("leader");
  const leader = wearFrame(R.a.el, lsp, -16 * S2, (FLOOR + 1) * S2, "bandleader", lkeys.indexOf("push1"));
  const kid = childSheetName(P, P.wings ? 3 : 0);
  wearFrame(R.a.el, S[kid], (edge - CX - 4) * S2, 1 * S2, "sleeper", at("youngest", "sleep"));
  const gsp = S[`p_gran_${P.cover}`], gran = wearFrame(R.a.el, gsp, (edge - 1) * S2, (FLOOR + 1) * S2, "gran", at("gran", "k1"));
  if (P.feather) wearFrame(R.a.el, S.feather, (edge - 1 + 8) * S2, (FLOOR + 2) * S2, "feather");
  const left = 30, right = (edge + 20) * S2; // px drawn beyond the grid's left edge, and to its right
  const from = card.r - (77 + left), to = card.l + Math.max(right - 77, 0) - 24;
  X.speed = Math.max(6, Math.min(60, (from - to) / 18));
  const stopTick = ticking(X, (t) => {
    drive(X, R, t);
    rackNotes(X, R, t, 900);
    setFrame(leader, lsp, lkeys.indexOf(`push${1 + (Math.floor(R.dist / 7) % 4)}`));
    setFrame(gran, gsp, at("gran", `k${1 + (Math.floor(R.dist / 7) % 4)}`));
    if (P.cold && Math.floor(t / 90) % 16 === 0) { const d = actorAt(R.a.el); if (d) for (const gx of [-6, 11, edge + 14]) rise(run, run.stage, S.breath, onRack(R, gx, FLOOR + 11).x, onRack(R, gx, FLOOR + 11).y, { up: 3, ms: 900 }); }
  });
  try {
    if (P.fog) for (let i = 0; i < 6; i++) { note(X, card.r - 16 - (i % 3) * 9, X.y - 30); await $(C.wait(450)); }
    C.place(R.a, from, X.y, -1);
    C.pose(R.a, 0, -1); // turned for home: the pushers behind, on the right
    await $(show(X, R.a, 700));
    const dist = Math.max(0, from - to), ms = (dist / X.speed) * 1000 || 10;
    X.run.later(Math.max(0, ms - 1400), () => hide(X, R.a, 1400)); // still rolling as it goes, at the card's end
    await $(C.move(R.a.el, [C.at(R.a, from, X.y), C.at(R.a, to, X.y)], ms));
    R.a.x = to;
    await $(C.wait(700));
    return true;
  } finally { await stopTick(); }
}
const childSheetName = (P, wings) => `c_youngest_${wings}${P.cover}`;

// tune: the cloth comes off, one note, the ear to the pan, the head shaken; she strikes it, he nods.
async function tune(X) {
  const { C, P, run, card } = X, half = X.size === "half", S = sprites(), D = X.D;
  const covered = P.covered;
  diaryMark(D, "tuned");
  const roles = half ? ["leader", "second"] : ["leader", "second", "third"];
  const R = rackOf(X, half ? "duo" : "rack", { roles, empty: true });
  const x = half ? card.l + 77 - 2 : card.l + Math.max(77 + 10, Math.min(card.width * 0.4, card.width - 90));
  C.place(R.a, x, X.y, 1);
  const clothSp = half ? S[P.snow ? "duoClothSnow" : "duoCloth"] : S[P.snow ? "clothSnow" : "cloth"];
  let sheet = covered ? wearFrame(R.a.el, clothSp, 0, 0, "cloth") : null;
  await $(show(X, R.a, 600));
  const stopTick = ticking(X, (t) => {
    drive(X, R, t);
    rackNotes(X, R, t, 700);
    if (P.cold && Math.floor(t / 90) % 15 === 0) Object.keys(R.p).forEach((r) => { const p = onRack(R, R.slot[r] + 5, OY + 13); if (p) rise(run, run.stage, S.breath, p.x, p.y, { up: 3, ms: 900, dx: 6 }); });
  });
  const hold = (r, k, ms) => { R.mode[r] = k; return $(C.wait(ms)); };
  try {
    // the others walk round behind the rack to their places
    if (covered) {
      // the bandleader takes the cloth by its end and pulls it off, folds it and sets it down
      const left = x - 77, a = person_(X, "leader", { x: Math.max(card.l + 14, left + 14), pose: "stand" });
      await $(show(X, a, 600));
      await $(C.wait(700));
      pose(X, a, "grab");
      await $(C.wait(700));
      pose(X, a, "haul");
      if (!half) { setFrame(sheet, clothSp, 1); await $(C.wait(700)); setFrame(sheet, clothSp, 2); await $(C.wait(700)); }
      else await $(C.wait(900));
      sheet.remove(); sheet = null;
      const heap = wearFrame(a.el, S.heap, 13 * S2, 17 * S2, "heap");
      pose(X, a, "bundle");
      await $(C.wait(900));
      pose(X, a, "bendB");
      heap.style.top = `${24 * S2}px`; heap.style.left = `${17 * S2}px`;
      await $(C.wait(700));
      const hx = a.x + 17;
      const down = figure(X, "heap", "heap", [], {});
      C.place(down, hx + 3, X.y, 1);
      down.el.style.opacity = "1";
      heap.remove();
      pose(X, a, "stand");
      a.el.parentNode.insertBefore(a.el, R.a.el); // he goes round behind the rack to his pan
      await $(C.wait(300));
      const to = x - 77 + R.slot.leader * S2 + 1;
      const walk = C.move(a.el, [C.at(a, a.x, X.y), C.at(a, to, X.y)], Math.abs(to - a.x) * 22);
      for (let i = 0; i < 8; i++) { pose(X, a, `w${1 + (i % 4)}`); await $(C.wait((Math.abs(to - a.x) * 22) / 8)); }
      await $(walk);
      R.join("leader"); await $(hide(X, a, 350)); a.el.remove();
    } else R.join("leader");
    for (const r of roles.slice(1)) R.join(r);
    await $(C.wait(1400));
    // one note
    await hold("leader", "up", 600);
    R.mode.leader = "strike"; { const p = onRack(R, R.slot.leader + 6, 8); if (p) note(X, p.x, p.y, { up: 30, ms: 1600 }); }
    await $(C.wait(600));
    await hold("leader", "ear", 1800);
    await hold("leader", "up", 500);
    R.mode.leader = "strike"; { const p = onRack(R, R.slot.leader + 6, 8); if (p) note(X, p.x, p.y, { up: 30, ms: 1600 }); }
    await $(C.wait(600));
    await hold("leader", "ear", 1500);
    for (let i = 0; i < 3; i++) { await hold("leader", "shakeL", 350); await hold("leader", "shakeR", 350); }
    R.mode.leader = "still";
    // she leans over and strikes the same note once; he nods
    await hold("second", "reachUp", 900);
    R.mode.second = "reachBack"; { const p = onRack(R, R.slot.leader + 6, 8); if (p) note(X, p.x, p.y, { up: 34, ms: 1800 }); }
    await $(C.wait(900));
    await hold("second", "still", 500);
    for (let i = 0; i < 2; i++) { await hold("leader", "nodDown", 450); await hold("leader", "nodUp", 350); }
    R.mode.leader = "still";
    // she smiles: at the third player, not at him; on a narrow card at him, and he smiles back
    R.mode.second = half ? "stillBack" : "smile";
    if (half) R.mode.leader = "smile";
    await $(C.wait(2600));
    R.mode.second = "play"; R.mode.leader = "play"; if (R.p.third) R.mode.third = "play";
    await $(C.wait(2200));
    if (P.hot) await hold("leader", "wipe", 1400);
    await Promise.all([hide(X, R.a, 900), ...[...run.stage.querySelectorAll('[data-sf-actor="heap"]')].map((el) => C.move(el, [{ opacity: 1 }, { opacity: 0 }], 900))]);
    await $(C.wait(500));
    return true;
  } finally { await stopTick(); }
}

// wings: the grandmother fastens the blue wings on the youngest, turns her round; a feather sticks out: she puts it in her hair.
async function wings(X, street_) {
  const { C, P, run, card, D } = X, S = sprites();
  const door = street_ ? street_.x + 2 * 36 : card.l + card.width / 2;
  const kx = Math.min(card.r - 30, Math.max(card.l + 68, door + 12)), gx = kx - 32;
  let kid = childFig(X, "youngest", 0, { x: kx, pose: "back" });
  const gran = person_(X, "gran", { x: gx, pose: "holdOut" });
  // the wings are in her hands as she brings them
  const inhand = wearFrame(gran.el, S.carriedWings, 8 * S2, 9 * S2, "wings-held");
  await Promise.all([show(X, kid, 700), show(X, gran, 700)]);
  const stopTick = ticking(X, (t) => { if (P.cold && Math.floor(t / 90) % 16 === 0) { breathe(X, gran, 40); breathe(X, kid, 26); } });
  try {
    await $(C.wait(1200));
    pose(X, gran, "wings");
    await $(C.move(gran.el, [C.at(gran, gx, X.y), C.at(gran, gx + 2, X.y)], 600));
    await $(C.wait(700));
    // on the child's back
    const on = childFig(X, "youngest", 2, { x: kx, pose: "back" });
    kid.el.parentNode.insertBefore(on.el, kid.el.nextSibling);
    show(X, on, 500);
    inhand.remove();
    await $(C.wait(600));
    kid.el.remove(); kid = on;
    await $(C.wait(1800));
    // turns her round
    pose(X, gran, "turn");
    await $(C.wait(500));
    pose(X, kid, "stand", -1);
    await $(C.wait(1800));
    // one feather sticks out: she pulls it out
    pose(X, gran, "reach");
    await $(C.wait(1400));
    const fixed = childFig(X, "youngest", 1, { x: kx, pose: "stand", d: -1 });
    C.place(fixed, kx, X.y, -1);
    const f = wearFrame(gran.el, S.feather, 18 * S2, 8 * S2, "feather-held");
    fixed.el.style.opacity = "1";
    kid.el.remove(); kid = fixed;
    pose(X, gran, "holdOut");
    f.style.left = `${17 * S2}px`; f.style.top = `${9 * S2}px`;
    await $(C.wait(900));
    // looks where to put it
    for (const k of ["lookB", "lookF", "lookB", "holdOut"]) { pose(X, gran, k); await $(C.wait(700)); }
    pose(X, gran, "toHair");
    f.style.left = `${15 * S2}px`; f.style.top = `0px`;
    await $(C.wait(1000));
    f.dataset.look = "feather";
    f.style.left = `${8 * S2}px`; f.style.top = `${1 * S2}px`;
    diaryMark(D, "feather");
    pose(X, gran, "stand");
    await $(C.wait(1200));
    pose(X, kid, "high1", -1);
    for (let i = 0; i < 6; i++) { pose(X, kid, i % 2 ? "high2" : "high1"); await $(C.wait(380)); }
    pose(X, kid, "stand");
    await $(C.wait(2500));
    await Promise.all([hide(X, gran, 800), hide(X, kid, 800)]);
    await $(C.wait(500));
    return true;
  } finally { await stopTick(); }
}

const kerbAt = (card) => Math.max(card.l + 30, Math.min(card.r - 110, card.l + card.width * 0.6));
// kerb: the grandmother on a kitchen chair, only her shoulders; the tall masquerader bows; she dances eight steps.
async function kerb(X) {
  const { C, P, run, card } = X, S = sprites();
  const gx = kerbAt(card);
  const chair = figure(X, "chair", "chair", [], {});
  C.place(chair, gx - 8, X.y, 1);
  const gran = person_(X, "gran", { x: gx, pose: "sit", d: 1 });
  let fan = null;
  if (P.hot) fan = wearFrame(gran.el, S.paper, 17 * S2, 13 * S2, "paper-fan");
  if (P.feather) wearFrame(gran.el, S.feather, 8 * S2, 5 * S2, "feather");
  const feather = gran.el.querySelector('[data-look="feather"]');
  const lift = (up) => { if (feather) feather.style.top = `${(up ? 1 : 5) * S2}px`; };
  await Promise.all([show(X, chair, 700), show(X, gran, 700)]);
  let mode = "sit";
  const stopTick = ticking(X, (t) => {
    if (mode === "sit") {
      if (fan) { const b = Math.floor(t / 260) % 2; pose(X, gran, b ? "fan1" : "fan0"); setFrame(fan, S.paper, b); fan.style.top = `${(b ? 17 : 13) * S2}px`; }
      else pose(X, gran, ["shL", "sit", "shR", "sit"][Math.floor(t / 330) % 4]);
    }
    if (Math.floor(t / 90) % 10 === 0) note(X, card.l + 10 + Math.random() * 12, X.y - 20 - Math.random() * 20, { dx: 16 });
    if (P.cold && Math.floor(t / 90) % 16 === 0) { breathe(X, gran, 34); if (man) breathe(X, man, 40); }
  });
  let man = null;
  try {
    await $(C.wait(2600));
    const side = card.r - gx >= 70 ? 1 : -1;
    man = dancerFig(X, "man", -1);
    const from = card.r - 34, to = Math.min(from, gx + 76);
    C.place(man, from, X.y, -1);
    show(X, man, 500);
    const ms = Math.max(1500, ((from - to) / 30) * 1000);
    const walk = C.move(man.el, [C.at(man, from, X.y), C.at(man, to, X.y)], ms);
    for (let t = 0; t < ms; t += 200) { pose(X, man, `w${1 + (Math.floor(t / 200) % 4)}`, -1); await $(C.wait(200)); }
    await $(walk);
    man.x = to;
    pose(X, man, "stand", -1);
    await $(C.wait(700));
    pose(X, man, "bow1"); await $(C.wait(450));
    pose(X, man, "bow2"); await $(C.wait(1800));
    pose(X, man, "bow1"); await $(C.wait(450));
    pose(X, man, "stand"); await $(C.wait(400));
    // she gets up; eight steps, small and exact; and sits down again
    mode = "dance";
    if (fan) fan.remove();
    pose(X, gran, "stand"); lift(true);
    await $(C.wait(600));
    for (let i = 0; i < 8; i++) {
      pose(X, gran, `d${1 + (i % 4)}`);
      await $(C.move(gran.el, [C.at(gran, gran.x, X.y), C.at(gran, gx + [3, 6, 3, 0][i % 4] + 2, X.y)], 200));
      gran.x = gx + [3, 6, 3, 0][i % 4] + 2;
      await $(C.wait(260));
    }
    pose(X, gran, "stand");
    await $(C.move(gran.el, [C.at(gran, gran.x, X.y), C.at(gran, gx, X.y)], 300));
    gran.x = gx;
    await $(C.wait(300));
    lift(false);
    if (P.hot) fan = wearFrame(gran.el, S.paper, 17 * S2, 13 * S2, "paper-fan");
    mode = "sit";
    await $(C.wait(600));
    // he goes on his way
    const back = C.move(man.el, [C.at(man, to, X.y), C.at(man, from, X.y)], ms);
    X.run.later(Math.max(0, ms - 600), () => hide(X, man, 600));
    for (let t = 0; t < ms; t += 200) { pose(X, man, `w${1 + (Math.floor(t / 200) % 4)}`, 1); await $(C.wait(200)); }
    await $(back);
    await $(C.wait(1500));
    await Promise.all([hide(X, gran, 800), hide(X, chair, 800)]);
    await $(C.wait(500));
    return true;
  } finally { await stopTick(); }
}

// rest: the rack under its cloth; the third player on the steps taps his knee; a passer-by taps the answer.
async function rest(X, street_) {
  const { C, P, run, card } = X, half = X.size === "half", S = sprites();
  const R = rackOf(X, half ? "half" : "rack", { roles: [] });
  const x = card.l + 77 - (half ? 30 : 32);
  C.place(R.a, x, X.y, 1);
  wearFrame(R.a.el, half ? S[P.snow ? "halfClothSnow" : "halfCloth"] : S[P.snow ? "clothSnow" : "cloth"], 0, 0, "cloth");
  const sx = street_ ? street_.x : card.r - 160;
  const sit = Math.max(x - 77 + (half ? 82 : 150) + 16, sx + 70);
  const third = person_(X, "third", { x: Math.min(card.r - 66, sit), pose: "sit", d: 1 });
  const rail = Math.min(card.r - 16, sx + 152);
  await Promise.all([show(X, R.a, 700), show(X, third, 700)]);
  let tapping = true;
  const stopTick = ticking(X, (t) => {
    if (tapping) pose(X, third, Math.floor(t / 320) % 2 && t % 3000 < 1900 ? "tap" : "sit");
    if (P.cold && Math.floor(t / 90) % 16 === 0) breathe(X, third, 34);
  });
  try {
    await $(C.wait(3000));
    const who = person_(X, "passer", { x: card.r - 14, pose: "stand", d: -1 });
    show(X, who, 500);
    const to = Math.max(Math.min(rail, card.r - 14), third.x + 34);
    const go = C.move(who.el, [C.at(who, who.x, X.y), C.at(who, to, X.y)], 1800);
    for (let i = 0; i < 9; i++) { pose(X, who, `w${1 + (i % 4)}`, -1); await $(C.wait(200)); }
    await $(go);
    who.x = to;
    tapping = false;
    pose(X, third, "sit");
    for (let i = 0; i < 6; i++) { pose(X, who, i % 2 ? "tap1" : "tap0", -1); if (i % 2) note(X, to - 20, X.y - 26, { up: 16 }); await $(C.wait(380)); }
    pose(X, who, "stand", -1);
    pose(X, third, "smile");
    await $(C.wait(2400));
    const back = C.move(who.el, [C.at(who, to, X.y), C.at(who, card.r - 14, X.y)], 1500);
    X.run.later(900, () => hide(X, who, 600));
    for (let i = 0; i < 7; i++) { pose(X, who, `w${1 + (i % 4)}`, 1); await $(C.wait(200)); }
    await $(back);
    tapping = true;
    await $(C.wait(1800));
    await Promise.all([hide(X, R.a, 800), hide(X, third, 800)]);
    await $(C.wait(500));
    return true;
  } finally { await stopTick(); }
}

// No card for it: a small rack pushed along the bottom of the screen, the youngest in front.
async function bottom(X) {
  const { C, P, run } = X, S = sprites(), y = X.y, w = innerWidth, night = P.night;
  const R = rackOf(X, "cart", { roles: [] });
  const put = (role, x) => ({ el: wearFrame(R.a.el, S[`p_${role}_${P.cover}`], x * S2, (FLOOR + 1) * S2, `push-${role}`, at(role, "push1")), sp: S[`p_${role}_${P.cover}`], role });
  const pushers = night ? [put("second", 2)] : [put("leader", -5), put("second", 3)];
  if (night) wearFrame(R.a.el, S[P.snow ? "cartClothSnow" : "cartCloth"], 0, 0, "cloth");
  let kid = null;
  if (!night) kid = childFig(X, "youngest", P.wings ? 1 : 0);
  const speed = (X.speed = Math.max(30, (w + 180) / 18));
  const x0 = -40, x1 = w + 150;
  const stopTick = ticking(X, (t) => {
    driveRack(X, R, t);
    pushers.forEach((p, i) => setFrame(p.el, p.sp, at(p.role, `push${1 + ((Math.floor(R.dist / 7) + i) % 4)}`)));
    if (kid) steps(X, kid, "w", 7);
    if (!night && Math.floor(t / 90) % 5 === 0) { const p = onRack(R, 40, 8); if (p && p.x > 0 && p.x < w) note(X, p.x, p.y); }
    if (P.cold && Math.floor(t / 90) % 16 === 0) { if (kid) breathe(X, kid, 26); for (const q of pushers) { const p = onRack(R, q.role === "leader" ? 6 : 16, FLOOR + 12); if (p) rise(run, run.stage, S.breath, p.x, p.y, { up: 3, ms: 900 }); } }
  });
  try {
    const go = (a, dx) => { C.place(a, x0 + dx, y, 1); a.el.style.opacity = "1"; return C.move(a.el, [C.at(a, x0 + dx, y), C.at(a, x1 + dx, y)], ((x1 - x0) / speed) * 1000); };
    const all = [go(R.a, -40)];
    if (kid) all.push(go(kid, 34));
    await $(Promise.all(all).then((r) => r.every(Boolean)));
    return true;
  } finally { await stopTick(); }
}

const FULL = { wings: 160, kerb: 160, tune: 260, rest: 260, children: 260, parade: 260, lastpass: 260 };
function cardFor(run, scene) {
  const fan = scene === "parade" || scene === "kerb", room = fan ? 96 : scene === "wings" ? 72 : 88, spot = { w: 160, up: 92 };
  const all = DECOR.forPass(run.owner).filter((c) => c.room >= room && c.top < innerHeight * 0.92);
  for (const w of [FULL[scene], scene === "wings" || scene === "kerb" ? FULL[scene] : 200]) {
    const fit = byTop(all, (c) => c.width >= w);
    if (!fit.length) continue;
    const kept = run.nh && fit.find((c) => c.el === run.nh.el);
    if (kept) return kept;
    const low = blankFirst(fit, spot);
    const card = low.find((c) => c.room >= 130) || low[0];
    run.nh = { el: card.el };
    return card;
  }
  return null;
}

async function carnival(run, ctx) {
  const D = diaryOf(run, "nhDate", {});
  const P = planOf(ctx, D.st);
  if (!(await run.settle(800))) return;
  const card = cardFor(run, P.scene);
  const size = card ? sizeOn(P.scene, card.width) : null;
  diaryMark(D, `n${P.cell}`, (D.st[`n${P.cell}`] || 0) + 1);
  const L = card ? cardLeg(card, 1, 14) : edgeLeg(1, 40);
  run.stage.dataset.nhScene = P.scene;
  return castPass(run, { legs: card ? [L] : null, speed: 45, cycle: 640 }, async (C) => {
    const X = { run, ctx, P, D, C, L, card, size, y: L.y, speed: 45, look: LOOKS.of(ctx) };
    let street_ = null;
    if (card && size) {
      // the street has one place on its card all day: left of where the grandmother sits
      street_ = streetOn(X, Math.max(card.l + 40, kerbAt(card) - sprites().street000.w - 10));
    }
    if (!card || !size) await bottom(X);
    else if (P.scene === "parade" || P.scene === "children") await procession(X, P.scene);
    else if (P.scene === "lastpass") await lastpass(X);
    else if (P.scene === "tune") await tune(X);
    else if (P.scene === "wings") await wings(X, street_);
    else if (P.scene === "kerb") await kerb(X);
    else await rest(X, street_);
    return true;
  });
}

defineSeason({
  id: "notting-hill-carnival-gb",
  name: "Notting Hill Carnival",
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.weekdayOnOrAfter(8, 24, 0, 2),
  region: "London",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: carnival,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the rack of steel pans", select: '[data-sf-actor="rack"]' },
    decor: { name: "the street of tall houses", id: "nh-street", min: 1 },
  },
  internals: { ART, NH_PAL, WHO, POSES, PLAYER, PLAYER_KEYS, DANCER_KEYS, SCENES: [...new Set(SCENES.flatMap((day) => Object.values(day).flat()))], sceneOf, planOf, sizeOn, sprites },
});
