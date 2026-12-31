// Boys' Day on the mock dashboard: the review links, a scene each. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "boys-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-05", temperature: 23, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// A recorder, every 100 ms: the carp, the pole and everybody on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const show = document.querySelector("#skyfolk-show"), decor = document.querySelector('[data-sf-decor="bd-scene"]');
    const seen = (e) => +getComputedStyle(e).opacity > 0.5;
    const actors = show ? [...show.querySelectorAll("[data-sf-actor]")].filter(seen) : [];
    const carp = decor ? [...decor.querySelectorAll('[data-bd="carp"]')] : [];
    const pole = decor && decor.querySelector('[data-bd="pole"]');
    __rec.push({
      carp: carp.map((c) => ({ i: +c.dataset.i, pose: c.dataset.pose, snow: "snow" in c.dataset, w: c.querySelector("img").naturalWidth, top: c.getBoundingClientRect().top, filter: c.style.filter })),
      pole: pole ? pole.style.transform : null,
      who: actors.map((a) => ({ n: a.dataset.sfActor, pose: a.dataset.pose, doing: a.dataset.doing || "", v: a.dataset.v, x: a.getBoundingClientRect().left, looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), lean: (a.querySelector(".sq") || a).style.transform, cake: a.querySelector('[data-look="cake"], [data-look="hers"]')?.querySelector("img").style.transform || "" })),
      drops: decor ? decor.querySelectorAll('[data-bd="drop"]').length : 0, shade: !!(decor && decor.querySelector('[data-bd="shade"]')), shadeAt: decor?.querySelector('[data-bd="shade"]')?.style.left || "", flat: !!(decor && decor.querySelector('[data-bd="flat"]')),
      umbrella: !!document.querySelector('[data-look="umbrella"]'), puffs: show ? show.querySelectorAll("img:not(.st)").length : 0,
    });
  }, 100);
});
const who = (s, n) => s.who.find((a) => a.n === n);
const wait = (p, fn, ms = 60000) => until(p, fn, null, ms);
const rec = (p) => p.evaluate(() => __rec);
// the scene plays to its end, everybody is gone, and the next one starts
const next = (p) => wait(p, () => { const a = __rec.findIndex((s) => s.who.length), b = a < 0 ? -1 : __rec.findIndex((s, i) => i > a && !s.who.length); return b >= 0 && __rec.slice(b).some((s) => s.who.length); }, 120000);

describe("Boys' Day", () => {
  h.test("morning: the slanting pole, the blue carp handed up, the pole up, the boy blows, black, red and blue fill", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.who.some((a) => a.n === "carp") && s.who.some((a) => a.n === "small boy" && a.pose === "reach")), 60000);
    await wait(p, () => __rec.some((s) => s.carp.length === 3 && s.carp.every((c) => c.pose === "swim")), 60000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.pole === "rotate(76deg)"), "the pole lies slanting");
    assert.ok(r.some((s) => s.carp.length === 3 && s.carp.every((c) => c.pose === "hang") && s.pole === "rotate(0deg)"), "it stands, the carp hang");
    const first = (i) => r.findIndex((s) => s.carp.some((c) => c.i === i && c.pose === "swim"));
    assert.ok(first(0) < first(1) && first(1) < first(2), "black, red, blue");
    const blow = r.findIndex((s) => who(s, "small boy")?.pose === "blow");
    assert.ok(blow >= 0 && blow < first(0));
    await next(p);
  }, { ...view, cfg: cfg({ phase: "morning", rising: true }) });
  h.test("afternoon: three swim below the carp, then a cake in a leaf and a leaf on the boy's head", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => ["small boy", "older boy", "father"].every((n) => s.who.some((a) => a.n === n && a.doing))), 40000);
    await wait(p, () => __rec.some((s) => s.who.some((a) => a.n === "small boy" && a.looks.includes("leaf"))), 90000);
    const r = await rec(p);
    assert.ok(r.some((s) => who(s, "grandmother")?.looks.includes("plate")));
    assert.ok(r.some((s) => who(s, "small boy")?.looks.includes("cake")) && r.some((s) => who(s, "father")?.looks.includes("cake")) && r.some((s) => who(s, "older boy")?.looks.includes("cake")));
    // hers opens first (closed, half, flat), then his; a frame is 36 px wide
    const at = (n, f) => r.findIndex((s) => who(s, n)?.cake === `translateX(${-36 * f}px)`);
    const order = [at("grandmother", 1), at("grandmother", 2), at("small boy", 1), at("small boy", 2)];
    assert.ok(order[0] >= 0 && order.every((v, i) => !i || v > order[i - 1]), String(order));
    const c = r.find((s) => s.carp.length === 3);
    assert.ok(c.carp[0].w > c.carp[1].w && c.carp[1].w > c.carp[2].w, "the largest");
    assert.ok(c.carp[0].top < c.carp[1].top && c.carp[1].top < c.carp[2].top, "on top");
    await next(p);
  }, { ...view, cfg: cfg() });
  h.test("dawn: the basket, and two faces at the two ends of the red carp", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.who.some((a) => a.n === "carp") && s.who.some((a) => a.n === "small boy" && a.pose === "peek") && s.who.some((a) => a.n === "older boy" && a.pose === "peek")));
    const r = await rec(p);
    assert.ok(r.some((s) => who(s, "basket")));
    assert.ok(r.every((s) => s.carp.length === 0), "none on the pole yet");
    await next(p);
  }, { ...view, cfg: cfg({ phase: "dawn", rising: true }) });
  h.test("small hours: the boy lies down beside the flat carp", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.flat && s.who.some((a) => a.n === "small boy lying")));
    await next(p);
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: true }) });
  h.test("night: a lantern held up to the blue carp, the boy asleep on the father's arm", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.carp.some((c) => c.i === 2 && c.filter.includes("1.15")) && s.who.some((a) => a.n === "father" && a.pose === "ln0")));
    assert.ok((await rec(p)).some((s) => who(s, "father")?.pose === "ln1"));
    await next(p);
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night" }) });
  h.test("rain: the carp hang and drip, capes, no umbrella", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.drops && s.who.some((a) => a.n === "small boy" && a.pose === "awe")));
    const r = await rec(p);
    assert.ok(r.every((s) => !s.umbrella && s.carp.every((c) => c.pose === "rain") && s.who.every((a) => a.v === undefined || a.v === "rain")));
    await next(p);
  }, { ...view, cfg: cfg({ condition: "rainy" }) });
  h.test("storm: the father's arms round the pole, the boys holding", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.who.some((a) => a.n === "father" && a.pose === "pole") && s.who.filter((a) => a.pose === "cling").length === 2));
    assert.ok((await rec(p)).some((s) => s.carp.every((c) => c.pose === "jerk") && s.carp.length === 3));
    await next(p);
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });
  h.test("strong wind: the carp straight out, the small boy leaning into it", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.carp.length === 3 && s.carp.every((c) => c.pose === "straight") && s.who.some((a) => a.n === "small boy" && a.lean.includes("rotate(-24deg)"))));
    await next(p);
  }, { ...view, cfg: cfg({ condition: "windy" }) });
  h.test("snow at -2: white lines on the carp, breath, the boys' mouths open", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.who.some((a) => a.n === "small boy" && a.pose === "awe" && a.v === "frost") && s.puffs));
    assert.ok((await rec(p)).some((s) => s.carp.length === 3 && s.carp.every((c) => c.snow)));
    await next(p);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -2 }) });
  h.test("30 degrees: bare feet, the boys in the carp's shade", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.shade && s.who.some((a) => a.n === "older boy" && a.pose === "look" && a.v === "hot")));
    await wait(p, () => new Set(__rec.filter((s) => s.shadeAt).map((s) => s.shadeAt)).size >= 3);
    await next(p);
  }, { ...view, cfg: cfg({ temperature: 30 }) });
  h.test("stopped halfway (a scroll while the pole goes up): everybody hops out, no error", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.who.some((a) => a.n === "father" && /^push/.test(a.pose))));
    await p.evaluate(() => { (document.scrollingElement || document.body).scrollBy(0, 240); window.dispatchEvent(new Event("scroll")); });
    await wait(p, () => __rec.length && !__rec[__rec.length - 1].who.length, 10000);
    await p.waitForTimeout(2500);
  }, { ...view, cfg: cfg({ phase: "morning", rising: true }) });
  h.test("no wide card: father and small boy along the bottom, a carp each", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.who.length === 2 && s.who.every((a) => a.looks.includes("carp"))));
    const r = await rec(p);
    assert.ok(r.every((s) => !s.pole && s.who.every((a) => a.n === "father" || a.n === "small boy")));
    await next(p);
  }, { ...view, cfg: cfg(), query: { cols: 4, stack: "0" } });
});
