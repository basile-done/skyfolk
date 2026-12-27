// Puddles after rain (core/55-puddles.js) on the mock dashboard: the one
// history request (answered by the mock: hist=), the live log filling and
// drying, the look (ice, palettes, fog), where they lie, the card rules
// (scroll, dialog, hidden tab, reduced motion, switches, taps), snow caps and
// other decorations over them, a character's splash, and the previews.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "./lib/browser.mjs";
import { XMAS, SOON, LATER, until, only, capsSettled } from "./lib/helpers.mjs";

const h = harness();
const NONE = only(); // no show at all: the puddles are the weather's
const CLOUDY = { state: "cloudy", attributes: { temperature: 12, wind_speed: 5 } };
const MIN = 60000;
const base = (o = {}) => ({ mode: "window", cfg: NONE, wx: CLOUDY, ...o });
const q = (hist, more = {}) => ({ hist, ...more });

// The level drawn now and the puddles shown (fully faded in).
const level = (p) => p.evaluate(() => sfTest.PUDDLES.state(wb).level);
const shown = (p, timeout = SOON) => until(p, () => T.puddles().length > 0 && T.capOpacity() > 0.99 && T.decorSettled(), null, timeout);
const none = (p, timeout = SOON) => until(p, () => !T.puddles().length, null, timeout);
// The one message the card may send: exactly this, start_time 4 h before now (± 1 min).
const okMessage = (p) => p.evaluate(() => {
  const m = mock.ws[0];
  if (mock.ws.length !== 1 || !m) return `${mock.ws.length} messages`;
  const { start_time, ...rest } = m, want = { type: "history/history_during_period", entity_ids: ["weather.home"], include_start_time_state: true, significant_changes_only: true, minimal_response: true, no_attributes: true };
  if (JSON.stringify(rest) !== JSON.stringify(want)) return JSON.stringify(m);
  const off = Date.now() - 4 * 3600000 - Date.parse(start_time);
  return Math.abs(off) <= 60000 ? "ok" : `start_time off by ${off} ms`;
});
// Feed the card as Home Assistant does (state updates every few minutes)
// while the fake clock moves on `min` minutes.
async function feed(p, min, state) {
  for (let m = 0; m < min; m += 5) {
    await p.clock.fastForward(5 * MIN);
    await p.evaluate((s) => mock.setWeather(s), state);
  }
}

describe("puddles: the history request", () => {
  h.test("rain until 30 min ago: full puddles soon after the page is ready, one request, exactly the documented message", async (p) => {
    await shown(p, 5000);
    assert.equal(await level(p), 4);
    assert.equal(await okMessage(p), "ok");
    assert.deepEqual(await p.evaluate(() => mock.api), []);
    const r = await p.evaluate(() => ({ n: T.puddles().length, cards: T.cards().length, on: new Set(T.puddles().map((x) => x.card)).size }));
    assert.ok(r.on >= r.cards - 1 && r.cards >= 4, `every card carries a puddle at full level (${r.on} of ${r.cards})`);
  }, base({ query: q("rain:30") }));

  h.test("rain until 150 min ago: level 2 (no small puddles; large ones drawn small)", async (p) => {
    await shown(p);
    assert.equal(await level(p), 2);
    const st = await p.evaluate(() => [...new Set(T.puddles().map((x) => x.stage))].sort());
    assert.ok(st.every((s) => s <= 1), `stages ${st}`);
  }, base({ query: q("rain:150") }));

  for (const hist of ["dry", "empty", "fail", "junk", "nows"]) h.test(`hist=${hist}: no puddles, no error`, async (p) => {
    await p.evaluate(() => new Promise((r) => setTimeout(r, 1500)));
    assert.deepEqual(await p.evaluate(() => [!!T.capsEl(), T.puddles().length, !!T.layer(), mock.ws.length]), [false, 0, true, hist === "nows" ? 0 : 1]);
  }, base({ query: q(hist) }));

  h.test("an answer that never comes holds nothing back; a slow one: puddles join when it arrives", async (p) => {
    // sky and strip are there at once; nothing waits for the answer
    assert.deepEqual(await p.evaluate(() => [!!T.layer(), wb.shadowRoot.querySelector(".t").textContent, mock.ws.length, T.puddles().length]), [true, "Cloudy", 1, 0]);
    await p.clock.fastForward(2500);
    assert.equal(await p.evaluate(() => T.puddles().length), 0, "not yet");
    await p.clock.fastForward(1000);
    await shown(p);
  }, base({ clock: "2026-11-30T12:00:00", query: q("slow:3000:rain:10") }));

  h.test("never: the sky and a show play before any answer; after the timeout nothing, and no second call", async (p) => {
    await p.evaluate(() => { wb.playSeasonal("craciun-ro:day:1"); });
    await until(p, () => T.acts().length > 0, null, LATER);
    await p.clock.fastForward(11000);
    assert.deepEqual(await p.evaluate(() => [T.puddles().length, mock.ws.length]), [0, 1]);
  }, base({ clock: "2026-11-30T12:00:00", cfg: { ...XMAS }, query: q("never"), timeout: 90000 }));

  h.test("an answer later than 10 s is ignored", async (p) => {
    await p.clock.fastForward(11000);
    await p.clock.fastForward(5000);
    await p.evaluate(() => new Promise((r) => setTimeout(r, 300)));
    assert.deepEqual(await p.evaluate(() => [T.puddles().length, (sfTest.PUDDLES.logs.get("weather.home") || { points: [] }).points.length, mock.ws.length]), [0, 1, 1]);
  }, base({ clock: "2026-11-30T12:00:00", query: q("slow:15000:rain:10") }));

  h.test("asked once per page load: a view change, a second card, the tab hidden and shown, new states: still one call", async (p) => {
    await shown(p);
    await p.evaluate(async () => {
      mock.showView(1); await T.sleep(500); mock.showView(0); await T.sleep(500);
      mock.addCard(); await T.sleep(300);
      T.hide(true); await T.sleep(100); T.hide(false); await T.sleep(300);
      mock.setWeather("rainy"); mock.setWeather("cloudy"); mock.setSun({ elevation: 30 });
      await T.sleep(500);
    });
    assert.deepEqual(await p.evaluate(() => [mock.ws.length, mock.api]), [1, []]);
  }, base({ query: q("rain:30", { view2: "skyfolk-card" }) }));
});

describe("puddles: filling and drying", () => {
  h.test("rain starts: damp marks at once; fuller every 5 minutes; ripples only on large and medium ones; then one size down an hour, gone after 4 h", async (p) => {
    assert.equal(await p.evaluate(() => !!T.capsEl()), false);
    await p.evaluate(() => mock.setWeather("rainy"));
    await shown(p);
    assert.equal(await level(p), 1);
    assert.deepEqual(await p.evaluate(() => [...new Set(T.puddles().map((x) => x.stage))]), [0], "damp marks only");
    await p.clock.fastForward(2.5 * MIN); // read between the 5-minute steps (7.5, 12.5, … min of rain)
    await p.evaluate(() => mock.setWeather("rainy"));
    const seen = [];
    for (let i = 0; i < 4; i++) { await feed(p, 5, "rainy"); seen.push(await level(p)); }
    assert.deepEqual(seen, [2, 3, 4, 4]);
    await shown(p);
    const r = await p.evaluate(() => {
      const big = T.puddles().filter((x) => x.stage >= 2).length, rp = T.ripples();
      const on = rp.every((e) => { const b = __rect(e), x = (b.left + b.right) / 2; return T.puddles().some((q) => q.stage >= 2 && x >= q.l && x <= q.r); });
      return { big, rp: rp.length, on, running: rp.every((e) => e.querySelector("img").getAnimations().length === 1) };
    });
    assert.ok(r.big > 0 && r.rp >= r.big && r.on && r.running, JSON.stringify(r));
    await p.evaluate(() => mock.setWeather("cloudy"));
    await until(p, () => !T.ripples().length);
    const dry = [];
    for (let i = 0; i < 4; i++) { await feed(p, 60, "cloudy"); dry.push(await level(p)); }
    assert.deepEqual(dry, [3, 2, 1, 0]);
    await until(p, () => !T.capsEl(), null, SOON);
  }, base({ clock: "2026-11-30T12:00:00", timeout: 180000 }));

  h.test("pouring fills in half the time; the hot band dries in half the time", async (p) => {
    await p.evaluate(() => mock.setWeather("pouring", { temperature: 33 }));
    await feed(p, 10, "pouring");
    assert.equal(await level(p), 4);
    await p.evaluate(() => mock.setWeather("sunny", { temperature: 33 }));
    await feed(p, 60, "sunny");
    assert.equal(await level(p), 2, "two levels an hour when hot");
  }, base({ clock: "2026-11-30T12:00:00", timeout: 120000 }));

  h.test("time the card did not see counts as dry (a suspended page)", async (p) => {
    await p.evaluate(() => mock.setWeather("rainy"));
    await feed(p, 20, "rainy");
    assert.equal(await level(p), 4);
    await p.clock.fastForward(40 * MIN); // no state update in 40 minutes
    await p.evaluate(() => mock.setWeather("rainy"));
    assert.ok((await level(p)) <= 4);
    assert.ok(await p.evaluate(() => sfTest.PUDDLES.logs.get("weather.home").points.some((x) => !x.r)), "a dry point for the gap");
  }, base({ clock: "2026-11-30T12:00:00", timeout: 90000 }));
});

describe("puddles: the look", () => {
  h.test("freezing: ice, no ripples; above zero again: water", async (p) => {
    await p.evaluate(() => wb.setPreview({ condition: "rainy", temperature: -4 }));
    await shown(p);
    assert.deepEqual(await p.evaluate(() => [T.puddles().every((x) => x.ice), T.ripples().length]), [true, 0]);
    await p.evaluate(() => wb.setPreview({ condition: "rainy", temperature: 8 }));
    await until(p, () => T.puddles().length && T.puddles().every((x) => !x.ice) && T.ripples().length > 0);
  }, base());

  h.test("night, dusk and afternoon: three palettes; fog: 0.8; every image pixelated", async (p) => {
    const src = {};
    for (const phase of ["night", "dusk", "afternoon"]) {
      await p.evaluate((phase) => wb.setPreview({ condition: "cloudy", phase, puddles: 4 }), phase);
      await until(p, (ph) => sfTest.PUDDLES.cur && sfTest.PUDDLES.cur.pal === { night: "night", dusk: "low", afternoon: "day" }[ph] && T.puddles().length, phase);
      src[phase] = await p.evaluate(() => document.querySelector('[data-sf-decor="rain-puddles"] img.pd[data-stage]').src);
    }
    assert.equal(new Set(Object.values(src)).size, 3);
    await p.evaluate(() => wb.setPreview({ condition: "fog", puddles: 4 }));
    await shown(p);
    const r = await p.evaluate(() => ({
      op: [...document.querySelectorAll('[data-sf-decor="rain-puddles"] .db')].map((b) => getComputedStyle(b).opacity),
      soft: [...document.querySelectorAll('[data-sf-decor="rain-puddles"] img')].filter((i) => !/pixelated|crisp-edges/.test(getComputedStyle(i).imageRendering)).length,
    }));
    assert.ok(r.op.length && r.op.every((o) => o === "0.8"), r.op.join());
    assert.equal(r.soft, 0);
  }, base());
});

describe("puddles: where they lie", () => {
  for (const viewport of [DESKTOP, PHONE]) h.test(`${viewport.width} px: from the card tops down into the cards, inside the corners, none overlapping, never in the keep-clear zone or on the strip; the same after a scroll and a resize`, async (p) => {
    await shown(p);
    const look = () => p.evaluate(() => {
      const cs = T.cards(), ps = T.puddles(), bad = [];
      for (const x of ps) {
        const c = cs[x.card];
        if (!c) { bad.push(`off every card at ${x.l},${x.b}`); continue; }
        if (x.l < c.l + 12 - 0.5 || x.r > c.r - 12 + 0.5) bad.push(`outside the corners ${x.l}–${x.r} of ${c.l}–${c.r}`);
        if (Math.abs(x.t - c.t) > 1 || x.b - c.t > 8.5) bad.push(`not down from the top edge ${x.t}–${x.b} at ${c.t}`);
      }
      for (const a of ps) for (const b of ps) if (a !== b && a.card === b.card && Math.min(a.r, b.r) - Math.max(a.l, b.l) > 0) bad.push("two overlap");
      const s = __rect(wb.shadowRoot.querySelector("ha-card")), zone = { bottom: Math.max(56, s.bottom), under: Infinity, strip: { left: s.left, top: s.top, right: s.right, bottom: s.bottom } };
      const hits = sfTest.zoneHits(sfTest.showRects(__rect), zone, innerWidth).map((h) => `${h.why} ${h.name}`);
      const room = ps.filter((x) => x.t < zone.bottom + 2).length;
      const key = ps.map((x) => `${x.card}:${Math.round(x.l - cs[x.card].l)}:${x.stage}`).join(" ");
      return { n: ps.length, bad, hits, room, key };
    });
    const a = await look();
    assert.ok(a.n >= 2, `${a.n} puddles`);
    assert.deepEqual(a.bad, []);
    assert.deepEqual(a.hits, []);
    assert.equal(a.room, 0);
    await p.evaluate(() => { scrollBy(0, 80); });
    await until(p, () => T.capOpacity() < 0.05);
    await p.evaluate(() => { scrollBy(0, -80); });
    await shown(p);
    assert.equal((await look()).key, a.key, "the same puddles after a scroll and back");
    await p.setViewportSize({ width: viewport.width - 40, height: viewport.height });
    await until(p, () => T.capOpacity() < 0.99, null, 3000).catch(() => {});
    await shown(p);
    await p.setViewportSize(viewport);
    await until(p, () => T.capOpacity() < 0.99, null, 3000).catch(() => {});
    await shown(p);
    assert.equal((await look()).key, a.key, "the same puddles after a resize and back");
  }, base({ viewport, query: q("rain:30") }));

  h.test("the vertical stack: its outer card has none (innermost cards only)", async (p) => {
    await shown(p);
    const r = await p.evaluate(() => {
      const outer = __rect(T.deepAll((n) => n.localName === "hui-vertical-stack-card")[0].shadowRoot.querySelector("ha-card"));
      return T.puddles().filter((x) => Math.abs(x.t - outer.top) < 1.5 && x.l >= outer.left && x.r <= outer.right).length;
    });
    assert.equal(r, 0);
  }, base({ query: q("rain:30") }));

  for (const gap of ["16", "0"]) h.test(`the strip lower on the dashboard, gap ${gap}: nothing on the strip, not even on its bottom edge`, async (p) => {
    await shown(p);
    const hits = await p.evaluate(() => {
      const s = __rect(wb.shadowRoot.querySelector("ha-card"));
      return T.puddles().filter((x) => x.r > s.left && x.l < s.right && x.t < s.bottom + 2 && x.b > s.top).length;
    });
    assert.equal(hits, 0);
  }, base({ query: q("rain:30", { above: "8", gap }) }));

  h.test("fewer than two cards: none", async (p) => {
    await p.evaluate(() => new Promise((r) => setTimeout(r, 1500)));
    assert.equal(await p.evaluate(() => T.puddles().length), 0);
  }, base({ query: q("rain:30", { tiles: "0" }) }));
});

describe("puddles: the card rules", () => {
  h.test("a dialog hides them, closing returns them; a hidden tab removes them with every ripple, back without the grow; taps pass through", async (p) => {
    await shown(p);
    const tap = await p.evaluate(() => { const x = T.puddles()[0], hit = document.elementFromPoint((x.l + x.r) / 2, x.b - 1); return !!(hit && hit.closest && hit.closest("#skyfolk-decor")); });
    assert.equal(tap, false, "taps pass through");
    await p.evaluate(() => window.dispatchEvent(new CustomEvent("show-dialog")));
    await until(p, () => T.capOpacity() < 0.05);
    await p.evaluate(() => mock.closeDialog());
    await shown(p);
    await p.evaluate(() => T.hide(true));
    assert.deepEqual(await p.evaluate(() => [!!T.capsEl(), document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.isConnected && a.effect.target.closest(".rp")).length]), [false, 0]);
    await p.evaluate(() => T.hide(false));
    await until(p, () => T.puddles().length > 0);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll('[data-sf-decor="rain-puddles"] .db')].filter((b) => b.getAnimations().length).length), 0, "no grow on return");
  }, base({ query: q("rain:0") }));

  h.test("reduced motion: no puddles and no request", async (p) => {
    await p.evaluate(() => wb.setPreview({ condition: "rainy" }));
    await p.evaluate(() => new Promise((r) => setTimeout(r, 1000)));
    assert.deepEqual(await p.evaluate(() => [!!T.capsEl(), mock.ws.length, mock.api.length]), [false, 0, 0]);
  }, base({ reduced: true, query: q("rain:0") }));

  h.test("reduced motion with sf_preview=…,force: puddles", async (p) => {
    await shown(p);
  }, base({ reduced: true, hash: "sf_preview=rainy,force" }));

  for (const cfg of [{ ...NONE, seasonal: false }, { ...NONE, puddles: false }]) h.test(`${Object.keys(cfg).pop()}: false: no puddles, no request`, async (p) => {
    await p.evaluate(() => mock.setWeather("rainy"));
    await p.evaluate(() => new Promise((r) => setTimeout(r, 1000)));
    assert.deepEqual(await p.evaluate(() => [!!T.capsEl(), mock.ws.length]), [false, 0]);
  }, base({ cfg, query: q("rain:0") }));
});

describe("puddles: with snow caps, other decorations and characters", () => {
  h.test("snow caps cover them; caps gone: puddles back", async (p) => {
    await p.evaluate(() => wb.setPreview({ condition: "snowy", temperature: -3, puddles: 4 }));
    await capsSettled(p);
    assert.equal(await p.evaluate(() => T.puddles().length), 0, "under the snow");
    await p.evaluate(() => wb.setPreview({ condition: "cloudy", temperature: 3, puddles: 4 }));
    await shown(p, LATER);
    assert.equal(await p.evaluate(() => T.caps().length), 0);
  }, base({ cfg: XMAS }));

  h.test("another decoration's box over a card top: no puddle under it; when it goes, the puddle is back", async (p) => {
    await shown(p);
    const r = await p.evaluate(async () => {
      const before = T.puddles(), card = before[0].card, n = before.filter((x) => x.card === card).length;
      const c0 = sfTest.DECOR.all.find((c) => Math.abs(c.left - T.cards()[card].l) < 1 && Math.abs(c.top - T.cards()[card].t) < 1);
      const d = sfTest.DECOR.add({ id: "probe", zone: "top", inset: 0, sink: 3, h: 12, all: true, pick: (cs) => cs.filter((c) => c === c0), draw() {} }, false, wb);
      await T.sleep(1200); // the puddles fade out and back in
      const under = T.puddles().filter((x) => x.card === card).length, others = T.puddles().filter((x) => x.card !== card).length;
      sfTest.DECOR.remove(d, false);
      await T.sleep(1200); // the puddles fade out and back in
      return { n, under, others, back: T.puddles().filter((x) => x.card === card).length, all: before.length };
    });
    assert.deepEqual(r, { n: r.n, under: 0, others: r.all - r.n, back: r.n, all: r.all });
    assert.ok(r.n > 0);
  }, base({ query: q("rain:30") }));

  // Santa's pass over full puddles (cloudy, forced level 4): the splash
  // particles in the puddles' body colour.
  const santaPass = (p, temperature, ms) => p.evaluate(async ([temperature, ms]) => {
    sfTest.SHOW.FIRST = 1e9; sfTest.SHOW.stop();
    wb.setPreview({ condition: "cloudy", temperature, puddles: 4, phase: "night", rising: false });
    await T.until(() => T.puddles().length && T.decorSettled(), 30000);
    const cols = Object.values(sfTest.PUD_PAL).map((x) => x.p).map((h) => `rgb(${parseInt(h.slice(1, 3), 16)}, ${parseInt(h.slice(3, 5), 16)}, ${parseInt(h.slice(5, 7), 16)})`);
    const splash = () => [...document.querySelectorAll("#skyfolk-show .pt")].filter((e) => cols.includes(getComputedStyle(e).backgroundColor));
    const z = { decor: +getComputedStyle(document.getElementById("skyfolk-decor")).zIndex };
    wb.playSeasonal("craciun-ro:day:0");
    let first = [], santa = 0;
    const t0 = performance.now();
    while (performance.now() - t0 < ms && !first.length) { first = splash(); if (T.santa()) santa++; await T.sleep(30); }
    z.stage = T.stage() ? +getComputedStyle(T.stage()).zIndex : null;
    await T.sleep(1000);
    return { seen: first.length, santa, z, left: first.filter((e) => e.isConnected && +getComputedStyle(e).opacity > 0.05).length, ice: T.puddles().every((x) => x.ice) };
  }, [temperature, ms]);

  h.test("Santa walks through them: painted above them, tiny splashes gone a second later", async (p) => {
    const r = await santaPass(p, 8, 60000);
    assert.ok(r.seen > 0 && r.seen <= 6, `a few particles while crossing (${r.seen})`);
    assert.ok(r.z.stage > r.z.decor, `characters above the puddles (${JSON.stringify(r.z)})`);
    assert.equal(r.left, 0, "those particles are gone a second later");
  }, base({ cfg: { ...XMAS, breaks: true, play_minutes: 10 }, timeout: 120000 }));

  h.test("on ice: no splash", async (p) => {
    const r = await santaPass(p, -3, 25000);
    assert.equal(r.ice, true);
    assert.ok(r.santa > 20, "Santa walked the cards");
    assert.equal(r.seen, 0);
  }, base({ cfg: { ...XMAS, breaks: true, play_minutes: 10 }, timeout: 120000 }));
});

describe("puddles: previews", () => {
  h.test("#sf_preview=cloudy,puddles:2: level 2, the strip tag says so", async (p) => {
    await shown(p);
    assert.equal(await level(p), 2);
    assert.match(await p.evaluate(() => wb.shadowRoot.querySelector(".p").textContent), /puddles 2/);
  }, base({ hash: "sf_preview=cloudy,puddles:2" }));

  h.test("sf_puddles=4: full", async (p) => {
    await shown(p);
    assert.equal(await level(p), 4);
  }, base({ hash: "sf_puddles=4" }));

  h.test("setPreview({ puddles: 0 }) over real rain: none; clearPreview(): the real level again", async (p) => {
    await shown(p);
    await p.evaluate(() => wb.setPreview({ puddles: 0 }));
    await until(p, () => !T.capsEl());
    await p.evaluate(() => wb.clearPreview());
    await shown(p);
    assert.equal(await level(p), 4);
  }, base({ query: q("rain:30") }));
});
