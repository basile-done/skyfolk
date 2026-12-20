// Osterräderlauf on the mock dashboard: Holy Saturday morning the wheel
// leaves the river for the bank; Easter Sunday afternoon the horse cart
// rolls horse-first with helpers behind; dusk the bare wheel is packed
// at the hilltop, the packers step well back clear of it, and the burning
// wheel rolls the whole slope to the nets (x growing, y falling, seconds
// long, packers never overlapping or touching it); after three rolls the
// next sequence still rolls; along the bottom edge (no cards) the same
// roll happens alone, clear of its packers; on a phone somebody (a
// person, not the wheel) is there throughout. Scrolling, dialogs,
// keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "osterraederlauf-de";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { date: "2027-03-28", condition, phase, temperature: 8, ...o } });
const install = (p) => p.evaluate(() => {
  window.__box = (id) => T.decor(id)[0] || null;
  window.__rect = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width, h: r.height }; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__people = () => __seen().filter((a) => ["hauler", "helper", "packer", "watchman", "checker", "child"].includes(a.dataset.sfActor));
  window.__rolled = () => (wb.orDate && wb.orDate.st && wb.orDate.st.rolled) || 0;
  window.__stage = () => { const r = sfTest.SHOW.run, d = r && r.or && r.or.hero; return d ? d.data.stage : null; };
  window.__heroData = () => { const r = sfTest.SHOW.run, d = r && r.or && r.or.hero; return d ? { stage: d.data.stage, off: d.data.off } : null; };
  window.__snap = () => {
    const w = __seen("burnWheel")[0];
    return { w: w ? { ...__rect(w), op: +getComputedStyle(w).opacity } : null, pk: __seen("packer").map((a) => __rect(a)), people: __people().length };
  };
});
const disjoint = (a, b) => a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;

describe("osterraederlauf-de", () => {
  h.test("Holy Saturday morning: haulers at the rope, and the wheel leaves the water for the bank", async (p) => {
    await install(p);
    await until(p, () => __people().length >= 1 && __box("wheel"), null, 40000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    await until(p, () => __stage() === "bank", null, 60000);
    const d = await p.evaluate(() => __heroData());
    assert.ok(d.off >= 16, `the fetched wheel stands out on the bank: off ${d.off}`);
    assert.equal(await p.evaluate(() => wb.orDate.st.out), true);
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning", { date: "2027-03-27" }), timeout: 120000 });

  h.test("Easter Sunday afternoon on its real date: the horse cart rolls with a helper walking behind it", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length >= 1, null, 40000);
    await until(p, () => __seen("helper").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
    const r = await p.evaluate(() => { const a = __seen("cart")[0].getBoundingClientRect(), b = __seen("helper")[0].getBoundingClientRect(); return { cart: a.left + a.width / 2, helper: b.left + b.width / 2, dy: Math.abs(a.bottom - b.bottom) }; });
    assert.ok(r.dy < 40, `helper on the cart's road: ${JSON.stringify(r)}`);
    assert.ok(r.helper < r.cart, `the helper walks behind the cart, horse first: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28", condition: "sunny", phase: "afternoon", temperature: 14 } }, timeout: 120000 });

  h.test("Easter Sunday dusk: the packed wheel rolls the slope to the nets over seconds, packers clear and apart", async (p) => {
    await install(p);
    await until(p, () => { const g = document.querySelector('[data-look="wheel-glow"]'); return __seen("burnWheel").length >= 1 && g && +getComputedStyle(g).opacity > 0.15; }, null, 60000);
    const samples = [], t0 = Date.now();
    while (Date.now() - t0 < 60000) {
      const s = await p.evaluate(() => __snap());
      if (s.w) samples.push({ ...s, t: Date.now() });
      if (await p.evaluate(() => __rolled() >= 1)) break;
      await p.waitForTimeout(650);
    }
    assert.ok(await p.evaluate(() => __rolled() >= 1), "the roll finished and was counted");
    const moving = samples.filter((s) => s.w.op > 0.9);
    assert.ok(moving.length >= 5, `wheel seen rolling in ${moving.length} samples`);
    const first = moving[0], last = moving[moving.length - 1];
    assert.ok(last.w.cx - first.w.cx >= 70, `wheel x grows down the slope: ${first.w.cx} -> ${last.w.cx}`);
    assert.ok(last.w.cy - first.w.cy >= 25, `wheel y falls down the slope: ${first.w.cy} -> ${last.w.cy}`);
    assert.ok(last.t - first.t >= 3000, `the roll takes seconds: ${last.t - first.t}ms`);
    let back = 0;
    for (let i = 1; i < moving.length; i++) if (moving[i].w.cx < moving[i - 1].w.cx - 4) back++;
    assert.ok(back <= 1, `wheel x grows along the slope (backsteps ${back})`);
    const box = await p.evaluate(() => __rect(__box("wheel")));
    assert.ok(last.w.cx > box.left + box.w * 0.55 && last.w.cx < box.right - 30, `wheel ends at the nets: cx ${last.w.cx} in box ${box.left}..${box.right}`);
    const withPackers = samples.filter((s) => s.pk.length >= 2);
    assert.ok(withPackers.length >= 1, "two packers on the wide card");
    for (const s of withPackers) assert.ok(disjoint(s.pk[0], s.pk[1]), "the two packers do not overlap");
    for (const s of samples) for (const pk of s.pk) assert.ok(disjoint(pk, s.w), "no packer touches the burning wheel");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk", { temperature: 9 }), query: { demo: "home" }, timeout: 180000 });

  h.test("after three rolls the next dusk sequence still packs and rolls a whole wheel", async (p) => {
    await install(p);
    await until(p, () => __rolled() >= 1, null, 90000);
    await p.evaluate(() => { wb.orDate.st = { ...wb.orDate.st, rolled: 3 }; });
    await until(p, () => __seen("burnWheel").length >= 1 && +getComputedStyle(__seen("burnWheel")[0]).opacity > 0.9, null, 90000);
    const xs = [];
    let fresh = false;
    const t0 = Date.now();
    while (Date.now() - t0 < 90000) {
      const s = await p.evaluate(() => __snap());
      if (!s.w) { fresh = true; xs.length = 0; }
      if (fresh && s.w && s.w.op > 0.9) xs.push(s.w.cx);
      if (await p.evaluate(() => __rolled() >= 4)) break;
      await p.waitForTimeout(700);
    }
    assert.ok(await p.evaluate(() => __rolled() >= 4), "the fourth roll finished and was counted");
    assert.ok(xs.length >= 4 && Math.abs(xs[xs.length - 1] - xs[0]) >= 50, `the fourth wheel rolled: ${xs.map((x) => Math.round(x)).join(",")}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk", { temperature: 9 }), query: { demo: "home" }, timeout: 240000 });

  h.test("no cards: the burning wheel rolls alone along the bottom edge, clear of its packers", async (p) => {
    await install(p);
    await until(p, () => __seen("burnWheel").length >= 1 && +getComputedStyle(__seen("burnWheel")[0]).opacity > 0.9, null, 90000);
    const samples = [], t0 = Date.now();
    while (Date.now() - t0 < 120000) {
      const s = await p.evaluate(() => __snap());
      if (s.w) samples.push({ ...s, t: Date.now() });
      if (await p.evaluate(() => __rolled() >= 1)) break;
      await p.waitForTimeout(800);
    }
    assert.ok(await p.evaluate(() => __rolled() >= 1), "the bottom-edge roll finished");
    const moving = samples.filter((s) => s.w.op > 0.9);
    assert.ok(moving.length >= 5, `wheel seen rolling in ${moving.length} samples`);
    const dx = moving[moving.length - 1].w.cx - moving[0].w.cx;
    assert.ok(Math.abs(dx) >= 300, `wheel rolls across the screen: ${Math.round(dx)}px`);
    assert.ok(moving[moving.length - 1].t - moving[0].t >= 3000, "the bottom-edge roll takes seconds");
    const dir = Math.sign(dx);
    for (const s of samples) {
      for (const pk of s.pk) {
        assert.ok(disjoint(pk, s.w), "no packer's box touches the burning wheel's");
        if (dir > 0) assert.ok(pk.cx < s.w.cx + 40, "packers stay behind the rolling wheel");
        else assert.ok(pk.cx > s.w.cx - 40, "packers stay behind the rolling wheel");
      }
    }
    assert.ok(samples.some((s) => s.pk.length >= 2), "two packers brought the wheel in");
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk", { temperature: 9 }), query: { tiles: "0", stack: "0" }, timeout: 240000 });

  h.test("on a phone at dusk: somebody (a person, not the wheel) is there through the scene", async (p) => {
    await install(p);
    await until(p, () => __people().length >= 1, null, 60000);
    const counts = [];
    for (let i = 0; i < 12; i++) {
      counts.push(await p.evaluate(() => __people().length));
      await p.waitForTimeout(1100);
    }
    const misses = counts.filter((c) => c === 0).length;
    assert.ok(misses <= 1, `somebody there through the scene (counts ${counts.join(",")})`);
    assert.ok(await p.evaluate(() => !!__box("wheel")), "the wheel stage stands on its card");
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "clear-night", "dusk", { temperature: 9 }), timeout: 180000 });
});
