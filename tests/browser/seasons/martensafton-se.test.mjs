// Mårtensafton on the mock dashboard: the review links one by one (the game at
// the barrel and behind the fence, the file of geese, the small hours, the
// soup, the roast and the cake, each weather, a narrow card and no wide card),
// and a scene stopped halfway. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "martensafton-se";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-11-10", temperature: 5, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = (wx, extra = {}) => ({ mode: "window", viewport: PHONE, timeout: 240000, cfg: cfg(wx), ...extra });

// A recorder, every 100 ms: who is seen, in which frame and where.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const who = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
      return {
        n: a.dataset.sfActor, i: a.dataset.n, seat: !!a.dataset.seat, sheet: a.dataset.sheet,
        f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1,
        x: r.left + r.width / 2, top: r.top, bottom: r.bottom, w: r.width,
      };
    }).filter((a) => a.x + a.w / 2 > 0 && a.x - a.w / 2 < innerWidth);
    const has = (sel) => [...document.querySelectorAll(sel)].length;
    __rec.push({
      who, H: innerHeight, yard: has('[data-sf-decor="ma-yard"] [data-ma="barrel"]'), coats: has('[data-ma="coat"]'), branch: has('[data-ma="branch"]'), drops: has('[data-ma="drop"]'),
      umbrella: has('#skyfolk-show [data-look="umbrella"]'), caps: has('#skyfolk-show [data-look="snowcap"]'), breath: has('#skyfolk-show [data-look="breath"]'),
    });
  }, 100);
});
const geese = (s) => s.who.filter((a) => a.n === "goose");
const one = (s, n) => s.who.find((a) => a.n === n);
const seat = (s) => s.who.find((a) => a.seat);
// Waits for a sample the test (a function of one sample, self-contained) accepts, and returns it.
const see = async (p, test, ms = 90000) => {
  await until(p, (src) => __rec.some(new Function(`return (${src})`)()), test.toString(), ms);
  return p.evaluate((src) => __rec.find(new Function(`return (${src})`)()), test.toString());
};
const rec = (p) => p.evaluate(() => __rec);

describe("Mårtensafton", () => {
  h.test("morning: the necks and marks, the cross boy, then in the third sequence the boy among the geese", async (p) => {
    await install(p);
    // 1: four necks out, four beaks open, while she is there and he is hidden
    const necks = await see(p, (s) => { const g = s.who.filter((a) => a.n === "goose"); return g.length === 4 && g.every((a) => a.f === 7) && s.who.some((a) => a.n === "sister"); });
    assert.ok(necks.yard);
    // 2: hands spread, all four looking at the sky
    await see(p, (s) => { const g = s.who.filter((a) => a.n === "goose"); return g.length === 4 && g.every((a) => a.f === 9) && s.who.some((a) => a.n === "boy" && a.f === 7); });
    // 3: the second hiding, crouching with geese on both sides of him
    const among = await see(p, (s) => { const b = s.who.find((a) => a.n === "boy" && a.f === 6), g = s.who.filter((a) => a.n === "goose"); return !!b && g.length === 4 && g.some((a) => a.x < b.x) && g.some((a) => a.x > b.x); }, 200000);
    assert.equal(geese(among).length, 4);
    const all = await rec(p);
    assert.ok(all.every((s) => !s.umbrella && !one(s, "roast")));
  }, view());
  h.test("dawn: the last goose walks into the third", async (p) => {
    await install(p);
    const s = await see(p, (s) => s.who.filter((a) => a.n === "goose" && a.f === 14).length === 2);
    const two = geese(s).filter((a) => a.f === 14);
    assert.deepEqual(two.map((a) => a.i).sort(), ["2", "3"]);
    assert.ok(Math.abs(two[0].x - two[1].x) < two[0].w, "they touch");
  }, view({ phase: "dawn" }));
  h.test("small hours: three asleep, the last awake and asking", async (p) => {
    await install(p);
    const s = await see(p, (s) => s.who.some((a) => a.n === "ask") && s.who.filter((a) => a.n === "goose").length === 4);
    assert.deepEqual(geese(s).filter((a) => a.f !== 5).map((a) => a.i), ["3"]);
  }, view({ phase: "night", condition: "clear-night" }));
  h.test("dusk: the tip of the spoon in the soup", async (p) => {
    await install(p);
    const s = await see(p, (s) => s.who.some((a) => a.seat && a.f === 3) && s.who.some((a) => a.n === "soup"));
    assert.ok(one(s, "tureen") && one(s, "mother") && one(s, "grandpa"));
  }, view({ phase: "dusk", rising: false, condition: "partlycloudy" }));
  h.test("night: the roast held high and no goose; then the cake and the boy asleep", async (p) => {
    await install(p);
    const s = await see(p, (s) => s.who.some((a) => a.n === "roast") && s.who.some((a) => a.n === "grandpa" && (a.f === 14 || a.f === 15)));
    assert.ok(one(s, "roast").top < one(s, "grandpa").top, "the dish over his head");
    await see(p, (s) => s.who.some((a) => a.seat && a.f === 9) && s.who.some((a) => a.n === "cake"), 200000);
    const all = await rec(p);
    assert.ok(all.every((x) => !geese(x).length && !x.yard), "no live goose at night");
    const from = all.findIndex((x) => one(x, "cake"));
    assert.ok(all.slice(from).every((x) => !one(x, "roast")), "the dish is gone");
  }, view({ phase: "night", rising: false, condition: "clear-night" }));
  h.test("rain: hoods, shaken tails, no umbrella", async (p) => {
    await install(p);
    await see(p, (s) => s.who.some((a) => a.n === "goose" && (a.f === 12 || a.f === 13)));
    await see(p, (s) => s.who.some((a) => a.n === "sister" && a.sheet === "sisterWet"));
    await see(p, (s) => s.who.some((a) => a.n === "boy" && a.sheet === "boyWet"));
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, view({ condition: "rainy" }));
  h.test("storm: low necks, open beaks, close together", async (p) => {
    await install(p);
    const s = await see(p, (s) => s.who.filter((a) => a.n === "goose" && a.f === 11).length === 4);
    const x = geese(s).map((a) => a.x).sort((a, b) => a - b);
    assert.ok(x[3] - x[0] <= 3 * 40 + 4, "close");
  }, view({ condition: "lightning-rainy" }));
  h.test("snow and frost: white backs, webbed prints, breath", async (p) => {
    await install(p);
    await see(p, (s) => s.who.some((a) => a.n === "print") && s.caps > 0 && s.breath > 0);
  }, view({ condition: "snowy", temperature: -3 }));
  h.test("night, storm: a branch behind the panes", async (p) => {
    await install(p);
    const s = await see(p, (s) => s.branch > 0 && s.who.some((a) => a.n === "table"));
    assert.ok(s.drops > 0);
  }, view({ phase: "night", rising: false, condition: "lightning-rainy" }));
  h.test("27 degrees: the coats on the fence", async (p) => {
    await install(p);
    await see(p, (s) => s.coats === 2 && s.who.some((a) => a.n === "sister" && a.sheet === "sisterLight"));
  }, view({ temperature: 27 }));
  h.test("a 230 px card: three geese and the barrel", async (p) => {
    await install(p);
    const s = await see(p, (s) => s.who.filter((a) => a.n === "goose").length === 3 && s.yard > 0);
    assert.equal(geese(s).length, 3);
    assert.ok((await rec(p)).every((s) => geese(s).length <= 3));
  }, view({}, { viewport: { width: 500, height: 844 }, query: { cols: 2, stack: "0" } }));
  h.test("no wide card: four geese along the bottom", async (p) => {
    await install(p);
    const s = await see(p, (s) => s.who.filter((a) => a.n === "goose").length === 4);
    assert.ok(!s.yard && geese(s).every((a) => a.bottom > s.H - 20), "at the foot of the screen");
  }, view({}, { query: { cols: 4, stack: "0" } }));
  h.test("hidden in the middle of the game: no error when the tab comes back", async (p) => {
    await install(p);
    await see(p, (s) => s.who.some((a) => a.n === "sister"));
    const hidden = (v) => p.evaluate((v) => { Object.defineProperty(document, "hidden", { configurable: true, get: () => v }); document.dispatchEvent(new Event("visibilitychange")); }, v);
    await hidden(true);
    await p.waitForTimeout(1500);
    await hidden(false);
    await p.waitForTimeout(4000);
  }, view());
});
