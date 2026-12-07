// The demo look of the mock dashboard (?demo=home|outside|gallery): Home
// Assistant's grid, headings that are not cards, clean card edges, enough
// ground for the shows, no request leaving the page, a show playing on it,
// the card's night colours reaching it, and the pictures' ambience.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "./lib/browser.mjs";
import { XMAS, until, capsSettled, santaOnCard } from "./lib/helpers.mjs";
import { VIEWS } from "./mock/demo/views.mjs";

const h = harness();
const WIDE = { width: 1440, height: 900 };
const QUIET = { seasonal: false };

// In-page: the room sections and their grid cards (hui-card children of each hui-grid-section).
const layout = () => {
  const secs = T.deepAll((n) => n.localName === "hui-section").filter((s) => !s.shadowRoot.querySelector("hui-grid-section").shadowRoot.querySelector("skyfolk-card"));
  return secs.map((s) => {
    const g = s.shadowRoot.querySelector("hui-grid-section").shadowRoot, r = __rect(s);
    const cards = [...g.children].filter((c) => c.localName === "hui-card").map((c) => ({ heading: c.firstElementChild.localName === "hui-heading-card", t: __rect(c).top, h: __rect(c).height }));
    return { l: Math.round(r.left), w: r.width, cards };
  });
};

describe("demo dashboards", () => {
  for (const [viewport, cols, width] of [[DESKTOP, 3, 384], [PHONE, 1, 374], [WIDE, 4, 320]]) {
    h.test(`layout at ${viewport.width} px: ${cols} columns of ${width} px, rows on a 64 px grid`, async (p) => {
      const secs = await p.evaluate(layout);
      assert.equal(new Set(secs.map((s) => s.l)).size, cols);
      for (const s of secs) {
        assert.ok(Math.abs(s.w - width) <= 1, `section width ${s.w}`);
        const cards = s.cards.filter((c) => !c.heading), t0 = cards[0].t;
        for (const c of cards) {
          const k = Math.round((c.t - t0) / 64);
          assert.ok(Math.abs(c.t - (t0 + k * 64)) <= 1, `card top ${c.t} off the grid (first ${t0})`);
          assert.ok([56, 120, 184, 248, 312].some((x) => Math.abs(c.h - x) <= 1), `card height ${c.h}`);
        }
      }
    }, { mode: "window", viewport, cfg: QUIET, query: { demo: "home" } });
  }

  h.test("headings are not cards: under 28 px, transparent", async (p) => {
    const r = await p.evaluate(() => {
      const hs = T.deepAll((n) => n.localName === "hui-heading-card").map((e) => e.shadowRoot.querySelector("ha-card"));
      const cards = T.cards();
      return hs.map((e) => { const b = __rect(e); return { h: b.height, bg: getComputedStyle(e).backgroundColor, card: cards.some((c) => Math.abs(c.l - b.left) < 0.5 && Math.abs(c.t - b.top) < 0.5 && Math.abs(c.w - b.width) < 0.5) }; });
    });
    assert.equal(r.length, VIEWS.home.sections.length);
    for (const x of r) { assert.ok(x.h < 28, `heading ${x.h} px`); assert.equal(x.bg, "rgba(0, 0, 0, 0)"); assert.equal(x.card, false); }
  }, { mode: "window", cfg: QUIET, query: { demo: "home" } });

  for (const demo of ["home", "outside"]) {
    h.test(`${demo}: clean card edges, no card inside a card except the stack`, async (p) => {
      const bad = await p.evaluate(() => {
        const out = [];
        const all = T.deepAll((n) => n.localName === "ha-card" && !["hui-heading-card", "skyfolk-card"].includes(n.getRootNode().host.localName));
        for (const c of all) {
          const r = __rect(c);
          if (getComputedStyle(c).overflow !== "hidden") out.push(`overflow ${c.getRootNode().host.localName}`);
          const deep = [], st = [c];
          while (st.length) { const n = st.pop(); for (const k of n.children) { deep.push(k); st.push(k); } if (n.shadowRoot) st.push(n.shadowRoot); }
          const stack = c.getRootNode().host.localName === "hui-vertical-stack-card";
          for (const d of deep) {
            if (d.localName !== "svg" && d.closest("svg")) continue; // clipped by its own svg viewport
            if (d.localName === "ha-card" && !stack) out.push("ha-card inside an ha-card");
            const b = __rect(d);
            if (b.width && b.height && (b.left < r.left - 0.5 || b.top < r.top - 0.5 || b.right > r.right + 0.5 || b.bottom > r.bottom + 0.5)) out.push(`${d.localName}.${d.getAttribute("class")} outside ${c.getRootNode().host.localName}`);
          }
        }
        return out;
      });
      assert.deepEqual(bad, []);
    }, { mode: "window", cfg: QUIET, query: { demo } });

    for (const [viewport, min, room] of [[DESKTOP, 18, 10], [PHONE, 5, 3]]) {
      h.test(`${demo} ${viewport.width} px: enough cards and platforms for the shows`, async (p) => {
        const r = await p.evaluate(() => {
          const strip = __rect(wb.shadowRoot.querySelector("ha-card")).bottom + 2, cs = T.cards();
          return { n: cs.length, room: cs.filter((c) => c.t - strip >= 64).length };
        });
        assert.ok(r.n >= min, `${r.n} cards`);
        assert.ok(r.room >= room, `${r.room} cards with room above`);
      }, { mode: "window", viewport, cfg: QUIET, query: { demo } });
    }
  }

  for (const demo of ["home", "outside", "gallery"]) {
    h.test(`${demo}: no request leaves the page, no media elements`, async (p, env) => {
      const urls = [];
      p.on("request", (q) => urls.push(q.url()));
      await p.reload();
      await until(p, () => window.mockReady === true);
      const origin = new URL(env.url).origin;
      assert.deepEqual(urls.filter((u) => !u.startsWith(origin) && !u.startsWith("data:")), []);
      const media = await p.evaluate(() => T.deepAll((n) => ["img", "iframe", "video", "audio"].includes(n.localName) || (n.localName === "link" && n.rel === "stylesheet")).length);
      assert.equal(media, 0);
    }, { mode: "window", cfg: QUIET, query: { demo } });
  }

  for (const mode of ["inner", "window"]) for (const viewport of [DESKTOP, PHONE]) {
    h.test(`a show plays on it: ${mode} ${viewport.width} px, caps on every card${viewport === DESKTOP ? ", Santa on a card" : ""}`, async (p) => {
      await capsSettled(p);
      const m = await p.evaluate(() => T.match());
      assert.equal(m.caps, m.cards);
      if (viewport === DESKTOP) await santaOnCard(p, 20000);
    }, { mode, viewport, cfg: XMAS, query: { demo: "home" } });
  }

  const colours = () => ({
    title: getComputedStyle(T.deepAll((n) => n.localName === "hui-heading-card")[0].shadowRoot.querySelector(".ti")).color,
    header: getComputedStyle(mock.root.shadowRoot.querySelector(".header")).backgroundColor,
  });
  h.test("night colours reach the headings and the top bar", async (p) => {
    await until(p, () => getComputedStyle(document.documentElement).getPropertyValue("--ha-heading-card-title-color").trim() !== "");
    const c = await p.evaluate(colours);
    assert.equal(c.title, "rgb(242, 245, 248)");
    assert.notEqual(c.header, "rgb(255, 255, 255)");
  }, { mode: "window", cfg: QUIET, query: { demo: "home" }, hash: "sf_preview=clear-night,night" });
  h.test("by day the headings stay dark and the top bar white", async (p) => {
    // settled: the card has painted the day sky (and cleared the night colours)
    await until(p, () => /^day\b/.test((document.getElementById("skyfolk-layer") || {}).className || "")
      && getComputedStyle(document.documentElement).getPropertyValue("--lovelace-background").trim() === "transparent");
    const c = await p.evaluate(colours);
    assert.equal(c.title, "rgb(20, 20, 20)");
    assert.equal(c.header, "rgb(255, 255, 255)");
  }, { mode: "window", cfg: QUIET, query: { demo: "home" }, hash: "sf_preview=sunny,afternoon" });

  h.test("the pictures and the outdoor temperature follow the preview's ambience", async (p) => {
    const r = await p.evaluate(() => {
      const pic = T.deepAll((n) => n.localName === "hui-picture-entity-card").map((e) => e.shadowRoot.querySelector("svg.scene")).find((s) => s.classList.contains("garden"));
      const tile = mock.tiles.map((_, i) => mock.tile(i)).find((c) => c.querySelector(".nm")?.textContent === "Outside air");
      return { cls: [...pic.classList], temp: tile.querySelector(".st").textContent };
    });
    assert.ok(r.cls.includes("garden") && r.cls.includes("night") && r.cls.includes("snow"), r.cls.join(" "));
    assert.equal(r.temp, "−8.0 °C");
  }, { mode: "window", cfg: QUIET, query: { demo: "outside" }, hash: "sf_preview=craciun-ro:day,snowy,night,freezing,-8" });

  h.test("the mock API works on the demo", async (p) => {
    const want = VIEWS.home.sections.reduce((n, s) => n + s.cards.length, 0);
    const r = await p.evaluate(() => {
      const first = mock.tile(0).localName, n = mock.tiles.length;
      mock.removeTiles();
      return { first, n, left: T.deepAll((x) => x.localName === "hui-section").length, cards: T.deepAll((x) => x.localName === "hui-card").length };
    });
    assert.deepEqual(r, { first: "ha-card", n: want, left: 1, cards: 1 });
  }, { mode: "window", cfg: QUIET, query: { demo: "home" } });
});
