// Le carnaval de Martinique: four days from Dimanche gras to Ash Wednesday,
// nothing before or after; a scene for every day and time of day; the king
// only on the Sunday and the Wednesday; each day's own clothes; the king's
// height beside a person; the bride's veil and bouquet; no light anywhere.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card } from "../env.mjs";

const ID = "vaval-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", phase: "afternoon", rising: false, wet: 0, date: new Date(2027, 1, 7), ...extra });
const colours = (frames) => new Set(frames.flat().join("").replace(/\./g, ""));

describe("the carnival on the calendar", () => {
  // the research's sample dates: Dimanche gras
  const FIRST = { 2027: [2, 7], 2028: [2, 27], 2029: [2, 11], 2030: [3, 3], 2031: [2, 23] };
  test("2027 to 2031: four days from Dimanche gras, nothing the day before or after", () => {
    for (const [y, [m, d]] of Object.entries(FIRST)) {
      const n = T.DAY.num(+y, m, d);
      assert.equal(T.DAY.weekday(n), 0, `${y}: a Sunday`);
      for (let i = 0; i < 4; i++) {
        const b = T.resolveDate(n + i, [S]);
        assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", i], `${y} + ${i}`);
      }
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y}: nothing the day before`);
      assert.equal(T.resolveDate(n + 4, [S]), null, `${y}: nothing the day after`);
    }
    assert.deepEqual(beat(2028, 2, 29), [ID, "day", 2], "a leap day is Mardi gras");
  });
  test("the facts: France, Martinique, 0.3.4, its other name", () => {
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Martinique"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Martinique Carnival"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    const b = T.seasonFor(card({ shows: { cultures: ["france"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  const row = (dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex, phase, rising })));
  test("each day's scenes by the time of day", () => {
    assert.deepEqual(row(0), ["gather", "gather", "gather", "king", "king", "vide"]);
    assert.deepEqual(row(1), ["pyjamas", "pyjamas", "home", "wedding", "wedding", "wedding"]);
    assert.deepEqual(row(2), ["early", "early", "early", "red", "red", "red"]);
    assert.deepEqual(row(3), ["street", "mourners", "mourners", "farewell", "farewell", "street"]);
  });
  test("the king is out on the Sunday and the Wednesday only; he leads the walk and the mourners follow", () => {
    for (let day = 0; day < 4; day++) for (const [phase, rising] of CELLS) for (const phone of [false, true]) {
      const K = I.castOf(I.plan(ctx({ dayIndex: day, phase, rising })), phone);
      const has = K.street.includes("vaval"), want = (day === 0 || day === 3) && (phase === "afternoon" || phase === "dusk");
      assert.equal(has, want, `day ${day} ${phase} ${phone}`);
      if (day === 3 && has) {
        assert.equal(K.street[0], "vaval");
        assert.ok(K.street.length >= 4 && K.street.slice(1).every((k) => k === "mourner"), K.street.join());
      }
    }
  });
  test("Wednesday night and small hours: nobody, only the scraps", () => {
    for (const rising of [true, false]) {
      const K = I.castOf(I.plan(ctx({ dayIndex: 3, phase: "night", rising })), false);
      assert.deepEqual([K.street.length, K.crowd, K.sleeper], [0, 0, false]);
      assert.ok(K.scraps > 0);
    }
  });
  test("every cell, family and band: a scene with somebody or something, the same whatever the weather", () => {
    for (let day = 0; day < 4; day++) for (const [phase, rising] of CELLS) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) {
      const p = I.plan(ctx({ dayIndex: day, phase, rising, family, condition, band }));
      assert.equal(p.scene, I.SCENES[day][CELLS.findIndex(([a, b]) => a === phase && b === rising)]);
      const K = I.castOf(p, false);
      assert.ok(K.street.length || K.scraps, `${day} ${phase} ${family}`);
      assert.equal(p.stop, !["storm", "exceptional"].includes(family));
    }
  });
  test("the king is never left out on a narrow street, nor the couple", () => {
    for (const day of [0, 3]) {
      const K = I.castOf(I.plan(ctx({ dayIndex: day })), true);
      assert.ok(I.fitting(K.street, 100).includes("vaval"));
    }
    const w = I.fitting(I.castOf(I.plan(ctx({ dayIndex: 1 })), true).street, 80);
    assert.ok(w.includes("bride") && w.includes("groom"), w.join());
  });
});

describe("the look of each day", () => {
  const worn = (set) => { const out = new Set(); for (let b = 0; b < 2; b++) for (let s = 0; s < 3; s++) { const c = I.clothes(set, b, s); [c.J, c.T, c.P].filter(Boolean).forEach((k) => out.add(k)); } return [...out].sort(); };
  test("red clothes on the Tuesday, black and white on the Wednesday, neither anywhere else", () => {
    assert.deepEqual(worn("red"), ["Q", "R"]);
    assert.deepEqual(worn("mourn"), ["K", "W"]);
    for (const set of ["bright", "pj"]) assert.ok(!worn(set).some((k) => k === "R" || k === "Q" || k === "K"), `${set}: ${worn(set)}`);
    assert.deepEqual([0, 1, 2, 3].map((dayIndex) => I.plan(ctx({ dayIndex })).set), ["bright", "bright", "red", "mourn"]);
    assert.equal(I.plan(ctx({ dayIndex: 1, phase: "dawn", rising: true })).set, "pj");
  });
  test("pyjamas are striped", () => {
    assert.ok(colours(I.PYJAMA).has("P"));
    assert.ok(!colours(I.TROUSERS).has("P"));
  });
  test("skins are ordinary tones, three of them; no face or hand takes a clothes or paint colour", () => {
    assert.deepEqual(I.SKINS, ["s", "x", "z"]);
    for (const set of Object.keys(I.SETS)) for (let b = 0; b < 2; b++) for (let s = 0; s < 3; s++) {
      const sp = I.ART[`${set}${b}${s}`].frames[0];
      assert.ok(sp[2].includes(I.SKINS[s].repeat(3)), `${set}${b}${s}: ${sp[2]}`); // the face
    }
  });
  test("the bride: a veil, a short beard, and both of the couple as tall as anybody", () => {
    assert.ok(colours(I.BRIDE).has("g"), "the veil");
    assert.ok(colours(I.ART.bride1.frames).has("g"), "the veil stays on the dressed bride");
    assert.ok(I.ART.bride1.frames[I.STAND][4].includes("kkk"), "the beard");
    assert.ok(I.ART.groom0.frames[I.STAND][6].includes("W"), "the groom's collar");
    for (const f of [I.BRIDE, I.GROOM, I.SKIRTS]) assert.deepEqual([f[0].length, f[0][0].length], [I.TROUSERS[0].length, I.TROUSERS[0][0].length]);
  });
  test("the king stands several times a person's height above the card", () => {
    const person = I.TROUSERS[0].length * 2, king = I.FLOATS.bright[0].length * 2 - I.KING_AT.y;
    assert.ok(king >= 3 * person - 2 * 2, `${king} px beside ${person} px`);
    assert.ok(king <= I.KING_UP, "the street asks for that room");
    assert.ok(I.KING[0].length > 2 * I.TROUSERS[0].length, "the puppet alone is more than two people high");
  });
  test("nothing burns or glows: the show's code names no glow, lamp, lantern or fire helper", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/vaval-fr.js", import.meta.url), "utf8");
    for (const word of ["glowHtml", "steadyGlowHtml", "run.glow", "glow:", "lampGlow", "emberFire", "lampsLit"]) assert.ok(!src.includes(word), word);
  });
});
