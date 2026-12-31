// Kristi himmelsfärdsdag (the gökotta): one day, Western Easter + 39; which
// scene plays when; the weather's changes; the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("kristi-himmelsfardsdag-se");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "mild", phase: "dawn", rising: true, temperature: 10, ...extra });

describe("the date", () => {
  test("2027 to 2031: Ascension Thursday, nothing before or after", () => {
    for (const [y, m, d] of [[2027, 5, 6], [2028, 5, 25], [2029, 5, 10], [2030, 5, 30], [2031, 5, 22]]) {
      assert.deepEqual(beat(y, m, d), [S.id, "day", 0], `${y}-${m}-${d}`);
      const n = T.DAY.num(y, m, d);
      for (const k of [n - 1, n + 1]) assert.equal(T.resolveDate(k, [S]), null, T.DAY.iso(k));
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Kristi himmelsfärdsdag");
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
  });
});

describe("the story", () => {
  test("a scene for every part of the day, in turn where two", () => {
    const list = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
    assert.deepEqual(list("night", true), ["walk"]);
    assert.deepEqual(list("dawn", true), ["cuckoo"]);
    assert.deepEqual(list("morning", true), ["coffee", "cuckoo"]);
    assert.deepEqual(list("afternoon", false), ["fishing", "stroll"]);
    assert.deepEqual(list("dusk", false), ["stroll"]);
    assert.deepEqual(list("night", false), ["still"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(ctx({ phase: "morning" }), n)), ["coffee", "cuckoo", "coffee", "cuckoo"]);
    assert.equal(I.planOf(ctx({ phase: "afternoon", rising: false }), 0, false), "stroll", "no water: stroll");
    assert.equal(I.CALLS, 7);
  });
  test("weather and warmth", () => {
    const o = (e) => I.weatherOf(ctx(e)).outfit;
    assert.equal(o({}), "coat");
    assert.equal(o({ temperature: 17 }), "bare");
    assert.equal(o({ temperature: 27 }), "hat");
    assert.equal(o({ family: "rain", condition: "rainy", temperature: 18 }), "hood");
    assert.equal(o({ family: "storm", condition: "lightning-rainy" }), "hood");
    assert.equal(o({ family: "rain", condition: "rainy", temperature: 26 }), "hat", "hot takes the coat off");
    assert.equal(I.lookKey(I.weatherOf(ctx({ condition: "windy" })), 1), "coatR");
    assert.equal(I.lookKey(I.weatherOf(ctx({ condition: "windy" })), -1), "coatL");
    assert.equal(I.lookKey(I.weatherOf(ctx({ family: "snow", condition: "snowy" })), 1), "coatS");
  });
});

describe("sprites", () => {
  test("every sheet's frames have one size and known colours", () => {
    for (const [name, a] of Object.entries(S.art)) {
      const f = a.frames, pal = a.pal || I.KH_PAL;
      for (const fr of f) {
        assert.equal(fr.length, f[0].length, name);
        for (const row of fr) {
          assert.equal(row.length, f[0][0].length, name);
          for (const ch of row) assert.ok(ch === "." || pal[ch], `${name}: ${ch}`);
        }
      }
    }
  });
});

describe("the birch", () => {
  const W = (e) => I.weatherOf(ctx(e));
  const snow = { family: "snow", condition: "snowy", band: "freezing", temperature: -1 }, wind = { condition: "windy" };
  test("its picture differs in snow and in wind, and a standing birch is drawn again", () => {
    for (const name of ["birch", "birchSmall"]) {
      const pic = (e) => S.art[name].frames[I.birchFrame(W(e))].join("\n");
      assert.notEqual(pic(snow), pic({}), `${name}: snow`);
      assert.notEqual(pic(wind), pic({}), `${name}: wind`);
    }
    const data = { f: 0, fog: false, near: false };
    assert.equal(I.freshen(data, W({})), false);
    assert.equal(I.freshen(data, W(snow)), true);
    assert.equal(data.f, 2);
    assert.equal(I.freshen(data, W(wind)), true);
    assert.equal(data.f, 1);
  });
  test("it stands at the right part of its card", () => {
    // a 374 px card: the crown (30 px left of the trunk) starts right of the
    // name of the card above, which ends at 135 px from the card's left
    assert.ok(I.trunkAt({ width: 374 }) - 30 > 135);
    assert.ok(I.trunkAt({ width: 230 }) > 115);
  });
  test("in a storm the grown-ups' hands lie over the child's hood", () => {
    const above = (who, f) => S.internals.PEOPLE[who].H - I.figure(who, f, { outfit: "hood" }).hand[1];
    const hood = I.figure("girl", I.F.stand, { outfit: "hood" }), top = I.PEOPLE.girl.H - hood.rows.findIndex((r) => /[^.]/.test(r));
    for (const who of ["gran", "father"]) assert.ok(above(who, I.F.storm) > top, `${who}: ${above(who, I.F.storm)} over ${top}`);
  });
});
