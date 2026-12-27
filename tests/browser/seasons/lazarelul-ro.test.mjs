// Lăzărelul on the mock dashboard: the rehearsal day (the line out of order,
// then sorted by height; the coil that tangles, then works; the clothes line,
// the leader's kerchief), the day (the gates, the host a body's width from
// the leader and a gift into the basket; the home cloth and the share-out by
// one lantern, also on narrow cards; umbrellas for every second girl; snow,
// fog, frost, a storm), the quiet day after (two girls, the dress on the
// line, the basket empty), its real dates, and the stroll along the bottom
// edge without cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lazarelul-ro";
const SUNNY = { condition: "sunny", phase: "afternoon", temperature: 14 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 14, ...wx } });
const GIRLS = '#skyfolk-show [data-sf-actor="buianciu"], #skyfolk-show [data-sf-actor="girl"]';
const LEAD = '#skyfolk-show [data-sf-actor="buianciu"]', HOST = '#skyfolk-show [data-sf-actor="host"]';
// Before the card starts: page helpers, and the show's test switch
// (internals.FORCE) when given.
const INIT = (force) => {
  // actors matching sel that can be seen now: shown (opacity > 0.5) and on the screen
  window.__vis = (sel) => [...document.querySelectorAll(sel)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the frame a picture shows now (its running transform, loops included)
  window.__fr = (img) => {
    if (!img) return null;
    const t = getComputedStyle(img).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t);
    return Math.round(-m.m41 / img.parentNode.offsetWidth) + 0;
  };
  window.__af = (a) => __fr(a.querySelector("img.st"));
  window.__face = (a) => (/scaleX\(-1\)/.test(a.querySelector(".fl").style.transform) ? -1 : 1);
  window.__boxes = (id) => T.decor(id).map((b) => __fr(b.querySelector("img")));
  window.__basket = () => { const b = document.querySelector('#skyfolk-show [data-sf-actor="buianciu"] [data-look="basket"]'); return b ? __fr(b.querySelector("img")) : null; };
  window.__cx = (r) => (r.left + r.right) / 2;
  // every girl of the chain seen at once on one card: their heights from the front ("sorted": strictly falling)
  window.__line = (sel) => {
    const all = [...document.querySelectorAll(sel)], vis = __vis(sel);
    if (all.length < 3 || vis.length < all.length) return null;
    const pts = vis.map((a) => { const r = __rect(a); return { x: __cx(r), h: r.height, y: r.bottom }; });
    if (Math.max(...pts.map((q) => q.y)) - Math.min(...pts.map((q) => q.y)) > 8) return null;
    const d = __face(document.querySelector('#skyfolk-show [data-sf-actor="buianciu"]'));
    pts.sort((a, b) => d * (b.x - a.x)); // front first
    return pts.every((q, i) => i === 0 || q.h < pts[i - 1].h) ? "sorted" : "unsorted";
  };
  if (!force) return;
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("lazarelul-ro");
    if (s && s.internals) { Object.assign(s.internals.FORCE, force); clearInterval(t); }
  }, 5);
};
const opts = (pv, wx, force, extra = {}) => ({ mode: "window", cfg: cfg(pv, wx), init: INIT, initArg: force || null, ...extra });
const seen = (p, sel, n = 1, timeout = 30000) => until(p, ({ sel, n }) => __vis(sel).length >= n, { sel, n }, timeout);
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; });
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
// count every note that rises (window.__notes) from now on
const watchNotes = (p) => p.evaluate(() => {
  const url = sfTest.season("lazarelul-ro").internals.sprites().note.url;
  window.__notes = 0;
  new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.querySelector && n.querySelector(`img[src="${url}"]`)) window.__notes++; }).observe(document.documentElement, { subtree: true, childList: true });
});

describe("Lăzărelul", () => {
  h.test("lead-up at dawn: all the girls stand on one card out of order, then sort themselves until the heights step down behind the tallest; the clothes line airs", async (p) => {
    await until(p, (sel) => __line(sel) === "unsorted", GIRLS, 45000);
    assert.deepEqual(await part(p), ["lead", 0]);
    await until(p, (sel) => __line(sel) === "sorted", GIRLS, 30000);
    assert.equal(await count(p, HOST), 0, "no host before the day");
    assert.equal(await p.evaluate(() => T.decor("yards").length), 0);
    await until(p, () => T.decor("dress-line").length >= 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => __boxes("dress-line")), [0], "the skirt and the blouse");
  }, opts(`${ID}:lead`, { condition: "sunny", phase: "dawn" }, null, { timeout: 120000 }));

  h.test("lead-up by day, the coil on the route's last card: one girl turns the wrong way and the leader looks back; then they try again and sing", async (p) => {
    await watchNotes(p);
    await until(p, (lead) => {
      const L = __vis(lead)[0];
      if (!L) return false;
      const r = __rect(L), d = __face(L), others = __vis('#skyfolk-show [data-sf-actor="girl"]').map((a) => __rect(a)).filter((q) => Math.abs(q.bottom - r.bottom) < 8);
      return others.length >= 2 && others.every((q) => Math.sign(__cx(q) - __cx(r)) === d); // facing the line behind her
    }, LEAD, 45000);
    const before = await p.evaluate(() => window.__notes);
    assert.equal(before, 0, "no song before the tangle");
    await until(p, () => window.__notes > 0, null, 20000);
  }, opts(`${ID}:lead`, SUNNY, { lastLeg: true }, { timeout: 120000 }));

  h.test("lead-up at dusk: the leader puts on her kerchief; beads on every girl; the line full of dress", async (p) => {
    await seen(p, LEAD);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="buianciu"] [data-look="kerchief"]')));
    await until(p, () => { const k = document.querySelector('#skyfolk-show [data-sf-actor="buianciu"] [data-look="kerchief"]'); return k && +getComputedStyle(k).opacity > 0.9; }, null, 45000);
    assert.equal(await count(p, '#skyfolk-show [data-look="beads"]'), await count(p, GIRLS));
    await until(p, () => __boxes("dress-line").includes(1), null, 20000);
  }, opts(`${ID}:lead`, { condition: "sunny", phase: "dusk" }, null, { timeout: 90000 }));

  h.test("the day, afternoon: gates on the cards, the host a body's width from the leader, a chain of six; a gift flies and the basket fills", async (p) => {
    await until(p, () => T.decor("yards").length >= 1, null, 20000);
    await seen(p, HOST);
    await seen(p, GIRLS, 4, 40000);
    assert.equal(await count(p, GIRLS), 6, "six girls on a wide screen");
    assert.equal(await p.evaluate(() => __basket()), 1, "the afternoon basket starts with one egg");
    const gap = await (await until(p, ({ lead, host }) => {
      if (!document.querySelector('#skyfolk-show [data-lz="gift"]')) return false;
      const a = __vis(lead)[0], b = __vis(host)[0];
      return a && b ? Math.abs(__cx(__rect(a)) - __cx(__rect(b))) : false;
    }, { lead: LEAD, host: HOST }, 45000)).jsonValue();
    assert.ok(gap >= 32, `the leader stands ${gap} px from the host`);
    await until(p, () => __basket() >= 2, null, 10000);
  }, opts(`${ID}:day`, SUNNY, null, { timeout: 90000 }));

  for (const [name, part, wx, sprite] of [
    ["the day on a phone", "day", { condition: "sunny", phase: "morning" }, "girl1"],
    ["the rehearsal at night, two girls", "lead", { condition: "clear-night", phase: "night" }, "plain1"],
  ]) h.test(`${name}: one girl of the chain is dressed as a bride`, async (p) => {
    await seen(p, '#skyfolk-show [data-lz="bride"]');
    const r = await p.evaluate(({ girls, sprite }) => ({
      brides: [...document.querySelectorAll(girls)].filter((a) => a.dataset.lz === "bride").length,
      art: document.querySelector('#skyfolk-show [data-lz="bride"] img.st').src === sfTest.season("lazarelul-ro").internals.sprites()[sprite].url,
    }), { girls: GIRLS, sprite });
    assert.deepEqual(r, { brides: 1, art: true });
  }, opts(`${ID}:${part}`, wx, null, { viewport: PHONE, timeout: 60000 }));

  h.test("the day, night: the home cloth, exactly one light, an egg for every girl", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 20000);
    await seen(p, GIRLS, 4, 40000);
    assert.equal(await count(p, "#skyfolk-show .glow"), 1, "only the leader's lantern");
    await until(p, (sel) => { const g = [...document.querySelectorAll(sel)]; return g.length >= 4 && g.every((a) => +(a.dataset.lzEggs || 0) >= 1); }, GIRLS, 60000);
    assert.equal(await count(p, HOST), 0, "no host at night");
  }, opts(`${ID}:day`, { condition: "clear-night", phase: "night" }, null, { timeout: 120000 }));

  h.test("the day, dawn: the girls gather at the home cloth out of order and sort themselves, then the first egg at a gate", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => __boxes("home")), [0], "the cloth empty");
    await until(p, (sel) => __line(sel) === "unsorted", GIRLS, 60000);
    await until(p, (sel) => __line(sel) === "sorted", GIRLS, 30000);
    await until(p, () => __basket() >= 1, null, 80000);
  }, opts(`${ID}:day`, { condition: "sunny", phase: "dawn" }, null, { timeout: 150000 }));

  h.test("the day, dawn on cards 146 px wide (none 170): the home cloth on the widest, the chain on the cards", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 20000);
    await seen(p, LEAD, 1, 40000);
    assert.equal(await p.evaluate((s) => "sfFixed" in document.querySelector(s).dataset, LEAD), false, "on the cards, not along the bottom edge");
  }, opts(`${ID}:day`, { condition: "sunny", phase: "dawn" }, null, { query: { cols: "2", stack: "0" }, timeout: 90000 }));

  h.test("the day, dusk: the last yard, then home; the basket goes down on the cloth", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 20000);
    await seen(p, HOST, 1, 60000);
    await until(p, () => __boxes("home").includes(1), null, 100000);
  }, opts(`${ID}:day`, { condition: "cloudy", phase: "dusk" }, null, { timeout: 150000 }));

  h.test("the day in rain: umbrellas for half the chain, rounded up", async (p) => {
    await seen(p, LEAD);
    const r = await p.evaluate((sel) => ({ n: document.querySelectorAll(sel).length, u: [...document.querySelectorAll(sel)].filter((a) => a.querySelector('[data-look="umbrella"]')).length }), GIRLS);
    assert.equal(r.u, Math.ceil(r.n / 2), JSON.stringify(r));
  }, opts(`${ID}:day`, { condition: "rainy", phase: "morning" }, null, { timeout: 60000 }));

  h.test("the day in a storm: the gift still comes, but nobody sings", async (p) => {
    await watchNotes(p);
    await until(p, () => document.querySelector('#skyfolk-show [data-lz="gift"]'), null, 60000);
    assert.equal(await p.evaluate(() => window.__notes), 0);
  }, opts(`${ID}:day`, { condition: "lightning-rainy", phase: "morning" }, null, { timeout: 90000 }));

  h.test("the day in fog: the leader carries a lantern with its glow", async (p) => {
    await seen(p, LEAD);
    assert.ok(await p.evaluate((s) => { const a = document.querySelector(s); return !!a.querySelector('[data-look="lantern"]') && !!a.querySelector(".glow"); }, LEAD));
  }, opts(`${ID}:day`, { condition: "fog", phase: "morning" }, null, { timeout: 60000 }));

  h.test("the day in a frost: the leader slips on the ice once", async (p) => {
    await until(p, (s) => __vis(s).some((a) => __af(a) === 5), LEAD, 60000);
  }, opts(`${ID}:day`, { condition: "sunny", phase: "morning", temperature: -6 }, null, { timeout: 90000 }));

  h.test("the day in snow: caps on the cards, snow on every girl's head", async (p) => {
    await seen(p, LEAD);
    assert.ok((await p.evaluate(() => T.decor("snow-caps").length)) >= 2);
    const r = await p.evaluate((sel) => [...document.querySelectorAll(sel)].every((a) => a.querySelector('[data-look="snow"]')), GIRLS);
    assert.equal(r, true);
  }, opts(`${ID}:day`, { condition: "snowy", phase: "afternoon" }, null, { timeout: 60000 }));

  h.test("the quiet day after: the leader and the smallest in everyday dress, the dress on the line, the basket empty on the home cloth", async (p) => {
    await seen(p, LEAD);
    assert.deepEqual(await part(p), ["after", 0]);
    await until(p, () => __boxes("home").includes(3), null, 20000);
    await until(p, () => __boxes("dress-line").includes(1), null, 20000);
    assert.equal(await count(p, GIRLS), 2);
    assert.equal(await count(p, '#skyfolk-show [data-look="basket"]'), 0, "the basket is on the cloth, not carried");
    assert.equal(await count(p, HOST), 0);
  }, opts(`${ID}:after`, SUNNY, null, { timeout: 60000 }));

  h.test("on its real dates (this show alone): 23 April 2027 is the lead-up, 24 April the day, 25 April the afterglow, 26 April nothing", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "lead", 0]);
    await p.evaluate(() => wb.setPreview({ date: "2027-04-24", condition: "cloudy", phase: "morning" }));
    await until(p, () => { const b = sfTest.seasonFor(wb); return b && b.part === "day"; }, null, 10000);
    await p.evaluate(() => wb.setPreview({ date: "2027-04-25", condition: "cloudy", phase: "morning" }));
    await until(p, () => { const b = sfTest.seasonFor(wb); return b && b.part === "after"; }, null, 10000);
    await p.evaluate(() => wb.setPreview({ date: "2027-04-26", condition: "cloudy", phase: "morning" }));
    await until(p, () => !sfTest.seasonFor(wb), null, 10000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-04-23", condition: "cloudy", phase: "morning" } }, timeout: 60000 });

  h.test("on a phone with no cards: the chain and the host along the bottom edge", async (p) => {
    await seen(p, LEAD);
    await seen(p, HOST);
    const r = await p.evaluate(() => { const a = document.querySelector('#skyfolk-show [data-sf-actor="host"]'), b = __rect(a); return { fixed: "sfFixed" in a.dataset, bottom: Math.round(innerHeight - b.bottom) }; });
    assert.equal(r.fixed, true);
    assert.ok(r.bottom <= 4, JSON.stringify(r));
    assert.equal(await p.evaluate(() => T.decor("yards").length), 0);
  }, { ...opts(`${ID}:day`, { condition: "cloudy", phase: "morning" }), viewport: PHONE, query: { tiles: "0" }, timeout: 90000 });
});
