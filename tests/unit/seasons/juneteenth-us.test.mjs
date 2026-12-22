// Juneteenth: 19 June (no lead-up, no afterglow), the scene each phase plays,
// the weather's touches and the content rules (skin and faces drawn, a red
// table, a sheet of paper for the reader, the grill's lid closed).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const S = T.season("juneteenth-us");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Juneteenth on the calendar", () => {
  test("the research's sample dates, 2027–2031, and 2026", () => {
    for (let y = 2026; y <= 2031; y++) assert.deepEqual(beat(y, 6, 19), ["juneteenth-us", "day", 0], `${y}`);
  });
  test("one day only: nothing on 18 or 20 June, whatever the weekday, 2026–2050", () => {
    for (let y = 2026; y <= 2050; y++) {
      assert.equal(beat(y, 6, 18), null, `${y} 18th`);
      assert.deepEqual(beat(y, 6, 19), ["juneteenth-us", "day", 0], `${y}`);
      assert.equal(beat(y, 6, 20), null, `${y} 20th`);
    }
  });
  test("a United States show, nationwide; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    const at = (date, cfg = only("juneteenth-us")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-06-19"), ["juneteenth-us", "day"]);
    assert.equal(at("2027-06-18"), null);
    assert.equal(at("2027-06-19", { seasons: { ...only("juneteenth-us").seasons, "juneteenth-us": false } }), null);
  });
});

const ctx = (phase, o = {}) => ({ part: "day", phase, family: "clear", band: "warm", condition: "sunny", rising: null, ...o });
describe("Juneteenth: the scene per phase and weather", () => {
  test("each phase has its own scene", () => {
    const scene = (phase, o) => { const p = I.plan(ctx(phase, o)); return [p.scene, ...p.decor]; };
    assert.deepEqual(scene("night", { rising: true }), ["rest", "grill"]);
    assert.deepEqual(scene("dawn"), ["setup", "table", "grill"]);
    assert.deepEqual(scene("morning"), ["graves", "stones"]);
    assert.deepEqual(scene("afternoon"), ["cookout", "table", "grill"]);
    assert.deepEqual(scene("dusk"), ["reading", "table", "reading"]);
    assert.deepEqual(scene("night", { rising: false }), ["lamps", "table", "park"]);
  });
  test("rain and storm: covers and umbrellas, no ball; snow: covers, no ball, no umbrellas", () => {
    for (const family of ["rain", "storm"]) {
      const p = I.plan(ctx("afternoon", { family }));
      assert.deepEqual([p.covered, p.umbrella, p.game], [true, true, false], family);
      assert.deepEqual(I.lookOf("table", p), { sprite: "tableTall", frame: I.TT_WET });
      assert.equal(I.lookOf("grill", p).sprite, "grillWet");
    }
    const s = I.plan(ctx("afternoon", { family: "snow" }));
    assert.deepEqual([s.covered, s.umbrella, s.game], [true, false, false]);
    assert.deepEqual(I.lookOf("table", s), { sprite: "table", frame: I.T_COVERED });
    assert.equal(I.plan(ctx("afternoon")).game, true);
  });
  test("lamps at dusk, at night and in fog; the grill is left alone before the day", () => {
    assert.equal(I.plan(ctx("dusk")).lamps, true);
    assert.equal(I.plan(ctx("afternoon", { family: "fog" })).lamps, true);
    assert.equal(I.plan(ctx("afternoon")).lamps, false);
    assert.equal(I.lookOf("grill", I.plan(ctx("night", { rising: true }))).frame, I.GR_ALONE);
    assert.equal(I.lookOf("table", I.plan(ctx("dawn"))).frame, I.T_WOOD);
    assert.deepEqual(I.lookOf("table", I.plan(ctx("dusk"))), { sprite: "tableTall", frame: I.TT_ALONE });
  });
});

describe("Juneteenth: the drawing", () => {
  test("every figure has a skin of the three, a face with an eye on each standing frame, and no frame without it", () => {
    for (const who of Object.keys(I.PEOPLE)) {
      const skin = I.PEOPLE[who].skin;
      assert.ok(I.SKINS.includes(skin), who);
      for (const [i, f] of I.sheet(who).entries()) {
        const rows = f.slice(0, who === "girl" || who === "boy" ? 6 : 7);
        assert.ok(rows.some((r) => r.includes(`k${skin}`) || r.includes(`${skin}k${skin}`)), `${who} frame ${i}: the face and its eye`);
      }
      const colours = I.sheet(who).join("");
      assert.ok(!/[CASLK]/.test(colours), `${who}: no capital left uncoloured`);
    }
  });
  test("all frames of a picture have one size", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const [first] = a.frames;
      for (const f of a.frames) assert.ok(f.length === first.length && f.every((r) => r.length === first[0].length), name);
    }
  });
  test("the laid table holds the red jug, the red cake and the strawberries, in every weather", () => {
    const has = (rows, part) => part.some((line) => rows.some((r) => r.includes(line.replace(/\./g, ""))));
    for (const [list, frames] of [[I.TABLE, [I.T_LAID, I.T_FLUTTER, I.T_COVERED, I.T_ALONE]], [I.TABLE_TALL, [I.TT_WET, I.TT_LAMPS, I.TT_SNOW_LAMPS, I.TT_ALONE]]]) {
      for (const f of frames) {
        const all = list[f].join("");
        assert.ok((all.match(/t/g) || []).length >= 25, "the tea");
        assert.ok((all.match(/c/g) || []).length >= 25, "the cake");
        assert.ok((all.match(/r/g) || []).length >= 15, "the strawberries");
      }
    }
    assert.ok(has(I.TABLE[I.T_LAID], ["cccccccc"]));
    assert.ok(!/[tc]/.test(I.TABLE[I.T_WOOD].join("")), "no food at dawn");
  });
  test("the reader holds a sheet of paper with lines, in every frame, wet or dry", () => {
    for (const f of [...I.READING, ...I.READING_WET]) assert.ok(f.filter((r) => r.includes("nTTTT")).length >= 3);
  });
  test("no open flame: the grill and its cook use no fire colours", () => {
    for (const f of [...I.GRILL, ...I.GRILL_WET]) assert.ok(!/[yf]/.test(f.join("")));
  });
  test("the texts name no melon and no flag", () => {
    for (const file of ["src/about/juneteenth-us.json", "tools/links/juneteenth-us.txt"]) {
      assert.doesNotMatch(fs.readFileSync(new URL(`../../../${file}`, import.meta.url), "utf8"), /melon|flag/i, file);
    }
  });
});
