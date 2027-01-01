// Fruntimmersveckan: 19 to 24 July; which scene plays when; the almanac, the
// flowers, the barrel and the strokes; the weather's choices; the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "fruntimmersveckan-se";
const S = T.season(ID);
const I = S.internals;
const ctx = (day, phase, more) => ({ part: "day", dayIndex: day, family: "clear", condition: "sunny", band: "mild", temperature: 20, phase, rising: ["night", "dawn", "morning"].includes(phase), ...more });

describe("Fruntimmersveckan on the calendar", () => {
  test("19 to 24 July, 2027 to 2031", () => {
    for (let y = 2027; y <= 2031; y++) {
      const days = [];
      for (let n = T.DAY.num(y, 7, 1); n <= T.DAY.num(y, 7, 31); n++) {
        const [b] = T.resolveAll(n, [S]);
        if (b) days.push([T.DAY.ymd(n)[2], b.part, b.dayIndex]);
      }
      assert.deepEqual(days, [19, 20, 21, 22, 23, 24].map((d, i) => [d, "day", i]), String(y));
    }
  });
  test("the facts", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.since, "0.3.7");
    assert.deepEqual(I.WOMEN.map((w) => w.name), ["Sara", "Margareta", "Johanna", "Magdalena", "Emma", "Kristina"]);
  });
});

describe("the scenes", () => {
  test("the table of the parts of a day", () => {
    for (let d = 0; d < 6; d++) {
      assert.deepEqual(I.sceneOf(ctx(d, "night")), ["window"]);
      assert.deepEqual(I.sceneOf(ctx(d, "night", { rising: false })), ["window"]);
      assert.deepEqual(I.sceneOf(ctx(d, "dawn")), ["leaf"]);
      assert.deepEqual(I.sceneOf(ctx(d, "morning")), ["leaf", "sky"]);
      assert.deepEqual(I.sceneOf(ctx(d, "afternoon")), ["sky"]);
      assert.deepEqual(I.sceneOf(ctx(d, "dusk")), ["sky"]);
    }
  });
});

describe("what the date remembers", () => {
  test("the almanac: yesterday's spot in the small hours and as a leaf begins, its own from the first sky", () => {
    assert.equal(I.almanacAt(ctx(0, "night"), {}, "window"), 0);
    assert.equal(I.almanacAt(ctx(2, "night"), {}, "window"), 2);
    assert.equal(I.almanacAt(ctx(2, "night", { rising: false }), {}, "window"), 3);
    assert.equal(I.almanacAt(ctx(0, "dawn"), {}, "leaf"), 0);
    assert.equal(I.almanacAt(ctx(3, "morning"), { sky: true }, "leaf"), 3);
    assert.equal(I.almanacAt(ctx(3, "morning"), {}, "sky"), 4);
    assert.equal(I.almanacAt(ctx(3, "dusk"), {}, "sky"), 4);
  });
  test("the flowers hang at the start of a dry sky and stand in rain", () => {
    assert.equal(I.standingAt(ctx(0, "afternoon"), { watered: true }, "sky"), false);
    assert.equal(I.standingAt(ctx(0, "afternoon", { family: "rain" }), {}, "sky"), true);
    assert.equal(I.standingAt(ctx(0, "morning"), { watered: true }, "leaf"), true);
  });
  test("the barrel stays between a quarter and the rim; one step at a time", () => {
    assert.deepEqual([0, 1, 3, 5].map(I.clampLevel), [1, 1, 3, 4]);
  });
  test("Kristina's five strokes are there from the start; the sixth once it is made; no other day has any", () => {
    assert.equal(I.strokesAt(ctx(4, "afternoon"), {}), 0);
    assert.equal(I.strokesAt(ctx(5, "morning"), {}), 1);
    assert.equal(I.strokesAt(ctx(5, "dusk"), { sixth: "r" }), 3);
    assert.equal(I.strokesAt(ctx(5, "dusk"), { sixth: "l" }), 5);
  });
});

describe("the weather", () => {
  const w = (more) => I.weatherOf(ctx(0, "afternoon", more));
  test("the upper row wins; freezing and hot add to it", () => {
    assert.equal(w({ family: "storm", condition: "lightning-rainy" }).how, "storm");
    assert.equal(w({ family: "rain", condition: "rainy" }).how, "rain");
    assert.equal(w({ condition: "windy" }).how, "wind");
    assert.equal(w({ family: "snow", condition: "snowy" }).how, "snow");
    assert.equal(w({ family: "fog", condition: "fog" }).how, "fog");
    assert.equal(w({ temperature: 24 }).hot, false);
    assert.equal(w({ temperature: 25 }).hot, true);
    assert.equal(w({ band: "freezing" }).cold, true);
  });
  test("what she wears: an umbrella in rain only; a coat in storm and snow", () => {
    const v = (more, dir) => I.variantOf(w(more), dir);
    assert.equal(v({ family: "rain", condition: "rainy" }), "u");
    assert.equal(v({ family: "storm", condition: "lightning-rainy" }), "c");
    assert.equal(v({ family: "snow", condition: "snowy" }), "cs");
    assert.equal(v({ temperature: 30 }), "h");
    assert.equal(v({ condition: "windy" }, 1), "w");
    assert.equal(v({ condition: "windy" }, -1), "wf");
    assert.equal(v({}), "p");
    assert.deepEqual(Object.keys(I.VARIANTS).filter((k) => I.VARIANTS[k].umb), ["u"]);
  });
});

describe("the stage and the sprites", () => {
  test("five flowers and a window from 260 px, three flowers and none under it, all on the card", () => {
    for (const width of [200, 230, 259, 260, 358, 800]) {
      const l = I.layout(width);
      assert.equal(l.wide, width >= 260, String(width));
      assert.equal(l.bed.length, width >= 260 ? 5 : 3);
      assert.ok(l.bed[l.bed.length - 1] + 8 <= width, `the bed ends on a card of ${width}`);
    }
  });
  test("every body sheet holds every pose, each the same size, on the card's edge", () => {
    for (let who = 0; who < 6; who++) for (const v of Object.keys(I.VARIANTS)) {
      const f = I.ART[`w${who}${v}`].frames;
      assert.equal(f.length, I.NAMES.length, `w${who}${v}`);
      assert.ok(f.every((g) => g.length === f[0].length && g[0].length === f[0][0].length));
      assert.ok(f[I.F.stand][f[0].length - 1].split("").some((c) => c !== "."), "feet on the last row");
    }
  });
  test("the can goes into the top of the barrel, at one height whatever hers", () => {
    const water = [0, 1, 2, 3, 4, 5].map((who) => I.ART[`w${who}p`].frames[I.F.canDip].reduce((low, row, y) => (row.includes("B") ? y : low), 0));
    assert.equal(new Set(water).size, 1, String(water));
    const rim = I.ART[`w0p`].frames[0].length - I.ART.barrel.frames[0].length;
    assert.ok(water[0] >= rim && water[0] <= rim + 3, `water at ${water[0]}, the rim at ${rim}`);
  });
  test("the hen and the barrel have no body colour in common", () => {
    const used = (frames) => new Set(frames.flatMap((f) => f.join("").split("")));
    const hen = used(I.ART.hen.frames), barrel = used(I.ART.barrel.frames);
    for (const c of ["T", "m"]) assert.ok(hen.has(c) && !barrel.has(c), c);
    for (const c of ["w", "v"]) assert.ok(barrel.has(c) && !hen.has(c), c);
  });
  test("a stroke on the left of the five stands clear of the door frame", () => {
    for (const width of [200, 358]) {
      const l = I.layout(width), left = I.ART.strokes.frames[5][0].indexOf("n");
      assert.ok(l.x("strokes") + 2 * left >= l.x("door") + 2 * I.ART.door.frames[0][0].length + 2, String(width));
    }
  });
});
