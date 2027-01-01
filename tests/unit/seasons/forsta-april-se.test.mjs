// Första april (Sweden): 1 April, one day; which scene plays when; where the
// house and the shop stand; the weather's looks; sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "forsta-april-se";
const S = T.season(ID);
const I = S.internals;
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, temperature: 6, ...extra });

describe("Första april on the calendar", () => {
  test("2027 to 2031: 1 April only", () => {
    for (let y = 2027; y <= 2031; y++) {
      const n = T.DAY.num(y, 4, 1), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part]; };
      assert.deepEqual(at(0), [ID, "day"], `${y}`);
      assert.equal(at(-1), null, `${y}`);
      assert.equal(at(1), null, `${y}`);
    }
  });
  test("the fields of the show", () => {
    assert.equal(S.name, "Första april");
    assert.deepEqual(S.aka, ["Aprilskämt"]);
    assert.equal(S.since, "0.3.7");
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual(S.date.how, ["fixed", 4, 1, 4, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day", () => {
    const at = (phase, rising) => I.sceneOf(ctx({ phase, rising }));
    assert.deepEqual(at("night", true), ["plot"]);
    assert.deepEqual(at("dawn", true), ["plot"]);
    assert.deepEqual(at("morning", true), ["errand"]);
    assert.deepEqual(at("afternoon", false), ["swap", "errand"]);
    assert.deepEqual(at("dusk", false), ["friends"]);
    assert.deepEqual(at("night", false), ["friends"]);
  });
  test("the stage: two cards, one wide card, the house alone, no card", () => {
    const c = (width, left = 8, top = 300) => ({ width, left, top, room: 100 });
    assert.equal(I.stageOf([c(374), c(374, 8, 500)]).mode, "two");
    assert.equal(I.stageOf([c(374)]).mode, "one");
    assert.equal(I.stageOf([c(230)]).mode, "house");
    assert.equal(I.stageOf([c(180)]).mode, "bottom");
    assert.equal(I.stageOf([]).mode, "bottom");
  });
  test("to another card: straight over only beside at one height, else fading out at one end and in at the other", () => {
    const c = (l, r, top) => ({ l, r, top });
    assert.equal(I.beside(c(8, 250, 300), c(258, 500, 300)), true);
    assert.equal(I.beside(c(8, 382, 300), c(8, 382, 520)), false);
    assert.equal(I.beside(c(8, 250, 300), c(258, 500, 308)), false);
    assert.equal(I.beside(c(8, 250, 300), c(600, 850, 300)), false);
    const houseLeg = { c: c(8, 382, 520) }, shopLeg = { c: c(8, 382, 300) };
    // she hides at the house's left: he leaves and comes back at its right
    assert.equal(I.endOf({ d: 1, houseLeg }, houseLeg, 32), 350);
    assert.equal(I.endOf({ d: 1, houseLeg }, shopLeg, 32), 40);
    assert.equal(I.endOf({ d: -1, houseLeg }, houseLeg, 32), 40);
  });
  test("on tiptoe: a heel up and a foot high, and his shoes the larger", () => {
    const shoes = (n, poses, F) => { const f = I.ART[n].frames[F[poses]]; return f.slice(-6).join("").split("k").length - 1; };
    for (const p of ["tip0", "tip1"]) {
      assert.ok(I.M_POSES[p].toes && I.G_POSES[p].toes, p);
      assert.ok(shoes("man", p, I.MF) > shoes("girl", p, I.GF), p);
    }
  });
  test("the herring stays in his hand whatever he does with it", () => {
    for (const p of ["grabbed", "shake", "flag", "hop", "noteOut", "noteUp", "hatOut", "lean", "whisper", "shStand", "tip0", "tip1"]) assert.ok(I.M_POSES[p].her, p);
  });
  test("weather and heat: coats in rain and storm unless hot, scarves when freezing, no umbrella", () => {
    const P = (o) => I.planOf(ctx(o));
    assert.equal(P({ family: "rain" }).coat, "Wet");
    assert.equal(P({ family: "storm" }).storm, true);
    assert.equal(P({ family: "rain", temperature: 27 }).coat, "Hot");
    assert.equal(P({ temperature: 25 }).hot, true);
    assert.equal(P({ temperature: 24 }).hot, false);
    assert.equal(P({ family: "snow", band: "freezing", temperature: -2 }).coat, "Cold");
    assert.equal(P({ condition: "windy" }).wind, true);
    assert.equal(P({ family: "fog" }).fog, true);
  });
});

describe("the sprites", () => {
  test("a layer for every pose, on the figure's own grid", () => {
    for (const [poses, o, names] of [[I.M_POSES, I.MAN, ["man", "manWet", "manHot", "manCold", "manWetCold", "manNote", "manFish", "hat"]], [I.G_POSES, I.GIRL, ["girl", "girlNote", "girlFish"]], [I.K_POSES, I.KEEPER, ["keeper", "keeperNote", "pencil"]]]) {
      for (const n of names) {
        assert.equal(I.ART[n].frames.length, Object.keys(poses).length, n);
        for (const f of I.ART[n].frames) assert.deepEqual([f.length, f[0].length], /Note|pencil/.test(n) ? [o.H + 2, o.W + 2] : [o.H, o.W], n); // these two have no ring of their own
      }
    }
  });
  test("the herring is in a hand only in the poses that hold it, and the house is taller than the neighbour", () => {
    const painted = (f) => f.some((r) => /[Ff]/.test(r));
    Object.values(I.G_POSES).forEach((q, i) => { if (q.her !== "behind") assert.equal(painted(I.ART.girlFish.frames[i]), !!q.her); });
    Object.values(I.M_POSES).forEach((q, i) => assert.equal(painted(I.ART.manFish.frames[i]), !!q.her));
    const top = I.ART.man.frames[I.MF.stand].findIndex((r) => /[^.]/.test(r));
    assert.ok(I.ART["house-day-dry"].frames[0].length >= I.MAN.H - top + I.MAN.head[1], "a head taller");
    assert.ok(I.ART["shop-day-dry"].frames[0].length >= I.MAN.H - top + I.MAN.head[1]);
  });
});
