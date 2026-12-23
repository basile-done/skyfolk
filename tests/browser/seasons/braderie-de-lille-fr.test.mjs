// Braderie de Lille on the mock dashboard: the Friday (chalk and boxes, the
// first stalls by lamplight), the Saturday (the haggling and a floor lamp
// carried off, the pot of mussels and the cone of chips, the first shells, the
// stalls at night) and the Sunday (the heap over the diners' heads, the hunter
// with all three things, the stall packed away, the walk home), that she never
// stands or walks in front of the heap, the diners, their table or the stall
// (narrow cards too), the second stall's own goods and seller, rain, wind, no cards and
// the real dates. Dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "braderie-de-lille-fr";
const cfg = (pv, wx = {}) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2027-01-10", condition: "sunny", phase: "morning", temperature: 16, ...wx } });
const opt = (pv, wx) => ({ mode: "window", cfg: cfg(pv, wx), timeout: 90000 });
const carries = (p, what) => until(p, (w) => w.every((k) => document.querySelector(`#skyfolk-show [data-sf-actor="hunter"] [data-look="${k}"]`)), what, 40000);
// In the page, on every frame for ms: what the hunter and all she carries
// cover (more than 4 px each way) of the pictures ks. → { over (the most, px²),
// what (the pictures she covered), sides (of the first kind of them, that she
// stood at: -1 left, 1 right), poses (the stallholder's frames), last (his last
// one), hid (his head behind something) }
const HEART = ["shells", "door", "cook", "diner", "pot", "cone"];
const watchHer = (p, ks, ms) => p.evaluate(async ([ks, ms]) => {
  const R = (e) => e.getBoundingClientRect(), pics = (k) => ["stall", "heap", "table"].flatMap((id) => T.decor(id).flatMap((b) => [...b.querySelectorAll(`[data-k="${k}"]`)]));
  const out = { over: 0, what: [], sides: [], poses: [], last: -1, hid: 0 }, end = performance.now() + ms;
  let last = null, since = 0;
  while (performance.now() < end) {
    await new Promise((r) => requestAnimationFrame(r));
    const holder = pics("holder")[0], h = document.querySelector('#skyfolk-show [data-sf-actor="hunter"]');
    if (holder) {
      const f = Math.round(-new DOMMatrix(getComputedStyle(holder.querySelector("img")).transform).e / holder.offsetWidth), q = R(holder);
      out.last = f;
      if (!out.poses.includes(f)) out.poses.push(f);
      for (let e = holder.nextElementSibling; e; e = e.nextElementSibling) if (e.dataset.k && e.dataset.k !== "holder") {
        const s = q.width / holder.offsetWidth; // the stall growing in
        const z = R(e), w = Math.min(z.right, q.left + 30 * s) - Math.max(z.left, q.left + 10 * s), v = Math.min(z.bottom, q.top + 18 * s) - Math.max(z.top, q.top);
        if (w > 1 && v > 1) out.hid = Math.max(out.hid, Math.round(w * v));
      }
    }
    if (!h || +getComputedStyle(h).opacity < 0.5) continue;
    const things = pics(ks[0]).map(R), x = R(h).left + R(h).width / 2;
    if (x !== last) { last = x; since = performance.now(); } else if (performance.now() - since > 700 && things[0]) {
      const side = x < things[0].left ? -1 : x > things[0].right ? 1 : 0;
      if (Math.abs(R(h).bottom - things[0].bottom) < 8 && !out.sides.includes(side)) out.sides.push(side);
    }
    for (const m of [h.querySelector(".fr"), ...h.querySelectorAll("[data-look]")].map(R)) for (const k of ks) for (const z of pics(k).map(R)) {
      const w = Math.min(m.right, z.right) - Math.max(m.left, z.left), v = Math.min(m.bottom, z.bottom) - Math.max(m.top, z.top);
      if (w > 4 && v > 4) { out.over = Math.max(out.over, Math.round(w * v)); if (!out.what.includes(k)) out.what.push(k); }
    }
  }
  return out;
}, [ks, ms]);
// In the page: how tall a frameHtml picture stands as drawn, px: from its top
// painted row to its foot.
const drawnTall = (p, id, k) => p.evaluate(([id, k]) => {
  const el = T.decor(id)[0].querySelector(`[data-k="${k}"]`), img = el.querySelector("img"), c = document.createElement("canvas"), n = Math.round(img.width / el.offsetWidth);
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const g = c.getContext("2d"), w = c.width / n, f = Math.round(-new DOMMatrix(getComputedStyle(img).transform).e / el.offsetWidth);
  g.drawImage(img, 0, 0);
  const d = g.getImageData(f * w, 0, w, c.height).data, top = d.findIndex((v, i) => i % 4 === 3 && v > 0);
  const foot = el.getBoundingClientRect().bottom;
  return { tall: (c.height - Math.floor(top / 4 / w)) * (el.offsetHeight / c.height), foot };
}, [id, k]);
const stallHas = (p, k) => p.evaluate((k) => T.decor("stall").some((b) => b.querySelector(`[data-k="${k}"]`)), k);

describe("Braderie de Lille", () => {
  h.test("Friday morning: chalk on the pavement and a box carried to it; no stall yet", async (p) => {
    await until(p, () => T.decor("chalk").length === 1, null, 15000);
    await until(p, () => +T.decor("chalk")[0].dataset.boxes >= 2, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("stall").length + T.decor("heap").length), 0);
  }, opt(`${ID}:lead`));

  h.test("Friday evening: the first stalls by lamplight, the hunter with her pocket lamp", async (p) => {
    await until(p, () => T.decor("stall").length === 2, null, 15000);
    // two stalls, not one twice: no picture but the trestle's shape in common
    const drawn = await p.evaluate(() => T.decor("stall").map((b) => [...b.querySelectorAll("[data-k] img")].map((i) => i.src)));
    assert.ok(drawn[0].length > 5 && drawn[1].length > 5 && !drawn[0].some((s) => drawn[1].includes(s)), "goods, cloth and seller differ");
    await carries(p, ["torch"]);
    // she only looks here: the shrug and the smile belong to Saturday's bargain
    const r = await watchHer(p, ["trestle"], 12000);
    assert.deepEqual(r.poses, [9], `the stallholder: ${r.poses}`);
    assert.equal(await p.evaluate(() => T.decor("heap").length), 0);
  }, opt(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("Saturday morning: the stall of old things; she carries off the floor lamp", async (p) => {
    await until(p, () => T.decor("stall").length === 1, null, 15000);
    assert.ok((await stallHas(p, "flamp")) && (await stallHas(p, "books")) && (await stallHas(p, "chair")));
    await carries(p, ["lamp"]);
    assert.equal(await stallHas(p, "flamp"), false);
  }, opt(`${ID}:day`));

  h.test("Saturday morning: he shrugs and smiles with his face free; she stands beside the stall, never in front of it", async (p) => {
    await until(p, () => T.decor("stall").length === 1, null, 15000);
    const r = await watchHer(p, ["trestle"], 24000);
    assert.ok(r.poses.includes(7) && r.poses.includes(8), `his shrug (7) and smile (8): ${r.poses}`);
    assert.equal(r.last, 9, "after the sale he stands easy again");
    assert.equal(r.hid, 0, "nothing on the stall before his head");
    assert.ok(r.sides.length && !r.sides.includes(0), `she stood beside it: ${r.sides}`);
    // the frill of the cloth and her outstretched hand may touch
    assert.ok(r.over <= 200, `covered ${r.over} px² of the trestle`);
  }, opt(`${ID}:day`));

  h.test("Saturday afternoon: the pot and the cone on the table; the first shells by the door", async (p) => {
    await until(p, () => T.decor("table").some((b) => b.querySelector('[data-k="pot"]') && b.querySelector('[data-k="cone"]')), null, 15000);
    await until(p, () => T.decor("heap").some((b) => +b.dataset.size === 2), null, 30000);
    const heap = await drawnTall(p, "heap", "shells"), diner = await drawnTall(p, "table", "diner");
    assert.ok(heap.tall <= diner.tall, `still no higher than a diner: ${heap.tall}, ${diner.tall}`);
  }, opt(`${ID}:day`, { phase: "afternoon", rising: false }));

  h.test("Saturday night: two stalls open by lamplight, the pot and the low heap", async (p) => {
    await until(p, () => T.decor("stall").length === 2 && T.decor("table").length === 1 && T.decor("heap").some((b) => +b.dataset.size === 2), null, 15000);
    assert.ok(await p.evaluate(() => T.decor("stall").every((b) => b.querySelector(".glow") && b.querySelector('[data-k="holder"]'))), "a lamp and a stallholder at each");
    await carries(p, ["lamp"]);
  }, opt(`${ID}:day`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("Sunday morning: she takes the chair and the birdcage too", async (p) => {
    await until(p, () => T.decor("stall").length >= 1, null, 15000);
    await carries(p, ["lamp", "chair", "cage"]);
  }, opt(`${ID}:day:1`));

  h.test("Sunday afternoon: the heap stands far above the diners; she carries all three", async (p) => {
    await until(p, () => T.decor("heap").some((b) => +b.dataset.size === 4) && T.decor("table").length === 1, null, 15000);
    await carries(p, ["lamp", "chair", "cage"]);
    const heap = await drawnTall(p, "heap", "shells"), diner = await drawnTall(p, "table", "diner");
    assert.ok(Math.abs(heap.foot - diner.foot) <= 4 && heap.tall >= 1.9 * diner.tall, JSON.stringify([heap, diner]));
  }, { ...opt(`${ID}:day:1`, { phase: "afternoon", rising: false }), query: { demo: "home" } });

  for (const [name, query, viewport] of [["1280", { demo: "home" }, DESKTOP], ["1280, the other dashboard", { demo: "outside" }, DESKTOP], ["390", { demo: "home" }, PHONE],
    ["390 on narrow cards", { cols: "3" }, PHONE], ["1280 on narrow cards", { cols: "4" }, DESKTOP]]) {
    h.test(`Sunday afternoon at ${name}: she stands beside the heap, and nothing of hers ever hides it, the door, the cook, the diners, the pot or the cone`, async (p) => {
      await until(p, () => T.decor("heap").length === 1 && T.decor("table").length === 1, null, 15000);
      const r = await watchHer(p, HEART, 24000);
      assert.ok(r.sides.length && !r.sides.includes(0), JSON.stringify(r));
      assert.equal(r.over, 0, JSON.stringify(r));
    }, { ...opt(`${ID}:day:1`, { phase: "afternoon", rising: false }), query, viewport });
  }

  h.test("the heap from both sides: left of it on one pass, right of it on the next, never in front", async (p) => {
    await until(p, () => T.decor("heap").length === 1, null, 15000);
    const r = await watchHer(p, HEART, 28000);
    assert.deepEqual([r.sides.sort(), r.over], [[-1, 1], 0]);
  }, { ...opt(`${ID}:day:1`, { condition: "clear-night", phase: "night", rising: false }), query: { demo: "home" } });

  h.test("Sunday dusk: the stall is packed into boxes, taken away, and stays away; the heap stays", async (p) => {
    await until(p, () => T.decor("stall").some((b) => b.querySelector('[data-k="trestle"]')), null, 15000);
    await until(p, () => T.decor("stall").some((b) => b.querySelector('[data-k="packed"]') && !b.querySelector('[data-k="books"]')), null, 30000);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="holder"] [data-look="box"]'), null, 30000);
    const bare = () => T.decor("stall").every((b) => !b.querySelector("[data-k]"));
    await until(p, bare, null, 15000);
    // the next pass, at the heap
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="hunter"]'), null, 30000);
    await carries(p, ["lamp", "chair", "cage"]);
    assert.ok(await p.evaluate(bare), "no stall on the next pass");
    assert.equal(await p.evaluate(() => T.decor("heap").length), 1);
  }, opt(`${ID}:day:1`, { phase: "dusk", rising: false }));

  h.test("Sunday evening: no table and no stall; the heap stays and she walks home with everything", async (p) => {
    await until(p, () => T.decor("heap").length === 1, null, 15000);
    await carries(p, ["lamp", "chair", "cage"]);
    assert.equal(await p.evaluate(() => T.decor("table").length + T.decor("stall").length), 0);
  }, opt(`${ID}:day:1`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("Sunday, rain: a sheet over the stall, a parasol over the diners, the lampshade on her head", async (p) => {
    await until(p, () => T.decor("stall").some((b) => b.querySelector('[data-k="sheet"]')) && T.decor("table").some((b) => b.querySelector('[data-k="umbrella"]')), null, 15000);
    await carries(p, ["hat", "lamp"]);
  }, opt(`${ID}:day:1`, { condition: "rainy", phase: "afternoon", rising: false }));

  h.test("Saturday, rain: her umbrella until the sale, then the lampshade for a hat", async (p) => {
    await carries(p, ["umbrella"]);
    await carries(p, ["hat", "lamp"]);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="hunter"] [data-look="umbrella"]')), false);
  }, opt(`${ID}:day`, { condition: "rainy" }));

  h.test("Saturday, wind: the stallholder keeps hold of the cloth, through the smile too", async (p) => {
    await until(p, () => T.decor("stall").length === 1, null, 15000);
    const r = await watchHer(p, ["trestle"], 20000);
    assert.deepEqual([r.poses.sort((a, b) => a - b), r.last], [[11, 12], 11]);
  }, opt(`${ID}:day`, { condition: "windy" }));

  h.test("Sunday, wind: the pages and the cloth move, and the loops of replaced pictures are gone", async (p) => {
    const loops = () => p.evaluate(() => [...sfTest.SHOW.run._a].filter((a) => a.effect && a.playState !== "idle" && a.effect.getTiming().iterations === Infinity).map((a) => a.effect.target.isConnected));
    await until(p, () => T.decor("stall").some((b) => b.querySelectorAll('[data-k="books"] img')[0].getAnimations().length === 1), null, 15000);
    // through the haggling and both sales, each of which draws the stall again
    await carries(p, ["lamp", "chair", "cage"]);
    // one more draw, as at any beat of his
    await p.evaluate(() => sfTest.DECOR.redraw(sfTest.SHOW.run.bl.stallD));
    const all = await loops();
    assert.ok(all.length > 0 && all.every(Boolean), `loops on pictures that are gone: ${all.filter((on) => !on).length} of ${all.length}`);
  }, opt(`${ID}:day:1`, { condition: "windy" }));

  h.test("a scroll in the middle of the tip: the cook stands easy again when the heap comes back", async (p) => {
    const cook = () => { const e = T.decor("heap").map((b) => b.querySelector('[data-k="cook"]'))[0]; return e ? Math.round(-new DOMMatrix(getComputedStyle(e.querySelector("img")).transform).e / e.offsetWidth) : -1; };
    await p.evaluate((f) => { window.__cook = eval(`(${f})`); }, cook.toString());
    await until(p, () => __cook() === 10, null, 20000);
    await p.evaluate(() => window.dispatchEvent(new Event("scroll")));
    await until(p, () => __cook() === 9, null, 3000);
  }, opt(`${ID}:day:1`, { phase: "afternoon", rising: false }));

  h.test("no cards: she strolls the bottom edge with what she has", async (p) => {
    const s = await until(p, () => {
      const a = document.querySelector('#skyfolk-show [data-sf-actor="hunter"]');
      return a && +getComputedStyle(a).opacity > 0.5 && { fixed: "sfFixed" in a.dataset, bottom: a.getBoundingClientRect().bottom, lamp: !!a.querySelector('[data-look="lamp"]') };
    }, null, 20000).then((x) => x.jsonValue());
    assert.ok(s.fixed && s.lamp && s.bottom > 760, JSON.stringify(s));
  }, { ...opt(`${ID}:day`), query: { tiles: "0", stack: "0" } });

  h.test("on its real dates (this show alone): 30 August 2030 is the Friday", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2030-08-30", condition: "sunny", phase: "morning" } }, timeout: 60000 });

  h.test("on its real dates: 1 September 2030 is the Sunday", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2030-09-01", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
