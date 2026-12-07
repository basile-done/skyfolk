// The "what's on today" card in a browser (docs/DECISIONS.md): placed on the
// mock dashboard next to the Skyfolk card, it renders its one line, fetches
// only its own file from the card's folder, opens its explanation on a tap
// (a dialog in the top layer, card-tied things hidden while it is open) with
// what each show is about, closes, and touches no storage. With reduced
// motion it says so, above the text. With no country chosen it invites the
// user to pick one. The dialog fetches the about files of the day's shows
// when it opens, never before, and reads them as the long view, with the
// sources line (links that open in a new tab, followed when tapped); with
// the file missing it opens with the short view, phase by phase, and one
// quiet line. The closing note says where to choose the shows.
// (Its editor, which saves into the Skyfolk card, is tested on the mock
// editor page: editor.test.mjs.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { until } from "./lib/helpers.mjs";

const h = harness();
// 6 December 2026, Moș Nicolae's day, in the afternoon.
const DAY6 = { clock: "2026-12-06T14:00:00" };
// The same day with only Portugal followed: Nicolinas, which has an about file.
const NICOLINAS = { ...DAY6, cfg: { shows: { cultures: ["portugal"] } } };
const ABOUT_FILE = /skyfolk-about-([a-z0-9-]+)\.js/;
const NOT_FOUND = /Failed to load resource: the server responded with a status of 404/;

// Place the today card on the view, as Home Assistant would; → the requests
// made from then on (p.reqs). mode: the card sits under a dashboard object
// of that mode (Home Assistant's Lovelace: { config, mode, saveConfig }).
async function place(p, mode = null) {
  p.reqs = [];
  p.on("request", (r) => p.reqs.push(r.url()));
  await p.evaluate((mode) => {
    const tag = window.sfTest.names.todayTag, c = document.createElement(tag);
    c.setConfig({ type: `custom:${tag}` });
    c.hass = window.mock.hass;
    const hc = document.createElement("hui-card");
    hc.appendChild(c);
    let at = hc;
    if (mode) {
      at = document.createElement("div");
      at.lovelace = { mode, config: { views: [{ cards: [{ type: `custom:${tag}` }] }] }, saveConfig: async () => { window.savedHere = true; } };
      at.appendChild(hc);
    }
    window.mock.wb.parentElement.after(at);
    window.today = c;
  }, mode);
  await until(p, () => !!(window.today.shadowRoot && window.today.shadowRoot.querySelector("ha-card .s") && window.today.shadowRoot.querySelector("ha-card .s").textContent));
}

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
    await p.evaluate(() => window.today.shadowRoot.querySelector(".foot button").click());
    await until(p, () => !window.today.shadowRoot.querySelector("dialog").open && !window.sfTest.DIALOG.open);
    assert.deepEqual(p.reqs.filter((u) => !/skyfolk-today\.js\?v=test$/.test(u)).map((u) => new URL(u).pathname), ["/tests/.build/skyfolk-about-mos-nicolae-ro.js"], "no other request but the day's about file");
    assert.equal(await p.evaluate(() => window.today.shadowRoot.querySelector(".note").textContent), "To choose which holidays and everyday shows you see, edit this card.");
    assert.deepEqual(await p.evaluate(() => window.__S), [], "no storage");
  }, DAY6);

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

  h.test("no country chosen: the line and the dialog invite the user to pick one in the editor", async (p) => {
    await place(p);
    assert.equal(await p.evaluate(() => window.today.shadowRoot.querySelector(".s").textContent), "No country chosen: edit this card to pick one");
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
    assert.match(await p.evaluate(() => window.today.shadowRoot.querySelector(".body").textContent), /No country is chosen, so no holiday plays.*add a country under Shows\./);
    await p.keyboard.press("Escape");
    await until(p, () => !window.today.shadowRoot.querySelector("dialog").open);
  }, { ...DAY6, cfg: { shows: { cultures: [] } } });

  h.test("a YAML dashboard (Home Assistant opens no card editor there): the line and the dialog say how to set the Skyfolk card's YAML", async (p) => {
    await place(p, "yaml");
    await until(p, () => window.today.shadowRoot.querySelector(".s").textContent === "No country chosen: add one in the Skyfolk card's YAML");
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
    const body = await p.evaluate(() => window.today.shadowRoot.querySelector(".body").textContent);
    assert.match(body, /No country is chosen, so no holiday plays; the everyday shows still come with their weather\./);
    assert.doesNotMatch(body, /edit this card/);
    assert.match(body, /This dashboard is kept in YAML, so Home Assistant opens no card editor on it.*type: custom:skyfolk-card.*add shows: holding cultures: \[\.\.\.\].*romania/);
    await p.keyboard.press("Escape");
    assert.equal(await p.evaluate(() => !!window.savedHere), false, "nothing written");
  }, { ...DAY6, cfg: { shows: { cultures: [] } } });

  h.test("a dashboard Home Assistant makes for you: take control first", async (p) => {
    await place(p, "generated");
    await until(p, () => window.today.shadowRoot.querySelector(".s").textContent === "No country chosen: take control of this dashboard to pick one");
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
    assert.match(await p.evaluate(() => window.today.shadowRoot.querySelector(".body").textContent), /Take control first \(Edit dashboard, then Take control\), then edit this card\./);
    await p.keyboard.press("Escape");
  }, { ...DAY6, cfg: { shows: { cultures: [] } } });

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
        note: r.querySelector(".note").textContent,
        order: [...r.querySelector("dialog").children].map((x) => x.className || x.localName),
        last: r.querySelector(".body").lastElementChild.className,
        src: r.querySelector(".src").textContent,
        links: [...r.querySelectorAll(".src a")].map((a) => ({ href: a.getAttribute("href"), target: a.target, rel: a.rel })),
      };
    });
    assert.equal(got.last, "src", "the sources line closes the text, just above the closing note");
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
    assert.equal(got.note, "To choose which holidays and everyday shows you see, edit this card.");
    assert.deepEqual(got.order.slice(-2), ["note", "foot"], "the closing note at the bottom, above Close");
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

  h.test("a YAML dashboard: the closing note says to set the shows in the Skyfolk card's YAML; a generated one: take control first", async (p) => {
    await place(p, "yaml");
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
    assert.equal(await p.evaluate(() => window.today.shadowRoot.querySelector(".note").textContent), "To choose which holidays and everyday shows you see, set them in the Skyfolk card's YAML.");
    await p.keyboard.press("Escape");
    await until(p, () => !window.today.shadowRoot.querySelector("dialog").open);
    await p.evaluate(() => { window.today.parentElement.parentElement.lovelace.mode = "generated"; });
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
    assert.equal(await p.evaluate(() => window.today.shadowRoot.querySelector(".note").textContent), "To choose which holidays and everyday shows you see, take control of this dashboard, then edit this card.");
  }, NICOLINAS);
});
