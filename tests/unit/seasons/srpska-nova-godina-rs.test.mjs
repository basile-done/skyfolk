// Srpska nova godina: the window on the calendar (13 January the welcome,
// 14 January the day, nothing before or after), the scene each part and
// phase plays, what the sky asks of the crowd, the crowd's layout, and the
// art and content rules (steady lamps, embers only on the hearth, three
// small round breads on the tray, a stage with no words).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "srpska-nova-godina-rs";
const S = T.season(ID);
const I = S.internals;
const { ART, SN_PAL, SCENES, TRAY, BUN, KIDS, HOME_KID, HEARTH, STAGE, HUGS, STAND, SQUARE, KNOT, PEOPLE, LOOK, plan, skyOf, crowdLayout } = I;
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
  test("the crowd: two rows, many people, only children in front of the stage, all inside the box", () => {
    const { w, h } = SQUARE, x0 = 106, list = crowdLayout(w, h, x0, { right: 4 });
    assert.ok(list.length >= 20, `${list.length}`);
    assert.ok(list.filter((q) => q.x < x0).length >= 4, "someone stands before the stage");
    for (const q of list.filter((v) => v.x < x0)) {
      assert.notEqual(q.kid, undefined, "a child, so the players are seen");
      assert.ok(q.y >= h / 2 && q.x + 20 <= x0, "low, and clear of the grown-ups");
    }
    assert.ok(list.every((q) => q.x >= 0 && q.x + (q.kid != null ? 20 : 24) <= w && q.y >= 12), "inside, with room for an umbrella");
    assert.ok(list.some((q) => q.back) && list.some((q) => q.kid == null && !q.back), "two rows");
    assert.ok(new Set(list.map((q) => q.k).filter((k) => k != null)).size >= 6, "many coats");
  });
  test("every picture of the square fits its low box, with the people and an umbrella over them", () => {
    const tall = (k) => (ART[k].frames[0].length + 2) * 2, wide = (k) => (ART[k].frames[0][0].length + 2) * 2;
    for (const k of ["stage", "post", "house"]) for (const b of k === "stage" ? [SQUARE] : KNOT) assert.ok(tall(k) <= b.h, `${k}: ${tall(k)} px in ${b.h}`);
    assert.ok(wide("stage") + wide("post") + 100 <= SQUARE.w, "room for a crowd beside the stage");
    for (const b of KNOT) {
      const people = crowdLayout(b.w - 12, b.h, 0, { right: b.house ? 8 : 0 });
      assert.ok(people.length >= 3 && people.every((q) => q.y >= 12), `${b.w} px: ${people.length}`);
      if (b.house) assert.ok(wide("post") + wide("house") <= b.w, "the post beside the house");
    }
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
  test("walkers have all their frames, and both legs move in a walk", () => {
    for (const k of ["side0", "side6", "woman", "man", "homeKid", "kid0", "kid1", "kid2"]) {
      const f = ART[k].frames;
      assert.equal(f.length, 8, k);
      assert.equal(new Set(f.slice(0, 4).map((x) => x.join("/"))).size, 4, `${k}: four different steps`);
      assert.ok(f.slice(0, 4).every((x) => x.join("/") !== f[STAND].join("/")), `${k}: no stand among them`);
    }
    assert.equal(STAND, 6);
    assert.ok([...KIDS, HOME_KID].every((f) => f[7].join() !== f[STAND].join()), "a child's stamp");
  });
  test("no cap, coat or scarf recalls a gift-bringer: no red cap, no pale scarf under a face", () => {
    for (const [k, m] of LOOK.entries()) {
      assert.ok(!"rxX".includes(m.H), `coat ${k}: a red cap`);
      assert.ok(!"wnPi".includes(m.S), `coat ${k}: a white scarf`);
    }
    for (const v of ["front", "back", "side"]) for (const f of PEOPLE[v]) assert.ok(f.every((rows) => !/[rxX]/.test(rows[1])), `${v}: red right under the pompom`);
  });
  test("an embrace holds two people: two caps, two pairs of boots", () => {
    for (const h of HUGS) {
      assert.equal(h[0].length, 16);
      const caps = [...h[2]].filter((c) => c !== ".");
      assert.notEqual(caps[0], caps.at(-1), "two caps");
      assert.ok(h.at(-1).split(".").filter((x) => x.includes("k")).length >= 2, "boots");
    }
  });
  test("the crowd's snow: a layer for every grown-up, child and embracing pair", () => {
    for (const k of ["front0", "back3", "side7", "kid0", "kid1", "kid2", "hugs"]) {
      const snow = ART[`${k}Snow`];
      assert.equal(snow.frames.length, ART[k].frames.length, k);
      assert.ok(snow.frames.every((f) => /n/.test(f.join(""))), k);
    }
  });
  test("three small round breads on the tray, with no mark on them, smaller than a head", () => {
    const head = (rows) => Math.max(...rows.slice(2, 6).map((x) => x.replace(/\./g, "").length)); // the cap and the face
    for (const f of [PEOPLE.front[0][STAND], ART.woman.frames[STAND], HOME_KID[STAND]]) assert.ok(BUN[0].length < head(f) && BUN.length < 6, `a head ${head(f)} wide`);
    assert.deepEqual([...new Set(BUN.join(""))].filter((c) => c !== ".").sort(), ["C", "G", "H"]);
    const at = [];
    for (let y = 0; y + BUN.length <= TRAY.length; y++) for (let x = 0; x + 5 <= TRAY[0].length; x++) if (BUN.every((r, j) => TRAY[y + j].slice(x, x + 5) === r)) at.push(x);
    assert.equal(at.length, 3);
    assert.ok(at.every((x, i) => !i || x - at[i - 1] >= 6), "side by side, each on its own");
    assert.equal(TRAY.join("").replace(/[^CGH]/g, "").length, 3 * BUN.join("").replace(/\./g, "").length, "nothing else baked on it");
    assert.ok(TRAY[0].length <= 20 && TRAY.join("").includes("M"), "a metal tray a person can carry");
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
