// Festa dos Rapazes on the mock dashboard: one test for each time of day,
// the standing places and paths round the house and the embers, rain, no
// cards and a phone.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "festa-dos-rapazes-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 9, condition: "sunny", ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__actorFrame = (a) => { const m = new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform); return Math.round(-m.m41 / parseFloat(a.style.width)); };
  window.__things = (id) => [...document.querySelectorAll(`[data-sf-decor="${id}"]`)].length ? T.decor(id) : [];
  // the bells at each landing (.fd-clang, put on the lad): where each lad was
  window.__clangs = new Map();
  new MutationObserver((ms) => {
    for (const m of ms) for (const n of m.addedNodes) {
      const a = n.classList && n.classList.contains("fd-clang") && n.closest("[data-sf-actor]");
      if (!a) continue;
      const r = __rect(a), xs = __clangs.get(a) || [];
      xs.push(Math.round((r.left + r.right) / 2));
      __clangs.set(a, xs);
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
  // a leap: one lad landing n times, each 20 px or more further the same way
  window.__leapt = (n) => [...__clangs.values()].some((xs) => {
    let run = 1, dir = 0;
    for (let i = 1; i < xs.length; i++) {
      const d = xs[i] - xs[i - 1], s = Math.sign(d);
      if (Math.abs(d) >= 20 && (run === 1 || s === dir)) { run++; dir = s; } else { run = 1; dir = 0; }
      if (run >= n) return true;
    }
    return run >= n;
  });
  // the frames the house boxes show now
  window.__houseFrames = () => [...document.querySelectorAll('[data-sf-decor="portas"] .db img')].map((i) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / i.parentElement.offsetWidth));
});
const LEAPT = () => __leapt(2);
// Watch one scene for ms: every frame, no figure on a card top is over the
// thing (the decoration `id`'s boxes, or with no cards the thing along the
// bottom of the screen, `prop`, and then over it in the air too), no two
// figures stand on each other, and nobody on a neighbour's ground or in the
// air over it comes within 42 px (centre to centre) of the neighbour. → the faults, and how many frames had a
// figure.
const watch = (p, id, ms, prop) => p.evaluate(async ([id, ms, prop]) => {
  const faults = [], t0 = performance.now();
  let frames = 0;
  while (performance.now() - t0 < ms) {
    await new Promise((r) => requestAnimationFrame(r));
    const things = prop ? [...document.querySelectorAll(`#skyfolk-show [data-fd-prop="${prop}"]`)].map((e) => __rect(e))
      : [...document.querySelectorAll(`[data-sf-decor="${id}"] .db`)].map((e) => __rect(e));
    const who = ["careto", "vara", "gaiteiro", "vizinho"].flatMap((n) => __seen(n).map((a) => ({ n, r: __rect(a) })));
    if (who.length) frames++;
    for (const { r } of who) for (const t of things) {
      // on the thing's card top (not in the air above it); along the bottom of the screen not over it at all
      if ((prop || Math.abs(r.bottom - t.bottom) < 8) && Math.min(r.right, t.right) - Math.max(r.left, t.left) > 0) faults.push(["thing", Math.round(r.left), Math.round(t.left)]);
    }
    for (let i = 0; i < who.length; i++) for (let j = i + 1; j < who.length; j++) {
      const a = who[i].r, b = who[j].r, apart = Math.abs((a.left + a.right - b.left - b.right) / 2);
      if (Math.abs(a.bottom - b.bottom) < 4 && apart < 24) faults.push(["pair", Math.round(a.left), Math.round(b.left)]);
      // on the neighbour's ground, or in the air above it (a bound)
      const [nb, o] = who[i].n === "vizinho" ? [a, b] : [b, a];
      if ((who[i].n === "vizinho" || who[j].n === "vizinho") && o.bottom <= nb.bottom + 4 && o.bottom >= nb.bottom - 34 && apart < 42) faults.push(["neighbour", who[i].n, Math.round(a.left), who[j].n, Math.round(b.left)]);
    }
    if (faults.length > 3) break;
  }
  return { faults: faults.slice(0, 4), frames };
}, [id, ms, prop]);

describe("Festa dos Rapazes", () => {
  h.test("morning: a leap, the house, the piper, the pole and the lads; a gift goes onto the pole; the door opens with the window dark; nobody on the house or on each other", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length > 0, null, 20000);
    const seen = watch(p, "portas", 14000);
    await until(p, LEAPT, null, 30000);
    await until(p, () => __seen("gaiteiro").length > 0 && __seen("vara").length > 0, null, 30000);
    const bare = await p.evaluate(() => __seen("vara")[0].querySelector("img.st").src);
    await until(p, () => !!document.querySelector('[data-fd="gift"]'), null, 30000);
    // the door is open; on a dry morning the window and the lamp stay dark
    assert.deepEqual([...new Set(await p.evaluate(() => __houseFrames()))].filter((f) => ![0, 5, 6].includes(f)), []);
    assert.ok((await p.evaluate(() => __houseFrames())).some((f) => f === 5 || f === 6), "a door is open");
    await until(p, (src) => __seen("vara").some((a) => a.querySelector("img.st").src !== src), bare, 15000);
    const r = await seen;
    assert.ok(r.frames > 0);
    assert.deepEqual(r.faults, []);
  }, { mode: "window", cfg: cfg({ phase: "morning" }), timeout: 90000 });

  h.test("small hours: two lads arrive by the house and put the masks on, then the piper", async (p) => {
    await install(p);
    await until(p, () => __seen("careto").length === 2, null, 30000);
    const first = await p.evaluate(() => __seen("careto").map((a) => a.querySelector("img.st").src));
    assert.equal(await p.evaluate(() => __seen("gaiteiro").length), 0, "the piper is not there yet");
    await until(p, (s) => __seen("careto").every((a, i) => a.querySelector("img.st").src !== s[i]), first, 30000);
    await until(p, () => __seen("gaiteiro").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }), timeout: 90000 });

  h.test("small hours: once the masks are on, the next repeat brings the lads masked, after a trial leap", async (p) => {
    await install(p);
    await until(p, () => __seen("careto").length === 2, null, 30000);
    const bare = await p.evaluate(() => __seen("careto")[0].querySelector("img.st").src);
    await until(p, (b) => __seen("careto").length === 2 && __seen("careto").every((a) => a.querySelector("img.st").src !== b), bare, 30000);
    // the first repeat ends: everyone gone
    await until(p, () => __seen("careto").length === 0 && __seen("gaiteiro").length === 0, null, 40000);
    await p.evaluate(() => __clangs.clear());
    await until(p, LEAPT, null, 40000);
    await until(p, () => __seen("careto").length >= 2, null, 30000);
    const faces = await p.evaluate(() => __seen("careto").map((a) => a.querySelector("img.st").src));
    assert.ok(!faces.includes(bare), "nobody comes back bare-faced");
    await until(p, () => __seen("gaiteiro").length === 1, null, 30000);
    assert.equal(await p.evaluate((b) => __seen("careto").filter((a) => a.querySelector("img.st").src === b).length, bare), 0);
  }, { mode: "window", cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }), timeout: 150000 });

  h.test("dawn: a leap, then the piper leads out with the pole", async (p) => {
    await install(p);
    await until(p, LEAPT, null, 30000);
    await until(p, () => __seen("gaiteiro").length === 1 && __seen("vara").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "dawn" }), timeout: 60000 });

  h.test("morning with the pole full: the neighbour still hands something to the pole, which keeps its gifts", async (p) => {
    await install(p);
    await until(p, () => !!(sfTest.SHOW && sfTest.SHOW.run && sfTest.SHOW.run.owner), null, 20000);
    const full3 = () => { const r = sfTest.SHOW.run; r.owner.fdDate = { day: r.day, st: { gifts: 3 } }; };
    await p.evaluate(full3);
    // a round that starts after this reads the full pole
    await until(p, () => __seen("vara").length === 1, null, 40000);
    await until(p, () => __seen("vara").length === 0, null, 40000);
    await p.evaluate(full3);
    await until(p, () => __seen("vara").length === 1, null, 40000);
    const full = await p.evaluate(() => __seen("vara")[0].querySelector("img.st").src);
    await until(p, () => !!document.querySelector('[data-fd="gift"]'), null, 30000);
    await until(p, () => !document.querySelector('[data-fd="gift"]'), null, 10000);
    assert.equal(await p.evaluate(() => __seen("vara")[0].querySelector("img.st").src), full);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.owner.fdDate.st.gifts), 3);
  }, { mode: "window", cfg: cfg({ phase: "morning" }), timeout: 180000 });

  h.test("afternoon: the leap, two neighbours, a lad raises an arm; nobody on the house or on each other", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length > 0, null, 20000);
    const seen = watch(p, "portas", 14000);
    await until(p, LEAPT, null, 30000);
    await until(p, () => __seen("vizinho").length === 2, null, 30000);
    await until(p, () => [...__seen("careto")].some((a) => __actorFrame(a) === 7), null, 30000);
    assert.deepEqual((await seen).faults, []);
  }, { mode: "window", cfg: cfg({ phase: "afternoon" }), timeout: 90000 });

  h.test("dusk: the embers, no house; a leap, then the piper comes; nobody on the embers or on each other", async (p) => {
    await install(p);
    await until(p, () => T.decor("lume").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("portas").length), 0);
    const seen = watch(p, "lume", 12000);
    await until(p, LEAPT, null, 30000);
    await until(p, () => __seen("gaiteiro").length === 1 && __seen("vizinho").length === 1, null, 30000);
    assert.deepEqual((await seen).faults, []);
  }, { mode: "window", cfg: cfg({ phase: "dusk", condition: "cloudy" }), timeout: 90000 });

  h.test("evening: a lad leaps, figures stand clear of the embers while the piper plays, the glow inside its box", async (p) => {
    await install(p);
    await until(p, () => __seen("gaiteiro").length === 1 && __seen("vizinho").length === 2, null, 30000);
    const gap = await p.evaluate(() => {
      const f = __rect(document.querySelector('[data-sf-decor="lume"] .db > div:not(.glow)'));
      return Math.min(...["careto", "vara", "gaiteiro", "vizinho"].flatMap((n) => __seen(n)).map((a) => __rect(a)).filter((r) => Math.abs(r.bottom - f.bottom) < 8).map((r) => Math.max(f.left - r.right, r.left - f.right)));
    });
    assert.ok(gap >= 32, `${gap}`);
    // the glow is inside its decoration box
    const out = await p.evaluate(() => {
      const b = __rect(document.querySelector('[data-sf-decor="lume"] .db')), g = __rect(document.querySelector('[data-sf-decor="lume"] .db .glow'));
      return [b.top - g.top, g.left - b.left < 0 ? b.left - g.left : 0, g.right - b.right].map(Math.round);
    });
    assert.ok(out.every((v) => v <= 0), `the glow out of its box: ${out}`);
    await until(p, LEAPT, null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }), timeout: 90000 });

  h.test("rain: the neighbours under umbrellas, the lads without", async (p) => {
    await install(p);
    await until(p, () => __seen("vizinho").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-actor="careto"] [data-look="umbrella"]').length), 0);
  }, { mode: "window", cfg: cfg({ phase: "afternoon", condition: "rainy" }), timeout: 60000 });

  h.test("no cards: the house and the lads along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-fd-prop="house"]'), null, 20000);
    await until(p, () => __seen("gaiteiro").length === 1 && __seen("careto").length > 0, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("portas").length), 0);
  }, { mode: "window", cfg: cfg({ phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("no cards in the evening: along the bottom of the screen nobody walks or leaps over the embers or comes near a neighbour", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-fd-prop="fire"]'), null, 20000);
    const seen = watch(p, "lume", 26000, "fire");
    await until(p, () => __seen("vizinho").length === 2, null, 30000);
    await until(p, LEAPT, null, 30000);
    const r = await seen;
    assert.ok(r.frames > 0);
    assert.deepEqual(r.faults, []);
    assert.equal(await p.evaluate(() => T.decor("lume").length), 0);
  }, { mode: "window", cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  for (const [when, wx, prop, id] of [["morning", { phase: "morning" }, "house", "portas"], ["evening", { phase: "night", rising: false, condition: "clear-night" }, "fire", "lume"]]) {
    h.test(`one row of wide cards right under the strip, ${when}: the ${prop} once, along the bottom of the screen with the figures`, async (p) => {
      await install(p);
      await until(p, (pr) => !!document.querySelector(`#skyfolk-show [data-fd-prop="${pr}"]`) && __seen("gaiteiro").length === 1, prop, 40000);
      for (let i = 0; i < 10; i++) {
        const n = await p.evaluate(([pr, id]) => [document.querySelectorAll(`#skyfolk-show [data-fd-prop="${pr}"]`).length, document.querySelectorAll(`[data-sf-decor="${id}"] .db`).length], [prop, id]);
        assert.ok(n[0] <= 1 && n[1] === 0, `${prop}s along the bottom, on the cards: ${n}`);
        await p.waitForTimeout(500);
      }
    }, { mode: "window", cfg: cfg(wx), query: { sections: "4", tiles: "1", cols: "1", stack: "0" }, timeout: 90000 });
  }

  h.test("cards side by side in the evening: the leap's run and its way off pass over neither the embers nor anyone standing there", async (p) => {
    await install(p);
    await until(p, () => T.decor("lume").length === 1, null, 20000);
    const r = await p.evaluate(async () => {
      const faults = [], t0 = performance.now();
      while (performance.now() - t0 < 30000 && faults.length < 4) {
        await new Promise((q) => requestAnimationFrame(q));
        const f = __rect(document.querySelector('[data-sf-decor="lume"] .db'));
        const all = ["careto", "vara", "gaiteiro", "vizinho"].flatMap((n) => __seen(n).map((a) => ({ n, r: __rect(a) })));
        const standing = all.filter((m) => Math.abs(m.r.bottom - f.bottom) < 8);
        for (const m of all.filter((x) => x.n === "careto" && !standing.includes(x))) {
          const cx = (m.r.left + m.r.right) / 2;
          if (m.r.right > f.left && m.r.left < f.right && m.r.bottom > f.top - 60 && m.r.top < f.bottom) faults.push(["over the embers", Math.round(cx)]);
          for (const o of standing) if (Math.abs(cx - (o.r.left + o.r.right) / 2) < 42 && m.r.bottom > o.r.top - 20 && m.r.top < o.r.bottom) faults.push(["near", o.n, Math.round(cx)]);
        }
      }
      return { faults, leapt: __leapt(2) };
    });
    assert.deepEqual(r.faults, []);
    assert.ok(r.leapt, "a lad leapt");
  }, { mode: "window", cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }), query: { sections: "4", tiles: "3", cols: "1", stack: "0" }, timeout: 90000 });

  h.test("a 390 px phone: the round on a card top, nobody on the house", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length > 0, null, 20000);
    const seen = watch(p, "portas", 14000);
    await until(p, () => __seen("gaiteiro").length === 1, null, 30000);
    assert.deepEqual((await seen).faults, []);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ phase: "morning" }), timeout: 90000 });

  const HOME = { mode: "window", viewport: PHONE, query: { demo: "home" } };
  for (const [when, condition] of [["a clear evening", "clear-night"], ["a storm in the evening", "lightning-rainy"]]) {
    h.test(`a 390 px phone, ${when}: the group round the embers stands on no card's name or value`, async (p) => {
      await install(p);
      const neighbours = condition === "clear-night" ? 2 : 0;
      await until(p, (n) => __seen("gaiteiro").length === 1 && __seen("careto").length > 0 && __seen("vizinho").length === n, neighbours, 40000);
      await p.waitForTimeout(900);
      const hid = await p.evaluate(() => {
        const texts = [], walk = (n) => { for (const k of n.childNodes) { if (k.nodeType === 3 && k.data.trim()) { const g = document.createRange(); g.selectNodeContents(k); for (const r of g.getClientRects()) if (r.width > 1) texts.push([k.data.trim(), r]); } else if (k.nodeType === 1 && !/^(style|script)$/i.test(k.tagName) && !/^skyfolk-/.test(k.id)) { if (k.shadowRoot) walk(k.shadowRoot); walk(k); } } };
        walk(document.body);
        const floor = __rect(document.querySelector('[data-sf-decor="lume"] .db')).bottom, out = [];
        const standing = ["careto", "vara", "gaiteiro", "vizinho"].flatMap((n) => __seen(n).map((a) => [n, __rect(a)])).filter(([, r]) => Math.abs(r.bottom - floor) < 8);
        for (const [n, q] of standing) for (const [t, r] of texts) if (Math.min(q.right, r.right) > Math.max(q.left, r.left) && Math.min(q.bottom, r.bottom) > Math.max(q.top, r.top)) out.push(`${n} on ${t}`);
        return { standing: standing.length, texts: texts.length, out };
      });
      assert.ok(hid.standing >= neighbours + 2 && hid.texts > 5, JSON.stringify(hid));
      assert.deepEqual(hid.out, []);
    }, { ...HOME, cfg: cfg({ phase: "night", rising: false, condition }), timeout: 90000 });
  }

  h.test("a 390 px phone, small hours: each mask is seen in the hand, then before the chin, then on the face", async (p) => {
    await install(p);
    await until(p, () => __seen("careto").length === 2, null, 40000);
    const looks = await p.evaluate(async () => {
      const lads = __seen("careto"), seen = lads.map(() => []), t0 = performance.now();
      while (performance.now() - t0 < 20000 && !__seen("gaiteiro").length) {
        lads.forEach((a, i) => { const src = a.querySelector("img.st").src; if (seen[i].at(-1) !== src) seen[i].push(src); });
        await new Promise((r) => requestAnimationFrame(r));
      }
      return seen.map((list) => ({ steps: list.length, different: new Set(list).size }));
    });
    assert.deepEqual(looks, [{ steps: 3, different: 3 }, { steps: 3, different: 3 }]);
  }, { ...HOME, cfg: cfg({ phase: "night", rising: true, condition: "clear-night" }), timeout: 90000 });

  h.test("a 390 px phone, morning: the door opens and shuts by a short fade, every house steady", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length > 0, null, 20000);
    const fades = await p.evaluate(async () => {
      const seen = { open: 0, shut: 0, pale: 0 }, t0 = performance.now();
      while (performance.now() - t0 < 45000 && !(seen.open > 2 && seen.shut > 2)) {
        await new Promise((r) => requestAnimationFrame(r));
        // two pictures of one house on the same spot: the old one on top, fading away
        const boxes = [...document.querySelectorAll('[data-sf-decor="portas"] .db')], frames = __houseFrames();
        const spot = (b) => `${b.style.left} ${b.style.top}`, full = new Set(boxes.filter((b) => +getComputedStyle(b).opacity === 1).map(spot));
        if (seen.open + seen.shut && boxes.some((b) => !full.has(spot(b)))) seen.pale++;
        boxes.forEach((b, i) => boxes.slice(i + 1).forEach((n, j) => {
          const o = +getComputedStyle(n).opacity, now = frames[i], was = frames[i + 1 + j];
          if (b.style.left === n.style.left && b.style.top === n.style.top && o > 0 && o < 1) {
            if (was < 5 && now >= 5) seen.open++;
            if (was >= 5 && now < 5) seen.shut++;
          }
        }));
      }
      return seen;
    });
    assert.ok(fades.open > 2 && fades.shut > 2, JSON.stringify(fades));
    assert.equal(fades.pale, 0, "a house see-through while a door moves");
  }, { ...HOME, cfg: cfg({ phase: "morning" }), timeout: 90000 });
});
