// Christmas in the United Kingdom: the window on the calendar (the Eve, then
// 25 and 26 Dec), the scene each part and phase plays, and the sprite and
// content rules (hands level across the table, Father Christmas's long gown,
// nothing that moves in the pudding's flame).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("christmas-gb");
const I = S.internals;
const { plan, PEOPLE, FATHER, TABLE, HEARTHS, CRACKER, HAND, PULL, XG_PAL } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const c = (part, phase, o = {}) => plan({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0, daysToDay: part === "lead" ? 1 : 0, daysFromDay: 0, ...o });
// [small hours, dawn, morning, afternoon, dusk, evening]
const row = (part, o) => [c(part, "night", { ...o, rising: true }), ...["dawn", "morning", "afternoon", "dusk"].map((p) => c(part, p, o)), c(part, "night", { ...o, rising: false })].map((p) => p.scene);

describe("christmas-gb on the calendar", () => {
  test("24 Dec the lead-up, 25 and 26 Dec the days, nothing on 23 or 27 Dec, 2026–2035", () => {
    for (let y = 2026; y <= 2035; y++) {
      assert.equal(beat(y, 12, 23), null, `${y} 23`);
      assert.deepEqual(beat(y, 12, 24), ["christmas-gb", "lead", 0]);
      assert.deepEqual(beat(y, 12, 25), ["christmas-gb", "day", 0]);
      assert.deepEqual(beat(y, 12, 26), ["christmas-gb", "day", 1]);
      assert.equal(beat(y, 12, 27), null, `${y} 27`);
    }
  });
  test("a United Kingdom show, nationwide; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["nationwide"]);
    const at = (date, cfg = only("christmas-gb")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-12-25"), ["christmas-gb", "day"]);
    assert.deepEqual(at("2027-12-24"), ["christmas-gb", "lead"]);
    assert.equal(at("2027-12-27"), null);
    assert.equal(at("2027-12-25", { seasons: { ...only("christmas-gb").seasons, "christmas-gb": false } }), null);
  });
});

describe("christmas-gb: the scene per part and phase", () => {
  test("24 Dec", () => assert.deepEqual(row("lead"), ["tree", "tree", "tree", "pies", "hang", "visit"]));
  test("25 Dec (the small hours are still the Eve's night)", () => assert.deepEqual(row("day"), ["visit", "stocking", "stocking", "cracker", "pudding", "evening"]));
  test("26 Dec", () => assert.deepEqual(row("day", { dayIndex: 1 }), ["tree", "leftovers", "leftovers", "walk", "leftovers", "leftovers"]));
  test("an earlier lead day, should the lead-up grow, has no stocking and no Father Christmas", () => {
    assert.ok(row("lead", { daysToDay: 2 }).every((s) => s === "tree"));
  });
  test("crowns: none before the crackers, on from dusk on the 25th, askew all the 26th", () => {
    assert.equal(c("day", "afternoon").crown, "");
    for (const phase of ["dusk", "night"]) assert.equal(c("day", phase).crown, "Crown");
    for (const phase of PHASES) assert.equal(c("day", phase, { dayIndex: 1 }).crown, "Askew");
  });
});

describe("christmas-gb: the pictures", () => {
  test("every frame of a figure has one size; both hold their end of the cracker at one height", () => {
    for (const [name, frames] of [...Object.entries(PEOPLE), ["father", FATHER], ["table", TABLE], ["hearth", HEARTHS], ["cracker", CRACKER]]) {
      for (const f of frames) assert.deepEqual([f.length, ...new Set(f.map((r) => r.length))], [frames[0].length, frames[0][0].length], name);
    }
    for (const who of ["grown", "child", "childCrown"]) assert.equal(PEOPLE[who][PULL][HAND[1]][HAND[0]], "s", who);
  });
  test("every ink is in the palette", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      for (const ch of new Set(a.frames.flat().join(""))) assert.ok(ch === "." || ch === "o" || XG_PAL[ch], `${name}: ${ch}`);
    }
  });
  test("a paper crown changes only the head, and the child's is the wider one", () => {
    const crownWidth = (who, k) => Math.max(...PEOPLE[who + "Crown"][6].slice(0, 9).map((r) => r.split(k).length - 1));
    assert.ok(crownWidth("child", "y") > crownWidth("grown", "p"));
    assert.deepEqual(PEOPLE.childCrown[6].slice(12), PEOPLE.child[6].slice(12));
  });
  test("Father Christmas: a gown to the feet in green, white fur at the hem, holly on his head", () => {
    const f = FATHER[6], green = (r) => [...r].filter((ch) => ch === "1" || ch === "2").length;
    for (let y = 16; y <= 21; y++) assert.ok(green(f[y]) >= 7, `row ${y}`);
    assert.ok(f[22].includes("n".repeat(10)), "the fur hem just above the feet");
    assert.ok(f.slice(0, 5).some((r) => r.includes("3")) && f.slice(0, 5).some((r) => r.includes("r")), "holly and its berries");
    assert.ok(!f.some((r) => r.includes("rrr")), "no red coat");
  });
});
