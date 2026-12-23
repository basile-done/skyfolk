// 22 mé on the mock dashboard: who stands where in each time of day's scene
// (the conch and the rows of drummers, the walkers up the hill road, the
// song before the drum, the torches), in the rain, on narrow cards, without
// cards, and back again after a scroll or a resize.
// (Dialogs, teardown, reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vingt-deux-me-fr";
const cfg = (phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", condition: "sunny", temperature: 25, phase, ...o } });
const T_OUT = 120000;
const HOME = { demo: "home" }; // the realistic dashboard

// The figures of the card rows, left to right per decoration (the first row,
// then the others): { fig, l, r, t, b, flip, frame }.
const rows = (p) => p.evaluate(() => ["row", "row-2", "row-3", "row-4"].map((id) => T.decor(id).flatMap((box) => [...box.querySelectorAll("[data-fig]")].map((e) => {
  const r = __rect(e), flip = !!e.querySelector('[style*="scaleX(-1)"]'), img = e.querySelector("img");
  return { fig: e.dataset.fig, l: r.left, r: r.right, t: r.top, b: r.bottom, flip, frame: Math.round(-new DOMMatrixReadOnly(img.style.transform).m41 / r.width) || 0 };
}))));
const ordered = (list) => list.every((f, i) => !i || f.l >= list[i - 1].r - 0.5);
const onCards = (p, list) => p.evaluate((list) => list.every((f) => T.cards().some((c) => Math.abs(c.t + 2 - f.b) < 4 && f.l >= c.l - 1 && f.r <= c.r + 1)), list);
const figs = (p, n = 4, timeout = 30000) => until(p, (n) => T.decor("row").length && document.querySelectorAll('#skyfolk-decor [data-fig]').length >= n, n, timeout);
// Every actor of a name, sampled every 200 ms for ms.
const walkers = (p, name, ms) => p.evaluate(async ({ name, ms }) => {
  const out = [], t0 = performance.now();
  while (performance.now() - t0 < ms) {
    out.push([...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].map((e, i) => {
      const r = __rect(e);
      return { i, x: r.left + r.width / 2, y: r.bottom, op: +getComputedStyle(e).opacity, umbrella: !!e.querySelector('[data-look="umbrella"]'), frame: Math.round(-new DOMMatrixReadOnly(getComputedStyle(e.querySelector("img.st")).transform).m41 / r.width), glow: !!e.querySelector(".glow"), pulse: !!e.querySelector(".glow") && getComputedStyle(e.querySelector(".glow")).animationName !== "none" };
    }));
    await new Promise((r) => setTimeout(r, 200));
  }
  return out;
}, { name, ms });
// What is on the screen now: conch blowers (cards and stage), hills, marchers
// and whether each walks on the hill.
const onScreen = (p, ms) => p.evaluate(async (ms) => {
  const out = [], t0 = performance.now();
  const vis = (e) => { const r = __rect(e), d = e.closest("#skyfolk-decor"); return r.bottom > 0 && r.top < innerHeight && r.width > 0 && +getComputedStyle(e).opacity > 0.3 && (!d || (+getComputedStyle(d).opacity > 0.3 && +getComputedStyle(e.closest(".dg")).opacity > 0.05)); };
  const all = (q) => [...document.querySelectorAll(q)].filter(vis);
  do {
    const hill = all("#skyfolk-decor [data-hill]"), y = hill.map((e) => __rect(e).top);
    out.push({
      conch: all('#skyfolk-decor [data-fig="conch"], #skyfolk-show [data-sf-actor="conch"]').length,
      figs: all("#skyfolk-decor [data-fig]").length,
      bottom: all("#skyfolk-show [data-sf-actor]").filter((e) => __rect(e).bottom > innerHeight - 8).length,
      hill: hill.length, up: hill.length ? y[0] - y.at(-1) : null,
      marchers: all('#skyfolk-show [data-sf-actor="marcher"]').length,
    });
    await new Promise((r) => setTimeout(r, 100));
  } while (performance.now() - t0 < ms);
  return out;
}, ms);
// How far each actor seen went along x on the card it was on first (px, signed).
const moved = (list) => [0, 1, 2, 3, 4, 5, 6].map((i) => list.flat().filter((a) => a.i === i)).filter((a) => a.length > 12).map((a) => { const on = a.filter((q) => Math.abs(q.y - a[0].y) < 4); return Math.round(on.at(-1).x - on[0].x); });
const seen = (samples) => samples.map((s) => s.filter((a) => a.op > 0.9 && a.x > 0 && a.x < 1280));

describe(ID, () => {
  h.test("dawn: the conch first, the drummers astride their drums in rows on the cards, joining one after another; back after a scroll and a resize", async (p) => {
    await figs(p, 5);
    const [first, ...more] = await rows(p);
    assert.deepEqual(first.map((f) => f.fig), ["conch", "drum", "drum", "drum"]);
    assert.ok(more.flat().length >= 2 && more.flat().every((f) => f.fig === "drum"), `more drummers on other cards: ${more.map((m) => m.length)}`);
    for (const row of [first, ...more].filter((m) => m.length)) { assert.ok(ordered(row), "nobody behind another"); assert.ok(await onCards(p, row), "standing on a card"); }
    const resting = (list) => list.filter((f) => f.fig === "drum").every((f) => f.frame % 3 === 0);
    assert.ok(resting(first), "the drums are still while the conch begins");
    await until(p, () => [...document.querySelectorAll('#skyfolk-decor [data-fig="drum"] img')].every((i) => (Math.round(-new DOMMatrixReadOnly(i.style.transform).m41 / i.parentNode.getBoundingClientRect().width) % 3) !== 0), null, 20000);
    // once all have joined the conch is lowered
    await until(p, () => { const e = document.querySelector('#skyfolk-decor [data-fig="conch"]'); return e && !Math.round(new DOMMatrixReadOnly(e.querySelector("img").style.transform).m41); }, null, 20000);
    // the decorations fade out on a scroll and come back once it stops; so after a resize
    const back = () => until(p, () => ["row", "row-2"].every((id) => T.decor(id).length === 1) && +getComputedStyle(document.getElementById("skyfolk-decor")).opacity > 0.99, null, 15000);
    const faded = () => until(p, () => +getComputedStyle(document.getElementById("skyfolk-decor")).opacity < 0.5, null, 5000);
    await p.evaluate(() => T.scrollBy(60));
    await faded();
    await p.evaluate(() => T.scrollBy(-60));
    await back();
    await p.setViewportSize({ width: 1100, height: 800 });
    await faded();
    await back();
    const [again] = await rows(p);
    assert.deepEqual(again.map((f) => f.fig), ["conch", "drum", "drum", "drum"]);
    assert.ok(ordered(again) && (await onCards(p, again)));
    assert.deepEqual(p.errs, []);
  }, { mode: "window", query: HOME, cfg: cfg("dawn"), timeout: T_OUT });

  h.test("morning: a line of walkers goes up the hill road, one behind another, never jumping", async (p) => {
    await until(p, () => T.decor("hill").length === 1 && document.querySelectorAll('#skyfolk-show [data-sf-actor="marcher"]').length >= 4, null, 30000);
    const hill = await p.evaluate(() => { const r = __rect(T.decor("hill")[0]); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; });
    // the hill never turns round, over the end of one march and the start of the next
    const view = onScreen(p, 36000);
    const list = seen(await walkers(p, "marcher", 9000));
    assert.ok(Math.max(...list.map((s) => s.length)) >= 4, "several walk together");
    for (const s of list) {
      const xs = s.map((a) => a.x).sort((a, b) => a - b);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] > 28, `apart: ${xs}`);
      for (const a of s) assert.ok(a.x >= hill.l && a.x <= hill.r && a.y >= hill.t - 2 && a.y <= hill.b + 6, `on the road: ${JSON.stringify(a)}`);
      // the walker further right is never lower: the road climbs to the right
      const byX = s.slice().sort((a, b) => a.x - b.x);
      for (let i = 1; i < byX.length; i++) assert.ok(byX[i].y <= byX[i - 1].y + 1, "uphill");
    }
    const one = list.flatMap((s) => s.filter((a) => a.i === 0));
    assert.ok(one.at(-1).x > one[0].x && one.at(-1).y < one[0].y - 10, "the first one went along and up");
    const hills = (await view).filter((v) => v.hill);
    assert.ok(hills.length > 100 && hills.every((v) => v.up > 10), "always uphill to the right");
    assert.equal(await p.evaluate(() => T.decor("row").length), 0);
  }, { mode: "window", query: HOME, cfg: cfg("morning"), timeout: T_OUT });

  h.test("afternoon: the drum, two dancers facing it, the singer and two who answer; dominoes on another card", async (p) => {
    await figs(p, 7);
    const [first, second] = await rows(p);
    assert.deepEqual(first.map((f) => f.fig), ["drum", "dancer", "dancer", "singer", "chorus", "chorus"]);
    assert.ok(ordered(first) && (await onCards(p, first)));
    assert.ok(!first[0].flip && first.slice(1).every((f) => f.flip), "they face the drum on their left");
    assert.deepEqual(second.map((f) => f.fig), ["dominoes"]);
    const cards = await p.evaluate((list) => list.map(([x, y]) => T.cards().findIndex((c) => Math.abs(c.t + 2 - y) < 4 && x >= c.l && x <= c.r)), [first[0], second[0]].map((f) => [(f.l + f.r) / 2, f.b]));
    assert.ok(cards[0] >= 0 && cards[1] >= 0 && cards[0] !== cards[1], `the table is on another card: ${cards}`);
    // the call and the answer: the singer and the chorus never sing at once
    const turns = new Set(), steps = [new Set(), new Set()];
    for (let i = 0; i < 60 && !(turns.size === 2 && steps.every((s) => s.size === 3)); i++) {
      const [now] = await rows(p);
      steps.forEach((s, k) => s.add(now[1 + k].frame));
      const [lead, ...answer] = now.slice(3).map((f) => f.frame);
      assert.ok(answer.every((f) => f === 1 - lead), `${lead} / ${answer}`);
      turns.add(lead);
      await p.waitForTimeout(250);
    }
    assert.equal(turns.size, 2, "they take turns");
    assert.deepEqual(steps.map((s) => s.size), [3, 3], "both dancers step to one side and the other");
  }, { mode: "window", query: HOME, cfg: cfg("afternoon"), timeout: T_OUT });

  h.test("afternoon in the rain: umbrellas over the singer and the chorus, none over the drum or the dancers; no dominoes", async (p) => {
    await figs(p, 6);
    const [first, second] = await rows(p);
    assert.equal(second.length, 0, "no table set out");
    const under = await p.evaluate(() => [...T.decor("row")[0].querySelectorAll("[data-umbrella]")].map((e) => { const r = __rect(e); return { l: r.left, r: r.right, t: r.top }; }));
    const umb = under.length, singing = first.filter((f) => f.fig === "singer" || f.fig === "chorus");
    assert.equal(umb, singing.length);
    singing.forEach((f, i) => assert.ok(under[i].l < (f.l + f.r) / 2 && under[i].r > (f.l + f.r) / 2 && under[i].t < f.t, "each over its own head"));
    assert.ok(umb >= 3);
  }, { mode: "window", query: HOME, cfg: cfg("afternoon", { condition: "rainy" }), timeout: T_OUT });

  for (const phase of ["dusk", "night"]) h.test(`${phase}: a line of torches along the cards, spaced out, each with a still glow`, async (p) => {
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="torch-bearer"]').length >= 4, null, 30000);
    const list = seen(await walkers(p, "torch-bearer", 6000));
    assert.ok(list.flat().every((a) => a.frame < 5), "the flame upright");
    assert.ok(Math.max(...list.map((s) => s.length)) >= 4, "a line of them");
    // each goes along its card, all the same way, a good way in 6 s
    const gone = moved(list);
    assert.ok(gone.length >= 4 && (gone.every((d) => d > 60) || gone.every((d) => d < -60)), `the line moves: ${gone}`);
    for (const s of list) {
      const by = s.slice().sort((a, b) => a.y - b.y || a.x - b.x);
      for (let i = 1; i < by.length; i++) if (Math.abs(by[i].y - by[i - 1].y) < 4) assert.ok(by[i].x - by[i - 1].x > 28, JSON.stringify(by));
      for (const a of s) { assert.ok(a.glow && !a.pulse, "a glow that holds still"); assert.ok(!a.umbrella); }
    }
    assert.equal(await p.evaluate(() => T.decor("row").length + T.decor("hill").length), 0);
  }, { mode: "window", query: HOME, cfg: cfg(phase), timeout: T_OUT });

  h.test("small hours: one person waits by a drum, no torch and no walkers", async (p) => {
    await figs(p, 1);
    const [first, second] = await rows(p);
    assert.deepEqual([first.map((f) => f.fig), second.length], [["waiter"], 0]);
    assert.ok(await onCards(p, first));
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
    // now and then a hand is laid on the drum, and taken back
    for (const f of [1, 0]) await until(p, (f) => { const e = document.querySelector('#skyfolk-decor [data-fig="waiter"]'); return e && Math.round(-new DOMMatrixReadOnly(e.querySelector("img").style.transform).m41 / __rect(e).width) === f; }, f, 20000);
  }, { mode: "window", query: HOME, cfg: { ...cfg("night"), preview: { date: "2026-12-01", condition: "clear-night", temperature: 22, phase: "night", rising: true } }, timeout: T_OUT });

  h.test("the torches in the wind lean, in the rain burn low and nobody holds an umbrella; the marchers all do", async (p) => {
    const on = (name) => until(p, (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((e) => +getComputedStyle(e).opacity > 0.9).length >= 2, name, 60000);
    await on("torch-bearer");
    assert.ok(seen(await walkers(p, "torch-bearer", 1500)).flat().every((a) => a.frame >= 5 && a.frame < 10), "leaning");
    const sky = (o) => p.evaluate((o) => wb.setPreview(o), cfg("dusk", o).preview);
    await sky({ condition: "rainy" });
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="torch-bearer"]')].some((e) => +getComputedStyle(e).opacity > 0.9 && Math.round(-new DOMMatrixReadOnly(getComputedStyle(e.querySelector("img.st")).transform).m41 / __rect(e).width) >= 10), null, 60000);
    assert.ok(seen(await walkers(p, "torch-bearer", 1500)).flat().every((a) => a.frame >= 10 && !a.umbrella), "low");
    await sky({ condition: "rainy", phase: "morning" });
    await on("marcher");
    const list = seen(await walkers(p, "marcher", 1500)).flat();
    assert.ok(list.length && list.every((a) => a.umbrella), "an umbrella each");
  }, { mode: "window", query: HOME, cfg: cfg("dusk", { condition: "windy" }), timeout: 180000 });

  // Particles (breath, sweat) seen within ms, in a place.
  const particles = (p, where) => until(p, (w) => !!document.querySelector(`${w} .pt`), where, 30000);
  h.test("in the cold their breath shows, on the cards and with no cards", async (p, env) => {
    await particles(p, "#skyfolk-decor .dg[data-sf-decor=row]");
    const q = await h.open({ mode: "window", query: { tiles: 0 }, cfg: cfg("dawn", { temperature: -5 }) });
    try { await particles(q, "#skyfolk-show"); } finally { await q.context().close(); }
  }, { mode: "window", query: HOME, cfg: cfg("dawn", { temperature: -5 }), timeout: T_OUT });

  const PHONE = { mode: "window", viewport: { width: 390, height: 800 }, query: HOME, timeout: 180000 };
  h.test("a phone, dawn: scrolled away and back, there is one conch blower, never two", async (p) => {
    await figs(p, 4);
    await p.evaluate(() => T.scrollBy(700));
    await p.waitForTimeout(600);
    // the scene comes again further down
    await until(p, () => [...document.querySelectorAll('#skyfolk-decor [data-fig="conch"], #skyfolk-show [data-sf-actor="conch"]')].some((e) => { const r = __rect(e); return r.bottom > 0 && r.top < innerHeight && +getComputedStyle(e).opacity > 0.9; }), null, 60000);
    await p.evaluate(() => T.scrollBy(-700));
    const list = await onScreen(p, 9000);
    assert.equal(Math.max(...list.map((v) => v.conch)), 1);
    assert.ok(list.every((v) => !(v.figs && v.bottom)), "not on the cards and along the bottom at once");
    // and it is there again
    await until(p, () => [...document.querySelectorAll('#skyfolk-decor [data-fig="conch"]')].some((e) => __rect(e).bottom > 0 && __rect(e).top < innerHeight), null, 40000);
  }, { ...PHONE, cfg: cfg("dawn") });
  h.test("a phone, dawn: no row after the first covers text, icon or control", async (p) => {
    await figs(p, 4);
    const over = await p.evaluate(() => {
      const more = sfTest.DECOR.list.filter((d) => /^row-/.test(d.id));
      const ink = more.flatMap((d) => [...d.boxes.values()]).flatMap((b) => b.card.ink.filter((q) => q.k === 1));
      return more.flatMap((d) => T.decor(d.id)).flatMap((b) => [...b.querySelectorAll("[data-fig]")]).flatMap((e) => { const r = __rect(e); return ink.filter((q) => Math.min(r.right, q.r) - Math.max(r.left, q.l) > 1 && Math.min(r.bottom - 4, q.b) - Math.max(r.top, q.t) > 1).map((q) => [q.l, q.t, q.r, q.b].map(Math.round)); });
    });
    assert.deepEqual(over.filter(([l, t, r, b]) => b - t > 6), [], "no text, icon or control under them");
  }, { ...PHONE, cfg: cfg("dawn") });
  h.test("a phone, morning: scrolled away and back, nobody walks along the bottom while the hill is there", async (p) => {
    await until(p, () => T.decor("hill").length === 1 && [...document.querySelectorAll('#skyfolk-show [data-sf-actor="marcher"]')].some((e) => +getComputedStyle(e).opacity > 0.9), null, 30000);
    await p.evaluate(() => T.scrollBy(700));
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="marcher"]')); // the first line has gone
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="marcher"]')].filter((e) => +getComputedStyle(e).opacity > 0.9 && __rect(e).left > 0).length >= 2, null, 60000);
    await p.evaluate(() => T.scrollBy(-700));
    await p.waitForTimeout(1000); // those a scroll stops fade out first
    const list = await onScreen(p, 9000);
    assert.ok(list.every((v) => !(v.hill && v.bottom)));
  }, { ...PHONE, cfg: cfg("morning") });

  for (const [phase, name] of [["morning", "marcher"], ["dusk", "torch-bearer"]]) h.test(`${phase}: a scroll ends the walk with a plain fade, no hop`, async (p) => {
    await until(p, (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((e) => +getComputedStyle(e).opacity > 0.9).length >= 3, name, 40000);
    const list = await p.evaluate(async (name) => {
      const els = [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((e) => +getComputedStyle(e).opacity > 0.9), out = [];
      T.scrollBy(40);
      for (let i = 0; i < 80 && els.some((e) => e.isConnected); i++) {
        out.push(els.filter((e) => e.isConnected).map((e) => ({ i: els.indexOf(e), y: new DOMMatrixReadOnly(getComputedStyle(e).transform).m42, op: +getComputedStyle(e).opacity })));
        await new Promise((r) => setTimeout(r, 20));
      }
      return { out, left: els.filter((e) => e.isConnected).length };
    }, name);
    assert.equal(list.left, 0, "gone");
    const all = list.out.flat(), fading = all.filter((a) => a.op < 0.6);
    assert.ok(fading.length, "seen fading");
    for (const a of all) assert.ok(all.find((b) => b.i === a.i).y - a.y < 4, "nobody goes up as they fade");
  }, { mode: "window", query: HOME, cfg: cfg(phase), timeout: T_OUT });

  h.test("from afternoon to morning: the song has faded out before the hill comes", async (p) => {
    await figs(p, 7);
    await p.evaluate((o) => wb.setPreview(o), cfg("morning").preview);
    let hill = false;
    for (let i = 0; i < 12 && !hill; i++) {
      const list = await onScreen(p, 4000);
      assert.ok(list.every((v) => !(v.figs && (v.hill || v.marchers))), "never both");
      hill = list.some((v) => v.hill && v.marchers);
    }
    assert.ok(hill, "then the march");
  }, { mode: "window", query: HOME, cfg: cfg("afternoon"), timeout: T_OUT });

  for (const [phase, two] of [["dawn", ["conch", "drum"]], ["afternoon", ["drum", "dancer"]]]) h.test(`cards under 300 px, ${phase}: the row stays inside its card, nobody hidden`, async (p) => {
    await figs(p, 3);
    const [first] = await rows(p);
    assert.ok(await p.evaluate(() => T.decor("row").every((b) => __rect(b).width < 300)), "a narrow card");
    assert.deepEqual(first.map((f) => f.fig).slice(0, 2), two);
    assert.ok(ordered(first) && (await onCards(p, first)));
  }, { mode: "window", viewport: { width: 320, height: 800 }, query: { cols: 1, sections: 1 }, cfg: cfg(phase), timeout: T_OUT });

  for (const [phase, name, least] of [["dawn", "drum", 6], ["afternoon", "dancer", 2], ["morning", "marcher", 4], ["dusk", "torch-bearer", 3], ["night", "torch-bearer", 3], ["small hours", "waiter", 1]]) {
    h.test(`no cards, ${phase}: along the bottom of the screen`, async (p) => {
      await until(p, ({ name, least }) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((e) => { const r = __rect(e); return r.left > 0 && r.right < innerWidth && +getComputedStyle(e).opacity > 0.9; }).length >= least, { name, least }, 40000);
      const at = await p.evaluate((name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((e) => +getComputedStyle(e).opacity > 0.9).map((e) => __rect(e).bottom - innerHeight), name);
      for (const d of at) assert.ok(Math.abs(d) < 6, `on the bottom edge: ${d}`);
      if (name === "marcher" || name === "torch-bearer") {
        const list = seen(await walkers(p, name, 5000)), gone = moved(list).map(Math.abs);
        assert.ok(gone.length >= 3 && Math.max(...gone) > 100 && Math.max(...gone) < 300, `a walk, no glide: ${gone}`);
      } else {
        // who stays put is there all the time, no fading out between two sequences
        const list = await walkers(p, name, 20000);
        assert.ok(list.every((s) => s.length >= least && s.every((a) => a.op > 0.9)), "never gone");
      }
      assert.deepEqual(p.errs, []);
    }, { mode: "window", query: { tiles: 0 }, cfg: phase === "small hours" ? cfg("night", { condition: "clear-night", rising: true }) : cfg(phase), timeout: T_OUT });
  }
  h.test("no cards on a narrow screen, afternoon: the whole song, and no table in its place", async (p) => {
    await until(p, () => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((e) => +getComputedStyle(e).opacity > 0.9).length >= 5, null, 40000);
    const names = await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((e) => __rect(e).left >= 0 && __rect(e).right <= innerWidth).map((e) => e.dataset.sfActor));
    assert.deepEqual(names, ["drum", "dancer", "dancer", "singer", "chorus", "chorus"]);
  }, { mode: "window", viewport: { width: 320, height: 800 }, query: { tiles: 0 }, cfg: cfg("afternoon"), timeout: T_OUT });
});
