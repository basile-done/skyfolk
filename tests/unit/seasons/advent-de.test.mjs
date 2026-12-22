// Advent in Germany: the four Sundays before Christmas; n - 1 candles alight
// as a scene opens and n once the grown-up has lit tonight's, never more;
// the calendar's doors; where the two stand beside the table; the pane.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "advent-de";
const S = T.season(ID);
const I = S.internals;
const SUNDAYS = {
  2027: [[11, 28], [12, 5], [12, 12], [12, 19]],
  2028: [[12, 3], [12, 10], [12, 17], [12, 24]],
  2029: [[12, 2], [12, 9], [12, 16], [12, 23]],
  2030: [[12, 1], [12, 8], [12, 15], [12, 22]],
  2031: [[11, 30], [12, 7], [12, 14], [12, 21]],
};
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctxFor = (y, k, phase, rising) => {
  const [m, d] = SUNDAYS[y][k], n = T.DAY.num(y, m, d), [b] = T.resolveAll(n, [S]);
  return { part: b.part, dayIndex: b.dayIndex, which: b.which, date: T.DAY.date(n), family: "clear", condition: "sunny", band: "mild", phase, rising };
};
const everySunday = (f) => { for (const y of Object.keys(SUNDAYS)) for (let k = 0; k < 4; k++) for (const [phase, rising] of CELLS) f(ctxFor(+y, k, phase, rising), k + 1, +y, k, phase, rising); };

describe("Advent on the calendar", () => {
  test("2027 to 2031: four Sundays each, the research's first Sundays among them, and no other day", () => {
    for (const [y, list] of Object.entries(SUNDAYS)) {
      const days = [];
      for (let n = T.DAY.num(+y, 11, 1); n <= T.DAY.num(+y, 12, 31); n++) {
        const [b] = T.resolveAll(n, [S]);
        if (b) days.push([T.DAY.ymd(n)[1], T.DAY.ymd(n)[2], b.part, b.which]);
      }
      assert.deepEqual(days, list.map(([m, d], k) => [m, d, "day", 4 - k]), y);
    }
  });
  test("the facts: no lead-up and no afterglow, nationwide, Germany, 0.3.3", () => {
    assert.deepEqual(S.date.how, ["weekdaysBefore", 12, 25, 0, [4, 3, 2, 1], 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.since, "0.3.3");
    assert.deepEqual(S.aka, ["Adventszeit", "Adventssonntag"]);
  });
});

describe("the count of flames", () => {
  test("every Sunday, every time of day, with and without memory: never more than the Sunday's number, and exactly that once lit", () => {
    everySunday((ctx, n, y, k, phase, rising) => {
      for (const st of [{}, { lit: true }, { door: true }, { lit: true, door: true }]) {
        const p = I.plan(ctx, st), at = `${y} ${n} ${phase} ${rising} ${JSON.stringify(st)}`;
        const after = p.light ? p.n : p.lit;
        assert.equal(p.n, n, at);
        assert.ok(p.lit <= n && after <= n, at);
        if (p.light) assert.equal(after - p.lit, 1, `${at}: one more`);
        const small = phase === "night" && rising;
        assert.equal(after, small && !st.lit ? 0 : n, at);
        if (st.lit) assert.equal(p.light, false, `${at}: not lit again`);
      }
    });
  });
  test("a candle that has served more Sundays is shorter; the newest and the unused ones are tallest", () => {
    assert.deepEqual([0, 1, 2, 3].map((i) => I.heightOf(i, 1)), [10, 10, 10, 10]);
    assert.deepEqual([0, 1, 2, 3].map((i) => I.heightOf(i, 4)), [4, 6, 8, 10]);
    assert.ok(I.HEIGHTS.includes(I.heightOf(0, 4)));
  });
  test("the first candle stands nearest the grown-up, on either side", () => {
    assert.ok(I.candleAt(0, 1)[0] > I.candleAt(3, 1)[0]);
    assert.ok(I.candleAt(0, -1)[0] < I.candleAt(3, -1)[0]);
  });
});

describe("the calendar and the time of day", () => {
  test("doors never close again through a day; a door opens only on a December morning", () => {
    everySunday((ctx) => {
      const p = I.plan(ctx), dec = ctx.date.getMonth() === 11 ? ctx.date.getDate() : 0;
      const early = ctx.phase === "dawn" || ctx.phase === "morning";
      assert.equal(p.door, early && dec > 0);
      assert.equal(p.doors, ctx.phase === "night" && ctx.rising || early ? Math.max(0, dec - 1) : dec);
    });
    for (let k = 0; k < 6; k++) {
      const a = I.plan(ctxFor(2027, 2, ...CELLS[k])), b = CELLS[k + 1] && I.plan(ctxFor(2027, 2, ...CELLS[k + 1]));
      if (b) assert.ok(b.doors >= a.doors && b.lit >= a.lit, `${k}`);
    }
  });
  test("November: all doors shut, none opens", () => {
    for (const [phase, rising] of CELLS) {
      const p = I.plan(ctxFor(2031, 0, phase, rising));
      assert.deepEqual([p.doors, p.door], [0, false]);
    }
  });
  test("an opened door stays open", () => assert.deepEqual([I.plan(ctxFor(2027, 2, "morning", true), { door: true }).doors, I.plan(ctxFor(2027, 2, "morning", true), { door: true }).door], [12, false]));
  test("the small hours are quiet, every other time the lighting scene", () => {
    everySunday((ctx) => assert.equal(I.plan(ctx).scene, ctx.phase === "night" && ctx.rising ? "quiet" : "light"));
  });
  test("each picture of the calendar has its number of doors open", () => {
    const shut = I.calendarRows(0).join("").split("R").length;
    for (let n = 1; n <= 24; n++) assert.ok(I.calendarRows(n).join("").split("R").length < shut, `${n}`);
    assert.equal(new Set(I.DOOR_ORDER).size, 24);
  });
});

describe("where the two stand", () => {
  const span = (p) => [p.x - p.w / 2, p.x + p.w / 2];
  const apart = (a, b) => a[1] <= b[0] || b[1] <= a[0];
  const cases = [];
  for (const width of [200, 260, 384, 600]) for (const f of [0, 0.5, 1]) for (const runSide of [1, -1]) cases.push({ width, f, runSide });
  test("box at the left end, the middle and the right end, both directions: nobody on the table, on the calendar or on the other, on the card", () => {
    let placed = 0;
    for (const { width, f, runSide } of cases) {
      const card = { l: 100, r: 100 + width }, box = { x: 106 + (width - 12 - 72) * f, w: 72 };
      for (const cal of [null, f === 0 ? { x: box.x + 72 + 70, w: 44 } : f === 1 ? { x: box.x - 70 - 44, w: 44 } : null]) {
        if (cal && (cal.x < card.l || cal.x + cal.w > card.r)) continue;
        const at = I.places(box, card, cal, runSide), why = JSON.stringify({ width, f, runSide, cal });
        assert.ok(at, why);
        placed++;
        const list = [span(at.parent), span(at.kid)], things = [[box.x, box.x + box.w], ...(cal ? [[cal.x, cal.x + cal.w]] : [])];
        assert.ok(apart(list[0], list[1]), why);
        for (const s of list) {
          assert.ok(s[0] >= card.l && s[1] <= card.r, why);
          for (const t of things) assert.ok(apart(s, t), why);
        }
        // the way in: from further out, never over the calendar or the table
        for (const p of [at.parent, at.kid]) {
          const x0 = I.entryOf(p, card, cal), way = [Math.min(x0, p.x) - p.w / 2, Math.max(x0, p.x) + p.w / 2];
          for (const t of things) assert.ok(apart(way, t), `${why} way`);
        }
        // the child, further out, comes after and never passes the grown-up
        if (at.parent.s === at.kid.s) assert.ok(Math.abs(at.kid.x - box.x - 36) > Math.abs(at.parent.x - box.x - 36), why);
      }
    }
    assert.ok(placed > 20);
  });
  test("a narrow card: one on each side of the table; too narrow: nobody", () => {
    const at = I.places({ x: 134, w: 72 }, { l: 100, r: 240 }, null, 1);
    assert.equal(at.parent.s, -at.kid.s);
    assert.equal(I.places({ x: 104, w: 72 }, { l: 100, r: 180 }, null, 1), null);
  });
});

describe("the window pane", () => {
  const P = (family, extra = {}) => I.paneOf({ family, condition: family, band: "mild", phase: "morning", rising: true, ...extra });
  test("the weather shows in the pane: rain and snow fall, fog greys it, frost in a frost, the leaf open in the heat", () => {
    assert.deepEqual([P("rain").fall, P("snow").fall, P("clear").fall, P("storm").fall], [0, 2, -1, 1]);
    assert.equal(P("fog").over, 8);
    assert.equal(P("clear", { band: "freezing" }).frost, 0);
    assert.equal(P("clear", { band: "hot" }).open, true);
    assert.equal(P("rain", { band: "hot" }).open, false);
    assert.equal(P("storm").twig, true);
  });
  test("the sky follows the time of day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => P("clear", { phase, rising }).sky), [0, 1, 2, 3, 4, 0]);
  });
});
