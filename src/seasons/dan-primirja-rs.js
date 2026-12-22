// dan-primirja-rs: Dan primirja (Serbia, 11 November): Natalie's ramonda lies dried on a rock ledge the day before, while a person in a doorway pins on the flower badge; on the day water brings it back to green, by the real weather, and at dusk it stands in flower as the emblem
//
// A quiet show: the plant is the character. No soldiers, graves, wreaths,
// flags or ribbon, nothing cheerful or comic; the badge is a small plain
// purple flower, on the coat from the moment it is pinned.
//
// How far the plant has come is a pure table of phase and weather
// (plan(ctx)): 0 dried, 1 stirring, 2 half open, 3 green, 4 green with the
// emblem's flower. Rain revives it early, fog and a passing cloud later,
// snow and frost hold it until they melt, dry sun and wind hold it longest;
// every day's way ends green. The card keeps for the date how far it was
// seen (it never dries again) and that the person has passed at dusk.

// ---- palette: PAL plus the show's own colours
const DP_PAL = {
  ...PAL,
  G: "#2f6a3c", H: "#4f9150", D: "#1f4a30", // leaf, midrib, the shaded edge
  O: "#7d7a3a", Q: "#a09a52", // a leaf half revived
  B: "#8a5f38", T: "#b08355", M: "#5c3d24", // dried: brown, its ridge, its fold
  R: "#8f8b84", S: "#b8b3a9", K: "#625e59", // rock, its lit top, its cleft
  p: "#8a55c8", P: "#c09ae8", // the flower
  C: "#9aa3ad", c: "#c4cbd3", // the cloud
  J: "#8b6f4c", j: "#6c5439", t: "#46474f", h: "#4a3426", // coat, its shade, trousers, hair
  W: "#a8a296", w: "#c9c3b6", I: "#2c2522", E: "#6b4a30", e: "#54391f", // doorway stone, lit stone, inside, door, its shade
};

// ---- the plant on its ledge, 36 × 24 (76 × 52 px with its outline)
const PW = 36, PH = 24;
const ROCK = [
  "......SSSS.......SSSSSS.............",
  "..SSSSSSSSSSSSSSSSSSSSSSSSSSSSSS....",
  ".SRRRRRRRRRRRKKRRRRRRRRRRRRRRRRSSS..",
  "SRRRRRRRRRRRRRKKRRRRRRRRRRRRRRRRRRR.",
  ".RRRRKRRRRRRRRRKRRRRRRRRRRRKRRRRRRRR",
  ".KRRRRKRRRRRRRRKRRRRRRRRRKKRRRRRRRK.",
  "..KKRRRRRRRRRKKRRRRRKRRRRRRRRRRKKK..",
  "....KKKKRRKKKKK...KKKKKKKKKKKKKK....",
];
const ROCK_Y = PH - ROCK.length; // 16
// The dried tuft: leaves curled in and up, brown, half the width of the rosette.
const DRIED = [
  "....M.....T.....",
  "...MT...M.BM....",
  ".T.BM..TBMMB.M..",
  "MTMBBT.BMTBM.BT.",
  ".MBTMBTMBBMTMBM.",
  "MBMTBBMBTMBBTMBM",
  ".MMBMTBBMBTMBMM.",
  "...MMMBMMMBMM...",
];
// A leaf from the plant's heart (18, 15): its tip at (x, y), r wide; spoon-shaped.
const HEART = [18, 15.5], LEAF_INK = ["G", "H", "D", "O", "Q", "B", "T", "M"];
function leaf(g, x, y, r, body, rib, edge) {
  const [cx, cy] = HEART, n = 24;
  const cells = new Map();
  for (let i = 0; i <= n; i++) {
    const t = i / n, px_ = cx + (x - cx) * t, py = cy + (y - cy) * t, w = r * Math.sin(Math.PI * (0.18 + 0.72 * t));
    for (let yy = Math.floor(py - w); yy <= Math.ceil(py + w); yy++) for (let xx = Math.floor(px_ - w - 1); xx <= Math.ceil(px_ + w + 1); xx++) {
      const d = Math.hypot((xx + 0.5 - px_) * 0.8, yy + 0.5 - py);
      if (d <= w) cells.set(`${xx},${yy}`, [xx, yy]);
    }
  }
  // its rim is shaded where it lies over another leaf, so the leaves stay apart
  const over = (xx, yy) => !cells.has(`${xx},${yy}`) && LEAF_INK.indexOf(String(g[yy] && g[yy][xx])) >= 0;
  for (const [xx, yy] of cells.values()) px(g, xx, yy, !cells.has(`${xx},${yy + 1}`) || over(xx - 1, yy) || over(xx + 1, yy) || over(xx, yy - 1) ? edge : body);
  for (let i = 3; i <= n - 5; i++) {
    const t = i / n;
    px(g, Math.floor(cx + (x - cx) * t), Math.floor(cy + (y - cy) * t), rib);
  }
}
// The rosettes, back leaves first: [tip x, tip y, half width, colours 0 | 1 | 2]
const C3 = [["G", "H", "D"], ["O", "Q", "M"], ["B", "T", "M"]];
const LEAVES = {
  stir: [[14, 9, 1.8, 2], [22, 9, 1.8, 2], [10, 11, 2, 2], [26, 11, 2, 2], [11, 15, 2.2, 1], [25, 15, 2.2, 1], [18, 10, 2, 1], [15, 17, 2, 1], [21, 17, 2, 1]],
  half: [[12, 8, 2.2, 1], [24, 8, 2.2, 1], [6, 12, 2.3, 1], [30, 12, 2.3, 1], [18, 8, 2.2, 0], [7, 17, 2.3, 0], [29, 17, 2.3, 0], [13, 19, 2.3, 0], [23, 19, 2.3, 0]],
  green: [[10, 8, 2.5, 0], [26, 8, 2.5, 0], [18, 7, 2.5, 0], [3, 12, 2.5, 0], [33, 12, 2.5, 0], [3, 17, 2.6, 0], [33, 17, 2.6, 0], [10, 20, 2.7, 0], [26, 20, 2.7, 0], [18, 20.5, 2.6, 0]],
};
function rosette(kind) {
  const g = grid(PW, PH);
  stamp(g, ROCK, 0, ROCK_Y).forEach((r, y) => [...r].forEach((ch, x) => px(g, x, y, ch)));
  for (const [x, y, r, c] of LEAVES[kind]) leaf(g, x, y, r, ...C3[c]);
  return out(g);
}
// The emblem's flowers: flat, five-petalled, on two thin stalks.
const BLOOM = [
  "..PP...",
  "PPpppPP",
  "Pppypp.",
  ".ppppp.",
  "PPp.pPP",
  ".P...P.",
];
const SMALL = [".PpP.", "ppypp", ".ppp.", ".P.P."];
function flowered(base) {
  const g = base.map((r) => [...r]);
  line(g, 17, 15, 14, 6, "H");
  line(g, 19, 15, 23, 8, "H");
  for (const [bloom, x, y] of [[BLOOM, 11, 1], [SMALL, 21, 5]]) bloom.forEach((r, dy) => [...r].forEach((ch, dx) => { if (ch !== ".") px(g, x + dx, y + dy, ch); }));
  return out(g);
}
const DRY_FRAME = stamp(stamp(blank(PW, PH), ROCK, 0, ROCK_Y), DRIED, 10, ROCK_Y - 6);
const GREEN = rosette("green");
const PLANT = [DRY_FRAME, rosette("stir"), rosette("half"), GREEN, flowered(GREEN)];
const BARE = stamp(blank(PW, PH), ROCK, 0, ROCK_Y);
// Overlays on the plant's outlined grid (one pixel more each side): snow on
// all of it or only on the rock, frost on its upper edges, water drops on
// the leaves.
const pad1 = (rows) => stamp(blank(PW + 2, PH + 2), rows, 1, 1);
const SNOW_ALL = snowTop(PLANT.slice(0, 3), { maxRow: PH - 1, thick: 2 });
// the snow left on the rock once the leaves are out: only where rock still shows
const SNOW_ROCK = snowTop([BARE], { maxRow: PH - 1 })[0];
const SNOW_LEFT = PLANT.map((rows) => SNOW_ROCK.map((r, y) => [...r].map((ch, x) => (ch !== "." && "RSK.".indexOf((rows[y - 1] && rows[y - 1][x - 1]) || ".") >= 0 ? ch : ".")).join("")));
const frostOn = (rows) => pad1(rows.map((r, y) => [...r].map((ch, x) => (ch !== "." && (y === 0 || rows[y - 1][x] === ".") ? (x % 3 ? "n" : "g") : ch !== "." && Math.imul(x * 97 + y * 389 + x * x * y + 1, 0x9e3779b1) >>> 28 === 0 ? "g" : ".")).join("")));
const FROST = PLANT.map(frostOn);
const DROPS = PLANT.map((rows, f) => {
  const g = blank(PW + 2, PH + 2).map((r) => [...r]), spots = [];
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (y > 2 && "GHOQBT".includes(ch) && (x * 5 + y * 11 + f) % 19 === 0) spots.push([x, y]); }));
  for (const [x, y] of spots.slice(0, 7)) { px(g, x + 1, y + 1, "v"); px(g, x + 1, y, "n"); }
  return g.map((r) => r.join(""));
});
const CLOUD = [
  "......cccc........",
  "...cccccccc.ccc...",
  ".cccccccccccccccc.",
  "CccccccccccccccccC",
  ".CCCCCCCCCCCCCCCC.",
];
const SHADOW = ["....kkkkkkkkkkkkkkkkkkkk....", ".kkkkkkkkkkkkkkkkkkkkkkkkkk.", "....kkkkkkkkkkkkkkkkkkkk...."];
const WISP = ["...nnnnnnnn.......", "nnnnnnnnnnnnnnn...", ".....nnnnnnnnnnnnn"];
const DROP = ["v.", "v.", "u."];

// ---- the person, 14 × 23, front view turned a little to the right, in an
// autumn coat. The badge (p, a little P at its middle) is in the hand or on
// the lapel. Frames: 0–3 walk, 4 jump, 5 stand, 6 the badge in the hand,
// 7 the hand raised, 8 pinning at the lapel, 9 the head bowed. 10 = 5.
const HEAD = [
  "....hhhhh.....",
  "...hhhhhhh....",
  "...hhsssss....",
  "...hsskssk....",
  "...hssssss....",
  "....sssss.....",
  ".....sss......",
];
const BOWED = [
  "..............",
  "....hhhhh.....",
  "...hhhhhhh....",
  "...hhhhhhh....",
  "...hhsssss....",
  "...hsskksk....",
  "....sssss.....",
];
// the coat: a collar and two lapels in its shade, buttons down the front
const TORSO = [
  "...JjJsJjJ....",
  "..JJjJjJjJJ...",
  "..JjJjJjJjJ...",
  "..JjJJjJJjJ...",
  "..JjJJJJJjJ...",
  "..JjJJjJJjJ...",
  "..sjJJJJJjs...",
  "...JJJjJJJ....",
  "...JJJJJJJ....",
  "..JJJJjJJJJ...",
];
const LEGS = {
  stand: ["....tt.tt.....", "....tt.tt.....", "....tt.tt.....", "....tt.tt.....", "....tt.tt.....", "...kkk.kkk...."],
  a: ["....tt.tt.....", "...tt...tt....", "...tt...tt....", "..tt.....tt...", "..tt.....tt...", ".kkk.....kkk.."],
  b: ["....tttt......", "....tttt......", ".....ttt......", ".....ttt......", ".....ttt......", ".....kkkk....."],
  jump: ["....tt.tt.....", "...tt...tt....", "..tt.....tt...", "..kk.....kk...", "..............", ".............."],
};
// The badge: a small purple flower, four petals round a pale middle.
const BADGE = [".p.", "pPp", ".p."];
// the hand with the badge: held low, raised, then at the lapel
const HANDS = {
  low: { badge: [8, 11], skin: [[7, 13], [8, 13], [9, 13]] },
  up: { badge: [9, 9], skin: [[9, 11], [10, 11], [10, 12]] },
  pin: { badge: [7, 8], skin: [[10, 10], [10, 11], [9, 11]] },
};
const body = (legs, o = {}) => {
  const rows = [...(o.head || HEAD), ...TORSO, ...LEGS[legs]];
  const hand = o.hand && HANDS[o.hand], [bx, by] = hand ? hand.badge : [7, 8];
  const g = rows.map((r) => [...r]);
  if (hand) for (const [x, y] of hand.skin) g[y][x] = "s";
  BADGE.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") g[by + y][bx + x] = ch; }));
  return g.map((r) => r.join(""));
};
const F = { jump: 4, stand: 5, hold: 6, raise: 7, pin: 8, bow: 9 };
const PERSON = [
  body("a"), body("stand"), body("b"), body("stand"), body("jump"), body("stand"),
  body("stand", { hand: "low" }), body("stand", { hand: "up" }), body("stand", { hand: "pin" }),
  body("stand", { head: BOWED }),
];
const PERSON_SNOW = snowTop(PERSON, { rel: true });

// ---- the doorway, 24 × 30: a stone frame, a wooden door standing open
function doorwayRows() {
  const g = grid(24, 30);
  for (let y = 0; y < 28; y++) hl(g, y < 2 ? 3 - y : 1, y < 2 ? 20 + y : 22, y, "W");
  for (let y = 4; y < 28; y++) hl(g, 4, 19, y, "I");
  hl(g, 6, 17, 3, "I");
  hl(g, 2, 21, 1, "w");
  for (const y of [6, 12, 18, 24]) { hl(g, 1, 3, y, "w"); hl(g, 20, 22, y + 2, "w"); }
  for (let y = 4; y < 28; y++) { hl(g, 4, 6, y, "E"); px(g, 7, y, "e"); }
  px(g, 6, 16, "y");
  hl(g, 0, 23, 28, "w"); hl(g, 0, 23, 29, "W");
  return out(g);
}
const DOORWAY = doorwayRows();
const DOORWAY_SNOW = snowTop([DOORWAY], { maxRow: 2, thick: 2 });

const ART = {
  plant: { frames: PLANT, pal: DP_PAL },
  snowAll: { frames: SNOW_ALL, ring: false },
  snowRock: { frames: SNOW_LEFT, ring: false },
  frost: { frames: FROST, ring: false },
  drops: { frames: DROPS, ring: false },
  cloud: { frames: [CLOUD], pal: DP_PAL, ring: false },
  shadow: { frames: [SHADOW], pal: DP_PAL, ring: false },
  wisp: { frames: [WISP], ring: false },
  drop: { frames: [DROP], ring: false },
  person: { frames: PERSON, pal: DP_PAL },
  personSnow: { frames: PERSON_SNOW, ring: false },
  doorway: { frames: [DOORWAY], pal: DP_PAL },
  doorwaySnow: { frames: DOORWAY_SNOW, ring: false },
};
const sprites = lazyArt(ART);

// ---- the plan of one sequence (pure)
// How far the plant has come: [small hours, dawn, morning, afternoon, dusk, evening]
const COURSE = {
  wet: [1, 2, 3, 4, 4, 4],
  fog: [0, 1, 2, 4, 4, 4],
  grey: [0, 1, 2, 4, 4, 4],
  frozen: [0, 0, 1, 3, 4, 4],
  dry: [0, 0, 0, 2, 4, 4],
};
function skyClass(ctx) {
  const f = ctx.family;
  if (f === "rain" || f === "storm") return "wet";
  if (f === "snow" || ctx.band === "freezing") return "frozen";
  if (f === "fog") return "fog";
  if (f === "clear" || ctx.condition === "windy" || ctx.condition === "windy-variant") return "dry";
  return "grey";
}
// The water seen at a time: rain, mist, melt, cloud, dew, or none
function waterOf(sky, col) {
  if (sky === "wet") return "rain";
  if (sky === "fog") return "mist";
  if (sky === "frozen") return col >= 2 ? "melt" : "none";
  if (col === 3 || (col === 2 && sky === "grey")) return "cloud";
  if (col === 1 || col >= 4) return "dew";
  return "none";
}
const SCENE = ["before", "dew", "water", "water", "green", "night"];
function plan(ctx) {
  const c = ctx || {}, col = cell(c), sky = skyClass(c);
  const lead = c.part === "lead", dark = c.phase === "night";
  return {
    scene: lead ? (dark ? "ledge" : "pin") : SCENE[col],
    stage: lead ? 0 : COURSE[sky][col],
    water: lead ? "none" : waterOf(sky, col),
    cover: c.family === "snow" ? "snow" : c.band === "freezing" && c.family !== "rain" && c.family !== "storm" ? "frost" : null,
    pin: lead && !dark,
    pass: !lead && c.phase === "dusk",
    evening: col === 5,
  };
}

// ---- the plant's decoration (one for the window)
const PL_W = (PW + 2) * 2, PL_H = (PH + 2) * 2;
const CLOUD_UP = 12; // how far the cloud and the drops reach above the box
function drawPlant(box) {
  const S = sprites(), d = box.data, f = d.f;
  let h = frameHtml(S.plant, f, 0, 0, { attrs: "data-plant" });
  if (d.cover === "snow") h += f < 3 ? frameHtml(S.snowAll, f, 0, 0, { attrs: "data-snow" }) : frameHtml(S.snowRock, f, 0, 0, { attrs: "data-snow" });
  if (d.cover === "frost" && f < 3) h += frameHtml(S.frost, f, 0, 0, { attrs: "data-frost" });
  if (d.drops) h += frameHtml(S.drops, f, 0, 0, { attrs: "data-drops" });
  box.el.innerHTML = h;
  box.el.dataset.frame = f;
  if (f === 0 && d.wind >= 2) sway(box.el.firstChild, d.wind, { k: 0.12, origin: "50% 100%" });
}
const fadeIn900 = (box) => fadeIn(box, 900);
// → the decoration, or null without any card (then the plant stands at the bottom of the screen)
function ledge(run, st, data) {
  if (st.plant && !st.plant.dead) { Object.assign(st.plant.data, data, { f: st.plant.data.f }); DECOR.redraw(st.plant); return st.plant; }
  const cards = DECOR.forDecor(run.owner);
  if (!cards.length) return null;
  const c = pickCard(cards, 200, { own: ownCard(run), room: PL_H + CLOUD_UP }) || pickCard(cards, PL_W + 12, { room: PL_H }) || cards[0];
  const el = c.el;
  st.plant = run.decorate({
    id: "ramonda", zone: "centre-top", at: 0.62, w: PL_W, h: PL_H, inset: 8, sink: 2, reach: { t: CLOUD_UP, l: 0, r: 0 },
    data: { ...data },
    pick: (cs, d) => { const on = cs.filter((k) => k.el === el); return on.length ? on : cs.slice(0, 1); },
    draw: drawPlant,
    grow: fadeIn900,
  });
  return st.plant.dead ? null : st.plant;
}

// ---- water on the plant
// drops falling onto the rosette from y0 (px above the box)
function fallingDrops(run, d, n, y0, gap = 180) {
  const sp = sprites().drop;
  for (const b of boxesOf(d)) for (let i = 0; i < n; i++) {
    const e = frameEl(sp, 0, 14 + ((i * 29) % (PL_W - 30)), y0, { attrs: "data-rain", style: "opacity:0" });
    b.el.appendChild(e);
    const fall = 22 + ((i * 7) % 14) - y0;
    run.fx(e, [{ transform: "translateY(0)", opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: `translateY(${fall}px)`, opacity: 0.9 }], { duration: 650, delay: i * gap, easing: "ease-in", fill: "both" }).finished.then(() => e.remove(), () => e.remove());
  }
}
// an element that drifts across the box and fades, then goes
function drift(run, box, el, x0, x1, ms, op, delay = 0) {
  box.el.appendChild(el);
  run.fx(el, [{ transform: `translateX(${x0}px)`, opacity: 0 }, { opacity: op, offset: 0.3 }, { opacity: op, offset: 0.7 }, { transform: `translateX(${x1}px)`, opacity: 0 }], { duration: ms, delay, easing: "linear", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
function water(run, d, kind) {
  const S = sprites();
  if (kind === "rain") fallingDrops(run, d, 14, -CLOUD_UP);
  if (kind === "melt") for (const b of boxesOf(d)) for (let i = 0; i < 6; i++) run.later(i * 500, () => puff(run, b.x + 12 + ((i * 23) % (PL_W - 24)), b.y + PL_H - 14, { parent: d.g, n: 2, spread: 4, colour: DP_PAL.v, dy: 12, ms: 700 }));
  if (kind === "mist") for (const b of boxesOf(d)) for (let i = 0; i < 3; i++) drift(run, b, frameEl(S.wisp, 0, 8 + i * 8, 6 + i * 11, { attrs: "data-mist" }), i % 2 ? 14 : -14, i % 2 ? -14 : 14, 4200, 0.75, i * 500);
  if (kind === "cloud") {
    for (const b of boxesOf(d)) {
      drift(run, b, frameEl(S.shadow, 0, 10, PL_H - 20, { attrs: "data-shade" }), -26, 26, 4600, 0.28);
      drift(run, b, frameEl(S.cloud, 0, 20, -CLOUD_UP, { attrs: "data-cloud" }), -22, 22, 4600, 0.95);
    }
    run.later(1500, () => { if (!d.dead) fallingDrops(run, d, 7, -4, 200); });
  }
}
// The plant comes on, one stage at a time, to goal. → false once the window ended
async function revive(run, d, D, goal, kind) {
  if (kind !== "none") {
    water(run, d, kind);
    if (!(await run.sleep(kind === "cloud" ? 2000 : 1100))) return false;
    d.data.drops = true;
    DECOR.redraw(d);
    if (!(await run.sleep(900))) return false;
  }
  while (!d.dead && d.data.f < goal) {
    const next = d.data.f + 1;
    diaryMark(D, "stage", next);
    if (kind === "rain" || kind === "melt") water(run, d, kind);
    if (!(await fadeFrame(run, d, next, 1000))) return false;
    if (!(await run.sleep(800))) return false;
  }
  return true;
}

// ---- the person
const WHO = { name: "person" }; // data-sf-actor
const UMBRELLA_AT = [6, -10];
function dressOf(run, look, walking) {
  const S = sprites();
  return (el) => LOOKS.dress(run, el, look, { umbrella: walking ? UMBRELLA_AT : null, strips: { snow: S.personSnow }, mouth: [12, 12] });
}
// The one pass at dusk: along the plant's card, a halt by it, the head bowed, on.
async function pass(run, st, D, look, side) {
  const S = sprites(), cards = DECOR.forPass(run.owner), b = firstBox(st.plant);
  const c = b && cards.find((k) => k.el === b.card.el);
  const k = c || pickCard(cards, 150, { room: 56 });
  const legs = k ? [cardLeg(k, side)] : null;
  await castPass(run, { side, legs, speed: 36, cycle: 720, stand: F.stand }, async (C) => {
    const a = C.actor(S.person, WHO.name, { dress: dressOf(run, look, true) });
    if (!legs) return C.stroll(a, side, 14000);
    const L = legs[0], at = c && b ? b.x + (side > 0 ? -12 : b.w + 12) : (L.x0 + L.x1) / 2;
    if (!(await C.drop(a, L, L.x0, side))) return;
    if (!(await C.walk(a, L, onLeg(L, at)))) return;
    diaryMark(D, "passed");
    C.pose(a, F.stand, side);
    if (!(await C.wait(700))) return;
    C.pose(a, F.bow);
    if (!(await C.wait(3200))) return;
    C.pose(a, F.stand);
    if (!(await C.wait(700))) return;
    if (!(await C.walk(a, L, L.x1))) return;
    await C.exit(a, side);
  });
}

// ---- the lead day: the badge pinned on in a doorway
const DOOR_W = 52, DOOR_H = 64;
function drawDoor(box) {
  const S = sprites();
  box.el.innerHTML = frameHtml(S.doorway, 0, 0, 0, { attrs: "data-doorway" }) + (box.data.snow ? frameHtml(S.doorwaySnow, 0, 0, 0) : "");
}
function doorway(run, st, snow) {
  if (st.door && !st.door.dead) { setDecor(st.door, "snow", snow); return st.door; }
  const cards = DECOR.forDecor(run.owner), b = firstBox(st.plant);
  const taken = b ? [b.card.el] : [];
  const c = pickCard(cards, DOOR_W + 24, { own: ownCard(run), avoid: taken, room: DOOR_H }) || pickCard(cards, 200, { room: DOOR_H });
  if (!c) return null;
  const el = c.el;
  st.door = run.decorate({
    id: "doorway", zone: "centre-top", at: 0.3, w: DOOR_W, h: DOOR_H, inset: 8, sink: 2,
    data: { snow },
    pick: (cs) => cs.filter((k) => k.el === el),
    draw: drawDoor,
    grow: fadeIn900,
  });
  return st.door.dead ? null : st.door;
}
async function pin(run, st, ctx, look) {
  const S = sprites(), snow = ctx.family === "snow";
  const d = doorway(run, st, snow), b = d && firstBox(d);
  const cards = DECOR.forPass(run.owner), c = b && cards.find((k) => k.el === b.card.el);
  const legs = c ? [cardLeg(c, 1, 8)] : null;
  if (!(await run.sleep(1200))) return;
  await castPass(run, { side: 1, legs, speed: 36, cycle: 720, stand: F.stand }, async (C) => {
    const a = C.actor(S.person, WHO.name, { dress: dressOf(run, look, false) });
    const x = legs ? b.x + b.w / 2 + 3 : innerWidth / 2;
    const y = legs ? legs[0].y - 2 : innerHeight - 2;
    if (legs) {
      a.el.style.opacity = "0";
      C.place(a, x, y, 1);
      C.pose(a, F.hold);
      if (!(await C.move(a.el, [C.at(a, x, y), C.at(a, x, y)].map((k, i) => ({ ...k, opacity: i })), 900))) return;
      a.el.style.opacity = "1";
    } else {
      const L = edgeLeg(1);
      C.place(a, L.x0, y, 1);
      if (!(await C.walk(a, L, x))) return;
    }
    for (const [f, ms] of [[F.hold, 1800], [F.raise, 1400], [F.pin, 2200]]) {
      C.pose(a, f, 1);
      if (!(await C.wait(ms))) return;
    }
    C.pose(a, F.stand, 1);
    st.pinned = true;
    if (!(await C.wait(4000))) return;
    if (legs) await C.move(a.el, [C.at(a, x, y), C.at(a, x, y)].map((k, i) => ({ ...k, opacity: 1 - i })), 900);
    else await C.walk(a, edgeLeg(1), edgeLeg(1).x1);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const P = plan(ctx), look = LOOKS.of(ctx), st = run.dp || (run.dp = { n: 0 });
  st.n++;
  const D = diaryOf(run, "dpSeen");
  // where the date left the plant; the first sight of a day starts it dried (the evening: green already)
  const seen = D.st.stage != null ? D.st.stage : P.evening ? P.stage : 0;
  const lead = ctx.part === "lead";
  const from = lead ? 0 : seen, goal = lead ? 0 : Math.max(P.stage, seen);
  if (!(await run.settle(1500))) return;
  const data = { f: from, cover: P.cover, wind: windOf(ctx), drops: from > 0 && (P.water === "rain" || P.water === "mist") };
  const d = ledge(run, st, data);
  if (d && d.data.f < from) { d.data.f = from; DECOR.redraw(d); }
  if (!lead) diaryMark(D, "stage", d ? d.data.f : goal);
  if (!d) {
    // no card at all: the plant at the bottom of the screen for this sequence
    const sp = sprites().plant, e = frameEl(sp, goal, 16, innerHeight - sp.h - 2, { attrs: 'data-sf-actor="ramonda" data-sf-fixed' });
    run.stage.appendChild(e);
    if (P.pin && !st.pinned) await pin(run, st, ctx, look);
    else await run.sleep(9000);
    e.remove();
    return;
  }
  if (lead) {
    if (P.pin && !st.pinned) await pin(run, st, ctx, look);
    else await run.sleep(9000);
    return;
  }
  if (!(await run.sleep(1600))) return;
  if (d.data.f < goal) {
    if (!(await revive(run, d, D, goal, P.water))) return;
  } else if (P.water === "rain" || (st.n % 3 === 1 && P.water !== "melt")) {
    // it stands as it came: a little water now and then
    if (P.water !== "none") {
      water(run, d, P.water);
      d.data.drops = true;
      DECOR.redraw(d);
    }
  }
  if (P.pass && d.data.f >= 3 && !D.st.passed) await pass(run, st, D, look, st.n % 2 ? 1 : -1);
  await run.sleep(7000);
}

defineSeason({
  id: "dan-primirja-rs",
  name: "Dan primirja",
  since: "0.3.4",
  aka: ["Дан примирја", "Dan primirja u Prvom svetskom ratu"],
  cultures: ["serbia"],
  date: DATE.fixed(11, 11),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "rainy", phase: "morning" },
    decor: { name: "the ramonda on its rock", id: "ramonda", min: 1 },
  },
  internals: { ART, PLANT, PERSON, DOORWAY, COURSE, F, plan, skyClass, waterOf },
});
