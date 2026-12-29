// Dia di Rincon on the mock dashboard, one assertion per review link: the
// parade, the stage, the pennant, the stall, the small hours and the dawn, each
// weather's change, a phone with no wide card, and a scene stopped halfway.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dia-di-rincon-nl";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-04-30", temperature: 24, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 200000, cfg: cfg(wx), ...o });
const MORNING = { phase: "morning", rising: true };
// A recorder, ten times a second: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().left < innerWidth && a.getBoundingClientRect().right > 0;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => ({
      n: a.dataset.sfActor, k: a.dataset.kind, v: a.dataset.v, pose: a.dataset.pose || "", shades: "shades" in a.dataset,
      x: Math.round(a.getBoundingClientRect().left), y: Math.round(a.getBoundingClientRect().top),
      looks: [...a.querySelectorAll("[data-look]")].filter((e) => !("sfLeaving" in e.dataset)).map((e) => e.dataset.look),
    }));
    const decor = (id) => document.querySelector(`[data-sf-decor="rin-${id}"]`);
    const count = (id, k) => (decor(id) ? decor(id).querySelectorAll(`[data-rin="${k}"]`).length : 0);
    const table = decor("stall")?.querySelector('[data-rin="table"] img');
    __rec.push({
      actors, stage: !!decor("stage"), stall: !!decor("stall"), pole: !!decor("pole"),
      stageLit: count("stage", "lamp-lit"), stallLit: count("stall", "lamp-lit"),
      table: table ? Math.abs(Math.round(new DOMMatrixReadOnly(getComputedStyle(table).transform).m41 / table.parentElement.offsetWidth)) : null,
      crate: count("stall", "crate"), drops: count("stall", "drop"), snow: count("stage", "snow") + count("stall", "snow") + count("pole", "snow"),
      pennant: decor("pole")?.querySelector('[data-rin="pennant"]')?.dataset.kind || null,
      notes: [...root.children].filter((e) => !e.dataset.sfActor && e.querySelector("img")).length,
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
      stream: !!root.querySelector('[data-rin="stream"]'), breath: root.querySelectorAll("[data-rin-breath]").length,
    });
  }, 100);
});
const seenBy = (p, fn, ms = 90000) => until(p, `__rec.some(${fn})`, null, ms);
const rec = (p) => p.evaluate(() => __rec);
const of = (s, n) => s.actors.filter((a) => a.n === n);
const noUmbrella = (r) => assert.ok(r.every((s) => !s.umbrella), "no umbrella");

describe("Dia di Rincon", () => {
  h.test("links 1-3, the afternoon: the parade, the two claps, then the stage", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "dancer" && a.pose.startsWith("clapF")).length === 6');
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "child") && s.actors.filter((a) => a.n === "dancer").length === 4');
    const r = await rec(p);
    const full = r.find((s) => of(s, "dancer").length === 6 && of(s, "drummer").length && of(s, "guitarist").length);
    assert.ok(full && r.some((s) => s.notes && of(s, "drummer").length), "link 1");
    assert.ok(Math.min(of(full, "drummer")[0].x, of(full, "guitarist")[0].x) > Math.max(...of(full, "dancer").map((a) => a.x)), "link 1: the band ahead");
    const clap = r.find((s) => of(s, "dancer").filter((a) => a.pose.startsWith("clapF")).length === 6);
    assert.equal(new Set(of(clap, "dancer").map((a) => a.x)).size, 6, "link 2: nobody hidden behind another");
    const stage = r.find((s) => of(s, "child").length && of(s, "dancer").length === 4 && of(s, "drummer").length && of(s, "guitarist").length);
    assert.ok(stage && stage.stage, "link 3");
    assert.ok(r.every((s) => !s.stageLit), "no lamps by day");
    noUmbrella(r);
  }, view({}));

  h.test("links 4, 5, the morning: the pennant pulled up, then a pastry from hand to hand", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "buyer" && a.looks.includes("pastry"))');
    const r = await rec(p);
    const up = r.filter((s) => of(s, "pennant").length && of(s, "puller").some((a) => a.pose.startsWith("pull")));
    const ys = up.map((s) => of(s, "pennant")[0].y);
    assert.ok(ys.length > 10 && Math.max(...ys) - Math.min(...ys) > 70, "link 4: it climbs");
    assert.ok(r.findIndex((s) => s.pennant === "fly") > r.findIndex((s) => of(s, "pennant").length), "bare first, then flying");
    assert.ok(r.some((s) => of(s, "seller").some((a) => a.pose === "reach" && a.looks.includes("pastry")) && of(s, "buyer").some((a) => a.pose === "reach")), "link 5: both hands on it");
    await seenBy(p, "(s) => s.stream");
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "child" && a.looks.includes("cup"))');
    assert.ok(r.filter((s) => of(s, "buyer").length).every((s) => s.pennant === "fly"));
  }, view(MORNING));

  h.test("link 6, an afternoon whose morning was never played: the pennant flies", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.pennant === "fly"', 30000);
    assert.equal((await rec(p)).filter((s) => of(s, "puller").length).length, 0);
  }, view({ temperature: 26 }));

  h.test("link 7, the small hours: a crate, a bare table, one lamp, a bare pole", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.looks.includes("cloth")) || s.actors.some((a) => a.n === "cloth")', 60000);
    const r = await rec(p);
    assert.ok(r.some((s) => of(s, "seller").some((a) => a.looks.includes("crate"))), "a crate in both arms");
    const s = r.find((x) => of(x, "cloth").length);
    assert.ok(s.crate === 1 && s.table === 0 && s.stallLit === 1 && s.stageLit === 0 && s.pennant === null);
  }, view({ phase: "night", rising: true, condition: "clear-night" }));

  h.test("link 8, dawn: tray, jug and cups set down, then the child's pastry", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "child" && a.looks.includes("pastry"))', 60000);
    const r = await rec(p);
    assert.equal(r.find((s) => s.stall).table, 0, "bare at first");
    for (const k of ["tray", "jug"]) assert.ok(r.some((s) => of(s, "seller").some((a) => a.looks.includes(k))), k);
    assert.ok(r.some((s) => of(s, "seller").length && of(s, "arm").length), "each cup on her arm");
    assert.equal(r.find((s) => of(s, "child").some((a) => a.looks.includes("pastry"))).table, 11, "all set");
  }, view({ phase: "dawn", rising: true }));

  h.test("link 9, dusk: the parade, lamps lit", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "dancer").length === 6 && s.stageLit === 5 && s.stallLit === 1');
  }, view({ phase: "dusk", condition: "partlycloudy" }));

  h.test("link 10, night: the string of lamps over the dancing", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.stageLit === 5 && s.actors.some((a) => a.n === "drummer") && s.actors.filter((a) => a.n === "dancer").length === 4');
  }, view({ phase: "night", condition: "clear-night" }));

  h.test("link 11, rain: capes, drops off the awning, a hanging pennant, no umbrella", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "dancer" && a.v === "W").length === 6 && s.drops > 0 && s.pennant === "hang"');
    noUmbrella(await rec(p));
  }, view({ condition: "rainy" }));

  h.test("link 12, storm: the drummer alone on the stage, one couple", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "child") && s.actors.some((a) => a.n === "drummer")');
    await p.waitForTimeout(3000);
    const s = (await rec(p)).at(-1);
    assert.deepEqual([of(s, "drummer").length, of(s, "guitarist").length, of(s, "dancer").length], [1, 0, 2]);
  }, view({ condition: "lightning-rainy", temperature: 22 }));

  h.test("link 13, wind: the pennant stands out, the skirts blow", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.pennant === "taut" && s.actors.filter((a) => a.n === "dancer" && a.v === "B").length === 3');
  }, view({ condition: "windy" }));

  h.test("link 14, snow and frost: snow on stage, stall and pole, jackets", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.snow >= 3 && s.actors.filter((a) => a.n === "dancer" && a.v === "C" && a.looks.includes("snow")).length === 6 && s.breath > 0');
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "child" && a.v === "C") && s.breath > 0');
  }, view({ condition: "snowy", temperature: -2 }));

  h.test("link 15, a foggy morning: lamps lit by day", async (p) => {
    await install(p);
    await seenBy(p, "(s) => s.stageLit === 5 && s.stallLit === 1", 30000);
  }, view({ ...MORNING, condition: "fog", temperature: 20 }));

  h.test("link 16, 35 degrees: two dancers in dark glasses", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "dancer").length === 6');
    const s = (await rec(p)).find((x) => of(x, "dancer").length === 6);
    assert.equal(of(s, "dancer").filter((a) => a.shades && a.looks.includes("shades")).length, 2);
  }, view({ temperature: 35 }));

  h.test("link 17, no wide card: the parade along the bottom, nothing stands", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "dancer").length === 6');
    const r = await rec(p);
    assert.ok(r.every((s) => !s.stage && !s.stall && !s.pole));
    assert.ok(of(r.find((s) => of(s, "dancer").length === 6), "dancer").every((a) => a.y > PHONE.height - 80));
  }, view({}, { query: { cols: "4", stack: "0" } }));

  h.test("a pennant pull stopped halfway, by reduced motion: nothing left, no errors", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "pennant")', 30000);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 30000);
    await p.waitForTimeout(3000);
  }, view(MORNING));
});
