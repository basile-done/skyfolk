// Carnaval (Limburg, Noord-Brabant; the Sunday to Tuesday before Ash
// Wednesday, with the Friday and Saturday before and Ash Wednesday after):
// the calendar for 2027 to 2031 and its meeting with karneval-de, the scene
// for each day and time of day (the key handed over once on Sunday evening,
// the burial then the band's farewell on Tuesday evening, the turns of
// Monday and Tuesday), the weather's choices, and the pictures (every face
// the one skin colour, the cast's allow-list, three feathers for the prince
// and two for the adjutant, a plain straw figure).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "carnaval-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d, list = [S]) => { const b = T.resolveDate(T.DAY.num(y, m, d), list); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, daysToDay: 0, daysFromDay: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const DAYS = { fri: { part: "lead", dayIndex: 0, daysToDay: 2 }, sat: { part: "lead", dayIndex: 1, daysToDay: 1 }, sun: { dayIndex: 0 }, mon: { dayIndex: 1 }, tue: { dayIndex: 2 }, wed: { part: "after", daysFromDay: 1 } };
const chars = (rows) => rows.join("");

describe("Carnaval on the calendar", () => {
  // by hand from Western Easter: 28 Mar 2027, 16 Apr 2028, 1 Apr 2029, 21 Apr 2030, 13 Apr 2031
  const YEARS = { 2027: [2, 5], 2028: [2, 25], 2029: [2, 9], 2030: [3, 1], 2031: [2, 21] };
  test("2027 to 2031: Friday and Saturday lead up, Sunday to Tuesday the days, Ash Wednesday after; nothing on the Thursdays either side", () => {
    for (const [y, [m, d]] of Object.entries(YEARS)) {
      const day = (k) => { const t = new Date(Date.UTC(+y, m - 1, d + k)); return beat(+y, t.getUTCMonth() + 1, t.getUTCDate()); };
      assert.equal(day(-1), null, `${y} Thursday before`);
      assert.deepEqual([0, 1, 2, 3, 4, 5].map(day), [[ID, "lead", 0], [ID, "lead", 1], [ID, "day", 0], [ID, "day", 1], [ID, "day", 2], [ID, "after", 0]], y);
      assert.equal(day(6), null, `${y} Thursday after`);
    }
    assert.deepEqual(beat(2028, 2, 29), [ID, "day", 2], "Tuesday 29 February 2028");
    assert.deepEqual(beat(2028, 3, 1), [ID, "after", 0]);
  });
  test("with karneval-de: its main days have the Friday and Saturday; the two take turns from Sunday to Tuesday and on Ash Wednesday", () => {
    const k = T.season("karneval-de"), both = [S, k], all = (y, m, d) => T.resolveAll(T.DAY.num(y, m, d), both).map((b) => [b.id, b.part]).sort();
    for (const [y, m, d] of [[2027, 2, 5], [2027, 2, 6]]) assert.deepEqual(all(y, m, d), [["karneval-de", "day"]]);
    for (const d of [7, 8, 9]) assert.deepEqual(all(2027, 2, d), [[ID, "day"], ["karneval-de", "day"]]);
    assert.deepEqual(all(2027, 2, 10), [[ID, "after"], ["karneval-de", "after"]]);
  });
  test("the facts: Easter − 49 for three days, two days before and one after, the Netherlands, Limburg and Noord-Brabant, its Limburg name", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["westernEaster", -49, 3]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 1]);
    assert.ok(!S.parts.lead.phases && !S.parts.day.phases && !S.parts.after.phases, "every part plays in every phase");
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Limburg", "Noord-Brabant"]);
    assert.deepEqual(S.aka, ["Vastelaovend"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "Carnaval");
  });
  test("seasonal_preview picks each part", () => {
    for (const part of ["lead", "day", "after"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story", () => {
  const table = (day, st) => cells(DAYS[day]).map((c) => { const p = I.plan(c, st); return p.opener ? [p.opener, p.scene] : p.scene; });
  test("the scene for every day and time of day (a fresh date)", () => {
    assert.deepEqual(table("fri"), ["line", "line", "dress", "dress", "out", "out"]);
    assert.deepEqual(table("sat"), ["homeward", "build", "build", "build", "build", "out"]);
    assert.deepEqual(table("sun"), ["hall", "hall", "key", "float", "float", ["key", "float"]]);
    assert.deepEqual(table("mon"), ["homeward", "homeward", "band", ["band", "polonaise"], ["polonaise", "band"], ["polonaise", "band"]]);
    assert.deepEqual(table("tue"), ["homeward", "homeward", "band", ["float", "carry"], "carry", ["burial", "farewell"]]);
    assert.deepEqual(table("wed"), ["lantern", "herring", "herring", "herring", "herring", "herring"]);
  });
  test("Sunday evening opens with the key only while the date has not seen it; Tuesday evening buries the figure, then the band's farewell", () => {
    assert.deepEqual(table("sun", { key: true })[5], "float");
    assert.equal(I.plan(cells(DAYS.sun)[0]).opener, null, "never in the small hours");
    assert.deepEqual(table("tue", { buried: true })[5], "farewell");
    const ev = cells(DAYS.tue)[5];
    assert.equal(I.sceneAt(I.plan(ev, {}), 0), "burial");
    assert.equal(I.sceneAt(I.plan(ev, { buried: true }), 0), "farewell");
  });
  test("the turns of Monday and Tuesday afternoon go from one sequence to the next", () => {
    const at = (day, k) => [0, 1, 2, 3].map((seq) => I.sceneAt(I.plan(cells(DAYS[day])[k]), seq));
    assert.deepEqual(at("mon", 3), ["band", "polonaise", "band", "polonaise"]);
    assert.deepEqual(at("mon", 5), ["polonaise", "band", "polonaise", "band"]);
    assert.deepEqual(at("tue", 3), ["float", "carry", "float", "carry"]);
  });
  test("the four day shapes: every date plays its own custom in each", () => {
    const shapes = { night: [0, 5], day: [2, 3], dawnDusk: [0, 1, 4, 5], noNight: [1, 2, 3, 4] };
    const own = { fri: ["line", "dress", "out"], sat: ["build", "out", "homeward"], sun: ["hall", "key", "float"], mon: ["band", "polonaise"], tue: ["band", "carry", "burial", "float"], wed: ["herring", "lantern"] };
    for (const [shape, ks] of Object.entries(shapes)) for (const day of Object.keys(DAYS)) {
      const seen = ks.flatMap((k) => { const p = I.plan(cells(DAYS[day])[k], {}); return [p.opener, p.scene].filter(Boolean); });
      assert.ok(seen.some((k) => own[day].includes(k)), `${shape} ${day}: ${seen}`);
    }
  });
  test("the weather: a sheet over the float in rain, feathers flat and no stop in wild weather, the kerchief chase in wind, one café in the heat, lamps from dusk and in fog", () => {
    const at = (family, extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family], ...extra }));
    assert.deepEqual(["clear", "rain", "storm", "snow"].map((f) => at(f, DAYS.sat).cover), [false, true, false, false]);
    assert.deepEqual(["clear", "storm", "exceptional", "rain"].map((f) => at(f).flat), [false, true, true, false]);
    assert.deepEqual([at("partly").chase, at("partly", { condition: "windy" }).chase, at("cloudy", { condition: "windy-variant" }).chase, at("storm").chase, at("rain").chase], [false, true, true, true, false]);
    assert.deepEqual([at("clear").cafes, at("clear", { band: "hot" }).cafes], [2, 1]);
    assert.deepEqual([at("clear").lit, at("clear", { phase: "dusk" }).lit, at("fog").lit, at("clear", { phase: "night" }).lit], [false, true, true, true]);
    assert.deepEqual([at("clear", { band: "freezing" }).slip, at("clear", { band: "freezing" }).frost, at("snow", { band: "freezing" }).slip], [true, true, false]);
  });
  test("in rain the umbrellas go to free hands: the polonaise's leader, the onlookers; the band's and the carriers' hands are full", () => {
    const look = T.looks(ctx({ family: "rain", condition: "rainy" }));
    assert.equal(look.acc, "umbrella");
    assert.deepEqual([0, 1, 4].map((i) => I.lookFor(look, "polonaise", i, "kielA").acc), ["umbrella", null, null]);
    assert.deepEqual(I.BAND.map((k, i) => I.lookFor(look, "band", i, k).acc), [null, null, null]);
    assert.deepEqual([0, 1, 2].map((i) => I.lookFor(look, "carry", i, "kielA").acc), [null, null, null]);
    assert.deepEqual([0, 1].map((i) => I.lookFor(look, "float", i, "kok").acc), ["umbrella", "umbrella"]);
  });
  test("every part, weather, band and time of day plans a written scene", () => {
    for (const day of Object.keys(DAYS)) for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ ...DAYS[day], family: f, condition: cond, band })) for (const st of [{}, { key: true, buried: true }]) {
      const P = I.plan(c, st);
      for (const k of [P.opener, P.scene].filter(Boolean)) assert.ok(I.SCENES[k] || I.ROUTED[k], `${day} ${f} ${band} ${c.phase}: ${k}`);
    }
    const written = [...Object.keys(I.SCENES), ...Object.keys(I.ROUTED)].sort();
    assert.deepEqual([...new Set(Object.values(I.DAYS).flat(2).concat("key", "burial"))].sort(), written, "every scene played is written, and every scene written is played");
    for (const k of Object.keys(I.SCENES)) assert.ok(I.NEED[k] && I.STROLL[k], k);
  });
});

describe("the pictures", () => {
  const same = (frames) => frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length));
  const CASTART = { ...I.FOLK, prins: I.PRINS, adjudant: I.ADJUDANT, ...I.MUZ };
  test("every sheet's frames are the same size, and every colour is the show's palette", () => {
    const all = { ...CASTART, tractor: I.TRACTOR, wagen: I.WAGEN, raadhuis: I.RAAD, cafe: I.CAFE, lijn: I.LIJN, kuil: I.KUIL, kielHang: I.KIEL_HANG, doekHang: I.DOEK_HANG, ...I.SMALL };
    for (const [k, f] of Object.entries(all)) {
      assert.ok(same(f), k);
      for (const ch of new Set(f.map(chars).join(""))) assert.ok(ch === "." || ch in I.CV, `${k}: ${ch}`);
    }
  });
  test("every face is the one skin colour with two dark eyes, in every frame", () => {
    assert.equal(I.CV.s, T.PAL.s);
    for (const [k, frames] of Object.entries(CASTART)) frames.forEach((f, i) => {
      if (k.startsWith("kiel") || k.startsWith("burger") || k.startsWith("bouwer") || k === "kok" || k === "eend") if (i === I.FF.over) return;
      const y = f.findIndex((r) => /sksks/.test(r));
      assert.ok(y >= 0, `${k} ${i}: a face`);
      const x0 = f[y].indexOf("sksks");
      for (const r of [y, y + 1]) assert.match(f[r].slice(x0, x0 + 5), /^[ska]+$/, `${k} ${i} row ${r}`);
    });
  });
  test("the cast is the allow-list: smocks, plain coats, overalls, the cook, the duck, the prince, his adjutant and the band", () => {
    const names = new Set([...Object.keys(I.FOLK).map((k) => k.replace(/[A-C]$/, "")), "prins", "adjudant", "muzikant"]);
    assert.deepEqual([...names].sort(), [...I.CAST].sort());
  });
  test("a laden walk is two frames with the arm up; the prince walks with the key held high", () => {
    for (const f of Object.values(I.FOLK)) { assert.equal(f.length, I.FF.laden + 2); assert.notDeepEqual(f[I.FF.laden], f[I.FF.laden + 1]); assert.deepEqual(f[I.FF.laden].slice(0, 16), f[I.FF.carry].slice(0, 16)); }
    for (const i of [I.PF.march, I.PF.march + 1]) assert.deepEqual(I.PRINS[i].slice(0, 20), I.PRINS[I.PF.high].slice(0, 20), `${i}`);
    assert.notDeepEqual(I.PRINS[I.PF.march], I.PRINS[I.PF.march + 1]);
  });
  test("three pheasant feathers on the prince's hat, two on the adjutant's", () => {
    const feathers = (f) => new Set(f.slice(0, 8).flatMap((r) => [...r].map((ch, x) => (ch === "P" || ch === "p") && x < 6 ? x : -1).filter((x) => x >= 0))).size;
    for (let i = 0; i <= 8; i++) { assert.equal(feathers(I.PRINS[i]), 3, `prince ${i}`); assert.equal(feathers(I.ADJUDANT[i]), 2, `adjutant ${i}`); }
    assert.equal(feathers(I.PRINS[I.PF.bare]), 0, "the hat off at the chest");
  });
  test("the town hall, the plot and the float are buildings and things only; the straw figure is straw only", () => {
    for (const [k, frames] of Object.entries({ raadhuis: I.RAAD, kuil: I.KUIL, wagen: I.WAGEN })) for (const f of frames) assert.doesNotMatch(chars(f), /s/, k);
    assert.deepEqual([...new Set(chars(I.SMALL.stropop[0]).replace(/\./g, ""))].sort(), ["Z", "z"]);
  });
  test("the key hangs on the hook only in the town hall's first frame; the doors open on the lit hall in the third", () => {
    for (let i = 0; i < I.RAAD.length; i++) {
      assert.equal(/G{3}/.test(I.RAAD[i].slice(24, 28).join("|")), i % 3 === 0, `key ${i}`);
      assert.equal(I.RAAD[i][28][14] === "f", i % 3 === 2, `open ${i}`);
    }
  });
  test("the small props are the herring and its plate, the lantern, the spade, the straw figure, the key, a feather and a note", () => {
    assert.deepEqual(Object.keys(I.SMALL).sort(), ["haring", "lantaarn", "noot", "schop", "sleutel", "stropop", "tafeltje", "veer"]);
  });
});
