// São Pedro (the night of the quarters in Póvoa de Varzim): its two days on
// the calendar, the scene of every day and phase, what stands per scene and
// what the date has seen, the file's size, the weather, and the sprite rules
// (low embers that glow, grey ash, the fire's run-up from outside its glow,
// the pair of colours of the show's own).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "sao-pedro-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (dayIndex, extra = {}) => ({ part: "day", dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "night", rising: false, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (i, extra = {}) => CELLS.map(([phase, rising]) => ctx(i, { phase, rising, ...extra }));

describe("São Pedro on the calendar", () => {
  test("2027 to 2031: the 28th and the 29th of June, nothing before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 6, 27), null, `${y}`);
      assert.deepEqual(beat(y, 6, 28), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 6, 29), [ID, "day", 1], `${y}`);
      assert.equal(beat(y, 6, 30), null, `${y}`);
    }
  });
  test("the facts: no lead-up or afterglow, Portugal, Porto, its names", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["fixed", 6, 28, 6, 29]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Porto"]);
    assert.equal(S.name, "São Pedro");
  });
  test("seasonal_preview picks each of the two days", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:day`), [ID, 0]);
    assert.deepEqual(pick(`${ID}:day:1`), [ID, 1]);
  });
});

describe("the story", () => {
  test("the twelve cells", () => {
    assert.deepEqual(cells(0).map(I.sceneOf), ["fios", "fios", "enfeitar", "mesa", "acender", "noitada"]);
    assert.deepEqual(cells(1).map(I.sceneOf), ["noitada", "amanhecer", "varrer", "tarde", "roda", "roda"]);
  });
  test("no child in the small hours, dawn, dusk or the evening", () => {
    for (const i of [0, 1]) assert.deepEqual(cells(i).map((c) => I.plan(c).child).filter(Boolean).length, i ? 1 : 2);
    for (const i of [0, 1]) for (const n of [0, 1, 4, 5]) assert.equal(I.plan(cells(i)[n]).child, false, `${i} ${n}`);
  });
  test("what the date has seen stays: swags hung, table set, grill taken in, embers gone, broom", () => {
    const morning = cells(0)[2];
    assert.equal(I.plan(morning).swags, 1);
    assert.ok(I.plan(morning, { hung: 2 }).swags >= 2, "two swags hung stay up when the round is cut short");
    assert.equal(I.plan(morning, { hung: 3 }).swags, 3);
    assert.equal(I.plan(cells(0)[3]).table, "door");
    assert.equal(I.plan(cells(0)[3], { set: true }).table, "set");
    const dawn = cells(1)[1];
    assert.deepEqual([I.plan(dawn).grill, I.plan(dawn).fire], [0, "dying"]);
    assert.deepEqual([I.plan(dawn, { grillIn: true, ash: true }).grill, I.plan(dawn, { ash: true }).fire], [null, "ash"]);
    assert.equal(I.plan(cells(1)[2]).fire, "ash");
    assert.equal(I.plan(cells(1)[2], { swept: true }).fire, null);
  });
  test("the file: three couples and three in scarves on the night, two on a narrow screen; a smaller round on the 29th", () => {
    const night = cells(0)[5], round = cells(1)[5];
    assert.deepEqual([I.plan(night).pairs, I.plan(night).fans], [3, 3]);
    assert.deepEqual([I.plan(night, {}, true).pairs, I.plan(night, {}, true).fans], [2, 2]);
    assert.deepEqual([I.plan(round).pairs, I.plan(round).fans], [2, 1]);
    assert.deepEqual([I.plan(round, {}, true).pairs], [1]);
  });
  test("no weather cancels the night: the file, the table and the fire in every family", () => {
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) {
      const p = I.plan(cells(0, { family })[5]);
      assert.deepEqual([p.scene, p.pairs > 0, p.table, p.grill, p.fire, p.jump], ["noitada", true, "set", 1, "embers", true], family);
    }
  });
});

describe("the sprites", () => {
  test("the embers are low and glow; the ash does not", () => {
    assert.ok(I.embers(0).some((r) => /[EF]/.test(r)));
    assert.ok(!I.embers(2).some((r) => /[EF]/.test(r)));
    assert.ok(I.embers(0).slice(0, 4).every((r) => !/[EF]/.test(r)));
  });
  test("the jumper comes in from 80 px out at least, takes off past the embers, on a card with room for it", () => {
    assert.ok(I.CLEAR >= 80 && I.FROM >= I.CLEAR, "comes in from outside the glow");
    assert.ok(I.RUN_UP - 14 > 18, "the body's near edge stays past the embers at the take-off");
    assert.ok(I.FIRE_CARD / 2 - 16 >= I.CLEAR, "a card the fire stands on has the run-up's room on one side");
  });
  test("the morning sweep fits one sequence", () => {
    assert.ok(I.SWEEP / 40 + (I.SWEEP / 56) * 0.75 < 18);
  });
  test("every dancer body has every frame it is posed with", () => {
    for (const [k, b] of Object.entries(I.BODIES)) assert.equal(b.frames.length, k === "vizinha" ? 12 : 10, k);
  });
  test("the raised arm stands clear of the face", () => {
    const { frames, hand } = I.BODIES.rapaz, rows = frames[I.F.stand], [hx] = hand[I.F.stand];
    for (const y of [2, 3, 4, 5, 6]) assert.deepEqual([rows[y][hx], rows[y][hx - 1]], ["s", "."], `row ${y}`);
  });
  test("the lit arch has a grip from the hoop down to the raised hand", () => {
    const rows = I.ART.arco.frames[0], [hx] = I.BODIES.rapaz.hand[I.F.stand], col = hx + 2;
    assert.equal(rows.at(-1)[col], "s", "the fist on the last row, at the hand");
    const top = rows.findIndex((r) => r[col] !== ".");
    assert.ok(rows.slice(top).every((r) => r[col] !== "."), "unbroken from the hoop to the hand");
  });
});
