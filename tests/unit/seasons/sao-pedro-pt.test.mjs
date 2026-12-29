// São Pedro: 28 and 29 June; which scene plays in which time of day, what the
// date remembers, the weather's choices, the stage on the cards, the sprite
// rules (no umbrella, seven lamps on an arch, five sardines).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "sao-pedro-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 17, phase: "night", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (day, extra, n) => CELLS.map(([phase, rising]) => I.story(ctx({ dayIndex: day, phase, rising, ...extra }), n).scene);
const card = (width, room, el = {}) => ({ width, room, el });

describe("São Pedro on the calendar", () => {
  test("2027 to 2031: 28 and 29 June alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 6, 27), null);
      assert.deepEqual(beat(y, 6, 28), [ID, "day", 0]);
      assert.deepEqual(beat(y, 6, 29), [ID, "day", 1]);
      assert.equal(beat(y, 6, 30), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version, S.region, S.cultures], ["São Pedro", "0.3.4", 3, ["Porto"], ["portugal"]]);
    assert.deepEqual(S.aka, ["Noitada de São Pedro", "Festas de São Pedro"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the table of the two days, the sequences in turn", () => {
    assert.deepEqual(scenes(0, {}, 0), ["quiet", "quiet", "lights", "table", "sardines", "rusga"]);
    assert.deepEqual(scenes(1, {}, 0), ["rusga", "last", "sweep", "sweep", "sardines", "encore"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.story(ctx(), n).scene), ["rusga", "fire", "sardines", "rusga"]);
    assert.deepEqual([0, 1, 2].map((n) => I.story(ctx({ dayIndex: 1, rising: true }), n).scene), ["rusga", "fire", "rusga"]);
  });
  test("what the date remembers: the lights and the table", () => {
    const of = (day, k) => CELLS.map(([phase, rising]) => I.story(ctx({ dayIndex: day, phase, rising }))[k]);
    assert.deepEqual(of(0, "lamps"), ["coils", "coils", "unlit", "unlit", "lit", "lit"]);
    assert.deepEqual(of(1, "lamps"), ["lit", "lit", "unlit", "unlit", "lit", "lit"]);
    assert.deepEqual(of(0, "table"), [false, false, false, false, true, true]);
    assert.deepEqual(of(1, "table"), [true, true, false, false, true, true]);
  });
  test("weather", () => {
    const p = (o, n) => I.story(ctx(o), n);
    const rain = p({ family: "rain", condition: "rainy" });
    assert.deepEqual([rain.woman, rain.man, rain.cape, rain.awning, rain.turns], ["Cape", "Cape", "Cape", true, true]);
    const storm = p({ family: "storm", condition: "lightning-rainy" }, 1);
    assert.deepEqual([storm.scene, storm.turns, storm.awning, storm.man], ["sardines", false, true, "Cape"]);
    assert.ok(storm.quick > 1);
    const wind = p({ condition: "windy" });
    assert.deepEqual([wind.man, wind.woman, wind.supporter], ["Both", "Wind", "Wind"]);
    assert.equal(p({ band: "freezing", temperature: -2 }).woman, "Coat");
    assert.equal(p({ family: "snow", condition: "snowy" }).awning, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.deepEqual([p({ band: "hot" }).hot, p({ band: "hot" }).supporter], [true, "Bare"]);
  });
  test("the stage: the file, the house and the fire each on a card of their own", () => {
    const a = card(374, 248), b = card(374, 440), c = card(210, 300), at = I.stageOn([a, b, c]);
    assert.deepEqual([at.file, at.house, at.fire], [a, b, c]);
    const two = I.stageOn([a, c]);
    assert.deepEqual([two.file, two.house, two.fire], [a, c, null]);
    const one = I.stageOn([a]);
    assert.deepEqual([one.file, one.house, one.fire], [a, a, null]);
    assert.deepEqual(I.stageOn([card(175, 300)]), { file: null, house: null, fire: null });
  });
  test("the file: two pairs under 260 px and in the encore, an arch apart where there is room", () => {
    assert.deepEqual([I.pairsOn(200, "rusga"), I.pairsOn(259, "rusga"), I.pairsOn(260, "rusga"), I.pairsOn(600, "encore")], [2, 2, 3, 2]);
    for (const [w, n] of [[200, 2], [260, 3], [374, 3], [800, 3]]) {
      const at = I.fileOn(w, n);
      assert.equal(at.stops.length, n);
      assert.ok(at.stops[n - 1] >= 36 && at.stops[0] <= w - 24, `${w}: ${at.stops}`);
      assert.ok(at.pitch >= 64 && at.pitch <= 112);
    }
    assert.equal(I.fileOn(600, 3).pitch, 112);
    const h = I.houseOn(200);
    assert.ok(h.door < h.old && h.old < h.grill && h.grill < h.table && h.table < h.wife && h.wife < h.guest && h.guest <= 192);
  });
  test("the fire: everybody lands and stands well clear of the embers, a run before the jump, the child apart", () => {
    for (const w of [200, 230, 374, 600]) {
      const at = I.fireSpots(w);
      for (const x of [...at.left, ...at.right]) assert.ok(Math.abs(x - at.fx) >= 44 && x >= 12 && x <= w - 40, `${w}: ${x}`);
      assert.ok(at.takeoff - at.start >= (w >= 230 ? 40 : 30), `${w}: a run of ${at.takeoff - at.start}`);
      assert.ok(at.child - at.right[1] >= 24, `${w}: the child`);
      if (w >= 230) for (const x of [...at.left, ...at.right]) assert.ok(Math.abs(x - at.fx) >= 60, `${w}: two people's width, ${x}`);
    }
  });
  test("sprites: no umbrella, every frame of a sheet the same size", () => {
    for (const [name, frames] of Object.entries(I.PEOPLE_ART)) {
      assert.ok(!/umbrella/i.test(name));
      for (const f of frames) assert.deepEqual([f.length, f[0].length], [frames[0].length, frames[0][0].length], name);
    }
  });
});
