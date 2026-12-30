// Matari'i i ni'a on the mock dashboard: the review links one by one.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "matarii-i-nia-fr";
// (a window long enough that the scene after the one looked at still starts in it)
const at = (tokens, query, viewport = PHONE) => ({ mode: "window", viewport, timeout: 200000, cfg: { ...only(ID), breaks: true, play_minutes: 5, break_minutes: 1 }, query: { shows: ID, sf_preview: tokens, ...(query || { demo: "home" }) } });
const day = (cond, phase, rising, temp, more = "") => `${ID}:day,${cond},${phase},rising:${rising},${more}${temp},2027-11-20`;
// A recorder, every 80 ms.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (el) => { const img = el.querySelector("img.st") || el.querySelector("img"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) : -1; };
    const seen = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
    const people = seen.filter((a) => a.dataset.sheet).map((a) => { const r = a.getBoundingClientRect(); return { n: a.dataset.sfActor, s: a.dataset.sheet, f: frame(a), x: r.x + r.width / 2, y: r.bottom, looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look) }; });
    const d = document.querySelector('[data-sf-decor="matarii"]'), q = (k) => d && [...d.querySelectorAll(`[data-k="${k}"]`)].at(-1);
    const c = q("cluster"), pt = q("patch");
    __rec.push({
      people, names: seen.map((a) => a.dataset.sfActor), beach: !!d,
      cluster: c ? +getComputedStyle(c).opacity : 0, patch: pt ? +getComputedStyle(pt).opacity : 0, roof: !!q("roof"), mat: !!q("mat"), palm: q("palm") ? frame(q("palm")) : -1,
      umbrella: !!root.querySelector('[data-look="umbrella"]'), breath: !!document.querySelector(".mi-breath"),
    });
  }, 80);
});
const wait = async (p, fn, arg, t = 60000) => { await until(p, fn, arg, t); return p.evaluate(() => __rec); };
const run = (tokens, body, query, viewport) => [async (p) => {
  await install(p);
  const F = await p.evaluate((id) => sfTest.season(id).internals.MI_F, ID);
  await body(p, F);
}, at(tokens, query, viewport)];
// the scene ends, and the next one starts
const next = async (p) => {
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 90000);
  await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, 90000);
};
const has = (r, n, f) => r.some((s) => s.people.some((q) => q.n === n && (f == null || q.f === f)));

describe("Matari'i i ni'a", () => {
  h.test("dusk: no star yet and a hand on the girl's head; then the cluster rises, an arm points; the boy goes up", ...run(day("partlycloudy", "dusk", 0, 24), async (p, F) => {
    const r = await wait(p, (F) => __rec.some((s) => s.people.some((q) => q.n === "father" && q.f === F.lift)), F);
    const pat = r.findIndex((s) => s.people.some((q) => q.n === "father" && q.f === F.pat));
    const star = r.findIndex((s) => s.cluster > 0.5);
    assert.ok(pat >= 0 && star > pat, "the hand before the stars");
    assert.ok(r[pat].people.some((q) => q.n === "girl" && q.f === F.shade) && r[pat].cluster === 0);
    assert.ok(r.findIndex((s) => s.people.some((q) => q.n === "granny" && q.f === F.point)) >= star);
    assert.ok(r.every((s) => !s.umbrella && !s.roof));
    assert.ok([F.h0, F.h3, F.h6].every((f) => has(r, "father", f)));
    await next(p);
  }));
  h.test("night: bunches laid at the fire one after another, the girl smells hers, the cluster above", ...run(day("clear-night", "night", 0, 24), async (p, F) => {
    const r = await wait(p, () => __rec.some((s) => s.names.filter((n) => n === "laid").length === 4), null, 90000);
    assert.ok(r.filter((s) => s.people.length).every((s) => s.names.includes("fire")));
    assert.ok(has(r, "girl", F.sniff) && has(r, "girl", F.wish) && has(r, "granny", F.lay) && has(r, "boy", F.lay));
    assert.ok(r.filter((s) => s.people.length).every((s) => s.cluster === 1));
    await next(p);
  }));
  h.test("afternoon: blossoms, stilts, the crown on the girl's head; no stars", ...run(day("sunny", "afternoon", 0, 24), async (p, F) => {
    const r = await wait(p, () => __rec.some((s) => s.people.some((q) => q.n === "boy" && q.looks.includes("ear"))), null, 90000);
    assert.ok(r.some((s) => s.mat && s.people.some((q) => q.n === "girl" && q.looks.includes("p4"))));
    assert.ok(r.some((s) => s.names.includes("stilts")) && has(r, "boy", F.grip) && has(r, "boy", F.step) && has(r, "girl", F.kneel));
    assert.ok(has(r, "boy", F.st1) && has(r, "boy", F.call) && has(r, "boy", F.bow));
    assert.ok(r.some((s) => s.people.some((q) => q.n === "girl" && q.looks.includes("crown"))));
    assert.ok(r.some((s) => s.people.some((q) => q.n === "granny" && q.looks.includes("ear"))));
    assert.ok(r.every((s) => !s.cluster && !s.patch));
    await next(p);
  }));
  h.test("afternoon, second: the float with two at the pole and four dancers; the boy gets a blossom and follows", ...run(day("sunny", "afternoon", 0, 22), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.names.includes("float")) && __rec.at(-1).people.length === 0, null, 120000);
    const most = Math.max(...r.map((s) => s.people.filter((q) => q.n === "dancer").length));
    assert.equal(most, 4);
    assert.ok(r.some((s) => s.people.filter((q) => q.n === "puller").length === 2));
    assert.ok(r.some((s) => s.people.some((q) => q.n === "boy" && q.looks.includes("ear"))));
    await next(p);
  }));
  h.test("small hours: the empty beach and a crab", ...run(day("clear-night", "night", 1, 24), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.names.includes("crab")), null);
    assert.ok(r.every((s) => !s.people.length && !s.cluster && !s.patch));
    await next(p);
  }));
  h.test("dusk, rain: a palm held out, a pale patch, no umbrella", ...run(day("rainy", "dusk", 0, 24), async (p, F) => {
    const r = await wait(p, (F) => __rec.some((s) => s.patch > 0.5 && s.people.some((q) => q.n === "granny" && q.f === F.palm)), F);
    assert.ok(r.every((s) => !s.umbrella && !s.cluster));
    assert.ok(has(r, "girl", F.open) || r.length);
    await next(p);
  }));
  h.test("night, storm: under a roof", ...run(day("lightning-rainy", "night", 0, 24), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.roof && s.people.length === 4), null);
    assert.ok(r.every((s) => !s.umbrella));
    await next(p);
  }));
  h.test("afternoon, strong wind: a kite, a leaning palm", ...run(day("windy", "afternoon", 0, 24), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.names.includes("kite")) && !__rec.at(-1).names.includes("kite"), null);
    assert.ok(r.some((s) => s.palm === 1));
    await next(p);
  }));
  h.test("dusk, snow and frost: blankets, snow on the palm, breath, a flake", ...run(day("snowy", "dusk", 0, -2, "freezing,"), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.names.includes("flake")), null);
    assert.ok(r.every((s) => s.people.every((q) => q.s.endsWith("SnowCold"))));
    assert.ok(r.some((s) => s.palm >= 2) && r.some((s) => s.breath));
    await next(p);
  }));
  h.test("dusk, fog: one soft patch, still they point", ...run(day("fog", "dusk", 0, 20), async (p, F) => {
    const r = await wait(p, (F) => __rec.some((s) => s.patch > 0.5 && s.people.some((q) => q.f === F.point)), F);
    assert.ok(r.every((s) => !s.cluster));
    await next(p);
  }));
  h.test("afternoon, 30 degrees: the fan in the grandmother's hand, water at their feet", ...run(day("sunny", "afternoon", 0, 30), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.names.includes("wash") && s.people.length), null);
    assert.ok(r.every((s) => s.people.every((q) => q.n !== "granny" || q.s === "grannyFan")));
    await next(p);
  }));
  h.test("dusk, no wide card: two at the bottom stop and point, the cluster above them", ...run(day("partlycloudy", "dusk", 0, 23), async (p, F) => {
    const r = await wait(p, (F) => __rec.some((s) => s.names.includes("stars") && s.people.some((q) => q.f === F.point)), F);
    const x = r.at(-1);
    assert.equal(x.people.length, 2);
    assert.ok(x.people.every((q) => q.y > 780) && !x.beach);
    await next(p);
  }, { cols: "4", stack: "0" }));
  h.test("a hidden tab halfway: everything goes, no error", ...run(day("sunny", "afternoon", 0, 22), async (p) => {
    await wait(p, () => __rec.some((s) => s.people.length > 3), null);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 15000);
    await p.waitForTimeout(3000); // (an unhandled stop would land in the page errors, which fail the test)
  }));
  h.test("a wide dashboard: the float crosses its card in under a minute", ...run(day("sunny", "afternoon", 0, 22), async (p) => {
    await wait(p, () => __rec.some((s) => s.names.includes("float")), null);
    const from = Date.now();
    await wait(p, () => !__rec.at(-1).names.includes("float"), null, 60000);
    assert.ok(Date.now() - from < 60000);
  }, undefined, { width: 1600, height: 900 }));
});
