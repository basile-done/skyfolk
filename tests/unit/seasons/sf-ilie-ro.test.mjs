// Sfântul Ilie: the window on the calendar (lead-up 18–19 Jul, the day
// 20 Jul, afterglow 21–22 Jul), the story's pure choices (bees, hives, the
// chariot's ride in each weather, what each part puts on the cards, where
// things go, the driver's pose) and the sprite rules (the driver is a
// silhouette with no face; the whip is dark).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("sf-ilie-ro");
const I = S.internals;
// Its own beat on a local date, this season alone (other holidays must not change this test).
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o) => ({ family: "clear", condition: "sunny", band: "warm", phase: "afternoon", part: "day", dayIndex: 0, ...o });

describe("Sfântul Ilie on the calendar", () => {
  test("lead-up 18–19 Jul, the day 20 Jul, afterglow 21–22 Jul", () => {
    assert.equal(beat(2027, 7, 17), null);
    assert.deepEqual(beat(2027, 7, 18), ["sf-ilie-ro", "lead", 0]);
    assert.deepEqual(beat(2027, 7, 19), ["sf-ilie-ro", "lead", 1]);
    assert.deepEqual(beat(2027, 7, 20), ["sf-ilie-ro", "day", 0]);
    assert.deepEqual(beat(2027, 7, 21), ["sf-ilie-ro", "after", 0]);
    assert.deepEqual(beat(2027, 7, 22), ["sf-ilie-ro", "after", 1]);
    assert.equal(beat(2027, 7, 23), null);
  });
  test("every year the same dates (2026–2040)", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 7, 17), null, `${y}-07-17`);
      assert.deepEqual([18, 19, 20, 21, 22].map((d) => beat(y, 7, d).slice(1)), [["lead", 0], ["lead", 1], ["day", 0], ["after", 0], ["after", 1]], `${y}`);
      assert.equal(beat(y, 7, 23), null, `${y}-07-23`);
    }
  });
  test("countdown and count-up in the context", () => {
    const l = T.resolveDate(T.DAY.num(2027, 7, 18), [S]);
    assert.deepEqual([l.partDays, l.daysToDay, l.daysFromDay], [2, 2, 0]);
    const a = T.resolveDate(T.DAY.num(2027, 7, 22), [S]);
    assert.deepEqual([a.partDays, a.daysToDay, a.daysFromDay], [2, 0, 2]);
  });
  test("seasonal_preview picks each part whatever the date", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex, b.daysToDay, b.daysFromDay]; };
    assert.deepEqual(pick("sf-ilie-ro:lead"), ["lead", 0, 2, 0]);
    assert.deepEqual(pick("sf-ilie-ro:lead:1"), ["lead", 1, 1, 0]);
    assert.deepEqual(pick("sf-ilie-ro"), ["day", 0, 0, 0]);
    assert.deepEqual(pick("sf-ilie-ro:after:1"), ["after", 1, 0, 2]);
  });
  test("snow caps only while it snows (the self-test forces snow), no phase limits", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    for (const f of ["clear", "partly", "cloudy", "rain", "storm", "fog"]) assert.equal(S.caps({ family: f }), false, f);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.equal(S.selftest.part, "day");
    assert.equal(S.selftest.weather.condition, "snowy");
  });
});

describe("the story's choices", () => {
  test("bees fly on dry, warm-enough days; they stay in at night, in rain, storm, fog, snow and when it is cool or colder", () => {
    assert.equal(I.beesFly(ctx()), true);
    assert.equal(I.beesFly(ctx({ band: "mild", phase: "dusk" })), true);
    assert.equal(I.beesFly(ctx({ band: "hot", family: "partly", condition: "windy" })), true);
    for (const o of [{ phase: "night" }, { family: "rain" }, { family: "storm" }, { family: "fog" }, { family: "snow" }, { band: "cool" }, { band: "cold" }, { band: "freezing" }]) assert.equal(I.beesFly(ctx(o)), false, JSON.stringify(o));
  });
  test("the hives: open; covered in rain and storms; wrapped in straw when cool or colder, or in snow", () => {
    assert.equal(I.hiveLook(ctx()), 0);
    assert.equal(I.hiveLook(ctx({ band: "hot" })), 0);
    assert.equal(I.hiveLook(ctx({ family: "rain" })), 1);
    assert.equal(I.hiveLook(ctx({ family: "storm", band: "cold" })), 1, "the tarp first");
    assert.equal(I.hiveLook(ctx({ band: "cool" })), 2);
    assert.equal(I.hiveLook(ctx({ family: "snow", band: "mild" })), 2);
  });
  test("a parasol in the heat (not in the rain); wind from the condition", () => {
    assert.equal(I.parasol(ctx({ band: "hot" })), true);
    assert.equal(I.parasol(ctx({ band: "hot", family: "storm" })), false);
    assert.equal(I.parasol(ctx({ band: "warm" })), false);
    assert.equal(I.windy(ctx({ condition: "windy" })), true);
    assert.equal(I.windy(ctx({ condition: "windy-variant" })), true);
    assert.equal(I.windy(ctx({ condition: "sunny" })), false);
  });
  test("the chariot rides the real storm: twice a sequence, larger, lower, with a spark shower and a stronger rumble", () => {
    const fair = I.chariotPlan(ctx()), storm = I.chariotPlan(ctx({ family: "storm", condition: "lightning-rainy" }));
    assert.deepEqual([fair.big, fair.passes, fair.shower, fair.high], [false, 1, false, true]);
    assert.deepEqual([storm.big, storm.passes, storm.shower, storm.high], [true, 2, true, false]);
    assert.ok(storm.ms < fair.ms, "faster in the storm");
    assert.ok(storm.shake > fair.shake);
    assert.ok(storm.glow > fair.glow);
  });
  test("the chariot at night is the only light (big glow, long embers); in fog only the glow shows; wind streams the trail", () => {
    const fair = I.chariotPlan(ctx()), night = I.chariotPlan(ctx({ phase: "night" })), fog = I.chariotPlan(ctx({ family: "fog" }));
    assert.ok(night.glow > fair.glow && night.embers > fair.embers);
    assert.ok(fog.alpha < 0.2 && fog.glow >= night.glow);
    assert.equal(fair.alpha, 1);
    assert.equal(I.chariotPlan(ctx({ family: "partly", condition: "windy" })).wind, true);
    assert.equal(fair.wind, false);
  });
  test("each part's beat: the lead-up (the cloud on the eve), the day with honey, the apples to church and the scene, the afterglow winding down", () => {
    const lead0 = I.plan(ctx({ part: "lead", dayIndex: 0 })), lead1 = I.plan(ctx({ part: "lead", dayIndex: 1 }));
    assert.deepEqual([lead0.hives, lead0.honey.length, lead0.cloud], [2, 0, false]);
    assert.equal(lead1.cloud, true);
    const day = I.plan(ctx()), rainy = I.plan(ctx({ family: "rain" }));
    assert.deepEqual([day.hives, day.honey, day.share, day.cloud], [2, [0, 2, 0], true, false]);
    assert.equal(rainy.share, false, "no honey scene in the rain");
    const a0 = I.plan(ctx({ part: "after", dayIndex: 0 })), a1 = I.plan(ctx({ part: "after", dayIndex: 1 }));
    assert.deepEqual([a0.hives, a0.honey.length, a0.scorch, a0.carry, a0.apple], [2, 2, true, true, true]);
    assert.deepEqual([a1.hives, a1.honey.length, a1.scorch], [1, 1, false]);
  });
  test("the apples: to church in every phase of the day but the night, whatever the weather; none on the cards or eaten before that, a basket of them afterwards", () => {
    for (const family of ["clear", "rain", "storm", "snow", "fog"]) for (const phase of ["dawn", "morning", "afternoon", "dusk", "night"]) {
      const day = I.plan(ctx({ family, phase }));
      assert.equal(day.church, phase !== "night", `${family}, ${phase}`);
      assert.ok(!day.apple && !day.honey.includes(1), "no basket stands about before the church");
    }
    for (const dayIndex of [0, 1]) {
      const lead = I.plan(ctx({ part: "lead", dayIndex })), after = I.plan(ctx({ part: "after", dayIndex }));
      assert.deepEqual([lead.church, lead.apple, lead.honey], [false, false, []]);
      assert.deepEqual([after.church, after.apple, after.honey.includes(1)], [false, true, true]);
    }
  });
  const k = (left, top, width, height = 80) => ({ left, top, width, height, l: left, r: left + width, el: { id: `${left},${top}` } });
  test("hives on every other card from the top, honey on the others; a wide hive card also takes honey", () => {
    const a = k(0, 120, 300), b = k(320, 120, 300), c = k(0, 220, 300), d = k(320, 220, 300);
    const p = I.pickCards([d, c, b, a], 2, 3);
    assert.deepEqual(p.apiary, [a, c]);
    assert.deepEqual(p.honey.slice(0, 2), [b, d]);
    assert.equal(p.honey[2], a, "a third jar goes on a wide hive card");
    const narrow = I.pickCards([k(0, 120, 100), k(120, 120, 100)], 2, 2);
    assert.deepEqual(narrow.apiary, [], "no hive on cards too narrow for it");
    assert.equal(narrow.honey.length, 2);
    const two = I.pickCards([k(0, 120, 300), k(0, 220, 300)], 2, 0);
    assert.equal(two.apiary.length, 2, "only two cards: both get a hive");
  });
  test("the church goes on a card with nothing on it, else in the middle of a wide one, else nowhere", () => {
    const a = k(0, 150, 300), b = k(320, 150, 300), c = k(0, 260, 300), spot = { w: 72, up: 66 };
    assert.equal(I.churchSpot([a, b, c], 800, [a.el, b.el], spot), c);
    assert.equal(I.churchSpot([a, b], 800, [a.el, b.el], spot), a);
    assert.equal(I.churchSpot([k(0, 150, 120)], 800, [], spot), null, "too narrow");
    assert.equal(I.churchSpot([{ ...a, room: 40 }], 800, [], spot), null, "too close under the strip");
  });
  test("the honey scene goes on a free card, else beside the honey, else nowhere", () => {
    const a = k(0, 150, 300), b = k(320, 150, 300), c = k(0, 260, 300);
    assert.equal(I.shareSpot([a, b, c], 800, [a.el], [b.el]).c, c);
    assert.deepEqual(I.shareSpot([a, b], 800, [a.el], [b.el]), { c: b, at: 0.3 });
    assert.equal(I.shareSpot([k(0, 150, 150), k(160, 150, 150)], 800, [], [k(0, 150, 150).el]).at, 0.5);
    assert.equal(I.shareSpot([k(0, 150, 120), k(130, 150, 120)], 800, [], []).c.left, 0);
    const n1 = k(0, 150, 150), n2 = k(160, 150, 150);
    assert.equal(I.shareSpot([n1, n2], 800, [n1.el], [n2.el]), null, "both cards taken and too narrow to share");
  });
});

describe("sprite data", () => {
  const size = (f) => [f[0].length, f.length];
  const ink = (f, re) => (f.join("").match(re) || []).length;
  test("the beekeeper: 6 walk frames of 16 × 22 (Santa's scale); the walk only moves the legs; holiday clothes, his face bare: no veil, no smoker in any frame or on the show", () => {
    assert.equal(I.KEEPER.length, 6);
    for (const f of [...I.KEEPER, ...I.KEEPER_POSE]) assert.deepEqual(size(f), [16, 22]);
    for (let i = 1; i < 4; i++) assert.deepEqual(I.KEEPER[i].slice(0, 16), I.KEEPER[0].slice(0, 16));
    assert.notDeepEqual(I.KEEPER[0].slice(16), I.KEEPER[1].slice(16));
    for (const f of [...I.KEEPER, ...I.KEEPER_POSE]) {
      assert.equal(ink(f, /N/g), 0, "no net");
      assert.match(f.slice(3, 6).join(""), /ks/, "an eye in a bare face");
      assert.ok(ink(f, /r/g) >= 12, "red band, embroidery and sash");
      assert.ok(ink(f.slice(8, 13), /k/g) >= 12, "the waistcoat");
    }
    assert.ok(!("smoker" in I.ART));
  });
  test("the beekeeper's poses: stand, cut (a honeycomb up)", () => {
    assert.equal(I.KEEPER_POSE.length, 2);
    assert.equal(ink(I.KEEPER_POSE[0], /C/g), 0);
    assert.ok(ink(I.KEEPER_POSE[1], /C/g) >= 6);
  });
  test("the child: 6 walk frames and 3 poses of 12 × 16", () => {
    assert.equal(I.CHILD.length, 6);
    for (const f of [...I.CHILD, ...I.CHILD_POSE]) assert.deepEqual(size(f), [12, 16]);
    assert.deepEqual(I.CHILD_POSE.map((f) => ink(f, /A/g) > 0), [false, true, true], "the jar empty, then full");
    assert.ok(ink(I.CHILD_POSE[0], /N/g) > 0, "holding it from the start");
  });
  test("the church: a door in its wall down to the ground, the plain cross on top, the same with snow on the roofs", () => {
    assert.equal(I.CHURCH.length, 2);
    for (const f of I.CHURCH) {
      assert.deepEqual(size(f), [34, 32]);
      assert.equal(ink(f, /C/g), 5, "the cross");
      assert.equal(f[31].slice(I.DOOR_X - 3, I.DOOR_X + 3), "KKKKKK");
    }
    assert.ok(ink(I.CHURCH[1], /n/g) > 20);
  });
  test("the chariot: 12 frames of 50 × 25 (driving, whip arm up, shading his eyes: four each), the wheel turns and the legs gallop", () => {
    assert.equal(I.CHARIOT.length, 12);
    assert.deepEqual(I.POSES, { drive: 0, whip: 4, look: 8 });
    for (const f of I.CHARIOT) assert.deepEqual(size(f), [50, 25]);
    const T = I.DRIVER_TOP;
    for (const k of [0, 4, 8]) {
      assert.notDeepEqual(I.CHARIOT[k], I.CHARIOT[k + 1]);
      assert.deepEqual(I.CHARIOT[k].slice(6 + T).map((r) => r.slice(3, 14)), I.CHARIOT[k + 2].slice(6 + T).map((r) => r.slice(3, 14)), `wheel A on frames ${k} and ${k + 2}`);
      // from the car's rim down the three poses are the same chariot
      for (let j = 0; j < 4; j++) assert.deepEqual(I.CHARIOT[k + j].slice(T + 3), I.CHARIOT[j].slice(T + 3), `frame ${k + j}`);
    }
  });
  test("the driver is a silhouette: dark, with firelight only on his back edge; no face, no skin, eyes or cloth colours", () => {
    const T = I.DRIVER_TOP;
    for (const f of I.CHARIOT) {
      assert.equal(ink(f, /[swnHN]/g), 0, "no figure colours anywhere");
      const above = f.slice(0, T + 2).map((r) => r.slice(0, 16));
      assert.match(above.join(""), /^[.SLG]*$/, "above the car's rim only his dark shape, its lit edge and the panel");
      assert.equal(ink(f.map((r) => r.slice(0, 18)), /k/g), 0, "no eyes in the car");
      assert.ok(ink(above, /S/g) >= 20, "he stands in the car");
      // the lit edge: each L has nothing (or the outline) to its left
      above.forEach((r, y) => [...r].forEach((c, x) => { if (c === "L") assert.equal(x === 0 ? "." : r[x - 1], ".", `L at (${x}, ${y}) is on the back edge`); }));
    }
    // his head (rows 2–4, columns 9–12) is all dark or lit edge: no face drawn
    for (const f of I.CHARIOT) for (let y = 2; y <= 4; y++) assert.match(f[y].slice(9, 13), /^[SL.]*$/, `head row ${y}`);
  });
  test("the whip: only in the whip frames, dark (it makes no light), raised up and back behind him, never forward over the horses", () => {
    const top = (f) => f.slice(0, 2).join("");
    I.CHARIOT.forEach((f, i) => {
      if (i >= 4 && i < 8) { assert.ok(ink(f.slice(0, 2), /S/g) >= 3, `frame ${i}: the whip up`); assert.match(top(f), /^[.S]*$/, `frame ${i}: dark`); assert.ok(f.slice(0, 2).every((r) => r.slice(9).match(/^\.*$/)), `frame ${i}: behind his head`); }
      else assert.match(top(f), /^\.*$/, `frame ${i}: no whip`);
    });
  });
  test("the driver's pose: in a storm the whip arm only just before the sky's flash (and for a moment after); otherwise driving; in fair weather and rain he shades his eyes mid-sky", () => {
    const storm = I.chariotPlan(ctx({ family: "storm", condition: "lightning-rainy" })), fair = I.chariotPlan(ctx()), rain = I.chariotPlan(ctx({ family: "rain", condition: "rainy" }));
    assert.deepEqual([storm.whip, storm.look, fair.whip, fair.look, rain.look], [true, false, false, true, true]);
    assert.equal(I.poseAt(storm, 0.5, 5000, 11000), "drive");
    assert.equal(I.poseAt(storm, 0.5, 650, 11000), "whip");
    assert.equal(I.poseAt(storm, 0.5, 10600, 11000), "whip", "the moment after it");
    assert.equal(I.poseAt(storm, 0.5, null, 0), "drive", "no flash in the sky: no whip");
    assert.deepEqual([0.1, 0.3, 0.5, 0.7, 0.9].map((t) => I.poseAt(fair, t, null, 0)), ["drive", "look", "look", "look", "drive"]);
  });
  test("in a storm the chariot sets off so that the sky's next flash comes mid-sky (it waits for the sky, never makes a flash)", () => {
    const ms = 4600, mid = ms * I.FLASH_MID;
    assert.equal(I.flashWait(null, ms), 0, "no flash in the sky: no wait");
    assert.equal(Math.round(I.flashWait({ in: mid + 1000, period: 11000 }, ms)), 1000);
    assert.equal(Math.round(I.flashWait({ in: 500, period: 11000 }, ms)), Math.round(11000 + 500 - mid), "too late for this flash: the next one");
    for (const fin of [0, 300, 2600, 7000, 10999]) {
      const w = I.flashWait({ in: fin, period: 11000 }, ms);
      assert.ok(w >= 0 && w < 11000);
      const r = (((fin - w - mid) % 11000) + 11000) % 11000;
      assert.ok(r < 1 || r > 10999, `flash at ${fin} ms: mid-sky`);
    }
  });
  test("hives: open, covered, wrapped, the entrance in the same place; flowers, bees, honey, the cloud", () => {
    assert.equal(I.HIVE.length, 3);
    for (const f of I.HIVE) { assert.deepEqual(size(f), [12, 13]); assert.equal(f[9].slice(4, 8), "kkkk"); }
    assert.ok(ink(I.HIVE[1], /T/g) > 20, "a tarp");
    assert.ok(ink(I.HIVE[2], /Z/g) > 20, "straw");
    assert.deepEqual(size(I.FLOWERS[0]), [14, 9]);
    for (const f of I.BEE) assert.deepEqual(size(f), [5, 3]);
    assert.equal(I.ART.bee.ring, false);
    assert.equal(I.HONEY.length, 3);
    for (const f of I.HONEY) { assert.deepEqual(size(f), [20, 10]); assert.ok(ink(f, /A/g) > 0); }
    assert.ok(ink(I.HONEY[1], /[PQ]/g) > 10, "the basket of apples");
    assert.deepEqual(size(I.CLOUD[0]), [26, 9]);
  });
  test("held things: the apple is eaten in three steps; the parasol's shaft in column 6", () => {
    const red = I.APPLE.map((f) => ink(f, /P/g));
    assert.ok(red[0] > red[1] && red[1] > red[2]);
    assert.ok(I.PARASOL[0].slice(4).every((r) => r[6] === "k"));
  });
  test("the big chariot for storms is the same art at scale 3", () => {
    assert.equal(I.ART.chariotBig.frames, I.ART.chariot.frames);
    assert.equal(I.ART.chariotBig.scale, 3);
  });
});
