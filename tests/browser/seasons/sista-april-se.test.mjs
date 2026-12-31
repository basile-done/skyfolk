// Sista april on the mock dashboard, one test or one check per review line:
// the caps (one hand early, all up at once, all on, one over the eyes), the
// three rafts over the weir, the builder asleep, the choir on its steps, the
// bell, rain, storm, wind, snow, one wide card, no wide card, and every
// scene's cast. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sista-april-se";
const cfg = (wx) => ({ ...only(ID), shows: { cultures: ["sweden"], holidays: { [ID]: true } }, seasonal_preview: `${ID}:day`, preview: { date: "2027-04-30", temperature: 9, ...wx } });
const PM = { condition: "sunny", phase: "afternoon" }, AM = { condition: "sunny", phase: "morning", rising: true };
// the crowd as seen: who, the frame's name, where the feet are, what it wears
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("sista-april-se").internals;
  const col = (img) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) + 0;
  window.__crowd = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="crowd"]')].filter((a) => +getComputedStyle(a).opacity > 0.9).map((a) => {
    const r = __rect(a);
    return { who: a.dataset.who, f: I.NAMES[col(a.querySelector("img.st"))], x: Math.round(r.left + r.width / 2), y: Math.round(r.bottom), looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look) };
  });
  window.__raft = () => { const a = document.querySelector('#skyfolk-show [data-sf-actor="raft"]'); if (!a) return null; const m = new DOMMatrixReadOnly(getComputedStyle(a.querySelector(".sq")).transform); return { who: a.dataset.who, f: +a.dataset.f, beat: a.dataset.sfBeat, deg: Math.round((Math.atan2(m.b, m.a) * 180) / Math.PI), src: a.querySelector("img.st").getAttribute("src") }; };
  window.__url = (sheet, name) => I.sheets[sheet]()[name].url;
});
const wait = (p, f, arg, ms = 30000) => until(p, f, arg, ms);
const allAre = ([n, name]) => { const c = __crowd(); return c.length === n && c.every((a) => a.f === name); };
// the raft that comes next, set as soon as the window has begun
const nextRaft = async (p, n) => { await until(p, () => !!sfTest.SHOW.run, null, 30000); await p.evaluate((n) => { const run = sfTest.SHOW.run; if (run.owner.saDate) run.owner.saDate.raft = n; else run.owner.saDate = { day: run.day, st: {}, turn: {}, raft: n }; }, n); };
const opts = (wx, extra = {}) => ({ mode: "window", cfg: cfg(wx), timeout: 180000, ...extra });

describe("Sista april", () => {
  h.test("the caps: one up too early and pulled down, then all seven up at once on several card heights, then on every head, the youngest's over her eyes", async (p) => {
    await install(p);
    await wait(p, () => __crowd().some((a) => a.f === "early") && __crowd().some((a) => a.f === "pull"));
    const pr = await p.evaluate(() => ({ e: __crowd().find((a) => a.f === "early"), n: __crowd().find((a) => a.f === "pull") }));
    assert.equal(pr.e.y, pr.n.y);
    assert.ok(Math.abs(pr.n.x - pr.e.x - 38) <= 2, "the neighbour beside");
    await wait(p, () => { const c = __crowd(); return c.length === 7 && c.every((a) => a.f === "up" || a.f === "upIn"); });
    const up = await p.evaluate(() => __crowd());
    assert.ok(new Set(up.map((a) => a.y)).size >= 2, "two card heights or more");
    for (const a of up) for (const b of up) if (a !== b && a.y === b.y) assert.ok(Math.abs(a.x - b.x) >= 36, "a body width apart");
    await wait(p, () => __crowd().length === 7 && __crowd().every((a) => (a.who === "young" ? a.f === "eyes" : a.f === "on")));
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-look="umbrella"]').length), 0);
    await wait(p, allAre, [7, "wave1"]);
  }, opts(PM, { query: { demo: "home" } }));

  h.test("the choir, the second scene: four in caps on the three steps, the old couple beside", async (p) => {
    await install(p);
    await wait(p, () => !!T.decor("steps")[0] && __crowd().filter((a) => a.f === "sing").length === 4, null, 90000);
    const c = await p.evaluate(() => __crowd());
    assert.equal(c.length, 6);
    assert.equal(new Set(c.filter((a) => !a.who.startsWith("old") && a.who !== "oma").map((a) => a.y)).size, 1);
    await wait(p, () => __crowd().some((a) => a.who === "oma" && a.f === "touch"));
  }, opts(PM, { query: { demo: "home" } }));

  for (const [n, who, beat] of [[0, "tub", "3"], [1, "bed", "2"], [2, "sofa", "3"]]) {
    h.test(`the ${who} on the river and its weir`, async (p) => {
      await install(p);
      await nextRaft(p, n);
      await wait(p, (w) => __raft() && __raft().who === w, who);
      await wait(p, (b) => __raft() && __raft().beat === b && (b !== "3" || Math.abs(__raft().deg) >= 14), beat);
      const r = await p.evaluate(() => __raft());
      if (who === "tub") assert.ok(r.deg > 0, "nose down");
      if (who === "sofa") assert.ok(r.deg < 0, "over backwards");
      if (who === "bed") await wait(p, () => __raft().f === 3);
      assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show .sa-river, #skyfolk-show .sa-weir").length), 2);
      await wait(p, () => __raft() && __raft().beat === "4", null, 30000);
    }, opts(AM));
  }

  h.test("the small hours: the short one asleep on the half-built bed, the long one hammering", async (p) => {
    await install(p);
    await wait(p, () => !!T.decor("bed")[0] && !!document.querySelector('[data-sf-actor="long"]'));
    await wait(p, () => { const a = document.querySelector('[data-sf-actor="short"]'); if (!a) return false; const i = a.querySelector("img.st"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / 60) === sfTest.season("sista-april-se").internals.BF.chin; }, null, 40000);
    // he hammers on at the foot end, away from the sleeper's head
    await wait(p, () => __rect(document.querySelector('[data-sf-actor="long"]')).left > __rect(document.querySelector('[data-sf-actor="short"]')).right - 12, null, 30000);
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  h.test("night: the bell in its frame, four singers who wait and then sing", async (p) => {
    await install(p);
    await wait(p, () => !!T.decor("bell")[0] && __crowd().filter((a) => a.f === "wait").length === 4);
    await wait(p, () => __crowd().filter((a) => a.f === "sing").length === 4, null, 40000);
  }, opts({ condition: "clear-night", phase: "night", rising: false }));

  h.test("night with no wide card: no bell, the four set their caps straight and sing", async (p) => {
    await install(p);
    await wait(p, () => __crowd().length === 4 && __crowd().every((a) => a.f === "put"));
    await wait(p, () => __crowd().filter((a) => a.f === "sing").length === 4);
    assert.equal(await p.evaluate(() => T.decor("bell").length), 0);
  }, opts({ condition: "clear-night", phase: "night", rising: false }, { query: { cols: "4", stack: "0" } }));

  h.test("rain: caps up over hoods, no umbrella", async (p) => {
    await install(p);
    await wait(p, () => __crowd().length === 7 && __crowd().every((a) => a.f === "up" || a.f === "upIn"));
    const src = await p.evaluate(() => [...document.querySelectorAll('[data-sf-actor="crowd"]')].map((a) => a.querySelector("img.st").getAttribute("src") === __url("hood", a.dataset.who + "hood")));
    assert.ok(src.every(Boolean));
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-look="umbrella"]').length), 0);
  }, opts({ condition: "rainy", phase: "afternoon" }));

  h.test("a storm: the crew lies flat and stays on", async (p) => {
    await install(p);
    await wait(p, () => __raft() && __raft().f === 7);
  }, opts({ ...AM, condition: "lightning-rainy" }));

  h.test("strong wind: the bed's sheet fills", async (p) => {
    await install(p);
    await nextRaft(p, 1);
    await wait(p, () => __raft() && __raft().who === "bed");
    assert.ok(await p.evaluate(() => __raft().src === __url("bed", "bedwind")));
  }, opts({ ...AM, condition: "windy" }));

  h.test("snow and freezing: caps up, snow on them, hats and all", async (p) => {
    await install(p);
    await wait(p, () => __crowd().length === 7 && __crowd().every((a) => (a.f === "up" || a.f === "upIn") && a.looks.includes("snow")));
  }, opts({ condition: "snowy", phase: "afternoon", temperature: -3 }));

  h.test("a single card: four with caps up", async (p) => {
    // narrow every card but one of 220 px, then hide and show the page: the show starts again on what it finds
    await until(p, () => !!sfTest.SHOW.run, null, 30000);
    await p.evaluate(() => {
      const cards = [], go = (n) => { if (n.localName === "ha-card") cards.push(n); if (n.shadowRoot) go(n.shadowRoot); for (const c of n.children || []) go(c); };
      go(document.body);
      cards.slice(1).forEach((c, i) => { c.style.width = i === 1 ? "220px" : "70px"; });
    });
    const hide = (v) => p.evaluate((v) => { Object.defineProperty(document, "hidden", { configurable: true, get: () => v }); document.dispatchEvent(new Event("visibilitychange")); }, v);
    await hide(true); await p.waitForTimeout(1500); await hide(false);
    await install(p);
    await wait(p, () => { const c = __crowd(); return c.length === 4 && c.every((a) => a.f === "up" || a.f === "upIn") && new Set(c.map((a) => a.y)).size === 1; }, null, 60000);
  }, opts(PM, { query: { cols: "1", sections: "1", tiles: "3", stack: "0", gap: "90" } }));

  h.test("no wide card: four in a row along the bottom", async (p) => {
    await install(p);
    await wait(p, () => __crowd().length === 4 && __crowd().every((a) => a.y >= innerHeight - 4));
  }, opts(PM, { query: { cols: "4", stack: "0" } }));

  h.test("dusk: the choir, then the way home, caps on", async (p) => {
    await install(p);
    await wait(p, () => __crowd().some((a) => a.f === "sing"), null, 40000);
    await wait(p, () => __crowd().some((a) => a.f === "straight") && __crowd().some((a) => a.f === "tip"), null, 90000);
  }, opts({ condition: "partlycloudy", phase: "dusk" }, { query: { demo: "home" } }));
});
