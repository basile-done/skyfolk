// The Martensmann in Germany: 9, 10 and 11 November; which scene plays at
// which time of which day; the one closed barrel and the pair of horses.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "martensmann-de";
const S = T.season(ID);
const I = S.internals;
// small hours, dawn, morning, afternoon, dusk, night
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctxFor = (day, c, more = {}) => ({ dayIndex: day, phase: CELLS[c][0], rising: CELLS[c][1], family: "clear", condition: "sunny", band: "mild", part: "day", ...more });
const every = (f) => { for (let day = 0; day < 3; day++) for (let c = 0; c < 6; c++) f(day, c); };

describe("Martensmann on the calendar", () => {
  test("2027 to 2031: 9, 10 and 11 November, and no other day of the autumn", () => {
    for (let y = 2027; y <= 2031; y++) {
      const days = [];
      for (let n = T.DAY.num(y, 10, 1); n <= T.DAY.num(y, 12, 31); n++) {
        const [b] = T.resolveAll(n, [S]);
        if (b) days.push([T.DAY.ymd(n)[1], T.DAY.ymd(n)[2], b.part, b.dayIndex]);
      }
      assert.deepEqual(days, [[11, 9, "day", 0], [11, 10, "day", 1], [11, 11, "day", 2]], String(y));
    }
  });
  test("the facts: no lead-up and no afterglow, the two states, 0.3.3", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.equal(S.version, 2);
    assert.equal(S.since, "0.3.3");
  });
});

describe("which scene plays", () => {
  test("by day and time of day", () => {
    const got = [0, 1, 2].map((day) => CELLS.map((_, c) => I.plan(ctxFor(day, c), {}).scene));
    assert.deepEqual(got, [
      ["wait", "wait", "road", "road", "welcome", "halt"],
      ["halt", "road", "children", "children", "welcome", "watch"],
      ["watch", "watch", "callers", "done", "done", "empty"],
    ]);
  });
  test("a scene played once opens the first time and not again", () => {
    every((day, c) => {
      const [name] = [I.TABLE[day][c]];
      if (!I.ONCE[name]) return;
      const [next, mark] = I.ONCE[name];
      assert.equal(I.plan(ctxFor(day, c), {}).opener, name);
      const later = I.plan(ctxFor(day, c), { [mark]: true });
      assert.equal(later.opener, undefined, name);
      assert.ok(later.scene === next || later.scene === "wait", name);
    });
  });
  test("the 10th's afternoon: the road and the children take turns", () => {
    const p = I.plan(ctxFor(1, 3), {});
    assert.deepEqual([0, 1, 2, 3].map((turn) => I.sceneNow(p, { turn })), ["road", "children", "road", "children"]);
  });
  test("storm one child, snow slower, rain covered; the roll never takes a minute", () => {
    assert.equal(I.plan(ctxFor(1, 2, { family: "storm" })).kids, 1);
    assert.equal(I.plan(ctxFor(1, 2)).kids, 2);
    assert.ok(I.plan(ctxFor(0, 3, { family: "snow" })).roll < 1);
    assert.equal(I.plan(ctxFor(0, 3, { family: "rain" })).wet, true);
    assert.ok(I.rollSecs(10000, 0.7) < 60);
  });
});

describe("the barrel and the pair", () => {
  const marks = { hitched: true, loaded: true, unhitched: true, handed: true };
  test("the barrel waits on the ground on the 9th, rides, and is gone once handed over", () => {
    every((day, c) => {
      for (const st of [{}, marks]) {
        const at = `${9 + day} cell ${c} ${JSON.stringify(st)}`;
        const got = I.barrelOf(I.plan(ctxFor(day, c), st), st);
        let want = "coach";
        if (day === 0 && (c < 2 || (c === 2 && !st.loaded))) want = "ground";
        if (day === 2 && (c > 3 || (c === 3 && st.handed))) want = null;
        assert.equal(got, want, at);
      }
    });
  });
  test("the pair: hitched from the dawn of the 9th to the night of the 10th", () => {
    every((day, c) => {
      for (const st of [{}, marks]) {
        const got = I.pairOf(I.plan(ctxFor(day, c), st), st);
        let want = day === 0 ? c > 1 || (c === 1 && !!st.hitched) : day === 1 && (c < 5 || !st.unhitched);
        assert.equal(got, want, `${9 + day} cell ${c}`);
      }
    });
  });
  test("a scene on the road leaves no coach standing at the halt", () => {
    every((day, c) => {
      const p = I.plan(ctxFor(day, c), {});
      for (const scene of ["road", "children", "arrive"]) assert.equal(I.restState(p, {}, scene).coach, false);
    });
  });
  test("the barrel is closed all round: no tap sticking out on one side", () => {
    const rows = I.BARREL.map((r) => r.split("").map((ch) => (ch === "." || ch === " " ? "." : "x")).join(""));
    for (const r of rows) assert.equal(r, [...r].reverse().join(""), r);
  });
});
