// Equinoccio de primavera on the mock dashboard: each scene and each
// weather's change, one line of the review links at a time. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "equinoccio-de-primavera-mx";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-20", temperature: 18, condition: "sunny", phase: "dawn", rising: true, ...wx } });
const view = (wx, o) => ({ mode: "window", viewport: PHONE, timeout: 120000, cfg: cfg(wx), ...o });
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  window.__err = [];
  addEventListener("error", (e) => __err.push(String(e.message)));
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (e) => +getComputedStyle(e).opacity > 0.5;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen);
    const frame = (a) => { const img = a.querySelector("img.st"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth); };
    const svg = document.querySelector('[data-sf-decor="eq-plaza"] svg') || root.querySelector("svg[data-pyramid]");
    const count = (s) => (svg ? svg.querySelectorAll(s).length : 0);
    __rec.push({
      g: actors.map((a) => a.dataset.g), f: Object.fromEntries(actors.map((a) => [a.dataset.g, frame(a)])),
      x: Object.fromEntries(actors.map((a) => [a.dataset.g, Math.round(a.getBoundingClientRect().left)])),
      d: Object.fromEntries(actors.map((a) => [a.dataset.g, /scaleX\(-1\)/.test(a.fl.style.transform) ? -1 : 1])),
      y: actors.map((a) => Math.round(a.getBoundingClientRect().bottom)),
      looks: [...new Set([...root.querySelectorAll("[data-look]")].filter(seen).map((e) => e.dataset.look))],
      tiers: count("[data-tier]"), lit: count("[data-lit]"), rope: count("[data-rope]"), light: count("[data-ground-light]"), shelter: count("[data-shelter]"), cloths: count("[data-cloth]"),
      lamps: root.querySelectorAll("[data-light]").length, dust: root.querySelectorAll("[data-dust]").length, breath: root.querySelectorAll("[data-breath]").length, shriek: root.querySelectorAll("[data-shriek]").length,
      pyr: !!svg,
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const wait = (p, f, arg, ms = 40000) => until(p, f, arg, ms);
const noErrors = async (p) => assert.deepEqual(await p.evaluate(() => __err), []);
const UP = 6;
// The scene ends, the stage is empty, and the next one starts.
const next = async (p) => {
  const from = await p.evaluate(() => __rec.length);
  await wait(p, (from) => { const r = __rec.slice(from), k = r.findIndex((s) => !s.g.length); return k >= 0 && r.slice(k).some((s) => s.g.length); }, from, 50000);
};

describe("Equinoccio de primavera", () => {
  h.test("sunrise, clear: half light, the warm line, three lift their arms, the boy late, down again, embrace and photograph", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.light) && __rec.some((s) => s.f.old === 8 && s.f.friends === 8));
    const r = await rec(p);
    const first = r.find((s) => s.g.length >= 6);
    assert.deepEqual([first.tiers, first.lit, first.rope, first.light], [5, 0, 1, 0]);
    assert.deepEqual([...new Set(first.g)].sort(), ["dad", "friends", "guard", "lone", "mum", "old"]);
    assert.equal(first.f.lone, 5);
    // twice as high as a grown-up
    const stair = await p.evaluate(() => {
      const box = document.querySelector('[data-sf-decor="eq-plaza"] svg [data-stair]').getBoundingClientRect();
      return box.height;
    });
    assert.ok(stair >= 78, `${stair} px high`);
    const lone = r.findIndex((s) => s.f.lone === UP), friends = r.findIndex((s) => s.f.friends === UP), boy = r.findIndex((s) => s.f.dad === UP);
    assert.ok(r[lone].lit > 0, "the line before the arms");
    assert.ok(lone >= 0 && friends > lone && boy > friends + 10, `${lone} ${friends} ${boy}`);
    assert.ok(r.every((s) => s.f.mum !== UP && s.f.old !== UP), "the others keep their arms down");
    assert.equal(r[r.length - 1].lit, 5);
    assert.ok(new Set(r[boy].y).size <= 2, "everybody on the card's edge");
    // on a phone the morning sun stands left of the card's middle: the light and the people's looks are on that side
    assert.ok(r[boy].d.mum === -1 && r[boy].d.lone === -1 && r[boy].x.lone < r[boy].x.old);
    assert.ok(await p.evaluate(() => { const b = (s) => document.querySelector(`[data-sf-decor="eq-plaza"] svg ${s}`).getBoundingClientRect(); return b("[data-lit]").right < b("[data-stair]").left; }), "the left edge is lit");
    // the father with the boy on his shoulders: at the card's other end, clear of the pyramid
    assert.ok(await p.evaluate(() => { const b = (s) => document.querySelector(s).getBoundingClientRect(), d = b('#skyfolk-show [data-g="dad"]'); return (d.left + d.right) / 2 - 14 >= Math.max(...[...document.querySelectorAll('[data-sf-decor="eq-plaza"] svg [data-tier]')].map((t) => t.getBoundingClientRect().right)) - 3; }), "off the pyramid");
    await next(p);
    await noErrors(p);
  }, view());
  h.test("walk-in: people come along the card with small lights, the guard is not yet there", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.g.length === 5 && s.f.friends === 5));
    const r = await rec(p);
    assert.ok(r.some((s) => s.lamps >= 3));
    const moving = r.filter((s) => s.x.friends != null).map((s) => s.x.friends);
    assert.ok(moving[0] - moving[moving.length - 1] > 150, "a real walk");
    await next(p);
    await noErrors(p);
  }, view({ condition: "clear-night", phase: "night" }));
  h.test("morning: cloths, breakfast, the girl at the stair; then sunshades, the water seller and the water", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.shriek), null, 60000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.cloths >= 4 && s.g.includes("girl") && s.f.guard === 6 && s.f.girl === 5), "the guard points at the rope");
    assert.ok(r.some((s) => s.looks.includes("sunshade") && s.g.includes("seller") && s.f.pour === 4));
    assert.ok(r.every((s) => !s.light), "nothing warm on the ground any more");
    await wait(p, () => __rec.some((s) => s.f.lone === 22), null, 40000);
    const q = await rec(p), sx = q.filter((s) => s.x.seller != null).map((s) => s.x.seller);
    assert.ok(Math.max(...sx) - Math.min(...sx) > 150, "the seller goes from group to group");
    for (const k of ["mum", "friends", "lone"]) assert.ok(q.some((s) => s.f[k] === 21) && q.some((s) => s.f[k] === 22), `${k} takes the water and drinks`);
    assert.ok(q.some((s) => s.f.pour === 7) && q.some((s) => s.f.pour === 8), "the father passes the bottle to the boy");
    assert.equal(q.at(-1).shriek, 0);
    await next(p);
    await noErrors(p);
  }, view({ phase: "morning" }));
  h.test("afternoon, the second scene: tag, then the children sit on their family's cloth, clear of the stair", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.f.girl === 7 && s.f.boy === 7), null, 80000);
    const d = await p.evaluate(() => {
      const root = document.querySelector("#skyfolk-show"), svg = document.querySelector('[data-sf-decor="eq-plaza"] svg'), b = (e) => e.getBoundingClientRect();
      const cloths = [...svg.querySelectorAll("[data-cloth]")].map(b), rope = b(svg.querySelector("[data-rope]"));
      return ["girl", "boy"].map((k) => { const q = b(root.querySelector(`[data-g="${k}"]`)), m = (q.left + q.right) / 2; return { on: cloths.some((c) => m > c.left && m < c.right), clear: q.right < rope.left + 4 }; });
    });
    assert.deepEqual(d, [{ on: true, clear: true }, { on: true, clear: true }]);
    await next(p);
    await noErrors(p);
  }, view({ phase: "afternoon", rising: false }));
  h.test("dusk: cloths shaken and folded, the old man lifts his hat", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.f.old === 9), null, 40000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.f.friends === 9) && r.some((s) => s.f.friends === 15), "shaken");
    assert.ok(r.every((s) => s.d.friends !== 1 && s.d.mum !== 1), "nobody turns round, so nobody changes places");
    await next(p);
    await noErrors(p);
  }, view({ phase: "dusk", rising: false, condition: "partlycloudy" }));
  h.test("night: the empty plaza, the rope, one guard with a lantern", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.f.guard === 8));
    const r = await rec(p);
    assert.ok(r.every((s) => s.g.every((g) => g === "guard")));
    assert.ok(r.some((s) => s.rope === 1 && s.lamps === 1));
    await next(p);
    await noErrors(p);
  }, view({ phase: "night", rising: false, condition: "clear-night" }));
  h.test("cloud: no warm line, one woman first, the others look and some follow", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.f.friends === 6));
    const r = await rec(p);
    assert.ok(r.every((s) => s.lit === 0 && s.light === 0));
    const lone = r.findIndex((s) => s.f.lone === UP), look = r.findIndex((s) => s.f.friends === 13), friends = r.findIndex((s) => s.f.friends === UP);
    assert.ok(lone >= 0 && look > lone && friends > look, `${lone} ${look} ${friends}`);
  }, view({ condition: "cloudy" }));
  h.test("rain: umbrellas and capes, arms raised", async (p) => {
    await install(p);
    await wait(p, (UP) => __rec.some((s) => s.f.friends === UP), UP);
    const r = await rec(p);
    assert.ok(r.some((s) => s.looks.includes("umbrella")));
    await noErrors(p);
  }, view({ condition: "rainy" }));
  h.test("storm: everybody under the long roof", async (p) => {
    await install(p);
    await wait(p, (UP) => __rec.some((s) => s.f.friends === UP), UP);
    const s = (await rec(p)).at(-1);
    assert.equal(s.shelter, 1);
    assert.ok(!s.looks.includes("umbrella"));
    const roof = await p.evaluate(() => document.querySelector("[data-shelter]").getBoundingClientRect().left);
    for (const [k, x] of Object.entries(s.x)) assert.ok(x >= roof - 6, `${k} at ${x}, the roof begins at ${roof}`);
  }, view({ condition: "lightning-rainy" }));
  h.test("storm, afternoon: nobody in the open in either scene, and the seller stands beside the others", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.f.girl != null && s.g.includes("boy")), null, 60000);
    await p.waitForTimeout(5000);
    const r = await rec(p), roof = await p.evaluate(() => document.querySelector("[data-shelter]").getBoundingClientRect().right);
    for (const s of r) for (const [k, x] of Object.entries(s.x)) assert.ok(x + 30 <= roof, `${k} at ${x}, the roof ends at ${roof}`);
    assert.ok(r.filter((s) => s.x.seller != null && s.x.lone != null).every((s) => Math.abs(s.x.seller - s.x.lone) > 25));
    await noErrors(p);
  }, view({ condition: "lightning-rainy", phase: "afternoon", rising: false }));
  h.test("wind, frost: dust to one side; breath at dawn", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.breath) && __rec.some((s) => s.dust));
    await noErrors(p);
  }, view({ condition: "windy", temperature: 3 }));
  h.test("no card wide enough: nine along the bottom, three with arms up, a small pyramid at the far side", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.f.friends === 16 && s.f.lone === 16)); // from the side
    const s = (await rec(p)).at(-1);
    assert.ok(s.pyr);
    assert.deepEqual(s.g.filter((g) => g !== "guard").sort(), ["dad", "friends", "lone", "mum", "old"]);
    const stair = await p.evaluate(() => document.querySelector("#skyfolk-show svg[data-pyramid] [data-stair]").getBoundingClientRect().right);
    for (const k of ["dad", "friends", "lone", "mum", "old"]) assert.ok(s.x[k] > stair && s.d[k] === -1, `${k} looks to the pyramid and the rising sun`);
  }, view({}, { query: { cols: "4", stack: "0" } }));
  h.test("stopped halfway, nothing is left and nothing throws", async (p) => {
    await install(p);
    await wait(p, (UP) => __rec.some((s) => s.f.lone === UP), UP);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-actor], [data-sf-decor="eq-plaza"]').length), 0);
    await noErrors(p);
  }, view());
});
