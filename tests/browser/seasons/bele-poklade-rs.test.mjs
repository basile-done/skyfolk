// Bele poklade on the mock dashboard: each review line's scene, asserted where
// a program can see it. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "bele-poklade-rs";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-14", temperature: 10, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 200000, cfg: cfg(wx), ...o });
// What is on screen now, every 50 ms: the actors by name, their pose, mask, kind.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const list = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
    const at = (a) => { const r = a.getBoundingClientRect(); return { x: r.left + r.width / 2, top: r.top, n: a.dataset.sfActor, f: a.dataset.f, mask: a.dataset.mask, kind: a.dataset.kind, air: !!a.dataset.air, z: +a.style.zIndex, lvl: a.dataset.lvl, sunk: a.dataset.sunk, looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look) }; };
    __rec.push({ a: list.map(at), umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 50);
});
const seen = async (p, fn, arg, ms = 90000) => {
  await install(p);
  await until(p, fn, arg, ms);
  assert.ok((await p.evaluate(() => __rec)).every((s) => !s.umbrella), "no umbrella");
};
const one = (name, cond) => `__rec.some((s) => s.a.some((a) => a.n === "${name}" && (${cond})))`;
const all = (cond) => `__rec.some((s) => (${cond}))`;
const wait = (p, expr, ms) => seen(p, expr, null, ms);

describe("Bele poklade", () => {
  h.test("disguise: the headscarf and the moustache on the dog, three masks round it, the neighbour bends to it", async (p) => {
    await wait(p, all(`s.a.some((a) => a.kind === "scarf") && s.a.filter((a) => a.mask === "on").length === 3`));
    await until(p, all(`s.a.some((a) => a.kind === "dressed") && s.a.some((a) => a.n === "neighbour" && a.f === "bend" && s.a.some((d) => d.n === "dog" && Math.abs(d.x - a.x) < 60))`), null, 90000);
    // the cheese: in her hand down at the dog's mouth, then the dog has it
    await until(p, one("neighbour", `a.f === "feed" && a.looks.includes("cheese")`), null, 60000);
    await until(p, all(`s.a.some((a) => a.n === "cheese") && s.a.some((a) => a.n === "neighbour" && !a.looks.includes("cheese"))`), null, 30000);
  }, view());
  h.test("gate: arms hanging, the bare dog sitting, the neighbour laughing", async (p) => {
    await wait(p, all(`s.a.filter((a) => a.mask === "on" && a.f === "droop").length === 3 && s.a.some((a) => a.n === "dog" && a.kind === "bare" && /sit/.test(a.f))`), 60000);
  }, view({ phase: "morning", rising: true }));
  h.test("dress: the little one without a head in the coat, then masked", async (p) => {
    await wait(p, one("little", `a.f === "nohead"`), 40000);
    await until(p, one("little", `a.mask === "on"`), null, 60000);
  }, view({ phase: "dawn", rising: true }));
  h.test("small hours: the mouse with a bean", async (p) => {
    await wait(p, all(`s.a.some((a) => a.n === "mouse") && s.a.some((a) => a.n === "bean")`), 30000);
  }, view({ phase: "night", rising: true, condition: "clear-night" }));
  h.test("afternoon: then the swing, the young man sunk, then the plea and the bow over the hand", async (p) => {
    // one long window, so that the third sequence follows the second
    await p.evaluate(() => { const T = window.sfTest; if (T && T.SHOW) T.SHOW.MINUTE = 900000; });
    await wait(p, one("lad", `a.sunk === "1"`), 150000);
    await until(p, all(`s.a.some((a) => a.n === "father" && a.f === "kiss") && s.a.some((a) => a.n === "grandpa" && a.f === "sitHead")`), null, 90000);
    }, view({}, { timeout: 300000 }));
  h.test("dusk: the young woman over a low fire, then the little one high over one straw", async (p) => {
    await wait(p, all(`s.a.some((a) => a.n === "lass" && a.air) && s.a.some((a) => a.n === "fire" && a.lvl === "0")`), 60000);
    await until(p, all(`s.a.some((a) => a.n === "little" && a.air) && s.a.some((a) => a.n === "straw")`), null, 90000);
    await until(p, all(`s.a.some((a) => a.n === "father" && a.f === "catch")`), null, 60000);
  }, view({ phase: "dusk", condition: "partlycloudy" }, { timeout: 240000 }));
  h.test("night: the dog's nose to the ceiling over the eggs, then the child asleep", async (p) => {
    await wait(p, all(`s.a.some((a) => a.n === "dog" && a.kind === "yolk" && a.f === "noseUp")`), 60000);
    // the eggs lie behind the little one and the mother
    assert.ok(await p.evaluate(() => {
      const eggs = __rec.flatMap((s) => s.a.filter((a) => a.n === "egg").map((e) => [e, s]));
      return eggs.length > 0 && eggs.every(([e, s]) => s.a.filter((a) => a.n === "little" || a.n === "mother").every((a) => e.z < a.z));
    }), "eggs behind the people");
    await until(p, all(`s.a.some((a) => a.n === "little") && s.a.some((a) => a.n === "tuft") && s.a.filter((a) => a.n === "father" || a.n === "grandpa").length === 2`), null, 90000);
  }, view({ phase: "night", condition: "clear-night" }, { timeout: 240000 }));
  h.test("snow and frost at dusk: snow on heads, the fire burning", async (p) => {
    await wait(p, all(`s.a.some((a) => a.looks.includes("snowcap")) && s.a.some((a) => a.n === "fire")`), 30000);
  }, view({ phase: "dusk", condition: "snowy", temperature: -3 }));
  h.test("heat: the dog, masks still on", async (p) => {
    await wait(p, all(`s.a.some((a) => a.n === "dog") && s.a.filter((a) => a.mask === "on").length === 3`), 30000);
  }, view({ temperature: 27 }));
  h.test("no wide card: the file along the bottom edge", async (p) => {
    await wait(p, all(`s.a.filter((a) => a.mask === "on").length === 3 && s.a.some((a) => a.n === "dog" && a.kind === "dressed")`), 30000);
  }, view({}, { query: { cols: "4", stack: "0" } }));
});
