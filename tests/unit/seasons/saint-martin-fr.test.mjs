// La Saint-Martin: 9 and 10 November; which scene plays in which time of day,
// what the weather changes, the stage on a card, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "saint-martin-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 7, phase: "dusk", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (part) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ part, phase, rising })).join("+"));

describe("La Saint-Martin on the calendar", () => {
  test("2027 to 2031: the lead day on the 9th, the day on the 10th, nothing after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 8), null);
      assert.deepEqual(beat(y, 11, 9), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 11, 10), [ID, "day", 0]);
      assert.equal(beat(y, 11, 11), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.aka, S.since, S.version, S.cultures, S.region], ["La Saint-Martin", ["Sint-Maarten"], "0.3.4", 2, ["france"], ["Hauts-de-France"]]);
  });
});

describe("the story", () => {
  test("the lead day: beets, carve, sill", () => assert.deepEqual(scenes("lead"), ["beets", "beets", "carve", "carve", "sill", "sill"]));
  test("the day: sill, show, then search and buns in turn", () => {
    assert.deepEqual(scenes("day"), ["sill", "show", "show", "show", "search+buns", "search+buns"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(ctx(), n).scene), ["search", "buns", "search", "buns"]);
  });
  test("the carving starts with a whole beet in the morning, a hollow one in the afternoon", () => {
    assert.equal(I.planOf(ctx({ part: "lead", phase: "morning", rising: true })).from, 0);
    assert.equal(I.planOf(ctx({ part: "lead", phase: "afternoon" })).from, 4);
  });
  test("weather: the upper row wins, freezing and hot add; a storm has no dune and an open door", () => {
    const wear = (o) => I.planOf(ctx(o)).wear;
    assert.equal(wear({ family: "rain", condition: "rainy" }), "rain-");
    assert.equal(wear({ family: "clear", condition: "windy" }), "wind-");
    assert.equal(wear({ family: "snow", condition: "snowy", band: "freezing" }), "snow-cold");
    assert.equal(wear({ band: "hot" }), "-hot");
    assert.equal(wear({ band: "warm", temperature: 25 }), "-hot");
    assert.equal(wear({ family: "storm", condition: "lightning-rainy" }), "rain-");
    const storm = I.planOf(ctx({ family: "storm", condition: "lightning-rainy" }));
    assert.deepEqual([storm.scene, storm.door], ["buns", true]);
    assert.equal(I.planOf(ctx({ family: "fog", condition: "fog" })).fog, true);
  });
  test("indoors (the table, the sill, the show) nothing is worn for the weather but the heat", () => {
    const o = { family: "rain", condition: "rainy", band: "freezing" };
    for (const [part, phase] of [["lead", "morning"], ["lead", "dusk"], ["day", "morning"]]) assert.equal(I.planOf(ctx({ ...o, part, phase })).wear, "-");
  });
});

describe("the stage", () => {
  test("no card under 200 px; two children and a lower dune under 260; four from there, one body width apart", () => {
    assert.equal(I.stageOn(199), null);
    assert.deepEqual([I.stageOn(230).n, I.stageOn(230).tall], [2, 24]);
    for (const w of [260, 366, 500, 900]) {
      const at = I.stageOn(w);
      assert.equal(at.n, 4);
      assert.equal(at.crest, Math.round((w * 2) / 3));
      assert.ok(at.slots.every((x, i) => i === 0 || at.slots[i - 1] - x >= 30), String(at.slots));
    }
  });
  test("the dune hides the donkey until it comes up", () => assert.ok(I.duneHeight(33) >= 28));
});

describe("sprites", () => {
  test("every person has eyes and a mouth in every plain pose; no umbrella art", () => {
    for (const key of ["girl", "tall", "small", "specs", "gran", "neighbour", "sleeper"]) {
      for (const f of I.ART[`${key}-`].frames) {
        const all = f.join("");
        assert.ok(all.includes("k"), key);
        assert.ok(all.includes("m"), key);
      }
    }
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/i.test(k)));
  });
  test("the lantern is a beet: never orange, a star, two eyes and a mouth", () => {
    const lit = I.beetRows("lit");
    assert.ok(lit.join("").includes("F"));
    assert.equal(new Set([0, 1, 2, 3].map((i) => I.beetRows("dark", i).join())).size, 4);
    assert.equal(new Set([0, 1, 2, 3].map((i) => I.beetRows("lit", i).join())).size, 4);
    assert.deepEqual(["girl", "tall", "small", "specs"].map((k) => I.PEOPLE[k].face), [0, 1, 2, 3]);
    assert.ok(lit[0].length >= 12, "a child's head and a half wide");
  });
  test("every lit opening is edged dark, so that it reads on the pale beet", () => {
    for (let face = 0; face < 4; face++) {
      const r = I.beetRows("lit", face);
      r.forEach((row, y) => [...row].forEach((c, x) => {
        if (c === "F") for (const n of [row[x - 1], row[x + 1], r[y - 1]?.[x], r[y + 1]?.[x]]) assert.ok("Fx".includes(n), `face ${face} at ${x},${y}: ${n}`);
      }));
    }
  });
  test("freezing: a scarf under the chin, the mouth free", () => {
    for (const key of ["girl", "tall", "small", "specs"]) {
      const rows = I.ART[`${key}-cold`].frames[I.K.plain];
      const mouth = rows.findIndex((r) => r.includes("m")), scarf = rows.findIndex((r) => r.includes("f"));
      assert.ok(mouth >= 0 && scarf > mouth, key);
    }
  });
  test("the donkey is one animal in every pose", () => {
    for (const pose of I.DONKEY) {
      const r = I.donkeyRows(pose, {}), seen = new Set();
      const solid = [];
      r.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") solid.push([x, y]); }));
      const todo = [solid[0]];
      while (todo.length) {
        const [x, y] = todo.pop(), key = `${x},${y}`;
        if (seen.has(key) || (r[y]?.[x] ?? ".") === ".") continue;
        seen.add(key);
        for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) todo.push([x + i, y + j]);
      }
      assert.equal(seen.size, solid.length, pose);
    }
  });
  test("the hot coats are open and the rain coats yellow", () => {
    assert.ok(I.ART["tallrain-"].frames[0].join("").includes("Y"));
    assert.ok(I.ART["tall-hot"].frames[0].join("").includes("w"));
  });
});
