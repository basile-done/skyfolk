// Feux de la Saint-Jean: the window on the calendar (lead-up 22 Jun, the two
// days 23–24 Jun), the scene of each part and phase, what the weather
// changes, the ring round the fire and the sprite rules (no child, nothing on
// the fire).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "saint-jean-fr";
const S = T.season(ID);
const { ART, CAST, FIRE, PILE, sceneOf, plan, ringSpot, handLink, HANDS, ringRx, RY } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, dayIndex, phase, o = {}) => ({ part, dayIndex, phase, rising: phase === "dawn" || phase === "morning", family: "clear", condition: "sunny", band: "mild", ...o });
const PHASES = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("saint-jean-fr on the calendar", () => {
  test("lead-up 22 Jun, the days 23 and 24 Jun, nothing on 21 or 25, every year", () => {
    for (let y = 2027; y <= 2040; y++) {
      assert.equal(beat(y, 6, 21), null, `${y}-06-21`);
      assert.deepEqual(beat(y, 6, 22), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 6, 23), [ID, "day", 0]);
      assert.deepEqual(beat(y, 6, 24), [ID, "day", 1]);
      assert.equal(beat(y, 6, 25), null, `${y}-06-25`);
    }
  });
  test("through the card with the others off; switched off by seasons", () => {
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-06-22"), [ID, "lead"]);
    assert.deepEqual(at("2027-06-24"), [ID, "day"]);
    assert.equal(at("2027-06-24", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("facts: France, nationwide, snow caps", () => {
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.since, "0.3.4");
  });
});

describe("saint-jean-fr: the scenes", () => {
  const row = (part, d) => PHASES.map(([phase, rising]) => sceneOf(ctx(part, d, phase, { rising })));
  test("small hours, dawn, morning, afternoon, dusk, evening of each date", () => {
    assert.deepEqual(row("lead", 0), ["watch", "gather", "gather", "gather", "gather", "watch"]);
    assert.deepEqual(row("day", 0), ["stands", "crown", "crown", "crown", "light", "dance"]);
    assert.deepEqual(row("day", 1), ["embers", "herbs", "ashes", "door", "door", "door"]);
  });
  test("the pile grows from dawn on the 22nd and stands finished on the 23rd", () => {
    assert.equal(plan(ctx("lead", 0, "dawn")).stage, 1);
    assert.equal(plan(ctx("lead", 0, "afternoon")).stage, 2);
    assert.equal(plan(ctx("day", 0, "morning")).stage, 3);
    assert.equal(plan(ctx("day", 0, "dusk")).stage, 4);
  });
  test("rain: canvas over the pile at dusk, a canvas roof and hoods at night; storm too", () => {
    for (const family of ["rain", "storm"]) {
      const dusk = plan(ctx("day", 0, "dusk", { family })), night = plan(ctx("day", 0, "night", { family, rising: false }));
      assert.deepEqual([dusk.cover, night.roof, night.wet], [true, true, true]);
    }
    const dry = plan(ctx("day", 0, "dusk"));
    assert.deepEqual([dry.cover, dry.roof], [false, false]);
  });
  test("wind, heat, fog, snow and the water on the herbs", () => {
    assert.equal(plan(ctx("day", 0, "night", { condition: "windy" })).dancers, 5);
    assert.equal(plan(ctx("day", 0, "night")).dancers, 8);
    assert.ok(plan(ctx("day", 0, "night", { band: "hot" })).revMs > plan(ctx("day", 0, "night")).revMs);
    assert.ok(plan(ctx("day", 0, "night", { family: "fog" })).glow > plan(ctx("day", 0, "night")).glow);
    assert.equal(plan(ctx("day", 1, "dawn")).water, "dew", "dew on a fair dawn too");
    assert.equal(plan(ctx("day", 1, "dawn", { family: "rain" })).water, "rain");
    assert.equal(plan(ctx("day", 1, "dawn", { family: "snow" })).water, "frost");
  });
});

describe("saint-jean-fr: the ring round the fire", () => {
  test("a closed ring with dancers behind and in front, never near the flames", () => {
    for (const w of [188, 148]) {
      const rx = ringRx(w);
      for (let k = 0; k < 48; k++) {
        const spots = Array.from({ length: 8 }, (_, i) => ringSpot(i, 8, (2 * Math.PI * k) / 48, rx, RY));
        assert.ok(spots.filter((s) => s.front).length >= 3 && spots.filter((s) => !s.front).length >= 3);
        // on the ground every dancer keeps its distance from the fire at the centre
        for (const s of spots) assert.ok((s.x / rx) ** 2 + (s.y / RY) ** 2 > 0.99);
      }
    }
  });
  test("in wind the dancers keep to the windward side, in an open curve", () => {
    for (let k = 0; k < 24; k++) for (let i = 0; i < 5; i++) assert.ok(ringSpot(i, 5, (2 * Math.PI * k) / 24, 70, RY, 1).x < 0);
  });
  test("joined hands run from one dancer's hand to the next", () => {
    const a = { x: -30, y: 0, hop: 0 }, b = { x: 30, y: 0, hop: 0 }, l = handLink(a, b);
    assert.deepEqual([l.x, l.y], [a.x + HANDS.x, HANDS.y]);
    assert.equal(l.len, b.x - a.x - 2 * HANDS.x);
    assert.equal(l.deg, 0);
  });
});

describe("saint-jean-fr: the pictures", () => {
  test("all adults of one height; the villager and her partner lead the cast", () => {
    assert.deepEqual(CAST.slice(0, 2).map((p) => p.id), ["me", "him"]);
    for (const p of CAST) {
      assert.ok(ART[p.id] && ART[`${p.id}Ring`], p.id);
      assert.equal(ART[p.id].frames[0].length, 20);
      assert.equal(ART[`${p.id}Ring`].frames[0].length, 20);
    }
  });
  test("the fire holds small and the same light in both shapes; the pile grows stage by stage", () => {
    assert.equal(FIRE.length, 8);
    for (const f of FIRE) assert.ok(f.length <= 30 && f[0].length <= 22);
    const filled = (rows) => rows.join("").replace(/\./g, "").length;
    for (let i = 1; i < PILE.length; i++) assert.ok(filled(PILE[i]) >= filled(PILE[i - 1]));
  });
});
