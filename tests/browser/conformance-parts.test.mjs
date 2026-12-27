// Conformance, browser layer (1/2): runs against EVERY season of the
// fixtures build with no per-season code. For each season:
//   - every part (lead, day, after; a weather moment: its one beat) plays one
//     full sequence to completion in every weather: once in each condition
//     family, at least once in each temperature band and each phase it may
//     play in, and in every look-defining weather it can meet (hot and dry,
//     freezing and dry, snow at night, a dry night, fog by day, rain and
//     storm; a deterministic covering design, lib/matrix.mjs weatherRuns,
//     checked in tests/unit/conformance.test.mjs; a test per part), through
//     seasonal_preview syntax, with no
//     page or console errors, no storage access, no request except the
//     page, the card and show and helper files from the card's own folder
//     (the mock preloads them; the season's own helper files among them)
//     and none at all while a show plays, no call to Home
//     Assistant but the one history request for puddles (the mock records
//     every call: mock.ws, mock.api) and none while the shows play, taps
//     passing through whatever it shows, and everything it added (elements,
//     listeners, decorations, animations) gone afterwards;
//   - while it plays, nothing of it (actors with their glows, flybys,
//     particles, decorations with their glows and particles; sampled every
//     100 ms) covers the weather strip, nothing card-tied reaches above the
//     strip's bottom, nothing is above the top of the screen, and no actor
//     with a turning rig lacks a declared reach (the keep-clear zone,
//     core/40-cards.js; KEEP_TOL px tolerance); every picture it shows,
//     nested ones in decoration boxes too, is drawn pixelated (never smoothed);
//   - reduced motion: nothing at all, not even the history request;
//   - no cards on the page: it still plays without an error.
// The scrolling, dialog and teardown rules: conformance-rules.test.mjs.
import { describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { TEST_BUILD } from "../../dev/build.mjs";
import { harness } from "./lib/browser.mjs";
import { SRC, IDS, FACTS, CONCURRENCY, setup, partsOf } from "./lib/conformance.mjs";
import { weatherRuns } from "./lib/matrix.mjs";

const h = harness();
const base = { query: { src: SRC }, mode: "window" };

describe("conformance: every part of every season", { concurrency: CONCURRENCY }, () => {
  for (const id of IDS) {
    for (const part of partsOf(FACTS[id])) {
      const runs = weatherRuns(FACTS[id], part);
      const label = (w) => `${w.condition}, ${w.band}, ${w.phase}`;
      h.test(`${id}:${part}: plays to completion in every family, band and phase and every look-defining weather (${runs.length} runs); no request but show files from the card's folder, and no call to Home Assistant but the one history request, none while playing; no storage; taps pass through; everything removed afterwards`, async (p) => {
        const requests = p.requests; // from before the page loaded (onPage below)
        // a show that threw while it played (off from then on: LOADER.crashed)
        const crashes = [];
        p.on("console", (m) => { if (/stopped with an error/.test(m.text())) crashes.push(m.text()); });
        const info = await setup(p, id);
        assert.ok(info.parts.includes(part), `${part} is one of ${id}'s parts in the page too`);
        const loaded = requests.length; // the page, the card and its show files (the mock preloads them before mockReady)
        // the one call to Home Assistant, made at load: the puddles' history request, exactly as documented
        const calls = () => p.evaluate(() => ({ ws: mock.ws.map((m) => { const { start_time, ...rest } = m; return { ...rest, start: Math.round((Date.now() - Date.parse(start_time)) / 60000) }; }), api: mock.api.length }));
        const want = { type: "history/history_during_period", entity_ids: ["weather.home"], include_start_time_state: true, significant_changes_only: true, minimal_response: true, no_attributes: true };
        const c0 = await calls();
        assert.equal(c0.api, 0, "no other call to Home Assistant");
        assert.equal(c0.ws.length, 1, "exactly one history request");
        assert.ok(Math.abs(c0.ws[0].start - 240) <= 1, `its start 4 hours before now (${c0.ws[0].start} min)`);
        assert.deepEqual({ ...c0.ws[0], start: 240 }, { ...want, start: 240 }, "the documented message, nothing else");
        const out = await p.evaluate(async ([id, part, runs]) => {
          sfTest.SHOW.runMs = () => 1; // one sequence per window
          const res = [];
          for (const w of runs) {
            const { family, ...preview } = w;
            wb.setPreview(preview);
            const ctx = sfTest.seasonCtx(wb);
            if (ctx.family !== family || ctx.band !== w.band || ctx.phase !== w.phase) { res.push({ w, v: `the card took the weather as ${ctx.family}, ${ctx.band}, ${ctx.phase}` }); continue; }
            // caps (if the weather changed) built or gone, before the baseline is taken
            if (!(await T.until(T.decorSettled, 30000, 50))) { res.push({ w, v: "decorations did not settle before the window" }); continue; }
            const base = { nodes: T.nodes(), run: __count_by("run"), ids: document.querySelectorAll('[id^="skyfolk"]').length };
            const seen = { actors: new Set(), decor: 0, hits: 0, through: 0, clear: new Map(), samples: 0, soft: new Set() };
            // the keep-clear zone, measured independently of the card's own KEEP
            // (the strip at the top here: the strip and everything above it)
            const zone = () => { const s = __rect(wb.shadowRoot.querySelector("ha-card")); return { bottom: Math.max(56, s.bottom), under: Infinity, strip: { left: s.left, top: s.top, right: s.right, bottom: s.bottom } }; };
            let done = false;
            const pr = wb.playSeasonal(`${id}:${part}`).then((v) => { done = true; return v; });
            const t0 = performance.now();
            while (!done && performance.now() - t0 < 90000) {
              for (const a of T.actors()) {
                seen.actors.add(a.dataset.sfActor);
                const r = __rect(a), x = r.left + r.width / 2, y = r.top + r.height / 2;
                if (x > 2 && y > 2 && x < innerWidth - 2 && y < innerHeight - 2) {
                  seen.hits++;
                  const hit = document.elementFromPoint(x, y);
                  if (!(hit && hit.closest && hit.closest("#skyfolk-show,#skyfolk-decor"))) seen.through++;
                }
              }
              seen.decor = Math.max(seen.decor, T.ownDecor().length);
              // pixel art stays crisp, nested pictures in decoration boxes included
              for (const img of document.querySelectorAll("#skyfolk-decor img, #skyfolk-show img")) {
                const v = getComputedStyle(img).imageRendering;
                if (v !== "pixelated" && v !== "crisp-edges") { const o = img.closest("[data-sf-decor],[data-sf-actor]"); seen.soft.add(o ? o.dataset.sfDecor || o.dataset.sfActor : "?"); }
              }
              seen.samples++;
              for (const x of sfTest.zoneHits(sfTest.showRects(__rect), zone(), innerWidth)) {
                const k = `${x.why}:${x.kind}:${x.name}`;
                if (!seen.clear.has(k)) seen.clear.set(k, `${k} at ${Math.round(x.l)},${Math.round(x.t)}–${Math.round(x.r)},${Math.round(x.b)} (${Math.round(performance.now() - t0)} ms)`);
              }
              await T.sleep(100);
            }
            const v = done ? await pr : "timeout";
            // what the show leaves goes as its leave() animations end, frames
            // later: wait for the clean state (a generous deadline; a leak stays)
            const anims = () => document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest("#skyfolk-show") && a.playState !== "finished").length;
            const after = () => ({ nodes: T.nodes(), run: __count_by("run"), ids: document.querySelectorAll('[id^="skyfolk"]').length, stage: !!T.stage(), own: T.ownDecor().length, anims: anims() });
            const clean = { ...base, stage: false, own: 0, anims: 0 };
            await T.until(() => JSON.stringify(after()) === JSON.stringify(clean), 30000, 50);
            res.push({ w, v, actors: [...seen.actors], decor: seen.decor, hits: seen.hits, through: seen.through, clear: [...seen.clear.values()], samples: seen.samples, soft: [...seen.soft],
              after: after(), base });
          }
          return res;
        }, [id, part, runs]);
        assert.equal(out.length, runs.length);
        assert.deepEqual(crashes, [], `${id}:${part}: the show crashed`);
        // every run checked, then one failure naming each weather that failed
        const bad = [];
        for (const r of out) {
          const at = `${part} in ${label(r.w)}`;
          try {
            assert.equal(r.v, true, `${at}: playSeasonal resolved ${r.v}`);
            assert.ok(r.actors.length || r.decor, `${at}: something was shown (actors ${r.actors}, decorations ${r.decor})`);
            assert.equal(r.through, r.hits, `${at}: taps pass through (${r.through} of ${r.hits} points)`);
            assert.ok(r.samples >= 5, `${at}: sampled the keep-clear zone (${r.samples} samples)`);
            assert.deepEqual(r.clear, [], `${at}: nothing covers the weather strip or reaches above it`);
            assert.deepEqual(r.soft, [], `${at}: every picture is drawn pixelated (crisp), nested ones too`);
            assert.deepEqual(r.after, { ...r.base, stage: false, own: 0, anims: 0 }, `${at}: everything removed after the window`);
          } catch (e) { bad.push(e.message); }
        }
        assert.deepEqual(bad, [], `${id}:${part}: ${bad.length} of ${out.length} weathers failed`);
        const origin = new URL(p.url()).origin;
        const extra = requests.filter((u) => !u.startsWith("data:") && new URL(u).origin !== origin);
        assert.deepEqual(extra, [], "no request to anywhere else");
        const own = (u) => { const x = new URL(u); return x.origin === origin && /^\/tests\/(browser\/mock\/index\.html|\.build\/fixtures\/(skyfolk|skyfolk-(show|helpers|calendar)-[a-z0-9-]+)\.js)$/.test(x.pathname); };
        const other = requests.filter((u) => !u.startsWith("data:") && !own(u));
        assert.deepEqual(other, [], "no request beyond the page, the card and its show, helper and calendar files from the card's folder (none to the API)");
        const got = (file) => requests.some((u) => !u.startsWith("data:") && new URL(u).pathname === `/tests/.build/fixtures/${file}`);
        assert.ok(got(`skyfolk-show-${id}.js`), `${id}'s show file came from the card's folder`);
        const fams = JSON.parse(/^export const helpers = (.*);$/m.exec(fs.readFileSync(path.join(TEST_BUILD, "fixtures", `skyfolk-show-${id}.js`), "utf8"))[1]);
        for (const f of fams) assert.ok(got(`skyfolk-helpers-${f}.js`), `the helper file ${f} that ${id} names came from the card's folder`);
        assert.deepEqual(requests.slice(loaded).filter((u) => !u.startsWith("data:")), [], "no request while the shows played");
        const c1 = await calls();
        assert.deepEqual([c1.ws.length, c1.api], [1, 0], "no call to Home Assistant while the shows played");
        assert.deepEqual(await p.evaluate(() => __S), [], "no storage access");
      }, { ...base, timeout: 900000, onPage: (p) => { p.requests = []; p.on("request", (r) => p.requests.push(r.url())); } });
    }

    h.test(`${id}: reduced motion: nothing plays, nothing is added, nothing is asked`, async (p) => {
      await setup(p, id);
      const r = await p.evaluate(async (id) => {
        wb.setPreview(T.weather(T.mainPart));
        await T.sleep(400);
        const v = await wb.playSeasonal(`${id}:${T.mainPart}`);
        await T.sleep(500);
        return { v, stage: !!T.stage(), decor: !!T.capsEl(), run: __count_by("run"), ws: mock.ws.length, api: mock.api.length };
      }, id);
      assert.deepEqual(r, { v: false, stage: false, decor: false, run: 0, ws: 0, api: 0 });
    }, { ...base, reduced: true });

    h.test(`${id}: no cards on the page: every part still plays without an error and cleans up`, async (p) => {
      await setup(p, id);
      const r = await p.evaluate(async (id) => {
        sfTest.SHOW.runMs = () => 1;
        const out = [];
        for (const part of T.parts) {
          wb.setPreview(T.weather(part));
          const v = await Promise.race([wb.playSeasonal(`${id}:${part}`), T.sleep(90000).then(() => "timeout")]);
          await T.until(() => !T.stage() && !T.ownDecor().length && !__count_by("run"), 30000, 50); // leave() animations end frames later
          out.push({ part, v, stage: !!T.stage(), own: T.ownDecor().length, run: __count_by("run") });
        }
        return out;
      }, id);
      for (const x of r) assert.deepEqual(x, { part: x.part, v: true, stage: false, own: 0, run: 0 });
    }, { ...base, query: { ...base.query, tiles: "0" }, timeout: 400000 });
  }
});
