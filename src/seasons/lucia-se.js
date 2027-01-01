// lucia-se: Lucia, 13 December (a room waits in the dark, the door opens and Lucia leads her attendants, a star boy and a very small child with a lantern in, they sing, turn and go; later saffron buns and a raisin; a lantern on the sill)
//
// The Swedish procession of light. Lucia is a role played by a person, never
// the saint; nothing comic happens to her. Every flame is a still picture.
// The room and the two who live in it, who leaves first, the raisins, the
// lantern in the window, the red cap and the weather are the show's own. No
// umbrellas, no church. On a card of 200 to 360 px the line and the house are
// smaller; with no card for it three walk in file along the bottom.

// ---- the people: FW art px wide, facing right, the body's middle at column 16
const LU_PAL = {
  ...PAL, q: "#f5e59a", Q: "#aebbd0", K: "#231b1b", D: "#a9714a", G: "#c3c9d1", L: "#2f6a3a", O: "#ff9a2e",
  M: "#9a8566", j: "#4f8a58", J: "#386a41", C: "#7a5238", c2: "#000", z: "#5c3d29", t: "#5b6272", T: "#3f4452",
  i: "#5b7fb4", I: "#41608e", h: "#ffcf3a", H: "#e09a1e", W: "#ece5d3", m: "#b59a66", F: "#e8c56a",
};
delete LU_PAL.c2;
const FW = 32;
// h: rows from the top of the head to the soles; pad: rows above the head
const WHO = {
  lucia: { name: "lucia", h: 26, head: 8, pad: 7, skin: "s", hair: "a", long: true, wear: "gown", ribbon: true, crown: true },
  girl: { name: "attendant-girl", h: 24, head: 8, pad: 4, skin: "D", hair: "K", curls: true, wear: "gown", tinsel: true },
  boy: { name: "attendant-boy", h: 24, head: 8, pad: 4, skin: "s", hair: "F", wear: "gown", tinsel: true },
  star: { name: "star-boy", h: 23, head: 8, pad: 17, skin: "s", hair: "b", wear: "gown", cone: true },
  small: { name: "child", h: 15, head: 7, pad: 7, skin: "s", hair: "F", wear: "child" },
  grown: { name: "grown-up", h: 27, head: 8, pad: 3, skin: "s", hair: "z", wear: "jumper" },
  old: { name: "old-man", h: 27, head: 8, pad: 3, skin: "s", hair: "n", wear: "cardigan", tache: true },
};
// A pose: hands [back, front] as [column, rows below the shoulder, elbow?];
// thing: "candle" | "star" | "lantern"; mouth; eyes ("down", "shut"); hx, hy:
// the head moved; sit; step 0..3 of a walk; dip: the cone bent forward.
const REST = [[9, 9], [21, 9]];
const FOLDED = [[15, 4, [10, 6]], [17, 4, [21, 6]]];
const CANDLE = [[21, 3, [13, 6]], [22, 6, [19, 8]]];
const STAR = [[9, 9], [23, 4, [21, 6]]];
const LOW = [[10, 5], [22, 0, [21, 3]]], HIGH = [[10, 5], [25, -5, [22, 1]]];
const POSES = (() => {
  const P = {};
  const add = (set, name, o) => ((P[set] = P[set] || {})[name] = o);
  const walks = (set, base, o) => [0, 1, 2, 3].forEach((s) => add(set, `${base}${s}`, { ...o, step: s }));
  const singer = (set, o) => { walks(set, "walk", o); add(set, "stand", o); add(set, "sing", { ...o, mouth: "open" }); };
  singer("lucia", { hands: FOLDED });
  singer("girl", { hands: CANDLE, thing: "candle" });
  singer("boy", { hands: CANDLE, thing: "candle" });
  singer("star", { hands: STAR, thing: "star" });
  walks("star", "dip", { hands: STAR, thing: "star", dip: true, hx: 2, hy: 3, eyes: "down" });
  walks("small", "walk", { hands: LOW, thing: "lantern", eyes: "down", hx: 1 });
  walks("small", "high", { hands: HIGH, thing: "lantern" });
  add("small", "stand", { hands: LOW, thing: "lantern", eyes: "down", hx: 1 });
  add("small", "sing", { hands: LOW, thing: "lantern", eyes: "down", hx: 1, mouth: "open" });
  add("small", "up", { hands: HIGH, thing: "lantern" });
  add("small", "set", { hands: [[10, 6], [22, 6]], hy: 3, hx: 2, eyes: "down" });
  add("small", "empty", { hands: [[10, 5], [20, 5]] });
  add("small", "take", { hands: [[10, 5], [24, -3, [21, 2]]] });
  add("small", "hold", { hands: [[18, 3, [12, 5]], [21, 3, [21, 5]]], eyes: "down" });
  add("small", "eat", { hands: [[10, 5], [17, -1, [22, 3]]], mouth: "open" });
  add("small", "turn", { hands: [[18, 1, [12, 4]], [23, 4, [22, 3]]], eyes: "down" });
  add("small", "stare", { hands: [[20, 0, [13, 4]], [23, 0, [23, 3]]], eyes: "wide", hx: 3, hy: 1 });
  add("small", "palm", { hands: [[18, 3, [12, 5]], [25, -2, [21, 2]]] });
  for (const set of ["grown", "old"]) {
    walks(set, "walk", { hands: REST });
    walks(set, "carry", { hands: [[9, 9], [23, 5, [20, 7]]] });
    add(set, "stand", { hands: REST });
    add(set, "joined", { hands: [[15, 1, [10, 5]], [17, 1, [21, 5]]] });
    add(set, "look", { hands: FOLDED, eyes: "down", hx: 1, hy: 1 });
    add(set, "reach", { hands: [[9, 9], [26, 3, [21, 5]]] });
    add(set, "low", { hands: [[9, 9], [26, 9, [22, 7]]], hx: 3, hy: 1 });
    // stooped to a child, over the table's edge; "give": what the other hand
    // holds is kept at the chest
    // a bun hangs under this hand, which stays in sight above the tray
    add(set, "show", { hands: [[9, 9], [26, -2, [22, 4]]] });
    add(set, "lay", { hands: [[9, 9], [26, 2, [22, 6]]], hx: 2, hy: 1 });
    add(set, "down", { hands: [[9, 9], [26, 6, [22, 7]]], hx: 3, hy: 1 });
    add(set, "give", { hands: [[20, 4, [12, 7]], [26, 6, [22, 7]]], hx: 3, hy: 1 });
    add(set, "hold", { hands: [[9, 9], [21, 4, [19, 7]]] });
    add(set, "tray", { hands: [[24, 6, [14, 8]], [28, 6, [22, 8]]], eyes: "down" });
    add(set, "bite", { hands: [[9, 9], [18, -1, [23, 5]]], mouth: "open" });
    add(set, "chew", { hands: [[9, 9], [21, 4, [19, 7]]] });
    add(set, "pick", { hands: [[20, 4, [12, 7]], [23, 3, [22, 6]]], eyes: "down" });
  }
  add("old", "sleep", { sit: true, hands: [[19, 8, [12, 7]], [21, 8, [21, 6]]], hx: 3, hy: 3, eyes: "shut" });
  add("old", "wake", { sit: true, hands: [[19, 8, [12, 7]], [21, 8, [21, 6]]], hx: -1, hy: -1, eyes: "wide" });
  return P;
})();
const NAMES = Object.fromEntries(Object.entries(POSES).map(([id, set]) => [id, Object.keys(set)]));
// The rows a pose's figure stands on: top of the head, shoulders.
const rowsOf = (id, p) => { const w = WHO[id], H = w.h + w.pad, top = w.pad + (p.sit ? 6 : 0); return { H, top, sh: top + w.head }; };
const LANTERN_ROWS = [".k.k.", ".kkk.", "kkkkk", "kyOyk", "kyyyk", "kkkkk"];
// v: "" indoors, "cold" thick socks, "hot" bare feet; "w" added: a white
// woollen shawl (outdoors); "cw" both.
const VARIANTS = ["", "cold", "hot", "w", "coldw"];
function person(id, v, p) {
  const w = WHO[id], { H, top, sh } = rowsOf(id, p), g = grid(FW, H), [P, row, col] = pen(g);
  const cold = v.startsWith("cold"), hot = v === "hot", shawl = v.endsWith("w");
  const base = H - 1, hx = p.hx || 0, hy = p.hy || 0, step = p.step == null ? -1 : p.step;
  const gown = w.wear === "gown", child = w.wear === "child", skin = w.skin, hair = w.hair;
  const htop = top + hy, chin = htop + w.head - 1;
  const at = (x) => x + hx;
  // long hair behind the shoulders
  if (w.long) for (let y = htop + 2; y <= sh + 6; y++) row(at(11), at(20), y, hair);
  // legs and feet
  const hem = gown ? base - 3 : child ? sh + 4 : sh + 10;
  const feet = step === 0 ? [11, 18] : step === 2 ? [14, 16] : step >= 0 ? [13, 17] : [12, 17];
  if (p.sit) {
    const seat = sh + 10;
    col(10, sh + 2, base, "a"); row(10, 17, seat + 1, "a"); col(17, seat + 2, base, "a"); // the chair
    row(13, 23, seat - 1, "t"); row(13, 23, seat, "T");
    for (const x of [20, 23]) { col(x, seat, base - 1, "t"); row(x, x + 2, base, "K"); }
  } else feet.forEach((x, i) => {
    const lift = (step === 1 && i === 0) || (step === 3 && i === 1) ? 1 : 0, y = base - lift;
    if (gown) {
      for (let j = hem + 1; j < y; j++) row(x - (cold ? 1 : 0), x + 1, j, cold ? "t" : skin);
      if (cold) row(x - 1, x + 1, hem + 1, "G");
      row(x - (cold ? 1 : 0), x + 2, y, hot ? skin : cold ? "t" : "a");
    } else {
      for (let j = hem + 1; j < y; j++) { row(x - (child ? 0 : 1), x + 1, j, child ? "I" : "t"); }
      row(x - (child ? 0 : 1), x + 2, y, "K");
    }
  });
  // arms: from the shoulder, by the elbow where one is given, to the hand
  const sleeve = gown ? "n" : child ? "i" : w.wear === "jumper" ? "j" : "C", edge = gown ? "Q" : child ? "I" : w.wear === "jumper" ? "J" : "z";
  const hands = p.hands || REST;
  const limb = (i) => {
    const [x, dy, elbow] = hands[i], from = [i ? 19 : 12, sh + 1], to = [x, sh + dy];
    const pts = elbow ? [from, [elbow[0], sh + elbow[1]], to] : [from, to];
    for (let k = 1; k < pts.length; k++) {
      const [ax, ay] = pts[k - 1], [bx, by] = pts[k], n = Math.max(Math.abs(bx - ax), Math.abs(by - ay), 1);
      for (let j = 0; j <= n; j++) {
        const px_ = Math.round(ax + ((bx - ax) * j) / n), py = Math.round(ay + ((by - ay) * j) / n), c = hot && gown && k === pts.length - 1 && j > n * 0.6 ? skin : sleeve;
        row(px_, px_ + 1, py, c); row(px_, px_ + 1, py + 1, c === skin ? skin : edge);
      }
    }
  };
  const hand = (i) => { const [x, dy] = hands[i], y = sh + dy; row(x, x + 1, y, skin); row(x, x + 1, y + 1, skin); };
  limb(0);
  // the body
  const bot = gown ? hem : child ? sh + 4 : p.sit ? sh + 9 : sh + 10;
  for (let y = sh; y <= bot; y++) {
    const k = y === sh ? 0 : y < sh + 9 || !gown ? 1 : y < hem - 4 ? 2 : 3;
    const x0 = child ? 12 : 12 - k, x1 = child ? 19 : 19 + k;
    row(x0, x1, y, sleeve);
    if (y > sh + 1) { P(x0, y, edge); if (gown && y > sh + 9) { P(14, y, "Q"); P(18, y, "Q"); } }
  }
  if (w.wear === "cardigan") { col(16, sh, bot, "W"); col(17, sh, bot, "W"); for (let y = sh + 2; y < bot; y += 3) P(15, y, "q"); }
  if (w.wear === "jumper") { row(14, 17, sh, "J"); row(12, 19, bot, "J"); }
  if (w.ribbon) { row(11, 20, sh + 8, "r"); row(11, 20, sh + 9, "d"); col(17, sh + 10, sh + 14, "r"); col(19, sh + 10, sh + 13, "r"); P(18, sh + 9, "r"); }
  if (shawl) {
    for (let y = sh; y <= sh + 6; y++) { const k = Math.min(3, y - sh), cut = y > sh + 3 ? y - sh - 3 : 0; row(12 - k + cut, 19 + k - cut, y, "W"); P(12 - k + cut, y, "M"); P(19 + k - cut, y, "M"); }
    for (const x of [13, 15, 17, 19]) P(x, sh + 7, "M");
  }
  if (p.sit) limb(1);
  // the head
  for (let y = htop + 1; y <= chin; y++) row(at(y === chin ? 13 : 12), at(y === chin ? 18 : 19), y, skin);
  row(at(13), at(18), htop, hair); row(at(12), at(19), htop + 1, hair); row(at(12), at(19), htop + 2, hair);
  col(at(11), htop + 1, htop + 4, hair); col(at(12), htop + 3, htop + 4, hair);
  if (w.long) col(at(11), htop + 2, sh + 5, hair);
  if (w.curls) for (const [x, y] of [[12, -1], [14, -1], [16, -1], [18, -1], [10, 1], [10, 3], [10, 5], [11, 6], [20, 1], [20, 3], [11, 2], [11, 4]]) { row(at(x), at(x + 1), htop + y, hair); P(at(x), htop + y + 1, hair); }
  // under a moustache a lowered or shut eye would be lost: it stays on its row
  const ey = htop + (child ? 3 : 4), ex = [15, 18], low = w.tache ? ey : ey + 1;
  for (const x of ex) {
    if (p.eyes === "shut") row(at(x - 1), at(x), low, "a");
    else if (p.eyes === "down") P(at(x), low, "K");
    else if (p.eyes === "wide") { P(at(x), ey, "K"); P(at(x), ey + 1, "K"); }
    else P(at(x), ey, "K");
  }
  const my = chin - 1;
  if (p.mouth === "open") { row(at(16), at(17), my - 1, "K"); row(at(16), at(17), my, "K"); row(at(16), at(17), my + 1, "d"); }
  else row(at(16), at(17), my, "d");
  if (w.tache) { row(at(15), at(18), my - 1, "G"); row(at(12), at(13), my + 1, "G"); }
  if (w.tinsel) for (let x = 11; x <= 20; x++) { P(at(x), htop + 2, x % 2 ? "G" : "n"); if (x % 3 === 0) P(at(x), htop + 1, "G"); }
  if (child) { // a red pointed cap, its tip falling behind
    row(at(12), at(19), htop + 1, "r"); row(at(12), at(19), htop, "r"); row(at(13), at(18), htop - 1, "r"); row(at(13), at(17), htop - 2, "r");
    row(at(12), at(16), htop - 3, "r"); row(at(11), at(14), htop - 4, "r"); row(at(10), at(12), htop - 5, "r"); row(at(9), at(10), htop - 4, "r");
    row(at(12), at(19), htop + 1, "d"); row(at(8), at(9), htop - 3, "n"); row(at(8), at(9), htop - 2, "n");
  }
  if (w.crown) { // a green wreath, five upright white candles, a small light on each
    for (let x = 11; x <= 20; x++) { P(at(x), htop, x % 2 ? "L" : "e"); P(at(x), htop + 1, x % 2 ? "e" : "L"); }
    for (const x of [11, 13, 16, 18, 20]) { col(at(x), htop - 1, htop, "n"); P(at(x), htop - 2, "y"); P(at(x), htop - 3, "O"); }
  }
  if (w.cone) { // a tall paper cone, pale yellow; bent forward under a door frame
    for (let j = 0; j < 16; j++) {
      const y = htop + 1 - j, half = (4.4 * (16 - j)) / 16, lean = p.dip ? j * 0.55 : 0, mid = 15.5 + hx + lean;
      row(Math.round(mid - half + 0.5), Math.round(mid + half - 0.5), y, j === 0 || j === 1 ? "h" : "q");
    }
  }
  if (!p.sit) limb(1);
  // what the hands hold
  if (p.thing === "candle") {
    for (let y = sh - 1; y <= sh + 8; y++) { P(22, y, "n"); P(23, y, "W"); }
    P(22, sh - 2, "O"); P(23, sh - 2, "O"); P(22, sh - 3, "y"); P(23, sh - 3, "O"); P(22, sh - 4, "y");
  }
  if (p.thing === "star") {
    const [x, dy] = hands[1], y = sh + dy, cx = x + 2;
    col(x + 1, y - 4, y + 3, "a");
    ["....q....", "...qqq...", "qqqqhqqqq", ".qqhhhqq.", "..qqhqq..", "..qqqqq..", ".qq...qq.", ".q.....q."].forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") P(cx - 5 + i, y - 12 + j, c); }));
  }
  if (p.thing === "lantern") {
    const [x, dy] = hands[1], y = sh + dy;
    LANTERN_ROWS.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") P(x - 1 + i, y + 2 + j, c); }));
  }
  hand(0);
  hand(1);
  return out(g);
}
const SHEETS = Object.fromEntries(Object.keys(WHO).flatMap((id) => VARIANTS.map((v) => [`${id}_${v}`, NAMES[id].map((n) => person(id, v, POSES[id][n]))])));

// ---- things
// A bun, two hands wide: a yellow S with a raisin in each curl, the dough
// between its turns a darker gold. Frames: 0 both raisins, 1 the lower one
// eaten, 2 none, 3 turned round, 4 bitten (from the top, so that it
// still lies on what it lay on), 5 bitten and its raisin taken.
const BUN = [".hhh", "hKHH", "HhhH", "HHKh", "hhh."];
const bunRows = (top, bot) => BUN.map((r, y) => r.replace(/K/g, (y < 2 ? top : bot) ? "K" : "h"));
const side = (rows) => rows.map((r) => [...r].reverse().join("")); // turned round
const bitten = (rows) => rows.map((r, y) => (y < 2 ? ".".repeat(r.length) : r));
const BUNS = [
  bunRows(true, true), bunRows(true, false), bunRows(false, false), side(bunRows(true, false)),
  bitten(bunRows(true, true)), bitten(bunRows(false, false)),
];
// The tray: six places in one row, every bun lying on it. With n buns the
// left places are the empty ones (they are taken from the left).
const slotX = (i) => -26 + 10 * i; // a place's middle from the tray's middle, screen px
const trayRows = (n) => {
  let r = blank(30, 5);
  for (let i = 6 - n; i < 6; i++) r = stamp(r, BUN, i * 5, 0);
  return [...r, "G".repeat(30)];
};
// The pot and three cups, and the plate of thin brown biscuits.
const CROCKERY = [["...kk.............", "..uuuu............", ".uuuuuu.u.........", "uuvuuuuu..........", "uuuuuuu...........", ".uuuuu..nnn.nnn.nnn", ".uuuuu..nun.nun.nun"].map((r) => (r + "...........").slice(0, 19))];
const PLATE = [["..bbbbb..", ".bllllbb.", "bbbbbbbbb", "nnnnnnnnn", ".GGGGGGG."]];
const tableRows = (w) => {
  const g = grid(w, 9), [P, row] = pen(g);
  row(0, w - 1, 0, "n"); row(0, w - 1, 1, "n");
  for (let y = 2; y <= 4; y++) row(1, w - 2, y, "W");
  row(1, w - 2, 3, "r");
  for (let x = 3; x < w - 2; x += 5) P(x, 5, "W");
  for (let y = 5; y <= 8; y++) { row(3, 4, y, "a"); row(w - 5, w - 4, y, "a"); }
  return out(g);
};
const NOTE = [["...qq.", "...q.q", "...q..", ".qqq..", "qqqq..", ".qq..."]];
const CAP_ROWS = [["..........", "...rrrr...", "..rrrrrr..", ".rrrrrrrnn", "ddddddd.nn"]];
const RAISIN = [["..", "K."]];
const LAMP = [["....a....", "....a....", "....a....", "....a....", "..eeeee..", ".eeeeeee.", "eeeeeeeee", "...GGG..."], ["....a....", "....a....", "....a....", "....a....", "..eeeee..", ".eeeeeee.", "eeeeeeeee", "...yyy..."]];
const BRANCH = [["..........a...", "a....a...a....", ".a....a.a...a.", "..aa...aa..a..", "....aaaaaaa...", "........aaaaaa", ".......a...aaa"]];
const FROST = [["nnnnnnnn", "nnGnnGn.", "nGnG....", "nnG.....", "nn.G....", "nG......", "n.......", "n......."]];
const PUFF = [[".GGG..", "GnnnG.", ".GnnnG", "..GGG."]];
const art = (frames, o) => ({ frames, pal: LU_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).map(([n, f]) => [n, art(f)])),
  bun: art(BUNS, { ring: false }), ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((n) => [`tray${n}`, art([trayRows(n)], { ring: false })])),
  crockery: art(CROCKERY), plate: art(PLATE), table: art([tableRows(44)]), tableSmall: art([tableRows(32)]),
  lantern: art([LANTERN_ROWS]), cap: art(CAP_ROWS), raisin: art(RAISIN, { pal: { ...LU_PAL, K: "#5a1a30" } }), note: art(NOTE), lamp: art(LAMP),
  puff: art(PUFF, { ring: false }), branch: art(BRANCH, { ring: false }), frost: art(FROST, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure)
const partOf = (ctx) => (smallHours(ctx) ? "small" : ctx.phase);
// The scenes of the part of the day, in their order (the first opens).
function sceneOf(ctx) {
  return ({ small: ["wait", "procession"], dawn: ["procession"], morning: ["procession"], afternoon: ["fika"], dusk: ["fika"], night: ["fika", "lights"] })[partOf(ctx)] || ["procession"];
}
// "A then B": A in the first sequence of that part of the day, B after it.
function turnOf(ctx, seen = {}) {
  const list = sceneOf(ctx);
  return seen[partOf(ctx)] && list.length > 1 ? list[1] : list[0];
}
// On a small card wait and lights are not played.
const onSmall = (scene) => ({ wait: "procession", lights: "fika" })[scene] || scene;
// The buns on the tray when a fika begins.
const fikaBuns = (ctx, seen = {}) => (ctx.phase === "night" || seen[`fika-${ctx.phase}`] ? 2 : 4);
function planOf(ctx) {
  const f = ctx.family, hot = ctx.temperature != null && ctx.temperature >= 25, freezing = ctx.band === "freezing";
  const storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow", fog = f === "fog";
  const windy = windOf(ctx) === 2;
  const pane = rain ? "rain" : snow ? "snow" : fog ? "fog" : "clear";
  const indoor = freezing ? "cold" : hot ? "hot" : "";
  const cold = freezing || ctx.band === "cold";
  const outdoor = rain || snow || windy || cold ? (freezing ? "coldw" : "w") : indoor;
  return { pane, storm, branch: storm || windy, frost: freezing, open: hot, fog, indoor, outdoor, breath: freezing };
}

// ---- the room
const ROOM_H = 92, FLOOR = 90, ROOM_MAX = 340, ROOM_FULL = 360, ROOM_MIN = 200;
const DOOR = { x: 4, w: 44, h: 80 };
const layoutOf = (W) => {
  const full = W >= ROOM_FULL - 6, tw = full ? 88 : 64, tx = W - tw - 4;
  return { full, W, tw, tx, win: { x: 112, y: 12, w: 60, h: 44 } };
};
const SKY = { small: "#131b38", dawn: "#2b3864", morning: "#4a5c8e", afternoon: "#8fa3c8", dusk: "#4b4f7c", night: "#141d3a" };
const DIM = { wait: 0.66, procession: 0.4, fika: 0, lights: 0.6 };
const box2 = (x, y, w, h, bg, extra = "", attrs = "") => `<div ${attrs} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${w}px;height:${h}px;background:${bg};${extra}"></div>`;
function paneHtml(d, V) {
  const S = sprites(), P = d.P, sky = SKY[d.part] || SKY.morning;
  let h = box2(0, 0, V.w, V.h, P.pane === "fog" ? "#c6ced8" : P.pane === "rain" ? (d.part === "afternoon" ? "#77849c" : "#2e3b5c") : P.pane === "snow" ? (d.part === "afternoon" ? "#98a5bd" : "#3a486e") : sky);
  if (P.pane === "clear" && (d.part === "small" || d.part === "night" || d.part === "dawn")) for (const [x, y] of [[10, 8], [46, 14], [28, 5]]) h += box2(x, y, 2, 2, "#fff6c0");
  h += box2(0, V.h - 9, V.w, 9, P.pane === "snow" ? "#e8eef8" : "#26304a");
  if (P.branch) h += imgHtml(S.branch, V.w - S.branch.w + 2, 8, { cls: "lu-branch", style: "transform-origin:100% 80%" });
  if (P.pane === "rain") for (let i = 0; i < 13; i++) h += box2((i * 23) % (V.w - 4) + 2, (i * 17) % (V.h - 12), 2, 8, "#bfe0ff", "", `class="lu-drop" data-i="${i}"`);
  if (P.pane === "snow") for (let i = 0; i < 18; i++) h += box2((i * 29) % (V.w - 5) + 2, (i * 13) % V.h, 4, 4, "#fff", "border-radius:1px", `class="lu-flake" data-i="${i}"`);
  if (P.frost) h += [[0, 0, ""], [V.w - 16, 0, "scaleX(-1)"], [0, V.h - 16, "scaleY(-1)"], [V.w - 16, V.h - 16, "scale(-1,-1)"]].map(([x, y, t]) => imgHtml(S.frost, x, y, { style: `transform:${t || "none"}` })).join("");
  return h;
}
// d.dim: how dark the room is (0 lit, 0.6 and more asleep)
const wallTint = (d, rgb) => {
  const k = 1 - d.dim * 0.8;
  return `rgba(${rgb.split(",").map((c) => Math.round(c * k)).join(",")},${d.dim >= 0.6 ? 0.58 : 0.45})`;
};
function roomHtml(d, L) {
  const S = sprites(), P = d.P, V = L.win, W = L.W, H = ROOM_H;
  // a tint, not a wall: the cards behind stay readable (darker while the room sleeps)
  let h = box2(0, 0, W, H - 24, wallTint(d, "138,95,82")) + box2(0, H - 24, W, 24, wallTint(d, "106,70,54"));
  // the door: its frame, then shut, half open, open (the dark behind)
  const dx = DOOR.x, dy = H - DOOR.h - 2;
  h += box2(dx, dy, DOOR.w, DOOR.h + 2, "#e6dcc4");
  const leaf = (x, w) => box2(x, dy + 4, w, DOOR.h - 4, "#4d6f7c", "border:2px solid #32505c;box-sizing:border-box")
    + (w > 20 ? box2(x + 6, dy + 12, w - 12, 26, "#5b8290") + box2(x + 6, dy + 44, w - 12, 28, "#5b8290") : "") + box2(x + w - 8, dy + 42, 4, 4, "#f0c04a");
  const dark = box2(dx + 4, dy + 4, DOOR.w - 8, DOOR.h - 4, "#120f1c");
  h += [leaf(dx + 4, DOOR.w - 8), dark + leaf(dx + 4, 16), dark + box2(dx + 4, dy + 4, 4, DOOR.h - 4, "#32505c")]
    .map((s, i) => `<div data-door="${i}" style="display:${(d.door || 0) === i ? "block" : "none"}">${s}</div>`).join("");
  // the window: the pane in a white frame of two, or standing open
  if (L.full) {
    h += box2(V.x - 4, V.y - 4, V.w + 8, V.h + 8, "#e6dcc4")
      + `<div class="lu-pane" style="position:absolute;left:${V.x}px;top:${V.y}px;width:${V.w}px;height:${V.h}px;overflow:hidden">${paneHtml(d, V)}</div>`;
    if (!P.open) h += box2(V.x + V.w / 2 - 2, V.y, 4, V.h, "#e6dcc4");
  }
  const tableMid = L.tx + L.tw / 2;
  // the dark on what is solid: the door and the window
  h += `<div data-k="dim" style="position:absolute;inset:0;opacity:${d.dim}">${box2(dx, dy, DOOR.w, DOOR.h + 2, "#0a0c24")}${L.full
    ? box2(V.x - 4, V.y - 4, V.w + 8, 4, "#0a0c24") + box2(V.x - 4, V.y + V.h, V.w + 8, 4, "#0a0c24") + box2(V.x - 4, V.y, 4, V.h, "#0a0c24") + box2(V.x + V.w, V.y, 4, V.h, "#0a0c24") + box2(V.x, V.y, V.w, V.h, "rgba(10,12,36,.35)")
    : ""}</div>`;
  // hot: the two casements stand open, out past the frame
  if (L.full && P.open) h += [[V.x - 14, "100% 50%", 16], [V.x + V.w, "0 50%", -16]].map(([x, o, deg]) => box2(x, V.y, 14, V.h, "#cdeafa", `border:3px solid #fffaf0;box-sizing:border-box;transform-origin:${o};transform:skewY(${deg}deg)`, `class="lu-casement"`)
    + box2(x, V.y + V.h / 2 - 2, 14, 3, "#fffaf0", `transform-origin:${o};transform:skewY(${deg}deg)`)).join("");
  if (L.full) h += box2(V.x - 8, V.y + V.h + 4, V.w + 16, 5, "#f4efe0") + (P.pane === "snow" ? box2(V.x - 6, V.y + V.h - 2, V.w + 12, 7, "#fff", "border-radius:5px 5px 0 0;border-top:2px solid #b9c8dc;box-sizing:border-box") : "");
  // the light in the pane, and the line of light under the door
  if (L.full) h += `<div data-k="sill" style="position:absolute;left:${V.x}px;top:${V.y}px;width:${V.w}px;height:${V.h + 4}px;opacity:${d.sill ? 1 : 0};background:radial-gradient(ellipse 26px 24px at 50% 92%,rgba(255,206,110,.85),rgba(255,185,90,.3) 60%,rgba(255,170,80,0))"></div>`;
  h += `<div data-k="under" style="position:absolute;left:${dx + 4}px;top:${H - 6}px;width:${DOOR.w - 8}px;height:4px;opacity:${d.under ? 1 : 0};background:#ffe59a;box-shadow:0 0 6px 2px rgba(255,206,110,.7);transform:scale(${d.under === 2 ? "0.45,0.5" : "1,1"})"></div>`;
  // the lamp over the table
  h += `<div data-k="shine" style="position:absolute;left:${tableMid - 34}px;top:4px;width:68px;height:56px;opacity:${d.lamp ? 1 : 0};background:radial-gradient(ellipse 34px 30px at 50% 22%,rgba(255,214,130,.75),rgba(255,190,90,.25) 55%,rgba(255,170,80,0))"></div>`
    + frameHtml(S.lamp, d.lamp ? 1 : 0, tableMid - S.lamp.w / 2, 2);
  return h;
}
function liven(run, d, el) {
  const forever = (e, kf, ms, delay = 0, o = {}) => run.fx(e, kf, { duration: ms, iterations: Infinity, delay: -delay, ...o });
  el.querySelectorAll(".lu-drop").forEach((e) => forever(e, [{ transform: "translateY(-8px)", opacity: 0.3 }, { transform: "translateY(8px)", opacity: 1 }, { transform: "translateY(24px)", opacity: 0.3 }], 1500, +e.dataset.i * 190));
  el.querySelectorAll(".lu-flake").forEach((e) => forever(e, [{ transform: "translate(0,-10px)", opacity: 0.2 }, { opacity: 1, offset: 0.2 }, { transform: "translate(4px,22px)", opacity: 0.2 }], 3200, +e.dataset.i * 240));
  el.querySelectorAll(".lu-branch").forEach((e) => forever(e, d.P.storm ? [{ transform: "rotate(-18deg)" }, { transform: "rotate(16deg)" }] : [{ transform: "rotate(-6deg)" }, { transform: "rotate(6deg)" }], d.P.storm ? 560 : 1900, 0, { direction: "alternate", easing: "ease-in-out" }));
}
function roomOn(run, card, L, data) {
  return run.decorate({
    id: "lu-room", zone: "centre-top", w: L.W, h: ROOM_H, inset: 3, sink: 2,
    pick: (cards) => cards.filter((c) => c.el === card.el),
    draw: (box) => { box.el.innerHTML = roomHtml(box.data, L); liven(run, box.data, box.el); },
    data,
  });
}

// ---- the people on stage
const SPEED = 26;
const frameOf = (id, pose) => NAMES[id].indexOf(pose);
const soft = "radial-gradient(circle,rgba(255,206,110,.7) 0%,rgba(255,185,90,.28) 45%,rgba(255,170,80,0) 70%)";
const disc = "radial-gradient(circle,rgba(255,238,180,.85) 0%,rgba(255,238,180,.7) 60%,rgba(255,238,180,0) 70%)";
function stage(X, C, floor) {
  const S = sprites(), { run, P } = X;
  const T = { C, S, floor, run, P };
  // a place on an actor's frame (art column and row, unmirrored) → screen px
  T.pt = (a, col, rowEnd) => ({ x: a.x + a.d * (col - FW / 2) * 2, y: a.y - (WHO[a.id].h + WHO[a.id].pad - rowEnd) * 2 });
  // the still light round each flame a figure carries
  T.lights = (a) => {
    const p = POSES[a.id][a.f] || {}, { top, sh } = rowsOf(a.id, p), list = [];
    if (WHO[a.id].crown) list.push([16, top + (p.hy || 0) - 2, 34]);
    if (p.thing === "candle") list.push([23, sh - 2, 22]);
    if (p.thing === "lantern") list.push([p.hands[1][0] + 1.5, sh + p.hands[1][1] + 6, 24]);
    const key = list.map(String).join(";");
    if (a.lit === key) return;
    a.lit = key;
    a.el.fl.querySelectorAll("[data-light]").forEach((e) => e.remove());
    for (const [x, y, size] of list) a.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.fog ? size : size + 14, (x + 1) * 2, (y + 1) * 2, { attrs: "data-light", bg: P.fog ? disc : soft }));
  };
  T.pose = (a, pose, d = a.d) => { a.f = pose; C.pose(a, frameOf(a.id, pose), d); T.lights(a); };
  // a person, faded in standing at x
  T.person = (id, x, pose, d = 1, o = {}) => {
    const a = C.actor(S[`${id}_${o.v != null ? o.v : P.indoor}`], WHO[id].name);
    a.id = id;
    a.el.style.zIndex = String(o.z || 10);
    C.place(a, x, floor, d);
    T.pose(a, pose, d);
    run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: o.fade || 500 });
    return a;
  };
  // walking to x in frames base0…base3, then `end`
  T.walk = async (a, x, base, end, speed = SPEED, d = Math.sign(x - a.x) || a.d) => {
    const x0 = a.x, ms = (Math.abs(x - x0) / speed) * 1000;
    if (ms > 30) {
      a.f = `${base}0`;
      T.lights(a);
      C.pose(a, { from: frameOf(a.id, `${base}0`), n: 4, ms: 900 }, d);
      a.x = x;
      if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms))) return false;
    }
    T.pose(a, end, d);
    return !C.halted;
  };
  T.go = (a) => { const at = C.at(a, a.x, a.y); return C.move(a.el, [{ ...at, opacity: 1 }, { ...at, opacity: 0 }], 600).then((ok) => { if (ok) a.el.style.opacity = "0"; return ok; }); };
  // a thing: its picture's bottom middle at (x, y)
  T.thing = (name, x, y, z = 30, f = 0, fade = 0) => {
    const a = C.actor(S[name], `lu-${name.replace(/\d$/, "")}`);
    a.el.style.zIndex = String(z);
    C.place(a, x, y, 1);
    C.pose(a, f, 1);
    if (fade) run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: fade });
    return a;
  };
  T.frame = (t, f) => C.pose(t, f, 1);
  T.put = (t, x, y, ms) => {
    if (!ms) { C.place(t, x, y); return Promise.resolve(!C.halted); }
    const from = C.at(t, t.x, t.y);
    t.x = x; t.y = y;
    return C.move(t.el, [from, C.at(t, x, y)], ms);
  };
  // where a thing held in a's front hand sits (its bottom middle), `under`
  // rows below the hand's top
  T.held = (a, pose = a.f, under = 1) => {
    const p = POSES[a.id][pose], { sh } = rowsOf(a.id, p), [col, dy] = p.hands[1];
    return T.pt(a, col + 1.5, sh + dy + under);
  };
  T.headTop = (a) => a.y - (WHO[a.id].h - 2) * 2;
  T.note = (x, y, d, i) => rise(run, run.stage, S.note, x + d * (4 + (i % 2) * 8), y, { up: 20, ms: 1500, dx: d * 5 });
  return T;
}
const all = (list) => Promise.all(list).then((r) => r.every(Boolean));

// ---- the room's scenes
function roomKit(T, d, L) {
  const { C, floor, run } = T;
  const box = () => [...d.boxes.values()][0];
  const x0 = box() ? box().x : 0;
  const K = { L, at: (x) => x0 + x, y: (fromTop) => floor - (FLOOR - fromTop) };
  const q = (sel) => { const b = box(); return b ? [...b.el.querySelectorAll(sel)] : []; };
  // change the room: kept in the decoration's data, faded where it is seen
  K.set = (k, v, ms = 700) => {
    d.data[k] = v;
    for (const el of q(`[data-k="${k === "lamp" ? "shine" : k}"]`)) {
      const to = k === "dim" ? v : v ? 1 : 0, from = +el.style.opacity;
      el.style.opacity = String(to);
      if (k === "under" && v) el.style.transform = v === 2 ? "scale(0.45,0.5)" : "scale(1,1)";
      if (to !== from) run.fx(el, [{ opacity: from }, { opacity: to }], { duration: ms });
    }
  };
  // the door, through its half-open picture
  K.door = async (to) => {
    for (const i of to === 2 ? [1, 2] : [1, 0]) {
      d.data.door = i;
      q("[data-door]").forEach((el) => { el.style.display = +el.dataset.door === i ? "block" : "none"; });
      if (!(await C.wait(300))) return false;
    }
    return true;
  };
  K.doorX = K.at(DOOR.x + DOOR.w / 2);
  K.top = floor - 18; // the table's top
  K.tl = K.at(L.tx); // the table's left end
  K.trayX = K.tl + 30;
  // the table and what stands on it
  K.table = (buns) => {
    const t = { table: T.thing(L.full ? "table" : "tableSmall", K.tl + L.tw / 2, floor, 20) };
    if (L.full) t.plate = T.thing("plate", K.tl + 66, K.top, 23);
    t.crockery = T.thing("crockery", K.tl + L.tw - 19, K.top, 22);
    t.tray = T.thing(`tray${buns}`, K.trayX, K.top, 24);
    return t;
  };
  // the tray with one bun fewer or more: the new picture where the old stood
  K.tray = (t, n) => {
    const old = t.tray;
    t.tray = T.thing(`tray${n}`, old.x, old.y, +old.el.style.zIndex);
    old.el.remove();
  };
  return K;
}
const dimPeople = (list, v) => list.forEach((a) => { a.el.style.filter = v ? `brightness(${v})` : ""; });

// The dark room: the old man asleep by the table, the last bun laid on the
// tray, a line of light and notes under the door.
async function wait(T, K) {
  const { C, run } = T, L = K.L;
  const table = K.table(5);
  const gp = T.person("old", K.tl - 34, "sleep", 1, { z: 26 });
  // she stands where her hand, put down, reaches the empty place
  const mum = T.person("grown", K.trayX + slotX(0) + 23, "stand", -1, { z: 9 });
  dimPeople([gp, mum, ...Object.values(table)], 0.6);
  T.pose(mum, "show", -1);
  const h = T.held(mum, "show", 7);
  const bun = T.thing("bun", h.x, h.y, 30, 0, 400);
  bun.el.style.filter = "brightness(0.6)";
  await $(C.wait(3500));
  // the grown-up lays the last bun on the tray, her hand on it
  T.pose(mum, "lay", -1);
  const r = T.held(mum, "lay", 7);
  await $(T.put(bun, r.x, r.y, 250));
  await $(C.wait(900));
  K.tray(table, 6);
  table.tray.el.style.filter = "brightness(0.6)";
  bun.el.remove();
  await $(C.wait(300));
  T.pose(mum, "stand", -1);
  await $(C.wait(2000));
  // the light under the door, and notes behind it
  K.set("under", 1, 1600);
  await $(C.wait(1600));
  T.pose(mum, "look", -1);
  for (let i = 0; i < 6; i++) {
    T.note(K.doorX + ((i % 3) - 1) * 10, T.floor - 8, 1, i);
    if (i === 3) T.pose(gp, "wake", -1);
    await $(C.wait(900));
  }
  T.pose(mum, "stand", -1);
  await $(C.wait(2500));
  return true;
}

// The line: who, and how far behind the one before (px).
const LINE = [["lucia", 0], ["girl", 37], ["boy", 37], ["star", 40], ["small", 44]];
const lineOf = (full) => (full ? LINE : [["lucia", 0], ["girl", 36], ["small", 38]]);
// Where each stops: Lucia before the table, the others behind her.
function placesOf(full, tx) {
  const list = lineOf(full), front = tx - (full ? 30 : 22), total = list.reduce((n, [, g]) => n + g, 0);
  const k = Math.min(1, (front - (full ? 62 : 56)) / total);
  let x = front;
  return list.map(([id, g]) => ({ id, x: (x -= g * k) }));
}

async function procession(T, K) {
  const { C, run, P } = T, L = K.L;
  const table = K.table(6);
  const mum = T.person("grown", K.tl + (L.full ? 22 : 16), "stand", -1, { z: 9 });
  const gp = T.person("old", K.tl + L.tw - (L.full ? 10 : 8), "stand", -1, { z: 8 });
  dimPeople([gp, mum, ...Object.values(table)], 0.85);
  if (!L.full) { // nobody holds the tray: it stands left, the old man's hands clear
    mum.el.style.display = "none";
    C.place(table.tray, K.trayX - 4, K.top, 1);
  }
  await $(C.wait(1800));
  K.set("under", 1, 600);
  await $(C.wait(900));
  await $(K.door(2));
  const stops = placesOf(L.full, L.tx).map((s) => ({ ...s, x: K.at(s.x) }));
  const people = [];
  let singing = false;
  const come = async ({ id, x }, i) => {
    const behind = stops[0].x - x;
    if (!(await C.wait((behind / SPEED) * 1000 + i * 350))) return false;
    const a = T.person(id, K.doorX, id === "star" ? "dip0" : "stand", 1, { z: 12 + (5 - i), fade: 800 });
    people[i] = a;
    if (id === "star") { // the cone dips under the door frame
      if (!(await T.walk(a, K.doorX + 26, "dip", "walk0", SPEED * 0.8))) return false;
    }
    return T.walk(a, x, "walk", "stand");
  };
  await $(all(stops.map(come)));
  K.set("under", 0, 600);
  gp.el.style.filter = mum.el.style.filter = "";
  T.pose(gp, "joined", -1);
  await $(C.wait(700));
  // all stand and sing: mouths open and shut together, notes above their heads
  singing = true;
  for (let k = 0; k < 14; k++) {
    const open = k % 3 !== 2;
    people.forEach((a, i) => {
      T.pose(a, open ? "sing" : "stand", 1);
      if (open && (k + i) % 2 === 0) T.note(a.x, T.headTop(a) - (WHO[a.id].crown ? 6 : WHO[a.id].cone ? 24 : 0), 1, i);
    });
    await $(C.wait(650));
  }
  people.forEach((a) => T.pose(a, "stand", 1));
  await $(C.wait(700));
  // each turns where it stands, the one nearest the door first
  const back = people.slice().reverse();
  for (const a of back) {
    T.pose(a, a.id === "small" ? "up" : "stand", -1);
    await $(C.wait(300));
  }
  await $(C.wait(500));
  const leave = async (a, i) => {
    if (!(await C.wait(i * 600))) return false;
    const base = a.id === "small" ? "high" : "walk";
    if (a.id === "star") {
      if (!(await T.walk(a, K.doorX + 26, "walk", "dip0", SPEED, -1))) return false;
      if (!(await T.walk(a, K.doorX, "dip", "dip0", SPEED * 0.8, -1))) return false;
    } else if (!(await T.walk(a, K.doorX, base, a.id === "small" ? "up" : "stand", SPEED, -1))) return false;
    return T.go(a);
  };
  await $(all(back.map(leave)));
  await $(K.door(0));
  K.set("under", 1, 1);
  await $(C.wait(700));
  K.set("under", 2, 900);
  await $(C.wait(1100));
  K.set("under", 0, 900);
  T.pose(gp, "stand", -1);
  await $(C.wait(1500));
  return true;
}

// Buns and raisins. n: the buns on the tray at the start.
async function fika(T, K, n, lamp) {
  const { C, run } = T, L = K.L;
  if (lamp) K.set("lamp", 1, 800);
  const table = K.table(n);
  // the old man at the table's left end, the grown-up further along
  const homeX = K.tl + (L.full ? 6 : 8);
  const gp = T.person("old", homeX, "stand", L.full ? 1 : -1, { z: 10 });
  const mum = L.full ? T.person("grown", K.tl + 66, "stand", -1, { z: 9 }) : null;
  const bunAt = (who, pose) => { const h = T.held(who, pose, 0); return [h.x, h.y]; };
  // the hand on top of the bun, the bun hanging from it
  const under = (who, pose, b) => { T.pose(who, pose, 1); const h = T.held(who, pose, 7); return T.put(b, h.x, h.y, 180); };
  // a bun goes with the hand: the arm is there at once, the bun right after
  const move = (who, pose, b, d = who.d) => { T.pose(who, pose, d); const [x, y] = bunAt(who, pose); return T.put(b, x, y, 180); };
  const trayHome = [table.tray.x, table.tray.y];
  let left = n;
  const takeOne = () => { K.tray(table, --left); };
  // the old man steps, facing the table, until his hand out in front is at x
  const stepTo = async (x, b) => {
    const to = x - 23, dx = to - gp.x;
    if (Math.abs(dx) < 3) return true;
    if (b) { await move(gp, "hold", b, 1); T.put(b, b.x + dx, b.y, (Math.abs(dx) / SPEED) * 1000); }
    return T.walk(gp, to, b ? "carry" : "walk", b ? "hold" : "stand", SPEED, 1);
  };
  const goHome = async (b) => stepTo(homeX + 23, b);
  // the next bun off the tray: held out to him by the grown-up, or (on a
  // small card) from the table; it leaves its place in his hand
  const take = async (z) => {
    const place = slotX(6 - left), pose = L.full ? "show" : "lay";
    let tx = trayHome[0], ty = trayHome[1];
    if (L.full) {
      T.pose(mum, "tray", -1);
      tx = Math.max(mum.x - 44, Math.min(mum.x + 2, homeX + 23 - place));
      ty = T.floor - 26;
      table.tray.el.style.zIndex = "28";
      await $(T.put(table.tray, tx, ty, 450));
      await $(C.wait(200));
    }
    await $(stepTo(tx + place));
    T.pose(gp, pose, 1);
    await $(C.wait(500));
    const b = T.thing("bun", tx + place, ty - 2, z);
    takeOne();
    await $(C.wait(500));
    return b;
  };
  const trayBack = async () => {
    if (!L.full) return true;
    await $(T.put(table.tray, ...trayHome, 500));
    table.tray.el.style.zIndex = "24";
    T.pose(mum, "stand", -1);
    return true;
  };
  await $(C.wait(900));
  const own = await $(take(32));
  await $(move(gp, "chew", own, 1));
  await $(C.wait(300));
  await $(move(gp, "bite", own, 1));
  await $(C.wait(700));
  T.frame(own, 4);
  await $(move(gp, "chew", own, 1));
  await $(C.wait(500));
  await $(trayBack());
  // he lays the rest of his own on the tray, in the place it left
  const ownX = trayHome[0] + slotX(5 - left);
  await $(stepTo(ownX, own));
  await $(under(gp, "lay", own));
  await $(C.wait(500));
  T.pose(gp, "stand", 1);
  await $(goHome());
  // the small one comes in at the door, still in the red cap
  await $(K.door(2));
  const kidX = K.tl - (L.full ? 36 : 28);
  const kid = T.person("small", K.doorX, "walk0", 1, { z: 27, fade: 800 });
  await $(T.walk(kid, kidX, "walk", "stand", L.full ? 40 : 30));
  K.door(0).catch(() => {});
  // the lantern down on the floor beside the child
  const lp = T.held(kid, "stand", 8);
  const lantern = T.thing("lantern", lp.x, lp.y, 28);
  T.pose(kid, "empty", 1);
  await $(C.wait(150));
  T.pose(kid, "set", 1);
  await $(T.put(lantern, kidX - 22, T.floor, 700));
  await $(C.wait(300));
  T.pose(kid, "empty", 1);
  lantern.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(36, lantern.w / 2, lantern.h / 2 + 2, { bg: soft }));
  await $(C.wait(500));
  // a bun, hands meeting: the old man takes one and hands it down
  const his = await $(take(33));
  await $(trayBack());
  await $(goHome(his));
  await $(move(gp, "down", his, -1));
  T.pose(kid, "take", 1);
  const got = T.held(kid, "take", 0);
  await $(T.put(his, got.x, got.y, 180));
  await $(C.wait(900));
  await $(move(kid, "hold", his));
  T.pose(gp, "stand", -1);
  await $(C.wait(900));
  // one raisin, turned round, the other raisin, and nothing left to look for
  await $(move(kid, "eat", his));
  await $(C.wait(500));
  T.frame(his, 1);
  await $(C.wait(700));
  await $(move(kid, "hold", his));
  await $(C.wait(500));
  await $(move(kid, "turn", his));
  T.frame(his, 3);
  await $(C.wait(700));
  await $(move(kid, "hold", his));
  T.frame(his, 1);
  await $(C.wait(600));
  await $(move(kid, "eat", his));
  await $(C.wait(500));
  T.frame(his, 2);
  await $(C.wait(700));
  await $(move(kid, "stare", his));
  await $(C.wait(2600));
  // the old man takes a raisin from his own and lays it in the child's hand
  await $(move(kid, "hold", his));
  await $(stepTo(ownX));
  await $(under(gp, "lay", own));
  await $(C.wait(400));
  await $(move(gp, "chew", own, 1));
  await $(C.wait(300));
  await $(goHome(own));
  // his own in the back hand, the raisin picked out with the front one
  const backAt = (pose) => { const p = POSES.old[pose]; return T.pt(gp, p.hands[0][0] + 1, rowsOf("old", p).sh + p.hands[0][1]); };
  T.pose(gp, "pick", -1);
  const bk = backAt("pick");
  await $(T.put(own, bk.x, bk.y, 180));
  await $(C.wait(400));
  const raisin = T.thing("raisin", bk.x, bk.y - 4, 34, 0, 200), h0 = T.held(gp, "pick", 0);
  T.frame(own, 5);
  await $(T.put(raisin, h0.x, h0.y, 250));
  await $(C.wait(500));
  T.pose(kid, "palm", 1);
  // the bun stays in the child's other hand
  const bh = T.pt(kid, 19, rowsOf("small", POSES.small.palm).sh + 3);
  T.put(his, bh.x, bh.y, 180);
  T.pose(gp, "give", -1);
  const palm = T.held(kid, "palm", 0);
  await $(T.put(raisin, palm.x, palm.y, 250));
  await $(C.wait(1500));
  await $(move(gp, "chew", own, -1));
  await $(C.wait(2400));
  return true;
}

// The lantern to the window. carried: it stands on the sill already.
async function lights(T, K, carried) {
  const { C, run } = T, L = K.L, V = L.win;
  const table = K.table(0);
  const cap = T.thing("cap", K.tl + 10, K.top, 26);
  const sill = { x: K.at(V.x + V.w / 2), y: K.y(V.y + V.h + 4) };
  const glowOn = (t) => t.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(38, t.w / 2, t.h / 2 + 2, { bg: T.P.fog ? disc : soft }));
  const mum = T.person("grown", K.tl - 26, "stand", -1, { z: 12 });
  dimPeople([mum, cap, ...Object.values(table)], 0.65);
  let lantern;
  const stopX = sill.x + 26;
  const walkWith = async (x, speed) => {
    const ms = (Math.abs(x - mum.x) / speed) * 1000, lx = x + (lantern.x - mum.x);
    T.put(lantern, lx, lantern.y, ms);
    return T.walk(mum, x, "carry", "hold", speed, -1);
  };
  if (carried) {
    lantern = T.thing("lantern", sill.x, sill.y, 11, 0, 500);
    glowOn(lantern);
    K.set("sill", 1, 500);
    await $(C.wait(2500));
    await $(T.walk(mum, stopX, "walk", "stand", 24, -1));
    T.pose(mum, "look", -1);
    await $(C.wait(4500));
    T.pose(mum, "stand", -1);
    await $(C.wait(900));
  } else {
    // it stands on the floor where the child left it
    lantern = T.thing("lantern", K.tl - 46, T.floor, 28, 0, 500);
    glowOn(lantern);
    await $(C.wait(2000));
    T.pose(mum, "low", -1);
    await $(C.wait(600));
    const low = T.held(mum, "low", 8);
    await $(T.put(lantern, low.x, low.y, 400));
    T.pose(mum, "hold", -1);
    const up = T.held(mum, "hold", 8);
    await $(T.put(lantern, up.x, up.y, 600));
    await $(C.wait(400));
    await $(walkWith(stopX, 24));
    T.pose(mum, "reach", -1);
    const r = T.held(mum, "reach", 8);
    await $(T.put(lantern, r.x, r.y, 400));
    await $(T.put(lantern, sill.x, sill.y, 900));
    K.set("sill", 1, 900);
    await $(C.wait(500));
  }
  T.pose(mum, "stand", -1);
  await $(C.wait(1200));
  await $(T.walk(mum, K.tl - 26, "walk", "stand", 24));
  T.pose(mum, "stand", -1);
  await $(C.wait(2500));
  return true;
}

// ---- no card for it: three walk in file along the bottom, stop, sing, go back
async function walkers(run, X) {
  const P = X.P, y = innerHeight - 2;
  return castPass(run, { legs: null, halt: () => {} }, async (C) => {
    const T = stage(X, C, y);
    const gap = 42, x0 = 30, mid = Math.min(Math.max(x0 + 2 * gap + 60, Math.round(innerWidth / 2) + 50), innerWidth - 30);
    const speed = Math.max(28, (mid - x0 - 2 * gap) / 14);
    const people = ["lucia", "girl", "star"].map((id, i) => T.person(id, x0 + (2 - i) * gap, "stand", 1, { v: P.outdoor, z: 12 - i, fade: 800 }));
    let breathing = P.breath;
    const puffs = async () => { while (breathing && (await C.wait(1800))) for (const a of people) if (a.el.isConnected) rise(run, a.el.fl, T.S.puff, a.w / 2 + 16, a.h - (WHO[a.id].h - 10) * 2, { up: 7, ms: 1100, dx: 7 }); };
    puffs().catch(() => {});
    await $(C.wait(1000));
    await $(all(people.map((a, i) => T.walk(a, mid - i * gap, "walk", "stand", speed))));
    for (let k = 0; k < 9; k++) {
      const open = k % 3 !== 2;
      people.forEach((a, i) => {
        T.pose(a, open ? "sing" : "stand", 1);
        if (open && (k + i) % 2 === 0) T.note(a.x, T.headTop(a) - (WHO[a.id].crown ? 6 : WHO[a.id].cone ? 24 : 0), 1, i);
      });
      await $(C.wait(650));
    }
    for (const a of people.slice().reverse()) { T.pose(a, "stand", -1); await $(C.wait(300)); }
    await $(all(people.map((a, i) => T.walk(a, x0 + (2 - i) * gap, "walk", "stand", speed, -1))));
    breathing = false;
    await $(all(people.map(T.go)));
    return true;
  });
}

async function lucia(run, ctx) {
  if (!(await run.settle(1500))) return;
  const P = planOf(ctx), D = diaryOf(run, "luciaDate"), X = { run, ctx, P };
  const cards = DECOR.forPass(run.owner);
  const roomy = (c) => c.top - KEEP.y >= ROOM_H - 6;
  const pick = (min) => blankFirst(upperCards(cards, min, 0.95).filter(roomy), { w: min, up: ROOM_H })[0];
  const card = pick(ROOM_FULL) || pick(ROOM_MIN);
  if (!card) return walkers(run, X);
  const full = card.width >= ROOM_FULL, L = layoutOf(full ? Math.min(ROOM_MAX, Math.round(card.width) - 6) : Math.min(ROOM_FULL - 8, Math.round(card.width) - 6));
  L.full = full;
  const turn = turnOf(ctx, D.st), scene = full ? turn : onSmall(turn), part = partOf(ctx);
  const lamp = scene === "fika" && (ctx.phase === "dusk" || ctx.phase === "night");
  const d = roomOn(run, card, L, { P, part, door: 0, under: 0, lamp: 0, sill: 0, dim: scene === "fika" ? (ctx.phase === "night" ? 0.2 : ctx.phase === "dusk" ? 0.12 : 0) : DIM[scene] });
  if (!d.boxes.size) return walkers(run, X);
  const n = fikaBuns(ctx, D.st), carried = !!D.st.carried;
  diaryMark(D, part);
  const leg = cardLeg(card, 1, 8);
  return castPass(run, { legs: [leg], halt: () => {} }, async (C) => {
    const T = stage(X, C, leg.y), K = roomKit(T, d, L);
    if (scene === "wait") await wait(T, K);
    else if (scene === "procession") await procession(T, K);
    else if (scene === "fika") { diaryMark(D, `fika-${ctx.phase}`); await fika(T, K, n, lamp); }
    else { diaryMark(D, "carried"); await lights(T, K, carried); }
    // the people and the room leave together
    C.actors.filter((a) => a.el.isConnected && a.el.style.opacity !== "0").forEach((a) => run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }));
    DECOR.retire(d);
    await $(C.wait(800));
  });
}

defineSeason({
  id: "lucia-se",
  name: "Lucia",
  since: "0.3.7",
  aka: ["Luciadagen", "Sankta Lucia"],
  cultures: ["sweden"],
  date: DATE.fixed(12, 13),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: lucia,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "Lucia", select: '[data-sf-actor="lucia"]' },
    decor: { name: "the room", id: "lu-room", min: 1 },
  },
  internals: { slotX, ART, LU_PAL, WHO, POSES, SHEETS, LINE, lineOf, placesOf, layoutOf, sceneOf, planOf, turnOf, onSmall, fikaBuns, person, trayRows, BUNS },
});
