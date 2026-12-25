// The "what's on today" card in a browser (docs/DECISIONS.md): placed on the
// mock dashboard next to the Skyfolk card, it renders its one line, fetches
// only its own file from the card's folder, opens its explanation on a tap
// (a dialog in the top layer, card-tied things hidden while it is open) with
// what each show is about, closes, and touches no storage. With reduced
// motion it says so, above the text. With no calendar chosen it says so,
// and nothing more: the card itself never says how to edit the dashboard or
// a card, on any kind of dashboard. The dialog fetches the about files of the day's shows
// when it opens, never before, and reads them as the long view, with the
// sources line (links that open in a new tab, followed when tapped); with
// the file missing it opens with the short view, phase by phase, and one
// quiet line. Its editor is a pointer to the Skyfolk card's editor: words
// only, nothing handed to Home Assistant, the editor file never fetched.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { until, placeToday as place } from "./lib/helpers.mjs";

const h = harness();
// 6 December 2026, Moș Nicolae's day, in the afternoon.
const DAY6 = { clock: "2026-12-06T14:00:00" };
// The same day with only Portugal followed: Nicolinas, which has an about file.
const NICOLINAS = { ...DAY6, cfg: { shows: { cultures: ["portugal"] } } };
const ABOUT_FILE = /skyfolk-about-([a-z0-9-]+)\.js/;
const NOT_FOUND = /Failed to load resource: the server responded with a status of 404/;

describe("the \"what's on today\" card", () => {
  h.test("renders its one line, fetches only its own file, opens on a tap with the day's about file, hides card-tied things while open, stores nothing", async (p) => {
    await place(p);
    const face = await p.evaluate(() => [".t", ".s"].map((s) => window.today.shadowRoot.querySelector(s).textContent));
    assert.deepEqual(face, ["What's on today", "Moș Nicolae · the day"]);
    assert.deepEqual(p.reqs.map((u) => new URL(u).pathname + new URL(u).search), ["/tests/.build/skyfolk-today.js?v=test"], "its own file, from the card's folder, once");
    await p.evaluate((s) => window.today.shadowRoot.querySelector(s).click(), "ha-card");
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open && !!window.today.shadowRoot.querySelector('.show[data-show="mos-nicolae-ro"]'));
    const got = await p.evaluate(() => {
      const r = window.today.shadowRoot;
      return {
        now: [...r.querySelectorAll("h4.now")].map((x) => x.textContent),
        date: r.querySelector(".date").textContent,
        about: [r.querySelector(".ab h3").textContent, ...[...r.querySelectorAll(".ab p")].map((x) => x.textContent)],
        dialog: window.sfTest.DIALOG.open,
        modal: r.querySelector("dialog").matches(":modal"),
      };
    });
    assert.equal(got.now.length, 1, "the phase now is marked");
    assert.match(got.date, /6/);
    assert.equal(got.about[0], "About today");
    assert.ok(got.about.some((x) => /^Moș Nicolae\. \S/.test(x)), "the show says what it is");
    assert.equal(got.dialog, true, "card-tied things hide while it is open (DIALOG)");
    assert.equal(got.modal, true);
    await p.evaluate(() => window.today.shadowRoot.querySelector(".close").click());
    await until(p, () => !window.today.shadowRoot.querySelector("dialog").open && !window.sfTest.DIALOG.open);
    assert.deepEqual(p.reqs.filter((u) => !/skyfolk-today\.js\?v=test$/.test(u)).map((u) => new URL(u).pathname), ["/tests/.build/skyfolk-about-mos-nicolae-ro.js"], "no other request but the day's about file");
    assert.equal(await p.evaluate(() => !!window.today.shadowRoot.querySelector(".note")), false, "no closing note");
    assert.deepEqual(await p.evaluate(() => window.__S), [], "no storage");
  }, DAY6);

  // A television app that turns the remote into a mouse: moves and clicks,
  // no wheel, no keys, no touch.
  for (const [name, o] of [["960 × 540 at 2 (a television)", { viewport: { width: 960, height: 540 }, scale: 2 }], ["390 × 700 (a phone)", { viewport: { width: 390, height: 700 } }]]) {
    h.test(`a text longer than the screen, ${name}: read to its end and closed with pointer moves and clicks alone; the wheel and the keys still scroll it`, async (p) => {
      await place(p);
      // where a button of the dialog is on the screen, and whether a click there reaches it
      const at = (sel) => p.evaluate((sel) => {
        const b = window.today.shadowRoot.querySelector(sel), r = b && b.getBoundingClientRect();
        if (!r || !r.width) return null;
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        return { x, y, h: r.height, hit: b.contains(window.today.shadowRoot.elementFromPoint(x, y)), off: b.getAttribute("aria-disabled") === "true" };
      }, sel);
      const click = async (sel) => {
        const b = await at(sel);
        assert.ok(b && b.hit, `${sel} is on the screen and takes the click`);
        await p.mouse.move(b.x, b.y);
        await p.mouse.down();
        await p.mouse.up();
      };
      const pos = () => p.evaluate(() => { const d = window.today.shadowRoot.querySelector("dialog"); return { top: Math.round(d.scrollTop), max: d.scrollHeight - d.clientHeight, page: d.clientHeight }; });
      const open = async () => {
        await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
        await until(p, () => window.today.shadowRoot.querySelector("dialog").open && !!window.today.shadowRoot.querySelector('.show[data-show="nicolinas-pt"] h4'));
      };
      await open();
      const start = await pos();
      assert.ok(start.max > 100, `the text is longer than the window (${JSON.stringify(start)})`);
      assert.equal(start.top, 0, "it opens at the top");
      assert.ok((await at(".close")).hit, "Close is in view at once");
      await until(p, () => !!window.today.shadowRoot.querySelector(".down").offsetWidth);
      assert.ok((await at(".up")).off && !(await at(".down")).off, "at the top only down is on");
      let n = 0;
      for (let was = start; was.top < was.max - 1; n++) {
        assert.ok(n < 40, "the end is reached");
        await click(".down");
        await until(p, (t) => window.today.shadowRoot.querySelector("dialog").scrollTop > t, was.top);
        const now = await pos();
        assert.ok(now.top - was.top < now.page, "no line is skipped");
        was = now;
      }
      await until(p, () => window.today.shadowRoot.querySelector(".down").getAttribute("aria-disabled") === "true");
      assert.ok(await p.evaluate(() => {
        const r = window.today.shadowRoot, src = r.querySelector(".src").getBoundingClientRect(), foot = r.querySelector(".foot").getBoundingClientRect();
        return src.bottom <= foot.top + 1;
      }), "the last line is clear of the buttons");
      await click(".up");
      await until(p, () => { const d = window.today.shadowRoot.querySelector("dialog"); return d.scrollTop < d.scrollHeight - d.clientHeight - 20; });
      await click(".close");
      await until(p, () => !window.today.shadowRoot.querySelector("dialog").open && !window.sfTest.DIALOG.open);
      // opened again: from the top; the keys and the wheel as before
      await open();
      assert.equal((await pos()).top, 0, "opened again, it starts at the top");
      await p.keyboard.press("PageDown");
      // the key's own smooth scroll over (a wheel turned during it is lost), then the wheel
      await until(p, () => { const t = window.today.shadowRoot.querySelector("dialog").scrollTop, same = t > 50 && t === window.__top; window.__top = t; return same; });
      const c = await at(".close");
      await p.mouse.move(c.x, c.y - 150);
      await p.mouse.wheel(0, -2000);
      await until(p, () => window.today.shadowRoot.querySelector("dialog").scrollTop === 0);
    }, { ...NICOLINAS, ...o });
  }

  h.test("a text that fits has no scroll buttons, only Close", async (p) => {
    await place(p);
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open && !!window.today.shadowRoot.querySelector(".body").textContent);
    const r = await p.evaluate(() => { const r = window.today.shadowRoot, d = r.querySelector("dialog"); return { over: d.scrollHeight - d.clientHeight, w: [".up", ".down", ".close"].map((s) => r.querySelector(s).offsetWidth > 0) }; });
    assert.ok(r.over <= 1, `it fits (${r.over})`);
    assert.deepEqual(r.w, [false, false, true]);
  }, { ...DAY6, cfg: { shows: { cultures: [] } }, viewport: { width: 1280, height: 1600 } });

  h.test("with reduced motion it renders and says that no shows play on this device; Escape closes it", async (p) => {
    await place(p);
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open && !!window.today.shadowRoot.querySelector(".show"));
    const body = await p.evaluate(() => window.today.shadowRoot.querySelector(".body").textContent);
    assert.match(body, /reduced motion/);
    assert.match(await p.evaluate(() => window.today.shadowRoot.querySelector(".body > :first-child").textContent), /reduced motion/, "the status line above the long text");
    await p.keyboard.press("Escape");
    await until(p, () => !window.today.shadowRoot.querySelector("dialog").open && !window.sfTest.DIALOG.open);
    assert.deepEqual(await p.evaluate(() => window.__S), [], "no storage");
  }, { ...DAY6, reduced: true });

  h.test("shows off and the preview token sky:0: the dialog says the sky is off too (the sky as the card plays it)", async (p) => {
    await place(p);
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
    assert.match(await p.evaluate(() => window.today.shadowRoot.querySelector(".body").textContent), /Shows are switched off on this card, and the sky too: only the weather strip shows\./);
    await p.keyboard.press("Escape");
    await until(p, () => !window.today.shadowRoot.querySelector("dialog").open);
  }, { ...DAY6, cfg: { seasonal: false }, hash: "sf_preview=sky:0" });

  // The card states what is, and gives no instruction about editing (only
  // its editor points to the settings): the same words on every kind of
  // dashboard.
  const EDITING = /\bedit|take control|\byaml\b|\bsave\b|setting/i;
  for (const mode of [null, "storage", "yaml", "generated"]) {
    h.test(`no calendar chosen, ${mode || "no dashboard object"}: the line and the dialog say so and that the everyday shows still come, nothing about editing`, async (p) => {
      await place(p, mode);
      assert.equal(await p.evaluate(() => window.today.shadowRoot.querySelector(".s").textContent), "No calendar chosen");
      await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
      await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
      const got = await p.evaluate(() => ({ body: window.today.shadowRoot.querySelector(".body").textContent, all: window.today.shadowRoot.querySelector("dialog").textContent, note: !!window.today.shadowRoot.querySelector(".note") }));
      assert.match(got.body, /^No calendar is chosen, so no holiday plays; the everyday shows still come with their weather\./);
      assert.doesNotMatch(got.all, EDITING);
      assert.equal(got.note, false);
      await p.keyboard.press("Escape");
      await until(p, () => !window.today.shadowRoot.querySelector("dialog").open);
    }, { ...DAY6, cfg: { shows: { cultures: [] } } });
  }

  h.test("its editor: the pointer to the Skyfolk card on this view; no controls, no config-changed, the editor file never fetched", async (p) => {
    await place(p);
    const got = await p.evaluate(async () => {
      const fired = [], ed = window.sfTest.SkyfolkTodayCard.getConfigElement();
      ed.addEventListener("config-changed", (e) => fired.push(e.detail));
      window.addEventListener("config-changed", (e) => fired.push(e.detail));
      ed.setConfig({ type: `custom:${window.sfTest.names.todayTag}` });
      ed.hass = window.mock.hass;
      ed.lovelace = { views: [{ cards: [{ type: `custom:${window.sfTest.names.tag}` }, { type: `custom:${window.sfTest.names.todayTag}` }] }] };
      document.body.appendChild(ed);
      const t0 = performance.now();
      while (!ed.shadowRoot.querySelector("p") && performance.now() - t0 < 5000) await new Promise((r) => setTimeout(r, 20));
      ed.setConfig({ type: `custom:${window.sfTest.names.todayTag}`, entity: "weather.home" });
      await new Promise((r) => setTimeout(r, 200));
      const out = { tag: ed.localName, text: [...ed.shadowRoot.querySelectorAll("p")].map((x) => x.textContent), controls: ed.shadowRoot.querySelectorAll("input,button,select,textarea,ha-form,ha-selector").length, fired };
      ed.remove();
      return out;
    });
    assert.equal(got.tag, await p.evaluate(() => window.sfTest.names.todayEditorTag));
    assert.deepEqual(got.text, ["This card has no settings of its own. Skyfolk's settings (weather, calendars, holidays, the sky) are in the Skyfolk card on this view: the card with the weather strip. Close this dialog, then select Edit on that card."]);
    assert.equal(got.controls, 0);
    assert.deepEqual(got.fired, [], "nothing handed to Home Assistant's dialog");
    assert.deepEqual(p.reqs.filter((u) => /skyfolk-editor\.js/.test(u)), [], "the editor file is not fetched");
  }, DAY6);

  h.test("on a Nicolinas day the dialog fetches only that day's about file, when it opens and not before, and reads it as the long view", async (p) => {
    await place(p);
    assert.equal(await p.evaluate(() => window.today.shadowRoot.querySelector(".s").textContent), "Nicolinas · the day");
    await p.clock.runFor(5000);
    assert.deepEqual(p.reqs.filter((u) => ABOUT_FILE.test(u)), [], "nothing while the card just sits there");
    assert.deepEqual(await p.evaluate(() => performance.getEntriesByType("resource").map((e) => e.name).filter((u) => /skyfolk-about-/.test(u))), [], "nor by the Skyfolk card since the page opened");
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => !!window.today.shadowRoot.querySelector('.show[data-show="nicolinas-pt"]'));
    assert.deepEqual(p.reqs.filter((u) => ABOUT_FILE.test(u)).map((u) => new URL(u).pathname + new URL(u).search), ["/tests/.build/skyfolk-about-nicolinas-pt.js?v=test"], "that day's file only, from the card's folder");
    const got = await p.evaluate(() => {
      const r = window.today.shadowRoot;
      return {
        summary: r.querySelector(".show p").textContent,
        where: r.querySelector(".show .where").textContent,
        heads: [...r.querySelectorAll(".show h4")].map((x) => x.textContent),
        now: [...r.querySelectorAll(".show h4.now")].length,
        wx: [...r.querySelectorAll(".wx")].map((x) => x.textContent),
        failed: !!r.querySelector(".failed"),
        note: !!r.querySelector(".note"),
        order: [...r.querySelector("dialog").children].map((x) => x.className || x.localName),
        last: r.querySelector(".body").lastElementChild.className,
        src: r.querySelector(".src").textContent,
        links: [...r.querySelectorAll(".src a")].map((a) => ({ href: a.getAttribute("href"), target: a.target, rel: a.rel })),
      };
    });
    assert.equal(got.last, "src", "the sources line closes the text");
    assert.match(got.src, /^Sources: \S/);
    assert.ok(got.links.length > 0);
    for (const l of got.links) assert.deepEqual([/^https:\/\//.test(l.href), l.target, l.rel], [true, "_blank", "noopener noreferrer"], l.href);
    // a tap on a source link is the browser's to follow: nothing in the card or the dialog stops it
    const tap = await p.evaluate(() => new Promise((done) => {
      const a = window.today.shadowRoot.querySelector(".src a");
      window.addEventListener("click", (e) => { const ok = !e.defaultPrevented && e.composedPath()[0] === a; e.preventDefault(); done({ ok, open: window.today.shadowRoot.querySelector("dialog").open }); }, { once: true });
      a.click();
    }));
    assert.deepEqual(tap, { ok: true, open: true }, "the link's click reaches the page unhandled; the dialog stays open");
    assert.deepEqual(p.reqs.filter((u) => new URL(u).origin !== new URL(p.url()).origin), [], "the card itself asks nothing of the sources");
    assert.match(got.summary, /^Nicolinas\. The Nicolinas are the festival that the secondary-school students of Guimarães/);
    assert.equal(got.where, "Today, day 8 of 9. 6 December, Saint Nicholas's day: the Maçãzinhas (the little apples)");
    assert.equal(got.heads.length, 2, "the phases that play the same scene are merged");
    assert.equal(got.heads[0], "Before dawn and at dawn");
    assert.match(got.heads[1], /^Morning, afternoon/);
    assert.equal(got.now, 1, "the phase now is marked");
    assert.equal(got.wx.length, 1);
    assert.match(got.wx[0], /^Weather now: /);
    assert.equal(got.failed, false);
    assert.equal(got.note, false, "no closing note");
    assert.deepEqual(got.order.slice(-2), ["body", "foot"], "the text, then Close");
    // closed and opened again: kept in memory, not fetched again
    await p.keyboard.press("Escape");
    await until(p, () => !window.today.shadowRoot.querySelector("dialog").open);
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => !!window.today.shadowRoot.querySelector('.show[data-show="nicolinas-pt"]'));
    assert.equal(p.reqs.filter((u) => ABOUT_FILE.test(u)).length, 1, "once per page");
    assert.deepEqual(await p.evaluate(() => window.__S), [], "no storage");
  }, NICOLINAS);

  h.test("with the about file missing the dialog still opens, with the short view and one quiet line; tried again at the next opening", async (p) => {
    await p.route(/skyfolk-about-/, (r) => r.fulfill({ status: 404, body: "" }));
    p.cons = [];
    p.on("console", (m) => p.cons.push({ type: m.type(), text: m.text() }));
    await place(p);
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open && !!window.today.shadowRoot.querySelector(".failed"));
    const got = await p.evaluate(() => {
      const r = window.today.shadowRoot;
      return { phases: [...r.querySelectorAll("section[data-phase]")].map((s) => s.dataset.phase), first: r.querySelector('section[data-phase="dawn"] p').textContent, failed: r.querySelector(".failed").textContent, long: !!r.querySelector(".show"), src: !!r.querySelector(".src") };
    });
    assert.deepEqual(got.phases, ["dawn", "morning", "afternoon", "dusk", "night"], "today's short view");
    assert.equal(got.first, "Nicolinas: the day itself, day 8 of 9.", "the name, part and phases");
    assert.equal(got.src, false, "no sources line without the text");
    assert.equal(got.failed, "More about today could not be loaded.");
    assert.equal(got.long, false);
    const lines = p.cons.filter((c) => /could not load skyfolk-about-nicolinas-pt\.js/.test(c.text));
    assert.equal(lines.length, 1, `one console line: ${JSON.stringify(p.cons)}`);
    assert.deepEqual(p.errs.filter((e) => !NOT_FOUND.test(e)), [], "no other error");
    await p.keyboard.press("Escape");
    await until(p, () => !window.today.shadowRoot.querySelector("dialog").open);
    await p.unroute(/skyfolk-about-/);
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => !!window.today.shadowRoot.querySelector('.show[data-show="nicolinas-pt"]'));
    assert.equal(await p.evaluate(() => !!window.today.shadowRoot.querySelector(".failed")), false);
    const asked = p.reqs.filter((u) => ABOUT_FILE.test(u));
    assert.equal(asked.length, 2);
    assert.match(asked[1], /\?v=test&sf_retry=1$/, "at another address (a browser keeps a failed import)");
  }, { ...NICOLINAS, allowErrors: true });
});
