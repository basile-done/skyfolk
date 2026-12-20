// Funkenfeuer on the mock dashboard: materials before the first build; a
// fresh Saturday dusk and Sunday before evening always have the finished
// unlit tower; the children's fire is afternoon-only; dusk has steady torch
// glows; the evening fire keeps its glow in its box and never returns to an
// unlit state in the next window. Generic suites cover the weather matrix,
// scrolling, dialogs, reduced motion, keep-clear and teardown.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "funkenfeuer-de";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { date: part === "lead" ? "2027-02-13" : "2027-02-14", condition, phase, temperature: 8, ...o } });
const install = (p) => p.evaluate(() => {
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform), w = img.parentElement.offsetWidth;
    return Math.round(-m.m41 / w) || 0;
  };
  window.__box = (id) => T.decor(id)[0] || null;
  window.__fire = (id = "funken") => { const b = __box(id), f = b && [...b.querySelectorAll(".ember-f img")].pop(); return f ? __frame(f) : null; };
  window.__glow = (id = "funken") => { const b = __box(id), g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : 0; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__actorFrame = (name) => { const a = __seen(name)[0]; return a ? __frame(a.querySelector(".fr img.st")) : null; };
  window.__rect = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
  window.__overlap = (a, b) => a.left < b.right - 0.5 && a.right > b.left + 0.5 && a.top < b.bottom - 0.5 && a.bottom > b.top + 0.5;
  window.__opacity = (el) => { let n = 1; for (let p = el; p && p.nodeType === 1; p = p.parentElement) n *= +getComputedStyle(p).opacity; return n; };
  window.__face = (a) => Math.sign(new DOMMatrixReadOnly(getComputedStyle(a.querySelector(".fl")).transform).m11) || 1;
  window.__samples = [];
  window.__recording = false;
  window.__track = () => {
    if (__recording) return;
    __recording = true; __samples = [];
    const tick = () => {
      if (!__recording) return;
      const fires = ["funken", "kinder"].map((id) => ({ id, el: __box(id) })).filter((f) => f.el).map((f) => ({ id: f.id, ...__rect(f.el) }));
      const actors = __seen().map((a) => ({ name: a.dataset.sfActor, frame: __frame(a.querySelector(".fr img.st")), face: __face(a), ...__rect(a) }));
      const violations = [];
      for (const a of actors) for (const f of fires) if (__overlap(a, f)) violations.push({ actor: a.name, fire: f.id, frame: a.frame, a: { left: a.left, right: a.right, top: a.top, bottom: a.bottom }, f: { left: f.left, right: f.right, top: f.top, bottom: f.bottom } });
      const child = __box("kinder");
      __samples.push({ t: performance.now(), fire: __fire(), childFire: __fire("kinder"), childOpacity: child ? __opacity(child) : 0, actors, fires, violations });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
});
const windows = (p, n) => p.evaluate(async (n) => {
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  sfTest.SHOW.runMs = () => 1;
  wb.ffDate = null;
  wb.setPreview({ date: "2027-02-14", condition: "clear-night", phase: "night", rising: false, temperature: 8 });
  await T.until(T.decorSettled, 30000, 50);
  const out = [];
  for (let i = 0; i < n; i++) {
    let done = false;
    const w = wb.playSeasonal("funkenfeuer-de:day").then(() => { done = true; });
    await T.until(() => done || (__box("funken") && __fire() != null), 20000, 20);
    const first = __fire();
    await T.until(() => done, 60000, 50);
    await w;
    out.push({ first, st: { ...(wb.ffDate ? wb.ffDate.st : {}) } });
    await T.until(() => !__box("funken"), 10000, 50);
  }
  return out;
}, n);
const stopSamples = (p) => p.evaluate(() => { __recording = false; return __samples; });
const assertClear = (samples) => {
  const contacts = samples.flatMap((s) => s.violations);
  assert.equal(contacts.length, 0, JSON.stringify(contacts.slice(0, 4)));
};
const assertApart = async (p) => {
  const overlaps = await p.evaluate(() => {
    const a = __seen().map((el) => ({ name: el.dataset.sfActor, frame: __frame(el.querySelector(".fr img.st")), moving: el.getAnimations().map((an) => an.playState), transform: el.style.transform, ...__rect(el) })), out = [];
    for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (__overlap(a[i], a[j])) out.push({ one: a[i], two: a[j] });
    return out;
  });
  assert.deepEqual(overlaps, [], `standing figures have separate boxes: ${JSON.stringify(await p.evaluate(() => ["funken", "kinder"].map((id) => ({ id, box: __box(id) && __rect(__box(id)) }))))}`);
};

describe("funkenfeuer-de", () => {
  h.test("Saturday small hours: waiting materials and a builder, no tower and no guard", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen("builder").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 0);
    assert.equal(await p.evaluate(() => __glow()), 0);
    assert.equal(await p.evaluate(() => __seen("guard").length), 0);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-fixed]").length), 0);
  }, { mode: "window", cfg: cfg("lead", "clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("Saturday afternoon: two separated builders work without entering the tower box", async (p) => {
    await install(p); await p.evaluate(() => __track());
    await until(p, () => __box("funken") && __seen("builder").length >= 2, null, 40000);
    assert.ok(await p.evaluate(() => __fire()) >= 2);
    await until(p, () => __fire() === 3, null, 90000);
    assert.ok(await p.evaluate(() => __fire()) <= 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
    await assertApart(p);
    assertClear(await stopSamples(p));
  }, { mode: "window", cfg: cfg("lead", "partlycloudy", "afternoon"), timeout: 150000 });

  h.test("the real Saturday date at dusk: the guard fades in seated and keeps seated weather offsets", async (p) => {
    await install(p); await p.evaluate(() => __track());
    await until(p, () => __box("funken") && __seen("guard").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().daysToDay), 1);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
    await until(p, () => __actorFrame("guard") === 11 && __samples.filter((s) => s.actors.some((a) => a.name === "guard")).length >= 8, null, 30000);
    assert.equal(await p.evaluate(() => parseFloat(document.querySelector('#skyfolk-show [data-sf-actor="guard"] img[data-look="umbrella"]').style.top)), -11);
    const samples = await stopSamples(p), frames = samples.flatMap((s) => s.actors.filter((a) => a.name === "guard").map((a) => a.frame));
    assert.ok(frames.length >= 8);
    assert.deepEqual([...new Set(frames)], [11], "the guard is seated from his first visible frame");
    assertClear(samples);
  }, { mode: "window", cfg: { ...only(ID), breaks: true, play_minutes: 3, preview: { date: "2027-02-13", condition: "rainy", phase: "dusk", rising: false, temperature: -2 } }, timeout: 90000 });

  h.test("Sunday small hours: the same unlit tower and guard, no ember glow", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen("guard").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
    assert.equal(await p.evaluate(() => __box("kinder")), null);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("Sunday dawn: the seated guard gets up and leaves", async (p) => {
    await install(p); await p.evaluate(() => __track());
    await until(p, () => __samples.some((s) => s.actors.some((a) => a.name === "guard" && a.frame === 11)), null, 40000);
    await until(p, () => __samples.some((s) => s.actors.some((a) => a.name === "guard" && a.frame === 6)), null, 30000);
    await until(p, () => __seen("guard").length === 0, null, 30000);
    const samples = await stopSamples(p), frames = samples.flatMap((s) => s.actors.filter((a) => a.name === "guard").map((a) => a.frame));
    assert.equal(frames[0], 11);
    assert.ok(frames.includes(6));
    assert.equal(await p.evaluate(() => __fire()), 3);
    assertClear(samples);
  }, { mode: "window", cfg: cfg("day", "sunny", "dawn", { rising: true }), timeout: 90000 });

  h.test("Sunday morning: the bread ring by the unlit tower", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen("parent").length && __seen("child").length >= 1 && document.querySelector('#skyfolk-show [data-look="bread"]'), null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
    assert.ok(await p.evaluate(() => __seen("child").length >= 1));
  }, { mode: "window", cfg: cfg("day", "sunny", "morning", { rising: true }), timeout: 90000 });

  h.test("Sunday afternoon: families face the children's fire and never cross either fire", async (p) => {
    await install(p); await p.evaluate(() => __track());
    await until(p, () => __box("funken") && __box("kinder") && __seen("child").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    await until(p, () => __fire("kinder") >= 1 && __fire("kinder") <= 2 && __glow("kinder") > 0.99, null, 60000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
    const facings = await p.evaluate(() => {
      const b = __rect(__box("kinder")), cx = b.left + b.width / 2;
      return __seen().map((a) => ({ name: a.dataset.sfActor, want: Math.sign(cx - __rect(a).left - __rect(a).width / 2) || 1, face: __face(a) }));
    });
    assert.ok(facings.length >= 1);
    for (const a of facings) assert.equal(a.face, a.want, `${a.name} faces the children's fire`);
    await assertApart(p);
    assertClear(await stopSamples(p));
  }, { mode: "window", cfg: cfg("day", "partlycloudy", "afternoon"), timeout: 120000 });

  h.test("Sunday afternoon rain: the children's fire only smoulders", async (p) => {
    await install(p);
    await until(p, () => __box("kinder") && __seen().length >= 1, null, 40000);
    await until(p, () => __fire("kinder") === 3 && __glow("kinder") > 0.99, null, 60000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.ok(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length >= 1));
  }, { mode: "window", cfg: cfg("day", "rainy", "afternoon"), timeout: 120000 });

  h.test("the children's fire cross-fades to unlit before its slow dusk fade", async (p) => {
    await install(p);
    await until(p, () => __box("kinder") && __fire("kinder") >= 1 && __fire("kinder") <= 2, null, 60000);
    await p.evaluate(() => {
      __track();
      wb.setPreview({ date: "2027-02-14", condition: "clear-night", phase: "dusk", rising: false, temperature: 8 });
    });
    await until(p, () => __samples.some((s) => s.childFire === 0), null, 60000);
    await until(p, () => !__box("kinder"), null, 30000);
    const samples = await stopSamples(p), dark = samples.findIndex((s) => s.childFire === 0);
    assert.ok(dark > 0);
    assert.ok(samples.slice(0, dark).some((s) => s.childFire >= 1 && s.childFire <= 2), "it was lit before dusk");
    assert.ok(samples.slice(dark).some((s) => s.childFire === 0 && s.childOpacity > 0.05 && s.childOpacity < 0.95), "the unlit fire has a visible fade-out");
    // The fade is slow in time, not just sampled once on the way down:
    // from the last nearly-opaque sample to the first nearly-gone one
    // takes most of the 2 s fade-out, and from the unlit frame taking
    // over to gone takes the 0.7 s cross-fade plus that fade.
    const faded = samples.findIndex((s, i) => i > dark && s.childOpacity <= 0.05);
    assert.ok(faded > dark, "the children's fire box faded away in the samples");
    const fullBefore = [...samples.slice(0, faded).reverse()].find((s) => s.childOpacity > 0.95);
    assert.ok(fullBefore, "samples show the fire opaque before it faded");
    const declineMs = Math.round(samples[faded].t - fullBefore.t);
    const darkMs = Math.round(samples[faded].t - samples[dark].t);
    assert.ok(declineMs >= 1500, `the slow fade-out took ${declineMs} ms from opaque to gone`);
    assert.ok(darkMs >= 2200, `from its unlit frame to gone took ${darkMs} ms`);
  }, { mode: "window", cfg: cfg("day", "partlycloudy", "afternoon"), timeout: 150000 });

  h.test("Sunday dusk: each stopped torchbearer has a body, a hand torch and a steady glow", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen("torch").length >= 2 && __seen("torch").every((a) => __frame(a.querySelector(".fr img.st")) === 6), null, 50000);
    assert.equal(await p.evaluate(() => __fire()), 3);
    assert.equal(await p.evaluate(() => __glow()), 0);
    assert.equal(await p.evaluate(() => __box("kinder")), null);
    const held = await p.evaluate(() => __seen("torch").map((a) => {
      const body = a.querySelector(".fr img.st"), torch = a.querySelector('img[data-look="handTorch"]'), glow = a.querySelector('[data-look="torch-glow"]');
      return { body: !!body && body.complete && +getComputedStyle(body).opacity > 0.5, stripW: body && body.naturalWidth, stripH: body && body.naturalHeight, torch: !!torch, animation: glow && getComputedStyle(glow).animationName, opacity: glow && +getComputedStyle(glow).opacity };
    }));
    assert.ok(held.length >= 2);
    for (const t of held) {
      assert.ok(t.body, "the bearer has a visible body under the torch");
      // The body's picture strip is the adult's 13 frames at 14x20 px
      // each (12x18 plus its border) = 182x20, not the 9x14 hand torch.
      assert.equal(t.stripW, 182, "the bearer's body strip is 182 px wide");
      assert.equal(t.stripH, 20, "the bearer's body strip is 20 px high");
      assert.ok(t.torch, "the hand torch stays pinned after stopping");
      assert.equal(t.animation, "none");
      assert.equal(t.opacity, 0.48);
    }
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk", { rising: false }), timeout: 100000 });

  h.test("Sunday evening: the largest fire keeps its real glow inside its box and nobody crosses it", async (p) => {
    await install(p); await p.evaluate(() => __track());
    await until(p, () => __fire() >= 5 && __fire() <= 6 && __glow() > 0.99 && __seen().length >= 1, null, 100000);
    const r = await p.evaluate(() => {
      const box = __box("funken"), g = box.querySelector(".ember-g .glow"), a = box.getBoundingClientRect(), b = g.getBoundingClientRect();
      const inside = b.left >= a.left - 0.5 && b.right <= a.right + 0.5 && b.top >= a.top - 0.5 && b.bottom <= a.bottom + 0.5;
      const fire = __rect(box.querySelector(".ember-f")), actors = __seen().map((el) => __rect(el));
      const largest = actors.every((r) => fire.width > r.width && fire.height > r.height);
      const els = [...document.querySelectorAll("#skyfolk-show *, [data-sf-decor] *")];
      const wide = els.filter((e) => { const s = getComputedStyle(e); return e.getBoundingClientRect().width > 120 && (s.backgroundImage !== "none" || !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor)); }).map((e) => e.className || e.tagName);
      const props = new Set();
      for (const an of document.getAnimations()) {
        const t = an.effect && an.effect.target;
        if (!t || !(t.closest("#skyfolk-show") || t.closest("[data-sf-decor]"))) continue;
        for (const k of an.effect.getKeyframes()) for (const q of Object.keys(k)) if (!["offset", "easing", "composite", "computedOffset"].includes(q)) props.add(q);
      }
      return { inside, largest, wide, props: [...props].sort(), child: !!__box("kinder"), box: __rect(box), glow: __rect(g) };
    });
    assert.ok(r.inside, JSON.stringify({ box: r.box, glow: r.glow }));
    assert.ok(r.largest);
    assert.deepEqual(r.wide, []);
    assert.deepEqual(r.props.filter((q) => q !== "transform" && q !== "opacity"), []);
    assert.equal(r.child, false);
    await assertApart(p);
    assertClear(await stopSamples(p));
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 150000 });

  h.test("strong wind: the lighter stays upwind from the first step through ignition and nobody crosses", async (p) => {
    await install(p); await p.evaluate(() => __track());
    await until(p, () => __fire() >= 5 && __fire() <= 6 && __glow() > 0.99 && __seen().length >= 1, null, 100000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().condition), "windy");
    const samples = await stopSamples(p);
    let lighterSteps = 0;
    for (const [i, s] of samples.entries()) {
      if (s.fire >= 5) continue;
      const tower = s.fires.find((f) => f.id === "funken"), light = s.actors.find((a) => a.name === "torch");
      if (!tower || !light) continue;
      lighterSteps++;
      assert.ok(light.left + light.width / 2 < tower.left, `the lighter enters the smoke side at sample ${i}`);
    }
    assert.ok(lighterSteps > 0, "the lighter was recorded before the tower caught");
    const actors = samples.at(-1).actors, tower = samples.at(-1).fires.find((f) => f.id === "funken");
    assert.ok(actors.length >= 1);
    for (const a of actors) assert.ok(a.left + a.width / 2 < tower.left, `${a.name} stands downwind`);
    assertClear(samples);
  }, { mode: "window", cfg: cfg("day", "windy", "night", { rising: false }), timeout: 150000 });

  h.test("a window opened after lighting starts with flames and a lit diary", async (p) => {
    await install(p);
    const w = await windows(p, 2);
    assert.equal(w[0].st.lit, true);
    assert.equal(w[0].first, 3);
    assert.ok(w[1].first >= 5 && w[1].first <= 6, `flames as the second window opens: ${w[1].first}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 300000 });

  h.test("phone at dusk: at most three walkers, no children's fire, main tower unlit", async (p) => {
    await install(p);
    await until(p, () => __box("funken") && __seen().length >= 2 && __seen("torch").length >= 1 && __seen("torch").every((a) => __frame(a.querySelector(".fr img.st")) === 6), null, 50000);
    assert.ok(await p.evaluate(() => __seen().length) <= 3);
    assert.equal(await p.evaluate(() => __box("kinder")), null);
    assert.equal(await p.evaluate(() => __fire()), 3);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "clear-night", "dusk", { rising: false }), timeout: 100000 });
});
