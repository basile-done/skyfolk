// Arbor Day: the day alone on the last Friday in April (the sample dates the
// research gives, the days around them), a scene for every time of day, what
// each weather changes, and the sprite rules (the young tree as tall as a
// child, the spade taller than the smallest, a leaf blanket that is no fire).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "arbor-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const at = (o = {}) => ({ part: "day", phase: "morning", condition: "sunny", family: "clear", band: "mild", rising: true, ...o });

describe("Arbor Day on the calendar", () => {
  const SAMPLES = [[2027, 23], [2028, 28], [2029, 27], [2030, 19], [2031, 25]];
  test("the last Friday in April (a week earlier in 2027 and 2030): the day only, no lead-up, no afterglow", () => {
    for (const [y, d] of SAMPLES) {
      assert.deepEqual(beat(y, 4, d), [ID, "day", 0], `${y}-04-${d}`);
      assert.equal(beat(y, 4, d - 1), null, `${y}: the day before`);
      assert.equal(beat(y, d === 30 ? 5 : 4, d === 30 ? 1 : d + 1), null, `${y}: the day after`);
      assert.equal(new Date(Date.UTC(y, 3, d)).getUTCDay(), 5, `${y}: a Friday`);
    }
    const b = T.resolveDate(T.DAY.num(2028, 4, 28), [S]);
    assert.deepEqual([b.partDays, b.daysToDay, b.daysFromDay], [1, 0, 0]);
  });
  // 30 April 2027 and 26 April 2030 are Orthodox Good Friday: Greek Easter's
  // lead-up keeps them, and Arbor Day plays the Friday before
  // (docs/DECISIONS.md, "Arbor Day and Orthodox Good Friday").
  test("on Orthodox Good Friday (30 April 2027, 26 April 2030) Greek Easter's lead-up plays, not Arbor Day", () => {
    const P = T.season("pascha-us");
    const every = { shows: { cultures: Object.keys(T.CULTURES), holidays: Object.fromEntries(T.SEASONS.filter((x) => !T.isEveryday(x)).map((x) => [x.id, true])) } };
    const all = T.SEASONS.filter((x) => T.seasonOn(x, every));
    for (const [y, d, moved] of [[2027, 30, 23], [2030, 26, 19]]) {
      const n = T.DAY.num(y, 4, d);
      assert.equal(beat(y, 4, d), null, `${y}-04-${d}: not Arbor Day`);
      assert.deepEqual(beat(y, 4, moved), [ID, "day", 0], `${y}-04-${moved}: Arbor Day, the Friday before`);
      const due = T.CALENDAR.resolveAll(n, all);
      assert.ok(!due.some((b) => b.id === ID), `${y}-04-${d}: ${due.map((b) => b.id).join(", ")}`);
      const p = T.resolveDate(n, [S, P]);
      assert.deepEqual(p && [p.id, p.part, p.daysToDay], ["pascha-us", "lead", 2], `${y}-04-${d}: Greek Easter's Good Friday`);
      assert.deepEqual(T.seasonFor(card({ shows: { cultures: ["usa"] }, preview: { date: `${y}-04-${d}` } }))?.id, "pascha-us", `${y}-04-${d}: through the card`);
    }
  });
  test("one day in each year from 2026 to 2040", () => {
    for (let y = 2026; y <= 2040; y++) {
      let n = 0;
      for (let d = 1; d <= 30; d++) if (beat(y, 4, d)) n++;
      assert.equal(n, 1, `${y}`);
    }
  });
  test("the United States calendar, nationwide, also National Arbor Day", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual(S.aka, ["National Arbor Day"]);
  });
  test("through the card with the others switched off; seasons: { 'arbor-day-us': false } turns it off", () => {
    const go = (cfg) => { const b = T.seasonFor(card({ ...cfg, preview: { date: "2028-04-28" } })); return b && [b.id, b.part]; };
    assert.deepEqual(go(only(ID)), [ID, "day"]);
    assert.equal(go({ seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("snow caps in snow", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
  });
});

describe("Arbor Day: a scene for every time of day", () => {
  const scene = (phase, rising) => I.plan(at({ phase, rising })).scene;
  test("the schoolyard in the morning, the town in the afternoon, the doorstep at dusk, the new tree alone otherwise", () => {
    assert.equal(scene("morning", true), "school");
    assert.equal(scene("afternoon", false), "town");
    assert.equal(scene("dusk", false), "doorstep");
    assert.equal(scene("dawn", true), "alone");
    assert.equal(scene("night", false), "alone");
    assert.equal(scene("night", true), "alone");
    assert.equal(scene("night", null), "alone");
  });
});

describe("Arbor Day: the tree is planted in every weather", () => {
  test("a mild dry day: one watering, no hoods, no blanket, no stake", () => {
    const p = I.plan(at());
    assert.deepEqual([p.water, p.hoods, p.leaves, p.tie, p.strokes], [1, false, false, false, 2]);
  });
  test("rain and storm: hoods, nobody waters", () => {
    for (const family of ["rain", "storm"]) {
      const p = I.plan(at({ family }));
      assert.deepEqual([p.hoods, p.water], [true, 0], family);
    }
  });
  test("wind: the sapling is held and tied; a calm day is not", () => {
    assert.equal(I.plan(at({ family: "partly", condition: "windy" })).tie, true);
    assert.equal(I.plan(at()).tie, false);
  });
  test("snow or a late frost: harder earth, a blanket of leaves, no watering", () => {
    for (const o of [{ family: "snow" }, { band: "freezing" }]) {
      const p = I.plan(at(o));
      assert.deepEqual([p.strokes, p.leaves, p.water], [3, true, 0]);
    }
  });
  test("heat: the can comes twice, but not in the rain", () => {
    assert.equal(I.plan(at({ band: "hot" })).water, 2);
    assert.equal(I.plan(at({ band: "hot", family: "rain" })).water, 0);
  });
  test("steadier by evening: the sapling swings less in the afternoon, the seedling at dusk less again, the tree at night no more", () => {
    const w = (phase) => I.swingOf(I.plan(at({ phase })), false);
    assert.ok(w("morning") > w("afternoon"));
    assert.ok(w("afternoon") > w("dusk"));
    assert.ok(w("dusk") >= w("night"));
  });
  test("wind swings it the most until it is tied, then hardly", () => {
    for (const phase of ["morning", "afternoon", "dusk", "night"]) {
      const windy = I.plan(at({ phase, family: "partly", condition: "windy" })), calm = I.plan(at({ phase }));
      assert.ok(I.swingOf(windy, false) > I.swingOf(calm, false), phase);
      assert.ok(I.swingOf(windy, true) <= 2, phase); // tied, or held in the hands
    }
  });
  test("the raincoat's hood is of the raincoat's colour, round every head", () => {
    for (const k of Object.keys(I.PEOPLE)) for (const [i, f] of I.ART[`${k}Rain`].frames.entries()) {
      const head = f.slice(0, f.findIndex((r) => r.includes("k")) + 1).join("");
      assert.ok(head.includes("J") && head.includes("h") && !head.includes("H"), `${k} ${I.POSES[i]}`);
    }
  });
  test("the hole and the heap come in three sizes, each bigger than the one before", () => {
    const size = (f) => f.join("").replace(/\./g, "").length;
    for (const k of ["hole", "heap"]) {
      const n = I.ART[k].frames.map(size);
      assert.equal(n.length, 3);
      assert.ok(n[0] < n[1] && n[1] < n[2], `${k} ${n}`);
    }
  });
  test("the blanket of leaves is low, flat and dull: nothing of a fire's yellow, orange or red", () => {
    const { frames: [f], pal } = I.ART.blanket;
    assert.ok(f.length <= 3 && f[0].length >= 6 * f.length, `${f[0].length} x ${f.length}`);
    for (const ch of new Set(f.join("").replace(/\./g, ""))) {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(pal[ch].slice(i, i + 2), 16));
      assert.ok((Math.max(r, g, b) - Math.min(r, g, b)) / Math.max(r, g, b) < 0.6, `${pal[ch]} is a strong colour`);
    }
  });
});

describe("Arbor Day: the sprites", () => {
  const h = (ht) => I.HT[ht];
  test("the young tree is about as tall as a child", () => {
    const rows = I.SAPLING[0].length;
    assert.ok(rows >= h("tall") && rows <= h("adult") + 2, `${rows}`);
    assert.equal(I.SAPLING.length, 4);
  });
  test("the spade is taller than the smallest child, shorter than a grown-up", () => {
    const spade = I.ART.spade.frames[0].filter((r) => /[^.o]/.test(r)).length;
    assert.ok(spade > h("small"), `${spade}`);
    assert.ok(spade < h("adult"), `${spade}`);
  });
  test("every person has every pose, on one grid", () => {
    for (const k of Object.keys(I.PEOPLE)) {
      assert.equal(I.ART[k].frames.length, I.POSES.length, k);
      assert.equal(I.ART[`${k}Rain`].frames.length, I.POSES.length, k);
    }
  });
});
