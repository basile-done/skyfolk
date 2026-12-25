// Le Schieweschlawe on the mock dashboard: the small-hours watch, the discs
// lit by a fade, one disc at a time and never brighter, its halo coming up
// as it leaves the rod; through open air where the dashboard has it (never
// over text, a control, another card or a figure), and on the demo, which
// has none, still struck and flown, never over a figure; faded out on a
// scroll, figures clear of the fire and of each other, no cards and phone
// width along the bottom edge.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE, snap } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "schieweschlawe-fr";
// Cards with open sky above them: one column of wide tiles, far apart.
const AIRY = { sections: "1", cols: "1", gap: "110", stack: "0", tiles: "6" };
const cfg = (phase, condition = "clear-night", o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview: { date: "2027-02-14", condition, phase, temperature: 8, ...o } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.9 && r.left < innerWidth && r.right > 0;
  });
  window.__discs = () => [...document.querySelectorAll('[data-sw="disc"]')];
  window.__rect = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom }; };
  window.__fire = () => T.decor("fire")[0]?.querySelector(".ember-f") || document.querySelector('[data-sw="fire"]');
  window.__log = { plays: 0, most: 0, rose: 0, seen: 0, cut: 0, whirl: 0, heatMid: 0, bare: 0, halo0: 0, over: [], hit: [], near: [], touch: [] };
  // what the disc must never meet: text and controls anywhere but the strip and the show, every card's body
  const ours = (n) => n.closest && n.closest("#skyfolk-show, #skyfolk-decor, #skyfolk-layer");
  const range = document.createRange(), drawn = [], cards = [];
  for (const e of T.deepAll((n) => !ours(n) && n.localName !== "skyfolk-card")) {
    for (const t of e.childNodes) if (t.nodeType === 3 && /\S/.test(t.data) && !/^(style|script)$/.test(e.localName)) {
      range.selectNodeContents(t);
      const q = range.getBoundingClientRect();
      if (q.width > 1 && q.height > 1) drawn.push({ what: t.data.trim().slice(0, 20), q });
    }
    if (/icon|^(button|input|ha-slider|ha-switch)$/.test(e.localName)) { const q = e.getBoundingClientRect(); if (q.width > 1) drawn.push({ what: e.localName, q }); }
    if (e.localName === "ha-card") { const q = e.getBoundingClientRect(); if (q.width > 1) cards.push(q); }
  }
  const meets = (a, q) => a.left < q.right && a.right > q.left && a.top < q.bottom && a.bottom > q.top;
  let last = null, lastOp = 1, lastT = null, lastW = null;
  const tick = () => {
    const d = __discs();
    __log.most = Math.max(__log.most, d.length);
    if (last && !last.isConnected && lastOp > 0.25) __log.cut++;
    if (d[0]) {
      const op = +getComputedStyle(d[0]).opacity;
      const halo = d[0].firstElementChild, ho = +getComputedStyle(halo).opacity;
      if (d[0] !== last) { last = d[0]; lastOp = op; __log.seen++; __log.halo0 = Math.max(__log.halo0, ho); }
      if (op > lastOp + 0.001) __log.rose++;
      lastOp = op;
      // its halo as seen (the outer quarter is clear), the disc alone while the halo is faint
      const r = (ho >= 0.3 ? halo : d[0].lastElementChild).getBoundingClientRect(), k = ho >= 0.3 ? r.width * 0.14 : 0, a = { left: r.left + k, right: r.right - k, top: r.top + k, bottom: r.bottom - k };
      if (op > 0.02) {
        for (const x of drawn) if (meets(a, x.q)) __log.over.push(x.what);
        for (const q of cards) if (a.left < q.right && a.right > q.left && a.top < q.bottom && a.bottom > q.top + 1) __log.over.push("a card");
        for (const f of __seen()) if (meets(a, f.getBoundingClientRect())) __log.hit.push(f.dataset.sfActor);
      }
    }
    const w = document.querySelector('#skyfolk-show [data-look="whirl"]');
    if (w && w !== lastW) { lastW = w; __log.whirl++; }
    // a disc takes its glow by a fade, over the cold one, which stays till then
    for (const img of document.querySelectorAll('#skyfolk-show img[data-sw="hot"]')) {
      const o = +getComputedStyle(img).opacity;
      if (o > 0.05 && o < 0.95) __log.heatMid++;
      if (o < 0.98 && ![...img.parentNode.querySelectorAll('img[data-look="rod"]')].some((c) => c !== img)) __log.bare++;
    }
    const th = document.querySelector('[data-sf-actor="thrower"]');
    if (th && th !== lastT) { lastT = th; __log.plays++; }
    const f = __fire(), actors = __seen();
    if (f) {
      const fr = f.getBoundingClientRect();
      for (const a of actors) { const r = a.getBoundingClientRect(); if (r.right > fr.left - 24 && r.left < fr.right + 24 && r.bottom > fr.top) __log.near.push(a.dataset.sfActor); }
    }
    for (let i = 0; i < actors.length; i++) for (let j = i + 1; j < actors.length; j++) {
      const a = actors[i].getBoundingClientRect(), b = actors[j].getBoundingClientRect();
      if (a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom && a.bottom > b.top) __log.touch.push(actors[i].dataset.sfActor + "/" + actors[j].dataset.sfActor);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
const log = (p) => p.evaluate(() => __log);
const assertStage = (l, open = true) => {
  assert.equal(l.most, 1, "exactly one disc at a time");
  assert.equal(l.rose, 0, "the disc never brightens");
  assert.equal(l.cut, 0, "a disc is never taken away lit");
  assert.ok(l.halo0 < 0.3, `the halo comes up as the disc leaves the rod (${l.halo0})`);
  assert.equal(l.bare, 0, "the cold disc stays until the glowing one is fully there");
  if (open) assert.deepEqual([...new Set(l.over)], [], "the disc meets nothing drawn");
  assert.deepEqual([...new Set(l.hit)], [], "the disc never passes over a figure");
  assert.deepEqual([...new Set(l.near)], [], "figures keep clear of the fire");
  assert.deepEqual([...new Set(l.touch)], [], "figures keep apart");
};

describe("schieweschlawe-fr", () => {
  h.test("the evening, cards with open sky: fire, three figures, the discs lit by a fade and one disc at a time through open air, never brighter", async (p) => {
    await install(p);
    await until(p, () => T.decor("fire").length === 1 && __seen("thrower").length && __seen("heater").length && __seen("child").length, null, 40000);
    await until(p, () => __log.heatMid > 0, null, 40000);
    await until(p, () => __discs().length === 1, null, 40000);
    await until(p, () => !__discs().length, null, 20000);
    await until(p, () => __log.seen >= 2, null, 60000);
    await until(p, () => !__discs().length, null, 20000);
    assertStage(await log(p));
  }, { cfg: cfg("night", "clear-night", { rising: false }), query: AIRY, timeout: 150000 });

  h.test("dusk: the big fire, the discs are heated and the first one flies", async (p) => {
    await install(p);
    await until(p, () => __seen("heater").length && __seen("thrower").length && __seen("child").length, null, 40000);
    await until(p, () => __discs().length === 1, null, 40000);
    await until(p, () => !__discs().length, null, 20000);
    assert.equal(await p.evaluate(() => getComputedStyle(T.decor("fire")[0].querySelector(".ember-g")).opacity), "1", "the fire burns");
    assertStage(await log(p));
  }, { cfg: cfg("dusk"), query: AIRY });

  h.test("a scroll in the middle of the glide fades the disc out where it is", async (p) => {
    await install(p);
    await until(p, () => __discs().length === 1 && +getComputedStyle(__discs()[0]).opacity > 0.6, null, 60000);
    await p.evaluate(() => T.scrollBy(120));
    await until(p, () => !__discs().length, null, 10000);
    const l = await log(p);
    assert.equal(l.seen, 1);
    assertStage(l);
  }, { cfg: cfg("night", "clear-night", { rising: false }), query: AIRY });

  for (const [name, viewport] of [["1280", undefined], ["phone", PHONE]]) {
    h.test(`the demo dashboard at ${name}, no open sky: the thrower still whirls and strikes, one disc glides away, never over a figure`, async (p) => {
      await install(p);
      await until(p, () => T.decor("fire").length === 1 && __seen("thrower").length, null, 40000);
      await until(p, () => __log.whirl >= 1 && __log.seen >= 1, null, 60000);
      await until(p, () => !__discs().length, null, 20000);
      await until(p, () => __log.whirl >= 2 && __log.seen >= 2, null, 60000);
      await until(p, () => !__discs().length, null, 20000);
      const l = await log(p);
      assert.ok(l.heatMid > 0, "the discs take their glow by a fade");
      assertStage(l, false);
    }, { mode: "window", viewport, cfg: cfg("night", "clear-night", { rising: false }), query: { demo: "home" }, timeout: 150000 });
  }

  h.test("the small hours: unlit wood, one watcher, the rod left by the stone, no child", async (p) => {
    await install(p);
    await until(p, () => __seen("watcher").length === 1 && T.decor("fire").length === 1, null, 40000);
    await until(p, () => !!T.decor("fire")[0].querySelector('[data-sw="rod"]'), null, 30000);
    assert.equal(await p.evaluate(() => __seen("child").length + __seen("heater").length), 0);
    assert.equal(await p.evaluate(() => +getComputedStyle(T.decor("fire")[0].querySelector(".ember-g")).opacity), 0);
    assert.deepEqual([...new Set((await log(p)).near)], []);
  }, { cfg: cfg("night", "clear-night", { rising: true }) });

  h.test("phone width, cards with open sky: the clearing and one disc", async (p) => {
    await install(p);
    await until(p, () => __fire() && __seen("thrower").length, null, 40000);
    await until(p, () => __discs().length === 1, null, 40000);
    await until(p, () => !__discs().length, null, 20000);
    assertStage(await log(p));
  }, { cfg: cfg("night", "clear-night", { rising: false }), viewport: PHONE, query: AIRY });

  for (const [name, viewport] of [["desktop", undefined], ["phone", PHONE]]) {
    h.test(`no cards, ${name}: the clearing stands along the bottom of the screen and one disc flies`, async (p) => {
      await install(p);
      await until(p, () => document.querySelector('[data-sw="clearing"]') && __seen("thrower").length && __seen("heater").length && __seen("child").length, null, 40000);
      const feet = await p.evaluate(() => [...__seen(), document.querySelector('[data-sw="clearing"]')].map((a) => innerHeight - a.getBoundingClientRect().bottom));
      assert.ok(feet.every((d) => d >= -1 && d < 30), `all on the bottom edge: ${feet}`);
      await snap(p, `sw-nocards-${name}-a`);
      await until(p, () => __discs().length === 1, null, 40000);
      await snap(p, `sw-nocards-${name}-b`);
      await until(p, () => !__discs().length, null, 20000);
      assertStage(await log(p));
      assert.equal(await p.evaluate(() => T.decor("fire").length), 0);
    }, { mode: "window", viewport, cfg: cfg("night", "clear-night", { rising: false }), query: { tiles: "0", stack: "0" }, timeout: 90000 });
  }
});
