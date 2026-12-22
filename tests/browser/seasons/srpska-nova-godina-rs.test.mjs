// Srpska nova godina on the mock dashboard: by day on 13 January the stage
// goes up in their hands and stays; in the evening a crowd stands on the square under lit lamps and
// late arrivals walk in; before dawn there is a quiet street; on the 14th
// people embrace at midnight and a family is still up; the tray of breads
// comes out of the range onto the table; in the afternoon the oak ends go on
// the embers where no one walks; in the evening the square is empty and the
// stage comes down. Scrolling, dialogs, keep-clear and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "srpska-nova-godina-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, preview) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview });
const there = (p, sel, timeout = 30000) => until(p, (s) => !!document.querySelector(s), sel, timeout);
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
const SQUARE = '[data-sf-decor="square"]';

// The story as it happens, noted on every change (T_LOG: [{ t, stage, worker, planks, hands, trays, held, oven, buns }]):
// stage -1: none; worker: a worker shown at the square; hands: per worker 0 out of sight, 1 empty-handed, 2 with a plank;
// buns: who holds a bread (index of the family).
const record = (p) => p.evaluate(() => {
  window.T_LOG = [];
  const q = (s) => [...document.querySelectorAll(s)], shown = (a) => +getComputedStyle(a).opacity > 0.5;
  const at = () => {
    const sq = document.querySelector('[data-sf-decor="square"] .db') || document.querySelector('[data-sf-decor="square"]'), st = q("[data-stage]").at(-1);
    const b = sq && sq.getBoundingClientRect(), oven = q("[data-range]").at(-1), fam = q('#skyfolk-show [data-sf-actor="family"]');
    const seen = (a) => { const v = a.getBoundingClientRect(); return shown(a) && v.right > 0 && v.left < innerWidth && v.top < innerHeight; };
    return {
      hands: q('#skyfolk-show [data-sf-actor="worker"]').map((a) => (seen(a) ? (a.querySelector('[data-look="plank"]') ? 2 : 1) : 0)).join(""),
      stage: st ? +st.dataset.stage : -1,
      worker: q('#skyfolk-show [data-sf-actor="worker"]').filter((a) => shown(a) && b && a.getBoundingClientRect().left < b.right && a.getBoundingClientRect().right > b.left).length,
      planks: q('#skyfolk-show [data-look="plank"]').length, trays: q("[data-tray]").length, held: q('#skyfolk-show [data-look="tray"]').length,
      oven: oven ? +oven.dataset.range : -1, buns: fam.findIndex((a) => a.querySelector('[data-look="bun"]')), shown: sfTest.DECOR.state === "shown",
    };
  };
  let last = "";
  const tick = () => {
    const v = at(), s = JSON.stringify(v);
    if (s !== last) T_LOG.push({ t: performance.now(), ...v });
    last = s;
    requestAnimationFrame(tick);
  };
  tick();
});
const log = (p) => p.evaluate(() => T_LOG);
// The values of k as they came, without repeats.
const runOf = (l, k) => l.map((x) => x[k]).filter((v, i, a) => !i || v !== a[i - 1]);
// The changes of the stage: each with a worker at the square.
const withHands = (l) => l.forEach((x, i) => { if (i && x.stage !== l[i - 1].stage && l[i - 1].shown && x.shown) assert.ok(x.worker > 0, `stage ${l[i - 1].stage} to ${x.stage} with nobody there`); });
// No plank comes or goes in a hand in plain view, but as the stage changes.
const noTrick = (l) => l.forEach((x, i) => {
  const was = i && l[i - 1];
  if (was && was.shown && x.shown && x.stage === was.stage) [...x.hands].forEach((v, j) => assert.ok(!(+v && +was.hands[j] && v !== was.hands[j]), `a plank ${v > 1 ? "from" : "into"} nowhere at stage ${x.stage}`));
});
// What the decorations `id` cover: n, the icons, buttons and slider handles
// of the demo's cards under their boxes; ink, the words and controls the
// core finds there (px²); up, how high they reach over their card.
const covered = (p, id) => p.evaluate((name) => {
  const ours = (n) => n.closest && n.closest(`#${sfTest.ids.SHOW_ID}, #${sfTest.ids.DECOR_ID}, #${sfTest.ids.LAYER_ID}`);
  const small = T.deepAll((n) => !ours(n)).filter((e) => e.localName === "svg" || e.matches(".sl .kn, .vol i, .tg .b, .bt span")).map((e) => ({ el: e.localName === "svg" ? "svg" : e.className || "volume", r: e.getBoundingClientRect() })).filter(({ r }) => r.width > 1 && r.width <= 48);
  const hit = [];
  let boxes = 0, ink = 0, up = 0;
  for (const d of sfTest.DECOR.list) if (d.id === name && !d.dead) for (const b of d.boxes.values()) {
    boxes++;
    const c = sfTest.DECOR.forDecor(wb).find((k) => k.el === b.card.el);
    up = Math.max(up, c.top - b.y);
    ink += sfTest.TOOLKIT.inkCost({ top: c.top, ink: c.ink.filter((q) => q.k >= 1) }, b.x, b.w, c.top - b.y);
    for (const { el, r } of small) if (Math.min(b.x + b.w, r.right) - Math.max(b.x, r.left) > 2 && Math.min(b.y + b.h, r.bottom) - Math.max(b.y, r.top) > 2) hit.push(el);
  }
  return { hit, boxes, ink, up, small: small.length };
}, id);
// A dashboard whose cards all lie right under the strip: nobody can walk on them.
const ONE_ROW = { sections: 1, tiles: 2, cols: 2 };
const NIGHT = { condition: "clear-night", phase: "night", rising: false };

describe("srpska-nova-godina-rs", () => {
  h.test("13 January by day: two people carry planks, the stage rises step by step in their hands, and then it stays", async (p) => {
    await record(p);
    await until(p, () => T_LOG.some((x) => x.stage === 3), null, 60000);
    // the next pass: they come again with planks, and the stage stands
    await until(p, () => { const i = T_LOG.findIndex((x) => x.stage === 3), gone = T_LOG.findIndex((x, j) => j > i && !x.worker && !x.planks); return gone > 0 && T_LOG.slice(gone).some((x) => x.worker && x.planks); }, null, 60000);
    const l = await log(p);
    assert.deepEqual(runOf(l, "stage"), [-1, 0, 1, 2, 3]);
    withHands(l);
    noTrick(l);
    assert.ok(l.some((x) => x.planks === 2), "both carry");
    assert.equal(await count(p, `${SQUARE} [data-p]`), 0, "no crowd yet");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), timeout: 150000 });

  h.test("a scroll halts the work: the stage stands as it was until someone comes back to it", async (p) => {
    await record(p);
    await until(p, () => T_LOG.some((x) => x.stage === 0), null, 60000);
    await p.evaluate(() => T.scrollBy(60));
    await until(p, () => { const a = T_LOG.at(-1); return a.shown && a.stage >= 1; }, null, 60000);
    const l = await log(p);
    assert.deepEqual(runOf(l.filter((x) => x.shown && x.stage >= 0), "stage"), [0, 1]);
    withHands(l);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), timeout: 150000 });

  h.test("13 January in the evening: the crowd, the players, the lit lamps, a knot elsewhere, late arrivals", async (p) => {
    await there(p, `${SQUARE} [data-p]`);
    assert.ok((await count(p, `${SQUARE} [data-p]`)) >= 20, "a crowd");
    assert.equal(await count(p, `${SQUARE} [data-player]`), 3);
    assert.ok((await count(p, `${SQUARE} [data-lit]`)) >= 4, "lit lamps");
    assert.ok((await count(p, '[data-sf-decor="knot"] [data-p]')) >= 3, "more people on another card");
    await there(p, actor("neighbour"));
  }, { mode: "window", cfg: cfg("lead", NIGHT), timeout: 90000 });

  for (const [part, preview, stage] of [["lead", { condition: "sunny", phase: "afternoon" }, 3], ["day", { condition: "partlycloudy", phase: "dusk" }, -1]]) {
    h.test(`no room to walk on the card: the stage still ${stage > 0 ? "goes up" : "comes down, and the square is empty"} as they pass by`, async (p) => {
      await record(p);
      await there(p, actor("worker"));
      assert.ok(await p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return r.bottom >= innerHeight - 2 && r.top > document.querySelector('[data-sf-decor="square"] .db').getBoundingClientRect().bottom; }, actor("worker")), "along the bottom of the screen, under the square");
      await until(p, (k) => T_LOG.at(-1).stage === k && T_LOG.at(-1).shown, stage, 90000);
      const l = (await log(p)).filter((x, i, all) => x.stage >= 0 || i > all.findIndex((y) => y.stage >= 0));
      assert.deepEqual(runOf(l, "stage"), stage > 0 ? [0, 1, 2, 3] : [3, 2, 1, 0, -1]);
      if (stage < 0) await there(p, actor("neighbour"), 60000); // the passer-by of the empty square
    }, { mode: "window", query: ONE_ROW, cfg: cfg(part, preview), timeout: 180000 });
  }

  h.test("no room to walk on the card in the morning: the trays still come to the table", async (p) => {
    await there(p, `${actor("baker")} [data-look="tray"]`);
    await until(p, () => document.querySelectorAll('[data-sf-decor="kitchen"] .db:last-child [data-tray]').length === 2, null, 60000);
  }, { mode: "window", query: ONE_ROW, cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  // Each scene's decorations; the ones a narrow screen may leave out.
  const PLACES = [["welcome", cfg("lead", NIGHT), ["square", "knot"]], ["midnight", cfg("day", { ...NIGHT, rising: true }), ["square", "knot", "room"]], ["table", cfg("day", { condition: "cloudy", phase: "afternoon" }), ["kitchen", "hearth"]]];
  for (const [name, viewport] of [["1280", DESKTOP], ["390", PHONE]]) for (const [scene, conf, ids] of PLACES) {
    h.test(`on a real dashboard, ${name} px wide, ${scene}: no words, button, icon or slider handle is covered, but the volume line behind the square`, async (p) => {
      await until(p, (s) => sfTest.DECOR.state === "shown" && s.every((id) => document.querySelector(`[data-sf-decor="${id}"]`)), ids.filter((id) => id !== "room" || name === "1280"), 30000);
      for (const id of ids) {
        const c = await covered(p, id), big = id === "square" || id === "kitchen";
        assert.ok(c.small >= 10 && (c.boxes >= 1 || (id === "room" && name === "390")), `${id}: ${JSON.stringify(c)}`);
        assert.ok(c.up <= 62, `${id} is ${c.up} px tall over its card`);
        assert.deepEqual(c.hit.filter((v) => !(big && v === "volume")), [], id);
        if (!big) assert.equal(Math.round(c.ink), 0, `${id} covers words or a control`);
        else assert.ok(c.ink < 700, `${id}: ${c.ink} px² of the line`);
      }
    }, { mode: "window", viewport, query: { demo: "home" }, cfg: conf, timeout: 60000 });
  }

  h.test("nobody leaves by a jump across the dashboard: the baker goes off on her card's side of the screen", async (p) => {
    await there(p, actor("baker"));
    const far = await p.evaluate(async (s) => {
      const b = [...sfTest.DECOR.list.find((d) => d.id === "kitchen").boxes.values()][0], r = b.card.el.getBoundingClientRect();
      let max = -Infinity, min = Infinity;
      for (let a; (a = document.querySelector(s)); ) { const v = a.getBoundingClientRect(); max = Math.max(max, v.left); min = Math.min(min, v.right); await T.frames(1); }
      return { max, min, right: r.right, vw: innerWidth };
    }, actor("baker"));
    assert.ok(far.right < far.vw / 2, "a card on the left");
    assert.ok(far.max < far.right, JSON.stringify(far));
    assert.ok(far.min < 10, "gone at the left");
  }, { mode: "window", viewport: DESKTOP, query: { demo: "home" }, cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("in the snow at midnight: snow on every head, the children's and the pairs' too, and halos", async (p) => {
    await there(p, `${SQUARE} [data-hug]`);
    await until(p, (s) => document.querySelectorAll(`${s} .db`).length <= 1, SQUARE); // the cross-fade over
    const bare = await p.evaluate((s) => [...document.querySelectorAll(`${s} [data-p], ${s} [data-hug]`)].filter((e) => !e.querySelector("[data-snow]")).length, SQUARE);
    assert.equal(bare, 0);
    assert.ok((await count(p, `${SQUARE} [data-kid] [data-snow]`)) >= 4, "children");
    const [bulbs, halos] = [await count(p, `${SQUARE} [data-bulb]`), await count(p, `${SQUARE} [data-halo]`)];
    assert.ok(bulbs >= 4);
    assert.equal(halos, bulbs, "a wide halo round each lamp");
    // the frost: some stamp, a child among them
    const stamp = await p.evaluate((s) => [...document.querySelectorAll(`${s} [data-p]`)].filter((e) => e.querySelector(".sn-body img").getAnimations().length).map((e) => "kid" in e.dataset), SQUARE);
    assert.ok(stamp.length >= 5 && stamp.includes(true) && stamp.includes(false), JSON.stringify(stamp));
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "night", rising: true, temperature: -8 }), timeout: 60000 });

  h.test("in the rain at midnight: umbrellas over the crowd and over each pair; nobody stamps, no halos", async (p) => {
    await there(p, `${SQUARE} [data-hug]`);
    assert.ok((await count(p, `${SQUARE} [data-p] [data-umbrella]`)) >= 5);
    assert.equal(await p.evaluate((s) => [...document.querySelectorAll(`${s} [data-hug]`)].filter((e) => !e.querySelector("[data-umbrella]")).length, SQUARE), 0);
    assert.equal(await count(p, `${SQUARE} [data-snow]`), 0);
    assert.equal(await p.evaluate((s) => [...document.querySelectorAll(`${s} [data-p] .sn-body img`)].filter((e) => e.getAnimations().length).length, SQUARE), 0);
    assert.equal(await count(p, `${SQUARE} [data-halo]`), 0);
    assert.ok((await count(p, `${SQUARE} [data-lit]`)) >= 4, "lit all the same");
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "night", rising: true, temperature: 8 }), timeout: 60000 });

  h.test("in the wind the lamps swing on their strings; in the cold the crowd's breath shows", async (p) => {
    await there(p, `${SQUARE} [data-bulb]`);
    assert.equal(await p.evaluate((s) => [...document.querySelectorAll(`${s} [data-bulb]`)].filter((e) => !e.getAnimations().length).length, SQUARE), 0);
    // each with its glow
    assert.equal(await p.evaluate((s) => [...document.querySelectorAll(`${s} [data-bulb]`)].filter((e) => !e.querySelector("[data-lit]")).length, SQUARE), 0, "the glow swings with its bulb");
    // breath: puffs put into the decoration's group beside its box
    await until(p, (s) => [...document.querySelector(s).children].some((e) => e.getAnimations().length && !e.querySelector("[data-stage]") && !e.matches(".db")), SQUARE, 15000);
  }, { mode: "window", cfg: cfg("lead", { condition: "windy", phase: "night", rising: false, temperature: 0 }), timeout: 60000 });

  h.test("a windy street before dawn: a post's lamp does not swing", async (p) => {
    await there(p, `${SQUARE} [data-post-lamp]`);
    await until(p, (s) => sfTest.DECOR.state === "shown" && !document.querySelector(s).closest(".db").getAnimations().length, `${SQUARE} [data-post-lamp]`);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll("[data-post-lamp]")].filter((e) => e.closest("[data-bulb]") || e.getAnimations({ subtree: true }).length).length), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "windy", phase: "night", rising: true, temperature: 0 }), timeout: 60000 });

  h.test("before dawn on the 13th: a quiet street, a lit house, one passer-by, no crowd", async (p) => {
    await there(p, actor("neighbour"));
    await there(p, `${SQUARE} [data-house="1"]`);
    assert.equal(await count(p, actor("neighbour")), 1);
    assert.equal(await count(p, "[data-sf-decor] [data-p]"), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("midnight: people embrace on the square and go on; two more join them; a family is still up", async (p) => {
    await there(p, `${SQUARE} [data-p]`);
    assert.equal(await count(p, `${SQUARE} [data-hug]`), 0, "not yet");
    await there(p, `${SQUARE} [data-hug]`);
    await there(p, '[data-sf-decor="room"]');
    await until(p, (s) => document.querySelectorAll(s).length === 2, actor("neighbour"), 30000);
    await until(p, (s) => !document.querySelector(s), actor("neighbour"), 60000);
    await there(p, actor("neighbour"));
    assert.ok((await count(p, `${SQUARE} [data-hug]`)) >= 1, "the next pass begins with them");
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("the morning: she carries the tray from the range, before her, to the table; the next one joins it", async (p) => {
    await there(p, '[data-sf-decor="kitchen"] [data-range="0"]');
    await record(p);
    await there(p, `${actor("baker")} [data-look="tray"]`);
    // mid-walk: the tray before her, over her feet and under her eyes
    await until(p, () => T_LOG.at(-1).held === 1 && T_LOG.at(-1).oven === 0, null, 15000);
    const g = await p.evaluate((s) => {
      const a = document.querySelector(s), b = a.getBoundingClientRect(), t = a.querySelector('[data-look="tray"]').getBoundingClientRect(), right = !/scaleX\(-1\)/.test(a.fl.style.transform);
      return { over: right ? b.right - t.left : t.right - b.left, w: b.width, feet: b.bottom - t.bottom, head: t.top - b.top };
    }, actor("baker"));
    assert.ok(g.over <= g.w * 0.4, `the tray covers ${g.over} of her ${g.w} px`);
    assert.ok(g.feet >= 6 && g.head >= 8, JSON.stringify(g));
    await until(p, () => T_LOG.some((x) => x.trays === 2), null, 60000);
    const l = await log(p);
    assert.deepEqual(runOf(l, "trays"), [0, 1, 2], "each tray stays");
    l.forEach((x, i) => { if (i && x.trays > l[i - 1].trays) assert.ok(l[i - 1].held === 1 && x.held === 0, "it comes out of her hands"); });
    assert.ok(l.findIndex((x) => x.oven === 1) < l.findIndex((x) => x.held === 1), "the oven first");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("a scroll before the oven is open: no tray appears by itself; with the oven open, it is shut", async (p) => {
    await record(p);
    await there(p, actor("baker"));
    await p.evaluate(() => T.scrollBy(60));
    await until(p, () => T_LOG.at(-1).oven === 1, null, 60000);
    assert.ok((await log(p)).every((x) => x.trays === 0), "none yet");
    // while the page goes on scrolling no new pass can begin: she shuts it as she goes
    await p.evaluate(() => { let d = -30; window.T_SCROLL = setInterval(() => T.scrollBy((d = -d)), 150); });
    await until(p, () => sfTest.DECOR.list.find((d) => d.id === "kitchen").data.door === false);
    await p.evaluate(() => clearInterval(T_SCROLL));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("the afternoon: the breads on the table, one handed to a child; the oak ends on the embers and staying, with no one on that card", async (p) => {
    await record(p);
    await there(p, '[data-sf-decor="kitchen"] [data-tray]');
    await until(p, () => T_LOG.some((x) => x.buns === 1), null, 40000);
    assert.deepEqual(runOf(await log(p), "buns").slice(0, 3), [-1, 0, 1], "from the grown-up to the child");
    await there(p, '[data-sf-decor="hearth"] [data-oak="1"]', 60000);
    await until(p, () => !document.querySelector('[data-oak="0"]'));
    const near = await p.evaluate(async () => {
      let hits = 0;
      for (let i = 0; i < 150; i++) {
        if (document.querySelector('[data-oak="0"]')) hits += 1000; // off the embers again
        const f = document.querySelector('[data-sf-decor="hearth"] [data-oak]').getBoundingClientRect();
        for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
          const r = a.getBoundingClientRect();
          if (+getComputedStyle(a).opacity > 0.5 && r.left < f.right && r.right > f.left && r.top < f.bottom && r.bottom > f.top) hits++;
        }
        await T.sleep(100);
      }
      return hits;
    });
    assert.equal(near, 0);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "afternoon" }), timeout: 120000 });

  h.test("the evening of the 14th: no crowd, the stage carried off step by step, then the empty square", async (p) => {
    await there(p, `${SQUARE} [data-stage="3"]`);
    await record(p);
    await until(p, () => T_LOG.at(-1).stage === -1 && T_LOG.at(-1).shown, null, 60000);
    await there(p, actor("neighbour"), 60000); // the next pass: a passer-by on the empty square
    const l = await log(p);
    assert.deepEqual(runOf(l, "stage"), [3, 2, 1, 0, -1]);
    withHands(l);
    noTrick(l);
    assert.equal(await count(p, "[data-sf-decor] [data-p]"), 0);
    assert.equal(await count(p, `${SQUARE} [data-house="1"]`), 1, "a lit house still");
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), timeout: 150000 });

  h.test("on its real dates: 13 January 2027 is the welcome, the 14th the day", async (p) => {
    await there(p, SQUARE);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
    await p.evaluate(() => wb.setPreview({ date: "2027-01-14", condition: "sunny", phase: "morning" }));
    await there(p, '[data-sf-decor="kitchen"]', 90000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-13", condition: "clear-night", phase: "night" } }, timeout: 150000 });
});
