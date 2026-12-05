// Kerst, the Dutch Christmas: the window on the calendar (lead-up 24 Dec,
// the two Christmas days 25–26 Dec, afterglow 27–28 Dec), the scene each day
// and phase plays (the box from work, the tree, the table laid, the dinner,
// the visit, the tree carried out), and the sprite and content rules (no
// gift-bringer, the tree's lights never the fir's green, steady candles).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "kerst-nl";
const S = T.season(ID);
const I = S.internals;
const { ART, KN_PAL, KN_TREE, KID, ADULT, BOX, WORK_BOX, TABLE, FLAMES, DOOR, FIR, NEEDLES, SIT, plan } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const BY_DAY = ["dawn", "morning", "afternoon"];
const c = (part, phase, o = {}) => plan({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });
const DAYS = { 24: ["lead", { daysToDay: 1 }], 25: ["day", {}], 26: ["day", { dayIndex: 1 }], 27: ["after", { daysFromDay: 1 }], 28: ["after", { dayIndex: 1, daysFromDay: 2 }] };
const at = (d, phase, rising = null) => c(DAYS[d][0], phase, { ...DAYS[d][1], rising });

describe("kerst-nl on the calendar", () => {
  test("lead-up 24 Dec, the two days 25–26 Dec, afterglow 27–28 Dec; nothing on 23 or 29 Dec, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.equal(beat(y, 12, 23), null, `${y} 23`);
      assert.deepEqual(beat(y, 12, 24), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 12, 25), [ID, "day", 0]);
      assert.deepEqual(beat(y, 12, 26), [ID, "day", 1]);
      assert.deepEqual(beat(y, 12, 27), [ID, "after", 0]);
      assert.deepEqual(beat(y, 12, 28), [ID, "after", 1]);
      assert.equal(beat(y, 12, 29), null, `${y} 29`);
    }
  });
  test("the counters", () => {
    const r = (d) => T.resolveDate(T.DAY.num(2026, 12, d), [S]);
    assert.deepEqual([r(24).partDays, r(24).daysToDay, r(26).partDays, r(27).daysFromDay, r(28).daysFromDay], [1, 1, 2, 1, 2]);
  });
  test("a Dutch show, nationwide, named Kerst, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Kerst");
    const names = T.SEASONS ? T.SEASONS.filter((s) => s.id !== ID).map((s) => s.name) : [];
    assert.ok(!names.includes("Kerst"), "no other show has the name");
    const atCard = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(atCard("2026-12-24"), [ID, "lead"]);
    assert.deepEqual(atCard("2026-12-26"), [ID, "day"]);
    assert.deepEqual(atCard("2026-12-28"), [ID, "after"]);
    assert.equal(atCard("2026-12-29"), null);
    assert.equal(atCard("2026-12-25", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("kerst-nl: the scene per day and phase", () => {
  test("24 Dec: the box from work by day (not there yet as the walk starts); the tree from dusk with the box opened; the tree in the small hours, no box", () => {
    for (const phase of BY_DAY) assert.deepEqual(at(24, phase), { scene: "box", box: -1 });
    for (const [phase, rising] of [["dusk", null], ["night", null], ["night", false]]) assert.deepEqual(at(24, phase, rising), { scene: "tree", box: 1 });
    assert.deepEqual(at(24, "night", true), { scene: "tree" });
  });
  test("25 Dec: the tree in the small hours (the Eve's night); the table laid by day; the dinner by candlelight from dusk", () => {
    assert.deepEqual(at(25, "night", true), { scene: "tree" });
    for (const phase of BY_DAY) assert.deepEqual(at(25, phase), { scene: "laying", table: 0 });
    for (const phase of ["dusk", "night"]) assert.deepEqual(at(25, phase), { scene: "dinner", table: 2 });
  });
  test("26 Dec: the dinner runs on in the small hours; the visit by day; the second dinner from dusk", () => {
    assert.deepEqual(at(26, "night", true), { scene: "dinner", table: 2 });
    for (const phase of BY_DAY) assert.deepEqual(at(26, phase), { scene: "visit", door: 0 });
    for (const phase of ["dusk", "night"]) assert.deepEqual(at(26, phase), { scene: "dinner", table: 2 });
  });
  test("27 Dec the tree still up; 28 Dec the bare tree carried out, in every phase", () => {
    for (const phase of PHASES) for (const rising of [null, true, false]) {
      assert.deepEqual(at(27, phase, rising), { scene: "tree" });
      assert.deepEqual(at(28, phase, rising), { scene: "out", bare: true });
    }
  });
  test("every day plays something in every phase, by the sun alone; the candles are lit only at the dinner", () => {
    const scenes = new Set();
    for (const d of Object.keys(DAYS)) for (const phase of PHASES) for (const rising of [null, true, false]) {
      const p = at(+d, phase, rising);
      scenes.add(p.scene);
      if (p.table === 2) assert.equal(p.scene, "dinner");
    }
    assert.deepEqual([...scenes].sort(), ["box", "dinner", "laying", "out", "tree", "visit"]);
  });
  test("the weather: the needles drift in a storm only", () => {
    assert.equal(I.weatherOf({ family: "storm" }).storm, true);
    for (const family of ["clear", "rain", "snow", "fog"]) assert.equal(I.weatherOf({ family }).storm, false);
  });
});

describe("kerst-nl: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("sizes and frame counts: every frame of a sprite the same size", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
    }
    assert.deepEqual([size(KID), KID.length], [[10, 14], 8]);
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 17], 8]);
    assert.deepEqual([size([BOX]), size(WORK_BOX), WORK_BOX.length], [[10, 7], [24, 10], 2]);
    assert.deepEqual([size(TABLE), TABLE.length, size(DOOR), DOOR.length], [[40, 13], 3, [14, 20], 3]);
    assert.deepEqual([size([FIR]), size([NEEDLES])], [[22, 8], [16, 3]]);
    assert.equal(SIT, 7);
  });
  test("seated: hips at the chair's seat (three rows above the feet), the chairs in the table's picture", () => {
    assert.match(ADULT[SIT][14], /L{6}/);
    assert.match(KID[SIT][11], /L{5}/);
    assert.equal(TABLE[0][9].slice(0, 6), "bbbbbb");
    assert.equal(TABLE[0][9].slice(34), "bbbbbb");
  });
  test("the table: the cloth only, then laid, then the same with two steady flames (nothing else changes)", () => {
    const diff = (a, b) => a.flatMap((r, y) => [...r].map((ch, x) => (ch !== b[y][x] ? `${x},${y}` : null)).filter(Boolean));
    assert.ok(diff(TABLE[0], TABLE[1]).length > 10);
    assert.deepEqual(diff(TABLE[1], TABLE[2]).sort(), FLAMES.map(([x, y]) => `${x},${y}`).sort());
    assert.ok(FLAMES.every(([x, y]) => TABLE[2][y][x] === "z" && TABLE[2][y + 1][x] === "c"), "a flame over each candle's wax");
  });
  test("the candles are two pixels wide, on the table and in the hands (one pixel reads as a dark stick)", () => {
    for (const r of TABLE[2].slice(0, 4)) assert.ok(!/(^|[^cz])[cz]([^cz]|$)/.test(r), r);
    for (const r of I.STICKS.slice(0, 3)) assert.ok(!/(^|[^c])c([^c]|$)/.test(r), r);
  });
  test("the box from work and the box opened carry no text or mark: plain cardboard, a tape stripe", () => {
    assert.ok(BOX.join("").replace(/[pqc]/g, "") === "");
    assert.ok(WORK_BOX[1].join("").includes("i") && WORK_BOX[1].join("").includes("g"), "tins and a jar beside it");
    assert.ok(!WORK_BOX[0].join("").includes("i"), "closed: nothing beside it");
  });
  test("the door: closed, open with a pale light, open and lit; the same wall", () => {
    assert.ok(DOOR[0].join("").includes("1") && !DOOR[0].join("").includes("2"));
    assert.ok(DOOR[1].join("").includes("3") && DOOR[2].join("").includes("2"));
    assert.deepEqual(DOOR[1].slice(0, 3), DOOR[0].slice(0, 3));
  });
  test("the tree: the show's own spike on top; its lights never the fir's own green; balls in red, silver and gold", () => {
    assert.ok(Array.isArray(KN_TREE.topper) && KN_TREE.topper.length <= 3 && KN_TREE.topper.every((r) => r.length <= 15));
    assert.ok(!KN_TREE.lightColours.some((x) => x === "e" || x === "j"));
    assert.deepEqual(KN_TREE.baubles.length, 3);
  });
  test("no gift-bringer and no crib in the cast", () => {
    assert.deepEqual(Object.keys(ART).filter((k) => /santa|bringer|sleigh|nicola|crib|saint/i.test(k)), []);
  });
  test("every palette letter used is defined", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in KN_PAL, `${k}: ${ch}`);
  });
});
