// Santo António (Lisboa's June night): its four days on the calendar (the
// altar dressed on 10 June, the street on the 11th, the 12th and the 13th),
// the scene of every day and phase, the altar's stages, the coins, the grill,
// the table, the garlands and the pots per cell, the plan in every weather
// (rain empties the table and sends the arches home, a storm covers the
// grill), and the sprite rules (a small clay saint with no halo and nothing
// over him, a grill with no flame frame, a plain sardine, a folded verse with
// no letters, no red beside green, no fireworks and no drink named).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "santo-antonio-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const wx = (family, condition = FAMILIES[family]) => ({ family, condition });
// The six cells: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const DAYS = [["lead", 0], ["lead", 1], ["day", 0], ["day", 1]];
const cells = (part, i, extra = {}) => CELLS.map(([phase, rising]) => ctx(part, i, { phase, rising, ...extra }));
const WET = ["rain", "storm", "exceptional"], WILD = ["storm", "exceptional"];
const all = [];
for (const [part, i] of DAYS) for (const f of Object.keys(FAMILIES)) for (const cond of f === "partly" ? ["partlycloudy", "windy", "windy-variant"] : [FAMILIES[f]])
  for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx(part, i, { phase, rising, band, ...wx(f, cond) }));

describe("Santo António on the calendar", () => {
  test("2027 to 2031: the lead-up 10 and 11 Jun, the days 12 and 13 Jun; nothing on 9 or 14 Jun", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 6, 9), null, `${y}`);
      assert.deepEqual(beat(y, 6, 10), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 6, 11), [ID, "lead", 1], `${y}`);
      assert.deepEqual(beat(y, 6, 12), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 6, 13), [ID, "day", 1], `${y}`);
      assert.equal(beat(y, 6, 14), null, `${y}`);
    }
  });
  test("the facts: fixed 12-13 Jun, two lead-up days, no afterglow, Portugal, Lisboa, snow caps, its name", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["fixed", 6, 12, 6, 13]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 0]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Lisboa"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Santo António");
  });
  test("seasonal_preview picks each lead-up day and each main day", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:lead`), [ID, "lead", 0]);
    assert.deepEqual(pick(`${ID}:lead:1`), [ID, "lead", 1]);
    assert.deepEqual(pick(`${ID}:day`), [ID, "day", 0]);
    assert.deepEqual(pick(`${ID}:day:1`), [ID, "day", 1]);
  });
});

describe("the story: a scene for every day and phase", () => {
  test("the 24 cells", () => {
    assert.deepEqual(cells("lead", 0).map((c) => I.sceneOf(c)), ["olhar", "medir", "forrar", "flores", "pires", "primeira"]);
    assert.deepEqual(cells("lead", 1).map((c) => I.sceneOf(c)), ["olhar", "chegada", "festoes", "mesa", "brasas", "arraial"]);
    assert.deepEqual(cells("day", 0).map((c) => I.sceneOf(c)), ["olhar", "pao", "caminho", "noivos", "manjerico", "marcha"]);
    assert.deepEqual(cells("day", 1).map((c) => I.sceneOf(c)), ["regresso", "contar", "feriado", "almoco", "cheirar", "fim"]);
    assert.equal(I.sceneOf(ctx("day", 0, { phase: "dusk" }), 1), "juntar", "odd sequences at dusk on the 12th: the troupe gathers");
    assert.equal(I.sceneOf(ctx("day", 0, { phase: "night", rising: null })), "marcha", "an unknown rising is the evening");
  });
  test("the altar: dressed step by step on the 10th, finished from then on; the coins", () => {
    assert.deepEqual(cells("lead", 0).map(I.stage0At), [0, 0, 0, 1, 2, 3]);
    assert.deepEqual(cells("lead", 0).map(I.stageAt), [0, 0, 1, 2, 3, 3]);
    for (const [p, i] of DAYS.slice(1)) assert.deepEqual(cells(p, i).map(I.stageAt), [3, 3, 3, 3, 3, 3]);
    assert.deepEqual(DAYS.map(([p, i]) => I.coinsAt(ctx(p, i))), [0, 1, 2, 2]);
  });
  test("the grill: none on the 10th; carried in at dawn on the 11th, lit at its dusk; ash, then cold, on the 13th", () => {
    assert.deepEqual(DAYS.map(([p, i]) => cells(p, i).map(I.grillAt)), [
      [null, null, null, null, null, null], [null, 0, 0, 0, 0, 2], [4, 0, 1, 2, 2, 3], [4, 5, 0, 2, 2, 4]]);
    for (const f of WILD) assert.deepEqual(cells("day", 0, wx(f)).map(I.grillAt), [6, 6, 6, 6, 6, 6], f);
    assert.deepEqual(cells("day", 0, wx("rain")).map(I.grillAt), [4, 0, 1, 2, 2, 3], "rain: grilled all the same");
  });
  test("the table: from the 11th's afternoon (bare at its start), bread only at dawn on the 13th; bare in rain, storm and exceptional weather", () => {
    assert.deepEqual(DAYS.map(([p, i]) => cells(p, i).map(I.tableAt)), [
      [null, null, null, null, null, null], [null, null, null, 2, 2, 2], [2, 2, 2, 2, 2, 2], [2, 1, 2, 2, 2, 2]]);
    assert.deepEqual(cells("lead", 1).map(I.table0At), [null, null, null, 0, 2, 2]);
    for (const f of WET) assert.deepEqual(cells("day", 0, wx(f)).map(I.tableAt), [0, 0, 0, 0, 0, 0], f);
  });
  test("the garlands and the basil pots", () => {
    assert.deepEqual(DAYS.map(([p, i]) => cells(p, i).map((c) => I.garlandsAt(c))), [[0, 0, 0, 0, 0, 0], [0, 0, 1, 2, 3, 3], [3, 3, 3, 3, 3, 3], [3, 3, 3, 3, 3, 3]]);
    assert.deepEqual(cells("lead", 1).map((c) => I.garlands0At(c)), [0, 0, 0, 1, 3, 3]);
    assert.deepEqual(cells("day", 0).map((c) => I.garlandsAt(c, true)), [2, 2, 2, 2, 2, 2], "two on a narrow screen");
    assert.deepEqual(DAYS.map(([p, i]) => cells(p, i).map(I.potsAt)), [[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 2, 2], [2, 2, 2, 2, 2, 2], [2, 2, 2, 2, 2, 2]]);
    assert.deepEqual(cells("lead", 1).map(I.pots0At), [0, 0, 0, 0, 0, 2]);
  });
});

describe("weather and temperature", () => {
  test("rain empties the table; storm and exceptional weather cover the grill; never a grill on the 10th", () => {
    for (const c of all) {
      const p = I.plan(c);
      if (WET.includes(c.family) && p.table != null) assert.equal(p.table, 0, `${c.family}`);
      if (WILD.includes(c.family) && p.grill != null) assert.equal(p.grill, 6, `${c.family}`);
      if (c.part === "lead" && c.dayIndex === 0) assert.equal(p.grill, null);
    }
  });
  test("arches: none in rain, storm or exceptional weather; lit only at dusk or night", () => {
    for (const c of all) {
      const p = I.plan(c);
      if (WET.includes(c.family)) assert.deepEqual([p.arches, p.lit, p.light], [false, false, false], c.family);
      if (p.lit || p.light) assert.ok(["dusk", "night"].includes(c.phase), c.phase);
    }
    assert.equal(I.plan(ctx("day", 0, { phase: "night" })).lit, true);
    const dusk = (extra) => I.plan(ctx("day", 0, { phase: "dusk", ...extra }), 1);
    assert.deepEqual([dusk().lit, dusk().light], [false, true], "lit at the gathering: the lights come up");
    assert.deepEqual([dusk(wx("fog")).lit, dusk(wx("fog")).light], [true, false], "in fog already lit: no fade from dark");
  });
  test("wet cards after the rain (ctx.wet): the table still bare, the candles out", () => {
    const p = I.plan(ctx("day", 0, { phase: "night", wet: 2 }));
    assert.deepEqual([p.table, p.candles, p.arches], [0, false, true]);
    assert.equal(I.plan(ctx("day", 0, { phase: "night", wet: 0 })).table, 2);
  });
  test("the warm touch: hands to the coals in cold and freezing weather only", () => {
    assert.deepEqual(BANDS.map((band) => I.plan(ctx("day", 0, { band })).warm), [true, true, false, false, false, false]);
  });
  test("candles: from the saucer's stage, at dusk, night and in fog; never in rain, storm, exceptional weather or wind", () => {
    for (const c of all) {
      const p = I.plan(c);
      if (WET.includes(c.family) || ["windy", "windy-variant"].includes(c.condition) || I.stageAt(c) < 3) assert.equal(p.candles, false, `${c.condition} ${c.phase}`);
      else assert.equal(p.candles, ["dusk", "night"].includes(c.phase) || c.family === "fog", `${c.condition} ${c.phase}`);
    }
  });
  test("the couples by day on the 12th, the troupe at its dusk and night and the small hours after; fewer on a narrow screen", () => {
    for (const c of all) for (const narrow of [false, true]) {
      const p = I.plan(c, 0, narrow), i = CELLS.findIndex(([ph, r]) => ph === c.phase && r === c.rising), d0 = c.part === "day" && c.dayIndex === 0;
      assert.equal(p.couples, d0 && i === 2 ? (narrow ? 1 : 2) : d0 && i === 3 ? (narrow ? 2 : 3) : 0, `${c.part}:${c.dayIndex} ${i}`);
      const troupe = (d0 && i === 5) || (c.part === "day" && c.dayIndex === 1 && i === 0);
      if (troupe) assert.equal(p.pairs, narrow ? 1 : 2);
      if (!troupe && !(d0 && i === 4)) assert.equal(p.pairs, 0);
    }
  });
  test("storm and exceptional weather: no stop, no child, no saucer, the scenes cut to a crossing or a look", () => {
    for (const c of all) {
      const p = I.plan(c);
      if (WILD.includes(c.family)) {
        assert.deepEqual([p.stop, p.kid, p.saucer, p.figure], [false, false, false, null]);
        assert.ok(["olhar", "caminho", "noivos", "juntar", "marcha", "regresso"].includes(p.scene), p.scene);
      } else assert.equal(p.stop, true);
    }
  });
  test("the figure: by sequence; only turning in the wind; the umbrellas raised in rain; none on the walk home", () => {
    const night = (extra) => ctx("day", 0, { phase: "night", ...extra });
    assert.deepEqual([0, 1, 2, 3].map((s) => I.plan(night(), s).figure), ["subir", "virar", "trocar", "subir"]);
    assert.deepEqual([0, 1, 2].map((s) => I.plan(night(wx("partly", "windy")), s).figure), ["virar", "virar", "virar"]);
    assert.deepEqual([0, 1, 2].map((s) => I.plan(night(wx("rain")), s).figure), ["subir", "subir", "subir"]);
    assert.equal(I.plan(ctx("day", 1, { phase: "night", rising: true })).figure, null);
  });
  test("the grill's glow and how far the griller stands back", () => {
    assert.equal(I.plan(ctx("day", 0, { phase: "afternoon" })).glow, 26);
    assert.equal(I.plan(ctx("day", 0, { phase: "night" })).glow, 40);
    assert.equal(I.plan(ctx("day", 1, { phase: "night", rising: true })).glow, 26, "the dying coals");
    assert.equal(I.plan(ctx("day", 0, { phase: "night", ...wx("fog") })).glow, 52);
    assert.equal(I.plan(ctx("day", 0, { phase: "night", ...wx("snow") })).glow, 32);
    assert.equal(I.plan(ctx("day", 0, { phase: "night", band: "hot" })).glow, 30);
    assert.deepEqual(BANDS.map((band) => I.plan(ctx("day", 0, { band })).back), [0, 0, 0, 0, 6, 12]);
  });
});

describe("routes beside the altar", () => {
  const box = { x: 400, y: 300, w: 88, h: 48 }, leg = (x0, x1, y) => ({ c: {}, x0, x1, y });
  test("a jump that passes over the altar's box is caught, between legs or off the screen; one clear of it is not", () => {
    assert.equal(I.overJump([leg(100, 330, 346), leg(560, 800, 346)], box), true, "across it on its row");
    assert.equal(I.overJump([leg(100, 330, 290), leg(560, 800, 290)], box), true, "just above its top");
    assert.equal(I.overJump([leg(100, 330, 150), leg(560, 800, 150)], box), false, "well above it");
    assert.equal(I.overJump([leg(100, 360, 346), leg(360, 100, 600)], box), false, "beside it, down to the next row");
    assert.equal(I.overJump([leg(100, 330, 700), leg(560, 800, 700)], box), false, "far below it");
    assert.equal(I.overJump([leg(100, 330, 346)], box), false, "one leg, no jump");
    assert.equal(I.overJump([leg(100, 330, 346), leg(560, 800, 346)], null), false, "no altar");
    assert.equal(I.overJump([leg(100, 330, 346)], box, { W: 1280 }), true, "the jump off the screen, on the way it walks");
    assert.equal(I.overJump([leg(330, 100, 346)], box, { W: 1280 }), false, "off the other side");
    assert.equal(I.overJump([{ x1: 330, y: 346 }], box, { W: 1280, dir: -1 }), false, "an exit the way given");
  });
  test("a drop just beside the box still crosses it: the marcher and its arch reach out to either side", () => {
    // a phone: down from a card above to one below, passing 3 px left of the altar
    const b = { x: 82, y: 310, w: 88, h: 48 };
    assert.equal(I.overJump([leg(165, 55, 252), leg(79, 189, 406)], b), true);
    assert.equal(I.overJump([leg(165, 30, 252), leg(50, 189, 406)], b), false, "a full reach clear of it");
    // a giver on the altar's own leg, 14 px right of it, leaving: away from it, not across
    assert.equal(I.overJump([{ x1: 184, y: 310 }], b, { W: 390, dir: 1 }), false, "away from it");
    assert.equal(I.overJump([{ x1: 184, y: 310 }], b, { W: 390, dir: -1 }), true, "across it");
  });
  test("leaving: never over the saint, and from below the altar to the nearer side", () => {
    const b = { x: 82, y: 310, w: 88, h: 48 };
    assert.equal(I.exitSide(184, 310, b, 390, 1), 1, "beside it, away from it");
    assert.equal(I.exitSide(184, 310, b, 390, -1), 1, "beside it, turned round");
    // a phone, at the table on the card below: both ways touch the box
    for (const d of [1, -1]) {
      assert.equal(I.overJump([{ x1: 102, y: 408 }], b, { W: 390, dir: d }), true);
      assert.equal(I.exitSide(102, 408, b, 390, d), -1, "left of its middle");
      assert.equal(I.exitSide(150, 408, b, 390, d), 1, "right of its middle");
      assert.equal(I.exitSide(102, 408, null, 390, d), d, "no altar");
    }
  });
  test("the bottom edge's walk runs through the altar only when the altar sits low on the screen", () => {
    assert.equal(I.edgeOverAltar({ x: 82, y: 740, w: 88, h: 48 }, 800), true, "its box on the bottom lane");
    assert.equal(I.edgeOverAltar({ x: 82, y: 650, w: 88, h: 48 }, 800), false, "well above it");
    assert.equal(I.edgeOverAltar({ x: 82, y: 810, w: 88, h: 48 }, 800), false, "below the screen");
    assert.equal(I.edgeOverAltar(null, 800), false, "no altar");
  });
  test("a pass along the bottom edge brings out no griller: he would drop onto the grill's card fixed to the screen, from the top bar", async () => {
    // a grill whose card is found wherever it is looked up
    const st = { grill: { boxes: new Map([["g", { x: 300, y: 200, w: 60, h: 40 }]]) }, grillEl: "g" }, run = { owner: null };
    assert.equal(await I.grillerOut({ C: { tied: false }, run, st, P: {} }), null, "a pass fixed to the screen: none");
    assert.equal(await I.grillerOut({ C: { tied: true }, run, st: {}, P: {} }), null, "on the cards, with no grill drawn: none either");
  });
});

describe("the art", () => {
  const A = I.ART, rows = (n, i = 0) => A[n].frames[i], at = (f, x, y) => (f[y] || "")[x] || ".";
  test("sizes and frame counts", () => {
    const want = { grelhador: [14, 22, 17], vizB: [14, 22, 17], noivo: [14, 22, 17], marM: [14, 22, 17], vizA: [14, 22, 17], noiva: [14, 22, 17], marF: [14, 22, 17], mulherArco: [14, 22, 17],
      miuA: [12, 17, 17], miuB: [12, 17, 17], veu: [16, 24, 17], pot: [9, 14, 3], pires: [9, 3, 4], moeda: [2, 2, 1], sardinha: [9, 4, 3], abano: [5, 6, 1], ramo: [4, 4, 1], flor: [3, 3, 1],
      papel: [8, 3, 1], arco: [24, 16, 2], homemLant: [14, 22, 17], lanterna: [5, 12, 2], jarro: [6, 8, 1], cesto: [8, 5, 1], trono: [20, 22, 1], papeis: [20, 22, 1], enfeites: [20, 22, 1], chamas: [20, 22, 1],
      grelha: [14, 10, 7], mesa: [26, 13, 3], festao: [16, 7, 5] };
    for (const [n, [w, h, k]] of Object.entries(want)) assert.deepEqual([rows(n)[0].length, rows(n).length, A[n].frames.length], [w, h, k], n);
  });
  test("every hand point is on the figure's grid", () => {
    for (const [H, w, h] of [[I.HAND.A, 14, 22], [I.HAND.K, 12, 17]]) {
      assert.equal(H.length, 17);
      for (const [x, y] of H) assert.ok(x >= 0 && x < w && y >= 0 && y < h, `${x},${y}`);
    }
  });
  test("the altar: one frame; row 0 empty; the saint at x 9-11, rows 1-6, of hair, face, habit, one pale pixel and the cord; nothing bright beside his head", () => {
    const t = I.TRONO;
    assert.equal(A.trono.frames.length, 1, "one frame: the figure cannot change");
    assert.match(t[0], /^\.+$/);
    for (let y = 1; y <= 6; y++) for (let x = 9; x <= 11; x++) assert.match(at(t, x, y), /[asbfw]/, `${x},${y}`);
    assert.equal(at(t, 9, 3), "f");
    assert.equal(at(t, 10, 5), "w");
    for (let y = 0; y <= 2; y++) for (let x = 7; x <= 13; x++) if (!(x >= 9 && x <= 11 && y >= 1)) assert.equal(at(t, x, y), ".", `${x},${y}`);
    // no candle glow centred within 14 px of his head (x 10, rows 1-2 of the sprite, drawn with its ring at TX)
    for (const [x, y] of I.CANDLE_AT) assert.ok(Math.hypot(x - (I.TX + 23), y - 6) >= 14, `${x},${y}`);
    for (const [n, f] of [["papeis", I.PAPEIS], ["enfeites", I.ENFEITES], ["chamas", I.CHAMAS]]) {
      for (let y = 0; y <= 6; y++) assert.match(f[y], /^\.+$/, `${n} row ${y}`);
      assert.match(f[7].slice(8, 13), /^\.+$/, `${n} row 7 under the saint`);
    }
  });
  test("the grill: no ember pixel above row 5, none when cold, ash or covered; no flame frame", () => {
    I.GRELHA.forEach((f, i) => { for (let y = 0; y < 5; y++) assert.doesNotMatch(f[y], /[EF]/, `frame ${i} row ${y}`); });
    for (const i of [0, 5, 6]) assert.equal(I.LIT.test(I.GRELHA[i].join("")), false, `frame ${i}`);
    for (const i of [1, 2, 3, 4]) assert.equal(I.LIT.test(I.GRELHA[i].join("")), true, `frame ${i}`);
    assert.equal(I.GRELHA.length, 7);
    assert.ok(Object.values(I.GRILL_STATES).every((v) => typeof v === "number"), "no stepped (flame) state");
  });
  test("a plain sardine; a folded verse of at most 3 × 2 px with no letters", () => {
    for (const f of A.sardinha.frames) assert.match(f.join(""), /^[.SDkGbf]+$/);
    for (const i of [1, 2]) {
      const f = rows("pot", i), pts = [];
      f.forEach((r, y) => [...r].forEach((c, x) => { if (c === "f" || c === "H") pts.push([x, y]); }));
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      assert.ok(Math.max(...xs) - Math.min(...xs) <= 2 && Math.max(...ys) - Math.min(...ys) <= 1, `pot ${i}`);
      assert.doesNotMatch(f.join(""), /k/);
    }
    assert.doesNotMatch(rows("pot", 0).join(""), /[fHK]/, "frame 0: bare");
  });
  test("garlands: paper swags of many colours, no red, no green; nowhere red beside green", () => {
    for (const f of A.festao.frames) assert.doesNotMatch(f.join(""), /[re]/);
    for (const [n, d] of Object.entries(A)) d.frames.forEach((f, i) => {
      for (let y = 0; y < f.length; y++) for (let x = 0; x < f[y].length; x++) if (f[y][x] === "r") {
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) assert.doesNotMatch(at(f, x + dx, y + dy), /[eBm]/, `${n} ${i} ${x},${y}`);
      }
    });
  });
  test("names: no fireworks, halo, clergy, cross, drink or flag", () => {
    const bad = /firework|rocket|halo|priest|padre|cross|cruz|wine|vinho|drink|beb|flag-pt/i;
    for (const n of [...Object.keys(A), ...Object.keys(I.F), ...Object.keys(I.GRILL_STATES), ...I.NAMES.map((x) => x.name)]) assert.doesNotMatch(n, bad, n);
  });
});
