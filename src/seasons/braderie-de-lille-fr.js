// braderie-de-lille-fr: the Braderie de Lille, the first weekend of September: chalk marks and boxes on the Friday, a pavement stall all Saturday and through the night, and by Sunday afternoon a heap of black mussel shells taller than the diners, while a bargain hunter carries off far too much
//
// The street market of Lille (research braderie-de-lille): stalls of old
// things on the pavements from Saturday morning to Sunday evening without a
// break, mussels and chips, and the empty shells heaped outside a restaurant
// door. Original characters: the bargain hunter (auburn bun, mustard coat), a
// stallholder, a cook and two diners. No sign, brand, letter, flag or stand;
// no drink. The story, by part and phase (sceneOf(); the unit tests pin it):
//   Friday: a quiet pavement (small hours), chalk marks and boxes carried out
//     (dawn to afternoon), a first stall by lamplight (dusk, evening);
//   Saturday: the keenest before light (small hours, dawn), a bargain and a
//     floor lamp carried off (morning), mussels, chips and the first shells
//     (afternoon), the stalls by lamplight (dusk, evening);
//   Sunday: still lamplit (small hours), a chair and a birdcage more (dawn,
//     morning), the heap taller than the diners (afternoon), the stall packed
//     up (dusk), the walk home past the heap (evening).
// Weather (plan()): plastic sheets, a parasol over the diners and a lampshade
// for a hat in rain, pages
// and the tablecloth in wind, a parasol and waiting chips in heat.

// ---- art
// Q q mustard coat, T teal, G grey hair, K shell black, B shell sheen,
// P pearl (inside a shell), D door green, M pink chalk, t stone, x steel, O mussel flesh
const BL_PAL = {
  ...PAL, Q: "#e0a31d", q: "#a87410", T: "#1f7f78", G: "#a9adb3", K: "#141a30", B: "#4b6496", P: "#bfd0ee",
  D: "#245c46", M: "#e8559a", t: "#b7b0a4", x: "#9aa3ad", O: "#f08a2c",
};

// people, 14 × 22: capitals H hair, C coat, F coat shade, L trousers, A apron
const HEAD = ["....HH........", "...HHHHHHH....", "..HHHHHHHHH...", "..HHHHssssH...", "..HHHsksks....", "...HHsssss....", "....Hssss.....", "......ss......"];
const HEAD_UP = ["....HH........", "...HHHHHHH....", "..HHHHsksk....", "..HHHsssss....", "..HHHsssss....", "...HHssss.....", "....Hss.......", "......ss......"];
const TORSO = ["....CCCCCC....", "....CCFCCC....", "....CCFCCC....", "....CCFCCC....", "....CCFCCC....", "....CCFCCC....", "....CCCCCC....", "....CCCCCC...."];
const L3 = [[3, 1, "C"], [3, 2, "C"], [3, 3, "C"], [3, 4, "s"]];
const R3 = [[10, 1, "C"], [10, 2, "C"], [10, 3, "C"], [10, 4, "s"]];
const ARMS = {
  down: [...L3, ...R3],
  carry: [...L3, [10, 1, "C"], [11, 2, "C"], [12, 2, "C"], [13, 2, "s"]],
  shrug: [[3, 2, "C"], [2, 2, "C"], [1, 1, "C"], [1, 0, "s"], [10, 2, "C"], [11, 2, "C"], [12, 1, "C"], [12, 0, "s"]],
  smile: [...L3, [10, 1, "C"], [11, 0, "C"], [12, -1, "C"], [12, -2, "s"]],
  up: [[3, 1, "C"], [2, 0, "C"], [1, -1, "C"], [1, -2, "s"], [10, 1, "C"], [11, 0, "C"], [12, -1, "C"], [12, -2, "s"]],
  wide: [[3, 1, "C"], [2, 2, "C"], [1, 3, "s"], [10, 1, "C"], [11, 2, "C"], [12, 3, "s"]],
  reach: [...L3, [10, 1, "C"], [11, 2, "C"], [12, 3, "C"], [13, 4, "s"]],
};
function legs(feet) {
  const g = grid(14, 6), tuck = feet === "tuck", n = tuck ? 3 : 5;
  hl(g, 5, 9, 0, "L");
  [5, 8].forEach((h, k) => {
    const f = tuck ? h + (k ? 1 : -1) : feet[k];
    for (let y = 1; y < n; y++) { const x = Math.round(h + ((f - h) * y) / (n - 1)); hl(g, x, x + 1, y, "L"); }
    hl(g, f, f + 2, n, "k");
  });
  return out(g);
}
const FEET = { a: [3, 10], p: [6, 7], b: [4, 9], s: [1, 11] };
const figure = (arm, feet, head = HEAD, apron = false, lean = 0) => {
  const upper = dots([...head, ...TORSO], ARMS[arm], 0, 8);
  if (apron) for (let y = 10; y < 16; y++) upper[y] = upper[y].slice(0, 5) + upper[y].slice(5, 10).replace(/[CF]/g, "A") + upper[y].slice(10);
  const bent = lean ? [".".repeat(14), ...upper.slice(0, 7).map((r) => "." + r.slice(0, -1)), ...upper.slice(8)] : upper;
  return [...bent, ...legs(feet)];
};
// 0–3 walk, 4 jump, 5 slip, 6 rummage, 7 shrug, 8 smile, 9 stand, 10 look up, 11 arms held wide
const sheet = (apron) => {
  const F = (arm, feet, head, lean) => figure(arm, feet, head, apron, lean);
  return [F("down", FEET.a), F("down", FEET.p), F("down", FEET.b), F("down", FEET.p), F("up", "tuck"), F("wide", FEET.s),
    F("reach", FEET.p, HEAD, 1), F("shrug", FEET.p), F("smile", FEET.p), F("down", FEET.p), F("carry", FEET.p, HEAD_UP), F("wide", FEET.b, HEAD, 1)];
};
const laden = () => [FEET.a, FEET.p, FEET.b, FEET.p].map((f) => figure("carry", f)).concat([figure("carry", "tuck"), figure("carry", FEET.s),
  figure("carry", FEET.p, HEAD, false, 1), figure("shrug", FEET.p), figure("smile", FEET.p), figure("carry", FEET.p), figure("carry", FEET.p, HEAD_UP), figure("wide", FEET.b)]);
const HUNTER = tint(sheet(), { H: "b", C: "Q", F: "q", L: "T", A: "n" }, true);
const HUNTER_LADEN = tint(laden(), { H: "b", C: "Q", F: "q", L: "T", A: "n" }, true);
const HOLDER = tint(sheet(true), { H: "G", C: "r", F: "d", L: "a", A: "u" }, true);
const COOK = tint(sheet(true), { H: "k", C: "n", F: "g", L: "k", A: "n" }, true);

// the diners, 11 × 17, seated, facing right: 0 sitting, 1 a chip to the mouth, 2–3 fanning
const DINER = [".HHHHH.....", "HHHHHHH....", "HHHssss....", "HHsssks....", ".Hsssss....", "..ssss.....", "...ss......",
  "..CCCC.....", ".CCCCCC....", ".CCCCCCCs..", ".CCCCCC....", ".CCCCC.....", ".LLLLLLL...", "bbLLLLLLL..", "b.....LL...", "b.....LL...", "b.....kkk.."];
const DINER_EAT = dots(DINER, [[7, 9, "."], [8, 9, "."], [7, 8, "C"], [7, 7, "C"], [7, 6, "s"], [7, 5, "y"]]);
const DINER_FAN = [dots(DINER, [[7, 9, "."], [8, 9, "."], [7, 8, "C"], [8, 7, "s"], [8, 6, "n"], [9, 5, "n"], [10, 5, "n"], [9, 6, "n"], [10, 6, "n"]]),
  dots(DINER, [[7, 9, "."], [8, 9, "."], [7, 8, "C"], [8, 8, "s"], [9, 8, "n"], [10, 7, "n"], [10, 8, "n"], [9, 7, "n"]])];
const DINERS = [DINER, DINER_EAT, ...DINER_FAN];

// mussel shells: long, black-blue, rounded at one end, pointed at the other;
// some lie open, pearly inside
const SHELL_A = ["KKKK....", "KBPBKK..", "KKBBBPK.", ".KKBBBKK", "...KKKKK"];
const SHELL_OPEN = [".KKKKK..", "KPPPPPK.", "KPPnnPPK", ".KPPPKK.", "..KKKK.."];
const SHELL_UP = [".KKK.", "KBPBK", "KBPBK", "KBBBK", "KKBBK", ".KBK.", "..KK."];
const SHELLS = [SHELL_A, mirror(SHELL_A), SHELL_A, mirror(SHELL_A), SHELL_OPEN, SHELL_UP, mirror(SHELL_UP)];
const HEAP_W = 54, HEAP_H = 40;
const HEAPS = [[24, 8], [32, 15], [40, 24], [48, 37]]; // width × height of the four sizes
function heapRows([w, h], snow) {
  const g = grid(HEAP_W, HEAP_H), cx = HEAP_W / 2, base = HEAP_H - 1;
  let n = 7;
  const rnd = () => (n = (n * 75 + 74) % 65537) / 65537;
  const put = (s, x, y) => s.forEach((r, j) => [...r].forEach((c, i) => c !== "." && px(g, x + i, y + j, c)));
  for (let up = 0; up < h - 3; up += 3) {
    const hw = (w / 2) * Math.pow(1 - up / h, 0.6), y = base - up - 4;
    hl(g, Math.round(cx - hw + 3), Math.round(cx + hw - 4), y + 3, "K");
    for (let x = cx - hw; x < cx + hw - 6; x += 6) put(SHELLS[Math.floor(rnd() * SHELLS.length)], Math.round(x + rnd() * 3 - 1), y - Math.floor(rnd() * 2));
  }
  put(SHELL_A, cx - 5, base - h + 1);
  put(mirror(SHELL_A), cx - 2, base - h + 3);
  // shells that slid off
  [[cx - w / 2 - 3, 4], [cx + w / 2 - 4, 0], [cx + 4, 2]].forEach(([x, k]) => put(SHELLS[k], Math.round(Math.max(0, Math.min(HEAP_W - 8, x))), base - 4));
  if (snow) for (let x = 0; x < HEAP_W; x++) for (let y = 0; y < HEAP_H; y++) if (g[y][x] !== ".") { g[y][x] = "n"; if (y + 1 < HEAP_H) g[y + 1][x] = "n"; break; }
  return out(g);
}
const HEAP = [...HEAPS.map((s) => heapRows(s)), ...HEAPS.map((s) => heapRows(s, true))];

// a plain door under a plain striped awning
const DOOR = (lit) => {
  const g = grid(22, 36);
  for (let y = 0; y < 7; y++) for (let x = 0; x < 22; x++) if (y < 5 || x % 4 < 2 || (y === 5 && x % 4 === 2)) px(g, x, y, Math.floor(x / 4) % 2 ? "n" : "r");
  for (let y = 7; y < 36; y++) { hl(g, 3, 18, y, "t"); hl(g, 5, 16, y, "D"); }
  for (let y = 10; y < 19; y++) hl(g, 7, 14, y, lit ? "y" : "g");
  hl(g, 7, 14, 14, "D"); for (let y = 10; y < 19; y++) px(g, 10, y, "D");
  for (let y = 23; y < 32; y++) { px(g, 7, y, "k"); px(g, 14, y, "k"); }
  hl(g, 7, 14, 23, "k"); hl(g, 7, 14, 31, "k"); px(g, 15, 21, "y"); px(g, 15, 22, "y");
  return out(g);
};
// the street table, its cloth checked
const TABLE = (() => {
  const g = grid(26, 10);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 26; x++) px(g, x, y, (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? "r" : "n");
  for (let y = 4; y < 10; y++) { hl(g, 3, 4, y, "a"); hl(g, 21, 22, y, "a"); }
  return out(g);
})();
// the pot of mussels: a red pot heaped above its rim, open shells and their flesh
const POT = [
  "....KK...KK.....", "...KBPK.KPBK....", "..KKPOOKKOPKKK..", ".KBPKKPBKKKPBKK.", ".KKOPKBBPKOOPBK.",
  "nnnnnnnnnnnnnnnn", "krrrrrrrrrrrrrrk", "kkrwrrrrrrrrrrkk", "k.rwrrrrrrrrrr.k", "..rrrrrrrrrrrr..", "...dddddddddd...",
];
// the cone of chips: white paper, the chips standing out of it
const CONE = [".y...y.y..", ".yy.yy.y.y", ".yy.yyyy.y", "yyyyyyyyyy", "yyyyyyyyyy", "nnyyyyyynn", "nnnnnnnnnn", ".nnnnnnnn.", ".gnnnnnng.", "..nnnnnn..", "..gnnnng..", "...nnnn...", "....nn...."];

// the stall
const STALL = (() => [0, 1].map((flap) => {
  const g = grid(36, 12);
  hl(g, 0, 35, 0, "l"); hl(g, 0, 35, 1, "b");
  for (let y = 2; y < 8; y++) for (let x = 1; x < 35; x++) px(g, x, y, x % 7 === 0 ? "u" : "v");
  for (let x = 1; x < 35; x++) if ((x + flap * 3) % 6 < 3) px(g, x, 8, "v");
  if (flap) for (let y = 4; y < 10; y++) hl(g, 31 + (y > 6 ? 1 : 0), 35, y, "v");
  for (let y = 8; y < 12; y++) { px(g, 3, y, "a"); px(g, 32, y, "a"); }
  return out(g);
}))();
const TABLE_LAMP = [["..yyyy..", ".yyyyyy.", "yyyyyyyy", "llllllll", "...aa...", "...aa...", "..aaaa..", "...aa...", "..aaaa..", ".aaaaaa."]];
const BOOKS = [
  ["..........", "..........", "...rrrrrr.", "...rnnnnr.", ".uuuuuuuu.", ".unnnnnnu.", "eeeeeeeeee", "ennnnnnnne"],
  ["..n...n...", ".nnn.nnn..", ".nnnnnnnr.", "...rnnnnr.", ".uuuuuuuu.", ".unnnnnnu.", "eeeeeeeeee", "ennnnnnnne"],
  [".....nn...", "....nnn...", ".nnnnnrrr.", "...rnnnnr.", ".uuuuuuuu.", ".unnnnnnu.", "eeeeeeeeee", "ennnnnnnne"],
];
const TEDDY = [[".ll..ll.", "llllllll", ".lkllkl.", ".llaall.", "..llll..", "llllllll", ".llyyll.", ".ll..ll."]];
const CAGE = [["....y....", "...yyy...", "..y.y.y..", ".y..y..y.", ".y.y.y.y.", ".y.y.y.y.", ".y.y.y.y.", ".yyyyyyy.", ".y.y.y.y.", ".y.y.y.y.", "yyyyyyyyy", "aaaaaaaaa"]];
// the floor lamp, with its shade and bare (the shade is on the hunter's head)
const SHADE = [["...llllll...", "..lllllllll.", "..lyllyllll.", ".llllllllll.", "lllllllllll.", "aaaaaaaaaaaa"]];
const POLE = ["....kk.....", "....kk.....", "....kk.....", "....kk.....", "....kk.....", "....kk.....", "....kk.....", "....kk.....", "....kk.....", "....kk.....", "....kk.....", "....kk.....", "....kk.....", "..kkkkkk...", ".kkkkkkkk.."];
const FLOOR_LAMP = [
  [...SHADE[0].map((r) => r.slice(0, 11)), ...POLE],
  [...blank(11, 2), "...nnnn....", "..nnnnnn...", "...nnnn....", "....kk.....", ...POLE],
];
const CHAIR = [["aa.........", "aabbbbbbb..", "aa.........", "aabbbbbbb..", "aa.........", "aa.........", "aa.........", "aallllllll.", "aaaaaaaaaaa", ".aa.....aa.", ".aa.....aa.", ".aa.....aa.", ".aa.....aa.", ".aa.....aa."]];
const PARASOL = (() => {
  const g = grid(28, 34);
  for (let y = 0; y < 8; y++) { const hw = 4 + Math.round(y * 1.4); for (let x = 14 - hw; x < 14 + hw; x++) px(g, x, y, Math.floor((x + 28) / 4) % 2 ? "Q" : "n"); }
  for (let x = 1; x < 27; x += 4) hl(g, x, x + 1, 8, "Q");
  for (let y = 8; y < 34; y++) px(g, 14, y, "k");
  return [out(g)];
})();
const SHEET = (() => {
  const g = grid(40, 18);
  for (let y = 1; y < 18; y++) { const hw = 14 + Math.min(6, Math.round(y / 2)); hl(g, 20 - hw, 19 + hw, y, "g"); }
  hl(g, 9, 30, 0, "g");
  for (let y = 2; y < 16; y++) { px(g, 8 + Math.floor(y / 4), y, "n"); px(g, 27 + Math.floor(y / 5), y, "n"); }
  for (let x = 1; x < 39; x += 5) px(g, x, 17, ".");
  return [out(g), out(g).map((r, y) => (y < 3 ? r.replace(/g/g, "n") : r))];
})();
// Friday: chalk on the pavement, and cardboard boxes
const CHALK = (() => {
  const g = grid(44, 9);
  // two pitches, each a bracket and a cross, in pink and blue chalk
  [[0, "M"], [24, "v"]].forEach(([x, c]) => {
    for (const y of [0, 1, 7, 8]) { hl(g, x, x + 4, y, c); hl(g, x + 15, x + 19, y, c); }
    for (let y = 0; y < 9; y++) { hl(g, x, x + 1, y, c); hl(g, x + 18, x + 19, y, c); }
    for (let k = 0; k < 7; k++) { hl(g, x + 6 + k, x + 7 + k, 1 + k, c); hl(g, x + 12 - k, x + 13 - k, 1 + k, c); }
  });
  return [out(g)];
})();
const BOX = [["llllllllllll", "lbbbbaabbbbl", "lbbbbaabbbbl", "lbbbbaabbbbl", "lbbbbbbbbbbl", "lbbbbbbbbbbl", "llllllllllll"]];
const TORCH = [["yyyy", "wwww", "kkkk", ".kk.", ".kk.", ".kk."]];
const BOWL = [["..KK.KK..", ".KBPKPBK.", "nnnnnnnnn", ".ggggggg.", "..ggggg.."]];
const LITTLE = [["KKK..", "KPBK.", ".KKKK"], ["..KKK", ".KBPK", "KKKK."]];
const COIN = [["yyy", "ywy", "yyy"], [".y.", ".y.", ".y."]];

const BL = (frames, o) => ({ frames, pal: BL_PAL, ...o });
// a figure with its snow and shades overlays
const body = (name, frames) => ({
  [name]: BL(frames), [name + "Snow"]: BL(snowTop(frames, { rel: true }), { ring: false }),
  [name + "Shades"]: BL(shadesOn(frames, shadesAt([10])), { ring: false }),
});
const ART = {
  ...body("hunter", HUNTER), ...body("hunterLaden", HUNTER_LADEN), ...body("holder", HOLDER), ...body("cook", COOK),
  dinerB: BL(tint(DINERS.map((f) => f.map((r) => r.replace(/H/g, "M").replace(/C/g, "N"))), { M: "k", N: "e", L: "u" }, true)),
  dinerA: BL(tint(DINERS, { H: "l", C: "u", L: "a" }, true)),
  heap: BL(HEAP), door: BL([DOOR(false), DOOR(true)]), table: BL([TABLE]), pot: BL([POT]), cone: BL([CONE]),
  stall: BL(STALL), tableLamp: BL(TABLE_LAMP), books: BL(BOOKS), teddy: BL(TEDDY), cage: BL(CAGE), floorLamp: BL(FLOOR_LAMP), chair: BL(CHAIR),
  shade: BL(SHADE), parasol: BL(PARASOL), sheet: BL(SHEET), chalk: BL(CHALK, { ring: false }), box: BL(BOX),
  torch: BL(TORCH), bowl: BL(BOWL), shell: BL(LITTLE), coin: BL(COIN),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// dayIndex: 0 Saturday, 1 Sunday
function sceneOf(ctx) {
  const ph = ctx.phase, night = ph === "night", small = night && ctx.rising === true;
  if (ctx.part === "lead") return small ? "quiet" : night || ph === "dusk" ? "early" : "mark";
  if (!ctx.dayIndex) return small || ph === "dawn" ? "keen" : night || ph === "dusk" ? "lamps" : ph === "morning" ? "rummage" : "mussels";
  return small ? "lamps" : ph === "dawn" || ph === "morning" ? "finds" : ph === "afternoon" ? "heap" : ph === "dusk" ? "fold" : "home";
}
// the heap's size, 0 (none) to 4 (far over the diners' heads)
function heapOf(ctx) {
  const s = sceneOf(ctx), sun = !!ctx.dayIndex;
  if (ctx.part === "lead" || s === "keen" || s === "rummage") return 0;
  if (s === "mussels") return 2;
  if (s === "lamps") return 2;
  if (s === "finds") return ctx.phase === "dawn" ? 2 : 3;
  return sun ? 4 : 2;
}
const STALLS = { quiet: 0, mark: 0, early: 1, keen: 1, rummage: 1, mussels: 1, lamps: 1, finds: 2, heap: 1, fold: 1, home: 0 };
function plan(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm" || f === "exceptional", snow = f === "snow", scene = sceneOf(ctx), wind = windOf(ctx);
  const has = { quiet: 0, mark: 0, early: 0, keen: 0, rummage: 0, mussels: 1, lamps: 1, finds: 1, heap: 3, fold: 3, home: 3 }[scene];
  return {
    scene, heap: heapOf(ctx), stalls: STALLS[scene],
    table: ["mussels", "lamps", "finds", "heap", "fold"].includes(scene),
    has, // of her three things, how many she carries as the scene opens
    sheet: wet || snow, snow, wind,
    pages: wind >= 2 && !wet && !snow,
    parasol: ctx.band === "hot" && !wet && !snow,
    hat: wet, // the lampshade, once she has the lamp
    lamps: ctx.phase === "night" || ctx.phase === "dusk" || f === "fog" || scene === "keen",
    steam: ctx.band === "freezing" || ctx.band === "cold" || ctx.band === "cool" ? 2 : ctx.band === "hot" ? 0 : 1,
  };
}

// ---- the cards
const keep = (cards, set, max, minW) => {
  const wide = keepChoice(cards, set, max, (c) => c.width >= minW);
  return wide.length ? wide : keepChoice(cards, set, max, (c) => c.width >= 138);
};
function refresh(run, K) {
  const cards = DECOR.forDecor(run.owner), P = K.P;
  const t = P.heap ? keep(cards, K.terraceSet, 1, 230)[0] : null;
  K.terrace = t ? t.el : null;
  // the table stands on the heap's card where both fit, else on a card of its own
  K.tableEl = !P.table ? null : t && t.width >= 230 ? t.el : ((keep(cards.filter((c) => c.el !== K.terrace), K.tableSet, 1, 140)[0] || {}).el || null);
  const rest = cards.filter((c) => c.el !== K.terrace && c.el !== K.tableEl);
  K.stallEls = P.stalls ? keep(rest.length ? rest : cards, K.stallSet, P.stalls, 140).slice(0, P.stalls).map((c) => c.el) : [];
  const m = P.scene === "mark" ? keep(cards, K.markSet, 1, 140)[0] : null;
  K.mark = m ? m.el : null;
}

// ---- decorations
const STALL_W = 126, STALL_H = 70;
const HEAP_BOX = 122, TABLE_BOX = 92;
const glow = (on, size, x, y) => (on ? steadyGlowHtml(size, x, y, { opacity: 0.8 }) : "");
function decorate(run, S, K) {
  const P = () => K.P;
  const redrawAll = [K.stallD, K.heapD, K.tableD, K.markD];
  if (!K.stallD && K.P.stalls) K.stallD = run.decorate({
    id: "stall", zone: "top-left", w: STALL_W, h: STALL_H, inset: 6, sink: 4, reach: 16,
    pick: (cards) => cards.filter((c) => K.stallEls.includes(c.el)),
    draw: (box) => drawStall(run, S, K, box),
    grow: (box) => settleIn(run, box),
  });
  if (!K.heapD && K.P.heap) K.heapD = run.decorate({
    id: "heap", zone: "top-left", w: HEAP_BOX, h: S.door.h, inset: 4, sink: 3, reach: 10,
    pick: (cards) => cards.filter((c) => c.el === K.terrace),
    draw: (box) => {
      const h = box.h, p = P(), size = K.size;
      box.el.dataset.size = size;
      box.el.innerHTML = glow(p.lamps, 70, 24, h - 42) + frameHtml(S.door, p.lamps ? 1 : 0, 0, h - S.door.h)
        + frameHtml(S.heap, size - 1 + (p.snow ? 4 : 0), HEAP_BOX - S.heap.w, h - S.heap.h, { attrs: 'data-k="shells"', foot: true })
        + (K.cook ? frameHtml(S.cook, K.cook, 0, h - S.cook.h, { attrs: 'data-k="cook"' }) + frameHtml(S.bowl, 0, 22, h - (K.cook === 10 ? 40 : 30), { attrs: 'data-k="bowl"' }) : "");
    },
    grow: (box) => settleIn(run, box),
  });
  if (!K.tableD && K.P.table) K.tableD = run.decorate({
    id: "table", zone: "top-right", w: TABLE_BOX, h: 54, inset: 4, sink: 3, reach: 30,
    pick: (cards) => cards.filter((c) => c.el === K.tableEl),
    draw: (box) => {
      const h = box.h, p = P(), hot = p.parasol, from = hot ? 2 : 0;
      const top = h - S.table.h;
      // in the wet a parasol goes up over the diners
      box.el.innerHTML = (p.hat ? frameHtml(S.parasol, 0, TABLE_BOX / 2 - S.parasol.w / 2, h - S.parasol.h + 2, { attrs: 'data-k="umbrella"' }) : "")
        + frameHtml(S.dinerA, from, 0, h - S.dinerA.h, { attrs: 'data-k="diner"' })
        + frameHtml(S.dinerB, from, TABLE_BOX - S.dinerB.w, h - S.dinerB.h, { attrs: 'data-k="diner"', flip: true })
        + glow(p.lamps, 70, 46, top - 4) + frameHtml(S.table, 0, 18, top)
        + frameHtml(S.pot, 0, 22, top - S.pot.h + 4, { attrs: 'data-k="pot"' })
        + frameHtml(S.cone, 0, 52, top - S.cone.h + 4, { attrs: 'data-k="cone"' });
      box.el.querySelectorAll('[data-k="diner"] img').forEach((img, i) => run.loop(img, S.dinerA.w, hot ? 700 + i * 90 : 2200 + i * 500, 2, from));
    },
    grow: (box) => settleIn(run, box),
  });
  if (!K.markD && K.P.scene === "mark") K.markD = run.decorate({
    id: "chalk", zone: "top-left", w: 126, h: 40, inset: 6, sink: 3,
    pick: (cards) => cards.filter((c) => c.el === K.mark),
    draw: (box) => {
      const h = box.h;
      box.el.dataset.boxes = K.boxes;
      box.el.innerHTML = frameHtml(S.chalk, 0, 2, h - S.chalk.h)
        + [[96, 0], [96, 16], [60, 0]].slice(0, K.boxes).map(([x, y]) => frameHtml(S.box, 0, x, h - S.box.h - y, { attrs: 'data-k="box"' })).join("");
    },
    grow: (box) => settleIn(run, box),
  });
  for (const d of redrawAll) if (d && !d.dead) DECOR.redraw(d);
}
// The stall: the stallholder behind a trestle with a lamp, books and a bear;
// the chair, the cage and the floor lamp until she buys them; a plastic sheet
// in the wet, a parasol in the heat.
function drawStall(run, S, K, box) {
  const h = box.h, p = K.P, first = box.i === 0, sold = first ? K.sold : {}, packed = K.packed, foot = h - S.stall.h, on = foot + 4;
  let html = "";
  if (p.parasol && packed < 1) html += frameHtml(S.parasol, 0, 26, h - S.parasol.h, { attrs: 'data-k="parasol"' });
  if (!K.gone) html += frameHtml(S.holder, first ? K.holder : p.wind >= 2 ? 11 : 9, 2, h - S.holder.h - 6, { attrs: 'data-k="holder"' });
  html += glow(p.lamps && packed < 2, 80, 20, on - 14);
  html += frameHtml(S.stall, 0, 4, foot, { attrs: 'data-k="trestle"' });
  if (packed < 1) {
    html += frameHtml(S.tableLamp, 0, 8, on - S.tableLamp.h, { attrs: 'data-k="tlamp"' });
    html += frameHtml(S.books, 0, 29, on - S.books.h, { attrs: 'data-k="books"' });
    // the cage she has not bought yet, else the bear
    html += sold.cage ? frameHtml(S.teddy, 0, 55, on - S.teddy.h, { attrs: 'data-k="teddy"' }) : frameHtml(S.cage, 0, 53, on - S.cage.h, { attrs: 'data-k="cage"' });
    if (!sold.lamp) html += frameHtml(S.floorLamp, 0, 78, h - S.floorLamp.h, { attrs: 'data-k="flamp"' });
    if (!sold.chair) html += frameHtml(S.chair, 0, 98, h - S.chair.h, { attrs: 'data-k="chair"' });
    if (p.sheet) html += frameHtml(S.sheet, p.snow ? 1 : 0, 0, h - S.sheet.h - 8, { attrs: 'data-k="sheet"', style: "opacity:.55" });
  } else html += frameHtml(S.box, 0, 30, on - S.box.h + 2, { attrs: 'data-k="packed"' }) + (packed < 2 ? frameHtml(S.tableLamp, 0, 58, on - S.tableLamp.h) : "");
  box.el.innerHTML = html;
  if (p.pages && packed < 1) box.el.querySelectorAll('[data-k="books"] img').forEach((img) => run.loop(img, S.books.w, 600, 3));
  if (p.wind >= 2) box.el.querySelectorAll('[data-k="trestle"] img').forEach((img) => run.loop(img, S.stall.w, 500, 2));
}
const redraw = (d) => d && !d.dead && DECOR.redraw(d);
const boxOn = (d, el) => (d && !d.dead ? boxesOf(d).find((b) => b.card.el === el) : null);

// ---- the cast
const PEOPLE = { hunter: { name: "hunter", speed: 85, um: [4, -14] }, holder: { name: "holder", speed: 65, um: [4, -14] } };
function person(run, S, C, ctx, kind, o = {}) {
  const look = LOOKS.of(ctx), D = PEOPLE[kind], sp = o.sprite || kind, k = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[sp], D.name, {
    speed: D.speed * k, cycle: 460 / k, stand: 9,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: o.bare ? undefined : D.um, strips: { snow: S[sp + "Snow"], shades: S[sp + "Shades"] }, glow: 70, mouth: [8, 12] }),
  });
  return { a };
}
const pin = (m, sp, x, y, look, f = 0) => wearFrame(m.a.el, sp, x, y, look, f);
const unpin = (m, look) => m.a.el.querySelectorAll(`[data-look="${look}"]`).forEach((e) => e.remove());
// what she has: 1 the floor lamp, 2 the chair too, 3 the birdcage too
function load(S, m, n, P) {
  for (const k of ["lamp", "chair", "cage", "hat"]) unpin(m, k);
  if (!n) return;
  if (n > 1) pin(m, S.chair, -20, 6, "chair");
  pin(m, S.floorLamp, 22, -6, "lamp", P.hat ? 1 : 0);
  if (P.hat) pin(m, S.shade, 2, -6, "hat");
  if (n > 2) pin(m, S.cage, P.hat ? -18 : 5, P.hat ? -18 : -22, "cage");
}
const hunterOf = (run, S, C, ctx, P, n) => {
  const m = person(run, S, C, ctx, "hunter", { sprite: n ? "hunterLaden" : "hunter", bare: n > 0 && P.hat });
  load(S, m, n, P);
  if (!n && P.lamps) { pin(m, S.torch, 24, 24, "torch"); run.glow(m.a.el, 44, 28, 26); }
  return m;
};

// ---- the walk: a route through the card of the thing she stops at
const via = (run, side, el) => routeVia(run, { side, room: 56, want: el ? new Set([el]) : undefined, start: el || undefined });
// where she stands beside a decoration on leg L: just past its right end
// (or before its left end where the card ends there)
function beside(L, box, gap = 14) {
  if (!box) return (L.c.l + L.c.r) / 2;
  const r = box.x + box.w + gap, l = box.x - gap;
  return r <= L.c.r - 10 ? r : l >= L.c.l + 10 ? l : L.c.r - 12;
}
const facing = (x, box) => (box && x > box.x + box.w / 2 ? -1 : 1);

// ---- the beats
// Her look through the goods: bent over them, a shrug, a smile back.
async function rummage(run, K, C, h, box, ends) {
  const d = facing(h.a.x, box);
  C.pose(h.a, 6, d);
  if (!(await C.wait(900))) return false;
  const t = box && box.el.querySelector('[data-k="teddy"]');
  if (t) run.fx(t, [{ transform: "none" }, { transform: "translateY(-8px)" }, { transform: "none" }], { duration: 500 });
  if (!(await C.wait(600))) return false;
  C.pose(h.a, ends, d);
  K.holder = 7; redraw(K.stallD);
  if (!(await C.wait(800))) return false;
  C.pose(h.a, 8, d); K.holder = 8; redraw(K.stallD);
  return C.wait(600);
}
// A coin to the stallholder, and the thing hops from the stall into her arms.
async function buy(run, S, K, C, h, box, what, n) {
  if (box) {
    const c = C.actor(S.coin, "coin");
    C.place(c, h.a.x + h.a.d * 8, h.a.y - 20, 1);
    C.pose(c, { from: 0, n: 2, ms: 180 });
    const ok = await C.lob(c, box.x + 20, box.y + box.h - 28, 18, { up: 300, down: 300 });
    c.el.remove();
    if (!ok) return false;
    const from = what === "chair" ? { x: box.x + 110, y: box.y + box.h } : what === "cage" ? { x: box.x + 65, y: box.y + box.h - 18 } : { x: box.x + 90, y: box.y + box.h };
    K.sold[what] = true; redraw(K.stallD);
    const sp = what === "lamp" ? S.floorLamp : S[what];
    if (!(await C.toss(sp, 0, from, { x: h.a.x, y: h.a.y - 10 }, 26, 500))) return false;
  }
  C.swap(h.a, S.hunterLaden);
  unpin(h, "torch");
  if (K.P.hat) h.a.el.querySelectorAll('[data-look="umbrella"]').forEach((e) => e.remove());
  load(S, h, n, K.P);
  C.pose(h.a, 8);
  return C.wait(700);
}
// The cook tips a bowlful onto the heap; the shells fly up and settle.
async function tip(run, S, K, C, size) {
  K.cook = 9; redraw(K.heapD);
  if (!(await C.wait(600))) return false;
  K.cook = 10; redraw(K.heapD);
  const box = firstBox(K.heapD);
  if (box) {
    const top = box.y + box.h - 2 * HEAPS[size - 1][1];
    for (let k = 0; k < 4; k++) {
      C.toss(S.shell, k % 2, { x: box.x + 32, y: box.y + box.h - 30 }, { x: box.x + HEAP_BOX - 54 + k * 8 - 12, y: top + 8 }, 22, 500, { wait: k * 140, spin: 180 });
    }
    if (!(await C.wait(1000))) return false;
  }
  K.size = size;
  K.cook = 7; redraw(K.heapD);
  const s = box && boxOn(K.heapD, K.terrace);
  const el = s && s.el.querySelector('[data-k="shells"]');
  if (el) run.fx(el, [{ transform: "scale(1)" }, { transform: "scale(1.04,.96)" }, { transform: "scale(1)" }], { duration: 400 });
  if (!(await C.wait(700))) return false;
  K.cook = 9; redraw(K.heapD);
  return true;
}
// steam over the pot of mussels
async function steam(run, K, C) {
  for (let k = 0; k < 14 && !C.done; k++) {
    const b = firstBox(K.tableD);
    if (b && K.P.steam) puff(run, b.x + 40 + (k % 3) * 6, b.y + 22, { n: K.P.steam, spread: 6, colour: "#eef3f8", parent: K.tableD.g });
    if (!(await C.wait(900))) return;
  }
}
// The stallholder carries a box to the chalk marks, one after another.
async function markScene(run, S, K, ctx, side) {
  const P = K.P, lg = via(run, side, K.mark);
  if (!lg) return stroll(run, S, K, ctx, side);
  return castPass(run, { side, legs: lg }, async (C) => {
    const s = person(run, S, C, ctx, "holder"), k = legOnCard(lg, K.mark);
    pin(s, S.box, 16, 20, "box");
    const at = () => boxOn(K.markD, K.mark);
    const stops = k < 0 ? [] : [{ leg: k, x: beside(lg[k], at(), 8), action: async () => {
      C.pose(s.a, 6, facing(s.a.x, at()));
      if (!(await C.wait(500))) return false;
      unpin(s, "box");
      K.boxes = Math.min(3, K.boxes + 1); redraw(K.markD);
      return C.wait(800);
    } }];
    const walked = groupPass(C, lg, [s], { side, stops, stand: 9 });
    if (!(await C.wait(3500))) return;
    const h = hunterOf(run, S, C, ctx, P, 0);
    const hs = k < 0 ? [] : [{ leg: k, x: beside(lg[k], at()), action: async () => {
      C.pose(h.a, 7, facing(h.a.x, at()));
      if (!(await C.wait(1100))) return false;
      C.pose(h.a, 8);
      return C.wait(700);
    } }];
    await Promise.all([walked, groupPass(C, lg, [h], { side, stops: hs, stand: 9 })]);
  });
}
// The hunter's visit: the stall or the heap, by scene.
async function visitScene(run, S, K, ctx, side) {
  const P = K.P, sc = P.scene;
  const heapFirst = sc === "heap" || sc === "home" || sc === "mussels";
  const target = (heapFirst ? K.terrace : K.stallEls[0]) || K.terrace || K.stallEls[0] || null;
  const lg = via(run, side, target);
  if (!lg) return stroll(run, S, K, ctx, side);
  return castPass(run, { side, legs: lg }, async (C) => {
    if (P.table) steam(run, K, C);
    const h = hunterOf(run, S, C, ctx, P, P.has), stops = [];
    const stallEl = K.stallEls[0], ks = stallEl ? legOnCard(lg, stallEl) : -1, kh = K.terrace ? legOnCard(lg, K.terrace) : -1;
    const stall = () => boxOn(K.stallD, stallEl), heap = () => boxOn(K.heapD, K.terrace);
    const atStall = (action) => ks >= 0 && stops.push({ leg: ks, x: beside(lg[ks], stall()), action });
    // at the heap she stands beside it
    const atHeap = (action) => {
      if (kh < 0 || !heap()) return;
      const b = heap(), t = boxOn(K.tableD, K.tableEl);
      // between the door's heap and the table, else just past the heap
      stops.push({ leg: kh, x: t && t.x > b.x + b.w + 20 ? b.x + b.w + 12 : beside(lg[kh], b, 2), action });
    };
    if (sc === "early" || sc === "keen") atStall(() => rummage(run, K, C, h, stall(), 7));
    if (sc === "rummage") atStall(async () => (await rummage(run, K, C, h, stall(), 7)) && buy(run, S, K, C, h, stall(), "lamp", 1));
    if (sc === "lamps") atStall(() => rummage(run, K, C, h, stall(), 7));
    if (sc === "finds") atStall(async () => (await rummage(run, K, C, h, stall(), 7)) && (await buy(run, S, K, C, h, stall(), "chair", 2)) && buy(run, S, K, C, h, stall(), "cage", 3));
    if (sc === "mussels") {
      tip(run, S, K, C, 2);
      atHeap(async () => { C.pose(h.a, 8, facing(h.a.x, heap())); return C.wait(1500); });
    }
    if (sc === "heap") {
      tip(run, S, K, C, 4);
      atHeap(async () => {
        C.pose(h.a, 10, facing(h.a.x, heap()));
        if (!(await C.wait(1800))) return false;
        const c = h.a.el.querySelector('[data-look="chair"]');
        if (c) run.fx(c, [{ transform: "rotate(0)" }, { transform: "rotate(-14deg)" }, { transform: "rotate(8deg)" }, { transform: "rotate(0)" }], { duration: 700 });
        return C.wait(2200);
      });
    }
    if (sc === "home") atHeap(async () => { C.pose(h.a, 10, facing(h.a.x, heap())); return C.wait(2000); });
    if (sc === "fold") {
      (async () => {
        for (let k = 1; k <= 2; k++) { if (!(await C.wait(2200))) return; K.packed = k; K.holder = 6; redraw(K.stallD); }
        K.holder = 9; redraw(K.stallD);
      })();
      atStall(async () => { C.pose(h.a, 7, facing(h.a.x, stall())); return C.wait(2600); });
    }
    // no stop to make (no room): the stall changes all the same
    if (!(await groupPass(C, lg, [h], { side, stops, stand: 9, slip: LOOKS.of(ctx).slip && !P.has && { frame: 5, min: 100 } }))) return;
    await C.wait(1200);
  });
}
// no cards: along the bottom edge with what she has
function stroll(run, S, K, ctx, side) {
  return castPass(run, { side, legs: null }, async (C) => {
    const h = hunterOf(run, S, C, ctx, K.P, K.P.has || (K.P.scene === "rummage" ? 1 : 0));
    await C.stroll(h.a, side, 9000);
  });
}

async function play(run, ctx) {
  const S = sprites(), P = plan(ctx);
  const K = run.bl || (run.bl = { terraceSet: new Set(), tableSet: new Set(), stallSet: new Set(), markSet: new Set(), n: 0 });
  K.n++;
  Object.assign(K, { P, size: P.scene === "heap" ? 4 : P.scene === "mussels" ? 1 : P.heap, cook: P.scene === "heap" || P.scene === "mussels" ? 9 : 0, holder: P.wind >= 2 ? 11 : 9, sold: { lamp: P.has > 0, chair: P.has > 1, cage: P.has > 2 }, packed: 0, gone: false, boxes: 1 });
  if (!(await run.settle(1500))) return;
  refresh(run, K);
  decorate(run, S, K);
  if (!(await run.sleep(600))) return;
  const side = K.n % 2 ? 1 : -1;
  if (P.scene === "quiet") {
    const lg = via(run, side, null);
    await castPass(run, { side, legs: lg }, async (C) => {
      const h = hunterOf(run, S, C, ctx, P, 0);
      if (!lg) return C.stroll(h.a, side, 9000);
      return groupPass(C, lg, [h], { side, stand: 9 });
    });
  } else if (P.scene === "mark") await markScene(run, S, K, ctx, side);
  else await visitScene(run, S, K, ctx, side);
  await run.sleep(1500);
}

defineSeason({
  id: "braderie-de-lille-fr",
  name: "Braderie de Lille",
  since: "0.3.4",
  aka: ["la Grande Braderie"],
  cultures: ["france"],
  region: ["Hauts-de-France"],
  // the Saturday before the first Sunday of September, and that Sunday
  date: DATE.weekdayOnOrAfter(9, 1, 0, 2, -1),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    actor: { name: "the bargain hunter", select: '[data-sf-actor="hunter"]' },
    decor: { name: "the pavement stall", id: "stall", min: 1 },
  },
  internals: { ART, BL_PAL, HEAPS, sceneOf, heapOf, plan },
});
