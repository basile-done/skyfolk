// Sainte-Catherine: 25 November with the day before, the scene for every
// phase, the frost rule for the young tree, the weather's effect on the hat,
// and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("sainte-catherine-fr");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 11, phase: "morning", rising: true, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = { freezing: -4, cold: 5, cool: 12, mild: 20, warm: 27, hot: 34 };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Sainte-Catherine on the calendar: 25 November, with the day before", () => {
  test("2027 to 2031: the day before on 24, the day on 25, nothing on 23 or 26", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 11, 24), ["sainte-catherine-fr", "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 11, 25), ["sainte-catherine-fr", "day", 0], `${y}`);
      assert.equal(beat(y, 11, 23), null, `${y}`);
      assert.equal(beat(y, 11, 26), null, `${y}`);
    }
  });
  test("the facts: fixed(11, 25), one day ahead, no afterglow, France, nationwide, the other names", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.date.how, T.DATE.fixed(11, 25).how);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Sainte-Catherine");
  });
  test("seasonal_preview picks each part", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ seasonal_preview: `sainte-catherine-fr:${part}`, preview: { date: "2026-12-01" } }));
      assert.deepEqual([b.id, b.part], ["sainte-catherine-fr", part]);
    }
  });
});

describe("the story", () => {
  test("a scene for every phase on both days, the small hours included", () => {
    const of = (part) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ part, phase, rising })));
    assert.deepEqual(of("lead"), ["rest", "setout", "make", "make", "finish", "finish"]);
    assert.deepEqual(of("day"), ["wait", "early", "crown", "plant", "evening", "evening"]);
    for (const k of [...of("lead"), ...of("day")]) assert.ok(I.SCENES.includes(k), k);
  });
  test("morning: the hat is set on her head until that has been seen, then never again that day, in any pass, weather or window", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.plan(ctx(), n).crowning), [true, true, true, true], "not seen yet: a pass cut short comes again");
    for (const wx of [{}, { family: "rain", condition: "rainy" }, { condition: "windy" }, { family: "snow", condition: "snowy", temperature: -2 }]) for (const phase of CELLS.map((c) => c[0])) for (const n of [0, 1, 2, 3]) {
      assert.equal(I.plan(ctx({ ...wx, phase }), n, { worn: true }).crowning, false, `${phase} ${n}`);
    }
    // something else on every other pass: her friends round her, a walk
    assert.deepEqual([0, 1, 2, 3].map((n) => I.plan(ctx(), n, { worn: true }).round), [true, false, true, false]);
  });
  test("flowers: one bunch a day, in calm, dry weather only", () => {
    const f = (wx, seen) => I.plan(ctx(wx), 0, seen).flowers;
    assert.deepEqual([f({}), f({}, { flowers: true })], [true, false]);
    for (const wx of [{ family: "rain", condition: "rainy" }, { family: "rain", condition: "snowy-rainy" }, { family: "snow", condition: "snowy" }, { condition: "windy" }, { family: "storm", condition: "lightning" }]) assert.equal(f(wx), false, wx.condition);
  });
  test("the lights of a room by dusk and night only, a lantern outside in fog too", () => {
    const at = (phase, family = "clear") => { const p = I.plan(ctx({ phase, family, condition: FAMILIES[family], rising: false })); return [p.room, p.lamp]; };
    assert.deepEqual([at("morning", "fog"), at("afternoon"), at("dusk"), at("night")], [[false, true], [false, false], [true, true], [true, true]]);
  });
  test("the day before: friends round the table by day, a cat by it in the small hours", () => {
    const at = (phase, rising) => I.plan(ctx({ part: "lead", phase, rising })).table;
    assert.equal(at("night", true).cat, true);
    assert.equal(at("night", true).friends, false);
    assert.equal(at("dawn", true).friends, false);
    for (const [phase, rising] of CELLS.slice(2)) assert.deepEqual([at(phase, rising).friends, at(phase, rising).cat], [true, false], phase);
    assert.equal(I.plan(ctx()).table, null);
  });
  test("the hat only ever grows: over the passes, from phase to phase, from window to window; the bird comes last", () => {
    for (const passes of [1, 2, 5]) {
      let seen = {}, last = 0;
      for (const [phase, rising] of CELLS) for (let n = 0; n < passes; n++) {
        const { stage, next } = I.plan(ctx({ part: "lead", phase, rising }), n % 3, seen).table;
        assert.ok(stage >= last && next >= stage && next < I.HAT_STAGES.length, `${phase} ${n}: ${last} ${stage} ${next}`);
        seen = { ...seen, stage: next };
        last = next;
      }
      assert.equal(last, 4, "finished by the night");
    }
    const alone = (phase, rising) => { const t = I.plan(ctx({ part: "lead", phase, rising })).table; return [t.stage, t.next]; };
    assert.deepEqual(CELLS.map((c) => alone(...c)), [[0, 0], [0, 0], [0, 1], [1, 2], [3, 4], [3, 4]], "each phase on its own");
  });
  test("what is brought: onto the hat while it grows in that phase, then into the basket, and with the basket full only a look", () => {
    let seen = {};
    const got = [];
    for (let n = 0; n < 6; n++) {
      const t = I.plan(ctx({ part: "lead" }), n, seen).table;
      got.push(t.brings);
      seen = { stage: t.next, pile: t.pile + (t.brings === "basket" ? 1 : 0) };
    }
    assert.deepEqual(got, ["trim", "basket", "basket", "basket", "look", "look"]);
    assert.equal(I.ART.basket.frames.length, 4, "a picture for each");
    assert.equal(I.plan(ctx({ part: "lead", phase: "afternoon" }), 0, seen).table.brings, "trim");
  });
  test("whoever brings things to the table is not one of the two standing at it", () => {
    for (const [phase, rising] of CELLS) for (const n of [0, 1, 2, 3]) {
      const p = I.plan(ctx({ part: "lead", phase, rising }), n);
      if (p.table.friends) assert.ok(!["friendA", "friendC"].includes(p.bringer), `${phase} ${n}`);
      assert.ok(p.bringer in I.ART, p.bringer);
    }
  });
  test("the tree: planted on a mild grey afternoon, standing in the ground at dusk and night", () => {
    const p = I.plan(ctx({ family: "cloudy", condition: "cloudy", phase: "afternoon", rising: false }));
    assert.deepEqual([p.planting, p.planted, p.bed, p.porch.sapling], [true, false, 0, true]);
    for (const phase of ["dusk", "night"]) {
      const q = I.plan(ctx({ phase, rising: false }));
      assert.deepEqual([q.planted, q.bed, q.porch.sapling], [true, 4, false], phase);
    }
  });
  const COLD = [
    ["snow", { family: "snow", condition: "snowy", band: "cold", temperature: 1 }],
    ["sleet", { family: "rain", condition: "snowy-rainy", band: "cold", temperature: 2 }],
    ["a freeze without snow", { family: "clear", condition: "sunny", band: "freezing", temperature: -4 }],
    ["0 degrees", { band: "cold", temperature: 0 }],
    ["the freezing band, no temperature known", { band: "freezing", temperature: NaN, feelsLike: NaN }],
    ["the freezing band forced over mild air", { band: "freezing", temperature: 9, feelsLike: 8 }],
  ];
  test("frost or snow: no planting in any phase; the tree waits by the door, the spade against the wall", () => {
    for (const [name, wx] of COLD) {
      assert.equal(I.frostOf(ctx(wx)), true, name);
      for (const [phase, rising] of CELLS) {
        const p = I.plan(ctx({ ...wx, phase, rising }));
        assert.deepEqual([p.planting, p.planted, p.bed, p.porch.sapling, p.porch.spade], [false, false, null, true, true], `${name} ${phase}`);
      }
    }
    // the card gives NaN for a weather entity without a temperature
    assert.equal(I.frostOf(ctx({ temperature: NaN })), false);
    assert.equal(I.frostOf(ctx({ band: "cold", temperature: 1 })), false);
  });
  test("a wind that only makes it feel freezing does not stop the planting", () => {
    const p = I.plan(ctx({ condition: "windy", family: "partly", band: "freezing", temperature: 3, feelsLike: -1, phase: "afternoon", rising: false }));
    assert.deepEqual([p.frost, p.planting], [false, true]);
  });
  test("once planted that day, the tree stays in the ground in every weather and is not planted again", () => {
    for (const [name, wx] of [...COLD, ["mild", {}], ["rain", { family: "rain", condition: "rainy" }]]) for (const phase of ["afternoon", "dusk", "night"]) for (const n of [0, 1, 2]) {
      const p = I.plan(ctx({ ...wx, phase, rising: false }), n, { planted: true, trodden: true });
      assert.deepEqual([p.planting, p.planted, p.bed, p.porch.sapling], [false, true, 4, false], `${name} ${phase}`);
    }
    const loose = I.plan(ctx({ phase: "afternoon", rising: false }), 1, { planted: true });
    assert.deepEqual([loose.planting, loose.bed], [false, 3], "in the ground, not yet trodden down");
  });
  test("kept by the door by a frost, it is still there when the evening turns mild", () => {
    const p = I.plan(ctx({ phase: "dusk", rising: false }), 0, { waited: true });
    assert.deepEqual([p.planted, p.bed, p.porch.sapling], [false, null, true]);
    assert.equal(I.plan(ctx({ phase: "afternoon", rising: false }), 0, { waited: true }).planting, true, "a thaw in the afternoon: it is planted after all");
  });
  test("rain: the planting goes ahead and the hat has its umbrella; wind and storms: both hands on the hat", () => {
    const rain = I.plan(ctx({ family: "rain", condition: "rainy", phase: "afternoon", rising: false }));
    assert.deepEqual([rain.planting, rain.brolly, rain.hands], [true, true, false]);
    for (const wx of [{ family: "partly", condition: "windy" }, { family: "storm", condition: "lightning-rainy" }]) {
      const p = I.plan(ctx(wx));
      assert.deepEqual([p.hands, p.brolly], [true, false], wx.condition);
    }
    const calm = I.plan(ctx());
    assert.deepEqual([calm.hands, calm.brolly, calm.flowers], [false, false, true]);
    assert.deepEqual([rain.flowers, I.plan(ctx({ condition: "windy" })).flowers], [false, false], "no hand free for flowers");
  });
  test("every family, band, phase and pass gives a known scene", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const [band, temperature] of Object.entries(BANDS))
      for (const [phase, rising] of CELLS) for (const part of ["lead", "day"]) for (const n of [0, 1]) {
        const p = I.plan(ctx({ family, condition, band, temperature, phase, rising, part }), n);
        assert.ok(I.SCENES.includes(p.scene), p.scene);
        assert.equal(p.planting && p.frost, false);
      }
  });
});

describe("what the measure of a card leaves out", () => {
  // the ink above a card 400 px wide, its top at 200
  const faces = (...ink) => I.facesOf({ left: 0, width: 400, top: 200, ink: ink.map(([l, t, w, h, k = 1]) => ({ l, t, r: l + w, b: t + h, k })) });
  const over = (list, x, y) => list.some((q) => q.k === 1 && x > q.l && x < q.r && y > q.t && y < q.b);
  test("three icons evenly spaced on a line are buttons: between them is no blank spot", () => {
    const f = faces([60, 160, 20, 20], [180, 160, 20, 20], [300, 160, 20, 20]);
    for (const x of [15, 130, 250, 365]) assert.ok(over(f, x, 170), `${x}`);
  });
  test("tiles in a row, an icon and a name each, leave the space beside the names blank", () => {
    const f = faces([10, 160, 24, 24], [50, 160, 50, 16], [140, 160, 24, 24], [180, 160, 50, 16], [270, 160, 24, 24], [310, 160, 50, 16]);
    assert.ok(![110, 125, 250].some((x) => over(f, x, 170)));
  });
  test("a bar with a knob on its end is a slider: the rest of its track counts; a bar alone does not go on", () => {
    assert.ok(over(faces([40, 170, 100, 4], [134, 166, 12, 12]), 300, 172));
    assert.ok(!over(faces([40, 170, 100, 4]), 300, 172));
  });
  test("nothing measured: nothing added", () => assert.deepEqual([I.facesOf({ left: 0, width: 400, top: 200, ink: null }), faces()], [[], []]));
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("every frame of a sprite the same size, in palette colours only", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [w, h] = size(d.frames);
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, name); for (const ch of r) assert.ok(ch === "." || ch in I.SC_PAL, `${name}: ${ch}`); }
      }
    }
  });
  test("the hat is yellow and green and as tall as the rest of her", () => {
    const art = I.HAT.join("");
    assert.ok((art.match(/Y/g) || []).length > 60 && (art.match(/G/g) || []).length > 30);
    assert.deepEqual(size([I.HAT]), [22, 23]);
    assert.equal(I.HAT_STAGES.length, 5);
    assert.deepEqual(I.HAT_STAGES[4], I.HAT);
  });
  test("her sheets: a frame per pose, the same poses with and without the hat and the umbrella", () => {
    for (const k of ["wearerBare", "wearerHat", "wearerWind", "rainBare", "rainHat"]) assert.equal(I.ART[k].frames.length, I.WEARER_POSES.length, k);
    assert.deepEqual(size(I.ART.wearerHat.frames), [22, 33]);
    assert.deepEqual(size(I.ART.rainHat.frames), [22, 40]);
  });
  test("the friends' sheets and where their front hand is", () => {
    for (const k of ["friendA", "gardener", "friendC"]) {
      assert.equal(I.ART[k].frames.length, I.FRIEND_POSES.length, k);
      assert.deepEqual(size(I.ART[k].frames), [14, 19], k);
    }
    assert.equal(I.FRIEND_HAND.length, I.FRIEND_POSES.length);
  });
  test("the friends smile; only one frame is a laugh, kept for the hat's making", () => {
    // a laugh is a white open mouth: two white pixels under the red ones
    const laughs = (f) => f.some((r, y) => [...r].some((_, x) => r.slice(x, x + 2) === "dd" && f[y + 1] && f[y + 1].slice(x, x + 2) === "nn"));
    for (const k of ["friendA", "gardener", "friendC"]) assert.deepEqual(I.ART[k].frames.map((f, i) => (laughs(f) ? i : -1)).filter((i) => i >= 0), [I.FR.laugh], k);
    assert.deepEqual(I.FRIEND_POSES.map((p, i) => (p.laugh ? i : -1)).filter((i) => i >= 0), [I.FR.laugh]);
  });
  test("the dark glasses are on every frame of everyone who has them", () => {
    for (const [k, d] of Object.entries(I.ART)) if (/Shades$/.test(k)) d.frames.forEach((f, i) => assert.match(f.join(""), /[^.]/, `${k} ${i}`));
  });
  test("the ground: a bare patch, then a hole that grows, then the earth closed again", () => {
    const dark = I.BED.map((f) => f.slice(4).map((r) => r.slice(23, 33)).join("").split("z").length - 1);
    assert.ok(dark[0] < dark[1] && dark[1] < dark[2] && dark[3] < dark[1] && dark[4] < dark[1], dark.join(" "));
  });
  test("the roots are wrapped before planting, bare stem after", () => {
    assert.ok(I.SAPLING[0].join("").includes("T") && I.SAPLING[0].join("").includes("n"));
    assert.ok(!I.TREE[0].join("").includes("T"));
  });
});
