// Fronleichnam (Corpus Christi, Germany): Western Easter + 60, one lead-up
// day (sorting petals, the board picture outdoors), the day at dawn and in
// the morning only (the carpet grows picture by picture, then the
// procession crosses it); the diary's step count only rises, the child is
// absent in the small hours and at dawn, geometry from the carpet box, and
// the art (the canopy group as one wide sprite, four growing pictures).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T } from "../env.mjs";

const ID = "fronleichnam-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", false], ["morning", false], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "lead", dayIndex: 0, daysToDay: 1, daysFromDay: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: false, dark: false, ...extra });
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ ...extra, phase, rising }));
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const chars = (frames) => new Set(frames.flat().join(""));

describe("Fronleichnam on the calendar", () => {
  const TABLE = [[2027, [5, 26], [5, 27]], [2028, [6, 14], [6, 15]], [2029, [5, 30], [5, 31]], [2030, [6, 19], [6, 20]], [2031, [6, 11], [6, 12]]];
  test("2027 to 2031: Wednesday the lead-up, Thursday the day, nothing either side", () => {
    for (const [y, lead, day] of TABLE) {
      const before = new Date(Date.UTC(y, lead[0] - 1, lead[1] - 1)), after = new Date(Date.UTC(y, day[0] - 1, day[1] + 1));
      assert.equal(beat(y, before.getUTCMonth() + 1, before.getUTCDate() - 1 < 1 ? 28 : before.getUTCDate() - 1) && beat(y, before.getUTCMonth() + 1, before.getUTCDate() - 1) === null ? null : beat(y, before.getUTCMonth() + 1, before.getUTCDate() - 1), null, `${y} two days before`);
      assert.deepEqual(beat(y, ...lead), ["lead", 0], `${y} lead`);
      assert.deepEqual(beat(y, ...day), ["day", 0], `${y} day`);
      assert.equal(beat(y, after.getUTCMonth() + 1, (after.getUTCDate() - 1) % 28 + 1) && beat(y, after.getUTCMonth() + 1, after.getUTCDate()), null, `${y} day after`);
    }
  });
  test("1950-2100: always a Thursday, 21 May to 24 June", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      const iso = T.DAY.iso(o.start), dt = new Date(`${iso}T12:00:00Z`);
      assert.equal(dt.getUTCDay(), 4, `${iso} Thursday`);
      assert.ok(iso.slice(5) >= "05-21" && iso.slice(5) <= "06-24", iso);
    }
  });
  test("the facts: Easter + 60, lead 1, after 0, day dawn and morning, six states, Germany, 0.3.3", () => {
    const ref = T.DATE.westernEaster(60);
    for (const y of [2027, 2029, 2031]) assert.deepEqual(S.date.occ(y), ref.occ(y), `${y}`);
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.parts.day.phases, ["dawn", "morning"]);
    assert.deepEqual(S.region, ["Baden-Württemberg", "Bavaria", "Hesse", "North Rhine-Westphalia", "Rhineland-Palatinate", "Saarland"]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.equal(S.since, "0.3.3");
    assert.equal(S.name, "Fronleichnam");
    assert.deepEqual(S.aka, ["Prangertag", "Blumenteppich"]);
  });
});

describe("the story", () => {
  test("lead: sorting until dusk, the boards at dusk and evening; child from the morning, crates fill at dawn", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["sort", "sort", "sort", "sort", "boards", "boards"]);
    assert.deepEqual(cells().map((c) => I.plan(c).child), [false, false, true, true, true, true]);
    assert.deepEqual(cells().map((c) => I.plan(c).crates), [0, 1, 1, 1, 1, 1]);
    assert.deepEqual(cells().map((c) => I.plan(c).boardFrame), [1, 1, 1, 1, 1, 2]);
  });
  test("day: dawn grows the carpet picture by picture from the diary's steps, morning the finished carpet, other cells nothing", () => {
    const dawn = ctx({ part: "day", phase: "dawn" });
    const got = [];
    for (let total = 0; total <= 16; total++) { const p = I.plan(dawn, { carpet: total }); got.push([p.pic, p.from]); }
    assert.deepEqual(got, [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2], [2, 3], [3, 0], [3, 1], [3, 2], [3, 3], [3, 4]]);
    assert.deepEqual(I.carpetStepsFor(I.plan(dawn, { carpet: 6 })), [4, 2, 0, 0]);
    assert.deepEqual(I.carpetStepsFor(I.plan(ctx({ part: "day", phase: "morning" }))), [4, 4, 4, 4]);
    assert.equal(I.plan(ctx({ part: "day", phase: "morning" })).scene, "procession");
    for (const [phase, rising] of CELLS) {
      const p = I.plan(ctx({ part: "day", phase, rising }));
      if (phase !== "dawn" && phase !== "morning") assert.equal(p.scene, null, `${phase}`);
      assert.equal(I.plan(ctx({ part: "after", phase, rising })).scene, null, `after ${phase}`);
    }
  });
  test("the diary: a mark already seen raises the dawn picture, a later morning step never lowers it", () => {
    const dawn = ctx({ part: "day", phase: "dawn" });
    let prev = -1;
    for (let total = 0; total <= 16; total++) {
      const steps = I.carpetStepsFor(I.plan(dawn, { carpet: total }));
      const sum = steps.reduce((a, b) => a + b, 0);
      assert.equal(sum, total, `total ${total}`);
      assert.ok(sum >= prev, "never backwards");
      prev = sum;
    }
    assert.equal(I.plan(ctx({ part: "day", phase: "morning" }), { passed: true }).passed, true);
    assert.equal(I.plan(ctx({ part: "day", phase: "morning" })).passed, false);
  });
  test("the about file's scenes are the plan's", () => {
    const about = JSON.parse(readFileSync(new URL(`../../../src/about/${ID}.json`, import.meta.url), "utf8"));
    const seen = new Set();
    for (const part of ["lead", "day"]) for (const c of cells({ part })) for (const st of [{}, { carpet: 5 }, { carpet: 16, passed: true }]) {
      const sc = I.plan(c, st).scene;
      if (sc) seen.add(sc);
    }
    assert.deepEqual([...seen].sort(), Object.keys(about.scenes).sort());
  });
});

describe("weather and temperature", () => {
  const at = (extra) => I.plan(ctx({ part: "day", phase: "dawn", ...extra }));
  test("the tarpaulin only in rain at dawn; stray petals only in wind; fog slows the colours; the procession is never hurried or slipped", () => {
    for (const family of FAMILIES) {
      const p = at({ family, condition: family === "rain" ? "rainy" : "sunny" });
      assert.equal(p.tarp, family === "rain", family);
      assert.equal(p.fogSlow, family === "fog", family);
      assert.equal(p.scene, "lay", `${family} still lays`);
    }
    assert.equal(at({ family: "partly", condition: "windy" }).stray, true);
    assert.equal(at({ family: "partly", condition: "partlycloudy" }).stray, false);
    assert.equal(at({ family: "rain", condition: "rainy" }).wind, 0);
    assert.equal(at({ family: "storm", condition: "lightning-rainy" }).wind, 3);
    for (const family of FAMILIES) assert.equal(I.plan(ctx({ part: "day", phase: "morning", family })).scene, "procession", family);
  });
});

describe("geometry", () => {
  const leg = { x0: 126, x1: 474, y: 300 };
  const card = { l: 100, r: 500, top: 300 };
  const clearOf = (spot, box, half = 14) => spot + half <= box.x - 2 || spot - half >= box.x + box.w + 2;
  test("figures flank the box at its left end, middle and right end without standing on it, in both orders", () => {
    for (const box of [{ x: 104, w: 240 }, { x: 220, w: 240 }, { x: 336, w: 160 }]) {
      const spots = I.flankSpots(box, card);
      assert.ok(spots.length >= 1, JSON.stringify(box));
      for (const s of spots) assert.ok(clearOf(s, box), `${s} clear of ${JSON.stringify(box)}`);
      assert.ok(Math.min(...spots.map((s) => Math.abs(s - (box.x - 18)))) < 1 || Math.min(...spots.map((s) => Math.abs(s - (box.x + box.w + 18)))) < 1, "one figure at a box end");
      if (spots.length === 2) assert.ok(Math.abs(spots[1] - spots[0]) >= 28, "figures apart");
      const segs = I.freeSegs(leg, box);
      for (const s of segs) assert.ok(s.x1 <= box.x - 8 || s.x0 >= box.x + box.w + 8, "free segment clear");
    }
    assert.deepEqual(I.freeSegs(leg, { x: 104, w: 240 }).map((s) => [s.x0, s.x1]), [[126, 96]].filter((s) => s[1] - s[0] >= 16).concat([[352, 474]].filter((s) => s[1] - s[0] >= 16)).map((s) => s));
  });
  test("zone centres run left to right inside the box; procession slots keep the canopy clear", () => {
    const box = { x: 150, w: 280 };
    const zs = [0, 1, 2, 3].map((i) => I.zoneX(box, i));
    assert.deepEqual(zs, [185, 255, 325, 395]);
    for (const minimal of [false, true]) {
      const slots = I.procSlots(minimal).map((s) => s.slot).sort((a, b) => a - b);
      for (let i = 1; i < slots.length; i++) assert.ok(slots[i] - slots[i - 1] >= 24, `slots ${slots}`);
      const canopyHalf = 48, otherHalf = 14;
      for (const s of slots) if (s !== 0) assert.ok(Math.abs(s) >= canopyHalf + otherHalf - 2 || Math.abs(s) >= 66, `slot ${s}`);
    }
    assert.deepEqual(I.procSlots(true).map((s) => s.k), ["server", "canopy"]);
    assert.equal(I.procSlots(false).filter((s) => s.k === "server").length, 2);
  });
});

describe("the art", () => {
  const size = (frames) => { const h = frames[0].length, w = frames[0][0].length; for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w, JSON.stringify(f)); } return [w, h, frames.length]; };
  test("sizes and frame counts", () => {
    assert.deepEqual(size(I.MAKER_W), [14, 20, 13]);
    assert.deepEqual(size(I.MAKER_M), [14, 20, 13]);
    assert.deepEqual(size(I.CHILD), [10, 13, 9]);
    assert.deepEqual(size(I.SERVER), [12, 16, 7]);
    assert.deepEqual(size(I.CANOPY), [48, 27, 4]);
    assert.deepEqual(size(I.TABLE), [42, 20, 2]);
    assert.deepEqual(size(I.BOARDS), [38, 16, 3]);
    assert.deepEqual(size(I.BIRCH), [9, 22, 1]);
    for (const m of I.MOTIFS) assert.deepEqual(size(m), [16, 12, 5]);
  });
  test("each picture grows petal by petal: every step adds pixels, none is lost, the bare bed is empty", () => {
    for (const [kind, frames] of I.MOTIF_KINDS.map((k, i) => [k, I.MOTIFS[i]])) {
      assert.ok([...frames[0].join("")].every((ch) => ch === "."), `${kind} starts as grass`);
      for (let f = 1; f <= 4; f++) {
        let added = 0;
        for (let y = 0; y < 12; y++) for (let x = 0; x < 16; x++) {
          const before = frames[f - 1][y][x], now = frames[f][y][x];
          if (before !== ".") assert.equal(now, before, `${kind} step ${f} keeps its petals`);
          if (before === "." && now !== ".") added++;
        }
        assert.ok(added > 0, `${kind} step ${f} grows`);
      }
    }
  });
  test("the canopy group in one sprite: wide cloth, four poles, the white cope and the golden sunburst", () => {
    const f = I.CANOPY[0];
    const cloth = f.join("").split("").filter((ch) => ch === "C").length;
    assert.ok(cloth >= 24, `cloth ${cloth}`);
    const poleCols = [];
    for (let x = 0; x < 48; x++) { let n = 0; for (let y = 6; y <= 15; y++) if (f[y][x] === "b") n++; if (n >= 6) poleCols.push(x); }
    assert.equal(poleCols.length, 4, `poles ${poleCols}`);
    assert.ok(f.flat().join("").includes("nnnn"), "white cope");
    const gold = f.flat().join("").split("").filter((ch) => ch === "G").length;
    assert.ok(gold >= 20, `sunburst and trim ${gold}`);
    for (let k = 1; k < 4; k++) assert.notDeepEqual(I.CANOPY[k], I.CANOPY[k - 1], `walking frame ${k}`);
  });
  test("every colour is in its palette; snow overlays share the figures' grids", () => {
    for (const [name, d] of Object.entries(I.ART)) for (const fr of d.frames) for (const row of fr) for (const ch of row) assert.ok(ch === "." || ch in d.pal, `${name}: ${ch}`);
    for (const [fig, ov] of [["makerW", "makerWSnow"], ["makerM", "makerMSnow"], ["child", "childSnow"], ["server", "serverSnow"], ["folW", "folWSnow"], ["folM", "folMSnow"], ["canopy", "canopySnow"]]) {
      const a = I.ART[fig].frames, b = I.ART[ov].frames;
      assert.equal(b.length, a.length, ov);
      assert.deepEqual([b[0][0].length, b[0].length], [a[0][0].length + 2, a[0].length + 2], ov);
    }
    assert.deepEqual([...chars(I.MAKER_W)].filter((ch) => !"sTkHBaprynb.".includes(ch)), []);
  });
  test("no two neighbours share face and coat: the makers and followers differ in dress or hair", () => {
    assert.notDeepEqual(I.FL_PALS.makerW.T, I.FL_PALS.makerM.T);
    assert.notDeepEqual(I.FL_PALS.folW.T, I.FL_PALS.folM.T);
    assert.notDeepEqual(I.FL_PALS.makerW.H, I.FL_PALS.makerM.H);
    assert.ok(I.MAKER_W[0].join("").includes("H"), "hair");
    assert.ok(!I.CHILD.flat().join("").includes("T") || I.FL_PALS.child.T !== I.FL_PALS.makerW.T, "child dressed apart");
  });
});
