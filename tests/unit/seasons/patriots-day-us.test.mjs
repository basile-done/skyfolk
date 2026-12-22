// Patriots' Day: the third Monday of April with one lead-up day, the scene by
// part and sun (sceneOf), what the weather changes, and the rules the art
// keeps (no weapon, no flag, the figures in long coats all alike).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "patriots-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, part: "day", dayIndex: 0, dark: false, ...o });
const SAMPLES = [[2027, 4, 19], [2028, 4, 17], [2029, 4, 16], [2030, 4, 15], [2031, 4, 21]];

describe("Patriots' Day on the calendar", () => {
  test("the third Monday of April, the Sunday before as the lead-up, nothing after (2027–2031)", () => {
    for (const [y, m, d] of SAMPLES) {
      assert.equal(new Date(Date.UTC(y, m - 1, d)).getUTCDay(), 1, `${y} is a Monday`);
      assert.equal(beat(y, m, d - 2), null, `${y}: Saturday`);
      assert.deepEqual(beat(y, m, d - 1), [ID, "lead", 0], `${y}: Sunday`);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}: Monday`);
      assert.equal(beat(y, m, d + 1), null, `${y}: Tuesday`);
    }
  });
  test("the facts: the USA calendar, regional in Massachusetts and Maine, other names, snow caps", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Massachusetts", "Maine"]);
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Patriots' Day");
  });
  test("through the card on its real dates (this show alone)", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-04-18"), [ID, "lead"]);
    assert.deepEqual(at("2027-04-19"), [ID, "day"]);
    assert.equal(at("2027-04-20"), null);
  });
});

describe("the scene of a sequence", () => {
  const at = (part, phase, rising) => I.sceneOf(ctx({ part, phase, rising }));
  test("the Sunday: a quiet church until noon, the parade in the afternoon, the lanterns from dusk", () => {
    assert.deepEqual(at("lead", "night", true), ["church"]);
    assert.deepEqual(at("lead", "dawn", true), ["church"]);
    assert.deepEqual(at("lead", "morning", true), ["church"]);
    assert.deepEqual(at("lead", "afternoon", false), ["sunday"]);
    assert.deepEqual(at("lead", "dusk", false), ["lanterns"]);
    assert.deepEqual(at("lead", "night", false), ["lanterns"]);
  });
  test("the Monday: the green before and at sunrise, the morning's three in turns, the runners, the lantern walk", () => {
    assert.deepEqual(at("day", "night", true), ["gathering"]);
    assert.deepEqual(at("day", "dawn", true), ["green"]);
    assert.deepEqual(at("day", "morning", true), ["rider", "breakfast", "parade"]);
    assert.deepEqual(at("day", "afternoon", false), ["runners"]);
    assert.deepEqual(at("day", "dusk", false), ["vigil"]);
    assert.deepEqual(at("day", "night", false), ["vigil"]);
  });
  test("every scene it can give is one of the named ten, each decoration is known", () => {
    for (const part of ["lead", "day"]) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [true, false, null]) {
      const c = ctx({ part, phase, rising });
      for (const s of I.sceneOf(c)) assert.ok(I.SCENES.includes(s), s);
      for (const d of I.decorsOf(c)) assert.match(d, /^(green|church|bridge|table|doors|cups|watch)$/);
    }
  });
});

describe("what the weather changes", () => {
  const w = (o) => I.weatherOf(ctx(o));
  test("umbrellas and splashes in rain and storms only", () => {
    for (const family of ["rain", "storm"]) assert.deepEqual([w({ family }).umbrellas, w({ family }).splash], [true, true], family);
    for (const family of ["clear", "cloudy", "snow", "fog"]) assert.equal(w({ family }).umbrellas, false, family);
  });
  test("frost on the green in a cold dawn, when freezing and in snow; breath in the cool and colder", () => {
    assert.equal(w({ band: "cold", phase: "dawn" }).frost, true);
    assert.equal(w({ band: "cold", phase: "afternoon" }).frost, false);
    assert.equal(w({ band: "freezing", phase: "afternoon" }).frost, true);
    assert.equal(w({ family: "snow" }).frost, true);
    assert.equal(w({ band: "mild", phase: "dawn" }).frost, false);
    for (const band of ["freezing", "cold", "cool"]) assert.equal(w({ band }).breath, true, band);
    for (const band of ["mild", "warm", "hot"]) assert.equal(w({ band }).breath, false, band);
  });
  test("heat: more cups held out; the sun only at a clear or partly clear dawn", () => {
    assert.deepEqual([w({ band: "hot" }).cups, w({ band: "hot" }).onlookers], [2, 4]);
    assert.deepEqual([w({}).cups, w({}).onlookers], [1, 3]);
    assert.equal(w({ phase: "dawn" }).sun, true);
    assert.equal(w({ phase: "dawn", family: "cloudy" }).sun, false);
    assert.equal(w({ phase: "morning" }).sun, false);
  });
});

describe("the art", () => {
  test("the crowd on the green: neighbours, then four figures in long coats at the far end, two looking each way, all the same sprite", () => {
    assert.ok(I.CROWD.length >= 6);
    assert.ok(Math.max(...I.CROWD.map((p) => p[1])) < Math.min(...I.FAR.map((p) => p[1])));
    assert.deepEqual([...new Set(I.FAR.map((p) => p[0]))], ["coat"], "the two sides are not told apart");
    assert.deepEqual(I.FAR.map((p) => p[3]), [false, false, true, true]);
    assert.ok(I.FAR.every((p) => p[1] + 24 <= I.CROWD_W));
  });
  test("the sizes of the sprites: walkers 10 × 18, the players, the rider, the runners, the lanterns side by side", () => {
    for (const f of [...I.FOLK.flat(), ...I.COAT]) assert.deepEqual([f.length, f[0].length], [18, 10]);
    for (const f of I.KID) assert.equal(f.length, 14);
    assert.equal(I.FIFER.length, 8);
    assert.equal(I.DRUMMER.length, 8);
    for (const f of I.RIDER) assert.deepEqual([f.length, f[0].length], [25, 32]);
    for (const r of I.RUNNERS) for (const f of r) assert.deepEqual([f.length, f[0].length], [17, 12]);
    assert.equal(I.LANTERN[0].length, 6);
    assert.equal(I.CHURCH.length, 2);
  });
  test("the riders' call: only its two frames carry the yellow call marks", () => {
    I.RIDER.forEach((f, i) => assert.equal(f.join("").includes("y"), i === 5 || i === 6, `frame ${i}`));
  });
  test("the runners carry no number: the singlet is one plain colour on every one", () => {
    for (const r of I.RUNNERS) for (const f of r) {
      const singlet = f.slice(5, 10).join("").replace(/[.sak]/g, "");
      assert.equal(new Set(singlet).size, 1, singlet);
    }
  });
  test("the church carries its plain cross", () => {
    const top = I.CHURCH[0].slice(0, 3);
    assert.ok(top.every((r) => r[8] === "l"));
    assert.equal(top[1].slice(7, 10), "lll");
  });
});

describe("the self-test", () => {
  test("a snowy dawn: the crowd on the green and a neighbour walking to it", () => {
    assert.equal(S.selftest.part, "day");
    assert.deepEqual(S.selftest.weather, { condition: "snowy", phase: "dawn" });
    assert.equal(S.selftest.decor.id, "green");
    assert.equal(S.selftest.actor.select, '[data-sf-actor="neighbour"]');
  });
});
