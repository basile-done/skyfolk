// easter-gb: Easter in the United Kingdom, Good Friday to Easter Monday (Good Friday: hot cross buns at the kitchen table, a still afternoon; Saturday: eggs wrapped in onion skins and boiled; Easter Sunday: foil eggs given, hidden and shared; Easter Monday: marbled eggs rolled down a grass bank)
//
// A grandfather and his two grandchildren. Sourced: buns with a cross on Good
// Friday, chocolate eggs on Sunday, egg rolling on Monday; toasting and
// hidden eggs (one source each); eggs wrapped in onion skins (no day given).
// The show's own: the Saturday, the family, the hours, the garden, the
// weather. No church, tomb, lamb or bunny; the cross is only the mark on the
// bun and nothing is done to it. No umbrellas: coats and hoods are drawn.

const GB_PARTS = { lead: { days: 2 }, after: { days: 0 } };

// ---- palette
const EG_PAL = {
  ...PAL,
  1: "#8d5a3a", 2: "#a86f48", 3: "#eabb96", 4: "#c98f66",
  M: "#d9a92e", N: "#a67c18", C: "#7a5a3a", R: "#8d8f66", Q: "#696b48", K: "#655a50", U: "#4470bd", V: "#2f4f8a",
  A: "#dc453d", B: "#a82c29", G: "#46a25c", F: "#2f7441", Y: "#f4c830", Z: "#bf9214", P: "#9a6fb8", T: "#3f8f94", J: "#c76b86", I: "#5b7fb0",
  h: "#f4f4f4", i: "#c3cedb", j: "#8fa0b4",
  c: "#b4691f", f: "#f6dca6", z: "#ffd75e", x: "#d7802c", q: "#e9b45a", m: "#7c4a24", t: "#4a2c17", p: "#e2463f", O: "#3f7fd0",
};

// ---- people: drawn on one grid, facing right, feet on the bottom row
const GW = 26, GH = 27, FLOOR = GH - 1, TABLE_ROW = FLOOR - 7, CX = 11;
const BUILD = {
  g: { hw: 9, hh: 8, torso: 9, leg: 8, tw: 8, stoop: 2, skin: "1", hair: "h" },
  r: { hw: 9, hh: 8, torso: 6, leg: 6, tw: 6, stoop: 0, skin: "2", hair: "k" },
  b: { hw: 8, hh: 7, torso: 5, leg: 4, tw: 6, stoop: 0, skin: "2", hair: "k" },
  c0: { hw: 7, hh: 7, torso: 8, leg: 8, tw: 7, stoop: 0, skin: "3", hair: "a", coat: ["P", "V"] },
  c1: { hw: 7, hh: 7, torso: 8, leg: 7, tw: 7, stoop: 0, skin: "1", hair: "k", coat: ["T", "F"] },
  c2: { hw: 7, hh: 7, torso: 8, leg: 8, tw: 7, stoop: 0, skin: "4", hair: "y", coat: ["J", "d"] },
  c3: { hw: 7, hh: 7, torso: 7, leg: 7, tw: 7, stoop: 0, skin: "3", hair: "x", coat: ["I", "V"] },
};
// Poses: l legs, f/bk the hands (dx from the shoulder, dy from it; "t" = on the table), h head [dx, dy], e eyes, mo mouth
const SIT = "sit";
const POSES = {
  walk0: { l: "w0" }, walk1: { l: "w1", f: [2, 6] }, walk2: { l: "w2" }, walk3: { l: "w3", f: [0, 6] },
  stand: {},
  run0: { l: "r0", f: [3, -7], bk: [-4, -7], mo: "o" }, run1: { l: "r1", f: [4, -6], bk: [-3, -7], mo: "o" },
  up: { f: [3, -7], bk: [-4, -7], mo: "o" },
  give: { f: [7, 1] }, both: { f: [6, 2], bk: [4, 2] }, high: { f: [6, -5] }, chin: { f: [5, 0], h: [0, 1] },
  look: { h: [2, 1] }, back: { h: [-2, 0] }, wait: { h: [0, -1], mo: "o" }, laugh: { h: [-1, -1], mo: "o", e: "shut" },
  behind: { f: [-4, 5], bk: [-5, 4] }, bend: { l: "bend", f: [6, "floor"], h: [4, 4] },
  cap: { f: [7, -7] }, pocket: { f: [1, 4] },
  seat: { l: "ground", f: [5, 4], bk: [2, 4] }, peel: { l: "ground", f: [6, 2], bk: [3, 2], h: [1, 1] }, sroll: { l: "ground", f: [7, 5], h: [1, 1] }, slaugh: { l: "ground", f: [2, -6], bk: [-4, -6], mo: "o", e: "shut" },
  sit: { l: SIT, f: [3, 5], bk: [1, 5] },
  flat: { l: SIT, f: [6, "t"], bk: [3, "t"] }, reach: { l: SIT, f: [8, "t"] }, work: { l: SIT, f: [6, "t"], bk: [3, "t"], h: [1, 1] },
  work2: { l: SIT, f: [5, -1], bk: [3, "t"], h: [1, 1] },
  mouth: { l: SIT, f: "mouth", bk: [3, "t"] }, nose: { l: SIT, f: "nose", bk: [3, "t"] }, show: { l: SIT, f: [6, -1], bk: [3, "t"], h: [1, 0] },
  knock: { l: SIT, f: [5, -5], bk: [3, "t"] }, lamp: { l: SIT, f: [6, -6], bk: [3, "t"], h: [1, -1] },
  lean: { l: SIT, f: [6, "t"], bk: [3, "t"], h: [3, 2], tilt: 1 }, down: { l: SIT, f: [6, "t"], h: [1, 2] },
  sleep: { l: SIT, f: [7, "t"], bk: [1, 5], h: [2, 3], e: "shut", bare: true }, giveS: { l: SIT, f: [8, 0], bk: [3, "t"] },
  slaughS: { l: SIT, f: [6, "t"], h: [-1, -1], mo: "o", e: "shut" },
  stoopLook: { h: [2, 3] },
  // carrying the basket by its handle
  carry: { f: [8, 0] }, cwalk0: { l: "w0", f: [8, 0] }, cwalk1: { l: "w1", f: [8, 0] }, cwalk2: { l: "w2", f: [8, 0] }, cwalk3: { l: "w3", f: [8, 0] },
  // walking up in a storm, a hand on the cap
  kwalk0: { l: "w0", f: [7, -7] }, kwalk1: { l: "w1", f: [7, -7] }, kwalk2: { l: "w2", f: [7, -7] }, kwalk3: { l: "w3", f: [7, -7] },
  // at the table: reaching behind, to the toaster, to the pot and the plate, both hands on a thing
  toast1: { l: SIT, bk: [-8, -1], f: [6, "t"] }, toast2: { l: SIT, bk: [-14, -1], f: [6, "t"] }, behindT: { l: SIT, bk: [-11, 1], f: [6, "t"] },
  grab: { l: SIT, f: [1, "t"], bk: [3, "t"], h: [1, 1] }, fing: { l: SIT, f: [4, 2], bk: [3, "t"], h: [1, 0] }, tie: { l: SIT, f: [7, -1], bk: [5, 0], h: [1, 1] },
  side: { l: SIT, bk: [-10, 1], f: [6, "t"], h: [-1, 0] },
  dip: { l: SIT, f: [2, 1], bk: [3, "t"], h: [1, 1] }, lift: { l: SIT, f: [2, -6], bk: [3, "t"] }, over: { l: SIT, f: [15, "t"], bk: [3, "t"], h: [3, 1] },
  peelR: { l: SIT, f: [12, "t"], bk: [8, "t"], h: [2, 1] }, put: { l: SIT, f: [14, -2], bk: [3, "t"], h: [3, 2] }, open: { l: SIT, f: [6, 0], bk: [7, 2], h: [1, 1] },
  capOff: { l: "ground", f: [6, -7], bk: [2, 4] }, sback: { l: "ground", f: [5, 4], bk: [-9, 4] },
};
const NAMES = Object.keys(POSES), F = Object.fromEntries(NAMES.map((n, i) => [n, i]));

// where a figure's shoulder, head and hands are on the grid, for a pose
function bones(who, pose, seatUp = 0) {
  const b = BUILD[who], p = POSES[pose] || {}, legs = p.l || "stand";
  const sit = legs === SIT, ground = legs === "ground", bend = legs === "bend";
  const seatH = who === "b" ? 10 : who === "r" ? 9 : 8;
  const hip = sit ? FLOOR - seatH : ground ? FLOOR - 2 : FLOOR - b.leg + (bend ? 1 : 0);
  const stoop = b.stoop + (bend ? 3 : 0);
  const sy = hip - b.torso + 1 + (bend ? 2 : 0) + seatUp, sx = CX + stoop + 1;
  const h = p.h || [0, 0];
  const hx = CX - Math.floor(b.hw / 2) + stoop + h[0], hy = sy - b.hh + h[1] + (b.stoop ? 1 : 0);
  const at = (v) => {
    if (v === "mouth") return [hx + b.hw, hy + b.hh - 2];
    if (v === "nose") return [hx + b.hw, hy + b.hh - 4];
    if (!v) return null;
    const x = sx + v[0];
    const y = v[1] === "t" ? TABLE_ROW - 4 : v[1] === "floor" ? FLOOR - 1 : v[1] === "top" ? Math.max(0, hy - 1) : Math.min(FLOOR - 1, sy + v[1]);
    return [x, y];
  };
  return { b, p, legs, hip, sy, sx, hx, hy, f: at(p.f || [1, b.torso - 1]), bk: at(p.bk || [-3, b.torso - 1]) };
}

function figure(who, outfit, blow, pose) {
  const K = bones(who, pose), { b, p, legs, hip, sy, sx, hx, hy } = K;
  const g = grid(GW, GH), [P, H] = pen(g), S = b.skin;
  const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) H(x0, x1, y, c); };
  const coat = outfit === "out" || outfit === "hood" || outfit === "hat" || outfit === "coat", hot = outfit === "hot" || outfit === "cool" || outfit === "shirt";
  let top, shade, pants, shoes = "a";
  if (who === "g") { [top, shade] = coat ? ["R", "Q"] : hot ? ["g", "v"] : ["M", "N"]; pants = "C"; shoes = p.slip ? "d" : "t"; }
  else if (who === "r") { [top, shade] = coat ? ["A", "B"] : ["w", "p"]; pants = coat ? "V" : "U"; }
  else if (who === "b") { [top, shade] = coat ? ["Y", "Z"] : ["G", "F"]; pants = "I"; }
  else { [top, shade] = outfit === "hot" ? ["w", "i"] : b.coat; pants = "K"; }
  const arm = (hand, col) => {
    if (!hand) return;
    const [x0, y0] = [sx - 1, sy + 1], [x1, y1] = hand;
    if (hot) { const mx = Math.round((x0 + x1) / 2), my = Math.round((y0 + y1) / 2); line(g, x0, y0, mx, my, col); line(g, x0, y0 + 1, mx, my + 1, col); line(g, mx, my, x1, y1, S); line(g, mx, my + 1, x1, y1 + 1, S); }
    else { line(g, x0, y0, x1, y1, col); line(g, x0, y0 + 1, x1, y1 + 1, col); }
    if (!hot && who === "r" && !coat) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 1; i < n; i += 3) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); P(x, y, "w"); P(x, y + 1, "w"); } }
    rect(x1, y1, x1 + 1, y1 + 1, S);
  };
  // legs
  const leg = (x, y, fx, c) => { line(g, x, y, fx, FLOOR - 1, c); line(g, x + 1, y, fx + 1, FLOOR - 1, c); H(fx, fx + 2, FLOOR, shoes); };
  const c0 = CX - 2, c1 = CX + 1;
  if (legs === "stand") { leg(c0, hip, c0 - 1, pants); leg(c1, hip, c1, pants); }
  else if (legs === "bend") { leg(c0, hip, c0, pants); leg(c1, hip, c1 + 1, pants); }
  else if (legs === "w0" || legs === "r0") { const s = legs === "r0" ? 4 : 3; leg(c0, hip, c0 - s, pants); leg(c1, hip, c1 + s - 1, pants); }
  else if (legs === "w1" || legs === "r1") { leg(c0, hip, c0, pants); leg(c1, hip, c1 - 1, pants); if (legs === "r1") H(c0 - 1, c0 + 1, FLOOR, "."); }
  else if (legs === "w2") { leg(c0, hip, c0 + 2, pants); leg(c1, hip, c1 - 3, pants); }
  else if (legs === "w3") { leg(c0, hip, c0 + 1, pants); leg(c1, hip, c1, pants); }
  else if (legs === SIT) {
    rect(CX - 1, hip, CX + 4, hip + 1, pants); rect(CX + 3, hip + 2, CX + 4, FLOOR - 1, pants); H(CX + 3, CX + 5, FLOOR, shoes);
    // the chair
    rect(CX - 5, sy + 2, CX - 4, FLOOR, "b"); rect(CX - 4, hip + 2, CX + 1, hip + 2, "l"); rect(CX, hip + 3, CX, FLOOR, "b");
  } else { rect(CX - 1, FLOOR - 2, CX + 6, FLOOR - 1, pants); rect(CX + 6, FLOOR - 3, CX + 7, FLOOR, shoes); }
  arm(K.bk, shade);
  // body
  const tx = CX - Math.floor(b.tw / 2) + (who === "g" ? 0 : 0), bot = legs === SIT || legs === "ground" ? hip : hip + (coat ? 2 : 0);
  for (let y = sy; y <= bot; y++) {
    const t = (bot - y) / Math.max(1, bot - sy), dx = Math.round(t * (b.stoop + (legs === "bend" ? 3 : 0)));
    const flare = blow && coat && y > bot - 3 ? (bot - y === 0 ? 3 : 2) : 0;
    H(tx + dx - (blow < 0 ? flare : 0), tx + dx + b.tw - 1 + (blow > 0 ? flare : 0), y, top);
    P(tx + dx, y, shade);
  }
  if (who === "g" && !coat && !hot) for (let y = sy + 1; y < bot; y += 2) P(sx, y, "w");
  if (who === "r" && !coat) {
    for (let y = sy; y <= bot; y += 2) H(tx, tx + b.tw - 1, y, "p");
    rect(tx, sy + 4, tx + b.tw - 1, bot, "U"); rect(tx + 2, sy + 2, tx + 3, sy + 3, "U"); P(tx + 1, sy, "U"); P(tx + 1, sy + 1, "U"); P(tx + 4, sy, "U"); P(tx + 4, sy + 1, "U");
  }
  if (who === "b" && !coat) H(tx + 1, tx + b.tw - 2, sy, "F");
  // head
  const hw = b.hw, hh = b.hh, hair = b.hair;
  rect(hx + 1, hy, hx + hw - 2, hy + hh - 1, S); rect(hx, hy + 1, hx + hw - 1, hy + hh - 2, S);
  H(hx + 1, hx + hw - 2, hy, hair); H(hx, hx + hw - 2, hy + 1, hair); rect(hx, hy + 2, hx + 1, hy + hh - 3, hair);
  if (who === "g") { P(hx + hw - 1, hy + 1, S); H(hx + 2, hx + hw - 3, hy + 1, S); P(hx + 2, hy + 1, hair); }
  if (who === "b") H(hx + 2, hx + hw - 1, hy + 2, hair);
  if (who === "r") {
    // the long plait, down the back or streaming with the wind
    let x = hx - 1, y = hy + 3;
    for (let i = 0; i < 9; i++) {
      P(x, y, "k"); P(x + (i % 2 ? 1 : -1), y, "k");
      if (blow) { x += blow; y += i % 3 === 2 ? 1 : 0; } else y += 1;
    }
    P(x, y, "p");
  }
  // eyes with a light side, so they read on every skin
  const ey = hy + 3, e1 = hx + hw - 5, e2 = hx + hw - 2;
  if (p.e === "shut") { H(e1 - 1, e1, ey, "t"); H(e2 - 1, e2, ey, "t"); }
  else { for (const e of [e1, e2]) { P(e - 1, ey, "n"); P(e, ey, "k"); } }
  if (who === "g" && !p.bare) { H(e1 - 2, e2 + 1, ey - 1, "j"); P(e1 - 2, ey, "j"); P(e1 + 1, ey, "j"); H(e1 - 1, e1, ey + 1, "j"); H(e2 - 1, e2, ey + 1, "j"); }
  if (p.mo === "o") rect(hx + hw - 4, hy + hh - 2, hx + hw - 3, hy + hh - 1, "d");
  else H(hx + hw - 4, hx + hw - 3, hy + hh - 2, "d");
  // what is on the head
  if (outfit === "hood") {
    H(hx, hx + hw - 2, hy - 1, top); H(hx - 1, hx + hw - 1, hy, top); rect(hx - 1, hy + 1, hx + 1, hy + hh - 1, top); P(hx + hw - 1, hy + 1, top); H(hx + 2, hx + hw - 2, hy + 1, shade);
  } else if (outfit === "hat") {
    const c = who === "r" ? "A" : who === "b" ? "O" : "p";
    rect(hx + 1, hy - 1, hx + hw - 2, hy, c); H(hx, hx + hw - 1, hy + 1, "n"); rect(hx + 2, hy - 3, hx + 4, hy - 2, "n");
  }
  if (who === "g" && (outfit === "out" || outfit === "hot")) { H(hx + 1, hx + hw - 2, hy - 1, "K"); rect(hx, hy, hx + hw - 1, hy + 1, "K"); H(hx + hw - 1, hx + hw + 1, hy + 1, "K"); }
  arm(K.f, shade === "p" ? "p" : shade);
  return out(g);
}

const sheet = (who, outfit, blow) => ({ frames: NAMES.map((n) => figure(who, outfit, blow, n)), pal: EG_PAL });
const WHO_OUTFITS = { g: ["in", "cool", "hot", "out", "coat", "shirt"], r: ["in", "hot", "out", "hood", "hat"], b: ["in", "hot", "out", "hood", "hat"], c0: ["out", "hot", "hood", "hat"], c1: ["out", "hot", "hood", "hat"], c2: ["out", "hot", "hood", "hat"], c3: ["out", "hot", "hood", "hat"] };
const PEOPLE_ART = {};
for (const [who, list] of Object.entries(WHO_OUTFITS)) for (const o of list) for (const blow of o === "in" || o === "cool" ? [0] : [0, -1, 1]) PEOPLE_ART[`${who}_${o}_${blow + 1}`] = sheet(who, o, blow);
const sheetName = (who, outfit, blow = 0) => `${who}_${outfit}_${(outfit === "in" || outfit === "cool" ? 0 : blow) + 1}`;

// ---- things
const one = (rows) => ({ frames: [rows], pal: EG_PAL });
const many = (...frames) => ({ frames, pal: EG_PAL });
const bare = (...frames) => ({ frames, pal: EG_PAL, ring: false });
const oval = (w, h, fill, marks = []) => {
  const g = grid(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (((x + 0.5 - w / 2) / (w / 2)) ** 2 + ((y + 0.5 - h / 2) / (h / 2)) ** 2 <= 1.08) g[y][x] = fill;
  for (const [x, y, c] of marks) if (g[y] && g[y][x] !== ".") px(g, x, y, c);
  return out(g);
};
// the same rows inside their own dark line, so that eggs lying together stay countable
const edged = (rows) => {
  const at = (x, y) => (rows[y] && rows[y][x] && rows[y][x] !== "." ? rows[y][x] : null);
  return Array.from({ length: rows.length + 2 }, (_, y) => Array.from({ length: rows[0].length + 2 }, (_, x) => at(x - 1, y - 1) || (at(x - 2, y - 1) || at(x, y - 1) || at(x - 1, y - 2) || at(x - 1, y) ? "o" : ".")).join(""));
};
// the marbled egg, four turns of its veins
const VEINS = [[[1, 1], [2, 2], [2, 3], [3, 4], [3, 1]], [[3, 1], [2, 2], [1, 3], [1, 4], [3, 3]], [[3, 4], [3, 3], [2, 3], [1, 2], [2, 1]], [[1, 4], [2, 3], [3, 2], [2, 1], [3, 4]]];
const MARBLE = VEINS.map((v) => oval(5, 6, "x", v.map(([x, y], i) => [x, y, i % 2 ? "z" : "f"])));
const WHITE = oval(5, 6, "h", [[1, 4, "i"], [2, 4, "i"], [3, 3, "i"]]);
const skinned = (n) => oval(5, 6, "h", [[1, 4, "i"], ...[0, 1, 2, 3, 4].flatMap((x) => [...(n > 0 ? [[x, 4, "c"], [x, 5, "x"]] : []), ...(n > 1 ? [[x, 2, "x"], [x, 3, "c"]] : []), ...(n > 2 ? [[x, 0, "c"], [x, 1, "x"]] : [])])]);
const TIED = dots(skinned(3), [[0, 1, "n"], [1, 2, "n"], [2, 3, "n"], [3, 4, "n"], [4, 4, "n"], [1, 4, "n"], [3, 2, "n"], [4, 1, "n"]]);
// half peeled: the top of the egg bare (gold and veined), the wet skin below
const PEELING = [2, 4].map((n) => MARBLE[0].map((r, y) => (y < n ? r : TIED[y])));
// the shelled marbled egg: pale, with the veins gone through the shell
const PEELED = oval(5, 6, "f", [[1, 1, "h"], [1, 2, "x"], [2, 3, "x"], [3, 3, "q"], [3, 4, "x"], [3, 1, "q"]]);
// a foil egg, 10 x 10 (two hands): 0 with a glint, 1 whole, 2 opened (the foil
// turned down from the chocolate), 3 the foil lying flat
const foil = (c, d) => {
  const base = stamp(blank(10, 10), oval(8, 10, c, [[2, 2, "n"], [2, 3, "n"], [3, 2, "n"], [6, 6, d], [5, 7, d], [4, 8, d], [1, 5, d], [2, 6, d], [3, 7, d], [4, 4, d], [5, 5, d]]), 1, 0);
  const open = ["...mmmm...", "..mqqmmm..", ".mqmmmmmm.", ".mqmmmmmm.", "h.mmmmmm.h", "chhmmmmhhc", "cchhhhhhcc", ".cccccccc.", "..cccccc..", "...cccc..."].map((r) => r.replace(/c/g, c));
  const flat = [...blank(10, 6), ".h......h.", "chh.hh.hhc", "cchchhchcc", ".cccccccc."].map((r) => r.replace(/c/g, c));
  return many(dots(base, [[3, 1, "n"], [2, 2, "n"], [4, 3, "n"]]), base, open, flat);
};
// the hot cross bun, 5 x 4: 0 whole, 1 top half (the cross on it), 2 bottom half, 3 top buttered, 4..5 bitten from the outside in
const BUN = [".qfc.", "fffff", "ccfcc", ".ccc."];
const BUN_TOP = [".qfc.", "fffff", "qqqqq", "....."];
const BUN_LOW = [".....", "qqqqq", "ccccc", ".ccc."];
const bite = (rows, n) => rows.map((r) => [...r].map((ch, x) => (x < n || x >= r.length - n ? "." : ch)).join(""));
const BUTTERED = dots(BUN_TOP, [0, 1, 2, 3, 4].map((x) => [x, 2, "z"]));
const PLATE = ["iiiiiiiiiiiiiiiiii", ".jjjjjjjjjjjjjjjj."];
const TRAY = [1, 7, 12].reduce((g, x) => stamp(g, edged(BUN), x - 1, 0), stamp(blank(18, 7), PLATE, 0, 5));
// onion skins: thin curled leaves, a papery edge, darker lines
const SKIN = ["..ffff.", ".fxxxmf", "fxmmxf.", "fxxff..", ".ff...."];
const SKINS = [
  "...ff.......ff....",
  "..fxmf..ff..fxxf..",
  ".fxmf..fxxf..fmxf.",
  "fxxf..fxmmxf..fmxf",
  "fxmxfffxxxxmxffxxf",
  "uuuuuuuuuuuuuuuuuu",
  ".uuuuuuuuuuuuuuuu.",
  "..uuuuuuuuuuuuuu..",
];
// n eggs in the bowl (three white ones), in the pot, in the basket, on the plate
const BOWL = [0, 1, 2, 3].map((n) => {
  let g = blank(21, 10);
  [[0, 0], [7, 0], [14, 0]].slice(0, n).forEach(([x, y]) => { g = stamp(g, edged(WHITE), x, y); });
  return stamp(g, ["uuuuuuuuuuuuuuuuuuuuu", ".uuuuuuuuuuuuuuuuuuu.", "..uuuuuuuuuuuuuuuuu.."], 0, 6);
});
const POT = [0, 1, 2, 3].map((n) => {
  let g = blank(21, 10);
  [[0, 0], [6, 0], [12, 0]].slice(0, n).forEach(([x, y]) => { g = stamp(g, edged(TIED), x, y); });
  return stamp(g, ["kkkkkkkkkkkkkkkkkkk..", "kjjjjjjjjjjjjjjjjjk..", ".jiijjjjjjjjjjjjjjkk.", ".jijjjjjjjjjjjjjj..k.", ".jjjjjjjjjjjjjjjjkk..", "..jjjjjjjjjjjjjjj...."], 0, 4);
});
// back row first and well above the front one, so that each egg added is seen as one more
const IN_BASKET = [[7, 1], [0, 2], [14, 2], [4, 7], [10, 7]];
// one egg alone lies low, its foot behind the rim, not up by the handle
const ALONE = [[7, 7]];
const BASKET = [0, 1, 2, 3, 4, 5].map((n) => {
  let g = dots(blank(21, 17), [[2, 10], [2, 9], [1, 8], [1, 7], [1, 6], [1, 5], [2, 4], [3, 3], [4, 2], [5, 1], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 0], [12, 0], [13, 0], [14, 0], [15, 1], [16, 2], [17, 3], [18, 4], [19, 5], [19, 6], [19, 7], [19, 8], [18, 9], [18, 10]].map(([x, y]) => [x, y, "a"]));
  (n === 1 ? ALONE : IN_BASKET.slice(0, n)).forEach(([x, y], i) => { g = stamp(g, edged(MARBLE[i % 4]), x, y); });
  return stamp(g, ["lllllllllllllllllllll", ".lblblblblblblblblbl.", ".blblblblblblblblblb.", "..lblblblblblblblbl..", "...lllllllllllllll..."], 0, 12);
});
const EGG_PLATE = [0, 1, 2].map((n) => {
  let g = stamp(blank(18, 9), PLATE, 0, 7);
  [[2, 1], [11, 1]].slice(0, n).forEach(([x, y]) => { g = stamp(g, MARBLE[x % 4], x, y); });
  return g;
});
// the flat cap he wears (his own size), lying with its peak out
const CAP_LIES = [".KKKKKKK....", "KKKKKKKKK...", "KKKKKKKKKKKK"];
// the same cap upside down, soft, the lining showing, with 0..4 shells in it
const SHELLS = [[[3, 1, "x"], [4, 1, "h"], [4, 0, "q"]], [[7, 1, "h"], [8, 1, "x"], [7, 0, "x"]], [[10, 1, "x"], [11, 1, "q"], [10, 0, "h"]], [[5, 0, "h"], [6, 0, "x"], [9, 0, "q"]]];
const CAP_UP = [0, 1, 2, 3, 4].map((n) => dots(["..................", "...kkkkkkkkk......", "..kCCCCCCCCCk.....", ".kCCCCCCCCCCCk....", ".KKCCCCCCCCCKKKKK.", ".KKKKKKKKKKKKKKKKK", "..KKKKKKKKKKK.....", "....KKKKKKK......."], SHELLS.slice(0, n).flat(), 0, 1));
// a clump of daffodils; lean: how far the heads are blown over
const daffodils = (lean) => {
  const g = grid(28, 13), [P, H] = pen(g);
  for (const [fx, top] of [[4, 3], [11, 0], [18, 2]]) {
    for (let y = top + 3; y < 13; y++) P(fx + Math.round((lean * (12 - y)) / (12 - top)), y, "e");
    const x = fx + lean;
    P(x - 1, top, "y"); P(x + 1, top, "y"); H(x - 2, x + 2, top + 1, "y"); H(x - 2, x + 2, top + 2, "y"); H(x - 1, x + 1, top + 3, "y"); H(x, x + (lean ? 1 : 0), top + 1, "x"); H(x, x + (lean ? 1 : 0), top + 2, "x");
    line(g, fx, 12, fx - 3 + Math.round(lean / 2), 8, "F"); line(g, fx + 1, 12, fx + 4 + Math.round(lean / 2), 9, "F");
  }
  H(1, 22, 12, "e");
  return out(g);
};
const THINGS = {
  bun: many(BUN, BUN_TOP, BUN_LOW, BUTTERED, bite(BUTTERED, 1), bite(BUTTERED, 2)),
  currant: bare(["kk", "kk"]),
  plate: one(PLATE),
  tray: one(TRAY),
  cover: one([".....gggggg.....", "..gggvggggggg...", ".gggggggggvgggg.", "ggvgggggggggvggg", "iiiiiiiiiiiiiiii"]),
  toaster: one([".jkkkjjjkkkj.", "iiiiiiiiiiiii", "iniiiiiiiiiij", "iniiiiiiiiikk", "iiiiiiiiiiiij", ".kk.......kk."]),
  knife: one(["......aa", "iiiiiiaa"]),
  skins: one(SKINS),
  skin: one(SKIN),
  eggbowl: many(...BOWL),
  egg: many(WHITE, skinned(1), skinned(2), skinned(3), TIED, ...MARBLE, ...PEELING),
  marble: many(...MARBLE),
  crack: one(dots(MARBLE[0], [[5, 1, "t"], [4, 2, "t"], [4, 3, "t"], [3, 3, "t"], [3, 4, "t"], [4, 5, "t"]])),
  peeled: one(PEELED),
  eggPlate: many(...EGG_PLATE),
  shell: one(["x.q", "qxx"]),
  thread: one(["n......", ".n.....", "..nnnn.", "......n"]),
  // his finger, a light loop of thread round it
  finger: one(["......n..", "1111111n1", "1111111n1", "......n.."]),
  knot: bare(["n...n", ".n.n.", "..n..", ".n.n."]),
  pot: many(...POT),
  steam: bare(["..ij.", ".ij..", ".ihj.", "..ihj", "...ij", "..ij.", ".ij..", ".j..."]),
  spoon: one(["..........ii", "aaaaaaaaaiii", "..........ii"]),
  basket: many(...BASKET),
  // the basket as she carries it by the handle: five egg tops over the rim
  carried: one(["....aaaaaaa....", "...a.......a...", "..a.xf.xz.x.a..", ".a.xxxoxxxoxxa.", "xfoxzoxfoxzoxfx", "lllllllllllllll", ".lblblblblblbl.", "..blblblblblb..", "...lllllllll..."]),
  red: foil("p", "d"), blue: foil("O", "u"), gold: foil("y", "x"),
  // the third egg lying on its side in the grass
  lay: one(dots(oval(9, 7, "y", [[2, 1, "n"], [2, 2, "n"], [6, 4, "x"], [5, 5, "x"], [7, 3, "x"]]), [])),
  // big curved pieces of a chocolate egg: large, middle, small
  piece: many(
    ["..mmmm.mm.", ".mmqqmmmm.", "mmqmmmmmmm", "mqmmmmmtmm", "mmmmmmmmm.", ".mm.mmm..."],
    ["..........", "..........", "...mmm....", "..mqqmm...", "..mmmmmm..", "...mm.m..."],
    ["..........", "..........", "..........", "....mm....", "...mqmm...", "...mm....."],
  ),
  smudge: one(["mm", ".m"]),
  choc: bare(["tt.t.", "ttttt", ".ttt."]),
  cloth: one([".zzzz.", "zzwzzz", "zzzzwz", ".z..z."]),
  shine: one([".n.", "nnn", ".n."]),
  glint: one(["qx", "xq"]),
  glasses: bare(["jjj.jjj", "j.jjj.j", "jjj.jjj"]),
  lamp: one(["....kk....", "...yyyy...", "..yyzzyy..", ".yyzzzzyy.", "yyyyyyyyyy", "....ii....", "....kk....", "....kk....", "....kk....", "...kkkk..."]),
  note: one(["..kkkkk", "..k...k", "..k...k", "..k...k", "kkk.kkk", "kkk.kkk"]),
  breath: one([".jjj.", "jnnnj", ".jjj."]),
  daffodils: many(daffodils(0), daffodils(1), daffodils(4)),
  tuft: one([".e...e..G...e.G.", ".eG.ee.eG.G.eeG.", "eeGeeGeeGeeGeeGe", "eGeeGeeGeeGeeGee"]),
  can: one(["....ffff........", "...f....f.......", "nn..eeeeeee.....", ".ee.eeeeeee..ee.", "..eeeGGGGGeee.e.", "....eGeeeeee..e.", "....eGeeeeeeeee.", "....eeeeeee.....", "....eeeeeee....."]),
  capS: one(CAP_LIES),
  capUp: many(...CAP_UP),
  table: one(["l".repeat(76), "b".repeat(76), ...Array.from({ length: 5 }, () => ".bb" + ".".repeat(70) + "bb.")]),
  short: one(["l".repeat(46), "b".repeat(46), ...Array.from({ length: 5 }, () => ".bb" + ".".repeat(40) + "bb.")]),
  // the window with its sill: the sky by day, at dusk, at night, in rain, snow, fog
  window: many(...[["v", ""], ["J", ""], ["u", "star"], ["j", "rain"], ["j", "snow"], ["i", "fog"]].map(([sky, wx]) => {
    const g = grid(22, 24), [P, H, V] = pen(g);
    for (let y = 0; y < 22; y++) H(0, 21, y, y < 2 || y > 19 ? "l" : sky);
    V(0, 0, 21, "l"); V(1, 0, 21, "l"); V(20, 0, 21, "l"); V(21, 0, 21, "l"); V(10, 2, 19, "l"); H(2, 19, 10, "l");
    if (wx === "rain") for (let k = 0; k < 18; k++) { const x = 3 + ((k * 7) % 16), y = 3 + ((k * 5) % 14); P(x, y, "n"); P(x - 1, y + 1, "n"); }
    if (wx === "snow") for (let k = 0; k < 18; k++) P(3 + ((k * 7) % 16), 3 + ((k * 11) % 16), "n");
    if (wx === "snow") H(2, 19, 19, "n");
    if (wx === "fog") for (let y = 5; y < 19; y += 4) H(3, 18, y, "g");
    if (wx === "star") { P(5, 5, "n"); P(15, 7, "n"); P(16, 15, "n"); P(6, 14, "y"); }
    H(0, 21, 22, "a"); H(1, 20, 23, "b");
    return out(g);
  })),
};
const sprites = lazyArt({ ...PEOPLE_ART, ...THINGS });

// ---- the eggs
// Every egg of a scene and where it is at every beat: the bowls, pot, basket
// and plate are drawn from this list, so no egg vanishes or is counted twice.
const moves = (eggs, start, ...steps) => {
  let now = start.slice();
  const beats = [["start", now]];
  for (const [beat, egg, place] of steps) { now = now.slice(); now[eggs.indexOf(egg)] = place; beats.push([beat, now]); }
  return { eggs, beats };
};
const EGGS = {
  wrap: moves(["first", "second", "third"], ["bowl", "bowl", "bowl"], ["take", "first", "hand"], ["down", "first", "table"]),
  boil: moves(["first", "second", "third"], ["pot", "pot", "pot"], ["spoon", "first", "spoon"], ["down", "first", "plate"]),
  polish: moves(["a", "b", "c", "d", "fifth", "sixth"], ["basket", "basket", "basket", "basket", "plate", "plate"],
    ["take5", "fifth", "hand"], ["put5", "fifth", "basket"], ["take6", "sixth", "hand"], ["sill", "sixth", "sill"]),
  give: moves(["red", "blue"], ["behind", "table"], ["boy", "red", "boy"], ["girl", "blue", "girl"]),
  hunt: moves(["red", "blue", "gold"], ["hidden", "hidden", "hidden"], ["first", "red", "girl"], ["second", "blue", "boy"], ["third", "gold", "grass"]),
  again: moves(["red", "blue", "gold"], ["hidden", "hidden", "hidden"], ["first", "red", "girl"], ["second", "blue", "boy"], ["aside", "red", "grass"], ["third", "gold", "girl"]),
  roll: moves(["a", "b", "c", "d", "e"], ["girl", "girl", "boy", "boy", "basket"],
    ["go1", "a", "grass"], ["go2", "b", "grass"], ["go3", "c", "grass"], ["go4", "d", "grass"], ["found", "d", "boy"]),
  gather: moves(["a", "b", "c", "d", "fifth"], ["grandfather", "girl", "boy", "grass", "basket"],
    ["peel1", "a", "peeled"], ["peel2", "b", "peeled"], ["peel3", "c", "peeled"], ["pick", "d", "grandfather"], ["peel4", "d", "peeled"], ["take", "fifth", "girl"], ["roll", "fifth", "grass"]),
};
// how many eggs are in a place at a beat
const eggsAt = (scene, beat, place) => EGGS[scene].beats.find((b) => b[0] === beat)[1].filter((v) => v === place).length;

// ---- the plan
const DAYS = ["fri", "sat", "sun", "mon"];
const TABLE_PLAN = {
  fri: [["dark"], ["bun"], ["bun"], ["quiet"], ["bun"], ["quiet"]],
  sat: [["dark"], ["wrap"], ["wrap"], ["boil"], ["boil"], ["polish"]],
  sun: [["dark"], ["give"], ["give", "hunt"], ["hunt", "share"], ["share"], ["share"]],
  mon: [["dark"], ["climb"], ["roll"], ["roll"], ["gather"], ["gather"]],
};
const dayOf = (ctx) => DAYS[Math.min(3, Math.max(0, (ctx.part === "lead" ? 0 : 2) + (ctx.dayIndex || 0)))];
const sceneOf = (ctx) => TABLE_PLAN[dayOf(ctx)][cell(ctx)];
const keyOf = (ctx) => `${dayOf(ctx)}:${cell(ctx)}`;
const planOf = (ctx, st = {}) => {
  const list = sceneOf(ctx);
  return { scene: list[list.length > 1 && st[keyOf(ctx)] ? 1 : 0], day: dayOf(ctx) };
};
// what the sky does to the outdoor scenes
function weatherOf(ctx) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  const hot = ctx.temperature >= 25, freezing = ctx.band === "freezing";
  const wind = storm || ctx.condition === "windy" || ctx.condition === "windy-variant";
  const sunny = (f === "clear" || f === "partly") && ["dawn", "morning", "afternoon", "dusk"].includes(ctx.phase);
  return {
    rain, storm, snow, wind, hot, freezing, fog: f === "fog",
    crowd: rain ? 2 : sunny ? 6 : 4,
    wear: (who) => (who === "g" ? (hot && !rain ? "hot" : "out") : snow ? "hat" : rain ? "hood" : hot ? "hot" : "out"),
    indoor: (who) => (!hot ? "in" : who === "g" ? "cool" : "hot"),
    window: f === "rain" || storm ? 3 : snow ? 4 : f === "fog" ? 5 : ctx.phase === "night" ? 2 : ctx.phase === "dusk" || ctx.phase === "dawn" ? 1 : 0,
  };
}
// the grandfather's clothes without his cap
const capless = (X) => (X.W.wear("g") === "hot" ? "shirt" : "coat");

// ---- the stage
const LONG = 240, SHORT = 160, SILL = 280, SLOPE_W = 320, LOW_W = 200;
// which card a scene takes: one with the room above it, a blank one first
function layout(cards, minW = SHORT, up = 76, kept = null) {
  const wide = cards.filter((c) => c.width >= minW);
  if (!wide.length) return null;
  const tall = wide.filter((c) => c.room >= up);
  return tall.find((c) => c.el === kept) || blankFirst(byTop(tall.length ? tall : wide), () => ({ w: Math.min(minW, sprites().table.w * 2), up }))[0];
}
function pickStage(run, minW, up) {
  const card = layout(DECOR.forPass(run.owner).filter((c) => c.top < innerHeight - 4), minW, up, run.eg.card);
  if (card) run.eg.card = card.el;
  return card;
}

// the helpers of one scene
function tools(X) {
  const { C, S, run } = X;
  const T = {};
  // a figure; x its middle, y its feet
  T.person = (who, name, outfit, x, y, pose, dir, hidden) => {
    const blow = X.W.wind && outfit !== "in" ? (dir > 0 ? -1 : 1) : 0;
    const a = C.actor(S[sheetName(who, outfit, blow)], name, { speed: who === "b" ? 40 : 46, cycle: 560, n: 4 });
    Object.assign(a, { who, outfit, held: new Map(), at: "stand" });
    a.el.dataset.wear = outfit;
    C.place(a, x, y, dir);
    T.pose(a, pose, dir);
    a.el.style.opacity = hidden ? "0" : "1";
    if (X.W.freezing && !["in", "hot", "cool", "shirt"].includes(outfit)) T.breathe(a);
    return a;
  };
  // the screen place of a figure's hand (front: "f", back: "bk")
  T.hand = (a, which = "f", pose = a.at) => {
    const K = bones(a.who, pose), h = K[which];
    const x = (h[0] + 1) * 2 + 1, y = (h[1] + 1) * 2 + 1;
    return { x, y };
  };
  T.stage = (a, which = "f", pose = a.at) => { const h = T.hand(a, which, pose); return { x: a.x - a.w / 2 + (a.d < 0 ? a.w - h.x : h.x), y: a.y - a.h + 2 + h.y }; };
  const seat = (a, t) => {
    const h = T.hand(a, t.which, a.at);
    t.el.style.left = `${Math.round(h.x - t.sp.w / 2 + t.dx)}px`;
    t.el.style.top = `${Math.round(h.y - t.sp.h / 2 + t.dy)}px`;
  };
  T.pose = (a, pose, dir = a.d) => {
    a.at = pose;
    C.pose(a, F[pose], dir);
    for (const t of a.held.values()) seat(a, t);
  };
  // take a thing in a hand; o: which, dx, dy, f (frame)
  T.hold = (a, key, sp, o = {}) => {
    const t = { sp: S[sp], name: sp, which: o.which || "f", dx: o.dx || 0, dy: o.dy || 0, f: o.f || 0 };
    t.el = wearFrame(a.el, t.sp, 0, 0, key, t.f);
    a.held.set(key, t);
    seat(a, t);
    return t;
  };
  T.drop = (a, key) => { const t = a.held.get(key); if (t) { t.el.remove(); a.held.delete(key); } };
  T.frame = (t, f) => { t.f = f; setFrame(t.el, t.sp, f); };
  // where the thing in a hand is: x its middle, y its bottom
  T.spot = (a, t) => { const h = T.stage(a, t.which); return { x: h.x + a.d * t.dx, y: h.y + t.dy + t.sp.h / 2 }; };
  // what a hand holds, left standing where the hand is → the thing
  T.down = (a, key, name, back) => {
    const t = a.held.get(key), p = T.spot(a, t), thing = T.thing(t.name, name, p.x, p.y, t.f);
    if (back) back.push(thing);
    T.drop(a, key);
    return thing;
  };
  // a thing that stands there, into the hand
  T.up = async (a, thing, key, sp, o = {}) => {
    const h = T.stage(a, o.which || "f"), x = h.x + a.d * (o.dx || 0), y = h.y + (o.dy || 0) + S[sp].h / 2;
    await T.slide(thing, x, y, o.ms || 350);
    const t = T.hold(a, key, sp, o);
    thing.el.remove();
    return t;
  };
  // a thing standing on its own: x its middle, y its bottom
  T.thing = (sp, name, x, y, f = 0, hidden) => {
    const a = C.actor(S[sp], name);
    a.sp2 = S[sp];
    C.place(a, x, y - 2, 1);
    C.pose(a, f, 1);
    a.el.style.opacity = hidden ? "0" : "1";
    return a;
  };
  T.fade = (a, to, ms = 500) => C.move(a.el, [{ opacity: +(a.el.style.opacity || 1) }, { opacity: to }], ms);
  T.appear = (list, ms = 600) => Promise.all(list.map((a) => T.fade(a, 1, ms)));
  T.gone = (list, ms = 600) => Promise.all(list.filter((a) => a.el.isConnected && a.el.style.opacity !== "0").map((a) => T.fade(a, 0, ms)));
  T.slide = (a, x, y, ms) => { const x0 = a.x, y0 = a.y; a.x = x; a.y = y - 2; return C.move(a.el, [C.at(a, x0, y0), C.at(a, x, y - 2)], ms, "ease-in-out"); };
  T.walk = async (a, x1, speed) => {
    T.pose(a, "stand", Math.sign(x1 - a.x) || a.d);
    const x0 = a.x, ms = (Math.abs(x1 - x0) / (speed || a.speed)) * 1000;
    C.cycle(a, F.walk0, 4, a.cycle, a.d);
    a.x = x1;
    const ok = await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], Math.max(30, ms));
    if (ok) T.pose(a, "stand");
    return ok;
  };
  T.beat = (ms) => C.wait(ms);
  // little rising marks: steam, a note
  T.rise = (sp, x, y, o) => rise(run, run.stage, S[sp], x, y, { clear: true, ...o });
  T.breathe = (a) => follow(run, a.el, () => {
    if (!shown(a.el)) return;
    const p = actorAt(a.el);
    if (!p) return;
    const K = bones(a.who, a.at);
    const mx = (K.hx + K.b.hw + 1) * 2, my = (K.hy + K.b.hh) * 2;
    rise(run, run.stage, S.breath, p.x + p.d * (mx - a.w / 2 + 2), p.top + my + 4, { up: 6, dx: p.d * 5, ms: 1000, clear: true });
  }, 1500);
  return T;
}

// ---- the kitchen
// The table on its card, the window behind it, the lamp. → places, or null.
function kitchen(X, o = {}) {
  const { T, S, W, ctx, card } = X;
  const long = card.width >= LONG, win = card.width >= SILL, sp = long ? "table" : "short";
  const tw = S[sp].w, group = tw + (win ? 50 : 0);
  const left = Math.round(card.left + Math.max(2, (card.width - group) / 2));
  const y = card.top - (card.cap ? 2 : 0);
  const K = { long, win, y, left, tw, cx: left + tw / 2, top: y - 14 };
  K.back = [];
  if (win) K.window = T.thing("window", "window", left + tw + 25, y - 20, W.window, true);
  if (win) K.back.push(K.window);
  K.sill = { x: left + tw + 25, y: y - 24 };
  K.setTable = () => {
    K.table = T.thing(sp, "table", K.cx, y, 0, true);
    K.back.push(K.table);
  };
  K.put = (name, x, f = 0, dy = 0, as = name) => { const a = T.thing(name, as, x, K.top + dy, f, true); K.back.push(a); return a; };
  K.lamp = (x) => {
    const a = K.put("lamp", x);
    if (lampsLit(ctx) || o.lamp) { X.run.glow(a.el, 46, S.lamp.w / 2, 8); a.el.dataset.lit = "1"; }
    return a;
  };
  return K;
}
const clothes = (X, who) => X.W.indoor(who);
// a thing on the table set to another frame where a hand is on it
const show = (X, a, f) => X.C.pose(a, f, 1);

async function dark(X) {
  const { T, plan } = X, K = kitchen(X);
  const g = T.person("g", "grandfather", clothes(X, "g"), K.left + 30, K.y, "sleep", 1, true);
  T.hold(g, "glasses", "glasses", { dy: -2, dx: 4 });
  K.setTable();
  const cx = K.cx + (K.long ? 12 : 16);
  if (plan.day === "fri") K.put("cover", cx);
  else if (plan.day === "sat") K.put("skins", cx);
  else if (plan.day === "mon") K.put("basket", cx, 5);
  else ["red", "blue", "gold"].forEach((c, i) => K.put(c, cx - 22 + i * 22, 1));
  await $(T.appear([g, ...K.back]));
  await $(T.beat(8500));
  await $(T.gone([g, ...K.back]));
}

// Good Friday: the bun split, toasted and buttered
async function bun(X) {
  const { T } = X, K = kitchen(X), trio = K.long, L = K.left;
  const g = T.person("g", "grandfather", clothes(X, "g"), L + 44, K.y, "flat", 1, true);
  const r = T.person("r", "girl", clothes(X, "r"), L + (trio ? 92 : 88), K.y, "flat", -1, true);
  const b = trio ? T.person("b", "boy", clothes(X, "b"), L + 132, K.y, "flat", -1, true) : null;
  K.setTable();
  K.put("plate", L + 58);
  const first = K.put("bun", L + 58, 0, -3);
  const second = b ? K.put("bun", L + 117, 0, 0) : null;
  const toaster = K.put("toaster", L + 26);
  const everyone = [g, r, ...(b ? [b] : []), ...K.back];
  await $(T.appear(everyone));
  await $(T.beat(1200));
  // he takes the bun from the plate and pulls it apart, top from bottom
  T.pose(g, "reach");
  await $(T.beat(400));
  await $(T.up(g, first, "low", "bun", { dy: -3 }));
  T.pose(g, "work");
  await $(T.beat(1000));
  T.drop(g, "low");
  T.hold(g, "top", "bun", { f: 1, dy: -5 });
  T.hold(g, "low", "bun", { f: 2, which: "bk", dy: -2 });
  T.pose(g, "work2");
  await $(T.beat(1300));
  // into the toaster, one and then the other, each from his hand
  const halves = [];
  const into = async (i, f) => {
    const h = T.down(g, i ? "top" : "low", "half", K.back);
    halves[i] = h;
    toaster.el.parentNode.appendChild(toaster.el);
    await T.slide(h, toaster.x + (i ? -7 : 5), K.top - (i ? 4 : 6), 450);
    return true;
  };
  T.pose(g, "toast1");
  await $(T.beat(600));
  await $(into(0));
  T.pose(g, "work2");
  T.drop(g, "top");
  T.hold(g, "top", "bun", { f: 1, which: "bk", dy: -2 });
  await $(T.beat(300));
  T.pose(g, "toast2");
  await $(T.beat(600));
  await $(into(1));
  T.pose(g, "flat");
  await $(T.beat(2000));
  X.run.fx(toaster.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(2px)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0px)" }], { duration: 400 });
  await $(Promise.all(halves.map((h, i) => T.slide(h, h.x, K.top - (i ? 10 : 12), 300))));
  await $(T.beat(900));
  // the bottom half to the plate, the half with the cross he butters to the very edge
  T.pose(g, "toast1");
  await $(T.beat(300));
  await $(T.up(g, halves[0], "low", "bun", { f: 2, which: "bk", dy: -2 }));
  T.pose(g, "over");
  await $(T.beat(300));
  const low = T.down(g, "low", "lowHalf", K.back);
  await $(T.slide(low, L + 58, K.top - 3, 300));
  T.pose(g, "toast2");
  await $(T.beat(300));
  await $(T.up(g, halves[1], "top", "bun", { f: 1, which: "bk", dy: -2 }));
  T.pose(g, "work");
  const top = g.held.get("top");
  T.hold(g, "knife", "knife", { dy: -4, dx: 2 });
  for (let i = 0; i < 4; i++) {
    T.pose(g, i % 2 ? "work2" : "work");
    if (i === 2) T.frame(top, 3);
    await $(T.beat(450));
  }
  T.drop(g, "knife");
  // the half with the cross for the girl: both hold it a moment
  T.pose(g, "work2");
  T.drop(g, "top");
  T.hold(g, "top", "bun", { f: 3, dy: -2 });
  await $(T.beat(300));
  T.pose(g, "giveS");
  T.pose(r, "giveS");
  const half = T.down(g, "top", "crossHalf", K.back);
  await $(T.slide(half, (T.stage(g).x + T.stage(r).x) / 2, T.stage(r).y + 8, 600));
  await $(T.beat(900));
  const mine = await T.up(r, half, "half", "bun", { f: 3, dy: -2 });
  T.pose(g, "flat");
  T.pose(r, "show");
  await $(T.beat(800));
  // the boy picks out a currant, looks at it, eats it
  let bb = null;
  if (b) {
    T.pose(b, "reach");
    await $(T.beat(400));
    await $(T.up(b, second, "bun", "bun", { dy: -3 }));
    T.pose(b, "work");
    T.drop(b, "bun");
    bb = T.hold(b, "bun", "bun", { f: 0, which: "bk", dy: -4 });
  }
  for (const f of [3, 4, 4, 5]) {
    T.frame(mine, f);
    T.pose(r, "mouth");
    await $(T.beat(550));
    T.pose(r, "show");
    await $(T.beat(650));
  }
  T.drop(r, "half");
  T.pose(r, "flat");
  if (b) {
    T.hold(b, "currant", "currant", { dy: -3 });
    T.pose(b, "show");
    await $(T.beat(2200));
    T.pose(b, "mouth");
    await $(T.beat(500));
    T.drop(b, "currant");
    await $(T.beat(900));
    T.pose(b, "work");
  }
  await $(T.beat(1000));
  await $(T.gone([g, r, ...(b ? [b] : []), ...K.back]));
  return bb;
}

// Good Friday's afternoon and night: still
async function quiet(X) {
  const { T, ctx } = X, K = kitchen(X);
  const gx = K.cx - (K.long ? 36 : 22), rx = K.cx + (K.long ? 36 : 22);
  const g = T.person("g", "grandfather", clothes(X, "g"), gx, K.y, "flat", 1, true);
  const r = T.person("r", "girl", clothes(X, "r"), rx, K.y, "flat", -1, true);
  K.setTable();
  K.put("plate", K.cx);
  const buns = [-10, 10].map((dx) => K.put("bun", K.cx + dx, 0, -3));
  if (ctx.phase === "night") K.lamp(K.left + 6);
  await $(T.appear([g, r, ...K.back]));
  await $(T.beat(2500));
  for (const [i, a] of [g, r].entries()) {
    T.pose(a, "reach");
    await $(T.beat(400));
    await $(T.up(a, buns[i], "bun", "bun", { dy: -3 }));
    T.pose(a, "work");
    await $(T.beat(900));
  }
  for (const f of [0, 4, 5]) {
    for (const a of [g, r]) { T.frame(a.held.get("bun"), f); T.pose(a, "mouth"); }
    await $(T.beat(800));
    for (const a of [g, r]) T.pose(a, "work");
    await $(T.beat(1600));
  }
  await $(T.gone([g, r, ...K.back]));
}

// Saturday: an egg wrapped in onion skins
async function wrap(X) {
  const { T } = X, K = kitchen(X), trio = K.long, L = K.left;
  const gx = L + (trio ? 52 : 36), ex = gx + 22;
  const g = T.person("g", "grandfather", clothes(X, "g"), gx, K.y, "flat", 1, true);
  const r = T.person("r", "girl", clothes(X, "r"), ex + (trio ? 16 : 17), K.y, "flat", -1, true);
  const b = trio ? T.person("b", "boy", clothes(X, "b"), L + 148, K.y, "flat", -1, true) : null;
  K.setTable();
  const bowl = K.put("eggbowl", gx - 29, eggsAt("wrap", "start", "bowl"));
  K.put("skins", trio ? L + 118 : L + 88);
  const all = [g, r, ...(b ? [b] : []), ...K.back];
  await $(T.appear(all));
  await $(T.beat(1000));
  // he takes a white egg from the bowl and lays it down
  T.pose(g, "behindT");
  await $(T.beat(500));
  show(X, bowl, eggsAt("wrap", "take", "bowl"));
  T.hold(g, "egg", "egg", { f: 0, which: "bk", dy: -4 });
  await $(T.beat(500));
  T.pose(g, "work2");
  T.drop(g, "egg");
  T.hold(g, "egg", "egg", { f: 0, dy: -4 });
  await $(T.beat(400));
  T.pose(g, "reach");
  await $(T.beat(300));
  const egg = T.down(g, "egg", "egg", K.back);
  await $(T.slide(egg, ex, K.top, 300));
  T.pose(g, "flat");
  await $(T.beat(400));
  for (let n = 1; n <= 3; n++) {
    T.pose(r, "side");
    await $(T.beat(300));
    T.hold(r, "leaf", "skin", { which: "bk", dy: -3 });
    await $(T.beat(500));
    T.pose(r, "work");
    T.drop(r, "leaf");
    T.hold(r, "leaf", "skin", { dy: -3 });
    await $(T.beat(500));
    T.pose(r, "reach");
    await $(T.beat(400));
    T.drop(r, "leaf");
    show(X, egg, n);
    await $(T.beat(600));
  }
  T.pose(r, "flat");
  // thread round it
  T.pose(g, "reach");
  T.hold(g, "thread", "thread", { dy: -3, dx: 4 });
  for (let i = 0; i < 6; i++) {
    T.pose(g, i % 2 ? "work2" : "reach");
    await $(T.beat(500));
  }
  show(X, egg, 4);
  T.drop(g, "thread");
  await $(T.beat(300));
  // his finger on the thread, her knot round it
  T.pose(g, "fing");
  T.hold(g, "finger", "finger", { dx: 8, dy: 1 });
  await $(T.beat(1000));
  T.pose(r, "tie");
  await $(T.beat(900));
  const knot = T.thing("knot", "knot", ex + 1, K.top - 13, 0, true);
  K.back.push(knot);
  await $(T.fade(knot, 1, 600));
  await $(T.beat(900));
  T.drop(g, "finger"); // he pulls his finger out
  T.pose(g, "flat");
  await $(T.beat(500));
  T.pose(r, "flat");
  if (b) {
    T.pose(b, "reach");
    await $(T.beat(500));
    T.hold(b, "skin", "skin", { dy: -3 });
    T.pose(b, "nose");
    await $(T.beat(1800));
    T.pose(r, "slaughS");
  }
  await $(T.beat(3500));
  await $(T.gone([g, r, ...(b ? [b] : []), ...K.back]));
}

// Saturday: the pot, the spoon, the veins
async function boil(X) {
  const { T } = X, K = kitchen(X), L = K.left + (K.long ? 40 : 14);
  const g = T.person("g", "grandfather", clothes(X, "g"), L, K.y, "flat", 1, true);
  const r = T.person("r", "girl", clothes(X, "r"), L + 87, K.y, "flat", -1, true);
  K.setTable();
  const pot = K.put("pot", L + 27, eggsAt("boil", "start", "pot"));
  K.put("plate", L + 57);
  await $(T.appear([g, r, ...K.back]));
  const steam = async (x, y, n, ms) => { for (let i = 0; i < n; i++) { T.rise("steam", x + (i % 3) * 7 - 7, y, { up: 22, ms: 1600 }); await $(T.beat(ms)); } return true; };
  await $(steam(pot.x, K.top - 24, 6, 450));
  // into the pot with the spoon, and out with an egg
  T.pose(g, "dip");
  T.hold(g, "spoon", "spoon", { dx: 12 });
  await $(T.beat(900));
  show(X, pot, eggsAt("boil", "spoon", "pot"));
  T.hold(g, "egg", "egg", { f: 4, dx: 22, dy: -5 });
  await $(T.beat(600));
  T.pose(g, "lift");
  await $(T.beat(1000));
  T.pose(g, "over");
  await $(T.beat(700));
  const egg = T.down(g, "egg", "egg", K.back);
  await $(T.slide(egg, L + 57, K.top - 2, 350));
  T.drop(g, "spoon");
  T.pose(g, "flat");
  // they wait until it has stopped steaming
  await $(steam(egg.x, K.top - 16, 5, 600));
  await $(T.beat(1800));
  // she peels: gold and veins from the first skin off
  for (const [i, f] of [9, 10, 5].entries()) {
    T.pose(r, "peelR");
    await $(T.beat(600));
    show(X, egg, f);
    T.hold(r, "leaf", "skin", { dy: -3 });
    T.pose(r, "work2");
    await $(T.beat(700));
    T.pose(r, "work");
    T.down(r, "leaf", "leaf", K.back);
    await $(T.beat(200 + i * 100));
  }
  T.pose(r, "flat");
  await $(T.beat(600));
  // cheek to cheek over it
  await $(Promise.all([T.slide(g, egg.x - 17, K.y, 700), T.slide(r, egg.x + 14, K.y, 700)]).then((l) => l.every(Boolean)));
  T.pose(g, "lean");
  T.pose(r, "lean");
  g.el.dataset.cheek = "1";
  const seen = [0, 1].map((i) => { const K2 = bones("g", "lean"), x = (K2.hx + K2.b.hw - 5 + i * 3 + 1) * 2, y = (K2.hy + 3 + 1) * 2; return wearFrame(g.el, X.S.glint, x, y, "reflect"); });
  await $(T.beat(4500));
  seen.forEach((s) => s.remove());
  await $(T.gone([g, r, ...K.back]));
}

// Saturday night: the eggs rubbed with a buttered cloth
async function polish(X) {
  const { T } = X, K = kitchen(X, { lamp: true }), L = K.left;
  const g = T.person("g", "grandfather", clothes(X, "g"), L + 22, K.y, "flat", 1, true);
  K.setTable();
  const basket = K.put("basket", L + 72, eggsAt("polish", "start", "basket"));
  const plate = K.put("eggPlate", L + 28, eggsAt("polish", "start", "plate"));
  // the short table has no room for the lamp: its light alone falls on it
  if (K.long) K.lamp(L + 122);
  else X.run.glow(K.table.el, 60, K.tw / 2, -16);
  await $(T.appear([g, ...K.back]));
  await $(T.beat(800));
  T.pose(g, "reach");
  await $(T.beat(500));
  show(X, plate, eggsAt("polish", "take5", "plate"));
  T.hold(g, "egg", "marble", { dy: -4, dx: -4 });
  await $(T.beat(300));
  T.pose(g, "work");
  T.drop(g, "egg");
  T.hold(g, "egg", "marble", { which: "bk", dy: -3, dx: 4 });
  T.hold(g, "cloth", "cloth", { dy: -3 });
  for (let i = 0; i < 6; i++) { T.pose(g, i % 2 ? "work2" : "work"); await $(T.beat(450)); }
  T.drop(g, "cloth");
  const sh = T.hold(g, "shine", "shine", { which: "bk", dy: -9, dx: 6 });
  await $(T.beat(700));
  T.drop(g, "shine");
  // into the basket, in his hand
  T.drop(g, "egg");
  T.hold(g, "egg", "marble", { dy: -3 });
  T.pose(g, "put");
  g.held.get("egg").dx = 9;
  T.pose(g, "put");
  await $(T.beat(800));
  const fifth = T.down(g, "egg", "egg", K.back);
  await $(T.slide(fifth, basket.x + 6, K.top - 7, 500));
  show(X, basket, eggsAt("polish", "put5", "basket"));
  fifth.el.remove();
  await $(T.beat(900));
  T.pose(g, "grab");
  await $(T.beat(500));
  show(X, plate, eggsAt("polish", "take6", "plate"));
  T.hold(g, "egg", "marble", { dy: -4, dx: -4 });
  await $(T.beat(400));
  T.pose(g, "lamp");
  await $(T.beat(2500));
  if (K.win) {
    // to the window sill, a step, and set apart there
    T.pose(g, "stand");
    await $(T.walk(g, K.sill.x - 30, 60));
    T.pose(g, "give");
    await $(T.beat(600));
    const last = T.down(g, "egg", "sillEgg", K.back);
    await $(T.slide(last, K.sill.x - 6, K.sill.y, 400));
    T.pose(g, "stand");
  } else {
    T.pose(g, "pocket");
    await $(T.beat(500));
    T.drop(g, "egg");
  }
  await $(T.beat(2500));
  await $(T.gone([g, ...K.back]));
  return sh;
}

// Sunday: the foil egg behind his back
async function give(X) {
  const { T } = X, K = kitchen(X), trio = K.long, y = K.y, L = K.left;
  K.setTable();
  const blue = trio ? K.put("blue", L + 14, 1) : null;
  await $(T.appear([...K.back]));
  const gx = L + (trio ? 66 : 46);
  const g = T.person("g", "grandfather", clothes(X, "g"), gx, y, "behind", -1, true);
  // behind his back: under the figure, so that it shows only past his back
  const behind = () => { const t = T.hold(g, "gift", "red", { f: 1, dx: -3 }); g.el.fl.prepend(t.el); return t; };
  const hidden = behind();
  const r = trio ? T.person("r", "girl", clothes(X, "r"), gx + 52, y, "stand", -1, true) : null;
  const b = T.person("b", "boy", clothes(X, "b"), gx + (trio ? 88 : 52), y, "stand", -1, true);
  await $(T.appear([g, b, ...(r ? [r] : [])]));
  await $(T.beat(700));
  if (r) {
    await $(T.walk(r, gx + 38, 50));
    T.pose(r, "look", -1);
    await $(T.beat(700));
    T.pose(g, "behind", 1);
    await $(T.beat(1400));
    await $(T.walk(r, gx - 36, 70));
    T.pose(r, "look", 1);
    await $(T.beat(700));
  }
  T.pose(g, "behind", -1);
  await $(T.beat(1400));
  // the boy simply goes up behind him and takes it
  await $(T.walk(b, gx + 30, 45));
  T.pose(b, "give", -1);
  await $(T.beat(900));
  T.drop(g, "gift");
  T.hold(b, "gift", "red", { f: 1, dx: 3 });
  await $(T.beat(700));
  await $(T.walk(b, gx + 44, 30));
  T.pose(b, "both", -1);
  T.pose(g, "look", 1);
  await $(T.beat(800));
  T.pose(g, "laugh", 1); T.pose(b, "laugh", -1); if (r) T.pose(r, "laugh", 1);
  await $(T.beat(1800));
  if (r) {
    // and there is one for the girl too
    T.pose(g, "give", -1);
    T.pose(r, "give", -1);
    await $(T.beat(600));
    await $(T.up(r, blue, "other", "blue", { f: 1, ms: 300 }));
    await $(T.beat(400));
    T.pose(r, "both", 1);
    T.pose(g, "laugh", -1);
  }
  T.pose(b, "both", -1);
  await $(T.beat(3000));
  await $(T.gone([g, b, ...(r ? [r] : []), ...K.back]));
  return hidden;
}

// Sunday: the chocolate egg broken and shared
async function share(X) {
  const { T, W } = X, K = kitchen(X);
  const gx = K.cx - (K.long ? 46 : 30), bx = K.cx + (K.long ? 40 : 30);
  const g = T.person("g", "grandfather", clothes(X, "g"), gx, K.y, "flat", 1, true);
  const b = T.person("b", "boy", clothes(X, "b"), bx, K.y, "flat", -1, true);
  K.setTable();
  T.pose(b, "show");
  const egg = T.hold(b, "egg", "red", { f: 1, dy: -6 });
  await $(T.appear([g, b, ...K.back]));
  await $(T.beat(1000));
  // both hands: the foil turned down from the chocolate
  T.pose(b, "open");
  await $(T.beat(900));
  T.frame(egg, 2);
  await $(T.beat(1600));
  for (let i = 0; i < 2; i++) {
    T.pose(b, "knock");
    await $(T.beat(500));
    T.pose(b, "reach");
    await $(T.beat(350));
  }
  const hit = T.spot(b, egg), py = K.top;
  const marks = () => {
    if (!W.hot) return;
    b.el.dataset.soft = "1";
    wearFrame(b.el, X.S.choc, 21, 20, "chocf");
    wearFrame(b.el, X.S.choc, 20, 28, "chocbk");
    K.back.push(T.thing("choc", "smear", hit.x - 6, K.top + 3, 0));
  };
  const wrapper = T.thing("red", "foil", K.cx + (K.long ? 34 : 24), py, 3);
  // large, middle, small
  const pieces = [0, 1, 2].map((f) => T.thing("piece", "piece", hit.x + [-18, -34, 0][f], py, f));
  if (W.hot) pieces.forEach((p) => { p.el.sq.style.cssText = "transform-origin:50% 100%;transform:scale(1.15,.7)"; });
  K.back.push(wrapper, ...pieces);
  T.drop(b, "egg");
  T.pose(b, "flat");
  marks();
  await $(T.beat(1200));
  // sorted by size, the largest nearest the grandfather
  const k = K.long ? 1 : 0.8;
  for (const [i, p] of pieces.entries()) {
    T.pose(b, "reach");
    await $(T.slide(p, K.cx + Math.round([-26, -3, 17][i] * k), py, 700));
    T.pose(b, "flat");
    await $(T.beat(400));
  }
  await $(T.beat(1600));
  const big = pieces[0];
  T.pose(g, "reach");
  T.pose(b, "lean");
  await $(T.beat(600));
  await $(T.up(g, big, "piece", "piece", { f: 0, dy: -2, ms: 500 }));
  T.pose(b, "flat");
  T.pose(g, "show");
  T.pose(b, "lean"); // he looks at it a little too long
  await $(T.beat(2200));
  T.pose(g, "work");
  await $(T.beat(500));
  T.drop(g, "piece");
  T.hold(g, "left", "piece", { f: 2, dx: -5, dy: -2, which: "bk" });
  T.hold(g, "right", "piece", { f: 1, dx: 4, dy: -2 });
  await $(T.beat(1100));
  T.pose(g, "over");
  const back = T.down(g, "right", "half", K.back);
  await $(T.slide(back, hit.x, py, 700));
  T.pose(g, "work");
  T.pose(b, "reach");
  await $(T.beat(300));
  await $(T.up(b, back, "half", "piece", { f: 1 }));
  T.pose(b, "show");
  await $(T.beat(800));
  T.pose(b, "mouth"); T.pose(g, "slaughS");
  await $(T.beat(2500));
  await $(T.gone([g, b, ...K.back]));
  return egg;
}

// ---- the garden
async function hunt(X) {
  const { T, W, card, D } = X, y = card.top - (card.cap ? 2 : 0), later = (D.st.hunts || 0) > 0;
  diaryMark(D, "hunts", (D.st.hunts || 0) + 1);
  const L = card.left + 4, R = card.left + card.width - 4, w = R - L;
  const u = (k) => Math.round(L + w * k);
  const spots = later ? [u(0.36), u(0.56), u(0.8)] : [u(0.16), u(0.5), u(0.82)];
  const eggs = [0, 1].map((i) => T.thing(["red", "blue"][i], "egg", spots[i] + 7, y, 1, true));
  // the third: lying in the grass under the cap, later upright behind the can
  eggs.push(T.thing(later ? "gold" : "lay", "egg", spots[2], later ? y : y - 1, later ? 1 : 0, true));
  const front = [0, 1].map((i) => T.thing("daffodils", "daffodils", spots[i] - 8, y, W.wind ? 2 : 0, true));
  eggs.forEach((e, i) => { if (i < 2) { e.el.parentNode.appendChild(e.el); front[i].el.parentNode.appendChild(front[i].el); } });
  const tuft = later ? null : T.thing("tuft", "tuft", spots[2], y, 0, true);
  const cover = later ? T.thing("can", "can", spots[2] - 4, y, 0, true) : T.thing("capS", "cap", spots[2], y - 9, 0, true);
  const more = [0.04, 0.66, 0.97].map((k) => T.thing("daffodils", "daffodils", u(k), y, W.wind ? 2 : 0, true));
  const set = [...eggs, ...front, ...(tuft ? [tuft] : []), cover, ...more];
  const glint = T.thing("shine", "glint", spots[0] + 12, y - 14, 0, true);
  await $(T.appear(set));
  const r = T.person("r", "girl", W.wear("r"), L + 14, y, "stand", 1, true);
  const b = T.person("b", "boy", W.wear("b"), R - 14, y, "stand", -1, true);
  await $(T.appear([r, b]));
  await $(T.fade(glint, 1, 300));
  T.fade(glint, 0, 900).catch(() => {});
  // the girl finds the first at once
  await $(T.walk(r, spots[0] - 10, 55));
  T.pose(r, "bend", 1);
  await $(T.beat(700));
  await $(T.up(r, eggs[0], "egg", "red", { f: 1 }));
  T.pose(r, "high");
  await $(T.beat(1100));
  T.pose(r, "both");
  // he walks past the second three times
  const ex = eggs[1].x;
  for (const [i, x] of [ex - 34, ex + 40, ex - 34].entries()) {
    await $(T.walk(b, x, 62));
    if (i === 1) await $(T.walk(r, Math.min(ex - 62, r.x + 10), 40));
  }
  T.pose(r, "wait", 1);
  T.rise("note", r.x + 14, y - 40, { up: 18, ms: 1400 });
  await $(T.beat(700));
  T.rise("note", r.x + 18, y - 40, { up: 18, ms: 1400 });
  await $(T.walk(b, ex - 15, 40));
  T.pose(b, "bend", 1);
  await $(T.beat(800));
  await $(T.up(b, eggs[1], "egg", "blue", { f: 1 }));
  T.pose(b, "high");
  await $(T.beat(1200));
  T.pose(b, "both");
  // the third: under the grandfather's cap (later behind the watering can)
  const who = later ? r : T.person("g", "grandfather", capless(X), R - 16, y, "stand", -1, true);
  if (!later) {
    await $(T.appear([who]));
    await $(T.walk(who, spots[2] + 21, 40));
    T.pose(who, "bend", -1);
    await $(T.beat(700));
    await $(T.up(who, cover, "cap", "capS"));
    await $(T.beat(900));
    T.pose(who, "cap", -1);
    await $(T.beat(800));
    T.drop(who, "cap");
    X.C.swap(who, X.S[sheetName("g", W.wear("g"), W.wind ? 1 : 0)]);
    T.pose(who, "laugh", -1);
  } else {
    // her own egg set down in the grass first, then the one behind the can
    await $(T.walk(r, spots[2] + 46, 55));
    T.pose(r, "bend", -1);
    await $(T.beat(500));
    const mine = T.down(r, "egg", "egg", set);
    await $(T.slide(mine, mine.x, y, 250));
    await $(T.walk(r, spots[2] + 24, 30));
    T.pose(r, "bend", -1);
    await $(T.beat(700));
    await $(T.up(r, eggs[2], "egg", "gold", { f: 1, ms: 500 }));
    T.pose(r, "high", -1);
  }
  await $(T.beat(2500));
  await $(T.gone([r, b, ...(later ? [] : [who]), ...set]));
}

// ---- the bank
// Its shape: high at the left end, flat at the right. height(u) px above the card at u px from the left.
function slopeOf(width, room, low) {
  const w = Math.round(width), hb = Math.max(22, Math.min(low ? 36 : 56, room - (low ? 48 : 52)));
  const top = low ? 40 : 84, flat = low ? 56 : 92, run = Math.max(40, w - top - flat), foot = 5;
  const height = (u) => (u <= top ? hb : u >= top + run ? foot : Math.round(foot + (hb - foot) * (1 - (u - top) / run) ** 1.4));
  // the far side of the bank, a step higher, where the back row stands
  const far = (u) => height(u) + Math.round(14 * Math.max(0, Math.min(1, (top + run - u) / (run * 0.25))));
  return { w, hb, top, run, flat, foot, height, far };
}
const RISE = 18; // px of the picture above the near side's height
function bankSvg(P, W, lines = []) {
  let s = "", grass = W.snow ? "#eef3f8" : "#5aa845", edge = W.snow ? "#b9c8da" : "#3d7d32", tuft = W.snow ? "#5f9a52" : "#86c95c", back = W.snow ? "#d9e3ee" : "#468a38";
  const H = P.hb + RISE;
  for (let u = 0; u < P.w; u += 4) {
    const f = P.far(u + 2), h = P.height(u + 2);
    if (f > h) s += `<rect x="${u}" y="${H - f - 2}" width="4" height="${f - h + 2}" fill="${back}"/><rect x="${u}" y="${H - f - 2}" width="4" height="2" fill="${edge}"/>`;
    s += `<rect x="${u}" y="${H - h - 2}" width="4" height="${h + 2}" fill="${grass}"/><rect x="${u}" y="${H - h - 2}" width="4" height="2" fill="${edge}"/>`;
    for (let k = 0; k < 3; k++) {
      const n = (u * 7 + k * 53) % 41, y = H - h + 3 + ((u + k * 17) % Math.max(3, h - 3));
      if (n < 12 && y < H - 1) s += `<rect x="${u}" y="${y}" width="2" height="4" fill="${tuft}"/>`;
    }
  }
  return `<svg width="${P.w}" height="${H}" viewBox="0 0 ${P.w} ${H}" shape-rendering="crispEdges" style="display:block">${s}${lines.join("")}</svg>`;
}
function bankFor(X, low) {
  const { run, card, W } = X, st = run.eg;
  const P = slopeOf(card.width, card.room, low);
  if (!st.bank || st.bank.dead || st.bankEl !== card.el) {
    if (st.bank && !st.bank.dead) DECOR.retire(st.bank);
    st.bankEl = card.el;
    st.bank = run.decorate({
      id: "bank", zone: "top", inset: 0, sink: 2, h: P.hb + RISE, data: { W, lines: [], low },
      pick: onCardEl(card.el),
      draw: (box) => { const Q = slopeOf(box.w, box.card.room, box.data.low); box.el.innerHTML = bankSvg(Q, box.data.W, box.data.lines); },
      grow: (box) => fadeIn(box, 700), leave: fadeOut,
    });
  } else { st.bank.data.W = W; st.bank.data.lines = []; st.bank.data.low = low; DECOR.redraw(st.bank); }
  const x0 = card.left, y0 = card.top - (card.cap ? 2 : 0);
  P.x = (u) => x0 + u;
  P.y = (u) => y0 - P.height(u);
  P.ground = y0;
  // the line an egg leaves in wet grass or snow, drawn behind it as it goes; off: px below the surface
  P.line = (from, to, off, ms) => {
    const H = P.hb + RISE, pts = [];
    const at = (u) => `${Math.round(u)},${Math.min(H - 3, H - P.height(u) + off(u))}`;
    for (let u = from; u < to; u += 6) pts.push(at(u));
    pts.push(at(to));
    const poly = `<polyline data-track="1" points="${pts.join(" ")}" fill="none" stroke="${W.snow ? "#7fa3c4" : "#f2fff4"}" stroke-width="2"/>`;
    st.bank.data.lines.push(poly);
    const box = [...(st.bank.boxes?.values() || [])][0], svg = box && box.el.querySelector("svg");
    if (!svg) return;
    svg.insertAdjacentHTML("beforeend", poly);
    const el = svg.lastElementChild;
    el.setAttribute("pathLength", "100");
    el.setAttribute("stroke-dasharray", "100 100");
    run.fx(el, [{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], { duration: ms, easing: ROLL, fill: "backwards" });
  };
  return P;
}
const ROLL = "cubic-bezier(.35,.1,.6,1)";
// along the bank from where it stands to u (run: arms up; carry: with the basket)
async function climbTo(X, a, P, u1, speed, running, carry) {
  const { C, T } = X, u0 = a.x - P.x(0), d = Math.sign(u1 - u0) || a.d, n = Math.max(2, Math.ceil(Math.abs(u1 - u0) / 14));
  const held = X.W.storm && a.who === "g", still = held ? "cap" : carry ? "carry" : "stand";
  if (held) a.el.dataset.capHeld = "1";
  T.pose(a, still, d);
  C.cycle(a, running ? F.run0 : held ? F.kwalk0 : carry ? F.cwalk0 : F.walk0, running ? 2 : 4, running ? 300 : a.cycle, d);
  const kf = [];
  for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; kf.push(C.at(a, P.x(u), P.y(u))); }
  a.x = P.x(u1);
  a.y = P.y(u1);
  const ok = await C.move(a.el, kf, (Math.abs(u1 - u0) / speed) * 1000);
  if (ok) T.pose(a, still);
  return ok;
}
const trio = (X, P, us, pose, dir, hidden) => ["g", "r", "b"].map((w, i) => (us[i] == null ? null : X.T.person(w, { g: "grandfather", r: "girl", b: "boy" }[w], X.W.wear(w), P.x(us[i]), P.y(us[i]), pose, dir, hidden)));
const fogOver = (X, P) => {
  if (!X.W.fog) return null;
  const el = document.createElement("div");
  el.dataset.fog = "1";
  el.style.cssText = `position:absolute;left:0;top:0;width:120px;height:${P.hb + 30}px;background:linear-gradient(90deg,rgba(196,204,214,.92),rgba(196,204,214,0));transform:translate(${Math.round(P.x(0))}px,${Math.round(P.ground - P.hb - 28)}px)`;
  X.run.stage.appendChild(el);
  return el;
};
const capHeld = (X, g) => { if (X.W.storm) { X.T.pose(g, "cap"); g.el.dataset.capHeld = "1"; } };
// daffodils in the grass of the bank
const clumps = (X, P, low) => (low ? [20] : [34, P.top + P.run * 0.45]).map((u) => X.T.thing("daffodils", "daffodils", P.x(u), P.ground + 1, X.W.wind ? 2 : 0, true));

// Monday early: up the empty slope
async function climb(X) {
  const { T, card } = X, low = card.width < SLOPE_W, P = bankFor(X, low);
  await $(T.beat(800));
  const flowers = clumps(X, P, low);
  await $(T.appear(flowers));
  const us = [P.w - 20, P.w - 62, P.w - 104];
  const [g, r, b] = trio(X, P, us, "stand", -1, true);
  T.pose(r, "carry", -1);
  T.hold(r, "basket", "carried", { dy: 9 });
  capHeld(X, g);
  await $(T.appear([g, r, b]));
  await $(T.beat(400));
  await $(Promise.all([g, r, b].map((a, i) => climbTo(X, a, P, 102 - i * 44, 40, false, a === r))).then((l) => l.every(Boolean)));
  [g, b].forEach((a) => T.pose(a, a === g && X.W.storm ? "cap" : "stoopLook", 1));
  T.pose(r, "carry", 1);
  await $(T.beat(1500));
  T.pose(b, "bend", 1);
  await $(T.beat(400));
  T.pose(b, "seat", 1);
  await $(T.beat(3500));
  const fog = fogOver(X, P);
  await $(T.gone([g, r, b, ...flowers]));
  fog && fog.remove();
}

// an egg let go at u0: rolls and hops down to u1. o: aslant, ms, n (which)
async function rollEgg(X, P, egg, u0, u1, o = {}) {
  const { C, W } = X, n = 18, kf = [], off = (u) => (o.aslant ? Math.round(Math.max(0, Math.min(P.height(u) - 4, ((u - u0) / Math.max(1, u1 - u0)) * 26))) : 0);
  for (let i = 0; i <= n; i++) {
    const u = u0 + (u1 - u0) * i / n, hop = i && i < n && i % 3 === 1 && !W.rain ? 7 : 0;
    kf.push(C.at(egg, P.x(u), P.y(u) + off(u) - hop));
  }
  if (!W.rain) X.run.loop(egg.strips[0], egg.w, 500, 4);
  if (W.rain || W.snow) P.line(u0, u1, (u) => off(u) + 1 + (o.n || 0) * 3, o.ms || 3200);
  const ok = await C.move(egg.el, kf, o.ms || 3200, ROLL);
  egg.strips[0].getAnimations().forEach((a) => a.cancel());
  egg.x = P.x(u1);
  egg.y = P.y(u1) + off(u1);
  C.place(egg, egg.x, egg.y);
  return ok;
}

// Monday: the rolling
async function roll(X) {
  const { T, C, W, card } = X, low = card.width < SLOPE_W, P = bankFor(X, low);
  const shoe = P.w - 38;
  // the watchers: some on the far side of the bank, some on the near one
  const n = low ? 1 : W.crowd;
  const places = [[P.top + P.run * 0.2, 1], [P.top + P.run * 0.45, 1], [P.top + P.run * 0.66, 1], [P.top + P.run * 0.32, 0], [P.top - 34, 0], [P.top + P.run * 0.56, 0]];
  const behind = [], before = [];
  const order = n === 2 ? [0, 3] : n === 4 ? [0, 1, 3, 4] : n === 6 ? [0, 1, 2, 3, 4, 5] : [1];
  const flowers = clumps(X, P, low);
  const crowd = order.map((i) => {
    const [u, back] = places[i], who = `c${i % 4}`;
    const a = T.person(who, "watcher", W.hot && !W.rain ? "hot" : W.snow ? "hat" : W.rain ? "hood" : "out", P.x(u), back ? P.ground - P.far(u) + 2 : P.ground, "stand", u < P.w / 2 ? 1 : -1, true);
    a.el.dataset.side = back ? "far" : "near";
    a.u = u;
    (back ? behind : before).push(a);
    return a;
  });
  await $(T.appear([...flowers, ...crowd]));
  const basket = T.thing("basket", "basket", P.x(low ? 14 : 92), P.y(low ? 14 : 92) + 3, low ? 4 : eggsAt("roll", "start", "basket"), true);
  const [g, r, b] = trio(X, P, [shoe + 14, low ? null : 54, low ? 44 : 14], "stand", 1, true);
  if (g) T.pose(g, "stand", -1);
  capHeld(X, g);
  const kids = [r, b].filter(Boolean);
  const hands = kids.flatMap((a) => {
    T.pose(a, "both", 1);
    return low ? [T.hold(a, "e1", "marble", { dy: -2 })] : [T.hold(a, "e1", "marble", { dy: -3 }), T.hold(a, "e2", "marble", { which: "bk", dy: -3, dx: -3 })];
  });
  await $(T.appear([g, ...kids, basket]));
  const fog = fogOver(X, P);
  await $(T.beat(2200));
  // they let go
  const eggs = [];
  const from = (a) => a.x - P.x(0) + 14;
  const goals = low ? [shoe] : [P.w - 8, shoe - 46, shoe - 78, shoe];
  const starts = low ? [from(b)] : [from(r), from(r) - 6, from(b), from(b) - 6];
  kids.forEach((a) => { T.pose(a, "bend", 1); });
  await $(T.beat(350));
  const rolls = goals.map((u1, i) => {
    const owner = low ? b : i < 2 ? r : b, key = low || i % 2 === 0 ? "e1" : "e2";
    return C.wait(i * 260).then((ok) => {
      if (!ok) return false;
      T.drop(owner, key);
      const egg = T.thing("marble", "egg", P.x(starts[i]), P.y(starts[i]), 0);
      egg.el.dataset.n = i;
      eggs[i] = egg;
      return rollEgg(X, P, egg, starts[i], u1, { aslant: W.storm, ms: 3000 + i * 260, n: i });
    });
  });
  crowd.forEach((a) => T.pose(a, "look", -1));
  await $(T.beat(1400));
  // after them, arms up
  const stop = low ? [null, shoe - 26] : [shoe - 66, shoe - 28];
  const chase = kids.map((a) => (async () => {
    const u = low ? stop[1] : stop[a === r ? 0 : 1];
    if (!(await climbTo(X, a, P, u, a === r ? 74 : 62, true))) return false;
    T.pose(a, W.rain ? "slaugh" : "up", 1);
    return true;
  })());
  // heads turn from the top to the bottom
  await $(T.beat(900));
  crowd.forEach((a) => T.pose(a, "stand", 1));
  await $(T.beat(1100));
  crowd.forEach((a) => T.pose(a, "look", 1));
  await $(Promise.all([...rolls, ...chase]).then((l) => l.every(Boolean)));
  // the grandfather stands very still beside the boy's last egg
  T.pose(g, W.storm ? "cap" : "look", -1);
  const last = eggs[eggs.length - 1];
  g.el.dataset.still = "1";
  await $(T.beat(3000));
  // the boy picks it up and looks at the crack
  if (W.rain) T.pose(b, "stand", 1);
  await $(climbTo(X, b, P, shoe - 20, 30));
  T.pose(b, "bend", 1);
  await $(T.beat(800));
  last.el.remove();
  const mine = T.hold(b, "egg", "crack", { dy: -2 });
  T.pose(b, "chin", 1);
  await $(T.beat(2600));
  // and shows it to everyone in the row
  await $(climbTo(X, b, P, shoe - 26, 30));
  for (const d of [-1, 1, -1]) {
    T.pose(b, "high", d);
    crowd.forEach((a) => T.pose(a, "look", Math.sign(b.x - a.x) || 1));
    await $(T.beat(1300));
  }
  await $(T.gone([...crowd, g, ...kids, basket, ...flowers, ...eggs.filter(Boolean)]));
  fog && fog.remove();
  return mine && hands;
}

// Monday evening: peeling at the foot of the slope
async function gather(X) {
  const { T, C, W, card } = X, low = card.width < SLOPE_W, P = bankFor(X, low);
  const foot = P.w - P.flat;
  const flowers = low ? [] : clumps(X, P, low).slice(0, 1);
  const g = T.person("g", "grandfather", W.wear("g"), P.x(P.w - 14), P.ground, "seat", -1, true);
  const r = low ? null : T.person("r", "girl", W.wear("r"), P.x(foot - 6), P.ground, "seat", 1, true);
  const b = T.person("b", "boy", W.wear("b"), P.x(low ? foot - 16 : foot - 74), P.ground, "seat", 1, true);
  const who = r || b;
  const basket = T.thing("basket", "basket", who.x - 32, P.ground + 1, eggsAt("gather", "start", "basket"), true);
  const spare = T.thing("crack", "egg", g.x + 14, P.ground, 0, true);
  const all = [...flowers, g, ...(r ? [r] : []), b, basket, spare];
  const peelers = [g, ...(r ? [r] : []), b];
  peelers.forEach((a) => { T.hold(a, "egg", "crack", { dy: -2 }); });
  await $(T.appear(all));
  await $(T.beat(1200));
  // the cap comes off, and lies upside down for the shells
  T.pose(g, "capOff");
  await $(T.beat(500));
  T.hold(g, "cap", "capS", { dx: -11, dy: 2 });
  C.swap(g, X.S[sheetName("g", capless(X), W.wind ? 1 : 0)]);
  await $(T.beat(700));
  T.pose(g, "sroll");
  await $(T.beat(400));
  const cx = low ? (g.x + b.x) / 2 + 2 : g.x - 30;
  const cap = T.thing("capUp", "cap", g.held.get("cap") ? T.spot(g, g.held.get("cap")).x : cx, P.ground + 1, 0, true);
  all.push(cap);
  T.drop(g, "cap");
  cap.el.style.opacity = "1";
  await $(T.slide(cap, cx, P.ground + 1, 300));
  T.pose(g, "seat");
  await $(T.beat(400));
  let inCap = 0;
  const peel = async (a) => {
    T.pose(a, "peel");
    for (let k = 0; k < 2; k++) {
      await T.beat(500);
      const h = T.stage(a, "f");
      C.toss(X.S.shell, 0, { x: h.x, y: h.y }, { x: cap.x, y: P.ground - 8 }, 40, 700).catch(() => {});
    }
    if (!(await T.beat(800))) return false;
    cap.el.dataset.shells = String(++inCap);
    show(X, cap, inCap);
    T.drop(a, "egg");
    T.hold(a, "egg", "peeled", { dy: -2 });
    await T.beat(500);
    T.pose(a, "sroll");
    const done = T.down(a, "egg", "peeled", all);
    await T.slide(done, done.x, P.ground, 250);
    T.pose(a, "seat");
    return T.beat(300);
  };
  for (const a of peelers) await $(peel(a));
  // the one still in the grass is his too
  T.pose(g, "sback");
  await $(T.beat(400));
  await $(T.up(g, spare, "egg", "crack", { which: "bk", dy: -2 }));
  T.drop(g, "egg");
  T.pose(g, "peel");
  T.hold(g, "egg", "crack", { dy: -2 });
  await $(peel(g));
  await $(T.beat(1000));
  // the fifth, whole: it rolls once more, a very little way
  T.pose(who, "sback");
  await $(T.beat(500));
  show(X, basket, eggsAt("gather", "take", "basket"));
  T.hold(who, "egg", "marble", { which: "bk", dy: -2 });
  await $(T.beat(600));
  T.pose(who, "seat");
  await $(T.beat(400));
  T.drop(who, "egg");
  T.hold(who, "egg", "marble", { dy: -1 });
  await $(T.beat(700));
  T.pose(who, "sroll", 1);
  await $(T.beat(500));
  const egg = T.down(who, "egg", "lastEgg", all);
  await $(T.slide(egg, egg.x, P.ground, 250));
  X.run.loop(egg.strips[0], egg.w, 700, 4);
  await $(T.slide(egg, egg.x + 24, P.ground, 1500));
  egg.strips[0].getAnimations().forEach((a) => a.cancel());
  T.pose(who, "seat");
  await $(T.beat(2600));
  await $(T.gone(all));
}

// ---- no card for it: along the bottom of the screen
async function bottom(X) {
  const { T, C, W, plan, run } = X, y = innerHeight - 2, vw = innerWidth, small = plan.scene === "dark";
  const go = async (a, delay, x1, speed, running) => {
    if (!(await C.wait(delay))) return false;
    const x0 = a.x, d = Math.sign(x1 - x0);
    C.cycle(a, running ? F.run0 : F.walk0, running ? 2 : 4, running ? 300 : a.cycle, d);
    if (running) for (const t of a.held.values()) t.el.remove();
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, y), C.at(a, x1, y)], (Math.abs(x1 - x0) / speed) * 1000);
  };
  const speed = Math.max(46, (vw + 80) / 14);
  if (small) {
    if (X.D.st.slippers) return C.wait(2000);
    diaryMark(X.D, "slippers");
    const g = T.person("g", "grandfather", "in", -30, y, "stand", 1);
    g.el.dataset.slippers = "1";
    wearFrame(g.el, X.S.smudge, 22, 52, "slipper");
    wearFrame(g.el, X.S.smudge, 30, 52, "slipper");
    await $(go(g, 0, vw + 30, speed));
    return true;
  }
  if (plan.day === "fri" || plan.day === "sat") {
    const r = T.person("r", "girl", W.wear("r"), -30, y, "both", 1);
    if (plan.day === "fri") T.hold(r, "plate", "tray", { dy: -1, dx: 6 });
    else T.hold(r, "bowl", "eggbowl", { f: 3, dy: -2, dx: 6 });
    await $(go(r, 0, vw + 30, speed));
  } else if (plan.day === "sun") {
    const kids = [T.person("r", "girl", W.wear("r"), -30, y, "both", 1), T.person("b", "boy", W.wear("b"), -66, y, "both", 1)];
    kids.forEach((a, i) => T.hold(a, "egg", i ? "blue" : "red", { f: 1, dx: 2 }));
    await $(Promise.all([go(kids[0], 0, vw + 66, speed), go(kids[1], 0, vw + 30, speed)]).then((l) => l.every(Boolean)));
  } else {
    const eggs = [0, 1].map((i) => T.thing("marble", "egg", -12 - i * 30, innerHeight, 0));
    eggs.forEach((e) => run.loop(e.strips[0], e.w, 500, 4));
    const kids = [T.person("r", "girl", W.wear("r"), -40, y, "up", 1), T.person("b", "boy", W.wear("b"), -76, y, "up", 1)];
    const fast = Math.max(70, (vw + 120) / 9);
    await $(Promise.all([...eggs.map((e, i) => T.slide(e, vw + 20 + i * 4, innerHeight, ((vw + 50 + i * 30) / (fast + 14)) * 1000)), go(kids[0], 900, vw + 70, fast, true), go(kids[1], 1100, vw + 30, fast, true)]).then((l) => l.every(Boolean)));
  }
  return true;
}

const SCENES = { dark, bun, quiet, wrap, boil, polish, give, share, hunt, climb, roll, gather };
const KITCHEN = ["dark", "bun", "quiet", "wrap", "boil", "polish", "give", "share"];
const needOf = (scene) => (KITCHEN.includes(scene) ? [SHORT, 76] : scene === "hunt" ? [LOW_W, 60] : [LOW_W, 100]);

async function easter(run, ctx) {
  run.eg = run.eg || {};
  if (!(await run.settle(1200))) return;
  const D = diaryOf(run, "egDate"), plan = planOf(ctx, D.st);
  const W = weatherOf(ctx), [minW, up] = needOf(plan.scene), card = pickStage(run, minW, up);
  if (sceneOf(ctx).length > 1) diaryMark(D, keyOf(ctx));
  const outdoorBank = ["climb", "roll", "gather"].includes(plan.scene);
  if ((!card || !outdoorBank) && run.eg.bank) { if (!run.eg.bank.dead) DECOR.retire(run.eg.bank); run.eg.bank = null; }
  const leg = card ? cardLeg(card, 1, 4) : null;
  await castPass(run, { legs: leg ? [leg] : null, stand: F.stand }, async (C) => {
    const S = sprites(), X = { run, ctx, C, S, W, D, plan, card };
    X.T = tools(X);
    if (card) await SCENES[plan.scene](X);
    else await bottom(X);
  });
  await run.sleep(1500);
}

defineSeason({
  id: "easter-gb",
  name: "Easter (United Kingdom)",
  since: "0.3.4",
  version: 3,
  cultures: ["uk"],
  date: DATE.westernEaster(0, 2),
  region: "nationwide",
  parts: GB_PARTS,
  snowCaps: true,
  play: easter,
  art: { ...PEOPLE_ART, ...THINGS },
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "grandfather", select: '[data-sf-actor="grandfather"]' },
  },
  internals: { GB_PARTS, EGGS, eggsAt, ART: { ...PEOPLE_ART, ...THINGS }, EG_PAL, POSES, NAMES, BUILD, figure, bones, layout, planOf, sceneOf, weatherOf, slopeOf, needOf },
});
