// Deterministic animation engine. window.renderAt(t) draws the frame at time t;
// nothing reads the wall clock, so every frame is reproducible.
//
// Scenes live in src/scenes/sNN.js. Each registers
//   SCENE_DEFS.sNN = { html, setup(api, sc), fx(local, sc, api) }
// and its markup is placed in a <section id="s-sNN">. Elements reveal on the
// narration: data-in="c2+0.5" = 0.5 s after the scene's third sentence starts,
// data-out="c3" fades out when the fourth starts (times from src/timing.js).
(function () {
  const S = window.SCRIPT, T = window.TIMING, DEFS = window.SCENE_DEFS;
  const W = 1920, H = 1080;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, x) => a + (b - a) * x;
  const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const easeInOut = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const NS = "http://www.w3.org/2000/svg";
  const svgEl = (tag, attrs, parent, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text !== undefined) e.textContent = text; parent?.appendChild(e); return e; };
  const C = { navy: "#06112e", royal: "#1d4ed8", blue: "#3b82f6", cyan: "#22d3ee", white: "#f5f9ff", muted: "#9fb3d9", dim: "#5b6f99", ok: "#34d399", warn: "#fbbf24", line: "rgba(120,170,255,0.28)" };
  const FONT = "Inter, Noto Sans Bengali";

  // ---- timing
  let ci = 0;
  S.duration = T.duration;
  S.scenes.forEach((sc, i) => { [sc.start, sc.end] = T.scenes[i]; sc.first = ci; sc.times = sc.cues.map(() => T.cues[ci++]); });
  if (ci !== T.cues.length) console.error("timing.js does not match script.js — run tools/timing.mjs");
  const cueT = (sc, k) => sc.times[k][0] - sc.start;
  const at = (spec, sc) => {
    if (spec === undefined) return null;
    const m = /^c(\d+)([+-][\d.]+)?$/.exec(spec.trim());
    return m ? cueT(sc, +m[1]) + (m[2] ? parseFloat(m[2]) : 0) : parseFloat(spec);
  };
  const api = { W, H, C, FONT, clamp, lerp, easeOut, easeInOut, hash, svgEl, cueT, NS };

  // ---- build scenes from their modules
  const stage = document.getElementById("scenes");
  const scenes = S.scenes.map((sc) => {
    const def = DEFS[sc.id];
    const el = document.createElement("section");
    el.className = "scene"; el.id = "s-" + sc.id; el.innerHTML = def.html;
    stage.appendChild(el);
    def.setup?.(api, sc, el);
    const items = [...el.querySelectorAll("[data-in],[data-out]")].map((e) => ({ e, tin: at(e.dataset.in, sc) ?? 0, tout: at(e.dataset.out, sc), still: e.hasAttribute("data-still") }));
    return { sc, el, def, items };
  });

  // ---- background: drifting quantum particles and slow light waves
  const canvas = document.getElementById("particles"); canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const PARTS = Array.from({ length: 90 }, (_, i) => ({ x: hash(i, 1) * W, y: hash(i, 2) * H, r: 0.7 + hash(i, 3) * 2.0, vx: (hash(i, 4) - 0.5) * 7, vy: -2 - hash(i, 5) * 6, a: 0.10 + hash(i, 6) * 0.35, w: hash(i, 7) < 0.25 }));
  const drawBg = (t) => {
    ctx.clearRect(0, 0, W, H);
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 16) {
        const y = H * (0.72 + k * 0.06) + Math.sin(x / (260 + k * 70) + t * (0.25 + k * 0.08) + k) * (26 + k * 10);
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = `rgba(34,211,238,${0.05 + k * 0.02})`; ctx.lineWidth = 1.5; ctx.stroke();
    }
    for (const p of PARTS) {
      const tw = 0.6 + 0.4 * Math.sin(t * 1.2 + p.x);
      ctx.beginPath(); ctx.fillStyle = p.w ? `rgba(245,249,255,${p.a * tw})` : `rgba(34,211,238,${p.a * tw})`;
      ctx.arc((((p.x + p.vx * t) % W) + W) % W, (((p.y + p.vy * t) % H) + H) % H, p.r, 0, Math.PI * 2); ctx.fill();
    }
  };

  const secEl = document.getElementById("sectionlabel"), bar = document.getElementById("bar"), fade = document.getElementById("fade");
  function renderAt(t) {
    drawBg(t);
    bar.style.width = `${(100 * clamp(t / S.duration)).toFixed(3)}%`;
    let active = null;
    for (const { sc, el, def, items } of scenes) {
      const local = t - sc.start, last = sc === S.scenes.at(-1);
      const fin = sc.start === 0 ? easeOut(local / 0.8) : easeOut(local / 0.7);
      const fout = last ? 1 : 1 - easeInOut((t - (sc.end - 0.6)) / 0.6);
      const a = t >= sc.start && t < sc.end + (last ? 1 : 0) ? Math.min(fin, fout) : 0;
      el.style.opacity = a.toFixed(3);
      el.style.visibility = a > 0 ? "visible" : "hidden";
      if (a <= 0) continue;
      if (!active || a > 0.5) active = sc;
      for (const { e, tin, tout, still } of items) {
        const pin = easeOut((local - tin) / 0.7);
        const pout = tout === null ? 1 : 1 - easeInOut((local - tout) / 0.5);
        const p = Math.min(pin, pout);
        e.style.opacity = p.toFixed(3);
        if (!still) e.style.transform = `translateY(${((1 - pin) * 22 - (1 - pout) * 10).toFixed(2)}px)`;
        e.style.visibility = p > 0.001 ? "visible" : "hidden";
      }
      def.fx?.(local, sc, api);
    }
    const label = active?.title ?? "";
    if (secEl.textContent !== label) secEl.textContent = label;
    secEl.style.opacity = label ? "1" : "0";
    // premium fade to black over the last 0.6 s, after the final word
    fade.style.opacity = clamp((t - (S.duration - 0.6)) / 0.6).toFixed(3);
  }

  window.renderAt = renderAt;
  window.ready = document.fonts.ready.then(() => { renderAt(0); return true; });
  const params = new URLSearchParams(location.search);
  if (params.has("play")) { const t0 = performance.now(); const loop = () => { renderAt(((performance.now() - t0) / 1000) % S.duration); requestAnimationFrame(loop); }; window.ready.then(loop); }
  else if (params.has("t")) window.ready.then(() => renderAt(parseFloat(params.get("t"))));
})();
