// Rusalii on the mock dashboard: the lead-up (branches, a dancer arrives,
// the flag is planted and more dancers come), the days (the troupe behind the
// flag bearer, stick taps, the fiddler; the Mut on Monday; rain, night) and
// the afterglow (wilted branches, the bearer leaves last with the flag, a
// dancer rests on a card). Scrolling, dialogs and teardown: the conformance
// suites (plus one check that the whole troupe hops out at once).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "rusalii-ro";
const SUNNY = { condition: "sunny", phase: "afternoon" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// an actor standing on a card top (feet within a few px of a card's top edge)
const onCard = (p, name, timeout) => until(p, (sel) => [...document.querySelectorAll(sel)].some((a) => {
  const r = T.rect(a);
  return T.cards().some((c) => r.b >= c.t - 4 && r.b <= c.t + 6 && r.x >= c.l && r.x <= c.r);
}), actor(name), timeout);
const count = (p, name) => p.evaluate((sel) => document.querySelectorAll(sel).length, actor(name));
// The one test of "seen", for a wait and the check after it: the actors that
// can be seen now, shown (opacity > 0.5) and on the screen, as the centre x
// and top y of each. The ones still to come wait faded out under the weather
// strip (the keep-clear zone), all at the drop-in point; those gone wait off
// the edge.
const installSeen = (p) => p.evaluate(() => {
  window.__seen = (sel) => [...document.querySelectorAll(sel)].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => T.rect(a))
    .filter((r) => r.l < innerWidth && r.l + r.w > 0 && r.t < innerHeight && r.b > 0).map((r) => ({ x: r.x, y: r.t }));
});
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; });

describe("Rusalii", () => {
  h.test("lead-up, Friday: green branches on two cards; one dancer arrives on a card", async (p) => {
    await until(p, () => T.decor("leaves").length >= 1, null, 15000);
    await onCard(p, "calusar", 20000);
    assert.deepEqual(await part(p), ["lead", 0]);
    assert.ok((await p.evaluate(() => T.decor("leaves").length)) <= 2);
    assert.equal(await count(p, "calusar"), 1);
    assert.equal(await p.evaluate(() => T.decor("flag").length), 0, "no flag yet");
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("lead-up, Saturday: the flag is planted on a card; two or three dancers arrive one after another", async (p) => {
    await until(p, () => T.decor("flag").length === 1 && T.decor("leaves").length >= 3, null, 15000);
    const onTop = await until(p, () => {
      const f = T.decor("flag")[0], r = __rect(f);
      return T.cards().some((c) => r.bottom >= c.t && r.bottom <= c.t + 8 && r.left >= c.l - 1 && r.right <= c.r + 1);
    }, null, 10000);
    assert.ok(onTop);
    await onCard(p, "calusar", 20000);
    const n = await count(p, "calusar");
    assert.ok(n >= 2 && n <= 3, `${n} dancers`);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 90000 });

  h.test("Sunday: the flag bearer leads five dancers (on a wide screen) along the card tops; the fiddler plays on a card; stick taps", async (p) => {
    await until(p, () => T.decor("fiddler").length === 1 && T.decor("leaves").length >= 3, null, 15000);
    await onCard(p, "flag-bearer", 20000);
    assert.equal(await count(p, "calusar"), 5);
    assert.equal(await count(p, "flag-bearer"), 1);
    assert.equal(await count(p, "mut"), 0);
    await onCard(p, "calusar", 15000);
    // a star where a stick hits, and notes from the fiddle
    await until(p, () => T.stage().querySelectorAll(":scope > img").length > 0, null, 15000);
    await until(p, () => T.capsEl().querySelectorAll('[data-sf-decor="fiddler"] > img').length > 0, null, 5000);
    // the troupe reads as five: they drop in one after another, so wait until
    // all five can be seen at once behind the flag bearer; and those five
    // keep a gap (they do not stand on each other), measured on x and y
    // together (a route may turn, and dancers on different rows can share an
    // x). The count and the gap come from the same sample, the one the wait
    // ended on.
    await installSeen(p);
    const seen = await until(p, (sel) => {
      const s = __seen(sel);
      if (s.length !== 5) return false;
      let min = Infinity;
      for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) min = Math.min(min, Math.hypot(s[i].x - s[j].x, s[i].y - s[j].y));
      return { n: s.length, min, at: s.map((q) => `${Math.round(q.x)},${Math.round(q.y)}`).join(" ") };
    }, actor("calusar"), 30000);
    const r = await seen.jsonValue();
    assert.equal(r.n, 5, `${r.n} dancers seen`);
    assert.ok(r.min >= 8, `dancers seen ${r.min.toFixed(1)} px apart at most closely (at ${r.at})`);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 120000 }); // the waits above add up to 100 s

  h.test("a scroll early in the Sunday pass: the dancers still to come stay hidden as the troupe hops out (nothing flashes under the strip)", async (p) => {
    // the pass has started: the five dancers exist, the ones still to come
    // faded out at the drop-in point (the first one shows after 0.7 s)
    await until(p, (sel) => { const a = [...document.querySelectorAll(sel)]; return a.length === 5 && a.some((e) => +getComputedStyle(e).opacity <= 0.05); }, actor("calusar"), 20000);
    // Each dancer's opacity at the scroll event (read in a capturing listener
    // on window, before the show's own listeners start the hop-out), then
    // every frame until the troupe is gone: never above where it was (plus a
    // little), whether it was waiting hidden or still fading in.
    const r = await p.evaluate(async (sel) => {
      const all = [...document.querySelectorAll(sel)], op = (e) => +getComputedStyle(e).opacity;
      let at = null, after = 0;
      const max = all.map(() => 0);
      addEventListener("scroll", () => { at = all.map(op); }, { capture: true, once: true });
      T.rec(() => {
        if (at && all.some((e) => e.isConnected)) { after++; all.forEach((e, i) => { max[i] = Math.max(max[i], op(e)); }); }
        return {};
      });
      await T.scrollBy(120);
      const gone = await T.until(() => all.every((e) => !e.isConnected), 3000);
      T.stopRec();
      return { at, max, after, gone: !!gone };
    }, actor("calusar"));
    assert.ok(r.at, "the scroll event was seen");
    const hidden = r.at.filter((o) => o <= 0.05).length;
    assert.ok(hidden >= 1, `scrolled while some dancers were still to come (opacity at the scroll: ${r.at.map((o) => o.toFixed(2))})`);
    assert.ok(r.after >= 3, `${r.after} samples after the scroll (the recorder must see the hop-out)`);
    assert.ok(r.gone, "the troupe was removed after the hop-out");
    const fmt = (a) => a.map((o) => o.toFixed(2)).join(" ");
    assert.ok(r.max.every((o, i) => o <= r.at[i] + 0.02), `opacity of the dancers during the hop-out ${fmt(r.max)}, at the scroll ${fmt(r.at)}`);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 90000 });

  h.test("Monday, on a phone: four dancers, and the Mut tags along at the end of the line", async (p) => {
    await onCard(p, "mut", 30000);
    assert.deepEqual(await part(p), ["day", 1]);
    assert.equal(await count(p, "mut"), 1);
    assert.equal(await count(p, "calusar"), 4, "four dancers on a phone");
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day:1`), timeout: 90000 });

  h.test("rain: they dance on in wet costumes (dark ribbons, the kerchief clinging to the pole)", async (p) => {
    await onCard(p, "calusar", 20000);
    const r = await p.evaluate(() => {
      const S = sfTest.season("rusalii-ro").internals.sprites(), src = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"] img.st`).getAttribute("src");
      return { dancer: src("calusar") === S.calusarWet.url, bearer: src("flag-bearer") === S.bearerWet.url };
    });
    assert.deepEqual(r, { dancer: true, bearer: true });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("storm: they hurry and duck together, and nothing screen-sized with a background is added (no flash, no overlay)", async (p) => {
    await p.evaluate(() => {
      window.__big = [];
      const check = (n) => {
        if (n.nodeType !== 1 || n.localName === "style" || n.id) return; // the overlays themselves (ids) are the toolkit's
        const bg = getComputedStyle(n).backgroundColor;
        if (bg === "transparent" || bg === "rgba(0, 0, 0, 0)") return; // an empty container (e.g. a decoration's group) paints nothing
        const r = __rect(n);
        if (r.width >= 200 && r.height >= 200) __big.push(`${n.localName}.${n.className} ${Math.round(r.width)}x${Math.round(r.height)}`);
      };
      new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { check(n); if (n.querySelectorAll) n.querySelectorAll("*").forEach(check); }))).observe(document.body, { childList: true, subtree: true });
    });
    await onCard(p, "calusar", 20000);
    // a duck (frame 8 of the dancer's strip) within the pass
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="calusar"] img.st')].some((i) => i.style.transform === `translateX(${-8 * i.parentNode.offsetWidth}px)`), null, 40000);
    await p.waitForTimeout(2000);
    assert.deepEqual(await p.evaluate(() => __big), []);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  // Every 100 ms until the second sequence after this call has ended (one
  // pass from each side): each dancer that can be seen with his feet on a card
  // top (its index), and the frame he shows.
  const watch = (p, passes) => p.evaluate(async (passes) => {
    const out = [], t0 = performance.now();
    while (performance.now() - t0 < 80000) {
      const step = (sfTest.SHOW.run.ru || {}).step || 0;
      if (step > passes) break;
      const cards = T.cards(), on = (r) => cards.findIndex((c) => r.b >= c.t - 4 && r.b <= c.t + 6 && r.x >= c.l && r.x <= c.r);
      const men = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
        const r = T.rect(a), img = a.querySelector("img.st"), frame = Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / img.parentNode.offsetWidth);
        return { kind: a.dataset.sfActor, card: on(r), l: r.l, r: r.l + r.w, frame };
      }).filter((m) => m.card >= 0 && m.frame !== 4); // frame 4: in the air
      const f = T.decor("fiddler")[0];
      let fiddler = -1;
      if (f) { const b = __rect(f); fiddler = cards.findIndex((c) => b.bottom >= c.t && b.bottom <= c.t + 8 && b.left >= c.l - 1 && b.right <= c.r + 1); }
      const sprigs = T.decor("leaves").flatMap((d) => [...d.querySelectorAll("img")]).map((i) => __rect(i)).map((b) => ({ l: b.left, r: b.right, card: cards.findIndex((c) => Math.abs(b.top - c.t) < 40 && b.right > c.l && b.left < c.r) }));
      out.push({ t: Math.round(performance.now() - t0), step, fiddler, men, sprigs });
      await new Promise((r) => setTimeout(r, 100));
    }
    return out;
  }, passes);
  const phone = (pv, wx) => ({ mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(pv, wx), timeout: 120000 });
  // the route's first card is chance: the same choices every run
  const chance = (seed) => ({ init: (x) => { let a = x; Math.random = () => (a = (a * 48271) % 2147483647) / 2147483647; }, initArg: seed });

  for (const v of [11, 4242]) {
    h.test(`Monday, on a phone: nobody of the troupe stands on the fiddler's card, walking either way (seed ${v})`, async (p) => {
      await until(p, () => T.decor("fiddler").length === 1, null, 15000);
      const all = await watch(p, 2);
      assert.ok(all.some((s) => s.fiddler >= 0 && s.men.length >= 2), "the troupe and the fiddler were seen");
      const bad = all.filter((s) => s.men.some((m) => m.card === s.fiddler)).map((s) => `${s.t} ${s.men.filter((m) => m.card === s.fiddler).map((m) => m.kind)}`);
      assert.deepEqual(bad.slice(0, 5), [], `${bad.length} samples on the fiddler's card`);
    }, { ...phone(`${ID}:day:1`), ...chance(v) });

    h.test(`Friday, on a phone: the dancer lands and stretches beside the leaves at the card's end (seed ${v})`, async (p) => {
      await until(p, () => T.decor("leaves").length >= 1, null, 15000);
      const all = await watch(p, 2);
      const stretch = all.filter((s) => s.men.some((m) => m.frame === 6));
      assert.ok(stretch.length >= 6, `${stretch.length} samples of the stretch`);
      const bad = all.filter((s) => s.men.some((m) => s.sprigs.some((g) => g.card === m.card && Math.min(g.r, m.r) - Math.max(g.l, m.l) > 2)));
      assert.deepEqual(bad.slice(0, 3), [], `${bad.length} samples in the leaves`);
    }, { ...phone(`${ID}:lead`), ...chance(v) });
  }

  h.test("storm, on a phone: twice in a pass everybody on a card is crouched at one moment, the bearer too", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="flag-bearer"]'), null, 20000);
    const all = await watch(p, 1);
    const duck = { calusar: 8, "flag-bearer": 9 };
    const down = all.filter((s) => s.men.length >= 4 && s.men.some((m) => m.kind === "flag-bearer") && s.men.every((m) => m.frame === duck[m.kind]));
    const moments = down.filter((s, i) => !i || s.t - down[i - 1].t > 1000);
    assert.equal(moments.length, 2, `the whole troupe down at ${down.map((s) => s.t).join(" ")}`);
  }, phone(`${ID}:day`, { condition: "lightning", phase: "afternoon" }));

  // With this "chance" the Friday route ends on the lowest card of the phone,
  // within a jump of the bottom edge: the keep-clear net adds no fade to such
  // a drop-in.
  h.test("a route that ends low on a phone: the dancer is still seen on the cards", async (p) => {
    await until(p, (sel) => [...document.querySelectorAll(sel)].some((a) => {
      const r = T.rect(a);
      return +getComputedStyle(a).opacity > 0.5 && a.hasAttribute("data-sf-tied") && T.cards().some((c) => r.b >= c.t - 4 && r.b <= c.t + 6 && r.x >= c.l && r.x <= c.r);
    }), actor("calusar"), 30000);
  }, { ...phone(`${ID}:lead`), init: () => { Math.random = () => 0.5; } });

  h.test("night: a lantern on the flag pole, a warm glow around the dancers and the fiddler", async (p) => {
    await onCard(p, "flag-bearer", 20000);
    const r = await p.evaluate(() => ({
      lantern: !!document.querySelector('#skyfolk-show [data-sf-actor="flag-bearer"] [data-look="lantern"]'),
      glow: !!document.querySelector('#skyfolk-show [data-sf-actor="calusar"] .glow'),
      fiddler: !!T.capsEl().querySelector('[data-sf-decor="fiddler"] .glow'),
    }));
    assert.deepEqual(r, { lantern: true, glow: true, fiddler: true });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 90000 });

  h.test("a scroll mid-dance: the whole troupe hops out at once, and comes back", async (p) => {
    await onCard(p, "calusar", 20000);
    const t = await p.evaluate(async () => {
      const t0 = await T.scrollBy(120);
      const gone = await T.until(() => ![...document.querySelectorAll("#skyfolk-show [data-sf-tied]")].some((e) => +getComputedStyle(e).opacity > 0.05), 2000, 5);
      return gone ? performance.now() - t0 : null;
    });
    assert.ok(t !== null && t < 600, `hidden after ${t} ms`);
    await p.evaluate(() => T.scrollBy(-120));
    await onCard(p, "calusar", 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 90000 });

  h.test("Tuesday: wilting branches and the planted flag; two dancers walk home, then the bearer pulls up the flag and leaves last", async (p) => {
    await until(p, () => T.decor("flag").length === 1 && T.decor("leaves").length >= 1, null, 15000);
    await onCard(p, "calusar", 20000);
    assert.deepEqual(await part(p), ["after", 0]);
    assert.equal(await count(p, "calusar"), 2);
    assert.equal(await count(p, "flag-bearer"), 0);
    await onCard(p, "flag-bearer", 60000);
    assert.equal(await p.evaluate(() => T.decor("flag").length), 0, "the flag went with him");
    assert.equal(await count(p, "calusar"), 0, "he leaves last, alone");
  }, { mode: "window", cfg: cfg(`${ID}:after`), timeout: 120000 });

  h.test("Wednesday: dry branches on fewer cards; a dancer rests on a card edge fanning himself with his hat", async (p) => {
    await until(p, () => T.decor("rester").length === 1, null, 15000);
    // legs hanging over the card's edge (once it has settled in)
    await until(p, () => { const b = __rect(T.decor("rester")[0]); return T.cards().some((c) => b.bottom > c.t + 4 && b.bottom < c.t + 16 && b.left >= c.l - 1 && b.right <= c.r + 1); }, null, 5000);
    const leaves = await p.evaluate(() => T.decor("leaves").length);
    assert.ok(leaves <= 3, `${leaves} branches`);
    assert.equal(await p.evaluate(() => T.decor("flag").length), 0);
    await onCard(p, "calusar", 20000);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`), timeout: 90000 });

  h.test("on its real date (Pentecost, 20 June 2027, this season alone): the day plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
    await until(p, () => T.decor("leaves").length >= 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-06-20", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
