// Leidens Ontzet (Zuid-Holland; 3 October with its eve, a day later when
// the 3rd is a Sunday): the calendar (the eve on 2 October at dusk and at
// night only, the day on the 3rd, Dierendag on the 4th; in 2027 the 3rd and
// the 4th, the 4th shared with Dierendag), the scene for each part and time of day (the
// boat and the hutspot table at dusk on the eve, the table opening the
// eve's evening before the empty camp, the camp opening the small hours of
// the day before the weigh-house, the weigh-house at dawn and in the morning,
// the fair from the afternoon), the weather's choices (the flood in rain and
// storm, the gust in wind, the carousel still in wild weather), and the
// sprite rules (no flame in the camp, the herring and the loaf in hand, the
// pot full of orange hutspot, the lid in the child's hand only when lifted).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "leidens-ontzet-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d, list = [S]) => { const b = T.resolveDate(T.DAY.num(y, m, d), list); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
// the six cells of the day: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");

describe("Leidens Ontzet on the calendar", () => {
  // by hand: 3 October is a Sunday in 2027, a Tuesday in 2028, then a Wednesday, a Thursday and a Friday
  test("2027, the 3rd a Sunday: the eve on 3 October, the day on Monday 4 October, nothing on the 2nd or the 5th", () => {
    assert.equal(T.DAY.weekday(T.DAY.num(2027, 10, 3)), 0);
    assert.equal(beat(2027, 10, 2), null);
    assert.deepEqual(beat(2027, 10, 3), [ID, "lead", 0]);
    assert.deepEqual(beat(2027, 10, 4), [ID, "day", 0]);
    assert.equal(beat(2027, 10, 5), null);
  });
  test("every year from 1950 to 2100: one day, the 3rd, or the 4th when the 3rd is a Sunday; never a Sunday", () => {
    for (let y = 1950; y <= 2100; y++) {
      const occ = S.date.occ(y), third = T.DAY.num(y, 10, 3);
      assert.equal(occ.length, 1);
      assert.equal(occ[0].start, T.DAY.weekday(third) === 0 ? third + 1 : third, `${y}`);
      assert.equal(occ[0].end, occ[0].start);
      assert.notEqual(T.DAY.weekday(occ[0].start), 0, `${y}`);
    }
  });
  test("2028 to 2031: the eve on 2 October, the day on 3 October, nothing on the 1st or the 4th", () => {
    for (let y = 2028; y <= 2031; y++) {
      assert.equal(beat(y, 10, 1), null, `${y}`);
      assert.deepEqual(beat(y, 10, 2), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 10, 3), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 10, 4), null, `${y}`);
    }
  });
  test("its neighbour: Dierendag has the 4th to itself, and the eve and the day stay ours with both on; on 4 October 2027 the two main days take turns", () => {
    const both = [S, T.season("dierendag-nl")];
    assert.deepEqual(beat(2027, 10, 3, both), [ID, "lead", 0]);
    assert.deepEqual(T.resolveAll(T.DAY.num(2027, 10, 4), both).map((b) => [b.id, b.part]), [["dierendag-nl", "day"], [ID, "day"]]);
    for (let y = 2028; y <= 2031; y++) {
      assert.deepEqual(beat(y, 10, 2, both), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 10, 3, both), [ID, "day", 0]);
      assert.deepEqual(beat(y, 10, 4, both), ["dierendag-nl", "day", 0]);
    }
  });
  test("the facts: 3 Oct, moved to the 4th when it is a Sunday, an eve at dusk and night, no afterglow, the Netherlands, Zuid-Holland (a regional holiday, by province), snow caps, its name", () => {
    assert.deepEqual([...S.date.how], ["fixedMoved", 10, 3, 0, 1, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.parts.lead.phases, ["dusk", "night"]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Zuid-Holland"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Leidens Ontzet");
  });
  test("seasonal_preview picks the eve and the day", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story", () => {
  test("the eve: the boat and the table at dusk, the table then the camp in the evening, the table alone in its small hours (the night before the eve)", () => {
    const lead = (phase, rising) => { const p = I.plan(ctx({ part: "lead", phase, rising })); return [p.opener, p.scene]; };
    assert.deepEqual(lead("dusk", false), ["boats", "hutspot"]);
    assert.deepEqual(lead("night", false), ["hutspot", "camp"]);
    assert.deepEqual(lead("night", null), ["hutspot", "camp"], "unknown counts as the evening");
    assert.deepEqual(lead("night", true), [null, "hutspot"]);
  });
  test("the day: the camp then the weigh-house in the small hours, the weigh-house at dawn and in the morning, the fair from the afternoon", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["waag", "waag", "waag", "fair", "fair", "fair"]);
    assert.deepEqual(cells().map((c) => I.plan(c).opener), ["camp", null, null, null, null, null]);
    assert.deepEqual(Object.keys(I.SCENES).sort(), ["camp", "fair", "hutspot", "waag"], "every scene played is written, and every scene written is played");
  });
  test("the weather: the flood in rain and storm, the gust in wind and storm, the carousel still in wild weather, lamps from dusk and in fog, the slip on ice", () => {
    const at = (family, extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family], ...extra }));
    assert.deepEqual(["clear", "rain", "storm", "snow", "fog"].map((f) => at(f).flood), [false, true, true, false, false]);
    assert.deepEqual([at("partly").gust, at("partly", { condition: "windy" }).gust, at("cloudy", { condition: "windy-variant" }).gust, at("storm").gust, at("rain").gust], [false, true, true, true, false]);
    assert.deepEqual(["clear", "storm", "exceptional", "rain"].map((f) => at(f).still), [false, true, true, false]);
    assert.deepEqual([at("clear").lit, at("clear", { phase: "dusk" }).lit, at("fog").lit, at("clear", { phase: "night" }).lit], [false, true, true, true]);
    assert.deepEqual([at("clear", { band: "freezing" }).slip, at("snow", { band: "freezing" }).slip, at("clear").slip], [true, false, false]);
  });
  test("every part, weather, band and time of day has a plan for a written scene", () => {
    for (const part of ["lead", "day"]) for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ part, family: f, condition: cond, band })) {
      const P = I.plan(c);
      assert.ok(I.SCENES[P.scene], `${part} ${f} ${band} ${c.phase}`);
      assert.ok(P.opener === null || P.opener === "boats" || I.SCENES[P.opener], `${part} ${f} ${band} ${c.phase}: opener`);
      assert.ok(I.NEED[P.scene]);
    }
  });
});

describe("the pictures", () => {
  const same = (frames) => frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length));
  test("every sheet's frames are the same size", () => {
    for (const [k, f] of Object.entries({ ...I.FOLK, buur: I.BUUR, kind: I.KIND, boot: I.BOAT, water: I.WATER, tafel: I.TABLE, kamp: I.CAMP, waag: I.WAAG, carrousel: I.CAROUSEL })) assert.ok(same(f), k);
  });
  test("the townsfolk: the herring and the loaf only in their carrying frames, a bowl only in the bowl frames, the ticket only held up", () => {
    for (const [k, frames] of Object.entries(I.FOLK)) frames.forEach((f, i) => {
      const goods = [I.FF.goods, I.FF.goods + 1, I.FF.holdGoods].includes(i), bowl = [I.FF.bowl, I.FF.full, I.FF.eat, I.FF.carryBowl, I.FF.carryBowl + 1].includes(i);
      assert.equal(/H/.test(chars(f)) && /B/.test(chars(f)), goods, `${k} ${i}: herring and loaf`);
      assert.equal(/Q/.test(chars(f)), bowl, `${k} ${i}: bowl`);
      assert.equal(/n/.test(chars(f)), i === I.FF.ticket, `${k} ${i}: ticket`);
    });
  });
  test("the child holds the lid only when it is lifted; the pot's lid is off in those frames of the camp", () => {
    I.KIND.forEach((f, i) => assert.equal(/I/.test(chars(f)), [I.KF.lidUp, I.KF.lidOut].includes(i), `child ${i}`));
    assert.equal(I.CAMP.length, 6);
    I.CAMP.forEach((f, i) => assert.equal(/q/.test(chars(f)), i % 2 === 1, `camp ${i}: the open pot`));
  });
  test("the camp: a dead fire, no flame and no lamp; the water creeps round it level by level", () => {
    for (const f of I.CAMP) assert.doesNotMatch(chars(f), /[FYyrO]/, "nothing burning, nothing lit");
    const wet = (i) => (chars(I.CAMP[i]).match(/V/g) || []).length;
    assert.ok(wet(0) === 0 && wet(2) > 0 && wet(4) > wet(2));
  });
  test("the table: the pot full of orange hutspot, bowls set out; the lantern lit only in its lit frame", () => {
    assert.ok(I.TABLE.every((f) => /O{6}/.test(chars(f)) && /Q{4}/.test(chars(f))));
    assert.deepEqual(I.TABLE.map((f) => /F/.test(chars(f))), [false, true]);
  });
  test("the boat: two aboard with the pole until it is empty; the canal's levels rise", () => {
    assert.ok([0, 1].every((i) => /s/.test(chars(I.BOAT[i]))));
    assert.doesNotMatch(chars(I.BOAT[2]), /s/, "nobody left aboard");
    const level = (f) => f.findIndex((r) => /V/.test(r));
    assert.ok(level(I.WATER[0]) > level(I.WATER[2]) && level(I.WATER[2]) > level(I.WATER[4]));
  });
  test("the weigh-house: the helper's hand out of the hatch only when handing out; its windows lit only in the lit frames", () => {
    const hand = (f) => f[22][2] === "s";
    assert.deepEqual(I.WAAG.map(hand), [false, true, false, true]);
    assert.deepEqual(I.WAAG.map((f) => /F/.test(chars(f))), [false, false, true, true]);
  });
  test("the carousel: twelve steps of its turn, the child aboard only in the rider frames, lamps lit only in the lit ones", () => {
    assert.equal(I.CAROUSEL.length, 48);
    I.CAROUSEL.forEach((f, i) => {
      assert.equal(/7/.test(chars(f)), Math.floor(i / 12) % 2 === 1, `rider ${i}`);
      assert.equal(/F/.test(chars(f)), i >= 24, `lit ${i}`);
    });
    assert.notEqual(chars(I.CAROUSEL[0]), chars(I.CAROUSEL[1]), "it turns");
  });
  test("the things that fly are food, a ticket: hutspot, a herring, a loaf", () => {
    assert.deepEqual(Object.keys(I.PROPS).sort(), ["brood", "haring", "hutspot", "kaart"]);
  });
});
