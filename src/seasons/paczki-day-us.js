// paczki-day-us: Pączki Day, Shrove Tuesday (Polish American communities of the Midwest; one day: in the small hours two wait at a dark bakery door until the window lights, at dawn the queue in winter coats grows, in the morning the door opens and people carry white boxes home while the line stays as long as ever; in the afternoon a box is opened at a table on round filled doughnuts with a pale stripe round the middle and someone bites in where the jam went in; at dusk the box is empty and there is sugar on the table; at night a child peeks into it)
//
// One decoration on one card: before noon the street (the bakery front and
// the queue beside its door), from the afternoon the table with the box. The
// queue stands in the decoration, so it is there at every moment of a window,
// also on a card that only stands in for one; the few who move (the one
// walking home with a box, the two at the table) are actors.
//
// The bakery has no name, sign or lettering, the box none either. The line
// never gets shorter in any weather: who goes in is replaced at its end.
// The date remembers the window lit (lit), the third comer (early), the
// queue made up (gathered), the box opened (opened) and the doughnuts taken
// from it (taken), each set the moment it is seen.

// ---- art
const PZ_PAL = {
  ...PAL,
  M: "#9c5a48", m: "#83493a", T: "#2f8a80", t: "#54aaa0", // brick and its mortar, the awning
  L: "#ffe3a0", K: "#3f4a5c", W: "#8a5a34", // lit glass, dark glass, wood
  Q: "#b0691f", q: "#c67f2c", D: "#e9a24a", E: "#efc47a", // golden-brown dough: its shade, itself, its light, the paler stripe
  p: "#f3dfc0", j: "#c02f3d", // thin sugar and the crumb inside, jam
  c: "#ded3b8", h: "#b8aa88", // inside the white box, and its folds
  1: "#3f6d9e", 2: "#5f7040", 3: "#7d4670", 4: "#7a5333", 5: "#70737c", 6: "#b23a3a", // coats
  7: "#e0b23a", 8: "#c5483c", 9: "#2f8c8a", z: "#4a63a8", // hats and scarves
  F: "#d9b98a", x: "#7d7f86",
};

// A grown-up in a winter coat, 12 × 18, facing right. Placeholders: H knit
// hat, V its band, X hair, S scarf, C coat, N its seam, T trousers, B boots.
const COAT = [
  "....HH......", "...HHHH.....", "..HHHHHH....", "..VVVVVV....", "..Xsskss....", "..Xsssss....",
  "...SSSSS....", "..CCCSSCC...", "..CNCCSCC...", "..CNCCSCC...", "..CNCCCCC...", "..CNCCCssC..",
  "..CNCCCCC...", "..CCCCCCC...", "..CCCCCCCC..",
];
const NECK = { 6: "....ss......", 7: "..CCCNNCC...", 8: "..CNCCCCC...", 9: "..CNCCCCC..." };
const LEGS = [
  ["..TT...TT...", ".TT.....TT..", ".BB.....BBB."], ["....TTT.....", "....TT......", "....BBB....."],
  ["...TT..TT...", "..TT....TT..", "..BB....BBB."], [".....TT.....", ".....TT.....", ".....BBB...."],
  ["..TT...TT...", ".BB.....BB..", "............"], [".TT.....TT..", "BB.......BB.", "............"],
  ["...TT.TT....", "...TT.TT....", "...BB.BBB..."], ["...TT.TTT...", "...TT..BB...", "...BBB......"],
];
// The child in the queue, 10 × 14.
const KCOAT = [
  "...HH.....", "..HHHH....", ".VVVVVV...", ".Xsskss...", ".Xsssss...", "..SSSS....",
  ".CCCSCC...", ".CNCSCC...", ".CNCCCsC..", ".CNCCCC...", ".CCCCCCC..",
];
const KNECK = { 5: "...ss.....", 6: ".CCCNCC...", 7: ".CNCCCC..." };
const KLEGS = [
  [".TT...TT..", ".TT...TT..", ".BB...BBB."], ["...TTT....", "...TT.....", "...BBB...."],
  ["..TT.TT...", ".TT...TT..", ".BB...BBB."], ["....TT....", "....TT....", "....BBB..."],
  [".TT..TT...", ".BB..BB...", ".........."], ["TT....TT..", "BB....BB..", ".........."],
  ["..TT.TT...", "..TT.TT...", "..BB.BBB.."], ["..TT.TTT..", "..TT..BB..", "..BBB....."],
];
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 stamp.
const stand8 = (top, legs) => legs.map((l) => [...top, ...l]);
// scarf 0 off, 1 on, 2 on with its end streaming back in the wind
const coated = (top, neck, legs, scarf) => {
  const f = stand8(scarf ? top : fr(top, neck), legs), y = top === COAT ? 6 : 5;
  return scarf === 2 ? f.map((r) => dots(r, [[1, y, "S"], [2, y, "S"], [0, y + 1, "S"], [1, y + 1, "S"]])) : f;
};
// Six people: five grown-ups and a child, each in their own coat, hat, scarf.
const WEAR = [
  { H: "7", V: "a", X: "a", S: "e", C: "1", N: "k", T: "a", B: "k" },
  { H: "8", V: "d", X: "k", S: "F", C: "2", N: "a", T: "x", B: "k" },
  { H: "9", V: "k", X: "b", S: "7", C: "3", N: "k", T: "k", B: "a" },
  { H: "z", V: "k", X: "l", S: "8", C: "4", N: "a", T: "b", B: "k" },
  { H: "3", V: "k", X: "x", S: "v", C: "5", N: "k", T: "k", B: "a" },
  { H: "z", V: "u", X: "l", S: "7", C: "6", N: "d", T: "u", B: "k" },
];
const KID = 5;
const STREET = WEAR.map((map, i) => [0, 1, 2].map((s) => tint(coated(i === KID ? KCOAT : COAT, i === KID ? KNECK : NECK, i === KID ? KLEGS : LEGS, s), map, true)));
const SNOW_ON = [snowTop(STREET[0][1], { rel: true }), snowTop(STREET[KID][1], { rel: true })];
const SHADES = [shadesOn(STREET[0][1], shadesAt([], true)), shadesOn(STREET[KID][1], shadesAt([], true))];

// At home, without coats: a grown-up (12 × 18) and the child (10 × 14).
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 reach, 8 eat.
const HOME = [
  "............", "....XXXX....", "...XXXXXX...", "..XXXsssss..", "..XXsskss...", "...Xsssss...", ".....ss.....",
  "...JJJJJ....", "..JJJJJJJ...", "..JJJJJJJ...", "..JJJJJJJ...", "..sJJJJJs...", "...JJJJJ....", "...TTTTT....", "...TTTTT....",
];
const HOME_ARM = { reach: { 8: "..JJJJJJJJss", 11: "..sJJJJJ...." }, eat: { 6: ".....ss..s..", 7: "...JJJJJJs..", 8: "..JJJJJJJ...", 11: "..sJJJJJ...." } };
const KHOME = [
  "..........", "...XXXX...", "..XXXXXX..", "..XXssss..", ".XXsskss..", ".X.sssss..",
  "..JJJJ....", "..JJJJJ...", "..sJJJs...", "..JJJJJ...", "..TTTT....",
];
const KHOME_ARM = { reach: { 7: "..JJJJJJss", 8: "..sJJJ...." }, eat: { 6: "..JJJJ.s..", 7: "..JJJJJs..", 8: "..sJJJ...." } };
const atHome = (top, arm, legs) => [...stand8(top, legs.slice(0, 7)), [...fr(top, arm.reach), ...legs[6]], [...fr(top, arm.eat), ...legs[6]]];
const GROWN = tint(atHome(HOME, HOME_ARM, LEGS), { X: "a", J: "9", T: "b", B: "k" }, true);
const CHILD = tint(atHome(KHOME, KHOME_ARM, KLEGS), { X: "l", J: "7", T: "u", B: "k" }, true);

// The doughnut: a flattened ball seen a little from above, golden brown,
// lightly sugared on top (a soft patch in the dough's own light: a few white
// dots are sesame, a white cap is icing). Round its middle runs a stripe only
// a little paler than the dough, curved like the ball, with as much dough
// below it as above; a straight, pale band makes a bun with cheese of it. No
// hole. Bitten: the crumb and the jam show, which nothing does before.
const DOUGHNUT = ["...qDDDq...", ".qDDpDpDDq.", "qDpDnpnDpqq", "qDDnpnpnDqq", "EqDDpDpDqqE", "qEEqqqqqEEq", "qqEEEEEEEqQ", "qqqqqqqqqQQ", ".QqqqqqQQQ.", "...QQQQQ..."];
const BITTEN = [".....DDDq..", "....pDpDDq.", "...ppDnDpqq", "....pnpnDqq", "...pjppDqqE", "...pjjpqqEq", "...pjjjEEqQ", "....pjqqqQQ", "....pqqqQQ.", ".....QQQQ.."];
const MINI = [".qDq.", "qpDpq", "qEEEQ", ".QQQ."];

// rows drawn with pen P, their top left at (x, y)
const put = (P, rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch); }));

// The bakery front, 38 × 31: brick, a plain awning, the door on the queue's
// side, the window with two shelves of doughnuts. Frames: 0 dark, 1 lit, 2
// lit with the door open; 3-5 the same with snow on it. No lettering.
function bakery(f) {
  const lit = f % 3 > 0, open = f % 3 === 2, snow = f > 2, g = grid(38, 32), [P, H, V] = pen(g);
  H(1, 36, 0, "a"); H(0, 37, 1, "a"); H(0, 37, 2, "b");
  for (let y = 3; y < 32; y++) { H(1, 36, y, "M"); if (y % 3 === 0) H(1, 36, y, "m"); else for (let x = 4 + (y % 3) * 3; x < 36; x += 7) P(x, y, "m"); }
  H(0, 37, 5, "T"); H(0, 37, 6, "t"); H(0, 37, 7, "T"); H(0, 37, 8, "T");
  for (let x = 0; x < 38; x++) if (x % 4 < 3) P(x, 9, "T");
  H(2, 13, 12, "a"); V(2, 13, 31, "a"); V(13, 13, 31, "a");
  for (let y = 13; y < 32; y++) H(3, 12, y, open ? (y > 27 ? "W" : "L") : "W");
  if (open) V(3, 13, 31, "W");
  else { for (let y = 15; y < 21; y++) H(5, 10, y, lit ? "L" : "K"); P(11, 23, "y"); H(4, 11, 25, "a"); }
  H(15, 35, 12, "a"); V(15, 13, 26, "a"); V(35, 13, 26, "a"); H(15, 35, 26, "a"); H(14, 36, 27, "l");
  for (let y = 13; y < 26; y++) H(16, 34, y, lit ? "L" : "K");
  H(16, 34, 18, "W"); H(16, 34, 25, "W");
  if (lit) for (const y of [14, 21]) for (const x of [17, 23, 29]) put(P, MINI, x, y);
  if (snow) { H(1, 36, 0, "n"); H(0, 37, 5, "n"); H(14, 36, 27, "n"); for (let x = 2; x < 36; x += 5) P(x, 1, "n"); }
  return out(g).filter((_, y) => y !== 11); // a row lower: no taller than the room the smallest platform has
}
const BAKERY = [0, 1, 2, 3, 4, 5].map(bakery);

// The white box, 51 × 20, seen a little from above: its lid stands open
// behind it on a fold, the front is low. Frames: 0 shut, 1-4 open with four,
// three, two, one in it (each taken from the end nearest its eater), 5 open
// and empty, sugar left along the bottom, 6 one in it and a bitten one put back.
const SLOTS = [[], [0, 1, 2, 3], [0, 1, 2], [1, 2], [1], [], [1]];
function box(f) {
  const g = grid(51, 20), [P, H, V] = pen(g);
  if (f === 0) {
    H(2, 48, 9, "n"); H(1, 49, 10, "n"); H(0, 50, 11, "n"); H(0, 50, 12, "h");
    for (let y = 13; y < 20; y++) H(0, 50, y, "w");
    H(23, 27, 13, "c"); H(23, 27, 14, "h");
    return out(g);
  }
  for (let y = 0; y < 8; y++) { const x = 4 - (y >> 1); H(x, 50 - x, y, "w"); P(x, y, "n"); P(50 - x, y, "n"); }
  H(4, 46, 0, "n"); H(1, 49, 8, "h"); // the lid's edge, the fold
  for (let y = 9; y < 16; y++) { H(1, 49, y, "c"); P(0, y, "w"); P(50, y, "w"); }
  H(1, 49, 9, "h"); V(1, 9, 15, "h"); V(49, 9, 15, "h");
  for (const i of SLOTS[f]) put(P, DOUGHNUT, 2 + i * 12, 6);
  if (f === 6) put(P, BITTEN, 38, 6);
  if (f === 5) {
    H(4, 13, 15, "n"); H(17, 31, 15, "n"); H(35, 46, 15, "n"); H(6, 10, 14, "n"); H(20, 28, 14, "n"); H(38, 43, 14, "n");
    for (const [x, y] of [[4, 13], [9, 12], [15, 14], [23, 13], [33, 14], [31, 12], [40, 13], [46, 13]]) P(x, y, "n");
  }
  H(0, 50, 16, "n"); for (let y = 17; y < 20; y++) H(0, 50, y, "w");
  return out(g);
}
const BOXES = [0, 1, 2, 3, 4, 5, 6].map(box);
// The table, 60 × 11; frame 1 with sugar spilled on its top.
function table(sugar) {
  const g = grid(60, 11), [P, H, V] = pen(g);
  H(0, 59, 1, "l"); H(0, 59, 2, "W"); H(1, 58, 3, "a");
  for (const x of [4, 5, 54, 55]) V(x, 4, 10, "W");
  if (sugar) { H(2, 7, 0, "n"); P(4, 1, "n"); P(10, 1, "n"); H(50, 53, 0, "n"); P(48, 1, "n"); P(56, 1, "n"); P(57, 0, "n"); }
  return out(g);
}
const TABLES = [table(0), table(1)];
// The stool the child climbs at night, 9 × 5.
const STOOL = ["lllllllll", "WWWWWWWWW", ".W.....W.", ".WWWWWWW.", ".W.....W."];
// The box carried home, 9 × 5: white, shut.
const CARRIED = ["nnnnnnnnn", "wwwwwwwww", "ccccccccc", "wwwwcwwww", "wwwwwwwww"];

const art = (frames, o) => ({ frames, pal: PZ_PAL, ...o });
const ART = {
  ...Object.fromEntries(STREET.flatMap((sheets, i) => sheets.map((f, s) => [`p${i}${s}`, art(f)]))),
  snow: art(SNOW_ON[0], { ring: false }), snowKid: art(SNOW_ON[1], { ring: false }),
  shades: art(SHADES[0], { ring: false }), shadesKid: art(SHADES[1], { ring: false }),
  grown: art(GROWN), child: art(CHILD), bakery: art(BAKERY), box: art(BOXES), table: art(TABLES), stool: art([STOOL]),
  carried: art([CARRIED]), doughnut: art([DOUGHNUT, BITTEN]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One scene for each time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the night): the street until noon, then the table.
const SCENES = ["early", "line", "doors", "box", "crumbs", "empty"];
const SET_OF = { early: "street", line: "street", doors: "street", box: "table", crumbs: "table", empty: "table" };
const CHILLY = ["freezing", "cold", "cool"];
// What the weather does to the queue. Scarves come off from the mild up.
function weatherOf(ctx) {
  const look = LOOKS.of(ctx), chilly = CHILLY.includes(ctx.band), wind = windOf(ctx);
  return {
    wet: look.acc === "umbrella", snow: look.acc === "snow", shades: look.acc === "shades",
    scarf: chilly ? (wind >= 2 ? 2 : 1) : 0, breath: chilly, stamp: chilly, hurry: look.hurry,
    fog: ctx.family === "fog",
  };
}
function plan(ctx, st = {}) {
  const scene = SCENES[cell(ctx)], s = st || {};
  return {
    scene, set: SET_OF[scene], wx: weatherOf(ctx),
    lit: scene !== "early" || !!s.lit, // the window is lit from the first comers on
    open: scene === "doors",
    lamp: ctx.phase === "dusk" || ctx.phase === "night" || ctx.family === "fog",
  };
}
// How many stand in a full line on a card this wide (2 on a very narrow one, up to 6).
const STEP = 24, BAKE_W = 80;
const fullLine = (width) => Math.max(2, Math.min(6, Math.floor((width - BAKE_W - (width < 184 ? 16 : 24)) / STEP)));
// The line as the scene opens: two before light (three once the third has
// come), one short at dawn until made up, full once the door is open.
const lineAtStart = (scene, st, n) => (scene === "early" ? Math.min(n, st.early ? 3 : 2) : scene === "line" && !st.gathered ? n - 1 : n);
// The box's frame as the scene opens.
const boxAtStart = (scene, st) => (scene === "box" ? (st.opened ? 1 + Math.min(3, st.taken || 0) : 0) : 5);
// Who comes next: the child is one in six.
const WHO_NEXT = [0, 1, KID, 2, 3, 4];
const kindAt = (i) => WHO_NEXT[i % WHO_NEXT.length];

// ---- the decoration: the street or the table, on one card
const TABLE_W = 184, TABLE_H = 56;
const bakerX = (b) => b.w - BAKE_W; // the bakery's left edge in the box
// where the i-th of the line stands in the box (its sprite's left and top)
function placeOf(S, b, i, k) {
  const sp = S[`p${k}1`];
  return { x: bakerX(b) - 22 - i * STEP + (k === KID ? 2 : 0), y: b.h - sp.h - (i % 2 ? 2 : 0), w: sp.w, h: sp.h };
}
function figureHtml(S, D, b, k, i) {
  const at = placeOf(S, b, i, k), W = D.wx, kid = k === KID;
  let inner = frameHtml(S[`p${k}${W.scarf}`], 6, 0, 0, { attrs: "data-body" });
  if (W.shades) inner += frameHtml(S[kid ? "shadesKid" : "shades"], 6, 0, 0);
  if (W.snow) inner += frameHtml(S[kid ? "snowKid" : "snow"], 6, 0, 0);
  if (W.wet) inner += frameHtml(sharedArt().umbrella, 0, kid ? 2 : 4, kid ? -10 : -12);
  return `<div data-pz="${i}" data-who="${k}" style="position:absolute;left:${at.x}px;top:${at.y}px;width:${at.w}px;height:${at.h}px">${inner}</div>`;
}
function draw(S, box) {
  const D = box.data;
  if (D.set === "street") {
    const x = bakerX(box), f = (D.lit ? (D.door ? 2 : 1) : 0) + (D.wx.snow ? 3 : 0);
    let html = frameHtml(S.bakery, f, x, box.h - S.bakery.h, { attrs: "data-bakery" });
    for (let i = D.line.length - 1; i >= 0; i--) html += figureHtml(S, D, box, D.line[i], i);
    if (D.lit && D.lamp) html += steadyGlowHtml(52, x + 52, box.h - 28, { opacity: 0.6 }); // the window's light
    box.el.innerHTML = html;
  } else {
    const tx = Math.round((box.w - S.table.w) / 2), ty = box.h - S.table.h;
    let html = D.lamp ? steadyGlowHtml(56, box.w / 2, box.h - 28, { opacity: 0.8 }) : "";
    html += frameHtml(S.table, D.box === 5 ? 1 : 0, tx, ty, { attrs: "data-table" });
    html += frameHtml(S.box, D.box, Math.round((box.w - S.box.w) / 2), ty + 4 - S.box.h, { attrs: `data-box="${D.box}"` });
    box.el.innerHTML = html;
  }
}
// The card: the one used before, else one wide enough for a full line, else
// any that will hold the set, else the widest.
function cardFor(run, S) {
  const cards = DECOR.forDecor(run.owner), own = ownCard(run), had = cards.find((c) => c.el === run.pzEl);
  if (had) return had;
  const c = pickCard(cards, 232, { own, room: 72, spot: { w: 232, up: S.bakery.h - 2 } })
    || pickCard(cards, TABLE_W, { own }) || blankFirst([...cards].sort((a, b) => b.width - a.width), { w: TABLE_W, up: TABLE_H - 2 })[0] || null;
  if (c) run.pzEl = c.el;
  return c;
}
// The decoration as the plan has it: made, or remade when the story moves
// from the street to the table (between two sequences), else kept up to date.
function sceneryOn(run, S, P, st) {
  let d = propLive(run.pz);
  if (d && (d.data.set !== P.set || !firstBox(d))) { DECOR.retire(d); d = null; }
  const c = d ? null : cardFor(run, S);
  if (!d && !c) return (run.pz = null);
  const full = d ? d.data.full : fullLine(c.width);
  const data = {
    set: P.set, full, wx: P.wx, lit: P.lit, door: P.open, lamp: P.lamp,
    line: P.set === "street" ? Array.from({ length: lineAtStart(P.scene, st, full) }, (_, i) => kindAt(i)) : [],
    next: full, box: boxAtStart(P.scene, st),
  };
  if (!d) {
    const street = P.set === "street";
    run.pz = run.decorate({
      id: "paczki", zone: "centre-top", w: Math.min(street ? full * STEP + BAKE_W + 8 : TABLE_W, c.width - 8), h: street ? S.bakery.h : TABLE_H, // drawn in on a narrow card
      inset: 4, sink: 2, pick: onCardEl(c.el), data, draw: (b) => draw(S, b), grow: fadeIn, leave: fadeOut,
    });
    return run.pz;
  }
  // the people in the line stay who they are; only its length is made up
  if (P.set === "street") {
    const line = d.data.line.slice(0, data.line.length);
    while (line.length < data.line.length) line.push(kindAt(d.data.next + line.length));
    data.line = line; data.next = d.data.next;
  }
  if (JSON.stringify(data) !== JSON.stringify(d.data)) { Object.assign(d.data, data); DECOR.redraw(d); }
  return d;
}
const figures = (d) => { const b = firstBox(d); return b ? [...b.el.querySelectorAll("[data-pz]")].sort((a, z) => a.dataset.pz - z.dataset.pz) : []; };
// Feet stamped and breath, one of the line at a time, while the street stands.
function tick(run) {
  if (run.dead) return;
  const d = propLive(run.pz), S = sprites();
  const list = d && d.data.set === "street" && DECOR.state === "shown" ? figures(d) : [];
  if (list.length) {
    const W = d.data.wx, b = firstBox(d), el = list[Math.floor(Math.random() * list.length)], k = +el.dataset.who;
    if (W.stamp) for (const [ms, f] of [[0, 7], [180, 6], [340, 7], [520, 6]]) run.later(ms, () => { setFrame(el.querySelector("[data-body]"), S[`p${k}1`], f); });
    if (W.breath) {
      const who = list[Math.floor(Math.random() * list.length)], at = placeOf(S, b, +who.dataset.pz, +who.dataset.who);
      breath(run, b.x + at.x + at.w - 5, b.y + at.y + (+who.dataset.who === KID ? 11 : 13), { parent: d.g });
    }
  }
  run.later(650, () => tick(run));
}
// Someone of the line takes a few steps: from dx px back (and faded, when
// new) to their place.
function stepUp(run, el, dx, ms, fresh) {
  run.fx(el, [{ transform: `translateX(${-dx}px)`, opacity: fresh ? 0 : 1 }, { transform: `translateX(${-dx * 0.6}px)`, opacity: 1, offset: 0.4 }, { transform: "translateX(0px)", opacity: 1 }], { duration: ms, easing: "ease-out" });
}
// One more at the end of the line.
function join(run, d) {
  d.data.line = [...d.data.line, kindAt(d.data.next + d.data.line.length)];
  DECOR.redraw(d);
  const el = figures(d).pop();
  if (el) stepUp(run, el, 44, 1500, true);
}

// ---- the scenes (X: the run, the plan, the decoration, the date's marks, the leg)
const wait = (X, ms) => $(X.C.wait(ms));
const fadeAway = (X, a, ms = 600) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms));
// viewport x of a place in the decoration's box
const vx = (X, x) => { const b = firstBox(X.d); return (b ? b.x : X.L.x0) + x; };
// The front of the line goes in at the door; the line steps up and one more
// joins at its end, so it is never shorter. → who went in.
async function goIn(X) {
  const { run, d } = X, el = figures(d)[0], k = d.data.line[0];
  if (el) {
    run.fx(el, [{ transform: "translateX(0px)", opacity: 1 }, { transform: "translateX(26px)", opacity: 1, offset: 0.7 }, { transform: "translateX(30px)", opacity: 0 }], { duration: 1300, fill: "forwards" });
    await wait(X, 1300);
  }
  d.data.next++;
  d.data.line = [...d.data.line.slice(1), kindAt(d.data.next + d.data.line.length - 1)];
  DECOR.redraw(d);
  const now = figures(d), last = now.pop();
  for (const f of now) stepUp(run, f, STEP, 900);
  if (last) stepUp(run, last, 52, 1600, true);
  return k;
}
// Out of the door with a white box, home past the line.
async function comeOut(X, k) {
  const { C, L, run, S, P, d } = X, W = P.wx, b = firstBox(d), kid = k === KID;
  if (!b) return true;
  const look = LOOKS.of(X.ctx);
  const a = C.actor(S[`p${k}${W.scarf}`], "customer", {
    speed: 58 * (W.hurry ? LOOKS.HURRY : 1), cycle: W.hurry ? 320 : 480,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: [kid ? 2 : 4, kid ? -10 : -12], strips: { snow: S[kid ? "snowKid" : "snow"], shades: S[kid ? "shadesKid" : "shades"] }, glow: 44, mouth: kid ? [5, 9] : [6, 11] });
      if (W.breath && !look.breath) follow(run, el, breather(run, kid ? [5, 9] : [6, 11], { every: 1300 }), 150);
      run.wear(el, S.carried, kid ? 10 : 13, kid ? 17 : 21, "prop");
    },
  });
  const door = vx(X, bakerX(b) + 16);
  await routeStepIn(X, a, door, -1, 500);
  await $(C.walk(a, L, Math.max(L.x1, door - 4 * STEP)));
  return fadeAway(X, a);
}
const PLAY = {
  // the small hours: two at the dark door; the window lights; one more comes
  early: async (X) => {
    const { d, D } = X;
    await wait(X, 2600);
    if (!d.data.lit) { diaryMark(D, "lit"); d.data.lit = true; DECOR.redraw(d); }
    await wait(X, 3000);
    if (!D.st.early && d.data.line.length < Math.min(3, d.data.full)) { diaryMark(D, "early"); join(X.run, d); }
    return wait(X, 9000);
  },
  // dawn: the line grows while the door stays shut
  line: async (X) => {
    const { d, D, run } = X;
    await wait(X, 3500);
    if (d.data.line.length < d.data.full) { diaryMark(D, "gathered"); join(run, d); }
    await wait(X, 4500);
    const front = figures(d)[0];
    if (front) run.fx(front, [{ transform: "translateX(0px)" }, { transform: "translateX(6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0px)" }], { duration: 2200 });
    return wait(X, 6000);
  },
  // the morning: in at the door, out with a box, and the line as long as ever
  doors: async (X) => {
    await wait(X, 1800);
    for (let i = 0; i < 2; i++) {
      const k = await goIn(X);
      await wait(X, 900);
      await comeOut(X, k);
      await wait(X, 900);
    }
    return true;
  },
  // the afternoon: the box opened; one bites in where the jam went in
  box: async (X) => {
    const { C, D, d, run } = X, b = firstBox(d);
    if (!b) return true;
    const grown = homeActor(X, "grown", "parent"), child = homeActor(X, "child", "child");
    const left = vx(X, 16), right = vx(X, b.w - 16);
    await routeStepIn(X, grown, left, 1, 900);
    if (d.data.box === 0) {
      await wait(X, 1200);
      C.pose(grown, 7, 1);
      await wait(X, 600);
      diaryMark(D, "opened");
      propSet(run, d, { box: 1 });
    }
    await wait(X, 1500);
    await routeStepIn(X, child, right, -1, 900);
    const eater = (D.st.taken || 0) % 2 ? grown : child, side = eater === grown ? 1 : -1;
    C.pose(eater, 7, side);
    await wait(X, 700);
    const taken = D.st.taken || 0;
    if (taken < 3) { diaryMark(D, "taken", taken + 1); propSet(run, d, { box: 2 + taken }); }
    const at = eater === child ? [13, 5] : [16, 8];
    const bite = wearFrame(eater.el, X.S.doughnut, at[0], at[1], "prop", 0);
    C.pose(eater, 8, side);
    await wait(X, 2200);
    setFrame(bite, X.S.doughnut, 1);
    bob(run, eater, [0, -3, 0, -3, 0], 900);
    await wait(X, 3200);
    await Promise.all([fadeAway(X, grown), fadeAway(X, child)]);
    return true;
  },
  // dusk: the box is empty; a finger in the sugar
  crumbs: async (X) => {
    const { C, d, run } = X, b = firstBox(d);
    if (!b) return true;
    const a = homeActor(X, "grown", "parent");
    await routeStepIn(X, a, vx(X, 16), 1, 900);
    await wait(X, 1200);
    bob(run, a, [0, 2, 2, 0], 1400); // a look into the box
    await wait(X, 2000);
    for (let i = 0; i < 2; i++) {
      C.pose(a, 7, 1);
      await wait(X, 900);
      C.pose(a, 8, 1);
      await wait(X, 1300);
    }
    C.pose(a, 6, 1);
    await wait(X, 1200);
    return fadeAway(X, a);
  },
  // the night: the child peeks into the empty box and goes
  empty: async (X) => {
    const { C, d, run } = X, b = firstBox(d);
    if (!b) return true;
    const a = homeActor(X, "child", "child");
    await routeStepIn(X, a, vx(X, b.w - 16), -1, 1200);
    await wait(X, 1600);
    C.pose(a, 7, -1);
    nod(run, a, 900);
    await wait(X, 2000);
    C.pose(a, 8, -1); // the sugar off a finger
    await wait(X, 1800);
    C.pose(a, 6, -1);
    bob(run, a, [0, 2, 2, 0], 1600); // a yawn
    await wait(X, 2600);
    return fadeAway(X, a, 900);
  },
};
// Someone at home: nothing for the weather outside; sweat in the heat.
function homeActor(X, sprite, name) {
  const { C, S, run } = X, look = LOOKS.of(X.ctx, { indoor: true });
  return C.actor(S[sprite], name, { dress: (el) => LOOKS.dress(run, el, look, { glow: 44 }) });
}

async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), D = diaryOf(run, "paczkiDate"), P = plan(ctx, D.st);
  const d = sceneryOn(run, S, P, D.st);
  if (!d) return run.sleep(6000);
  if (!run.pzTick) { run.pzTick = true; tick(run); }
  if (P.scene === "doors") diaryMark(D, "gathered");
  let b = firstBox(d);
  for (let i = 0; !b && i < 20; i++) { if (!(await run.sleep(200))) return; b = firstBox(d); }
  if (!b) return run.sleep(4000);
  const y = b.y + b.h - 2;
  const L = { c: b.card, x0: b.x + b.w - 16, x1: Math.max(8, b.card.l + 8), y };
  await castPass(run, { side: -1, legs: [L], stand: 6 }, async (C) => PLAY[P.scene]({ run, ctx, P, S, D, d, C, L }));
}

defineSeason({
  id: "paczki-day-us",
  name: "Pączki Day",
  date: DATE.westernEaster(-47),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  cultures: ["usa"],
  region: "Polish American communities, Midwest",
  since: "0.3.4",
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    decor: { name: "the queue at the bakery, or the box on the table", id: "paczki", min: 1 },
  },
  internals: {
    plan, weatherOf, SCENES, SET_OF, fullLine, lineAtStart, boxAtStart, kindAt, KID, STREET, SNOW_ON, SHADES, GROWN, CHILD,
    DOUGHNUT, BITTEN, MINI, BAKERY, BOXES, TABLES, CARRIED,
  },
});
