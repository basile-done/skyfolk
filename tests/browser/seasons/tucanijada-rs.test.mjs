// Tucanijada on the mock dashboard: the whole story scene by scene (tapping
// eggs on the teeth, the one egg in the evening, players walking in, two eggs
// end to end with the judge close, the children's class, the cup, the cut, the
// shells), the porch in rain, the wind, the cold, cards with and without room
// for the yard, and the real date. Scrolling, dialogs and teardown, and every
// scene in every weather: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only, prepareShow } from "../lib/helpers.mjs";

const h = harness();
const ID = "tucanijada-rs";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: wx });
// An element of the yard, in the page.
const yard = (sel) => { const b = T.decor("table")[0]; return !!(b && b.querySelector(sel)); };

describe("tucanijada-rs", () => {
  h.test("rain: the contest under a porch", async (p) => {
    await until(p, yard, '[data-k="porch"]', 12000);
    await until(p, yard, '[data-egg="5"]', 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("wind: the judge holds his hat, the hen is ruffled", async (p) => {
    await until(p, yard, '[data-k="hen"][data-pose="4"]', 20000);
    await until(p, yard, '[data-k="judge"][data-pose="2"]', 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "afternoon" }), timeout: 60000 });

  h.test("cold: both players warm their eggs before they tap", async (p) => {
    await until(p, () => { const b = T.decor("table")[0]; return b && b.querySelectorAll('[data-who][data-pose="8"]').length === 2; }, null, 15000);
    assert.ok(!(await p.evaluate(() => T.decor("table")[0].querySelector('[data-egg="5"]'))), "nothing cracked yet");
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", temperature: 3, phase: "afternoon" }), timeout: 40000 });

  // The scenes by part and weather, small hours included. A sleeping scene is
  // left (till: the picture it must have come to) rather than slept through.
  const NIGHT = { condition: "clear-night", phase: "night" }, SUN = (phase) => ({ condition: "sunny", phase });
  const STORY = [
    ["choose", "lead", SUN("morning")], ["chosen", "lead", NIGHT, '[data-k="pbox"]'], ["roost", "lead", { ...NIGHT, rising: true }, '[data-k="hen"]'],
    ["roost2", "day", { ...NIGHT, rising: true }, '[data-k="hen"]'], ["hen", "day", SUN("dawn"), '[data-k="fresh"]'], ["arrive", "day", SUN("morning")],
    ["contest", "day", SUN("afternoon")], ["cup", "day", SUN("dusk")], ["shells", "day", NIGHT, '[data-k="bowl"]'],
  ];

  h.test("the whole story: the man's one egg keeps its colour from the box to the cut; every scene has its people and things; nothing leaves the yard; the knife keeps clear of faces; the lamp never restarts", async (p) => {
    await prepareShow(p, ID, "day");
    const said = await p.evaluate(async ({ ID, STORY }) => {
      const I = sfTest.season(ID).internals, out = {}, bad = new Set();
      for (const [name, part, wx, till] of STORY) {
        const r = (out[name] = out[name] || { boxed: [], his: [], cut: [], won: [], ends: [], parts: [], judge: [], hen: [], poses: [], met: false, broke: false });
        wb.setPreview(wx);
        await T.until(T.decorSettled, 20000, 50);
        let done = false, glow = null, left = false;
        const pr = wb.playSeasonal(`${ID}:${part}`).then((v) => { done = true; return v; }), t0 = performance.now();
        while (!done && performance.now() - t0 < 60000) {
          const box = T.decor("table")[0];
          if (box && box.children.length) {
            const note = (list, v) => { if (!list.includes(v)) list.push(v); };
            for (const e of box.querySelectorAll("[data-k]")) note(r.parts, e.dataset.k);
            for (const e of box.querySelectorAll("[data-who]")) note(r.poses, `${e.dataset.who} ${e.dataset.pose}`);
            for (const k of ["judge", "hen"]) { const e = box.querySelector(`[data-k="${k}"]`); if (e) note(r[k], +e.dataset.pose); }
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
            const l = q("eggL"), e2 = q("eggR"), kids = q("left") && q("right") && [q("left"), q("right")].map((e) => `${e.dataset.who} ${e.dataset.pose}`).sort().join();
            if (l && e2 && Math.abs(__rect(l).right - __rect(e2).left) <= 12) r.met = true;
            if (box.querySelector('[data-egg="5"]')) r.broke = true;
            if (kids === "boy 9,girl 7") r.girl = true;
            const g = box.querySelector(".glow"), card = [...sfTest.DECOR.list.find((x) => x.id === "table").boxes.values()][0].card;
            if (g && (__rect(g).left < card.left - 1 || __rect(g).right > card.left + card.width + 1)) bad.add(`${name}: the glow leaves the card`);
            // a player walking in does not walk through the hen
            const H = q("hen") && __rect(q("hen"));
            for (const a of name === "arrive" && H ? T.acts() : []) {
              const A = __rect(a), over = Math.min(A.right, H.right) - Math.max(A.left, H.left);
              if (a.dataset.sfActor === "player" && +getComputedStyle(a).opacity > 0.5 && !q("hen").getAnimations().length && over > 14) bad.add(`${name}: a player over the hen, ${Math.round(over)} px`);
            }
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
          if (till && T.decor("table")[0] && T.decor("table")[0].querySelector(till)) { left = true; await T.sleep(200); sfTest.SHOW.stop(); await pr.catch(() => {}); break; }
          await T.sleep(40);
        }
        if (left) continue;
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
    const has = (n, ...ks) => { for (const k of ks) assert.ok(out[n].parts.includes(k), `${n}: ${k}`); };
    has("choose", "hen", "basket", "aside2");
    assert.ok(out.choose.poses.includes("man 13"), "he taps an egg on his teeth");
    assert.ok(!out.choose.parts.includes("judge"), "no judge the day before");
    has("chosen", "lantern", "hen");
    has("roost", "basket", "nest");
    has("roost2", "pbox", "nest");
    has("hen", "fresh", "nest");
    has("arrive", "judge", "cup", "left", "right");
    assert.ok(["woman 11", "uncle 11"].some((x) => out.arrive.poses.includes(x)), "the other player taps his egg on his teeth");
    has("contest", "cup", "judge");
    assert.ok(!out.contest.parts.includes("porch"), "no porch in the sun");
    assert.ok(out.contest.met && out.contest.broke && out.contest.judge.includes(1), "tip to tip, the judge close, one cracks");
    assert.ok(out.contest.girl, "the girl wins the children's class");
    has("cup", "cup", "knife", "half0", "half1");
    assert.ok(out.cup.judge.includes(5) && out.cup.judge.includes(6), "the judge cuts it and eats his half");
    has("shells", "bowl");
    for (const n of ["chosen", "roost", "roost2", "shells"]) assert.deepEqual(out[n].hen, [2], `${n}: the hen asleep`);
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
  h.test("cards of 130 to 700 px: the yard whole on a card with room for it, else a player walks past", async (p) => {
    await prepareShow(p, ID, "day", { weather: SUN("afternoon") });
    for (const w of [130, 159, 160, 700]) {
      await widths(p, [w]);
      const r = await glimpse(p, "day");
      assert.deepEqual(r.out, [], `${w} px`);
      if (w >= r.need) assert.equal(r.yard, w, `${w} px: the yard`);
      else assert.ok(!r.yard && r.walker, `${w} px: a player walks past`);
    }
  }, { mode: "window", viewport: { width: 1600, height: 900 }, query: { cols: "1", sections: "2", stack: "0" }, timeout: 90000 });

  h.test("cards too narrow for the yard beside a wide one: the yard is on the wide one, every time", async (p) => {
    await prepareShow(p, ID, "day", { weather: { condition: "sunny", phase: "afternoon" } });
    await widths(p, [150, 158, 300, 154]);
    for (let i = 0; i < 2; i++) assert.equal((await glimpse(p, "day")).yard, 300, `time ${i + 1}`);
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
