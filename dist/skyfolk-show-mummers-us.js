// Skyfolk 0.3.5, show file "mummers-us": built from src/seasons/mummers-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "mummers-us";
export const helpers = ["diary","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, actorAt, blankFirst, bob, breath, cardLeg, castPass, cell, defineSeason, diaryOf, edgeLeg, fadeFrame, fadeIn, fadeOut, follow, frameEl, frameHtml, grid, hl, imgHtml, keepChoice, lazyArt, line, out, paint, puff, px, rise, safe, shown, steadyGlowHtml, sway, sweat, upperCards, windOf } = K;
{ // the show's own code
// mummers-us: Mummers Parade, 1 January in Philadelphia (a string band in blue feather fans struts along a card, a comic under a three-tiered umbrella shows a boy the step, one huge rose and gold costume fills the road; the fans go on at dawn at the clubhouse and at night everybody dances there)
//
// Sourced: the band and its suits, the comics and their tiered umbrellas, the
// strut, the fancies' costumes, the night party by the clubhouses. The dawn and
// small hours scenes, the onlookers, the colours and most of the weather are
// the show's own. Every face is bare: no paint, no mask, no man dressed as a
// woman, no real people, nothing to drink.

// ---- art
const MM_PAL = {
  ...PAL,
  1: "#94603f", 2: "#f6cfae", 3: "#cb9066", 4: "#e9b791", 5: "#efb892", 6: "#f0c6a4", 7: "#b47c55",
  B: "#3158cc", D: "#223c92", S: "#e3e9f4", F: "#4a86ea", W: "#f7f9ff", q: "#24468f",
  m: "#a9adb8", M: "#9a3f3d", h: "#2a1d16", H: "#c6c8d0", a: "#6a4a2a",
  Y: "#b7831c", E: "#f7d23c", O: "#ee8424", G: "#3c9d4f", R: "#d8382f", P: "#7d4a76", t: "#2f9a90", N: "#4a6f4a", z: "#dca52a",
  I: "#ea7b9d", J: "#bd4f78", L: "#ffdf7e",
  K: "#a8523d", j: "#7e382a", T: "#ddd3c2", U: "#6a432a", x: "#1b1210", V: "#ffd98c", c: "#5a6478", i: "#8ea2c0",
};
const set = (g, x, y, ch) => px(g, Math.round(x), Math.round(y), ch);
const box = (g, x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
// a limb 2 px thick
const limb = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); if (Math.abs(x1 - x0) >= Math.abs(y1 - y0)) line(g, x0, y0 + 1, x1, y1 + 1, ch); else line(g, x0 + 1, y0, x1 + 1, y1, ch); };
const hand = (g, x, y, skin) => box(g, x, x + 1, y, y + 1, skin);

// ---- the players: 36 × 42, the figure centred on column 18, facing right
const PW = 36, PH = 42, PC = 18;
const FAN_Y = 28, TALL = 4; // the row the feathers spring from; how much longer the saxophonist's legs are
// The feather fan: single tall feathers in a half circle behind the back. o: cy (where they spring from), sway (px at the top), ruffle, lintel (rows the tips are bent flat at), squeeze (seen from the side), off (moved sideways).
const fanOn = (g, o = {}) => {
  const cx = PC + (o.off || 0), cy = o.cy || FAN_Y, sq = o.squeeze || 1;
  for (let i = 0; i < 7; i++) {
    const a = ((24 + i * 22) * Math.PI) / 180, len = o.ruffle ? [0.78, 1, 0.68, 0.95, 0.8, 1, 0.72][i] : 1;
    for (let k = 6; k <= 60; k++) {
      const t = k / 60, u = t * len;
      let x = cx - Math.cos(a) * u * 13.5 * sq, y = cy - Math.sin(a) * u * 22;
      x += ((o.sway || 0) * Math.max(0, cy - y)) / 22;
      if (o.lintel && y < o.lintel) { x += (x < cx ? -1 : 1) * (o.lintel - y) * 0.6; y = o.lintel; }
      // one tall feather: a thin quill, a long full vane, a rounded tip
      const r = t < 0.42 ? 0 : t > 0.94 ? 0.6 : 1.4, odd = i % 2;
      for (let p = -r; p <= r; p += 0.65) set(g, x + Math.sin(a) * p * sq, y - Math.cos(a) * p, t < 0.42 ? "B" : odd ? "W" : "F");
      if (t > 0.45 && t < 0.9) set(g, x, y, odd ? "F" : "q");
      if (!odd && t > 0.9) set(g, x, y, "W");
    }
  }
};
const faceFront = (g, cx, top, skin, o = {}) => {
  box(g, cx - 3, cx + 2, top, top + 5, skin);
  const e = top + 2 - (o.up || 0);
  px(g, cx - 2, e, "k"); px(g, cx + 1, e, "k");
  if (o.mo) hl(g, cx - 2, cx + 1, top + 3, o.mo);
  hl(g, cx - 1, cx, top + 4 - (o.up || 0), "M");
};
// a head seen from the side, looking to the right: one eye, a nose, the hair behind
const faceSide = (g, cx, top, skin, hair) => {
  box(g, cx - 2, cx + 2, top, top + 5, skin);
  box(g, cx - 3, cx - 1, top, top + 3, hair); hl(g, cx - 2, cx + 1, top - 1, hair);
  px(g, cx + 1, top + 2, "k"); px(g, cx + 3, top + 2, skin); px(g, cx + 3, top + 3, skin); hl(g, cx + 1, cx + 2, top + 4, "M");
};
const WHO = {
  banjo: { skin: "1", hair: "h", woman: true },
  sax: { skin: "2", hair: "a", mo: "a", tall: true },
  acc: { skin: "3", hair: "h", broad: true },
};
// The instruments, over the suit (ix, iy: the middle of the chest at its top).
// The banjo: a round white drum head in a dark rim, a long neck with light strings.
const banjoOn = (g, ix, iy) => {
  const bx = ix - 2, by = iy + 7;
  for (let i = 0; i <= 2; i++) line(g, bx + 3, by - 4 + i, ix + 11, iy - 4 + i, i === 1 ? "n" : "a");
  box(g, ix + 11, ix + 13, iy - 5, iy - 2, "a"); px(g, ix + 11, iy - 6, "y"); px(g, ix + 13, iy - 6, "y"); px(g, ix + 12, iy - 1, "y"); px(g, ix + 14, iy - 2, "y");
  for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const r = x * x + y * y; if (r <= 29) px(g, bx + x, by + y, r > 17 ? "c" : "n"); }
  line(g, bx - 2, by + 2, bx + 3, by - 2, "m"); line(g, bx - 1, by + 3, bx + 4, by - 1, "m"); line(g, bx - 3, by + 1, bx - 1, by + 3, "a");
};
// The saxophone: the mouthpiece, a thick golden body down, the bow and a wide bell turned up.
const saxOn = (g, ix, iy, mouth) => {
  if (mouth != null) { line(g, ix, mouth, ix + 3, mouth, "k"); line(g, ix + 3, mouth, ix + 4, iy, "y"); }
  box(g, ix + 3, ix + 5, iy, iy + 10, "y"); box(g, ix + 4, ix + 8, iy + 11, iy + 12, "y"); hl(g, ix + 5, ix + 7, iy + 13, "Y");
  box(g, ix + 8, ix + 10, iy + 5, iy + 11, "y");
  hl(g, ix + 7, ix + 11, iy + 4, "y"); hl(g, ix + 6, ix + 12, iy + 3, "y"); hl(g, ix + 6, ix + 12, iy + 2, "L"); hl(g, ix + 7, ix + 11, iy + 2, "Y");
  for (let y = iy + 1; y <= iy + 10; y++) px(g, ix + 3, y, "L");
  for (let y = iy + 3; y <= iy + 9; y += 2) px(g, ix + 5, y, "Y");
};
// Frames: 0-3 the strut, 4 stand, 5 6 the fan swayed, 7 side on, 8 back, 9 ruffled, 10 knees bent low, 11 stand,
// 12 looking up, 13 holding a fan out, 14 the tips bent on a lintel, 15 one hand out high, 16 both hands out low, 17 a shrug, 18 hunched,
// 19 holding a fan high, 20 21 stepping with it (high, low)
const PLAYER_N = 22;
const playerFrame = (kind, v, f) => {
  const o = WHO[kind], rise = o.tall ? TALL : 0, top = PH - 31 - rise, full = grid(PW, PH), up = grid(PW, PH), g = up.slice(top), legs = full.slice(top);
  const walk = f < 4, carry = f === 13 || f >= 19, side = f === 7 || carry, back = f === 8;
  const dx = walk ? [-1, 0, 1, 0][f] : 0, low = f === 10 ? 6 : f === 18 ? 1 : 0, b = o.broad ? 1 : 0, lean = walk ? [-4, 0, 4, 0][f] : 0;
  const sway = f === 0 ? -2 : f === 2 ? 2 : f === 5 ? -4 : f === 6 ? 4 : 0;
  const fan = () => fanOn(up, { cy: FAN_Y - rise + low, sway, ruffle: f === 9, lintel: f === 14 ? 12 : f === 10 ? 10 : 0, squeeze: side ? 0.5 : 0, off: side ? -6 : 0 });
  if (v.fan && !back) fan();
  // legs
  const hip = 22 + (f === 10 ? 3 : 0), foot = 30 + rise;
  const straight = (x) => { box(legs, x, x + 1, hip, foot - 1, "D"); hl(legs, x, x + 2, foot, "k"); };
  const knee = (x, s) => { limb(legs, x, hip, x + s * 4, hip - 1, "D"); box(legs, x + s * 4, x + s * 4 + 1, hip, hip + 4 + (rise >> 1), "D"); hl(legs, x + s * 4 - 1, x + s * 4 + 1, hip + 5 + (rise >> 1), "k"); };
  if (f === 0) { knee(PC + 1, 1); straight(PC - 3); }
  else if (f === 2) { knee(PC - 3, -1); straight(PC + 1); }
  else if (f === 10) { for (const s of [-1, 1]) { const x = PC + (s < 0 ? -3 : 1); limb(legs, x, hip, x + s * 5, hip + 2 + (rise >> 1), "D"); limb(legs, x + s * 5, hip + 2 + (rise >> 1), x + s * 2, foot - 1, "D"); hl(legs, x + s * 2, x + s * 2 + 2, foot, "k"); } }
  else if (f >= 20) { limb(legs, PC, hip, PC + 3, foot - 1, "D"); limb(legs, PC - 1, hip, PC - 4, foot - 1, "D"); hl(legs, PC + 3, PC + 6, foot, "k"); hl(legs, PC - 4, PC - 2, foot, "k"); }
  else if (side) { box(legs, PC - 1, PC + 1, hip, foot - 1, "D"); hl(legs, PC - 1, PC + 3, foot, "k"); }
  else { straight(PC - 3); straight(PC + 1); }
  const cx = PC + dx, ty = 13 + low, sh = f === 17 ? -1 : 0;
  // torso
  const x0 = side ? cx - 2 : cx - 4 - b, x1 = side ? cx + 2 : cx + 3 + b;
  box(g, x0, x1, ty, hip - 1, "B");
  if (back) for (let y = ty + 1; y < hip; y += 2) { px(g, x0 + 1, y, "S"); px(g, x1 - 1, y, "S"); }
  else for (let y = ty + 1; y < hip; y += 2) for (let x = x0 + 1 + ((y >> 1) % 2); x <= x1 - 1; x += 3) px(g, x, y, "S");
  if (!back) {
    if (v.open && !side) { box(g, cx - 3, cx + 2, ty, ty + 1, "n"); box(g, cx - 2, cx + 1, ty + 2, hip - 2, "n"); hl(g, cx - 1, cx, ty, o.skin); }
    if (v.scarf) { box(g, cx - 3, cx + 2, ty, ty + 1, "R"); box(g, cx + 1, cx + 2, ty + 2, ty + 5, "R"); }
    else if (!v.open) hl(g, cx - 1, cx, ty, "S");
  }
  // head and cap
  const hy = 7 + low + (f === 18 ? 1 : 0), hx = f === 12 ? cx - 1 : cx;
  const headBack = () => { box(g, hx - 3, hx + 2, hy, hy + 5, o.hair); hl(g, hx - 1, hx, hy + 5, o.skin); };
  if (back) headBack();
  else if (side) {
    box(g, hx - 2, hx + 2, hy, hy + 5, o.skin); box(g, hx - 2, hx - 1, hy, hy + 4, o.hair);
    px(g, hx + 1, hy + 2, "k"); px(g, hx + 3, hy + 3, o.skin); if (o.mo) hl(g, hx + 1, hx + 3, hy + 4, o.mo); px(g, hx + 2, hy + 5, "M");
  } else {
    faceFront(g, hx, hy, o.skin, { mo: o.mo, up: f === 12 ? 2 : 0 });
    px(g, hx - 4, hy + 1, o.hair); px(g, hx + 3, hy + 1, o.hair);
    if (o.woman) { box(g, hx - 5, hx - 4, hy + 1, hy + 6, o.hair); box(g, hx + 3, hx + 4, hy + 1, hy + 6, o.hair); }
  }
  const cap = f === 12 ? -2 : 0;
  const capOn = () => { hl(g, hx - 2 + cap, hx + 1 + cap, hy - 2, "B"); hl(g, hx - 3 + cap, hx + 2 + cap, hy - 1, "B"); hl(g, hx - 3 + cap, hx + 2 + cap, hy, "D"); };
  capOn();
  if (side) px(g, hx + 3, hy, "D");
  if (back && v.fan) { fan(); headBack(); capOn(); }
  // arms and the instrument
  const lx = x0 - 1, rx = x1, ay = ty + 1 + sh, s = o.skin;
  const arm = (fromL, x, y) => { limb(g, fromL ? lx : rx, ay, x, y, "B"); hand(g, x, y, s); };
  const free = (l, r) => { arm(true, ...l); arm(false, ...r); };
  if (carry) { const d = f === 19 || f === 20 ? 5 : 0; free([cx + 8, ty + 3 - d], [cx + 9, ty + 5 - d]); }
  else if (f === 15) free([lx - 2, ty + 8], [cx + 10, ty + 1]);
  else if (f === 16) free([cx + 9, ty + 3], [cx + 9, ty + 6]);
  else if (f === 17) { for (const [a, m] of [[lx, -1], [rx, 1]]) { limb(g, a, ay, a + m * 4, ty + 4, "B"); limb(g, a + m * 4, ty + 4, a + m * 6, ty - 1, "B"); box(g, a + m * 6 - 1, a + m * 6 + 2, ty - 2, ty - 1, s); } }
  else if (back) {
    free([lx - 1, ty + 7], [rx, ty + 7]);
    // from behind: the strap, and the instrument showing past the sides
    if (v.inst) {
      line(g, x0 + 1, ty, x1 - 1, hip - 2, "a");
      if (kind === "banjo") { for (let i = 0; i < 2; i++) line(g, x0 - 1, ty + 4 + i, x0 - 9, ty - 3 + i, i ? "n" : "a"); box(g, x0 - 11, x0 - 9, ty - 5, ty - 3, "a"); box(g, x1 + 1, x1 + 3, ty + 5, ty + 9, "n"); }
      else if (kind === "sax") { box(g, x0 - 5, x0 - 3, ty + 4, ty + 9, "y"); hl(g, x0 - 7, x0 - 1, ty + 3, "y"); hl(g, x0 - 6, x0 - 2, ty + 2, "Y"); }
      else for (const [a, c] of [[x0 - 4, x0 - 2], [x1 + 2, x1 + 4]]) { box(g, a, c, ty + 1, ty + 9, "R"); hl(g, a, c, ty + 1, "y"); hl(g, a, c, ty + 9, "y"); }
    }
  } else if (!v.inst) {
    if (f === 0) free([lx - 5, ty + 1], [rx + 3, ty + 6]);
    else if (f === 2) free([lx - 3, ty + 6], [rx + 4, ty + 1]);
    else free([lx - 1, ty + 7], [rx, ty + 7]);
  } else {
    const ix = cx + (side ? 3 : 0), iy = ty + (f === 18 ? 2 : 0);
    if (kind === "banjo") {
      banjoOn(g, ix, iy);
      arm(true, ix - 8, iy + 7); arm(false, ix + 6, iy);
    } else if (kind === "sax") {
      arm(true, ix + 1, iy + 4); arm(false, ix + 3, iy + 7);
      saxOn(g, ix, iy, !side && f !== 18 ? hy + 4 : null);
      hand(g, ix + 2, iy + 4, s); hand(g, ix + 3, iy + 8, s);
    } else {
      // two boxed ends taller than the chest, the folds of the bellows between them, keys down one side
      const w = f % 2 && f < 4 ? 1 : f === 5 ? 1 : 0, l = ix - 6 - w, r = ix + 5 + w;
      box(g, l + 3, r - 3, iy + 2, iy + 8, "m");
      for (let x = l + 4; x < r - 2; x += 2) box(g, x, x, iy + 2, iy + 8, "k");
      for (let x = l + 4; x < r - 2; x += 2) { px(g, x, iy + 1, "k"); px(g, x, iy + 9, "k"); }
      box(g, l, l + 2, iy, iy + 10, "R"); box(g, r - 2, r, iy, iy + 10, "R");
      hl(g, l, l + 2, iy, "y"); hl(g, l, l + 2, iy + 10, "y"); hl(g, r - 2, r, iy, "y"); hl(g, r - 2, r, iy + 10, "y");
      box(g, r - 1, r, iy + 1, iy + 9, "n"); for (let y = iy + 2; y <= iy + 8; y += 2) px(g, r - 1, y, "k");
      for (let y = iy + 2; y <= iy + 8; y += 2) px(g, l + 1, y, "L");
      arm(true, l - 1, iy + 5); arm(false, r, iy + 5);
    }
  }
  // the strut weaves: head, trunk and fan tip to one side and the other over the hips
  const waist = top + hip, crown = top + 5;
  up.forEach((row, y) => {
    const off = lean ? Math.round(lean * Math.max(0, Math.min(1.3, (waist - y) / (waist - crown)))) : 0;
    row.forEach((ch, x) => { if (ch !== ".") px(full, x + off, y, ch); });
  });
  return out(full);
};
const playerSheet = (kind, v) => Array.from({ length: PLAYER_N }, (_, f) => playerFrame(kind, v, f));
// The fan alone, on the players' grid (it lines up with the one on a back): 0 upright, 1 ruffled.
const FAN_ALONE = [{}, { ruffle: true }].map((o) => { const g = grid(PW, PH); fanOn(g, o); return out(g); });

// ---- the comic: 40 × 37, centred on column 15, facing right; the umbrella in the front hand
const CW = 40, CH = 37, CC = 15;
// The tiered umbrella: a stick from (hx, hy) up, three small canopies, the top one's top at row `top`.
const tiers = (g, ux, top, hx, hy, bob = 0) => {
  line(g, hx, hy + 1, ux, top, "b");
  [["G", 3], ["E", 4], ["R", 5]].forEach(([c, r], i) => {
    const y = top + i * 5, x = ux + (bob ? [1, -1, 1][(i + bob) % 3] : 0);
    hl(g, x - r + 2, x + r - 2, y, c); hl(g, x - r, x + r, y + 1, c);
    for (let k = -r; k <= r; k += 2) px(g, x + k, y + 2, c);
    px(g, x, y, "n");
  });
};
// Frames: 0-3 the strut, 4 stand, 5 a knee very high, 6 arm pumped up, 7 pumped down, 8 the umbrella held over,
// 9 a hand out in the rain, 10 the hand drawn back, 11 a knock at the stick, 12 13 dancing, seen from the side
// v.bare: at night, without his hat and his umbrella.
const COMIC_N = 14;
const comicFrame = (v, f) => {
  const g = grid(CW, CH), walk = f < 4, dance = f >= 12, dx = walk ? [-2, 0, 2, 0][f] : dance ? (f === 12 ? -1 : 1) : 0;
  const cx = CC + dx, look = f === 9 || f === 10 ? 1 : 0;
  const shoe = (x, y) => { box(g, x, x + 4, y, y + 1, "a"); hl(g, x + 1, x + 4, y - 1, "a"); };
  const leg = (x) => { box(g, x, x + 2, 29, 34, "O"); box(g, x, x + 2, 31, 32, "E"); };
  const kneeUp = (x, s, high) => { limb(g, x, 28, x + s * 6, high ? 24 : 27, "O"); limb(g, x, 29, x + s * 6, high ? 25 : 28, "O"); box(g, x + s * 6, x + s * 6 + 2, high ? 25 : 28, high ? 30 : 32, "E"); shoe(x + s * 6 - (s < 0 ? 2 : 0), high ? 31 : 33); };
  if (f === 0 || f === 12) { kneeUp(CC + 2, 1, false); leg(CC - 5); shoe(CC - 7, 35); }
  else if (f === 2 || f === 13) { kneeUp(CC - 4, -1, false); leg(CC + 2); shoe(CC + 1, 35); }
  else if (f === 5) { kneeUp(CC + 2, 1, true); leg(CC - 5); shoe(CC - 7, 35); }
  else { leg(CC - 5); leg(CC + 2); shoe(CC - 7, 35); shoe(CC + 1, 35); }
  // a round belly in a baggy suit of patches
  for (let y = 20; y <= 29; y++) { const r = [4, 5, 6, 7, 7, 7, 7, 6, 6, 5][y - 20]; for (let x = cx - r; x < cx + r; x++) px(g, x, y, (Math.floor((x - cx + 14) / 3) + Math.floor(y / 3)) % 2 ? "E" : "O"); }
  hl(g, cx - 3, cx + 2, 20, "n");
  if (v.scarf) { box(g, cx - 4, cx + 3, 20, 21, "R"); box(g, cx + 1, cx + 2, 22, 26, "R"); }
  if (dance) faceSide(g, cx, 14, "5", "a");
  else {
    faceFront(g, cx - (look ? 2 : 0), 14 + look, "5", {});
    if (look) box(g, cx + 1, cx + 2, 14, 19, "5");
    px(g, cx - 4 - look * 2, 16 + look, "a"); px(g, cx + 3 - look, 16 + look, "a");
  }
  if (v.hat) { hl(g, cx - 2 - look * 2, cx + 1 - look * 2, 11 + look, "O"); hl(g, cx - 2 - look * 2, cx + 1 - look * 2, 12 + look, "O"); hl(g, cx - 4 - look * 2, cx + 3 - look * 2, 13 + look, "O"); hl(g, cx - 2 - look * 2, cx + 1 - look * 2, 12 + look, "R"); }
  else if (!dance) { hl(g, cx - 3, cx + 2, 13, "a"); hl(g, cx - 2, cx + 1, 12, "a"); }
  const sleeve = (x0, y0, x1, y1) => { limb(g, x0, y0, x1, y1, "E"); line(g, x0, y0, (x0 + x1) >> 1, (y0 + y1) >> 1, "O"); hand(g, x1, y1, "5"); };
  // at night both hands are free: out to the partner when dancing
  if (v.bare) {
    if (dance) { sleeve(cx + 1, 22, cx + 12, f === 12 ? 17 : 23); sleeve(cx - 3, 23, cx + 10, f === 12 ? 25 : 19); }
    else { sleeve(cx + 4, 22, cx + 8, 27); sleeve(cx - 5, 22, cx - 9, 27); }
    return out(g);
  }
  // the umbrella arm (front)
  if (v.low) {
    const ux = cx + 13;
    sleeve(cx + 3, 22, ux - 2, 23); sleeve(cx - 4, 24, ux - 3, 26);
    tiers(g, ux, 9, ux - 1, 26, walk ? f + 1 : 0);
  } else {
    const over = f === 8, ux = cx + (over ? 19 : f === 11 ? 13 : 11), top = 2;
    const hx = over ? cx + 13 : cx + 8, hy = over ? 17 : 21;
    sleeve(cx + 4, 22, hx, hy);
    tiers(g, ux, top, hx, hy, walk ? f + 1 : 0);
    hand(g, hx, hy, "5");
    // the other arm
    const l = cx - 6;
    if (f === 0 || f === 6) sleeve(l, 22, cx - 13, 16);
    else if (f === 2 || f === 7) sleeve(l, 22, cx - 12, 26);
    else if (f === 5) sleeve(l, 22, cx - 13, 20);
    else if (f === 9) { sleeve(l, 22, cx - 14, 22); hl(g, cx - 15, cx - 11, 23, "5"); }
    else if (f === 10) { sleeve(l, 22, cx - 4, 23); px(g, cx - 4, 22, "v"); px(g, cx - 3, 22, "v"); }
    else if (f === 11) { limb(g, l, 22, cx - 2, 17, "E"); sleeve(cx - 2, 18, ux - 4, 17); }
    else sleeve(l, 22, cx - 9, 24);
  }
  return out(g);
};
const comicSheet = (v) => Array.from({ length: COMIC_N }, (_, f) => comicFrame(v, f));

// ---- the grandmother: 24 × 28, centred on column 12, facing right
// Frames: 0 stand, 1 hands apart, 2 hands together, 3 4 dancing, 5 6 fanning with her hat
const granFrame = (v, f) => {
  const g = grid(24, 28), dance = f === 3 || f === 4, cx = 12 + (dance ? (f === 3 ? -1 : 1) : 0), s = "6";
  const leg = (x) => { box(g, x, x + 1, 22, 26, "c"); hl(g, x, x + 2, 27, "k"); };
  const knee = (x, m) => { limb(g, x, 22, x + m * 4, 21, "c"); box(g, x + m * 4, x + m * 4 + 1, 22, 24, "c"); hl(g, x + m * 4 - 1, x + m * 4 + 1, 25, "k"); };
  if (f === 3) { knee(13, 1); leg(9); } else if (f === 4) { knee(9, -1); leg(13); } else { leg(9); leg(13); }
  for (let y = 13; y <= 22; y++) { const r = y < 16 ? 4 : y < 20 ? 5 : 5; hl(g, cx - r, cx + r - 1, y, "P"); }
  if (dance) { faceSide(g, cx, 7, s, "H"); box(g, cx - 4, cx - 2, 3, 5, "H"); }
  else { faceFront(g, cx, 7, s, {}); hl(g, cx - 3, cx + 2, 6, "H"); hl(g, cx - 2, cx + 1, 5, "H"); box(g, cx - 4, cx - 4, 7, 11, "H"); box(g, cx + 3, cx + 3, 7, 11, "H"); box(g, cx - 2, cx + 1, 3, 4, "H"); }
  if (!v.hot) { box(g, cx - 3, cx + 2, 13, 14, "t"); box(g, cx + 1, cx + 2, 15, 18, "t"); }
  const sleeve = v.hot ? s : "P";
  const arm = (x0, x1, y1) => { limb(g, x0, 15, x1, y1, sleeve); if (v.hot) line(g, x0, 15, (x0 + x1) >> 1, (15 + y1) >> 1, "P"); hand(g, x1, y1, s); };
  const hat = (x, y) => { hl(g, x - 3, x + 4, y, "z"); hl(g, x - 3, x + 4, y + 1, "z"); box(g, x - 1, x + 2, y - 2, y - 1, "z"); hl(g, x - 1, x + 2, y - 1, "R"); };
  if (f === 1) { arm(cx - 5, cx - 9, 13); arm(cx + 4, cx + 8, 13); }
  else if (f === 2) { arm(cx - 5, cx - 2, 14); arm(cx + 4, cx, 14); }
  else if (dance) { arm(cx - 2, cx + 9, f === 3 ? 18 : 12); arm(cx + 2, cx + 10, f === 3 ? 11 : 17); }
  else if (v.hot) { arm(cx - 5, cx - 6, 20); const y = f === 6 ? 20 : 8; arm(cx + 4, cx + (f === 6 ? 6 : 8), f === 6 ? 20 : 10); if (f === 0) hat(cx + 7, 21); else hat(cx + (f === 6 ? 7 : 9), y); }
  else { arm(cx - 5, cx - 6, 20); arm(cx + 4, cx + 4, 20); }
  return out(g);
};
const granSheet = (v) => Array.from({ length: 7 }, (_, f) => granFrame(v, f));

// ---- the boy, seven: 26 × 22, centred on column 13, facing right. hat: red (his own) or the comic's small orange one.
// Frames: 0 stand, 1 a knee high, 2 a clumsy try, 3 arm pumped up, 4 down, 5 both arms stretched out, 6 7 strutting,
// 8 the hat over his eyes, 9 pushing it up
const boyFrame = (v, f) => {
  const g = grid(26, 22), lean = f === 2 || f === 10 ? -2 : f === 6 ? -1 : f === 7 ? 1 : 0, cx = 13 + lean, s = "7";
  const leg = (x) => { box(g, x, x + 1, 17, 20, "c"); hl(g, x, x + 2, 21, "k"); };
  const knee = (x, m, y) => { limb(g, x, 17, x + m * 4, y, "c"); box(g, x + m * 4, x + m * 4 + 1, y + 1, y + 3, "c"); hl(g, x + m * 4 - 1, x + m * 4 + 1, y + 4, "k"); };
  if (f === 1 || f === 6) { knee(14, 1, 15); leg(10); }
  else if (f === 7) { knee(10, -1, 15); leg(14); }
  else if (f === 2) { knee(14, 1, 17); leg(9); }
  else if (f === 10) { knee(13, 1, 15); leg(10); }
  else { leg(10); leg(14); }
  box(g, cx - 3, cx + 2, 11, 17, "N");
  faceFront(g, cx, 5, s, {});
  if (!v.hot) { box(g, cx - 3, cx + 2, 11, 11, "z"); box(g, cx + 1, cx + 2, 12, 14, "z"); }
  const sleeve = v.hot ? s : "N";
  const arm = (x0, x1, y1) => { limb(g, x0, 12, x1, y1, sleeve); if (v.hot) line(g, x0, 12, x0 + Math.sign(x1 - x0) * 2, 12 + Math.sign(y1 - 12) * 2, "N"); hand(g, x1, y1, s); };
  const l = cx - 4, r = cx + 2;
  if (f === 1 || f === 6) { arm(l, cx - 9, 8); arm(r, cx + 6, 15); }
  else if (f === 7) { arm(l, cx - 8, 15); arm(r, cx + 7, 8); }
  else if (f === 2 || f === 10) { arm(l, cx - 8, 5); arm(r, cx + 7, 6); }
  else if (f === 3) { arm(l, cx - 9, 7); arm(r, cx + 4, 15); }
  else if (f === 4) { arm(l, cx - 9, 16); arm(r, cx + 4, 15); }
  else if (f === 5) { arm(l, cx - 13, 11); arm(r, cx + 11, 11); }
  else if (f === 9) { arm(l, cx - 6, 15); limb(g, r, 12, cx + 6, 9, sleeve); limb(g, cx + 6, 9, cx + 3, 5, sleeve); hand(g, cx + 2, 4, s); }
  else { arm(l, cx - 5, 15); arm(r, cx + 3, 15); }
  const hy = f === 8 ? 3 : f === 9 ? 1 : 0;
  if (v.hat === "red" && v.hot) { hl(g, cx - 3, cx + 2, 4 + hy, "h"); hl(g, cx - 2, cx + 1, 3 + hy, "h"); px(g, cx - 4, 6 + hy, "h"); px(g, cx + 3, 6 + hy, "h"); }
  else if (v.hat === "red") { hl(g, cx - 2, cx + 1, 2 + hy, "R"); hl(g, cx - 3, cx + 2, 3 + hy, "R"); hl(g, cx - 3, cx + 2, 4 + hy, "d"); box(g, cx - 1, cx, 0 + hy, 1 + hy, "n"); }
  else { box(g, cx - 3, cx + 2, 1 + hy, 3 + hy, "O"); hl(g, cx - 3, cx + 2, 3 + hy, "R"); hl(g, cx - 5, cx + 4, 4 + hy, "O"); if (f === 9) hand(g, cx + 2, 4, s); }
  return out(g);
};
const boySheet = (v) => Array.from({ length: 11 }, (_, f) => boyFrame(v, f));

// ---- the fancy: the woman and, behind her, her great half circle of rose and gold feathers, on one grid
const FANCY_SIZES = { wide: { w: 50, h: 46, rx: 23, ry: 36 }, small: { w: 34, h: 36, rx: 15, ry: 24 } };
// Frames: 0 upright, 1 leaning left, 2 leaning right, 3 swung narrow
const plumes = (size, f) => {
  const { w, h, rx, ry } = FANCY_SIZES[size], g = grid(w, h), cx = w / 2, cy = h - 9;
  const n = size === "wide" ? 15 : 11, sway = f === 1 ? -6 : f === 2 ? 6 : 0, sq = f === 3 ? 0.7 : 1;
  for (let ring = 0; ring < 2; ring++) for (let i = 0; i < n - ring; i++) {
    const a = ((3 + ((i + ring * 0.5) * 174) / (n - 1)) * Math.PI) / 180, len = ring ? 0.62 : 1;
    for (let k = 4; k <= 60; k++) {
      const u = (k / 60) * len, t = k / 60;
      let x = cx - Math.cos(a) * u * rx * sq, y = cy - Math.sin(a) * u * ry;
      x += (sway * Math.max(0, cy - y)) / ry;
      const ch = ring ? (t > 0.75 ? "L" : "y") : t > 0.82 ? "L" : i % 2 ? "I" : "J";
      set(g, x, y, ch);
      if (t > 0.35 && t < 0.96) { set(g, x + 1, y, ch); if (t > 0.6 && t < 0.9 && !ring) set(g, x - 1, y, i % 2 ? "I" : "J"); }
    }
  }
  for (let y = 3; y < cy; y += 4) for (let x = 3 + (y % 8); x < w - 3; x += 7) if (g[y][x] !== ".") g[y][x] = "n";
  return out(g);
};
// Frames: 0 1 small steps, 2 stand, 3 side on, 4 her head bowed
const fancyWoman = (size, f) => {
  const { w, h } = FANCY_SIZES[size], g = grid(w, h), cx = Math.round(w / 2), top = h - 23 + (f === 4 ? 3 : 0), s = "4";
  const step = f === 0 ? [1, 0] : f === 1 ? [0, 1] : [0, 0];
  [-3, 1].forEach((x, i) => { box(g, cx + x, cx + x + 1, h - 6, h - 2 - step[i], s); hl(g, cx + x, cx + x + 2, h - 1 - step[i], "y"); });
  for (let y = h - 17; y <= h - 6; y++) { const r = y < h - 11 ? 4 : 4 + ((y - (h - 11)) >> 1); hl(g, cx - r, cx + r - 1, y, y === h - 11 ? "y" : (y % 2 ? "I" : "J")); }
  for (let y = h - 16; y < h - 7; y += 3) { px(g, cx - 2, y, "L"); px(g, cx + 1, y + 1, "L"); }
  if (f === 3) { box(g, cx, cx + 5, top, top + 5, s); px(g, cx + 4, top + 2, "k"); px(g, cx + 6, top + 3, s); hl(g, cx + 4, cx + 5, top + 4, "M"); box(g, cx - 2, cx + 1, top, top + 6, "a"); hl(g, cx, cx + 5, top - 1, "a"); }
  else {
    faceFront(g, cx, top, s, {});
    if (f === 4) hl(g, cx - 3, cx + 2, top, "a");
    box(g, cx - 4, cx - 4, top, top + 5, "a"); box(g, cx + 3, cx + 3, top, top + 5, "a");
  }
  hl(g, cx - 3, cx + 2, top - 1, "a"); hl(g, cx - 3, cx + 2, top - 2, "y"); px(g, cx - 2, top - 3, "L"); px(g, cx + 1, top - 3, "L");
  [-1, 1].forEach((m) => { const x = m < 0 ? cx - 6 : cx + 5; limb(g, m < 0 ? cx - 4 : cx + 2, h - 16, x, h - 11, s); });
  return out(g);
};

// ---- the clubhouse: a narrow brick row house (its right 40 columns), the awning over its door and the road beside it
const HW = 96, HH = 53, HX = 54; // the house's left column
const HOUSE_DOOR_X = HX + 20;
const houseFrame = (open, awn, lit) => {
  const g = grid(HW, HH);
  box(g, HX + 1, HW - 3, 2, 50, "K");
  for (let y = 5; y < 50; y += 4) { hl(g, HX + 1, HW - 3, y, "j"); for (let x = HX + 3 + ((y >> 2) % 2) * 3; x < HW - 3; x += 7) box(g, x, x, y - 3, y - 1, "j"); }
  box(g, HX, HW - 2, 0, 2, "T"); hl(g, HX + 1, HW - 3, 3, "c");
  // the upper window
  box(g, HX + 13, HX + 26, 4, 13, "T"); box(g, HX + 14, HX + 25, 5, 12, lit ? "V" : "c"); box(g, HX + 19, HX + 20, 5, 12, "T");
  // the lamp over the door
  box(g, HOUSE_DOOR_X - 2, HOUSE_DOOR_X + 1, 16, 19, lit ? "E" : "m"); hl(g, HOUSE_DOOR_X - 3, HOUSE_DOOR_X + 2, 15, "k"); if (lit) box(g, HOUSE_DOOR_X - 1, HOUSE_DOOR_X, 17, 18, "n");
  // the door, its lintel heavy and pale
  box(g, HOUSE_DOOR_X - 12, HOUSE_DOOR_X + 11, 20, 22, "T");
  box(g, HOUSE_DOOR_X - 11, HOUSE_DOOR_X - 10, 23, 50, "T"); box(g, HOUSE_DOOR_X + 9, HOUSE_DOOR_X + 10, 23, 50, "T");
  box(g, HOUSE_DOOR_X - 9, HOUSE_DOOR_X + 8, 23, 50, open ? "x" : "U");
  if (!open) { box(g, HOUSE_DOOR_X - 1, HOUSE_DOOR_X - 1, 24, 49, "a"); for (const x of [-7, 2]) for (const y of [27, 39]) box(g, HOUSE_DOOR_X + x, HOUSE_DOOR_X + x + 4, y, y + 8, "a"); px(g, HOUSE_DOOR_X - 3, 39, "y"); }
  else box(g, HOUSE_DOOR_X - 9, HOUSE_DOOR_X - 7, 23, 50, "U");
  box(g, HX - 12, HW - 2, 51, 52, "T"); hl(g, HX - 12, HW - 2, 52, "m"); // the step, wide enough for the band
  if (awn >= 0) {
    box(g, 0, 1, 17, 52, "b"); // a post under the awning's far corner
    for (let y = 9; y <= 14; y++) for (let x = Math.max(0, 8 - (y - 9) * 2); x < HW; x++) px(g, x, y, Math.floor(x / 5) % 2 ? "n" : "R");
    for (let x = 0; x < HW; x++) { const c = Math.floor(x / 5) % 2 ? "n" : "R", flap = awn ? Math.round(Math.sin(x / 3) * 2 + 2) : 0; box(g, x, x, 15, 15 + (x % 5 === 2 ? 2 : 1) + flap, c); }
  }
  return out(g);
};
// Frames: door (0 shut, 1 open) + 2 × the awning (0 none, 1 still, 2 flapping).
const houseSheet = (lit) => [-1, 0, 1].flatMap((awn) => [false, true].map((open) => houseFrame(open, awn, lit)));
const rackFrame = () => { const g = grid(56, 14); hl(g, 0, 55, 0, "l"); hl(g, 0, 55, 1, "b"); for (const x of [1, 27, 53]) box(g, x, x + 1, 2, 13, "b"); return out(g); };
// The feather that will not lie down, hinged at its right end: 0 standing out, 1 half pressed, 2 lying down.
const looseFrame = (k) => {
  const g = grid(17, 22), [ex, ey] = [[1, 4], [2, 13], [9, 20]][k], n = 34;
  const len = Math.hypot(ex - 15, ey - 11), nx = -(ey - 11) / len, ny = (ex - 15) / len;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = 15 + (ex - 15) * t, y = 11 + (ey - 11) * t - Math.sin(t * Math.PI) * 2;
    const r = t < 0.2 ? 0 : 3 * Math.sin(Math.PI * ((t - 0.2) / 0.85)) + 0.3; // a broad vane on a bare quill, pointed at the tip
    for (let p = -r; p <= r; p += 0.6) set(g, x + nx * p, y + ny * p, i % 8 === 7 && Math.abs(p) > 1 ? "q" : t > 0.85 ? "F" : "W");
    set(g, x, y, "q");
  }
  return out(g);
};

// snow lying on whatever is uppermost, a strip on the outlined grid: white with a blue-grey underside
const snowOn = (frames, rows, tall = 0) => frames.map((fr0, f) => {
  const w = fr0[0].length, g = grid(w + 2, fr0.length + 2);
  const tops = Array.from({ length: w }, (_, x) => fr0.findIndex((r) => r[x] !== "."));
  tops.forEach((y, x) => { if (y >= 0 && y < rows) { px(g, x + 1, y, "n"); px(g, x + 1, y + 1, "n"); px(g, x + 1, y + 2, "i"); } });
  if (frames.length > 2 && f !== 8) { // on the cap too, in front of the fan
    const y = PH - 25 - tall + (f === 10 ? 6 : f === 18 ? 1 : 0), x = PC + (f < 4 ? [-5, 0, 5, 0][f] : 0);
    hl(g, x - 1, x + 2, y - 2, "c"); hl(g, x - 2, x + 3, y - 1, "n"); px(g, x - 3, y - 1, "c"); px(g, x + 4, y - 1, "c"); hl(g, x - 2, x + 3, y, "n"); hl(g, x - 2, x + 3, y + 1, "i");
  }
  return out(g);
});
// A heap of snow with a blue-grey edge, w wide at its foot, its top on row y, middle between columns cx - 1 and cx.
const heapOn = (g, cx, y, w) => {
  const h = w >> 1;
  hl(g, cx - h + 2, cx + h - 3, y, "c");
  hl(g, cx - h + 1, cx + h - 2, y + 1, "n"); px(g, cx - h, y + 1, "c"); px(g, cx + h - 1, y + 1, "c");
  hl(g, cx - h, cx + h - 1, y + 2, "n"); px(g, cx - h - 1, y + 2, "c"); px(g, cx + h, y + 2, "c");
};
// Per frame an overlay with the heaps alone, on the outlined grid; at(f) → [cx, top row, width] each.
const heapsOn = (frames, at) => frames.map((fr0, f) => {
  const g = grid(fr0[0].length + 2, fr0.length + 2);
  for (const [cx, y, w] of at(f)) heapOn(g, cx + 1, y, w);
  return out(g);
});
// on the comic's hat (or hair) and, unless knocked off, on the top canopy
const comicHeaps = (v, knocked) => (f) => {
  const dx = f < 4 ? [-2, 0, 2, 0][f] : 0, cx = CC + dx, look = f === 9 || f === 10 ? 1 : 0;
  const list = [[cx - 2 * look + (v.bare && f >= 12 ? -1 : 0), (v.bare ? 11 : 9) + look, 8]];
  if (!v.bare && !knocked) {
    const ux = cx + (v.low ? 13 : f === 8 ? 19 : f === 11 ? 13 : 11) + (f < 4 ? [1, -1, 1][(f + 1) % 3] : 0);
    list.push([ux + 1, v.low ? 7 : 0, 8]);
  }
  return list;
};
const granHeaps = (f) => [[12 + (f === 3 ? -2 : f === 4 ? 0 : 0), 1, 6]];
const boyHeaps = (f) => [[13 + (f === 2 || f === 10 ? -2 : f === 6 ? -1 : f === 7 ? 1 : 0), f === 8 ? 3 : f === 9 ? 1 : 0, 6]];

const art = (frames, o) => ({ frames, pal: MM_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const KINDS = ["banjo", "sax", "acc"];
const playerName = (k, fan, inst, dress = "") => `${k}${fan ? "Fan" : ""}${inst ? "Play" : ""}${dress}`;
const COMICS = { comic: { hat: true }, comicBare: { bare: true }, comicLow: { hat: true, low: true } };
const comicsIn = (dress, more) => Object.fromEntries(Object.entries(COMICS).map(([n, v]) => [n + dress, art(comicSheet({ ...v, ...more }))]));
const playersIn = (dress, more) => Object.fromEntries(KINDS.flatMap((k) => [true, false].flatMap((fan) => [true, false].map((inst) => [playerName(k, fan, inst, dress), art(playerSheet(k, { fan, inst, ...more }))]))));
const BASE_ART = {
  ...playersIn("", {}),
  ...comicsIn("", {}),
  gran: art(granSheet({})), granHot: art(granSheet({ hot: true })),
  boy: art(boySheet({ hat: "red" })), boyOrange: art(boySheet({ hat: "orange" })), boyHot: art(boySheet({ hat: "red", hot: true })), boyOrangeHot: art(boySheet({ hat: "orange", hot: true })),
  fan: art(FAN_ALONE),
  fancy: art([0, 1, 2, 3, 4].map((f) => fancyWoman("wide", f))), plumes: art([0, 1, 2, 3].map((f) => plumes("wide", f))),
  fancySmall: art([0, 1, 2, 3, 4].map((f) => fancyWoman("small", f))), plumesSmall: art([0, 1, 2, 3].map((f) => plumes("small", f))),
  house: art(houseSheet(false), { ring: false }), houseLit: art(houseSheet(true), { ring: false }),
  rack: art([rackFrame()]), loose: art([0, 1, 2].map(looseFrame)),
  note: art([["..yyyyyyy", "..yyyyyyy", "..y.....y", "..y.....y", "..y.....y", "yyy...yyy", "yyy...yyy"]]), // two quavers joined by a beam
  puff: over([[".iii.", "innni", ".iii."]]),
  heap: over([(() => { const g = grid(10, 3); heapOn(g, 5, 0, 8); return out(g); })()]),
  drop: art([[".v", "vv", "vv"]]), splash: art([["v.....v", ".v...v."]]),
};
const COLD_ART = { ...playersIn("Scarf", { scarf: true }), ...comicsIn("Scarf", { scarf: true }) };
const HOT_ART = playersIn("Open", { open: true });
const snowSheets = () => {
  const made = {};
  for (const [n, a] of Object.entries(BASE_ART)) {
    const hats = COMICS[n] ? comicHeaps(COMICS[n]) : /^gran/.test(n) ? granHeaps : /^boy/.test(n) ? boyHeaps : null;
    if (hats) made[n + "Snow"] = over(heapsOn(a.frames, hats));
    else if (/^(banjo|sax|acc|fan$|plumes)/.test(n)) made[n + "Snow"] = over(snowOn(a.frames, /plumes/.test(n) ? 40 : 30, /^sax/.test(n) ? TALL : 0));
  }
  made.comicKnockedSnow = over(heapsOn(BASE_ART.comic.frames, comicHeaps(COMICS.comic, true)));
  return made;
};
const SNOW_ART = snowSheets();
const ART = { ...BASE_ART, ...COLD_ART, ...HOT_ART, ...SNOW_ART };
const baseSprites = lazyArt(BASE_ART), coldSprites = lazyArt(COLD_ART), hotSprites = lazyArt(HOT_ART), snowSprites = lazyArt(SNOW_ART);

// ---- the story's choices (pure; the unit tests check it)
const TURNS = [["ready"], ["fans"], ["band"], ["comic", "fancy", "band"], ["band", "comic"], ["party"]]; // by cell(ctx)
// n: how many sequences this part of the day has had; D: the date's marks.
function planOf(ctx, n = 0, marks = {}) {
  const fam = ctx.family, storm = fam === "storm" || fam === "exceptional", rain = storm || fam === "rain";
  const wind = !rain && windOf(ctx) >= 2, turns = TURNS[cell(ctx)];
  let scene = turns[n % turns.length];
  if (rain && ["fans", "band", "comic", "fancy"].includes(scene)) scene = "wait";
  if (wind && (scene === "fancy" || scene === "fans")) scene = "band";
  const t = ctx.temperature;
  return {
    scene, cell: cell(ctx), rain, storm, wind,
    snow: fam === "snow", fog: fam === "fog",
    cold: ctx.band === "freezing", hot: Number.isFinite(t) ? t >= 25 : ctx.band === "hot",
    lit: cell(ctx) !== 2 && cell(ctx) !== 3 || rain || fam === "fog",
    clumsy: !marks.comic && !marks.stepped,
  };
}
// The scenes of this part of the day, in the order they take turns (the about file's test reads it).
const sceneOf = (ctx) => [...new Set((TURNS[cell(ctx)]).map((_, n) => planOf(ctx, n).scene))];
// The stage on a card w px wide (pure), in px from its left: null under 200.
function stageOn(w) {
  if (w < 200) return null;
  const narrow = w < 260, house = w - 2 * HW, door = house + 2 * HOUSE_DOOR_X + 2;
  const gran = narrow ? null : 16, boy = narrow ? 20 : 64, out0 = boy + (narrow ? 56 : 60), inX = w - 30;
  const n = narrow ? 2 : 3, gap = Math.min(80, Math.floor((inX - out0 - 8) / (n - 1))), mid = Math.round((out0 + inX) / 2) + 2;
  return {
    narrow, w, house, door, gran, boy, out: out0, in: inX, n,
    stops: Array.from({ length: n }, (_, i) => Math.round(mid + (i - (n - 1) / 2) * Math.min(gap, narrow ? 62 : 80))),
    rack: narrow ? [w - 114] : [w - 180, w - 146, w - 112],
  };
}
const speedFor = (len, secs, min) => Math.max(min, len / secs); // a long road is walked faster

// ---- the clubhouse on its card
const HOUSE_ID = "mm-house";
function drawHouse(b) {
  const S = baseSprites(), c = b.card, d = b.data, h = d.state;
  if (d.el !== c.el) return;
  if (!h) { b.el.innerHTML = ""; return; }
  const at = stageOn(c.width), x = Math.round(c.left), sp = h.lit ? S.houseLit : S.house, top = b.h - sp.h;
  const hx = x + at.house - b.x, doorX = hx + 2 * HOUSE_DOOR_X + 2;
  let html = "";
  if (h.lit) html += steadyGlowHtml(46, doorX, top + 42, { opacity: 0.9 });
  html += frameHtml(sp, h.door + 2 * (h.awn + 1), hx, top, { attrs: `data-house data-door="${h.door}" data-awn="${h.awn}" data-lit="${h.lit ? 1 : 0}"` });
  if (h.stand) {
    const xs = h.rack.map((i) => x + at.rack[i] - b.x), lo = Math.min(...at.rack), hi = Math.max(...at.rack);
    html += imgHtml(S.rack, x + (lo + hi) / 2 - b.x - (at.narrow ? 30 : S.rack.w / 2), b.h - S.rack.h, { attrs: "data-rack", style: at.narrow ? "clip-path:inset(0 56px 0 0)" : "" });
    h.rack.forEach((i, k) => {
      html += frameHtml(S.fan, 0, xs[k] - S.fan.w / 2, b.h - S.fan.h, { attrs: `data-rackfan="${i}"` });
      if (h.snow) html += frameHtml(snowSprites().fanSnow, 0, xs[k] - S.fan.w / 2, b.h - S.fan.h);
    });
    if (h.loose != null) { const i0 = x + at.rack[h.rack[0]] - b.x; html += frameHtml(S.loose, h.loose, i0 - 18 - 38, b.h - 34 - 22, { attrs: `data-loose="${h.loose}"` }); }
  }
  b.el.innerHTML = html;
}
// The show's card: one with room for the clubhouse, kept from sequence to sequence.
function cardFor(run) {
  const st = run.mm || (run.mm = { els: new Set() });
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 200 && c.room >= 108), spot = { w: 130, up: 104 };
  let pool = blankFirst(upperCards(cards, 260, 0.92), spot);
  if (!pool.length) pool = blankFirst(upperCards(cards, 200, 0.92), spot);
  const list = keepChoice(pool, st.els, 1, (c) => pool.some((k) => k.el === c.el), spot);
  return list[0] || null;
}
// Show the clubhouse in state h (null: none), cross-fading.
function houseShow(run, card, h) {
  const st = run.mm;
  if (st.d && (st.d.dead || st.d.data.el !== card.el)) { if (!st.d.dead) st.d.data.state = null, DECOR.redraw(st.d); st.d = null; }
  if (!st.d) {
    if (!h) return null;
    st.d = run.decorate({
      id: HOUSE_ID, zone: "top", h: 108, inset: 0, sink: 2,
      data: { el: card.el, state: h },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: drawHouse, grow: (b) => fadeIn(b, 400), leave: fadeOut,
    });
  } else fadeFrame(run, st.d, h, 500, "state");
  return st.d;
}
const houseSet = (X, o) => { if (!X.d || X.d.dead) return; Object.assign(X.d.data.state, o); DECOR.redraw(X.d); };

// ---- the figures
const sheet = (P, name) => {
  if (P.cold && COLD_ART[name + "Scarf"]) return coldSprites()[name + "Scarf"];
  if (P.hot && HOT_ART[name + "Open"]) return hotSprites()[name + "Open"];
  return baseSprites()[name];
};
// where the mouth is, from the middle towards the way it faces and from the top
const MOUTHS = { player: [0, 46], sax: [0, 38], comic: [-8, 40], gran: [0, 24], boy: [0, 22] };
function breathing(X, el, m, bell) {
  let next = 0, k = 0;
  follow(X.run, el, (pos) => {
    const now = performance.now();
    if (now < next || !shown(el)) return;
    next = now + 1100 + Math.random() * 500;
    rise(X.run, X.run.stage, X.S.puff, pos.x + pos.d * (m[0] + 15), pos.top + m[1] + 3, { up: 3, dx: pos.d * 10, ms: 1000, cls: "mm-breath" });
    if (bell && k++ % 2) rise(X.run, X.run.stage, X.S.puff, pos.x + pos.d * 27, pos.top + (m === MOUTHS.sax ? 50 : 58), { up: 12, dx: pos.d * 8, ms: 1000, delay: 300, cls: "mm-bellpuff" });
  }, 150);
}
// An actor: name its sheet, role the self-test's name. o: who, wear (the sheet's name for its snow), mouth, bell.
function figure(X, name, role, o = {}) {
  const { C, P, run } = X, sp = sheet(P, name);
  const a = C.actor(sp, role, { speed: o.speed || X.speed, cycle: o.cycle || 640, dress: (el) => {
    LOOKS.dress(run, el, X.look, { umbrella: null, sweat: false });
    if (P.snow && SNOW_ART[name + "Snow"]) run.wear(el, snowSprites()[name + "Snow"], null, null, "snow");
  } });
  a.el.dataset.who = o.who || role;
  a.el.dataset.sheet = name;
  a.name = name;
  if (P.cold && o.mouth) breathing(X, a.el, o.mouth, o.bell);
  if (P.wind && !o.still) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = "rotate(9deg)"; a.lean = true; }
  return a;
}
// which way it leans against the wind: forward
const face = (a, f, d) => { if (a.lean) a.el.sq.style.transform = `rotate(${d * 9}deg)`; a.el.dataset.f = f; return d; };
const pose = (X, a, f, d = a.d) => { face(a, f, d); X.C.pose(a, f, d); };
const PLAYER = { name: "player" }; // written out for the self-test's conformance check
const player = (X, kind, fan, inst, o) => figure(X, playerName(kind, fan, inst), PLAYER.name, { who: kind, mouth: kind === "sax" ? MOUTHS.sax : MOUTHS.player, bell: kind === "sax" && inst, ...o });
const fade = (X, a, from, to, ms = 450) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
const standIn = (X, a, x, f, d, y = X.y, ms = 450) => { X.C.place(a, x, y, d); pose(X, a, f, d); a.el.style.opacity = "0"; return fade(X, a, 0, 1, ms); };
const walk = (X, a, x1, speed) => { a.el.dataset.f = -1; if (a.lean) a.el.sq.style.transform = `rotate(${(Math.sign(x1 - a.x) || a.d) * 9}deg)`; return X.C.walk(a, X.L, x1, speed); };
const beat = (X, n) => { X.run.stage.dataset.beat = n; };
// notes rise while go() says so
async function notes(X, list, ms) {
  const t0 = performance.now();
  for (let k = 0; performance.now() - t0 < ms; k++) {
    const a = list[k % list.length], p = actorAt(a.el);
    if (p && shown(a.el)) rise(X.run, X.run.stage, X.S.note, p.x + p.d * 16, p.top + 30, { up: 24, ms: 1500, cls: "mm-note" });
    if (!(await X.C.wait(420))) return false;
  }
  return true;
}
// Out of the fog the feathers come first: a mask that slides down off the figure.
function feathersFirst(X, a) {
  const st = a.el.sq.style;
  Object.assign(st, { maskImage: "linear-gradient(#000 120px, transparent 128px)", maskSize: "100% 260px", maskRepeat: "no-repeat", maskPosition: "0px -88px" });
  X.run.later(1800, () => X.run.fx(a.el.sq, [{ maskPosition: "0px -88px" }, { maskPosition: "0px -28px" }], { duration: 2200, fill: "forwards" }).finished.then(() => { st.maskImage = ""; }, () => {}));
}
// In at the far end: it fades in standing on the card's end, then struts to x.
async function comeIn(X, a, x, speed) {
  if (X.P.fog) feathersFirst(X, a);
  if (!(await standIn(X, a, X.in, 4, -1, X.y, X.P.fog ? 1200 : 450))) return false;
  return walk(X, a, x, speed);
}
// On to the near end; there it stands and fades out.
async function goOut(X, a, x, speed) {
  if (!(await walk(X, a, x, speed))) return false;
  pose(X, a, 4);
  return fade(X, a, 1, 0, 600);
}
function onlookers(X) {
  const { P, at } = X, hot = P.hot, kids = {};
  if (at.gran != null) kids.gran = figure(X, hot ? "granHot" : "gran", "onlooker", { who: "gran", mouth: MOUTHS.gran, still: true });
  kids.boy = figure(X, hot ? "boyHot" : "boy", "onlooker", { who: "boy", mouth: MOUTHS.boy, still: true });
  if (kids.gran) standIn(X, kids.gran, X.x(at.gran), 0, 1);
  standIn(X, kids.boy, X.x(at.boy), 0, 1);
  if (hot && kids.gran) kids.fanning = safe(() => fanBoy(X, kids));
  return kids;
}
async function fanBoy(X, kids) {
  for (let i = 0; kids.gran.el.isConnected; i++) {
    if (!kids.busy) pose(X, kids.gran, i % 2 ? 6 : 5, 1);
    await $(X.C.wait(380));
  }
}
const clap = async (X, gran, n) => { for (let i = 0; i < n; i++) { pose(X, gran, 1, 1); await $(X.C.wait(260)); pose(X, gran, 2, 1); await $(X.C.wait(260)); } pose(X, gran, 0, 1); };
// the boy's try at the step: clumsy in the date's first
async function tries(X, boy, n) {
  const f = X.P.clumsy ? [10, 0, 2, 0] : [6, 7, 6, 7];
  for (let i = 0; i < n * 2; i++) { pose(X, boy, f[i % 4], 1); await $(X.C.wait(420)); }
  pose(X, boy, 0, 1);
}

// ---- the scenes
async function band(X) {
  const { C, at, P } = X;
  const kids = X.legs ? onlookers(X) : null;
  const kinds = at.n === 2 ? ["banjo", "sax"] : KINDS;
  const speed = speedFor(X.in - X.out, 9, 40);
  const M = kinds.map((k) => player(X, k, !P.wind, true, { speed }));
  M.forEach((a) => { a.el.style.opacity = "0"; });
  beat(X, 1);
  let playing = true;
  const tune = safe(async () => { await $(C.wait(1200)); while (playing) await $(notes(X, M, 1000)); });
  // one behind another, the first going furthest
  const gap = Math.abs((at.stops[1] - at.stops[0]) / speed) * 1000;
  const came = await Promise.all(M.map((a, i) => C.wait(i * gap).then((go) => go && comeIn(X, a, X.x(at.stops[i]), speed))));
  if (came.some((ok) => !ok)) throw STOP;
  beat(X, 2);
  for (let i = 0; i < 9; i++) { M.forEach((a) => pose(X, a, i % 2 ? 6 : 5, 1)); await $(C.wait(650)); }
  M.forEach((a) => pose(X, a, 4, 1));
  beat(X, 3);
  for (const a of M) {
    for (const [f, d] of [[7, 1], [8, 1], [7, -1], [4, 1]]) { pose(X, a, f, d); await $(C.wait(330)); }
  }
  await $(C.wait(300));
  const gone = M.map((a) => goOut(X, a, X.x(at.out), speed));
  await gone[M.length - 2];
  beat(X, 4);
  const boy = kids && kids.boy;
  if (boy) {
    const clapping = kids.gran && safe(async () => { kids.busy = true; await $(C.wait(400)); if (!P.hot) await clap(X, kids.gran, 6); kids.busy = false; });
    await Promise.all([tries(X, boy, 4), clapping]);
  }
  if ((await Promise.all(gone)).some((ok) => !ok)) throw STOP;
  playing = false;
  await tune;
  await $(C.wait(boy ? 800 : 200));
  if (kids) await Promise.all(Object.values(kids).filter((a) => a && a.el).map((a) => fade(X, a, 1, 0)));
  if (kids) X.D.st = { ...X.D.st, stepped: true };
  return true;
}

async function comic(X) {
  const { C, S, P, at, run } = X;
  const kids = X.legs ? onlookers(X) : null;
  const speed = speedFor(X.in - X.out, 8, 36);
  const c = figure(X, P.wind ? "comicLow" : "comic", "comic", { speed, mouth: MOUTHS.comic });
  c.el.style.opacity = "0";
  await $(C.wait(600));
  beat(X, 1);
  const stop = X.legs ? X.x(at.boy) + 58 : Math.round(innerWidth / 2);
  await $(comeIn(X, c, stop, speed));
  const rest = 4;
  pose(X, c, rest, -1);
  if (P.snow && !P.wind) {
    await $(C.wait(600));
    pose(X, c, 11, -1);
    // the heap leaves the top canopy and falls: the same picture, swapped at once
    const worn = c.el.querySelector('img[data-look="snow"]'), top = actorAt(c.el);
    if (worn && top) {
      const bare = snowSprites().comicKnockedSnow;
      worn.src = bare.url;
      if (worn.sfWorn) worn.sfWorn.sp = worn.sfWorn.whole = bare;
      heapFalls(X, top.x - 18, top.top + 8);
    }
    await $(C.wait(1000));
    pose(X, c, rest, -1);
  }
  if (kids) {
    const boy = kids.boy;
    beat(X, 2);
    for (let i = 0; i < 2; i++) {
      pose(X, c, 5, -1); await $(C.wait(900));
      pose(X, boy, P.clumsy ? 10 : 1, 1); await $(C.wait(1100));
      pose(X, c, rest, -1); pose(X, boy, 0, 1); await $(C.wait(350));
    }
    for (let i = 0; i < 3; i++) {
      pose(X, c, P.wind ? 5 : 6, -1); await $(C.wait(320));
      pose(X, boy, 3, 1); await $(C.wait(320));
      pose(X, c, P.wind ? 4 : 7, -1); await $(C.wait(320));
      pose(X, boy, 4, 1); await $(C.wait(320));
    }
    pose(X, boy, 0, 1);
    beat(X, 3);
    if (!P.wind) {
      await $(walk(X, c, X.x(at.boy) + 38, 30));
      pose(X, c, 8, -1);
      await $(C.wait(2200));
      pose(X, c, 4, -1);
      await $(walk(X, c, stop, 30));
    } else await $(C.wait(900));
    const off = goOut(X, c, X.in, speed);
    await $(C.wait(700));
    // three steps after him and back again
    const from = boy.x;
    for (const [to, d] of [[from + 42, 1], [from, -1]]) {
      const n = Math.abs(to - boy.x);
      pose(X, boy, P.clumsy ? 2 : 6, d);
      const step = C.move(boy.el, [C.at(boy, boy.x, boy.y), C.at(boy, to, boy.y)], n * 40);
      for (let i = 0; i < 3; i++) { pose(X, boy, P.clumsy ? (i % 2 ? 0 : 2) : 6 + (i % 2), d); await $(C.wait(n * 13)); }
      await $(step);
      boy.x = to;
      pose(X, boy, 0, d);
      await $(C.wait(300));
    }
    pose(X, boy, 0, 1);
    await $(off);
    await $(C.wait(600));
    await Promise.all(Object.values(kids).filter((a) => a && a.el).map((a) => fade(X, a, 1, 0)));
    X.D.st = { ...X.D.st, comic: true };
  } else {
    for (let i = 0; i < 4; i++) { pose(X, c, i % 2 ? 7 : 6, -1); await $(C.wait(400)); }
    await $(goOut(X, c, X.out, speed));
  }
  return true;
}

async function fancy(X) {
  const { C, P, at, run } = X;
  const small = at.narrow || !X.legs, kids = X.legs ? onlookers(X) : null;
  const size = small ? "Small" : "";
  const speed = speedFor(X.in - X.out, 11, 24);
  const half = small ? 34 : 52;
  const tail = figure(X, "plumes" + size, "plumes", { speed, still: true });
  const w = figure(X, "fancy" + size, "fancy", { speed, cycle: 420, still: true });
  w.n = 2; tail.still = 0;
  const xin = X.legs ? X.x(at.w) - half : innerWidth - half;
  const stop = X.legs ? Math.max(X.x(at.boy) + 34 + half, Math.round((X.x(at.boy) + 34 + xin) / 2) + 10) : Math.round(innerWidth / 2);
  const both = (x, f, d) => { C.place(tail, x, X.y, d); C.place(w, x, X.y, d); pose(X, tail, f === 4 ? 0 : f, d); pose(X, w, 2, d); };
  beat(X, 1);
  both(xin, 0, 1);
  tail.el.style.opacity = w.el.style.opacity = "0";
  if (!(await Promise.all([fade(X, tail, 0, 1, 700), fade(X, w, 0, 1, 700)])).every(Boolean)) throw STOP;
  const go = async (x) => { pose(X, tail, 0, 1); const ok = await Promise.all([C.walk(w, X.L, x), C.walk(tail, null, x)]); pose(X, w, 2, 1); pose(X, tail, 0, 1); return ok.every(Boolean); };
  await $(go(stop));
  beat(X, 2);
  // one side and the other; the feathers come after her
  for (const [d, lean] of [[-1, 1], [1, 2], [-1, 1]]) {
    pose(X, w, 3, d);
    await $(C.wait(550));
    pose(X, tail, 3, 1);
    await $(C.wait(250));
    pose(X, tail, lean, 1);
    await $(C.wait(800));
  }
  pose(X, w, 2, 1);
  await $(C.wait(500));
  pose(X, tail, 0, 1);
  if (kids) {
    beat(X, 3);
    pose(X, kids.boy, 5, 1);
    await $(C.wait(3200));
    pose(X, kids.boy, 0, 1);
    pose(X, w, 4, 1);
    await $(C.wait(1500));
    pose(X, w, 2, 1);
    await $(C.wait(300));
  }
  const xo = X.legs ? X.x(at.boy) + 16 + half : half;
  const ms = (Math.abs(stop - xo) / speed) * 1000;
  run.later(Math.max(0, ms - 800), () => [tail, w].forEach((a) => run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: "forwards" })));
  await $(go(xo));
  tail.el.style.opacity = w.el.style.opacity = "0";
  await $(C.wait(600));
  if (kids) await Promise.all(Object.values(kids).filter((a) => a && a.el).map((a) => fade(X, a, 1, 0)));
  return true;
}

// The clubhouse at night: one feather will not lie down.
async function ready(X) {
  const { C, at } = X;
  const fx = X.x(at.rack[0]);
  const a = player(X, "acc", false, false, { still: true });
  await $(standIn(X, a, fx - 56, 4, 1, X.y, 800));
  beat(X, 1);
  const loose = (k) => houseSet(X, { loose: k });
  await $(C.wait(1400));
  pose(X, a, 15, 1); await $(C.wait(900));
  loose(1); await $(C.wait(500));
  pose(X, a, 16, 1); loose(2); await $(C.wait(700));
  beat(X, 2);
  pose(X, a, 4, 1); loose(0); await $(C.wait(1500));
  beat(X, 3);
  pose(X, a, 15, 1); await $(C.wait(500));
  loose(1); await $(C.wait(300));
  pose(X, a, 16, 1); loose(2); await $(C.wait(2600));
  beat(X, 4);
  pose(X, a, 4, 1); loose(1); await $(C.wait(120)); loose(0); await $(C.wait(1300));
  beat(X, 5);
  pose(X, a, 17, 1); await $(C.wait(1800));
  pose(X, a, 4, 1); await $(C.wait(600));
  await $(fade(X, a, 1, 0, 800));
  await $(C.wait(600));
  return true;
}

// Dawn: the fans go on, and the saxophonist fetches his horn.
async function fans(X) {
  const { C, S, at, run } = X;
  const fx = X.x(at.rack[0]), y = X.y;
  const her = player(X, "banjo", false, false, { still: true });
  const him = player(X, "sax", true, false, { still: true, speed: 40 });
  const hold = 18; // how far before him his hands are
  const herX = fx - (at.narrow ? 48 : 84);
  await $(Promise.all([standIn(X, her, herX, 4, 1), standIn(X, him, fx + hold, 4, -1)]).then((r) => r.every(Boolean)));
  beat(X, 1);
  await $(C.wait(900));
  // he takes her fan from the rack (the same picture, off the rail into his hands)
  pose(X, him, 13, -1);
  const fn = figure(X, "fan", "fan", { still: true });
  C.place(fn, fx, y, 1);
  her.el.parentNode.insertBefore(fn.el, her.el);
  // and he reaches round from behind her: his arms never cross her face
  her.el.parentNode.insertBefore(him.el, her.el);
  houseSet(X, { rack: X.d.data.state.rack.slice(1), loose: null });
  await $(C.wait(700));
  const lift = async (y0, y1, f) => {
    const moved = C.move(fn.el, [C.at(fn, fn.x, y0), C.at(fn, fn.x, y1)], 600);
    await $(C.wait(300));
    pose(X, him, f, -1);
    const ok = await moved;
    fn.y = y1;
    return ok;
  };
  fn.x = fx;
  await $(lift(y, y - 10, 19));
  // he walks over to her, the fan out before him
  const carry = async (x, ms) => {
    let going = true;
    const steps = safe(async () => { for (let i = 0; going; i++) { pose(X, him, i % 2 ? 19 : 20, -1); await $(C.wait(240)); } });
    const ok = await Promise.all([
      C.move(fn.el, [C.at(fn, fn.x, fn.y), C.at(fn, x, fn.y)], ms),
      C.move(him.el, [C.at(him, him.x, him.y), C.at(him, x + hold, y)], ms),
    ]);
    going = false;
    await steps;
    fn.x = x; him.x = x + hold;
    pose(X, him, 19, -1);
    return ok.every(Boolean);
  };
  await $(carry(herX, Math.max(1200, (fx - herX) * 24)));
  await $(C.wait(300));
  await $(lift(y - 10, y, 13));
  C.swap(her, sheet(X.P, "banjoFan"));
  her.el.dataset.sheet = "banjoFan";
  if (X.P.snow) {
    const bare = her.el.querySelector('[data-look="snow"]');
    C.wear(her, snowSprites().banjoFanSnow, "snow");
    if (bare) bare.remove();
    her.strips = her.el.querySelectorAll("img.st");
  }
  pose(X, her, 9, 1);
  await $(C.wait(300));
  fn.el.remove();
  // he steps back; she shakes herself and the feathers settle
  await $(walk(X, him, herX + 62, 40));
  pose(X, him, 4, -1);
  for (const f of [9, 5, 6, 5, 6, 9]) { pose(X, her, f, 1); run.fx(her.el.sq, [{ transform: "rotate(-7deg)" }, { transform: "rotate(7deg)" }, { transform: "rotate(0deg)" }], { duration: 300 }); await $(C.wait(300)); }
  pose(X, her, 4, 1);
  await $(C.wait(900));
  // in for his horn: the feathers bump on the lintel
  const door = X.x(at.door), sill = y - 3;
  await $(walk(X, him, door - 30, speedFor(door - 30 - him.x, 4, 36)));
  beat(X, 2);
  houseSet(X, { door: 1 });
  pose(X, him, 4, 1);
  await $(C.wait(400));
  await $(walk(X, him, door - 4, 30));
  pose(X, him, 14, 1);
  run.fx(him.el.sq, [{ transform: "translateX(0px)" }, { transform: "translateX(-6px)" }, { transform: "translateX(2px)" }, { transform: "translateX(0px)" }], { duration: 400 });
  puff(run, door - 18, y - 62, { n: 8, spread: 14, colour: "#dfe8ff" });
  puff(run, door + 18, y - 62, { n: 8, spread: 14, colour: "#dfe8ff" });
  await $(C.wait(1300));
  pose(X, him, 4, 1);
  await $(C.move(him.el, [C.at(him, door - 4, y), C.at(him, door - 34, y)], 600));
  him.x = door - 34;
  pose(X, him, 12, 1);
  await $(C.wait(1800));
  beat(X, 3);
  pose(X, him, 10, 1);
  await $(C.wait(900));
  const slide = async (x0, x1, y0, y1, ms) => { const ok = await C.move(him.el, [C.at(him, x0, y0), C.at(him, x1, y1)], ms); him.x = x1; him.y = y1; return ok; };
  await $(slide(door - 34, door, y, sill, 1200));
  await $(fade(X, him, 1, 0, 600));
  await $(C.wait(1400));
  C.swap(him, sheet(X.P, "saxFanPlay"));
  him.el.dataset.sheet = "saxFanPlay";
  pose(X, him, 10, -1);
  await $(fade(X, him, 0, 1, 600));
  await $(slide(door, door - 44, sill, y, 1500));
  await $(C.wait(400));
  pose(X, him, 4, -1);
  await $(notes(X, [him], 2000));
  await $(C.wait(600));
  await Promise.all([fade(X, her, 1, 0, 700), fade(X, him, 1, 0, 700)]);
  houseSet(X, { door: 0 });
  await $(C.wait(500));
  return true;
}

// A lump of snow knocked loose at (x, y): it drops to the card, lies a moment and goes.
function heapFalls(X, x, y) {
  const { run, S } = X, el = frameEl(S.heap, 0, x - S.heap.w / 2, y - S.heap.h, { cls: "mm-heap" }), h = Math.max(0, X.y - y);
  run.stage.appendChild(el);
  run.fx(el, [{ transform: "translate(0px,0px)", opacity: 1, easing: "ease-in" }, { transform: `translate(-6px,${h}px)`, opacity: 1, offset: 0.5 }, { transform: `translate(-6px,${h}px)`, opacity: 1, offset: 0.75 }, { transform: `translate(-6px,${h}px)`, opacity: 0 }],
    { duration: 1800, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// One raindrop from over the awning's edge into the comic's open palm, and its splash.
function raindrop(X, c) {
  const { run, S } = X, p = actorAt(c.el);
  if (!p) return;
  const x = p.x - 35 * p.d, y = p.top + 48;
  const at = (sp, cls) => { const el = frameEl(sp, 0, x - sp.w / 2, y - sp.h, { cls }); run.stage.appendChild(el); return el; };
  const drop = at(S.drop, "mm-drop");
  const splash = () => {
    drop.remove();
    const el = at(S.splash, "mm-splash");
    run.fx(el, [{ transform: "translateY(0px) scale(.6)", opacity: 1 }, { transform: "translateY(-4px) scale(1.2)", opacity: 0 }], { duration: 260, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  };
  run.fx(drop, [{ transform: "translateY(-90px)", opacity: 0 }, { transform: "translateY(-76px)", opacity: 1, offset: 0.2 }, { transform: "translateY(0px)", opacity: 1 }],
    { duration: 620, easing: "ease-in", fill: "both" }).finished.then(splash, () => drop.remove());
}

// Rain and storm: the band and the comic wait under the awning at the door.
async function waiting(X) {
  const { C, P, at, run } = X;
  const gap = P.storm ? 36 : 44, y = P.storm ? X.y - 4 : X.y;
  const right = X.x(at.w) - (P.storm ? 16 : 18);
  const kinds = at.narrow ? ["banjo", "sax"] : KINDS;
  const M = kinds.map((k, i) => player(X, k, false, true, { still: true }));
  const c = figure(X, P.wind ? "comicLow" : "comic", "comic", { still: true, mouth: MOUTHS.comic });
  // in the rain the comic stands by the awning's post, so that his hand reaches out past its edge
  const cx = P.storm ? right - (kinds.length - 1) * gap - 40 : X.x(at.w) - 164;
  // the comic stands on the road, left of the step
  const all = [standIn(X, c, cx, 4, 1), ...M.map((a, i) => standIn(X, a, right - (kinds.length - 1 - i) * gap, P.storm ? 18 : 4, 1, y))];
  if (!(await Promise.all(all)).every(Boolean)) throw STOP;
  beat(X, 1);
  if (P.storm) {
    // close to the wall, nobody plays; the awning's edge flaps
    for (let i = 0; i < 56; i++) { houseSet(X, { awn: i % 2 }); await $(C.wait(280)); }
  } else {
    let playing = true;
    const tune = safe(async () => { while (playing) { for (let i = 0; i < 2; i++) { M.forEach((a) => pose(X, a, i ? 6 : 4, 1)); await $(notes(X, M, 700)); } } });
    for (let k = 0; k < 2; k++) {
      await $(C.wait(1800));
      beat(X, 2);
      pose(X, c, 9, 1);
      // single drops, one after another
      for (let i = 0; i < 4; i++) { await $(C.wait(i ? 720 : 200)); raindrop(X, c); }
      await $(C.wait(1000));
      pose(X, c, 10, 1);
      await $(C.wait(1800));
      pose(X, c, 4, 1);
    }
    await $(C.wait(1500));
    playing = false;
    await tune;
  }
  await Promise.all([c, ...M].map((a) => fade(X, a, 1, 0, 700)));
  await $(C.wait(400));
  return true;
}

// Night: the band on the step, the dance in the road, the boy in the comic's hat.
async function party(X) {
  const { C, P, at, run } = X;
  const kinds = at.narrow ? ["banjo", "sax"] : KINDS, wet = P.rain;
  const M = kinds.map((k, i) => player(X, k, false, !P.storm || true, { still: true }));
  const c = figure(X, "comicBare", "comic", { still: true, mouth: MOUTHS.comic });
  const boy = figure(X, P.hot ? "boyOrangeHot" : "boyOrange", "onlooker", { who: "boy", still: true, mouth: MOUTHS.boy });
  // in the wet there is no dance: the grandmother stays in, and the rest fit under the awning
  const gran = wet ? null : figure(X, P.hot ? "granHot" : "gran", "onlooker", { who: "gran", still: true, mouth: MOUTHS.gran });
  const step = X.y - 4, pgap = 44, right = X.x(at.w) - 20;
  const bx = M.map((_, i) => right - (M.length - 1 - i) * pgap);
  let gx, kx, cx;
  if (wet) { cx = bx[0] - 40; kx = cx - 26; }
  else if (at.narrow) { gx = X.x(14); kx = X.x(58); cx = X.x(102); }
  else { gx = X.x(24); kx = X.x(64); cx = X.x(106); }
  const all = [gran && standIn(X, gran, gx, 0, 1), standIn(X, boy, kx, 0, 1), standIn(X, c, cx, 4, -1), ...M.map((a, i) => standIn(X, a, bx[i], P.storm ? 18 : 4, 1, step))];
  if (!(await Promise.all(all.filter(Boolean))).every(Boolean)) throw STOP;
  beat(X, 1);
  let playing = true;
  const tune = P.storm ? null : safe(async () => { for (let i = 0; playing; i++) { M.forEach((a) => pose(X, a, i % 2 ? 6 : 5, 1)); await $(notes(X, M, 600)); } });
  const dance = async (n) => {
    for (let i = 0; i < n; i++) {
      if (P.storm) houseSet(X, { awn: i % 2 });
      else if (!wet) {
        pose(X, c, 12 + (i % 2), -1);
        pose(X, gran, 3 + (i % 2), 1);
        pose(X, boy, 6 + (i % 2), i % 6 < 3 ? 1 : -1);
        C.place(boy, kx + [0, 3, 5, 3, 0, -3, -5, -3][i % 8], X.y);
      }
      await $(C.wait(420));
    }
    return true;
  };
  await $(dance(24));
  beat(X, 2);
  // the hat slips over his eyes, and he pushes it up
  const slip = async () => { pose(X, boy, 8, 1); await $(C.wait(2200)); pose(X, boy, 9, 1); await $(C.wait(1200)); pose(X, boy, 0, 1); await $(C.wait(300)); };
  const on = async () => {
    for (let i = 0; i < 9; i++) {
      if (P.storm) houseSet(X, { awn: i % 2 });
      else if (!wet) { pose(X, c, 12 + (i % 2), -1); pose(X, gran, 3 + (i % 2), 1); }
      await $(C.wait(420));
    }
  };
  await $(Promise.all([safe(slip), safe(on)]).then((r) => r.every((v) => v !== false)));
  await $(dance(18));
  playing = false;
  await tune;
  await Promise.all([gran, boy, c, ...M].filter(Boolean).map((a) => fade(X, a, 1, 0, 700)));
  await $(C.wait(400));
  return true;
}
const SCENES = { ready, fans, band, comic, fancy, wait: waiting, party };
const HOUSE_SCENES = ["ready", "fans", "wait", "party"];
// The clubhouse as a scene opens with it (pure): the door, the awning (-1 none), the fans on the rack, the loose feather.
function houseFor(scene, P, narrow) {
  const rack = P.rain || P.wind && scene !== "ready" && scene !== "party" ? [] : narrow ? (scene === "party" ? [] : [0]) : scene === "fans" ? [0, 1] : [0, 1, 2];
  return { door: 0, awn: P.rain ? 0 : -1, lit: P.lit, rack, stand: rack.length > 0, loose: scene === "ready" && !P.rain ? 0 : null, snow: P.snow };
}

async function mummers(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "mmDate", { n: {} });
  const k = cell(ctx), n = D.n[k] || 0, P = planOf(ctx, n, D.st);
  const card = cardFor(run), S = baseSprites();
  if (!card) {
    if (run.mm.d && !run.mm.d.dead) houseSet({ d: run.mm.d }, {});
    // no card to stand on: the players or the comic along the bottom of the screen
    if (P.scene !== "comic") P.scene = "band";
  }
  // without rain's awning there is no card to wait on
  const scene = P.scene;
  let d = null;
  if (card) d = houseShow(run, card, HOUSE_SCENES.includes(scene) ? houseFor(scene, P, card.width < 260) : null);
  else if (run.mm.d) { run.mm.d.data.state = null; DECOR.redraw(run.mm.d); }
  const at = card ? { ...stageOn(card.width), w: card.width } : { narrow: false, n: 3, stops: [-76, 0, 76].map((v) => Math.round(innerWidth / 2) + v), boy: 0, out: 40, in: innerWidth - 40 };
  const L = card ? cardLeg(card, -1, 14) : edgeLeg(-1, 40);
  run.stage.dataset.scene = scene;
  run.stage.dataset.beat = 0;
  const ok = await castPass(run, { legs: card ? [L] : null, speed: 40, cycle: 640, stand: 4 }, async (C) => {
    const x = (v) => (card ? card.left : 0) + v;
    const X = { run, ctx, P, S, C, D, d, L, at, x, legs: !!card, y: card ? L.y : innerHeight - 2, speed: 40, look: LOOKS.of(ctx) };
    X.in = card ? x(at.in) : innerWidth - 40;
    X.out = card ? x(at.out) : 40;
    if (!card && !(await C.wait(200))) return false;
    if (card && d && !(await C.wait(500))) return false;
    await SCENES[scene](X);
    return true;
  });
  if (ok) D.n[k] = n + 1;
}

defineSeason({
  id: "mummers-us",
  name: "Mummers Parade",
  since: "0.3.4",
  version: 2,
  cultures: ["usa"],
  date: DATE.fixed(1, 1),
  region: "Pennsylvania",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: mummers,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "a string band player", select: '[data-sf-actor="player"]' },
    decor: { name: "the clubhouse", id: "mm-house", min: 1 },
  },
  internals: { ART, SNOW_ART, MM_PAL, TURNS, planOf, sceneOf, stageOn, houseFor, speedFor, FANCY_SIZES, PW, PH },
});
} // end of the show's own code
}
