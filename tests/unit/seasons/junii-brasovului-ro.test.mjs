// Junii Brașovului (the riders' day of Brașov): the three dates on the
// calendar (Easter +5 and +6 the lead-up, Easter +7 the day, no afterglow),
// the story's choices per part, phase and weather, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const S = T.season("junii-brasovului-ro");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "cool", phase: "afternoon", dark: false, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"], PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const BEATS = [["lead", 0], ["lead", 1], ["day", 0]];
const RS = Array.from({ length: 100 }, (_, i) => i / 100);

describe("Junii Brașovului on the calendar: Friday and Saturday after Easter, then the first Sunday after it", () => {
  test("2027: 7–8 May the lead-up, 9 May the day, nothing after", () => {
    assert.equal(beat(2027, 5, 6), null);
    assert.deepEqual(beat(2027, 5, 7), ["junii-brasovului-ro", "lead", 0]);
    assert.deepEqual(beat(2027, 5, 8), ["junii-brasovului-ro", "lead", 1]);
    assert.deepEqual(beat(2027, 5, 9), ["junii-brasovului-ro", "day", 0]);
    assert.equal(beat(2027, 5, 10), null);
  });
  test("2028 (21–23 April) and 2033 (29 April – 1 May)", () => {
    assert.deepEqual([beat(2028, 4, 21), beat(2028, 4, 22), beat(2028, 4, 23), beat(2028, 4, 24)], [["junii-brasovului-ro", "lead", 0], ["junii-brasovului-ro", "lead", 1], ["junii-brasovului-ro", "day", 0], null]);
    assert.deepEqual([beat(2033, 4, 29), beat(2033, 4, 30), beat(2033, 5, 1)], [["junii-brasovului-ro", "lead", 0], ["junii-brasovului-ro", "lead", 1], ["junii-brasovului-ro", "day", 0]]);
  });
  test("two lead-up days, no afterglow; snow caps; Transilvania; the preview picks each beat", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 0]);
    assert.equal(S.snowCaps, true);
    assert.deepEqual(S.region, ["Transilvania"]);
    assert.equal(S.name, "Junii Brașovului");
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("junii-brasovului-ro:lead"), ["lead", 0]);
    assert.deepEqual(pick("junii-brasovului-ro:lead:1"), ["lead", 1]);
    assert.deepEqual(pick("junii-brasovului-ro:day"), ["day", 0]);
  });
  test("a one-day show on 1 May 2033 takes turns with it", () => {
    const other = T.makeSeason({ id: "stand-in-may", date: T.DATE.fixed(5, 1), play: async () => {} });
    assert.deepEqual(T.resolveAll(T.DAY.num(2033, 5, 1), [other, S]).map((b) => [b.id, b.part]), [["junii-brasovului-ro", "day"], ["stand-in-may", "day"]]);
  });
});

describe("the seven groups and their riders", () => {
  test("in parade order, the Tineri first and the Albiori last; groupOf reaches each, evenly", () => {
    assert.deepEqual(I.GROUPS, ["tineri", "batrani", "curcani", "dorobanti", "brasovecheni", "rosiori", "albiori"]);
    const count = {};
    for (const r of RS) count[I.groupOf(r)] = (count[I.groupOf(r)] || 0) + 1;
    assert.deepEqual(Object.keys(count).sort(), I.GROUPS.slice().sort());
    for (const n of Object.values(count)) assert.ok(n >= 13 && n <= 16, `${n}`);
    assert.equal(I.groupOf(5), "albiori", "out of range is clamped");
    assert.deepEqual(new Set(RS.map((r) => I.coatOf(r))), new Set(["bay", "grey", "black"]));
  });
  test("the cloak in rain, storm, snow and a frost for six groups; the Tineri never; nobody in fair weather", () => {
    for (const g of I.GROUPS) assert.equal(I.cloaked(g, ctx("day", 0)), false, g);
    for (const extra of [{ family: "rain", condition: "rainy" }, { family: "storm", condition: "lightning-rainy" }, { family: "snow", condition: "snowy" }, { band: "freezing" }]) {
      for (const g of I.GROUPS) assert.equal(I.cloaked(g, ctx("day", 0, extra)), g !== "tineri", `${g} ${JSON.stringify(extra)}`);
    }
  });
  test("the second group rides later in the parade than the first; none after the Albiori", () => {
    for (const [i, g] of I.GROUPS.entries()) for (const r of RS) {
      const s = I.laterGroup(g, r);
      if (g === "albiori") assert.equal(s, null);
      else assert.ok(I.GROUPS.indexOf(s) > i, `${g} → ${s}`);
    }
    assert.ok(new Set(RS.map((r) => I.laterGroup("tineri", r))).size === 6, "any later group");
  });
  test("riders: the leader and the banner on a phone, three on a tablet, four (the piper) on wide screens", () => {
    assert.deepEqual([I.riderCount(390), I.riderCount(800), I.riderCount(1280)], [2, 3, 4]);
  });
});

describe("weather, phase and temperature", () => {
  test("the banner flutters, streams in wind, hangs wet in rain, is furled in a storm and in exceptional weather", () => {
    assert.deepEqual(I.bannerFrame(ctx("day", 0)), [0, 2]);
    assert.equal(I.bannerFrame(ctx("day", 0, { condition: "windy", family: "partly" })), 2);
    assert.equal(I.bannerFrame(ctx("day", 0, { condition: "windy-variant", family: "cloudy" })), 2);
    assert.equal(I.bannerFrame(ctx("day", 0, { family: "rain", condition: "rainy" })), 3);
    assert.equal(I.bannerFrame(ctx("day", 0, { family: "storm", condition: "lightning-rainy" })), 4);
    assert.equal(I.bannerFrame(ctx("day", 0, { family: "exceptional", condition: "exceptional" })), 4);
    assert.deepEqual([I.ribbonsOf(ctx("day", 0)), I.ribbonsOf(ctx("day", 0, { condition: "windy" })), I.ribbonsOf(ctx("day", 0, { family: "rain", condition: "rainy" }))], ["Hang", "Stream", "Wet"]);
  });
  test("the closing beat: the phase's own below 0.6, every other one reachable above (dawn and morning: only the saddling and the second group, there are no rocks or table yet); the shelter in a storm and exceptional weather", () => {
    for (const phase of PHASES) {
      const c = ctx("day", 0, { phase }), early = phase === "dawn" || phase === "morning";
      assert.equal(I.beatFor(c, 0), I.FAVOURED[phase], phase);
      assert.equal(I.beatFor(c, 0.59), I.FAVOURED[phase], phase);
      const above = new Set(RS.filter((r) => r >= 0.6).map((r) => I.beatFor(c, r)));
      assert.deepEqual([...above].sort(), (early ? I.EARLY : I.BEATS).filter((b) => b !== I.FAVOURED[phase]).sort(), phase);
      if (early) for (const r of RS) assert.ok(I.EARLY.includes(I.beatFor(c, r)), `${phase} ${r}: no beat that needs the rocks or the table`);
      for (const f of ["storm", "exceptional"]) for (const r of RS) assert.equal(I.beatFor(ctx("day", 0, { phase, family: f, condition: FAMILIES[f] }), r), "shelter");
    }
    assert.deepEqual(I.FAVOURED, { night: "rest", dawn: "saddle", morning: "second", afternoon: "hora", dusk: "feast" });
  });
  test("the toss: three tosses rising, three claps on the last; lower in rain and at night; two in a storm (then the blanket over their heads); one low in exceptional weather", () => {
    const p = I.tossPlan(ctx("lead", 0));
    assert.deepEqual([p.heights, p.claps, p.cover], [[18, 30, 44], [1, 1, 3], false]);
    const rain = I.tossPlan(ctx("lead", 0, { family: "rain", condition: "rainy" }));
    assert.ok(rain.heights.every((h, i) => h < p.heights[i]), "one step lower");
    assert.ok(Math.max(...I.tossPlan(ctx("lead", 0, { phase: "night" })).heights) < 44);
    const storm = I.tossPlan(ctx("lead", 0, { family: "storm", condition: "lightning-rainy" }));
    assert.deepEqual([storm.heights.length, storm.cover, storm.claps.at(-1)], [2, true, 3]);
    assert.deepEqual(I.tossPlan(ctx("lead", 0, { family: "exceptional", condition: "exceptional" })).heights, [18]);
    assert.equal(I.tossPlan(ctx("lead", 0, { phase: "dusk" })).lanterns, true);
    assert.deepEqual(I.tossPlan(ctx("lead", 0, { phase: "dusk" })).heights, [18, 30, 44], "dusk: full heights (the real toss is in the evening)");
    assert.equal(I.tossPlan(ctx("lead", 0, { band: "freezing" })).stamp, true);
  });
  test("the throw: none in a storm or exceptional weather; lower in fog; one when hot; usually two, the second higher; the drop only in a frost", () => {
    for (const f of ["storm", "exceptional"]) assert.deepEqual(I.throwPlan(ctx("day", 0, { family: f, condition: FAMILIES[f] }), 0.5).throws, []);
    for (const r of RS) {
      const t = I.throwPlan(ctx("day", 0), r);
      assert.equal(t.throws.length, 2);
      assert.ok(t.throws[1].h > t.throws[0].h);
      assert.ok(t.throws.every((x) => [1, 2].includes(x.turns) && !x.drop), "whole turns: it comes down head up");
      assert.ok(I.throwPlan(ctx("day", 0, { family: "fog", condition: "fog" }), r).throws.every((x) => x.h <= 46));
      assert.equal(I.throwPlan(ctx("day", 0, { band: "hot" }), r).throws.length, 1);
      for (const band of ["cold", "cool", "mild", "warm", "hot"]) assert.ok(!I.throwPlan(ctx("day", 0, { band }), r).throws.some((x) => x.drop), band);
    }
    assert.ok(RS.some((r) => I.throwPlan(ctx("day", 0, { band: "freezing" }), r).throws.some((x) => x.drop)), "a frost: sometimes it lands by his boots");
    assert.equal(I.throwPlan(ctx("day", 0, { condition: "windy" }), 0.3).dx, 6);
  });
  test("decorations: the banner on Friday; the rocks and the table on Saturday; the gate at dawn and in the morning of the day (the church tower too at dawn), else the rocks and the table", () => {
    const f = I.decorPlan(ctx("lead", 0));
    assert.deepEqual([f.banner, f.rocks, f.table, f.gate, f.church], [true, null, null, false, false]);
    assert.equal(I.decorPlan(ctx("lead", 1, { phase: "dawn" })).church, false, "no church before the day");
    const s = I.decorPlan(ctx("lead", 1));
    assert.deepEqual([s.rocks, s.table, s.cloth], [1, 0, true]);
    assert.equal(I.decorPlan(ctx("lead", 1, { family: "rain", condition: "rainy" })).cloth, false, "the cloth is not laid in the rain");
    assert.equal(I.decorPlan(ctx("lead", 1, { phase: "dusk" })).plant, true, "dusk: the banner is always planted");
    for (const phase of PHASES) {
      const d = I.decorPlan(ctx("day", 0, { phase })), gate = phase === "dawn" || phase === "morning";
      assert.equal(d.gate, gate, phase);
      assert.equal(d.church, phase === "dawn", `${phase}: the church tower where they gather, at dawn only`);
      assert.equal(d.rocks != null && d.table != null, !gate, phase);
      assert.equal(d.lantern, phase === "night" || phase === "dusk", phase);
    }
    assert.equal(I.decorPlan(ctx("day", 0)).table, 2, "laid");
    assert.equal(I.decorPlan(ctx("day", 0, { phase: "night" })).table, 3, "after the feast");
    for (const f2 of ["rain", "storm", "exceptional"]) assert.equal(I.decorPlan(ctx("day", 0, { family: f2, condition: FAMILIES[f2] })).table, 4, `covered: ${f2}`);
    assert.equal(I.decorPlan(ctx("day", 0, { family: "fog", condition: "fog" })).lantern, true, "a lantern in fog");
    assert.equal(I.decorPlan(ctx("day", 0, { family: "snow", condition: "snowy" })).rocks, 2);
    assert.equal(I.decorPlan(ctx("day", 0, { family: "cloudy", condition: "cloudy" })).rocks, 0);
    assert.equal(I.decorPlan(ctx("day", 0, { band: "hot" })).bucket, true);
  });
  test("every condition, band and phase gives a plan on every day", () => {
    for (const [part, i] of BEATS) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of PHASES) {
      const c = ctx(part, i, { family, condition, band, phase }), at = `${part}:${i} ${family} ${band} ${phase}`;
      const d = I.decorPlan(c);
      if (part === "lead" && i === 0) assert.ok(I.tossPlan(c).heights.length >= 1, at);
      else if (part === "lead") assert.ok(d.rocks != null && d.table != null, at);
      else assert.ok(d.gate || d.table != null, at);
      assert.ok(["rest", "saddle", "second", "hora", "feast", "shelter"].includes(I.beatFor(c, 0.7)), at);
    }
  });
});

describe("days with only some phases (polar day and night, no dawn): nothing waits for a phase", () => {
  test("no part waits for a phase; each phase has its own scene, and every beat it can draw has what it needs", () => {
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    const needs = { rest: "rocks", hora: "rocks", feast: "table", saddle: null, second: null, shelter: "table" };
    for (const list of [["night"], ["morning", "afternoon"], ["night", "dawn", "dusk", "night"], ["dawn", "morning", "afternoon", "dusk"]]) {
      for (const phase of list) {
        const d = I.decorPlan(ctx("day", 0, { phase }));
        assert.ok(d.gate || d.rocks != null, phase);
        for (const r of RS) {
          const b = I.beatFor(ctx("day", 0, { phase }), r), need = needs[b];
          assert.ok(!need || d[need] != null, `${phase} ${r}: ${b} without the ${need}`);
        }
      }
    }
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("every frame of every sprite the same size; only palette colours", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [w, h] = size(d.frames);
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, `${name}: ${r}`); for (const ch of r) assert.ok(ch === "." || ch in I.JB_PAL, `${name}: ${ch}`); }
      }
    }
  });
  test("riders: six frames of 22 × 22 for every group; the seven heads differ from each other in rows 0–3", () => {
    const heads = new Set();
    for (const g of I.GROUPS) {
      assert.equal(I.RIDER[g].length, 6, g);
      assert.deepEqual(size(I.RIDER[g]), [22, 22], g);
      heads.add(I.RIDER[g][0].slice(0, 4).join("\n").replace(/[^.]/g, "#") + (g === "batrani" ? "" : g === "tineri" ? "+ribbons" : ""));
    }
    assert.equal(heads.size, 7, "silhouettes (the Tineri: the Bătrâni's hat with ribbons)");
    for (const g of I.GROUPS) for (const c of I.COAT_IDS) {
      assert.equal(I.ART[`m_${g}_${c}`].frames.length, 6, `${g} ${c}`);
      assert.deepEqual(size(I.ART[`m_${g}_${c}`].frames), [22, 22]);
    }
    assert.ok(I.ART.ribbonsHang.frames[0].join("").includes("r") && I.ART.ribbonsHang.frames[0].join("").includes("y") && I.ART.ribbonsHang.frames[0].join("").includes("u"), "tricolour ribbon tails");
  });
  test("the piper's note keeps clear pixels between its flag and its head under the outline", () => {
    const n = I.ART.note.frames[0], W = n[0].length + 2, H = n.length + 2;
    const at = (x, y) => y > 0 && y < H - 1 && x > 0 && x < W - 1 && n[y - 1][x - 1] !== ".";
    const inked = (x, y) => [-1, 0, 1].some((dy) => [-1, 0, 1].some((dx) => at(x + dx, y + dy)));
    // the right half, from below the flag's top to above the head's foot
    const open = [];
    for (let y = 2; y < H - 3; y++) if ([W - 4, W - 3].every((x) => !inked(x, y))) open.push(y);
    assert.ok(n.length >= 9 && open.length >= 1, `clear rows ${open}`);
  });
  test("the bow is bent: the head at least 3 art pixels lower than standing", () => {
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(top(I.JUNE[9]) - top(I.JUNE[0]) >= 3);
  });
  test("overlays sit on the horse's outlined grid (24 × 24, six frames, no outline of their own)", () => {
    for (const k of ["cloak", "ribbonsHang", "ribbonsStream", "ribbonsWet", "leader", "pipe", ...I.GROUPS.map((g) => `snow_${g}`)]) {
      assert.equal(I.ART[k].ring, false, k);
      assert.equal(I.ART[k].frames.length, 6, k);
      assert.deepEqual(size(I.ART[k].frames), [24, 24], k);
    }
  });
  test("people: a young man 14 × 20 with ten frames, in the air 14 × 14, a dancer 12 × 20; the blanket, the mace, the broom", () => {
    assert.deepEqual([size(I.JUNE), I.JUNE.length], [[14, 20], 10]);
    assert.deepEqual([size(I.JUNE_AIR), I.JUNE_AIR.length], [[14, 14], 3]);
    assert.deepEqual([size(I.DANCER), I.DANCER.length], [[12, 20], 3]);
    assert.deepEqual([size(I.BLANKET), I.BLANKET.length], [[26, 6], 3]);
    assert.notDeepEqual(I.BLANKET[0], I.BLANKET[1], "slack and taut");
    assert.deepEqual(size([I.MACE]), [5, 9]);
    assert.ok(I.MACE.join("").includes("m") && I.MACE.join("").includes("b"));
    for (const k of ["stand", "jump", "slip", "throw", "high", "low", "bow"]) assert.ok(I.FR[k] < I.JUNE.length, k);
  });
  test("banners: one field with a border, never bands; five frames; the Tineri's red and blue", () => {
    for (const g of I.GROUPS) {
      const f = I.ART[`banner_${g}`].frames;
      assert.equal(f.length, 5);
      assert.deepEqual(size(f), [11, 18]);
    }
    const t = I.ART.banner_tineri.frames[0].join("");
    assert.ok(t.includes("r") && t.includes("u"));
    for (const f of I.BANNER_T) assert.ok(!f.some((r) => /C{2,}B+C{2,}/.test(r)), "no stripe across the field");
  });
  test("scenery: the rocks 28 × 18 (bare, flowers, snow), the table 30 × 14 (five stages), the gate 20 × 20, no cross anywhere", () => {
    assert.deepEqual([size(I.ROCKS), I.ROCKS.length], [[28, 18], 3]);
    assert.ok(I.ROCKS[1].join("").includes("y") && I.ROCKS[2].join("").includes("n"));
    assert.deepEqual([size(I.TABLE), I.TABLE.length], [[30, 14], 5]);
    assert.ok(I.TABLE[2].join("").includes("y") && I.TABLE[2].join("").includes("c"), "pies and a jug");
    assert.deepEqual(size([I.GATE]), [20, 20]);
    assert.ok(!I.GATE.join("").includes("y"), "no gilt, no arms");
    // a cross: a pixel with the same colour above, below, left and right of it and nothing on its diagonals
    const cross = (f) => f.some((r, y) => [...r].some((ch, x) => ch !== "." && y > 0 && y < f.length - 1 && [r[x - 1], r[x + 1], f[y - 1][x], f[y + 1][x]].every((q) => q === ch)
      && [f[y - 1][x - 1], f[y - 1][x + 1], f[y + 1][x - 1], f[y + 1][x + 1]].every((q) => q === "." || q === undefined)));
    for (const [name, frames] of [["gate", [I.GATE]], ["rocks", I.ROCKS], ["table", I.TABLE], ["mace", [I.MACE]], ...I.GROUPS.map((g) => [`banner_${g}`, I.ART[`banner_${g}`].frames])]) {
      frames.forEach((f, k) => assert.equal(cross(f), false, `${name} ${k}`));
    }
  });
  test("the church at dawn: a building outline (walls, roofs, openings) with the small plain cross on its tower, a tower taller than a rider", () => {
    assert.deepEqual(size([I.CHURCH]), [19, 37]);
    assert.ok(/^[.UVKC]+$/.test(I.CHURCH.join("")), "walls, roofs, openings and the cross only");
    assert.equal(I.CHURCH.join("").split("C").length - 1, 5, "a small plain cross");
    assert.ok(I.CHURCH.slice(0, 3).join("").replace(/\./g, "").split("").every((c) => c === "C"), "on top of the tower only");
    assert.ok(I.CHURCH.slice(3).every((r) => !r.includes("C")), "nowhere else");
    assert.ok(I.CHURCH.length > 22 + 4, "the tower stands over the riders (22 px)");
    const top = I.CHURCH.findIndex((r) => r.includes("V")), nave = I.CHURCH.findIndex((r) => r.slice(8).includes("V"));
    assert.ok(nave - top >= 12, "a tall tower over the nave");
    assert.equal(I.ART.church.pal, I.JB_PAL);
  });
});

describe("content", () => {
  test("the show's source names no clergy and nobody real (the church is a building outline only)", () => {
    const src = readFileSync(new URL("../../../src/seasons/junii-brasovului-ro.js", import.meta.url), "utf8");
    for (const w of ["preot", "priest", "biseric", "Toma", "Thomas", "troiț", "hymn", "Hristos"]) assert.ok(!src.includes(w), w);
  });
});
