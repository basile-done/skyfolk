// Udătoriul: Orthodox Easter Monday only; which sequence plays when; the stage
// on a card; the sprite rules (no mark of office, arms never spread, legs in water).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "udatoriul-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 16, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const turns = (o, n = 7) => Array.from({ length: n }, (_, i) => I.planOf(ctx(o), {}, i).scene);

describe("Udătoriul on the calendar", () => {
  test("Easter Monday, 2027 to 2031", () => {
    for (const [y, m, d] of [[2027, 5, 3], [2028, 4, 17], [2029, 4, 9], [2030, 4, 29], [2031, 4, 14]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures, S.aka], ["Udătoriul", "0.3.7", ["Maramureș"], ["romania"], undefined]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scenario's table", () => {
    const first = CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising }), {}, 0).scene);
    assert.deepEqual(first, ["yard", "hide", "deck-cart", "coin", "feast", "feast"]);
    assert.deepEqual(turns({}), ["coin", "run", "stream", "ride", "stream", "ride", "stream"]);
    assert.deepEqual(turns({ phase: "night" }, 3), ["feast", "yard", "yard"]);
    assert.deepEqual(I.sceneOf(ctx()), ["coin", "run", "stream", "ride"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "night", rising: true })), ["yard"]);
  });
  test("the walk of a narrow dashboard by the time of day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).walk), ["hen", "alone", "children", "ride", "ride", "hen"]);
  });
  test("dry until he is splashed or the evening comes", () => {
    assert.equal(I.planOf(ctx()).wetMan, false);
    assert.equal(I.planOf(ctx(), { wet: true }).wetMan, true);
    assert.equal(I.planOf(ctx({ phase: "dusk" })).wetMan, true);
    assert.equal(I.planOf(ctx({ phase: "night" })).wetMan, true);
  });
  test("the weather: rain, storm, snow, frost, heat, wind", () => {
    assert.equal(I.planOf(ctx({ family: "rain", condition: "rainy" })).rain, true);
    const st = I.planOf(ctx({ family: "storm", condition: "lightning-rainy" }));
    assert.deepEqual([st.storm, st.rain], [true, true]);
    assert.deepEqual([I.planOf(ctx({ family: "snow", condition: "snowy", temperature: 1 })).snow, I.planOf(ctx({ family: "snow", condition: "snowy" })).cold], [true, true]);
    assert.equal(I.planOf(ctx({ band: "freezing", temperature: -2 })).frost, true);
    assert.equal(I.planOf(ctx({ temperature: 25, band: "warm" })).hot, true);
    assert.equal(I.planOf(ctx({ temperature: 24 })).hot, false);
    assert.equal(I.planOf(ctx({ condition: "windy", family: "clear" })).view, "wind");
  });
  test("the stage on a card", () => {
    assert.equal(I.stageOn(170), null);
    assert.equal(I.stageOn(230).wide, false);
    assert.equal(I.stageOn(374).wide, true);
    assert.equal(I.stageOn(343).lads.length, 3);
  });
  test("at the stream nobody crowds anybody, and the cart is on the card", () => {
    for (let w = 190; w <= 900; w += 2) {
      const s = I.stageOn(w), people = [...s.kids, ...s.lads, s.mu];
      for (let i = 1; i < people.length; i++) assert.ok(people[i] - people[i - 1] >= 36, `${w}: ${people}`);
      assert.ok(s.mu <= s.cu - 56 && s.cu + 40 <= w, `${w}: cart ${s.cu}, man ${s.mu}`);
      assert.equal(s.lads.length, w >= 340 ? 3 : 2);
      assert.ok(s.water.x <= s.lads[0] && s.water.x + s.water.w >= s.mu, `${w}: water`);
    }
  });
});

describe("the sprites", () => {
  const colours = (rows) => new Set(rows.join(""));
  test("nobody wears a mark: lads in white shirt, brown waistcoat, dark trousers, straw hat", () => {
    const used = colours(I.figure("lad", I.POSES.stand, {}));
    for (const c of used) assert.ok(".osWUThkmyYa".includes(c) || c === "k", `lad colour ${c}`);
  });
  test("snow never lies on a hat or a head", () => {
    for (const who of Object.keys(I.WHO)) {
      const dry = I.figure(who, I.POSES.stand, {}), snow = I.figure(who, I.POSES.stand, { snow: 1 });
      const top = (I.WHO[who].child ? 20 : 15) - 2;
      assert.deepEqual(snow.slice(0, top), dry.slice(0, top), who);
    }
  });
  test("the coin is a flat silver disc that turns; the door opens", () => {
    assert.equal(I.ART.coin.frames.length, 4);
    for (const c of I.ART.coin.frames.flat().join("")) assert.ok(".NS".includes(c), c);
    assert.equal(I.ART.door.frames.length, 3);
  });
  test("no pose holds both arms out level", () => {
    for (const [name, p] of Object.entries(I.POSES)) {
      if (!p.L || !p.R) continue;
      const level = p.L[1] <= 1 && p.R[1] <= 1 && p.L[1] >= -1 && p.R[1] >= -1 && p.L[0] <= 5 && p.R[0] >= 21 && !p.eL && !p.eR;
      assert.ok(!level, name);
    }
  });
  test("in the water the feet are hidden; every face has two eyes", () => {
    for (const who of Object.keys(I.WHO)) {
      const wade = I.figure(who, I.POSES.wStand, {});
      assert.ok(wade.slice(-3).every((r) => !/k/.test(r.slice(6, 21))), `${who} wades`);
      assert.ok(I.figure(who, I.POSES.stand, {}).some((r) => /sksks|ksk/.test(r)), `${who} eyes`);
    }
  });
  test("the cart: bare, decked, tired, with a blanket", () => {
    const bare = I.cartArt({ deck: 0, rib: 0 }, 0).join(""), decked = I.cartArt({ deck: 2, rib: 1 }, 0).join("");
    assert.ok(!/[GF]/.test(bare) && /G/.test(decked) && /R/.test(decked));
    assert.ok(/z/.test(I.cartArt({ deck: 2, blanket: 1 }, 0).join("")));
    assert.notDeepEqual(I.cartArt({ deck: 2 }, 0), I.cartArt({ deck: 2 }, 1), "the wheel turns");
  });
});
