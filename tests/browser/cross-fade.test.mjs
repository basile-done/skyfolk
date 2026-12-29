// The shared cross-fade (fadeFrame, src/core/70-toolkit.js) as it is drawn:
// a decoration whose old and new picture share a part, held at a quarter,
// half and three quarters of the fade and read from a screenshot. What both
// show stays solid, what only the old one has fades out, what only the new
// one has fades in; at the end the new picture stands alone.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, until } from "./lib/helpers.mjs";

const h = harness();

// The colour in the middle of each 40 px field of the probe, from a screenshot.
async function fields(p, box) {
  const png = (await p.screenshot({ clip: { x: box.x, y: box.y, width: 160, height: 20 } })).toString("base64");
  return p.evaluate(async (png) => {
    const img = await createImageBitmap(await (await fetch(`data:image/png;base64,${png}`)).blob());
    const c = new OffscreenCanvas(img.width, img.height), x = c.getContext("2d"), k = img.width / 160;
    x.drawImage(img, 0, 0);
    return [20, 60, 100, 140].map((at) => [...x.getImageData(Math.round(at * k), Math.round(10 * k), 1, 1).data].slice(0, 3));
  }, png);
}

describe("the shared cross-fade", () => {
  h.test("fadeFrame: what both pictures show never turns see-through; the old one's own part fades out, the new one's in", async (p) => {
    await until(p, () => sfTest.SHOW.run && T.stage() && sfTest.DECOR.state === "shown", null, 15000);
    const box = await p.evaluate(async () => {
      // a plain dark ground under the probe, so a see-through part shows
      const ground = document.createElement("div");
      ground.style.cssText = "position:fixed;inset:0;background:rgb(0,0,60);z-index:4";
      document.body.append(ground);
      const K = sfTest.TOOLKIT, run = sfTest.SHOW.run;
      // fields: shared, only the old one's, only the new one's, the same place in two colours
      const at = (i, c) => `<i style="position:absolute;left:${i * 40}px;top:0;width:40px;height:20px;background:${c}"></i>`;
      const d = run.decorate({
        id: "probe-fade", zone: "top-left", w: 160, h: 20, sink: 0, slide: false, data: { f: 0 }, pick: (cards) => cards.filter((c) => c.width > 170 && c.top < innerHeight - 40).slice(0, 1),
        draw: (b) => { b.el.innerHTML = at(0, "rgb(200,160,80)") + (b.data.f ? at(2, "rgb(0,200,0)") + at(3, "rgb(40,40,200)") : at(1, "rgb(200,0,0)") + at(3, "rgb(200,40,40)")); },
      });
      await T.until(() => d.boxes.size, 5000);
      window.__probe = { d, fade: K.fadeFrame(run, d, 1, 1000) };
      __probe.anims = d.g.getAnimations({ subtree: true });
      __probe.anims.forEach((a) => a.pause());
      const b = [...d.boxes.values()][0];
      return { x: b.x, y: b.y };
    });
    assert.equal(await p.evaluate(() => __probe.anims.length), 2);
    const near = (got, want, what) => got.forEach((v, i) => assert.ok(Math.abs(v - want[i]) <= 4, `${what}: ${got} for ${want}`));
    const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    for (const at of [250, 500, 750]) {
      // how far the new one is in
      const t = await p.evaluate((at) => { __probe.anims.forEach((a) => { a.currentTime = at; }); return +getComputedStyle([...__probe.d.boxes.values()][0].el).opacity; }, at);
      assert.ok(t > 0.05 && t < 0.95, `${t}`);
      const [both, old, fresh, turned] = await fields(p, box), ground = [0, 0, 60];
      near(both, [200, 160, 80], `${at} ms, in both`);
      near(old, mix([200, 0, 0], ground, t), `${at} ms, only in the old one`);
      near(fresh, mix(ground, [0, 200, 0], t), `${at} ms, only in the new one`);
      near(turned, mix([200, 40, 40], [40, 40, 200], t), `${at} ms, one colour into another`);
    }
    await p.evaluate(async () => { __probe.anims.forEach((a) => a.play()); await __probe.fade; });
    const [both, old, fresh] = await fields(p, box);
    near(both, [200, 160, 80], "after");
    near(old, [0, 0, 60], "after, the old one gone");
    near(fresh, [0, 200, 0], "after, the new one there");
    assert.deepEqual(await p.evaluate(() => [__probe.d.g.querySelectorAll(".db").length, [...__probe.d.boxes.values()][0].el.isConnected]), [1, true]);
    // after a fade the box still counts as the decoration's: a leave that
    // rises is held under the keep-clear line, and nothing is seen twice
    const r = await p.evaluate(() => {
      const { d } = __probe, run = sfTest.SHOW.run, kf = [{ transform: "translate(0px,0px)" }, { transform: "translate(0px,-2000px)" }];
      return { held: run.clear(d.g, kf) !== kf, names: sfTest.showRects().map((x) => x.name).filter((n) => String(n).startsWith("probe-fade")) };
    });
    assert.deepEqual(r, { held: true, names: ["probe-fade"] });
    // a second fade from there, scrolled half way: back on the new picture alone
    const again = await p.evaluate(async () => {
      const { d } = __probe, K = sfTest.TOOLKIT, fade = K.fadeFrame(sfTest.SHOW.run, d, 0, 1200);
      await T.sleep(400);
      const pair = d.g.querySelectorAll(".db").length;
      scroller().scrollTop += 60;
      const ok = await fade;
      await T.until(() => sfTest.DECOR.state === "shown", 5000);
      const all = [...d.g.querySelectorAll(".db")];
      return { pair, ok, n: all.length, mine: all.every((e) => [...d.boxes.values()].some((b) => b.el === e)), op: all.map((e) => +getComputedStyle(e).opacity) };
    });
    assert.deepEqual(again, { pair: 2, ok: true, n: 1, mine: true, op: [1] });
  }, { mode: "window", cfg: XMAS, timeout: 60000 });
});
