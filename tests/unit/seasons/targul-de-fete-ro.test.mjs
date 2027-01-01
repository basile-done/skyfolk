// Târgul de fete: the Sunday nearest 20 July with one lead-up day; which scene
// plays in which part of the day, what the date remembers, the weather, and the
// sprite rules (the horn's length, no umbrella, nothing that sells a girl).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "targul-de-fete-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const seq = (o, st = {}, n = 4) => Array.from({ length: n }, (_, i) => I.planOf(ctx(o), st, i).scene);

describe("Târgul de fete on the calendar", () => {
  test("the Sunday from 17 to 23 July, 2027 to 2031, and the Saturday before", () => {
    for (const [y, d] of [[2027, 18], [2028, 23], [2029, 22], [2030, 21], [2031, 20]]) {
      assert.deepEqual(beat(y, 7, d), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 7, d - 1), [ID, "lead", 0], `${y} eve`);
      assert.equal(beat(y, 7, d - 2), null);
      assert.equal(beat(y, 7, d + 1), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures], ["Târgul de fete", "0.3.7", ["Transilvania"], ["romania"]]);
    assert.deepEqual(S.aka, ["Târgul de la Găina"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
  });
});

describe("the story", () => {
  const table = (part) => CELLS.map(([phase, rising]) => seq({ part, phase, rising }).join(" "));
  test("the Saturday and the Sunday, by time of day", () => {
    assert.deepEqual(table("lead"), ["hen hen hen hen", "pack pack pack pack", "pack pack pack pack", "village set-off set-off set-off", "camp camp camp camp", "camp hen hen hen"]);
    assert.deepEqual(table("day"), ["climb climb climb climb", "climb horns horns horns", "horns fair fair fair", "fair dance horns fair", "down down down down", "hen hen hen hen"]);
  });
  test("the cloths: none before the morning's first fair, all afternoon, two tubs fewer then", () => {
    const p = (o, st) => I.planOf(ctx(o), st);
    assert.equal(p({ phase: "dawn" }, { laid: true }).laid, false);
    assert.equal(p({}, {}).laid, false);
    assert.equal(p({}, { laid: true }).laid, true);
    assert.deepEqual([p({ phase: "afternoon", rising: false }, {}).laid, p({ phase: "afternoon", rising: false }, {}).less], [true, true]);
  });
  test("what walks along the bottom where no card is wide enough", () => {
    const walks = (part) => CELLS.map(([phase, rising]) => I.planOf(ctx({ part, phase, rising })).walk);
    assert.deepEqual(walks("day"), ["climbers", "players", "players", "players", "players", "hen"]);
    assert.deepEqual(walks("lead"), ["hen", "cooper", "cooper", "players", "climbers", "climbers"]);
  });
  test("weather: storm before rain and snow, cold under 8 degrees, heat from 25", () => {
    const w = (o) => I.weatherOf(ctx(o));
    assert.equal(w({ family: "rain", condition: "rainy" }).flag, "r");
    assert.equal(w({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.equal(w({ family: "snow", condition: "snowy", temperature: -3 }).flag, "s");
    assert.equal(w({ temperature: 7 }).flag, "c");
    assert.equal(w({ temperature: 8 }).flag, "");
    assert.deepEqual([w({ temperature: 25 }).hot, w({ temperature: 24 }).hot], [true, false]);
    assert.equal(w({ condition: "windy" }).wind, true);
  });
});

describe("the pictures", () => {
  test("the horn is one and a half persons long and points up at a slant, its end above the heads", () => {
    assert.equal(I.HORN, 30); // a grown figure is 20 art px tall
    const head = I.PH - 20;
    for (const pose of ["raised", "low"]) assert.ok(I.tipOf(pose)[1] < head - 4, pose);
    assert.ok(I.tipOf("raised")[1] < I.tipOf("low")[1], "lowered by a hand's width");
    assert.ok(!I.PPOSE.includes("level"), "no horn is ever held level");
  });
  test("every sheet's frames share one size and use palette colours", () => {
    for (const [k, a] of Object.entries(I.ART)) {
      const w = a.frames[0][0].length, h = a.frames[0].length;
      for (const f of a.frames) { assert.equal(f.length, h, k); for (const r of f) { assert.equal(r.length, w, k); for (const c of r) assert.ok(c === "." || c === "o" || a.pal[c], `${k} ${c}`); } }
    }
  });
  test("no umbrella place, no chest, tent, cross or flag", async () => {
    const src = (await import("node:fs")).readFileSync(new URL("../../../src/seasons/targul-de-fete-ro.js", import.meta.url), "utf8");
    assert.match(src, /umbrella: null/);
    assert.ok(!/umbrella: \[/.test(src));
    assert.ok(!/\b(chest|tent|flag_|plainCross|wreath)\b/.test(Object.keys(I.ART).join(" ")));
  });
});
