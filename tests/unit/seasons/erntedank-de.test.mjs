// Erntedank (Germany): the first Sunday in October with the Saturday
// before it; the crown of four arches on its ring; one scene per part and
// time of day; the arches bound and the produce heaped only ever forwards;
// where the figures stand beside a thing; the weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "erntedank-de";
const S = T.season(ID);
const I = S.internals;
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const LEAD = { part: "lead", dayIndex: 0, daysToDay: 1 };
const SAMPLES = { 2027: [10, 3], 2028: [10, 1], 2029: [10, 7], 2030: [10, 6], 2031: [10, 5] };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];

describe("Erntedank on the calendar", () => {
  test("the research's sample dates 2027 to 2031: the Saturday is the lead day, the Sunday the day, nothing after", () => {
    for (const [y, [m, d]] of Object.entries(SAMPLES)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part]; };
      assert.equal(T.DAY.weekday(n), 0, `${y}: a Sunday`);
      assert.equal(at(-2), null, `${y}: nothing two days before`);
      assert.deepEqual(at(-1), [ID, "lead"], `${y}: the first and last lead day`);
      assert.deepEqual(at(0), [ID, "day"], `${y}: the day`);
      assert.equal(at(1), null, `${y}: no afterglow`);
    }
  });
  test("the facts: the first Sunday in October, lead 1 and after 0, Germany, nationwide, 0.3.3, its names", () => {
    assert.deepEqual(S.date.how.slice(0, 4), ["nthWeekday", 10, 0, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.since, "0.3.3");
    assert.equal(S.name, "Erntedank");
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the Saturday and the Sunday", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the crown", () => {
  const rows = I.crownRows({ arches: 4, flowers: true }), at = (x, y) => rows[y][x];
  test("the ring is an ellipse with a clear middle", () => {
    assert.ok(rows[18][0] !== "." && rows[18][21] !== ".", "the full width of the crown at its middle row");
    assert.equal(I.inRing(10, 17), false, "the middle is open");
    assert.equal(I.inRing(0, 18), true);
    assert.equal(I.inRing(10, 21), true, "its front edge");
  });
  test("four arches of four grains: left wheat, right rye, front oats, the back one's tip behind the knob", () => {
    const has = (k) => rows.some((r) => r.includes(k));
    for (const g of ["1", "2", "3", "4"]) assert.ok(has(g), `grain ${g}`);
    assert.ok(at(3, 10) !== "." || at(2, 10) !== "." || at(4, 10) !== ".", "the left arch at mid height");
    assert.ok([0, 1].some((y) => rows[y].includes("4") || rows[y].includes("6")), "the back arch's tip above the knob");
    // gaps between the arches: clear pixels between the left arch and the front one at mid height
    assert.ok(rows[9].slice(4, 9).includes("."), "an opening between the arches");
  });
  test("bound arch by arch: none bound shows only the wire; each stage adds straw", () => {
    const straw = (r) => r.join("").replace(/[^1234]/g, "").length;
    let last = -1;
    for (const s of I.FRAME_STAGES.slice(0, 17)) { const n = straw(I.crownRows(s)); assert.ok(n >= last, JSON.stringify(s)); last = n; }
    assert.ok(I.crownRows({ arches: 0 }).join("").includes("q"), "the bare wire");
  });
  test("the ribbons answer the wind: limp, lifting, streaming, hard; four colours, never black, red and gold together", () => {
    const frames = [0, 1, 2, 3].map((w) => I.ribbons(w, 0).join("|"));
    assert.equal(new Set(frames).size, 4);
    const cols = I.RIBBONS.map(([, c]) => I.ED_PAL[c]);
    assert.equal(new Set(cols).size, 4);
    assert.ok(!cols.includes("#000000"));
  });
});

describe("the story", () => {
  const plan = (c, st, n) => I.plan(c, st, n);
  test("the Saturday's scenes by time of day", () => {
    assert.deepEqual(cells(LEAD).map((c) => plan(c).scene), ["sheaves", "binding", "binding", "binding", "ribbons", "finished"]);
  });
  test("the Sunday's scenes by time of day; the morning opens with the procession until the crown has come", () => {
    const p = cells().map((c) => plan(c));
    assert.deepEqual(p.map((x) => x.scene), ["wagon", "wagon", "gifts", "square", "quiet", "quiet"]);
    assert.equal(p[2].opener, "procession");
    assert.equal(plan(cells()[2], { arrived: true }).opener, null);
  });
  test("the arches never run backwards and never pass the hour's cap", () => {
    for (let a = 0; a <= 4; a++) {
      let last = -1;
      cells(LEAD).forEach((c, i) => {
        const p = plan(c, { arches: a });
        assert.ok(p.arches >= last, `cell ${i} from ${a}`);
        assert.ok(p.arches <= I.ARCHES[i][1], `cell ${i} cap`);
        last = p.arches;
      });
    }
  });
  test("binding marks one more arch; a full frame trims or brings flowers", () => {
    const m = cells(LEAD)[2], p = plan(m, {});
    assert.equal(p.beat, "bind");
    const st = I.marked({}, p.beat, p);
    assert.equal(plan(m, st).arches, 2);
    assert.equal(plan(m, st).beat, "trim");
    assert.equal(plan(cells(LEAD)[3], { arches: 4 }).beat, "flowers");
  });
  test("the produce in the church only grows, and the crown stays on the square once brought", () => {
    const m = cells()[2];
    let st = I.marked({}, "bring");
    let last = 0;
    for (let i = 0; i < 3; i++) { const p = plan(m, st); assert.ok(p.heap >= last); last = p.heap; st = I.marked(st, p.beat, p); }
    assert.equal(last, 4);
    for (const c of cells().slice(3)) assert.equal(plan(c).arrived, true);
  });
  test("the cow comes every other afternoon sequence, never in a storm", () => {
    const a = cells()[3];
    assert.deepEqual([0, 1, 2, 3].map((n) => plan(a, {}, n).beat), ["visit", "cow", "visit", "cow"]);
    assert.equal(plan({ ...a, family: "storm" }, {}, 1).beat, "visit");
  });
  test("no child or youth in the small hours, on the cards or along the bottom", () => {
    for (const part of [LEAD, {}]) {
      const p = plan(cells(part)[0]);
      assert.ok(!p.youth);
      const who = (I.STROLLS[p.beat] || []).map(([k]) => k);
      assert.ok(!who.includes("child") && !who.includes("youth"), p.beat);
      assert.notEqual(p.beat, "visit");
    }
  });
  test("every beat the plan names exists, in every weather and band", () => {
    for (const part of [LEAD, {}]) for (const f of FAMILIES) for (const band of ["freezing", "mild", "hot"]) for (const c of cells({ ...part, family: f, band })) {
      for (const n of [0, 1]) { const p = plan(c, {}, n); assert.ok(I.BEATS[p.beat] || p.beat === "admire", `${p.beat}`); assert.ok(I.STROLLS[p.beat === "admire" && c.part === "day" ? "admireDay" : p.beat], `stroll ${p.beat}`); }
    }
  });
});

describe("the weather", () => {
  test("rain, storms and the exceptional are wet (tarpaulin and roof); snow and the wind as they are", () => {
    const w = (family, condition) => I.weatherOf(ctx({ family, condition }));
    assert.equal(w("rain", "rainy").wet, true);
    assert.equal(w("storm", "lightning-rainy").wild, true);
    assert.equal(w("exceptional", "exceptional").cow, false);
    assert.equal(w("snow", "snowy").snow, true);
    assert.equal(w("rain", "rainy").wind, 0);
    assert.equal(w("partly", "windy").wind, 2);
    assert.equal(I.plan(ctx({ family: "rain", condition: "rainy", phase: "morning", rising: true })).tarp, true);
  });
});

describe("where figures stand", () => {
  const L = { x0: 100, x1: 500, y: 300 };
  const thing = (x) => ({ x0: x, x1: x + 60 });
  const clear = (x, w, boxes) => boxes.every((b) => x + w / 2 <= b.x0 - 4 || x - w / 2 >= b.x1 + 4);
  for (const [name, x] of [["the left end", 100], ["the middle", 270], ["the right end", 440]]) {
    for (const d of [1, -1]) {
      test(`a thing at ${name}, walking ${d > 0 ? "right" : "left"}: two figures beside it, on nothing and not on each other`, () => {
        const near = thing(x), boxes = [near];
        const a = I.freeSpot(L, boxes, near, d, 24);
        assert.ok(a != null);
        assert.ok(clear(a, 24, boxes));
        assert.ok(a - 12 >= 100 && a + 12 <= 500, "on the leg");
        const b = I.freeSpot(L, [...boxes, { x0: a - 12, x1: a + 12 }], near, d, 24);
        assert.ok(b != null && clear(b, 24, [...boxes, { x0: a - 12, x1: a + 12 }]));
        if (name === "the middle") assert.equal(a < near.x0, d > 0, "the side it comes from first");
      });
    }
  }
  test("no room on either side: none", () => {
    assert.equal(I.freeSpot({ x0: 100, x1: 180 }, [{ x0: 110, x1: 170 }], { x0: 110, x1: 170 }, 1, 24), null);
  });
});
