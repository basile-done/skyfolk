// bano-de-san-juan-mx: Baño de San Juan, 24 June, Sinaloa and Sonora (Saint John carried to the river and bathed, everybody in the brown water, and a town that looks up when it rains)
//
// The image is a small plain shape without a face; it stands still, is bathed
// once with three gentle pourings by the grandmother, and no thrown water comes
// near it. No dancers, no priest, no fire, no umbrella. Everybody is fully
// dressed in plain light clothes, in the water too.

// ---- art: one character per pixel
const SJ_PAL = {
  ...PAL,
  s: "#a86c47", S: "#87512f", k: "#231912", m: "#6e342c", h: "#2b1b14", H: "#b9b4ac", a: "#5a3522",
  W: "#f6f2e8", w: "#cfd6e2", V: "#b5d4f2", v: "#84aede", t: "#d3c6ee", T: "#8b97b4", r: "#f4a3bd", R: "#d8708f", q: "#8fdcd6", Q: "#56b0ac", p: "#cfe6c2", P: "#8fbd80", u: "#a492d0",
  y: "#e6c66a", Y: "#b08c38", c: "#7d4f96", j: "#6a7a9c", J: "#4b5876", x: "#a9713f", X: "#754a27", z: "#4a3424", B: "#8a5a34", b: "#5f3d24",
  E: "#4f8a45", e: "#36612f", F: "#d94b74", f: "#f2a53a", O: "#a4522c", G: "#b9bac0", g: "#86878f", M: "#eef6ff", N: "#6f8fb0", l: "#a9cbe8",
  1: "#8a6337", 2: "#b48a5a", 3: "#d6b98a", 4: "#cdb083", 5: "#a98c62", 6: "#6a5334", 7: "#e9eef4", 8: "#f2cc55", 9: "#c9d3dc", 0: "#e6dfce", I: "#d4dce6",
};
// wet cloth is a clear shade darker
const SJ_WET = { ...SJ_PAL, W: "#a7b4cb", w: "#7f8fae", V: "#5f8cc0", v: "#456c9c", t: "#9482c6", u: "#6d5ca0", T: "#566485", r: "#c23a7a", R: "#8a2a62", q: "#37999a", Q: "#267274", p: "#68a55a", P: "#497c40", y: "#c7a64c", c: "#573070" };

const FW = 26, FH = 30, CX = 12, FLOOR = FH - 1;
const CAST = {
  gm: { hair: "H", shirt: "V", sh: "v", skirt: "t", hem: "u", bun: 1, top: 16, shawl: "c" },
  mo: { hair: "h", shirt: "r", sh: "R", skirt: "w", hem: "T", hat: 1 },
  fa: { hair: "h", shirt: "W", sh: "w", low: "T", hat: 1 },
  girl: { hair: "a", shirt: "q", sh: "Q", skirt: "q", hem: "Q", kid: 1, top: 19, long: 1 },
  boy: { hair: "h", shirt: "p", sh: "P", low: "t", hat: 1, kid: 1, top: 20 },
  m1: { hair: "h", shirt: "p", sh: "P", low: "T", hat: 1 },
  m2: { hair: "a", shirt: "V", sh: "v", low: "t", hat: 1 },
  fm: { hair: "H", shirt: "t", sh: "u", low: "W", hat: 1, stache: 1 },
  yw: { hair: "h", shirt: "W", sh: "w", skirt: "p", hem: "P", hat: 1, long: 1 },
  dr: { hair: "h", shirt: "W", sh: "w", low: "T", hat: 1 },
  fl: { hair: "a", shirt: "p", sh: "P", low: "w", hat: 1 },
  ow: { hair: "H", shirt: "w", sh: "T", skirt: "c", hem: "c", bun: 1, top: 16 },
};
const KIDS = ["girl", "boy"];

// legs: stand, a, b (walking), sit, bend; arms by name; head: [dx, dy]
const POSES = {
  stand: {}, wa: { legs: "a" }, wb: { legs: "b" },
  carry: { arms: "carry" }, carryA: { legs: "a", arms: "carry" }, carryB: { legs: "b", arms: "carry" }, carryLow: { legs: "bend", arms: "carryLow" }, carryMid: { arms: "carryMid" }, carryLook: { arms: "carry", eyes: "up" },
  drum0: { arms: "drum0" }, drum1: { arms: "drum1" }, drumWa: { legs: "a", arms: "drum0" }, drumWb: { legs: "b", arms: "drum1" }, drumLook: { arms: "drum0", eyes: "up" },
  flute0: { arms: "flute0" }, flute1: { arms: "flute1" }, fluteWa: { legs: "a", arms: "flute0" }, fluteWb: { legs: "b", arms: "flute1" }, fluteDown: { arms: "down", held: "flute" }, fluteLook: { arms: "down", eyes: "up", held: "flute" },
  off: { arms: "hatHeld", hat: 0 }, offLook: { arms: "hatHeld", hat: 0, eyes: "up", mouth: "o" }, hatUp: { arms: "hatUp", hat: 0 },
  offDrum: { arms: "hatDrum", hat: 0 }, offDrumLook: { arms: "hatDrum", hat: 0, eyes: "up" }, offFlute: { arms: "hatHeld", hat: 0, held: "low" }, offFluteLook: { arms: "hatHeld", hat: 0, held: "low", eyes: "up" }, offChest: { arms: "hatChest", hat: 0 }, offChestLook: { arms: "hatChest", hat: 0, eyes: "up" },
  gourd: { arms: "gourd" }, gourdWa: { legs: "a", arms: "gourd" }, gourdWb: { legs: "b", arms: "gourd" }, gourdLook: { arms: "gourdPalm", eyes: "up", mouth: "o", head: [-1, 0] }, dip: { legs: "bend", arms: "dip", head: [2, 1], eyes: "down" }, pour: { arms: "pour", eyes: "down" },
  flick: { arms: "flick" }, flickF: { arms: "flickF", mouth: "grin" },
  bent: { legs: "bend", head: [5, 3], eyes: "shut", arms: "knees" }, nod: { head: [2, 1], eyes: "down" }, laugh: { eyes: "shut", mouth: "laugh", arms: "open" },
  look: { arms: "open", eyes: "up", mouth: "o", head: [-1, 0] }, lookPlain: { eyes: "up", mouth: "o", head: [-1, 0] },
  hatOut: { arms: "hatOut", hat: 0, eyes: "up", head: [-1, 0], mouth: "laugh" },
  shade: { arms: "shade", hat: "back", eyes: "up" }, shadeShake: { arms: "shade", hat: "back", head: [-2, 0], eyes: "shut" },
  handOn: { arms: "handOn", hat: "back" }, point: { arms: "point", hat: "back", eyes: "up" }, palm: { arms: "palm", eyes: "up" },
  sit: { legs: "sit", arms: "lap" }, sitLook: { legs: "sit", arms: "lap", eyes: "up", mouth: "o" }, sitSmile: { legs: "sit", arms: "hatLap", hat: 0, eyes: "up", mouth: "grin" }, sitUp: { legs: "sit", arms: "lap", eyes: "up", hat: "back" }, sitLookOpen: { legs: "sit", arms: "open", eyes: "up", mouth: "o", hat: "back" }, sitWring: { legs: "sit", arms: "sleeve", eyes: "down" },
  perchLook: { legs: "perch", arms: "lap", hat: "back", eyes: "up", mouth: "o", head: [-1, 0] }, perchFan0: { legs: "perch", arms: "fan0", hat: 0 }, perchFan1: { legs: "perch", arms: "fan1", hat: 0 }, perchSmile: { legs: "perch", arms: "hatLap", hat: 0, eyes: "up", mouth: "grin" },
  standUp: { eyes: "up", hat: "back" },
  scoop: { legs: "bend", arms: "scoop", head: [2, 1], eyes: "down" }, fling: { arms: "fling", mouth: "grin" },
  hatScoop: { legs: "bend", arms: "hatScoop", hat: 0, head: [2, 1], eyes: "down" }, hatFling: { arms: "hatFling", hat: 0, mouth: "grin" },
  armsOut: { arms: "armsOut", eyes: "shut", mouth: "laugh", head: [-1, 0] },
  skirt: { arms: "skirt" }, skirtWa: { legs: "a", arms: "skirt" }, skirtWb: { legs: "b", arms: "skirt" },
  cup: { arms: "cup" }, cupPour: { arms: "cupPour", eyes: "down", mouth: "grin" },
  bk: { arms: "bk" }, bkA: { legs: "a", arms: "bk" }, bkB: { legs: "b", arms: "bk" }, bkMid: { arms: "bkMid" }, bkUp: { arms: "bkUp", mouth: "grin" }, bkLow: { legs: "bend", arms: "bkLow", eyes: "down" }, bkWave: { arms: "bkWave", mouth: "grin" }, bkSwing: { arms: "bkSwing", mouth: "grin" },
  bkBack: { arms: "bkBack" }, bkBackA: { legs: "a", arms: "bkBack" }, bkBackB: { legs: "b", arms: "bkBack" },
  pole: { arms: "pole" }, poleA: { legs: "a", arms: "pole" }, poleB: { legs: "b", arms: "pole" }, poleLow: { legs: "bend", arms: "scoop" },
  branch: { arms: "branch" }, lift: { arms: "lift", eyes: "up" },
  wring: { arms: "wring", head: [2, 0], eyes: "down" },
  shoesA: { legs: "a", arms: "shoes", bare: 1 }, shoesB: { legs: "b", arms: "shoes", bare: 1 }, shoesS: { arms: "shoes", bare: 1 },
  hatChest: { arms: "hatChest", hat: 0, head: [0, 1], eyes: "down" },
};
const NAMES = Object.keys(POSES), F = Object.fromEntries(NAMES.map((n, i) => [n, i]));

const hand = (g, x, y) => { for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(g, x + i, y + j, "s"); };
// a sleeve from the shoulder to half the forearm, its cuff, then the hand
function arm(g, sh, el, h, ch, cuff) {
  const mx = Math.round((el[0] + h[0]) / 2), my = Math.round((el[1] + h[1]) / 2);
  line(g, el[0], el[1], h[0], h[1], "s");
  line(g, sh[0], sh[1], el[0], el[1], ch); line(g, sh[0], sh[1] + 1, el[0], el[1] + 1, ch);
  line(g, el[0], el[1], mx, my, ch); px(g, mx, my, cuff);
  hand(g, h[0], h[1]);
}
function straw(g, x, y) { const [D, H] = pen(g); H(x - 2, x + 2, y - 3, "y"); H(x - 3, x + 3, y - 2, "y"); H(x - 3, x + 3, y - 1, "Y"); H(x - 5, x + 5, y, "y"); }
// a hat held at the side by its brim
function hatSeen(g, x, y) { const [D, H] = pen(g); H(x + 2, x + 4, y - 3, "y"); H(x + 1, x + 5, y - 2, "y"); H(x + 1, x + 5, y - 1, "Y"); H(x - 1, x + 7, y, "y"); }
function hatDown(g, x, y) { const [D, H] = pen(g); H(x - 5, x + 5, y, "y"); H(x - 3, x + 3, y + 1, "Y"); H(x - 3, x + 3, y + 2, "y"); H(x - 2, x + 2, y + 3, "y"); }
function gourdAt(g, x, y) { const [D, H] = pen(g); H(x, x + 3, y, "f"); H(x - 1, x + 4, y + 1, "O"); H(x - 1, x + 4, y + 2, "O"); H(x, x + 3, y + 3, "X"); }
function fluteAt(g, x, y) { const [D, H] = pen(g); H(x, x + 8, y, "x"); D(x + 3, y, "X"); D(x + 6, y, "X"); }
function drumAt(g, x, y) { const [D, H, V] = pen(g); H(x - 1, x + 6, y, "0"); for (let r = 1; r < 6; r++) H(x, x + 5, y + r, "O"); H(x - 1, x + 6, y + 6, "X"); V(x + 1, y + 1, y + 5, "X"); V(x + 4, y + 1, y + 5, "X"); }
// a pair of low shoes hanging side by side from the fingers by their heel straps
function shoePair(g, x, y) { const [D, H] = pen(g); for (const dx of [-3, 0]) { D(x + dx + 3, y, "z"); H(x + dx + 2, x + dx + 3, y + 1, "O"); H(x + dx, x + dx + 3, y + 2, "O"); D(x + dx + 1, y + 2, "y"); H(x + dx, x + dx + 3, y + 3, "W"); } }

function sjFig(who, p = {}, cold = false) {
  const o = CAST[who], g = grid(FW, FH), [D, H, V] = pen(g), kid = !!o.kid, cx = CX;
  const legs = p.legs || "stand", perch = legs === "perch", sit = legs === "sit" || perch, bend = legs === "bend";
  const drop = perch ? 0 : sit ? (kid ? 3 : 5) : bend ? 2 : 0;
  const base = o.top || 15, top = base + drop, hip = perch ? FLOOR - 7 : sit ? FLOOR - 2 : (kid ? 24 : 22) + (bend ? 1 : 0);
  const [hdx, hdy] = p.head || [0, 0], hx = cx + hdx, hh = kid ? 6 : 7, hy = top - hh + hdy;
  const skirt = !!o.skirt, low = o.low || o.skirt, shoe = p.bare ? "s" : "z";
  if (sit) {
    for (let y = hip - 1; y <= hip + 1; y++) H(cx - 2, cx + 6, y, low);
    V(cx + 6, hip, FLOOR - 1, "s"); V(cx + 7, hip, FLOOR - 1, "s"); H(cx + 6, cx + 9, FLOOR, shoe);
  } else {
    const set = legs === "a" ? [[-2, -4], [2, 4]] : legs === "b" ? [[-1, 1], [1, 0]] : bend ? [[-2, -3], [2, 3]] : [[-2, -2], [2, 2]];
    const knee = hip + Math.ceil(((FLOOR - hip) * 2) / 3);
    set.forEach(([from, to], i) => {
      const up = legs === "b" && i === 0 ? 1 : 0, foot = FLOOR - up;
      for (const s of [0, 1]) line(g, cx + from + s - 1, hip, cx + to + s - 1, foot - 1, "s");
      if (!skirt) for (const s of [-1, 0, 1]) line(g, cx + from + s, hip, cx + Math.round(from + ((to - from) * 2) / 3) + s, knee, low);
      H(cx + to - 1, cx + to + 1, foot, shoe);
    });
    if (skirt) { const end = FLOOR - (kid ? 2 : 3); for (let y = hip; y <= end; y++) { const w = 3 + Math.floor((y - hip) / 2); H(cx - w, cx + w, y, y === end ? o.hem : low); D(cx - 1, y, o.hem); } }
    else H(cx - 3, cx + 3, hip, low);
  }
  // the torso, bent forward by following the head
  const lean = (y) => Math.round((hdx * (hip - y)) / Math.max(1, hip - top));
  for (let y = top; y <= hip; y++) { const l = Math.max(0, lean(y)); H(cx - 3 + l, cx + 3 + l, y, o.shirt); D(cx - 3 + l, y, o.sh); }
  if (!skirt) H(cx - 3, cx + 3, hip, "a");
  // an open collar, and the shawl of who wears one
  const collar = o.shirt === "W" ? "N" : "W", cl = Math.max(0, lean(top));
  D(cx - 1 + cl, top, collar); D(cx + 3 + cl, top, collar); D(cx + cl, top + 1, collar); D(cx + 2 + cl, top + 1, collar);
  if (o.shawl) { for (let y = top; y <= top + 4; y++) { const l = Math.max(0, lean(y)); H(cx - 4 + l, cx + (y > top + 2 ? 0 : 4) + l, y, o.shawl); D(cx - 4 + l, y, "v"); } H(cx - 3 + Math.max(0, lean(top + 5)), cx - 1 + Math.max(0, lean(top + 5)), top + 5, "v"); }
  if (cold && !o.shawl) { for (let y = top; y <= top + 4; y++) { const l = Math.max(0, lean(y)), w = y === top ? 3 : 4; H(cx - w + l, cx + w + l, y, "j"); } H(cx - 1 + Math.max(0, lean(top + 4)), cx + Math.max(0, lean(top + 4)), top + 4, "J"); }
  // head
  const hw = kid ? 2 : 3;
  for (let y = hy; y <= hy + hh - 2; y++) H(hx - hw, hx + hw, y, "s");
  H(hx - hw + 1, hx + hw - 1, hy + hh - 1, "s");
  H(hx - hw, hx + hw, hy, o.hair); V(hx - hw, hy, hy + 3, o.hair); D(hx - hw + 1, hy + 1, o.hair);
  if (o.bun) { D(hx - hw - 1, hy + 2, o.hair); D(hx - hw - 1, hy + 3, o.hair); D(hx - hw - 2, hy + 3, o.hair); H(hx - hw, hx + hw - 1, hy - 1, o.hair); }
  if (o.long) { V(hx - hw, hy + 1, hy + hh + 1, o.hair); V(hx - hw - 1, hy + 2, hy + hh, o.hair); }
  const ey = hy + (kid ? 2 : 3) - (p.eyes === "up" ? 1 : p.eyes === "down" ? -1 : 0);
  if (p.eyes === "shut") { H(hx - 1, hx, ey, "a"); H(hx + 2, hx + hw, ey, "a"); }
  else { D(hx, ey, "k"); D(hx + 2, ey, "k"); }
  const my = hy + hh - 2;
  if (p.mouth === "o") { D(hx + 1, my, "k"); D(hx + 1, my - 1, "m"); }
  else if (p.mouth === "laugh" || p.mouth === "grin") { D(hx, my - 1, "m"); H(hx + 1, hx + 2, my, "m"); }
  else D(hx + 1, my, "m");
  if (o.stache) H(hx, hx + 2, my - 1, "H");
  const hat = o.hat && p.hat !== 0;
  if (hat) p.hat === "back" ? straw(g, hx - 2, hy - 1) : straw(g, hx, hy);
  if (p.eyes === "up") { D(hx, ey, "k"); D(hx + 2, ey, "k"); }
  // arms
  const l = Math.max(0, lean(top + 1)), sh = [cx + 2 + l, top + 1], shf = [cx - 3 + l, top + 1], sl = o.sh;
  const arms = p.arms || "down", cuff = o.shirt === "W" ? "N" : "W", a = (el, h) => arm(g, sh, el, h, sl, cuff), b = (el, h) => arm(g, shf, el, h, sl, cuff);
  const t = top;
  if (arms === "carry") { a([cx + 5, t + 3], [cx + 4, t]); b([cx - 5, t + 3], [cx - 5, t]); }
  else if (arms === "carryLow") { a([cx + 5, t + 4], [cx + 6, t + 5]); b([cx - 5, t + 4], [cx - 6, t + 5]); }
  else if (arms === "carryMid") { a([cx + 6, t + 4], [cx + 5, t + 3]); b([cx - 6, t + 4], [cx - 6, t + 3]); }
  else if (arms === "drum0" || arms === "drum1") {
    const up = arms === "drum1" ? 3 : 0;
    drumAt(g, cx + 1, t + 4);
    b([cx - 2, t + 5], [cx + 1, t + 2 + (3 - up)]);
    a([cx + 7, t + 3], [cx + 5, t + 1 + up]);
    line(g, cx + 6, t + 2 + up, cx + 4, t + 4 + Math.min(up, 1), "X");
  } else if (arms === "flute0" || arms === "flute1") {
    fluteAt(g, hx + 3, my);
    b([cx - 1, t + 4], [hx + 4, my + 1]);
    a([cx + 6, t + 3 + (arms === "flute1" ? 1 : 0)], [hx + 8, my + 1]);
  } else if (arms === "hatHeld") {
    a([cx + 4, t + 4], [cx + 5, hip - 2]);
    b([cx - 4, t + 4], [cx - 4, hip - 1]);
    hatSeen(g, cx + 5, hip - 1); hand(g, cx + 5, hip - 2);
  } else if (arms === "hatDrum") {
    // the hat lies on the drum, both hands hold the drum's sides
    drumAt(g, cx + 1, t + 4);
    H(cx + 2, cx + 5, t, "y"); H(cx + 1, cx + 6, t + 1, "y"); H(cx + 1, cx + 6, t + 2, "Y"); H(cx - 1, cx + 8, t + 3, "y");
    b([cx - 4, t + 4], [cx - 1, t + 6]); a([cx + 7, t + 4], [cx + 7, t + 6]);
  } else if (arms === "hatChest") {
    // the hat flat before the chest, nothing beside the body
    b([cx - 5, t + 4], [cx - 3, t + 4]); a([cx + 5, t + 4], [cx + 3, t + 4]);
    H(cx - 1, cx + 1, t + 2, "y"); H(cx - 2, cx + 2, t + 3, "Y"); H(cx - 4, cx + 4, t + 4, "y"); hand(g, cx - 4, t + 5); hand(g, cx + 3, t + 5);
  } else if (arms === "hatUp") {
    b([cx - 4, t + 4], [cx - 4, hip - 1]); straw(g, hx, hy - 2); a([cx + 8, t - 1], [hx + 5, hy - 2]);
  } else if (arms === "gourd" || arms === "gourdPalm") {
    a([cx + 5, t + 4], [cx + 6, t + 5]); gourdAt(g, cx + 6, t + 6); hand(g, cx + 6, t + 5);
    if (arms === "gourd") b([cx - 4, t + 4], [cx - 4, hip - 1]); else b([cx - 7, t + 3], [cx - 9, t - 1]);
  } else if (arms === "dip") {
    a([cx + 8, t + 4], [cx + 10, t + 8]); gourdAt(g, cx + 9, t + 9); hand(g, cx + 10, t + 8);
    b([cx - 2, t + 5], [cx + 2, t + 6]);
  } else if (arms === "pour") {
    // the gourd is tipped: its mouth looks forward and down
    b([cx - 4, t + 4], [cx - 3, hip - 1]); a([cx + 6, t + 3], [cx + 9, t - 1]);
    H(cx + 9, cx + 12, t, "f"); H(cx + 9, cx + 13, t + 1, "O"); H(cx + 11, cx + 13, t + 2, "O"); hand(g, cx + 9, t - 1);
  } else if (arms === "flick") {
    a([cx + 6, t + 2], [cx + 8, t - 1]); gourdAt(g, cx + 8, t - 4); hand(g, cx + 8, t - 1);
    b([cx - 4, t + 4], [cx - 4, hip - 1]);
  } else if (arms === "flickF") { a([cx + 6, t + 4], [cx + 9, t + 2]); D(cx + 11, t + 1, "s"); D(cx + 11, t + 3, "s"); b([cx - 4, t + 4], [cx - 4, hip - 1]); }
  else if (arms === "bkLow") { a([cx + 7, t + 3], [cx + 8, hip - 1]); b([cx - 1, t + 4], [cx + 1, hip]); }
  else if (arms === "bkWave") { b([cx - 7, t + 1], [cx - 9, t - 3]); a([cx + 6, t + 3], [cx + 8, hip - 5]); }
  else if (arms === "bkSwing") { a([cx + 7, t + 2], [cx + 9, t - 1]); b([cx + 1, t + 4], [cx + 8, t + 3]); }
  else if (arms === "knees") { a([cx + 7, t + 4], [cx + 6, hip + 1]); b([cx, t + 5], [cx + 2, hip + 1]); }
  else if (arms === "open") { a([cx + 7, t + 3], [cx + 9, t - 1]); b([cx - 7, t + 3], [cx - 9, t - 1]); }
  else if (arms === "hatOut") {
    a([cx + 6, t + 4], [cx + 8, t + 3]); b([cx - 2, t + 5], [cx + 2, t + 4]);
    hatDown(g, cx + 6, t + 1); hand(g, cx + 9, t + 2); hand(g, cx + 2, t + 2);
  } else if (arms === "shade") {
    b([cx - 5, t + 4], [cx - 5, hip - 1]);
    // the hand lies along the brow, above the eyes
    a([cx + 7, t], [hx + 4, ey - 3]); H(hx - 1, hx + 5, ey - 2, "s");
  } else if (arms === "handOn") { a([cx + 7, t + 4], [cx + 10, t + 7]); b([cx - 4, t + 4], [cx - 4, hip - 1]); }
  else if (arms === "point") { a([cx + 6, t], [cx + 9, t - 5]); D(cx + 11, t - 6, "s"); D(cx + 12, t - 7, "s"); b([cx - 4, t + 4], [cx - 4, hip - 1]); }
  else if (arms === "palm") { a([cx + 5, t + 4], [cx + 8, t + 2]); H(cx + 8, cx + 11, t + 2, "s"); b([cx - 4, t + 4], [cx - 4, hip - 1]); }
  else if (arms === "lap") { a([cx + 5, t + 4], [cx + 5, hip - 3]); b([cx - 1, t + 4], [cx + 1, hip - 3]); }
  else if (arms === "sleeve") { a([cx + 7, t + 4], [cx + 7, t + 2]); b([cx + 1, t + 5], [cx + 5, t + 4]); }
  else if (arms === "fan0" || arms === "fan1") { const u = arms === "fan1" ? 2 : 0; b([cx - 1, t + 4], [cx + 1, hip - 3]); a([cx + 6, t + 4], [cx + 6, t + 1 + u]); hatSeen(g, cx + 6, t - 1 + u); hand(g, cx + 6, t + u); }
  else if (arms === "hatLap") { a([cx + 5, t + 4], [cx + 6, hip - 3]); b([cx - 1, t + 4], [cx + 1, hip - 3]); hatDown(g, cx + 5, hip - 6); hand(g, cx + 6, hip - 3); }
  else if (arms === "scoop") { a([cx + 7, t + 5], [cx + 9, t + 9]); b([cx + 1, t + 6], [cx + 6, t + 9]); }
  else if (arms === "fling") { a([cx + 7, t + 1], [cx + 10, t - 3]); b([cx, t + 3], [cx + 7, t]); }
  else if (arms === "hatScoop") { a([cx + 7, t + 5], [cx + 9, t + 8]); b([cx + 1, t + 6], [cx + 5, t + 8]); hatDown(g, cx + 8, t + 8); hand(g, cx + 9, t + 7); hand(g, cx + 4, t + 7); }
  else if (arms === "hatFling") { a([cx + 7, t], [cx + 8, t - 4]); b([cx, t + 3], [cx + 4, t - 1]); hatDown(g, cx + 7, t - 6); hand(g, cx + 10, t - 5); hand(g, cx + 3, t - 3); }
  else if (arms === "armsOut") { a([cx + 7, t + 4], [cx + 9, t + 2]); b([cx - 7, t + 4], [cx - 9, t + 2]); }
  else if (arms === "skirt") { a([cx + 6, t + 4], [cx + 7, hip]); b([cx - 6, t + 4], [cx - 8, hip]); H(cx - 7, cx + 7, hip + 1, low); H(cx - 5, cx + 5, hip + 2, low); }
  else if (arms === "cup") { a([cx + 6, t + 3], [cx + 8, t + 1]); b([cx, t + 4], [cx + 6, t + 2]); }
  else if (arms === "cupPour") { a([cx + 7, t - 2], [cx + 9, t - 7]); b([cx + 1, t - 1], [cx + 7, t - 7]); H(cx + 7, cx + 11, t - 6, "l"); }
  else if (arms === "bk") { a([cx + 6, t + 3], [cx + 8, hip - 5]); b([cx - 4, t + 4], [cx - 4, hip - 1]); }
  else if (arms === "bkBack") { a([cx + 4, t + 4], [cx + 4, hip - 1]); b([cx - 6, t + 3], [cx - 9, hip - 5]); }
  else if (arms === "bkMid") { b([cx + 3, t + 4], [cx + 7, t]); a([cx + 8, t + 2], [cx + 8, t - 3]); }
  else if (arms === "bkUp") { b([cx + 5, t + 2], [cx + 7, t - 4]); a([cx + 8, t], [cx + 8, t - 7]); }
  else if (arms === "pole") { a([cx + 6, t + 3], [cx + 7, t + 2]); b([cx, t + 5], [cx + 5, t + 5]); }
  else if (arms === "branch") { a([cx + 6, t + 4], [cx + 8, t + 3]); b([cx - 6, t + 4], [cx - 8, t + 3]); }
  else if (arms === "lift") { a([cx + 7, t - 2], [cx + 6, t - 8]); b([cx - 7, t - 2], [cx - 8, t - 8]); }
  else if (arms === "wring") {
    for (let y = hy + 3; y <= hy + hh + 6; y++) H(hx + hw + 1, hx + hw + 2, y, o.hair);
    b([cx, t + 6], [hx + hw + 1, hy + hh + 2]); a([cx + 8, t + 3], [hx + hw + 1, hy + hh - 1]);
  } else if (arms === "shoes") {
    // one pair, low at the side
    a([cx + 6, t + 3], [cx + 7, hip - 2]); b([cx - 5, t + 4], [cx - 5, hip - 1]);
    shoePair(g, cx + 7, hip); hand(g, cx + 7, hip - 2);
  } else { a([cx + 4, t + 4], [cx + 4, hip - 1]); b([cx - 5, t + 4], [cx - 5, hip - 1]); }
  if (p.held === "low") V(cx - 4, hip + 1, hip + 5, "x");
  if (p.held === "flute") { fluteAt(g, cx + 3, hip); hand(g, cx + 4, hip - 1); }
  return out(g);
}

// ---- things
const rows = (w, h, fn) => { const g = grid(w, h), [D, H, V] = pen(g); fn(D, H, V, g); return out(g); };
// the litter: a board on two poles, the arch of leaves, flowers at the corners
// and the saint's small plain figure (no face)
const LITTER_W = 42, LITTER_H = 21;
const litter = () => rows(LITTER_W, LITTER_H, (D, H, V) => {
  H(0, 41, 18, "x"); H(0, 41, 19, "X"); H(1, 40, 20, "z");
  H(11, 30, 15, "x"); H(11, 30, 16, "B"); H(11, 30, 17, "b");
  // arch
  const arch = [[13, 14], [13, 11], [13, 8], [14, 5], [16, 3], [18, 1], [21, 1], [23, 1], [25, 3], [27, 5], [28, 8], [28, 11], [28, 14]];
  arch.forEach(([x, y], i) => { H(x - 1, x + 1, y, i % 2 ? "E" : "e"); H(x - (i % 2), x + 1 - (i % 2), y + 1, i % 2 ? "e" : "E"); });
  for (const [x, y] of [[11, 14], [29, 14], [13, 5], [26, 5]]) { H(x, x + 1, y, "F"); H(x, x + 1, y + 1, "8"); }
  // the figure: a forearm high, brown robe, pale cloth over one shoulder
  H(20, 21, 6, "x"); H(19, 22, 7, "x"); H(20, 21, 8, "x");
  for (let y = 9; y <= 14; y++) H(y > 11 ? 18 : 19, y > 11 ? 23 : 22, y, "b");
  H(19, 20, 9, "0"); H(20, 21, 10, "0"); H(21, 22, 11, "0"); H(21, 22, 12, "0");
});
const stick = () => rows(5, 6, (D, H, V) => { D(0, 0, "X"); D(4, 0, "X"); D(1, 1, "X"); D(3, 1, "X"); V(2, 2, 5, "X"); });
const pole = () => rows(2, 32, (D, H, V) => { V(0, 0, 31, "x"); V(1, 0, 31, "X"); });
// the leafy roof, laid in three loads
const LEAF_W = 36;
const leaves = (n) => rows(LEAF_W, 9, (D, H) => {
  H(1, 34, 7, "X");
  for (let i = 0; i < n; i++) { const y = 6 - i * 2; for (let x = 0; x < LEAF_W; x++) { const c = (x * 5 + i * 3) % 7; if (c < 5) D(x, y, c < 2 ? "E" : "e"); if (c % 3) D(x, y + 1, c < 3 ? "e" : "E"); if (i === n - 1 && c === 1) D(x, y - 1, "E"); } }
});
const branch = () => rows(20, 5, (D, H) => { H(0, 19, 2, "X"); for (let x = 0; x < 20; x += 2) { D(x, 1, "E"); D(x + 1, 0, "e"); D(x + 1, 3, "E"); D(x, 4, "e"); } });
const heap = () => rows(28, 8, (D, H) => { for (let y = 2; y < 8; y++) for (let x = (y < 4 ? 4 : y < 6 ? 2 : 0); x < 28 - (y < 4 ? 4 : y < 6 ? 2 : 0); x++) { const c = (x * 5 + y * 3) % 7; if (c < 6) D(x, y, c < 3 ? "E" : "e"); } H(3, 25, 5, "X"); H(1, 9, 7, "X"); D(6, 1, "E"); D(17, 1, "E"); D(22, 0, "e"); });

// a plain church front: pale wall, a bell arch on top, a dark door
const church = (ink) => rows(36, 46, (D, H, V) => {
  if (!ink) { for (let y = 12; y < 46; y++) H(2, 33, y, "0"); return; }
  H(2, 33, 12, "5"); V(2, 12, 45, "5"); V(33, 12, 45, "5");
  H(13, 22, 3, "5"); V(13, 3, 11, "5"); V(22, 3, 11, "5"); H(15, 20, 1, "5"); D(14, 2, "5"); D(21, 2, "5"); H(16, 19, 6, "8"); H(15, 20, 7, "8"); H(15, 20, 8, "Y"); V(17, 4, 5, "z");
  for (let y = 26; y < 46; y++) H(13, 22, y, "z"); H(14, 21, 25, "z"); H(16, 19, 24, "z"); V(17, 26, 45, "b");
});
// a house's doorway at the top of its steps, so high that the litter passes below
// the face and the hat of who stands there
const doorway = (ink) => rows(22, 46, (D, H, V) => {
  if (!ink) { for (let y = 2; y < 31; y++) H(1, 20, y, "0"); return; }
  H(1, 20, 0, "O"); H(0, 21, 1, "O"); V(1, 2, 30, "5"); V(20, 2, 30, "5"); for (let y = 6; y < 31; y++) H(5, 16, y, "z"); H(5, 16, 5, "5");
  for (let y = 31; y < 46; y++) { const w = 1 + Math.floor((y - 31) / 5); H(4 - w, 17 + w, y, (y - 31) % 5 ? "9" : "g"); } H(1, 20, 45, "g");
});
// the lower half of its door, shut: pale, so that the litter passes before a plain ground
const halfDoor = () => rows(12, 8, (D, H, V) => { for (let y = 0; y < 8; y++) H(0, 11, y, "0"); H(0, 11, 0, "5"); V(5, 1, 7, "3"); V(6, 1, 7, "3"); });
// the church's porch, as long as a scene needs: eaves and wall in lengths of 80
// px, posts, and the bell under the beam over the church door
const eave = () => rows(40, 7, (D, H) => { H(0, 39, 0, "z"); for (let x = 0; x < 40; x++) { D(x, 1, "O"); D(x, 2, x % 4 ? "O" : "a"); D(x, 3, x % 4 === 2 ? "a" : "O"); D(x, 4, x % 4 === 2 ? "O" : "a"); } H(0, 39, 5, "x"); H(0, 39, 6, "X"); });
const wall = () => rows(40, 38, (D, H) => { for (let y = 0; y < 38; y++) H(0, 39, y, "0"); });
const post = () => rows(3, 38, (D, H, V) => { V(0, 0, 37, "x"); V(1, 0, 37, "x"); V(2, 0, 37, "X"); });
const churchDoor = () => rows(16, 17, (D, H, V) => { H(5, 10, 0, "5"); H(3, 12, 1, "5"); for (let y = 2; y < 17; y++) H(1, 14, y, "5"); H(5, 10, 1, "b"); for (let y = 2; y < 17; y++) H(3, 12, y, "b"); V(7, 2, 16, "z"); V(8, 2, 16, "z"); D(6, 10, "Y"); D(9, 10, "Y"); });
const bell = () => rows(8, 7, (D, H, V) => { V(3, 0, 1, "X"); V(4, 0, 1, "X"); H(2, 5, 2, "8"); H(2, 5, 3, "8"); H(1, 6, 4, "8"); H(0, 7, 5, "Y"); H(3, 4, 6, "X"); });
// the canopy's poles lying by the heap, as many as are left
const lying = (n) => rows(34, 4, (D, H) => { for (let i = 0; i < n; i++) { const x = (i * 5) % 7; H(x, x + 27, 3 - i, i % 2 ? "X" : "x"); } });
// the river: how high its edge stands (art px) along 40 columns, where it is
// broad, where the bank bends round it, and as the strip it runs out in
const EDGE = {
  deep: [16, 16, 17, 17, 17, 16, 16, 15, 15, 15, 16, 16, 16, 17, 17, 16, 16, 16, 15, 15, 16, 16, 17, 17, 16, 16, 15, 15, 15, 16, 16, 17, 17, 17, 16, 16, 15, 15, 16, 16],
  shore: [16, 16, 17, 17, 16, 16, 15, 15, 16, 16, 16, 15, 15, 15, 15, 16, 16, 15, 15, 15, 15, 14, 13, 12, 11, 10, 10, 9, 9, 9, 8, 8, 7, 7, 7, 7, 6, 6, 6, 6],
  strip: [6, 6, 7, 7, 7, 6, 6, 6, 5, 5, 5, 5, 6, 6, 6, 7, 7, 7, 6, 6, 6, 5, 5, 6, 6, 6, 7, 7, 6, 6, 5, 5, 5, 6, 6, 6, 7, 7, 6, 6],
};
// UNDER rows lie below the card's edge, so that a storm can lift the river
const UNDER = 5, EDGE_H = 18;
const river = (kind, f) => rows(40, EDGE_H + UNDER, (D, H) => {
  const at = (x, up) => EDGE_H - up;
  EDGE[kind].forEach((h, x) => {
    D(x, at(x, h) - 1, "5"); D(x, at(x, h), (x + f * 4) % 9 < 5 ? "0" : "2");
    for (let y = at(x, h) + 1; y < EDGE_H + UNDER; y++) D(x, y, "1");
  });
  for (const [up, dx, c] of [[2, 0, "0"], [4, 7, "2"], [8, 3, "3"], [11, 8, "0"], [13, 1, "2"]]) for (let x = (f * 3 + dx) % 13; x < 40; x += 13) for (let i = 0; i < 4; i++) if (x + i < 40 && EDGE[kind][x + i] > up + 1) D(x + i, at(0, up), c);
});
// a pale low hump of sand in the low river
const sandbar = () => rows(30, 5, (D, H) => { H(10, 19, 0, "3"); H(6, 24, 1, "3"); H(3, 27, 2, "3"); H(1, 28, 3, "4"); H(0, 29, 4, "2"); D(12, 1, "4"); D(18, 2, "4"); D(9, 3, "3"); });
// the waterline round the legs of whoever stands in it
const wade = (f) => rows(18, 3, (D, H) => { for (let x = f ? 2 : 0; x < 17; x += 5) H(x, x + 2, 0, "l"); H(1, 16, 1, "2"); H(f ? 3 : 7, f ? 8 : 12, 2, "l"); });
const SAND = { dry: ["3", "4", "5"], snow: ["7", "9", "g"], wet: ["5", "6", "z"] };
const sand = (k) => rows(40, 23, (D, H) => { const [c, d, e] = SAND[k]; H(0, 39, 0, d); for (let y = 1; y < 23; y++) H(0, 39, y, c); for (let x = 2; x < 40; x += 7) { D(x, 3 + (x % 3), d); D(x + 3, 9, d); D(x + 1, 14, d); D(x + 4, 19, d); } });
const cracks = (dark) => rows(30, 7, (D, H) => { if (dark) { H(2, 27, 2, "6"); H(0, 29, 3, "6"); H(3, 26, 4, "6"); for (let x = 5; x < 26; x += 8) H(x, x + 3, 3, "l"); return; } for (const [x, y] of [[0, 3], [1, 3], [2, 2], [3, 2], [4, 3], [5, 4], [6, 4], [7, 3], [8, 2], [9, 1], [9, 0], [10, 3], [11, 3], [12, 4], [13, 5], [14, 6], [13, 2], [14, 2], [15, 1], [16, 2], [17, 3], [18, 3], [19, 4], [20, 3], [21, 2], [22, 2], [23, 3], [24, 5], [25, 5], [26, 4], [27, 3], [28, 3], [19, 5], [19, 6], [5, 5], [5, 6]]) D(x, y, "z"); });
const farbank = (snow) => rows(40, 9, (D, H) => { H(0, 39, 7, snow ? "7" : "3"); H(0, 39, 8, snow ? "9" : "5"); for (const [x, r] of [[3, 3], [10, 4], [17, 2], [23, 4], [31, 3], [36, 2]]) for (let y = 0; y < r + 2; y++) { const w = Math.round(r * Math.sin(Math.PI * (y + 1) / (r + 3))); H(x - w, x + w, 6 - (r + 1) + y, y < 2 ? "E" : "e"); } });
const bush = (shirt) => rows(22, 14, (D, H, V) => {
  for (const [x0, y0, x1, y1] of [[10, 13, 3, 4], [10, 13, 7, 2], [11, 13, 13, 3], [12, 13, 19, 5], [10, 13, 1, 9], [12, 13, 21, 10]]) { line_(D, x0, y0, x1, y1, "X"); D(x1, y1, "E"); D(x1 - 1, y1 + 1, "e"); }
  if (shirt) { const c = shirt === 2 ? ["v", "N"] : ["w", "g"]; H(6, 15, 3, c[0]); H(3, 18, 4, c[0]); H(3, 18, 5, c[0]); H(3, 5, 6, c[1]); H(16, 18, 6, c[1]); for (let y = 6; y < 11; y++) H(7, 14, y, c[0]); H(7, 14, 10, c[1]); H(9, 12, 3, c[1]); }
});
const line_ = (D, x0, y0, x1, y1, ch) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) D(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch); };
// 0 full, 1 tipped over, its mouth down, 2 empty
const bucket = (f) => f === 1 ? rows(11, 9, (D, H) => { H(3, 7, 0, "G"); for (let y = 1; y < 5; y++) H(2, 8, y, "G"); D(3, 1, "g"); D(3, 2, "g"); D(3, 3, "g"); H(1, 9, 5, "g"); H(2, 8, 6, "l"); H(2, 8, 7, "l"); for (const x of [2, 4, 5, 8]) D(x, 8, "l"); }) : rows(11, 9, (D, H, V) => { H(3, 7, 0, "z"); V(2, 1, 3, "z"); V(8, 1, 3, "z"); H(2, 8, 4, f ? "g" : "l"); for (let y = 5; y < 9; y++) H(y > 7 ? 3 : 2, y > 7 ? 7 : 8, y, "G"); V(3, 5, 7, "g"); });
// water running down from the tipped bucket, over hair and shoulders
const GUSH = [["l.Nll.Nl.", "lN..l..lN", "Nl.....lN", "l......Nl", "lN......l", ".l.....lN", "l.......l", "N.......l"], ["lN.ll.l.l", "Nl..l..Nl", "l......lN", "lN.....l.", ".l.....Nl", "l.......l", "Nl.....l.", "l.......N"]];
const drum = () => rows(8, 7, (D, H, V, g) => drumAt(g, 1, 0));
const upturned = () => rows(9, 7, (D, H, V) => { H(2, 6, 0, "g"); for (let y = 1; y < 7; y++) H(1, 7, y, "G"); H(0, 8, 6, "g"); V(2, 1, 5, "g"); });
// two blankets, folded flat, one on the other
const blankets = () => rows(20, 5, (D, H) => { H(3, 17, 0, "j"); H(2, 18, 1, "j"); H(2, 17, 2, "J"); H(0, 18, 3, "c"); H(0, 19, 4, "c"); for (let x = 4; x < 17; x += 4) D(x, 1, "I"); D(18, 2, "I"); D(19, 3, "I"); });
const dog = (f) => rows(22, 13, (D, H, V) => {
  // 0/1 walking, 2 swimming, 3 drinking, 4 lying, 5/6 shaking
  const y = f === 4 ? 3 : 0;
  // swimming: head, ear and eye high out of the water, a wet back, the tail's tip
  if (f === 2) {
    H(14, 18, 2, "x"); for (let r = 3; r < 7; r++) H(13, 18, r, "x"); H(18, 20, 5, "x"); H(18, 21, 6, "x"); D(21, 5, "k"); D(17, 4, "k"); V(13, 2, 6, "X"); V(14, 3, 6, "X"); D(12, 3, "X");
    H(12, 17, 7, "x"); H(4, 16, 8, "x"); H(3, 16, 9, "x"); H(5, 10, 8, "X"); D(1, 7, "x"); D(1, 6, "x"); D(2, 8, "x");
    H(0, 21, 10, "1"); H(17, 21, 9, "l"); H(0, 2, 10, "l"); H(5, 9, 10, "l"); H(13, 15, 10, "l"); H(2, 5, 11, "l"); H(11, 14, 11, "l"); H(18, 20, 11, "l"); return;
  }
  const hx = f === 3 ? 15 : 14, hy = f === 3 ? 7 : 1 + y;
  for (let r = 5 + y; r <= 8 + y; r++) H(4, 14, r, "x"); H(4, 14, 8 + y, "X");
  for (let r = hy; r < hy + 4; r++) H(hx, hx + 4, r, "x"); H(hx + 4, hx + 6, hy + 2, "x"); H(hx + 4, hx + 6, hy + 3, "x"); D(hx + 6, hy + 2, "k"); D(hx + 2, hy + 1, "k"); V(hx, hy, hy + 3, "X"); V(hx - 1, hy + 1, hy + 2, "X");
  if (f === 3) { line_(D, 13, 6, 15, 8, "x"); line_(D, 12, 6, 15, 9, "x"); }
  else { H(12, 15, hy + 4, "x"); H(12, 14, hy + 5, "x"); }
  line_(D, 4, 5 + y, 1, f === 1 || f === 6 ? 1 + y : 3 + y, "x");
  if (f === 4) H(12, 20, 12, "x"), H(2, 7, 12, "x");
  else { const s = f === 1 ? 1 : 0; for (const x of [4 + s, 7 - s, 11 + s, 13 - s]) V(x, 9, 12, "x"); }
  if (f >= 5) for (const [x, r] of f === 5 ? [[2, 0], [8, 1], [19, 0], [1, 11], [17, 10], [6, 2]] : [[4, 1], [10, 0], [20, 7], [0, 7], [18, 11], [9, 3]]) { D(x, r, "l"); D(x, r + 1, "N"); }
});
const DROP = [["..N..", ".NlN.", "NlMlN", "NllNN", ".NNN."], [".....", "..N..", ".NlN.", ".NNN.", "....."]];
const SPLASH = [["l.....l", ".l.l.l.", "NlllllN"], [".......", "l..l..l", ".NlllN."]];
// from the gourd's lip down to the foot of the robe, and apart on the board
const STREAM = [["lN....", ".lN...", ".NlN..", "lNllNl"], ["Nl....", ".Nl...", "..lNN.", ".llNlN"]];
const TRICKLE = [["ll....", "..ll..", "....ll"]];
const DUST = [[".444444.", "44334444", "54444445", ".555555."]];
const FOOT = [["zz..", "...z", "zz.."]];
const NOTE = (c) => { const a = ["...cc", "...c.", "...c.", "...c.", ".ccc.", "cccc.", ".cc.."]; return a.map((r) => r.replace(/c/g, c)); };
const BEAT = [["k...", ".k..", ".k..", "k..."], [".k..", "..k.", "..k.", ".k.."]];
// short strokes over a glad head
const CHEER = [["8.....8.....8", ".8....8....8.", "..8...8...8.."]];
const BREATH = [[".NNN.", "NMMMN", ".NNN."]];
const SETTLED = [["99.....99", "7.......7"]];
const FOG = () => { const g = grid(48, 20), [D] = pen(g); const lumps = [[11, 11, 10, 6], [23, 8, 11, 7], [35, 11, 12, 7], [20, 14, 14, 5]]; for (let y = 0; y < 20; y++) for (let x = 0; x < 48; x++) { const d = Math.min(...lumps.map(([cx, cy, rx, ry]) => Math.hypot((x - cx) / rx, (y - cy) / ry))); if (d < 0.75 || (d < 1.15 && (x * 7 + y * 5) % (d < 0.95 ? 3 : 2) === 0)) D(x, y, "I"); } return [out(g)]; };

// ---- the sheets, each painted on first use
const sheet = (make, o = {}) => { let f = null; return { get frames() { return f || (f = make()); }, pal: SJ_PAL, ...o }; };
const LOOK = ["dry", "wet", "cold", "coldwet"];
const FIGS = {}, DRESS = {};
for (const look of LOOK) {
  const defs = {};
  for (const who of Object.keys(CAST)) defs[who] = sheet(() => NAMES.map((n) => sjFig(who, POSES[n], look.startsWith("cold"))), look.endsWith("wet") ? { pal: SJ_WET } : {});
  DRESS[look] = defs;
  FIGS[look] = lazyArt(defs);
}
const flat = (frames) => sheet(frames, { ring: false });
const ART = {
  litter: sheet(() => [litter()]),
  stick: sheet(() => [stick()]),
  pole: sheet(() => [pole()]),
  leaves: sheet(() => [1, 2, 3].map(leaves)),
  branch: sheet(() => [branch()]),
  heap: sheet(() => [heap()]),
  churchFill: flat(() => [church(false)]),
  church: flat(() => [church(true)]),
  doorFill: flat(() => [doorway(false)]),
  door: flat(() => [doorway(true)]),
  halfDoor: flat(() => [halfDoor()]),
  eave: flat(() => [eave()]),
  wall: flat(() => [wall()]),
  post: sheet(() => [post()]),
  churchDoor: flat(() => [churchDoor()]),
  bell: sheet(() => [bell()]),
  lying: sheet(() => [1, 2, 3, 4].map(lying)),
  deep: flat(() => [0, 1].map((f) => river("deep", f))),
  shore: flat(() => [0, 1].map((f) => river("shore", f))),
  strip: flat(() => [0, 1].map((f) => river("strip", f))),
  bar: flat(() => [sandbar()]),
  gush: flat(() => GUSH),
  wade: flat(() => [0, 1].map(wade)),
  sand: flat(() => ["dry", "snow", "wet"].map(sand)),
  cracks: flat(() => [cracks(false), cracks(true)]),
  farbank: flat(() => [farbank(false), farbank(true)]),
  bush: sheet(() => [bush(0), bush(1), bush(2)]),
  bucket: sheet(() => [0, 1, 2].map(bucket)),
  drum: sheet(() => [drum()]),
  upturned: sheet(() => [upturned()]),
  blankets: sheet(() => [blankets()]),
  dog: sheet(() => [0, 1, 2, 3, 4, 5, 6].map(dog)),
  drop: flat(() => DROP),
  splash: flat(() => SPLASH),
  stream: flat(() => STREAM),
  trickle: flat(() => TRICKLE),
  dust: flat(() => DUST),
  foot: flat(() => FOOT),
  note: flat(() => ["F", "N", "E"].map(NOTE)),
  beat: flat(() => BEAT),
  cheer: sheet(() => CHEER),
  breath: flat(() => BREATH),
  settled: flat(() => SETTLED),
  fog: flat(FOG),
};
const sprites = lazyArt(ART);

// ---- which sequence plays when (pure)
const TABLE = { small: ["dry-night"], dawn: ["canopy"], morning: ["procession", "the-bath", "splash"], afternoon: ["splash", "sky-watch", "drying"], dusk: ["carried-home"], night: ["dry-night"] };
const LENGTHS = { "dry-night": 10, canopy: 14, procession: 18, "the-bath": 19, splash: 30, "sky-watch": 14, drying: 12, "carried-home": 15 };
// where the scene stands ready when rain opens it (ms)
const READY = { "dry-night": 0, canopy: 5200, procession: 10500, splash: 26500, "sky-watch": 0, drying: 0, "carried-home": 0 };
const HALT = 3000;
// in the rain the town is in the river already when `splash` opens: everybody
// looks up, and the scene runs on from there (ms)
const RUNS_ON = 12600;
const readyOf = (name, env) => (env.storm && name === "procession" ? 2600 : env.storm && name === "splash" ? 0 : READY[name]);
const resumeOf = (name, env) => (name === "splash" && !env.storm ? RUNS_ON : readyOf(name, env));
const phaseKey = (ctx) => (ctx.phase === "night" && ctx.rising ? "small" : ctx.phase || "afternoon");
const sceneOf = (ctx) => TABLE[phaseKey(ctx)] || TABLE.afternoon;
const planOf = (ctx, n = 0) => { const L = sceneOf(ctx); return L[phaseKey(ctx) === "afternoon" ? n % L.length : Math.min(n, L.length - 1)]; };

function weatherOf(ctx) {
  const fam = ctx.family, t = ctx.temperature;
  const storm = fam === "storm", rain = fam === "rain" || storm, snow = fam === "snow";
  const cold = snow || ctx.band === "freezing" || ctx.band === "cold" || (typeof t === "number" && t < 10);
  return {
    rain, storm, snow, cold, cool: cold || (typeof t === "number" && t < 14),
    wind: windOf(ctx) >= 2 && !storm, fog: fam === "fog", breath: ctx.band === "freezing",
    cloud: !rain && (fam === "cloud" || fam === "cloudy" || /cloud/.test(ctx.condition || "")),
    clear: !rain && (fam === "clear" || ctx.condition === "sunny"),
  };
}
// the whole day's facts for one scene: wet already, rain seen, after the day
const factsOf = (ctx, D = {}) => ({ wet: ctx.phase === "afternoon" || ctx.phase === "dusk" || !!D.wet, rained: weatherOf(ctx).rain || !!D.rain, after: ctx.phase === "night" && !ctx.rising });
const lengthOf = (name, env) => (!env.rain || name === "the-bath" ? 0 : HALT - resumeOf(name, env)) + LENGTHS[name] * 1000;

// ---- the pictures of one moment (pure)
// G: { W, H, env, narrow, band, wet, rained, after }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const beat = (t, ms) => Math.floor(t / ms) % 2;

function route(t, pts) {
  if (t < pts[0][0]) return { x: pts[0][1], y: pts[0][2], moving: false, before: true, dir: 0 };
  for (let i = 1; i < pts.length; i++) if (t < pts[i][0]) {
    const [t0, x0, y0] = pts[i - 1], [t1, x1, y1] = pts[i], u = (t - t0) / (t1 - t0);
    return { x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u, moving: x1 !== x0 || y1 !== y0, dir: Math.sign(x1 - x0) };
  }
  const [, x, y] = pts[pts.length - 1];
  return { x, y, moving: false, dir: 0 };
}
const edgeFade = (x, W) => clamp((Math.min(x, W - x) + 12) / 22, 0, 1);
const zOf = (y) => 60 - Math.round(y);
const thing = (list, k, sp, x, y, o = {}) => list.push({ k, sp, f: o.f || 0, x, y, flip: !!o.flip, op: o.op == null ? 1 : o.op, z: o.z == null ? 5 : o.z });

// ---- the ground of a scene: sand, with the river's edge known at every x.
// list.ground: where the bank bends (s0), how high the river is, the sand's top
const SAND_TOP = 46, TILE = 80;
function shoreAt(g, x) {
  if (!g || g.road) return -20;
  x = Math.max(0, x);
  const kind = x < g.s0 ? "deep" : x < g.s0 + TILE ? "shore" : "strip", from = kind === "deep" ? 0 : kind === "shore" ? g.s0 : Math.max(0, g.s0 + TILE);
  const c = Math.floor((x - from) / 2);
  return EDGE[kind][((c % 40) + 40) % 40] * 2 + g.level;
}
// marks a thing as standing on the bank or in the water
const mark = (list, it, cut = 0, water = false) => { const g = list.ground; if (!g) return; it.on = water ? "water" : "bank"; it.line = Math.round(shoreAt(g, it.x)); it.top = g.top; it.cut = cut; };
// a thing with its foot on the sand
const stand = (list, k, sp, x, y, o = {}) => { thing(list, k, sp, x, y, { z: zOf(y), ...o }); mark(list, list[list.length - 1]); };
// a figure at (x, y): on sand y is where the feet are; below the river's edge y
// is the waterline and the legs go in, to the knee or only to the ankle
function man(list, G, who, x, y, pose, o = {}) {
  // (the bearers never fade apart from what they carry: the card's edge cuts them)
  const op = (o.op == null ? 1 : o.op) * (o.whole ? 1 : edgeFade(x, G.W));
  if (op <= 0.02) return;
  const z = o.z == null ? zOf(y) : o.z, wet = o.wet != null ? o.wet : G.wet && who !== "dr" && who !== "fl" && who !== "ow";
  const deep = o.ankle ? 5 : CAST[who].kid ? 8 : 11, cut = Math.round(clamp((shoreAt(list.ground, x) - y) * 3, 0, deep));
  const it = { k: o.k || who, sp: who, fig: true, f: F[pose], x, y: y - cut, yp: y, flip: !!o.flip, op, z, wet, cut };
  list.push(it); mark(list, it, cut, cut > 0); it.cut = cut;
  if (cut > 2) thing(list, `wd-${o.k || who}`, "wade", x, y - 4, { f: Math.abs(Math.round(x / 7)) % 2, z: z + 0.5, op: op * 0.9 });
}

// an actor along a way: walking poses while it moves, else pose
function actor(list, G, t, who, pts, pose, o = {}) {
  const r = route(t, pts);
  const walk = o.walk || ["wa", "wb"];
  const p = r.moving ? walk[beat(t, o.step || 230)] : typeof pose === "function" ? pose(t) : pose;
  const face = r.moving && r.dir ? r.dir : o.face || 1;
  man(list, G, who, r.x, r.y, p, { ...o, flip: face < 0 });
  return r;
}
// thrown water: drops along an arc, and the splash where it lands. It always
// flies to the left, away from the litter; a strong wind holds it back, so that
// it falls short, on somebody else
const HEADING = -1;
function toss(list, G, t, k, t0, from, to, o = {}) {
  const n = o.n || 8, ms = 650, back = G.env.wind ? Math.min(34, (from[0] - to[0]) * 0.6) : 0, h = o.h == null ? 22 : o.h;
  const x1 = Math.min(to[0] + back, from[0] - 4);
  if (t < t0 || t > t0 + ms + n * 60 + 350) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 50) / ms;
    if (u < 0 || u > 1) continue;
    const x = Math.min(from[0], from[0] + (to[0] - from[0]) * u + (x1 - to[0]) * u * u + (i % 3 - 1) * 3);
    thing(list, `${k}d${i}`, "drop", x, from[1] + (to[1] - from[1]) * u + h * Math.sin(Math.PI * u) - (i % 2) * 5, { z: 70, f: i % 2 });
  }
  if (t > t0 + ms && t < t0 + ms + 420) thing(list, `${k}s`, "splash", x1, to[1] - 3, { f: t > t0 + ms + 210 ? 1 : 0, z: 71 });
}
// a thrower: scoop, then fling, every period from t0
const throwPose = (t, t0, period, hat, rest = "stand") => { if (t < t0) return rest; const u = (t - t0) % period; return u < 450 ? (hat ? "hatScoop" : "scoop") : u < 1150 ? (hat ? "hatFling" : "fling") : rest; };
// in the cold only the fingers go in, and flick a few drops
const flickPose = (t, t0, period, rest = "stand") => { if (t < t0) return rest; const u = (t - t0) % period; return u < 450 ? "scoop" : u < 950 ? "flickF" : rest; };
const repeat = (t0, t1, period, fn) => { for (let s = t0, i = 0; s < t1; s += period, i++) fn(s + 450, i); };
const note = (t, x, y, c, dx = 6) => ({ t, x, y, c, dx });
const every = (from, to, ms, fn) => { const a = []; for (let t = from, i = 0; t < to; t += ms, i++) a.push(fn(t, i)); return a; };

// (the last one is cut off at `to`: two see-through tiles never lie over each other)
const tiles = (list, k, sp, from, to, y, o = {}) => { for (let i = 0, x = from; x < to; i++, x += TILE) { thing(list, `${k}${i}`, sp, x + TILE / 2, y, o); list[list.length - 1].w = Math.min(TILE, to - x); } };
// the bank: sand over the whole width, and the river along its lower edge. Left
// of s0 the river is broad, over the next 80 px the bank bends round it, and to
// the card's right side it runs out as a strip (s0 = -80: a strip all along)
function bank(list, G, t, s0, o = {}) {
  const { W, env } = G, f = beat(t, env.wind ? 500 : 1300), drop = o.drop || 0;
  const level = (env.storm ? 6 : env.clear ? -2 : 0) - drop, wy = level - UNDER * 2, op = 0.88;
  list.ground = { s0, level, top: SAND_TOP - drop };
  tiles(list, "sand", "sand", 0, W, -drop, { f: env.snow ? 1 : o.dark || env.rain ? 2 : 0, z: 1, op: 0.88 });
  if (s0 > 0) tiles(list, "deep", "deep", 0, s0, wy, { f, z: 2, op });
  if (s0 > -TILE) tiles(list, "shore", "shore", s0, Math.min(W, s0 + TILE), wy, { f, z: 2, op });
  tiles(list, "strip", "strip", Math.max(0, s0 + TILE), W, wy, { f, z: 2, op });
  if (G.band) return;
  if (!env.fog) tiles(list, "far", "farbank", 0, W, SAND_TOP - 2, { f: env.snow ? 1 : 0, z: 0, op: 0.6 });
  else for (const [i, x] of [[0, 40], [1, W * 0.4], [2, W - 60]]) thing(list, `fog${i}`, "fog", x, 34 + (i % 2) * 8, { z: 1.6, op: 0.75 });
  // a hot clear day leaves a sandbar in the low river
  if (env.clear) thing(list, "bar", "bar", o.bar || (s0 > 0 ? 42 : W * 0.62), s0 > 0 && !o.bar ? 11 : -2, { z: 2.5 });
}
const DOOR = 40, ROAD_TOP = 22, WALL = 18;
// the church's porch in a storm
const PORCH = DOOR + 116;
function street(list, G) {
  const { W, env } = G;
  list.ground = { road: true, top: ROAD_TOP };
  tiles(list, "road", "sand", 0, W, ROAD_TOP - SAND_TOP, { f: env.snow ? 1 : env.rain ? 2 : 0, z: 1, op: 0.9 });
  // the river shines behind the street's far end, trees beyond it
  thing(list, "end", "shore", W - 30, 2, { flip: true, z: 0.5, op: 0.85 });
  list[list.length - 1].cut = ROAD_TOP - 2;
  if (!env.fog) thing(list, "endTrees", "farbank", W - 24, 34, { f: env.snow ? 1 : 0, z: 0.2, op: 0.6 });
  thing(list, "churchF", "churchFill", DOOR, WALL, { z: 2.1, op: 0.45 });
  thing(list, "church", "church", DOOR, WALL, { z: 2.2 });
  thing(list, "bushA", "bush", DOOR + 36, WALL, { z: 2.05, op: 0.8 });
  thing(list, "cracks", "cracks", W * 0.8, 6, { f: env.rain ? 1 : 0, z: 2.4 });
  if (env.fog) for (const [i, x] of [[0, 50], [1, W * 0.6]]) thing(list, `fog${i}`, "fog", x, 32, { z: 2.6, op: 0.75 });
}
// the porch from x0 to x1: its eaves' lower edge at `up`, its floor at `foot`;
// the church's wall behind it to x2, the door and the bell at `dx`
function porchRun(list, x0, x1, up, foot, o = {}) {
  const from = list.length;
  tiles(list, "porch", "eave", x0, x1, up, { z: 88 });
  list[from].k = "porch";
  const wallTo = o.wallTo || x1, base = o.base == null ? foot : o.base;
  if (wallTo > x0) tiles(list, "wall", "wall", o.wallFrom || x0, wallTo, up - 76, { z: 2.05, op: 0.45 });
  for (const it of list) if (it.sp === "wall") it.cut = base - up + 76;
  (o.posts || [x0 + 5, x1 - 5]).forEach((x, i) => { thing(list, `pillar${i}`, "post", x, up - 76, { z: 2.6 }); list[list.length - 1].cut = foot - up + 76; });
  if (o.dx) { thing(list, "church", "churchDoor", o.dx, Math.min(base, up - 50), { z: 2.1, op: 0.9 }); thing(list, "bell", "bell", o.dx, up - 14, { z: 2.7 }); }
}
const EAVE = 94, EAVE_STREET = 74, EAVE_BAND = 80, WALL_FOOT = 42;
// the canopy's poles and leafy roof
const POLES = [[-31, 0], [31, 0], [-20, 8], [22, 8]];
function canopy(list, cx, y, o = {}) {
  const n = o.poles == null ? 4 : o.poles, roof = o.roof == null ? 3 : o.roof;
  POLES.slice(0, n).forEach(([dx, dy], i) => stand(list, `post${i}`, "pole", cx + dx, y + dy, { z: i > 1 ? 4 : 5 }));
  if (roof) thing(list, "roof", "leaves", cx, y + 62, { f: roof - 1, z: zOf(y) + 3 });
}
// the litter on its two forked sticks, its board's foot at y
const LSTICK = 7, LHALF = 42;
function standLitter(list, x, y) {
  for (const [i, dx] of [[0, -35], [1, 35]]) stand(list, `fork${i}`, "stick", x + dx, y, { z: zOf(y) - 2 });
  thing(list, "litter", "litter", x, y + LSTICK, { z: zOf(y) - 1 });
}
// its place on the bank: under the canopy, in a storm under the church's porch,
// which then reaches from x0 over everybody
const LY = 20;
function shelter(list, G, lx, x0 = 0) {
  if (G.env.storm) porchRun(list, x0, G.W, EAVE, LY, { base: WALL_FOOT, dx: lx - 48, posts: [x0 + 5, lx - 98, G.W - 4].filter((x) => x > x0) });
  else canopy(list, lx, LY);
  standLitter(list, lx, LY);
}
// the street's storm: the porch runs along the church's front and on
const PORCH_Y = 8;
const streetPorch = (list, G) => { porchRun(list, 0, G.W, EAVE_STREET, 12, { base: WALL, wallFrom: 73, wallTo: Math.min(G.W, PORCH + 56), posts: [3, PORCH - 54, PORCH + 54, G.W - 4] }); };
// who stands where beside the porch's litter, from the litter to the right edge
function porchRing(G) {
  const x0 = PORCH + 72, x1 = G.W - 20, room = Math.floor((x1 - x0) / 19) + 1;
  const names = G.narrow || room < 3 ? [] : room >= 7 ? ["fa", "m2", "m1", "boy", "mo", "girl", "fm"] : room >= 5 ? ["fa", "m1", "boy", "mo", "fm"] : ["fa", "boy", "fm"];
  return names.map((who, i) => [who, x0 + ((x1 - x0) * i) / Math.max(1, names.length - 1), i % 2 ? 15 : 6]);
}
// how the four hold the litter at each height above the ground
const gripAt = (up) => (up > 21 ? "carry" : up > 12 ? "carryMid" : "carryLow");

// ---- the scenes
// the column in the street: musicians, the litter on four, the town in twos;
// dir 1 goes right, -1 left; L is the litter's middle, o.up how high it is held.
// The four and the litter are one: they come out of the church's door and go in
// at it together
const AHEAD = { dr: 112, fl: 82 }, AHEAD_HOME = { dr: 100, fl: 72 };
const FOUR = [["m1", 40], ["m2", 26, 8], ["fa", -40], ["yw", -26, 8]];
function column(list, G, t, L, dir, o = {}) {
  const y = o.y == null ? 6 : o.y, home = !!o.home, lead = home ? AHEAD_HOME : AHEAD;
  const at = (dx) => L + dir * dx;
  const op = (x) => (!G.band ? clamp((x - DOOR + 8) / 16, 0, 1) : 1);
  const s = beat(t, 260), flip = dir < 0, still = o.still, up = o.up == null ? 26 : o.up;
  const put = (who, dx, pose, more = {}) => man(list, G, who, at(dx), y, pose, { flip, op: op(at(dx)), ...more });
  put("dr", lead.dr, still ? `drum${s}` : s ? "drumWb" : "drumWa");
  put("fl", lead.fl, still ? `flute${s}` : s ? "fluteWb" : "fluteWa");
  // two bearers before and two behind, the far one of each pair a step up and behind
  const one = G.band ? 1 : clamp((L - DOOR - 8) / 16, 0, 1);
  if (one > 0.02 && L > -90 && L < G.W + 90) {
    FOUR.forEach(([who, dx, far], i) => {
      const b = (s + i) % 2, pose = still ? gripAt(up) : b ? "carryA" : "carryB";
      man(list, G, who, at(dx), y + (far || 0), pose, { flip, op: one, whole: true, z: far ? zOf(y) - 3 : zOf(y) });
    });
    thing(list, "litter", "litter", L, y + up, { z: zOf(y) - 1, op: one });
  }
  if (!o.litterOnly) {
    const walk = (i) => (home ? (still ? "shoesS" : (s + i) % 2 ? "shoesA" : "shoesB") : null);
    // going home they walk farther apart, the shoes held out before them
    const [dGm, dMo, dGirl, dBoy, dFm] = home ? [-76, -110, -144, -178, -212] : [-76, -94, -114, -150, -176];
    put("gm", dGm, walk(0) || (s ? "gourdWa" : "gourdWb"));
    man(list, G, "mo", at(dMo), y + 8, walk(1) || (s ? "wa" : "wb"), { flip, op: op(at(dMo)), z: zOf(y) - 3 });
    // the children with the bucket between them
    put("girl", dGirl, walk(0) || (s ? "bkBackA" : "bkBackB"));
    if (home) man(list, G, "boy", at(dBoy), y + 8, walk(1), { flip, op: op(at(dBoy)), z: zOf(y) - 3 }); else put("boy", dBoy, s ? "bkB" : "bkA");
    if (!home) { const g = list.find((i) => i.k === "girl"), b = list.find((i) => i.k === "boy"); if (g && b) thing(list, "bucket", "bucket", at(-132), y + 4, { z: zOf(y) + 1, op: Math.min(g.op, b.op) }); }
    put("fm", dFm, walk(0) || (s ? "wa" : "wb"));
  }
  if (!still) {
    const people = list.filter((i) => i.fig && i.yp === y && i.op > 0.8 && i.sp !== "ow");
    people.forEach((p, i) => {
      const u = ((t + i * 310) % 900) / 600;
      if (u <= 1 && !G.env.rain && !G.env.snow) thing(list, `dust${i}`, "dust", p.x - dir * (8 + u * 6), y - 2 + u * 8, { z: p.z + 0.6, op: 0.95 - u * 0.6 });
    });
  }
}
// wind: dust blows along the ground, to the right like all else
function gust(list, G, t) {
  if (!G.env.wind) return;
  // (never across the saint's figure)
  const saint = list.find((i) => i.k === "litter");
  for (let i = 0; i < 5; i++) { const x = ((t / 11 + i * 83) % (G.W + 30)) - 10; if (!saint || Math.abs(x - saint.x) > 26) thing(list, `gust${i}`, "dust", x, 16 + (i % 3) * 9, { z: 65, op: 0.75 * edgeFade(x, G.W) }); }
}
// footprints in the dust behind those who went home wet
function prints(list, G, from, dir) {
  for (let x = from, i = 0; x > DOOR && x < G.W && i < 30; x -= dir * 15, i++) thing(list, `print${Math.round(x / 15)}`, "foot", Math.round(x / 15) * 15, 2 + (Math.round(x / 15) % 2) * 3, { z: 4, op: 0.9, flip: dir < 0 });
}

// everybody's place in the river when all are in it: [x, waterline], x for a
// card whose grandmother stands at 180; the old farmer farthest from the litter
const SPOT = { fm: [30, 6], m1: [66, 6], girl: [98, 6], boy: [142, 6], gm: [172, 6], m2: [48, 24], fa: [82, 24], yw: [114, 24], mo: [140, 24] };
const LANE = 39;
// the places of `splash` on a card: the litter, the grandmother, the river's bend
function places(G) {
  const { W, narrow } = G, lx = W - 44, board = lx - LHALF, gx = narrow ? W - 46 : board - 100;
  const k = clamp((gx - 8) / 172, 0.6, 1.35), X = (x) => Math.round(gx - 8 - (172 - x) * k);
  return { lx, board, gx, X, s0: Math.max(0, gx - 80) };
}
// who throws without a stop where rain opens the scene: from when, how often (ms)
const FIGHT = { m1: [13300, 1900], m2: [12700, 1500], fa: [13000, 1700], yw: [13600, 1600], mo: [12900, 2100] };
const SCENES = {
  "dry-night"(G, t) {
    const list = [], { W } = G, fx = Math.round(W * 0.56), rain = G.rained;
    bank(list, G, t, 10, { dark: rain });
    if (G.env.storm) porchRun(list, fx - 60, Math.max(fx + 16, Math.min(fx + 56, W - 84)), EAVE, LY, { base: WALL_FOOT, dx: fx - 30 });
    for (const [i, x] of [[0, fx - 52], [1, fx + 44], [2, W - 50]]) thing(list, `crack${i}`, "cracks", x, 22 + (i % 2) * 6, { f: rain ? 1 : 0, z: 5 });
    if (G.after) {
      canopy(list, W - 44, LY, { roof: 0 });
      for (let i = 0; i < 16; i++) { const x = 92 + ((i * 47) % (W - 110)); thing(list, `print${i}`, "foot", x, 17 + (i % 4) * 4, { z: 6, flip: i % 3 === 0 }); }
    }
    stand(list, "upturned", "upturned", fx - 2, 20, { z: zOf(20) - 1 });
    // he looks up, fans himself with his hat for a while, and looks up again
    man(list, G, "fm", fx, 20, rain ? "perchSmile" : t > 3600 && t < 6800 ? `perchFan${beat(t, 380)}` : "perchLook", { z: zOf(20) });
    return { list };
  },
  canopy(G, t) {
    const list = [], { W } = G, cx = W - 46, y = LY;
    bank(list, G, t, 10, { drop: G.band ? 4 : 0 });
    // the two bring the poles from the heap and set them two by two, then the branches
    const heapX = cx - 78;
    stand(list, "heap", "heap", heapX, y, { z: zOf(y) - 3 });
    const left = t < 1300 ? 4 : t < 3500 ? 2 : 0;
    if (left) stand(list, "lying", "lying", heapX - 6, y - 5, { f: left - 1, z: zOf(y) - 2 });
    const carry = (who, k, t0, spot, dy) => {
      // bend at the heap, lift, walk to the spot, plant
      const r = route(t, [[t0 + 500, heapX + (who === "fm" ? -8 : 8), y], [t0 + 1600, spot - 14, y]]);
      const pose = t < t0 + 500 ? "poleLow" : r.moving ? (beat(t, 230) ? "poleA" : "poleB") : "pole";
      man(list, G, who, r.x, y, pose, { flip: false });
      if (t >= t0 + 500) thing(list, k, "pole", r.x + 14, y + (r.moving || t < t0 + 1600 ? 8 : dy), { z: zOf(y) + 2 });
    };
    const plan = [["fm", 0, 800], ["m1", 1, 800], ["fm", 2, 3000], ["m1", 3, 3000]];
    for (const [who, i, t0] of plan) {
      const [dx, dy] = POLES[i];
      if (t >= t0 + 2000) stand(list, `post${i}`, "pole", cx + dx, y + dy, { z: i > 1 ? 4 : 5 }); else if (t >= t0) carry(who, `post${i}`, t0, cx + dx, dy);
    }
    // branches, three loads laid by the two together
    const load = Math.floor((t - 5400) / 2200);
    const roof = t < 7000 ? 0 : Math.min(3, Math.floor((t - 7000) / 2200) + 1);
    if (roof) thing(list, "roof", "leaves", cx, y + 62, { f: roof - 1, z: zOf(y) + 3 });
    for (const [who, x, i] of [["fm", cx - 44, 0], ["m1", cx + 24, 1]]) {
      if (plan.some(([w, , t0]) => w === who && t >= t0 && t < t0 + 2000)) continue;
      const u = t - 5400 - load * 2200;
      let pose = "stand";
      if (t < 800) { const r = route(t, [[0, W + 10 + i * 30, y], [800, heapX + (i ? 8 : -8), y]]); man(list, G, who, r.x, y, beat(t, 200) ? "wa" : "wb", { flip: true }); continue; }
      if (t >= 5000 && load >= 0 && load < 3) {
        pose = u < 700 ? "branch" : u < 1700 ? "lift" : "stand";
        if (u < 1700) thing(list, `br${i}`, "branch", x, y + (u < 700 ? 22 : 22 + Math.min(28, ((u - 700) / 600) * 28)), { z: zOf(y) + 4 });
      } else if (t > 12000) pose = "standUp";
      man(list, G, who, x, y, pose, { flip: i === 1 });
    }
    // the dog wades in, drinks, lies down in the shallows
    const d = route(t, [[1500, W + 16, 40], [4200, 120, 40], [5200, 78, 18], [6000, 58, 8]]);
    if (!d.before) thing(list, "dog", "dog", d.x, d.y, { f: d.moving ? beat(t, 180) : t < 9000 ? 3 : 4, flip: true, z: zOf(d.y), op: edgeFade(d.x, W) });
    if (!d.before && t > 5900) thing(list, "wd-dog", "wade", d.x - 4, 6, { f: beat(t, 700), z: zOf(8) + 0.6 });
    return { list };
  },
  procession(G, t) {
    const list = [], { W, env, narrow } = G;
    street(list, G);
    if (env.storm) return porchProcession(list, G, t);
    // the old woman at her doorway, up on the step (in the rain, where the
    // column halts, a little nearer to the church, so that the litter leaves her free)
    if (!narrow) {
      const ox = Math.round(W * (env.rain ? 0.48 : 0.62));
      thing(list, "doorF", "doorFill", ox, WALL, { z: 2.4, op: 0.45 });
      thing(list, "door", "door", ox, WALL, { z: 2.5 });
      man(list, G, "ow", ox, WALL + 30, "hatChest", { z: 3, flip: true, wet: false });
      list[list.length - 1].on = "step";
      thing(list, "half", "halfDoor", ox, WALL + 30, { z: 3.3 });
    }
    const speed = narrow ? 23 : 27, L = DOOR - 84 + (speed * t) / 1000, lead = (u) => DOOR - 84 + (speed * u) / 1000 + 112;
    column(list, G, t, L, 1);
    const notes = every(600, LENGTHS.procession * 1000 - 500, 1300, (u, i) => note(u, lead(u) + 8, 60, i % 3, 8)).filter((m) => m.x > DOOR + 22);
    gust(list, G, t);
    const dx = lead(t) + 27;
    if (dx < W - 8 && dx > DOOR + 20) thing(list, "beat", "beat", dx, 20, { f: beat(t, 320), z: 75 });
    return { list, notes };
  },
  "the-bath"(G, t) {
    const list = [], { W, env, narrow } = G, storm = env.storm;
    const lx = storm ? PORCH : W - 44, y = storm ? PORCH_Y : LY;
    if (storm) { street(list, G); streetPorch(list, G); } else { bank(list, G, t, -80); canopy(list, lx, y); }
    // carried in and set down on the two forked sticks; in a storm, and where
    // the card has room for two people only, it stands there already
    const carried = !storm && !narrow, inT = 3500, downT = 4700;
    const bx = carried ? route(t, [[0, lx + 70, y], [inT, lx, y]]).x : lx;
    const up = carried ? 26 + (LSTICK - 26) * clamp((t - inT) / (downT - inT), 0, 1) : LSTICK;
    for (const [i, dx] of [[0, -35], [1, 35]]) stand(list, `fork${i}`, "stick", lx + dx, y, { z: zOf(y) - 2 });
    thing(list, "litter", "litter", bx, y + up, { z: zOf(y) - 1 });
    const look = t > 14600 && t < 17200, lo = storm ? 6 : LY - 1, hi = storm ? 15 : 37;
    const calm = (who) => (CAST[who].hat ? (look ? "offLook" : "off") : look ? "lookPlain" : "stand");
    // the town stands back in a half ring of two rows, hats off; the musicians at its end
    if (storm) for (const [who, x, yy] of porchRing(G)) man(list, G, who, x, yy, calm(who), { flip: true });
    else if (!narrow) {
      const x0 = 28, gap = (lx - 158 - x0) / 5, spot = (i) => [x0 + gap * i, i % 2 ? hi : lo];
      ["fm", "girl", "mo", "boy"].forEach((who, i) => man(list, G, who, ...spot(i), calm(who)));
      FOUR.forEach(([who, dx0, far = 0], i) => {
        const dx = -dx0, z = far ? zOf(y) - 3 : zOf(y);
        if (t < inT) man(list, G, who, bx + dx, y + far, beat(t + i * 260, 260) ? "carryA" : "carryB", { flip: true, whole: true, z });
        else if (t < downT) man(list, G, who, lx + dx, y + far, gripAt(up), { flip: true, whole: true, z });
        // nobody goes past the figure: the front two join the ring, the other two
        // stay on their side, she beside the arch, he a step off the card
        else if (i < 2) {
          const [x, yy] = spot(5 - i), done = downT + 2600 + i * 500;
          actor(list, G, t, who, [[downT, lx + dx, y + far], [downT + 450, lx + dx - 20, 34 + i * 4], [done - 300, x + 10, Math.max(yy, 34)], [done, x, yy]], (s) => (s < done + 300 ? "hatUp" : calm(who)), { face: 1 });
        } else if (who === "yw") actor(list, G, t, who, [[downT, lx + dx, y + far], [downT + 500, lx + 32, 32]], (s) => (s < downT + 900 ? "hatUp" : look ? "offChestLook" : "offChest"), { face: -1, whole: true });
        else actor(list, G, t, who, [[downT, lx + dx, y], [downT + 1000, W + 16, y]], "stand", { face: 1, whole: true });
      });
    }
    // the grandmother: dips, comes to the litter, pours, three times, then steps
    // back. She stands beside the figure, never before it
    const px = lx - 35, qx = lx - (storm ? 62 : 56), py = y + 2, qy = storm ? y : 11;
    const T0 = 6400, CY = 2700, n = Math.floor((t - T0) / CY), u = t - T0 - n * CY;
    let pose = "gourd", x = qx, yy = qy, flip = false, pouring = false;
    if (storm) stand(list, "bucket", "bucket", qx - 22, y - 2, { z: zOf(y) + 1 });
    if (t >= T0 && n < 3) {
      const r = route(u, [[800, qx, qy], [1200, px, py], [2200, px, py], [2600, qx, qy]]);
      x = r.x; yy = r.y;
      pouring = u >= 1300 && u < (env.snow ? 1650 : 2100);
      pose = u < 800 ? "dip" : r.moving ? (beat(t, 200) ? "gourdWa" : "gourdWb") : pouring ? "pour" : "gourd";
      flip = u < 800 || u >= 2200;
    } else if (n >= 3) pose = look ? "lookPlain" : "gourd";
    else if (carried) {
      // she walks up from the ring while the litter is set down
      const r = route(t, [[3600, lx - 138, 24], [6000, qx, qy]]);
      x = r.x; yy = r.y;
      if (r.moving) pose = beat(t, 230) ? "gourdWa" : "gourdWb";
    }
    man(list, G, "gm", x, yy, pose, { wet: false, flip, z: Math.max(zOf(yy), zOf(y) + 0.2) });
    if (t < T0 + 1200) gust(list, G, t);
    // from the gourd over the figure's feet and the board, off it, and down the sand
    if (pouring) {
      if (env.snow) thing(list, "drip0", "drop", lx - 8, y + 20 - ((u - 1300) / 350) * 6, { f: 1, z: 72 });
      else thing(list, "stream", "stream", lx - 4, y + 17, { f: beat(t, 120), z: 72 });
    }
    if (t >= T0 && n < 3 && u > 1500 && !env.snow) for (let i = 0; i < 3; i++) { const v = ((u - 1500 + i * 220) % 700) / 700; thing(list, `drip${i}`, "drop", lx - 14 + i * 5, y + LSTICK - 2 - v * 8, { z: 72, op: 1 - v * 0.4 }); }
    if (t > T0 + 1800 && !env.snow) thing(list, "trickle", "trickle", lx - 16, y - 8, { z: zOf(y) + 0.5, op: 0.9 });
    // the musicians stop and take their hats off; then the drum starts again
    const mx = narrow ? 34 : storm ? 62 : lx - 84, bare = t > downT + 400 && t < 16800, lifts = t > downT && t < 17200 && !bare;
    man(list, G, "dr", mx, hi, lifts ? "hatUp" : bare ? (look ? "offDrumLook" : "offDrum") : `drum${beat(t, 320)}`);
    if (lifts) thing(list, "drum", "drum", mx + 5, hi + 8, { z: zOf(hi) + 0.3 });
    if (!narrow) man(list, G, "fl", storm ? 30 : mx - 28, storm ? 6 : hi, lifts ? "hatUp" : bare ? (look ? "offFluteLook" : "offFlute") : t < inT ? `flute${beat(t, 640)}` : "fluteDown");
    return { list, notes: every(17200, 17601, 400, (s, i) => note(s, mx, 78, i % 3, 8)) };
  },
  splash(G, t) {
    if (G.env.storm) return underPorch(G, t);
    const list = [], { W, env, narrow } = G, cool = env.cool, { lx, board, gx, X, s0 } = places(G);
    bank(list, G, t, s0, { bar: narrow ? W - 30 : gx + 74 });
    if (!narrow) {
      shelter(list, G, lx);
      man(list, G, "dr", board - 18, LY + 1, `drum${beat(t, 320)}`);
      man(list, G, "fl", board - 42, 37, `flute${beat(t, 640)}`);
    }
    const who = {}, at = (n) => [X(SPOT[n][0]), SPOT[n][1]], rain = env.rain;
    // (in the rain they are in the river from the start: no way in)
    const A = (name, pts, pose, o = {}) => { if (rain && !KIDS.includes(name) && name !== "gm") pts = [[0, ...at(name)]]; who[name] = actor(list, G, t, name, pts, pose, { ankle: cool && !KIDS.includes(name), wet: G.wet || env.rain || t >= (o.at || 0), ...o }); };
    const act = (s, s0, period, rest, hat) => (cool ? flickPose(s, s0, period, rest) : throwPose(s, s0, period, hat, rest));
    // how high the two hold the bucket: 0 at their sides, 1 over her head
    const liftAt = (s) => (cool ? 0 : clamp(Math.min((s - 17000) / 800, (20200 - s) / 700), 0, 1));
    // the children run down the sand with the bucket between them, fill it in the
    // river, bring it up to the grandmother, pour, and take it back in
    const kx = X(88), kid = (side) => {
      const d = side < 0 ? 0 : 44, me = side < 0 ? "girl" : "boy", by = gx - 32 + (d ? 48 : 0), go = [...(rain ? [[13600, ...at(me)]] : [[0, -64 + d, LANE], [2400, X(56) + d, LANE], [3800, kx + d, 6], [13600, kx + d, 6]]), [15100, gx - 62 + d, 14], [16200, by, 30], [20700, by, 30], [22300, ...at(me)]];
      const pose = (s) => {
        if (s < 4200) return "bk";
        if (s < 5400) return "bkLow";
        if (s < 12400) return Math.floor((s - 5400) / 700) % 3 === (side < 0 ? 0 : 1) ? "bkWave" : "bk";
        if (s < 13600) return "bkLow";
        if (cool && s > 17300 && s < 19800) return beat(s, 500) ? "bkWave" : "bk";
        const h = liftAt(s);
        if (s < 22300) return h > 0.75 ? "bkUp" : h > 0.2 ? "bkMid" : "bk";
        if (s < 23000) return "bkLow";
        return side < 0 ? (s - 23000) % 1700 < 900 ? "bkWave" : "bk" : beat(s, 850) ? "bkWave" : "bk";
      };
      A(me, go, pose, { at: 4600, walk: (side < 0) === (t < 16300) ? ["bkA", "bkB"] : ["bkBackA", "bkBackB"], face: side > 0 ? -1 : 1 });
    };
    kid(-1); kid(1);
    if (!narrow) {
      // the young men wet each other with their hats: first one throws, then they change sides
      const a = [X(34), 24], b = [X(58), 24];
      A("m1", [[1200, -20, LANE], [2600, X(16), LANE], [4200, ...a], [6700, ...a], [7700, X(54), 12], [8700, ...b], [20000, ...b], [21400, ...at("m1")]], (s) => (rain ? act(s, FIGHT.m1[0], FIGHT.m1[1]) : s < 5400 ? "stand" : s < 6700 ? "laugh" : s < 10200 ? act(s, 9000, 9000, "stand", true) : act(s, 10800, 1900, "stand")), { at: 6000, face: t < 7000 ? 1 : -1 });
      A("m2", [[600, -20, LANE], [3000, X(50), LANE], [4400, ...b], [6700, ...b], [7700, X(54), 28], [8700, ...a], [20000, ...a], [21400, ...at("m2")]], (s) => (rain ? act(s, FIGHT.m2[0], FIGHT.m2[1]) : s < 6700 ? act(s, 5000, 9000, "stand", true) : s < 20000 ? (s > 9400 && beat(s, 1900) ? "laugh" : "stand") : act(s, 22700, 1500, "stand")), { at: 10000, face: !rain && t > 8700 && t < 20000 ? 1 : -1 });
      A("yw", [[2600, -20, LANE], [6200, X(108), LANE], [7200, X(104), 24], [20600, X(104), 24], [21200, ...at("yw")]], (s) => (rain ? act(s, FIGHT.yw[0], FIGHT.yw[1]) : act(s, s < 22000 ? 8000 : 23000, s < 22000 ? 2100 : 1500, "stand")), { at: 12000, face: -1 });
    }
    // the mother at the edge with her skirt up, the father behind her: he wets
    // her, runs round her into the river, and she throws water after him
    const mx = gx - 30, fx = gx - 4;
    A("mo", [[13800, mx, 21], [14600, X(127), 24], [20600, X(127), 24], [21200, ...at("mo")]], (s) => (rain ? act(s, FIGHT.mo[0], FIGHT.mo[1], "laugh") : s < 11300 ? "skirt" : s < 11900 ? "laugh" : s < 13800 ? act(s, 11900, 950, "stand") : act(s, 22600, 1600, s < 20000 ? "stand" : "laugh")), { at: 10200, face: !rain && t > 11300 && t < 11900 ? 1 : -1, walk: ["skirtWa", "skirtWb"] });
    A("fa", [[11300, fx, 21], [12000, X(150), 40], [12900, X(92), 38], [13500, X(82), 24], [20600, X(82), 24], [21200, ...at("fa")]], (s) => (rain ? (narrow ? (beat(s, 1700) ? "laugh" : "stand") : act(s, FIGHT.fa[0], FIGHT.fa[1])) : s < 8800 ? "stand" : s < 9600 ? (cool ? "stand" : "cup") : s < 11300 ? (cool ? (beat(s, 420) ? "flickF" : "stand") : "cupPour") : s < 15000 ? "laugh" : narrow ? (beat(s, 1700) ? "laugh" : "stand") : act(s, 22900, 1500, "stand")), { at: 13000, face: narrow && (rain || t >= 21000) ? 1 : !rain && t > 13500 && t < 21000 ? 1 : -1, step: t > 11300 && t < 13500 ? 140 : 230 });
    // the grandmother on the bank nods, bends, and the bucket comes over her
    A("gm", [...(rain ? [[13000, ...at("gm")]] : [[13400, gx + 28, 34]]), [14600, gx, 18], [20900, gx, 18], [21800, ...at("gm")]], (s) => (s < 16300 ? "stand" : s < 17000 ? (beat(s, 260) ? "nod" : "stand") : s < 19800 ? (cool ? "nod" : "bent") : s < 20900 ? "laugh" : act(s, 22800, 1800, "stand")), { at: 17950, face: -1 });
    // the old farmer wades in last, hat on, and stands laughing with his arms out
    if (!narrow) A("fm", [[19800, -20, LANE], [21000, X(12), LANE], [22300, ...at("fm")]], (s) => (rain && s < 22000 && beat(s, 2600) ? "laugh" : "armsOut"), { at: 23500, face: 1 });
    // the dog, there before anybody; it swims out of the crowd's way
    const d = route(rain ? 30000 : t, [[18500, X(56), 1], [21800, Math.min(gx + 30, W - 24), -1]]);
    thing(list, "dog", "dog", d.x + Math.round(Math.sin(t / 900) * 4), d.y, { f: 2, flip: !d.moving, z: 66 });
    // the bucket, in both children's hands from the sand to the river and back
    const g = list.find((i) => i.k === "girl"), b = list.find((i) => i.k === "boy"), over = gx - 8;
    if (g && b) {
      const mid = (g.x + b.x) / 2, low = Math.min(g.y, b.y);
      const lift = liftAt(t), dipping = (!rain && t > 4200 && t < 5400) || (t > 12400 && t < 13600) || (t > 22300 && t < 23000);
      const tip = lift === 1 && t > 17900;
      thing(list, "bucket", "bucket", mid, low + (dipping ? 1 : 5) + 18 * lift, { f: tip ? 1 : !cool && t >= 19500 && t < 22600 ? 2 : 0, z: 67, op: Math.min(g.op, b.op) });
      if (tip) thing(list, "gush", "gush", over, 37, { f: beat(t, 130), z: 68 });
      if (tip && t > 18000) for (let i = 0; i < 2; i++) { const u = ((t + i * 300) % 600) / 600; thing(list, `pour${i}`, "drop", over - 12 + i * 30, 36 - u * 20, { z: 70, f: 1 }); }
      if (cool && t > 17300 && t < 19600) for (let i = 0; i < 2; i++) { const u = ((t + i * 400) % 800) / 800; thing(list, `pour${i}`, "drop", gx - 14 + i * 20, 62 - u * 18, { z: 70, f: 1 }); }
    }
    // the water: hatfuls, cupped hands, arcs over everybody
    const T = (k, s, a, c, o = {}) => {
      const p = list.find((i) => i.k === a), q = list.find((i) => i.k === c); if (!p || !q || q.x >= p.x - 8) return;
      const y0 = p.y + (KIDS.includes(a) ? 26 : 36), y1 = q.y + (KIDS.includes(c) ? 30 : 44);
      if (cool) toss(list, G, t, k, s, [p.x - 20, y0 - 8], [Math.max(q.x, p.x - 46), y0 - 14], { n: 3, h: 7 });
      else toss(list, G, t, k, s, [p.x - 16, y0], [q.x, y1], o);
    };
    if (rain) for (const [a, [s0, p]] of Object.entries(FIGHT)) repeat(s0, 30000, p, (s, i) => T(`r${a}${i}`, s, a, a === "mo" ? (narrow ? "fa" : "yw") : "fm", { n: 6, h: 20 }));
    else {
      T("a", 5450, "m2", "m1"); T("b", 9450, "m1", "m2");
      repeat(10800, 19000, 1900, (s, i) => T(`e${i}`, s, "m1", "m2"));
      repeat(8000, 20000, 2100, (s, i) => T(`y${i}`, s, "yw", "m1", { h: 30 }));
      for (let i = 0; i < 3; i++) T(`g${i}`, 5500 + i * 2100, "girl", "m1", { n: 4, h: 12 });
      if (t > 9700 && t < 11300) for (let i = 0; i < (cool ? 2 : 7); i++) { const u = ((t + i * 110) % 640) / 640; thing(list, `cup${i}`, "drop", mx + 2 + (i % 3) * 4 - 3, 21 + 60 - u * 32, { z: 70, f: cool ? 1 : 0 }); }
      repeat(11900, 13700, 950, (s, i) => T(`c${i}`, s, "mo", "fa"));
      repeat(22600, 30000, 1600, (s, i) => T(`fmo${i}`, s, "mo", narrow ? "fa" : "yw"));
      // four wet the old farmer at once
      if (!narrow) for (const [j, a, s1, p] of [[0, "m1", 22700, 1900], [1, "m2", 22700, 1500], [2, "fa", 22900, 1500], [3, "yw", 23000, 1500]]) repeat(s1, 30000, p, (s, i) => T(`w${j}_${i}`, s, a, "fm", { n: 6, h: 18 + j * 5 }));
    }
    for (const [a, c, s1, p] of [["girl", narrow ? "fa" : "m1", 22900, 1700], ["gm", "boy", 22800, 1800]]) repeat(s1, 30000, p, (s, i) => T(`f${a}${i}`, s, a, c));
    if (cool) stand(list, "blankets", "blankets", narrow ? W - 22 : board - 46, narrow ? 16 : 18);
    return { list };
  },
  "sky-watch"(G, t) {
    const list = [], { W, env, narrow } = G, lx = W - 44;
    const storm = env.storm, x0 = narrow ? 24 : 34;
    bank(list, G, t, -80);
    shelter(list, G, lx, x0);
    // in a storm the farmer stands at the porch's open end, his hat out past the eaves
    const fx = storm ? x0 + 18 : narrow ? 42 : lx - 118, turn = storm;
    const up = env.cloud && t > 3000, wring = (t > 1500 && t < 4000) || (t > 8200 && t < 10500);
    if (!narrow) ["mo", "fa", "yw", "gm", "m1"].forEach((who, i) => {
      const a = storm ? fx + 68 : 24, x = a + i * Math.min(storm ? 33 : 32, ((storm ? lx - 72 : fx - 40) - a) / 4), y = i % 2 ? 35 : 21;
      // one wrings her sleeve, the others look up after the farmer, each in turn
      const glance = [0, 5200, 7600, 3400, 9800][i], looks = glance && t > glance && t < glance + 2600;
      man(list, G, who, x, y, env.rain ? (beat(t + i * 700, 2100) ? "sitLook" : "sitLookOpen") : up && i % 2 ? "standUp" : up ? "sitUp" : i === 0 && wring ? "sitWring" : looks ? "sitUp" : "sit", { wet: true });
      if (i === 0 && wring && !env.rain && !up) for (const k of [0, 1]) { const u = ((t + k * 350) % 700) / 700; thing(list, `wr${k}`, "drop", x + 14, y + 14 - u * 12, { f: 1, z: 70, op: 1 - u * 0.5 }); }
    });
    let fm = "shade", boy = "shade";
    if (env.cloud) { if (t > 3000) { fm = "point"; boy = t > 5000 ? "palm" : "shade"; } }
    else if (!env.rain && t > 6500 && t < 9500) fm = beat(t, 380) ? "shadeShake" : "shade";
    else if (!env.rain && t >= 9500) { fm = "handOn"; boy = "standUp"; }
    if (env.rain) { fm = "hatOut"; boy = "look"; }
    man(list, G, "fm", fx, 20, fm, { wet: true, flip: turn });
    man(list, G, "boy", fx + (fm === "handOn" ? 22 : 34), 20, boy, { wet: true, flip: turn });
    return { list };
  },
  drying(G, t) {
    const list = [], { W, env, narrow } = G, lx = W - 44;
    bank(list, G, t, -80);
    // the dog on the side away from the litter, so that her water flies that way
    const gx = narrow ? 64 : clamp(Math.round(W * 0.42), 150, lx - 176), dx = gx - 34;
    shelter(list, G, lx, dx - (narrow ? 24 : 18));
    if (!narrow) {
      stand(list, "bushA", "bush", 28, 22, { f: 1, z: 6 });
      stand(list, "bushB", "bush", Math.min(76, dx - 36), 34, { f: 2, z: 5 });
      man(list, G, "mo", gx + 42, 24, env.rain ? "lookPlain" : "wring", { wet: true });
      if (!env.rain) for (let i = 0; i < 2; i++) { const u = ((t + i * 400) % 800) / 800; thing(list, `wr${i}`, "drop", gx + 53, 44 - u * 18, { z: 70, op: 1 - u * 0.5 }); }
    }
    const shake = (t > 2500 && t < 4600) || (t > 8000 && t < 9500);
    const flick = (t > 4800 && t < 6400) || (t > 9700 && t < 10800);
    man(list, G, "gm", gx, 20, env.rain && !flick && !shake ? "lookPlain" : flick ? "flick" : shake ? "laugh" : "gourd", { wet: true, flip: true });
    stand(list, "dog", "dog", dx + (shake ? beat(t, 90) * 2 - 1 : 0), 20, { f: shake ? 5 + beat(t, 130) : beat(t, 1400) ? 1 : 0 });
    if (shake) for (let i = 0; i < 6; i++) { const u = ((t + i * 90) % 500) / 500; thing(list, `sh${i}`, "drop", dx + 8 + u * 22, 30 + (i % 3) * 8 + Math.sin(u * 3) * 8, { z: 70, op: 1 - u * 0.4 }); }
    if (flick) toss(list, G, t, "fk", t > 9000 ? 9750 : 4900, [gx - 20, 62], [dx + 2, 36], { n: 5, h: 8 });
    return { list };
  },
  "carried-home"(G, t) {
    const list = [], { W, env, narrow } = G;
    street(list, G);
    // the litter stands on its two forked sticks, in a storm under the porch; the
    // four bend down to it, lift it level, and carry it up to the church's door
    const storm = env.storm, from = storm ? PORCH : Math.max(W - 100, 156), lifted = 1700, wait = 2100, speed = narrow || storm ? 21 : 27;
    if (storm) streetPorch(list, G);
    const y = storm ? PORCH_Y : 6, way = (u) => from - (speed * Math.max(0, u - wait)) / 1000;
    for (const [i, dx] of [[0, -35], [1, 35]]) stand(list, `fork${i}`, "stick", from + dx, y, { z: zOf(y) - 2 });
    const L = way(t), up = LSTICK + (26 - LSTICK) * clamp((t - 600) / (lifted - 600), 0, 1);
    column(list, G, t, L, -1, { home: true, still: t < wait, up, y });
    prints(list, G, Math.max(DOOR, L + 62), -1);
    return { list, notes: every(500, 12000, 1300, (u, i) => note(u, way(u) - 100, 60, i % 3, -8)).filter((m) => m.x > DOOR + 10) };
  },
};
// a storm's procession: the litter stands under the church's porch, and the town
// comes up the street to it in the rain and stops beside it, nobody before it
function porchProcession(list, G, t) {
  const y = PORCH_Y;
  streetPorch(list, G);
  standLitter(list, PORCH, y);
  man(list, G, "dr", 62, 15, `drum${beat(t, 320)}`);
  man(list, G, "fl", 30, 6, `flute${beat(t, 640)}`);
  // the grandmother comes out of the church with her gourd; the children's
  // bucket, filled at the river, stands ready for her
  stand(list, "bucket", "bucket", PORCH - 84, y - 2, { z: zOf(y) + 1 });
  const g = route(t, [[3000, DOOR, y], [5400, PORCH - 62, y]]);
  if (!g.before) man(list, G, "gm", g.x, y, g.moving ? (beat(t, 230) ? "gourdWa" : "gourdWb") : "gourd", { op: clamp((g.x - DOOR) / 10, 0, 1) });
  porchRing(G).forEach(([who, x, yy], i) => {
    const go = 500 + i * 1500, there = go + Math.max(900, ((G.W + 16 - x) / 30) * 1000);
    actor(list, G, t, who, [[go, G.W + 16, yy], [there, x, yy]], (s) => (CAST[who].hat ? (s < there + 300 ? "hatUp" : "off") : "stand"), { face: -1 });
  });
  return { list, notes: every(600, LENGTHS.procession * 1000 - 500, 1300, (u, i) => note(u, 74, 60, i % 3, 8)) };
}
// a storm's splash: nobody in the river. Under the porch's roof they throw water
// at one another from their hats and from the bucket; on narrow cards fewer people
const CREW = { 3: ["boy", "fa", "girl"], 5: ["boy", "fa", "girl", "mo", "gm"], 7: ["fm", "m1", "girl", "fa", "boy", "mo", "gm"], 9: ["fm", "m1", "m2", "fa", "girl", "yw", "boy", "mo", "gm"] };
const HATTERS = [["fa", ["m1", "boy"], 600], ["m2", ["fm"], 300], ["yw", ["fa"], 2600], ["mo", ["yw", "fa"], 3500]];
function crewOf(G) {
  const { W, narrow, band } = G, x1 = band ? W - 116 : narrow ? W - 30 : W - 160;
  const x0 = band ? 30 : narrow ? 52 : x1 - Math.round(152 * clamp((x1 - 48) / 152, 0.6, 1.35));
  const room = Math.floor((x1 - x0) / 36) + 1, n = band ? (room >= 9 ? 9 : room >= 7 ? 7 : room >= 5 ? 5 : 3) : narrow ? (W < 180 ? 3 : 5) : 9;
  const [near, far] = band ? [17, 27] : [23, 36], names = CREW[n];
  return { x0, x1, at: Object.fromEntries(names.map((who, i) => [who, [x0 + ((x1 - x0) * i) / (n - 1), i % 2 ? far : near]])) };
}
function underPorch(G, t) {
  const list = [], { narrow, band, W } = G, { lx, board } = places(G), { x0, x1, at } = crewOf(G);
  bank(list, G, t, -80, { drop: band ? 4 : 0 });
  const dogX = narrow ? 22 : band ? x1 + 23 : x1 + 26;
  if (!narrow && !band) {
    shelter(list, G, lx, x0 - 14);
    man(list, G, "dr", board - 18, 24, `drum${beat(t, 320)}`);
    man(list, G, "fl", board - 42, 37, `flute${beat(t, 640)}`);
  } else porchRun(list, 0, W, band ? EAVE_BAND : EAVE, band ? 20 : 24, { base: band ? 36 : WALL_FOOT, dx: band ? x1 + 23 : at.girl[0] + 2 });
  if (band) for (const [who, x] of [["dr", W - 68], ["fl", W - 26]]) man(list, G, who, x, 20, `${who === "dr" ? "drum" : "flute"}${beat(t, who === "dr" ? 320 : 640)}`, { flip: true, wet: false });
  // a hat held out to the rain, then flung; the others laugh in between
  const P = 4200, hatPose = (s) => (s < 0 ? "stand" : s % P < 1500 ? "hatOut" : s % P < 2200 ? "hatFling" : s % P < 3300 ? "laugh" : "stand");
  const put = (who, pose, o = {}) => { if (at[who]) man(list, G, who, ...at[who], pose, { flip: true, wet: true, ...o }); };
  const arc = (k, s, a, c, o) => { const [ax, ay] = at[a], [cx, cy] = at[c]; if (cx < ax - 8) toss(list, G, t, k, s, [ax - 16, ay + (a === "girl" ? 24 : 40)], [cx, cy + 36], { h: 8, ...o }); };
  const throwers = HATTERS.filter(([a]) => at[a]).map(([a, to, s0]) => [a, to.find((c) => at[c] && at[c][0] < at[a][0] - 8), s0]).filter(([, c]) => c);
  for (const who of Object.keys(at)) {
    const h = throwers.find(([a]) => a === who);
    if (h) put(who, hatPose(t - h[2]));
    else if (who === "gm") put(who, beat(t, 2300) ? "laugh" : "look");
    else if (who === "fm") put(who, beat(t, 2100) ? "hatOut" : "laugh");
    else if (who !== "girl") put(who, beat(t + at[who][0] * 9, 1900) ? "laugh" : "look", { flip: who === "boy" && at[who][0] > x0 + 10 });
  }
  throwers.forEach(([a, c, s0], j) => { for (let s = s0, i = 0; s < 30000; s += P, i++) arc(`h${j}_${i}`, s + 1600, a, c, { n: 7 }); });
  // the girl lifts the full bucket and throws the water over the one before her
  const u = (t + 3000) % P, [bx, by] = at.girl, fling = u > 1700 && u < 2400, wetted = at.m2 ? "m2" : at.m1 ? "m1" : "boy";
  put("girl", u < 900 ? "bkLow" : fling ? "bkSwing" : "bk");
  thing(list, "bucket", "bucket", bx - (fling ? 20 : 18), by + (u < 900 ? -3 : fling ? 14 : 4), { f: fling || u >= 2400 ? 2 : 0, z: zOf(by) + 1 });
  for (let s = 1700 - 3000, i = 0; s < 30000; s += P, i++) if (s > 0) arc(`k${i}`, s + 50, "girl", wetted, { n: 10, h: 12 });
  stand(list, "dog", "dog", dogX, band ? 17 : 22, { f: beat(t, 900), flip: !narrow });
  return { list };
}

// the bottom edge of the screen is the river, where no card is wide enough
function bandScene(G, t, name) {
  const list = [], { W, env } = G, wet = name === "splash" || G.wet;
  if (name === "canopy") return SCENES.canopy(G, t);
  if (name === "splash" && env.storm) return underPorch(G, t);
  if (env.storm) porchRun(list, 0, W, EAVE_BAND, 30, { base: 38 });
  if (name === "splash") {
    const end = W - 116, crew = ["girl", "m1", "mo", "boy", "fa", "yw", "gm", "fm", "m2"].slice(0, Math.max(3, Math.floor((end - 20) / 36)));
    bank(list, G, t, Math.max(0, W - 130), { drop: 4 });
    man(list, G, "dr", W - 68, 20, `drum${beat(t, 320)}`, { flip: true, wet: false });
    man(list, G, "fl", W - 26, 20, `flute${beat(t, 640)}`, { flip: true, wet: false });
    const step = (end - 30) / Math.max(1, crew.length - 1);
    crew.forEach((who, i) => {
      const x = 24 + i * step, t0 = 900 + (i % 4) * 420, hit = i % 3 === 0;
      const wave = Math.round(Math.sin(t / 2600 + i) * 4);
      man(list, G, who, x + wave, i % 2 ? 18 : 10, hit ? (beat(t + i * 300, 1500) ? "laugh" : "look") : env.cool ? flickPose(t, t0, 1800) : throwPose(t, t0, 1800), { flip: !hit, ankle: env.cool && !KIDS.includes(who), wet: true });
      if (!hit) repeat(t0, 30000, 1800, (s, j) => toss(list, G, t, `b${i}_${j}`, s, [x - 18, 46], [env.cool ? x - 40 : x - step, 38], env.cool ? { n: 3, h: 7 } : { n: 6, h: 16 }));
    });
    thing(list, "dog", "dog", 24 + step * 2.5, -4, { f: 2, z: 66 });
    if (env.cool) stand(list, "blankets", "blankets", W - 47, 32);
  } else {
    bank(list, G, t, -80, { drop: 4 });
    if (name === "procession" || name === "the-bath" || name === "carried-home") {
      const back = name === "carried-home", len = LENGTHS[name] * 1000;
      const L = back ? W + 60 - ((W + 120) * t) / len : -100 + ((W + 150) * t) / len;
      column(list, { ...G, wet }, t, L, back ? -1 : 1, { y: 16, home: back, litterOnly: true });
    } else {
      const x = Math.round(W * 0.6);
      if (name === "sky-watch" || name === "drying") { man(list, G, "fm", x, 18, env.rain ? "hatOut" : "shade", { wet }); man(list, G, "boy", x + 34, 18, env.rain ? "look" : "shade", { wet }); }
      else { stand(list, "upturned", "upturned", x - 2, 18, { z: 40 }); man(list, G, "fm", x, 18, G.rained ? "perchSmile" : t > 3600 && t < 6800 ? `perchFan${beat(t, 380)}` : "perchLook", { z: 52 }); }
      stand(list, "dog", "dog", W * 0.25, 16, { f: 4 });
    }
  }
  return { list };
}

const CARRYING = (p) => p.startsWith("carry");
// rain: the town stops, looks up with open hands, and goes on
function halted(list, G, name, h) {
  let farmer = null;
  for (const it of list) {
    if (!it.fig) continue;
    const pose = NAMES[it.f], sitting = pose.startsWith("sit") || pose.startsWith("perch");
    const next = it.sp === "ow" ? "offChestLook" : it.sp === "fm" ? (pose.startsWith("perch") ? "perchSmile" : sitting ? "sitSmile" : "hatOut") : pose === "carryLow" || pose === "carryMid" ? "lookPlain" : CARRYING(pose) ? "carryLook" : pose.startsWith("gourd") ? "gourdLook" : it.sp === "dr" ? "drumLook" : it.sp === "fl" ? "fluteLook" : sitting ? "sitLookOpen" : "look";
    it.f = F[next];
    if (it.sp === "fm") farmer = it;
    // the grandmother turns to the canopy and nods to the figure
    if (it.sp === "gm" && h > 1500 && ["splash", "sky-watch", "drying"].includes(name)) { it.flip = false; it.f = F[beat(h, 350) ? (sitting ? "sit" : "nod") : sitting ? "sitLookOpen" : "stand"]; }
  }
  // the bucket is put down, and taken up again after
  for (const it of list) if (it.sp === "bucket" && it.y > 8) it.y = Math.max(name === "splash" ? 4 : 2, it.y - 6);
  for (let i = list.length - 1; i >= 0; i--) if (["drop", "splash", "stream", "gush"].includes(list[i].sp) || list[i].sp === "branch") list.splice(i, 1);
  if (h > 700) {
    // short strokes go up over the farmer's bare head, or over the first one who carries nothing
    const seen = list.filter((i) => i.fig && i.op > 0.8 && i.x > 10 && i.x < G.W - 10 && i.sp !== "ow" && !FOUR.some(([b]) => b === i.sp && name !== "splash")), at = (farmer && farmer.op > 0.8 && farmer) || seen.find((i) => i.yp <= 8) || seen[0], bare = at && at === farmer;
    if (at) thing(list, "cheer", "cheer", clamp(at.x, 12, G.W - 12), at.y + (bare ? 48 : 54) + Math.min(6, (h - 700) / 120), { z: 87 });
  }
}
// breath in the cold, and snow settled on shoulders
function weathered(list, G, t) {
  const people = list.filter((i) => i.fig && i.op > 0.8), saint = list.find((i) => i.k === "litter");
  if (G.env.breath) people.forEach((p, i) => {
    const u = ((t + i * 530) % 2300) / 900;
    if (u > 1 || (i % 3 && p.sp !== "dr")) return;
    const d = p.flip ? -1 : 1, kid = !!CAST[p.sp].kid;
    // it drifts ahead at a walker's own pace, and never into the face of the next one
    const far = /(A|B|Wa|Wb|wa|wb)$/.test(NAMES[p.f]) ? 34 : 8;
    // (and nobody breathes upon the saint's figure)
    if (saint && [16, 24, 16 + far].some((x) => Math.abs(p.x + d * x - saint.x) < 32)) return;
    if (people.some((q) => q !== p && (q.x - p.x) * d > 4 && (q.x - p.x) * d < 30 + far)) return;
    thing(list, `br-${p.k}`, "breath", p.x + d * (16 + u * far), p.y + (kid ? 20 : 34) - u * 3, { z: 85, op: 0.95 - u * 0.6 });
  });
  if (G.env.snow) for (const p of people) thing(list, `sn-${p.k}`, "settled", p.x, p.y + (CAST[p.sp].kid ? 18 : 28), { z: p.z + 0.2 });
}
// one moment of a scene, its weather added; the rain opens every scene but the bath
function frame(name, G, t) {
  let at = t, h = -1;
  const rain = G.env.rain && name !== "the-bath", flat = G.band && name === "splash", back = flat ? 0 : resumeOf(name, G.env);
  if (rain) { if (t < HALT) { h = t; at = flat ? 0 : readyOf(name, G.env); } else at = back + t - HALT; }
  const r = G.band ? bandScene(G, at, name) : SCENES[name](G, at);
  if (h >= 0) { halted(r.list, G, name, h); r.notes = []; }
  else if (rain) r.notes = (r.notes || []).map((n) => ({ ...n, t: n.t - back + HALT }));
  weathered(r.list, G, t);
  return r;
}

// ---- drawing
const lookOf = (G, item) => (G.env.cold ? "cold" : "") + (item.wet ? "wet" : "") || "dry";
const sheetOf = (G, item) => (item.fig ? FIGS[lookOf(G, item)]()[item.sp] : sprites()[item.sp]);
function paintInto(root, G, items, H) {
  const seen = new Set();
  for (const it of items) {
    const sp = sheetOf(G, it), key = it.k, look = it.fig ? `${it.sp}:${lookOf(G, it)}` : it.sp;
    seen.add(key);
    let el = root.querySelector(`:scope > [data-k="${key}"]`);
    if (el && el.dataset.look !== look) { el.remove(); el = null; }
    if (!el) {
      el = document.createElement("div");
      el.dataset.k = key; el.dataset.look = look;
      el.style.cssText = "position:absolute;left:0;top:0;pointer-events:none";
      el.innerHTML = frameHtml(sp, it.f, 0, 0);
      root.appendChild(el);
    }
    const win = el.lastElementChild;
    const clipW = it.w ? `${Math.round(it.w)}px` : "", clipH = it.cut ? `${sp.h - it.cut}px` : "";
    // the window inside the box is narrowed (a last tile) or shortened (legs in the water)
    const pane = win.firstElementChild;
    if (clipW) { pane.style.right = "auto"; pane.style.width = clipW; }
    pane.style.bottom = clipH ? "auto" : "0"; pane.style.height = clipH || "auto";
    if (el.dataset.f !== String(it.f)) { setFrame(win, sp, it.f); el.dataset.f = String(it.f); }
    win.style.transform = it.flip ? "scaleX(-1)" : "";
    el.style.transform = `translate(${Math.round(it.x - sp.w / 2)}px,${Math.round(H - it.y - sp.h)}px)`;
    el.style.opacity = String(Math.round(it.op * 100) / 100);
    el.style.zIndex = String(Math.round(it.z * 10));
    if (it.fig) { el.dataset.who = it.sp; el.dataset.pose = NAMES[it.f]; el.dataset.wet = it.wet ? "1" : ""; }
    else el.dataset.thing = it.sp;
    // what it stands on, and the river's edge below it
    if (it.on) { el.dataset.on = it.on; el.dataset.line = String(it.line); el.dataset.top = String(it.top); el.dataset.cut = String(it.cut || 0); } else for (const k of ["on", "line", "top", "cut"]) delete el.dataset[k];
    el.dataset.x = String(Math.round(it.x)); el.dataset.y = String(Math.round(it.y)); el.dataset.flip = it.flip ? "1" : "";
  }
  for (const el of [...root.children]) if (el.dataset.k && !seen.has(el.dataset.k)) el.remove();
}
const BANK_H = 112, BAND_H = 92;

// the widest card for the river, or none: then the screen's bottom edge
function riverCard(run) {
  const cards = DECOR.forDecor(run.owner);
  if (cards.standIn) return null;
  const fits = [...cards].filter((c) => c.width >= 200 && c.top < innerHeight - 40);
  if (!fits.length) return null;
  const whole = fits.filter((c) => c.top + c.height <= innerHeight + 2), pool = whole.length ? whole : fits;
  const most = Math.max(...pool.map((c) => c.width));
  const widest = pool.filter((c) => c.width >= most - 8), tall = widest.filter((c) => c.height >= 100);
  const low = [...(tall.length ? tall : widest)].sort((a, b) => b.top + b.height - (a.top + a.height));
  return blankFirst(low, { w: Math.min(320, low[0].width - 6), up: 2 })[0];
}

// the clock of one sequence: every 100 ms the surface is drawn anew
async function roll(run, name, G, d, band) {
  const len = lengthOf(name, G.env), S = sprites();
  const rootOf = () => { if (band) return band; const b = boxesOf(d)[0]; return b ? b.el : null; };
  const H = band ? BAND_H : BANK_H - 2;
  let last = -1;
  const t0 = performance.now();
  for (;;) {
    const t = performance.now() - t0;
    const r = frame(name, G, Math.min(t, len));
    // the whole picture leaves together at the scene's end
    const fade = clamp((len - t) / 450, 0, 1) * clamp(t / 450, 0, 1);
    for (const it of r.list) it.op *= fade;
    if (d) { d.data.items = r.list; d.data.G = G; }
    const root = rootOf();
    if (root) {
      paintInto(root, G, r.list, H);
      for (const m of r.notes || []) if (m.t > last && m.t <= t && m.x > 6 && m.x < G.W - 6) {
        rise(run, root, S.note, m.x, H - m.y, { frame: m.c, dx: m.dx, up: 20, ms: 1500, clear: !!band });
        root.lastElementChild.style.zIndex = "900";
      }
    }
    last = t;
    if (t >= len) return;
    if (!(await run.sleep(100))) return;
  }
}

async function play(run, ctx) {
  const env = weatherOf(ctx);
  const D = diaryOf(run, "sjbDate", { n: {} });
  const key = phaseKey(ctx), n = D.n[key] || 0, name = planOf(ctx, n);
  if (!(await run.settle(1500))) return;
  const facts = factsOf(ctx, D), card = riverCard(run);
  run.stage.dataset.sjbScene = name;
  D.n[key] = n + 1;
  if (env.rain) D.rain = true;
  if (name === "splash") D.wet = true;
  if (!card) {
    const W = innerWidth, band = document.createElement("div");
    band.dataset.sfFixed = "1"; band.dataset.sjbBand = "1";
    band.style.cssText = `position:fixed;left:0;bottom:0;width:${W}px;height:${BAND_H}px;pointer-events:none`;
    run.stage.appendChild(band);
    await roll(run, name, { W, H: BAND_H, env, narrow: false, band: true, ...facts }, null, band);
    band.remove();
    return;
  }
  const w = Math.round(card.width);
  run.xx = run.xx || {};
  let d = propLive(run.xx.bank);
  if (!d) d = run.xx.bank = run.decorate({
    id: "sjb-bank", zone: "bottom", h: BANK_H, sink: BANK_H - 2, inset: 3,
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    data: { items: [], G: null },
    draw: (box) => {
      box.el.innerHTML = "";
      box.el.style.overflow = "hidden";
      if (box.data.G) paintInto(box.el, box.data.G, box.data.items, BANK_H - 2);
    },
  });
  await roll(run, name, { W: w - 6, H: BANK_H, env, narrow: w < 340, band: false, ...facts }, d, null);
}

defineSeason({
  id: "bano-de-san-juan-mx",
  name: "Baño de San Juan",
  aka: ["Día de San Juan"],
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.fixed(6, 24),
  region: ["Sinaloa", "Sonora"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    decor: { name: "the river bank", id: "sjb-bank", min: 1 },
  },
  internals: { ART, FIGS, DRESS, CAST, POSES, NAMES, TABLE, LENGTHS, READY, HALT, BEARERS: FOUR.map(([who]) => who), readyOf, resumeOf, sceneOf, planOf, weatherOf, factsOf, lengthOf, phaseKey, frame, shoreAt, HEADING },
});
