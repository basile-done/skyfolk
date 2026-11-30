// Cucii (the bell-runners of the Monday that opens Lent): the window on the
// calendar (Orthodox Easter − 48, a two-day lead-up, no afterglow), the
// story's choices per part, phase and weather, where the troupe stands at a
// stop, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("cucii");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Cucii on the calendar: lead-up Sat–Sun, the Monday, no afterglow", () => {
  test("the day: 15 Mar 2027, 28 Feb 2028, 19 Feb 2029, 11 Mar 2030, 24 Feb 2031", () => {
    for (const [y, m, d] of [[2027, 3, 15], [2028, 2, 28], [2029, 2, 19], [2030, 3, 11], [2031, 2, 24]]) assert.deepEqual(beat(y, m, d), ["cucii", "day", 0], `${y}-${m}-${d}`);
  });
  test("2027: the lead-up on the two days before, nothing the day after or three days before", () => {
    assert.equal(beat(2027, 3, 12), null);
    assert.deepEqual(beat(2027, 3, 13), ["cucii", "lead", 0]);
    assert.deepEqual(beat(2027, 3, 14), ["cucii", "lead", 1]);
    assert.deepEqual(beat(2027, 3, 15), ["cucii", "day", 0]);
    assert.equal(beat(2027, 3, 16), null, "no afterglow");
  });
  test("every year 1950–2100: one day, a Monday, Orthodox Easter − 48, between 15 Feb and 21 Mar", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end, o.start, `${y}: one day`);
      assert.equal(T.DAY.weekday(o.start), 1, `${y}: ${T.DAY.iso(o.start)} is a Monday`);
      const [, m, d] = T.DAY.ymd(o.start), md = m * 100 + d;
      assert.ok(md >= 215 && md <= 321, `${y}: ${T.DAY.iso(o.start)}`);
      assert.deepEqual(T.resolveDate(o.start - 2, [S]).part, "lead");
      assert.equal(T.resolveDate(o.start + 1, [S]), null);
    }
  });
  test("the countdown; seasonal_preview picks each beat; snow caps on; the region", () => {
    const l = T.resolveDate(T.DAY.num(2027, 3, 13), [S]);
    assert.deepEqual([l.partDays, l.daysToDay], [2, 2]);
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("cucii:lead"), ["lead", 0]);
    assert.deepEqual(pick("cucii:lead:1"), ["lead", 1]);
    assert.deepEqual(pick("cucii:day"), ["day", 0]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Cucii");
    assert.deepEqual(S.region, ["Muntenia"]);
    assert.equal(S.parts.after.days, 0);
  });
  test("a main day on the same date takes turns with it (Dragobete, 24 Feb 2031)", () => {
    const dragobete = T.makeSeason({ id: "stand-in-24-feb", date: T.DATE.fixed(2, 24), play: async () => {} });
    const on = T.resolveAll(T.DAY.num(2031, 2, 24), [dragobete, S]).map((b) => [b.id, b.part]);
    assert.deepEqual(on, [["cucii", "day"], ["stand-in-24-feb", "day"]]);
  });
});

describe("the story", () => {
  const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
  const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", ...extra });
  test("the scene: the mask made on lead 0, the rehearsal on lead 1, the run on the day", () => {
    for (const phase of PHASES) {
      assert.equal(I.plan(ctx("lead", 0, { phase })).scene, "making");
      assert.equal(I.plan(ctx("lead", 1, { phase })).scene, "rehearsal");
      assert.equal(I.plan(ctx("day", 0, { phase })).scene, "run");
    }
  });
  test("the fire only on the eve at dusk and night", () => {
    for (const phase of PHASES) {
      assert.equal(I.plan(ctx("lead", 1, { phase })).extra, phase === "dusk" || phase === "night" ? "fire" : null, phase);
      assert.equal(I.plan(ctx("lead", 0, { phase })).extra, null, phase);
    }
  });
  test("the day's beat per phase: gather at dawn, none in the morning, dance, visit, rest; the wish (tap or handshake) in every phase", () => {
    const want = { dawn: "gather", morning: null, afternoon: "dance", dusk: "visit", night: "rest" };
    for (const phase of PHASES) {
      const p = I.plan(ctx("day", 0, { phase }));
      assert.equal(p.extra, want[phase], phase);
      assert.ok(["tap", "handshake"].includes(p.greet), phase);
      assert.ok(p.neighbours >= 1, phase);
    }
    assert.equal(I.plan(ctx("day", 0), () => 0.1).greet, "tap");
    assert.equal(I.plan(ctx("day", 0), () => 0.9).greet, "handshake");
    assert.equal(I.plan(ctx("day", 0, { phase: "morning" })).neighbours, 2, "the long morning run meets two neighbours");
    assert.equal(I.plan(ctx("day", 0, { phase: "night" })).legs, 3, "a short night run");
  });
  test("the troupe: the cuc leads, cucoaice follow, the baba sweeps last; a third cucoaică on a wide screen", () => {
    assert.deepEqual(I.plan(ctx("day", 0)).members, ["cuc", "cucoaica", "cucoaica", "baba"]);
    assert.deepEqual(I.plan(ctx("day", 0), Math.random, true).members, ["cuc", "cucoaica", "cucoaica", "cucoaica", "baba"]);
  });
  test("the mask's stage at the start of the making: 0 at dawn, 1 in the afternoon, either otherwise", () => {
    assert.equal(I.plan(ctx("lead", 0, { phase: "dawn" })).chipStart, 0);
    assert.equal(I.plan(ctx("lead", 0, { phase: "afternoon" })).chipStart, 1);
    assert.equal(I.plan(ctx("lead", 0, { phase: "night" }), () => 0.2).chipStart, 0);
    assert.equal(I.plan(ctx("lead", 0, { phase: "night" }), () => 0.8).chipStart, 1);
  });
  test("weather: streamers wet in rain and storm, streaming in the wind, else hanging", () => {
    assert.equal(I.plan(ctx("day", 0, { family: "rain", condition: "rainy" })).streamers, "wet");
    assert.equal(I.plan(ctx("day", 0, { family: "storm", condition: "lightning-rainy" })).streamers, "wet");
    assert.equal(I.plan(ctx("day", 0, { family: "partly", condition: "windy" })).streamers, "stream");
    assert.equal(I.plan(ctx("day", 0, { family: "cloudy", condition: "windy-variant" })).streamers, "stream");
    assert.equal(I.plan(ctx("day", 0)).streamers, "hang");
  });
  test("weather: a smaller troupe and no dance in a storm, the fire unlit; wisps are drifts in snow, five in fog, three under clouds, none when exceptional", () => {
    const storm = I.plan(ctx("day", 0, { family: "storm", condition: "lightning-rainy" }));
    assert.equal(storm.troupe, 2);
    assert.deepEqual(storm.members, ["cuc", "cucoaica"]);
    assert.equal(storm.extra, null, "no dance");
    assert.equal(I.plan(ctx("lead", 1, { family: "storm", condition: "lightning-rainy", phase: "dusk" })).fire.lit, false);
    assert.equal(I.plan(ctx("lead", 1, { phase: "dusk" })).fire.lit, true);
    for (const f of ["clear", "partly", "cloudy", "rain", "snow", "fog"]) assert.ok([4, 5].includes(I.plan(ctx("day", 0, { family: f })).troupe), f);
    assert.equal(I.plan(ctx("day", 0, { family: "snow", condition: "snowy" })).wisps.kind, "drift");
    assert.equal(I.plan(ctx("day", 0)).wisps.kind, "wisp");
    assert.equal(I.plan(ctx("day", 0, { family: "fog", condition: "fog" })).wisps.n, 5);
    assert.equal(I.plan(ctx("day", 0, { family: "fog", condition: "fog" })).wisps.big, true);
    assert.equal(I.plan(ctx("day", 0, { family: "cloudy", condition: "cloudy" })).wisps.n, 3);
    assert.equal(I.plan(ctx("day", 0)).wisps.n, 2);
    const exc = I.plan(ctx("day", 0, { family: "exceptional", condition: "exceptional" }));
    assert.equal(exc.wisps.n, 0);
    assert.equal(exc.extra, null, "no dance, no beat: one pass with the wish");
    assert.equal(I.plan(ctx("lead", 1, { family: "exceptional", condition: "exceptional", phase: "night" })).extra, null, "no fire");
  });
  test("temperature: a walk in the heat (embers, no warming hands, fewer leaps); breath in the cold; two buds when mild; a fan when warm", () => {
    const hot = I.plan(ctx("day", 0, { band: "hot" })), cool = I.plan(ctx("day", 0, { band: "cool" }));
    assert.ok(hot.pace < cool.pace);
    assert.equal(hot.pace, 1);
    assert.ok(hot.leaps < cool.leaps && hot.shake);
    const fire = I.plan(ctx("lead", 1, { band: "hot", phase: "dusk" })).fire;
    assert.ok(fire.scale < 1 && fire.glow < 90 && !fire.warm);
    assert.equal(I.plan(ctx("day", 0, { band: "freezing" })).breath, "all");
    assert.equal(I.plan(ctx("day", 0, { band: "freezing" })).stamp, true);
    assert.equal(I.plan(ctx("day", 0, { band: "cold" })).breath, "stops");
    assert.equal(cool.breath, null);
    assert.equal(I.plan(ctx("day", 0, { band: "mild" })).buds, 2);
    assert.equal(cool.buds, 1);
    assert.equal(I.plan(ctx("day", 0, { band: "warm" })).fan, true);
  });
  test("the four special days: every part has a scene in each phase the day brings, and the day is the run with the wish", () => {
    const days = { "all night": ["night"], "morning and afternoon": ["morning", "afternoon"], "night, dawn, dusk, night": ["night", "dawn", "dusk", "night"], "dawn to dusk": ["dawn", "morning", "afternoon", "dusk"] };
    for (const [name, phases] of Object.entries(days)) {
      for (const phase of phases) {
        assert.equal(I.beatOf(ctx("lead", 0, { phase })).scene, "making", name);
        assert.equal(I.beatOf(ctx("lead", 1, { phase })).scene, "rehearsal", name);
        const d = I.beatOf(ctx("day", 0, { phase }));
        assert.equal(d.scene, "run", name);
        assert.ok(d.greet, name);
      }
    }
  });
});

describe("where the troupe stands at a stop", () => {
  const legs = [{ x0: 100, x1: 240, y: 300, c: { l: 74, r: 400 } }, { x0: 300, x1: 420, y: 260, c: { l: 274, r: 500 } }, { x0: 600, x1: 480, y: 320, c: { l: 454, r: 700 } }];
  test("trailSpot: behind a point on the same leg, else on the legs before, never before the start", () => {
    assert.deepEqual(I.trailSpot(legs, 1, 400, 26), { leg: 1, x: 374 });
    assert.deepEqual(I.trailSpot(legs, 1, 340, 60), { leg: 0, x: 220 });
    assert.deepEqual(I.trailSpot(legs, 1, 340, 1000), { leg: 0, x: 100 });
    assert.deepEqual(I.trailSpot(legs, 2, 520, 26), { leg: 2, x: 546 }, "walking left: behind is to the right");
  });
  test("stopSpots: a tap puts the cuc past the neighbour, the first cucoaică just before him; a handshake puts the cuc before him", () => {
    const tap = I.stopSpots(legs, 1, 380, 4, 26, "tap"), hand = I.stopSpots(legs, 1, 380, 4, 26, "handshake");
    assert.ok(tap[0].x > 380 && tap[1].x < 380, JSON.stringify(tap));
    assert.ok(hand[0].x < 380, JSON.stringify(hand));
    for (const sp of [tap, hand]) for (let i = 2; i < 4; i++) assert.ok(sp[i].leg < sp[i - 1].leg || sp[i].x < sp[i - 1].x, `${i} behind ${i - 1}`);
  });
  test("spanLeg: a leg on a figure's card reaches it and goes past it, inside the card", () => {
    const L = I.spanLeg({ x0: 300, x1: 330, y: 0, c: { l: 274, r: 600 } }, 450);
    assert.ok(L.x0 <= 410 && L.x1 >= 480 && L.x1 <= 574, JSON.stringify(L));
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const lit = (f) => f.join("").replace(/\./g, "").length;
  test("sizes and frame counts", () => {
    for (const k of ["hang", "stream", "wet"]) { assert.deepEqual(size(I.CUC[k]), [16, 24]); assert.equal(I.CUC[k].length, 8); }
    assert.deepEqual(size(I.COA), [14, 20]); assert.equal(I.COA.length, 8);
    assert.deepEqual(size(I.BABA), [14, 18]); assert.equal(I.BABA.length, 8);
    assert.deepEqual(size(I.MAKER), [12, 18]); assert.equal(I.MAKER.length, 9);
    for (const k of ["A", "B", "Ashades", "Bshades"]) { assert.deepEqual(size(I.NEIGH[k]), [12, 18]); assert.equal(I.NEIGH[k].length, 4); }
    assert.deepEqual(size(I.DRUMMER), [14, 16]);
    assert.deepEqual(size(I.CHIP), [12, 16]); assert.equal(I.CHIP.length, 4);
    assert.deepEqual(size(I.BELT), [12, 8]);
    assert.deepEqual(size(I.FIRE), [12, 12]); assert.equal(I.FIRE.length, 3);
  });
  test("the cuc: the bells swing between frames 0 and 1; a tall dome of flowers over a cream face with an orange nose and a white beard", () => {
    const f0 = I.CUC.hang[0], f1 = I.CUC.hang[1];
    assert.notDeepEqual(f0.slice(19, 22), f1.slice(19, 22));
    for (const f of I.CUC.hang) assert.deepEqual(f.slice(0, 15).map((r) => r.slice(3, 13)), f0.slice(0, 15).map((r) => r.slice(3, 13)), "the mask stays put");
    const dome = f0.slice(2, 11).join("");
    for (const c of ["r", "p", "y", "t", "O"]) assert.ok(dome.includes(c), `flower colour ${c}`);
    assert.ok(f0[13].includes("O") && f0[14].includes("nnnnnn"));
    assert.ok(!I.CUC.wet[0].slice(2, 11).map((r) => r.slice(3, 13)).join("").match(/[rptO]/), "wet paper is dulled (the streamers keep their colour, hanging straight)");
    assert.ok(I.CUC.wet[0].slice(2, 11).join("").includes("W"));
  });
  test("every body strip has as many frames as its body, on the outlined grid", () => {
    for (const [body, strips] of [["cuc", ["cucSnow", "cucShades"]], ["cucoaicaU", ["cucoaicaSnow", "cucoaicaShades"]], ["baba", ["babaSnow"]], ["maker", ["makerSnow", "makerShades"]]]) {
      const b = I.ART[body].frames;
      for (const s of strips) {
        const f = I.ART[s].frames;
        assert.equal(f.length, b.length, s);
        assert.deepEqual(size(f), [b[0][0].length + 2, b[0].length + 2], s);
        assert.equal(I.ART[s].ring, false, s);
      }
    }
  });
  test("the tap stays low: the cucoaică's tuft goes forward within the shoulder rows, and the neighbour's hand held out stays below his head", () => {
    const tap = I.COA[6], [a, b] = I.TAP_ROWS;
    for (let y = 0; y < 10; y++) for (let x = 10; x < 14; x++) if (tap[y][x] !== ".") assert.ok(y >= a && y <= b, `tap pixel ${x},${y}`); // above the belt: the arm and the tuft
    for (let y = 0; y < a; y++) assert.ok(!/[fb]/.test(tap[y].slice(0, 4)), "the stick is not raised");
    for (const k of ["A", "B"]) {
      const hand = I.NEIGH[k][2], head = I.EYE_ROW[k] + 2;
      for (let y = 0; y <= head; y++) assert.ok(!/s/.test(hand[y].slice(0, 3) + hand[y].slice(10)), `${k}: no hand at row ${y}`); // the arms' columns (not the nose)
    }
  });
  test("the fire's three flame frames have the same lit area (nothing brightens); the chip gains flowers stage by stage", () => {
    const n = I.FIRE.map(lit);
    assert.ok(Math.max(...n) - Math.min(...n) <= 1, n.join());
    const flowers = I.CHIP.map((f) => f.slice(2, 11).join("").replace(/[^rptOy]/g, "").length);
    assert.equal(flowers[0], 0);
    for (let i = 1; i < 4; i++) assert.ok(flowers[i] > flowers[i - 1], flowers.join());
  });
  test("the marks: no outline, small", () => {
    for (const k of ["ring", "rings", "note", "sprig", "sprig2", "wisp", "drift", "flower"]) {
      assert.equal(I.ART[k].ring, false, k);
      const [w, h] = size(I.ART[k].frames);
      assert.ok(w <= 7 && h <= 7, k);
    }
    assert.notDeepEqual(I.ART.sprig.frames[0], I.ART.sprig2.frames[0]);
    assert.ok(!I.WISP.flat().join("").match(/[kgo]/), "a wisp has no face");
  });
});
