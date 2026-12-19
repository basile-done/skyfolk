// The editor's preview frame at its sizes (docs/DECISIONS.md, "Visual
// editor"; editor/45-frame.js): the model dashboard the editor makes
// (framePage), at 500 x 560, 500 x 400 and 390 x 480, with the fixtures
// build loaded into it as the editor loads the core. Each fixture show's
// main part plays one short window there (framePlay, motion forced) and the
// keep-clear check of the core (zoneHits on showRects, as
// keep-clear-shows.test.mjs runs it on the dashboard) samples it inside the
// frame: nothing over the frame's strip, nothing card-tied in its top bar,
// nothing above its top. A show whose characters fall back to the frame's
// bottom edge is named in a note, not failed. The editor flow itself (the
// row, Stop, the fallbacks): editor.test.mjs.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { openEditorPage } from "./lib/editor.mjs";
import { SRC } from "./lib/conformance.mjs";
import { FIXTURE_SEASONS, seasonFiles } from "../../dev/build.mjs";

const h = harness();
const SHOWS = seasonFiles([FIXTURE_SEASONS]).filter((s) => /^test-/.test(s.id)).map((s) => s.id);
const SIZES = [[500, 560], [500, 400], [390, 480]];

describe("the preview frame at its sizes, the fixture shows", () => {
  test("there are fixture shows to play", () => assert.ok(SHOWS.length >= 3, SHOWS.join()));
  for (const [w, ht] of SIZES) for (const id of SHOWS) test(`${w} x ${ht}: ${id}'s main part keeps clear of the frame's strip and top bar`, { timeout: 120000 }, async () => {
    const p = await openEditorPage(h.env, { src: SRC, tag: "skyfolk-card", query: { later: "1" } });
    try {
      const r = await p.evaluate(async ([id, w, ht]) => {
        const P = (await sfTest.EDITOR.load()).pure, s = sfTest.season(id), d = s.selftest || {};
        const part = d.part || "day", wx = { ...(d.weather || {}) }, ph = s.parts && s.parts[part] && s.parts[part].phases;
        if (ph && !ph.includes(wx.phase)) wx.phase = ph[0];
        const f = document.createElement("iframe");
        f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${ht}px;border:0;z-index:99`;
        f.srcdoc = P.framePage([], "", w < P.FRAME.ONE, ht);
        const loaded = new Promise((ok) => f.addEventListener("load", ok, { once: true }));
        document.body.append(f);
        await loaded;
        const win = f.contentWindow, doc = f.contentDocument, sc = doc.createElement("script");
        sc.type = "module";
        sc.src = sfTest.url;
        await new Promise((ok, no) => { sc.onload = ok; sc.onerror = no; doc.head.append(sc); });
        const F = (await win.eval(`import(${JSON.stringify(sfTest.url)})`)).__test;
        F.SHOW.MINUTE = 6000; // one short window
        const card = doc.createElement("skyfolk-card");
        card.setConfig(win.JSON.parse(JSON.stringify({ type: "custom:skyfolk-card", preview: wx })));
        card.hass = win.JSON.parse(JSON.stringify({ states: window.hass.states, config: { latitude: 52, longitude: 5 }, themes: { darkMode: false }, language: "en" }));
        doc.querySelector(".s").append(card);
        const out = { hits: new Map(), samples: 0, edge: 0, inner: [win.innerWidth, win.innerHeight], cards: F.perches(card).length };
        let done = false;
        const pr = card.framePlay(`${id}:${part}`).then((v) => { done = true; return v; });
        const t0 = performance.now(), rect = (e) => e.getBoundingClientRect();
        while (!done && performance.now() - t0 < 60000) {
          const zone = F.keepClear(card);
          for (const x of F.zoneHits(F.showRects(rect), zone, win.innerWidth)) {
            const k = `${x.why}:${x.kind}:${x.name}`;
            if (!out.hits.has(k)) out.hits.set(k, `${k} at ${Math.round(x.l)},${Math.round(x.t)}–${Math.round(x.r)},${Math.round(x.b)}`);
          }
          if (doc.querySelector(`#${F.ids.SHOW_ID} [data-sf-actor][data-sf-fixed], #${F.ids.SHOW_ID} [data-sf-fixed] [data-sf-actor]`)) out.edge++;
          out.samples++;
          await new Promise((ok) => setTimeout(ok, 100));
        }
        out.played = done ? await pr : "timeout";
        out.hits = [...out.hits.values()];
        f.remove();
        return out;
      }, [id, w, ht]);
      assert.deepEqual(r.inner, [w, ht], "the frame is the screen");
      assert.equal(r.cards, 5, "its five cards are found");
      assert.equal(r.played, true);
      assert.ok(r.samples > 10, String(r.samples));
      assert.deepEqual(r.hits, []);
      if (r.edge) console.log(`note: ${id} at ${w} x ${ht} has characters fixed to the frame's screen (a flyby, or the bottom-edge walk) in ${r.edge} of ${r.samples} samples`);
    } finally {
      await p.context().close();
    }
  });
});
