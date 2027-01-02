// Desfile de Primavera: 21 March alone; which sequence plays when, the weather's
// choices, who walks on which card, and the costumes' sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "desfile-de-primavera-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 20, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const FULL = ["teacher", "bee", "tow", "lady", "flower", "pair"];

describe("Desfile de Primavera", () => {
  test("2027 to 2031: 21 March alone, no lead-up and no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 3, 20), null);
      assert.deepEqual(beat(y, 3, 21), [ID, "day", 0]);
      assert.equal(beat(y, 3, 22), null);
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days, S.cultures, S.region], [0, 0, ["mexico"], ["nationwide"]]);
  });
  test("the day's sequences: the parade and the pause in turn in the morning", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["hook"], ["dress"], ["parade", "pause"], ["home"], ["hook"], ["hook"]]);
  });
  test("the costumes are clean on the hooks before the day and used after it", () => {
    assert.equal(I.planOf(ctx({ phase: "night", rising: true })).used, false);
    assert.equal(I.planOf(ctx({ phase: "dusk", rising: false })).used, true);
    assert.equal(I.planOf(ctx({ phase: "night", rising: false })).used, true);
  });
  test("weather: rain before storm's coats, wind, cold, heat, fog", () => {
    const look = (o) => I.planOf(ctx(o)).look;
    assert.equal(look({}), "dry");
    assert.equal(look({ family: "rain", condition: "rainy" }), "rain");
    assert.equal(look({ family: "storm", condition: "lightning-rainy" }), "storm");
    assert.equal(look({ family: "partly", condition: "windy" }), "wind");
    assert.equal(look({ family: "snow", condition: "snowy" }), "snow");
    assert.equal(look({ temperature: -2, band: "freezing" }), "snow");
    assert.equal(look({ temperature: 28 }), "hot");
    assert.equal(look({ temperature: 27 }), "dry");
    assert.equal(I.planOf(ctx({ family: "fog", condition: "fog" })).fog, true);
    assert.ok(I.planOf(ctx({ family: "storm" })).speed > I.planOf(ctx({})).speed);
  });
  test("a card of 180 to 280 px: three children and one mother; wider: the whole file", () => {
    for (const w of [180, 200, 230, 280]) {
      const at = I.stageOn(w, "dry", false);
      assert.deepEqual(at.list, ["bee", "butterfly", "pair"], `${w}`);
      assert.deepEqual([at.band, at.watch], [false, false]);
    }
    for (const w of [320, 340, 358, 500]) assert.deepEqual(I.stageOn(w, "dry", false).list, FULL, `${w}`);
    assert.equal(I.stageOn(319, "dry", false).band, false);
    assert.equal(I.stageOn(340, "dry", false).band, true);
    assert.equal(I.stageOn(358, "dry", false).watch, true);
    assert.deepEqual([I.stageOn(358, "storm", false).band, I.stageOn(358, "storm", false).watch], [false, false]);
    assert.deepEqual(I.stageOn(390, "dry", true).list, FULL); // the bottom of the screen
    assert.equal(I.stageOn(390, "dry", true).list.at(-1), "pair"); // the chick last
  });
  test("nobody walks inside another; the watchers stand beside the file where it stops, and the bee looks back while still on the card", () => {
    for (const w of [180, 200, 230, 300, 320, 340, 358, 374, 500, 800]) {
      const at = I.stageOn(w, "dry", false), R = I.REACH, front = at.list[0];
      at.list.forEach((n, i) => { if (i) assert.ok(at.at[i] - at.at[i - 1] >= R[at.list[i - 1]].l + R[n].r - 4, `${w} ${n}`); });
      assert.ok(at.stop + R[front].r <= w, `${w}: the front one stops on the card`);
      if (at.watch) {
        assert.ok(at.watchAt - R.watch.r >= at.stop + R[front].r, `${w}: nobody stops before the pram`);
        assert.ok(at.watchAt + R.watch.l <= w + 1, `${w}: the watchers are on the card`);
      }
      const bee = at.stop - at.at[at.list.indexOf("bee")], fly = at.stop - at.at[at.list.indexOf(at.list.includes("tow") ? "tow" : "butterfly")];
      assert.ok(bee + (at.slow * at.beats.ms) / 1000 + R.bee.r <= w + 1, `${w}: the bee waves on the card`);
      assert.ok(fly - 24 >= 0, `${w}: the butterfly flaps on the card`);
    }
  });
  test("sprites: a sheet per weather with the same frames; no crown, flag or umbrella among them", () => {
    const names = Object.keys(I.ART);
    for (const n of ["bee", "butterfly", "lady", "flower", "pair", "teacher", "watch", "drum", "bugle", "tow", "sip", "trio", "dress", "home"]) {
      const sheets = ["dry", "hot", "wind", "snow", "rain", "storm"].map((v) => I.ART[`${n}_${v}`].frames);
      assert.ok(sheets.every((f) => f.length === sheets[0].length && f.every((r) => r.length === f[0].length && r[0].length === f[0][0].length)), n);
    }
    assert.ok(!names.some((n) => /crown|flag|umbrella|king|queen/.test(n)));
  });
  test("the chick's shell: white with a zigzag top, lower when it slips", () => {
    const [walk, slip] = [0, 5].map((f) => I.ART.pair_dry.frames[f]);
    const top = (f) => f.findIndex((r) => r.slice(0, 20).includes("W"));
    assert.equal(top(slip) - top(walk), 3);
    assert.match(walk[top(walk)], /W..W..W/);
  });
  test("petals pushed back and the hood off in the heat; coats in snow; wings folded in rain", () => {
    assert.notDeepEqual(I.childFrame("flower", "hot"), I.childFrame("flower", "dry"));
    assert.ok(I.childFrame("bee", "snow").some((r) => r.includes("J")));
    const ink = (v) => I.childFrame("butterfly", v).join("").split("X").length;
    assert.ok(ink("rain") < ink("dry") / 2);
    assert.notDeepEqual(I.ART.flower_wind.frames[4], I.ART.flower_wind.frames[6]); // the petals flap in the wind
    assert.deepEqual(I.ART.flower_dry.frames[4], I.ART.flower_dry.frames[6]);
    for (const v of ["dry", "rain"]) assert.notDeepEqual(I.childFrame("butterfly", v, { arm: "flap0" }), I.childFrame("butterfly", v, { arm: "flap1" })); // wings, or the cape
  });
  test("storm: nothing of the wings, the spots or the stripes outside the closed coats; the pause closer together", () => {
    for (const [kind, ink] of [["bee", /[gY]/], ["butterfly", /[XOL]/], ["lady", /R/]]) {
      for (const arm of ["down", "wave0", "wave1"]) assert.doesNotMatch(I.childFrame(kind, "storm", { f: 1, arm }).slice(16, 27).join(""), ink, `${kind} ${arm}`);
    }
    const list = I.fileFor("pause", 358, "storm", false), len = (at) => at.at(-1);
    assert.ok(len(I.huddle(list)) < len(I.spacing(list)) * 0.75, `${len(I.huddle(list))} ${len(I.spacing(list))}`);
  });
  test("wind: the butterfly has one hand up and one in the mother's", () => {
    const hands = (p) => I.childFrame("butterfly", "wind", { arm: "flap0", ...p }).slice(11, 15).map((r) => r.slice(14)).join("").split("U").length;
    assert.ok(hands({ held: true }) < hands({}));
  });
  test("snow lies on the petals only where it snows", () => {
    assert.equal(I.planOf(ctx({ temperature: 3 })).snowing, false);
    assert.equal(I.planOf(ctx({ family: "snow", condition: "snowy" })).snowing, true);
    const white = (sheet) => sheet.frames[4].join("").split("W").length - 1;
    assert.ok(white(I.ART.flower_snow) > 0);
    assert.equal(white(I.ART.flower_frost), 0);
    assert.equal(I.ART.flower_frost.frames.length, I.ART.flower_snow.frames.length);
  });
  test("breath: never onto somebody who stands close ahead", () => {
    const ahead = (gap, more) => [{ ...more, who: "tow", x: 200 + I.REACH.tow.l + gap }];
    assert.equal(I.puffFree(200, 1, ahead(10)), true);
    assert.equal(I.puffFree(200, 1, ahead(-5)), false);
    assert.equal(I.puffFree(200, 1, ahead(-5), { high: true }), true); // a mother's goes over a child's head
    assert.equal(I.puffFree(200, 1, ahead(-5, { turned: true }), { high: true }), false);
    assert.equal(I.puffFree(200, -1, ahead(-5)), true); // who stands behind does not matter
  });
  test("on a narrow card the same mother walks in the parade and rests in the pause", () => {
    const blouse = (n) => I.ART[n].frames[0].some((r) => r.includes("V"));
    assert.ok(blouse("pair_dry") && blouse("trio_dry") && !blouse("sip_dry"));
  });
});
