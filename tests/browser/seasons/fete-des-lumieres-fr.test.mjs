// Le 8 décembre on the mock dashboard: one test per review link, sampling the
// street's windows, glasses, arms and walkers. Scrolling, dialogs, reduced
// motion and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fete-des-lumieres-fr";
const cfg = (date, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${date === 7 ? "lead" : "day"}`, preview: { date: `2027-12-0${date}`, temperature: 5, condition: "clear-night", phase: "night", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
const at = (date, wx) => ({ ...view, cfg: cfg(date, wx) });
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const street = document.querySelector('[data-sf-decor="fdl-street"] [data-street]');
    const actors = [...document.querySelectorAll('[data-sf-actor]')].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, f: Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth), x: r.left };
    });
    const win = {};
    for (const w of street ? street.querySelectorAll("[data-w]") : []) {
      const g = [...w.querySelectorAll("[data-slot]")];
      win[w.dataset.w] = { open: w.dataset.open, there: w.dataset.there, looks: w.dataset.looks, items: w.dataset.items.split(" ").filter(Boolean),
        on: g.filter((s) => s.dataset.on === "1").length, lit: g.filter((s) => s.dataset.lit === "1").length, lying: g.filter((s) => s.dataset.lying === "1").length, n: g.length };
    }
    __rec.push({ scene: street ? street.dataset.scene : null, floors: street ? street.dataset.floors : null, win, actors,
      cat: !!street && street.querySelector("[data-cat]").style.display !== "none",
      catY: street ? street.querySelector("[data-cat]").style.transform.split(",")[1] : "", bag: street && street.querySelector('[data-w="bearded"]') ? street.querySelector('[data-w="bearded"]').dataset.bag : "", fog: !!street && !!street.querySelector("[data-fog]"),
      discs: street ? street.querySelectorAll("[data-disc]").length : 0, shine: street ? street.querySelectorAll("[data-shine]").length : 0,
      breath: document.querySelectorAll("#skyfolk-decor [data-breath], #skyfolk-show [data-breath]").length,
      umbrella: !!document.querySelector('[data-look="umbrella"]'), text: street ? street.textContent.trim() : "" });
  }, 60);
});
// Wait until a sample passes, then return every sample so far.
const see = async (p, ok, timeout = 60000) => {
  await install(p);
  await until(p, (src) => __rec.some(new Function(`return (${src})`)()), ok.toString(), timeout);
  const r = await p.evaluate(() => __rec);
  assert.ok(r.every((s) => !s.umbrella && s.text === ""), "no umbrella, no writing");
  return r;
};
const rows = (s) => Object.values(s.win);
const allLit = (s) => rows(s).length >= 4 && rows(s).every((w) => w.lit === w.n);

describe("Le 8 décembre", () => {
  h.test("night, stroll: every row lit, the family looks up from below", async (p) => {
    const r = await see(p, (s) => s.scene === "stroll" && s.actors.some((a) => a.n === "stroller-old" && a.f === 8));
    const s = r.filter((x) => x.scene === "stroll");
    assert.ok(s.some(allLit));
    assert.ok(s.some((x) => x.actors.length === 3));
    for (const x of s) { const xs = x.actors.map((a) => a.x).sort((a, b) => a - b); assert.ok(xs.every((v, i) => !i || v - xs[i - 1] > 24), `${xs}`); }
    assert.ok(r.some((x) => x.win.gran && x.win.gran.lit === 5));
  }, at(8));
  h.test("dusk, first: a long match, two hands together, two lit glasses; the neighbours after", async (p) => {
    const r = await see(p, (s) => s.win.student && s.win.student.lit === 1);
    assert.ok(r.some((s) => s.win.gran && s.win.gran.lit === 0 && s.win.gran.looks === "up up"));
    // one match between the two of them, her hand round his; the first flame stands alone before it
    assert.ok(r.some((s) => s.win.gran && s.win.gran.lit === 1 && s.win.gran.items.includes("wrap") && s.win.gran.items.includes("match")));
    assert.ok(r.every((s) => !s.win.gran || s.win.gran.items.filter((i) => i === "match").length <= 1));
    assert.ok(r.some((s) => s.win.gran && s.win.gran.lit === 2));
    const m = r.findIndex((s) => s.win.bearded && s.win.bearded.lit === 1), st = r.findIndex((s) => s.win.student && s.win.student.lit === 1);
    assert.ok(m >= 0 && m < st);
  }, at(8, { condition: "sunny", phase: "dusk" }));
  h.test("dusk, street after first: matches at the windows, every row lit at the end", async (p) => {
    const r = await see(p, (s) => s.scene === "street" && Object.values(s.win).every((w) => w.lit === w.n), 110000);
    const s = r.filter((x) => x.scene === "street");
    assert.ok(s.some((x) => x.win.gran.lit === 5 && x.win.woman.lit === 0));
    assert.ok(s.some((x) => Object.values(x.win).some((w) => w.items.includes("match"))));
    assert.ok(s.some((x) => x.win.woman.items.includes("cat")));
  }, at(8, { condition: "partlycloudy", phase: "dusk" }));
  h.test("7 December morning: the box, the blue and the red glass, the neighbour with the bag", async (p) => {
    const r = await see(p, (s) => s.win.bearded && s.win.bearded.items.includes("shelf3"));
    // the bag empties candle by candle and stays so; the candles stay in their glasses
    const bags = r.map((s) => s.bag).filter(Boolean);
    assert.ok(bags.every((v, i) => !i || +v <= +bags[i - 1]) && bags.at(-1) === "0", `${bags}`);
    assert.ok(r.some((s) => s.win.gran && s.win.gran.items.includes("box")));
    assert.ok(r.some((s) => s.win.gran && s.win.gran.items.includes("cloth")));
    assert.ok(r.some((s) => s.actors.some((a) => a.n === "neighbour-bag" && a.f === 7)));
    assert.ok(r.every((s) => rows(s).every((w) => w.on === 0)));
    assert.ok(r.every((s) => !(s.win.bearded && s.win.bearded.there && s.actors.some((a) => a.n === "neighbour-bag"))), "never twice");
  }, at(7, { condition: "sunny", phase: "morning", rising: true }));
  h.test("7 December dusk: unlit glasses in even rows in two windows", async (p) => {
    const r = await see(p, (s) => s.win.student && s.win.student.on === 5 && s.win.gran.on === 5);
    assert.ok(r.every((s) => rows(s).every((w) => w.lit === 0)));
    assert.ok(r.some((s) => s.win.student && s.win.student.on === 4));
  }, at(7, { condition: "partlycloudy", phase: "dusk" }));
  h.test("8 December small hours: the cat over unlit glasses", async (p) => {
    const r = await see(p, (s) => s.cat);
    await p.waitForTimeout(6000);
    const all = await p.evaluate(() => __rec);
    assert.ok(r.filter((s) => s.cat).every((s) => rows(s).every((w) => w.on === w.n && w.lit === 0 && !w.there)));
    assert.equal(new Set(all.filter((s) => s.cat).map((s) => s.catY)).size, 1, "the cat keeps its paws on the ledge");
  }, at(8, { rising: true }));
  h.test("7 December small hours: bare ledges, dark windows", async (p) => {
    const r = await see(p, (s) => s.cat);
    assert.ok(r.filter((s) => s.cat).every((s) => rows(s).every((w) => w.on === 0 && !w.there)));
  }, at(7, { rising: true }));
  h.test("rain: lit behind closed panes, hoods, the wet street shines", async (p) => {
    const r = await see(p, (s) => s.scene === "stroll" && s.actors.length >= 2);
    const s = r[r.length - 1];
    assert.ok(rows(s).every((w) => w.open === "closed" && w.lit === w.n) && s.shine > 0);
  }, at(8, { condition: "rainy" }));
  h.test("storm: lit panes, nobody in the street", async (p) => {
    const r = await see(p, (s) => s.scene === "street" && Object.values(s.win).some((w) => w.items.includes("match")));
    assert.ok(r.every((s) => s.actors.length === 0));
    assert.ok(rows(r[r.length - 1]).every((w) => w.open === "closed"));
  }, at(8, { condition: "lightning-rainy" }));
  h.test("strong wind: one flame lies down and her hand goes round it", async (p) => {
    const r = await see(p, (s) => s.win.gran && s.win.gran.lying === 1 && s.win.gran.items.includes("cup"));
    assert.ok(r.length);
  }, at(8, { condition: "windy" }));
  h.test("snow and -3 degrees: a swept ledge, breath", async (p) => {
    const r = await see(p, (s) => s.win.gran && s.win.gran.items.includes("palm"));
    assert.ok(r.some((s) => s.breath > 0));
  }, at(8, { condition: "snowy", temperature: -3, phase: "dusk" }));
  h.test("fog: a chain of discs and a faded upper floor", async (p) => {
    const r = await see(p, (s) => s.scene === "stroll" && s.discs > 10);
    assert.ok(r[r.length - 1].fog);
  }, at(8, { condition: "fog" }));
  h.test("just cleared: palms out, then the panes opened and the row set out", async (p) => {
    const r = await see(p, (s) => s.win.gran && s.win.gran.on === 5 && s.win.gran.open === "wide", 80000);
    assert.ok(r.some((s) => s.win.gran && s.win.gran.on === 0 && s.win.gran.items.filter((i) => i === "palm").length === 2));
  }, { ...view, cfg: { ...cfg(8, { phase: "dusk" }), preview: { date: "2027-12-08", temperature: 5, condition: "clear-night", phase: "dusk", puddles: 3 } } });
  h.test("27 degrees: casements wide, a paper fan", async (p) => {
    const r = await see(p, (s) => s.scene === "stroll" && s.win.gran.items.includes("fan"));
    assert.ok(rows(r[r.length - 1]).every((w) => w.open === "wide"));
  }, at(8, { temperature: 27 }));
  h.test("no card wide enough: grandmother and boy walk the bottom edge with a glass each", async (p) => {
    const r = await see(p, (s) => s.actors.length === 2);
    assert.ok(r[r.length - 1].actors.every((a) => a.n === "grandmother" || a.n === "grandson"));
    assert.ok(r.every((s) => s.scene === null));
  }, { ...at(8), query: { cols: 4, stack: "0" } });
});
