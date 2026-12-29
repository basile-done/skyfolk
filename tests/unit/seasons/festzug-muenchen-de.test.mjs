// Münchner Festzug: the Saturday after 15 September and the Sunday; which
// scene plays in which time of day, what plays once, what stands at the
// stable, the weather's choices, the cards and the speed, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "festzug-muenchen-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 14, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (dayIndex, st, n) => CELLS.map(([phase, rising]) => I.sceneFor(ctx({ dayIndex, phase, rising }), st, n));
const card = (el, width, room = 200) => ({ el, width, room });

describe("Münchner Festzug on the calendar", () => {
  test("2027 to 2031: a Saturday and a Sunday, no lead-up, no afterglow", () => {
    for (const [y, d] of [[2027, 18], [2028, 16], [2029, 22], [2030, 21], [2031, 20]]) {
      assert.equal(beat(y, 9, d - 1), null);
      assert.deepEqual(beat(y, 9, d), [ID, "day", 0]);
      assert.deepEqual(beat(y, 9, d + 1), [ID, "day", 1]);
      assert.equal(beat(y, 9, d + 2), null);
    }
  });
  test("Bavaria, and no festival name in the show's", () => {
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.doesNotMatch(`${S.name} ${(S.aka || []).join(" ")}`, /oktoberfest/i);
  });
});

describe("the day", () => {
  test("the table of section 6, first and second sequence", () => {
    assert.deepEqual(scenes(0, {}, 0), ["asleep", "garland", "einzug", "homeward", "unharness", "stable"]);
    assert.deepEqual(scenes(1, {}, 0), ["brushing", "gather", "column", "flags", "goinghome", "stroll"]);
    assert.deepEqual(scenes(0, { garland: true, unharness: true }, 1), ["asleep", "brush", "carriage", "stroll", "yard", "stable"]);
    assert.deepEqual(scenes(1, { goinghome: true }, 1), ["brushing", "gather", "column", "flags", "stroll", "greet"]);
  });
  test("the plan names the cell's scene, a pair's first one as its opener", () => {
    for (const dayIndex of [0, 1]) for (const [phase, rising] of CELLS) {
      const p = I.plan(ctx({ dayIndex, phase, rising }));
      assert.equal(!!p.opener, Array.isArray(I.TABLE[dayIndex][CELLS.findIndex((x) => x[0] === phase && x[1] === rising)]));
      assert.ok([p.opener, p.scene].includes(I.sceneFor(ctx({ dayIndex, phase, rising }), {}, 0)));
    }
  });
  test("garland, unharness and goinghome play once for each record", () => {
    for (const [dayIndex, phase, rising, first, then] of [[0, "dawn", true, "garland", "brush"], [0, "dusk", false, "unharness", "yard"], [1, "dusk", false, "goinghome", "stroll"]]) {
      const at = (st, n) => I.sceneFor(ctx({ dayIndex, phase, rising }), st, n);
      for (const n of [0, 1, 2, 3]) {
        assert.equal(at({}, n), first);
        assert.equal(at({ [first]: true }, n), then);
      }
    }
  });
  test("the garland: none at night, at dawn once hung, on from the morning", () => {
    const g = (phase, rising, st) => I.plan(ctx({ phase, rising }), st).garland;
    assert.equal(g("night", true, {}), false);
    assert.equal(g("dawn", true, {}), false);
    assert.equal(g("dawn", true, { garland: true }), true);
    for (const [p, r] of [["morning", true], ["afternoon", false], ["dusk", false], ["night", false]]) assert.equal(g(p, r, {}), true);
  });
  test("by day the stable has no wagon; on Sunday it is a corner", () => {
    const st = (phase, rising, scene, dayIndex = 0) => I.stageState(I.plan(ctx({ phase, rising, dayIndex })), scene, {});
    assert.equal(st("morning", true, "einzug").wagon, false);
    assert.equal(st("afternoon", false, "homeward").wagon, false);
    assert.equal(st("night", true, "asleep").wagon, true);
    assert.equal(st("night", true, "asleep").horse, 5);
    assert.equal(st("dusk", false, "yard").horse, -1);
    assert.equal(st("night", false, "stable").worn, true);
    assert.equal(st("morning", true, "column", 1).corner, true);
  });
});

describe("the weather and the cards", () => {
  const p = (o) => I.plan(ctx(o));
  test("no umbrella ever; capes in rain and storm; storm: faster, half the toss", () => {
    for (const o of [{}, { family: "rain" }, { family: "storm" }]) assert.equal(p(o).umbrella, false);
    assert.equal(p({ family: "rain" }).cape, true);
    assert.equal(p({ family: "rain" }).toss, 1);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).toss, 0.5);
    assert.ok(p({ family: "storm" }).pace > 1);
  });
  test("temperature: bucket from 20, slower from 25, breath when freezing; lanterns at dusk, night and in fog", () => {
    assert.equal(p({ temperature: 19 }).warm, false);
    assert.equal(p({ temperature: 20 }).warm, true);
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.ok(p({ temperature: 33 }).pace < 1);
    assert.equal(p({ band: "freezing", temperature: -3 }).breath, true);
    assert.equal(p({}).lit, false);
    assert.equal(p({ family: "fog" }).lit, true);
    assert.equal(p({ phase: "dusk", rising: false }).lit, true);
  });
  test("the parade and the stable take a card each; one card: the parade by day", () => {
    assert.deepEqual(I.cardsFor([card("a", 374), card("b", 374)], 2), { parade: "b", stable: "a" });
    assert.deepEqual(I.cardsFor([card("a", 374)], 2), { parade: "a", stable: null });
    for (const c of [0, 1, 4, 5]) assert.deepEqual(I.cardsFor([card("a", 374)], c), { parade: null, stable: "a" });
    assert.deepEqual(I.cardsFor([card("a", 219), card("b", 80)], 2), { parade: null, stable: null });
    assert.deepEqual(I.cardsFor([card("a", 230)], 2), { parade: null, stable: "a" });
  });
  test("a crossing takes under a minute, however wide the screen", () => {
    for (const w of [374, 830, 1280, 2560, 3840]) for (const pace of [0.75, 1, 1.35]) assert.ok((w + 450) / I.paceOf(w + 450, 24, pace) <= 60.5, `${w} ${pace}`);
  });
});

describe("the pictures", () => {
  test("five closed barrels; no tap, mug or foam among the sprites", () => {
    assert.equal(I.BARRELS.length, 5);
    for (const k of Object.keys(I.ART)) assert.doesNotMatch(k, /tap|mug|foam|beer|gun|rifle|arms/i);
  });
  test("the flag is green and yellow, never blue and white or black, red and gold", () => {
    const used = new Set(I.FLAG[0].join(""));
    for (const ch of "Fy") assert.ok(used.has(ch));
    for (const ch of "uvnwr") assert.ok(!used.has(ch), ch);
  });
  test("the lifted and the resting hoof clear the ground", () => {
    const low = (f, from, to) => Math.max(...I.HORSE[f].map((r, y) => ([...r.slice(from, to)].some((c) => c !== "." && c !== "o") ? y : 0)));
    const ground = low(4, 0, 32);
    assert.ok(low(6, 23, 30) <= ground - 5, "lifted");
    assert.ok(low(7, 22, 30) <= ground - 2 && low(7, 22, 30) > low(6, 23, 30), "half way");
    for (const y of [ground, ground - 1]) assert.equal(I.HORSE[5][y][4], ".", "the resting heel");
    assert.notEqual(I.HORSE[4][ground - 1][5], ".");
  });
  test("a nod moves the head and leaves the feet", () => {
    for (const k of ["walkerM", "walkerW"]) {
      const [a, b] = [I.PEOPLE[k][I.FR.stand], I.PEOPLE[k][I.FR.nod]];
      assert.notDeepEqual(a.slice(0, 11), b.slice(0, 11));
      assert.deepEqual(a.slice(15), b.slice(15));
    }
  });
  test("every frame of a sheet has one size", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const sizes = new Set(a.frames.map((f) => `${f[0].length}x${f.length}`));
      assert.equal(sizes.size, 1, name);
      for (const f of a.frames) assert.equal(new Set(f.map((r) => r.length)).size, 1, name);
    }
  });
});
