// Le Schieweschlawe on the mock dashboard: the small-hours watch, one disc at
// a time and never brighter, through open air only (never over text, a
// control, another card, a decoration or a figure), faded out on a scroll,
// figures clear of the fire and of each other, no cards and phone width
// along the bottom edge.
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
  window.__log = { plays: 0, most: 0, rose: 0, seen: 0, cut: 0, over: [], near: [], touch: [] };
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
  let last = null, lastOp = 1, lastT = null;
  const tick = () => {
    const d = __discs();
    __log.most = Math.max(__log.most, d.length);
    if (last && !last.isConnected && lastOp > 0.25) __log.cut++;
    if (d[0]) {
      const op = +getComputedStyle(d[0]).opacity;
      if (d[0] !== last) { last = d[0]; lastOp = op; __log.seen++; }
      if (op > lastOp + 0.001) __log.rose++;
      lastOp = op;
      // its halo as seen (the outer quarter is clear)
      const r = d[0].firstElementChild.getBoundingClientRect(), k = r.width * 0.14, a = { left: r.left + k, right: r.right - k, top: r.top + k, bottom: r.bottom - k };
      if (op > 0.02) {
        for (const x of drawn) if (meets(a, x.q)) __log.over.push(x.what);
        for (const q of cards) if (a.left < q.right && a.right > q.left && a.top < q.bottom && a.bottom > q.top + 1) __log.over.push("a card");
        for (const f of __seen()) if (meets(a, f.getBoundingClientRect())) __log.over.push(f.dataset.sfActor);
      }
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
const assertStage = (l, flies = true) => {
  if (flies) assert.equal(l.most, 1, "exactly one disc at a time");
  else assert.ok(l.most <= 1, "never two discs at a time");
  assert.equal(l.rose, 0, "the disc never brightens");
  assert.equal(l.cut, 0, "a disc is never taken away lit");
  assert.deepEqual([...new Set(l.over)], [], "the disc meets nothing drawn");
  assert.deepEqual([...new Set(l.near)], [], "figures keep clear of the fire");
  assert.deepEqual([...new Set(l.touch)], [], "figures keep apart");
};

describe("schieweschlawe-fr", () => {
  h.test("the evening, cards with open sky: fire, three figures and one disc at a time through open air, never brighter", async (p) => {
    await install(p);
    await until(p, () => T.decor("fire").length === 1 && __seen("thrower").length && __seen("heater").length && __seen("child").length, null, 40000);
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

  h.test("the demo dashboard, no open sky: the disc never meets text, a control, another card or a figure", async (p) => {
    await install(p);
    await until(p, () => T.decor("fire").length === 1 && __seen("thrower").length, null, 40000);
    await until(p, () => __log.plays >= 3, null, 90000);
    assertStage(await log(p), false);
  }, { mode: "window", cfg: cfg("night", "clear-night", { rising: false }), query: { demo: "home" }, timeout: 150000 });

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
