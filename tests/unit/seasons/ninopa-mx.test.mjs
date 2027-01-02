// El Niñopa: 2 February only; which scene plays in which part of the day, the
// weather's choices, what the date remembers, and the sprite rules of the
// bundle (plain cloth: no skin, no face) and of the bearers.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "ninopa-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 15, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("El Niñopa on the calendar", () => {
  test("2027 to 2031: 2 February alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 2, 1), null);
      assert.deepEqual(beat(y, 2, 2), [ID, "day", 0]);
      assert.equal(beat(y, 2, 3), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.aka, S.cultures, S.region, S.since, S.parts.lead.days, S.parts.after.days], ["El Niñopa", ["Niñopan"], ["mexico"], ["Ciudad de México"], "0.3.7", 0, 0]);
  });
});

describe("the story", () => {
  test("the scenes of each part of the day, and A then B", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["old-house-night"], ["hanging"], ["to-church", "yard-waits"], ["to-new-home", "tables"], ["room"], ["tables-late", "open-door"]]);
    const m = ctx({ phase: "morning", rising: true });
    assert.deepEqual([0, 1, 2, 3].map((n) => I.sceneAt(m, n)), ["to-church", "yard-waits", "yard-waits", "yard-waits"]);
  });
  test("who carries, the street, the room and the tables follow the part of the day", () => {
    const p = CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })));
    assert.deepEqual(p.map((x) => x.who), ["old", "old", "old", "new", "new", "new"]);
    assert.deepEqual(p.map((x) => x.street), ["bare", "hanging", "hung", "hung", "hung", "hung"]);
    assert.deepEqual(p.map((x) => x.laid), [false, false, false, false, true, true]);
    assert.equal(p[5].tables, "late");
  });
  test("weather: storm over rain over wind; cold under 6 degrees; hot from 26", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).rain, p({}).storm, p({}).wind, p({}).cold, p({}).hot], [false, false, false, false, false]);
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.storm, storm.rain, storm.wind], [true, true, false]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "snow", condition: "snowy" }).cold, true);
    assert.deepEqual([p({ temperature: 5 }).cold, p({ temperature: 6 }).cold, p({ temperature: 25 }).hot, p({ temperature: 26 }).hot], [true, false, false, true]);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
  });
  test("what is worn: a neighbour with an umbrella keeps dry clothes; the card's width", () => {
    assert.equal(I.wear({ rain: true }, "n1", true), "n1");
    assert.equal(I.wear({ rain: true }, "n1", false), "n1Wet");
    assert.equal(I.wear({ cold: true }, "n1", false), "n1Cold");
    assert.deepEqual([I.kindOf(480, {}), I.kindOf(358, {}), I.kindOf(230, {}), I.kindOf(390, null)], ["big", "mid", "narrow", "side"]);
  });
});

describe("the three places", () => {
  const card = (left, top, width = 384) => ({ left, right: left + width, top, width, el: `${left},${top}` });
  const ids = (cards) => { const p = I.placesOf(cards); return p && [p.old, p.church, p.home].map((c) => c && c.el); };
  test("three cards side by side hold one place each", () => assert.deepEqual(ids([card(32, 235), card(448, 235), card(864, 235), card(32, 400)]), ["32,235", "448,235", "864,235"]));
  test("two side by side: the new house on the next card", () => assert.deepEqual(ids([card(16, 251, 230), card(254, 251, 230), card(16, 349, 230), card(254, 349, 230)]), ["16,251", "254,251", "16,349"]));
  test("one column: the church on the card below; one card; none", () => {
    assert.deepEqual(ids([card(8, 235, 374), card(8, 363, 374), card(8, 555, 374)]), ["8,235", "8,363", "8,235"]);
    assert.deepEqual(ids([card(8, 235, 374)]), ["8,235", null, "8,235"]);
    assert.equal(ids([card(8, 235, 100)]), null);
  });
});

describe("the bundle", () => {
  const box = (rows, chs) => { const c = rows.flatMap((r, y) => [...r].map((ch, x) => [ch, x, y])).filter(([ch]) => chs.includes(ch)); return { n: c.length, x0: Math.min(...c.map((q) => q[1])), x1: Math.max(...c.map((q) => q[1])), y0: Math.min(...c.map((q) => q[2])), y1: Math.max(...c.map((q) => q[2])) }; };
  const both = ["bear_old", "bear_new"].flatMap((n) => I.ART[n].frames.slice(0, 11).map((rows) => [n, rows]));
  test("it lies: wider than it is high, and only its hem falls below the arm", () => {
    const wide = I.GOWN.map(([a, b]) => b - a + 1), lying = wide.filter((w) => w >= 8).length;
    assert.ok(Math.max(...I.GOWN.map((r) => r[1])) + 1 > I.GOWN.length * 1.5, "it lies");
    assert.ok(lying === 4 && wide.length - lying === 4 && wide.slice(4).every((w) => w <= 7), "a narrow hem below");
    for (const [n, rows] of both) { const b = box(rows, "I"); assert.ok(b.n >= 30 && b.x1 - b.x0 > b.y1 - b.y0, n); }
  });
  test("nothing of a face or a hand on it: no skin between its first and last cell", () => {
    for (const [n, rows] of both) for (const r of rows) { const a = r.indexOf("I"), b = r.lastIndexOf("I"); if (a >= 0) assert.ok(!/[mk]/.test(r.slice(a, b + 1)), n); }
  });
  test("it is the same in every step, and the canopy reaches over it and its bearer", () => {
    for (const n of ["bear_old", "bear_new"]) {
      const cells = (rows) => rows.flatMap((r, y) => [...r].map((c, x) => (c === "I" ? `${x},${y}` : ""))).filter(Boolean).join(" ");
      assert.equal(new Set(I.ART[n].frames.slice(0, 9).map(cells)).size, 1);
      for (const rows of I.ART[n].frames.slice(0, 11)) { const o = box(rows, "O"), g = box(rows, "I"); assert.ok(o.x0 <= g.x0 - 10 && o.x1 >= g.x1 && o.y1 < g.y0); }
    }
  });
  test("one shape in the street and on the bed; late only its hem shows", () => {
    const g = Array.from({ length: 10 }, () => Array(16).fill(".")); I.bundle(g, 0, 0);
    const rows = g.map((r) => r.join("")).filter((r) => /[IJ]/.test(r)), last = rows.at(-1).replace(/\./g, "");
    for (const f of [2, 3]) rows.forEach((r, y) => assert.equal(I.ART.room.frames[f][32 + y].slice(44, 58).replace(/[^IJ]/g, "."), r.slice(0, 14)));
    const late = box(I.ART.room.frames[4], "I"), laid = box(I.ART.room.frames[2], "I");
    assert.ok(late.x1 - late.x0 <= 5 && laid.x1 - laid.x0 >= 12);
    assert.ok(I.ART.bear_new.frames[0].some((r) => r.includes(last)));
  });
  test("along the bottom of the screen her shawl is between it and the husband, all of it beyond him", () => {
    for (const n of ["side_old", "side_new"]) for (const rows of I.ART[n].frames) { const b = box(rows, "I"); assert.ok(b.n > 20 && b.x0 >= 21, n); }
  });
});

describe("the tables", () => {
  test("as many neighbours as the card has room for, nobody over another, the chinelos at a table of their own", () => {
    for (let w = 200; w <= 520; w += 2) {
      const l = I.laidOut(w), all = [...l.seats, ...l.chins];
      assert.ok(l.n >= 2 && l.seats.length === l.n + 1, `${w}`);
      for (let i = 1; i < all.length; i++) assert.ok(all[i] - all[i - 1] >= 27, `${w}: ${all}`);
      assert.ok(l.serve - l.seats.at(-1) >= 24 && l.pot + 18 <= w && (!l.chins.length || l.chins.at(-1) + 50 <= w), `${w}`);
    }
    assert.deepEqual([230, 374, 420].map((w) => [I.laidOut(w).n, I.laidOut(w).chins.length]), [[3, 0], [3, 3], [4, 3]]);
  });
});

describe("the people", () => {
  test("the girl's hand reaches, her mother takes her other hand, then this one; she is a child beside her", () => {
    const skin = (f) => I.ART.pair.frames[f].map((r) => r.lastIndexOf("m")), far = [0, 1, 2, 3].map((f) => Math.max(...skin(f)));
    assert.ok(far[1] >= far[0] + 5 && far[2] < far[1] && far[3] < far[2], `${far}`);
    assert.ok(I.ART.sleeper.frames.every((f) => f[0].length <= 46), "two children on one bench");
  });
  test("a head seen from behind is plain hair: no skin in it above the neck", () => {
    for (const n of ["n1", "n5", "n6", "newman", "oldwoman"]) { const rows = I.ART[n].frames[0]; for (let y = 7; y <= 13; y++) assert.ok(!rows[y].includes("m"), `${n} row ${y}`); }
  });
  test("the cold's coats are dark cloth, never a skin's brown", () => {
    const lum = (c) => [1, 3, 5].map((i) => parseInt(I.NI_PAL[c].slice(i, i + 2), 16));
    for (const c of ["E", "9", "A", "B"]) { const [r, g, b] = lum(c); assert.ok(r < Math.max(g, b), c); }
    for (const n of ["n1Cold", "n5Cold", "coupleCold", "sN1Cold", "bear_newCold"]) for (const rows of I.ART[n].frames) assert.ok(!rows.join("").includes("R"), n);
  });
  test("the church is solid from side to side", () => {
    for (const r of I.ART.church.frames[0].slice(5, 48)) assert.ok(!r.slice(4).includes("."));
  });
});
