// Keti Koti on the mock dashboard: the review links, line by line. The
// remembering (stone, wreath, bowed heads, no notes), the home (lamp, pot,
// garland, sharing, table), the parade and each weather's change. Scrolling,
// dialogs and teardown: the conformance suites, and one stop halfway here.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "keti-koti-nl";
const cfg = (part, phase, rising, wx = {}) => ({ ...only(ID), shows: { cultures: ["netherlands"] }, seasonal_preview: `${ID}:${part}`, preview: { date: part === "lead" ? "2027-06-30" : "2027-07-01", temperature: 18, condition: "sunny", phase, rising, ...wx } });
const AFTERNOON = (wx) => cfg("day", "afternoon", false, wx);

// A recorder, every 100 ms: who is seen, in what, and what stands.
const install = (p) => p.evaluate(() => {
  const W = (window.__w = []);
  const seen = (e) => +getComputedStyle(e).opacity > 0.4;
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => {
      const r = a.getBoundingClientRect(), img = a.querySelector("img.st");
      return {
        name: a.dataset.sfActor, bowl: a.dataset.bowl || "", peel: a.dataset.peel || "", load: a.dataset.load || "", ladle: a.dataset.ladle || "", pale: !!a.style.filter, coat: a.dataset.coat, parasol: a.dataset.parasol, hands: a.dataset.hands, hot: a.dataset.hot, turn: a.dataset.turn || "",
        frame: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : 0,
        x: r.left + r.width / 2, bottom: r.bottom, held: [...a.querySelectorAll("img[data-look]")].filter((i) => !i.closest("[data-sf-leaving]")).map((i) => i.dataset.look),
      };
    });
    const q = (s) => [...document.querySelectorAll(`[data-sf-decor^="kk-"] ${s}`)];
    W.push({
      actors, notes: [...root.querySelectorAll("div")].some((d) => d.parentElement.dataset.sfActor && d.parentElement.dataset.sfActor.match(/drum|horn/) && d.getAnimations().length),
      stone: q('[data-kk="stone"]').length, wreath: q('[data-kk="wreath"]').length, drips: q('[data-kk="drip"]').length,
      wall: q('[data-kk="wall"]').length, table: q('[data-kk="table"]').length, pot: q('[data-kk="pot"]').length, garland: q('[data-kk="garland"]').length,
      halo: q('[data-kk="halo"]').length, lamp: q('[data-kk="lamp"][data-lit="1"]').length, hang: +((q('[data-kk="hang"]')[0] || {}).dataset || {}).n || 0, up: ((q('[data-kk="hang"]')[0] || {}).dataset || {}).up === "1", sweet: q('[data-kk="sweet"]').length, empties: q('[data-kk="empty"]').length, root: q('[data-kk="root"]').length,
      places: [...root.querySelectorAll('[data-kk="place"]')].filter(seen).length,
      umbrella: !!root.querySelector('[data-look="umbrella"]'), vw: innerWidth, vh: innerHeight,
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => window.__w);
const has = (s, name) => s.actors.find((a) => a.name === name);
const all = (s, re) => s.actors.filter((a) => re.test(a.name));
const wait = (p, fn, ms = 60000) => until(p, fn, null, ms);
const WOMEN = /^w\d$/;

describe("Keti Koti", () => {
  h.test("1: the parade: women under parasols behind the drum and trumpet, then 2: the turn, then 3: the neighbour helps, the woman and the child get bowls, all four eat", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.actors.filter((a) => /^w\d$/.test(a.name) && a.turn === "turnB").length === 3));
    await wait(p, () => window.__w.some((s) => s.actors.filter((a) => a.bowl === "2").length === 4), 100000);
    const r = await rec(p);
    const full = r.find((s) => all(s, WOMEN).length === 3 && has(s, "horn") && has(s, "drum"));
    assert.ok(full);
    assert.ok(all(full, WOMEN).every((a) => a.parasol === "open" && a.hands === "1" && a.coat === "0"));
    assert.ok(has(full, "horn").x < Math.min(...all(full, WOMEN).map((a) => a.x)), "the trumpet ahead");
    const xs = all(full, WOMEN).map((a) => a.x).sort((a, b) => a - b);
    xs.slice(1).forEach((x, i) => assert.ok(x - xs[i] > 30, "no parasol over a neighbour's face"));
    assert.ok(r.some((s) => has(s, "grandmother")) && r.some((s) => has(s, "neighbour")));
    assert.ok(r.some((s) => s.notes), "notes over the music");
    const first = (name, level) => r.findIndex((s) => has(s, name) && has(s, name).bowl === level);
    const empty = first("neighbour", "0"), woman = first("woman", "2"), child = first("child", "2"), gran = first("grandmother", "2");
    assert.ok(empty >= 0 && first("neighbour", "2") > empty, "his bowl is filled while he holds it");
    assert.ok(woman > empty && child > woman && gran > child, "the woman first, the child second, then the grandmother");
    assert.equal(r[empty].empties, 3, "taken from the bowls on the table");
    assert.ok(r[woman].pot && r[woman].table && r[woman].garland);
    assert.ok(r.every((s) => !s.umbrella && !s.stone));
  }, { cfg: AFTERNOON(), timeout: 150000 });

  h.test("4 and 5: the morning: a wreath leant against a bare stone by two, heads bowed, no notes; then the parade", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.actors.some((a) => a.name === "drum")), 90000);
    const r = await rec(p);
    const first = r.find((s) => s.stone);
    assert.equal(first.wreath, 0, "the stone is bare at the start");
    assert.ok(r.some((s) => has(s, "wreath") && has(s, "bearer-a") && has(s, "bearer-b")), "carried by two");
    const laid = r.filter((s) => s.wreath && s.actors.length === 4);
    assert.ok(laid.length >= 30, "all five (the child in the grandmother's picture) stand with the wreath");
    const stands = laid.find((s) => ["bearer-a", "bearer-b"].every((n) => has(s, n).frame === 5));
    assert.ok(stands, "heads bowed");
    assert.ok(r.slice(0, r.findIndex((s) => has(s, "drum") || has(s, "horn"))).every((s) => !s.notes && !s.wall), "no music while they remember");
  }, { cfg: cfg("day", "morning", true), timeout: 150000 });

  h.test("6: dawn: people wait at the bare stone, one with the wreath on the arm", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.actors.length === 3));
    const r = await rec(p), s = r.find((k) => k.actors.length === 3);
    assert.deepEqual(s.actors.map((a) => a.name).sort(), ["grandmother", "holder", "woman"]);
    assert.ok(s.stone && !s.wreath);
  }, { cfg: cfg("day", "dawn", true) });

  h.test("7: night: four at the table under the garland by a lamp", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.actors.length === 4));
    const s = (await rec(p)).find((k) => k.actors.length === 4);
    assert.deepEqual(s.actors.map((a) => a.name).sort(), ["child", "grandmother", "man", "woman"]);
    assert.ok(s.table && s.garland && s.lamp && s.halo);
    assert.equal(s.places, 4, "a bowl each");
    assert.ok((await rec(p)).some((k) => k.places === 4 && !k.actors.length), "the bowls stand before anybody sits");
  }, { cfg: cfg("day", "night", false, { condition: "clear-night" }) });

  h.test("8: 30 June dusk: heads bowed at the stone, no notes, no parade", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.wreath && s.actors.length === 3 && s.actors.every((a) => a.frame === (a.name === "grandmother" ? 11 : 5))));
    const r = await rec(p);
    assert.ok(r.every((s) => !s.notes && !has(s, "drum") && !s.garland));
  }, { cfg: cfg("lead", "dusk", false) });

  h.test("9: 30 June night: paper flowers tied to a string at the table, the end held up", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.up), 40000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.hang === 1) && r.some((s) => s.hang === 3));
    assert.ok(r.every((s) => !s.garland), "not on the wall yet");
  }, { cfg: cfg("lead", "night", false, { condition: "clear-night" }) });

  h.test("10: 30 June morning: a root peeled with a knife, a sweet potato brought, the pot stirred", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.actors.some((a) => a.ladle)), 40000);
    const r = await rec(p);
    assert.ok(r.some((s) => has(s, "grandmother") && has(s, "grandmother").peel && !s.root), "peeled in her hands");
    assert.ok(r.some((s) => has(s, "child") && has(s, "child").load === "sweet"));
    assert.ok(r.some((s) => s.sweet), "set down on the table");
    assert.ok(r.some((s) => s.pot && s.table));
  }, { cfg: cfg("lead", "morning", true) });

  h.test("11: small hours: the grandmother at the window with the lamp", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.actors.some((a) => a.name === "grandmother")) && window.__w.at(-1).actors.length === 0);
    const r = await rec(p), s = r.find((k) => has(k, "grandmother"));
    assert.ok(s.wall && s.lamp && !s.table);
    assert.equal(Math.max(...r.map((k) => k.actors.length)), 1);
  }, { cfg: cfg("day", "night", true, { condition: "clear-night" }) });

  const paradeIn = async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.actors.filter((a) => /^w\d$/.test(a.name)).length === 3 && s.actors.some((a) => a.name === "neighbour")));
    const r = await rec(p);
    assert.ok(r.every((s) => !s.umbrella));
    return r.find((s) => all(s, WOMEN).length === 3 && has(s, "neighbour"));
  };
  h.test("12: rain: rain coats, parasols up, no umbrella", async (p) => {
    const s = await paradeIn(p);
    assert.ok(s.actors.every((a) => a.coat === "1") && all(s, WOMEN).every((a) => a.parasol === "open"));
    assert.ok(s.actors.every((a) => !a.pale));
  }, { cfg: AFTERNOON({ condition: "rainy" }) });
  h.test("13: storm: parasols closed, nobody turns", async (p) => {
    const s = await paradeIn(p);
    assert.ok(all(s, WOMEN).every((a) => a.parasol === "closed" && a.coat === "1"));
    await p.waitForTimeout(3000);
    assert.ok((await rec(p)).every((k) => k.actors.every((a) => !a.turn)));
  }, { cfg: AFTERNOON({ condition: "lightning-rainy" }) });
  h.test("14: strong wind: both hands on the parasols", async (p) => {
    const s = await paradeIn(p);
    assert.ok(all(s, WOMEN).every((a) => a.hands === "2" && a.parasol === "open"));
  }, { cfg: AFTERNOON({ condition: "windy" }) });
  h.test("17: 31 degrees: the neighbour's straw hat", async (p) => {
    const s = await paradeIn(p);
    assert.equal(has(s, "neighbour").hot, "1");
  }, { cfg: AFTERNOON({ temperature: 31 }) });

  h.test("15: snow at -3: snow on the figures and stone, plain coats", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.wreath && s.actors.length === 4), 60000);
    const r = await rec(p);
    assert.ok(r.some((s) => has(s, "bearer-a") && has(s, "bearer-a").coat === "2"));
    assert.match(await p.evaluate(() => document.querySelector('[data-kk="stone"] img').src), /^data:image/);
  }, { cfg: cfg("day", "morning", true, { condition: "snowy", temperature: -3 }), timeout: 120000 });

  h.test("16: dusk, fog: a lit lamp with a halo", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.halo && s.lamp && s.actors.length >= 3));
  }, { cfg: cfg("day", "dusk", false, { condition: "fog" }) });

  h.test("18: a phone with no wide card: the parade along the bottom of the screen", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.actors.filter((a) => /^w\d$/.test(a.name) && a.x > 0 && a.x < s.vw).length === 3));
    const r = await rec(p), s = r.find((k) => all(k, WOMEN).length === 3);
    assert.ok(all(s, WOMEN).every((a) => a.bottom > s.vh - 20));
  }, { cfg: AFTERNOON(), viewport: PHONE, query: { cols: "4", stack: "0" } });

  h.test("19: no chain, headscarf, flag or words: only the show's own plain things", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.stone && s.actors.length));
    assert.equal(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show, [data-sf-decor^="kk-"]')].map((e) => { const c = e.cloneNode(true); c.querySelectorAll("style").forEach((s) => s.remove()); return c.textContent.trim(); }).join("")), "");
  }, { cfg: cfg("day", "morning", true) });

  h.test("stopped halfway (scroll, then hidden), in the parade: no error, nothing left", async (p) => {
    await install(p);
    await wait(p, () => window.__w.some((s) => s.actors.length > 4));
    await p.evaluate(() => window.scrollBy(0, 40));
    await p.waitForTimeout(1500);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
    assert.deepEqual(p.errs, []);
  }, { cfg: AFTERNOON() });
});
