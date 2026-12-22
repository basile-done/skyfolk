// Srpska nova godina: the window on the calendar (13 January the welcome,
// 14 January the day, nothing before or after), the scene each part and
// phase plays, what the sky asks of the crowd, the crowd's layout, and the
// art and content rules (steady lamps, embers only on the hearth, seven
// small round breads on the tray, a stage with no words).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "srpska-nova-godina-rs";
const S = T.season(ID);
const I = S.internals;
const { ART, SN_PAL, SCENES, TRAY, BUN, HEARTH, STAGE, HUGS, STAND, plan, skyOf, crowdLayout } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (part, phase, o = {}) => ({ part, phase, rising: false, family: "clear", condition: "sunny", band: "cold", ...o });

describe("srpska-nova-godina-rs on the calendar", () => {
  test("13 January the welcome, 14 January the day; nothing on the 12th or the 15th, 2027–2031", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 12), null, `${y}-01-12`);
      assert.deepEqual(beat(y, 1, 13), [ID, "lead", 0], `${y}-01-13`);
      assert.deepEqual(beat(y, 1, 14), [ID, "day", 0], `${y}-01-14`);
      assert.equal(beat(y, 1, 15), null, `${y}-01-15`);
    }
  });
  test("the facts", () => {
    assert.deepEqual([...S.date.how], ["fixed", 1, 14, 1, 14]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Srpska nova godina");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Српска нова година", "Mali Božić", "Vasiljevdan"]);
  });
  test("through the card", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2028-01-13"), [ID, "lead"]);
    assert.deepEqual(at("2028-01-14"), [ID, "day"]);
    assert.equal(at("2028-01-12"), null);
    assert.equal(at("2028-01-15"), null);
  });
});

describe("srpska-nova-godina-rs: the story", () => {
  const scenes = (part) => CELLS.map(([phase, rising]) => plan(ctx(part, phase, { rising })).scene);
  test("13 January: a quiet street, the stage going up by day, the crowd from dusk", () => {
    assert.deepEqual(scenes("lead"), ["street", "setup", "setup", "setup", "welcome", "welcome"]);
  });
  test("14 January: midnight, the breads, the table, the stage coming down", () => {
    assert.deepEqual(scenes("day"), ["midnight", "bake", "bake", "table", "takedown", "takedown"]);
  });
  test("every scene is played, the weather never changes it, and the crowd is there at the welcome and at midnight", () => {
    assert.deepEqual([...new Set([...scenes("lead"), ...scenes("day")])].sort(), [...SCENES].sort());
    for (const part of ["lead", "day"]) for (const [phase, rising] of CELLS) for (const family of FAMILIES) for (const band of BANDS) {
      const p = plan(ctx(part, phase, { rising, family, band }));
      assert.equal(p.scene, plan(ctx(part, phase, { rising })).scene);
      assert.equal(p.crowd, p.scene === "welcome" || p.scene === "midnight");
    }
  });
  test("what the sky asks: umbrellas in the wet, halos in snow and fog, stamping in a hard frost, breath in the cold", () => {
    for (const family of FAMILIES) for (const band of BANDS) {
      const s = skyOf({ family, band, condition: "sunny" });
      assert.equal(s.umbrellas, family === "rain" || family === "storm", family);
      assert.equal(s.snow, family === "snow", family);
      assert.equal(s.halo, family === "snow" || family === "fog", family);
      assert.equal(s.stamp, band === "freezing", band);
      assert.equal(s.breath, band === "freezing" || band === "cold", band);
    }
  });
  test("the crowd: two rows, many people, only the front row in front of the stage, all inside the box", () => {
    const list = crowdLayout(312, 92, 106, { right: 4 });
    assert.ok(list.length >= 25, `${list.length}`);
    assert.ok(list.some((q) => q.kid != null), "children too");
    assert.ok(list.filter((q) => q.back).every((q) => q.x >= 106), "no back row over the players");
    assert.ok(list.every((q) => q.x >= 0 && q.x + 20 <= 312 && q.y >= 0));
    assert.ok(new Set(list.map((q) => q.k).filter((k) => k != null)).size >= 6, "many coats");
  });
});

describe("srpska-nova-godina-rs: the art and the content rules", () => {
  test("every frame of a sprite the same size, every letter in the palette", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || (v.pal || SN_PAL)[ch], `${k}: ${ch}`);
    }
  });
  test("walkers have all their frames; an embrace holds two people", () => {
    for (const k of ["side0", "side6", "woman", "man", "homeKid"]) assert.equal(ART[k].frames.length, 8, k);
    assert.equal(STAND, 6);
    for (const h of HUGS) assert.equal(h[0].length, 16);
  });
  test("seven small round breads on the tray, with no mark on them", () => {
    assert.equal(BUN.length, 7);
    assert.deepEqual([...new Set(BUN.join(""))].filter((c) => c !== ".").sort(), ["C", "G", "H"]);
    const crust = BUN.join("").replace(/[^H]/g, "").length * 7;
    assert.equal(TRAY.join("").replace(/[^H]/g, "").length <= crust, true);
    assert.equal(TRAY[0].length, 40);
    assert.ok(TRAY.join("").includes("M"), "a metal tray");
  });
  test("embers only on the hearth; the oven shows no flame", () => {
    assert.ok(HEARTH.every((f) => f.join("").includes("E")));
    for (const [k, v] of Object.entries(ART)) if (k !== "hearth") assert.ok(!v.frames.some((f) => f.join("").includes("E")), k);
  });
  test("the stage is built up step by step, its lamps lit only in the last", () => {
    const count = (f) => f.join("").replace(/\./g, "").length;
    for (let k = 1; k <= 3; k++) assert.ok(count(STAGE[k]) > count(STAGE[k - 1]), `${k}`);
    assert.deepEqual(STAGE.map((f) => f.join("").includes("F")), [false, false, false, false, true]);
  });
});
