// The keep-clear zone (core/40-cards.js; docs/DECISIONS.md, "Rules for every
// show"), the cases the per-season conformance suites do not reach:
//   - the check counts particles and the visible part of glows (on actors,
//     on the show overlay, in decorations), and things animated in vw/vh as
//     fixed to the screen; a particle that grows (scale() over 1) is held
//     clear as a whole;
//   - what rise() puts on the stage shows where it was asked for;
//   - a turning rig: the core declares its reach when the rig turns through
//     the run, and the check reports a turning rig without one;
//   - a body that only wobbles (a slip) is no turning rig: its reach is not
//     raised;
//   - a weather card lower on the dashboard: the shows play above the strip,
//     clear of it (every show's main part there: keep-clear-shows.test.mjs);
//   - one row of cards right under the strip: decorations still show, on
//     the cards and lowered under the line; characters keep off them, also
//     in the shows that place their characters themselves.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, until, santaOnCard, prepareShow as prepare } from "./lib/helpers.mjs";

const h = harness();
describe("the keep-clear zone", () => {
  h.test("particles and the visible part of glows count; a particle animated in vw/vh is fixed to the screen", async (p) => {
    await santaOnCard(p, 15000);
    const r = await p.evaluate(async () => {
      const run = sfTest.SHOW.run, zone = sfTest.keepClear(wb), hits = () => sfTest.zoneHits(sfTest.showRects(), zone, innerWidth).map((x) => `${x.name}:${x.kind}:${x.why}`);
      const own = { santaGlow: sfTest.showRects().some((i) => / glow$/.test(i.name) && i.kind !== "decor") };
      // a particle in the strip
      const pt = document.createElement("div");
      pt.className = "pt";
      pt.style.cssText = `width:8px;height:8px;transform:translate(300px,${Math.round(zone.strip.top + 10)}px)`;
      run.stage.appendChild(pt);
      own.particle = hits();
      pt.remove();
      // a particle of a flyer, in vw/vh: fixed to the screen, so the top bar is no offence, the strip still is
      const fx = document.createElement("div");
      fx.className = "pt";
      run.stage.appendChild(fx);
      run.fx(fx, [{ transform: "translate(40vw,4vh)" }, { transform: "translate(41vw,4vh)" }], { duration: 60000, fill: "forwards" });
      await T.sleep(50);
      own.fixedKind = "sfFixed" in fx.dataset;
      own.fixedTop = hits();
      fx.remove();
      // a glow on an actor: one whose round box stays under the line is clear; a bigger one reaches into the strip
      const probe = run.actor(sfTest.TOOLKIT.sharedArt().umbrella, "probe");
      probe.style.transform = `translate(600px,${zone.y + 45}px)`;
      const g = run.glow(probe, 120, probe.offsetWidth / 2, probe.offsetHeight / 2);
      await T.sleep(50);
      own.smallGlow = hits().filter((x) => x.startsWith("probe"));
      g.style.cssText = "width:240px;height:240px;left:-111px;top:-111px";
      await T.sleep(50);
      own.bigGlow = hits().filter((x) => x.startsWith("probe"));
      probe.remove();
      // a glow in a decoration, high above its box
      const d = run.decorate({ id: "probe-decor", zone: "top", h: 8, pick: (cards) => cards.slice(0, 1),
        draw: (box) => { box.el.innerHTML = `<div class="glow" style="left:0;top:${-(box.y - 8)}px;width:40px;height:40px"></div>`; } });
      await T.until(() => d.boxes.size, 3000);
      own.decorGlow = hits().filter((x) => x.startsWith("probe-decor"));
      sfTest.DECOR.remove(d, false);
      return own;
    });
    assert.ok(r.santaGlow, "Santa's lantern glow at night is one of the things checked");
    assert.deepEqual(r.particle, ["pt:tied:strip"], "a particle in the strip");
    assert.equal(r.fixedKind, true, "animated in vw/vh: data-sf-fixed");
    assert.deepEqual(r.fixedTop, [], "a fixed particle over the top bar, clear of the strip");
    assert.deepEqual(r.smallGlow, [], "a glow under the line: clear");
    assert.deepEqual(r.bigGlow, ["probe glow:actor:strip"], "a bigger glow reaching into the strip");
    assert.deepEqual(r.decorGlow, ["probe-decor glow:decor:zone"], "a glow in a decoration, up in the top bar");
  }, { mode: "window", cfg: XMAS });

  h.test("a particle whose animation has yet to start is where it will start, not at the screen's corner; one without an animation is not seen", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage(), null, 15000);
    const r = await p.evaluate(async () => {
      const run = sfTest.SHOW.run, had = new Set(document.querySelectorAll("#skyfolk-show .pt"));
      sfTest.TOOLKIT.puff(run, 400, 500, { n: 3, ms: 5000 });
      const own = [...document.querySelectorAll("#skyfolk-show .pt")].filter((e) => !had.has(e));
      // a busy page: the start time lies ahead of the page's own clock
      for (const e of own) e.getAnimations()[0].startTime = document.timeline.currentTime + 60000;
      const at = own.map((e) => { const b = __rect(e); return [Math.round(b.left), Math.round(b.top)]; });
      const lone = own.map((e) => { const c = e.cloneNode(); run.stage.appendChild(c); const o = +getComputedStyle(c).opacity; c.remove(); return o; });
      own.forEach((e) => e.remove());
      return { at, lone };
    });
    assert.deepEqual(r.at, [[399, 498], [399, 498], [399, 498]]);
    assert.deepEqual(r.lone, [0, 0, 0]);
  }, { mode: "window", cfg: XMAS });

  h.test("a particle that grows about its centre (a firework's flash) is held clear as a whole, not only its corner", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage(), null, 15000);
    const r = await p.evaluate(async () => {
      const run = sfTest.SHOW.run, zone = sfTest.keepClear(wb), out = {};
      const flash = (kf) => {
        const pt = document.createElement("div");
        pt.className = "pt";
        pt.style.cssText = "width:56px;height:56px;border-radius:50%;background:#ff5a4a";
        run.stage.appendChild(pt);
        run.fx(pt, kf, { duration: 60000, fill: "forwards" });
        return pt;
      };
      const hits = (pt) => sfTest.zoneHits(sfTest.showRects(), zone, innerWidth).filter((x) => x.name === "pt").map((x) => `${x.kind}:${x.why}`);
      const rect = (pt) => pt.getBoundingClientRect();
      // asked to open high up, in the strip: held under the line at its largest
      const up = flash([{ transform: "translate(300px,20px) scale(1.3)" }, { transform: "translate(300px,20px) scale(1.3)" }]);
      await T.sleep(80);
      out.up = hits(up);
      out.upTop = rect(up).top - zone.y;
      up.remove();
      // already under the line: left as it is
      const low = flash([{ transform: "translate(300px,400px) scale(.5)" }, { transform: "translate(300px,400px) scale(1.3)" }]);
      await T.sleep(80);
      out.low = Math.round(rect(low).top + rect(low).height / 2);
      low.remove();
      return out;
    });
    assert.deepEqual(r.up, [], "the grown flash stays out of the strip and the zone");
    assert.ok(r.upTop >= -0.5, `its top at or under the line (${r.upTop} px)`);
    assert.equal(r.low, 428, "a flash well under the line keeps its place");
  }, { mode: "window", cfg: XMAS });

  h.test("rise() on the show's stage: the picture shows where it was asked for and rises from there; one asked for over the line is held on it", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage(), null, 15000);
    const r = await p.evaluate(async () => {
      const run = sfTest.SHOW.run, zone = sfTest.keepClear(wb), sp = sfTest.TOOLKIT.sharedArt().umbrella;
      const at = async (y, o) => { // its top at the start and at the end of its rise, from where it was asked for
        sfTest.TOOLKIT.rise(run, run.stage, sp, 400, y, { up: 20, dx: 0, ms: 60000, ...o });
        const el = run.stage.lastElementChild, a = el.getAnimations()[0], top = () => { const b = el.getBoundingClientRect(); return b.top + b.height / 2 - sp.h / 2; };
        a.pause();
        a.currentTime = 0;
        const start = top();
        a.currentTime = 59999;
        const end = top();
        a.cancel();
        el.remove();
        return { start: Math.round(start - (y - sp.h)), end: Math.round(end - (y - sp.h)), over: Math.round(end - zone.y) };
      };
      return { plain: await at(zone.y + 200), clear: await at(zone.y + 200, { clear: true }), high: await at(zone.y + 4), highClear: await at(zone.y + 4, { clear: true }) };
    });
    for (const k of ["plain", "clear"]) assert.deepEqual([r[k].start, r[k].end], [0, -20], `${k}: where asked, 20 px up`);
    assert.ok(r.high.over >= 0 && r.high.over <= 1, `asked for over the line: held on it (${r.high.over} px under)`);
    assert.ok(r.highClear.over >= 0 && r.highClear.end < r.highClear.start, `clear: started low enough to rise (${JSON.stringify(r.highClear)})`);
  }, { mode: "window", cfg: XMAS });

  h.test("a turning rig: the core declares its reach when it turns through the run; one turned otherwise is reported", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage(), null, 15000);
    const r = await p.evaluate(async () => {
      const run = sfTest.SHOW.run, sp = sfTest.TOOLKIT.sharedArt().umbrella;
      const rig = (name) => {
        const a = run.actor(sp, name);
        a.style.transform = "translate(500px,400px)";
        const wrap = document.createElement("div");
        wrap.style.cssText = `position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px;transform-origin:8px 16px`;
        wrap.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w}" height="${sp.h}" style="left:30px;top:-40px">`;
        a.fl.appendChild(wrap);
        return { a, wrap };
      };
      const one = rig("rig-run"), kf = [{ transform: "rotate(-40deg)" }, { transform: "rotate(25deg)" }];
      const inline = sfTest.headroom(one.a);
      run.fx(one.wrap, kf, { duration: 2000, iterations: Infinity, direction: "alternate" });
      const declared = one.a.dataset.sfReach, computed = sfTest.rigReach(one.a);
      const two = rig("rig-own");
      two.wrap.animate(kf, { duration: 2000, iterations: Infinity, direction: "alternate" });
      await T.sleep(50);
      const reasons = () => sfTest.zoneHits(sfTest.showRects(), sfTest.keepClear(wb), innerWidth).filter((x) => x.name.startsWith("rig-")).map((x) => `${x.name}:${x.why}`);
      const before = reasons();
      two.a.dataset.sfReach = "80";
      const after = reasons();
      // the highest point the turning picture reaches, measured: within the declared reach
      let top = Infinity;
      for (let i = 0; i <= 20; i++) {
        one.wrap.getAnimations()[0].currentTime = i * 100;
        top = Math.min(top, one.wrap.querySelector("img").getBoundingClientRect().top - one.a.getBoundingClientRect().top);
      }
      one.a.remove();
      two.a.remove();
      return { inline, declared, computed, before, after, top };
    });
    assert.equal(r.declared, String(r.computed), "the core declared what the rig can reach");
    assert.ok(r.computed > r.inline, `the turn reaches higher (${r.computed}) than the inline top (${r.inline})`);
    assert.ok(-r.top <= r.computed + 1, `measured ${-r.top} px above the frame, declared ${r.computed}`);
    assert.deepEqual(r.before, ["rig-own:reach"], "turned behind the run's back, without a reach: reported");
    assert.deepEqual(r.after, [], "with a declared reach: fine");
  }, { mode: "window", cfg: XMAS });

  h.test("a wobble of the body (a slip) is no turning rig: the reach is not raised, nothing is reported", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage(), null, 15000);
    const r = await p.evaluate(async () => {
      const run = sfTest.SHOW.run, a = run.actor(sfTest.TOOLKIT.sharedArt().umbrella, "rig-slip");
      a.style.transform = "translate(500px,400px)";
      const before = sfTest.headroom(a);
      run.fx(a.sq, [0, -8, 7, -5, 3, 0].map((d) => ({ transform: `rotate(${d}deg)` })), { duration: 3000 });
      await T.sleep(50);
      const out = { before, after: sfTest.headroom(a), turn: !!a.sq.sfTurn, hits: sfTest.zoneHits(sfTest.showRects(), sfTest.keepClear(wb), innerWidth).filter((x) => x.name === "rig-slip").map((x) => x.why) };
      const sp = sfTest.TOOLKIT.sharedArt().umbrella;
      run.wear(a, sp, 40, 0, "side"); // something held out to the side: a real turn lifts it high
      run.fx(a.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(150deg)" }], { duration: 3000 });
      out.dive = sfTest.headroom(a);
      a.remove();
      return out;
    });
    assert.deepEqual([r.after, r.turn, r.hits], [r.before, false, []], "a slip: the same reach, no record, no report");
    assert.ok(r.dive > r.before, `a real turn of the body still counts (${r.dive} > ${r.before})`);
  }, { mode: "window", cfg: XMAS });

  h.test("a weather card lower on the dashboard: the shows play on the cards above it, clear of the strip", async (p) => {
    const r = await p.evaluate(async () => {
      const strip = () => __rect(wb.shadowRoot.querySelector("ha-card"));
      const s0 = strip(), k = sfTest.keepClear(wb);
      const above = mock.above.map((t) => __rect(t.querySelector("hui-tile-card").shadowRoot.querySelector("ha-card")));
      const out = { strip: [s0.top, s0.bottom], floor: k.floor, y: k.y, hits: new Map(), onAbove: 0, under: 0, samples: 0, platforms: sfTest.DECOR.forPass(wb).map((c) => c.top) };
      const t0 = performance.now();
      while (performance.now() - t0 < 40000 && !(out.onAbove >= 5 && performance.now() - t0 > 15000)) {
        const s = strip(), zone = { bottom: 56, under: s.top, strip: { left: s.left, top: s.top, right: s.right, bottom: s.bottom } };
        for (const x of sfTest.zoneHits(sfTest.showRects(__rect), zone, innerWidth)) out.hits.set(`${x.why}:${x.kind}:${x.name}`, `${x.why}:${x.kind}:${x.name} at ${Math.round(x.t)}–${Math.round(x.b)}`);
        const santa = T.santa();
        if (santa && +getComputedStyle(santa).opacity > 0.5) {
          const b = __rect(santa).bottom;
          if (above.some((c) => b >= c.top - 1 && b <= c.top + 3)) out.onAbove++;
          if (b > s.top) out.under++;
        }
        out.samples++;
        await T.sleep(100);
      }
      out.hits = [...out.hits.values()];
      // scrolled until the strip is at the top: the usual zone again
      scrollTo(0, s0.top - 72);
      await T.sleep(400);
      out.scrolled = sfTest.keepClear(wb).floor;
      return out;
    });
    assert.ok(r.strip[0] > 400, `the strip sits low (${r.strip})`);
    assert.equal(r.floor, Math.floor(r.strip[0]) - 2, "the shows play above it");
    assert.equal(r.y, 58, "under the top bar");
    assert.ok(r.platforms.length >= 2 && r.platforms.every((t) => t <= r.floor), `platforms above the strip: ${r.platforms}`);
    assert.ok(r.samples >= 50, `${r.samples} samples`);
    assert.deepEqual(r.hits, [], "nothing in the strip or under it, nothing in the top bar");
    assert.ok(r.onAbove >= 5, `Santa on cards above the strip (${r.onAbove} samples)`);
    assert.equal(r.under, 0, "Santa never under the strip");
    assert.equal(r.scrolled, Infinity, "strip at the top after a scroll: the strip and everything above it");
  }, { mode: "window", cfg: XMAS, query: { above: "16" }, timeout: 90000 });

  h.test("one row of cards under the strip: a decoration still shows, lowered under the line; no character on those cards", async (p) => {
    const r = await p.evaluate(async () => {
      const ok = await T.until(() => T.decor("snowman").length, 20000);
      const zone = sfTest.keepClear(wb), cards = T.cards(), hits = new Set();
      for (let i = 0; i < 40; i++) {
        for (const x of sfTest.zoneHits(sfTest.showRects(__rect), zone, innerWidth)) hits.add(`${x.why}:${x.kind}:${x.name}`);
        await T.sleep(100);
      }
      const b = T.decor("snowman")[0], q = b && __rect(b);
      return { ok, rows: new Set(cards.map((c) => Math.round(c.t))).size, n: cards.length, standIn: sfTest.DECOR.cards.standIn, y: zone.y,
        box: q && [q.top, q.bottom], onCard: q && cards.some((c) => q.left >= c.l && q.right <= c.r && q.bottom > c.t), hits: [...hits],
        route: sfTest.route(sfTest.DECOR.forPass(wb), 22, innerWidth, innerHeight) };
    });
    assert.equal(r.rows, 1, `one row of ${r.n} cards`);
    assert.ok(r.ok, "the snowman shows");
    assert.equal(r.standIn, true, "the cards stand in for platforms");
    assert.equal(r.box[0], r.y, "lowered: its top on the line");
    assert.ok(r.onCard, "on a card");
    assert.deepEqual(r.hits, [], "nothing in the strip or above the line");
    assert.equal(r.route, null, "no route for a character on those cards");
  }, { mode: "window", cfg: { seasonal_preview: "snowman" }, query: { sections: "4", tiles: "2", stack: "0" }, timeout: 60000 });

  // Shows that place their characters on cards themselves (Paște's hen
  // or lamb, 1 Iunie's visit to a card, Ostern's fire lit at dusk):
  // the stand-ins carry their decorations (the lit fire's glow too, under
  // the line), never a character.
  const ROW = { sections: "4", tiles: "2", stack: "0" }, WIDE_ROW = { sections: "4", tiles: "1", cols: "1", stack: "0" }; // a row of tiles; a row of wide cards (room for the fire)
  for (const [id, beat, phase, query] of [["paste-ro", "day:2", "afternoon", ROW], ["unu-iunie-ro", "after:2", "afternoon", ROW], ["ostern-de", "lead:1", "dusk", WIDE_ROW]]) h.test(`one row of cards under the strip: ${id} (${beat}, ${phase}) puts no character on those cards`, async (p) => {
    await prepare(p, id, beat.split(":")[0]);
    const r = await p.evaluate(async ([id, beat, phase]) => {
      wb.setPreview({ condition: "sunny", temperature: 18, phase });
      await T.until(T.decorSettled, 30000, 50);
      const out = { tied: new Set(), actors: new Set(), hits: new Set(), decor: 0, standIn: false };
      let done = false;
      const pr = wb.playSeasonal(`${id}:${beat}`).then((v) => { done = true; return v; });
      const t0 = performance.now();
      while (!done && performance.now() - t0 < 100000) {
        const zone = sfTest.keepClear(wb);
        for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
          if (+getComputedStyle(a).opacity < 0.05) continue;
          out.actors.add(a.dataset.sfActor);
          if ("sfTied" in a.dataset) out.tied.add(a.dataset.sfActor);
        }
        for (const x of sfTest.zoneHits(sfTest.showRects(__rect), zone, innerWidth)) out.hits.add(`${x.why}:${x.kind}:${x.name}`);
        out.decor = Math.max(out.decor, document.querySelectorAll('#skyfolk-decor [data-sf-decor]:not([data-sf-weather]) .db').length);
        out.standIn = out.standIn || !!sfTest.DECOR.cards.standIn;
        out.glow = out.glow || !!document.querySelector("#skyfolk-decor [data-sf-decor] .glow");
        await T.sleep(100);
      }
      out.v = done ? await pr : "timeout";
      return { ...out, tied: [...out.tied], actors: [...out.actors], hits: [...out.hits] };
    }, [id, beat, phase]);
    assert.equal(r.v, true, "played to the end");
    assert.equal(r.standIn, true, "the cards stand in");
    assert.ok(r.decor > 0, "its decorations on the stand-ins");
    assert.ok(r.actors.length > 0, `a character shown (${r.actors})`);
    assert.deepEqual(r.tied, [], "no character on the cards (they stroll along the bottom edge)");
    // Ostern's fire glow too: the pile's box keeps room over it for the glow's visible part (#121)
    assert.deepEqual(r.hits, [], "nothing in the strip or above the line");
    if (id === "ostern-de") assert.ok(r.glow, "the fire lit, its glow on the stand-in");
  }, { mode: "window", query, timeout: 150000 });

  h.test("one row of cards under the strip: Santa strolls along the bottom edge", async (p) => {
    await until(p, () => T.santa() && +getComputedStyle(T.santa()).opacity > 0.5, null, 15000);
    const r = await p.evaluate(() => ({ b: Math.round(T.rect(T.santa()).b), vh: innerHeight, fixed: "sfFixed" in T.santa().dataset }));
    assert.deepEqual([r.b, r.fixed], [r.vh, true]);
  }, { mode: "window", cfg: XMAS, query: { sections: "4", tiles: "2", stack: "0" } });
});
