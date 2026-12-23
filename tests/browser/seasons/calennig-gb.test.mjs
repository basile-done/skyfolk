// Calennig on the mock dashboard: the morning's call (the three at a shut
// door, the calennig held up, the song, the door, the gift from hand to hand,
// in that order; then the house goes), the second call's coin and the walk
// home, dawn's setting out, nothing in the other times of day, the weather,
// and no cards (the door on the screen's edge). Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "calennig-gb";
const cfg = (wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-01-01", temperature: 6, phase: "morning", condition: "sunny", ...wx } });
// Records, every frame, what is on screen: each step of the story once, in the order first seen, and the least distance between two children.
const install = (p) => p.evaluate(() => {
  const all = (s) => [...document.querySelectorAll(`#skyfolk-show ${s}`)];
  const actor = (n) => all(`[data-sf-actor="calennig-${n}"]`)[0];
  const seen = (el) => { if (!el || +getComputedStyle(el).opacity <= 0.5) return false; const r = el.getBoundingClientRect(); return r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight; };
  const mid = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
  const frame = (el) => { const i = el.querySelector("img"), m = new DOMMatrixReadOnly(getComputedStyle(i).transform); return Math.round(-m.m41 / i.parentElement.offsetWidth) || 0; };
  const house = () => T.decor("calennig-door")[0];
  const open = () => { const s = house() && house().querySelector("[data-spot]"); return !!s && frame(s) === 1; };
  const rec = (window.__rec = { steps: [], near: 1e9, at: {} });
  // where the gift is: its middle, the first time in the grown-up's hand and the first time in the child's
  const spot = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const step = (k, v) => { if (v && !rec.steps.includes(k)) rec.steps.push(k); };
  const tick = () => {
    const kids = ["taker", "bearer", "singer"].map(actor), shown = kids.filter(seen), folk = actor("folk"), home = actor("home");
    step("house", !!house());
    step("shut", house() && !open() && kids.every(seen));
    step("calennig", seen(kids[1]) && !!kids[1].querySelector('[data-look="calennig"]'));
    step("song", all(".sf-note").length > 0 && !open());
    step("open", open());
    step("folk", seen(folk));
    step("home", seen(home));
    for (const g of ["bread", "coin"]) {
      const out = seen(folk) && folk.querySelector(`[data-look="${g}"]`);
      step(`${g}-held-out`, !!out);
      if (out) rec.at[`${g}-out`] = spot(out);
      const t = kids[0] && kids[0].querySelector(`[data-look="${g}"]`);
      step(`${g}-taken`, !!t);
      if (t && !rec.at[`${g}-in`]) rec.at[`${g}-in`] = spot(t);
    }
    step("gone", rec.steps.includes("open") && !house() && kids.every((k) => !k));
    for (let i = 0; i < shown.length; i++) for (let j = i + 1; j < shown.length; j++) rec.near = Math.min(rec.near, Math.abs(mid(shown[i]) - mid(shown[j])));
    requestAnimationFrame(tick);
  };
  tick();
});
const rec = (p) => p.evaluate(() => window.__rec);
const before = (steps, a, b) => assert.ok(steps.indexOf(a) >= 0 && steps.indexOf(a) < steps.indexOf(b), `${a} before ${b}: ${steps.join(", ")}`);
const has = async (p, k, ms = 40000) => { try { await until(p, (k) => window.__rec.steps.includes(k), k, ms); } catch (e) { throw new Error(`${k} not seen: ${(await rec(p)).steps.join(", ")}`); } };

describe("Calennig", () => {
  h.test("the morning: at a shut door with the calennig, the song, the door, then bread and cheese from hand to hand, and the house goes", async (p) => {
    await install(p);
    await has(p, "gone", 60000);
    const { steps, near, at } = await rec(p);
    assert.ok(Math.hypot(at["bread-out"][0] - at["bread-in"][0], at["bread-out"][1] - at["bread-in"][1]) <= 4, `the gift changes hands in place: ${JSON.stringify(at)}`);
    for (const [a, b] of [["house", "shut"], ["calennig", "song"], ["shut", "open"], ["song", "open"], ["open", "folk"], ["folk", "bread-held-out"], ["bread-held-out", "bread-taken"], ["bread-taken", "gone"]]) before(steps, a, b);
    assert.ok(!steps.includes("home"), "no walk home after the first call");
    assert.ok(near >= 30, `the children never stand in each other: ${near}`);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-coin]").length), 0, "nothing is tossed");
  }, { mode: "window", cfg: cfg(), timeout: 90000 });

  h.test("the morning goes on: a coin at the second door, then they walk home to their own", async (p) => {
    await install(p);
    await has(p, "coin-taken", 80000);
    assert.ok(!(await rec(p)).steps.includes("home"));
    await has(p, "home", 60000);
    before((await rec(p)).steps, "coin-held-out", "home");
  }, { mode: "window", cfg: cfg(), timeout: 180000 });

  h.test("dawn: their own door opens, the three come out with the calennig, a grown-up is at the door; no gift", async (p) => {
    await install(p);
    await has(p, "home", 40000);
    await has(p, "gone", 40000);
    const { steps, near } = await rec(p);
    before(steps, "house", "open");
    before(steps, "open", "calennig");
    before(steps, "calennig", "home");
    assert.ok(!steps.some((s) => /bread|coin|folk|song/.test(s)), steps.join(", "));
    assert.ok(near >= 30, `${near}`);
  }, { mode: "window", cfg: cfg({ phase: "dawn" }), timeout: 110000 });

  h.test("after midday, at dusk and at night nothing plays", async (p) => {
    for (const [phase, rising] of [["afternoon", false], ["dusk", false], ["night", false], ["night", true]]) {
      await p.evaluate(([phase, rising]) => wb.setPreview({ date: "2027-01-01", condition: "sunny", temperature: 6, phase, rising }), [phase, rising]);
      await p.waitForTimeout(4500);
      assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor^="calennig"]').length + T.decor("calennig-door").length), 0, `${phase} ${rising}`);
    }
  }, { mode: "window", cfg: cfg({ phase: "afternoon" }), timeout: 90000 });

  h.test("rain: umbrellas over the three, and the calennig still there", async (p) => {
    await until(p, () => ["taker", "bearer", "singer"].every((n) => document.querySelector(`#skyfolk-show [data-sf-actor="calennig-${n}"] [data-look="umbrella"]`)), null, 40000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="calennig"]').length), 1);
  }, { mode: "window", cfg: cfg({ condition: "rainy" }), timeout: 60000 });

  h.test("snow: snow on the roof and on the hats", async (p) => {
    await until(p, () => T.decor("calennig-door").some((b) => b.querySelector("[data-snow]")) && document.querySelector('#skyfolk-show [data-sf-actor="calennig-bearer"] [data-look="snow"]'), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", temperature: -3, band: "freezing" }), timeout: 60000 });

  h.test("no cards: the door stands on the bottom edge and the three come to it", async (p) => {
    await until(p, () => document.querySelector("#skyfolk-show [data-sf-stage-door]"), null, 40000);
    await until(p, () => ["taker", "bearer", "singer", "folk"].every((n) => { const a = document.querySelector(`#skyfolk-show [data-sf-actor="calennig-${n}"]`); if (!a) return false; const r = a.getBoundingClientRect(); return Math.abs(r.bottom - innerHeight) <= 4 && r.left >= 0 && r.right <= innerWidth; }), null, 40000);
  }, { mode: "window", cfg: cfg(), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real date the show plays", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().season === "calennig-gb", null, 20000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-01", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
