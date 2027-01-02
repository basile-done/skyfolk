// La Noche que Nadie Duerme on the mock dashboard, one assertion for each
// review line: the fret lifted, the bucket, the brush, coffee, the strings,
// the first mould, the dyeing, the waiting row, the float, the crowd, the
// blurred band, the sweeping, the sleepers, the rain, a narrow phone.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "noche-que-nadie-duerme-mx";
const ON = { ...only(ID), shows: { cultures: ["mexico"], holidays: { [ID]: true } } };
const cfg = (day, wx) => ({ ...ON, seasonal_preview: `${ID}:day:${day}`, preview: { date: `2027-08-${14 + day}`, temperature: 14, ...wx } });
const HOME = { mode: "window", viewport: { width: 390, height: 844 }, query: { demo: "home" } };
const NIGHT = { condition: "clear-night", phase: "night", rising: false };
const SMALL = { condition: "clear-night", phase: "night", rising: true };
const W = 90000;
const install = (p) => p.evaluate(() => {
  window.sfTest.SHOW.MINUTE = 900000; // one long window, so that the turns follow
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5 && getComputedStyle(a).visibility === "visible");
  window.__p = (name) => __seen(name).map((a) => a.dataset.p);
  window.__has = (name, look) => __seen(name).some((a) => a.querySelector(`[data-look="${look}"]:not([data-sf-leaving])`));
  window.__n = (sel) => { const r = T.decor("nn-street").pop(); return r ? r.querySelectorAll(`[data-nn="${sel}"]`).length : 0; };
  window.__states = () => { const r = T.decor("nn-street").pop(); return r ? [...r.querySelectorAll('[data-nn="tile"]')].map((t) => t.dataset.state) : []; };
  window.__x = (name) => __seen(name).map((a) => { const b = a.getBoundingClientRect(); return b.x + b.width / 2; });
  window.__kinds = (state) => { const r = T.decor("nn-street").pop(); return r ? [...new Set([...r.querySelectorAll(`[data-nn="tile"][data-state="${state}"]`)].map((t) => t.dataset.k))].sort() : []; };
});

// while the moulds are at work: the least room between any two at the carpet's
// edge, and how near the stage's two ends somebody comes (px)
const watch = (p) => p.evaluate(() => {
  window.__room = 999; window.__end = 999;
  setInterval(() => {
    if (!__seen("mould").length || __seen("granny").length) return;
    const xs = ["maker", "girl", "mother", "father", "young"].flatMap((w) => __x(w)).sort((a, b) => a - b), box = T.decor("nn-street").pop()?.getBoundingClientRect();
    if (!box || xs.length < 2) return;
    xs.forEach((x, i) => { if (i) __room = Math.min(__room, x - xs[i - 1]); });
    __end = Math.min(__end, xs[0] - box.left, box.right - xs[xs.length - 1]);
  }, 60);
});
const roomy = async (p) => { const [room, end] = await p.evaluate(() => [__room, __end]); assert.ok(room >= 29 && room < 999, `room ${room}`); assert.ok(end >= 18, `end ${end}`); };

describe("La Noche que Nadie Duerme", () => {
  h.test("lines 1 to 4: the fret lifted by two, the bucket, the brush, coffee and a yawn", async (p) => {
    await install(p);
    await watch(p);
    // 1: the old maker and the girl lift; strings, frets, flower, bird, five kneeling
    await until(p, () => __p("maker")[0] === "lift" && __p("girl")[0] === "lift" && __kinds("sharp").length === 4, null, W);
    assert.ok(await p.evaluate(() => __states().includes("outlined")));
    assert.deepEqual(await p.evaluate(() => __kinds("sharp")), ["bird", "diamond", "flower", "fret"]);
    assert.ok(await p.evaluate(() => __n("lamp") >= 3 && __n("orn") >= 3 && __seen("tin").length >= 4));
    assert.equal(await p.evaluate(() => ["maker", "girl", "mother", "father", "young"].filter((w) => __seen(w).length).length), 5);
    // 2: the boy with the bucket in both arms
    await until(p, () => __has("boy", "bucket"), null, W);
    // 3: the brush, then the row a mould further on
    await until(p, () => __has("maker", "brush"), null, W);
    const x = () => p.evaluate(() => __seen("maker")[0].getBoundingClientRect().x);
    const was = await x();
    await until(p, () => !__has("maker", "brush") && __p("maker")[0] === "set", null, W);
    assert.ok(await x() > was + 8);
    // it fills until no gap is left
    await until(p, () => __states().length > 8 && __states().every((s) => s === "sharp"), null, W);
    // 4: coffee with pot and tray, on their heels, a yawn
    await roomy(p);
    await until(p, () => __has("granny", "pot") && __has("granny", "tray"), null, W);
    // she goes along the kerb's side, never over the carpet
    const [feet, carpet] = await p.evaluate(() => [__seen("granny")[0].getBoundingClientRect().bottom - 18, T.decor("nn-street").pop().querySelector('[data-nn="tile"]').getBoundingClientRect().top]);
    assert.ok(feet <= carpet - 8, `grandmother's feet ${feet}, the carpet ${carpet}`);
    await until(p, () => __has("father", "cup"), null, W);
    await until(p, () => __p("father")[0] === "yawn", null, W);
    assert.ok(await p.evaluate(() => ["sit", "cup", "sip", "flex"].includes(__p("maker")[0])));
  }, { ...HOME, cfg: cfg(0, NIGHT), timeout: 400000 });

  h.test("lines 5 and 6: ladders, strings and lamps; the chalked string and the first mould", async (p) => {
    await install(p);
    await until(p, () => __seen("ladder").length === 2 && __n("lamp") >= 3, null, W);
    await until(p, () => { const l = [...T.decor("nn-street").pop().querySelectorAll('[data-nn="lamp"]')]; return l.length && l.every((x) => x.dataset.lit === "1"); }, null, W);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-nn="cord"]') && __states().length > 8 && __states().every((s) => s === "outlined"), null, W);
    await until(p, () => __seen("mould").length === 1 && __p("maker")[0] === "look", null, W);
  }, { ...HOME, cfg: cfg(0, { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 200000 });

  h.test("line 7: the dyeing, a tub, four heaps, the blue hand shown", async (p) => {
    await install(p);
    await until(p, () => __p("boy")[0] === "tell", null, W);
    assert.deepEqual(await p.evaluate(() => [__seen("tub").length, __seen("heap").length, __seen("boy")[0].dataset.sheet]), [1, 4, "boy_plain_d"]);
    // the paddle leans in the tub while she talks, and is taken up again
    assert.ok(await p.evaluate(() => __seen("paddle-in").length === 1 && !__has("maker", "paddle")));
    await until(p, () => !__seen("paddle-in").length && __has("maker", "paddle"), null, W);
  }, { ...HOME, cfg: cfg(0, { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("lines 8 to 11: the waiting row, the float and the hats, the crowd, the blurred band", async (p) => {
    await install(p);
    // 8: a whole carpet, neighbours on the kerb, nobody on it
    await until(p, () => __seen("maker").length === 1 && __seen("far").length === 1, null, W);
    assert.deepEqual(await p.evaluate(() => __kinds("sharp")), ["bird", "diamond", "flower", "fret"]);
    const [tile, near, feet] = await p.evaluate(() => [T.decor("nn-street").pop().querySelector('[data-nn="tile"]').getBoundingClientRect().top, T.decor("nn-street").pop().querySelector('[data-nn="tile"]').getBoundingClientRect().top + 24, Math.max(...["maker", "father", "mother", "granny"].map((w) => __seen(w)[0].getBoundingClientRect().bottom - 18))]);
    assert.ok(feet <= tile + 2, `feet ${feet} on the carpet at ${tile}`);
    assert.ok(await p.evaluate((y) => ["girl", "young"].every((w) => __seen(w)[0].getBoundingClientRect().bottom - 18 >= y), near), "two on the near kerb");
    // 9: four pullers, two ropes, the float, hats off
    await until(p, () => __seen("float").length === 1 && __seen("rope").length === 2, null, W);
    await until(p, () => __p("mother").includes("chest"), null, W);
    assert.equal(await p.evaluate(() => ["pullA", "pullB", "pullC", "pullD"].filter((w) => __seen(w).length).length), 4);
    // 10: the crowd walks, and the marks show
    await until(p, () => {
      const st = __states(), cart = __x("float")[0], box = T.decor("nn-street").pop().querySelector('[data-nn="tile"]').getBoundingClientRect();
      if (!(cart > box.x + 150 && cart < box.x + 260)) return false;
      const ahead = st.slice(Math.ceil((cart + 24 - box.x) / 28) + 1), order = ["sharp", "prints", "marked", "blur"], at = st.map((s) => order.indexOf(s));
      return __seen("walkA").length === 1 && st[0] === "blur" && ahead.every((s) => s === "sharp" || s === "prints") && at.every((v, i) => !i || v <= at[i - 1]);
    }, null, W);
    await until(p, () => __has("father", "rider"), null, W);
    // 11: the blurred band, petals, the dog
    await until(p, () => __seen("dog").length === 1 && __kinds("blur").length === 4, null, W);
    assert.ok(await p.evaluate(() => __n("petal") >= 8 && !__seen("maker").length));
  }, { ...HOME, cfg: cfg(1, SMALL), timeout: 400000 });

  h.test("line 12: dawn, the heaps and the moulds into the handcart", async (p) => {
    await install(p);
    await until(p, () => __has("maker", "mould") && __has("father", "broom"), null, W);
    await until(p, () => __seen("grey").length === 2, null, W);
    await until(p, () => __has("maker", "rag"), null, W);
    await until(p, () => __states().length > 8 && __states().every((s) => s === "tint"), null, W);
    await until(p, () => __states().includes("blur") && __has("father", "broom"), null, W);
  }, { ...HOME, cfg: cfg(1, { condition: "sunny", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("line 13: morning, the grandmother and the boy asleep, the handprint", async (p) => {
    await install(p);
    await until(p, () => __p("granny")[0] === "chair" && __has("granny", "pot") && __p("boy")[0] === "boysleep", null, W);
    assert.deepEqual(await p.evaluate(() => [__n("door"), __seen("dogasleep").length, __seen("chair").length]), [1, 1, 1]);
  }, { ...HOME, cfg: cfg(1, { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("line 14: rain, sheets on poles, the run stretch scraped and made sharp, capes", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-nn="sheet"]') && __kinds("ran").length === 2, null, W);
    await until(p, () => __has("maker", "board"), null, W);
    await until(p, () => __p("maker")[0] === "lift", null, W);
    assert.ok(await p.evaluate(() => __kinds("ran").length === 1 && __seen("maker")[0].dataset.sheet.startsWith("maker_rain") && !document.querySelector('[data-look="umbrella"]')));
  }, { ...HOME, cfg: cfg(0, { ...NIGHT, condition: "rainy" }), timeout: 200000 });

  h.test("storm: five close together under the low sheet, each in a place of their own", async (p) => {
    await install(p);
    await watch(p);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-nn="tie"]') && __has("young", "tie") && __has("maker", "board"), null, W);
    const x = await p.evaluate(() => ["maker", "girl", "mother", "father", "young"].map((w) => __x(w)[0]));
    assert.ok(x[4] - x[0] <= 184, `${x}`);
    assert.ok(await p.evaluate(() => ["maker", "girl", "mother", "father", "young"].every((w) => __seen(w)[0].dataset.sheet.startsWith(`${w}_rain`))));
    await until(p, () => __states().length > 8 && __states().every((s) => s === "sharp"), null, W);
    await roomy(p);
  }, { ...HOME, cfg: cfg(0, { ...NIGHT, condition: "lightning-rainy" }), timeout: 200000 });

  h.test("the heat: one jar of water, always in somebody's hands or on the ground", async (p) => {
    await install(p);
    await until(p, () => __has("maker", "jug"), null, 180000);
    await p.evaluate(() => { window.__jars = new Set(); setInterval(() => { if (!__seen("young").length) return; __jars.add(__seen("jug").length + ["maker", "girl", "mother", "father", "boy", "young"].filter((w) => __has(w, "jug")).length); }, 50); });
    await until(p, () => __has("young", "jug"), null, W);
    await until(p, () => __seen("jug").length === 1, null, W);
    assert.deepEqual(await p.evaluate(() => [...__jars]), [1]);
  }, { ...HOME, cfg: cfg(0, { ...NIGHT, temperature: 30 }), timeout: 300000 });

  h.test("the afternoon: grandmother and the handcart are in the street before the barrier comes", async (p) => {
    await install(p);
    await until(p, () => __seen("handcart").length === 1 && __seen("granny").length === 1, null, W);
    assert.ok(await p.evaluate(() => !__seen("father").length && __x("barrier").every((x) => x < __x("handcart")[0])));
    await until(p, () => __has("father", "broom") && !__seen("granny").length, null, W);
  }, { ...HOME, cfg: cfg(0, { condition: "sunny", phase: "afternoon", rising: false }), timeout: 120000 });

  h.test("line 15: no wide card, a kneeling row along the bottom under the lamps", async (p) => {
    await install(p);
    await until(p, () => __p("maker")[0] === "lift", null, W);
    const got = await p.evaluate(() => { const g = document.querySelector('#skyfolk-show [data-nn="ground"]'); return g && [Math.round(g.getBoundingClientRect().bottom), g.querySelectorAll('[data-nn="lamp"]').length >= 3, __seen("father").length]; });
    assert.deepEqual(got, [844, true, 1]);
  }, { mode: "window", viewport: { width: 390, height: 844 }, query: { cols: "4", stack: "0" }, cfg: cfg(0, NIGHT), timeout: 200000 });
});
