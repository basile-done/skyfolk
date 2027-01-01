// Ramazan Bayram (Romania, Dobrogea): the three days of the feast and no
// other, the scene of each day and time of day, two that take turns, what the
// date's record changes (the tray's gaps, the door, the small box), what the
// weather puts on people, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("ramazan-bayram-ro"), I = S.internals;
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, daysToDay: 0, family: "clear", condition: "sunny", band: "mild", temperature: 15, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const SAMPLE = { 2027: [3, 9], 2028: [2, 26], 2029: [2, 14], 2030: [2, 4], 2031: [1, 24] };

describe("Ramazan Bayram on the calendar", () => {
  test("three days from the research's dates, nothing before or after", () => {
    for (const [y, [m, d]] of Object.entries(SAMPLE)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveAll(n + k, [S])[0]; return b ? [b.part, b.dayIndex] : null; };
      assert.deepEqual([-1, 0, 1, 2, 3].map(at), [null, ["day", 0], ["day", 1], ["day", 2], null], y);
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Ramazan Bayram");
    assert.deepEqual(S.region, ["Dobrogea"]);
    assert.deepEqual(S.cultures, ["romania"]);
    assert.equal(S.since, "0.3.7");
    assert.equal(T.holidayKind(S), "regional");
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("Ramazan Bayram's story", () => {
  test("the scenario's table, the first of two opening", () => {
    const rows = [0, 1, 2].map((dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex, phase, rising })).join("+")));
    assert.deepEqual(rows, [
      ["window", "tray", "round", "round+kiss", "visit", "window"],
      ["window", "tray", "kiss", "visit+call", "visit", "window"],
      ["window", "tray", "call", "visit+kiss", "farewell", "window"],
    ]);
  });
  test("two take turns: A, B, A, B", () => {
    const c = ctx({ phase: "afternoon", rising: false });
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(c, { turn: { 3: n } }).scene), ["round", "kiss", "round", "kiss"]);
  });
  test("the tray: three gaps more each time, never fewer than half the pieces; full at dawn", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.planOf(ctx(), { helpings: n }).gaps), [0, 3, 6, 6, 6]);
    assert.equal(I.PIECES, I.DIAMONDS.length);
  });
  test("the grandmother's door first, then the neighbour's", () => {
    assert.deepEqual([0, 1, 2].map((n) => I.planOf(ctx(), { rounds: n }).door), ["A", "B", "A"]);
  });
  test("the small box only in the first kiss of the first day; on the table from that dusk", () => {
    const k = ctx({ phase: "afternoon", rising: false }), st = { turn: { 3: 1 } };
    assert.equal(I.planOf(k, st).box, true);
    assert.equal(I.planOf(k, { ...st, boxGiven: true }).box, false);
    assert.equal(I.planOf(ctx({ dayIndex: 1 }), {}).box, false);
    assert.equal(I.planOf(ctx({ phase: "morning" })).boxOnTable, false);
    assert.equal(I.planOf(ctx({ phase: "dusk", rising: false })).boxOnTable, true);
    assert.equal(I.planOf(ctx({ dayIndex: 2, phase: "afternoon" })).boxOnTable, true);
  });
  test("the walk that takes a scene's turn", () => {
    const walk = (dayIndex, phase, rising) => I.planOf(ctx({ dayIndex, phase, rising })).walk;
    assert.equal(walk(0, "morning", true), "round");
    assert.equal(walk(0, "afternoon", false), "round");
    assert.equal(walk(0, "dusk", false), "family");
    assert.equal(walk(1, "morning", true), "family");
    for (const p of [["night", true], ["dawn", true], ["night", false]]) assert.equal(walk(1, ...p), "tray");
  });
  test("what the weather puts on people: hoods in rain, caps and mittens in snow and frost, no coats in heat", () => {
    assert.equal(I.wearOf(ctx({ family: "rain" })), "h");
    assert.equal(I.wearOf(ctx({ family: "storm" })), "h");
    assert.equal(I.wearOf(ctx({ family: "snow", band: "cold", temperature: 1 })), "w");
    assert.equal(I.wearOf(ctx({ band: "freezing", temperature: -6 })), "w");
    assert.equal(I.wearOf(ctx({ band: "cold", temperature: 5 })), "c");
    assert.equal(I.wearOf(ctx({ band: "warm", temperature: 27 })), "p");
  });
});

describe("Ramazan Bayram's sprites", () => {
  test("every frame of a sheet is the same size", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [w, h] = [d.frames[0][0].length, d.frames[0].length];
      for (const f of d.frames) assert.ok(f.length === h && f.every((r) => r.length === w), name);
    }
  });
  test("the tray held out has a hand at both ends, the smallest child in arms keeps its coat and feet", () => {
    for (const [name, ch] of [["held", "s"], ["heldMitt", "M"], ["heldPlate", "s"]]) for (const f of I.ART[name].frames) {
      assert.ok(f.some((r) => r.startsWith(ch)) && f.some((r) => r.endsWith(ch)), name);
    }
    const lifted = (key) => I.ART[key].frames[I.AF.cheek].join("");
    assert.ok(lifted("son_c").includes("1") && !lifted("son_c").includes("2"));
    assert.ok(lifted("son_p").includes("2") && lifted("son_p").includes("W"));
  });
  test("seen from the front she has no hands of her own: the tray's picture brings the two", () => {
    for (const key of ["gran_p", "neighbour_p"]) for (const pose of ["hold", "holdLow", "lift"]) {
      const f = I.ART[key].frames[I.AF[pose]];
      assert.ok(f.slice(12).every((r) => !r.slice(0, 8).includes("s") && !r.slice(-8).includes("s")), key + " " + pose);
    }
  });
  test("in a hood a row of skin lies between the fringe and the eyes", () => {
    for (const key of ["son", "wife", "neighbour", "small", "middle", "eldest"]) {
      const f = I.ART[key + "_h"].frames[0], y = f.findIndex((r) => /ksk/.test(r)), x = f[y].indexOf("ksk");
      assert.equal(f[y - 1].slice(x, x + 3), "sss", key);
      assert.equal(f[y - 2].slice(x, x + 3), "NNN", key);
    }
  });
  test("the hood pushed back leaves the raincoat as it is", () => {
    assert.equal(I.ART.son_d.pal, I.ART.son_h.pal);
    assert.ok(I.ART.son_d.frames[I.AF.cheek].join("").includes("1"));
  });
  test("nothing for an umbrella and nothing to drink but coffee", () => {
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella|wine|jug|flag/i.test(k)));
  });
});
