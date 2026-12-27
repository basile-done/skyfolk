// La Saint-Médard on the mock dashboard: the house door on a card and the
// watcher who turns their face up and holds out a hand to the sky: drops and
// the umbrella in rain, a dry palm and a shut umbrella in sun, a shrug in
// fog, the umbrella carried out and stood by the door on 9 June, carried
// indoors or left out on 11 June, the later passes of those days, the doorway
// in a storm, snow, the heat, a sky that changes while it plays, a pass cut
// short by a scroll, and the bottom edge without cards.
// (The scrolling rule, dialogs, teardown, reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only, LATER } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-medard-fr";
const ONLY = only(ID); // independent of the other seasons
const cfg = (pick, wx) => ({ ...ONLY, seasonal_preview: `${ID}:${pick}`, preview: { date: "2026-12-01", temperature: 15, ...wx } });
const T_OUT = 180000;
const WHO = '#skyfolk-show [data-sf-actor="watcher"]';
// In the page before it loads: what the watcher's animations do, told from
// their keyframes, so that a short beat cannot fall between two samples:
// hops (a move that rises and comes back down), wobbles (a turn on the ice);
// and the house as it stands.
const beats = () => {
  window.BEATS = { hops: 0, wobbles: 0 };
  window.houseNow = () => { // the house as it stands: null without one
    const box = T.decor("maison")[0];
    return box ? { open: +box.querySelector("[data-house]").dataset.house % 2 === 1, lean: !!box.querySelector("[data-lean]") } : null;
  };
  const animate = Element.prototype.animate;
  Element.prototype.animate = function (kf, o) {
    const k = Array.isArray(kf) ? kf : [], a = this.closest('[data-sf-actor="watcher"]');
    if (a && a !== this && k.some((f) => /^rotate\(-?[1-9]/.test(f.transform || ""))) window.BEATS.wobbles++;
    if (a === this) {
      const y = k.map((f) => +((/translate\([^,]+,\s*(-?[\d.]+)px/.exec(f.transform || "") || [])[1])).filter((v) => !Number.isNaN(v));
      if (y.length > 2 && y[0] === y[y.length - 1] && Math.min(...y) < y[0]) window.BEATS.hops++;
    }
    return animate.call(this, kf, o);
  };
};

// Every 100 ms while the watcher is on the stage (from when it first is,
// until it is gone, or ms pass): what it wears, where it is, the house, and
// what the page draws of the body now, read from the picture's own pixels
// (its sheet at the place its transform shows): up (the face to the sky),
// hand (the arm held out), shrug (both hands raised), reach (a hand down at
// the umbrella by the door), brolly (the folded umbrella in the hand).
const watch = (p, ms = 60000) => p.evaluate(async (ms) => {
  const out = [], t0 = performance.now(), seenPoses = new Map();
  const pose = (a) => {
    const img = a.querySelector("img.st"), w = a.clientWidth, f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / w);
    if (!seenPoses.has(f)) {
      const cv = document.createElement("canvas"), g = cv.getContext("2d", { willReadFrequently: true });
      cv.width = w; cv.height = img.height;
      g.imageSmoothingEnabled = false;
      g.drawImage(img, -f * w, 0, img.width, img.height);
      const d = g.getImageData(0, 0, w, cv.height).data;
      const at = (x, y) => { const k = ((y * 2 + 3) * w + x * 2 + 3) * 4; return `${d[k]},${d[k + 1]},${d[k + 2]}`; }; // pixel (x, y) of the 20 x 22 frame, inside its outline, drawn twice as large
      const skin = (x, y) => at(x, y) === "243,195,156", blue = (x, y) => ["45,94,168", "90,143,214"].includes(at(x, y));
      let cloth = 0;
      for (let y = 0; y < 22; y++) for (let x = 0; x < 20; x++) if (blue(x, y)) cloth++;
      seenPoses.set(f, { up: skin(9, 0), hand: skin(16, 9) && skin(17, 9) && skin(18, 9), shrug: skin(0, 9) && skin(14, 9), reach: skin(14, 11) && skin(15, 12), brolly: cloth > 8 });
    }
    return seenPoses.get(f);
  };
  let seen = false;
  while (performance.now() - t0 < ms) {
    const a = document.querySelector('#skyfolk-show [data-sf-actor="watcher"]');
    if (a) {
      seen = true;
      if (+getComputedStyle(a).opacity < 0.05) { await T.sleep(50); continue; } // not yet, or no longer, to be seen
      const r = __rect(a), box = T.decor("maison")[0], has = (k) => !!a.querySelector(`[data-look="${k}"]`), f = box ? +box.querySelector("[data-house]").dataset.house : 0;
      out.push({ t: performance.now() - t0, op: +getComputedStyle(a).opacity, x: r.left + r.width / 2, y: r.bottom, sky: a.dataset.sky || null, ...pose(a),
        umbrella: has("umbrella"), drops: has("drops"), flakes: has("flakes"), snowy: a.querySelectorAll('[data-look="umbrella"]').length > 1, fan: has("fan"), tucked: has("tucked"),
        lean: box ? !!box.querySelector("[data-lean]") : null, door: box ? __rect(box) : null, open: f % 2 === 1, lit: Math.floor(f / 2) % 2 === 1, roof: f >= 4 });
    } else if (seen) break;
    await T.sleep(100);
  }
  return out;
}, ms);
// The next pass, from the watcher coming to it going. At a house the door is
// open while they are out, and shut behind them. The list also has hops and
// wobbles, how many of each this pass had.
const pass = async (p) => {
  await until(p, (sel) => document.querySelector(sel), WHO, LATER);
  const was = await p.evaluate(() => ({ ...BEATS })), list = await watch(p), now = await p.evaluate(() => ({ ...BEATS, house: houseNow() }));
  if (now.house) {
    assert.ok(list.every((s) => s.open), "the door open while the watcher is out");
    assert.equal(now.house.open, false, "and shut at the end");
  }
  return Object.assign(list, { hops: now.hops - was.hops, wobbles: now.wobbles - was.wobbles });
};
// Another sky, between two passes.
const turnTo = (p, wx) => p.evaluate((wx) => wb.setPreview({ date: "2026-12-01", temperature: 15, ...wx }), wx);
const at = (list, f) => list.findIndex(f);
const last = (list) => list[list.length - 1];
// The look: the face up to the sky with the hand still down, then the hand
// held out under it. -> where the hand comes out
const looksUp = (list) => {
  const up = at(list, (s) => s.up && !s.hand), out = at(list, (s) => s.up && s.hand);
  assert.ok(up >= 0, "the face turned up to the sky");
  assert.ok(out > up, `then a hand held out (${up}, ${out})`);
  return out;
};
const shrugs = (list, from) => assert.ok(at(list, (s) => s.shrug) > from, "a shrug after it");
// A few steps on from where they looked up, away from the door.
const strolls = (list, from) => {
  const off = (s) => Math.abs(s.x - (s.door.left + s.door.width / 2));
  assert.ok(list.some((s, i) => i > from && off(s) > off(list[from]) + 10), "a few steps on");
};
// The hand taken back and held out a second time. -> where
const twice = (list, from) => {
  const down = list.findIndex((s, i) => i > from && !s.hand), again = list.findIndex((s, i) => i > down && s.up && s.hand);
  assert.ok(down > from && again > down, "held out a second time");
  return again;
};
const noShrug = (list) => assert.ok(list.every((s) => !s.shrug), "no shrug");
// The umbrella goes up after the look, the face turned up under it; never in
// two places at once.
const goesUp = (list, from) => {
  const up = list.filter((s) => s.umbrella);
  assert.ok(up.length && at(list, (s) => s.umbrella) > from, "the umbrella up, after the look");
  assert.ok(up.some((s) => s.up), "the face turned up under it");
  assert.ok(list.every((s) => [s.lean, s.umbrella, s.brolly, s.tucked].filter(Boolean).length === 1), "one umbrella, somewhere, all along");
};

const show = (name, fn, o) => h.test(name, fn, { mode: "window", init: beats, timeout: T_OUT, ...o });

describe("saint-medard-fr", () => {
  show("8 June in rain: face up, the hand out, drops on it, the umbrella from the door goes up and is stood back", async (p) => {
    await until(p, () => T.decor("maison").length === 1, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    const list = await pass(p), out = looksUp(list);
    assert.ok(list.some((s) => s.hand && s.drops && s.sky === "wet" && !s.umbrella), "drops on the open hand, no umbrella yet");
    goesUp(list, out);
    assert.ok(list.every((s) => !s.flakes && (!s.umbrella || !s.drops)));
    assert.equal(list.hops, 0);
    assert.equal(last(list).lean, true, "by the door again");
    noShrug(list);
  }, { cfg: cfg("day", { condition: "rainy", phase: "morning" }) });

  show("8 June in sun: face up, a dry hand held out; a hop and a short stroll, the umbrella stays shut by the door", async (p) => {
    const list = await pass(p);
    strolls(list, looksUp(list));
    assert.equal(list.hops, 1, "a hop: no rain");
    noShrug(list);
    assert.ok(list.some((s) => s.sky === "fine"));
    assert.ok(list.every((s) => !s.umbrella && !s.drops && !s.fan), "nothing on the hand, nothing up");
    assert.ok(list.every((s) => s.lean), "the umbrella leans by the door all along");
  }, { cfg: cfg("day", { condition: "sunny", phase: "morning" }) });

  show("8 June in hot sun: a fan, then the umbrella as a sunshade", async (p) => {
    const list = await pass(p), out = looksUp(list), fan = at(list, (s) => s.fan);
    assert.ok(fan > out, "the fan after the look");
    goesUp(list, fan);
    assert.ok(list.every((s) => !s.drops));
  }, { cfg: cfg("day", { condition: "sunny", phase: "afternoon", temperature: 33 }) });

  for (const [name, wx] of [["under a grey sky", { condition: "cloudy", phase: "afternoon" }], ["at night", { condition: "clear-night", phase: "night" }]]) {
    show(`8 June, hot ${name}: a fan, no sunshade`, async (p) => {
      const list = await pass(p);
      looksUp(list);
      assert.ok(list.some((s) => s.fan), "a fan");
      assert.ok(list.every((s) => !s.umbrella && s.lean), "the umbrella stays by the door");
    }, { cfg: cfg("day", { ...wx, temperature: 33 }) });
  }

  show("a sky that turns to rain once the hand is out: they feel for it again, no hop, the umbrella goes up", async (p) => {
    await until(p, (sel) => { const a = document.querySelector(sel); return a && a.dataset.sky === "fine"; }, WHO, LATER);
    await turnTo(p, { condition: "rainy", phase: "morning" });
    const list = await watch(p);
    assert.ok(list.some((s) => s.sky === "wet" && s.hand && s.drops), "drops");
    goesUp(list, at(list, (s) => s.drops));
    assert.equal(await p.evaluate(() => BEATS.hops), 0);
  }, { cfg: cfg("day", { condition: "sunny", phase: "morning" }) });

  show("8 June, a snowy night: the lamp, snow on the roof; flakes on the hand, not drops, and the umbrella gathers snow", async (p) => {
    const list = await pass(p), out = looksUp(list);
    assert.ok(list.every((s) => s.lit && s.roof), "a lit window under a white roof");
    assert.ok(list.some((s) => s.sky === "wet" && s.hand && s.flakes) && list.every((s) => !s.drops), "flakes on the open hand");
    goesUp(list, out);
    assert.ok(list.some((s) => s.umbrella && s.up && s.snowy), "snow on it");
  }, { cfg: cfg("day", { condition: "snowy", phase: "night", temperature: -2 }) });

  show("8 June, frost: one wobble on the ice, on the first pass only", async (p) => {
    const list = await pass(p);
    assert.equal(list.wobbles, 1);
    assert.ok(list.every((s) => !s.roof && !s.lit));
    assert.equal((await pass(p)).wobbles, 0);
  }, { cfg: cfg("day", { condition: "sunny", phase: "dawn", temperature: -6 }) });

  show("a scroll in mid-pass, the umbrella up: the house is at rest again before the next pass", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="watcher"] [data-look="umbrella"]'), null, 60000);
    assert.deepEqual(await p.evaluate(() => houseNow()), { open: true, lean: false });
    const after = await p.evaluate(async (sel) => {
      await T.scrollBy(60);
      await T.until(() => !document.querySelector(sel), 10000, 20);
      return houseNow(); // the watcher has just gone, the next pass is seconds away
    }, WHO);
    assert.deepEqual(after, { open: false, lean: true });
  }, { cfg: cfg("day", { condition: "rainy", phase: "morning" }) });

  for (const [day, pick, wx] of [["8 June", "day", { phase: "afternoon" }], ["11 June", "after:2", { phase: "dusk" }]]) {
    show(`${day}, a storm: the watcher looks out from the doorway, the umbrella goes up there and stays out`, async (p) => {
      const list = await pass(p), out = looksUp(list);
      const { door } = list[0];
      assert.ok(list.every((s) => s.x > door.left - 6 && s.x < door.right + 6), "never leaves the door");
      if (pick !== "day") shrugs(list, out);
      goesUp(list, out);
      assert.equal(last(list).lean, true);
    }, { cfg: cfg(pick, { condition: "lightning-rainy", ...wx }) });
  }

  show("a hot fog: face up, the hand out twice, no drops, a shrug, a fan and no umbrella", async (p) => {
    const list = await pass(p), again = twice(list, looksUp(list));
    shrugs(list, again);
    assert.ok(at(list, (s) => s.fan) > again, "a fan");
    assert.ok(list.some((s) => s.sky === "blind"));
    assert.ok(list.every((s) => !s.umbrella && !s.drops && s.lean));
    assert.equal(list.hops, 0);
  }, { cfg: cfg("day", { condition: "fog", phase: "morning", temperature: 33 }) });

  show("9 June: the folded umbrella is carried out in the hand and stood by the door, one glance up, no hand out; the next pass finds it there: a look, a few steps, a hand on it", async (p) => {
    const list = await pass(p);
    assert.equal(list[0].lean, false, "not there at first");
    assert.ok(list.every((s) => s.lean !== s.brolly), "in the hand until it stands by the door");
    assert.ok(list.some((s) => s.up && s.brolly), "a glance up with it");
    assert.equal(last(list).lean, true, "stood by the door");
    const next = await pass(p);
    assert.ok(next.every((s) => s.lean && !s.brolly), "there all along");
    const up = at(next, (s) => s.up);
    assert.ok(up >= 0, "a look up");
    strolls(next, up);
    assert.ok(at(next, (s) => s.reach) > up, "a hand on it");
    for (const s of [...list, ...next]) assert.ok(!s.sky && !s.hand && !s.umbrella && !s.shrug);
  }, { cfg: cfg("after", { condition: "partlycloudy", phase: "morning" }) });

  show("9 June in rain: the umbrella is opened, then stood by the door; the next pass takes it from there and opens it again", async (p) => {
    const list = await pass(p);
    assert.ok(list[0].brolly && !list[0].lean, "brought out folded");
    goesUp(list, at(list, (s) => s.up && s.brolly));
    assert.ok(list.every((s) => !s.hand && !s.drops));
    assert.equal(last(list).lean, true);
    const next = await pass(p);
    assert.equal(next[0].lean, true, "by the door");
    goesUp(next, at(next, (s) => s.up));
    assert.equal(last(next).lean, true);
  }, { cfg: cfg("after", { condition: "rainy", phase: "morning" }) });

  show("9 June in the heat: a fan only once the umbrella is out of the hand", async (p) => {
    const list = await pass(p);
    assert.ok(list.some((s) => s.fan));
    assert.ok(list.every((s) => !s.fan || (s.lean && !s.brolly)));
  }, { cfg: cfg("after", { condition: "sunny", phase: "afternoon", temperature: 33 }) });

  show("11 June, fine: the same look, the umbrella is carried indoors and stays there, under a grey sky with a shrug; rain later brings it out again", async (p) => {
    const list = await pass(p);
    looksUp(list);
    noShrug(list);
    assert.equal(list.hops, 2, "two glad hops");
    assert.equal(list[0].lean, true, "by the door at first");
    assert.ok(list.some((s) => s.sky === "fine"));
    assert.ok(last(list).brolly && !last(list).lean, "gone indoors in the hand");
    assert.ok(list.every((s) => !s.umbrella && !s.drops));
    const next = await pass(p);
    strolls(next, looksUp(next));
    noShrug(next);
    await turnTo(p, { condition: "cloudy", phase: "morning" });
    const grey = await pass(p);
    shrugs(grey, looksUp(grey));
    assert.ok([...next, ...grey].every((s) => !s.lean && !s.brolly && !s.umbrella), "it stays indoors");
    await turnTo(p, { condition: "rainy", phase: "morning" });
    const wet = await pass(p);
    assert.ok(wet.some((s) => s.umbrella), "up again");
    assert.equal(last(wet).lean, true, "and left by the door");
  }, { cfg: cfg("after:2", { condition: "sunny", phase: "morning" }) });

  show("11 June in the heat: a fan after the look, before the umbrella is carried in", async (p) => {
    const list = await pass(p), out = looksUp(list), fan = at(list, (s) => s.fan);
    assert.ok(fan > out && at(list, (s) => s.brolly) > fan);
    assert.ok(list.every((s) => !s.umbrella), "no sunshade");
    assert.ok(last(list).brolly);
  }, { cfg: cfg("after:2", { condition: "sunny", phase: "afternoon", temperature: 33 }) });

  show("11 June, rain: face up, drops on the hand, a shrug, the umbrella goes up and stays by the door", async (p) => {
    const list = await pass(p), out = looksUp(list);
    assert.ok(list.some((s) => s.hand && s.drops));
    shrugs(list, out);
    goesUp(list, out);
    assert.equal(last(list).lean, true, "left out");
  }, { cfg: cfg("after:2", { condition: "rainy", phase: "morning" }) });

  show("11 June, cloudy: the same look, a shrug, the umbrella stays", async (p) => {
    const list = await pass(p);
    shrugs(list, looksUp(list));
    assert.ok(list.every((s) => !s.umbrella && !s.drops && s.lean));
  }, { cfg: cfg("after:2", { condition: "cloudy", phase: "afternoon" }) });

  // Without cards: along the bottom edge, the umbrella always with the watcher.
  const NO_CARDS = { tiles: "0", stack: "0" };
  const edge = (name, pick, wx, check) => show(`no cards, ${name}`, async (p) => {
    const list = await pass(p), vh = await p.evaluate(() => innerHeight);
    assert.equal(await p.evaluate(() => T.decor("maison").length), 0, "no house");
    assert.ok(list.every((s) => s.y < vh + 8 && s.y > vh - 24), "along the bottom edge");
    assert.ok(list.every((s) => [s.umbrella, s.brolly, s.tucked].filter(Boolean).length === 1), "one umbrella, in the hand, under the arm or up");
    await check(list, p);
  }, { cfg: cfg(pick, wx), query: NO_CARDS });
  edge("8 June in rain: the look with the umbrella under the arm, then it goes up", "day", { condition: "rainy", phase: "morning" }, (list) => {
    const out = looksUp(list);
    assert.ok(list[out].tucked);
    assert.ok(at(list, (s) => s.umbrella) > out);
    assert.equal(list.hops, 0);
  });
  edge("8 June in fog: the hand out twice, a shrug and no hop", "day", { condition: "fog", phase: "morning" }, (list) => {
    shrugs(list, twice(list, looksUp(list)));
    assert.equal(list.hops, 0);
    assert.ok(list.every((s) => !s.umbrella));
  });
  edge("9 June: one glance up on the way", "after", { condition: "sunny", phase: "morning" }, (list) => {
    assert.ok(list.some((s) => s.up && s.brolly));
    assert.ok(list.every((s) => !s.hand && !s.umbrella));
  });
  edge("11 June, fine: the look, a hop, and the umbrella is taken home the way it came; the next pass has none", "after:2", { condition: "sunny", phase: "morning" }, async (list, p) => {
    const side = (s) => Math.sign(s.x - 640);
    looksUp(list);
    noShrug(list);
    assert.ok(list.hops > 0, "a hop");
    assert.ok(side(last(list)) === side(list[0]) && last(list).tucked, "back to the side it came from, under the arm");
    const next = await pass(p);
    looksUp(next);
    assert.ok(next.every((s) => !s.umbrella && !s.brolly && !s.tucked), "put away");
    assert.notEqual(side(last(next)), side(next[0]), "and on along the edge");
  });

  // What comes and goes does it where it can be seen (the demo dashboard, at
  // phone width, where the house stands on the first pass).
  const onPhone = (name, pick, wx, fn) => show(name, fn, { cfg: cfg(pick, wx), query: { demo: "home" }, viewport: PHONE });
  // Every frame until the watcher is gone, or done(list) says enough: what f() reads.
  const frames = (p, read, ms = 60000) => p.evaluate(([src, ms]) => new Promise((done) => {
    const f = new Function(`return (${src})()`), list = [], t0 = performance.now();
    let seen = false;
    const step = () => {
      const a = document.querySelector('#skyfolk-show [data-sf-actor="watcher"]');
      seen = seen || !!a;
      const v = f();
      if (v) list.push({ t: performance.now() - t0, ...v });
      if ((seen && !a) || performance.now() - t0 > ms) done(list);
      else requestAnimationFrame(step);
    };
    step();
  }), [read.toString(), ms]);

  onPhone("on the first pass the house fades in with its door shut before the door opens", "day", { condition: "rainy", phase: "morning" }, async (p) => {
    const list = await frames(p, () => {
      const box = T.decor("maison")[0];
      return box ? { op: +getComputedStyle(box).opacity, open: +box.querySelector("[data-house]").dataset.house % 2 === 1 } : null;
    });
    assert.ok(list.some((s) => s.op > 0.1 && s.op < 0.9), "half there at some moment");
    const full = list.findIndex((s) => s.op > 0.99), open = list.findIndex((s) => s.open);
    assert.ok(full >= 0 && open > full, `the door shut until the house is all there (${full}, ${open})`);
    assert.ok(list.slice(0, open).every((s) => !s.open) && list[open].op > 0.99);
  });

  onPhone("the fan fades into the raised hand and out of it", "day", { condition: "sunny", phase: "afternoon", temperature: 33 }, async (p) => {
    const list = await frames(p, () => {
      const fan = document.querySelector('#skyfolk-show [data-sf-actor="watcher"] [data-look="fan"]');
      return { op: fan ? +getComputedStyle(fan).opacity : null };
    });
    const ops = list.filter((s) => s.op !== null).map((s) => s.op);
    const full = ops.findIndex((o) => o > 0.99), end = ops.findLastIndex((o) => o > 0.99);
    const half = (o) => o > 0.1 && o < 0.9;
    assert.ok(full >= 0, "all there for a while");
    assert.ok(ops.slice(0, full).some(half), `faint as it comes: ${ops.slice(0, 4)}`);
    assert.ok(ops.slice(end + 1).some(half), `faint as it goes: ${ops.slice(-4)}`);
  });

  for (const [name, wx] of [["rain", { condition: "rainy", phase: "morning" }], ["snow", { condition: "snowy", phase: "morning", temperature: -2 }]]) {
    onPhone(`in ${name} the umbrella closes over their head by the door before it hangs folded`, "day", wx, async (p) => {
      const list = await frames(p, () => {
        const all = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="watcher"] [data-look="umbrella"]')];
        return { w: all.map((el) => el.getBoundingClientRect().width / el.offsetWidth) };
      });
      const up = list.filter((s) => s.w.length);
      assert.ok(up.length, "the umbrella up");
      const last = up[up.length - 1];
      assert.equal(last.w.length, name === "snow" ? 2 : 1);
      assert.ok(last.w.every((w) => w < 0.7), `narrow just before it is gone: ${last.w}`);
    });
  }

  show("on its real dates (this show alone): 8 June is the day, 11 June the third after it", async (p) => {
    await until(p, () => T.stage() && sfTest.SHOW.run, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
    await p.evaluate(() => wb.setPreview({ date: "2027-06-11", condition: "cloudy", phase: "morning" }));
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().part === "after" && sfTest.SHOW.run.ctx().daysFromDay === 3, null, 30000);
  }, { cfg: { ...ONLY, preview: { date: "2027-06-08", condition: "cloudy", phase: "morning" } } });
});
