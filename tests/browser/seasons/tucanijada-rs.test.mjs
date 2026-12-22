// Tucanijada on the mock dashboard: the day before (tapping eggs on the teeth,
// the one egg in the evening), the contest (two eggs end to end, the judge
// close, one cracks), players walking in, the cup, the porch in rain, the hen
// at night, one trusted egg through the whole story, every scene on cards of
// 100 to 700 px, and the real date. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only, prepareShow } from "../lib/helpers.mjs";

const h = harness();
const ID = "tucanijada-rs";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: wx });
// Records, in the page, every pose and thing the yard has shown.
const watch = (p) => p.evaluate(() => {
  window.__tc = { poses: new Set(), judge: new Set(), broke: false, met: false, parts: new Set() };
  const tick = () => {
    const box = T.decor("table")[0];
    if (box) {
      for (const el of box.querySelectorAll("[data-k]")) __tc.parts.add(el.dataset.k);
      for (const el of box.querySelectorAll("[data-who]")) __tc.poses.add(+el.dataset.pose);
      const j = box.querySelector('[data-k="judge"]');
      if (j) __tc.judge.add(+j.dataset.pose);
      const l = box.querySelector('[data-k="eggL"]'), r = box.querySelector('[data-k="eggR"]');
      if (l && r && Math.abs(l.getBoundingClientRect().right - r.getBoundingClientRect().left) <= 12) __tc.met = true;
      if (box.querySelector('[data-egg="5"]')) __tc.broke = true;
    }
    requestAnimationFrame(tick);
  };
  tick();
});
const seen = (p) => p.evaluate(() => ({ poses: [...__tc.poses], judge: [...__tc.judge], broke: __tc.broke, met: __tc.met, parts: [...__tc.parts] }));
const start = async (p) => { await until(p, () => T.decor("table").length === 1, null, 12000); await watch(p); };

describe("tucanijada-rs", () => {
  h.test("the day before: a player taps an egg on his teeth, the hen looks on, no judge", async (p) => {
    await start(p);
    await until(p, () => __tc.poses.has(13) && __tc.parts.has("aside2"), null, 30000);
    const s = await seen(p);
    assert.ok(s.parts.includes("hen") && s.parts.includes("basket"));
    assert.ok(!s.parts.includes("judge"));
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }), timeout: 60000 });

  h.test("the evening before: the one egg goes into its box", async (p) => {
    await start(p);
    await until(p, () => __tc.parts.has("pbox") && __tc.parts.has("lantern"), null, 20000);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night" }), timeout: 40000 });

  h.test("the contest: two eggs end to end, the judge bends close, one cracks", async (p) => {
    await start(p);
    await until(p, () => __tc.met && __tc.broke && __tc.judge.has(1), null, 20000);
    const s = await seen(p);
    assert.ok(s.parts.includes("left") && s.parts.includes("right") && s.parts.includes("cup"));
    assert.ok(!s.parts.includes("porch"));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: 60000 });

  h.test("rain: the contest under a porch", async (p) => {
    await start(p);
    await until(p, () => __tc.parts.has("porch") && __tc.broke, null, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("wind: the judge holds his hat", async (p) => {
    await start(p);
    await until(p, () => __tc.judge.has(2), null, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "afternoon" }), timeout: 60000 });

  h.test("the morning: players walk in with their eggs", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="player"] [data-look="egg"]'), null, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 40000 });

  h.test("dusk: the cup lifted, then the egg in two halves", async (p) => {
    await start(p);
    await until(p, () => __tc.parts.has("knife") && __tc.parts.has("half0") && __tc.parts.has("half1") && __tc.judge.has(5), null, 25000);
    assert.ok((await seen(p)).parts.includes("cup"));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: 60000 });

  h.test("the evening: shells in a bowl, the hen asleep", async (p) => {
    await start(p);
    await until(p, () => __tc.parts.has("bowl") && __tc.parts.has("hen"), null, 10000);
    assert.equal(await p.evaluate(() => T.decor("table")[0].querySelector('[data-k="hen"]').dataset.pose), "2");
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night" }), timeout: 40000 });

  h.test("cold: both players warm their eggs first; then the children's class, won by the girl", async (p) => {
    await start(p);
    await until(p, () => __tc.poses.has(8), null, 15000);
    await until(p, () => { const b = T.decor("table")[0]; return b && b.querySelector('[data-who="girl"][data-pose="7"]') && b.querySelector('[data-who="boy"][data-pose="7"]'); }, null, 40000);
    await until(p, () => { const b = T.decor("table")[0]; return b && b.querySelector('[data-who="girl"][data-pose="7"]') && b.querySelector('[data-who="boy"][data-pose="9"]'); }, null, 15000);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", temperature: 3, phase: "afternoon" }), timeout: 80000 });

  h.test("wind: the hen is ruffled, no dust bath", async (p) => {
    await start(p);
    const seenHen = await p.evaluate(async () => {
      const out = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 8000) { const e = T.decor("table")[0] && T.decor("table")[0].querySelector('[data-k="hen"]'); if (e) out.add(+e.dataset.pose); await T.sleep(100); }
      return [...out];
    });
    assert.ok(seenHen.includes(4) && !seenHen.includes(3), `hen poses ${seenHen}`);
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "morning" }), timeout: 40000 });

  // The scenes by part and weather, small hours included.
  const STORY = [
    ["choose", "lead", { condition: "sunny", phase: "morning" }], ["chosen", "lead", { condition: "clear-night", phase: "night" }], ["roost", "lead", { condition: "clear-night", phase: "night", rising: true }],
    ["roost2", "day", { condition: "clear-night", phase: "night", rising: true }], ["hen", "day", { condition: "sunny", phase: "dawn" }], ["arrive", "day", { condition: "sunny", phase: "morning" }],
    ["contest", "day", { condition: "sunny", phase: "afternoon" }], ["cup", "day", { condition: "sunny", phase: "dusk" }], ["shells", "day", { condition: "clear-night", phase: "night" }],
  ];

  h.test("the whole story: the man's one egg keeps its colour from the box to the cut; nothing leaves the yard; the knife keeps clear of faces; the lamp never restarts", async (p) => {
    await prepareShow(p, ID, "day");
    const said = await p.evaluate(async ({ ID, STORY }) => {
      const I = sfTest.season(ID).internals, out = {}, bad = new Set();
      for (const [name, part, wx] of STORY) for (let turn = 0; turn < (name === "contest" || name === "arrive" ? 2 : 1); turn++) {
        const r = (out[name] = out[name] || { boxed: [], his: [], cut: [], won: [], ends: [] });
        wb.setPreview(wx);
        await T.until(T.decorSettled, 20000, 50);
        let done = false, glow = null;
        const pr = wb.playSeasonal(`${ID}:${part}`).then((v) => { done = true; return v; }), t0 = performance.now();
        while (!done && performance.now() - t0 < 60000) {
          const box = T.decor("table")[0];
          if (box && box.children.length) {
            const B = __rect(box), q = (k) => box.querySelector(`[data-k="${k}"]`), put = (list, e) => { if (e && !list.includes(+e.dataset.dye)) list.push(+e.dataset.dye); };
            put(r.boxed, q("pbox"));
            for (const [who, egg] of [["left", "eggL"], ["right", "eggR"]]) if (q(who) && q(who).dataset.who === I.HERO && part === "day") {
              put(r.his, q(egg));
              if (q(egg) && ["1", "5"].includes(q(egg).dataset.egg)) bad.add(`${name}: his egg cracked`);
            }
            for (const e of box.querySelectorAll("[data-half]")) put(r.cut, e);
            for (const e of box.querySelectorAll("[data-k]")) {
              const R = __rect(e);
              if (R.left < B.left - 6 || R.right > B.right + 6) bad.add(`${name}: ${e.dataset.k} out of the yard, ${Math.round(R.left - B.left)}..${Math.round(R.right - B.right)}`);
            }
            const g = box.querySelector(".glow");
            if (g && glow && g !== glow) bad.add(`${name}: the lamp's glow was drawn anew`);
            if (g && getComputedStyle(g).animationName !== "none") bad.add(`${name}: the lamp's glow pulses`);
            glow = g || glow;
            const k = q("knife"), kid = q("right"), j = q("judge");
            if (k && kid && __rect(k).right - 2 > __rect(kid).left + 2) bad.add("the knife over the child");
            if (k && j && __rect(k).top + 2 < __rect(j).top + 22 - 6) bad.add("the knife over the judge's face");
            const eggs = box.querySelectorAll('[data-k^="aside"]');
            if (eggs.length) r.ends = [...eggs].map((e) => +e.dataset.dye);
          }
          for (const e of document.querySelectorAll('#skyfolk-show [data-sf-actor="player"] [data-look="egg"]')) if (!r.won.includes(+e.dataset.dye)) r.won.push(+e.dataset.dye);
          await T.sleep(40);
        }
        if (!done || !(await pr)) bad.add(`${name}: not played to the end`);
      }
      return { out, bad: [...bad], TRUSTED: I.TRUSTED, WOMAN: I.EGG_OF.woman, UNCLE: I.EGG_OF.uncle };
    }, { ID, STORY });
    const { out, TRUSTED } = said, one = [TRUSTED];
    assert.deepEqual(said.bad, []);
    for (const n of ["choose", "chosen", "roost2", "hen"]) assert.deepEqual(out[n].boxed, one, `${n}: the egg in the box`);
    assert.ok(out.choose.ends.length === 3 && !out.choose.ends.includes(TRUSTED), "three others set aside");
    for (const n of ["arrive", "contest", "cup"]) assert.deepEqual(out[n].his, one, `${n}: his egg`);
    assert.deepEqual(out.cup.cut, one, "the egg cut in two is the one that won");
    assert.ok(out.arrive.won.includes(TRUSTED), "he walks in with it");
  }, { mode: "window", timeout: 300000 });

  // The width of every tile set by hand; the card with room for the yard has
  // it, whole, and with no such card a player walks past.
  const widths = (p, list) => p.evaluate(async (list) => {
    mock.tiles.forEach((t, i) => { t.style.width = `${list[i % list.length]}px`; t.style.justifySelf = "start"; });
    await T.sleep(400);
    await T.until(T.decorSettled, 20000, 50);
  }, list);
  const glimpse = (p, part) => p.evaluate(async ({ ID, part }) => {
    const I = sfTest.season(ID).internals;
    wb.playSeasonal(`${ID}:${part}`).catch(() => {});
    const r = { yard: 0, walker: false, out: [] }, t0 = performance.now();
    let seen = 0;
    while (performance.now() - t0 < 12000 && !(seen && performance.now() - seen > 600)) {
      const box = T.decor("table")[0];
      if (box && box.querySelector("[data-k]")) {
        const d = sfTest.DECOR.list.find((x) => x.id === "table"), c = d && [...d.boxes.values()][0].card;
        r.yard = Math.round(c.width);
        for (const e of box.querySelectorAll("[data-k]")) { const R = __rect(e); if (R.left < c.left - 0.5 || R.right > c.left + c.width + 0.5) r.out.push(e.dataset.k); }
        seen = seen || performance.now();
      }
      if (T.acts().some((a) => a.dataset.sfActor === "player" && +getComputedStyle(a).opacity > 0.5)) { r.walker = true; seen = seen || performance.now(); }
      await T.sleep(50);
    }
    r.need = I.BOX_W + 2 * I.INSET;
    sfTest.SHOW.stop();
    return r;
  }, { ID, part });
  const SWEEP = [100, 130, 148, 159, 160, 180, 260, 400, 568, 700];
  for (const [name, part, wx] of STORY) h.test(`cards of 100 to 700 px: ${name} always plays, whole on its card`, async (p) => {
    await prepareShow(p, ID, part, { weather: wx });
    for (const w of SWEEP) {
      await widths(p, [w]);
      const r = await glimpse(p, part);
      assert.deepEqual(r.out, [], `${w} px`);
      if (w >= r.need) assert.equal(r.yard, w, `${w} px: the yard`);
      else assert.ok(!r.yard && r.walker, `${w} px: a player walks past`);
    }
  }, { mode: "window", viewport: { width: 1600, height: 900 }, query: { cols: "1", sections: "2", stack: "0" }, timeout: 240000 });

  h.test("cards too narrow for the yard beside a wide one: the yard is on the wide one, every time", async (p) => {
    await prepareShow(p, ID, "day", { weather: { condition: "sunny", phase: "afternoon" } });
    await widths(p, [150, 158, 300, 154]);
    for (let i = 0; i < 5; i++) assert.equal((await glimpse(p, "day")).yard, 300, `time ${i + 1}`);
  }, { mode: "window", viewport: { width: 1600, height: 900 }, query: { cols: "1", sections: "2", stack: "0" }, timeout: 90000 });

  h.test("rain, no card for the yard: the player walking past has his egg under a hat", async (p) => {
    await prepareShow(p, ID, "day", { weather: { condition: "rainy", phase: "afternoon" } });
    await widths(p, [150]);
    p.evaluate((id) => { wb.playSeasonal(`${id}:day`).catch(() => {}); }, ID).catch(() => {});
    await until(p, () => { const a = T.acts().find((x) => x.dataset.sfActor === "player"); return a && a.querySelector('[data-look="cap"]') && a.querySelector('[data-look="egg"][data-dye="0"]'); }, null, 15000);
  }, { mode: "window", viewport: { width: 1600, height: 900 }, query: { cols: "1", sections: "2", stack: "0" }, timeout: 60000 });

  h.test("on its real dates", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-02" } } });
});
