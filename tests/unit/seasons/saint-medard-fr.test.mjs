// La Saint-Médard: 8 to 11 June; which scene plays when; the strokes and the
// umbrella at each part of the day; the weather's choices; the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "saint-medard-fr";
const S = T.season(ID);
const I = S.internals;
const ctx = (day, phase, more) => ({ part: day ? "after" : "day", daysFromDay: day, dayIndex: Math.max(0, day - 1), family: "clear", condition: "sunny", band: "mild", phase, rising: ["night", "dawn", "morning"].includes(phase), ...more });

describe("La Saint-Médard on the calendar", () => {
  test("8 June and three days after, 2027 to 2031", () => {
    for (let y = 2027; y <= 2031; y++) {
      const days = [];
      for (let n = T.DAY.num(y, 6, 1); n <= T.DAY.num(y, 6, 20); n++) {
        const [b] = T.resolveAll(n, [S]);
        if (b) days.push([T.DAY.ymd(n)[2], b.part]);
      }
      assert.deepEqual(days, [[8, "day"], [9, "after"], [10, "after"], [11, "after"]], String(y));
    }
  });
  test("the facts", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 3]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual(S.aka, ["Saint-Barnabé"]);
    assert.deepEqual([S.since, S.version], ["0.3.4", 3]);
  });
});

describe("the scenes", () => {
  test("the table of the days and parts", () => {
    const acts = ["look", "count", "count", "again"];
    acts.forEach((act, d) => {
      assert.deepEqual(I.sceneOf(ctx(d, "night")), ["sleep"]);
      assert.deepEqual(I.sceneOf(ctx(d, "dawn")), [act]);
      assert.deepEqual(I.sceneOf(ctx(d, "morning")), [act]);
      assert.deepEqual(I.sceneOf(ctx(d, "afternoon")), [act, "chat"]);
      assert.deepEqual(I.sceneOf(ctx(d, "dusk")), ["chat"]);
    });
  });
  test("in a storm the neighbour does not come", () => {
    for (const d of [0, 1, 3]) for (const p of ["afternoon", "dusk"]) assert.ok(!I.sceneOf(ctx(d, p, { family: "storm" })).includes("chat"));
  });
});

describe("what the date remembers", () => {
  const n = (d, p, st, more) => I.tallyAt(ctx(d, p, more), st).n;
  test("the strokes go by the day; the day's one is missing before count has drawn it", () => {
    assert.equal(n(0, "morning", {}), 0);
    for (const [d, p, st, want] of [[1, "morning", {}, 0], [1, "morning", { drawn: true }, 1], [1, "afternoon", {}, 1], [2, "dawn", {}, 1], [2, "dusk", {}, 2], [3, "morning", {}, 2], [3, "afternoon", {}, 2]]) assert.equal(n(d, p, st), want, `${d} ${p}`);
  });
  test("the end of the 11th stays; from dusk on it shows, seen or not", () => {
    assert.deepEqual(I.tallyAt(ctx(3, "dusk")), { n: 0, crossed: false });
    assert.deepEqual(I.tallyAt(ctx(3, "dusk", { family: "rain" })), { n: 2, crossed: true });
    assert.deepEqual(I.tallyAt(ctx(3, "afternoon", { family: "rain" }), { again: "dry" }), { n: 0, crossed: false });
    assert.deepEqual(I.tallyAt(ctx(3, "afternoon"), { again: "wet" }), { n: 2, crossed: true });
    assert.equal(I.doorUmbAt(ctx(3, "dusk"), {}), false);
    assert.equal(I.doorUmbAt(ctx(3, "morning"), {}), true);
    assert.equal(I.doorUmbAt(ctx(3, "afternoon"), { again: "dry" }), false);
  });
});

describe("the 11th, played once more", () => {
  test("its end holds: after again has been played, and from dusk on", () => {
    assert.equal(I.endAt(ctx(3, "morning"), {}), null);
    assert.equal(I.endAt(ctx(2, "dusk"), {}), null);
    assert.equal(I.endAt(ctx(3, "afternoon", { family: "rain" }), { again: "dry" }), "dry");
    assert.equal(I.endAt(ctx(3, "dusk", { family: "storm" }), {}), "wet");
    assert.equal(I.doorUmbAt(ctx(3, "morning"), { again: "wet" }), false);
  });
});

describe("the weather", () => {
  const w = (family, condition, band = "mild") => I.weatherOf({ family, condition, band });
  test("the upper row wins; hot and freezing add to it", () => {
    assert.deepEqual([w("rain", "rainy").how, w("storm", "lightning-rainy").how, w("clear", "windy").how, w("snow", "snowy").how, w("fog", "fog").how], ["rain", "storm", "wind", "snow", "fog"]);
    assert.deepEqual(["rain", "storm", "snow"].map((f) => w(f, "x").wet), [true, true, true]);
    assert.equal(w("clear", "sunny", "hot").hot, true);
    assert.equal(w("rain", "rainy", "hot").hot, false);
    assert.equal(w("snow", "snowy", "freezing").cold, true);
  });
});

describe("the sprites", () => {
  test("crossed strokes: one level line through both, nothing slanted", () => {
    const row = (y) => [...I.ART.tally.frames[10][y]].slice(1, 10).join("");
    assert.equal(row(4), "nnnnnnnnn");
    for (const y of [2, 3, 5, 6, 7]) assert.equal(row(y), "OOnOOOnOO");
  });
  test("an open umbrella has its stick in the middle", () => {
    for (const name of ["open", "openUp", "four1", "two", "two1", "twoLaugh"]) {
      const g = I.ART.man.frames[I.F[name]].map((row) => [...row]);
      // the canopy's widest row, and the stick just under the canopy
      const blue = g[14].map((c, x) => (c === "U" || c === "V" || c === "P" ? x : -1)).filter((x) => x >= 0);
      const stick = g[18].indexOf("Z");
      assert.ok(Math.abs((blue[0] + blue.at(-1)) / 2 - stick) <= 1, name);
    }
  });
  test("every pose of a sheet is there, and the walk cycles stand side by side", () => {
    for (const set of ["U", "F", "H", "C", "CU"]) for (let i = 0; i < 4; i++) assert.equal(I.F[`walk${set}${i}`], I.F[`walk${set}0`] + i);
    for (const [name, a] of Object.entries(I.ART)) {
      const want = name.startsWith("man") ? I.MAN_NAMES.length : name.startsWith("woman") ? I.WNAMES.length : null;
      if (want) assert.equal(a.frames.length, want, name);
    }
  });
  test("every clothes of the man and the woman is painted as one size", () => {
    for (const [name, a] of Object.entries(I.ART)) if (/^(wo)?man/.test(name)) assert.deepEqual([a.frames[0].length, a.frames[0][0].length], [44, 44], name);
  });
});
