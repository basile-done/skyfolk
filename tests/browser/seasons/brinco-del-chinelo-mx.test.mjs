// Brinco del Chinelo on the mock dashboard: the band and the crowd on one
// beat, the small card, the dawn, the small hours, the weathers, the march
// along the bottom of a screen with no wide card, and a scene stopped
// halfway. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "brinco-del-chinelo-mx";
const cfg = (wx, day = 0) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: "2027-02-07", temperature: 18, condition: "sunny", phase: "morning", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 240000 };
// A recorder, every 100 ms: who is on screen, and in which frame.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (a) => { const img = a.querySelector("img.st"); return img && a.offsetWidth ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().left < innerWidth && a.getBoundingClientRect().right > 0;
    const who = [...root.querySelectorAll("[data-sf-actor]")].filter(seen);
    __rec.push({
      scene: root.dataset.bcScene || document.querySelector("[data-bc-scene]")?.dataset.bcScene || null,
      who: who.map((a) => a.dataset.sfActor),
      side: who.filter((a) => a.dataset.sfActor === "chinelo").map((a) => [a.dataset.n, frame(a)]),
      jumps: who.filter((a) => a.dataset.sfActor === "chinelo").map(frame),
      umbrella: who.filter((a) => a.dataset.sfActor === "chinelo" || a.dataset.sfActor === "band").some((a) => a.querySelector('[data-look="umbrella"]')),
      looks: [...new Set([...root.querySelectorAll("[data-look]")].map((e) => e.dataset.look))],
    });
  }, 100);
});
// One window long enough for two sequences, and: scene a was seen, and after it scene b starts with somebody on stage.
const long = (p) => p.evaluate(() => { const T = window.sfTest; if (T && T.SHOW) T.SHOW.MINUTE = 900000; });
const then = (p, a, b, ms = 110000) => seenAll(p, ([x, y]) => { const i = __rec.findIndex((s) => s.scene === x && s.who.length); const gap = i < 0 ? -1 : __rec.findIndex((s, k) => k > i && !s.who.length); return gap >= 0 && __rec.slice(gap).some((s) => s.scene === y && s.who.length); }, [a, b], ms);
const count = (s, n) => s.who.filter((x) => x === n).length;
const seenAll = (p, ok, arg, ms = 40000) => until(p, ok, arg, ms);
const rec = (p) => p.evaluate(() => __rec);

describe("Brinco del Chinelo", () => {
  h.test("Sunday morning: the band alone, then band and chinelos, all on one beat", async (p) => {
    await install(p);
    await seenAll(p, () => __rec.some((s) => s.who.filter((x) => x === "band").length === 5 && s.who.includes("dog") && !s.who.includes("chinelo")));
    await seenAll(p, () => __rec.some((s) => s.who.filter((x) => x === "chinelo").length >= 6 && s.who.filter((x) => x === "band").length === 5 && new Set(s.jumps).size === 1 && s.jumps[0] === 4), null, 60000);
    assert.ok((await rec(p)).every((s) => count(s, "chinelo") <= 7 && count(s, "band") <= 5));
    // the back row comes in behind the band; once it has its places the crowd fills the card
    await seenAll(p, (w) => { const xs = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="chinelo"], #skyfolk-show [data-sf-actor="kid"]')].map((e) => e.getBoundingClientRect()).map((b) => (b.left + b.right) / 2); return xs.length && xs.every((x) => x > 0 && x < innerWidth) && Math.max(...xs) - Math.min(...xs) > w * 0.6; }, PHONE.width, 60000);
    // the strut: one swaggers from the side, two behind him do it worse
    await seenAll(p, () => __rec.some((s) => s.side.some(([n, f]) => n === "0" && (f === 6 || f === 7)) && s.side.some(([n, f]) => n === "1" && (f === 8 || f === 9)) && s.side.some(([n, f]) => n === "2" && f >= 18)), null, 60000);
  }, { ...view, cfg: cfg() });
  h.test("the grandmother walks out to her chair and sits; the plumes show over the corner house; then brinco starts", async (p) => {
    await long(p); await install(p);
    await seenAll(p, () => __rec.some((s) => s.who.includes("gran") && s.who.includes("chair")));
    await seenAll(p, () => __rec.some((s) => s.scene === "band-first" && s.who.includes("granny") && s.who.includes("house") && s.who.includes("chinelo")));
    await then(p, "band-first", "brinco");
  }, { ...view, cfg: cfg() });
  for (const [name, a, b, wx, day] of [
    ["the lamps come on after the dance", "brinco", "lamps-on", { phase: "dusk" }, 0],
    ["the rest after the dance, then the small one", "rest", "little-one", { phase: "afternoon" }, 1],
    ["the small one, then the pull-in", "little-one", "pull-in", {}, 1],
  ]) h.test(name, async (p) => { await long(p); await install(p); await then(p, a, b); }, { ...view, cfg: cfg(wx, day) });
  h.test("Shrove Tuesday night: the last round, the small one in it, then home without a drum", async (p) => {
    await long(p); await install(p);
    await seenAll(p, () => __rec.some((s) => s.scene === "last-round" && s.who.includes("kid") && s.who.includes("dog") && s.who.filter((x) => x === "chinelo").length >= 4), null, 60000);
    await then(p, "last-round", "home");
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }, 2) });
  h.test("small hours: hats and masks on a chest, and a cat; nobody else", async (p) => {
    await long(p); await install(p);
    await seenAll(p, () => __rec.some((s) => s.who.includes("chest") && s.who.includes("cat")));
    assert.ok((await rec(p)).every((s) => !count(s, "chinelo") && !count(s, "band")));
    await then(p, "hats-waiting", "hats-waiting");
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: true }) });
  h.test("dawn: an uncle, the mother and the boy dressing", async (p) => {
    await long(p); await install(p);
    await seenAll(p, () => __rec.some((s) => s.who.includes("uncle") && s.who.includes("boy") && s.who.includes("mum")));
    await seenAll(p, () => __rec.some((s) => s.who.includes("hat")));
    await then(p, "dressing", "dressing");
  }, { ...view, cfg: cfg({ phase: "dawn" }) });
  h.test("rain: no umbrella on a dancer or a bandsman", async (p) => {
    await install(p);
    await seenAll(p, () => __rec.some((s) => s.who.filter((x) => x === "chinelo").length >= 6), null, 60000);
    const r = await rec(p);
    assert.ok(r.every((s) => !s.umbrella));
    assert.ok(r.some((s) => s.looks.includes("umbrella")), "the people at the edge have theirs");
  }, { ...view, cfg: cfg({ condition: "rainy" }) });
  h.test("snow: caps on the plumes, dusty hems on Monday", async (p) => {
    await install(p);
    await seenAll(p, () => __rec.some((s) => s.looks.includes("caps") || s.looks.includes("dust")), null, 60000);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -3 }, 1) });
  h.test("no card wide enough: band and chinelos along the bottom", async (p) => {
    await install(p);
    await seenAll(p, () => __rec.some((s) => s.who.filter((x) => x === "chinelo").length === 4 && s.who.filter((x) => x === "band").length === 2), null, 60000);
  }, { ...view, cfg: cfg(), query: { cols: "4", stack: "0" } });
  h.test("stopped halfway: the show switched off leaves no actor and no page error", async (p) => {
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await install(p);
    await seenAll(p, () => __rec.some((s) => s.who.filter((x) => x === "band").length >= 2));
    await p.emulateMedia({ reducedMotion: "reduce" });
    await seenAll(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="band"]'), null, 20000);
    assert.deepEqual(errors, []);
  }, { ...view, cfg: cfg() });
});
