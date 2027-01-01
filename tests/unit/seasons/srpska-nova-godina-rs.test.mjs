// Srpska nova godina: the dates 2027 to 2031, the facts, which sequence plays
// when, the fireworks (three, at midnight only), the steady lamps, the breads,
// the coin the date remembers, the weather's clothes and the narrow card.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "srpska-nova-godina-rs";
const S = T.season(ID);
const I = S.internals;
const ctx = (extra = {}) => ({ part: "day", family: "partly", condition: "partlycloudy", band: "cool", temperature: 4, phase: "night", rising: false, lastPhase: "night", ...extra });
const E = (extra = {}) => ({ W: 180, wx: {}, gmCoin: false, amb: 1000, road: null, ...extra });
const at = (scene, t, env = E()) => I.layers(env, scene, t);
const keys = (L) => L.map((l) => l.key);
const layer = (L, k) => L.find((l) => l.key === k);
const every = (scene, env, step = 250) => Array.from({ length: Math.floor(I.DUR[scene] / step) + 1 }, (_, i) => at(scene, i * step, env));

describe("Srpska nova godina on the calendar", () => {
  test("13 and 14 January, 2027 to 2031", () => {
    for (let y = 2027; y <= 2031; y++) {
      const n = T.DAY.num(y, 1, 14), b = (k) => { const r = T.resolveDate(n + k, [S]); return r && r.part; };
      assert.deepEqual([b(-2), b(-1), b(0), b(1)], [null, "lead", "day", null], `${y}`);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
  });
});

describe("which sequence plays", () => {
  const list = (c) => I.sceneOf(ctx(c));
  const times = [{ phase: "night", rising: true }, { phase: "dawn", rising: true }, { phase: "morning", rising: true }, { phase: "afternoon" }, { phase: "dusk" }, { phase: "night" }];
  test("the table of the two days", () => {
    assert.deepEqual(times.map((c) => list({ ...c, part: "lead" })), [["square"], ["square"], ["planks"], ["nap", "planks"], ["gather"], ["concert", "nod"]]);
    assert.deepEqual(times.map((c) => list({ ...c, part: "day" })), [["midnight", "carry"], ["dough"], ["bake"], ["newthing", "coin"], ["embers"], ["early"]]);
  });
  test("the last light", () => {
    assert.deepEqual(list({ part: "lead", phase: "dusk", lastPhase: "dusk" }), ["gather", "concert", "nod"]);
    assert.deepEqual(list({ part: "day", phase: "dusk", lastPhase: "dusk" }), ["embers", "early"]);
  });
  test("an opener once, then the rest in turn", () => {
    const seq = (c, n) => Array.from({ length: n }, (_, k) => I.sceneAt(I.planOf(ctx(c)), k));
    assert.deepEqual(seq({ phase: "night", rising: true }, 3), ["midnight", "carry", "carry"]);
    assert.deepEqual(seq({ part: "lead" }, 4), ["concert", "nod", "concert", "nod"]);
    assert.deepEqual(seq({ phase: "afternoon" }, 3), ["newthing", "coin", "newthing"]);
  });
  test("along the bottom of the screen", () => {
    assert.equal(I.roadOf(ctx({ part: "lead" })), "asleep");
    assert.equal(I.roadOf(ctx({ phase: "night", rising: true })), "carried");
  });
});

describe("the pictures", () => {
  test("three fireworks in a midnight, one after another, none elsewhere", () => {
    const seen = new Set(every("midnight", E()).flatMap(keys).filter((k) => k.startsWith("burst")));
    assert.equal(seen.size, 3);
    for (const s of I.SCENES.filter((x) => x !== "midnight")) assert.ok(!every(s, E(), 500).flatMap(keys).some((k) => k.startsWith("burst")), s);
  });
  test("no lamp changes its light", () => {
    for (const s of ["gather", "concert", "nod", "midnight"]) {
      const f = new Set(every(s, E()).map((L) => `${layer(L, "lamps").f},${layer(L, "lamps").op}`));
      assert.equal(f.size, 1, s);
    }
  });
  test("the stage by scene, the sill bare until the can comes", () => {
    assert.ok(!keys(at("square", 5000)).includes("platform"));
    assert.ok(!keys(at("carry", 5000)).includes("platform"));
    assert.ok(keys(at("planks", 5000)).includes("platform") && !keys(at("planks", 5000)).includes("lamps"));
    assert.ok(!keys(at("newthing", 500)).includes("can"));
    assert.ok(keys(at("newthing", 9000)).includes("can"));
  });
  test("five breads of dough become seven; seven baked", () => {
    assert.equal(layer(at("dough", 1000), "tray").f, 0);
    assert.equal(layer(at("dough", 21000), "tray").f, 2);
    assert.equal(layer(at("bake", 9500), "tray").f, 0);
  });
  test("the coin: the girl's, or the grandmother's to begin with", () => {
    const x = (gm, t) => { const L = at("coin", t, E({ gmCoin: gm })), c = layer(L, "coin"); return c && c.x; };
    assert.ok(x(false, 18000) > x(true, 17000), "found at the other end");
    assert.ok(x(true, 22000) > x(true, 17000), "it has gone over to the girl");
  });
  test("the narrow card: the two, one musician, no crowd", () => {
    const L = at("concert", 5000, E({ W: 110 }));
    assert.ok(!keys(L).some((k) => k.startsWith("crowd") || k === "head-gm" || k === "head-gtr"));
    for (const k of ["head-gf", "head-girl", "head-acc"]) assert.ok(keys(L).includes(k), k);
  });
  test("weather: hoods in rain, no umbrella ever, the hat in the pocket in the heat", () => {
    assert.equal(I.dress({ who: "girl" }, "concert", E({ wx: { rain: true, hot: true } })).gear, "hood");
    assert.ok(keys(at("concert", 3000, E({ wx: { rain: true } }))).includes("cloth"));
    assert.ok(keys(at("concert", 3000, E({ wx: { hot: true } }))).includes("pocket"));
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/i.test(k)));
    assert.equal(I.wxOf(ctx({ family: "exceptional", condition: "exceptional" })).storm, true);
    assert.equal(I.wxOf(ctx({ temperature: 25 })).hot, true);
  });
  test("every picture has its frame, at every width, in every weather", () => {
    for (const W of [88, 145, 146, 250]) for (const wx of [{}, { rain: true, storm: true, wind: true }, { snow: true, freezing: true }, { hot: true }, { fog: true }]) for (const s of I.SCENES) {
      for (const L of every(s, E({ W, wx }), 700)) for (const l of L) assert.ok(I.ART[l.sp].frames[l.f], `${s} ${l.key} ${l.sp}:${l.f}`);
    }
  });
  test("the room and the door show the time of day", () => {
    const sky = (c) => I.wxOf(ctx(c)).sky;
    assert.deepEqual([sky({ phase: "night" }), sky({ phase: "morning", rising: true }), sky({ phase: "afternoon" }), sky({ phase: "dusk" })], [0, 1, 1, 2]);
    assert.equal(sky({ phase: "afternoon", family: "rain" }), 3);
    const f = (n) => layer(at("nap", 1000, E({ wx: { sky: n } })), "window").f;
    assert.notEqual(f(1), f(0));
  });
  test("the can stays on the sill after it has come", () => {
    for (const s of ["coin", "early"]) assert.ok(keys(at(s, 5000)).includes("sillCan"), s);
  });
  test("hands lie over what they hold", () => {
    const has = (s, t, k) => assert.ok(keys(at(s, t)).includes(k), `${s} ${t} ${k}`);
    has("planks", 3000, "grip-tall-1"); has("planks", 3000, "grip-short-0");
    has("dough", 2000, "grip-gm-0"); has("dough", 9000, "grip-girl-0");
    has("bake", 7000, "cloth-gm-0"); has("bake", 7000, "cloth-gm-1");
    has("newthing", 5000, "grip-girl-0"); has("embers", 7000, "grip-gf-0"); has("embers", 10000, "grip-girl-0");
  });
  test("midnight on a narrow card has no stage; snow lies on both shoulders", () => {
    const L = keys(at("midnight", 5000, E({ W: 110 })));
    assert.ok(!L.some((k) => ["platform", "lamps", "poleL", "head-acc"].includes(k)));
    assert.ok(keys(at("midnight", 5000)).includes("platform"));
    const snow = keys(at("concert", 5000, E({ wx: { snow: true } })));
    assert.ok(snow.includes("snow-gm-l") && snow.includes("snow-gm-r"));
  });
});

describe("Srpska nova godina: where things are held and set", () => {
  test("the stick over her arm never reaches below the ground", () => {
    for (const t of [1000, 12000, 31000, 34000]) {
      const l = layer(at("midnight", t), "stick");
      assert.ok(l.y + I.ART.stick.frames[0].length - 1 <= I.GY, `${t}`);
    }
  });
  test("with the tray she stays on her side of the girl", () => {
    for (const W of [145, 250]) for (let t = 0; t <= 8500; t += 250) {
      const L = at("bake", t, E({ W }));
      assert.ok(layer(L, "body-gm").x + I.FOLK.gm.W < layer(L, "body-girl").x + 2, `${W} ${t}`);
    }
  });
  test("both ends of the board are held on the screen's bottom edge", () => {
    const L = at("planks", 3000, E({ road: "board" }));
    assert.ok(keys(L).includes("grip-tall-1") && keys(L).includes("grip-short-0"));
  });
});
