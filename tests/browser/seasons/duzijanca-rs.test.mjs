// Dužijanca on the mock dashboard: the girl plaits the wreath among the
// stooks; the loaf cools; the carriage waits before dawn; the wreath hangs on
// its peg; it is set on his hat and the straw ornaments are pinned; the
// carriages pass at the foot of the screen; at dusk the couple carry the
// loaf and lower it onto the cloth, on a card, on a phone and with one row of
// cards; the ring turns in the evening; what the weather changes. Scrolling,
// dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "duzijanca-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, preview) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview });
const day = (condition, phase, o = {}) => ({ mode: "window", cfg: cfg("day", { condition, phase, ...o }), timeout: 90000 });
const DUSK = { rising: false }, EVENING = { rising: false }, HOT = { temperature: 34 };
const ONE_ROW = { sections: "4", tiles: "1", cols: "1", stack: "0" }; // one row of cards right under the strip: no card to stand on
const NARROW = { sections: "3", tiles: "6", stack: "0" }; // cards too narrow for the scenes
const seen = (p, sel, timeout = 40000) => until(p, (s) => document.querySelector(s), sel, timeout);
// In the page: Z.see(name) → an actor as it is seen now (opacity over 0.5, on
// the screen): { l, t, r, b, x, f (its frame), sheet, el } or null; Z.film(done,
// ms, look) → look()'s results of every frame until done(result) or ms.
const tools = (p) => p.evaluate(() => {
  const S = sfTest.season("duzijanca-rs").internals.sprites();
  window.Z = {
    S,
    see(name) {
      for (const el of document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)) {
        const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
        if (cs.display === "none" || +cs.opacity <= 0.5 || r.right < 0 || r.left > innerWidth) continue;
        const img = el.querySelector("img.st"), sheet = Object.keys(S).find((k) => S[k].url === img.src);
        return { l: r.left, t: r.top, r: r.right, b: r.bottom, x: (r.left + r.right) / 2, f: Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / S[sheet].w), sheet, el };
      }
      return null;
    },
    decor: (id) => document.querySelector(`[data-sf-decor="${id}"] > *`),
    film(done, ms, look) {
      const out = [], t0 = performance.now();
      return new Promise((end) => (function f() {
        const v = look();
        if (v) out.push(v);
        if ((v && done(v, out)) || performance.now() - t0 > ms) return end(out);
        requestAnimationFrame(f);
      })());
    },
  };
});
// The frames an actor shows, until all of `want` (or `ms`).
const framesOf = (p, name, want, ms = 30000) => p.evaluate(async ([name, want, ms]) => {
  const got = new Set();
  await Z.film(() => want.every((f) => got.has(f)), ms, () => { const a = Z.see(name); if (a) got.add(a.f); return a; });
  return [...got];
}, [name, want, ms]);
const FR = (p) => p.evaluate(() => sfTest.season("duzijanca-rs").internals.FR);

describe("duzijanca-rs", () => {
  h.test("13 August: the stooks and stubble; the girl plaits among them", async (p) => {
    await until(p, () => T.decor("stook").length === 1 && T.decor("wheat").length >= 1, null, 20000);
    await seen(p, actor("girl"));
    await seen(p, actor("girl") + ' [data-look="held"]');
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), timeout: 60000 });

  h.test("13 August in rain: she plaits under the straw roof, no umbrella hanging by itself", async (p) => {
    await tools(p);
    await seen(p, actor("girl") + ' [data-look="held"]');
    const r = await p.evaluate(() => { const g = Z.see("girl"), d = Z.decor("hut").getBoundingClientRect(); return { x: g.x, l: d.left, r: d.right, umbrella: !!g.el.querySelector('[data-look="umbrella"]') }; });
    assert.ok(r.x > r.l && r.x < r.r, JSON.stringify(r));
    assert.equal(r.umbrella, false);
  }, { mode: "window", cfg: cfg("lead", { condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("13 August in heat: the glint stays on the wreath she holds up", async (p) => {
    await tools(p);
    const r = await p.evaluate(async () => {
      let n = 0, off = 0, top = 0;
      await Z.film((v) => n > 60 && !v.lit, 40000, () => {
        const g = Z.see("girl"), s = g && g.el.querySelector("[data-glint]"), lit = s ? +getComputedStyle(s).opacity : 0;
        if (lit > 0.05) {
          const w = g.el.querySelector('[data-look="held"]'), a = s.getBoundingClientRect(), b = w && w.getBoundingClientRect();
          n++;
          top = Math.max(top, lit);
          if (!b || Math.hypot((a.left + a.right - b.left - b.right) / 2, (a.top + a.bottom - b.top - b.bottom) / 2) > 3) off++;
        }
        return { lit: lit > 0.05 };
      });
      return { n, off, top };
    });
    assert.ok(r.n > 60 && r.top > 0.7, JSON.stringify(r));
    assert.equal(r.off, 0, `loose from the wreath in ${r.off} of ${r.n} frames`);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon", ...HOT }), timeout: 60000 });

  h.test("14 August: the loaf cools on the cloth, the wreath on its peg", async (p) => {
    await until(p, () => T.decor("table").length === 1 && T.decor("peg").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => document.querySelector('[data-sf-decor="table"] [data-table]').dataset.table), "loaf");
    await seen(p, actor("girl") + ' [data-look="fan"]');
  }, { mode: "window", cfg: cfg("lead:1", { condition: "partlycloudy", phase: "morning" }), timeout: 60000 });

  h.test("14 August in rain: the loaf lies covered; the umbrella is in her hand", async (p) => {
    await tools(p);
    const fr = await FR(p);
    await seen(p, actor("girl") + ' [data-look="umbrella"]');
    assert.equal(await p.evaluate(() => document.querySelector('[data-sf-decor="table"] [data-table]').dataset.table), "covered");
    const got = await framesOf(p, "girl", [fr.offer]);
    assert.ok(got.every((f) => f === fr.offer || (f >= fr.brolly && f < fr.brolly + 4)), `${got}`);
  }, { mode: "window", cfg: cfg("lead:1", { condition: "rainy", phase: "morning" }), timeout: 60000 });

  h.test("14 August with one row of cards: table, peg and girl all at the foot of the screen", async (p) => {
    await tools(p);
    await seen(p, actor("girl") + ' [data-look="fan"]');
    const r = await p.evaluate(() => ({ feet: ["table", "peg", "girl"].map((n) => Z.see(n).b), decor: ["table", "peg", "arcade"].filter(Z.decor).length }));
    assert.equal(r.decor, 0, "nothing on a card");
    assert.ok(Math.max(...r.feet) - Math.min(...r.feet) <= 2 && r.feet[0] > 780, JSON.stringify(r));
  }, { mode: "window", query: ONE_ROW, cfg: cfg("lead:1", { condition: "partlycloudy", phase: "morning" }), timeout: 60000 });

  h.test("before dawn: the carriage waits; the man holds his lantern out towards the horses", async (p) => {
    await tools(p);
    await seen(p, actor("man") + ' [data-look="lantern"]');
    await until(p, () => Z.see("man") && Z.see("rig"));
    const r = await p.evaluate(() => { const m = Z.see("man"), l = m.el.querySelector('[data-look="lantern"]').getBoundingClientRect(); return { rig: Z.see("rig").x, man: m.x, lantern: (l.left + l.right) / 2 }; });
    assert.ok(r.rig < r.lantern && r.lantern < r.man - 8, JSON.stringify(r));
    // the carriage fades out like everybody else, never cut
    const last = await p.evaluate(() => new Promise((end) => { let op = 1; const t0 = performance.now(); (function f() { const el = document.querySelector('#skyfolk-show [data-sf-actor="rig"]'); if (el) op = +getComputedStyle(el).opacity; if (!el || performance.now() - t0 > 30000) return end(op); requestAnimationFrame(f); })(); }));
    assert.ok(last < 0.3, `last seen at opacity ${last}`);
  }, day("clear-night", "night", { rising: true }));

  for (const [where, viewport] of [["", undefined], [" on a phone", PHONE]]) h.test(`before dawn in heat${where}: the tree stands in the middle of the foot of the screen, on no card`, async (p) => {
    await tools(p);
    await until(p, () => Z.see("tree") && Z.see("rig") && Z.see("man"), null, 30000);
    const r = await p.evaluate(() => ["tree", "rig", "man"].map((n) => { const a = Z.see(n); return { n, up: innerHeight - a.b, fixed: a.el.dataset.sfFixed !== undefined }; }));
    for (const a of r) assert.ok(a.fixed && a.up >= 0 && a.up <= 10, JSON.stringify(r));
    assert.ok(await p.evaluate(() => Math.abs(Z.see("tree").x - innerWidth / 2) < 20), "in the middle");
  }, { ...day("clear-night", "night", { rising: true, temperature: 34 }), viewport });

  h.test("dawn: standing wheat bowing in the wind, the wreath on its peg; the girl comes right up to it", async (p) => {
    await tools(p);
    await until(p, () => T.decor("peg").length === 1 && T.decor("wheat").length >= 1, null, 20000);
    const lean = await p.evaluate(() => { const i = Z.decor("wheat").querySelector("img"); return Math.round(-new DOMMatrix(getComputedStyle(i).transform).m41 / Z.S.wheat.w); });
    assert.equal(lean, 1, "the wheat bows");
    await until(p, () => { const g = Z.see("girl"), d = Z.decor("peg").getBoundingClientRect(); return g && g.x > d.right - 10 && g.x - d.right < 16; }, null, 30000);
  }, day("windy", "dawn"));

  h.test("the morning: the wreath on his hat, a straw ornament in her hand, then on his waistcoat and one in her hair", async (p) => {
    await tools(p);
    const log = await p.evaluate(async () => {
      const said = [];
      await Z.film(() => said[said.length - 1] === "both", 50000, () => {
        const him = Z.see("bandas"), her = Z.see("bandasica");
        const k = him && her && (her.sheet === "bandasicaStraw" ? "both" : `${him.sheet}${her.el.querySelector('[data-look="straw"]') ? "+straw" : ""}`);
        if (k && said[said.length - 1] !== k) said.push(k);
        return k;
      });
      return said;
    });
    assert.deepEqual(log, ["bandas", "bandasWreath", "bandasWreath+straw", "bandasBoth", "bandasBoth+straw", "both"]);
  }, day("sunny", "morning"));

  h.test("the morning in wind: he holds his hat", async (p) => {
    await tools(p);
    const { head } = await FR(p);
    assert.ok((await framesOf(p, "bandas", [head])).includes(head));
  }, day("windy", "morning"));

  h.test("the morning in rain with one row of cards: the arcade stands behind the couple", async (p) => {
    await tools(p);
    await until(p, () => Z.see("bandas") && Z.see("bandasica") && Z.see("arcade"), null, 30000);
    const r = await p.evaluate(() => { const a = Z.see("arcade"), him = Z.see("bandas"); return { in: him.x > a.l && him.x < a.r, dy: Math.abs(him.b - a.b), decor: ["table", "peg", "arcade"].filter(Z.decor).length }; });
    assert.deepEqual(r, { in: true, dy: 0, decor: 0 });
  }, { ...day("rainy", "morning"), query: ONE_ROW });

  h.test("the afternoon: the couple in front, a clear gap, then the carriage, along the foot of the screen", async (p) => {
    await tools(p);
    await until(p, () => Z.see("rig") && Z.see("rig").l > 0, null, 40000);
    const r = await p.evaluate(() => ({ him: Z.see("bandas"), her: Z.see("bandasica"), rig: Z.see("rig"), fixed: Z.see("rig").el.dataset.sfFixed !== undefined }));
    assert.ok(r.fixed && r.rig.b > 780 && r.him.b > 780, "at the foot of the screen");
    assert.ok(r.her.x > r.him.x && r.him.l - r.rig.r >= 20, `him ${r.him.l}, the horses ${r.rig.r}`);
  }, day("sunny", "afternoon"));

  h.test("the afternoon in rain: umbrellas in the walkers' hands, the hoods up", async (p) => {
    await tools(p);
    const { brolly } = await FR(p);
    await until(p, () => Z.see("rig"), null, 40000);
    const r = await p.evaluate(() => ({ rig: Z.see("rig").sheet, who: ["bandas", "bandasica"].map((n) => { const a = Z.see(n); return [a.f, !!a.el.querySelector('[data-look="umbrella"]')]; }) }));
    assert.equal(r.rig, "rigHood");
    for (const [f, u] of r.who) assert.ok(u && f >= brolly && f < brolly + 4, `${f} ${u}`);
  }, day("rainy", "afternoon"));

  for (const [where, viewport] of [["", undefined], [" on a phone", PHONE]]) h.test(`the afternoon in heat${where}: the horses rest under the tree's crown, and are gone before the couple come`, async (p) => {
    await tools(p);
    await until(p, () => Z.see("shade-rig") && Z.see("tree"), null, 30000);
    const r = await p.evaluate(() => { const g = Z.see("shade-rig"), t = Z.see("tree"); return { l: g.l + (g.r - g.l) * 0.52, r: g.r, tl: t.l, tr: t.r }; }); // the horses: the front half of the rig
    assert.ok(r.tl <= r.l && r.tr >= r.r - 24, JSON.stringify(r));
    const both = await p.evaluate(async () => { let n = 0; await Z.film((v) => v.him && v.him.l > 0, 40000, () => { const v = { him: Z.see("bandas"), rig: Z.see("shade-rig") }; if (v.him && v.rig) n++; return v; }); return n; });
    assert.equal(both, 0, "never on the road together");
    await seen(p, actor("bandas") + " [data-glint]");
  }, { ...day("sunny", "afternoon", HOT), viewport });

  // The heart, frame by frame: one loaf, between their hands, held out high,
  // lowered onto the cloth and left where the table's own is drawn.
  const LAYOUTS = [["on a card", {}], ["on a phone", { viewport: PHONE }], ["with one row of cards", { query: ONE_ROW }], ["with narrow cards", { query: NARROW }], ["in rain, the loaf under a cloth", { cfg: cfg("day", { condition: "rainy", phase: "dusk", ...DUSK }), loaf: "covered" }]];
  for (const [where, o] of LAYOUTS) h.test(`the dusk ${where}: the couple hold the loaf out and lower it onto the table; one loaf throughout, nobody receives it, nobody crosses it`, async (p) => {
    await tools(p);
    const film = await p.evaluate(() => {
      const box = (a) => a && { l: a.l, t: a.t, r: a.r, b: a.b, x: a.x }, vis = (e) => e && getComputedStyle(e).visibility !== "hidden";
      return Z.film((v, all) => all.length > 200 && v.t.state !== "empty" && !v.loaf && !v.him && !v.her, 60000, () => {
        const loaf = Z.see("loaf"), f = Z.see("table"), d = document.querySelector('[data-sf-decor="table"] [data-table]');
        if (!loaf && !window.begun) return null;
        window.begun = true;
        const t = f ? { ...box(f), state: f.el.dataset.table } : vis(d) ? { ...T.rect(d), state: d.dataset.table } : { state: "none" };
        return { loaf: box(loaf), him: box(Z.see("bandas")), her: box(Z.see("bandasica")), t, two: !!(f && vis(d)), names: [...new Set([...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((a) => a.dataset.sfActor))].sort().join() };
      });
    });
    const carried = film.filter((v) => v.loaf), set = film.filter((v) => !v.loaf);
    assert.ok(carried.length > 100 && set.length > 30, `${carried.length} frames carried, ${set.length} set down`);
    for (const v of film) {
      assert.equal(v.names, "bandas,bandasica,loaf,table", "nobody else is there");
      assert.equal(v.two, false, "one table drawn");
      assert.equal(v.t.state, v.loaf ? "empty" : o.loaf || "loaf", "one loaf: in their hands or on the table");
    }
    for (const v of set) assert.ok((!v.him || v.him.x < v.t.x - 26) && (!v.her || v.her.x > v.t.x + 26), `each stays and leaves on their own side of it: ${JSON.stringify(v)}`);
    assert.ok(set.some((v) => v.him && v.him.r < v.t.l) && set.some((v) => v.her && v.her.l > v.t.r), "they walk away");
    const rise = (v) => v.him.b - v.loaf.b; // the loaf's foot over theirs
    for (const v of carried) {
      assert.ok(v.him && v.her, "never without them");
      assert.ok(v.loaf.x - v.him.x > 20 && v.loaf.x - v.him.x < 40 && v.her.x - v.loaf.x > 20 && v.her.x - v.loaf.x < 40, `between them: ${v.him.x} ${v.loaf.x} ${v.her.x}`);
      assert.ok(Math.abs(v.him.b - v.t.b) <= 4, `the table on their ground: ${v.him.b} ${v.t.b}`);
    }
    const rises = carried.map(rise), top = Math.max(...rises), last = carried[carried.length - 1];
    assert.ok(top - rises[0] >= 16, `held out higher than it was carried: ${rises[0]} to ${top}`);
    const out = carried.filter((v) => rise(v) >= top - 1 && Math.abs(v.loaf.x - v.t.x) > 60 && carried.length);
    if (!o.viewport) assert.ok(out.length > 40, `held out clear of the table for ${out.length} frames`);
    assert.ok(top - rise(last) >= 14, `lowered: ${top} to ${rise(last)}`);
    for (let i = rises.lastIndexOf(top) + 1; i < rises.length; i++) assert.ok(rises[i] <= rises[i - 1] + 0.5, "down, never up again");
    assert.ok(Math.abs(last.loaf.t - last.t.t) <= 1 && Math.abs(last.loaf.x - last.t.x) <= 1, `on the cloth, where the table's own loaf is: ${JSON.stringify(last)}`);
  }, { ...day("partlycloudy", "dusk", DUSK), ...o });

  h.test("the dusk in wind: the cloth billows, he holds his hat once his hands are free", async (p) => {
    await tools(p);
    const { head } = await FR(p);
    const cloth = await framesOf(p, "table", [1, 2]);
    assert.ok(cloth.includes(1) && cloth.includes(2), `the cloth's frames ${cloth}`);
    assert.ok((await framesOf(p, "bandas", [head], 40000)).includes(head));
  }, day("windy", "dusk", DUSK));

  h.test("the dusk in snow and fog: snow on them and the table; in fog a steady lamp", async (p) => {
    await seen(p, actor("bandas") + ' [data-look="snow"]');
    await seen(p, actor("table") + ' [data-look="snow"]');
    await p.evaluate(() => wb.setPreview({ condition: "fog", phase: "dusk", rising: false }));
    await seen(p, '[data-sf-decor="table"] .glow', 60000);
  }, day("snowy", "dusk", { ...DUSK, temperature: -2 }));

  h.test("the evening: the bandašica takes the open place in the ring, seen once at every moment, and the ring turns", async (p) => {
    await tools(p);
    const r = await p.evaluate(async () => {
      const turned = new Set();
      let twice = 0, x = null, mid = null, gap = false, near = Infinity;
      await Z.film(() => turned.size > 20, 40000, () => {
        const lead = Z.see("bandasica"), ring = Z.see("kolo"), man = Z.see("man");
        if (Z.see("kolo-gap")) gap = true;
        if (lead && ring) twice++;
        if (lead) x = lead.x;
        if (lead && man) near = Math.min(near, Math.abs(man.x - lead.x));
        if (ring) { mid = ring.x; turned.add(ring.f); }
        return true;
      });
      return { turned: turned.size, twice, off: Math.abs(x - mid), gap, near };
    });
    assert.ok(r.turned > 20, `${r.turned} frames`);
    assert.equal(r.twice, 0, "never two of her");
    assert.ok(r.gap && r.off <= 2, `she stands in the open place: ${r.off} px off`);
    assert.ok(r.near > 40, `clear of the onlooker: ${r.near} px`);
  }, day("clear-night", "night", EVENING));

  h.test("the evening in snow: snow on the heads in the ring", async (p) => {
    await seen(p, actor("kolo") + ' [data-look="snow"]');
  }, day("snowy", "night", { ...EVENING, temperature: -2 }));

  h.test("the evening in rain: the dance is under the arcade", async (p) => {
    await until(p, () => T.decor("arcade").length === 1, null, 20000);
    await seen(p, actor("kolo"));
  }, day("rainy", "night", EVENING));

  h.test("the evening in rain with cards too narrow for it: the arcade stands behind the ring at the foot of the screen", async (p) => {
    await tools(p);
    await until(p, () => Z.see("arcade") && Z.see("kolo-gap"), null, 30000);
    const r = await p.evaluate(() => { const a = Z.see("arcade"), k = Z.see("kolo-gap"); return { in: k.l >= a.l && k.r <= a.r, dy: Math.abs(k.b - a.b) }; });
    assert.ok(r.in && r.dy <= 2, JSON.stringify(r));
  }, { ...day("rainy", "night", EVENING), query: NARROW });
});
