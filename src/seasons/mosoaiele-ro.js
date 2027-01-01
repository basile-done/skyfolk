// mosoaiele-ro: Moșoaiele (24 December, Luncavița in Dobrogea): a silent masker with ram's horns, paper flowers, three cowbells and a club goes in at the gate before the carollers (small hours and dawn: the mask on its nail and a hen; morning: a lad ties a fresh flower on the mask; afternoon: also the coat, the belt and the mask go on; dusk: the walk over the cards; night: the gate visit and the walk in turn)
//
// The story of one day:
//   small hours, dawn  `nail`: the mask on a nail by a door, the bells on a
//               second nail, a hen on the step looks at it with one eye and
//               then the other.
//   morning     `mend`: a lad on a doorstep ties a fresh paper flower between
//               the horns, holds the mask out, turns it and sets it down.
//   afternoon   `mend` and `try-on` in turn: he puts on the fur coat and the
//               bell belt, stamps, and lifts the mask to his face.
//   dusk        `parade`: the masker walks ahead of four carollers, a boy
//               masker behind him on wide cards.
//   night       `gate` and `parade` in turn: the masker goes in alone, stamps,
//               turns, bows; only then the carollers come in and sing; the
//               two gates (a man; a woman and her daughter) in turn.
// The masker never speaks: no sound mark ever at the mask. Nobody has an
// umbrella (the hoods and the dark wet fur are drawn here).

// ---- art
const MS_PAL = {
  ...PAL,
  A: "#8d7c69", B: "#6b5c4e", C: "#aa9b86", // fur
  H: "#eadfbe", I: "#a8946a", // ram's horn and its ridges
  F: "#e6cd92", G: "#bd9c62", // the gourd face and its shade
  M: "#cfccc2", m: "#8f8c85", // badger fur
  h: "#5a4636", t: "#b9c6d2", // hide, tinsel
  K: "#33261c", D: "#3a2a1f", // belt, glove
  Y: "#e3b23c", N: "#fbe08a", Q: "#8c6a1c", // brass
  W: "#a5713c", T: "#6e4522", L: "#c49358", // club
  p: "#3c3a44", R: "#a5604c", q: "#8ea3bb", // trousers, mouth, cold edge
  U: "#aeadb6", O: "#85848e", g: "#5f8f52", c: "#e3c79a", X: "#7c5636", x: "#5c3f29", // lambskin band and curls, stems, mitten, the boy's coat
  "1": "#b5773a", "2": "#85502a", "3": "#c9362f", "4": "#dca27a", "7": "#8b8f6e", "8": "#4f533c", "9": "#c9ccab", "5": "#a8713c", // bread, its braid, apples, the sack, short hair
  E: "#d9583f", // the painted cheeks
  J: "#2f3d5c", j: "#222c45", Z: "#b8423a", V: "#55545e", // coat, its shade, scarf, cap
};
const WET = { X: "#533a27", x: "#3d2a1c", A: "#5b4e41", B: "#43392f", C: "#6e6152", M: "#a29f96", m: "#6a6761" };
const WET_PAL = { ...MS_PAL, ...WET };

const blit = (g, rows, x, y) => rows.forEach((r, ry) => [...r].forEach((ch, rx) => { if (ch !== ".") px(g, x + rx, y + ry, ch); }));

// ---- the masker, 40 × 33, facing right
const MW = 40, MH = 33, CX = 4; // CX: how far the body stands in from the canvas's 32-wide middle
// His head: horns, flowers, mask and beard, 22 × 16 (centred on the body).
const HORNS = [
  "......................",
  "...HHH..........HHH...",
  "..HIHHH........HHHIH..",
  ".HH..IHH......HHI..HH.",
  ".H....IHH....HHI....H.",
  ".I.....HHmmmmHH.....I.",
  ".HH.HH.FFFFFFFF.HH.HH.",
  "..HHH........... HHH..",
].map((r) => r.replace(" ", "."));
const FRONT = [
  ".......mmmFFmmm.......",
  ".......FkkFGFkkF......",
  ".......FFFFGFFFF......",
  ".......FEEFGGFEE......",
  ".......MMFFGGFMM......",
  ".......MmMMmmMmM......",
  ".......mMmMhhmMm......",
  "........mMmMmMm.......",
  ".........m.m.m........",
];
const SIDE = [
  ".......mmmmFmmm.......",
  ".......FFkFGFFk.......",
  ".......FFFFFGFFF......",
  ".......FFEEFFGGG......",
  ".......MMFFFFMGGG.....",
  ".......MmMMMmmMm......",
  ".......mMmMmMhhm......",
  "........mMmMmMm.......",
  ".........m.m.m........",
];
const BACK = [
  ".......hhhhhhhh.......",
  ".......hBhhhhBh.......",
  ".......hhhBhhhh.......",
  ".......hBhhhhBh.......",
  ".......hhhhBhhh.......",
  ".......hBhhhhBh.......",
  ".......BhBhBhBh.......",
  "........B.B.B.B.......",
];
const SPRAY = [[9, 1, "r"], [10, 1, "r"], [8, 2, "r"], [9, 2, "y"], [10, 2, "r"], [11, 2, "r"], [9, 3, "r"], [10, 3, "r"], [12, 1, "y"], [13, 1, "y"], [11, 3, "y"], [12, 2, "y"], [13, 2, "r"], [14, 2, "y"], [12, 3, "y"], [13, 3, "y"], [11, 4, "r"], [12, 4, "r"]];
// wet: the same heads, hung over to the two sides on green stems, above the brow
const SPRAY_WET = [[10, 2, "g"], [9, 3, "g"], [12, 2, "g"], [13, 3, "g"], [8, 3, "r"], [7, 4, "r"], [8, 4, "y"], [9, 4, "r"], [8, 5, "r"], [14, 3, "y"], [13, 4, "y"], [14, 4, "r"], [15, 4, "y"], [14, 5, "y"]];
// o: face ("front" | "side" | "back"), wet, wind (-1 streams left in the art, 1 right), bare (no spray), spray (how many pixels of it)
function head(g, ox, oy, o = {}) {
  const put = (rows, dy) => rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, ox + x, oy + dy + y, ch); }));
  put(HORNS, 0);
  put(o.face === "back" ? BACK : o.face === "side" ? SIDE : FRONT, 7);
  (o.wet ? SPRAY_WET : SPRAY).slice(0, o.spray).forEach(([x, y, ch]) => px(g, ox + x, oy + y, ch));
  const w = o.wind || 0;
  const strand = w ? [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [10 + w * (3 + i), 4 + (i > 3 ? 1 : 0) + (i > 5 ? 1 : 0)]) : [[14, 4], [15, 5], [15, 6], [15, 7], [16, 8]];
  strand.forEach(([x, y]) => px(g, ox + x, oy + y, "t"));
}
const furAt = (x, y) => "AABCA"[(x * 7 + y * 3 + ((x * y) % 5)) % 5];
// A shaggy coat from row top to row hem, narrow at the shoulders.
function fur(g, cx, top, hem, o = {}) {
  for (let y = top; y <= hem; y++) {
    let half = y === top ? 5 : y < top + 7 ? 6 : 7;
    if (y % 2) half += 1;
    const flow = o.wind && y > hem - 5 ? o.wind * (y - hem + 5 > 2 ? 2 : 1) : 0;
    const a = cx - half + Math.min(0, flow), b = cx + half - 1 + Math.max(0, flow);
    for (let x = a; x <= b; x++) px(g, x, y, furAt(x, y));
  }
  for (let x = cx - 7; x < cx + 7; x += 2) px(g, x + (o.wind || 0), hem + 1, "B");
}
const BELL = [".KKK.", ".KNK.", "KNYYK", "KYYYK", "KQQQK", ".KYK."];
function belt(g, cx, y, swing = 0) {
  hl(g, cx - 6, cx + 5, y, "K");
  [-8, -3, 2].forEach((dx, i) => BELL.forEach((r, ry) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, cx + dx + x + (ry > 1 ? (i === 1 ? -swing : swing) : 0), y + 1 + ry, ch); })));
}
// A straight arm three px thick in fur, darker than the coat, a glove at its end.
function arm(g, x0, y0, x1, y1, ch = "B", hand = "D") {
  for (const d of [0, 1]) line(g, x0 + d, y0, x1 + d, y1, ch);
  line(g, x0, y0 + 1, x1, y1 + 1, ch);
  if (hand) for (let y = 0; y < 2; y++) hl(g, x1, x1 + 2, y1 + y, hand);
}
const KNOB = [".TT.", "TLTT", "TTTL", ".TT."];
const knob = (g, x, y) => KNOB.forEach((r, ry) => [...r].forEach((ch, rx) => { if (ch !== ".") px(g, x + rx, y + ry, ch); }));
const upright = (g, x, top) => { knob(g, x - 1, top); for (let y = top + 4; y < Math.min(MH - 1, top + 13); y++) { px(g, x, y, "W"); px(g, x + 1, y, "T"); } };
const LEGS = { a: [[-4, 0], [3, 0]], b: [[-3, 0], [1, 0]], c: [[-5, 0], [4, 0]], d: [[-2, 1], [1, 0]], up: [[-4, 0], [4, 4]], wide: [[-6, 0], [4, 0]], front: [[-4, 0], [2, 0]] };
function legs(g, cx, kind, wide = 3) {
  for (const [dx, up] of LEGS[kind]) {
    for (let y = 28; y <= 31 - up; y++) hl(g, cx + dx, cx + dx + wide - 1, y, "p");
    hl(g, cx + dx, cx + dx + wide, 31 - up, "a"); hl(g, cx + dx, cx + dx + wide, 32 - up, "a");
  }
}
// Turn the rows above the hips (y < 23) about (px0, 23) by deg clockwise.
function tipped(src, px0, deg, w, h) {
  const g = grid(w, h), a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = x - px0, dy = y - 23, sx = Math.round(px0 + dx * c + dy * s), sy = Math.round(23 - dx * s + dy * c);
    if (sy < 23 && src[sy] && src[sy][sx] && src[sy][sx] !== ".") g[y][x] = src[sy][sx];
  }
  return g;
}
const POSE = ["w0", "w1", "w2", "w3", "up", "stamp", "front", "back", "side", "bow1", "bow2", "bow3", "lift", "lift2", "reach", "post"];
const MF = Object.fromEntries(POSE.map((p, i) => [p, i]));
const cx0 = 16 + CX; // the body's middle column
function masker(pose, o = {}) {
  const cx = cx0, hx = cx - 11, g = grid(MW, MH);
  const walk = pose[0] === "w", front = pose === "front" || pose === "lift" || pose === "lift2" || pose === "back";
  const bow = pose === "bow1" ? 18 : pose === "bow2" ? 32 : pose === "bow3" ? 46 : 0;
  const leg = walk ? "abcd"[+pose[1]] : pose === "up" ? "up" : pose === "stamp" ? "wide" : "front";
  const swing = pose === "w0" || pose === "stamp" ? 1 : pose === "w2" ? -1 : 0;
  legs(g, cx, leg);
  const up = grid(MW, MH);
  fur(up, cx, 15, 27, o);
  const onShoulder = walk || pose === "up" || pose === "stamp" || pose === "reach";
  if (onShoulder) { knob(up, cx - 13, 10); for (const d of [0, 1]) line(up, cx - 10 + d, 13, cx + 2 + d, 21, d ? "T" : "W"); }
  head(up, hx, 0, { face: pose === "back" ? "back" : front ? "front" : "side", wet: o.wet, wind: o.wind });
  if (bow) {
    const t = tipped(up, cx, bow, MW, MH);
    t.forEach((r, y) => r.forEach((ch, x) => { if (ch !== ".") g[y][x] = ch; }));
    // the skirts of the coat stay where the legs are
    up.forEach((r, y) => y >= 22 && r.forEach((ch, x) => { if (ch !== ".") g[y][x] = ch; }));
  } else up.forEach((r, y) => r.forEach((ch, x) => { if (ch !== ".") g[y][x] = ch; }));
  belt(g, cx, 22, swing);
  if (onShoulder) {
    if (pose === "reach") arm(g, cx + 3, 18, cx + 11, 20);
    else arm(g, cx - 1 + swing, 18, cx + 3, 20);
  } else if (pose === "lift" || pose === "lift2") {
    // he calls them in: the elbow bent, a pale mitten at chest height, before the coat
    upright(g, cx + 7, 16); arm(g, cx + 3, 18, cx + 6, 22);
    const hx2 = cx - (pose === "lift" ? 4 : 1);
    arm(g, cx - 6, 17, cx - 9, 22, "B", null); arm(g, cx - 9, 22, hx2 - 1, 21, "B", null);
    blit(g, [".....DD.", "....DccD", ".DDDDccD", "DcccccD.", "DccGGcD.", "DcccccD.", ".DDDDD.."], hx2 - 1, 16);
  } else if (pose === "post") {
    upright(g, cx - 9, 17); arm(g, cx - 5, 18, cx - 8, 22);
    arm(g, cx + 3, 18, cx + 10, 22);
  } else if (bow) {
    const x = cx + (bow > 30 ? 12 : 10);
    upright(g, x, 19); arm(g, cx + 4, 19 + (bow > 30 ? 2 : 0), x - 2, 23);
  } else if (pose === "back") {
    arm(g, cx - 7, 18, cx - 8, 22); arm(g, cx + 5, 18, cx + 6, 22);
    knob(g, cx + 7, 15); for (let y = 19; y < 24; y++) px(g, cx + 8, y, "W");
  } else {
    upright(g, cx + 7, 16);
    arm(g, cx + 3, 18, cx + 6, 22); if (pose !== "side") arm(g, cx - 7, 18, cx - 8, 23);
    else arm(g, cx - 3, 19, cx - 1, 23);
  }
  return out(g);
}
const maskerSheet = (o) => POSE.map((p) => masker(p, o));
const MASKER = maskerSheet({}), MASKER_WL = maskerSheet({ wind: -1 }), MASKER_WR = maskerSheet({ wind: 1 });
const MASKER_WET = maskerSheet({ wet: true }), MASKER_WET_WL = maskerSheet({ wet: true, wind: -1 }), MASKER_WET_WR = maskerSheet({ wet: true, wind: 1 });
const MASKER_SNOW = snowTop(MASKER, { maxRow: 17, thick: 2, skip: "TWLDp" });

// The mask that nobody wears is a thing: smaller than a worn one, two eye
// holes that show what is behind, no beard, a carved
// wooden edge all round, painted brows, cheeks and moustache; on
// the wall it hangs by a cord from a nail. Painted with its own outline, so
// that the holes stay open.
const HOLES = [[4, 6], [5, 6], [10, 6], [11, 6]];
const TW = 16, TH = 14;
// o: back (the hollow side), spray (flowers so far), gust, wet
function maskThing(o = {}) {
  const g = grid(TW, TH);
  [".HHH........HHH.", "HIHHH.ryyr.HHHIH", "H..IHHyrryHHI..H", "HH..HHryyrHH..HH", ".H.WFFFFFFFFW.H.", "..WFhhhFFhhhFW..", "..WF..FFFF..FW..", "..WFFFFGGFFFFW..", "..WFEEFGGFEEFW..", "..WFEEGGGGEEFW..", "..WFFMMMMMMFFW..", "...WFFZZZZFFW...", "....WFFFFFFW....", ".....WWWWWW....."].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x, y, ch); }));
  if (o.back) { for (let y = 5; y <= 11; y++) hl(g, 4, 11, y, "h"); hl(g, 3, 12, 8, "K"); }
  // not finished: one flower so far, the horns bare
  else if (o.spray) { for (const y of [1, 2]) hl(g, 6, 9, y, "."); hl(g, 6, 9, 3, "H"); px(g, 6, 2, "r"); px(g, 7, 2, "y"); }
  (o.gust ? [[13, 4], [14, 5], [15, 5]] : [[13, 4], [13, 5], [14, 6], [14, 7]]).forEach(([x, y]) => px(g, x, y, "t"));
  const holes = new Set(HOLES.map(String));
  for (const [x, y] of HOLES) g[y][x] = ".";
  return g;
}
const edged = (src) => {
  const w = src[0].length + 2, h = src.length + 2, g = grid(w, h), holes = new Set(HOLES.map(([x, y]) => `${x},${y}`));
  src.forEach((r, y) => r.forEach((ch, x) => { g[y + 1][x + 1] = ch; }));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (g[y][x] !== "." || holes.has(`${x - 1},${y - 1}`)) continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const c = g[y + b] && g[y + b][x + a]; return c && c !== "." && c !== "k"; })) g[y][x] = "k";
  }
  return out(g);
};
const THING = edged(maskThing()), THING_BACK = edged(maskThing({ back: true }));
// on its nail: a cord loop over a big nail above it (18 × 22)
const hung = (o) => {
  const g = grid(18, 22);
  blit(g, edged(maskThing(o)), 0, 6);
  line(g, 8, 2, 4, 6, "a"); line(g, 9, 2, 13, 6, "a");
  for (let y = 0; y <= 3; y++) hl(g, 7, 10, y, "k");
  px(g, 8, 1, "U"); px(g, 9, 1, "U"); px(g, 8, 2, "O");
  return out(g);
};

// The boy masker, a small person: the mask a little too big, a scarf, a plain
// coat to the knee, his own hands, trousers and boots.
function boyFrame(step, o = {}) {
  const g = grid(16, 20);
  [".HH......HH.", "H..H.ry.H..H", "H..HHHHHH..H", "...FFFFFF...", "...hhFFhh...", "...FkFFkF...", "...FFGGFF...", "...FFGGFF...", "...mFhhFm..."].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + 2, y, ch); }));
  hl(g, 5, 10, 9, "Z"); hl(g, 6, 9, 10, "Z");
  for (let y = 10; y <= 15; y++) {
    const w = y > 13 ? o.wind || 0 : 0; // the hem streams with the wind
    for (let x = 4 + Math.min(0, w); x <= 11 + Math.max(0, w); x++) if (!(y === 10 && x > 5 && x < 10)) px(g, x, y, x === 4 ? "x" : "X");
    px(g, 3, y < 14 ? y : 13, "x"); px(g, 12, y < 14 ? y : 13, "x");
  }
  px(g, 8, 11, "x"); px(g, 8, 15, "x");
  hl(g, 4, 11, 12, "K");
  for (const x of [4, 7, 10]) { px(g, x, 13, "Y"); px(g, x + 1, 13, "Y"); px(g, x, 14, "Q"); px(g, x + 1, 14, "Q"); }
  for (const x of [2, 12]) { px(g, x, 14, "s"); px(g, x + 1, 14, "s"); }
  const L = [[4, 10], [5, 9], [3, 11], [6, 9]][step];
  for (const x of L) { for (let y = 16; y <= 17; y++) hl(g, x, x + 1, y, "p"); for (let y = 18; y <= 19; y++) hl(g, x, x + 2, y, "h"); }
  return out(g);
}
const BOY = [0, 1, 2, 3].map((s) => boyFrame(s)), BOY_WET = [0, 1, 2, 3].map((s) => boyFrame(s, { wet: true }));
const boySheet = (o) => [0, 1, 2, 3].map((s) => boyFrame(s, o));
// snow on the horn tips and the shoulders, never on the head
const BOY_SNOW = [0, 1, 2, 3].map(() => { const g = grid(18, 22); for (const [x, y] of [[4, 0], [5, 0], [12, 0], [13, 0], [5, 11], [6, 11], [11, 11], [12, 11]]) px(g, x, y, y ? "n" : "q"); return out(g); });

// ---- people, 14 × 23, facing right
const PF = { stand: 4, sing: 5, capoff: 6, take: 7, fan: 8, fan2: 9, stow: 10 };
// A curly grey lambskin cap with a lighter band: on a head, and in a hand.
const CAP = [".VVVVV.", "VOVVOVV", "VVVOVOV", "UUOUUOU"];
// A face with a line of short hair and a free ear under whatever is on the head.
function ears(g, dy, hair) {
  px(g, 4, 4 + dy, hair); px(g, 4, 5 + dy, hair);
  px(g, 3, 6 + dy, "s"); px(g, 3, 7 + dy, "s"); px(g, 4, 6 + dy, "4"); px(g, 4, 7 + dy, "4");
}
function lad(pose, o = {}) {
  const g = grid(14, 23), walk = pose < 4, capoff = !!o.bare || pose === 6 || pose === 8 || pose === 9;
  const feet = [[3, 8], [5, 7], [4, 9], [5, 7]][walk ? pose : 1];
  for (const x of feet) { for (let y = 19; y <= 21; y++) hl(g, x, x + 1, y, "p"); hl(g, x, x + 2, 22, "a"); }
  for (let y = 11; y <= 18; y++) { hl(g, 3, 10, y, "J"); px(g, 3, y, "j"); }
  if (o.open) for (let y = 11; y <= 17; y++) hl(g, 6, 8, y, "w"); else for (let y = 13; y <= 18; y += 2) px(g, 8, y, "j");
  for (let y = 3; y <= 9; y++) hl(g, 4, 10, y, "s");
  px(g, 7, 6, "k"); px(g, 9, 6, "k");
  if (pose === 5) { hl(g, 7, 8, 8, "d"); hl(g, 7, 8, 9, "d"); } else hl(g, 7, 8, 8, "R");
  if (o.hood) {
    hl(g, 3, 10, 0, "J"); hl(g, 2, 11, 1, "J"); hl(g, 2, 11, 2, "J"); hl(g, 5, 10, 3, "5");
    for (let y = 3; y <= 9; y++) { hl(g, 2, 3, y, "J"); px(g, 11, y, "J"); }
  } else {
    ears(g, 0, "5");
    if (capoff) { hl(g, 5, 9, 1, "5"); hl(g, 4, 10, 2, "5"); hl(g, 4, 10, 3, "5"); }
    else blit(g, CAP, 4, 0);
  }
  hl(g, 4, 10, 10, "Z"); hl(g, 4, 9, 11, "Z");
  if (o.wind) for (let i = 0; i < 4; i++) { px(g, o.wind < 0 ? 3 - i : 11 + i, 10 + (i > 1 ? 1 : 0), "Z"); px(g, o.wind < 0 ? 3 - i : 11 + i, 11 + (i > 1 ? 1 : 0), "Z"); }
  else for (let y = 12; y <= 14; y++) px(g, 9, y, "Z");
  const sleeve = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "j"); line(g, x0 + 1, y0, x1 + 1, y1, "j"); hl(g, x1, x1 + 1, y1 + 1, "s"); };
  if (pose === 6) { sleeve(4, 12, 6, 16); blit(g, CAP, 5, 13); hl(g, 8, 9, 17, "s"); }
  else if (pose === 7) { sleeve(4, 13, 9, 14); sleeve(8, 12, 11, 13); }
  else if (pose === 10) { sleeve(4, 13, 9, 16); sleeve(8, 13, 11, 16); }
  else if (pose === 8 || pose === 9) { const x = pose === 8 ? 4 : 7; sleeve(8, 12, x + 5, 15); blit(g, CAP, x, 13); hl(g, x + 5, x + 6, 16, "s"); sleeve(4, 12, 3, 16); }
  else { const a = walk ? [2, 0, -2, 0][pose] : 0; sleeve(4, 12, 3 + a, 16); sleeve(8, 12, 9 - a, 16); }
  return out(g);
}
const ladSheet = (o) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((p) => lad(p, o));
const COATS = [{ J: "#2f3d5c", j: "#222c45", Z: "#b8423a" }, { J: "#3e4d38", j: "#2c3828", Z: "#d2a13c" }, { J: "#55402f", j: "#3f2f22", Z: "#5b86a8" }, { J: "#45454e", j: "#32323a", Z: "#5f8f52" }];
const LAD_LOOKS = { "": {}, h: { hood: true }, o: { open: true } };
const LAD_ART = {};
for (const [k, o] of Object.entries(LAD_LOOKS)) for (const [w, wind] of [["", 0], ["L", -1], ["R", 1]]) {
  const frames = ladSheet({ ...o, wind });
  COATS.forEach((c, i) => { LAD_ART[`lad${i}${k}${w}`] = { frames, pal: { ...MS_PAL, ...c } }; });
}
const shoulders = () => { const g = grid(16, 25); for (const x of [3, 4, 5, 10, 11]) { px(g, x, 11, "q"); px(g, x, 12, "n"); } return out(g); };
const LAD_SNOW = Array.from({ length: 11 }, shoulders);
// The plain cloth bag of the first caroller, at his front hip, open at the
// top, fuller by a step each time. Its front edge is at row 19 of the outlined
// grid, x 9 to 20: what goes in is gone behind it.
const BAGS = [0, 1, 2, 3].map((n) => {
  const g = grid(23, 25);
  line(g, 5, 12, 9, 19, "8");
  hl(g, 10, 19, 19, "K");
  for (let y = 20; y <= 23; y++) {
    const b = y > 20 && y < 23 ? Math.min(2, Math.max(0, n - (y === 21 ? 1 : 0))) : n > 2 ? 1 : 0;
    hl(g, 10 - b, 19 + b, y, y === 20 ? "9" : "7");
    px(g, 10 - b, y, "8"); px(g, 19 + b, y, "8");
  }
  px(g, 9, 19, "9"); px(g, 20, 19, "9"); px(g, 13, 22, "8"); px(g, 14, 21, "8");
  hl(g, 11, 18, 24, "8");
  return out(g);
});

// The householders: plain winter clothes. who: "man" | "woman" | "girl". Frames:
// 0 stand, 1 nod, 2 the gift held, 3 the gift held out, 4, 5 walking, 6, 7
// walking with the gift.
function host(who, pose, o = {}) {
  const g = grid(14, 23), man = who === "man", dip = pose === 1 ? 2 : 0;
  const feet = pose === 4 || pose === 7 ? [3, 8] : [5, 7];
  for (const x of feet) { for (let y = 19; y <= 21; y++) hl(g, x, x + 1, y, "p"); hl(g, x, x + 2, 22, "a"); }
  if (man) { for (let y = 11; y <= 18; y++) { hl(g, 3, 10, y, "J"); px(g, 3, y, "j"); } }
  else { for (let y = 11; y <= 15; y++) hl(g, 4, 10, y, "J"); for (let y = 16; y <= 20; y++) hl(g, 3 - (y > 18 ? 1 : 0), 10 + (y > 18 ? 1 : 0), y, "j"); for (let y = 15; y <= 19; y++) hl(g, 7, 9, y, "w"); }
  for (let y = 3; y <= 9; y++) hl(g, 4, 10, y + dip, "s");
  px(g, 7, 6 + dip, "k"); px(g, 9, 6 + dip, "k"); hl(g, 7, 8, 8 + dip, "R");
  if (man) { ears(g, dip, "m"); blit(g, CAP, 4, dip); hl(g, 6, 9, 7 + dip, "m"); }
  else {
    hl(g, 4, 9, 1 + dip, "Z"); hl(g, 3, 10, 2 + dip, "Z"); hl(g, 3, 10, 3 + dip, "Z"); hl(g, 5, 10, 4 + dip, "a");
    for (let y = 4; y <= 9; y++) hl(g, 2, 3, y + dip, "Z");
    if (who === "girl") { for (let y = 10; y <= 15; y++) px(g, 3 - (y % 2), y, "a"); }
  }
  hl(g, 4, 10, 10 + dip, man ? "j" : "Z"); hl(g, 3, 10, 11, man ? "j" : "Z");
  if (o.wind) for (let i = 0; i < 3; i++) { px(g, o.wind < 0 ? 2 - i : 11 + i, 10, "Z"); px(g, o.wind < 0 ? 2 - i : 11 + i, 11, "Z"); }
  const sleeve = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "j"); line(g, x0 + 1, y0, x1 + 1, y1, "j"); hl(g, x1, x1 + 1, y1 + 1, "s"); };
  if (pose === 2 || pose === 6 || pose === 7) { sleeve(4, 13, 7, 15); sleeve(8, 12, 11, 15); }
  else if (pose === 3) { sleeve(4, 13, 9, 15); sleeve(8, 12, 12, 15); }
  else { sleeve(4, 12, 3, 16); sleeve(9, 12, 10, 16); }
  return out(g);
}
const HOSTS = { man: { J: "#4c4a52", j: "#36343c", Z: "#8a3a30" }, woman: { J: "#6a3b44", j: "#3a3040", Z: "#7d4a63" }, girl: { J: "#3f6470", j: "#2d4450", Z: "#c4574b" } };
const HOST_ART = {};
for (const who of Object.keys(HOSTS)) for (const [w, wind] of [["", 0], ["R", 1]]) HOST_ART[`${who}${w}`] = { frames: [0, 1, 2, 3, 4, 5, 6, 7].map((p) => host(who, p === 5 ? 0 : p, { wind })), pal: { ...MS_PAL, ...HOSTS[who] } };
const HOST_SNOW = Array.from({ length: 8 }, shoulders);

// ---- the gift: a braided loaf with apples lying on it, with the hands that
// hold it (0: the giver's two; 1: one of each; 2: the taker's two), 12 × 7.
const GIFT = [["s", "s"], ["c", "s"], ["c", "c"]].map(([a, b]) => {
  const g = grid(12, 7);
  for (const x of [2, 7]) { hl(g, x, x + 2, 0, "3"); hl(g, x, x + 2, 1, "3"); px(g, x, 0, "Z"); px(g, x + 1, 0, "g"); }
  hl(g, 2, 9, 2, "1"); hl(g, 1, 10, 3, "1"); hl(g, 1, 10, 4, "1"); hl(g, 2, 9, 5, "2");
  for (let x = 2; x <= 9; x += 2) { px(g, x, 3, "2"); px(g, x + 1, 4, "2"); }
  for (const [x, who] of [[0, a], [10, b]]) for (let y = 4; y <= 6; y++) hl(g, x, x + 1, y, who === "c" ? "4" : "s");
  return out(g);
});

// ---- the lad at the mask (mend, 52 × 29): the lad sitting on a doorstep, the
// mask on his knees, two hands on it. The step and the bells are the house's.
const BELLS_STEP = ["KKKKKKKKKKK", ".Y...Y...Y.", "YNY.YNY.YNY", "YYY.YYY.YYY", "QQQ.QQQ.QQQ"];
const FLOWER = [".r.", "ryr", ".r."];
function mender(k) {
  const g = grid(52, 29);
  // the lad: head, body, thighs forward, shins down
  for (let y = 7; y <= 13; y++) hl(g, 7, 13, y, "s");
  hl(g, 7, 12, 4, "5"); hl(g, 6, 13, 5, "5"); hl(g, 6, 13, 6, "5"); px(g, 7, 7, "5"); px(g, 6, 9, "s"); px(g, 6, 10, "s"); px(g, 7, 9, "4"); px(g, 7, 10, "4");
  px(g, 10, 9, "k"); px(g, 12, 9, "k"); hl(g, 10, 11, 12, "R");
  hl(g, 8, 12, 14, "Z");
  for (let y = 15; y <= 21; y++) hl(g, 6, 13, y, "J");
  for (let y = 19; y <= 22; y++) hl(g, 8, 22, y, "p");
  for (let y = 22; y <= 23; y++) hl(g, 20, 24, y, "p");
  hl(g, 20, 27, 23, "a");
  const [mx, my] = { 5: [27, 4], 6: [27, 4], 7: [27, 4], 8: [21, 6], 9: [27, 8] }[k] || [15, 6];
  const sleeve = (x0, y0, x1, y1) => { for (const d of [0, 1]) line(g, x0, y0 + d, x1, y1 + d, "j"); hl(g, x1, x1 + 1, y1, "s"); hl(g, x1, x1 + 1, y1 + 1, "s"); };
  // the far arm reaches behind the mask; a hand on each side edge
  sleeve(9, 16, mx + 15, my + 10);
  blit(g, k === 6 ? THING_BACK : k < 3 ? edged(maskThing({ spray: 2 })) : THING, mx, my);
  const hand = (x) => { for (let y = my + 9; y <= my + 11; y++) hl(g, x, x + 1, y, "s"); };
  hand(mx + 14);
  const near = () => { sleeve(10, 17, mx + 1, my + 10); hand(mx + 2); };
  if (k === 0) { blit(g, FLOWER, 1, 21); near(); }
  else if (k === 1) { blit(g, FLOWER, 1, 21); sleeve(8, 16, 3, 21); }
  else if (k === 2) { sleeve(10, 16, 16, 9); blit(g, FLOWER, 16, 6); }
  else if (k === 3) { sleeve(10, 16, 21, 8); blit(g, FLOWER, 23, 7); }
  else near();
  return out(g);
}
const MEND = Array.from({ length: 10 }, (_, k) => mender(k));

// ---- the lad who puts it all on (the masker's canvas, so the mask fits)
const TRY = ["stand", "reach", "coat", "half", "worn", "belt", "belted", "up", "stamp", "hold", "face", "masked", "reachc", "reachb", "go1", "go2"];
function trying(k) {
  const pose = TRY[k], cx = cx0, g = grid(MW, MH), on = k >= 4;
  legs(g, cx, pose === "up" ? "up" : pose === "stamp" ? "wide" : "front");
  if (on) fur(g, cx, 15, 27);
  else for (let y = 15; y <= 27; y++) hl(g, cx - 4, cx + 3, y, y > 23 ? "p" : "J");
  if (pose === "half") { fur(g, cx - 3, 15, 27); for (let y = 15; y <= 23; y++) hl(g, cx, cx + 3, y, "J"); }
  if (pose !== "masked") {
    for (let y = 7; y <= 13; y++) hl(g, cx - 4, cx + 3, y, "s");
    hl(g, cx - 4, cx + 3, 4, "5"); hl(g, cx - 5, cx + 4, 5, "5"); hl(g, cx - 5, cx + 4, 6, "5"); px(g, cx - 4, 7, "5"); px(g, cx - 5, 9, "s"); px(g, cx - 5, 10, "s"); px(g, cx - 4, 9, "4"); px(g, cx - 4, 10, "4");
    px(g, cx - 1, 9, "k"); px(g, cx + 2, 9, "k"); hl(g, cx, cx + 1, 12, "R");
    hl(g, cx - 2, cx + 1, 14, "s");
  }
  if (k >= 6 && pose !== "reachc") belt(g, cx, 22, pose === "stamp" ? 1 : 0);
  const sl = on || pose === "coat" ? "B" : "j", hand = "s";
  const a = (x0, y0, x1, y1) => arm(g, x0, y0, x1, y1, sl, hand);
  if (pose.startsWith("reach")) { a(cx + 2, 16, cx + 10, 17); a(cx - 5, 16, cx - 7, 22); }
  else if (pose === "coat") { fur(g, cx + 7, 16, 26); a(cx - 2, 16, cx + 1, 20); a(cx + 3, 16, cx + 8, 17); }
  else if (pose === "half") { a(cx + 2, 16, cx + 8, 20); a(cx - 7, 17, cx - 8, 22); }
  else if (pose === "belt") { a(cx - 6, 17, cx - 9, 21); a(cx + 4, 17, cx + 7, 21); belt(g, cx, 21); }
  else if (pose === "belted") { a(cx - 7, 18, cx - 6, 21); a(cx + 5, 18, cx + 4, 21); }
  else if (pose === "hold" || pose === "face") {
    // the thing in his two bare hands, by its side edges
    const y = pose === "hold" ? 11 : 3;
    for (const s of [-1, 1]) arm(g, cx - 1 + s * 8, 20, cx - 1 + s * 7, y + 11, "B", null);
    blit(g, THING, cx - 9, y);
    if (pose === "face") for (const [x, v] of HOLES) px(g, cx - 8 + x, y + 1 + v, "k"); // dark slits, not his skin
    for (const x of [cx - 7, cx + 5]) for (let v = 9; v <= 11; v++) hl(g, x, x + 1, y + v, "s");
  } else if (pose === "masked") { head(g, cx - 11, 0, {}); arm(g, cx - 7, 18, cx - 8, 23); arm(g, cx + 5, 18, cx + 6, 23); }
  else { a(cx - 6, 16, cx - 7, 22); a(cx + 4, 16, cx + 5, 22); }
  return out(g);
}
// (go1, go2: he walks off masked, with the coat and the bells)
const TRYON = TRY.map((n, k) => {
  if (!n.startsWith("go")) return trying(k);
  const g = grid(MW, MH);
  legs(g, cx0, n === "go1" ? "a" : "b"); fur(g, cx0, 15, 27); head(g, cx0 - 11, 0, { face: "side" }); belt(g, cx0, 22);
  arm(g, cx0 - 4, 18, cx0 - 2, 23); arm(g, cx0 + 3, 18, cx0 + 5, 23);
  return out(g);
});

// The lad who carries the mask under his arm (the walk of the day).
const CARRY = [0, 1, 2, 3].map((p) => {
  const g = grid(36, 23);
  blit(g, lad(p, { bare: true }), 4, 0);
  blit(g, THING, 17, 7); // clear of his face
  for (const d of [0, 1]) line(g, 8, 12 + d, 18, 15 + d, "j");
  for (const y of [15, 16, 17]) hl(g, 19, 20, y, "s");
  return out(g);
});

// ---- small things
const HEN_BODY = ["..nnnnlll", "..nlllnll", "..nnllnn.", "...nnnn..", "....y.y..", "...yy.yy."];
const HEN = [
  ["..........", ".rr.......", ".nr.......", "ynkn....dd", ".rnnn..ddd"],
  ["..........", "..rr......", "ynkr......", ".rnnn...dd", "...nn..ddd"],
  ["..........", "...rr.....", "...rknyd..", "..nnn...dd", "..nnn..ddd"],
].map((h) => [...h.map((r) => r.padEnd(10, ".")), ...HEN_BODY.map((r) => "." + r)]);
HEN.push(HEN[0].map((r, y) => (y > 8 ? ["...y...y..", "..yy..yy.."][y - 9] : r)));
const COAT = [".....kk.....", "....BAAB....", "..AACAABAA..", ".AABAAACAAB.", "BACABAABACAB", "AABAAACAABAA", "BA.ACAABA.AB", "A..ABAACA..A", "B..CAABAA..B", "...AACAAB...", "...BAABAC...", "...ACAAAB...", "..AABACABA..", "..B.A.B.A..."];
const NAIL_BELT = ["........k........", "......aa.aa......", "....aa.....aa....", "..aa.........aa..", "aaaaaaaaaaaaaaaaa", "..K.....K.....K..", ".YNK...YNK...YNK.", ".YYK...YYK...YYK.", "YYYYK.YYYYK.YYYYK", "QQQQQ.QQQQQ.QQQQQ", "..K.....K.....K.."];
// The two gates differ: pickets at the first, planks at the second. Each stands
// a third open (frames 0, 2) and is pushed wide (1, 3).
const GATE_ROWS = (open, plank) => {
  const g = grid(22, 19);
  for (const x of [0, 20]) for (let y = 1; y < 19; y++) { px(g, x, y, plank ? "x" : "a"); px(g, x + 1, y, plank ? "K" : "b"); }
  if (open) { for (let y = plank ? 4 : 5; y < 18; y++) hl(g, 16, 19, y, plank ? "J" : y % 5 === 2 ? "b" : y % 2 ? "l" : "."); }
  else if (plank) { for (let y = 4; y < 18; y++) { hl(g, 8, 19, y, "J"); for (const x of [11, 15]) px(g, x, y, "j"); } hl(g, 8, 19, 7, "K"); hl(g, 8, 19, 14, "K"); }
  else { for (const x of [8, 11, 14, 17]) { for (let y = 5; y < 18; y++) { px(g, x, y, "l"); px(g, x + 1, y, "b"); } px(g, x, 4, "l"); } hl(g, 8, 19, 7, "b"); hl(g, 8, 19, 14, "b"); }
  return out(g);
};
const DOOR = (open) => {
  const g = grid(16, 27);
  for (let y = 0; y < 27; y++) hl(g, 0, 15, y, "a");
  for (let y = 2; y < 27; y++) hl(g, 2, 13, y, open ? "K" : "b");
  if (open) for (let y = 2; y < 27; y++) hl(g, 11, 13, y, "l");
  else { for (const x of [5, 9]) for (let y = 4; y < 25; y++) px(g, x, y, "a"); px(g, 4, 15, "y"); }
  return out(g);
};
const NOTE = ["...yyyy", "...y..y", "...y..y", "...y...", "...y...", ".yyy...", "yyyy...", ".yy...."];
const ARCS = ["y..y..", ".y..y.", ".y..y.", ".y..y.", "y..y.."];
const PUFF = [".qqq.", "qnnnq", "qnnnq", ".qqq."];
const CLUMP = [".qq.", "qnnq", "qnnq", ".qq."];
const ART = {
  masker: { frames: MASKER, pal: MS_PAL }, maskerL: { frames: MASKER_WL, pal: MS_PAL }, maskerR: { frames: MASKER_WR, pal: MS_PAL },
  maskerWet: { frames: MASKER_WET, pal: WET_PAL }, maskerWetL: { frames: MASKER_WET_WL, pal: WET_PAL }, maskerWetR: { frames: MASKER_WET_WR, pal: WET_PAL },
  maskerSnow: { frames: MASKER_SNOW, ring: false, pal: MS_PAL },
  boy: { frames: BOY, pal: MS_PAL }, boyWet: { frames: BOY_WET, pal: WET_PAL },
  boyL: { frames: boySheet({ wind: -1 }), pal: MS_PAL }, boyR: { frames: boySheet({ wind: 1 }), pal: MS_PAL },
  boyWetL: { frames: boySheet({ wet: true, wind: -1 }), pal: WET_PAL }, boyWetR: { frames: boySheet({ wet: true, wind: 1 }), pal: WET_PAL },
  boySnow: { frames: BOY_SNOW, ring: false, pal: MS_PAL },
  ...LAD_ART, ...HOST_ART,
  ladSnow: { frames: LAD_SNOW, ring: false, pal: MS_PAL }, hostSnow: { frames: HOST_SNOW, ring: false, pal: MS_PAL },
  bag0: { frames: [BAGS[0]], ring: false, pal: MS_PAL }, bag1: { frames: [BAGS[1]], ring: false, pal: MS_PAL }, bag2: { frames: [BAGS[2]], ring: false, pal: MS_PAL }, bag3: { frames: [BAGS[3]], ring: false, pal: MS_PAL },
  gift: { frames: GIFT, pal: MS_PAL }, bells: { frames: [BELLS_STEP], pal: MS_PAL },
  mend: { frames: MEND, pal: MS_PAL }, tryon: { frames: TRYON, pal: MS_PAL }, carry: { frames: CARRY, pal: MS_PAL },
  mask: { frames: [hung({}), hung({ gust: 1 })], ring: false, pal: MS_PAL }, maskWet: { frames: [hung({})], ring: false, pal: WET_PAL },
  hen: { frames: HEN.map(mirror) }, coat: { frames: [COAT], pal: MS_PAL }, belt: { frames: [NAIL_BELT], pal: MS_PAL },
  gate: { frames: [GATE_ROWS(false), GATE_ROWS(true), GATE_ROWS(false, true), GATE_ROWS(true, true)], pal: { ...MS_PAL, J: "#5d7a6a", j: "#42594c" } }, door: { frames: [DOOR(false), DOOR(true)], pal: MS_PAL }, door2: { frames: [DOOR(false), DOOR(true)], pal: { ...MS_PAL, b: "#4f6f62", a: "#c9bca6" } },
  note: { frames: [NOTE] }, ring: { frames: [ARCS, mirror(ARCS)], pal: MS_PAL }, puff: { frames: [PUFF], ring: false, pal: MS_PAL }, clump: { frames: [CLUMP], ring: false, pal: MS_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
const smallTime = (ctx) => ctx.phase === "dawn" || (ctx.phase === "night" && !!ctx.rising);
// The scenes of this time of day, in the order they take turns.
function sceneOf(ctx) {
  if (smallTime(ctx)) return ["nail"];
  if (ctx.phase === "morning") return ["mend"];
  if (ctx.phase === "afternoon") return ["mend", "try-on"];
  if (ctx.phase === "dusk") return ["parade"];
  return ["gate", "parade"];
}
// Who crosses along the bottom edge when a scene finds no card for it.
const walkOf = (ctx) => (smallTime(ctx) ? "hen" : ctx.phase === "morning" || ctx.phase === "afternoon" ? "lad" : "band");
// n: sequences of this time of day played before; gates: gate visits before.
function planOf(ctx, n = 0, gates = 0) {
  const list = sceneOf(ctx), wet = ctx.family === "rain" || ctx.family === "storm";
  const hot = ctx.temperature != null && ctx.temperature >= 25, mild = ctx.temperature != null && ctx.temperature >= 8;
  const w = windOf(ctx), night = ctx.phase === "night";
  return {
    scene: list[n % list.length], second: gates % 2 === 1, wet, hot, mild,
    wind: w >= 2, storm: ctx.family === "storm", snow: ctx.family === "snow", fog: ctx.family === "fog",
    cold: ctx.band === "freezing", lit: night || ctx.family === "fog",
    // the bag is flat at dusk and fuller by a step after each gate visit
    bag: ctx.phase === "dusk" ? 0 : Math.min(3, gates),
  };
}

// ---- the pieces of a scene
const ms = (v) => Math.max(1, Math.round(v));
const boyArt = (S, P, d = 1) => S[`boy${P.wet ? "Wet" : ""}${P.wind ? (d > 0 ? "L" : "R") : ""}`];
function newBoy(C, S, P) {
  const a = person(C, boyArt(S, P), "boy", P.lit);
  if (P.snow) C.wear(a, S.boySnow, "snow");
  return a;
}
const maskerArt = (S, P, d = 1) => S[`masker${P.wet ? "Wet" : ""}${P.wind ? (d > 0 ? "L" : "R") : ""}`];
const ladArt = (S, P, i, d = 1) => S[`lad${i}${P.wet ? "h" : P.hot ? "o" : ""}${P.wind ? (d > 0 ? "L" : "R") : ""}`];
const show = (run, el, dur = 500, to = 1) => { el.style.opacity = String(to); run.fx(el, [{ opacity: 0 }, { opacity: to }], { duration: dur }); };
// In fog the whole figure comes pale, horns and coat alike, and clears slowly.
const PALE = 0.55;
const clears = (run, el) => { el.style.opacity = "1"; run.fx(el, [{ opacity: PALE }, { opacity: 1 }], { duration: 1500 }); };
// The gift on the one who holds it, its middle cx art px from his back.
const giftOn = (S, a, cx, f) => wearFrame(a.el, S.gift, cx * 2 - S.gift.w / 2, 22, "gift", f);
const hide = (run, el, dur = 500) => { const from = el.style.opacity === "0" ? 0 : 1; el.style.opacity = "0"; run.fx(el, [{ opacity: from }, { opacity: 0 }], { duration: dur }); };
function person(C, sp, name, lit, z = 2) {
  const a = C.actor(sp, name, { cycle: 640, speed: 42 });
  a.el.style.opacity = "0";
  a.el.style.zIndex = String(z);
  if (lit) C.run.glow(a.el, 84, a.w / 2, a.h * 0.68);
  return a;
}
const MOSOI = { name: "mosoi" }, GATE = { id: "mosoaiele-gate" }; // the names the self-test looks for
function newMasker(C, S, P) {
  const a = person(C, maskerArt(S, P), MOSOI.name, P.lit && !P.fog, 3);
  a.cycle = 1000;
  if (P.snow) C.wear(a, S.maskerSnow, "snow");
  return a;
}
function newLad(C, S, P, i, d = 1) {
  const a = person(C, ladArt(S, P, i, d), "caroller", P.lit);
  a.i = i;
  if (P.snow) C.wear(a, S.ladSnow, "snow");
  if (i === 0) wearFrame(a.el, S[`bag${P.bag}`], 0, 0, "bag");
  return a;
}
// A brass ring mark at the belt, behind him (never at the mask).
function ringMark(run, S, m, dx, dy = 0) {
  const at = actorAt(m.el);
  if (at) rise(run, run.stage, S.ring, at.x + at.d * dx, at.y - 10 + dy, { up: 8, ms: 1200, dx: Math.sign(dx) * at.d * 8, hold: 0.7, frame: dx * at.d > 0 ? 0 : 1 });
}
function tripleRing(run, S, m) {
  ringMark(run, S, m, -29, -4);
  ringMark(run, S, m, 31, 2);
  ringMark(run, S, m, -24, 14);
}
// Breath in the cold: a puff beside the mouth, drifting away the way he looks.
function breathe(run, S, a, x = 24, y = 18, on = 0) {
  const at = actorAt(a.el);
  if (!at || +getComputedStyle(a.el).opacity < 0.5) return;
  const p = { x: at.x + at.d * (x - a.w / 2), y: at.y - a.h + 2 + y };
  rise(run, run.stage, S.puff, p.x + at.d * 5, p.y + 4, { up: 5, ms: 900, dx: at.d * (10 + on), hold: 0.6 });
}
// While the scene lasts: his steps ring (and leave prints in snow), the cold.
function tick(run, S, P, X, every = 500) {
  const beat = () => {
    if (X.over || X.C.halted || run.dead) return;
    X.n = (X.n || 0) + 1;
    for (const a of X.walkers) {
      if (!a.moving || +getComputedStyle(a.el).opacity < 0.5) continue;
      const at = actorAt(a.el);
      if (!at) continue;
      if (a.bells && a.ringing !== false) ringMark(run, S, a, -(a.w > 60 ? 22 : 13), X.n % 2 ? 0 : 5);
      if (P.snow && !X.fixed) print(X, at.x - at.d * 6, at.y, a.bells === 2);
      if (P.cold && X.n % 3 === (a.i || 0) % 3) breathe(run, S, a, a.mouth ? a.mouth[0] : 24, a.mouth ? a.mouth[1] : 18, 20);
    }
    run.later(every, beat);
  };
  run.later(every, beat);
}
// A print in the snow on the card: one big and deep for the masker, small ones for the rest.
function print(X, x, y, big) {
  const e = document.createElement("div");
  e.style.cssText = `position:absolute;left:0;top:0;width:${big ? 10 : 4}px;height:${big ? 5 : 3}px;border-radius:50%;background:#7f95b8;transform:translate(${Math.round(x)}px,${Math.round(y - 1)}px)`;
  e.dataset.sfTied = "";
  X.run.stage.appendChild(e);
  X.made.push(e);
}
// A scene on the cards (legs) or along the bottom edge (null): a cast whose
// own pieces are cleared away however it ends.
// a walk begun now and awaited later: a cut pass must not leave it unheard
const meanwhile = (p) => { if (p) p.catch(() => {}); return p; };
async function scene(run, legs, script) {
  const X = { run, walkers: [], made: [], over: false };
  const clear = () => { X.made.forEach((e) => e.remove()); X.made.length = 0; };
  try {
    await castPass(run, { legs, speed: 42, halt: clear }, (C) => { X.C = C; X.fixed = !C.tied; return script(C, X); });
    return !!(X.C && X.C.halted); // cut short by a scroll or a dialog
  } finally {
    X.over = true;
    clear();
  }
}
// A pose, remembered for a sheet without a walk cycle.
const strike = (C, a, f, d) => { a.el.sfFrame = f; C.pose(a, f, d); };
const go = async (X, a, g, x, speed) => {
  a.moving = true;
  if (a.held) a.still = a.el.sfFrame; // not a walker's sheet: the pose it has
  const ok = await X.C.walk(a, g, x, speed || a.speed);
  a.moving = false;
  if (!ok) throw STOP;
};
const wait = (X, t) => $(X.C.wait(t));
const cardLine = (c, u0 = 0, u1 = c.width) => ({ c, x0: c.left + u0, x1: c.left + u1, y: c.top });

// A decoration on one card, in the card's own px (u: from its left end, v: up
// from its top edge); its parts are drawn from d.data.
const DH = 92;
function stage(run, id, card, paint, data = {}) {
  return (run.mosStage = run.decorate({
    id, zone: "top-left", w: Math.floor(card.width), h: DH, inset: 0, sink: 0, slide: false,
    pick: onCardEl(card.el), data,
    draw: (box) => { box.el.innerHTML = paint(box.data, sprites()); },
    grow: (box) => fadeIn(box, 600), leave: (group) => fadeOut(group, 700),
  }));
}
const at = (sp, f, u, v = 0, o = {}) => frameHtml(sp, f, u - sp.w / 2, DH - v - sp.h, o);
const bar = (u, v, w, h, css) => `<div style="position:absolute;box-sizing:border-box;left:${Math.round(u)}px;top:${Math.round(DH - v - h)}px;width:${w}px;height:${h}px;${css}"></div>`;
const wall = (u, w, h) => bar(u, 0, w, h, "background:rgba(176,146,112,.34);border:2px solid #6b5140;border-bottom:0") + bar(u - 4, h, w + 8, 7, "background:rgba(140,72,52,.75);border:2px solid #5a3426");
const gone = (d) => { if (d && !d.dead) DECOR.retire(d); };
const redraw = (d, k, v) => { if (d) setDecor(d, k, v); };
// A thing on the wall fades from its nail as it is taken.
function lift(run, d, k) {
  if (!d || d.dead) return;
  d.data[k] = 0;
  for (const b of boxesOf(d)) for (const el of b.el.querySelectorAll(`[data-k="${k}"]`)) run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 60, fill: "forwards" }).finished.then(() => el.remove(), () => {});
}

// ---- the gate
// Where everything is on a card, in u from its left end.
function gateSpots(width, second, withBand) {
  // on a card of 300 px or more the boy masker waits behind the carollers, so they close up
  const full = width >= 260, gx = full ? Math.min(150, Math.max(96, Math.round(width * 0.33))) : 54;
  const door = Math.min(width - 24, full ? gx + (width >= 330 ? 210 : 170) : width - 24);
  const host = door - (second ? 32 : 22);
  const aside = gx + 12, first = aside + (width >= 330 ? 40 : 28), end = host - (width >= 330 ? 36 : 18), step = Math.max(16, Math.min(22, Math.floor((end - first) / 3)));
  const row = full && withBand ? [3, 2, 1, 0].map((i) => first + i * step) : null;
  return {
    full, gx, door, host, daughter: second ? door - 10 : null, row,
    mid: full ? Math.round((gx + host) / 2) - 8 : Math.round((gx + host) / 2) - 6,
    aside,
    road: [0, 1, 2, 3].map((i) => (width >= 300 ? gx - 30 - i * 18 : gx - 38 - i * 20)),
    boy: width >= 300 ? 13 : null,
    stop: gx,
  };
}
// how high the step is that he stands back on
const STEP = 16;
const gatePaint = (D) => (s, S) => {
  const storm = D.storm && s.row;
  return wall(D.door - 24, 48, 62)
    + at(D.second ? S.door2 : S.door, s.open, D.door, 0)
    + (D.lit ? steadyGlowHtml(70, D.door - 18, DH - 44, { opacity: 0.8 }) : "")
    + (storm ? bar(s.row - 14, 76, D.door - 20 - s.row, 7, "background:rgba(140,72,52,.8);border:2px solid #5a3426") + bar(s.row - 12, 0, 4, 76, "background:#6b5140") : "")
    + at(S.gate, s.gate + (D.second ? 2 : 0), D.gx, 0)
    + (D.row ? bar(D.aside - 22, 0, 44, STEP, "background:#a89a87;border:2px solid #6b5c4e;border-radius:3px 3px 0 0") : "");
};

async function gateScene(run, S, ctx, P, st, card, next) {
  const G = gateSpots(card.width, P.second, true);
  const d = stage(run, GATE.id, card, (s, Sp) => gatePaint({ ...G, second: P.second, storm: P.storm, lit: P.lit })(s, Sp), { gate: 0, open: 0, row: P.storm && G.row ? Math.min(...G.row) : 0 });
  const g = cardLine(card), U = (u) => card.left + u;
  const cut = await scene(run, [g], async (C, X) => {
    const slow = 1, fast = P.storm ? 1.5 : 1;
    const m = newMasker(C, S, P);
    m.bells = 2;
    m.mouth = [54, 26];
    // the carollers: on this card's road, or on the next card
    const onNext = !G.full, home = onNext ? next : card;
    const band = home ? (onNext ? [0, 1, 2, 3].slice(0, Math.max(2, Math.min(4, Math.floor((home.width - 10) / 24)))) : [0, 1, 2, 3]).map((i) => newLad(C, S, P, i)) : [];
    const bg = home ? cardLine(home) : g;
    const bandX = (i) => (onNext ? home.left + home.width - 22 - i * 22 : U(G.road[i]));
    X.walkers = [m, ...band];
    tick(run, S, P, X);
    // 1: the masker comes first, the carollers behind him
    C.place(m, U(Math.min(20, G.stop)), g.y, 1);
    show(run, m.el, 700, P.fog ? PALE : 1);
    const first = meanwhile(go(X, m, g, U(G.stop), 40));
    const coming = band.map((a, i) => meanwhile((async () => {
      await wait(X, 1200 + i * 560);
      C.place(a, onNext ? bg.x0 + 16 : card.left + 12, bg.y, 1);
      show(run, a.el, 600);
      await go(X, a, bg, Math.max(bandX(i), a.x), 38 * fast);
      C.pose(a, PF.stand, 1);
    })()));
    const boy = G.boy !== null ? newBoy(C, S, P) : null;
    const boyIn = boy ? (async () => {
      await wait(X, 1200 + band.length * 560);
      C.place(boy, card.left + 2, g.y, 1);
      show(run, boy.el, 600);
      await go(X, boy, g, U(G.boy), 18);
      C.pose(boy, 0, 1);
    })() : null;
    meanwhile(boyIn);
    if (P.fog) {
      await wait(X, 1300);
      if (!C.halted) clears(run, m.el);
    }
    await first;
    // 2: he pushes the gate with his free hand and walks in alone
    C.pose(m, MF.reach, 1);
    await wait(X, 500);
    redraw(d, "gate", 1);
    await wait(X, 600);
    const walkIn = meanwhile(go(X, m, g, U(G.mid), 40));
    await wait(X, 500);
    redraw(d, "open", 1);
    // the loaf comes out only where there is a bag on this card to take it
    const gives = !!(G.row && band.length);
    const hosts = [P.second ? "woman" : "man", ...(P.second ? ["girl"] : [])].map((who, i) => {
      const h = person(C, S[`${who}${P.wind ? "R" : ""}`], "host", P.lit, i ? 1 : 2);
      h.who = who;
      h.to = U(i ? G.daughter : G.host);
      if (P.snow) C.wear(h, S.hostSnow, "snow");
      h.carry = !i && gives ? 6 : 4;
      C.place(h, U(G.door + 8), g.y, -1);
      C.pose(h, !i && gives ? 2 : 0, -1);
      return h;
    });
    const h = hosts[0];
    let loaf = gives ? giftOn(S, h, 13, 0) : null;
    hosts.forEach((q) => show(run, q.el, 700));
    await Promise.all([walkIn, ...hosts.map((q, i) => go(X, q, g, q.to, i ? 14 : 24).then(() => C.pose(q, !i && gives ? 2 : 0, -1)))]);
    C.pose(m, MF.front, 1);
    await wait(X, P.hot ? 2000 : 500);
    // 3: one stamp, the three bells, and a slow turn
    C.pose(m, MF.up, 1);
    await wait(X, 650 * slow);
    C.pose(m, MF.stamp, 1);
    m.el.dataset.mos = "stamp";
    tripleRing(run, S, m);
    if (P.snow) {
      m.el.querySelectorAll('[data-look="snow"]').forEach((e) => e.remove());
      m.strips = m.el.querySelectorAll("img.st");
      for (let i = 0; i < 14; i++) {
        const x = m.x - 28 + i * 4, y = m.y - 52 + (i % 4) * 9, e = frameEl(S.clump, 0, 0, 0);
        e.dataset.sfTied = "";
        run.stage.appendChild(e);
        X.made.push(e);
        const p = (dy) => `translate(${Math.round(x + (i % 2 ? 6 : -6) * (dy ? 1 : 0))}px,${Math.round(y + dy)}px)`;
        run.fx(e, [{ transform: p(0), opacity: 1 }, { transform: p(m.y - y - 8), opacity: 1, offset: 0.8 }, { transform: p(m.y - y - 6), opacity: 0 }], { duration: 1200, easing: "ease-in", fill: "forwards" });
      }
    }
    await wait(X, 1400);
    delete m.el.dataset.mos;
    for (const [f, dir, t] of [[MF.front, 1, 500], [MF.side, -1, 700], [MF.back, 1, 900], [MF.side, 1, 700], [MF.front, 1, 500]]) {
      if (P.wind && f === MF.side) C.swap(m, maskerArt(S, P, dir));
      C.pose(m, f, dir);
      await wait(X, t);
      if (P.wind) C.swap(m, maskerArt(S, P));
    }
    // 4: the bow to the householder
    if (P.second && band.length) C.pose(band[band.length - 1], PF.capoff, 1);
    if (P.cold) breathe(run, S, h, 24, 18);
    await bow(C, X, m, P.second);
    // 5: the householder nods; the masker calls the carollers in with his hand
    for (let i = 0; i < 2; i++) {
      if (!gives) C.pose(h, 1, -1);
      else { loaf.style.translate = "0 2px"; C.pose(h, 2, -1); }
      if (P.cold) breathe(run, S, h, 24, 18);
      await wait(X, 450);
      if (gives) loaf.style.translate = "";
      C.pose(h, gives ? 2 : 0, -1);
      await wait(X, 300);
    }
    await Promise.all([...coming, boyIn]);
    for (const f of [MF.lift, MF.lift2, MF.lift]) {
      C.pose(m, f, 1);
      m.el.dataset.mos = "lift";
      await wait(X, 500);
    }
    delete m.el.dataset.mos;
    // 6: he steps back and up, clear of the gateway; they come in on the lower
    // line and stand in a row
    if (gives) {
      C.swap(m, maskerArt(S, P, -1));
      await go(X, m, g, U(G.aside), 44);
      C.swap(m, maskerArt(S, P));
      m.el.style.zIndex = "0";
      await $(C.move(m.el, [C.at(m, m.x, g.y), C.at(m, m.x, g.y - STEP)], 500));
      m.y = g.y - STEP;
      C.pose(m, MF.front, 1);
      await Promise.all(band.map((a, i) => (async () => {
        await wait(X, i * 120);
        await go(X, a, g, U(G.row[i]), 58 * fast);
        C.pose(a, PF.stand, 1);
      })()));
    } else C.pose(m, MF.side, 1);
    const fan = P.hot && band[2];
    for (let k = 0; k < 6; k++) {
      for (const a of band) {
        if (a === fan) C.pose(a, k % 2 ? PF.fan : PF.fan2, 1);
        else if (!(P.second && a === band[band.length - 1] && k < 4)) C.pose(a, (k + a.i) % 3 ? PF.sing : PF.stand, 1);
      }
      const a = band[(k * 3) % Math.max(1, band.length)];
      for (const s of band.length ? [a, band[(k + 1) % band.length]] : []) rise(run, run.stage, S.note, s.x + 10, s.y - s.h + 6, { up: 16, ms: 1300 });
      if (P.cold) {
        for (const s of band) if ((s.i + k) % 2 === 0) breathe(run, S, s);
        if (k % 2) { breathe(run, S, m, 54, 26); breathe(run, S, h, 24, 18); }
        if (boy && k % 3 === 1) breathe(run, S, boy, 20, 14);
      }
      await wait(X, 600);
    }
    band.forEach((a) => C.pose(a, PF.stand, 1));
    // 7: the loaf and apples into the bag: he walks up with it in his hands,
    // the lad takes hold while he still holds it, and it goes down behind the
    // bag's edge
    const b = band[0];
    if (gives) {
      C.pose(b, PF.stand, 1);
      await go(X, h, g, b.x + 30, 22);
      loaf.style.transition = "translate .3s";
      C.pose(h, 3, -1);
      loaf.style.translate = "-6px 0";
      await wait(X, 500);
      C.pose(b, PF.take, 1);
      const taken = giftOn(S, b, 15, 1);
      loaf.remove();
      loaf = null;
      h.el.dataset.mos = "gave";
      await wait(X, 1100);
      setFrame(taken, S.gift, 2);
      C.pose(h, 0, -1);
      h.carry = 4;
      await wait(X, 600);
      C.pose(b, PF.stow, 1);
      const down = run.fx(taken, [{ translate: "0 0", clipPath: "inset(0 -4px 2px -4px)" }, { translate: "0 16px", clipPath: "inset(0 -4px 100% -4px)" }], { duration: 900, easing: "ease-in", fill: "forwards" });
      await wait(X, 900);
      taken.style.visibility = "hidden";
      taken.remove();
      down.cancel();
      if (P.bag < 3) {
        b.el.querySelectorAll('[data-look="bag"]').forEach((e) => e.remove());
        wearFrame(b.el, S[`bag${P.bag + 1}`], 0, 0, "bag");
      }
      C.pose(b, PF.stand, 1);
      b.el.dataset.mosBag = String(Math.min(3, P.bag + 1));
      await go(X, h, g, h.to, 24);
      C.pose(h, 0, -1);
      await wait(X, 600);
    } else await wait(X, 800);
    // 8: the masker goes out first, the carollers follow
    const homeGoing = Promise.all(hosts.map((q, i) => (async () => {
      await wait(X, 900 + i * 200);
      const walk = meanwhile(go(X, q, g, U(G.door + 12), 20));
      await wait(X, 200);
      hide(run, q.el, 700);
      await walk;
    })()));
    const leave = async (a, sheet, gl, from, to, speed) => {
      C.swap(a, sheet);
      const t = (Math.abs(from - to) / speed) * 1000, walk = meanwhile(go(X, a, gl, to, speed));
      await wait(X, Math.max(0, t - 650));
      hide(run, a.el, 650);
      await walk;
    };
    // the boy, at the back of the road, is off first: nobody has to pass him
    const boyOut = (async () => {
      if (!boy) return;
      await wait(X, P.mild ? 1200 : 0);
      await leave(boy, boyArt(S, P, -1), g, boy.x, card.left + 2, 16);
    })();
    const out = (async () => {
      C.swap(m, maskerArt(S, P, -1));
      if (m.x > U(G.gx + 44)) await go(X, m, g, U(G.gx + 44), 46);
      if (m.y !== g.y) {
        C.pose(m, MF.side, -1);
        await $(C.move(m.el, [C.at(m, m.x, m.y), C.at(m, m.x, g.y)], 400));
        m.y = g.y;
      }
      if (P.mild) {
        C.swap(m, maskerArt(S, P));
        C.pose(m, MF.post, -1);
        await wait(X, 1600);
      }
      await leave(m, maskerArt(S, P, -1), g, m.x, card.left + 14, 62);
    })();
    const after = band.map((a, i) => (async () => {
      // the one by the gate first
      await wait(X, (P.mild ? 2600 : 900) + (band.length - 1 - i) * 520);
      if (onNext) await leave(a, ladArt(S, P, a.i, -1), bg, a.x, bg.x0 + 14, 66 * fast);
      else await leave(a, ladArt(S, P, a.i, -1), g, a.x, card.left + 12, 66 * fast);
    })());
    await Promise.all([boyOut, out, homeGoing, ...after]);
    redraw(d, "open", 0);
    redraw(d, "gate", 0);
    await wait(X, 800);
  });
  if (!cut) gone(d); // a cut scene keeps its house until the next pass
}
// The bow from the hips, in three steps down and up again, horns dipping.
async function bow(C, X, m, deep) {
  C.pose(m, MF.side, 1);
  await wait(X, 350);
  C.pose(m, MF.bow1, 1);
  await wait(X, 300);
  C.pose(m, MF.bow2, 1);
  if (deep) { await wait(X, 300); C.pose(m, MF.bow3, 1); }
  m.el.dataset.mos = deep ? "deep" : "bow";
  await wait(X, 2000);
  delete m.el.dataset.mos;
  if (deep) { C.pose(m, MF.bow2, 1); await wait(X, 300); }
  C.pose(m, MF.bow1, 1);
  await wait(X, 300);
  C.pose(m, MF.side, 1);
}

// ---- the walk over the cards (dusk and night)
// A row of cards side by side: the widest such stretch.
function rowOf(cards) {
  const sorted = cards.slice().sort((a, b) => a.top - b.top || a.left - b.left), rows = [];
  for (const c of sorted) {
    const r = rows[rows.length - 1];
    if (r && Math.abs(c.top - r.y) <= 2 && c.left - r.x1 <= 20) { r.x1 = c.left + c.width; r.cards.push(c); } else rows.push({ y: c.top, x0: c.left, x1: c.left + c.width, cards: [c] });
  }
  const ok = rows.filter((r) => r.cards.some((c) => c.width >= 170) && r.y > 0 && r.y < innerHeight);
  // of the long stretches, the one that covers least of the cards above it;
  // then the longest, then the one with the broadest card
  const wide = (r) => Math.max(...r.cards.map((c) => c.width)), len = (r) => r.x1 - r.x0;
  const most = Math.max(0, ...ok.map(len)), busy = (r) => Math.round(r.cards.reduce((n, c) => n + quiet(c) * c.width, 0) / len(r) / 4);
  return ok.filter((r) => len(r) >= most * 0.8).sort((a, b) => busy(a) - busy(b) || Math.round((len(b) - len(a)) / 8) || wide(b) - wide(a))[0] || null;
}
// What a scene 70 px high on card c covers, per px of its width.
const quiet = (c) => blankCost(c, { w: Math.floor(c.width), up: 70, inset: 0 }) / c.width;
async function paradeScene(run, S, ctx, P, row) {
  const leg = { c: row.cards[0], x0: row.x0, x1: row.x1, y: row.y };
  const boyOn = row.cards.some((c) => c.width >= 300);
  await scene(run, [leg], async (C, X) => {
    const len = row.x1 - row.x0, speed = Math.max(34, Math.min(70, len / 16)) * (P.storm ? 1.5 : 1);
    const m = newMasker(C, S, P);
    m.bells = 2;
    m.mouth = [54, 26];
    const boy = boyOn ? newBoy(C, S, P) : null;
    if (boy) { boy.cycle = 1000; boy.mouth = [20, 14]; boy.bells = 1; boy.ringing = false; }
    const band = [0, 1, 2, 3].map((i) => newLad(C, S, P, i));
    const all = [[m, 0], ...(boy ? [[boy, 40]] : []), ...band.map((a, i) => [a, 88 + i * 23])];
    X.walkers = all.map(([a]) => a);
    tick(run, S, P, X);
    const walk = ([a, back]) => (async () => {
      await wait(X, (back / speed) * 1000);
      C.place(a, row.x0 + 16, row.y, 1);
      show(run, a.el, 700, a === m && P.fog ? PALE : 1);
      const t = ((len - 34) / speed) * 1000;
      const going = meanwhile(go(X, a, leg, row.x1 - 18, speed));
      if (a === m && P.fog) { await wait(X, 2200); clears(run, m.el); }
      await wait(X, Math.max(0, t - 700 - (a === m && P.fog ? 2200 : 0)));
      hide(run, a.el, 700);
      await going;
    })();
    let k = 0;
    const sing = () => {
      if (X.over || C.halted || run.dead) return;
      const a = band[(k++ * 3) % 4], q = actorAt(a.el);
      if (q && +getComputedStyle(a.el).opacity > 0.6) {
        rise(run, run.stage, S.note, q.x + 14, q.y - a.h + 6, { up: 16, ms: 1300 });
        if (P.cold) breathe(run, S, a, 24, 18, 20);
      }
      run.later(520, sing);
    };
    run.later(1500, sing);
    await Promise.all(all.map(walk));
  });
}

// ---- the mask at home
async function nailScene(run, S, ctx, P, card) {
  const u = Math.round(Math.min(card.width - 96, Math.max(80, card.width * 0.5)));
  const d = stage(run, "mosoaiele-house", card, (s, Sp) => wall(u - 62, 152, 74)
    + at(Sp.door, 0, u - 40, 4)
    + (P.lit || ctx.phase === "night" ? steadyGlowHtml(100, u + 30, DH - 40, { opacity: 0.8 }) : "")
    + at(P.wet ? Sp.maskWet : Sp.mask, P.wet ? 0 : s.gust, u + 14, 22)
    + bar(u + 62, 54, 5, 5, "background:#33261c") + at(Sp.belt, 0, u + 64, 24)
    + bar(u - 70, 0, 164, 5, "background:#a89a87;border:1px solid #6b5c4e"), { gust: 0 });
  const cut = await scene(run, [cardLine(card)], async (C, X) => {
    const hen = person(C, S.hen, "hen", P.lit), g = cardLine(card);
    hen.still = 3;
    C.place(hen, card.left + 10, card.top - 5, 1);
    show(run, hen.el, 600);
    await go(X, hen, null, card.left + u - 18, 50);
    C.pose(hen, 0, 1);
    await wait(X, 800);
    const gust = async () => { redraw(d, "gust", 1); await wait(X, P.wind ? 1800 : 900); redraw(d, "gust", 0); };
    await gust();
    await wait(X, 700);
    C.pose(hen, 1, 1); // one eye
    await wait(X, 1600);
    C.pose(hen, 2, 1); // then the other
    await wait(X, 1600);
    C.pose(hen, 0, 1);
    await wait(X, 400);
    await go(X, hen, null, hen.x + 12, 20);
    C.pose(hen, 0, 1);
    await gust();
    if (P.cold) breathe(run, S, hen, 2, 8);
    await wait(X, 900);
    await offEnd(X, hen, g, card.left + 8, 60);
    await wait(X, 500);
  });
  if (!cut) gone(d); // a cut scene keeps its house until the next pass
}
// Walks to x and fades only on the way, at the end of it.
async function offEnd(X, a, g, x, speed) {
  const t = (Math.abs(a.x - x) / speed) * 1000, walk = meanwhile(go(X, a, g, x, speed));
  await wait(X, Math.max(0, t - 600));
  hide(X.run, a.el, 600);
  await walk;
}
async function mendScene(run, S, ctx, P, card) {
  const h = Math.max(100, Math.round(card.width / 2)), u = card.left + h;
  const d = stage(run, "mosoaiele-house", card, (s, Sp) => wall(h - 96, 48, 72)
    + bar(h - 92, 0, 146, 10, "background:#a89a87;border:2px solid #6b5c4e")
    + at(Sp.door, s.open, h - 72, 10)
    + at(Sp.bells, 0, h + 40, 10), { open: 0 });
  const cut = await scene(run, [cardLine(card)], async (C, X) => {
    // out of the door with the mask under his arm, and down on the step
    const a = person(C, S.carry, "lad", P.lit), sit = u - 18, home = u - 60, y = card.top - 10;
    redraw(d, "open", 1);
    await wait(X, 300);
    C.place(a, home, y, 1);
    show(run, a.el, 700);
    await go(X, a, null, sit, 30);
    redraw(d, "open", 0);
    C.pose(a, 1, 1);
    const b = person(C, S.mend, "lad", P.lit);
    C.place(b, u, card.top, 1);
    C.pose(b, 4, 1);
    show(run, b.el, 300);
    a.el.style.opacity = "0";
    const cold = () => { if (P.cold) breathe(run, S, b, 30, 24); };
    for (const [f, t] of [[0, 1700], [1, 900], [2, 1000], [3, 1800], [4, 1200], [5, 1400], [6, 1100], [5, 800], [8, 500], [9, 1600], [8, 500], [4, 800]]) {
      C.pose(b, f, 1);
      b.el.dataset.mos = String(f);
      if (f % 3 === 0) cold();
      await wait(X, t);
    }
    // up, and in at the door with it
    C.place(a, u - 48, y, -1);
    C.pose(a, 1, -1);
    a.el.style.opacity = "1";
    b.el.style.opacity = "0";
    redraw(d, "open", 1);
    await wait(X, 300);
    await offEnd(X, a, null, u - 60, 30);
    redraw(d, "open", 0);
    await wait(X, 600);
  });
  if (!cut) gone(d); // a cut scene keeps its house until the next pass
}
async function tryScene(run, S, ctx, P, card) {
  const base = Math.round(Math.max(44, Math.min(card.width - 150, card.width * 0.3)));
  const d = stage(run, "mosoaiele-house", card, (s, Sp) => wall(base + 22, 108, 72)
    + (s.coat ? at(Sp.coat, 0, base + 42, 16, { attrs: 'data-k="coat"' }) : "")
    + (s.belt ? at(Sp.belt, 0, base + 72, 20, { attrs: 'data-k="belt"' }) : "")
    + (s.mask ? at(Sp.mask, 0, base + 106, 30, { attrs: 'data-k="mask"' }) : ""), { coat: 1, belt: 1, mask: 1 });
  const cut = await scene(run, [cardLine(card)], async (C, X) => {
    const a = person(C, S.tryon, "lad", P.lit, 3), hen = person(C, S.hen, "hen", P.lit, 2), g = cardLine(card);
    const F = Object.fromEntries(TRY.map((n, i) => [n, i])), U = (v) => card.left + v;
    const pose = (n, dir = 1) => { strike(C, a, F[n], dir); a.el.dataset.mos = n; };
    a.held = true;
    C.place(a, U(6), card.top, 1);
    C.place(hen, U(4), card.top, 1);
    pose("stand");
    hen.still = 3;
    show(run, a.el, 600);
    show(run, hen.el, 600);
    await Promise.all([go(X, a, g, U(base), 30), go(X, hen, g, U(Math.max(12, base - 32)), 30)]);
    C.pose(hen, 0, 1);
    await wait(X, 700);
    pose("reach"); await wait(X, 600);
    lift(run, d, "coat"); pose("coat"); await wait(X, 800);
    pose("half"); await wait(X, 800);
    pose("worn"); await wait(X, 800);
    await go(X, a, g, U(base + 46), 34);
    pose("reachc"); await wait(X, 500);
    lift(run, d, "belt"); pose("belt"); await wait(X, 900);
    pose("belted"); await wait(X, 900);
    pose("up"); await wait(X, 600);
    pose("stamp");
    a.bells = 2;
    tripleRing(run, S, a);
    hen.still = 3;
    const run1 = meanwhile(offEnd(X, hen, g, card.left + 8, 90));
    await wait(X, 1100);
    await run1;
    pose("belted");
    await go(X, a, g, U(base + 74), 34);
    pose("reachb"); await wait(X, 500);
    lift(run, d, "mask"); pose("hold"); await wait(X, 1100);
    pose("face"); await wait(X, 1100);
    pose("masked"); await wait(X, 3200);
    a.held = false;
    a.still = null;
    a.carry = F.go1;
    await offEnd(X, a, g, card.left + card.width - 20, 44);
    await wait(X, 700);
  });
  if (!cut) gone(d); // a cut scene keeps its house until the next pass
}

// ---- along the bottom edge (no card for the scene)
async function walkScene(run, S, ctx, P) {
  const kind = walkOf(ctx), vw = innerWidth, y = innerHeight - 4, edge = { x0: -40, x1: vw + 40, y };
  await scene(run, null, async (C, X) => {
    if (kind !== "band") {
      const a = person(C, kind === "hen" ? S.hen : S.carry, kind === "hen" ? "hen" : "lad", P.lit);
      C.place(a, -30, y, 1);
      a.el.style.opacity = "1";
      if (kind === "hen") a.still = 3;
      return go(X, a, null, vw + 40, kind === "hen" ? 55 : 48);
    }
    const m = newMasker(C, S, P), speed = Math.max(40, (vw + 240) / 26) * (P.storm ? 1.5 : 1);
    m.bells = 2;
    m.mouth = [54, 26];
    const band = [0, 1, 2, 3].map((i) => newLad(C, S, P, i)), stop = vw * 0.68;
    const all = [m, ...band], back = (i) => (i ? 84 + (i - 1) * 23 : 0);
    X.walkers = all;
    tick(run, S, P, X);
    all.forEach((a, i) => C.place(a, -30 - back(i), y, 1));
    all.forEach((a) => { a.el.style.opacity = "1"; });
    if (P.fog) { m.el.style.opacity = String(PALE); run.later(4000, () => clears(run, m.el)); }
    await Promise.all(all.map((a, i) => go(X, a, null, stop - back(i), speed).then(() => C.pose(a, i ? PF.stand : MF.front, 1))));
    const sing = (k) => band.forEach((a, i) => {
      if ((k + i) % 2) return C.pose(a, PF.stand, 1);
      C.pose(a, PF.sing, 1);
      rise(run, run.stage, S.note, a.x + 12, a.y - a.h + 6, { up: 16, ms: 1200 });
      if (P.cold) breathe(run, S, a);
    });
    sing(0);
    await wait(X, 600);
    C.pose(m, MF.up, 1); await wait(X, 600);
    C.pose(m, MF.stamp, 1); m.el.dataset.mos = "stamp"; tripleRing(run, S, m);
    await wait(X, 1000);
    sing(1);
    await bow(C, X, m, false);
    sing(2);
    C.pose(m, MF.front, 1);
    await wait(X, 500);
    await Promise.all(all.map((a, i) => go(X, a, null, vw + 250 - back(i), speed)));
  });
}

// ---- one sequence
// For the gate, which stays long: the card with the emptiest room above it.
const quietCard = (cards, need) => blankFirst(cards.filter((c) => c.width >= need && c.room >= 70 && c.top < innerHeight * 0.75)
  .sort((a, b) => Math.round((quiet(a) - quiet(b)) / 4) || b.width - a.width), { w: need, up: 70 })[0] || null;
const NEED = { nail: 180, mend: 170, "try-on": 190, gate: 170 };
async function play(run, ctx) {
  const S = sprites(), D = diaryOf(run, "mosDate");
  if (!(await run.settle(1500))) return;
  gone(run.mosStage);
  const key = smallTime(ctx) ? "small" : ctx.phase, n = D.st[key] || 0, gates = D.st.gates || 0;
  const P = planOf(ctx, n, gates);
  const cards = DECOR.forPass(run.owner).filter((c) => c.top > 0 && c.top < innerHeight - 20 && c.room >= 66);
  let card = null, row = null;
  if (P.scene === "parade") row = rowOf(cards);
  else if (P.scene === "gate") card = quietCard(cards, 260) || quietCard(cards, 170) || pickCard(cards, 170, { room: 70 });
  else card = pickCard(cards, NEED[P.scene], { room: 70 });
  diaryMark(D, key, n + 1);
  if (row) await paradeScene(run, S, ctx, P, row);
  else if (card && P.scene === "gate") {
    diaryMark(D, "gates", gates + 1);
    const others = cards.filter((c) => c.el !== card.el && c.width >= 100).sort((a, b) => Math.round((quiet(a) - quiet(b)) / 4) || Math.abs(a.top - card.top) - Math.abs(b.top - card.top) || Math.abs(a.left - card.left) - Math.abs(b.left - card.left));
    await gateScene(run, S, ctx, P, D, card, others[0] || null);
  } else if (card && P.scene === "nail") await nailScene(run, S, ctx, P, card);
  else if (card && P.scene === "mend") await mendScene(run, S, ctx, P, card);
  else if (card && P.scene === "try-on") await tryScene(run, S, ctx, P, card);
  else await walkScene(run, S, ctx, P);
  await run.sleep(1200);
}

defineSeason({
  id: "mosoaiele-ro",
  name: "Moșoaiele",
  aka: ["Moșoii"],
  since: "0.3.7",
  cultures: ["romania"],
  region: "Dobrogea",
  date: DATE.fixed(12, 24),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "the masker", select: '[data-sf-actor="mosoi"]' },
    decor: { name: "the gate", id: "mosoaiele-gate", min: 1 },
  },
  internals: { MS_PAL, ART, sprites, sceneOf, walkOf, planOf, gateSpots, rowOf, MF, PF, TRY },
});
