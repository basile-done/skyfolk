// Christmas in the United Kingdom on the mock dashboard: the crackers pulled
// across the table and the crowns that follow (the heart), the pudding carried
// in with its still flame, the stocking hung on the Eve and filled by Father
// Christmas, nobody in front of it, the walk of the 26th in the rain, and the crackers
// on cards too narrow for the table. Scrolling, dialogs, keep-clear and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only, umbrellas } from "../lib/helpers.mjs";

const h = harness();
const ID = "christmas-gb";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const waitFrame = (p, id, f, timeout = 60000) => until(p, ([id, f]) => { const b = T.decor(id)[0], e = b && b.querySelector("[data-frame]"); return e && +e.dataset.frame === f; }, [id, f], timeout);

// Kept in the page: how far anything in a hand was carried on moving legs,
// and whether anyone indoors left the card of the thing (id) or had an umbrella up.
const watch = (p, id) => p.evaluate((id) => {
  const W = (window.__w = { xs: [], off: 0, umb: 0, seen: 0 });
  // the card whose top edge the thing stands on
  const cardOf = (t) => { const b = t.getBoundingClientRect(); return T.cards().filter((c) => c.l <= b.left + 4 && c.r >= b.right - 4).sort((m, n) => Math.abs(m.t - b.bottom) - Math.abs(n.t - b.bottom))[0]; };
  const tick = () => {
    const d = T.decor(id)[0], t = d && d.querySelector("[data-thing]");
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      if (+getComputedStyle(a).opacity < 0.5 || !t) continue;
      const r = a.getBoundingClientRect(), c = cardOf(t);
      W.seen++;
      if (!c || r.left < c.l - 2 || r.right > c.r + 2 || Math.abs(r.bottom - c.t) > 6) W.off++;
      if ([...a.querySelectorAll('[data-look="umbrella"]')].some((e) => e.style.visibility !== "hidden")) W.umb++;
      if (a.querySelector('[data-look="prop"]') && a.querySelector("img.st").getAnimations().length) W.xs.push(r.left);
    }
    requestAnimationFrame(tick);
  };
  tick();
}, id);
const watched = (p) => p.evaluate(() => { const W = window.__w; return { carried: W.xs.length ? Math.max(...W.xs) - Math.min(...W.xs) : 0, off: W.off, umb: W.umb, seen: W.seen }; });
// Nobody's body (the box without the hand's reach) in front of the stocking; the figures apart.
const stockingClear = async (p) => {
  const r = await p.evaluate(() => {
    const t = document.querySelector('[data-thing="hearth"]').getBoundingClientRect();
    return { sock: t.left + 4, a: [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((e) => e.getBoundingClientRect()).map((b) => [b.left, b.right]).sort((m, n) => m[0] - n[0]) };
  });
  assert.ok(r.a.length, "somebody is there");
  assert.ok(r.a.every(([, right]) => right - 7 <= r.sock), JSON.stringify(r));
  for (let i = 1; i < r.a.length; i++) assert.ok(r.a[i][0] >= r.a[i - 1][1] - 1, JSON.stringify(r));
  return r.a.length;
};

describe("christmas-gb", () => {
  h.test("24 Dec at dusk: the child carries the long stocking to the fireplace and hangs it, both in view of it and indoors", async (p) => {
    await until(p, () => T.decor("tree").length === 1 && T.decor("hearth").length === 1, null, 15000);
    await watch(p, "hearth");
    await until(p, (s) => !!document.querySelector(s + ' img[data-look="prop"]'), actor("child"), 30000);
    await waitFrame(p, "hearth", 1);
    assert.equal(await stockingClear(p), 2, "the child and the grown-up");
    const w = await watched(p);
    assert.ok(w.carried >= 40 && w.seen > 20 && !w.off && !w.umb, JSON.stringify(w));
  }, { mode: "window", cfg: cfg("day", "rainy", "dusk"), timeout: 90000 });

  h.test("24 Dec, a page left open from the afternoon to dusk: the afternoon's table leaves as the stocking is carried in, the fireplace stays", async (p) => {
    await until(p, () => T.decor("table").length === 1 && T.decor("hearth").length === 1, null, 20000);
    await p.evaluate(() => { window.__run = sfTest.SHOW.run; });
    await p.evaluate(() => wb.setPreview({ condition: "cloudy", phase: "dusk" }));
    // the next sequence is dusk's: the child carries the stocking in
    await until(p, (s) => !!document.querySelector(s + ' img[data-look="prop"]'), actor("child"), 60000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run === window.__run), true, "the same window");
    await until(p, () => !T.decor("table").length, null, 5000);
    assert.equal(await p.evaluate(() => T.decor("hearth").length), 1, "the fireplace stays");
  }, { mode: "window", cfg: { ...cfg("day", "cloudy", "afternoon"), breaks: true, play_minutes: 5 }, timeout: 120000 });

  h.test("25 Dec in the afternoon: both seated, a cracker between them parts, a crown on each head, the toy left on the cloth", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 15000);
    // the two halves meet in the middle before the pull
    await until(p, () => {
      const h = [...document.querySelectorAll('#skyfolk-show [data-look="cracker"]')].map((e) => e.getBoundingClientRect());
      if (h.length !== 2) return false;
      const [a, b] = h.sort((m, n) => m.left - n.left);
      return Math.abs(a.right - b.left) <= 6 && Math.abs(a.top - b.top) <= 1;
    }, null, 45000);
    // every frame from here to the second crown: no glow, and nothing on the stage brightens, changes colour or fades, but for a thing in a hand (dev/SEASONS.md, "Things in a hand")
    await p.evaluate(() => {
      const F = (window.__f = { frames: 0, bad: [] }), stage = document.querySelector("#skyfolk-show");
      const tick = () => {
        F.frames++;
        if (stage.querySelector(".glow")) F.bad.push("glow");
        for (const a of stage.getAnimations({ subtree: true })) for (const k of a.effect.getKeyframes()) for (const q of ["opacity", "filter", "backgroundColor", "boxShadow"]) if (q in k && !(q === "opacity" && a.effect.target.matches(".fl *, #skyfolk-show > :not(.a)") && a.effect.target.closest(".fl, #skyfolk-show > *").offsetWidth <= 40)) F.bad.push(q);
        if (!F.stop) requestAnimationFrame(tick);
      };
      tick();
    });
    const look = () => p.evaluate(() => Object.fromEntries(["child", "grown"].map((n) => [n, document.querySelector(`#skyfolk-show [data-sf-actor="${n}"] img.st`).src])));
    const bare = await look();
    await waitFrame(p, "table", 5);
    const one = await look();
    assert.ok(one.child !== bare.child && one.grown === bare.grown, "the first crown is the child's");
    await until(p, (src) => { const e = document.querySelector('#skyfolk-show [data-sf-actor="grown"] img.st'); return e && e.src !== src; }, bare.grown, 20000);
    assert.equal((await look()).child, one.child, "both crowned");
    const f = await p.evaluate(() => { __f.stop = true; return { frames: __f.frames, bad: [...new Set(__f.bad)] }; });
    assert.ok(f.frames > 30, `watched for ${f.frames} frames`);
    assert.deepEqual(f.bad, [], "no flash, no glow");
  }, { mode: "window", cfg: cfg("day:1", "rainy", "afternoon"), timeout: 100000 });

  h.test("25 Dec at dusk, in the rain: the pudding is carried in on foot and set down with a still blue glow", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 15000);
    await watch(p, "table");
    await waitFrame(p, "table", 2, 30000);
    const w = await watched(p);
    assert.ok(w.carried >= 40, `carried ${w.carried} px`);
    assert.ok(w.seen > 20 && !w.off && !w.umb, `indoors, on the table's card: ${JSON.stringify(w)}`);
    const g = await p.evaluate(() => { const d = T.decor("table")[0], e = d.querySelector(".glow"); return { glow: !!e, moving: d.getAnimations({ subtree: true }).length, prop: document.querySelectorAll('#skyfolk-show [data-look="prop"]').length }; });
    assert.deepEqual(g, { glow: true, moving: 0, prop: 0 });
  }, { mode: "window", cfg: cfg("day:1", "rainy", "dusk"), timeout: 60000 });

  h.test("25 Dec in the small hours: Father Christmas walks to the fireplace and the stocking is filled", async (p) => {
    await until(p, () => T.decor("hearth").length === 1, null, 15000);
    await until(p, (s) => !!document.querySelector(s), actor("father-christmas"), 20000);
    await waitFrame(p, "hearth", 2);
    assert.equal(await stockingClear(p), 1);
  }, { mode: "window", cfg: cfg("day:1", "clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("26 Dec in the rain: a walk under umbrellas", async (p) => {
    await until(p, (s) => !!document.querySelector(s), actor("child"), 20000);
    await until(p, (s) => !!document.querySelector(s), actor("grown"), 5000);
    const r = await umbrellas(p);
    assert.ok(r.shown > 0, JSON.stringify(r));
  }, { mode: "window", cfg: cfg("day:2", "rainy", "afternoon"), timeout: 60000 });

  h.test("25 Dec in the afternoon, no card wide enough for the table: the crackers along the bottom edge, both crowned, nothing left lying", async (p) => {
    await until(p, () => T.stage() && T.cards().length > 4, null, 15000);
    assert.ok(await p.evaluate(() => T.cards().length > 4 && T.cards().every((c) => c.r - c.l < 98)), "narrow cards only");
    // from the first figure to the last: the pictures each shows, the pulls, what lies on the ground
    const r = await p.evaluate(async () => {
      const R = { child: [], grown: [], pulls: 0, left: 0, low: 0, seen: 0, table: 0 }, t0 = performance.now();
      let parted = false, came = false;
      while (performance.now() - t0 < 60000) {
        const A = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => R[a.dataset.sfActor]);
        if (!A.length && came) break;
        came = came || A.length > 0;
        for (const a of A) {
          const q = R[a.dataset.sfActor], src = a.querySelector("img.st").src;
          if (!q.includes(src)) q.push(src);
          R.seen++;
          if (Math.abs(a.getBoundingClientRect().bottom - innerHeight) <= 3) R.low++;
        }
        const h = [...document.querySelectorAll('#skyfolk-show [data-look="cracker"]')].map((e) => e.getBoundingClientRect()).sort((m, n) => m.left - n.left);
        const apart = h.length === 2 && h[1].left - h[0].right > 8;
        if (apart && !parted) R.pulls++;
        parted = apart;
        const L = [...document.querySelectorAll("#skyfolk-show [data-left]")].filter((e) => Math.abs(e.getBoundingClientRect().bottom - innerHeight) <= 3).length;
        R.left = Math.max(R.left, L);
        R.table += T.decor("table").length;
        await T.sleep(50);
      }
      return { ...R, child: R.child.length, grown: R.grown.length, after: document.querySelectorAll("#skyfolk-show [data-left]").length };
    });
    assert.equal(r.table, 0, "no table");
    assert.ok(r.seen > 50 && r.low >= r.seen * 0.95, `on the bottom edge: ${JSON.stringify(r)}`);
    assert.equal(r.pulls, 2, "two crackers come apart");
    assert.deepEqual([r.child, r.grown], [2, 2], "each bare-headed, then crowned");
    assert.equal(r.left, 2, "the toy and the slip lie on the ground");
    assert.equal(r.after, 0, "and are picked up again");
  }, { mode: "window", query: { cols: 3, stack: 0 }, cfg: cfg("day:1", "cloudy", "afternoon"), timeout: 100000 });

  h.test("on its real dates (26 Dec 2027 is the second day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 2]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-12-26" } } });
});
