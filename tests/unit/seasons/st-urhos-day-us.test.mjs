// St. Urho's Day: 16 March alone (the day before St. Patrick's, which keeps its
// own), the scenes of each part of the day, the weather's beats, where the
// shout stands (the grasshoppers never within reach) and the sprite rules
// (the pitchfork upright in every frame, the mouth open when he shouts).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "st-urhos-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d, list = [S]) => { const b = T.resolveDate(T.DAY.num(y, m, d), list); return b && [b.id, b.part, b.dayIndex]; };
const at = (phase, o = {}) => ({ part: "day", phase, condition: "cloudy", family: "cloudy", band: "cool", rising: phase === "dawn" || phase === "morning", wet: 0, ...o });

describe("St. Urho's Day on the calendar", () => {
  test("16 March only, 2027 to 2031: nothing on the 15th or the 17th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 3, 15), null, `${y}-03-15`);
      assert.deepEqual(beat(y, 3, 16), [ID, "day", 0], `${y}-03-16`);
      assert.equal(beat(y, 3, 17), null, `${y}-03-17`);
    }
    const b = T.resolveDate(T.DAY.num(2027, 3, 16), [S]);
    assert.deepEqual([b.partDays, b.daysToDay, b.daysFromDay], [1, 0, 0]);
  });
  test("St. Patrick's Day has the 17th and leads into nothing: the two never meet", () => {
    const P = T.season("st-patricks-day-us");
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 3, 16, [S, P]), [ID, "day", 0]);
      assert.deepEqual(beat(y, 3, 17, [S, P]), ["st-patricks-day-us", "day", 0]);
    }
  });
  test("the United States calendar, its regions, its other names, the release", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Finnish American communities", "Minnesota", "Michigan"]);
    assert.deepEqual(S.aka, ["St. Urho Days", "Pyhän Urhon päivä"]);
    assert.equal(S.since, "0.3.4");
  });
  test("through the card with the others switched off; its own switch turns it off", () => {
    const go = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(go("2027-03-16"), [ID, "day"]);
    assert.equal(go("2027-03-16", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("snow caps in snow", () => {
    assert.equal(S.snowCaps, true);
  });
});

describe("St. Urho's Day: the scenes", () => {
  test("each part of the day, the small hours as the evening; the tale told through the day", () => {
    assert.deepEqual(I.sceneOf(at("night", { rising: true })), ["peek"]);
    assert.deepEqual(I.sceneOf(at("dawn")), ["vine"]);
    assert.deepEqual(I.sceneOf(at("morning")), ["colours", "shout"]);
    assert.deepEqual(I.sceneOf(at("afternoon")), ["parade", "shout"]);
    assert.deepEqual(I.sceneOf(at("dusk")), ["soup", "shout"]);
    assert.deepEqual(I.sceneOf(at("night", { rising: false })), ["peek"]);
  });
  test("two scenes take turns, from the first", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.sceneAt(at("morning"), n)), ["colours", "shout", "colours", "shout"]);
    assert.equal(I.sceneAt(at("dawn"), 7), "vine");
  });
  test("purple and green together on everyone who dresses for the day", () => {
    for (const items of I.OUTFITS) {
      assert.ok(items.some((i) => i.endsWith("P")), `purple: ${items}`);
      assert.ok(items.some((i) => i.endsWith("G")), `green: ${items}`);
    }
  });
});

describe("St. Urho's Day: the weather", () => {
  test("hop-marks where snow lies, splashes in a thaw and never on dry ground in the heat, never both", () => {
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"])
      for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) for (const wet of [0, 3]) {
        const c = at("morning", { family, band, wet });
        assert.ok(!(I.snowLies(c) && I.thawOf(c)), `${family} ${band} ${wet}`);
      }
    assert.ok(I.snowLies(at("morning", { family: "snow", band: "cool" })));
    assert.ok(I.thawOf(at("morning", { family: "rain" })));
    assert.ok(I.thawOf(at("morning", { band: "mild" })));
    assert.ok(I.thawOf(at("morning", { wet: 2 })));
    assert.ok(I.thawOf(at("morning", { family: "rain", band: "hot" })));
    for (const band of ["cool", "warm", "hot"]) assert.ok(!I.thawOf(at("morning", { family: "clear", band })), band);
    assert.ok(I.snowLies(at("morning", { family: "rain", band: "freezing" })), "freezing rain leaves hop-marks");
  });
  test("the grapes shine on a mild sunny day and carry snow while it snows", () => {
    assert.equal(I.vineFrameOf(at("morning", { family: "clear", band: "mild" })), 2);
    assert.equal(I.vineFrameOf(at("morning", { family: "clear", band: "cold" })), 0);
    assert.equal(I.vineFrameOf(at("morning", { family: "cloudy", band: "mild" })), 0);
    assert.equal(I.vineFrameOf(at("morning", { family: "snow", band: "freezing" })), 1);
  });
  test("in wind the scarf streams and the shout carries further", () => {
    const calm = at("morning"), windy = at("morning", { condition: "windy", family: "partly" });
    assert.ok(I.reachOf(windy) > I.reachOf(calm));
    assert.equal(I.wearOf("scarfP", calm), "scarfP");
    assert.equal(I.wearOf("scarfP", windy), "scarfPw");
    assert.equal(I.wearOf("hatG", windy), "hatG");
    assert.equal(I.pegFrameOf(windy), 2);
    assert.ok(I.pegFrameOf(calm) < 2);
  });
});

describe("St. Urho's Day: nobody is touched", () => {
  test("the grasshoppers sit ahead of him, on the card, never closer than the gap", () => {
    for (const w of [230, 240, 300, 360, 480, 640]) for (const frac of [0.05, 0.4, 0.49, 0.6, 0.95]) for (const n of [2, 3]) {
      const c = { l: 20, r: 20 + w }, r = I.shoutAt(c, c.l + frac * w, 72, n);
      assert.equal(r.d, frac < 0.5 ? 1 : -1, "he faces the side with room");
      assert.ok(r.hoppers.length >= 1 && r.hoppers.length <= n);
      if (w >= 360 && (frac < 0.1 || frac > 0.9)) {
        assert.equal(r.hoppers.length, n, "all of them where there is room");
        assert.ok((r.man - (c.l + frac * w)) * r.d >= 50, "he stands clear of the grapes");
      }
      r.hoppers.forEach((x, i) => { if (i) assert.ok((x - r.hoppers[i - 1]) * r.d >= 42, "side by side, none on another"); });
      for (const x of r.hoppers) {
        assert.ok(x >= c.l && x <= c.r, `on the card: ${x}`);
        assert.ok((x - r.man) * r.d >= I.MIN_GAP, `ahead of him by ${I.MIN_GAP}: ${w} ${frac} ${x} ${r.man}`);
      }
    }
  });
  test("on the bottom edge the whole shout fits a phone, and keeps to the middle of a wide screen", () => {
    for (const vw of [320, 390, 1280]) for (const side of [1, -1]) {
      const e = I.edgeStage(vw), r = I.shoutAt(e, side > 0 ? e.l + 46 : e.r - 46, 72, 2);
      assert.ok(e.l >= 0 && e.r <= vw && Math.abs(e.l + e.r - vw) <= 1, `${vw}: ${e.l} to ${e.r}`);
      assert.equal(r.d, side);
      assert.equal(r.hoppers.length, 2);
      for (const x of [r.man, ...r.hoppers]) assert.ok(x > e.l && x < e.r, `${vw}: ${x}`);
    }
  });
  test("the pitchfork stands upright in every frame", () => {
    for (const [i, f] of [...I.URHO, ...I.URHO_WET].entries()) {
      const x = I.FORK_X;
      const shaft = f.map((row) => row[x]).filter((ch) => ch === "l").length;
      assert.ok(shaft >= 18, `frame ${i}: the shaft is one column, ${shaft} px long`);
    }
  });
  test("every umbrella's shaft ends in a hand", () => {
    // both sprites are painted at 2 px a pixel with a 1-pixel border; the shaft is column 8, its last row 16
    for (const [kind, frames] of [["urho", I.URHO_WET], ["adult", I.ADULT_WET], ["kid", I.KID_WET]]) {
      const [x, y] = I.UMBRELLA_AT[kind], col = x / 2 + 8, end = y / 2 + 16;
      for (const [i, f] of frames.entries()) assert.ok([f[end], f[end + 1]].some((row) => row[col] === "s"), `${kind} frame ${i}: ${col}, ${end}`);
    }
  });
  test("the mouth is wide open when he shouts, and closed otherwise", () => {
    const open = (f) => f.join("").split("").filter((ch) => ch === "d" || ch === "r" || ch === "o").length;
    for (const [k, f] of [...I.URHO, ...I.URHO_WET].entries()) {
      const i = k % I.URHO.length;
      const n = f.slice(10, 19).map((r) => r.slice(8, 17)).join("").split("").filter((ch) => ch === "d" || ch === "r").length;
      if (i === I.SHOUT || i === I.SHOUT + 1) assert.ok(n >= 20, `frame ${i}: ${n}`);
      else assert.ok(n <= 4, `frame ${i}: ${n}`);
    }
    assert.ok(open(I.URHO[I.SHOUT]) > 0);
  });
});
