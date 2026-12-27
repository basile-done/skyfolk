// 1 Mai (Romania) on the mock dashboard: the morning (the grill on a card,
// smoke, the mici browning, the table laid), dawn (the coals lit), the
// afternoon (the plate to the table, the ball, the board game), dusk, the
// evening's pack-up, rain (umbrellas, the blanket under its sheet), the coast
// along the bottom of the screen, and the real date. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "unu-mai-ro";
const SUNNY = { condition: "sunny", phase: "afternoon", temperature: 16 };
const cfg = (pv, wx = {}) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...SUNNY, ...wx } });
// Page helpers: the actors that can be seen, the frame a thing of the camp
// shows, what an actor carries.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__thing = (kind, fw) => {
    const b = T.decor(`unu-mai-${kind}`)[0], img = b && b.querySelector(".pic img");
    const m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform);
    return img ? (m ? Math.round(-m[1] / fw) + 0 : 0) : null;
  };
  window.__wears = (a, prop) => !!a.querySelector(`[data-look="${prop}"]`);
});
// (frame widths: the grill 48 px, the table 52, the blanket 60)
const run = (name, wx, body, timeout = 90000) => h.test(name, async (p) => { await install(p); await body(p); }, { mode: "window", cfg: cfg(`${ID}:day`, wx), timeout });

describe("1 Mai", () => {
  run("morning: the grill smokes on a card, the mici go from raw to brown, the table is laid", { phase: "morning" }, async (p) => {
    await until(p, () => __thing("grill", 48) === 2 && __thing("table", 52) != null, null, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("unu-mai-grill")[0].querySelector(".smk > *"), null, 10000);
    await until(p, () => __thing("table", 52) === 1, null, 30000);
    await until(p, () => __thing("grill", 48) === 4, null, 40000);
  });
  run("dawn: he carries the grill in and lights it", { phase: "dawn", temperature: 10 }, async (p) => {
    await until(p, () => __seen("griller").some((a) => __wears(a, "kit")), null, 20000);
    await until(p, () => __thing("grill", 48) === 1, null, 30000);
    await until(p, () => __seen("mother").length === 1 && __seen("child").length === 1, null, 20000);
  });
  run("afternoon: the plate to the table, then the ball and the board game", {}, async (p) => {
    await until(p, () => __thing("table", 52) === 2, null, 40000);
    await until(p, () => __thing("blanket", 60) >= 2, null, 40000);
    await until(p, () => __seen("child").length === 1 && __seen("mother").length === 1, null, 10000);
  }, 120000);
  run("dusk: music on the blanket, a note rises", { phase: "dusk" }, async (p) => {
    await until(p, () => __thing("blanket", 60) >= 2, null, 20000);
    await until(p, () => document.querySelector("#skyfolk-show .note"), null, 30000);
  });
  run("evening: the camp is packed and they walk home with their things", { phase: "night" }, async (p) => {
    await until(p, () => __seen("griller").some((a) => __wears(a, "board")), null, 40000);
    await until(p, () => T.decor("unu-mai-grill").length === 0 && T.decor("unu-mai-blanket").length === 0, null, 20000);
  });
  run("rain: umbrellas, the lid on the grill, the blanket under a sheet", { condition: "rainy", phase: "morning" }, async (p) => {
    await until(p, () => __thing("blanket", 60) === 5, null, 20000);
    await until(p, () => __seen("griller").some((a) => __wears(a, "umbrella")), null, 20000);
    await until(p, () => __thing("grill", 48) === 5, null, 30000);
  });
  run("the second sequence is the coast: the sea and the sand along the bottom, two on towels", { phase: "morning" }, async (p) => {
    await until(p, () => document.querySelector("#skyfolk-show .um-sea") && document.querySelector("#skyfolk-show .um-sand"), null, 60000);
    await until(p, () => document.querySelector("#skyfolk-show .um-parasol"), null, 30000);
    await until(p, () => __seen("young-woman").length === 1 && __seen("young-man").length === 1, null, 10000);
  }, 120000);
  h.test("on its real date", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="griller"]'), null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), ID);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-01", ...SUNNY, phase: "morning" } } });
});
