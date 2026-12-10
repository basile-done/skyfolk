// Tall decorations stand where the card above is empty (#81; docs/DECISIONS.md,
// "Rules for every show", "A tall decoration stands where the card above is empty"),
// for every show: its main part plays on the demo dashboard at 1280 and at
// 390 px, and wherever one of its decorations stands on a card that has a
// blank spot of the decoration's size above it (nothing drawn there: text,
// icons, pictures, painted controls), the decoration covers no text of the
// card above. What is drawn is found here on its own (the page's text nodes
// and pictures, not the core's measure); the decoration's size is its box,
// the band above its card from its top, along the card 10 px in from its
// sides; what it covers is what it really draws (its pictures; not a figure
// passing through its box, data-sf-actor, such as a bird flying in to its
// nest, which is a character for the rules). With no
// blank spot it takes the least bad place, which this test does not judge.
// A decoration that stands beside another (follow: gifts under a tree) is
// judged with it: the two need a blank spot together (as the core slides
// them, "Decorations on one card keep off each other"), and a place that a
// decoration drawn before it holds on the card is no blank spot for it.
// For the six shows that choose their cards by the rule (OWN), it also checks
// the choice: a decoration on a card with no blank spot, while another card
// it could stand on had one (at least as wide as its own card, in the pool
// it chose from, under three quarters of the screen, with room under the
// line, carrying no other decoration), fails; and each of them must have
// had something to check (its part: PARTS, else the day). The props of
// cardSpots, which slide along their card's top, never leave their card.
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
// their decoration stands in a blank spot, then draws past its own box over
// the card above. Those hits are reported, not counted; everything else is.
const KNOWN = {
  "sf-ilie-ro": [/^honey at /, "the honey drops in from 18 px above its box"],
  "siebenschlaefer-de": [/^siebenschlaefer-nest at /, "the Zs rise about 26 px over the nest's box"],
};
// The shows whose card choice follows the rule (0.3.0), and the part each is checked in.
const OWN = ["dragobete-ro", "armindeni-ro", "santo-antonio-pt", "a-festa-pt", "junii-brasovului-ro", "sao-joao-pt"];
const PARTS = {};

// In the page: play the main part to its end (at most ms) and sample the
// decorations every 250 ms. → { samples, checked, bad: [why] }
async function sample([id, ms, part, own]) {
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
  // the top edges of the cards (a decoration rising past a card's top covers that card), for the choice
  const edges = [];
  for (const e of T.deepAll((n) => n.localName === "ha-card" && !ours(n))) { const q = __rect(e); if (ok(q) && !inStrip(q)) edges.push({ left: q.left, right: q.right, top: q.top - 3, bottom: q.top + 3, card: q.top }); }
  // a place along card c for a box w wide from y down to the card's top, covering nothing drawn (nor
  // o.also), 10 px in from the card's sides (o.lo, o.hi: the range of its left edge instead)?
  const blank = (c, w, y, o = {}) => {
    const lo = o.lo != null ? o.lo : c.left + 10, hi = o.hi != null ? o.hi : c.left + c.width - 10 - w;
    if (hi < lo) return false;
    const cut = [...drawn, ...(o.also || []).filter((q) => q.card < c.top - 4), ...(o.held || [])].filter((q) => q.bottom > y + 1 && q.top < c.top - 1).map((q) => [q.left - w + 1, q.right - 1]).sort((a, b) => a[0] - b[0]); // touching by 1 px is not covering (as hit)
    let x = lo;
    for (const [a, b] of cut) { if (a >= x + 1) break; x = Math.max(x, b); }
    return x <= hi;
  };
  // A decoration that stands beside another (spec.follow: gifts under a tree) moves with it, so
  // the two have a blank spot only together: one for the leader's box with the follower's beside
  // it, on the side it stands or the other (as the core places it), both on the card.
  const at = (c, x, w, y, held = []) => x >= c.left + 10 - 0.5 && x + w <= c.left + c.width - 10 + 0.5 && ![...drawn, ...held].some((q) => q.bottom > y + 1 && q.top < c.top - 1 && Math.min(x + w, q.right) - Math.max(x, q.left) > 1);
  const groupBlank = (L, F, held) => {
    const c = L.card, gap = F.x < L.x ? L.x - (F.x + F.w) : F.x - (L.x + L.w), sides = [F.x - L.x, F.x < L.x ? L.w + gap : -(gap + F.w)];
    for (let x = Math.floor(c.left); x <= c.left + c.width; x++) if (at(c, x, L.w, L.y, held) && sides.some((dx) => at(c, x + dx, F.w, F.y, held))) return true;
    return false;
  };
  // Decorations keep off each other (DECISIONS, "Decorations on one card keep off each other"):
  // a place another decoration on the card holds, drawn before this one, is not a blank spot for it.
  const heldBy = (d, c, skip) => {
    const out = [];
    for (const e of sfTest.DECOR.list) {
      if (e === d) break;
      if (e.weather || e.dead || e.under || e.all || skip.includes(e)) continue;
      const b = e.boxes.get(c.el);
      if (b) out.push({ left: b.x, right: b.x + b.w, top: b.y, bottom: c.top });
    }
    return out;
  };
  const groupOf = (d, box) => {
    const L = d.follow && !d.follow.dead ? d.follow : d, lb = L.boxes.get(box.card.el);
    const fs = sfTest.DECOR.list.filter((f) => f.follow === L && !f.dead && f.boxes.get(box.card.el));
    return lb && fs.length ? fs.map((f) => [lb, f.boxes.get(box.card.el)]) : null;
  };
  const out = { samples: 0, checked: 0, bad: [], choice: [], off: [] };
  let done = false;
  wb.playSeasonal(`${id}:${part}`).then(() => { done = true; }, () => { done = true; });
  const t0 = performance.now();
  while (!done && performance.now() - t0 < ms) {
    if (sfTest.DECOR.state === "shown") for (const d of sfTest.DECOR.list) {
      if (d.weather || d.dead) continue;
      const r = d.reach, R = typeof r === "number" ? { t: Math.max(0, r), l: 0, r: 0 } : { t: (r && r.t) || 0, l: (r && r.l) || 0, r: (r && r.r) || 0 }; // what turns in it (spec.reach)
      const wide = d.zone && d.zone !== "top" && d.zone !== "bottom";
      for (const box of d.boxes.values()) {
        const c = box.card, y = box.y - R.t, w = wide ? box.w + R.l + R.r : box.w;
        // a prop of cardSpots slides along its card: never off it
        for (const sp of box.el.querySelectorAll("[data-spot]")) {
          const q = __rect(sp), why = `${d.id}: a prop at ${Math.round(q.left)}–${Math.round(q.right)} off its card ${Math.round(c.left)}–${Math.round(c.left + c.width)}`;
          if ((q.left < c.left - 1 || q.right > c.left + c.width + 1) && !out.off.includes(why)) out.off.push(why);
        }
        if (!(y < c.top - 1)) continue;
        const group = groupOf(d, box), lead = d.follow && !d.follow.dead ? d.follow : d;
        const held = heldBy(lead, c, sfTest.DECOR.list.filter((f) => f.follow === lead));
        // with no blank place for the group, the leader is still judged alone (the core slides it alone)
        const alone = !group || (d === lead && !group.every(([L, F]) => groupBlank(L, F, held)));
        if (alone ? !blank(c, w, y, { held }) : !group.every(([L, F]) => groupBlank(L, F, held))) {
          // the choice: no blank spot on its card even as the core lets it stand (its inset, what
          // turns in it overhanging the card), while another card it could stand on had one
          if (!own || !wide || !alone) continue;
          const ins = d.inset != null ? d.inset : 3, lo = c.left + ins - R.l, hi = c.left + c.width - ins + R.r - w;
          if (blank(c, w, y, { lo, hi })) continue;
          const up = c.top - y, held = new Set();
          for (const e of sfTest.DECOR.list) if (!e.weather && !e.dead) for (const k of e.boxes.keys()) held.add(k);
          const pool = d.all || !sfTest.DECOR.cards.length ? sfTest.DECOR.all : sfTest.DECOR.cards;
          const alt = pool.find((k) => !held.has(k.el) && k.width >= c.width && k.top < innerHeight * 0.75 && k.room >= up && blank(k, w, k.top - up, { also: edges }));
          const K = sfTest.TOOLKIT, need = K.spotNeed(d), cost = (k) => (need ? Math.round(K.blankCost(k, need)) : "-");
          const why = `${d.id} on the card at ${Math.round(c.left)},${Math.round(c.top)} (no blank spot ${Math.round(w)} × ${Math.round(up)}), while the card at ${alt && Math.round(alt.left)},${alt && Math.round(alt.top)} had one (the core's cost: ${cost(c)} there, ${alt && cost(alt)} here)`;
          if (alt && !out.choice.includes(why)) out.choice.push(why);
          continue;
        }
        out.checked++;
        for (const m of box.el.querySelectorAll("img,svg,canvas")) {
          if (+getComputedStyle(m).opacity < 0.05) continue;
          if (m.closest("[data-sf-actor]")) continue; // a figure passing through the decoration's box (a bird flying in): a character, DECISIONS #7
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
      const part = PARTS[id] || "day", own = OWN.includes(id);
      const run = async (pg) => { await prepare(pg, id, part); return pg.evaluate(sample, [id, 45000, part, own]); };
      const [a, b] = await Promise.all([run(p), run(p2)]);
      console.log(`# ${id} (${part}): 1280 px ${a.samples} samples, ${a.checked} boxes checked; 390 px ${b.samples} samples, ${b.checked} boxes checked`);
      assert.deepEqual(p2.errs, [], "390 px: no page errors");
      const [re, gap] = KNOWN[id] || [], known = (x) => !!re && re.test(x);
      for (const [w, r] of [[WIDTHS[0], a], [WIDTHS[1], b]]) {
        assert.ok(r.samples >= 5, `${w} px: ${r.samples} samples`);
        if (r.bad.some(known)) console.log(`# ${id}: ${w} px, known gap (${gap}): ${r.bad.filter(known).join("; ")}`);
        assert.deepEqual(r.bad.filter((x) => !known(x)), [], `${w} px: a decoration over text where a blank spot was free`);
        assert.deepEqual(r.choice, [], `${w} px: a card with no blank spot chosen while another had one`);
        assert.deepEqual(r.off, [], `${w} px: a prop along a card's top stays on its card`);
      }
      if (own) assert.ok(a.checked + b.checked > 0, `${id}: something to check (a decoration in a blank spot)`);
    } finally {
      await p2.context().close();
    }
  }, { ...PAGE, viewport: { width: 1280, height: 800 }, timeout: 150000 });
});
