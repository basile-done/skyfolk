// Le 1er mai (lily of the valley): one day on the calendar (1 May, no
// lead-up, no afterglow), the scene per phase, what the weather makes
// people do, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const S = T.season("premier-mai-fr");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", dark: false, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"], PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const RS = Array.from({ length: 64 }, (_, i) => i / 64);

describe("Le 1er mai on the calendar: 1 May only", () => {
  test("2027 to 2031: the day on 1 May; nothing on 30 April or 2 May", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 5, 1), ["premier-mai-fr", "day", 0], `${y}`);
      assert.equal(beat(y, 4, 30), null, `${y}`);
      assert.equal(beat(y, 5, 2), null, `${y}`);
    }
  });
  test("the facts: fixed(5, 1), no lead-up, no afterglow, France, nationwide, snow caps", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.date.how, T.DATE.fixed(5, 1).how);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Le 1er mai");
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
  });
  test("another main day on 1 May takes turns with it", () => {
    const other = T.makeSeason({ id: "stand-in-may", date: T.DATE.fixed(5, 1), play: async () => {} });
    const on = (m, d) => T.resolveAll(T.DAY.num(2029, m, d), [other, S]).map((b) => [b.id, b.part]);
    assert.deepEqual(on(5, 1), [["premier-mai-fr", "day"], ["stand-in-may", "day"]]);
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: "premier-mai-fr", preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], ["premier-mai-fr", "day"]);
  });
});

describe("the story", () => {
  test("the scene per phase: night home, dawn pick, morning and afternoon the stall, dusk the last sprig; a storm dashes in every phase", () => {
    const want = { night: "home", dawn: "pick", morning: "stall", afternoon: "stall", dusk: "last" };
    for (const phase of PHASES) {
      assert.equal(I.plan(ctx({ phase })).scene, want[phase], phase);
      assert.equal(I.plan(ctx({ phase, family: "storm", condition: "lightning-rainy" })).scene, "dash", phase);
    }
  });
  test("the bucket: full in the morning, half in the afternoon, one bunch at dusk; no stall at night, at dawn or in a storm", () => {
    const stall = (phase, x = {}) => I.plan(ctx({ phase, ...x })).stall;
    assert.deepEqual(PHASES.map((p) => stall(p)), [null, null, "full", "half", "last"]);
    for (const phase of PHASES) assert.equal(stall(phase, { family: "storm", condition: "lightning-rainy" }), null);
    assert.equal(I.bucketFrame(I.plan(ctx())), 0);
    assert.equal(I.bucketFrame(I.plan(ctx({ phase: "afternoon" }))), 1);
    assert.equal(I.bucketFrame(I.plan(ctx({ phase: "dusk" }))), 2);
    assert.equal(I.bucketFrame(I.plan(ctx({ family: "snow", condition: "snowy" }))), 4);
    assert.equal(I.bucketFrame(I.plan(ctx({ band: "freezing" }))), 5);
  });
  test("snow and frost on the bucket whatever is left in it: full, half and the last bunch", () => {
    const at = (phase, x) => I.bucketFrame(I.plan(ctx({ phase, ...x })));
    const snow = { family: "snow", condition: "snowy" }, frost = { band: "freezing" };
    assert.deepEqual(["morning", "afternoon", "dusk"].map((p) => at(p, snow)), [4, 6, 8]);
    assert.deepEqual(["morning", "afternoon", "dusk"].map((p) => at(p, frost)), [5, 7, 9]);
    const plain = [0, 1, 2], bells = (f) => (f.join("").match(/n/g) || []).length;
    [4, 6, 8].forEach((f, i) => assert.ok(bells(I.BUCKET[f]) > bells(I.BUCKET[plain[i]]), `snow on frame ${f}`));
    [5, 7, 9].forEach((f) => assert.ok(I.BUCKET[f].join("").includes("f"), `frost on frame ${f}`));
  });
  test("granny or papa; the child gives, except when the grown-up buys (afternoon only)", () => {
    const kinds = new Set(RS.map((r) => I.plan(ctx(), r).grown));
    assert.deepEqual([...kinds].sort(), ["granny", "papa"]);
    for (const phase of PHASES) for (const r of RS) {
      const p = I.plan(ctx({ phase }), r);
      if (p.swap) assert.equal(phase, "afternoon");
      assert.deepEqual([p.giver, p.receiver], p.swap ? [p.grown, "child"] : ["child", p.grown], `${phase} ${r}`);
      assert.equal(p.lapel, !p.swap && phase !== "night", `${phase} ${r}: the lapel when a grown-up gets it, not at night (it goes in water)`);
    }
    assert.ok(RS.some((r) => I.plan(ctx({ phase: "afternoon" }), r).swap), "sometimes in the afternoon");
    assert.ok(RS.some((r) => !I.plan(ctx({ phase: "afternoon" }), r).swap));
  });
  test("the sprig back to the seller: morning and afternoon only, about one in four, never in a storm or exceptional weather", () => {
    for (const phase of PHASES) for (const [family, condition] of Object.entries(FAMILIES)) for (const r of RS) {
      const p = I.plan(ctx({ phase, family, condition }), r);
      if (p.gift) {
        assert.ok(phase === "morning" || phase === "afternoon", phase);
        assert.ok(family !== "storm" && family !== "exceptional", family);
        assert.equal(p.swap, false);
      }
    }
    const n = RS.filter((r) => I.plan(ctx(), r).gift).length;
    assert.ok(n >= 10 && n <= 22, `${n} of 64`);
  });
  test("clumps at dawn on one or two cards; the glass at night", () => {
    const n = new Set(RS.map((r) => I.plan(ctx({ phase: "dawn" }), r).clumps));
    assert.deepEqual([...n].sort(), [1, 2]);
    for (const phase of PHASES) {
      assert.equal(I.plan(ctx({ phase })).glass, phase === "night");
      if (phase !== "dawn") assert.equal(I.plan(ctx({ phase })).clumps, 0);
    }
    assert.equal(I.plan(ctx({ phase: "night", family: "storm", condition: "lightning-rainy" })).glass, true, "the glass is reached in a storm too");
  });
});

describe("weather and temperature", () => {
  test("what people do: storm, exceptional, snow, rain, a freeze, heat, wind, in that order", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const wind of [false, true]) {
      const c = ctx({ family, condition: wind && (family === "partly" || family === "cloudy") ? "windy" : condition, band });
      const want = family === "storm" ? "dash" : family === "exceptional" ? "pass" : family === "snow" ? "snow" : family === "rain" ? "wet"
        : band === "freezing" ? "frost" : band === "hot" ? "sprinkle" : c.condition === "windy" ? "hold" : "none";
      assert.equal(I.wxOf(c), want, `${family} ${band} ${c.condition}`);
      assert.equal(I.plan(c).wx, want);
    }
    assert.equal(I.wxOf(ctx({ family: "partly", condition: "windy-variant" })), "hold");
  });
  test("the sprig: a drop in rain and storms, snow, frost, else fresh", () => {
    assert.equal(I.sprigFrame(ctx({ family: "rain", condition: "rainy" })), 1);
    assert.equal(I.sprigFrame(ctx({ family: "storm", condition: "lightning-rainy", band: "freezing" })), 1);
    assert.equal(I.sprigFrame(ctx({ family: "snow", condition: "snowy", band: "freezing" })), 2);
    assert.equal(I.sprigFrame(ctx({ band: "freezing" })), 3);
    assert.equal(I.sprigFrame(ctx()), 0);
  });
  test("the seller waits under the umbrella in rain, a hand on the bunches in wind, else sitting", () => {
    assert.equal(I.sellerIdle(I.plan(ctx({ family: "rain", condition: "rainy" }))), I.FR.seller.umbrella);
    assert.equal(I.sellerIdle(I.plan(ctx({ family: "partly", condition: "windy" }))), I.FR.seller.hold);
    assert.equal(I.sellerIdle(I.plan(ctx())), I.FR.seller.sit);
  });
  test("the receiver smells it in the mild, warm and hot bands, not in a dash or in passing", () => {
    for (const band of BANDS) assert.equal(I.plan(ctx({ band })).smell, ["mild", "warm", "hot"].includes(band), band);
    assert.equal(I.plan(ctx({ band: "warm", family: "storm", condition: "lightning-rainy" })).smell, false);
    assert.equal(I.plan(ctx({ band: "warm", family: "exceptional", condition: "exceptional" })).smell, false);
  });
  test("every family, band, phase and chance: a known scene, a child and a grown-up; the stall's fill comes from the phase alone", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of PHASES) for (const r of [0, 0.3, 0.7, 0.99]) {
      const p = I.plan(ctx({ family, condition, band, phase }), r), at = `${family} ${band} ${phase} ${r}`;
      assert.ok(["home", "pick", "stall", "last", "dash"].includes(p.scene), at);
      assert.deepEqual([p.giver, p.receiver].sort(), ["child", p.grown].sort(), at);
      if (p.scene === "stall" || p.scene === "last") assert.equal(p.stall, { morning: "full", afternoon: "half", dusk: "last" }[phase], at);
    }
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("sizes and frame counts", () => {
    assert.deepEqual(size(I.CHILD), [12, 18]);
    assert.equal(I.CHILD.length, 11);
    for (const f of [I.GRANNY, I.PAPA]) { assert.deepEqual(size(f), [14, 20]); assert.equal(f.length, 11); }
    assert.deepEqual(size(I.SPRIG), [6, 10]);
    assert.equal(I.SPRIG.length, 4);
    assert.deepEqual(size(I.SELLER), [18, 20]);
    assert.equal(I.SELLER.length, 8);
    assert.deepEqual(size(I.BUCKET), [12, 12]);
    assert.equal(I.BUCKET.length, 10);
    assert.deepEqual(size(I.CLUMP), [10, 11]);
    assert.equal(I.CLUMP.length, 4);
    assert.deepEqual(size(I.GLASS), [7, 13]);
    assert.equal(I.GLASS.length, 2);
    assert.deepEqual(size(I.BASKET), [8, 6]);
  });
  test("every frame of every sprite the same size; only palette colours", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [w, h] = size(d.frames);
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, name); for (const ch of r) assert.ok(ch === "." || ch in I.PM_PAL, `${name}: ${ch}`); }
      }
    }
  });
  test("the scent rises without an outline, a green curl with one white dot", () => {
    assert.equal(I.ART.scent.ring, false);
    assert.equal((I.SCENT.join("").match(/n/g) || []).length, 1);
    assert.ok(I.SCENT.join("").includes("E"));
  });
  test("the clumps: two leaves standing apart and the bells hanging clear of them; snow whitens the leaf tips only", () => {
    const f0 = I.CLUMP[0], stem = Math.max(...f0.map((r) => r.lastIndexOf("E")));
    for (const r of f0) assert.ok(!r.slice(0, stem + 1).includes("n"), "no bell over the leaves");
    assert.ok(f0.slice(1, 9).every((r) => r[2] === "."), "a gap between the two leaves");
    I.CLUMP[2].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== f0[y][x]) assert.equal(f0[y][x], "E", `snow only on a leaf, ${x},${y}`); }));
  });
  test("the bells are white with an outline: the sprig, the clumps, the bucket and the glass are ringed; the lapel overlay sits on a coat", () => {
    for (const n of ["sprigHand", "clump", "bucket", "glass", "child", "granny", "papa", "seller"]) assert.notEqual(I.ART[n].ring, false, n);
    for (const f of I.SPRIG) assert.ok(f.join("").includes("n") && f.join("").includes("j"), "white bells, greenish undersides");
    assert.ok(I.CLUMP[0].join("").includes("n") && !I.CLUMP[1].join("").includes("n"), "picked: no bells left");
    const bells = (f) => (f.join("").match(/n/g) || []).length;
    assert.ok(bells(I.BUCKET[0]) > bells(I.BUCKET[1]) && bells(I.BUCKET[1]) > bells(I.BUCKET[2]) && bells(I.BUCKET[3]) === 0, "full, half, one, empty");
    assert.ok(!I.GLASS[0].join("").includes("n") && I.GLASS[1].join("").includes("n"), "the sprig in the glass");
  });
  test("the overlays (snow, shades, lapel) sit on each figure's outlined grid, one per frame; the lapel has one mark per frame with the red bow", () => {
    for (const [base, strips] of [["child", ["childSnow", "childShades"]], ["granny", ["grannySnow", "grannyShades", "grannyLapel"]], ["papa", ["papaSnow", "papaShades", "papaLapel"]], ["seller", ["sellerGift"]]]) {
      const b = I.ART[base].frames;
      for (const s of strips) {
        const o = I.ART[s];
        assert.equal(o.ring, false, s);
        assert.equal(o.frames.length, b.length, s);
        assert.deepEqual(size(o.frames), [b[0][0].length + 2, b[0].length + 2], s);
      }
    }
    for (const s of ["grannyLapel", "papaLapel", "sellerGift"]) for (const f of I.ART[s].frames) {
      const j = f.join("");
      assert.equal((j.match(/R/g) || []).length, 3, `${s}: the bow and its tail`);
      assert.equal((j.match(/n/g) || []).length, 2, `${s}: two bells`);
    }
    // the mark sits on the coat, not on the white collar or shirt (the hand on it while pinning)
    for (const [n, coat] of [["granny", "L"], ["papa", "N"]]) I.ART[`${n}Lapel`].frames.forEach((f, i) => {
      f.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "n") assert.ok([coat, ...(i === I.FR.grown.pin ? ["s"] : [])].includes(I.ART[n].frames[i][y - 1][x - 1]), `${n} ${i}`); }));
    });
  });
  test("the hands: the sprig is held at a skin pixel on every frame", () => {
    for (const [kind, frames] of [["child", I.CHILD], ["granny", I.GRANNY], ["papa", I.PAPA]]) {
      assert.equal(I.HANDS[kind].length, frames.length, kind);
      I.HANDS[kind].forEach(([x, y], i) => assert.equal(frames[i][y][x], "s", `${kind} frame ${i}`));
    }
  });
  test("no coin, flag or banner: no yellow in the sprig, the bucket or the lapel mark", () => {
    for (const f of [...I.SPRIG, ...I.BUCKET, I.MARK]) assert.ok(!f.join("").includes("y"));
  });
});

describe("content", () => {
  test("the show's source carries no march, strike or slogan words", () => {
    const src = readFileSync(new URL("../../../src/seasons/premier-mai-fr.js", import.meta.url), "utf8").toLowerCase();
    for (const w of ["syndicat", "manif", "grève", "greve", "union", "strike", "slogan", "fist"]) assert.ok(!src.includes(w), w);
  });
});
