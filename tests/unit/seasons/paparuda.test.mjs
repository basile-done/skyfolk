// Paparuda (the rain-calling dance): the three days on the calendar (the
// third Thursday after Orthodox Easter, Easter + 18, with one day each side),
// the story's choices per part, phase and weather, the group's steps and
// stops, and the sprite rules (a plain village child, no markers).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card } from "../env.mjs";

const S = T.season("paparuda");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const ctx = (part, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", ...extra });

describe("Paparuda on the calendar: Wednesday lead-up, the third Thursday after Orthodox Easter, Friday afterglow", () => {
  test("2027 (Easter 2 May): 19, 20 and 21 May; nothing on 18 and 22 May", () => {
    assert.equal(beat(2027, 5, 18), null);
    assert.deepEqual(beat(2027, 5, 19), ["paparuda", "lead", 0]);
    assert.deepEqual(beat(2027, 5, 20), ["paparuda", "day", 0]);
    assert.deepEqual(beat(2027, 5, 21), ["paparuda", "after", 0]);
    assert.equal(beat(2027, 5, 22), null);
  });
  test("2028 to 2031 from the design's table", () => {
    for (const [y, m, d] of [[2028, 5, 4], [2029, 4, 26], [2030, 5, 16], [2031, 5, 1]]) {
      const n = T.DAY.num(y, m, d);
      assert.deepEqual([n - 1, n, n + 1].map((k) => { const b = T.resolveDate(k, [S]); return b && b.part; }), ["lead", "day", "after"], `${y}`);
      assert.equal(T.resolveDate(n - 2, [S]), null);
      assert.equal(T.resolveDate(n + 2, [S]), null);
    }
  });
  test("the day is a Thursday, Orthodox Easter + 18, every year 1950–2100", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end, o.start, `${y}: one day`);
      assert.equal(T.DAY.weekday(o.start), 4, `${y}: ${T.DAY.iso(o.start)} is a Thursday`);
    }
  });
  test("parts: one lead-up day, one main day, one afterglow day; snow caps on; the rule is Orthodox Easter + 18", () => {
    const l = T.resolveDate(T.DAY.num(2027, 5, 19), [S]), a = T.resolveDate(T.DAY.num(2027, 5, 21), [S]);
    assert.deepEqual([l.partDays, l.daysToDay, a.partDays, a.daysFromDay], [1, 1, 1, 1]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Paparuda");
    assert.deepEqual(S.region, ["Muntenia", "Oltenia", "Dobrogea"]);
    assert.match(JSON.stringify(S.date), /orthodoxEaster/i);
    assert.match(JSON.stringify(S.date), /18/);
  });
  test("seasonal_preview picks each part", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && b.part; };
    assert.equal(pick("paparuda:lead"), "lead");
    assert.equal(pick("paparuda:day"), "day");
    assert.equal(pick("paparuda:after"), "after");
  });
});

describe("the story", () => {
  test("a beat for every part in every phase (the 15 cells)", () => {
    const want = {
      lead: ["lamp", "cut", "cut-fill", "fill", "ready"],
      day: ["lantern", "dress", "houses", "village", "leaves-off"],
      after: ["lamp", "share-raft", "share", "share", "raft-wave"],
    };
    for (const part of ["lead", "day", "after"]) assert.deepEqual(PHASES.map((phase) => I.plan(ctx(part, { phase })).beat), want[part], part);
  });
  test("the water by the weather: rain and storm none (it worked); snow; ice in a frost; a sprinkle when cold; a second bucket when hot", () => {
    for (const family of FAMILIES) for (const band of BANDS) {
      const want = family === "rain" || family === "storm" || family === "exceptional" ? "none" : family === "snow" ? "snow"
        : band === "freezing" ? "ice" : band === "cold" ? "sprinkle" : band === "hot" ? "double" : "water";
      assert.equal(I.plan(ctx("day", { family, band })).throw, want, `${family} ${band}`);
    }
  });
  test("the dancer gets no umbrella and no sunglasses; the friends carry both", () => {
    const d = I.dressOpts("dancer"), f = I.dressOpts("girl"), b = I.dressOpts("boy");
    assert.equal(d.umbrella, undefined);
    assert.equal(d.strips.shades, undefined);
    assert.equal(d.sweat, false, "the crown is her shade (and she is about to be soaked)");
    for (const o of [f, b]) assert.ok(Array.isArray(o.umbrella) && "shades" in o.strips);
    // so in rain she is the one without an umbrella: LOOKS gives everyone the umbrella look, only the friends hold one
    const look = T.TOOLKIT.LOOKS.of(ctx("day", { family: "rain", condition: "rainy" }));
    assert.equal(look.acc, "umbrella");
  });
  test("houses: 2 in the morning, 3 in the afternoon, 1 at dawn and dusk, 1 or 2 at night, none in a storm", () => {
    const n = (phase, extra = {}, step = 0) => I.plan(ctx("day", { phase, ...extra }), step).houses;
    assert.deepEqual([n("morning"), n("afternoon"), n("dawn"), n("dusk")], [2, 3, 1, 1]);
    assert.deepEqual([n("night", {}, 0), n("night", {}, 1)].sort(), [1, 2]);
    for (const phase of PHASES) assert.equal(n(phase, { family: "storm", condition: "lightning-rainy" }), 0);
  });
  test("the day: dressed at dawn, undressed at dusk (with the raft), dripping from the afternoon or in rain; one dousing at night", () => {
    const p = (phase, extra) => I.plan(ctx("day", { phase, ...extra }));
    assert.deepEqual([p("dawn").smock, p("morning").smock, p("afternoon").smock, p("dusk").smock, p("night").smock], ["dress", "on", "on", "undress", "on"]);
    assert.deepEqual([p("dawn").drips, p("morning").drips, p("afternoon").drips], [false, false, true]);
    assert.equal(p("morning", { family: "rain", condition: "rainy" }).drips, true);
    assert.equal(p("dusk").raft, true);
    assert.equal(p("night").throws, 1);
    assert.equal(p("night").lamp, true);
    assert.equal(p("morning", { family: "fog", condition: "fog" }).villagerLamp, true);
    assert.equal(p("dawn").armful, true);
    assert.equal(p("afternoon").gifts, "last");
    assert.equal(p("morning", { family: "rain", condition: "rainy" }).gifts, "all");
    assert.ok(p("morning").members[0] === "dancer" && p("morning").members.length === 3);
    assert.equal(I.plan(ctx("day"), 0, true).members.length, 4, "three friends on a wide screen");
    assert.equal(p("night").speed < p("morning").speed, true, "the lantern dance is slower");
  });
  test("rain: villagers wear the buckets as hats, the spare buckets brim-full; a storm: no stops; snow: snow in the buckets; frost: iced", () => {
    const rain = I.plan(ctx("day", { family: "rain", condition: "rainy" }));
    assert.deepEqual([rain.villager, rain.bucket], [I.VF.hat, I.BK.brim]);
    assert.equal(I.plan(ctx("day", { family: "storm", condition: "lightning-rainy" })).stops, false);
    assert.equal(I.plan(ctx("day", { family: "exceptional", condition: "exceptional" })).stops, false);
    assert.equal(I.plan(ctx("day", { family: "snow", condition: "snowy" })).bucket, I.BK.snow);
    assert.equal(I.plan(ctx("day", { band: "freezing" })).bucket, I.BK.ice);
    assert.equal(I.plan(ctx("day", { family: "partly", condition: "partlycloudy" })).lookUp, "once");
    assert.equal(I.plan(ctx("day", { family: "cloudy", condition: "cloudy" })).lookUp, "all");
  });
  test("the lead-up: leaves cut at dawn and in the morning, buckets filled in the morning and afternoon; the child alone with a lamp at night; ready at dusk", () => {
    const p = (phase, extra) => I.plan(ctx("lead", { phase, ...extra }));
    assert.deepEqual(PHASES.map((ph) => [p(ph).cut, p(ph).fill]), [[false, false], [true, false], [true, true], [false, true], [false, false]]);
    assert.deepEqual(p("night").members, ["child"]);
    assert.equal(p("night").peek, true);
    assert.deepEqual([p("night").bucket, p("dusk").bucket, p("morning").bucket], [I.BK.full, I.BK.full, I.BK.empty]);
    assert.deepEqual([p("dawn").boz, p("afternoon").boz], [0, 1]);
    assert.equal(p("dusk").bundle, true);
    const rain = p("morning", { family: "rain", condition: "rainy" });
    assert.deepEqual([rain.bucket, rain.fill, rain.cut], [I.BK.brim, false, true], "rain fills the buckets; the leaves are still cut");
    assert.equal(p("morning", { family: "storm", condition: "lightning-rainy" }).cut, false);
    assert.deepEqual([0, 1, 2, 3].map((step) => I.plan(ctx("lead", { phase: "morning" }), step).rehearse), [false, false, false, true]);
  });
  test("the afterglow: buckets upside down (upright and full in rain), a shared pail, the raft at dawn and dusk every second sequence", () => {
    const p = (phase, extra, step = 0) => I.plan(ctx("after", { phase, ...extra }), step);
    assert.equal(p("morning").bucket, I.BK.upturned);
    assert.equal(p("morning", { family: "rain", condition: "rainy" }).bucket, I.BK.brim);
    assert.deepEqual([p("morning").pail, p("afternoon").pail], [2, 1]);
    assert.deepEqual([p("dawn", {}, 0).raft, p("dawn", {}, 1).raft, p("dusk", {}, 0).raft, p("morning", {}, 0).raft], [true, false, true, false]);
    assert.deepEqual(p("night").members, ["child"]);
    assert.equal(p("dusk").wave, true);
  });
  test("gifts: every house in rain, the last in the afternoon, else one in three", () => {
    const P = (g) => ({ gifts: g });
    assert.ok([0, 1, 2].every((k) => I.giftAt(P("all"), k, 3, 0)));
    assert.deepEqual([0, 1, 2].map((k) => I.giftAt(P("last"), k, 3, 0)), [false, false, true]);
    assert.equal([0, 1, 2, 3, 4, 5].filter((k) => I.giftAt(P("some"), k, 9, 0)).length, 2);
  });
});

describe("the group's stops and steps", () => {
  const card = (l, r, top = 300) => ({ l, r, top });
  test("a stop 22 px before a thing ahead ends the leg there; past one behind the entry it does not", () => {
    const g = { c: card(100, 400), x0: 126, x1: 286, y: 300 };
    assert.deepEqual(I.stopX(g, 250, 1), { x: 228, face: 1, ends: true });
    const h = { c: card(100, 400), x0: 200, x1: 360, y: 300 };
    assert.deepEqual(I.stopX(h, 190, 1), { x: 212, face: -1, ends: false });
    assert.equal(I.stopX({ c: card(100, 160), x0: 126, x1: 134, y: 300 }, 400, 1), null, "nothing on this card");
    const back = { c: card(100, 400), x0: 374, x1: 214, y: 300 };
    assert.deepEqual(I.stopX(back, 250, -1), { x: 272, face: -1, ends: true });
  });
  test("steps: drop in, walk to each stop and stop, walk on (unless the stop ended the leg), jump, jump off", () => {
    const legs = [{ c: card(100, 400), x0: 126, x1: 286, y: 300 }, { c: card(450, 700, 250), x0: 476, x1: 636, y: 250 }];
    const steps = I.buildSteps(legs, [{ g: 0, x: 228, ends: true, kind: "douse" }, { g: 1, x: 520, ends: false, kind: "wave" }], 1);
    assert.deepEqual(steps.map((s) => s.k), ["drop", "walk", "stop", "jump", "walk", "stop", "walk", "exit"]);
    assert.equal(steps[3].from, 228, "the jump leaves from the stop");
    assert.equal(steps[1].before, true);
    assert.equal(steps[6].x, 636);
    assert.deepEqual(I.buildSteps(legs, [], 1).map((s) => s.k), ["drop", "walk", "jump", "walk", "exit"]);
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const all = (frames) => frames.map((f) => f.join("")).join("");
  test("sizes and frame counts", () => {
    const want = {
      child: [14, 18, 10], childLeaf: [14, 18, 10], smock: [16, 20, 10], drips: [16, 20, 10], childSnow: [16, 20, 10],
      girl: [12, 16, 8], boy: [12, 16, 8], girlSnow: [14, 18, 8], boySnow: [14, 18, 8], shades: [14, 18, 8],
      pail: [6, 6, 3], armful: [7, 6, 1], lamp: [4, 6, 1], woman: [14, 20, 7], man: [14, 20, 7],
      bucket: [7, 7, 6], boz: [9, 14, 4], leaf: [5, 3, 2], ice: [5, 4, 1], splash: [12, 10, 4], raft: [22, 8, 2],
    };
    for (const [k, [w, h, n]] of Object.entries(want)) {
      const f = I.ART[k].frames;
      assert.deepEqual([...size(f), f.length], [w, h, n], k);
      for (const fr of f) assert.ok(fr.length === h && fr.every((r) => r.length === w), `${k}: every frame ${w} × ${h}`);
    }
  });
  test("the overlays sit on the child's outlined grid (one pixel more each side), unringed", () => {
    for (const k of ["smock", "drips", "childSnow"]) {
      assert.equal(I.ART[k].ring, false, k);
      assert.deepEqual(size(I.ART[k].frames), [16, 20], k);
    }
    assert.match(all(I.DRIPS), /^[.v]*$/, "drips are drops only");
    assert.ok(I.DRIPS.every((f) => f.join("").includes("v")), "dripping on every frame");
  });
  test("the dancer is a plain village child: skin s, no ribbons, coins or red (no r, d or y)", () => {
    for (const frames of [I.CHILD, I.CHILD_LEAF, I.SMOCK]) assert.doesNotMatch(all(frames), /[rdy]/);
    assert.match(all(I.CHILD), /s/);
    assert.match(all(I.CHILD), /n/, "the white shirt");
  });
  test("the smock: leaves (e, G, E) from the crown to the knees, the face clear; the hem flares on the whirl", () => {
    const s = I.SMOCK[0];
    assert.match(s.join(""), /^[.eGEo]*$/);
    assert.ok(s.slice(0, 3).join("").includes("E"), "the crown on top");
    assert.ok(s[I.CHILD[0].findIndex((r) => r.includes("k")) + 1].replace(/[.o]/g, "").length <= 2, "the face stays clear");
    const width = (f) => Math.max(...f.slice(12, 17).map((r) => r.replace(/^[.o]*|[.o]*$/g, "").length));
    assert.ok(width(I.SMOCK[6]) >= width(I.SMOCK[0]) + 2, "the hem flares on the whirl");
  });
  test("the walk skips: knees high on frames 1 and 3, a pixel up", () => {
    assert.equal(I.CHILD[0][0], ".".repeat(14));
    assert.notEqual(I.CHILD[1][0], ".".repeat(14));
    assert.equal(I.CHILD[1][17], ".".repeat(14));
    assert.ok(I.CHILD[I.FRAME.whirl][8].startsWith(".s"), "arms wide on the whirl");
  });
  test("the afterglow child keeps one leaf in the hair", () => {
    for (let i = 0; i < 10; i++) assert.equal(I.CHILD_LEAF[i].join("").replace(/[^e]/g, "").length, 1);
  });
  test("villagers: a bucket in every frame, upside down on the head in frame 4", () => {
    for (const v of [I.WOMAN, I.MAN]) {
      for (const f of v) assert.match(f.join(""), /l/);
      assert.ok(v[I.VF.hat].slice(0, 4).join("").includes("l"));
    }
    assert.match(I.MAN[0].join(""), /c/, "the straw hat");
    assert.match(I.WOMAN[0].join(""), /d/, "the apron");
  });
  test("buckets: empty, full, brim-full, upside down, snow, ice all differ; water is blue (PAL only)", () => {
    assert.equal(new Set(I.BUCKET.map((f) => f.join(""))).size, 6);
    assert.match(I.BUCKET[I.BK.full].join(""), /u/);
    assert.match(I.BUCKET[I.BK.snow].join(""), /n/);
    for (const f of I.SPLASH) assert.match(f.join(""), /^[.uvgn]*$/);
  });
});

describe("content", () => {
  test("no song text, no deity: the source holds no verses", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/paparuda.js", import.meta.url), "utf8");
    assert.doesNotMatch(src, /ploaie|ploi[țţ]|găleți|cu găleata/i);
    assert.doesNotMatch(src, /\bgod(dess)?\b|zeiț/i);
  });
});
