// Natal in Portugal: the window on the calendar (lead-up 22–23 Dec, the days
// 24–25 Dec, afterglow 26 Dec), the scene each part and phase plays, what
// the stand, the table and the stove show as each scene starts, the
// weather's touches, and the sprite and content rules (only the show's own
// cast and props; nothing written; the tree's lights and balls, no topper).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "natal-pt";
const S = T.season(ID);
const I = S.internals;
const { ART, NT_TREE, PEOPLE, POSES, MESA, FOGAO, ESCADA, STAND, GIVE, LAID, BOLO_ON, SWEETS_ON, COD_ON, CRUET_ON, CLEARED, ROAST_ON, PAN_EMPTY, FRYING, LEFTOVERS, FRIED, BARE, WHEAT, ORANGES_ON, plan, weatherOf } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const c = (part, phase, o = {}) => plan({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });
const D22 = { daysToDay: 2 }, D23 = { daysToDay: 1, dayIndex: 1 }, D24 = { dayIndex: 0 }, D25 = { dayIndex: 1 }, D26 = { daysFromDay: 1 };
const SMALL = { phase: "night", rising: true };

describe("natal-pt on the calendar", () => {
  test("lead-up 22–23 Dec, the days 24–25 Dec, afterglow 26 Dec, nothing on 21 or 27 Dec, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.equal(beat(y, 12, 21), null, `${y} 21`);
      assert.deepEqual(beat(y, 12, 22), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 12, 23), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 12, 24), [ID, "day", 0]);
      assert.deepEqual(beat(y, 12, 25), [ID, "day", 1]);
      assert.deepEqual(beat(y, 12, 26), [ID, "after", 0]);
      assert.equal(beat(y, 12, 27), null, `${y} 27`);
    }
  });
  test("the counters", () => {
    const at = (d) => T.resolveDate(T.DAY.num(2027, 12, d), [S]);
    assert.deepEqual([at(22).partDays, at(22).daysToDay, at(23).daysToDay], [2, 2, 1]);
    assert.deepEqual([at(24).partDays, at(25).dayIndex, at(26).daysFromDay], [2, 1, 1]);
  });
  test("a Portuguese show, nationwide, with snow caps, named Natal; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Natal");
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-12-22"), [ID, "lead"]);
    assert.deepEqual(at("2027-12-24"), [ID, "day"]);
    assert.deepEqual(at("2027-12-26"), [ID, "after"]);
    assert.equal(at("2027-12-27"), null);
    assert.equal(at("2027-12-25", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("natal-pt: the scene per part and phase", () => {
  test("22 Dec: the wheat in every phase but the small hours, the stand bare as it starts", () => {
    for (const phase of PHASES) for (const rising of [null, false, true]) {
      const p = c("lead", phase, { ...D22, rising });
      assert.equal(p.scene, phase === "night" && rising === true ? "sossego" : "trigo");
      assert.deepEqual([p.stand, p.table, p.stove, p.gifts, p.wraps], [BARE, null, null, 0, false]);
    }
  });
  test("23 Dec: the sweets at the stove in every phase but the small hours; the wheat and the oranges in place", () => {
    for (const phase of PHASES) {
      const p = c("lead", phase, D23);
      assert.deepEqual([p.scene, p.stand, p.stove, p.table], ["fritos", ORANGES_ON, PAN_EMPTY, null]);
    }
    assert.deepEqual([c("lead", "night", { ...D23, rising: true }).scene, c("lead", "night", { ...D23, rising: true }).stove], ["sossego", null]);
  });
  test("24 Dec: the small hours quiet; by day the table (laid); from dusk the consoada (bolo-rei and sweets already on it)", () => {
    assert.deepEqual(c("day", "night", { ...D24, rising: true }), { scene: "sossego", stand: ORANGES_ON, gifts: 0, table: null, stove: null, wraps: false });
    for (const phase of ["dawn", "morning", "afternoon"]) assert.deepEqual([c("day", phase, D24).scene, c("day", phase, D24).table], ["mesa", LAID]);
    for (const o of [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }]) assert.deepEqual([c("day", o.phase, { ...D24, ...o }).scene, c("day", o.phase, { ...D24, ...o }).table], ["consoada", SWEETS_ON]);
    for (const phase of PHASES) assert.equal(c("day", phase, D24).gifts, 0, "no presents before the 25th");
  });
  test("25 Dec: no presents in the small hours; from dawn they are under the tree and the child takes one; roupa-velha in the morning; the roast after", () => {
    assert.deepEqual(c("day", "night", { ...D25, rising: true }), { scene: "sossego", stand: ORANGES_ON, gifts: 0, table: CRUET_ON, stove: null, wraps: false });
    assert.deepEqual(c("day", "dawn", D25), { scene: "presentes", stand: ORANGES_ON, gifts: 3, table: CLEARED, stove: null, wraps: false });
    assert.deepEqual(c("day", "morning", D25), { scene: "roupa-velha", stand: ORANGES_ON, gifts: 2, table: CLEARED, stove: LEFTOVERS, wraps: false });
    for (const o of [{ phase: "afternoon" }, { phase: "dusk" }, { phase: "night", rising: false }]) assert.deepEqual(c("day", o.phase, { ...D25, ...o }), { scene: "assado", stand: ORANGES_ON, gifts: 2, table: CLEARED, stove: null, wraps: false });
  });
  test("26 Dec: the day after in every phase, the wrappings out, the wheat still up", () => {
    for (const phase of PHASES) for (const rising of [null, true, false]) assert.deepEqual(c("after", phase, { ...D26, rising }), { scene: "depois", stand: ORANGES_ON, gifts: 0, table: BOLO_ON, stove: null, wraps: true });
  });
  test("every phase of every day plays something: a night-only day, a day with no night, and the polar sequences", () => {
    for (const [part, o] of [["lead", D22], ["lead", D23], ["day", D24], ["day", D25], ["after", D26]]) {
      for (const phase of PHASES) for (const rising of [null, true, false]) assert.ok(I.SCENE_NAMES.includes(c(part, phase, { ...o, rising }).scene));
    }
    const day = (o) => ["morning", "afternoon"].map((phase) => c("day", phase, o).scene);
    assert.deepEqual(day(D24), ["mesa", "mesa"]);
    assert.deepEqual(day(D25), ["roupa-velha", "assado"]);
  });
  test("the weather: the dish and the roast covered in rain, storm and snow only", () => {
    for (const family of ["rain", "storm", "snow"]) assert.equal(weatherOf({ family }).covered, true);
    for (const family of ["clear", "partly", "cloudy", "fog", "exceptional"]) assert.equal(weatherOf({ family }).covered, false);
  });
});

describe("natal-pt: the pictures", () => {
  test("the table's frames add one thing at a time; the cod is cleared on the 25th and the roast comes", () => {
    assert.equal(MESA.length, 7);
    assert.deepEqual(MESA[CLEARED], MESA[SWEETS_ON]);
    assert.ok(new Set([LAID, BOLO_ON, SWEETS_ON, COD_ON, CRUET_ON, ROAST_ON].map((f) => MESA[f].join("|"))).size === 6);
    const has = (f, ch) => MESA[f].join("").includes(ch);
    assert.ok(!has(LAID, "X") && has(COD_ON, "X") && !has(CLEARED, "X"), "the cod");
    assert.ok(has(ROAST_ON, "R") && !has(CRUET_ON, "R"), "the roast");
    for (const f of MESA) assert.ok(f.every((r) => r.length === 34) && f.length === 11);
  });
  test("the stove: empty, frying, leftovers, fried; the stand: bare, wheat, wheat and oranges, never a figure", () => {
    assert.deepEqual([PAN_EMPTY, FRYING, LEFTOVERS, FRIED], [0, 1, 2, 3]);
    assert.equal(new Set(FOGAO.map((f) => f.join("|"))).size, 4);
    assert.deepEqual([BARE, WHEAT, ORANGES_ON], [0, 1, 2]);
    assert.ok(FOGAO.every((f) => f.length === 14 && f.every((r) => r.length === 20) && f.join("").includes("O")), "the fire shows in every frame");
    assert.ok(!ESCADA[BARE].join("").includes("G") && ESCADA[WHEAT].join("").includes("G") && ESCADA[ORANGES_ON].join("").includes("O"));
    for (const f of ESCADA) assert.ok(/^[.WNJPGDO]+$/.test(f.join("")), "steps, saucers, wheat and oranges only");
  });
  test("four people, each with walk, jump, slip, stand and give frames, a snow strip and sunglasses", () => {
    assert.deepEqual(PEOPLE, ["avo", "mae", "pai", "crianca"]);
    assert.equal(POSES.length, 8);
    assert.deepEqual([STAND, GIVE], [6, 7]);
    for (const who of PEOPLE) {
      const f = ART[who].frames;
      assert.equal(f.length, 8, who);
      const [w, h] = [f[0][0].length, f[0].length];
      assert.ok(f.every((x) => x.length === h && x.every((r) => r.length === w)), who);
      assert.ok(w >= 10 && w <= 18 && h >= 14 && h <= 24, `${who} ${w}×${h}`);
      assert.equal(ART[`${who}Snow`].ring, false);
      assert.equal(ART[`${who}Shades`].ring, false);
      assert.ok(ART[`${who}Shades`].frames.every((x) => x.join("").includes("k")), `${who}: sunglasses on every frame`);
    }
  });
  test("content: only the show's own cast and props; nothing written; the tree's lights and balls, no topper", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/natal-pt.js", import.meta.url), "utf8");
    const code = src.split("\n").filter((l) => !l.trim().startsWith("//")).join("\n");
    assert.doesNotMatch(code, /sleighPass|sleighAway|sleighArt|churchRows|plainCross|textOn|fillText/);
    const PROPS = ["pires", "laranja", "doces", "bolo", "bacalhau", "assado", "tapado", "galheta", "mesa", "fogao", "escada"];
    assert.deepEqual(Object.keys(ART).sort(), [...PEOPLE, ...PEOPLE.map((w) => `${w}Snow`), ...PEOPLE.map((w) => `${w}Shades`), ...PROPS].sort());
    assert.equal(NT_TREE.topper, "none");
  });
});
