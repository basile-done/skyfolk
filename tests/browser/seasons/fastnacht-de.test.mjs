// Fasnet on the mock dashboard: Wednesday's dusting and evening
// announcing at the well; Thursday's nightshirt parade before daybreak
// (no children in the small hours), the held tree in a storm and the
// raising once on a calm afternoon; Friday evening's two grown fools
// by lantern; Saturday's children's carnival and the evening walk home
// past the tree; Monday's gather and the hopping line with the witch
// inside it; Tuesday's last round and burial; Ash Wednesday's
// washing and leaving; the snowy well with
// its bucket still hanging; the real leap-Monday date. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fastnacht-de";
// a regional show: switched on with the Germany calendar for the real-date test
const ON = { ...only(ID), shows: { cultures: ["germany"], holidays: { [ID]: true } } };
const SUNNY = { condition: "sunny", phase: "morning", rising: true };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const INIT = () => {
  window.__vis = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__fr = (img) => {
    if (!img) return null;
    const t = getComputedStyle(img).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t);
    return Math.round(-m.m41 / img.parentNode.offsetWidth) + 0;
  };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
};
const opts = (pv, wx, extra = {}) => ({ mode: "window", cfg: cfg(pv, wx), init: INIT, ...extra });
const seen = (p, name, n = 1, timeout = 30000) => until(p, ({ name, n }) => __vis(name).length >= n, { name, n }, timeout);
const watched = async (p, ms, f) => p.evaluate(async ({ ms, src }) => {
  const fn = eval(src), out = [];
  for (let t = 0; t < ms; t += 150) { out.push(fn()); await __sleep(150); }
  return out;
}, { ms, src: f.toString() });
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.phase, c.rising]; });
};

describe("Fasnet", () => {
  h.test("Wednesday by day: the maker dusts the mask and hangs it on the peg", async (p) => {
    await seen(p, "maker");
    await until(p, () => T.decor("maskpeg").length >= 1 && T.decor("maskpeg").some((b) => __fr(b.querySelector("img")) === 1), null, 40000);
  }, opts(`${ID}:lead`, SUNNY, { timeout: 90000 }));

  h.test("Wednesday evening: the drummer beats by the well (bucket hanging) and the masks come out", async (p) => {
    const opP = watched(p, 14000, () => { const b = T.decor("well")[0]; return b ? +getComputedStyle(b.parentElement).opacity : 1; });
    await seen(p, "drummer");
    await until(p, () => __vis("fool").length >= 1 && __vis("whiteFool").length >= 1, null, 30000);
    await until(p, () => T.decor("well").length >= 1 && T.decor("well").some((b) => __fr(b.querySelector("img")) === 1), null, 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-sf-actor="drummer"] [data-look="drum"]')));
    const ops = await opP;
    assert.ok(Math.min(...ops) >= 0.9, `the well never dips while it is cleaned: ${JSON.stringify(ops)}`);
    await until(p, () => { const a = __vis("whiteFool")[0], m = a && a.querySelector('[data-look="mask"]'); if (!a || !m) return false; const r = __rect(a), mr = __rect(m); return mr.top >= r.top + r.height * 0.38 - 4; }, null, 30000);
    const held = await p.evaluate(() => {
      const a = __vis("whiteFool")[0], m = a && a.querySelector('[data-look="mask"]');
      if (!a || !m) return null;
      const r = __rect(a), mr = __rect(m);
      return { faceBottom: r.top + r.height * 0.38, maskTop: mr.top, maskBottom: mr.bottom, feet: r.bottom };
    });
    assert.ok(held && held.maskTop >= held.faceBottom - 4 && held.maskBottom <= held.feet + 2, `the mask is held at the hands, below the face: ${JSON.stringify(held)}`);
  }, opts(`${ID}:lead`, { condition: "cloudy", phase: "dusk", rising: false }, { timeout: 120000 }));

  h.test("Wednesday evening in snow: the bucket stays and the snow lies on the rim as an overlay", async (p) => {
    await seen(p, "drummer");
    await until(p, () => T.decor("well").length >= 1 && T.decor("well").some((b) => __fr(b.querySelector("img")) === 1 && b.querySelectorAll("img").length >= 2), null, 30000);
  }, opts(`${ID}:lead`, { condition: "snowy", phase: "dusk", rising: false }, { timeout: 90000 }));

  h.test("Thursday in the small hours: nightshirts wake the town, no children out", async (p) => {
    assert.deepEqual((await ctxOf(p)).slice(0, 3), [ID, "day", 0]);
    await seen(p, "nightshirt", 2);
    const kids = await watched(p, 6000, () => __vis("child").length);
    assert.equal(Math.max(...kids), 0, "no child in the small hours");
  }, opts(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }, { timeout: 90000 }));

  h.test("Friday in the small hours: one sleepy fool by the standing tree, no child", async (p) => {
    assert.deepEqual((await ctxOf(p)).slice(0, 3), [ID, "day", 1]);
    await seen(p, "fool");
    await until(p, () => T.decor("tree").length >= 1, null, 30000);
    const kids = await watched(p, 4000, () => __vis("child").length);
    assert.equal(Math.max(...kids), 0, "no child in the small hours");
  }, opts(`${ID}:day:1`, { condition: "clear-night", phase: "night", rising: true }, { timeout: 90000 }));

  h.test("Thursday afternoon: the tree leans first, is raised once and then stands with the fools round its foot", async (p) => {
    const framesP = watched(p, 20000, () => T.decor("tree").map((b) => __fr(b.querySelector("img"))));
    await until(p, () => T.decor("tree").some((b) => __fr(b.querySelector("img")) === 0), null, 60000);
    await seen(p, "fool");
    await until(p, () => T.decor("tree").some((b) => __fr(b.querySelector("img")) === 1), null, 60000);
    const frames = (await framesP).flat().filter((f) => f === 0 || f === 1);
    const firstUp = frames.indexOf(1);
    assert.ok(firstUp > 0 && frames.slice(0, firstUp).includes(0), `the tree leans (frame 0) before it is raised: ${JSON.stringify(frames.slice(0, 30))}`);
    assert.ok(frames.slice(firstUp).every((f) => f === 1), `once raised it stands, it does not re-tilt: ${JSON.stringify(frames.slice(firstUp, firstUp + 20))}`);
    assert.ok(await p.evaluate(() => T.decor("cakes").length >= 1), "the cakes stand by the raising");
    await until(p, () => {
      const t = T.decor("tree")[0], f = __vis("fool")[0];
      if (!t || !f) return false;
      const tr = __rect(t), fr = __rect(f), cx = (fr.left + fr.right) / 2;
      return cx < tr.left - 2 || cx > tr.right + 2;
    }, null, 60000);
  }, opts(`${ID}:day`, { condition: "sunny", phase: "afternoon", rising: false }, { timeout: 180000 }));

  h.test("Thursday afternoon in a storm: the tree leans on its poles all afternoon, under umbrellas", async (p) => {
    await seen(p, "fool");
    await until(p, () => !!__vis("fool")[0].querySelector('[data-look="umbrella"]'), null, 20000);
    const frames = await watched(p, 8000, () => T.decor("tree").map((b) => __fr(b.querySelector("img"))));
    const flat = frames.flat();
    assert.ok(flat.length >= 1 && flat.every((f) => f === 0), `the tree stays tilted: ${JSON.stringify(flat)}`);
  }, opts(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon", rising: false }, { timeout: 120000 }));

  h.test("Friday evening: two grown fools by lantern at the tree, no child", async (p) => {
    await seen(p, "fool");
    await seen(p, "whiteFool");
    await until(p, () => T.decor("tree").length >= 1, null, 20000);
    const kids = await watched(p, 5000, () => __vis("child").length);
    assert.equal(Math.max(...kids), 0);
    await until(p, () => !!document.querySelector('[data-sf-actor="fool"] [data-look="lantern"]'), null, 30000);
  }, opts(`${ID}:day:1`, { condition: "clear-night", phase: "night", rising: false }, { timeout: 120000 }));

  h.test("Saturday by day: the children hop at their carnival, the tree standing", async (p) => {
    await seen(p, "child", 2);
    await until(p, () => T.decor("tree").length >= 1, null, 30000);
    await until(p, () => __vis("child").length >= 3 && __vis("fool").length >= 1, null, 60000);
    const facing = await p.evaluate(() => {
      const face = (el) => (el.fl && /scaleX\(-1\)/.test(el.fl.style.transform) ? -1 : 1);
      const kids = __vis("child"), fool = __vis("fool")[0];
      return { kids: kids.map(face), fool: fool ? face(fool) : null };
    });
    assert.ok(facing.kids.length >= 3 && facing.kids[0] === facing.kids[1] && facing.fool === facing.kids[0], `the hoppers face one way: ${JSON.stringify(facing)}`);
    assert.equal(facing.kids[2], -facing.kids[0], `the watcher faces the hoppers, from the direction of entry: ${JSON.stringify(facing)}`);
  }, opts(`${ID}:day:2`, SUNNY, { timeout: 150000 }));

  h.test("Saturday evening: the children are gone and a grown fool walks home past the tree, still standing afterwards", async (p) => {
    await seen(p, "fool");
    await until(p, () => T.decor("tree").length >= 1, null, 30000);
    const kids = await watched(p, 5000, () => __vis("child").length);
    assert.equal(Math.max(...kids), 0);
    const track = await watched(p, 20000, () => {
      const f = __vis("fool")[0], t = T.decor("tree")[0];
      if (!f || !t) return null;
      const r = __rect(f), tr = __rect(t);
      return [Math.round((r.left + r.right) / 2), Math.round((tr.left + tr.right) / 2)];
    });
    const seen2 = track.filter(Boolean);
    assert.ok(seen2.length >= 5, `the fool was tracked walking: ${seen2.length} samples`);
    const xs = seen2.map((s) => s[0]);
    assert.ok(Math.max(...xs) - Math.min(...xs) > 60, `the fool walks a way past the tree: ${Math.min(...xs)}..${Math.max(...xs)}`);
    assert.ok(seen2.some(([x, tx]) => Math.abs(x - tx) <= 45), `the fool reaches the tree: ${JSON.stringify(seen2.slice(0, 10))}`);
    await until(p, () => __vis("fool").length === 0, null, 40000);
    assert.ok(await p.evaluate(() => T.decor("tree").length >= 1), "the tree is still there after the fool has walked home");
  }, opts(`${ID}:day:2`, { condition: "clear-night", phase: "night", rising: false }, { timeout: 180000 }));

  h.test("Monday in the small hours: the gather lines up, the witch inside it, no child", async (p) => {
    await seen(p, "fool");
    await seen(p, "witch");
    const kids = await watched(p, 4000, () => __vis("child").length);
    assert.equal(Math.max(...kids), 0, "no child in the small hours, not even on Monday");
    await until(p, () => __vis("fool").length >= 1 && __vis("witch").length >= 1 && __vis("whiteFool").length >= 1, null, 60000);
    const lead = await p.evaluate(() => {
      const cx = (n) => { const el = __vis(n)[0]; if (!el) return null; const r = __rect(el); return (r.left + r.right) / 2; };
      const xs = { fool: cx("fool"), witch: cx("witch"), white: cx("whiteFool") };
      if (Object.values(xs).some((v) => v == null)) return null;
      const vals = Object.values(xs);
      return { ...xs, foolAtFront: xs.fool === Math.min(...vals) || xs.fool === Math.max(...vals) };
    });
    assert.ok(lead && lead.foolAtFront, `the patchwork fool leads the gathered line: ${JSON.stringify(lead)}`);
  }, opts(`${ID}:day:4`, { condition: "clear-night", phase: "night", rising: true }, { timeout: 150000 }));

  h.test("Monday morning: the long hopping line with the witch as one mask among the others, the tree standing", async (p) => {
    await seen(p, "fool");
    await seen(p, "witch");
    await seen(p, "whiteFool");
    await seen(p, "child");
    await until(p, () => T.decor("tree").length >= 1, null, 30000);
    const together = await watched(p, 14000, () => {
      const f = __vis("fool")[0], kc = __vis("child"), k = kc.length >= 2 ? kc.at(-1) : null;
      let dist = null;
      if (f && k) { const fr = __rect(f), kr = __rect(k); if (Math.abs(fr.bottom - kr.bottom) < 12) dist = Math.hypot((fr.left + fr.right) / 2 - (kr.left + kr.right) / 2, fr.bottom - kr.bottom); }
      return { together: __vis("witch").length >= 1 && (__vis("fool").length >= 1 || __vis("whiteFool").length >= 1) ? 1 : 0, dist };
    });
    assert.ok(together.filter((s) => s.together).length >= 8, `the witch hops with the line again and again: ${together.filter((s) => s.together).length} of ${together.length} samples`);
    const dists = together.map((s) => s.dist).filter((d) => d != null);
    assert.ok(dists.length >= 8 && Math.min(...dists) >= 18, `the child keeps its own place beside the line, never inside a fool: min ${dists.length ? Math.round(Math.min(...dists)) : "none"} of ${dists.length} samples`);
  }, opts(`${ID}:day:4`, SUNNY, { timeout: 150000 }));

  h.test("Tuesday by day: the last round, no bundle yet", async (p) => {
    await seen(p, "fool");
    assert.deepEqual((await ctxOf(p)).slice(0, 3), [ID, "day", 5]);
    const bundles = await watched(p, 5000, () => document.querySelectorAll('[data-look="bundle"]').length + document.querySelectorAll('[data-sf-actor="bundle"]').length);
    assert.equal(Math.max(...bundles), 0);
  }, opts(`${ID}:day:5`, SUNNY, { timeout: 120000 }));

  h.test("Tuesday at dusk: the burial carries one bundle, lays it down on the card, and the carriers walk on empty-handed", async (p) => {
    const samplesP = watched(p, 60000, () => ({
      worn: document.querySelectorAll('[data-look="bundle"]').length,
      laid: document.querySelectorAll('[data-sf-actor="bundle"]').length,
      fool: __vis("fool").length,
      trees: T.decor("tree").length,
    }));
    await seen(p, "fool");
    await until(p, () => document.querySelector('[data-look="bundle"]') || __vis("bundle").length >= 1, null, 60000);
    await until(p, () => document.querySelectorAll('[data-sf-actor="bundle"]').length >= 1, null, 60000);
    await until(p, () => document.querySelectorAll('[data-sf-actor="bundle"]').length === 0 && document.querySelectorAll('[data-look="bundle"]').length === 0, null, 60000);
    assert.ok(await p.evaluate(() => __vis("fool").length >= 1), "the carriers are still there after laying it down and walking on");
    const samples = await samplesP;
    for (const s of samples) assert.ok(s.worn + s.laid <= 1, `exactly one bundle at a time: ${JSON.stringify(s)}`);
    assert.ok(samples.some((s) => s.laid >= 1), "the bundle is laid down on the card");
    assert.equal(Math.max(...samples.map((s) => s.trees)), 0, "the tree is gone on Tuesday: the burial plays instead");
  }, opts(`${ID}:day:5`, { condition: "cloudy", phase: "dusk", rising: false }, { timeout: 240000 }));

  h.test("Ash Wednesday by day: black-clad washers kneel at the well with their purses", async (p) => {
    await seen(p, "washer", 2);
    await until(p, () => T.decor("well").length >= 1, null, 20000);
    assert.ok(await p.evaluate(() => document.querySelectorAll('[data-sf-actor="washer"] [data-look="purse"]').length >= 2));
    await until(p, () => {
      const w = __vis("washer")[0], well = T.decor("well")[0];
      if (!w || !well) return false;
      const img = w.querySelector("img.st");
      if (!img || __fr(img) !== 7) return false;
      const wr = __rect(w), br = __rect(well), cx = (wr.left + wr.right) / 2;
      return Math.min(Math.abs(cx - br.left), Math.abs(cx - br.right)) <= 26;
    }, null, 60000);
  }, opts(`${ID}:after`, SUNNY, { timeout: 120000 }));

  h.test("Ash Wednesday in the evening: the washers stand at the well with their purses and then leave it", async (p) => {
    await seen(p, "washer", 2);
    await until(p, () => !!document.querySelector('[data-sf-actor="washer"] [data-look="purse"]'), null, 30000);
    await until(p, () => T.decor("well").length >= 1, null, 30000);
    const there = await watched(p, 6000, () => __vis("washer").length);
    assert.ok(Math.max(...there) >= 2, `both washers are at the well: ${JSON.stringify(there)}`);
    await until(p, () => __vis("washer").length === 0, null, 60000);
    assert.ok(await p.evaluate(() => T.decor("well").length >= 1), "the well is still there after the washers have left");
  }, opts(`${ID}:after`, { condition: "clear-night", phase: "night", rising: false }, { timeout: 180000 }));

  h.test("one row of cards: the tree raising plays, the fools on screen at the card tops or the bottom edge", async (p) => {
    await seen(p, "fool");
    await until(p, () => __vis("fool").length >= 1 && __vis("whiteFool").length >= 1, null, 60000);
    const onScreen = await p.evaluate(() => { const els = [...__vis("fool"), ...__vis("whiteFool")]; return els.length >= 2 && els.every((el) => { const r = __rect(el); return r.top >= 0 && r.bottom <= innerHeight + 2 && r.left >= -2 && r.right <= innerWidth + 2; }); });
    assert.ok(onScreen, "both fools wholly on screen");
    assert.ok(await p.evaluate(() => T.decor("tree").length >= 1), "the tree stands on its card in the one row");
  }, opts(`${ID}:day`, { condition: "sunny", phase: "afternoon", rising: false }, { query: { sections: "1", tiles: "2", stack: "0" }, timeout: 120000 }));

  h.test("no cards: the children play along the bottom edge, feet at the bottom, nothing cut off", async (p) => {
    assert.equal(await p.evaluate(() => T.decor("tree").length), 0);
    await until(p, () => __vis("child").length >= 2 && __vis("fool").length >= 1, null, 60000);
    await until(p, () => {
      const els = [...__vis("child"), ...__vis("fool")];
      return els.length >= 3 && els.every((el) => { const r = __rect(el); return Math.abs(innerHeight - r.bottom) <= 4 && r.top >= 0; });
    }, null, 60000);
    assert.equal(await p.evaluate(() => T.decor("tree").length), 0, "no decoration without cards");
  }, opts(`${ID}:day:2`, SUNNY, { query: { tiles: "0", stack: "0" }, timeout: 120000 }));

  h.test("on its real dates: leap Monday 28 February 2028", async (p) => {
    assert.deepEqual((await ctxOf(p)).slice(0, 3), [ID, "day", 4]);
    await seen(p, "fool");
    await seen(p, "witch");
  }, { mode: "window", cfg: { ...ON, preview: { date: "2028-02-28", condition: "sunny", phase: "morning", rising: true } }, init: INIT, timeout: 120000 });
});
