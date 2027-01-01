// Osmi mart on the mock dashboard: one test for each line of the review links.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "osmi-mart-rs";
const cfg = (wx, scene) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-08", temperature: 12, condition: "sunny", phase: "afternoon", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// one long window, so that a third sequence comes
const longWindow = (p) => p.evaluate(() => { window.sfTest.SHOW.MINUTE = 900000; });
const state = () => {
  const root = document.querySelector("#skyfolk-show");
  const actors = root ? [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5) : [];
  return { names: actors.map((a) => a.dataset.sfActor), umbrella: !!(root && root.querySelector('[data-look="umbrella"]')) };
};
const has = (p, names, extra = "true") => until(p, ([names, extra]) => {
  const root = document.querySelector("#skyfolk-show");
  if (!root) return false;
  const on = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => a.dataset.sfActor);
  return names.every((n) => on.includes(n)) && !!(0, eval)(extra);
}, [names, extra], 180000);
const q = (sel) => `document.querySelector('#skyfolk-show ${sel}')`;
const noUmbrella = async (p) => assert.equal((await p.evaluate(state)).umbrella, false);

describe("Osmi mart", () => {
  h.test("street: the stall, the tall woman takes roses, the boy and the cat", async (p) => {
    await has(p, ["tall", "boy", "seller", "cat", "table", "ring"], `${q('[data-sf-actor="tall"] [data-om="roses"]')}`);
    await noUmbrella(p);
  }, { ...view, cfg: cfg() });
  h.test("choice: a hat over a bouquet; friends: two bunches of tulips", async (p) => {
    await has(p, ["man"], `${q('[data-sf-actor="man"] [data-om="big"]')} && ${q('[data-sf-actor="man"] [data-om="hat"]')}`);
    await has(p, ["young", "grey"], `${q('[data-sf-actor="young"] [data-om="mine"]')} && ${q('[data-sf-actor="grey"] [data-om="mine"]')}`);
  }, { ...view, cfg: cfg({ phase: "morning" }) });
  h.test("afternoon in turn: coins (the cat held up, the carnation), then the bench", async (p) => {
    await longWindow(p);
    await has(p, ["boy", "coins"]);
    await has(p, ["boy"], `${q('[data-sf-actor="boy"] [data-om="carn"]')}`);
    await has(p, ["gran", "boy", "bench"], `${q('[data-sf-actor="gran"] [data-om="carn"]')}`);
  }, { ...view, timeout: 400000, cfg: cfg() });
  h.test("dawn: the handcart, then the cat among the carnations", async (p) => {
    await has(p, ["seller", "cart"]);
    // parked beside the stall, the handcart still shows one of its own pictures
    await has(p, ["cart", "seller"], `${q('[data-sf-actor="seller"] [data-om="pail"]')}`);
    const shift = await p.evaluate(() => new DOMMatrixReadOnly(getComputedStyle(document.querySelector('#skyfolk-show [data-sf-actor="cart"] img')).transform).m41);
    assert.ok(shift <= 0 && shift > -12 * 62, `cart frame ${shift}`); // twelve pictures: the four and the shrinking loads
    await has(p, ["seller", "cat"], `document.querySelector('#skyfolk-show [data-om="bunch"]')`);
  }, { ...view, cfg: cfg({ phase: "dawn" }) });
  h.test("small hours: the cat alone at a bare stall", async (p) => {
    await has(p, ["cat"]);
    assert.ok(!(await p.evaluate(state)).names.includes("seller"));
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: true }) });
  h.test("dusk: the last carnation", async (p) => {
    await has(p, ["gran", "boy", "seller"], `${q('[data-sf-actor="seller"] [data-om="carn"]')}`);
    await has(p, ["coin", "apron"]);
  }, { ...view, cfg: cfg({ phase: "dusk" }) });
  h.test("night: the handcart home, then the window", async (p) => {
    await longWindow(p);
    await has(p, ["sellerHome", "cart", "cat"]);
    await until(p, () => !!document.querySelector('[data-sf-decor="om-window"] [data-om="pane"][data-lean="2"]'), null, 100000);
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }) });
  for (const [label, wx] of [["rain", { condition: "rainy", temperature: 9 }], ["snow and frost", { condition: "snowy", temperature: -3 }], ["heat", { temperature: 27 }]]) {
    h.test(`street, ${label}: no umbrella`, async (p) => {
      await has(p, ["boy", "seller"]);
      await noUmbrella(p);
    }, { ...view, cfg: cfg(wx) });
  }
});
