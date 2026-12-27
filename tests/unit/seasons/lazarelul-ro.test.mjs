// Lăzărelul (the girls' chain dance on the Saturday before Florii): the
// window on the calendar (Orthodox Easter − 8, one rehearsal day before,
// one quiet day after, which is Florii's main day), the story's choices per part, phase and weather, where the
// girls stand in the coil, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const S = T.season("lazarelul-ro");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "cool", phase: "afternoon", ...extra });

describe("Lăzărelul on the calendar: lead-up Friday, the Saturday, afterglow Sunday", () => {
  test("the day: 24 Apr 2027, 8 Apr 2028, 31 Mar 2029, 20 Apr 2030, 5 Apr 2031, each a Saturday", () => {
    for (const [y, m, d] of [[2027, 4, 24], [2028, 4, 8], [2029, 3, 31], [2030, 4, 20], [2031, 4, 5]]) {
      assert.deepEqual(beat(y, m, d), ["lazarelul-ro", "day", 0], `${y}-${m}-${d}`);
      assert.equal(T.DAY.weekday(T.DAY.num(y, m, d)), 6, `${y}-${m}-${d} is a Saturday`);
    }
  });
  test("2027: the lead-up 23 April, the afterglow 25 April, nothing on 22 or 26 April", () => {
    assert.equal(beat(2027, 4, 22), null, "two days before");
    assert.deepEqual(beat(2027, 4, 23), ["lazarelul-ro", "lead", 0]);
    assert.deepEqual(beat(2027, 4, 25), ["lazarelul-ro", "after", 0]);
    assert.equal(beat(2027, 4, 26), null);
  });
  test("every year 1950–2100: one day, a Saturday, Orthodox Easter − 8; a Friday before and a Sunday after", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end, o.start, `${y}: one day`);
      assert.equal(T.DAY.weekday(o.start), 6, `${y}: ${T.DAY.iso(o.start)}`);
      const l = T.resolveDate(o.start - 1, [S]), a = T.resolveDate(o.start + 1, [S]);
      assert.deepEqual([l.part, l.dayIndex, T.DAY.weekday(o.start - 1)], ["lead", 0, 5], `${y}`);
      assert.deepEqual([a.part, a.dayIndex, T.DAY.weekday(o.start + 1)], ["after", 0, 0], `${y}`);
      assert.equal(T.resolveDate(o.start - 2, [S]), null);
      assert.equal(T.resolveDate(o.start + 2, [S]), null);
    }
  });
  test("the countdown; seasonal_preview picks each beat; snow caps on; the region; on by default", () => {
    const l = T.resolveDate(T.DAY.num(2027, 4, 23), [S]);
    assert.deepEqual([l.partDays, l.daysToDay], [1, 1]);
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("lazarelul-ro:lead"), ["lead", 0]);
    assert.deepEqual(pick("lazarelul-ro:day"), ["day", 0]);
    assert.deepEqual(pick("lazarelul-ro:after"), ["after", 0]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Lăzărelul");
    assert.deepEqual(S.region, ["Muntenia", "Dobrogea"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 1]);
    assert.notEqual(S.defaultOn, false);
  });
  test("with a Florii-like show on (Easter − 7, a two-day lead-up): its lead-up yields to this show, and this show's afterglow to its day", () => {
    const florii = T.makeSeason({ id: "stand-in-florii", date: T.DATE.orthodoxEaster(-7), play: async () => {} });
    const on = (d) => T.resolveAll(T.DAY.num(2027, 4, d), [florii, S]).map((b) => [b.id, b.part]);
    assert.deepEqual(on(23), [["lazarelul-ro", "lead"]], "Friday: the nearer main day");
    assert.deepEqual(on(24), [["lazarelul-ro", "day"]], "Saturday: a main day beats a lead-up");
    assert.deepEqual(on(25), [["stand-in-florii", "day"]], "Sunday: Florii's day; the afterglow plays only with Florii off");
  });
});

describe("the story", () => {
  test("the rehearsal day by phase: sort at dawn, the coil by day, ready at dusk and night; the full chain in everyday dress; the kerchief and beads when ready", () => {
    const want = { dawn: "sort", morning: "coil-try", afternoon: "coil-try", dusk: "ready", night: "ready" };
    for (const phase of PHASES) {
      const p = I.plan(ctx("lead", 0, { phase }), Math.random, 1280);
      assert.equal(p.beat, want[phase], phase);
      assert.equal(p.girls.length, phase === "night" ? 2 : 6, phase);
      assert.equal(p.girls[0], 0, "the tallest leads");
      assert.equal(p.festive, false);
      assert.equal(p.kerchief, want[phase] === "ready");
      assert.equal(p.beads, want[phase] === "ready");
      assert.equal(p.basket, null, "no basket before the day");
    }
    assert.equal(I.plan(ctx("lead", 0, { phase: "dusk" }), Math.random, 400).girls.length, 4, "the full chain on a phone is 4");
    assert.equal(I.plan(ctx("lead", 0, { phase: "morning" }), Math.random, 600).girls.length, 5);
  });
  test("the clothes line all day, full of dress and on two cards when the dress is made ready", () => {
    assert.deepEqual(PHASES.map((phase) => I.plan(ctx("lead", 0, { phase })).line), [1, 0, 0, 0, 1]);
    assert.equal(I.plan(ctx("lead", 0, { phase: "dusk" })).lineCards, 2);
    assert.equal(I.plan(ctx("lead", 0, { phase: "morning" })).lineCards, 1);
  });
  test("the lead-up at night: at most two girls, slower, no notes, one lantern", () => {
    const p = I.plan(ctx("lead", 0, { phase: "night" }));
    assert.ok(p.girls.length <= 2);
    assert.equal(p.notes, 0);
    assert.equal(p.lantern, true);
    assert.ok(p.speed < 1);
  });
  test("the afterglow: the leader and the smallest in everyday dress, the line full of dress on two cards, no basket, no song, slow", () => {
    for (const phase of PHASES) {
      const p = I.plan(ctx("after", 0, { phase }));
      assert.equal(p.beat, "rest", phase);
      assert.deepEqual(p.girls, [0, 5]);
      assert.equal(p.festive, false);
      assert.equal(p.kerchief, false);
      assert.equal(p.basket, null);
      assert.deepEqual([p.line, p.lineCards], [1, 2]);
      assert.deepEqual([p.notes, p.sing, p.twinkle, p.napkin], [0, false, false, false]);
      assert.ok(p.speed < 1);
    }
    assert.equal(I.plan(ctx("after", 0, { family: "exceptional", condition: "exceptional" })).beat, "rest", "the quiet day stays quiet");
  });
  test("the day's beat per phase: gather at dawn, yards in the morning and afternoon, home at dusk, share at night; festive dress and the kerchief", () => {
    const want = { dawn: "gather", morning: "yards", afternoon: "yards", dusk: "home", night: "share" };
    for (const phase of PHASES) {
      const p = I.plan(ctx("day", 0, { phase }));
      assert.equal(p.beat, want[phase], phase);
      assert.equal(p.festive, true);
      assert.equal(p.kerchief, true);
      assert.equal(p.beads, false);
    }
    assert.equal(I.plan(ctx("day", 0, { phase: "dawn" }), () => 0.9).gift, "egg", "the first gift is always an egg");
  });
  test("the basket's start follows the phase, not memory: 0 at dawn and in the morning, 1 in the afternoon, 2 at dusk, 3 at night", () => {
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk", "night"].map((phase) => I.plan(ctx("day", 0, { phase })).basket), [0, 0, 1, 2, 3]);
  });
  test("the gift: an egg half the time, flour or a coin a quarter each", () => {
    assert.equal(I.plan(ctx("day", 0, { phase: "morning" }), () => 0.1).gift, "egg");
    assert.equal(I.plan(ctx("day", 0, { phase: "morning" }), () => 0.6).gift, "flour");
    assert.equal(I.plan(ctx("day", 0, { phase: "morning" }), () => 0.9).gift, "coin");
  });
  test("folds: two in clear or partly cloudy weather that is cool, mild or warm; none in a storm or exceptional weather; one otherwise", () => {
    for (const family of FAMILIES) for (const band of BANDS) {
      const f = I.foldsOf({ family, band });
      const want = family === "storm" || family === "exceptional" ? 0 : (family === "clear" || family === "partly") && ["cool", "mild", "warm"].includes(band) ? 2 : 1;
      assert.equal(f, want, `${family} ${band}`);
    }
  });
  test("rain: umbrellas for girls 0, 2 and 4 only, a gap of 26, the basket covered, the host in the gateway; a storm: no song", () => {
    const rain = I.plan(ctx("day", 0, { family: "rain", condition: "rainy" }));
    assert.deepEqual(rain.umbrellas, [0, 2, 4]);
    assert.equal(rain.gap, 26);
    assert.ok(rain.cover && rain.underRoof);
    assert.equal(I.plan(ctx("day", 0, { family: "rain", condition: "rainy" }), Math.random, 400).umbrellas.length, 2, "half of 4");
    assert.equal(I.plan(ctx("day", 0, { family: "rain", condition: "rainy" }), Math.random, 600).umbrellas.length, 3, "half of 5, rounded up");
    assert.deepEqual(I.plan(ctx("day", 0)).umbrellas, []);
    assert.equal(I.plan(ctx("day", 0)).gap, 22);
    const storm = I.plan(ctx("day", 0, { family: "storm", condition: "lightning-rainy" }));
    assert.equal(storm.sing, false);
    assert.equal(storm.notes, 0);
    assert.equal(storm.folds, 0);
  });
  test("night gives exactly one lantern, in every weather; fog brings it by day too", () => {
    for (const family of FAMILIES) for (const part of ["lead", "day", "after"]) {
      const p = I.plan(ctx(part, 0, { family, phase: "night" }));
      assert.equal(p.lantern, true, `${family} ${part}`);
    }
    assert.equal(I.plan(ctx("day", 0, { family: "fog", condition: "fog", phase: "morning" })).lantern, true);
    assert.equal(I.plan(ctx("day", 0, { phase: "morning" })).lantern, false);
    assert.equal(I.plan(ctx("day", 0, { family: "fog", condition: "fog" })).bigNotes, true);
  });
  test("temperature: shawls in the cold, breath and the leader's slip in a frost (not in snow), shades-heat walks slower without bobbing", () => {
    assert.equal(I.plan(ctx("day", 0, { band: "freezing" })).shawl, true);
    assert.equal(I.plan(ctx("day", 0, { band: "cold" })).shawl, true);
    assert.equal(I.plan(ctx("day", 0, { band: "cool" })).shawl, false);
    assert.equal(I.plan(ctx("day", 0, { band: "freezing" })).breath, true);
    assert.equal(I.plan(ctx("day", 0, { band: "cold" })).breath, false);
    assert.equal(I.plan(ctx("day", 0, { band: "freezing" })).slip, true);
    assert.equal(I.plan(ctx("day", 0, { band: "freezing", family: "snow", condition: "snowy" })).slip, false);
    const hot = I.plan(ctx("day", 0, { band: "hot" }));
    assert.equal(hot.speed, 0.85);
    assert.equal(hot.bob, false);
    assert.equal(hot.underRoof, true);
    assert.equal(I.plan(ctx("day", 0, { band: "warm" })).speed, 0.9);
    assert.ok(I.plan(ctx("day", 0, { band: "mild" })).notes > I.plan(ctx("day", 0, { band: "cool" })).notes, "one more note when mild");
  });
  test("exceptional weather: one card, no coil; the day stands at one gate, the night still shares out", () => {
    const exc = (phase) => I.plan(ctx("day", 0, { family: "exceptional", condition: "exceptional", phase }));
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.equal(exc(phase).beat, "stand", phase);
    assert.equal(exc("night").beat, "share");
    assert.equal(exc("morning").oneCard, true);
    assert.equal(exc("morning").folds, 0);
  });
  test("clear by day: a bead twinkles; never at night, never in the lead-up", () => {
    assert.equal(I.plan(ctx("day", 0, { phase: "morning" })).twinkle, true);
    assert.equal(I.plan(ctx("day", 0, { phase: "night" })).twinkle, false);
    assert.equal(I.plan(ctx("day", 0, { family: "partly", condition: "partlycloudy" })).twinkle, false);
    assert.equal(I.plan(ctx("lead", 0, { phase: "dusk" })).twinkle, false);
  });
  test("arrival out of order, sorted again by one or two hops past each other", () => {
    const inv = (a) => a.reduce((n, g, i) => n + a.slice(i + 1).filter((h) => h < g).length, 0);
    for (let k = 0; k < 50; k++) {
      for (const girls of [[0, 1], [0, 1, 2], [0, 1, 2, 3, 4, 5]]) {
        const a = I.arrival(girls);
        assert.deepEqual(a.slice().sort(), girls);
        assert.ok(inv(a) >= 1 && inv(a) <= 2, a.join());
      }
    }
    const dawn = I.plan(ctx("lead", 0, { phase: "dawn" }));
    assert.deepEqual(dawn.arrive.slice().sort(), [0, 1, 2, 3, 4, 5]);
    assert.notDeepEqual(dawn.arrive, [0, 1, 2, 3, 4, 5]);
  });
  test("the four special days: every phase of every part has a beat", () => {
    const days = { "all night": ["night"], "morning and afternoon": ["morning", "afternoon"], "night, dawn, dusk, night": ["night", "dawn", "dusk", "night"], "dawn to dusk": ["dawn", "morning", "afternoon", "dusk"] };
    for (const [name, phases] of Object.entries(days)) for (const phase of phases) {
      for (const part of ["lead", "day", "after"]) assert.ok(I.beatOf(ctx(part, 0, { phase })), `${name} ${part}`);
    }
  });
});

describe("the coil", () => {
  const legs = [{ x0: 100, x1: 240, y: 300, c: { l: 74, r: 400 } }, { x0: 300, x1: 600, y: 260, c: { l: 274, r: 700 } }];
  test("a stop that fits keeps its folds; on a short leg the line closes up without one", () => {
    const L = () => legs.map((l) => ({ ...l }));
    const ok = I.stopOn(L(), 1, 480, 6, 22, 2);
    assert.equal(ok.folds, 2);
    const short = I.stopOn([{ x0: 100, x1: 160, y: 0, c: { l: 74, r: 190 } }, { x0: 300, x1: 330, y: 0, c: { l: 290, r: 360 } }], 1, 340, 6, 22, 2);
    assert.equal(short.folds, 0);
  });
  test("each girl walks to 12 px short of the leader's spot, back 60 px (per fold), then to her own spot a gap behind the one in front", () => {
    const s = { leg: 1, x: 480, folds: 2 };
    const p0 = I.pathOf(s, 0, 22, legs), p3 = I.pathOf(s, 3, 22, legs);
    assert.deepEqual(p0.path.map((w) => w.x), [468, 408, 468, 408, 480]);
    assert.deepEqual(p0.path.map((w) => !!w.back), [false, true, false, true, false]);
    assert.equal(p3.path[p3.path.length - 1].x, 480 - 66);
    const p5 = I.pathOf(s, 5, 22, legs);
    assert.equal(p5.path[p5.path.length - 1].x, 370);
    assert.equal(p5.path[p5.path.length - 1].back, true, "a spot behind the fold: she ends on the returning lane");
    assert.deepEqual(I.pathOf({ ...s, folds: 0 }, 2, 22, legs).path, [{ x: 436 }]);
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("the girls: 12 px wide, heights 20 down to 15, strictly falling, 8 frames each", () => {
    const h = I.GIRL.map((f) => size(f)[1]);
    assert.deepEqual(h, [20, 19, 18, 17, 16, 15]);
    for (const f of I.GIRL) { assert.equal(size(f)[0], 12); assert.ok(f.length >= 7); for (const fr of f) assert.equal(fr.length, f[0].length); }
  });
  test("every festive skirt colour is different; the everyday dress is the same muted one", () => {
    const skirts = I.FEST_PAL.map((p) => p.S);
    assert.equal(new Set(skirts).size, 6);
    assert.ok(!skirts.includes(I.PLAIN_PAL.S));
  });
  test("every overlay has as many frames as its girl, on the outlined grid, without an outline", () => {
    for (let i = 0; i < 6; i++) for (const k of ["snow", "shades", "shawl", "beads"]) {
      const b = I.ART[`girl${i}`].frames, f = I.ART[`${k}${i}`].frames;
      assert.equal(f.length, b.length, `${k}${i}`);
      assert.deepEqual(size(f), [b[0][0].length + 2, b[0].length + 2], `${k}${i}`);
      assert.equal(I.ART[`${k}${i}`].ring, false);
    }
    assert.deepEqual(size(I.ART.kerchief.frames), [14, 22]);
    assert.deepEqual(size(I.ART.hostSnow.frames), [15, 21]);
  });
  test("walk frames move the feet; the receive frame sits a px lower", () => {
    const g = I.GIRL[0];
    assert.notDeepEqual(g[0].slice(-2), g[1].slice(-2));
    assert.notDeepEqual(g[0].slice(-2), g[2].slice(-2));
    assert.equal(g[7][0], "............", "knees bent: the body one px lower");
  });
  test("sizes of the rest", () => {
    assert.deepEqual(size(I.HOST), [13, 19]); assert.equal(I.HOST.length, 3);
    assert.deepEqual(size(I.ART.gate.frames), [22, 20]);
    assert.deepEqual(size(I.BASKET), [7, 6]); assert.equal(I.BASKET.length, 4);
    assert.deepEqual(size(I.ART.line.frames), [30, 14]); assert.equal(I.ART.line.frames.length, 2);
    assert.ok(I.ART.line.frames[1].join("").includes("e") && !I.ART.line.frames[0].join("").includes("e"), "full: the green skirt too");
    assert.ok(I.GAP_FRONT >= 32, "a body's width between the leader and the host");
    assert.deepEqual(size(I.ART.home.frames), [20, 8]); assert.equal(I.ART.home.frames.length, 4);
    assert.notDeepEqual(I.ART.home.frames[3], I.ART.home.frames[1], "the basket empty the next day");
    for (const k of ["egg", "coin", "note", "napkin", "spark"]) { const [w, h] = size(I.ART[k].frames); assert.ok(w <= 7 && h <= 8, k); }
    const lit = (f) => f.join("").replace(/\./g, "").length;
    for (let i = 1; i < 4; i++) assert.ok(lit(I.BASKET[i]) >= lit(I.BASKET[i - 1]), "the basket fills");
  });
  test("one girl is dressed as a bride: a long white veil and a white dress, no other girl; as tall as her place in the line", () => {
    const count = (f, ch) => f.join("").split(ch).length - 1;
    for (const [i, frames] of I.GIRL.entries()) for (const f of frames) {
      if (i === I.BRIDE) {
        assert.ok(count(f, "V") >= 25, "a veil big enough to read");
        const rows = f.map((r, y) => (r.includes("V") ? y : -1)).filter((y) => y >= 0);
        assert.ok(rows[rows.length - 1] - rows[0] >= 13, "from the crown to the skirt's hem");
      } else assert.equal(count(f, "V"), 0, `girl ${i}`);
    }
    assert.equal(I.FEST_PAL[I.BRIDE].S, "#ffffff");
    assert.ok(I.FEST_PAL.every((p, i) => i === I.BRIDE || p.S !== "#ffffff"));
  });
  test("the bride is in every chain: every part but the quiet Sunday, every phase, weather and screen width", () => {
    for (const part of ["lead", "day"]) for (const phase of PHASES) for (const family of FAMILIES) for (const width of [390, 700, 1280]) {
      const p = I.plan(ctx(part, 0, { phase, family }), Math.random, width);
      assert.equal(p.girls.filter((g) => g === I.BRIDE).length, 1, `${part} ${phase} ${family} ${width}`);
      assert.equal(p.arrive.filter((g) => g === I.BRIDE).length, 1, `${part} ${phase} ${family} ${width}`);
    }
  });
  test("the text: the bride and both regions are in it; the custom is not tied to dawn or evening", () => {
    const about = JSON.parse(readFileSync(new URL("../../../src/about/lazarelul-ro.json", import.meta.url), "utf8"));
    const text = [about.summary, ...Object.values(about.scenes)].join(" ");
    assert.match(about.summary, /Muntenia and Dobrogea/);
    assert.match(about.summary, /dressed as a bride/);
    assert.doesNotMatch(text, /\b(dawn|dusk|evening)\b/i);
  });
  test("content: nothing named for the figure of the songs, a candle or willow", () => {
    for (const k of Object.keys(I.ART)) assert.ok(!/lazar|candle|willow|saint|cross|icon/i.test(k), k);
    assert.equal(S.selftest.actor.select, '[data-sf-actor="buianciu"]');
  });
});
