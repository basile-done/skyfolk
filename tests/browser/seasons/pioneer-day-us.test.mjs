// Pioneer Day on the mock dashboard: each scene of the day, the weather's
// changes, the walk along the bottom of a screen with no wide card, and a
// scene stopped halfway. Scrolling, dialogs, teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pioneer-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-07-24", temperature: 24, condition: "sunny", phase: "dawn", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 120000 };
// A recorder, every 100 ms: each actor seen, its place, its frame and its sheet's key.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect(), img = a.querySelector("img.st");
      return { n: a.dataset.sfActor, x: (r.left + r.right) / 2, b: r.bottom, fixed: "sfFixed" in a.dataset, f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : 0 };
    });
    __rec.push({ seen, looks: [...root.querySelectorAll("[data-look]")].map((e) => e.dataset.look) });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const has = (s, n) => s.seen.some((a) => a.n === n);
const all = (s, n) => s.seen.filter((a) => a.n === n);
const need = (p, names, ms = 40000) => until(p, (names) => names.every((n) => __rec.some((s) => s.seen.some((a) => a.n === n))), names, ms);
const noThings = (r) => assert.ok(r.every((s) => !s.looks.includes("umbrella") && s.seen.every((a) => !/flag|lasso|calf|bull|umbrella/.test(a.n))));
const watch = async (p, names, ms) => { await install(p); await need(p, names, ms); await p.waitForTimeout(1500); const r = await rec(p); noThings(r); return r; };

describe("Pioneer Day", () => {
  h.test("dawn: the handcart, two pulling, a girl pushing, a boy on top, over the stone", async (p) => {
    const r = await watch(p, ["cart", "kettle", "boy", "girl", "mother", "father", "stone"]);
    const s = r.find((x) => ["cart", "boy", "girl", "mother", "father"].every((n) => has(x, n)));
    const [cart, boy, girl, mother, father] = ["cart", "boy", "girl", "mother", "father"].map((n) => all(s, n)[0]);
    assert.ok(girl.x < cart.x && cart.x < mother.x && mother.x < father.x, "girl behind, parents at the bar in front");
    assert.ok(boy.b < cart.b - 20, "the boy sits on top");
    // the boy climbs down behind the cart, and the wheel gets over the stone
    await until(p, () => __rec.some((s) => { const b = s.seen.find((a) => a.n === "boy"), g = s.seen.find((a) => a.n === "girl"); return b && g && Math.abs(b.b - g.b) < 3; }), null, 40000);
    await until(p, () => __rec.some((s) => { const c = s.seen.find((a) => a.n === "cart"), o = s.seen.find((a) => a.n === "stone"); return c && o && c.x > o.x + 10; }), null, 40000);
    await until(p, (f) => __rec.some((s) => s.seen.some((a) => a.n === "boy" && a.f === f)), await p.evaluate(() => sfTest.season("pioneer-day-us").internals.F.boy.muscle), 40000);
  }, { ...view, cfg: cfg() });

  h.test("morning: drum and trumpet, the horse and the float, the girl onto the cart, the old man's hat", async (p) => {
    await install(p);
    await need(p, ["drummer", "trumpeter"]);
    await need(p, ["float", "horse"]);
    await need(p, ["cart", "old", "looker"]);
    const F = await p.evaluate(() => sfTest.season("pioneer-day-us").internals.F);
    await until(p, (f) => __rec.some((s) => s.seen.some((a) => a.n === "old" && a.f === f)), F.old.doff, 40000);
    await until(p, (f) => __rec.some((s) => { const g = s.seen.find((a) => a.n === "looker"), m = s.seen.find((a) => a.n === "mother"); return g && m && g.f === f && g.b < m.b - 20; }), F.looker.sit, 40000);
    const r = await rec(p);
    noThings(r);
    assert.ok(r.every((s) => !(has(s, "float") && has(s, "cart")) && !(has(s, "drummer") && has(s, "float"))), "the parts of the parade come one after another");
    // she rides at least three cart lengths, and is set down again
    const sit = F.looker.sit;
    await until(p, (sit) => { const xs = __rec.flatMap((s) => s.seen.filter((a) => a.n === "looker" && a.f === sit).map((a) => a.x)); return xs.length && Math.max(...xs) - Math.min(...xs) > 170; }, sit, 40000);
  }, { ...view, cfg: cfg({ phase: "morning" }) });

  h.test("afternoon: the rider first, the horse stops and looks round", async (p) => {
    await install(p);
    await need(p, ["horse", "rider"]);
    const I = await p.evaluate(() => { const i = sfTest.season("pioneer-day-us").internals; return { look: i.HF.look, sit: i.F.rider.sit }; });
    await until(p, (I) => __rec.some((s) => s.seen.some((a) => a.n === "horse" && a.f === I.look) && s.seen.some((a) => a.n === "rider" && a.f === I.sit)), I, 40000);
    assert.ok((await rec(p)).every((s) => !has(s, "cart")));
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });

  h.test("dusk: the parked cart, the blanket, sand out of a shoe", async (p) => {
    await watch(p, ["cart", "blanket", "mother", "father", "bread", "kettle", "lantern", "girl", "boy", "sand", "heap"]);
  }, { ...view, cfg: cfg({ phase: "dusk", rising: false }) });

  h.test("night: four lie on the blanket, small fireworks, no supper things carried", async (p) => {
    const r = await watch(p, ["cart", "blanket", "father", "mother", "girl", "boy", "firework"]);
    assert.ok(r.every((s) => !has(s, "tarp")));
  }, { ...view, cfg: cfg({ phase: "night", rising: false }) });

  h.test("small hours: the covered float and the boy with his lantern, no family", async (p) => {
    const r = await watch(p, ["float", "boyNight"]);
    assert.ok(r.every((s) => !has(s, "mother") && !has(s, "horse")));
    await until(p, () => __rec.some((s) => s.seen.some((a) => a.n === "float" && a.f === 2)), null, 30000);
    await until(p, () => __rec.some((s) => s.seen.some((a) => a.n === "float" && a.f === 4)), null, 30000);
  }, { ...view, cfg: cfg({ phase: "night", rising: true }) });

  h.test("rain in the morning: no umbrella", async (p) => {
    await watch(p, ["drummer"]);
  }, { ...view, cfg: cfg({ phase: "morning", condition: "rainy" }) });

  h.test("storm at night: under the cloth, no fireworks", async (p) => {
    const r = await watch(p, ["tarp", "mother", "father", "sand"]);
    assert.ok(r.every((s) => !has(s, "firework")));
  }, { ...view, cfg: cfg({ phase: "night", rising: false, condition: "lightning-rainy" }) });

  h.test("snow at -3: two wheel tracks and breath", async (p) => {
    await watch(p, ["cart", "track"]);
    await until(p, () => document.querySelector("#skyfolk-show").innerHTML.length > 0 && __rec.length > 20, null, 10000);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -3 }) });

  h.test("fog: no mountains, a lantern on the bar", async (p) => {
    const r = await watch(p, ["cart", "lantern"]);
    assert.ok(r.every((s) => !has(s, "peaks")));
  }, { ...view, cfg: cfg({ condition: "fog" }) });

  h.test("31 degrees: the jug goes round", async (p) => {
    await watch(p, ["jug"]);
  }, { ...view, cfg: cfg({ temperature: 31 }) });

  h.test("31 degrees in the morning: the float's horse gets a bucket", async (p) => {
    await watch(p, ["float", "horse", "bucket"]);
  }, { ...view, cfg: cfg({ temperature: 31, phase: "morning" }) });

  h.test("no wide card: the family along the bottom of the screen", async (p) => {
    const r = await watch(p, ["cart", "mother", "father", "girl"]);
    const cart = r.flatMap((s) => all(s, "cart"))[0];
    assert.ok(cart.fixed && cart.b > 700, `${cart.b}`);
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg() });

  for (const phase of ["dawn", "dusk"]) h.test(`stopped halfway at ${phase}: nothing left, no error`, async (p) => {
    await install(p);
    await need(p, ["cart"]);
    await p.waitForTimeout(6000);
    await p.evaluate(() => T.hide(true));
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
    assert.deepEqual(p.errs, []);
  }, { ...view, cfg: cfg({ phase, rising: phase === "dawn" }) });
});
