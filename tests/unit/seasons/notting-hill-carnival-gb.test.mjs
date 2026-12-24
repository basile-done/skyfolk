// Notting Hill Carnival: the last Monday of August and the Sunday before it;
// the scene per day and time of day; who is in the procession and at the
// kerb; the free stretch beside what stands on a card; the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "notting-hill-carnival-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", phase: "morning", rising: true, date: new Date(2027, 7, 29), ...extra });
const row = (dayIndex) => CELLS.map(([phase, rising]) => I.plan(ctx({ dayIndex, phase, rising })).scene);

describe("Notting Hill Carnival on the calendar", () => {
  // the Sunday of each year; the Monday follows
  const DATES = { 2027: 29, 2028: 27, 2029: 26, 2030: 25, 2031: 24 };
  test("2027 to 2031: the Sunday and the Monday, nothing before or after", () => {
    for (const [y, d] of Object.entries(DATES)) {
      assert.deepEqual(beat(+y, 8, d), [ID, "day", 0], `${y} Sunday`);
      assert.deepEqual(beat(+y, 8, d + 1), [ID, "day", 1], `${y} Monday`);
      assert.equal(T.DAY.weekday(T.DAY.num(+y, 8, d)), 0);
      assert.equal(beat(+y, 8, d - 1), null);
      assert.equal(beat(+y, 8, d + 2), null);
    }
  });
  test("every year 2000 to 2100: the Monday is the last Monday of August", () => {
    for (let y = 2000; y <= 2100; y++) {
      const [o] = S.date.occ(y), [, m, d] = T.DAY.ymd(o.start + 1);
      assert.equal(T.DAY.weekday(o.start), 0, `${y}`);
      assert.equal(o.end, o.start + 1);
      assert.ok(m === 8 && d >= 25 && d <= 31, `${y}: ${T.DAY.iso(o.start)}`);
    }
  });
  test("the facts: the United Kingdom, London, 0.3.4", () => {
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["London"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
  });
});

describe("the story", () => {
  test("the scene per day and time", () => {
    assert.deepEqual(row(0), ["rest-early", "tune", "kids-band", "kids-band", "kids-last", "rest-night"]);
    assert.deepEqual(row(1), ["rest-early", "tune", "tee-band", "tee-band", "last-rack", "rest-night"]);
  });
  test("no child in the small hours, at dawn or in the evening", () => {
    for (const dayIndex of [0, 1]) for (const [phase, rising] of [CELLS[0], CELLS[1], CELLS[5]]) for (const phone of [false, true]) {
      const p = I.plan(ctx({ dayIndex, phase, rising }), phone);
      assert.ok(![...p.units.flat(), ...p.kerb].some((k) => k === "kid" || k === "child"), `${p.scene}`);
    }
  });
  test("Sunday has children and no T-shirt band; Monday the T-shirt band with an iron and a cowbell", () => {
    const kinds = (dayIndex, phone, family) => I.plan(ctx({ dayIndex, family }), phone).units.flat();
    assert.equal(kinds(0).filter((k) => k === "kid").length, 3);
    assert.equal(kinds(0, true).filter((k) => k === "kid").length, 2);
    assert.equal(kinds(0, false, "storm").filter((k) => k === "kid").length, 2);
    assert.ok(!kinds(0).includes("tee"));
    assert.equal(kinds(1).filter((k) => k === "tee").length, 3);
    assert.ok(kinds(1).includes("iron") && kinds(1).includes("bell") && !kinds(1).includes("kid"));
    assert.ok(kinds(1, true).includes("bell"));
    assert.deepEqual(I.unitsOf("tee-band", false, "clear")[1], ["iron", "bell"]);
  });
  test("on a 384 px card the rack is still in view, with a second to spare, when the last of its band has come in", () => {
    // the stretch is the card less 6 px each end; widths as drawn (scale 2, the ring)
    const width = (kind) => ((kind === "rack" ? I.RACK : kind === "kid" || kind === "child" ? I.ART.kid0up0.frames : I.ADULT)[0][0].length + 2) * 2;
    const len = 372, v = 40;
    for (const scene of I.MOVING) for (const phone of [false, true]) {
      const ws = I.unitsOf(scene, phone, "clear").map((u) => u.reduce((w, k) => w + width(k), 0));
      const lastIn = ws.slice(1).reduce((t, w) => t + I.nextAfter(w, v), 0) + 450;
      const rackGone = ((len - ws[0]) / v) * 1000 - 450;
      assert.ok(rackGone - lastIn >= 1000, `${scene}${phone ? " phone" : ""}: last in at ${lastIn}, rack going at ${rackGone}`);
      assert.ok(ws.reduce((a, b) => a + b) + I.GAP * (ws.length - 1) <= 300, `${scene}: ${ws}`);
    }
  });
  test("every procession starts with the rack and its pusher", () => {
    for (const scene of I.MOVING) assert.deepEqual(I.unitsOf(scene, false, "clear")[0], ["rack", "pusher"], scene);
  });
  test("the kerb: a grown-up and a child on Sunday, grown-ups only on Monday, nobody in a quiet scene", () => {
    assert.deepEqual(I.kerbOf("kids-band", false), ["grown", "child"]);
    assert.deepEqual(I.kerbOf("tee-band", false), ["grown", "grown"]);
    assert.deepEqual(I.kerbOf("tee-band", true), ["grown"]);
    assert.deepEqual(I.kerbOf("tune", false), []);
  });
  test("the free stretch is clear of the box, wherever it stands", () => {
    for (const x of [0, 40, 150, 260, 300]) {
      const box = { x, w: 100 }, [a, b] = I.freeStretch(0, 400, box);
      assert.ok(b <= box.x - 8 || a >= box.x + box.w + 8, `box at ${x}: ${a}..${b}`);
      assert.ok(b - a >= Math.max(x, 400 - x - 100) - 8);
    }
    assert.deepEqual(I.freeStretch(0, 400, null), [0, 400]);
  });
  test("the feathers droop in rain and lean in wind", () => {
    assert.deepEqual([0, 1, 2, 3].map(I.plumeOf), ["droop", "up", "lean", "lean"]);
  });
  test("every child of the band wears its feathered headpiece, up, leaning and drooping", () => {
    const top = (name) => I.ART[name].frames.map((f) => f.slice(0, 2).join("|"));
    let n = 0;
    for (const name of Object.keys(I.ART).filter((k) => /^kid\d(up|lean|droop)\d$/.test(k))) {
      for (const rows of top(name)) assert.match(rows, /[PYQ]/, name);
      n++;
    }
    assert.equal(n, I.KIDS.length * 3 * 3);
    for (let k = 0; k < I.KIDS.length; k++) for (let s = 0; s < 3; s++) {
      assert.notDeepEqual(top(`kid${k}up${s}`), top(`kid${k}lean${s}`), `kid${k} lean`);
      assert.notDeepEqual(top(`kid${k}up${s}`), top(`kid${k}droop${s}`), `kid${k} droop`);
    }
  });
  test("the sprites: every frame of a sheet has one size; the poses a figure takes exist", () => {
    for (const [name, a] of Object.entries(I.ART)) for (const f of a.frames) assert.deepEqual([f.length, f[0].length], [a.frames[0].length, a.frames[0][0].length], name);
    assert.equal(I.ADULT.length, 10);
    assert.equal(I.RACK.length, 2);
    assert.equal(I.REST.length, 4);
  });
});
