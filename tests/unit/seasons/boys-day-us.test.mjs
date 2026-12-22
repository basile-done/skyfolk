// Boys' Day (Hawaiʻi, 5 May): the calendar, one scene for each time of day,
// what the date has seen, the answer to the weather, and the sprite rules
// (the carp by size, every posed frame in every figure).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "boys-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...o });
// the six cells of the day: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const day = (st, o = {}) => CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising, ...o }), st));

describe("Boys' Day on the calendar", () => {
  test("2027 to 2031: 5 May alone, no lead-up and no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 5, 4), null, `${y}`);
      assert.deepEqual(beat(y, 5, 5), [ID, "day", 0]);
      assert.equal(beat(y, 5, 6), null, `${y}`);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 5, 5]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Hawaii"]);
    assert.deepEqual(S.aka, ["Children's Day", "Tango no Sekku"]);
    assert.equal(S.name, "Boys' Day");
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("one scene for each time of day; the carp only ever go up, one before the morning and three from it", () => {
    const p = day({});
    assert.deepEqual(p.map((x) => x.opener || x.scene), ["lamp", "ready", "raise", "cake", "dusk", "night"]);
    assert.deepEqual(p.map((x) => x.n), [1, 1, 1, 3, 3, 3]);
    assert.deepEqual(Object.keys(I.SCENES).sort(), ["cake", "dusk", "lamp", "night", "raise", "ready", "swim"]);
    for (const k of Object.keys(I.SCENES)) assert.ok(I.CAST[k].length >= 1, k);
  });
  test("what the date has seen: a raised pole stays raised at every hour, and is not raised again; handed cakes stay handed", () => {
    assert.ok(day({ raised: true }).every((x) => x.n === 3), "three carp at every hour once raised");
    assert.equal(day({ raised: true })[2].opener, undefined);
    assert.equal(day({})[2].opener, "raise");
    assert.equal(day({ cakeElder: true })[3].opener, "cake", "one boy still waits");
    const given = day({ cakeElder: true, cakeLittle: true })[3];
    assert.deepEqual([given.opener, given.scene, given.elderCake, given.littleCake], [undefined, "swim", true, true]);
  });
  test("the mother carries the boys' carp in the basket at dawn and in the morning until they are on the pole, and never in the small hours or from the afternoon", () => {
    assert.deepEqual(day({}).map((x) => x.basket), [null, "full", "full", null, null, null]);
    assert.deepEqual(day({ raised: true }).map((x) => x.basket), [null, null, null, null, null, null]);
  });
  test("in the raising the father stands at the foot and the mother, with the basket, beside him, whatever the card's room", () => {
    for (let seats = 2; seats <= 4; seats++) assert.deepEqual(I.castOf("raise", seats).slice(0, 2), ["father", "mother"], `${seats}`);
  });
  test("a narrow card keeps a parent and a boy under the boys' carp; in the evening the mother and the younger boy, who go first", () => {
    for (const scene of ["swim", "dusk"]) {
      const c = I.castOf(scene, 2);
      assert.ok(c.some((w) => w === "father" || w === "mother") && c.some((w) => w === "elder" || w === "little"), `${scene}: ${c}`);
    }
    assert.deepEqual(I.castOf("night", 2).sort(), ["little", "mother"]);
    for (const k of Object.keys(I.CAST)) {
      assert.deepEqual(I.castOf(k, 4), I.CAST[k].slice(0, 4), k);
      for (let seats = 2; seats <= 4; seats++) {
        const c = I.castOf(k, seats);
        assert.equal(c.length, Math.min(seats, I.CAST[k].length), `${k} ${seats}`);
        assert.deepEqual(c, I.CAST[k].filter((w) => c.includes(w)), `${k} ${seats}: the places keep their order`);
      }
    }
  });
  test("the tipped pole declares its reach on both sides, for it tips away from the family on either", () => {
    for (const P of Object.values(I.POLES)) {
      const R = I.poleReach(2 * P.h), h = 2 * P.h, a = (40 * Math.PI) / 180;
      // the far top corner of the box, turned about the pole's foot
      const far = 5 + (I.POLE_W - 5) * Math.cos(a) + h * Math.sin(a) - I.POLE_W;
      assert.equal(R.l, R.r);
      assert.ok(R.r >= Math.ceil(far - 1e-9) && R.r > 0, JSON.stringify(R));
    }
  });
  test("no children in the small hours; a lantern then, a lamp at the pole from dusk", () => {
    assert.deepEqual(I.CAST.lamp, ["father"]);
    assert.deepEqual(day({}).map((x) => x.lantern), [true, false, false, false, false, false]);
    assert.deepEqual(day({}).map((x) => x.lamp), [false, false, false, false, true, true]);
  });
  test("the weather: a breeze, stream in wind, hard in storm, heavy in rain, still in fog; snow and rime", () => {
    const w = (family, condition, o = {}) => I.plan(ctx({ family, condition, ...o }));
    assert.equal(w("clear", "sunny").wind, "breeze");
    assert.equal(w("partly", "windy").wind, "out");
    assert.equal(w("storm", "lightning-rainy").wind, "hard");
    assert.equal(w("rain", "rainy").wind, "wet");
    assert.equal(w("fog", "fog").wind, "calm");
    assert.deepEqual(["wet", "breeze", "calm", "out", "hard"].map(I.restOf), [I.WET, I.HANG, I.HANG, I.OUT, I.OUT]);
    assert.equal(w("snow", "snowy").snow, true);
    assert.equal(w("clear", "sunny", { band: "freezing" }).rime, true);
    assert.equal(w("clear", "sunny").rime, false);
  });
});

describe("the sprites", () => {
  const sizes = (frames) => new Set(frames.map((f) => `${f[0].length}x${f.length}`));
  test("every figure has every frame the show poses, all one size; children shorter than their parents", () => {
    const top = Math.max(...Object.values(I.F)) + 1;
    for (const k of ["father", "mother", "elder", "little"]) {
      assert.ok(I.ART[k].frames.length > top, k);
      assert.equal(sizes(I.ART[k].frames).size, 1, k);
    }
    const h = (k) => I.ART[k].frames[0].length;
    assert.ok(h("little") < h("elder") && h("elder") < h("mother") && h("mother") < h("father"));
  });
  test("three carp, the father's largest, each with five frames of one size and eyes", () => {
    assert.equal(I.CARP.length, 3);
    assert.ok(I.CARP[0].len > I.CARP[1].len && I.CARP[1].len > I.CARP[2].len);
    for (let i = 0; i < 3; i++) {
      const f = I.ART[`carp${i}`].frames;
      assert.equal(f.length, 5);
      assert.equal(sizes(f).size, 1);
      for (const fr of f) assert.match(fr.join(""), /k/);
    }
  });
  test("on each pole the father's carp is on top and the others below, inside its height", () => {
    for (const P of Object.values(I.POLES)) {
      assert.ok(P.slots[0] < P.slots[1] && P.slots[1] < P.slots[2]);
      assert.ok(P.slots[2] + 2 * (I.CARP[2].h + 2) < 2 * P.h, "the lowest streams clear of the card");
    }
  });
});
