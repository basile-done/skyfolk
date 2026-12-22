// Johannistag on the mock dashboard: in the morning the well is dressed and no
// fire stands; a well dressed at dawn stays dressed and the dawn's hill goes; at
// dusk the pile is lit, and through the whole scene nobody is near flames and
// nobody stands on another; in the evening the fire burns from the first
// moment; once it has burned down a couple jumps over flat embers, lands clear
// of everybody, and fresh wood makes the fire burn again; a storm covers the
// pile, or puts the fire out until it is laid anew; fog leaves the hill solid;
// wind, snow, the small hours; narrow cards; on a phone at most four walkers;
// the hill's and the well's boxes never meet, whatever cards there are.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "johannistag-de";
const NIGHT = { date: "2027-06-24", condition: "clear-night", phase: "night", temperature: 18, rising: false };
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 5, preview: { ...NIGHT, condition, phase, ...o } });
const sky = (p, o) => p.evaluate((o) => wb.setPreview(o), { ...NIGHT, ...o });
const install = (p) => p.evaluate(() => {
  window.__box = (id) => T.decor(id)[0] || null;
  // the frame a decoration's picture shows now (the top one while two cross-fade)
  window.__frame = () => {
    const b = __box("johannisfeuer"), img = b && [...b.querySelectorAll(".ember-f img")].pop();
    return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) + 0 : null;
  };
  // flames: the high and the low ones, by clear sky and in fog
  window.__flames = () => { const f = __frame(); return (f >= 2 && f <= 6) || (f >= 10 && f <= 14); };
  // how far (px, signed) somebody stands from the well's middle
  window.__side = (name) => { const w = __box("brunnen").getBoundingClientRect(), q = __seen(name)[0].getBoundingClientRect(); return (q.left + q.right - w.left - w.right) / 2; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the hill's and the well's boxes, once both are drawn: do they meet now?
  window.__meets = 0;
  setInterval(() => {
    const [a, b] = ["johannisfeuer", "brunnen"].map((id) => { const e = __box(id); return e && e.firstChild && e.getBoundingClientRect(); });
    if (a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) __meets++;
  }, 50);
  // the card under the hill: its width, null without one
  window.__hillCard = () => {
    const b = __box("johannisfeuer"), q = b && b.getBoundingClientRect();
    const c = q && T.cards().find((k) => Math.abs(k.t + 3 - q.bottom) < 3 && k.l <= (q.left + q.right) / 2 && k.r >= (q.left + q.right) / 2);
    return c ? c.r - c.l : null;
  };
  // a record of the fire and the people every 100 ms: x from the fire's
  // middle, half width, the feet's height over the hill's foot
  window.__rec = [];
  setInterval(() => {
    const b = __box("johannisfeuer");
    if (!b) return;
    const a = b.getBoundingClientRect(), mid = (a.left + a.right) / 2;
    __rec.push({ f: __frame(), flames: __flames(), people: __seen().map((el) => { const q = el.getBoundingClientRect(); return { who: el.dataset.sfActor, x: (q.left + q.right) / 2 - mid, half: q.width / 2, up: a.bottom - q.bottom }; }) });
  }, 100);
});
// What the record says: the smallest gap between anybody at the hill and the
// flames (18 px each side of the middle), and pairs who stood on one spot.
const judge = (rec) => {
  const onHill = (q) => q.up > -30 && q.up < 60, gaps = [], same = [];
  rec.forEach((r, i) => {
    const P = r.people.filter(onHill), was = i > 2 ? rec[i - 3].people : [];
    if (r.flames) for (const q of P) gaps.push(Math.abs(q.x) - q.half - 18);
    const still = P.filter((q) => was.some((w) => w.who === q.who && Math.abs(w.x - q.x) < 1));
    still.forEach((q, j) => still.slice(j + 1).forEach((z) => { if (Math.abs(q.x - z.x) < 12 + (q.who === "couple" || z.who === "couple" ? 11 : 0)) same.push(`${q.who}+${z.who}`); }));
  });
  return { gap: gaps.length ? Math.min(...gaps) : null, same: [...new Set(same)], most: Math.max(0, ...rec.map((r) => r.people.filter(onHill).length)) };
};
const record = (p) => p.evaluate(() => __rec);
const fine = async (p, least = 1) => {
  const j = judge(await record(p));
  assert.equal(await p.evaluate(() => __meets), 0, "the hill and the well keep clear of each other");
  assert.ok(j.gap === null || j.gap > 20, `nearest to the flames: ${j.gap} px`);
  assert.deepEqual(j.same, [], "nobody stands on another");
  assert.ok(j.most >= least, `people at the hill: ${j.most}`);
};

describe("johannistag-de", () => {
  h.test("morning: the well is hung with flowers and ribbons; no fire by day", async (p) => {
    await install(p);
    await until(p, () => __box("brunnen") && __seen("woman").length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __box("brunnen").querySelectorAll(".jt-deck").length), 0, "bare at first");
    await until(p, () => __box("brunnen").querySelectorAll(".jt-deck .jt-band").length === 4, null, 40000);
    assert.equal(await p.evaluate(() => getComputedStyle(__box("brunnen").querySelector(".jt-well")).opacity), "1", "the stone stays solid");
    assert.equal(await p.evaluate(() => T.decor("johannisfeuer").length), 0);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-fixed]").length), 0);
  }, { mode: "window", cfg: cfg("sunny", "morning", { rising: true }), timeout: 90000 });

  h.test("dawn into morning: the well stays dressed and gets fresh flowers; the hill goes", async (p) => {
    await install(p);
    await until(p, () => __box("johannisfeuer") && __box("brunnen") && __box("brunnen").querySelector(".jt-deck"), null, 30000);
    assert.equal(await p.evaluate(() => __frame()), 8, "ash");
    // the dawn's scene: one woman by the well, looking at it from beside it
    await until(p, () => __seen("woman").length === 1 && Math.abs(__side("woman")) < 60, null, 30000);
    const side = await p.evaluate(() => Math.abs(__side("woman")));
    assert.ok(side >= 46, `beside the well, not on it: ${side} px`);
    assert.equal(await p.evaluate(() => __seen().length), 1);
    await p.evaluate(() => { window.__bare = 0; setInterval(() => { const b = __box("brunnen"); if (b && b.firstChild && !b.querySelector(".jt-deck")) __bare++; }, 50); });
    await sky(p, { condition: "sunny", phase: "morning", rising: true });
    await until(p, () => T.decor("johannisfeuer").length === 0, null, 40000);
    await until(p, () => __box("brunnen") && __box("brunnen").querySelector(".jt-fresh"), null, 40000);
    assert.equal(await p.evaluate(() => __bare), 0, "never bare again");
    // the next sequence brings the asparagus: the fresh flowers still stand
    await until(p, () => __seen("farmer").length === 1, null, 60000);
    assert.equal(await p.evaluate(() => __box("brunnen").querySelectorAll(".jt-fresh").length), 1);
  }, { mode: "window", viewport: { width: 700, height: 800 }, cfg: cfg("sunny", "dawn", { rising: true }), timeout: 180000 });

  h.test("on a phone by day: after the flowers the asparagus comes, its bearer never out of the well; then people stop to look", async (p) => {
    await install(p);
    await until(p, () => __seen("farmer").length === 1, null, 90000);
    const at = await p.evaluate(() => ({ gap: Math.abs(__side("farmer")), carries: !!__seen("farmer")[0].querySelector('[data-look="spargel"]') }));
    assert.ok(at.carries, "the asparagus");
    assert.ok(at.gap >= 40, `he comes in ${at.gap} px from the well's middle`);
    await until(p, () => wb.jtDate.st.carried && __seen().length === 0, null, 60000);
    await until(p, () => __seen("elder").length + __seen("child").length === 2, null, 60000);
    assert.equal(await p.evaluate(() => __seen("farmer").length), 0, "once");
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg("sunny", "morning", { rising: true }), timeout: 260000 });

  h.test("dusk: a man lights the pile alone; nobody near the flames or on another through the whole scene; only transform and opacity move", async (p) => {
    await install(p);
    await until(p, () => __box("johannisfeuer") && __seen().length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __frame()), 0, "the pile, unlit at first");
    await until(p, () => __flames(), null, 60000);
    const r = await p.evaluate(() => {
      const box = __box("johannisfeuer"), a = box.getBoundingClientRect(), g = box.querySelector(".ember-g").getBoundingClientRect(), props = new Set();
      for (const an of document.getAnimations()) {
        const t = an.effect && an.effect.target;
        if (!t || !(t.closest("#skyfolk-show") || t.closest("[data-sf-decor]"))) continue;
        for (const k of an.effect.getKeyframes()) for (const q of Object.keys(k)) if (!["offset", "easing", "composite", "computedOffset"].includes(q)) props.add(q);
      }
      return { inside: g.left >= a.left - 0.5 && g.right <= a.right + 0.5 && g.top >= a.top - 0.5 && g.bottom <= a.bottom + 0.5, props: [...props], first: (__rec.find((q) => q.people.length) || { people: [] }).people.map((q) => q.who) };
    });
    assert.deepEqual(r.first, ["farmer"], "he comes first, alone");
    assert.ok(r.inside, "the glow's layer lies inside the decoration");
    assert.deepEqual(r.props.filter((q) => q !== "transform" && q !== "opacity"), []);
    // through the lighting and the next watch
    await until(p, () => __seen().length === 0, null, 60000);
    await until(p, () => __seen().length >= 2, null, 60000);
    await until(p, () => __seen().length === 0, null, 60000);
    await fine(p, 3);
    assert.ok((await record(p)).slice(-50).every((q) => q.flames), "still burning");
  }, { mode: "window", cfg: cfg("clear-night", "dusk"), timeout: 200000 });

  h.test("evening: the fire burns from the first moment, with people round it, and goes on burning", async (p) => {
    await install(p);
    await until(p, () => __box("johannisfeuer"), null, 30000);
    assert.ok(await p.evaluate(() => __flames()), "burning at once");
    // two watches, come and gone
    for (let i = 0; i < 2; i++) {
      await until(p, () => __seen().length >= 2, null, 60000);
      await until(p, () => __seen().length === 0, null, 60000);
    }
    const rec = await record(p);
    assert.ok(rec.every((r) => r.flames), "burning all the while");
    assert.ok(rec.filter((r) => r.people.length).length > rec.length * 0.6, "mostly with people round it");
    await fine(p, 3);
  }, { mode: "window", cfg: cfg("clear-night", "night"), timeout: 120000 });

  h.test("evening: burned down to embers a couple jumps clear over them, lands clear of everybody, and the fire is laid on again", async (p) => {
    await install(p);
    // the evening's watches count as seen: the next one is the last before the jump
    await until(p, () => wb.jtDate, null, 30000);
    await p.evaluate(() => { Object.assign(wb.jtDate, { st: { ...wb.jtDate.st, ...Object.fromEntries(sfTest.season("johannistag-de").internals.WATCH.map((k) => [k, true])) } }); });
    await until(p, () => __seen("couple").length === 1, null, 90000);
    await until(p, () => __seen("couple").length === 0, null, 60000);
    const all = await record(p), rec = all.filter((r) => r.people.some((q) => q.who === "couple")), at = rec.map((r) => ({ f: r.f, ...r.people.find((q) => q.who === "couple") }));
    assert.ok(at.every((q) => q.f === 7), "flat embers all the while, no flames");
    const mid = at.filter((q) => Math.abs(q.x) < 20);
    assert.ok(mid.length >= 1 && mid.every((q) => q.up > 34), `over the embers, not in them: ${mid.map((q) => q.up)}`);
    const rest = at.filter((q, i) => i && Math.abs(q.x - at[i - 1].x) < 0.5 && Math.abs(q.x) > 50);
    assert.ok(rest.some((q) => q.x < 0) && rest.some((q) => q.x > 0), "it sets off on one side and lands on the other");
    await until(p, () => __flames(), null, 60000);
    await until(p, () => __seen().length === 0, null, 60000);
    await fine(p, 3);
    assert.equal(await p.evaluate(() => wb.jtDate.st.fire), "lit");
  }, { mode: "window", cfg: cfg("clear-night", "night"), timeout: 260000 });

  h.test("a storm: the pile covered and unlit; one that finds the fire burning leaves ash, and only fresh wood burns again", async (p) => {
    await install(p);
    await until(p, () => __box("johannisfeuer") && __seen().length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __frame()), 1);
    assert.equal(await p.evaluate(() => +getComputedStyle(__box("johannisfeuer").querySelector(".ember-g")).opacity), 0);
    await until(p, () => wb.jtDate, null, 5000);
    await p.evaluate(() => { wb.jtDate.st = { ...wb.jtDate.st, fire: "lit" }; }); // as if it had been lit before
    await until(p, () => __frame() === 8, null, 60000);
    await sky(p, {});
    await p.evaluate(() => { __rec.length = 0; });
    await until(p, () => __frame() === 0, null, 90000);
    assert.equal(await p.evaluate(() => wb.jtDate.st.fire), "pile", "the wood laid stays laid, whatever comes between");
    await until(p, () => __flames(), null, 60000);
    const frames = [...new Set((await record(p)).map((r) => r.f))];
    assert.deepEqual(frames.slice(0, 2), [8, 0], `ash, then fresh wood, then flames: ${frames}`);
    await fine(p);
  }, { mode: "window", cfg: cfg("lightning-rainy", "night"), timeout: 220000 });

  h.test("fog: pale flames, the hill solid and nothing drawn half through", async (p) => {
    await install(p);
    await until(p, () => __box("johannisfeuer") && __seen().length >= 2, null, 40000);
    const r = await p.evaluate(() => ({ f: __frame(), op: [...__box("johannisfeuer").querySelectorAll(".jt-hill, .jt-hill img, .ember-f, .ember-f img")].map((e) => +getComputedStyle(e).opacity) }));
    assert.ok(r.f >= 10 && r.f <= 12, `${r.f}`);
    assert.ok(r.op.length >= 4 && r.op.every((o) => o === 1), r.op.join());
  }, { mode: "window", cfg: cfg("fog", "night"), timeout: 90000 });

  h.test("wind at dusk: everybody on the upwind side", async (p) => {
    await install(p);
    await until(p, () => __flames(), null, 60000);
    await until(p, () => __seen().length === 0, null, 60000);
    await fine(p);
    const lit = (await record(p)).filter((r) => r.flames).flatMap((r) => r.people).filter((q) => q.up > -30 && q.up < 60);
    assert.ok(lit.length && lit.every((q) => q.x < 0), "nobody in the smoke");
  }, { mode: "window", cfg: cfg("windy", "dusk"), timeout: 200000 });

  h.test("snow at dusk: the pile is brushed off before it burns; the snow stays on the hill", async (p) => {
    await install(p);
    await until(p, () => __frame() === 0 && __box("johannisfeuer").querySelector(".jt-psnow"), null, 30000);
    await until(p, () => __frame() === 0 && !__box("johannisfeuer").querySelector(".jt-psnow"), null, 60000);
    await until(p, () => __flames(), null, 60000);
    assert.equal(await p.evaluate(() => __box("johannisfeuer").querySelectorAll(".jt-snow").length), 1);
    await fine(p);
  }, { mode: "window", cfg: cfg("snowy", "dusk", { temperature: -2 }), timeout: 160000 });

  h.test("the small hours: embers, a man with a lantern, nobody else", async (p) => {
    await install(p);
    await until(p, () => __box("johannisfeuer") && __seen("man").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __frame()), 7);
    assert.equal(await p.evaluate(() => __seen().length), 1);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true }), timeout: 90000 });

  // half-width tiles: at 390 and 700 px the two cards of the stack, one right
  // under the other, are the only wide ones; at 650 px the tiles are too
  // narrow for the well too, so the hill stands alone
  for (const width of [390, 600, 650, 700]) h.test(`half-width tiles on a ${width} px screen: the hill and the well apart, whoever comes clear of the flames and of the others`, async (p) => {
    await install(p);
    await until(p, () => __box("johannisfeuer") && __seen().length >= 1, null, 60000);
    assert.equal(await p.evaluate(() => T.decor("brunnen").length), width === 650 ? 0 : 1, "the well");
    assert.ok((await p.evaluate(() => __hillCard())) >= 172, "the hill on a card with a place beside it");
    await until(p, () => __seen().length === 0, null, 60000);
    assert.ok(await p.evaluate(() => __flames()), "lit");
    await fine(p, 1);
  }, { mode: "window", viewport: { width, height: 800 }, cfg: cfg("clear-night", "dusk"), timeout: 160000 });

  h.test("day into dusk where only two stacked cards fit: the well makes room for the hill", async (p) => {
    await install(p);
    await until(p, () => __box("brunnen") && __box("brunnen").querySelector(".jt-deck"), null, 60000);
    await sky(p, { phase: "dusk" });
    await until(p, () => __box("johannisfeuer"), null, 60000);
    await until(p, () => __flames(), null, 60000);
    assert.equal(await p.evaluate(() => T.decor("brunnen").length), 0);
    await fine(p, 1);
  }, { mode: "window", viewport: { width: 650, height: 800 }, cfg: cfg("sunny", "morning", { rising: true }), timeout: 200000 });

  h.test("on a phone at dusk: one fire, one well, at most four walkers", async (p) => {
    await install(p);
    await until(p, () => __box("johannisfeuer") && __seen().length >= 1, null, 40000);
    await until(p, () => __seen().length === 0, null, 60000);
    const most = Math.max(...(await record(p)).map((r) => r.people.length));
    assert.ok(most <= 4, `walkers: ${most}`);
    assert.equal(await p.evaluate(() => T.decor("johannisfeuer").length + T.decor("brunnen").length), 2);
    await fine(p, 2);
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg("clear-night", "dusk"), timeout: 120000 });
});
