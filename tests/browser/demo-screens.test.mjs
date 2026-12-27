// The demo look (?demo=home) at the eleven screen sizes of screens.test.mjs
// (tests/browser/lib/screens.mjs). Home Assistant's sections view keeps at
// most 4 columns of at most 500 px, centred, so on a big screen the cards sit
// in the middle with empty sky on both sides (screens.test.mjs fills the width
// with the plain mock instead). At each size:
//   - the layout: the columns Home Assistant's breakpoints give, none wider
//     than 500 px, the view centred, no horizontal scroll; the weather card
//     and a sky covering the whole viewport;
//   - caps on every card;
//   - Christmas Eve at night: Santa walks onto a card, nothing in the keep-clear zone,
//     sprites at whole CSS pixels per art pixel;
//   - the snowman (a decoration) built on a card, inside the viewport, clear of
//     the zone.
// Not measurable here (docs/BACKLOG.md, "Tests"): what the sky and the shows
// really cost per frame on a 4K monitor or a slow tablet; headless Chrome
// draws without the GPU of the real screen.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, until } from "./lib/helpers.mjs";
import { SCREENS } from "./lib/screens.mjs";

const h = harness();

// hui-sections-view's columns by width (tests/browser/mock/demo/theme.mjs, VIEW_CSS).
const columnsAt = (w) => (w >= 1440 ? 4 : w >= 1088 ? 3 : w >= 736 ? 2 : 1);
const MAX_SECTION = 500;

// In the page: the room sections, the sky layer, the weather card.
const layout = () => {
  const secs = T.deepAll((n) => n.localName === "hui-section")
    .filter((s) => !s.shadowRoot.querySelector("hui-grid-section").shadowRoot.querySelector("skyfolk-card"))
    .map((s) => __rect(s)).map((r) => ({ l: r.left, r: r.right, w: r.width }));
  const L = T.layer(), lr = L && __rect(L), c = __rect(wb.shadowRoot.querySelector("ha-card"));
  const covers = (r) => r.left <= 0.5 && r.top <= 0.5 && r.right >= innerWidth - 0.5 && r.bottom >= innerHeight - 0.5;
  return {
    secs, vw: innerWidth, vh: innerHeight, dpr: devicePixelRatio,
    layer: lr ? [lr.left, lr.top, lr.right, lr.bottom].map(Math.round) : null,
    covered: !!L && [...L.querySelectorAll(".l")].some((e) => covers(__rect(e))),
    hscroll: document.documentElement.scrollWidth > innerWidth + 1,
    card: { w: c.width, h: c.height, l: c.left, r: c.right, text: wb.shadowRoot.querySelector(".t").textContent.trim() },
  };
};

// In the page: play a show (id:part) until ready() returns a value, watching
// the keep-clear zone and the sprites' scale meanwhile.
const watch = (p, id, ready, timeout) => p.evaluate(async ({ id, readySrc, timeout }) => {
  const ready = eval(readySrc);
  const scales = () => [...document.querySelectorAll("#skyfolk-show img, #skyfolk-decor img")].filter((i) => i.naturalWidth && i.offsetWidth)
    .map((i) => ({ kx: i.offsetWidth / i.naturalWidth, ky: i.offsetHeight / i.naturalHeight, src: i.closest("[data-sf-actor]")?.dataset.sfActor || i.closest("[data-sf-decor]")?.dataset.sfDecor || "?" }));
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  await T.until(T.decorSettled, 30000, 50);
  const hits = new Map(), bad = new Map();
  let seen = 0;
  const look = () => {
    for (const x of sfTest.zoneHits(sfTest.showRects(), sfTest.keepClear(wb), innerWidth)) hits.set(`${x.why}:${x.kind}:${x.name}`, `${x.why}:${x.kind}:${x.name} at ${Math.round(x.l)},${Math.round(x.t)}`);
    for (const k of scales()) { seen++; if (!Number.isInteger(k.kx) || k.kx !== k.ky || k.kx < 1) bad.set(`${k.src} ${k.kx}x${k.ky}`, `${k.src} ${k.kx}x${k.ky}`); }
  };
  wb.playSeasonal(id);
  const t0 = performance.now();
  let ok = null;
  while (!(ok = ready()) && performance.now() - t0 < timeout) { look(); await T.sleep(100); }
  look();
  sfTest.SHOW.stop();
  return { ok, hits: [...hits.values()], scales: seen, badScales: [...bad.values()] };
}, { id, readySrc: `(${ready})`, timeout });

// Santa's feet on a card top, over the card.
const santaOn = () => {
  const s = T.santa();
  if (!s) return null;
  const r = T.rect(s);
  return T.cards().some((c) => r.b >= c.t - 1 && r.b <= c.t + 3 && r.x >= c.l && r.x <= c.r) ? { x: Math.round(r.x), b: Math.round(r.b) } : null;
};
// The snowman's boxes, each on a card and inside the viewport.
const snowmanPlaced = () => {
  const cards = T.cards(), boxes = [...document.querySelectorAll('#skyfolk-decor [data-sf-decor="snowman"] .db')].map((b) => __rect(b)).filter((r) => r.width);
  if (!boxes.length) return null;
  return { n: boxes.length, bad: boxes.filter((r) => !(r.left >= -0.5 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5 && cards.some((c) => r.left >= c.l - 1 && r.right <= c.r + 1 && r.top <= c.t + 4 && r.bottom >= c.t - 4))).map((r) => [r.left, r.top, r.right, r.bottom].map(Math.round)) };
};

describe("the demo look at every screen size", () => {
  for (const s of SCREENS) {
    h.test(`${s.name} ${s.width}×${s.height} @${s.scale}x: ${columnsAt(s.width)} centred column${columnsAt(s.width) > 1 ? "s" : ""} of at most ${MAX_SECTION} px, caps, Santa, the snowman`, async (p) => {
      const L = await p.evaluate(layout);
      assert.deepEqual([L.vw, L.vh, L.dpr], [s.width, s.height, s.scale], "the viewport");
      // the layout
      const cols = [...new Set(L.secs.map((x) => Math.round(x.l)))];
      assert.equal(cols.length, columnsAt(s.width), `columns at ${s.width} px (lefts ${cols})`);
      const widest = Math.max(...L.secs.map((x) => x.w));
      assert.ok(widest <= MAX_SECTION + 0.5, `sections at most ${MAX_SECTION} px (${widest.toFixed(1)})`);
      const left = Math.min(...L.secs.map((x) => x.l)), right = s.width - Math.max(...L.secs.map((x) => x.r));
      assert.ok(Math.abs(left - right) <= 1, `the view centred (${left.toFixed(1)} px left, ${right.toFixed(1)} px right)`);
      assert.equal(L.hscroll, false, "no horizontal scroll");
      assert.ok(L.card.w > 200 && L.card.h >= 28 && L.card.l >= 0 && L.card.r <= s.width && L.card.text, `the weather card renders (${JSON.stringify(L.card)})`);
      assert.deepEqual(L.layer, [0, 0, s.width, s.height], "the sky layer is the viewport");
      assert.ok(L.covered, "a sky plane covers the whole viewport");
      // caps on every card
      await until(p, () => T.match().ok && T.capOpacity() > 0.99, null, 30000);
      const m = await p.evaluate(() => T.match());
      assert.equal(m.caps, m.cards, `a cap on every card (${m.cards} cards)`);
      console.log(`# ${s.name}: ${cols.length} ×  ${widest.toFixed(0)} px, ${left.toFixed(0)} px each side; ${m.cards} cards`);
      // the night of Christmas Eve: Santa on a card
      const x = await watch(p, "christmas:day:0", santaOn, 40000);
      assert.ok(x.ok, "Santa walks onto a card");
      assert.deepEqual(x.hits, [], "Christmas: nothing in the keep-clear zone");
      assert.ok(x.scales > 0, "Christmas: sprites seen");
      assert.deepEqual(x.badScales, [], "Christmas: whole CSS pixels per art pixel");
      // the snowman: a decoration on a card
      const sn = await watch(p, "snowman:day", snowmanPlaced, 30000);
      assert.ok(sn.ok, "the snowman is built");
      assert.deepEqual(sn.ok.bad, [], "the snowman on a card, inside the viewport");
      assert.deepEqual(sn.hits, [], "the snowman: nothing in the zone");
      assert.deepEqual(sn.badScales, [], "the snowman: whole CSS pixels per art pixel");
    }, { mode: "window", viewport: { width: s.width, height: s.height }, scale: s.scale, cfg: XMAS, query: { demo: "home" }, timeout: 180000 });
  }
});
