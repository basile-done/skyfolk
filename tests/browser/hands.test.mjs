// Things in a hand (core/70-toolkit.js, "things in a hand"): on a figure that
// is seen they fade in and out, the same thing moving on beside itself stays
// solid, a figure not on the screen yet is dressed at once, and the body never
// turns see-through as its sheet changes; the umbrella has the holder's hand.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, until } from "./lib/helpers.mjs";

const h = harness();

describe("things in a hand", { concurrency: 2 }, () => {
  h.test("they fade in and out where it can be seen; the same thing moving on stays solid", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage(), null, 15000);
    const r = await p.evaluate(async () => {
      const K = sfTest.TOOLKIT, run = sfTest.SHOW.run, u = K.sharedArt().umbrella, fly = K.sharedArt().firefly, out = {};
      const actor = (name, x = 400) => { const a = run.actor(u, name); if (x != null) a.style.transform = `translate(${x}px,300px)`; return a; };
      const op = (e) => +getComputedStyle(e).opacity, left = (a) => [...a.querySelectorAll("[data-sf-leaving]")];
      const mid = (e) => { e.getAnimations().forEach((x) => { x.pause(); x.currentTime = 100; }); return op(e); };
      const later = () => new Promise((ok) => setTimeout(ok, 120)); // longer than one moment
      const quiet = (a) => T.until(() => !left(a).length && ![...a.querySelectorAll("[data-look]")].some((e) => e.getAnimations().length), 3000);
      // the dress of a figure not placed yet
      const d = actor("dress", null), dw = K.wearFrame(d, fly, 0, 0, "prop");
      out.dress = [op(dw), dw.getAnimations().length];
      dw.remove();
      out.dressOff = left(d).length;
      // taken up in sight, put down
      const a = actor("probe"), w = run.wear(a, fly, 6, 8, "prop");
      out.on = mid(w);
      w.getAnimations().forEach((x) => x.finish());
      out.solid = op(w);
      await later();
      w.remove();
      out.gone = [w.isConnected, a.querySelectorAll('[data-look="prop"]').length, left(a).length];
      out.off = mid(left(a)[0]);
      left(a)[0].getAnimations().forEach((x) => x.play());
      await quiet(a);
      out.after = left(a).length;
      // the same picture on another hand beside it: one thing, solid all along
      const v = K.wearFrame(a, fly, 6, 8, "prop");
      await quiet(a); await later();
      v.remove();
      const v2 = K.wearFrame(a, fly, 12, 4, "prop");
      out.moved = [op(v2), left(a).length];
      await later();
      // the other order: first on the new place, then off the old
      const v3 = K.wearFrame(a, fly, 6, 8, "prop");
      v2.remove();
      out.moved2 = [op(v3), left(a).length];
      await later();
      // far away it is no hand-over: both fade
      const b = actor("far", 600);
      v3.remove();
      const v4 = K.wearFrame(b, fly, 6, 8, "prop");
      out.far = [op(v4) < 0.5, left(a).length];
      await quiet(b); await later();
      // hidden by the scene, or faded out by it: nothing comes back for a fade
      v4.style.opacity = "0"; v4.remove();
      const v5 = K.wearFrame(b, fly, 6, 8, "prop"); await quiet(b); await later();
      const f = run.fx(v5, [{ opacity: 1 }, { opacity: 0 }], { duration: 30 }); await f.finished;
      v5.remove();
      out.faded = left(b).length;
      // a scene that hides what it has just put on keeps it hidden
      const v6 = K.wearFrame(b, fly, 6, 8, "prop"); v6.style.opacity = "0";
      out.kept = mid(v6);
      return out;
    });
    assert.deepEqual(r.dress, [1, 0], "the dress is there at once");
    assert.equal(r.dressOff, 0);
    assert.ok(r.on > 0.3 && r.on < 1, `half way in: ${r.on}`);
    assert.equal(r.solid, 1);
    assert.deepEqual(r.gone, [false, 0, 1], "gone for the scene at once, a copy fades");
    assert.ok(r.off > 0.2 && r.off < 1, `half way out: ${r.off}`);
    assert.equal(r.after, 0);
    assert.deepEqual(r.moved, [1, 0]);
    assert.deepEqual(r.moved2, [1, 0]);
    assert.deepEqual(r.far, [true, 1]);
    assert.equal(r.faded, 0);
    assert.equal(r.kept, 0);
  }, { mode: "window", cfg: XMAS });

  h.test("C.swap: one of the two sheets is always whole; C.toss is solid from the start and fades out; the umbrella has a hand, higher up when a load covers it", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage(), null, 15000);
    const r = await p.evaluate(async () => {
      const K = sfTest.TOOLKIT, run = sfTest.SHOW.run, u = K.sharedArt().umbrella, fly = K.sharedArt().firefly, out = {};
      const two = K.paint([0, 1].map(() => Array(20).fill("..rrrrrrrr..")), 2), C = K.cast(run, false, {}), a = C.actor(two, "probe"), op = (e) => +getComputedStyle(e).opacity;
      C.swap(a, { ...two, url: `${two.url}#0` });
      out.unseen = a.el.fr.querySelectorAll("img").length;
      C.place(a, 400, 300);
      C.swap(a, { ...two, url: `${two.url}#1` });
      const img = a.strips[0], old = a.old.img, at = (t) => { for (const e of [img, old]) e.getAnimations().filter((x) => x.effect.getKeyframes().some((k) => k.opacity != null)).forEach((x) => { x.pause(); x.currentTime = t; }); return [op(old), op(img)]; };
      out.swap = [20, 100, 190, 300].map(at);
      C.pose(a, 1);
      out.pose = [img.style.transform, old.style.transform];
      C.pose(a, 3); // the sheet has two frames: the old one stays on what it showed
      out.beyond = old.style.transform;
      a.old.done();
      out.swapped = [a.el.fr.querySelectorAll("img").length, a.strips[0] === img, img.src.endsWith("#1"), op(img)];
      const flying = () => [...run.stage.children].filter((e) => e.dataset.k === "toss");
      const t = C.toss(fly, 0, { x: 300, y: 300 }, { x: 400, y: 300 }, 20, 500, { attrs: 'data-k="toss"' });
      out.start = op(flying()[0]);
      out.landed = await t;
      out.leaves = [flying().length, run.stage.querySelectorAll(":scope > [data-sf-leaving]").length];
      // a body of one colour with a face
      const man = K.paint([Array.from({ length: 20 }, (_, y) => (y > 1 && y < 6 ? "..rssssssr.." : "..rrrrrrrr.."))], 2);
      const held = (load) => { const m = run.actor(man, "man"); const w = run.wear(m, u, 4, -6, "umbrella"); if (load) K.wearFrame(m, u, 8, 18, "prop"); return w; };
      const w = held(false), l = held(true);
      await Promise.resolve();
      out.hand = [w.sfWorn.sp.row, w.src !== u.url, l.sfWorn.sp.row < w.sfWorn.sp.row, l.src === l.sfWorn.sp.url, w.sfWorn.sp.fold.n];
      return out;
    });
    assert.equal(r.unseen, 1, "not on the screen: at once");
    for (const [o, n] of r.swap) assert.ok(Math.max(o, n) > 0.98, `never see-through: ${o}, ${n}`);
    assert.ok(r.swap[0][1] < 0.3 && r.swap[3][0] < 0.7);
    assert.equal(r.pose[0], r.pose[1], "the old sheet steps with the new");
    assert.equal(r.beyond, r.pose[1], "never stepped to a frame it has not");
    assert.deepEqual(r.swapped, [1, true, true, 1]);
    assert.ok(r.start > 0.99, "a thing thrown was in a hand: no fade in");
    assert.equal(r.landed, true);
    assert.deepEqual(r.leaves, [0, 1]);
    assert.deepEqual(r.hand, [13, true, true, true, 3]);
  }, { mode: "window", cfg: XMAS });
});
