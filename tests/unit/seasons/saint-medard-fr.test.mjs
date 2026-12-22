// La Saint-Médard: the window on the calendar (8 June and the three days
// after), the plan from the part, the day and the sky alone, and the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("saint-medard-fr");
const I = S.internals;
// Its own beat on a local date, this season alone (other holidays must not change this test).
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (o = {}) => ({ family: "clear", condition: "sunny", band: "mild", phase: "morning", part: "day", dayIndex: 0, ...o });
const after = (n, o = {}) => ctx({ part: "after", dayIndex: n - 1, daysFromDay: n, ...o });

describe("La Saint-Médard on the calendar", () => {
  test("8 to 11 June play, 7 and 12 June do not (2027–2031)", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 6, 7), null, `${y}-06-07`);
      assert.deepEqual(beat(y, 6, 8), ["saint-medard-fr", "day", 0], `${y}-06-08`);
      assert.deepEqual(beat(y, 6, 9), ["saint-medard-fr", "after", 0], `${y}-06-09`);
      assert.deepEqual(beat(y, 6, 10), ["saint-medard-fr", "after", 1], `${y}-06-10`);
      assert.deepEqual(beat(y, 6, 11), ["saint-medard-fr", "after", 2], `${y}-06-11`);
      assert.equal(beat(y, 6, 12), null, `${y}-06-12`);
    }
  });
  test("the facts: fixed 8 June, no lead-up, three days after, France, nationwide, its other name", () => {
    assert.deepEqual([...S.date.how], ["fixed", 6, 8, 6, 8]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 3);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual(S.aka, ["Saint-Barnabé"]);
  });
  test("on with the French calendar, off on a card that keeps the Romanian set", () => {
    const on = (cfg) => { const b = T.seasonFor(card({ ...cfg, preview: { date: "2027-06-08" } })); return b ? b.id : null; };
    assert.equal(on({ shows: { cultures: ["france"] } }), "saint-medard-fr");
    assert.notEqual(on({}), "saint-medard-fr");
    const at = (date) => { const b = T.seasonFor(card({ ...only("saint-medard-fr"), preview: { date } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(at("2027-06-11"), ["after", 2]);
    assert.equal(at("2027-06-12"), null);
  });
});

describe("the plan of a sequence", () => {
  test("8 June looks, 9 and 10 June keep, 11 June looks again", () => {
    assert.equal(I.plan(ctx()).scene, "look");
    assert.equal(I.plan(after(1)).scene, "keep");
    assert.equal(I.plan(after(2)).scene, "keep");
    assert.equal(I.plan(after(3)).scene, "again");
  });
  test("the sky: rain, storm and snow are wet; fog and exceptional blind; sun and partly (wind) fine; cloudy grey", () => {
    const want = { clear: "fine", partly: "fine", cloudy: "grey", rain: "wet", storm: "wet", snow: "wet", fog: "blind", exceptional: "blind" };
    for (const [family, condition] of Object.entries(FAMILIES)) for (const n of [0, 3]) {
      assert.equal(I.plan(n ? after(n, { family, condition }) : ctx({ family, condition })).sky, want[family], `${family}`);
    }
    assert.equal(I.plan(ctx({ family: "partly", condition: "windy" })).sky, "fine");
  });
  test("a storm keeps the watcher at the doorway; a fan only when hot and dry; a sunshade only when hot in sunshine", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of PHASES) {
      const P = I.plan(ctx({ family, condition, band, phase }));
      assert.equal(P.doorway, family === "storm");
      assert.equal(P.hot, band === "hot" && P.sky !== "wet", `${family} ${band}`);
      assert.equal(P.shade, band === "hot" && ["clear", "partly"].includes(family) && !["dusk", "night"].includes(phase), `${family} ${band} ${phase}`);
      assert.equal(P.lit, phase === "dusk" || phase === "night" || family === "fog");
    }
  });
  test("the day's story never depends on the time of day (no clock)", () => {
    for (const phase of PHASES) assert.equal(I.plan(ctx({ phase })).scene, "look");
    assert.deepEqual(I.plan(ctx({ date: new Date(2027, 5, 8, 3) })), I.plan(ctx({ date: new Date(2027, 5, 8, 15) })));
  });
});

describe("the art", () => {
  test("the watcher: 21 frames of 20 × 22; the hand-out frame reaches well past the body, the face turned up differs", () => {
    assert.equal(I.WATCHER.length, 21);
    for (const f of I.WATCHER) { assert.equal(f.length, 22); for (const r of f) assert.equal(r.length, 20); }
    const reach = (f) => Math.max(...f.slice(7, 12).map((r) => r.lastIndexOf("s")));
    assert.ok(reach(I.WATCHER[I.F.OUT]) >= 16, "the hand held out");
    assert.ok(reach(I.WATCHER[I.F.STAND]) < 13, "at rest, at the side");
    assert.notDeepEqual(I.WATCHER[I.F.UP].slice(0, 7), I.WATCHER[I.F.STAND].slice(0, 7));
    assert.deepEqual(I.WATCHER[I.F.UP].slice(0, 7), I.WATCHER[I.F.OUT].slice(0, 7));
  });
  test("the folded umbrella is in the hand in every frame that carries it, and in no other", () => {
    const cells = (f, set) => f.flatMap((r, y) => [...r].flatMap((ch, x) => (set.includes(ch) ? [[x, y]] : [])));
    I.WATCHER.forEach((f, i) => {
      const cloth = cells(f, "uv"), carried = i >= I.F.LUG;
      assert.equal(cloth.length > 0, carried, `frame ${i}`);
      if (carried) assert.ok(cells(f, "s").some(([x, y]) => y >= 9 && cells(f, "luv").some(([a, b]) => Math.abs(a - x) + Math.abs(b - y) === 1)), `frame ${i}: a hand on the handle`);
    });
  });
  test("the house: 8 frames (door, lamp, snow) of 38 × 30; its box is BOX_W wide", () => {
    assert.equal(I.HOUSE.length, 8);
    for (const f of I.HOUSE) { assert.equal(f.length, 30); for (const r of f) assert.equal(r.length, 38); }
    assert.equal(I.BOX_W, 80);
    assert.equal(I.houseFrame({ door: 1, lit: true, snow: true }), 7);
    assert.ok(!I.HOUSE[0].join("").includes("L") && I.HOUSE[2].join("").includes("L"), "the lit window");
    assert.ok(!I.HOUSE[0].join("").includes("n") && I.HOUSE[4].join("").includes("n"), "snow on the tiles");
  });
  test("small pictures are rectangles", () => {
    for (const f of [I.FOLDED, I.TUCKED, ...I.DROPS, ...I.FLAKES, ...I.FAN]) assert.equal(new Set(f.map((r) => r.length)).size, 1);
  });
});
