// Pancake Day on the mock dashboard: the review links' moments, one by one. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pancake-day-gb";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-02-09", temperature: 6, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 180000 };
// as a review link opens it, which replays: the sequences take turns
const link = (sky) => ({ ...view, query: { shows: ID, sf_preview: `${ID}:day,${sky},afternoon,rising:0,6,2027-02-09`, demo: "home" } });
// A recorder, every 50 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5;
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / parseFloat(a.style.width)) : -1; };
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => {
      const r = a.getBoundingClientRect(), sq = a.querySelector(".sq"), img = a.querySelector("img.st");
      const cake = a.querySelector('[data-look="pancake"]');
      return { n: a.dataset.sfActor, who: a.dataset.who || "", f: frame(a), x: r.left + r.width / 2, y: r.bottom, fixed: "sfFixed" in a.dataset, src: img ? img.src.length + img.src.slice(-60) : "",
        lift: sq ? -new DOMMatrixReadOnly(getComputedStyle(sq).transform).m42 : 0,
        cake: cake ? { up: -new DOMMatrixReadOnly(getComputedStyle(cake).transform).m42, head: cake.dataset.on === "head" } : null,
        in: a.dataset.in || "", count: a.dataset.n || "",
        lean: [...a.querySelectorAll('[data-look="ropeseg"]')].map((s) => new DOMMatrixReadOnly(getComputedStyle(s).transform).m41) };
    });
    __rec.push({ actors, breath: root.querySelectorAll(".pk-breath").length, steam: root.querySelectorAll(".pk-steam").length, umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 50);
});
const named = (s, n) => s.actors.filter((a) => a.n === n);
// Waits until a sample satisfies fn (a function's source, run in the page).
const moment = async (p, fn, timeout = 60000) => {
  await until(p, (src) => { const ok = new Function(`return (${src})`)(); return __rec.some((s) => ok(s, (n) => s.actors.filter((a) => a.n === n))); }, fn.toString(), timeout);
};
const run = (fn) => async (p) => { await install(p); await fn(p); assert.ok((await p.evaluate(() => __rec)).every((s) => !s.umbrella), "no umbrella"); };

describe("Pancake Day", () => {
  h.test("afternoon: three in aprons run with three pancakes in the air, one lands on a headscarf, the old one serves the ringer", run(async (p) => {
    await moment(p, (s, of) => of("runner").length === 3 && of("runner").every((a) => a.cake && a.cake.up > 8));
    await moment(p, (s, of) => of("runner").some((a) => a.who === "young" && a.cake && a.cake.head));
    await moment(p, (s, of) => of("served").length === 1 && of("ringer").length === 1 && Math.abs(of("served")[0].x - of("ringer")[0].x) < 40 && of("runner").some((a) => a.who === "old" && !a.cake && a.x < of("ringer")[0].x));
  }), { ...view, cfg: cfg() });
  h.test("afternoon, second sequence: ten in the air over the rope before the sea", run(async (p) => {
    await moment(p, (s, of) => of("sea").length === 1 && of("rope")[0] && of("rope")[0].count === "10" && of("rope")[0].in === "1" && [...of("skipper"), ...of("welly")].length === 10 && [...of("skipper"), ...of("welly")].every((a) => a.lift > 10), 120000);
  }), link("sunny"));
  h.test("morning: a ringer on his toes, a swinging bell, a woman at a window", run(async (p) => {
    await moment(p, (s, of) => of("house")[0] && of("house")[0].f === 1 && of("bell")[0] && of("bell")[0].f !== 2 && of("ringer").length === 1);
  }), { ...view, cfg: cfg({ phase: "morning", rising: true }) });
  h.test("dawn: the boy with half a shell in each hand", run(async (p) => {
    await moment(p, (s, of) => of("shell").length === 2 && of("son").length === 1 && of("shell").every((a) => Math.abs(a.x - of("son")[0].x) < 40) && (of("shell")[0].x - of("son")[0].x) * (of("shell")[1].x - of("son")[0].x) < 0);
  }), { ...view, cfg: cfg({ phase: "dawn", rising: true }) });
  h.test("dusk: the pancake turns over above the pan; the girl steps aside with the pan and catches it", run(async (p) => {
    await moment(p, (s, of) => of("pancake")[0] && of("pan")[0] && of("pancake")[0].f === 3 && of("pancake")[0].y < of("pan")[0].y - 20);
    await moment(p, (s, of) => of("daughter")[0] && of("pan")[0] && __rec.some((o) => { const d = o.actors.find((a) => a.n === "daughter"), n = o.actors.find((a) => a.n === "pan"); return d && n && of("daughter")[0].x - d.x > 18 && of("pan")[0].x - n.x > 18 && of("daughter")[0].x - of("pan")[0].x < 50; }));
  }), { ...view, cfg: cfg({ phase: "dusk" }) });
  h.test("night, second sequence: a biscuit-sized pancake broken in two", run(async (p) => {
    await moment(p, (s, of) => of("pancake").length === 1 && of("pancake")[0].f === 11, 90000);
    await moment(p, (s, of) => of("pancake").length === 2 && of("pancake").every((a) => a.f === 12), 60000);
  }), { ...view, cfg: cfg({ phase: "night", condition: "clear-night" }) });
  h.test("small hours: a cat with a paw lifted before the eggs", run(async (p) => {
    await moment(p, (s, of) => of("cat")[0] && of("cat")[0].f === 0 && of("eggbowl").length === 1);
    await moment(p, (s, of) => of("cat")[0] && of("cat")[0].f === 3);
  }), { ...view, cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }) });
  h.test("rain: the runners in other clothes, no umbrella", run(async (p) => {
    await moment(p, (s, of) => of("runner").length === 3 && of("runner").every((a) => a.cake));
  }), { ...view, cfg: cfg({ condition: "rainy" }) });
  h.test("storm, second sequence: the rope bowed by the wind, a sea", run(async (p) => {
    await moment(p, (s, of) => of("sea").length === 1 && of("rope")[0] && Math.min(...of("rope")[0].lean) < -15, 120000);
  }), { ...view, query: link("lightning-rainy").query });
  h.test("snow at -2: breath, steam over the pancakes", run(async (p) => {
    await moment(p, (s) => s.breath > 0);
    await moment(p, (s) => s.steam > 0);
  }), { ...view, cfg: cfg({ condition: "snowy", temperature: -2 }) });
  h.test("narrow cards: three runners along the bottom of the screen", run(async (p) => {
    await moment(p, (s, of) => of("runner").length >= 2 && of("runner").every((a) => a.fixed && a.y > innerHeight - 20));
  }), { ...view, viewport: { width: 390, height: 800 }, query: { cols: 4, stack: "0" }, cfg: cfg() });
});
