// Bogojavljenje on the mock dashboard: the eve (two winds push each other to
// and fro over the bare hill and the trees bend; in a wind one wins and they
// stay bent, else stillness; water carried home) and the day (the child at
// the window, the swim to the cross of ice or of wood on wide and narrow
// cards, the cross held still, blankets handed over, water carried home, the
// empty river), and what the pictures cover on the demo dashboard.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ALONE = only("bogojavljenje-rs");
const day = (date, o) => ({ ...ALONE, preview: { date, ...o } });
const EVE = "2027-01-18", DAY = "2027-01-19";

// What the scene shows now: its name, its time, its width and every picture
// in it, with its place in the scene in art px.
const look = (p) => p.evaluate(() => {
  const box = T.decor("bg-scene")[0], root = box && box.querySelector(".bg-scene");
  if (!root) return null;
  const items = {};
  for (const e of root.children) {
    const m = /translate\((-?[\d.]+)px/.exec(e.style.transform), img = e.querySelector("img");
    items[e.dataset.k] = { s: e.dataset.s, t: e.style.transform, x: m ? +m[1] / 2 : 0, op: +e.style.opacity, flip: /scaleX\(-1\)/.test(e.firstElementChild.style.transform), img: img ? img.style.cssText + img.parentElement.style.cssText : "" };
  }
  return { scene: root.dataset.scene, at: +root.dataset.t, W: +root.dataset.w, items };
});
const scene = (p, name, at = 0, ms = 60000) => until(p, ([name, at]) => {
  const r = T.decor("bg-scene")[0] && T.decor("bg-scene")[0].querySelector(".bg-scene");
  return r && r.dataset.scene === name && +r.dataset.t >= at;
}, [name, at], ms);
const times = (p) => p.evaluate(() => { const r = T.decor("bg-scene")[0].querySelector(".bg-scene"); return sfTest.season("bogojavljenje-rs").internals.swimTimes(+r.dataset.w); });
// The scene stands on a card's top edge, inside the card and the screen.
const placed = (p) => p.evaluate(() => {
  const b = __rect(T.decor("bg-scene")[0]);
  return { box: [b.left, b.right, b.bottom, b.width].map(Math.round), on: T.cards().some((k) => Math.abs(k.t + 3 - b.bottom) < 2 && b.left >= k.l - 1 && b.right <= k.r + 1), screen: b.left >= 0 && b.right <= innerWidth + 0.5 };
});

describe("bogojavljenje-rs", () => {
  h.test("18 Jan, windy: two winds push each other to and fro over a bare hill, the trees bend with them, water is carried home, one wind wins and the trees stay bent", async (p) => {
    await scene(p, "wrestle", 3);
    const seen = [];
    for (let v = await look(p); v && v.scene === "wrestle" && v.at < 13.5; v = await look(p)) { seen.push(v); await p.waitForTimeout(150); }
    const fight = seen.filter((v) => v.items.windLeft && v.items.windRight);
    assert.ok(fight.length > 20 && fight.length === seen.length, `both winds, ${fight.length} of ${seen.length} looks`);
    const front = fight.map((v) => v.items.windRight.x);
    assert.ok(Math.max(...front) - Math.min(...front) > 10, "the front moves");
    assert.deepEqual([...new Set(fight.map((v) => v.items.tree0.flip))].sort(), [false, true], "the trees bend one way, then the other");
    assert.match(fight[0].items.w0.s, /^carry/, "a bottle carried home");
    await scene(p, "wrestle", 16.5);
    const end = await look(p);
    assert.ok(end.items.windLeft && !end.items.windRight, "one wind has won");
    assert.equal(end.items.tree0.flip, false, "bent to the right");
    assert.ok(end.items.w0, "somebody still there");
  }, { mode: "window", cfg: day(EVE, { condition: "windy", phase: "afternoon" }), timeout: 120000 });

  h.test("18 Jan at night, calm: the wrestle ends in stillness, no wind left, somebody there", async (p) => {
    await scene(p, "settle", 5);
    const mid = await look(p);
    assert.ok(mid.items.windLeft && mid.items.windRight);
    await scene(p, "settle", 12.5);
    const a = await look(p);
    await p.waitForTimeout(800);
    const b = await look(p);
    for (const v of [a, b]) assert.ok(!v.items.windLeft && !v.items.windRight && v.items.w0);
    assert.equal(a.items.tree0.img, b.items.tree0.img, "the trees still");
  }, { mode: "window", cfg: day(EVE, { condition: "cloudy", phase: "night" }), timeout: 120000 });

  // The swim, start to end: on the wide tiles of the plain mock and on a phone's narrow ones.
  const swim = (o) => async (p) => {
    await scene(p, "swim", 1);
    const start = await look(p), t = await times(p), shore = o.wide ? 71 : 37, at = (s) => scene(p, "swim", s).then(() => look(p));
    assert.equal(start.items.cross.s, `cross${o.cross}`, "on the water");
    assert.equal(start.items.bank0.s, `bank${o.bank}`);
    assert.equal(start.W >= 140, o.wide, `${start.W} art px`);
    const who = o.wide ? ["s0", "s1", "s2"] : ["s0", "s1"];
    const race = await at(t.reach - 0.8);
    for (const k of who) { assert.match(race.items[k].s, /^swim/, k); assert.ok(race.items[k].x + 1 >= shore, `${k} at ${race.items[k].x}, in the water (from ${shore})`); }
    assert.ok(race.items.s0.x > race.items.s1.x + 10, "one is ahead");
    const a = await at(t.still + 0.2);
    await p.waitForTimeout(2000);
    const b = await look(p);
    assert.equal(a.items.s0.s, `hold${o.cross}`);
    assert.deepEqual([b.items.s0.s, b.items.s0.t, b.items.s0.img], [a.items.s0.s, a.items.s0.t, a.items.s0.img], "held still");
    assert.ok(!a.items.cross && !b.items.cross, "not on the water as well");
    assert.ok(a.items.blanket0 && a.items.blanket1, "blankets held for them on the bank");
    const back = await at(t.home[0] - 0.8);
    assert.equal(back.items.s0.s, `wade${o.cross}`, "carried before his chest");
    const out = await at(t.end - 1.2);
    assert.equal(out.items.s0.s, `wrap0${o.cross}`, "the cross still in his hands, a blanket round him");
    for (const k of who.slice(1)) assert.match(out.items[k].s, /^wrap/);
    assert.ok(!Object.keys(out.items).some((k) => k.startsWith("blanket")), "all handed over");
    if (o.umbrella) assert.equal(out.items["h0-u"].s, "umbrella");
    const fit = await placed(p);
    assert.ok(fit.on && fit.screen, JSON.stringify(fit));
  };
  h.test("19 Jan, snow, a wide card: three race to the cross of ice; the first holds it still in both hands, then all get blankets on the white bank", swim({ wide: true, cross: "Ice", bank: "Snow" }),
    { mode: "window", query: { cols: "3" }, cfg: day(DAY, { condition: "snowy", temperature: -6, phase: "morning" }), timeout: 120000 });
  h.test("19 Jan in a thaw with rain, narrow cards: two race to the cross of wood, in the water and not on the bank, an umbrella on the bank", swim({ wide: false, cross: "Wood", bank: "Earth", umbrella: true }),
    { mode: "window", viewport: PHONE, query: { cols: "2", stack: "0" }, cfg: day(DAY, { condition: "rainy", temperature: 8, phase: "morning" }), timeout: 120000 });

  h.test("19 Jan before dawn: a child at a lit window, stars, a wish rises", async (p) => {
    await scene(p, "window", 8);
    const v = await look(p);
    assert.match(v.items.house.s, /^houseLit/);
    assert.equal(v.items.child.s, "looker");
    assert.ok(v.items.wish && v.items.st0 && v.items.sky);
  }, { mode: "window", cfg: day(DAY, { condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("19 Jan in the afternoon: people carry bottles of water home, on a card, inside its width, in by the door", async (p) => {
    await scene(p, "water", 2);
    const v = await look(p);
    assert.match(v.items.house.s, /^house/);
    assert.ok(Object.values(v.items).filter((i) => /^carry|^child/.test(i.s)).length >= 2);
    const fit = await placed(p);
    assert.ok(fit.on && fit.screen, JSON.stringify(fit));
    const w1 = v.items.w1.x;
    await scene(p, "water", 6);
    const u = await look(p);
    assert.ok(!u.items.w0 || u.items.w0.x < v.items.w0.x, "nearer the door, or in");
    assert.ok(u.items.w1.x < w1);
  }, { mode: "window", cfg: day(DAY, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("19 Jan at dusk, on a phone: the river empty, the bank trodden, a lamp lit, one late walker, inside the screen", async (p) => {
    await scene(p, "empty", 3);
    const v = await look(p);
    assert.match(v.items.bank0.s, /Trod$/);
    assert.ok(!v.items.cross && !v.items.s0 && v.items.lamp && v.items.w0);
    const r = await placed(p);
    assert.ok(r.on && r.screen, JSON.stringify(r));
  }, { mode: "window", viewport: PHONE, cfg: day(DAY, { condition: "cloudy", phase: "dusk" }), timeout: 120000 });

  // On the demo dashboard, nothing the scenes draw lies over the words of the card above.
  for (const [name, viewport] of [["1280 px", undefined], ["390 px", PHONE]]) for (const [part, phase, s] of [["the eve", "morning", "wrestle"], ["the day", "morning", "swim"]])
    h.test(`the demo dashboard at ${name}, ${part}: the ${s} covers no words of the cards`, async (p) => {
      await scene(p, s, 6);
      const r = await p.evaluate(() => {
        const box = T.decor("bg-scene")[0], range = document.createRange(), words = [], card = wb.shadowRoot.querySelector("ha-card");
        const ours = (n) => n.closest && n.closest(`#${sfTest.ids.SHOW_ID}, #${sfTest.ids.DECOR_ID}, #${sfTest.ids.LAYER_ID}`);
        for (const e of T.deepAll((n) => !ours(n) && !card.contains(n))) for (const t of e.childNodes) if (t.nodeType === 3 && /\S/.test(t.data) && !/^(style|script)$/.test(e.localName)) {
          range.selectNodeContents(t);
          const q = range.getBoundingClientRect();
          if (q.width > 1 && q.height > 1) words.push([t.data.trim(), q.left, q.top, q.right, q.bottom]);
        }
        const hit = [];
        for (const m of box.querySelectorAll("img")) {
          const k = __rect(m.parentElement); // the frame's window
          for (const [w, l, t, r, b] of words) if (Math.min(r, k.right) - Math.max(l, k.left) > 1 && Math.min(b, k.bottom) - Math.max(t, k.top) > 1) hit.push(`${m.closest("[data-k]").dataset.s} over "${w}"`);
        }
        return { words: words.length, hit: [...new Set(hit)] };
      });
      assert.ok(r.words > 10, `${r.words} words`);
      assert.deepEqual(r.hit, []);
    }, { mode: "window", viewport, query: { demo: "home" }, cfg: day(part === "the eve" ? EVE : DAY, { condition: "sunny", temperature: 3, phase }), timeout: 120000 });
});
