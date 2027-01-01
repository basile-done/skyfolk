// materice-rs: the three Sundays before Orthodox Christmas in Serbia: feet tied with one long red scarf, and bought free
//
// Detinjci (which 3) the parents tie the children, Materice (which 2) the
// children tie their mother, Oci (which 1) the father. A room on one card (a
// window, a bench, an armchair, a small table, a lamp; on a narrow card the
// chair, the lamp and the table), and a family of pixel figures who tie, pay
// and are freed. Only feet are tied, loosely, with a bow. No umbrella: whoever
// comes from outside wears a hood. Everything outside the morning, the room,
// the cat, the clothes and the red of the scarf are the show's own.

// ---- art
const MT_PAL = {
  ...PAL,
  S: "#f0c29a", s: "#c98f6b", m: "#8e3b34", e: "#2b2233", h: "#e2766a", // skin, its shade, mouth, eyes, a cold nose
  R: "#d8232a", r: "#8f1219", // the scarf and nothing else
  W: "#f7f5ee", w: "#cfcabd", F: "#8a5a36", f: "#5d3a22", // white cloth, wood
  C: "#e0a23c", c: "#a86f1e", Y: "#f2d24e", y: "#c9a22c", // cakes, lamp
  P: "#ddcb9c", p: "#96845a", q: "#8a7a55", J: "#c9975a", j: "#8a6233", B: "#3f6fb5", b: "#2b4d82", // string and bags, blue paper
  G: "#9aa3ad", g: "#646c77", L: "#8fd6f2", // the mittens: a paler blue than their paper
   O: "#e8862c", o: "#b4611a", N: "#2a2a30", x: "#4b3d35", // grey, ginger, boot, the shadow under a cloth
};

// ---- the people: a grid 26 × 25, facing right; hands are returned with the picture
const GW = 26, GH = 28;
// poses: legs, the two hands (from their shoulder: [outwards, down]), the head
const down = [0, 6], front = [-2, 4];
const POSE = {
  w0: { legs: "w0" }, w1: { legs: "w1", l: [1, 6], r: [-1, 6] }, w2: { legs: "w2" }, w3: { legs: "w3", l: [-1, 6], r: [1, 6] },
  stand: {},
  hold: { l: [-3, 4], r: [-3, 4] }, reach: { r: [5, 2] }, low: { r: [4, 7], l: [-1, 6], lean: 1, mouth: "smile", eyes: "down" },
  up: { r: [4, -5] }, scold: { r: [3, -8], finger: 1, l: [2, 4], mouth: "o", brow: 1 },
  laugh: { l: [-2, 4], r: [-2, 4], mouth: "big", hy: -1, eyes: "shut" },
  cough: { r: [-4, -3], mouth: "o", hx: 1, lean: 1 }, mouth: { r: [-3, -3], mouth: "big", eyes: "shut" },
  both: { l: [-4, -3], r: [-4, -3], eyes: "shut" }, lips: { r: [-3, -1], finger: 1, mouth: "o" },
  wide: { l: [6, -1], r: [6, -1], mouth: "big" }, ceil: { eyes: "up", mouth: "o", hy: -2, hx: -2, l: [-2, 3], r: [1, 6] },
  one: { legs: "one", l: [5, 0], r: [5, -1], mouth: "o" }, wave: { r: [4, -6] }, beckon: { r: [6, -3], l: [0, 6], hx: -1, eyes: "back" },
  fold: { l: [-4, 2], r: [-4, 2], mouth: "smile", hy: -1, eyes: "shut" }, rub: { l: [-3, 2], r: [-2, 3] },
  back: { l: [-3, 5], r: [-3, 5], eyes: "back" }, waist: { r: [6, 2], l: [-4, 3], lean: -2, mouth: "o" },
  sit: { legs: "sit" }, sitUp: { legs: "sit", l: [6, -6], r: [6, -6], mouth: "big" },
  sitHold: { legs: "sit", l: [-3, 4], r: [-3, 4] }, sitReach: { legs: "sit", r: [5, 3] },
  sitLow: { legs: "sit", r: [5, 6], lean: 1, eyes: "down" },
  sitDown: { legs: "sit", eyes: "down", hy: 1, mouth: "o" }, sitCeil: { legs: "sit", eyes: "up", hy: -2, hx: -2, mouth: "o" },
  sitBack: { legs: "sit", eyes: "back", hx: -2 }, sitTurn: { legs: "sit", eyes: "far", hx: 2 },
  sleep: { legs: "sit", eyes: "shut", hy: 3, hx: 1, mouth: "o", l: [-2, 5], r: [-2, 5] },
  sleepArm: { legs: "sit", eyes: "shut", hy: 3, hx: -1, mouth: "o", l: [6, 4], r: [-2, 5] },
  lean: { legs: "sit", eyes: "shut", hy: 1, hx: -3, l: [-2, 5], r: [-2, 5] },
  sitYawn: { legs: "sit", l: [6, -7], r: [6, -7], eyes: "shut", mouth: "big", hy: -1 },
  sitMouth: { legs: "sit", r: [-3, -3], l: [-3, 4], mouth: "big", eyes: "shut" },
  sitLips: { legs: "sit", r: [-3, -1], finger: 1, mouth: "o" }, sitPoint: { legs: "sit", r: [6, 0] },
  sitBoth: { legs: "sit", l: [-4, -3], r: [-4, -3], eyes: "shut", clap: true },
  sitKnees: { legs: "sit", l: [-1, 7], r: [-1, 7] },
  sitScold: { legs: "sit", r: [3, -8], finger: 1, l: [2, 4], mouth: "o", brow: 1 },
  sitLaugh: { legs: "sit", l: [-3, 5], r: [-3, 5], mouth: "big", eyes: "shut", hy: -2, hx: -1 },
  sitChin: { legs: "sit", r: [-4, -1], l: [-4, 5], mouth: "flat", hx: 1, hy: 1 },
  sitLift: { legs: "lift", l: [3, 3], r: [3, 3], mouth: "big" }, sitFree: { legs: "free", l: [4, 2], r: [4, 2], mouth: "big" },
  sitTied: { legs: "left" }, sitTiedUp: { legs: "left", l: [6, -6], r: [6, -6], mouth: "big" },
  sitTiedScold: { legs: "left", r: [3, -8], finger: 1, l: [2, 4], mouth: "o", brow: 1 },
  sitTiedLaugh: { legs: "left", l: [-3, 5], r: [-3, 5], mouth: "big", eyes: "shut", hy: -2, hx: -1 },
  sitTiedChin: { legs: "left", r: [-4, -1], l: [-4, 5], mouth: "flat", hx: 1, hy: 1 },
  sleepTied: { legs: "left", eyes: "shut", hy: 3, hx: 1, mouth: "o", l: [-2, 5], r: [-2, 5] },
  sitTiedYawn: { legs: "left", l: [6, -7], r: [6, -7], eyes: "shut", mouth: "big", hy: -1 },
  sitTiedDown: { legs: "left", eyes: "down", hy: 1, mouth: "o" }, sitTiedReach: { legs: "left", r: [6, -1], eyes: "far", hx: 2 },
  half: { legs: "half", l: [5, 2], r: [5, 2], mouth: "o" },
  sideSit: { legs: "side", l: [-3, 4], r: [5, 0] }, sideSpoon: { legs: "side", r: [5, -10], mouth: "o", eyes: "far" },
  sideLift: { legs: "side", r: [7, 3], l: [-3, 4], lean: 2, eyes: "down", mouth: "big" },
  sideLow: { legs: "side", r: [6, 6], l: [-3, 4], lean: 2, eyes: "down" },
  sideLaugh: { legs: "side", r: [-2, 4], l: [-3, 4], mouth: "big", eyes: "shut", hy: -2 },
  sideFree: { legs: "free", r: [3, 3], mouth: "big" },
  kneel: { legs: "kneel" }, kneelTie: { legs: "kneel", r: [5, 5], l: [-5, 5], eyes: "down", lean: 1 },
  kneelTie2: { legs: "kneel", r: [6, 4], l: [-4, 6], eyes: "down", lean: 2 },
  kneelPull: { legs: "kneel", r: [2, 4], l: [-6, 4], lean: -3, mouth: "o" },
  kneelOut: { legs: "kneel", r: [5, 2], l: [-1, 5] }, kneelMouth: { legs: "kneel", r: [-3, -3], mouth: "big", eyes: "shut" },
  kneelHug: { legs: "kneel", r: [6, -1], l: [3, 2], mouth: "big" },
  // the scarf's two ends held out: by the one in front behind (l), by the one behind in front (r)
  backHold: { l: [4, 3] }, frontHold: { r: [4, 3] },
  lw0: { legs: "w0", l: [4, 3] }, lw1: { legs: "w1", l: [4, 3] }, lw2: { legs: "w2", l: [4, 3] }, lw3: { legs: "w3", l: [4, 3] },
  rw0: { legs: "w0", r: [4, 3] }, rw1: { legs: "w1", r: [4, 3] }, rw2: { legs: "w2", r: [4, 3] }, rw3: { legs: "w3", r: [4, 3] },
  offer: { r: [6, -1], mouth: "smile" }, beckonBack: { l: [5, -6], hx: -1, eyes: "back", mouth: "o" },
  brush: { l: [0, -2], eyes: "back", mouth: "o" }, brush2: { l: [3, 1], eyes: "back", mouth: "o" },
  smooth: { l: [2, -9], eyes: "shut" }, smooth2: { l: [0, -10], eyes: "shut" }, sitHood: { legs: "sit", l: [2, -8], r: [-3, 4] },
  waveL: { l: [4, -7] }, lead: { l: [3, 5] }, led: { r: [5, 0] }, upL: { l: [4, -5], mouth: "big" },
  hugNeck: { legs: "sit", r: [8, 0], l: [-9, 1], mouth: "big", eyes: "shut" }, arm: { r: [8, 0], mouth: "big" },
  ladleUp: { r: [6, -5], eyes: "down" }, ladleDown: { r: [8, -2], eyes: "down", lean: 1 },
  brace: { legs: "brace", r: [4, 2], l: [-4, 3], lean: -2, mouth: "o" },
};
const F = {};
Object.keys(POSE).forEach((k, i) => { F[k] = i; });

// c: { head, tor, leg, skirt, hair, J, A, T, O, o, H, glasses, tache, stripes, checks, long (gown), coat, hood, snow, hot, nose, shawl, boots, wind }
function body(c, p) {
  const g = grid(GW, GH), [P, H, V] = pen(g);
  const legs = p.legs || "stand", seated = ["sit", "lift", "free", "left", "side"].includes(legs);
  const lean = p.lean || 0, cx = 12;
  const hip = legs === "kneel" ? GH - 4 : seated ? GH - 8 : legs === "half" ? GH - 7 : GH - 1 - c.leg;
  const top = hip - c.tor;
  const boot = c.boots ? "N" : c.hot ? "S" : null, sockL = c.bare ? "S" : boot || c.O, sockR = boot || c.o || c.O;
  const limb = (x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0 + 1, y0, x1 + 1, y1, ch); };
  const skin = c.hot ? "S" : c.T;
  // legs: thighs or skirt, shins, socks
  const leg = (from, fy, to, sock, ty, up = c.boots ? 3 : 1) => { // a sitting one's socks reach higher, above the wound scarf
    const long = c.long, mid = long ? fy - 1 : c.skirt ? Math.min(fy - 2, from[1] + Math.max(2, Math.ceil((fy - from[1]) / 2))) : fy - 2;
    limb(from[0], from[1], to, fy, c.skirt && !long ? "S" : c.T);
    if (!c.skirt && c.hot) limb(to, fy - 1, to, fy, "S");
    limb(to, Math.max(from[1], fy - up), to, fy, sock);
    H(to, to + 2, ty == null ? fy + 1 : ty, sock);
    return mid;
  };
  const skirt = (y0, y1, w0) => { for (let y = y0; y <= y1; y++) { const d = Math.min(2, Math.floor((y - y0) / 2)); H(cx - w0 - d, cx + 1 + w0 + d, y, c.T); } };
  const F_ = GH - 1;
  if (legs === "kneel") {
    for (let y = hip; y <= F_; y++) H(cx - 5, cx + 5, y, c.long || c.skirt ? c.T : c.T);
    H(cx - 7, cx - 5, F_, sockL);
    H(cx + 4, cx + 6, F_, c.T);
  } else if (seated) {
    for (let y = hip; y <= hip + 1; y++) H(cx - 4, cx + 5, y, c.T);
    const fy = legs === "lift" || legs === "free" ? F_ - 3 : F_ - 1;
    if (legs === "side") {
      for (let y = hip; y <= hip + 1; y++) H(cx - 3, cx + 8, y, c.T);
      leg([cx + 6, hip + 1], F_ - 1, cx + 7, sockL, null, 4);
      leg([cx + 8, hip + 1], F_ - 1, cx + 10, sockR, null, 4);
    } else {
      const off = legs === "left" ? -5 : legs === "free" ? 4 : 0;
      leg([cx - 2, hip + 2], fy, cx - 2 + off, sockL, null, 4);
      leg([cx + 2, hip + 2], fy, cx + (legs === "free" ? 6 : legs === "left" ? -2 : 2), sockR, null, 4);
    }
    if (c.long) for (let y = hip; y <= (legs === "side" ? hip + 1 : F_ - 3); y++) H(cx - 3, cx + 4, y, c.T);
  } else if (legs === "brace") {
    // one foot on the floor, the other against the chair
    leg([cx - 1, hip], F_ - 1, cx - 3, sockL);
    limb(cx + 2, hip, cx + 9, hip + 2, c.T); H(cx + 9, cx + 11, hip + 1, sockR); H(cx + 10, cx + 11, hip + 2, sockR);
  } else {
    const [a, b, ay, by] = { stand: [cx - 2, cx + 2], w0: [cx - 4, cx + 4], w1: [cx - 1, cx + 1], w2: [cx + 1, cx - 1, 0, 1], w3: [cx - 3, cx + 3], one: [cx - 2, cx + 7, 0, 3], half: [cx - 3, cx + 3] }[legs];
    leg([cx - 1, hip], F_ - 1 - (ay || 0), a, sockL);
    leg([cx + 2, hip], F_ - 1 - (by || 0), b, sockR);
    if (c.skirt) skirt(hip - 1, hip + Math.max(1, c.leg - 4), 3);
    if (c.long) skirt(hip - 1, F_ - 2, 3);
    if (c.coat) skirt(hip - 1, F_ - 3, 3);
  }
  // torso
  for (let y = top; y < hip; y++) {
    const x = Math.round(lean * (hip - y) / c.tor);
    H(cx - 3 + x, cx + 4 + x, y, c.J);
    if (c.stripes && (y - top) % 2 === 1) H(cx - 3 + x, cx + 4 + x, y, "W");
    if (c.checks) for (let i = cx - 3; i <= cx + 4; i++) if ((i + (y >> 1) * 2) % 4 < 2 && (y - top) % 2) P(i + x, y, c.checks);
    if (c.coat && y > top) P(cx + 1 + x, y, "o");
  }
  const tx = lean;
  if (c.shawl) { H(cx - 4 + tx, cx + 5 + tx, top, "G"); H(cx - 4 + tx, cx + 5 + tx, top + 1, "G"); H(cx - 2 + tx, cx + 3 + tx, top + 2, "g"); }
  // head, 8 wide
  const hs = c.head, hx = cx - 3 + lean + (p.hx || 0), hy = top - hs + (p.hy || 0), bot = hy + hs - 1;
  for (let y = hy; y <= bot; y++) { const inset = y === hy || y === bot ? 1 : 0; H(hx + inset, hx + 7 - inset, y, "S"); }
  if (p.hy < 0) H(hx + 2, hx + 5, bot + 1, "S");
  H(hx + 1, hx + 6, hy - 1, "H"); H(hx, hx + 7, hy, "H"); H(hx, hx + 7, hy + 1, "H");
  V(hx, hy + 1, hy + (c.short ? 3 : 4), "H"); V(hx + 7, hy + 1, hy + 3, "H");
  // a bun: a round knot on top, a line under it
  if (c.hair === "bun" && !c.hood) { H(hx + 2, hx + 4, hy - 4, "H"); H(hx + 1, hx + 5, hy - 3, "H"); H(hx + 1, hx + 5, hy - 2, "H"); H(hx + 2, hx + 4, hy - 1, c.glasses ? "G" : "f"); }
  // two plaits, each apart from the face: beads of hair, a blue tie, a small tuft
  if (c.hair === "plaits") for (const out_ of [-1, 1]) {
    const inner = out_ < 0 ? hx - 2 : hx + 9, outer = inner + out_;
    P(hx + (out_ < 0 ? -1 : 8), hy + 3, "H"); H(Math.min(inner, outer), Math.max(inner, outer), hy + 4, "H");
    for (let i = 5; i < hs + 3; i++) { if ((i - 5) % 3 === 2) P(inner, hy + i, "f"); else H(Math.min(inner, outer), Math.max(inner, outer), hy + i, "H"); }
    H(Math.min(inner, outer), Math.max(inner, outer), hy + hs + 3, "B");
    H(Math.min(inner, outer), Math.max(inner, outer), hy + hs + 4, "H"); P(outer, hy + hs + 5, "H");
  }
  if (c.hair === "tousle") { for (const i of [0, 3, 6]) P(hx + i, hy - 1 - (i === 3 ? 1 : 0), "H"); P(hx + 4, hy - 1, "H"); P(hx + 7, hy - 1, "H"); H(hx + 1, hx + 3, hy + 2, "H"); }
  if (c.wind) { H(hx - 3, hx, hy - 1, "H"); H(hx - 4, hx - 1, hy + 1, "H"); H(hx - 3, hx, hy + 3, "H"); }
  if (c.hood) {
    H(hx + 1, hx + 6, hy - 2, c.J); H(hx, hx + 7, hy - 1, c.J); H(hx - 1, hx + 8, hy, c.J); H(hx, hx + 7, hy + 1, c.J);
    for (let y = hy + 1; y <= bot + 1; y++) { H(hx - 1, hx, y, c.J); P(hx + 8, y, c.J); P(hx + 7, y, y > hy + 2 ? "S" : c.J); }
  } else if (c.coat) { H(hx - 1, hx + 8, top, "o"); H(hx - 1, hx, top + 1, "o"); }
  if (c.snow) { const s0 = hy - (c.hood ? 3 : 2); H(hx + 1, hx + 6, s0, "n"); H(hx, hx + 7, s0 + 1, "n"); H(cx - 4 + lean, cx - 2 + lean, top, "n"); H(cx + 3 + lean, cx + 5 + lean, top, "n"); H(cx - 4, cx - 2, top - 1, "n"); H(cx + 3, cx + 5, top - 1, "n"); }
  // face
  const eyes = p.eyes || "open", ex = eyes === "back" ? -1 : eyes === "far" ? 1 : 0, ey = hy + (hs > 7 ? 3 : 3) + (eyes === "up" ? -1 : eyes === "down" ? 1 : 0);
  for (const x of [hx + 2 + ex, hx + 5 + ex]) {
    // a closed eye is a short flat line, never a dot
    if (eyes === "shut") { P(x, ey, "e"); P(x + (x < hx + 4 ? -1 : 1), ey, "e"); }
    else P(x, ey, "e");
    if (p.brow) P(x + (x < hx + 4 ? 1 : -1), ey - 1, "e");
    if (c.glasses) { P(x + (x < hx + 4 ? -1 : 1), ey, "G"); P(x, ey + 1, "G"); }
  }
  if (c.glasses) H(hx + 3 + ex, hx + 4 + ex, ey, "G");
  const my = hy + hs - 2;
  if (c.tache) { H(hx + 1 + ex, hx + 6 + ex, my - 1, "H"); P(hx + 1 + ex, my, "H"); P(hx + 6 + ex, my, "H"); }
  const mouth = p.mouth || "smile";
  if (mouth === "big") { H(hx + 3 + ex, hx + 4 + ex, my, "m"); H(hx + 3 + ex, hx + 4 + ex, my + (c.tache ? 1 : -1), "m"); if (!c.tache && my - 1 !== ey) P(hx + 2 + ex, my - 1, "m"); }
  else if (mouth === "o") H(hx + 3 + ex, hx + 4 + ex, my, "m");
  else if (mouth === "flat") H(hx + 2 + ex, hx + 5 + ex, my, "m");
  else { H(hx + 3 + ex, hx + 4 + ex, my, "m"); if (my - 1 !== ey || c.tache) P(hx + 2 + ex, my - (c.tache ? 0 : 1), c.tache ? "H" : "s"); }
  if (c.nose) { P(hx + 3 + ex, ey + 1, "h"); P(hx + 4 + ex, ey + 1, "h"); }
  // arms and hands
  const hands = {};
  for (const [side, s, sx] of [["l", -1, cx - 3], ["r", 1, cx + 3]]) {
    const [out_, dn] = p[side] || [1, c.tor - 2];
    const x0 = sx + lean, y0 = top + 1;
    const x1 = Math.max(0, Math.min(GW - 2, sx + lean + s * out_)), y1 = Math.max(0, Math.min(GH - 2, y0 + Math.min(dn, c.tor + 1)));
    limb(x0, y0, x1, y1, c.A);
    if (c.hot) limb(Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2), x1, y1, "S");
    // a hand before the face has a darker edge, or it is lost in it
    if (y1 < top && y1 >= hy + 3) { H(x1, x1 + 1, y1 + 2, "o"); V(x1 - 1, y1, y1 + 1, "o"); V(x1 + 2, y1, y1 + 1, "o"); }
    H(x1, x1 + 1, y1, "S"); H(x1, x1 + 1, y1 + 1, "S");
    if (p.finger && side === "r") {
      P(x1, y1 - 1, "S"); P(x1, y1 - 2, "S");
      // at the lips the finger is skin on skin: a dark edge on both sides shows it
      if (y1 === top) { V(x1 - 1, y1 - 2, y1, "o"); V(x1 + 1, y1 - 2, y1 - 1, "o"); P(x1, y1 - 3, "o"); }
    }
    hands[side] = [x1, y1];
  }
  // clapped over the mouth: two hands side by side, each with its own edge
  if (p.clap) for (const x of [hx, hx + 4]) { H(x, x + 3, my - 1, "o"); H(x, x + 3, my, "S"); H(x, x + 3, my + 1, "S"); H(x, x + 3, my + 2, "o"); V(x, my, my + 1, "o"); }
  return { rows: out(g), hands, head: [hx + 4, hy, my] };
}

// the family: head, torso and leg rows, and each one's colours
const WHO = {
  mother: { c: { head: 8, tor: 7, leg: 8, skirt: true, hair: "bun" }, pal: { H: "#6b4226", J: "#3f8a52", A: "#2c6a3d", T: "#8d8f96", O: "#f7f5ee" }, night: { J: "#4a9a63", A: "#357a4b", T: "#4a9a63", long: true } },
  father: { c: { head: 8, tor: 8, leg: 8, hair: "short", short: true, tache: true, checks: "f", wide: true }, pal: { H: "#2e211c", J: "#a9764a", A: "#84582f", T: "#3b5c8c", O: "#f7f5ee" }, night: { J: "#7b5233", A: "#5d3a22", T: "#7b5233", long: true, checks: null } },
  girl: { c: { head: 8, tor: 6, leg: 5, skirt: true, hair: "plaits" }, pal: { H: "#3a2230", J: "#e9c23a", A: "#c39a1d", T: "#4a6fb0", O: "#f7f5ee" }, night: { J: "#f7f5ee", A: "#d9d5ca", T: "#f7f5ee", long: true } },
  boy: { name: "boy", c: { head: 7, tor: 5, leg: 5, hair: "tousle", short: true, stripes: true, o: "W" }, pal: { H: "#e8c35a", J: "#3c6fc4", A: "#2e559a", T: "#7a5436", O: "#3c78d8" }, night: { J: "#f7f5ee", A: "#d9d5ca", T: "#f7f5ee", long: true, stripes: false } },
  granny: { c: { head: 8, tor: 6, leg: 6, skirt: true, hair: "bun", glasses: true, shawl: true }, pal: { H: "#e9e6e0", J: "#5b3a78", A: "#46295f", T: "#5b3a78", O: "#f7f5ee" } },
  neighbour: { c: { head: 8, tor: 8, leg: 8, hair: "short", short: true, boots: true, coat: true }, pal: { H: "#1d1a1f", J: "#e8761f", A: "#c25c10", T: "#e8761f", O: "#2a2a30", o: "#a84c08" } },
};
// the looks of each: day, night, hot; the neighbour's from outside
const LOOK_OF = {
  "": {}, night: { night: true }, hot: { hot: true },
  hood: { hood: true }, snow: { hood: true, snow: true }, wind: { wind: true }, frost: { hood: true, nose: true }, frostSnow: { hood: true, nose: true, snow: true }, frostWind: { hood: true, nose: true },
  bare: { bare: true }, hotbare: { hot: true, bare: true }, coat: { coat: true }, coatHood: { coat: true, hood: true }, coatSnow: { coat: true, hood: true, snow: true }, snowdown: { snow: true }, light: { hot: true, coat: false, boots: false, skirt: true }, nose: { nose: true },
};
function variant(key, v) {
  const w = WHO[key], o = LOOK_OF[v];
  let c = { ...w.c, J: "J", A: "A", T: "T", O: "O", o: w.c.o || (w.pal.o && !w.c.coat ? "o" : null) };
  let pal = { ...MT_PAL, ...w.pal };
  if (o.night && w.night) { const { long, stripes, checks, ...col } = w.night; pal = { ...pal, ...col }; c = { ...c, long, stripes: false, checks: null, skirt: false }; }
  c = { ...c, ...o };
  if (o.coat && key !== "neighbour") { const col = { mother: "#6d4f8f", father: "#4d5a4a", girl: "#2f8f8a", boy: "#8a6a45" }[key] || "#666666"; pal = { ...pal, J: col, A: col, T: key === "father" ? pal.T : col, o: "#3a3040" }; }
  if (v === "light") { pal = { ...pal, J: "#f6e27a", A: "#f6e27a", T: "#f6e27a", O: "#8a5a36" }; c = { ...c, boots: true }; }
  return { c, pal };
}
const cache = {};
function sheetOf(key, v) {
  const k = `${key}:${v}`;
  if (!cache[k]) {
    const { c, pal } = variant(key, v), all = Object.values(POSE).map((p) => body(c, p));
    cache[k] = { frames: all.map((b) => b.rows), hands: all.map((b) => b.hands), heads: all.map((b) => b.head), pal };
  }
  return cache[k];
}
const PEOPLE = [];
for (const k of Object.keys(WHO)) for (const v of k === "neighbour" ? ["", "hood", "snow", "snowdown", "wind", "frost", "frostSnow", "nose", "light"] : k === "granny" ? ["", "hot"] : ["", "night", "hot", "coat", "coatHood", "coatSnow", ...(k === "boy" ? ["bare", "hotbare"] : [])]) PEOPLE.push([k, v, v ? `${k}_${v}` : k]);

// ---- the scarf (R and its shade r, fringes r): every way it lies
function ribbon(w, h, pts, fr) {
  const g = grid(w, h), [P] = pen(g);
  for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1]; line(g, a, b, c, d, "R"); line(g, a, b + 1, c, d + 1, "r"); }
  for (const [x, y, dx, dy] of fr || []) for (const k of [-1, 1]) { P(x + dx, y + dy + (dy ? 0 : k), "r"); if (!dy) P(x + dx, y + k + 1, "R"); else P(x + k, y + dy, "R"); }
  return out(g);
}
// a bow from in front: the scarf wound round the ankles (rows 3 and 4), a
// round loop out on each side, a knot between, two ends hanging outwards
const BOW = [
  "..RRR............RRR..",
  ".R...R..........R...R.",
  "R.....R...RR...R.....R",
  "R.....RRRRRRRRRR.....R",
  ".RrrrrrrrrrrrrrrrrrrR.",
  "..RRRRR........RRRRR..",
  "....RR..........RR....",
  "...r.r..........r.r...",
];
const BOW_BIG = [
  "..RRRRR.....................",
  ".R.....R....................",
  "R.......R.....RR.......RR...",
  "R.......RRRRRRRRRRRRRR.R..R.",
  "R.......RrrrrrrrrrrrrrrR...R",
  ".R.....RR.........RR...R...R",
  "..RRRRRRR..........RR...RRR.",
  ".......r.r........r.r.......",
];
// two children side by side: one scarf round all four ankles
const BOW_TWO = [
  "..RRR......................RRR..",
  ".R...R....................R...R.",
  "R.....R........RR........R.....R",
  "R.....RRRRRRRRRRRRRRRRRRRR.....R",
  ".RrrrrrrrrrrrrrrrrrrrrrrrrrrrrR.",
  "..RRRRR.......RRRR.......RRRRR..",
  "....RR.......RR..RR.......RR....",
  "...r.r.......r....r.......r.r...",
];
const BOW_SMALL = [
  ".RR..........RR.",
  "R..R........R..R",
  "R..RRRRRRRRRR..R",
  ".RRrrrrrrrrrrRR.",
  "....R......R....",
  "...r........r...",
];
const SCARF = {
  bow: BOW, bowBig: BOW_BIG, bowTwo: BOW_TWO, bowSmall: BOW_SMALL,
  wrap: ["RRRRRRRRRR", "rrrrrrrrrr"],
  // carried: doubled over the hand, the two ends hanging unevenly
  folded: ["..RRRR..", ".RRrrRR.", "RRr..rRR", "RR....RR", "Rr....rR", "RR....RR", "rr....RR", "R.R...rr", "......R.", ".....R.R"],
  flat: ["....RRRR....RRRR....", "..RRRrrRRRRRRrrRRR..", ".RRr....rrrr....rRR.", "Rrr..............rRR", "R.R..............R.R"],
  under: ["..RRRRRRRRRR..", ".RRrrrrrrrrRR.", "RRRRRRRRRRRRRR", "rr.rr.rr.rr.rr"],
  neck: ["RRRRRRRRRR", "rRRrrrrRRr", ".RR....RR.", ".Rr....rR.", ".RR....RR.", ".rR....RR.", ".RR....rr.", ".R.R...R.R"],
  end: [".RR..", ".RR..", "..RR.", "...RR", "...rr", "...RR", "..R.R"],
  blanket: ["..RRRRRRRRRRRR..", ".RRRRRRRRRRRRRR.", "rrrrrrrrrrrrrrrr", "RRRRRRRRRRRRRRRR", "RRrRRRRRRRRRRrRR", "r.r.r.r..r.r.r.r"],
  knot: ["..RRrR..", ".RrRRRr.", "RRRrrRRR", "rRRRRrRr", ".rRrRRr.", "RR....RR", "R......R"],
  lap: ["..RRRRRRRR..", ".RrrrrrrrrR.", "RRRRRRRRRRRR", "rr.rr..rr.rr"],
  shoulder: ["RRRR.", "RRRRr", "RR.rR", "RR.RR", "Rr.rR", "rR.RR", "R.Rrr", "...R."],
  fringe: ["RRRRR", "rrrrr", "R.R.R"],
};
// ---- the things
// loose string is paler than what it lies on: a darker edge under each turn
const edged = (rows) => rows.map((r, y) => [...r].map((c, x) => (c === "." && y && rows[y - 1][x] === "P" ? "p" : c)).join(""));
function plate(n, cloth) {
  const g = grid(17, 9), [P, H] = pen(g);
  H(0, 16, 6, "W"); H(1, 15, 7, "W"); H(3, 13, 8, "w");
  const at = [[1, 4], [7, 4], [13, 4], [4, 2], [10, 2]];
  for (let i = 0; i < n; i++) { const [x, y] = at[i]; H(x, x + 2, y, "C"); P(x + 1, y, "Y"); H(x, x + 2, y + 1, "c"); }
  if (cloth) { H(5, 11, 0, "W"); H(3, 13, 1, "W"); H(1, 15, 2, "W"); H(1, 15, 3, "w"); H(0, 16, 4, "W"); H(0, 16, 5, "w"); }
  return out(g);
}
// a small basket: the front row of cakes always in sight, the white cloth behind them
function basket(open, n) {
  const g = grid(13, 11), [P, H, V] = pen(g);
  H(4, 8, 0, "f"); V(3, 1, 3, "f"); V(9, 1, 3, "f");
  const cake = (x, y) => { H(x, x + 2, y, "C"); P(x + 1, y, "Y"); H(x, x + 2, y + 1, "c"); };
  if (!open) { H(3, 9, 2, "W"); H(2, 10, 3, "W"); H(1, 11, 4, "w"); }
  else if (n > 3) { cake(3, 2); cake(7, 2); }
  for (let i = 0; i < Math.min(n, 3); i++) cake(1 + i * 4, 5);
  H(0, 12, 7, "f");
  for (let y = 8; y < 11; y++) H(1 + (y > 9), 11 - (y > 9), y, y % 2 ? "f" : "F");
  return out(g);
}
// under a lifted cloth: the shadow, the edge of the cloth turned up over it
function gap(w, h) {
  const g = grid(w, h), [P, H] = pen(g);
  for (let y = 0; y < h; y++) { const i = y < 2 ? 2 - y : 0; H(i, w - 1 - i, y, "x"); }
  H(3, w - 4, 0, "W"); H(1, w - 2, 1, "W"); H(0, w - 1, 2, "w");
  for (let y = 3; y < h; y++) { P(0, y, y < h - 3 ? "W" : "w"); P(w - 1, y, y < h - 3 ? "W" : "w"); }
  return out(g);
}
const THING = {
  plate0: plate(0), plate1: plate(1), plate2: plate(2), plate3: plate(3), plate4: plate(4), plate5: plate(5), plateCloth: plate(5, true),
  cake: [".CC.", "CYCC", "cccc"], half: [".C", "CY", "cc"],
  basket: basket(false, 5), basket5: basket(true, 5), basket3: basket(true, 3), basket2: basket(true, 2), basket2c: basket(false, 2),
  bagFull: ["J...J.", ".J.J..", "..j...", ".JJJJ.", "JCJJCJ", "JJCJJj", ".jjjj."],
  bag: ["J...J.", ".J.J..", "..j...", ".JJJJ.", ".JJJj.", ".JJJj.", ".jjjj."],
  bagOpen: ["J....J", "JjffjJ", "JJJJJj", "JJJJJj", ".JJJj.", ".jjjj."],
  bagOver: [".jjjj.", ".JJJj.", "JJJJJj", "JJJJJj", "JjffjJ", "J....J"],
  bagEmpty: [".J..J...", "JJJJJJj.", "JjJJjJJj", ".jjjjjj."],
  sweet: ["CCC", "CYC", "CCC"], sweets3: ["CCC.CCC.CCC", "CYC.CYC.CYC", "CCC.CCC.CCC"],
  sock: [".BBB.", ".BBB.", ".bBB.", ".BBB.", ".BBBB", "BBBBB", "bbbb."],
  sockHand: ["..BBB.", ".BBBBB", "eBBeBB", ".BBBBB", ".BBBB.", ".BBB..", ".bbb.."],
  wool: [".GGG.", "GGgGG", "GgGgG", "GGgGG", ".GGG."],
  stringBall: [".PPPP.", "PPpPPP", "PpPPpP", "PPPpPP", "pPPPPp", ".pppp."],
  stringSmall: [".PP.", "PpPP", "PPpP", ".pp."],
  tangle: edged(["...PPP....PP..", "..P...P..P..P.", ".P..PPPPP....P", "P..P..P..PP..P", "P..P.P....PPP.", ".PPPP..PPP..P.", "...P..P...P.P.", "....PP.....P.."]),
  heap: edged([".......PPP......", ".....PP...PP....", "..PPP..PPP..PP..", ".P...PP...PP..P.", "P..PP..PPP..P..P", ".PP..PP...PP.PP.", "..PPPPPPPPPPPP.."]),
  hang: edged([".PPP..", "P...P.", "P....P", ".....P", "....P.", "...P..", "...P..", "....P."]),
  // the toe points away from the chair, so that nothing stands before it
  boot: [".....ggggg..", ".....gxxxg..", ".....NNNgN..", ".....NNNgN..", ".....NNNgN..", ".....NNNgN..", ".....NNNgN..", "....NNNNNN..", "..NNNNNNNN..", "NNNNNNNNNN..", "NNNNNNNNNN..", "gggggggggg.."],
  parcel: ["BBBBBBB", "BBBbBBB", "bbbbbbb", "BBBbBBB", "BBBbBBB"],
  corner: ["..BB..", ".BBBB.", "BBbBBB", "bbbbbb", "BBbBBB"],
  openMitt: ["....LLL.....LLL....", "...LLLLL...LLLLL...", "...LLLLL...LLLLL...", "LL.LLLLL...LLLLL.LL", "LL.LLLLL...LLLLL.LL", ".LLLLLLL...LLLLLLL.", "..LLLLLL...LLLLLL..", "...WWWW.....WWWW...", "...WWWW.....WWWW...", "BBBBBBBBBBBBBBBBBBB", "B.BBBBBBBBBBBBBBB.B"],
  openTop: [".....ff.....", ".....ff.....", "...FFFFFF...", "..YYYYYYYY..", "...FFFFFF...", ".....FF.....", "BBBBBBBBBBBB", "B.BBBBBBBB.B"],
  paper: ["..BB....BB..", "BBBBbBBBBBbB", "BbBBBBbBBBBB", ".bbbbbbbbbb."],
  mitten: [".bbb..", "bbbbb.", "bbbbbb", "bbbbBb", ".bbb..", ".WWW.."],
  top: ["...ff...", "...ff...", ".FFFFFF.", "YYYYYYYY", "YYYYYYYY", ".FFFFFF.", "..FFFF..", "...ff..."],
  topSpin: ["...ff...", "...ff...", ".FFFFFF.", "YYyYYYyY", "yYYYyYYY", ".FFFFFF.", "..FFFF..", "...ff..."],
  topDown: ["..FYYF....", ".FFYYFFF..", "fFFYYFFFff", ".FFYYFFF..", "..FYYF...."],
  apple: ["..f..", ".YYY.", "YYYYY", "YYYYy", ".Yyy."],
  apples: ["..f....f....f....", ".YYY..YYY..YYY...", "YYYYyYYYYyYYYYy..", "WWWWWWWWWWWWWWWWW", ".WWWWWWWWWWWWWWW.", "...wwwwwwwwwww..."],
  apples3: [".......f....f....", "......YYY..YYY...", ".....YYYYyYYYYy..", "WWWWWWWWWWWWWWWWW", ".WWWWWWWWWWWWWWW.", "...wwwwwwwwwww..."],
  spoon: ["......GGG", "GGGGGGGGG", "......ggg"], ladle: ["G......", ".G.....", "..G....", "...G...", "...GggG", "...gGGg"],
  cloth: ["WWWWWWW", "WWWWWWW", "wWWWWWw", "WwWWWwW", "WWWWWWW"],
  needle: ["..B.", ".BBB", "BBBB", "BBb.", "BB.."],
  hand: ["SSs.", "SSSS", "sSSs"], handApple: ["..f..", ".YYY.", "SYYYY", "SSYYy", "SSSS."],
  under: gap(22, 12), lifted: gap(24, 9), drop: ["..WWWWWWWWWWWWWWWWWW..", ".WWWWWWWWWWWWWWWWWWWW.", ...Array(9).fill("WWWWwWWWWWWWWWwWWWWWWW"), "wwwwwwwwwwwwwwwwwwwwww"],
  loaf: ["...CCCCCC...", ".CCYCCYCCCC.", "CCCCYCCCCCCC", "cccccccccccc"],
  pot: ["......gg......", "...GGGGGGGG...", ".GGGGGGGGGGGG.", "gGGGGGGGGGGGGg", "gGGGGGGGGGGGGg", ".GGGGGGGGGGGG.", "..gggggggggg.."],
  dish: ["wWWWWWWWWw", ".wwwwwwww."], soup: [".oooooooo.", "wWWWWWWWWw", ".wwwwwwww."],
  cheeks: ["sS........Ss", "sShh....hhSs", "sShh....hhSs", ".s........s."],
  cushion: ["ffffffffffffffff", "FFFFFFFFFFFFFFFF", "ffffffffffffffff"],
  stool: ["FFFFFFFFFFFF", "ffffffffffff", ".F...FF...F.", ".F...FF...F.", "F....FF....F"],
  teddy: [".FF......FF.", "FffF....FffF", ".FFFFFFFFFF.", "..FFFFFFFF..", "..FeFFFFeF..", "..FFFFFFFF..", "..FFPPPPFF..", "...FPeePF...", "..FFFFFFFF..", ".FFFFPPFFFF.", "FFFFPPPPFFFF", "FF.FPPPPF.FF", "...FFFFFF...", "..FFF..FFF..", "..FFF..FFF..", "..FFF..FFF..", "..FFF..FFF..", ".PPPP..PPPP.", ".PPPP..PPPP."],
};
const CAT = {
  frames: [
    ["..........O.O...", "..........OOOO..", ".........OeOeO..", ".........OOhOO..", "O.......OOOOO...", "O......OOOOOO...", "O....OOOOoOOO...", "O...OOoOOoOOO...", ".O..OOOOOOOOO...", "..OOOOOOOOOOO..."], // sits
    ["................", "................", "................", "................", "..........O.O...", "...OOOOOO.OOOO..", "..OOoOOoOOeeOe..", ".OOOOOOOOOOOhO..", "OOOOOoOOOOOOO...", "oooooooooooo...."], // sleeps curled
    ["..........O.O...", "..........OOOO..", "O........OeOeO..", "O........OOhOO..", ".O.OOOOOOOOOO...", "..OOOOoOOoOOO...", "..OOOOOOOOOO....", "..OOOOOOOOOO....", "..O..O...O..O...", "..O..O...O..O..."], // walks
    ["..........O.O...", "..........OOOO..", "O........OeOeO..", "O........OOhOO..", ".O.OOOOOOOOOO...", "..OOOOoOOoOOO...", "..OOOOOOOOOO....", "..OOOOOOOOOO....", "...O.O....O.O...", "..O...O..O...O.."],
    ["..........O.O...", "..........OOOO..", ".........OeOeO..", ".........OOhOO..", "O.......OOOOO...", "O......OOOOOO...", "O....OOOOoOOOOOO", "O...OOoOOoOOOOOO", ".O..OOOOOOOOO...", "..OOOOOOOOOOO..."], // a paw out
    ["................", "................", "................", "................", "O.........O.O...", "O.........OOOO..", ".O.OOOOOOOeOeO..", "..OOOOoOOoOOhO..", "..OOOOOOOOOOO...", "..OO.OO..OO....."], // nose forward / lies
    ["................", "................", "................", "................", "O.........O.O...", "O.........OOOO..", ".O.OOOOOOOeOeOOO", "..OOOOoOOoOOhOOO", "..OOOOOOOOOOO...", "..OO.OO........."], // lies, a paw held up
    ["................", "................", "................", "................", "................", "..........O.O...", "..........OOOO..", "...OOOOOOOOeOeO.", "..OOoOOoOOOOhO..", "OOOOOOOOOOOOO..."], // crouches, low enough for under the bench
    ["..........O.O...", "..........OOOO..", ".........OeOeO..", ".........OOhOO..", "........OOOOOOOO", ".......OOOoOO...", "......OOoOOO....", "O....OOOOOO.....", "O...OOOOO.......", ".OOOOO.OO......."], // up on its hind feet
    ["................", "................", "................", "................", "........O.O..WWW", "........OOOO.WWW", ".OOOOOOOeOeO.OO.", "OOOoOOoOOhOOOO..", "OOOOOOOOOOO.....", ".OO.OO.........."], // lies, a front paw lifted high
  ], pal: MT_PAL,
};

// ---- the room's pieces
function chairRows() {
  const g = grid(26, 27), [P, H, V] = pen(g);
  for (let y = 0; y < 19; y++) H(y < 2 ? 5 - y : 3, y < 2 ? 20 + y : 22, y, "F");
  for (let y = 3; y < 18; y++) H(6, 19, y, "f");
  for (const x of [0, 22]) for (let y = 13; y < 25; y++) H(x, x + 3, y, y < 15 ? "f" : "F");
  H(3, 22, 20, "f"); H(3, 22, 21, "F"); H(3, 22, 22, "F"); H(3, 22, 23, "f");
  V(1, 25, 26, "f"); V(2, 25, 26, "f"); V(23, 25, 26, "f"); V(24, 25, 26, "f");
  return out(g);
}
function benchRows() {
  const g = grid(36, 17), [P, H, V] = pen(g);
  for (let y = 0; y < 10; y++) H(1, 34, y, y === 0 ? "f" : y % 3 === 0 ? "f" : "F");
  H(0, 35, 10, "F"); H(0, 35, 11, "F"); H(0, 35, 12, "f");
  for (const x of [2, 3, 32, 33]) V(x, 13, 16, "f");
  return out(g);
}
const TABLE_ROWS = ["FFFFFFFFFFFFFFF", "fffffffffffffff", "......FFF......", "......FfF......", "......FfF......", "......FfF......", "......FfF......", "....FFFFFFF....", "..FF...F...FF.."];
function clothTable(w) {
  const g = grid(w, 14), [P, H, V] = pen(g);
  H(1, w - 2, 0, "W"); H(0, w - 1, 1, "W"); H(0, w - 1, 2, "w");
  for (let y = 3; y < 14; y++) { H(0, w - 1, y, "W"); for (let x = 5; x < w; x += 9) P(x, y, "w"); }
  H(0, w - 1, 13, "w");
  return out(g);
}
function lampRows(lit) {
  const g = grid(11, 34), [P, H, V] = pen(g);
  for (let y = 0; y < 7; y++) H(2 - Math.floor(y / 3), 8 + Math.floor(y / 3), y, lit ? "Y" : "y");
  H(0, 10, 7, "y");
  V(5, 8, 32, "f"); H(2, 8, 33, "f"); H(3, 7, 32, "f");
  return out(g);
}
const FURN = { chair: chairRows(), bench: benchRows(), plank: benchRows().slice(10, 13), table: TABLE_ROWS, big: clothTable(76), short: clothTable(46), lamp: lampRows(false), lampLit: lampRows(true) };

const ART = {};
for (const [k, v, name] of PEOPLE) ART[name] = { get frames() { return sheetOf(k, v).frames; }, get pal() { return sheetOf(k, v).pal; } };
const flat = (rows, ring = true) => ({ frames: [rows, mirror(rows)], pal: MT_PAL, ring });
for (const [k, rows] of Object.entries(SCARF)) ART[`scarf_${k}`] = flat(rows, /^(bow|wrap|folded|neck|end)/.test(k));
// loose string keeps the gaps between its loops: no outline ring round it
for (const [k, rows] of Object.entries(THING)) ART[k] = flat(rows, !["tangle", "heap", "hang", "under", "lifted", "drop", "cheeks"].includes(k));
for (const [k, rows] of Object.entries(FURN)) ART[k] = flat(rows);
ART.cat = CAT;
// the boy's head and shoulders, from under the cloth
ART.peek = { get frames() { const b = body(variant("boy", "").c, POSE.lips); const top = b.rows.findIndex((r) => /[^.]/.test(r)); return [b.rows.slice(top, top + 11)]; }, get pal() { return variant("boy", "").pal; } };
const sprites = lazyArt(ART);

// ---- the story, pure
const SCENE_TABLE = { // which → the six cells: small hours, dawn, morning, afternoon, dusk, night
  3: [["catbed"], ["packets"], ["toll", "freed"], ["teddy"], ["plan"], ["corner"]],
  2: [["baked"], ["tiptoe"], ["mother", "neighbour"], ["lunch"], ["half"], ["hiding"]],
  1: [["boot"], ["snore"], ["father", "knot"], ["parcels"], ["ball"], ["blanket"]],
};
const sceneOf = (ctx) => (SCENE_TABLE[ctx.which] || SCENE_TABLE[2])[cell(ctx)];
const planOf = (ctx, n = 0) => { const l = sceneOf(ctx); return l[n % l.length]; };
function weatherOf(ctx) {
  const f = ctx.family === "exceptional" ? "storm" : ctx.family;
  const hot = ctx.temperature != null && ctx.temperature >= 25, freezing = ctx.band === "freezing";
  const wet = f === "rain" || f === "storm", windy = windOf(ctx) === 2, snow = f === "snow" && !hot, fog = f === "fog";
  const dark = ["dusk", "night"].includes(ctx.phase);
  const neighbour = wet ? "hood" : snow ? (freezing ? "frostSnow" : "snow") : freezing ? "frost" : hot ? "light" : windy ? "wind" : "";
  return {
    hot, freezing, wet, windy, snow, fog, storm: f === "storm", dark, neighbour,
    coat: wet || windy || freezing || ctx.band === "cold" || snow,
    lit: lampsLit(ctx),
    sky: wet ? (dark ? "#333c50" : "#7f8ea0") : fog ? (dark ? "#474c55" : "#bcc3ca") : f === "cloudy" || snow ? (dark ? "#3e4453" : "#9aa5b2")
      : { night: "#1f2b52", dawn: "#d9a3a8", dusk: "#6a608c" }[ctx.phase] || "#8cc6ee",
    fall: wet ? "rain" : snow ? "snow" : "",
  };
}
// night clothes in the small hours and at night; bare feet and rolled sleeves in the heat
const clothesOf = (ctx, wx = weatherOf(ctx)) => (ctx.phase === "night" ? "night" : wx.hot ? "hot" : "");

// ---- the room on its card
const ROOM_H = 76, WIDE_MIN = 300, NARROW_MIN = 180;
const PEEK = 32; // how far up a child comes to look over the armchair's back
const SPOT = {
  wide: { w: 290, lamp: 148, chair: 160, table: 222, benchA: 68, benchB: 94, bench: 82, win: 4, boot: 124, side: 132 },
  narrow: { w: 176, lamp: 58, chair: 70, table: 134, side: 26, boot: 38 },
};
const sp = (name) => sprites()[name];
const pic = (name, x, y, f = 0, o = {}) => frameHtml(sp(name), f, x, y, o);
const foot = (name, cx, floor, o) => pic(name, cx - sp(name).w / 2, floor - sp(name).h, 0, o);
function roomHtml(d) {
  const S = d.wide ? SPOT.wide : SPOT.narrow, floor = ROOM_H, wx = d.wx;
  let h = `<div data-wall style="position:absolute;left:0;top:14px;width:${d.w}px;height:${ROOM_H - 16}px;background:rgba(214,170,120,0.3)"></div>`;
  if (d.wide) h += `<div data-window data-open="${wx.hot ? 1 : 0}" style="position:absolute;left:${S.win}px;top:8px;width:44px;height:46px;background:#f2efe6;border:1px solid #6b5a48">
    <div data-pane style="position:absolute;left:3px;top:3px;width:38px;height:38px;overflow:hidden;background:${wx.sky}">
      ${wx.storm || wx.windy || wx.fog || wx.wet ? `<div data-branch style="position:absolute;left:-2px;top:6px;width:30px;height:3px;background:#4a3626;transform-origin:0 50%;transform:rotate(14deg)"><i style="position:absolute;left:14px;top:-7px;width:2px;height:8px;background:#4a3626"></i><i style="position:absolute;left:22px;top:2px;width:2px;height:8px;background:#4a3626"></i></div>` : ""}
      ${wx.fall ? Array.from({ length: 14 }, (_, i) => `<i data-fall="${wx.fall}" style="position:absolute;left:${(i * 13) % 36}px;top:${(i * 17) % 36}px;width:${wx.fall === "snow" ? 3 : 2}px;height:${wx.fall === "snow" ? 3 : 7}px;background:${wx.fall === "snow" ? "#fff" : "#d5e8fb"}"></i>`).join("") : ""}
      ${wx.fog ? '<div data-fog style="position:absolute;inset:0;background:rgba(215,220,226,0.55)"></div>' : ""}
      ${wx.freezing ? [[0, 0], [28, 0], [0, 28], [28, 28]].map(([x, y]) => `<i data-frost style="position:absolute;left:${x}px;top:${y}px;width:10px;height:10px;background:radial-gradient(circle at ${x ? "100%" : "0"} ${y ? "100%" : "0"},#fff 55%,rgba(255,255,255,0) 75%)"></i>`).join("") : ""}
    </div>
    ${wx.hot ? '<div data-sash style="position:absolute;left:3px;top:3px;width:9px;height:38px;background:rgba(200,228,245,0.8);border:2px solid #b8a888"></div>' : '<div style="position:absolute;left:21px;top:3px;width:2px;height:38px;background:#f2efe6"></div><div style="position:absolute;left:3px;top:20px;width:38px;height:2px;background:#f2efe6"></div>'}
    <div style="position:absolute;left:-3px;top:41px;width:50px;height:4px;background:#e2ddd0;border-bottom:1px solid #8a7a66"></div>
    ${wx.snow ? '<div data-sill style="position:absolute;left:-1px;top:36px;width:46px;height:6px;background:#fff;border:1px solid #9fb4cc;border-radius:4px 4px 0 0"></div>' : ""}</div>`;
  h += foot(wx.lit ? "lampLit" : "lamp", S.lamp - 20, floor, { attrs: `data-lamp="${wx.lit ? 1 : 0}"` });
  if (wx.lit) h += steadyGlowHtml(56, S.lamp - 20, floor - 62, { opacity: 0.7 });
  if (!d.lunch) {
    if (d.wide) h += foot("bench", S.bench, floor, { attrs: "data-bench" });
    h += foot("chair", S.chair, floor, { attrs: "data-chair" });
    h += foot("table", S.table, floor, { attrs: "data-table" });
  } else {
    h += foot(d.wide ? "big" : "short", d.wide ? 152 : 112, floor, { attrs: "data-big" });
  }
  return h;
}
function moveRoom(run, el, d) {
  for (const f of el.querySelectorAll("[data-fall]")) {
    const snow = f.dataset.fall === "snow";
    run.fx(f, [{ transform: "translateY(-40px)" }, { transform: "translateY(40px)" }], { duration: (snow ? 4200 : 700) + (parseInt(f.style.left, 10) % 7) * 90, iterations: Infinity });
  }
  const b = el.querySelector("[data-branch]");
  if (b && (d.wx.storm || d.wx.windy)) run.fx(b, [{ transform: "rotate(4deg)" }, { transform: `rotate(${d.wx.storm ? 34 : 22}deg)` }, { transform: "rotate(4deg)" }], { duration: d.wx.storm ? 700 : 1800, iterations: Infinity });
}
function chooseCard(cards) {
  const ok = (min) => cards.filter((c) => c.width >= min && c.top < innerHeight * 0.95 && c.room >= 50);
  for (const min of [WIDE_MIN, NARROW_MIN]) {
    const l = ok(min);
    if (l.length) return blankFirst(byTop(l), { w: min === WIDE_MIN ? 290 : 176, up: 62 })[0];
  }
  return null;
}
function room(run, H, data) {
  if (H.room && propLive(H.room) && firstBox(H.room)) { Object.assign(H.room.data, { wx: data.wx }); return firstBox(H.room); }
  if (H.room) DECOR.retire(H.room);
  H.room = null;
  const card = chooseCard(DECOR.forPass(run.owner));
  if (!card) return null;
  const wide = card.width >= WIDE_MIN, w = wide ? SPOT.wide.w : SPOT.narrow.w;
  H.room = run.decorate({
    id: "mt-room", zone: "centre-top", at: 0.5, w, h: ROOM_H, inset: 4, sink: 2, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    data: { wide, w, ...data },
    draw: (box) => { box.el.innerHTML = roomHtml(box.data); moveRoom(run, box.el, box.data); },
  });
  return firstBox(H.room);
}

// ---- the players
// X: { run, ctx, wx, C, box, c (the card), y (the floor), S (the spots), wide, clothes }
const at = (X, dx) => X.box.x + dx;
const edgeL = (X) => X.c.l + 18, edgeR = (X) => X.c.r - 18;
function person(X, who, o = {}) {
  let v = o.v != null ? o.v : X.clothes;
  if (who === "neighbour" && o.v == null) v = X.wx.neighbour;
  if (who === "granny" && v === "night") v = "";
  const name = v ? `${who}_${v}` : who;
  const a = X.C.actor(sp(name), who, { speed: o.speed || 62, cycle: 440 });
  a.who = who; a.v = v; a.held = {}; a.pz = "stand";
  a.el.dataset.look = v || "day";
  a.el.style.zIndex = o.z != null ? o.z : 5;
  return a;
}
// a thing of its own: its bottom centre at (x, y)
function thing(X, name, x, y, o = {}) {
  const a = X.C.actor(sp(name), o.who || "thing", { speed: 80 });
  a.held = {};
  a.el.dataset.mt = o.mt || name;
  a.el.style.zIndex = o.z != null ? o.z : 6;
  X.C.place(a, Math.round(x), Math.round(y), 1);
  X.C.pose(a, o.f || 0, 1);
  if (o.now) a.el.style.opacity = 1; else fade(X, a, 0, 1, 250);
  return a;
}
const fade = (X, a, from, to, ms = 400) => { a.el.style.opacity = to; const s = X.C.at(a, a.x, a.y); return X.C.move(a.el, [{ ...s, opacity: from }, { ...s, opacity: to }], ms); };
const away = async (X, a, ms = 350) => { await $(fade(X, a, 1, 0, ms)); a.el.remove(); return true; };
// move a thing to (x, y) in ms, `lift` px up on the way
async function carry(X, a, x, y, ms = 700, lift = 0) {
  x = Math.round(x); y = Math.round(y);
  const from = X.C.at(a, a.x, a.y), to = X.C.at(a, x, y), mid = X.C.at(a, (a.x + x) / 2, Math.min(a.y, y) - lift);
  await $(X.C.move(a.el, lift ? [from, mid, to] : [from, to], ms, "ease-in-out"));
  X.C.place(a, x, y, a.d);
  return true;
}
// where a figure's hand, head or feet are on the screen
function handAt(a, side = "r", pz = a.pz, d = a.d) {
  const [hx, hy] = sheetOf(a.who, a.v).hands[F[pz]][side];
  return [a.x + d * (2 + 2 * hx + 2 - a.w / 2), a.y - a.h + 2 + 2 * hy + 2];
}
const headAt = (a) => { const [hx, hy, my] = sheetOf(a.who, a.v).heads[F[a.pz]]; return { x: a.x + a.d * (2 + 2 * hx - a.w / 2), top: a.y - a.h + 2 + 2 * hy, mouth: a.y - a.h + 2 + 2 * my }; };
const local = (a, px, py, w, h) => [Math.round(px - (a.x - a.w / 2)), Math.round(py - (a.y - a.h))];
// a scarf or a string that hangs soft between hands, drawn pixel by pixel
// (2 px a pixel) and drawn again as the hands move
function cellsSvg(cells, pal, edge) {
  const all = new Map(cells);
  for (const [k] of cells) { const [x, y] = k.split(",").map(Number); for (const n of edge === "p" ? [`${x},${y + 1}`] : [`${x - 1},${y}`, `${x + 1},${y}`, `${x},${y - 1}`, `${x},${y + 1}`]) if (!cells.has(n)) all.set(n, edge); }
  const xs = [...all.keys()].map((k) => +k.split(",")[0]), ys = [...all.keys()].map((k) => +k.split(",")[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = (Math.max(...xs) - x0 + 1) * 2, h = (Math.max(...ys) - y0 + 1) * 2;
  const body_ = [...all].map(([k, ch]) => { const [x, y] = k.split(",").map(Number); return `<rect x="${(x - x0) * 2}" y="${(y - y0) * 2}" width="2" height="2" fill="${pal[ch]}"/>`; }).join("");
  return { left: x0 * 2, top: y0 * 2, w, h, html: `<svg width="${w}" height="${h}" shape-rendering="crispEdges" style="display:block">${body_}</svg>` };
}
// pts() → the points it goes through; o: string (thin and pale), sag (px), ends (hanging, fringed), z, mt
function soft(X, pts, o = {}) {
  const el = document.createElement("div");
  el.dataset.mt = o.mt || (o.string ? "string" : "stretch");
  el.style.cssText = `position:fixed;pointer-events:none;z-index:${o.z != null ? o.z : 8}`;
  X.marks.add(el);
  X.run.stage.appendChild(el);
  let was = "";
  const draw = () => {
    const P_ = pts(), key = JSON.stringify(P_.map((p) => p.map(Math.round)));
    if (key === was) return;
    was = key;
    const cells = new Map(), put = (x, y, ch) => cells.set(`${x},${y}`, ch), main = o.string ? "P" : "R", dark = o.string ? "P" : "r", wave = o.string || o.thin;
    for (let i = 0; i + 1 < P_.length; i++) {
      const [ax, ay] = P_[i], [bx, by] = P_[i + 1], mx = (ax + bx) / 2, my = (ay + by) / 2 + (o.sag != null ? o.sag : 3) * 2;
      for (let j = 0; j <= 80; j++) {
        const t = j / 80, u = 1 - t, x = Math.round((u * u * ax + 2 * u * t * mx + t * t * bx) / 2);
        // a string does not lie straight: it goes in small waves
        const y = Math.round((u * u * ay + 2 * u * t * my + t * t * by) / 2 + (wave ? Math.sin(t * Math.PI * (o.thin && Math.abs(bx - ax) > 30 ? 6 : 4)) : 0));
        put(x, y, main);
        if (!o.string) put(x, y + 1, dark);
      }
    }
    if (o.ends) for (const [px_, py] of [P_[0], P_[P_.length - 1]]) {
      const x = Math.round(px_ / 2), y = Math.round(py / 2);
      for (let k = 0; k < 3; k++) { put(x - 1, y + k, "R"); put(x, y + k, k > 1 ? "r" : "R"); }
      for (const dx of [-2, 0, 2]) put(x + dx, y + 3, "r");
    }
    const s = o.thin ? cellsSvg(cells, { ...MT_PAL, p: MT_PAL.r }, "p") : cellsSvg(cells, MT_PAL, o.string ? "p" : "f");
    Object.assign(el.style, { left: `${s.left}px`, top: `${s.top}px`, width: `${s.w}px`, height: `${s.h}px` });
    el.innerHTML = s.html;
  };
  const tick = () => { if (!el.isConnected || X.run.dead) return; draw(); X.run.later(50, tick); };
  draw();
  X.run.later(50, tick);
  return { el, draw };
}
// where a figure's hand is at this moment, walking or not
function handEnd(a, side) {
  const m = new DOMMatrix(getComputedStyle(a.el).transform), [hx, hy] = sheetOf(a.who, a.v).hands[F[a.pz]][side], x = 2 + 2 * hx + 2;
  return [m.e + (a.d < 0 ? a.w - x : x), m.f + 2 + 2 * hy + 2];
}
// the scarf held out between two: by rear's front hand and lead's back hand
const stretched = (X, rear, lead, o = {}) => soft(X, () => [handEnd(rear, "r"), handEnd(lead, "l")], { ends: true, ...o });
// the scarf hung round a neck, under the chin
function neck(X, a, key = "neck") {
  const [hx, hy] = sheetOf(a.who, a.v).heads[F[a.pz]], hs = WHO[a.who].c.head, s = sp("scarf_neck");
  return wear(X, a, key, "scarf_neck", { at: [2 + 2 * hx - a.w / 2, 2 + 2 * (hy + hs - 1) + s.h / 2 - a.h], mt: "neck" });
}
// the ends and the loops of a bow placed so that the wound part lies on the ankles of one who sits at floor y
const bowY = (y, name) => y - 15 + sp(name).h - (name === "scarf_wrap" ? 0 : name === "scarf_bowSmall" ? 4 : 6);
// pin a picture on a figure: held in a hand (side), or at a place [x, y] of its own box (its centre)
function wear(X, a, key, name, o = {}) {
  const s = sp(name), old = a.held[key];
  const place = () => {
    if (o.at) return [Math.round(a.w / 2 + o.at[0] - s.w / 2), Math.round(a.h + o.at[1] - s.h / 2)];
    const [hx, hy] = sheetOf(a.who, a.v).hands[F[a.pz]][o.side || "r"];
    return [2 + 2 * hx + 2 - s.w / 2 + (o.dx || 0), 2 + 2 * hy + 2 - s.h / 2 + (o.dy || 0)].map(Math.round);
  };
  const [x, y] = place();
  const el = wearFrame(a.el, s, x, y, "mt-prop", 0);
  el.dataset.mt = o.mt || key;
  el.dataset.pic = name;
  if (o.z != null) el.style.zIndex = o.z;
  if (old) old.el.remove();
  a.held[key] = { el, place, name, o };
  return el;
}
const unwear = (a, key) => { const h = a.held[key]; if (h) { h.el.remove(); delete a.held[key]; } };
// a pose: everything held goes with its hand
function pose(X, a, pz, d) {
  a.pz = pz;
  X.C.pose(a, F[pz], d || a.d);
  for (const h of Object.values(a.held)) { const [x, y] = h.place(); h.el.style.left = `${x}px`; h.el.style.top = `${y}px`; }
}
// a figure walks; what it holds rides along
async function walk(X, a, x, o = {}) {
  if (Math.abs(x - a.x) > 2) {
    a.pz = o.arms ? `${o.arms}0` : "stand";
    for (const h of Object.values(a.held)) { const [px, py] = h.place(); h.el.style.left = `${px}px`; h.el.style.top = `${py}px`; }
    const speed = o.speed || Math.max(a.speed, Math.abs(x - a.x) / 4.5);
    const going = X.C.walk(a, null, x, speed);
    // the arms stay out while the legs go
    if (o.arms) X.C.pose(a, { from: F[`${o.arms}0`], n: 4, ms: a.cycle }, a.d);
    await $(going);
  }
  pose(X, a, o.pose || "stand", o.d || a.d);
  return true;
}
// come in: fade in standing on the edge, then walk
async function enter(X, a, from, d, pz = "stand") { X.C.place(a, from, X.y, d); pose(X, a, pz, d); await $(fade(X, a, 0, 1, 450)); return true; }
function seat(X, a, x, pz, d = 1, y = X.y) { X.C.place(a, x, y, d); pose(X, a, pz, d); fade(X, a, 0, 1, 300); return a; }
async function goOut(X, a, x) { await $(walk(X, a, x, { d: x > a.x ? 1 : -1 })); await away(X, a); return true; }
const hold = (X, list, ms) => { for (const [a, pz, d] of list) pose(X, a, pz, d); return $(X.C.wait(ms)); };
const wait = (X, ms) => $(X.C.wait(ms));
// a thing goes from one hand to another: both touch it for a moment
async function give(X, a, b, key, name, o = {}) {
  const from = a.held[key], side = o.side || "r";
  const [x, y] = handAt(b, side), [x0, y0] = handAt(a, from.o.side || "r");
  const t = thing(X, from.name, x0, y0 + sp(from.name).h / 2, { z: 9, mt: from.o.mt || key, now: true });
  unwear(a, key);
  await $(carry(X, t, x, y + sp(from.name).h / 2, o.ms || 700, o.lift || 0));
  wear(X, b, key, name || from.name, { side, mt: from.o.mt, ...o.wear });
  await wait(X, 220);
  t.el.remove();
  return true;
}
// take a thing that stands somewhere into a hand, or put it down there
async function take(X, t, a, key, name, o = {}) {
  const [x, y] = handAt(a, o.side || "r");
  await $(carry(X, t, x, y + t.h / 2, o.ms || 600, o.lift || 0));
  wear(X, a, key, name || t.el.dataset.mt, o);
  await wait(X, 220);
  t.el.remove();
  return true;
}
async function setOnto(X, a, key, x, y, o = {}) {
  const h = a.held[key], [x0, y0] = handAt(a, h.o.side || "r"), hh = sp(h.name).h;
  const t = thing(X, o.name || h.name, x0, y0 + hh / 2, { z: o.z, mt: h.o.mt || key, now: true });
  unwear(a, key);
  await $(carry(X, t, x, y, o.ms || 600, o.lift || 0));
  return t;
}
const nudge = (X, el, px = 3, ms = 400, n = 2) => X.run.fx(el.sq || el, [{ transform: "translate(0px,0px)" }, { transform: `translate(${px}px,0px)` }, { transform: `translate(${-px}px,0px)` }, { transform: "translate(0px,0px)" }], { duration: ms, iterations: n });
const hop = (X, a, px = 5, ms = 420, n = 2) => { const s = a.el.querySelector(".sq") || a.el; X.run.fx(s, [{ transform: "translateY(0px)" }, { transform: `translateY(${-px}px)` }, { transform: "translateY(0px)" }], { duration: ms, iterations: n }); };
// marks that rise from a head: a few letters, five pixels high, on a label
const GLYPHS = {
  h: ["#..", "#..", "###", "#.#", "#.#"], a: ["...", "##.", ".##", "#.#", "###"], k: ["#..", "#.#", "##.", "##.", "#.#"],
  m: [".....", ".....", "##.#.", "#.#.#", "#.#.#"], c: ["...", ".##", "#..", "#..", ".##"], r: ["...", "#.#", "##.", "#..", "#.."],
  e: ["...", ".#.", "#.#", "##.", ".##"], Z: ["###", "..#", ".#.", "#..", "###"], z: ["...", "###", ".#.", "#..", "###"],
  "!": ["#", "#", "#", ".", "#"], "?": ["##.", "..#", ".#.", "...", ".#."],
};
function word(text) {
  const parts = [...text].map((c) => GLYPHS[c]);
  const w = parts.reduce((n, g) => n + g[0].length + 1, 1), g = grid(w, 7);
  let x = 1;
  for (const rows of parts) {
    rows.forEach((row, y) => [...row].forEach((ch, i) => { if (ch === "#") g[y + 1][x + i] = "k"; }));
    x += rows[0].length + 1;
  }
  // a small white label behind, its corners cut
  for (let y = 0; y < 7; y++) for (let i = 0; i < w; i++) if (g[y][i] !== "k" && !((y === 0 || y === 6) && (i === 0 || i === w - 1))) g[y][i] = "W";
  return out(g);
}
const WORDS = lazyArt(Object.fromEntries(["ha", "khm!", "z", "Zzz", "creak!", "!", "?"].map((t) => [t, { frames: [word(t)], ring: false, pal: { k: "#1d2333", W: "#ffffff" } }])));
function mark(X, name, x, y, o = {}) {
  rise(X.run, X.run.stage, WORDS()[name], Math.round(x) + 6, Math.round(y) + 14, { up: 14, dx: 4, ms: o.ms || 1600, hold: 0.7 });
}
const ha = (X, ...list) => { for (const a of list) { const h = headAt(a); mark(X, "ha", h.x + a.d * 8, h.top - 10); } };

// past somebody who sits: behind the chair
async function behind(X, a, x, o = {}) {
  const z = a.el.style.zIndex;
  if (!X.front) X.front = chairFront(X);
  a.el.style.zIndex = 3;
  await $(walk(X, a, x, o));
  a.el.style.zIndex = z;
  return true;
}

// ---- the scenes: each is told whole; who is tied is free again at its end
const bench = (X, dx) => at(X, X.S.bench + dx);
const chairX = (X) => at(X, X.S.chair), tableX = (X) => at(X, X.S.table);
const freeEnd = (X) => Math.min(edgeR(X), at(X, X.box.data.w - 24));
const seatY = (X) => X.y - 13, topY = (X) => X.y - 17, lapY = (X) => X.y - 15;
const cat = (X, x, f = 0, d = -1, o = {}) => { const a = thing(X, "cat", x, o.y || X.y, { who: "cat", f, z: o.z || 7, mt: "cat" }); X.C.pose(a, f, d); a.carry = 2; return a; };
const catGo = async (X, a, x) => { await $(X.C.walk(a, null, x, 34)); X.C.pose(a, 0, a.d); return true; };
const chairFront = (X, z = 4) => thing(X, "chair", chairX(X), X.y, { z, now: true, mt: "chair-front" });
// the scarf stretched between two who walk side by side, GAP px apart, each with an end in a hand
const GAP = 52;
async function creep(X, lead, rear, x, o = {}) {
  await Promise.all([walk(X, lead, x, { arms: "lw", pose: "backHold", speed: 34, d: o.d }), walk(X, rear, x - lead.d * GAP, { arms: "rw", pose: "frontHold", speed: 34, d: o.d })]);
  return true;
}
function comeWithScarf(X, lead, rear, fromRear, d) {
  X.C.place(rear, fromRear, X.y, d); X.C.place(lead, fromRear + d * GAP, X.y, d);
  pose(X, lead, "backHold", d); pose(X, rear, "frontHold", d);
  for (const a of [lead, rear]) fade(X, a, 0, 1, 450);
  const band = stretched(X, rear, lead, { z: 6 });
  X.run.fx(band.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
  return band;
}
// the ankles of a seated figure, and the scarf round them with its bow (y: the floor it sits on)
const feetOf = (a) => [a.x + a.d * (a.pz.startsWith("sitTied") || a.pz === "sleepTied" || a.pz === "half" ? -8 : 2), a.y - 5];
const winding = (X, x, y = X.y, z = 8) => thing(X, "scarf_wrap", x, bowY(y, "scarf_wrap"), { z, mt: "wrap" });
const bowOn = (X, x, y = X.y, name = "scarf_bow", z = 9) => thing(X, name, x, bowY(y, name), { z, mt: "bow" });
function tieUp(X, x, y = X.y, name = "scarf_bow", z = 8) { return [winding(X, x, y, z), bowOn(X, x, y, name, z + 1)]; }
const untie = (X, t) => Promise.all(t.map((p) => away(X, p, 300)));
const shake = async (X, a, ms = 1100) => { nudge(X, a.el, 3, 220, Math.round(ms / 220)); return wait(X, ms); };
const eat = async (X, a, key, o = {}) => {
  const h = a.held[key], was = a.pz, seated = was.startsWith("sit");
  pose(X, a, seated ? "sitMouth" : "mouth"); await wait(X, 450);
  if (h) unwear(a, key);
  const hd = headAt(a);
  const c = thing(X, "cheeks", hd.x, hd.mouth + 4, { z: 9, now: true });
  await wait(X, 500); pose(X, a, was); X.C.place(c, headAt(a).x, headAt(a).mouth + 4, 1); await wait(X, 700);
  if (o.keep) return c;
  away(X, c, 300);
  return true;
};

const SCENES = {
  async catbed(X) {
    const scarf = thing(X, "scarf_flat", chairX(X) + 4, seatY(X) + 3, { z: 4, mt: "scarf" }), puss = cat(X, chairX(X) - 2, 1, 1, { y: seatY(X), z: 5 });
    await wait(X, 1800);
    const m = person(X, "mother", { speed: 34 });
    await $(enter(X, m, edgeR(X), -1));
    await $(walk(X, m, chairX(X) + 34, { d: -1, speed: 34 }));
    pose(X, m, "low", -1); await wait(X, 800);
    await Promise.all([carry(X, scarf, scarf.x + 12, scarf.y, 1400), carry(X, puss, puss.x + 12, puss.y, 1400), walk(X, m, m.x + 12, { pose: "low", d: -1, speed: 14 })]);
    pose(X, m, "lips", -1); await wait(X, 1200);
    pose(X, m, "low", -1); await wait(X, 600);
    const [hx, hy] = handAt(m, "r");
    await $(carry(X, puss, hx - 4, hy + 6, 700));
    pose(X, m, "up", -1);
    const [ux, uy] = handAt(m, "r");
    await $(carry(X, puss, ux - 6, uy + 6, 600));
    await $(take(X, scarf, m, "scarf", "scarf_folded", { side: "l", dy: 4 }));
    await wait(X, 500);
    pose(X, m, "low", -1);
    await $(carry(X, puss, chairX(X) - 2, seatY(X), 900));
    pose(X, m, "stand", -1); await wait(X, 900);
    await $(walk(X, m, edgeR(X), { d: 1, speed: 34 }));
    return away(X, m);
  },
  async packets(X) {
    const kids = [];
    const b = seat(X, person(X, "boy"), X.wide ? bench(X, -13) : chairX(X), "sitHold", 1, X.y);
    wear(X, b, "bag", "bagFull", { side: "l", mt: "bag" });
    let g = null;
    if (X.wide) { g = seat(X, person(X, "girl"), bench(X, 14), "sitHold", 1); wear(X, g, "bag", "bagFull", { mt: "bag" }); kids.push(g); }
    await wait(X, 1500);
    if (g) {
      const out = [];
      for (let i = 0; i < 3; i++) { pose(X, g, "sitReach"); await wait(X, 350); out.push(thing(X, "sweet", g.x - 8 + i * 8, lapY(X) + 4, { z: 9 })); pose(X, g, "sitHold"); await wait(X, 350); }
      pose(X, g, "sitDown"); await wait(X, 700); pose(X, g, "sitHold");
      for (const s of out) { await $(carry(X, s, handAt(g, "r")[0], handAt(g, "r")[1] + 3, 300)); away(X, s, 200); }
    }
    for (let i = 0; i < 3; i++) {
      pose(X, b, "sitDown"); await wait(X, 600);
      pose(X, b, "sitReach"); wear(X, b, "sweet", "sweet", { mt: "sweet" }); await wait(X, 500);
      pose(X, b, "sitMouth"); await wait(X, 500);
      await $(eat(X, b, "sweet")); pose(X, b, "sitHold");
    }
    pose(X, b, "sitDown"); await wait(X, 900);
    // turned over towards the window, away from the girl, its mouth down
    unwear(b, "bag"); pose(X, b, "sitPoint", -1); wear(X, b, "bag", "bagOver", { mt: "bag-over", dy: 3, z: 3 });
    await $(shake(X, b, 1500));
    await wait(X, 900);
    pose(X, b, "sitHold", 1); wear(X, b, "bag", "bag", { side: "l", mt: "bag" }); await wait(X, 700);
    const down_ = X.wide ? await setOnto(X, b, "bag", bench(X, -28), X.y - 14) : await setOnto(X, b, "bag", tableX(X), topY(X));
    pose(X, b, "sitCeil");
    await wait(X, 2600);
    return !!down_;
  },
  async toll(X) {
    const b = seat(X, person(X, "boy", { z: 7 }), X.wide ? bench(X, -11) : chairX(X), "sit", 1);
    const g = X.wide ? seat(X, person(X, "girl"), bench(X, 13), "sit", -1) : null;
    const kids = g ? [b, g] : [b];
    const gbag = g ? thing(X, "bagFull", bench(X, 32), X.y - 14, { mt: "bag" }) : null;
    const bbag = thing(X, "bag", X.wide ? bench(X, -30) : tableX(X), X.wide ? X.y - 14 : topY(X), { mt: "bag" });
    const mid = g ? (feetOf(b)[0] + feetOf(g)[0]) / 2 : feetOf(b)[0];
    await wait(X, 1200);
    const m = person(X, "mother"), fa = g ? person(X, "father") : null;
    const mx = g ? bench(X, 44) : chairX(X) + 34, fx = bench(X, -44);
    let band = null;
    if (fa) {
      band = comeWithScarf(X, fa, m, edgeR(X), -1);
      await $(creep(X, fa, m, mx - GAP));
      await $(walk(X, fa, fx, { d: -1, speed: 34, arms: "lw", pose: "backHold" }));
      band.el.remove(); pose(X, fa, "frontHold", 1); pose(X, m, "frontHold", -1);
      band = soft(X, () => [handEnd(fa, "r"), handEnd(m, "r")], { ends: true, z: 9, sag: 7 });
      await wait(X, 700);
      pose(X, fa, "kneelTie", 1); pose(X, m, "kneelTie", -1);
      await wait(X, 900);
    } else {
      X.C.place(m, edgeR(X), X.y, -1); wear(X, m, "scarf", "scarf_folded", { side: "l", dy: 4 }); await $(fade(X, m, 0, 1, 450));
      await $(walk(X, m, mx, { d: -1, speed: 34 })); pose(X, m, "kneelTie", -1); await wait(X, 600); unwear(m, "scarf");
    }
    // round all the ankles once, then the big bow
    const t = kids.map((k) => winding(X, feetOf(k)[0]));
    if (g) t.push(winding(X, mid));
    if (band) { band.el.remove(); }
    await wait(X, 900);
    pose(X, m, "kneelTie2", -1); await wait(X, 700);
    t.push(bowOn(X, mid, X.y, g ? "scarf_bowTwo" : "scarf_bow"));
    pose(X, m, "kneelOut", -1); if (fa) pose(X, fa, "kneel", 1);
    await wait(X, 1700);
    for (const k of kids) pose(X, k, "sitLift");
    for (const p of t) carry(X, p, p.x, p.y - 8, 350);
    ha(X, ...kids);
    await wait(X, 1600);
    for (const k of kids) pose(X, k, "sit");
    for (const p of t) await $(carry(X, p, p.x, p.y + 8, 120));
    if (g) {
      pose(X, g, "sitReach", 1); await $(take(X, gbag, g, "bag", "bagFull", { mt: "bag" }));
      pose(X, m, "kneelOut", -1); await wait(X, 500);
      await $(give(X, g, m, "bag", "bagFull"));
      pose(X, g, "sit", -1); pose(X, m, "kneelOut", -1); await wait(X, 600);
      nod(X.run, m, 600); await wait(X, 700);
      const p = await setOnto(X, m, "bag", m.x + 4, m.y - 4, { ms: 700 });
      await $(away(X, p, 400));
      pose(X, m, "kneel", -1);
    }
    // the boy's bag
    const d = fa ? -1 : 1, taker = fa || m, td = fa ? 1 : -1;
    pose(X, b, "sitReach", d); await $(take(X, bbag, b, "bag", "bag", { mt: "bag" }));
    pose(X, taker, "kneelOut", td); await wait(X, 500);
    await $(give(X, b, taker, "bag", "bagOpen"));
    pose(X, b, "sit", d); await wait(X, 500);
    pose(X, taker, "up", td); wear(X, taker, "bag", "bagOver", { mt: "bag-over" });
    await $(shake(X, taker, 1400));
    await wait(X, 500);
    pose(X, taker, "kneelOut", td); wear(X, taker, "bag", "bagOpen", { mt: "bag-empty" });
    await wait(X, 500);
    pose(X, b, "sitCeil", d);
    await wait(X, 1800);
    // the empty bag laid on the bench between the children
    const empty = await setOnto(X, taker, "bag", X.wide ? bench(X, 1) : tableX(X), X.wide ? X.y - 14 : topY(X), { name: "bagEmpty" });
    // the hug: arms open, he leans over, the arms go round his neck
    pose(X, b, "sitUp", d); await wait(X, 900);
    const home = taker.x;
    pose(X, taker, "kneel", td);
    await $(carry(X, taker, b.x - td * 22, taker.y, 600));
    pose(X, b, "hugNeck", d);
    await wait(X, 2400);
    pose(X, b, "sitUp", d);
    await $(carry(X, taker, home, taker.y, 500)); pose(X, b, "sit", d);
    pose(X, m, "kneelPull", -1); await wait(X, 500);
    await $(untie(X, t));
    wear(X, m, "scarf", "scarf_folded", { side: "l", dy: 4 });
    pose(X, m, "stand", -1);
    for (const k of kids) { pose(X, k, "stand", 1); hop(X, k, 8, 420, 2); }
    ha(X, ...kids);
    await wait(X, 1100);
    const all = fa ? [m, g, b, fa] : [m, b];
    const goers = all.map((a, i) => (async () => { await wait(X, i * 150); return goOut(X, a, edgeR(X)); })());
    await Promise.all(goers);
    return away(X, empty);
  },
  async freed(X) {
    const v = X.wx.hot ? "hotbare" : "bare";
    const b = seat(X, person(X, "boy", { v, z: 7 }), X.wide ? bench(X, -6) : chairX(X), "sitHold", 1);
    wear(X, b, "sock", "sock", { mt: "sock" });
    await wait(X, 1600);
    pose(X, b, "sitLift"); await wait(X, 900); pose(X, b, "sitHold");
    const m = person(X, "mother", { speed: 36 });
    wear(X, m, "scarf", "scarf_folded", { dy: 4 });
    await $(enter(X, m, edgeR(X), -1));
    await $(walk(X, m, b.x + 46, { d: -1 }));
    pose(X, b, "sitMouth"); mark(X, "khm!", b.x - 8, headAt(b).top - 14); await $(shake(X, b, 900));
    pose(X, b, "sitHold");
    await $(walk(X, m, b.x + 32, { d: -1 }));
    pose(X, m, "low", -1); await wait(X, 900);
    pose(X, m, "kneelTie", -1); await wait(X, 600); unwear(m, "scarf");
    const t = tieUp(X, feetOf(b)[0]);
    await wait(X, 1200);
    pose(X, b, "sitReach"); pose(X, m, "kneelOut", -1); await wait(X, 500);
    await $(give(X, b, m, "sock", "sockHand", { side: "l" }));
    pose(X, b, "sit"); pose(X, m, "upL", -1);
    await wait(X, 400); ha(X, m, b); await $(shake(X, m, 900)); await wait(X, 800);
    pose(X, m, "kneelTie", -1); await wait(X, 500);
    await $(untie(X, t));
    wear(X, m, "scarf", "scarf_folded", { dy: 4 });
    await wait(X, 600);
    // out hand in hand: the sock on her hand behind, the scarf over the one in front
    pose(X, m, "lead", 1); pose(X, b, "stand", 1);
    await $(walk(X, b, m.x - 26, { d: 1 }));
    pose(X, b, "led", 1);
    await wait(X, 900);
    const end = edgeR(X);
    await Promise.all([walk(X, m, end, { speed: 36, d: 1, pose: "lead" }), walk(X, b, end - 26, { speed: 36, d: 1, pose: "led" })]);
    await Promise.all([away(X, m), away(X, b)]);
    return true;
  },
  async teddy(X) {
    const ted = thing(X, "teddy", chairX(X), X.y - 6, { z: 4 });
    const ankles = X.y - 6, side = chairX(X) - 34;
    const b = person(X, "boy", { z: 6 });
    seat(X, b, side, "hold", 1);
    wear(X, b, "scarf", "scarf_folded", { dy: 4 });
    await wait(X, 1000);
    await $(walk(X, b, chairX(X) - 26, { d: 1, pose: "hold" }));
    pose(X, b, "kneelTie", 1); await wait(X, 900); unwear(b, "scarf");
    const t = tieUp(X, ted.x, ankles);
    await wait(X, 1400);
    pose(X, b, "stand", 1); await $(walk(X, b, side, { d: 1 }));
    pose(X, b, "reach", 1); await wait(X, 2600);
    pose(X, b, "fold", 1); await $(shake(X, b, 700)); await wait(X, 800);
    const g = person(X, "girl", { z: 6 });
    wear(X, g, "cake", "cake", { mt: "cake" });
    await $(enter(X, g, edgeR(X), -1, "reach"));
    await $(walk(X, g, chairX(X) + 26, { d: -1, pose: "reach" }));
    pose(X, g, "kneelOut", -1); await wait(X, 500);
    // she puts it into the teddy's lap with her own hand
    const cake = await setOnto(X, g, "cake", ted.x + 2, X.y - 17, { z: 8, ms: 800 });
    await wait(X, 300);
    pose(X, g, "stand", -1); await wait(X, 800);
    pose(X, b, "reach", 1); await $(walk(X, b, chairX(X) - 24, { d: 1, pose: "reach" }));
    await $(take(X, cake, b, "cake", "cake", { mt: "cake" }));
    pose(X, b, "low", 1); bob(X.run, b, [0, 5, 0], 900); await wait(X, 1100);
    await $(eat(X, b, "cake"));
    pose(X, b, "kneelPull", 1); await wait(X, 600);
    await $(untie(X, t));
    wear(X, b, "scarf", "scarf_folded", { dy: 4 }); pose(X, b, "stand", 1);
    await wait(X, 1800);
    await Promise.all([goOut(X, g, edgeR(X)), away(X, b)]);
    return away(X, ted);
  },
  async plan(X) {
    const m = seat(X, person(X, "mother"), chairX(X), "sitHold", 1);
    wear(X, m, "sock", "sock", { mt: "mending" }); wear(X, m, "needle", "needle", { dx: 6, mt: "needle" });
    const b = X.wide ? seat(X, person(X, "boy", { z: 6 }), bench(X, -19), "sitPoint", 1) : person(X, "boy", { z: 6 });
    const g = X.wide ? seat(X, person(X, "girl", { z: 6 }), bench(X, 19), "sitPoint", -1) : null;
    if (!g) seat(X, b, at(X, X.S.side), "kneelOut", 1, X.y);
    let band = g ? soft(X, () => [handEnd(b, "r"), handEnd(g, "r")], { ends: true, z: 8, mt: "scarf" }) : null;
    let sc = g ? null : thing(X, "scarf_flat", b.x + 16, X.y, { z: 8, mt: "scarf" });
    await wait(X, 1200);
    for (let i = 0; i < 2; i++) { bob(X.run, m, [0, 2, 0], 600); pose(X, b, g ? "sitHold" : "kneelTie", 1); if (g) pose(X, g, "sitHold", -1); await wait(X, 800); pose(X, b, g ? "sitPoint" : "kneelOut", 1); if (g) pose(X, g, "sitPoint", -1); await wait(X, 800); }
    let fold;
    if (g) {
      // end to end: the two hands meet, and it lies folded in the boy's lap
      const home = g.x;
      await $(carry(X, g, b.x + 28, g.y, 900));
      await wait(X, 700);
      band.el.remove();
      fold = thing(X, "scarf_lap", b.x + 4, X.y - 13, { z: 9, mt: "scarf-folded" });
      await $(carry(X, g, home, g.y, 800));
      pose(X, b, "sitHold", 1); pose(X, g, "sitPoint", 1); await wait(X, 1600);
      pose(X, g, "sitLips", -1); await wait(X, 1600);
      pose(X, b, "sitBoth", 1); await $(shake(X, b, 800)); await wait(X, 900);
      pose(X, b, "sitLow", 1); pose(X, g, "sitLow", -1);
    } else {
      pose(X, b, "kneelTie", 1); await wait(X, 800);
      await $(away(X, sc, 300));
      fold = thing(X, "scarf_folded", b.x + 14, X.y, { z: 9, mt: "scarf-folded" });
      await wait(X, 900);
    }
    // pushed under the seat: the plank stands before it
    thing(X, g ? "plank" : "chair", g ? at(X, X.S.bench) : chairX(X), g ? X.y - 8 : X.y, { z: 4, now: true, mt: "front" });
    const ux = g ? (b.x + g.x) / 2 : chairX(X) - 2;
    const under = thing(X, "scarf_under", fold.x, fold.y, { z: 9, mt: "scarf-folded" });
    await $(away(X, fold, 250));
    under.el.style.zIndex = 3;
    await $(carry(X, under, g ? under.x : b.x + 14, X.y, 600));
    await $(carry(X, under, ux, X.y, 800));
    await wait(X, 600);
    pose(X, m, "sitBack", 1);
    pose(X, b, g ? "sitKnees" : "kneel", 1); if (g) pose(X, g, "sitKnees", -1);
    await wait(X, 2800);
    pose(X, m, "sitHold", 1);
    await wait(X, 1800);
    return true;
  },
  async corner(X) {
    const b = seat(X, person(X, "boy", { v: "night" }), chairX(X), "sleep", 1);
    wear(X, b, "scarf", "scarf_end", { side: "r", dy: 6, mt: "fist-end" });
    const rest_ = thing(X, "scarf_flat", chairX(X) + 20, X.y, { mt: "scarf" });
    const z = () => mark(X, "z", b.x + 8, headAt(b).top - 6);
    z(); await wait(X, 1500);
    const m = person(X, "mother", { v: "night", speed: 34 });
    await $(enter(X, m, edgeR(X), -1));
    await $(walk(X, m, chairX(X) + 38, { d: -1 }));
    z(); pose(X, m, "low", -1); await wait(X, 1200);
    pose(X, m, "mouth", -1); await $(shake(X, m, 900)); await wait(X, 900);
    pose(X, m, "low", -1); await $(take(X, rest_, m, "rest", "scarf_flat", { mt: "scarf" }));
    pose(X, m, "hold", -1); await $(walk(X, m, chairX(X) + 28, { d: -1, pose: "hold" }));
    const over = await setOnto(X, m, "rest", chairX(X) + 2, X.y - 6, { name: "scarf_blanket", z: 7, ms: 900 });
    pose(X, m, "low", -1); z(); await wait(X, 1400);
    pose(X, m, "stand", -1);
    await $(walk(X, m, edgeR(X), { d: 1, speed: 34 }));
    await $(away(X, m));
    z(); await wait(X, 1600);
    return !!over;
  },
  async baked(X) {
    const puss = cat(X, tableX(X) - 30, 0, 1);
    const m = person(X, "mother", { speed: 34 });
    wear(X, m, "plate", "plate5", { at: [12, -22], mt: "plate" });
    wear(X, m, "cloth", "cloth", { side: "l", dy: 6, mt: "cloth" });
    await $(enter(X, m, edgeR(X), -1, "hold"));
    await $(walk(X, m, tableX(X) + 20, { d: -1, pose: "hold" }));
    await wait(X, 700);
    unwear(m, "plate");
    const pl = thing(X, "plate5", m.x - 12, X.y - 18, { now: true, mt: "plate", z: 6 });
    await $(carry(X, pl, tableX(X), topY(X), 900));
    await wait(X, 600);
    pose(X, m, "reach", -1);
    const cl = await setOnto(X, m, "cloth", tableX(X), topY(X) - 1, { z: 7, ms: 900, lift: 14 });
    await $(away(X, cl, 250)); pl.el.dataset.mt = "plate-covered";
    X.C.swap(pl, sp("plateCloth"));
    pose(X, m, "low", -1); await wait(X, 1600);
    for (let i = 0; i < 4; i++) { pose(X, m, i % 2 ? "rub" : "hold", -1); await wait(X, 300); }
    await $(walk(X, m, edgeR(X) - 10, { d: 1, speed: 30 }));
    // it stands up on its hind feet to nose at the cloth
    await $(carry(X, puss, tableX(X) - 20, X.y, 700)); X.C.pose(puss, 8, 1);
    nudge(X, puss.el, 2, 500, 2); await wait(X, 1100);
    pose(X, m, "back", 1); await wait(X, 300);
    X.C.pose(puss, 0, 1); await $(carry(X, puss, tableX(X) - 30, X.y, 500));
    await wait(X, 1300);
    await $(goOut(X, m, edgeR(X)));
    return wait(X, 1200);
  },
  async tiptoe(X) {
    const m = seat(X, person(X, "mother"), chairX(X), "sitHold", 1);
    wear(X, m, "wool", "wool", { mt: "wool", dx: -2 });
    const b = person(X, "boy", { z: 3 }), g = X.wide ? person(X, "girl", { z: 3 }) : null;
    const stop = X.wide ? bench(X, 10) : chairX(X) - 26;
    await wait(X, 1000);
    let band = null;
    if (g) { band = comeWithScarf(X, b, g, edgeL(X), 1); await $(creep(X, b, g, stop + 14)); }
    else { wear(X, b, "scarf", "scarf_folded", { dy: 3 }); await $(enter(X, b, edgeL(X), 1, "hold")); await $(walk(X, b, stop, { pose: "hold", speed: 34, d: 1 })); }
    pose(X, b, "one", 1); mark(X, "creak!", b.x + 10, headAt(b).top - 16, { ms: 1900 });
    await wait(X, 1900);
    unwear(m, "wool"); const ball = thing(X, "wool", m.x + 4, lapY(X) + 4, { z: 7, now: true });
    pose(X, m, "sitYawn", 1);
    const bf = thing(X, g ? "bench" : "chair", g ? at(X, X.S.bench) : chairX(X), X.y, { z: 4, now: true, mt: "front" });
    if (g) m.el.style.zIndex = 5;
    else { m.el.style.zIndex = 6; }
    if (g) band.el.remove();
    const cr = g ? [[b, bench(X, 14)], [g, bench(X, -14)]] : [[b, chairX(X)]];
    // up behind the armchair's back and down again: cut along its upper edge,
    // so that only the top of his head shows over it
    const rise = (a, up) => {
      const cut = (d) => `inset(0 0 ${a.h - 2 - d}px 0)`, from = up ? 0 : PEEK, to = up ? PEEK : 0;
      a.el.style.clipPath = cut(to);
      X.run.fx(a.el, [{ clipPath: cut(from) }, { clipPath: cut(to) }], { duration: 600, easing: "ease-in-out" });
      return carry(X, a, a.x, X.y - to, 600);
    };
    if (g) await Promise.all(cr.map(([a, x]) => (async () => { await $(walk(X, a, x, { d: 1, speed: 50 })); pose(X, a, "kneel", 1); return carry(X, a, a.x, X.y - (a === g ? 9 : 11), 200); })()));
    else {
      await $(walk(X, b, chairX(X) - 10, { d: 1, speed: 50 })); pose(X, b, "kneel", 1);
      await $(fade(X, b, 1, 0, 250));
      b.el.style.clipPath = `inset(0 0 ${b.h - 2}px 0)`; b.el.style.opacity = 1;
      await $(rise(b, true));
    }
    await wait(X, 1800);
    pose(X, m, "sitHold", 1); await $(away(X, ball, 150)); wear(X, m, "wool", "wool", { mt: "wool", dx: -2 });
    await wait(X, 500);
    pose(X, m, "sitMouth", 1); wear(X, m, "wool", "wool", { mt: "wool", dx: 2, dy: 2 });
    await $(shake(X, m, 1400)); await wait(X, 800);
    pose(X, m, "sitHold", 1);
    if (g) for (const [a] of cr) X.C.place(a, a.x, X.y, 1);
    if (g) { pose(X, b, "backHold", 1); pose(X, g, "frontHold", 1); stretched(X, g, b, { z: 3 }); await $(creep(X, b, g, b.x + 16)); }
    else {
      await $(rise(b, false));
      await $(fade(X, b, 1, 0, 1)); b.el.style.clipPath = "";
      await $(fade(X, b, 0, 1, 250));
      await $(walk(X, b, chairX(X) - 36, { pose: "hold", d: 1 }));
    }
    await wait(X, 1800);
    return !!bf;
  },
  async mother(X) {
    const m = seat(X, person(X, "mother"), chairX(X), "sit", 1);
    const plate = thing(X, "plate5", tableX(X), topY(X), { mt: "plate" });
    const puss = X.wide ? cat(X, X.wx.storm ? at(X, X.S.bench) : freeEnd(X), X.wx.storm ? 7 : 0, -1, { z: X.wx.storm ? 2 : 7 }) : null;
    await wait(X, 1400);
    const b = person(X, "boy", { z: 7 }), g = X.wide ? person(X, "girl", { z: 3 }) : null;
    let t = null;
    const front = chairFront(X);
    let band = null;
    if (g) {
      band = comeWithScarf(X, g, b, edgeL(X), 1);
      await $(creep(X, g, b, chairX(X) - 32));
      // she goes round behind the chair with her end
      band.el.style.zIndex = 3;
      await $(walk(X, g, chairX(X) + 30, { d: 1, speed: 40, arms: "lw", pose: "backHold" }));
      band.el.remove();
      pose(X, g, "frontHold", -1);
      band = soft(X, () => [handEnd(b, "r"), handEnd(g, "r")], { ends: true, z: 3, sag: 6 });
      g.el.style.zIndex = 7;
      await $(walk(X, b, chairX(X) - 30, { d: 1, arms: "rw", pose: "frontHold" }));
      band.el.style.zIndex = 8;
      pose(X, b, "kneelTie", 1); pose(X, g, "kneelTie", -1);
      await wait(X, 900);
      band.el.remove();
    } else {
      wear(X, b, "scarf", "scarf_folded", { dy: 3 }); await $(enter(X, b, edgeL(X), 1, "hold"));
      await $(walk(X, b, chairX(X) - 30, { pose: "hold", speed: 34, d: 1 })); pose(X, b, "kneelTie", 1); await wait(X, 500); unwear(b, "scarf");
    }
    const wrap = winding(X, feetOf(m)[0]);
    await wait(X, 900);
    pose(X, b, "kneelTie2", 1); await wait(X, 600); pose(X, b, "kneelTie", 1); await wait(X, 600); pose(X, b, "kneelTie2", 1); await wait(X, 500);
    t = [wrap, bowOn(X, feetOf(m)[0], X.y, "scarf_bowBig")];
    pose(X, b, "kneel", 1); if (g) pose(X, g, "kneel", -1);
    await wait(X, 700);
    pose(X, m, "sitUp"); mark(X, "!", m.x + 14, headAt(m).top - 12);
    await wait(X, 2200);
    for (const pz of ["sitDown", "sitCeil", "sitTurn"]) { pose(X, m, pz, 1); mark(X, "?", m.x - 4, headAt(m).top - 14, { ms: 1100 }); await wait(X, 1250); }
    pose(X, m, "sit", 1);
    pose(X, b, "reach", 1); if (g) pose(X, g, "reach", -1);
    await wait(X, 800);
    pose(X, m, "sitLaugh"); ha(X, m); await $(shake(X, m, 1000)); await wait(X, 700);
    let n = 5;
    const serve = async (to, key, name) => {
      n--;
      pose(X, m, "sitReach", 1);
      const c = thing(X, "cake", tableX(X) - 4, topY(X) - 6, { z: 9, now: true, mt: "cake" });
      X.C.swap(plate, sp(`plate${n}`));
      await $(take(X, c, m, key, "cake", { mt: "cake" }));
      const d = to.x < m.x ? -1 : 1;
      pose(X, m, "sitReach", d); pose(X, to, "reach", -d);
      await $(give(X, m, to, key, "cake", { wear: { mt: "cake" } }));
      pose(X, m, "sit", 1);
      return true;
    };
    if (g) await $(serve(g, "cake", "cake"));
    await $(serve(b, "cake", "cake"));
    // his cheeks are still full when the second one comes into his hand
    const full = await eat(X, b, "cake", { keep: true });
    pose(X, b, "reach", 1); await wait(X, 300);
    await $(serve(b, "second", "cake"));
    pose(X, b, "hold", 1); await wait(X, 1400);
    await $(away(X, full, 300));
    const opener = g || b;
    if (g) await $(eat(X, g, "cake"));
    pose(X, opener, "kneelPull", g ? -1 : 1); await wait(X, 700);
    await $(untie(X, t));
    pose(X, opener, "stand", g ? -1 : 1);
    neck(X, opener);
    await wait(X, 1000);
    pose(X, m, "stand", 1);
    pose(X, b, "stand", 1);
    await Promise.all([walk(X, b, m.x - 18, { d: 1, pose: "reach" }), g ? walk(X, g, m.x + 18, { d: -1, pose: "reach" }) : wait(X, 1)]);
    pose(X, m, "wide", 1); ha(X, m);
    await wait(X, 2600);
    return away(X, front, 10);
  },
  async neighbour(X) {
    const b = person(X, "boy", { z: 7 }), g = X.wide ? person(X, "girl", { z: 7 }) : null;
    const kids = g ? [b, g] : [b];
    if (g) { seat(X, b, bench(X, -15), "sitKnees", 1); seat(X, g, bench(X, 14), "sitKnees", 1); }
    else seat(X, b, at(X, X.S.side), "kneel", 1);
    const hid = kids.map((k) => thing(X, "scarf_end", k.x - 13, k.y - 3, { z: 2, mt: "hidden" }));
    // in a storm the cat keeps under the bench
    const under = X.wide && X.wx.storm;
    const puss = X.wide ? cat(X, under ? at(X, X.S.bench) : tableX(X) + 32, under ? 7 : 0, under ? 1 : -1, { z: under ? 2 : 7 }) : null;
    await wait(X, 1200);
    const n = person(X, "neighbour", { speed: 48, z: 5 });
    wear(X, n, "basket", "basket", { side: "r", dy: 8, mt: "basket" });
    await $(enter(X, n, edgeR(X), -1));
    // short of the cat, so that the hand that brushes is seen
    await $(walk(X, n, freeEnd(X) - (puss && !under ? 46 : 14), { d: -1 }));
    const v = n.v, sheet = (to) => { n.v = to; X.C.swap(n, sp(to ? `neighbour_${to}` : "neighbour")); n.el.dataset.look = to || "day"; pose(X, n, n.pz); };
    const stroke = async (a_, b_, times) => { for (let i = 0; i < times; i++) { pose(X, n, a_, -1); await wait(X, 350); pose(X, n, b_, -1); await wait(X, 350); } return true; };
    // the free hand brushes the snow off, or smooths the hair down
    if (X.wx.snow) { await $(stroke("brush", "brush2", 3)); sheet(X.wx.freezing ? "frost" : "hood"); pose(X, n, "stand", -1); await wait(X, 500); }
    if (X.wx.windy && !X.wx.wet && !X.wx.snow && v === "wind") { await $(stroke("smooth", "smooth2", 3)); sheet(""); pose(X, n, "stand", -1); await wait(X, 400); }
    await $(walk(X, n, chairX(X), { d: -1 }));
    pose(X, n, "sitHold", -1); wear(X, n, "basket", "basket", { at: [1, -20], mt: "basket" });
    if (/hood|snow|frost/.test(v)) { await wait(X, 500); pose(X, n, "sitHood", -1); await wait(X, 700); sheet(X.wx.freezing ? "nose" : ""); pose(X, n, "sitHold", -1); }
    await wait(X, 500);
    for (const h of hid) away(X, h, 300);
    for (const k of kids) pose(X, k, "stand", 1);
    if (g) await Promise.all([walk(X, b, chairX(X) - 30, { d: 1 }), behind(X, g, chairX(X) + 30, { d: -1 })]);
    else await $(walk(X, b, chairX(X) - 30, { d: 1 }));
    pose(X, b, "kneelTie", 1); if (g) pose(X, g, "kneelTie", -1);
    await wait(X, 900);
    const t = tieUp(X, feetOf(n)[0]);
    await wait(X, 800);
    pose(X, b, "kneel", 1); if (g) pose(X, g, "kneel", -1);
    pose(X, n, "sitDown", -1); await wait(X, 900);
    pose(X, n, "sitUp", -1); await wait(X, 800); pose(X, n, "sitLaugh", -1); ha(X, n); await $(shake(X, n, 800));
    pose(X, n, "sitHold", -1); await wait(X, 300);
    wear(X, n, "basket", "basket5", { at: [1, -20], mt: "basket-open" });
    wear(X, n, "lid", "cloth", { side: "l", mt: "cloth" });
    pose(X, n, "sitHold", -1); await wait(X, 800);
    const hand = async (to, left) => {
      const d = to.x < n.x ? -1 : 1;
      pose(X, n, "sitReach", d); wear(X, n, "cake", "cake", { mt: "cake" });
      wear(X, n, "basket", `basket${left}`, { at: [1, -20], mt: "basket-open" });
      pose(X, to, "kneelOut", -d); await wait(X, 300);
      await $(give(X, n, to, "cake", "cake", { wear: { mt: "cake" } }));
      pose(X, n, "sitHold", -1);
      return true;
    };
    if (g) await $(hand(g, 3));
    await $(hand(b, 3));
    await $(eat(X, b, "cake"));
    if (puss) {
      // the girl goes round behind the chair, out of the cat's way
      if (g) { pose(X, g, "stand", -1); await $(behind(X, g, chairX(X) - 60, { d: -1, speed: 70 })); pose(X, g, "kneel", 1); }
      if (under) puss.el.style.zIndex = 7;
      await $(catGo(X, puss, chairX(X) + 40));
      X.C.pose(puss, 0, -1);
      pose(X, n, "sitLow", 1); wear(X, n, "cake", "cake", { mt: "cake", dx: 3 });
      await wait(X, 500);
      X.C.pose(puss, 5, -1); nudge(X, puss.el, 2, 300, 3); await wait(X, 1100);
      X.C.pose(puss, 0, 1); await wait(X, 900);
      pose(X, b, "kneelOut", 1); await $(give(X, n, b, "cake", "cake", { wear: { mt: "cake" } }));
      await $(eat(X, b, "cake"));
    }
    if (g) {
      if (puss) await $(behind(X, g, chairX(X) + 30, { d: -1, speed: 70 }));
      pose(X, g, "kneel", -1);
      await $(eat(X, g, "cake"));
    }
    const opener = g || b;
    pose(X, opener, "kneelPull", g ? -1 : 1); await wait(X, 600);
    await $(untie(X, t));
    wear(X, opener, "scarf", "scarf_folded", { dy: 3, mt: "scarf" });
    pose(X, n, "sitHold", -1); unwear(n, "lid");
    wear(X, n, "basket", "basket2c", { at: [1, -20], mt: "basket" });
    await wait(X, 800);
    pose(X, n, "stand", 1); wear(X, n, "basket", "basket2c", { side: "r", dy: 8, mt: "basket" });
    await $(walk(X, n, edgeR(X) - 8, { d: 1 }));
    pose(X, n, "waveL", -1); await wait(X, 300); pose(X, n, "waveL", 1); await wait(X, 600);
    await $(away(X, n));
    return wait(X, 500);
  },
  async lunch(X) {
    const w = X.wide, tx = at(X, w ? 152 : 112), top = X.y - 28;
    const gx = tx - (w ? 87 : 56);
    // the grandmother's seat at the table's end
    thing(X, "stool", gx, X.y, { z: 3, now: true, mt: "stool" });
    const gm = person(X, "granny", { z: 4 });
    seat(X, gm, gx, "sideSit", 1);
    const fa = w ? seat(X, person(X, "father", { z: 3 }), tx - 34, "sit", 1, X.y - 6) : null;
    const g = w ? seat(X, person(X, "girl", { z: 3 }), tx + 6, "sit", 1, X.y - 8) : null;
    const cloth = thing(X, w ? "big" : "short", tx, X.y, { z: 5, mt: "cloth-front", now: true });
    const on = (name, dx, o = {}) => thing(X, name, tx + dx, top + (o.dy || 0), { z: 6, ...o });
    let bowl;
    if (w) { for (const dx of [-30, -8, 14, 62]) on("dish", dx, { dy: 2 }); on("loaf", -20, { dy: -3 }); on("pot", 40); bowl = on("apples", -60); }
    else { on("soup", -4, { dy: 2 }); on("soup", 26, { dy: 2 }); bowl = on("apples", -30); }
    if (w) thing(X, "stool", tx + 92, X.y, { z: 3, now: true, mt: "stool-empty" });
    // two thin wisps rise from the pot
    const wisp = (i) => {
      if (!cloth.el.isConnected) return;
      const s_ = document.createElement("div");
      s_.dataset.mt = "steam";
      s_.style.cssText = `position:fixed;left:${tx + 34 + (i % 2) * 10}px;top:${top - 34}px;width:8px;height:18px;z-index:12;pointer-events:none`;
      s_.innerHTML = `<svg width="8" height="18" style="display:block;overflow:visible"><path d="M4 18 q-5 -4 0 -9 q5 -5 0 -9" fill="none" stroke="#8fa6bd" stroke-width="3" stroke-linecap="round"/><path d="M4 18 q-5 -4 0 -9 q5 -5 0 -9" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/></svg>`;
      X.marks.add(s_); X.run.stage.appendChild(s_);
      X.run.fx(s_, [{ transform: "translate(0px,4px)", opacity: 0 }, { opacity: 0.9, offset: 0.3 }, { transform: "translate(3px,-10px)", opacity: 0 }], { duration: 1800, fill: "both" }).finished.then(() => s_.remove(), () => s_.remove());
      X.run.later(700, () => wisp(i + 1));
    };
    if (w) wisp(0);
    let m = null;
    if (w) {
      // at the table's other end, the ladle from the pot to a plate
      m = seat(X, person(X, "mother", { z: 7 }), tx + 76, "ladleUp", -1);
      wear(X, m, "ladle", "ladle", { mt: "ladle", dx: 4, dy: 4 });
      for (let i = 0; i < 2; i++) { pose(X, m, "ladleDown", -1); await wait(X, 800); pose(X, m, "ladleUp", -1); await wait(X, 700); }
    }
    pose(X, gm, "sideSpoon", 1); wear(X, gm, "spoon", "spoon", { dx: 8, mt: "spoon" });
    await wait(X, 900);
    pose(X, gm, "sideSit", 1); wear(X, gm, "spoon", "spoon", { dx: 8, mt: "spoon" });
    if (w) wear(X, fa, "spoon", "spoon", { dx: 6, mt: "spoon" });
    await wait(X, 600);
    // the boy: the cloth's edge goes up, his head comes out, and he goes under again
    nudge(X, cloth.el, 3, 320, 3); await wait(X, 1100);
    const bx = tx + (w ? -12 : 8);
    const hole = thing(X, "under", bx, X.y, { z: 7, mt: "lifted-hem" });
    const peek = thing(X, "peek", bx - 2, X.y, { z: 8, mt: "peek" });
    const end = thing(X, "scarf_end", bx + 12, X.y, { z: 9, mt: "scarf-end" });
    await wait(X, 3000);
    const fall = thing(X, "drop", bx + 2, top + 8, { z: 10, mt: "cloth-falls", now: true });
    await $(carry(X, fall, bx + 2, X.y, 600));
    peek.el.remove(); hole.el.remove(); end.el.remove();
    await $(away(X, fall, 300));
    await wait(X, 600);
    pose(X, gm, "sideSpoon", 1); wear(X, gm, "spoon", "spoon", { dx: 8, mt: "spoon" }); mark(X, "?", gm.x + 4, headAt(gm).top - 12); await wait(X, 1700);
    // she lifts the edge and looks: her feet, the red bow
    pose(X, gm, "sideLift", 1); unwear(gm, "spoon");
    const spoon = thing(X, "spoon", tx - (w ? 34 : 14), top + 1, { z: 8, now: true });
    const fx = gm.x + 19;
    const lift = thing(X, "under", fx + 10, X.y, { z: 6, mt: "lifted" });
    gm.el.style.zIndex = 7;
    const t = tieUp(X, fx, X.y, "scarf_bowSmall", 9);
    await wait(X, 2200);
    pose(X, gm, "sideLaugh", 1); ha(X, gm); await $(shake(X, gm, 900)); await wait(X, 700);
    // the apple from the bowl, held down under the edge
    pose(X, gm, "sideSpoon", 1);
    await wait(X, 300);
    const ap = thing(X, "apple", handAt(gm, "r")[0] + 2, top - 6, { z: 12, now: true, mt: "apple" });
    X.C.swap(bowl, sp("apples3"));
    await $(take(X, ap, gm, "apple", "apple", { mt: "apple" }));
    await wait(X, 500);
    pose(X, gm, "sideLow", 1); await wait(X, 900);
    const [ax, ay] = handAt(gm, "r");
    const hd = thing(X, "hand", ax + 24, ay + 8, { z: 11, mt: "small-hand" });
    await $(carry(X, hd, ax + 7, ay + 6, 700));
    await wait(X, 900);
    unwear(gm, "apple");
    X.C.swap(hd, sp("handApple"));
    pose(X, gm, "sideLift", 1);
    await wait(X, 900);
    await $(carry(X, hd, ax + 24, ay + 9, 800));
    await $(away(X, hd));
    await Promise.all([untie(X, t), away(X, lift)]);
    // he comes out beside her with the apple and the scarf
    const b = person(X, "boy", { z: 9 });
    wear(X, b, "apple", "apple", { mt: "apple" }); wear(X, b, "scarf", "scarf_folded", { side: "l", dy: 4 });
    seat(X, b, gm.x + (w ? 62 : 56), "kneel", -1);
    await wait(X, 600);
    pose(X, b, "offer", -1); hop(X, b, 6, 420, 2);
    pose(X, gm, "sideFree", 1);
    await wait(X, 1200);
    pose(X, gm, "sideLaugh", 1); gm.el.style.zIndex = 8;
    if (fa) {
      // he comes behind her and lays an arm round her shoulders
      fa.el.style.zIndex = 6; unwear(fa, "spoon"); pose(X, fa, "stand", -1);
      await $(carry(X, fa, fa.x, X.y, 250));
      await $(walk(X, fa, gm.x + 18, { d: -1 }));
      pose(X, fa, "arm", -1);
      const [hx, hy] = handAt(fa, "r");
      thing(X, "hand", gm.x - 7, hy + 9, { z: 10, mt: "arm-round" });
    }
    ha(X, ...[gm, b, g, m].filter(Boolean));
    if (g) pose(X, g, "sitLaugh", -1);
    if (m) pose(X, m, "laugh", -1);
    await wait(X, 3400);
    return !!spoon;
  },
  async half(X) {
    const m = person(X, "mother");
    const stool = thing(X, "stool", chairX(X) + 12, X.y, { z: 4, mt: "stool" });
    seat(X, m, chairX(X) - 2, "sitFree", 1); pose(X, m, "sitFree", 1);
    m.pz = "lean"; X.C.pose(m, F.lean, 1);
    const z = () => mark(X, "z", m.x + 10, headAt(m).top - 6);
    const plate = thing(X, "plate1", tableX(X), topY(X), { mt: "plate" });
    const b = person(X, "boy", { speed: 40, z: 8 });
    z(); await wait(X, 800);
    await $(enter(X, b, edgeR(X), -1));
    await $(walk(X, b, tableX(X) + 20, { d: -1 }));
    pose(X, b, "low", -1); await wait(X, 900); pose(X, b, "back", -1); await wait(X, 100); pose(X, b, "ceil", 1); pose(X, b, "stand", -1); await wait(X, 1100); pose(X, b, "low", -1); await wait(X, 900);
    pose(X, b, "reach", -1);
    X.C.swap(plate, sp("plate0"));
    const c = thing(X, "cake", tableX(X) - 4, topY(X) - 6, { z: 9, now: true, mt: "cake" });
    await $(take(X, c, b, "cake", "cake", { mt: "cake" }));
    await $(walk(X, b, edgeR(X), { d: 1, pose: "hold" }));
    z(); await wait(X, 1600);
    pose(X, b, "back", 1); await wait(X, 700);
    await $(walk(X, b, chairX(X) + 36, { d: -1, pose: "hold" }));
    pose(X, b, "offer", -1); z(); await wait(X, 2600);
    pose(X, m, "sitReach", 1); await wait(X, 700);
    await $(give(X, b, m, "cake", "cake", { wear: { mt: "cake" } }));
    pose(X, m, "sitHold", 1); unwear(m, "cake");
    wear(X, m, "big", "cake", { mt: "bigger", dx: 5 }); wear(X, m, "small", "half", { side: "l", mt: "smaller", dx: -5 });
    await wait(X, 900);
    pose(X, m, "sitReach", 1); wear(X, m, "big", "cake", { mt: "bigger" }); pose(X, b, "offer", -1);
    await $(give(X, m, b, "big", "cake", { wear: { mt: "bigger" } }));
    pose(X, m, "sitHold", 1); ha(X, m, b);
    await wait(X, 2200);
    return !!stool;
  },
  async hiding(X) {
    const puss = cat(X, tableX(X) + (X.wide ? 34 : 28), 0, -1);
    const boot = thing(X, "boot", at(X, X.S.boot), X.y, { z: 6, mt: "boot" });
    const fa = person(X, "father", { v: "night", speed: 40 });
    wear(X, fa, "scarf", "scarf_folded", { side: "l", dy: 4 });
    wear(X, fa, "string", "tangle", { side: "r", mt: "tangle" });
    await wait(X, 800);
    await $(enter(X, fa, edgeR(X), -1, "hold"));
    await $(walk(X, fa, boot.x + 26, { d: -1, pose: "hold" }));
    pose(X, fa, "low", -1);
    const st = await setOnto(X, fa, "string", boot.x + 20, X.y, { z: 7, ms: 700 });
    await wait(X, 800);
    await $(walk(X, fa, chairX(X) + 20, { d: -1, pose: "hold" }));
    const cu = thing(X, "cushion", chairX(X), seatY(X) + 3, { z: 4, mt: "cushion" });
    pose(X, fa, "low", -1); await wait(X, 500);
    await $(carry(X, cu, cu.x, cu.y - 12, 600));
    const sc = await setOnto(X, fa, "scarf", chairX(X), seatY(X) + 2, { z: 3, ms: 900 });
    await wait(X, 700);
    await $(carry(X, cu, cu.x, cu.y + 12, 700));
    await $(away(X, sc, 200));
    await wait(X, 500);
    await $(walk(X, fa, boot.x + 26, { d: -1 }));
    pose(X, fa, "kneelTie", -1);
    await $(carry(X, st, boot.x - 2, X.y - 24, 800));
    st.el.style.zIndex = 5;
    for (let i = 0; i < 3; i++) { pose(X, fa, i % 2 ? "kneelTie" : "kneelTie2", -1); await $(carry(X, st, boot.x - 2, X.y - 14 + i * 5, 450)); }
    await $(away(X, st, 250));
    const hang = thing(X, "hang", boot.x + 6, X.y - 12, { z: 7, mt: "string-end" });
    await wait(X, 600);
    pose(X, fa, "stand", -1);
    for (let i = 0; i < 4; i++) { pose(X, fa, i % 2 ? "rub" : "hold", -1); await wait(X, 280); }
    pose(X, fa, "fold", -1); await wait(X, 2200);
    await $(walk(X, fa, edgeR(X), { d: 1 }));
    await $(away(X, fa));
    X.C.pose(puss, 5, -1); await wait(X, 2600);
    return !!hang;
  },
  async boot(X) {
    const boot = thing(X, "boot", at(X, X.S.boot), X.y, { z: 6, mt: "boot" });
    const hang = thing(X, "hang", boot.x + 6, X.y - 12, { z: 7, mt: "string-end" });
    const cu = thing(X, "cushion", chairX(X), seatY(X) + 3, { z: 5, mt: "cushion" });
    const b = person(X, "boy", { v: "night" }), g = X.wide ? person(X, "girl", { v: "night" }) : null;
    await wait(X, 600);
    if (g) await $(enter(X, g, edgeL(X), 1));
    await $(enter(X, b, g ? edgeL(X) + 30 : edgeR(X), g ? 1 : -1));
    await Promise.all([walk(X, b, chairX(X) + 28, { d: -1 }), g ? walk(X, g, bench(X, -10), { d: 1 }) : wait(X, 1)]);
    if (g) pose(X, g, "kneelTie", 1);
    pose(X, b, "low", -1); await wait(X, 500);
    await $(carry(X, cu, cu.x, cu.y - 12, 700));
    const fr = thing(X, "scarf_fringe", chairX(X) + 6, seatY(X) + 2, { z: 4, mt: "red-fringe" });
    await wait(X, 1400);
    await $(away(X, fr, 150));
    const sc = thing(X, "scarf_flat", chairX(X), seatY(X), { z: 8, now: true, mt: "scarf" });
    await $(take(X, sc, b, "scarf", "scarf_folded", { dy: 4 }));
    await $(carry(X, cu, cu.x, cu.y + 12, 500));
    if (g) {
      pose(X, g, "stand", 1);
      await $(walk(X, g, chairX(X) - 2, { d: 1 }));
      pose(X, g, "reach", 1); pose(X, b, "reach", -1);
      await $(give(X, b, g, "scarf", "scarf_folded", { wear: { dy: 4 } }));
      await $(walk(X, g, bench(X, -4), { d: 1, pose: "hold" }));
    } else { pose(X, b, "up", -1); await wait(X, 900); wear(X, b, "scarf", "scarf_neck", { at: [0, -16], mt: "neck" }); }
    // the string, hand over hand
    await $(walk(X, b, boot.x + 26, { d: -1 }));
    pose(X, b, "reach", -1);
    const line_ = soft(X, () => [[boot.x - 2, X.y - 22], handAt(b, "r"), [b.x + 2, X.y - 2]], { string: true, sag: 4, z: 9 });
    let heap = null;
    for (let i = 0; i < 8; i++) {
      pose(X, b, i % 2 ? "reach" : "hold", -1); line_.draw(); await wait(X, 600);
      if (i === 1) heap = thing(X, "stringSmall", b.x - 4, X.y, { z: 8, mt: "heap" });
      if (i === 4) { X.C.swap(heap, sp("stringSmall")); await $(away(X, heap, 200)); heap = thing(X, "heap", b.x, X.y, { z: 8, mt: "heap" }); }
    }
    line_.el.remove(); await $(away(X, hang, 200));
    pose(X, b, "stand", -1);
    if (g) { pose(X, g, "up", 1); await wait(X, 1600); wear(X, g, "scarf", "scarf_folded", { side: "l", dy: 4 }); pose(X, g, "mouth", 1); pose(X, b, "mouth", -1); ha(X, g, b); await Promise.all([shake(X, g, 1200), shake(X, b, 1200)]); }
    else { pose(X, b, "mouth", -1); ha(X, b); await $(shake(X, b, 1200)); }
    await wait(X, 1600);
    return !!heap;
  },
  async snore(X) {
    const fa = seat(X, person(X, "father", { z: 7 }), chairX(X), "sleep", 1);
    const front = chairFront(X, 6);
    const m = X.wide ? person(X, "mother") : null, g = X.wide ? person(X, "girl") : null, b = person(X, "boy");
    const file = X.wide ? [m, g, b] : [b];
    if (g) wear(X, g, "scarf", "scarf_folded", { side: "l", dy: 4 });
    else wear(X, b, "scarf", "scarf_folded", { side: "l", dy: 3 });
    const snore = () => { mark(X, "Zzz", fa.x + 12, headAt(fa).top - 8); bob(X.run, fa, [0, -4, 0], 1200); };
    snore(); await wait(X, 1000);
    const xs = file.map((_, i) => edgeL(X) + (file.length - 1 - i) * 30);
    await Promise.all(file.map((a, i) => enter(X, a, xs[i], 1)));
    const stepTo = async (lead) => { await Promise.all(file.map((a, i) => walk(X, a, lead - i * 30, { d: 1, speed: 30 }))); return true; };
    const lead = chairX(X) - 34, halt = () => file.forEach((a) => pose(X, a, a === b ? "one" : a === m ? "lips" : "stand", 1));
    for (const k of [40, 20]) {
      await $(stepTo(Math.max(xs[0], lead - k)));
      snore(); halt(); await wait(X, 1600);
    }
    await $(stepTo(lead));
    pose(X, fa, "sleepArm", 1); file.forEach((a) => pose(X, a, "stand", 1)); await wait(X, 2600);
    pose(X, fa, "sleep", 1); snore();
    if (m) { for (let i = 0; i < 2; i++) { pose(X, m, "beckonBack", 1); await wait(X, 800); pose(X, m, "stand", 1); await wait(X, 300); } }
    await $(stepTo(lead + 6));
    snore(); halt(); await wait(X, 2200);
    return !!front;
  },
  async father(X) {
    const fa = seat(X, person(X, "father", { z: 5 }), chairX(X), "sleepTied", 1);
    X.front = chairFront(X);
    // two corners, one each side of his back cushion
    const corners = [thing(X, "corner", chairX(X) + 16, seatY(X) - 6, { z: 4, mt: "parcel-corner" }), X.wide ? thing(X, "corner", chairX(X) - 16, seatY(X) - 6, { z: 4, mt: "parcel-corner" }) : null].filter(Boolean);
    const b = person(X, "boy", { z: 7 }), g = X.wide ? person(X, "girl", { z: 7 }) : null, m = X.wide ? person(X, "mother", { z: 6 }) : null;
    const snore = () => { mark(X, "Zzz", fa.x + 12, headAt(fa).top - 8); bob(X.run, fa, [0, -3, 0], 1200); };
    snore();
    wear(X, b, "scarf", "scarf_folded", { dy: 3 });
    if (g) { await Promise.all([enter(X, b, edgeL(X) + 56, 1, "hold"), enter(X, g, edgeL(X) + 28, 1), enter(X, m, edgeL(X), 1, "lips")]); }
    else await $(enter(X, b, edgeL(X), 1, "hold"));
    const fx = feetOf(fa)[0], stepB = chairX(X) - (g ? 52 : 34);
    await Promise.all([walk(X, b, stepB, { d: 1, speed: 32, pose: "hold" }), g ? walk(X, g, chairX(X) - 30, { d: 1, speed: 32 }) : wait(X, 1), m ? walk(X, m, edgeL(X) + 40, { d: 1, speed: 32, pose: "lips" }) : wait(X, 1)]);
    const tier = g || b;
    pose(X, tier, "kneelTie", 1); if (g) pose(X, b, "reach", 1);
    await wait(X, 700); snore(); unwear(b, "scarf");
    const wrap = winding(X, fx);
    await wait(X, 1400);
    if (g) {
      pose(X, g, "stand", 1); await $(walk(X, g, chairX(X) - 80, { d: 1 }));
      await $(walk(X, m, chairX(X) - 30, { d: 1 })); pose(X, m, "kneelTie2", 1); await wait(X, 1200);
    }
    const t = [wrap, bowOn(X, fx)];
    await wait(X, 800); snore();
    if (g) { pose(X, m, "stand", 1); await Promise.all([walk(X, m, bench(X, -26), { d: 1 }), walk(X, g, bench(X, 2), { d: 1 }), walk(X, b, bench(X, 28), { d: 1 })]); }
    else await $(walk(X, b, at(X, X.S.side), { d: 1 }));
    pose(X, fa, "sitTiedYawn", 1); await wait(X, 1500);
    pose(X, fa, "half", 1); await $(carry(X, fa, fa.x, X.y - 6, 600)); await wait(X, 400);
    pose(X, fa, "sitTied", 1); await $(carry(X, fa, chairX(X), X.y, 160)); bob(X.run, fa, [0, 4, 0], 260); mark(X, "!", fa.x + 14, headAt(fa).top - 12);
    await wait(X, 800);
    pose(X, fa, "sitTiedDown", 1); await wait(X, 1600);
    pose(X, fa, "sitTiedScold", 1);
    await $(behind(X, b, chairX(X) + 34, { d: -1, speed: 70 }));
    pose(X, b, "stand", -1);
    pose(X, fa, "sitTiedScold", 1); await wait(X, 700);
    pose(X, b, "scold", -1);
    for (let i = 0; i < 4; i++) { await $(shake(X, i % 2 ? b : fa, 800)); }
    pose(X, fa, "sitTiedLaugh", 1); ha(X, fa); await $(shake(X, fa, 1300)); await wait(X, 600);
    // the parcels
    const give1 = async (to, key) => {
      pose(X, fa, "sitTiedReach", 1); await wait(X, 500);
      const c = corners.pop();
      wear(X, fa, key, "parcel", { mt: "parcel" });
      if (c) away(X, c, 300);
      await wait(X, 500);
      const d = to.x < fa.x ? -1 : 1;
      pose(X, fa, "sitTiedReach", d); pose(X, to, "reach", -d);
      await $(give(X, fa, to, key, "parcel", { wear: { mt: "parcel" } }));
      return true;
    };
    if (g) { await $(walk(X, g, chairX(X) - 32, { d: 1 })); await $(give1(g, "p1")); pose(X, g, "hold", 1); await $(walk(X, g, bench(X, 2), { d: 1, pose: "hold" })); }
    await $(give1(b, "p2")); pose(X, b, "hold", -1);
    const opener = m || b;
    if (m) await $(walk(X, m, chairX(X) - 32, { d: 1 }));
    else await $(behind(X, b, chairX(X) - 34, { d: 1, pose: "hold" }));
    pose(X, opener, "kneelPull", 1); await wait(X, 600);
    pose(X, fa, "sitTied", 1);
    await $(untie(X, t));
    wear(X, opener, "scarf", "scarf_folded", { dy: 3 }); pose(X, opener, "stand", 1); await wait(X, 400);
    unwear(opener, "scarf");
    pose(X, fa, "sit", 1); neck(X, fa); ha(X, fa);
    await wait(X, 2200);
    return true;
  },
  async knot(X) {
    const fa = seat(X, person(X, "father", { z: 5 }), chairX(X), "sitTied", 1);
    const fx = feetOf(fa)[0];
    const t = tieUp(X, fx);
    const boxes = X.wide ? [thing(X, "openMitt", bench(X, -33), X.y - 14), thing(X, "openTop", bench(X, -6), X.y - 14)] : [thing(X, "openTop", tableX(X), topY(X))];
    const b = person(X, "boy", { z: 7 }), g = X.wide ? person(X, "girl", { z: 7 }) : null;
    seat(X, b, chairX(X) - (X.wide ? 32 : 36), "stand", 1);
    if (g) seat(X, g, chairX(X) - 62, "stand", 1);
    await wait(X, 1200);
    pose(X, b, "kneelTie", 1); await wait(X, 1400);
    pose(X, b, "kneelPull", 1); await $(shake(X, b, 700));
    await $(away(X, t[1], 150));
    const kn = thing(X, "scarf_knot", fx, X.y, { z: 10, mt: "knot" });
    await wait(X, 1400);
    pose(X, fa, "sitTiedChin", 1);
    await $(carry(X, b, b.x - 2, b.y, 300)); pose(X, b, "brace", 1);
    if (g) { await $(walk(X, g, b.x - 17, { d: 1 })); pose(X, g, "waist", 1); }
    pose(X, b, "brace", 1);
    for (let i = 0; i < 3; i++) await $(Promise.all([shake(X, b, 700), g ? shake(X, g, 700) : wait(X, 700)]).then(() => true));
    const gm = person(X, "granny", { speed: 46, z: 8 });
    await $(enter(X, gm, edgeR(X), -1));
    pose(X, b, "stand", 1);
    if (g) { pose(X, g, "stand", 1); await Promise.all([walk(X, g, bench(X, 0), { d: 1 }), walk(X, b, bench(X, 24), { d: 1 })]); }
    else await $(walk(X, b, at(X, X.S.side) - 4, { d: 1 }));
    await $(behind(X, gm, chairX(X) - 30, { d: -1 }));
    pose(X, gm, "low", 1); await wait(X, 1100);
    pose(X, gm, "kneelTie", 1); await wait(X, 900);
    await $(Promise.all([away(X, kn), away(X, t[0])]).then(() => true));
    wear(X, gm, "scarf", "scarf_shoulder", { at: [-5, -20], mt: "shoulder" });
    pose(X, gm, "stand", 1);
    pose(X, fa, "sitFree", 1); ha(X, fa);
    await $(behind(X, gm, edgeR(X), { d: 1, speed: 46 }));
    await $(away(X, gm));
    pose(X, fa, "sitFree", 1); await wait(X, 2000);
    return !!boxes;
  },
  async parcels(X) {
    const fa = seat(X, person(X, "father", { z: 5 }), chairX(X), "sit", 1);
    const puss = cat(X, chairX(X) + 36, 0, -1);
    const b = person(X, "boy", { z: 7 }), g = X.wide ? person(X, "girl") : null;
    if (g) { seat(X, g, bench(X, -16), "sitHold", 1); wear(X, g, "ml", "mitten", { side: "l", mt: "mitten" }); wear(X, g, "mr", "mitten", { side: "r", mt: "mitten" }); }
    seat(X, b, g ? bench(X, 14) : at(X, X.S.side), "sitHold", 1);
    if (g) { thing(X, "paper", bench(X, -33), X.y - 14, { mt: "opened" }); thing(X, "paper", bench(X, 31), X.y - 14, { mt: "opened" }); }
    else thing(X, "paper", tableX(X), topY(X), { mt: "opened" });
    wear(X, b, "top", "top", { mt: "top" });
    for (let i = 0; g && i < 3; i++) { pose(X, g, "sitUp", 1); await wait(X, 600); pose(X, g, "sitHold", 1); await wait(X, 600); }
    const bx = g ? bench(X, 26) : at(X, X.S.side), sx = bx + (g ? 26 : 24);
    pose(X, b, "stand", 1); await $(walk(X, b, bx, { d: 1 })); pose(X, b, "kneelOut", 1);
    const top = await setOnto(X, b, "top", sx, X.y, { z: 9 });
    top.el.dataset.mt = "top";
    const spin = async (ms) => { X.C.swap(top, sp("topSpin")); for (let i = 0; i < ms / 200; i++) { await $(carry(X, top, sx + (i % 2 ? 3 : -3), X.y, 200)); } return true; };
    const fall = () => { X.C.swap(top, sp("topDown")); top.el.dataset.mt = "top-down"; };
    await $(spin(1200)); fall(); await wait(X, 1600);
    pose(X, fa, "stand", -1); await $(walk(X, fa, sx + 28, { d: -1 })); pose(X, fa, "kneelTie", -1);
    await wait(X, 700);
    top.el.dataset.mt = "top";
    await $(spin(3600));
    X.C.swap(top, sp("top"));
    await $(catGo(X, puss, sx + 14));
    X.C.pose(puss, 4, -1); await wait(X, 600);
    fall(); pose(X, fa, "kneelOut", -1); ha(X, fa, b); if (g) pose(X, g, "sitLaugh", 1);
    await wait(X, 3200);
    return true;
  },
  async ball(X) {
    const gm = seat(X, person(X, "granny", { z: 5 }), chairX(X), "sitHold", -1);
    wear(X, gm, "ball", "stringSmall", { mt: "ball" });
    const b = seat(X, person(X, "boy", { z: 7 }), chairX(X) - 36, "kneelOut", 1);
    const heap = thing(X, "heap", b.x - 2, X.y, { z: 8, mt: "heap" });
    const cx = X.wide ? bench(X, -18) : tableX(X) + 8, cd = X.wide ? 1 : -1;
    const puss = cat(X, cx, 5, cd, { z: 9 });
    let end = [cx + cd * 10, X.y - 3];
    const l = soft(X, () => [...(end ? [end] : []), [heap.x, X.y - 4], handAt(b, "r"), handAt(gm, "r")], { string: true, z: 8 });
    for (let i = 0; i < 10; i++) {
      pose(X, b, i % 2 ? "kneelOut" : "kneelTie", 1); pose(X, gm, i % 2 ? "sitReach" : "sitHold", -1); l.draw();
      if (i === 4) wear(X, gm, "ball", "stringBall", { mt: "ball" });
      await wait(X, 700);
    }
    pose(X, b, "kneelPull", 1); pose(X, gm, "sitHold", -1); l.draw(); await $(shake(X, b, 800));
    pose(X, b, "back", 1); await wait(X, 1600);
    pose(X, b, "stand", -1); await $(walk(X, b, cx + cd * 31, { d: -cd })); l.draw();
    pose(X, b, "low", -cd); await wait(X, 900);
    // his hand under the front paw, and up with it: the string slips out
    b.el.style.zIndex = 9; puss.el.style.zIndex = 10; X.C.pose(puss, 9, cd); pose(X, b, "reach", -cd); await wait(X, 900);
    end = [cx + cd * 8, X.y - 2]; l.draw(); await wait(X, 300);
    end = null; l.draw(); await wait(X, 1400);
    X.C.pose(puss, 5, cd); pose(X, b, "stand", -cd);
    ha(X, b, gm); pose(X, gm, "sitLaugh", -1);
    await wait(X, 2200);
    l.el.remove();
    return true;
  },
  async blanket(X) {
    const fa = seat(X, person(X, "father", { v: "night", z: 5 }), chairX(X), "sleep", 1);
    const snore = () => { mark(X, "Zzz", fa.x + 12, headAt(fa).top - 8); bob(X.run, fa, [0, -3, 0], 1200); };
    snore();
    const b = person(X, "boy", { v: "night", speed: 36, z: 7 });
    wear(X, b, "scarf", "scarf_folded", { dy: 3 });
    await wait(X, 800);
    await $(enter(X, b, edgeR(X), -1, "hold"));
    await $(walk(X, b, chairX(X) + 30, { d: -1, pose: "hold" }));
    snore(); pose(X, b, "low", -1); await wait(X, 1300);
    pose(X, b, "hold", -1); await wait(X, 1300);
    pose(X, b, "low", -1);
    const bl = await setOnto(X, b, "scarf", chairX(X) + 2, X.y, { name: "scarf_blanket", z: 8, ms: 900 });
    bl.el.dataset.mt = "blanket";
    pose(X, b, "kneelTie", -1); await wait(X, 900);
    await $(behind(X, b, chairX(X) - 30, { d: 1 })); pose(X, b, "kneelTie", 1); await wait(X, 900);
    pose(X, b, "kneelOut", 1); await $(shake(X, b, 700));
    pose(X, b, "stand", 1); await $(behind(X, b, edgeR(X), { d: 1 }));
    await $(away(X, b));
    pose(X, fa, "sit", 1); await wait(X, 900);
    pose(X, fa, "sitDown", 1); await wait(X, 1500);
    pose(X, fa, "sitMouth", 1); ha(X, fa); await $(shake(X, fa, 1500));
    await wait(X, 1400);
    return true;
  },
};

// ---- no card for the room: a walk along the bottom of the screen
function walkersOf(ctx) {
  const c = cell(ctx);
  if (c === 0 || c === 5) return ["cat"];
  return ctx.which === 3 ? ["boy", "mother"] : ctx.which === 1 ? ["father", "boy"] : ["girl", "boy"];
}
const coatOf = (wx, clothes) => (wx.coat ? (wx.snow ? "coatSnow" : wx.wet ? "coatHood" : "coat") : clothes);
async function along(X, side) {
  const who = walkersOf(X.ctx), v = coatOf(X.wx, X.clothes), y = X.y, far = innerWidth + 110;
  const ms = Math.min(40000, (far / (X.wx.storm ? 80 : 56)) * 1000);
  const x0 = side > 0 ? -20 : innerWidth + 20;
  if (who[0] === "cat") {
    const puss = cat(X, x0, 2, side, { y });
    puss.el.style.zIndex = 8;
    X.C.cycle(puss, 2, 2, 320, side);
    // the end in its teeth, the rest trailing over the floor behind it
    // behind the cat, thin and wavy: down from its mouth, then along the floor
    soft(X, () => { const m = new DOMMatrix(getComputedStyle(puss.el).transform), mx = m.e + puss.w / 2 + side * 12, my = m.f + puss.h - 15; return [[mx, my], [mx + side * 8, y - 4], [mx - side * 70, y - 4]]; }, { mt: "trail", z: 7, sag: 0, thin: true });
    return $(X.C.move(puss.el, [X.C.at(puss, x0, y), X.C.at(puss, x0 + side * far, y)], ms, "linear"));
  }
  const [a, b] = who.map((w) => person(X, w, { v }));
  const gap = who[0] === "girl" ? GAP : 56;
  const lx = side > 0 ? 24 : innerWidth - 24;
  X.C.place(a, lx + side * gap, y, side); X.C.place(b, lx, y, side);
  const pa = who[0] === "girl" ? "backHold" : "hold", pb = who[0] === "girl" ? "frontHold" : "hold";
  if (X.wx.freezing) for (const p of [a, b]) follow(X.run, p.el, breather(X.run, [12, p.who === "boy" ? 18 : 12]), 150);
    if (who[1] === "mother") wear(X, b, "scarf", "scarf_folded", { dy: 4, mt: "scarf" });
  if (who[0] === "father") wear(X, a, "string", "tangle", { mt: "tangle" });
  pose(X, a, pa, side); pose(X, b, pb, side);
  for (const p of [a, b]) fade(X, p, 0, 1, 500);
  const speed = X.wx.storm ? 80 : 56, end = side > 0 ? innerWidth + 60 : -60;
  const go = (p, x) => {
    const w = X.C.walk(p, null, x, speed), arms = who[0] === "girl" ? (p === a ? "lw" : "rw") : null;
    if (arms) { p.pz = `${arms}0`; X.C.pose(p, { from: F[`${arms}0`], n: 4, ms: p.cycle }, p.d); }
    return w;
  };
  if (who[0] === "girl") stretched(X, b, a);
  // one long pale string from the father's arms down over the floor to the boy's hand
  if (who[0] === "father") soft(X, () => { const h = handEnd(a, "r"), t = handEnd(b, "r"); return [h, [(h[0] + t[0]) / 2, y - 3], t]; }, { string: true, z: 9, sag: 2, mt: "trail-string" });
  const mid = side > 0 ? innerWidth * 0.55 : innerWidth * 0.45;
  if (who[0] === "boy") {
    await $(Promise.all([go(a, mid + side * gap), go(b, mid)]).then(([p, q]) => p && q));
    pose(X, a, "back", side); pose(X, b, "back", side);
    wear(X, b, "scarf", "scarf_folded", { at: [-10, -20], mt: "scarf-behind" });
    pose(X, a, "stand", -side); pose(X, b, "stand", side);
    await wait(X, 1600);
    pose(X, a, "stand", side); wear(X, b, "scarf", "scarf_folded", { dy: 4, mt: "scarf" });
  }
  const goA = side > 0 ? end + gap : end - gap;
  await $(Promise.all([go(a, goA), go(b, end)]).then(([p, q]) => p && q));
  return true;
}

async function materice(run, ctx) {
  sprites();
  const H = run.mt || (run.mt = { room: null, seq: 0 });
  const D = diaryOf(run, "mtDate");
  if (!(await run.settle(1500))) return;
  const wx = weatherOf(ctx), k = cell(ctx), key = `n${ctx.which}${k}`, n = D.st[key] || 0;
  const scene = planOf(ctx, n);
  const X = { run, ctx, wx, H, clothes: clothesOf(ctx, wx), marks: new Set() };
  const halt = () => { X.marks.forEach((e) => e.remove()); X.marks.clear(); };
  const box = room(run, H, { wx, lunch: false });
  if (!box) {
    const side = H.seq++ % 2 ? -1 : 1;
    diaryMark(D, key, n + 1);
    await castPass(run, { side, legs: null, stand: F.stand, halt }, async (C) => { try { await along({ ...X, C, y: innerHeight - 2 }, side); } finally { halt(); } });
    return run.sleep(2500);
  }
  diaryMark(D, key, n + 1);
  Object.assign(X, { box, c: box.card, y: Math.round(box.y + ROOM_H - 2), S: H.room.data.wide ? SPOT.wide : SPOT.narrow, wide: H.room.data.wide });
  // the big table is in the room for lunch only; they change by a fade before anybody comes
  const lunch = scene === "lunch";
  if (!!H.room.data.lunch !== lunch && !(await fadeFrame(run, H.room, lunch, 900, "lunch"))) return;
  DECOR.redraw(H.room);
  await castPass(run, { legs: [{ c: X.c, x0: edgeL(X), x1: edgeR(X), y: X.y }], stand: F.stand, halt }, async (C) => {
    const made = [];
    const C2 = { ...C, actor: (...a) => { const x = C.actor(...a); x.el.style.opacity = 0; made.push(x); return x; } };
    try {
      await SCENES[scene]({ ...X, C: C2 });
      await $(C.wait(700));
      // everybody and everything of the scene goes by a fade
      const left = made.filter((a) => a.el.isConnected && a.el.style.opacity !== "0");
      for (const a of left) { const s = C.at(a, a.x, a.y); C.move(a.el, [{ ...s, opacity: 1 }, { ...s, opacity: 0 }], 450); a.el.style.opacity = 0; }
      await $(C.wait(500));
    } finally { halt(); }
  });
  return run.sleep(1200);
}

defineSeason({
  id: "materice-rs",
  name: "Materice",
  aka: ["Материце", "Detinjci", "Детињци", "Oci", "Оци", "Očevi"],
  since: "0.3.4",
  version: 2,
  cultures: ["serbia"],
  region: "nationwide",
  date: DATE.weekdaysBefore(1, 7, 0, [3, 2, 1]),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: materice,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a child", select: '[data-sf-actor="boy"]' },
    decor: { name: "the room", id: "mt-room", min: 1 },
  },
  internals: { planOf, sceneOf, SCENE_TABLE, weatherOf, clothesOf, coatOf, walkersOf, SCARF, THING, WHO, POSE, F, body, variant, ART, SPOT },
});
