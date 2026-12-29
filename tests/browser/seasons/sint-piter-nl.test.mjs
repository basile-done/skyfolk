// Sint Piter on the mock dashboard: one test for each review link. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sint-piter-nl";
const NAMES = ["sint-piter", "rider", "horse", "child", "grownup", "small-child", "parent", "boot", "sack", "nuts", "balloon", "boat", "duck"];
const view = (part, date, wx, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: { ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 5, condition: "partlycloudy", ...wx } }, ...more });
// A sample every 100 ms of everything the show has on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.6).map((a) => {
      const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, sheet: a.dataset.sheet, f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : 0, x: r.left + r.width / 2, y: r.bottom, w: r.width };
    });
    const set = (id) => document.querySelector(`[data-sf-decor="${id}"]`);
    const front = (id) => set(id) && set(id).querySelector("[data-front]");
    __rec.push({
      actors, scene: root.dataset.spScene,
      quay: !!set("sp-quay"), lamp: (root.querySelector("[data-boatlamp]") || {}).offsetWidth || 0, stable: !!set("sp-stable"), stableLamp: !!(set("sp-stable") && set("sp-stable").querySelector("[data-lamp]")),
      school: front("sp-school") ? +front("sp-school").dataset.f : null, shop: front("sp-window") ? +front("sp-window").dataset.f : null,
      house: front("sp-house") ? +front("sp-house").dataset.f : null,
      boot: !!(set("sp-house") && set("sp-house").querySelector("[data-boot]")), nuts: !!(set("sp-house") && set("sp-house").querySelector("[data-nuts]")), sack: !!(set("sp-house") && set("sp-house").querySelector("[data-sack]")),
      umbrella: !!root.querySelector('[data-look="umbrella"]'), snowcaps: root.querySelectorAll('[data-look="snowcap"]').length,
    });
  }, 100);
});
// Wait for a sample that holds `ok` (the source of a function of the sample) → that sample.
const seen = async (p, ok, ms = 60000) => {
  await until(p, (src) => window.__rec.some(new Function("s", `const all = (n) => s.actors.filter((a) => a.n === n); return (${src})(s, all)`)), ok.toString(), ms);
  const s = await p.evaluate((src) => window.__rec.find(new Function("s", `const all = (n) => s.actors.filter((a) => a.n === n); return (${src})(s, all)`)), ok.toString());
  for (const a of s.actors) assert.ok(NAMES.includes(a.n), a.n);
  assert.equal(s.umbrella, false);
  return s;
};
const show = (name, opts, fn) => h.test(name, async (p) => { await install(p); await fn(p); }, opts);
const D19 = "2027-02-19", D20 = "2027-02-20", D21 = "2027-02-21";

describe(ID, () => {
  show("1 2 dusk on the 21st: he walks the quay with a child at his hand, then waves from the deck", view("day", D21, { phase: "dusk" }), async (p) => {
    const walk = await seen(p, (s, all) => s.quay && all("boat").length === 1 && all("sint-piter").some((a) => a.f >= 7 && a.f <= 10) && all("child").some((a) => a.f >= 7 && a.f <= 10));
    assert.ok(walk.lamp > 10, "a lit lamp");
    const wave = await seen(p, (s, all) => all("boat").length === 1 && all("sint-piter").some((a) => a.f === 12 || a.f === 13) && all("child").concat(all("grownup")).filter((a) => a.f === 17 || a.f === 18).length === 5);
    assert.equal(wave.actors.filter((a) => a.n === "rider" || a.n === "horse").length, 0);
    await seen(p, (s, all) => all("boat").length === 0 && all("child").length === 3);
  });
  show("3 the morning of the 21st: on a black horse, the staff raised, three children on foot", view("day", D21, { phase: "morning" }), async (p) => {
    const s = await seen(p, (s, all) => all("rider").some((a) => a.f === 7) && all("child").length === 3);
    const horse = s.actors.find((a) => a.n === "rider");
    for (const k of s.actors.filter((a) => a.n === "child")) assert.ok(Math.abs(k.x - horse.x) > 40, "not under the horse");
  });
  show("4 19 February, morning: in at the school door with a child, the horse waiting", view("lead", D19, { phase: "morning" }), async (p) => {
    await seen(p, (s, all) => s.school !== null && all("horse").length === 1 && all("sint-piter").some((a) => a.f >= 16) && all("child").length === 1);
    await seen(p, (s, all) => all("horse").length === 1 && all("sint-piter").length === 0 && all("child").length === 0);
    await seen(p, (s, all) => all("horse").some((a) => a.f >= 10 && a.f <= 13) && all("sint-piter").length === 1);
  });
  show("5 6 19 February, afternoon: the ride, then four boots, the child points and holds the boot up", view("lead", D19, { phase: "afternoon" }), async (p) => {
    await seen(p, (s) => s.scene === "ride", 20000);
    await seen(p, (s, all) => s.shop === 0 && all("small-child").some((a) => a.f === 21), 90000);
    await seen(p, (s, all) => s.shop % 4 >= 2 && all("small-child").some((a) => /^smallBoot/.test(a.sheet) && a.f === 2), 60000);
  });
  show("7 the small hours: the horse by its lamp, nobody there", view("lead", D20, { phase: "night", rising: true }), async (p) => {
    const s = await seen(p, (s, all) => s.stable && s.stableLamp && all("horse").some((a) => a.f === 8 || a.f === 9));
    assert.deepEqual(s.actors.map((a) => a.n), ["horse"]);
  });
  show("8 dawn on the 21st: the empty quay, a duck, no boat", view("day", D21, { phase: "dawn" }), async (p) => {
    const s = await seen(p, (s, all) => s.quay && all("duck").length === 1);
    assert.deepEqual(s.actors.map((a) => a.n), ["duck"]);
  });
  show("9 15 the afternoon of the 21st in a strong wind: balloons rise and drift", view("day", D21, { phase: "afternoon", condition: "windy" }), async (p) => {
    const held = await seen(p, (s, all) => all("balloon").length === 3 && all("child").length === 3);
    const low = Math.min(...held.actors.filter((a) => a.n === "balloon").map((a) => a.x));
    await seen(p, (s, all) => all("child").length === 3 && all("child").some((a) => a.f === 17 || a.f === 18), 30000);
    const moved = await p.evaluate((x) => window.__rec.some((s) => s.actors.some((a) => a.n === "balloon" && a.x > x + 40)), low);
    assert.ok(moved, "carried sideways");
    await seen(p, (s) => s.scene === "ride", 60000);
  });
  show("10 11 the night of the 21st: the boot and the spice nuts, then the sack and the child's arms up", view("day", D21, { phase: "night" }), async (p) => {
    await seen(p, (s) => s.scene === "shoe" && s.boot && s.nuts);
    await seen(p, (s, all) => s.scene === "door" && s.boot && s.sack && all("small-child").some((a) => a.f === 23) && all("parent").length === 1, 60000);
    await seen(p, (s, all) => s.scene === "door" && !s.sack && all("parent").some((a) => /^parentSack/.test(a.sheet) && a.f >= 7), 30000);
    await seen(p, (s, all) => s.scene === "door" && all("boot").length === 1 && all("small-child").length === 1, 30000);
    await p.waitForTimeout(2500);
    const left = await p.evaluate(() => window.__rec.flatMap((s) => [["boot", "small-child"]].flatMap(([thing, who]) => {
      const t = s.actors.find((a) => a.n === thing), w = s.actors.find((a) => a.n === who);
      return s.scene === "door" && t && w && Math.abs(t.x - w.x) > 60 ? [`${thing} ${Math.round(t.x - w.x)}`] : [];
    })));
    assert.deepEqual(left, [], "carried in, not left in the air");
    await seen(p, (s) => s.scene && s.scene !== "door", 60000); // the scene ends, and the next one plays
  });
  show("12 rain at dusk: hoods, no umbrella", view("day", D21, { phase: "dusk", condition: "rainy" }), async (p) => {
    const s = await seen(p, (s, all) => all("child").length === 3 && all("grownup").length === 2);
    for (const a of s.actors.filter((a) => a.n === "child" || a.n === "grownup")) assert.match(a.sheet, /Hood$/);
    assert.ok(s.actors.filter((a) => a.n === "sint-piter").every((a) => a.sheet === "sp_wet"));
  });
  show("13 snow and frost at dusk: snow on him, the folk and the boat", view("day", D21, { phase: "dusk", condition: "snowy", temperature: -2 }), async (p) => {
    await seen(p, (s, all) => all("sint-piter").length === 1 && all("boat").some((a) => a.f === 1) && s.snowcaps >= 6);
  });
  show("14 fog at dusk: the boat's lamp a wide disc", view("day", D21, { phase: "dusk", condition: "fog" }), async (p) => {
    assert.ok((await seen(p, (s, all) => all("boat").length === 1 && s.lamp > 0)).lamp >= 60);
  });
  show("16 27 degrees: the children in jumpers", view("lead:1", D20, { phase: "morning", condition: "sunny", temperature: 27 }), async (p) => {
    const s = await seen(p, (s, all) => all("child").length === 3);
    for (const a of s.actors.filter((a) => a.n === "child")) assert.match(a.sheet, /Jumper$/);
  });
  for (const [name, part, date, phase, ok] of [
    ["the farewell", "day", D21, "dusk", (s, all) => all("sint-piter").some((a) => a.f === 12 || a.f === 13)],
    ["the school visit", "lead", D19, "morning", (s, all) => all("child").length === 1 && all("sint-piter").length === 1],
    ["the boot's fetching", "lead", D19, "dusk", (s, all) => all("boot").length === 1],
  ]) show(`stopped halfway (the tab hidden) in ${name}: nothing left, no error`, view(part, date, { phase }), async (p) => {
    await seen(p, ok);
    await p.evaluate(() => T.hide(true));
    await p.waitForTimeout(2500);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor], #skyfolk-decor [data-sf-decor^='sp-']").length), 0);
    assert.deepEqual(p.errs, []);
  });
  show("17 no wide card: along the bottom of the screen, waving, no boat", view("day", D21, { phase: "dusk" }, { query: { cols: "4", stack: "0" } }), async (p) => {
    const s = await seen(p, (s, all) => all("sint-piter").some((a) => a.f === 14) && all("child").some((a) => a.f === 17 || a.f === 18));
    assert.equal(s.quay, false);
    assert.equal(s.actors.filter((a) => a.n === "boat").length, 0);
  });
});
