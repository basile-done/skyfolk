// ------------------------------------------------------------ the painted sky
// The sky's clouds, sun and fog, painted in the browser from nothing but the
// sky's own colours (docs/DECISIONS.md, "The sky"): one small still
// picture for all that does not move, and a few cloud rows and falls that are
// painted once and then only slid. No picture is loaded, nothing is repainted
// until the sky or the screen changes.
const SKY_PAINTER = (() => {
  const { mix, rgb } = SKY_COLOUR, WHITE = [255, 255, 255], BLACK = [0, 0, 0];
  // The clouds' light (cl), body (cb) and shade (cs), with the rain, mist,
  // flake and lightning colours, all from the sky's three stops as shown.
  // Held to the side of the middle the headings need (SKY_COLOUR.hold).
  function tones(sky, stops, pour = false) {
    const fam = sky.family, night = sky.night, s = stops;
    let t;
    if (fam === "storm") t = { cl: mix(mix(s[2], [150, 158, 180], 0.55), WHITE, 0.08), cb: mix(s[1], [84, 90, 108], 0.5), cs: mix(s[0], BLACK, 0.25), rain: [200, 210, 232], mist: mix(s[2], [120, 128, 150], 0.5), flake: WHITE };
    else if (night) {
      const moon = [178, 192, 228], fair = fam === "partly" || fam === "clear";
      t = { cl: mix(s[2], moon, fair ? 0.7 : 0.42), cb: mix(s[1], [88, 102, 140], fair ? 0.6 : 0.4), cs: mix(s[0], [30, 40, 70], fair ? 0.5 : 0.3), rain: [196, 210, 238], mist: mix(s[2], moon, 0.42), flake: [226, 234, 250] };
    } else {
      const fair = { cl: mix(s[2], WHITE, 0.8), cb: mix(mix(WHITE, s[0], 0.2), s[1], 0.15), cs: mix(mix(s[0], [128, 124, 156], 0.55), WHITE, 0.3) };
      const day = {
        clear: fair, partly: fair, exceptional: fair,
        cloudy: { cl: mix(s[2], WHITE, 0.75), cb: mix(s[1], s[2], 0.35), cs: mix(s[0], [70, 78, 104], 0.3) },
        rain: pour ? { cl: mix(s[2], WHITE, 0.1), cb: mix(s[0], s[1], 0.5), cs: mix(s[0], [50, 58, 80], 0.45) } : { cl: mix(s[2], WHITE, 0.45), cb: mix(s[0], s[1], 0.75), cs: mix(s[0], [50, 58, 80], 0.3) },
        snow: { cl: mix(s[2], WHITE, 0.6), cb: mix(s[0], s[1], 0.35), cs: mix(s[0], [86, 98, 132], 0.4) },
        fog: { cl: mix(s[2], WHITE, 0.6), cb: s[1], cs: mix(s[0], BLACK, 0.1) },
      };
      t = { rain: mix(s[2], WHITE, 0.8), mist: mix(s[2], WHITE, 0.7), flake: WHITE, ...day[fam] };
    }
    for (const k of ["cl", "cb", "cs", "mist"]) t[k] = SKY_COLOUR.hold(night ? t[k] : SKY_COLOUR.dim(t[k], sky.dark), sky.ink);
    return t;
  }

  const N = 256;
  const rng = (s) => () => (s = (s * 48271) % 2147483647) / 2147483647;
  let NOISE = null; // one tileable texture of fractal noise, 0..1, kept for the page's life (256 KB)
  const noise = () => {
    if (NOISE) return NOISE;
    const r = rng(9241), out = new Float32Array(N * N);
    let amp = 0.5;
    for (let f = 4; f <= 128; f *= 2, amp *= 0.55) {
      const g = Float32Array.from({ length: f * f }, r), k = f / N;
      for (let y = 0; y < N; y++) {
        const v = y * k, y0 = v | 0, y1 = (y0 + 1) % f; let t = v - y0; t = t * t * (3 - 2 * t);
        for (let x = 0; x < N; x++) {
          const u = x * k, x0 = u | 0, x1 = (x0 + 1) % f; let s = u - x0; s = s * s * (3 - 2 * s);
          const a = g[y0 * f + x0], b = g[y0 * f + x1], c = g[y1 * f + x0], d = g[y1 * f + x1];
          out[y * N + x] += amp * (a + (b - a) * s + (c - a) * t + (a - b - c + d) * s * t);
        }
      }
    }
    let lo = 1e9, hi = -1e9;
    for (let i = 0; i < out.length; i++) { lo = Math.min(lo, out[i]); hi = Math.max(hi, out[i]); }
    for (let i = 0; i < out.length; i++) out[i] = (out[i] - lo) / (hi - lo);
    return (NOISE = out);
  };
  const at = (T, u, v) => { // bilinear, wrapping
    const x = Math.floor(u), y = Math.floor(v), s = u - x, t = v - y, x0 = x & 255, x1 = (x + 1) & 255, y0 = (y & 255) << 8, y1 = ((y + 1) & 255) << 8;
    const a = T[y0 + x0], b = T[y0 + x1], c = T[y1 + x0], d = T[y1 + x1];
    return a + (b - a) * s + (c - a) * t + (a - b - c + d) * s * t;
  };
  const step = (a, b, x) => { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };
  const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  const TILE = 1440; // one tile of cloud picture, in design px
  const FALL = 400, SNOWFALL = 600; // the height of a tile of rain, of snow, px
  // A bank of cloud as density: soft heaps minus warped fractal noise, so
  // the edges fray into wisps; lit from above, dimmed by the cloud the
  // light has crossed. One picture pixel = o.res design px. Wraps sideways.
  // o: h, heaps [[x (0 to 1), base y, half width, height, weight]],
  // cut (how much noise it takes to show), size (of the billows), str (how
  // combed sideways), lean (shear downwind), dens (how fast light is lost),
  // lx (sideways light), spread (how far light leaks sideways), keep (how
  // much of a cloud's shade reaches the row of pixels below it), relief, lift, col { cl, cb, cs }, a, fray, fade [from, to]
  function cloud(seed, o) {
    const T = noise(), RES = o.res || 2, w = TILE / RES, h = Math.ceil(o.h / RES), E = new Float32Array(w * h).fill(-1), K = 256 / w, z = o.size ?? 1, str = o.str ?? 1, lean = o.lean || 0;
    const f1 = Math.max(1, Math.round(2 / z)), f2 = Math.max(2, Math.round(5 / z)), f3 = Math.max(4, Math.round(13 / z)), off = (seed * 61) % 256, jr = RES / 2;
    for (const [cx, by, hw, ht, wt = 1] of o.heaps) {
      const X = (cx * TILE) / RES, B = by / RES, A = hw / RES, U = ht / RES, sl = Math.abs(lean) * U * 1.5;
      for (let j = Math.max(0, Math.floor(B - U * 1.85)); j < Math.min(h, B + U * 0.85); j++) for (let i = Math.floor(X - A * 1.85 - sl); i < X + A * 1.85 + sl; i++) {
        const u = (i - X - (B - j) * lean) / A, v = (B - j) / (j < B ? U : U * 0.45), q = j * w + (((i % w) + w) % w);
        let e = 1 - Math.sqrt(u * u + v * v); e = e < -0.6 ? -0.6 + (e + 0.6) * 2.6 : e * wt; // far outside, the heap ends for good: no noise brings it back
        if (e > E[q]) E[q] = e;
      }
    }
    const D = new Float32Array(w * h), cut = o.cut ?? 0.5, fr = o.fray ?? 1;
    for (let j = 0; j < h; j++) {
      const y = j * jr * str;
      for (let i = 0; i < w; i++) {
        const q = j * w + i, e = E[q];
        if (e < -0.84) continue;
        const x = i * K, wx = at(T, x * f1 + off, y * 0.55 + off) - 0.5, wy = at(T, x * f1 + off + 90, y * 0.55 + 50) - 0.5;
        const a = at(T, x * f1 + wx * 26 + off, (y * 0.62) / z + wy * 26 + off), b = at(T, x * f2 + wx * 40 + 13, (y * 1.5) / z + wy * 30 + 71), c = at(T, x * f3 + wx * 30 + 57, (y * 3.9) / z + 19);
        D[q] = e * 1.05 + (a - 0.5) * 1.25 + (b - 0.5) * 0.75 * fr + (c - 0.5) * 0.34 * fr - cut + 0.32;
      }
    }
    const c = canvas(w, h), g = c.getContext("2d"), im = g.createImageData(w, h), P = im.data, { cl, cb, cs } = o.col, dens = (o.dens ?? 0.09) * (RES / 2), lx = o.lx ?? 0.4, soft = o.soft ?? 0.42, sp = o.spread ?? 0.1, keep = o.keep ?? 0.985;
    let S = new Float32Array(w), S2 = new Float32Array(w);
    const fade = o.fade || [1e6, 2e6], relief = o.relief ?? 0.8, lift = o.lift ?? 0, up3 = Math.max(1, Math.round(6 / RES)) * w;
    for (let j = 0; j < h; j++) {
      const f = (1 - step(fade[0] / RES, fade[1] / RES, j)) * step(0, 20 / RES, j); // nothing may touch the picture's top or bottom edge
      for (let i = 0; i < w; i++) {
        const q = j * w + i, d = D[q] > 0 ? D[q] : 0, i1 = (i + w - 1) % w, i2 = (i + 1) % w;
        // the light left here: what came through above, a little from each side
        const s = (S[i] * (1 - 2 * sp - lx * 0.4) + S[i1] * sp + S[i2] * (sp + lx * 0.4)) * keep + d; S2[i] = s;
        if (d <= 0) continue;
        const up = q >= up3 ? D[q - up3] : 0, rel = (d - (up > 0 ? up : 0)) * relief;
        const L = Math.exp(-s * dens) * 0.95 + rel * 0.55 + lift;
        const a = step(0, soft, d) * o.a * f, p = q * 4, s1 = step(0.05, 0.5, L), t2 = step(0.42, 0.95, L);
        for (let k = 0; k < 3; k++) { const m = cs[k] + (cb[k] - cs[k]) * s1; P[p + k] = m + (cl[k] - m) * t2; }
        P[p + 3] = 255 * a;
      }
      [S, S2] = [S2, S];
    }
    g.putImageData(im, 0, 0);
    c.res = RES; c.h = o.h;
    return c;
  }
  // Thin cloud straight from the noise: cirrus, mist, a mottled ceiling.
  // o: h, sx, sy (how stretched), warp, lo, hi (the noise that shows),
  // col [from, to], a, fade [in, out] px
  function veil(seed, o) {
    const T = noise(), RES = o.res || 2, w = TILE / RES, h = Math.ceil(o.h / RES), c = canvas(w, h), jr = RES / 2;
    const g = c.getContext("2d"), im = g.createImageData(w, h), D = im.data, [A, B] = o.col, kx = 256 / w, f1 = Math.max(1, Math.round(o.sx)), f3 = f1 * 3, off = seed * 37.7, [fi, fo] = o.fade;
    for (let j = 0; j < h; j++) {
      const e = step(0, fi / RES, j) * (1 - step((o.h - fo) / RES, h, j)), jj = j * jr;
      for (let i = 0; i < w; i++) {
        const wx = at(T, i * kx + off, jj * 0.4 + off) - 0.5, y = jj * o.sy + off + wx * (o.warp ?? 14) + Math.sin((i / w) * 6.2832 + seed) * (o.wave ?? 6);
        const n = at(T, i * kx * f1, y) * 0.62 + at(T, i * kx * f3 + 90, y * 2.3 + 31) * 0.38;
        const a = step(o.lo, o.hi, n) * e * o.a; if (a < 0.004) continue;
        const p = (j * w + i) * 4, t = step(o.lo, 1, n);
        for (let k = 0; k < 3; k++) D[p + k] = A[k] + (B[k] - A[k]) * t;
        D[p + 3] = 255 * a;
      }
    }
    g.putImageData(im, 0, 0);
    c.res = RES; c.h = o.h;
    return c;
  }
  // heaps for one row of clouds: n across the tile, bases, half widths and heights in ranges
  function heaps(seed, n, y, hw, ht, extra = 0.5) {
    const r = rng(seed), L = [], R = (a) => a[0] + (a[1] - a[0]) * r();
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 + (r() - 0.5) * 0.5) / n, by = R(y), A = R(hw), U = R(ht);
      L.push([x, by, A, U]);
      if (r() < extra) L.push([x + ((r() - 0.5) * A * 1.1) / TILE, by - U * 0.3, A * (0.5 + 0.3 * r()), U * (0.55 + 0.3 * r()), 0.95]);
    }
    return L;
  }
  // Can a canvas be read back? A browser that guards against fingerprinting
  // answers with made-up pixels, which would fall as noise: then no rain or snow.
  let READ = null;
  const readable = () => {
    if (READ === null) { const d = canvas(4, 4).getContext("2d").getImageData(0, 0, 4, 4).data; READ = d.every((v) => v === 0); }
    return READ;
  };
  // Falling streaks or flakes as one small tile that repeats both ways (a
  // PNG data URL used as a CSS background: the layer is then only slid)
  function fallTile(seed, o) {
    const r = rng(seed), q = o.ratio || 1, c = canvas(o.tw * q, o.P * q), g = c.getContext("2d");
    g.scale(q, q);
    for (let i = 0, n = Math.round((o.n * o.tw * o.P) / 640000); i < n; i++) {
      const x = r() * o.tw, k = r(), a = o.a[0] + (o.a[1] - o.a[0]) * k, w = o.w[(r() * o.w.length) | 0], y = r() * o.P;
      if (o.flake) {
        const d = w + (k > 0.8 ? o.big || 0 : 0), R = d / 2;
        for (const dx of [0, -o.tw, o.tw]) for (const dy of [0, -o.P, o.P]) {
          if (x + dx + R < 0 || x + dx - R > o.tw || y + dy + R < 0 || y + dy - R > o.P) continue;
          const G = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, R);
          G.addColorStop(0, rgb(o.col, a)); G.addColorStop(o.soft ?? 0.35, rgb(o.col, a)); G.addColorStop(1, rgb(o.col, 0));
          g.fillStyle = G; g.fillRect(x + dx - R, y + dy - R, d, d);
        }
      } else {
        const L = o.len[0] + (o.len[1] - o.len[0]) * k;
        for (const dy of [0, -o.P]) {
          const G = g.createLinearGradient(0, y + dy, 0, y + dy + L);
          G.addColorStop(0, rgb(o.col, 0)); G.addColorStop(0.85, rgb(o.col, a)); G.addColorStop(1, rgb(o.col, a * 0.6));
          g.fillStyle = G; g.fillRect(Math.round(x * q) / q, y + dy, w, L);
        }
      }
    }
    return { url: c.toDataURL(), bytes: c.width * c.height * 4, tw: o.tw, P: o.P };
  }
  // A lightning bolt as one polygon (% of its box): a jagged main stroke that thins out, with side branches
  function bolt(seed) {
    const r = rng(seed), L = [], Rr = [];
    let x = 50, wd = 1.3, y = 0;
    while (y <= 100) {
      L.push([x - wd, y]); Rr.push([x + wd, y]);
      if (y > 18 && y < 80 && r() < 0.3) {
        const s = r() < 0.5 ? -1 : 1, bx = x + s * (10 + 16 * r()), by = y + 9 + 12 * r(), mx = (x + bx) / 2 + s * 4 * r(), my = (y + by) / 2 - 2;
        (s < 0 ? L : Rr).push([mx, my - 0.5], [bx, by], [mx - s * 0.5, my + 0.9], [x + s * wd, y + 0.8]);
      }
      const st = 3 + r() * 6; y += st; x += (r() - 0.5) * st * 3.4; x = Math.max(14, Math.min(86, x)); wd = Math.max(0.28, wd * 0.93);
    }
    return `polygon(${[...L, ...Rr.reverse()].map(([a, b]) => `${a.toFixed(1)}% ${b.toFixed(1)}%`).join(",")})`;
  }

  // ------------------------------------------------------------ the scene
  const SUN_Y = 132; // the sun's height, px from the top: clear of the top bar
  // The northern lights (clear, freezing nights): a decoration, not a
  // forecast. Three curtains, back to front, in one small picture: each
  // brightest along its wavy hem, gone just below it, and fading upwards from
  // green to violet through rays of uneven light. hem: [height (0 to 1 of the
  // picture), then waves of (size, turns across it, start)]; tall: how far up
  // it reaches; a: its strength.
  const CURTAINS = [
    { hem: [0.5, 0.09, 1.3, 1.1, 0.03, 3.1, 0.4], tall: 0.5, a: 0.34, low: [70, 170, 180], high: [124, 88, 186] },
    { hem: [0.68, 0.08, 1.1, 3.4, 0.03, 3.7, 1.2], tall: 0.46, a: 0.5, low: [66, 222, 150], high: [84, 110, 196] },
    { hem: [0.84, 0.07, 1.6, 0.2, 0.02, 4.3, 2], tall: 0.36, a: 0.38, low: [120, 240, 170], high: [60, 170, 170] },
  ];
  function aurora(vw, vh) {
    const T = noise(), w = Math.ceil((vw * (1 + 2 * SKY_AURORA_WIDE)) / 4), h = Math.ceil((vh * SKY_AURORA_BOX) / 4), c = canvas(w, h), g = c.getContext("2d"), im = g.createImageData(w, h), D = im.data;
    CURTAINS.forEach(({ hem, tall, a, low, high }, n) => {
      for (let i = 0; i < w; i++) {
        const u = i / w; let y0 = hem[0];
        for (let q = 1; q < hem.length; q += 3) y0 += hem[q] * Math.sin(2 * Math.PI * hem[q + 1] * u + hem[q + 2]);
        const ray = step(0.25, 0.8, at(T, u * 150 + n * 80, 20 + n * 60) * 0.65 + at(T, u * 620 + n * 40, 90 + n * 30) * 0.35), up = tall * (0.55 + 0.75 * ray);
        for (let j = 0; j < h; j++) {
          const v = j / h, d = (y0 - v) / up, e = (v < y0 ? Math.max(0, 1 - d) ** 1.8 : 1 - step(0, 0.09, v - y0)) * step(0, 0.12, v) * a * (0.25 + 0.75 * ray);
          if (e < 0.004) continue;
          const p = (j * w + i) * 4, b = D[p + 3] / 255, o = e + b * (1 - e), t = step(0.05, 0.75, d);
          for (let m = 0; m < 3; m++) D[p + m] = ((low[m] + (high[m] - low[m]) * t) * e + D[p + m] * b * (1 - e)) / o;
          D[p + 3] = 255 * o;
        }
      }
    });
    g.putImageData(im, 0, 0);
    c.className = "l aurora";
    return c;
  }
  // The elements of a sky as shown (SF.shown) on a vw × vh screen, back to
  // front; for a clear night only the northern lights,
  // when it freezes (its stars and moon: nightHtml).
  // o: { sky, condition, intensity (the speed of all that moves), vw, vh }.
  // The design is drawn for a screen about 800 px tall; k makes it smaller
  // on a short one, so the moving rows keep their share of it.
  function paint({ sky, condition, intensity = 1, vw, vh }) {
    const fam = sky.family, night = sky.night, dark = sky.ink === "light", fair = fam === "clear" || fam === "partly";
    if (night && fam === "clear") return skyAurora(sky) ? [aurora(vw, vh)] : [];
    const windy = fam === "partly" && (condition === "windy" || condition === "windy-variant"), pour = fam === "rain" && condition === "pouring";
    const s = sky.stops.map(SF.hex2rgb), tn = tones(sky, s, pour), dim = (c) => (night ? c : SKY_COLOUR.dim(c, sky.dark));
    const k = Math.min(1.15, Math.max(0.68, vh / 780)), tw = TILE * k, out = [];
    const el = (tag, cls, css) => { const e = typeof tag === "string" ? document.createElement(tag) : tag; e.className = `l ${cls}`; e.style.cssText = css; return e; };

    // the still picture: one canvas for the whole screen, RES px a pixel;
    // opaque, with the sky's gradient in it, except where the stars and the
    // moon stand behind the clouds
    const RES = vw * vh > 2.2e6 ? 3 : 2, st = canvas(vw / RES, vh / RES), behind = night && fair, g = st.getContext("2d", { alpha: behind });
    out.push(el(st, "still", ""));
    g.scale(1 / RES, 1 / RES);
    const wash = (stops) => { const G = g.createLinearGradient(0, 0, 0, vh); for (const [p, c, a] of stops) G.addColorStop(p, rgb(c, a)); g.fillStyle = G; g.fillRect(0, 0, vw, vh); };
    const glow = (x, y, R, stops, sy = 1) => { const G = g.createRadialGradient(0, 0, 0, 0, 0, R); for (const [p, c, a] of stops) G.addColorStop(p, rgb(c, a)); g.save(); g.translate(x, y); g.scale(1, sy); g.fillStyle = G; g.fillRect(-R, -R, 2 * R, 2 * R); g.restore(); };
    if (!behind) wash([[0, s[0], 1], [0.6, s[1], 1], [1, s[2], 1]]);
    // a row of one cloud picture: top y, scale, x shift, strength, mirrored
    const row = (pic, y, sc = 1, x = 0, a = 1, flip = false) => {
      const w = tw * sc, h = pic.h * k * sc; g.globalAlpha = a;
      for (let X = -((((x % w) + w) % w)); X < vw; X += w) {
        if (flip) { g.save(); g.translate(X + w, y); g.scale(-1, 1); g.drawImage(pic, 0, 0, w, h); g.restore(); } else g.drawImage(pic, X, y, w, h);
      }
      g.globalAlpha = 1;
    };
    // a drifting row: the picture repeated in one canvas, slid exactly one tile a loop
    const drift = (pic, y, dur, { sc = 1, at = 0.3, a = 1, from = "top" } = {}) => {
      const w = tw * sc, n = Math.ceil(vw / w) + 1, c = canvas(pic.width * n, pic.height), cg = c.getContext("2d"), d = dur / intensity;
      for (let i = 0; i < n; i++) cg.drawImage(pic, i * pic.width, 0);
      out.push(el(c, "cloud", `${from}:${Math.round(y)}px;width:${w * n}px;height:${pic.h * k * sc}px;--sf-w:${-w}px;--sf-drift:${d.toFixed(1)}s;animation-delay:${(-at * d).toFixed(1)}s;opacity:${a}`));
    };
    // rain or snow: a small tile repeated over a leaning layer, slid one tile a loop
    const fall = (cls, tile, lean, dur) => {
      if (!readable()) return;
      // as tall as the layer is, whatever its height becomes until the next painting (a browser's bar: _resized)
      const W = vw + Math.tan((Math.abs(lean) * Math.PI) / 180) * (vh * 1.15 + tile.P);
      out.push(el("div", cls, `top:${-tile.P}px;width:${Math.ceil(W)}px;height:calc(100% + ${tile.P}px);background:url(${tile.url}) 0 0/${tile.tw}px ${tile.P}px;--sf-lean:${lean}deg;--sf-p:${tile.P}px;--sf-fall:${(dur / intensity).toFixed(2)}s`));
    };
    // the haze low in the sky
    const horizon = (a, h = 0.45) => wash([[0, s[2], 0], [1 - h, s[2], 0], [1, mix(s[2], dark ? s[2] : WHITE, 0.3), a]]);
    // the low sun of dawn and dusk, under the horizon; how much of it comes
    // through the clouds is the family's TINT
    const lowSun = () => {
      if (!sky.lowSun) return;
      const a = 0.62 * (SF.TINT[fam] || 0.5) * (dark ? 0.45 : 1), c = dim([255, 176, 104]), e = dim([255, 146, 104]);
      glow(vw * SX, vh * 1.08, Math.max(vw * 0.95, vh * 0.5), [[0, c, a], [0.35, e, a * 0.55], [1, e, 0]], 0.72);
    };
    // the sun, and fog's pale disc: under the top bar, on the moon's side; before noon on the other
    const SX = sky.phase === "morning" || sky.phase === "dawn" ? 1 - SKY_MOON.x / 100 : SKY_MOON.x / 100, sx = vw * SX, sy = SUN_Y;

    if (fair) {
      const cir = veil(3, { h: 260, sx: 1, sy: 1.9, warp: 20, lo: 0.52, hi: 0.95, col: [tn.cl, tn.cl], a: night ? 0.3 : dark ? 0.45 : 0.7, fade: [10, 120] });
      if (!night && !sky.lowSun) {
        // the sun: a wide warm glow, a halo and a white-hot disc; wider and whiter on a hot day
        const hot = sky.band === "hot" ? 1.25 : 1, q = dark ? 0.55 : 1, warm = dim(mix([255, 244, 214], s[2], 0.35)), R = Math.max(vw, vh) * (fam === "clear" ? 0.62 : 0.5) * hot;
        glow(sx, sy, R, [[0, warm, 0.75 * q], [0.12, warm, 0.42 * q], [0.4, warm, 0.14 * q], [1, warm, 0]]);
        // in the dark theme an amber disc, as bright as white headings allow
        const amber = (c) => (dark ? SKY_COLOUR.hold([255, 226, 172], "light", 0.29) : dim(c));
        glow(sx, sy, 74 * hot, [[0, amber([255, 252, 236]), 1], [0.36, amber([255, 250, 226]), 0.95], [0.5, amber([255, 240, 190]), 0.5], [1, amber([255, 236, 180]), 0]]);
        glow(sx, sy, 30 * hot, [[0, amber(WHITE), 1], [0.82, amber([255, 254, 246]), 1], [1, amber([255, 252, 236]), 0]]);
      }
      lowSun();
      if (fam === "clear") {
        horizon(0.5);
        row(cir, 6 * k, 1, 200);
        row(cir, vh * 0.42, 0.7, 520, 0.5, true);
        row(cir, vh * 0.72, 0.5, 90, 0.35);
        if (!sky.lowSun) {
          // the one thing that moves: the sun's corona, breathing
          const c = (r, gr, b, a) => rgb(dim([r, gr, b]), a * (dark ? 0.5 : 1));
          out.push(el("div", "sun", `left:${Math.round(sx - 130)}px;top:${sy - 130}px;background:radial-gradient(closest-side,${c(255, 250, 224, 0.55)} 22%,${c(255, 244, 204, 0.26)} 44%,${c(255, 240, 196, 0.08)} 72%,${c(255, 240, 196, 0)})`));
        }
      } else if (!windy) {
        if (!night) horizon(0.5);
        const near = cloud(5, { h: 300, heaps: [[0.1, 150, 130, 95], [0.38, 235, 190, 120], [0.62, 120, 90, 60], [0.86, 220, 160, 120]], size: 0.8, dens: 0.07, col: tn, a: 0.98 });
        const mid = cloud(23, { h: 240, heaps: [[0.02, 80, 60, 34], [0.24, 150, 96, 44], [0.5, 60, 70, 34], [0.72, 190, 80, 36], [0.95, 90, 60, 30]], size: 0.6, dens: 0.06, col: tn, a: 0.9 });
        const far = cloud(29, { h: 260, heaps: heaps(2903, 7, [70, 225], [55, 125], [26, 62], 0.7), size: 0.62, dens: 0.065, col: tn, a: 0.9 });
        row(cir, 4 * k, 1, 300);
        // the far sky, still: smaller and hazier towards the horizon
        row(far, vh * 0.36, 1, 420, 0.85); row(far, vh * 0.58, 0.66, 900, 0.65, true); row(far, vh * 0.77, vh < 620 ? 0.55 : 0.42, 130, vh < 620 ? 0.35 : 0.45);
        horizon(0.35, 0.3);
        drift(mid, 10 * k, 620, { at: 0.12, a: 0.96 }); drift(near, 34 * k, 380, { at: 0.42 });
      } else {
        // windy: the clouds are combed out and lean downwind; thin scud runs under them
        if (!night) horizon(0.5);
        const lo = cloud(41, { h: 260, heaps: [[0.12, 170, 210, 62], [0.5, 120, 150, 44], [0.8, 205, 230, 70]], size: 0.8, str: 2.2, lean: 1.1, dens: 0.07, fray: 1.25, cut: 0.52, col: tn, a: 0.96 });
        const hi = cloud(47, { h: 200, heaps: [[0.06, 70, 120, 30], [0.3, 140, 150, 34], [0.57, 80, 110, 26], [0.83, 150, 140, 34]], size: 0.6, str: 2.6, lean: 1.4, dens: 0.06, fray: 1.3, cut: 0.55, col: tn, a: 0.85 });
        const scud = veil(17, { h: 200, sx: 1, sy: 5.5, warp: 30, wave: 14, lo: 0.6, hi: 0.92, col: [tn.cl, tn.cl], a: night ? 0.3 : 0.6, fade: [50, 90] });
        row(cir, 0, 1, 0, 0.8);
        row(hi, vh * 0.4, 0.75, 380, 0.8, true); row(lo, vh * 0.52, 0.5, 200, 0.7); row(hi, vh * 0.7, 0.45, 90, 0.55); row(lo, vh * 0.82, 0.3, 500, 0.45, true);
        horizon(0.35, 0.3);
        drift(hi, 6 * k, 170, { at: 0.2, a: 0.95 }); drift(lo, 60 * k, 110, { at: 0.55 }); drift(scud, 110 * k, 46, { at: 0.1 });
      }
    } else if (fam === "fog") {
      const m = tn.mist, pale = night ? [226, 232, 248] : mix([255, 250, 232], s[2], 0.25), disc = dark ? SKY_COLOUR.hold(pale, "light", 0.29) : pale, y = sy, q = dark ? 0.6 : 1;
      glow(sx, y, Math.max(vw, vh) * 0.55, [[0, disc, 0.6 * q], [0.15, disc, 0.34 * q], [0.45, disc, 0.12 * q], [1, disc, 0]]);
      glow(sx, y, 62, [[0, disc, 0.5], [0.4, disc, 0.4], [1, disc, 0]]);
      glow(sx, y, 25, [[0, disc, night ? 0.75 : 0.95], [0.7, disc, night ? 0.7 : 0.9], [1, disc, 0]]);
      lowSun();
      wash([[0, m, 0.1 * q], [0.45, m, 0.36 * q], [1, m, 0.4 * q]]);
      const hold = (c) => SKY_COLOUR.hold(c, sky.ink), lite = hold(mix(m, WHITE, dark ? 0.12 : 0.6)), shade = hold(mix(m, s[0], 0.75));
      // banks of fog, one behind the other: each a soft roll of cloud, lit
      // along its top and melting into the veil below it
      const col = { cl: lite, cb: hold(mix(m, s[1], dark ? 0.5 : 0.6)), cs: hold(mix(s[0], m, dark ? 0.1 : 0)) };
      const bank = cloud(61, { h: 380, heaps: heaps(6101, 4, [190, 250], [230, 330], [90, 140], 0.6), size: 1.5, cut: 0.42, dens: 0.036, relief: 0.4, lift: 0.05, lx: 0.3, spread: 0.24, fray: 0.55, soft: 0.8, col, a: night ? 0.75 : 0.9, fade: [215, 372] });
      const mist = veil(61, { h: 300, res: 3, sx: 1, sy: 0.55, warp: 26, wave: 16, lo: 0.34, hi: 0.86, col: [lite, lite], a: dark ? 0.3 : 0.52, fade: [110, 130] });
      const thin = veil(67, { h: 300, res: 3, sx: 1, sy: 0.5, warp: 30, wave: 20, lo: 0.4, hi: 0.9, col: [shade, shade], a: 0.16, fade: [120, 130] });
      row(thin, vh * 0.1, 1.3, 300);
      const melt = (top, a) => wash([[0, m, 0], [top, m, 0], [Math.min(1, top + 0.2), m, a], [1, m, a]]);
      row(bank, vh * 0.3, 0.55, 260, 0.5, true); melt(0.42, 0.3 * q);
      row(bank, vh * 0.42, 0.8, 900, 0.7); melt(0.58, 0.3 * q);
      row(bank, vh * 0.58, 1.15, 420, 0.85, true); melt(0.8, 0.35 * q);
      drift(mist, 96 * k, 420, { at: 0.3, a: 0.9 }); drift(bank, -130 * k, 520, { at: 0.7, a: 0.95, from: "bottom" });
    } else if (fam === "exceptional") {
      lowSun(); // no weather of its own: the gradient, the low sun and the temperature
    } else {
      // overcast: rows of large heaps, largest overhead, each row's lit tops
      // standing against the shaded base of the row above it
      const P = {
        cloudy: { seed: 71, dens: 0.05, cut: 0.44, lift: 0.04, ceil: 0.55, haze: 0.5, dur: 420 },
        rain: { seed: 83, dens: 0.062, cut: 0.4, lift: 0, ceil: 0.75, haze: 0.42, dur: 300 },
        storm: { seed: 83, dens: 0.075, cut: 0.38, lift: -0.02, ceil: 0.9, haze: 0.3, dur: 240 },
        snow: { seed: 71, dens: 0.062, cut: 0.47, lift: 0, ceil: 0.6, haze: 0.3, dur: 460 },
      }[fam];
      if (pour) { P.ceil = 0.95; P.dens = 0.08; P.haze = 0.34; } // a heavier, darker deck
      const big = cloud(P.seed, { h: 420, heaps: heaps(P.seed, 4, [266, 336], [190, 260], [120, 165], 0.8), size: 1.15, cut: P.cut, dens: P.dens, relief: 0.5, lift: P.lift, lx: 0.3, spread: 0.28, keep: 0.965, fray: 0.9, col: tn, a: 1, fade: [392, 420] });
      const mid = cloud(P.seed + 6, { h: 360, heaps: heaps(P.seed + 6, 5, [228, 300], [150, 210], [100, 140], 0.7), size: 0.95, cut: P.cut, dens: P.dens, relief: 0.5, lift: P.lift + 0.03, lx: 0.3, spread: 0.28, keep: 0.965, fray: 0.9, col: tn, a: 1, fade: [342, 360] });
      // the ceiling the rows hang from, and the light left at the horizon
      wash([[0, tn.cs, P.ceil * 0.75], [0.5, tn.cb, P.ceil * 0.45], [1, tn.cb, 0]]);
      if (fam === "storm" || fam === "rain") glow(vw * 0.5, vh * 1.06, vw * 1.1 + vh * 0.2, [[0, tn.cl, fam === "storm" ? 0.5 : 0.55], [0.45, tn.cl, 0.2], [1, tn.cl, 0]]);
      // on a wide screen everything is larger, so a tile is not seen twice in the near rows
      const kw = Math.min(1.3, Math.max(1, vw / 950));
      row(mid, -150 * k * kw, 1.5 * kw, 600, P.ceil * 0.3, true); // very large and faint: the ceiling's own mottling
      const rows = [[1, 0.24, 90, 0.3, big, false], [0.93, 0.26, 640, 0.38, mid, false], [0.86, 0.3, 310, 0.45, mid, true], [0.76, 0.38, 120, 0.55, big, false], [0.67, 0.48, 520, 0.68, mid, false], [0.53, 0.6, 260, 0.8, big, true], [0.4, 0.74, 700, 0.9, mid, true], [0.19, 0.98, 420, 1, big, false]];
      for (const [y, sc0, x, a, pic, flip] of rows) {
        const sc = sc0 * kw, yy = vh * y - (pic === big ? 110 : 100) * k * sc;
        // far rows are doubled from the other picture, so they close into a deck and no row repeats itself
        if (sc0 < 0.7) row(pic === big ? mid : big, yy - 34 * k * sc, sc * 0.86, x + 0.37 * tw, a * 0.85, !flip);
        row(pic, yy, sc, x, a, flip);
      }
      wash([[0, s[2], 0], [0.35, s[2], 0], [1, s[2], P.haze]]);
      lowSun();
      drift(big, -134 * k * kw, P.dur, { at: 0.35, sc: kw });
      if (fam === "rain" || fam === "storm") {
        // colder drops are finer and slower, warmer ones larger and faster (the band's drop)
        const heavy = pour || fam === "storm", na = (night ? 0.7 : 1) * (pour ? 1.3 : 1) * sky.dropAlpha, dr = sky.drop, fat = dr > 1.3 ? 0.7 : dr < 0.8 ? 1.5 : 1;
        fall("rain", fallTile(3, { tw: 380, P: FALL, n: heavy ? 150 : 84, len: [26, 52], w: [fat], a: [0.12 * na, 0.3 * na], col: tn.rain }), heavy ? -13 : -9, (heavy ? 0.44 : 0.57) * dr);
        fall("rain b", fallTile(4, { tw: 520, P: FALL, ratio: 1.5, n: heavy ? 52 : 26, len: [64, 128], w: [fat, fat, 1.4 * fat], a: [0.24 * na, 0.5 * na], col: tn.rain }), heavy ? -14.5 : -10.5, (heavy ? 0.31 : 0.4) * dr);
        // sleet: wet flakes among the drops; hail: small hard grains, falling fast
        if (condition === "hail") fall("snow hail", fallTile(9, { flake: 1, tw: 520, P: FALL, ratio: 1.5, n: 90, w: [2.5, 3, 4], a: [0.6, 0.95], soft: 0.8, col: tn.flake }), -8, 0.6);
        else if (condition === "snowy-rainy" || sky.sleet) fall("snow sleet", fallTile(9, { flake: 1, tw: 520, P: FALL, ratio: 1.5, n: condition === "snowy-rainy" ? 90 : 50, w: [3, 4, 5], a: night ? [0.35, 0.7] : [0.55, 0.9], soft: 0.4, col: tn.flake }), -9, 3.4);
      }
      if (fam === "snow") {
        fall("snow", fallTile(7, { flake: 1, tw: 380, P: SNOWFALL, ratio: 1.5, n: 170, w: [2.5, 3, 3.5, 4, 5], a: night ? [0.4, 0.8] : [0.7, 1], soft: 0.5, col: tn.flake }), -7, 10);
        fall("snow b", fallTile(8, { flake: 1, tw: 520, P: SNOWFALL, n: 34, w: [7, 8, 10, 12], big: 7, a: night ? [0.35, 0.7] : [0.6, 0.95], soft: 0.2, col: tn.flake }), -11, 6);
      }
      if (fam === "storm") out.push(el("div", "flash", `--sf-bolt:${bolt(12)}`));
    }
    // the temperature: frost creeping in from the corners, haze low in the
    // heat; in the still picture, under what moves
    if (sky.frost) {
      const D = Math.hypot(vw, vh), f = sky.frost * (dark && !night ? 0.45 : 1);
      for (const [x, y, c, a, r] of [[0, 0, WHITE, 0.55, 0.38], [vw, vh, WHITE, 0.45, 0.38], [vw, 0, [235, 248, 255], 0.3, 0.3]]) glow(x, y, D * r, [[0, dim(c), a * f], [1, dim(c), 0]]);
    }
    if (sky.haze) { const c = dim([255, 238, 200]), a = 0.35 * sky.haze * (dark && !night ? 0.5 : 1); wash([[0, c, 0], [0.45, c, 0], [1, c, a]]); }
    if (sky.shimmer && !night && fam !== "rain" && fam !== "storm") out.push(el("div", "shimmer", dark ? "opacity:.4" : ""));
    return out;
  }
  return { paint, tones };
})();
