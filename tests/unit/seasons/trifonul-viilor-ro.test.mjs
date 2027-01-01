// Trifonul viilor: 1 February only; which scene plays at which time of day and
// in which weather; where things stand on a card; the sprite rules (the stake
// without a bar, the wreath on a cap, nobody with the flask at the mouth).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "trifonul-viilor-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 3, phase: "morning", rising: true, ...extra });

describe("Trifonul viilor on the calendar", () => {
  test("2027 to 2031: 1 February alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 31), null);
      assert.deepEqual(beat(y, 2, 1), [ID, "day"]);
      assert.equal(beat(y, 2, 2), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures], ["Trifonul viilor", "0.3.7", ["Oltenia", "Muntenia", "Dobrogea"], ["romania"]]);
    assert.deepEqual(S.aka, ["Arezanul viilor", "Gurbanul viilor", "Triful", "Sfântul Trifon"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the table of section 6", () => {
    const cells = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]].map(([phase, rising]) => I.sceneOf(ctx({ phase, rising })).join(" "));
    assert.deepEqual(cells, ["rows", "walk-out", "cut-and-pour", "cut-and-pour wreaths", "plant", "rows"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(ctx({ phase: "afternoon", rising: false }), {}, n).scene), ["cut-and-pour", "wreaths", "cut-and-pour", "wreaths"]);
    assert.equal(I.planOf(ctx({ phase: "afternoon", rising: false }), {}, 0).neighbour, true);
    assert.equal(I.planOf(ctx(), {}, 0).neighbour, false);
  });
  test("what the date remembers", () => {
    assert.equal(I.planOf(ctx({ phase: "night", rising: true }), { cut: true }).traces, false);
    assert.equal(I.planOf(ctx(), {}).traces, false);
    assert.equal(I.planOf(ctx(), { cut: true }).traces, true);
    assert.equal(I.planOf(ctx({ phase: "dusk", rising: false }), {}).traces, true);
    assert.equal(I.planOf(ctx({ phase: "night", rising: false }), {}).planted, true);
    assert.equal(I.planOf(ctx({ phase: "dusk", rising: false }), {}).planted, false);
  });
  test("the walk along the bottom of the screen by the part of the day", () => {
    const walk = (phase, rising) => I.planOf(ctx({ phase, rising })).walk;
    assert.deepEqual([walk("night", true), walk("dawn", true), walk("morning", true), walk("afternoon", false), walk("dusk", false), walk("night", false)], ["hare", "flask", "twist", "twist", "twist", "hare"]);
  });
  test("weather and warmth", () => {
    assert.equal(I.coatOf(I.planOf(ctx({ temperature: 25 }))), "shirt");
    assert.equal(I.coatOf(I.planOf(ctx({ temperature: 24 }))), "coat");
    assert.equal(I.coatOf(I.planOf(ctx({ family: "rain" }))), "collar");
    assert.equal(I.coatOf(I.planOf(ctx({ family: "storm" }))), "gale");
    assert.equal(I.coatOf(I.planOf(ctx({ family: "snow" }))), "snow");
    assert.equal(I.planOf(ctx({ temperature: 10 })).mild, true);
    assert.equal(I.planOf(ctx({ temperature: 3 })).mild, false);
    assert.equal(I.planOf(ctx({ band: "freezing", temperature: -9 })).frost, true);
    assert.equal(I.planOf(ctx({ family: "exceptional" })).storm, true);
  });
  test("the stage: one vine and no boy on a narrow card, three or four on a wide one", () => {
    assert.equal(I.stageOn(160), null);
    for (const w of [170, 230, 259]) { const s = I.stageOn(w); assert.deepEqual([s.form, s.boy, s.vines.length], ["narrow", null, 1]); }
    for (const w of [260, 360, 520]) { const s = I.stageOn(w); assert.equal(s.form, "wide"); assert.ok(s.vines.length >= 2 && s.vines.length <= 5, `${w}: ${s.vines}`); }
    assert.equal(I.stageOn(360).man, I.stageOn(360).work - 36);
  });
});

describe("the sprites", () => {
  test("the stake is a plain pole: above the tie no row reaches out to both sides of it", () => {
    const g = I.ART.vine.frames[8]; // all four canes cut
    for (let y = 4; y < g.length - 1; y++) assert.ok(!(g[y][19] === "S" && g[y][18] === "S" && g[y][22] === "S"), `row ${y}`);
  });
  test("four cuts leave four pale ends", () => {
    const pale = (f) => I.ART.vine.frames[f].join("").split("x").length - 1;
    assert.equal(pale(0), 0);
    assert.ok(pale(8) >= 12);
  });
  test("the flask is never in a pose at a mouth", () => {
    for (const p of I.POSE) if (p.flask) assert.ok(p.flask[1] >= 18, `a flask at row ${p.flask[1]}`);
  });
  test("no snow on a wreath or a cap", () => {
    for (const who of ["grower", "neighbour"]) for (const f of I.ART[`${who}-snow`].frames) {
      const top = f.findIndex((row) => /[^.k]/.test(row));
      assert.ok(!f.slice(top, top + 5).join("").match(/[pq]/), who);
    }
  });
  test("in a storm the row is mirrored: he stands right of the vine, back to the wind", () => {
    const a = I.stageOn(360), b = I.stageOn(360, true);
    assert.ok(a.man < a.work && b.man > b.work && b.boy > b.man);
    assert.equal(b.work, 360 - a.work);
  });
  test("the wreath lies on the cap of every pose that wears it, never on bare skin", () => {
    I.ART.wreath.frames.forEach((f, i) => { if (!I.POSE[i].ring) assert.ok(f.join("").includes("j"), `pose ${i}`); });
  });
});
