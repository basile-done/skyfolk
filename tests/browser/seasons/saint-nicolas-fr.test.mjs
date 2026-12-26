// saint-nicolas-fr on the mock dashboard: on the eve the baker's window by
// day, the things carried out at dusk, the donkey and the carrot at night; on
// the 6th the gingerbread and the orange where the carrot was and the brioche
// men, the visit, the shoes back on their rack; what rain, snow, frost and
// wind change. Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-nicolas-fr";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature: 10, ...o } });
const o = (c, more = {}) => ({ mode: "window", timeout: 120000, cfg: c, ...more });
const LONG = 60000;

// Films the show from now on, every 40 ms: window.__film, a list of { kid,
// bishop, donkey (each { x, l, r, t, b, op, w, h, flip, frames, held, wear },
// only while it is on the page and placed), items { name: { l, r, t, b, … its
// data } }, prints: their middles }.
const film = (p) => p.evaluate(() => {
  const box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, x: (r.left + r.right) / 2 }; };
  window.__film = [];
  setInterval(() => {
    const s = { items: {}, prints: [] };
    for (const e of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const b = box(e);
      if (b.b < 0) continue;
      const img = e.querySelector("img.st"), held = e.querySelector('[data-look="prop"]'), umb = e.querySelector('[data-look="umbrella"]');
      s[e.dataset.sfActor] = { ...b, w: parseFloat(e.style.width), h: parseFloat(e.style.height), op: +getComputedStyle(e).opacity, d: /scaleX\(-1\)/.test(e.querySelector(".fl").style.transform) ? -1 : 1, frames: img.width / parseFloat(e.style.width), held: held && { name: held.dataset.held, op: +getComputedStyle(held).opacity, ...box(held) }, umb: umb && box(umb), wear: [...e.querySelectorAll("[data-look]")].map((k) => k.dataset.look) };
    }
    for (const e of document.querySelectorAll('[data-sf-decor="door"] [data-sn], [data-sf-decor="things"] [data-sn]')) s.items[e.dataset.sn] = { ...box(e), ...e.dataset };
    s.prints = [...document.querySelectorAll('[data-sf-decor="trail"] [data-sn="print"]')].map((e) => box(e).x);
    const shop = document.querySelector('[data-sn="shop"]'), baker = document.querySelector('[data-sn="baker"]');
    if (shop) s.shop = { n: +shop.dataset.n, brioche: +shop.dataset.brioche, pose: +baker.dataset.pose, at: +baker.dataset.at };
    __film.push(s);
  }, 40);
});
// Waits until some picture of the film passes f (a function of the page: the picture, its index, the film).
const shot = (p, f, timeout = LONG) => until(p, `window.__film && __film.some(${f})`, null, timeout);
const reel = (p) => p.evaluate(() => __film);
const seen = (a, op = 0.5) => !!a && a.op > op;
// The figures come and go on their feet: whenever a picture shows one, its feet are on the card and it is not squashed.
function onTheirFeet(list, name) {
  const f = list.map((s) => s[name]).filter((a) => a && a.op > 0.02);
  assert.ok(f.length >= 3, `${name} seen`);
  const ground = f[Math.floor(f.length / 2)].b;
  for (const a of f) assert.ok(Math.abs(a.b - ground) <= 1.5 && Math.abs(a.r - a.l - a.w) <= 1 && Math.abs(a.b - a.t - a.h) <= 1, `${name} at ${JSON.stringify(a)}, the card at ${ground}`);
  assert.ok(f.some((a) => a.op > 0.05 && a.op < 0.9), `${name} fades`);
}
const gap = (a, b) => Math.max(a.l, b.l) - Math.min(a.r, b.r);
// The donkey is never over the shoes nor the milk (a px for rounding), whenever it is seen.
function keepsOff(list) {
  const f = list.filter((s) => seen(s.donkey, 0.02) && s.items.shoes && s.items.milk);
  assert.ok(f.length >= 3);
  for (const s of f) for (const n of ["shoes", "milk"]) assert.ok(gap(s.donkey, s.items[n]) >= -1, `the donkey over the ${n}: ${JSON.stringify([s.donkey, s.items[n]])}`);
}

describe(ID, () => {
  h.test("the eve by day: the baker sets three gingerbreads out, his hand at each; no door yet", async (p) => {
    await film(p);
    await shot(p, "(s) => s.shop && s.shop.n === 3 && s.shop.pose === 0");
    const list = (await reel(p)).filter((s) => s.shop);
    for (const n of [1, 2, 3]) assert.ok(list.some((s) => s.shop.n === n && s.shop.pose === 1 && s.shop.at === n - 1), `the hand on number ${n}`);
    assert.ok(list.every((s) => !s.shop.brioche && !s.items.house));
  }, o(cfg("lead", "sunny", "morning", { rising: true })));

  h.test("the eve at dusk: the child carries out the shoes, the milk, the oats and the carrot and sets each down where it was held", async (p) => {
    await film(p);
    await shot(p, "(s) => s.items.carrot && s.kid && s.kid.op < 0.3");
    const list = await reel(p), names = ["shoes", "milk", "oats", "carrot"];
    let last = -1;
    for (const n of names) {
      const i = list.findIndex((s) => s.kid && s.kid.held && s.kid.held.name === n), j = list.findIndex((s) => s.items[n]);
      assert.ok(i > last && j > i, `${n}: held (${i}), then by the door (${j})`);
      last = j;
      const k = list.slice(i, j).filter((s) => s.kid && s.kid.held).pop();
      assert.ok(gap(k.kid.held, list[j].items[n]) < -10 && Math.abs(k.kid.held.b - list[j].items[n].b) <= 3, `${n} is set down where it was held`);
      assert.ok(list.slice(i, j).every((s) => !s.kid || !s.kid.held || (s.kid.d > 0 ? s.kid.held.l - s.kid.x : s.kid.x - s.kid.held.r) >= 6), `${n} is held out in front`);
    }
    assert.equal(list[list.length - 1].items.milk.ice, "0", "no ice at 10 degrees");
    onTheirFeet(list, "kid");
  }, o(cfg("lead", "cloudy", "dusk", { rising: false })));

  h.test("the eve at dusk in rain: the shoes go inside the doorway from the child's hands, the umbrella in its hand", async (p) => {
    await film(p);
    await shot(p, "(s) => s.items.milk");
    const list = await reel(p), i = list.findIndex((s) => s.items.shoes), { items, kid } = list[i];
    const house = items.house, shoes = items.shoes, out = Math.sign(kid.x - house.x);
    assert.ok(shoes.l >= house.l - 1 && shoes.r <= house.r + 1 && house.open === "1" && shoes.inside === "1", "just inside the open door");
    assert.equal(kid.d, -out, "the child faces the house");
    const near = out > 0 ? kid.x - shoes.r : shoes.l - kid.x;
    assert.ok(near >= 0 && near <= 14, `the shoes at its hands: ${near} px`);
    const wet = list.filter((s) => seen(s.kid, 0.9));
    assert.ok(wet.length >= 3 && wet.every((s) => s.kid.umb && (s.kid.umb.x - s.kid.x) * s.kid.d >= 6 && (s.kid.umb.x - s.kid.x) * s.kid.d <= 14), "the shaft in front of it, at the hand");
  }, o(cfg("lead", "rainy", "dusk", { rising: false })));

  h.test("the eve's night: the donkey comes to the carrot, the bishop behind it, from the back; the carrot goes, then the oats; no prints, no ice", async (p) => {
    await film(p);
    await shot(p, "(s, i, all) => s.items.oats && s.items.oats.full === '0' && s.donkey && s.donkey.op < 0.05 && all.slice(0, i).some((q) => q.donkey && q.donkey.op > 0.9)");
    // one pass, the one that ended: a slow machine can cut a pass off after the carrot, and the next begins again with both things there
    const all = await reel(p), end = all.findIndex((s) => s.items.oats && s.items.oats.full === "0");
    const gone = all.findLastIndex((s, k) => k && k <= end && all[k - 1].items.carrot && !s.items.carrot);
    const off = all.findIndex((s, k) => k > end && !s.donkey);
    const list = all.slice(all.findLastIndex((s, k) => k < gone && !s.donkey) + 1, off < 0 ? undefined : off), i = list.indexOf(all[gone]), was = list[i - 1];
    assert.ok(gap(was.donkey, was.items.carrot) <= 0, "the donkey is at the carrot when it goes");
    assert.ok(list.slice(0, i).every((s) => !s.items.oats || s.items.oats.full === "1") && list.slice(i).every((s) => !s.items.carrot || !seen(s.donkey)), "the carrot first");
    const both = list.filter((s) => seen(s.bishop, 0.05) && seen(s.donkey, 0.05));
    assert.ok(both.length >= 3);
    for (const { bishop, donkey, items } of both) assert.ok((bishop.x - donkey.x) * (donkey.x - items.house.x) > 0, "the door, the donkey, the bishop");
    assert.ok(both.every((s) => s.bishop.frames === 1), "his back: the picture with one frame, no face");
    assert.ok(list.every((s) => !s.kid && !s.prints.length && (!s.items.milk || s.items.milk.ice === "0")));
    keepsOff(list);
    const D = list.filter((s) => seen(s.donkey, 0.9) && s.items.oats && s.items.oats.full === "1");
    assert.ok(D.some((s) => gap(s.donkey, s.items.oats) <= 0), "its muzzle at the bowl");
    onTheirFeet(list, "donkey"); onTheirFeet(list, "bishop");
  }, o(cfg("lead", "clear-night", "night", { rising: false })));

  h.test("the morning of the 6th: a gingerbread and an orange, the bowl empty; the child lifts the gingerbread and carries it in; then the brioche men", async (p) => {
    await film(p);
    await shot(p, "(s) => s.shop && s.shop.brioche && s.shop.n === 3");
    const list = await reel(p), i = list.findIndex((s) => s.kid && s.kid.held), a = list[i - 1].items, b = list[i];
    assert.ok(a.ginger && a.orange && !a.carrot && a.oats.full === "0", Object.keys(a).join());
    assert.equal(b.kid.held.name, "ginger");
    assert.ok(!b.items.ginger && b.items.orange, "one gingerbread, in its hands");
    assert.ok(Math.abs(b.kid.held.l - a.ginger.l) <= 2 && Math.abs(b.kid.held.b - a.ginger.b) <= 6, "lifted from where it lay");
    const high = list.filter((s) => s.kid && s.kid.held && s.kid.op > 0.9);
    assert.ok(high.some((s) => s.kid.b - s.kid.held.b >= 4), "off the ground");
    assert.ok(high.every((s) => (s.kid.d > 0 ? s.kid.held.l - s.kid.x : s.kid.x - s.kid.held.r) >= 6), "never at its mouth");
    assert.ok(high.some((s) => Math.abs(s.kid.x - s.items.house.x) < 8), "carried to the door");
  }, o(cfg("day", "sunny", "morning", { rising: true })));

  h.test("the afternoon of the 6th: the bishop walks up with the donkey behind him, gives the child a gingerbread and goes on, never a leap", async (p) => {
    await film(p);
    await shot(p, "(s, i, all) => s.kid && s.kid.held && s.kid.op < 0.1 && all.slice(0, i).some((q) => q.bishop && q.bishop.op > 0.9)");
    const list = await reel(p), his = list.findIndex((s) => s.bishop && s.bishop.held), its = list.findIndex((s) => s.kid && s.kid.held);
    assert.ok(his > 0 && its > his, "held out first, then the child's");
    assert.ok(list.every((s) => !(s.kid && s.kid.held && s.bishop && s.bishop.held)), "one gingerbread");
    const a = list[its - 1].bishop.held, b = list[its].kid.held;
    assert.ok(Math.abs(a.l - b.l) <= 2 && Math.abs(a.b - b.b) <= 3, `it changes hands where it is: ${JSON.stringify([a, b])}`);
    assert.ok(list.filter((s) => s.kid && s.kid.held).every((s) => (s.kid.d > 0 ? s.kid.held.l - s.kid.x : s.kid.x - s.kid.held.r) >= 6), "never at its mouth");
    for (const n of ["bishop", "donkey", "kid"]) onTheirFeet(list, n);
    const both = list.filter((s) => seen(s.bishop, 0.05) && seen(s.donkey, 0.05));
    assert.ok(both.length >= 3 && both.every((s) => gap(s.bishop, s.donkey) >= 3), "the donkey clear of the crook");
    const cards = await p.evaluate(() => T.cards());
    assert.ok(list.filter((s) => seen(s.bishop, 0.05)).every((s) => cards.some((c) => s.bishop.x >= c.l && s.bishop.x <= c.r && Math.abs(s.bishop.b - c.t) <= 6)), "on the card throughout");
    assert.ok(list.every((s) => !s.items.lamp || s.items.lamp.lit === "0"), "the lamp is out on a sunny afternoon");
    const end = list.slice(its).filter((s) => s.bishop);
    assert.ok(end[end.length - 1].bishop.op < 0.1 && Math.abs(end[end.length - 1].bishop.x - end[0].bishop.x) > 60, "he walks on and out of view");
  }, o(cfg("day", "sunny", "afternoon", { rising: false })));

  h.test("the visit in the heat: dark glasses on the child, none on the bishop", async (p) => {
    await film(p);
    await shot(p, "(s) => s.bishop && s.bishop.op > 0.9 && s.kid && s.kid.op > 0.9");
    const s = (await reel(p)).pop();
    assert.ok(s.kid.wear.includes("shades") && !s.bishop.wear.length, JSON.stringify([s.kid.wear, s.bishop.wear]));
  }, o(cfg("day", "sunny", "afternoon", { rising: false, temperature: 31 })));

  h.test("the visit in rain: an umbrella for the child, none for the bishop", async (p) => {
    await film(p);
    await shot(p, "(s) => s.bishop && s.bishop.held && s.kid");
    const s = (await reel(p)).filter((q) => q.bishop && q.bishop.held).pop();
    assert.ok(s.kid.wear.includes("umbrella") && !s.bishop.wear.includes("umbrella"), JSON.stringify([s.kid.wear, s.bishop.wear]));
  }, o(cfg("day", "rainy", "afternoon", { rising: false })));

  for (const [condition, wet] of [["cloudy", 0], ["rainy", 1]]) h.test(`the evening of the 6th, ${condition}: the rack beside the door, the peel, the hoof prints; the child bends to them`, async (p) => {
    await film(p);
    await shot(p, "(s, i, all) => s.kid && s.kid.op < 0.1 && all.slice(0, i).some((q) => q.kid && q.kid.op > 0.9)");
    const list = await reel(p), s = list.filter((q) => seen(q.kid, 0.9)).pop();
    assert.ok(s.items.rack && s.items.peel && !s.items.carrot && !s.items.shoes, Object.keys(s.items).join());
    assert.ok(gap(s.items.rack, s.items.house) >= 0, "the rack is not across the door");
    assert.ok(s.prints.length >= 4, `${s.prints.length} prints`);
    assert.equal(s.kid.wear.includes("umbrella"), !!wet);
    onTheirFeet(list, "kid");
  }, o(cfg("day", condition, "dusk", { rising: false })));

  h.test("rain at night: the shoes just inside the open door", async (p) => {
    await film(p);
    await shot(p, "(s) => s.donkey && s.donkey.op > 0.9 && s.items.shoes && s.items.shoes.inside === '1' && s.items.house.open === '1'");
  }, o(cfg("lead", "rainy", "night", { rising: false })));

  h.test("snow before dawn on the 6th: each hoof print behind the donkey, to the door; a cap on the carrot, snow on the donkey", async (p) => {
    await film(p);
    await shot(p, "(s, i, all) => s.donkey && s.donkey.op < 0.05 && all.slice(0, i).some((q) => q.items.oats && q.items.oats.full === '0' && q.donkey)");
    const all = await reel(p), end = all.findIndex((s) => s.items.oats && s.items.oats.full === "0" && seen(s.donkey)), list = all.slice(0, end + 1);
    assert.equal(list.find((s) => s.donkey).prints.length, 0, "none before it has come");
    const way = list.filter((s) => seen(s.donkey, 0.9));
    for (const s of way) { const out = Math.sign(s.donkey.x - s.items.house.x); assert.ok(s.prints.every((x) => (x - s.donkey.x) * out >= -16), "none ahead of it"); }
    assert.ok(new Set(way.map((s) => s.prints.length)).size >= 3, "one after another");
    keepsOff(all);
    const last = all.filter((s) => s.prints.length).pop(), near = (e) => Math.min(...last.prints.map((x) => Math.abs(x - e.x)));
    assert.ok(near(last.items.oats) < 36 && last.prints.every((x) => (x - last.items.oats.x) * (last.items.oats.x - last.items.house.x) > 0), "they lead up to the bowl by the door, never across the things");
    assert.ok(way[0].donkey.wear.includes("snow") && list.find((s) => s.items.carrot).items.carrot.snow === "1");
  }, o(cfg("day", "snowy", "night", { rising: true, temperature: -4 })));

  h.test("snow at dusk: the carrot is carried out plain and gets its cap by the door", async (p) => {
    await film(p);
    await shot(p, "(s) => s.items.carrot && s.items.carrot.snow === '1'");
    const list = (await reel(p)).filter((s) => s.items.carrot);
    assert.equal(list[0].items.carrot.snow, "0");
  }, o(cfg("lead", "snowy", "dusk", { rising: false, temperature: -4 })));

  h.test("fog by day: the lamp by the door is lit", async (p) => {
    await film(p);
    await shot(p, "(s) => s.items.lamp && s.items.lamp.lit === '1'");
  }, o(cfg("day", "fog", "afternoon", { rising: false })));

  // the house front is the tall part: it stands where the tile above is empty, the things beside it
  for (const phase of ["dusk", "afternoon"]) h.test(`the demo dashboard, ${phase}: the house front covers no words of the card above`, async (p) => {
    await until(p, () => document.querySelector('[data-sn="house"]') && sfTest.DECOR.state === "shown", null, LONG);
    const hit = await p.evaluate(() => {
      const q = document.querySelector('[data-sn="house"]').getBoundingClientRect(), out = [], range = document.createRange();
      for (const e of T.deepAll((n) => !(n.closest && n.closest("#skyfolk-show, #skyfolk-decor, #skyfolk-layer")))) for (const t of e.childNodes) {
        if (t.nodeType !== 3 || !/\S/.test(t.data) || /^(style|script)$/.test(e.localName)) continue;
        range.selectNodeContents(t);
        const r = range.getBoundingClientRect();
        if (Math.min(q.right, r.right) - Math.max(q.left, r.left) > 1 && Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top) > 1) out.push(t.data.trim());
      }
      return out;
    });
    assert.deepEqual(hit, []);
  }, o(cfg("day", "sunny", phase, { rising: false }), { query: { demo: "home" } }));

  h.test("snow at dawn: the night's hoof prints are still there beside the gingerbread", async (p) => {
    await film(p);
    await shot(p, "(s) => s.items.ginger && s.prints.length >= 4 && s.kid");
  }, o(cfg("day", "snowy", "dawn", { rising: true, temperature: -4 })));

  h.test("frost: a lid of ice on the milk", async (p) => {
    await film(p);
    await shot(p, "(s) => s.items.milk && s.items.milk.ice === '1'");
  }, o(cfg("day", "clear-night", "night", { rising: true, temperature: -6 })));

  for (const [condition, windy] of [["windy", true], ["clear-night", false]]) h.test(`${condition}: ${windy ? "the bishop's hand is on his mitre and the lamp swings" : "neither his hand on the mitre nor a swinging lamp"}`, async (p) => {
    // is there skin at the mitre of the bishop (his hand, art 15, 6 on the outlined grid), and does the lamp move
    await until(p, () => { const e = document.querySelector('#skyfolk-show [data-sf-actor="bishop"]'); return e && e.getBoundingClientRect().bottom > 0 && +getComputedStyle(e).opacity > 0.9; }, null, LONG);
    assert.deepEqual(await p.evaluate(async () => {
      const img = document.querySelector('#skyfolk-show [data-sf-actor="bishop"] img.st'), c = document.createElement("canvas");
      await img.decode();
      c.width = img.naturalWidth; c.height = img.naturalHeight;
      const g = c.getContext("2d"); g.drawImage(img, 0, 0);
      const [r, gr, b] = g.getImageData(16, 7, 1, 1).data;
      return [r > 200 && gr > 150 && gr < 220 && b > 120 && b < 190, document.querySelector('[data-sn="lamp"]').getAnimations().length > 0];
    }), [windy, windy]);
  }, o(cfg("lead", condition, "night", { rising: false })));

  h.test("no cards: the bishop and the donkey walk the bottom edge, one clear of the other", async (p) => {
    await film(p);
    await shot(p, "(s) => s.bishop && s.donkey && s.donkey.l > 100 && s.donkey.r < innerWidth - 100");
    const both = (await reel(p)).filter((s) => s.bishop && s.donkey && s.donkey.r > 0 && s.donkey.l < 1280);
    assert.ok(both.every((s) => gap(s.bishop, s.donkey) >= 3));
  }, o(cfg("day", "sunny", "afternoon", { rising: false }), { query: { tiles: "0", stack: "0" } }));
});
