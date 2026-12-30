// Noël en Provence on the mock dashboard, one test a review link: the thirteen
// dishes, the cloths, the shepherds; the week's small tasks and the crib; the
// manger, the feast, the crumbs; the weathers; narrow cards; a scene stopped
// halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "noel-provencal-fr";
const ON = { ...only(ID), shows: { cultures: ["france"] } };
// part: "day" or "lead"; idx: the day of the part
const cfg = (part, idx, date, phase, rising, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}:${idx}`, preview: { date, phase, rising, temperature: 5, condition: "sunny", ...wx } });
const CLEAR = { condition: "clear-night" };
const eve = (phase, wx) => cfg("day", 0, "2027-12-24", phase, phase === "morning", wx);
const NIGHT = (wx) => eve("night", { ...CLEAR, ...wx });

// Watch every frame and keep what was ever on the screen.
const install = (p) => p.evaluate(() => {
  const W = (window.__w = { who: [], dishes: 0, cloths: [], candles: 0, high: [], santons: [], manger: [], holly: 0, carried: [], fingers: [], setting: [], worn: [], drops: 0, measure: 0, span: 0, mouse: [], cloak: 0, head: [], nougat: [], passed: 0, under: 0, looks: [], sleeves: 0, pane: [], umbrella: 0, saucerTable: 0, ribbon: 0, cupboard: [], road: [], moon: 0, hands: [] });
  const add = (a, v) => { if (v != null && !a.includes(v)) a.push(v); };
  const all = (q) => [...document.querySelectorAll(q)];
  const tick = () => {
    const room = T.decor("np-room")[0];
    if (room) {
      const q = (s) => [...room.querySelectorAll(s)];
      W.dishes = Math.max(W.dishes, q("[data-dish]").length);
      const t = room.querySelector("[data-cloths]");
      if (t) add(W.cloths, +t.dataset.cloths);
      W.candles = Math.max(W.candles, q('[data-candle="1"]').length);
      W.saucerTable = Math.max(W.saucerTable, q('[data-wheat="table"]').length);
      for (const e of q('[data-wheat="sill"]')) add(W.high, +e.dataset.high);
      add(W.santons, q("[data-santon]").length || null);
      const m = room.querySelector("[data-manger]");
      if (m) add(W.manger, +m.dataset.manger);
      W.holly += q("[data-holly]").length;
      for (const [k, s] of [["fog", "[data-fog]"], ["frost", "[data-frost]"], ["open", '[data-window="open"]'], ["shutter", "[data-shutter]"], ["sill", "[data-sillsnow]"], ["rain", '[data-fall="0"]'], ["snow", '[data-fall="2"]']]) if (room.querySelector(s)) add(W.pane, k);
      const b = room.querySelector("[data-branch]");
      if (b && b.getAnimations().length) add(W.pane, "lash");
    }
    for (const a of all("#skyfolk-show [data-sf-actor]")) {
      if (+getComputedStyle(a).opacity < 0.3) continue;
      add(W.who, a.dataset.sfActor);
      if (a.dataset.sleeves) W.sleeves++;
      if (a.dataset.look) add(W.looks, a.dataset.look);
      if (a.querySelector('[data-look="umbrella"]')) W.umbrella++;
    }
    for (const e of all("#skyfolk-show [data-carried]")) add(W.carried, e.dataset.carried);
    for (const e of all("#skyfolk-show [data-fingers]")) add(W.fingers, +e.dataset.fingers);
    for (const e of all("#skyfolk-show [data-setting]")) add(W.setting, +e.dataset.setting);
    W.drops += all("#skyfolk-show [data-drop]").length;
    W.measure += all("#skyfolk-show [data-measure]").length;
    W.span += all("#skyfolk-show [data-np-span]").length;
    // everybody of the family has two hands, no more, at every frame
    for (const [name, who] of [["grandmother", "gran"], ["girl", "girl"], ["boy", "boy"], ["father", "father"]]) {
      if (!all(`#skyfolk-show [data-sf-actor="${name}"]`).length) continue;
      const n = all(`#skyfolk-show [data-np-hand="${who}"]`).length;
      if (n !== 2) add(W.hands, `${name}:${n}`);
    }
    W.cloak += all("#skyfolk-show [data-cloak]").length;
    W.passed += all("#skyfolk-show [data-passed]").length;
    W.ribbon += all('#skyfolk-show [data-saucer="ribbon"]').length;
    W.moon += all("[data-moonlight]").length + T.decor("np-room").filter((e) => e.querySelector("[data-moonlight]")).length;
    for (const e of all("#skyfolk-show [data-mouse]")) add(W.mouse, e.dataset.mouse);
    for (const e of all("#skyfolk-show [data-head]")) add(W.head, e.dataset.head);
    for (const e of all("#skyfolk-show [data-nougat]")) add(W.nougat, e.dataset.nougat);
    for (const e of all("#skyfolk-show [data-np-under]")) W.under++;
    for (const e of all("#skyfolk-show [data-cloth]")) add(W.worn, e.dataset.cloth);
    requestAnimationFrame(tick);
  };
  tick();
});
const W = (p) => p.evaluate(() => window.__w);
const wait = (p, fn, t = 90000) => until(p, fn, null, t);
const run = (name, c, body, o = {}) => h.test(name, async (p) => { await install(p); try { await body(p); assert.deepEqual((await W(p)).hands, [], "two hands each"); } catch (e) { console.log(name, JSON.stringify(await W(p))); throw e; } }, { cfg: c, ...o });

describe("Noël en Provence, the 24th", () => {
  run("night: thirteen dishes set out, three candles, the girl counts to ten, the boy lends three", NIGHT(), async (p) => {
    await wait(p, () => window.__w.carried.includes("bread") && window.__w.carried.includes("mandarin"));
    const w = await W(p);
    assert.equal(w.setting.length, 13);
    assert.equal(w.dishes, 13);
    assert.equal(w.candles, 3);
    assert.equal(w.saucerTable, 3);
    assert.ok(w.cloths.includes(3));
    for (const n of [1, 5, 3]) assert.ok(w.fingers.includes(n), `${n} fingers`);
    for (const who of ["grandmother", "father", "girl", "boy"]) assert.ok(w.who.includes(who), who);
  }, { timeout: 150000 });

  run("dusk: three cloths, saucers with ribbons, holly, three candles", eve("dusk"), async (p) => {
    await wait(p, () => window.__w.candles === 3 && window.__w.ribbon > 0);
    const w = await W(p);
    assert.deepEqual(w.cloths, [0, 1, 2, 3]);
    assert.ok(w.holly > 0);
    for (const who of ["grandmother", "father", "girl", "boy"]) assert.ok(w.who.includes(who), who);
  }, { timeout: 150000 });

  run("night, second sequence: drum, two shepherds, the lamb's cart; the cloak over the lamb", NIGHT(), async (p) => {
    await wait(p, () => window.__w.head.includes("covered"), 180000);
    const w = await W(p);
    for (const who of ["drummer", "shepherd-young", "shepherd-old", "lamb-cart"]) assert.ok(w.who.includes(who), who);
    assert.ok(w.head.includes("up"), "the lamb lifts its head");
    assert.ok(w.cloak > 0);
  }, { timeout: 200000 });

  run("morning: three cloths from the cupboard on the boy's arms", eve("morning"), async (p) => {
    await wait(p, () => ["grandmother", "boy", "girl"].every((n) => window.__w.who.includes(n)) && window.__w.worn.length > 0, 150000);
    assert.deepEqual((await W(p)).cloths, [0], "the table still bare");
  }, { timeout: 180000 });
});

describe("Noël en Provence, the week before and the days after", () => {
  run("17 December: the wheat a finger high, watered and measured", cfg("lead", 0, "2027-12-17", "morning", true), async (p) => {
    await wait(p, () => window.__w.span > 0);
    const w = await W(p);
    assert.deepEqual(w.high, [5]);
    assert.ok(w.drops > 0 && w.measure > 0);
    assert.ok(w.who.includes("boy") && w.who.includes("girl"));
  });
  run("23 December: the wheat over a hand high", cfg("lead", 6, "2027-12-23", "morning", true), async (p) => {
    await wait(p, () => window.__w.high.length > 0);
    assert.deepEqual((await W(p)).high, [14]);
  });
  run("19 December: the fishwife unwrapped and set in the moss", cfg("lead", 2, "2027-12-19", "afternoon", false), async (p) => {
    await wait(p, () => window.__w.santons.includes(3));
    const w = await W(p);
    assert.deepEqual(w.santons, [2, 3]);
    assert.ok(w.carried.includes("santon"));
    assert.deepEqual(w.manger, [0]);
  });
  run("23 December: Mary and Joseph beside an empty manger", cfg("lead", 6, "2027-12-23", "afternoon", false), async (p) => {
    await wait(p, () => window.__w.santons.includes(8));
    assert.deepEqual((await W(p)).manger, [0]);
  });
  run("20 December, night: a mouse among the sheep, by moonlight", cfg("lead", 3, "2027-12-20", "night", false, CLEAR), async (p) => {
    await wait(p, () => window.__w.mouse.includes("still") && window.__w.mouse.includes("run"));
    const w = await W(p);
    assert.ok(w.moon > 0);
    assert.deepEqual(w.who, []);
  });
  run("25 December, small hours: a lamp, the infant laid in the manger", cfg("day", 1, "2027-12-25", "night", true, CLEAR), async (p) => {
    await wait(p, () => window.__w.manger.includes(1));
    const w = await W(p);
    assert.deepEqual(w.manger, [0, 1]);
    assert.ok(w.carried.includes("lamp") && w.carried.includes("infant"));
    assert.ok(w.who.includes("grandmother") && w.who.includes("girl"));
  });
  run("25 December, afternoon: two cloths, a dish handed on", cfg("day", 1, "2027-12-25", "afternoon", false), async (p) => {
    await wait(p, () => window.__w.passed > 0);
    assert.deepEqual((await W(p)).cloths, [2]);
  });
  run("26 December: one cloth, four hands over the last nougat", cfg("after", 0, "2027-12-26", "morning", true), async (p) => {
    await wait(p, () => window.__w.nougat.includes("broken") || window.__w.carried.includes("nougat"), 150000);
    const w = await W(p);
    assert.deepEqual(w.cloths, [1]);
    assert.ok(w.carried.includes("nougat"));
    for (const who of ["grandmother", "father", "girl", "boy"]) assert.ok(w.who.includes(who), who);
  }, { timeout: 150000 });
  run("a hot 26 December: the window open, sleeves rolled", cfg("after", 0, "2027-12-26", "morning", true, { temperature: 28 }), async (p) => {
    await wait(p, () => window.__w.sleeves > 0 && window.__w.pane.includes("open"));
  });
});

describe("Noël en Provence in weather", () => {
  const roadWith = (name, wx, look, pane, more) => run(name, NIGHT(wx), async (p) => {
    await wait(p, () => window.__w.who.includes("shepherd-old") && window.__w.who.includes("lamb-cart"), 180000);
    const w = await W(p);
    assert.ok(w.looks.includes(look), look);
    if (pane) assert.ok(w.pane.includes(pane), pane);
    assert.equal(w.umbrella, 0);
    if (more) await more(p, w);
  }, { timeout: 200000 });
  roadWith("rain: drops on the pane, hoods, no umbrella", { condition: "rainy" }, "rain", "rain");
  roadWith("strong wind: cloaks to one side, the branch lashes", { condition: "windy" }, "wind", "lash");
  roadWith("snow and frost: snow on the sill, frost, sheepskins", { condition: "snowy", temperature: -3 }, "fine", "sill", async (p, w) => {
    assert.ok(w.pane.includes("frost") && w.pane.includes("snow"));
  });
  run("storm: half-closed shutters, the table, no shepherds", NIGHT({ condition: "lightning-rainy" }), async (p) => {
    await wait(p, () => window.__w.carried.includes("bread"));
    const w = await W(p);
    assert.ok(w.pane.includes("shutter"));
    assert.ok(!w.who.some((n) => n === "drummer" || n.startsWith("shepherd")));
    assert.equal(w.umbrella, 0);
  }, { timeout: 150000 });
});

describe("Noël en Provence on narrow cards, and stopped halfway", () => {
  run("no card for the room: the shepherds along the bottom", NIGHT(), async (p) => {
    await wait(p, () => window.__w.who.includes("shepherd-old"), 60000);
    assert.equal(await p.evaluate(() => T.decor("np-room").length), 0);
  }, { viewport: PHONE, query: { cols: "4", stack: "0" } });

  run("390 px: the room and the dishes", NIGHT(), async (p) => {
    await wait(p, () => window.__w.setting.length > 2, 60000);
  }, { viewport: PHONE });

  for (const [name, c, ready] of [
    ["the dishes", NIGHT(), () => window.__w.setting.length > 2],
    ["the watering", cfg("lead", 0, "2027-12-17", "morning", true), () => window.__w.drops > 0],
  ]) run(`stopped halfway in ${name} (scroll, then hidden): no error, nothing left`, c, async (p) => {
    await wait(p, ready);
    await p.evaluate(() => window.scrollBy(0, 40));
    await p.waitForTimeout(1500);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor], #skyfolk-show [data-sf-tied]").length), 0);
    assert.deepEqual(p.errs, []);
  });

  run("reduced motion: no error", NIGHT(), async (p) => {
    await p.waitForTimeout(3000);
    assert.deepEqual(p.errs, []);
  }, { reduced: true });
});
