// mladenci-rs on the mock dashboard: in the night the young wife kneads by the
// lamp; at dawn the tray fills eight rounds at a time to forty; in the morning
// she honeys them row by row and gives a bun to a child at the door, and in
// rain the child's umbrella is down on the step; in the afternoon two guests
// with wrapped presents, a vase and a pot onto the shelf; at dusk the couple
// fill the shelf; in the evening one of the last buns. On a phone too, and
// with no card to walk on. Scrolling, dialogs, keep-clear and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mladenci-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (preview) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview });
const seen = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
// Watch until the table's frames or the shelf meet `done` (or ms pass): the
// actors seen, the table's states and the shelf's masks as they changed, the
// door's frames, and the child's umbrella as it held a bun.
const watch = (p, ms, done = null) => p.evaluate(async ([ms, done]) => {
  const out = { actors: new Set(), table: [], mask: [], door: [], childBunUnderUmbrella: false, childBun: false, most: {} };
  const push = (list, v) => { if (v != null && list[list.length - 1] !== v) list.push(v); };
  const shown = (e) => +getComputedStyle(e).opacity > 0.5;
  const t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const ml = (sfTest.SHOW.run && sfTest.SHOW.run.ml) || {};
    const t = ml.table && !ml.table.dead ? ml.table.data : null;
    push(out.table, t && t.table);
    push(out.mask, t && t.mask);
    push(out.door, ml.door && !ml.door.dead ? ml.door.data.f : null);
    const all = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")];
    for (const a of all) {
      const who = a.dataset.sfActor;
      out.actors.add(who);
      if (who === "child" && a.querySelector('[data-look="held"]') && shown(a)) {
        out.childBun = true;
        if ([...a.querySelectorAll('[data-look="umbrella"]')].some(shown)) out.childBunUnderUmbrella = true;
      }
    }
    for (const who of ["guest", "child", "wife", "husband"]) out.most[who] = Math.max(out.most[who] || 0, all.filter((a) => a.dataset.sfActor === who && shown(a)).length);
    if (done && new Function("out", `return ${done}`)(out)) break;
    await T.sleep(50);
  }
  return { ...out, actors: [...out.actors].sort() };
}, [ms, done]);
const opts = (preview, o = {}) => ({ mode: "window", cfg: cfg(preview), timeout: 90000, ...o });

describe("mladenci-rs", () => {
  h.test("the night: the lamp on, the wife alone at the dough bowl; it is covered and rises", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 15000);
    await seen(p, actor("wife"));
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="home"] [data-lamp-glow]').length), 1);
    const w = await watch(p, 25000, 'out.table.includes("risen")');
    assert.deepEqual(w.table.slice(0, 3), ["bowl", "covered", "risen"]);
    assert.deepEqual(w.actors, ["wife"]);
    assert.deepEqual(w.door, [], "no door in the night");
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  h.test("dawn: forty rounds, eight at a time, then into the cooker", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 15000);
    const w = await watch(p, 30000, 'out.table.includes("clear")');
    assert.deepEqual(w.table.slice(0, 8), ["risen", "dough0", "dough1", "dough2", "dough3", "dough4", "dough5", "clear"]);
    assert.deepEqual(w.actors, ["wife"]);
  }, opts({ condition: "partlycloudy", phase: "dawn" }));

  h.test("the morning: honeyed row by row, then a bun each to two children at the door", async (p) => {
    await until(p, () => T.decor("home").length === 1 && T.decor("door").length === 1, null, 15000);
    const w = await watch(p, 45000, 'out.table.includes("gave2") && out.door.length > 2 && out.door[out.door.length - 1] === 0');
    assert.deepEqual(w.table.slice(0, 8), ["baked", "honey1", "honey2", "honey3", "honey4", "honey5", "gave1", "gave2"]);
    assert.ok(w.door.some((f) => f > 0), "the door opened");
    assert.deepEqual(w.actors, ["child", "wife"]);
    assert.ok(w.childBun, "a child holds a bun");
  }, opts({ condition: "sunny", phase: "morning" }));

  h.test("the morning in rain: the umbrella is down before the child has the bun", async (p) => {
    await until(p, () => T.decor("door").length === 1, null, 15000);
    const w = await watch(p, 40000, "out.childBun && out.table.includes('gave2')");
    assert.ok(w.childBun);
    assert.equal(w.childBunUnderUmbrella, false, "shaken off on the step");
  }, opts({ condition: "rainy", phase: "morning" }));

  h.test("the afternoon: two guests with presents at the door, a vase and a pot onto the shelf", async (p) => {
    await until(p, () => T.decor("home").length === 1 && T.decor("door").length === 1, null, 15000);
    const w = await watch(p, 50000, "out.mask.includes(7)");
    assert.equal(w.most.guest, 2);
    assert.deepEqual(w.actors, ["guest", "husband", "wife"]);
    assert.deepEqual(w.mask, [1, 3, 7], "the plates, then the vase, then the pot");
    assert.equal(w.table[0], "shapes", "the sheep and the chicken");
  }, opts({ condition: "sunny", phase: "afternoon" }));

  h.test("dusk: the couple set the pot and the vase on the shelf; the tray nearly empty", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 15000);
    const w = await watch(p, 30000, "out.mask.includes(7)");
    assert.deepEqual(w.mask, [1, 5, 7]);
    assert.deepEqual(w.table, ["few7"]);
    assert.deepEqual(w.actors, ["husband", "wife"]);
  }, opts({ condition: "cloudy", phase: "dusk" }));

  h.test("the evening: the couple, the full shelf, one of the last buns", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 15000);
    await seen(p, actor("husband"));
    const w = await watch(p, 20000, 'out.table.includes("few2")');
    assert.deepEqual(w.table.slice(0, 2), ["few3", "few2"]);
    assert.deepEqual(w.mask, [7]);
    assert.deepEqual(w.door, []);
  }, opts({ condition: "clear-night", phase: "night", rising: false }));

  h.test("on a phone the table, the door and the child fit one screen", async (p) => {
    await until(p, () => T.decor("home").length === 1 && T.decor("door").length === 1, null, 15000);
    await seen(p, actor("child"), 45000);
    const boxes = await p.evaluate(() => ["home", "door"].map((id) => { const r = document.querySelector(`[data-sf-decor="${id}"] > *`).getBoundingClientRect(); return [r.left, r.right]; }));
    for (const [l, r] of boxes) assert.ok(l >= 0 && r <= 390, `${l}–${r}`);
    const [a, b] = await p.evaluate(() => ["home", "door"].map((id) => document.querySelector(`[data-sf-decor="${id}"] > *`).getBoundingClientRect().toJSON()));
    assert.ok(b.right <= a.left + 2 || a.right <= b.left + 2 || b.bottom <= a.top + 2 || a.bottom <= b.top + 2, `the door does not stand on the kitchen: ${JSON.stringify([a, b])}`);
  }, opts({ condition: "sunny", phase: "morning" }, { viewport: { width: 390, height: 800 } }));

  h.test("with no card to walk on the table and door still stand and the people pass along the bottom", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 15000);
    const w = await watch(p, 20000, "out.actors.has('child') && out.actors.has('wife')");
    assert.ok(w.actors.includes("child") && w.actors.includes("wife"), `${w.actors}`);
  }, { ...opts({ condition: "sunny", phase: "morning" }), query: { sections: "1", tiles: "2", cols: "1", stack: "0" } });

  h.test("on its real date: 22 March 2027 plays", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-22", condition: "sunny", phase: "morning" } }, timeout: 90000 });
});
