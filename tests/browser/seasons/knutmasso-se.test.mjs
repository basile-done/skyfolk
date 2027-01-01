// Knutmasso on the mock dashboard: the parade and its five steps, the prize,
// the maker indoors, each weather's change, a single narrow card and the walk
// along the bottom. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "knutmasso-se";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-01-13", temperature: -2, condition: "partlycloudy", phase: "dusk", rising: false, ...wx } });
// the demo "home" dashboard has a full-width card, room for all four
const view = { mode: "window", viewport: PHONE, query: { demo: "home" }, timeout: 180000 };
const MASKS = ["hare", "owl", "troll", "straw"];
// A recorder, every 100 ms.
const install = (p) => p.evaluate((MASKS) => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const seen = (a) => { const r = a.getBoundingClientRect(); return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0; };
    const all = (n) => [...root.querySelectorAll(`[data-sf-actor="${n}"]`)];
    const who = {};
    for (const n of [...MASKS, "cart", "old", "mum", "kid", "tot", "maker", "head", "cloth", "piece", "window", "pin", "flap"]) {
      const a = all(n).find(seen);
      if (!a) continue;
      const r = a.getBoundingClientRect();
      who[n] = { f: frame(a), x: r.left + r.width / 2, y: r.bottom, looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), d: { ...a.dataset }, src: a.querySelector("img.st")?.src || "" };
    }
    __rec.push({
      who, fixed: all("hare").some((a) => "sfFixed" in a.dataset),
      prints: [...new Set([...root.querySelectorAll('[data-km="print"]')].map((e) => e.dataset.kind))],
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
      hat: !!root.querySelector('[data-km="hat"]'), branch: !!root.querySelector('[data-km="branch"]'),
    });
  }, 100);
}, MASKS);
const saw = (p, fn, ms = 60000) => until(p, fn, null, ms);
const rec = (p) => p.evaluate(() => __rec);
const none = async (p) => assert.ok((await rec(p)).every((s) => !s.umbrella), "no umbrella");

describe("Knutmasso", () => {
  h.test("dusk: the file of four and the cart, the old man's guess, the shrug, the nose off the cart", async (p) => {
    await install(p);
    await saw(p, () => __rec.some((s) => ["hare", "owl", "troll", "straw", "cart", "old", "mum"].every((n) => s.who[n])
      && s.who.hare.x < s.who.owl.x && s.who.owl.x < s.who.troll.x && s.who.troll.x < s.who.straw.x && s.who.straw.x < s.who.cart.x));
    await saw(p, () => __rec.some((s) => s.who.old?.d.pointing === "mum" && s.who.mum.x < s.who.old.x && s.who.old.x < s.who.hare.x));
    await saw(p, () => __rec.some((s) => s.who.mum?.f === 7 || s.who.mum?.f === 8));
    await saw(p, () => __rec.some((s) => s.who.hare?.f === 11));
    await saw(p, () => __rec.some((s) => s.who.troll?.f === 19 && s.who.cart && s.who.cart.x < s.who.troll.x), 60000);
    await saw(p, () => __rec.some((s) => s.who.troll?.f === 20));
    await saw(p, () => __rec.some((s) => s.who.owl?.f === 12 || s.who.owl?.f === 13));
    await none(p);
  }, { ...view, cfg: cfg() });
  h.test("night, third sequence: the hare kneels and the child pins the rosette on it", async (p) => {
    await install(p);
    await p.evaluate(() => { const T = window.sfTest; if (T && T.SHOW) T.SHOW.MINUTE = 900000; }); // one window long enough for three sequences
    await saw(p, () => __rec.some((s) => s.who.hare?.f === 16 && s.who.pin && s.who.kid), 170000);
    await saw(p, () => __rec.some((s) => s.who.hare?.looks.includes("rosette")), 30000);
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night" }), timeout: 300000 });
  h.test("morning: the maker presses, hides the head from the hat, an ear rises", async (p) => {
    await install(p);
    await saw(p, () => __rec.some((s) => (s.who.maker?.f === 1 || s.who.maker?.f === 2) && s.who.head && !s.who.piece && s.who.window)); // the second ear, half off, pressed on again
    await saw(p, () => __rec.some((s) => s.who.maker?.f === 4 && +s.who.cloth?.d.rise >= 3));
    await saw(p, () => __rec.some((s) => s.who.maker?.f === 5));
    assert.ok((await rec(p)).every((s) => MASKS.every((n) => !s.who[n])), "nobody wears the head");
  }, { ...view, cfg: cfg({ phase: "morning", rising: true, condition: "sunny" }) });
  h.test("dawn: the second ear goes on", async (p) => {
    await install(p);
    await saw(p, () => __rec.some((s) => s.who.head?.d.ears === "1" && s.who.piece));
    await saw(p, () => __rec.some((s) => s.who.head?.d.ears === "2" && !s.who.piece));
  }, { ...view, cfg: cfg({ phase: "dawn", rising: true, condition: "sunny" }) });
  h.test("morning, storm: a branch behind the panes", async (p) => {
    await install(p);
    await saw(p, () => __rec.some((s) => s.branch && s.hat && s.who.window));
    await none(p);
  }, { ...view, cfg: cfg({ phase: "morning", rising: true, condition: "lightning-rainy", temperature: 4 }) });
  h.test("dusk, rain: the onlookers in rain coats, the owl's sheet, no umbrella", async (p) => {
    await install(p);
    await saw(p, () => __rec.some((s) => s.who.owl && s.who.mum));
    await none(p);
  }, { ...view, cfg: cfg({ condition: "rainy", temperature: 4 }) });
  h.test("dusk, storm: all four walk", async (p) => {
    await install(p);
    await saw(p, () => __rec.some((s) => ["hare", "owl", "troll", "straw"].every((n) => s.who[n] && s.who[n].f < 8)));
    await none(p);
  }, { ...view, cfg: cfg({ condition: "lightning-rainy", temperature: 4 }) });
  h.test("dusk, snow: four kinds of prints, snow on the heads", async (p) => {
    await install(p);
    // the straw's way in is short: its prints show as the file walks off
    await saw(p, () => __rec.some((s) => s.who.hare?.looks.includes("snowcap")));
    await saw(p, () => __rec.some((s) => s.prints.length === 4), 150000);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -8 }) });
  h.test("dusk, fog: the hare comes in masked from the top down", async (p) => {
    await p.evaluate(() => {
      window.__mask = 0;
      setInterval(() => { if ([...document.querySelectorAll('#skyfolk-show [data-sf-actor="hare"] .sq')].some((e) => e.style.maskImage)) window.__mask++; }, 100);
    });
    await saw(p, () => window.__mask > 3);
  }, { ...view, cfg: cfg({ condition: "fog", temperature: 3 }) });
  h.test("dusk, 27 degrees: the owl holds out its cape, the troll waves a mitten", async (p) => {
    await install(p);
    await saw(p, () => __rec.some((s) => (s.who.owl?.f === 17 || s.who.owl?.f === 18) && s.who.flap && (s.who.troll?.f === 17 || s.who.troll?.f === 18)));
  }, { ...view, cfg: cfg({ temperature: 27 }) });
  h.test("cards of 230 px: the hare and the owl with the cart", async (p) => {
    await install(p);
    await saw(p, () => __rec.some((s) => s.who.hare && s.who.owl && s.who.cart && s.who.old && s.who.mum));
    assert.ok((await rec(p)).every((s) => !s.who.troll && !s.who.straw));
  }, { ...view, viewport: { width: 500, height: 844 }, query: { cols: 2, stack: "0" }, cfg: cfg() });
  h.test("no wide card: three heads along the bottom of the screen", async (p) => {
    await install(p);
    await saw(p, () => __rec.some((s) => s.fixed && s.who.hare && s.who.owl && s.who.troll && s.who.hare.y > innerHeight - 10));
    assert.ok((await rec(p)).every((s) => !s.who.straw && !s.who.cart));
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg() });
});
