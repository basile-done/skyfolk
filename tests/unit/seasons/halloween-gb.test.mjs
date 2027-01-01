// Halloween in Scotland: 31 October; which scene plays in which part of the day and in what turn, what the
// weather changes, and the sprite rules (a turnip, never a pumpkin; no painted face; no umbrella).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "halloween-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "clear-night", band: "cool", temperature: 9, phase: "night", rising: false, lastPhase: "night", ...extra });
const list = (phase, extra) => I.sceneOf(ctx({ phase, ...extra }));
const turns = (l, n) => Array.from({ length: n }, (_, i) => I.pickScene(l, i));

describe("Halloween on the calendar", () => {
  test("2027 to 2031: 31 October alone, Scotland, no lead-up or afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 10, 30), null);
      assert.deepEqual(beat(y, 10, 31), [ID, "day", 0]);
      assert.equal(beat(y, 11, 1), null);
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Scotland"]);
  });
});

describe("the story", () => {
  test("each part of the day has its sequences, the first one opening and the others in turn", () => {
    assert.deepEqual(list("night", { rising: true }), ["turnip"]);
    assert.deepEqual(list("dawn"), ["turnip"]);
    assert.deepEqual(turns(list("morning"), 4), ["hollow", "tub", "tub", "tub"]);
    assert.deepEqual(turns(list("afternoon"), 5), ["face", "apples", "scones", "apples", "scones"]);
    assert.deepEqual(turns(list("dusk"), 3), ["dress", "dress", "dress"]);
    assert.deepEqual(turns(list("night"), 5), ["turn", "poem", "nuts", "poem", "nuts"]);
  });
  test("where no night comes, the last light dresses first and then goes to the door", () => {
    assert.deepEqual(turns(list("dusk", { lastPhase: "dusk" }), 6), ["dress", "turn", "poem", "nuts", "turn", "poem"]);
  });
  test("weather: capes in rain, a storm blows, hats in snow, bare feet from 25 degrees", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ family: "rain", condition: "rainy" }).dress, "Wet");
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).dress, "Storm");
    assert.equal(p({ family: "exceptional", condition: "exceptional" }).storm, true);
    assert.equal(p({ condition: "windy" }).dress, "Blow");
    assert.equal(p({ family: "snow", condition: "snowy" }).dress, "Snow");
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.equal(p({ band: "freezing", temperature: -2 }).freezing, true);
    assert.equal(p({ family: "fog", condition: "fog" }).window, "fog");
    assert.equal(p({ phase: "dusk" }).lit, true);
    assert.equal(p({ phase: "afternoon" }).lit, false);
  });
});

describe("the sprites", () => {
  test("the lantern is a turnip: purple above, pale below, no orange skin", () => {
    const n = I.THINGS.neep[I.NEEP.indexOf("face")].join("");
    assert.ok(n.includes("V") && n.includes("L"));
    const orange = ["#e8772e", "#ff7518", "#f28c28"];
    for (const ch of new Set(n.replace(/[.]/g, ""))) assert.ok(!orange.includes(I.HG_PAL[ch]), ch);
  });
  test("a face is dark before the candle and glows once it is lit", () => {
    const dark = I.THINGS.neep[I.NEEP.indexOf("dark")], lit = I.THINGS.neep[I.NEEP.indexOf("lit")];
    assert.notDeepEqual(dark, lit);
    assert.ok(dark.join("").includes("k") && !dark.join("").includes("E") && lit.join("").includes("E"));
  });
  test("the sheet goes on blind, then shows one eye, then two", () => {
    const dark = (f) => f.join("").split("k").length - 1;
    const stand = (id) => I.SHEETS[id].frames[I.IDX.stand];
    assert.ok(dark(stand("smallBlind")) < dark(stand("smallHalf")));
    assert.ok(dark(stand("smallHalf")) < dark(stand("smallG")));
  });
  test("every dress of every guiser, and every street figure has eyes and a mouth in each pose", () => {
    for (const id of ["girlG", "boyG", "smallG"]) for (const v of ["", "Hot", "Snow", "Blow", "Wet", "Storm"]) assert.ok(I.SHEETS[id + v], id + v);
    for (const id of ["father", "girl", "boy", "small", "neigh"]) for (const f of I.SHEETS[id].frames) {
      const all = f.join("");
      assert.ok(all.includes("k") && all.includes("m"), id);
    }
  });
  test("treacle is a small smear round a mouth, never a band", () => {
    const t = I.THINGS.treacle[0];
    assert.ok(t.length <= 4 && t[0].length <= 5);
    assert.ok(t.join("").split("X").length - 1 <= 8);
  });
  test("the tub's front wall leaves the water and the apples to be seen over it", () => {
    const f = I.THINGS.tubFront[0];
    assert.equal(f.length, I.THINGS.tub[0].length);
    assert.ok(f.slice(0, 3).every((r) => !/[uv]/.test(r)));
    assert.ok(f[4].includes("b"));
  });
  test("a finger pushes, two hands tip the bucket, the clapping hands meet", () => {
    const h = (id, pose) => I.SHEETS[id].hands[I.IDX[pose]];
    assert.ok(h("smallArms", "poke").f[1] < h("smallArms", "poke2").f[1]);
    assert.ok(h("boyArms", "pour").b[0] > 0 && h("boyArms", "pour").f[0] > 0);
    const apart = h("neigh", "clap1"), met = h("neigh", "clap2");
    assert.deepEqual(met.f, met.b);
    assert.notDeepEqual(apart.f, apart.b);
  });
  test("the hand comes down with the candle by steps, and a carrier's arms show the one at the handle", () => {
    const dy = ["reachHi", "tuck1", "tuck2", "tuck3"].map((n) => I.POSES[n].f[1]);
    assert.deepEqual(dy, [...dy].sort((a, b) => a - b));
    assert.equal(new Set(["reachHi", "tuck1", "tuck2", "tuck3"].map((n) => I.POSES[n].f[0])).size, 1);
    const px = (r) => r.join("").replace(/[. ]/g, "").length;
    const carry = I.figFrame("small", "carryB", { arms: true }).rows, hang = I.figFrame("small", "stand", { arms: true }).rows;
    assert.ok(px(carry) > 0 && px(hang) > 0);
    assert.ok(carry.every((r) => r.slice(18).split("").every((c) => c === "." || c === " ")), "no front arm hanging beside the carried bucket");
  });
  test("the bag's arm never drops below the shoulder, so the bag stays off the ground", () => {
    for (const v of ["", "Hot", "Snow", "Blow", "Wet", "Storm"]) for (const hands of I.SHEETS["smallG" + v + "Bag"].hands) {
      assert.ok(hands.b[1] <= I.SHEETS.smallG.hands[I.IDX.carryB].b[1] + 4);
    }
  });
  test("no umbrella anywhere", () => {
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/i.test(k)));
  });
});
