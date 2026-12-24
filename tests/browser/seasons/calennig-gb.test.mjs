// Calennig on the mock dashboard: the morning's call (the three at a shut
// door, all singing with the calennig held up, the door, the gift from hand to
// hand and never turned over, a wave; the house gone before the children are),
// the second call's coin at another door, the walk home with the food and in at
// their own door, and a new round after it, dawn's setting out, nothing in the other times of day, the weather
// (umbrellas in the hand, a quick step in a storm, snow, the sprig in wind, the lit window and lamp,
// breath in frost), a scroll in the middle of a call, and the door on the
// screen's edge (no cards, narrow cards). Dialogs and teardown: the
// conformance suites.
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
  const rec = (window.__rec = { steps: [], near: 1e9, at: {}, lift: { carried: 0, sung: 0 }, round: [], houses: 0, look: {}, pace: [], walk: [] });
  const box = (el) => el.getBoundingClientRect();
  const left = (el) => { const f = el.querySelector("[style*=scaleX]"); return !!f && new DOMMatrixReadOnly(getComputedStyle(f).transform).a < 0; };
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
    const stage = document.querySelector("#skyfolk-show [data-sf-stage-door] [data-spot]");
    step("stage-open", stage && frame(stage) === 1);
    step("stage-gone", rec.steps.includes("bread-taken") && !stage);
    step("folk", seen(folk));
    step("home", seen(home));
    for (const g of ["bread", "coin"]) {
      const out = seen(folk) && folk.querySelector(`[data-look="${g}"]`);
      step(`${g}-held-out`, !!out);
      if (out) { rec.at[`${g}-out`] = spot(out); if (house()) rec.look[g] = [folk, house().querySelector("[data-spot]")].map((e) => e.querySelector("img").src); }
      const t = kids[0] && kids[0].querySelector(`[data-look="${g}"]`);
      step(`${g}-taken`, !!t);
      if (t && !rec.at[`${g}-in`]) rec.at[`${g}-in`] = spot(t);
    }
    // the song: every mouth, and how high the calennig is over its bearer
    kids.forEach((k, i) => { if (seen(k) && frame(k) === 5) step(`mouth-${i}`, true); });
    const cal = seen(kids[1]) && kids[1].querySelector('[data-look="calennig"]');
    if (cal) {
      const up = Math.round(box(kids[1]).top - box(cal).top), f = frame(kids[1]);
      if (f < 4) rec.lift.carried = Math.max(rec.lift.carried, up);
      if (f === 5) rec.lift.sung = Math.max(rec.lift.sung, up);
      step(`sprig-${frame(cal)}`, true);
    }
    // a wave: the hand in both its places
    for (const [n, el] of [["folk", folk], ["home", home]]) if (seen(el) && frame(el) >= 2) step(`${n}-wave-${frame(el)}`, true);
    // which way round the food is seen, in every hand
    for (const el of [kids[0], kids[2], folk]) {
      const b = seen(el) && el.querySelector('[data-look="bread"]');
      if (b) { const w = (frame({ querySelector: () => b.querySelector("img") }) === 1) !== left(el); if (!rec.round.includes(w)) rec.round.push(w); }
    }
    // home again: with the food, and in at the open door one by one
    const food = seen(kids[2]) && !!kids[2].querySelector('[data-look="bread"]');
    step("food-on", food && seen(folk));
    step("food-home", food && seen(home));
    // at dawn, who looks at the door while the grown-up there waves
    step("look-back", seen(home) && frame(home) >= 2 && !!house() && kids.every((k) => seen(k) && frame(k) >= 4 && left(k) === mid(k) > mid(home)));
    // the pace: px a second over each half second of plain walking
    const now = performance.now(), k0 = kids[0];
    if (seen(k0) && frame(k0) < 4) {
      rec.walk.push([now, mid(k0)]);
      const [t, x] = rec.walk[0];
      if (now - t >= 500) { rec.pace.push(Math.abs(mid(k0) - x) / (now - t) * 1000); rec.walk = []; }
    } else rec.walk = [];
    if (open()) kids.forEach((k, i) => { if (k && rec.steps.includes(`stood-${i}`) && +getComputedStyle(k).opacity < 0.5 && Math.abs(mid(k) - mid(house().querySelector("[data-spot]"))) < 30) step(`in-${i}`, true); });
    kids.forEach((k, i) => step(`stood-${i}`, seen(k) && !!home));
    // the house is gone while a child is still on the way
    step("house-first", rec.steps.includes("open") && !house() && kids.some(seen));
    step("home-in", rec.steps.includes("home") && !seen(home) && kids.some(seen));
    rec.houses = Math.max(rec.houses, document.querySelectorAll("#skyfolk-decor [data-spot], #skyfolk-show [data-spot]").length);
    step("breath", all(".pt").some((e) => e.style.background === "rgb(238, 243, 251)"));
    step("gone", rec.steps.includes("open") && !house() && kids.every((k) => !k));
    for (let i = 0; i < shown.length; i++) for (let j = i + 1; j < shown.length; j++) rec.near = Math.min(rec.near, Math.abs(mid(shown[i]) - mid(shown[j])));
    requestAnimationFrame(tick);
  };
  tick();
});
const rec = (p) => p.evaluate(() => window.__rec);
const before = (steps, a, b) => assert.ok(steps.indexOf(a) >= 0 && steps.indexOf(a) < steps.indexOf(b), `${a} before ${b}: ${steps.join(", ")}`);
const has = async (p, k, ms = 40000) => { try { await until(p, (k) => window.__rec.steps.includes(k), k, ms); } catch (e) { throw new Error(`${k} not seen: ${(await rec(p)).steps.join(", ")}`); } };

// the window and the lamp shine, inside the house's picture
const lit = (p) => until(p, () => { const h = document.querySelector("#skyfolk-decor [data-spot]"); if (!h) return false; const b = h.getBoundingClientRect(); return ["[data-pane]", "[data-lamp]"].every((q) => { const e = h.querySelector(q); if (!e) return false; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; return r.width > 0 && x > b.left && x < b.right && y > b.top && y < b.bottom; }); }, null, 40000);

describe("Calennig", () => {
  h.test("the morning: at a shut door with the calennig, the song, the door, then bread and cheese from hand to hand, and the house goes", async (p) => {
    await install(p);
    await has(p, "gone", 60000);
    const { steps, near, at, lift, round, houses } = await rec(p);
    assert.ok(Math.hypot(at["bread-out"][0] - at["bread-in"][0], at["bread-out"][1] - at["bread-in"][1]) <= 4, `the gift changes hands in place: ${JSON.stringify(at)}`);
    for (const [a, b] of [["house", "shut"], ["calennig", "song"], ["shut", "open"], ["song", "open"], ["open", "folk"], ["folk", "bread-held-out"], ["bread-held-out", "bread-taken"], ["bread-taken", "gone"]]) before(steps, a, b);
    for (const i of [0, 1, 2]) before(steps, `mouth-${i}`, "bread-held-out");
    assert.ok(lift.carried > 0 && lift.sung >= lift.carried + 4, `the calennig is held up for the song: ${JSON.stringify(lift)}`);
    for (const f of [2, 3]) before(steps, "bread-taken", `folk-wave-${f}`);
    assert.equal(round.length, 1, "loaf and cheese stay the same way round, in either hand and as the child turns");
    before(steps, "house-first", "gone");
    assert.equal(houses, 1);
    assert.ok(!steps.includes("breath"), "no breath on a mild morning");
    assert.ok(!steps.includes("sprig-1"), "the sprig is still without wind");
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-decor [data-pane], #skyfolk-decor [data-lamp]").length), 0, "nothing lit");
    assert.ok(!steps.includes("home"), "no walk home after the first call");
    assert.ok(near >= 30, `the children never stand in each other: ${near}`);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-coin]").length), 0, "nothing is tossed");
  }, { mode: "window", cfg: cfg(), timeout: 90000 });

  h.test("the morning goes on: a coin at the second door, then they walk home with the food, are waved to, go in at their own door, and a new round begins", async (p) => {
    await install(p);
    await has(p, "coin-taken", 80000);
    assert.ok(!(await rec(p)).steps.includes("home"));
    await has(p, "home", 60000);
    for (const k of ["in-0", "in-1", "in-2"]) await has(p, k, 30000);
    const { steps, houses, look } = await rec(p);
    before(steps, "bread-taken", "food-on");
    before(steps, "food-on", "coin-taken");
    for (const i of [0, 1]) assert.notEqual(look.bread[i], look.coin[i], i ? "another door" : "another grown-up");
    for (const k of ["home", "food-home", "home-wave-2", "home-wave-3"]) { before(steps, "coin-taken", k); before(steps, k, "in-0"); }
    assert.equal(houses, 1, "one house at a time");
    // home, then a call again
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="calennig-home"], #skyfolk-show [data-sf-actor="calennig-taker"]'), null, 20000);
    await p.evaluate(() => { window.__rec.steps.length = 0; });
    await has(p, "bread-taken", 40000);
    assert.ok(!(await rec(p)).steps.includes("home"), "a call, not home again");
  }, { mode: "window", cfg: { ...cfg(), breaks: false }, timeout: 220000 }); // no rest: a window ends about when the new round begins

  h.test("dawn: their own door opens, the three come out with the calennig, a grown-up waves and goes in while they are on their way; no gift", async (p) => {
    await install(p);
    await lit(p);
    await has(p, "home", 40000);
    await has(p, "gone", 40000);
    const { steps, near } = await rec(p);
    before(steps, "house", "open");
    before(steps, "open", "calennig");
    before(steps, "calennig", "home");
    for (const k of ["home-wave-2", "home-wave-3", "look-back", "home-in", "house-first"]) before(steps, k, "gone");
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

  h.test("rain: the three hold umbrellas up over their heads, and the calennig still there", async (p) => {
    await until(p, () => ["taker", "bearer", "singer"].every((n) => {
      const a = document.querySelector(`#skyfolk-show [data-sf-actor="calennig-${n}"]`), u = a && a.querySelector('[data-look="umbrella"]');
      if (!u || !a.querySelector('[data-look="hold"]')) return false;
      const k = a.getBoundingClientRect(), r = u.getBoundingClientRect(), x = k.left + k.width / 2;
      return r.left + 2 <= x - 6 && r.right - 2 >= x + 4 && r.top < k.top; // the canopy spans the head (12 px, just behind the middle)
    }), null, 40000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="calennig"]').length), 1);
  }, { mode: "window", cfg: cfg({ condition: "rainy" }), timeout: 60000 });

  h.test("storm: a quick step", async (p) => {
    await install(p);
    await until(p, () => window.__rec.pace.length >= 3, null, 40000);
    const pace = (await rec(p)).pace.sort((a, b) => a - b);
    assert.ok(pace[pace.length >> 1] > 70, `quicker than 58 px a second: ${pace.map(Math.round)}`);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy" }), timeout: 60000 });

  h.test("wind: the sprig stirs", async (p) => {
    await install(p);
    await has(p, "sprig-0");
    await has(p, "sprig-1");
  }, { mode: "window", cfg: cfg({ condition: "windy" }), timeout: 60000 });

  h.test("fog: the window and the lamp are lit", async (p) => {
    await lit(p);
  }, { mode: "window", cfg: cfg({ condition: "fog" }), timeout: 60000 });

  h.test("frost: the children's breath shows", async (p) => {
    await install(p);
    await has(p, "breath");
  }, { mode: "window", cfg: cfg({ temperature: -7, band: "freezing" }), timeout: 60000 });

  h.test("a scroll in the middle of a call: the house goes with the children, and the call starts again with one house", async (p) => {
    await install(p);
    await has(p, "folk");
    await p.evaluate(() => { document.querySelector("#skyfolk-decor [data-spot]").dataset.old = "1"; window.scrollBy(0, 60); });
    await p.waitForTimeout(900);
    assert.equal(await p.evaluate(() => document.querySelectorAll("[data-old]").length + document.querySelectorAll("#skyfolk-decor [data-spot]").length), 0, "no house left standing");
    await p.evaluate(() => { window.__rec.steps.length = 0; });
    await has(p, "shut");
    await has(p, "bread-taken");
    const { steps, houses } = await rec(p);
    before(steps, "shut", "open");
    assert.equal(houses, 1);
  }, { mode: "window", cfg: cfg(), timeout: 110000 });

  h.test("snow: snow on the roof and on the hats", async (p) => {
    await until(p, () => T.decor("calennig-door").some((b) => b.querySelector("[data-snow]")) && document.querySelector('#skyfolk-show [data-sf-actor="calennig-bearer"] [data-look="snow"]'), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", temperature: -3, band: "freezing" }), timeout: 60000 });

  for (const [what, o] of [["no cards", { query: { tiles: "0", stack: "0" } }], ["cards too narrow for a house (two columns on a small phone)", { viewport: { width: 320, height: 700 }, query: { cols: "2", stack: "0" } }]]) h.test(`${what}: the door stands on the bottom edge and the three come to it`, async (p) => {
    await until(p, () => document.querySelector("#skyfolk-show [data-sf-stage-door]"), null, 40000);
    assert.equal(await p.evaluate(() => T.decor("calennig-door").length), 0);
    await until(p, () => ["taker", "bearer", "singer", "folk"].every((n) => { const a = document.querySelector(`#skyfolk-show [data-sf-actor="calennig-${n}"]`); if (!a) return false; const r = a.getBoundingClientRect(); return Math.abs(r.bottom - innerHeight) <= 4 && r.left >= 0 && r.right <= innerWidth; }), null, 40000);
    await install(p);
    await has(p, "stage-open");
    await has(p, "bread-taken");
    await has(p, "stage-gone");
  }, { mode: "window", cfg: cfg(), ...o, timeout: 90000 });

  h.test("on its real date the show plays", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().season === "calennig-gb", null, 20000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-01", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
