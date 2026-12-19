// Conformance, browser layer (2/2): the scrolling, dialog and teardown rules
// for EVERY season of the fixtures build, in a real window of its main part
// (selftest.part, default day):
//   - card-tied things (characters on cards, things that landed there, the
//     season's decorations) hide when scrolling starts and come back after it
//     stops (decorations re-measured, a character for a new pass);
//     viewport-fixed things keep going;
//   - an HA dialog hides card-tied things; no new card pass while it is open;
//   - a hidden tab stops everything; the card leaving the page removes
//     everything, listeners included.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { SRC, IDS, CONCURRENCY, setup } from "./lib/conformance.mjs";

const h = harness();

describe("conformance: scrolling, dialogs, teardown", { concurrency: CONCURRENCY }, () => {
  for (const id of IDS) h.test(`${id}: card-tied things hide on scroll and come back, fixed ones do not; dialogs hide them; hidden tab and teardown remove everything`, async (p) => {
    await setup(p, id);
    const r = await p.evaluate(async (id) => {
      const out = {};
      // a window long enough for every step below on a slow machine (the
      // character must still have passes to come back for)
      sfTest.SHOW.runMs = () => 600000;
      wb.setPreview(T.weather(T.mainPart));
      await T.until(T.decorSettled, 30000, 50);
      const base = { run: __count_by("run"), decorL: __count_by("caps") };
      wb.playSeasonal(`${id}:${T.mainPart}`);
      // 1. something on the cards (a tied actor or a decoration of the season), or only fixed things
      const any = await T.until(() => T.tied().length || T.ownDecor().length, 30000, 50);
      out.tiedSeen = !!any;
      out.hadActor = T.tied().some((e) => e.dataset.sfActor && !e.closest("[data-sf-actor] [data-sf-actor]"));
      out.hadDecor = T.ownDecor().length > 0;
      if (any) {
        const fixed = T.fixed().filter((e) => e.isConnected), fx0 = fixed.map((e) => __rect(e).left);
        const was = T.tied(); // the card-tied things at the moment of the scroll (a NEW pass may start 280 ms after it)
        const shown = () => was.filter((e) => e.isConnected && +getComputedStyle(e).opacity > 0.05);
        // When a thing's fade to transparent ends, on the page's animation
        // clock (the hop-out's end: its start, delay and duration), or null if
        // none runs. The page itself is busy when the decorations come back
        // (280 ms of quiet: re-measured, redrawn), more so on a loaded
        // machine, and this loop gets no turn meanwhile; the fade runs on
        // regardless, so its end is when the thing was hidden, not when this
        // loop next looked.
        const fadeEnd = (e) => {
          let end = null;
          for (const a of e.getAnimations()) {
            const kf = a.effect && a.effect.getKeyframes(), last = kf && kf[kf.length - 1], t = a.effect && a.effect.getComputedTiming();
            if (!last || last.opacity == null || +last.opacity > 0.05 || a.startTime == null || !t || !Number.isFinite(t.activeDuration) || a.playbackRate !== 1) continue;
            end = Math.max(end == null ? -Infinity : end, a.startTime + (t.delay || 0) + t.activeDuration);
          }
          return end;
        };
        const hiddenAt = new Map(); // each card-tied thing → when it was hidden (fade end, else when seen hidden)
        const t0 = await T.scrollBy(120);
        // the decorations fade (150 ms) and come back after 280 ms of quiet; a
        // character hops out (350 ms): watch both, each on its own clock
        let minDecor = T.capsEl() ? T.capOpacity() : 0, goneAt = null;
        while (performance.now() - t0 < 1000) {
          if (T.capsEl()) minDecor = Math.min(minDecor, T.capOpacity());
          const now = performance.now(), on = shown();
          for (const e of was) {
            if (!on.includes(e)) { if (!hiddenAt.has(e)) hiddenAt.set(e, now); continue; }
            const end = fadeEnd(e);
            if (end != null) hiddenAt.set(e, end); else hiddenAt.delete(e);
          }
          if (goneAt === null && !on.length) goneAt = was.length ? Math.max(...was.map((e) => hiddenAt.get(e))) : now;
          if (goneAt !== null && minDecor < 0.05) break;
          await T.sleep(5);
        }
        out.hideMs = (goneAt === null ? performance.now() : goneAt) - t0;
        out.hidden = { tied: shown().length, decor: minDecor };
        out.left = shown().map((e) => `${e.dataset.sfActor} ${getComputedStyle(e).opacity}`);
        await T.sleep(400);
        await T.scrollBy(-120); // back to where it was: the decorations' cards are in view again
        // actors fixed to the screen keep moving; scenery fixed to it (a sea, a river, lanterns) stays there, visible
        out.fixedKept = fixed.every((e, i) => e.isConnected && (e.dataset.sfActor ? __rect(e).left !== fx0[i] : +getComputedStyle(e).opacity > 0.05));
        out.fixedN = fixed.length;
        // back after the scroll: decorations re-measured, a character for a new pass
        if (out.hadDecor) out.decorBack = !!(await T.until(() => T.capOpacity() > 0.99 && T.ownDecor().length > 0, 10000));
        if (out.hadActor) out.actorBack = !!(await T.until(() => T.tied().some((e) => e.dataset.sfActor), 45000));
      }
      // 2. a dialog hides card-tied things; no new pass while it is open
      wb.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: "weather.home" } }));
      await T.until(() => !T.tied().length && (!T.capsEl() || T.capOpacity() < 0.05), 10000);
      let during = 0;
      for (let i = 0; i < 30; i++) { during = Math.max(during, T.tied().length); await T.sleep(100); }
      out.dialog = { tied: during, decor: T.capsEl() ? T.capOpacity() : 0, open: sfTest.DIALOG.open };
      mock.closeDialog();
      if (out.hadDecor) out.dialogBack = !!(await T.until(() => T.capOpacity() > 0.99 && T.ownDecor().length > 0, 10000));
      // 3. hidden tab: everything stops at once
      T.hide(true);
      await T.sleep(50);
      out.hiddenTab = { stage: !!T.stage(), decor: !!T.capsEl(), run: __count_by("run"), decorL: __count_by("caps") };
      T.hide(false);
      // 4. the card leaves the page while a window plays: everything goes
      wb.playSeasonal(`${id}:${T.mainPart}`);
      out.playing = !!(await T.until(() => T.stage() && (T.actors().length || T.ownDecor().length), 30000));
      document.querySelector("home-assistant").remove();
      // teardown follows the 300 ms re-attach grace and the leave() animations,
      // which end frames later: wait for it (a generous deadline; a leak stays)
      const removed = () => ({ stage: !!T.stage(), decor: !!T.capsEl(), layer: !!T.layer(), run: __count_by("run"), decorL: __count_by("caps"), live: sfTest.SkyfolkCard._live.size });
      await T.until(() => !Object.values(removed()).some(Boolean), 10000, 50);
      out.removed = removed();
      out.base = base;
      return out;
    }, id);
    if (r.tiedSeen) {
      assert.ok(r.hideMs < 600, `card-tied things hidden ${Math.round(r.hideMs)} ms after the scroll event (${JSON.stringify(r.hidden)} ${r.left})`);
      assert.equal(r.hidden.tied, 0, "every card-tied thing gone or transparent");
      assert.ok(r.hidden.decor < 0.05, `decorations faded (lowest opacity ${r.hidden.decor})`);
      assert.ok(r.fixedKept, `fixed things (${r.fixedN}) keep going through the scroll`);
      if (r.hadDecor) assert.equal(r.decorBack, true, "decorations back, re-measured");
      if (r.hadActor) assert.equal(r.actorBack, true, "the character comes back for a new pass");
    }
    assert.equal(r.dialog.open, true);
    assert.equal(r.dialog.tied, 0, "nothing card-tied while the dialog is open");
    assert.ok(r.dialog.decor < 0.05, "decorations hidden with the dialog");
    if (r.hadDecor) assert.equal(r.dialogBack, true, "decorations back after the dialog");
    assert.deepEqual(r.hiddenTab, { stage: false, decor: false, run: 0, decorL: 0 });
    assert.equal(r.playing, true, "a second window plays before the card leaves");
    assert.deepEqual(r.removed, { stage: false, decor: false, layer: false, run: 0, decorL: 0, live: 0 });
  }, { query: { src: SRC }, mode: "inner", timeout: 180000 });
});
