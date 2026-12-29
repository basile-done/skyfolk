// Kirchweih on the mock dashboard, one assertion per review link: the tree on
// its three days, the ring with the flowers and the alarm clock, the burial of
// the fair, each weather's change, a phone with no card for the tree, and a
// scene stopped halfway. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE, DESKTOP } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "kirchweih-de";
const DATES = { lead: "2027-10-16", day: "2027-10-17", mon: "2027-10-18" };
const cfg = (when, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${when === "mon" ? "day:1" : when}`, preview: { date: DATES[when], temperature: 11, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 200000 };
// A recorder, ten times a second: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().left < innerWidth && a.getBoundingClientRect().right > 0;
    const frame = (a) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform).m41 / a.offsetWidth);
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => ({
      n: a.dataset.sfActor, k: a.dataset.n, pose: a.dataset.pose || "", f: frame(a), x: Math.round(a.getBoundingClientRect().left), y: Math.round(a.getBoundingClientRect().top),
      looks: [...a.querySelectorAll("[data-look]")].filter((e) => !("sfLeaving" in e.dataset)).map((e) => e.dataset.look),
    }));
    const d = document.querySelector('[data-sf-decor="kiw-tree"]'), q = (s) => d && d.querySelector(s), all = (s) => (d ? [...d.querySelectorAll(s)] : []);
    const turn = (e) => (e ? +(/rotate\(([-\d.]+)(deg|rad)\)/.exec(e.style.transform) || [0, 0])[1] : null);
    const heap = q('[data-kw="heap"] img');
    __rec.push({
      actors, tree: !!q('[data-kw="trunk"]'), ang: turn(q('[data-kw="trunk"]')), wreath: !!q('[data-kw="wreath"]'), poles: all('[data-kw="pole"]').map(turn),
      clock: !!q('[data-kw="clock"]'), marks: !!q('[data-kw="marks"]'), crate: !!q('[data-kw="crate"]'), lamps: all('[data-kw="lamp"]').length, roof: all('[data-kw="roof"]').length,
      heap: heap ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(heap).transform).m41 / heap.parentElement.offsetWidth) || (parseFloat(heap.style.left) < 0 ? Math.round(-parseFloat(heap.style.left) / parseFloat(heap.parentElement.style.width)) : 0) : null,
      leaves: [...root.querySelectorAll(":scope img")].filter((i) => !i.closest("[data-sf-actor]")).length,
      tower: !!document.querySelector('[data-sf-decor="kiw-tower"]'), umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const seenBy = async (p, fn, ms = 60000) => { await until(p, `__rec.some(${fn})`, null, ms); };
const rec = (p) => p.evaluate(() => __rec);
const of = (s, n) => s.actors.filter((a) => a.n === n);
const red = (s) => of(s, "pair").find((a) => a.k === "0");
const holder = (s) => of(s, "pair").filter((a) => a.looks.includes("bunch"));

describe("Kirchweih", () => {
  h.test("links 1-3, Sunday afternoon: the ring, the clock and the red pair's cheer, then the slow ring", async (p) => {
    await install(p);
    await seenBy(p, "(s) => s.marks");
    await seenBy(p, '(s) => { const a = s.actors.find((a) => a.n === "pair" && a.k === "0"); return a && a.f === 4; }');
    await until(p, () => { const i = __rec.findIndex((s) => s.marks); return __rec.slice(i).some((s) => !s.clock && !s.actors.some((a) => a.n === "pair")); }, null, 60000);
    await until(p, () => { const i = __rec.findIndex((s) => s.marks); const j = __rec.findIndex((s, k) => k > i && !s.actors.some((a) => a.n === "pair")); return __rec.slice(j).filter((s) => s.actors.filter((a) => a.n === "pair").length === 4).length > 40; }, null, 90000);
    const r = await rec(p), ring = r.filter((s) => of(s, "pair").length === 4);
    assert.ok(ring.some((s) => s.tree && s.ang === 0 && s.wreath && s.clock && !s.marks && holder(s).length === 1), "link 1");
    assert.ok(r.filter((s) => s.clock).every((s) => holder(s).length <= 1), "one bunch");
    assert.ok(new Set(ring.filter((s) => s.clock).flatMap((s) => holder(s).map((a) => a.k))).size >= 3, "the bunch goes round");
    const bell = r.findIndex((s) => s.marks), end = r.slice(bell).find((s) => red(s)?.f === 4);
    assert.ok(end.marks || r.slice(bell).some((s) => s.marks && red(s)?.f === 4), "link 2: the marks with the cheer");
    assert.equal(holder(end)[0].k, "0", "link 2: the red pair holds the flowers");
    assert.ok(r.slice(bell).some((s) => red(s)?.f === 4 && of(s, "pair").filter((a) => a.f === 5).length >= 2), "link 2: the others clap");
    assert.ok(r.slice(bell).some((s) => of(s, "onlooker").some((a) => a.pose.startsWith("clap"))), "link 2: the onlookers clap too");
    const gap = r.findIndex((s, k) => k > bell && !of(s, "pair").length), slow = r.slice(gap).filter((s) => of(s, "pair").length === 4);
    assert.ok(slow.every((s) => !s.clock && !s.lamps && holder(s)[0]?.k === "0"), "link 3");
    assert.ok(r.every((s) => !s.umbrella) && r.some((s) => s.tower));
  }, { ...view, cfg: cfg("day") });

  h.test("link 4, Saturday morning: the trunk rises to half height", async (p) => {
    await install(p);
    await seenBy(p, "(s) => s.ang === 45");
    const r = await rec(p);
    assert.ok(r.some((s) => s.ang === 90 && s.wreath), "starts lying, with its wreath");
    assert.ok(r.some((s) => s.ang > 46 && s.ang < 89 && of(s, "lad").length === 4 && s.poles.length === 4 && of(s, "onlooker").length && of(s, "child").length), "link 4");
    assert.ok(r.filter((s) => s.tree).every((s) => s.ang >= 45));
  }, { ...view, cfg: cfg("lead", { phase: "morning", rising: true }) });

  h.test("links 5, 6, Saturday afternoon, the morning never played: from half height to upright", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.ang === 0 && s.actors.filter((a) => a.n === "lad" && a.pose.startsWith("clap")).length === 4');
    const r = await rec(p);
    assert.equal(r.find((s) => s.tree).ang, 45, "link 5");
    const end = r.find((s) => s.ang === 0 && of(s, "lad").some((a) => a.pose.startsWith("clap")));
    assert.ok(end.poles.length === 4 && end.poles.every((a) => Math.abs(a) < 0.05), `link 6: ${end.poles}`);
  }, { ...view, cfg: cfg("lead") });

  h.test("links 7, 8, Saturday dawn: the wreath tied on, then the men sit on the trunk", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "lad" && a.pose === "sit").length >= 3');
    const r = await rec(p);
    assert.ok(r.some((s) => s.ang === 90 && !s.wreath && of(s, "wreath").length && of(s, "carrier").length === 2 && of(s, "carrier").every((a) => a.pose === "reachUp")), "link 7");
    assert.ok(r.some((s) => s.wreath && of(s, "carrier").every((a) => ["tie", "reach"].includes(a.pose)) && of(s, "carrier").length === 2), "tied with both hands");
    assert.ok(r.filter((s) => of(s, "lad").length).every((s) => s.ang === 90 && s.wreath), "link 8");
    await seenBy(p, '(s) => s.actors.some((a) => a.pose === "wipe")');
  }, { ...view, cfg: cfg("lead", { phase: "dawn", rising: true }) });

  h.test("link 9, Saturday small hours: a hand on the lying trunk", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.pose === "touchLow")');
    const s = (await rec(p)).find((x) => x.actors.some((a) => a.pose === "touchLow"));
    assert.ok(s.ang === 90 && !s.wreath && of(s, "watcher")[0].looks.includes("lantern"));
  }, { ...view, cfg: cfg("lead", { phase: "night", rising: true, condition: "clear-night" }) });

  h.test("link 10, Sunday dawn: the broom and the flowers behind his back", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.looks.includes("broom")) && s.actors.some((a) => a.pose === "behind")');
    const s = (await rec(p)).find((x) => x.actors.some((a) => a.pose === "behind"));
    assert.ok(s.ang === 0 && of(s, "suitor")[0].looks.includes("behind"));
  }, { ...view, cfg: cfg("day", { phase: "dawn", rising: true }) });

  h.test("link 11, Sunday night: lamps, a slow ring, the afternoon never played", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "pair").length === 4 && s.lamps === 2');
    const s = (await rec(p)).find((x) => of(x, "pair").length === 4 && x.lamps);
    assert.ok(!s.clock && holder(s)[0].k === "0");
  }, { ...view, cfg: cfg("day", { phase: "night", condition: "clear-night" }) });

  h.test("link 12, Monday dusk: the crate and the handkerchiefs", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.pose === "look")');
    const r = await rec(p);
    const s = r.find((x) => of(x, "crate").length && of(x, "mourner").filter((a) => a.looks.includes("hanky")).length === 4);
    assert.ok(s, "four with handkerchiefs and the crate");
    assert.ok(r.some((x) => x.actors.some((a) => a.pose === "sobB")) && r.some((x) => x.actors.some((a) => a.pose.startsWith("wring"))), "shoulders shake, one is wrung out");
    assert.ok(r.every((x) => !of(x, "pair").length));
  }, { ...view, cfg: cfg("mon", { phase: "dusk" }) });

  h.test("links 13-15, Monday night: leaves on the crate, off arm in arm, then the heap alone", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.pose === "waveA" && a.y) && s.actors.some((a) => a.pose === "linkA")', 80000);
    await until(p, () => { const i = __rec.findIndex((s) => s.actors.some((a) => a.pose === "linkA")); return __rec.slice(i).filter((s) => !s.actors.some((a) => a.n === "mourner") && s.crate).length > 60; }, null, 80000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.crate && s.actors.some((a) => a.pose === "reach" && a.looks.includes("leaves"))), "link 13");
    assert.ok(r.some((s) => s.actors.filter((a) => a.pose === "linkA").length >= 3 && s.actors.some((a) => a.pose.startsWith("wave") && a.looks.includes("hanky"))), "link 14");
    const last = r[r.length - 1];
    assert.ok(last.tree && last.crate && last.actors.length === 0, "link 15");
  }, { ...view, cfg: cfg("mon", { phase: "night", condition: "clear-night" }) });

  h.test("link 16, rain: the ring under a roof's edge, coats, no umbrella", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.roof && s.actors.filter((a) => a.n === "pair").length === 4 && s.actors.some((a) => a.n === "onlooker")');
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, { ...view, cfg: cfg("day", { condition: "rainy" }) });

  h.test("link 17, wind: leaves through the ring, the wreath swung", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.leaves > 1 && s.actors.filter((a) => a.n === "pair").length === 4');
    assert.ok(await p.evaluate(() => document.querySelector('[data-kw="wreath"]').getAnimations().length > 0));
  }, { ...view, cfg: cfg("day", { condition: "windy" }) });

  h.test("link 18, snow: snow on the tree and on heads", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "pair" && a.looks.some((l) => l.startsWith("snow"))).length === 4');
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "child" && a.looks.some((l) => l.startsWith("snow")))');
    assert.ok(await p.evaluate(() => { const i = document.querySelectorAll('[data-kw="trunk"] img'); return parseFloat(i[i.length - 1].style.left) !== 0 || i[i.length - 1].style.transform !== ""; }), "the snowy top");
  }, { ...view, cfg: cfg("day", { condition: "snowy", temperature: -1 }) });

  h.test("link 19, a phone with no wide card: two couples along the bottom, the clock once", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "pair").length === 2 && s.actors.some((a) => a.looks.includes("ring"))', 80000);
    const r = await rec(p);
    assert.ok(r.every((s) => !s.tree && of(s, "pair").length <= 2));
    assert.ok(r.filter((s) => of(s, "pair").length === 2).every((s) => holder(s).length <= 1));
  }, { ...view, cfg: cfg("day"), query: { cols: "4", stack: "0" } });

  h.test("a raising stopped halfway (hidden tab, then back) leaves no error", async (p) => {
    await install(p);
    await seenBy(p, "(s) => s.ang !== null && s.ang < 44 && s.ang > 3");
    await p.evaluate(() => T.hide(true));
    await p.waitForTimeout(2500);
    await p.evaluate(() => T.hide(false));
    await p.waitForTimeout(3000);
    assert.deepEqual(p.errs, []);
  }, { ...view, cfg: cfg("lead") });

  // The longest any one figure is on a 1920 px screen, in snow: a crossing is never over a minute.
  for (const [name, when, phase, tiles] of [["the lantern, no cards", "lead", "night", "0"], ["the burial, no cards", "mon", "night", "0"], ["the lantern", "lead", "night", "24"], ["the pole, no cards", "lead", "afternoon", "0"]]) {
    h.test(`no crossing over a minute: ${name}`, async (p) => {
      await p.evaluate(() => {
        window.__life = new Map();
        setInterval(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").forEach((a) => {
          const r = a.getBoundingClientRect();
          if (r.right > 0 && r.left < innerWidth && +getComputedStyle(a).opacity > 0.5) __life.set(a, [(__life.get(a) || [Date.now()])[0], Date.now()]);
        }), 200);
      });
      await until(p, () => __life.size && [...__life.values()].every(([, last]) => Date.now() - last > 1500), null, 150000);
      const longest = await p.evaluate(() => Math.max(...[...__life.values()].map(([a, b]) => b - a)));
      assert.ok(longest <= 60000, `${longest} ms`);
    }, { ...view, viewport: DESKTOP.width >= 1920 ? DESKTOP : { width: 1920, height: 900 }, cfg: cfg(when, { phase, condition: "snowy", temperature: -1 }), query: { tiles } });
  }
});
