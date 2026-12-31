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
  // The headings take the card's colour, light or dark by the sky as drawn
  // (SF.shown, #118): white at night, in a storm and in the dark theme, black by day.
  h.test("night colours reach the headings and the top bar", async (p) => {
    await until(p, () => /^night\b/.test((document.getElementById("skyfolk-layer") || {}).className || "")
      && getComputedStyle(document.documentElement).getPropertyValue("--ha-heading-card-title-color").trim() !== "");
    const c = await p.evaluate(colours);
    assert.equal(c.title, "rgb(255, 255, 255)");
    assert.notEqual(c.header, "rgb(255, 255, 255)");
  }, { mode: "window", cfg: QUIET, query: { demo: "home" }, hash: "sf_preview=clear-night,night" });
  h.test("by day the headings are dark and the top bar white", async (p) => {
    // settled: the card has painted the day sky (and cleared the night colours)
    await until(p, () => /^day\b/.test((document.getElementById("skyfolk-layer") || {}).className || "")
      && getComputedStyle(document.documentElement).getPropertyValue("--lovelace-background").trim() === "transparent");
    const c = await p.evaluate(colours);
    assert.equal(c.title, "rgb(0, 0, 0)");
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
  }, { mode: "window", cfg: QUIET, query: { demo: "outside" }, hash: "sf_preview=craciun-ro:day:1,snowy,night,freezing,-8" });

  h.test("the mock API works on the demo", async (p) => {
    const want = VIEWS.home.sections.reduce((n, s) => n + s.cards.length, 0);
    const r = await p.evaluate(() => {
      const first = mock.tile(0).localName, n = mock.tiles.length;
      mock.removeTiles();
      return { first, n, left: T.deepAll((x) => x.localName === "hui-section").length, cards: T.deepAll((x) => x.localName === "hui-card").length };
    });
    assert.deepEqual(r, { first: "ha-card", n: want, left: 1, cards: 1 });
  }, { mode: "window", cfg: QUIET, query: { demo: "home" } });

  // The dark theme (theme=dark): Home Assistant's dark page, cards and top bar,
  // and the card in its dark mode (hass.themes.darkMode).
  const DARK = { demo: "home", theme: "dark" };
  h.test("dark theme: dark page, cards and top bar; the weather strip and the sky in dark mode", async (p) => {
    await until(p, () => /^day\b/.test((document.getElementById("skyfolk-layer") || {}).className || ""));
    const r = await p.evaluate(() => {
      const tile = mock.tile(0), strip = wb.shadowRoot.querySelector("ha-card");
      return {
        page: getComputedStyle(document.documentElement).backgroundColor,
        card: getComputedStyle(tile).backgroundColor, text: getComputedStyle(tile.querySelector(".nm")).color,
        header: getComputedStyle(mock.root.shadowRoot.querySelector(".header")).backgroundColor,
        heading: getComputedStyle(T.deepAll((n) => n.localName === "hui-heading-card")[0].shadowRoot.querySelector(".ti")).color,
        strip: { dark: strip.classList.contains("dark"), bg: getComputedStyle(strip).backgroundColor, text: getComputedStyle(strip).color },
      };
    });
    assert.deepEqual(r, {
      page: "rgb(17, 17, 17)", card: "rgb(28, 28, 28)", text: "rgb(225, 225, 225)", header: "rgb(28, 28, 28)", heading: "rgb(255, 255, 255)",
      strip: { dark: true, bg: "rgba(30, 30, 30, 0.55)", text: "rgb(225, 225, 225)" },
    });
  }, { mode: "window", cfg: QUIET, query: DARK, hash: "sf_preview=sunny,afternoon" });

  for (const viewport of [DESKTOP, PHONE]) {
    h.test(`dark theme: a show plays on it at ${viewport.width} px, caps on every card, Santa on a card`, async (p) => {
      await capsSettled(p);
      const m = await p.evaluate(() => T.match());
      assert.equal(m.caps, m.cards);
      await santaOnCard(p, 20000);
    }, { mode: "window", viewport, cfg: XMAS, query: DARK });
  }

  h.test("dark theme: night colours reach the headings and the top bar", async (p) => {
    await until(p, () => /^night\b/.test((document.getElementById("skyfolk-layer") || {}).className || "")
      && getComputedStyle(document.documentElement).getPropertyValue("--ha-heading-card-title-color").trim() !== "");
    const c = await p.evaluate(colours);
    assert.equal(c.title, "rgb(255, 255, 255)");
    assert.equal(c.header, "rgba(10, 16, 26, 0.35)");
  }, { mode: "window", cfg: QUIET, query: DARK, hash: "sf_preview=clear-night,night" });

  // Heading text over the sky, as drawn: the contrast of the headings' title
  // and badge colours with the median colour of the screen behind each heading
  // (a screenshot of its box, the sky's animations held still), the worst heading
  // in view. The median covers the whole box, so it is the typical ground, not the
  // worst spot behind a letter. The floor is 3:1, the
  // least that still reads at a glance (WCAG asks 4.5 for small text; Home
  // Assistant's own badge grey on a white page has 6.4). The sky is held to
  // the side the headings need (SF.shown, #118); the last test looks at the
  // whole screen, not only behind the headings.
  const HEADING_FLOOR = 3;
  const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b), lin = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const rgb = (s) => s.match(/[\d.]+/g).slice(0, 3).map(Number);
  const headingContrast = async (p, night) => {
    await until(p, (night) => new RegExp(`^${night ? "night" : "day"}\\b`).test((document.getElementById("skyfolk-layer") || {}).className || ""), night, 15000);
    await p.waitForTimeout(500);
    const hs = await p.evaluate(() => {
      return T.deepAll((n) => n.localName === "hui-heading-card").map((e) => {
        const c = e.shadowRoot.querySelector("ha-card"), r = __rect(c), bd = c.querySelector(".bd");
        return { box: { x: r.left, y: r.top, width: r.width, height: r.height }, title: getComputedStyle(c.querySelector(".ti")).color, badges: bd && getComputedStyle(bd).color };
      }).filter((x) => x.box.y >= 56 && x.box.y + x.box.height <= innerHeight);
    });
    let title = Infinity, badges = Infinity;
    for (const x of hs) {
      // animations disabled: the sky's drift, snow and flashes at a fixed frame, whatever the machine's speed
      const png = (await p.screenshot({ clip: x.box, animations: "disabled" })).toString("base64");
      const bg = await p.evaluate(async (b64) => {
        const i = new Image();
        i.src = `data:image/png;base64,${b64}`;
        await i.decode();
        const c = new OffscreenCanvas(i.width, i.height), g = c.getContext("2d");
        g.drawImage(i, 0, 0);
        const d = g.getImageData(0, 0, i.width, i.height).data, ch = [[], [], []];
        for (let k = 0; k < d.length; k += 4) for (let j = 0; j < 3; j++) ch[j].push(d[k + j]);
        return ch.map((a) => a.sort((m, n) => m - n)[a.length >> 1]);
      }, png);
      title = Math.min(title, ratio(rgb(x.title), bg));
      if (x.badges) badges = Math.min(badges, ratio(rgb(x.badges), bg));
    }
    return { n: hs.length, title: +title.toFixed(2), badges: +badges.toFixed(2) };
  };
  // The cases measured for #118 (7 December 2026, at 1440 × 900, before the
  // card judged the drawn sky): the dark theme by day (title 2.3, badges 1.1),
  // the light theme at night (2.2, 2.0), a storm by day (badges 1.3 in the
  // light theme, 2.0 in the dark one) and rain by day in the light theme
  // (badges 3.0); with the skies that read before, and the mid skies of the
  // dark theme's dawn and dusk and of rain, which read both ways.
  const CASES = [
    ["light", "sunny,afternoon"], ["light", "cloudy,afternoon"], ["light", "fog,afternoon"], ["light", "rainy,afternoon"],
    ["light", "snowy,afternoon,freezing"], ["light", "sunny,dawn"], ["light", "cloudy,dusk"],
    ["light", "clear-night,night"], ["light", "lightning-rainy,afternoon"], ["light", "lightning-rainy,night"],
    ["dark", "sunny,afternoon"], ["dark", "lightning-rainy,afternoon"], ["dark", "sunny,dawn"], ["dark", "rainy,dusk"],
    ["dark", "clear-night,night"], ["dark", "cloudy,dusk"],
  ];
  for (const [theme, preview] of CASES) {
    h.test(`heading text over the sky: ${theme} theme, ${preview}: title and badges at ${HEADING_FLOOR}:1 or more`, async (p) => {
      const r = await headingContrast(p, /night/.test(preview));
      console.log(`# heading contrast, ${theme} theme, ${preview}: title ${r.title}, badges ${r.badges} (${r.n} headings)`);
      assert.ok(r.n >= 2, `${r.n} headings in view`);
      assert.ok(r.title >= HEADING_FLOOR && r.badges >= HEADING_FLOOR, `title ${r.title}:1, badges ${r.badges}:1`);
    }, { mode: "window", viewport: WIDE, cfg: QUIET, query: { demo: "home", ...(theme === "dark" ? { theme } : {}) }, hash: `sf_preview=${preview}` });
  }

  // Everywhere on the screen, not only where the demo's headings are: every
  // sky in the bands that push its colours furthest, painted one after the
  // other on a phone, its lowest contrast read from a screenshot reduced
  // four times. Left out: the drops, flakes, stars, the moon's own disc and
  // the flash, too small or too brief to change the ground of a line of text.
  for (const theme of ["light", "dark"]) {
    h.test(`the whole sky holds the headings' colour at ${HEADING_FLOOR}:1 or more: ${theme} theme`, async (p) => {
      await p.addStyleTag({ content: "body>*:not([id^=skyfolk]){visibility:hidden!important}#skyfolk-layer :is(.rain,.snow,.flash,.stars,.moon i),#skyfolk-layer .moon::after{display:none!important}" });
      const low = [];
      for (const c of ["sunny", "partlycloudy", "windy", "cloudy", "rainy", "lightning-rainy", "snowy", "fog", "exceptional"]) for (const phase of ["dawn", "morning", "night"]) for (const band of ["freezing", "hot"]) {
        const key = [c, phase, theme === "dark", band].join("|");
        const white = await p.evaluate((key) => { const C = customElements.get("skyfolk-card"); C.prototype._paint.call({ _connected: true, _config: { entity: "weather.home" } }, key); return C._text[1].title === "#ffffff"; }, key);
        const png = (await p.screenshot({ animations: "disabled" })).toString("base64");
        const px = await p.evaluate(async (b64) => {
          const i = new Image();
          i.src = `data:image/png;base64,${b64}`;
          await i.decode();
          const o = new OffscreenCanvas(i.width >> 2, i.height >> 2), g = o.getContext("2d");
          g.drawImage(i, 0, 0, o.width, o.height);
          return [...g.getImageData(0, 15, o.width, o.height - 15).data];
        }, png);
        let worst = Infinity;
        for (let k = 0; k < px.length; k += 4) worst = Math.min(worst, ratio(white ? [255, 255, 255] : [0, 0, 0], px.slice(k, k + 3)));
        if (worst < HEADING_FLOOR) low.push(`${key} ${worst.toFixed(2)}`);
      }
      assert.deepEqual(low, []);
    }, { mode: "window", viewport: PHONE, cfg: QUIET, query: { demo: "home" }, hash: "sf_preview=sunny,afternoon" });
  }

  // Headings that grow past the 28 px line. The demo keeps them at 26 px; Home
  // Assistant's own heading card is as tall as its content, at least 24 px
  // (heading=ha: a 16 px title and the badges in one row, 25.6 px), and a theme
  // can enlarge the title (heading=big: a 24 px title, a 38.4 px row). The core
  // takes an ha-card of 28 px or more for a card (core/40-cards.js, perches),
  // but never the one in a heading card, whatever its height (#117): no snow
  // cap, never a platform.
  const headings = () => {
    const perch = sfTest.perches(wb), caps = T.caps();
    return T.deepAll((n) => n.localName === "hui-heading-card").map((e) => {
      const c = e.shadowRoot.querySelector("ha-card"), r = __rect(c);
      return {
        h: Math.round(r.height), badges: !!c.querySelector(".bd"),
        card: perch.some((x) => x.el === c),
        cap: caps.some((q) => Math.abs(q.l - (r.left + 3)) < 1.5 && Math.abs(q.b - (r.top + 3)) < 1.5),
      };
    }).filter((x) => x.h > 0);
  };
  for (const viewport of [DESKTOP, PHONE]) {
    h.test(`Home Assistant's own headings with badges at ${viewport.width} px: under 28 px, never a card`, async (p) => {
      await capsSettled(p);
      const r = await p.evaluate(headings);
      assert.ok(r.length >= 2 && r.every((x) => x.badges), `${r.length} headings with badges`);
      for (const x of r) assert.ok(x.h < 28 && !x.card && !x.cap, JSON.stringify(x));
    }, { mode: "window", viewport, cfg: XMAS, query: { demo: "home", heading: "ha" } });
  }
  h.test("a heading with a larger title (38 px): no snow cap, never a platform", async (p) => {
    await capsSettled(p);
    const r = await p.evaluate(headings);
    assert.ok(r.length >= 2 && r.every((x) => x.h >= 28), `the headings pass the 28 px line: ${r.map((x) => x.h)}`);
    assert.deepEqual(r.filter((x) => x.card || x.cap), [], "no heading is a card");
  }, { mode: "window", cfg: XMAS, query: { demo: "home", heading: "big" } });
});
