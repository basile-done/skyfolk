// Pinksterbruidjes: Whit Sunday and the two days before, which scene plays
// when, the weather's choices, the stage on a card and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "pinksterbruidjes-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 17, phase: "morning", rising: true, noon: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const now = (c) => { const p = I.plan(c); return p.scene; };

describe("Pinksterbruidjes on the calendar", () => {
  test("Whit Sunday 2027 to 2031 with the two days before and none after", () => {
    for (const [y, m, d] of [[2027, 5, 16], [2028, 6, 4], [2029, 5, 20], [2030, 6, 9], [2031, 6, 1]]) {
      const on = (k) => { const b = T.resolveDate(T.DAY.num(y, m, d) + k, [S]); return b && [b.part, b.dayIndex]; };
      assert.deepEqual([on(-3), on(-2), on(-1), on(0), on(1)], [null, ["lead", 0], ["lead", 1], ["day", 0], null], `${y}`);
    }
    assert.deepEqual(beat(2027, 5, 14), [ID, "lead", 0]);
    assert.equal(beat(2027, 5, 13), null);
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.since, S.version, S.cultures, S.region], ["Pinksterbruidjes", "0.3.4", 2, ["netherlands"], ["Overijssel"]]);
  });
});

describe("the story", () => {
  const at = (extra) => CELLS.map(([phase, rising]) => now(ctx({ phase, rising, ...extra })));
  test("Friday: waiting until dusk, then the binding", () => {
    assert.deepEqual(at({ part: "lead", dayIndex: 0 }), ["waiting", "waiting", "waiting", "waiting", "bind", "bind"]);
  });
  test("Saturday: the rehearsal in the morning, else ready", () => {
    assert.deepEqual(at({ part: "lead", dayIndex: 1 }), ["ready", "ready", "practice", "ready", "ready", "ready"]);
  });
  test("Sunday: ready, flowers, street, row and square, crown", () => {
    assert.deepEqual(at({}), ["ready", "flowers", "street", "square", "crown", "crown"]);
    const noon = I.plan(ctx({ phase: "afternoon", rising: false, noon: true }));
    assert.deepEqual([noon.opener, noon.scene, noon.turns], ["row", "square", false], "in the hour after noon the row once, then the square");
    const later = I.plan(ctx({ phase: "afternoon", rising: false }));
    assert.deepEqual([later.opener, later.scene, later.turns], ["row", "square", true], "later the two by turns");
  });
  test("the arches: bare before Friday dusk, green from then, with flowers on Sunday", () => {
    const a = (o) => I.plan(ctx(o)).arches;
    assert.equal(a({ part: "lead", dayIndex: 0, phase: "afternoon", rising: false }), "bare");
    assert.equal(a({ part: "lead", dayIndex: 0, phase: "dusk", rising: false }), "green");
    assert.equal(a({ part: "lead", dayIndex: 1 }), "green");
    assert.equal(a({}), "flowers");
  });
  test("the hall window: blue by day, dark at night, an even pale grey in fog", () => {
    const pane = (o) => I.plan(ctx({ part: "lead", ...o })).pane;
    assert.deepEqual([pane({}), pane({ phase: "dusk" }), pane({ phase: "night" }), pane({ family: "fog", phase: "night" })], ["v", "O", "N", "g"]);
  });
  test("the hall window: blue by day, dark at night, an even pale grey in fog", () => {
    const pane = (o) => I.plan(ctx({ part: "lead", ...o })).pane;
    assert.deepEqual([pane({}), pane({ phase: "dusk" }), pane({ phase: "night" }), pane({ family: "fog", phase: "night" })], ["v", "O", "N", "g"]);
  });
  test("the hall window: blue by day, dark at night, an even pale grey in fog", () => {
    const pane = (o) => I.plan(ctx({ part: "lead", ...o })).pane;
    assert.deepEqual([pane({}), pane({ phase: "dusk" }), pane({ phase: "night" }), pane({ family: "fog", phase: "night" })], ["v", "O", "N", "g"]);
  });
  test("weather: ponchos in rain, nobody dances in a storm, capes in the cold, breath, fog, wind, shade", () => {
    const p = (o) => I.plan(ctx(o));
    const rain = p({ family: "rain", condition: "rainy", band: "cold" });
    assert.deepEqual([rain.rain, rain.storm, rain.cape], [true, false, false]);
    assert.deepEqual([p({ family: "storm", condition: "lightning-rainy" }).storm, p({ family: "storm" }).rain], [true, true]);
    assert.equal(p({ band: "cold", temperature: 4 }).cape, true);
    assert.deepEqual([p({ band: "freezing" }).cape, p({ band: "freezing" }).breath], [true, true]);
    assert.deepEqual([p({ family: "snow" }).snow, p({ family: "snow" }).cape], [true, true]);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.equal(p({ temperature: 25 }).hot, true);
  });
  test("the stage: six in the ring and a door from 260 px, a ring of four from 200 px, none below", () => {
    assert.equal(I.layout(99).kind, "none");
    for (const w of [100, 129]) assert.deepEqual([I.layout(w).n, I.layout(w).door], [4, null]);
    for (const w of [130, 179, 300]) {
      const l = I.layout(w);
      assert.equal(l.n, 6);
      assert.ok(l.door > l.cx + l.rx && l.door <= w - 10, `${w}: the door at the end, the ring clear of it`);
    }
  });
  test("at rest no girl of a ring stands straight behind another", () => {
    for (const n of [4, 6]) {
      const x = Array.from({ length: n }, (_, k) => 30 * Math.cos(I.ringStart(n) + k * 2 * Math.PI / n)).sort((a, b) => a - b);
      assert.ok(x.every((v, i) => !i || v - x[i - 1] >= 7), `a ring of ${n}: ${x.map(Math.round)}`);
    }
  });
});

describe("the sprites", () => {
  test("six girls with hair of their own, the Rosa in a long dress with a lace edge", () => {
    assert.equal(I.GIRLS.length, 6);
    assert.equal(new Set(I.GIRLS.map((g) => g.hair + g.style)).size, 6);
    const rosa = I.girlRows(I.ROSA, "front"), girl = I.girlRows(I.GIRLS[0], "front");
    assert.match(rosa.at(-1), /ngngng|gngngn/);
    assert.ok(girl.at(-1).includes("k") && !rosa.at(-1).includes("k"), "her dress hides her shoes");
  });
  test("capes: white in snow, tan in the cold", () => {
    const cape = (snow) => I.girlRows(I.GIRLS[0], "front", { cape: true, snow })[9];
    assert.ok(cape(true).includes("n") && !cape(true).includes("c"));
    assert.ok(cape(false).includes("c"));
  });
  test("capes: white in snow, tan in the cold", () => {
    const cape = (snow) => I.girlRows(I.GIRLS[0], "front", { cape: true, snow })[9];
    assert.ok(cape(true).includes("n") && !cape(true).includes("c"));
    assert.ok(cape(false).includes("c"));
  });
  test("capes: white in snow, tan in the cold", () => {
    const cape = (snow) => I.girlRows(I.GIRLS[0], "front", { cape: true, snow })[9];
    assert.ok(cape(true).includes("n") && !cape(true).includes("c"));
    assert.ok(cape(false).includes("c"));
  });
  test("flowers in every girl's hair; no veil, bouquet or groom", () => {
    for (const who of [...I.GIRLS, I.ROSA]) assert.match(I.girlRows(who, "front")[0], /r.y/);
    for (const k of Object.keys(I.ART)) assert.doesNotMatch(k, /veil|bouquet|groom|church/i);
  });
});
