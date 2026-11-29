// Sânziene: the window on the calendar (lead-up 22–23 Jun, the day 24 Jun,
// afterglow 25–26 Jun), the beat each part plays and how it follows the
// weather, the ring dance geometry and the sprite rules (an ia, fairies in
// white, wreaths that dry, no church figure).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("sanziene");
const {
  ART, GIRL_TOP, SITTING, FAIRIES, WREATHS, TUFTS, HERBS, girl, stander, plan, fireflies, tuftFrame, tuftsGlow, slideChance, girlLook, ringAt, upperCards, pickTarget,
  FRESH, DRYING, DRY, SPROUT, BLOOM, DROOP, STAND, UP, CLASP, FAN_A, FAN_B,
} = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, phase, o = {}) => ({ part, phase, family: "clear", condition: "sunny", band: "mild", dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });

describe("Sânziene on the calendar", () => {
  test("lead-up 22–23 Jun, the day 24 Jun, afterglow 25–26 Jun, every year", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 6, 21), null, `${y}-06-21`);
      assert.deepEqual(beat(y, 6, 22), ["sanziene", "lead", 0]);
      assert.deepEqual(beat(y, 6, 23), ["sanziene", "lead", 1]);
      assert.deepEqual(beat(y, 6, 24), ["sanziene", "day", 0]);
      assert.deepEqual(beat(y, 6, 25), ["sanziene", "after", 0]);
      assert.deepEqual(beat(y, 6, 26), ["sanziene", "after", 1]);
      assert.equal(beat(y, 6, 27), null, `${y}-06-27`);
    }
  });
  test("countdown and afterglow counters", () => {
    const b = T.resolveDate(T.DAY.num(2027, 6, 22), [S]);
    assert.deepEqual([b.partDays, b.daysToDay], [2, 2]);
    const a = T.resolveDate(T.DAY.num(2027, 6, 26), [S]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("through the card with the others switched off; seasons: { sanziene: false } turns it off", () => {
    const at = (date, cfg = only("sanziene")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-06-24"), ["sanziene", "day"]);
    assert.deepEqual(at("2027-06-23"), ["sanziene", "lead"]);
    assert.equal(at("2027-06-24", { seasons: { ...only("sanziene").seasons, sanziene: false } }), null);
  });
  test("a June season: no snow caps", () => {
    assert.equal(S.snowCaps, false);
    assert.equal(S.caps({ family: "snow" }), false);
  });
});

describe("Sânziene: the beat per part", () => {
  test("lead-up: on the 22nd the flowers sprout and she gathers them; on the 23rd more bloom and she weaves", () => {
    const a = plan(ctx("lead", "morning", { daysToDay: 2 })), b = plan(ctx("lead", "afternoon", { daysToDay: 1, dayIndex: 1 }));
    assert.equal(a.scene, "gather");
    assert.equal(a.flowers.young, true);
    assert.equal(b.scene, "weave");
    assert.ok(b.flowers.cards > a.flowers.cards && b.flowers.per > a.flowers.per, "more flowers on the second day");
  });
  test("the day: wreaths are tossed by daylight (some already on the roofs in the afternoon); fairies dance at dusk and night", () => {
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(plan(ctx("day", phase)).scene, "toss");
    assert.equal(plan(ctx("day", "morning")).wreaths, 0);
    assert.equal(plan(ctx("day", "afternoon")).wreaths, 2);
    for (const phase of ["dusk", "night"]) {
      const p = plan(ctx("day", phase));
      assert.equal(p.scene, "dance");
      assert.equal(p.fairies, 3);
      assert.ok(p.wreaths > 0, "the wreaths of the day stay on the roofs");
    }
  });
  test("the heavens open on a clear night: shooting stars (not at dusk, not under clouds)", () => {
    assert.equal(plan(ctx("day", "night", { family: "clear" })).stars, 2);
    assert.equal(plan(ctx("day", "dusk", { family: "clear" })).stars, 0);
    assert.equal(plan(ctx("day", "night", { family: "cloudy" })).stars, 0);
  });
  test("storm at night: no dance, lights peek; fog: halos; rain: two fairies, fireflies shelter under the cards", () => {
    assert.equal(plan(ctx("day", "night", { family: "storm" })).scene, "hide");
    assert.equal(plan(ctx("day", "night", { family: "fog" })).halo, true);
    assert.equal(plan(ctx("day", "night", { family: "clear" })).halo, false);
    const r = plan(ctx("day", "night", { family: "rain" }));
    assert.deepEqual([r.scene, r.fairies, r.shelter, r.ff], ["dance", 2, true, 0]);
  });
  test("afterglow: the wreaths that stayed dry (paler on the second day), then the herbs", () => {
    const a = plan(ctx("after", "afternoon", { daysFromDay: 1 })), b = plan(ctx("after", "afternoon", { daysFromDay: 2, dayIndex: 1 }));
    assert.deepEqual([a.scene, a.wreaths, a.wreathFrame, !!a.herbs], ["omen", 3, DRYING, false]);
    assert.deepEqual([b.scene, b.wreaths, b.wreathFrame, b.herbs], ["herbs", 2, DRY, true]);
  });
  test("by day the girl covers the wreath in the rain, fans herself in the heat, tosses harder in the wind", () => {
    const wet = plan(ctx("day", "morning", { family: "rain" })), hot = plan(ctx("day", "afternoon", { band: "hot" })), wind = plan(ctx("day", "morning", { family: "partly", condition: "windy" }));
    assert.deepEqual([wet.cover, wet.fan], [true, false]);
    assert.deepEqual([hot.cover, hot.fan], [false, true]);
    assert.equal(plan(ctx("day", "afternoon", { band: "hot", family: "rain" })).fan, false, "the umbrella wins over the fan");
    assert.ok(slideChance(wind) > slideChance(plan(ctx("day", "morning"))), "wreaths slide off more often in the wind");
  });
});

describe("Sânziene: fireflies, flowers, looks", () => {
  test("fireflies: only at dusk and night; most on the night of the day, more when it is clear; fewer each night after", () => {
    assert.equal(fireflies(ctx("day", "afternoon")), 0);
    const clear = fireflies(ctx("day", "night", { family: "clear" })), cloudy = fireflies(ctx("day", "night", { family: "cloudy" }));
    assert.ok(clear > cloudy && cloudy > 0);
    assert.ok(fireflies(ctx("day", "dusk", { family: "clear" })) < clear, "fewer at dusk");
    for (const family of ["rain", "storm"]) assert.equal(fireflies(ctx("day", "night", { family })), 0, `${family}: none over the screen`);
    const a1 = fireflies(ctx("after", "night", { daysFromDay: 1 })), a2 = fireflies(ctx("after", "night", { daysFromDay: 2 }));
    assert.ok(clear > a1 && a1 > a2 && a2 > 0);
    assert.equal(fireflies(ctx("lead", "night", { daysToDay: 2 })), 0);
    assert.ok(fireflies(ctx("lead", "night", { daysToDay: 1 })) > 0, "the first few on the eve");
  });
  test("flowers: droop on a hot afternoon, revive at dusk; glow on the night of the day only", () => {
    assert.equal(tuftFrame(ctx("day", "afternoon", { band: "hot" }), false), DROOP);
    assert.equal(tuftFrame(ctx("day", "dusk", { band: "hot" }), false), BLOOM);
    assert.equal(tuftFrame(ctx("day", "afternoon", { band: "warm" }), false), BLOOM);
    assert.equal(tuftFrame(ctx("lead", "morning"), true), SPROUT);
    assert.equal(tuftsGlow(ctx("day", "night")), true);
    assert.equal(tuftsGlow(ctx("day", "afternoon")), false);
    assert.equal(tuftsGlow(ctx("after", "night")), false);
  });
  test("the walking girl: the crown from the day on, umbrella in rain, a fan in the heat, a glow at night", () => {
    const L = (c) => girlLook(T.looks(c), c);
    assert.equal(L(ctx("lead", "morning")).key, "girl");
    assert.equal(L(ctx("after", "morning")).key, "girlCrown");
    assert.equal(L(ctx("lead", "morning", { family: "rain" })).umbrella, true);
    assert.deepEqual([L(ctx("after", "afternoon", { band: "hot" })).fan, L(ctx("after", "afternoon", { band: "hot", family: "rain" })).fan], [true, false]);
    assert.equal(L(ctx("after", "night")).glow, true);
  });
});

describe("Sânziene: the ring dance and the toss", () => {
  test("the ring: dancers spread evenly round the centre, the ones behind higher, smaller and dimmer", () => {
    const n = 3, pts = [0, 1, 2].map((i) => ringAt(i, n, 200, 300, 30, 0.4));
    for (const q of pts) assert.ok(Math.abs(q.x - 200) <= 30.001 && q.y <= 300 - 3);
    const front = ringAt(0, 1, 0, 300, 30, Math.PI / 2), back = ringAt(0, 1, 0, 300, 30, -Math.PI / 2);
    assert.ok(front.scale > back.scale && front.opacity > back.opacity && front.y > back.y);
    assert.equal(ringAt(0, 1, 0, 0, 30, -Math.PI / 2).d, 1, "on the back half moving right");
    assert.equal(ringAt(0, 1, 0, 0, 30, Math.PI / 2).d, -1, "on the front half moving left");
  });
  test("a toss aims at another roof within reach, away from wreaths already there", () => {
    const k = (el, l, top, w = 150) => ({ el, l, r: l + w, left: l, top, width: w });
    const own = {}, a = {}, b = {}, far = {};
    const cards = [k(own, 0, 300), k(a, 170, 250), k(b, 340, 300), k(far, 2400, 300)];
    for (let i = 0; i < 20; i++) {
      const t = pickTarget(cards, { x: 75, y: 290 }, own, { data: { spots: [] } });
      assert.ok(t && (t.c.el === a || t.c.el === b), "not her own roof, not one out of reach");
      assert.ok(t.X >= t.c.l + 16 && t.X <= t.c.r - 16);
    }
    const full = { data: { spots: [{ el: a, cx: 200 }, { el: a, cx: 280 }, { el: b, cx: 360 }, { el: b, cx: 440 }] } };
    assert.equal(pickTarget(cards, { x: 75, y: 290 }, own, full), null, "two wreaths per roof at most");
  });
  test("cards for scenes: the upper ones, top to bottom", () => {
    const k = (left, top, width) => ({ left, top, width });
    const a = k(0, 300, 200), b = k(220, 120, 200), n = k(0, 120, 60), low = k(0, 790, 200);
    assert.deepEqual(upperCards([a, b, n, low]), [b, a]);
  });
});

describe("Sânziene: sprites", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("the girl: 6 frames (walk, jump, slip) of 14 × 22, with and without the flower crown; standing: 5 frames", () => {
    for (const crown of [false, true]) { const fs = girl(crown); assert.equal(fs.length, 6); assert.deepEqual(size(fs), [14, 22]); }
    assert.ok(girl(true)[0][0].includes("y") && !girl(false)[0][0].includes("y"), "the crown only from the day on");
    const st = stander();
    assert.equal(st.length, 5);
    assert.deepEqual(size(st), [14, 22]);
    assert.ok([STAND, UP, CLASP, FAN_A, FAN_B].every((f) => f >= 0 && f < st.length));
    assert.ok(st[FAN_A].join("").includes("l") && st[FAN_B].join("").includes("l"), "a fan in the fanning frames");
  });
  test("an ia: a white blouse with red and black embroidery, a dark red fota", () => {
    const blouse = GIRL_TOP.slice(7, 12).join("");
    const count = (ch) => blouse.split(ch).length - 1;
    assert.ok(count("n") > count("r") + count("k"), "mostly white");
    assert.ok(count("r") > 0 && count("k") > 0, "red and black embroidery");
    assert.ok(GIRL_TOP.slice(13, 17).join("").includes("d"), "the fota");
  });
  test("sitting: 6 frames of 16 × 16 (weaving, the wreath held up, under the shawl, fanning)", () => {
    assert.equal(SITTING.length, 6);
    assert.deepEqual(size(SITTING), [16, 16]);
    assert.ok(SITTING[2].slice(0, 3).join("").includes("y"), "the finished wreath held high");
  });
  test("the fairies: 4 dance frames of 12 × 17, white and gold, a soft outline; nothing of a church figure", () => {
    assert.equal(FAIRIES.length, 4);
    assert.deepEqual(size(FAIRIES), [12, 17]);
    const all = FAIRIES.join("");
    assert.ok(all.includes("p") && all.includes("c"), "white dress, golden hair");
    assert.ok(!/[rdab]/.test(all), "no red or dark robes");
    assert.notEqual(ART.fairy.pal.o, T.PAL.o, "a soft outline, not the dark one");
  });
  test("wreaths dry: fresh → drying → dry (no bright yellow left)", () => {
    assert.equal(WREATHS.length, 3);
    assert.ok(WREATHS[FRESH].join("").includes("y"));
    assert.ok(!WREATHS[DRY].join("").includes("y") && !WREATHS[DRY].join("").includes("e"));
    assert.ok(WREATHS.every((f) => f.join("").replace(/\./g, "").length === WREATHS[0].join("").replace(/\./g, "").length), "same shape");
  });
  test("tufts: sprouting, in bloom, drooping; the herbs hang from a peg", () => {
    assert.equal(TUFTS.length, 3);
    const ink = (f) => f.join("").replace(/\./g, "").length;
    assert.ok(ink(TUFTS[SPROUT]) < ink(TUFTS[BLOOM]));
    assert.ok(TUFTS[DROOP].slice(0, 2).join("").replace(/\./g, "") === "", "drooping: the top bent down");
    assert.deepEqual(size([HERBS]), [9, 16]);
    assert.ok(HERBS.every((r) => /b/.test(r)), "the peg runs the whole height");
  });
});
