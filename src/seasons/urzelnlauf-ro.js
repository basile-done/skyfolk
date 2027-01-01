// urzelnlauf-ro: Urzelnlauf in Agnita (the last Sunday of January; Transylvania): shaggy masked Urzeln in black cloth strips on white linen, with cowbells and long whips, run ahead of the guild parade (chest, bear and keeper, hoop swinger) and hand out doughnuts from wooden tongs; at night a mask hangs on its nail and a cat watches it; at dawn doughnuts are fried
//
// One day, no lead-up and no afterglow. The Urzel is a person in a costume:
// two legs, boots, gloves, a painted mask in a rim of red-brown fur, a hemp
// tail. The whip is cracked only overhead with nobody within three body
// widths, never in a storm; the doughnut is held in wooden tongs.

// ---- art
const UR_PAL = {
  ...PAL,
  K: "#2b2a33", W: "#eee9dc", // cloth strips, linen
  F: "#a9522a", f: "#7c3a1e", // fox fur
  M: "#f4e2d4", m: "#d9bfae", E: "#2f74d0", R: "#b04a44", // mask
  h: "#dcc892", H: "#b59c62", // hemp
  G: "#8a5a30", Q: "#4e3424", // gloves, boots
  D: "#e5a53f", O: "#b06d25", // doughnut
  T: "#cf9f62", L: "#6d4526", // tongs and chest wood, lash
  B: "#8a5730", C: "#6b4024", Z: "#d8b98c", // bear
  J: "#3d4a68", N: "#6b3f52", P: "#3a3a46", S: "#2f7d6b", V: "#7b5aa6", A: "#4a7fb5", X: "#8a8f99", // clothes
  q: "#9a5a4c", // a small mouth
  t: "#a97a4a", U: "#5a3d28", // a door and its frame (shown half see-through)
  i: "#8ea6c6", // edge of breath and snow
  e: "#9c6f3e", // the lash: plain rope brown
  I: "#cfcbc0", // wet linen
  v: "#e3c99b", // the wooden face of a mask on its nail
  g: "#d98200", // bell marks
};
const line2 = (g, [x0, y0], [x1, y1], ch, r = 0) => {
  const n = Math.max(1, Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let i = 0; i <= n; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n);
    for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) px(g, x + dx, y + dy, typeof ch === "function" ? ch(x + dx, y + dy) : ch);
  }
};
const box = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
// the doughnut: a golden ring with its hole, dusted white, 6 × 5 about (x, y);
// bitten: a bite gone from the side the mouth is on
const RING_ROWS = [".nnnn.", "DnDDnD", "DD..DD", "ODDDDO", ".OOOO."];
function dough(g, x, y, bitten) {
  RING_ROWS.forEach((r, j) => [...r].forEach((c, i) => { if (c !== "." && !(bitten && i + j < 4)) px(g, x - 3 + i, y - 2 + j, c); }));
}
// short cloth strips in hanging rows, black on off-white linen: strips two
// wide with linen between, each row closed at the top, its ends ragged, the
// next row set off by one; wet: longer, flat
const strips = (wet) => (x, y) => {
  const h = wet ? 5 : 4, r = y % h, c = (((x + Math.floor(y / h) * 2) % 3) + 3) % 3, w = wet ? "I" : "W";
  return r === 0 || c === 0 || (c === 1 && r < h - 1) ? "K" : w;
};
// pictures drawn on top of a finished one, without its outline
const over = (rows, draw) => { const g = rows.map((r) => [...r]); draw(g); return out(g); };
const dots = (g, x, y, rows, ch) => rows.forEach((r, j) => [...r].forEach((c, i) => c !== "." && px(g, x + i, y + j, ch)));

// The Urzel, 40 wide; facing right. who: tall (curled moustache), two (raised
// brows), kid (freckles). v: dry | wet | wind | snow. carry: hand (the whip
// looped in the front hand) | strap (the whip on the hip strap, a dough bag).
const BIG = { rows: 30, hy: 6.5, rx: 6.3, ry: 6.8, ix: 4.4, iy: 5.2, top: 13, hip: 20, half: 5, foot: 29 };
const KID = { rows: 24, hy: 5.5, rx: 5.4, ry: 5.8, ix: 3.6, iy: 4.4, top: 11, hip: 16, half: 4, foot: 23 };
const CX = 19.5;
function maskOn(g, D, who, dx, dy, sway) {
  const cx = CX + dx, cy = D.hy + dy;
  for (let y = Math.floor(cy - D.ry - 1); y <= cy + D.ry + 1; y++) for (let x = Math.floor(cx - D.rx - 1); x <= cx + D.rx + 1; x++) {
    const o = ((x - cx) / D.rx) ** 2 + ((y - cy) / D.ry) ** 2, i = ((x - cx) / D.ix) ** 2 + ((y - cy) / D.iy) ** 2;
    const jag = (x * 3 + y * 5 + (sway || 0)) % 4 === 0;
    if (i <= 1) px(g, x, y, "M"); else if (i <= 1.3 && o <= 1) px(g, x, y, "f"); else if (o <= 1 || (jag && o <= 1.3)) px(g, x, y, (x + y * 2 + (sway || 0)) % 3 ? "F" : "f");
  }
  const Y = Math.round(cy) - 2, l = Math.round(cx - 2.5), r = Math.round(cx + 1.5);
  const P = (x, y, c) => px(g, x, y, c);
  for (const ex of [l, r]) { P(ex, Y, "E"); P(ex + 1, Y, "E"); P(ex, Y + 1, "E"); P(ex + 1, Y + 1, "k"); }
  if (who === "two") { hl(g, l, l + 1, Y - 2, "k"); hl(g, r, r + 1, Y - 2, "k"); }
  P(Math.round(cx - 0.5), Y + 2, "m"); P(Math.round(cx + 0.5), Y + 2, "m");
  const my = Y + 3;
  if (who === "kid") { P(l, my - 1, "O"); P(r + 1, my - 1, "O"); P(l - 1, my - 1, "O"); }
  hl(g, l, r + 1, my, "k");
  if (who === "tall") { P(l - 1, my - 1, "k"); P(r + 2, my - 1, "k"); }
  hl(g, Math.round(cx - 1.5), Math.round(cx + 1.5), my + 2, "R");
}
function urzel(who, v, carry, p) {
  const D = who === "kid" ? KID : BIG, g = grid(40, D.rows), pat = strips(v === "wet");
  const bow = p.bow ? 3 : 0, hx = (p.tilt ? 2 : 0) + bow, hy = (p.tilt ? 1 : 0) + bow + (p.nod ? 2 : 0) + (p.lift ? -2 : 0);
  const L = Math.round(CX - D.half), Rr = Math.round(CX + D.half), top = D.top + (bow ? 2 : 0);
  // the hemp tail: behind; in a wind it streams the way the rain falls (to the
  // left of the screen), so one who faces left has it blown on past the hip
  const tx = L - 3 + (bow ? 1 : 0), wind = v === "wind", windF = v === "windF";
  if (windF) {
    for (let i = 0; i <= 20; i++) { const x = L - 1 + i, y = D.top + 2 + Math.round(i / 5); px(g, x, y, i % 3 ? "h" : "H"); px(g, x, y + 1, (i + 1) % 3 ? "h" : "H"); if (i > 15) px(g, x, y + 2, "h"); }
  } else for (let y = D.top - 7; y <= D.hip; y++) {
    const t = (y - D.top + 7) / (D.hip - D.top + 7), tuft = y > D.hip - 3;
    const off = wind ? -Math.round(t * 7) : -Math.round(Math.sin(t * Math.PI) * 2) - (p.step % 2 && t > 0.6 ? 1 : 0);
    const yy = wind ? Math.min(y, D.top + 1 + Math.round(t * 3)) : y;
    const cells = v === "wet" ? [0] : tuft ? [-1, 0, 1].filter((k) => y < D.hip || k) : [0, 1];
    for (const k of cells) px(g, tx + off + k, yy, (y + k) % 3 ? "h" : "H");
  }
  // legs and boots
  const LEG = [[-2, 2], [0, 0], [2, -2], [0, 0]][p.step] || [0, 0];
  [[L + 1, LEG[0]], [Rr - 3, LEG[1]]].forEach(([x, off]) => {
    for (let y = D.hip; y <= D.foot - 2; y++) { const s = Math.round((off * (y - D.hip)) / (D.foot - D.hip)); for (let i = 0; i < 4; i++) px(g, x + s + i, y, pat(x + i, y)); }
    const b = p.tuck ? D.foot - 3 : D.foot - 1;
    px(g, x + off - 1, b - 1, "K"); px(g, x + off + 4, b - 1, "W"); // ragged ends at the ankle
    box(g, x + off, b, x + off + 4, b + 1, "Q");
  });
  // the back arm
  const sw = [1, 0, -1, 0][p.step] || 0;
  if (!p.clap && !p.recite) line2(g, [L, top + 1], [L - 2 + sw, top + 6], pat, 1);
  // torso, ragged at the sides
  for (let y = top - 1; y <= D.hip; y++) {
    const narrow = y === top - 1 ? 2 : y === top ? 1 : 0, sh = bow && y < top + 3 ? 2 : 0;
    const a = L + narrow + sh, b = Rr - narrow + sh;
    for (let x = a; x <= b; x++) px(g, x, y, pat(x, y));
    if (v !== "wet" && !narrow && y % 3 === 2) { px(g, a - 1 - (wind ? 1 : 0), y, "K"); if (!wind) px(g, b + (windF ? 2 : 1), y, "K"); }
  }
  if (v === "snow") { [[L, top], [L + 1, top - 1], [Rr, top], [Rr - 1, top - 1], [L + 3, top + 3], [Rr - 2, top + 4]].forEach(([x, y]) => { px(g, x, y, "n"); px(g, x + 1, y, "i"); }); }
  // hip strap and three cowbells
  hl(g, L, Rr, D.hip - 2, "a");
  // the bag for fresh doughnuts
  if (carry === "strap") { box(g, Rr - 1, D.hip - 2, Rr + 2, D.hip + 2, "l"); hl(g, Rr - 1, Rr + 2, D.hip - 2, "a"); }
  const mask = () => { maskOn(g, D, who, hx, hy, p.step % 2); if (p.lift) box(g, CX - 2, Math.round(D.hy + D.iy) - 1, CX + 2, Math.round(D.hy + D.iy), "K"); };
  if (p.lift) mask(); // the hand is at its lower edge; else the mask lies over the shoulder
  const sx = Rr - 1, sy = top + 1;
  // the front arm and what it holds
  const arm = (ex, ey, x, y) => {
    line2(g, [sx, sy], [ex, ey], "k", 2); line2(g, [ex, ey], [x, y], "k", 2);
    line2(g, [sx, sy], [ex, ey], pat, 1); line2(g, [ex, ey], [x, y], pat, 1);
    box(g, x - 1, y - 1, x + 1, y + 1, "G");
  };
  const handY = D === KID ? sy + 4 : sy + 5;
  let hang = null; // the looped whip, drawn over the finished figure: [x, y of the handle]
  if (p.hi) { // tongs level, at the height of a tray
    const x = Rr + 3, y = D.foot - 9, o = p.hi === "open" ? 4 : 1;
    arm(sx + 2, sy + 4, x, y);
    line2(g, [x + 1, y - 1], [x + 9, y - o], "T");
    line2(g, [x + 1, y + 1], [x + 9, y + o], "T");
    if (p.hi === "full") dough(g, x + 9, y);
  } else if (p.tongs) {
    const x = Rr + 3 + bow, y = handY + bow, full = p.tongs === "full", open = p.tongs === "open";
    arm(sx + 2, sy + 3 + bow, x, y);
    line2(g, [x + 1, y], [x + 8, y + (open ? 3 : 4)], "T");
    line2(g, [x + 1, y + 1], [x + 7, y + (open ? 8 : 7)], "T");
    if (full) dough(g, x + 9, y + 5);
  } else if (p.bag === "in") { // the empty tongs go into the bag
    arm(sx + 2, sy + 4, Rr + 2, D.hip - 6);
    line2(g, [Rr + 2, D.hip - 5], [Rr + 1, D.hip - 1], "T"); line2(g, [Rr + 3, D.hip - 5], [Rr + 2, D.hip - 1], "T");
  } else if (p.bag) { // and come out with one
    arm(sx + 2, sy + 3, Rr + 3, D.hip - 7);
    line2(g, [Rr + 4, D.hip - 7], [Rr + 10, D.hip - 6], "T"); line2(g, [Rr + 4, D.hip - 6], [Rr + 10, D.hip - 2], "T"); dough(g, Rr + 10, D.hip - 4);
  } else if (p.up || p.wind) {
    const x = p.wind ? sx + 3 : sx + 5, y = p.wind ? sy - 3 : sy - 7;
    arm(sx + 4, sy - 1, x, y);
  } else if (p.side) {
    arm(sx + 4, sy + 1, sx + 7, sy - 2);
  } else if (p.clap) { // two gloves: apart, then together before the chest
    const y = top + 4, c = Math.round(CX);
    const hands = p.clap === 1 ? [L - 4, Rr + 4] : [c - 1, c + 2];
    arm(L - 2, y + 3, hands[0], y);
    arm(Rr + 2, y + 3, hands[1], y);
    for (const x of hands) { box(g, x - 2, y - 2, x + 1, y + 1, "k"); box(g, x - 1, y - 2, x, y + 1, "T"); }
    if (p.clap === 2) for (const [x, j] of [[c - 5, -3], [c + 6, -3], [c - 6, 0], [c + 7, 0]]) px(g, x, y + j, "y");
  } else if (p.lift) {
    arm(sx + 5, sy + 2, Math.round(CX + 3), Math.round(D.hy + D.iy + 1));
  } else if (p.recite) { // the arm away from the mouth is raised, the other hangs
    arm(sx + 2, sy + 4, sx + 3, handY + 1);
    line2(g, [L, top + 1], [L - 5, top + 3], pat, 1); line2(g, [L - 5, top + 3], [L - 6, top - (p.recite === 2 ? 3 : 1)], pat, 1);
    box(g, L - 7, top - (p.recite === 2 ? 5 : 3), L - 5, top - (p.recite === 2 ? 3 : 1), "G");
  } else if (p.draw) {
    arm(sx - 1, sy + 5, L - 1, D.hip - 3);
  } else {
    const x = sx + 2 - sw, y = handY + 1;
    arm(sx + 2, sy + 3, x, y);
    if (carry === "hand") hang = [x + 1, y + 2];
  }
  if (!p.lift) mask();
  const sw2 = p.step % 2 ? 1 : 0, small = D === KID;
  box(g, L - 1, D.hip - 1, Rr + 1, D.hip + 2, "K");
  [0, 1, 2].forEach((i) => {
    const x = L - 1 + i * (small ? 4 : 5) + sw2;
    px(g, x + 1, D.hip - 1, "y"); hl(g, x, x + 2, D.hip, "y"); hl(g, x, x + 2, D.hip + 1, "y"); hl(g, x, x + 2, D.hip + 2, "O"); px(g, x + 1, D.hip + 3, "k");
  });
  return over(out(g), (f) => {
    // a short thick handle in the glove, the lash looped from its end
    if (hang) { const [x, y] = hang; box(f, x - 1, y, x, y + 1, "a"); dots(f, x - 2, y + 2, [".ee.", "e..e", "e..e", "e..e", ".ee."].slice(0, D === KID ? 4 : 5), "e"); }
    if (carry === "strap" && !p.whip) { box(f, L - 2, D.hip - 4, L - 1, D.hip - 2, "a"); dots(f, L - 4, D.hip - 1, [".ee.", "e..e", "e..e", ".ee."], "e"); }
  });
}
const UPOSE = [
  { step: 0 }, { step: 1 }, { step: 2 }, { step: 3 }, { step: 1 }, { step: 1, tuck: true },
  { step: 1, tongs: "full" }, { step: 1, tongs: "open" }, { step: 1, tongs: "empty" },
  { step: 1, tongs: "full", bow: true }, { step: 1, tongs: "open", tilt: true }, { step: 1, tongs: "open", tilt: true, nod: true },
  { step: 1, bag: "in" }, { step: 1, up: true, whip: true }, { step: 1, wind: true, whip: true }, { step: 1, side: true, whip: true },
  { step: 1, clap: 1 }, { step: 1, clap: 2 }, { step: 1, lift: true }, { step: 1, recite: 1 }, { step: 1, recite: 2 },
  { step: 0, tongs: "full" }, { step: 1, tongs: "full" }, { step: 2, tongs: "full" }, { step: 3, tongs: "full" },
  { step: 1, tongs: "empty", bow: true }, { step: 1, draw: true }, { step: 1, nod: true },
  { step: 1, hi: "empty" }, { step: 1, hi: "open" }, { step: 1, hi: "full" }, { step: 1, bag: "out" },
];
const U = { stand: 4, jump: 5, give: 6, open: 7, empty: 8, bow: 9, tilt: 10, nod: 11, bag: 12, up: 13, wind: 14, side: 15, clap: 16, lift: 18, recite: 19, walkFull: 21, bowTake: 25, draw: 26, nodPlain: 27, hiEmpty: 28, hiOpen: 29, hiFull: 30, bagOut: 31 };
const urzelFrames = (who, v, carry) => UPOSE.map((p) => urzel(who, v, carry, p));

// The townspeople, 24 wide, facing right. kind: woman | man | kid | keeper |
// plain (bearers, hoop swinger). o: hood (rain), sleeves (heat), snow.
const COAT = { woman: "N", man: "J", kid: "S", keeper: "P", plain: "J" };
function person(kind, p, o = {}) {
  // p.hold / p.two / p.bite: a doughnut in the hand; half and two: which are bitten
  const kid = kind === "kid", rows = kid ? 19 : kind === "woman" ? 25 : 26, g = grid(24, rows);
  const top = kid ? 9 : rows - 15, foot = rows - 1, hip = kid ? 14 : foot - 7, coat = o.sleeves ? "w" : COAT[kind]; // in the heat: shirtsleeves
  const P = (x, y, c) => px(g, x, y, c);
  // legs
  const s = [[-2, 2], [0, 0], [2, -2], [0, 0]][p.step] || [0, 0];
  [[9, s[0]], [12, s[1]]].forEach(([x, off]) => {
    for (let y = hip; y < foot; y++) { const k = Math.round((off * (y - hip)) / (foot - hip)); hl(g, x + k, x + k + 1, y, "P"); }
    hl(g, x + off, x + off + 2, foot, "Q");
  });
  // coat or skirt
  box(g, 8, top, 15, hip, coat);
  hl(g, 9, 14, top - 1, coat);
  if (kind === "woman") for (let y = hip - 1; y <= foot - 2; y++) hl(g, 8 - ((y - hip) >> 2), 15 + ((y - hip) >> 2), y, "V");
  // head: a flat face edge, two eyes, a small mouth
  const hx = p.look ? 1 : 0, h0 = top - 8 - (p.up ? 1 : 0);
  box(g, 8 + hx, h0 + 1, 15 + hx, h0 + 6, "s");
  P(11 + hx, h0 + 3, "k"); P(14 + hx, h0 + 3, "k"); hl(g, 12 + hx, 13 + hx, h0 + 5, "q");
  if (o.hood) {
    const c = kind === "kid" ? "A" : kind === "woman" ? "V" : "X";
    hl(g, 8 + hx, 15 + hx, h0, c); hl(g, 7 + hx, 15 + hx, h0 + 1, c); box(g, 6 + hx, h0 + 2, 8 + hx, h0 + 7, c); P(9 + hx, h0 + 2, "a");
  } else if (kind === "woman") {
    hl(g, 9 + hx, 14 + hx, h0 - 1, "r"); hl(g, 8 + hx, 15 + hx, h0, "r"); box(g, 7 + hx, h0 + 1, 8 + hx, h0 + 6, "r"); hl(g, 9 + hx, 15 + hx, h0 + 1, "a");
  } else if (kind === "keeper") {
    box(g, 8 + hx, h0 - 2, 15 + hx, h0, "C"); hl(g, 8 + hx, 15 + hx, h0 - 2, "B"); box(g, 8 + hx, h0 + 1, 8 + hx, h0 + 4, "a");
  } else {
    const c = kid ? "y" : "a";
    hl(g, 9 + hx, 14 + hx, h0 - 1, c); hl(g, 8 + hx, 15 + hx, h0, c); box(g, 8 + hx, h0 + 1, 8 + hx, h0 + 3, "a");
    if (kind === "man" || kind === "plain") hl(g, 15 + hx, 17 + hx, h0, c);
  }
  hl(g, 9, 14, top - 1, kind === "woman" ? "w" : "r");
  if (o.snow) for (const x of [8, 9, 14, 15]) P(x, top, x % 2 ? "i" : "n");
  // arms and hands
  const sleeve = o.sleeves ? "w" : coat, hy = kid ? 12 : rows - 7; // hands at doughnut height
  const arm = (x0, y0, x1, y1, ch = sleeve) => { line2(g, [x0, y0], [x1, y1], "k", 1); line2(g, [x0, y0], [x1, y1], ch); if (o.sleeves) line2(g, [Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2)], [x1, y1], "s"); P(x1, y1, "s"); P(x1, y1 - 1, "s"); };
  const sh = top + 1;
  const old = () => { if (p.two) { arm(9, sh, 6, hy); dough(g, 5, hy, true); } };
  if (p.reach) { arm(14, sh, 17, hy - 1); if (p.half) { arm(9, sh, 6, hy); dough(g, 5, hy, true); } else arm(9, sh, 15, hy + 2); }
  else if (p.hold) { if (p.two) old(); else arm(9, sh, 7, hy); arm(14, sh, 16, hy + 2); dough(g, 16, hy, p.half); }
  else if (p.bite) { if (p.two) old(); else arm(9, sh, 7, hy); arm(14, sh, 19, h0 + 10); dough(g, 20, h0 + 7, p.half); } // just under the mouth, beside the chin
  else if (p.fold) { arm(9, sh, 14, sh + 4); arm(14, sh, 15, sh + 4); }
  else if (p.behind) { arm(9, sh, 7, sh + 7); arm(13, sh, 7, sh + 6); }
  else if (p.tray) { // both hands hold the tray (its picture is pinned on)
    arm(9, sh, 13, sh + 7 - (p.high || 0)); arm(14, sh, 19, sh + 7 - (p.high || 0));
  } else if (p.spoon) { // a slotted spoon over the pot's rim; ball: a doughnut in it
    const x = 22, y = p.spoon === "dip" ? hy - 5 : hy - 9;
    arm(14, sh, 16, hy - 5); arm(9, sh, 9, hy);
    line2(g, [17, hy - 5], [x - 1, y], "X"); box(g, x - 3, y + 1, x + 1, y + 1, "X");
    if (p.ball) dough(g, x - 1, y - 2);
  } else if (p.dust) { arm(14, sh, 19, sh + 1); arm(9, sh, 9, hy); box(g, 19, sh - 1, 21, sh + 1, "X"); }
  else if (p.tap) { arm(14, sh, 21, hy - 2); arm(9, sh, 9, hy); }
  else if (p.take) { arm(14, sh, 19, hy); arm(9, sh, 9, hy); }
  else if (p.give) { arm(14, sh, 19, hy); arm(9, sh, 9, hy); dough(g, 20, hy - 2); }
  else if (p.pole) { arm(9, sh, 7, sh + 6); arm(14, sh, 17, sh + 6); }
  else if (p.wheel) { arm(9, sh, 8, hy); }
  else if (p.empty) { arm(9, sh, 7, hy); arm(14, sh, 16, hy); }
  else { const w = [1, 0, -1, 0][p.step] || 0; arm(9, sh, 7 + w, hy); arm(14, sh, 16 - w, hy); }
  return out(g);
}
const walking = (o) => [0, 1, 2, 3].map((step) => ({ step, ...o }));
const PPOSE = [
  { step: 0 }, { step: 1 }, { step: 2 }, { step: 3 }, { step: 1 },
  { step: 1, reach: true }, { step: 1, hold: true }, { step: 1, bite: true }, { step: 1, hold: true, half: true },
  { step: 1, reach: true, half: true }, { step: 1, fold: true }, { step: 1, tray: true },
  ...walking({ tray: true }),
  { step: 1, tap: true }, { step: 1, take: true }, { step: 1, take: true },
  { step: 1, spoon: "dip" }, { step: 1, spoon: "up", ball: true }, { step: 1, spoon: "up" }, { step: 1, dust: true }, { step: 1, give: true },
  { step: 1, look: true, up: true }, { step: 1, hold: true, two: true },
  { step: 1, bite: true, half: true }, ...walking({ hold: true }), ...walking({ hold: true, half: true }),
  { step: 1, bite: true, two: true }, { step: 1, bite: true, two: true, half: true }, ...walking({ hold: true, two: true, half: true }),
  { step: 1, hold: true, two: true, half: true }, { step: 1, tray: true, high: 7 }, { step: 1, tray: true },
];
const Q = { stand: 4, reach: 5, hold: 6, bite: 7, half: 8, reach2: 9, fold: 10, tray: 11, walkTray: 12, tap: 16, take: 17, dip: 19, lift: 20, put: 21, dust: 22, give: 23, look: 24, hold2: 25, bitten: 26, walkHold: 27, walkBit: 31, bite2: 35, bitten2: 36, walkTwo: 37, two: 41, fan: 42 };
const personFrames = (kind, o) => PPOSE.map((p) => person(kind, p, o));
const keeperFrames = () => [0, 1, 2, 3, 1].map((s) => person("keeper", { step: s, behind: true }));

// The bear: a person in a brown fur suit, upright, boots showing; a light
// muzzle, no teeth, a small closed mouth. 24 × 30, a rolling step.
function bear(step) {
  const g = grid(24, 30), r = [1, 0, -1, 0][step], P = (x, y, c) => px(g, x, y, c);
  const s = [[-1, 1], [0, 0], [1, -1], [0, 0]][step];
  [[7, s[0]], [13, s[1]]].forEach(([x, off]) => { box(g, x + off, 22, x + off + 3, 26, "B"); box(g, x + off, 27, x + off + 4, 29, "Q"); });
  box(g, 7, 12, 17, 23, "B"); box(g, 6, 14, 18, 20, "B"); box(g, 9, 14, 15, 21, "C");
  line2(g, [7, 13], [4 + r, 20], "C", 1); line2(g, [17, 13], [20 + r, 20], "C", 1);
  const x = 12 + r;
  box(g, x - 5, 3, x + 5, 10, "B"); hl(g, x - 4, x + 4, 2, "B"); hl(g, x - 4, x + 4, 11, "B");
  for (const e of [-5, 3]) { box(g, x + e, 0, x + e + 2, 2, "B"); P(x + e + 1, 1, "Z"); }
  box(g, x - 2, 7, x + 4, 10, "Z");
  P(x - 2, 5, "k"); P(x + 3, 5, "k"); hl(g, x, x + 2, 7, "Q"); P(x + 1, 9, "a");
  return out(g);
}
const BEAR = [0, 1, 2, 3].map(bear);

// The householder's tray, 38 × 14, pinned on her hands: a blue jug with a
// handle and two white cups by her, then n rings apart towards the Urzel.
// Frames 0–3: n with the jug and cups; 4–7: n without (the fan of a hot day).
function trayArt(n, jug) {
  const g = grid(38, 14);
  box(g, 0, 11, 37, 11, "T"); box(g, 1, 12, 36, 12, "a");
  if (jug) {
    box(g, 2, 4, 6, 10, "A"); hl(g, 3, 5, 2, "A"); hl(g, 3, 7, 3, "A"); px(g, 0, 5, "A"); px(g, 0, 6, "A"); px(g, 0, 7, "A"); px(g, 1, 4, "A"); px(g, 1, 8, "A"); px(g, 3, 6, "n");
    for (const x of [9, 13]) { box(g, x, 7, x + 2, 10, "n"); hl(g, x, x + 2, 7, "i"); }
  }
  [20, 27, 34].slice(0, n).forEach((x) => dough(g, x, 8));
  return out(g);
}
const TRAY = [0, 1, 2, 3, 4, 5, 6, 7].map((f) => trayArt(f % 4, f < 4));

// The guild chest on its two poles between two bearers, 54 × 26.
function chestOn(g, y) {
  hl(g, 22, 31, y, "L"); hl(g, 20, 33, y + 1, "L"); hl(g, 19, 34, y + 2, "L");
  box(g, 19, y + 3, 34, y + 8, "T");
  for (const x of [22, 31]) { box(g, x, y, x + 1, y + 8, "X"); }
  hl(g, 19, 34, y + 3, "X"); px(g, 26, y + 5, "y"); px(g, 27, y + 5, "y");
}
function bearers(step, o) {
  let base = stamp(out(grid(54, 27)), person("plain", { step, pole: true }, o), 0, 0);
  base = stamp(base, person("plain", { step: (step + 2) % 4, pole: true }, o), 28, 0);
  const g = base.map((r) => [...r]);
  chestOn(g, 10);
  hl(g, 8, 45, 19, "a"); hl(g, 8, 45, 20, "T");
  return out(g);
}
// The hoop swinger, 44 × 30: a wooden barrel hoop turned in a slow circle by
// one arm; shoulder: carried on the shoulder (a storm).
function hoopman(k, o, shoulder) {
  const step = k % 4, man = person("plain", { step, wheel: true }, o);
  const a = (k / 8) * Math.PI * 2;
  const hx = Math.round(30 + Math.sin(a) * 2), hy = Math.round(17 - Math.cos(a) * 3);
  const cx = hx + 2, cy = hy - Math.round(Math.cos(a) * 3);
  const ring = grid(44, 31);
  for (let i = 0; i < 40; i++) {
    const t = (i / 40) * Math.PI * 2;
    px(ring, Math.round(cx + Math.cos(t) * 8), Math.round(cy + Math.sin(t) * 8), "T");
    px(ring, Math.round(cx + Math.cos(t) * 7), Math.round(cy + Math.sin(t) * 7), i % 8 ? "L" : "X");
  }
  if (shoulder) { // the whole ring over his shoulder, before the upper arm, the hand on its lower edge
    const g = stamp(out(grid(44, 31)), man, 8, 4).map((r) => [...r]);
    line2(g, [22, 16], [23, 26], "J", 1);
    for (let i = 0; i < 44; i++) { const t = (i / 44) * Math.PI * 2; px(g, Math.round(22 + Math.cos(t) * 7), Math.round(21 + Math.sin(t) * 7), i % 8 ? "T" : "X"); px(g, Math.round(22 + Math.cos(t) * 6), Math.round(21 + Math.sin(t) * 6), "L"); }
    box(g, 22, 26, 24, 28, "s");
    return out(g);
  }
  const g = stamp(stamp(out(grid(44, 31)), man, 8, 4), out(ring), 0, 0).map((r) => [...r]);
  const to = [hx, hy + 6];
  line2(g, [22, 16], to, "J", 1);
  box(g, to[0] - 1, to[1] - 2, to[0], to[1] - 1, "s");
  line2(g, [hx, hy + 4], [cx, cy + 7], "L");
  return out(g);
}

// ---- the whip in use (its own picture, worn on the Urzel): the fist at LASH_AT.
// A short thick handle, and from its end a thin one-pixel lash that tapers.
const LASH_AT = [26, 50], LW = 52, LH = 78;
function curve(g, p, ch, from = 0, every = 1) {
  let last = null;
  for (let i = 0; i <= 60; i++) {
    const t = i / 60, u = 1 - t, at = [0, 1].map((k) => Math.round(u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]));
    if (last && t >= from && (every === 1 || i % every === 0)) { if (every === 1) line2(g, last, at, ch); else px(g, at[0], at[1], ch); }
    last = at;
  }
}
const tapered = (g, p) => { curve(g, p, "e"); };
function star(g, x, y) {
  const s = grid(LW, LH);
  for (let k = -3; k <= 3; k++) { px(s, x + k, y, "y"); px(s, x, y + k, "y"); }
  for (const [a, b] of [[-1, -1], [1, 1], [-1, 1], [1, -1]]) px(s, x + a, y + b, "y");
  px(s, x, y, "n");
  out(s).forEach((r, j) => [...r].forEach((c, i) => c !== "." && px(g, i, j, c)));
}
// frames: 0 hanging, its end lying on the ground, 1 thrown up, 2 overhead,
// 3 overhead with the star, 4 falling, 5 gathered into the hand.
// ground: how far the fist is above the ground.
const HANDLE = [[3, -3], [3, -3], [1, -4], [1, -4], [3, -3], [2, 3]];
function lash(f, k, ground) {
  const g = grid(LW, LH), [x, y] = LASH_AT, q = (dx, dy) => [x + Math.round(dx * k), y + Math.round(dy * k)];
  const [hx, hy] = HANDLE[f], tip = [x + hx, y + hy];
  if (f === 0) { // down to the ground, then a flat open curve
    tapered(g, [tip, [x + 11, y - 2], [x + 4, y + ground - 4], [x + 8, y + ground]]);
    tapered(g, [[x + 8, y + ground], q(13, ground / k + 1), q(16, ground / k - 3), q(21, ground / k)]);
  } else if (f === 1) tapered(g, [tip, q(16, -10), q(17, -24), q(5, -34)]); // up on the free side, never across the mask
  else if (f === 2 || f === 3) {
    tapered(g, [tip, q(18, -14), q(-26, -20), q(-14, -36)]);
    tapered(g, [q(-14, -36), q(-10, -44), q(-4, -40), q(0, -42)]);
    if (f === 3) star(g, ...q(2, -43));
  } else if (f === 4) tapered(g, [tip, q(18, -12), q(22, 2), q(14, 10)]);
  else { tapered(g, [tip, [tip[0] + 5, tip[1] + 3], [tip[0] + 3, tip[1] + 11], [tip[0], tip[1] + 8]]); tapered(g, [[tip[0], tip[1] + 8], [tip[0] - 4, tip[1] + 7], [tip[0] - 2, tip[1] + 2], tip]); }
  return over(out(g.map((r) => r.map(() => "."))), (o) => {
    const h = grid(LW, LH);
    line2(h, [x, y], tip, "T"); line2(h, [x + 1, y], [tip[0] + 1, tip[1]], "a");
    out(h).forEach((r, j) => [...r].forEach((c, i) => c !== "." && px(o, i, j, c)));
    g.forEach((r, j) => r.forEach((c, i) => c !== "." && px(o, i, j, c)));
  });
}
// the fist in the side pose: how far above the ground
const fistDrop = (D) => D.foot + 1 - (D.top + 1 - 2);
const lashSet = (D, k) => [0, 1, 2, 3, 4, 5].map((f) => lash(f, k, fistDrop(D)));

// ---- the cat, the nail, the doors, the room things
const CAT = [ // 0 walk, 1 walk, 2 sit, 3 look up, 4 arched, 5 paw out
  ["..........k.k.", "..........kkk.", "k.........kyk.", "k..kkkkkkkkkk.", ".kkkkkkkkkkk..", "..kkkkkkkkk...", "..k.k...k.k...", "..k.k...k.k..."],
  ["..........k.k.", "..........kkk.", ".k........kyk.", "k..kkkkkkkkkk.", ".kkkkkkkkkkk..", "..kkkkkkkkk...", "...kk....kk...", "...k......k..."],
  ["........k.k...", "........kkk...", "........kyk...", ".......kkkk...", "......kkkkk...", ".....kkkkkk...", "k....kkkkkk...", ".kkkkkkk.kk..."],
  ["........kyk...", "........kkk...", "........k.k...", ".......kkk....", "......kkkk....", ".....kkkkkk...", "k....kkkkkk...", ".kkkkkkk.kk..."],
  ["k...kkkk......", "k..kkkkkk.....", "k.kkk..kkk....", "kkkk....kkk.k.k", ".kk......kkkkk", ".kk......kkkyk", ".k.k....k.kkkk", ".k.k....k.k..."].map((r) => r.slice(0, 14)),
  ["........k.k...", "........kkk...", "........kyk...", ".......kkkkkkk", "......kkkk....", ".....kkkkkk...", "k....kkkkkk...", ".kkkkkkk.kk..."],
];
// An unworn mask: a flat pale wooden face with empty eye holes and a thin
// flat fur edge, hanging by its cord loop from a nail; it swings a little.
function maskOnNail(sway) {
  const g = grid(13, 19), cx = 6 + sway, cy = 11;
  line2(g, [6, 1], [cx - 3, cy - 4], "e"); line2(g, [6, 1], [cx + 3, cy - 4], "e");
  for (let y = 4; y < 19; y++) for (let x = 0; x < 13; x++) {
    const i = ((x - cx) / 4) ** 2 + ((y - cy) / 5.6) ** 2;
    if (i <= 1) px(g, x, y, "v"); else if (i <= 1.5) px(g, x, y, "f");
  }
  for (const x of [cx - 2, cx + 1]) box(g, x, cy - 2, x + 1, cy - 1, "k");
  px(g, cx, cy + 1, "T"); hl(g, cx - 1, cx + 1, cy + 3, "q");
  px(g, 6, 0, "X"); px(g, 6, 1, "X");
  return out(g);
}
// the hemp tail on its own nail: tied at the top, its loose strands spread and
// frayed, each of its own length
function tailHung(s) {
  const g = grid(13, 24);
  px(g, 6, 0, "X"); box(g, 5, 2, 7, 5, "h"); hl(g, 5, 7, 4, "a"); px(g, 6, 1, "h");
  [[-4, 20], [-2, 23], [0, 19], [2, 22], [4, 18]].forEach(([spread, end], k) => {
    for (let y = 6; y <= end; y++) {
      const t = (y - 5) / (end - 5), x = 6 + Math.round(spread * Math.sqrt(t) + Math.sin(y / 2.5 + k) * 0.6) + (y > 13 ? s : 0);
      px(g, x, y, k % 2 ? "H" : "h");
    }
  });
  return out(g);
}
// the bare nail by a door, by day
const bareNail = () => { const g = grid(3, 3); hl(g, 0, 1, 1, "a"); px(g, 1, 2, "a"); return out(g); };
// the wider porch roof of a rainy day
function eave() {
  const g = grid(40, 11);
  hl(g, 4, 35, 0, "U"); hl(g, 2, 37, 1, "U"); hl(g, 1, 38, 2, "f"); hl(g, 0, 39, 3, "f"); hl(g, 0, 39, 4, "U");
  line2(g, [3, 5], [9, 10], "U"); line2(g, [36, 5], [30, 10], "U");
  return out(g);
}
// A door with a little roof, see-through so a card under it still reads. open: dark doorway.
function door(open) {
  const g = grid(22, 34);
  hl(g, 2, 19, 0, "U"); hl(g, 1, 20, 1, "U"); hl(g, 0, 21, 2, "f");
  box(g, 2, 3, 19, 33, "t");
  for (const x of [2, 3, 18, 19]) box(g, x, 3, x, 33, "U");
  hl(g, 2, 19, 3, "U");
  if (!open) { for (const x of [8, 13]) box(g, x, 5, x, 33, "U"); px(g, 15, 20, "y"); px(g, 16, 20, "y"); }
  else { box(g, 4, 5, 4, 33, "U"); box(g, 17, 5, 17, 33, "U"); }
  return out(g);
}
// The open door leaf, and the small strip suit that hangs on it.
function leaf() {
  const g = grid(18, 34);
  box(g, 1, 1, 16, 33, "t"); for (const x of [1, 6, 11, 16]) box(g, x, 1, x, 33, "U"); hl(g, 1, 16, 1, "U"); hl(g, 1, 16, 32, "U");
  box(g, 13, 19, 15, 20, "y");
  return out(g);
}
// the small suit on a hanger: flat cloth, the sleeves straight down beside
// it, the hanger's hook above
function suit() {
  const g = grid(18, 20), pat = strips(false);
  dots(g, 8, 0, [".XX", "..X", ".X."], "X");
  hl(g, 5, 12, 3, "a"); hl(g, 3, 14, 4, "a");
  for (let y = 5; y <= 13; y++) for (let x = 5; x <= 12; x++) px(g, x, y, pat(x, y));
  for (let y = 5; y <= 12; y++) for (const x of [2, 3, 14, 15]) px(g, x, y, pat(x, y));
  for (let y = 14; y <= 19; y++) for (const x of [5, 6, 7, 10, 11, 12]) if (y < 19 || x % 2) px(g, x, y, pat(x, y));
  hl(g, 2, 3, 13, "I"); hl(g, 14, 15, 13, "I"); hl(g, 7, 10, 4, "W"); hl(g, 5, 12, 5, "I");
  return out(g);
}
function stove() {
  const g = grid(16, 12);
  box(g, 1, 6, 14, 11, "P"); box(g, 4, 8, 8, 10, "r"); px(g, 6, 9, "y");
  box(g, 2, 2, 13, 5, "X"); hl(g, 1, 14, 1, "P"); hl(g, 3, 12, 2, "D");
  return out(g);
}
// a bench under a white cloth with n doughnuts (0–3)
function table(n) {
  const g = grid(26, 12);
  box(g, 0, 5, 25, 6, "w"); box(g, 1, 7, 24, 7, "i"); box(g, 2, 8, 3, 11, "a"); box(g, 22, 8, 23, 11, "a");
  [5, 13, 21].slice(0, n).forEach((x) => dough(g, x, 2));
  return out(g);
}
const printsRow = () => { const g = grid(8, 3); hl(g, 0, 2, 0, "i"); hl(g, 1, 2, 1, "X"); hl(g, 4, 6, 1, "i"); hl(g, 5, 6, 2, "X"); return out(g); };
const RING = [["gg...", ".....", ".gggg", ".....", "gg..."], ["...gg", ".gg..", ".....", ".gg..", "...gg"]];
const VERSE = [["....nn", "..nn..", "......", "......", "nnnnn.", "......", "......", "..nn..", "....nn"]]; // speech strokes
const BREATH = [[".ii..", "innii", "innni", ".iii."]];

const U_KINDS = { tall: "tall", two: "two", kid: "kid" };
const ART = {
  ...Object.fromEntries(Object.keys(U_KINDS).flatMap((w) => ["dry", "wet", "wind", "windF", "snow"].flatMap((v) => ["hand", "strap"].map((c) =>
    [`${w}_${v}_${c}`, { frames: urzelFrames(w, v, c), pal: UR_PAL }])))),
  ...Object.fromEntries(["woman", "man", "kid", "plain"].flatMap((k) => [["", {}], ["hood", { hood: true }], ["sleeves", { sleeves: true }], ["snow", { snow: true }]].map(([n, o]) =>
    [`${k}P${n}`, { frames: personFrames(k, o), pal: UR_PAL }]))),
  keeper: { frames: keeperFrames(), pal: UR_PAL },
  bear: { frames: BEAR, pal: UR_PAL },
  bearers: { frames: [0, 1, 2, 3].map((s) => bearers(s, {})), pal: UR_PAL },
  bearersHood: { frames: [0, 1, 2, 3].map((s) => bearers(s, { hood: true })), pal: UR_PAL },
  hoop: { frames: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => hoopman(k, {})), pal: UR_PAL },
  hoopHood: { frames: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => hoopman(k, { hood: true }, true)), pal: UR_PAL },
  lash: { frames: lashSet(BIG, 1), pal: UR_PAL, ring: false }, lashKid: { frames: lashSet(KID, 0.7), pal: UR_PAL, ring: false },
  lashShort: { frames: lashSet(BIG, 0.6), pal: UR_PAL, ring: false },
  tray: { frames: TRAY, pal: UR_PAL }, peg: { frames: [bareNail()], pal: UR_PAL, ring: false }, eave: { frames: [eave()], pal: UR_PAL },
  cat: { frames: CAT, pal: UR_PAL },
  nail: { frames: [maskOnNail(0), maskOnNail(1)], pal: UR_PAL },
  hemp: { frames: [tailHung(0), tailHung(1)], pal: UR_PAL },
  door: { frames: [door(false), door(true)], pal: UR_PAL },
  leaf: { frames: [leaf()], pal: UR_PAL }, suit: { frames: [suit()], pal: UR_PAL },
  stove: { frames: [stove()], pal: UR_PAL },
  table: { frames: [0, 1, 2, 3].map(table), pal: UR_PAL },
  prints: { frames: [printsRow()], pal: UR_PAL, ring: false },
  ringA: { frames: [RING[0]], pal: UR_PAL }, ringB: { frames: [RING[1]], pal: UR_PAL },
  verse: { frames: VERSE, pal: UR_PAL },
  breath: { frames: BREATH, pal: UR_PAL, ring: false },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scenes of each part of the day, in order (cell: 0 the small hours …).
const SCENES = [["street"], ["fry"], ["run", "parade"], ["doughnut", "visit"], ["visit"], ["street"]];
const sceneOf = (ctx) => SCENES[cell(ctx)];
// st: what the date has seen. → the sequence and how the weather changes it.
function planOf(ctx, st = {}) {
  const c = cell(ctx), fam = ctx.family, storm = WILD(fam), t = ctx.temperature;
  const scene = c === 2 ? (st.run ? "parade" : "run") : c === 3 ? ((st.aft || 0) % 2 ? "visit" : "doughnut") : SCENES[c][0];
  return {
    scene, cell: c, storm,
    v: storm ? "wind" : fam === "rain" ? "wet" : windOf(ctx) >= 2 ? "wind" : fam === "snow" ? "snow" : "dry",
    folk: fam === "rain" || storm ? "hood" : t >= 25 ? "sleeves" : fam === "snow" ? "snow" : "",
    crack: !storm,
    night: c === 0 || c === 5, tail: c === 5,
    breath: ctx.band === "freezing",
    lift: t >= 8 && !storm && fam !== "rain",
    fan: t >= 25,
    snow: fam === "snow",
    fog: fam === "fog",
    half: (st.dough || 0) > 0,
    pace: storm ? 1.5 : 1,
  };
}

// ---- the stage: one card's top edge; everybody walks in at an end and out at an end
const WIDE = 280, MID = 200, SMALL = 170;
const edgeOf = (c) => ({ c, x0: c.left + 2, x1: c.left + c.width - 2, y: c.top });
function cardFor(run, need, room) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= need && c.room >= room);
  const spot = { w: 330, up: room };
  return cards.length ? pickCard(cards, need, { room, spot, own: ownCard(run) }) || pickCard(cards, need, { room, spot }) : null;
}
function stageOf(C, run, S, P, E) {
  const seen = (a) => a.el.isConnected && +getComputedStyle(a.el).opacity > 0.5;
  const K = {
    C, E, y: E.y,
    actor(sp, name, o = {}) {
      const a = C.actor(sp, name, { n: o.n, cycle: o.cycle, speed: o.speed });
      a.el.style.opacity = "0";
      if (P.night || P.fog) { if (!o.thing) run.glow(a.el, o.glow || 56, sp.w / 2, sp.h / 2); }
      return a;
    },
    fade(a, to, ms = 350) {
      const from = +getComputedStyle(a.el).opacity;
      a.el.style.opacity = String(to);
      run.fx(a.el, [{ opacity: from }, { opacity: to }], { duration: ms });
    },
    // there at once, faded in with the whole picture (scenery)
    put(a, x, d = 1, f = 0, op = 1) { C.place(a, x, E.y, d); C.pose(a, f, d); K.fade(a, op, 500); return a; },
    async walk(a, x, speed = a.speed, walk) {
      const d = Math.sign(x - a.x) || a.d, ms = (Math.abs(x - a.x) / speed) * 1000, x0 = a.x;
      if (ms < 30) { C.place(a, x, E.y, d); return !C.halted; }
      if (walk) C.cycle(a, walk[0], walk[1], a.cycle, d); else C.pose(a, -1, d);
      if (E.c) footsteps(run, E.c, x0, x, ms, a.cycle / 2, d, () => C.halted, !!P.snow);
      a.x = x;
      return C.move(a.el, [C.at(a, x0, E.y), C.at(a, x, E.y)], ms);
    },
    // walk in from the end side (-1 left, 1 right) to x, fading in as it goes
    async come(a, side, x, speed, walk) {
      const x0 = side < 0 ? E.x0 + 10 : E.x1 - 10;
      C.place(a, x0, E.y, -side);
      if (P.fog && a.who) { // the bells' marks come first, then the shape
        const m = K.actor(S.ringA, "bell", { thing: true });
        for (let i = 0; i < 2; i++) { C.place(m, x0, E.y - 14); K.fade(m, 1, 150); if (!(await C.wait(300))) return false; K.fade(m, 0, 150); if (!(await C.wait(200))) return false; }
      }
      K.fade(a, 1, 450);
      return K.walk(a, x, speed, walk);
    },
    // walk on to the end side, fading out on the last steps
    async go(a, side, speed = a.speed, walk) {
      const x = side < 0 ? E.x0 + 10 : E.x1 - 10, ms = (Math.abs(x - a.x) / speed) * 1000;
      const p = K.walk(a, x, speed, walk);
      if (!(await C.wait(Math.max(0, ms - 400)))) return false;
      K.fade(a, 0, 400);
      return p;
    },
    // beside the hip on the free side, away from the tail
    ring(a) { if (seen(a)) rise(run, a.el, Math.random() < 0.5 ? S.ringA : S.ringB, a.w / 2 + a.d * 20, a.h - 6, { dx: a.d * 5, up: 6, ms: 550 }); },
    // bells at each step while they move, breath in the frost, snow shaken off
    mind(list, bells) {
      let k = 0;
      (async () => {
        while (!C.done && !C.halted && !run.dead) {
          if (bells) for (const a of bells) if (a.el.getAnimations().length && a.walk.length) K.ring(a);
          if (P.breath && k % 3 === 0) for (const a of list) if (seen(a) && !C.actors.some((b) => b !== a && b.mouth && seen(b) && (b.x - a.x) * a.d > 0 && (b.x - a.x) * a.d < 52)) {
            rise(run, a.el, S.breath, a.w / 2 + a.d * (a.who ? 24 : 17), a.mouth || 22, { dx: a.d * (a.walk.length ? Math.min(60, a.speed * 0.8) + 6 : 9), up: 4, ms: 800 });
          }
          k++;
          if (!(await run.sleep(600))) return;
        }
      })();
    },
  };
  return K;
}
const SEE = 0.5; // a door never hides what a card says
// A scene on card c (null: the bottom edge).
function scene(run, S, P, c, fn) {
  const E = c ? edgeOf(c) : { c: null, x0: -10, x1: innerWidth + 10, y: innerHeight - 2 };
  return castPass(run, { legs: [E], side: 1 }, async (C) => {
    // in a wind every Urzel's tail and fringes blow the same way on the screen
    const pose = C.pose;
    C.pose = (a, frame, dir = a.d) => { pose(a, frame, dir); if (a.winds) C.swap(a, a.winds[a.d < 0 ? 1 : 0]); };
    const K = stageOf(C, run, S, P, E);
    await fn(K, C);
    C.done = true;
  });
}
const ACTORS = { tall: { name: "urzel" }, two: { name: "urzel-two" }, kid: { name: "urzel-kid" } };
const urz = (K, S, P, who, carry, name = ACTORS[who].name) => {
  const a = K.actor(S[`${who}_${P.v}_${carry}`], name, { speed: 80 * P.pace, cycle: 420 / P.pace, glow: 70 });
  a.mouth = who === "kid" ? 22 : 24;
  a.who = who;
  if (P.v === "wind") a.winds = [S[`${who}_wind_${carry}`], S[`${who}_windF_${carry}`]];
  return a;
};
const folk = (K, S, P, kind, name) => {
  const a = K.actor(S[`${kind}P${P.folk}`], name || kind, { speed: 55 * P.pace });
  a.mouth = kind === "kid" ? 18 : 22;
  return a;
};
// a step that ends the scene once it was stopped; started and awaited later, it has its handler already
const held = (p) => { p.catch(() => {}); return p; };
const ok$ = (p) => held((async () => { if (!(await p)) throw STOP; })());
const WAIT = (C, ms) => ok$(C.wait(ms));

// The whip: let hang, thrown up, cracked overhead (a small star), left to fall
// and gathered into the hand; the lash hangs from the handle in every frame.
// flop: it only falls. short: the lash of a narrow screen.
async function crack(run, S, K, P, a, { flop = false, once = false, short = false } = {}) {
  const C = K.C, kid = a.who === "kid", sp = kid ? S.lashKid : short ? S.lashShort : S.lash;
  const at = (pose) => {
    const D = kid ? KID : BIG, Rr = Math.round(CX + D.half), sx = Rr - 1, sy = D.top + 1;
    const hand = pose === "side" ? [sx + 7, sy - 2] : pose === "wind" ? [sx + 3, sy - 3] : [sx + 5, sy - 7];
    return [(hand[0] - LASH_AT[0]) * 2, (hand[1] - LASH_AT[1]) * 2];
  };
  let el = null;
  const show = (pose, f) => {
    C.pose(a, U[pose], a.d);
    const [x, y] = at(pose);
    if (!el) el = wearFrame(a.el, sp, x, y, "lash", f);
    else { el.style.left = `${x}px`; el.style.top = `${y}px`; setFrame(el, sp, f); }
  };
  const gather = async () => { show("side", 0); await WAIT(C, 600); show("side", 5); await WAIT(C, 600); };
  try {
    show("side", 0); await WAIT(C, 800);
    if (flop) { show("up", 1); await WAIT(C, 350); show("side", 4); await WAIT(C, 250); show("side", 0); await WAIT(C, 900); await gather(); return; }
    for (let i = 0; i < (once ? 1 : 2); i++) {
      show("wind", 1); await WAIT(C, 320);
      show("up", 2); await WAIT(C, 220);
      show("up", 3); await WAIT(C, 900);
      show("side", 4); await WAIT(C, 260);
    }
    await gather();
  } finally {
    if (!C.halted && !run.dead) { C.pose(a, U.stand, a.d); if (el) el.remove(); }
  }
  await WAIT(C, 500); // the picture in the hand has faded before anybody turns
}

// ---- the scenes
async function runScene(run, S, ctx, P, c) {
  return scene(run, S, P, c, async (K, C) => {
    const W = c.width, L = K.E.x0, R = K.E.x1, wide = W >= WIDE;
    const u1 = urz(K, S, P, "tall", "hand"), u2 = W >= MID ? urz(K, S, P, "two", "hand") : null;
    const kid = wide ? urz(K, S, P, "kid", "hand") : null;
    const all = [u1, u2, kid].filter(Boolean);
    K.mind(all, all);
    if (!wide) {
      const p = ok$(K.come(u1, -1, R - 40));
      if (u2) { await WAIT(C, 900); await ok$(K.come(u2, -1, L + 34)); }
      await p;
      C.pose(u1, U.stand); await WAIT(C, 1200);
      const q = ok$(K.go(u1, 1));
      if (u2) { await WAIT(C, 500); await ok$(K.go(u2, 1)); }
      await q;
      return;
    }
    const mid = L + W * 0.62;
    const first = ok$(K.come(u1, -1, mid));
    await WAIT(C, 1100);
    await ok$(K.come(u2, -1, Math.max(L + 26, mid - 125)));
    C.pose(u2, U.stand, 1);
    await first;
    C.pose(u1, U.stand, 1);
    if (P.crack) await crack(run, S, K, P, u1); else await WAIT(C, 2000);
    // the big ones step back; the small one takes the open end of the card
    await ok$(K.walk(u1, L + W * 0.42));
    C.pose(u1, U.stand, 1);
    const kx = R - 60;
    await ok$(K.come(kid, 1, kx));
    C.pose(kid, U.stand, 1);
    if (P.crack) {
      await crack(run, S, K, P, kid, { flop: true });
      await WAIT(C, 300);
      await crack(run, S, K, P, kid, { once: true });
    }
    for (let i = 0; i < 2; i++) {
      await ok$(C.jump(kid, kx, K.y, 14, U.jump, 380));
      C.land(kid, K.E); K.ring(kid); C.pose(kid, U.stand);
      if (P.snow) for (const dx of [-27, -20, 20, 27]) rise(run, kid.el, S.breath, kid.w / 2 + dx, 30 + Math.abs(dx) / 3, { dx: dx / 2, up: 3, ms: 800 }); // shaken off at the sides, none before the mask
      await WAIT(C, 150);
    }
    if (P.lift) { C.pose(u1, U.lift, 1); await WAIT(C, 1600); C.pose(u1, U.stand, 1); await WAIT(C, 200); }
    const a = ok$(K.go(kid, 1, 130 * P.pace));
    await WAIT(C, 500);
    const b = ok$(K.go(u1, 1));
    await WAIT(C, 900);
    await ok$(K.go(u2, 1));
    await a; await b;
  });
}

// The parade: the chest on its poles, the keeper beside the bear, the hoop
// swinger; one Urzel runs alongside, behind them, and past.
async function paradeScene(run, S, ctx, P, c) {
  return scene(run, S, P, c, async (K, C) => {
    const W = c.width, speed = Math.max(34, W / 11) * P.pace;
    const u = urz(K, S, P, "two", "hand");
    const chest = K.actor(S[P.folk === "hood" ? "bearersHood" : "bearers"], "chest", { speed, cycle: 640 });
    const keeper = K.actor(S.keeper, "keeper", { speed, cycle: 640 });
    const bearA = K.actor(S.bear, "bear", { speed, cycle: 760 });
    const hoop = K.actor(S[P.storm ? "hoopHood" : "hoop"], "hoop", { speed, cycle: P.storm ? 640 : 2200, n: 8 });
    chest.mouth = 22; keeper.mouth = 20; bearA.mouth = 24; hoop.mouth = 28;
    K.mind([keeper, hoop, u], [u]);
    // the Urzel runs ahead of them all: it waits at the far end for the chest, then leads on
    const x = K.E.x1 - 44;
    await ok$(K.come(u, -1, x, speed * 2.4));
    C.pose(u, U.stand, -1);
    const ps = [];
    const list = P.storm ? [[chest, 72], [keeper, 36], [bearA, 56], [hoop, 44]] : [[chest, 94], [keeper, 36], [bearA, 68], [hoop, 54]];
    const lead = held((async () => { await C.wait((Math.max(0, x - K.E.x0 - 110) / speed) * 1000); return K.go(u, 1, speed * 1.6); })());
    for (const [a, w] of list) {
      ps.push(K.come(a, -1, K.E.x0 + 10, speed).then((ok) => ok && K.go(a, 1, speed)));
      await WAIT(C, (w / speed) * 1000);
    }
    await ok$(lead);
    for (const p of ps) await ok$(p);
  });
}

// by day the nail beside a door is bare; on a wet day a wider roof over the door
function doorway(K, S, P, D) {
  const dr = K.actor(S.door, "door", { thing: true });
  K.put(dr, D, 1, 0, SEE);
  const peg = K.actor(S.peg, "peg", { thing: true });
  K.C.place(peg, D - 30, K.y - 58); K.C.pose(peg, 0); K.fade(peg, 1, 500);
  let roof = null;
  if (P.folk === "hood") { roof = K.actor(S.eave, "eave", { thing: true }); K.C.place(roof, D, K.y - 52); K.C.pose(roof, 0); K.fade(roof, 1, 500); }
  return { dr, all: [dr, peg, roof].filter(Boolean) };
}

// The doughnuts: three Urzeln at a door with a woman, a man and a child, each
// in a place of their own. On a wet day two, under the porch.
async function doughnutScene(run, S, ctx, P, c) {
  return scene(run, S, P, c, async (K, C) => {
    const W = c.width, L = K.E.x0, mid = W >= MID, wet = P.folk === "hood", wide = W >= 320 && !wet;
    const D = L + (W >= 320 ? Math.max(108, Math.min(W * 0.32, W - 196)) : mid ? W * 0.5 : Math.max(108, W * 0.65));
    const door1 = doorway(K, S, P, D), dr = door1.dr;
    const kx = D - (wet ? 20 : 26), wx = D + (wet ? 20 : 26);
    // the townspeople first: what an Urzel holds out lies over their hands
    const kid = folk(K, S, P, "kid", "child");
    const wom = mid ? folk(K, S, P, "woman") : null;
    const man = wide ? folk(K, S, P, "man") : null;
    const u1 = urz(K, S, P, "tall", "strap");
    const u2 = mid ? urz(K, S, P, "two", "strap") : null;
    const u3 = wide ? urz(K, S, P, "kid", "strap") : null;
    const ur = [u1, u2, u3].filter(Boolean);
    K.mind([kid, wom, man, ...ur].filter(Boolean), ur);
    const walkF = [U.walkFull, 4];
    const u1x = kx - 52, u2x = wx + 52, mx = u2x + 36, u3x = mx + 50;
    const first = ok$(K.come(u1, -1, u1x, 70 * P.pace, walkF));
    if (u2) await ok$(K.come(u2, 1, u2x, 100 * P.pace, walkF));
    if (man) await ok$(K.come(man, 1, mx, 100 * P.pace));
    if (u3) await ok$(K.come(u3, 1, u3x, 90 * P.pace, walkF));
    await first;
    C.pose(u1, U.give, 1);
    if (u2) C.pose(u2, U.give, -1);
    if (u3) C.pose(u3, U.give, -1);
    if (man) C.pose(man, Q.stand, 1);
    // out of the open door, one after the other
    C.pose(dr, 1);
    const out = async (a, x) => { C.place(a, D, K.y, Math.sign(x - D)); K.fade(a, 1, 500); await ok$(K.walk(a, x, 45)); };
    await out(kid, kx);
    C.pose(kid, P.half ? Q.half : Q.stand, -1);
    if (wom) { await out(wom, wx); C.pose(wom, Q.stand, 1); }
    await WAIT(C, 300);
    const give = async (u, p, d, slow) => {
      const two = P.half && p === kid;
      C.pose(u, U.bow, d);
      K.ring(u);
      await WAIT(C, slow ? 900 : 600);
      C.pose(u, U.give, d);
      C.pose(p, two ? Q.half : Q.look, -d);
      await WAIT(C, slow ? 900 : 300);
      C.pose(p, two ? Q.reach2 : Q.reach, -d);
      await WAIT(C, 700);
      C.pose(u, U.open, d);
      C.pose(p, two ? Q.hold2 : Q.hold, -d);
      await WAIT(C, 600);
    };
    await give(u1, kid, 1, true);
    C.pose(kid, P.half ? Q.bite2 : Q.bite, -1);
    await WAIT(C, 900);
    C.pose(u1, U.tilt, 1);
    C.pose(kid, P.half ? Q.bitten2 : Q.bitten, -1);
    await WAIT(C, 1100);
    C.pose(kid, P.half ? Q.two : Q.half, -1);
    for (let i = 0; i < 2; i++) { C.pose(u1, U.nod, 1); await WAIT(C, 300); C.pose(u1, U.tilt, 1); await WAIT(C, 300); }
    if (u2 && wom) await give(u2, wom, -1);
    if (u3 && man) await give(u3, man, -1);
    for (const u of ur) C.pose(u, U.bag, u.d);
    await WAIT(C, 700);
    for (const u of ur) C.pose(u, U.bagOut, u.d);
    await WAIT(C, 900);
    for (const u of ur) C.pose(u, U.give, u.d);
    await WAIT(C, 900);
    // they go on, outermost first; the child, then the woman, go back in
    const leave = [ok$(K.go(u1, -1, 70 * P.pace, walkF))];
    if (u3) { leave.push(ok$(K.go(u3, 1, 90 * P.pace, walkF))); await WAIT(C, 600); }
    if (man) { leave.push(ok$(K.go(man, 1, 90 * P.pace, [Q.walkHold, 4]))); await WAIT(C, 700); }
    if (u2) leave.push(ok$(K.go(u2, 1, 80 * P.pace, walkF)));
    const inn = async (a, walk) => { const p = K.walk(a, D, 40, walk); await WAIT(C, Math.max(0, (Math.abs(D - a.x) / 40) * 1000 - 300)); K.fade(a, 0, 300); await ok$(p); };
    await inn(kid, [P.half ? Q.walkTwo : Q.walkBit, 4]);
    if (wom) await inn(wom, [Q.walkHold, 4]);
    for (const p of leave) await p;
    C.pose(dr, 0);
    for (const a of door1.all) K.fade(a, 0, 500);
    await WAIT(C, 500);
  });
}

// The visit: the band before a door, the verse, the householder's tray. The
// first takes each doughnut from the tray and passes it back, tongs to tongs,
// so that nobody has to push past anybody.
async function visitScene(run, S, ctx, P, c) {
  return scene(run, S, P, c, async (K, C) => {
    const W = c.width, L = K.E.x0, R = K.E.x1;
    const D = R - 24, hx = D - 24;
    const door1 = doorway(K, S, P, D), dr = door1.dr;
    const host = folk(K, S, P, P.cell === 4 ? "woman" : "man", "householder");
    const u1 = urz(K, S, P, "tall", "strap"), u2 = W >= 220 ? urz(K, S, P, "two", "strap") : null, kid = W >= 342 ? urz(K, S, P, "kid", "strap") : null;
    const ur = [u1, u2, kid].filter(Boolean);
    K.mind([host, ...ur], ur);
    const x1 = hx - 100, x2 = x1 - (W >= 300 ? 62 : 56), x3 = x2 - 62, spot = L + 26;
    const ps = [ok$(K.come(u1, -1, x1))];
    await WAIT(C, 900);
    if (u2) ps.push(ok$(K.come(u2, -1, x2)));
    await WAIT(C, 900);
    if (kid) ps.push(ok$(K.come(kid, -1, x3)));
    for (const p of ps) await p;
    for (const u of ur) C.pose(u, U.stand, 1);
    C.pose(dr, 1);
    C.place(host, D, K.y, -1); K.fade(host, 1, 500);
    await ok$(K.walk(host, hx, 45));
    C.pose(host, Q.fold, -1);
    // at dusk the small one cracks at once, out on the open side
    if (kid && P.cell === 4 && P.crack) {
      if (x3 - spot > 12) await ok$(K.walk(kid, spot, 110));
      C.pose(kid, U.draw, 1); await WAIT(C, 400);
      for (const u of [u1, u2]) C.pose(u, U.stand, -1);
      const p = held(crack(run, S, K, P, kid, { once: true }));
      await WAIT(C, 1500);
      for (let i = 0; i < 10; i++) { for (const u of [u1, u2]) C.pose(u, U.clap + (i % 2), -1); await WAIT(C, 300); }
      await p;
      await ok$(K.walk(kid, x3, 110));
      for (const u of ur) C.pose(u, U.stand, 1);
    }
    for (let i = 0; i < 6; i++) {
      C.pose(u1, U.recite + (i % 2), 1);
      rise(run, u1.el, S.verse, u1.w / 2 + 22, 30, { dx: 10, up: 4, ms: 700 });
      await WAIT(C, 450);
    }
    C.pose(u1, U.stand, 1);
    // in for the tray, out with it
    const inside = K.walk(host, D, 70);
    await WAIT(C, Math.max(0, (24 / 70) * 1000 - 200)); K.fade(host, 0, 200); await ok$(inside);
    await WAIT(C, 500);
    const dry = P.fan ? 4 : 0, rows = host.h / 2, top = (rows - 18) * 2;
    C.pose(host, Q.tray, -1);
    const tray = wearFrame(host.el, S.tray, 22, top, "tray", dry + 3);
    K.fade(host, 1, 300);
    await ok$(K.walk(host, hx, 40, [Q.walkTray, 4]));
    C.pose(host, Q.tray, -1);
    await WAIT(C, 600);
    // tongs to tongs: a gives, b takes
    const pass = async (a, b) => {
      const d = Math.sign(b.x - a.x);
      C.pose(a, U.hiFull, d); C.pose(b, U.hiOpen, -d); await WAIT(C, 600);
      C.pose(b, U.hiFull, -d); C.pose(a, U.hiOpen, d); await WAIT(C, 500);
    };
    let n = 3;
    const take = async (x) => {
      C.pose(u1, U.stand, 1);
      if (Math.abs(u1.x - x) > 2) await ok$(K.walk(u1, x, 50));
      C.pose(u1, U.hiOpen, 1); await WAIT(C, 600);
      setFrame(tray, S.tray, dry + --n); C.pose(u1, U.hiFull, 1); await WAIT(C, 600);
    };
    await take(hx - 100);
    if (u2) {
      await pass(u1, u2);
      if (kid) {
        await pass(u2, kid);
        await take(hx - 86);
        await ok$(K.walk(u1, x1, 50));
        await pass(u1, u2);
        await take(hx - 72);
      } else await take(hx - 86);
    }
    await WAIT(C, 500);
    if (P.fan && u1.x > x1 + 2) { await ok$(K.walk(u1, x1, 50)); C.pose(u1, U.hiFull, 1); }
    if (P.fan) for (let i = 0; i < 8; i++) { // the empty tray goes up and down before him
      C.pose(host, Q.fan + (i % 2), -1); tray.style.top = `${top - (i % 2 ? 0 : 14)}px`;
      await WAIT(C, 280);
    }
    C.pose(host, Q.tray, -1); tray.style.top = `${top}px`;
    for (const u of ur) C.pose(u, U.bow, 1);
    for (const u of ur) K.ring(u);
    await WAIT(C, 1100);
    const gone = [];
    for (const u of [...ur].reverse()) {
      gone.push(ok$(K.go(u, -1, 90 * P.pace, [U.walkFull, 4])));
      await WAIT(C, 800);
    }
    for (const p of gone) await p;
    // she steps back in at the door, the tray still before her
    C.cycle(host, Q.walkTray, 4, host.cycle, -1);
    const p = C.move(host.el, [C.at(host, hx, K.y), C.at(host, D, K.y)], 550);
    K.fade(host, 0, 550); await ok$(p);
    C.pose(dr, 0); for (const a of door1.all) K.fade(a, 0, 500);
    await WAIT(C, 500);
  });
}

// A street front at night: the mask on its nail, the hemp tail after the day, the cat.
async function streetScene(run, S, ctx, P, c) {
  return scene(run, S, P, c, async (K, C) => {
    const L = K.E.x0, D = L + Math.max(96, c.width * 0.62);
    const dr = K.actor(S.door, "door", { thing: true });
    K.put(dr, D, 1, 0, SEE);
    const mask = K.actor(S.nail, "mask", { thing: true });
    const tail = P.tail ? K.actor(S.hemp, "hemp", { thing: true }) : null;
    const put = (a, x, up) => { C.place(a, x, K.y - up); C.pose(a, 0); K.fade(a, 1, 500); };
    put(mask, D - 38, 22);
    if (tail) put(tail, D - 60, 6);
    (async () => { for (let i = 0; !C.done && !C.halted && !run.dead; i++) { C.pose(mask, i % 2); if (!(await run.sleep(650))) return; } })();
    const cat = K.actor(S.cat, "cat", { speed: 55, cycle: 360, n: 2 });
    const cx = P.tail ? D - 78 : D - 54;
    await ok$(K.come(cat, -1, cx));
    C.pose(cat, 2, 1); await WAIT(C, 600);
    if (P.tail) {
      for (let i = 0; i < 8; i++) { C.pose(cat, i % 2 ? 2 : 5, 1); C.pose(tail, i % 2 ? 0 : 1); await WAIT(C, 420); }
    } else {
      C.pose(cat, 3, 1); await WAIT(C, 1600);
      C.pose(cat, 4, 1); await WAIT(C, 1400);
      C.pose(cat, 2, 1); await WAIT(C, 1600);
    }
    await ok$(K.go(cat, -1));
    for (const a of [dr, mask, tail]) if (a) K.fade(a, 0, 600);
    await WAIT(C, 600);
  });
}

// Dawn: doughnuts fried indoors behind an open door.
async function fryScene(run, S, ctx, P, c) {
  const D = { ...P, folk: "", breath: false };
  return scene(run, S, D, c, async (K, C) => {
    const W = c.width, L = K.E.x0, wx = L + Math.max(76, W * 0.42);
    const lf = K.actor(S.leaf, "door", { thing: true }), st = K.actor(S.stove, "pot", { thing: true }), tb = K.actor(S.table, "cloth", { thing: true, n: 4 });
    K.put(lf, L + 20, 1, 0, SEE);
    const su = K.actor(S.suit, "suit", { thing: true });
    C.place(su, L + 20, K.y - 14); C.pose(su, 0); K.fade(su, 1, 500);
    K.put(st, wx - 22, 1, 0);
    K.put(tb, wx + 34, 1, 1);
    const wom = folk(K, S, D, "woman"), kid = folk(K, S, D, "kid", "child");
    C.place(wom, L + 30, K.y, 1); K.fade(wom, 1, 500);
    await ok$(K.walk(wom, wx, 50));
    const steam = () => puff(run, wx - 22, K.y - 26, { n: 3, spread: 12, colour: "#e8eef8", ms: 900, dy: -12 });
    for (let n = 2; n <= 3; n++) {
      C.pose(wom, Q.dip, -1); steam(); await WAIT(C, 700);
      C.pose(wom, Q.lift, -1); await WAIT(C, 500);
      C.pose(wom, Q.lift, 1); await WAIT(C, 500);
      C.pose(tb, n); C.pose(wom, Q.put, 1); await WAIT(C, 500);
    }
    C.pose(wom, Q.dust, 1);
    for (let i = 0; i < 3; i++) { for (const x of [10, 26, 42]) rise(run, tb.el, S.breath, x + (i - 1) * 3, 10, { dx: (i - 1) * 4, up: 5, ms: 600 }); await WAIT(C, 450); }
    await ok$(K.come(kid, 1, wx + 62, 60));
    C.pose(kid, Q.stand, -1);
    await ok$(K.walk(wom, wx + 34, 50));
    C.pose(wom, Q.stand, 1);
    C.pose(kid, Q.reach, -1); await WAIT(C, 500);
    C.pose(wom, Q.tap, 1); await WAIT(C, 600);
    C.pose(kid, Q.stand, -1); await WAIT(C, 500);
    C.pose(wom, Q.take, 1); await WAIT(C, 400);
    C.pose(tb, 2); C.pose(wom, Q.give, 1); await WAIT(C, 500);
    C.pose(kid, Q.reach, -1); await WAIT(C, 600);
    C.pose(wom, Q.stand, 1); C.pose(kid, Q.hold, -1); await WAIT(C, 900);
    C.pose(kid, Q.bite, -1); await WAIT(C, 900);
    C.pose(kid, Q.bitten, -1); await WAIT(C, 900);
    C.pose(kid, Q.half, -1); await WAIT(C, 500);
    await ok$(K.go(kid, 1, 60, [Q.walkBit, 4]));
    for (const a of [lf, su, st, tb, wom]) K.fade(a, 0, 600);
    await WAIT(C, 600);
  });
}

// No card fits: along the bottom of the screen. By day two Urzeln, one crack
// and a doughnut for a child; at night the cat crosses.
async function walkScene(run, S, ctx, P) {
  return scene(run, S, P, null, async (K, C) => {
    const W = innerWidth;
    if (P.night || P.cell === 1) {
      const cat = K.actor(S.cat, "cat", { speed: 60, cycle: 360, n: 2 });
      await ok$(K.come(cat, -1, W / 2));
      C.pose(cat, 2, 1); await WAIT(C, 1200);
      await ok$(K.go(cat, 1));
      return;
    }
    const kid = folk(K, S, P, "kid", "child"), u1 = urz(K, S, P, "tall", "hand"), u2 = urz(K, S, P, "two", "strap");
    K.mind([u1, u2, kid], [u1, u2]);
    await ok$(K.come(u1, -1, W * 0.5, 100 * P.pace));
    C.pose(u1, U.stand, 1);
    if (P.crack) await crack(run, S, K, P, u1, { once: true, short: true }); else await WAIT(C, 800);
    await ok$(K.go(u1, 1, 110 * P.pace));
    const cx = W * 0.66;
    const p = ok$(K.come(kid, 1, cx, 70));
    await ok$(K.come(u2, -1, cx - 52, 100 * P.pace, [U.walkFull, 4]));
    await p;
    C.pose(u2, U.bow, 1); K.ring(u2); C.pose(kid, Q.stand, -1); await WAIT(C, 700);
    C.pose(u2, U.give, 1); await WAIT(C, 700);
    C.pose(kid, Q.reach, -1); await WAIT(C, 800);
    C.pose(u2, U.open, 1); C.pose(kid, Q.hold, -1); await WAIT(C, 800);
    C.pose(kid, Q.bite, -1); await WAIT(C, 900);
    C.pose(kid, Q.bitten, -1); await WAIT(C, 900);
    C.pose(kid, Q.half, -1); C.pose(u2, U.bag, 1); await WAIT(C, 600);
    C.pose(u2, U.bagOut, 1); await WAIT(C, 700);
    C.pose(u2, U.give, 1); await WAIT(C, 500);
    const q = ok$(K.go(kid, 1, 70, [Q.walkBit, 4]));
    await WAIT(C, 900);
    await ok$(K.go(u2, 1, 70, [U.walkFull, 4]));
    await q;
  });
}

// Three lines of prints left by the run, for the day.
function printsDecor(run, S, el) {
  const sp = S.prints;
  return run.decorate({
    id: "urzel-prints", zone: "top", inset: 2, h: 18, sink: 16, data: { el },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
    draw: (box) => {
      let h = "";
      [0, 5, 10].forEach((y, row) => { for (let x = 4 + row * 7; x < box.w - sp.w; x += 26) h += imgHtml(sp, x, y); });
      box.el.innerHTML = h;
    },
    grow: fadeIn,
  });
}

// ---- one sequence
const NEED = { street: [SMALL, 76], fry: [MID, 66], run: [SMALL, 66], parade: [MID, 70], doughnut: [SMALL, 76], visit: [SMALL, 76] };
async function play(run, ctx) {
  const S = sprites(), D = diaryOf(run, "urzel", {});
  const P = planOf(ctx, D.st);
  if (!(await run.settle(1500))) return;
  let c = null;
  const [need, room] = NEED[P.scene];
  if (P.scene === "run") c = cardFor(run, WIDE, 140);
  if (!c) c = cardFor(run, MID, room) || cardFor(run, need, room);
  if (D.st.prints && !run.urPrints) { run.urPrints = printsDecor(run, S, D.st.prints); }
  if (P.cell === 2) diaryMark(D, "run");
  if (P.cell === 3) diaryMark(D, "aft", (D.st.aft || 0) + 1);
  if (!c) await walkScene(run, S, ctx, P);
  else {
    const SC = { street: streetScene, fry: fryScene, run: runScene, parade: paradeScene, doughnut: doughnutScene, visit: visitScene };
    if (P.scene === "doughnut") diaryMark(D, "dough", (D.st.dough || 0) + 1);
    const ok = await SC[P.scene](run, S, ctx, P, c);
    if (ok && P.scene === "run" && P.snow) { diaryMark(D, "prints", c.el); if (!run.urPrints) run.urPrints = printsDecor(run, S, c.el); }
  }
  await run.sleep(1200);
}

defineSeason({
  id: "urzelnlauf-ro",
  name: "Urzelnlauf",
  aka: ["Fuga Lolelor", "Urzeltag"],
  since: "0.3.7",
  cultures: ["romania"],
  date: DATE.weekdaysBefore(2, 1, 0, [1]), // the last Sunday of January
  region: "Transilvania",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "an Urzel", select: '[data-sf-actor="urzel"]' },
  },
  internals: { UR_PAL, ART, sprites, sceneOf, planOf, U, Q, UPOSE, PPOSE, BIG, KID, LASH_AT, NEED },
});
