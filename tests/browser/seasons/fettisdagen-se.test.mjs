// Fettisdagen on the mock dashboard: one test for each review link (the
// hand-over at the door, the cream, the window, the table, each weather).
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fettisdagen-se";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-02-09", temperature: 3, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// A recorder, every 100 ms: who is on screen, in which frame and dress, what each holds, and the bakery's state.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const q = (s) => document.querySelector(`[data-sf-decor="fd-bakery"] ${s}`);
    const people = [...root.querySelectorAll("[data-sf-actor][data-who]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect(), kind = (l) => a.querySelector(`[data-look="${l}"]:not([data-sf-leaving])`)?.dataset.kind || null;
      return { who: a.dataset.who, f: +a.dataset.frame, dress: a.dataset.dress, x: r.left + r.width / 2, b: r.bottom, l: r.left, bun: kind("bun"), lid: kind("lid"), cream: !!a.querySelector('[data-look="cream"]'), umbrella: !!a.querySelector('[data-look="umbrella"]') };
    });
    __rec.push({
      scene: root.dataset?.sfScene || document.querySelector("[data-sf-scene]")?.dataset.sfScene || null, people,
      w: q('[data-k="w"] img') ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(q('[data-k="w"] img')).transform).m41 / q('[data-k="w"]').offsetWidth) : null,
      door: q('[data-k="door"]')?.dataset.open ?? null, doorRight: q('[data-k="door"]')?.getBoundingClientRect().right ?? null, sill: !!q("[data-sill]"), buns: document.querySelectorAll('[data-sf-decor="fd-bakery"] [data-bun]').length,
      ice: [...document.querySelectorAll('[data-sf-decor="fd-bakery"] [data-ice]')].map((e) => +e.dataset.ice),
      drops: document.querySelectorAll('[data-sf-decor="fd-bakery"] [data-drop]').length, wet: document.querySelectorAll('[data-sf-decor="fd-bakery"] [data-wet]').length,
      soft: q("[data-window]")?.dataset.window || null, plate: document.querySelector('[data-sf-decor="fd-table"] [data-plate]')?.dataset.plate ?? null,
      text: document.querySelector('[data-sf-decor="fd-bakery"]')?.textContent || "",
    });
  }, 100);
});
const saw = async (p, fn, arg, ms = 60000) => { await until(p, fn, arg, ms); return p.evaluate(() => __rec); };
const who = (r, name) => r.flatMap((s) => s.people.filter((x) => x.who === name));
const F = { give: 10, up: 11, shade: 12, roof: 17, door: 19, cross: 22, top: 23, sip: 33, set: 30 };

describe("Fettisdagen", () => {
  h.test("links 1 2: a semla handed over at the door, then cream on the man with the red beard", async (p) => {
    await install(p);
    const r = await saw(p, () => __rec.some((s) => s.people.some((x) => x.who === "man" && x.cream)));
    assert.ok(r.some((s) => s.door === "1" && s.people.some((x) => x.who === "baker" && x.f === 10) && s.people.some((x) => x.who === "man" && x.f === 10)), "hands meet at the door");
    assert.ok(who(r, "baker").some((x) => x.bun === "bun_whole"));
    assert.ok(who(r, "man").some((x) => x.lid === "lid"), "the lid first");
    assert.ok(who(r, "man").some((x) => x.lid === "dollop"), "dipped");
    assert.ok(who(r, "man").some((x) => x.bun === "bun_half" && x.cream));
    const holders = r.map((s) => s.people.filter((x) => x.bun && x.bun !== "bun_paper").length);
    assert.ok(holders.every((n) => n <= 2), "one bun to a person");
    assert.ok(r.every((s) => !s.text.trim() && s.people.every((x) => !x.umbrella)), "no letters, no umbrella");
  }, { ...view, cfg: cfg() });
  h.test("link 3: the second time, the mother and the girl, who looks cross-eyed at her nose", async (p) => {
    await install(p);
    const r = await saw(p, (f) => __rec.some((s) => s.people.some((x) => x.who === "girl" && x.f === f && x.cream)), F.cross, 120000);
    assert.ok(who(r, "mother").length && who(r, "girl").some((x) => x.bun === "bun_whole"));
  }, { ...view, cfg: cfg() });
  h.test("link 4: dawn, a sieve over a bun in the lit window, and one bun more after", async (p) => {
    await install(p);
    const r = await saw(p, () => __rec.some((s) => s.w === 12) && __rec.some((s) => s.buns === 3));
    assert.ok(r.every((s) => !s.people.length));
    // the next bake starts: the bun slips, and later an uncut one lies on the counter again
    await saw(p, () => { const i = __rec.findIndex((s) => s.w === 17); return i >= 0 && __rec.slice(i).some((s) => s.w === 1); });
  }, { ...view, cfg: cfg({ phase: "dawn", rising: true }) });
  h.test("link 5: dusk, the second sequence: a table, a spoon, the plate emptying", async (p) => {
    await install(p);
    await p.evaluate(() => { window.sfTest.SHOW.MINUTE = 900000; }); // one window long enough for a third scene
    const r = await saw(p, () => __rec.some((s) => s.plate === "4"), null, 130000);
    assert.ok(who(r, "old").some((x) => x.f === F.sip && x.dress === "oldD"));
    assert.ok(r.some((s) => s.plate === "0") && r.some((s) => s.plate === "2"));
    // the next scene starts: a customer comes to the bakery again
    await saw(p, () => { const i = __rec.findIndex((s) => s.plate === "4"); return __rec.slice(i).some((s) => s.people.some((x) => x.who !== "old")); });
  }, { ...view, timeout: 240000, cfg: cfg({ phase: "dusk", condition: "partlycloudy" }) });
  h.test("link 6: -6 degrees: five icicles, the girl measures herself", async (p) => {
    await install(p);
    const r = await saw(p, (f) => __rec.some((s) => s.people.some((x) => x.who === "girl" && x.f === f)), F.top, 120000);
    assert.ok(r.some((s) => s.ice.length === 5 && new Set(s.ice).size === 5));
  }, { ...view, cfg: cfg({ temperature: -6 }) });
  h.test("link 7: a thaw: drops and a wet spot below each", async (p) => {
    await install(p);
    const r = await saw(p, () => __rec.some((s) => s.drops > 0));
    const s = r.find((x) => x.drops);
    assert.equal(s.drops, s.wet);
    assert.equal(s.ice.length, 0);
  }, { ...view, cfg: cfg({ condition: "cloudy" }) });
  h.test("link 8: clear, 8 degrees: a shaded eye, bare eaves", async (p) => {
    await install(p);
    const r = await saw(p, (f) => __rec.some((s) => s.people.some((x) => x.f === f)), F.shade);
    assert.ok(r.every((s) => !s.drops && !s.ice.length));
  }, { ...view, cfg: cfg({ temperature: 8 }) });
  h.test("link 9: rain: hoods, dripping eaves, no umbrella", async (p) => {
    await install(p);
    const r = await saw(p, () => __rec.some((s) => s.drops > 4 && s.people.some((x) => x.who === "man" && x.dress === "manR")));
    assert.ok(r.every((s) => s.people.every((x) => !x.umbrella)));
  }, { ...view, cfg: cfg({ condition: "rainy" }) });
  h.test("link 10: storm: in the doorway beside the baker, who holds the door", async (p) => {
    await install(p);
    const r = await saw(p, (f) => __rec.some((s) => s.people.some((x) => x.who === "man" && x.cream) && s.people.some((x) => x.who === "baker" && x.f === f)), F.door);
    const s = r.find((x) => x.people.some((y) => y.f === F.door) && x.people.some((y) => y.who === "man" && y.cream)); // both in place
    const [b, m] = ["baker", "man"].map((n) => s.people.find((x) => x.who === n));
    assert.ok(Math.abs(m.x - b.x) < 40, `${m.x - b.x}`);
    assert.ok(m.x + 8 <= s.doorRight && b.x < m.x, `inside the door: ${m.x} ${s.doorRight}`);
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });
  h.test("link 11: snow: a hand like a roof over the bun", async (p) => {
    await install(p);
    const r = await saw(p, (f) => __rec.some((s) => s.people.some((x) => x.who === "man" && x.f === f && x.bun)), F.roof);
    assert.ok(r.some((s) => s.sill), "snow on the sill");
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -1 }) });
  h.test("link 12: 27 degrees: short sleeves, the cream leans", async (p) => {
    await install(p);
    await saw(p, () => __rec.some((s) => s.people.some((x) => x.who === "man" && x.dress === "manH" && x.bun === "bun_lean")));
  }, { ...view, cfg: cfg({ temperature: 27 }) });
  h.test("link 13: a 220 px card: three buns in the window, one customer", async (p) => {
    await install(p);
    const r = await saw(p, () => __rec.some((s) => s.people.some((x) => x.who === "man" && x.bun)));
    assert.ok(r.every((s) => s.buns <= 3 && s.people.filter((x) => x.who !== "baker").length <= 1));
    assert.ok(r.some((s) => s.buns === 3));
  }, { ...view, viewport: { width: 470, height: 844 }, cfg: cfg(), query: { cols: "2", stack: "0" } });
  h.test("link 14: no wide card: the bearded man along the bottom", async (p) => {
    await install(p);
    const r = await saw(p, () => __rec.some((s) => s.people.some((x) => x.cream && x.who === "man")));
    assert.ok(r.every((s) => s.door === null && s.people.every((x) => x.who === "man" && x.b > 760)));
  }, { ...view, cfg: cfg(), query: { cols: "4", stack: "0" } });
});
