// Knutmasso: 13 January only; which scene plays when (every third sequence of
// the night is the prize), the weather's choices, the stage on a card and the
// sprite rules (no umbrella, no dark face, a face under no mask).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "knutmasso-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: -2, phase: "dusk", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Knutmasso on the calendar", () => {
  test("2027 to 2031: 13 January alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 12), null);
      assert.deepEqual(beat(y, 1, 13), [ID, "day", 0]);
      assert.equal(beat(y, 1, 14), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.aka, S.cultures, [].concat(S.region), S.since], ["Knutmasso", ["Knutsmasso", "Knutsmäss"], ["sweden"], ["Uppland"], "0.3.7"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the making until the afternoon, the parade from dusk, the prize every third sequence of the night", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["making"], ["making"], ["making"], ["making"], ["parade"], ["parade", "prize"]]);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((n) => I.planOf(ctx({ phase: "night" }), n).scene), ["parade", "parade", "prize", "parade", "parade", "prize"]);
    assert.deepEqual([0, 1, 2].map((n) => I.planOf(ctx(), n).scene), ["parade", "parade", "parade"]);
  });
  test("the hare's head: an ear in the small hours, the second at dawn, both pressed in the morning, whiskers in the afternoon", () => {
    assert.deepEqual(CELLS.slice(0, 4).map(([phase, rising]) => I.planOf(ctx({ phase, rising })).head), [[0, 1], [1, 2], [2, 2], [2, 3]]);
  });
  test("weather: storm over rain over wind; heat from 25 degrees", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).mask, p({}).folk], ["", ""]);
    assert.equal(p({ condition: "windy" }).mask, "Wind");
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).mask, p({ family: "rain", condition: "rainy" }).folk], ["Rain", "Rain"]);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).mask, "Storm");
    assert.equal(p({ temperature: 24, band: "warm" }).hot, false);
    assert.deepEqual([p({ temperature: 25, band: "warm" }).mask, p({ temperature: 27, band: "warm" }).folk], ["Hot", "Hot"]);
    assert.equal(p({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
  });
  test("the stage: all four from 348 px, the hare and the owl from 200 px, none below; two body widths between heads", () => {
    assert.equal(I.stageOn(199), null);
    for (const w of [200, 230, 240, 347]) {
      const at = I.stageOn(w);
      assert.equal(at.full, false, `${w}`);
      assert.ok(at.owl - at.hare >= 48 && at.owl + 46 + 30 <= w + 1, `${w}: ${at.owl}`);
      assert.ok(at.mum < at.old && at.old < at.peer && at.peer < at.hare && at.far > at.hare, `${w}`);
      assert.ok(at.ask - at.mum >= 34 && at.hare - at.ask >= 31, `${w}: he points from beside her, clear of the hare`);
    }
    const at = I.stageOn(358);
    assert.ok(at.full && ["owl", "troll", "straw"].every((k, i) => at[k] - at[["hare", "owl", "troll"][i]] >= 50) && at.straw + 76 <= 358);
    assert.ok(at.ask - at.mum >= 40 && at.hare - at.ask >= 32);
    const gaps = [at.owl - at.hare, at.troll - at.owl, at.straw - at.troll];
    assert.ok(Math.max(...gaps) - Math.min(...gaps) <= 2, `even gaps: ${gaps}`);
  });
});

describe("the sprites", () => {
  test("no figure of the show has an umbrella drawn, and no human face is darkened", () => {
    for (const [name, frames] of Object.entries(I.FOLK)) assert.ok(frames.every((f) => f.join("").includes("s")), name);
    for (const f of I.MAKER) assert.ok(f.join("").includes("s"));
  });
  test("no mask shows a human face; under the hare's and the owl's a neck and a scarf", () => {
    for (const f of I.HEADS) assert.ok(!f.join("").includes("s"));
    for (const name of ["hare", "owl"]) {
      const rows = I.SHEETS[name][8];
      assert.ok(rows.slice(0, 20).every((r) => !r.includes("s")), `${name}: no skin on the mask`);
      assert.ok(rows.slice(21, 23).every((r) => r.includes("ss")), `${name}: the neck`);
    }
  });
  test("every masker sheet has every pose; four different prints", () => {
    for (const frames of Object.values(I.SHEETS)) assert.equal(frames.length, 21);
    assert.equal(I.FLAP.length, 2);
    assert.equal(new Set(Object.values(I.PRINTS).map((r) => r.join("|"))).size, 4);
  });
});
