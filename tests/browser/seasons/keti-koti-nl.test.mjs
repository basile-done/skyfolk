// Keti Koti on the mock dashboard: the eve at home (garland and pot) and the
// day (the wreath in the morning, the walk with parasols, the meal), rain and
// no cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "keti-koti-nl";
const cfg = (pv, wx = {}) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2027-01-10", condition: "sunny", phase: "morning", temperature: 17, ...wx } });
const opt = (pv, wx) => ({ mode: "window", cfg: cfg(pv, wx), timeout: 90000 });
const actor = (p, name) => until(p, (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`), name, 40000);

describe("Keti Koti", () => {
  h.test("30 June, morning: the home on a card, the garland is fastened up", async (p) => {
    await until(p, () => T.decor("home").length === 1 && T.decor("home")[0].dataset.garland === "1", null, 20000);
    await until(p, () => T.decor("home")[0].dataset.garland === "2", null, 40000);
  }, opt(`${ID}:lead`));

  h.test("30 June, afternoon: the pot cooks", async (p) => {
    await until(p, () => T.decor("home").length === 1 && T.decor("home")[0].dataset.pot === "cooking", null, 20000);
    await actor(p, "auntie");
  }, opt(`${ID}:lead`, { phase: "afternoon" }));

  h.test("1 July, morning: a bare plinth, then the wreath is laid and stays", async (p) => {
    await until(p, () => T.decor("plinth").length === 1 && T.decor("plinth")[0].dataset.wreath === "0", null, 20000);
    await actor(p, "man");
    await until(p, () => T.decor("plinth")[0].dataset.wreath === "1", null, 40000);
  }, opt(`${ID}:day`));

  h.test("1 July, afternoon: the women walk with parasols over the cards; the table stands", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 20000);
    // each woman, with her parasol, walks farther than a card is wide (the walk; at the table they stand)
    await until(p, () => ["auntie", "neighbour"].map((n) => {
      const a = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
      if (!a || !a.querySelector('[data-look="parasol"]')) return false;
      const x = a.getBoundingClientRect().left;
      a.kkPath = (a.kkPath || 0) + Math.abs(x - (a.kkLast ?? x));
      a.kkLast = x;
      return a.kkPath > 300;
    }).every(Boolean), null, 40000);
  }, opt(`${ID}:day`, { phase: "afternoon" }));

  h.test("1 July, evening: the meal with bowls by lamplight", async (p) => {
    await until(p, () => T.decor("table").length === 1 && T.decor("table")[0].querySelector(".glow"), null, 20000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="auntie"] [data-look="bowl"]'), null, 40000);
  }, opt(`${ID}:day`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("1 July, dusk: the notes rise from above the singers' heads, never on the card under them", async (p) => {
    const r = await until(p, () => {
      const box = (e) => e.getBoundingClientRect();
      const figs = ["auntie", "man", "child", "neighbour"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)).filter(Boolean)
        .map((a) => [...a.querySelectorAll('.fr, [data-look="parasol"], [data-look="umbrella"]')].map(box).filter((b) => b.height))
        .filter((l) => l.length).map((l) => ({ top: Math.min(...l.map((b) => b.top)), left: Math.min(...l.map((b) => b.left)), right: Math.max(...l.map((b) => b.right)) }));
      for (const el of document.querySelectorAll("#skyfolk-show .kk-note")) {
        const b = box(el), cx = (b.left + b.right) / 2;
        if (!b.height || el.kkSeen) continue;
        const mid = (g) => Math.abs((g.left + g.right) / 2 - cx), f = figs.sort((m, n) => mid(m) - mid(n))[0];
        if (!f || b.bottom > f.top + 1) return { bad: [b.top, b.bottom, cx], fig: f || null };
        el.kkSeen = true;
        window.kkNotes = (window.kkNotes || 0) + 1;
      }
      return (window.kkNotes || 0) >= 3 && { ok: window.kkNotes };
    }, null, 60000).then((x) => x.jsonValue());
    assert.ok(r.ok, JSON.stringify(r));
  }, opt(`${ID}:day`, { phase: "dusk" }));

  h.test("1 July, rain: an umbrella for the man, a parasol for the woman", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="man"] [data-look="umbrella"]'), null, 30000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="auntie"] [data-look="parasol"]'), null, 30000);
  }, opt(`${ID}:day`, { condition: "rainy" }));

  h.test("1 July, afternoon: after the walk a bowl reaches the next card and the child wears the beads", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="man"] [data-look="bowl"]'), null, 80000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="necklace"]'), null, 30000);
  }, opt(`${ID}:day`, { phase: "afternoon" }));

  h.test("no cards: the wreath is carried to a plinth on the bottom edge, everyone apart from it", async (p) => {
    const s = await until(p, () => {
      const q = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`), all = ["man", "auntie", "neighbour", "child"].map(q), base = q("plinth");
      if (!base || all.some((a) => !a || +getComputedStyle(a).opacity < 0.9)) return false;
      const b = base.getBoundingClientRect(), r = all.map((a) => a.querySelector(".fr").getBoundingClientRect()).sort((m, n) => m.left - n.left);
      return { bottom: Math.min(...r.map((x) => x.bottom)), off: r.every((x) => x.right <= b.left || x.left >= b.right), apart: r.every((x, i) => !i || x.left >= r[i - 1].right - 1) };
    }, null, 30000).then((x) => x.jsonValue());
    assert.ok(s.bottom > 760 && s.off && s.apart, JSON.stringify(s));
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="man"] [data-look="wreath"]'), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("plinth").length), 0);
  }, { ...opt(`${ID}:day`), query: { tiles: "0", stack: "0" } });

  h.test("no cards, 30 June: the home on the bottom edge keeps its garland and pot", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="home"] [data-look="garland"]') && document.querySelector('#skyfolk-show [data-sf-actor="home"] [data-look="pot"]'), null, 30000);
  }, { ...opt(`${ID}:lead`), query: { tiles: "0", stack: "0" } });
});
