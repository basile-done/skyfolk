// Os Maios: the eve (30 April), the day (1 May) and the afterglow (2–3 May)
// on the calendar; the scene of every part, day and phase with its turns; how
// many units are built, cards propped and dolls still out when a window opens
// and how far it may go; the plan in every weather; and the sprite rules (a
// closed list of pictures, four doll kinds with blank identical sack faces and
// no skin, cards of verse with three lines and nothing to read, a plain glass).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "maios-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const wx = (family) => ({ family, condition: FAMILIES[family] });
// The six cells of a day: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (part, extra = {}) => CELLS.map(([phase, rising]) => ctx(part, { phase, rising, ...extra }));
const PARTS = [["lead", 0], ["day", 0], ["after", 0], ["after", 1]];

describe("Os Maios on the calendar", () => {
  test("2027 to 2031: the eve 30 April, the day 1 May, the afterglow 2 and 3 May; nothing on 29 April or 4 May", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 29), null, `${y}`);
      assert.deepEqual(beat(y, 4, 30), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 5, 1), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 5, 2), [ID, "after", 0], `${y}`);
      assert.deepEqual(beat(y, 5, 3), [ID, "after", 1], `${y}`);
      assert.equal(beat(y, 5, 4), null, `${y}`);
    }
  });
  test("the facts: fixed 1 May, one day before and two after, no phases, Portugal, the Algarve, snow caps, its name", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 5, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 2]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Algarve"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Os Maios");
  });
  test("seasonal_preview picks each part", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:lead`), [ID, "lead", 0]);
    assert.deepEqual(pick(`${ID}:day`), [ID, "day", 0]);
    assert.deepEqual(pick(`${ID}:after:1`), [ID, "after", 1]);
  });
});

describe("the story: a scene for every part, day and phase", () => {
  const scenes = (part, dayIndex, s) => cells(part, { dayIndex }).map((c) => I.sceneOf(c, s));
  test("the 24 cells, first sequence and second (four scenes)", () => {
    assert.deepEqual(scenes("lead", 0, { step: 0, n: 4 }), ["gather", "gather", "gather", "face", "stuff", "stuff"]);
    assert.deepEqual(scenes("lead", 0, { step: 0, n: 4, units: 6 }).slice(4), ["rest", "rest"]);
    assert.deepEqual(scenes("lead", 0, { step: 1, n: 4, units: 6 }).slice(4), ["peek", "peek"]);
    assert.deepEqual(scenes("day", 0, { step: 0, n: 4, r: 0.5 }), ["last", "greet", "visit", "visit", "stroll", "night"]);
    assert.deepEqual(scenes("day", 0, { step: 1, n: 4, r: 0.2, units: 8 }), ["cards", "figs", "visit", "tidy", "stroll", "night"]);
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: true }), { step: 3, n: 4, units: 8, cards: 4 }), "peek");
    assert.deepEqual(scenes("after", 0, { step: 0, n: 4 }), ["night", "night", "visit", "tidy", "stroll", "night"]);
    assert.deepEqual(scenes("after", 1, { step: 0, n: 4 }), ["night", "night", "visit", "prop", "home", "home"]);
    assert.deepEqual(scenes("after", 1, { step: 1, n: 4, out: 0 }).slice(5), ["bench"]);
    assert.equal(I.sceneOf(ctx("after", { dayIndex: 1, phase: "dusk" }), { step: 2, n: 4, out: 2 }), "stroll", "half go home at dusk");
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: null }), { step: 0, n: 4 }), "night", "an unknown rising is the evening");
  });
  test("the morning: the tipped cap only in a window's first sequence, one time in three; the boy among the dolls in odd sequences, one time in two, only when he may sit", () => {
    const c = ctx("day", { phase: "morning", rising: true });
    assert.equal(I.sceneOf(c, { step: 0, n: 3, r: 0.2 }), "greet");
    assert.equal(I.sceneOf(c, { step: 0, n: 3, r: 0.5 }), "visit");
    assert.equal(I.sceneOf(c, { step: 2, n: 3, r: 0.1 }), "visit");
    assert.equal(I.sceneOf(c, { step: 1, n: 3, r: 0.7 }), "sitin");
    assert.equal(I.sceneOf(c, { step: 1, n: 3, r: 0.3 }), "visit");
    for (const f of ["rain", "snow"]) assert.equal(I.sceneOf(ctx("day", { phase: "morning", rising: true, ...wx(f) }), { step: 1, n: 3, r: 0.7, brolly: true }), "visit", f);
    assert.equal(I.sceneOf(ctx("day", { phase: "morning", rising: true, band: "freezing" }), { step: 1, n: 3, r: 0.7 }), "visit");
  });
  test("weather scenes: exceptional is one plain pass; a storm holds the seated dolls; rain covers the couple first; wind takes the hat in odd sequences", () => {
    for (const [p, i] of PARTS) for (const c of cells(p, { dayIndex: i, ...wx("exceptional") })) assert.equal(I.sceneOf(c, { step: 1, n: 3 }), "pass");
    assert.equal(I.sceneOf(ctx("day", wx("storm")), { step: 0, n: 3 }), "hold");
    assert.equal(I.sceneOf(ctx("lead", { phase: "morning", ...wx("storm") }), { step: 0, n: 3 }), "gather", "nothing seated yet");
    assert.equal(I.sceneOf(ctx("lead", { phase: "dusk", ...wx("storm") }), { step: 0, n: 3 }), "stuff", "building goes on, hurried");
    assert.equal(I.sceneOf(ctx("day", wx("rain")), { step: 0, n: 3 }), "cover");
    assert.equal(I.sceneOf(ctx("day", wx("rain")), { step: 0, n: 3, brolly: true }), "visit");
    assert.equal(I.sceneOf(ctx("day", wx("rain")), { step: 1, n: 3 }), "tidy");
    assert.equal(I.sceneOf(ctx("lead", { phase: "dusk", ...wx("rain") }), { step: 0, n: 3 }), "stuff");
    const w = ctx("day", { family: "partly", condition: "windy" });
    assert.deepEqual([0, 1, 2, 3].map((step) => I.sceneOf(w, { step, n: 3 })), ["visit", "blow", "visit", "blow"]);
    assert.equal(I.sceneOf(ctx("after", { dayIndex: 1, phase: "night", family: "partly", condition: "windy" }), { step: 1, n: 3, out: 0 }), "bench", "no hat to take");
  });
  test("nobody sits in rain, storm, snow, exceptional weather or a frost: rest and bench give way to peek", () => {
    for (const f of ["rain", "snow"]) {
      assert.equal(I.sceneOf(ctx("lead", { phase: "dusk", ...wx(f) }), { step: 0, n: 3, units: 4 }), "peek", f);
      assert.equal(I.sceneOf(ctx("after", { dayIndex: 1, phase: "night", ...wx(f) }), { step: 1, n: 3, out: 0, brolly: true }), "peek", f);
    }
  });
  test("plan and sceneOf take a context alone", () => {
    for (const [p, i] of PARTS) for (const c of cells(p, { dayIndex: i })) for (const s of [undefined, 1, 2]) {
      assert.equal(typeof I.sceneOf(c, s), "string");
      assert.equal(typeof I.plan(c, s).scene, "string");
    }
  });
});

describe("building, the cards of verse and going home", () => {
  const PH = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false], ["night", null]];
  test("unitsAt: the table for n = 1 to 4", () => {
    for (let n = 1; n <= 4; n++) {
      const most = 2 * Math.max(1, n - 1), all = 2 * n;
      const want = { lead: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 2], [2, most], [2, most]], day: [[most, all], ...Array(6).fill([all, all])], after: Array(7).fill([all, all]) };
      for (const part of ["lead", "day", "after"]) PH.forEach(([ph, r], i) => assert.deepEqual(I.unitsAt(part, ph, r, n), want[part][i], `${part} ${ph} ${r} n=${n}`));
    }
  });
  test("unitsAt: 0 <= open <= cap <= 2n", () => {
    for (let n = 0; n <= 4; n++) for (const part of ["lead", "day", "after"]) for (const [ph, r] of PH) {
      const [o, c] = I.unitsAt(part, ph, r, n);
      assert.ok(o >= 0 && o <= c && c <= 2 * n, `${part} ${ph} n=${n}: ${o} ${c}`);
    }
  });
  test("cardsAt: none on the eve, propped in the day's small hours, all from then on", () => {
    for (let n = 1; n <= 4; n++) for (const [ph, r] of PH) {
      assert.deepEqual(I.cardsAt("lead", ph, r, n), [0, 0]);
      assert.deepEqual(I.cardsAt("day", ph, r, n), ph === "night" && r === true ? [0, n] : [n, n]);
      assert.deepEqual(I.cardsAt("after", ph, r, n), [n, n]);
    }
  });
  test("outAt: nobody goes home before the last afternoon; half at dusk on 3 May, the rest that evening; the rag doll is never taken", () => {
    for (let m = 1; m <= 4; m++) for (const [part, i] of PARTS) for (const [ph, r] of PH) {
      const [o, fl] = I.outAt(part, i, ph, r, m), h = Math.ceil(m / 2);
      const want = part === "after" && i === 1 ? (ph === "dusk" ? [m, h] : ph === "night" && r !== true ? [h, 0] : [m, m]) : [m, m];
      assert.deepEqual([o, fl], want, `${part}:${i} ${ph} ${r} m=${m}`);
    }
    assert.deepEqual([1, 2, 3, 4].map(I.takeable), [2, 3, 4, 4]);
    assert.ok(I.TAKE.every(([k]) => k !== 3), "the rag doll's scene is not in the list");
    assert.deepEqual(I.TAKE.slice(0, 2), [[0, 0], [0, 1]], "the couple go last, the man last of all");
  });
});

describe("weather and temperature", () => {
  const all = [];
  for (const [part, dayIndex] of PARTS) for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx(part, { dayIndex, phase, rising, band, ...wx(f) }));
  test("the dolls, the cards and the hat per weather", () => {
    for (const c of all) {
      const p = I.plan(c), wet = c.family === "rain" || c.family === "storm";
      assert.equal(p.pose, wet || p.sag ? 1 : 0);
      assert.equal(p.pal, wet ? "wet" : "dry");
      assert.equal(p.verseF, { rain: 1, storm: 3, snow: 2 }[c.family] || 0);
      assert.equal(p.hatF, wet ? 3 : 0);
      assert.equal(p.sag, c.part === "after" && c.dayIndex === 1);
      assert.equal(p.snow, c.family === "snow");
    }
  });
  test("storm and exceptional: no stops, no laughing; the stops otherwise", () => {
    for (const c of all) {
      const p = I.plan(c), wild = c.family === "storm" || c.family === "exceptional";
      if (wild) assert.deepEqual([p.stops, p.laugh], [0, false]);
      else assert.equal(p.stops, ["rain", "snow"].includes(c.family) || c.band === "hot" || c.part === "after" || c.phase === "afternoon" ? 1 : 2);
    }
  });
  test("nobody sits in rain, storm, snow, exceptional weather or a frost", () => {
    for (const c of all) assert.equal(I.plan(c).sit, !(["rain", "storm", "snow", "exceptional"].includes(c.family) || c.band === "freezing"));
  });
  test("the umbrella only in rain, on the day and after; the hat never blows in rain or storm; holding only in storm; the lamp at dusk, night and in fog", () => {
    for (const c of all) {
      const p = I.plan(c);
      assert.equal(p.brolly, c.family === "rain" && c.part !== "lead");
      assert.equal(p.hold, c.family === "storm");
      if (c.family === "rain" || c.family === "storm") assert.equal(p.blow, false);
      assert.equal(p.lamps, c.phase === "night" || c.phase === "dusk" || c.family === "fog");
    }
    const w = I.plan(ctx("day", { family: "partly", condition: "windy" }));
    assert.deepEqual([w.blow, w.wisps], [true, true]);
    assert.deepEqual([I.plan(ctx("day")).blow, I.plan(ctx("day")).wisps], [false, false]);
  });
});

describe("the art", () => {
  const A = I.ART, str = (f) => f.join("");
  test("the pictures are exactly these, with these sizes and frame counts", () => {
    const want = {
      maker: [12, 19, 13], lad: [12, 17, 13], walker: [12, 19, 11], makerSnow: [14, 21, 13], ladSnow: [14, 19, 13], walkerSnow: [14, 21, 11],
      makerShades: [14, 21, 13], ladShades: [14, 19, 13], walkerShades: [14, 21, 11],
      doll: [10, 17, 12], dollWet: [10, 17, 12], dollAlt: [10, 17, 12], dollSnow: [12, 19, 12], hat: [11, 4, 4], hatSnow: [13, 6, 4],
      seat: [26, 12, 4], verse: [8, 9, 4], sheaf: [10, 6, 2], clothes: [8, 6, 2], heap: [12, 8, 4], carried: [14, 7, 3], plate: [9, 5, 3],
      fig: [3, 3, 1], lamp: [5, 8, 1], ha: [5, 5, 2], sack: [6, 6, 2],
    };
    assert.deepEqual(Object.keys(A).sort(), Object.keys(want).sort());
    for (const [n, [w, h, k]] of Object.entries(want)) {
      assert.deepEqual([A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length], [w, h, k], n);
      for (const f of A[n].frames) { assert.equal(f.length, h, n); for (const r of f) assert.equal(r.length, w, n); }
    }
  });
  test("the dolls: four kinds, nobody: no skin anywhere, two eyes and the same broken stitch for a mouth, well under the eyes", () => {
    assert.deepEqual(I.KINDS, ["man", "woman", "fisher", "rag"]);
    for (const n of ["doll", "carried", "sack"]) A[n].frames.forEach((f, i) => assert.doesNotMatch(str(f), /s/, `${n} ${i}`));
    I.DOLL.forEach((f, i) => {
      const pose = i % 3;
      if (pose === 2) {
        for (let y = 0; y < 5; y++) assert.match(f[y], /^\.+$/, `doll ${i} row ${y}`);
        assert.match(f[5], /^\.+[YJn]+\.+$/, `doll ${i}: the neck tuft`);
        return;
      }
      assert.equal((str(f).match(/k/g) || []).length, 2, `doll ${i}: two eyes`);
      const o = pose === 1 ? 1 : 0, eyes = f.findIndex((r) => r.includes("k")), mouth = f.findIndex((r, y) => y < 7 && r.includes("a"));
      assert.match(f[5 + o].slice(3 + o, 6 + o), /^a[^a]a$/, `doll ${i}: the mouth`);
      assert.equal(mouth, 5 + o, `doll ${i}: one mouth row`);
      assert.ok(mouth - eyes >= 2, `doll ${i}: the mouth is not right under the eyes (no moustache)`);
    });
    for (let kind = 0; kind < 3; kind++) { const f = I.DOLL[kind * 3]; assert.match(f[10].slice(1, 3), /Y/, `kind ${kind}: left cuff`); assert.match(f[10].slice(7, 9), /Y/, `kind ${kind}: right cuff`); }
    assert.doesNotMatch(str(I.DOLL[9]) + str(I.DOLL[10]), /[YJ]/, "the rag doll has no straw");
  });
  test("the cards of verse: three grey lines with a blank row between them, nothing more", () => {
    I.VERSE.slice(0, 3).forEach((f, i) => {
      const rows = f.map((r, y) => [y, r.replace(/[^x]/g, "").length, r]).filter(([, k]) => k);
      assert.equal(rows.length, 3, `verse ${i}`);
      rows.forEach(([y, k, r]) => assert.match(r, /^[^x]*x+[^x]*$/, `verse ${i} row ${y}: one run`));
      assert.deepEqual(rows.map(([, k]) => k), [5, 4, 3]);
      for (let j = 1; j < 3; j++) assert.equal(rows[j][0] - rows[j - 1][0], 2, `verse ${i}: a blank row between`);
    });
    // the drips of the wet card never touch a line, so nothing joins into a letter
    I.VERSE.forEach((f, i) => f.forEach((r, y) => [...r].forEach((c, x) => {
      if (c !== "v") return;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) assert.notEqual((f[y + dy] || "")[x + dx], "x", `verse ${i}: the drip at ${x},${y} touches a line`);
    })));
  });
  test("the plate: the small glass is the same in every frame (and switchable, on by default)", () => {
    const glass = (f) => f.map((r) => r.slice(7)).join("|");
    assert.equal(I.GLASS, true);
    assert.ok(I.PLATE.every((f) => glass(f) === glass(I.PLATE[0])));
    assert.equal((str(I.PLATE[0]).match(/[Hv]/g) || []).length, 6);
  });
  test("the people's shades sit on the eyes (none when stooping, or on the old man's lean)", () => {
    for (const [body, skip] of [[I.MAKER, 11], [I.LAD, 11], [I.WALKER, 7]]) body.forEach((f, i) => { if (i !== skip) assert.ok(I.eyesOf(f), `frame ${i}`); });
  });
  test("names: no picture, decoration or internal named for another show's things", () => {
    const bad = /door|porta|broom|giesta|sprig|crown|donkey|burro|pole|muguet|tent|grill|fire|burn|queima|flag|banner|slogan|wine|vinho|halo/i;
    for (const n of [...Object.keys(A), ...Object.keys(I), "maios-scenes"]) assert.doesNotMatch(n, bad, n);
  });
});
