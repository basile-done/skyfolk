// ivanjdan-rs: Ivanjdan, 7 July (a fire on the hill on the eve, flowers picked at dawn, a new wreath over the door, a small girl who hangs it with a broom and a goat who wants it)
//
// One place a scene, each one decoration on a card (house, meadow, vineyard
// edge, hill, river bank, night path) and the people on the show overlay.
// St John is named in the text only; no flower is pointed out. No umbrellas:
// coats and hoods. The date remembers which scene each part of the day has
// played. All positions are art px (2 screen px) from the scene's middle.

const IV_PAL = {
  ...PAL,
  D: "#3a4b8c", U: "#4a72c4", G: "#2f6446", g: "#3f8a55", W: "#f4f1e8", Y: "#edc34c", R: "#c2453a", T: "#7a5535",
  Q: "#5c5f6b", E: "#4e8a45", A: "#8f949c", H: "#b98a4a", P: "#e9d08a", V: "#8aa65c", M: "#8b7cc0", S: "#e8b48a",
  B: "#6b4a2c", h: "#f1d98a", x: "#c9c4bc", c: "#9a6a4a", m: "#b04040", z: "#a8b4c4", n: "#ffffff", p: "#e88ab0",
  q: "#c89a5a", t: "#caa46a", i: "#2f6b31", f: "#77b84c", F: "#ffc76a", O: "#ff8c33", N: "#c9d4e2", J: "#7d8794",
  L: "#8a6a46", C: "#b9ac90", I: "#5e9bd6", X: "#d9dfe8", j: "#c9982e",
};

// ---------------------------------------------------------------- people
const PW = 28, PH = 34, PCX = 14, PGR = 32; // the figure grid; the middle column and the feet's row
const KINDS = {
  girl: { leg: 4, torso: 6, tw: 2, arm: 7, hair: "P", top: "U", sleeve: "D", legs: "s", skirt: 2, dress: true },
  gran: { leg: 4, torso: 9, tw: 4, arm: 8, hair: "x", top: "G", sleeve: "G", legs: "G", skirt: 4, dress: true, apron: true },
  sister: { leg: 8, torso: 7, tw: 2, arm: 9, hair: "B", top: "Y", sleeve: "Y", legs: "s", skirt: 6, skirtC: "R", long: true },
  woman: { leg: 8, torso: 7, tw: 2, arm: 9, hair: "a", top: "A", sleeve: "A", legs: "s", skirt: 6, skirtC: "A", long: false, dress: true },
  father: { leg: 9, torso: 9, tw: 3, arm: 11, hair: "k", top: "W", sleeve: "W", legs: "T", moustache: true, bare: true },
  young: { leg: 9, torso: 8, tw: 3, arm: 10, hair: "a", top: "E", sleeve: "E", legs: "Q" },
};
// rain coats and winter coats: short, in clear colours
const COATS = { girl: "R", gran: "g", sister: "Y", woman: "U", father: "U", young: "Y" };
const KIDS = Object.keys(KINDS);
// Poses: [name, { l: legs, dx (lean), dy (drop), hd: head [dx, dy], face, n, f: hand from the shoulder in arm lengths [forward, up] }]
const DOWN = [0.12, -0.92], BACKDOWN = [-0.12, -0.92];
const P0 = (o) => ({ l: "stand", dx: 0, dy: 0, hd: [0, 0], face: "n", n: DOWN, f: BACKDOWN, ...o });
const POSES = {};
{
  const swing = [[0.4, -0.88], [0.12, -0.92], [-0.35, -0.9], [0.12, -0.92]];
  // each walk's four frames stand side by side in the sheet (a cycle is first + 4)
  const cycle = (n, o) => { for (let k = 0; k < 4; k++) POSES[`${n}${k}`] = P0({ l: `walk${k}`, ...o(k) }); };
  cycle("w", (k) => ({ n: swing[k], f: swing[(k + 2) % 4] }));
  cycle("wh", () => ({ n: [0.75, -0.45] }));
  cycle("wu", () => ({ n: [0.4, -0.05] }));
  cycle("wb", () => ({ n: [0.65, -0.3], f: [0.55, -0.5] }));
  cycle("wl", () => ({ n: [0.35, -0.5], f: [-0.3, -0.8] }));
  cycle("wr", () => ({ n: [0.65, 0.72] }));
  cycle("wo", () => ({ f: [-0.5, -0.5] }));
  cycle("wa", () => ({ n: [0.8, -0.15] }));
  cycle("wx", () => ({ n: [0.8, 0.2] }));
  cycle("wv", () => ({ n: [0.55, 0.75], f: [0.65, 0.05] }));
  cycle("wq", () => ({ n: [0.65, 0], f: [0.55, -0.15] }));
  cycle("wc", () => ({ n: [0.8, -0.15], f: [-0.6, -0.15] }));
  cycle("wj", () => ({ join: true }));
  cycle("wt", (k) => ({ l: `tip${k}`, n: [0.75, -0.2], f: [0.4, -0.5], face: "up" }));
  cycle("ww", () => ({ l: "wade" }));
  cycle("wd", (k) => ({ l: `duck${k}`, dx: 4, dy: 4, hd: [1, 0], face: "down", n: [0.5, -0.8], f: [0.2, -0.9] }));
  const add = (n, o) => { POSES[n] = P0(o); };
  add("stand", {});
  add("hold", { n: [0.75, -0.45] });
  add("holdB", { n: [0.65, -0.3], f: [0.55, -0.5] });
  add("carry", { n: [0.35, -0.5], f: [-0.3, -0.8] });
  add("shoulder", { n: [0.4, -0.05] });
  add("up", { n: [0.2, 1], face: "up" });
  add("upBoth", { n: [0.85, 0.65], f: [-0.85, 0.65], face: "up" });
  add("cheer", { n: [0.8, 1.05], f: [-0.95, 1], face: "up" });
  add("stretch", { n: [0.85, 0.85], f: [-0.85, 0.85], face: "up" });
  add("pointUp", { n: [0.85, 0.5], f: BACKDOWN });
  add("fwdUp", { n: [0.8, 0.2] });
  add("onArm", { n: [0.8, -0.15] });
  add("liftHi", { n: [0.55, 0.75], f: [0.65, 0.05], face: "up" });
  add("holdUp", { n: [0.65, 0], f: [0.55, -0.15] });
  add("nodHold", { hd: [1, 1], face: "down", n: [0.65, 0], f: [0.55, -0.15] });
  add("barrier", { n: [0.8, -0.15], f: [-0.6, -0.15] });
  add("pass", { n: [0.45, -0.5], f: [0.45, -0.5] });
  add("offerB", { n: [1, -0.6], f: [-0.5, -0.5] });
  add("lowOld", { n: [0.8, -0.2] });
  add("dipHand", { l: "squat", dx: 3, n: [0.8, -1.1], f: [0.2, -0.6], face: "down" });
  add("upHold", { n: [0.3, 1], f: [-0.5, -0.5], face: "up" });
  add("holdOld", { f: [-0.5, -0.5] });
  add("join", { join: true });
  add("turnBack", { face: "back", n: [0.3, -0.9], f: [-0.3, -0.9] });
  add("tipReach", { l: "tip", n: [0.55, 0.95], face: "up" });
  add("wadeLook", { l: "wade", face: "up", hd: [-1, -1] });
  add("reach", { n: [0.65, 0.72], face: "up" });
  add("fwd", { n: [0.92, -0.12] });
  add("fwdB", { n: [0.9, -0.1], f: [0.75, -0.3] });
  add("point", { n: [1, 0.05], f: BACKDOWN });
  add("palm", { n: [1, 0.12] });
  add("low", { n: [0.85, -0.5], f: [-0.85, -0.5] });
  add("eyes", { brow: true, face: "n" });
  add("clap0", { n: [0.65, -0.15], f: [0.25, -0.2] });
  add("clap1", { n: [0.55, -0.1], f: [0.5, -0.15] });
  add("cross", { n: [0.25, -0.45], f: [0.45, -0.4] });
  add("crossUp", { n: [0.25, -0.45], f: [0.45, -0.4], face: "up", hd: [-1, -1] });
  add("mouth", { n: [0.35, 0.05] });
  add("knees", { l: "squat", dx: 3, dy: 0, hd: [1, 0], face: "down", n: [0.4, -0.9], f: [0.3, -0.9] });
  add("hug", { n: [-0.05, -0.35], f: [0.5, -0.3], hd: [0, 1] });
  add("skirt", { n: [0.66, -1], f: [-0.66, -1] });
  add("down", { l: "squat", dx: 3, hd: [1, 1], face: "down", n: [0.85, -0.75], f: [0.5, -0.8] });
  add("bend", { dx: 5, dy: 3, hd: [2, 2], face: "down", n: [0.55, -0.85], f: [0.3, -0.9] });
  add("throw0", { n: [0.5, -0.8], f: [0.25, -0.85], dx: 2, dy: 2, face: "down" });
  add("throw1", { n: [0.9, 0.45], f: [0.65, 0.65], face: "up" });
  add("look", { face: "up", hd: [-1, -1] });
  add("glance", { hd: [2, 1], face: "down" });
  add("nod", { hd: [1, 1], face: "down" });
  add("duck", { l: "duck", dx: 5, dy: 5, hd: [1, 0], face: "down", n: [0.5, -0.8], f: [0.2, -0.9] });
  add("pocket", { n: [0.1, -0.75], face: "down" });
  add("over0", { n: [0.85, 0.55], face: "down", hd: [-1, 0] });
  add("over1", { n: [0.85, 0.45], face: "down", hd: [-1, 0] });
  add("measure", { dx: 0, dy: 0, hd: [-1, 0], face: "down", n: [0.75, 0.75], f: [0.2, -0.8] });
  add("peer", { dx: 4, dy: 0, hd: [3, 1], face: "down", n: [0.35, -0.75], f: [0.2, -0.8] });
  add("lift", { n: [0.6, 0.1], f: [0.5, -0.4], face: "up" });
  add("leanF", { dx: 3, dy: 0, hd: [3, 1], face: "n" });
  add("leanB", { dx: -3, hd: [-3, 1], f: [-0.5, -0.5] });
  add("leanHold", { dx: -2, hd: [-2, 1], n: [0.95, -0.05], f: [0.75, -0.2] });
  add("shakeL", { hd: [-2, 0], face: "shut" });
  add("shakeR", { hd: [2, 0], face: "shut" });
  add("dance", { join: true });
  add("dance2", { n: [1, -0.25], f: [-0.9, -0.3] });
  add("sit", { l: "sit", n: [0.55, -0.7], f: [0.25, -0.75] });
  add("sitClap0", { l: "sit", n: [0.75, -0.2], f: [0.2, -0.3] });
  add("sitClap1", { l: "sit", n: [0.55, -0.15], f: [0.5, -0.18] });
  add("sitDroop", { l: "sit", hd: [2, 2], dx: 1, face: "shut", n: [0.5, -0.75], f: [0.2, -0.75] });
  add("sitWide", { l: "sit", hd: [0, -1], face: "wide", n: [0.5, -0.75], f: [0.2, -0.75] });
  add("sitRock", { l: "sit", dx: -2, hd: [-1, 0], n: [0.55, -0.7], f: [0.25, -0.75] });
  add("sitHold", { l: "sit", n: [0.9, -0.3], f: [0.5, -0.35], face: "down", hd: [1, 1] });
  add("sitUp", { l: "sit", n: [1.15, 0.75], f: [0.2, -0.5], face: "up" });
  add("sitFwd", { l: "sit", n: [0.95, -0.15], f: [0.25, -0.75] });
  add("sitLook", { l: "sit", face: "up", hd: [-1, -1], n: [0.55, -0.7], f: [0.25, -0.75] });
  add("sitArm", { l: "sit", n: [0.65, 0.82], face: "up", f: [0.2, -0.7] });
  add("floor", { l: "floor", n: [0.8, -0.5], f: [0.5, -0.6], face: "down" });
  add("floorHold", { l: "floor", n: [0.9, -0.3], f: [0.5, -0.35], face: "down", hd: [1, 1] });
  add("floorArm", { l: "floor", n: [1, 0.55], f: [0.4, -0.6], face: "up" });
  add("sitBack", { l: "sit", hd: [-1, 0], face: "n", n: [-0.5, -0.7], f: [-0.3, -0.75] });
  add("kneel", { l: "kneel", n: [0.8, -0.45], f: [0.5, -0.6], face: "down" });
  add("kneelGive", { l: "kneel", n: [1, -0.15], f: [0.5, -0.6] });
  add("ride", { l: "ride", dx: 0, dy: 1, hd: [0, 0], face: "shut", n: [0.5, -0.7], f: [0.35, -0.75] });
  add("rideUp", { l: "ride", face: "n", n: [-0.85, 0.8], f: [0.35, -0.75] });
  add("tip", { l: "tip", n: [0.75, -0.2], f: [0.4, -0.5], face: "up" });
  add("footUp", { l: "lift", dx: -1, n: [0.3, -0.8], f: [-0.5, -0.7] });
  add("wade", { l: "wade" });
  add("wadeHug", { l: "wade", n: [0.4, -0.2], f: [0.55, -0.45], hd: [0, 1], face: "down" });
  add("wadeDown", { l: "wade", dx: 4, dy: 3, hd: [1, 1], face: "down", n: [0.6, -0.85], f: [0.5, -0.85] });
  add("wadeThrow", { l: "wade", n: [0.9, 0.45], f: [0.65, 0.65], face: "up" });
  add("wadeSkirt", { l: "wade", n: [0.55, -0.6], f: [-0.55, -0.6] });
  add("squatReach", { l: "squat", dx: 3, n: [0.95, -0.6], f: [0.7, -0.6], face: "down" });
  add("squatOne", { l: "squat", dx: 3, n: [0.95, -0.6], f: [0.2, -0.6], face: "down" });
}
const POSE_NAMES = Object.keys(POSES);
const IDX = Object.fromEntries(POSE_NAMES.map((n, i) => [n, i]));

// Where a figure's shoulder, head and hands are in a pose (art px from the
// feet's middle, forward and up). Pure.
function frameOf(kind, name) {
  const k = KINDS[kind], p = POSES[name];
  let hip = k.leg;
  const l = p.l;
  if (l === "sit") hip = kind === "girl" ? 4 : 5;
  else if (l === "kneel") hip = Math.round(k.leg * 0.5);
  else if (l === "floor") hip = 2;
  else if (l === "squat") hip = Math.max(2, Math.round(k.leg * 0.4));
  else if (l === "ride") hip = 3;
  else if (l.startsWith("duck")) hip = Math.round(k.leg * 0.65);
  else if (l.startsWith("tip")) hip = k.leg + 2;
  const sh = hip + k.torso - 1 - Math.round(p.dy * 0.5);
  const sx = Math.round(p.dx * 0.7);
  const head = { x: p.dx + p.hd[0], y: hip + k.torso + 6 - p.dy - p.hd[1] };
  const hand = (v) => [Math.round(sx + v[0] * k.arm), Math.round(sh + v[1] * k.arm)];
  // hand in hand: the joined hands meet at one height, whoever holds
  return { hip, sh, sx, head, n: p.join ? [6, 10] : p.brow ? [head.x + 3, head.y - 1] : hand(p.n), f: hand(p.f) };
}
// One frame of a figure. look: base | coat | warm | hat; wind: 0, 1 (the
// cloth blows to the sheet's front), -1 (to its back).
// arms: where every cell of an arm and hand lies, as [forward, up] (for the test)
function personFrame(kind, look, wind, name, arms) {
  const k = KINDS[kind], p = POSES[name], F = frameOf(kind, name);
  const g = grid(PW, PH), [P, H] = pen(g);
  const row = (h) => PGR - h; // a height above the feet as a row
  const R = (x0, x1, h, c) => H(PCX + x0, PCX + x1, row(h), c);
  const D = (x, h, c) => P(PCX + x, row(h), c);
  const coat = look === "coat" || look === "warm", cc = COATS[kind];
  const top = coat ? cc : k.top, sleeve = coat ? cc : k.sleeve;
  const skin = "s", bare = look === "hat" || look === "bare";
  const shoe = bare ? "s" : "k";
  const wet = p.l === "wade", knee = Math.max(2, Math.round(k.leg * 0.4));
  const l = p.l, hip = F.hip;
  const legC = k.dress || k.skirt ? "s" : k.legs;
  const leg = (x0, y0, x1, y1, c) => { line(g, PCX + x0, row(y0), PCX + x1, row(y1), c); line(g, PCX + x0 + 1, row(y0), PCX + x1 + 1, row(y1), c); };
  // ---- legs
  if (l === "sit") { // thighs forward, shins down
    leg(-1, hip, 4, hip, legC); leg(3, hip, 3, 0, legC); R(3, 5, 0, shoe);
    leg(0, hip - 1, 2, hip - 1, legC); leg(1, hip - 1, 1, 0, legC); R(1, 2, 0, shoe);
  } else if (l === "floor") { // on the ground, the legs stretched forward
    leg(0, hip, 7, 1, legC); R(7, 9, 1, shoe); R(7, 9, 0, shoe);
  } else if (l === "kneel") {
    leg(-1, hip, 2, 1, legC); leg(2, 1, -4, 1, legC); R(-5, -4, 0, shoe); R(-3, 3, 0, legC);
  } else if (l === "squat") {
    leg(-2, hip, 2, hip, legC); leg(2, hip, 1, 0, legC); R(1, 3, 0, shoe); leg(-3, hip, -3, 0, legC); R(-3, -2, 0, shoe);
  } else if (l === "ride") {
    leg(0, hip, 5, hip, legC); leg(5, hip, 6, 0, legC); R(6, 8, 0, shoe);
  } else if (l === "lift") {
    leg(-2, hip, -2, 0, legC); R(-2, 0, 0, shoe);
    const up = Math.round(k.leg * 0.65);
    leg(0, hip, 5, up, legC); leg(5, up, 6, up - 2, legC); R(6, 8, up - 3, shoe);
  } else {
    const m = /walk(\d)|duck(\d)|tip(\d)/.exec(l);
    const phase = m ? +(m[1] || m[2] || m[3]) : -1;
    const step = phase < 0 ? [0, 0] : [[-2, 2], [0, 0], [2, -2], [0, 0]][phase];
    const bent = l.startsWith("duck");
    const a = -2 + step[0], b = 1 + step[1];
    if (bent) { leg(-1, hip, 2, Math.round(hip / 2), legC); leg(2, Math.round(hip / 2), a, 0, legC); leg(1, hip, 4, Math.round(hip / 2), legC); leg(4, Math.round(hip / 2), b, 0, legC); }
    else if (!l.startsWith("tip")) { leg(-2, hip, a, 0, legC); leg(1, hip, b, 0, legC); }
    if (l.startsWith("tip")) for (const x of [a, b]) { line(g, PCX + x, row(hip), PCX + x, row(2), legC); D(x + 1, 1, shoe); D(x + 1, 2, shoe); D(x + 2, 0, shoe); }
    else { R(a, a + 2, 0, shoe); R(b, b + 2, 0, shoe); }
    // in the water the trousers are rolled up to the knee
    if (wet && !k.dress && !k.skirt) {
      for (let h = 0; h <= 8; h++) for (let x = -5; x <= 5; x++) if (g[row(h)][PCX + x] === legC) D(x, h, "s");
      R(-3, -1, 8, "B"); R(1, 3, 8, "B");
    }
  }
  // ---- body (a lean moves the upper part more)
  const dxAt = (h) => Math.round(p.dx * Math.max(0, Math.min(1, (h - hip) / Math.max(1, k.torso))));
  const topH = F.sh + 1;
  // the boots under a coat
  if (coat && l !== "sit" && l !== "ride" && l !== "floor" && l !== "squat" && l !== "kneel" && !wet) {
    for (let x = -6; x <= 6; x++) if (g[row(0)][PCX + x] === shoe) D(x, 1, shoe);
  }
  for (let h = hip; h <= topH; h++) {
    const o = dxAt(h), half = k.tw - (h === topH ? 1 : 0);
    R(o - half, o + half, h, h === hip && !k.dress && !coat ? "B" : top);
  }
  // skirt or dress, and an apron; a coat ends at the knee
  const sk = coat ? Math.max(0, hip - (kind === "girl" ? 2 : knee)) : k.skirt || 0;
  if (name === "skirt") { // lifted in both hands, the shins free
    for (let i = 0; i < 4; i++) R(-k.tw - i - 1, k.tw + i + 1, hip - i, k.skirtC || top);
  } else if (sk && l !== "sit" && l !== "ride" && l !== "floor") {
    const len = Math.min(sk, hip);
    for (let i = 0; i < len; i++) {
      const h = hip - i, w = k.tw + Math.min(2, Math.floor((i + 1) / 2)) - (coat ? 1 : 0), c = coat ? cc : k.skirtC || top, blow = wind ? wind * Math.round((i / Math.max(1, len - 1)) * 3) : 0;
      R(Math.min(-w, -w + blow), Math.max(w, w + blow), h, c);
    }
  } else if (sk && (l === "sit" || l === "ride" || l === "floor")) {
    const c = coat ? cc : k.skirtC || top;
    R(-k.tw, 4, hip, c); R(-k.tw, 4, hip + 1, c); R(-k.tw, -1, hip - 1, c);
  }
  // buttons down the front
  if (coat) for (let h = F.sh - 1; h > Math.max(1, hip - sk); h -= 2) D(dxAt(h) + 1, h, "n");
  if (k.apron && !coat) for (let h = Math.max(1, hip - sk + 1); h <= F.sh - 2; h++) R(dxAt(h) + 1, dxAt(h) + k.tw, h, "W");
  if (kind === "girl" && !coat) { R(0, 2, hip + 1, "D"); R(0, 2, hip + 2, "D"); D(1, hip + 2, "U"); }
  if (kind === "woman" && !coat) for (let h = hip; h <= topH; h += 2) D(dxAt(h) + k.tw, h, "J");
  // ---- far arm (behind the head, over the body only where it reaches out)
  const limb = (x, h, c, near = true) => { D(x, h, c); if (arms) arms.push([x, h, near]); };
  const arm = (hx, hy, side) => {
    // a raised arm starts at the outer shoulder, beside the face
    const sx = hy > F.sh ? F.sx + (hx >= F.sx ? k.tw + 1 : -k.tw - 1) : F.sx + (side ? 0 : -1);
    const len = Math.hypot(hx - sx, hy - F.sh);
    const c = sleeve;
    const skinFrom = k.bare && !coat ? 0.5 : 1;
    const n = Math.max(1, Math.ceil(len));
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = Math.round(sx + (hx - sx) * t), y = Math.round(F.sh + (hy - F.sh) * t);
      const ink = t > skinFrom ? skin : c;
      limb(x, y, ink, side); limb(x, y - 1, ink, side);
    }
    limb(hx, hy, skin, side); limb(hx + 1, hy, skin, side); limb(hx, hy - 1, skin, side); limb(hx + 1, hy - 1, skin, side);
  };
  const folded = name === "cross" || name === "crossUp" || name === "wadeHug";
  if (folded) {} // drawn over the body, after the head
  else if (p.f !== BACKDOWN || l === "sit") arm(F.f[0], F.f[1], false);
  else arm(F.f[0] - 2, F.f[1], false);
  // ---- head
  const hx = F.head.x, ht = F.head.y; // ht: the top row's height
  const hair = k.hair, face = p.face;
  const hr = (x0, x1, i, c) => R(hx + x0, hx + x1, ht - i, c);
  hr(-2, 1, 0, hair); hr(-3, 2, 1, hair);
  for (let i = 2; i <= 5; i++) { hr(-3, -2, i, i < 5 ? hair : skin); hr(-1, 2, i, skin); }
  hr(-1, 1, 6, skin);
  if (kind === "gran") { hr(-5, -3, 0, hair); hr(-5, -3, 1, hair); hr(-4, -3, 2, hair); }
  // a man looking up still has a row of skin between hair or brim and eyes
  const ey = face === "up" && !k.moustache ? 2 : face === "down" ? 4 : 3;
  if (face === "back") { for (let i = 2; i <= 5; i++) hr(-3, 2, i, hair); hr(-1, 1, 6, skin); }
  else if (face === "shut") { D(hx - 1, ht - ey, "c"); D(hx, ht - ey, "c"); D(hx + 1, ht - ey, skin); D(hx + 2, ht - ey, "c"); }
  else { D(hx, ht - ey, "k"); D(hx + 2, ht - ey, "k"); if (face === "wide") { D(hx, ht - ey - 1, "k"); D(hx + 2, ht - ey - 1, "k"); D(hx, ht - ey + 1, "n"); D(hx + 2, ht - ey + 1, "n"); } }
  // a moustache a row of skin under the eyes, the mouth under it
  if (face === "back") {}
  else if (k.moustache) { hr(0, 2, Math.min(6, ey + 2), "a"); if (ey < 4) D(hx + 1, ht - ey - 3, "m"); }
  else D(hx + 1, ht - Math.min(5, ey + 2), "m");
  // hair behind
  const blow = wind ? wind * 2 : 0;
  if (kind === "girl") {
    const out = name.startsWith("shake") ? (name === "shakeL" ? 2 : -2) : 0;
    for (const [side, x0] of [[-1, -3], [1, 3]]) for (let i = 0; i < 6; i++) {
      const x = x0 + (side < 0 ? -1 : 0) + Math.round((blow + out * 1.5 + (out ? side * 1.5 : 0)) * (i / 5));
      D(hx + x, ht - 3 - (out ? Math.round(i * 0.4) : i), i === 4 ? "R" : hair);
      if (side < 0) D(hx + x + 1, ht - 3 - (out ? Math.round(i * 0.4) : i), i === 4 ? "R" : hair);
    }
  } else if (k.long) for (let i = 2; i <= 12; i++) { const x = hx - 4 + Math.round(blow * 1.5 * ((i - 2) / 10)); D(x, ht - i, i === 11 ? "R" : hair); D(x + 1, ht - i, i === 11 ? "R" : hair); }
  else if (kind === "woman") for (let i = 2; i <= 7; i++) { const x = hx - 4 + Math.round(blow * (i / 7)); D(x, ht - i, hair); D(x + 1, ht - i, hair); }
  else if (wind) for (let i = 0; i < 2; i++) D(hx + (wind > 0 ? 3 + i : -4 - i), ht - 1 - i, hair);
  // ---- what the weather puts on: a rain hat or a cap, the hair and the face free
  if (look === "coat") {
    hr(-2, 1, -1, cc); hr(-3, 2, 0, cc); hr(-5, 4, 1, cc);
  } else if (look === "warm") {
    const cap = cc === "R" ? "U" : "R";
    hr(-3, 2, -1, cap); hr(-4, 3, 0, cap); hr(-4, 3, 1, "d");
  }
  if (look === "warm") { // the scarf under the chin
    const sc = kind === "father" ? "R" : kind === "gran" ? "y" : "e";
    hr(-2, 2, 7, sc); hr(-2, 2, 8, sc);
    for (let i = 9; i <= 11; i++) D(hx + 2 + (wind > 0 ? i - 8 : wind < 0 ? -(i - 8) - 3 : 0), ht - i, sc);
  }
  if (look === "hat" && (kind === "father" || kind === "gran")) {
    const up = k.moustache ? 1 : 0; // his hat sits higher, the eyes clear of the brim
    hr(-2, 1, -1 - up, "t"); hr(-3, 2, -up, "t"); hr(-3, 2, 1 - up, "R"); hr(-6, 5, 2 - up, "t"); hr(-5, 4, 2 - up, "t");
  }
  // ---- near arm, over everything but the face
  if (folded && kind === "sister") {
    // sleeved arms folded: the blouse stays yellow down to the skirt, one elbow out, one hand seen
    const h = F.sh - 2, o = dxAt(h), w = k.tw + 1;
    for (let y = h; y <= F.sh; y++) { limb(o - w, y, "j"); limb(o + w, y, "j"); }
    for (let x = -w - 1; x <= w; x++) { limb(o + x, h, "j"); limb(o + x, h - 1, "j"); }
    for (const [x, y] of [[w - 1, h], [w, h], [w - 1, h + 1], [w, h + 1]]) limb(o + x, y, skin);
  } else if (folded) {
    // two bare forearms crossing on the chest, an elbow out at each side, both hands seen
    const h = F.sh - 4, o = dxAt(h), w = k.tw + 1;
    for (const x of [-w, w]) for (let y = h - 2; y <= F.sh; y++) limb(o + x, y, sleeve);
    const fore = (x0, y0, x1, y1, c) => { const n = Math.abs(x1 - x0); for (let i = 0; i <= n; i++) { const x = x0 + Math.round(((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); limb(o + x, y, c); limb(o + x, y - 1, c); } };
    fore(w + 1, h - 1, -w + 1, h + 1, "S");
    fore(-w - 1, h - 1, w - 1, h, skin);
    for (const [x, y] of [[w - 1, h], [-w + 1, h + 1]]) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) limb(o + x - (x < 0 ? 1 : 0) + i, y + j - 1, skin);
  } else arm(F.n[0], F.n[1], true);
  // the grandmother's finger, up from her hand
  if (name === "sitArm" && kind === "gran") for (let i = 1; i <= 3; i++) limb(F.n[0] + 1, F.n[1] + i, skin);
  // an open hand, palm first
  if (name === "palm") for (let i = -2; i <= 2; i++) limb(F.n[0] + 2, F.n[1] + i, skin);
  return out(g);
}
const LOOK_WINDS = { base: [0, 1, -1], coat: [0], warm: [0, 1, -1], hat: [0, 1, -1], bare: [0, 1, -1] };
const sheetKey = (kind, look, wind) => `${kind}_${look}${wind > 0 ? "F" : wind < 0 ? "B" : ""}`;
const PEOPLE = {};
for (const kind of KIDS) for (const look of Object.keys(LOOK_WINDS)) for (const wind of LOOK_WINDS[look]) PEOPLE[sheetKey(kind, look, wind)] = POSE_NAMES.map((n) => personFrame(kind, look, wind, n));

// ---------------------------------------------------------------- the goat
// GW x GH, facing right, feet on row GGR. White with one brown ear.
const GW = 30, GH = 34, GGR = 32, GCX = 14;
const GOAT_POSES = ["stand", "w0", "w1", "w2", "w3", "lie", "lieUp", "lieLook", "eat", "rear", "reach", "shake", "basket", "bow", "lean", "look", "dip"];
const GIDX = Object.fromEntries(GOAT_POSES.map((n, i) => [n, i]));
// Where the head's top left is (art px from the feet's middle, forward, height).
const GHEAD = { stand: [5, 15], w0: [5, 15], w1: [5, 15], w2: [5, 15], w3: [5, 15], lie: [5, 6], lieUp: [5, 11], lieLook: [4, 13], eat: [8, 11], rear: [2, 24], reach: [8, 13], shake: [5, 15], basket: [7, 8], bow: [6, 9], lean: [7, 17], look: [4, 17], dip: [5, 15] };
function goatFrame(pose, tongue) {
  const g = grid(GW, GH), [P] = pen(g);
  const row = (h) => GGR - h;
  const D = (x, h, c) => P(GCX + x, row(h), c);
  const R = (x0, x1, h, c) => { for (let x = x0; x <= x1; x++) D(x, h, c); };
  const L = (x0, h0, x1, h1, c) => line(g, GCX + x0, row(h0), GCX + x1, row(h1), c);
  const lie = pose.startsWith("lie");
  const [hx, hy] = GHEAD[pose];
  if (pose === "rear") {
    for (let i = 0; i < 9; i++) { const x = -7 + Math.round(i * 0.75), h = 6 + i; for (let j = -3; j <= 3; j++) D(x + j, h, j === -3 ? "x" : "n"); }
    L(-6, 6, -8, 0, "x"); L(-5, 6, -7, 0, "n"); L(-2, 7, -3, 0, "x"); L(-1, 7, -2, 0, "n"); R(-9, -7, 0, "k"); R(-4, -2, 0, "k");
    L(1, 13, 7, 11, "n"); L(1, 12, 7, 10, "x"); D(8, 11, "k"); D(8, 10, "k");
    L(-2, 13, hx, hy - 4, "n"); L(-1, 13, hx + 1, hy - 4, "n"); L(0, 13, hx + 2, hy - 4, "n"); D(-9, 9, "n"); D(-10, 10, "n");
  } else if (lie) {
    for (let h = 1; h <= 6; h++) R(-8 + (h === 6 ? 2 : h === 1 ? 1 : 0), 3 - (h === 6 ? 1 : 0), h, h < 3 ? "x" : "n");
    R(-6, 9, 0, "x"); R(8, 10, 0, "k"); R(3, 8, 1, "n"); D(-9, 5, "n"); D(-10, 6, "n");
    // the neck and the chest under a lifted head
    for (let i = 0; i <= 5; i++) L(-2 + i, 6 - Math.max(0, i - 3), hx - 1 + Math.min(i, 4), hy - 3, i < 1 ? "x" : "n");
  } else {
    for (let h = 5; h <= 11; h++) R(-8 + (h === 11 || h === 5 ? 1 : 0), 4 - (h === 11 ? 1 : 0), h, h < 7 ? "x" : "n");
    const step = /^w(\d)/.exec(pose) ? [[-2, 2], [0, 0], [2, -2], [0, 0]][+pose[1]] : [0, 0];
    for (const [x, s, c] of [[-7, step[0], "x"], [-4, step[1], "n"], [0, step[1], "x"], [3, step[0], "n"]]) {
      if (pose === "shake" && x === 3) { L(x, 5, x + 5, 5, c); D(x + 6, 5, "k"); D(x + 6, 4, "k"); continue; }
      if (pose === "dip" && x === 3) { L(x, 5, x + 4, 4, c); D(x + 5, 4, "k"); D(x + 5, 3, "k"); continue; }
      L(x, 5, x + s, 1, c); D(x + s, 0, "k"); D(x + s + 1, 0, "k");
    }
    D(-9, 11, "n"); D(-10, 12, "n");
    L(2, 10, hx, hy - 2, "n"); L(3, 10, hx + 1, hy - 2, "n"); L(4, 10, hx + 2, hy - 2, "n"); L(3, 9, hx + 2, hy - 3, "n");
  }
  // head: forehead, muzzle, horns, the brown ear, an eye, a beard
  const up = pose === "lieLook" || pose === "look" || pose === "rear";
  // leaning: the whole head tipped over to the wreath's angle
  const flat = pose === "lean" ? g.map((r) => r.slice()) : null;
  if (flat) for (const r of g) r.fill(".");
  R(hx, hx + 3, hy, "n"); R(hx, hx + 4, hy - 1, "n"); R(hx + 1, hx + 5, hy - 2, "n"); R(hx + 1, hx + 5, hy - 3, "x");
  D(hx + 6, hy - (up ? 1 : 2), "x"); D(hx + 5, hy - (up ? 1 : 2), "n");
  D(hx + 5, hy - 3, "k"); D(hx + 2, hy - 1, "k"); D(hx + 2, hy - (up ? 0 : 1), "k");
  D(hx + 1, hy + 1, "C"); D(hx, hy + 2, "C"); D(hx + 2, hy + 1, "C"); D(hx + 2, hy + 2, "C"); D(hx + 2, hy + 3, "C");
  D(hx - 1, hy - 1, "b"); D(hx - 2, hy - 2, "b"); D(hx - 1, hy - 2, "b"); D(hx - 2, hy - 3, "b"); D(hx - 1, hy - 3, "b");
  D(hx + 1, hy - 4, "x"); D(hx + 2, hy - 4, "x"); D(hx + 2, hy - 5, "x");
  if (tongue) { D(hx + 5, hy - 4, "p"); D(hx + 5, hy - 5, "p"); D(hx + 4, hy - 4, "p"); }
  if (flat) {
    const a = (35 * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a), cx = GCX + hx, cy = row(hy - 5);
    const head = g.map((r) => r.slice());
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      const u = Math.round(cx + (x - cx) * ca + (y - cy) * sa), v = Math.round(cy - (x - cx) * sa + (y - cy) * ca);
      g[y][x] = head[v] && head[v][u] && head[v][u] !== "." ? head[v][u] : flat[y][x];
    }
    // the whole goat tips over with it, feet where they were
    g.forEach((r, y) => {
      const by = Math.max(0, Math.round((GGR - y) * 0.35) - 1), copy = r.slice();
      for (let x = 0; x < GW; x++) r[x] = copy[x - by] || ".";
    });
  }
  return out(g);
}
const GOAT = GOAT_POSES.map((p) => goatFrame(p, false)), GOAT_HOT = GOAT_POSES.map((p) => goatFrame(p, true));

// ---------------------------------------------------------------- things
const rows = (s) => s.trim().split("\n").map((r) => r.trim());
// The wreath: a ring r px across with flowers, a red thread, a garlic clove.
// level 0 fresh, 1 drier, 2 pale and shut, 3 last year's; thread 0..2 turns,
// clove, snow, angle (a crooked one turned).
function wreathFrame(level, thread, clove, snow, angle, blow = 0) {
  const W = 16, H = 18, g = grid(W, H), [P] = pen(g);
  const cx = 7.5, cy = 6.5, a = angle * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  const put = (x, y, c) => { const dx = x - cx, dy = y - cy; P(Math.round(cx + dx * ca - dy * sa), Math.round(cy + dx * sa + dy * ca), c); };
  const green = level === 3 ? ["a", "L", "L"] : level === 2 ? ["V", "C", "V"] : level === 1 ? ["g", "V", "f"] : ["f", "V", "f"];
  // field flowers: yellow, white and blue; paler as they dry; brown when a year old
  const flowers = level === 3 ? ["L", "C", "a"] : level === 2 ? ["h", "W", "z"] : level === 1 ? ["h", "W", "v"] : ["y", "n", "v"];
  for (let i = 0; i < 44; i++) {
    const t = (i / 44) * Math.PI * 2, x = cx + Math.cos(t) * 4.5, y = cy + Math.sin(t) * 4.5;
    put(x, y, green[i % 3]);
    if (level !== 3 || i % 2 === 0) put(cx + Math.cos(t) * 3.7, cy + Math.sin(t) * 3.7, green[(i + 1) % 3]);
  }
  // loose sprigs sticking out, unevenly
  for (const t of [0.5, 1.9, 2.6, 3.7, 4.3, 5.6]) { put(cx + Math.cos(t) * 5.7, cy + Math.sin(t) * 5.7, green[0]); if (t > 2) put(cx + Math.cos(t + 0.12) * 6.4, cy + Math.sin(t + 0.12) * 6.4, green[1]); }
  for (let i = 0; i < 9; i++) {
    const t = (i / 9) * Math.PI * 2 + 0.3, r = i % 2 ? 4.8 : 3.9, x = cx + Math.cos(t) * r, y = cy + Math.sin(t) * r, c = flowers[i % flowers.length];
    put(x, y, c); put(x + 1, y, c);
    if (level < 3) { put(x, y - 1, c); put(x + 1, y - 1, c); }
  }
  // the red thread, thin: wound at a few places, its two ends hanging apart
  const red = level === 3 ? "c" : "r";
  [2.4, 5.6, 0.9, 4.0].slice(0, thread * 2).forEach((t) => { for (let r = 3.2; r <= 5.2; r += 0.7) put(cx + Math.cos(t) * r, cy + Math.sin(t) * r, red); });
  if (thread >= 2) for (let i = 0; i < 4; i++) { put(3 + (blow ? i : 0), 10 + i, red); put(13 + (blow ? i : 0), 9 + i, red); }
  if (clove) for (const [x, y, c] of [[7, 9, "C"], [6, 10, "n"], [7, 10, "n"], [8, 10, "n"], [6, 11, "n"], [7, 11, "n"], [8, 11, "x"], [7, 12, "x"]]) put(x, y, c);
  if (snow) for (let i = 0; i < 20; i++) { const t = Math.PI + (i / 19) * Math.PI; put(cx + Math.cos(t) * 5.1, cy + Math.sin(t) * 5.1 - 0.3, i % 2 ? "n" : "N"); }
  return out(g);
}
const WREATHS = {};
for (const snow of [0, 1]) {
  for (let lv = 0; lv < 4; lv++) {
    WREATHS[`${lv}0${snow}`] = [0, 1].map((blow) => wreathFrame(lv, lv === 3 ? 1 : 2, true, snow, 0, blow));
    WREATHS[`${lv}1${snow}`] = [0, 1].map((blow) => wreathFrame(lv, lv === 3 ? 1 : 2, true, snow, 35, blow));
  }
}
// the ring as it is plaited: bare, one turn of thread, two (with its ends), and with the clove
const RINGS = [wreathFrame(0, 0, false, false, 0), wreathFrame(0, 1, false, false, 0), wreathFrame(0, 2, false, false, 0), wreathFrame(0, 2, true, false, 0)];
// The broom: the stick's bare end up, the twig head down. upright, sway left
// and right, and level (the end to the sheet's front).
function broomFrame(mode) {
  const W = 34, H = 38, g = grid(W, H), [P] = pen(g);
  const mid = 17;
  if (mode === "level") {
    for (let x = 6; x <= 24; x++) P(x, 16, "q");
    for (const t of [-3, -1, 1, 3]) line(g, 8, 16, 1, 16 + t, t % 3 ? "t" : "L");
    P(7, 16, "R"); P(7, 15, "R");
  } else if (mode === "slant") { // over the shoulder: the twigs in front and low, the end up behind
    line(g, 4, 9, 24, 29, "q");
    for (const [x, y] of [[32, 31], [31, 33], [29, 34], [27, 34]]) line(g, 24, 29, x, y, (x + y) % 2 ? "t" : "L");
    P(24, 29, "R"); P(23, 28, "R");
  } else {
    const lean = mode === "left" ? -3 : mode === "right" ? 3 : 0;
    const X = (y) => mid + Math.round((lean * (H - 1 - y)) / 34);
    for (let y = 1; y <= 30; y++) P(X(y), y, "q");
    for (const t of [-3, -1, 1, 3]) line(g, mid, 30, mid + t, 37, t % 3 ? "t" : "L");
    for (let x = -1; x <= 2; x++) { P(mid + x, 30, "R"); P(mid + x, 31, "R"); }
  }
  return out(g);
}
const BROOMS = ["up", "left", "right", "level", "slant"].map(broomFrame);
const BF = { up: 0, left: 1, right: 2, level: 3, slant: 4 };
const ART_THINGS = {
  basket: [
    rows(`
      ...aaaaa...
      ..a.....a..
      p.a.y.M.a..
      eppeyyeMMe.
      qqqqqqqqqqq
      qaqaqaqaqaq
      .qqqqqqqqq.
      ..aaaaaaa..`),
    rows(`
      ...aaaaa...
      ..a.....a..
      ..a.....a..
      ..........,
      qqqqqqqqqqq
      qaqaqaqaqaq
      .qqqqqqqqq.
      ..aaaaaaa..`).map((r) => r.replace(/,/g, ".")),
  ],
  stem: [rows(`
    .pp..
    pyyp.
    .ee..
    ..e..
    ..e..`), rows(`
    .yy..
    yhhy.
    .ee..
    ..e..
    ..e..`), rows(`
    ff.f.
    .fff.
    ffef.
    ..e..
    ..e..`)],
  mint: [rows(`
    .ff.ff.
    ffffiff
    .ffffff
    ff.iff.
    ..fif..
    ...i...`)],
  pot: [0, 1, 2].map((lv) => {
    const g = grid(10, 16), [P, H] = pen(g);
    H(0, 9, 8, "T"); H(0, 9, 9, "R"); for (let y = 10; y <= 15; y++) H(1 + Math.floor((y - 10) / 3), 8 - Math.floor((y - 10) / 3), y, y === 10 ? "a" : "R");
    H(1, 8, 8, "a");
    if (lv) for (const x of [1, 3, 5, 7]) {
      const top = 7 - (lv === 1 ? 4 : 7) + [0, 2, 0, 1][(x - 1) / 2]; // uneven blades, the young wheat's tips bent and pale
      for (let y = 7; y > top; y--) P(x, y, "f");
      P(x + (x < 4 ? -1 : 1), top, lv ? "V" : "f");
    }
    return out(g);
  }),
  hoe: [rows(`
    ..............zzJ
    .............bzzJ
    ............b.JJJ
    ...........b.....
    ..........b......
    .........b.......
    ........b........
    .......b.........
    ......b..........
    .....b...........
    ....b............
    ...b.............
    ..b..............
    .b...............
    b................`).concat(Array(15).fill(".................")), ...[0, 1, 2].map((lv) => {
    const g = grid(17, 30), [P, H] = pen(g);
    for (let y = 3; y <= 29; y++) { P(8, y, "b"); P(9, y, "a"); }
    H(9, 14, 2, "z"); H(9, 14, 3, "z"); H(11, 14, 4, "J"); H(12, 14, 5, "J");
    if (lv === 1) for (let y = 8; y <= 26; y += 1) { const x = 8 + (Math.floor(y / 3) % 2 ? 2 : -1); P(x, y, "e"); if (y % 5 === 0) { P(x + 1, y, "f"); P(x + 2, y - 1, "f"); } }
    if (lv === 2) for (let y = 0; y <= 29; y++) for (let x = 5; x <= 12; x++) { const d = Math.abs(x - 8.5); if ((x * 7 + y * 5) % 4 !== 0 && d < 3.2 + Math.sin(y)) P(x, y, (x + y) % 3 ? "f" : "e"); }
    return out(g);
  })],
  hat: [rows(`
    ...tttt...
    ..tttttt..
    ..RRRRRR..
    tttttttttt
    .tttttttt.`)],
  shoes: [rows(`
    TT..TT
    cc..cc
    ccc.ccc`).map((r) => r.padEnd(7, "."))],
  thread: [rows(`
    .rr.
    rrrr
    rrrr
    .rr.`)],
  clove: [rows(`
    ..C..
    .nnn.
    nnnnx
    .nxx.`)],
  grain: [rows(`
    yy
    qq`)],
  leaf: [rows(`
    ..aa.
    aLLLa
    .aLa.
    ..a..`)],
  flower: [rows(`
    .pp.
    pyyp
    .pp.`)],
  stalk: [rows(`
    p.....
    pyp...
    ..ee..
    ....e.
    .....e`)],
  note: [rows(`
    ..yy.
    ..y.y
    ..y..
    yyy..
    yyy..`)],
  breath: [rows(`
    .zzz..
    znnnz.
    znnnnz
    .zzzz.`)],
  drop: [rows(`
    .I.
    IvI
    IvI
    .I.`)],
  splash: [rows(`
    ..........J..
    .........JIJ.
    .J.......JnJ.
    JIJ.......J..
    JnJ..J.......
    .J..JIJ......
    ....JnJ...J..
    .....J...JIJ.
    .........JnJ.
    ..........J..`)],
  steam: [rows(`
    .XXX.
    XXnXX
    XnnnX
    .XXX.`)],
  ripple: [rows(`
    XnnXnnXnnX
..........`)],
  reach: [rows(`
    ss...
    .ss..
    ..ss.
    ...ss
    ...ss`)],
  ledge: [Array.from({ length: 2 }, () => "L".repeat(76))],
  grip: [rows(`
    ss
    ss`)],
  ...Object.fromEntries([50, 56, 76].map((wd) => [`water${wd}`, [Array.from({ length: 9 }, (_, y) => Array.from({ length: wd }, (_, x) => (y === 0 ? (x % 7 < 5 ? "X" : "I") : (y === 3 && x % 11 < 3) || (y === 6 && (x + 5) % 11 < 3) ? "v" : "I")).join(""))]])),
  strand: [rows(`
    rr
    rr
    rr
    rr
    rr
    rr`)],
  snow: [rows(`
    .nnnn.
    nnnnnn`)],
};
const ART_OF = (frames, o = {}) => ({ frames, pal: IV_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [k, ART_OF(f)])),
  ...Object.fromEntries(Object.entries(PEOPLE).filter(([k]) => k.includes("_warm")).map(([k, f]) => [`${k}N`, ART_OF(snowTop(f, { rel: true, maxRow: 3, skip: "s" }), { ring: false })])),
  goat: ART_OF(GOAT),
  goatHot: ART_OF(GOAT_HOT),
  goatSnow: ART_OF(snowTop(GOAT, { rel: true, maxRow: 5 }), { ring: false }),
  ...Object.fromEntries(Object.entries(WREATHS).map(([k, f]) => [`wreath${k}`, ART_OF(f)])),
  ring: ART_OF(RINGS),
  broom: ART_OF(BROOMS),
  ...Object.fromEntries(Object.entries(ART_THINGS).map(([k, f]) => [k, ART_OF(f, { ring: k !== "grain" && k !== "splash" && k !== "ripple" && k !== "ledge" && k !== "reach" && !k.startsWith("water") })])),
};
const sprites = lazyArt(ART);

// ---------------------------------------------------------------- the scenery
const SC = {};
{
  const door = (open) => {
    const g = grid(18, 30), [P, H, V] = pen(g);
    H(0, 17, 0, "a"); H(0, 17, 1, "a");
    V(0, 2, 29, "a"); V(1, 2, 29, "B"); V(16, 2, 29, "B"); V(17, 2, 29, "a");
    for (let y = 2; y < 30; y++) H(2, 15, y, open ? "k" : y % 7 === 3 ? "a" : "b");
    if (open) { for (let y = 2; y < 30; y++) H(2, 4, y, y % 7 === 3 ? "a" : "b"); }
    else { for (let x = 5; x <= 12; x += 4) V(x, 2, 29, "B"); P(13, 16, "y"); P(13, 17, "y"); }
    return out(g);
  };
  SC.door = [door(false), door(true)];
  SC.window = [(() => { // wider than the pot, with a sill
    const g = grid(20, 17), [P, H] = pen(g);
    for (let y = 0; y <= 14; y++) H(1, 18, y, y === 0 || y === 14 ? "a" : "W");
    for (let y = 2; y <= 12; y++) { H(3, 8, y, "J"); H(11, 16, y, "J"); }
    for (let y = 3; y <= 6; y++) { P(5, y, "z"); P(13, y, "z"); }
    for (let y = 0; y <= 14; y++) { P(1, y, "a"); P(18, y, "a"); }
    H(0, 19, 15, "C"); H(0, 19, 16, "x");
    return out(g);
  })()];
  SC.bench = [rows(`
    aaaaaaaaaaaaaaaaaaa
    bbbbbbbbbbbbbbbbbbb
    .a...............a.
    .a...............a.
    .a...............a.`)];
  SC.stool = [rows(`
    qqqqqqqqq
    bbbbbbbbb
    .q..q..q.
    .q..q..q.
    q...q...q`)];
  SC.crate = [rows(`
    aaaaaaaaa
    aqqqaqqqa
    aqqqaqqqa
    aqqqaqqqa
    aaaaaaaaa`)];
  SC.nail = [rows(`
    kk
    kk`)];
  SC.vine = [0, 2].map((blow) => { // one vine on its stake, the trunk bare
    const g = grid(12, 14), [P, , V] = pen(g);
    V(5, 5, 13, "a"); V(6, 5, 13, "B"); V(9, 0, 13, "q");
    for (let y = 0; y < 8; y++) for (let x = 0; x < 12; x++) if (Math.hypot(x - 5 - blow, (y - 3.5) * 1.2) < 4.3 && (x * 5 + y * 7) % 7) P(x, y, (x + y) % 3 ? "e" : "f");
    for (const [x, y] of [[3, 7], [4, 7], [3, 8], [4, 9], [7, 7], [8, 7], [7, 8]]) P(x + (blow ? 1 : 0), y, "M");
    return out(g);
  });
  SC.post = [rows(`
    aa
    ab
    ab
    ab
    ab
    ab
    ab
    ab
    ab
    ab
    ab`)];
  SC.gate = [rows(`
    aaaaaaaa
    .a....a.
    .a....a.
    aaaaaaaa
    .a....a.
    .a....a.
    aaaaaaaa
    .a....a.
    .a....a.`)];
  SC.flowers = ["p", "y", "n", "M", "v"].map((c) => [".cc.", "cyyc", ".cc.", "..e.", "e.e.", ".ee."].map((r) => r.replace(/c/g, c)));
  SC.grass = [rows(`
    .f....f...e.
    f.f.f.f.f.f.
    fefefefefefe
    eeeeeeeeeeee`)];
  SC.sun = [(() => { // a whole sun with short rays: the grass hides its lower part
    const g = grid(34, 30), [P] = pen(g);
    const cx = 16.5, cy = 16;
    for (let y = 0; y < 30; y++) for (let x = 0; x < 34; x++) { const d = Math.hypot(x - cx, y - cy); if (d < 10.5) P(x, y, d < 7 ? "h" : d < 9 ? "y" : "O"); }
    for (let i = 0; i <= 8; i++) { const a = Math.PI * (1 + i / 8); for (let r = 13; r <= 15.5; r += 0.5) P(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), "O"); }
    return out(g);
  })()];
  SC.log = [rows(`
    .aaaaaaaaaaaaaaaaaa.
    ltbbbbbbbbbbbbbbbbtl
    ltaaaaaaaaaaaaaaaatl
    .aaaaaaaaaaaaaaaaaa.`)];
  // the fire: logs, and broad quiet flames (lit 2), a low one (1), a red glow of logs (0)
  const fire = (state, lean) => {
    const g = grid(28, 16), [P, H, V] = pen(g);
    const red = state === 0;
    H(3, 18, 13, red ? "d" : "a"); H(2, 19, 14, red ? "O" : "b"); H(2, 19, 15, "a");
    H(5, 16, 11, red ? "O" : "b"); H(5, 16, 12, red ? "d" : "a");
    for (const [x, y] of [[2, 14], [19, 14], [5, 11], [16, 11]]) P(x, y, "t");
    const hs = state === 2 ? [2, 5, 8, 7, 10, 11, 9, 8, 6, 4, 2] : state === 1 ? [0, 2, 3, 4, 5, 5, 4, 3, 2, 2, 0] : [];
    hs.forEach((h, i) => { if (!h) return; const x = 6 + i; for (let j = 0; j < h; j++) P(x + Math.round(lean * j * 0.6), 10 - j, j < h * 0.4 ? "h" : j < h * 0.75 ? "F" : "O"); });
    void V;
    return out(g);
  };
  SC.fire = [fire(0, 0), fire(1, 0), fire(2, 0), fire(1, 1), fire(2, 1)];
}
const SCENERY = Object.fromEntries(Object.entries(SC).map(([k, f]) => [`sc_${k}`, ART_OF(f, { ring: k !== "nail" })]));
Object.assign(ART, SCENERY);

// ---------------------------------------------------------------- the story's choices (pure)
const DATE_OF = (ctx) => (ctx.part === "lead" ? 6 : ctx.part === "day" ? 7 : 8 + (ctx.dayIndex || 0));
const TABLE = {
  6: { small: ["nap"], dawn: ["nap"], morning: ["vineyard"], afternoon: ["sow"], dusk: ["hillfire"], night: ["hillfire", "carry"] },
  7: { small: ["nap"], dawn: ["pick", "plait"], morning: ["hang", "guard"], afternoon: ["bathe", "guard"], dusk: ["under"], night: ["nap"] },
  8: { small: ["nap"], dawn: ["nap"], morning: ["vineyard"], afternoon: ["sprout"], dusk: ["under"], night: ["nap"] },
  9: { small: ["nap"], dawn: ["nap"], morning: ["sprout"], afternoon: ["vineyard"], dusk: ["under"], night: ["nap"] },
};
const cellOf = (ctx) => (smallHours(ctx) ? "small" : ctx.phase || "afternoon");
function sceneOf(ctx) {
  const day = DATE_OF(ctx), cell = cellOf(ctx);
  const list = TABLE[day][cell] || TABLE[day].afternoon;
  // where the date has no night, dusk plays its own scene first, then the night's later one
  if (cell === "dusk" && ctx.phase === ctx.lastPhase) return [list[0], day === 6 ? "carry" : "nap"];
  return list;
}
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx), cell = cellOf(ctx);
  const scene = list.length > 1 && st[`n_${cell}`] ? list[1] : list[0];
  return { scene, day: DATE_OF(ctx), cell };
}
function looksOf(ctx) {
  const f = ctx.family, t = ctx.temperature;
  const wet = f === "rain" || f === "storm" || f === "exceptional";
  const snow = f === "snow", freezing = ctx.band === "freezing";
  const hot = Number.isFinite(t) && t >= 25;
  const storm = f === "storm" || f === "exceptional";
  const look = snow || freezing ? "warm" : wet ? "coat" : hot ? "hat" : "base";
  return { look, snow, storm, rain: wet, wind: windOf(ctx) === 2, cold: snow || freezing, freezing, hot, fog: f === "fog", sun: f === "clear" || f === "partly" };
}
// How dry the new wreath is: 0 fresh, 1 drier, 2 pale.
const dryOf = (day, hot) => Math.min(day === 9 ? 2 : Math.max(0, day - 7) + (hot ? 1 : 0), 2);
const potOf = (day) => (day === 8 ? 1 : day === 9 ? 2 : 0);

// ---------------------------------------------------------------- the stage
const NEED = { nap: 92, sow: 92, hang: 94, guard: 92, under: 92, sprout: 92, hillfire: 74, carry: 62, vineyard: 66, pick: 60, plait: 60, bathe: 60 };
const HOUSE = ["nap", "sow", "hang", "guard", "under", "sprout"];
function pickStage(run, D, scene) {
  const all = DECOR.forPass(run.owner), own = ownCard(run);
  const need = NEED[scene] || 70;
  const had = all.find((c) => c.el === D.card);
  if (had && had.width >= 180 && had.room >= need) return had;
  const fit = upperCards(all, 180, 0.97).filter((c) => c.el !== own && c.room >= need);
  const wide = fit.filter((c) => c.width >= 296);
  const pool = wide.length ? wide : fit;
  const best = blankFirst(pool, { w: Math.min(260, pool[0] ? pool[0].width - 8 : 200), up: need })[0] || pool[0] || null;
  D.card = best && best.el;
  return best;
}
// The scenery of a scene as HTML. b.data: see stage().
function drawScene(run, box) {
  const S = sprites(), b = box.data, o = b.ox, H = box.h;
  const base = H - 2; // the card's top edge in the box
  const L = (u) => o + u * 2;
  const at = (sp, f, u, h, attrs = "", style = "") => frameHtml(sp, f, Math.round(L(u) - sp.w / 2), Math.round(base - h * 2 - sp.h + 2), { attrs, style });
  const rect = (u0, u1, h0, h1, css, attrs = "") => `<div ${attrs} style="position:absolute;left:${L(u0)}px;top:${base - h1 * 2}px;width:${(u1 - u0) * 2}px;height:${(h1 - h0) * 2}px;${css}"></div>`;
  let s = "";
  const w = b.look, narrow = b.narrow;
  if (b.house) {
    const left = narrow ? -37 : -43, right = narrow ? 20 : 24;
    s += rect(left, right, 0, 40, "background:#f7f2e6;border-left:1px solid #c9bda6;border-right:1px solid #c9bda6;box-sizing:border-box", 'data-iv="wall"');
    s += rect(left - 3, right + 3, 40, 45, "background:#a4503c;border-bottom:3px solid #5c2a1e;box-sizing:border-box;border-radius:6px 6px 0 0", 'data-iv="eaves"');
    if (w.snow) s += rect(left - 3, right + 3, 44, 47, "background:#fff;border:1px solid #b9c7da;border-radius:6px", 'data-iv="snow"');
    s += at(S.sc_door, b.open, 0, 0, 'data-iv="door"');
    s += at(S.sc_window, 0, narrow ? -28 : -34, 7, 'data-iv="window"');
    if (b.pot >= 0) s += at(S.pot, b.pot, narrow ? -28 : -34, 9, `data-iv="pot" data-level="${b.pot}"`);
    if (b.bench) s += at(S.sc_bench, 0, narrow ? 24 : 30, 0, 'data-iv="bench"');
    s += at(S.sc_nail, 0, 0, 37, "");
    if (b.wreath != null) {
      const key = `wreath${b.wreath}${b.crook ? 1 : 0}${w.snow ? 1 : 0}`;
      s += at(S[key], w.wind ? 1 : 0, 0, 22, `data-iv="wreath" data-level="${b.wreath}"`);
    }
    if (b.broom != null) s += at(S.broom, 0, b.broom, 0, 'data-iv="broom"');
  }
  if (b.stool != null) s += at(S.sc_stool, 0, b.stool, 0, 'data-iv="stool"');
  if (b.vine) {
    for (let u = -56; u <= -34; u += 11) s += at(S.sc_vine, w.wind ? 1 : 0, u, 2, 'data-iv="vine"');
    for (let u = -54; u <= -34; u += 10) s += at(S.sc_post, 0, u, 0);
    s += rect(-54, -31, 4, 5, "background:#8b5a2e");
    s += at(S.sc_gate, 0, -31, 0, 'data-iv="gate"') + at(S.sc_post, 0, -4, 0) + at(S.sc_post, 0, 3, 0, 'data-iv="gatepost"');
    s += at(S.sc_crate, 0, 18, 0, 'data-iv="crate"');
    if (b.hoe != null) s += at(S.hoe, b.hoe + 1, 4, 0, `data-iv="hoe" data-level="${b.hoe}"`);
    if (b.hoeHat) s += at(S.hat, 0, 4, 25, 'data-iv="hoehat"');
  }
  if (b.meadow) {
    if (b.rim != null && b.rim > 0) s += `<div data-iv="rim" data-step="${b.rim}" style="position:absolute;left:${L(b.sunU) - 36}px;top:${base - 14 - b.rim * 10}px;width:72px;height:${10 + b.rim * 10}px;overflow:hidden">${frameHtml(S.sc_sun, 0, 0, 0)}</div>`;
    for (let u = -56, i = 0; u <= 56; u += 7, i++) {
      const far = i % 2 === 0;
      if (!(w.fog && far)) s += at(S.sc_flowers, i % 5, u, far ? 3 : 1, 'data-iv="flower"');
    }
    for (let u = -58; u <= 58; u += 12) s += at(S.sc_grass, 0, u, 0);
    if (w.snow) s += rect(-58, 58, 0, 2, "background:#fff;border-top:1px solid #b9c7da");
  }
  if (b.basket != null) s += at(S.basket, b.basket.f, b.basket.u, 0, 'data-iv="basket"');
  if (b.hill) {
    const hw = b.hill.w;
    s += `<div data-iv="hill" style="position:absolute;left:${L(-hw)}px;top:${base - 20}px;width:${hw * 4}px;height:22px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:${w.snow ? "#e8eef6" : w.fog ? "#9ab08a" : "#5f9e3e"};border-top:2px solid ${w.snow ? "#b9c7da" : "#3f7a2a"}"></div>`;
    if (w.fog) s += `<div data-iv="fog" style="position:absolute;left:${L(-hw)}px;top:${base - 18}px;width:${hw * 4}px;height:18px;background:linear-gradient(rgba(220,224,228,0),rgba(210,215,220,.9))"></div>`;
    const glow = w.fog ? "rgba(255,200,130,.75)" : "rgba(255,180,90,.45)";
    s += `<div style="position:absolute;left:${L(0) - 40}px;top:${base - 66}px;width:80px;height:60px;border-radius:50%;background:radial-gradient(closest-side,${glow},rgba(255,180,90,0))"></div>`;
    const f = w.storm ? 0 : w.rain ? 1 : 2;
    s += at(S.sc_fire, w.wind && f ? f + 2 : f, 3, 10, `data-iv="fire" data-state="${f}"`);
    // in fog the fire is a soft round glow
    if (w.fog) s += `<div data-iv="fogglow" style="position:absolute;left:${L(0) - 48}px;top:${base - 80}px;width:96px;height:80px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,222,160,.95),rgba(255,186,110,.75) 45%,rgba(255,170,90,0))"></div>`;
    s += at(S.sc_log, 0, b.hill.log, 0, 'data-iv="log"');
  }
  if (b.far != null) { // a far hill with a small quiet glow
    s += `<div style="position:absolute;left:${L(b.far) - 36}px;top:${base - 30}px;width:72px;height:30px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:#34503c"></div>`;
    s += `<div data-iv="farfire" style="position:absolute;left:${L(b.far) - 8}px;top:${base - 40}px;width:16px;height:16px;border-radius:50%;background:radial-gradient(closest-side,#ffd88a,#ff9a40 40%,rgba(255,150,60,0))"></div>`;
    s += rect(-56, 56, 0, 1, "background:#9a845e");
  }
  if (b.river) {
    s += rect(b.river[1], b.river[1] + 40, -1, 1, "background:#b49a6a", 'data-iv="bank"') + rect(b.river[0] - 18, b.river[0], -1, 1, "background:#b49a6a");
    if (b.shoes) for (const u of [b.river[0] - 14, b.river[1] + 36]) s += at(S.shoes, 0, u, 1, 'data-iv="shoes"');
    if (b.coats) for (const [u, c] of [[b.river[1] + 22, IV_PAL.R], [b.river[1] + 30, IV_PAL.U]]) s += rect(u, u + 7, 1, 4, `background:${c};border:1px solid #33201f;border-radius:5px 5px 1px 1px`, 'data-iv="coats"');
  }
  box.el.innerHTML = s;
  const wr = box.el.querySelector('[data-iv="wreath"]');
  if (wr && w.storm && b.crook) { wr.style.transformOrigin = "50% 0"; run.fx(wr, [{ transform: "rotate(-9deg)" }, { transform: "rotate(9deg)" }], { duration: 900, direction: "alternate", iterations: Infinity, easing: "ease-in-out" }); }
}
function stage(run, card, plan, w, data) {
  const h = Math.max(40, Math.min(NEED[plan.scene] || 70, 94));
  return run.decorate({
    id: "iv-stage", zone: "centre-top", at: 0.5, slide: false, w: Math.max(160, Math.floor(card.width) - 4), h, inset: 2, sink: 2,
    data: { ...data, look: w }, pick: onCardEl(card.el),
    draw: (box) => { box.data.ox = box.w / 2; drawScene(run, box); },
    grow: fadeIn, leave: fadeOut,
  });
}

// ---------------------------------------------------------------- the figures
// X: { run, C, S, w (looksOf), d (stage), plan, cx (viewport x of u = 0), gy, card, narrow, people: [] }
const xOf = (X, u) => X.cx + u * 2;
const uOf = (X, x) => (x - X.cx) / 2;
const sheetFor = (X, a, d) => X.S[sheetKey(a.kind, a.look || X.w.look, X.w.wind && X.w.look !== "coat" ? (d > 0 ? 1 : -1) : 0)];
// The hand (near "n" or far "f") of figure a in pose name, as a point of its box.
function handPx(a, name, which) {
  const F = frameOf(a.kind, name), h = which === "f" ? F.f : F.n;
  return [(PCX + h[0] + 1) * 2 + 1, (PGR - h[1] + 1) * 2 + 1];
}
function setItem(a, it) {
  const at = it.at ? it.at(a) : handPx(a, a.pose, it.which);
  const x = Math.round(at[0] - (it.ax + (it.ring ? 1 : 0)) * 2 - 1), y = Math.round(at[1] - (it.ay + (it.ring ? 1 : 0)) * 2 - 1);
  it.el.style.left = `${x}px`;
  it.el.style.top = `${y}px`;
}
const itemsOf = (a) => Object.values(a.items).forEach((it) => setItem(a, it));
// Put a thing in a's hand: anchor [ax, ay] (art px of the thing that lies in the hand).
function hold(X, a, key, sp, [ax, ay], o = {}) {
  const el = wearFrame(a.el, sp, 0, 0, key, o.f || 0);
  const it = (a.items[key] = { el, sp, ax, ay, which: o.which || "n", at: o.at, ring: o.ring !== false });
  if (o.behind) a.el.fl.insertBefore(el, a.el.fl.firstChild);
  setItem(a, it);
  return it;
}
function unhold(a, key) { const it = a.items[key]; if (it) { it.el.remove(); delete a.items[key]; } }
const frameOfItem = (a, key, f) => { const it = a.items[key]; if (it) { setFrame(it.el, it.sp, f); it.f = f; } };

function pose(X, a, name, d = a.d) {
  if (a.goat) { X.C.pose(a, GIDX[name], d); a.pose = name; return; }
  const sp = sheetFor(X, a, d);
  if (sp.url !== a.strips[0].src) {
    X.C.swap(a, sp);
  }
  X.C.pose(a, IDX[name], d);
  a.pose = name;
  a.el.dataset.pose = name;
  itemsOf(a);
}
const fade = (X, a, from, to, ms = 500) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
const show = (X, a, ms = 600) => fade(X, a, 0, 1, ms);
const hide = (X, a, ms = 500) => fade(X, a, 1, 0, ms);
// written out for the self-test's conformance check
const GIRL = { name: "girl" };
function mk(X, kind, u, d = 1, o = {}) {
  const { C, S, w } = X;
  const look = o.look || w.look;
  const key = sheetKey(kind, look, w.wind && w.look !== "coat" ? (d > 0 ? 1 : -1) : 0);
  const a = C.actor(S[key], o.name || (kind === "girl" ? GIRL.name : kind), { speed: o.speed || X.speed, cycle: 560, dress: (el) => {
    const strip = w.snow && S[`${key}N`];
    if (strip) X.run.wear(el, strip, null, null, "snow");
  } });
  a.kind = kind;
  a.look = o.look;
  a.items = {};
  a.el.style.opacity = o.seen ? "1" : "0";
  a.d = d;
  C.place(a, xOf(X, u), X.gy - (o.h || 0) * 2, d);
  pose(X, a, o.pose || "stand", d);
  if (w.cold) breathe(X, a);
  return a;
}
function mkGoat(X, u, d = 1, o = {}) {
  const { C, S, w } = X;
  const sp = w.hot ? S.goatHot : S.goat;
  const a = C.actor(sp, "goat", { speed: o.speed || X.speed, cycle: 500, dress: (el) => { if (w.snow) X.run.wear(el, S.goatSnow, null, null, "snow"); } });
  a.goat = true;
  a.items = {};
  a.el.style.opacity = o.seen ? "1" : "0";
  C.place(a, xOf(X, u), X.gy - (o.h || 0) * 2, d);
  pose(X, a, o.pose || "stand", d);
  if (w.cold) breathe(X, a);
  return a;
}
// A puff of breath beside the mouth, now and then.
function breathe(X, a) {
  const { run, C, S } = X;
  const tick = () => {
    if (run.dead || C.halted || !a.el.isConnected) return;
    const at = shown(a.el) ? actorAt(a.el) : null;
    if (at) {
      let mx, my;
      if (a.goat) { const [hx, hy] = GHEAD[a.pose]; mx = (hx + 9) * 2; my = (hy - 2) * 2; }
      else { const F = frameOf(a.kind, a.pose || "stand"); mx = (F.head.x + 5) * 2; my = (F.head.y - 5) * 2; }
      const d = at.d;
      rise(run, run.stage, S.breath, at.x + d * mx, at.y - my + 4, { dx: d * 14, up: 8, ms: 1400 });
    }
    run.later(1500 + Math.random() * 500, tick);
  };
  run.later(500, tick);
}
// Walk to u. cyc: the walk's poses ("w", "wh", "wu", "wb", "wl", "wd"; a goat: its own).
async function walk(X, a, u, o = {}) {
  const x = xOf(X, u), y = o.h != null ? X.gy - o.h * 2 : a.y, dist = Math.hypot(x - a.x, y - a.y);
  const d = o.dir || Math.sign(x - a.x) || a.d;
  const cyc = o.cyc || "w";
  if (dist > 1) {
    if (a.goat) X.C.pose(a, { from: GIDX.w0, n: 4, ms: 500 }, d);
    else {
      pose(X, a, `${cyc}0`, d);
      X.C.pose(a, { from: IDX[`${cyc}0`], n: 4, ms: 560 }, d);
    }
    const ms = (dist / (o.speed || a.speed)) * 1000;
    if (!(await X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, x, y)], ms, "linear"))) throw STOP;
  }
  a.x = x;
  a.y = y;
  pose(X, a, o.end || "stand", o.face || d);
  return true;
}
// Move without steps (a hop, a climb down).
async function slide(X, a, u, h, ms = 450) {
  const x = xOf(X, u), y = X.gy - h * 2;
  if (!(await X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, x, y)], ms, "ease-in-out"))) throw STOP;
  a.x = x;
  a.y = y;
}
const wait = async (X, ms) => { if (!(await X.C.wait(ms))) throw STOP; };
// Fade a figure in standing at a card's end and walk it to u.
async function enter(X, a, u, o = {}) {
  show(X, a, 500);
  await wait(X, o.stand || 350);
  await walk(X, a, u, o);
}
const leaveTo = async (X, a, u, o = {}) => {
  await walk(X, a, u, o);
  await hide(X, a);
};
// The card's ends (u), far enough inside for a figure to stand on the card.
const leftEnd = (X) => uOf(X, X.card.l + 20);
const rightEnd = (X) => uOf(X, X.card.r - 20);
const rise2 = (X, sp, u, h, o) => rise(X.run, X.run.stage, sp, xOf(X, u), X.gy - h * 2, o);
// Notes over a singer for ms.
function notes(X, a, times, every = 900) {
  for (let i = 0; i < times; i++) X.run.later(i * every, () => {
    if (X.C.halted || !shown(a.el)) return;
    const at = actorAt(a.el);
    if (at) rise(X.run, X.run.stage, X.S.note, at.x + at.d * 16, at.y - 44, { dx: at.d * 10, up: 22, ms: 1700 });
  });
}
const data = (X, patch) => { if (!X.d || X.d.dead) return; Object.assign(X.d.data, patch); DECOR.redraw(X.d); };
// A thing goes from the decoration to a hand (the hand first, the decoration's
// after) or from a hand to the decoration (the decoration first).
async function take(X, a, key, sp, anchor, patch, o) {
  hold(X, a, key, sp, anchor, o);
  await wait(X, 260);
  data(X, patch);
}
async function put(X, a, key, patch) {
  data(X, patch);
  await wait(X, 120);
  unhold(a, key);
}
// the upright broom in a hand: the hand lies on the stick, the twigs on the ground
const onStick = (a, name) => Math.min(30, 37 - frameOf(a.kind, name).n[1]);
const wreathSp = (X, level, crook) => X.S[`wreath${level}${crook ? 1 : 0}${X.w.snow ? 1 : 0}`];
const WREATH_ANCHOR = [7, 2]; // the ring's top, where a hand or a nail holds it

// rain: drops from the wreath; storm: the garlic knocks (the wreath swings, drawScene)
function drips(X, u, h) {
  const tick = () => {
    if (X.run.dead || X.C.halted) return;
    const y = X.gy - h * 2 + 8;
    rise(X.run, X.run.stage, X.S.drop, xOf(X, u) + (Math.random() - 0.5) * 14, y + 16, { up: -18, dx: 0, ms: 800 });
    X.run.later(700, tick);
  };
  X.run.later(300, tick);
}

// ---------------------------------------------------------------- the house
// last year's wreath hangs on the eve and in the small hours of the day, never after
const lastYears = (plan) => plan.day === 6 || (plan.day === 7 && plan.cell === "small");
const houseData = (X, extra) => ({
  house: true, narrow: X.narrow, open: 0, bench: true, pot: X.plan.day === 6 && X.plan.scene !== "sow" && !["afternoon", "dusk", "night"].includes(X.plan.cell) ? -1 : potOf(X.plan.day),
  wreath: lastYears(X.plan) ? 3 : dryOf(X.plan.day, X.w.hot), crook: !lastYears(X.plan), broom: 11, ...extra,
});
const POT_U = (X) => (X.narrow ? -28 : -34);

async function nap(X) {
  const { w } = X;
  const goat = mkGoat(X, 0, -1, { pose: "lie" });
  const fromOld = lastYears(X.plan);
  if (w.rain) { goat.x = xOf(X, -10); X.C.place(goat, goat.x, goat.y, -1); }
  show(X, goat);
  await wait(X, 2000);
  const mouth = xOf(X, w.rain ? -10 : 0) - 20;
  const y0 = X.gy - (fromOld ? 27 : 27) * 2, y1 = X.gy - (fromOld ? 12 : 2);
  const sp = fromOld ? X.S.leaf : X.S.flower;
  // it falls from the wreath to the goat's nose (a leaf) or before its hooves (a flower)
  const thing = X.C.actor(sp, fromOld ? "leaf" : "flower");
  X.C.place(thing, xOf(X, -2), y0, 1);
  const land = fromOld ? [mouth + 4, X.gy - 10] : [mouth - 6, X.gy];
  if (!(await X.C.move(thing.el, [X.C.at(thing, xOf(X, -2), y0), X.C.at(thing, (xOf(X, -2) + land[0]) / 2 - 10, (y0 + y1) / 2), X.C.at(thing, land[0], land[1])], 2200, "ease-in"))) return;
  await wait(X, 900);
  pose(X, goat, "lieUp");
  if (fromOld) {
    const at = [xOf(X, w.rain ? -10 : 0) - 20, X.gy - 16];
    await X.C.move(thing.el, [X.C.at(thing, land[0], land[1]), X.C.at(thing, at[0], at[1])], 500);
    await wait(X, 900);
    await hide(X, thing, 500);
    for (let i = 0; i < 3; i++) { pose(X, goat, "lie"); await wait(X, 250); pose(X, goat, "lieUp"); await wait(X, 250); }
  } else {
    pose(X, goat, "lieLook");
    await wait(X, 4200);
  }
  pose(X, goat, "lie");
  await wait(X, 2000);
  await hide(X, goat);
}

async function hang(X) {
  const { w, narrow } = X;
  const lv = dryOf(7, w.hot), gl = WREATH_ANCHOR;
  data(X, houseData(X, { wreath: 3, crook: false, broom: -12, stool: 0, bench: !narrow }));
  const girl = mk(X, "girl", 0, 1, { h: 5, pose: "stretch" });
  const gran = mk(X, "gran", narrow ? -20 : -21, 1, { pose: "onArm" });
  hold(X, gran, "wreath", wreathSp(X, lv, false), WREATH_ANCHOR);
  const goatU = w.rain ? -43 : -53; // in rain it presses close to the wall
  const goat = narrow ? null : mkGoat(X, goatU, 1);
  show(X, girl); show(X, gran);
  if (goat) show(X, goat);
  if (w.rain) drips(X, 0, 31);
  await wait(X, 2600);
  const father = mk(X, "father", rightEnd(X), -1);
  await enter(X, father, 13, { face: -1 });
  await wait(X, 400);
  // he reaches over the girl and takes the dry wreath down
  pose(X, father, "reach", -1);
  await wait(X, 500);
  const old = w.snow ? X.S.wreath301 : X.S.wreath300;
  // held by its near edge, so that it stays before him and off his head
  hold(X, father, "old", old, [2, 13]);
  await wait(X, 260);
  data(X, { wreath: null });
  await wait(X, 500);
  // he steps back with it held high, then brings it down on to his other arm
  await walk(X, father, 26, { cyc: "wr", dir: -1, end: "reach" });
  pose(X, father, "lowOld", -1);
  await wait(X, 400);
  pose(X, father, "pass", -1);
  await wait(X, 500);
  unhold(father, "old");
  hold(X, father, "oldArm", old, [7, 3], { which: "f" });
  await wait(X, 300);
  pose(X, father, "offerB", -1);
  // holds out his hand for the new one; the girl shakes her head
  pose(X, girl, "stand", 1);
  await wait(X, 700);
  for (let i = 0; i < 4; i++) { pose(X, girl, i % 2 ? "shakeR" : "shakeL", 1); await wait(X, 330); }
  pose(X, girl, "stand", 1);
  await wait(X, 300);
  pose(X, father, "holdOld", -1);
  // she climbs down and takes the wreath from the grandmother's arm
  await slide(X, girl, -5, 5, 250);
  await slide(X, girl, -7, 0, 450);
  await walk(X, gran, narrow ? -22 : -23, { cyc: "wa", dir: 1, end: "onArm" });
  pose(X, girl, "fwdUp", -1);
  await wait(X, 700);
  hold(X, girl, "wreath", wreathSp(X, lv, false), WREATH_ANCHOR);
  await wait(X, 500);
  unhold(gran, "wreath");
  pose(X, gran, "stand", 1);
  await wait(X, 300);
  // the broom: she takes it level, hooks the wreath on the stick's bare end
  await walk(X, girl, -7, { cyc: "wx", dir: 1, face: -1, end: "holdUp" });
  const broomAt = (a) => handPx(a, a.pose, "n");
  hold(X, girl, "broom", X.S.broom, [17, onStick(girl, "holdUp")], { f: BF.up, at: broomAt });
  await wait(X, 260);
  data(X, { broom: null });
  await wait(X, 300);
  frameOfItem(girl, "broom", BF.level);
  girl.items.broom.ax = 12; girl.items.broom.ay = 16;
  pose(X, girl, "barrier", 1);
  // the wreath moves from her hand to the stick's end
  const end = () => { const h = handPx(girl, girl.pose, "n"); return [h[0] + 24, h[1]]; };
  girl.items.wreath.at = (a) => handPx(a, a.pose, "n");
  girl.items.wreath.ax = 1;
  itemsOf(girl);
  await wait(X, 500);
  girl.items.wreath.ax = 7;
  girl.items.wreath.at = end;
  itemsOf(girl);
  await wait(X, 800);
  // and up: the stick upright before the stool, the wreath at its top
  pose(X, girl, "liftHi", 1);
  frameOfItem(girl, "broom", BF.up);
  girl.items.broom.ax = 17; girl.items.broom.ay = onStick(girl, "liftHi");
  // the ring lies before the stick and hangs on its tip
  girl.el.fl.appendChild(girl.items.wreath.el);
  girl.items.wreath.ay = 3;
  const topOf = (dx) => () => { const h = handPx(girl, "liftHi", "n"); return [h[0] + dx, h[1] - 42]; };
  girl.items.wreath.at = topOf(0);
  itemsOf(girl);
  await walk(X, girl, -6, { cyc: "wv", dir: 1, end: "liftHi" });
  const sway = async (f, dx) => { frameOfItem(girl, "broom", f); girl.items.wreath.at = topOf(dx); itemsOf(girl); await wait(X, 450); };
  await sway(BF.left, -5);
  await sway(BF.right, 5);
  await sway(BF.left, -5);
  // the father's free arm goes up to help; the grandmother stops him
  pose(X, father, "upHold", -1);
  await sway(BF.right, 5);
  await walk(X, gran, -25, { dir: 1, end: "stand" });
  pose(X, gran, "palm", 1);
  await sway(BF.left, -5);
  await sway(BF.right, 3);
  await wait(X, 900);
  pose(X, father, "holdOld", -1);
  await wait(X, 500);
  pose(X, gran, "stand", 1);
  await sway(BF.up, 0);
  // over the nail
  await slide(X, girl, -5, 0, 500);
  girl.items.wreath.at = topOf(2);
  itemsOf(girl);
  await wait(X, 400);
  data(X, { wreath: lv, crook: true });
  await wait(X, 300);
  unhold(girl, "wreath");
  await wait(X, 500);
  // the stick comes down empty
  pose(X, girl, "holdUp", 1);
  girl.items.broom.ay = onStick(girl, "holdUp");
  itemsOf(girl);
  await wait(X, 600);
  // all step back and lean over to its angle, the goat last
  await Promise.all([walk(X, girl, -10, { cyc: "wq", face: -1, end: "holdUp" }), walk(X, gran, -31, { face: 1 }), walk(X, father, 27, { cyc: "wo", dir: -1, end: "holdOld" })]);
  if (goat) walk(X, goat, goatU - 7, { face: 1 }).catch(() => {});
  await wait(X, 500);
  pose(X, gran, "leanF", 1);
  pose(X, father, "leanB", -1);
  await wait(X, 500);
  pose(X, girl, "leanHold", -1);
  girl.items.broom.at = (a) => handPx(a, "leanHold", "n");
  itemsOf(girl);
  await wait(X, 1200);
  if (goat) pose(X, goat, "lean", 1);
  await wait(X, 2600);
  // the broom stands on the ground, and she nods: so it stays
  pose(X, girl, "holdUp", -1);
  girl.items.broom.at = broomAt;
  itemsOf(girl);
  await wait(X, 600);
  for (let i = 0; i < 3; i++) { pose(X, girl, "nodHold", -1); await wait(X, 380); pose(X, girl, "holdUp", -1); await wait(X, 300); }
  pose(X, gran, "stand", 1);
  pose(X, father, "holdOld", -1);
  if (goat) pose(X, goat, "stand", 1);
  await wait(X, 1600);
  await Promise.all([hide(X, girl), hide(X, gran), hide(X, father), goat ? hide(X, goat) : true]);
}

async function guard(X) {
  const { w, narrow } = X;
  const lv = dryOf(X.plan.day, w.hot);
  data(X, houseData(X, { wreath: lv, crook: true, broom: null, stool: 12, bench: !narrow }));
  const girl = mk(X, "girl", 11, -1, { pose: "sit", h: 0 });
  // the broom lies across her knees, under both hands
  const across = { f: BF.level, at: () => [(PCX + 5) * 2 + 1, (PGR - 4) * 2 + 1] };
  hold(X, girl, "broom", X.S.broom, [17, 16], across);
  // her two hands lie on the stick, left and right of her body
  const onLap = (x) => () => [(PCX + x) * 2 + 1, (PGR - 4) * 2 + 1];
  const grip = (key, at) => hold(X, girl, key, X.S.grip, [0, 0], { at });
  grip("gripN", onLap(5)); grip("gripF", onLap(-5));
  const goat = mkGoat(X, w.rain ? -28 : leftEnd(X), 1);
  show(X, girl);
  await wait(X, 800);
  show(X, goat);
  if (w.rain) drips(X, 0, 31);
  await walk(X, goat, -14, { dir: 1, end: "stand" });
  // up against the door post, the nose a hand's width under the wreath
  pose(X, goat, "rear", 1);
  await wait(X, 2200);
  girl.items.broom.at = (a) => handPx(a, a.pose, "n");
  girl.items.gripN.at = (a) => handPx(a, a.pose, "n");
  girl.items.gripF.at = (a) => handPx(a, a.pose, "f");
  await walk(X, girl, 2, { cyc: "wc", dir: -1, end: "barrier" });
  girl.items.broom.at = (a) => handPx(a, a.pose, "n");
  itemsOf(girl);
  await wait(X, 2200);
  await walk(X, girl, 11, { cyc: "wc", dir: 1, face: -1, end: "sit" });
  girl.items.broom.at = across.at;
  girl.items.gripN.at = onLap(5); girl.items.gripF.at = onLap(-5);
  itemsOf(girl);
  await wait(X, 900);
  // a bunch of mint out of her pocket
  pose(X, girl, "sit", -1);
  await wait(X, 400);
  unhold(girl, "gripN");
  hold(X, girl, "mint", X.S.mint, [5, 2]);
  await wait(X, 600);
  pose(X, girl, "sitFwd", -1);
  await wait(X, 1400);
  pose(X, goat, "stand", 1);
  await wait(X, 300);
  await walk(X, goat, -10, { face: 1, end: "reach" });
  await walk(X, goat, -11, { face: 1, end: "reach" });
  await wait(X, 900);
  pose(X, goat, "eat", 1);
  await wait(X, 300);
  pose(X, goat, "reach", 1);
  await wait(X, 400);
  unhold(girl, "mint");
  for (let i = 0; i < 4; i++) { pose(X, goat, "eat", 1); await wait(X, 260); pose(X, goat, "reach", 1); await wait(X, 260); }
  // both look up at the wreath, side by side
  pose(X, girl, "sitLook", -1);
  pose(X, goat, "look", 1);
  await wait(X, 3500);
  await Promise.all([hide(X, girl), hide(X, goat)]);
}

async function under(X) {
  const { w, narrow } = X;
  const lv = dryOf(X.plan.day, w.hot);
  data(X, houseData(X, { wreath: lv, crook: true, bench: !narrow, broom: 11 }));
  if (w.rain) drips(X, 0, 31);
  // the door: it opens, one ducks low under the wreath and goes in
  const goIn = async (a, drop, ms) => {
    data(X, { open: 1 });
    await wait(X, 250);
    pose(X, a, drop > 1 ? "duck" : "nod", 1);
    await wait(X, ms);
    await walk(X, a, -1, { cyc: "wd", dir: 1, speed: 24, end: "duck" });
    await hide(X, a, 450);
    data(X, { open: 0 });
  };
  let gran = null;
  if (!narrow) {
    gran = mk(X, "gran", 30, -1, { pose: "sit", h: 0 });
    show(X, gran);
    await wait(X, 900);
    const father = mk(X, "father", leftEnd(X), 1);
    await enter(X, father, -9, { face: 1 });
    await goIn(father, 2, 600);
    const sister = mk(X, "sister", leftEnd(X), 1);
    await enter(X, sister, -9, { face: 1 });
    await goIn(sister, 2, 600);
    const girl = mk(X, "girl", leftEnd(X), 1);
    await enter(X, girl, -8, { face: 1 });
    await goIn(girl, 2, 900);
    const goat = mkGoat(X, leftEnd(X), 1);
    await enter(X, goat, -11, { face: 1 });
    await wait(X, 900);
    pose(X, gran, "sitFwd", -1);
    await wait(X, 1300);
    pose(X, goat, "bow", 1);
    await wait(X, 1400);
    pose(X, goat, "lie", 1);
    await wait(X, 2200);
    await Promise.all([hide(X, goat), hide(X, gran)]);
  } else {
    const father = mk(X, "father", leftEnd(X), 1);
    await enter(X, father, -9, { face: 1 });
    await goIn(father, 2, 600);
    const girl = mk(X, "girl", leftEnd(X), 1);
    await enter(X, girl, -8, { face: 1 });
    await goIn(girl, 2, 700);
    const goat = mkGoat(X, leftEnd(X), 1);
    await enter(X, goat, -20, { face: 1 });
    // the girl looks out of the door again, and it is she who looks at the goat
    data(X, { open: 1 });
    const out = mk(X, "girl", 2, -1, { pose: "glance", name: "girl-out" });
    await show(X, out);
    await wait(X, 1600);
    pose(X, goat, "bow", 1);
    await wait(X, 1300);
    pose(X, goat, "lie", 1);
    await wait(X, 1000);
    await hide(X, out);
    data(X, { open: 0 });
    await wait(X, 800);
    await hide(X, goat);
  }
}

async function sow(X) {
  const { w, narrow } = X, pu = POT_U(X);
  data(X, houseData(X, { wreath: 3, crook: false, pot: 0 }));
  const sister = mk(X, "sister", rightEnd(X) > 40 ? 12 : 10, -1);
  const girl = mk(X, "girl", leftEnd(X), 1);
  await Promise.all([enter(X, sister, pu + 9, { face: -1 }), enter(X, girl, pu - 11, { face: 1 })]);
  await wait(X, 400);
  // grains out of her pocket, one by one into the pot
  pose(X, sister, "pocket", -1);
  await wait(X, 500);
  for (let i = 0; i < 5; i++) {
    pose(X, sister, "over0", -1);
    hold(X, sister, "grain", X.S.grain, [0, 0], { ring: false });
    await wait(X, 420);
    unhold(sister, "grain");
    const hand = onActor(sister, handPx(sister, "over0", "n"));
    const g = X.C.toss(X.S.grain, 0, { x: hand.x, y: hand.y + 4 }, { x: xOf(X, pu), y: X.gy - 34 }, 2, 340, { wait: 0 });
    g.then(() => {}, () => {});
    pose(X, sister, "over1", -1);
    pose(X, girl, "nod", 1);
    await wait(X, 420);
    pose(X, girl, "stand", 1);
  }
  pose(X, sister, "stand", -1);
  await wait(X, 400);
  if (!narrow) {
    const father = mk(X, "father", rightEnd(X), -1);
    show(X, father);
    await wait(X, 400);
    const come = walk(X, father, 18, { face: -1 });
    come.catch(() => {});
    await wait(X, 300);
    // at once she turns her back to the pot and looks up at the sky
    pose(X, sister, "look", 1);
    await come;
    await wait(X, 300);
    pose(X, girl, "pointUp", 1);
    await wait(X, 2200);
    data(X, { open: 1 });
    await wait(X, 300);
    await walk(X, father, 0, { cyc: "w", dir: -1 });
    await hide(X, father);
    data(X, { open: 0 });
    await wait(X, 1200);
  } else {
    pose(X, girl, "mouth", 1);
    await wait(X, 900);
    pose(X, sister, "look", 1);
    await wait(X, 2600);
  }
  pose(X, girl, "stand", 1);
  await wait(X, 800);
  await Promise.all([walk(X, sister, rightEnd(X), { dir: 1 }).then(() => hide(X, sister)), walk(X, girl, leftEnd(X), { dir: -1 }).then(() => hide(X, girl))]);
}

async function sprout(X) {
  const { w, narrow } = X, pu = POT_U(X);
  data(X, houseData(X, { crook: true, pot: potOf(X.plan.day), broom: 11 }));
  if (w.rain) drips(X, 0, 31);
  const sister = mk(X, "sister", leftEnd(X), 1);
  const girl = mk(X, "girl", leftEnd(X), 1);
  await enter(X, sister, pu + 11, { face: -1 });
  await enter(X, girl, pu - 11, { face: 1 });
  pose(X, sister, "peer", -1);
  await wait(X, 900);
  await walk(X, sister, pu + 14, { dir: 1, face: -1, end: "measure" });
  await wait(X, 900);
  pose(X, girl, "tipReach", 1);
  await wait(X, 2600);
  pose(X, girl, "stand", 1);
  if (!narrow) {
    const father = mk(X, "father", rightEnd(X), -1);
    show(X, father);
    await wait(X, 300);
    const come = walk(X, father, 8, { face: -1 });
    come.catch(() => {});
    await walk(X, sister, pu + 9, { face: 1, dir: -1, end: "cross" });
    pose(X, sister, "crossUp", 1);
    await come;
    await wait(X, 800);
    pose(X, father, "look", -1);
    await wait(X, 1600);
    data(X, { open: 1 });
    await wait(X, 300);
    await walk(X, father, 0, { dir: -1 });
    await hide(X, father);
    data(X, { open: 0 });
  } else {
    pose(X, girl, "mouth", 1);
    await wait(X, 700);
    await walk(X, sister, pu + 9, { face: 1, dir: -1, end: "cross" });
    pose(X, sister, "crossUp", 1);
    await wait(X, 2400);
  }
  pose(X, girl, "stand", 1);
  await wait(X, 1600);
  await Promise.all([hide(X, sister), hide(X, girl)]);
}

// ---------------------------------------------------------------- the vineyard's edge
async function vineyard(X) {
  const { w, narrow } = X, day = X.plan.day;
  const hoeLv = day === 8 ? 0 : day === 9 ? 1 : 0;
  data(X, { vine: true, narrow, hoe: day === 8 ? 1 : day === 9 ? 2 : null, stool: -20, hoeHat: false });
  void hoeLv;
  const gran = mk(X, "gran", -15, 1, { pose: "sit" });
  show(X, gran);
  await wait(X, 600);
  const father = mk(X, "father", Math.min(rightEnd(X), 60), -1);
  const cyc = day === 6 ? "wu" : day === 9 ? "wh" : "w";
  if (day === 6) { pose(X, father, "shoulder", -1); hold(X, father, "hoe", X.S.hoe, [6, 9], { f: 0 }); }
  const hatHand = day === 9 || (w.hot && day !== 9 && false);
  if (hatHand) { pose(X, father, "hold", -1); hold(X, father, "hat", X.S.hat, [1, 3]); }
  await enter(X, father, 12, { face: -1, cyc, end: day === 6 ? "shoulder" : day === 9 ? "hold" : "stand" });
  await wait(X, 500);
  // one foot up to go in; the grandmother's arm goes up, a finger on its end
  pose(X, father, "footUp", -1);
  await wait(X, 900);
  pose(X, gran, "sitArm", 1);
  await wait(X, 2600);
  pose(X, father, day === 6 ? "shoulder" : day === 9 ? "hold" : "stand", -1);
  await wait(X, 600);
  pose(X, gran, "sit", 1);
  if (day === 6) {
    await walk(X, father, 10, { cyc: "wu", dir: -1, end: "shoulder" });
    pose(X, father, "fwd", -1);
    unhold(father, "hoe");
    hold(X, father, "hoe", X.S.hoe, [8, 20], { f: 1 });
    await wait(X, 500);
    await put(X, father, "hoe", { hoe: 0 });
  } else if (day === 9) {
    pose(X, father, "reach", -1);
    await wait(X, 700);
    await put(X, father, "hat", { hoeHat: true });
  } else {
    pose(X, father, "knees", -1);
    await wait(X, 2200);
  }
  pose(X, father, "stand", -1);
  await wait(X, 500);
  // he sits on the crate, his back to the vines
  await walk(X, father, 18, { dir: 1, face: 1 });
  pose(X, father, "sit", 1);
  await wait(X, 2200);
  pose(X, father, "sitBack", 1);
  await wait(X, 300);
  pose(X, father, "sitLook", -1);
  await wait(X, 900);
  pose(X, gran, "sitArm", 1);
  await wait(X, 1600);
  pose(X, father, "sit", 1);
  await wait(X, 600);
  pose(X, gran, "sit", 1);
  await wait(X, 2200);
  await Promise.all([hide(X, gran), hide(X, father)]);
}

// ---------------------------------------------------------------- the meadow
async function pick(X) {
  const { w, narrow } = X;
  const sunU = Math.min(rightEnd(X) - 8, 42);
  data(X, { meadow: true, narrow, sunU, rim: 0 });
  const sister = mk(X, "sister", leftEnd(X), 1);
  const gran = narrow ? null : mk(X, "gran", leftEnd(X), 1);
  const girl = mk(X, "girl", rightEnd(X), -1);
  pose(X, girl, "hold", -1);
  hold(X, girl, "basket", X.S.basket, [5, 0], { f: 1 });
    await Promise.all([
    enter(X, sister, narrow ? -18 : -6, { face: 1 }),
    gran ? (async () => { await wait(X, 900); await enter(X, gran, -28, { face: 1 }); })() : true,
    enter(X, girl, narrow ? 4 : 13, { face: -1, cyc: "wh", end: "hold" }),
  ]);
  // picking, singing; the girl holds up the basket for both
  notes(X, sister, 5);
  const pickers = [sister, gran].filter(Boolean);
  const stem = (a, i) => hold(X, a, "stem", X.S.stem, [2, 4], { f: a.kind === "gran" ? 2 : i % 2 });
  for (let i = 0; i < 3; i++) {
    pickers.forEach((a) => pose(X, a, "down", 1));
    await wait(X, 600);
    pickers.forEach((a) => stem(a, i));
    await wait(X, 450);
    pickers.forEach((a) => pose(X, a, "fwd", 1));
    await wait(X, 650);
    pickers.forEach((a) => unhold(a, "stem"));
    frameOfItem(girl, "basket", 0);
  }
  pickers.forEach((a) => pose(X, a, "stand", 1));
  await wait(X, 400);
  // the girl puts the basket down, and throws up both arms at each stop of the sun
  const rim = (n) => { if (w.sun) data(X, { rim: n }); };
  pose(X, girl, "down", 1);
  await wait(X, 300);
  await put(X, girl, "basket", { basket: { u: uOf(X, girl.x) + 7, f: 0 } });
  pose(X, girl, "stand", 1);
  await wait(X, 300);
  for (let i = 0; i < 3; i++) {
    rim(i + 1);
    await wait(X, 500);
    if (i === 0) pickers.forEach((a) => pose(X, a, "eyes", 1));
    pose(X, girl, w.sun ? "cheer" : "low", 1);
    await wait(X, w.sun ? 1300 : 1500);
    pose(X, girl, "stand", 1);
    await wait(X, 500);
  }
  pickers.forEach((a) => pose(X, a, w.sun ? "eyes" : "stand", 1));
  await wait(X, 600);
  pickers.forEach((a) => pose(X, a, "stand", 1));
  // the goat has its head in the basket
  const bu = X.d.data.basket ? X.d.data.basket.u : 0;
  const g = mkGoat(X, Math.min(rightEnd(X), bu + 30), -1);
  await enter(X, g, bu + 13, { face: -1, speed: 60 });
  pose(X, g, "basket", -1);
  await wait(X, 1600);
  await walk(X, girl, bu - 7, { face: 1, end: "down" });
  hold(X, girl, "basket", X.S.basket, [5, 0], { f: 0 });
  await wait(X, 260);
  data(X, { basket: null });
  hold(X, g, "stalk", X.S.stalk, [0, 2], { at: () => [(GCX + GHEAD.basket[0] + 7) * 2, (GGR - GHEAD.basket[1] + 5) * 2] });
  pose(X, girl, "holdB", 1);
  await walk(X, girl, bu - 15, { cyc: "wb", face: 1, end: "holdB" });
  pose(X, g, "stand", -1);
  g.items.stalk.at = () => [(GCX + GHEAD.stand[0] + 7) * 2, (GGR - GHEAD.stand[1] + 5) * 2];
  itemsOf(g);
  await wait(X, 2800);
  await Promise.all([hide(X, g), hide(X, girl), hide(X, sister), gran ? hide(X, gran) : true]);
}

async function plait(X) {
  const { narrow } = X;
  data(X, { meadow: true, narrow, rim: null, basket: { u: narrow ? 18 : 24, f: 0 } });
  if (narrow) data(X, { basket: null });
  const gran = mk(X, "gran", narrow ? 10 : 6, -1, { pose: "floor" });
  const sister = narrow ? null : mk(X, "sister", 30, -1, { pose: "kneel" });
  const girl = mk(X, "girl", narrow ? -16 : -18, 1);
  // held by its near edge, out before her face
  const ringAt = { f: 0, at: (a) => { const h = handPx(a, a.pose, "n"); return [h[0] + 2, h[1]]; } };
  hold(X, gran, "ring", X.S.ring, [2, 7], ringAt);
  show(X, gran);
  if (sister) show(X, sister);
  show(X, girl);
  await wait(X, 900);
  if (sister) notes(X, sister, 7);
  for (let i = 0; i < 3; i++) {
    const giver = sister || gran;
    if (sister) {
      pose(X, sister, "kneel", -1);
      await wait(X, 400);
      hold(X, sister, "stem", X.S.stem, [2, 4], { f: i % 2 });
      pose(X, sister, "kneelGive", -1);
      pose(X, gran, "floorHold", -1);
      await wait(X, 700);
      unhold(giver, "stem");
    } else {
      pose(X, gran, "floorHold", -1);
      pose(X, gran, "floor", -1);
      await wait(X, 300);
      hold(X, gran, "stem", X.S.stem, [2, 4], { f: i % 2, which: "f" });
      await wait(X, 600);
      unhold(gran, "stem");
    }
    await wait(X, 300);
  }
  if (sister) pose(X, sister, "kneel", -1);
  pose(X, gran, "floorHold", -1);
  // the red thread out of her pocket, wound round the ring, and round, and round
  await walk(X, girl, narrow ? -11 : -13, { face: 1 });
  pose(X, girl, "pocket", 1);
  await wait(X, 500);
  hold(X, girl, "thread", X.S.thread, [1, 1]);
  await wait(X, 600);
  const line1 = () => { pose(X, girl, "fwd", 1); };
  const line2 = () => { pose(X, girl, "over0", 1); };
  const thread = (on) => data(X, { line: on });
  for (let i = 0; i < 3; i++) {
    line1(); await wait(X, 350);
    line2(); await wait(X, 350);
    frameOfItem(gran, "ring", Math.min(2, i));
    pose(X, girl, "throw0", 1); await wait(X, 350);
  }
  frameOfItem(gran, "ring", 2);
  pose(X, girl, "fwd", 1);
  await wait(X, 600);
  // the whole ring comes up with her hand: her thumb is tied in
  pose(X, gran, "floorArm", -1);
  gran.items.ring.at = (a) => { const h = handPx(a, a.pose, "n"); return [h[0] + 3, h[1] + 9]; };
  gran.items.ring.ay = 1;
  hold(X, gran, "strand", X.S.strand, [0, 0], { ring: false });
  itemsOf(gran);
  pose(X, girl, "reach", 1);
  await wait(X, 2200);
  pose(X, girl, "fwd", 1);
  await wait(X, 300);
  unhold(gran, "strand");
  pose(X, gran, "floorHold", -1);
  gran.items.ring.ay = 7; gran.items.ring.at = ringAt.at;
  itemsOf(gran);
  pose(X, girl, "over0", 1); await wait(X, 400);
  pose(X, girl, "throw0", 1); await wait(X, 400);
  pose(X, girl, "stand", 1);
  unhold(girl, "thread");
  await wait(X, 500);
  // a clove of garlic out of her apron, tucked in, and the wreath held up
  pose(X, gran, "floor", -1);
  gran.items.ring.at = (a) => { const h = handPx(a, "floorHold", "n"); return [h[0] - 4, h[1] + 2]; };
  itemsOf(gran);
  await wait(X, 300);
  hold(X, gran, "clove", X.S.clove, [2, 2]);
  await wait(X, 800);
  pose(X, gran, "floorHold", -1);
  gran.items.ring.at = ringAt.at;
  itemsOf(gran);
  await wait(X, 600);
  frameOfItem(gran, "ring", 3);
  unhold(gran, "clove");
  await wait(X, 500);
  await walk(X, girl, narrow ? -15 : -17, { face: 1 });
  pose(X, gran, "sitUp", -1);
  await wait(X, 3200);
  await Promise.all([hide(X, gran), hide(X, girl), sister ? hide(X, sister) : true]);
}

// ---------------------------------------------------------------- the river
// The water is a figure of its own, put in after the people, so that it lies
// over their feet and shins; a light ripple where it meets each one.
function water(X, R, top) {
  const add = (key, u, y) => { const a = X.C.actor(X.S[key], "water"); a.el.style.opacity = "0"; X.C.place(a, xOf(X, u), y, 1); show(X, a); return a; };
  return { all: [add(`water${R[1] - R[0]}`, (R[0] + R[1]) / 2, X.gy - top * 2 + 12)], ripple(u) { this.all.push(add("ripple", u, X.gy - top * 2 - 2)); } };
}
async function bathe(X) {
  const { w, narrow } = X;
  const dry = w.storm || w.snow || w.freezing;
  const R = dry ? [-42, 34] : narrow ? [-36, 20] : [-30, 20];
  data(X, { river: R, narrow, shoes: !dry, coats: w.rain && !w.storm && !w.snow && !w.freezing });
  const wetBank = w.rain && !w.storm;
  if (wetBank) X.w = { ...w, look: w.hot ? "hat" : "base" };
  const done = [];
  let river = null;
  if (dry) {
    // nobody goes in: they squat side by side on the far bank, each with water before them
    const down = w.storm ? "knees" : "dipHand";
    // a strip of bank under the three, clear of the water; put in before them
    const ledge = X.C.actor(X.S.ledge, "ledge");
    ledge.el.style.opacity = "0";
    X.C.place(ledge, xOf(X, (R[0] + R[1]) / 2), X.gy - 12, 1);
    const father = mk(X, "father", -30, 1, { pose: down, h: 7 });
    const girl = mk(X, "girl", narrow ? 6 : -4, -1, { pose: down, h: 7 });
    const sister = narrow ? null : mk(X, "sister", 22, -1, { pose: down, h: 7 });
    const goat = mkGoat(X, narrow ? 48 : 54, -1);
    done.push(father, girl, goat, ...(sister ? [sister] : []));
    done.forEach((a) => show(X, a));
    river = water(X, R, 3);
    river.all.push(ledge);
    show(X, ledge);
    // the dipping arm goes on down over the strip of bank into the water
    const dip = (a, on) => { if (on) hold(X, a, "reach", X.S.reach, [0, 0], { ring: false }); else unhold(a, "reach"); };
    if (!w.storm) [father, girl, sister].forEach((a) => a && dip(a, true));
    await wait(X, 2500);
    if (w.storm) for (let i = 0; i < 3; i++) { pose(X, girl, "dipHand", -1); dip(girl, true); await wait(X, 900); dip(girl, false); pose(X, girl, "knees", -1); await wait(X, 700); }
    await wait(X, 7000);
  } else {
    const bare = X.w.look === "base" ? "bare" : undefined;
    const father = mk(X, "father", -17, 1, { pose: "wadeHug", look: bare, h: -4 });
    const sister = narrow ? null : mk(X, "sister", -37, 1, { pose: "skirt" });
    const girl = mk(X, "girl", narrow ? 30 : 32, -1, { look: bare });
    const goat = mkGoat(X, narrow ? 46 : 52, -1);
    done.push(father, girl, goat, ...(sister ? [sister] : []));
    show(X, father); show(X, goat);
    if (sister) show(X, sister);
    show(X, girl);
    river = water(X, R, 2);
    river.ripple(-17);
    await wait(X, 1800);
    await walk(X, girl, 24, { dir: -1, end: "stand" });
    await walk(X, girl, 0, { cyc: "ww", h: -2, dir: -1, end: "wade", speed: 30 });
    river.ripple(0);
    await wait(X, 500);
    const splashes = async (from, to, dir) => {
      for (let i = 0; i < 2; i++) {
        const h = onActor(from, handPx(from, from.pose, "n"));
        const t = X.C.toss(X.S.splash, 0, { x: h.x, y: h.y }, { x: xOf(X, to) + dir * i * 8, y: X.gy - 24 }, 22, 750, {});
        t.then(() => {}, () => {});
        await wait(X, 250);
      }
    };
    for (let i = 0; i < 3; i++) {
      pose(X, girl, "wadeDown", -1); await wait(X, 450);
      pose(X, girl, "wadeThrow", -1);
      await splashes(girl, -12, -1);
      pose(X, father, "wade", 1);
      await wait(X, 500);
      pose(X, father, "wadeDown", 1); await wait(X, 450);
      pose(X, father, "wadeThrow", 1);
      await splashes(father, -3, 1);
      await wait(X, 300);
      pose(X, girl, "wade", -1);
      pose(X, father, "wadeLook", 1);
      await wait(X, 500);
    }
    pose(X, father, "wade", 1);
    // the goat puts one hoof in, takes it out and shakes it
    await walk(X, goat, R[1] + 6, { dir: -1, face: -1 });
    pose(X, goat, "dip", -1);
    await wait(X, 1100);
    for (let i = 0; i < 3; i++) { pose(X, goat, "shake", -1); await wait(X, 300); pose(X, goat, "stand", -1); await wait(X, 260); }
    pose(X, goat, "shake", -1);
    await wait(X, 600);
    await walk(X, goat, R[1] + 16, { dir: 1, face: -1 });
    await wait(X, 2000);
  }
  await Promise.all([...done, ...river.all].map((a) => hide(X, a)));
}

// ---------------------------------------------------------------- the hill and the path
async function hillfire(X) {
  const { w, narrow } = X;
  const half = narrow ? 44 : 70;
  const logU = narrow ? 38 : -60;
  data(X, { hill: { w: half, log: logU }, narrow });
  const H = (u) => Math.max(0, Math.round(10 * Math.sqrt(Math.max(0, 1 - (u / half) ** 2))));
  const dancers = [];
  // partners stand so far apart that their hands meet
  const pairs = narrow ? [["sister", -38, 1], ["young", -24, -1]] : [["sister", -41, 1], ["young", -27, -1], ["father", 27, 1], ["woman", 41, -1]];
  for (const [i, [kind, u, d]] of pairs.entries()) {
    const level = H((u + pairs[i ^ 1][1]) / 2);
    const a = mk(X, kind, u, d, { h: level, pose: "dance" });
    a.u = u;
    a.level = level;
    a.face = d;
    dancers.push(a);
    show(X, a);
  }
  const gran = narrow ? null : mk(X, "gran", -54, 1, { pose: "sit" });
  const girl = mk(X, "girl", narrow ? 38 : -66, narrow ? -1 : 1, { pose: "sit" });
  show(X, girl);
  if (gran) show(X, gran);
  if (w.rain) steam(X, 0, 22);
  await wait(X, 1200);
  const still = w.storm;
  if (!still) for (const a of dancers) notes(X, a, 3, 1800);
  const inward = (a) => (a.u < 0 ? 1 : -1);
  const step = async (n) => {
    await Promise.all(dancers.map(async (a) => {
      const u = a.u + inward(a) * 3 * n;
      await walk(X, a, u, { cyc: "wj", h: a.level, dir: a.face, face: a.face, end: "dance", speed: 16 });
    }));
  };
  const clap = async (n) => { for (let i = 0; i < n; i++) { pose(X, girl, "sitClap0", girl.d); if (gran) pose(X, gran, i % 2 ? "sit" : "sitRock", gran.d); await wait(X, 420); pose(X, girl, "sitClap1", girl.d); await wait(X, 420); } };
  if (still) { await clap(4); }
  else {
    const beat = clap(12);
    beat.catch(() => {});
    for (let k = 0; k < 2; k++) { await step(1); await step(1); await step(0); await wait(X, 300); }
    await beat;
    // they let go, each turns once on the spot, and they take hands again
    for (const [name, way] of [["stand", 1], ["turnBack", 1], ["stand", -1], ["turnBack", -1], ["stand", 1], ["dance", 1]]) {
      dancers.forEach((a) => pose(X, a, name, a.face * way));
      await wait(X, 340);
    }
  }
  pose(X, girl, "sit", girl.d);
  if (gran) pose(X, gran, "sit", gran.d);
  await wait(X, 900);
  pose(X, girl, "sitDroop", girl.d);
  await wait(X, 1600);
  pose(X, girl, "sitWide", girl.d);
  await wait(X, 1800);
  pose(X, girl, "sitDroop", girl.d);
  if (!narrow) { await slide(X, girl, -63, 0, 600); }
  await wait(X, 3200);
  await Promise.all([...dancers, girl, gran].filter(Boolean).map((a) => hide(X, a)));
}
function steam(X, u, h) {
  const tick = () => {
    if (X.run.dead || X.C.halted) return;
    rise2(X, X.S.steam, u + Math.random() * 8 - 4, h, { up: 30, ms: 1900, dx: 8 });
    X.run.later(800, tick);
  };
  X.run.later(300, tick);
}
async function carry(X) {
  const { w, narrow } = X;
  data(X, { far: narrow ? -38 : -46, narrow });
  const start = Math.min(rightEnd(X), 52);
  const father = mk(X, "father", start, -1, { pose: "carry" });
  const girl = mk(X, "girl", start + 7, -1, { pose: "ride", h: 13 });
  const sister = narrow ? null : mk(X, "sister", start + 18, -1, { pose: "hold" });
  if (sister) hold(X, sister, "shoes", X.S.shoes, [3, 0]);
  girl.el.parentNode.appendChild(girl.el);
  show(X, father); show(X, girl);
  if (sister) show(X, sister);
  await wait(X, 500);
  const go = async (u) => Promise.all([
    walk(X, father, u, { cyc: "wl", dir: -1, end: "carry" }),
    (async () => { const y = X.gy - 26; if (!(await X.C.move(girl.el, [X.C.at(girl, girl.x, y), X.C.at(girl, xOf(X, u + 7), y)], (Math.abs(xOf(X, u + 7) - girl.x) / father.speed) * 1000))) throw STOP; girl.x = xOf(X, u + 7); girl.y = y; })(),
    sister ? walk(X, sister, u + 18, { cyc: "wh", dir: -1, end: "hold" }) : true,
  ]);
  father.speed = 14; if (sister) sister.speed = 14;
  await go(start - 20);
  pose(X, girl, "rideUp", -1);
  await wait(X, 2000);
  pose(X, girl, "ride", -1);
  await wait(X, 700);
  await go(Math.max(leftEnd(X), start - 60));
  await wait(X, 900);
  await Promise.all([hide(X, father), hide(X, girl), sister ? hide(X, sister) : true]);
}

const SCENES = { nap, hang, guard, under, sow, sprout, vineyard, pick, plait, bathe, hillfire, carry };

// ---------------------------------------------------------------- no card: a walk along the bottom
const BOTTOM = {
  small: () => ["goat"], dawn: (d) => (d === 7 ? ["sister", "girlBasket", "goatStalk"] : ["goat"]),
  morning: (d) => (d === 7 ? ["girlBroom", "goat"] : ["sisterPot", "girlTip"]),
  afternoon: (d) => (d === 7 ? ["fatherShoes", "girlShoes"] : ["sisterPot", "girlTip"]),
  dusk: (d) => (d === 6 ? ["fatherCarry", "girlRide"] : ["girl", "goat"]),
  night: (d) => (d === 6 ? ["fatherCarry", "girlRide"] : ["goat"]),
};
async function bottom(X) {
  const { plan, w } = X, list = BOTTOM[plan.cell](plan.day), lv = dryOf(plan.day, w.hot);
  const dir = 1, speed = 38, gap = 50, dist = innerWidth + 140 + list.length * gap;
  X.gy = innerHeight - 4; X.cx = 0;
  const actors = [];
  list.forEach((k, i) => {
    const x = -30 - i * gap;
    let a;
    if (k.startsWith("goat")) {
      a = mkGoat(X, x / 2, 1, { seen: true });
      if (k === "goatStalk") hold(X, a, "stalk", X.S.stalk, [0, 2], { at: () => [(GCX + GHEAD.stand[0] + 7) * 2, (GGR - GHEAD.stand[1] + 5) * 2] });
    } else {
      const kind = k.startsWith("sister") ? "sister" : k.startsWith("father") ? "father" : "girl";
      const cyc = k === "girlRide" ? null : k === "girlBasket" || k === "sisterPot" ? "wh" : k === "girlBroom" ? "wx" : k === "girlTip" ? "wt" : k === "fatherCarry" ? "wl" : "w";
      a = mk(X, kind, x / 2, 1, { seen: true, look: k.endsWith("Shoes") && w.look === "base" ? "bare" : undefined, pose: k === "girlRide" ? "ride" : cyc ? `${cyc}0` : "w0", h: k === "girlRide" ? 13 : 0 });
      a.cyc = cyc;
      if (k === "girlBasket") hold(X, a, "basket", X.S.basket, [5, 0], { f: 0 });
      if (k === "sisterPot") hold(X, a, "pot", X.S.pot, [0, 6], { f: potOf(plan.day) });
      if (k === "girlBroom") {
        // over her shoulder, the wreath on the end behind
        hold(X, a, "wreath", wreathSp(X, lv, false), WREATH_ANCHOR, { at: (m) => { const h = handPx(m, m.pose, "n"); return [h[0] - 30, h[1] - 30]; }, behind: true });
        hold(X, a, "broom", X.S.broom, [19, 24], { f: BF.slant, behind: true });
      }
      if (k === "fatherShoes") hold(X, a, "shoes", X.S.shoes, [3, 0]);
      if (k === "girlShoes") hold(X, a, "shoes", X.S.shoes, [3, 0]);
      if (k === "girlRide") a.riding = true;
    }
    actors.push(a);
  });
  // the girl rides on her father's shoulder
  const rider = actors.find((a) => a.riding);
  if (rider) { rider.x = actors[0].x - 14; rider.y = X.gy - 26; X.C.place(rider, rider.x, rider.y, 1); rider.el.parentNode.appendChild(rider.el); }
  await Promise.all(actors.map((a) => {
    if (a.riding) return X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, a.x + dist, a.y)], (dist / speed) * 1000);
    if (a.goat) X.C.pose(a, { from: GIDX.w0, n: 4, ms: 500 }, 1);
    else if (a.cyc) X.C.pose(a, { from: IDX[`${a.cyc}0`], n: 4, ms: 560 }, 1);
    else X.C.pose(a, { from: IDX.w0, n: 4, ms: 560 }, 1);
    return X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, a.x + dist, a.y)], (dist / speed) * 1000);
  }));
}

// ---------------------------------------------------------------- the show
async function ivanjdan(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "ivDate", { card: null });
  const plan = planOf(ctx, D.st), w = looksOf(ctx);
  const S = sprites();
  const card = pickStage(run, D, plan.scene);
  diaryMark(D, `n_${plan.cell}`, true);
  if (!card) {
    return castPass(run, { legs: null, speed: 38 }, async (C) => {
      await bottom({ run, ctx, C, S, w, plan, narrow: true, speed: 38, people: [], cx: 0, gy: 0, card: { l: 0, r: innerWidth } });
      return true;
    });
  }
  const narrow = card.width < 296;
  const d = stage(run, card, plan, w, HOUSE.includes(plan.scene) ? {} : { narrow });
  return castPass(run, { legs: [cardLeg(card, 1, 14)], speed: 40 }, async (C) => {
    if (!(await C.wait(500))) return false;
    const box = firstBox(d);
    if (!box) return false;
    const X = { run, ctx, C, S, w, plan, d, narrow, card, cx: box.x + box.w / 2, gy: card.top - (card.cap ? 2 : 0), speed: Math.max(34, card.width / 11) };
    if (HOUSE.includes(plan.scene)) data(X, houseData(X, {}));
    await SCENES[plan.scene](X);
    return true;
  }).then((ok) => { DECOR.retire(d).catch(() => {}); return ok; });
}

defineSeason({
  id: "ivanjdan-rs",
  name: "Ivanjdan",
  since: "0.3.4",
  version: 3,
  aka: ["Ивањдан"],
  cultures: ["serbia"],
  date: DATE.fixed(7, 7),
  region: "nationwide",
  parts: { lead: { days: 1 }, day: {}, after: { days: 2 } },
  play: ivanjdan,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning", rising: true },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the house front", id: "iv-stage", min: 1 },
  },
  internals: { ART, IV_PAL, SCENES, looksOf, IDX, POSES, KINDS, TABLE, PEOPLE, WREATHS, NEED, planOf, sceneOf, dryOf, potOf, frameOf, personFrame, goatFrame, sprites },
});
