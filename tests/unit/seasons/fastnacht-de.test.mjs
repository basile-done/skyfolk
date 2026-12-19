// Fasnet (the Swabian-Alemannic carnival): the window on the calendar
// (Western Easter −52 to −47, Thursday to Shrove Tuesday, Ash Wednesday
// after, Wednesday eve lead), the scene of every day and cell, the
// approved hours (no children in the small hours or the evenings they
// are absent), the tree's standing days, the witch inside the line,
// and the sprite rules (a carved wooden mask, one body tinted per
// figure where only the colour differs).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "fastnacht-de";
const S = T.season(ID);
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
// The six cells: [phase, rising] for small, dawn, morning, afternoon, dusk, evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctxOf = (part, dayIndex, c, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: CELLS[c][0], rising: CELLS[c][1], ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];

describe("Fasnet on the calendar: lead Wednesday, six main days, Ash Wednesday after", () => {
  test("the sample Thursdays: 2027-02-04, 2028-02-24, 2029-02-08, 2030-02-28, 2031-02-20", () => {
    for (const [y, m, d] of [[2027, 2, 4], [2028, 2, 24], [2029, 2, 8], [2030, 2, 28], [2031, 2, 20]]) assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}-${m}-${d}`);
  });
  test("the whole window in 2027 and 2028 (leap year): nothing either side", () => {
    const seq27 = [[2027, 2, 3, "lead", 0], [2027, 2, 4, "day", 0], [2027, 2, 5, "day", 1], [2027, 2, 6, "day", 2], [2027, 2, 7, "day", 3], [2027, 2, 8, "day", 4], [2027, 2, 9, "day", 5], [2027, 2, 10, "after", 0]];
    for (const [y, m, d, p, i] of seq27) assert.deepEqual(beat(y, m, d), [ID, p, i], `${y}-${m}-${d}`);
    assert.equal(beat(2027, 2, 2), null, "the Tuesday before the lead Wednesday");
    assert.equal(beat(2027, 2, 11), null, "the Thursday after Ash Wednesday");
    assert.deepEqual(beat(2028, 2, 23), [ID, "lead", 0]);
    assert.deepEqual(beat(2028, 2, 29), [ID, "day", 5], "Shrove Tuesday 2028");
    assert.deepEqual(beat(2028, 3, 1), [ID, "after", 0], "Ash Wednesday 2028");
    assert.deepEqual(beat(2030, 3, 6), [ID, "after", 0], "Ash Wednesday 2030");
    assert.deepEqual(beat(2031, 2, 26), [ID, "after", 0], "Ash Wednesday 2031");
  });
  test("every year 2000-2100: six main days from a Thursday, Western Easter -52, between 29 Jan and 4 Mar", () => {
    for (let y = 2000; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end - o.start, 5, `${y}: six days`);
      assert.equal(T.DAY.weekday(o.start), 4, `${y}: ${T.DAY.iso(o.start)} is a Thursday`);
      const [, m, d] = T.DAY.ymd(o.start), md = m * 100 + d;
      assert.ok(md >= 129 && md <= 304, `${y}: ${T.DAY.iso(o.start)}`);
      assert.equal(T.resolveDate(o.start - 1, [S]).part, "lead", `${y}: lead Wednesday`);
      assert.equal(T.resolveDate(o.start - 1, [S]).dayIndex, 0);
      assert.equal(T.resolveDate(o.end + 1, [S]).part, "after", `${y}: Ash Wednesday`);
      assert.equal(T.resolveDate(o.start - 2, [S]), null, `${y}: nothing before the lead`);
      assert.equal(T.resolveDate(o.end + 2, [S]), null, `${y}: nothing after the afterglow`);
    }
  });
  test("the facts: the German calendar, regional, since 0.3.3, snow caps", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Baden-Württemberg", "Bavaria"]);
    assert.equal(S.since, "0.3.3");
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 1]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.equal(S.snowCaps, true);
  });
});

describe("the scene of every day and cell (the approved hours)", () => {
  const want = {
    "lead 0": ["quiet", "dusting", "dusting", "dusting", "announcing", "announcing"],
    "day 0": ["nightParade", "nightParade", "quietSquare", "treeRaising", "treeRaising", "treeRaising"],
    "day 1": ["quiet", "foolStroll", "foolStroll", "foolStroll", "lanternFools", "lanternFools"],
    "day 2": ["quiet", "children", "children", "children", "walkHome", "walkHome"],
    "day 3": ["quiet", "children", "children", "children", "walkHome", "walkHome"],
    "day 4": ["gather", "gather", "leap", "leap", "homeward", "homeward"],
    "day 5": ["quiet", "lastRound", "lastRound", "lastRound", "burial", "burial"],
    "after 0": ["quiet", "washing", "washing", "washing", "leaveWell", "leaveWell"],
  };
  test("sceneOf and plan agree, cell by cell", () => {
    for (const [key, scenes] of Object.entries(want)) {
      const [part, day] = key.split(" ");
      scenes.forEach((scene, c) => {
        const ctx = ctxOf(part, +day, c);
        assert.equal(I.sceneOf(ctx), scene, `${key} cell ${c}`);
        assert.equal(I.plan(ctx).scene, scene, `${key} cell ${c} (plan)`);
      });
    }
  });
  test("never children in the small hours, on any day; Thursday and Monday keep their own small scene", () => {
    for (const [key] of Object.entries(want)) {
      const [part, day] = key.split(" ");
      const p = I.plan(ctxOf(part, +day, 0));
      assert.ok(!p.members.includes("child"), `${key} small hours: ${p.scene}`);
      assert.notEqual(p.scene, "children", `${key} small hours`);
    }
    assert.equal(I.plan(ctxOf("day", 0, 0)).scene, "nightParade");
    assert.equal(I.plan(ctxOf("day", 4, 0)).scene, "gather");
  });
  test("the evenings: no child by the tree on Friday, none at the weekend evenings, none on Tuesday", () => {
    assert.deepEqual(I.plan(ctxOf("day", 1, 5)).members, ["fool", "white"]);
    assert.deepEqual(I.plan(ctxOf("day", 2, 4)).members, ["fool"]);
    assert.deepEqual(I.plan(ctxOf("day", 3, 5)).members, ["fool"]);
    assert.ok(!I.plan(ctxOf("day", 5, 5)).members.includes("child"), "the burial is grown fools");
    assert.ok(I.plan(ctxOf("day", 2, 2)).members.includes("child"), "children by day at the weekend");
  });
  test("the scene never depends on the weather (only on part, day and cell)", () => {
    for (const [key] of Object.entries(want)) {
      const [part, day] = key.split(" ");
      for (let c = 0; c < 6; c++) {
        const base = I.sceneOf(ctxOf(part, +day, c));
        for (const [family, condition] of Object.entries(FAMILIES)) {
          for (const band of BANDS) {
            const p = I.plan(ctxOf(part, +day, c, { family, condition, band }));
            assert.equal(p.scene, base, `${key} cell ${c} ${family}/${band}`);
          }
        }
      }
    }
  });
  test("plan does not throw on a bare context", () => {
    for (const part of ["lead", "day", "after"]) assert.doesNotThrow(() => I.plan({ part, dayIndex: 0, phase: "morning", rising: true }));
  });
});

describe("the tree, the line and the weather flags", () => {
  test("the tree: raised Thursday afternoon (held in a storm), standing Thursday dusk to Monday, gone Tuesday", () => {
    assert.equal(I.plan(ctxOf("day", 0, 3)).tree, "raise");
    assert.equal(I.plan(ctxOf("day", 0, 3, { family: "storm", condition: "lightning-rainy" })).tree, "held");
    assert.equal(I.plan(ctxOf("day", 0, 3, { family: "exceptional", condition: "exceptional" })).tree, "held");
    assert.equal(I.plan(ctxOf("day", 0, 4, { family: "storm", condition: "lightning-rainy" })).tree, "standing", "a storm tree stands from dusk");
    for (const day of [1, 2, 3, 4]) for (let c = 0; c < 6; c++) assert.equal(I.plan(ctxOf("day", day, c)).tree, "standing", `day ${day} cell ${c}`);
    for (let c = 0; c < 6; c++) assert.equal(I.plan(ctxOf("day", 5, c)).tree, "none", `Tuesday cell ${c}`);
    assert.equal(I.plan(ctxOf("lead", 0, 5)).tree, "none");
    assert.equal(I.plan(ctxOf("after", 0, 2)).tree, "none");
  });
  test("the witch stays inside the Monday line in every weather, and the line never shrinks below three", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) {
      for (const band of BANDS) {
        for (const c of [0, 1, 2, 3]) {
          const p = I.plan(ctxOf("day", 4, c, { family, condition, band }));
          assert.ok(p.members.length >= 3, `${family}/${band} cell ${c}: ${p.members}`);
          assert.ok(p.members.includes("witch"), `${family}/${band} cell ${c}: the witch is in the line`);
          assert.equal(p.members[0], "fool", "the hero leads");
          assert.notEqual(p.members.indexOf("witch"), 0, "the witch is never the leader");
        }
      }
    }
  });
  test("the sweet is a small beat: gone in wild weather, never the heart's replacement", () => {
    assert.equal(I.plan(ctxOf("day", 4, 2)).sweet, true);
    assert.equal(I.plan(ctxOf("day", 4, 2, { family: "storm", condition: "lightning-rainy" })).sweet, false);
    assert.equal(I.plan(ctxOf("day", 4, 2, { family: "exceptional", condition: "exceptional" })).sweet, false);
    assert.equal(I.plan(ctxOf("day", 3, 2)).sweet, false);
  });
  test("weather flags: covered cakes, breath, stamping, the slip", () => {
    assert.equal(I.plan(ctxOf("day", 0, 2)).covered, false);
    for (const f of ["rain", "storm", "snow"]) assert.equal(I.plan(ctxOf("day", 0, 2, { family: f, condition: FAMILIES[f] })).covered, true, f);
    assert.equal(I.plan(ctxOf("day", 0, 2, { band: "hot" })).covered, true);
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "freezing" })).breath, "all");
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "freezing" })).stamp, true);
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "cold" })).breath, "stops");
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "freezing", family: "clear", condition: "sunny" })).slip, true);
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "freezing", family: "snow", condition: "snowy" })).slip, false);
  });
});

describe("the sprites: one body tinted, a mask that is wood", () => {
  test("frame sizes are even within a sprite", () => {
    for (const [name, sp] of Object.entries(I.ART)) {
      const w = sp.frames[0][0].length, h = sp.frames[0].length;
      for (const f of sp.frames) { assert.equal(f.length, h, `${name} height`); for (const r of f) assert.equal(r.length, w, `${name} width`); }
    }
  });
  test("the fool's mask covers the whole face in wood, with painted features and no skin", () => {
    for (const [name, frames] of [["fool", I.FOOL], ["witch", I.WITCH], ["white", I.WHITE]]) {
      for (const f of frames) {
        for (let y = 0; y <= 6; y++) {
          for (let x = 3; x <= 10; x++) assert.ok("MWDPk".includes(f[y][x]), `${name} mask (${x},${y}) = ${f[y][x]}: wood, no skin showing`);
        }
        assert.ok(f[3].includes("k"), `${name}: painted eyes`);
        assert.ok(f[6].includes("k"), `${name}: painted mouth`);
      }
    }
    for (const f of I.CHILD) for (let y = 0; y <= 4; y++) for (let x = 3; x <= 8; x++) assert.ok("MWDPk".includes(f[y][x]), "the child's mask covers the face in wood");
  });
  test("the witch differs only in her mask; colour-only figures share one body", () => {
    for (let f = 0; f < I.FOOL.length; f++) {
      assert.deepEqual(I.WITCH[f].slice(7), I.FOOL[f].slice(7), `witch frame ${f} below the mask is the fool's`);
      assert.notDeepEqual(I.WITCH[f].slice(0, 7), I.FOOL[f].slice(0, 7), `witch frame ${f} mask differs`);
    }
    assert.equal(I.ART.maker.frames, I.ART.neighbour.frames, "maker and neighbour are one body, tinted");
    assert.equal(I.ART.fool.frames, I.FOOL, "the hero fool keeps one sprite (the same costume every time)");
    assert.equal(I.ART.drummer, undefined, "the drummer is the fool with a worn drum, no second body");
  });
  test("no letter-like rows in the marks", () => {
    for (const f of I.ART.marks.frames) for (const r of f) assert.ok(/^[.GkP]+$/.test(r), `marks row is strokes only: ${r}`);
  });
});
