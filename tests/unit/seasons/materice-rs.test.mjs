// Materice: three Sundays before 7 January; which scene plays when; the clothes
// and the weather's choices; the sprite rules (red is the scarf alone).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "materice-rs";
const S = T.season(ID);
const I = S.internals;
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (k, which, more) => ({ part: "day", dayIndex: 0, which, family: "clear", condition: "sunny", band: "mild", temperature: 3, phase: CELLS[k][0], rising: CELLS[k][1], ...more });

describe("Materice on the calendar", () => {
  test("the third, second and first Sunday before 7 January", () => {
    const days = [];
    for (let n = T.DAY.num(2027, 12, 1); n <= T.DAY.num(2028, 1, 10); n++) {
      const [b] = T.resolveAll(n, [S]);
      if (b) days.push(`${T.DAY.ymd(n)[1]}-${T.DAY.ymd(n)[2]}:${b.which}`);
    }
    assert.deepEqual(days, ["12-19:3", "12-26:2", "1-2:1"]);
  });
  test("the facts", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([...S.cultures], ["serbia"]);
    assert.deepEqual([...S.region], ["nationwide"]);
    assert.deepEqual([...S.aka], ["Материце", "Detinjci", "Детињци", "Oci", "Оци", "Očevi"]);
    assert.deepEqual([S.name, S.since, S.version], ["Materice", "0.3.4", 2]);
  });
});

describe("the plan", () => {
  test("the table of section 6, and the morning's two in turn", () => {
    const want = {
      3: ["catbed", "packets", "toll", "teddy", "plan", "corner"],
      2: ["baked", "tiptoe", "mother", "lunch", "half", "hiding"],
      1: ["boot", "snore", "father", "parcels", "ball", "blanket"],
    };
    for (const [w, list] of Object.entries(want)) list.forEach((s, k) => assert.equal(I.planOf(ctx(k, +w)), s, `${w} ${k}`));
    for (const [w, a, b] of [[3, "toll", "freed"], [2, "mother", "neighbour"], [1, "father", "knot"]]) {
      assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(ctx(2, w), n)), [a, b, a, b]);
    }
  });
  test("night clothes in the small hours and at night; bare feet at 25 degrees; the neighbour by the weather", () => {
    const at = (k, more) => I.clothesOf(ctx(k, 2, more), I.weatherOf(ctx(k, 2, more)));
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => at(k)), ["night", "", "", "", "", "night"]);
    assert.equal(at(2, { temperature: 25 }), "hot");
    const n = (family, more) => I.weatherOf(ctx(2, 2, { family, ...more })).neighbour;
    assert.equal(n("rain"), "hood");
    assert.equal(n("storm", { temperature: 28 }), "hood");
    assert.equal(n("exceptional"), "hood");
    assert.equal(n("snow", { band: "freezing" }), "frostSnow");
    assert.equal(n("clear", { band: "freezing" }), "frost");
    assert.equal(n("clear", { temperature: 27 }), "light");
    assert.equal(n("clear"), "");
  });
  test("along the bottom: who walks", () => {
    assert.deepEqual(I.walkersOf(ctx(2, 3)), ["boy", "mother"]);
    assert.deepEqual(I.walkersOf(ctx(2, 2)), ["girl", "boy"]);
    assert.deepEqual(I.walkersOf(ctx(2, 1)), ["father", "boy"]);
    for (const k of [0, 5]) assert.deepEqual(I.walkersOf(ctx(k, 2)), ["cat"]);
  });
});

describe("the sprites", () => {
  test("red is the scarf alone", () => {
    const red = (c) => /^#(d8232a|8f1219)$/i.test(c || "");
    for (const [name, a] of Object.entries(S.art)) {
      if (name.startsWith("scarf_")) continue;
      for (const f of a.frames) for (const ch of new Set(f.join(""))) assert.ok(!red(a.pal[ch]), `${name} ${ch}`);
    }
  });
  test("every pose of every person has two eyes and a mouth", () => {
    for (const key of Object.keys(I.WHO)) {
      const { c } = I.variant(key, "");
      for (const [name, p] of Object.entries(I.POSE)) {
        const rows = I.body(c, p).rows.join("");
        assert.ok((rows.match(/e/g) || []).length >= 2, `${key} ${name} eyes`);
        // a hand or a finger held before the mouth covers it on purpose
        if (!["mouth", "both", "sitBoth", "sitMouth", "kneelMouth", "lips", "sitLips"].includes(name)) assert.ok(rows.includes("m"), `${key} ${name} mouth`);
      }
    }
  });
  test("the girl has two plaits apart from her face, each with a blue tie", () => {
    const { c, pal } = I.variant("girl", "");
    const rows = I.body(c, I.POSE.stand).rows;
    const ties = rows.filter((r) => (r.match(/BB/g) || []).length === 2);
    assert.equal(ties.length, 1);
    const y = rows.indexOf(ties[0]), left = ties[0].indexOf("BB"), right = ties[0].lastIndexOf("BB");
    assert.ok(right - left >= 10, "one at each side");
    assert.notEqual(rows[y][left + 2], "H");
    assert.ok(pal.B);
  });
  test("both hands over the mouth are two, and cover it", () => {
    const { c } = I.variant("boy", "");
    const rows = I.body(c, I.POSE.sitBoth).rows;
    assert.ok(!rows.some((r) => r.includes("m")), "no mouth left to see");
    assert.ok(rows.some((r) => /SSSoSSS/.test(r)), "a line between the two");
  });
  test("a closed eye is a flat line two wide, never a dot", () => {
    for (const key of Object.keys(I.WHO)) {
      const { c } = I.variant(key, "");
      if (c.glasses) continue;
      const rows = I.body(c, I.POSE.sleep || { eyes: "shut" }).rows;
      assert.equal(rows.filter((r) => /(^|[^e])ee[^e]+ee([^e]|$)/.test(r)).length, 1, key);
      assert.ok(!rows.some((r) => /(^|[^e])e([^e]|$)/.test(r)), `${key} has a dot`);
    }
  });
});
