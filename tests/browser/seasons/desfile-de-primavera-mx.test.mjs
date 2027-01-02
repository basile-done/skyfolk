// Desfile de Primavera on the mock dashboard: the review links of the
// scenario, each asserted from a recording of what is on screen. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "desfile-de-primavera-mx";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-21", temperature: 20, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(wx), ...o });
// A recorder, every 50 ms: who is on screen, in which frame, facing which way, where.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) { __rec.push({ who: [], names: "", wall: null }); return; }
    const who = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => { const r = a.getBoundingClientRect(); return +getComputedStyle(a).opacity > 0.5 && r.right > 0 && r.left < innerWidth; }).map((a) => {
      const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
      return {
        n: a.dataset.sfActor, f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : 0,
        x: Math.round(r.left + r.width / 2), y: Math.round(r.bottom), fixed: "sfFixed" in a.dataset,
      };
    });
    __rec.push({
      who, names: who.map((w) => w.n).sort().join(), wall: document.querySelector('[data-sf-decor="dp-hooks"] [data-wall]')?.dataset.used ?? null,
      eaves: !!document.querySelector('[data-sf-decor="dp-street"] [data-eaves]'), door: !!document.querySelector('[data-sf-decor="dp-street"] [data-door]'), kerb: !!document.querySelector('[data-dp="kerb"]'), umbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"]'),
      breath: root.querySelectorAll('[data-dp="breath"]').length, fog: !!root.querySelector('[data-dp="fog"]'),
    });
  }, 50);
});
const seen = async (p, fn, arg, ms = 60000) => { await until(p, fn, arg, ms); return p.evaluate(() => __rec); };
const of = (s, n) => s.who.find((w) => w.n === n);
const FILE = ["teacher", "bee", "tow", "lady", "flower", "pair"];
// The next sequence: somebody named so comes on (again) after having been away.
const next = (p, name) => until(p, (name) => { let n = 0, was = false; for (const s of __rec) { const is = s.who.some((w) => w.n === name); if (is && !was) n++; was = is; } return n >= 2; }, name, 90000);
// They walked on at the left end and off at the right one; nobody vanished where he stood.
const through = (r, names) => names.forEach((n) => { const xs = r.flatMap((s) => s.who.filter((w) => w.n === n).map((w) => w.x)); assert.ok(Math.min(...xs) < 30 && Math.max(...xs) > PHONE.width - 30, `${n}: ${Math.min(...xs)} to ${Math.max(...xs)}`); });
const fileUp = (FILE) => __rec.some((s) => FILE.every((n) => s.who.some((w) => w.n === n)));

describe("Desfile de Primavera", () => {
  h.test("morning: the file in order, the flap and the bump, the slip, the bee turned round, then the pause", async (p) => {
    await install(p);
    // links 1-4: the file, frames 5 6 (flap) of the butterfly, 5-10 (slipped, hitched) of the chick, 8-15 (backwards) of the bee
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "tow" && (w.f === 5 || w.f === 6))), null);
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "tow" && w.f === 7) && s.who.some((w) => w.n === "lady" && w.f === 7)), null);
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "pair" && (w.f === 5 || w.f === 6))), null);
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "pair" && (w.f >= 7 && w.f <= 10))), null);
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "bee" && w.f >= 12)), null);
    const r = await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "sip" && w.f >= 6) && s.who.some((w) => w.n === "flower" && w.f === 5) && s.who.some((w) => w.n === "pair" && w.f === 13)), null);
    const full = r.find((s) => FILE.every((n) => of(s, n)) && of(s, "watch"));
    const xs = FILE.map((n) => of(full, n).x);
    assert.deepEqual(xs, [...xs].sort((a, b) => b - a), "teacher in front, the chick last");
    assert.ok(of(full, "watch").x > xs[0]);
    assert.ok(r.every((s) => s.who.every((w) => w.y === of(full, "bee").y + 0 || Math.abs(w.y - of(full, "bee").y) <= 8 || w.n === "claps")), "everybody on the card's edge");
    assert.ok(r.some((s) => of(s, "drum") && of(s, "bugle") && of(s, "teacher") && of(s, "drum").x > of(s, "teacher").x), "link 12: the band ahead");
    assert.ok(r.every((s) => !s.umbrella) && r.some((s) => s.kerb));
    through(r.slice(0, r.findIndex((s) => of(s, "sip"))), [...FILE, "drum", "bugle"]);
    await next(p, "teacher");
  }, view({}));
  h.test("dawn: the shell comes down over a child with its arms up; the butterfly turns", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "dress" && w.f === 4)), null);
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "dress" && w.f === 7)), null);
    const r = await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "dress" && w.f === 11)), null);
    assert.ok(r.some((s) => of(s, "butterfly")?.f === 9) && r.some((s) => of(s, "door")));
    await next(p, "door");
    const all = await p.evaluate(() => __rec);
    assert.ok(Math.max(...all.flatMap((s) => s.who.filter((w) => w.n === "dress").map((w) => w.x))) > PHONE.width - 30, "they walk off hand in hand");
  }, view({ phase: "dawn" }));
  h.test("afternoon: the sleeping chick carried home, the butterfly askew beside", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "home") && s.who.some((w) => w.n === "butterfly" && w.f >= 11)), null);
    assert.ok(r.every((s) => s.who.every((w) => w.n === "home" || w.n === "butterfly")));
    await next(p, "home");
    through(await p.evaluate(() => __rec), ["home", "butterfly"]);
  }, view({ phase: "afternoon", rising: false }));
  for (const [name, wx, used] of [["night", { phase: "night", rising: false, condition: "clear-night" }, "1"], ["small hours", { phase: "night", rising: true, condition: "clear-night" }, "0"]]) {
    h.test(`${name}: the costumes on their hooks, a moth`, async (p) => {
      await install(p);
      const r = await seen(p, () => __rec.some((s) => s.wall != null && s.who.some((w) => w.n === "moth")), null);
      assert.ok(r.filter((s) => s.wall != null).every((s) => s.wall === used));
      await next(p, "moth");
    }, view(wx));
  }
  h.test("rain: the whole file, no umbrella, the chick points at its dry shell", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "pair" && w.f === 12)), null);
    assert.ok(r.every((s) => !s.umbrella));
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "sip")), null);
  }, view({ condition: "rainy" }));
  h.test("storm: under the eaves, no band and no watchers", async (p) => {
    await install(p);
    await seen(p, fileUp, FILE);
    const r = await p.evaluate(() => __rec);
    assert.ok(r.some((s) => s.eaves));
    assert.ok(r.every((s) => !of(s, "drum") && !of(s, "watch") && !s.umbrella));
    const all = await seen(p, () => __rec.some((s) => s.door && s.who.some((w) => w.n === "sip" && w.f >= 6)), null);
    const run = all.slice(0, all.findIndex((s) => of(s, "sip")));
    through(run, FILE);
    const xs = run.map((s) => of(s, "bee")).filter((w) => w && w.x < PHONE.width).map((w) => w.x);
    assert.ok(xs.every((x, i) => !i || x >= xs[i - 1]) && xs.every((x, i) => i < 12 || x > xs[i - 12]), "they run the whole way: " + xs);
  }, view({ condition: "lightning-rainy" }));
  h.test("-2 degrees: breath", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.breath > 0), null);
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "sip")), null);
  }, view({ condition: "snowy", temperature: -2 }));
  h.test("fog: the clapping marks first", async (p) => {
    await install(p);
    const r = await seen(p, fileUp, FILE);
    const first = (n) => r.findIndex((s) => of(s, n));
    assert.ok(first("claps") >= 0 && first("claps") < first("teacher") && first("teacher") < first("bee"), `${first("claps")} ${first("teacher")} ${first("bee")}`);
    assert.ok(r.some((s) => s.fog) && r.every((s) => !of(s, "drum")));
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "sip")), null);
  }, view({ condition: "fog" }));
  h.test("two columns, 500 px: three children and one mother", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "pair" && w.f >= 7 && w.f <= 10)), null);
    assert.ok(r.every((s) => s.who.every((w) => ["bee", "butterfly", "pair"].includes(w.n))), [...new Set(r.map((s) => s.names))].join(" | "));
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "trio")), null);
  }, view({}, { viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } }));
  h.test("no wide card: the file along the bottom edge, the chick last", async (p) => {
    await install(p);
    const r = await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "tow" && (w.f === 5 || w.f === 6))), null);
    const s = r.find((s) => FILE.every((n) => of(s, n)));
    assert.ok(s && s.who.every((w) => w.fixed && w.y > PHONE.height - 40), "on the bottom edge");
    assert.ok(await p.evaluate(() => { const k = document.querySelector('#skyfolk-show [data-dp="kerb"]'), b = document.querySelector('[data-sf-actor="bee"]'); return !!(k.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) && Math.abs(k.getBoundingClientRect().bottom - b.getBoundingClientRect().bottom) <= 3; }), "they walk on the pavement, before it");
    const xs = FILE.map((n) => of(s, n).x);
    assert.deepEqual(xs, [...xs].sort((a, b) => b - a));
    await seen(p, () => __rec.some((s) => s.who.some((w) => w.n === "sip")), null);
  }, view({}, { query: { cols: 4, stack: "0" } }));
});
