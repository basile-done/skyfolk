// Kronenfest on the mock dashboard: the march, the climb and its sweets, the
// dance and the coffee, the raising and the binding, the green by night, the
// weather rows and the walk along the bottom. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "kronenfest-ro";
const wx = (o) => ({ date: "2027-06-29", temperature: 22, condition: "sunny", phase: "afternoon", rising: false, ...o });
const cfg = (o) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: wx(o) });
const view = (o, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 300000, cfg: cfg(o), ...more });
// A recorder, every 100 ms: the scene, the figures and their frames, the trunk.
const install = (p) => p.evaluate(() => {
  // one window for the whole story, so that a third sequence comes
  if (window.sfTest?.SHOW) window.sfTest.SHOW.MINUTE = 900000;
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const who = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, f: frame(a), x: r.left + r.width / 2, b: r.bottom, top: r.top, cut: !!a.style.clipPath, sweet: !!a.querySelector('[data-look="sweet"]'), cap: "kfCap" in a.dataset && frame(a) === 54 };
    });
    const trunk = document.querySelector('[data-sf-decor="kf-trunk"] [data-kf="trunk"]'), t = trunk && trunk.getBoundingClientRect();
    __rec.push({
      scene: root.querySelector("[data-kf-scene]")?.dataset.kfScene || root.dataset.kfScene || document.querySelector("[data-kf-scene]")?.dataset.kfScene || null,
      who, h: trunk ? +trunk.dataset.h : 0, ang: trunk ? +trunk.dataset.ang : 0, tx: t ? t.left + t.width / 2 : null,
      table: !!document.querySelector('[data-sf-decor="kf-table"]'), umbrella: !!root.querySelector('[data-look="umbrella"]'),
      poles: root.querySelectorAll('[data-kf="pole"]').length,
    });
  }, 100);
});
const seen = (p, fn, ms = 120000) => until(p, fn, null, ms);
const rec = (p) => p.evaluate(() => __rec);
const F = { sit: 9, cheer: 6, fan: 15, knees: 28, hang: 29, waveL: 30, waveR: 31, fling: 33, high: 12, ground: 43, gfan: 44, gfan2: 45, dance: 13 };
const one = (s, n) => s.who.find((a) => a.n === n);

describe("Kronenfest", () => {
  h.test("afternoon: the band leads the couple, then the climb: rope and crown, wave, sweets, a child holds one up, down again", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "march" && ["trumpet", "tuba", "drum", "lad", "girl"].every((n) => s.who.some((a) => a.n === n))));
    await seen(p, () => __rec.some((s) => s.scene === "climb" && s.who.some((a) => a.n === "climber" && a.f === 28)));
    await p.screenshot({ path: "tests/artifacts/kf-halfway.png" });
    await seen(p, () => __rec.some((s) => s.who.some((a) => a.n === "climber" && (a.f === 30 || a.f === 31))));
    await seen(p, () => __rec.some((s) => s.who.some((a) => a.n === "climber" && a.f === 33)));
    await p.screenshot({ path: "tests/artifacts/kf-throw.png" });
    await seen(p, () => __rec.some((s) => s.who.some((a) => a.n.startsWith("kid") && a.f === 12 && a.sweet)));
    await seen(p, () => { const i = __rec.findIndex((s) => s.who.some((a) => a.sweet)); return i >= 0 && __rec.slice(i).some((s) => s.who.some((a) => a.n === "climber" && a.f === 36)); });
    const r = await rec(p);
    assert.equal(r.find((s) => s.h)?.h, 138);
    // he pulls his boots on himself: the girl stays in her place
    const from = r.findIndex((s) => s.who.some((a) => a.sweet)), to = r.findIndex((s, i) => i > from && one(s, "climber")?.f === 36);
    const girl = r.slice(from, to + 1).filter((s) => s.scene === "climb" && one(s, "girl")).map((s) => one(s, "girl").x);
    assert.ok(girl.length > 10 && Math.max(...girl) - Math.min(...girl) < 4, `${Math.min(...girl)} to ${Math.max(...girl)}`);
    assert.ok(r.every((s) => !s.umbrella));
    const climbing = r.filter((s) => s.scene === "climb" && one(s, "climber") && [28, 29, 30, 31, 33].includes(one(s, "climber").f));
    const ground = climbing.filter((s) => s.who.some((a) => a.n.startsWith("kid"))).flatMap((s) => s.who.filter((a) => a.n !== "climber" && Math.abs(a.x - s.tx) < 16));
    assert.equal(ground.length, 0, `nobody within a body's width of the foot while he climbs: ${JSON.stringify(ground.slice(0, 4))}`);
    const top = Math.min(...climbing.map((s) => one(s, "climber").b));
    assert.ok(Math.max(...climbing.map((s) => one(s, "climber").b)) - top > 60, "he goes up");
    // never above the free space under the top bar, never cut off
    assert.ok(climbing.every((s) => one(s, "climber").top >= 56 && !one(s, "climber").cut), `${Math.min(...climbing.map((s) => one(s, "climber").top))}`);
    // the child who holds a sweet up stands clear of the foot, nobody before it
    for (const q of r.filter((s) => s.scene === "climb")) for (const k of q.who.filter((a) => a.n.startsWith("kid") && a.f === 12 && a.sweet)) {
      assert.ok(Math.abs(k.x - q.tx) >= 30, `clear of the foot: ${k.x - q.tx}`);
      assert.deepEqual(q.who.filter((a) => a !== k && a.n !== "climber" && Math.abs(a.x - k.x) < 14), []);
    }
  }, view({}));
  h.test("third sequence in great heat: nobody dances, the couple sits and fans", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "dance" && s.who.some((a) => a.n === "lad" && (a.f === 44 || a.f === 45))), 200000);
    const r = (await rec(p)).filter((s) => s.scene === "dance");
    assert.ok(r.every((s) => s.who.every((a) => a.f !== 13 && a.f !== 14)));
  }, view({ temperature: 32 }));
  h.test("rain, the climb: an upturned cap with sweets, no umbrella", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.who.some((a) => a.cap)), 150000);
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, view({ condition: "rainy" }));
  h.test("storm, the climb: nobody on the trunk, the sweets come from an apron", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "climb" && s.who.some((a) => a.sweet)), 150000);
    const r = (await rec(p)).filter((s) => s.scene === "climb" && one(s, "climber"));
    const b = r.map((s) => one(s, "climber").b);
    assert.ok(Math.max(...b) - Math.min(...b) < 4, "he stays on the ground");
  }, view({ condition: "lightning-rainy" }));
  h.test("fog, the climb: the crown is hidden and the sweets fall", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.who.some((a) => a.n === "climber" && a.f === 33)), 150000);
    const o = await p.evaluate(() => getComputedStyle(document.querySelector('[data-kf="ring"]')).opacity);
    assert.ok(+o < 0.2, o);
  }, view({ condition: "fog" }));
  h.test("dusk: the ring round the trunk, then coffee with the pot and a child with sweets", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "dance" && s.who.filter((a) => a.f === 13 || a.f === 14).length >= 4));
    await seen(p, () => __rec.some((s) => s.scene === "coffee" && s.table && s.who.some((a) => a.n === "kid2" && a.sweet)));
    const d = (await rec(p)).filter((s) => s.scene === "dance" && s.who.some((a) => a.f === 13)).flatMap((s) => s.who.filter((a) => a.f === 13 || a.f === 14).map((a) => a.x - s.tx));
    assert.ok(d.some((x) => x < -20) && d.some((x) => x > 20), "on both sides of the foot");
  }, view({ phase: "dusk" }));
  h.test("dawn: the trunk half raised on poles", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "raise" && s.poles === 3 && s.ang > 10 && s.ang < 70));
    await seen(p, () => __rec.some((s) => s.scene === "raise" && s.poles === 0 && s.ang === 0));
  }, view({ phase: "dawn", rising: true }));
  h.test("morning: two girls and a child on the bench with the small ring", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "bind" && ["girl", "girl2", "kid2"].every((n) => s.who.some((a) => a.n === n))));
  }, view({ phase: "morning", rising: true }));
  h.test("small hours: the trunk lies with its crown, a hedgehog", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "green" && Math.abs(s.ang) > 80 && s.who.some((a) => a.n === "hedgehog")));
    assert.ok((await rec(p)).every((s) => s.who.every((a) => a.n === "hedgehog")));
  }, view({ condition: "clear-night", phase: "night", rising: true }));
  h.test("night: the standing trunk and three sweets in the grass", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "green" && s.ang === 0 && s.h === 138 && s.who.some((a) => a.n === "hedgehog")));
    await seen(p, () => [...document.querySelectorAll("#skyfolk-show > *, #skyfolk-show div")].filter((e) => e.offsetWidth === 6 && e.offsetHeight === 4).length >= 3);
  }, view({ condition: "clear-night", phase: "night" }));
  h.test("cards under 240 px: no trunk and no climber, the walk instead", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "walk" && s.who.some((a) => a.n === "kid1" && a.sweet)), 150000);
    assert.ok((await rec(p)).every((s) => s.tx === null && !one(s, "climber")));
  }, view({}, { viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } }));
  h.test("a phone with nothing wide enough: the band and one couple along the bottom, a child with a sweet", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "walk" && s.who.some((a) => a.n === "kid1" && a.sweet)), 150000);
    const r = await rec(p);
    for (const n of ["trumpet", "tuba", "drum", "lad", "girl"]) assert.ok(r.some((s) => one(s, n)), n);
    assert.ok(r.every((s) => s.tx === null && !one(s, "climber")));
  }, view({}, { query: { cols: 4, stack: "0" } }));
});
