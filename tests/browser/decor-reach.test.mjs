// Tall decorations stand where the card above is empty (#81; docs/DECISIONS.md,
// "Rules for every show", "Decorations stand where the card above is empty"),
// for every show: its main part plays on the demo dashboard at 1280 and at
// 390 px, and wherever one of its decorations stands on a card that has a
// blank spot of the decoration's size above it (nothing drawn there: text,
// icons, pictures, painted controls), the decoration covers no text of the
// card above. What is drawn is found here on its own (the page's text nodes
// and pictures, not the core's measure); the decoration's size is its box,
// the band above its card from its top, along the card 10 px in from its
// sides; what it covers is what it really draws (its pictures). With no
// blank spot it takes the least bad place, which this test does not judge.
// Split by show like the conformance files (lib/split.mjs): SF_SEASON=<shows>
// checks only those.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, openMock } from "./lib/browser.mjs";
import { prepareShow as prepare } from "./lib/helpers.mjs";
import { seasonFiles } from "../../dev/build.mjs";
import { splitByShow } from "./lib/split.mjs";

const h = harness();
const { shows: SHOWS } = splitByShow("decor-reach", seasonFiles().map((s) => s.id));
const PAGE = { mode: "window", query: { demo: "home" } };
const WIDTHS = [1280, 390];
// Known gaps, shows outside the 0.3.0 work on this rule (docs/BACKLOG.md):
// they run, and a failure is reported, not counted. Each stands in a blank
// spot, and then draws past its own box over the card above.
const KNOWN = {
  "sf-ilie-ro": "the honey drops in from 18 px above its box",
  "siebenschlaefer-de": "the Zs rise about 26 px over the nest's box",
};

// In the page: play the main part to its end (at most ms) and sample the
// decorations every 250 ms. → { samples, checked, bad: [why] }
async function sample([id, ms]) {
  const ours = (n) => n.closest && n.closest(`#${sfTest.ids.SHOW_ID}, #${sfTest.ids.DECOR_ID}, #${sfTest.ids.LAYER_ID}`);
  const strip = wb.shadowRoot.querySelector("ha-card");
  const inStrip = (q) => { const s = __rect(strip); return q.left >= s.left - 1 && q.right <= s.right + 1 && q.top >= s.top - 1 && q.bottom <= s.bottom + 1; };
  const range = document.createRange();
  const ok = (q) => q.width > 1 && q.height > 1 && q.bottom > 0 && q.top < innerHeight && !inStrip(q);
  // what is drawn: text (its own list too), pictures, small painted parts inside a card
  const text = [], drawn = [];
  for (const e of T.deepAll((n) => !ours(n))) {
    for (const t of e.childNodes) if (t.nodeType === 3 && /\S/.test(t.data) && !/^(style|script)$/.test(e.localName)) {
      range.selectNodeContents(t);
      const q = range.getBoundingClientRect();
      if (ok(q)) { text.push(q); drawn.push(q); }
    }
    if (/^(svg|img|canvas|video)$/.test(e.localName) || /icon/.test(e.localName)) { const q = __rect(e); if (ok(q)) drawn.push(q); continue; }
    if (e.localName !== "ha-card" && !e.firstElementChild && (e.closest("ha-card") || (e.getRootNode().host && e.getRootNode().host.closest && e.getRootNode().host.closest("ha-card")))) {
      const cs = getComputedStyle(e), q = __rect(e);
      if (ok(q) && q.height <= 48 && (cs.backgroundImage !== "none" || !/^(transparent|rgba\(.*,\s*0\))$/.test(cs.backgroundColor))) drawn.push(q);
    }
  }
  const hit = (q, l, t, r, b, tol = 1) => Math.min(r, q.right) - Math.max(l, q.left) > tol && Math.min(b, q.bottom) - Math.max(t, q.top) > tol;
  // a place along card c for a box w wide from y down to the card's top, covering nothing drawn?
  const blank = (c, w, y) => {
    const lo = c.left + 10, hi = c.left + c.width - 10 - w;
    if (hi < lo) return false;
    const cut = drawn.filter((q) => q.bottom > y + 1 && q.top < c.top - 1).map((q) => [q.left - w, q.right]).sort((a, b) => a[0] - b[0]);
    let x = lo;
    for (const [a, b] of cut) { if (a >= x + 1) break; x = Math.max(x, b); }
    return x <= hi;
  };
  const out = { samples: 0, checked: 0, bad: [] };
  let done = false;
  wb.playSeasonal(`${id}:day`).then(() => { done = true; }, () => { done = true; });
  const t0 = performance.now();
  while (!done && performance.now() - t0 < ms) {
    if (sfTest.DECOR.state === "shown") for (const d of sfTest.DECOR.list) {
      if (d.weather || d.dead) continue;
      const R = sfTest.TOOLKIT.decorReach(d), wide = d.zone && d.zone !== "top" && d.zone !== "bottom";
      for (const box of d.boxes.values()) {
        const c = box.card, y = box.y - R.t, w = wide ? box.w + R.l + R.r : box.w;
        if (!(y < c.top - 1) || !blank(c, w, y)) continue;
        out.checked++;
        for (const m of box.el.querySelectorAll("img,svg,canvas")) {
          if (+getComputedStyle(m).opacity < 0.05) continue;
          // a frame window shows one frame of a whole sheet: clipped by what clips it
          let q = __rect(m);
          for (let n = m.parentElement; n && n !== box.el.parentElement; n = n.parentElement) {
            if (getComputedStyle(n).overflow === "visible") continue;
            const k = __rect(n);
            q = { left: Math.max(q.left, k.left), top: Math.max(q.top, k.top), right: Math.min(q.right, k.right), bottom: Math.min(q.bottom, k.bottom) };
          }
          if (!(q.right > q.left && q.bottom > q.top)) continue;
          for (const tq of text) if (tq.bottom <= c.top + 1 && hit(tq, q.left, q.top, q.right, Math.min(q.bottom, c.top))) {
            const why = `${d.id} at ${Math.round(box.x)},${Math.round(box.y)} (${box.w}×${box.h}) on the card at ${Math.round(c.left)},${Math.round(c.top)} covers text at ${Math.round(tq.left)},${Math.round(tq.top)}–${Math.round(tq.right)},${Math.round(tq.bottom)}`;
            if (!out.bad.includes(why)) out.bad.push(why);
          }
        }
      }
    }
    out.samples++;
    await T.sleep(250);
  }
  return out;
}

describe("tall decorations stand where the card above is empty, every show (#81)", () => {
  for (const id of SHOWS) h.test(`${id}: where a blank spot of its size is above the card, a decoration covers no text of the card above (demo, 1280 and 390 px)`, async (p, env) => {
    const p2 = await openMock(env, { ...PAGE, viewport: { width: 390, height: 800 } });
    try {
      const run = async (pg) => { await prepare(pg, id, "day"); return pg.evaluate(sample, [id, 45000]); };
      const [a, b] = await Promise.all([run(p), run(p2)]);
      console.log(`# ${id}: 1280 px ${a.samples} samples, ${a.checked} boxes checked; 390 px ${b.samples} samples, ${b.checked} boxes checked`);
      assert.deepEqual(p2.errs, [], "390 px: no page errors");
      for (const [w, r] of [[WIDTHS[0], a], [WIDTHS[1], b]]) {
        assert.ok(r.samples >= 5, `${w} px: ${r.samples} samples`);
        assert.deepEqual(r.bad, [], `${w} px: a decoration over text where a blank spot was free`);
      }
    } finally {
      await p2.context().close();
    }
  }, { ...PAGE, viewport: { width: 1280, height: 800 }, timeout: 150000, todo: KNOWN[id] });
});
