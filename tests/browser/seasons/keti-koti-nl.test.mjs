// Keti Koti on the mock dashboard: the eve at home (garland and pot) and the
// day (the wreath in the morning, the walk with parasols, the meal), rain and
// no cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "keti-koti-nl";
const cfg = (pv, wx = {}) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2027-01-10", condition: "sunny", phase: "morning", temperature: 17, ...wx } });
const opt = (pv, wx) => ({ mode: "window", cfg: cfg(pv, wx), timeout: 90000 });
const actor = (p, name) => until(p, (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`), name, 40000);

describe("Keti Koti", () => {
  h.test("30 June, morning: the home on a card, the garland is fastened up", async (p) => {
    await until(p, () => T.decor("home").length === 1 && T.decor("home")[0].dataset.garland === "1", null, 20000);
    await until(p, () => T.decor("home")[0].dataset.garland === "2", null, 40000);
  }, opt(`${ID}:lead`));

  h.test("30 June, afternoon: the pot cooks", async (p) => {
    await until(p, () => T.decor("home").length === 1 && T.decor("home")[0].dataset.pot === "cooking", null, 20000);
    await actor(p, "auntie");
  }, opt(`${ID}:lead`, { phase: "afternoon" }));

  h.test("1 July, morning: a bare plinth, then the wreath is laid and stays", async (p) => {
    await until(p, () => T.decor("plinth").length === 1 && T.decor("plinth")[0].dataset.wreath === "0", null, 20000);
    await actor(p, "man");
    await until(p, () => T.decor("plinth")[0].dataset.wreath === "1", null, 40000);
  }, opt(`${ID}:day`));

  h.test("1 July, afternoon: the women walk with parasols over the cards; the table stands", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 20000);
    // each woman, with her parasol, walks farther than a card is wide (the walk; at the table they stand)
    await until(p, () => ["auntie", "neighbour"].map((n) => {
      const a = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
      if (!a || !a.querySelector('[data-look="parasol"]')) return false;
      const x = a.getBoundingClientRect().left;
      a.kkPath = (a.kkPath || 0) + Math.abs(x - (a.kkLast ?? x));
      a.kkLast = x;
      return a.kkPath > 300;
    }).every(Boolean), null, 40000);
  }, opt(`${ID}:day`, { phase: "afternoon" }));

  h.test("1 July, evening: the meal with bowls by lamplight", async (p) => {
    await until(p, () => T.decor("table").length === 1 && T.decor("table")[0].querySelector(".glow"), null, 20000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="auntie"] [data-look="bowl"]'), null, 40000);
  }, opt(`${ID}:day`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("1 July, dusk: the notes rise from above the singers' heads, never on the card under them", async (p) => {
    const r = await until(p, () => {
      const box = (e) => e.getBoundingClientRect();
      const figs = ["auntie", "man", "child", "neighbour"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)).filter(Boolean)
        .map((a) => [...a.querySelectorAll('.fr, [data-look="parasol"], [data-look="umbrella"]')].map(box).filter((b) => b.height))
        .filter((l) => l.length).map((l) => ({ top: Math.min(...l.map((b) => b.top)), left: Math.min(...l.map((b) => b.left)), right: Math.max(...l.map((b) => b.right)) }));
      for (const el of document.querySelectorAll("#skyfolk-show .kk-note")) {
        const b = box(el), cx = (b.left + b.right) / 2;
        if (!b.height || el.kkSeen) continue;
        const mid = (g) => Math.abs((g.left + g.right) / 2 - cx), f = figs.sort((m, n) => mid(m) - mid(n))[0];
        if (!f || b.bottom > f.top + 1) return { bad: [b.top, b.bottom, cx], fig: f || null };
        el.kkSeen = true;
        window.kkNotes = (window.kkNotes || 0) + 1;
      }
      return (window.kkNotes || 0) >= 3 && { ok: window.kkNotes };
    }, null, 60000).then((x) => x.jsonValue());
    assert.ok(r.ok, JSON.stringify(r));
  }, opt(`${ID}:day`, { phase: "dusk" }));

  h.test("1 July, rain: an umbrella for the man, a parasol for the woman", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="man"] [data-look="umbrella"]'), null, 30000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="auntie"] [data-look="parasol"]'), null, 30000);
  }, opt(`${ID}:day`, { condition: "rainy" }));

  h.test("1 July, afternoon: after the walk a bowl reaches the next card and the child wears the beads", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="man"] [data-look="bowl"]'), null, 80000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="necklace"]'), null, 30000);
  }, opt(`${ID}:day`, { phase: "afternoon" }));

  h.test("no cards: the wreath is carried to a plinth on the bottom edge, everyone apart from it", async (p) => {
    const s = await until(p, () => {
      const q = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`), all = ["man", "auntie", "neighbour", "child"].map(q), base = q("plinth");
      if (!base || all.some((a) => !a || +getComputedStyle(a).opacity < 0.9)) return false;
      const b = base.getBoundingClientRect(), r = all.map((a) => a.querySelector(".fr").getBoundingClientRect()).sort((m, n) => m.left - n.left);
      return { bottom: Math.min(...r.map((x) => x.bottom)), off: r.every((x) => x.right <= b.left || x.left >= b.right), apart: r.every((x, i) => !i || x.left >= r[i - 1].right - 1) };
    }, null, 30000).then((x) => x.jsonValue());
    assert.ok(s.bottom > 760 && s.off && s.apart, JSON.stringify(s));
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="man"] [data-look="wreath"]'), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("plinth").length), 0);
  }, { ...opt(`${ID}:day`), query: { tiles: "0", stack: "0" } });

  for (const [id, part, wx] of [["home", "lead", { phase: "afternoon" }], ["plinth", "day", {}]]) h.test(`no cards: the ${id} fades in and out on the bottom edge`, async (p) => {
    const f = await p.evaluate((id) => new Promise((done) => {
      const film = [], t0 = performance.now();
      const look = () => {
        const a = document.querySelector(`#skyfolk-show [data-sf-actor="${id}"]`);
        if (a) film.push(+getComputedStyle(a).opacity);
        if ((!a && film.length) || performance.now() - t0 > 60000) return done({ gone: !a, n: film.length, first: film[0], last: film.at(-1), most: Math.max(...film) });
        requestAnimationFrame(look);
      };
      look();
    }), id);
    assert.ok(f.gone && f.most > 0.95 && f.first < 0.6 && f.last < 0.6, JSON.stringify(f));
  }, { ...opt(`${ID}:${part}`, wx), query: { tiles: "0", stack: "0" } });

  h.test("no cards, 30 June: the home on the bottom edge keeps its garland and pot", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="home"] [data-look="garland"]') && document.querySelector('#skyfolk-show [data-sf-actor="home"] [data-look="pot"]'), null, 30000);
  }, { ...opt(`${ID}:lead`), query: { tiles: "0", stack: "0" } });
});

// On the demo dashboard at phone width, where the cards are narrow.
const phone = (pv, wx) => ({ ...opt(pv, wx), query: { demo: "home" }, viewport: PHONE });
// What a figure holds, read the first moment it is on the stage.
const atFirstSight = (p, name, look) => until(p, ([n, l]) => {
  const a = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
  if (!a) return false;
  const e = a.querySelector(`[data-look="${l}"]`);
  return { held: !!e, opacity: e ? +getComputedStyle(e).opacity : null };
}, [name, look], 60000).then((x) => x.jsonValue());

describe("Keti Koti: what is carried, taken up and put down", () => {
  for (const wx of [{ condition: "rainy" }, { condition: "sunny" }, { condition: "snowy", temperature: -3 }]) {
    h.test(`1 July, ${wx.condition}: the wreath is in the man's hands or on the plinth, never loose in the air`, async (p) => {
      const r = await p.evaluate(() => new Promise((done) => {
        const box = (e) => e.getBoundingClientRect();
        const meet = (a, b) => a.left <= b.right && b.left <= a.right && a.top < b.bottom && b.top < a.bottom;
        // what is drawn, not the pictures' boxes: the man's body, the stone
        const inner = (e, side) => { const r = box(e); return { left: r.left + side, right: r.right - side, top: r.top, bottom: r.bottom }; };
        let src = null, seen = 0, loose = 0;
        const t0 = performance.now();
        const look = () => {
          const man = document.querySelector('#skyfolk-show [data-sf-actor="man"]'), plinth = T.decor("plinth")[0];
          const held = man && man.querySelector('[data-look="wreath"]');
          if (held) src = held.querySelector("img").src;
          if (src && man && plinth) {
            for (const img of document.querySelectorAll("#skyfolk-show img")) {
              if (img.src !== src) continue;
              const w = box(img.parentElement);
              seen++;
              if (!meet(w, inner(man.querySelector(".fr"), 8)) && !meet(w, inner(plinth, 8))) loose++;
            }
            if (plinth.dataset.wreath === "1") return done({ seen, loose, laid: true });
          }
          if (performance.now() - t0 > 60000) return done({ seen, loose, laid: false });
          requestAnimationFrame(look);
        };
        look();
      }));
      assert.ok(r.laid && r.seen > 20 && !r.loose, JSON.stringify(r));
    }, phone(`${ID}:day`, wx));
  }

  for (const [when, pv, wx, ids] of [["the eve", `${ID}:lead`, { phase: "afternoon" }, ["home"]], ["the afternoon", `${ID}:day`, { phase: "afternoon", temperature: 31 }, ["table"]], ["the morning", `${ID}:day`, {}, ["plinth"]], ["dusk in fog", `${ID}:day`, { phase: "dusk", condition: "fog" }, ["table"]]]) {
    h.test(`${when}: the ${ids} fades in`, async (p) => {
      for (const id of ids) {
        const fading = await until(p, (id) => {
          const d = T.decor(id)[0];
          return d && { on: d.getAnimations().some((a) => a.playState === "running" && a.effect.getKeyframes().some((k) => k.opacity !== undefined)) };
        }, id, 30000).then((x) => x.jsonValue());
        assert.ok(fading.on, id);
      }
    }, phone(pv, wx));
  }

  for (const [when, pv, wx, list] of [
    ["dusk", `${ID}:day`, { phase: "dusk", condition: "fog" }, [["auntie", "bowl"], ["man", "bowl"], ["child", "bowl"], ["neighbour", "bowl"]]],
    ["the evening", `${ID}:day`, { phase: "night", condition: "clear-night", rising: false }, [["auntie", "bowl"], ["neighbour", "bowl"]]],
    ["dawn", `${ID}:day`, { phase: "dawn" }, [["man", "wreath"]]],
    ["the morning", `${ID}:day`, {}, [["man", "wreath"]]],
    ["30 June, small hours", `${ID}:lead`, { phase: "night", condition: "clear-night", rising: true }, [["auntie", "paper"]]],
    ["30 June, dawn", `${ID}:lead`, { phase: "dawn" }, [["man", "basket"]]],
    ["30 June, afternoon", `${ID}:lead`, { phase: "afternoon" }, [["child", "bowl"]]],
  ]) {
    h.test(`${when}: a figure arrives with its thing in its hands`, async (p) => {
      for (const [name, look] of list) assert.ok((await atFirstSight(p, name, look)).held, `${name}: ${look}`);
    }, phone(pv, wx));
  }

  // the folded parasol lies at whichever end of the home she comes to: both
  // ways, on the phone and on a wide screen
  for (const [where, o] of [["a phone", phone], ["a wide screen", opt]]) {
    h.test(`1 July, small hours, ${where}: the parasol is taken up beside her and leant back, fading`, async (p) => {
      const sample = () => until(p, () => {
        const a = document.querySelector('#skyfolk-show [data-sf-actor="auntie"]'), open = a && a.querySelector('[data-look="parasol"]');
        const lean = T.decor("home")[0] && T.decor("home")[0].querySelector('[data-k="leaning"]');
        if (!open || !lean) return false;
        const mid = (e) => { const r = e.getBoundingClientRect(); return (r.left + r.right) / 2; };
        const v = [+getComputedStyle(open).opacity, +getComputedStyle(lean).opacity];
        return v.every((x) => x > 0.05 && x < 0.95) && { apart: Math.abs(mid(open) - mid(lean)) };
      }, null, 40000).then((x) => x.jsonValue());
      const up = await sample();
      assert.ok(up.apart < 60, JSON.stringify(up));
      await until(p, () => +getComputedStyle(document.querySelector('#skyfolk-show [data-sf-actor="auntie"] [data-look="parasol"]') || document.body).opacity > 0.99, null, 20000);
      await sample();
    }, o(`${ID}:day`, { phase: "night", condition: "clear-night", rising: true }));
  }
});
