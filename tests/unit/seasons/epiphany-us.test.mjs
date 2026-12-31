// Epiphany in Tarpon Springs: 6 January only, which sequence plays when, what
// the weather changes, where things stand, and the sprites' rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "epiphany-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...extra });

describe("Epiphany on the calendar", () => {
  test("2027 to 2031: 6 January alone, no lead-up and no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 5), null);
      assert.deepEqual(beat(y, 1, 6), [ID, "day", 0]);
      assert.equal(beat(y, 1, 7), null);
    }
    assert.deepEqual([S.region, S.version, S.since], [["Florida"], 2, "0.3.4"]);
  });
});

describe("the story", () => {
  test("which sequence plays when, the dove and the dive in turn", () => {
    const of = (phase, rising, extra) => I.sceneOf(ctx({ phase, rising, ...extra }));
    assert.deepEqual(of("night", true), ["still"]);
    assert.deepEqual(of("dawn", true), ["boats"]);
    assert.deepEqual(of("morning", true), ["dove", "dive"]);
    assert.deepEqual(of("afternoon", false), ["dove", "dive"]);
    assert.deepEqual(of("dusk", false), ["docks"]);
    assert.deepEqual(of("night", false), ["still"]);
    assert.equal(I.nextScene(ctx()), "dove");
    assert.equal(I.nextScene(ctx(), "dove"), "dive");
    assert.equal(I.nextScene(ctx(), "dive"), "dove");
    assert.equal(I.nextScene(ctx({ phase: "dusk" }), "dive"), "docks");
  });
  test("a storm: nobody dives and no dove flies", () => {
    for (const phase of ["morning", "afternoon"]) assert.deepEqual(I.sceneOf(ctx({ phase, family: "storm" })), ["boats"]);
  });
  test("the weather's rows: rain over wind, freezing as snow, hot on top", () => {
    const P = (o) => I.lookOf(ctx(o));
    assert.equal(I.dressOf("woman", P({ family: "rain", condition: "rainy" })), "rain");
    assert.equal(I.dressOf("woman", P({ family: "storm", condition: "lightning-rainy" })), "rain");
    assert.equal(I.dressOf("woman", P({ condition: "windy" })), "wind");
    assert.equal(I.dressOf("boatman", P({ band: "freezing" })), "snow");
    assert.equal(I.dressOf("boatman", P({ band: "hot" })), "hot");
    assert.equal(I.dressOf("boatman", P({ band: "hot", family: "rain" })), "rain");
    assert.equal(I.dressOf("curly", P({}), true), "wet");
  });
  test("the finder is the curly boy, at every width; below 500 px one boat and two boys", () => {
    for (const w of [320, 390, 499, 500, 740, 1280]) {
      const G = I.layoutOf(w);
      assert.equal(G.boys.at(-1)[0], "curly", `${w}`);
      assert.deepEqual([G.boats.length, G.boys.length], w < 500 ? [1, 2] : [2, 3], `${w}`);
      assert.ok(G.find < w && G.others.every((x) => x < w), `${w}`);
    }
    assert.ok(I.layoutOf(390).dock < I.layoutOf(1280).dock);
  });
});

describe("the sprites", () => {
  test("no umbrella, no clergy, no church: nobody and nothing of that kind", () => {
    assert.deepEqual(Object.keys(I.LOOK).sort(), ["boatman", "curly", "fair", "girl", "gran", "musician", "tall", "woman"]);
  });
  test("every head has its eyes and mouth, in every pose and dress", () => {
    for (const who of Object.keys(I.LOOK)) {
      for (const [name, pose] of I.posesOf(who)) {
        for (const o of [{}, { cape: true }, { snow: true }, { windy: true }]) {
          const all = I.person(who, pose, o).join("");
          assert.ok((all.match(/k/g) || []).length >= 2 && all.includes("m"), `${who} ${name}`);
        }
      }
    }
    for (const who of ["curly", "tall", "fair"]) for (const [name, pose] of I.SWIM_POSES) {
      const f = I.swimmer(who, pose).join("");
      assert.ok(f.includes("k") && f.includes("m"), `${who} ${name}`);
    }
  });
  test("wind: a figure drawn to be mirrored carries its wind to the other side", () => {
    // the pixels the wind adds, counted left and right of the figure's middle
    const added = (who, name, windy) => {
      const pose = I.posesOf(who).find((p) => p[0] === name)[1], calm = I.person(who, pose, {}), blown = I.person(who, pose, { windy });
      const n = [0, 0];
      blown.forEach((r, y) => [...r].forEach((c, x) => { if (c !== "." && calm[y][x] === ".") n[x < r.length / 2 ? 0 : 1]++; }));
      return n;
    };
    for (const [who, name] of [["gran", "t0"], ["musician", "w0"], ["woman", "w0"], ["girl", "w0"]]) {
      const [l, r] = added(who, name, true), [ml, mr] = added(who, name, -1);
      assert.ok(r > 2 * l && ml > 2 * mr, `${who}: ${l} ${r} ${ml} ${mr}`);
    }
  });
  test("the cross is in a hand in the finder's frame, on his knees at dusk", () => {
    const cross = (f) => f.join("").includes("c");
    assert.ok(cross(I.swimmer("curly", I.SWIM_POSES.find((p) => p[0] === "cross")[1])));
    assert.ok(!cross(I.swimmer("curly", {})));
  });
});

describe("the dove's bow and the cross", () => {
  for (const [w, x0] of [[390, 172], [1280, 262]]) {
    test(`at ${w} px it leaves at the side, below the top; in wind the bow is plainly wider`, () => {
      const calm = I.doveBow(x0, 140, 760, w, false, false), wind = I.doveBow(x0, 140, 760, w, true, false), fog = I.doveBow(x0, 140, 760, w, false, true);
      for (const bow of [calm, wind, fog]) {
        assert.ok(bow.at(-1)[0] > w + 30, "out at the side");
        assert.ok(bow.every(([, y]) => y <= 760), "never above the top");
      }
      const high = (b) => Math.max(...b.map((p) => p[1])), left = (b) => Math.min(...b.map((p) => p[0]));
      assert.ok(high(wind) - high(calm) > 100);
      assert.ok(left(calm) - left(wind) > 60);
      assert.ok(high(fog) < high(calm));
    });
  }
  test("the cross has a top, free arms and a long shaft, two pixels thick", () => {
    assert.equal(I.CROSS.length, 12);
    assert.equal(I.CROSS.filter((r) => r === "cccccccc").length, 2);
    assert.ok(I.CROSS.slice(0, 3).concat(I.CROSS.slice(5)).every((r) => r === "...cc..."));
  });
});
