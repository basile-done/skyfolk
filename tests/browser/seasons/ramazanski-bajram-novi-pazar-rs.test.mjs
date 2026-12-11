// Ramazanski bajram on the mock dashboard: two days before, the rug over the
// fence and beaten; the day before, the baklava cut and its syrup poured; the
// first morning, the children's bajramluk (a coin each); the guests at the
// full table and the coffee; the third day, the covered plate handed over at
// the door; the quiet house in the small hours and the guests by the lit
// window in the evening; the umbrella in the rain; no cards; the
// real date; and the entry (the Belgrade calendar) playing this show's code
// from the address. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ramazanski-bajram-novi-pazar-rs", ENTRY = "ramazanski-bajram-beograd-rs";
const ON = { ...only(ID), shows: { cultures: ["serbia"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 15, ...wx } });
const install = (p) => p.evaluate((id) => {
  const I = sfTest.season(id).internals;
  window.__I = I;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  // the frame a picture of the house's decoration shows (the newest box: a cross-fade puts it on top)
  window.__decoF = (sprite) => { const bs = T.decor("bajram-house"); const b = bs[bs.length - 1]; return b ? __frameOf([...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url(sprite))) : null; };
  window.__body = (a) => __frameOf(a.querySelector("img.st"));
  window.__flying = (sprite) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(sprite));
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__watch = async (ms, sprite, props = []) => {
    const o = { frames: [], props: [] };
    for (let t = 0; t < ms; t += 100) {
      const f = __decoF(sprite);
      if (f != null && o.frames[o.frames.length - 1] !== f) o.frames.push(f);
      for (const k of props) if (!o.props.includes(k) && __flying(k)) o.props.push(k);
      await __sleep(100);
    }
    return o;
  };
}, ID);
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.show, c.entry, c.part, c.dayIndex]; });
};

describe("Ramazanski bajram", () => {
  h.test("two days before: the rug goes over the fence and is beaten; the step scrubbed with the bucket", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, ID, null, "lead", 0]);
    await until(p, () => __decoF("fence") === 0 && __seen("hostess").length === 1, null, 20000);
    await until(p, () => __decoF("fence") === 1, null, 20000);
    await until(p, () => __seen("hostess").some((a) => __I.HF.beat.includes(__body(a))), null, 8000);
    await until(p, () => __seen("hostess").some((a) => __I.HF.scrub.includes(__body(a))), null, 15000);
  }, { mode: "window", cfg: cfg("lead:0", { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("two days before, in rain: the rugs stay in, only the step is scrubbed", async (p) => {
    await install(p);
    await until(p, () => __seen("hostess").some((a) => __I.HF.scrub.includes(__body(a))), null, 25000);
    assert.equal(await p.evaluate(() => __decoF("fence")), 0);
  }, { mode: "window", cfg: cfg("lead:0", { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day before: the tray on the table, cut into diamonds, the syrup poured", async (p) => {
    await install(p);
    await until(p, () => __decoF("table") === 0, null, 20000);
    const r = await p.evaluate(() => __watch(25000, "table"));
    assert.deepEqual(r.frames.slice(0, 4), [0, 1, 2, 3]);
  }, { mode: "window", cfg: cfg("lead:1", { condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("the first morning: two children knock, bow, and a coin flies to each", async (p) => {
    await install(p);
    await until(p, () => __seen("child").length === 2, null, 25000);
    await until(p, () => __seen("child").some((a) => __body(a) === __I.KF.bow), null, 20000);
    await until(p, () => __flying("coin"), null, 15000);
    assert.equal(await p.evaluate(() => __seen("hostess").length), 1);
  }, { mode: "window", cfg: cfg("day:0", { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the first afternoon: the guests sit at the full table, a bite of pie, then the coffee", async (p) => {
    await install(p);
    await until(p, () => __decoF("table") === __I.TF.full, null, 20000);
    await until(p, () => __seen("guest").filter((a) => [__I.VF.sit, __I.VF.munch].includes(__body(a))).length === 2, null, 30000);
    const r = await p.evaluate(() => __watch(15000, "table", ["bite"]));
    assert.ok(r.frames.includes(await p.evaluate(() => __I.TF.coffee)), JSON.stringify(r));
    assert.deepEqual(r.props, ["bite"]);
  }, { mode: "window", cfg: cfg("day:0", { condition: "cloudy", phase: "afternoon" }), timeout: 120000 });

  h.test("a storm: the guests greet at the door and go without sitting down", async (p) => {
    await install(p);
    await until(p, () => __seen("guest").length === 2, null, 30000);
    const sat = await p.evaluate(async () => {
      for (let t = 0; t < 12000; t += 100) { if (__seen("guest").some((a) => __body(a) === __I.VF.sit)) return true; await __sleep(100); }
      return false;
    });
    assert.equal(sat, false);
  }, { mode: "window", cfg: cfg("day:1", { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the third day: a covered plate is carried to the door and handed over", async (p) => {
    await install(p);
    await until(p, () => __seen("visitor").length === 2, null, 25000);
    await until(p, () => __flying("plate"), null, 20000);
    await until(p, () => __seen("hostess").some((a) => __body(a) === __I.HF.plate), null, 5000);
  }, { mode: "window", cfg: cfg("day:2", { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the small hours: the window lit with a steady glow; she looks out and goes in", async (p) => {
    await install(p);
    await until(p, () => [2, 3].includes(__decoF("house")), null, 15000);
    await until(p, () => __seen("hostess").length === 1, null, 15000);
    await until(p, () => __decoF("house") === 2 && __seen("hostess").length === 0, null, 20000);
  }, { mode: "window", cfg: cfg("day:1", { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("the evening: the day's own beat by the lit window (two guests sit at the full table)", async (p) => {
    await install(p);
    await until(p, () => [2, 3].includes(__decoF("house")) && __decoF("table") === __I.TF.full, null, 15000);
    await until(p, () => __seen("guest").filter((a) => [__I.VF.sit, __I.VF.munch].includes(__body(a))).length === 2, null, 30000);
  }, { mode: "window", cfg: cfg("day:1", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("rain: the guests come under umbrellas", async (p) => {
    await install(p);
    await until(p, () => __seen("guest").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
  }, { mode: "window", cfg: cfg("day:1", { condition: "rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("no cards: a guest strolls along the bottom; no house", async (p) => {
    await install(p);
    await until(p, () => __seen("guest").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => !!T.decor("bajram-house")[0]), false);
  }, { mode: "window", cfg: cfg("day:1", { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  // the entry (the Belgrade calendar) is due on the same days and takes turns
  // with the show, from a random start: switched off here, so the show plays
  h.test("on its real date, switched on: 9 March 2027, the first day", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, ID, null, "day", 0]);
    await until(p, () => __seen("guest").length >= 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, shows: { ...ON.shows, holidays: { [ID]: true, [ENTRY]: false } }, preview: { date: "2027-03-09", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("the entry: #sf_preview=ramazanski-bajram-beograd-rs:day plays this show's code from this show's file, with the entry's ctx", async (p) => {
    await until(p, () => !!(sfTest.SHOW.run && sfTest.SHOW.run.ctx), null, 20000);
    const got = await p.evaluate(([id, entry]) => {
      const r = sfTest.SHOW.run, c = r.ctx(), e = sfTest.season(entry), s = sfTest.season(id);
      return [r.pick.id, c.season, c.show, c.entry, c.variant, c.part, e.play === s.play];
    }, [ID, ENTRY]);
    assert.deepEqual(got, [ENTRY, ENTRY, ID, ENTRY, null, "day", true]);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="child"]'), null, 30000);
    const files = p.asked.filter((u) => /skyfolk-show-/.test(u)).map((u) => /skyfolk-show-[a-z0-9-]+\.js/.exec(u)[0]);
    assert.equal(files.filter((f) => f === `skyfolk-show-${ID}.js`).length, 1, "the show's file, once");
    assert.ok(!files.includes(`skyfolk-show-${ENTRY}.js`), "the entry has none");
  }, { mode: "window", query: { lazy: "1" }, hash: `sf_preview=${ENTRY}:day,sunny,morning`, onPage: (p) => { p.asked = []; p.on("request", (r) => p.asked.push(r.url())); }, timeout: 60000 });
});
