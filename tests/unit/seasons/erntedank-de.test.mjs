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
  test("the ribbons answer the wind: limp, lifting, streaming, hard; four plain mixed colours, none dark and none gold", () => {
    const frames = [0, 1, 2, 3].map((w) => I.ribbons(w, 0).join("|"));
    assert.equal(new Set(frames).size, 4);
    const cols = I.RIBBONS.map(([, c]) => I.ED_PAL[c]);
    assert.equal(new Set(cols).size, 4);
    for (const hex of cols) {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
      assert.ok(Math.max(r, g, b) >= 0x60, `${hex}: not dark`);
      assert.ok(!(r > g && g > b && g / r > 0.55), `${hex}: not gold`);
    }
  });
  test("on the wagon the ribbons trail behind it (the wagon faces right)", () => {
    const rows = I.WAGON[I.WF.roll];
    const xs = (y, ch) => [...rows[y]].map((c, x) => (c === ch ? x : -1)).filter((x) => x >= 0);
    // each ribbon seen at its knot and at its end below the bed (the wheels hide some ends)
    const both = I.RIBBONS.map(([, ch]) => [xs(20, ch), xs(25, ch)]).filter(([t, l]) => t.length && l.length);
    assert.ok(both.length >= 2);
    for (const [top, low] of both) assert.ok(Math.min(...low) < Math.min(...top), "the end lies further back than the knot");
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
  test("binding marks each step as it is seen, the arch at its fourth; a full frame trims or brings flowers", () => {
    const m = cells(LEAD)[2], p = plan(m, {});
    assert.equal(p.beat, "bind");
    let st = {};
    for (const part of [1, 2, 3]) {
      st = I.marked(st, p.beat, { arches: p.arches, part });
      assert.deepEqual([plan(m, st).arches, plan(m, st).part, plan(m, st).beat], [1, part, "bind"], `step ${part}: the arch not yet counted`);
    }
    assert.equal(plan(m, st).used, 2, "the sheaf used from the second step on");
    st = I.marked(st, p.beat, { arches: p.arches, part: 4 });
    assert.equal(plan(m, st).arches, 2);
    assert.equal(plan(m, st).part, 0);
    assert.equal(plan(m, st).beat, "trim");
    assert.equal(plan(cells(LEAD)[3], { arches: 4 }).beat, "flowers");
  });
  test("the small hours open with three sheaves; the fourth stands once it has been brought", () => {
    const c = cells(LEAD)[0];
    assert.equal(plan(c).sheaves, I.SHEAVES_THREE);
    assert.equal(plan(c, I.marked({}, "sheaf")).sheaves, 0);
    assert.equal(I.ART.sheaves.frames.length, I.SHEAVES_THREE + 1);
    const three = I.ART.sheaves.frames[I.SHEAVES_THREE].join(""), four = I.ART.sheaves.frames[0].join("");
    assert.ok(four.includes("4") && !three.includes("4"), "the barley is the missing one");
    assert.ok(I.ART.barley.frames[0].join("").includes("4"), "she carries a barley sheaf");
  });
  test("the produce in the church only grows, and the crown stays on the square once brought", () => {
    const m = cells()[2];
    let st = I.marked({}, "bring");
    let last = 0;
    // two baskets a sequence, each marked as it is set in
    for (let i = 0; i < 3; i++) { const p = plan(m, st); assert.ok(p.heap >= last); last = p.heap; for (const k of [0, 1]) st = I.marked(st, p.beat, { heap: p.heap + k }); }
    assert.equal(I.marked({ heap: 1 }, "carry", { heap: 1 }).heap, 2, "one basket, one more");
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

describe("the wagon", () => {
  const seat = (f) => I.WAGON[f].slice(11, 13).some((r) => r.slice(25, 34).includes("9"));
  test("the farmer is on the seat only while it drives; parked, the seat is empty", () => {
    for (const f of [I.WF.roll, I.WF.roll + 1, I.WF.empty, I.WF.empty + 1, I.WF.tarp, I.WF.tarp + 1, I.WF.folded, I.WF.folded + 1]) assert.ok(seat(f), `driven ${f}`);
    for (const f of [I.WF.stand, I.WF.bare, I.WF.still, I.WF.tarpBare, I.WF.tarpStand]) assert.ok(!seat(f), `parked ${f}`);
  });
  test("in rain the parked wagon keeps its tarpaulin, before the garland and after it", () => {
    const garland = (f) => I.WAGON[f][22].includes("e"), tarp = (f) => I.WAGON[f].join("").includes("P");
    assert.deepEqual([tarp(I.WF.tarpBare), garland(I.WF.tarpBare)], [true, false]);
    assert.deepEqual([tarp(I.WF.tarpStand), garland(I.WF.tarpStand)], [true, true]);
    assert.deepEqual([tarp(I.WF.bare), garland(I.WF.bare), garland(I.WF.stand)], [false, false, true]);
    assert.equal(I.WAGON.length, I.WF.tarpStand + 1);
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
  test("snow on the church is only snow on its roofs: the cross bare, the door, the windows and the heap shown through it", () => {
    const snow = I.ART.churchSnow.frames[0], church = I.churchRows();
    assert.equal(snow.length, I.KH);
    assert.ok(snow.join("").replace(/\./g, "").length > 0, "some snow");
    assert.ok(/^[.n]+$/.test(snow.join("")), "nothing but snow in the layer");
    for (let y = 0; y < 3; y++) assert.equal(snow[y].slice(11, 16), ".....", `the cross bare, row ${y}`);
    for (let y = 0; y < I.KH; y++) for (let x = 0; x < I.KW; x++) if (snow[y][x] === "n") assert.ok("ZY".includes(church[y][x]), `snow only on the roof (${x}, ${y})`);
    for (let y = I.DOOR.top; y < I.KH; y++) assert.equal(snow[y].slice(I.DOOR.x0, I.DOOR.x1 + 1), ".".repeat(I.DOOR.x1 - I.DOOR.x0 + 1), `the door and the heap uncovered, row ${y}`);
    for (const k of [1, 2, 3, 4]) for (const [x, y] of I.HEAP[k]) assert.equal(snow[y][x], ".", `heap ${k} at (${x}, ${y})`);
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
