// Madeiro de Natal on the mock dashboard: the haul (the trunk, then the great
// root, the bell swinging, the villagers waiting), the stacking by day, the
// jug and the stool at dusk, the lighting on the evening of the 24th (the
// glow comes up slowly), the vigil, the charred piece in a storm, the small
// fire in heat, the pan of embers and the ash on the 26th, a stroll without
// cards, and the real dates with the show switched on. Also: the haul's
// order through its rest stops (warm), on a phone; a scroll while the pile is
// lit; the bell never rings on the 25th and 26th.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "madeiro-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (pv, wx) => ({ ...ON, seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 4, ...wx } });
const night = (extra) => ({ condition: "clear-night", phase: "night", rising: false, ...extra });
// Page helpers: the actors that can be seen, the frame a window shows, an
// actor's frame, a decoration's first box, the fire's frame and glow, the bell.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform), w = img.parentElement.offsetWidth || parseFloat(img.closest(".a").style.width);
    return Math.round(-m.m41 / w);
  };
  window.__actorFrame = (a) => { const m = new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform); return Math.round(-m.m41 / parseFloat(a.style.width)); };
  window.__box = (id) => T.decor(id)[0] || null;
  window.__fire = () => { const b = __box("madeiro"), fr = b && b.querySelector(".ember-f img"); return fr ? __frame(fr) : null; };
  window.__glow = () => { const b = __box("madeiro"), g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : 0; };
  window.__bell = () => { const b = __box("adro"), i = b && b.querySelector(".md-bell img"); return i ? __frame(i) : null; };
  window.__url = (name) => sfTest.season("madeiro-pt").internals.sprites()[name].url;
  window.__has = (box, name) => !!box && [...box.querySelectorAll("img")].some((i) => i.getAttribute("src") === __url(name));
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // every bell frame seen since the page helpers went in
  window.__bells = new Set();
  setInterval(() => __bells.add(__bell()), 100);
  // the index (in T.cards()) of the card a box or an actor stands on
  window.__cardAt = (el) => { const q = __rect(el), x = (q.left + q.right) / 2; return T.cards().findIndex((k) => x >= k.l && x <= k.r && Math.abs(q.bottom - k.t) < 14); };
  window.__flameAny = () => { const b = __box("madeiro"); return !!b && [...b.querySelectorAll(".ember-f img")].some((i) => { const f = __frame(i); return f >= 4 && f <= 6; }); };
  // The haul for ms: whenever the loaded cart and its haulers stand on one line (none in mid-jump), every
  // hauler is ahead of the cart and clear of it, the pusher behind it and clear of it.
  window.__haul = async (ms) => {
    const src = (a) => a.querySelector("img.st").getAttribute("src"), at = (a) => { const q = __rect(a); return { x: (q.left + q.right) / 2, b: q.bottom }; };
    const out = { n: 0, pushed: 0, bad: [] };
    for (let t = 0; t < ms; t += 100) {
      const cart = __seen("carro").find((a) => src(a) !== __url("carroVazio") && __actorFrame(a) !== 4), lads = __seen("moco").filter((a) => __actorFrame(a) !== 4);
      const hs = lads.filter((a) => src(a) === __url("puxaA") || src(a) === __url("puxaB")).map(at), pu = lads.filter((a) => src(a) === __url("empurra")).map(at);
      out.pu = Math.max(out.pu || 0, pu.length);
      if (cart && hs.length) {
        const c = at(cart), line = [...hs, ...pu].filter((q) => Math.abs(q.b - c.b) < 3);
        const h = line.filter((q) => hs.includes(q)).sort((a, b) => Math.abs(a.x - c.x) - Math.abs(b.x - c.x))[0];
        if (h) {
          const d = Math.sign(h.x - c.x) || 1;
          out.n++;
          for (const q of line) if (hs.includes(q) ? (q.x - c.x) * d < 30 : (c.x - q.x) * d < 40) out.bad.push(`${t}: ${hs.includes(q) ? "hauler" : "pusher"} ${Math.round(q.x - c.x)}`);
          if (line.some((q) => pu.includes(q))) out.pushed++;
        }
      }
      await __sleep(100);
    }
    return out;
  };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};
const flame = (f) => f >= 4 && f <= 6;

describe("Madeiro de Natal", () => {
  h.test("the 22nd, morning: the trunk comes in on the cart with two lads, the bell swings, the pile is started unlit", async (p) => {
    await install(p);
    await until(p, () => __seen("carro").length === 1 && __seen("moco").length >= 2, null, 30000);
    assert.deepEqual((await ctxOf(p)).slice(0, 2), [ID, "lead"]);
    await until(p, () => __bell() > 0, null, 30000);
    await until(p, () => __fire() === 0, null, 60000);
    assert.ok(await p.evaluate(() => __glow() < 0.1), "unlit");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the 23rd, afternoon: the great root on the cart, the villagers wait, the pile ends on its second stage", async (p) => {
    await install(p);
    await until(p, () => __seen("carro").some((a) => a.querySelector(`img[src="${__url("carroRaiz")}"]`)), null, 30000);
    await until(p, () => __seen("mulher").length + __seen("velho").length >= 1, null, 30000);
    await until(p, () => __fire() === 1, null, 90000);
    assert.ok(await p.evaluate(() => __glow() < 0.1), "unlit");
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "partlycloudy", phase: "afternoon" }), timeout: 150000 });

  h.test("the 24th, afternoon: the pile goes from its third stage to laid, unlit", async (p) => {
    await install(p);
    await until(p, () => __fire() === 2, null, 15000);
    let lit = false;
    await until(p, () => { if (__glow() > 0.1 || __fire() > 3) window.__lit = true; return __fire() === 3; }, null, 90000);
    lit = await p.evaluate(() => !!window.__lit);
    assert.equal(lit, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the 24th, dusk: the jug is set down at the church (or by the pile), the old man sits; no glow", async (p) => {
    await install(p);
    await until(p, () => __has(__box("adro"), "jarro") || __has(__box("madeiro"), "jarro"), null, 60000);
    await until(p, () => __seen("velho").some((a) => __actorFrame(a) === 8), null, 30000);
    assert.ok(await p.evaluate(() => __glow() < 0.1 && __fire() === 3), "laid, unlit");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk" }), timeout: 120000 });

  h.test("the 24th, evening, freezing: the pile is lit, flames then embers; the glow comes up slowly; the bell is still", async (p) => {
    await install(p);
    await until(p, () => __fire() === 3, null, 15000);
    const r = await p.evaluate(async () => {
      const out = { flames: false, step: 0, bell: new Set(), first: null, rise: null };
      let last = __glow();
      for (let t = 0; t < 70000; t += 100) {
        const f = __fire(), g = __glow();
        if (f >= 4 && f <= 6) out.flames = true;
        out.step = Math.max(out.step, Math.abs(g - last));
        if (g > 0.05 && out.first == null) out.first = t;
        if (g > 0.9 && out.rise == null) out.rise = t;
        last = g;
        out.bell.add(__bell());
        if (f === 7 && out.flames) break;
        await __sleep(100);
      }
      return { ...out, bell: [...out.bell], end: __fire() };
    });
    assert.ok(r.flames, "a flame frame shows");
    assert.equal(r.end, 7, "then the embers");
    assert.ok(r.step <= 0.2, `glow step ${r.step}`);
    assert.ok(r.rise - r.first >= 2000, `glow rise ${r.first} → ${r.rise}`);
    assert.ok(r.bell.every((f) => f === 0 || f === null), `bell ${r.bell}`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night({ temperature: -2 })), timeout: 120000 });

  h.test("the 25th, small hours: the child asleep in the blanket, the old man seated, the fire lit", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 1]);
    await until(p, () => __fire() === 7 && __glow() > 0.5, null, 15000);
    await until(p, () => __seen("crianca").some((a) => __actorFrame(a) === 10) && __seen("velho").some((a) => __actorFrame(a) === 8), null, 60000);
    assert.ok(await p.evaluate(() => [...__bells].every((f) => f === 0 || f === null)), "the bell is still");
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, night({ rising: true, temperature: -6 })), timeout: 90000 });

  h.test("the 25th, storm: no flames ever; a charred piece is stood on another card", async (p) => {
    await install(p);
    await until(p, () => __fire() === 7, null, 15000);
    const r = await p.evaluate(async () => {
      let flames = false;
      for (let t = 0; t < 90000; t += 150) {
        const f = __fire();
        if (f >= 4 && f <= 6) flames = true;
        const t = T.decor("ticoes")[0], fire = __box("madeiro");
        if (t && fire) return { flames, other: __cardAt(t) >= 0 && __cardAt(t) !== __cardAt(fire), bells: [...__bells] };
        await __sleep(150);
      }
      return { flames, other: null };
    });
    assert.equal(r.flames, false);
    assert.equal(r.other, true, "a ticoes spot, not on the fire's card");
    assert.ok(r.bells.every((f) => f === 0 || f === null), `bell ${r.bells}`);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "lightning-rainy", phase: "afternoon", temperature: 8 }), timeout: 120000 });

  h.test("the 24th, storm: no charred piece", async (p) => {
    await install(p);
    await until(p, () => __seen("moco").length >= 1, null, 30000);
    const hit = await p.evaluate(async () => { for (let t = 0; t < 30000; t += 200) { if (__box("ticoes")) return true; await __sleep(200); } return false; });
    assert.equal(hit, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon", temperature: 6 }), timeout: 90000 });

  h.test("the 25th in heat: a smaller fire", async (p) => {
    await install(p);
    await until(p, () => !!__box("madeiro"), null, 15000);
    assert.match(await p.evaluate(() => __box("madeiro").querySelector(".ember-w").style.transform), /scale\(0\.(7|525)\)/);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "sunny", phase: "afternoon", temperature: 32 }), timeout: 60000 });

  h.test("the 26th, morning: the pan of embers carried home, a charred piece kept, the fire burning down", async (p) => {
    await install(p);
    assert.deepEqual((await ctxOf(p)).slice(0, 2), [ID, "after"]);
    await until(p, () => __fire() === 9, null, 15000);
    await until(p, () => __seen("mulher").some((a) => { const v = a.querySelector('[data-look="vasilha"] img'); return v && __frame(v) === 1; }), null, 60000);
    await until(p, () => !!__box("ticoes"), null, 60000);
    assert.ok(await p.evaluate(() => [...__bells].every((f) => f === 0 || f === null)), "the bell is still");
  }, { mode: "window", cfg: cfg(`${ID}:after`, { condition: "sunny", phase: "morning", rising: true }), timeout: 150000 });

  h.test("the 26th, evening: ash, no glow, no jug", async (p) => {
    await install(p);
    await until(p, () => __fire() === 10, null, 15000);
    assert.ok(await p.evaluate(() => __glow() < 0.1 && !__has(__box("madeiro"), "jarro") && !__has(__box("adro"), "jarro")));
  }, { mode: "window", cfg: cfg(`${ID}:after`, night()), timeout: 60000 });

  h.test("the 22nd, warm, wide cards: through its rest stops the haulers stay ahead of the cart and the pusher behind it, clear of it", async (p) => {
    await install(p);
    await until(p, () => __seen("carro").length === 1, null, 30000);
    const r = await p.evaluate(() => __haul(45000));
    assert.ok(r.n >= 20 && r.pushed >= 5, `seen ${r.n}, with the pusher ${r.pushed} (${r.pu})`);
    assert.deepEqual(r.bad.slice(0, 5), []);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", rising: true, temperature: 27 }), query: { sections: "2", cols: "1" }, viewport: { width: 600, height: 800 }, timeout: 110000 });

  h.test("the 24th, evening: a scroll while the pile is catching leaves it on embers, not on flames", async (p) => {
    await install(p);
    await until(p, () => __flameAny(), null, 60000);
    const r = await p.evaluate(async () => {
      const t0 = performance.now();
      await T.scrollBy(120);
      await __sleep(400);
      await T.scrollBy(-120);
      await T.until(() => T.capOpacity() > 0.99 && __box("madeiro"), 10000);
      const back = performance.now();
      await T.until(() => __fire() === 7 && !__flameAny(), 10000);
      const embers = performance.now() - t0;
      let flame = false;
      for (let t = 0; t < 3000; t += 100) { flame = flame || __flameAny(); await __sleep(100); }
      return { embers, flame, back: back - t0 };
    });
    assert.ok(r.embers < 8000, `embers ${Math.round(r.embers)} ms after the scroll`);
    assert.equal(r.flame, false, "no flame frame afterwards");
  }, { mode: "window", cfg: cfg(`${ID}:day`, night({ temperature: -2 })), timeout: 90000 });

  h.test("a phone, the 23rd: the haul keeps its order on a narrow card; the church does not stand in the pile", async (p) => {
    await install(p);
    await until(p, () => __seen("carro").length === 1, null, 30000);
    const r = await p.evaluate(() => __haul(25000));
    assert.ok(r.n >= 10, `seen ${r.n}`);
    assert.deepEqual(r.bad.slice(0, 5), []);
    const o = await p.evaluate(() => { const a = __box("adro"), f = __box("madeiro"); if (!a || !f) return null; const q = __rect(a), w = __rect(f); return q.right <= w.left + 18 || w.right - 18 <= q.left; });
    assert.notEqual(o, false, "the church clear of the pile");
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:lead:1`, { condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("no cards: they stroll along the bottom; no pile, no church", async (p) => {
    await install(p);
    await until(p, () => __seen("moco").length + __seen("crianca").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => !!__box("madeiro") || !!__box("adro")), false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  for (const [date, want] of [["2027-12-22", ["lead"]], ["2027-12-24", ["day", 0]], ["2027-12-25", ["day", 1]], ["2027-12-26", ["after"]]]) h.test(`on its real dates, switched on: ${date}`, async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "madeiro-pt"); }, null, 15000);
    const [, part, i] = await ctxOf(p);
    assert.deepEqual(want.length === 1 ? [part] : [part, i], want);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("27 December 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "madeiro-pt") || document.querySelector('#skyfolk-show [data-sf-actor="moco"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-27", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
