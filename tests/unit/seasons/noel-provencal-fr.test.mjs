// Noël en Provence: its window (lead-up 17–23 Dec, the days 24–25 Dec, the
// days after 26–27 Dec), what each part and time of day shows, the wheat's
// seven steps and the santons one a day, the manger empty until the 25th, the
// thirteen desserts, the still candle flames and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "noel-provencal-fr";
const S = T.season(ID);
const I = S.internals;
const { ART, WHEAT, WHEAT_H, SANTON_ORDER, STABLE, CLOTH, CANDLE, DESSERTS, DISH_AT, DISH_KEEP, plan, wheatStep, santonCount, windowFrame } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const RISING = [null, true, false];
const ctx = (part, phase, o = {}) => ({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });
const LEAD = (k) => ({ dayIndex: k, daysToDay: 7 - k }), D24 = { dayIndex: 0 }, D25 = { dayIndex: 1 }, D26 = { daysFromDay: 1 }, D27 = { dayIndex: 1, daysFromDay: 2 };
const count = (g, ch) => g.join("").split(ch).length - 1;
const EVERY = [...[0, 1, 2, 3, 4, 5, 6].map((k) => ["lead", LEAD(k)]), ["day", D24], ["day", D25], ["after", D26], ["after", D27]];

describe(`${ID} on the calendar`, () => {
  test("lead-up 17–23 Dec, the days 24–25, after 26–27, nothing on 16 or 28, 2027–2031", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 16), null, `${y} 16`);
      for (let d = 17; d <= 23; d++) assert.deepEqual(beat(y, 12, d), [ID, "lead", d - 17], `${y} ${d}`);
      assert.deepEqual(beat(y, 12, 24), [ID, "day", 0]);
      assert.deepEqual(beat(y, 12, 25), [ID, "day", 1]);
      assert.deepEqual(beat(y, 12, 26), [ID, "after", 0]);
      assert.deepEqual(beat(y, 12, 27), [ID, "after", 1]);
      assert.equal(beat(y, 12, 28), null, `${y} 28`);
    }
  });
  test("a regional French show: its facts, its other names, through the card and switched off", () => {
    assert.equal(S.name, "Noël en Provence");
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Provence-Alpes-Côte d'Azur"]);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-12-17"), [ID, "lead"]);
    assert.deepEqual(at("2027-12-24"), [ID, "day"]);
    assert.deepEqual(at("2027-12-27"), [ID, "after"]);
    assert.equal(at("2027-12-28"), null);
    assert.equal(at("2027-12-24", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe(`${ID}: the seven lead days`, () => {
  test("the wheat takes one step a day, seven in all, each taller than the last, and is full from then on", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map((k) => wheatStep(ctx("lead", "morning", LEAD(k)))), [1, 2, 3, 4, 5, 6, 7]);
    for (const [part, o] of [["day", D24], ["day", D25], ["after", D27]]) assert.equal(wheatStep(ctx(part, "morning", o)), 7);
    assert.deepEqual(WHEAT_H, [2, 3, 5, 7, 9, 11, 13]);
    const top = (g) => g.length - g.findIndex((r) => /[^.]/.test(r));
    assert.deepEqual(WHEAT.map(top), WHEAT_H, "the drawn height");
    const ink = WHEAT.map((g) => g.join("").replace(/\./g, "").length);
    ink.slice(1).forEach((n, i) => assert.ok(n > ink[i], `step ${i + 2} is thicker: ${ink}`));
  });
  test("the colour: olive and pale at first, thick dark green on the 23rd", () => {
    assert.ok(/^[P.]*$/.test(WHEAT[0].join("")));
    assert.ok(!/[PL]/.test(WHEAT[6].join("")) && count(WHEAT[6], "D") > 0 && count(WHEAT[6], "F") > 0);
    assert.equal(new Set(WHEAT.map((g) => [...new Set(g.join("").replace(/\./g, ""))].sort().join(""))).size, 7, "seven different mixes");
  });
  test("one more santon each day, the day's one once it is set; the angel on the 24th", () => {
    for (let k = 0; k < 7; k++) {
      const c = ctx("lead", "morning", LEAD(k));
      assert.deepEqual([santonCount(c, {}), santonCount(c, { santon: true })], [k, k + 1]);
      assert.equal(plan(c, { santon: true }).angel, false);
    }
    assert.equal(SANTON_ORDER.length, 7);
    assert.equal(new Set(SANTON_ORDER).size, 7);
    for (const name of ["shepherd", "fishwife", "drummer", "ravi"]) assert.ok(SANTON_ORDER.slice(0, 4).includes(name), name);
    assert.equal(plan(ctx("day", "morning", D24)).angel, false);
    assert.equal(plan(ctx("day", "morning", D24), { angel: true }).angel, true);
    assert.equal(plan(ctx("day", "dusk", D24)).angel, true);
  });
});

describe(`${ID}: the manger`, () => {
  test("empty on every lead day and on the 24th, in every phase, until midnight; filled from the small hours of the 25th to the 27th", () => {
    for (const phase of PHASES) for (const rising of RISING) for (const [part, o] of EVERY) {
      const want = part === "after" || (part === "day" && o.dayIndex === 1);
      for (const st of [{}, { santon: true, angel: true, cloths: true, dishes: 13 }]) assert.equal(plan(ctx(part, phase, { ...o, rising }), st).infant, want, `${part} ${JSON.stringify(o)} ${phase} ${rising}`);
    }
  });
  test("both sides of midnight: the evening of the 24th is empty, the small hours that follow (the 25th) are filled", () => {
    assert.equal(plan(ctx("day", "night", { ...D24, rising: false })).infant, false);
    assert.equal(plan(ctx("day", "night", { ...D25, rising: true })).infant, true);
    // the card counts the small hours of the 25th as the 25th (a date starts at solar midnight)
    assert.deepEqual(beat(2027, 12, 25), [ID, "day", 1]);
  });
  test("the two stables differ only at the manger: a small still figurine", () => {
    const diff = STABLE[0].flatMap((r, y) => [...r].map((ch, x) => (ch !== STABLE[1][y][x] ? [x, y] : null)).filter(Boolean));
    assert.ok(diff.length >= 4 && diff.length <= 8);
    assert.ok(diff.every(([x, y]) => x >= 14 && x <= 20 && y >= 15 && y <= 17));
  });
});

describe(`${ID}: the story`, () => {
  test("every part, day and phase has a scene, in every weather", () => {
    for (const phase of PHASES) for (const rising of RISING) for (const [part, o] of EVERY) for (const family of ["clear", "rain", "snow", "fog", "storm", "exceptional"]) for (const n of [0, 1]) {
      const p = plan(ctx(part, phase, { ...o, rising, family }), {}, n);
      assert.ok(I.SCENES.includes(p.scene), `${part} ${phase} ${p.scene}`);
    }
  });
  test("lead days: quiet in the small hours, else the santon and the watering in turn", () => {
    assert.equal(plan(ctx("lead", "night", { ...LEAD(2), rising: true })).scene, "quiet");
    for (const phase of PHASES) assert.equal(plan(ctx("lead", phase, { ...LEAD(2), rising: false })).scene, "lead");
    assert.deepEqual([0, 1, 2].map((n) => plan(ctx("lead", "morning", LEAD(2)), {}, n).turn), ["santon", "water", "santon"]);
    assert.equal(plan(ctx("lead", "morning", LEAD(2))).table, null);
    assert.deepEqual([0, 1].map((n) => plan(ctx("lead", "morning", LEAD(2)), { santon: true }, n).turn), ["look", "water"], "once it is set, the crib is looked at");
  });
  test("24 December: ready by day, the cloths laid at dusk, the desserts and the shepherds in the evening", () => {
    assert.equal(plan(ctx("day", "night", { ...D24, rising: true })).scene, "quiet");
    for (const phase of ["dawn", "morning", "afternoon"]) {
      const p = plan(ctx("day", phase, D24));
      assert.deepEqual([p.scene, p.table.cloths, p.cupboard, p.sill], ["ready", 0, 1, true]);
    }
    const turns = (st) => [0, 1, 2].map((n) => plan(ctx("day", "morning", D24), st, n).turn);
    assert.deepEqual([turns({}), turns({ angel: true }), turns({ cloths: true }), turns({ angel: true, cloths: true })],
      [["angel", "cloths", "angel"], ["look", "cloths", "look"], ["angel", "water", "angel"], ["look", "water", "pile"]], "nothing done is done again");
    const dusk = plan(ctx("day", "dusk", D24)), laid = plan(ctx("day", "dusk", D24), { spread: 3, wheat: true, candles: true });
    assert.deepEqual([dusk.scene, dusk.table.cloths, dusk.table.wheat, dusk.sill], ["lay", 0, false, true]);
    assert.deepEqual([laid.table.cloths, laid.table.wheat, laid.table.candles, laid.table.lit, laid.table.dishes, laid.sill], [3, true, true, true, 0, false]);
    const served = { dishes: 13 };
    assert.deepEqual([0, 1].map((n) => plan(ctx("day", "night", D24), {}, n).turn), ["serve", "serve"], "the dishes first");
    assert.deepEqual([0, 1].map((n) => plan(ctx("day", "night", D24), served, n).turn), ["table", "shepherds"]);
    assert.equal(plan(ctx("day", "night", D24), served).table.dishes, 13);
  });
  test("a beat broken off goes on from what was seen: each cloth, the wheat, the dishes, the pile taken", () => {
    const dusk = (st) => { const p = plan(ctx("day", "dusk", D24), st); return [p.table.cloths, p.table.pile, p.table.wheat, p.table.candles, p.sill]; };
    assert.deepEqual(dusk({}), [0, 3, false, false, true]);
    assert.deepEqual(dusk({ spread: 2 }), [2, 1, false, false, true]);
    assert.deepEqual(dusk({ spread: 3, wheat: true }), [3, 0, true, false, false]);
    const eve = plan(ctx("day", "night", D24), { dishes: 9 }, 1);
    assert.deepEqual([eve.turn, eve.table.dishes], ["serve", 9]);
    const day = plan(ctx("day", "morning", D24), { cloths: true });
    assert.deepEqual([day.cupboard, day.table.pile], [null, 3], "out of the cupboard, on the table");
  });
  test("a figure stands beside what it tends, on the other side where the card has no room", () => {
    const L = { x0: 24, x1: 366 }, box = { x: 246, w: 132 }, at = (s) => (s < 0 ? box.x - 18 : box.x + box.w + 18);
    assert.deepEqual(I.standAt(L, 1, at), { s: -1, x: 228, turned: true });
    assert.deepEqual(I.standAt(L, -1, at), { s: -1, x: 228, turned: false });
    assert.deepEqual(I.standAt({ x0: 24, x1: 800 }, 1, at), { s: 1, x: 396, turned: false });
  });
  test("the cart with the lamb goes last, and nobody's place on the way reaches it", () => {
    assert.deepEqual(I.ORDER, ["piper", "shepherd", "carter"]);
    const half = I.ORDER.map((n) => ART[n].frames[0][0].length + 2); // half an outlined figure, px
    I.BACK.slice(1).forEach((b, i) => assert.ok(b - I.BACK[i] >= half[i] + half[i + 1], `${I.ORDER[i + 1]} keeps clear`));
  });
  test("a way that passes in front of the home's things is known, its jumps and the leap at its end too", () => {
    const L = (x0, x1, y) => ({ x0, x1, y }), box = { x: 300, y: 200, w: 100, h: 80 };
    assert.equal(I.crossings([L(40, 200, 500), L(230, 600, 600)], [box], 800), 0);
    assert.ok(I.crossings([L(40, 200, 280), L(500, 600, 280)], [box], 800) > 0, "a jump across it");
    assert.ok(I.crossings([L(40, 200, 260)], [box], 800) > 0, "the leap off the screen");
  });
  test("25 December: the table again, the wheat among the thirteen dishes, in every phase", () => {
    assert.equal(plan(ctx("day", "night", { ...D25, rising: true })).scene, "return");
    for (const phase of PHASES) {
      const p = plan(ctx("day", phase, D25));
      assert.deepEqual([p.table.cloths, p.table.wheat, p.table.dishes, p.sill], [3, true, 13, false]);
    }
  });
  test("26 and 27 December: the wheat and the crib stay, the dishes thin out", () => {
    assert.equal(plan(ctx("after", "morning", D26)).table.dishes, 8);
    assert.equal(plan(ctx("after", "morning", D27)).table.dishes, 4);
    for (const o of [D26, D27]) assert.deepEqual([plan(ctx("after", "morning", o)).scene, plan(ctx("after", "morning", o)).table.wheat, plan(ctx("after", "morning", o)).santons], ["keep", true, 7]);
  });
  test("the window: the sky by time of day and weather, the wind in the cypress", () => {
    const f = (o) => windowFrame(ctx("lead", "morning", o));
    assert.equal(new Set([f({}), f({ family: "cloudy", condition: "cloudy" }), f({ family: "rain", condition: "rainy" }), f({ family: "snow", condition: "snowy" }), f({ family: "fog", condition: "fog" }), f({ condition: "windy" })]).size, 6);
    assert.ok(windowFrame(ctx("lead", "night")) >= 20);
    for (const fr of [0, 1, 2].flatMap((l) => [0, 1, 2, 3, 4].flatMap((s) => [l * 10 + s * 2, l * 10 + s * 2 + 1]))) assert.ok(fr < ART.window.frames.length);
  });
});

describe(`${ID}: the weather`, () => {
  test("a storm: rain on the pane and the cypress bent; the wind alone bends it under a clear sky", () => {
    const { SKY } = I, day = (o) => windowFrame(ctx("lead", "morning", o));
    assert.equal(day({ family: "storm", condition: "lightning-rainy" }), SKY.rain * 2 + 1);
    assert.equal(day({ family: "rain", condition: "rainy" }), SKY.rain * 2);
    assert.equal(day({ family: "partly", condition: "windy" }), SKY.clear * 2 + 1);
    assert.equal(day({ family: "clear" }), SKY.clear * 2);
    const top = (f) => ART.window.frames[f].slice(6, 20).join("");
    assert.notEqual(top(SKY.rain * 2 + 1), top(SKY.rain * 2), "the cypress stands another way");
  });
  test("fog pales the hills and the cypress in flat colours", () => {
    const g = ART.window.frames[I.SKY.fog * 2].join("");
    assert.ok(!/[c7h]/.test(g) && /\(/.test(g) && /</.test(g));
  });
  test("snow lies higher against the pane than the saucers before it", () => {
    const g = ART.window.frames[I.SKY.snow * 2], rim = 30 - (ART.saucer.frames[0].length + 2);
    for (const x of [2, 17, 20, 34, 37, 51]) assert.ok(/[nH]/.test(g[rim - 3][x]), `column ${x}`);
  });
  test("the light on the wheat: a clear or partly clear sky, until nightfall, only on the sill", () => {
    const sun = (phase, family, sill) => I.sunOnWheat(ctx("lead", phase, { family }), sill);
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) for (const family of ["clear", "partly"]) assert.equal(sun(phase, family), true, `${phase} ${family}`);
    for (const family of ["cloudy", "rain", "storm", "snow", "fog", "exceptional"]) assert.equal(sun("morning", family), false, family);
    assert.equal(sun("night", "clear"), false);
    assert.equal(sun("morning", "clear", false), false, "the wheat is on the table");
  });
  test("the wind sheets: every cloak and the cart's ribbons blow, a standing figure too", () => {
    for (const who of I.ORDER) {
      const calm = ART[who].frames, wind = ART[`${who}Wind`].frames;
      assert.equal(calm.length, wind.length, who);
      calm.forEach((g, i) => assert.notEqual(g.slice(11, 19).join(""), wind[i].slice(11, 19).join(""), `${who} ${i}: the cloak`));
      calm.forEach((g, i) => assert.equal(g.slice(0, 8).join(""), wind[i].slice(0, 8).join(""), `${who} ${i}: the head, and the lamb, stay`));
    }
    const ribbons = (g) => g.slice(13, 16).map((r) => r.slice(0, 4)).join("");
    assert.notEqual(ribbons(ART.carter.frames[6]), ribbons(ART.carterWind.frames[6]));
  });
});

describe(`${ID}: sprites and content`, () => {
  test("every frame of a sprite the same size, every letter in the palette", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in I.NP_PAL, `${k}: ${ch}`);
    }
  });
  test("thirteen desserts, each with its own place; fewer of them after the day", () => {
    assert.equal(DESSERTS.length, 13);
    assert.equal(new Set(DESSERTS.map(([, f]) => f.join(""))).size, 13);
    assert.equal(DISH_AT.length, 13);
    for (const [n, list] of Object.entries(DISH_KEEP)) assert.equal(new Set(list).size, +n);
  });
  test("three white cloths, each smaller than the one below, so all three hems show", () => {
    assert.equal(CLOTH.length, 3);
    const hem = (g) => g.reduce((low, r, y) => (/[^.]/.test(r) ? y : low), 0);
    const wide = (g) => Math.max(...g.map((r) => r.replace(/\./g, "").length));
    assert.ok(hem(CLOTH[0]) > hem(CLOTH[1]) && hem(CLOTH[1]) > hem(CLOTH[2]), "each hem higher than the one below");
    assert.ok(wide(CLOTH[0]) > wide(CLOTH[1]) && wide(CLOTH[1]) > wide(CLOTH[2]), "each narrower");
  });
  test("no thyme stands behind the stable; the seven santons fit beside it, those on the hill apart from the front row", () => {
    const w = (ART.thyme.frames[0][0].length + 2) * 2, stable = [I.CRIB_STABLE_X * 2, (I.CRIB_STABLE_X + STABLE[0][0].length + 2) * 2];
    for (const x of I.THYME_AT) assert.ok(x + w <= stable[0] || x >= stable[1], `thyme at ${x}`);
    const front = SANTON_ORDER.filter((n) => !I.UP_HILL[n]).map((n) => [I.CRIB_X[n], I.CRIB_X[n] + ART[`santon-${n}`].frames[0][0].length]).sort((a, b) => a[0] - b[0]);
    front.slice(1).forEach(([l], i) => assert.ok(l >= front[i][1], "the front row side by side"));
    assert.ok(!SANTON_ORDER.includes("elder") && SANTON_ORDER.includes("herder"));
  });
  test("no thyme stands behind the shepherd's sheep", () => {
    const [l, r] = [(I.CRIB_X.shepherd + 8) * 2, (I.CRIB_X.shepherd + 16) * 2], w = (ART.thyme.frames[0][0].length + 2) * 2;
    for (const x of I.THYME_AT) assert.ok(x + w <= l || x >= r, `thyme at ${x}`);
  });
  test("a candle flame is one still picture, unlit or lit", () => {
    assert.equal(CANDLE.length, 2);
    assert.ok(!/[fi]/.test(CANDLE[0].join("")) && /f/.test(CANDLE[1].join("")));
  });
});
