// Hogmanay: 31 December to 2 January, its two days before (2027 to 2031 and
// the edge days), the procession of 29 December, the
// scene of every part and time of day, what stands in the house (never
// undone, never going back from one hour to the next), no child after
// midnight, the lengths, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "hogmanay-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (day, cell, extra = {}) => ({ part: "day", dayIndex: day, phase: CELLS[cell][0], rising: CELLS[cell][1], family: "clear", condition: "sunny", band: "mild", dark: false, ...extra });
const scenes = (day, st) => CELLS.map((c, k) => I.plan(ctx(day, k), st).scene);

describe("Hogmanay on the calendar", () => {
  test("31 December to 2 January 2027 to 2031 and into the next year, the lead-up on 29 and 30 December; nothing on 28 December or 3 January", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 28), null, `${y}`);
      assert.deepEqual(beat(y, 12, 29), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 12, 30), [ID, "lead", 1], `${y}`);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y + 1, 1, 1), [ID, "day", 1], `${y}`);
      assert.deepEqual(beat(y + 1, 1, 2), [ID, "day", 2], `${y}`);
      assert.equal(beat(y + 1, 1, 3), null, `${y}`);
    }
  });
  test("the lengths block and the facts the core reads agree: two days before, no afterglow", () => {
    const [m0, d0] = I.WHEN.from, [m1, d1] = I.WHEN.to;
    assert.deepEqual(S.date.how, ["fixed", m0, d0, m1, d1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [I.WHEN.lead, I.WHEN.after]);
  });
  test("a Scottish show of the United Kingdom", () => {
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Scotland"]);
    assert.equal(S.name, "Hogmanay");
    assert.equal(S.since, "0.3.4");
  });
});

describe("the scene for every day and time of day", () => {
  test("31 December: quiet, sweeping, the ash, the new fire, the ring", () => {
    assert.deepEqual(scenes(0, {}), ["wait", "wait", "sweep", "ashes", "fire", "ring"]);
  });
  test("a step the date has seen is not played again", () => {
    assert.deepEqual(scenes(0, { swept: true, ashes: true, lit: true }), ["wait", "wait", "wait", "wait", "wait", "ring"]);
  });
  test("1 January: the visit until the afternoon, then the pie; 2 January: quiet", () => {
    assert.deepEqual(scenes(1, {}), ["foot", "foot", "foot", "foot", "pie", "pie"]);
    assert.deepEqual(scenes(2, {}), Array(6).fill("quiet"));
  });
  test("the ring, the only scene with a child, plays only on the evening of 31 December", () => {
    for (let d = 0; d < 3; d++) for (let k = 0; k < 6; k++) assert.equal(I.plan(ctx(d, k)).scene === "ring", d === 0 && k === 5, `${d} ${k}`);
  });
});

describe("the two days before", () => {
  const lead = (toDay, k, extra) => ({ ...ctx(0, k), part: "lead", dayIndex: 2 - toDay, daysToDay: toDay, ...extra });
  const of = (toDay, extra) => CELLS.map((c, k) => I.plan(lead(toDay, k, extra)).scene);
  test("29 December: a quiet house, torches handed out, lit at dusk, the procession in the evening; 30 December: the quiet house", () => {
    assert.deepEqual(of(2), ["home", "home", "home", "collect", "light", "march"]);
    assert.deepEqual(of(1), Array(6).fill("home"));
  });
  test("where no night comes the procession walks in the last light", () => {
    assert.equal(of(2, { lastPhase: "dusk" })[4], "march");
    assert.equal(of(2, { lastPhase: "afternoon" })[3], "march");
    assert.deepEqual(of(1, { lastPhase: "dusk" }), Array(6).fill("home"));
  });
  test("the fire burns and the dust gathers day by day until it is swept on the 31st", () => {
    const at = (toDay) => I.standOf(lead(toDay, 2));
    assert.deepEqual([at(2).dust, at(1).dust, I.standOf(ctx(0, 2)).dust], [1, 2, 3]);
    for (const n of [2, 1]) assert.deepEqual([at(n).grate, at(n).table, at(n).bucket], ["lit", false, false]);
  });
  test("every scene of a plan exists", () => {
    for (const s of [...of(2), ...of(1), ...scenes(0, {}), ...scenes(1, {}), ...scenes(2, {})]) assert.equal(!!I.SCENES[s] !== !!I.MARCH[s], true, s);
  });
  test("Vikings lead, then pipers and a drummer, then the crowd, nobody closer than the one before", () => {
    assert.deepEqual(I.lineUp(10).slice(0, 7), ["jarl", "viking", "piper", "piper", "drummer", "bearerA", "bearerB"]);
    assert.deepEqual(I.lineUp(8).slice(0, 5), ["jarl", "viking", "piper", "drummer", "bearerA"]);
    assert.deepEqual(I.lineUp(5), ["jarl", "viking", "piper", "bearerA", "bearerB"]);
    for (let i = 1; i < 12; i++) assert.ok(I.behind(I.lineUp(12), i) - I.behind(I.lineUp(12), i - 1) >= 28, `${i}`);
  });
  test("the streets: the last has the castle and room for all; small cards only: no castle; none: null", () => {
    const card = (l, top, width, room = 90) => ({ el: `${l},${top}`, l, r: l + width, left: l, width, top, room });
    globalThis.innerHeight = globalThis.innerHeight || 800;
    const S = I.streets([card(0, 200, 400), card(420, 500, 400), card(840, 400, 160)], false, 1);
    assert.equal(S.castle, true);
    const end = S.legs[S.legs.length - 1];
    assert.ok(Math.abs(end.x1 - end.x0) - 124 >= I.behind(I.lineUp(S.n), S.n - 1), JSON.stringify([S.n, end]));
    assert.equal(I.streets([card(0, 200, 180)], false, 1).castle, false);
    assert.equal(I.streets([card(0, 200, 400, 30)], false, 1), null);
  });
  test("cards side by side are one street, the castle on the card at its end", () => {
    const card = (l, top) => ({ el: `${l},${top}`, l, r: l + 180, left: l, width: 180, top, room: 90 });
    const S = I.streets([card(0, 200), card(188, 200), card(0, 400), card(188, 400)], false, 1);
    assert.deepEqual([S.castle, S.legs.length], [true, 2]);
    const end = S.legs[1];
    assert.deepEqual([end.c.l, end.x0, end.x1], [188, 14, 354]);
    assert.equal(S.legs[0].x0 > S.legs[0].x1, true);
  });
  test("the castle keeps its card while there is room, and a street of 280 px is the shortest with one", () => {
    const card = (l, top, width) => ({ el: `${l},${top}`, l, r: l + width, left: l, width, top, room: 90 });
    const cards = [card(0, 200, 400), card(500, 500, 400)], last = (keep) => { const S = I.streets(cards, false, 1, (l) => l, keep); return S.legs[S.legs.length - 1].c.el; };
    assert.deepEqual([last(null), last("500,500"), last("gone")], ["0,200", "500,500", "0,200"]);
    for (const [w, castle] of [[279, false], [280, true]]) {
      const S = I.streets([card(0, 200, w)], false, 1);
      assert.equal(S.castle, castle, `${w}`);
      if (castle) assert.ok(w - 28 - 124 >= I.behind(I.lineUp(S.n), S.n - 1), `${S.n}`);
    }
  });
  test("in wind all streets go to the right, so that every flame streams back", () => {
    const card = (l, top) => ({ el: `${l},${top}`, l, r: l + 400, left: l, width: 400, top, room: 90 });
    for (const L of I.streets([card(0, 200), card(420, 500), card(840, 400)], true, 1).legs) assert.ok(L.x1 > L.x0);
    assert.equal(I.marchLook({ family: "storm", condition: "lightning-rainy", band: "cool" }).lit, "Wind");
    assert.equal(I.marchLook({ family: "clear", condition: "sunny", band: "cool" }).lit, "Lit");
  });
  test("a marcher's sheets are one size, so that a torch can be taken, lit and put out in place", () => {
    for (const n of Object.keys(I.MARCHERS)) {
      const own = Object.entries(I.ART_MARCH).filter(([k]) => k.startsWith(n) && !/Snow|Shades/.test(k)).map(([, a]) => a.frames);
      for (const F of own) assert.deepEqual([F.length, F[0].length, F[0][0].length], [I.HIGH + 1, own[0][0].length, 18], n);
    }
  });
});

describe("what stands in the house", () => {
  const stand = (d, k, st) => I.standOf(ctx(d, k), st);
  const ORDER = { ash: 0, empty: 1, laid: 2, lit: 3 };
  test("31 December only goes forward: dust swept, ash out, fire laid, then lit", () => {
    let last = null;
    for (let k = 0; k < 6; k++) {
      const s = stand(0, k, {});
      if (last) {
        assert.ok(s.dust <= last.dust, `dust ${k}`);
        assert.ok(ORDER[s.grate] >= ORDER[last.grate], `grate ${k}`);
        assert.ok(s.bucket >= last.bucket, `bucket ${k}`);
      }
      last = s;
    }
    assert.equal(stand(0, 0, {}).grate, "ash");
    assert.equal(stand(0, 5, {}).grate, "lit");
  });
  test("what was done stays done at the same hour", () => {
    assert.equal(stand(0, 2, { swept: true }).dust, 0);
    assert.equal(stand(0, 3, { ashes: true }).grate, "laid");
    assert.equal(stand(0, 4, { lit: true }).grate, "lit");
  });
  test("a sweep cut short keeps the heaps already swept, and the next sweep goes on from there", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => stand(0, 2, { dustGone: n }).dust), [3, 2, 1, 0]);
    assert.equal(I.plan(ctx(0, 2), { dustGone: 2 }).scene, "sweep");
    assert.equal(I.plan(ctx(0, 2), { dustGone: 3, swept: true }).scene, "wait");
  });
  test("the ash cut short: lifted (bucket by the door), carried out, then the fire laid", () => {
    const pick = (s) => [s.grate, s.pail, s.bucket];
    assert.deepEqual(pick(stand(0, 3, {})), ["ash", false, false]);
    assert.deepEqual(pick(stand(0, 3, { ashUp: true })), ["empty", true, false]);
    assert.deepEqual(pick(stand(0, 3, { ashUp: true, ashOut: true })), ["empty", false, true]);
    assert.deepEqual(pick(stand(0, 3, { ashUp: true, ashOut: true, ashes: true })), ["laid", false, true]);
    assert.equal(I.plan(ctx(0, 3), { ashUp: true, ashOut: true }).scene, "ashes");
    assert.equal(I.plan(ctx(0, 3), { ashes: true }).scene, "wait");
  });
  test("the gifts that landed stay, and by dusk all four are on the table", () => {
    assert.equal(stand(1, 0, {}).g, 0);
    assert.equal(stand(1, 2, { g: 2 }).g, 2);
    assert.equal(stand(1, 4, {}).g, 4);
    assert.equal(stand(2, 0, {}).g, 4);
  });
  test("the ash bucket is gone from the doorstep on 1 and 2 January, where callers stand", () => {
    for (let d = 1; d < 3; d++) for (let k = 0; k < 6; k++) assert.equal(stand(d, k, { ashOut: true, ashes: true }).bucket, false, `${d} ${k}`);
    assert.equal(stand(0, 5, {}).bucket, true);
  });
  test("the pie comes at dusk and stands in the evening, not before and not on the 2nd", () => {
    assert.equal(stand(1, 4, {}).pie, false);
    assert.equal(stand(1, 4, { pie: true }).pie, true);
    assert.equal(stand(1, 5, {}).pie, true);
    assert.equal(stand(2, 5, {}).pie, false);
    assert.equal(stand(0, 5, {}).table, false);
  });
});

describe("the sprites", () => {
  test("every person has all the frames, one size each", () => {
    const need = Math.max(...Object.values(I.FR)) + 1;
    for (const [name, frames] of Object.entries(I.BODIES)) {
      assert.equal(frames.length, need, name);
      for (const f of frames) assert.deepEqual([f.length, f[0].length], [frames[0].length, frames[0][0].length], name);
    }
  });
  test("the visitor is the tallest, the child the shortest", () => {
    const h = Object.fromEntries(Object.entries(I.BODIES).map(([n, f]) => [n, f[0].length]));
    assert.ok(Object.entries(h).every(([n, v]) => n === "footer" || v < h.footer));
    assert.ok(Object.entries(h).every(([n, v]) => n === "child" || v > h.child));
  });
  test("at her place by the hearth the host stays at least 8 px from its stone in every frame, outline included", () => {
    // css px: her box starts half its width (12 art + 2 outline) before her column; the outline is one art pixel past her last
    const left = I.artX(I.HOST) - 14, stone = I.artX(I.HEARTH);
    for (const [f, rows] of I.BODIES.host.entries()) {
      const last = Math.max(...rows.map((r) => r.replace(/\.+$/, "").length - 1));
      assert.ok(stone - (left + 2 * (last + 2) + 2) >= 8, `frame ${f}`);
    }
    for (let d = 0; d < 3; d++) for (let k = 0; k < 6; k++) if (d || k >= 3) assert.equal(I.standOf(ctx(d, k)).hx, I.HOST, `${d} ${k}`);
  });
  test("each thing on the table has a spot of its own, on the table", () => {
    const span = Object.entries(I.ON_TABLE).map(([n, x]) => [x, x + I.ART[n].frames[0][0].length - 1]).sort((a, b) => a[0] - b[0]);
    for (let i = 1; i < span.length; i++) assert.ok(span[i][0] > span[i - 1][1] + 1, JSON.stringify(span));
    assert.ok(span[0][0] >= 38 && span[span.length - 1][1] <= 67, JSON.stringify(span));
  });
  test("the gifts come in one order: coal, shortbread, black bun, bottle", () => {
    assert.deepEqual(I.GIFTS.map((g) => g[0]), ["coal", "short", "bun", "bottle"]);
    for (const [name] of I.GIFTS) assert.ok(I.ART[name], name);
  });
});
