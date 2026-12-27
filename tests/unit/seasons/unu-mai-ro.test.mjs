// 1 Mai (Romania): the one day on the calendar (no lead-up, no afterglow),
// the story's choices per phase and weather, the things' frames and the
// content rules (no flags or slogans, the bottle only stands).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T } from "../env.mjs";

const S = T.season("unu-mai-ro");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const RAIN = { family: "rain", condition: "rainy" }, STORM = { family: "storm", condition: "lightning-rainy" }, SNOW = { family: "snow", condition: "snowy" };
const PHASES = [[{ phase: "night", rising: true }, "early"], [{ phase: "dawn", rising: true }, "arrive"], [{ phase: "morning" }, "grill"], [{ phase: "afternoon" }, "feast"], [{ phase: "dusk" }, "music"], [{ phase: "night" }, "home"]];
const CAMP_AND_COAST = ["grill", "feast", "music"];

describe("1 Mai on the calendar", () => {
  test("2027 to 2031: 1 May only", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 30), null, `${y}`);
      assert.deepEqual(beat(y, 5, 1), ["unu-mai-ro", "day", 0], `${y}`);
      assert.equal(beat(y, 5, 2), null, `${y}`);
    }
  });
  test("the facts: Romania, the whole country, its other name", () => {
    assert.equal(S.name, "1 Mai");
    assert.deepEqual([...S.cultures], ["romania"]);
    assert.deepEqual([...S.region], ["nationwide"]);
    assert.deepEqual([...S.aka], ["Ziua Muncii"]);
  });
});

describe("1 Mai's scenes", () => {
  test("a scene for every time of day; by day and at dusk the coast takes turns", () => {
    for (const [at, scene] of PHASES) {
      const P = I.plan(ctx(at)), turns = CAMP_AND_COAST.includes(scene);
      assert.equal(P.opener || P.scene, scene);
      assert.equal(P.scene, turns ? "coast" : scene);
      assert.equal(I.turnOf(P, 0), scene, "the camp first");
      assert.equal(I.turnOf(P, 1), turns ? "coast" : scene);
      assert.equal(I.turnOf(P, 2), scene);
    }
  });
  test("no beach in rain, a storm, snow, a freeze or the exceptional", () => {
    for (const extra of [RAIN, STORM, SNOW, { band: "freezing" }, { family: "exceptional", condition: "exceptional" }]) {
      for (const [at, scene] of PHASES) assert.equal(I.plan(ctx({ ...at, ...extra })).scene, scene);
    }
  });
  test("in the heat the coast plays first, then the camp", () => {
    for (const scene of CAMP_AND_COAST) {
      const P = I.plan(ctx({ ...PHASES.find(([, s]) => s === scene)[0], band: "hot" }));
      assert.deepEqual([0, 1, 2].map((i) => I.turnOf(P, i)), ["coast", scene, "coast"]);
      assert.equal(P.grill, "shut", "nobody leaves the grill open");
    }
  });
  test("a storm and the exceptional find the grill standing with its lid on, at every hour", () => {
    for (const extra of [STORM, { family: "exceptional", condition: "exceptional" }]) for (const [at, scene] of PHASES) {
      const c = ctx({ ...at, ...extra }), P = I.plan(c);
      assert.equal(I.grillFrame(c, P.grill), I.GF.lid, scene);
    }
  });
  test("every weather, band and time of day gives a scene that exists", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [at] of PHASES) {
      const P = I.plan(ctx({ family, condition, band, ...at }));
      for (const s of [P.scene, P.opener].filter(Boolean)) assert.ok(["early", "arrive", "grill", "feast", "music", "home", "coast"].includes(s), s);
    }
  });
  test("nobody sits in rain, a storm, snow or a freeze", () => {
    for (const extra of [RAIN, STORM, SNOW, { band: "freezing" }]) assert.equal(I.noSit(ctx(extra)), true);
    assert.equal(I.noSit(ctx({ band: "hot" })), false);
  });
  test("he goes on with the mici he finds; an empty or closed grill gets raw ones", () => {
    assert.deepEqual([...I.batchOf("done")], ["done"]);
    assert.deepEqual([...I.batchOf("brown")], ["brown", "done"]);
    for (const s of ["raw", "lit", "shut", "cold"]) assert.deepEqual([I.batchOf(s)[0], I.batchOf(s).at(-1)], ["raw", "done"], s);
  });
});

describe("1 Mai's places on a card", () => {
  const GRILL = [100, 200];
  test("a figure stands off the grill and apart from the others, as near as it can to its wish", () => {
    assert.equal(I.placeFor(50, { l: 0, r: 400, off: [GRILL] }), 50);
    assert.equal(I.placeFor(120, { l: 0, r: 400, off: [GRILL] }), 100);
    assert.equal(I.placeFor(120, { l: 0, r: 400, off: [GRILL], taken: [90], gap: 34 }), 56);
    assert.equal(I.placeFor(120, { l: 80, r: 170, off: [GRILL] }), 100, "a short card: still off the grill");
    assert.equal(I.placeFor(150, { l: 140, r: 190, off: [GRILL] }), 190, "no place: the least bad one");
  });
  test("the longest open stretch", () => {
    assert.deepEqual([...I.openIn(0, 400, [GRILL, [300, 340]])], [0, 100]);
    assert.deepEqual([...I.openIn(0, 400, [[0, 90], GRILL])], [200, 400]);
    assert.equal(I.openIn(0, 100, [[-10, 110]]), null);
  });
});

describe("1 Mai's things", () => {
  const { GF, TF, BF } = I;
  test("the grill: the lid in rain (off while he turns) and in a storm, snow on its rim", () => {
    assert.equal(I.grillFrame(ctx(), "brown"), GF.brown);
    assert.equal(I.grillFrame(ctx(RAIN), "brown"), GF.lid);
    assert.equal(I.grillFrame(ctx(RAIN), "brown", true), GF.brown);
    assert.equal(I.grillFrame(ctx(STORM), "brown", true), GF.lid);
    assert.equal(I.grillFrame(ctx(SNOW), "cold"), GF.snowCold);
    assert.equal(I.grillFrame(ctx(SNOW), "lit"), GF.snow);
  });
  test("smoke from lit coals only; steam in rain, none under a storm's lid; a glow from dusk and in fog", () => {
    assert.equal(I.smokeOf(ctx(), "cold").on, false);
    assert.equal(I.smokeOf(ctx(), "raw").on, true);
    assert.ok(I.smokeOf(ctx(), "shut").on && I.smokeOf(ctx(), "shut").every > I.smokeOf(ctx(), "raw").every, "a thin smoke from under the lid");
    assert.equal(I.smokeOf(ctx(RAIN), "raw").steam, true);
    assert.equal(I.smokeOf(ctx(STORM), "raw").on, false);
    assert.ok(I.smokeOf(ctx({ condition: "windy" }), "raw").drift > I.smokeOf(ctx(), "raw").drift);
    assert.equal(I.grillGlow(ctx(), "lit"), false);
    assert.equal(I.grillGlow(ctx({ phase: "dusk" }), "lit"), true);
    assert.equal(I.grillGlow(ctx({ family: "fog" }), "lit"), true);
  });
  test("the blanket is under a sheet in rain; snow lies on it and on the table, laid or bare", () => {
    assert.equal(I.blanketFrame(ctx(RAIN), "game"), BF.wet);
    assert.equal(I.blanketFrame(ctx(SNOW), "spread"), BF.snow);
    assert.equal(I.blanketFrame(ctx(), "rolled"), BF.rolled);
    for (const s of ["bare", "laid", "full", "empty"]) {
      const f = I.tableFrame(ctx(SNOW), s);
      assert.equal(f, TF[s] + TF.snow);
      assert.match(I.TABLE[f][5], /^n.*n$/, s);
    }
    assert.equal(I.tableFrame(ctx(), "full"), TF.full);
  });
  test("the blanket lies in five rows, wider towards the front", () => {
    const w = I.BLANKET[BF.spread].map((r) => r.replace(/\./g, "").length).filter(Boolean);
    assert.equal(w.length, 5);
    for (let i = 1; i < w.length; i++) assert.ok(w[i] > w[i - 1]);
  });
  test("every frame of a sprite has one size", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const w = a.frames[0][0].length, h = a.frames[0].length;
      for (const f of a.frames) { assert.equal(f.length, h, name); for (const r of f) assert.equal(r.length, w, name); }
    }
  });
});

describe("1 Mai's content rules", () => {
  const about = readFileSync(new URL("../../../src/about/unu-mai-ro.json", import.meta.url), "utf8");
  test("the text keeps to the outing: no banners, flags or portraits, nothing called an old custom, no real beach or club", () => {
    assert.doesNotMatch(about, /banner|slogan|flag|portrait|old custom|Mamaia|Costine|Vama/i);
  });
});
