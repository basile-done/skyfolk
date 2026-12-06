// Nicolinas (the students' festival of Guimarães): its nine days on the
// calendar, the scene for every day and phase in an even and an odd year,
// the secret night of the prank, the plan in every weather, the drummers'
// order, the looks, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "nicolinas-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (dayIndex, year, extra = {}) => ({ part: "day", dayIndex, date: new Date(year, 10, 29 + dayIndex), family: "clear", condition: "sunny", band: "cold", phase: "afternoon", rising: false, ...extra });
const cells = (d, y, extra) => CELLS.map(([phase, rising]) => ctx(d, y, { phase, rising, ...extra }));

describe("Nicolinas on the calendar", () => {
  test("2027 to 2031: 29 Nov to 7 Dec, nine main days; nothing on 28 Nov or 8 Dec", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 28), null, `${y}`);
      assert.deepEqual(beat(y, 11, 29), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 12, 1), [ID, "day", 2], `${y}`);
      assert.deepEqual(beat(y, 12, 6), [ID, "day", 7], `${y}`);
      assert.deepEqual(beat(y, 12, 7), [ID, "day", 8], `${y}`);
      assert.equal(beat(y, 12, 8), null, `${y}`);
    }
  });
  test("the facts: no lead-up or afterglow, Portugal, Guimarães, snow caps, its name", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["fixed", 11, 29, 12, 7]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Guimarães"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Nicolinas");
  });
  test("seasonal_preview picks each day", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-06-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:day`), [ID, "day", 0]);
    assert.deepEqual(pick(`${ID}:day:8`), [ID, "day", 8]);
  });
});

describe("the story: a scene for every day and phase", () => {
  const W = {
    0: ["oxen", "load", "load", "haul", "haul", "haul"],
    1: ["watch", "alvorada", "answer", "answer", "march", "march"],
    2: ["watch", "alvorada", "answer", "answer", "march", "march"],
    S: ["sneak", "alvorada", "pile", "pile", "march", "march"],
    R: ["watch", "alvorada", "fitas", "fitas", "march", "march"],
    5: ["watch", "alvorada", "posses", "posses", "magusto", "magusto"],
    6: ["watch", "alvorada", "pregao", "pregao", "pregao", "pregao"],
    7: ["fitas", "fitas", "macas", "macas", "macas", "macas"],
    8: ["watch", "entrega", "entrega", "entrega", "baile", "baile"],
  };
  test("the 54 cells, in an even and an odd year; the pine goes up as the first window of day 1 before noon", () => {
    for (const y of [2028, 2027]) {
      const s = I.secretDay(y);
      for (let d = 0; d <= 8; d++) {
        const key = d === s ? "S" : d === 7 - s ? "R" : d;
        assert.deepEqual(cells(d, y).map((c) => I.plan(c).scene), W[key], `${y} day ${d}`);
        assert.deepEqual(cells(d, y).map((c) => I.plan(c).opener), d === 1 ? ["raise", "raise", "raise", null, null, null] : Array(6).fill(null), `${y} day ${d}`);
      }
    }
    assert.equal(I.sceneOf(ctx(0, 2027, { phase: "night", rising: null })), "haul", "an unknown rising is the evening");
  });
  test("the secret night is 2 or 3 December by the year, never the same two years running; the other is the ribbons day", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.ok([3, 4].includes(I.secretDay(y)));
      assert.notEqual(I.secretDay(y), I.secretDay(y + 1));
      assert.equal(I.plan(ctx(7 - I.secretDay(y), y, { phase: "morning", rising: true })).scene, "fitas");
    }
    assert.equal(I.secretDay(2028), 3);
  });
  test("every cell has a scene in every family and band; rush, wet and lamps as the weather says", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (let d = 0; d <= 8; d++) for (const c of cells(d, 2027, { family, condition, band })) {
      const P = I.plan(c);
      assert.ok(P.scene, `${family} ${band} ${d} ${c.phase}`);
      assert.equal(P.rush, family === "storm" || family === "exceptional");
      assert.equal(P.wet, family === "rain" || family === "storm");
      assert.equal(P.lamps, c.phase === "dusk" || c.phase === "night" || family === "fog");
    }
  });
  test("every scene the table names is a scene the show plays", () => {
    for (const row of Object.values(I.TABLE)) for (const sc of row) assert.ok(I.SCENES.includes(sc), sc);
    assert.ok(I.SCENES.includes("raise"));
  });
  test("the white ribbon exactly one sequence in four", () => {
    for (let i = 0; i < 16; i++) assert.equal(I.plan(ctx(7, 2027), i).ribbon === "white", i % 4 === 3, `${i}`);
  });
});

describe("the drummers", () => {
  const girl = (k) => k.endsWith("F");
  test("five, two girls; the lead changes every sequence and is a girl in two of any five; both sexes in every first three", () => {
    for (let i = 0; i < 20; i++) {
      const L = I.lineup(i);
      assert.equal(L.length, 5);
      assert.equal(L.filter(girl).length, 2);
      assert.notEqual(L[0], I.lineup(i + 1)[0]);
      assert.equal([0, 1, 2, 3, 4].filter((k) => girl(I.lineup(i + k)[0])).length, 2);
      const three = L.slice(0, 3);
      assert.ok(three.some(girl) && three.some((k) => !girl(k)), `${i}`);
    }
  });
  test("never more than three on a narrow screen", () => {
    for (let i = 0; i < 5; i++) { assert.equal(I.walkers(i, 5, 390).length, 3); assert.equal(I.walkers(i, 5, 1280).length, 5); }
  });
  test("no umbrella for a drummer (both hands on the sticks); the others take the shared one", () => {
    for (const k of ["caixaF", "caixaM", "velho", "bomboF", "bomboM"]) assert.equal(I.dressOf(k).umbrella, undefined, k);
    for (const k of ["nicolino", "moca"]) assert.ok(I.dressOf(k).umbrella, k);
    assert.equal(I.dressOf("nicolino", "lanca").umbrella, undefined, "the boy with the lance");
  });
});

describe("the art", () => {
  const A = I.ART, chars = (rows) => rows.join("");
  test("sizes and frame counts", () => {
    const want = {
      caixaF: [14, 19, 10], caixaM: [14, 19, 10], velho: [14, 19, 10], bomboF: [16, 19, 9], bomboM: [16, 19, 9], nicolino: [13, 20, 17], nicTip: [13, 20, 7], moca: [12, 18, 12], mae: [12, 18, 12],
      team: [50, 18, 2], pinecart: [50, 18, 2], pine: [10, 30, 4], casa: [24, 40, 4], rail: [20, 5, 1], lanca: [9, 20, 3], lancaWhite: [9, 20, 3], fita: [9, 20, 5],
      tip: [5, 5, 3], scroll: [6, 36, 1], basket: [9, 7, 3], gift: [7, 7, 3], brasa: [14, 8, 1], jarro: [5, 7, 1], cone: [4, 5, 1], pile: [28, 16, 2], bench: [12, 7, 1], pot: [6, 8, 1], beat: [5, 3, 2], zed: [3, 3, 1],
    };
    for (const [n, [w, h, k]] of Object.entries(want)) {
      assert.deepEqual([A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length], [w, h, k], n);
      for (const f of A[n].frames) { assert.equal(f.length, h, n); for (const r of f) assert.equal(r.length, w, n); }
    }
    assert.equal(A.team.frames[0][0].length, A.pinecart.frames[0][0].length, "the convoy keeps its distance");
  });
  test("snow strips for every body; skin is s on every person", () => {
    for (const [n, body] of [["caixaSnow", "caixaM"], ["bomboSnow", "bomboM"], ["nicolinoSnow", "nicolino"], ["mocaSnow", "moca"]]) {
      assert.equal(A[n].ring, false, n);
      assert.equal(A[n].frames.length, A[body].frames.length, n);
    }
    for (const n of ["caixaF", "caixaM", "velho", "bomboF", "bomboM", "nicolino", "moca"]) assert.ok(A[n].frames.every((f) => /s/.test(chars(f))), n);
  });
  test("names: no saint, clergy, flag, firework or anything to drink from", () => {
    const bad = /saint|nicolau|bishop|mitre|minerva|church|flag|firework|rocket|cup|glass|bottle/i;
    for (const n of Object.keys(A)) assert.ok(!bad.test(n), n);
  });
  test("red and green meet only in the cap (top rows), and in the lance, cart, pine, pile, tip and the apples", () => {
    const touch = (f) => { const at = []; for (let y = 0; y < f.length; y++) for (let x = 0; x < f[y].length; x++) if (f[y][x] === "e") for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if ((f[y + dy] || "")[x + dx] === "r") at.push(y); return at; };
    for (const n of ["caixaF", "caixaM", "velho", "bomboF", "bomboM", "nicolino"]) A[n].frames.forEach((f, i) => assert.ok(touch(f).every((y) => y <= 7), `${n} ${i}`));
    for (const n of ["casa", "team", "basket", "brasa", "jarro", "cone", "bench", "beat", "zed", "rail", "moca", "mae"]) A[n].frames.forEach((f, i) => assert.equal(touch(f).length, 0, `${n} ${i}`));
  });
  test("the parcel on the lance is brown paper with a white string off centre: no white field, no red, no centred cross", () => {
    const f = A.tip.frames[1], c = chars(f);
    assert.ok(!/r/.test(c));
    assert.ok((c.match(/l/g) || []).length > (c.match(/w/g) || []).length);
    assert.ok(f.slice(2).every((r) => r[2] !== "w"), "no string down the middle of the parcel");
  });
  test("the reader holds the paper at the chest, out from the body, not at the mouth", () => {
    for (const k of [15, 16]) {
      const f = A.nicolino.frames[k];
      for (let y = 0; y < 8; y++) assert.ok(!/w/.test(f[y].slice(10)), `frame ${k} row ${y}`);
      assert.ok(f.slice(8, 13).every((r) => r.slice(11) === "ww" || /x/.test(r.slice(11))), `frame ${k}`);
    }
  });
  test("the scroll holds paper and grey squiggles only; the pan of embers is lit (the embers helper's colours)", () => {
    assert.ok(/^[wx.]+$/.test(chars(I.SCROLL[0])));
    assert.ok(/[EF]/.test(chars(I.BRASA[0])));
    for (const n of Object.keys(A)) if (!["brasa", "pine", "pinecart", "casa", "pile"].includes(n)) A[n].frames.forEach((f, i) => assert.ok(!/[EF]/.test(chars(f)), `${n} ${i}`));
  });
});
