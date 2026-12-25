// Straô (Netherlands, Zeeland): the second Saturday of February, morning and
// afternoon; the scene per time of day and what the date has seen; the
// layouts keep figures apart; the walkers' starts; every posed frame exists.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "strao-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", phase: "morning", rising: true, noon: false, ...extra });
const AFTER = { phase: "afternoon", rising: false };

describe("Straô on the calendar", () => {
  test("2027 to 2031: the second Saturday of February, nothing the day before or after", () => {
    for (const [y, d] of [[2027, 13], [2028, 12], [2029, 10], [2030, 9], [2031, 8]]) {
      assert.deepEqual(beat(y, 2, d), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 2, d - 1), null, `${y}: the day before`);
      assert.equal(beat(y, 2, d + 1), null, `${y}: the day after`);
      assert.equal(beat(y, 2, d + 7), null, `${y}: the Saturday after`);
    }
  });
  test("the facts: Netherlands, Zeeland, 0.3.4, morning and afternoon only, its other spellings", () => {
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Zeeland"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["strao rijden", "straô-rieën", "strarijden"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.parts.day.phases, ["morning", "afternoon"]);
    const b = T.seasonFor(card({ shows: { cultures: ["netherlands"] }, seasonal_preview: `${ID}:day`, preview: { date: "2027-01-05" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("the scenes of each hour", () => {
    assert.deepEqual(I.sceneOf(ctx()), ["keuring", "zee"]);
    assert.deepEqual(I.sceneOf(ctx({ ...AFTER, noon: true })), ["zee"]);
    assert.deepEqual(I.sceneOf(ctx(AFTER)), ["zee", "thuis", "koek"]);
  });
  test("the judging once, then the surf", () => {
    assert.equal(I.nextScene(ctx(), {}), "keuring");
    assert.equal(I.nextScene(ctx(), { keuring: true }), "zee");
    assert.equal(I.nextScene(ctx(), { zee: true }), "zee");
  });
  test("the afternoon: the surf first, then the ride home and the cakes in turn, never back", () => {
    assert.equal(I.nextScene(ctx(AFTER), {}), "zee");
    assert.equal(I.nextScene(ctx(AFTER), { keuring: true }), "zee");
    assert.equal(I.nextScene(ctx(AFTER), { zee: true }), "thuis");
    assert.equal(I.nextScene(ctx(AFTER), { zee: true, thuis: true, last: "thuis" }), "koek");
    assert.equal(I.nextScene(ctx(AFTER), { zee: true, thuis: true, last: "koek" }), "thuis");
    assert.equal(I.nextScene(ctx({ ...AFTER, noon: true }), { keuring: true, zee: true }), "zee");
  });
  test("weather: ribbons hang or stream, rougher water, umbrellas, snow, breath, shades", () => {
    const w = (o) => I.weatherOf(ctx(o));
    assert.equal(w({}).ribbons, 1);
    assert.equal(w({ family: "rain" }).ribbons, 0);
    assert.equal(w({ condition: "windy" }).ribbons, 2);
    assert.equal(w({ family: "storm" }).water, "rough");
    assert.equal(w({}).water, "water");
    assert.equal(w({ family: "rain" }).umbrella, true);
    assert.equal(w({ family: "snow" }).snow, true);
    assert.equal(w({ band: "freezing" }).breath, true);
    assert.equal(w({ band: "hot" }).shades, true);
    assert.equal(w({ family: "fog" }).fog, true);
    assert.ok(w({ family: "storm" }).walk > 1);
  });
  test("the cakes go round indoors: nothing for the weather outside there, only sweat in the heat; the judging is out of doors", () => {
    for (const o of [{ family: "rain", condition: "rainy" }, { family: "snow", condition: "snowy", band: "freezing" }, { band: "hot" }, { family: "storm", condition: "lightning-rainy" }]) {
      const c = ctx(o), P = I.dressOf(c, "koek", I.weatherOf(c));
      assert.deepEqual([P.umbrella, P.snow, P.shades, P.breath, P.walk], [false, false, false, false, 1], JSON.stringify(o));
      assert.equal(P.sweat, o.band === "hot");
    }
    const rain = ctx({ family: "rain" });
    assert.equal(I.dressOf(rain, "keuring", I.weatherOf(rain)).umbrella, true);
  });
  test("one speed for every member of a group, the horses at a walk of 40 px/s, in every weather", () => {
    for (const family of ["clear", "storm", "exceptional", "rain"]) {
      const P = I.weatherOf(ctx({ family }));
      for (const kind of ["keuring", "zee", "thuis"]) assert.equal(I.paceOf(kind, P), 40, `${kind} ${family}`);
    }
    assert.ok(I.paceOf("koek", I.weatherOf(ctx({ family: "storm" }))) > 40, "only people on their own hurry");
  });
  test("along the bottom edge the walk keeps its speed at 1280 and 390 px, and starts and ends wholly off the screen", () => {
    assert.ok(I.EDGE >= (I.ART.horse_c0.frames[0][0].length + 2), "half the widest figure");
    // groupPass walks an edge leg at max(speed, leg length / maxMs)
    for (const w of [1280, 390, 2560]) for (const speed of [40, 48]) {
      const len = w + 2 * I.EDGE, ms = I.edgeMs(w, speed);
      assert.ok(Math.max(speed, (len * 1000) / ms) <= speed + 1e-9, `${w} px at ${speed}`);
    }
  });
});

describe("the pictures", () => {
  // the width of a sprite on screen: 2 px an art pixel, one ringed pixel each side
  const wide = (k) => (I.ART[k].frames[0][0].length + 2) * 2;
  test("nobody in a standing scene touches another: horses and people side by side inside the box", () => {
    for (const [kind, n] of [["zee", 1], ["zee", 2], ["zee", 3], ["keuring", 1], ["keuring", 2], ["keuring", 3], ["koek", 1]]) {
      const L = I.layout(kind, n);
      const people = kind === "koek" ? ["guest", "bearer", "guest2"] : ["juror", "juror2"];
      const spans = [...L.horses.map((x) => [x, x + wide("horse_c0")]), ...L.people.map((x, i) => [x, x + wide(people[i])])].sort((a, b) => a[0] - b[0]);
      spans.forEach(([a, b], i) => {
        assert.ok(a >= 0 && b <= L.w, `${kind} ${n}: inside`);
        if (i) assert.ok(a >= spans[i - 1][1], `${kind} ${n}: ${a} over ${spans[i - 1][1]}`);
      });
    }
  });
  test("a card too narrow holds fewer horses, a very narrow one none", () => {
    assert.deepEqual([400, 180, 100, 60].map((w) => I.fits("zee", w)), [3, 2, 1, 0]);
    assert.deepEqual([400, 180].map((w) => I.fits("keuring", w)), [3, 2]);
  });
  test("walkers start apart by half their widths and 10 px", () => {
    assert.deepEqual(I.lags([36, 36, 52], 40), [0, 1150, 2500]);
  });
  test("every posed frame is there: eight for each horse, eight for each villager, seven for the bearer", () => {
    const top = Math.max(...Object.values(I.H_FR));
    for (const [k, a] of Object.entries(I.ART)) if (/^(horse|rider|lead)/.test(k)) assert.equal(a.frames.length, top + 1, k);
    for (const k of ["juror", "juror2", "guest", "guest2"]) assert.equal(I.ART[k].frames.length, I.P_FR.cake + 1, k);
    assert.equal(I.ART.bearer.frames.length, I.P_FR.nod + 1);
    for (const kind of ["thuis", "zee", "keuring", "koek"]) for (const m of I.walkers(kind, { ribbons: 1 })) assert.ok(I.ART[m.key], `${kind}: ${m.key}`);
  });
  test("the people on foot walk: their legs part and close in frames 0 to 3, and stand together after", () => {
    for (const k of ["juror", "juror2", "guest", "guest2", "bearer"]) {
      const f = I.ART[k].frames, legs = (i) => f[i].slice(-6).join("|");
      assert.notEqual(legs(0), legs(1), `${k}: the walk`);
      assert.equal(legs(1), legs(I.P_FR.stand), `${k}: the stand`);
      assert.notEqual(legs(0), legs(I.P_FR.stand), k);
    }
  });
  test("the shades lie on the face, on the eye row, nod or not", () => {
    for (const k of ["juror", "juror2", "guest", "guest2", "bearer", "drum", "horn", "tuba"]) {
      const body = I.ART[k].frames, shades = I.ART[`${k}Shades`].frames;
      shades.forEach((f, i) => f.forEach((r, y) => [...r].forEach((c, x) => {
        if (c === "k") assert.ok("sk".includes((body[i][y - 1] || [])[x - 1]), `${k} frame ${i} at ${x},${y}`);
      })));
    }
  });
  test("the ride home: three in the band ahead of two horses", () => {
    assert.deepEqual(I.walkers("thuis", { ribbons: 1 }).map((m) => m.name), ["band", "band", "band", "horse", "horse"]);
  });
  test("the lead's horn is at the mouth only in its frame; snow never lies on it", () => {
    const copper = (f, rows) => f.slice(0, rows).some((r) => /[CQ]/.test(r));
    const lead = I.ART.lead1.frames;
    assert.ok(copper(lead[I.H_FR.horn], 5));
    assert.ok(!copper(lead[I.H_FR.stand], 5));
    I.ART.leadSnow.frames.forEach((f, i) => f.forEach((r, y) => [...r].forEach((c, x) => {
      if (c === "n") assert.ok(!"CQ".includes((lead[i][y - 1] || [])[x - 1]), `frame ${i} at ${x},${y}`);
    })));
  });
});
