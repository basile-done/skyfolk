// Sint Piter in Grou (Friesland; 21 February with the two days before): the
// calendar (19 to 21 February of 2027 to 2031, no afterglow), the scene for
// each part and time of day, the weather's choices, and the sprite rules (a
// white cloak on a black horse, the rider a sprite of his own, one long rope,
// a boot with a present in the window, no mayor's chain and no flag).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "sint-piter-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");

describe("Sint Piter on the calendar", () => {
  test("2027 to 2031: the lead on 19 and 20 February, the day on the 21st, nothing on the 18th or the 22nd", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 2, 18), null, `${y}`);
      assert.deepEqual(beat(y, 2, 19), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 2, 20), [ID, "lead", 1], `${y}`);
      assert.deepEqual(beat(y, 2, 21), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 2, 22), null, `${y}`);
    }
  });
  test("the facts: fixed 21 Feb, two days before and none after, the Netherlands, Friesland, its names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 2, 21]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 0]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Friesland"]);
    assert.equal(S.name, "Sint Piter");
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the lead and the day", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story", () => {
  const two = (c, st) => { const p = I.plan(c, st); return [p.opener, p.scene]; };
  test("the day: stable, the empty quay, the school, the balloons once, the farewell at dusk, the shoe at night", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["stable", "quay", "school", "ride", "farewell", "shoe"]);
    assert.deepEqual(two(ctx()), ["balloons", "ride"]);
    assert.deepEqual(two(ctx(), { balloons: true }), [null, "ride"]);
  });
  test("the days before: the school on the 19th's morning and the ride on the 20th's; the ride and the shop window; no boat", () => {
    assert.deepEqual(cells({ part: "lead" }).map((c) => two(c)), [[null, "stable"], [null, "stable"], [null, "school"], ["ride", "window"], ["window", "ride"], [null, "window"]]);
    assert.deepEqual(two(ctx({ part: "lead", dayIndex: 1, phase: "morning" })), [null, "ride"]);
    for (const c of [...cells({ part: "lead" }), ...cells({ part: "lead", dayIndex: 1 })]) {
      const p = I.plan(c);
      assert.ok(!["farewell", "quay", "balloons", "shoe"].includes(p.scene) && !["farewell", "quay", "balloons"].includes(p.opener));
    }
  });
  test("every part, day, weather, band and time of day has a written scene", () => {
    for (const [part, dayIndex] of [["lead", 0], ["lead", 1], ["day", 0]]) for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ part, dayIndex, family: f, condition, band })) {
      const p = I.plan(c);
      assert.ok(I.PLAY[p.scene] && I.NEED[p.scene], `${part} ${f} ${band} ${c.phase}`);
      assert.ok(p.opener === null || I.PLAY[p.opener]);
    }
    assert.deepEqual(Object.keys(I.PLAY).sort(), [...I.SCENES].sort());
  });
  test("the weather: umbrellas and the blanket in rain, snow, the soft lamp in fog, wind, hurry in wild weather, the horse's breath in the cold", () => {
    const at = (family, extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family], ...extra }));
    assert.deepEqual(["clear", "rain", "storm", "snow"].map((f) => at(f).rain), [false, true, true, false]);
    assert.deepEqual([at("snow").snow, at("fog").fog, at("fog").lit], [true, true, true]);
    assert.deepEqual([at("partly").windy, at("partly", { condition: "windy" }).windy, at("storm").windy], [false, true, true]);
    assert.deepEqual([at("storm").hurry, at("exceptional").hurry, at("rain").hurry], [true, true, false]);
    assert.deepEqual(BANDS.map((band) => at("clear", { band }).breath), [true, true, false, false, false, false]);
  });
});

describe("the pictures", () => {
  const same = (frames) => frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length));
  const count = (rows, ch) => chars(rows).split(ch).length - 1;
  test("every sheet's frames are the same size; the rider and the blanket sit on the horse's grid", () => {
    for (const [k, d] of Object.entries(I.ART)) assert.ok(same(d.frames), k);
    for (const sheet of [I.RIDER, I.RIDER_WIND, I.BLANKET]) {
      assert.equal(sheet.length, I.HORSE.length);
      assert.equal(sheet[0].length, I.HORSE[0].length);
      assert.equal(sheet[0][0].length, I.HORSE[0][0].length);
    }
  });
  test("the horse is black and the cloak white, never red; the rider is not part of the horse", () => {
    assert.equal(I.PITER, true);
    for (const f of I.HORSE) {
      assert.ok(count(f, "K") > 100, "black");
      assert.doesNotMatch(chars(f), /[Wsr]/, "no rider, no cloak and nothing red on the horse's own sheet");
    }
    for (const f of [...I.RIDER, ...I.RIDER_WIND, ...I.PITER_ON_FOOT]) {
      assert.ok(count(f, "W") > 60, "a white cloak");
      assert.doesNotMatch(chars(f), /[rdR]/, "nothing red");
    }
  });
  test("the boat: nobody aboard, then him; no funnel; its lamp lit only in the lit frames", () => {
    assert.equal(I.BOAT.length, 6);
    I.BOAT.forEach((f, i) => {
      assert.equal(chars(f).includes("s"), i % 3 !== 0, `aboard ${i}`);
      assert.equal(chars(f).includes("f"), i >= 3, `lit ${i}`);
    });
  });
  test("the children hold one long rope from end to end", () => {
    for (const f of I.ROPE) assert.match(f[11], /^[Ds]{44}$/);
  });
  test("the shop window: the child's boot with its red present, gone once taken; other boots stay", () => {
    assert.ok(count(I.SHOP[0], "r") > 0 && count(I.SHOP[1], "r") === 0);
    assert.ok(count(I.SHOP[1], "E") > 0);
    assert.ok(count(I.CHILD.kidA[I.KF.hold], "r") > 0, "the boot in the child's hand");
  });
  test("the doorstep: nothing, the boot with spice nuts, then the plain sack; no figure on it", () => {
    assert.equal(I.DOOR.length, 12);
    I.DOOR.forEach((f, i) => {
      const items = i % 3;
      assert.equal(chars(f).includes("p"), items >= 1, `${i}: spice nuts`);
      assert.equal(chars(f).includes("J"), items >= 2, `${i}: the sack`);
      assert.doesNotMatch(chars(f), /s/);
    });
  });
});
