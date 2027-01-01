// Udatul Ionilor: 7 January only; which sequence plays when; whose turn; the
// weather; the stage on a card; the sprite rules (no robe, the flag's order,
// boots only, the hands of the two lads).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "udatul-ionilor-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 1, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Udatul Ionilor on the calendar", () => {
  test("7 January, 2027 to 2031", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual(beat(y, 1, 7), [ID, "day", 0]);
      assert.equal(beat(y, 1, 6), null);
      assert.equal(beat(y, 1, 8), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures, S.aka, S.version || 1], ["Udatul Ionilor", "0.3.7", ["Transilvania"], ["romania"], undefined, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  const turns = (o, n = 4) => Array.from({ length: n }, (_, i) => I.planOf(ctx(o), {}, i).scene);
  test("the scenario's table", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["stream"], ["dress-up"], ["dress-up", "procession"], ["wetting", "procession"], ["dance"], ["stream"]]);
    assert.deepEqual(turns({}), ["wetting", "procession", "wetting", "procession"]);
    assert.deepEqual(turns({ phase: "morning", rising: true }), ["dress-up", "procession", "procession", "procession"]);
  });
  test("the three Ions in turn", () => {
    assert.deepEqual([0, 1, 2, 3].map((ion) => I.planOf(ctx(), { ion }).ion), ["stout", "young", "ioana", "stout"]);
  });
  test("the walk of a narrow dashboard by the time of day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).walk), ["fox", "horse", "lads", "lift", "lads", "fox"]);
  });
  test("boot prints: none in the small hours, few in the afternoon, many later", () => {
    const n = CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).prints);
    assert.equal(n[0], 0);
    assert.ok(n[3] > 0 && n[3] < n[4] && n[4] === n[5]);
  });
  test("the weather", () => {
    const p = (o, st) => I.planOf(ctx(o), st);
    assert.equal(p({ band: "freezing", temperature: -9 }).breaks, true);
    assert.equal(p({ band: "freezing", temperature: -9 }, { broken: true }).breaks, false);
    assert.equal(p({ temperature: 8, band: "cool" }).mild, true);
    assert.equal(p({ temperature: 9, band: "cool" }).ice, false);
    assert.equal(p({ temperature: 25, band: "warm" }).hot, true);
    assert.equal(p({ temperature: 24, band: "warm" }).hot, false);
    assert.deepEqual([p({ family: "storm" }).storm, p({ family: "exceptional" }).storm, p({ family: "storm" }).rain], [true, true, true]);
    assert.equal(p({ family: "snow" }).view, "snow");
    assert.equal(p({ condition: "windy" }).beast, "w");
  });
  test("the stage on a card", () => {
    assert.equal(I.stageOn(190), null);
    assert.deepEqual([I.stageOn(230).wide, I.stageOn(230).riders], [false, []]);
    assert.equal(I.stageOn(374).riders.length, 2);
  });
});

describe("the pictures", () => {
  const col = (rows, ch) => rows.flatMap((r) => [...r].map((c, x) => (c === ch ? x : -1)).filter((x) => x >= 0));
  test("the flag: blue, yellow, red in vertical bands, from the pole, both ways", () => {
    for (const dir of [1, -1]) for (const wind of [false, true]) {
      const rows = I.uiRider({ coat: "brown", dir, step: 0, wind }).slice(0, 10);
      const mean = (ch) => { const x = col(rows, ch); return x.reduce((s, v) => s + v, 0) / x.length; };
      assert.ok(mean("u") < mean("y") && mean("y") < mean("r"), `${dir} ${wind}`);
    }
  });
  test("boots only: the water never rises above three rows", () => {
    for (const ion of I.IONS) for (const f of ["in", "stampL", "stampR"]) {
      const rows = I.uiGroup(ion, f);
      const top = rows.findIndex((r) => /[123]/.test(r));
      assert.ok(top >= rows.length - 4, `${ion} ${f}: water from row ${top} of ${rows.length}`);
    }
  });
  test("the sole is under the water too", () => {
    for (const ion of I.IONS) assert.ok(/[123]/.test(I.uiGroup(ion, "in").at(-2)), ion);
  });
  test("the lads stay dry shod beside a wet Ion", () => {
    const boots = (rows) => rows.join("").split("q").length - 1;
    assert.equal(boots(I.uiGroup("stout", "set", { wet: 1 })), boots(I.uiGroup("stout", "pairA", { wet: 1 })));
    assert.ok(I.uiGroup("stout", "set", { wet: 1 }).every((r) => !/q/.test(r.slice(0, 38)) && !/q/.test(r.slice(60))));
  });
  test("no snow on a hat", () => {
    for (const who of Object.keys(I.WHO)) {
      const rows = I.uiFig(who, I.POSES.stand, { snow: 1 }), head = rows.slice(0, who === "boy" || who === "lass" ? 19 : 12);
      assert.ok(head.every((r) => !r.includes("M")), who);
    }
  });
  test("the lowered ox keeps its horns, lower down", () => {
    const top = (rows) => Math.max(...rows.map((r, y) => (r.includes("x") ? y : 0)));
    assert.ok(top(I.uiOxen({ low: 1 })) > top(I.uiOxen({})));
  });
  test("the stream's bank is clear of the water for the left lad", () => {
    for (const w of [230, 300, 374, 500]) { const s = I.stageOn(w); assert.ok(s.bank - 30 - 8 >= s.su + 22 && s.bank + 30 < w, `${w}`); }
  });
  test("every pose and frame is drawn, the same size for all", () => {
    for (const who of Object.keys(I.WHO)) {
      const a = I.uiFig(who, I.POSES.stand);
      for (const n of I.NAMES) assert.equal(I.uiFig(who, I.POSES[n]).length, a.length, `${who} ${n}`);
    }
    for (const ion of I.IONS) for (const f of I.FRAMES) assert.ok(I.uiGroup(ion, f).join("").includes("s"));
  });
});
