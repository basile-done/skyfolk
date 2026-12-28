// Stepping indoors (LOOKS.inside) where it can be seen: the umbrella folds
// shut in the hand and is put away, comes out furled and opens again; snow on
// the head fades. The state itself (hidden, the indoor mark) changes at once.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, until } from "./lib/helpers.mjs";

const h = harness();

describe("stepping indoors is seen", { concurrency: 2 }, () => {
  h.test("the umbrella folds frame by frame and is gone; it opens the other way round; snow fades; a figure not on screen changes at once", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage(), null, 15000);
    const r = await p.evaluate(async () => {
      const { LOOKS, sharedArt } = sfTest.TOOLKIT, run = sfTest.SHOW.run, u = sharedArt().umbrella, fold = sharedArt().umbrellaFold;
      const actor = (name) => { const a = run.actor(u, name); a.style.transform = "translate(400px,300px)"; return a; };
      const worn = async () => { await T.until(() => ![...T.stage().querySelectorAll("img[data-look]")].some((e) => e.getAnimations().length), 3000); }; // put on in sight: faded in
      const a = actor("probe"), w = run.wear(a, u, 4, -10, "umbrella"), s = run.wear(a, u, null, null, "snow");
      await worn();
      const box = () => (w.nextElementSibling && w.nextElementSibling.querySelector ? w.nextElementSibling : null), img = () => box().querySelector("img");
      const vis = (e) => getComputedStyle(e).visibility, op = (e) => +getComputedStyle(e).opacity;
      // what is seen of the change at t ms, its clock held still
      const at = (t) => {
        const as = [box(), img(), w, s].flatMap((e) => (e ? e.getAnimations() : []));
        as.forEach((x) => { x.pause(); x.currentTime = t; });
        return { f: Math.abs(Math.round(new DOMMatrix(getComputedStyle(img()).transform).e / fold.w)), o: +op(box()).toFixed(2), w: vis(w) === "visible" ? op(w) : 0, s: vis(s) === "visible" ? +op(s).toFixed(2) : 0 };
      };
      const go = () => [w, s, box(), img()].forEach((e) => e.getAnimations().forEach((x) => x.play()));
      const out = {};
      LOOKS.inside(a);
      out.state = [w.style.visibility, s.style.visibility, "sfIndoor" in a.dataset];
      out.place = [box().style.left, box().style.top];
      out.shut = [20, 160, 300, 440, 600].map(at);
      LOOKS.inside(a); // told twice: nothing starts again
      out.twice = a.fl.querySelectorAll("div").length;
      go();
      await T.until(() => !box() && !s.sfFade, 3000);
      out.gone = [vis(w), vis(s), !box()];
      LOOKS.inside(a, false);
      out.open = [20, 300, 440, 600].map(at);
      go();
      await T.until(() => !box() && !s.sfFade, 3000);
      out.up = [vis(w), op(w), vis(s), op(s), "sfIndoor" in a.dataset];
      // out again before it is shut: it turns round where it is, half shut, and opens from there
      const sw = (t) => [box(), img(), s].forEach((e) => e.getAnimations().forEach((x) => { x.pause(); x.currentTime = t; }));
      const now = () => [Math.abs(Math.round(new DOMMatrix(getComputedStyle(img()).transform).e / fold.w)), +op(s).toFixed(1)];
      LOOKS.inside(a);
      sw(150);
      out.turn = [now()];
      LOOKS.inside(a, false);
      out.turn.push(now(), a.fl.querySelectorAll('[data-look="umbrella"] ~ div').length, op(w));
      await T.until(() => !box() && !s.sfFade, 3000);
      out.turned = [vis(w), op(w), vis(s), op(s)];
      const b = actor("hidden"), v = run.wear(b, u, 4, -10, "umbrella");
      await worn();
      b.style.opacity = "0";
      LOOKS.inside(b);
      out.unseen = [vis(v), v.getAnimations().length, v.nextElementSibling === null];
      // under a roof out of doors only the umbrella goes
      const e = actor("eaves"), eu = run.wear(e, u, 4, -10, "umbrella"), es = run.wear(e, u, null, null, "snow");
      await worn();
      LOOKS.stow(e, "umbrella");
      out.eaves = [vis(eu), !!eu.sfFold, vis(es), "sfIndoor" in e.dataset];
      // an umbrella in a show's own colours folds in them
      const c = actor("own"), own = { ...u, fold: { ...fold } }, x = run.wear(c, own, 4, -10, "umbrella");
      await worn();
      LOOKS.inside(c);
      out.own = x.nextElementSibling.querySelector("img").src === x.sfWorn.sp.fold.url;
      // an umbrella of a show's own without the frames fades; one the show has faded out stays out
      const plain = (a) => { const e = run.wear(a, { ...u }, 4, -10, "umbrella"); return e; };
      const seen = (e) => [e.style.visibility, !!e.sfFold, !!e.sfFade];
      const f = actor("plain"), g = actor("faded"), fu = plain(f), gu = run.wear(g, u, 4, -10, "umbrella");
      await worn();
      gu.style.opacity = "0";
      LOOKS.stow(f, "umbrella"); LOOKS.stow(g, "umbrella");
      out.plain = [seen(fu), seen(gu)];
      const m = actor("moved"), mu = run.wear(m, u, 4, -10, "umbrella");
      await worn();
      m.fl.style.transform = "scaleX(-1)";
      mu.style.top = "-4px";
      const left = mu.getBoundingClientRect().left;
      LOOKS.stow(m, "umbrella");
      out.moved = [mu.nextElementSibling.style.top, Math.abs(mu.nextElementSibling.getBoundingClientRect().left - left) < 1];
      m.remove(); // gone in the middle of it: nothing left behind, no error
      return out;
    });
    assert.deepEqual(r.state, ["hidden", "hidden", true], "the state changes at once");
    assert.deepEqual(r.place, ["4px", "-10px"], "in the same hand");
    assert.deepEqual(r.shut.map((x) => x.f), [0, 1, 2, 2, 2], "half open, drawn in, furled");
    assert.deepEqual(r.shut.slice(0, 3).map((x) => x.o), [1, 1, 1], "whole while it folds");
    assert.ok(r.shut[4].o < 0.4 && r.shut[4].o < r.shut[3].o, "then put away");
    assert.ok(r.shut.every((x) => x.w === 0), "the open one is not seen beside it");
    assert.ok(r.shut[0].s > 0.8 && r.shut[1].s < 0.6 && r.shut[1].s > 0.3, "snow fades");
    assert.equal(r.twice, 3, "one folding picture (two boxes and the body's frame)");
    assert.deepEqual(r.gone, ["hidden", "hidden", true]);
    assert.deepEqual(r.open.map((x) => x.f), [2, 2, 1, 0], "the other way round");
    assert.ok(r.open[0].o < 0.4 && r.open.every((x) => x.w === 0), "out of the hand first, open last");
    assert.deepEqual(r.up, ["visible", 1, "visible", 1, false]);
    assert.deepEqual(r.turn, [[1, 0.5], [1, 0.5], 1, 0], "turned round in the middle: no jump, one picture of it, the open one still unseen");
    assert.deepEqual(r.turned, ["visible", 1, "visible", 1]);
    assert.deepEqual(r.plain, [["hidden", false, true], ["hidden", false, false]], "without folding frames: a fade; faded out by the show: nothing");
    assert.deepEqual(r.moved, ["-4px", true], "where it is now, and mirrored with the body");
    assert.deepEqual(r.unseen, ["hidden", 0, true]);
    assert.deepEqual(r.eaves, ["hidden", true, "visible", false], "stow: the umbrella alone, folding");
    assert.equal(r.own, true);
  }, { mode: "window", cfg: XMAS });
});
