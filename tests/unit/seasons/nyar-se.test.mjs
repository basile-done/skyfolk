// Nyår (31 Dec – 1 Jan, Sweden): the dates, which scene plays when, that no
// countdown follows the strike, what the weather puts on them, and the rules
// of the sprites (glasses held from the balcony on and never at a mouth, no
// umbrella, every lazy picture made with the file).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "nyar-se";
const S = T.season(ID);
const { NY_POSES, NY_NAMES, NY_WHO, sceneOf, planOf, nyWear, nyPlaces, nyFigure, NY_BOX, NY_OLD, NY_OLD_GOLD } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (dayIndex, phase, o = {}) => ({ part: "day", dayIndex, phase, rising: null, family: "clear", condition: "sunny", band: "cool", temperature: 2, ...o });
const small = (day) => ctx(day, "night", { rising: true }), eve = (day) => ctx(day, "night", { rising: false });

describe("nyar-se on the calendar", () => {
  test("31 Dec and 1 Jan, nothing beside them, the sample years", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 30), null);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0]);
      assert.deepEqual(beat(y + 1, 1, 1), [ID, "day", 1]);
      assert.equal(beat(y + 1, 1, 2), null);
    }
  });
  test("the fields of the show", () => {
    assert.equal(S.name, "Nyår");
    assert.deepEqual(S.aka, ["Nyårsafton", "Nyårsdagen"]);
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["nationwide"]);
  });
});

describe("nyar-se: the scenes", () => {
  test("the table of days and parts", () => {
    for (const c of [small(0), ctx(0, "dawn"), ctx(0, "morning"), ctx(0, "afternoon")]) assert.deepEqual(sceneOf(c), ["street"]);
    assert.deepEqual(sceneOf(ctx(0, "dusk")), ["arrive"]);
    assert.deepEqual(sceneOf(eve(0)), ["arrive", "balcony"]);
    assert.deepEqual(sceneOf(small(1)), ["midnight", "after"]);
    for (const p of ["dawn", "morning"]) assert.deepEqual(sceneOf(ctx(1, p)), ["sweep"]);
    for (const p of ["afternoon", "dusk"]) assert.deepEqual(sceneOf(ctx(1, p)), ["pizza"]);
    assert.deepEqual(sceneOf(eve(1)), ["street"]);
  });
  test("A then B: the first sequence of the part of the day, then every later one", () => {
    const key = planOf(eve(0)).key;
    assert.equal(planOf(eve(0)).scene, "arrive");
    for (const n of [1, 2, 7]) assert.equal(planOf(eve(0), { n: { [key]: n } }).scene, "balcony");
  });
  test("no countdown after the strike", () => {
    assert.equal(planOf(small(1)).scene, "midnight");
    assert.equal(planOf(small(1), { struck: true }).scene, "after");
    assert.equal(planOf(small(1), { struck: true }).clock, "past");
  });
  test("the paper lies from the strike, at dawn and in the morning, not from the afternoon; the string on the 31st by day", () => {
    assert.equal(planOf(small(1)).paper, false);
    assert.equal(planOf(small(1), { struck: true }).paper, true);
    for (const p of ["dawn", "morning"]) assert.equal(planOf(ctx(1, p)).paper, true);
    for (const p of ["afternoon", "dusk"]) assert.equal(planOf(ctx(1, p), { struck: true }).paper, false);
    assert.equal(planOf(ctx(0, "morning")).string, true);
    assert.equal(planOf(small(0)).string, false);
  });
  test("the weather's clothes: rain before wind, heat takes the coats off", () => {
    assert.equal(nyWear(ctx(1, "night")).coat, "coat");
    assert.equal(nyWear(ctx(1, "night", { family: "rain" })).coat, "rain");
    const storm = nyWear(ctx(1, "night", { family: "storm" }));
    assert.ok(storm.rain && storm.storm);
    assert.equal(nyWear(ctx(1, "night", { temperature: 25 })).coat, "none");
    assert.equal(nyWear(ctx(1, "night", { temperature: 24 })).coat, "coat");
  });
  test("four on the wide balcony, three on the small one, nobody before another", () => {
    for (const [wide, n] of [[true, 4], [false, 3]]) {
      const P = nyPlaces(wide);
      assert.equal(P.who.length, n);
      assert.equal(P.tight.length, n);
      for (let i = 1; i < n; i++) assert.ok(P.tight[i] - P.tight[i - 1] >= 12, "a body width apart");
    }
  });
});

describe("nyar-se: the sprites", () => {
  const faceMouth = (who, pose) => {
    const rows = nyFigure(who, NY_POSES[pose], {}), top = NY_WHO[who].top;
    return rows.slice(top + 3, top + 7).flatMap((r) => [...r.slice(7, 11)]);
  };
  test("glasses held, never at a mouth", () => {
    const glass = NY_NAMES.filter((n) => NY_POSES[n].g);
    assert.ok(glass.includes("raise") && glass.includes("hold") && glass.includes("tuck"));
    for (const who of ["host", "bob", "round", "curls"]) for (const n of glass) {
      const rows = nyFigure(who, NY_POSES[n], {});
      assert.ok(rows.some((r) => r.includes("q")), `${who} ${n}: a glass`);
      assert.ok(!faceMouth(who, n).some((c) => c === "q" || c === "Q"), `${who} ${n}: not at the mouth`);
    }
  });
  test("every face has eyes and a mouth", () => {
    for (const who of Object.keys(NY_WHO)) for (const n of ["down", "up", "talk", "look"]) {
      const rows = nyFigure(who, NY_POSES[n], {}), head = rows.slice(NY_WHO[who].top, NY_WHO[who].top + 7).join("");
      assert.ok(head.includes("k") && head.includes("m"), `${who} ${n}`);
    }
  });
  test("the counting hand is clear of the head; the partner's hand on the far shoulder; the broom stays", () => {
    // host and round man: no skin of the raised hand next to the own head
    for (const [who, pose] of [["host", "count3"], ["round", "count3"]]) {
      const rows = nyFigure(who, NY_POSES[pose], {}), top = NY_WHO[who].top, skin = NY_WHO[who].skin;
      const edge = who === "host" ? 12 : 5;
      for (let y = top; y < top + 5; y++) assert.ok(rows[y][edge] !== skin, `${who} row ${y}`);
      assert.equal(rows[top + 2].includes(skin), true);
    }
    const hug = nyFigure("round", NY_POSES.hugR, {}), x = 6 - 1 - 1;
    assert.equal(hug[17].slice(x, x + 2), "ss");
    assert.ok(NY_OLD[13].slice(8, 24).every((r) => r[3] !== "."), "the broom in his left hand");
  });
  test("frames of one size; the box, the broom and the streamer", () => {
    for (const d of Object.values(S.art)) for (const f of d.frames) assert.ok(f.every((r) => r.length === f[0].length));
    assert.equal(NY_BOX.length, 7);
    assert.equal(NY_OLD.length, NY_OLD_GOLD.length);
    assert.ok(NY_OLD_GOLD.every((f) => f.join("").includes("G")));
  });
});
