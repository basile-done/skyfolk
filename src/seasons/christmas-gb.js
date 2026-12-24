// christmas-gb: Christmas in the United Kingdom, 25–26 Dec (lead-up 24 Dec: the tree indoors, mince pies by day, a child hangs a long stocking by the fireplace at dusk and in the evening Father Christmas, in a long green fur-trimmed robe and a ring of holly, fills it; 25 Dec: the full stocking, two people pull crackers across the dinner table and paper crowns, a small gift and a slip fall out, the pudding carried in with a low blue flame, mince pies; 26 Dec: a slow day of crowns askew, leftovers and a walk)
//
// Every card is a room of the house. What the research records (its ids in
// the show's research notes): the cracker pulled by two across the dinner
// table, the crown, gift and slip in it (a1, the heart); tissue crowns, a
// little too big or too small (a2); the round dark pudding with holly and
// blue flames (a3); mince pies (a4); Father Christmas in a long hooded gown
// to the ankle with white fur and holly, a staff (a5); the tree (a7); turkey,
// potatoes and sprouts (a8); the stocking by the fireplace on the Eve (a9).
// The phases of the day, the leftovers and the walk on the 26th are the
// show's own. No church or crib, no broadcast, no real person, no flag, no
// drink, no brandy poured, no words on the slip, no sleigh or reindeer. The
// fireplace is cold. Nothing flashes: the cracker only comes apart, and the
// pudding's flame is a still blue glow under it.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, 24 Dec: small hours and morning the tree; afternoon mince pies
//     carried to the table; dusk the stocking hung; evening Father Christmas.
//   day, 25 Dec: small hours (still the Eve's night) Father Christmas; dawn
//     and morning the full stocking; afternoon the crackers; dusk the
//     pudding; evening the mince pies, crowns on.
//   day, 26 Dec: small hours the tree; dusk, evening, dawn and morning
//     leftovers; afternoon a walk. Crowns askew all day.
// Weather: indoor scenes take the indoor look. Father Christmas and the walk
// of the 26th wear the shared looks (umbrellas, snow on heads, a hurry, one
// slip on ice, breath, sweat, a glow at night and in fog); he puts the
// weather's things away at the fireplace. Snow on the tree in snowfall.

// ---- art
const XG_PAL = {
  ...PAL, 1: "#1f6b42", 2: "#14462b", 3: "#2b6b37", 4: "#4f9dff", 5: "#c4e4ff", 6: "#4a2414", 7: "#6a9e3a",
  p: "#a865d0", j: "#2f3e5c", m: "#d7a637", t: "#3a3a44", h: "#c9a063", i: "#b9bcc2", q: "#8a3f2a", c: "#b8613f", x: "#d08a2e", z: "#9a5c1e",
}; // 1 2 robe green and its shade, 3 holly leaf, 4 5 blue flame, 6 pudding, 7 sprout, p purple, j navy, m mustard, t trousers, h hair, i tin, q c brick, x z roast

// The two at the table, 14 × 22, facing right, the feet on the bottom row.
// Frames: walk 0–3, jump 4, slip 5, stand 6, sit 7, pull 8 (seated, the arm
// forward with its hand at column 12, row 10, the same for both, so a cracker
// lies level between them), reach 9 (standing, the same hand).
const STAND = 6, SIT = 7, PULL = 8, REACH = 9;
const HAND = [12, 10];
const FOOT = [[[4, 3, 2], [9, 10, 11]], [[5, 5, 5], [7, 7, 7]], [[5, 4, 3], [8, 9, 10]], [[6, 6, 6], [7, 8, 8]], [[3, 2, 1], [10, 11, 12]], [[2, 1, 0], [11, 12, 13]], [[5, 5, 5], [8, 8, 8]]];
function person(kid, pose, carry, crown, umb) {
  const g = grid(14, 22), [P, H, V] = pen(g);
  const seated = pose === SIT || pose === PULL;
  const top = (kid ? 7 : 3) + (seated ? (kid ? 1 : 2) : 0), neck = top + 5; // the head's top row, the shoulders'
  const hem = seated ? 17 : kid ? 16 : 15;
  H(4, 7, top, "H"); H(3, 8, top + 1, "H");
  H(3, 4, top + 2, "H"); H(5, 8, top + 2, "s");
  P(3, top + 3, "H"); H(4, 9, top + 3, "s"); P(8, top + 3, "k");
  H(4, 7, top + 4, "s");
  if (!kid) { P(3, top + 4, "H"); H(5, 8, top + 5, "s"); }
  H(4, 8, neck + (kid ? 0 : 1), "C");
  for (let y = neck + (kid ? 1 : 2); y <= hem; y++) H(3, 8, y, "C");
  // the legs
  if (seated) {
    H(4, 10, 18, "L"); V(10, 19, 20, "L"); V(9, 19, 20, "L"); H(9, 11, 21, "B");
  } else {
    const rows = 21 - hem, f = FOOT[pose === REACH ? STAND : pose];
    for (const leg of f) {
      for (let k = 0; k < rows - 1; k++) { const x = leg[Math.min(2, Math.floor((k * 3) / (rows - 1)))]; P(x, hem + 1 + k, "L"); P(x + 1, hem + 1 + k, "L"); }
      if (pose !== 4 && pose !== 5) { P(leg[2], 21, "B"); P(leg[2] + 1, 21, "B"); P(leg[2] + 2, 21, "B"); }
      else { P(leg[2], 20, "B"); P(leg[2] + 1, 20, "B"); }
    }
  }
  // the arms
  const sh = neck + 2;
  if (umb && pose !== SIT && pose !== PULL) { const hy = kid ? 15 : 12; line(g, 7, sh, 11, hy, "C"); line(g, 7, sh + 1, 11, hy + 1, "C"); P(11, hy, "s"); P(12, hy, "s"); } // the hand on the umbrella's shaft
  else if (pose === PULL || pose === REACH) { line(g, 7, sh, 11, HAND[1], "C"); line(g, 7, sh + 1, 11, HAND[1] + 1, "C"); P(12, HAND[1], "s"); P(11, HAND[1], "s"); }
  else if (carry) { H(6, 9, 15, "C"); H(5, 8, 14, "C"); P(10, 15, "s"); P(11, 15, "s"); } // held low, under the chin
  else if (pose === 4) { line(g, 4, sh, 1, sh - 3, "C"); P(1, sh - 4, "s"); line(g, 8, sh, 11, sh - 3, "C"); P(11, sh - 4, "s"); }
  else if (pose === 5) { line(g, 3, sh, 0, sh - 1, "C"); P(0, sh - 2, "s"); line(g, 8, sh, 12, sh - 1, "C"); P(12, sh - 2, "s"); }
  else {
    const swing = pose === 1 || pose === 3 ? 0 : pose === 0 || pose === 2 ? 1 : 0;
    line(g, 6, sh, 6 + swing * 2, sh + (kid ? 2 : 3), "D"); P(6 + swing * 2, sh + (kid ? 3 : 4), "s");
  }
  // a paper crown: the child's too big (down over the hair), the grown-up's too small (perched); askew: one side lower
  if (crown) {
    const [x0, x1, y0] = kid ? [2, 9, top - 1] : [4, 7, top - 2], low = (x) => (crown === "askew" && x < (x0 + x1) / 2 ? 1 : 0);
    for (let x = x0; x <= x1; x++) {
      if ((x - x0) % (kid ? 3 : 2) === 0 || x === x1) { P(x, y0 + low(x), "Q"); if (crown === "askew" && kid) P(x, y0 - 1 + low(x), "Q"); }
      P(x, y0 + 1 + low(x), "Q");
      if (kid) P(x, y0 + 2 + low(x), "Q");
    }
  }
  return out(g);
}
// H hair, C jumper, D the arm over it, L trousers, B shoes, Q the crown
const INKS = { child: { H: "a", C: "r", D: "d", L: "j", B: "k", Q: "y" }, grown: { H: "h", C: "u", D: "j", L: "t", B: "k", Q: "p" } };
const sheet = (who, carry, crown, umb) => tint(Array.from({ length: 10 }, (_, f) => person(who === "child", f, carry && f < 7, crown, umb)), INKS[who], true);
const CROWNS = { "": null, Crown: "on", Askew: "askew" };

// Father Christmas, 16 × 24, facing right: a ring of holly on white hair, a
// long white beard, a deep green gown to the ankle with white fur down the
// front, at the hem and the cuffs, the hood down on his back, a staff in the
// far hand. No jacket, belt or trousers. Frames: walk 0–3, jump 4, slip 5,
// stand 6, give 7.
function father(pose, umb) {
  const g = grid(16, 24), [P, H, V] = pen(g);
  // the ring of holly, then hair, face and beard
  P(6, 1, "3"); P(8, 1, "3"); P(10, 1, "3");
  H(5, 11, 2, "3"); P(6, 2, "r"); P(9, 2, "r");
  H(5, 8, 3, "n"); P(9, 3, "3"); P(10, 3, "r"); P(5, 3, "3");
  H(5, 7, 4, "n"); H(8, 10, 4, "s"); H(5, 7, 5, "n"); H(8, 11, 5, "s"); P(9, 4, "k");
  H(5, 6, 6, "n"); H(7, 11, 6, "n"); H(5, 11, 7, "n"); H(6, 12, 8, "n"); H(7, 11, 9, "n"); H(8, 11, 10, "n"); H(9, 10, 11, "n");
  // the hood down the back, edged with fur
  H(3, 4, 6, "1"); H(2, 4, 7, "1"); H(2, 4, 8, "1"); H(2, 4, 9, "2"); V(1, 7, 9, "n"); H(2, 3, 10, "n"); P(3, 5, "n"); P(2, 6, "n");
  // the gown
  for (let y = 8; y <= 21; y++) {
    const l = y < 14 ? 4 : y < 19 ? 3 : 2, r = y < 14 ? 11 : y < 19 ? 12 : 13;
    for (let x = l; x <= r; x++) if (g[y][x] === ".") P(x, y, "1");
    P(l, y, "2");
    if (y >= 11) P(y < 19 ? 9 : 10, y, "n");
  }
  H(2, 13, 22, "n");
  // feet under the hem
  const f = pose === 0 ? [4, 10] : pose === 2 ? [5, 9] : pose === 4 ? [] : pose === 5 ? [2, 12] : [5, 10];
  f.forEach((x) => H(x, x + 1, 23, "k"));
  // the staff in the far hand
  V(1, 11, 22, "b"); P(1, 10, "l"); P(2, 14, "s"); H(3, 4, 14, "1"); P(3, 14, "n");
  // the near arm: down, out with a small present, or forward to the umbrella's shaft
  if (umb && pose !== 7) { line(g, 7, 11, 12, 12, "2"); line(g, 8, 12, 12, 13, "2"); V(12, 12, 13, "n"); P(13, 12, "s"); P(14, 12, "s"); }
  else if (pose === 7) { H(8, 12, 12, "1"); H(8, 12, 13, "2"); V(13, 12, 13, "n"); P(14, 12, "s"); P(15, 12, "s"); }
  else { const s = pose === 0 ? 1 : pose === 2 ? -1 : 0; line(g, 7, 11, 8 + s, 14, "2"); line(g, 8, 11, 9 + s, 14, "2"); H(8 + s, 9 + s, 15, "n"); P(9 + s, 16, "s"); }
  return out(g);
}
const FATHER = Array.from({ length: 8 }, (_, f) => father(f));
const FATHER_UMB = Array.from({ length: 8 }, (_, f) => father(f, true));

// The dinner table, 44 × 16, a chair at each end: the cloth only (0), the
// turkey with potatoes and sprouts (1), the pudding with holly and its blue
// flame (2), a plate of mince pies (3), leftovers (4), the dinner after the
// crackers: a small toy and a blank slip on the cloth (5).
const CHAIR = ["bb......", "bb......", "bb......", "bb......", "bb......", "bb......", "bb......", "bb......", "bbbbbbbb", "a......a", "a......a", "a......a"];
const CLOTH = ["nnnnnnnnnnnnnnnnnn", "nwwwwwwwwwwwwwwwwn", "nwrwwwrwwwrwwwrwwn", ".wwwwwwwwwwwwwwww.", "..b............b..", "..b............b.."];
const TURKEY = ["....xxxxx.....", "..xxxxxxxxxxn.", "7.xzxxxxxxzxn.", "y7xxzzzzzzxx7y", "iiiiiiiiiiiiii"];
const PUDDING = ["....3r3....", "...33r33...", "...66666...", "..66a6666..", ".466666664.", ".54a6666a5.", ".445666544.", "nnnnnnnnnnn"];
const PIES = ["....lll....", "...llnll...", "...bbbbb...", ".lll...lll.", "llnll.llnll", "bbbbb.bbbbb", "iiiiiiiiiii"];
const LEFTOVERS = ["...w........", "...w.xx.....", "..zxxxxz..7.", ".zzzzzzzz7y7", "iiiiiiiiiiii"];
const TOY = [".y..", "uyuu", "uyuu"], SLIP = ["nnnn", "wwww"];
const BASE = stamp(stamp(stamp(blank(44, 16), CHAIR, 1, 4), mirror(CHAIR), 35, 4), CLOTH, 13, 10);
const onCloth = (rows) => stamp(BASE, rows, 22 - Math.floor(rows[0].length / 2), 10 - rows.length);
const TABLE = [BASE, onCloth(TURKEY), onCloth(PUDDING), onCloth(PIES), onCloth(LEFTOVERS), stamp(stamp(onCloth(TURKEY), TOY, 13, 7), SLIP, 28, 8)];
// The cold fireplace with its mantel, 22 × 20, the long stocking at its near
// end: bare (0), hung (1), filled: a toy and an orange at its top (2).
const HEARTH = (() => {
  const g = grid(22, 20), [P, H, V] = pen(g);
  H(2, 21, 3, "a"); H(2, 21, 4, "b");
  for (let y = 5; y <= 18; y++) for (let x = 5; x <= 20; x++) P(x, y, y % 3 === 0 || (x + (Math.floor(y / 3) % 2) * 2) % 5 === 0 ? "q" : "c");
  for (let y = 9; y <= 18; y++) H(9, 17, y, "k");
  H(8, 18, 8, "a"); H(10, 16, 17, "a"); H(11, 15, 16, "b"); P(10, 17, "l"); P(16, 17, "l");
  H(3, 21, 19, "i");
  return out(g);
})();
const SOCK = ["nnnn..", "nnnn..", ".rrr..", ".rrr..", ".eee..", ".rrr..", ".rrr..", ".eee..", "rrrr..", "rrr..."];
const FULL = ["y..u", "yu7u"];
const HEARTHS = [HEARTH, stamp(HEARTH, SOCK, 1, 5), stamp(stamp(HEARTH, stamp(SOCK, ["rrrr", "rrrr"], 1, 6), 1, 5), FULL, 1, 3)];
// The crackers, each half 9 × 5 held by its end: whole and torn, red then
// green. Outlined here, all round but the inner end, so that the two halves
// read as one cracker until they part.
const HALF = ["X.X......", "XXX.XXXXX", ".XXXXXXyy", "XXX.XXXXX", "X.X......"];
const TORN = ["X.X......", "XXX.XXX.X", ".XXXXXXy.", "XXX.XXXX.", "X.X......"];
const half = (rows, ink) => {
  const art = rows.map((r) => r.replace(/X/g, ink)), at = (x, y) => (art[y] && art[y][x]) || ".";
  return Array.from({ length: rows.length + 2 }, (_, y) => Array.from({ length: rows[0].length + 1 }, (_, x) => {
    const c = at(x - 1, y - 1);
    return c !== "." ? c : [at(x - 2, y - 1), at(x, y - 1), at(x - 1, y - 2), at(x - 1, y)].some((n) => n !== ".") && x <= rows[0].length ? "k" : ".";
  }).join(""));
};
const CRACKER = [half(HALF, "r"), half(HALF, "e"), half(TORN, "r"), half(TORN, "e")];
// Falling from the cracker: a folded crown, a small toy, a blank slip. Carried: the pudding, a plate of pies or leftovers, the stocking.
const CROWN = [["y..yy..y", "yyyyyyyy"], ["p..pp..p", "pppppppp"]];
const PLATE_PIES = [".lll...lll.", "llnll.llnll", "bbbbb.bbbbb", "iiiiiiiiiii"];
const PLATE_LEFT = ["...zxx....", "..zzzzz77.", "iiiiiiiiii"];

const XG = (frames, o = {}) => ({ frames, pal: XG_PAL, ...o });
const snowOf = (frames) => XG(snowTop(frames, { rel: true }), { ring: false });
const PEOPLE = Object.fromEntries(["grown", "child"].flatMap((who) => Object.entries(CROWNS).flatMap(([k, crown]) => [[who + k, sheet(who, false, crown)], [`${who}${k}Carry`, sheet(who, true, crown)], [`${who}${k}Umb`, sheet(who, false, crown, true)]])));
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [k, XG(f)])),
  grownAskewSnow: snowOf(PEOPLE.grownAskew), childAskewSnow: snowOf(PEOPLE.childAskew),
  father: XG(FATHER), fatherSnow: snowOf(FATHER), fatherUmb: XG(FATHER_UMB),
  table: XG(TABLE), hearth: XG(HEARTHS), cracker: XG(CRACKER, { ring: false }), crown: XG(CROWN), toy: XG([TOY]), slip: XG([SLIP]),
  pudding: XG([PUDDING]), pies: XG([PLATE_PIES]), leftovers: XG([PLATE_LEFT]), sock: XG([SOCK.map((r) => r.slice(0, 4))]),
};
const sprites = lazyArt(ART);
// The tree: no topper (none is recorded for Britain), small electric lights, ornaments.
const XG_TREE = { topper: "none", lightColours: ["y", "#fff1c0", "r"], baubles: ["r", "y", "u"] };

// ---- the plan (pure; the unit tests pin it down)
// table, hearth: the frame as the sequence starts (null: not there). crown:
// what is on the heads as they come in ("", "Crown", "Askew").
function plan(ctx) {
  const eve = evening(ctx), small = smallHours(ctx), dusk = ctx.phase === "dusk", noonish = ctx.phase === "afternoon";
  const P = (scene, o = {}) => ({ scene, table: null, hearth: null, crown: "", ...o });
  const second = (ctx.part === "day" && ctx.dayIndex > 0) || ctx.part === "after";
  if (second) {
    const crown = "Askew";
    if (small) return P("tree", { crown });
    return noonish ? P("walk", { crown }) : P("leftovers", { table: 0, crown });
  }
  if (ctx.part === "lead") {
    const theEve = !(ctx.daysToDay >= 2);
    if (!theEve || small) return P("tree", theEve ? { hearth: 0 } : {});
    if (dusk) return P("hang", { hearth: 0 });
    if (eve) return P("visit", { hearth: 1 });
    return noonish ? P("pies", { table: 0, hearth: 0 }) : P("tree", { hearth: 0 });
  }
  if (small) return P("visit", { hearth: 1 });
  if (dusk) return P("pudding", { table: 0, hearth: 2, crown: "Crown" });
  if (eve) return P("evening", { table: 3, hearth: 2, crown: "Crown" });
  return noonish ? P("cracker", { table: 1, hearth: 2 }) : P("stocking", { hearth: 2 });
}

// ---- the scenery: the tree, the fireplace and the table, each on a card of its own where there are enough
function place(run, id, sp, f, avoid, minW) {
  const D = (run.xgD = run.xgD || {}), old = D[id];
  if (old && !old.dead) { propSet(run, old, { f }, false); return old; }
  const all = upperCards(DECOR.forDecor(run.owner), minW, 0.9), free = all.filter((c) => !avoid.includes(c.el));
  const c = blankFirst([...free.filter((k) => k.room >= 48), ...free.filter((k) => k.room < 48)], { w: sp.w, up: sp.h - 2 })[0] || all[0];
  if (!c) return null;
  return (D[id] = run.decorate({
    id, zone: "top-left", w: sp.w, h: sp.h, inset: 6, sink: 2, data: { el: c.el, f },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const k = box.data.f;
      // the pudding's flame: a small, still blue glow, low over the cloth
      const flame = id === "table" && k === 2 ? steadyGlowHtml(26, box.w / 2, box.h - 16, { opacity: 0.55, bg: "radial-gradient(circle, rgba(90,160,255,.8), rgba(90,160,255,0) 65%)" }) : "";
      box.el.innerHTML = flame + frameHtml(sp, k, 0, 0, { foot: true, attrs: `data-thing="${id}" data-frame="${k}"` });
    },
    grow: fadeIn,
  }));
}
const setThing = (run, id, f) => propSet(run, run.xgD && run.xgD[id], { f });
function scenery(run, ctx, p) {
  const S = sprites(), tree = treeOn(run, XG_TREE), taken = tree ? [tree.data.el] : [];
  const hearth = p.hearth == null ? null : place(run, "hearth", S.hearth, p.hearth, taken, 90);
  if (hearth) taken.push(hearth.data.el);
  const table = p.table == null ? null : place(run, "table", S.table, p.table, taken, 110);
  return { tree, hearth, table };
}

// ---- the people
const FIT = {
  grown: { name: "grown", umbrella: [8, -12], mouth: [6, 16], glow: 80, speed: 56 },
  child: { name: "child", umbrella: [8, -6], mouth: [6, 24], glow: 70 },
  father: { name: "father-christmas", umbrella: [12, -12], mouth: [8, 12], glow: 96 },
};
// (the umbrella's shaft ends in the forward hand and stands in front of the face, never across it)
// Where a carried thing sits (its corner in the figure's box).
const HOLD = { pudding: [20, 16], pies: [18, 24], leftovers: [18, 24], sock: [20, 26], toy: [20, 24] };
const HELD_UP = [24, 16]; // at the raised hand
function member(run, C, look, who, crown, prop) {
  const S = sprites(), f = FIT[who], key = (who === "father" ? "father" : who + crown) + (look.acc === "umbrella" ? "Umb" : prop ? "Carry" : "");
  const snow = S[who === "father" ? "fatherSnow" : `${who}${crown}Snow`];
  const a = C.actor(S[key], f.name, {
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: snow && { snow }, glow: f.glow, mouth: f.mouth });
      if (prop) run.wear(el, S[prop], HOLD[prop][0], HOLD[prop][1], "prop");
    },
  });
  return { who, a };
}
// The cast walks over the cards to the thing `decor` and does `beat` there.
// cast: [[who, carried], …], the first leads. beat(M, at) gets the members and
// at = { x (the middle of the thing), y, d, met (the thing is really there) }.
// spots(x, d): where each stands. Without two cards they stroll along the
// bottom edge and the beat plays in the middle. → true when played to the end.
async function visit(run, ctx, p, o) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx, { indoor: !o.outdoor }), side = o.side || run.xgSide, k = look.hurry ? LOOKS.HURRY : 1;
  const room = S.grown.h + 4, cards = DECOR.forPass(run.owner).filter((c) => c.room >= room);
  const box = o.decor && firstBox(o.decor);
  const legs = routeVia(run, { cards, side, max: 4, want: box ? new Set([box.card.el]) : undefined }) || null;
  return castPass(run, { side, cards, legs, speed: (o.speed || 58) * k, cycle: 520 / k, stand: STAND }, async (C, L) => {
    const M = o.cast.map(([who, prop]) => member(run, C, look, who, p.crown, prop));
    const stops = [];
    if (o.beat) {
      const found = L && box ? legOnCard(L, box.card.el) : -1;
      const j = found >= 0 ? found : L ? Math.min(1, L.length - 1) : 0;
      const g = L ? L[j] : edgeLeg(side, 24), d = legDir(g), x = found >= 0 ? box.x + box.w / 2 : L ? (g.x0 + g.x1) / 2 : innerWidth / 2;
      const spots = o.spots(x, d, found >= 0 ? box : null);
      if (L) stretchLeg(g, d > 0 ? Math.min(...spots) : Math.max(...spots), d > 0 ? Math.max(...spots) : Math.min(...spots), 16);
      stops.push({
        leg: j, x: onLeg(g, spots[0]), spots: spots.map((s) => ({ leg: j, x: onLeg(g, s) })),
        indoor: !!o.decor, action: () => o.beat(C, M, { x, y: g.y, d, met: found >= 0 }), // the walk's stop stays out of doors
      });
    }
    return groupPass(C, L, M, {
      side, gap: o.gap || 30, stops, stand: STAND, edge: 24, ready: () => {},
      arrive: (m, s, g) => C.pose(m.a, STAND, Math.sign((s.spots.length > 1 ? (s.spots[0].x + s.spots[1].x) / 2 : s.x + legDir(g)) - m.a.x) || 1),
      slip: look.slip && { who: (m) => m.who !== "child", frame: 5 },
    });
  });
}
// The two ends of the table: the leader goes to the far one.
const ends = (x, d) => [x + d * 28, x - d * 28];
// Both stand beside a thing, the leader nearest.
const beside = (x, d, box) => { const e = box ? box.w / 2 : 20; return [x - d * (e + 12), x - d * (e + 40)]; };
// Sit at the two ends, facing each other; where the route missed the table
// (no chairs to sit on) they stand.
const sit = (C, M, at) => M.forEach((m) => C.pose(m.a, at.met ? SIT : STAND, Math.sign(at.x - m.a.x) || 1));
// What was carried to the table is set down there; with no table it stays in the hands.
const setDown = (C, m, at, sheetName, frame, run) => {
  if (!at.met) return;
  propDrop(m.a);
  C.swap(m.a, sprites()[sheetName]);
  setThing(run, "table", frame);
};
const dressSheet = (C, m, crown) => { const sp = sprites()[m.who + crown]; C.swap(m.a, sp); };

// ---- one cracker: held between them, a tug one way and the other, it comes
// apart; the toy and the slip drop to the cloth, the crown goes to `wearer`.
async function crack(run, C, M, at, colour, wearer, toyOut) {
  const S = sprites();
  const halves = (f) => M.map((m) => wearFrame(m.a.el, S.cracker, 24, 16, "cracker", f));
  const drop = () => M.forEach((m) => m.a.el.querySelectorAll('[data-look="cracker"]').forEach((e) => e.remove()));
  M.forEach((m) => C.pose(m.a, at.met ? PULL : REACH));
  halves(colour);
  if (!(await C.wait(900))) return false;
  const home = M.map((m) => m.a.x), slide = (xs, ms) => Promise.all(M.map((m, i) => { const x0 = m.a.x; m.a.x = xs[i]; return C.move(m.a.el, [C.at(m.a, x0, m.a.y), C.at(m.a, xs[i], m.a.y)], ms, "ease-in-out"); })).then((r) => r.every(Boolean));
  for (const dx of [4, -4, 4, -4, 0]) if (!(await slide(home.map((x) => x + dx), 190))) return false;
  if (!(await slide(M.map((m, i) => home[i] - m.a.d * 7), 220))) return false;
  drop();
  halves(colour + 2);
  const from = { x: at.x, y: at.y - 20 }, head = { x: wearer.a.x, y: wearer.a.y - (wearer.who === "child" ? 24 : 32) };
  const fall = [C.toss(S.crown, colour, from, head, 22, 800)];
  if (toyOut) fall.push(C.toss(S.toy, 0, from, { x: at.x - 18, y: at.y - 12 }, 16, 650), C.toss(S.slip, 0, from, { x: at.x + 16, y: at.y - 12 }, 26, 900, { spin: 360 }));
  if (!(await Promise.all(fall)).every(Boolean)) return false;
  dressSheet(C, wearer, "Crown");
  if (toyOut && at.met) setThing(run, "table", 5);
  if (!(await C.wait(900))) return false;
  drop();
  sit(C, M, at);
  return slide(home, 260);
}

// ---- the scenes
const SCENES = {
  // the two walk to the tree and look at it
  tree: (run, ctx, p, sc) => visit(run, ctx, p, {
    cast: [["grown"], ["child"]], decor: sc.tree, spots: beside,
    beat: async (C, M, at) => { M.forEach((m) => C.pose(m.a, STAND, at.d)); if (!(await C.wait(1400))) return false; C.pose(M[1].a, REACH, at.d); return C.wait(1600); },
  }),
  pies: (run, ctx, p, sc) => {
    setThing(run, "table", 0);
    return visit(run, ctx, p, {
      cast: [["grown", "pies"], ["child"]], decor: sc.table, spots: ends,
      beat: async (C, M, at) => { setDown(C, M[0], at, "grown", 3, run); sit(C, M, at); return C.wait(3500); },
    });
  },
  hang: (run, ctx, p, sc) => {
    setThing(run, "hearth", 0);
    return visit(run, ctx, p, {
      side: 1, cast: [["child", "sock"], ["grown"]], decor: sc.hearth, spots: (x, d, box) => { const n = box ? x - box.w / 2 : x; return [n - 6, n - 38]; },
      beat: async (C, M, at) => {
        const a = M[0].a;
        C.pose(a, REACH, 1);
        C.swap(a, sprites().child);
        if (!(await C.wait(900))) return false;
        propDrop(a);
        if (at.met) setThing(run, "hearth", 1);
        C.pose(a, REACH, 1);
        if (!(await C.wait(1200))) return false;
        C.pose(a, STAND, 1);
        return C.wait(1200);
      },
    });
  },
  // Father Christmas comes by himself, in the weather, and fills the stocking
  visit: (run, ctx, p, sc) => {
    setThing(run, "hearth", 1);
    return visit(run, ctx, p, {
      side: 1, outdoor: true, speed: 46, cast: [["father"]], decor: sc.hearth, spots: (x, d, box) => [(box ? x - box.w / 2 : x) - 9],
      beat: async (C, M, at) => {
        const a = M[0].a;
        if (!(await C.wait(500))) return false;
        const wet = LOOKS.of(ctx).acc === "umbrella";
        if (wet) C.swap(a, sprites().father); // the umbrella is put away: the arm comes down
        C.pose(a, 7, 1);
        const toy = run.wear(a.el, sprites().toy, 30, 22, "toy");
        if (!(await C.wait(1300))) return false;
        toy.remove();
        if (at.met) setThing(run, "hearth", 2);
        if (!(await C.wait(900))) return false;
        C.pose(a, STAND, 1);
        if (!(await C.wait(1400))) return false;
        if (wet) C.swap(a, sprites().fatherUmb);
        return true;
      },
    });
  },
  stocking: (run, ctx, p, sc) => visit(run, ctx, p, {
    side: 1, cast: [["child"], ["grown"]], decor: sc.hearth, spots: (x, d, box) => { const n = box ? x - box.w / 2 : x; return [n - 6, n - 40]; },
    beat: async (C, M) => {
      const a = M[0].a;
      C.pose(a, REACH, 1);
      if (!(await C.wait(1200))) return false;
      const toy = run.wear(a.el, sprites().toy, HELD_UP[0], HELD_UP[1], "prop");
      if (!(await C.wait(2000))) return false;
      toy.remove();
      C.swap(a, sprites().childCarry);
      run.wear(a.el, sprites().toy, HOLD.toy[0], HOLD.toy[1], "prop");
      C.pose(a, STAND, 1);
      return C.wait(500);
    },
  }),
  cracker: (run, ctx, p, sc) => {
    setThing(run, "table", 1);
    return visit(run, ctx, p, {
      cast: [["child"], ["grown"]], decor: sc.table, spots: ends,
      beat: async (C, M, at) => {
        sit(C, M, at);
        if (!(await C.wait(700))) return false;
        if (!(await crack(run, C, M, at, 0, M[0], true))) return false;
        if (!(await C.wait(700))) return false;
        if (!(await crack(run, C, M, at, 1, M[1], false))) return false;
        return C.wait(3000);
      },
    });
  },
  pudding: (run, ctx, p, sc) => {
    setThing(run, "table", 0);
    return visit(run, ctx, p, {
      speed: 50, gap: 60, cast: [["child"], ["grown", "pudding"]], decor: sc.table, spots: ends,
      beat: async (C, M, at) => {
        const [child, grown] = M;
        sit(C, [child], at);
        if (!(await C.wait(600))) return false;
        setDown(C, grown, at, "grownCrown", 2, run);
        sit(C, M, at);
        return C.wait(5000);
      },
    });
  },
  evening: (run, ctx, p, sc) => visit(run, ctx, p, {
    cast: [["child"], ["grown"]], decor: sc.table, spots: ends,
    beat: async (C, M, at) => { sit(C, M, at); if (!(await C.wait(3000))) return false; C.pose(M[0].a, at.met ? PULL : REACH); if (!(await C.wait(1500))) return false; sit(C, M, at); return C.wait(3000); },
  }),
  leftovers: (run, ctx, p, sc) => {
    setThing(run, "table", 0);
    return visit(run, ctx, p, {
      speed: 40, cast: [["grown", "leftovers"], ["child"]], decor: sc.table, spots: ends,
      beat: async (C, M, at) => { setDown(C, M[0], at, "grownAskew", 4, run); sit(C, M, at); return C.wait(6000); },
    });
  },
  // a slow walk in the real weather, with a stop to look about
  walk: (run, ctx, p) => visit(run, ctx, p, {
    outdoor: true, speed: 40, cast: [["grown"], ["child"]], decor: null,
    spots: (x, d) => [x + d * 16, x - d * 16],
    beat: async (C, M, at) => { M.forEach((m) => C.pose(m.a, STAND, at.d)); if (!(await C.wait(900))) return false; C.pose(M[1].a, REACH, at.d); return C.wait(1500); },
  }),
};

// ---- one sequence
async function christmasGb(run, ctx) {
  run.xgSide = -(run.xgSide || -1); // alternate the side
  const p = plan(ctx);
  if (!(await run.settle(1500))) return;
  const sc = scenery(run, ctx, p);
  await SCENES[p.scene](run, ctx, p, sc);
  await run.sleep(1400);
}

defineSeason({
  id: "christmas-gb",
  name: "Christmas (United Kingdom)",
  since: "0.3.4",
  cultures: ["uk"],
  date: DATE.fixed(12, 25, 12, 26),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: christmasGb,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the dinner table", id: "table", min: 1 },
  },
  internals: { ART, XG_PAL, XG_TREE, PEOPLE, FATHER, TABLE, HEARTHS, CRACKER, PUDDING, STAND, SIT, PULL, REACH, HAND, person, father, plan, sprites },
});
