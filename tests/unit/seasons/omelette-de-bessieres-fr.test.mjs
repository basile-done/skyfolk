// L'omelette géante de Bessières: Easter Monday alone; which scene plays in
// which part of the day; the weather's choices; the stage on a card; the heap,
// the pan and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "omelette-de-bessieres-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 14, phase: "afternoon", rising: false, ...extra });

describe("Bessières on the calendar", () => {
  test("Easter Monday, 2027 to 2031, and no other day", () => {
    for (const [y, m, d] of [[2027, 3, 29], [2028, 4, 17], [2029, 4, 2], [2030, 4, 22], [2031, 4, 14]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      const n = T.DAY.num(y, m, d);
      assert.equal(T.resolveDate(n - 1, [S]), null);
      assert.equal(T.resolveDate(n + 1, [S]), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.since, S.version, S.region], ["0.3.4", 3, ["Occitanie"]]);
    assert.deepEqual(S.cultures, ["france"]);
  });
});

describe("the story", () => {
  test("one scene for each part of the day; cracking and stirring take turns", () => {
    const at = (phase, rising) => I.plan(ctx({ phase, rising })).scene;
    assert.deepEqual([at("night", true), at("dawn", true)], ["pan", "fire"]);
    assert.deepEqual(I.plan(ctx({ phase: "morning", rising: true })), { opener: "crack", scene: "stir" });
    assert.deepEqual([at("afternoon", false), at("dusk", false), at("night", false)], ["share", "sweep", "embers"]);
  });
  test("the pan by scene, the heap by the part of the day", () => {
    assert.deepEqual(Object.fromEntries(Object.entries(I.PAN_AT).map(([k, v]) => [k, v.fill])), { pan: "clean", fire: "clean", crack: "warm", stir: "warm", share: "gold", sweep: "empty", embers: "empty" });
    assert.deepEqual([I.PAN_AT.pan.fire, I.PAN_AT.fire.fire, I.PAN_AT.embers.fire], [0, 0, 4]);
    assert.equal(I.heapRows("crack", 0), 3);
    assert.equal(I.heapRows("crack", 99), 7);
    assert.equal(I.heapRows("share", 0), 9);
    assert.equal(I.heapRows("embers", 99), 0);
  });
  test("weather: capes and limp hats, never an umbrella place; hats held in wind; rolled sleeves in the heat", () => {
    const w = (o) => I.weatherOf(ctx(o));
    const rain = w({ family: "rain", condition: "rainy" });
    assert.deepEqual([rain.look.cape, rain.look.limp, rain.steam > w({}).steam], [true, true, true]);
    const storm = w({ family: "storm", condition: "lightning-rainy" });
    assert.ok(storm.storm && storm.quick > 1 && storm.look.cape);
    assert.equal(w({ condition: "windy" }).look.hold, true);
    assert.equal(w({ family: "snow", condition: "snowy" }).look.snow, true);
    assert.equal(w({ band: "freezing", temperature: -3 }).look.scarf, true);
    assert.equal(w({ band: "hot", temperature: 28 }).look.rolled, true);
    assert.equal(w({ family: "fog", condition: "fog" }).fog, true);
  });
  test("the stage: two cooks from 300 px, one under it; the table beside the pan from 460 px", () => {
    assert.equal(I.stageOn(150), null);
    const narrow = I.stageOn(230), phone = I.stageOn(370), wide = I.stageOn(500);
    assert.deepEqual([narrow.cooks, phone.cooks, wide.cooks], [1, 2, 2]);
    assert.ok(narrow.panW * 2 >= 66 && narrow.panL > 0 && narrow.panR < 230);
    assert.equal(phone.panW * 2, 116);
    assert.equal(phone.tableL, null);
    assert.ok(wide.tableL > wide.panR);
  });
  test("the pan sits low: nothing of it above the knees", () => {
    const rows = S.art.pan.frames[0], top = rows.findIndex((r) => /[^.]/.test(r));
    assert.ok(rows.length - 1 - top <= 9, `rim at row ${rows.length - 1 - top}`);
  });
  test("a plate from hand to hand: the cook's, the volunteer's and the guest's poses for it", () => {
    for (const p of ["cut1", "cut2", "cut3", "give", "takeEmpty", "offer"]) for (const r of ["stout", "chef"]) assert.ok(I.PEOPLE[r].includes(p), `${r}: ${p}`);
    for (const p of ["reach", "plate", "mid"]) assert.ok(I.PEOPLE.dame.includes(p), p);
    for (const p of ["plateW0", "bite", "less", "emptyW0", "warm"]) assert.ok(I.PEOPLE.guest.includes(p), p);
  });
  test("sprites: every role has its poses, the guests no yellow", () => {
    for (const [role, list] of Object.entries(I.PEOPLE)) for (const p of list) assert.ok(I.POSES[p], `${role}: ${p}`);
    for (const r of ["girl", "boy", "mother", "grandpa"]) assert.ok(!S.art[r].frames[4].join("").includes("Y"), r);
    assert.ok(S.art.stout.frames[4].join("").includes("Y"), "the cook's neckerchief");
  });
});
