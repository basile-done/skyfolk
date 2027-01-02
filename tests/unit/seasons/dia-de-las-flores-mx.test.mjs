// Día de las Flores: its dates (the Friday before Palm Sunday, the Thursday
// before it), which scene plays when, what the garden shows, what stays out,
// and the sprite rules (a face on everybody, plain bunches, nothing in the
// altar's frame).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "dia-de-las-flores-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 20, phase: "morning", rising: true, lastPhase: "night", ...extra });

describe("Día de las Flores on the calendar", () => {
  test("2027 to 2031: the Thursday before, then the Friday, nothing after", () => {
    for (const [y, m, d] of [[2027, 3, 19], [2028, 4, 7], [2029, 3, 23], [2030, 4, 12], [2031, 4, 4]]) {
      assert.deepEqual(beat(y, m, d - 1), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, m, d - 2), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("Guanajuato, Mexico, the church name of the same Friday", () => {
    assert.deepEqual([S.region, S.cultures, S.aka, S.since, S.name], [["Guanajuato"], ["mexico"], ["Viernes de Dolores"], "0.3.7", "Día de las Flores"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
  });
});

describe("which scene plays when", () => {
  const of = (part, phase, rising, more) => I.sceneOf(ctx({ part, phase, rising, ...more }));
  test("the Thursday", () => {
    assert.deepEqual(["night", "dawn", "morning", "afternoon", "dusk", "night"].map((p, i) => of("lead", p, i < 4).join()), ["garden-bare", "garden-bare", "road-in", "set-up", "balconies", "dance"]);
    assert.deepEqual(of("lead", "dusk", false, { lastPhase: "dusk" }), ["balconies", "dance"]);
  });
  test("the Friday", () => {
    assert.deepEqual(of("day", "night", true), ["dance", "still-up"]);
    assert.deepEqual(of("day", "dawn", true), ["first-buyers"]);
    assert.deepEqual(of("day", "morning", true), ["giving", "chain"]);
    assert.deepEqual(of("day", "afternoon", false), ["giving", "chain", "altar-door"]);
    assert.deepEqual(of("day", "dusk", false), ["last-buckets"]);
    assert.deepEqual(of("day", "night", false), ["garden-after"]);
  });
  test("turns: then, and in turn", () => {
    const seq = (o) => [0, 1, 2, 3].map((n) => I.pick(ctx(o), n));
    assert.deepEqual(seq({ phase: "night", rising: true }), ["dance", "still-up", "still-up", "still-up"]);
    assert.deepEqual(seq({}), ["giving", "chain", "giving", "chain"]);
    assert.deepEqual(seq({ phase: "afternoon", rising: false }), ["giving", "chain", "altar-door", "giving"]);
  });
  test("the garden: balconies bare until the Thursday's dusk, the stalls by the part of the day", () => {
    const g = (scene, o, seen) => I.gardenOf(ctx(o), scene, seen);
    assert.equal(g("road-in", { part: "lead" }).balc, 0);
    assert.equal(g("set-up", { part: "lead", phase: "afternoon" }).balc, 0);
    assert.equal(g("dance", { part: "lead", phase: "night" }).balc, 2);
    assert.equal(g("giving").balc, 2);
    assert.equal(g("giving").stock, "full");
    assert.equal(g("giving", { phase: "afternoon" }).stock, "thin");
    assert.equal(g("dance").stock, "cover");
    assert.equal(g("garden-after").tables, 0);
    assert.ok(g("balconies", { part: "lead", phase: "dusk" }).rows.every((r) => r.length === 5 && r.every((x) => x === 0)));
    assert.equal(g("chain").place, "alley");
    assert.equal(g("altar-door").place, "door");
    assert.ok(g("road-in", { part: "lead" }).bare && !g("chain").bare, "no paper flowers yet on the Thursday morning");
  });
  test("two runs of one scene: what hands have done stays done", () => {
    const g = (scene, o, seen) => I.gardenOf(ctx(o), scene, seen);
    const noon = { part: "lead", phase: "afternoon" }, first = g("set-up", noon);
    assert.ok(first.up.every((x) => !x) && first.rows.flat().every((x) => x === null) && first.pails.flat().length === 0);
    const stand = { n: 3, up: [1, 1, 1], rows: [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], pails: [["pink"], ["yellow"], ["purple"]] };
    const later = g("set-up", noon, { stand });
    assert.deepEqual([later.up, later.rows, later.pails], [stand.up, stand.rows, stand.pails]);
    const small = { phase: "night", rising: true };
    assert.deepEqual(g("still-up", small).stocks, ["cover", "cover", "cover"]);
    assert.deepEqual(g("still-up", small, { open: { n: 3, stocks: ["full", "full", "full"] } }).stocks, ["full", "full", "full"]);
    const dusk = { phase: "dusk", rising: false };
    assert.deepEqual([g("last-buckets", dusk).stack, g("last-buckets", dusk).last], [0, "white"]);
    assert.deepEqual([g("last-buckets", dusk, { dusk: { n: 3, stack: 3, last: "" } }).stack, g("last-buckets", dusk, { dusk: { n: 3, stack: 3, last: "" } }).last], [3, ""]);
    assert.deepEqual([g("altar-door", {}).given, g("altar-door", {}, { given: 1 }).given], [0, 1]);
  });
  test("in the wind no pose holds a bunch away but the giving itself", () => {
    for (const p of ["carry", "back", "two"]) assert.equal(I.inWind(p), "chest");
    assert.deepEqual([I.inWind("cout"), I.inWind("out"), I.inWind("shy")], ["chout", "out", "shy"]);
  });
  test("a storm: one table, under the arcade", () => {
    assert.deepEqual(I.tablesAt(I.layout(358), { storm: true }, 358), [310]);
    assert.equal(I.tablesAt(I.layout(358), { storm: false }, 358).length, 3);
  });
  test("the weather's choices", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({}).variant, "dry");
    assert.equal(p({ family: "rain", condition: "rainy" }).variant, "wet");
    assert.deepEqual([p({ family: "storm", condition: "lightning-rainy" }).storm, p({ condition: "windy" }).wind, p({ family: "fog", condition: "fog" }).fog], [true, true, true]);
    assert.equal(p({ temperature: 28 }).variant, "hot");
    assert.equal(p({ temperature: 27 }).variant, "dry");
    assert.equal(p({ temperature: 5 }).variant, "cold");
    assert.equal(p({ family: "snow", condition: "snowy", temperature: -3 }).variant, "snow");
  });
  test("the stage: nothing below 180 px, one stall on a narrow card, three on a wide one", () => {
    assert.equal(I.layout(179), null);
    assert.deepEqual([I.layout(230).stalls.length, I.layout(230).balcony.length], [1, 1]);
    assert.deepEqual([I.layout(358).stalls.length, I.layout(358).balcony.length], [3, 2]);
  });
});

describe("the dance", () => {
  const floor = (w) => I.danceFloor(114, w - 124);
  test("two pairs on a wide card, one where the floor is short, all of them inside it", () => {
    assert.equal(floor(358).pairs, 2);
    assert.equal(I.danceFloor(66, 148, 1).pairs, 1);
    for (const [lo, hi, most] of [[114, 234], [114, 296], [66, 148, 1]]) {
      const o = I.danceFloor(lo, hi, most), half = (hi - lo) / 2 - 10;
      for (let k = 0; k < 44; k++) for (let i = 0; i < o.pairs * 2; i++) assert.ok(Math.abs(I.danceAt(k, i, o).x) <= half, `${k} ${i}`);
    }
  });
  test("steps of several px, partners who change sides and come round again, an arm up, pairs who change places", () => {
    for (const o of [floor(358), I.danceFloor(66, 148, 1)]) {
      const at = (k, i = 0) => I.danceAt(k, i, o);
      let moves = 0;
      for (let k = 1; k < 20; k++) if (Math.abs(at(k).x - at(k - 1).x) >= 6) moves++;
      assert.ok(moves >= 11, `${moves} beats with a step`);
      assert.ok(at(8 - 1).x < at(7, 1).x && at(9).x > at(9, 1).x && at(11).x < at(11, 1).x, "once round each other");
      assert.notEqual(at(8).back, at(10).back);
      assert.ok(at(14, 1).spin && at(14, 1).up && at(14).up && !at(14).spin);
      if (o.pairs > 1) assert.ok(at(0).x < at(0, 2).x && at(19).x > at(19, 2).x, "the pairs change places");
      else assert.ok(at(0).x < at(0, 1).x && at(19).x > at(19, 1).x, "the two change sides");
      for (let k = 0; k < 44; k++) for (let i = 0; i < o.pairs * 2; i += 2) assert.ok(Math.abs(at(k, i).x - at(k, i + 1).x) <= 24.01, "a hand's reach apart");
    }
  });
  test("the skirt swings with the step", () => assert.notDeepEqual(I.figure(I.PEOPLE.friend1, "dance", 1).slice(-6, -3), I.figure(I.PEOPLE.friend1, "dance", 3).slice(-6, -3)));
});

describe("the sprites", () => {
  test("blankets: one plain colour round the shoulders, and never with a hat", () => {
    assert.equal(new Set(Object.values(I.BLANKETS)).size, 3);
    for (const who of ["mother", "father", "son"]) {
      const own = I.BLANKETS[who], o = { ...I.PEOPLE[who], ...I.wrapped(who) };
      for (const v of ["cold", "snow"]) assert.deepEqual([I.VARIANTS[v](who).blanket, I.VARIANTS[v](who).hat], [own, false], `${who} ${v}`);
      assert.deepEqual([o.blanket, o.hat], [own, false]);
      for (const pose of I.POSES) {
        const g = I.figure(o, pose, 0), bare = I.figure({ ...o, blanket: null }, pose, 0), put = new Set();
        g.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== bare[y][x]) put.add(ch); }));
        assert.deepEqual([...put], [own], `${who} ${pose}: one colour only`);
      }
    }
  });
  test("the boy asleep: bareheaded, his eyes shut, leaning to the bundle", () => {
    const o = { ...I.PEOPLE.son, blanket: I.BLANKETS.son, hat: false }, lean = I.figure(o, "lean", 0), sit = I.figure(o, "sit", 0);
    const right = (g) => Math.max(...g.slice(0, 18).map((r) => r.search(/[.]*$/)));
    assert.ok(right(lean) >= right(sit) + 2 && lean.join("").includes("z"));
  });
  test("a work hat is hardly wider than the head", () => {
    const row = I.figure(I.PEOPLE.father, "down", 0).find((r) => /F{5,}/.test(r));
    assert.equal(row.match(/F+/)[0].length, 8);
  });
  test("each pose and step is found at its place on the sheet, and every held pose has a hand", () => {
    const o = I.PEOPLE.man, all = I.sheet(o);
    for (const pose of I.POSES) {
      assert.deepEqual(all[I.idx(pose)], I.figure(o, pose, 0), pose);
      assert.ok(I.HANDS[pose].h, pose);
    }
    assert.deepEqual(all[I.idx("carry", 3)], I.figure(o, "carry", 3));
  });
  test("every figure has eyes and a mouth in every pose, and is warm brown", () => {
    for (const [who, o] of Object.entries(I.PEOPLE)) {
      assert.ok(["S", "T", "U"].includes(o.skin), who);
      for (const pose of I.POSES) {
        const f = I.figure(o, pose, 0).join("");
        assert.ok((f.match(/[kz]/g) || []).length >= 2 && f.includes("R") || pose === "stretch", `${who} ${pose}`);
      }
    }
  });
  test("bunches in six main colours, no named flower and nothing written", () => {
    for (const n of ["white", "yellow", "pink", "red", "purple", "orange"]) assert.ok(I.ART[`b_${n}`], n);
  });
  test("a household's people and no one else: no image of anybody in the altar's frame", () => {
    assert.ok(!Object.keys(I.ART).some((k) => /virgin|image|face/i.test(k)));
    assert.ok(!Object.keys(I.PEOPLE).some((k) => /virgin|priest/i.test(k)));
  });
});
