// lilanje-rs on the mock dashboard: what each part shows.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only, LATER } from "../lib/helpers.mjs";

const h = harness();
const cfg = (part, preview) => ({ ...only("lilanje-rs"), seasonal_preview: `lilanje-rs:${part}`, preview });
const actor = (p, name, n = 1) => until(p, ([name, n]) => document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`).length >= n, [name, n], LATER);
const lit = () => document.querySelectorAll('#skyfolk-show [data-look="lila"] .glow').length;

describe("lilanje-rs", () => {
  h.test("lead: a grandmother and a child at the stall, the lila bought and carried unlit", async (p) => {
    await actor(p, "child");
    await actor(p, "grandparent");
    await until(p, () => T.decor("lile-stall").length === 1, null, LATER);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="lila"]'), null, LATER);
    assert.equal(await p.evaluate(lit), 0, "nothing burns on the days before");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }) });

  h.test("day at dusk: the children's lilas are lit and a grown-up walks with them", async (p) => {
    await actor(p, "child", 2);
    await actor(p, "grandparent");
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-look="lila"] .glow').length >= 2, null, LATER);
    const glows = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-look="lila"] .glow')].map((g) => getComputedStyle(g).animationName));
    assert.ok(glows.every((a) => a === "none"), "the glow is steady");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }) });

  h.test("day in the evening: the crossroads fire, people beside it and nobody on it", async (p) => {
    await until(p, () => T.decor("lile-fire").length === 1, null, LATER);
    await actor(p, "villager", 2);
    await actor(p, "child");
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="villager"]')].some((e) => +getComputedStyle(e).opacity > 0.9), null, LATER);
    for (let i = 0; i < 6; i++) {
      const near = await p.evaluate(() => {
        const f = document.querySelector('[data-sf-decor="lile-fire"] .ember-f, .ember-f').getBoundingClientRect();
        return [...document.querySelectorAll("#skyfolk-show .a[data-sf-actor]")].filter((e) => +getComputedStyle(e).opacity > 0.5)
          .map((e) => e.getBoundingClientRect()).filter((r) => r.right > f.left - 6 && r.left < f.right + 6 && r.bottom > f.top && r.top < f.bottom).length;
      });
      assert.equal(near, 0, "nobody at the fire");
      await p.waitForTimeout(700);
    }
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }) });

  h.test("after at dusk: the youngest light a kept-back lila at the door", async (p) => {
    await until(p, () => T.decor("lile-door").length === 1, null, LATER);
    await actor(p, "child");
    await actor(p, "grandparent");
    await until(p, () => document.querySelector('#skyfolk-show [data-look="lila"] .glow'), null, LATER);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "dusk" }) });

  h.test("rain: the line is short and there is a porch", async (p) => {
    await until(p, () => T.decor("lile-porch").length === 1, null, LATER);
    await actor(p, "child", 2);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]').length), 2);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dusk" }) });
});
