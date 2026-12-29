// Geißbockversteigerung on the mock dashboard: each time of day's scene, the
// stairway and the sale, the weather's changes, the bottom of the screen, and a
// scene stopped halfway. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "geissbock-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-18", temperature: 16, condition: "sunny", phase: "dusk", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// A recorder, every 100 ms: who is on screen (frame, place, what is worn), the scenery and the rope.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const who = {};
    for (const a of root.querySelectorAll("[data-sf-actor]")) {
      if (+getComputedStyle(a).opacity < 0.5) continue;
      const img = a.querySelector("img.st"), b = a.getBoundingClientRect();
      (who[a.dataset.sfActor] ||= []).push({
        f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1,
        x: Math.round(b.left + b.width / 2), y: Math.round(b.bottom),
        looks: [...a.querySelectorAll("[data-look]")].filter((e) => e.getAnimations().length || getComputedStyle(e).opacity !== "0").map((e) => e.dataset.look),
        src: img ? img.src.length + img.src.slice(-40) : "",
      });
    }
    const items = {};
    for (const e of document.querySelectorAll("[data-item]")) items[e.dataset.item] = Math.round(-new DOMMatrixReadOnly(getComputedStyle(e.querySelector("img")).transform).m41 / e.offsetWidth);
    const rope = root.querySelector("[data-gb-rope]");
    const rail = root.querySelector('[data-sf-actor="rail"]'), auc = root.querySelector('[data-sf-actor="auctioneer"]');
    const behind = !rail || !auc || !!(auc.compareDocumentPosition(rail) & Node.DOCUMENT_POSITION_FOLLOWING);
    __rec.push({ who, items, behind, rope: rope ? rope.children.length : 0, umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const seen = async (p, f, arg, ms = 60000) => { await install(p); await until(p, f, arg, ms); return rec(p); };
const one = (s, n) => s.who[n] && s.who[n][0];

describe("Geißbockversteigerung", () => {
  h.test("dusk: the goat alone on the landing, the bell, the bids, the hammer, the rope's end, then sold without a crowd", async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.buyer && s.who.goat && s.rope), null, 120000);
    const g = (s) => one(s, "goat");
    assert.ok(r.some((s) => s.items.stair === 0 && (s.who.crowd || []).length === 4 && g(s) && g(s).looks.includes("back-rope") && g(s).y < one(s, "crowd").y - 30), "alone on the landing, four below");
    assert.ok([0, 1, 2].every((f) => r.some((s) => s.items.bell === f)) && r.some((s) => s.who.marks), "the bell swings with marks");
    assert.ok(r.some((s) => one(s, "auctioneer")?.f === 2), "his hand raised");
    assert.ok(r.some((s) => (s.who.crowd || []).some((c) => c.f === 6)), "a hand higher");
    assert.ok(r.some((s) => one(s, "auctioneer")?.f === 4), "the hammer and the pointing arm");
    assert.ok(r.some((s) => s.who["point-arm"] && one(s, "auctioneer")?.f === 4) && r.every((s) => s.behind), "behind the railing throughout, the pointing arm over it");
    assert.ok(r.some((s) => (s.who.crowd || []).some((c) => c.f === 10) && one(s, "man")?.f === 6), "the rope's end handed over");
    assert.ok(r.filter((s) => one(s, "man")?.f === 10).every((s) => one(s, "man").x > g(s).x ? one(s, "man").x - g(s).x >= 30 : g(s).x - one(s, "man").x >= 30), "the man stoops clear of the goat's head");
    assert.ok(r.some((s) => (s.who.crowd || []).some((c) => c.f === 7) && one(s, "man")?.f === 5), "a handshake");
    assert.ok(r.filter((s) => (s.who.crowd || []).some((c) => c.f === 7) && one(s, "man")?.f === 5).every((s) => { const m = one(s, "man").x, b = s.who.crowd.find((c) => c.f === 7).x; return Math.abs(m - b) >= 32 && Math.abs(g(s).x - b) - Math.abs(m - b) >= 28; }), "two hands side by side, the goat clear of both arms");
    const last = r.filter((s) => s.who.buyer && g(s));
    assert.ok(last.length && last.every((s) => !s.who.crowd && !s.who.auctioneer) && last.some((s) => s.rope), "sold: no crowd, the rope");
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: cfg() });
  h.test("dawn: three trees, two in hats, a handshake, the goat at the soldier's hat", async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.soldier && s.who.soldier[0].f === 7 && s.who.goat && s.who.goat[0].f === 4));
    assert.ok(r.some((s) => s.items.wood === 0 && s.who.warden && s.who.soldier));
    assert.ok(r.some((s) => one(s, "warden")?.f === 5 && one(s, "man")?.f === 5), "handshake");
    // head up, the goat's middle is a nose's length from the soldier's hat
    const sniff = r.find((s) => one(s, "soldier")?.f === 9 && Math.abs(one(s, "goat").x - one(s, "soldier").x) <= 38);
    assert.ok(sniff, "the nose at the hat");
  }, { ...view, cfg: cfg({ phase: "dawn", rising: true }) });
  h.test("morning: the goat stops to eat, then walks after the tuft", async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.woman?.[0].looks.includes("tuft") && s.who.goat?.[0].f === 6));
    assert.ok(r.some((s) => one(s, "goat")?.f === 5 && s.rope && s.items.tree === 0), "eating, the rope, the tree");
    assert.ok(r.every((s) => !s.who.warden));
  }, { ...view, cfg: cfg({ phase: "morning", rising: true }) });
  h.test("morning, rain: the goat lies under the tree until the tuft", async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.woman?.[0].looks.includes("tuft") && s.who.goat?.[0].f === 6));
    assert.ok(r.some((s) => one(s, "goat")?.f >= 10 && s.items.tree === 0));
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: cfg({ phase: "morning", rising: true, condition: "rainy" }) });
  h.test("afternoon: the couple on the step, one flower; later the bare stalk and the goat lying", async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.items.tub === 1 && s.who.goat?.[0].f === 11), null, 90000);
    assert.ok(r.some((s) => one(s, "goat")?.looks.includes("flower") && one(s, "man")?.f === 8 && one(s, "woman")?.f === 8));
    assert.ok(r.some((s) => s.items.tub === 0 && one(s, "auctioneer")?.f === 0), "the auctioneer leaning");
  }, { ...view, cfg: cfg({ phase: "afternoon" }) });
  h.test("small hours: a doorway, the goat yawns, the neighbour's hand", async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.neighbour?.[0].f === 5));
    assert.ok(r.some((s) => one(s, "goat")?.f === 8 && s.rope && s.items.home === 0 && s.who.man && s.who.woman));
  }, { ...view, cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }) });
  h.test("night: supper, the auction never seen; then the couple walk off", async (p) => {
    const r = await seen(p, () => { const i = __rec.findIndex((s) => s.who.buyer?.[0].f === 9); return i >= 0 && __rec.slice(i).some((s) => s.who.goat && s.who.buyer && !s.who.man && !s.who.woman); });
    assert.ok(r.some((s) => s.items.tub === 1 && s.items.hay === 0 && s.items.house === 0));
    assert.ok(r.some((s) => one(s, "buyer")?.f === 11), "the scratching hand moves");
    assert.ok(r.every((s) => !s.who.crowd && !s.rope));
  }, { ...view, cfg: cfg({ phase: "night", condition: "clear-night" }) });
  h.test("dusk, snow and frost: snow on the steps and the goat, the goat tries each step", async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.marks), null, 60000);
    assert.ok(r.some((s) => one(s, "goat")?.f === 13 && one(s, "goat").looks.includes("snow-cap")));
    assert.ok(r.some((s) => s.who.goat && s.who.crowd && s.who.man?.[0].looks.includes("snow-cap")));
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -2 }) });
  h.test("390 px with no wide card: the stairway along the bottom of the screen", async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.marks));
    const x = r.find((s) => s.who.marks);
    assert.ok(x.who["scenery-stair"] && x.who.goat && (x.who.crowd || []).length === 4);
    const bottom = await p.evaluate(() => innerHeight);
    assert.ok(one(x, "crowd").y > bottom - 12, `${one(x, "crowd").y} of ${bottom}`);
  }, { ...view, cfg: cfg(), query: { cols: "4", stack: "0" } });
  for (const [phase, rising] of [["dusk", false], ["morning", true]]) h.test(`${phase}: stopped halfway, no error and nothing left`, async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.who.goat && s.rope), null, 30000);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { get: () => true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("[data-gb-rope], [data-sf-actor]").length), 0);
    assert.deepEqual(p.errs, []);
  }, { ...view, cfg: cfg({ phase, rising }) });
});
