// Karneval (the Rhenish street carnival): the window on the calendar
// (Western Easter − 52 to − 47, Weiberfastnacht to Shrove Tuesday, Ash
// Wednesday after), the story's choices per day, phase and weather, and the
// sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("karneval-de");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Karneval on the calendar: six main days Thursday to Tuesday, Ash Wednesday after", () => {
  test("day 0 (Weiberfastnacht): 4 Feb 2027, 24 Feb 2028, 8 Feb 2029, 28 Feb 2030, 20 Feb 2031", () => {
    for (const [y, m, d] of [[2027, 2, 4], [2028, 2, 24], [2029, 2, 8], [2030, 2, 28], [2031, 2, 20]]) assert.deepEqual(beat(y, m, d), ["karneval-de", "day", 0], `${y}-${m}-${d}`);
  });
  test("Rosenmontag is day 4 (8 Feb 2027, 4 Mar 2030); Shrove Tuesday 29 Feb 2028 is day 5", () => {
    assert.deepEqual(beat(2027, 2, 8), ["karneval-de", "day", 4]);
    assert.deepEqual(beat(2030, 3, 4), ["karneval-de", "day", 4]);
    assert.deepEqual(beat(2028, 2, 29), ["karneval-de", "day", 5]);
  });
  test("Ash Wednesday is the afterglow (10 Feb 2027, 1 Mar 2028); nothing the day before or the Thursday after", () => {
    assert.deepEqual(beat(2027, 2, 10), ["karneval-de", "after", 0]);
    assert.deepEqual(beat(2028, 3, 1), ["karneval-de", "after", 0]);
    assert.equal(beat(2027, 2, 3), null, "no lead-up");
    assert.equal(beat(2027, 2, 11), null, "one day after only");
  });
  test("every year 2000–2100: six days from a Thursday, Western Easter − 52, between 29 Jan and 4 Mar", () => {
    for (let y = 2000; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end - o.start, 5, `${y}: six days`);
      assert.equal(T.DAY.weekday(o.start), 4, `${y}: ${T.DAY.iso(o.start)} is a Thursday`);
      const [, m, d] = T.DAY.ymd(o.start), md = m * 100 + d;
      assert.ok(md >= 129 && md <= 304, `${y}: ${T.DAY.iso(o.start)}`);
      assert.equal(T.resolveDate(o.end + 1, [S]).part, "after");
      assert.equal(T.resolveDate(o.start - 1, [S]), null);
    }
  });
  test("the facts: the German calendar, nationwide, no lead-up, snow caps; seasonal_preview picks each day", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 1);
    assert.equal(S.snowCaps, true);
    const pick = (pv) => { const b = T.seasonFor(card({ shows: { cultures: ["germany"] }, seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("karneval-de:day"), ["day", 0]);
    assert.deepEqual(pick("karneval-de:day:4"), ["day", 4]);
    assert.deepEqual(pick("karneval-de:after"), ["after", 0]);
  });
});

describe("the story", () => {
  const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
  const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
  test("the scene of each day", () => {
    for (const phase of PHASES) {
      assert.equal(I.plan(ctx("day", 0, { phase })).scene, "ties", phase);
      assert.equal(I.plan(ctx("day", 1, { phase })).scene, "stroll", phase);
      for (const i of [2, 3, 4]) assert.equal(I.plan(ctx("day", i, { phase })).scene, "parade", `${i} ${phase}`);
      assert.equal(I.plan(ctx("after", 0, { phase })).scene, "purse", phase);
    }
    assert.equal(I.plan(ctx("day", 2)).cast, "small");
    assert.equal(I.plan(ctx("day", 2)).float, null, "no float on Saturday");
    assert.equal(I.plan(ctx("day", 3)).float, "small", "Sunday's float, the bouquet, no prince");
    assert.equal(I.plan(ctx("day", 3)).floatTop, 0);
    assert.equal(I.plan(ctx("day", 4)).cast, "great");
    assert.equal(I.plan(ctx("day", 4)).float, "great");
    assert.deepEqual(I.plan(ctx("day", 4)).members.slice(0, 2), ["drummer", "trumpeter"]);
  });
  test("Shrove Tuesday: the last parade by day, the doll taken down at dusk, carried off in the evening, a cat walking home in the small hours", () => {
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(I.plan(ctx("day", 5, { phase })).scene, "last-parade", phase);
    assert.equal(I.plan(ctx("day", 5, { phase: "dusk" })).scene, "take-down");
    assert.equal(I.plan(ctx("day", 5, { phase: "night", rising: false })).scene, "procession");
    assert.equal(I.plan(ctx("day", 5, { phase: "night", rising: null })).scene, "procession", "unknown counts as the evening");
    assert.equal(I.plan(ctx("day", 5, { phase: "night", rising: true })).scene, "late");
    assert.deepEqual(I.plan(ctx("day", 5, { phase: "night", rising: true })).members, ["cat"]);
  });
  test("the fish supper on Ash Wednesday at dusk and night only", () => {
    for (const phase of PHASES) assert.equal(I.plan(ctx("after", 0, { phase })).fish, phase === "dusk" || phase === "night", phase);
    assert.equal(I.plan(ctx("day", 4, { phase: "dusk" })).fish, false);
  });
  test("the streamers thicken Thursday to Monday and are 0.25 on Ash Wednesday; the doll hangs Thursday to Tuesday, not in the procession nor on Ash Wednesday", () => {
    const dens = [0, 1, 2, 3, 4, 5].map((i) => I.plan(ctx("day", i)).streamers.density);
    for (let i = 1; i <= 4; i++) assert.ok(dens[i] > dens[i - 1], `${dens}`);
    assert.equal(dens[5], 1);
    assert.equal(I.plan(ctx("after", 0)).streamers.density, 0.25);
    for (const i of [0, 1, 2, 3, 4, 5]) assert.equal(I.plan(ctx("day", i)).nubbel, true, `${i}`);
    assert.equal(I.plan(ctx("day", 5, { phase: "dusk" })).nubbel, true, "hung until the take-down");
    assert.equal(I.plan(ctx("day", 5, { phase: "night", rising: false })).nubbel, false);
    assert.equal(I.plan(ctx("day", 5, { phase: "night", rising: true })).nubbel, true);
    assert.equal(I.plan(ctx("after", 0)).nubbel, false);
    assert.equal(I.plan(ctx("day", 0, { phase: "dawn" })).grow, true, "it is hung on Thursday morning");
    assert.equal(I.plan(ctx("day", 0, { phase: "afternoon" })).grow, false);
    assert.equal(I.plan(ctx("day", 1, { phase: "dawn" })).grow, false);
  });
  test("Thursday: the walk home at dusk; a second man on a long morning route", () => {
    assert.equal(I.plan(ctx("day", 0, { phase: "dusk" })).home, true);
    assert.equal(I.plan(ctx("day", 0, { phase: "morning" })).second, true);
    assert.equal(I.plan(ctx("day", 0, { phase: "afternoon" })).home, false);
    assert.deepEqual([...I.plan(ctx("day", 0)).women].sort(), ["catB", "ladyB"]);
  });
  test("weather: no chocolate in the heat, no flowers in a storm, nothing thrown when exceptional (handed instead)", () => {
    assert.ok(!I.plan(ctx("day", 4, { band: "hot" })).items.includes("bar"));
    assert.ok(I.plan(ctx("day", 4)).items.includes("bar"));
    const storm = I.plan(ctx("day", 4, { family: "storm", condition: "lightning-rainy" }));
    assert.ok(!storm.items.includes("bunch"));
    for (let k = 0; k < 50; k++) assert.notEqual(I.pickItem(storm), "bunch");
    for (let k = 0; k < 50; k++) assert.notEqual(I.pickItem(I.plan(ctx("day", 4, { band: "hot" }))), "bar");
    const exc = I.plan(ctx("day", 4, { family: "exceptional", condition: "exceptional" }));
    assert.equal(exc.throws, 0);
    assert.equal(exc.floatThrows, 0);
    assert.equal(exc.give, true);
  });
  test("weather: throws per sequence (Saturday 2 by the band, Monday's float 6–8, 4 in a storm, Tuesday 1)", () => {
    assert.equal(I.plan(ctx("day", 2)).throws, 2);
    assert.equal(I.plan(ctx("day", 5, { phase: "morning" })).throws, 1);
    assert.equal(I.plan(ctx("day", 3)).floatThrows, 2);
    for (const r of [0, 0.5, 0.99]) for (const phase of ["morning", "dusk"]) { const n = I.plan(ctx("day", 4, { phase }), () => r).floatThrows; assert.ok(n >= 6 && n <= 8, `${n}`); }
    assert.equal(I.plan(ctx("day", 4, { phase: "afternoon" }), () => 0).floatThrows, 8, "the afternoon's eight throws");
    const storm = I.plan(ctx("day", 4, { family: "storm", condition: "lightning-rainy" }));
    assert.equal(storm.floatThrows, 4);
    assert.ok(storm.floatSpeed > I.plan(ctx("day", 4)).floatSpeed);
  });
  test("weather: the heap unlit in a storm and when exceptional, smaller and steaming in rain; two neighbours in a storm; the fountain frozen in a frost", () => {
    const tue = (w) => I.plan(ctx("day", 5, { phase: "night", ...w }));
    assert.equal(tue({}).heap.lit, true);
    assert.equal(tue({ family: "storm", condition: "lightning-rainy" }).heap.lit, false);
    assert.equal(tue({ family: "exceptional", condition: "exceptional" }).heap.lit, false);
    const rain = tue({ family: "rain", condition: "rainy" });
    assert.ok(rain.heap.lit && rain.heap.steam && rain.heap.glow < tue({}).heap.glow);
    assert.equal(tue({ family: "storm", condition: "lightning-rainy" }).candlers, 2);
    assert.equal(tue({}).candlers, 3);
    assert.equal(I.plan(ctx("after", 0, { band: "freezing" })).frozen, true);
    assert.equal(I.plan(ctx("after", 0)).frozen, false);
  });
  test("weather: streamers limp in rain, streaming in the wind and the storm, else curled; breath, stamping, skips, the kid's catch, the slower band in the heat", () => {
    assert.equal(I.plan(ctx("day", 1, { family: "rain", condition: "rainy" })).streamers.style, "limp");
    assert.equal(I.plan(ctx("day", 1, { family: "partly", condition: "windy" })).streamers.style, "stream");
    assert.equal(I.plan(ctx("day", 1, { family: "storm", condition: "lightning-rainy" })).streamers.style, "stream");
    assert.equal(I.plan(ctx("day", 1)).streamers.style, "curl");
    assert.equal(I.plan(ctx("day", 1, { band: "freezing" })).breath, "all");
    assert.equal(I.plan(ctx("day", 1, { band: "freezing" })).stamp, true);
    assert.equal(I.plan(ctx("day", 1, { band: "cold" })).breath, "stops");
    assert.ok(I.plan(ctx("day", 1, { band: "warm" })).skip > I.plan(ctx("day", 1)).skip);
    assert.ok(I.plan(ctx("day", 1, { band: "warm" })).catchMs > I.plan(ctx("day", 1)).catchMs);
    assert.ok(I.plan(ctx("day", 2, { band: "hot" })).speed < I.plan(ctx("day", 2)).speed);
  });
  test("the four special days: every part and day has a scene in each phase the day brings", () => {
    const days = { "all night": ["night"], "morning and afternoon": ["morning", "afternoon"], "night, dawn, dusk, night": ["night", "dawn", "dusk", "night"], "dawn to dusk": ["dawn", "morning", "afternoon", "dusk"] };
    for (const [name, phases] of Object.entries(days)) for (const phase of phases) for (const rising of [true, false, null]) {
      for (let i = 0; i < 6; i++) assert.ok(I.beatOf(ctx("day", i, { phase, rising })).scene, `${name}: day ${i} ${phase}`);
      assert.equal(I.beatOf(ctx("after", 0, { phase, rising })).scene, "purse", name);
    }
  });
});

describe("the sprites", () => {
  test("every reveller has 8 frames of 14 × 20; the strips cover their bodies' frames", () => {
    for (const [k, f] of Object.entries(I.REVELLER)) {
      assert.equal(f.length, 8, k);
      for (const fr of f) assert.deepEqual([fr[0].length, fr.length], [14, 20], k);
    }
    for (const [body, strip] of [["clown", "clownSnow"], ["pirate", "pirateSnow"], ["ladybird", "ladySnow"], ["cat", "catSnow"], ["drummer", "clownSnow"], ["trumpeter", "trumpSnow"], ["tieMan", "tieSnow"], ["candlerA", "candlerSnow"], ["washer", "washerSnow"], ["clown", "revShades"], ["trumpeter", "revShades"], ["tieMan", "tieShades"], ["washer", "smallShades"], ["candlerA", "smallShades"], ["float", "floatSnow"], ["float", "floatShades"], ["floatSmall", "floatSmallShades"],
      ["specA", "specSnow"], ["specB", "specShades"], ["kid", "kidSnow"], ["kid", "kidShades"]]) {
      const b = I.ART[body].frames, s = I.ART[strip].frames;
      assert.ok(s.length >= b.length, `${strip} covers ${body}`);
      assert.deepEqual([s[0][0].length, s[0].length], [b[0][0].length + 2, b[0].length + 2], `${strip} on ${body}'s outlined grid`);
    }
  });
  test("the carried doll: the same scale as the hanging one, clearly smaller than its carrier, no mouth", () => {
    assert.equal(I.ART.dollCarried.scale, undefined, "not drawn at a smaller scale");
    const [d] = I.DOLL_CARRIED, c = I.CANDLER[0];
    assert.ok(d.length <= c.length * 0.7 && d[0].length < c[0].length, `${d[0].length} × ${d.length} against ${c[0].length} × ${c.length}`);
    for (const y of [2, 3, 4]) assert.ok(!/[rd]/.test(d[y]), d[y]);
  });
  test("dark glasses on Sunday's float are the thrower's only; on Monday's the prince's too", () => {
    const dark = (f) => f.flatMap((r, y) => [...r].map((ch, x) => (ch === "k" ? x : -1)).filter((x) => x >= 0));
    assert.ok(I.ART.floatSmallShades.frames.every((f) => dark(f).every((x) => x > 24)), "nothing on the back half");
    assert.ok(I.ART.floatShades.frames.every((f) => dark(f).some((x) => x < 24) && dark(f).some((x) => x > 24)));
  });
  test("the straw doll has no mouth (no red in its face rows); the heap has no figure (at most 7 rows, straw only)", () => {
    for (const f of I.NUBBEL) for (const y of [6, 7, 8]) assert.ok(!/[rd]/.test(f[y]), f[y]);
    for (const f of I.HEAP) { assert.ok(f.length <= 7); assert.ok(f.every((r) => /^[.xXO]+$/.test(r))); }
  });
  test("the float's frames are one size; the small float has no prince (no crown, no robe)", () => {
    for (const set of [I.FLOAT, I.FLOAT_SMALL]) for (const f of set) assert.deepEqual([f[0].length, f.length], [46, 26]);
    for (const f of I.FLOAT_SMALL) assert.ok(f.slice(0, 13).every((r) => !/[Gr]/.test(r.slice(0, 14))), "nothing on the back half");
    assert.ok(I.FLOAT[0].slice(1, 3).some((r) => r.slice(0, 14).includes("G")), "the prince's crown");
  });
  test("the scissors are held between the shoulder and the waist, away from the face", () => {
    const top = I.SNIP[1], bottom = top + I.ART.scissors.frames[0].length * 2 + 4; // the painted picture's px rows
    assert.ok(top >= 7 * 2 + 2, `below the shoulders (${top} px)`);
    assert.ok(bottom <= 14 * 2 + 2, `above the waist (${bottom} px)`);
  });
  test("the tie man's tie is long, the cut one ends at row 11", () => {
    const tieRows = (f) => f.map((r, y) => (r[7] === "r" ? y : -1)).filter((y) => y >= 0);
    assert.equal(Math.max(...tieRows(I.TIEMAN[6])), 16);
    assert.equal(Math.max(...tieRows(I.TIEMAN_CUT[6])), 11);
  });
  test("paper on the cards: the same pieces for the same card, more of them at a higher density", () => {
    assert.deepEqual(I.paperBits(300, 1, 42, "curl"), I.paperBits(300, 1, 42, "curl"));
    const n = (d) => { const p = I.paperBits(300, d, 42, "curl"); return p.streamers.length + p.bits.length; };
    assert.ok(n(1) > n(0.25));
    for (const t of I.paperBits(300, 1, 7, "curl").streamers) assert.ok(t.len >= 4 && t.len <= 10 && t.ys.every((y) => y <= 1));
  });
});
