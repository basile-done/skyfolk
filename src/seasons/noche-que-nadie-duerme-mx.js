// noche-que-nadie-duerme-mx: La Noche que Nadie Duerme, Huamantla, 14 and 15 August (neighbours kneel on the closed street all night and lay a carpet of coloured sawdust through wooden moulds; after midnight a small still image passes over it and the crowd walks it away)
//
// The scenes (sceneOf: by the day, the part of the day and the date's record):
// 14 August "quiet-street", "dyeing", "closing-street", "hanging" then
// "first-moulds", "making" and "coffee" in turn; 15 August "waiting-row",
// "passing", then "walked-away", "sweeping", "asleep", "street-again".
// The stage is one street: on a wide card the whole of it, on a narrow one
// one pair and a child or one mould, without a card wide enough the bottom
// edge. The image has no face and never moves by itself. No umbrellas.

// ---- art
const NN_PAL = {
  ...PAL,
  s: "#b87f55", z: "#8a5a3c", m: "#8f5546", k: "#2a1b14",
  H: "#2b201d", G: "#b9b5b6", W: "#e4e0dc",
  1: "#4d6e96", 2: "#33496a", 3: "#3f7d77", 4: "#2b5a56", 5: "#7d5a8c", 6: "#58406a", 7: "#c08a2e", 8: "#8c6420",
  9: "#5d8a4a", 0: "#3f6234", A: "#8a8f9c", B: "#5f6472", C: "#9a4f48", D: "#6e362f", E: "#5a4636", F: "#3d2f25",
  R: "#d2323c", Y: "#f2c230", U: "#2f74d0", V: "#2f9a52", O: "#ee7c22", P: "#e0528f", I: "#7a3f9c", T: "#1f9e9a",
  w: "#f6f3ea", x: "#d8d2c4", q: "#b78a58", t: "#8a6038", j: "#654527", g: "#4e9b3f", h: "#86cc5a",
  c: "#cfc6ae", d: "#3c3a46", e: "#5b5866", f: "#e9c46a", i: "#b9cde8", l: "#dff0f4", n: "#fff0b8", p: "#f3bfd0",
  M: "#7e8894", N: "#a9b2bd", K: "#5b7f91", L: "#7c9fb0", Q: "#9a8f86", S: "#b3a79c",
  a: "#94603f", b: "#cf9a70", J: "#70492f", X: "#8d2f4f", Z: "#2f5d3a", r: "#b8622f", u: "#3f3a5c", v: "#d8b98a", y: "#54738a",
  // sawdust still wet from the dye: red, blue, yellow, green
  "$": "#7d1b24", "%": "#1b4685", "&": "#9c7413", "+": "#1b5f33",
};

// ---- the people: a grid 38 × 44 art px, the ground at row 34 (the rows
// below it are for hands that reach down onto the road in front)
const GW = 38, GH = 44, GY = 34, CX = 18;
const FIGS = {
  maker: { k: 1, cape: "KL", hw: 8, head: "old", hair: "G", top: "1", arm: "2", low: "C", skirt: true, apron: "c", bun: true },
  mother: { k: 1, cape: "DC", hw: 8, hair: "H", top: "3", arm: "4", low: "5", skirt: true, long: true, hat: true },
  father: { k: 1, cape: "09", hw: 8, head: "man", hair: "H", top: "9", arm: "0", low: "E" },
  girl: { k: 0.76, cape: "87", hw: 7, hair: "H", top: "7", arm: "8", low: "2", skirt: true, plait: true },
  boy: { k: 0.6, cape: "r7", hw: 6, head: "kid", hair: "H", top: "C", arm: "D", low: "2" },
  young: { k: 1, cape: "BA", hw: 8, head: "man", hair: "H", top: "A", arm: "B", low: "2", hat: true },
  granny: { k: 0.94, cape: "65", hw: 8, head: "old", hair: "W", top: "5", arm: "6", low: "E", skirt: true, shawl: "3", bun: true },
  // the four who pull the float
  pullA: { k: 1.02, cape: "87", hw: 8, head: "man", hair: "J", top: "r", arm: "8", low: "F", skin: "a", walker: true },
  pullB: { k: 0.98, cape: "65", hw: 8, hair: "J", top: "X", arm: "6", low: "2", skin: "b", bob: true, walker: true },
  pullC: { k: 1, cape: "Z0", hw: 8, head: "man", hair: "G", top: "v", arm: "t", low: "B", cap: "Z", walker: true },
  pullD: { k: 0.94, cape: "yL", hw: 8, hair: "J", top: "y", arm: "K", low: "E", skin: "a", plait: true, walker: true },
  // the crowd behind it
  walkA: { k: 1.04, cape: "KL", hw: 8, head: "man", hair: "J", top: "x", arm: "S", low: "2", skin: "a", walker: true },
  walkB: { k: 0.96, cape: "XC", hw: 8, hair: "J", top: "P", arm: "X", low: "u", skirt: true, skin: "b", bob: true, walker: true },
  walkC: { k: 0.96, cape: "FE", hw: 8, head: "old", hair: "W", top: "E", arm: "F", low: "B", cap: "S", b: 4, walker: true },
  walkD: { k: 0.72, cape: "09", hw: 7, hair: "J", top: "h", arm: "9", low: "X", skirt: true, bob: true, skin: "b", walker: true },
  walkE: { k: 0.92, cape: "21", hw: 8, hair: "G", top: "u", arm: "2", low: "r", skirt: true, shawl: "x", bun: true, b: 4, skin: "a", walker: true },
  walkF: { k: 1, cape: "43", hw: 8, head: "man", hair: "J", top: "T", arm: "4", low: "E", skin: "b", b: 4, walker: true },
  walkG: { k: 1, cape: "87", hw: 8, hair: "J", top: "f", arm: "8", low: "Z", skirt: true, long: true, skin: "b", walker: true },
  walkH: { k: 0.98, cape: "jt", hw: 8, head: "man", hair: "G", top: "D", arm: "j", low: "d", cap: "v", skin: "a", walker: true },
};
const WALKER_POSES = ["walk0", "walk1", "walk2", "walk3", "stand", "carry", "carry1", "carry2", "pull1", "pull2"];
const HEADS = {
  8: ["..HHHH..", ".HHHHHH.", "HHHHHHHH", "HHsssss.", "HHsksks.", "HHsssss.", "HHssmms.", ".Hsssss."],
  man: ["..HHHH..", ".HHHHHH.", ".HHHHHH.", ".Hsssss.", ".Hsksks.", ".zsssss.", "..ssmms.", "..sssss."],
  old: ["..HHHH..", ".HHHHHH.", "HHHHHHH.", "HHHssss.", "HHsksks.", "HHsssss.", ".Hssmms.", "..ssss.."],
  7: [".HHHH..", "HHHHHH.", "HHHsssH", "HHsksks", "HHsssss", "HHssmms", ".ssss.."],
  6: [".HHHH.", "HHHHHH", "HHsss.", "Hsksk.", "Hssss.", ".smms."],
  kid: [".HHHH.", "HHHHHH", "HHsssH", "Hsksks", "Hsssss", ".smms."],
};
// a pose: [hip x, hip y, shoulder x, shoulder y, front hand x, y, back hand
// x, y, legs]; x forward of the middle, y above the ground, a grown-up's px
const POSES = {
  walk0: [0, 10, 0, 18, 5, 11, -4, 11, "w0"], walk1: [0, 10, 0, 18, 3, 10, -2, 10, "w1"],
  walk2: [0, 10, 0, 18, 1, 10, 1, 10, "w2"], walk3: [0, 10, 0, 18, 3, 10, -2, 10, "w1"],
  stand: [0, 10, 0, 18, 4, 10, -3, 10, "w1"], carry: [0, 10, 0, 18, 8, 12, 6, 12, "w1"],
  carry1: [0, 10, 0, 18, 8, 12, 6, 12, "w0"], carry2: [0, 10, 0, 18, 8, 12, 6, 12, "w2"],
  give: [0, 10, 1, 18, 8, 14, -3, 10, "w1"], fold: [0, 10, 0, 18, 5, 12, 4, 12, "w1"],
  offer: [0, 10, 1, 18, 10, 23, -3, 10, "w1", 0, [7, 16]], tell: [0, 10, 0, 18, 7, 19, -3, 10, "w1", 0, [4, 14]], up: [0, 10, 0, 18, 4, 25, 5, 23, "w1"],
  low: [-2, 9, 5, 12, 9, 5, 7, 5, "w1"], stir: [-1, 9, 2, 17, 9, 13, 7, 11, "w1"], stir2: [-1, 9, 3, 16, 10, 11, 8, 10, "w1"],
  sweep: [-1, 10, 2, 17, 9, 10, 4, 14, "w0"], sweep2: [-1, 10, 1, 17, 6, 10, 1, 14, "w2"],
  wipe: [0, 10, 0, 18, 7, 11, 6, 9, "w1"], wipe2: [0, 10, 0, 18, 8, 9, 6, 9, "w1"],
  brim: [0, 10, 0, 18, 5, 29, -3, 10, "w1", 0, [7, 20]], doff: [0, 10, 0, 18, 9, 27, -3, 10, "w1", 0, [8, 19]], chest: [0, 10, 0, 18, 5, 14, -3, 10, "w1", 0, [2, 11]],
  shoulders: [0, 10, 0, 18, 1, 20, -1, 20, "w0"], shoulders2: [0, 10, 0, 18, 1, 20, -1, 20, "w2"],
  kneel: [-1, 7, 0, 15, 4, 7, 2, 7, "k"], set: [-3, 6, 5, 7, 6, -1, 5, 0, "k"], half: [-2, 7, 3, 11, 6, 4, 5, 4, "k"],
  lift: [-1, 7, 0, 15, 6, 10, 5, 10, "k"], level: [-3, 6, 5, 7, 7, 0, 5, 1, "k"], look: [-3, 5, 5, 6, 6, -1, 5, 0, "k", 1],
  nod: [-1, 7, 1, 14, 5, 7, 2, 7, "k", 2], shake: [-2, 7, 2, 13, 9, 9, 4, 6, "k"], shake2: [-2, 7, 3, 12, 10, 7, 4, 6, "k"],
  sit: [-3, 4, -3, 12, 2, 5, 1, 5, "k"], cup: [-3, 4, -3, 12, 5, 9, 1, 5, "k"], sip: [-3, 4, -4, 12, 4, 13, 1, 5, "k", 0, [4, 7]],
  flex: [-3, 4, -2, 12, 6, 12, 5, 7, "k"], yawn: [-3, 4, -4, 12, 3, 17, -9, 19, "k", 3, [1, 11]], point: [-1, 7, 0, 15, 8, 15, 2, 7, "k"],
  bow: [-2, 10, 6, 14, 5, 6, 3, 6, "w1", 2], climb: [0, 10, 0, 18, 6, 22, 4, 16, "w0"], climb2: [0, 10, 0, 18, 6, 24, 4, 19, "w2"],
  chair: [-3, 8, -4, 16, 5, 12, 2, 10, "c", 2], boysleep: [-2, 4, -5, 13, 3, 6, 0, 5, "c", 2],
  // the head turned back over the shoulder (4), a smile (5)
  standb: [0, 10, 0, 18, 4, 10, -3, 10, "w1", 4], foldb: [0, 10, 0, 18, 5, 12, 4, 12, "w1", 4], chestb: [0, 10, 0, 18, 5, 14, -3, 10, "w1", 4, [2, 11]],
  smile: [0, 10, 0, 18, 3, 12, 5, 12, "w1", 5], smileb: [0, 10, 0, 18, 3, 12, 5, 12, "w1", 6],
  reach: [-1, 7, 3, 13, 10, 9, 5, 8, "k"], level2: [-3, 6, 5, 7, 9, 1, 6, 1, "k"], lift2: [-1, 7, 0, 15, 6, 13, 5, 13, "k"],
  flex2: [-3, 4, -2, 12, 5, 13, 6, 8, "k"],
  serve: [0, 10, 0, 18, 8, 19, -6, 12, "w1"], serve1: [0, 10, 0, 18, 8, 19, -6, 12, "w0"], serve2: [0, 10, 0, 18, 8, 19, -6, 12, "w2"],
  // on the knees: a tin off the kerb, a cup off the tray, the sheet held down
  pick: [-2, 7, 4, 10, 10, 5, 4, 4, "k"], take: [-1, 7, 0, 15, 5, 21, 2, 7, "k"], hold: [-1, 7, 0, 15, 6, 21, 2, 7, "k"], hold2: [-1, 7, 0, 14, 6, 20, 2, 7, "k"],
  ride1: [0, 10, 0, 18, 1, 14, -3, 14, "w0"], ride2: [0, 10, 0, 18, 1, 14, -3, 14, "w2"],
  pull1: [-1, 10, 3, 17, 7, 13, 5, 15, "w0"], pull2: [-1, 10, 3, 17, 7, 13, 5, 15, "w2"],
};
const PN = Object.keys(POSES), PI = Object.fromEntries(PN.map((k, i) => [k, i]));
const posesOf = (who) => (FIGS[who].walker ? WALKER_POSES : PN);
const frameOf = (who, p) => (FIGS[who].walker ? WALKER_POSES.indexOf(p) : PI[p]);
// the joints of figure c in pose p, on the grid
function joints(c, p) {
  const [hx, hy, sx, sy, fx, fy, bx, by, legs, face = 0, elbow] = POSES[p], k = c.k;
  const at = (x, y) => [CX + Math.round(x * k), GY - Math.round(y * (y < 0 ? 1 : k))];
  const hip = at(hx, hy), sh = at(sx, sy);
  return { hip, sh, f: at(fx, fy), b: at(bx, by), legs, face, elbow: elbow && at(...elbow), head: [sh[0] - (c.hw >> 1) + (face === 1 ? 3 : face === 2 ? 2 : face === 3 ? -1 : 0), sh[1] - (HEADS[c.head || c.hw] || HEADS[c.hw]).length + (face === 2 ? 2 : face === 1 ? 1 : 0)] };
}
const thick = (g, x0, y0, x1, y1, ch, w = 2) => { for (let d = 0; d < w; d++) line(g, x0 + d, y0, x1 + d, y1, ch); };
const handAt = (g, [x, y], o, k) => {
  const H = pen(g)[1];
  H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s");
  if (o.dyed) { pen(g)[0](x + 1, y + 1, k < 0.65 ? "U" : "R"); pen(g)[0](x, y + 1, k < 0.65 ? "U" : "Y"); if (k < 0.65) H(x, x + 1, y, "U"); }
};
// a hand held open, its four fingers apart
const openHand = (g, [x, y]) => { const [P, H, V] = pen(g); H(x, x + 4, y, "s"); H(x, x + 4, y + 1, "s"); P(x, y + 1, "R"); P(x + 2, y, "Y"); for (const i of [0, 2, 4]) V(x + i, y - 3, y - 1, "s"); P(x - 1, y, "s"); };
// o: wear "" | "rain" (hooded cape) | "coat" (coat and blanket); hat; dyed
function figure(c, p, o = {}) {
  const g = grid(GW, GH), j = joints(c, p), k = c.k;
  let [P, H] = pen(g);
  const coat = o.wear === "coat", rain = o.wear === "rain";
  const [dark, light] = c.cape, top = rain || coat ? dark : c.top, arm = rain || coat ? light : c.arm;
  // the blanket over a coat: brick red, or a pale one where the coat is red
  const [wool, fold] = "DXr".includes(dark) ? "SQ" : "CD";
  const bw = c.b || (k < 0.65 ? 2 : 3), lw = k < 0.65 ? 1 : 2, [hx, hy] = j.hip, [sx, sy] = j.sh;
  const armOf = ([ex, ey], ch, elbow) => {
    const mx = elbow ? elbow[0] : Math.round((sx + ex) / 2), my = elbow ? elbow[1] : Math.round((sy + 1 + ey) / 2) + (Math.abs(ex - sx) < 8 * k ? 1 : 2);
    thick(g, sx - 1, sy + 1, mx, my, ch); thick(g, mx, my, ex, ey, ch);
  };
  armOf(j.b, arm, p === "yawn" ? [CX - 7, sy - 1] : null);
  handAt(g, j.b, o, k);
  // legs: "w" standing and walking, "k" kneeling, "c" sitting
  const legCol = c.skirt ? "s" : c.low;
  if (j.legs === "k") {
    const knee = CX + Math.round((p === "sit" || p === "cup" || p === "sip" || p === "flex" || p === "yawn" ? 6 : 4) * k), foot = CX - Math.round(7 * k);
    thick(g, knee - 1, GY - 1, foot, GY - 1, c.low, 2); H(foot, knee, GY, c.low);
    H(foot - 1, foot + 1, GY, "j"); H(foot - 1, foot, GY - 1, "j");
    for (let d = -2; d < 2; d++) line(g, hx + d, hy, knee + d - 1, GY - 1, c.low);
    // a cloth tied round the knee, marked with colour
    H(knee - 2, knee + 1, GY - 2, "c"); H(knee - 2, knee + 1, GY - 1, "c"); if (o.dyed) { P(knee, GY - 1, "R"); P(knee - 1, GY - 2, "U"); }
    H(knee - 1, knee + 1, GY, "c");
  } else if (j.legs === "c") {
    const knee = CX + Math.round(5 * k);
    thick(g, hx, hy, knee, hy, c.low, 2); H(hx - 1, knee + 1, hy + 1, c.low);
    thick(g, knee, hy, knee + 1, GY - 1, legCol, lw); H(knee, knee + 3, GY, "j");
  } else {
    const feet = j.legs === "w0" ? [-4, 3] : j.legs === "w2" ? [3, -3] : [-2, 1];
    feet.forEach((f) => {
      const fx = CX + Math.round(f * k);
      thick(g, hx + (f < 0 ? -1 : 0), hy, fx, GY - 1, legCol, lw);
      H(fx, fx + lw, GY, "j");
    });
    if (c.skirt) for (let y = hy - 1; y < GY - Math.round(3 * k); y++) { const w = bw + Math.floor((y - hy + 1) / 3); H(hx - w, hx + w - 1, y, c.low); }
  }
  // the body, from the shoulders to the hips
  // (bent low over the road the back lies along, from the hips to the shoulders)
  const bent = Math.abs(sx - hx) > hy - sy;
  if (bent) {
    for (let x = hx - 2; x <= sx + 1; x++) {
      const t = Math.max(0, Math.min(1, (x - hx) / Math.max(1, sx - hx))), y0 = Math.round(hy + (sy - hy) * t) - 1;
      for (let y = y0; y < y0 + Math.round(5 * Math.max(0.8, k)) + (rain ? 1 : 0); y++) P(x, y, top);
      if (rain) P(x, y0 + 2, light);
    }
  } else for (let y = sy; y <= hy; y++) {
    const t = (y - sy) / Math.max(1, hy - sy), x = Math.round(sx + (hx - sx) * t);
    H(x - bw, x + bw - 1, y, top);
    if (c.apron && !rain && !coat && t > 0.55) H(x, x + bw - 1, y, c.apron);
  }
  if (c.skirt && j.legs !== "w0" && j.legs !== "w1" && j.legs !== "w2") H(hx - bw, hx + bw, hy, c.low);
  if (c.apron && j.legs !== "k" && j.legs !== "c") for (let y = hy; y < GY - 5; y++) H(hx, hx + bw, y, c.apron);
  if (rain && !bent) for (let y = sy; y <= Math.min(GY - 1, hy + 2); y++) {
    const t = (y - sy) / Math.max(1, hy + 2 - sy), x = Math.round(sx + (hx - sx) * t), w = bw + Math.round(2 * t);
    H(x - w, x + w - 1, y, dark); P(x - w + 1, y, light);
  }
  if (coat) { H(sx - bw - 1, sx + bw, sy, wool); H(sx - bw - 1, sx + bw, sy + 1, wool); H(sx - bw - 1, sx + 1, sy + 2, fold); H(sx - bw - 1, sx - 1, sy + 3, wool); }
  else if (c.shawl && !rain) { H(sx - bw - 1, sx + bw, sy, c.shawl); H(sx - bw - 1, sx + bw, sy + 1, c.shawl); H(sx - bw, sx - 1, sy + 2, c.shawl); }
  // the head
  const head = [...(HEADS[c.head || c.hw] || HEADS[c.hw])], [tx, ty] = j.head;
  if (p === "look" || p === "chair" || p === "boysleep") {
    const e = head.findIndex((r) => r.includes("k")); // the eyes shut, or one
    head[e] = p === "look" ? head[e].replace("sks", "zzs") : head[e].replace(/k/g, "z");
  }
  if (p === "yawn") { const m = head.findIndex((r) => r.includes("m")); head[m] = head[m].replace("mm", "kk"); head[m + 1] = (head[m + 1] || "").replace("sss", "skk"); }
  if (j.face >= 5) { const m = head.findIndex((r) => r.includes("mm")), x = head[m].indexOf("mm"), put = (r, i, ch) => r.slice(0, i) + ch + r.slice(i + 1); head[m - 1] = put(put(head[m - 1], x - 1, "m"), x + 2, "m"); }
  // (drawn on its own grid, so that it can look back over the shoulder)
  const body = [P, H], hg = grid(GW, GH);
  [P, H] = pen(hg);
  head.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") P(tx + x, ty + y, ch === "H" ? c.hair : ch); }));
  if (rain) {
    // the hood: over the hair and behind the face
    H(tx + 1, tx + c.hw - 3, ty - 1, dark); H(tx, tx + c.hw - 2, ty, dark); H(tx - 1, tx + c.hw - 2, ty + 1, dark);
    for (let y = ty + 2; y < ty + head.length; y++) H(tx - 1, tx, y, dark);
    H(tx, tx + 2, ty + head.length, dark);
  } else {
    if (c.bun) { H(tx - 2, tx, ty + 3, c.hair); H(tx - 2, tx, ty + 4, c.hair); H(tx - 1, tx, ty + 5, c.hair); }
    if (c.long) for (let y = ty + 4; y < ty + head.length + 4; y++) H(tx - 1, tx + (y < ty + head.length ? 0 : 1), y, c.hair);
    if (c.plait) { for (let y = ty + 4; y < ty + head.length + 5; y++) H(tx - 1 - (y % 2), tx - (y % 2), y, c.hair); P(tx - 1, ty + head.length + 5, "R"); }
    if (c.bob) for (let y = ty + 3; y < ty + head.length + 1; y++) H(tx - 1, tx + 1, y, c.hair);
    if (c.cap) { H(tx + 1, tx + 6, ty - 1, c.cap); H(tx, tx + 7, ty, c.cap); H(tx, tx + 7, ty + 1, c.cap); H(tx + 6, tx + 9, ty + 2, c.cap); }
  }
  [P, H] = body;
  const back = j.face === 4 || j.face === 6, mid = 2 * tx + c.hw - 1;
  hg.forEach((r, y) => r.forEach((ch, x) => { if (ch !== ".") P(back ? mid - x : x, y, ch); }));
  // the rope comes over the shoulder into both hands
  if (p === "pull1" || p === "pull2") for (let d = 0; d < 2; d++) { line(g, sx - 5, sy + 2 + d, sx - 1, sy + d, d ? "t" : "f"); line(g, sx - 1, sy + d, j.f[0] + 1, j.f[1] + d, d ? "t" : "f"); }
  armOf(j.f, arm, j.elbow);
  if (p === "pull1" || p === "pull2") handAt(g, j.b, o, k);
  if (p === "flex") { openHand(g, j.b); openHand(g, [j.f[0], j.f[1] - 1]); } else handAt(g, j.f, o, k);
  const inHands = p === "chest" || p === "doff" || p === "chestb", onHead = o.hat && c.hat && !rain && !inHands;
  const hatAt = (x, y) => { H(x + 2, x + 6, y, "f"); H(x + 2, x + 6, y + 1, "f"); H(x + 2, x + 6, y + 2, "t"); H(x, x + 8, y + 3, "f"); H(x, x + 8, y + 4, "q"); };
  if (onHead) hatAt(tx - 1, ty - 2);
  if (o.hat && c.hat && !rain && inHands) { hatAt(j.f[0] - 5, j.f[1] - 2); handAt(g, j.f, o, k); }
  if (onHead && p === "brim") handAt(g, j.f, o, k);
  return c.skin ? g.map((r) => r.join("").replace(/s/g, c.skin)) : out(g);
}
// only the hands, drawn again over what they hold
function handsFrame(c, p, o) {
  const g = grid(GW, GH), j = joints(c, p);
  handAt(g, j.b, o, c.k); handAt(g, j.f, o, c.k);
  return c.skin ? g.map((r) => r.join("").replace(/s/g, c.skin)) : out(g);
}
const sheetName = (who, wear, dyed, hat) => `${who}_${wear || "plain"}${dyed ? "_d" : ""}${hat ? "_h" : ""}`;
const SHEETS = Object.keys(FIGS).flatMap((who) => ["", "rain", "coat"].flatMap((wear) => [false, true].filter((dyed) => !dyed || !FIGS[who].walker).flatMap((dyed) => (FIGS[who].hat && wear !== "rain" ? [false, true] : [false]).map((hat) => ({ who, wear, dyed, hat, name: sheetName(who, wear, dyed, hat) })))));
// a sheet's frames are drawn only when they are first asked for
const lazyFrames = (make) => { let f = null; return { pal: NN_PAL, get frames() { return f || (f = make()); } }; };
const PEOPLE_ART = Object.fromEntries(SHEETS.map((s) => [s.name, lazyFrames(() => posesOf(s.who).map((p) => figure(FIGS[s.who], p, s)))]));
const HANDS_ART = Object.fromEntries(Object.keys(FIGS).flatMap((who) => [false, true].map((dyed) => [`hands_${who}${dyed ? "_d" : ""}`, lazyFrames(() => posesOf(who).map((p) => handsFrame(FIGS[who], p, { dyed })))])));
// (kept as they are, not spread: spreading would draw every sheet at once)
for (const def of Object.values(HANDS_ART)) def.ring = false;

// ---- the things
const draw = (w, h, fn) => { const g = grid(w, h); fn(...pen(g), g); return out(g); };
// the carpet's tiles, 14 × 10: a stepped fret, a flower, a bird, a diamond
const TILE_ROWS = {
  fret: draw0(14, 10, (P, H, V) => {
    for (let y = 0; y < 10; y++) H(0, 13, y, "R");
    for (const x of [0, 7]) { H(x, x + 1, 7, "w"); H(x, x + 1, 8, "w"); V(x + 2, 5, 8, "w"); H(x + 2, x + 3, 5, "w"); V(x + 4, 3, 5, "w"); H(x + 4, x + 5, 3, "w"); V(x + 6, 1, 3, "w"); H(x + 5, x + 6, 1, "w"); }
  }),
  flower: draw0(14, 10, (P, H) => {
    for (let y = 0; y < 10; y++) H(0, 13, y, "I");
    H(5, 8, 1, "Y"); H(5, 8, 2, "Y"); H(2, 4, 3, "Y"); H(2, 4, 4, "Y"); H(9, 11, 3, "Y"); H(9, 11, 4, "Y"); H(5, 8, 5, "Y"); H(5, 8, 6, "Y");
    H(5, 8, 3, "O"); H(5, 8, 4, "O");
    for (const x of [1, 10]) { H(x, x + 2, 7, "V"); H(x + (x > 5 ? 0 : 1), x + (x > 5 ? 1 : 2), 8, "V"); P(x + 1, 6, "h"); }
  }),
  bird: draw0(14, 10, (P, H) => {
    for (let y = 0; y < 10; y++) H(0, 13, y, "Y");
    H(9, 11, 2, "U"); H(8, 11, 3, "U"); P(10, 2, "w"); P(12, 3, "O"); P(13, 3, "O");
    H(5, 10, 4, "U"); H(3, 10, 5, "U"); H(2, 9, 6, "U"); H(1, 2, 7, "U"); H(0, 1, 8, "U"); H(4, 7, 5, "T"); H(5, 8, 6, "T"); P(6, 7, "O"); P(8, 7, "O"); P(6, 8, "O"); P(8, 8, "O");
  }),
  diamond: draw0(14, 10, (P, H) => {
    for (let y = 0; y < 10; y++) H(0, 13, y, "T");
    for (let y = 0; y < 10; y++) { const w = y < 5 ? y + 1 : 10 - y; H(7 - w - 1, 6 + w + 1, y, "w"); H(7 - w, 6 + w, y, "P"); if (w > 2) H(7 - w + 2, 6 + w - 2, y, "O"); }
  }),
};
function draw0(w, h, fn) { const g = grid(w, h); fn(...pen(g), g); return g.map((r) => r.join("")); }
const KINDS = ["fret", "flower", "bird", "diamond"];
const noise = (x, y, n) => ((x * 73 + y * 151 + n * 37) % 97) / 97;
// walked over: the colours drawn sideways into one another; rain: run downwards
const smear = (rows, n) => rows.map((r, y) => [...r].map((_, x) => { const u = noise((x + y * 2) >> 2, y >> 1, n), c = rows[(y + (u > 0.6 ? 3 : 0)) % rows.length][(((x + y * 2) >> 2) * 4 + Math.floor(u * 9)) % r.length]; return u < 0.18 ? "Q" : u < 0.3 ? "S" : c; }).join(""));
const ran = (rows) => { const h = rows.length; return rows.map((r, y) => [...r].map((c, x) => { const u = noise(x, 0, 3); return y > 1 && u < 0.2 ? "S" : rows[Math.min(h - 1, Math.max(0, Math.floor(y * (0.3 + u * 0.3))))][(x + (y > 4 ? 1 : 0)) % r.length]; }).join("")); };
// the first wheels: two tracks drawn through the pattern; the first feet: prints and a light smear
const tracked = (rows, n) => { const m = smear(rows, n); return rows.map((r, y) => [...r].map((c, x) => ((y > 1 && y < 5) || y > 6 || noise(x, y, 5) < 0.2 ? m[y][x] : c)).join("")); };
const trodden = (rows, n) => { const m = smear(rows, n); return rows.map((r, y) => [...r].map((c, x) => (((y === 3 || y === 4) && x > 1 && x < 6) || (y > 6 && y < 9 && x > 7 && x < 12) ? "Q" : noise(x >> 1, y >> 1, 9) < 0.4 ? m[y][x] : c)).join("")); };
const STATES = ["sharp", "blur", "ran", "marked", "prints", "tint"];
const TILES = [(t) => t, smear, ran, tracked, trodden, smear].flatMap((f) => KINDS.map((k, i) => f(TILE_ROWS[k], i)));
// a mould, 18 × 12: a thick wooden frame with slats in the tile's pattern and
// a handle at each end; empty, half filled, filled
const MOULDS = KINDS.flatMap((kind) => [0, 1, 2].map((fill) => draw(18, 12, (P, H, V) => {
  const t = TILE_ROWS[kind], first = t[0][0];
  for (let y = 1; y < 11; y++) for (let x = 2; x < 16; x++) {
    const c = t[y - 1][x - 2], edge = (dx, dy) => (t[y - 1 + dy] || [])[x - 2 + dx] !== undefined && t[y - 1 + dy][x - 2 + dx] !== c;
    if (edge(1, 0) || edge(0, 1)) P(x, y, "t");
    else if (fill === 2 || (fill === 1 && c === first)) P(x, y, c);
  }
  H(2, 15, 0, "q"); H(2, 15, 11, "j"); V(2, 0, 11, "q"); V(15, 0, 11, "t"); H(3, 14, 10, "t");
  for (const x of [0, 16]) { H(x, x + 1, 1, "q"); H(x, x + 1, 2, "q"); H(x, x + 1, 3, "t"); H(x, x + 1, 4, "j"); }
}))).concat(KINDS.map((kind) => draw(18, 12, (P, H, V) => {
  // leaning on the kerb, seen aslant: narrower, its far side lower
  for (let x = 4; x < 14; x++) {
    const a = Math.round((x - 4) / 4), b = 11 - (x > 9 ? 1 : 0), t = (y) => TILE_ROWS[kind][Math.max(0, Math.min(9, y))][Math.min(13, Math.round((x - 4) * 1.4))];
    for (let y = a; y <= b; y++) P(x, y, t(y - 1) !== t(y) ? "t" : "F");
    P(x, a, "q"); P(x, b, "j");
  }
  V(4, 0, 11, "q"); V(13, 2, 10, "t");
})));
const LEANS = (k) => 12 + k;
const STACK = [1, 2, 3, 4].map((n) => draw(16, 12, (P, H, V) => { for (let i = 0; i < n; i++) { const y = 9 - i * 3; H(1, 14, y, "q"); H(1, 14, y + 1, "t"); H(0, 15, y + 2, "j"); for (const x of [4, 8, 11]) P(x, y + 1, "j"); } }));
const TIN = ["R", "w", "Y", "U", "O", "V"].map((c) => draw(6, 7, (P, H, V) => { H(1, 4, 0, c); H(0, 5, 1, c); for (let y = 2; y < 7; y++) H(0, 5, y, "N"); H(0, 5, 2, "M"); H(0, 5, 4, c); H(0, 5, 6, "M"); }));
const SACK = ["R", "Y", "U", "V", "O"].map((c) => draw(9, 8, (P, H) => { H(2, 6, 0, c); H(1, 7, 1, c); H(1, 7, 2, "q"); for (let y = 3; y < 8; y++) H(y > 5 ? 0 : 1, y > 5 ? 8 : 7, y, "c"); H(3, 5, 5, c); }));
const BOARD = [draw(12, 3, (P, H) => { H(0, 11, 0, "q"); H(0, 11, 1, "q"); H(0, 11, 2, "t"); })];
const BRUSH = [draw(9, 6, (P, H, V) => { H(0, 3, 0, "t"); H(2, 4, 1, "t"); H(3, 8, 2, "q"); for (const x of [3, 5, 7]) V(x, 3, 5, "c"); H(3, 8, 3, "c"); })];
const BUCKET = [draw(10, 10, (P, H, V, g) => { H(3, 6, 0, "M"); H(1, 8, 1, "O"); H(0, 9, 2, "O"); H(0, 9, 3, "M"); for (let y = 4; y < 10; y++) H(y > 7 ? 2 : 1, y > 7 ? 7 : 8, y, "N"); line(g, 0, 3, 3, 0, "e"); line(g, 9, 3, 6, 0, "e"); })];
// a big enamel pot: lid, arched handle, a spout (to the right, to the left)
const POT1 = draw(12, 9, (P, H, V) => {
  H(3, 6, 0, "e"); P(2, 1, "e"); P(7, 1, "e"); H(3, 6, 2, "2"); H(2, 7, 3, "l"); P(4, 1, "k"); P(5, 1, "k");
  for (let y = 4; y < 8; y++) H(1, 8, y, "U"); H(2, 7, 8, "2"); V(3, 4, 6, "i");
  H(9, 9, 6, "U"); H(9, 10, 5, "U"); H(10, 11, 4, "U"); P(11, 3, "l");
});
const POT = [POT1, POT1.map((r) => [...r].reverse().join(""))];
const TRAY = [0, 1, 2, 3, 4].map((n) => draw(17, 5, (P, H) => { for (let i = 0; i < n; i++) { const x = 1 + i * 4; H(x, x + 2, 0, "l"); H(x, x + 2, 1, "C"); H(x, x + 2, 2, "C"); } H(0, 16, 3, "q"); H(0, 16, 4, "t"); }));
// a corner of the plastic sheet, tied with cord, to hold it down by
const TIE = [draw(4, 5, (P, H, V) => { V(1, 0, 4, "f"); V(2, 0, 4, "t"); H(0, 3, 0, "l"); H(0, 3, 1, "l"); })];
const CUP = [draw(4, 5, (P, H) => { H(0, 3, 0, "l"); for (let y = 1; y < 5; y++) H(0, 3, y, "C"); })];
const BREAD = [draw(14, 7, (P, H) => { H(2, 4, 0, "7"); H(1, 5, 1, "7"); H(8, 11, 0, "7"); H(7, 12, 1, "7"); H(0, 13, 2, "t"); for (let y = 3; y < 7; y++) H(1, 12, y, y % 2 ? "q" : "t"); })];
const ROLL = [0, 1].map((f) => draw(5, 4, (P, H) => { const e = f ? 2 : 4; H(1, Math.min(3, e), 0, "7"); H(0, e, 1, "7"); H(0, e, 2, "7"); H(1, Math.min(3, e), 3, "8"); }));
const CAN = [draw(14, 9, (P, H, V, g) => { H(2, 7, 0, "M"); V(2, 1, 2, "M"); for (let y = 3; y < 9; y++) H(0, 8, y, "N"); H(0, 8, 3, "M"); line(g, 8, 7, 12, 3, "M"); V(13, 1, 4, "M"); })];
// a glass jar of water
const JUG = [draw(8, 11, (P, H, V) => { H(1, 6, 0, "l"); H(2, 5, 1, "w"); H(1, 6, 2, "l"); for (let y = 3; y < 11; y++) { H(0, 7, y, y < 4 ? "l" : "i"); } for (let y = 5; y < 10; y++) H(1, 6, y, "U"); H(1, 6, 4, "i"); V(2, 5, 8, "w"); })];
// a corner of the apron, wiping; a bunch of flowers in the hand
const RAG = [4, 0].map((x) => draw(13, 7, (P, H) => { const e = 12 - x; H(e - 4, e - 1, 0, "c"); H(e - 6, e, 1, "c"); H(0, e, 2, "c"); H(0, e, 3, "c"); H(0, e - 1, 4, "x"); H(0, e - 4, 5, "c"); H(0, e - 6, 6, "c"); }));
const BUNCH = [["w", "P"], ["p", "w"], ["Y", "w"]].map(([m, n]) => draw(9, 10, (P, H, V) => { for (const [x, y, c] of [[3, 0, m], [0, 2, n], [6, 2, n], [3, 3, m], [1, 5, m], [5, 5, n]]) { H(x, x + 2, y, c); H(x, x + 2, y + 1, c); P(x + 1, y, "O"); } H(2, 6, 7, "g"); V(4, 7, 9, "g"); }));
// the boy on his father's shoulders: his legs hang down in front
const RIDER = ["", "rain", "coat"].map((wear) => draw(10, 28, (P, H, V) => {
  const [dark, light] = FIGS.boy.cape, top = wear ? dark : "C", arm = wear ? light : "D";
  for (let y = 8; y < 17; y++) H(0, 4, y, top);
  HEADS.kid.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") P(1 + x, 2 + y, ch); }));
  if (wear === "rain") { H(1, 5, 1, dark); H(0, 6, 2, dark); H(0, 4, 3, dark); V(0, 3, 8, dark); V(1, 4, 8, dark); }
  H(3, 5, 9, arm); H(4, 6, 10, arm); H(7, 8, 10, "s"); H(7, 8, 11, "s");
  H(2, 5, 17, "2"); H(3, 7, 18, "2"); for (let y = 19; y < 24; y++) H(6, 7, y, "2"); H(6, 9, 24, "j"); H(6, 9, 25, "j");
}));
// a pleated paper fan, a paper star, a paper flower, a plain lamp (off, lit)
const ORN = [
  draw(13, 8, (P, H) => { for (let y = 0; y < 8; y++) { const w = Math.round(6 * Math.sqrt(1 - ((y - 0.5) / 8) ** 2)); for (let x = 6 - w; x <= 6 + w; x++) P(x, y, (x + (y >> 2)) % 3 ? "P" : "p"); } H(5, 7, 0, "w"); }),
  draw(13, 8, (P, H) => { H(6, 6, 0, "Y"); H(5, 7, 1, "Y"); H(0, 12, 2, "Y"); H(2, 10, 3, "Y"); H(3, 9, 4, "Y"); H(3, 9, 5, "Y"); H(2, 4, 6, "Y"); H(8, 10, 6, "Y"); H(1, 2, 7, "Y"); H(10, 11, 7, "Y"); H(5, 7, 3, "O"); H(5, 7, 4, "O"); }),
  draw(13, 8, (P, H) => { H(4, 8, 0, "T"); H(2, 10, 1, "T"); H(1, 11, 2, "T"); H(1, 11, 3, "T"); H(1, 11, 4, "T"); H(2, 10, 5, "T"); H(4, 8, 6, "T"); H(5, 7, 2, "w"); H(4, 8, 3, "w"); H(5, 7, 4, "w"); H(6, 6, 3, "Y"); }),
];
const LAMP = [0, 1].map((f) => draw(7, 10, (P, H, V) => { V(3, 0, 1, "d"); H(1, 5, 2, "d"); for (let y = 3; y < 8; y++) H(1, 5, y, f ? "n" : "M"); H(0, 0, 5, "d"); V(0, 3, 7, "d"); V(6, 3, 7, "d"); H(1, 5, 8, "d"); H(2, 4, 9, "d"); if (f) { H(2, 4, 4, "w"); H(2, 4, 6, "Y"); } }));
const STAND = [draw(12, 18, (P, H, V) => { for (const [x, y, c] of [[1, 2, "w"], [5, 0, "P"], [8, 3, "w"], [3, 4, "Y"], [6, 5, "w"]]) { H(x, x + 2, y, c); H(x, x + 2, y + 1, c); P(x + 1, y + 1, "O"); } H(2, 9, 7, "g"); H(2, 9, 8, "g"); H(3, 8, 9, "t"); H(3, 8, 10, "t"); H(4, 7, 11, "t"); V(5, 12, 16, "j"); V(6, 12, 16, "j"); H(3, 8, 17, "j"); })];
const LADDER = [draw(14, 44, (P, H, V, g) => { line(g, 5, 0, 1, 43, "q"); line(g, 8, 0, 12, 43, "q"); for (let y = 4; y < 42; y += 5) H(5 - Math.round((y * 4) / 43), 8 + Math.round((y * 4) / 43), y, "t"); })];
const HANDCART = [0, 1, 2, 3].map((n) => draw(30, 18, (P, H, V, g) => {
  for (let i = 0; i < n; i++) { H(5, 18, 5 - i * 2, "q"); H(5, 18, 6 - i * 2, "j"); }
  for (let y = 7; y < 12; y++) H(3, 21, y, y === 7 ? "q" : "t"); line(g, 21, 8, 29, 5, "j"); H(28, 29, 5, "j");
  for (const [x, y] of [[9, 11], [8, 12], [13, 12], [7, 13], [14, 13], [7, 14], [14, 14], [8, 15], [13, 15], [9, 16], [12, 16]]) H(x, x + 1, y, "d");
  H(10, 12, 13, "M"); H(10, 12, 14, "M"); V(22, 12, 16, "j");
}));
const BARRIER = [draw(34, 14, (P, H, V, g) => { for (let y = 1; y < 5; y++) H(0, 33, y, y === 4 ? "t" : "q"); for (let x = 2; x < 32; x += 8) for (let y = 1; y < 4; y++) H(x + y, x + y + 3, y, "w"); line(g, 5, 5, 2, 13, "j"); line(g, 6, 5, 9, 13, "j"); line(g, 27, 5, 24, 13, "j"); line(g, 28, 5, 31, 13, "j"); })];
const BROOM = [draw(12, 22, (P, H, V, g) => { line(g, 1, 0, 7, 16, "t"); line(g, 2, 0, 8, 16, "t"); H(5, 10, 16, "j"); H(4, 11, 17, "f"); for (let x = 3; x <= 11; x += 1) V(x, 18, x % 2 ? 21 : 20, "f"); })];
const PADDLE = [draw(8, 23, (P, H, V, g) => { line(g, 1, 0, 4, 17, "q"); line(g, 2, 0, 5, 17, "q"); for (let y = 17; y < 23; y++) H(3, 6, y, y > 19 ? "R" : "t"); })];
const TUB = [draw(22, 12, (P, H, V) => { H(2, 19, 0, "R"); H(1, 20, 1, "R"); H(0, 21, 2, "q"); for (let y = 3; y < 12; y++) H(1, 20, y, "t"); H(1, 20, 4, "d"); H(1, 20, 9, "d"); for (const x of [6, 11, 16]) V(x, 3, 11, "j"); })];
const TUBFRONT = [draw(22, 12, (P, H, V) => { H(0, 21, 2, "q"); for (let y = 3; y < 12; y++) H(1, 20, y, "t"); H(1, 20, 4, "d"); H(1, 20, 9, "d"); for (const x of [6, 11, 16]) V(x, 3, 11, "j"); })];
// the paddle let go: it leans on the tub's rim
const PADDLELEAN = [draw(10, 23, (P, H, V, g) => { line(g, 0, 0, 6, 18, "q"); line(g, 1, 0, 7, 18, "q"); for (let y = 18; y < 23; y++) H(5, 8, y, y > 20 ? "R" : "t"); })];
// a heap on its sheet: dry; then for each colour wet, and half dried (from the top)
const heapArt = (c, low = c) => draw(18, 9, (P, H) => { H(8, 9, 0, c); H(7, 10, 1, c); H(6, 11, 2, c); H(4, 13, 3, c); H(3, 14, 4, c); H(2, 15, 5, low); H(0, 17, 6, "w"); H(0, 17, 7, "x"); H(3, 14, 6, low); if (low !== c) { H(3, 8, 4, low); H(4, 6, 3, low); } });
const DYES = ["R", "U", "Y", "V"], WET = ["$", "%", "&", "+"];
const HEAP = [...DYES.map((c) => heapArt(c)), ...DYES.flatMap((c, i) => [heapArt(WET[i]), heapArt(c, WET[i])])];
const GREY = [1, 2, 3].map((n) => draw(18, 9, (P, H) => { for (let y = 8 - n * 2 - 1; y < 9; y++) { const w = Math.min(8, 2 + (y - (8 - n * 2 - 1)) * 2); for (let x = 9 - w; x < 9 + w; x++) P(x, y, ["Q", "S", "Q", "M", "S", "C", "S", "K", "Q", "f"][(x * 7 + y * 3) % 10]); } }));
const DOOR = [draw(22, 38, (P, H, V) => {
  for (let y = 0; y < 38; y++) H(0, 21, y, "S"); for (let y = 4; y < 38; y++) H(4, 17, y, "E"); H(4, 17, 4, "j"); V(10, 5, 37, "F"); P(15, 22, "f");
  // a blue handprint on the frame
  H(0, 3, 16, "U"); H(0, 3, 17, "U"); H(0, 3, 18, "U"); P(0, 14, "U"); V(0, 14, 15, "U"); V(2, 13, 15, "U"); V(3, 14, 15, "U"); H(0, 2, 19, "U"); P(4, 17, "U"); P(5, 16, "U");
})];
const CHAIR = [draw(14, 20, (P, H, V) => { V(1, 0, 19, "t"); V(2, 0, 19, "q"); H(1, 12, 11, "q"); H(1, 12, 12, "t"); V(11, 13, 19, "t"); H(1, 4, 3, "t"); })];
const STEP = [draw(48, 5, (P, H) => { H(0, 47, 0, "x"); for (let y = 1; y < 5; y++) H(0, 47, y, "S"); })];
// the dog: walking (two), head down to its paws; four coloured paws
const DOG = [0, 1, 2].map((f) => draw(22, 14, (P, H, V) => {
  for (let y = 5; y < 10; y++) H(3, 14, y, "q"); V(2, 2, 6, "q"); P(1, 2, "q");
  const down = f === 2, hx = 14, hy = down ? 8 : 1;
  if (!down) for (let y = 3; y < 7; y++) H(13, 15, y, "q");
  for (let y = hy; y < hy + 5; y++) H(hx, hx + 4, y, "q"); H(hx + 4, hx + 6, hy + 3, "q"); H(hx + 4, hx + 6, hy + 4, "q"); P(hx + 6, hy + 3, "k"); P(hx + 3, hy + 2, "k"); V(hx, hy, hy + 3, "t"); V(hx + 1, hy + 1, hy + 3, "t");
  const legs = f === 1 ? [4, 8, 10, 14] : [3, 6, 11, 13];
  legs.forEach((x, i) => { V(x, 10, 12, "t"); H(x, x + 1, 13, ["R", "U", "Y", "V"][i]); P(x, 12, ["R", "U", "Y", "V"][i]); });
}));
// the dog asleep: the muzzle on its forepaws, an ear hanging, the tail round
const DOG_ASLEEP = [draw(23, 10, (P, H, V) => {
  H(4, 9, 1, "q"); H(2, 12, 2, "q"); for (let y = 3; y < 9; y++) H(1, 14, y, "q");
  H(3, 5, 4, "t"); P(6, 5, "t"); V(7, 6, 7, "t"); H(5, 8, 9, "q"); H(0, 1, 7, "j"); H(0, 6, 8, "j"); H(1, 5, 9, "j");
  H(14, 18, 2, "v"); for (let y = 3; y < 7; y++) H(14, 19, y, "v"); H(18, 22, 5, "v"); H(18, 22, 6, "v"); H(16, 21, 7, "v");
  P(22, 5, "k"); H(16, 17, 5, "k"); V(13, 3, 6, "j"); V(14, 2, 6, "j");
  H(12, 20, 8, "q"); H(13, 21, 9, "v");
})];
// the cat sitting: tail still, tail moved, head raised
const CAT = [0, 1, 2].map((f) => draw(13, 14, (P, H, V) => {
  const up = f === 2 ? -1 : 0;
  P(3, 1 + up, "M"); P(8, 1 + up, "M"); H(3, 4, 2 + up, "M"); H(7, 8, 2 + up, "M"); for (let y = 3; y < 7; y++) H(3, 8, y + up, "M");
  P(4, 4 + up, "k"); P(7, 4 + up, "k"); P(5, 5 + up, "p"); for (let y = 7 + up; y < 13; y++) H(y < 9 ? 3 : 2, y < 9 ? 8 : 9, y, "M"); V(5, 9, 12, "N"); H(2, 9, 13, "M");
  if (f === 1) V(11, 9, 12, "M"); else H(10, 12, 13, "M");
}));
// loose petals, one or two together
const PETAL = ["Y", "P", "w", "O", "V"].map((c) => draw(3, 2, (P, H) => { H(0, 1, 0, c); H(1, 2, 1, c); }));
// the image: a plain standing shape in a pale mantle, no face, on a small base
const IMAGE = draw(8, 11, (P, H) => {
  H(3, 4, 0, "w"); H(2, 5, 1, "w"); H(2, 5, 2, "i"); H(2, 5, 3, "w");
  for (let y = 4; y < 10; y++) { const w = y < 6 ? 2 : y < 8 ? 3 : 4; H(4 - w, 3 + w, y, "i"); H(4 - w + 1, 3 + w - 1, y, "w"); }
  H(3, 4, 1, "x"); H(3, 4, 2, "x"); H(0, 7, 10, "f");
});
// the float: a low cart covered in white and pale flowers, four posts and an
// arch of flowers over the image, two ropes running ahead to the pullers
function floatArt(wheel, cloth, canopy) {
  return draw(40, 40, (P, H, V) => {
    for (const x of [6, 13, 27, 34]) V(x, 10, 27, "x");
    if (canopy) { for (let y = 2; y < 8; y++) H(6 - (y >> 1), 34 + (y >> 1), y, y % 2 ? "N" : "l"); V(6, 8, 27, "t"); V(34, 8, 27, "t"); }
    else for (let i = 0; i <= 28; i++) { const x = 6 + i, y = Math.round(10 - 8 * Math.sin((Math.PI * i) / 28)); H(x, x + 1, y, i % 5 < 2 ? "w" : i % 5 < 4 ? "p" : "g"); H(x, x + 1, y + 1, i % 5 < 3 ? "w" : "p"); }
    IMAGE.forEach((r, y) => [...r].forEach((c, x) => { if (c !== "." && c !== "o") P(x + 15, y + 15, c); }));
    V(14, 19, 25, "x"); V(25, 19, 25, "x");
    for (let y = 26; y < 34; y++) H(3, 36, y, y === 26 ? "x" : "w");
    for (let i = 0; i < 34; i += 3) { const y = 27 + ((i / 3) % 3) * 2, c = (i / 3) % 2 ? "p" : "n"; H(3 + i, 4 + i, y, c); H(3 + i, 4 + i, y + 1, c); P(5 + i, y + 2, "h"); }
    if (cloth) { for (let y = 25; y < 31; y++) H(3, 36, y, (y + 1) % 3 ? "N" : "l"); }
    for (const x of [8, 30]) { for (const [dx, y] of [[-1, 34], [0, 34], [1, 34], [2, 34], [-2, 35], [3, 35], [-2, 36], [3, 36], [-2, 37], [3, 37], [-1, 38], [0, 38], [1, 38], [2, 38]]) P(x + dx, y, "d"); if (wheel) { V(x, 35, 37, "N"); V(x + 1, 35, 37, "N"); } else H(x - 1, x + 2, 36, "N"); }
  });
}
const FLOAT = [0, 1].flatMap((canopy) => [0, 1].map((w) => floatArt(w, canopy > 0, canopy > 0)));
// a rope from the cart's front to the first puller's shoulder: its length and
// how far up the cart's end is, art px
const ROPES = [[44, 7], [56, 1], [19, 7], [31, 1]];
const ROPE = ROPES.map(([len, drop]) => draw0(60, 14, (P) => { for (let x = 0; x < len; x++) { const u = x / (len - 1), y = Math.round(2 + drop * (1 - Math.min(1, u * 2.4)) + 2 * Math.sin(Math.PI * u)); P(x, y, x % 3 ? "f" : "t"); P(x, y + 1, "t"); } }));
const FAR = [draw(14, 16, (P, H, V) => { for (let i = 0; i <= 10; i++) { const y = Math.round(6 - 5 * Math.sin((Math.PI * i) / 10)); H(1 + i, 2 + i, y, i % 3 ? "w" : "p"); } V(2, 6, 10, "x"); V(11, 6, 10, "x"); H(5, 8, 7, "i"); H(5, 8, 8, "i"); H(4, 9, 9, "w"); H(0, 13, 10, "w"); H(0, 13, 11, "p"); H(0, 13, 12, "w"); H(2, 3, 14, "d"); H(10, 11, 14, "d"); })];

const ART = Object.assign({}, PEOPLE_ART, HANDS_ART);
const THINGS = {
  tile: TILES, mould: MOULDS, stack: STACK, tin: TIN, sack: SACK, board: BOARD, brush: BRUSH, bucket: BUCKET, pot: POT, tray: TRAY, cup: CUP, bread: BREAD, roll: ROLL, can: CAN, jug: JUG,
  orn: ORN, lamp: LAMP, stand: STAND, ladder: LADDER, handcart: HANDCART, barrier: BARRIER, broom: BROOM, paddle: PADDLE, tub: TUB, heap: HEAP, grey: GREY, tubfront: TUBFRONT, paddlelean: PADDLELEAN, tie: TIE, door: DOOR, chair: CHAIR, step: STEP,
  dog: DOG, dogasleep: DOG_ASLEEP, rag: RAG, bunch: BUNCH, rider: RIDER, cat: CAT, petal: PETAL, float: FLOAT, rope: ROPE, far: FAR,
};
for (const [n, f] of Object.entries(THINGS)) ART[n] = { frames: f, pal: NN_PAL, ...(["tile", "rope", "petal"].includes(n) ? { ring: false } : {}) };
const PAINTED = Object.fromEntries(Object.entries(ART).map(([n, a]) => [n, lazyArt({ [n]: a })]));
const art = (n) => PAINTED[n]()[n];

// ---- the plan
function sceneOf(ctx) {
  const k = cell(ctx);
  if (!ctx.dayIndex) return [["quiet-street"], ["quiet-street"], ["dyeing"], ["closing-street"], ["hanging", ctx.lastPhase === "dusk" ? "making" : "first-moulds"], ["making", "coffee"]][k];
  return [["waiting-row", "passing", "walked-away"], ["sweeping"], ["asleep"], ["asleep"], ["street-again"], ["street-again"]][k];
}
// "A then B", "A, B, then C", and the night's two in turn
function planOf(ctx, st = {}) {
  const k = cell(ctx), list = sceneOf(ctx), key = `${ctx.dayIndex || 0}-${k}`, n = (st.n && st.n[key]) || 0;
  return { key, n, scene: list[k === 5 && !ctx.dayIndex ? n % list.length : Math.min(n, list.length - 1)] };
}
const weatherOf = (ctx) => {
  const f = ctx.family, t = typeof ctx.temperature === "number" ? ctx.temperature : 18;
  const storm = f === "storm", rain = storm || f === "rain", snow = f === "snow", cold = !rain && (snow || t < 8);
  return { rain, storm, snow, cold, chilly: snow || t < 8, hot: t >= 28, fog: f === "fog", wind: windOf(ctx) === 2, wear: rain ? "rain" : cold ? "coat" : "" };
};
// how far the carpet runs, and how it looks, in each scene
const CARPET = { "quiet-street": "none", dyeing: "yard", "closing-street": "none", hanging: "none", "first-moulds": "lines", making: "third", coffee: "third", "waiting-row": "whole", passing: "whole", "walked-away": "blur", sweeping: "blur", asleep: "tint", "street-again": "tint" };

// ---- the stage: a street STAGE_H px high; FEET is where the neighbours
// kneel beyond the carpet, the carpet lies below it, a kerb on either side
// WORK is the carpet's edge, where they kneel to work; BACK the pavement.
const STAGE_H = 116, FEET = 84, WORK = 88, BACK = 76, CARPET_Y = FEET + 4, TW = 28, WALK_Y = FEET + 16, KERB = FEET - 4, NEAR = STAGE_H - 2;
const img = (name, f, x, y, attrs = "", flip = false, style = "") => frameHtml(art(name), f, Math.round(x), Math.round(y), { attrs, flip, style });
const box = (x, y, w, h, css, attrs = "") => `<div ${attrs} style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${css}"></div>`;
// a thing standing on the road: its middle at x, its foot at y
const standing = (name, f, x, y, attrs, flip, style) => img(name, f, x - art(name).w / 2, y - art(name).h + 2, attrs, flip, style);
// the flower stands: at the street's two ends while the carpet is laid, clear
// of the kneelers' heads; between the watchers when it is whole
const standsAt = (R, carpet) => (["whole", "blur", "tint"].includes(carpet) ? (R >= 254 ? [46, R - 46] : [R - 14]) : R >= 272 ? [14, R - 14] : [R - 14]);

// ---- the carpet, tile by tile: { x, k (which pattern), s (its state) }.
// A state is "empty", "outlined", "sharp" (just filled), "ran" (rain),
// "prints" (feet), "marked" (wheels), "blur" (walked over) or "tint" (swept:
// only a breath of the mixed colours is left).
// Fret, flower, bird, and again; now and then a diamond among them.
const ROUND = [0, 1, 2, 0, 1, 3, 2], tileAt = (j) => ROUND[((j % 7) + 7) % 7];
// the street's tiles in one state, tile 0 at x0
function laid(R, x0, state) {
  const list = [];
  for (let j = -Math.ceil(x0 / TW); x0 + j * TW < R; j++) list.push({ x: x0 + j * TW, k: tileAt(j), j, s: typeof state === "function" ? state(j) : state });
  return list;
}
const whole = (R, state = "sharp") => laid(R, 0, state);
const BLEED = { fret: ["#d2323c", "#e58a8e"], flower: ["#7a3f9c", "#f2c230"], bird: ["#f2c230", "#2f74d0"], diamond: ["#1f9e9a", "#e0528f"] };
function layerHtml(t, cut, w) {
  if (t.s === "empty") return '<div data-nn="layer"></div>';
  let s = "";
  if (t.s !== "outlined") s += img("tile", STATES.indexOf(t.s) * 4 + t.k, -cut, 2, "", false, t.s === "tint" ? "opacity:.2" : "");
  else s += box(-cut, 4, 1, 16, "background:rgba(246,243,234,.4)");
  // the plain edge lines; rain breaks them and the colours run to the kerb
  if (t.s !== "tint") for (const y of [0, 22]) s += box(0, y, w, 2, `background:${t.s === "blur" ? "#b9b0a4" : "#f6f3ea"}`, 'data-nn="edge"');
  if (t.s === "ran") for (const [x, y, wd, h, c] of [[2, 22, 5, 4, 1], [10, 21, 4, 5, 0], [20, 22, 5, 3, 1]]) s += box(x - cut, y, wd, h, `background:${BLEED[KINDS[t.k]][c]};border-radius:0 0 2px 2px;opacity:.5`, 'data-nn="bleed"');
  return `<div data-nn="layer" style="position:absolute;left:0;top:0;width:${w}px;height:28px">${s}</div>`;
}
const cutOf = (t) => Math.max(0, -t.x);
function tileHtml(t, i, R) {
  const cut = cutOf(t), w = Math.min(TW, R - t.x) - cut;
  return w < 2 ? "" : `<div data-nn="tile" data-i="${i}" data-k="${KINDS[t.k]}" data-state="${t.s}" style="position:absolute;left:${t.x + cut}px;top:${CARPET_Y}px;width:${w}px;height:28px;overflow:hidden">${layerHtml(t, cut, w)}</div>`;
}
// Tile i turns to state st: at once, or in ms from its one side to the other
// (d 1: from the left), as the wheel, the foot or the broom goes over it.
function turnTile(X, i, st, ms = 0, d = 1) {
  const t = X.data.tiles[i];
  if (!t || t.s === st) return;
  t.s = st;
  const el = stageEls(X, "tile").find((e) => +e.dataset.i === i);
  if (!el) return;
  const old = [...el.children], cut = cutOf(t), shut = d > 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)", gone = d > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", open = "inset(0 0 0 0)";
  el.insertAdjacentHTML("beforeend", layerHtml(t, cut, parseFloat(el.style.width)));
  el.dataset.state = st;
  const clear = () => old.forEach((o) => o.remove());
  if (!ms) return clear();
  X.run.fx(el.lastElementChild, [{ clipPath: shut }, { clipPath: open }], { duration: ms });
  for (const o of old) X.run.fx(o, [{ clipPath: open }, { clipPath: gone }], { duration: ms, fill: "forwards" }).finished.then(clear, clear);
}

// (the string sags a little; the lamps stay above the tallest hat)
const SAG = 4;
// the lamps and ornaments of a string R px long: [x, y, ornament or -1 (a lamp)]
function hangingsOf(R) {
  const n = Math.max(3, Math.floor((R - 24) / 34));
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n, x = Math.round(12 + t * (R - 24));
    return [x, Math.round(3 + SAG * Math.sin(Math.PI * t)), i % 2 ? -1 : (i >> 1) % 3];
  });
}
function stageHtml(d) {
  const { R, w } = d;
  let s = "";
  if (d.carpet === "yard") {
    s += box(0, FEET - 6, R, STAGE_H - FEET + 6, "background:rgba(196,150,100,.55);border-top:2px solid rgba(110,80,60,.8)", 'data-nn="yard"');
  // the yard's porch roof, over the tub, the heaps and the people
  if (d.porch) s += [6, R - 12].map((x) => box(x, 12, 5, FEET - 6, "background:#8a6038;border:1px solid #3a2a22", 'data-nn="post"')).join("") + box(2, 2, R - 6, 12, "background:repeating-linear-gradient(180deg,#9a4f48 0 4px,#6e362f 4px 6px);border:1px solid #3a2a22;border-radius:2px", 'data-nn="porch"');
  } else {
    // the asphalt, flat, between its two kerbs
    const kerb = w.snow ? "#f4f8ff" : "#b9b2a6", edge = w.snow ? "box-shadow:0 0 0 1px #9fb0c8;" : "";
    s += box(0, FEET - 6, R, STAGE_H - FEET + 6, `background:rgba(34,32,42,${w.snow ? 0.8 : 0.6})`, 'data-nn="road"');
    // the pavement behind, where grandmother walks with the coffee
    if (d.carpet === "third") s += box(0, FEET - 15, R, 7, `background:${w.snow ? "#dfe7f2" : "#7d756c"}`, 'data-nn="pavement"');
    s += box(0, FEET - 8, R, 3, `background:${kerb};${edge}`, 'data-nn="kerb"') + box(0, STAGE_H - 3, R, 3, `background:${kerb};${edge}`, 'data-nn="kerb"');
  }
  (d.tiles || []).forEach((t, i) => { s += tileHtml(t, i, R); });
  // the strings from house to house, the ornaments and the plain lamps
  if (d.hang) {
    const list = hangingsOf(R);
    let h = "", px = 0, py = 2, line1 = "";
    for (const [x, y] of [...list, [R, 2]]) {
      const len = Math.hypot(x - px, y - py);
      line1 += box(px, py, Math.ceil(len), 1, `background:#6b6258;transform-origin:0 0;transform:rotate(${Math.atan2(y - py, x - px)}rad)`, 'data-nn="string"');
      [px, py] = [x, y];
    }
    h += `<div data-nn="strings" style="position:absolute;left:0;top:0;width:${R}px;height:20px">${line1}</div>`;
    let lamp = 0;
    list.forEach(([x, y, o], i) => {
      if (d.hang === "star") { if (i === list.length >> 1) h += img("orn", 1, x - 14, y, 'data-nn="orn" data-o="1"'); return; }
      if (d.hang === "bare") return;
      if (w.storm && o >= 0 && (i === 0 || i === 4)) return;
      let one = "";
      if (o >= 0) one = img("orn", o, x - 14, y, `data-nn="orn" data-o="${o}"`);
      else {
        const lit = d.lit === true || lamp < d.lit;
        lamp++;
        if (lit) one = steadyGlowHtml(w.fog ? 46 : 28, x, y + 11, { opacity: w.fog ? 0.8 : 0.55, attrs: 'data-nn="glow"' });
        one += img("lamp", lit ? 1 : 0, x - 8, y, `data-nn="lamp" data-lit="${lit ? 1 : 0}"`);
      }
      // (d.hung: which of them are up already, while they are being hung)
      h += `<div data-nn="hung" data-h="${i}" style="position:absolute;left:0;top:0;opacity:${!d.hung || d.hung[i] ? 1 : 0}">${one}</div>`;
    });
    if (w.storm && d.hang === 1) (d.fallen || [R * 0.3 + 14, R * 0.62 + 14]).forEach((x, i) => { h += img("orn", i * 2, x - 14, KERB - 16, 'data-nn="fallen"'); });
    // the flower stands on the kerbs, set there at dusk
    if (d.hang === 1) standsAt(R, d.carpet).forEach((x, i) => { s += standing("stand", 0, x, FEET - 2, 'data-nn="stand"', false, `opacity:${d.stands == null || i < d.stands ? 1 : 0}`); });
    s = box(0, 0, 3, FEET - 8, "background:rgba(138,96,56,.75)", 'data-nn="house"') + box(R - 3, 0, 3, FEET - 8, "background:rgba(138,96,56,.75)", 'data-nn="house"') + s + `<div data-nn="hangings" style="position:absolute;left:0;top:0;width:${R}px;height:40px">${h}</div>`;
  }
  if (w.fog) for (const [x, dir] of [[0, 90], [R - Math.round(R * 0.3), 270]]) s += box(x, FEET - 30, Math.round(R * 0.3), STAGE_H - FEET + 30, `background:linear-gradient(${dir}deg,rgba(205,212,222,.85),rgba(205,212,222,0))`, 'data-nn="fog"');
  for (const [name, f, x, y, key, flip] of d.props || []) s += standing(name, f, x, y, `data-nn="${key || name}"`, flip);
  return s;
}
// the plastic sheet over the kneelers in rain: on two poles; in storm it is
// tied low from house to house
const sheetHtml = (x, y, wd, h) => box(x, y, wd, 9, "background:rgba(200,222,236,.55);border:2px solid #7c93a8;border-radius:6px 6px 2px 2px", 'data-nn="sheet"') +
  box(x + 2, y + 13, 3, h - 13, "background:#8a6038", 'data-nn="pole"') + box(x + wd - 1, y + 13, 3, h - 13, "background:#8a6038", 'data-nn="pole"');
const tiedHtml = (x, y, wd) => box(x + 5, y, wd - 14, 11, "background:rgba(200,222,236,.55);border:2px solid #7c93a8;border-radius:2px 2px 50% 50%/2px 2px 9px 9px", 'data-nn="sheet"') +
  [[x + 1, 1], [x + wd - 7, -1]].map(([tx, d]) => box(tx, y - 4, 6, 9, `border:2px solid #d9c48f;border-${d > 0 ? "left" : "right"}-width:3px;border-radius:3px;box-sizing:border-box`, 'data-nn="tie"')).join("");

// ---- the stage on a card, or along the bottom of the screen
const CARD_NEED = 150;
function stageCards(run) {
  const roomOf = (c) => (c.room != null ? c.room : c.top - KEEP.y);
  const fit = DECOR.forDecor(run.owner).filter((c) => c.width >= CARD_NEED && c.top >= 0 && c.top < innerHeight * 0.9 && roomOf(c) >= STAGE_H - 4);
  const own = ownCard(run);
  fit.sort((a, b) => (a.el === own) - (b.el === own) || (b.width >= 260) - (a.width >= 260) || (b.width >= 180) - (a.width >= 180) || inkCost(a, a.l + 3, a.width - 6, STAGE_H) / a.width - inkCost(b, b.l + 3, b.width - 6, STAGE_H) / b.width || a.top - b.top);
  return fit;
}
const sizeOf = (R) => (R >= 254 ? "wide" : R >= 174 ? "mid" : "narrow");
function dress(run, id, card, data) {
  return run.decorate({
    id, zone: "centre-top", at: 0.5, inset: 3, sink: 2, w: data.R, h: STAGE_H, pick: onCardEl(card.el), grow: (b) => fadeIn(b, 600), leave: fadeOut, data, slide: false,
    draw: (b) => { b.el.innerHTML = stageHtml(b.data); animateStage(run, b.el, b.data); },
  });
}
function animateStage(run, el, d) {
  if (d.w.wind) for (const o of el.querySelectorAll('[data-nn="orn"]')) run.fx(o, [{ transform: "scaleX(1)" }, { transform: "scaleX(.25)" }, { transform: "scaleX(1)" }], { duration: 900, iterations: Infinity });
  if (d.hang === "star") for (const o of el.querySelectorAll('[data-nn="orn"]')) run.fx(o, [{ transform: "scaleX(1)" }, { transform: "scaleX(.15)" }, { transform: "scaleX(-1)" }, { transform: "scaleX(.15)" }, { transform: "scaleX(1)" }], { duration: 2600, iterations: Infinity });
}
// The street stays up from one sequence to the next of the window on the same
// card, with its strings and its carpet; on another card the old one goes.
function street(run, id, card, data) {
  const kept = run.nnKept || (run.nnKept = {}), d = propLive(kept[id]), b = d && firstBox(d);
  if (b && b.card.el === card.el && d.data.R === data.R) return d;
  if (d) DECOR.remove(d, true);
  return (kept[id] = dress(run, id, card, data));
}
const set = (X, o) => {
  Object.assign(X.data, o);
  if (X.deco) { if (propLive(X.deco)) { const was = X.deco.data; X.deco.data = X.data; DECOR.redraw(X.deco); if (was !== X.data && X.soft && X.deco.g) X.run.fx(X.deco.g, [{ opacity: 0.1, offset: 0 }], { duration: 600 }); } }
  else { X.ground.innerHTML = stageHtml(X.data); animateStage(X.run, X.ground, X.data); }
};
const stageEls = (X, sel) => [...((X.deco ? firstBox(X.deco)?.el : X.ground)?.querySelectorAll(`[data-nn="${sel}"]`) || [])];

// ---- actors
const ax = (X, x) => X.bx + x, ay = (X, y) => X.by + y;
const BELOW = (GH - 1 - GY) * 2;
// who is nearer stands in front (kerb things 1, tins 2, a mould in use 3)
const depth = (a, z) => { a.el.style.zIndex = z; };
const depthOf = (y) => Math.max(4, 5 + Math.round((y - FEET) / 3));
// everybody plays inside the street: past a house at its end nobody is seen
const enter = (X, a) => { X.clip.appendChild(a.el); X.all.push(a); };
// a neighbour, its ground point at stage (x, y), facing d
function person(X, who, x, y = FEET, d = 1, pose = "stand", o = {}) {
  const dyed = !FIGS[who].walker && (o.dyed != null ? o.dyed : X.dyed), wear = o.wear != null ? o.wear : X.w.wear;
  const hat = !!(o.hat && FIGS[who].hat && wear !== "rain");
  const name = sheetName(who, wear, dyed, hat);
  const a = X.C.actor(art(name), who, { speed: o.speed || 40, cycle: 560 });
  Object.assign(a, { who, dyed, sheet: name, held: {}, pn: pose, fy: y });
  a.el.dataset.sheet = name;
  a.el.style.opacity = "0";
  enter(X, a);
  at(X, a, x, y, d);
  pos(X, a, pose, d);
  return a;
}
function at(X, a, x, y = a.fy, d = a.d) { a.fy = y; X.C.place(a, ax(X, x), ay(X, y) + BELOW, d); depth(a, a.z || depthOf(y)); }
const xOf = (X, a) => a.x - X.bx;
function pos(X, a, p, d = a.d) {
  a.pn = p;
  X.C.pose(a, frameOf(a.who, p), d);
  a.el.dataset.p = p;
  follows(a);
}
// what a hand holds goes with it
function follows(a) {
  const j = joints(FIGS[a.who], a.pn);
  for (const w of Object.values(a.held)) {
    const h = w.back ? j.b : j.f;
    w.el.style.left = `${2 * (h[0] + w.dx)}px`;
    w.el.style.top = `${2 * (h[1] + w.dy)}px`;
  }
  if (a.hands) setFrame(a.hands, art(`hands_${a.who}${a.dyed ? "_d" : ""}`), frameOf(a.who, a.pn));
}
// sprite `name`, its art corner (dx, dy) art px from the front (or back) hand
function hold(a, key, name, f, dx, dy, back = false) {
  let w = a.held[key];
  if (w) setFrame(w.el, art(name), f);
  else {
    const el = wearFrame(a.el, art(name), 0, 0, key, f);
    for (const an of el.getAnimations()) an.cancel();
    w = a.held[key] = { el };
    if (a.hands) { a.hands.sfOut = true; a.hands.remove(); }
    a.hands = wearFrame(a.el, art(`hands_${a.who}${a.dyed ? "_d" : ""}`), 0, 0, "hands", frameOf(a.who, a.pn));
    for (const an of a.hands.getAnimations()) an.cancel();
  }
  Object.assign(w, { name, f, dx, dy, back });
  follows(a);
}
function letGo(a, key) {
  const w = a.held[key];
  if (w) { w.el.sfOut = true; w.el.remove(); delete a.held[key]; }
  if (a.hands && !Object.keys(a.held).length) { a.hands.sfOut = true; a.hands.remove(); a.hands = null; }
}
// What `a` holds goes over into `b`'s hand where it is: b's hand is on it,
// then a lets go. The two face each other.
async function handOver(X, a, b, key, ms = 450) {
  const w = a.held[key], sp = art(w.name), j = joints(FIGS[a.who], a.pn), h = w.back ? j.b : j.f, jb = joints(FIGS[b.who], b.pn).f;
  const cx = a.x + a.d * (2 * (h[0] + w.dx) + sp.w / 2 - a.w / 2), top = a.y - a.h + 2 * (h[1] + w.dy);
  await wait(X, ms);
  hold(b, key, w.name, w.f, ((cx - b.x) * b.d + b.w / 2 - sp.w / 2) / 2 - jb[0], (top - b.y + b.h) / 2 - jb[1]);
  letGo(a, key);
  await wait(X, ms);
}
// a thing of its own on the road: its middle at stage x, its foot at y
function thing(X, name, f, x, y, key = name, d = 1, z = 1) {
  const a = X.C.actor(art(name), key);
  X.C.pose(a, f, d);
  a.f = f;
  a.el.style.opacity = "0";
  depth(a, z);
  enter(X, a);
  X.C.place(a, ax(X, x), ay(X, y) + 2, d);
  return a;
}
// (visibility too: a fade that ends late must not bring back who was hidden)
const there = (a) => { a.el.style.opacity = "1"; a.el.style.visibility = ""; a.out = false; return a; };
const hide = (a) => { a.el.style.opacity = "0"; a.el.style.visibility = "hidden"; a.out = true; };
const put = (X, a, x, y) => X.C.place(a, ax(X, x), ay(X, y) + 2, a.d);
const turn = (X, a, f, d = a.d) => { a.f = f; X.C.pose(a, f, d); };
const wait = (X, ms) => $(X.C.wait(ms));
async function act(X, a, p, ms, d = a.d) { pos(X, a, p, d); return wait(X, ms); }
const fade = (X, a, from, to, ms = 700) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
const reveal = (X, list = X.all) => { for (const a of list) { if (a.out) continue; a.el.style.opacity = "1"; fade(X, a, 0, 1, 600).catch(() => {}); } };
// the scene's end: only what is still on the stage fades (who left is gone)
const vanish = async (X, list = X.all) => { await $(Promise.all(list.filter((a) => !a.out && a.el.style.opacity !== "0").map((a) => fade(X, a, 1, 0, 600))).then((r) => r.every(Boolean))); };
// walk to stage (x, y); laden: the arms stay as they carry
async function walk(X, a, x, y = a.fy, o = {}) {
  const from = a.x, to = ax(X, x), y0 = a.y, y1 = ay(X, y) + BELOW, ms = o.ms || Math.max(200, (Math.hypot(to - from, y1 - y0) / (o.speed || a.speed)) * 1000);
  const d = o.d || Math.sign(to - from) || a.d;
  const carry = o.pose ? null : Object.keys(a.held).length;
  X.C.pose(a, -1, d);
  a.el.dataset.p = "walk";
  a.pn = o.pose || (carry ? "carry" : "stand");
  follows(a);
  depth(a, a.z || Math.max(depthOf(a.fy), depthOf(y)));
  X.C.cycle(a, frameOf(a.who, o.pose || (carry ? "carry1" : "walk0")), o.n || (carry ? 2 : 4), a.cycle / (carry || o.n === 2 ? 2 : 1), d);
  a.x = to; a.y = y1; a.fy = y;
  if (!(await X.C.move(a.el, [X.C.at(a, from, y0), X.C.at(a, to, y1)], ms))) throw STOP;
  depth(a, a.z || depthOf(y));
  pos(X, a, o.end || (carry ? "carry" : "stand"), d);
}
// in from past the house at the street's end, and out behind it
async function comeIn(X, a, side, x, y = a.fy, o = {}) {
  at(X, a, side < 0 ? -(o.far || 30) : X.R + (o.far || 30), o.y0 != null ? o.y0 : y, -side);
  there(a);
  await walk(X, a, x, y, o);
}
async function goOff(X, a, side, o = {}) {
  await walk(X, a, side < 0 ? -34 : X.R + 34, a.fy, o);
  hide(a);
}
// breath in the cold, from the mouth of the pose that is shown
function breathing(X) {
  if (!X.w.chilly) return;
  const go = async (n) => {
    for (;;) {
      if (!(await X.C.wait(900))) return;
      X.all.forEach((a, i) => {
        if (!a.who || a.out || (i + n) % 2 || !shown(a.el)) return;
        // (while walking, from where it is now; else from where it was put)
        const p = a.el.dataset.p === "walk" ? actorAt(a.el) : a;
        if (!p || p.x < X.bx + 12 || p.x > X.bx + X.R - 12) return;
        const j = joints(FIGS[a.who], a.pn), back = j.face === 4 || j.face === 6, m = onActor(p, [2 * (j.head[0] + (back ? 0 : FIGS[a.who].hw)), 2 * (j.head[1] + 5)]), d = back ? -p.d : p.d;
        steam(X, m.x + d, m.y + 3, d, a.el.dataset.p === "walk" ? 46 : 6);
      });
      n++;
    }
  };
  go(0).catch(() => {});
}
function steam(X, x, y, d, far) {
  const el = document.createElement("div");
  el.dataset.nn = "breath";
  el.style.cssText = `position:absolute;left:${Math.round(d > 0 ? x : x - 10)}px;top:${Math.round(y)}px;width:8px;height:5px;border-radius:50%;background:#eef5fd;border:1px solid #8a9fbe;opacity:0`;
  X.run.stage.appendChild(el);
  const a = X.run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${(d * far) / 2}px,-1px) scale(1)`, opacity: 0.95, offset: 0.4 }, { transform: `translate(${d * far}px,-3px) scale(1.2)`, opacity: 0 }], { duration: 1100 });
  a.finished.then(() => el.remove(), () => el.remove());
}
// small bits that fall, run or blow: n of them, w × h px, from stage (x, y)
// by (dx, dy) in ms
function bits(X, name, x, y, o) {
  for (let i = 0; i < (o.n || 1); i++) {
    const el = document.createElement("div"), jx = (Math.random() - 0.5) * (o.spread || 0);
    el.dataset.nn = name;
    el.style.cssText = `position:absolute;left:${Math.round(ax(X, x + jx))}px;top:${Math.round(ay(X, y))}px;width:${o.w || 2}px;height:${o.h || 2}px;background:${o.colour};border-radius:${o.round || 0}px;opacity:0`;
    // (o.behind: inside the street and behind the row)
    if (o.behind) { el.style.zIndex = 2; X.clip.appendChild(el); } else X.run.stage.appendChild(el);
    const mid = o.wave ? `translate(${o.dx * 0.5}px,${o.dy * 0.5 - o.wave}px)` : `translate(${o.dx * 0.5}px,${o.dy * 0.5}px)`;
    X.run.fx(el, [{ transform: "translate(0,0)", opacity: 0 }, { transform: `translate(${o.dx * 0.08}px,${o.dy * 0.08}px)`, opacity: 1, offset: 0.1 }, { transform: mid, opacity: 1, offset: 0.5 }, ...(o.last ? [{ opacity: 1, offset: o.last }] : []), { transform: `translate(${o.dx}px,${o.dy}px)`, opacity: o.stay ? 1 : 0 }], { duration: o.ms || 400, delay: i * (o.gap || 50) }).finished.then(() => el.remove(), () => el.remove());
  }
}
const COLOUR = { R: "#d2323c", w: "#f6f3ea", Y: "#f2c230", U: "#2f74d0", O: "#ee7c22", V: "#2f9a52", I: "#7a3f9c", T: "#1f9e9a" };
// In wind a thin coloured wisp lifts now and then from a fresh pattern, until
// that tile is wetted (X.fresh: the tiles still dry).
function blowing(X) {
  if (!X.w.wind) return;
  (async () => {
    for (let n = 0; ; n++) {
      if (!(await X.C.wait(420))) return;
      const dry = [...X.fresh], i = dry[n % Math.max(1, dry.length)], t = X.data.tiles[i];
      if (!t) continue;
      const c = BLEED[KINDS[t.k]][n % 2];
      bits(X, "wisp", t.x + 6 + (n % 3) * 7, CARPET_Y + 4 + (n % 2) * 8, { w: 12, h: 3, round: 3, colour: c, dx: 64, dy: -26, wave: 7, ms: 1900, last: 0.85 });
      bits(X, "wisp", t.x + 2 + (n % 3) * 7, CARPET_Y + 9 + (n % 2) * 6, { w: 7, h: 3, round: 2, colour: BLEED[KINDS[t.k]][0], dx: 50, dy: -18, wave: 5, ms: 1700, last: 0.85 });
    }
  })().catch(() => {});
}
// y: how high its edge hangs; z: before the heads, or behind them
function hangSheet(X, x0, x1, y = X.w.storm ? FEET - 56 : FEET - 57, z = 12) {
  if (!X.w.rain) return;
  const storm = X.w.storm, el = document.createElement("div");
  el.style.cssText = `position:absolute;left:0;top:0;opacity:0;z-index:${z}`;
  el.innerHTML = storm ? tiedHtml(ax(X, 0), ay(X, y), X.R) : sheetHtml(ax(X, x0), ay(X, y), x1 - x0, FEET - y);
  X.clip.appendChild(el);
  X.C.move(el, [{ opacity: 0, transform: storm ? "translateY(-16px)" : "translateY(0)" }, { opacity: 1, transform: "translateY(0)", offset: 1 }], storm ? 1400 : 600).catch(() => {});
}

// ---- the night's work: who kneels at which tile. Tile 0 lies at x0; a pair
// has one on each side of its tile, the young man works alone. Everybody has
// a place of their own at every width: PLANS are tried from the fullest, and
// `aside` and `held` are where somebody sits who has no tile (px from the
// middle of tile 0); `far` is the last one's farthest place.
const SEAT = 28, SEAT_GIRL = 26, ROOM = 30;
const PLANS = [
  { boy: true, pair: [0, 1, 2, 3], two: [4, 5], one: [6, 7], aside: [142, 178], far: 224 },
  { boy: true, pair: [0, 1], two: [4], one: [6], far: 196 },
  { boy: false, pair: [0, 1], two: [4], one: [6], far: 196 },
  { boy: false, pair: [0, 1], two: [3], one: [5], aside: [86, 120], far: 168 },
];
// in storm they kneel close together in the middle, and the young man holds
// the low sheet down
const STORM = [true, false].map((boy) => ({ boy, pair: [0, 1], two: [3], one: [], aside: [86, 120], held: [146, 154], far: 154 }));
const upTo = (n) => Array.from({ length: n }, (_, i) => i);
function rowOf(R, storm = false) {
  const size = sizeOf(R), few = { size, two: [], one: [] };
  if (size === "narrow") return { ...few, boy: false, x0: 34, pair: upTo(Math.min(3, Math.floor((R - 112) / TW) + 1)) };
  if (size === "mid") { const x0 = R >= 176 ? 70 : 62; return { ...few, boy: true, x0, pair: upTo(Math.min(4, Math.floor((R - x0 - 78) / TW) + 1)) }; }
  for (const p of storm ? STORM : PLANS) {
    const lo = p.boy ? 82 : R >= 272 ? 52 : 34, hi = R - 52 - p.far;
    if (hi >= lo) return { size, ...p, x0: storm ? Math.max(lo, Math.min(hi, Math.round(R / 2) - 77)) : hi };
  }
}
// the places of each team, one after the other, from the middle of tile 0
function seatsOf(L) {
  return [
    L.pair.map((j) => [j * TW - SEAT, j * TW + SEAT_GIRL]),
    [...L.two.map((j) => [j * TW - SEAT, j * TW + SEAT]), ...(L.aside ? [L.aside] : [])],
    L.held ? L.held.map((x) => [x]) : L.one.map((j) => [j * TW + SEAT]),
  ].filter((t) => t.length);
}
// How far the team to the right must have come before this one moves to
// `seats`: to its first place from which nobody is crowded any more.
const gateOf = (seats, right) => right.findIndex((s) => s[0] - seats[seats.length - 1] >= ROOM);
const LIFT = [0, -10, -22, -30], LIFTPOSE = ["set", "half", "lift", "lift2"];
const TIN_OF = { R: 0, w: 1, Y: 2, U: 3, O: 4, V: 5 };
async function makingScene(X) {
  const w = X.w, L = rowOf(X.R, w.storm), { size, x0, pair, two, one } = L, todo = [...pair, ...two, ...one];
  const zero = x0 + TW / 2, mid = (j) => zero + j * TW, places = seatsOf(L), last = zero + Math.max(...places.flat(2));
  set(X, { tiles: laid(X.R, x0, (j) => (w.rain && pair.slice(0, 2).includes(j) ? "ran" : todo.includes(j) ? "outlined" : "sharp")), hang: 1, props: [], fallen: size === "wide" ? [last + 32, last + 62].filter((x) => x <= X.R - 40) : [] });
  const ix = (j) => X.data.tiles.findIndex((t) => t.j === j);
  // on the kerb, behind the row: the moulds still to be used lean there, each
  // by the place it is for, and sacks; a tin stands by every place
  if (x0 > 150) thing(X, "stack", 1, x0 - 96, KERB - 1, "stack");
  if (L.boy) thing(X, "sack", 2, x0 - 44, KERB, "sack");
  if (size === "wide") thing(X, "sack", 0, x0 - (L.boy ? 62 : 34), KERB, "sack");
  const moulds = {}, tins = {};
  for (const j of todo) {
    moulds[j] = thing(X, "mould", LEANS(tileAt(j)), mid(j), KERB, "mould");
    tins[j] = (j === 0 ? ["R", "w"] : [tileAt(j) === 1 ? "Y" : tileAt(j) === 2 ? "U" : tileAt(j) === 3 ? "O" : "R"]).map((c, i) => Object.assign(thing(X, "tin", TIN_OF[c], mid(j) + (j === 0 ? i * 14 - 10 : j === 6 || j === 7 || (L.one.includes(j)) ? 6 : -6), FEET + 2, "tin", 1, 2), { c }));
  }
  const DIRS = [[1, -1], [1, -1], [-1]], CAST = [["maker", "girl"], ["mother", "father"], ["young"]];
  const teams = places.map((stops, t) => ({ js: [pair, two, one][t], stops, at: 0, dirs: DIRS[t], who: CAST[t].map((n, i) => person(X, n, zero + stops[0][i], WORK, DIRS[t][i], "set")) }));
  teams.forEach((T, t) => { T.right = teams[t + 1]; });
  const [A, B, C] = teams, [old, girl] = A.who;
  for (const T of teams) if (T.js.length && !(w.rain && T === A)) { const m = moulds[T.js[0]]; depth(m, 3); turn(X, m, tileAt(T.js[0]) * 3); put(X, m, mid(T.js[0]), CARPET_Y + 22); }
  const held = L.held ? C.who[0] : null;
  if (held) { pos(X, held, "hold"); hold(held, "tie", "tie", 0, -1, -4); }
  hangSheet(X, Math.max(4, zero + places[0][0][0] - 26), Math.min(X.R - 6, last + 24));
  // (in storm they start wider apart and move together under the low sheet)
  const spread = (k) => { const c = X.R / 2; for (const T of teams) for (const a of T.who) at(X, a, xOf(X, a) + (xOf(X, a) < c ? -k : k)); };
  if (w.storm) { spread(10); for (const a of teams.flatMap((T) => T.who)) if (a !== held) pos(X, a, "kneel"); }
  const boy = L.boy ? person(X, "boy", -30, KERB + 2, 1, "carry") : null;
  if (boy) boy.out = true;
  reveal(X);
  breathing(X);
  blowing(X);
  await wait(X, 900);
  if (w.storm) { await wait(X, 500); for (let i = 0; i < 5; i++) { spread(-2); await wait(X, 200); } }

  const raise = async (T, j, h, ms = 200) => { for (const a of T.who) pos(X, a, LIFTPOSE[h]); put(X, moulds[j], mid(j), h === 3 ? KERB : CARPET_Y + 22 + LIFT[h]); return wait(X, ms); };
  const both = (T, p, ms) => { for (const a of T.who) pos(X, a, p); return wait(X, ms); };
  // along the kerb on their knees to their next place, once there is room
  const shuffle = async (T) => {
    const n = T.at + 1, to = T.stops[n].map((x) => zero + x);
    while (T.right && T.right.at < gateOf(T.stops[n], T.right.stops)) { T.right.asked = true; await wait(X, 150); }
    const from = T.who.map((a) => xOf(X, a));
    for (let i = 1; i <= 4; i++) { T.who.forEach((a, k) => { at(X, a, from[k] + ((to[k] - from[k]) * i) / 4); pos(X, a, i % 2 ? "nod" : "kneel"); }); await wait(X, 190); }
    T.who.forEach((a, k) => pos(X, a, "kneel", T.dirs[k]));
    T.at = n;
  };
  // one tin taken, shaken over the slots and set back
  const shake = async (a, j, tin, n, fill) => {
    await act(X, a, "pick", 180);
    hide(tin); hold(a, "tin", "tin", tin.f, 0, -4);
    for (let i = 0; i < n; i++) {
      await act(X, a, i % 2 ? "shake2" : "shake", 230);
      bits(X, "grain", xOf(X, a) + a.d * 24, WORK - 10, { n: 3, spread: 12, colour: COLOUR[tin.c], dx: a.d * 4, dy: 18, ms: 330, stay: true });
      if (i === n >> 1) turn(X, moulds[j], tileAt(j) * 3 + fill);
    }
    await act(X, a, "pick", 180);
    letGo(a, "tin"); there(tin);
  };
  const level = async (a, n) => {
    pos(X, a, "level");
    hold(a, "board", "board", 0, -3, 1);
    for (let i = 0; i < n; i++) await act(X, a, i % 2 ? "level" : "level2", 260);
    letGo(a, "board");
  };
  // she wets a finished panel from a can with a fine rose: no more wisps
  const wet = async (a, j) => {
    hold(a, "can", "can", 0, -2, -4);
    for (let i = 0; i < 5; i++) { await act(X, a, i % 2 ? "shake2" : "shake", 260); bits(X, "drop", xOf(X, a) + a.d * 36, WORK - 12, { n: 4, spread: 16, colour: "#8fc4ee", w: 2, h: 3, dx: a.d * 2, dy: 22, ms: 360, stay: true }); }
    letGo(a, "can");
    X.fresh.delete(ix(j));
    pos(X, a, "kneel");
  };
  // what the rain has run is scraped aside, a flat wood in each one's hand
  const scrape = async (j, n) => {
    for (const a of A.who) { pos(X, a, "level"); hold(a, "board", "board", 0, -3, 1); }
    turnTile(X, ix(j), "outlined", n * 300);
    for (let i = 0; i < n; i++) { for (const a of A.who) pos(X, a, i % 2 ? "level" : "level2"); bits(X, "sludge", mid(j), CARPET_Y + 12, { n: 4, spread: 24, w: 4, h: 3, round: 2, colour: BLEED[KINDS[tileAt(j)]][i % 2], dx: 10, dy: 14, ms: 500 }); await wait(X, 300); }
    for (const a of A.who) letGo(a, "board");
  };
  const work = async (T, slow) => {
    const lead = T.who[0];
    for (const [n, j] of T.js.entries()) {
      if (n) await shuffle(T);
      if (w.rain && T === A && n < 2) {
        if (!n) { await act(X, old, "nod", 900); await act(X, old, "look", 800); }
        await scrape(j, n ? 4 : 6);
      }
      if (n || (w.rain && T === A)) { turn(X, moulds[j], tileAt(j) * 3); await raise(T, j, 3, 260); depth(moulds[j], 3); for (const h of [2, 1, 0]) await raise(T, j, h); }
      const first = T === A && !n;
      for (const [i, tin] of tins[j].entries()) await shake(lead, j, tin, n ? 4 : slow, tins[j].length > 1 ? i + 1 : 2);
      if (first) {
        await level(lead, 5);
        for (let i = 0; i < 2; i++) { await act(X, lead, "half", 180); await act(X, lead, "set", 200); bits(X, "tap", mid(j) - 20, CARPET_Y, { n: 3, spread: 8, colour: "#b78a58", dx: -6, dy: -6, ms: 260 }); }
      } else await level(lead, 2);
      // straight up by its handles: the pattern lies sharp on the road
      turnTile(X, ix(j), "sharp");
      turn(X, moulds[j], tileAt(j) * 3);
      await both(T, "set", 150);
      for (const h of [1, 2]) await raise(T, j, h, 240);
      X.fresh.add(ix(j));
      if (first) bits(X, "breath", mid(j) + 10, FEET - 26, { n: 2, w: 5, h: 4, round: 3, colour: "#eef4fb", dx: -12, dy: -5, ms: 800, gap: 200 });
      await wait(X, n ? 500 : 1500);
      await raise(T, j, 3);
      depth(moulds[j], 1);
      turn(X, moulds[j], LEANS(tileAt(j)));
      await both(T, "kneel", 200);
      if (first) {
        // she brushes a stray grain from the fret's edge
        pos(X, old, "level");
        hold(old, "brush", "brush", 0, -1, -1);
        for (let i = 0; i < 6; i++) await act(X, old, i % 2 ? "level" : "level2", 240);
        letGo(old, "brush");
        pos(X, old, "kneel");
      }
      if (w.wind) await wet(lead, j);
      if (first) { await act(X, old, "nod", 300); pos(X, old, "kneel"); }
    }
    // no tile is left for them: they make room, sit back and rub their hands
    while (T.at < T.stops.length - 1) await shuffle(T);
    await both(T, "sit", 300);
    T.done = true;
    for (let i = 0; !A.done; i++) await both(T, ["sit", "flex", "flex2", "flex", "sit", "nod"][i % 6], i % 6 === 0 ? 1200 : 450);
    await both(T, "sit", 100);
  };
  // the sheet's corner held down, now with a straighter back, now lower
  const holding = async () => {
    for (let i = 0; !A.done; i++) {
      if (C.at < 1 && C.asked) { at(X, held, zero + C.stops[1][0]); C.at = 1; }
      await act(X, held, i % 3 === 2 ? "hold2" : "hold", 500);
    }
  };
  // the boy along the kerb with a bucket of orange in both arms, round the
  // things that stand there, and never on the carpet
  const bring = async () => {
    await wait(X, 7000);
    hold(boy, "bucket", "bucket", 0, -4, -6);
    const stop = Math.max(size === "mid" ? 16 : 36, x0 - 60);
    await comeIn(X, boy, -1, stop - 26, KERB + 2, { speed: 32 });
    await walk(X, boy, stop - 10, FEET + 1, { speed: 32 });
    await walk(X, boy, stop, KERB + 2, { speed: 32 });
    await act(X, boy, "low", 500, 1);
    there(thing(X, "bucket", 0, stop + 13, FEET, "bucket-down", 1, 5));
    letGo(boy, "bucket");
    await act(X, boy, "stand", 400);
    await act(X, boy, "bow", 1200);
    await act(X, boy, "fold", 400);
  };
  const jobs = [work(A, 6)];
  if (B) jobs.push(work(B, 20));
  if (C) jobs.push(held ? holding() : work(C, 18));
  if (boy) jobs.push(bring());
  await $(Promise.all(jobs).then(() => true));
  // 7. no gap is left: fret, flower, bird, fret
  if (held) { letGo(held, "tie"); pos(X, held, "sit"); }
  await act(X, old, "nod", 500);
  await act(X, old, "kneel", 1900);
  return girl;
}

async function coffeeScene(X) {
  const w = X.w, R = X.R, size = sizeOf(R), wide = size === "wide", narrow = size === "narrow";
  const names = wide ? ["maker", "girl", "mother", "father", "boy", "young"] : narrow ? ["maker", "girl"] : ["maker", "girl", "boy"];
  const gap = Math.min(52, (R - 76) / (names.length - 1)), x0 = Math.round((R - gap * (names.length - 1)) / 2);
  const done = Math.round(R * 0.64);
  set(X, { tiles: whole(R).map((t) => ({ ...t, s: t.x + TW <= done ? "sharp" : "outlined" })), hang: 1, props: [], fallen: wide ? [x0 + gap * 2.5, x0 + gap * 4.5] : [] });
  // moulds for the stretch still to come lean on the kerb; the baskets too
  X.data.tiles.filter((t) => t.s === "outlined" && t.x + TW < R).forEach((t, i) => { if (!(i % 2)) thing(X, "mould", LEANS(t.k), t.x + 14, KERB, "mould"); });
  for (const n of wide ? [1.5, 3.5] : [1.5]) if (n < names.length) thing(X, "bread", 0, x0 + gap * n, KERB + 1, "bread", 1, 3);
  const P = Object.fromEntries(names.map((n, i) => [n, person(X, n, x0 + gap * i, FEET, n === "girl" || n === "father" || n === "young" ? -1 : 1, "sit")]));
  const row = names.map((n) => P[n]), { maker: old, girl, father, boy } = P;
  // (the sheet hangs behind their heads here: grandmother stands before it)
  hangSheet(X, Math.max(4, x0 - 30), Math.min(R - 6, x0 + gap * (names.length - 1) + 30), FEET - 57, 1);
  const jug = w.hot ? thing(X, "jug", 0, x0 + 18, FEET + 1, "jug", 1, 6) : null;
  if (w.chilly) thing(X, "pot", 0, x0 - 20, KERB, "pot-more");
  reveal(X);
  breathing(X);
  if (jug) {
    await wait(X, 700);
    // in the heat a jar of water goes from hand to hand along the row
    await act(X, old, "level", 350, 1);
    hide(jug); hold(old, "jug", "jug", 0, -1, -9);
    for (const [i, a] of row.entries()) {
      pos(X, a, "sip", 1); hold(a, "jug", "jug", 0, -1, -5);
      await wait(X, 650);
      const b = row[i + 1];
      if (!b) {
        pos(X, a, "level", 1); hold(a, "jug", "jug", 0, -1, -9);
        await wait(X, 300);
        letGo(a, "jug"); put(X, jug, xOf(X, a) + 18, FEET + 1); there(jug);
        pos(X, a, "sit");
        break;
      }
      pos(X, a, "reach", 1); hold(a, "jug", "jug", 0, 0, -5);
      pos(X, b, "reach", -1);
      await handOver(X, a, b, "jug", 300);
      pos(X, a, "sit");
    }
  }
  // grandmother along the pavement behind them with the pot and the tray:
  // nobody goes over the carpet
  const gran = person(X, "granny", -64, BACK, 1, "serve", { speed: 62 });
  gran.out = true; gran.z = 2; depth(gran, 2);
  const served = row.filter((a) => a !== girl && a !== boy);
  let cups = served.length;
  hold(gran, "pot", "pot", 1, -5, 0, true);
  hold(gran, "tray", "tray", cups, -1, -4);
  (async () => { for (;;) { if (!(await X.C.wait(700)) || gran.out) { if (X.C.halted || X.run.dead) return; continue; } const p = actorAt(gran.el); if (p && !gran.out) { const d = p.d; bits(X, "steam", p.x - d * 24 - X.bx, BACK - 24, { n: 2, spread: 4, w: 5, h: 4, round: 3, colour: "#e9eef4", dx: -d * 4, dy: -14, ms: 900, gap: 250, behind: true }); } } })().catch(() => {});
  let first = true;
  for (const a of served) {
    const x = xOf(X, a) - 26, o = { pose: "serve1", n: 2, end: "serve", d: 1 };
    if (first) { await comeIn(X, gran, -1, x, BACK, { ...o, far: 64 }); first = false; } else await walk(X, gran, x, BACK, o);
    // a cup off the tray, a hand up to it
    pos(X, a, "take", -1);
    await wait(X, 450);
    cups--;
    hold(gran, "tray", "tray", cups, -1, -4);
    hold(a, "cup", "cup", 0, 0, -3);
    await wait(X, 350);
    pos(X, a, "cup", -1);
  }
  const off = walk(X, gran, R + 40, BACK, { pose: "serve1", n: 2, speed: 62 }).then(() => hide(gran));
  off.catch(() => {});
  // the two children eat bread from the basket
  for (const a of [girl, boy].filter(Boolean)) { await act(X, a, "reach", 300, a === girl ? 1 : -1); hold(a, "roll", "roll", 0, -1, -2); }
  for (let i = 0; i < 3; i++) {
    for (const a of row) pos(X, a, "sip");
    await wait(X, 800);
    if (i === 1) for (const a of [girl, boy].filter(Boolean)) hold(a, "roll", "roll", 1, -1, -2);
    for (const a of row) pos(X, a, "cup");
    await wait(X, 550);
  }
  for (const a of [girl, boy].filter(Boolean)) letGo(a, "roll"), pos(X, a, "sit");
  // the cups are set down by their knees
  for (const a of served) { pos(X, a, "level"); }
  await wait(X, 250);
  for (const a of served) { letGo(a, "cup"); there(thing(X, "cup", 0, xOf(X, a) + a.d * 16, FEET + 1, "cup-down", 1, 6)); }
  await wait(X, 200);
  // stiff fingers, spread and closed
  const stiff = served.filter((a) => a !== father);
  for (let i = 0; i < 6; i++) { for (const a of stiff) pos(X, a, i % 2 ? "flex2" : "flex", a === old ? 1 : a.d); await wait(X, 380); }
  for (const a of stiff) pos(X, a, "sit");
  if (father) {
    await act(X, father, "yawn", 2200, -1);
    await act(X, boy, "point", 1500, -1);
    pos(X, father, "sit", 1);
    await act(X, boy, "sit", 400);
  }
  if (boy) { await act(X, boy, "yawn", 1800); pos(X, boy, "sit"); }
  await $(off.then(() => true));
  await wait(X, 2200);
}

// 14 August, before anything: a parked handcart and a cat
async function quietScene(X) {
  set(X, { tiles: [], hang: 0, props: [["handcart", 0, Math.round(X.R * 0.3), FEET + 10]] });
  const cat = thing(X, "cat", 0, Math.round(X.R * 0.68), FEET + 14, "cat", -1);
  reveal(X);
  for (let i = 0; i < 6; i++) { await wait(X, 700); turn(X, cat, 1); await wait(X, 600); turn(X, cat, i % 3 === 2 ? 2 : 0); }
}
async function dyeScene(X) {
  const { run } = X, w = X.w, R = X.R, size = sizeOf(R), mid = Math.round(R * 0.4);
  set(X, { tiles: [], hang: 0, props: [], porch: w.rain });
  // the tub, and its front wall again before what is stirred in it
  const tub = thing(X, "tub", 0, mid, FEET + 12, "tub", 1, 5);
  thing(X, "tubfront", 0, mid, FEET + 12, "tubfront", 1, 9);
  const heaps = (size === "narrow" ? [0] : size === "mid" ? [0, 1] : [0, 1, 2, 3]).map((i) => thing(X, "heap", w.hot ? 4 + i * 2 : i, mid + 34 + i * Math.min(38, (R - mid - 54) / 3), FEET + 14, "heap", 1, 6));
  const lean = thing(X, "paddlelean", 0, mid - 18, FEET + 7, "paddle-in", 1, 7);
  lean.out = true;
  const old = person(X, "maker", mid - 34, FEET + 10, 1, "stir", { dyed: true });
  const take = () => { hide(lean); pos(X, old, "stir", 1); hold(old, "paddle", "paddle", 0, -2, -9); };
  take();
  const boy = size !== "narrow" ? person(X, "boy", Math.max(16, mid - 78), FEET + 12, 1, "stand", { dyed: true }) : null;
  reveal(X);
  breathing(X);
  // in the heat the wet, dark heaps dry one by one, from the top
  if (w.hot) (async () => { await wait(X, 2200); for (const [i, h] of heaps.entries()) { turn(X, h, 5 + i * 2); await wait(X, 1400); turn(X, h, i); await wait(X, 1000); } })().catch(() => {});
  const stir = async (n) => { for (let i = 0; i < n; i++) { await act(X, old, i % 2 ? "stir2" : "stir", 420, 1); if (i % 3 === 0) puff(run, ax(X, mid + (i % 2) * 8), ay(X, FEET - 8), { n: 3, spread: 8, colour: "#d2323c", dy: -6 }); } };
  await stir(8);
  if (boy) {
    // he reaches, and is told not to
    await walk(X, boy, mid - 58, FEET + 12);
    await act(X, boy, "give", 700, 1);
    letGo(old, "paddle");
    there(lean);
    for (let i = 0; i < 3; i++) { await act(X, old, "tell", 450, -1); await act(X, old, "fold", 250, -1); }
    // he shows his blue hand
    await act(X, boy, "tell", 1500, 1);
    pos(X, boy, "stand");
  }
  // and she goes on stirring
  take();
  await stir(9);
  await wait(X, 300);
  return heaps.length + tub.f;
}
async function closingScene(X) {
  const R = X.R, size = sizeOf(R), wide = size === "wide";
  set(X, { tiles: [], hang: 0, props: [] });
  const ground = FEET + 6, arm = 48, tx = wide ? R - 62 : Math.round(R / 2);
  // two carry the barrier to the street's end, each with both hands on its board
  const bar = thing(X, "barrier", 0, -60, ground - 3, "barrier", 1, 4);
  const a = person(X, "young", -60 - arm, ground, 1, "carry"), b = person(X, "mother", -60 + arm, ground, -1, "carry");
  for (const p of [a, b]) depth(p, 7);
  // grandmother and the last handcart are in the street already
  const from = Math.round(R * 0.36), cart = wide ? thing(X, "handcart", 0, from, KERB + 2, "handcart", 1, 3) : null, man = wide ? person(X, "granny", from + 36, KERB + 2, -1, "stand") : null;
  if (man) { man.z = 3; depth(man, 3); }
  reveal(X);
  breathing(X);
  const ms = ((tx + 60) / 52) * 1000;
  for (const p of [a, b]) X.C.cycle(p, PI.carry1, 2, 280, p.d);
  await $(Promise.all([[a, tx - arm], [b, tx + arm], [bar, tx]].map(([p, x]) => X.C.move(p.el, [X.C.at(p, p.x, p.y), X.C.at(p, ax(X, x), p.y)], ms).then((ok) => { p.x = ax(X, x); X.C.place(p, p.x, p.y); return ok; }))).then((r) => r.every(Boolean)));
  pos(X, a, "carry", 1); pos(X, b, "carry", -1);
  await wait(X, 250);
  put(X, bar, tx, ground);
  await wait(X, 300);
  pos(X, a, "stand"); pos(X, b, "stand", -1);
  // the last handcart is wheeled away, and the father sweeps
  let gone = Promise.resolve();
  if (wide) {
    await act(X, man, "carry", 600, -1);
    const way = from + 70, t = (way / 44) * 1000;
    const roll = X.C.move(cart.el, [X.C.at(cart, cart.x, cart.y), X.C.at(cart, cart.x - way, cart.y)], t);
    gone = walk(X, man, from + 36 - way, KERB + 2, { ms: t, d: -1, pose: "carry1", n: 2, end: "carry" }).then(async () => { await $(roll); hide(cart); hide(man); });
    gone.catch(() => {});
    await wait(X, 2600);
  }
  const dad = person(X, "father", -64, FEET + 18, 1, "sweep");
  hold(dad, "broom", "broom", 0, -4, -6);
  there(dad);
  const end = (wide ? tx - 90 : R - 44) + 64;
  for (let i = 0; i < 14; i++) {
    at(X, dad, xOf(X, dad) + end / 14);
    await act(X, dad, i % 2 ? "sweep2" : "sweep", 380);
    if (i % 2) puff(X.run, dad.x + 30, ay(X, FEET + 16), { n: 4, spread: 10, colour: "#b3a79c", dx: 12, dy: -4 });
  }
  await $(gone.then(() => true));
  await wait(X, 900);
}
async function hangingScene(X) {
  const R = X.R, size = sizeOf(R), wide = size === "wide", list = hangingsOf(R), stands = standsAt(R, "none");
  const hung = list.map(() => false);
  set(X, { tiles: [], hang: 1, lit: 0, stands: 0, hung, props: [] });
  // the ladders stand between two ornaments, clear of the street's ends, where
  // the flowers are set down; on a smaller card there is one
  const k = wide ? 1 : 0, foot = Math.round((list[k][0] + list[k + 1][0]) / 2);
  thing(X, "ladder", 0, foot, FEET + 4, "ladder", 1, 3);
  if (wide) thing(X, "ladder", 0, R - foot, FEET + 4, "ladder", -1, 3);
  const young = person(X, "young", foot - 10, FEET - 6, 1, "climb"), mate = wide ? person(X, "father", R - foot + 10, FEET - 6, -1, "climb") : null;
  const mum = person(X, "mother", -30, FEET + 20, 1, "carry", { speed: 52 });
  mum.out = true;
  const men = [young, mate].filter(Boolean);
  reveal(X);
  breathing(X);
  // the string is drawn tight between the two ladders
  const rope = stageEls(X, "strings")[0];
  if (rope) { rope.style.transformOrigin = "50% 0"; rope.style.transform = "scaleY(2.6)"; }
  for (let i = 0; i < 4; i++) { for (const a of men) pos(X, a, i % 2 ? "up" : "climb"); await wait(X, 300); }
  for (let i = 1; i <= 4; i++) { for (const a of men) pos(X, a, i % 2 ? "climb2" : "up"); if (rope) rope.style.transform = `scaleY(${2.6 - i * 0.4})`; await wait(X, 260); }
  // one by one they are hooked on by hand at the ladder and run out along it
  const yAt = (x) => 3 + SAG * Math.sin(Math.PI * Math.max(0, Math.min(1, (x - 12) / (R - 24))));
  const hang = async (a, i, side) => {
    const el = stageEls(X, "hung").find((e) => +e.dataset.h === i), [x, y] = list[i], s = side < 0 ? foot : R - foot;
    pos(X, a, "up");
    if (el) {
      const at1 = (u) => { const px = s + (x - s) * u; return { transform: `translate(${Math.round(px - x)}px,${Math.round(yAt(px) - y)}px)` }; };
      el.style.transform = at1(0).transform;
      await $(X.C.move(el, [{ opacity: 0 }, { opacity: 1 }], 220));
      el.style.opacity = "1";
      pos(X, a, "climb2");
      await $(X.C.move(el, [0, 0.25, 0.5, 0.75, 1].map(at1), Math.max(260, Math.abs(x - s) * 5.5)));
      el.style.transform = "";
    }
    hung[i] = true;
  };
  const half = mate ? Math.ceil(list.length / 2) : list.length, order = list.map((_, i) => i);
  const jobs = [(async () => { for (const i of order.slice(0, half).reverse()) await hang(young, i, -1); pos(X, young, "climb"); })()];
  if (mate) jobs.push((async () => { for (const i of order.slice(half)) await hang(mate, i, 1); pos(X, mate, "climb"); })());
  // meanwhile flower stands are set on the kerbs
  jobs.push((async () => {
    for (const [i, x] of stands.entries()) {
      if (i) await wait(X, 300);
      hold(mum, "stand", "stand", 0, -5, -8);
      // in from the near end, past its place, and set down behind her
      const side = x < R / 2 ? -1 : 1;
      await comeIn(X, mum, side, x - side * 18, FEET + 2, { y0: FEET + 18 });
      await act(X, mum, "low", 450, side);
      letGo(mum, "stand");
      const el = stageEls(X, "stand")[i];
      if (el) el.style.opacity = "1";
      X.data.stands = i + 1;
      await act(X, mum, "stand", 400);
      await goOff(X, mum, side);
    }
  })());
  await $(Promise.all(jobs).then(() => true));
  // the lamps come on one by one
  const lamps = list.filter((h) => h[2] < 0).length;
  for (let i = 1; i <= lamps; i++) { set(X, { lit: i }); await wait(X, Math.min(600, 3200 / lamps)); }
  set(X, { lit: true });
  await wait(X, 1800);
}
async function firstScene(X) {
  const { run } = X, R = X.R, size = sizeOf(R), x0 = size === "wide" ? 90 : size === "mid" ? 76 : 44, mid = x0 + TW / 2;
  set(X, { tiles: laid(R, x0, "empty"), hang: 1, props: [] });
  const peg = document.createElement("div");
  peg.innerHTML = box(ax(X, R - 8), ay(X, CARPET_Y - 8), 3, 10, "background:#8a6038");
  const cord = document.createElement("div");
  cord.dataset.nn = "cord";
  cord.style.cssText = `position:absolute;left:${ax(X, 30)}px;top:${ay(X, CARPET_Y - 4)}px;width:${R - 36}px;height:2px;background:#f6f3ea;box-shadow:0 1px 0 #7c93a8`;
  cord.style.opacity = "0";
  for (const el of [peg, cord]) { run.stage.appendChild(el); X.extra.push(el); }
  // the first mould leans on the kerb by its place, others are stacked there
  const m = thing(X, "mould", LEANS(0), mid, KERB, "mould");
  if (size !== "narrow") thing(X, "stack", 2, R - 50, KERB, "stack");
  if (size !== "narrow") thing(X, "sack", 0, mid + 64, KERB, "sack");
  const old = person(X, "maker", -30, WORK, 1, "stand");
  old.out = true;
  reveal(X);
  breathing(X);
  await comeIn(X, old, -1, 22, WORK);
  await act(X, old, "low", 400);
  // she kneels, draws the chalked string tight, lifts it and lets it snap
  await act(X, old, "half", 400);
  cord.style.opacity = "1";
  await act(X, old, "level", 1200);
  pos(X, old, "shake");
  await $(X.C.move(cord, [{ transform: "translateY(0)" }, { transform: "translateY(-12px)" }], 500, "ease-out"));
  cord.style.transform = "translateY(-12px)";
  await wait(X, 500);
  await $(X.C.move(cord, [{ transform: "translateY(-12px)" }, { transform: "translateY(4px)" }], 120));
  cord.style.transform = "translateY(4px)";
  X.data.tiles.forEach((_, i) => turnTile(X, i, "outlined"));
  for (let x = 30; x < R - 10; x += 40) puff(run, ax(X, x), ay(X, CARPET_Y + 2), { n: 4, spread: 10, colour: "#f6f3ea", dy: -10 });
  await wait(X, 700);
  cord.style.opacity = "0";
  const girl = size === "narrow" ? null : person(X, "girl", R + 30, WORK, -1, "carry", { dyed: true });
  if (girl) hold(girl, "tin", "tin", 0, -2, -3);
  const come = girl ? comeIn(X, girl, 1, mid + 62, WORK) : Promise.resolve();
  come.catch(() => {});
  // on her knees to its place; the mould down from the kerb in her two hands
  const from = xOf(X, old), to = mid - SEAT;
  const steps = Math.max(1, Math.ceil(Math.abs(to - from) / 9));
  for (let i = 1; i <= steps; i++) { at(X, old, from + ((to - from) * i) / steps); await act(X, old, i % 2 ? "nod" : "kneel", 200); }
  const down = async (h, ms) => { pos(X, old, LIFTPOSE[h]); put(X, m, mid, h === 3 ? KERB : CARPET_Y + 22 + LIFT[h]); await wait(X, ms); };
  turn(X, m, 0);
  await down(3, 450);
  depth(m, 3);
  for (const h of [2, 1, 0]) await down(h, 380);
  await act(X, old, "look", 1600);
  await act(X, old, "set", 300);
  put(X, m, mid + 3, CARPET_Y + 22);
  at(X, old, to + 3);
  await wait(X, 600);
  for (let i = 0; i < 2; i++) { await act(X, old, "nod", 350); await act(X, old, "kneel", 300); }
  if (girl) {
    await $(come.then(() => true));
    await act(X, girl, "half", 250, -1);
    pos(X, old, "reach");
    at(X, girl, to + 3 + 50);
    pos(X, girl, "reach", -1);
    await handOver(X, girl, old, "tin", 450);
    await act(X, girl, "kneel", 400, -1);
    hold(old, "tin", "tin", 0, -1, -3);
    await act(X, old, "kneel", 400);
  }
  await wait(X, 1500);
}
const kerbMoulds = (X) => (X.R >= 254 ? [["stack", 2, X.R - 20, KERB - 1, "stack"], ["stack", 1, Math.round(X.R * 0.56), KERB - 1, "stack"]] : [["stack", 2, X.R - 34, KERB - 1, "stack"]]);
// The neighbours on the two kerbs: [who, x as a part of R, far or near]. The
// float comes from the left: they look that way until it has passed.
const ROWS = {
  wide: [["father", 0.2, 0], ["mother", 0.37, 0], ["maker", 0.5, 0], ["granny", 0.65, 0], ["girl", 0.12, 1], ["young", 0.84, 1]],
  mid: [["father", 0.24, 0], ["maker", 0.54, 0], ["mother", 0.84, 1]],
  narrow: [["maker", 0.42, 0], ["mother", 0.8, 1]],
};
function kerbRow(X) {
  const size = sizeOf(X.R), row = ROWS[size].map(([who, p, near]) => person(X, who, Math.round(X.R * p), near ? NEAR : FEET - 1, -1, who === "maker" ? "fold" : "stand", { hat: true }));
  if (size === "wide") row.push(person(X, "boy", Math.round(X.R * 0.2) + 26, FEET - 1, -1, "stand"));
  return row;
}
async function waitingScene(X) {
  set(X, { tiles: whole(X.R), hang: 1, props: kerbMoulds(X) });
  // at the street's far end, on the left, the float's flowers under the lamps
  const far = thing(X, "far", 0, 15, FEET - 4, "far");
  const glow = document.createElement("div");
  glow.innerHTML = steadyGlowHtml(44, ax(X, 15), ay(X, FEET - 18), { opacity: 0.6 });
  X.run.stage.appendChild(glow); X.extra.push(glow);
  const row = kerbRow(X);
  reveal(X);
  breathing(X);
  // tired feet and turned heads; the boy sees it first and points
  await wait(X, 1000);
  const boy = row.find((a) => a.who === "boy"), still = (a) => (a.who === "maker" ? "fold" : "stand");
  const looks = async (a) => { await act(X, a, still(a) + "b", 900); pos(X, a, still(a)); await wait(X, 250); };
  await looks(row[1]);
  for (const a of row) { if (a !== boy) pos(X, a, a.pn === "fold" ? "stand" : "fold"); await wait(X, 200); }
  if (boy) { for (let i = 0; i < 3; i++) { await act(X, boy, "tell", 500, -1); await act(X, boy, "up", 250, -1); } pos(X, boy, "stand"); }
  for (const a of row) { if (a !== boy) pos(X, a, still(a)); await wait(X, 150); }
  for (const a of [row[0], row[row.length > 3 ? 3 : 1]]) await looks(a);
  await wait(X, 1000);
  X.row = row;
  // (the float itself is the next thing to come from there)
  for (const a of [far]) fade(X, a, 1, 0, 900).then((ok) => ok && hide(a)).catch(() => {});
  X.C.move(glow, [{ opacity: 1 }, { opacity: 0 }], 900).catch(() => {});
}
// The float and its walkers keep one pace; `off` is how far somebody is
// ahead of the cart's middle (behind it: less than 0). Everything starts past
// the left end and goes past the right one.
async function passingScene(X) {
  const w = X.w, R = X.R, size = sizeOf(R), wide = size === "wide";
  if (!X.row) set(X, { tiles: whole(R), hang: 1, props: kerbMoulds(X) });
  const row = X.row || kerbRow(X);
  if (!X.row) { reveal(X); breathing(X); }
  const pulls = wide ? [["pullA", 74, 0], ["pullB", 98, 12], ["pullC", 124, 0], ["pullD", 148, 12]] : [["pullA", 74, 0], ["pullB", 98, 12]];
  const crowd = [["walkA", -64, -8], ["walkB", -78, 1], ["walkC", -92, 10], ["walkD", -112, -14], ["walkE", -126, -8], ["walkF", -140, 1], ["walkG", -154, 10], ["walkH", -168, -14]].slice(0, wide ? 8 : 3);
  const head = pulls[pulls.length - 1][1] + 20, tail = crowd[crowd.length - 1][1], family = row.length * 22;
  const speed = Math.max(34, (R + head - tail + family + 30) / 21.5), start = -head;
  await wait(X, 1200);
  const t0 = performance.now(), cartX = () => start + ((performance.now() - t0) / 1000) * speed;
  const movers = [];
  const go = (p) => { p.catch(() => {}); movers.push(p); };
  // from stage x a to b at the one pace, when its place in the train comes by
  const along = async (a, off, foot, run1) => {
    const half = a.w / 2 + 6, x0 = -half, x1 = R + half, wy = a.who ? BELOW : 2;
    X.C.place(a, ax(X, x0), ay(X, foot) + wy, 1);
    await $(X.C.wait(Math.max(0, ((x0 - off - cartX()) / speed) * 1000)));
    run1();
    there(a);
    const now = cartX() + off;
    a.x = ax(X, x1);
    if (!(await X.C.move(a.el, [X.C.at(a, ax(X, now), a.y), X.C.at(a, a.x, a.y)], ((x1 - now) / speed) * 1000))) throw STOP;
    hide(a);
  };
  const cartF = w.rain ? 2 : 0;
  const cart = thing(X, "float", cartF, -80, WALK_Y, "float", 1, depthOf(WALK_Y) + 1);
  go(along(cart, 0, WALK_Y, () => X.C.cycle(cart, cartF, 2, 500, 1)));
  // the two ropes, from the cart's front over the pullers' shoulders
  for (const [i, dy] of [[0, 0], [1, 12]]) {
    const r = thing(X, "rope", i + (wide ? 0 : 2), -200, WALK_Y, "rope", 1, depthOf(WALK_Y + dy) + (dy ? -1 : 0));
    go(along(r, 36 + r.w / 2, WALK_Y + dy - 11, () => {}));
  }
  for (const [n, [who, off, dy]] of pulls.entries()) {
    const a = person(X, who, -80, WALK_Y + dy, 1, "pull1");
    depth(a, depthOf(WALK_Y + dy) + (dy ? 2 : 1));
    go(along(a, off, WALK_Y + dy, () => X.C.cycle(a, frameOf(who, "pull1"), 2, 500 + n * 20, 1)));
  }
  for (const [n, [who, off, dy]] of crowd.entries()) {
    const a = person(X, who, -80, WALK_Y + dy, 1, "carry"), flowers = n % 3 !== 1;
    if (flowers) hold(a, "flowers", "bunch", n % 3, -3, -7);
    go(along(a, off, WALK_Y + dy, () => { a.el.dataset.p = "walk"; X.C.cycle(a, frameOf(who, flowers ? "carry1" : "walk0"), flowers ? 2 : 4, flowers ? 270 + n * 9 : 540 + n * 17, 1); }));
  }
  // the carpet under them: feet leave prints, the wheels their tracks, and
  // the crowd mixes what is left; each tile as it is trodden, not before
  const treads = [[pulls[0][1] + 6, "prints"], [24, "marked"], [crowd[0][1] + 6, "blur"]];
  (async () => {
    while (await X.C.wait(60)) for (const [off, st] of treads) X.data.tiles.forEach((t, i) => {
      if (STEP_OF[t.s] < STEP_OF[st] && cartX() + off >= t.x) turnTile(X, i, st, (TW / speed) * 1000);
    });
  })().catch(() => {});
  // As it comes up to each neighbour the hats come off; their heads follow
  // it; and when the last of the crowd has gone by they step off the kerb and
  // walk on behind, the boy on his father's shoulders.
  const dad = row.find((a) => a.who === "father"), boy = row.find((a) => a.who === "boy");
  const order = row.filter((a) => a !== boy).sort((a, b) => b.x - a.x);
  const until1 = async (x) => { await $(X.C.wait(Math.max(0, ((x - cartX()) / speed) * 1000))); };
  const LANE = [WALK_Y - 6, WALK_Y + 4, WALK_Y + 10];
  order.forEach((a, n) => go((async () => {
    const x = xOf(X, a), hat = a.sheet.endsWith("_h"), mine = tail - 26 - n * 22, maker = a.who === "maker";
    await until1(x - 66);
    if (hat) for (const p of ["brim", "doff", "chest"]) await act(X, a, p, 320);
    else pos(X, a, maker ? "smile" : "fold");
    await until1(x);
    pos(X, a, hat ? "chestb" : maker ? "smileb" : "foldb");
    await until1(x + 34);
    pos(X, a, hat ? "chest" : maker ? "smile" : "fold", 1);
    if (a === dad && boy) {
      // the boy comes to him and is swung up
      pos(X, boy, "stand", 1);
      await until1(x + 70);
      await walk(X, boy, x + 14, FEET, { d: -1 });
      await act(X, dad, "low", 350, 1);
      pos(X, boy, "up", -1);
      const up = X.C.move(boy.el, [X.C.at(boy, boy.x, boy.y), X.C.at(boy, boy.x - 3, boy.y - 32), X.C.at(boy, dad.x - 6, dad.y - 34)], 900);
      await wait(X, 300);
      pos(X, dad, "up");
      await $(up);
      hide(boy);
      pos(X, dad, "ride1");
      hold(dad, "rider", "rider", w.wear === "rain" ? 1 : w.wear === "coat" ? 2 : 0, -8, -22);
    } else if (hat) { await until1(x + 110); for (const p of ["doff", "brim", "stand"]) await act(X, a, p, 320, 1); }
    await until1(x - mine);
    // off the kerb, into the one pace
    const lane = LANE[n % 3], to = R + 50, y1 = ay(X, lane) + BELOW, ms = ((to - x) / speed) * 1000, k = Math.min(0.9, 30 / (to - x));
    if (a === dad && boy) X.C.cycle(a, PI.ride1, 2, 280, 1); else X.C.cycle(a, 0, 4, 560, 1);
    a.el.dataset.p = "walk";
    depth(a, Math.max(depthOf(lane), a.fy === NEAR ? depthOf(NEAR) : 0));
    if (!(await X.C.move(a.el, [X.C.at(a, a.x, a.y), { ...X.C.at(a, a.x + (to - x) * k, y1), offset: k }, X.C.at(a, ax(X, to), y1)], ms))) throw STOP;
    hide(a);
  })()));
  await $(Promise.all(movers).then(() => true));
  await wait(X, 200);
}
const STEP_OF = { sharp: 0, prints: 1, marked: 2, blur: 3 };
async function walkedScene(X) {
  const R = X.R, petals = [];
  // loose petals at the two edges, where no foot fell
  for (let i = 0; i * 17 + 14 < R - 6; i++) if (i % 4 !== 3) petals.push(["petal", (i * 2 + (i >> 2)) % 5, 14 + i * 17 + (i % 3) * 3, i % 2 ? CARPET_Y + 1 : CARPET_Y + 25 - (i % 3), "petal", i % 3 === 0]);
  set(X, { tiles: whole(R, "blur"), hang: 1, props: [...kerbMoulds(X), ...petals] });
  const dog = thing(X, "dog", 0, -30, WALK_Y + 4, "dog", 1, 5), to = Math.round(R / 2);
  there(dog);
  X.C.cycle(dog, 0, 2, 320, 1);
  await $(X.C.move(dog.el, [X.C.at(dog, dog.x, dog.y), X.C.at(dog, ax(X, to), dog.y)], ((to + 30) / 44) * 1000));
  X.C.place(dog, ax(X, to), dog.y, 1);
  turn(X, dog, 0);
  await wait(X, 600);
  for (let i = 0; i < 2; i++) { turn(X, dog, 2); await wait(X, 1500); turn(X, dog, 0); await wait(X, 600); }
  turn(X, dog, 2);
  await wait(X, 1400);
  // and trots on
  X.C.cycle(dog, 0, 2, 320, 1);
  await $(X.C.move(dog.el, [X.C.at(dog, dog.x, dog.y), X.C.at(dog, ax(X, R + 30), dog.y)], ((R + 30 - to) / 60) * 1000));
  hide(dog);
  await wait(X, 900);
}
async function sweepScene(X) {
  const R = X.R, size = sizeOf(R), wide = size === "wide", packed = size === "narrow" ? R : R - 112;
  // by the handcart the road is swept already; the two sweep up to it
  set(X, { tiles: whole(R, "blur").map((t) => ({ ...t, s: t.x >= packed - 6 ? "tint" : "blur" })), hang: 1, lit: false, props: [] });
  const old = size === "narrow" ? null : person(X, "maker", R - 52, KERB + 2, 1, "stand");
  const stack = old ? thing(X, "stack", 2, R - 20, KERB + 1, "stack", 1, 3) : null, cart = old ? thing(X, "handcart", 0, R - 92, KERB + 3, "handcart", -1, 3) : null;
  const split = wide ? Math.round(packed * 0.52) : packed;
  const men = [["father", 0, split], ...(wide ? [["young", split, packed]] : [])].map(([who, from, to]) => {
    const a = person(X, who, from - 16, FEET + 12, 1, "sweep"), heap = thing(X, "grey", 0, from + 34, FEET + 22, "grey", 1, 11);
    hold(a, "broom", "broom", 0, -4, -6);
    heap.out = true;
    return { a, from, to, heap };
  });
  reveal(X);
  breathing(X);
  const STROKES = 14;
  const sweeping = Promise.all(men.map(async ({ a, from, to, heap }, n) => {
    await wait(X, 700 + n * 260);
    const reach = 30, way = to - from - (wide && !n ? 0 : 18);
    for (let i = 0; i < STROKES; i++) {
      const edge = from + (way * (i + 1)) / STROKES;
      // the stroke: the colour goes from under the broom, the heap before it
      X.data.tiles.forEach((t, k) => { if (t.s === "blur" && t.x + TW / 2 >= from && t.x < edge && t.x < to - 4) turnTile(X, k, "tint", 700); });
      at(X, a, edge - reach);
      pos(X, a, i % 2 ? "sweep2" : "sweep");
      put(X, heap, edge + 6, FEET + 22);
      if (i === 1) { there(heap); fade(X, heap, 0, 1, 300).catch(() => {}); }
      if (i === 5 || i === 10) turn(X, heap, i === 5 ? 1 : 2);
      puff(X.run, a.x + 30, ay(X, CARPET_Y + 14), { n: 3, spread: 8, colour: "#b3a79c", dx: 10, dy: -4 });
      await wait(X, 520);
    }
    X.data.tiles.forEach((t, k) => { if (t.s === "blur" && t.x + TW / 2 >= from && t.x < to) turnTile(X, k, "tint", 500); });
    await act(X, a, "sweep2", 400);
  })).then(() => true);
  sweeping.catch(() => {});
  if (old) {
    // her moulds one by one: off the stack, wiped with the apron, into the cart
    await wait(X, 600);
    for (let i = 0; i < 2; i++) {
      await act(X, old, "low", 400, 1);
      if (i) hide(stack); else turn(X, stack, 0);
      hold(old, "mould", "mould", 2 + i * 3, -6, -6);
      await act(X, old, "wipe", 350);
      hold(old, "mould", "mould", 2 + i * 3, -7, -5, true);
            for (let k = 0; k < 7; k++) { pos(X, old, k % 2 ? "wipe2" : "wipe"); hold(old, "rag", "rag", k % 2, k % 2 ? -9 : -5, -1); // (from her waist to the hand)
        await wait(X, 300); if (k === 3) hold(old, "mould", "mould", i * 3, -7, -5, true); }
      letGo(old, "rag");
      hold(old, "mould", "mould", i * 3, -6, -6);
      await act(X, old, "carry", 300, -1);
      await act(X, old, "give", 450, -1);
      letGo(old, "mould");
      turn(X, cart, i + 1);
      await act(X, old, "stand", 250, -1);
    }
    await act(X, old, "smile", 300, -1);
  }
  await $(sweeping);
  await wait(X, 1200);
}
async function asleepScene(X) {
  const R = X.R, size = sizeOf(R), door = Math.round(R * (size === "narrow" ? 0.4 : 0.22));
  set(X, { tiles: whole(R, "tint"), hang: "bare", props: [["door", 0, door, FEET + 2]] });
  const chairX = door + 34;
  const chair = thing(X, "chair", 0, chairX - 4, FEET + 10, "chair", 1, 3);
  const gran = person(X, "granny", chairX, FEET + 10, 1, "chair", { dyed: true });
  hold(gran, "pot", "pot", 0, -5, -6); // (its base on her knees)
  let boy;
  if (size !== "narrow") {
    const x = Math.round(size === "wide" ? R * 0.7 : R - 52);
    thing(X, "step", 0, x - 9, FEET + 18, "step", 1, 2);
    thing(X, "dogasleep", 0, x - 16, FEET + 10, "dogasleep", -1, 3);
    boy = person(X, "boy", x + 14, FEET + 10, 1, "boysleep", { dyed: true });
  }
  reveal(X);
  breathing(X);
  for (let i = 0; i < 4; i++) {
    await wait(X, 1300);
    for (const a of [gran, boy].filter(Boolean)) X.C.place(a, a.x, a.y - (i % 2 ? -1 : 1), a.d);
    await wait(X, 1000);
  }
  return chair;
}
async function againScene(X) {
  const R = X.R;
  set(X, { tiles: whole(R, "tint"), hang: "star", props: [] });
  const list = hangingsOf(R), star = list[list.length >> 1];
  const cat = thing(X, "cat", 2, star[0] - 8, FEET + 6, "cat");
  reveal(X);
  for (let i = 0; i < 5; i++) { await wait(X, 800); turn(X, cat, 1); await wait(X, 600); turn(X, cat, 2); }
}
const SCENES = { "quiet-street": quietScene, dyeing: dyeScene, "closing-street": closingScene, hanging: hangingScene, "first-moulds": firstScene, making: makingScene, coffee: coffeeScene, "waiting-row": waitingScene, passing: passingScene, "walked-away": walkedScene, sweeping: sweepScene, asleep: asleepScene, "street-again": againScene };

// ---- one sequence
async function play(run, ctx) {
  const D = diaryOf(run, "nnDate");
  if (!(await run.settle(1500))) return;
  const P = planOf(ctx, D.st);
  diaryMark(D, "n", { ...(D.st.n || {}), [P.key]: P.n + 1 });
  const w = weatherOf(ctx), dyed = !["quiet-street", "closing-street", "hanging", "street-again", "dyeing"].includes(P.scene);
  const cards = stageCards(run), main = cards[0] || null;
  const R = main ? Math.floor(main.width - 6) : Math.round(Math.min(innerWidth - 8, 420));
  const lit = lampsLit(ctx) || ["hanging", "first-moulds", "making", "coffee", "waiting-row", "passing", "walked-away"].includes(P.scene);
  const data = { R, w, carpet: CARPET[P.scene], tiles: [], hang: 0, lit, props: [] };
  const X = { run, ctx, D, w, dyed, R, data, all: [], extra: [], fresh: new Set(), soft: !["passing", "walked-away"].includes(P.scene), deco: null, ground: null };
  try {
    if (main) {
      X.deco = street(run, "nn-street", main, data);
      // the carpet and the strings run on over the next cards of the route
      if (data.carpet !== "yard") cards.slice(1).filter((c) => c.width >= 180 && Math.abs(c.top - main.top) > STAGE_H).slice(0, 1).forEach((c) => {
        const r = Math.floor(c.width - 6), state = { whole: "sharp", blur: "blur", tint: "tint", third: "sharp" }[data.carpet];
        const hang = ["quiet-street", "closing-street", "dyeing"].includes(P.scene) ? 0 : P.scene === "asleep" || P.scene === "street-again" ? "bare" : 1;
        const more = { ...data, R: r, hang, tiles: state ? whole(data.carpet === "third" ? r / 3 : r, state) : [] }, d = street(run, "nn-route", c, more);
        if (d.data !== more) { d.data = more; DECOR.redraw(d); }
      });
    } else {
      X.ground = document.createElement("div");
      X.ground.dataset.nn = "ground";
      X.ground.style.cssText = `position:absolute;left:${Math.round((innerWidth - R) / 2)}px;top:${innerHeight - STAGE_H}px;width:${R}px;height:${STAGE_H}px`;
      run.stage.appendChild(X.ground);
      set(X, {});
      run.move(X.ground, [{ opacity: 0 }, { opacity: 1 }], 600).catch(() => {});
    }
    await run.sleep(700);
    const b = X.deco ? firstBox(X.deco) : null;
    if (X.deco && !b) return;
    if (b) { X.bx = b.x; X.by = b.y; }
    else { X.bx = Math.round((innerWidth - R) / 2); X.by = innerHeight - STAGE_H; }
    if (!(await run.settle(8000))) return;
    const leg = main ? { c: main, x0: main.l, x1: main.r, y: main.top } : null;
    X.clip = document.createElement("div");
    X.clip.dataset.nn = "street";
    X.clip.style.cssText = `position:absolute;left:0;top:0;width:${innerWidth}px;height:${innerHeight}px;clip-path:inset(-300px ${innerWidth - X.bx - R}px -300px ${X.bx}px)`;
    run.stage.appendChild(X.clip);
    X.extra.push(X.clip);
    await castPass(run, { legs: leg ? [leg] : null }, async (C) => {
      X.C = C;
      await SCENES[P.scene](X);
      // who waits on the kerbs is still there when the float comes: the two
      // sequences follow each other on one stage
      if (P.scene === "waiting-row") {
        diaryMark(D, "n", { ...(D.st.n || {}), [P.key]: P.n + 2 });
        await passingScene(X);
      }
      await vanish(X);
    });
    for (const el of X.extra) el.remove();
    if (X.ground) { await run.move(X.ground, [{ opacity: 1 }, { opacity: 0 }], 600); X.ground.remove(); }
  } catch (e) { if (e !== STOP) throw e; }
  await run.sleep(900);
}

defineSeason({
  id: "noche-que-nadie-duerme-mx",
  name: "La Noche que Nadie Duerme",
  aka: ["Feria de Huamantla"],
  since: "0.3.7",
  cultures: ["mexico"],
  region: "Tlaxcala",
  date: DATE.fixed(8, 14, 8, 15),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the street", id: "nn-street", min: 1 },
  },
  internals: { ART, NN_PAL, FIGS, POSES, PN, figure, TILES, STATES, tileAt, rowOf, seatsOf, gateOf, ROOM, standsAt, HEAP, posesOf, MOULDS, IMAGE, SCENES, CARPET, sceneOf, planOf, weatherOf, joints, hangingsOf, KINDS, sheetName, art },
});
