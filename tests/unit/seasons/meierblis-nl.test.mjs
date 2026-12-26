// Meierblis (Texel, 30 April, the 29th when the 30th is a Sunday, two
// lead-up days): the dates; one scene for each time of day; the stack's
// height over the lead-up and the trailer on its second afternoon; the
// lighting, the evening round the fire and, late, the red heap; a storm or
// strong wind keeping the stack unlit, and only a storm ending a burning
// one; what has burned not coming back; and the sprite rules (one size per
// sprite, no fire colour off the fire, the stack several times a person's height).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "meierblis-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d, list = [S]) => { const b = T.resolveDate(T.DAY.num(y, m, d), list); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, daysToDay: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, wet: 0, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}, st) => CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising, ...extra }), st));
const first = { part: "lead", daysToDay: 2, dayIndex: 0 }, second = { part: "lead", daysToDay: 1, dayIndex: 1 };
const eve = { phase: "night", rising: false };

describe("Meierblis on the calendar", () => {
  // the sample dates, with the two lead-up days before each
  const SAMPLES = { 2027: 30, 2028: 29, 2029: 30, 2030: 30, 2031: 30 };
  test("2027 to 2031: the sample dates, the two lead-up days, nothing before or after", () => {
    for (const [y, d] of Object.entries(SAMPLES)) {
      assert.equal(beat(+y, 4, d - 3), null, `${y}: three days before`);
      assert.deepEqual(beat(+y, 4, d - 2), [ID, "lead", 0], `${y}: the first lead-up day`);
      assert.deepEqual(beat(+y, 4, d - 1), [ID, "lead", 1], `${y}: the second`);
      assert.deepEqual(beat(+y, 4, d), [ID, "day", 0], `${y}: the day`);
      assert.equal(beat(+y, 4, d + 1), null, `${y}: the day after`);
    }
  });
  test("the facts: Noord-Holland, the Netherlands, its plural, two lead-up days, no afterglow, every phase", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["fixedMoved", 4, 30, 0, -1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.equal(S.parts.lead.phases, undefined);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Noord-Holland"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Meierblissen"]);
  });
  test("seasonal_preview picks the lead-up and the day", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story", () => {
  test("one scene for each time of day", () => {
    assert.deepEqual(cells(first).map(I.sequenceOf), ["quiet", "carry", "carry", "carry", "look", "look"]);
    assert.deepEqual(cells(second).map(I.sequenceOf), ["quiet", "carry", "carry", "trailer", "look", "look"]);
    assert.deepEqual(cells(second, { tipped: true }).map(I.sequenceOf)[3], "carry", "the trailer comes once");
    assert.deepEqual(cells().map(I.sequenceOf), ["quiet", "look", "look", "huts", "lighting", "lighting"]);
    assert.deepEqual(cells({}, { lit: true }).map(I.sequenceOf).slice(4), ["round", "round"]);
  });
  test("the stack grows: from low to half on the first day, on to full on the second, never back; full on the day", () => {
    assert.deepEqual(cells(first).map((p) => p.stage), [0, 0, 0, 0, 2, 2]);
    assert.deepEqual(cells(second).map((p) => p.stage), [2, 2, 2, 2, 3, 3]);
    assert.equal(I.plan(ctx({ ...first, phase: "morning" }), { stage: 1 }).stage, 1);
    assert.equal(I.plan(ctx({ ...first, phase: "morning" }), { stage: 2 }).grow, false);
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(I.plan(ctx({ ...second, phase })).grow, false, `${phase}: the second day waits for the trailer`);
    for (const p of cells()) assert.equal(p.stack, "full");
    assert.deepEqual([0, 1, 2, 3].map(I.stackName), ["s0", "s1", "s2", "full"]);
  });
  test("the trailer finds a stack that still lacks its load, also when the card was seen that morning", () => {
    const st = {}, seen = (phase) => { const p = I.plan(ctx({ ...second, phase }), st); if (p.grow) st.stage = p.stage + 1; return p; };
    seen("dawn"); seen("morning"); seen("morning");
    const p = seen("afternoon");
    assert.deepEqual([I.sequenceOf(p), p.stack], ["trailer", "s2"]);
    const after = I.plan(ctx({ ...second, phase: "afternoon" }), { stage: 3, tipped: true });
    assert.deepEqual([I.sequenceOf(after), after.stack, after.grow], ["carry", "full", false]);
  });
  test("the children: a hut in the afternoon, then their own fire once the stack is lit, never before", () => {
    assert.deepEqual(cells().map((p) => p.kid), ["none", "none", "none", "hut1", "none", "none"]);
    assert.equal(I.plan(ctx(), { hut: true }).kid, "hut2");
    assert.equal(I.plan(ctx(eve), { lit: true }).kid, "fire");
    for (const p of [...cells(first), ...cells(second)]) assert.equal(p.kid, "none");
  });
  test("the stack burns on turn after turn, at dusk however long; it sinks at the end of a turn late in the dark, and stays a red heap", () => {
    const at = (st, phase = "night") => I.plan(ctx({ ...eve, phase }), { lit: true, ...st });
    for (const potato of [false, true]) for (const phase of ["dusk", "night"]) assert.deepEqual([at({ potato }, phase).stack, at({ potato }, phase).kid, at({ potato }, phase).sink], ["flames", "fire", false], `${phase} ${potato}`);
    assert.equal(at({ old: true }, "dusk").sink, false, "never at dusk");
    assert.deepEqual([at({ old: true }).sink, at({ old: true }).stack], [true, "flames"], "burning until that turn ends");
    const down = at({ old: true, down: true });
    assert.deepEqual([down.scene, down.stack, down.kid, down.sink, down.roast], ["round", "heap", "embers", false, false]);
    assert.ok(I.SINK_AFTER >= 36e5, "an hour of the dark at least");
  });
  test("the children's fire is fed again between the potatoes", () => {
    const at = (potato) => I.plan(ctx(eve), { lit: true, potato });
    assert.deepEqual([undefined, true, false].map((v) => at(v).roast), [true, false, true]);
    assert.ok([undefined, true, false].every((v) => at(v).kid === "fire"));
  });
  test("what has burned does not come back: a heap after a storm, and seen again by day; rain brings nothing down", () => {
    for (const phase of ["dusk", "night"]) for (const f of Object.keys(FAMILIES)) {
      const p = I.plan(ctx({ ...eve, phase, family: f, condition: FAMILIES[f] }), { lit: true, down: true });
      assert.deepEqual([p.stack, p.kid], ["heap", "embers"], `${phase} ${f}`);
    }
    for (const phase of ["morning", "afternoon"]) {
      const p = I.plan(ctx({ phase }), { lit: true });
      assert.deepEqual([p.scene, p.stack, p.kid], ["look", "heap", "none"], phase);
    }
  });
  test("in a storm or wild weather nobody builds or carries wood by day: two stand by and go home, the hut left as it is", () => {
    for (const f of ["storm", "exceptional"]) for (const phase of ["dawn", "morning", "afternoon"]) {
      const w = { family: f, condition: FAMILIES[f], phase };
      for (const part of [first, second, {}]) assert.equal(I.sequenceOf(I.plan(ctx({ ...part, ...w }))), "held", `${f} ${phase}`);
      if (phase === "afternoon") assert.deepEqual([{}, { hut: true }].map((st) => I.plan(ctx(w), st).kid), ["none", "hut2"]);
    }
  });
  test("a storm, strong wind or wild weather keeps the stack unlit; a lit one sinks in a storm, and burns on in plain wind", () => {
    const rough = [{ family: "storm", condition: "lightning-rainy" }, { family: "exceptional", condition: "exceptional" }, { family: "clear", condition: "windy" }, { family: "cloudy", condition: "windy-variant" }];
    for (const w of rough) for (const phase of ["dusk", "night"]) {
      const p = I.plan(ctx({ ...eve, ...w, phase }));
      assert.deepEqual([p.scene, p.opener, p.stack, p.kid], ["held", undefined, "full", "none"], w.condition);
      const lit = I.plan(ctx({ ...eve, ...w, phase }), { lit: true });
      const wild = w.family === "storm" || w.family === "exceptional";
      assert.deepEqual([lit.scene, lit.stack, lit.kid, lit.down, lit.more], wild ? ["held", "heap", "embers", true, false] : ["round", "flames", "fire", false, false], w.condition);
    }
    for (const f of ["clear", "partly", "cloudy", "rain", "snow", "fog"]) assert.equal(I.plan(ctx({ ...eve, family: f, condition: FAMILIES[f] })).opener, "lighting", f);
  });
  test("rain: a slow lighting and a lower fire; fog: a wider glow; a fine evening, cold or warm, brings one more", () => {
    const rain = I.plan(ctx({ ...eve, family: "rain", condition: "rainy" }), { lit: true });
    assert.deepEqual([rain.slow, rain.stack], [true, "low"]);
    assert.equal(I.plan(ctx(eve)).slow, false);
    assert.ok(I.plan(ctx({ ...eve, family: "fog", condition: "fog" })).glow > I.plan(ctx(eve)).glow);
    for (const w of [{}, { family: "partly", condition: "partlycloudy" }]) for (const band of ["cold", "cool", "mild", "warm"]) assert.equal(I.plan(ctx({ ...eve, ...w, band })).more, true, band);
    assert.equal(I.plan(ctx({ ...eve, band: "freezing" })).more, false);
    assert.equal(I.plan(ctx({ ...eve, family: "cloudy", condition: "cloudy" })).more, false);
    assert.equal(I.plan(ctx({ ...eve, family: "rain", condition: "rainy" })).more, false);
  });
  test("every weather, band and time of day has a written scene and a stack state", () => {
    for (const part of [first, second, {}]) for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const st of [{}, { stage: 3, tipped: true, hut: true, lit: true, potato: true }, { lit: true, old: true }, { lit: true, down: true }]) for (const p of cells({ ...part, family: f, condition: cond, band }, st)) {
      assert.ok(I.SCENES[I.sequenceOf(p)], `${f} ${band}`);
      assert.ok(I.STATES[p.stack] != null, `${f} ${band}: ${p.stack}`);
    }
  });
});

describe("the pictures", () => {
  const FR = (name) => I.ART[name].frames;
  test("every sprite keeps one size across its frames, and only palette colours", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const [w, h] = [a.frames[0][0].length, a.frames[0].length];
      for (const f of a.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, name); for (const c of r) assert.ok(c === "." || c in I.MB_PAL, `${name}: ${c}`); }
      }
    }
  });
  test("the full stack is several times a person's height, the children's fire knee-high", () => {
    const rows = (f) => f.filter((r) => /[^.]/.test(r)).length;
    const adult = rows(FR("mem")[6]), child = rows(FR("kind")[6]);
    assert.ok(rows(FR("stack")[3]) >= adult * 3, `${rows(FR("stack")[3])} against ${adult}`);
    for (const f of FR("small")) assert.ok(rows(f) <= child * 0.7, `${rows(f)} against ${child}`);
  });
  test("only the fires hold fire colours: the unlit stack, the hut and the people none", () => {
    const lit = (f) => /[EF]/.test(f.join(""));
    assert.deepEqual(FR("stack").map(lit), [false, false, false, false, true, true, true, true, true, true]);
    for (const n of ["hut", "bundle", "pallet", "potato", "trailer", "village", "grass", ...Object.keys(I.PEOPLE)]) assert.ok(!FR(n).some(lit), n);
  });
  test("in rain the stack still stands, with fewer flames that lick out past the wood", () => {
    const fs = FR("stack"), low = fs[I.STATES.low], full = fs[I.STATES.full];
    const top = (f, re) => f.findIndex((r) => re.test(r)), lit = (f) => f.join("").replace(/[^EF]/g, "").length;
    assert.ok(top(low, /[ckat]/) <= I.TOPS[3] + 1, "as high as before");
    assert.ok(lit(low) < lit(fs[5]) * 0.9, `${lit(low)} against ${lit(fs[5])}`);
    let out = 0;
    low.forEach((r, y) => [...r].forEach((c, x) => { if (/[EF]/.test(c) && full[y][x] === ".") out++; }));
    assert.ok(out >= 12, `past the wood: ${out}`);
  });
  test("the burning frames differ only a little from one another, so the fire stands steady", () => {
    const fs = FR("stack"), all = fs[5].join("").replace(/\./g, "").length;
    for (const k of [6, 7]) {
      let diff = 0;
      fs[5].forEach((r, y) => [...r].forEach((c, x) => { if ((fs[k][y][x] === ".") !== (c === ".")) diff++; }));
      assert.ok(diff / all < 0.2, `${k}: ${diff} of ${all}`);
    }
  });
});
