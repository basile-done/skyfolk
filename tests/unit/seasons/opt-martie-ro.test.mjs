// 8 Martie (id opt-martie-ro): the window on the calendar (lead-up 6–7 Mar,
// the day 8 Mar, afterglow 9–10 Mar), taking turns with Mărțișor on 8 March
// by the overlap rule (both main days), the beat each part plays, what the weather and
// the daylight change, and the sprite rules (the child, the three women, the
// hug, the card, the flowers).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "opt-martie-ro";
const S = T.season(ID);
const {
  ART, CHILD, CHILD_GIVE, CHILD_SIT, WOMEN, HUGS, RECIPIENTS, SHEET, SHEET_STAGES, FLOWERS, FLOWERS_SNOW, KINDS, BOUQUET, BOUQUET_WRAP, CAN,
  JAR, VASE, HEART, BEE, SPROUTF, BUD, OPEN, CLOSED, DROOP, weatherOf, bloomBase, flowerFrame, kindOf, lagOf, recipient, plan,
} = S.internals;
const beatIn = (list, y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), list); return b && [b.id, b.part, b.dayIndex]; };
const beat = (y, m, d) => beatIn([S], y, m, d);
const size = (frames) => [frames[0][0].length, frames[0].length];
const ink = (f) => f.join("").replace(/\./g, "").length;
const has = (f, ch) => f.join("").includes(ch);
const ctxOf = (o = {}) => ({ part: "day", phase: "afternoon", family: "clear", band: "mild", condition: "sunny", dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });

describe("8 Martie on the calendar", () => {
  test("lead-up 6–7 Mar, the day 8 Mar, afterglow 9–10 Mar, every year (leap years too)", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 3, 5), null, `${y}-03-05`);
      assert.deepEqual(beat(y, 3, 6), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 3, 7), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 3, 8), [ID, "day", 0]);
      assert.deepEqual(beat(y, 3, 9), [ID, "after", 0]);
      assert.deepEqual(beat(y, 3, 10), [ID, "after", 1]);
      assert.equal(beat(y, 3, 11), null, `${y}-03-11`);
    }
  });
  test("countdown and afterglow counters", () => {
    const b = T.resolveDate(T.DAY.num(2027, 3, 7), [S]);
    assert.deepEqual([b.partDays, b.daysToDay], [2, 1]);
    const a = T.resolveDate(T.DAY.num(2027, 3, 10), [S]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("inside Mărțișor's days (a stand-in for 1–9 Mar): they take turns on the 8th; the 6th, 7th, 9th and 10th stay Mărțișor's", () => {
    const martisor = T.makeSeason({ id: "martisor-ro", name: "stand-in", date: T.DATE.fixed(3, 1, 3, 9), play: async () => {}, art: {}, selftest: {} });
    const due = (list, y, m, d) => T.resolveAll(T.DAY.num(y, m, d), list).map((b) => [b.id, b.part, b.dayIndex]);
    for (let y = 2026; y <= 2040; y++) {
      const list = [martisor, S];
      assert.deepEqual(due(list, y, 3, 8), [["martisor-ro", "day", 7], [ID, "day", 0]], `${y}-03-08: both main days, taking turns`);
      for (const d of [1, 6, 7, 9]) assert.deepEqual(beatIn(list, y, 3, d).slice(0, 2), ["martisor-ro", "day"], `${y}-03-0${d}`);
      assert.deepEqual(beatIn(list, y, 3, 10).slice(0, 2), ["martisor-ro", "after"], `${y}-03-10: its afterglow is nearer`);
      assert.deepEqual(beatIn(list, y, 3, 11).slice(0, 2), ["martisor-ro", "after"]);
    }
  });
  test("through the card with the others switched off; seasons: { opt-martie-ro: false } turns it off", () => {
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-03-08"), [ID, "day"]);
    assert.deepEqual(at("2027-03-06"), [ID, "lead"]);
    assert.deepEqual(at("2027-03-10"), [ID, "after"]);
    assert.equal(at("2027-03-08", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("snow caps in snow (March can still snow), not otherwise", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "rain" }), false);
  });
});

describe("8 Martie: the beat per part", () => {
  test("lead-up: the child draws the card (6 Mar: the 8 and the stem; 7 Mar: finished) and on the 7th hides the bouquet", () => {
    const l0 = plan(ctxOf({ part: "lead", daysToDay: 2 })), l1 = plan(ctxOf({ part: "lead", dayIndex: 1, daysToDay: 1 }));
    assert.deepEqual([l0.scene, l0.sheetFrom, l0.sheetTo, l0.hide], ["draw", 0, 2, false]);
    assert.deepEqual([l1.scene, l1.sheetFrom, l1.sheetTo, l1.hide], ["draw", 2, SHEET_STAGES, true]);
  });
  test("the day: flowers open through the day; the meeting by day, the waiting card at night", () => {
    const order = ["dawn", "morning", "afternoon", "dusk"].map(bloomBase);
    assert.deepEqual([...order].sort((a, b) => a - b), order);
    assert.equal(bloomBase("dawn"), 0, "sprouts at dawn");
    assert.equal(plan(ctxOf()).scene, "give");
    assert.equal(plan(ctxOf({ phase: "night", family: "clear", condition: "clear-night" })).scene, "night");
  });
  test("each meeting of a window: a grandmother, a mother, a teacher, then round again", () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6].map(recipient), ["gran", "mum", "teacher", "gran", "mum", "teacher"]);
    assert.deepEqual(RECIPIENTS.slice().sort(), Object.keys(WOMEN).sort());
  });
  test("afterglow: the vase beside the card; the grandmother admires it on the 9th, the mother on the 10th, petals fall only on the 10th", () => {
    const a0 = plan(ctxOf({ part: "after", daysFromDay: 1 })), a1 = plan(ctxOf({ part: "after", dayIndex: 1, daysFromDay: 2 }));
    assert.deepEqual([a0.scene, a0.who, a0.petals, a0.vase], ["vase", "gran", false, 0]);
    assert.deepEqual([a1.scene, a1.who, a1.petals, a1.vase], ["vase", "mum", true, 1]);
    assert.equal(plan(ctxOf({ part: "after", phase: "night", daysFromDay: 2 })).scene, "vase-night");
  });
  test("flowers: deterministic per card, a mix of kinds, each with its own pace", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => kindOf(n, 0)), [0, 1, 2, 3].map((n) => kindOf(n, 0)), "same cards, same flowers");
    const kinds = new Set(Array.from({ length: 6 }, (_, n) => KINDS[kindOf(n, 0)][0]));
    assert.deepEqual([...kinds].sort(), ["hyacinth", "mimosa", "tulip"], "tulips, hyacinths and mimosa within the first cards");
    for (let n = 0; n < 10; n++) assert.notEqual(kindOf(n, 0), kindOf(n, 1), `card ${n}: two different flowers on a wide card`);
    assert.ok(new Set([0, 1, 2, 3].map((n) => lagOf(n, 0))).size > 1, "they do not all open together");
  });
});

describe("8 Martie: weather and daylight", () => {
  const w = (o) => weatherOf(ctxOf(o));
  test("a flower: sprout → bud → open with the bloom level; closed at night; drooping in the heat until watered", () => {
    const mild = w({});
    assert.deepEqual([0, 1, 2, 5].map((l) => flowerFrame(l, 0, mild, false)), [SPROUTF, BUD, OPEN, OPEN]);
    assert.equal(flowerFrame(2, 1, mild, false), BUD, "a flower with a lag opens later");
    const night = w({ phase: "night" });
    assert.deepEqual([flowerFrame(3, 0, night, false), flowerFrame(0, 0, night, false)], [CLOSED, SPROUTF]);
    const hot = w({ band: "hot" });
    assert.equal(hot.hot, true);
    assert.deepEqual([flowerFrame(3, 0, hot, false), flowerFrame(3, 0, hot, true), flowerFrame(1, 0, hot, false)], [DROOP, OPEN, BUD]);
    assert.equal(w({ band: "hot", phase: "night" }).hot, false, "no drooping at night");
    assert.equal(w({ band: "hot", family: "rain" }).hot, false, "nor in the rain");
  });
  test("rain: wet (umbrella, droplets); frost: the bouquet wrapped in paper", () => {
    assert.equal(w({ family: "rain" }).wet, true);
    assert.equal(w({ family: "storm" }).wet, true);
    assert.equal(plan(ctxOf({ band: "freezing" })).carry, "bouquetWrap");
    assert.equal(plan(ctxOf({ part: "lead", band: "freezing" })).carry, "bouquetWrap");
    assert.equal(plan(ctxOf({ band: "cold" })).carry, "bouquet");
  });
  test("wind: petals blow across (windy conditions only); bees only in mild sunny daylight (or clear and cool) without wind", () => {
    assert.equal(w({ condition: "windy" }).wind, true);
    assert.equal(w({ condition: "windy-variant" }).wind, true);
    assert.equal(w({ condition: "partlycloudy" }).wind, false);
    assert.equal(w({}).bees, true);
    assert.equal(w({ family: "partly", band: "warm", phase: "morning" }).bees, true);
    assert.equal(w({ band: "cool" }).bees, true, "a clear, cool March afternoon");
    for (const o of [{ band: "cold" }, { band: "cool", family: "partly" }, { family: "cloudy" }, { phase: "night" }, { phase: "dawn" }, { condition: "windy" }]) assert.equal(w(o).bees, false, JSON.stringify(o));
  });
});

describe("8 Martie: sprites", () => {
  test("the child: 6 frames (walk, jump, slip) of 11 × 16, smaller than the women; giving and sitting poses", () => {
    assert.equal(CHILD.length, 6);
    assert.deepEqual(size(CHILD), [11, 16]);
    assert.deepEqual(size([CHILD_GIVE]), [11, 16]);
    assert.equal(CHILD_SIT.length, 2);
    assert.ok(CHILD_SIT.every((f) => has(f, "y")), "a crayon in hand");
    assert.notDeepEqual(CHILD_SIT[0], CHILD_SIT[1], "the hand moves");
    assert.deepEqual(size(ART.childSnow.frames), [13, 18], "snow on the outlined grid");
    assert.equal(ART.childSnow.ring, false);
  });
  test("three different women, 13 × 20: waiting, then holding the pink tulip she was given", () => {
    for (const k of RECIPIENTS) {
      assert.equal(WOMEN[k].length, 2);
      assert.deepEqual(size(WOMEN[k]), [13, 20]);
      assert.ok(!has(WOMEN[k][0], "p") && has(WOMEN[k][1], "p"), `${k}: the tulip only once given`);
    }
    assert.ok(has(WOMEN.gran[0], "h") && has(WOMEN.gran[0], "t"), "grey hair and a shawl");
    assert.ok(has(WOMEN.mum[0], "j") && has(WOMEN.mum[0], "y"), "a buttoned coat");
    assert.ok(has(WOMEN.teacher[0], "u") && has(WOMEN.teacher[0], "n"), "a book with pages");
    const silhouettes = new Set(RECIPIENTS.map((k) => WOMEN[k][0].join("").replace(/[^.]/g, "#")));
    assert.equal(silhouettes.size, 3, "different people, not recoloured copies");
  });
  test("the hug, 21 × 20: the child and her, her arm round the child", () => {
    for (const k of RECIPIENTS) {
      assert.deepEqual(size(HUGS[k]), [21, 20]);
      assert.ok(has(HUGS[k][0], "r") && has(HUGS[k][0], "u"), `${k}: the child is in it`);
    }
  });
  test("the hand-drawn card: each stage adds to it; the 8 first, the tulip and the heart last", () => {
    assert.equal(SHEET.length, SHEET_STAGES + 1);
    assert.deepEqual(size(SHEET), [9, 10]);
    for (let s = 1; s < SHEET.length; s++) assert.ok(SHEET[s].join("").replace(/w/g, "").length > SHEET[s - 1].join("").replace(/w/g, "").length, `stage ${s}`);
    assert.ok(!has(SHEET[0], "u") && has(SHEET[1], "u"), "the 8 first");
    assert.ok(!has(SHEET[2], "r") && has(SHEET[SHEET_STAGES], "r") && has(SHEET[SHEET_STAGES], "p"), "the heart and the tulip at the end");
  });
  test("flowers, 7 × 12: five kinds × sprout, bud, open, closed, drooping; open has the most bloom; snow hats in snow", () => {
    assert.equal(FLOWERS.length, KINDS.length);
    for (const [i, f] of FLOWERS.entries()) {
      assert.equal(f.length, 5);
      assert.deepEqual(size(f), [7, 12]);
      assert.ok(ink(f[SPROUTF]) < ink(f[BUD]) && ink(f[BUD]) < ink(f[OPEN]), `kind ${i}: grows`);
      assert.notDeepEqual(f[DROOP], f[OPEN]);
      assert.ok(FLOWERS_SNOW[i].every((g) => has(g, "n")), `kind ${i}: snow`);
      assert.ok(FLOWERS_SNOW[i].every((g) => g[11].startsWith("nn")), `kind ${i}: a mound round the stem`);
      // Every flower past the sprout wears a hat a still can show: 3 white pixels or more over its head (was 1–2).
      assert.ok(FLOWERS_SNOW[i].slice(1).every((g) => g.slice(0, 6).join("").split("n").length - 1 >= 3), `kind ${i}: a snow hat on each head`);
    }
  });
  test("a closed tulip is not an open one: a slim pointed egg, 3 wide with a darker fold, against the 5-wide cup", () => {
    const head = (f) => f.slice(0, 5), width = (rows) => Math.max(...rows.map((r) => r.replace(/^\.+|\.+$/g, "").length));
    for (const [i, [kind, c]] of KINDS.entries()) {
      if (kind !== "tulip") continue;
      const open = head(FLOWERS[i][OPEN]), closed = head(FLOWERS[i][CLOSED]);
      assert.equal(width(open), 5, `kind ${i}: the open cup`);
      assert.equal(width(closed), 3, `kind ${i}: closed, slim`);
      assert.equal(closed[0].replace(/\./g, ""), c, `kind ${i}: a pointed tip`);
      assert.ok(closed.filter((r) => r.includes(c)).length >= 5 && open.filter((r) => r.includes(c)).length <= 4, `kind ${i}: taller than the cup`);
      assert.ok(/[dtY]/.test(closed.join("")), `kind ${i}: the fold`);
    }
  });
  test("the petals in the wind are big enough to see: 5 × 4, two tumbling frames, in each tulip colour with its curl shaded", () => {
    for (const k of ["petalP", "petalR", "petalY"]) {
      const f = ART[k].frames;
      assert.equal(f.length, 2);
      assert.deepEqual(size(f), [5, 4]);
      assert.ok(ink(f[0]) >= 12, `${k}: a petal, not a speck`);
      assert.ok(f.every((g) => /[dtY]/.test(g.join(""))), `${k}: shaded`);
    }
  });
  test("the bouquet, wrapped in frost, the can; the jar and the vase; the one heart; the bee", () => {
    assert.deepEqual(size([BOUQUET]), size([BOUQUET_WRAP]));
    assert.ok(has(BOUQUET_WRAP, "w") && !has(BOUQUET, "w"), "paper round it in the frost");
    assert.ok(has(CAN, "v"));
    assert.ok(has(JAR, "z"));
    assert.equal(VASE.length, 2);
    assert.ok(ink(VASE[1]) < ink(VASE[0]), "the second day: a tulip has lost petals");
    assert.deepEqual(size([HEART]), [5, 4]);
    assert.equal(BEE.length, 2);
  });
});
