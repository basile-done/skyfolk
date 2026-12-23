// Epiphany in Tarpon Springs (6 January): the dates, one scene list for each
// time of day (the dove, the dive, the docks), the scene in every weather, the
// room the water needs beside the weather strip, the ways of the cross and of
// the boys, and the sprite rules (the cross small, pale and plain).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "epiphany-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, noon: false, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Epiphany in Tarpon Springs on the calendar", () => {
  test("2027 to 2031: 6 January plays, 5 and 7 January do not", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 5), null, `${y}`);
      assert.deepEqual(beat(y, 1, 6), [ID, "day", 0]);
      assert.equal(beat(y, 1, 7), null, `${y}`);
    }
  });
  test("the facts: one day, the United States, Florida", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 1, 6]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Florida"]);
    assert.equal(S.name, "Epiphany in Tarpon Springs");
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("by the time of day: boats in the morning, the dove, the dive and the docks in that order in the afternoon, quiet otherwise", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))),
      [["night"], ["daybreak"], ["boats"], ["dove", "dive", "docks"], ["lamps"], ["lamps"]]);
  });
  test("a window of the afternoon: the dove, the dive, the docks, and the docks stay; around noon in turns", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.stateOf(ctx(), n).scene), ["dove", "dive", "docks", "docks", "docks"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.stateOf(ctx({ noon: true }), n).scene), ["dove", "dive", "dove", "dive"]);
  });
  test("from solar noon the dove, then the dive, also in a polar night", () => {
    for (const phase of ["afternoon", "night"]) assert.deepEqual(I.sceneOf(ctx({ phase, noon: true })), ["dove", "dive"]);
    assert.deepEqual([0, 1, 2].map((n) => I.stateOf(ctx({ noon: true }), n).scene), ["dove", "dive", "dove"]);
  });
  test("every scene has its sequence, for every condition and band", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) for (const [phase, rising] of CELLS) for (let n = 0; n < 3; n++) {
      const P = I.stateOf(ctx({ family, condition, band, phase, rising }), n);
      assert.equal(typeof I.SCENES[P.scene].play, "function", `${family} ${band} ${phase} ${n}`);
    }
  });
  test("weather: pale water in fog, dark water from dusk, snow on the boats, rougher water in wind and storm", () => {
    assert.equal(I.stateOf(ctx({ family: "fog", condition: "fog" })).water, "waterFog");
    assert.equal(I.stateOf(ctx({ phase: "dusk" })).water, "waterNight");
    assert.equal(I.stateOf(ctx({ phase: "night", family: "fog", condition: "fog" })).water, "waterNight", "no pale band under a dark sky");
    assert.equal(I.stateOf(ctx()).water, "water");
    assert.equal(I.stateOf(ctx({ family: "snow", condition: "snowy" })).snow, true);
    assert.equal(I.stateOf(ctx({ family: "partly", condition: "windy" })).rough, true);
    assert.equal(I.stateOf(ctx({ family: "storm", condition: "lightning" })).storm, true);
  });
  test("the water lies at the bottom, above a low weather strip, or not at all", () => {
    assert.deepEqual(I.frameOfScreen(800, null), { lift: 0, top: 4 });
    assert.deepEqual(I.frameOfScreen(800, { top: 60, bottom: 120 }), { lift: 0, top: 124 });
    assert.deepEqual(I.frameOfScreen(800, { top: 700, bottom: 780 }), { lift: 102, top: 58 });
    assert.equal(I.frameOfScreen(220, { top: 100, bottom: 160 }), null);
  });
});

describe("the dive", () => {
  test("the cross comes down on a low arc from the side, falling faster and faster, to under the waves", () => {
    const at = Array.from({ length: 25 }, (_, i) => I.crossAt(i / 24, 108)), top = at.findIndex((p) => p.up === Math.max(...at.map((q) => q.up)));
    assert.ok(at[0].x > 60 && at[24].x === 0, "from the side to the place where it goes in");
    assert.ok(at[24].up <= -26, "under the front waves, not left on them");
    const falls = at.slice(top + 1).map((p, i) => at[top + i].up - p.up);
    for (let i = 1; i < falls.length; i++) assert.ok(falls[i] > falls[i - 1] && falls[i] < falls[i - 1] + 2, `an even fall: ${falls.map((v) => v.toFixed(1))}`);
  });
  test("every boy leaps towards the place where the cross went in, and none lands on another", () => {
    assert.equal(I.BOYS_AT.length, 6);
    for (const b of I.BOYS_AT) {
      assert.ok(Math.sign(b.x) === Math.sign(b.to) && Math.abs(b.to) < Math.abs(b.x) - 40, `from ${b.x} to ${b.to}`);
      assert.ok(Math.abs(b.to) > 20, "the place itself stays free");
    }
    const xs = I.BOYS_AT.map((b) => b.to).sort((a, b) => a - b);
    for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 20, `${xs}`);
  });
});

describe("the sprites", () => {
  test("the cross is plain: two pale bars and nothing else, in flight and in the finder's hand", () => {
    const own = [...new Set(I.crossArt().join("").replace(/[.o]/g, ""))].sort();
    assert.deepEqual(own, ["T", "t"]);
    const held = I.finderArt().join("");
    assert.ok(held.includes("T") && held.includes("t"));
    for (const [k, a] of Object.entries(I.ART)) if (!["cross", "finder"].includes(k)) for (const f of a.frames) assert.ok(!/[Tt]/.test(f.join("")) || k.startsWith("water"), `${k} has no cross`);
  });
  test("the cross stands above the finder's head", () => {
    const rows = I.finderArt(), first = (ch) => rows.findIndex((r) => r.includes(ch));
    assert.ok(first("h") - first("T") >= 8);
  });
  test("the dove's wings stand clear of its body in every frame, with a shade that holds on white", () => {
    for (const f of [0, 1, 2]) {
      const rows = I.dove(f), ys = rows.flatMap((r, y) => (/[^.]/.test(r) ? [y] : []));
      const clear = rows.filter((r, y) => (y < 8 || y > 14) && /[^.]/.test(r)).length;
      assert.ok(clear >= 3, `frame ${f}: ${clear} rows of wing above or below the body (${ys[0]}-${ys.at(-1)})`);
      assert.ok(rows.join("").split("B").length > 10, `frame ${f}: the blue-grey shade`);
    }
  });
  test("everybody has hair: a colour letter the clothes do not wipe out", () => {
    const hair = I.ART.boy0.pal.h;
    assert.ok(hair);
    for (const k of ["boy0", "boy1", "boy2", "head0", "head1", "head2", "folk0", "folk1", "folk2", "folk3"]) for (const f of I.ART[k].frames) assert.ok(f.join("").includes("h"), k);
  });
  test("snow on a boat has an edge that shows on a white card", () => {
    for (const k of ["spongeSnow", "rowSnow"]) {
      const rows = I.ART[k].frames[0];
      for (let x = 0; x < rows[0].length; x++) { const y = rows.findIndex((r) => r[x] !== "."); if (y >= 0) assert.equal(rows[y][x], "B", `${k}, column ${x}`); }
    }
  });
  test("three wing beats of the dove, three states of the bearer, four of a boy", () => {
    assert.equal(I.ART.dove.frames.length, 3);
    assert.equal(I.ART.bearer.frames.length, 3);
    assert.equal(I.BOYS.length, 4);
    assert.equal(new Set(I.BOYS.map((f) => f.join())).size, 4);
  });
});
