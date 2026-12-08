// As Maias: the eve (30 April) and the day (1 May) on the calendar, the scene
// of every part and phase with its turns, how many doors are in bloom when a
// window opens and how far it may go, the paper crown, the plan in every
// weather, and the sprite rules (the closed list of pictures, yellow only on
// the broom, a plain grey farm donkey with its bell).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "maias-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const wx = (family) => ({ family, condition: FAMILIES[family] });
// The six cells of a part: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (part, extra = {}) => CELLS.map(([phase, rising]) => ctx(part, { phase, rising, ...extra }));

describe("As Maias on the calendar", () => {
  test("2027 to 2031: the eve 30 April, the day 1 May; nothing on 29 April or 2 May", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 29), null, `${y}`);
      assert.deepEqual(beat(y, 4, 30), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 5, 1), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 5, 2), null, `${y}`);
    }
  });
  test("the facts: fixed 1 May, one day before and none after, no phases, Portugal, nationwide, snow caps, its name", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 5, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "As Maias");
  });
  test("seasonal_preview picks each part", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part]; };
    for (const p of ["lead", "day"]) assert.deepEqual(pick(`${ID}:${p}`), [ID, p]);
  });
});

describe("the story: a scene for every part and phase", () => {
  const scenes = (part, s, extra) => cells(part, extra).map((c) => I.sceneOf(c, s));
  test("the 12 cells, first sequence and second", () => {
    assert.deepEqual(scenes("lead", { step: 0, bloom: 0, n: 5, crown: "hang" }), ["cut", "cut", "carry", "tie", "tie", "steal"]);
    assert.deepEqual(scenes("lead", { step: 1, bloom: 0, n: 5 }), ["cut", "cut", "carry", "tie", "tie", "tie"]);
    assert.deepEqual(scenes("day", { step: 0, bloom: 4, n: 5 }), ["last", "wake", "round", "round", "stroll", "left"]);
    assert.deepEqual(scenes("day", { step: 1, bloom: 5, n: 5 }), ["steal", "first", "round", "share", "stroll", "left"]);
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: true }), { step: 2, bloom: 5, n: 5 }), "check");
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: true }), { step: 0, bloom: 5, n: 5 }), "check", "the last door already tied");
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: true }), { step: 3, bloom: 4, n: 5 }), "last", "a first sequence cut short: the last door still bare");
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: null }), { step: 0, bloom: 5, n: 5 }), "left", "an unknown rising is the evening");
  });
  test("at the cap: weave in the afternoon, check at dusk once the crown is up and in the evening", () => {
    assert.equal(I.sceneOf(ctx("lead", { phase: "afternoon" }), { step: 3, bloom: 3, n: 5 }), "weave");
    assert.equal(I.sceneOf(ctx("lead", { phase: "dusk" }), { step: 3, bloom: 4, n: 5, crown: "up" }), "check");
    assert.equal(I.sceneOf(ctx("lead", { phase: "dusk" }), { step: 0, bloom: 4, n: 5, crown: "hang" }), "tie", "the crown is hung first");
    assert.equal(I.sceneOf(ctx("lead", { phase: "night" }), { step: 1, bloom: 4, n: 5 }), "check");
  });
  test("the morning's wake-up only in a window's first sequence, one time in three", () => {
    const c = ctx("day", { phase: "morning", rising: true });
    assert.equal(I.sceneOf(c, { step: 0, bloom: 3, n: 3, r: 0.2 }), "wake");
    assert.equal(I.sceneOf(c, { step: 0, bloom: 3, n: 3, r: 0.5 }), "round");
    assert.equal(I.sceneOf(c, { step: 1, bloom: 3, n: 3, r: 0.1 }), "round");
  });
  test("no theft in a storm or in exceptional weather; exceptional weather is one plain pass", () => {
    assert.equal(I.sceneOf(ctx("lead", { phase: "night", ...wx("storm") }), { step: 0, bloom: 0, n: 3 }), "tie");
    assert.equal(I.sceneOf(ctx("lead", { phase: "night", ...wx("exceptional") }), { step: 0, bloom: 2, n: 3 }), "pass");
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: true, ...wx("exceptional") }), { step: 1, bloom: 3, n: 3 }), "pass");
  });
  test("the toggles' plain forms: sceneOf and plan take a context alone", () => {
    for (const part of ["lead", "day", "after"]) for (const c of cells(part)) for (const s of [undefined, 1, 2]) {
      assert.equal(typeof I.sceneOf(c, s), "string");
      assert.equal(typeof I.plan(c, s).scene, "string");
    }
  });
});

describe("doors in bloom and the crown", () => {
  const PH = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false], ["night", null]];
  test("bloomAt: the table for n = 1 to 5", () => {
    const h = (n) => Math.ceil(n / 2), cl = (o, c, n) => { o = Math.max(0, Math.min(n, o)); return [o, Math.max(o, Math.min(n, c))]; };
    for (let n = 1; n <= 5; n++) {
      const want = {
        lead: [[0, 0], [0, 0], [0, 0], cl(0, h(n), n), cl(h(n) - 1, n - 1, n), cl(n - 2, n - 1, n), cl(n - 2, n - 1, n)],
        day: [[n - 1, n], [n, n], [n, n], [n, n], [n, n], [n, n], [n, n]],
      };
      if (n === 1) for (const i of [3, 4, 5, 6]) want.lead[i] = [0, 1];
      for (const part of ["lead", "day"]) PH.forEach(([ph, r], i) => assert.deepEqual(I.bloomAt(part, ph, r, n), want[part][i], `${part} ${ph} ${r} n=${n}`));
    }
  });
  test("bloomAt: 0 <= open <= cap <= n; the day is in full bloom after the small hours; the eve bare until the afternoon", () => {
    for (let n = 0; n <= 5; n++) for (const part of ["lead", "day"]) for (const [ph, r] of PH) {
      const [o, c] = I.bloomAt(part, ph, r, n);
      assert.ok(o >= 0 && o <= c && c <= n, `${part} ${ph} n=${n}: ${o} ${c}`);
      if (part === "day" && !(ph === "night" && r === true)) assert.deepEqual([o, c], [n, n]);
      if (part === "lead" && (ph === "dawn" || ph === "morning" || (ph === "night" && r === true))) assert.deepEqual([o, c], [0, 0]);
    }
  });
  test("crownAt: none early on the eve, being made in the afternoon, hung at dusk, up from then on and all day", () => {
    assert.deepEqual(PH.map(([ph, r]) => I.crownAt("lead", ph, r)), ["none", "none", "none", "making", "hang", "up", "up"]);
    assert.deepEqual(PH.map(([ph, r]) => I.crownAt("day", ph, r)), PH.map(() => "up"));
  });
  test("a sprig nudged swings from its top; two nudges within the swing restore the origin from before the first (it cannot stick at the top); the swing animates the transform only", async () => {
    const anims = [], sprig = { style: { transformOrigin: "" }, animate(kf, o) {
      let ok, no;
      const a = { kf, o, finished: new Promise((r, j) => { ok = r; no = j; }), cancel() { no(new Error("cancelled")); }, end() { ok(); } };
      anims.push(a);
      return a;
    } };
    const st = { doors: [{ dead: false, boxes: new Map([["c", { el: { querySelector: (q) => (q === ".ma-s" ? sprig : null) } }]]) }] };
    const tick = () => new Promise((r) => setImmediate(r));
    I.nudge(st, 0);
    assert.equal(sprig.style.transformOrigin, "50% 0", "swings from its top");
    I.nudge(st, 0); // 700 ms not over
    await tick();
    assert.equal(sprig.style.transformOrigin, "50% 0", "the first's end does not restore under the second");
    anims[1].end();
    await tick();
    assert.equal(sprig.style.transformOrigin, "", "back to the origin from before the first");
    assert.ok(anims.every((a) => a.kf.every((k) => Object.keys(k).join() === "transform")), "transform only: on the graphics chip");
    sprig.style.transformOrigin = "50% 100%";
    I.nudge(st, 0);
    anims[2].end();
    await tick();
    assert.equal(sprig.style.transformOrigin, "50% 100%", "one nudge: its own origin back");
    I.nudge({ doors: [] }, 0); // no door: nothing
  });
});

describe("weather and temperature", () => {
  const all = [];
  for (const part of ["lead", "day"]) for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx(part, { phase, rising, band, ...wx(f) }));
  test("the sprig and the crown per weather (the frames the doors draw): wet, snowed, blown, else fresh", () => {
    const sprig = { rain: 1, storm: 1, snow: 2 }, crown = { rain: 2, storm: 2, snow: 3 };
    for (const f of Object.keys(FAMILIES)) {
      const c = ctx("day", wx(f));
      assert.deepEqual([I.sprigF(c), I.crownF(c)], [sprig[f] || 0, crown[f] || 0], f);
    }
    const windy = ctx("day", { family: "partly", condition: "windy" });
    assert.deepEqual([I.sprigF(windy), I.crownF(windy)], [3, 1]);
  });
  test("storm and exceptional: no theft, no stops, no singing; the stops otherwise", () => {
    for (const c of all) {
      const p = I.plan(c), wild = c.family === "storm" || c.family === "exceptional";
      if (wild) for (const step of [0, 1, 2]) assert.notEqual(I.sceneOf(c, { step, bloom: 0, n: 3, crown: "up" }), "steal", `${c.part} ${c.family} ${c.phase}`);
      if (wild) assert.deepEqual([p.stops, p.sing], [0, false], `${c.part} ${c.family}`);
      else {
        assert.equal(p.sing, true);
        const one = ["rain", "snow"].includes(c.family) || c.band === "hot" || c.phase === "afternoon";
        assert.equal(p.stops, one ? 1 : 2, `${c.family} ${c.band} ${c.phase}`);
      }
    }
  });
  test("nobody sits in rain, storm, snow, exceptional weather or a frost", () => {
    for (const c of all) assert.equal(I.plan(c).sit, !(["rain", "storm", "snow", "exceptional"].includes(c.family) || c.band === "freezing"), `${c.family} ${c.band}`);
  });
  test("the afternoon of the day is always the share in the hot band (when no wind or storm takes it)", () => {
    for (const f of ["clear", "partly", "cloudy", "rain", "snow", "fog"]) for (const step of [0, 1, 2, 3]) {
      assert.equal(I.sceneOf(ctx("day", { band: "hot", ...wx(f) }), { step, bloom: 3, n: 3 }), "share", `${f} ${step}`);
    }
  });
  test("a storm reties wherever a sprig is up; windy weather one sequence in two", () => {
    for (const c of all.filter((q) => q.family === "storm")) for (const step of [0, 1, 2, 3]) assert.equal(I.sceneOf(c, { step, bloom: 1, n: 3 }), "retie");
    const w = ctx("day", { family: "partly", condition: "windy" });
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((step) => I.sceneOf(w, { step, bloom: 3, n: 3 }) === "retie"), [false, false, true, true, false, false]);
    assert.notEqual(I.sceneOf(ctx("lead", { phase: "afternoon", ...wx("storm") }), { step: 0, bloom: 0, n: 3 }), "retie", "nothing to retie yet");
  });
  test("door glows at dusk, at night and in fog", () => {
    for (const c of all) assert.equal(I.lamps(c), c.phase === "night" || c.phase === "dusk" || c.family === "fog");
  });
  test("the bush: wet, snowed, else as the scene left it (whole, or cut)", () => {
    for (const f of [0, 1]) assert.equal(I.bushF(ctx("lead"), f), f);
    assert.equal(I.bushF(ctx("lead", wx("rain")), 1), 2);
    assert.equal(I.bushF(ctx("lead", wx("snow")), 0), 3);
  });
});

describe("the art", () => {
  const A = I.ART, all = (d) => d.frames.map((f) => f.join("")).join("");
  test("the pictures are exactly these, with these sizes and frame counts", () => {
    const want = {
      girl: [12, 18, 13], boy: [12, 18, 14], maio: [14, 20, 8], donkey: [20, 15, 10],
      girlSnow: [14, 20, 13], boySnow: [14, 20, 14], maioSnow: [16, 22, 8], donkeySnow: [22, 17, 10], girlShades: [14, 20, 13], boyShades: [14, 20, 14],
      armful: [10, 7, 3], basket: [8, 6, 3], gift: [3, 3, 2], note: [5, 6, 2], ting: [5, 5, 1], zed: [3, 3, 1],
      door: [14, 20, 9], sprig: [7, 10, 4], crown: [9, 9, 5], bowl: [8, 5, 3], cone: [10, 16, 1], bundle: [14, 8, 4], bush: [18, 16, 4],
    };
    assert.deepEqual(Object.keys(A).sort(), Object.keys(want).sort());
    for (const [n, [w, h, k]] of Object.entries(want)) {
      assert.deepEqual([A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length], [w, h, k], n);
      for (const f of A[n].frames) { assert.equal(f.length, h, n); for (const r of f) assert.equal(r.length, w, n); }
    }
  });
  test("yellow is the broom's: Y and J only in the broom pictures, and two centre pixels of the crown", () => {
    const broom = new Set(["sprig", "armful", "bundle", "bush", "maio", "cone", "crown"]);
    for (const [n, d] of Object.entries(A)) assert.equal(/[YJ]/.test(all(d)), broom.has(n), n);
    I.CROWN.forEach((f, i) => assert.ok((f.join("").match(/[YJ]/g) || []).length <= 2, `crown ${i}`));
  });
  test("the donkey: grey, a farm animal: nothing white, nothing above the ear tips or on its back, the bell the only brass (3 × 4)", () => {
    I.DONKEY_F.forEach((f, i) => {
      assert.doesNotMatch(f.join(""), /[nw]/, `frame ${i}`);
      for (let y = 0; y < 5; y++) for (let x = 0; x < 12; x++) assert.equal(f[y][x], ".", `frame ${i}: nothing on its back at ${x},${y}`);
      const b = [];
      f.forEach((r, y) => [...r].forEach((c, x) => { if (c === "B") b.push([x, y]); }));
      const xs = b.map((p) => p[0]), ys = b.map((p) => p[1]);
      assert.ok(b.length > 0 && Math.max(...xs) - Math.min(...xs) <= 2 && Math.max(...ys) - Math.min(...ys) <= 3, `frame ${i}: the bell`);
    });
  });
  test("three door colours, closed, ajar and open; the latch only on the closed leaf", () => {
    I.DOOR.forEach((f, i) => {
      const s = i % 3, leaf = f[9][10];
      if (s === 0) {
        assert.equal(f[10].slice(10, 12), "kk", `door ${i}: the latch`);
        assert.notEqual(leaf, "k", `door ${i}: the leaf round the latch`);
        assert.equal(f.join("").split("k").length - 1, 2, `door ${i}: no other dark pixel`);
      }
      if (s === 1) for (let y = 3; y < 20; y++) assert.equal(f[y].slice(10, 12), "kk", `door ${i}: the gap on the latch side`);
      if (s === 2) for (let y = 3; y < 19; y++) assert.match(f[y], /^xxk{10}XX$/, `door ${i}: open, row ${y}`);
    });
  });
  test("the crown's ring is one pixel thick round a clear middle; it hangs above the door", () => {
    for (const f of [0, 1, 3]) for (let y = 1; y <= 4; y++) assert.equal(I.CROWN[f][y].slice(2, 7), ".....", `crown ${f} row ${y}`);
  });
  test("the children's shades sit on the eyes (none when stooping)", () => {
    for (const body of [I.GIRL, I.BOY]) body.forEach((f, i) => { if (i !== 11) assert.ok(I.eyesOf(f), `frame ${i}`); });
  });
  test("names: no picture, decoration or internal named for another May show's things", () => {
    const bad = /doll|boneco|bench|banco|straw|palha|pole|muguet|wine|vinho|flag|cross|halo|ladder/i;
    for (const n of [...Object.keys(A), ...Object.keys(I), "maias-doors", "maias-bundle", "maias-bush"]) assert.doesNotMatch(n, bad, n);
  });
  test("the donkey can be switched off; on by default", () => {
    assert.equal(I.DONKEY.on, true);
  });
});
