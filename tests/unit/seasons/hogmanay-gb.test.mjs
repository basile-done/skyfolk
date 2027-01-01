// Hogmanay: the five days, the scene of every time of day, "A then B", "in
// turn", the last light, the first foot once a day, the hearth, the dust and
// the table by day and part, the weather's share, and the art's rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "hogmanay-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 4, phase: "morning", rising: true, ...extra });
const DAYS = [[29, { part: "lead", dayIndex: 0 }], [30, { part: "lead", dayIndex: 1 }], [31, { dayIndex: 0 }], [1, { dayIndex: 1 }], [2, { dayIndex: 2 }]];
const PHASES = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Hogmanay on the calendar", () => {
  test("29 December to 2 January, 2027 to 2031", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 28), null);
      assert.deepEqual(beat(y, 12, 29), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 12, 30), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0]);
      assert.deepEqual(beat(y + 1, 1, 1), [ID, "day", 1]);
      assert.deepEqual(beat(y + 1, 1, 2), [ID, "day", 2]);
      assert.equal(beat(y + 1, 1, 3), null);
    }
  });
  test("the facts", () => {
    assert.deepEqual([S.name, S.since, S.version], ["Hogmanay", "0.3.4", 3]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Scotland"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 0]);
  });
});

describe("which scene plays", () => {
  test("the table of section 6", () => {
    const got = DAYS.map(([, d]) => PHASES.map(([phase, rising]) => I.sceneOf(ctx({ ...d, phase, rising })).join("+")));
    assert.deepEqual(got, [
      ["asleep", "home", "home", "collect", "light", "march"],
      ["asleep", "home", "home", "home", "evening", "evening"],
      ["asleep", "home", "sweep", "ashes", "newfire", "ready+bells"],
      ["foot+visit", "foot+visit", "foot+visit", "foot+visit", "pie", "pie+evening"],
      ["asleep", "home", "visit", "visit", "evening", "evening"],
    ]);
  });
  test("A then B, and in turn", () => {
    const eve = ctx({ phase: "night", rising: false });
    assert.deepEqual([0, 1, 2].map((n) => I.planOf(eve, { n: { night: n } })), ["ready", "bells", "bells"]);
    const no29 = ctx({ part: "lead", phase: "dusk", rising: false, lastPhase: "dusk" });
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(no29, { n: { dusk: n } })), ["light", "march", "light", "march"]);
    const no31 = ctx({ phase: "dusk", rising: false, lastPhase: "dusk" });
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(no31, { n: { dusk: n } })), ["newfire", "ready", "bells", "bells"]);
  });
  test("the first foot once on 1 January", () => {
    for (const [phase, rising] of PHASES.slice(0, 4)) {
      assert.equal(I.planOf(ctx({ dayIndex: 1, phase, rising }), {}), "foot");
      assert.equal(I.planOf(ctx({ dayIndex: 1, phase, rising }), { foot: true }), "visit");
    }
  });
});

describe("what the date remembers", () => {
  test("the hearth by day and part", () => {
    const at = (d, phase, rising, scene) => I.hearthOf(ctx({ ...d, phase, rising }), scene);
    for (const d of [DAYS[0][1], DAYS[1][1]]) assert.equal(at(d, "morning", true, "home"), "old");
    assert.equal(at({}, "night", true, "asleep"), "old");
    assert.equal(at({}, "dawn", true, "home"), "old");
    assert.equal(at({}, "morning", true, "sweep"), "ash");
    assert.equal(at({}, "afternoon", false, "ashes"), "ash");
    assert.equal(at({}, "dusk", false, "newfire"), "laid4");
    assert.equal(at({}, "night", false, "ready"), "fire");
    assert.equal(at({}, "morning", true, "bells"), "fire");
    for (const d of [DAYS[3][1], DAYS[4][1]]) assert.equal(at(d, "morning", true, "visit"), "fire");
  });
  test("the dust and the table", () => {
    const d = (day, phase = "morning") => I.dustOf(ctx({ ...day, phase }), "home");
    assert.deepEqual([d(DAYS[0][1]), d(DAYS[1][1]), d({}), d({}, "afternoon"), d(DAYS[3][1])], [1, 2, 2, 0, 0]);
    assert.equal(I.dustOf(ctx({ phase: "dusk" }), "sweep"), 2);
    const food = (o, st) => I.foodOf(ctx(o), st).length;
    assert.equal(food({ dayIndex: 1 }, {}), 0);
    assert.equal(food({ dayIndex: 1 }, { foot: true }), 3);
    assert.equal(food({ dayIndex: 1, phase: "dusk" }, {}), 3);
    assert.equal(food({ dayIndex: 2 }, {}), 3);
    assert.equal(food({}, {}), 0);
  });
});

describe("the weather and the art", () => {
  test("outdoor dress by weather; Hot is 25 degrees", () => {
    const W = (o) => I.hgWeather(ctx(o));
    assert.equal(I.dressOf("girl", W({ family: "rain" })), "girlHood");
    assert.equal(I.dressOf("ff", W({ family: "rain" })), "ffWet");
    assert.equal(I.dressOf("ff", W({ temperature: 25 })), "ffHot");
    assert.equal(W({ temperature: 24 }).hot, false);
    // frost in the window shows with the snow too
    assert.equal(I.houseLook(W({ family: "snow", band: "freezing" }), false), "snowFrost");
  });
  test("every sheet has every pose, faces have eyes, and the first-footer's hair is black with no hat", () => {
    const n = Object.keys(I.HG_POSES).length;
    for (const [name, m] of Object.entries(I.HG_MADE)) {
      assert.equal(m.rows.length, n, name);
      assert.ok(m.rows[0].some((r) => r.includes("k")), `${name} has eyes`);
    }
    const L = I.HG_LOOKS.ff;
    assert.equal(L.hair, "K");
    assert.ok(!L.cap && !L.hood && !L.bobble);
    assert.ok(!I.HG_LOOKS.ffWet.hood);
  });
});
