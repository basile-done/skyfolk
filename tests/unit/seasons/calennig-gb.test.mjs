// Calennig: 1 January in Wales, dawn and morning only; which scene plays, the
// doors in turn, every third sequence the wall, the weather's choices, the
// stage by card width, the apple in the smallest's sheets.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "calennig-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cold", temperature: 4, phase: "morning", ...extra });

describe("Calennig on the calendar", () => {
  test("2027 to 2031: 1 January alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y - 1, 12, 31), null);
      assert.deepEqual(beat(y, 1, 1), [ID, "day", 0]);
      assert.equal(beat(y, 1, 2), null);
    }
  });
  test("nothing in the afternoon, at dusk, at night or in the small hours", () => {
    assert.deepEqual(S.parts.day.phases, ["dawn", "morning"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    for (const phase of ["afternoon", "dusk", "night"]) assert.equal(I.planOf(ctx({ phase })).scene, null, phase);
  });
  test("its facts", () => {
    assert.deepEqual([S.name, S.aka, S.since, S.version, S.cultures, S.region], ["Calennig", ["Hel Calennig"], "0.3.4", 2, ["uk"], ["Wales"]]);
  });
});

describe("the story", () => {
  test("dawn sets out; the morning's doors in turn, every third sequence the wall", () => {
    assert.deepEqual(I.sceneOf(ctx({ phase: "dawn" })), ["setout"]);
    assert.deepEqual(I.sceneOf(ctx()), ["round", "share"]);
    const st = {}, seen = [];
    for (let i = 0; i < 6; i++) {
      const t = I.turnOf("morning", st);
      seen.push(t.door || t.scene);
      st.n = (st.n || 0) + 1;
      if (t.scene === "round") st.doors = (st.doors || 0) + 1;
    }
    assert.deepEqual(seen, ["blue", "green", "share", "blue", "green", "share"]);
  });
  test("weather: hoods, storm close, snow and wind on the sprig, coats off from 25 degrees", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ family: "rain", condition: "rainy" }).dress, "hood");
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.dress, storm.storm, storm.gap < p({}).gap], ["hood", true, true]);
    assert.equal(p({ condition: "windy" }).dress, "wind");
    assert.equal(p({ condition: "windy" }).apple, "wind");
    assert.equal(p({ family: "snow" }).apple, "snow");
    assert.equal(p({ temperature: 24.9 }).dress, "");
    assert.equal(p({ temperature: 25 }).dress, "hot");
    assert.equal(p({ band: "freezing" }).freezing, true);
    assert.equal(p({ family: "fog" }).fog, true);
  });
  test("the stage: the cottage from 240 px, a door frame from 170, none below", () => {
    assert.deepEqual([169, 170, 239, 240].map(I.stageOf), [null, "frame", "frame", "house"]);
  });
});

describe("the pictures", () => {
  test("every sheet of a figure has one size", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const sizes = new Set(a.frames.map((f) => `${f[0].length}x${f.length}`));
      assert.equal(sizes.size, 1, name);
    }
  });
  test("the gift over the smallest: the leaning hand meets the second child's, in every weather", () => {
    const sb = I.shoulder(I.BIGS.farmer, 32), W = I.ART.farmer.frames[0][0].length / 2 - 1;
    assert.deepEqual(I.LEANS.map((l) => l.lean), [...I.LEANS.map((l) => l.lean)].sort((a, b) => a - b));
    for (const who of ["farmer", "woman"]) for (let i = 0; i < I.LEANS.length; i++) {
      const [dx, dy] = I.LEANS[i].hand, frame = I.ART[who].frames[I.BF.lean1 + i];
      assert.equal(frame[sb + dy + 1][W * 2 / 2 + dx + 1], "s", `${who} lean ${i + 1}`);
    }
    // on the card: the smallest at 0, the taker a gap behind, the giver at 32
    const last = I.LEANS.at(-1).hand, from = 32 - (2 * last[0] + 2);
    for (const [gap, dx] of [[26, I.TAKE.dx], [22, I.TAKE.near]]) assert.ok(Math.abs(from - (-gap + 2 * dx + 2)) <= 2, `gap ${gap}`);
  });
  test("the smallest holds the apple in every standing and walking frame; no umbrella anywhere", () => {
    for (const apple of ["plain", "snow", "wind"]) {
      const sheet = I.ART[`smallest_${apple}`].frames;
      for (const i of [0, 1, 2, 3, I.F.stand, I.F.sing, I.F.high, I.F.low]) assert.ok(sheet[i].join("").split("r").length > 12, `${apple} ${i}`);
    }
    assert.ok(!I.ART.smallest_none.frames[I.F.stand].join("").includes("rwraa"));
    assert.ok(!Object.keys(I.ART).some((n) => /umbrella/.test(n)));
  });
});
