// epiphanie-fr on the mock dashboard: before dawn the baker sets a galette in
// the shop window; at dawn a grown-up leaves it with a paper bag (wet, under
// an umbrella, in rain); in the morning the cake waits in its paper; in the
// afternoon the cake is cut, the child goes under the table, the charm is
// held up and the crown goes on; from dusk the crown stays on and the extra
// slice waits. The table is indoors: no umbrella at it in rain; the stroll
// that stands in without a wide enough card is out of doors. Scrolling,
// dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "epiphanie-fr";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
const frameOf = (p, what) => p.evaluate((w) => { const e = document.querySelector(`[data-ef="${w}"]`); return e ? +e.dataset.frame : -1; }, what);
const frameIs = (p, what, f, timeout = 45000) => until(p, ([w, f]) => { const e = document.querySelector(`[data-ef="${w}"]`); return e && +e.dataset.frame === f; }, [what, f], timeout);
const look = (p, who, what, timeout = 45000) => until(p, (s) => document.querySelector(s), `${actor(who)} img[data-look="${what}"]`, timeout);
const has = (p, who, what) => p.evaluate((s) => !!document.querySelector(s), `${actor(who)} img[data-look="${what}"]`);
const attr = (p, what, k) => p.evaluate(([w, k]) => { const e = document.querySelector(`[data-ef="${w}"]`); return e ? e.dataset[k] : null; }, [what, k]);
const page = (condition, phase, o) => ({ mode: "window", cfg: cfg(condition, phase, o), timeout: 120000 });

// Watch a sharing in the page, every frame, until who wears the crown: what
// is seen of the slices, the calls and the crown at each moment. → the
// moments { f (the table's frame), left (slices in the cake), held, bitten,
// air, crowns (worn, in the air or on the table), call, charm }.
const watchSharing = (p, who, timeout = 60000) => p.evaluate(async ({ who, timeout }) => {
  const q = (s) => [...document.querySelectorAll(`#skyfolk-show ${s}`)], one = (n) => q(`[data-sf-actor="${n}"]`)[0];
  const box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, x: (r.left + r.right) / 2 }; };
  const facing = (e) => (/scaleX\(-1\)/.test(e.fl.style.transform) ? -1 : 1);
  const I = sfTest.season("epiphanie-fr").internals, seen = [], t0 = performance.now();
  while (performance.now() - t0 < timeout) {
    await new Promise((r) => requestAnimationFrame(r));
    const table = document.querySelector('[data-ef="table"]');
    if (!table) continue;
    const f = +table.dataset.frame, call = q('[data-ef="call"]')[0], under = one("child-under"), charm = q('img[data-look="charm"]')[0], T = box(table);
    const m = { f, left: I.SLICES[f], held: q('img[data-look="slice"]').length, bitten: q('img[data-look="sliceBitten"], img[data-look="sliceFound"]').length, found: q('img[data-look="sliceFound"]').length, air: q('[data-ef="slice"]').length,
      crowns: q('img[data-look="crown"], [data-ef="crown"]').length + (f >= I.WHOLE && f <= I.SERVED ? 1 : 0), low: 0 };
    for (const e of q('img[data-look^="slice"], [data-ef="slice"]')) m.low = Math.max(m.low, box(e).b - (T.b - 18)); // below the hanging edge of the cloth
    if (call && under) { const to = call.dataset.for, U = box(under); m.call = { to, box: box(call), under: U, table: T, faces: facing(under), side: Math.sign(box(call).x - U.x), whom: to === "child" ? 0 : Math.sign(box(one(to)).x - U.x) }; }
    if (charm) m.charm = { box: box(charm), table: T, head: 14 };
    seen.push(m);
    if (f === I.AFTER && one(who) && one(who).querySelector('img[data-look="crown"]') && !(who === "child" && seen.every((x) => !x.charm))) return seen;
  }
  return seen;
}, { who, timeout });
const checkSharing = (seen, F = { CUT: 2, ASIDE: 3, SERVED: 6, AFTER: 7 }) => {
  const sharing = seen.filter((m) => m.f >= F.CUT && m.f <= F.SERVED);
  assert.ok(sharing.length > 50, "the sharing was seen");
  for (const m of sharing) if (!m.bitten) assert.equal(m.left + (m.f >= F.ASIDE ? 1 : 0) + m.held + m.air, 4, `four slices in all: ${JSON.stringify(m)}`);
  assert.deepEqual([...new Set(sharing.map((m) => m.left))], [4, 3, 2, 1, 0], "the cake empties one by one");
  assert.ok(sharing.some((m) => m.held === 3), "one slice each");
  assert.ok(sharing.some((m) => m.found === 1), "the bean seen in one slice");
  for (const m of sharing) assert.ok(m.low <= 8, `no slice down by the table's legs or on the floor: ${m.low}`);
  const calls = sharing.filter((m) => m.call).map((m) => m.call);
  assert.deepEqual([...new Set(calls.map((c) => c.to))], ["partner", "parent", "child"], "one call for each");
  for (const c of calls) {
    assert.ok(c.box.t >= c.table.t + 34 && c.box.b <= c.table.b + 4 && c.box.l > c.table.l - 2 && c.box.r < c.table.r + 2, `the call under the table: ${JSON.stringify(c)}`);
    assert.equal(c.side, c.faces, "at the side the child faces");
    assert.ok((c.faces > 0 ? c.box.l - c.under.r : c.under.l - c.box.r) < 6, "beside its mouth");
    if (c.whom) assert.equal(c.faces, c.whom, `the child faces the ${c.to}`);
  }
  const charms = seen.filter((m) => m.charm).map((m) => m.charm);
  assert.ok(charms.length, "the charm held up");
  for (const c of charms) {
    assert.ok(c.box.r - c.box.l <= c.head && c.box.b - c.box.t <= c.head, "smaller than a head");
    assert.ok(c.box.r < c.table.l || c.box.l > c.table.l + 24 || c.box.b < c.table.t + 14, "clear of the crown on the table");
  }
  for (const m of seen.filter((x) => x.f >= F.CUT)) assert.equal(m.crowns, 1, `the one crown, always in sight: ${JSON.stringify(m)}`);
};

describe("epiphanie-fr", () => {
  h.test("before dawn: the baker carries a galette to the shop window and sets it there", async (p) => {
    await seen(p, actor("baker"));
    await look(p, "baker", "carried");
    await frameIs(p, "shop", 1);
    assert.equal(await has(p, "baker", "carried"), false);
    assert.equal(await frameOf(p, "table"), -1, "no table at the shop");
  }, page("clear-night", "night", { rising: true }));

  h.test("dawn in rain: a grown-up leaves the window with a wet paper bag, under an umbrella", async (p) => {
    await frameIs(p, "shop", 2);
    await look(p, "parent", "bagWet");
    assert.equal(await has(p, "parent", "umbrella"), true);
    assert.equal(await attr(p, "shopview", "on"), "rain");
  }, page("rainy", "dawn"));

  h.test("the morning: the cake waits in its paper and the child comes to look", async (p) => {
    await frameIs(p, "table", 0);
    await seen(p, actor("child"));
    assert.equal(await attr(p, "view", "on"), "snow");
    assert.equal(await frameOf(p, "shop"), -1);
  }, page("snowy", "morning"));

  h.test("the afternoon in rain: cut, one slice aside, the child under the table, the charm held up, the grown-up's crown; no umbrella indoors", async (p) => {
    await seen(p, actor("partner"));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    checkSharing(await watchSharing(p, "partner"));
  }, page("rainy", "afternoon"));

  h.test("the next sharing: the other grown-up finds the charm and sets the crown on the child", async (p) => {
    await look(p, "partner", "crown", 60000);
    await frameIs(p, "table", 1, 30000);
    checkSharing(await watchSharing(p, "child"));
    // remembered as it is seen, not when everybody has left
    assert.equal(await p.evaluate(() => wb.efDate.st.turns), 2);
  }, { ...page("sunny", "afternoon"), timeout: 150000 });

  h.test("on narrow cards (144 px) the whole story is told at the table, its people on the card", async (p) => {
    await frameIs(p, "table", 1);
    checkSharing(await watchSharing(p, "partner"));
    const at = await p.evaluate(() => {
      const box = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.right, r.bottom]; };
      const t = box(document.querySelector('[data-ef="table"]')), card = T.cards().find((c) => Math.abs(c.t - t[2]) < 8 && c.l < t[0] && c.r > t[1]);
      return { card: card && [card.l, card.r], who: ["child", "parent", "partner"].map((n) => box(document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`))) };
    });
    assert.ok(at.card && at.card[1] - at.card[0] < 152, `a narrow card: ${at.card}`);
    for (const [l, r] of at.who) assert.ok((l + r) / 2 > at.card[0] && (l + r) / 2 < at.card[1], `on the card: ${l}–${r}, ${at.card}`);
  }, { ...page("sunny", "afternoon"), query: { stack: 0 } });

  h.test("no card wide enough, in rain: a crowned child and a grown-up with the baker's bag pass below, under umbrellas", async (p) => {
    await look(p, "child", "crown");
    await look(p, "parent", "bagWet");
    for (const who of ["child", "parent"]) {
      assert.equal(await has(p, who, "umbrella"), true, who);
      assert.equal(await p.evaluate((s) => "sfFixed" in document.querySelector(s).dataset, actor(who)), true, `${who} along the edge of the screen`);
    }
    assert.equal(await frameOf(p, "table"), -1);
  }, { ...page("rainy", "afternoon"), query: { stack: 0, cols: 3 } });

  h.test("dawn in a frost: a slip on the way to the shop", async (p) => {
    await until(p, (s) => { const e = document.querySelector(s), img = e && e.querySelector("img.st"); return img && new DOMMatrixReadOnly(img.style.transform).m41 === -5 * parseFloat(e.style.width); }, actor("parent"), 45000);
  }, page("sunny", "dawn", { band: "freezing" }));

  h.test("dusk: the child's crown stays on, the extra slice and the crumbs on the table", async (p) => {
    await frameIs(p, "table", 7);
    await look(p, "child", "crown");
    await seen(p, actor("parent"));
    assert.equal(await attr(p, "window", "sky"), "dusk");
  }, page("cloudy", "dusk"));

  h.test("on its real date (3 January 2027)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-03" } } });
});
