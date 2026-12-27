// Sâmbra oilor on the mock dashboard: the fold going up with the flock behind
// the shepherd (lead-up), the fire lit at dusk on the eve, the gate tried by
// day, the measuring at dawn (the pail fills, the tally gains a notch), the
// hood in rain, the meal with the fiddler, the climb with the biggest flock,
// the mountain pasture, the walk when no card is wide enough for the fold and
// along the bottom without cards, and the real dates. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sambra-oilor-ro";
const SUNNY = { condition: "sunny", phase: "morning", temperature: 14 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 14, ...wx } });
// Painted widths (art px + the outline, at scale 2).
const W = { strunga: 72, fire: 26, pail: 18, raboj: 12, spread: 36, ceteras: 30 };
// Page helpers: the actors that can be seen (shown, on the screen); the frame
// a picture of the fold shows now (its running transform, loops included).
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (cls, fw, id = "stana") => {
    const b = T.decor(id)[0], img = b && b.querySelector(`.${cls} img`);
    if (!img) return null;
    const t = getComputedStyle(img).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : null;
    return m ? Math.round(-m.m41 / fw) + 0 : 0;
  };
  window.__most = async (names, ms) => {
    let n = 0;
    const t0 = performance.now();
    while (performance.now() - t0 < ms) { n = Math.max(n, names.reduce((s, k) => s + __seen(k).length, 0)); await new Promise((r) => setTimeout(r, 100)); }
    return n;
  };
});

// Every frame from now on: the fold's parts (how opaque, where).
const record = (p) => p.evaluate(() => {
  window.__log = [];
  const tick = () => {
    const b = T.decor("stana")[0], o = {};
    for (const c of ["bc", "hn", "cr", "s0", "sd", "dg"]) {
      const el = b && b.querySelector(`.${c}`);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      o[c] = { op: +getComputedStyle(el).opacity, x: el.style.left, l: r.left, r: r.right };
    }
    window.__log.push(o);
    requestAnimationFrame(tick);
  };
  tick();
});
// Cuts of one part in the log: it moved or left while it could still be seen.
const cuts = (p, name) => p.evaluate((c) => window.__log.reduce((n, o, k, log) => {
  const a = k && log[k - 1][c], b = o[c];
  return n + (a && a.op > 0.2 && (!b || b.x !== a.x) ? 1 : 0);
}, 0), name);
const phone = (part, wx) => ({ mode: "window", cfg: cfg(`${ID}:${part}`, wx), query: { demo: "home" }, viewport: PHONE, timeout: 150000 });

// Every frame from now on: the least opaque of the sheep and how many there
// are, over all boxes of a decoration; in the fold also how far the ram and
// the shepherd overlap, and how far he reaches over the fire's left edge.
const flock = (p, id) => p.evaluate((id) => {
  window.__flock = [];
  const tick = () => {
    const all = T.decor(id), sheep = all.flatMap((b) => [...b.querySelectorAll('[class^="s"]:not(.sd), [class^="lb"]')]);
    const bc = all[0] && all[0].querySelector(".bc"), r = (c) => { const e = all[0] && all[0].querySelector(c); return e && e.getBoundingClientRect(); };
    const me = r(".bc"), ram = r(".s0"), fire = r(".fi");
    window.__flock.push({ n: sheep.length, op: Math.min(1, ...sheep.map((e) => +getComputedStyle(e).opacity)),
      ram: me && ram ? Math.min(me.right, ram.right) - Math.max(me.left, ram.left) : 0,
      fire: me && fire ? me.right - fire.left : null, pet: !!bc && /scaleX\(-1\)/.test(bc.firstChild.style.transform) });
    requestAnimationFrame(tick);
  };
  tick();
}, id);
// The sheep from their first full drawing on: the least opaque and the fewest.
const steady = (p) => p.evaluate(() => {
  const log = window.__flock, most = Math.max(...log.map((o) => o.n)), a = log.findIndex((o) => o.n === most && o.op > 0.99);
  return { op: Math.min(...log.slice(a).map((o) => o.op)), lost: most - Math.min(...log.slice(a).map((o) => o.n)) };
});

describe("Sâmbra oilor", () => {
  h.test("lead-up day 1: the fold on a card; the shepherd walks with sheep behind him; the rail fills the fence in", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    assert.equal(await p.evaluate((w) => __frame("fe", w), W.strunga), 0, "two posts and a rail");
    await until(p, () => __seen("baci").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    assert.ok(await p.evaluate(() => __most(["ewe", "lamb"], 12000)) >= 2, "at least two sheep behind him");
    await until(p, (w) => __frame("fe", w) === 1, W.strunga, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("the eve at dusk: the fire is lit and glows; by day it stays laid without a glow", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    await until(p, (w) => __frame("fi", w) >= 2, W.fire, 60000);
    await until(p, () => { const g = T.decor("stana")[0].querySelector(".gl"); return g && +getComputedStyle(g).opacity > 0.5; }, null, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("the eve by day: a ewe tries the gap and comes back; the shepherd kneels beside her, clear of the fire and the dog", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    // he kneels facing the ewe (mirrored) only for the petting
    await until(p, () => { const b = T.decor("stana")[0].querySelector(".bc"); return b && /scaleX\(-1\)/.test(b.firstChild.style.transform); }, null, 70000);
    const r = await p.evaluate(() => {
      const box = T.decor("stana")[0], q = (c) => box.querySelector(`.${c}`), x = (e) => e && e.getBoundingClientRect();
      const bc = q("bc"), fi = x(q("fi")), dg = x(q("dg")), b = x(bc);
      return { left: bc.style.left, clearFire: b.left >= fi.right, clearDog: !dg || b.left >= dg.right };
    });
    assert.match(r.left, /^-?\d+px$/, "a real place");
    assert.deepEqual([r.clearFire, r.clearDog], [true, true]);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 100000 });

  h.test("the eve in the morning: the fire laid, no glow", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    const r = await p.evaluate(async (w) => {
      let lit = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 12000) {
        const g = T.decor("stana")[0] && T.decor("stana")[0].querySelector(".gl");
        if ((g && +getComputedStyle(g).opacity > 0.1) || __frame("fi", w) !== 0) lit++;
        await new Promise((res) => setTimeout(res, 200));
      }
      return lit;
    }, W.fire);
    assert.equal(r, 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 60000 });

  h.test("the day at dawn: the shepherd brings the flock; the pail fills and the tally gains a notch", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    const t0 = await p.evaluate((w) => __frame("rb", w), W.raboj);
    assert.ok(t0 >= 0 && t0 <= 4, `tally starts at ${t0}`);
    await until(p, () => __seen("baci").length === 1, null, 30000);
    await until(p, (w) => __frame("p0", w) >= 1, W.pail, 60000);
    await until(p, ([w, n]) => __frame("rb", w) === n + 1, [W.raboj, t0], 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn" }), timeout: 120000 });

  h.test("the day in rain: the shepherd wears his hood, never an umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("baci").length === 1, null, 30000);
    const r = await p.evaluate(async () => {
      let umbrella = 0, hood = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 6000) {
        for (const a of __seen("baci")) { if (a.querySelector('[data-look="umbrella"]')) umbrella++; if (a.querySelector('[data-look="hood"]')) hood++; }
        await new Promise((res) => setTimeout(res, 100));
      }
      return { umbrella, hood };
    });
    assert.equal(r.umbrella, 0);
    assert.ok(r.hood > 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "dawn" }), timeout: 90000 });

  h.test("the day's meal (first at dusk): the woman lays the towel, the fiddler on a card plays", async (p) => {
    await install(p);
    await until(p, () => T.decor("ceteras").length === 1 && T.decor("stana")[0] && T.decor("stana")[0].querySelector(".wo"), null, 20000);
    await until(p, (w) => __frame("sd", w) >= 1, W.spread, 15000);
    const bows = await p.evaluate(async (w) => {
      const seen = new Set();
      for (let k = 0; k < 30; k++) { seen.add(__frame("ct", w, "ceteras")); await new Promise((r) => setTimeout(r, 100)); }
      return seen.size;
    }, W.ceteras);
    assert.ok(bows >= 2, `the bow moves (${bows} frames)`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dusk" }), timeout: 60000 });

  h.test("the day in a storm: no meal, no fiddler", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    const r = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 20000) { n += T.decor("ceteras").length; await new Promise((res) => setTimeout(res, 200)); }
      return n;
    });
    assert.equal(r, 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("afterglow day 1: the gate open; the biggest flock climbs away behind the shepherd", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    assert.equal(await p.evaluate((w) => __frame("fe", w), W.strunga), 3, "the gate open");
    assert.equal(await p.evaluate((w) => __frame("rb", w), W.raboj), 5, "the full tally");
    await until(p, () => __seen("baci").length === 1, null, 20000);
    assert.ok(await p.evaluate(() => __most(["ram", "ewe", "lamb", "dog"], 14000)) >= 4, "at least four animals behind him at once");
  }, { mode: "window", cfg: cfg(`${ID}:after`), timeout: 90000 });

  h.test("afterglow day 2: the pasture on two or more cards; the dog makes its round", async (p) => {
    await install(p);
    await until(p, () => T.decor("pasune").length >= 2, null, 15000);
    await until(p, () => __seen("dog").length === 1, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`), timeout: 90000 });

  for (const [what, wx] of [["the meal's turn", { condition: "sunny", phase: "dusk" }], ["exceptional weather", { condition: "exceptional", phase: "afternoon" }]]) {
    h.test(`no card wide enough for the fold (${what}): no fold, the shepherd and the flock walk the narrow cards`, async (p) => {
      await install(p);
      await until(p, () => __seen("baci").length === 1, null, 20000);
      assert.equal(await p.evaluate(() => T.decor("stana").length), 0);
      assert.ok(await p.evaluate(() => T.cards().every((c) => c.r - c.l < 280)), "the narrow tiles only");
    }, { mode: "window", cfg: cfg(`${ID}:day`, wx), query: { stack: "0" }, timeout: 60000 });
  }

  h.test("no cards: the shepherd and the flock stroll along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("baci").length === 1, null, 20000);
    await until(p, () => __seen("ewe").length >= 1, null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("phone, the change of sequence in snow: the measuring group fades out, the meal fades in; no cut", async (p) => {
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    await record(p);
    await until(p, () => T.decor("stana")[0].querySelector(".sd"), null, 90000);
    await p.waitForTimeout(800);
    for (const c of ["bc", "sd", "dg"]) assert.equal(await cuts(p, c), 0, c);
  }, phone("day", { condition: "snowy", phase: "morning", temperature: -2 }));

  h.test("phone, the fold going up: the shepherd goes from the rail to the pails without a cut", async (p) => {
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    await record(p);
    await until(p, () => new Set(window.__log.filter((o) => o.bc && o.bc.op > 0.9).map((o) => o.bc.x)).size >= 2, null, 70000);
    assert.equal(await cuts(p, "bc"), 0);
  }, phone("lead", SUNNY));

  h.test("phone, dawn: the horn comes and goes with the shepherd", async (p) => {
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    await record(p);
    await until(p, () => window.__log.some((o) => o.hn) && !window.__log.at(-1).hn, null, 30000);
    const r = await p.evaluate(() => {
      const both = window.__log.filter((o) => o.hn);
      return { apart: Math.max(...both.map((o) => o.hn.op - (o.bc ? o.bc.op : 0))), full: Math.max(...both.map((o) => o.hn.op)), last: both.at(-1).hn.op };
    });
    assert.ok(r.apart <= 0.1, `the horn ${r.apart} more than the shepherd`);
    assert.ok(r.full > 0.9 && r.last < 0.3, `full ${r.full}, gone at ${r.last}`);
  }, phone("day", { condition: "sunny", phase: "dawn", temperature: 10 }));

  h.test("phone, night: the sheep fade in; the stick stays at his hand and fades; milked ewes stand clear of him; at the quiet meal he is off the towel", async (p) => {
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    await record(p);
    const wrong = []; // every fault of the sequence, told together
    const check = (ok, what) => { if (!ok) wrong.push(what); };
    await until(p, () => window.__log.some((o) => o.s0), null, 40000);
    await p.waitForTimeout(100);
    check(await p.evaluate(() => window.__log.find((o) => o.s0).s0.op) < 0.5, "the waiting sheep pop in");
    await until(p, () => window.__log.some((o) => o.cr) && !window.__log.at(-1).cr, null, 40000);
    const stick = await p.evaluate(() => {
      const log = window.__log, a = log.findIndex((o) => o.cr), z = log.findLastIndex((o) => o.cr);
      const run = log.slice(a, z + 1);
      return { gaps: run.filter((o) => !o.cr).length, first: run[0].cr.op, last: run.at(-1).cr.op,
        off: Math.max(...run.map((o) => Math.max(o.bc.l - o.cr.r, o.cr.l - o.bc.r))) };
    });
    check(stick.gaps === 0, "more than one stick");
    check(stick.first < 0.5 && stick.last < 0.3, `the stick in at ${stick.first}, out at ${stick.last}`);
    check(stick.off <= 0, `the stick ${stick.off} px from him`);
    const clear = await p.evaluate(() => {
      const b = T.decor("stana")[0], bc = b.querySelector(".bc").getBoundingClientRect();
      // the sheep but the lamb, after the milking
      return [...b.querySelectorAll('[class^="s"]:not(.sd)')].filter((e) => e.offsetWidth > 25).map((e) => e.getBoundingClientRect().left - bc.right);
    });
    check(clear.length >= 2 && clear.every((d) => d >= -1), `milked ewes not right of him: ${clear}`);
    await until(p, () => T.decor("stana")[0].querySelector(".sd"), null, 40000);
    await p.waitForTimeout(1500);
    const meal = await p.evaluate(() => {
      const b = T.decor("stana")[0], r = (c) => b.querySelector(c).getBoundingClientRect();
      return { bc: r(".bc"), sd: r(".sd") };
    });
    check(meal.bc.left >= meal.sd.right - 1 || meal.bc.right <= meal.sd.left + 1, `the shepherd ${meal.bc.left}..${meal.bc.right} on the towel ${meal.sd.left}..${meal.sd.right}`);
    assert.deepEqual(wrong, []);
  }, phone("day", { condition: "clear-night", phase: "night" }));

  h.test("phone, the meal under the lean-to in rain: the shepherd stands off the towel", async (p) => {
    await until(p, () => T.decor("stana")[0] && T.decor("stana")[0].querySelector(".sd"), null, 30000);
    await p.waitForTimeout(1500);
    const d = await p.evaluate(() => {
      const b = T.decor("stana")[0], r = (c) => b.querySelector(c).getBoundingClientRect();
      return Math.min(r(".bc").right, r(".sd").right) - Math.max(r(".bc").left, r(".sd").left);
    });
    assert.ok(d <= 1, `${d} px on the towel`);
  }, phone("day", { condition: "rainy", phase: "dusk" }));

  h.test("phone, on the mountain at dusk: the lamb gets to another tuft; the horn and the dog fade", async (p) => {
    await until(p, () => T.decor("pasune").length >= 2, null, 15000);
    await p.evaluate(() => {
      window.__lamb = [];
      window.__top = [];
      const tick = () => {
        const all = T.decor("pasune");
        const lb = all.map((b) => b.querySelector('[class^="lb"]')).find(Boolean);
        if (lb) window.__lamb.push(lb.getBoundingClientRect().left);
        const top = all.find((b) => b.querySelector(".bc")), o = {};
        for (const c of ["hn", "dg"]) { const el = top && top.querySelector(`.${c}`); if (el) o[c] = +getComputedStyle(el).opacity; }
        window.__top.push(o);
        requestAnimationFrame(tick);
      };
      tick();
    });
    await flock(p, "pasune");
    await until(p, () => window.__lamb.length && Math.abs(window.__lamb.at(-1) - window.__lamb[0]) > 40, null, 9000);
    await until(p, () => window.__top.some((o) => "dg" in o) && !("dg" in window.__top.at(-1)), null, 30000);
    const r = await p.evaluate(() => {
      const of = (c) => window.__top.filter((o) => c in o).map((o) => o[c]);
      return { horn: [of("hn")[0], of("hn").at(-1)], dog: of("dg").at(-1) };
    });
    assert.ok(r.horn[0] < 0.5 && r.horn[1] < 0.3, `the horn ${r.horn}`);
    assert.ok(r.dog < 0.3, `the dog ${r.dog}`);
    assert.deepEqual(await steady(p), { op: 1, lost: 0 }, "the flock lies down where it stands");
  }, phone("after:1", { condition: "sunny", phase: "dusk", temperature: 10 }));

  h.test("phone, the eve by day: the notching off the card's value, the ram clear of him, the ewe back from the gap stays in sight", async (p) => {
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    await flock(p, "stana");
    await until(p, () => window.__flock.at(-1).pet, null, 90000);
    await p.waitForTimeout(600);
    assert.deepEqual(await steady(p), { op: 1, lost: 0 }, "no sheep blinks");
    const r = await p.evaluate(() => ({ ram: Math.max(...window.__flock.map((o) => o.ram)), notch: window.__flock.find((o) => o.fire !== null && !o.pet)?.fire }));
    assert.ok(r.ram <= 1, `the shepherd ${r.ram} px over the ram`);
    // (a walk with firewood instead of the notching, one time in three:
    // nothing to measure, and he first kneels beside the ewe, by the gap)
    assert.ok(r.notch === undefined || r.notch <= 4, `he notches ${r.notch} px past the fire's left edge`);
  }, phone("lead:1", SUNNY));

  h.test("phone, the eve at dusk: the ram lies clear of the shepherd at the fire", async (p) => {
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    await flock(p, "stana");
    await until(p, () => T.decor("stana")[0].querySelector(".gl")?.style.opacity === "1" || window.__flock.at(-1).ram > 1, null, 90000);
    assert.ok(await p.evaluate(() => Math.max(...window.__flock.map((o) => o.ram))) <= 1);
  }, phone("lead:1", { condition: "sunny", phase: "dusk", temperature: 10 }));

  h.test("on its real dates (this show alone): 5 May 2028 is the first lead-up day", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "lead", 0]);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-05-05", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("on its real dates: 8 May 2028 plays the climb", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "after", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-05-08", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
