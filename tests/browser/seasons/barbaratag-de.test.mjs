// Barbaratag on the mock dashboard: the window and the tree on two cards; a
// twig cut and stood in the vase, one more than before; the tags; the jug; the
// bud; the weather at the tree; one thing in the hands; nothing left behind
// when a scene is stopped halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "barbaratag-de";
const ON = { ...only(ID), shows: { cultures: ["germany"] } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-12-04", temperature: 5, condition: "sunny", ...wx } });
const MORNING = { phase: "morning", rising: true }, DAWN = { phase: "dawn", rising: true }, NOON = { phase: "afternoon", rising: false };
const SMALL = { phase: "night", rising: true, condition: "clear-night" }, NIGHT = { phase: "night", rising: false, condition: "clear-night" }, DUSK = { phase: "dusk", rising: false };

// Watch every frame: what the window and the tree show, who is out, in what,
// and what is in the hands.
const install = (p) => p.evaluate(() => {
  const W = (window.__w = { twigs: [], tags: [], water: [], bud: [], gone: [], scenes: [], outfits: [], hands: 0, held: [], two: 0, umbrella: 0, streams: 0, snow: 0, falls: [], swayed: 0, max: 0, person: 0, over: 0, turned: 0 });
  const put = (a, v) => { if (a[a.length - 1] !== v) a.push(v); };
  const visible = (e) => +getComputedStyle(e).opacity > 0.3;
  const tick = () => {
    const win = T.decor("bt-window")[0], tree = T.decor("bt-tree")[0];
    if (win) {
      put(W.twigs, win.querySelectorAll("[data-twig]").length);
      put(W.tags, win.querySelectorAll("[data-tag]").length);
      put(W.water, +((win.querySelector("[data-water]") || {}).dataset || {}).water || 0);
      const b = win.querySelector("[data-bud]");
      if (b) put(W.bud, +b.dataset.bud);
      for (const f of win.querySelectorAll("[data-fall]")) if (!W.falls.includes(+f.dataset.fall)) W.falls.push(+f.dataset.fall);
    }
    if (tree) {
      put(W.gone, 3 - tree.querySelectorAll("[data-shoot]").length);
      if (tree.querySelector('[data-snow="1"]')) W.snow++;
      const c = tree.querySelector("[data-crown]");
      if (c && c.getAnimations().length) W.swayed++;
    }
    const people = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="person"]')].filter(visible);
    W.max = Math.max(W.max, people.length);
    W.person = people.length;
    for (const a of people) {
      put(W.outfits, a.dataset.outfit);
      const tw = a.querySelector('[data-bt="twig"]');
      if (tw && tw.style.zIndex !== "-1") W.over++;
      // at the bough and at the vase the twig is not mirrored on the screen (the walk off may turn, person and all)
      if (tw && a.querySelector('[data-bt="shears"]')) {
        const img = tw.querySelector("img"), m = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / parseFloat(tw.style.width));
        if (m !== ([...a.querySelectorAll("div")].some((e) => e.style.transform === "scaleX(-1)") ? 1 : 0)) W.turned++;
      }
      const held = [...a.querySelectorAll("img[data-bt], [data-bt]")].filter((e) => visible(e) && !e.closest("[data-sf-leaving]")).map((e) => e.dataset.bt);
      for (const k of held) if (!W.held.includes(k)) W.held.push(k);
      if (held.length > 1 && !(held.length === 2 && held.includes("twig") && held.includes("shears"))) W.two++;
      if (a.querySelector('[data-look="umbrella"]')) W.umbrella++;
    }
    if (document.querySelector("#skyfolk-show [data-bt-stream]")) W.streams++;
    requestAnimationFrame(tick);
  };
  tick();
});
const W = (p) => p.evaluate(() => window.__w);
const last = (a) => a[a.length - 1];
const gone = (p) => until(p, () => window.__w.max > 0 && window.__w.person === 0, null, 60000);

describe("Barbaratag", () => {
  h.test("the morning: one twig stands though dawn was never played; a second is cut in a coat and set in without one", async (p) => {
    await install(p);
    await until(p, () => window.__w.twigs.includes(2), null, 60000);
    const w = await W(p);
    assert.deepEqual(w.twigs, [1, 2]);
    assert.deepEqual(w.gone, [1, 2]);
    assert.deepEqual(w.outfits, ["coat", "pull"]);
    assert.ok(w.held.includes("shears") && w.held.includes("twig"));
    assert.equal(w.two, 0);
    assert.equal(w.max, 1);
    assert.equal(w.over, 0, "no twig over the face");
    assert.equal(w.turned, 0, "the twig is never turned over in the hand");
    assert.deepEqual(w.water, [2]);
  }, { cfg: cfg(MORNING) });

  h.test("dawn: an empty vase with water", async (p) => {
    await install(p);
    await until(p, () => window.__w.twigs.includes(1), null, 60000);
    const w = await W(p);
    assert.deepEqual([w.twigs, w.water], [[0, 1], [2]]);
  }, { cfg: cfg(DAWN) });

  h.test("the small hours: no water, then filled from the jug in two steps; the tree keeps its shoots", async (p) => {
    await install(p);
    await until(p, () => window.__w.water.includes(2), null, 60000);
    const w = await W(p);
    assert.deepEqual(w.water, [0, 1, 2]);
    assert.deepEqual([w.twigs, w.gone, w.held], [[0], [0], ["jug"]]);
    assert.ok(w.streams > 0);
  }, { cfg: cfg(SMALL) });

  h.test("the afternoon: three twigs, a tag hung, then the second; never three", async (p) => {
    await install(p);
    await until(p, () => window.__w.tags.includes(2), null, 90000);
    const w = await W(p);
    assert.deepEqual([w.twigs, w.tags, w.held], [[3], [0, 1, 2], ["tag"]]);
    assert.equal(w.two, 0);
  }, { cfg: cfg(NOON) });

  h.test("dusk: three twigs, two tags, the water a little higher", async (p) => {
    await install(p);
    await until(p, () => window.__w.water.includes(3), null, 60000);
    const w = await W(p);
    assert.deepEqual([w.twigs, w.tags, w.water], [[3], [2], [2, 3]]);
  }, { cfg: cfg(DUSK) });

  h.test("night: the bud swells in two steps and stays; a quiet scene follows", async (p) => {
    await install(p);
    await until(p, () => window.__w.bud.includes(2), null, 60000);
    await gone(p);
    await until(p, () => window.__w.person === 1, null, 30000);
    const w = await W(p);
    assert.deepEqual([w.bud, w.twigs, w.tags], [[0, 1, 2], [3], [2]]);
  }, { cfg: cfg(NIGHT) });

  h.test("rain: a hooded rain coat at the tree, rain behind the glass, no umbrella", async (p) => {
    await install(p);
    await until(p, () => window.__w.twigs.includes(2), null, 60000);
    const w = await W(p);
    assert.deepEqual(w.outfits, ["rain", "pull"]);
    assert.deepEqual([w.umbrella, w.falls], [0, [0]]);
  }, { cfg: cfg({ ...MORNING, condition: "rainy" }) });

  h.test("snow and frost: a scarf, snow on the boughs, flakes behind the glass", async (p) => {
    await install(p);
    await until(p, () => window.__w.twigs.includes(2), null, 60000);
    const w = await W(p);
    assert.equal(w.outfits[0], "scarf");
    assert.ok(w.snow > 0);
    assert.deepEqual(w.falls, [2]);
  }, { cfg: cfg({ ...MORNING, condition: "snowy", temperature: -6 }) });

  h.test("storm: the crown sways", async (p) => {
    await install(p);
    await until(p, () => window.__w.swayed > 0 && window.__w.falls.includes(1), null, 30000);
  }, { cfg: cfg({ ...MORNING, condition: "lightning-rainy" }) });

  h.test("33 degrees: no coat, no snow", async (p) => {
    await install(p);
    await until(p, () => window.__w.twigs.includes(2), null, 60000);
    const w = await W(p);
    assert.deepEqual([w.outfits, w.snow], [["pull"], 0]);
  }, { cfg: cfg({ ...MORNING, temperature: 33 }) });

  h.test("a card that is narrow: along the bottom of the screen with one twig in the hand", async (p) => {
    await install(p);
    await until(p, () => window.__w.person === 1 && window.__w.held.includes("twig"), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("bt-window").length), 0);
  }, { cfg: cfg(MORNING), viewport: PHONE, query: { cols: "4", stack: "0" } });

  h.test("stopped halfway (scroll, then hidden): no error, nothing left", async (p) => {
    await install(p);
    await until(p, () => window.__w.held.includes("shears"), null, 30000);
    await p.evaluate(() => window.scrollBy(0, 40));
    await p.waitForTimeout(1500);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor], [data-bt-stream]').length), 0);
    assert.deepEqual(p.errs, []);
  }, { cfg: cfg(MORNING) });
});
